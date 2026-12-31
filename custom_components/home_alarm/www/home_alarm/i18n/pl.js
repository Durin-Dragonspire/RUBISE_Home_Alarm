export default {
  "meta": {
    "id": "pl",
    "label": "Polish",
    "nativeLabel": "Polski",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Nie udało się załadować panelu RUBISE Home Alarm."
    },
    "tabs": {
      "overview": "Przegląd",
      "users": "Użytkownicy",
      "modes": "Tryby",
      "zones": "Strefy",
      "sensors": "Czujniki",
      "rfBridge": "RF Bridge",
      "devices": "Urządzenia",
      "recipes": "Przepisy",
      "esphomeManager": "Menedżer ESPHome",
      "notifications": "Powiadomienia",
      "sensorAlerts": "Alerty czujników",
      "system": "System",
      "mqttManager": "Menedżer MQTT",
      "help": {
        "overview": "Bieżący stan alarmu i podsumowanie konfiguracji.",
        "users": "Kody PIN, role i poświadczenia.",
        "modes": "Zachowanie trybów uzbrojenia.",
        "zones": "Grupy czujników i obszary.",
        "sensors": "Zarządzane czujniki alarmu.",
        "sensorAlerts": "Reguły alertów dla poszczególnych czujników.",
        "notifications": "Urządzenia, grupy i reguły powiadomień.",
        "recipes": "Akcje wyzwalane alarmem i harmonogramy.",
        "devices": "Wykrywanie encji Home Assistant.",
        "mqttManager": "Most MQTT i wykrywanie.",
        "rfBridge": "Parowanie i diagnostyka zintegrowanych czujników RF.",
        "esphomeManager": "Urządzenia ESPHome i kreator YAML.",
        "system": "Ustawienia globalne.",
        "alarmCard": "Dostosuj kartę alarmu w dashboardzie i pomocnika konfiguracji.",
        "sos": "Cichy przymus, źródła paniki i incydenty alarmowe."
      },
      "alarmCard": "Karta alarmu",
      "sos": "SOS / Przymus"
    },
    "common": {
      "actions": "Akcje",
      "add": "Dodaj",
      "adding": "Dodawanie...",
      "advancedMode": "Tryb zaawansowany",
      "alarm": "Alarm",
      "all": "Wszystkie",
      "apply": "Zastosuj",
      "available": "dostępne",
      "bindings": "powiązania",
      "cancel": "Anuluj",
      "close": "Zamknij",
      "change": "Zmień",
      "clear": "Wyczyść",
      "confirm": "Potwierdź",
      "conflict": "Ustawienia zostały zmienione w innym miejscu. Odśwież stronę i sprawdź zmiany przed zapisem.",
      "continue": "Kontynuuj",
      "copy": "Kopiuj",
      "copied": "skopiowano",
      "delete": "Usuń",
      "disable": "Wyłącz",
      "diagnostics": "Diagnostyka",
      "disabled": "wyłączone",
      "duplicate": "Duplikuj",
      "edit": "Edytuj",
      "enable": "Włącz",
      "enabled": "włączone",
      "error": "Błąd",
      "export": "Eksportuj",
      "import": "Importuj",
      "inactive": "Nieaktywne",
      "active": "Aktywne",
      "id": "ID",
      "language": "Język",
      "loading": "Ładowanie",
      "managed": "Zarządzane",
      "no": "Nie",
      "never": "nigdy",
      "none": "Brak",
      "refresh": "Odśwież",
      "reload": "Załaduj ponownie",
      "remove": "Usuń",
      "replace": "Zamień",
      "retry": "Ponów",
      "reset": "Resetuj",
      "resetStats": "Zresetuj statystyki",
      "save": "Zapisz",
      "saved": "Zapisano",
      "saving": "Zapisywanie...",
      "search": "Szukaj",
      "settings": "Ustawienia",
      "showAll": "Pokaż wszystkie ({{count}})",
      "showAll_one": "Pokaż wszystkie ({{count}})",
      "showAll_few": "Pokaż wszystkie ({{count}})",
      "showAll_many": "Pokaż wszystkie ({{count}})",
      "showLess": "Pokaż mniej",
      "unavailable": "niedostępne",
      "unknown": "Nieznane",
      "unsaved": "Niezapisane",
      "validate": "Zweryfikuj",
      "yes": "Tak",
      "states": {
        "disarmed": "Rozbrojony",
        "armed_home": "Uzbrojony (w domu)",
        "armed_away": "Uzbrojony (poza domem)",
        "armed_night": "Uzbrojony (noc)",
        "armed_vacation": "Uzbrojony (urlop)",
        "armed_custom_bypass": "Uzbrojony (niestandardowe pominięcie)",
        "arming_home": "Uzbrajanie (w domu)",
        "arming_away": "Uzbrajanie (poza domem)",
        "arming": "Uzbrajanie",
        "pending": "Oczekiwanie",
        "triggered": "Wyzwolony",
        "sos_triggered": "SOS / Przymus wyzwolony",
        "sos_cleared": "SOS / Przymus zamknięty"
      },
      "print": "Drukuj",
      "deleteConfirm": "Usunąć {{name}}?",
      "help": "Pomoc",
      "enabledLabel": "Włączone",
      "disabledLabel": "Wyłączone",
      "typeToConfirm": "Wpisz frazę, aby potwierdzić",
      "ok": "OK",
      "hide": "Ukryj"
    },
    "errors": {
      "unexpected": "Wystąpił nieoczekiwany błąd",
      "loadConfig": "Nie udało się załadować konfiguracji",
      "panelSectionFailed": "Nie udało się załadować sekcji panelu",
      "saveFailed": "Zapis nie powiódł się",
      "adminPinRequired": "Ta zmiana wymaga kodu PIN admina",
      "reloadFailed": "Błąd ponownego ładowania",
      "actionFailed": "Akcja nie powiodła się",
      "sectionFailedToLoad": "Nie udało się załadować sekcji panelu",
      "sectionFailedToRender": "Nie udało się wyświetlić sekcji panelu",
      "configReloadFailed": "Ponowne załadowanie konfiguracji nie powiodło się",
      "retry": "Ponów",
      "reloadPanel": "Załaduj panel ponownie",
      "resumeRecovered": "Panel odzyskany po wznowieniu przeglądarki",
      "activeTabUnavailable": "Aktywna sekcja nie jest już dostępna",
      "adminPinTitle": "Potwierdź kodem PIN admina",
      "admin_pin_required": "Ta zmiana wymaga kodu PIN admina",
      "transitionRecovered": {
        "title": "Przejście alarmu odzyskane",
        "message": "Poprzednia operacja uzbrajania nie została ukończona, a alarm wrócił do stanu Rozbrojony."
      },
      "adminPinNotEntered": "Nie zapisano. Ta zmiana wymaga PIN-u administratora.",
      "adminPinWrong": "Nie zapisano. Ten PIN administratora jest nieprawidłowy.",
      "door_side_unknown": "RUBISE nie usłyszał wyraźnie drzwi. Otwórz je lub zamknij jeden raz i odpowiedz ponownie.",
      "integrated_rf_bridge_disabled": "RF Bridge jest wyłączony. Włącz go w ustawieniach RF Bridge.",
      "notifications_disabled": "Powiadomienia są wyłączone. Włącz je w sekcji Powiadomienia.",
      "notification_device_disabled": "To urządzenie nie odbiera jeszcze alertów RUBISE. Najpierw je włącz.",
      "no_enabled_notification_targets": "Żadne urządzenie nie jest jeszcze włączone do powiadomień.",
      "pin_already_in_use": "Ten PIN jest już używany. Wybierz inny.",
      "invalid_pin_format": "PIN ma od 4 do 10 cyfr."
    },
    "overview": {
      "currentState": "Bieżący stan",
      "armDisarm": "Uzbrój / Rozbrój",
      "dashboards": "Dashboard",
      "enterPin": "Wpisz kod PIN",
      "pinRequired": "Wymagany kod PIN",
      "submit": "Wyślij",
      "cancelAction": "Anuluj",
      "noActiveZones": "Brak aktywnych stref",
      "sensorsOnline": "Czujniki online",
      "zonesCovered": "Objęte strefy",
      "recentActivity": "Ostatnia aktywność",
      "cards": {
        "notificationTargets": "Miejsca docelowe powiadomień",
        "sensorSummary": "Podsumowanie czujników",
        "systemSetup": "Konfiguracja systemu",
        "automationSummary": "Podsumowanie automatyzacji",
        "companionTargets": "Miejsca docelowe powiadomień Companion",
        "cameras": "Zarządzane kamery"
      },
      "metrics": {
        "enabled": "Włączone",
        "available": "Dostępne",
        "unavailable": "Niedostępne",
        "total": "Razem",
        "managed": "Zarządzane",
        "known": "Znane",
        "alerts": "Alerty",
        "armModes": "Tryby uzbrojenia",
        "visibleZones": "Widoczne strefy",
        "admins": "Administratorzy",
        "otherUsers": "Pozostali użytkownicy",
        "alarmActions": "Akcje alarmu",
        "inputAdapters": "Adaptery wejść",
        "schedules": "Harmonogramy",
        "targets": "Miejsca docelowe",
        "alertRules": "Reguły alertów",
        "users": "Użytkownicy",
        "reactions": "Reakcje",
        "actionSchedules": "Harmonogramy akcji",
        "vacationSchedules": "Harmonogramy urlopu",
        "alarmSchedules": "Harmonogramy alarmu",
        "paired": "Sparowane",
        "warnings": "Ostrzeżenia",
        "bursts": "Serie",
        "runtime": "Środowisko uruch.",
        "devices": "Urządzenia",
        "panels": "Panele"
      },
      "status": {
        "allTargetsReachable": "Wszystkie włączone miejsca docelowe są osiągalne",
        "noEnabledTargets": "Brak włączonych miejsc docelowych powiadomień",
        "noActiveSensorAlerts": "Brak aktywnych alertów czujników",
        "historyPanelEnabled": "Panel Historii włączony",
        "historyPanelDisabled": "Panel Historii wyłączony",
        "noAutomationRecipes": "Brak skonfigurowanych przepisów automatyzacji",
        "moreUnavailable": "Niedostępnych jest jeszcze {{count}}",
        "moreUnavailable_one": "Niedostępny jest jeszcze {{count}}",
        "moreUnavailable_few": "Niedostępne są jeszcze {{count}}",
        "moreUnavailable_many": "Niedostępnych jest jeszcze {{count}}",
        "armModesEnabled": "{{count}} włączonego trybu uzbrojenia",
        "armModesEnabled_one": "{{count}} włączony tryb uzbrojenia",
        "armModesEnabled_few": "{{count}} włączone tryby uzbrojenia",
        "armModesEnabled_many": "{{count}} włączonych trybów uzbrojenia",
        "usersGuests": "Użytkownicy: {{users}}, goście: {{guests}}",
        "reactionsSchedules": "Reakcje: {{reactions}}, harmonogramy: {{schedules}}",
        "targetsCount": "{{count}} miejsca docelowego",
        "targetsCount_one": "{{count}} miejsce docelowe",
        "targetsCount_few": "{{count}} miejsca docelowe",
        "targetsCount_many": "{{count}} miejsc docelowych",
        "knownSensorsCount": "{{count}} znanego czujnika",
        "knownSensorsCount_one": "{{count}} znany czujnik",
        "knownSensorsCount_few": "{{count}} znane czujniki",
        "knownSensorsCount_many": "{{count}} znanych czujników",
        "sensorAlertsCount": "{{count}} alertu czujnika",
        "sensorAlertsCount_one": "{{count}} alert czujnika",
        "sensorAlertsCount_few": "{{count}} alerty czujnika",
        "sensorAlertsCount_many": "{{count}} alertów czujnika",
        "actionTargetsCount": "{{count}} miejsca docelowego akcji",
        "actionTargetsCount_one": "{{count}} miejsce docelowe akcji",
        "actionTargetsCount_few": "{{count}} miejsca docelowe akcji",
        "actionTargetsCount_many": "{{count}} miejsc docelowych akcji"
      },
      "hero": {
        "title": "Bieżący stan alarmu",
        "description": "Przegląd to dashboard stanu i nawigacji. Do uzbrajania i rozbrajania służy Inteligentna karta alarmu.",
        "ready": "Gotowy",
        "protected": "Chroniony",
        "pending": "Uzbrajanie lub oczekiwanie",
        "triggered": "Alarm wyzwolony",
        "triggeredBy": "Wyzwolił: {{sensor}}",
        "exitDelay": "Opóźnienie wyjścia: {{seconds}} s",
        "entryDelay": "Opóźnienie wejścia: {{seconds}} s",
        "waiting": "Oczekiwanie na aktualizację",
        "lastActivity": "Ostatnia aktywność: {{sensor}} · {{time}}",
        "noActivity": "Brak ostatniej aktywności czujników"
      },
      "actions": {
        "openAlarmCard": "Otwórz kartę alarmu",
        "openHistory": "Otwórz Historię",
        "enableHistory": "Włącz Historię",
        "openNotifications": "Otwórz Powiadomienia",
        "openSensors": "Otwórz Czujniki",
        "openSensorAlerts": "Otwórz Alerty czujników",
        "openSystem": "Otwórz System",
        "openUsers": "Otwórz Użytkowników",
        "openRecipes": "Otwórz Przepisy",
        "openRfBridge": "Otwórz RF Bridge",
        "openEspHome": "Otwórz Menedżer ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Wymaga uwagi",
        "critical": "Krytyczne",
        "neutral": "Stan"
      },
      "health": {
        "title": "Stan systemu",
        "description": "Zwarte karty stanu głównych podsystemów RUBISE Home Alarm.",
        "notifications": {
          "title": "Miejsca docelowe powiadomień",
          "ok": "Wszystkie włączone miejsca docelowe są osiągalne",
          "unavailable": "{{count}} niedostępnego miejsca docelowego",
          "unavailable_one": "{{count}} niedostępne miejsce docelowe",
          "unavailable_few": "{{count}} niedostępne miejsca docelowe",
          "unavailable_many": "{{count}} niedostępnych miejsc docelowych",
          "disabled": "Powiadomienia wyłączone"
        },
        "sensors": {
          "title": "Podsumowanie czujników",
          "ok": "Brak zgłoszonych aktywnych czujników",
          "active": "{{count}} aktywnego czujnika",
          "active_one": "{{count}} aktywny czujnik",
          "active_few": "{{count}} aktywne czujniki",
          "active_many": "{{count}} aktywnych czujników"
        },
        "system": {
          "title": "Konfiguracja systemu",
          "ok": "Podstawowa konfiguracja wygląda na gotową",
          "historyOff": "Panel Historii wyłączony"
        },
        "automation": {
          "title": "Podsumowanie automatyzacji",
          "summary": "Reakcje: {{reactions}} · Harmonogramy: {{schedules}}",
          "invalid": "{{count}} nieprawidłowego harmonogramu",
          "invalid_one": "{{count}} nieprawidłowy harmonogram",
          "invalid_few": "{{count}} nieprawidłowe harmonogramy",
          "invalid_many": "{{count}} nieprawidłowych harmonogramów"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Środowisko aktywne",
          "enabled": "Włączony, oczekuje na aktywność",
          "disabled": "Zintegrowany RF Bridge wyłączony"
        },
        "esphome": {
          "title": "Menedżer ESPHome",
          "summary": "{{count}} zarządzanego urządzenia",
          "summary_one": "{{count}} zarządzane urządzenie",
          "summary_few": "{{count}} zarządzane urządzenia",
          "summary_many": "{{count}} zarządzanych urządzeń",
          "empty": "Brak zarządzanych urządzeń"
        }
      },
      "attention": {
        "title": "Wymaga uwagi",
        "description": "Pozycje do działania, z jasną przyczyną i skutkiem.",
        "notificationsDisabled": {
          "title": "Powiadomienia są wyłączone",
          "description": "RUBISE jest skonfigurowany tak, aby nie wysyłać powiadomień.",
          "reason": "Globalny przełącznik Powiadomień jest wyłączony.",
          "impact": "Zdarzenia alarmu, SOS i Alertów czujników mogą nadal być zapisywane, ale nikt nie zostanie powiadomiony przez skonfigurowane miejsca docelowe."
        },
        "noNotificationTargets": {
          "title": "Nie skonfigurowano miejsc docelowych powiadomień",
          "description": "Brak miejsca docelowego do wysyłania alertów.",
          "reason": "Nie skonfigurowano aplikacji mobilnej, usługi notify ani własnego miejsca docelowego zdarzeń.",
          "impact": "Nawet jeśli powiadomienia są włączone, RUBISE nie ma dokąd wysyłać wiadomości alarmowych ani alertów czujników."
        },
        "notificationUnavailable": {
          "title": "{{count}} niedostępnego miejsca docelowego powiadomień",
          "title_one": "{{count}} niedostępne miejsce docelowe powiadomień",
          "title_few": "{{count}} niedostępne miejsca docelowe powiadomień",
          "title_many": "{{count}} niedostępnych miejsc docelowych powiadomień",
          "description": "Co najmniej jedno włączone miejsce docelowe powiadomień jest obecnie nieosiągalne.",
          "reason": "{{count}} włączonego miejsca docelowego zgłasza niedostępność lub brak informacji o dostępności.",
          "reason_one": "{{count}} włączone miejsce docelowe zgłasza niedostępność lub brak informacji o dostępności.",
          "reason_few": "{{count}} włączone miejsca docelowe zgłaszają niedostępność lub brak informacji o dostępności.",
          "reason_many": "{{count}} włączonych miejsc docelowych zgłasza niedostępność lub brak informacji o dostępności.",
          "impact": "Ważne powiadomienia alarmowe lub alerty czujników mogą nie dotrzeć do każdego docelowego urządzenia lub usługi."
        },
        "noManagedSensors": {
          "title": "Brak zarządzanych czujników alarmu",
          "description": "Alarm nie ma zarządzanej listy czujników do oceny.",
          "reason": "Nie skonfigurowano żadnych czujników zarządzanych przez RUBISE.",
          "impact": "Strefy i tryby alarmu nie mogą chronić domu, dopóki nie zostaną dodane i przypisane czujniki."
        },
        "activeSensors": {
          "title": "{{count}} aktywnego czujnika",
          "title_one": "{{count}} aktywny czujnik",
          "title_few": "{{count}} aktywne czujniki",
          "title_many": "{{count}} aktywnych czujników",
          "description": "Czujniki są aktywne, gdy stan alarmu czyni je istotnymi.",
          "reason": "Alarm jest uzbrojony, w trakcie uzbrajania, oczekuje lub jest wyzwolony, a liczba aktywnych czujników to {{count}}.",
          "reason_one": "Alarm jest uzbrojony, w trakcie uzbrajania, oczekuje lub jest wyzwolony, a liczba aktywnych czujników to {{count}}.",
          "reason_few": "Alarm jest uzbrojony, w trakcie uzbrajania, oczekuje lub jest wyzwolony, a liczba aktywnych czujników to {{count}}.",
          "reason_many": "Alarm jest uzbrojony, w trakcie uzbrajania, oczekuje lub jest wyzwolony, a liczba aktywnych czujników to {{count}}.",
          "impact": "Otwarte lub aktywne czujniki mogą wpływać na gotowość, opóźnienie wejścia/wyjścia lub bieżący kontekst wyzwolenia."
        },
        "sensorAlertsDisabled": {
          "title": "Alerty czujników skonfigurowane, ale wyłączone",
          "description": "Ciche alerty obecności są skonfigurowane, ale nie zadziałają.",
          "reason": "Liczba reguł Alertów czujników: {{count}}, a funkcja Alerty czujników jest wyłączona.",
          "reason_one": "Liczba reguł Alertów czujników: {{count}}, a funkcja Alerty czujników jest wyłączona.",
          "reason_few": "Liczba reguł Alertów czujników: {{count}}, a funkcja Alerty czujników jest wyłączona.",
          "reason_many": "Liczba reguł Alertów czujników: {{count}}, a funkcja Alerty czujników jest wyłączona.",
          "impact": "Główny alarm nie ulega zmianie, ale te reguły wyłącznie powiadamiające nie wyślą powiadomienia, gdy pasujące czujniki lub strefy staną się aktywne."
        },
        "historyDisabled": {
          "title": "Panel Historii wyłączony",
          "description": "Szczegółowy natywny panel Historii nie jest zarejestrowany.",
          "reason": "Ustawienie panelu Historii alarmu jest wyłączone.",
          "impact": "Przegląd nadal może pokazywać krótkie podsumowanie ostatniej aktywności, ale szczegółowe osie czasu, odtwarzanie, mapy cieplne i eksporty są niedostępne w panelu bocznym."
        },
        "noAdmins": {
          "title": "Nie skonfigurowano administratorów",
          "description": "Żaden użytkownik RUBISE nie ma obecnie roli administratora.",
          "reason": "Lista Użytkowników nie zawiera żadnego użytkownika z rolą administratora.",
          "impact": "Zarządzanie i odzyskiwanie mogą stać się niejasne, ponieważ akcje dla administratorów wymagają konta administratora."
        },
        "invalidSchedules": {
          "title": "{{count}} nieprawidłowego harmonogramu",
          "title_one": "{{count}} nieprawidłowy harmonogram",
          "title_few": "{{count}} nieprawidłowe harmonogramy",
          "title_many": "{{count}} nieprawidłowych harmonogramów",
          "description": "Harmonogramów Przepisów nie udało się zarejestrować w mechanizmie harmonogramów.",
          "reason": "Liczba harmonogramów z nieprawidłową konfiguracją czasu, dni, akcji lub zabezpieczeń: {{count}}.",
          "reason_one": "Liczba harmonogramów z nieprawidłową konfiguracją czasu, dni, akcji lub zabezpieczeń: {{count}}.",
          "reason_few": "Liczba harmonogramów z nieprawidłową konfiguracją czasu, dni, akcji lub zabezpieczeń: {{count}}.",
          "reason_many": "Liczba harmonogramów z nieprawidłową konfiguracją czasu, dni, akcji lub zabezpieczeń: {{count}}.",
          "impact": "Te harmonogramy nie będą uruchamiane, dopóki ich konfiguracja nie zostanie poprawiona."
        },
        "noNextRun": {
          "title": "Harmonogramy bez następnego uruchomienia: {{count}}",
          "title_one": "Harmonogramy bez następnego uruchomienia: {{count}}",
          "title_few": "Harmonogramy bez następnego uruchomienia: {{count}}",
          "title_many": "Harmonogramy bez następnego uruchomienia: {{count}}",
          "description": "Niektóre włączone harmonogramy nie mają obecnie zaplanowanego kolejnego uruchomienia.",
          "reason": "Liczba włączonych harmonogramów bez przyszłego terminu uruchomienia: {{count}}.",
          "reason_one": "Liczba włączonych harmonogramów bez przyszłego terminu uruchomienia: {{count}}.",
          "reason_few": "Liczba włączonych harmonogramów bez przyszłego terminu uruchomienia: {{count}}.",
          "reason_many": "Liczba włączonych harmonogramów bez przyszłego terminu uruchomienia: {{count}}.",
          "impact": "Harmonogram może celowo znajdować się poza zakresem lub wymagać dostosowania dni, godziny, akcji albo ograniczeń trybów."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge wyłączony przy sparowanych czujnikach",
          "description": "Sparowane czujniki RF istnieją, ale zintegrowane środowisko RF Bridge jest wyłączone.",
          "reason": "RF Bridge ma zapisane sparowane czujniki, a zintegrowany odbiór RF jest wyłączony.",
          "impact": "Zapisane definicje czujników RF pozostają, ale aktywność RF na żywo nie będzie przetwarzana przez zintegrowany bridge."
        },
        "rfWarnings": {
          "title": "Ostrzeżenia RF Bridge: {{count}}",
          "title_one": "Ostrzeżenia RF Bridge: {{count}}",
          "title_few": "Ostrzeżenia RF Bridge: {{count}}",
          "title_many": "Ostrzeżenia RF Bridge: {{count}}",
          "description": "Diagnostyka RF Bridge wykryła grupy ostrzeżeń, które mogą wymagać przeglądu.",
          "reason": "Liczba aktualnie zgłoszonych grup ostrzeżeń RF Bridge: {{count}}.",
          "reason_one": "Liczba aktualnie zgłoszonych grup ostrzeżeń RF Bridge: {{count}}.",
          "reason_few": "Liczba aktualnie zgłoszonych grup ostrzeżeń RF Bridge: {{count}}.",
          "reason_many": "Liczba aktualnie zgłoszonych grup ostrzeżeń RF Bridge: {{count}}.",
          "impact": "Niektóre czujniki RF mogą mieć problemy z mapowaniem, rozpoznawaniem, filtrowaniem lub możliwością wyzwalania."
        },
        "esphomeWarnings": {
          "title": "Ostrzeżenia ESPHome: {{count}}",
          "title_one": "Ostrzeżenia ESPHome: {{count}}",
          "title_few": "Ostrzeżenia ESPHome: {{count}}",
          "title_many": "Ostrzeżenia ESPHome: {{count}}",
          "description": "Menedżer ESPHome zgłasza wygenerowane ostrzeżenia lub ostrzeżenia na poziomie urządzeń.",
          "reason": "Liczba aktualnie zgłoszonych ostrzeżeń ESPHome: {{count}}.",
          "reason_one": "Liczba aktualnie zgłoszonych ostrzeżeń ESPHome: {{count}}.",
          "reason_few": "Liczba aktualnie zgłoszonych ostrzeżeń ESPHome: {{count}}.",
          "reason_many": "Liczba aktualnie zgłoszonych ostrzeżeń ESPHome: {{count}}.",
          "impact": "Wygenerowane panele lub zarządzane moduły mogą nadal działać, ale przed poleganiem na nich warto sprawdzić ich konfigurację."
        },
        "labels": {
          "reason": "Przyczyna:",
          "impact": "Dlaczego to ważne:"
        },
        "dismiss": "Odrzuć",
        "dismissAria": "Odrzuć: {{title}}",
        "showDismissed": "Pokaż odrzucone ({{count}})",
        "showDismissed_one": "Pokaż odrzucone ({{count}})",
        "showDismissed_few": "Pokaż odrzucone ({{count}})",
        "showDismissed_many": "Pokaż odrzucone ({{count}})",
        "dismissedDescription": "Bieżące komunikaty zostały odrzucone. Wrócą, jeśli zmieni się powiązany stan systemu.",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}” nikogo nie powiadamia",
          "description": "To powiadomienie jest włączone, ale żadna z jego grup nie ma włączonego telefonu ani miejsca docelowego.",
          "reason": "Każda grupa w tej regule jest pusta albo jej urządzenia są wyłączone lub nieprzypisane do administratora.",
          "impact": "Gdy to nastąpi, RUBISE zapisze zdarzenie, ale nikt nie otrzyma powiadomienia. Dodaj urządzenie do grupy lub wybierz inną grupę."
        }
      },
      "registry": {
        "description": "Aktualny stan operacyjny na podstawie wspólnych kontroli zaplecza. Sprawne systemy opcjonalne pozostają zwinięte.",
        "openConfiguration": "Sprawdź konfigurację",
        "healthySystems": "Sprawne systemy ({{count}})",
        "healthySystems_one": "Sprawne systemy ({{count}})",
        "healthySystems_few": "Sprawne systemy ({{count}})",
        "healthySystems_many": "Sprawne systemy ({{count}})",
        "loading": "Trwa ładowanie stanu systemu.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Wymaga uwagi",
          "critical": "Krytyczne",
          "unknown": "Nieznany",
          "disabled": "Wyłączony",
          "not_configured": "Nie skonfigurowano"
        },
        "categories": {
          "core_protection": "Podstawowa ochrona",
          "communications": "Komunikacja",
          "automation": "Automatyzacja",
          "integrity": "Integralność i konserwacja"
        },
        "providers": {
          "alarm_runtime": "Środowisko alarmu",
          "protection_coverage": "Zakres ochrony",
          "sensors": "Czujniki",
          "credentials_access": "Poświadczenia i dostęp",
          "notifications": "Wysyłanie powiadomień",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Przepisy i harmonogramy",
          "sensor_alerts": "Alerty czujników",
          "storage": "Stan magazynu danych",
          "backup_recovery": "Kopie zapasowe i odzyskiwanie",
          "sos_duress": "SOS / Przymus",
          "capability_registry": "Akcje alarmu",
          "guided_test": "Prowadzony test alarmu",
          "phone_departure": "Wyjście telefonu",
          "history_retention": "Przechowywanie historii",
          "configuration_sync": "Synchronizacja konfiguracji",
          "cameras": "Kamery"
        },
        "summary": {
          "sos": "Aktywny incydent SOS: {{active}}",
          "phoneDeparture": "Reguły Inteligentnego uzbrajania: {{rules}}; profile lokalizacji: {{profiles}}",
          "capabilities": "Zarejestrowane miejsca docelowe: {{targets}}; niedostępne: {{unavailable}}",
          "sync": "Rewizja konfiguracji {{revision}} jest zsynchronizowana",
          "history": "Przechowywanie historii: {{days}} dni",
          "guidedTest": "Stan testu prowadzonego: {{status}}",
          "alarmRuntime": "Bieżący stan: {{state}}",
          "protection": "Włączone tryby: {{modes}}, chronione czujniki: {{sensors}}",
          "sensors": "Włączone: {{enabled}}; niedostępne: {{unavailable}}",
          "notifications": "Osiągalne włączone miejsca docelowe: {{available}} z {{eligible}}",
          "mqtt": "Aktywne subskrypcje: {{subscriptions}}",
          "rfBridge": "Sparowane czujniki: {{paired}}; środowisko aktywne: {{runtime}}",
          "esphome": "Włączone urządzenia: {{enabled}}; niedostępne: {{unavailable}}; oczekujące na stan na żywo: {{unknown}}",
          "recipes": "Aktywne automatyzacje: {{active}}; nieprawidłowe: {{invalid}}",
          "sensorAlerts": "Reguły: {{rules}}; zawieszone: {{suspended}}",
          "storage": "Zapisy do głównego magazynu danych są monitorowane",
          "backup": "Dostępne migawki odzyskiwania: {{snapshots}}",
          "checkFailed": "Nie udało się zakończyć tej kontroli stanu",
          "unknown": "Stan jest obecnie nieznany",
          "access": "Użytkownicy: {{users}}; administratorzy: {{admins}}",
          "cameras": "Używane wykrywania z kamer: {{enabled}}; niedostępne: {{unavailable}}",
          "sosClear": "Brak aktywnego incydentu SOS · miejsca docelowe wysyłania: {{targets}}",
          "sosActive": "Aktywny incydent SOS · miejsca docelowe wysyłania: {{targets}}",
          "rfBridgeRunning": "Odbiornik działa · sparowane czujniki: {{paired}}",
          "rfBridgeStopped": "Odbiornik zatrzymany · sparowane czujniki: {{paired}}"
        },
        "metrics": {
          "needs_review": "Wymaga przeglądu",
          "active_incident": "Aktywny incydent",
          "delivery_targets": "Miejsca docelowe wysyłania",
          "profiles": "Profile",
          "targets": "Miejsca docelowe",
          "revision": "Rewizja",
          "retention_days": "Dni przechowywania",
          "active_session": "Aktywna sesja",
          "state": "Stan",
          "transition": "Przejście",
          "enabled_modes": "Włączone tryby",
          "protected_sensors": "Chronione czujniki",
          "zones": "Strefy",
          "enabled": "Włączone",
          "unavailable": "Niedostępne",
          "active": "Aktywne",
          "users": "Użytkownicy",
          "admins": "Administratorzy",
          "reachable": "Osiągalne",
          "needs_attention": "Wymagają uwagi",
          "unknown": "Nieznane",
          "subscriptions": "Subskrypcje",
          "available": "Dostępne",
          "paired": "Sparowane",
          "runtime": "Środowisko uruch.",
          "warnings": "Ostrzeżenia",
          "invalid": "Nieprawidłowe",
          "rules": "Reguły",
          "suspended": "Zawieszone",
          "write_failures": "Błędy zapisu",
          "blocked": "Zapisy zablokowane",
          "recovery_snapshots": "Migawki odzyskiwania",
          "history_pending": "Historia oczekuje na zapis",
          "oldest_unsaved_seconds": "Najstarsza niezapisana zmiana",
          "unmerged_bytes": "Historia jeszcze niescalona",
          "merge_failures": "Błędy scalania",
          "cleanup_backlog": "Zaległości w czyszczeniu",
          "rf_pending": "Nauka RF oczekuje na zapis",
          "rf_unmerged_bytes": "Nauka RF jeszcze niescalona",
          "rf_commit_ms": "Czas ostatniego zapisu RF",
          "rf_cleanup_backlog": "Zaległości w czyszczeniu RF",
          "pending_mutation_estimated_bytes": "Rozmiar niezapisanych zmian",
          "pending_mutation_count": "Niezapisane zmiany",
          "capacity_warning": "Mało miejsca na dysku",
          "capacity_available": "Kontrola dysku działa",
          "recovery_archive_bytes": "Rozmiar archiwum odzyskiwania"
        },
        "issues": {
          "guidedTest": {
            "title": "Ostatni test prowadzony wymaga przeglądu",
            "description": "{{count}} elementu testu nie powiodło się lub wymaga przeglądu przez administratora.",
            "description_one": "{{count}} element testu nie powiódł się lub wymaga przeglądu przez administratora.",
            "description_few": "{{count}} elementy testu nie powiodły się lub wymagają przeglądu przez administratora.",
            "description_many": "{{count}} elementów testu nie powiodło się lub wymaga przeglądu przez administratora.",
            "impact": "Ochrony nie należy uznawać za w pełni zweryfikowaną, dopóki te elementy testu nie zostaną rozwiązane."
          },
          "alarmUnavailable": {
            "title": "Środowisko alarmu jest niedostępne",
            "description": "Główna encja alarmu nie jest obecnie załadowana.",
            "impact": "Nie można polegać na stanie alarmu ani na akcjach bezpieczeństwa, dopóki środowisko nie wróci do działania."
          },
          "transition": {
            "title": "Przejście alarmu wymaga przeglądu",
            "description": "Diagnostyka przejść zgłasza niespójny lub nieudany stan watchdoga.",
            "impact": "Opóźnienie wejścia lub wyjścia może nie zakończyć się zgodnie z oczekiwaniami."
          },
          "noModes": {
            "title": "Żaden tryb alarmu nie jest włączony",
            "description": "Nie można uzbroić ochrony, ponieważ wszystkie tryby alarmu są wyłączone.",
            "impact": "Dom nie ma żadnego użytecznego trybu uzbrojonej ochrony."
          },
          "sensorsUnavailable": {
            "title": "{{count}} włączonego czujnika jest niedostępnych",
            "title_one": "{{count}} włączony czujnik jest niedostępny",
            "title_few": "{{count}} włączone czujniki są niedostępne",
            "title_many": "{{count}} włączonych czujników jest niedostępnych",
            "description": "Skonfigurowane czujniki ochrony nie istnieją lub są niedostępne w Home Assistant.",
            "impact": "Dotknięte obszary mogą nie zgłaszać prób włamania."
          },
          "notificationTarget": {
            "title": "Miejsce docelowe powiadomień wymaga uwagi",
            "description": "Włączone miejsce docelowe jest obecnie niedostępne ({{reason}}).",
            "impact": "Wiadomości alarmowe lub SOS kierowane do tego miejsca docelowego mogą nie dotrzeć."
          },
          "mqtt": {
            "title": "MQTT jest włączony, ale niedostępny",
            "description": "Most MQTT nie może obecnie korzystać z integracji MQTT w Home Assistant.",
            "impact": "Skonfigurowane wejścia i wyjścia MQTT mogą przestać się aktualizować."
          },
          "rfRuntime": {
            "title": "Środowisko RF Bridge jest nieaktywne",
            "description": "Zintegrowany RF Bridge jest włączony, ale żadne środowisko nie jest aktywne.",
            "impact": "Aktywność sparowanych czujników RF może nie docierać do alarmu."
          },
          "esphome": {
            "title": "{{name}} jest niedostępne",
            "description": "RUBISE nie może potwierdzić, że to urządzenie działa. Działające urządzenie zgłasza się co najmniej raz na minutę, a ostatnio nic nie dotarło. Home Assistant może nadal pokazywać je jako dostępne.",
            "impact": "Ten panel lub moduł może nie odbierać ani nie wysyłać aktualizacji alarmu."
          },
          "sensorAlerts": {
            "title": "Reguły Alertów czujników wymagają ręcznej naprawy",
            "description": "{{count}} reguły utraciło zależności powiadomień, których nie można przywrócić automatycznie.",
            "description_one": "{{count}} reguła utraciła zależności powiadomień, których nie można przywrócić automatycznie.",
            "description_few": "{{count}} reguły utraciły zależności powiadomień, których nie można przywrócić automatycznie.",
            "description_many": "{{count}} reguł utraciło zależności powiadomień, których nie można przywrócić automatycznie.",
            "impact": "Te reguły nie będą wysyłać alertów, dopóki ich miejsca docelowe nie zostaną sprawdzone."
          },
          "sensorAlertsSuspended": {
            "title": "Reguły Alertów czujników są tymczasowo zawieszone",
            "description": "{{count}} reguły czeka na usunięte urządzenia powiadomień.",
            "description_one": "{{count}} reguła czeka na usunięte urządzenia powiadomień.",
            "description_few": "{{count}} reguły czekają na usunięte urządzenia powiadomień.",
            "description_many": "{{count}} reguł czeka na usunięte urządzenia powiadomień.",
            "impact": "Te reguły pozostają bezpieczne, ale nie mogą wysyłać alertów, dopóki nie wróci kwalifikująca się trasa."
          },
          "storage": {
            "title": "Zapisy do głównego magazynu danych kończą się błędem",
            "description": "RUBISE wykrył następujące po sobie błędy zapisu do magazynu danych: {{count}}.",
            "description_one": "RUBISE wykrył następujące po sobie błędy zapisu do magazynu danych: {{count}}.",
            "description_few": "RUBISE wykrył następujące po sobie błędy zapisu do magazynu danych: {{count}}.",
            "description_many": "RUBISE wykrył następujące po sobie błędy zapisu do magazynu danych: {{count}}.",
            "impact": "Zmiany konfiguracji mogą nie przetrwać ponownego uruchomienia; natychmiast sprawdź stan magazynu danych."
          },
          "backup": {
            "title": "Odzyskiwanie z kopii nie powiodło się",
            "description": "Ostatni dziennik przywracania zgłasza nieudane odzyskiwanie lub wycofanie.",
            "impact": "Przed kolejnym przywracaniem należy sprawdzić integralność konfiguracji."
          },
          "checkFailed": {
            "title": "Kontrola stanu systemu nie powiodła się",
            "description": "Jeden z podsystemów nie mógł obliczyć swojego bieżącego stanu.",
            "impact": "Pozostałe wyniki kontroli są nadal ważne, ale stan tego podsystemu jest nieznany."
          },
          "history": {
            "title": "Okres przechowywania historii jest nieprawidłowy",
            "description": "Historia alarmu jest włączona, ale jej okres przechowywania jest nieprawidłowy.",
            "impact": "Czyszczenie lub przechowywanie historii nie może działać przewidywalnie, dopóki ustawienie nie zostanie poprawione."
          },
          "sos": {
            "title": "SOS nie ma trasy powiadomień",
            "impact": "Wiadomości alarmowe nie mogą zostać wysłane, dopóki trasa powiadomień nie zostanie przywrócona.",
            "description": "Incydent SOS lub przymusu jest aktywny, ale żadne włączone miejsce docelowe powiadomień się nie kwalifikuje."
          },
          "capabilities": {
            "title": "Miejsca docelowe akcji alarmu wymagają przeglądu",
            "description": "Włączone miejsca docelowe akcji jawnie niedostępne: {{count}}.",
            "description_one": "Włączone miejsca docelowe akcji jawnie niedostępne: {{count}}.",
            "description_few": "Włączone miejsca docelowe akcji jawnie niedostępne: {{count}}.",
            "description_many": "Włączone miejsca docelowe akcji jawnie niedostępne: {{count}}.",
            "impact": "Przepisy lub elementy sterujące korzystające z tych miejsc docelowych mogą nie zakończyć się powodzeniem."
          },
          "phoneDeparture": {
            "title": "Profile Wyjścia telefonu wymagają przeglądu",
            "description": "Profile Inteligentnego uzbrajania lub lokalizacji z nieprawidłowymi zależnościami: {{count}}.",
            "description_one": "Profile Inteligentnego uzbrajania lub lokalizacji z nieprawidłowymi zależnościami: {{count}}.",
            "description_few": "Profile Inteligentnego uzbrajania lub lokalizacji z nieprawidłowymi zależnościami: {{count}}.",
            "description_many": "Profile Inteligentnego uzbrajania lub lokalizacji z nieprawidłowymi zależnościami: {{count}}.",
            "impact": "Uzbrajanie na podstawie wyjścia może nie działać, dopóki te profile nie zostaną naprawione."
          },
          "cameraDetection": {
            "title": "Niedostępne wejścia wykrywania z kamer: {{count}}",
            "title_one": "Niedostępne wejścia wykrywania z kamer: {{count}}",
            "title_few": "Niedostępne wejścia wykrywania z kamer: {{count}}",
            "title_many": "Niedostępne wejścia wykrywania z kamer: {{count}}",
            "impact": "Dotknięte kanały alarmu lub alertów z kamer nie mogą zgłaszać nowych wykryć.",
            "description": "Skonfigurowana encja wykrywania z kamery nie istnieje lub jest niedostępna w Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Żaden czujnik nie chroni Twojego domu",
            "description": "Masz czujniki, ale żaden włączony tryb uzbrojenia ich nie używa.",
            "impact": "Uzbrojenie niczego nie wykryje, dopóki jakiś tryb nie będzie pilnował strefy z czujnikami."
          },
          "sensorAlertsNoPhone": {
            "description": "Reguły alertów bez nikogo do powiadomienia: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} wymaga nowego oprogramowania",
            "description": "Oprogramowanie tego urządzenia jest za stare dla tej wersji RUBISE, więc nic, co ono wysyła, nie dociera. W panelu RUBISE otwórz ESPHome Manager, wygeneruj ponownie plik urządzenia i wgraj go.",
            "impact": "Do tego czasu klawiatura ani czytnik nie może uzbroić ani rozbroić alarmu, a przekaźnik nie przekazuje sygnałów swoich czujników 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Czujniki 433 MHz mogą pokazywać stary stan",
            "description": "Dla żadnego przekaźnika nie ma potwierdzenia, że działa, więc RUBISE nie odbiera nic z Twoich czujników 433 MHz ({{count}}). Każdy nadal pokazuje swój ostatni stan.",
            "impact": "Otwarte drzwi mogą być widoczne jako zamknięte, a te czujniki nie mogą wywołać alarmu."
          }
        },
        "details": "Szczegóły ({{count}})",
        "details_one": "Szczegóły ({{count}})",
        "details_few": "Szczegóły ({{count}})",
        "details_many": "Szczegóły ({{count}})",
        "noConfigured": "Brak skonfigurowanych systemów"
      },
      "activity": {
        "title": "Ostatnia aktywność",
        "description": "Lekki widok ostatniej aktywności czujników. Pełny dziennik zdarzeń znajdziesz w Historii.",
        "empty": "Brak jeszcze dostępnej ostatniej aktywności.",
        "unknownTime": "Nieznany czas",
        "justNow": "przed chwilą",
        "minutesAgo": "{{count}} min temu",
        "minutesAgo_one": "{{count}} min temu",
        "minutesAgo_few": "{{count}} min temu",
        "minutesAgo_many": "{{count}} min temu",
        "hoursAgo": "{{count}} godz. temu",
        "hoursAgo_one": "{{count}} godz. temu",
        "hoursAgo_few": "{{count}} godz. temu",
        "hoursAgo_many": "{{count}} godz. temu"
      },
      "quickActions": {
        "title": "Szybkie akcje",
        "description": "Przejdź do odpowiedniego obszaru konfiguracji lub zarządzania.",
        "sensors": "Czujniki",
        "sensorAlerts": "Alerty czujników",
        "notifications": "Powiadomienia",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Menedżer ESPHome",
        "recipes": "Przepisy",
        "alarmCard": "Karta alarmu",
        "history": "Historia",
        "guidedTest": "Uruchom prowadzony test alarmu"
      }
    },
    "users": {
      "title": "Użytkownicy",
      "addUser": "Dodaj użytkownika",
      "editUser": "Edytuj użytkownika",
      "name": "Nazwa",
      "role": "Rola",
      "pin": "Kod PIN",
      "adminPin": "Kod PIN admina",
      "adminPinAddHelp": "Wymagany do autoryzacji dodania użytkownika",
      "accountEnabled": "Konto włączone",
      "noUsers": "Nie skonfigurowano użytkowników",
      "credentials": "Poświadczenia",
      "credentialEnrollment": "Rejestracja poświadczeń",
      "pinLockout": "Blokada kodu PIN",
      "sosDuressMode": "Tryb SOS / Przymus",
      "sosSources": "Źródła SOS",
      "rfidTags": "Tagi RFID",
      "fingerprints": "Odciski palców",
      "roles": {
        "admin": "Admin",
        "user": "Użytkownik",
        "guest": "Gość"
      },
      "errors": {
        "adminPinRequiredAdd": "Do dodawania użytkowników wymagany jest kod PIN administratora",
        "nameRequired": "Nazwa jest wymagana",
        "pinRequired": "Kod PIN jest wymagany",
        "pinMin4": "Kod PIN musi mieć co najmniej 4 cyfry",
        "addFailed": "Nie udało się dodać użytkownika",
        "saveFailed": "Nie udało się zapisać użytkownika",
        "currentAdminPinRequired": "Wymagany jest bieżący kod PIN administratora",
        "newPinRequired": "Nowy kod PIN jest wymagany",
        "pinsDoNotMatch": "Kody PIN nie są zgodne",
        "changePinFailed": "Nie udało się zmienić kodu PIN",
        "adminPinRequiredRemove": "Do usuwania użytkowników wymagany jest kod PIN administratora",
        "removeFailed": "Nie udało się usunąć użytkownika",
        "lockoutMaxFailures": "Maksymalna liczba błędów musi mieścić się w przedziale od 1 do 50",
        "lockoutInitial": "Początkowy czas blokady musi mieścić się w przedziale od 1 do 86400 sekund",
        "lockoutMultiplier": "Mnożnik musi mieścić się w przedziale od 1 do 100",
        "confirmDefaultSosPin": "Przed włączeniem SOS potwierdź domyślny kod PIN SOS",
        "adminPinRequired": "Wymagany jest kod PIN administratora",
        "sosPinMin6": "Kod PIN SOS musi mieć co najmniej 6 cyfr",
        "pickManagedSensor": "Najpierw wybierz zarządzany czujnik",
        "managedSensorNotFound": "Nie znaleziono zarządzanego czujnika",
        "selectManagedPanel": "Wybierz zarządzaną centralkę alarmową",
        "credentialStartFailed": "Nie udało się rozpocząć rejestracji",
        "credentialUpdateFailed": "Nie udało się zaktualizować poświadczenia",
        "credentialRemoveFailed": "Nie udało się usunąć poświadczenia",
        "credentialCancelFailed": "Nie udało się anulować rejestracji",
        "fingerprint_slot_in_use": "Tego miejsca używa teraz inny odcisk palca. Usuń ten odcisk i zarejestruj palec ponownie.",
        "enrollment_active": "Inna rejestracja jeszcze trwa. Najpierw ją anuluj albo poczekaj, aż się skończy."
      },
      "lockout": {
        "enable": "Włącz blokadę",
        "enableHelp": "Blokuj dostęp po powtarzających się błędach kodu PIN",
        "logFailedAttempts": "Rejestruj nieudane próby",
        "logFailedAttemptsHelp": "Zapisuj każdy błędny kod PIN w historii aktywności",
        "maxFailures": "Maks. liczba błędów przed blokadą",
        "maxFailuresHelp": "Kolejne błędne kody PIN, które wywołują pierwszą blokadę",
        "initialDuration": "Początkowy czas blokady",
        "initialDurationHelp": "Jak długo trwa pierwsza blokada",
        "escalationMultiplier": "Mnożnik eskalacji",
        "escalationMultiplierHelp": "Każda kolejna blokada trwa tyle razy dłużej",
        "units": {
          "failures": "błędy",
          "seconds": "sekundy",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Źródła SOS powinny być dedykowanymi wejściami tylko na wypadek zagrożenia. Gdy zarządzany czujnik jest tu używany, zostaje przeniesiony do ukrytej strefy SOS i wyłączony ze wszystkich zwykłych trybów alarmu.",
        "activeIncident": "Aktywny incydent: {{type}} o {{time}}",
        "noActiveIncident": "Brak aktywnego incydentu SOS",
        "enable": "Włącz tryb SOS / Przymus",
        "enableHelp": "Pozwala kodowi PIN przymusu i skonfigurowanym źródłom tworzyć incydenty SOS",
        "confirmDefaultPin": "Potwierdź domyślny kod PIN SOS",
        "confirmDefaultPinHelp": "Wymagane przed włączeniem, gdy awaryjny kod PIN nadal ma wartość domyślną.",
        "enablePin": "Włącz kod PIN SOS",
        "enablePinHelp": "Rozpoznawaj dedykowany kod PIN SOS dla akcji uzbrajania i rozbrajania",
        "allowDuringLockout": "Zezwalaj podczas blokady",
        "allowDuringLockoutHelp": "Pozwala używać kodu PIN SOS i kodu PIN przymusu podczas blokady kodu PIN. Po 3 błędnych kodach PIN wszystkie kody PIN są zablokowane do końca blokady.",
        "pinBehavior": "Zachowanie kodu PIN",
        "pinBehaviorHelp": "Ciche rozbrojenie jest przeznaczone na sytuacje wymuszonego rozbrojenia",
        "sourceBehavior": "Zachowanie źródła",
        "sourceBehaviorHelp": "Samodzielne SOS nie zmienia stanu alarmu",
        "silentDisarm": "Ciche rozbrojenie",
        "standaloneSos": "Samodzielne SOS",
        "logIncidents": "Rejestruj incydenty SOS",
        "logIncidentsHelp": "Zapisuj wpisy w dzienniku audytu SOS dostępnym tylko dla administratorów",
        "requireAdminClear": "Wymagaj kodu PIN administratora do zamknięcia",
        "requireAdminClearHelp": "Gdy włączone, zamknięcie incydentu wymaga kodu PIN administratora",
        "notifyGroupsHelp": "Miejsca docelowe reguły powiadomień sos_triggered",
        "notifyDevices": "Powiadamiaj urządzenia",
        "notifyDevicesHelp": "Bezpośrednie urządzenia docelowe reguły powiadomień sos_triggered",
        "noEnabledDevices": "Brak włączonych urządzeń",
        "noSources": "Nie skonfigurowano źródeł SOS",
        "sourceMetaManaged": "Zarządzany czujnik {{id}} - {{summary}}",
        "sourceMetaLegacy": "źródło starszego typu",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Zmień kod PIN SOS",
        "addSource": "Dodaj źródło",
        "changePinTitle": "Zmień kod PIN SOS",
        "newPin": "Nowy kod PIN SOS",
        "confirmPin": "Potwierdź kod PIN SOS",
        "pinMinHelp": "Minimum 6 cyfr",
        "clearIncidentTitle": "Zamknij incydent SOS",
        "clearWarning": "Zamknięcie SOS potwierdza aktywny incydent.",
        "clearAdminDisabled": "Wymóg kodu PIN administratora jest wyłączony dla operacji zamykania.",
        "clearPolicyTitle": "Zasady zamykania",
        "clearPolicyWarning": "Zmiana tego ustawienia wymaga kodu PIN administratora.",
        "addSourceTitle": "Dodaj źródło SOS",
        "editSourceTitle": "Edytuj źródło SOS",
        "sourceDialogWarning": "Źródła SOS trzeba najpierw dodać jako zarządzane czujniki na kartach Czujniki lub Urządzenia. Wybierz tu dedykowany czujnik tylko na wypadek zagrożenia; zostanie usunięty ze zwykłych stref i umieszczony w ukrytej strefie SOS.",
        "sourceDialogHelp": "Wybrany czujnik może wyzwalać SOS ze zdarzeń RF Bridge, powiązań encji HA, zewnętrznych źródeł zdarzeń lub ręcznych/własnych wstrzyknięć czujników, o ile te wejścia wskazują na ten zarządzany czujnik.",
        "pickManagedSensor": "Wybierz źródło zarządzanego czujnika...",
        "noManagedSensors": "Brak dostępnych zarządzanych czujników. Najpierw dodaj wejście alarmowe w Czujnikach lub Urządzeniach, a potem wróć tutaj.",
        "supportedThrough": "Obsługiwane przez: {{summary}}",
        "movedToTab": "Zachowanie SOS i Przymusu jest teraz konfigurowane na karcie SOS / Przymus. Poświadczenia użytkowników pozostają tutaj; zachowanie alarmowe, źródła i narzędzia incydentów znajdują się we wspólnym, dedykowanym przepływie.",
        "openSosTab": "Otwórz SOS / Przymus"
      },
      "dialogs": {
        "changePinTitle": "Zmień kod PIN - {{name}}",
        "currentAdminPin": "Bieżący kod PIN administratora",
        "newPin": "Nowy kod PIN",
        "confirmNewPin": "Potwierdź nowy kod PIN",
        "removeUserTitle": "Usuń użytkownika - {{name}}",
        "removeUserWarning": "To trwale usuwa użytkownika {{name}} z systemu. Jego nazwa nie będzie już pojawiać się w przyszłych wpisach dziennika aktywności. Aby zachować historię i jednocześnie zablokować dostęp, wybierz zamiast tego Edytuj -> wyłącz konto.",
        "removalAuthHelp": "Wymagane do autoryzacji usunięcia",
        "removeUser": "Usuń użytkownika"
      },
      "credentialsPanel": {
        "help": "Poświadczenia sprzętowe podlegają istniejącym uprawnieniom roli tego użytkownika.",
        "addTag": "Dodaj tag",
        "addRfid": "Dodaj RFID",
        "addFingerprint": "Dodaj odcisk palca",
        "rfidTags": "Tagi RFID",
        "fingerprints": "Odciski palców",
        "tagIdentities": "Tożsamości tagów",
        "noRfid": "Brak przypisanych poświadczeń RFID.",
        "noFingerprints": "Brak przypisanych odcisków palców.",
        "noTagIdentities": "Brak przypisanych ujednoliconych tożsamości tagów.",
        "rfidTag": "Tag RFID",
        "fingerprint": "Odcisk palca",
        "tagIdentity": "Tożsamość tagu",
        "noTagAliases": "Brak aliasów",
        "linkAlias": "Powiąż alias",
        "revokeAlias": "Odwołaj alias",
        "deleteAlias": "Usuń alias",
        "revoked": "Odwołany",
        "unverified": "Niezweryfikowany",
        "finger": "Palec {{id}}",
        "maskedUidUnavailable": "Zamaskowane UID niedostępne",
        "panel": "Panel {{id}}",
        "confidence": "Pewność {{value}}",
        "created": "Utworzono {{value}}",
        "lastUsed": "Ostatnio użyte {{value}}",
        "noActiveEnrollment": "Brak aktywnej rejestracji poświadczeń.",
        "fingerprintEnrollmentActive": "Rejestracja odcisku palca aktywna",
        "rfidEnrollmentActive": "Rejestracja RFID aktywna",
        "tagEnrollmentActive": "Rejestracja tagu aktywna",
        "enrollmentUser": "Użytkownik: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Czytnik: {{reader}}",
        "enrollmentStarted": "Rozpoczęto: {{time}}",
        "enrollmentExpires": "Wygasa: {{time}}",
        "fingerSlot": "Miejsce na palec: {{id}}",
        "tagScanProgress": "Zarejestrowane skany tagu: {{count}} z 2. Zeskanuj ten sam tag po raz drugi, aby go zweryfikować.",
        "tagScanProgress_one": "Zarejestrowane skany tagu: {{count}} z 2. Zeskanuj ten sam tag po raz drugi, aby go zweryfikować.",
        "tagScanProgress_few": "Zarejestrowane skany tagu: {{count}} z 2. Zeskanuj ten sam tag po raz drugi, aby go zweryfikować.",
        "tagScanProgress_many": "Zarejestrowane skany tagu: {{count}} z 2. Zeskanuj ten sam tag po raz drugi, aby go zweryfikować.",
        "capturedAlias": "Zarejestrowany alias: {{value}}",
        "cancelEnrollment": "Anuluj rejestrację",
        "addCredentialTitle": "Dodaj {{type}} - {{user}}",
        "addTagTitle": "Dodaj tag - {{user}}",
        "linkAliasTitle": "Powiąż alias - {{name}}",
        "enrollHelp": "Rozpoczyna 3-minutowe okno rejestracji na wybranej zarządzanej centralce alarmowej. Następne zdarzenie: {{event}} zostanie powiązane z tym użytkownikiem.",
        "tagEnrollHelp": "Rozpoczyna prowadzone okno rejestracji tagu. Skany podczas rejestracji są rejestrowane wyłącznie na potrzeby konfiguracji i nie uzbroją ani nie rozbroją alarmu. Zeskanuj ten sam tag dwa razy, a następnie potwierdź.",
        "linkAliasHelp": "Powiązuje nowy alias dla konkretnego czytnika z wybraną tożsamością tagu. Istniejąca tożsamość i uprawnienia pozostają bez zmian.",
        "fingerprintCompletion": "zakończenie rejestracji odcisku palca",
        "rfidScan": "skan tagu RFID",
        "selectPanel": "Wybierz zarządzaną centralkę alarmową...",
        "defaultHaTagReader": "Domyślny czytnik tagów Home Assistant",
        "labelOptional": "Etykieta (opcjonalnie)",
        "fingerprintLabelHelp": "Przyjazna nazwa tego zapisanego odcisku palca",
        "rfidLabelHelp": "Przyjazna nazwa tego zapisanego tagu",
        "tagIdentityLabelHelp": "Przyjazna nazwa tej ujednoliconej tożsamości tagu",
        "startEnrollment": "Rozpocznij rejestrację",
        "startTagEnrollment": "Rozpocznij rejestrację tagu",
        "starting": "Uruchamianie...",
        "confirmTagTitle": "Potwierdź rejestrację tagu",
        "confirmTagHelp": "Potwierdź zweryfikowany alias tagu {{value}}. Surowe ID tagów nigdy nie są tu pokazywane ani przechowywane.",
        "confirmTag": "Potwierdź tag",
        "confirming": "Potwierdzanie...",
        "confirmTagFailed": "Nie udało się potwierdzić rejestracji tagu.",
        "tagProtection": "Ochrona tagu",
        "compositeProtected": "Chronione przez UID + NDEF",
        "compositeProtectedHelp": "Ścisła weryfikacja złożona wymaga tego samego sprzętowego UID i pełnej, uporządkowanej zawartości NDEF na czytniku PN532.",
        "uidOnlyLegacy": "Tylko UID · słabsza",
        "uidOnlyLegacyHelp": "To starsze poświadczenie weryfikuje tylko sprzętowe UID i może zostać sklonowane. Zeskanuj je dwa razy na czytniku PN532, aby je ulepszyć.",
        "compositeEnrollmentHelp": "Ten czytnik PN532 zapisze ścisły odcisk UID + pełny NDEF po dwóch zgodnych skanach.",
        "uidOnlyEnrollmentWarning": "Ten czytnik nie może zweryfikować NDEF. Rejestracja będzie obejmować tylko UID i zapewnia słabszą ochronę przed klonowaniem.",
        "tagDetails": "Bezpieczne szczegóły tagu",
        "haUuidPresent": "UUID tagu Home Assistant obecny",
        "haUuidAbsent": "Brak UUID tagu Home Assistant",
        "uidStage": "Sprzętowe UID",
        "ndefStage": "Zawartość NDEF",
        "haUuidStage": "UUID Home Assistant",
        "notRequired": "Niewymagane",
        "revokeAliasTitle": "Odwołaj alias tagu",
        "revokeAliasHelp": "Odwołanie {{value}} wyłącza ten alias, ale zachowuje ślad audytu i rekord tożsamości tagu.",
        "deleteAliasTitle": "Usuń alias tagu",
        "deleteAliasHelp": "Usunięcie {{value}} usuwa ten alias z tożsamości. Użyj odwołania, jeśli chcesz zachować widoczny, wyłączony rekord.",
        "removeRfidTitle": "Usuń tag RFID",
        "removeFingerprintTitle": "Usuń odcisk palca",
        "removeHelp": "To usuwa {{name}}. Usunięcie odcisku palca usuwa też miejsce z fizycznego czytnika, zanim zostanie usunięte mapowanie w zapleczu.",
        "removing": "Usuwanie...",
        "cancelTitle": "Anuluj rejestrację poświadczenia",
        "cancelHelp": "Anulowanie z tej samej sesji zwykle nie wymaga kodu PIN administratora. Jeśli zaplecze o niego poprosi, wpisz go tutaj i spróbuj ponownie.",
        "adminPinOptional": "Kod PIN admina (opcjonalnie)",
        "cancelling": "Anulowanie...",
        "enrollmentErrors": {
          "wrong_reader": "Zeskanuj na wybranym czytniku.",
          "wrong_source": "Zeskanuj z wybranego typu źródła.",
          "reader_enrollment_disabled": "Rejestracja jest wyłączona dla tego czytnika.",
          "credential_value_missing": "Skan nie zawierał użytecznej wartości tagu.",
          "enrollment_mismatch": "Drugi skan nie zgadza się z pierwszym. Zeskanuj ten sam tag ponownie.",
          "ndef_unavailable": "Czytnik nie mógł odczytać komunikatu NDEF wymaganego przez to poświadczenie.",
          "ndef_malformed": "Tag zwrócił nieprawidłową zawartość NDEF.",
          "ndef_too_large": "Komunikat NDEF przekracza limit bezpieczeństwa 2 KiB.",
          "reader_cannot_verify_composite": "Wybrany czytnik nie może zweryfikować złożonego poświadczenia tagu. Użyj czytnika PN532 z aktualnym oprogramowaniem sprzętowym RUBISE.",
          "ha_tag_uuid_invalid": "Komunikat NDEF zawiera nieprawidłowy UUID tagu Home Assistant.",
          "device_failed": "Moduł odcisków palców nie mógł dokończyć rejestracji.",
          "fingerprint_slot_owned": "Ten odcisk palca jest już zarejestrowany dla użytkownika RUBISE. Nic nie zmieniono.",
          "storage_write_failed": "Moduł nie mógł zapisać wzorca odcisku palca. Sprawdź moduł i spróbuj ponownie.",
          "features_not_found": "Czujnik nie mógł wyodrębnić wystarczającej ilości szczegółów odcisku palca. Ułóż palec ponownie i spróbuj jeszcze raz.",
          "sensor_error": "Czujnik odcisków palców odrzucił operację rejestracji. Sprawdź jego połączenie i spróbuj ponownie.",
          "image_too_messy": "Obraz odcisku palca był zbyt niewyraźny. Wyczyść czujnik, ułóż palec ponownie i spróbuj jeszcze raz.",
          "invalid_slot": "Moduł odrzucił wybrane miejsce na odcisk palca. Odśwież spis zapisanych miejsc i spróbuj ponownie.",
          "scans_do_not_match": "Dwa skany odcisku palca nie zgadzają się. Nic nie zarejestrowano; spróbuj ponownie tym samym palcem i ułóż go inaczej między skanami.",
          "wrong_reader_named": "Ten skan pochodzi z czytnika {{reader}}. Zeskanuj na wybranym czytniku albo anuluj i wybierz {{reader}}.",
          "wrong_reader_disabled": "Ten skan pochodzi z czytnika {{reader}}, który jest wyłączony. Anuluj, włącz {{reader}} w sekcji „Powiązania czytników”, a potem wybierz go przy ponownej rejestracji.",
          "credential_used_by_action_tag": "Ten tag uruchamia już działania, więc nie może być osobistym tagiem."
        },
        "tagVerified": "Tag zweryfikowany - zarejestrowano 2 z 2 zgodnych skanów.",
        "waitingForConfirmation": "Oczekiwanie na potwierdzenie administratora.",
        "confirmationExpiresIn": "Potwierdzenie wygasa za: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Kod PIN administratora nie został zaakceptowany. Zweryfikowany tag nadal czeka na potwierdzenie.",
          "config_lock_required": "Wymagana jest autoryzacja Blokady konfiguracji.",
          "enrollment_not_found": "Ta sesja rejestracji już nie istnieje. Rozpocznij rejestrację ponownie.",
          "enrollment_not_verified": "Przed potwierdzeniem zeskanuj ten sam tag dwa razy.",
          "enrollment_expired": "Okno skanowania tagu wygasło. Rozpocznij rejestrację ponownie.",
          "confirmation_expired": "Okno potwierdzenia wygasło. Rozpocznij rejestrację ponownie.",
          "credential_missing": "Zweryfikowane poświadczenie nie jest już dostępne. Rozpocznij rejestrację ponownie.",
          "credential_already_assigned_same_user": "Ten tag jest już przypisany do tego użytkownika.",
          "credential_already_assigned_other_user": "Ten tag jest już przypisany do innego użytkownika RUBISE. Usuń go lub przenieś przed ponowną rejestracją.",
          "user_not_found": "Wybrany użytkownik już nie istnieje.",
          "reader_not_found": "Wybrany czytnik tagów już nie istnieje.",
          "reader_disabled": "Wybrany czytnik tagów jest wyłączony.",
          "storage_failed": "Nie udało się zapisać poświadczenia. Zweryfikowany tag pozostaje dostępny; spróbuj ponownie.",
          "instance_reloaded": "Rejestracja została anulowana, ponieważ RUBISE Home Alarm został załadowany ponownie. Rozpocznij rejestrację ponownie."
        },
        "fingerprintSavedAs": "Zapisano jako {{label}}.",
        "enrollmentExpiresIn": "Rejestracja wygasa za: {{time}}",
        "fingerprintSuccess": "Odcisk palca zarejestrowany pomyślnie.",
        "fingerprintFailed": "Rejestracja odcisku palca zakończona: {{reason}}",
        "fingerprintProgress": "Zaakceptowano odczyt odcisku palca {{current}} z {{total}}.",
        "fingerprintReposition": "Unieś palec, ułóż go ponownie i zeskanuj jeszcze raz.",
        "fingerprintReady": "Przyłóż ten sam palec do czujnika {{total}} razy. Po każdym zaakceptowanym odczycie unieś palec i ułóż go ponownie.",
        "fingerprintFinalizing": "Oba skany zaakceptowano. Weryfikowanie zapisanego wzorca i zatwierdzanie jego chronionego powiązania...",
        "tagReaderChoiceHelp": "Wybierz czytnik, na którym zeskanujesz tag. Po rozpoczęciu rejestracji zeskanuj tag dwa razy.",
        "tagScanFirst": "Zeskanuj tag na wybranym czytniku.",
        "tagReviewHelp": "Sprawdź szczegóły, a następnie rozpocznij rejestrację i zeskanuj tag dwa razy na tym czytniku.",
        "tagEnrolled": "Tag zarejestrowany",
        "rfidEnrolled": "Poświadczenie RFID zarejestrowane",
        "fingerprintEnrolled": "Odcisk palca zarejestrowany",
        "enrollmentFailed": "Rejestracja nie została ukończona",
        "enrollmentEnded": "Rejestracja zakończona: {{reason}}",
        "panelScannerGroup": "Skaner panelu alarmowego",
        "panelScannerBusy": "{{panel}} (zajęty)",
        "panelScannerHelp": "Panel pokazuje imię i nazwisko osoby i rejestruje następny kod QR, kod kreskowy lub tag NFC, który odczyta. Wystarczy jeden skan.",
        "copyNote": "Wydrukowane kody QR i kody kreskowe można skopiować. Używaj ich tam, gdzie kopia jest akceptowalnym ryzykiem.",
        "panelScanTitle": "Zeskanuj na panelu alarmowym",
        "panelScanWaiting": "Oczekiwanie na skan na {{panel}}.",
        "panelScanRegistered": "Zarejestrowano: {{value}}",
        "panelScanSameUser": "Ta osoba ma już ten kod lub tag.",
        "panelScanOtherUser": "Ten kod lub tag należy już do kogoś innego. Nic nie zmieniono.",
        "panelScanExpired": "Nic nie zeskanowano na czas.",
        "panelScanCancelled": "Żądanie skanowania zostało anulowane.",
        "panelScanAction": "Zeskanuj na panelu alarmowym",
        "panelScannerChoose": "Lub zeskanuj tabletem z panelem alarmowym:",
        "panelScanHold": "{{panel}} prosi teraz o skan dla: {{user}}. Przytrzymaj kod QR, kod kreskowy lub tag NFC przy jego kamerze lub czytniku NFC.",
        "panelScanHelp": "Zarejestruj kod QR, kod kreskowy lub tag NFC za pomocą kamery lub czytnika NFC tabletu z RUBISE App pracującego jako Panel alarmowy. Wystarczy jeden skan. Administratorzy mogą to zrobić także w RUBISE App, w sekcji Narzędzia → Tagi.",
        "panelScanNoPanels": "Nie połączono jeszcze żadnego Panelu alarmowego. Nadaj tabletowi rolę Panelu alarmowego w RUBISE App, aby skanować nim tutaj."
      },
      "temporaryAccess": {
        "title": "Dostęp tymczasowy",
        "addGuest": "Dodaj gościa tymczasowego",
        "enable": "Włącz dostęp tymczasowy",
        "help": "Ogranicz tego użytkownika i wszystkie jego poświadczenia do okna czasowego. Wygaśnięcie odrzuca dostęp, ale nie wyłącza ani nie usuwa użytkownika.",
        "starts": "Początek",
        "ends": "Koniec",
        "timezone": "Strefa czasowa",
        "quickDuration": "Szybki czas trwania",
        "sharedGuestWarning": "Wspólne konta gości zmniejszają dokładność audytu, ponieważ kilka osób może używać tego samego kodu PIN lub tagu.",
        "quick2h": "2 godziny",
        "quick4h": "4 godziny",
        "quick1d": "1 dzień",
        "quickWeekend": "Weekend",
        "quick1w": "1 tydzień",
        "credentialsFollow": "Poświadczenia tego użytkownika podlegają temu samemu oknu dostępu tymczasowego.",
        "unlimited": "Dostęp bez ograniczeń",
        "activeUntil": "Aktywny do: {{time}}",
        "startsAt": "Początek: {{time}}",
        "expiredAt": "Wygasł: {{time}}",
        "status": {
          "unlimited": "Bez ograniczeń",
          "active": "Tymczasowy aktywny",
          "scheduled": "Zaplanowany",
          "expired": "Wygasł",
          "disabled": "Wyłączony"
        },
        "errors": {
          "endRequired": "Wybierz czas zakończenia dostępu tymczasowego",
          "invalidRange": "Czas zakończenia dostępu tymczasowego musi być późniejszy niż czas rozpoczęcia"
        },
        "filters": {
          "all": "Wszyscy",
          "active": "Aktywni",
          "scheduled": "Zaplanowani",
          "expired": "Wygasli",
          "disabled": "Wyłączeni",
          "temporary": "Tylko tymczasowi"
        },
        "noFilterMatches": "Żaden użytkownik nie pasuje do tego filtra"
      },
      "modern": {
        "summary": {
          "total": "Użytkownicy",
          "active": "Aktywni",
          "expired": "Wygasli",
          "disabled": "Wyłączeni",
          "scheduled": "Zaplanowani",
          "temporary": "Tymczasowi"
        },
        "status": {
          "active": "Aktywny",
          "expired": "Wygasł",
          "disabled": "Wyłączony",
          "scheduled": "Zaplanowany"
        },
        "noPin": "Brak kodu PIN",
        "setPin": "Ustaw kod PIN",
        "temporary": "Tymczasowy",
        "editUser": "Edytuj użytkownika",
        "configured": "Skonfigurowano",
        "managePin": "Zarządzaj kodem PIN",
        "expandUser": "Rozwiń: {{name}}",
        "changePin": "Zmień kod PIN",
        "filterLabel": "Filtruj użytkowników",
        "search": "Szukaj użytkowników",
        "userEnabled": "Użytkownik włączony",
        "collapseUser": "Zwiń: {{name}}",
        "accessWindow": "Okno dostępu",
        "userId": "ID użytkownika: {{id}}",
        "currentAccess": "Bieżący dostęp",
        "notConfigured": "Nie skonfigurowano",
        "lockoutPolicy": "Zasady blokady",
        "pinConfigured": "Kod PIN skonfigurowany",
        "securityStatus": "Stan zabezpieczeń",
        "credentialSummary": "{{count}} poświadczenia",
        "credentialSummary_one": "{{count}} poświadczenie",
        "credentialSummary_few": "{{count}} poświadczenia",
        "credentialSummary_many": "{{count}} poświadczeń",
        "credentialAccess": "Dostęp poświadczeń",
        "summaryLabel": "Podsumowanie dostępu użytkowników",
        "accessPermissions": "Dostęp i uprawnienia",
        "noCredentials": "Brak przypisanych poświadczeń",
        "sharedLockoutPolicy": "Używa systemowych zasad blokady kodu PIN",
        "removalImpact": "Poświadczenia dotknięte usunięciem użytkownika",
        "noMatches": "Żaden użytkownik nie pasuje do tych filtrów lub wyszukiwania.",
        "roleDescriptions": {
          "guest": "Ograniczony dostęp do alarmu zgodnie ze skonfigurowaną rolą i oknem dostępu.",
          "user": "Standardowy dostęp do sterowania alarmem zgodnie ze skonfigurowanymi uprawnieniami roli.",
          "admin": "Pełny dostęp do konfiguracji i sterowania alarmem, z zastrzeżeniem wymagań dotyczących kodu PIN i Blokady konfiguracji. Profile Admin mogą zmieniać każde ustawienie i otwierać konfigurację z aplikacji. Do codziennego użytku przypisz profil Użytkownik."
        },
        "roleChangeWarning": "Zmiana roli z {{from}} na {{to}} zmienia to, co ten użytkownik może autoryzować.",
        "pinInactiveHelp": "Ten kod PIN pozostaje zapisany, ale nie może autoryzować akcji, gdy użytkownik jest nieaktywny.",
        "securitySummary": "Bieżący dostęp: {{status}}. Liczba poświadczeń sprzętowych dziedziczących rolę i okno dostępu tego użytkownika: {{count}}.",
        "securitySummary_one": "Bieżący dostęp: {{status}}. Liczba poświadczeń sprzętowych dziedziczących rolę i okno dostępu tego użytkownika: {{count}}.",
        "securitySummary_few": "Bieżący dostęp: {{status}}. Liczba poświadczeń sprzętowych dziedziczących rolę i okno dostępu tego użytkownika: {{count}}.",
        "securitySummary_many": "Bieżący dostęp: {{status}}. Liczba poświadczeń sprzętowych dziedziczących rolę i okno dostępu tego użytkownika: {{count}}.",
        "noCredentialsHelp": "Dodaj tag, poświadczenie RFID lub odcisk palca, aby zgodne zaufane czytniki mogły identyfikować tego użytkownika.",
        "disableWarning": "Wyłączenie tego użytkownika natychmiast uniemożliwia autoryzowanie akcji alarmu jego kodem PIN i poświadczeniami.",
        "subtitle": "Zarządzaj uprawnieniami użytkowników, kodami PIN, dostępem tymczasowym i poświadczeniami, takimi jak tagi, RFID i odciski palców.",
        "pinSecurityHelp": "Kody PIN autoryzują obsługiwane akcje alarmu i podlegają blokadzie kodu PIN oraz stanowi dostępu tego użytkownika.",
        "authentication": "Uwierzytelnianie",
        "adminManagementNote": "Profile Admin mogą zmieniać każde ustawienie i otwierać konfigurację z aplikacji. Do codziennego użytku przypisz profil Użytkownik."
      },
      "credentialsManager": {
        "usersTab": "Użytkownicy",
        "credentialsTab": "Poświadczenia",
        "summary": {
          "total": "Razem",
          "enabled": "Aktywne",
          "disabled": "Wyłączone",
          "fingerprint": "Odciski palców",
          "rfid": "RFID",
          "tag": "Tagi",
          "action_tag": "Tagi działań"
        },
        "filterBySource": "Filtruj według źródła",
        "filters": {
          "fingerprint": "Odciski palców",
          "active": "Aktywne",
          "signed_out": "Wylogowane",
          "disabled": "Wyłączone",
          "expired": "Wygasłe",
          "needs_attention": "Wymagają uwagi",
          "rfid": "RFID",
          "all": "Wszystkie poświadczenia",
          "tag": "Tagi",
          "action_tag": "Uruchamia działania"
        },
        "types": {
          "fingerprint": "Odcisk palca",
          "rfid": "RFID",
          "tag": "Tag",
          "action_tag": "Uruchamia działania"
        },
        "status": {
          "active": "Aktywne",
          "signed_out": "Wylogowane",
          "disabled": "Wyłączone",
          "revoked": "Odwołane",
          "expired": "Wygasłe",
          "scheduled": "Zaplanowane",
          "needs_attention": "Wymaga uwagi",
          "confirmed": "Potwierdzone",
          "offline": "Czytnik offline",
          "pending_cleanup": "Oczekuje czyszczenie"
        },
        "continue": "Kontynuuj",
        "created": "Utworzono",
        "confirmAction": "Potwierdź",
        "owner": "Właściciel",
        "aliases": "Aliasy",
        "allUsers": "Wszyscy użytkownicy",
        "lastUsed": "Ostatnio użyte",
        "allReaders": "Wszystkie czytniki",
        "allSources": "Wszystkie źródła",
        "lastReader": "Ostatni czytnik",
        "neverUsed": "Jeszcze nie użyto",
        "chooseUser": "Wybierz użytkownika",
        "addCredential": "Dodaj poświadczenie",
        "filterByUser": "Filtruj według użytkownika",
        "readerBinding": "Powiązanie czytnika",
        "testCredential": "Testuj gotowość",
        "credentialType": "Typ poświadczenia",
        "allowedActions": "Dozwolone akcje",
        "readerBindings": "Powiązania czytników",
        "filterByReader": "Filtruj według czytnika",
        "effectiveStatus": "Stan faktyczny",
        "actionTitles": {
          "enable": "Włącz poświadczenie",
          "delete": "Usuń poświadczenie",
          "disable": "Wyłącz poświadczenie",
          "binding_enable": "Włącz powiązanie czytnika",
          "binding_disable": "Wyłącz powiązanie czytnika",
          "policy": "Edytuj zasady autoryzacji"
        },
        "title": "Menedżer poświadczeń",
        "manageUser": "Zarządzaj poświadczeniami",
        "summaryLabel": "Podsumowanie poświadczeń",
        "search": "Szukaj poświadczeń",
        "userAccess": "Okno dostępu użytkownika",
        "hardwareAuthority": "Własność sprzętowa",
        "identityDetails": "Tożsamość i dostęp",
        "attentionOnly": "Tylko wymagające uwagi",
        "fingerprintBinding": "{{reader}} · wzorzec {{slot}}",
        "navigationLabel": "Użytkownicy i poświadczenia",
        "anyReader": "Dowolny zgodny czytnik",
        "filterByTypeStatus": "Filtruj według typu lub stanu",
        "activity": "Ostatnia aktywność i test",
        "expandCredential": "Rozwiń szczegóły poświadczenia",
        "collapseCredential": "Zwiń szczegóły poświadczenia",
        "inheritRole": "Dziedziczy uprawnienia roli użytkownika",
        "noActivity": "Brak ostatniej aktywności poświadczeń.",
        "security": "Bezpieczeństwo i nadzór sprzętowy",
        "testing": "Sprawdzanie gotowości poświadczenia...",
        "testFailed": "Test gotowości poświadczenia nie powiódł się.",
        "empty": "Żadne poświadczenia nie pasują do tych filtrów.",
        "actionHelp": {
          "binding_enable": "Włącz to powiązanie sprzętowe dla {{name}}.",
          "disable": "Wyłącz {{name}} bez usuwania jego aliasów ani powiązań sprzętowych.",
          "delete": "Trwale usuń {{name}}. Najpierw trzeba usunąć powiązania sprzętowe.",
          "binding_disable": "Wyłącz to powiązanie sprzętowe bez usuwania wzorca z urządzenia.",
          "enable": "Włącz {{name}} i pozwól mu stosować bieżące zasady dostępu właściciela.",
          "policy": "Wybierz, jak {{name}} zachowuje się po udanym skanowaniu. To nadpisanie ma pierwszeństwo przed ustawieniem domyślnym systemu, chyba że nadpisze je powiązanie dla konkretnego czytnika."
        },
        "noAliases": "Do tej tożsamości nie powiązano żadnych aliasów.",
        "noBindings": "Nie powiązano żadnych sprzętowych czytników.",
        "chooseUserError": "Wybierz użytkownika, do którego należy to poświadczenie.",
        "emptyHelp": "Wyczyść filtry lub dodaj poświadczenie inne niż kod PIN.",
        "testNeedsAttention": "Niegotowe: {{status}}. Nie wykonano żadnej akcji alarmu.",
        "userSummary": "Razem: {{total}} · tagi: {{tag}} · RFID: {{rfid}} · odciski palców: {{fingerprint}}",
        "testReady": "Gotowe. Ten test nie uzbroił, nie rozbroił ani nie uwierzytelnił żadnej akcji.",
        "userSummaryHelp": "Kody PIN pozostają osobno. Tagi, poświadczenia RFID i odciski palców są zarządzane centralnie.",
        "subtitle": "Zarządzaj tożsamościami innymi niż kod PIN, aliasami, powiązaniami czytników, dostępem, rejestracją i ostatnią aktywnością poświadczeń w jednym miejscu.",
        "hardwareAuthorityHelp": "RUBISE jest właścicielem logicznego poświadczenia i zasad dostępu. Czytnik lub urządzenie ESPHome nadal jest właścicielem swojego fizycznego wzorca odcisku palca/RFID.",
        "aliasBindingSummary": "Aliasy: {{aliases}} · Powiązania czytników: {{bindings}}",
        "authorization": {
          "behavior": "Zachowanie",
          "authenticationPolicy": "Zasady uwierzytelniania",
          "directAction": "Akcja bezpośrednia",
          "addBinding": "Dodaj powiązanie",
          "scope": "Zakres przyznania",
          "readerTrust": "Zaufanie do czytnika",
          "chooseReader": "Wybierz czytnik",
          "chooseCredential": "Wybierz poświadczenie",
          "directActionType": "Typ akcji bezpośredniej",
          "systemDefaults": "Bezpieczne ustawienia domyślne systemu",
          "editPolicy": "Zasady autoryzacji",
          "disarmedAction": "Akcja przy rozbrojonym alarmie",
          "controlSurfaces": "Dozwolone powierzchnie sterowania",
          "window": "Okno autoryzacji (sekundy)",
          "readerOverrides": "Nadpisania poświadczeń i czytników",
          "noOverrides": "Brak nadpisań czytników dla konkretnych poświadczeń.",
          "systemDefaultsHelp": "Używane tylko wtedy, gdy ani poświadczenie, ani powiązanie czytnika nie wybiera zachowania."
        },
        "help": {
          "precedenceTitle": "Pierwszeństwo zasad",
          "privacyTitle": "Prywatność i bezpieczeństwo",
          "trustTitle": "Zaufanie do czytnika jest limitem",
          "title": "Przewodnik po autoryzacji poświadczeń",
          "directActionTitle": "Akcje bezpośrednie i zależne od stanu",
          "ownershipTitle": "Tożsamość i własność sprzętu",
          "nextActionTitle": "Jednorazowa autoryzacja następnej akcji",
          "intro": "Menedżer poświadczeń to jedyne miejsce, w którym RUBISE przypisuje poświadczenia inne niż kod PIN i decyduje, co może zrobić udane użycie.",
          "trustBody": "Zaufanie ogranicza maksymalne uprawnienia, jakie może wykonywać czytnik. Samo nigdy nie wybiera opcji Tylko identyfikacja, Autoryzuj następną akcję ani Akcja bezpośrednia.",
          "precedenceBody": "Najpierw wygrywa włączone nadpisanie poświadczenia i czytnika, potem ustawienie domyślne poświadczenia, a na końcu domyślne ustawienie systemu. Pola dziedziczone przechodzą na następny poziom.",
          "ownershipBody": "RUBISE jest właścicielem tożsamości logicznej, aliasów, dostępu i autoryzacji. Strony MQTT, ESPHome i Home Assistant odpowiadają wyłącznie za transport czytnika lub fizyczną konfigurację sprzętu.",
          "directActionBody": "Akcja bezpośrednia od razu korzysta ze zwykłego potoku alarmu. Tryb zależny od stanu uzbraja tylko przy rozbrojonym alarmie i żąda rozbrojenia, gdy alarm oczekuje, jest wyzwolony lub uzbrojony. Nieznany stan alarmu nie wykonuje żadnej akcji.",
          "nextActionBody": "Autoryzuj następną akcję tworzy jedno zatwierdzenie w pamięci dla skonfigurowanych powierzchni sterowania i okna czasowego. Pierwsza pasująca, dozwolona próba je zużywa. Jest czyszczone przy ponownym załadowaniu i nigdy nie trafia do kopii zapasowych.",
          "privacyBody": "Dane publiczne zawierają tylko zamaskowane aliasy i bezpieczną aktywność. Kody PIN, surowe UID, wzorce odcisków palców, sekrety i zatwierdzenia czasu działania nigdy nie są tu ujawniane. Wszystkie akcje nadal wymuszają dostęp użytkownika, uprawnienia, stan alarmu i kontrole czujników."
        },
        "enrollmentHelp": "Rozpocznij prowadzoną rejestrację, zbliż poświadczenie do wybranego czytnika i postępuj zgodnie z odliczaniem na żywo oraz krokami potwierdzenia.",
        "userGroupSummary": "Poświadczenia: {{count}} · aktywne: {{active}}",
        "userGroupSummary_one": "Poświadczenia: {{count}} · aktywne: {{active}}",
        "userGroupSummary_few": "Poświadczenia: {{count}} · aktywne: {{active}}",
        "userGroupSummary_many": "Poświadczenia: {{count}} · aktywne: {{active}}",
        "userGroupAttention": "{{count}} wymaga uwagi",
        "userGroupAttention_one": "{{count}} wymaga uwagi",
        "userGroupAttention_few": "{{count}} wymagają uwagi",
        "userGroupAttention_many": "{{count}} wymaga uwagi"
      },
      "profileAuth": {
        "setupRequired": "Wymagana konfiguracja",
        "configured": "Skonfigurowano",
        "allowed": "Dozwolona",
        "unlink": "Odłącz",
        "password": "Hasło",
        "haUser": "Użytkownik Home Assistant",
        "linkHaUser": "Powiąż użytkownika HA",
        "pinLogin": "Logowanie kodem PIN",
        "resetPassword": "Zresetuj hasło",
        "heading": "Logowanie do profilu - {{name}}",
        "personalActivation": "Aktywacja osobistego telefonu",
        "setupCodeTitle": "Jednorazowy kod konfiguracji hasła",
        "noLinks": "Nie powiązano żadnych użytkowników Home Assistant.",
        "adminApprovalRequired": "Wymagane zatwierdzenie administratora",
        "personalRegistration": "Zezwalaj na rejestrację osobistego telefonu",
        "setupCodeHelp": "Ten kod jest pokazywany tylko raz i wygasa po 15 minutach.",
        "personalRegistrationHelp": "Użytkownik może aktywować nowe osobiste telefony. Istniejące telefony nie są odwoływane po wyłączeniu tej opcji.",
        "haLinkWarning": "Każdy, kto może zalogować się na wspólne konto Home Assistant, może automatycznie uzyskać dostęp do tego profilu RUBISE z zatwierdzonego urządzenia osobistego.",
        "passwordRequired": "Wymaga hasła do aplikacji. Administratorzy nie mogą logować się do aplikacji kodem PIN alarmu; zresetuj hasło, aby przekazać im jednorazowy kod konfiguracji.",
        "open": "Logowanie do profilu"
      },
      "absence": {
        "open": "Nieobecny…",
        "manage": "Nieobecność…",
        "badge": "Nieobecny",
        "badgeUntil": "Nieobecny do {until}",
        "dialogTitle": "{name} jest poza domem",
        "explain": "Oznacz kogoś jako Nieobecnego na czas jego wyjazdu, na przykład w podróży. Wszystko wraca samo, gdy nieobecność się skończy.",
        "effectAlerts": "Jego telefony nie dostają powiadomień alarmowych.",
        "effectDeparture": "Wyjście telefonu go pomija: jego własne reguły wyjścia są wstrzymane i nigdy nie blokują ani nie opóźniają uzbrajania dla pozostałych.",
        "effectSos": "Alerty SOS i przymusu nadal do niego docierają, jeśli jest odbiorcą SOS.",
        "effectApp": "Nadal może otwierać aplikację, widzieć alarm i używać swojego kodu PIN.",
        "untilDate": "Do daty i godziny",
        "until": "Nieobecny do",
        "untilTurnedOff": "Dopóki ktoś tego nie zakończy",
        "pinHelp": "Do rozpoczęcia, zmiany lub zakończenia nieobecności potrzebny jest kod PIN administratora.",
        "pinRequired": "Wpisz kod PIN administratora.",
        "untilInvalid": "Wybierz prawidłową datę i godzinę.",
        "untilPast": "Koniec musi przypadać w przyszłości.",
        "noAdminWarning": "Wszyscy administratorzy byliby nieobecni, więc nikt nie otrzymywałby alertów bezpieczeństwa, takich jak nieudane próby wpisania kodu PIN.",
        "start": "Oznacz jako nieobecnego",
        "update": "Zapisz zmiany",
        "end": "Zakończ nieobecność",
        "saveFailed": "Nie udało się zapisać nieobecności.",
        "badgeOnHold": "Nieobecny · wstrzymane",
        "householdOnHold": "Wszyscy w gospodarstwie domowym byliby wtedy oznaczeni jako Nieobecni, więc Nieobecność zostaje wstrzymana: alerty alarmowe nadal docierają do wszystkich, także do nich, dopóki nieobecność jednej osoby się nie skończy. Przy wyjeździe wszystkich uzbrój alarm w trybie Poza domem lub Urlop.",
        "householdUncovered": "Wszyscy w gospodarstwie domowym byliby wtedy oznaczeni jako Nieobecni, a zabezpieczenie gospodarstwa jest wyłączone, więc nikt nie zostałby powiadomiony o włączeniu się alarmu. Przy wyjeździe wszystkich uzbrój alarm w trybie Poza domem lub Urlop.",
        "onHoldNow": "Wszyscy w gospodarstwie domowym są oznaczeni jako Nieobecni, więc Nieobecność jest wstrzymana: alerty alarmowe docierają do wszystkich, dopóki nieobecność jednej osoby się nie skończy.",
        "householdUncoveredNow": "Wszyscy w gospodarstwie domowym są oznaczeni jako Nieobecni, a zabezpieczenie gospodarstwa jest wyłączone: nikt nie zostanie powiadomiony o włączeniu się alarmu.",
        "safeguardTitle": "Nieobecni domownicy",
        "safeguardExplain": "Nieobecność ustawia się wyłącznie ręcznie. Zabezpieczenie gospodarstwa: jeśli wszyscy mający w RUBISE telefon lub miejsce docelowe powiadomień są oznaczeni jako Nieobecni, Nieobecność zostaje wstrzymana, a alerty alarmowe nadal docierają do wszystkich. Zmiana tego ustawienia wymaga kodu PIN administratora.",
        "safeguardOn": "Zabezpieczenie gospodarstwa włączone",
        "safeguardOff": "Zabezpieczenie gospodarstwa wyłączone",
        "safeguardTurnOn": "Włącz zabezpieczenie gospodarstwa",
        "safeguardTurnOff": "Wyłącz zabezpieczenie gospodarstwa",
        "safeguardOffWarning": "Przy wyłączonym zabezpieczeniu oznaczenie wszystkich jako Nieobecnych oznacza, że nikt nie zostanie powiadomiony o włączeniu się alarmu."
      },
      "pinRule": "PIN ma od 4 do 10 cyfr.",
      "guestCannotDisarm": "Gość może uzbroić alarm, ale nie może go rozbroić. Wybierz rolę Użytkownik, jeśli ma wchodzić przy włączonym alarmie."
    },
    "modes": {
      "title": "Tryby",
      "labels": {
        "disarmed": "Rozbrojony",
        "armed_home": "W domu",
        "armed_away": "Poza domem",
        "armed_night": "Noc",
        "armed_vacation": "Urlop",
        "armed_custom_bypass": "Niestandardowe pominięcie",
        "triggered": "Wyzwolony",
        "pending": "Oczekiwanie",
        "arming": "Uzbrajanie",
        "arming_home": "Uzbrajanie (w domu)",
        "arming_away": "Uzbrajanie (poza domem)",
        "sos_triggered": "SOS / Przymus wyzwolony",
        "sos_cleared": "SOS / Przymus zamknięty"
      },
      "exitDelay": "Opóźnienie wyjścia",
      "entryDelay": "Opóźnienie wejścia",
      "triggerDelay": "Opóźnienie wyzwolenia",
      "enabled": "Tryb włączony",
      "fields": {
        "modeLabel": "Nazwa trybu",
        "modeLabelDescription": "Opcjonalna własna nazwa wyświetlana w panelu i na Inteligentnej karcie alarmu. Zostaw puste, aby użyć przetłumaczonej nazwy domyślnej dla wybranego języka.",
        "triggerType": "Typ wyzwolenia",
        "triggerTypeDescription": "Natychmiastowy wyzwala alarm od razu. Opóźnienie wejścia daje czas na rozbrojenie, zanim alarm się włączy.",
        "exitDelaySeconds": "Opóźnienie wyjścia (sekundy)",
        "exitDelayDescription": "Czas na wyjście, zanim ten tryb zostanie uzbrojony.",
        "entryDelaySeconds": "Czas na rozbrojenie po wyzwoleniu strefy z opóźnieniem wejścia.",
        "triggerTimeoutSeconds": "Czas trwania alarmu (sekundy)",
        "triggerTimeoutDescription": "Jak długo alarm może pozostać wyzwolony przed automatycznym zresetowaniem.",
        "autoResetAfterTimeout": "Automatyczny reset po upływie czasu",
        "autoResetDescription": "Gdy wyłączone, alarm pozostaje wyzwolony do czasu rozbrojenia.",
        "activeZonesAndDelays": "Aktywne strefy",
        "excludedSensors": "Wyjątki czujników",
        "excludedSensorsDescription": "Wyłącz poszczególne czujniki tylko w tym trybie, gdy wybór stref nie wystarcza.",
        "delay": "Opóźnienie",
        "delayMinusOne": "Użyj opóźnienia trybu",
        "zoneDelayDescription": "Wybierz, które strefy są chronione w tym trybie.",
        "useTranslatedDefault": "Użyj przetłumaczonej nazwy domyślnej"
      },
      "triggerTypes": {
        "instant": "Natychmiastowy",
        "entry": "Opóźnienie wejścia"
      },
      "delays": {
        "title": "Czasy",
        "edit": "Ustaw czas wyjścia, czas wejścia i czas trwania alarmu.",
        "exitDelay": "Opóźnienie wyjścia",
        "entryDelay": "Opóźnienie wejścia",
        "triggerTimeout": "Czas trwania alarmu",
        "autoReset": "Automatyczny reset po upływie czasu",
        "summary": "Wyjście: {exit} s · Wejście: {entry} s · Czas trwania alarmu: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm pozostaje wyzwolony do czasu rozbrojenia.",
        "untilDisarmed": "Do rozbrojenia"
      },
      "zoneDelays": {
        "title": "Opóźnienia stref",
        "description": "Ustaw różne opóźnienia wejścia dla poszczególnych stref.",
        "edit": "Edytuj opóźnienia stref",
        "useModeDefault": "Użyj opóźnienia trybu",
        "instant": "Natychmiastowy",
        "custom": "Własne opóźnienie",
        "customSeconds": "Własne opóźnienie w sekundach",
        "inactive": "Nieaktywna",
        "summary": {
          "default": "Używa opóźnienia trybu",
          "instant": "Natychmiastowy",
          "custom": "Własne opóźnienie: {seconds} s"
        },
        "validation": {
          "invalid": "Wpisz własne opóźnienie w sekundach."
        },
        "sharedSensorHelp": "Gdy czujnik należy do kilku aktywnych stref, każda z nich musi nadawać mu to samo skuteczne opóźnienie. Wyrównaj opóźnienia tych stref przed zapisaniem trybu."
      },
      "summary": {
        "modes": "Tryby",
        "zonesUsed": "Używane strefy",
        "enabled": "Włączone tryby",
        "customDelays": "Własne opóźnienia",
        "exceptions": "Wyjątki czujników",
        "label": "Podsumowanie konfiguracji trybów"
      },
      "sections": {
        "timing": "Czasy",
        "protection": "Ochrona",
        "zoneDelays": "Opóźnienia stref",
        "identity": "Tożsamość trybu",
        "exceptions": "Wyjątki czujników",
        "impact": "Wpływ konfiguracji",
        "identityHelp": "Ustaw wyświetlaną nazwę i wybierz, czy aktywność chronionego czujnika wyzwala alarm natychmiast, czy uruchamia opóźnienie wejścia.",
        "impactHelp": "Te liczby opisują potencjalnie chronione czujniki w bieżącej konfiguracji. Aktualna dostępność i warunki alarmu są oceniane w chwili użycia trybu.",
        "notifications": "Powiadomienia alarmowe",
        "notificationsHelp": "Wybierz ważność używaną, gdy ten tryb wyzwoli alarm, oraz dla późniejszych przypomnień, że alarm nadal trwa. Opóźnienie wejścia i niezwiązane powiadomienia zachowują własne zasady."
      },
      "card": {
        "emptyZone": "Pusta strefa",
        "sensorCount": "{{count}} czujnika",
        "sensorCount_one": "{{count}} czujnik",
        "sensorCount_few": "{{count}} czujniki",
        "sensorCount_many": "{{count}} czujników",
        "exceptionCount": "{{count}} wyjątku",
        "exceptionCount_one": "{{count}} wyjątek",
        "exceptionCount_few": "{{count}} wyjątki",
        "exceptionCount_many": "{{count}} wyjątków",
        "zoneCount": "{{count}} aktywnej strefy",
        "zoneCount_one": "{{count}} aktywna strefa",
        "zoneCount_few": "{{count}} aktywne strefy",
        "zoneCount_many": "{{count}} aktywnych stref",
        "customDelayCount": "{{count}} własnego opóźnienia",
        "customDelayCount_one": "{{count}} własne opóźnienie",
        "customDelayCount_few": "{{count}} własne opóźnienia",
        "customDelayCount_many": "{{count}} własnych opóźnień",
        "noProtectedZones": "Brak chronionych stref",
        "activeExceptions": "Wyjątki w aktywnych strefach",
        "includesUnassigned": "Obejmuje nieprzypisane czujniki",
        "potentiallyProtected": "Potencjalnie chronione czujniki",
        "noSensorsConfigured": "Brak czujników dostępnych dla wyjątków dla poszczególnych trybów.",
        "redundantException": "Obecnie nie należy do aktywnej strefy; zachowany na potrzeby przyszłej konfiguracji",
        "alwaysOnSensor": "W strefie „Zawsze aktywna”; zawsze aktywny",
        "activateZoneForDelay": "Aktywuj strefę w sekcji Ochrona, zanim ustawisz opóźnienie dla konkretnej strefy.",
        "noZonesConfigured": "Nie skonfigurowano jeszcze żadnych stref ochrony. Utwórz strefy, zanim zaczniesz polegać na tym trybie.",
        "noProtectedZonesHelp": "Ten tryb nie ma obecnie aktywnych stref ochrony. Można go uzbroić, ale zwykłe czujniki stref nie wyzwolą alarmu.",
        "unassignedWarning": "Nieprzypisane czujniki są uwzględnione. Nowe lub nieuporządkowane czujniki mogą wpływać na ten tryb, dopóki nie zostaną przypisane do zwykłej strefy."
      },
      "expand": "Rozwiń szczegóły trybu",
      "collapse": "Zwiń szczegóły trybu",
      "subtitle": "Porównaj i skonfiguruj, jak każdy tryb uzbrojenia chroni strefy, obsługuje opóźnienia i wyłącza poszczególne czujniki.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Ostrzeżenie",
          "critical": "Krytyczne",
          "emergency": "Alarmowe",
          "device_default": "Użyj domyślnego ustawienia urządzenia powiadomień"
        },
        "cardSummary": "Powiadomienia: {{severity}}",
        "label": "Ważność powiadomień alarmowych",
        "help": {
          "info": "Używa skonfigurowanego zachowania Info każdego miejsca docelowego.",
          "warning": "Używa skonfigurowanego zachowania Ostrzeżenie każdego miejsca docelowego.",
          "device_default": "Każde miejsce docelowe używa własnego domyślnego trybu powiadomień, chyba że Edytor wiadomości jawnie go nadpisze.",
          "emergency": "Używa skonfigurowanego zachowania Alarmowe każdego miejsca docelowego. Może to oznaczać najsilniejszy skonfigurowany sposób wysyłania.",
          "critical": "Używa skonfigurowanego zachowania Krytyczne każdego miejsca docelowego. Przed poleganiem na nim sprawdź ustawienia dźwięku i nadpisania głośności."
        },
        "description": "Dotyczy powiadomień Alarm wyzwolony i Przypomnienie o trwającym alarmie dla incydentów rozpoczętych w tym trybie. Jawne zachowanie wysyłania z Edytora wiadomości ma pierwszeństwo."
      },
      "sharedZones": "Wspólne dla stref",
      "openSensors": {
        "title": "Otwarte drzwi i okna",
        "description": "Co robi RUBISE, gdy podczas uzbrajania drzwi, okno lub inny kontaktron jest otwarty. Czujniki ruchu nie są sprawdzane.",
        "promptLabel": "Przy uzbrajaniu z Inteligentnej karty alarmu",
        "prompt": {
          "confirm": "Poproś o potwierdzenie",
          "confirmHelp": "Wyświetla otwarte czujniki i uzbraja dopiero po wybraniu „Uzbrój mimo to”.",
          "warn": "Uzbrój, potem ostrzeż",
          "warnHelp": "Uzbraja od razu i pokazuje, które czujniki są otwarte."
        },
        "armedLabel": "Jeśli czujnik jest nadal otwarty w chwili uzbrojenia alarmu",
        "armed": {
          "bypass": "Pomiń go do zamknięcia",
          "bypassHelp": "Alarm zostaje uzbrojony, wysyła powiadomienie Uzbrojono z otwartymi czujnikami i ignoruje ten czujnik do jego zamknięcia. Potem chroni normalnie.",
          "violation": "Traktuj jako otwarcie",
          "violationHelp": "Otwarty czujnik wejścia uruchamia opóźnienie wejścia, a otwarty czujnik natychmiastowy wyzwala alarm, tak jakby dopiero się otworzył."
        },
        "unattendedNote": "Harmonogramy, wyjście telefonu, MQTT, tagi NFC oraz HomeKit lub Google nie mogą o nic zapytać, więc uzbrajają i ostrzegają. Widżety aplikacji i przyciski powiadomień również uzbrajają i ostrzegają.",
        "allowedTitle": "Dozwolone otwarte",
        "allowedDescription": "Kontaktrony, które mogą pozostać otwarte w tym trybie, np. drzwi sypialni w nocy. Nigdy nie są zgłaszane, a gdy są otwarte, pozostają pominięte do zamknięcia.",
        "notProtectedInMode": "niechronione w tym trybie",
        "noContacts": "Nie skonfigurowano czujników drzwi, okien ani kontaktronów."
      }
    },
    "zones": {
      "title": "Strefy",
      "addZone": "Dodaj strefę",
      "editZone": "Edytuj strefę",
      "noZones": "Nie skonfigurowano stref",
      "zoneName": "Nazwa strefy",
      "zoneNameRequired": "Nazwa strefy jest wymagana",
      "options": {
        "title": "Zachowanie strefy"
      },
      "alwaysOn": {
        "label": "Zawsze aktywna (24 h)",
        "help": "Czujniki w tej strefie natychmiast wyzwalają alarm w każdym stanie, także gdy alarm jest rozbrojony i podczas opóźnień wejścia lub wyjścia. Żaden tryb nie może ich wyłączyć. Używaj do czujników gazu, wody lub sabotażu, które muszą uruchomić syrenę.",
        "warning": "Alarm, syreny i Reakcje alarmu włączą się w dzień i w nocy, także gdy jesteś w domu, a alarm jest rozbrojony. Dodawaj tylko czujniki, które zawsze muszą wywołać alarm.",
        "badge": "Zawsze aktywna",
        "impact": "Natychmiast w każdym stanie, także Rozbrojony"
      },
      "confirmation": {
        "label": "Wymaga drugiego czujnika",
        "help": "Pojedynczy czujnik nie wyzwala alarmu. W tym samym oknie czasowym musi zadziałać także inny czujnik w tej strefie. Ogranicza fałszywe alarmy z jednego uszkodzonego lub zbyt czułego czujnika.",
        "notWithAlwaysOn": "Niedostępne dla strefy „Zawsze aktywna”, która wyzwala alarm natychmiast.",
        "window": "Okno potwierdzenia",
        "note": "Pojedyncze zadziałanie jest tylko zapisywane w historii. Pojedynczy kontaktron w tej strefie nie wyzwoli samodzielnie alarmu.",
        "needsTwo": "Potwierdzenie dwoma czujnikami wymaga co najmniej dwóch czujników w strefie.",
        "windowRange": "Okno potwierdzenia musi wynosić od 10 do 600 sekund.",
        "badge": "Drugi czujnik w ciągu {seconds} s"
      },
      "deleteZone": "Usuń strefę",
      "sensorsInZone": "Czujniki w tej strefie",
      "noSensorsDiscovered": "Nie wykryto jeszcze żadnych czujników",
      "assignedSensors": "Przypisane czujniki",
      "sensorCount": "{{count}} czujnika",
      "sensorCount_one": "{{count}} czujnik",
      "sensorCount_few": "{{count}} czujniki",
      "sensorCount_many": "{{count}} czujników",
      "unassignedDescription": "{{count}} czujnika nie należy do żadnej strefy",
      "unassignedDescription_one": "{{count}} czujnik nie należy do żadnej strefy",
      "unassignedDescription_few": "{{count}} czujniki nie należą do żadnej strefy",
      "unassignedDescription_many": "{{count}} czujników nie należy do żadnej strefy",
      "builtin": {
        "entrance": "Wejście",
        "perimeter": "Obwód",
        "interior": "Wnętrze",
        "unassigned": "Nieprzypisane"
      },
      "summary": {
        "zones": "Strefy",
        "empty": "Puste strefy",
        "assigned": "Przypisane czujniki",
        "unassigned": "Nieprzypisane czujniki",
        "label": "Podsumowanie konfiguracji stref"
      },
      "instant": "Natychmiastowa",
      "modeImpact": "Wpływ na tryby",
      "entryDelay": "Opóźnienie wejścia",
      "deleteDialog": {
        "title": "Usuń strefę",
        "confirm": "Usuń strefę",
        "delays": "Odwołania do własnych opóźnień",
        "sensors": "Czujniki bez innej strefy staną się nieprzypisane",
        "modes": "Włączone tryby korzystają z tej strefy",
        "question": "Usunąć strefę {{zone}}? Przed kontynuacją sprawdź skutki.",
        "result": "Same czujniki są zachowywane. Czujnik staje się nieprzypisany tylko wtedy, gdy nie należy do żadnej innej zwykłej strefy. Tryby alarmu i ustawienia czasów nie są poza tym zmieniane."
      },
      "reviewModes": "Sprawdź tryby",
      "customDelay": "Własne: {{seconds}} s",
      "zoneIdentity": "Tożsamość strefy",
      "manageSensors": "Zarządzaj czujnikami",
      "assignSensors": "Przypisz czujniki",
      "modeCount": "{{count}} aktywnego trybu",
      "modeCount_one": "{{count}} aktywny tryb",
      "modeCount_few": "{{count}} aktywne tryby",
      "modeCount_many": "{{count}} aktywnych trybów",
      "notUsedByModesShort": "Nieużywana przez tryby",
      "noSensors": "Brak przypisanych czujników",
      "expand": "Rozwiń szczegóły strefy",
      "entryDelayCount": "Z opóźnieniem wejścia: {{count}}",
      "entryDelayCount_one": "Z opóźnieniem wejścia: {{count}}",
      "entryDelayCount_few": "Z opóźnieniem wejścia: {{count}}",
      "entryDelayCount_many": "Z opóźnieniem wejścia: {{count}}",
      "collapse": "Zwiń szczegóły strefy",
      "emptyState": {
        "title": "Utwórz pierwszą strefę ochrony",
        "body": "Strefy grupują czujniki w obszary, które mogą chronić tryby uzbrojenia. Dodaj teraz strefę, a następnie przypisz wykryte czujniki."
      },
      "unassignedEmpty": "Wszystkie wykryte czujniki są przypisane",
      "notUsedByModes": "Ta strefa nie jest używana przez żaden włączony tryb uzbrojenia.",
      "unassignedHelp": "Nowe czujniki, które nie zostały jeszcze przypisane, pojawią się tutaj.",
      "emptyZoneHelp": "Przypisz czujniki teraz albo zostaw tę strefę gotową na przyszłe urządzenia.",
      "modeImpactHelp": "Zmiana przynależności do strefy wpływa na każdy włączony tryb, który chroni tę strefę.",
      "sensorPickerHelp": "Wybierz czujniki chronione przez tę strefę. Czujnik może należeć do więcej niż jednej zwykłej strefy.",
      "subtitle": "Uporządkuj czujniki alarmu w przejrzyste obszary ochrony i sprawdź, jak każda strefa uczestniczy w trybach uzbrojenia.",
      "membershipWarning": "Zmiana przynależności wpływa na włączone tryby korzystające z tej strefy: {{count}}. Po zapisaniu sprawdź ich ochronę.",
      "membershipWarning_one": "Zmiana przynależności wpływa na włączone tryby korzystające z tej strefy: {{count}}. Po zapisaniu sprawdź ich ochronę.",
      "membershipWarning_few": "Zmiana przynależności wpływa na włączone tryby korzystające z tej strefy: {{count}}. Po zapisaniu sprawdź ich ochronę.",
      "membershipWarning_many": "Zmiana przynależności wpływa na włączone tryby korzystające z tej strefy: {{count}}. Po zapisaniu sprawdź ich ochronę.",
      "unassignedWarning": "Te czujniki nie mają strefy, więc działają w każdym trybie uzbrojenia. Wybierz strefę dla każdego z nich.",
      "overlapReview": {
        "back": "Wstecz",
        "memberships": "Strefy: {{zones}}",
        "confirm": "Potwierdź wspólną przynależność",
        "delayConflictTitle": "Wyrównaj opóźnienia stref przed zapisaniem",
        "title": "Potwierdź wspólną przynależność czujników",
        "modes": "Potencjalnie dotknięte tryby: {{modes}}",
        "delayConflict": "{{sensor}} ma sprzeczne skuteczne opóźnienia w trybie {{mode}}: {{zones}}.",
        "body": "Te czujniki należą już do innej zwykłej strefy. Przed zapisaniem sprawdź wspólną ochronę.",
        "warning": "Aktywacja dowolnej strefy zawierającej wspólny czujnik chroni ten fizyczny czujnik. Każde zdarzenie jest oceniane tylko raz."
      },
      "alsoBelongsTo": "Należy także do: {{zones}}",
      "chooseZone": "Wybierz strefę",
      "elsewhere": {
        "updated": "Ta strefa została właśnie zmieniona gdzie indziej. Te zmiany są teraz widoczne także tutaj.",
        "conflict": "To także zmieniono gdzie indziej: {{changes}}. Zapisanie zachowa Twoją wersję.",
        "deleted": "Ta strefa została usunięta gdzie indziej. Zamknij to okno, aby kontynuować."
      },
      "alertOnlyMember": "Teraz tylko alert: powiadamia, ale nie uruchamia alarmu. Zaznacz go, aby przenieść go do tej strefy.",
      "zoneNameTaken": "Strefa o nazwie „{{name}}” już istnieje. Wybierz inną nazwę."
    },
    "sensorTypes": {
      "door": "Drzwi",
      "contact": "Kontaktron",
      "window": "Okno",
      "pir": "Ruch (PIR)",
      "motion": "Ruch",
      "rf": "Sygnał RF",
      "remote": "Pilot / Przycisk",
      "vibration": "Wibracje",
      "smoke": "Dym",
      "co": "Tlenek węgla",
      "water": "Woda",
      "unknown": "Nieznany",
      "camera": "Kamera",
      "garage_door": "Brama garażowa",
      "garage": "Brama garażowa",
      "opening": "Otwór",
      "laser": "Bariera laserowa",
      "glass_break": "Tłuczenie szkła",
      "tamper": "Sabotaż",
      "gas": "Gaz",
      "moisture": "Wyciek wody",
      "leak": "Wyciek wody",
      "occupancy": "Zajętość",
      "presence": "Obecność",
      "heat": "Ciepło",
      "sound": "Dźwięk",
      "safety": "Bezpieczeństwo"
    },
    "sensors": {
      "title": "Czujniki",
      "managed": "Zarządzane czujniki",
      "unmanaged": "Czujniki niezarządzane",
      "integratedRfBridge": "Czujniki zintegrowanego RF Bridge",
      "externalRfBridge": "Czujniki zgodności zewnętrznego RF Bridge",
      "external": "Czujniki zewnętrzne",
      "custom": "Własne czujniki",
      "externalEventNormalization": "Normalizacja zdarzeń zewnętrznych",
      "addSensor": "Dodaj czujnik",
      "promoteToManaged": "Przekształć w zarządzany",
      "resetStats": "Zresetuj statystyki",
      "clearHistory": "Wyczyść historię",
      "inject": "Wstrzyknij",
      "reportStatistics": "Statystyki raportów",
      "noCustomSensors": "Brak własnych czujników - dodaj jeden poniżej albo pojawią się tutaj po przekształceniu.",
      "unmanagedDescription": "Z historią aktywności, ale bez rekordu zarządzanego: {{count}}",
      "unmanagedDescription_one": "Z historią aktywności, ale bez rekordu zarządzanego: {{count}}",
      "unmanagedDescription_few": "Z historią aktywności, ale bez rekordu zarządzanego: {{count}}",
      "unmanagedDescription_many": "Z historią aktywności, ale bez rekordu zarządzanego: {{count}}",
      "unmanagedHelp": "mają historię aktywności, ale nie mają rekordu zarządzanego",
      "unmanagedBadge": "Niezarządzany",
      "lastSeen": "Ostatnio widziany",
      "origins": {
        "integratedRfBridge": "RF Bridge wewnętrzny",
        "externalRfBridge": "RF Bridge zewnętrzny (zgodność)",
        "external": "Zewnętrzny"
      },
      "fields": {
        "sensorId": "ID czujnika",
        "sensorIdHelp": "Tylko małe litery, cyfry i podkreślenia",
        "sensorName": "Nazwa czujnika",
        "displayName": "Nazwa wyświetlana",
        "stateOverride": "Nadpisanie stanu (opcjonalne)",
        "stateOverrideHelp": "np. „open” - zostaw puste, aby wykrywać automatycznie",
        "alarmStateOverride": "Nadpisanie stanu alarmu (opcjonalne)",
        "alarmStateOverrideHelp": "Zostaw puste, aby użyć bieżącego stanu alarmu",
        "removeFromZones": "Usuń ze stref",
        "removeFromZonesHelp": "Usuń ten czujnik ze wszystkich skonfigurowanych stref alarmu.",
        "removeFromHeatmap": "Usuń z mapy cieplnej",
        "removeFromHeatmapHelp": "Ukryj ten czujnik na mapie cieplnej, zachowując zwykłą historię aktywności.",
        "clearHistoryHelp": "Trwale usuń historię aktywności tego czujnika oraz dane mapy cieplnej i statystyki.",
        "eventType": "Typ zdarzenia",
        "maps": "Mapuje",
        "label": "Etykieta",
        "haEventType": "Typ zdarzenia HA",
        "mqttPerSensorTopic": "Temat stanu dla poszczególnych czujników",
        "mqttGenericSensorEvent": "Ogólny temat sensor_event MQTT",
        "mqttGenericSensorEventHelp": "Ten czujnik nasłuchuje przez wspólny temat MQTT sensor_event. Ładunek musi zawierać ID tego czujnika.",
        "activeOpenPayloads": "Ładunki aktywne/otwarte",
        "inactiveClosedPayloads": "Ładunki nieaktywne/zamknięte",
        "binarySensorEntityHelp": "W tej wersji jako wejścia alarmu obsługiwane są tylko encje binary_sensor.",
        "sensorType": "Typ czujnika"
      },
      "bindings": {
        "entityBindings": "Powiązania encji",
        "noBindings": "Brak powiązań - czujnik odbiera tylko zdarzenia RF",
        "addBinding": "Dodaj powiązanie",
        "addEntityBinding": "Dodaj powiązanie encji",
        "entityBinding": "Powiązanie encji",
        "rfBridgeEvent": "Zdarzenie RF Bridge",
        "manualOnly": "Tylko ręcznie",
        "entityId": "ID encji",
        "activeStates": "Stany aktywne (oddzielone przecinkami)",
        "activeStatesHelp": "Domyślnie: „on”",
        "kinds": {
          "ha_entity_state": "Powiązanie encji",
          "rf_bridge_event": "Zdarzenie RF Bridge",
          "manual": "Tylko ręcznie",
          "mqtt_state": "Temat stanu MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Temat stanu MQTT",
        "enableBinding": "Włącz powiązanie",
        "mqttHelp": "Powiązania MQTT przekształcają istniejące wiadomości urządzeń MQTT w zdarzenia czujników Home Alarm.",
        "topic": "Temat",
        "topicHelp": "Symbole wieloznaczne nie są obsługiwane w wersji 1.1.",
        "payloadFormatText": "Ładunek tekstowy",
        "payloadFormatJson": "Ładunek JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignoruj wiadomości retained",
        "ignoreRetainedHelp": "Zalecane. Wiadomości MQTT retained zwykle nie powinny wyzwalać alarmów.",
        "retainedCanTriggerAlarm": "Wiadomości retained mogą wyzwolić alarm",
        "retainedCanTriggerAlarmHelp": "Włącz tylko wtedy, gdy rozumiesz ryzyko ponownego odtwarzania zapisanych stanów retained.",
        "openPayloads": "Ładunki otwarcia",
        "closedPayloads": "Ładunki zamknięcia",
        "activePayloads": "Ładunki aktywne",
        "inactivePayloads": "Ładunki nieaktywne",
        "wetPayloads": "Ładunki wilgoci",
        "dryPayloads": "Ładunki suchości",
        "detectedPayloads": "Ładunki wykrycia",
        "clearPayloads": "Ładunki spoczynku",
        "jsonSensorIdPath": "Ścieżka ID czujnika w JSON",
        "jsonSensorIdPathHelp": "Ścieżka z kropkami używana dla wspólnych tematów, na przykład payload.id",
        "jsonStatePath": "Ścieżka stanu w JSON",
        "jsonStatePathHelp": "Wymagana w trybie JSON, na przykład state lub payload.state",
        "jsonEventPath": "Ścieżka zdarzenia w JSON",
        "jsonEventPathHelp": "Opcjonalna. Gdy jest obecna, nadpisuje zdarzenie wyprowadzone.",
        "jsonNamePath": "Ścieżka nazwy w JSON",
        "jsonNamePathHelp": "Opcjonalne nadpisanie nazwy wyświetlanej, tylko dla historii/logów.",
        "matchSensorId": "Dopasuj ID czujnika",
        "matchSensorIdHelp": "Zalecane dla wspólnych tematów JSON, aby jeden temat mógł zasilać wiele zarządzanych czujników.",
        "retainedWarning": "Nie zezwalaj, aby wiadomości retained wyzwalały alarmy, chyba że wyraźnie chcesz, by odtworzony zapisany stan trafiał do potoku alarmu.",
        "validation": {
          "entityIdRequired": "ID encji jest wymagane",
          "topicRequired": "Temat jest wymagany",
          "wildcardsNotSupported": "Symbole wieloznaczne MQTT nie są tu jeszcze obsługiwane",
          "invalidQos": "QoS musi wynosić 0, 1 lub 2",
          "payloadMappingRequired": "Dodaj co najmniej jedno mapowanie ładunku dla trybu tekstowego",
          "jsonStatePathRequired": "Ścieżka stanu w JSON jest wymagana",
          "payloadMappingOverlap": "Ta sama znormalizowana wartość nie może oznaczać jednocześnie aktywnego i nieaktywnego: {{values}}",
          "invalidNumber": "Wpisz liczbę całkowitą od 0 do {{max}}."
        },
        "editBinding": "Edytuj powiązanie",
        "normalization": "Normalizacja ładunku",
        "trimWhitespace": "Przytnij białe znaki wokół",
        "trimWhitespaceHelp": "Usuwa spacje, tabulatory i końce wierszy przed dopasowaniem.",
        "normalizeLineEndings": "Normalizuj końce wierszy",
        "normalizeLineEndingsHelp": "Traktuje końce wierszy Windows i Unix jednakowo.",
        "caseSensitive": "Dopasowanie z uwzględnieniem wielkości liter",
        "caseSensitiveHelp": "Gdy włączone, ON i on to różne ładunki.",
        "stripSurroundingQuotes": "Usuń pasujące cudzysłowy wokół",
        "stripSurroundingQuotesHelp": "Zaawansowana opcja zgodności dla urządzeń, które dodają dosłowne znaki cudzysłowu.",
        "unknownPayloadPolicy": "Zachowanie przy nieznanym ładunku",
        "rejectKeepState": "Odrzuć i zachowaj bieżący stan czujnika",
        "removeKeepsSensor": "Usunięcie powiązania zachowuje zarządzany czujnik i rezerwuje jego ID. Użyj Usuń czujnik, aby usunąć czujnik i zwolnić jego ID.",
        "autoClearSeconds": "Powrót do spoczynku po (sekundy)",
        "burstAndHealth": "Powtórzenia i nadzór",
        "retriggerSeconds": "Okno powtórzeń (sekundy)",
        "supervisionHours": "Zgłoś brak sygnału po (godziny)",
        "presetHealth": "Ustawiono również w konfiguracji prowadzonej: {{fields}}.",
        "supervisionHoursHelp": "Oznacz czujnik jako milczący i powiadom, gdy przez tyle czasu nic nie nadejdzie. Wartość 0 lub puste wyłącza tę funkcję.",
        "autoClearSecondsHelp": "Dla czujników, które zgłaszają się tylko po zadziałaniu: po tym czasie wracają do spoczynku. Ignorowane, gdy czujnik sam zgłasza stan spoczynku.",
        "retriggerSecondsHelp": "Powtórzenia tej samej aktywnej wiadomości w tym oknie liczą się jako jedno zdarzenie. Przydatne dla czujników RF, które wysyłają swój kod kilka razy.",
        "entityMissing": "W Home Assistant nie ma encji o nazwie {{entity}}. Sprawdź pisownię. Dopóki nie istnieje, ten czujnik niczego nie chroni."
      },
      "dialogs": {
        "injectEvent": "Wstrzyknij zdarzenie",
        "injectHelp": "Ręcznie wysyła zdarzenie czujnika do potoku alarmu, tak jakby czujnik zadziałał.",
        "resetStatsHelp": "Zeruje dane analityczne dla: {{name}}. Historia aktywności pozostaje nienaruszona i dostępna do przeglądania.",
        "clearHistoryWarning": "Trwale usuwa wszystkie wpisy dziennika aktywności tego czujnika ze wszystkich dat. Nie można tego cofnąć. Statystyki również zostaną wyzerowane.",
        "clearHistoryCannotUndo": "Trwale usuwa wszystkie wpisy dziennika aktywności tego czujnika ze wszystkich dat. Nie można tego cofnąć.",
        "typeSensorNameToConfirm": "Wpisz nazwę czujnika, aby potwierdzić",
        "deleteSensor": "Usuń czujnik",
        "deleteWarning": "Usuwa zarządzany rekord czujnika {{name}}. Historia aktywności jest zachowana, chyba że wyraźnie wyczyścisz ją poniżej."
      },
      "actions": {
        "injecting": "Wstrzykiwanie...",
        "clearAllHistory": "Wyczyść całą historię",
        "addMqttSensor": "Dodaj czujnik MQTT",
        "addCustomSensor": "Dodaj własny czujnik",
        "addHaEntitySensor": "Dodaj czujnik encji HA",
        "addFromDevices": "Dodaj z Urządzeń",
        "openRfBridge": "Otwórz RF Bridge",
        "promoteToMqtt": "Przekształć w MQTT",
        "promoteToCustom": "Przekształć we własny",
        "promoteToHaEntity": "Przekształć w encję HA",
        "configureMqttBinding": "Skonfiguruj powiązanie MQTT",
        "configureEntityBinding": "Skonfiguruj powiązanie encji",
        "injectAccepted": "Zdarzenie czujnika przyjęte do przetworzenia."
      },
      "validation": {
        "sensorIdRequired": "ID czujnika jest wymagane",
        "sensorIdFormat": "ID musi składać się z małych liter, cyfr lub podkreśleń",
        "sensorNameRequired": "Nazwa czujnika jest wymagana",
        "sensorIdExists": "Czujnik o tym ID już istnieje",
        "injectFailed": "Błąd wstrzyknięcia",
        "nameDoesNotMatch": "Nazwa się nie zgadza - wpisz dokładnie nazwę czujnika, aby potwierdzić",
        "nameDoesNotMatchClearHistory": "Nazwa się nie zgadza - wpisz dokładnie nazwę czujnika, aby wyczyścić historię",
        "labelRequired": "Etykieta jest wymagana",
        "eventTypeRequired": "Typ zdarzenia jest wymagany",
        "sensorIdMappingRequired": "Mapowanie pola sensor_id jest wymagane - system musi zidentyfikować czujnik",
        "binarySensorRequired": "Użyj encji binary_sensor dla wejść alarmu"
      },
      "externalEventHelp": "Zmapuj własne typy zdarzeń HA w potoku alarmu, określając, które pola przychodzącego zdarzenia odpowiadają sensor_id, nazwie, typowi i stanowi. Niezmapowane pola używają bezpiecznych wartości zapasowych.",
      "noExternalEventSources": "Nie skonfigurowano zewnętrznych źródeł zdarzeń.",
      "externalSources": {
        "notes": {
          "sensorId": "Identyfikuje czujnik",
          "sensorName": "Puste pole oznacza użycie ID czujnika",
          "state": "Na przykład motion lub open; może być puste",
          "time": "Puste pole oznacza użycie bieżącego czasu",
          "unused": "Zapisywane ze zdarzeniem, ale nieużywane przez alarm"
        },
        "add": "Dodaj zewnętrzne źródło zdarzeń",
        "edit": "Edytuj zewnętrzne źródło zdarzeń"
      },
      "sections": {
        "integratedRfBridge": "Czujniki zintegrowanego RF Bridge",
        "integratedRfBridgeDesc": "Czujniki należące do zintegrowanego przepływu parowania i importu RF Bridge.",
        "mqtt": "Czujniki MQTT",
        "mqttDesc": "Czujniki obsługiwane przez ogólne ładunki sensor_event MQTT lub powiązania z tematami stanu MQTT dla poszczególnych czujników.",
        "haEntity": "Czujniki encji HA",
        "haEntityDesc": "Encje binary_sensor Home Assistant powiązane jako wejścia alarmu.",
        "custom": "Własne czujniki",
        "customDesc": "Ręczne, zastępcze, testowe lub zewnętrzne czujniki integracji, które nie należą do dedykowanego menedżera źródeł.",
        "unmanaged": "Czujniki niezarządzane",
        "unmanagedDesc": "Czujniki z historią aktywności, ale bez rekordu zarządzanego.",
        "externalNormalization": "Normalizacja zdarzeń zewnętrznych",
        "externalNormalizationDesc": "Zmapuj własne typy zdarzeń Home Assistant w potoku alarmu, określając, które pola przychodzącego zdarzenia odpowiadają ID czujnika, nazwie, typowi, stanowi i zdarzeniu."
      },
      "empty": {
        "noRfBridgeSensors": "Brak czujników zintegrowanego RF Bridge. Sparuj lub zaimportuj czujniki na karcie RF Bridge.",
        "noMqttSensors": "Brak jeszcze czujników MQTT.",
        "noHaEntitySensors": "Brak czujników encji HA. Dodaj jeden w sekcji Urządzenia -> Wejścia alarmu.",
        "noCustomSensors": "Brak jeszcze własnych czujników."
      },
      "warnings": {
        "rfBridgeDisabled": "Zintegrowany RF Bridge jest wyłączony. Istniejące czujniki RF pozostają dostępne dla historii, stref i ustawień, ale odbiór RF na żywo jest wyłączony.",
        "mqttDisabled": "Most MQTT jest wyłączony. Istniejące czujniki MQTT są zapisane, ale nie będą otrzymywać aktualizacji MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Ogólne źródło sensor_event MQTT",
        "entity": "Encja",
        "rfBridgeBinding": "Powiązanie RF Bridge",
        "sourceHint": "Źródło",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "Encja HA udostępniona",
        "internalOnly": "Tylko wewnętrznie"
      },
      "delete": {
        "title": "Usuń czujnik",
        "description": "Trwale usuń {{name}} ({{id}}) i wszystkie jego aktywne powiązania.",
        "dependencies": "Dotknięta aktywna konfiguracja",
        "bindingsRemoved": "Liczba powiązań do usunięcia: {{count}}.",
        "bindingsRemoved_one": "Liczba powiązań do usunięcia: {{count}}.",
        "bindingsRemoved_few": "Liczba powiązań do usunięcia: {{count}}.",
        "bindingsRemoved_many": "Liczba powiązań do usunięcia: {{count}}.",
        "membershipsRemoved": "Liczba przynależności do stref lub trybów do usunięcia: {{count}}.",
        "membershipsRemoved_one": "Liczba przynależności do stref lub trybów do usunięcia: {{count}}.",
        "membershipsRemoved_few": "Liczba przynależności do stref lub trybów do usunięcia: {{count}}.",
        "membershipsRemoved_many": "Liczba przynależności do stref lub trybów do usunięcia: {{count}}.",
        "rulesDisabled": "Liczba reguł Alertów czujników lub przepisów do wyłączenia: {{count}}.",
        "rulesDisabled_one": "Liczba reguł Alertów czujników lub przepisów do wyłączenia: {{count}}.",
        "rulesDisabled_few": "Liczba reguł Alertów czujników lub przepisów do wyłączenia: {{count}}.",
        "rulesDisabled_many": "Liczba reguł Alertów czujników lub przepisów do wyłączenia: {{count}}.",
        "historyPreserved": "Historyczna aktywność i analityka pozostają dostępne do odczytu.",
        "releaseId": "ID czujnika {{id}} będzie od razu dostępne do ponownego użycia.",
        "confirm": "Usuń czujnik",
        "success": "Usunięto {{name}}. ID {{id}} jest teraz dostępne.",
        "failed": "Nie udało się usunąć czujnika.",
        "instanceMismatch": "Ten czujnik zmienił się po otwarciu okna. Odśwież stronę przed jego usunięciem.",
        "idNowAvailable": "ID {{id}} jest teraz dostępne."
      },
      "help": {
        "openAria": "Otwórz pomoc dotyczącą Czujników",
        "links": {
          "custom": "Jak działają własne czujniki",
          "ha": "Jak działają czujniki encji Home Assistant",
          "rf": "Jak działa własność czujników RF",
          "mqtt": "Jak działają powiązania czujników MQTT",
          "unmanaged": "Sprawdź niezarządzane źródła aktywności",
          "externalEvents": "Jak działa normalizacja zdarzeń zewnętrznych"
        },
        "panelDescription": "Zarządzaj tożsamością czujników, powiązaniami ze źródłami, udziałem w alarmie i diagnostyką w integracjach RF, MQTT, Home Assistant i własnych."
      },
      "modern": {
        "filters": {
          "all": "Wszystkie",
          "custom": "Własne",
          "unmanaged": "Niezarządzane",
          "event_mappings": "Mapowania zdarzeń",
          "source": "Filtruj według źródła",
          "status": "Filtruj według stanu",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Strefa",
          "origin": "Pochodzenie",
          "policy": "Zasada",
          "bindings": "Powiązania",
          "currentState": "Bieżący stan",
          "bindingHealth": "Stan powiązania",
          "activeModes": "Aktywny w trybach",
          "sourceBinding": "Źródło i powiązanie",
          "participation": "Udział w alarmie",
          "zoneModes": "Wpływ na strefy i tryby",
          "identity": "Tożsamość i udział",
          "normalPolicy": "Normalny udział w alarmie"
        },
        "title": "Czujniki",
        "summary": {
          "enabled": "Włączone",
          "disabled": "Wyłączone",
          "unassigned": "Nieprzypisane",
          "alertOnly": "Tylko alerty",
          "attention": "Wymagają uwagi",
          "total": "Zarządzane czujniki",
          "label": "Podsumowanie czujników"
        },
        "status": {
          "enabled": "Włączone",
          "disabled": "Wyłączone",
          "alert_only": "Tylko alerty",
          "unassigned": "Nieprzypisane",
          "all": "Wszystkie stany",
          "needs_attention": "Wymagają uwagi"
        },
        "actions": {
          "configure": "Konfiguruj",
          "openRf": "Otwórz RF Bridge",
          "openMqtt": "Otwórz Menedżer MQTT",
          "openZones": "Otwórz Strefy",
          "openModes": "Otwórz Tryby",
          "addMapping": "Dodaj mapowanie",
          "openAlerts": "Otwórz Alerty czujników",
          "more": "Więcej akcji czujnika",
          "expand": "Rozwiń szczegóły czujnika",
          "collapse": "Zwiń szczegóły czujnika",
          "splitCameraChannel": "Wydziel czujnik",
          "channelSplit": "Wykrywanie przeniesiono do osobnego czujnika. Przypisz jego strefę w sekcji Strefy."
        },
        "addSensor": "Dodaj czujnik",
        "badges": {
          "alertOnly": "Tylko alerty",
          "unassigned": "Nieprzypisany"
        },
        "groups": {
          "count": "{{count}} pozycji",
          "count_one": "{{count}} pozycja",
          "count_few": "{{count}} pozycje",
          "count_many": "{{count}} pozycji",
          "mqtt": {
            "title": "Czujniki MQTT",
            "description": "Czujniki obsługiwane przez ogólne zdarzenia MQTT lub powiązania z tematami stanu."
          },
          "custom": {
            "title": "Własne czujniki",
            "description": "Ręczne i zewnętrzne czujniki integracji zarządzane bezpośrednio przez RUBISE."
          },
          "unmanaged": {
            "title": "Czujniki niezarządzane",
            "description": "Rekordy aktywności, które nie mają jeszcze tożsamości czujnika zarządzanego."
          },
          "attention": "{{count}} wymaga uwagi",
          "attention_one": "{{count}} wymaga uwagi",
          "attention_few": "{{count}} wymagają uwagi",
          "attention_many": "{{count}} wymaga uwagi",
          "ha_entity": {
            "title": "Czujniki encji Home Assistant",
            "description": "Encje Home Assistant powiązane jako wejścia alarmu."
          },
          "integrated_rf_bridge": {
            "title": "Czujniki zintegrowanego RF Bridge",
            "description": "Sparowane czujniki należące do zintegrowanego RF Bridge."
          },
          "event_mappings": {
            "title": "Normalizacja zdarzeń zewnętrznych",
            "description": "Mapowania przekształcające własne zdarzenia Home Assistant w znormalizowaną aktywność czujników."
          },
          "camera": {
            "title": "Czujniki kamer",
            "description": "Wykrycia z kamer zarządzane przez centralny potok czujników."
          }
        },
        "addFromHa": "Dodaj z Home Assistant",
        "search": "Szukaj czujników",
        "addMqtt": "Dodaj czujnik MQTT",
        "health": {
          "healthy": "Powiązanie sprawne",
          "available": "Encja dostępna",
          "manual": "Brak automatycznego powiązania",
          "missingBinding": "Brakuje wymaganego powiązania",
          "sourceUnavailable": "Źródło niedostępne",
          "deviceIssue": "Urządzenie wymaga uwagi"
        },
        "addCustom": "Dodaj własny czujnik",
        "lastActivity": "Ostatnia aktywność: {{value}}",
        "empty": {
          "noMatchesTitle": "Brak pasujących czujników",
          "noMappings": "Żadne mapowanie zdarzeń zewnętrznych nie pasuje do bieżących filtrów.",
          "noUnmanaged": "Żaden niezarządzany rekord aktywności nie pasuje do bieżących filtrów.",
          "noMatches": "Zmień wyszukiwanie lub filtry albo dodaj czujnik dla tego źródła."
        },
        "subtitle": "Zarządzaj tożsamością czujników, powiązaniami ze źródłami, udziałem w alarmie, strefami, aktywnością i diagnostyką.",
        "pairRf": "Sparuj czujnik RF"
      },
      "guidedTest": {
        "setup": {
          "zones": "Strefy",
          "sensors": "Czujniki",
          "phases": "Fazy testu",
          "name": "Nazwa sesji",
          "duration": "Czas trwania sesji",
          "namePlaceholder": "Test instalacji",
          "noMode": "Brak trybu referencyjnego",
          "session": "Konfiguracja sesji testowej",
          "mode": "Referencyjny tryb uzbrojenia",
          "acknowledge": "Rozumiem, że to test w trybie cienia, a właściwy alarm pozostaje rozbrojony.",
          "readers": "Czytniki poświadczeń",
          "notificationTarget": "Miejsce docelowe powiadomień",
          "credentials": "Poświadczenia i czytniki",
          "actionTargets": "Miejsca docelowe akcji i syren",
          "outputs": "Powiadomienia i wyjścia",
          "credentialsHelp": "Wybierz prawdziwe poświadczenia i czytniki, które mogą być użyte podczas sesji w trybie cienia.",
          "outputsHelp": "Wybierz opcjonalne miejsca docelowe powiadomień i wyjść. Powiadomienia korzystają ze zwykłego potoku wysyłania. Wybrane wyjście uruchamia się dopiero po jawnym potwierdzeniu i autoryzacji kodem PIN administratora.",
          "sessionType": "Typ sesji",
          "presets": "Szybkie ustawienia testu"
        },
        "metrics": {
          "passed": "Zaliczone",
          "attention": "Wymaga uwagi",
          "total": "Wybrane",
          "progress": "Postęp",
          "credentials": "Zaobserwowane poświadczenia"
        },
        "actions": {
          "resume": "Wznów",
          "start": "Rozpocznij test",
          "finish": "Zakończ test",
          "sessions": "Sesje testowe",
          "run": "Uruchom test prowadzony",
          "inaccessible": "Oznacz jako niedostępny",
          "needsReview": "Wymaga przeglądu",
          "retest": "Powtórz test",
          "pause": "Wstrzymaj",
          "rehearseDelays": "Uruchom próbę opóźnień w trybie cienia",
          "adminPin": "Kod PIN administratora",
          "skip": "Pomiń",
          "sendNotification": "Wyślij powiadomienie testowe",
          "testOutput": "Uruchom test ukierunkowany",
          "liveTitle": "Ukierunkowany test wyjścia na żywo",
          "none": "Dla tej sesji nie wybrano miejsca docelowego akcji ani syreny.",
          "confirmOutput": "Uruchomić ukierunkowany test na żywo: {target}? Wybrane urządzenie może się włączyć, zadźwięczeć lub poruszyć. Stan alarmu nie zmieni się.",
          "liveWarning": "Ten opcjonalny test może aktywować wybrane urządzenie. Wymaga jawnego potwierdzenia i kodu PIN administratora. Nigdy nie uzbraja ani nie rozbraja RUBISE."
        },
        "tabs": {
          "reports": "Raporty",
          "session": "Sesja testowa"
        },
        "phases": {
          "delays": "Przegląd opóźnień",
          "review": "Przegląd końcowy",
          "credentials": "Test dostępu",
          "walk_test": "Test obchodu czujników",
          "notifications": "Przegląd powiadomień",
          "actions": "Przegląd akcji i wyjść"
        },
        "events": "Zaobserwowane zdarzenia",
        "title": "Prowadzony test alarmu",
        "session": {
          "expires": "Sesja wygasa: {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Nie udało się bezpiecznie dotrzeć w trakcie tej sesji.",
          "reviewed": "Sprawdzono w trybie cienia; może nadal być wymagane kontrolowane potwierdzenie na żywo."
        },
        "waiting": "Oczekiwanie na aktywność fizycznego czujnika...",
        "reports": {
          "empty": "Nie ma jeszcze raportów z testów prowadzonych.",
          "json": "Pobierz JSON",
          "csv": "Pobierz CSV"
        },
        "shadow": {
          "title": "Test w trybie cienia: właściwy alarm pozostaje rozbrojony",
          "body": "Wybrane zdarzenia fizycznych czujników i poświadczeń są obserwowane bez uruchamiania opóźnienia wejścia, wyzwalania alarmu, uruchamiania przepisów ani sterowania sprzętem."
        },
        "notReady": "Test nie może się rozpocząć, dopóki kontrole gotowości nie zakończą się powodzeniem.",
        "errors": {
          "acknowledge": "Przed rozpoczęciem potwierdź ograniczenie bezpieczeństwa testu w trybie cienia.",
          "popupBlocked": "Przeglądarka zablokowała okno drukowania. Zezwól na wyskakujące okna dla Home Assistant i spróbuj ponownie."
        },
        "phaseHelp": {
          "review": "Potwierdź wyniki, ograniczenia i dalsze prace przed zakończeniem raportu.",
          "delays": "Sprawdź czasy wejścia i wyjścia wybranego trybu bez uruchamiania odliczania na żywo.",
          "actions": "Sprawdź syreny, przekaźniki, MQTT, ESPHome i wyjścia przepisów. Ta sesja w trybie cienia ich nie aktywuje.",
          "notifications": "Sprawdź trasowanie i użyj istniejącego kontrolowanego testu powiadomień, gdy wymagana jest weryfikacja wysyłania.",
          "credentials": "Użyj zatwierdzonych poświadczeń na ich zwykłych czytnikach. Odczyt jest obserwowany, ale żadna akcja alarmu nie jest wykonywana.",
          "walk_test": "Aktywuj każdy wybrany fizyczny czujnik. Kontaktrony trzeba otworzyć i zamknąć; czujniki ruchu wymagają jednej aktywacji."
        },
        "subtitle": "Zweryfikuj czujniki, poświadczenia, opóźnienia, powiadomienia i wyjścia w kontrolowanej sesji w trybie cienia.",
        "status": {
          "passed": "Zaliczone",
          "needs_review": "Wymaga przeglądu",
          "skipped": "Pominięte",
          "active": "Aktywny",
          "paused": "Wstrzymany",
          "cancelled": "Anulowany",
          "expired": "Wygasł",
          "failed": "Niepowodzenie",
          "unavailable": "Niedostępny",
          "denied": "Odmowa",
          "waiting": "Oczekuje",
          "starting": "Uruchamianie",
          "completed": "Zakończony",
          "recognized": "Rozpoznano",
          "in_progress": "W toku",
          "inaccessible": "Niedostępne",
          "idle": "Nie działa"
        },
        "event": {
          "pause": "Test wstrzymany",
          "start": "Test rozpoczęty",
          "resume": "Test wznowiony",
          "finish": "Test zakończony",
          "cancel": "Test anulowany",
          "skip": "Czujnik pominięty",
          "credential_observed": "Zaobserwowano poświadczenia",
          "phase_result": "Zapisano wynik fazy",
          "retest_sensor": "Rozpoczęto ponowny test czujnika",
          "sensor_observed": "Zaobserwowano fizyczny czujnik",
          "needs_review": "Czujnik oznaczony do przeglądu",
          "observation_ignored": "Niebezpieczna obserwacja zignorowana",
          "inaccessible": "Czujnik oznaczony jako niedostępny",
          "out_of_scope_sensor_observed": "Bezpiecznie zaobserwowano czujnik spoza zakresu"
        },
        "unknownReader": "Nieznany czytnik",
        "confirm": {
          "finish": "Zakończyć ten test prowadzony i utworzyć jego raport?",
          "cancel": "Anulować ten test prowadzony? Zebrane już obserwacje pozostaną w jego raporcie.",
          "finishIncomplete": "Niekompletne wybrane czujniki: {{count}}. Zakończyć test i zapisać je jako wymagające uwagi?",
          "finishIncomplete_one": "Niekompletne wybrane czujniki: {{count}}. Zakończyć test i zapisać je jako wymagające uwagi?",
          "finishIncomplete_few": "Niekompletne wybrane czujniki: {{count}}. Zakończyć test i zapisać je jako wymagające uwagi?",
          "finishIncomplete_many": "Niekompletne wybrane czujniki: {{count}}. Zakończyć test i zapisać je jako wymagające uwagi?"
        },
        "credentials": {
          "waiting": "Użyj prawdziwych poświadczeń na skonfigurowanym czytniku. Rozpoznanie jest zapisywane, ale żadna akcja alarmu nie zostanie wykonana."
        },
        "presets": {
          "credentials": "Poświadczenia i czytniki",
          "full_installation": "Pełna instalacja",
          "sensors": "Wszystkie czujniki alarmu",
          "notifications": "Tylko powiadomienia",
          "actions": "Tylko syreny i akcje"
        },
        "sessionTypes": {
          "selected_sensors": "Wybrane czujniki",
          "selected_zones": "Wybrane strefy",
          "full_installation": "Pełna instalacja",
          "failed_items_retest": "Ponowny test nieudanych elementów",
          "post_maintenance": "Kontrola po konserwacji"
        },
        "delays": {
          "exit": "Opóźnienie wyjścia",
          "entry": "Opóźnienie wejścia",
          "trigger": "Opóźnienie wyzwolenia",
          "mode": "Tryb referencyjny",
          "noMode": "Wybierz tryb referencyjny podczas tworzenia sesji, aby przećwiczyć jego konfigurację czasów."
        },
        "readiness": {
          "warningTitle": "Ostrzeżenie o gotowości",
          "session_already_active": "Sesja testu prowadzonego jest już aktywna.",
          "alarm_not_disarmed": "Rozbrój alarm przed rozpoczęciem testu prowadzonego.",
          "system_restore_active": "Poczekaj na zakończenie operacji przywracania systemu.",
          "rf_pairing_active": "Trwa parowanie RF, co może wpłynąć na obserwacje czujników.",
          "sos_incident_active": "Przed testem rozwiąż aktywny incydent SOS lub przymusu.",
          "alarm_transition_or_incident_active": "Poczekaj na zakończenie trwającego przejścia alarmu lub incydentu.",
          "credential_enrollment_active": "Trwa rejestracja poświadczeń, co może wpłynąć na obserwacje poświadczeń."
        },
        "notifications": {
          "none": "Dla tej sesji nie wybrano miejsca docelowego powiadomień."
        }
      },
      "mqttHealth": {
        "turnOn": "Włącz",
        "online": "Online",
        "offline": "Offline",
        "silent": "Brak sygnału",
        "tamper": "Sabotaż",
        "connection": "Połączenie",
        "unknown": "Nieznane",
        "batteryLabel": "Bateria",
        "refresh": "Odśwież",
        "signal": "Sygnał",
        "lastMessage": "Ostatnia wiadomość",
        "state": "Stan: {{value}}",
        "title": "Urządzenie MQTT",
        "recent": "Ostatnie wiadomości",
        "battery": "Bateria {{value}}%",
        "subscribed": "Nasłuchiwany temat",
        "batteryLow": "Niski poziom baterii {{value}}%",
        "importZigbee2mqtt": "Importuj z Zigbee2MQTT",
        "notReported": "Nie zgłoszono przez urządzenie",
        "listenFailed": "Nie udało się rozpocząć nasłuchiwania.",
        "listen": "Nasłuchuj następnej wiadomości",
        "listening": "Nasłuchiwanie przez 2 minuty. Wyzwól teraz czujnik.",
        "noRecent": "Brak ostatnich wiadomości. Użyj Nasłuchuj, a następnie wyzwól czujnik.",
        "inputOff": "Wejście czujników MQTT jest wyłączone. Czujniki MQTT są ignorowane, dopóki nie zostanie włączone."
      }
    },
    "sensorAlerts": {
      "title": "Alerty czujników",
      "rules": "Reguły",
      "addRule": "Dodaj regułę",
      "enable": "Włącz alerty czujników",
      "enableDescription": "Wysyłaj powiadomienia, gdy pojedyncze czujniki zadziałają poza alarmem",
      "noRules": "Nie skonfigurowano reguł. Dodaj regułę, aby otrzymywać alerty z pojedynczych czujników.",
      "addRuleDialog": "Dodaj regułę Alertu czujnika",
      "editRuleDialog": "Edytuj regułę Alertu czujnika",
      "deleteRule": "Usuń regułę",
      "monitoring": {
        "title": "Alerty czujników binarnych Home Assistant",
        "description": "Alerty czujników binarnych Home Assistant powiadamiają, gdy wybrane czujniki wykryją aktywność, nawet gdy alarm jest rozbrojony. Nie wyzwalają alarmu ani nie zmieniają jego stanu.",
        "notAlarm": "Alerty czujników binarnych Home Assistant nie zależą od uzbrojenia alarmu. Wysyłają powiadomienia i zdarzenia, ale nie wyzwalają alarmu."
      },
      "tabs": {
        "rules": "Reguły",
        "active": "Ostatnie alerty",
        "settings": "Ustawienia"
      },
      "actions": {
        "addRule": "Dodaj regułę alertu",
        "addMonitoringAlert": "Dodaj alert czujnika binarnego Home Assistant",
        "addRuleShort": "Dodaj regułę",
        "test": "Testuj",
        "edit": "Edytuj",
        "delete": "Usuń",
        "acknowledge": "Potwierdź",
        "mute": "Wycisz na 1 godzinę",
        "muteUntilCleared": "Wycisz do powrotu do normy",
        "save": "Zapisz",
        "cancel": "Anuluj",
        "createAlert": "Utwórz alert",
        "selectSensors": "Wybierz czujniki",
        "selectZones": "Wybierz strefy",
        "selectTargets": "Wybierz miejsca docelowe",
        "advancedSettings": "Ustawienia zaawansowane",
        "saveSelection": "Zapisz wybór",
        "saveTargets": "Zapisz miejsca docelowe",
        "saveAdvanced": "Zapisz ustawienia zaawansowane",
        "addSensorAlert": "Dodaj regułę alertu",
        "refreshHelp": "Wczytaj ponownie reguły Alertów czujników i stan ostatnich alertów"
      },
      "dialog": {
        "addTitle": "Dodaj Alert czujnika",
        "editTitle": "Edytuj Alert czujnika",
        "subtitle": "Wyślij powiadomienie, gdy wybrane czujniki lub strefy staną się aktywne. To nie wyzwoli alarmu.",
        "selectSensorsTitle": "Wybierz czujniki",
        "selectTargetsTitle": "Wybierz miejsca docelowe powiadomień",
        "advancedTitle": "Ustawienia zaawansowane",
        "selectMonitoringSensorsTitle": "Wybierz czujniki monitorujące"
      },
      "alertTypes": {
        "default": {
          "title": "Domyślny - dowolna aktywność czujnika",
          "description": "Powiadom, gdy wybrane czujniki zmienią stan lub staną się aktywne."
        },
        "activity": {
          "title": "Wykryto aktywność",
          "description": "Dla czujników ruchu, obecności w pomieszczeniu, wibracji, obecności i dźwięku."
        },
        "opened": {
          "title": "Otwarto drzwi/okno",
          "description": "Dla drzwi, okien, bram, bram garażowych i czujników skrzynki pocztowej."
        },
        "leftOpen": {
          "title": "Pozostawiono otwarte",
          "description": "Powiadom, jeśli drzwi, okno, brama lub brama garażowa pozostają otwarte zbyt długo."
        },
        "safety": {
          "title": "Wykryto zagrożenie",
          "description": "Dla czujników wycieku wody, dymu, CO, gazu, ciepła i bezpieczeństwa."
        },
        "deviceHealth": {
          "title": "Urządzenie wymaga uwagi",
          "description": "Dla czujników z rozładowaną baterią, sabotażem, problemem, niedostępnych lub nieaktualnych."
        },
        "unavailable": {
          "title": "Czujnik niedostępny",
          "description": "Powiadom, jeśli wybrane czujniki pozostają niedostępne."
        },
        "silent": {
          "title": "Czujnik zbyt długo milczy",
          "description": "Powiadom, jeśli wybrane czujniki zbyt długo nie zgłaszały się."
        },
        "custom": {
          "title": "Niestandardowy alert binarny",
          "description": "Wybierz zachowanie wyzwalacza ręcznie."
        }
      },
      "steps": {
        "template": "Wybierz szablon"
      },
      "fields": {
        "ruleName": "Nazwa reguły",
        "sensors": "Czujniki",
        "targets": "Miejsca docelowe",
        "zones": "Strefy",
        "eventTypes": "Typy zdarzeń",
        "onlySpecificModes": "Tylko w wybranych trybach",
        "notifyGroups": "Powiadamiaj grupy",
        "notifySpecificDevices": "Powiadamiaj wybrane urządzenia",
        "cooldown": "Przerwa między alertami",
        "cooldownSeconds": "Przerwa między alertami (sekundy)",
        "ruleEnabled": "Reguła włączona",
        "sensor": "Czujnik",
        "trigger": "Wyzwalacz",
        "duration": "Czas trwania (sekundy)",
        "noActivityDuration": "Czas braku aktywności (sekundy)",
        "notificationGroups": "Grupy powiadomień",
        "repeat": "Powtarzaj powiadomienia",
        "repeatInterval": "Odstęp powtórzeń",
        "notifyOnClear": "Powiadom o powrocie do normy",
        "title": "Nazwa alertu",
        "message": "Własna wiadomość",
        "messagePreview": "Podgląd wiadomości",
        "fireEvents": "Wysyłaj zdarzenia Home Assistant",
        "defaultGroup": "Domyślna grupa powiadomień",
        "showAcknowledged": "Pokaż potwierdzone alerty",
        "severity": "Ważność",
        "category": "Kategoria",
        "alertType": "Typ alertu",
        "searchSensors": "Szukaj czujników...",
        "notify": "Powiadom",
        "summary": "Podsumowanie",
        "advancedOptions": "Opcje zaawansowane",
        "notifyWhen": "Powiadom, gdy",
        "waitBeforeNotifying": "Odczekaj przed powiadomieniem",
        "activeStates": "Stany aktywne",
        "clearStates": "Stany spoczynku",
        "alarmStateCondition": "Tylko gdy alarm jest",
        "groups": "Grupy",
        "mobileDevices": "Urządzenia mobilne",
        "customEventTargets": "Miejsca docelowe zdarzeń niestandardowych",
        "sendTo": "Wyślij do",
        "off": "Wyłączone",
        "source": "Źródło",
        "schedule": "Harmonogram",
        "searchZones": "Szukaj stref",
        "devices": "Urządzenia",
        "modeFilter": "Filtr trybów",
        "searchMonitoringSensors": "Szukaj czujników monitorujących",
        "unknownBinaryClass": "Nieznana klasa binarna"
      },
      "types": {
        "specificSensors": "Wybrane czujniki",
        "zone": "Strefa"
      },
      "eventTypes": {
        "any": "Dowolne zdarzenie",
        "motion": "Ruch",
        "contact": "Kontaktron (otwarcie/zamknięcie)",
        "signal": "Utrata sygnału",
        "vibration": "Wibracje",
        "smoke": "Dym",
        "co": "CO",
        "water": "Woda",
        "activity": "Aktywność"
      },
      "categories": {
        "activity": "Aktywność",
        "safety": "Bezpieczeństwo",
        "maintenance": "Konserwacja",
        "perimeter": "Obwód zewnętrzny",
        "deviceHealth": "Stan urządzenia",
        "custom": "Niestandardowe"
      },
      "severity": {
        "info": "Info",
        "warning": "Ostrzeżenie",
        "critical": "Krytyczne",
        "emergency": "Alarmowe"
      },
      "templates": {
        "activityDetected": {
          "title": "Wykryto aktywność",
          "description": "Użyj dla aktywności ruchu, obecności w pomieszczeniu, wibracji, dźwięku lub obecności."
        },
        "opened": {
          "title": "Otwarto drzwi/okno",
          "description": "Użyj dla drzwi, okien, otworów i bram garażowych."
        },
        "leftOpen": {
          "title": "Pozostawiono otwarte",
          "description": "Powiadom, jeśli drzwi, okno lub otwór pozostają aktywne przez jakiś czas."
        },
        "waterLeak": {
          "title": "Wyciek wody",
          "description": "Krytyczny alert dla czujników wycieku lub wilgoci."
        },
        "smokeFire": {
          "title": "Dym / pożar",
          "description": "Alert alarmowy dla czujników dymu lub ciepła."
        },
        "coGas": {
          "title": "CO / gaz",
          "description": "Alert alarmowy dla czujników tlenku węgla lub gazu."
        },
        "tamperDetected": {
          "title": "Wykryto sabotaż",
          "description": "Krytyczny alert dla czujników sabotażu lub problemu."
        },
        "batteryLow": {
          "title": "Słaba bateria",
          "description": "Alert konserwacyjny dla czujników baterii lub problemu."
        },
        "sensorUnavailable": {
          "title": "Czujnik niedostępny",
          "description": "Ostrzegaj, jeśli czujnik binarny Home Assistant pozostaje niedostępny."
        },
        "sensorSilent": {
          "title": "Czujnik zbyt długo milczy",
          "description": "Ostrzegaj, jeśli zarządzany czujnik lub czujnik binarny zbyt długo nie zgłaszał się."
        },
        "customBinary": {
          "title": "Niestandardowy alert czujnika binarnego Home Assistant",
          "description": "Utwórz niestandardowy alert dla zarządzanych czujników lub encji binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Czujnik staje się aktywny",
        "staysActive": "Czujnik pozostaje aktywny przez jakiś czas",
        "becomesInactive": "Czujnik staje się nieaktywny",
        "anyChange": "Czujnik zmienia stan",
        "unavailableFor": "Czujnik jest niedostępny",
        "noActivityFor": "Czujnik nie zgłaszał się przez jakiś czas"
      },
      "durations": {
        "immediately": "Natychmiast",
        "seconds30": "30 sekund",
        "minute1": "1 minuta",
        "minutes5": "5 minut",
        "minutes10": "10 minut",
        "minutes30": "30 minut",
        "hour1": "1 godzina",
        "hours24": "24 godziny",
        "custom": "Niestandardowe"
      },
      "summary": {
        "selectedSensor": "Wybrany czujnik",
        "selectedSensors": "Wybrane czujniki",
        "noSensorsSelected": "Wybrano 0",
        "noTargetsSelected": "Nie wybrano miejsc docelowych",
        "oneSensor": "1 czujnik",
        "sensorCount": "{{count}} czujnika",
        "sensorCount_one": "{{count}} czujnik",
        "sensorCount_few": "{{count}} czujniki",
        "sensorCount_many": "{{count}} czujników",
        "targetCount": "{{count}} miejsca docelowego",
        "targetCount_one": "{{count}} miejsce docelowe",
        "targetCount_few": "{{count}} miejsca docelowe",
        "targetCount_many": "{{count}} miejsc docelowych",
        "zoneCount": "{{count}} strefy",
        "zoneCount_one": "{{count}} strefa",
        "zoneCount_few": "{{count}} strefy",
        "zoneCount_many": "{{count}} stref",
        "default": "{{sensor}} powiadomi: {{targets}}, gdy wykryje aktywność.",
        "activity": "{{sensor}} powiadomi: {{targets}}, gdy wykryje aktywność.",
        "opened": "{{sensor}} powiadomi: {{targets}}, gdy zostanie otwarty.",
        "leftOpen": "{{sensor}} powiadomi: {{targets}}, jeśli pozostanie otwarty przez {{duration}}.",
        "safety": "{{sensor}} powiadomi: {{targets}}, gdy wykryje zagrożenie.",
        "deviceHealth": "{{sensor}} powiadomi: {{targets}}, gdy urządzenie będzie wymagać uwagi.",
        "unavailable": "{{sensor}} powiadomi: {{targets}}, jeśli pozostanie niedostępny.",
        "silent": "{{sensor}} powiadomi: {{targets}}, jeśli nie zgłosi się przez {{duration}}.",
        "custom": "{{sensor}} powiadomi: {{targets}} według wybranego wyzwalacza.",
        "binarySensorWithSeverity": "Czujniki binarne: {{sensors}} -> miejsca docelowe: {{targets}} · {{severity}}",
        "managedSensorWithSeverity": "Czujniki zarządzane: {{sensors}} -> miejsca docelowe: {{targets}} · {{severity}}",
        "zoneWithSeverity": "Strefy: {{sensors}} -> miejsca docelowe: {{targets}} · {{severity}}"
      },
      "conditions": {
        "always": "Zawsze",
        "disarmedOnly": "Tylko gdy rozbrojony",
        "armedOnly": "Tylko gdy uzbrojony",
        "selectedStates": "Wybrane stany alarmu"
      },
      "discovery": {
        "recommended": "Zalecane czujniki Home Assistant",
        "rubiseManaged": "Czujniki zarządzane przez RUBISE",
        "sourceManaged": "Czujniki RF Bridge / MQTT",
        "otherBinary": "Inne czujniki binarne Home Assistant",
        "usesDevicesDiscovery": "Wykrywanie kandydatów korzysta z tego samego modelu danych co widok Urządzenia.",
        "custom": "Niestandardowe",
        "recommendedManaged": "Zalecane czujniki zarządzane",
        "recommendedBinary": "Zalecane czujniki binarne",
        "securityBinary": "Czujniki binarne zabezpieczeń",
        "deviceHealthBinary": "Czujniki binarne stanu urządzeń",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Encja HA"
      },
      "help": {
        "numericThresholds": "Dla temperatury, wilgotności, CO2 lub innych progów liczbowych najpierw utwórz w Home Assistant próg (threshold) lub szablonowy binary_sensor, a następnie dodaj go tutaj.",
        "binaryOnly": "Miejsca docelowe w postaci encji Home Assistant są na razie ograniczone do binary_sensor, ale alerty czujników binarnych Home Assistant mogą też bezpośrednio obserwować zarządzane czujniki RUBISE.",
        "canAlsoTriggerAlarm": "To dodaje tylko powiadomienia. Jeśli zarządzany czujnik jest też używany w Strefach, nadal może wyzwolić alarm po uzbrojeniu.",
        "numericSensorsUnsupported": "Czujniki liczbowe nie są jeszcze obsługiwane w alertach czujników binarnych Home Assistant.",
        "safetyBinarySensor": "Czujniki bezpieczeństwa zwykle powinny mieć ważność krytyczną lub alarmową.",
        "severityBehavior": "Ważność określa zachowanie powiadomień dla wybranych miejsc docelowych.",
        "notificationOnly": "Alerty czujników wysyłają tylko powiadomienia i zdarzenia. Nie wyzwalają alarmu.",
        "rulesIntro": "Alerty czujników powiadamiają wybrane miejsca docelowe, gdy czujniki lub strefy staną się aktywne. Działają także przy rozbrojonym alarmie i nigdy nie wyzwalają alarmu.",
        "recentAlerts": "Tutaj pojawiają się ostatnie zadziałania Alertów czujników. Na tej karcie nie dodaje się alertów ręcznie."
      },
      "sourceTypes": {
        "sensorRule": "Reguła czujnika",
        "zoneRule": "Reguła strefy",
        "binaryRule": "Reguła czujnika binarnego",
        "managedSensors": "Czujniki zarządzane",
        "zones": "Strefy",
        "homeAssistantBinarySensors": "Czujniki binarne Home Assistant"
      },
      "schedule": {
        "always": "Zawsze aktywna",
        "scheduled": "Według harmonogramu",
        "disabled": "Wyłączona",
        "from": "Aktywna od",
        "to": "Aktywna do",
        "timezone": "Czas harmonogramu",
        "scheduledRange": "Według harmonogramu {{start}}-{{end}}",
        "overnightHelp": "Przedziały przechodzące przez noc są obsługiwane. Na przykład od 22:00 do 06:00 zaczyna się wybranego dnia i trwa do następnego ranka."
      },
      "zonePicker": {
        "title": "Wybierz strefy",
        "subtitle": "Reguły stref automatycznie obejmują czujniki aktualnie przypisane do każdej wybranej strefy.",
        "sensorCount": "{{count}} czujnika",
        "sensorCount_one": "{{count}} czujnik",
        "sensorCount_few": "{{count}} czujniki",
        "sensorCount_many": "{{count}} czujników",
        "emptyWarning": "Do tej strefy nie przypisano żadnych czujników.",
        "emptyBadge": "Pusta strefa"
      },
      "preview": {
        "willNotify": "Powiadomi:"
      },
      "empty": {
        "noSensors": "Nie wykryto czujników",
        "noRulesTitle": "Jeszcze brak reguł Alertów czujników",
        "noRulesBody": "Twórz alerty dla ruchu, drzwi, wycieków, dymu, baterii, sabotażu lub niedostępnych czujników. Alerty czujników wysyłają powiadomienia nawet przy rozbrojonym alarmie.",
        "noRules": "Nie skonfigurowano reguł alertów czujników binarnych Home Assistant. Dodaj regułę, aby otrzymywać powiadomienia z wybranych czujników nawet przy rozbrojonym alarmie.",
        "noActiveAlerts": "Brak ostatnich Alertów czujników.",
        "noRecentAlertsTitle": "Brak ostatnich Alertów czujników.",
        "noRecentAlertsBody": "Gdy zadziała reguła Alertu czujnika, pojawi się tutaj wraz z regułą, czujnikiem, ważnością, miejscem docelowym i czasem."
      },
      "status": {
        "active": "aktywny",
        "critical": "krytyczny",
        "acknowledged": "potwierdzony"
      },
      "validation": {
        "ruleNameRequired": "Nazwa reguły jest wymagana",
        "selectSensor": "Wybierz co najmniej jeden czujnik",
        "selectZone": "Wybierz co najmniej jedną strefę",
        "selectEventType": "Wybierz co najmniej jeden typ zdarzenia",
        "selectTarget": "Wybierz co najmniej jedno miejsce docelowe powiadomień",
        "invalidSchedule": "Popraw zakres czasu harmonogramu.",
        "invalidCooldown": "Wpisz przerwę między alertami od 0 do 86400 sekund."
      },
      "description": "Wysyłaj powiadomienia z wybranych czujników nawet przy rozbrojonym alarmie.",
      "saved": "Zapisano alert czujnika.",
      "alertSent": "Wysłano testowy alert.",
      "confirmDelete": "Usunąć tę regułę alertu czujnika?",
      "sections": {
        "managed": "Czujniki zarządzane",
        "binary": "Czujniki binarne Home Assistant"
      },
      "sources": {
        "managed": "Czujniki zarządzane",
        "managedShort": "Zarządzane",
        "binary": "Czujniki binarne Home Assistant",
        "binaryShort": "Binarne HA",
        "zone": "Strefy",
        "zoneShort": "Strefa"
      },
      "cooldowns": {
        "none": "Bez przerwy między alertami"
      },
      "alertOnly": {
        "label": "Tryb samych alertów",
        "badge": "Tylko alert",
        "help": "Przenieś wybrane zarządzane czujniki do strefy samych alertów, która nie wyzwala alarmu. Mogą wysyłać powiadomienia Alertów czujników, ale z tej strefy nie wyzwolą głównego alarmu.",
        "zoneName": "Czujniki tylko do alertów",
        "unassignWhenUnchecked": "Po odznaczeniu RUBISE może usunąć wybrane zarządzane czujniki ze strefy samych alertów i pozostawić je nieprzypisane.",
        "confirmTitle": "Przenieść czujniki do samych alertów?",
        "confirmMessage": "Niektóre wybrane czujniki są przypisane do stref alarmu. Przeniesienie ich do samych alertów usuwa je z tych stref.",
        "confirmMove": "Przenieś do samych alertów",
        "secondaryHelp": "Użyj tego dla czujników, które chcesz monitorować, nie czyniąc z nich wyzwalaczy alarmu."
      },
      "settings": {
        "description": "Te wartości domyślne są używane, gdy nowe reguły Alertów czujników nie określają własnych miejsc docelowych, ważności lub przerwy między alertami. Harmonogramy automatycznie korzystają z czasu Home Assistant. Nie wpływają na główny alarm.",
        "defaultGroupHelp": "Używana, gdy nowa reguła Alertu czujnika nie wybiera własnego miejsca docelowego powiadomień.",
        "defaultSeverity": "Domyślna ważność",
        "defaultSeverityHelp": "Używana przez nowe lub nieokreślone reguły Alertów czujników. Ważność określa, jak istniejący mechanizm powiadomień wysyła alert.",
        "defaultCooldown": "Domyślna przerwa między alertami",
        "defaultCooldownHelp": "Jak długo ta sama reguła i ten sam czujnik muszą odczekać, zanim znów będą mogły powiadomić.",
        "scheduleTimezoneHelp": "Używana dla zaplanowanych okien Alertów czujników, także przedziałów przechodzących przez noc, np. od 22:00 do 06:00.",
        "fireEventsHelp": "Wysyła też zdarzenie rubise_home_alarm_sensor_alert, gdy zadziała Alert czujnika. Służy to wyłącznie automatyzacjom Home Assistant i logowaniu; nie wyzwala alarmu. Reakcje alarmu powiązane z regułą działają niezależnie od tego, czy to jest włączone."
      },
      "sourceDescriptions": {
        "managed": "Czujniki RUBISE zarządzane przez system alarmowy. Najlepsze dla drzwi, czujników ruchu, czujników RF Bridge i innych skonfigurowanych czujników alarmowych.",
        "zone": "Obserwuj każdy zarządzany czujnik przypisany do wybranych stref. Czujniki dodane do strefy później są uwzględniane automatycznie.",
        "binary": "Czujniki bezpieczeństwa lub obecności z Home Assistant, takie jak czujniki dymu, gazu, wycieku, drzwi, ruchu, wibracji lub zajętości."
      },
      "selection": {
        "managedHelp": "Wybierz jeden lub więcej zarządzanych czujników RUBISE do obserwowania.",
        "zoneHelp": "Wybierz jedną lub więcej stref. Reguła obserwuje czujniki aktualnie przypisane do tych stref.",
        "zonesHelp": "Wybierz jedną lub więcej stref. Reguła obserwuje czujniki aktualnie przypisane do tych stref.",
        "binaryHelp": "Wybierz jeden lub więcej czujników binarnych Home Assistant do obserwowania.",
        "missingSaved": "Zapisane czujniki wymagające uwagi",
        "missingSavedHelp": "Tego zapisanego czujnika nie ma już w bieżącym katalogu kandydatów. Odznacz go, aby usunąć odwołanie."
      },
      "scheduleDescriptions": {
        "always": "Ta reguła może powiadamiać o dowolnej porze.",
        "scheduled": "Ta reguła powiadamia tylko w wybranych oknach czasowych.",
        "disabled": "Reguła jest zapisana, ale nie będzie powiadamiać, dopóki nie zostanie ponownie włączona."
      },
      "errors": {
        "invalid_source": "Wybierz, co ta reguła ma obserwować.",
        "notification_target_required": "Wybierz miejsce docelowe powiadomień.",
        "unknown_notification_groups": "Jedna z wybranych grup powiadomień już nie istnieje.",
        "unknown_notification_devices": "Jedno z wybranych urządzeń powiadomień już nie istnieje.",
        "invalid_severity": "Wybierz prawidłową ważność.",
        "invalid_sensor_alert_severity": "Wybierz prawidłową domyślną ważność.",
        "invalid_schedule_mode": "Wybierz prawidłowy tryb harmonogramu.",
        "invalid_schedule_window": "Popraw zakres czasu harmonogramu.",
        "scheduled_windows_required": "Dodaj okno harmonogramu albo wybierz Zawsze aktywna.",
        "invalid_schedule_time": "Użyj prawidłowych godzin harmonogramu w formacie GG:MM.",
        "invalid_schedule_day": "Wybierz prawidłowe dni harmonogramu.",
        "invalid_cooldown": "Wpisz przerwę między alertami od 0 do 86400 sekund.",
        "zones_required": "Wybierz co najmniej jedną strefę.",
        "sensors_required": "Wybierz co najmniej jeden czujnik.",
        "entities_required": "Wybierz co najmniej jeden czujnik binarny Home Assistant.",
        "only_binary_sensor_supported": "Można tu używać tylko encji binary_sensor z Home Assistant.",
        "unknown_managed_sensors": "Jeden z wybranych zarządzanych czujników już nie istnieje.",
        "rule_not_found": "Nie znaleziono tej reguły Alertu czujnika.",
        "duplicate_rule_id": "Reguła Alertu czujnika o tym identyfikatorze już istnieje.",
        "no_enabled_notification_targets": "Żadne z wybranych miejsc docelowych powiadomień nie jest obecnie włączone i gotowe.",
        "notification_delivery_failed": "Nie udało się dostarczyć testu do żadnego z wybranych miejsc docelowych powiadomień.",
        "unknown_notification_users": "Jedna z wybranych osób już nie istnieje."
      },
      "badges": {
        "info": "Info",
        "warning": "Ostrzeżenie",
        "critical": "Krytyczne",
        "emergency": "Alarmowe"
      },
      "recent": {
        "clear": "Wyczyść ostatnie alerty",
        "clearConfirmTitle": "Wyczyścić ostatnie alerty?",
        "clearConfirmBody": "Wyczyścić listę Ostatnie alerty? Czyści to tylko listę Alertów czujników. Nie usuwa historii alarmu ani reguł alertów.",
        "clearSuccess": "Wyczyszczono ostatnie alerty.",
        "retentionTitle": "Lista ostatnich alertów",
        "retentionDescription": "Ostatnie alerty to lekka lista zadziałań Alertów czujników. Pomaga sprawdzić, która reguła zadziałała niedawno.",
        "retentionDays": "Przechowuj ostatnie alerty przez",
        "retentionDaysHelp": "Liczba dni przechowywania wpisów listy Alertów czujników. Dozwolony zakres: od 1 do 365.",
        "maxEntries": "Maksymalna liczba ostatnich alertów",
        "maxEntriesHelp": "Maksymalna liczba wpisów listy Alertów czujników do zachowania. Dozwolony zakres: od 10 do 1000.",
        "notAlarmHistory": "Ta lista nie jest historią alarmu ani dziennikiem audytu.",
        "invalidSettings": "Wpisz wartości przechowywania ostatnich alertów mieszczące się w dozwolonym zakresie.",
        "timeToday": "Dziś, {{time}}",
        "timeYesterday": "Wczoraj, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Włączone reguły",
          "user_disabled": "Wyłączone przez użytkownika",
          "needs_attention": "Wymaga uwagi / ręcznej naprawy",
          "temporarily_suspended": "Tymczasowo wstrzymane"
        },
        "badges": {
          "needsAttention": "Wymaga uwagi",
          "suspended": "Wstrzymana"
        },
        "openDevices": "Otwórz Urządzenia",
        "unknownDevice": "usunięte lub wyłączone miejsce docelowe",
        "blockedBy": "Zablokowana przez zależność od urządzenia powiadomień: {{devices}}",
        "descriptions": {
          "enabled": "Te reguły mają działać i nie blokuje ich żadna zależność od usuniętego urządzenia.",
          "user_disabled": "Te reguły zostały wyłączone przez administratora i nigdy nie są włączane automatycznie.",
          "needs_attention": "Odzyskanie nie jest już bezpieczne ani możliwe. Przejrzyj i zapisz prawidłowe zastępcze miejsce docelowe, zanim włączysz regułę.",
          "temporarily_suspended": "Te reguły są włączone, ale teraz nie mogą niczego wysłać. Przy każdej podano, na co czeka."
        },
        "noPhone": "Nikt nie dostałby powiadomienia. Włącz telefon w zakładce Urządzenia albo edytuj regułę i wybierz, kogo powiadomić."
      },
      "alertSentCount": "Testowy alert przyjęło miejsc docelowych: {{count}}.",
      "alertSentCount_one": "Testowy alert przyjęło {{count}} miejsce docelowe.",
      "alertSentCount_few": "Testowy alert przyjęły {{count}} miejsca docelowe.",
      "alertSentCount_many": "Testowy alert przyjęło {{count}} miejsc docelowych.",
      "testPartial": "Testowy alert przyjęło miejsc docelowych: {{accepted}}; nie powiodło się: {{failed}}.",
      "testOutcomeUnknown": "Żądanie powiadomienia przekroczyło limit czasu po wysłaniu i mogło mimo to zostać dostarczone.",
      "testNotSent": "Test nie został wysłany. Ta reguła nie może teraz dostarczać alertów. Sprawdź, czy reguła i Alerty czujników są włączone.",
      "testWouldNotFireNow": "Test wysłany. Prawdziwy alert nie zadziałałby teraz z powodu harmonogramu lub filtra trybów tej reguły.",
      "cameraChannels": "Kanały wykrywania dla tego alertu",
      "deviceRules": {
        "help": "Reguły utworzone przez zarządzane urządzenia, takie jak centralka alarmowa ESPHome. Edytuj je tutaj lub na urządzeniu.",
        "status": "Stan",
        "empty": "Jeszcze brak reguł urządzeń. Zarządzane urządzenia, które tworzą własne reguły alertów, wyświetlą je tutaj."
      },
      "reactions": {
        "runs": "Uruchamia: {{reactions}}"
      }
    },
    "devices": {
      "title": "Urządzenia",
      "mobileDevices": "Urządzenia mobilne",
      "manualAddedDevices": "Ręcznie dodane urządzenia",
      "customEventTargets": "Miejsca docelowe zdarzeń niestandardowych",
      "alarmInputs": "Wejścia alarmowe - czujniki binarne",
      "alarmInputsTab": "Wejścia alarmowe",
      "actionTargets": {
        "title": "Akcje alarmu",
        "description": "Podłącz światła, przełączniki, przyciski, skrypty, sceny, syreny i inne sterowalne encje, aby Przepisy mogły reagować na zmianę stanu alarmu.",
        "sections": {
          "connected": "Podłączone urządzenia akcji",
          "available": "Dostępne urządzenia akcji",
          "manual": "Ręczne urządzenie akcji"
        },
        "actions": {
          "addAsActionDevice": "Dodaj jako urządzenie akcji",
          "useInRecipes": "Użyj w Przepisach",
          "addManualActionDevice": "Dodaj ręczne urządzenie akcji"
        }
      },
      "rfBridgeBinarySensors": "Czujniki binarne RF-Bridge",
      "manualInput": "Wejście ręczne",
      "registeredTargets": "Zarejestrowane miejsca docelowe",
      "discoveredOutputEntities": "Wykryte encje wyjściowe",
      "eventEntities": "Encje zdarzeń",
      "managedDevices": "Zarządzane urządzenia",
      "notes": {
        "mobileDevices": "Miejsca docelowe z Androidem i iPhone'em są wykrywane z usług notify mobile_app w Home Assistant. Otwarcie Urządzeń lub Powiadomień odświeża tę listę. Dostępność ma charakter wyłącznie informacyjny.",
        "manualNotify": "Dodaj usługi notify, które nie są wykrywane automatycznie. Użyj nazwy usługi tak, jak jest wyświetlana w HA, na przykład notify.mobile_app_phone lub mobile_app_phone.",
        "customEventTargets": "Miejsca docelowe zdarzeń niestandardowych można wybierać wszędzie tam, gdzie można wybrać telefon, ale wysłanie powoduje wywołanie zdarzenia Home Assistant zamiast powiadomienia push.",
        "rfBridgeBinarySensors": "Te czujniki są zarządzane przez RF Bridge i automatycznie śledzone. Użyj Powiąż jako wejście, aby dodać powiązanie encji dla zmian stanu w czasie rzeczywistym.",
        "manualInput": "Dodaj dowolną encję HA jako wejście alarmowe - przydatne dla encji niewykrytych automatycznie, czujników wirtualnych lub integracji niestandardowych.",
        "registeredTargets": "Te miejsca docelowe są dostępne w Akcjach alarmu i Harmonogramach. Dodaj niestandardowe miejsca docelowe dla encji niewykrytych automatycznie.",
        "discoveredOutputs": "Automatycznie wykryte światła, przełączniki i inne sterowalne encje.",
        "eventEntities": "Encje zdarzeń uruchamiają się przy fizycznych czynnościach, takich jak naciśnięcia przycisków i dzwonki do drzwi. Ich stanem jest zawsze znacznik czasu; każda zmiana stanu oznacza, że wystąpiło zdarzenie. Dodaj je poniżej jako Źródło czujnika, aby kierować zdarzenia do toru obsługi alarmu."
      },
      "empty": {
        "noMobileDevices": "Nie wykryto jeszcze urządzeń powiadomień z aplikacji mobilnej.",
        "noManualDevices": "Nie dodano ręcznych urządzeń powiadomień.",
        "noCustomEventTargets": "Nie dodano miejsc docelowych powiadomień ze zdarzeń niestandardowych.",
        "noBinarySensors": "Nie znaleziono zgodnych czujników binarnych.",
        "noRegisteredTargets": "Jeszcze brak zarejestrowanych miejsc docelowych. Zarejestruj encje poniżej lub dodaj własne.",
        "noOutputEntities": "Nie znaleziono encji wyjściowych.",
        "noEventEntities": "Wykrywanie nie znalazło encji zdarzeń.",
        "noConnectedEventSources": "Nie podłączono jeszcze źródeł zdarzeń. Dodaj jedno z listy poniżej."
      },
      "actions": {
        "bindAsInput": "Powiąż jako wejście",
        "scanning": "Skanowanie...",
        "refreshMobileDevices": "Wykryj miejsca docelowe powiadomień",
        "manualNotifyDevice": "Ręczne urządzenie notify",
        "customEventTarget": "Miejsce docelowe zdarzenia niestandardowego",
        "addAlarmInput": "Dodaj wejście alarmowe",
        "customTarget": "Własne miejsce docelowe",
        "customEvent": "Zdarzenie niestandardowe",
        "registerAsTarget": "Zarejestruj jako miejsce docelowe",
        "addAsSensorSource": "Dodaj jako źródło czujnika",
        "addCustomEventEntity": "Dodaj własną encję zdarzenia"
      },
      "labels": {
        "customEvent": "Zdarzenie niestandardowe",
        "registered": "Zarejestrowane",
        "sensorSourceActive": "Źródło czujnika aktywne"
      },
      "intro": {
        "title": "Podłącz urządzenia",
        "body": "Podłącz encje Home Assistant do RUBISE Home Alarm. Urządzenia pomagają wykrywać i dodawać encje; długoterminowe zarządzanie odbywa się w Czujnikach, Przepisach i Powiadomieniach."
      },
      "tabs": {
        "alarmSensors": "Czujniki alarmowe",
        "alarmActions": "Akcje alarmu",
        "eventSources": "Źródła zdarzeń",
        "notificationDevices": "Urządzenia powiadomień",
        "lifecycle": "Cykl życia"
      },
      "alarmSensors": {
        "title": "Czujniki alarmowe",
        "description": "Podłącz czujniki binarne Home Assistant, takie jak czujniki drzwi, okien, ruchu, dymu i wycieku, aby mogły wyzwalać alarm.",
        "recommendedDescription": "Zalecane zewnętrzne czujniki binarne Home Assistant są zwykle najlepszymi kandydatami do dodania jako czujniki alarmowe.",
        "rubiseEntitiesDescription": "Te czujniki binarne tworzy RUBISE Home Alarm, aby były widoczne w Home Assistant. Zwykle są już podłączone przez swój system źródłowy i nie trzeba ich dodawać ponownie jako czujników alarmowych.",
        "sourceManagedDescription": "Te encje pochodzą ze źródeł MQTT lub RF Bridge, którymi RUBISE Home Alarm może już zarządzać na kartach Czujniki, MQTT Manager lub RF Bridge. Domyślnie są tu ukryte, aby uniknąć zduplikowanych powiązań.",
        "otherDescription": "Inne czujniki binarne mogą nadal być użyteczne, ale ich klasa urządzenia nie należy do typowych typów czujników alarmowych. Sprawdź stan encji przed dodaniem.",
        "manualDescription": "Dodaj dowolny binary_sensor z Home Assistant jako wejście alarmowe, jeśli nie został wykryty automatycznie. Użyj identyfikatora encji dokładnie tak, jak jest wyświetlany w Home Assistant.",
        "sections": {
          "connected": "Podłączone czujniki alarmowe",
          "recommended": "Zalecane czujniki Home Assistant",
          "rubiseEntities": "Encje RUBISE Home Alarm",
          "sourceManaged": "Czujniki binarne zarządzane przez źródło",
          "mqttBinary": "Czujniki binarne MQTT",
          "rfBridgeBinary": "Czujniki binarne RF Bridge",
          "other": "Inne czujniki binarne",
          "manual": "Ręczny czujnik alarmowy"
        },
        "empty": {
          "noConnected": "Nie podłączono jeszcze czujników alarmowych Home Assistant.",
          "noRecommended": "Nie znaleziono zalecanych zewnętrznych czujników binarnych.",
          "noOther": "Nie znaleziono innych czujników binarnych."
        },
        "actions": {
          "addAsAlarmSensor": "Dodaj jako czujnik alarmowy",
          "manageInSensors": "Zarządzaj w Czujnikach",
          "viewInSensors": "Zobacz w Czujnikach",
          "alreadyRepresented": "Już uwzględniony",
          "addManualAlarmSensor": "Dodaj ręczny czujnik alarmowy",
          "manageInMqttManager": "Zarządzaj w MQTT Manager",
          "manageInRfBridge": "Zarządzaj w RF Bridge"
        },
        "typesHelp": "Co oznaczają te typy?"
      },
      "eventSources": {
        "title": "Źródła zdarzeń",
        "description": "Podłącz encje zdarzeń Home Assistant, takie jak przyciski, dzwonki do drzwi, piloty lub akcje jednorazowe, aby ich zdarzenia mogły być zamieniane na aktywność czujnika alarmowego.",
        "help": "Źródła zdarzeń nie zachowują się jak zwykłe czujniki otwarty/zamknięty. Uruchamiają się, gdy wystąpi zdarzenie, a potem wracają do oczekiwania na następne.",
        "sections": {
          "connected": "Podłączone źródła zdarzeń",
          "available": "Dostępne źródła zdarzeń",
          "manual": "Ręczne źródło zdarzeń"
        },
        "actions": {
          "addEventSource": "Dodaj źródło zdarzeń",
          "manageNormalization": "Zarządzaj normalizacją",
          "addManualEventSource": "Dodaj ręczne źródło zdarzeń"
        },
        "lastLabel": "ostatnie",
        "typesLabel": "typy"
      },
      "notificationDevices": {
        "title": "Urządzenia powiadomień",
        "description": "Zarządzaj miejscami docelowymi: aplikacja Companion, powiadomienia push w przeglądarce HTML5, encje notify, starsze usługi i wyjścia zdarzeń.",
        "help": "Wykryj miejsca docelowe powiadomień w Home Assistant, a następnie przejrzyj je i włącz w RUBISE. Usługi ręczne i wyjścia zdarzeń pozostają dostępne dla integracji, których nie można wykryć.",
        "sections": {
          "mobile": "Wykryte miejsca docelowe powiadomień",
          "manual": "Ręczne usługi powiadomień",
          "customEvents": "Miejsca docelowe powiadomień ze zdarzeniami niestandardowymi"
        },
        "actions": {
          "configureInNotifications": "Skonfiguruj w Powiadomieniach",
          "addManualNotifyService": "Dodaj ręczną usługę notify",
          "addCustomEventTarget": "Dodaj miejsce docelowe zdarzenia niestandardowego",
          "removeFromRubise": "Usuń z RUBISE",
          "restore": "Przywróć",
          "deletePermanently": "Usuń trwale",
          "completeSetup": "Dokończ konfigurację",
          "manage": "Zarządzaj",
          "editEventTarget": "Edytuj zdarzenie"
        },
        "lifecycle": {
          "removedTitle": "Usunięte urządzenia",
          "removedDescription": "Wykluczone miejsca docelowe pozostają zapisane, aby wykrywanie nie mogło ich dodać ponownie. Są wyłączone i odłączone od wszystkich tras RUBISE.",
          "empty": "Brak usuniętych urządzeń powiadomień.",
          "removedAt": "Usunięto: {{time}}",
          "stableId": "Stały identyfikator: {{id}}",
          "notAvailable": "Niedostępne",
          "feedback": {
            "removed": "Urządzenie usunięte z RUBISE, odłączono bieżące odwołania: {{count}}. Bezpieczne trasy zapisano do odzyskania.",
            "removed_one": "Urządzenie usunięte z RUBISE, odłączono {{count}} bieżące odwołanie. Bezpieczne trasy zapisano do odzyskania.",
            "removed_few": "Urządzenie usunięte z RUBISE, odłączono {{count}} bieżące odwołania. Bezpieczne trasy zapisano do odzyskania.",
            "removed_many": "Urządzenie usunięte z RUBISE, odłączono {{count}} bieżących odwołań. Bezpieczne trasy zapisano do odzyskania.",
            "restored": "Urządzenie przywrócone jako wyłączone. Odzyskano bezpiecznych tras: {{restored}}; konfliktów: {{conflicts}}, a zależności ręcznych: {{manual}} nadal wymaga przeglądu.",
            "purged": "Konfiguracja urządzenia została trwale usunięta. Historia wysyłania pozostaje dostępna. Wstrzymane reguły, które od niego zależały, wymagają teraz ręcznej naprawy.",
            "restoredStillOff": "Urządzenie zostało przywrócone, ale nadal jest wyłączone, więc jeszcze niczego nie otrzymuje. Włącz je, gdy będziesz gotowy.",
            "turnOn": "Włącz"
          },
          "dialog": {
            "title": "Usunąć urządzenie powiadomień z RUBISE?",
            "detach": "Miejsce docelowe zostanie wyłączone i odłączone od wszystkich tras powiadomień RUBISE.",
            "discovery": "Wykrywanie zapamięta wykluczenie i nie doda ani nie włączy tego miejsca docelowego ponownie.",
            "homeAssistant": "Bazowa encja, urządzenie, usługa lub rejestracja przeglądarki HTML5 w Home Assistant nie zostaną usunięte.",
            "restore": "Możesz je później przywrócić, ale wróci jako wyłączone i bez tras."
          },
          "purgeDialog": {
            "title": "Trwale usunąć to usunięte urządzenie?",
            "warning": "To trwale usuwa konfigurację urządzenia RUBISE, zapisane preferencje oraz nadpisania szablonów wiadomości dla tego urządzenia. Nie można tego przywrócić.",
            "history": "Istniejąca historia wysyłania powiadomień jest zachowana.",
            "homeAssistant": "Bazowa encja, urządzenie, usługa lub rejestracja przeglądarki HTML5 w Home Assistant nie zostaje usunięta.",
            "suppression": "Dla miejsc docelowych wykrytych w Home Assistant RUBISE zachowuje tylko ukryty znacznik odfiltrowania, aby wykrywanie nie mogło odtworzyć urządzenia."
          },
          "restoreDialog": {
            "title": "Przywrócić to urządzenie powiadomień do RUBISE?",
            "manual": "Zaufane uprawnienia bez kodu PIN, uprawnienia Szybkiego uzbrajania i unieważnione akcje czasu działania nigdy nie są przywracane automatycznie.",
            "disabled": "Urządzenie wraca jako wyłączone. Trasy mogą zostać odzyskane, ale wysyłanie nie zostanie wznowione, dopóki administrator nie włączy urządzenia."
          },
          "preview": {
            "manual": "Ręczne ponowne zatwierdzenie lub trwale unieważniony stan",
            "routeCount": "Bezpiecznych powiązań tras, które można automatycznie odłączyć lub przywrócić: {{count}}.",
            "routeCount_one": "{{count}} bezpieczne powiązanie trasy można automatycznie odłączyć lub przywrócić.",
            "routeCount_few": "{{count}} bezpieczne powiązania tras można automatycznie odłączyć lub przywrócić.",
            "routeCount_many": "{{count}} bezpiecznych powiązań tras można automatycznie odłączyć lub przywrócić.",
            "sensorAlerts": "Reguł Alertów czujników, które mogą się wstrzymać lub wznowić zależnie od użytecznych włączonych miejsc docelowych: {{count}}.",
            "sensorAlerts_one": "{{count}} regułę Alertów czujników można wstrzymać lub wznowić zależnie od użytecznych włączonych miejsc docelowych.",
            "sensorAlerts_few": "{{count}} reguły Alertów czujników mogą się wstrzymać lub wznowić zależnie od użytecznych włączonych miejsc docelowych.",
            "sensorAlerts_many": "{{count}} reguł Alertów czujników może się wstrzymać lub wznowić zależnie od użytecznych włączonych miejsc docelowych.",
            "conflicts": "Tras, których nie można automatycznie przywrócić, bo ich właściciel został edytowany lub usunięty: {{count}}.",
            "conflicts_one": "{{count}} trasy nie można automatycznie przywrócić, bo jej właściciel został edytowany lub usunięty.",
            "conflicts_few": "{{count}} tras nie można automatycznie przywrócić, bo ich właściciel został edytowany lub usunięty.",
            "conflicts_many": "{{count}} tras nie można automatycznie przywrócić, bo ich właściciel został edytowany lub usunięty.",
            "automatic": "Zmiany tras bezpieczne dla zależności"
          }
        },
        "html5": {
          "status": {
            "available": "Dostępne",
            "entityMissing": "Brak encji",
            "disabled": "Wyłączone",
            "unknown": "Stan nieznany",
            "pendingReload": "Trwa ponowne wczytywanie",
            "subscriptionExpired": "Subskrypcja wygasła",
            "registrationRemoved": "Rejestracja usunięta",
            "replacementAvailable": "Dostępny zamiennik",
            "temporarilyUnavailable": "Tymczasowo niedostępne"
          },
          "actions": {
            "sendTest": "Wyślij test",
            "recheck": "Sprawdź ponownie",
            "addTarget": "Dodaj miejsce docelowe",
            "useReplacement": "Użyj zamiennika",
            "reload": "Wczytaj integrację ponownie",
            "registrationReady": "Zarejestrowałem tę przeglądarkę",
            "repair": "Napraw"
          },
          "repair": {
            "stepsTitle": "Kroki odzyskiwania",
            "manualPath": "Ścieżka ręczna: {{path}}.",
            "chooseReplacement": "Wybierz zamiennik",
            "title": "Napraw miejsce docelowe push w przeglądarce",
            "endpoint": "Nowo wykryty punkt końcowy HTML5",
            "stepRegister": "Zezwól na powiadomienia i ponownie zarejestruj push w przeglądarce HTML5.",
            "stepOpen": "Otwórz Home Assistant w przeglądarce, która ma otrzymywać powiadomienia.",
            "stepRecheck": "Wróć tutaj i wybierz Sprawdź ponownie. Jeśli pojawi się nowy punkt końcowy, zastąp nim poniżej zapisany punkt końcowy.",
            "preserveReferences": "Zamiennik zmienia tylko punkt końcowy Home Assistant. Stały identyfikator miejsca docelowego RUBISE i wszystkie istniejące odwołania są zachowane."
          },
          "candidates": {
            "available": "Dostępne do dodania",
            "title": "Nowe rejestracje przeglądarek",
            "description": "Te punkty końcowe HTML5 są widoczne w Home Assistant, ale nie są skonfigurowane w RUBISE. Przejrzyj nazwę przeglądarki przed dodaniem; RUBISE nigdy nie zgaduje właściciela po nazwie."
          },
          "lastFailure": "Ostatni błąd wysyłania: {{time}}",
          "feedback": {
            "rechecked": "Stan działania sprawdzono ponownie.",
            "reloaded": "HTML5 Push Notifications wczytano ponownie, a stan działania sprawdzono ponownie.",
            "reloadUnavailable": "Automatyczne ponowne wczytanie nie było dostępne. Otwórz {{path}}, wczytaj ponownie, a potem sprawdź ponownie.",
            "testAccepted": "Home Assistant przyjął żądanie testu. To nie dowodzi, że przeglądarka wyświetliła powiadomienie.",
            "testConfirmed": "Przeglądarka potwierdziła odbiór testowego powiadomienia.",
            "testUnconfirmed": "Dostawca push Home Assistant przyjął test, ale RUBISE nie otrzymał potwierdzenia z przeglądarki w ciągu 3 sekund. Sprawdź uprawnienia powiadomień przeglądarki i systemu, dane witryny i service worker oraz obsługę HTTPS i WebSocket przez reverse proxy.",
            "registrationReady": "Zanotowano rejestrację przeglądarki. Wczytaj ponownie HTML5 Push Notifications, a następnie sprawdź ponownie, czy pojawił się nowy punkt końcowy.",
            "replaced": "Zamiennik zapisany. Istniejące grupy, reguły i szablony nadal odwołują się do tego samego miejsca docelowego RUBISE."
          },
          "reason": {
            "available": "Home Assistant udostępnia obecnie to miejsce docelowe push w przeglądarce.",
            "entityMissing": "Zapisana encja powiadomień Home Assistant nie jest obecnie wczytana.",
            "registrationRemoved": "Poprzednia rejestracja przeglądarki nie jest już obecna w Home Assistant.",
            "disabled": "Ta encja powiadomień jest wyłączona w rejestrze encji Home Assistant.",
            "unknown": "RUBISE nie mógł ustalić bieżącego stanu działania tego miejsca docelowego.",
            "pendingReload": "RUBISE poprosił Home Assistant o ponowne wczytanie HTML5 Push Notifications i czeka na uzgodnienie.",
            "temporarilyUnavailable": "Zapisane miejsce docelowe jest tymczasowo niedostępne. Jego konfiguracja i odwołania są zachowane.",
            "replacementAvailable": "Dostępna jest nowa, nieskonfigurowana rejestracja przeglądarki. Przejrzyj ją przed zastąpieniem zapisanego punktu końcowego.",
            "subscriptionExpired": "Subskrypcja przeglądarki odrzuciła wysłanie jako wygasłą. Zarejestruj push w przeglądarce ponownie, a potem zastąp to miejsce docelowe nowym punktem końcowym."
          },
          "manualPath": "Ustawienia > Urządzenia i usługi > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Osobisty",
            "notification_only": "Tylko powiadomienia",
            "shared_alarm_interface": "Panel alarmu"
          },
          "configured": "skonfigurowane",
          "notConfigured": "nieskonfigurowane",
          "summary": "{{profile}} · bezpieczne akcje: {{status}}",
          "configure": "Skonfiguruj w Menedżerze poświadczeń"
        },
        "setup": {
          "assignedUser": "Przypisany użytkownik RUBISE",
          "usageProfile": "Profil użycia urządzenia",
          "pinFallback": "Zezwalaj na awaryjny kod PIN RUBISE",
          "testSeverity": "Ważność testu",
          "sendTest": "Wyślij test",
          "browserPush": "Push w przeglądarce",
          "unassigned": "Nie przypisano",
          "total": "Wszystkie miejsca docelowe",
          "delivery": "Odbieraj alerty RUBISE na tym urządzeniu",
          "companionDevices": "Urządzenia aplikacji Companion",
          "testTitle": "Przetestuj miejsce docelowe powiadomień",
          "otherServices": "Inne usługi powiadomień",
          "companionSecurity": "Bezpieczeństwo osobistej aplikacji Companion",
          "secureApproval": "Zezwalaj na bezpieczne zatwierdzanie na urządzeniu",
          "title": "Skonfiguruj miejsce docelowe powiadomień",
          "noBrowserPush": "Nie skonfigurowano miejsc docelowych push w przeglądarce.",
          "deliveryHelp": "Gdy włączone, RUBISE wysyła na to urządzenie wiadomości alarmowe i systemowe. Wyłączenie wstrzymuje alerty bez usuwania konfiguracji.",
          "securityHelp": "Zatwierdzanie chronionych akcji ma znaczenie dla bezpieczeństwa i jest zapisywane natychmiast przez Menedżera poświadczeń, z kontrolą administratora i Blokady konfiguracji.",
          "effectiveMode": "Tryb faktyczny",
          "addTarget": "Dodaj miejsce docelowe",
          "transport": "Transport",
          "useDeviceDefault": "Użyj domyślnego dla urządzenia",
          "readiness": "Gotowość konfiguracji",
          "overrideApplied": "Zastosowano nadpisanie głośności",
          "receipt": "Stan potwierdzenia odbioru",
          "testConfirmed": "Miejsce docelowe potwierdziło odbiór testowego powiadomienia.",
          "testAccepted": "Home Assistant przyjął test. Sprawdź miejsce docelowe, aby potwierdzić, że powiadomienie zostało wyświetlone.",
          "testKind": "Typ testu",
          "testActionable": "Przyciski akcji",
          "testPlain": "Zwykłe powiadomienie",
          "testPlainHelp": "Testuje podstawowe wysyłanie bez przycisków akcji.",
          "testActionableHelp": "Wysyła nieszkodliwy przycisk Otwórz RUBISE. Niczego nie uzbraja, nie rozbraja, nie potwierdza ani nie zamyka.",
          "testUnconfirmed": "Home Assistant zakończył żądanie wysłania, ale RUBISE nie otrzymał potwierdzenia z urządzenia. Sprawdź rejestrację powiadomień aplikacji Companion, uprawnienia i diagnostykę push.",
          "essentials": "Podstawy",
          "appRegistration": "Rejestracja aplikacji",
          "appRegistrationHelp": "Wybierz oczekującą rejestrację RUBISE App widoczną na konfigurowanym telefonie.",
          "selectAppRegistration": "Wybierz rejestrację aplikacji",
          "appRegistrationRequired": "Wybierz oczekującą rejestrację RUBISE App dla tego miejsca docelowego powiadomień.",
          "saveAndVerify": "Zapisz i zweryfikuj",
          "appTitle": "Skonfiguruj RUBISE App",
          "savingAndVerifying": "Zapisywanie i weryfikowanie…",
          "advancedSecurity": "Zasady chronionych akcji",
          "readinessNotChecked": "Zapisz i zweryfikuj, aby sprawdzić to urządzenie.",
          "saveFailed": "Nie udało się zapisać konfiguracji aplikacji Companion.",
          "verifiedReady": "Konfiguracja została zapisana, a to urządzenie jest gotowe.",
          "advanced": "Zaawansowane ustawienia powiadomień i bezpieczeństwa",
          "verifiedAttention": "Konfiguracja została zapisana, ale co najmniej jedna kontrola gotowości wymaga uwagi.",
          "userRequired": "Wybierz przypisanego użytkownika RUBISE dla profili interfejsu alarmu Osobisty lub Współdzielony.",
          "deliveryReadinessHelp": "Weryfikacja sprawdza wysyłanie oraz wymagania wybranego profilu użycia.",
          "readinessHelp": "Każda kontrola musi zakończyć się powodzeniem, zanim to osobiste urządzenie będzie mogło bezpiecznie zatwierdzać chronione akcje alarmu.",
          "savedVerificationFailed": "Konfiguracja została zapisana, ale nie udało się sprawdzić gotowości. Sprawdź połączenie i spróbuj ponownie zweryfikować.",
          "partialSave": "Zabezpieczenia Companion zostały zapisane, ale ustawienia powiadomień nie. Zapisany stan zabezpieczeń został odświeżony; przejrzyj błąd i zapisz ponownie.",
          "reviewStep": "Przegląd",
          "previous": "Wstecz",
          "next": "Dalej",
          "identityStep": "Tożsamość",
          "alertsStep": "Alerty i bezpieczeństwo",
          "progressLabel": "Postęp konfiguracji urządzenia",
          "staleConflict": "Ta konfiguracja zmieniła się gdzie indziej w trakcie edycji. Twój szkic został zachowany. Przejrzyj te pola przed ponownym zapisem: {{fields}}"
        },
        "status": {
          "ready": "Gotowe",
          "setupRequired": "Wymagana konfiguracja",
          "needsAttention": "Wymaga uwagi"
        },
        "summary": {
          "user": "Użytkownik: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Wysyłanie: {{status}}",
          "secureActions": "Bezpieczne akcje: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Rejestracje aplikacji",
          "description": "Zarządzaj instalacjami RUBISE App, które połączyły się z tą instancją Home Assistant. Uprawnienia rejestracji są odrębne od wysyłania do miejsc docelowych powiadomień.",
          "status": {
            "pending": "Oczekuje na konfigurację",
            "active": "Aktywna",
            "signed_out": "Wylogowana",
            "disabled": "Wyłączona",
            "revoked": "Unieważniona"
          },
          "select": "Zaznacz: {{name}}",
          "reportedName": "Zgłoszona nazwa urządzenia: {{name}}",
          "platformVersion": "{{platform}} · aplikacja {{version}}",
          "lastSeen": "Ostatnio widziana: {{time}}",
          "stableId": "Identyfikator rejestracji: {{id}}",
          "assignedUser": "Przypisany użytkownik: {{user}}",
          "linkedTarget": "Miejsce docelowe powiadomień: {{target}}",
          "notLinked": "Niepowiązana",
          "revokedAt": "Unieważniona: {{time}}",
          "manageTarget": "Zarządzaj miejscem docelowym",
          "rename": "Zmień nazwę",
          "enable": "Włącz ponownie",
          "disable": "Wyłącz",
          "revoke": "Unieważnij",
          "selected": "Zaznaczono oczekujących rejestracji: {{count}}",
          "selected_one": "Zaznaczono {{count}} oczekującą rejestrację",
          "selected_few": "Zaznaczono {{count}} oczekujące rejestracje",
          "selected_many": "Zaznaczono {{count}} oczekujących rejestracji",
          "revokeSelected": "Unieważnij zaznaczone",
          "empty": "Żadna rejestracja RUBISE App jeszcze się nie połączyła.",
          "revokedTitle": "Zaawansowane · Historia rejestracji",
          "revokedDescription": "Unieważnione wpisy są ukryte na głównej liście urządzeń i automatycznie usuwane po skonfigurowanym okresie przechowywania.",
          "noRevoked": "Nie unieważniono żadnych rejestracji.",
          "feedback": {
            "set_alias": "Zapisano nazwę rejestracji.",
            "disable": "Wyłączono rejestracje: {{count}}.",
            "disable_one": "Wyłączono {{count}} rejestrację.",
            "disable_few": "Wyłączono {{count}} rejestracje.",
            "disable_many": "Wyłączono {{count}} rejestracji.",
            "enable": "Ponownie włączono rejestracje: {{count}}.",
            "enable_one": "Ponownie włączono {{count}} rejestrację.",
            "enable_few": "Ponownie włączono {{count}} rejestracje.",
            "enable_many": "Ponownie włączono {{count}} rejestracji.",
            "revoke": "Unieważniono rejestracje i odłączono je od RUBISE: {{count}}.",
            "revoke_one": "Unieważniono {{count}} rejestrację i odłączono ją od RUBISE.",
            "revoke_few": "Unieważniono {{count}} rejestracje i odłączono je od RUBISE.",
            "revoke_many": "Unieważniono {{count}} rejestracji i odłączono je od RUBISE.",
            "reject_takeover": "Żądanie zmiany konta odrzucone.",
            "approve_takeover": "Zmiana konta zatwierdzona. Urządzenie musi ponownie dokończyć konfigurację.",
            "deny_role_request": "Żądanie roli odrzucone. Istniejąca zatwierdzona rola pozostaje bez zmian.",
            "approve_targetless_panel": "Panel alarmu zatwierdzony. Wysyłanie powiadomień pozostaje niepowiązane.",
            "sos_button_on": "Przycisk SOS włączony dla tego telefonu.",
            "sos_button_off": "Przycisk SOS wyłączony dla tego telefonu."
          },
          "manageFailed": "Nie udało się zapisać zmiany rejestracji aplikacji.",
          "noTarget": "RUBISE nie mógł jeszcze utworzyć miejsca docelowego konfiguracji dla tej rejestracji aplikacji. Pozostaw aplikację połączoną, a potem spróbuj ponownie użyć „Dokończ konfigurację”.",
          "renameTitle": "Zmień nazwę rejestracji aplikacji",
          "selectTargetTitle": "Wybierz miejsce docelowe powiadomień",
          "revokeTitle": "Unieważnić rejestracje aplikacji: {{count}}?",
          "revokeTitle_one": "Unieważnić {{count}} rejestrację aplikacji?",
          "revokeTitle_few": "Unieważnić {{count}} rejestracje aplikacji?",
          "revokeTitle_many": "Unieważnić {{count}} rejestracji aplikacji?",
          "alias": "Alias administratora",
          "aliasHelp": "Ta nazwa jest przechowywana tylko w RUBISE i nie jest nadpisywana, gdy aplikacja połączy się ponownie. Pozostaw puste, aby użyć zgłoszonej nazwy urządzenia.",
          "selectTargetHelp": "Wybierz miejsce docelowe powiadomień Home Assistant dla: {{name}}.",
          "notificationTarget": "Miejsce docelowe powiadomień",
          "revokeWarning": "Unieważnienie jest ostateczne. Dostęp RUBISE, zarejestrowane klucze, przypisania i oczekujące bezpieczne zatwierdzenia dla wybranych rejestracji zostaną usunięte.",
          "haRegistrationRemains": "RUBISE usuwa też z Home Assistant urządzenie tego telefonu i jego czujniki. Urządzenia Home Assistant Companion nie są zmieniane.",
          "confirmRevoke": "Unieważnij rejestrację",
          "ready": "Gotowa",
          "setupRequired": "Wymagana konfiguracja",
          "offline": "Offline",
          "needsAttention": "Wymaga uwagi",
          "advancedDiagnostics": "Diagnostyka zaawansowana",
          "saveRetention": "Zapisz ustawienia przechowywania",
          "haCleanup": "Wyczyść urządzenia aplikacji w Home Assistant",
          "haCleanupHelp": "Usuwa urządzenia i czujniki, które stare lub zastąpione logowania RUBISE App zostawiły w Home Assistant. Urządzenia Home Assistant Companion nigdy nie są ruszane.",
          "haCleanupConfirm": "Usunąć z Home Assistant nieaktualne urządzenia RUBISE App ({count})? {names}",
          "haCleanupNone": "W Home Assistant nie ma nieaktualnych urządzeń RUBISE App.",
          "haCleanupDone": "Usunięto z Home Assistant nieaktualne urządzenia RUBISE App: {count}.",
          "signedOut": "Wylogowana",
          "revocationReason": "Powód: {{reason}}",
          "rejectTakeover": "Odrzuć żądanie",
          "historyPage": "Strona {{page}} z {{pages}}",
          "notificationReady": "Alerty RUBISE gotowe",
          "registrationHistory": "Historia rejestracji",
          "notificationPaused": "Alerty RUBISE wstrzymane",
          "approveTakeover": "Zatwierdź zmianę konta",
          "rejectTakeoverTitle": "Odrzucić tę zmianę konta?",
          "lastTrustedActivity": "Ostatnia zaufana aktywność: {{time}}",
          "approveTakeoverTitle": "Zatwierdzić tę zmianę konta?",
          "revokedRetention": "Przechowywanie unieważnionych wpisów (dni)",
          "inactiveExpiry": "Wygaśnięcie nieaktywnej rejestracji (dni)",
          "rejectTakeoverWarning": "Konto zgłaszające żądanie nie otrzyma żadnych uprawnień. Obecna rejestracja i przypisanie pozostaną bez zmian.",
          "retentionConfirm": "Rejestracje, które już przekroczyły {{days}} dni nieaktywności i zostaną natychmiast unieważnione: {{count}}. Zastosować to krótsze wygaśnięcie?",
          "retentionConfirm_one": "{{count}} rejestracja już przekroczyła {{days}} dni nieaktywności i zostanie natychmiast unieważniona. Zastosować to krótsze wygaśnięcie?",
          "retentionConfirm_few": "{{count}} rejestracje już przekroczyły {{days}} dni nieaktywności i zostaną natychmiast unieważnione. Zastosować to krótsze wygaśnięcie?",
          "retentionConfirm_many": "{{count}} rejestracji już przekroczyło {{days}} dni nieaktywności i zostanie natychmiast unieważnionych. Zastosować to krótsze wygaśnięcie?",
          "retentionHelp": "Urządzenia oczekujące, aktywne i wylogowane są unieważniane po 1–365 dniach nieaktywności. Urządzenia wyłączone są z tego wyłączone. Szczegóły unieważnionych wpisów są przechowywane przez 7–365 dni.",
          "approveTakeoverWarning": "Poprzednie przypisanie i każdy operacyjny klucz urządzenia zostaną usunięte. Nowe konto Home Assistant musi dokończyć konfigurację, zanim otrzyma jakiekolwiek uprawnienia RUBISE.",
          "orphanedTransport": "Nie udało się automatycznie usunąć zastąpionego transportu aplikacji mobilnej Home Assistant. Nie ma on żadnych uprawnień RUBISE; usuń stary wpis urządzenia Home Assistant podczas konserwacji.",
          "takeoverPending": "Ponowne połączenie innego użytkownika Home Assistant zostało zweryfikowane przez to urządzenie {{time}}. Nie przeniesiono żadnych uprawnień. Przejrzyj konto i unieważnij tę rejestrację, jeśli zmiana nie jest oczekiwana.",
          "denyRoleRequest": "Odrzuć żądanie roli",
          "effectiveRole": "Zatwierdzona rola: {{role}}",
          "approveWithoutNotifications": "Zatwierdź bez powiadomień",
          "roleRequestPending": "Żądana rola: {{role}}. Elementy sterowania alarmem są wstrzymane do czasu rozpatrzenia tego żądania w konfiguracji urządzenia.",
          "denyRoleConfirm": "Odrzucić żądanie roli {{role}}? Obecnie zatwierdzona rola i rejestracja urządzenia zostaną zachowane.",
          "disabled": "Wyłączona",
          "manageRegistration": "Zarządzaj rejestracją",
          "sosButton": {
            "title": "Przycisk SOS",
            "confirm": "Ten telefon będzie pokazywał przycisk SOS. Naciśnięcie i przytrzymanie wywołuje alarm awaryjny. Kod PIN nie jest potrzebny.",
            "limit": "W tym wydaniu tylko telefony osobiste.",
            "hiddenUntilOn": "Dopóki SOS nie jest włączone, przycisk pozostaje ukryty."
          },
          "notifyNameConflict": "Ta rejestracja RUBISE i inna aplikacja na tym samym telefonie, zwykle Home Assistant Companion, mają tę samą nazwę notify Home Assistant: {{service}}. Automatyzacje, które jej używają, mogą trafić do niewłaściwej aplikacji. Unieważnij tę rejestrację, jeśli RUBISE App nie jest już zainstalowana, albo otwórz RUBISE App, aby zarejestrowała się pod własną nazwą.",
          "replacedTargetOff": "Ten telefon przejął powiadomienia od: {{name}}, który nadal nie otrzymuje żadnych alertów.",
          "bringBackReplaced": "Przywróć: {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Urządzenie jest aktywne",
            "help": "Przywróć to urządzenie, jeśli zostało usunięte z RUBISE."
          },
          "target_available": {
            "label": "Home Assistant może połączyć się z aplikacją",
            "help": "Otwórz aplikację i sprawdź jej rejestrację powiadomień Home Assistant oraz uprawnienia."
          },
          "user_assigned": {
            "label": "Przypisano użytkownika RUBISE",
            "help": "Wybierz osobę, która jest właścicielem lub używa tego urządzenia."
          },
          "personal_profile": {
            "label": "Wybrano profil osobisty",
            "help": "Bezpieczne zatwierdzanie na urządzeniu wymaga profilu Osobisty."
          },
          "target_enabled": {
            "label": "Alerty RUBISE są włączone",
            "help": "Włącz opcję „Odbieraj alerty RUBISE na tym urządzeniu”, a następnie zapisz ponownie."
          },
          "secure_action_enabled": {
            "label": "Bezpieczne zatwierdzanie na urządzeniu jest włączone",
            "help": "Włącz bezpieczne zatwierdzanie na urządzeniu dla chronionych akcji alarmu."
          },
          "capability_supported": {
            "label": "Uwierzytelnione akcje są obsługiwane",
            "help": "Zaktualizuj lub ponownie zarejestruj RUBISE App, aby Home Assistant zgłaszał obsługę uwierzytelnionych akcji."
          },
          "restore_reconciled": {
            "label": "Przywrócony stan zabezpieczeń jest uzgodniony",
            "help": "Po przywróceniu kopii zapasowej przejrzyj i zapisz przypisanie urządzenia."
          },
          "user_access": {
            "label": "Przypisany użytkownik ma obecnie dostęp",
            "help": "Sprawdź harmonogram dostępu i uprawnienia użytkownika."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Drzwi / brama",
          "description": "Zgłasza, czy drzwi, brama lub podobny kontaktron są otwarte, czy zamknięte. Zwykle wyzwala alarm po otwarciu."
        },
        "window": {
          "label": "Okno",
          "description": "Zgłasza, czy kontaktron okna jest otwarty, czy zamknięty. Zwykle wyzwala alarm po otwarciu."
        },
        "opening": {
          "label": "Otwór",
          "description": "Zgłasza, czy drzwi, okno, klapa lub podobny otwór są otwarte, czy zamknięte."
        },
        "motion": {
          "label": "Ruch",
          "description": "Zgłasza ruch. Zwykle wyzwala alarm, gdy ruch staje się aktywny."
        },
        "occupancy": {
          "label": "Zajętość",
          "description": "Zgłasza obecność lub zajętość. Zwykle wyzwala alarm, gdy obecność staje się aktywna."
        },
        "vibration": {
          "label": "Wibracje",
          "description": "Zgłasza wstrząsy, ingerencję, uderzenie lub ruch chronionego przedmiotu."
        },
        "smoke": {
          "label": "Dym",
          "description": "Zgłasza wykrycie dymu. Zwykle używany do alertów bezpieczeństwa i pilnych powiadomień."
        },
        "moisture": {
          "label": "Wilgoć / wyciek wody",
          "description": "Zgłasza wykrycie wody lub wilgoci. Zwykle używany do alertów bezpieczeństwa lub reakcji automatyzacji."
        },
        "gas": {
          "label": "Gaz",
          "description": "Zgłasza wykrycie niebezpiecznego gazu. Zwykle używany do alertów bezpieczeństwa i pilnych powiadomień."
        },
        "carbonMonoxide": {
          "label": "Tlenek węgla",
          "description": "Zgłasza wykrycie tlenku węgla. Zwykle używany do alertów bezpieczeństwa i pilnych powiadomień."
        },
        "tamper": {
          "label": "Sabotaż",
          "description": "Zgłasza, że czujnik lub urządzenie mogło zostać otwarte, przesunięte lub zmanipulowane."
        },
        "battery": {
          "label": "Bateria",
          "description": "Zgłasza słabą baterię. Zwykle przydatny do powiadomień konserwacyjnych, nie jako wyzwalacz alarmu włamania."
        },
        "unknown": {
          "label": "Nieznane",
          "description": "Encja nie udostępnia rozpoznanej klasy urządzenia. Nadal możesz dodać ją ręcznie, ale sprawdź, który stan ma być uznawany za aktywny."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Światło",
          "description": "Można je włączać i wyłączać; może obsługiwać jasność, kolor lub efekty."
        },
        "switch": {
          "label": "Przełącznik",
          "description": "Proste urządzenie włącz/wyłącz, na przykład przekaźnik syreny, wtyczka lub wyłącznik zasilania."
        },
        "button": {
          "label": "Przycisk",
          "description": "Akcja chwilowa, np. restart, impuls, test lub wyzwolenie. Przyciski nie pozostają włączone ani wyłączone."
        },
        "script": {
          "label": "Skrypt",
          "description": "Uruchamia skrypt Home Assistant. Przydatny do złożonych reakcji alarmu."
        },
        "scene": {
          "label": "Scena",
          "description": "Aktywuje zapisaną scenę Home Assistant."
        },
        "siren": {
          "label": "Syrena",
          "description": "Steruje encją syreny, jeśli jest dostępna. Przydatne do reakcji wyzwalanych alarmem."
        },
        "select": {
          "label": "Lista wyboru",
          "description": "Zaawansowana sterowalna encja z wybieralnymi opcjami. Używaj tylko wtedy, gdy rozumiesz działanie urządzenia."
        },
        "number": {
          "label": "Liczba",
          "description": "Zaawansowana sterowalna encja z wartościami liczbowymi. Używaj tylko wtedy, gdy rozumiesz działanie urządzenia."
        }
      },
      "badges": {
        "connected": "Podłączone",
        "available": "Dostępne",
        "unavailable": "Niedostępne",
        "unknown": "Nieznane",
        "rubiseEntity": "Encja RUBISE",
        "sourceManaged": "Zarządzane przez źródło",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Zintegrowany RF Bridge",
        "externalRfBridge": "Zewnętrzny RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Czujniki binarne RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Czujniki binarne udostępniane przez zintegrowany RF Bridge. Są pokazywane tylko wtedy, gdy włączone jest udostępnianie czujników binarnych RF Bridge."
      },
      "sourceManaged": {
        "title": "Czujniki binarne zarządzane przez źródło",
        "description": "Te encje są generowane lub zarządzane przez źródła RUBISE Home Alarm, takie jak MQTT lub RF Bridge. Domyślnie są tu ukryte, aby uniknąć zduplikowanych powiązań.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Zewnętrzny RF Bridge",
          "haEntity": "Encja HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Nieznane"
        },
        "actions": {
          "manageMqtt": "Zarządzaj w MQTT Manager",
          "manageRfBridge": "Zarządzaj w RF Bridge",
          "manageSensors": "Zarządzaj w Czujnikach",
          "internalSource": "Źródło wewnętrzne",
          "unknownSource": "Źródło nieznane"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Trwale usunąć tę usuniętą encję z RUBISE?",
        "homeAssistantUnchanged": "Bazowa encja lub urządzenie Home Assistant nie zostaje usunięte.",
        "purgedFeedback": "Usuniętą encję trwale usunięto z magazynu RUBISE. Może zostać wykryta ponownie, jeśli nadal istnieje w Home Assistant.",
        "excludeWarning": "Usunąć tę encję z RUBISE? Jej bieżące powiązania RUBISE zostaną odłączone, a ona sama pozostanie w Usuniętych urządzeniach do przywrócenia.",
        "purgeWarning": "To usuwa zapisane wykluczenie i nie można tego cofnąć. Jeśli encja nadal istnieje w Home Assistant, wykrywanie może zaproponować ją ponownie jako nowego kandydata.",
        "excludedFeedback": "Encję usunięto z RUBISE. Odłączono bieżące powiązania: {{count}}.",
        "excludedFeedback_one": "Encję usunięto z RUBISE. Odłączono {{count}} bieżące powiązanie.",
        "excludedFeedback_few": "Encję usunięto z RUBISE. Odłączono {{count}} bieżące powiązania.",
        "excludedFeedback_many": "Encję usunięto z RUBISE. Odłączono {{count}} bieżących powiązań.",
        "restoredFeedback": "Encję przywrócono do wykrywania. Przejrzyj ją i włącz ponownie, zanim będzie mogła wyzwalać trasy alarmu."
      },
      "lifecycle": {
        "sosUse": "Źródła wyzwalania SOS korzystające z tego czujnika: {{count}}. Nie mogą uruchomić SOS, dopóki jest usunięty, a trwałe usunięcie je kasuje.",
        "recoveryUnavailable": "Brakuje zapisanych ustawień tego elementu, więc nie można go przywrócić. Wybierz „{{purge}}”, następnie „{{forget}}” w sekcji „{{suppressed}}” i dodaj go ponownie.",
        "views": {
          "active": "Aktywne",
          "suppressed": "Odfiltrowane",
          "needs_attention": "Wymaga uwagi",
          "excluded": "Wykluczone"
        },
        "types": {
          "action_target": "Akcja alarmu",
          "notification_target": "Miejsce docelowe powiadomień",
          "alarm_sensor": "Czujnik alarmowy",
          "event_source": "Źródło zdarzeń",
          "credential_reader": "Czytnik poświadczeń"
        },
        "actions": {
          "enable": "Włącz",
          "disable": "Wyłącz",
          "restore": "Przywróć",
          "purge": "Usuń trwale",
          "forget": "Zapomnij",
          "exclude": "Wyklucz"
        },
        "selectResource": "Zaznacz: {{name}}",
        "selected": "Zaznaczono: {{count}}",
        "selected_one": "Zaznaczono {{count}}",
        "selected_few": "Zaznaczono {{count}}",
        "selected_many": "Zaznaczono {{count}}",
        "viewsLabel": "Widoki cyklu życia",
        "title": "Centrum cyklu życia",
        "previewTitle": "Przejrzyj zmiany cyklu życia",
        "empty": "Żaden zasób nie pasuje do tego widoku cyklu życia.",
        "confirm": {
          "enable": "Używanie w czasie działania zostaje wznowione. Niezmienione zależności wznawiają się dopiero, gdy każdy wymagany zasób jest aktywny i włączony.",
          "disable": "Używanie w czasie działania zostaje wstrzymane, ale zapisane zależności pozostają dołączone.",
          "forget": "Znacznik odfiltrowania zostaje trwale usunięty. Wykrywanie może ponownie zaproponować ten zasób.",
          "restore": "Zasób zostaje przywrócony jako wyłączony. Reguły, które od niego zależą, pozostają wstrzymane, dopóki nie naciśniesz Włącz. Niezmienione bezpieczne powiązania są przywracane teraz; uprawnienia związane z bezpieczeństwem nadal wymagają ręcznego zatwierdzenia.",
          "purge": "Konfiguracja i dane odzyskiwania zostają trwale usunięte. Pozostaje minimalny znacznik, aby wykrywanie nie mogło ponownie utworzyć zasobu.",
          "exclude": "Zasób zostanie wyłączony, odłączony od bieżącego użycia i odfiltrowany z wykrywania. Bezpieczne powiązania są zachowywane do przywrócenia ze sprawdzeniem konfliktów."
        },
        "previewDescription": "Przejrzyj akcję „{{action}}” dla zasobów: {{count}}. Cała partia musi się powieść, inaczej żadna zmiana nie zostanie zapisana.",
        "previewDescription_one": "Przejrzyj akcję „{{action}}” dla {{count}} zasobu. Cała partia musi się powieść, inaczej żadna zmiana nie zostanie zapisana.",
        "previewDescription_few": "Przejrzyj akcję „{{action}}” dla {{count}} zasobów. Cała partia musi się powieść, inaczej żadna zmiana nie zostanie zapisana.",
        "previewDescription_many": "Przejrzyj akcję „{{action}}” dla {{count}} zasobów. Cała partia musi się powieść, inaczej żadna zmiana nie zostanie zapisana.",
        "description": "Zarządzaj ogólnymi zasobami RUBISE w jednym miejscu. Zasoby ESPHome Manager i RF Bridge pozostają w swoich panelach.",
        "providers": {
          "manual": "Ręcznie",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikacja towarzysząca",
          "mobile_app": "Aplikacja mobilna",
          "ha_entity": "Encja Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Stan nieznany",
          "runtime": "Czas działania",
          "available": "Dostępne",
          "unavailable": "Niedostępne"
        }
      },
      "dialogs": {
        "activeStates": "Stany aktywne (oddzielone przecinkami)",
        "activeStatesHelp": "Domyślnie: on",
        "addAlarmInput": "Dodaj wejście alarmowe",
        "addCustomEvent": "Dodaj zdarzenie niestandardowe",
        "addCustomTarget": "Dodaj własne miejsce docelowe",
        "addEvent": "Dodaj zdarzenie",
        "addSensorSource": "Dodaj jako źródło czujnika",
        "addTarget": "Dodaj miejsce docelowe",
        "bind": "Powiąż",
        "bindHeading": "Powiąż — {{name}}",
        "createNewSensor": "Utwórz nowy czujnik",
        "customEventIntro": "Zdarzenia niestandardowe pojawiają się w kreatorze akcji Przepisów i są wywoływane przez szynę zdarzeń Home Assistant. Używaj ich, gdy chcesz uruchamiać własne automatyzacje zamiast bezpośrednio sterować urządzeniami.",
        "customEventNameHelp": "Czytelna etykieta pokazywana w wyborze akcji w Przepisach",
        "customEventTypeHelp": "Ciąg typu zdarzenia Home Assistant do wywołania",
        "customEventTypes": "Własne typy (oddzielone przecinkami, opcjonalnie)",
        "customTargetEntityHelp": "Pełny identyfikator encji urządzenia w Home Assistant",
        "customTargetNameHelp": "Domyślnie przyjazna nazwa encji lub jej identyfikator",
        "displayNameHelp": "Domyślnie czytelna wersja nazwy usługi",
        "displayNameOptional": "Nazwa wyświetlana (opcjonalnie)",
        "displayNamePickerHelp": "Pokazywana w wyborze miejsc docelowych powiadomień",
        "enableTargetNow": "Włącz teraz jako miejsce docelowe powiadomień",
        "entityFound": "Znaleziono: {{name}} — stan: {{state}}",
        "entityFoundName": "Znaleziono: {{name}}",
        "entityId": "Identyfikator encji",
        "entityIdHelp": "Pełny identyfikator encji Home Assistant używanej jako wyzwalacz wejścia alarmowego",
        "entityLabel": "Encja",
        "entityNotFound": "Nie znaleziono w Home Assistant — mimo to zostanie zapisana.",
        "eventType": "Typ zdarzenia",
        "eventTypeHelp": "Typ zdarzenia Home Assistant do wywołania, gdy to miejsce docelowe otrzyma powiadomienie",
        "eventTypesFilter": "Filtr typów zdarzeń (opcjonalnie — jeśli nic nie wybrano, wyzwalają wszystkie zdarzenia)",
        "label": "Etykieta",
        "linkExistingSensor": "Powiąż z istniejącym czujnikiem",
        "missingEventType": "brak typu zdarzenia",
        "notifyEntityHelp": "Wybierz lub wpisz encję notify z Home Assistant. Miejsca docelowe Browser Push korzystają z wywołań zwrotnych HTML5, gdy są dostępne.",
        "notifyService": "Usługa notify",
        "notifyServiceHelp": "Użyj nazwy usługi notify z Home Assistant. Prefiks notify. jest opcjonalny.",
        "outputModes": {
          "notificationMirror": "Lustrzane odbicie każdego pasującego powiadomienia",
          "routedTarget": "Miejsce docelowe z routingiem"
        },
        "payloadPresets": {
          "compact": "Kompaktowy",
          "custom_fields": "Pola niestandardowe",
          "custom_payload": "Ładunek niestandardowy",
          "full_safe": "Pełny bezpieczny",
          "standard": "Standardowy"
        },
        "payloadProfiles": {
          "basicMessage": "Prosta wiadomość",
          "customData": "Dane niestandardowe",
          "mobileApp": "Zgodność z aplikacją mobilną",
          "titleMessage": "Tytuł + wiadomość"
        },
        "selectSensor": "Wybierz czujnik",
        "sensorIdExtHelp": "Musi kończyć się na _ext dla czujników powiązanych z encją",
        "sensorIdPatternHelp": "Musi pasować do [a-z0-9_]+; zalecane zakończenie na _ext",
        "staticEventData": "Statyczne dane zdarzenia w JSON",
        "staticEventDataHelp": "Opcjonalny obiekt dołączany do wywoływanego zdarzenia Home Assistant. Przykład: {\"route\":\"security\"}",
        "targetExists": "To miejsce docelowe już istnieje. Zapisanie zaktualizuje jego nazwę i stan włączenia.",
        "targetSensor": "Docelowy czujnik"
      },
      "errors": {
        "eventTypeFormat": "Typ zdarzenia może zawierać tylko litery, cyfry i podkreślenia",
        "alreadyRegistered": "Ten cel jest już zarejestrowany",
        "bindingFailed": "Powiązanie czujnika nie powiodło się",
        "entityIdRequired": "Identyfikator encji jest wymagany",
        "eventTypeRequired": "Typ zdarzenia jest wymagany",
        "lifecycleFailed": "Zmiana cyklu życia urządzenia powiadomień nie powiodła się",
        "notifyEntityRequired": "Encja notify jest wymagana",
        "notifyServiceRequired": "Usługa notify jest wymagana",
        "selectExistingSensor": "Wybierz istniejący czujnik",
        "sensorIdExists": "Identyfikator czujnika już istnieje",
        "sensorIdFormat": "Identyfikator czujnika musi pasować do [a-z0-9_]+",
        "sensorIdRequired": "Identyfikator czujnika jest wymagany",
        "sensorNameRequired": "Nazwa czujnika jest wymagana",
        "sensorNotFound": "Nie znaleziono czujnika"
      }
    },
    "recipes": {
      "title": "Przepisy",
      "alarmReactions": "Reakcje alarmu",
      "inputAdapters": "Adaptery wejść",
      "vacationSchedules": "Harmonogramy urlopu",
      "addAlarmAction": "Dodaj akcję alarmu",
      "editAlarmAction": "Edytuj akcję alarmu",
      "addSchedule": "Dodaj harmonogram",
      "editSchedule": "Edytuj harmonogram",
      "noAlarmActions": "Nie skonfigurowano akcji alarmu.",
      "noSchedules": "Nie skonfigurowano harmonogramów.",
      "noActions": "Brak akcji",
      "test": "Testuj",
      "testing": "Testowanie...",
      "fired": "Uruchomiono!",
      "vacation": {
        "title": "Harmonogramy urlopu",
        "haTime": "Czas HA",
        "schedulerStatus": "Harmonogram",
        "schedulerActive": "aktywny",
        "schedulerDisabled": "wyłączony",
        "registeredSchedules": "zarejestrowane harmonogramy",
        "invalidSchedulesWarning": "Nieprawidłowe harmonogramy, które nie są zarejestrowane: {{count}}.",
        "invalidSchedulesWarning_one": "{{count}} nieprawidłowy harmonogram nie jest zarejestrowany.",
        "invalidSchedulesWarning_few": "{{count}} nieprawidłowe harmonogramy nie są zarejestrowane.",
        "invalidSchedulesWarning_many": "{{count}} nieprawidłowych harmonogramów nie jest zarejestrowanych.",
        "addSchedule": "Dodaj harmonogram urlopu",
        "editSchedule": "Edytuj harmonogram",
        "empty": {
          "title": "Jeszcze brak harmonogramów urlopu.",
          "description": "Utwórz prosty harmonogram, który włącza światła lub przełączniki, gdy jesteś poza domem."
        },
        "name": "Nazwa harmonogramu",
        "enabled": "Włączony",
        "manualOn": "Ręcznie włączony",
        "manualOnHelp": "Ręczny tryb urlopowy dla tego harmonogramu. Nie wyłącza zaplanowanego wykonywania.",
        "days": "Dni",
        "everyDay": "Codziennie",
        "startTime": "Godzina rozpoczęcia",
        "endTime": "Godzina zakończenia",
        "startAction": "Akcja początkowa",
        "endActionHelp": "Akcje końcowe uruchamiają się tylko wtedy, gdy harmonogram ma jawną akcję końcową.",
        "test": "Testuj",
        "nextRun": "Następne",
        "nextRunNone": "Brak następnego uruchomienia",
        "lastRun": "Ostatnie",
        "neverRun": "Nigdy nie uruchomiono",
        "lastResult": "Ostatni wynik",
        "errors": {
          "scheduleFailed": "Harmonogram nie powiódł się."
        },
        "validation": {
          "nameRequired": "Nazwa harmonogramu jest wymagana",
          "daysRequired": "Wybierz co najmniej jeden dzień",
          "invalidTime": "Wpisz prawidłową godzinę",
          "actionRequired": "Wybierz miejsce docelowe akcji i usługę"
        },
        "requireVacationMode": "Wymagaj trybu Urlop",
        "requireVacationModeHelp": "Gdy włączone, ten harmonogram działa tylko wtedy, gdy alarm jest uzbrojony (urlop).",
        "status": {
          "disabled": "Wyłączony",
          "invalid": "Nieprawidłowy",
          "no_action": "Brak akcji",
          "scheduled": "Zaplanowany",
          "completed": "Ukończono"
        },
        "scope": "Zakres",
        "manualSimulation": {
          "label": "Ręczna symulacja urlopu",
          "description": "Włącza ten harmonogram natychmiast do ręcznej symulacji obecności lub testów. Zaplanowane godziny rozpoczęcia i zakończenia nadal działają normalnie.",
          "badge": "Ręczna symulacja",
          "help": "Uruchamia ten harmonogram urlopu tak, jakby był aktualnie aktywny. Przydatne do symulacji obecności lub testów. Zaplanowane godziny rozpoczęcia i zakończenia nadal działają normalnie.",
          "on": "Ręczna symulacja włączona",
          "off": "Ręczna symulacja wyłączona"
        },
        "onlyVacationMode": {
          "label": "Uruchamiaj tylko w trybie Urlop",
          "description": "Gdy włączone, ten harmonogram działa tylko wtedy, gdy alarm jest uzbrojony (urlop). Wyłącz to, jeśli ta sama rutyna obecności ma działać także wtedy, gdy tryb Urlop nie jest aktywny.",
          "badge": "Tylko tryb Urlop"
        },
        "startActions": "Akcje początkowe",
        "endActions": "Akcje końcowe",
        "actionsHelp": "Akcje początkowe uruchamiają się o godzinie rozpoczęcia. Akcje końcowe uruchamiają się tylko wtedy, gdy skonfigurowano godzinę zakończenia.",
        "endActionsHelp": "Akcje końcowe uruchamiają się o godzinie zakończenia. Pozostaw puste, aby RUBISE w miarę możliwości wyprowadził bezpieczne akcje odwrotne.",
        "enabledHelp": "Pozwala temu harmonogramowi urlopu uruchamiać się o zaplanowanej godzinie.",
        "enabledBadge": "Włączony",
        "disabledBadge": "Wyłączony",
        "controls": "Sterowanie",
        "scheduleControls": "Sterowanie harmonogramem",
        "scopeAndControl": "Zakres i sterowanie",
        "browserTime": "Czas przeglądarki",
        "timezoneMismatch": "Strefy czasowe się różnią — godziny harmonogramu są interpretowane według czasu Home Assistant."
      },
      "manualOn": "Ręcznie WŁ.",
      "fields": {
        "label": "Etykieta",
        "triggerWhenAlarmStateIs": "Uruchom, gdy stan alarmu to:",
        "offTime": "Godzina wyłączenia",
        "activeDays": "Aktywne dni",
        "onlyVacationMode": "Aktywne tylko w trybie Urlop",
        "manualOverrideActive": "Ręczne nadpisanie aktywne",
        "manualOverrideHelp": "Wymusza natychmiastowe uruchomienie akcji włączania niezależnie od stanu alarmu. Przydatne do testów.",
        "onTimeActions": "Akcje o godzinie włączenia (godzina wyłączenia automatycznie odwraca turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Gdy zadziała Alert czujnika:"
      },
      "description": "Przepisy uruchamiają proste akcje, gdy alarm zmienia stan lub nadejdzie czas z harmonogramu. Mogą sterować światłami, przełącznikami, scenami, skryptami lub wysyłać zdarzenia zgodności. Przepisy nie zastępują automatyzacji Home Assistant; dają typowe skróty skoncentrowane na alarmie.",
      "tabs": {
        "alarmReactions": "Reakcje alarmu",
        "actionSchedules": "Harmonogramy akcji",
        "vacationSchedules": "Harmonogramy urlopu",
        "alarmScheduler": "Harmonogram alarmu",
        "smartArmTriggers": "Wyzwalacze Inteligentnego uzbrajania",
        "tags": "Tagi"
      },
      "help": {
        "alarmReactions": "Uruchamiaj akcje, gdy alarm przechodzi do wybranego stanu, np. wyzwolony, uzbrojony poza domem lub rozbrojony, albo gdy zadziała powiązana reguła Alertu czujnika.",
        "actionSchedules": "Uruchamiaj akcje o stałej godzinie. Opcjonalnie możesz ograniczyć harmonogram do jednego trybu alarmu.",
        "vacationSchedules": "Uruchamiaj akcje w stylu symulacji obecności, gdy jesteś poza domem lub gdy aktywny jest tryb Urlop.",
        "alarmScheduler": "Automatycznie uzbrajaj alarm o stałych godzinach. Zaplanowane rozbrajanie jest opcjonalne i należy go używać ostrożnie.",
        "smartArmTriggers": "Pozwól wybranym czujnikom żądać uzbrojenia zwykłym torem obsługi alarmu. Inteligentne uzbrajanie może tylko uzbrajać; nigdy nie rozbraja alarmu."
      },
      "actions": {
        "title": "Akcje",
        "add": "Dodaj akcję",
        "addReaction": "Dodaj reakcję",
        "deviceAction": "Akcja urządzenia",
        "deviceActionHelp": "Steruj znaną encją Home Assistant, którą RUBISE może obsłużyć bezpośrednio, taką jak światło, przełącznik, scena, skrypt lub pomocnik.",
        "customEvent": "Zdarzenie niestandardowe",
        "customEventHelp": "Zdarzenie niestandardowe wywołuje zdarzenie Home Assistant dla zgodności z automatyzacjami lub integracjami, którymi RUBISE nie steruje bezpośrednio.",
        "editorHelp": "Wybierz zarejestrowane miejsce docelowe, jeśli jest dostępne. Ręcznego identyfikatora encji używaj tylko wtedy, gdy miejsca docelowego nie ma na liście.",
        "eventType": "Typ zdarzenia",
        "eventData": "Dane zdarzenia w JSON",
        "eventDataHelp": "Użyj prawidłowego JSON. Jeśli dane nie są potrzebne, wpisz {}.",
        "customEvents": "Zdarzenia niestandardowe",
        "noTargets": "Jeszcze brak zarejestrowanych miejsc docelowych. Otwórz Urządzenia i zarejestruj miejsce docelowe albo wpisz identyfikator encji ręcznie.",
        "entityId": "Identyfikator encji",
        "state": "Stan",
        "entityNotFound": "Nie znaleziono encji w Home Assistant",
        "selectAction": "Wybierz akcję...",
        "service": "Usługa, na przykład turn_on",
        "types": {
          "device": "Akcja urządzenia",
          "homeAssistantService": "Usługa Home Assistant",
          "sceneScript": "Scena lub skrypt",
          "customEvent": "Zdarzenie niestandardowe"
        },
        "helpers": {
          "device": "Steruj znaną encją Home Assistant, którą RUBISE może obsłużyć bezpośrednio, taką jak światło, przełącznik, scena, skrypt lub pomocnik.",
          "homeAssistantService": "Wywołaj usługę Home Assistant, taką jak light.turn_on, switch.turn_off lub script.turn_on.",
          "sceneScript": "Aktywuj scenę lub uruchom skrypt.",
          "customEvent": "Wywołaj zdarzenie Home Assistant dla zgodności z innymi automatyzacjami lub integracjami.",
          "eventData": "Dane zdarzenia muszą być prawidłowym JSON. Jeśli dane nie są potrzebne, wpisz {}.",
          "serviceData": "Opcjonalne dane usługi Home Assistant w formacie JSON. Jeśli dane nie są potrzebne, wpisz {}."
        },
        "editor": {
          "type": "Typ akcji",
          "chooseRegisteredTarget": "Wybierz zarejestrowane miejsce docelowe",
          "manualEntityHelp": "Używaj tego tylko wtedy, gdy miejsca docelowego nie ma na liście.",
          "noTargets": "Nie znaleziono zarejestrowanych miejsc docelowych. Wpisz identyfikator encji Home Assistant ręcznie.",
          "serviceName": "Nazwa usługi",
          "serviceData": "Dane usługi w JSON",
          "addSuccessAction": "Dodaj akcję po powodzeniu",
          "addReactionAction": "Dodaj akcję reakcji",
          "addScheduledAction": "Dodaj zaplanowaną akcję",
          "addStartAction": "Dodaj akcję początkową",
          "addEndAction": "Dodaj akcję końcową",
          "target": "Miejsce docelowe",
          "manualEntityId": "Ręczny identyfikator encji",
          "remove": "Usuń akcję"
        },
        "validation": {
          "invalidJson": "Dane zdarzenia muszą być prawidłowym JSON. Jeśli dane nie są potrzebne, wpisz {}."
        },
        "compatibilityAcknowledge": "Rozumiem, że ta akcja zgodności może sterować wybraną encją Home Assistant.",
        "compatibilityWarning": "Zaawansowane ręczne wywołania usług omijają edytor zarejestrowanych akcji. RUBISE nadal sprawdza ich domenę, usługę, encję i dane w chwili wykonania.",
        "devicesGroup": "Urządzenia",
        "eventOptionPrefix": "[Zdarzenie] {{name}}"
      },
      "dialogs": {
        "addReaction": "Dodaj reakcję alarmu",
        "editReaction": "Edytuj reakcję alarmu",
        "reactionSubtitle": "Wyślij akcję Home Assistant, gdy wystąpią wybrane stany alarmu lub zadziała powiązany Alert czujnika.",
        "triggerHelp": "Wybierz, które stany alarmu uruchamiają tę reakcję. Przykład: Wyzwolony włącza światła, gdy alarm się wyzwoli.",
        "actionScheduleSubtitle": "Uruchamiaj akcje o stałej godzinie. Opcjonalnie możesz ograniczyć harmonogram do jednego trybu alarmu.",
        "vacationSubtitle": "Uruchamiaj akcje w stylu symulacji obecności, gdy jesteś poza domem lub gdy aktywny jest tryb Urlop.",
        "alarmScheduleSubtitle": "Zażądaj uzbrojenia lub, opcjonalnie, rozbrojenia alarmu przez istniejący tor obsługi alarmu.",
        "overnightHelp": "Przedziały przechodzące przez noc są obsługiwane. Na przykład od 22:00 do 06:00 zaczyna się wybranego dnia i trwa do następnego ranka.",
        "sensorAlertTriggerHelp": "Wybierz reguły Alertów czujników, które uruchamiają tę reakcję, gdy zadziałają, nawet jeśli żaden telefon nie otrzyma alertu. Użyj stanów alarmu, reguł Alertów czujników albo obu.",
        "noSensorAlertRules": "Jeszcze brak reguł Alertów czujników. Dodaj je na karcie Alerty czujników."
      },
      "validation": {
        "nameRequired": "Nazwa jest wymagana",
        "daysRequired": "Wybierz co najmniej jeden dzień",
        "invalidTime": "Wpisz prawidłową godzinę",
        "invalidJson": "Dane zdarzenia muszą być prawidłowym JSON. Jeśli dane nie są potrzebne, wpisz {}.",
        "triggerRequired": "Wybierz co najmniej jeden stan alarmu lub regułę Alertu czujnika"
      },
      "modeFilters": {
        "always": "Zawsze",
        "disarmed": "Tylko gdy rozbrojony",
        "armedHome": "Tylko gdy uzbrojony (w domu)",
        "armedAway": "Tylko gdy uzbrojony (poza domem)",
        "armedNight": "Tylko gdy uzbrojony (noc)",
        "armedVacation": "Tylko gdy uzbrojony (urlop)",
        "armedCustomBypass": "Tylko gdy uzbrojony (niestandardowe pominięcie)"
      },
      "actionSchedules": {
        "add": "Dodaj harmonogram akcji",
        "edit": "Edytuj harmonogram akcji",
        "modeFilter": "Ograniczenie trybu alarmu",
        "empty": {
          "title": "Jeszcze brak harmonogramów akcji.",
          "description": "Dodaj harmonogram, aby uruchamiać proste akcje Home Assistant o stałej godzinie."
        },
        "startActions": "Akcje początkowe",
        "endActions": "Akcje końcowe",
        "regenerateEndActions": "Wygeneruj akcje końcowe ponownie",
        "regenerateConfirm": "Zastąpić obecne akcje końcowe bezpiecznymi odwrotnościami wyprowadzonymi z akcji początkowych?",
        "endActionsHelp": "Akcje końcowe uruchamiają się o godzinie zakończenia w wyświetlonej kolejności. Są przechowywane niezależnie od fazy początkowej."
      },
      "scheduler": {
        "add": "Dodaj harmonogram alarmu",
        "edit": "Edytuj harmonogram alarmu",
        "alarmAction": "Akcja alarmu",
        "time": "Godzina",
        "timezone": "Strefa czasowa",
        "allowDisarm": "Pozwól temu harmonogramowi rozbrajać alarm",
        "allowDisarmHelp": "Zaplanowane rozbrajanie może obniżyć bezpieczeństwo. Włączaj je tylko dla zaufanych rutyn.",
        "disarmWarning": "Zaplanowane rozbrajanie może obniżyć bezpieczeństwo. Używaj tylko dla zaufanych rutyn.",
        "disarmBadge": "Zaplanowane rozbrajanie",
        "successActions": "Akcje po powodzeniu",
        "successActionsHelp": "Opcjonalne akcje uruchamiane dopiero po powodzeniu zaplanowanej akcji alarmu.",
        "empty": {
          "title": "Jeszcze brak harmonogramów alarmu.",
          "description": "Dodaj harmonogram, aby automatycznie uzbrajać alarm."
        },
        "actions": {
          "armHome": "Uzbrój (w domu)",
          "armAway": "Uzbrój (poza domem)",
          "armNight": "Uzbrój (noc)",
          "armVacation": "Uzbrój (urlop)",
          "armCustomBypass": "Uzbrój (niestandardowe pominięcie)",
          "disarm": "Rozbrój"
        },
        "pinPolicies": {
          "backend": "Użyj ustawień alarmu",
          "always": "Zawsze wymagaj kodu PIN",
          "never": "Bez kodu PIN, tylko jeśli zaplecze na to pozwala"
        },
        "validation": {
          "disarmRequiresConfirmation": "Włącz potwierdzenie zaplanowanego rozbrajania, zanim zapiszesz harmonogram rozbrajania."
        },
        "approved": "Zatwierdzono",
        "approvalRequired": "Wymagane zatwierdzenie",
        "reviewApprove": "Przejrzyj i zatwierdź",
        "approvalConfirm": "Zatwierdzić dokładnie ten harmonogram? Późniejsze zmiany jego akcji, godziny, powtarzania lub akcji po powodzeniu cofną zatwierdzenie. Godzina automatycznie podąża za Home Assistant.",
        "scopedApprovalHelp": "Zapisanie zmian cofa poprzednie zatwierdzenie. Administrator musi przejrzeć i zatwierdzić dokładnie tę akcję, godzinę, powtarzanie i definicję akcji po powodzeniu, zanim harmonogram będzie można włączyć. Godzina harmonogramu automatycznie podąża za Home Assistant."
      },
      "reactions": {
        "add": "Dodaj reakcję",
        "edit": "Edytuj reakcję",
        "sensorAlertBadge": "Alert czujnika: {{name}}",
        "ruleRemoved": "Reguła usunięta"
      },
      "schedules": {
        "addActionSchedule": "Dodaj harmonogram akcji",
        "addVacationSchedule": "Dodaj harmonogram urlopu"
      },
      "smartArm": {
        "add": "Dodaj wyzwalacz Inteligentnego uzbrajania",
        "enableFeature": "Włącz Wyzwalacze Inteligentnego uzbrajania",
        "globalStatus": "Inteligentne uzbrajanie",
        "enabled": "Włączone",
        "disabled": "Wyłączone",
        "invalid": "Nieprawidłowe",
        "rulesConfigured": "skonfigurowanych reguł",
        "conditions": "Warunki",
        "cooldown": "Przerwa {{seconds}} s",
        "oncePerWindow": "Raz na okno harmonogramu",
        "delay": "opóźnienie oczekiwania",
        "lastResult": "Ostatni wynik",
        "lastOk": "Gotowe do uzbrojenia",
        "test": "Testuj",
        "testWouldRun": "Test zażądałby uzbrojenia",
        "testWouldNotRun": "Test nie zostałby uruchomiony",
        "sourceUnknown": "Nieznane źródło",
        "safetyNote": "Wyzwalacze Inteligentnego uzbrajania tylko żądają uzbrojenia przez istniejący tor obsługi alarmu. Nie mogą rozbrajać, omijać zasad kodu PIN ani bezpośrednio zmieniać stanu alarmu.",
        "armOnlyWarning": "Inteligentne uzbrajanie tylko uzbraja. Do rozbrajania według zegara użyj Harmonogramu alarmu i tam pozostaw rozbrajanie jako opcję do świadomego włączenia.",
        "empty": {
          "title": "Jeszcze brak wyzwalaczy Inteligentnego uzbrajania.",
          "description": "Dodaj wyzwalacz, aby zaufany czujnik mógł zażądać uzbrojenia, gdy spełnione są odpowiednie warunki."
        },
        "pending": {
          "title": "Inteligentne uzbrajanie oczekuje",
          "runsAt": "uruchomi się o",
          "cancel": "Anuluj oczekujące uzbrojenie"
        },
        "dialog": {
          "add": "Dodaj wyzwalacz Inteligentnego uzbrajania",
          "edit": "Edytuj wyzwalacz Inteligentnego uzbrajania",
          "subtitle": "Wybierz czujnik, wyzwalacz, akcję uzbrajania, harmonogram i zabezpieczenia. Ta funkcja tylko żąda uzbrojenia."
        },
        "templates": {
          "title": "Szablony startowe",
          "leave_house": {
            "title": "Wyjście z domu",
            "description": "Użyj końcowego wyjścia, bramy lub drzwi zewnętrznych, aby zażądać Uzbrój (poza domem)."
          },
          "bedtime": {
            "title": "Pora snu",
            "description": "Użyj czujnika w korytarzu lub sypialni, aby wieczorem zażądać Uzbrój (noc)."
          },
          "manual_sensor": {
            "title": "Czujnik niestandardowy",
            "description": "Zacznij od prostego żądania uzbrojenia opartego na czujniku."
          },
          "area_protection": {
            "title": "Ochrona obszaru",
            "description": "Użyj czujnika obszaru, aby po opóźnieniu oczekiwania zażądać uzbrojenia w wybranym trybie."
          }
        },
        "sections": {
          "source": "Źródło",
          "trigger": "Wyzwalacz",
          "action": "Żądanie uzbrojenia",
          "schedule": "Harmonogram",
          "conditions": "Zabezpieczenia"
        },
        "fields": {
          "name": "Nazwa wyzwalacza",
          "enabledHelp": "Wyłączone wyzwalacze Inteligentnego uzbrajania pozostają zapisane, ale nie żądają uzbrojenia.",
          "manualEntity": "Ręczny identyfikator encji Home Assistant",
          "durationSeconds": "Czas trwania w sekundach",
          "windowSeconds": "Okno zamknięcia w sekundach",
          "delaySeconds": "Opóźnienie oczekiwania w sekundach",
          "pinPolicy": "Zasady kodu PIN",
          "allowCancel": "Zezwalaj na anulowanie w czasie opóźnienia oczekiwania",
          "allowCancelHelp": "Jeśli czujnik w trakcie opóźnienia wróci do poprzedniego stanu, oczekujące uzbrojenie zostanie anulowane. Nie dotyczy to „Staje się aktywny” i „Otwiera się”, ponieważ przyciski i czujniki ruchu same wracają do spoczynku.",
          "from": "Od",
          "to": "Do",
          "timezone": "Strefa czasowa",
          "blockTriggered": "Blokuj, gdy alarm jest wyzwolony",
          "blockTriggeredHelp": "Zapobiega rozpoczęciu nowego żądania uzbrojenia podczas aktywnego alarmu.",
          "blockPending": "Blokuj, gdy alarm oczekuje",
          "blockPendingHelp": "Zapobiega nakładaniu się żądań Inteligentnego uzbrajania na opóźnienie wejścia lub wyjścia.",
          "blockSos": "Blokuj podczas SOS / Przymus",
          "blockSosHelp": "Incydenty alarmowe uniemożliwiają automatyczne żądania uzbrojenia.",
          "cooldownSeconds": "Przerwa między uruchomieniami w sekundach",
          "disarmBlockSeconds": "Odczekaj po rozbrojeniu (sekundy)",
          "disarmBlockHelp": "Czujnik nie może uzbroić alarmu tak szybko po rozbrojeniu, więc powrót do domu nie uzbroi go ponownie. 0 to wyłącza.",
          "oncePerWindow": "Raz na okno harmonogramu",
          "oncePerWindowHelp": "Zapobiega wielokrotnemu uzbrajaniu przez ten sam wyzwalacz w jednym oknie harmonogramu."
        },
        "sources": {
          "choose": "Wybierz źródło czujnika",
          "managed": "Czujniki zarządzane",
          "rfBridge": "Czujniki RF Bridge",
          "binarySensors": "Czujniki binarne Home Assistant",
          "sensor": "Czujnik zarządzany",
          "rf_bridge_sensor": "Czujnik RF Bridge",
          "ha_binary_sensor": "Czujnik binarny Home Assistant",
          "service": "Źródło usługi"
        },
        "sourceHelp": "Używaj zaufanych czujników, które odzwierciedlają zamierzoną obecność lub wyjście. Źródłami Inteligentnego uzbrajania nie powinny być czujniki, które często zmieniają stan lub wyzwalają się przypadkowo.",
        "triggers": {
          "becomesActive": "Staje się aktywny",
          "becomesInactive": "Staje się nieaktywny",
          "opens": "Otwiera się",
          "closes": "Zamyka się",
          "activeFor": "Aktywny przez",
          "inactiveFor": "Nieaktywny przez",
          "opensThenCloses": "Otwiera się, potem zamyka"
        },
        "triggerHelp": "Wybierz przejście czujnika, które ma żądać uzbrojenia. Wyzwalacze czasowe czekają przed oceną warunków.",
        "pinPolicies": {
          "useAlarmSettings": "Użyj ustawień alarmu",
          "neverRequirePin": "Bez kodu PIN, tylko jeśli zaplecze na to pozwala",
          "requireConfirmation": "Wymagaj potwierdzenia"
        },
        "schedule": {
          "always": "Zawsze aktywny",
          "scheduled": "Według harmonogramu",
          "disabled": "Wyłączony"
        },
        "scheduleHelp": {
          "always": "Ten wyzwalacz może żądać uzbrojenia o dowolnej porze.",
          "scheduled": "Ten wyzwalacz żąda uzbrojenia tylko w wybranym oknie czasowym. Przedziały przechodzące przez noc są obsługiwane.",
          "disabled": "Wyzwalacz jest zapisany, ale nie będzie żądać uzbrojenia, dopóki nie zostanie ponownie włączony."
        },
        "validation": {
          "sourceRequired": "Wybierz czujnik źródłowy lub wpisz encję czujnika binarnego Home Assistant."
        },
        "blockReasons": {
          "none": "Brak powodu blokady",
          "disabled": "Wyłączone",
          "global_disabled": "Inteligentne uzbrajanie wyłączone",
          "validation_failed": "Walidacja nie powiodła się",
          "schedule_disabled": "Harmonogram wyłączony",
          "outside_schedule": "Poza harmonogramem",
          "alarm_state_not_allowed": "Stan alarmu na to nie pozwala",
          "alarm_triggered": "Alarm jest wyzwolony",
          "alarm_pending": "Alarm oczekuje",
          "sos_active": "SOS / Przymus aktywne",
          "pending_exists": "Oczekuje inne żądanie Inteligentnego uzbrajania",
          "cooldown_active": "Przerwa aktywna",
          "already_ran_this_window": "Już uruchomiono w tym oknie harmonogramu",
          "clear_zone_active": "Wymagana strefa w spoczynku jest aktywna",
          "clear_sensor_active": "Wymagany czujnik w spoczynku jest aktywny",
          "required_entity_inactive": "Wymagana encja jest nieaktywna",
          "required_entity_active": "Encja, która musi być nieaktywna, jest aktywna",
          "no_motion_window": "Warunek braku ruchu nie jest spełniony",
          "presence_home": "Warunek obecności mówi, że ktoś jest w domu",
          "presence_away": "Warunek obecności mówi, że wszyscy są poza domem",
          "requires_confirmation": "Wymagane potwierdzenie",
          "pending_expired": "Opóźnienie minęło, gdy Home Assistant był wyłączony",
          "confirmation_not_sent": "Żadnego telefonu nie udało się poprosić o potwierdzenie",
          "dependency_suspended": "Wstrzymano: używany czujnik został wyłączony lub usunięty",
          "no_matching_rule": "Brak pasującej reguły",
          "source_inactive": "Źródło jest nieaktywne",
          "rule_not_found": "Nie znaleziono reguły",
          "disarm_not_supported": "Inteligentne uzbrajanie nie może rozbrajać",
          "invalid_alarm_action": "Nieprawidłowa akcja uzbrajania",
          "source_required": "Wymagane źródło",
          "invalid_schedule": "Nieprawidłowy harmonogram",
          "days_required": "Wybierz co najmniej jeden dzień",
          "allowed": "Dozwolone",
          "feature_disabled": "Inteligentne uzbrajanie wyłączone",
          "rule_disabled": "Reguła wyłączona",
          "schedule_inactive": "Poza harmonogramem",
          "pending_rule_exists": "Oczekuje inne żądanie Inteligentnego uzbrajania",
          "already_fired_this_window": "Już uruchomiono w tym oknie harmonogramu",
          "zone_not_clear": "Wymagana strefa w spoczynku jest aktywna",
          "sensor_not_clear": "Wymagany czujnik w spoczynku jest aktywny",
          "entity_condition_failed": "Warunek encji nie jest spełniony",
          "motion_recently_detected": "Warunek niedawnego ruchu nie jest spełniony",
          "manual_disarm_block": "Zablokowane po ręcznym rozbrojeniu",
          "unknown_source": "Nieznane źródło",
          "trigger_not_matched": "Warunek wyzwalacza nie został spełniony",
          "waiting_for_close": "Oczekiwanie na zdarzenie zamknięcia",
          "location_profile_disabled": "Profil wyjścia telefonu jest wyłączony",
          "location_safety_ack_required": "Wymagane potwierdzenie ostrzeżenia o bezpieczeństwie",
          "location_entity_required": "Wymagana encja obecności",
          "location_invalid_entity": "Nieprawidłowa encja obecności",
          "location_state_unsafe": "Stan obecności jest nieznany lub niedostępny",
          "location_not_home_before_departure": "Encja nie była W domu przed wyjściem",
          "location_not_away": "Encja nie jest poza domem",
          "location_not_everyone_away": "Nie wszyscy wybrani są poza domem",
          "location_stale": "Aktualizacja obecności jest zbyt stara",
          "location_condition_failed": "Aktywny jest warunek zakazujący uzbrajania",
          "location_episode_active": "Epizod wyjścia już oczekuje",
          "location_episode_completed": "Ten epizod wyjścia już się odbył",
          "location_alarm_not_disarmed": "Alarm nie jest rozbrojony",
          "household_home": "Ktoś jest w domu",
          "household_unavailable": "Obecność gospodarstwa domowego jest niedostępna",
          "household_unknown": "Lokalizacja członka gospodarstwa domowego jest nieznana",
          "user_absent": "Osoba jest oznaczona jako Nieobecna"
        }
      },
      "locationAware": {
        "title": "Uzbrajanie po wyjściu telefonu",
        "description": "Opcjonalnie uzbrajaj alarm, gdy wybrane encje obecności Home Assistant opuszczą Dom. Używana jest wyłącznie strefa Dom z Home Assistant.",
        "globalEnabled": "Włącz uzbrajanie po wyjściu telefonu",
        "add": "Dodaj profil uzbrajania telefonu",
        "minutes": "min tolerancji",
        "episode": "Epizod",
        "resetEpisode": "Zresetuj epizod",
        "testWouldArm": "Test zażądałby uzbrojenia",
        "testWouldNotArm": "Test nie uzbroiłby alarmu",
        "testArmAccepted": "Testowe uzbrojenie przyjęte",
        "testArmFailed": "Testowe uzbrojenie nie powiodło się",
        "safetyNote": "Uzbrajanie po wyjściu telefonu jest opcjonalne i ostrożne. Nigdy nie rozbraja, przechowuje lokalizacje GPS tylko wtedy, gdy ta opcja jest włączona, i sprawdza, czy alarm nadal jest rozbrojony, zanim zażąda uzbrojenia.",
        "armOnlyWarning": "Ta funkcja może tylko uzbrajać. Nigdy nie rozbraja alarmu i nigdy nie omija zwykłego toru obsługi alarmu.",
        "policyHelp": "„Konkretna osoba wychodzi” obserwuje jedną wybraną osobę. „Dowolna wybrana osoba wychodzi” obserwuje pierwszą wybraną encję, która opuści Dom. „Wszyscy wybrani są poza domem” czeka, aż wszystkie wybrane encje będą poza domem.",
        "noPresenceEntities": "Nie znaleziono encji person ani device_tracker. Najpierw utwórz w Home Assistant osobę lub urządzenie śledzące.",
        "safetyAckText": "Przejrzyj to uważnie przed włączeniem. Nieznane lub niedostępne stany lokalizacji powodują bezpieczną odmowę, a telefony, które po restarcie są już poza domem, nie uzbroją alarmu, dopóki nie wrócą do Domu i znów go nie opuszczą.",
        "empty": {
          "title": "Nie ma jeszcze profili wyjścia telefonu.",
          "description": "Dodaj profil, aby żądać uzbrojenia po tym, jak wybrany telefon lub osoba opuści Dom."
        },
        "dialog": {
          "add": "Dodaj uzbrajanie po wyjściu telefonu",
          "edit": "Edytuj uzbrajanie po wyjściu telefonu",
          "subtitle": "Użyj encji person lub device_tracker z Home Assistant, aby żądać uzbrojenia po wyjściu. RUBISE nie przechowuje wartości lokalizacji."
        },
        "sections": {
          "departure": "Wyzwalacz wyjścia",
          "armRequest": "Żądanie uzbrojenia",
          "conditions": "Nie uzbrajaj, gdy",
          "notificationRouting": "Kierowanie powiadomień"
        },
        "fields": {
          "name": "Nazwa profilu",
          "enabledHelp": "Wyłączone profile pozostają zapisane, ale nie żądają uzbrojenia.",
          "triggerPolicy": "Zasady wyzwalacza",
          "entities": "Encje obecności",
          "primaryEntity": "Konkretna osoba",
          "graceMinutes": "Minuty okresu tolerancji",
          "recentUpdateHours": "Godziny okna ostatniej aktualizacji",
          "requireRecentUpdate": "Wymagaj niedawnej aktualizacji obecności",
          "requireRecentUpdateHelp": "Blokuje uzbrojenie, jeśli wybrane encje obecności nie aktualizowały się niedawno.",
          "requireConfirmedLocation": "Czekaj na potwierdzoną lokalizację przed uzbrojeniem",
          "requireConfirmedLocationHelp": "Gdy wyłączone, RUBISE uzbraja po zakończeniu odliczania, nawet jeśli ten telefon nie może wysłać świeżej lokalizacji. Zgłoszenie, że jest się w domu, nadal je anuluje.",
          "manualDisarmSuppression": "Wstrzymaj po ręcznym rozbrojeniu",
          "manualDisarmSuppressionHelp": "Po uzbrojeniu przez ten profil nie uzbroi on ponownie, dopóki encja wyjścia nie wróci do domu i nie wyjdzie ponownie.",
          "safetyAcknowledged": "Rozumiem, że może to uzbroić alarm, gdy wybrane telefony opuszczą Dom.",
          "graceRadiusEnabled": "Pokaż diagnostyczny margines mapy",
          "graceRadiusDistance": "Margines wyświetlania na mapie",
          "graceRadiusUnit": "Jednostka",
          "graceRadiusHelp": "Tylko pomoc wizualna. O stanie W domu lub Poza domem nadal decyduje stan Home Assistant; ten margines nigdy nie zezwala na uzbrojenie.",
          "behavior": "Po okresie tolerancji wyjścia",
          "targetArmMode": "Docelowy tryb uzbrojenia",
          "quickArmDevice": "Urządzenie powiadomień szybkiego uzbrojenia",
          "chooseNotificationDevice": "Wybierz urządzenie powiadomień",
          "quickArmDeviceHelp": "Monit o wyjściu jest wysyłany tylko na to skonfigurowane urządzenie powiadomień.",
          "quickArmAuthentication": "Uwierzytelnianie szybkiego uzbrojenia",
          "assignedUser": "Przypisany użytkownik RUBISE",
          "chooseUser": "Wybierz użytkownika",
          "assignedUserHelp": "Wymagane dla szybkiego uzbrojenia bez kodu PIN, aby uprawnienia można było sprawdzić bez zgadywania.",
          "blockedResultRoute": "Powiadom, gdy żądanie uzbrojenia zostanie zablokowane",
          "primaryNotificationTarget": "Główne miejsce docelowe powiadomień",
          "notificationGroups": "Grupy powiadomień"
        },
        "policies": {
          "specificPerson": "Konkretna osoba wychodzi",
          "anySelected": "Dowolna wybrana osoba wychodzi",
          "everyoneSelected": "Wszyscy wybrani są poza domem"
        },
        "conditions": {
          "help": "Te opcjonalne zabezpieczenia są odrębne od wyzwalacza wyjścia. Jeśli warunku nie można ocenić, profil nie uzbraja alarmu.",
          "add": "Dodaj warunek",
          "entity": "Identyfikator encji",
          "operator": "Operator",
          "value": "Wartość",
          "operators": {
            "stateEquals": "Stan jest równy",
            "stateNotEquals": "Stan nie jest równy",
            "stateIn": "Stan jest jednym z",
            "numericAbove": "Stan liczbowy powyżej",
            "numericBelow": "Stan liczbowy poniżej",
            "isUnknown": "Jest nieznany",
            "isUnavailable": "Jest niedostępny"
          }
        },
        "validation": {
          "entityRequired": "Wybierz co najmniej jedną osobę lub tracker urządzenia.",
          "primaryRequired": "Wybierz konkretną osobę do obserwowania.",
          "safetyAckRequired": "Potwierdź informację o bezpieczeństwie, zanim włączysz ten profil.",
          "quickArmDeviceRequired": "Wybierz urządzenie powiadomień, które ma otrzymywać monit szybkiego uzbrojenia.",
          "quickArmUserRequired": "Wybierz użytkownika RUBISE dla szybkiego uzbrojenia bez kodu PIN.",
          "quickArmNoPinAckRequired": "Przed zapisem potwierdź ostrzeżenie o szybkim uzbrojeniu bez kodu PIN.",
          "notificationTargetRequired": "Wybierz co najmniej jedno urządzenie powiadomień lub grupę dla tego profilu wyjścia."
        },
        "setupAndTest": "Konfiguracja i test",
        "setupPrimary": "Skonfiguruj uzbrajanie po wyjściu telefonu",
        "onboardingAction": "Dodaj profil",
        "viewSetupSteps": "Zobacz kroki konfiguracji",
        "status": {
          "noProfiles": "Wyłączone - brak profili",
          "paused": "Wstrzymane",
          "monitoring": "Monitorowane profile: {count}"
        },
        "master": {
          "title": "Automatyzacja wyjścia telefonu",
          "description": "Gdy wyłączone, wszystkie profile wyjścia telefonu są wstrzymane. Ręczne sterowanie alarmem i zapisane ustawienia profili pozostają bez zmian."
        },
        "readiness": {
          "ready": "Gotowe",
          "paused": "Wstrzymane",
          "needs_home_zone": "Wymaga uwagi",
          "needs_presence_entity": "Wymaga uwagi",
          "entity_unavailable": "Wymaga uwagi",
          "presence_stale": "Wymaga uwagi",
          "coordinates_unavailable": "Brak znacznika na mapie",
          "invalid_profile": "Wymaga uwagi",
          "condition_error": "Zablokowane",
          "blocked": "Zablokowane",
          "waiting_for_departure": "Oczekiwanie na wyjście",
          "grace_active": "Okres tolerancji",
          "already_armed": "Pominięto",
          "suppressed": "Odfiltrowano",
          "needs_notification_target": "Wymaga miejsca docelowego powiadomień"
        },
        "readinessDescriptions": {
          "ready": "Profil ma informacje potrzebne do bezpiecznego epizodu wyjścia.",
          "feature_disabled": "Automatyzacja wyjścia telefonu lub Inteligentne uzbrajanie jest wstrzymane.",
          "location_profile_disabled": "Ten profil jest zapisany, ale wyłączony.",
          "needs_home_zone": "Lokalizacja lub promień strefy Dom w Home Assistant jest niedostępny.",
          "needs_presence_entity": "Wybierz prawidłową encję person lub device_tracker.",
          "entity_unavailable": "Wybrana encja obecności jest nieznana lub niedostępna.",
          "presence_stale": "Wybrany telefon lub osoba nie przekazała niedawno aktualizacji.",
          "coordinates_unavailable": "Ten tracker udostępnia tylko stan strefy. Uzbrajanie po wyjściu może nadal działać, ale znacznika nie można pokazać.",
          "invalid_profile": "Profil ma brakujące lub nieprawidłowe ustawienia.",
          "condition_error": "Nie udało się ocenić warunku Nie uzbrajaj.",
          "location_condition_failed": "Warunek Nie uzbrajaj jest aktywny.",
          "already_armed": "Alarm nie jest rozbrojony, więc nie zostanie wysłane automatyczne żądanie uzbrojenia.",
          "waiting_for_departure": "Profil czeka na prawdziwe przejście ze stanu W domu do Poza domem.",
          "already_away_no_episode": "Wybrana encja jest już poza domem. Wróć do domu, a potem wyjdź ponownie, aby rozpocząć nowy epizod wyjścia.",
          "grace_active": "Wykryto wyjście i trwa okres tolerancji.",
          "suppressed": "Ochrona przed ręcznym rozbrojeniem wstrzymuje kolejne automatyczne żądanie uzbrojenia dla tego wyjścia.",
          "allowed": "Bieżące kontrole zakończyły się powodzeniem.",
          "location_not_away": "Wybrana encja nie jest poza Domem.",
          "location_not_everyone_away": "Nie wszyscy wybrani są jeszcze poza domem.",
          "location_stale": "Dane obecności są zbyt stare.",
          "location_alarm_not_disarmed": "Alarm nie jest rozbrojony.",
          "paused_alarm_not_disarmed": "Odświeżanie lokalizacji jest wstrzymane, bo alarm nie jest rozbrojony. Kontrole wznowią się po rozbrojeniu alarmu.",
          "location_grace_radius_unavailable": "Podgląd marginesu mapy wymaga współrzędnych na żywo dla wybranego trackera.",
          "location_within_grace_radius": "Wybrany tracker jest wizualnie wewnątrz strefy Dom plus diagnostyczny margines mapy.",
          "quick_arm_device_required": "Wybierz urządzenie powiadomień, które ma otrzymywać monit szybkiego uzbrojenia.",
          "quick_arm_user_required": "Wybierz użytkownika RUBISE upoważnionego przez ten profil szybkiego uzbrojenia bez kodu PIN.",
          "quick_arm_no_pin_ack_required": "Przed włączeniem tego profilu potwierdź ostrzeżenie o szybkim uzbrojeniu bez kodu PIN.",
          "quick_arm_prompt_failed": "RUBISE nie mógł wysłać monitu szybkiego uzbrojenia.",
          "monitor_only": "Ten profil zapisuje wynik wyjścia, ale nie uzbraja ani nie wysyła monitu o akcji.",
          "stale_departure_episode": "Ta akcja szybkiego uzbrojenia nie pasuje już do bieżącego epizodu wyjścia.",
          "notification_target_required": "Przed włączeniem tego profilu wybierz co najmniej jedno urządzenie powiadomień lub grupę.",
          "notification_target_unavailable": "Skonfigurowane miejsce docelowe powiadomień o wyjściu nie ma włączonych urządzeń.",
          "diagnostic_map_margin_only": "Margines wyświetlania ma charakter wyłącznie wizualny. Stan W domu/Poza domem w Home Assistant pozostaje rozstrzygający.",
          "stale_home_verification_disabled": "Weryfikacja nieaktualnego stanu W domu jest wyłączona dla tego profilu.",
          "fresh_home": "Wybrany telefon lub osoba jest w domu, a jej aktualizacja jest nadal świeża.",
          "stale_home": "Wybrany telefon lub osoba nadal jest w domu, ale nie aktualizowała się niedawno.",
          "no_companion_refresh_target": "Dla tego profilu nie skonfigurowano zgodnego urządzenia powiadomień aplikacji Companion.",
          "multiple_companion_refresh_targets": "Znaleziono więcej niż jedno zgodne miejsce docelowe aplikacji Companion. Wybierz jedno miejsce docelowe powiadomień.",
          "stale_home_no_refresh_target": "Aktualizacja stanu W domu jest nieaktualna, ale RUBISE nie ma zgodnego urządzenia aplikacji Companion, które mógłby poprosić o świeżą aktualizację.",
          "location_refresh_pending": "Żądanie odświeżenia lokalizacji już czeka na odpowiedź.",
          "location_refresh_cooldown": "Niedawno już zażądano odświeżenia lokalizacji. RUBISE czeka przed ponownym zapytaniem.",
          "location_refresh_no_timely_response": "Home Assistant przyjął polecenie odświeżenia, ale w oknie szybkiej odpowiedzi nie zaobserwowano aktualizacji trackera.",
          "location_refresh_command_received_no_tracker_yet": "Telefon prawdopodobnie otrzymał polecenie odświeżenia, ale Home Assistant nie otrzymał jeszcze świeżej aktualizacji trackera.",
          "location_refresh_phone_ack_no_tracker_update": "Telefon prawdopodobnie otrzymał polecenie odświeżenia, ale Home Assistant nie otrzymał świeżej aktualizacji trackera przed upływem okna późnej odpowiedzi.",
          "location_refresh_no_phone_ack": "RUBISE nie mógł potwierdzić, że telefon otrzymał polecenie odświeżenia lokalizacji, i nie zaobserwowano świeżej aktualizacji trackera.",
          "location_refresh_no_response": "Przed upływem okna późnej odpowiedzi nie zaobserwowano świeżej aktualizacji lokalizacji w Home Assistant.",
          "location_refresh_no_response_final": "Przed upływem okna późnej odpowiedzi nie zaobserwowano aktualizacji trackera.",
          "location_refresh_request_failed": "Home Assistant odrzucił żądanie odświeżenia lokalizacji aplikacji Companion.",
          "tracker_updated_after_refresh": "Home Assistant zaktualizował ten tracker po żądaniu odświeżenia.",
          "tracker_updated_still_home": "Tracker zaktualizował się po żądaniu odświeżenia i nadal jest w domu.",
          "tracker_updated_away": "Tracker zaktualizował się po żądaniu odświeżenia i jest poza domem. Do uzbrojenia nadal wymagana jest zwykła zmiana stanu z W domu na Poza domem.",
          "tracker_updated_unavailable": "Tracker zaktualizował się po żądaniu odświeżenia, ale jest nieznany lub niedostępny.",
          "home_update_not_stale": "Wybrana aktualizacja stanu W domu nie jest dość stara, aby zażądać weryfikacji nieaktualnego stanu W domu.",
          "not_home": "Wybrany telefon lub osoba nie jest obecnie w domu.",
          "companion_location_refresh_unavailable": "Adapter odświeżania lokalizacji aplikacji Companion jest niedostępny.",
          "last_update_trigger_push_notification": "Aplikacja Companion zgłosiła wyzwalacz aktualizacji lokalizacji przez powiadomienie push.",
          "last_update_trigger_observed": "Czujnik ostatniego wyzwalacza aktualizacji aplikacji Companion zmienił się po żądaniu odświeżenia.",
          "user_absent": "Wstrzymane, gdy ta osoba jest oznaczona jako Nieobecna. Wznawia się samo po zakończeniu nieobecności."
        },
        "map": {
          "title": "Podgląd strefy Dom",
          "currentHomeZone": "Bieżąca strefa Dom",
          "radius": "Promień: {radius} m",
          "homeZoneNeedsAttention": "Strefa Dom wymaga uwagi. RUBISE nie może bezpiecznie używać uzbrajania po wyjściu telefonu, dopóki Home Assistant nie ma prawidłowej lokalizacji i promienia Domu.",
          "liveLocationNote": "Lokalizacje na żywo są pokazywane tylko w tym podglądzie konfiguracji i nie są przechowywane przez RUBISE.",
          "coordinatesUnavailable": "Współrzędne niedostępne. Ten tracker obecnie podaje tylko stan strefy.",
          "coordinatesUnavailableShort": "Brak znacznika na mapie: ten tracker podaje tylko stan strefy.",
          "lastUpdated": "Ostatnia aktualizacja",
          "updatedSeconds": "Zaktualizowano {seconds} s temu",
          "accuracy": "Dokładność +/- {meters} m",
          "diagnosticOnly": "Mapa służy wyłącznie diagnostyce; stan encji Home Assistant pozostaje rozstrzygający dla automatyzacji.",
          "markerAvailable": "Podgląd mapy dostępny",
          "noSelectedTrackers": "Nie wybrano jeszcze trackerów."
        },
        "test": {
          "safeReadiness": "Uruchom bezpieczny test gotowości",
          "simulateDeparture": "Symuluj wyjście",
          "noAlarmActionPerformed": "Nie wykonano żadnej akcji alarmu.",
          "wouldRequest": "Test zażądałby uzbrojenia",
          "wouldNotRequest": "Test nie uzbroiłby alarmu",
          "simulationComplete": "Symulacja zakończona",
          "simulationWouldArm": "RUBISE zażądałby: {action}"
        },
        "setup": {
          "title": "Skonfiguruj uzbrajanie po wyjściu telefonu",
          "subtitle": "RUBISE korzysta ze strefy Dom i encji obecności Home Assistant. Nie używa zewnętrznego dostawcy map i nigdy nie rozbraja automatycznie.",
          "homeBoundary": "1. Granica Twojego Domu",
          "homeBoundaryIntro": "RUBISE nie tworzy własnej granicy na mapie. Używa środka i promienia strefy Dom z Home Assistant, a potem obserwuje skonfigurowaną osobę lub telefon pod kątem zmiany z W domu na Poza domem.",
          "openZoneSettings": "Otwórz ustawienia stref Home Assistant",
          "zoneSteps": {
            "openSettings": "Otwórz Ustawienia Home Assistant.",
            "openZones": "Otwórz Obszary, etykiety i strefy.",
            "selectHome": "Wybierz strefę Dom.",
            "adjust": "W razie potrzeby edytuj położenie na mapie, współrzędne GPS lub promień.",
            "save": "Zapisz, a potem wróć do RUBISE i odśwież tę listę kontrolną."
          },
          "phoneTracking": "2. Skonfiguruj śledzenie lokalizacji telefonu",
          "phoneTrackingIntro": "Aby wykrywanie wyjścia było niezawodne, Home Assistant musi otrzymywać z telefonu aktualizacje lokalizacji w tle.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Zainstaluj aplikację Home Assistant Companion i zaloguj się.",
          "iphoneAlways": "W Ustawieniach iOS zezwól na dostęp do lokalizacji: Zawsze.",
          "iphonePrecise": "Pozostaw włączoną dokładną lokalizację.",
          "androidTitle": "Android",
          "androidInstall": "Zainstaluj aplikację Home Assistant Companion i zaloguj się.",
          "androidAlways": "Zezwól na lokalizację przez cały czas i pozostaw włączone usługi lokalizacji.",
          "androidBackground": "Włącz w aplikacji Companion Lokalizację w tle i Śledzenie oparte na strefach.",
          "confirmTracker": "Potwierdź, że telefon pojawia się w Home Assistant.",
          "mapPrivacy": "Uzbrajanie po wyjściu może korzystać ze stanu strefy W domu/Poza domem. Dokładne współrzędne są potrzebne tylko do znacznika na mapie konfiguracji na żywo.",
          "personSetup": "3. Utwórz lub sprawdź Osobę w Home Assistant",
          "personIntro": "Osobę w Home Assistant zaleca się, gdy jeden domownik ma więcej niż jeden tracker. Dla bezpośredniego zachowania wyjścia telefonu możesz też wybrać konkretny device_tracker.",
          "openPeopleSettings": "Otwórz ustawienia Osób w Home Assistant",
          "personCaution": "Uwaga: jeśli Osoba obejmuje nieruchomy tracker, taki jak obecność przez Wi-Fi lub router, Home Assistant może utrzymywać tę Osobę w domu dłużej niż tracker GPS telefonu.",
          "createProfile": "4. Wybierz, kiedy RUBISE ma żądać uzbrojenia",
          "createProfileIntro": "Wybierz styl wyzwalacza pasujący do rutyny Twojego gospodarstwa domowego.",
          "specificExample": "Wybrana osoba opuszcza Dom, okres tolerancji się kończy, a potem RUBISE żąda Uzbrój (poza domem). Pozostali domownicy tego nie blokują, chyba że dodasz ich jako warunki Nie uzbrajaj.",
          "anyExample": "Pierwsza wybrana osoba lub telefon, który opuści Dom, może uruchomić profil.",
          "everyoneExample": "RUBISE czeka, aż wszyscy wybrani będą poza domem, zanim rozpocznie okres tolerancji.",
          "anyWarning": "Każda wybrana osoba może uzbroić alarm, gdy ktoś inny nadal jest w domu. Używaj ostrożnie.",
          "safetyBehavior": "5. Co dzieje się po wyjściu telefonu",
          "lifecycle": "Telefon jest w domu -> telefon opuszcza strefę Dom Home Assistant -> zaczyna się okres tolerancji -> RUBISE sprawdza warunki bezpieczeństwa -> RUBISE raz żąda zwykłego uzbrojenia.",
          "graceExplanation": "Okres tolerancji: czeka przed uzbrojeniem, aby krótkie wyjście poza strefę lub szybki powrót do domu nie uzbroiły alarmu. Opcjonalna weryfikacja nieaktualnego stanu W domu może poprosić zgodny telefon z aplikacją Companion o jedną świeżą aktualizację, ale uzbrajanie może rozpocząć tylko prawdziwa zmiana stanu z W domu na Poza domem.",
          "alreadyArmedProtection": "Ochrona przed już uzbrojonym alarmem: RUBISE żąda automatycznego uzbrojenia tylko wtedy, gdy alarm jest Rozbrojony.",
          "manualDisarmProtection": "Ochrona po ręcznym rozbrojeniu: po automatycznym uzbrojeniu po wyjściu ręczne rozbrojenie zapobiega kolejnej próbie, dopóki osoba nie wróci do domu i nie wyjdzie ponownie.",
          "safeTest": "6. Przetestuj przed włączeniem prawdziwego uzbrajania",
          "realWorldTest": "Kontrolowany test w prawdziwych warunkach",
          "realSteps": {
            "enableAfterSafe": "Włącz tę funkcję dopiero po pomyślnych bezpiecznych testach.",
            "shortGrace": "Ustaw krótki tymczasowy okres tolerancji, np. 1 minutę.",
            "disarmed": "Upewnij się, że alarm jest rozbrojony i że możesz go normalnie rozbroić.",
            "leave": "Opuść strefę Dom z wybranym telefonem.",
            "confirm": "Poczekaj poza strefą Dom, aż okres tolerancji się skończy, i potwierdź, że RUBISE żąda wybranego trybu uzbrojenia.",
            "disarm": "Wróć lub użyj upoważnionego ręcznego poświadczenia, aby rozbroić.",
            "noSecondArm": "Potwierdź, że nie pojawia się drugie automatyczne żądanie uzbrojenia, gdy telefon pozostaje poza domem."
          },
          "realCaution": "Nie przeprowadzaj prawdziwego testu wyjścia, gdy ktoś może zostać zaskoczony uzbrojeniem alarmu.",
          "troubleshooting": "7. Częste problemy",
          "reliabilityRefresh": "Opcjonalna weryfikacja nieaktualnego stanu W domu może poprosić zgodny telefon z aplikacją Companion o jedną świeżą aktualizację, gdy wygląda na zablokowany w domu. Odpowiedź na odświeżenie nigdy sama nie uzbraja alarmu.",
          "androidPrecise": "Pozostaw włączoną dokładną lokalizację.",
          "androidSingleAccurate": "Włącz czujnik Single Accurate Location i unikaj zbyt rygorystycznego wymogu dokładności.",
          "androidNotifications": "Zezwól na powiadomienia, aby ciche polecenie odświeżenia lokalizacji mogło dotrzeć do aplikacji.",
          "androidBattery": "Wyłącz optymalizację baterii dla aplikacji Home Assistant lub ustaw ją na bez ograniczeń.",
          "androidBackgroundData": "Zezwól aplikacji Home Assistant na dane mobilne w tle.",
          "androidChecklist": "Lista kontrolna Androida",
          "iosChecklist": "Lista kontrolna iPhone / iPad",
          "iosBackgroundRefresh": "Pozostaw włączone odświeżanie aplikacji w tle, gdy jest dostępne.",
          "iosNotifications": "Zezwól na powiadomienia z aplikacji Home Assistant.",
          "remoteAccess": "Potwierdź, że zdalny dostęp do Home Assistant działa poza Wi-Fi.",
          "remoteAccessWarning": "Jeśli aktualizacje działają przez Wi-Fi, ale nie poza nim, sprawdź zewnętrzny adres URL aplikacji Companion, Home Assistant Cloud lub dostęp zdalny, uprawnienie do danych mobilnych oraz łączność TLS/SSL.",
          "refreshTroubleshooting": "Dlaczego odświeżenie może nie działać",
          "refreshTroubleshootingIntro": "RUBISE może poprosić aplikację Companion o aktualizację lokalizacji. Telefon, system operacyjny, sieć i uprawnienia aplikacji mogą nadal odmówić, opóźnić lub pominąć aktualizację. RUBISE działa dopiero po tym, jak Home Assistant otrzyma świeży stan trackera.",
          "refreshTarget": "Cel polecenia odświeżenia",
          "refreshTargetUnavailable": "Dla tego profilu nie ustalono obecnie zgodnego miejsca docelowego notify aplikacji Companion.",
          "refreshWatchedEntities": "Obserwowana odpowiedź trackera",
          "refreshWatchedUnavailable": "Nie ustalono jeszcze trackera zdolnego do odświeżenia.",
          "directServiceIntro": "Aby sprawdzić, czy sama aplikacja Home Assistant Companion odpowiada, uruchom to w Home Assistant: Narzędzia deweloperskie -> Akcje:",
          "directServiceAfter": "Po uruchomieniu sprawdź, czy tracker urządzenia się aktualizuje, czy ostatni wyzwalacz aktualizacji Companion zmienia się na Push Notification oraz czy telefon może połączyć się z Home Assistant poza Wi-Fi.",
          "directServiceNeedsProfile": "Utwórz lub wybierz profil, aby wygenerować dokładne wywołanie usługi Home Assistant dla jego mobilnego miejsca docelowego."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon nigdy nie opuszcza Domu",
            "body": "Sprawdź uprawnienie do lokalizacji w tle, śledzenie lokalizacji w aplikacji Companion, Śledzenie oparte na strefach w Androidzie, lokalizację Zawsze i dokładną lokalizację w iPhonie, wybraną encję oraz to, czy Home Assistant otrzymuje aktualizacje, gdy telefon jest poza domem."
          },
          "markerMissing": {
            "title": "Znacznik telefonu nie pojawia się na mapie",
            "body": "Tracker może wysyłać tylko nazwy stref zamiast dokładnych współrzędnych. Uzbrajanie po wyjściu nadal może korzystać ze stanu W domu/Poza domem."
          },
          "personStaysHome": {
            "title": "Osoba pozostaje w domu po wyjściu telefonu",
            "body": "Osoba może używać nieruchomego trackera, takiego jak Wi-Fi, Bluetooth lub obecność przez router. Wybierz bezpośrednio device_tracker telefonu, aby uzyskać zachowanie wyjścia specyficzne dla telefonu."
          },
          "needsAttention": {
            "title": "Profil pokazuje Wymaga uwagi",
            "body": "Otwórz szczegóły stanu profilu. RUBISE powinien pokazać dokładny problem, taki jak brak encji, encja niedostępna, nieaktualna aktualizacja, brak strefy Dom, nieprawidłowy warunek lub stan alarmu niekwalifikujący się do uzbrojenia."
          },
          "didNotArm": {
            "title": "Nie uzbroił",
            "body": "Sprawdź, czy po uruchomieniu RUBISE nastąpiło prawdziwe przejście z W domu na Poza domem, okres tolerancji się zakończył, alarm był Rozbrojony, żaden warunek Nie uzbrajaj nie pasował, dane lokalizacji były świeże, a wybrany tryb przeszedł zwykłe kontrole uzbrojenia."
          }
        },
        "liveMap": {
          "action": "Test lokalizacji na żywo",
          "actionShort": "Test na żywo",
          "openForProfile": "Otwórz test lokalizacji na żywo dla tego profilu",
          "title": "Test strefy Dom na żywo",
          "description": "Sprawdź strefę Dom z Home Assistant i lokalizacje urządzeń na żywo używane przez uzbrajanie po wyjściu telefonu.",
          "safetyNote": "To wyłącznie widok diagnostyczny na żywo. Nigdy nie zmienia stanu alarmu, a RUBISE nie przechowuje historii lokalizacji.",
          "trackedOnly": "Tylko śledzone urządzenia",
          "allLocationDevices": "Wszystkie urządzenia HA z lokalizacją",
          "deviceScope": "Zakres urządzeń lokalizacyjnych",
          "homeZone": "Strefa Dom",
          "devices": "Urządzenia i stan śledzenia",
          "available": "Dostępne",
          "unavailable": "Niedostępne",
          "needsAttention": "Wymaga uwagi",
          "radius": "Promień",
          "sourceHomeAssistant": "Źródło: Home Assistant",
          "centerConfigured": "Środek skonfigurowany",
          "coordinatesHidden": "Współrzędne są ukryte w diagnostyce RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant nie podał użytecznej lokalizacji i promienia strefy Dom.",
          "liveDiagnosticOnly": "Tylko diagnostyka na żywo",
          "diagnosticOnly": "Tylko diagnostyka wizualna. Stan encji Home Assistant pozostaje rozstrzygający dla uzbrajania po wyjściu.",
          "coordinatesAvailable": "Współrzędne dostępne",
          "coordinatesUnavailable": "Współrzędne niedostępne",
          "mapPreviewLimited": "Podgląd mapy ograniczony",
          "nativeRendererUnavailable": "Natywny moduł mapy niedostępny",
          "fallbackDiagram": "Diagram położenia strefy Dom",
          "retryRenderer": "Ponów moduł mapy",
          "copySafeDiagnostics": "Skopiuj bezpieczną diagnostykę",
          "copied": "Skopiowano",
          "refreshState": "Odśwież stan na żywo",
          "profileSelector": "Profil testowy",
          "allProfiles": "Wszystkie profile",
          "trackedByRubise": "Śledzone przez RUBISE",
          "trackedByProfile": "Śledzone przez: {profile}",
          "diagnosticsOnly": "Tylko diagnostyka",
          "lastUpdated": "Ostatnia aktualizacja",
          "updatedSeconds": "Zaktualizowano {seconds} s temu",
          "updatedMinutes": "Zaktualizowano {minutes} min temu",
          "updatedHours": "Zaktualizowano {hours} godz. temu",
          "updatedDays": "Zaktualizowano {days} dni temu",
          "unknownAge": "Czas ostatniej aktualizacji nieznany",
          "accuracy": "Dokładność +/- {meters} m",
          "notStored": "Lokalizacje na żywo są pokazywane tylko w tym podglądzie konfiguracji i nie są przechowywane przez RUBISE.",
          "noProfiles": "Nie skonfigurowano jeszcze włączonych profili wyjścia telefonu.",
          "noEntities": "Dla tego wyboru nie widać encji z lokalizacją.",
          "noMarkerExplanation": "Uzbrajanie po wyjściu nadal może korzystać ze stanu W domu/Poza domem, ale znacznik na żywo nie jest dostępny.",
          "visualOnly": "Diagram diagnostyczny",
          "insideVisual": "Wizualnie wewnątrz strefy Dom",
          "outsideVisual": "Wizualnie poza strefą Dom",
          "mapUnavailable": "Podgląd mapy niedostępny. Uzbrajanie po wyjściu telefonu pozostaje niezmienione.",
          "diagnosticListAvailable": "Diagnostyczna lista na żywo nadal jest dostępna, a żadna akcja alarmu nie zostanie wykonana.",
          "readinessResult": "Wynik gotowości",
          "simulationResult": "Symulacja wyjścia",
          "unnamedProfile": "Profil bez nazwy",
          "stale": "Nieaktualne",
          "states": {
            "home": "W domu",
            "not_home": "Poza domem",
            "away": "Poza domem",
            "unknown": "Nieznane",
            "unavailable": "Niedostępne",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Migawka historyczna",
          "historicalDiagnosticSnapshot": "Historyczna migawka diagnostyczna. Stan na żywo w Home Assistant pozostaje rozstrzygający.",
          "takeoverPending": "Ponowne połączenie innego użytkownika Home Assistant zostało zweryfikowane przez to urządzenie {{time}}. Nie przeniesiono żadnych uprawnień. Przejrzyj konto i unieważnij tę rejestrację, jeśli zmiana nie jest oczekiwana.",
          "orphanedTransport": "Nie udało się automatycznie usunąć zastąpionego transportu aplikacji mobilnej Home Assistant. Nie ma on żadnych uprawnień RUBISE; usuń stary wpis urządzenia Home Assistant podczas konserwacji.",
          "denyRoleRequest": "Odrzuć żądanie roli",
          "roleRequestPending": "Żądana rola: {{role}}. Elementy sterowania alarmem są wstrzymane do czasu rozpatrzenia tego żądania w konfiguracji urządzenia.",
          "denyRoleConfirm": "Odrzucić żądanie roli {{role}}? Obecnie zatwierdzona rola i rejestracja urządzenia zostaną zachowane."
        },
        "graceRadiusSummary": "+ {distance} {unit} marginesu na mapie",
        "units": {
          "meters": "Metry",
          "feet": "Stopy",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Uzbrajaj automatycznie",
          "quickArmPrompt": "Wyślij powiadomienie szybkiego uzbrojenia",
          "monitorOnly": "Tylko monitorowanie",
          "help": "Wybierz, co się dzieje po zakończeniu okresu tolerancji wyjścia i pozytywnym przejściu wszystkich kontroli bezpieczeństwa."
        },
        "noNotificationDestination": "Nie skonfigurowano jeszcze urządzeń powiadomień.",
        "quickArm": {
          "title": "Powiadomienie szybkiego uzbrojenia",
          "description": "Wyślij wychodzącej osobie przycisk w powiadomieniu zamiast uzbrajać automatycznie.",
          "requirePin": "Wymagaj kodu PIN",
          "noPin": "Nie wymagaj kodu PIN",
          "noPinWarning": "Szybkie uzbrojenie bez kodu PIN pozwala temu urządzeniu zażądać wybranego trybu uzbrojenia bez wpisywania kodu PIN. Używaj tylko na zaufanym urządzeniu osobistym.",
          "noPinAck": "Rozumiem, że to zaufane urządzenie może zażądać tego trybu uzbrojenia bez kodu PIN w trakcie bieżącego epizodu wyjścia."
        },
        "confirmation": {
          "title": "Potwierdzenie uzbrojenia",
          "description": "Wybierz, kto otrzymuje wynik po tym, jak żądanie uzbrojenia po wyjściu się powiedzie lub zostanie zablokowane.",
          "phoneArmingDevices": "Wszystkie telefony z uzbrajaniem z telefonu",
          "initiatorOnly": "Tylko urządzenie, które wyszło lub zainicjowało",
          "initiatorPlusSelected": "Urządzenie, które wyszło lub zainicjowało, oraz wybrani odbiorcy",
          "selectedRecipients": "Tylko wybrani odbiorcy",
          "allEnabledDevices": "Wszystkie włączone urządzenia powiadomień"
        },
        "blockedRoute": {
          "off": "Wyłączone",
          "initiatorOnly": "Tylko urządzenie, które wyszło lub zainicjowało",
          "fallback": "Wybrani odbiorcy zapasowi"
        },
        "notificationRouting": {
          "title": "Kierowanie powiadomień",
          "description": "Wybierz, dokąd RUBISE wysyła monity szybkiego uzbrojenia i wyniki uzbrojenia po wyjściu dla tego profilu.",
          "required": "Ten profil potrzebuje miejsca docelowego powiadomień, zanim będzie można go włączyć.",
          "help": "Profile Automatycznego uzbrojenia i Szybkiego uzbrojenia zawsze powiadamiają urządzenie, którego dotyczy wyjście, lub wybraną trasę. Profile tylko do monitorowania mogą pozostać ciche.",
          "enabledDevices": "włączone urządzenia"
        },
        "reliability": {
          "title": "Niezawodność lokalizacji",
          "description": "Opcjonalne kontrole dla telefonów, które wyglądają na zablokowane w domu, bo Home Assistant nie otrzymał niedawnej aktualizacji. Te kontrole nigdy same nie uzbrajają.",
          "summary": "kontrola nieaktualności: {minutes} min",
          "staleHomeVerification": "Weryfikuj nieaktualne aktualizacje stanu W domu",
          "staleHomeHelp": "Gdy wybrany telefon nadal jest w domu, ale nie aktualizował się niedawno, RUBISE może poprosić jedno zgodne urządzenie z aplikacją Companion o świeżą aktualizację lokalizacji.",
          "maxHomeAgeMinutes": "Maksymalny wiek aktualizacji stanu W domu (minuty)",
          "minRefreshIntervalMinutes": "Minimalny odstęp odświeżeń (minuty)",
          "responseWindowSeconds": "Okno odpowiedzi (sekundy)",
          "lateWindowMinutes": "Okno późnej odpowiedzi (minuty)",
          "wifiHint": "Użyj rozłączenia z Wi-Fi jako wskazówki do odświeżenia",
          "wifiHintHelp": "Tylko opcjonalna wskazówka. Zmiana stanu Wi-Fi może zażądać świeżej aktualizacji telefonu, ale nigdy nie jest uznawana za wyjście.",
          "wifiStatusEntity": "Encja stanu Wi-Fi",
          "wifiHintNotice": "Użyj czujnika binarnego lub pomocnika odzwierciedlającego stan połączenia Wi-Fi. To nigdy nie jest wyzwalacz uzbrojenia.",
          "notifyOnStale": "Powiadom, gdy aktualizacja stanu W domu stanie się nieaktualna",
          "notifyOnRefreshFailure": "Powiadom, gdy żądanie odświeżenia się nie powiedzie",
          "notifyOnRecovery": "Powiadom, gdy nieaktualny tracker odzyska aktualność",
          "requestLocationUpdate": "Zażądaj aktualizacji lokalizacji telefonu",
          "testAction": "Testuj niezawodność",
          "testResult": "Test niezawodności",
          "refreshResult": "Żądanie odświeżenia lokalizacji",
          "refreshRequested": "Zażądano aktualizacji lokalizacji Companion. Oczekiwanie do {seconds} s na szybką aktualizację trackera; późne odpowiedzi są nadal dopasowywane później.",
          "diagnosticOnly": "Wynik odświeżenia służy wyłącznie diagnostyce. Uzbrojenie nadal wymaga zwykłej zmiany stanu z W domu na Poza domem.",
          "fullTestAction": "Uruchom pełny test odświeżenia lokalizacji Companion",
          "fullTestRunning": "Trwa pełny test odświeżenia. Oczekiwanie na szybką odpowiedź trackera może potrwać do {seconds} s.",
          "target": "Cel: {target}",
          "commandLabel": "Polecenie: {command}",
          "stagePreflight": "Kontrola wstępna",
          "stageNotify": "Wywołanie usługi notify",
          "stageReceipt": "Potwierdzenie z Companion",
          "stageUpdateTrigger": "Ostatni wyzwalacz aktualizacji",
          "stageTracker": "Aktualizacja trackera",
          "stageResult": "Wynik",
          "stagePassed": "Zaliczono",
          "notifyAccepted": "Przyjęte przez Home Assistant przez {service}.",
          "receiptRequested": "Zażądano potwierdzenia odbioru. Historia powiadomień pokaże, czy zdarzenie potwierdzenia z Companion pasowało do tego polecenia.",
          "receiptNotRequested": "Dla tego miejsca docelowego nie zażądano potwierdzenia odbioru.",
          "triggerEntitiesWatched": "Obserwowane możliwe czujniki ostatniego wyzwalacza aktualizacji: {count}.",
          "triggerUnavailable": "Żaden czujnik ostatniego wyzwalacza aktualizacji Companion nie jest bezpiecznie powiązany z tym profilem.",
          "trackerTimely": "Tracker zaktualizował się w oknie szybkiej odpowiedzi po {seconds} s.",
          "trackerLate": "Tracker zaktualizował się z opóźnieniem po {seconds} s.",
          "noTimelyResponse": "W ciągu {seconds} s nie zaobserwowano aktualizacji trackera. Późne odpowiedzi nadal są obserwowane.",
          "noResponse": "Przed upływem okna późnej odpowiedzi ({minutes} min) nie zaobserwowano aktualizacji trackera.",
          "waitingForTracker": "Oczekiwanie do {seconds} s na szybką aktualizację trackera.",
          "watchedTrackers": "Obserwowane encje odpowiedzi trackera: {entities}"
        },
        "history": {
          "title": "Historia aktywności wyjścia telefonu",
          "description": "Ostatnie decyzje uzbrajania po wyjściu telefonu, aktualizacje trackerów, żądania odświeżenia, okresy tolerancji i wyniki uzbrajania. Ten dziennik służy wyłącznie diagnostyce i nigdy nie steruje uzbrajaniem.",
          "unavailable": "Historia aktywności wyjścia telefonu jest tymczasowo niedostępna.",
          "capacityWarning": "Starsze zapisy aktywności wyjścia telefonu zostały wyczyszczone, bo osiągnięto limit bezpieczeństwa.",
          "retention": "Przechowywanie",
          "retentionHelp": "Zapisy są automatycznie czyszczone po wybranym okresie przechowywania.",
          "days": "Dni: {count}",
          "coordinatePolicy": "Migawki współrzędnych",
          "coordinatePolicyHelp": "Domyślnie brak. Migawki przybliżone i dokładne są opcjonalnymi danymi do diagnostyki i nigdy nie są pokazywane w zbiorczej historii, powiadomieniach ani logach.",
          "detailedUpdates": "Zapisuj szczegółowe aktualizacje trackerów",
          "detailedUpdatesHelp": "Gdy włączone, istotne obserwacje aktualizacji trackerów są zachowywane obok podsumowania aktywności.",
          "coordinateScope": "Zakres zapisu współrzędnych",
          "profileSection": "Historia aktywności",
          "profileSectionHelp": "Wybierz, czy ten profil zapisuje dodatkowe aktualizacje trackerów albo zastępuje globalne zasady migawek współrzędnych.",
          "profileDetailedUpdates": "Zapisuj szczegółowe aktualizacje dla tego profilu",
          "profileDetailedUpdatesHelp": "Użyj tego przy diagnozowaniu jednego telefonu lub osoby bez włączania szczegółowego zapisu dla każdego profilu.",
          "profileCoordinatePolicy": "Zasady migawek współrzędnych profilu",
          "profileCoordinatePolicyHelp": "„Użyj ustawienia globalnego” korzysta z ogólnosystemowego ustawienia Historii aktywności wyjścia telefonu.",
          "clearConfirm": "Wyczyścić Historię aktywności wyjścia telefonu? Historia alarmu, historia powiadomień i ustawienia profili pozostają bez zmian.",
          "retry": "Ponów",
          "downloadSnapshot": "Pobierz migawkę historii",
          "downloadSnapshotFailed": "Nie udało się pobrać migawki Historii aktywności wyjścia telefonu.",
          "downloadSnapshotPrivacy": "Ta migawka diagnostyczna zawiera tylko bezpieczny widok zbiorczej historii. Nie zawiera dokładnych współrzędnych, kodów PIN, tagów, poświadczeń, tokenów powiadomień ani surowych danych trackera.",
          "clear": "Wyczyść historię aktywności",
          "loadMore": "Wczytaj więcej",
          "noRecords": "Żaden zapis aktywności wyjścia telefonu nie pasuje do tego widoku.",
          "unknownProfile": "Nieznany profil",
          "noReason": "Nie zapisano dodatkowego powodu.",
          "coordinatesStored": "Zapisano migawkę współrzędnych",
          "coordinatesHidden": "Brak migawki współrzędnych",
          "coordinatesHiddenHelp": "Współrzędne są wyłączone dla tego zapisu, niedostępne w Home Assistant lub ukryte przez zasady.",
          "coordinateSnapshotVisible": "Migawka współrzędnych jest widoczna tylko w tym widoku szczegółów, ponieważ została wyraźnie włączona.",
          "ranges": {
            "1": "Ostatnie 24 godziny",
            "7": "Ostatnie 7 dni",
            "30": "Ostatnie 30 dni",
            "90": "Ostatnie 90 dni"
          },
          "filters": {
            "timeRange": "Zakres czasu",
            "profile": "Profil",
            "entity": "Osoba lub tracker",
            "category": "Kategoria",
            "outcome": "Wynik",
            "detailLevel": "Szczegółowość",
            "coordinates": "Współrzędne",
            "allProfiles": "Wszystkie profile",
            "allEntities": "Wszystkie osoby i trackery",
            "allCategories": "Wszystkie kategorie",
            "allOutcomes": "Wszystkie wyniki",
            "allDetails": "Podsumowanie i szczegóły",
            "allCoordinates": "Wszystkie stany współrzędnych",
            "withCoordinates": "Z migawką współrzędnych",
            "withoutCoordinates": "Bez migawki współrzędnych",
            "clear": "Wyczyść filtry"
          },
          "summary": {
            "total": "Łącznie: {count}",
            "success": "Udane: {count}",
            "failure": "Nieudane: {count}",
            "blocked": "Zablokowane: {count}",
            "cancelled": "Anulowane: {count}",
            "with_coordinates": "Ze współrzędnymi: {count}"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Odświeżenie lokalizacji",
            "episode": "Epizod wyjścia",
            "grace": "Okres tolerancji",
            "arm": "Żądanie uzbrojenia",
            "quick_arm": "Szybkie uzbrojenie",
            "profile": "Profil",
            "system": "System"
          },
          "outcomes": {
            "success": "Powodzenie",
            "failure": "Niepowodzenie",
            "blocked": "Zablokowane",
            "skipped": "Pominięte",
            "cancelled": "Anulowane",
            "info": "Info",
            "pending": "Oczekuje",
            "no_timely_response": "Brak szybkiej odpowiedzi",
            "no_response": "Brak odpowiedzi"
          },
          "detailLevels": {
            "summary": "Podsumowanie",
            "detailed": "Szczegóły"
          },
          "coordinatePolicies": {
            "global": "Użyj ustawienia globalnego",
            "none": "Nie zapisuj współrzędnych",
            "approximate": "Zapisuj migawki przybliżone",
            "exact": "Zapisuj migawki dokładne"
          },
          "coordinateScopes": {
            "significant": "Tylko istotne zdarzenia",
            "detailed": "Podsumowanie i szczegółowe aktualizacje"
          },
          "events": {
            "tracker_state_changed": "Stan trackera zmienił się",
            "tracker_update_observed": "Zaobserwowano aktualizację trackera",
            "tracker_stale_detected": "Tracker stał się nieaktualny",
            "tracker_recovered": "Tracker odzyskał aktualność",
            "wifi_hint_detected": "Wykryto wskazówkę wyjścia z Wi-Fi",
            "wifi_hint_ignored": "Zignorowano wskazówkę wyjścia z Wi-Fi",
            "location_refresh_planned": "Zaplanowano odświeżenie lokalizacji",
            "location_refresh_preflight_blocked": "Wstępna kontrola odświeżenia lokalizacji zablokowana",
            "location_refresh_requested": "Zażądano odświeżenia lokalizacji",
            "location_refresh_accepted": "Odświeżenie lokalizacji przyjęte",
            "location_refresh_failed": "Odświeżenie lokalizacji nie powiodło się",
            "location_refresh_receipt_confirmed": "Potwierdzono odbiór odświeżenia lokalizacji",
            "location_refresh_command_accepted": "Polecenie odświeżenia lokalizacji przyjęte",
            "location_refresh_command_failed": "Polecenie odświeżenia lokalizacji nie powiodło się",
            "location_refresh_update_trigger_observed": "Zaobserwowano wyzwalacz aktualizacji lokalizacji",
            "location_refresh_tracker_response_timely": "Zaobserwowano szybką odpowiedź trackera",
            "location_refresh_tracker_response_late": "Zaobserwowano spóźnioną odpowiedź trackera",
            "location_refresh_no_timely_response": "Brak szybkiej odpowiedzi",
            "location_refresh_command_received_no_tracker_yet": "Polecenie odebrane, oczekiwanie na tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefon potwierdził, ale tracker się nie zaktualizował",
            "location_refresh_no_phone_ack": "Brak potwierdzenia z telefonu",
            "location_refresh_no_response_final": "Brak odpowiedzi przed upływem późnego okna",
            "location_refresh_paused_alarm_not_disarmed": "Odświeżanie lokalizacji wstrzymane, bo alarm nie jest rozbrojony",
            "location_refresh_response_fresh": "Zaobserwowano świeżą aktualizację lokalizacji",
            "location_refresh_response_late": "Zaobserwowano spóźnioną aktualizację lokalizacji",
            "location_refresh_no_response": "Brak odpowiedzi na odświeżenie lokalizacji",
            "departure_episode_started": "Rozpoczęto epizod wyjścia",
            "departure_grace_started": "Rozpoczęto okres tolerancji wyjścia",
            "departure_grace_cancelled": "Anulowano okres tolerancji wyjścia",
            "departure_grace_completed": "Zakończono okres tolerancji wyjścia",
            "quick_arm_prompt_sent": "Wysłano monit szybkiego uzbrojenia",
            "quick_arm_action_used": "Użyto akcji szybkiego uzbrojenia",
            "auto_arm_requested": "Zażądano automatycznego uzbrojenia",
            "arm_request_accepted": "Żądanie uzbrojenia przyjęte",
            "arm_request_blocked": "Żądanie uzbrojenia zablokowane",
            "arm_request_failed": "Żądanie uzbrojenia nie powiodło się",
            "arm_request_skipped_already_armed": "Żądanie uzbrojenia pominięte, bo alarm był już uzbrojony",
            "profile_paused": "Profil wstrzymany",
            "profile_resumed": "Profil wznowiony",
            "profile_needs_attention": "Profil wymaga uwagi",
            "history_capacity_cleanup": "Oczyszczenie z powodu limitu pojemności historii"
          },
          "detailTitle": "Szczegóły aktywności wyjścia telefonu",
          "detail": {
            "event": "Zdarzenie",
            "time": "Czas",
            "outcome": "Wynik",
            "profile": "Profil",
            "entity": "Osoba lub tracker",
            "state": "Zmiana stanu",
            "category": "Kategoria",
            "detailLevel": "Poziom szczegółowości",
            "reason": "Powód",
            "coordinates": "Migawka współrzędnych",
            "safeSummaryParams": "Bezpieczne dane podsumowania",
            "safeDiagnostics": "Bezpieczna diagnostyka",
            "privacyNote": "Ten widok szczegółów nigdy nie przechowuje kodów PIN, tagów, poświadczeń, tokenów powiadomień ani surowych danych trackera. Migawki współrzędnych pojawiają się tylko wtedy, gdy zostały wyraźnie włączone."
          },
          "disabledNotice": "Historia aktywności wyjścia telefonu jest wstrzymana. Uzbrajanie po wyjściu telefonu nadal działa normalnie, ale nowa aktywność diagnostyczna nie jest zapisywana.",
          "enabled": "Zapisuj historię aktywności wyjścia telefonu",
          "enabledHelp": "Przechowuje krótką historię diagnostyczną zmian obecności, żądań odświeżenia, okresów tolerancji i wyników uzbrajania po wyjściu.",
          "longRetentionConfirm": "Długie przechowywanie może ujawnić rutyny domowników i szybko zwiększa zajmowane miejsce. Kontynuować z tym okresem przechowywania?",
          "exactCoordinatesConfirm": "Dokładne migawki lokalizacji mogą ujawnić wzorce podróży domowników i są przechowywane lokalnie do czasu wyczyszczenia. Włączyć przechowywanie dokładnych współrzędnych?",
          "viewOnMap": "Zobacz na mapie testowej strefy Dom",
          "open": "Otwórz historię aktywności",
          "modalTitle": "Historia aktywności wyjścia telefonu",
          "modalDescription": "Przejrzyj ostatnie aktualizacje trackerów, żądania odświeżenia, okresy tolerancji i wyniki uzbrajania po wyjściu bez wczytywania pełnego dziennika na głównej stronie.",
          "settings": "Ustawienia historii",
          "advancedFilters": "Filtry",
          "calendarView": "Widok kalendarza",
          "monthPrevious": "Poprzedni miesiąc",
          "monthNext": "Następny miesiąc",
          "calendarUnavailable": "Widok kalendarza jest tymczasowo niedostępny.",
          "coordinateMarker": "Lokalizacje: {count}",
          "selectedDay": "Wybrany dzień: {day}",
          "noActivityForDay": "Dla tego dnia nie zapisano aktywności wyjścia telefonu.",
          "lastActivity": "Ostatnia aktywność",
          "noRecentActivity": "Brak ostatniej aktywności",
          "viewActivity": "Zobacz aktywność",
          "closeDetail": "Zamknij szczegóły",
          "weekdays": {
            "sun": "niedz.",
            "mon": "pon.",
            "tue": "wt.",
            "wed": "śr.",
            "thu": "czw.",
            "fri": "pt.",
            "sat": "sob."
          }
        },
        "warning": {
          "title": "Lokalizacja telefonu może się opóźniać",
          "body": "Uzbrajanie po wyjściu telefonu zależy od aktualizacji obecności w Home Assistant. Telefony mogą opóźniać aktualizacje GPS w tle z powodu baterii, danych mobilnych, systemu operacyjnego lub ograniczeń aplikacji Companion. Przetestuj tę funkcję na własnym telefonie, zanim zaczniesz na niej polegać.",
          "learnMore": "Otwórz przewodnik po konfiguracji i testowaniu",
          "dismissForever": "Odrzuć na stałe",
          "dismissConfirmBody": "Ukryć to ostrzeżenie o niezawodności uzbrajania po wyjściu telefonu? Możesz je pokazać ponownie w System > Ustawienia interfejsu."
        },
        "departureSystem": {
          "peerRefresh": "Poproś inne telefony o aktualną lokalizację, gdy ktoś wychodzi",
          "peerRefreshHelp": "Uzbrajanie czeka na ich odpowiedzi do 60 sekund po okresie tolerancji. Telefony z wyłączonymi aktualizacjami lokalizacji nigdy nie są o to pytane.",
          "state": {
            "home": "W domu",
            "away": "Poza domem",
            "unknown": "Nieznane",
            "absent": "Nieobecny"
          },
          "unknownPhone": "telefon",
          "wifiModes": {
            "wifi_only": "Tylko Wi-Fi",
            "wifi_or_location": "Wi-Fi lub lokalizacja",
            "wifi_and_location": "Wi-Fi i lokalizacja (najbezpieczniej)"
          },
          "householdTitle": "Sprawdzenie gospodarstwa domowego",
          "reportingZones": "Tylko aktualizacje stref",
          "createdOn": "Utworzono na: {name}",
          "reportingOff": "Aktualizacje lokalizacji wyłączone",
          "exempt": "Pomija sprawdzenie gospodarstwa domowego",
          "extraPeople": "Uwzględniaj też te osoby:",
          "reportingInterval": "Aktualizacje co {minutes} min",
          "homeNetworks": "Domowe sieci Wi-Fi: {count}",
          "departureGrace": "Zasięg wyjścia: {meters} m",
          "wifiArming": "Uzbrajanie według domowej sieci Wi-Fi",
          "exemptLabel": "Uzbrajaj, nawet gdy inni są w domu",
          "wifiGrace": "Minuty poza domową siecią Wi-Fi",
          "unknownAsHome": "Traktuj członków z nieznaną lokalizacją jako będących w domu",
          "wifiOnlyAckRequired": "Przed zapisem potwierdź ostrzeżenie o samym Wi-Fi.",
          "exemptAckRequired": "Przed zapisem potwierdź ostrzeżenie o sprawdzaniu gospodarstwa domowego.",
          "wifiOnlyAck": "Rozumiem ryzyko uzbrajania wyłącznie na podstawie Wi-Fi",
          "exemptAck": "Rozumiem, że ta reguła może uzbroić alarm, gdy w środku są ludzie",
          "unknownAsHomeWarning": "Gdy to włączone, wyłączony lub niedostępny telefon blokuje każdą regułę wyjścia.",
          "exemptHelp": "Pomija sprawdzenie gospodarstwa domowego dla tej reguły. Używaj tylko dla trybów W domu lub Noc.",
          "householdOffWarning": "Sprawdzenie gospodarstwa domowego jest wyłączone: każda reguła uzbraja samodzielnie, nawet jeśli ktoś inny nadal jest w domu.",
          "wifiArmingHelp": "{name} zgłasza, gdy opuszcza Twoją domową sieć Wi-Fi. RUBISE nadal sam decyduje i stosuje każde sprawdzenie gospodarstwa domowego.",
          "wifiOnlyWarning": "Wi-Fi może zniknąć z wielu powodów, np. restartu routera lub słabego sygnału. Przy samym Wi-Fi jedyną ochroną jest okres tolerancji.",
          "householdHelp": "Reguły wyjścia nie uzbrajają, gdy ktokolwiek inny śledzony przez RUBISE jest w domu. Liczą się wszyscy obserwowani przez regułę oraz osoby zaznaczone tutaj."
        },
        "pausedAbsent": "Wstrzymane: nieobecny"
      },
      "operationalStates": {
        "active": "Gotowy",
        "suspended": "Wstrzymany",
        "needs_attention": "Wymaga uwagi",
        "invalid": "Nieprawidłowy"
      },
      "issues": {
        "invalid_name": "Nazwa jest nieprawidłowa",
        "invalid_alarm_action": "Akcja alarmu jest nieprawidłowa",
        "days_required": "Wybierz co najmniej jeden dzień tygodnia",
        "action_target_removed": "Miejsce docelowe akcji zostało usunięte",
        "invalid_time": "Zaplanowana godzina jest nieprawidłowa",
        "approval_schedule_changed": "Zmiany harmonogramu cofnęły zatwierdzenie",
        "recipe_changed_while_suspended": "Przepis zmienił się w czasie wstrzymania",
        "approval_required": "Wymagane jest zatwierdzenie administratora",
        "approval_revoked": "Zatwierdzenie administratora zostało cofnięte",
        "action_target_purged": "Miejsce docelowe akcji zostało trwale usunięte",
        "invalid_timezone": "Strefa czasowa nie jest prawidłową strefą IANA",
        "scheduled_disarm_not_allowed": "Zaplanowane rozbrajanie nie zostało wyraźnie dozwolone",
        "legacy_pin_migration_review_required": "Wymagany jest przegląd po usunięciu starszych zapisanych uprawnień kodu PIN",
        "action_required": "Dodaj co najmniej jedną akcję",
        "invalid_start_time": "Godzina rozpoczęcia jest nieprawidłowa",
        "action_target_disabled": "Miejsce docelowe akcji jest wyłączone",
        "invalid_mode_filter": "Ograniczenie trybu alarmu jest nieprawidłowe",
        "id_required": "Brakuje identyfikatora przepisu",
        "invalid_trigger_state": "Stan wyzwalacza nie jest obsługiwany",
        "invalid_action": "Definicja akcji jest nieprawidłowa",
        "trigger_states_required": "Wybierz co najmniej jeden stan alarmu lub regułę Alertu czujnika",
        "invalid_json_payload": "Dane akcji nie są prawidłowym JSON",
        "json_payload_must_be_object": "Dane akcji muszą być obiektem JSON",
        "invalid_event_action": "Akcja zdarzenia niestandardowego jest nieprawidłowa",
        "invalid_service_action": "Akcja usługi Home Assistant jest nieprawidłowa",
        "too_many_actions": "Przepis zawiera zbyt wiele akcji",
        "action_payload_too_large": "Dane akcji przekraczają limit rozmiaru",
        "no_end_action": "Godzina zakończenia wymaga jawnej akcji końcowej",
        "missing_event_type": "Nazwa zdarzenia niestandardowego jest pusta lub nieprawidłowa",
        "manual_action_acknowledgement_required": "Akcja zgodności wymaga potwierdzenia przez administratora",
        "invalid_days": "Nieprawidłowe dni",
        "invalid_delay_seconds": "Nieprawidłowe opóźnienie",
        "invalid_cooldown_seconds": "Nieprawidłowa przerwa",
        "invalid_date_range": "Nieprawidłowy zakres dat",
        "invalid_time_window": "Nieprawidłowe okno czasowe",
        "invalid_random_offset": "Nieprawidłowe losowe przesunięcie",
        "invalid_recurrence": "Nieprawidłowe ustawienie powtarzania",
        "nobody_home_requires_arm": "Sprawdzanie „nikogo w domu” dotyczy wyłącznie uzbrajania",
        "invalid_sensor_alert_rule_ids": "Powiązana reguła Alertu czujnika jest nieprawidłowa",
        "too_many_sensor_alert_rules": "Powiąż maksymalnie 16 reguł Alertów czujników"
      },
      "confirmDelete": "Usunąć {{name}}? Jego stan działania również zostanie usunięty.",
      "testUnnamedRecipe": "ten przepis",
      "testLiveConfirm": "To rzeczywisty test: {{name}}. Wykona prawdziwe akcje: {{count}}. Może uruchomić podłączone urządzenia lub zmienić stan alarmu. Kontynuować?",
      "testLiveConfirm_one": "To rzeczywisty test: {{name}}. Wykona {{count}} prawdziwą akcję. Może uruchomić podłączone urządzenia lub zmienić stan alarmu. Kontynuować?",
      "testLiveConfirm_few": "To rzeczywisty test: {{name}}. Wykona {{count}} prawdziwe akcje. Może uruchomić podłączone urządzenia lub zmienić stan alarmu. Kontynuować?",
      "testLiveConfirm_many": "To rzeczywisty test: {{name}}. Wykona {{count}} prawdziwych akcji. Może uruchomić podłączone urządzenia lub zmienić stan alarmu. Kontynuować?",
      "time": {
        "automaticTimezone": "Automatycznie używa czasu Home Assistant ({{timezone}}). Zmiany strefy czasowej i formatu 12/24 godz. działają bez edytowania tego harmonogramu."
      },
      "dateRange": {
        "from": "Od",
        "to": "Do",
        "label": "Ogranicz do dat",
        "badge": "{{start}} – {{end}}",
        "help": "Działa tylko między tymi datami, a potem sama się wyłącza."
      },
      "results": {
        "skipped_by_user": "Pominięto",
        "cooldown_active": "Przerwa",
        "household_home": "Ktoś był w domu",
        "householdHomeNamed": "{{name}} był(a) w domu",
        "outside_schedule": "Poza swoimi dniami lub godzinami",
        "mode_filter_inactive": "Tryb alarmu nie pasował",
        "missed_while_offline": "Pominięto, gdy Home Assistant był offline",
        "household_unavailable": "Obecność gospodarstwa domowego była niedostępna",
        "state_changed_during_delay": "Stan alarmu zmienił się w trakcie opóźnienia",
        "household_unknown": "Nieznana była lokalizacja członka gospodarstwa domowego",
        "action_target_not_registered": "Urządzenie nie zostało dodane w Urządzenia → Akcje alarmu",
        "action_target_unavailable": "Urządzenie jest niedostępne",
        "action_capability_changed": "Urządzenie już nie obsługuje tej akcji",
        "action_confirmation_required": "Akcja musi zostać potwierdzona w przepisie",
        "action_target_excluded": "Urządzenie zostało usunięte z Akcji alarmu",
        "action_validation_failed": "Ustawienia akcji nie pasują do urządzenia",
        "incomplete_action": "Akcja jest niekompletna",
        "service_call_timeout": "Home Assistant nie potwierdził akcji na czas"
      },
      "repeat": {
        "once": "Jednorazowo",
        "date": "Data",
        "label": "Powtarzaj",
        "weekly": "Co tydzień",
        "onceOn": "Jednorazowo: {{date}}",
        "dateRequired": "Wybierz datę uruchomienia.",
        "onceHelp": "Uruchamia się raz w tej dacie, a potem sama się wyłącza. Później możesz ją ponownie uzbroić."
      },
      "runOnce": {
        "rearm": "Włącz ponownie",
        "badge": "Uruchamia się raz",
        "label": "Uruchom raz, potem wyłącz",
        "help": "Wyłącza się po następnym udanym uruchomieniu. Włącz ją ponownie, aby użyć jeszcze raz."
      },
      "skip": {
        "undo": "Cofnij pominięcie",
        "skipNext": "Pomiń następne uruchomienie",
        "skipping": "Pomijanie: {{date}}"
      },
      "nobodyHome": {
        "badge": "Nikogo w domu",
        "label": "Tylko gdy nikogo nie ma w domu",
        "help": "Używa gospodarstwa domowego z Wyjścia telefonu albo wszystkich osób Home Assistant, jeśli takiego nie ma. Jeśli ktokolwiek jest w domu lub nie można sprawdzić obecności, nic nie zostanie uzbrojone."
      },
      "randomOffset": {
        "badge": "Losowo ±{{minutes}} min",
        "label": "Losowe przesunięcie (minuty)",
        "help": "Przesuwa każdy początek i koniec o maksymalnie tyle minut, codziennie inaczej, aby dom nie wyglądał na zautomatyzowany. 0 wyłącza tę funkcję."
      },
      "reactionLimits": {
        "title": "Kiedy reagować",
        "delay": "Opóźnienie (sekundy)",
        "delayBadge": "Po {{seconds}} s",
        "cooldown": "Przerwa między uruchomieniami (minuty)",
        "mode": "Tylko gdy uzbrojony jako",
        "cooldownBadge": "Przerwa {{minutes}} min",
        "window": "Tylko między tymi godzinami",
        "windowHelp": "Zakres może przechodzić przez północ.",
        "modeHelp": "Sprawdza tryb, w którym uzbrojono alarm.",
        "delayHelp": "Przy opóźnieniu akcje uruchamiają się tylko wtedy, gdy po jego upływie alarm nadal jest w tym samym stanie.",
        "sensorAlertNote": "Dla Alertu czujnika tryb to bieżący tryb alarmu, a „Tylko gdy rozbrojony” pasuje, gdy alarm jest rozbrojony. Po opóźnieniu akcje uruchamiają się, jeśli reakcja nadal jest włączona i nadal powiązana z regułą."
      },
      "errors": {
        "invalid_recurrence": "Wybierz prawidłowe ustawienie powtarzania.",
        "no_next_run": "Nie ma nadchodzącego uruchomienia do pominięcia.",
        "date_range_in_past": "Ten zakres dat już się zakończył.",
        "invalid_delay_seconds": "Opóźnienie musi wynosić od 0 do 3600 sekund.",
        "invalid_time_window": "Wybierz różne godziny rozpoczęcia i zakończenia.",
        "once_date_in_past": "Ta data i godzina już minęły.",
        "invalid_cooldown_seconds": "Przerwa musi wynosić od 0 do 1440 minut.",
        "invalid_random_offset": "Losowe przesunięcie musi wynosić od 0 do 60 minut.",
        "invalid_date_range": "Wybierz datę początkową nie późniejszą niż data końcowa.",
        "scheduler_unavailable": "Harmonogram jeszcze nie działa. Spróbuj ponownie za chwilę.",
        "nobody_home_requires_arm": "„Tylko gdy nikogo nie ma w domu” dotyczy wyłącznie uzbrajania.",
        "smart_arm_rule_revision_conflict": "Ta reguła została zmieniona gdzie indziej, na przykład w aplikacji RUBISE. Wczytaj ponownie i spróbuj jeszcze raz.",
        "tag_is_personal": "To czyjś osobisty tag, więc nie może uruchamiać działań.",
        "tag_already_used": "Używa go już inny tag z tej listy.",
        "tag_not_in_home_assistant": "Home Assistant nie ma już tego tagu.",
        "alarm_step_not_allowed": "Wybierz, co robi alarm, w polu Alarm, a nie jako działanie."
      },
      "tags": {
        "help": "Aby użyć tagu, zeskanuj go telefonem lub centralką alarmową. Tag nigdy nie dowodzi, kto go zeskanował, dlatego rozbrojenie jest sprawdzane tak samo jak przy przycisku Rozbrój.",
        "empty": "Nie ma jeszcze tagów. Dodaj jeden do drzwi wejściowych, na szafkę nocną lub do garażu.",
        "add": "Nowy tag",
        "neverUsed": "Jeszcze nieużywany",
        "lastUsed": "Ostatnio użyty: {{details}}",
        "alarmNone": "Pozostaw bez zmian",
        "alarmSwitch": "Uzbrój, gdy rozbrojony; rozbrój, gdy uzbrojony",
        "alarmMode": "Uzbrój w tym trybie",
        "actionsAfterAlarm": "Opcjonalne działania uruchamiane po przyjęciu żądania przez alarm.",
        "homeAssistant": "Uruchamiaj też automatyzacje Home Assistant",
        "homeAssistantHelp": "Home Assistant otrzyma tag o tej nazwie do Twoich automatyzacji.",
        "who": "Kto może go używać",
        "onPanel": "Na centralce alarmowej",
        "ask": "Pytaj, kto to",
        "anyone": "Każdy",
        "onPanelHelp": "Uzbrojenie i rozbrojenie zawsze wymagają kodu PIN lub osobistego tagu.",
        "anyoneWarning": "Każdy, kto stoi przy centralce, może uruchomić te działania, a jedno z nich coś otwiera lub uruchamia skrypt.",
        "people": "Tylko te osoby",
        "devices": "Tylko na tych urządzeniach",
        "noneIsAll": "Nie wybieraj niczego, aby zezwolić na wszystko.",
        "when": "Kiedy działa",
        "onlyBetween": "Tylko w tych godzinach",
        "ends": "Zakończ po określonej dacie",
        "lastDay": "Ostatni dzień",
        "pause": "Przerwa między skanami (sekundy)",
        "link": "Tag",
        "linkRubise": "Naklejka lub etykieta RUBISE",
        "linkScanned": "Naklejka lub kod, które już były",
        "linkHomeAssistant": "Tag Home Assistant „{{name}}”",
        "replace": "Zastąp zgubiony tag",
        "replaceBody": "Stara naklejka lub etykieta przestanie działać po zapisaniu. Potem nagraj lub wydrukuj nową.",
        "label": "Naklejka i etykieta",
        "nothing": "Dodaj działanie lub wybierz, co robi alarm.",
        "start": {
          "title": "Zacznij od",
          "good_night": "Dobranoc",
          "leaving": "Wychodzę z domu",
          "home": "Jestem w domu",
          "lights": "Światła",
          "garage": "Garaż"
        },
        "nextScan": "Przy następnym skanie",
        "nextScanHelp": "Dodaj tu działania, aby tag działał na zmianę: jeden skan uruchamia działania powyżej, następny te.",
        "whenDisarming": "Gdy rozbraja",
        "whenDisarmingHelp": "Zostaw puste, aby uruchamiać te same działania co przy uzbrajaniu.",
        "notify": "Powiadamiaj administratorów o użyciu",
        "notifyHelp": "Dostają na telefon alert z nazwą tagu oraz informacją, kto go użył i gdzie.",
        "readers": "Także na tych czytnikach",
        "readersHelp": "Jeśli tag uzbraja, rozbraja, coś otwiera lub pyta, kto to, ta osoba zaraz potem skanuje na czytniku własny tag albo palec.",
        "labelHelp": "Wydrukuj ten kod i umieść go tam, gdzie będzie używany. Jeśli wolisz nagrać naklejkę NFC, otwórz tag w aplikacji w sekcji Narzędzia > Tagi.",
        "personalNote": "Tagi pokazujące, kim ktoś jest, znajdziesz w Menedżerze poświadczeń.",
        "openCredentialManager": "Otwórz Menedżera poświadczeń"
      }
    },
    "system": {
      "statistics": "Statystyki",
      "sensors": "Czujniki",
      "zones": "Strefy",
      "alertRules": "Reguły alertów",
      "users": "Użytkownicy",
      "uiSettings": "Ustawienia interfejsu",
      "panelLanguage": "Język panelu",
      "panelLanguageHelp": "Dotyczy paneli RUBISE Home Alarm i Historii alarmu. Urządzenia powiadomień zachowują własny język.",
      "ui": {
        "clockFormat": {
          "label": "Format zegara",
          "description": "Określa, jak godziny są pokazywane w panelach RUBISE Home Alarm. Wykonywanie harmonogramów nadal używa czasu lokalnego Home Assistant.",
          "options": {
            "auto": "Automatycznie",
            "24h": "24-godzinny",
            "12h": "12-godzinny"
          }
        }
      },
      "historyAppearance": {
        "title": "Wygląd Historii alarmu",
        "description": "Wybierz motyw kolorystyczny natywnego panelu Historii alarmu. Tryb jasny i ciemny nadal przełącza się dynamicznie w Historii alarmu.",
        "theme": {
          "label": "Motyw Historii alarmu",
          "description": "Określa tylko kolory i efekty wizualne natywnego panelu Historii alarmu.",
          "options": {
            "blue": "Niebieski / domyślny",
            "noir": "Noir",
            "red": "Czerwony",
            "gold": "Złoty",
            "green": "Zielony",
            "pink": "Różowy",
            "barebones": "Minimalistyczny"
          },
          "optionDescriptions": {
            "blue": "Domyślny niebieski motyw RUBISE z niebiesko-indygo ciemną paletą i cyjanową jasną paletą.",
            "noir": "Palety czerni i skali szarości z minimalnym odcieniem koloru.",
            "red": "Ciemna paleta winnej czerwieni i jasna paleta szkarłatnej czerwieni.",
            "gold": "Ciemna paleta miodowego złota i jasna paleta złocistej żółci.",
            "green": "Ciemna paleta szmaragdowego lasu i jasna paleta limonkowej zieleni.",
            "pink": "Ciemna paleta malinowego różu i jasna paleta truskawkowego różu.",
            "barebones": "Szybki tryb z pełnymi jasnymi i ciemnymi paletami oraz ograniczonymi cieniami, poświatą, rozmyciem, gradientami i animacjami dla wolnych przeglądarek lub paneli ściennych."
          }
        },
        "themeUiElements": {
          "label": "Kolory zdarzeń z motywu",
          "description": "Wybierz, czy elementy sterowania kategorii zdarzeń zachowują znajome kolory, czy dopasowują się do wybranego motywu Historii.",
          "options": {
            "semantic": "Zachowaj kolory zdarzeń",
            "themed": "Dopasuj do wybranego motywu"
          },
          "optionDescriptions": {
            "semantic": "Elementy sterowania wyzwolenia alarmu, wyzwolonego czujnika, zdarzenia czujnika oraz uzbrajania/rozbrajania zachowują znajome kolory kategorii.",
            "themed": "Elementy sterowania zdarzeń dopasowują się do wybranego motywu dla bardziej spójnego wyglądu."
          }
        },
        "note": "To zmienia tylko panel Historii alarmu. Nie zmienia głównego panelu konfiguracji ani motywu Home Assistant."
      },
      "hideDisabledArmModes": "Ukryj wyłączone tryby uzbrojenia",
      "hideDisabledArmModesHelp": "Pokazuj na panelu Przegląd tylko włączone tryby",
      "sidebarPanels": "Panele w pasku bocznym",
      "configurationPanel": "Panel konfiguracji RUBISE Home Alarm",
      "configurationPanelHelp": "Przełącz w Ustawienia > Urządzenia i usługi > RUBISE Home Alarm > Konfiguruj",
      "alarmHistoryPanel": "Panel Historii alarmu",
      "reloadIntegrationHelp": "Wczytaj integrację ponownie, aby zastosować zmiany",
      "reloadIntegration": "Wczytaj integrację ponownie",
      "reloadPanelVisibility": "Zastosuj zmiany widoczności paneli (odświeża stronę)",
      "integratedRfBridge": "Zintegrowany RF Bridge",
      "integratedRfBridgeEnabled": "Zintegrowany RF Bridge włączony",
      "integratedRfBridgeEnabledHelp": "Włącza wewnętrzne parowanie, przyjmowanie i środowisko rejestru RF.",
      "consumeExternalRfBridgeEvents": "Zewnętrzny odbiór zdarzeń RF wycofany",
      "consumeExternalRfBridgeEventsHelp": "RUBISE nie odbiera już zdarzeń rf_bridge_* wywoływanych zewnętrznie.",
      "emitCompatRfBridgeEvents": "Wysyłaj zewnętrzne zdarzenia zgodności",
      "emitCompatRfBridgeEventsHelp": "Publikuj zweryfikowaną aktywność zintegrowanego RF jako udokumentowane zdarzenia rf_bridge_* dla automatyzacji i innych integracji.",
      "createRfBinarySensors": "Twórz encje czujników binarnych RF",
      "createRfBinarySensorsHelp": "Udostępniaj zintegrowane czujniki RF jako encje binary_sensor Home Assistant.",
      "pairingWindowSeconds": "Okno parowania w sekundach",
      "pairingWindowSecondsHelp": "Jak długo okno uczenia pozostaje otwarte przed okresem tolerancji.",
      "pairingSafetyEnabled": "Okno bezpieczeństwa parowania włączone",
      "pairingSafetyEnabledHelp": "Akceptuj krótki okres tolerancji dla spóźnionych wiązek po zamknięciu głównego okna parowania.",
      "pairingSafetySeconds": "Okno bezpieczeństwa parowania w sekundach",
      "pairingSafetySecondsHelp": "Długość okresu tolerancji dla spóźnionych wiązek po głównym oknie uczenia.",
      "maxStoredBursts": "Maks. zapisanych wiązek",
      "maxStoredBurstsHelp": "Ogranicz zachowywany bufor wiązek używany do diagnostyki i kontekstu importu.",
      "integratedRuntime": "Zintegrowane środowisko",
      "standaloneCompatRuntime": "Wycofane środowisko zewnętrznego odbioru",
      "pairedRfSensors": "Sparowane czujniki RF",
      "storedBursts": "Zapisane wiązki",
      "externalPlatforms": {
        "title": "Platformy zewnętrzne",
        "alarmEntity": "Encja alarmu",
        "pinPolicy": "Zasady kodu PIN dla platform zewnętrznych",
        "pinPolicyHelp": "Określa, jak zachowują się wywołania usług alarm_control_panel Home Assistant dla HomeKit, Google Home i innych platform zewnętrznych.",
        "codeRequiredForArming": "Kod wymagany do uzbrojenia",
        "enabledModes": "Włączone tryby",
        "configureInHomeAssistant": "Skonfiguruj HomeKit i Google Home w Home Assistant, nie tutaj.",
        "noPinWarning": "Dla platform zewnętrznych włączono rozbrajanie bez kodu PIN. Używaj tego tylko wtedy, gdy Twoja instancja Home Assistant, asystenci głosowi i sieć są w pełni zaufane.",
        "policies": {
          "armWithoutPin": "Uzbrajanie bez kodu PIN, rozbrajanie z kodem PIN",
          "alwaysRequirePin": "Zawsze wymagaj kodu PIN",
          "noPinRequired": "Zezwalaj na uzbrajanie i rozbrajanie bez kodu PIN"
        }
      },
      "systemInfo": "Informacje o systemie",
      "haVersion": "Wersja Home Assistant",
      "alarmState": "Stan alarmu",
      "integration": "Integracja",
      "alwaysOn": "WŁ.",
      "officialLanguages": "Języki oficjalne",
      "funStyles": "Style zabawne",
      "selectedLanguage": "Wybrany język: {{language}}",
      "description": "Opis: {{description}}",
      "panelTabs": {
        "title": "Karty panelu",
        "description": "Wybierz, które karty konfiguracji pojawiają się w górnej nawigacji. Ukrycie karty nie wyłącza tej funkcji ani nie usuwa jej ustawień.",
        "alwaysVisible": "Zawsze widoczne",
        "showAll": "Pokaż wszystkie",
        "hideIntegrationManagers": "Ukryj menedżery integracji",
        "errorCannotHideAll": "Co najmniej jedna konfigurowalna karta musi pozostać widoczna.",
        "errorInvalidTabs": "Co najmniej jeden identyfikator karty jest nieprawidłowy."
      },
      "smartCardSetup": {
        "title": "Inteligentna karta RUBISE Home Alarm",
        "description": "Skonfiguruj nowoczesną kartę alarmu RUBISE na dashboardzie Home Assistant. Domyślna encja alarmu Home Assistant nadal działa w tle.",
        "profile": {
          "expert": {
            "title": "Ekspert",
            "description": "Tylko zarejestruj kartę. Najlepsze, jeśli wolisz samodzielnie edytować dashboardy.",
            "action": "Zastosuj konfigurację eksperta"
          },
          "recommended": {
            "title": "Zalecane",
            "description": "Dodaj kartę RUBISE do Przeglądu i ukryj domyślną kartę alarmu Home Assistant tam, gdzie jest to obsługiwane.",
            "action": "Zastosuj zalecaną konfigurację"
          },
          "compatibility": {
            "title": "Zgodność",
            "description": "Dodaj kartę RUBISE, ale pozostaw widoczną także domyślną kartę alarmu Home Assistant.",
            "action": "Zastosuj konfigurację zgodności"
          }
        },
        "resource": {
          "title": "Zasób karty",
          "register": "Zarejestruj zasób Inteligentnej karty",
          "installed": "Zainstalowano",
          "missing": "Brak",
          "needsReload": "Wymagane ponowne wczytanie",
          "manualRequired": "Wymagana konfiguracja ręczna",
          "unknown": "Nieznane"
        },
        "dashboard": {
          "title": "Karta dashboardu",
          "add": "Dodaj Inteligentną kartę RUBISE do Przeglądu",
          "remove": "Usuń kartę utworzoną przez RUBISE",
          "added": "Dodano",
          "notAdded": "Nie dodano",
          "alreadyExists": "Już istnieje",
          "manualRequired": "Wymagana konfiguracja ręczna",
          "target": "Docelowy dashboard",
          "unknown": "Nieznane"
        },
        "defaultCard": {
          "title": "Domyślna karta alarmu Home Assistant",
          "hide": "Ukryj domyślną kartę alarmu Home Assistant",
          "show": "Pokaż domyślną kartę alarmu Home Assistant",
          "visible": "Widoczna",
          "hidden": "Ukryta",
          "notSupported": "Nieobsługiwane",
          "manualRequired": "Wymagana konfiguracja ręczna",
          "unknown": "Nieznane",
          "description": "Zachowuje działanie encji alarmu, automatyzacji, usług i historii, ale ukrywa domyślną kartę w automatycznych dashboardach Przegląd tam, gdzie jest to obsługiwane."
        },
        "actions": {
          "check": "Sprawdź konfigurację",
          "copyYaml": "Skopiuj YAML karty do ręcznej konfiguracji",
          "copyResource": "Skopiuj adres URL zasobu",
          "copied": "Skopiowano",
          "openHelp": "Otwórz pomoc konfiguracji"
        },
        "manual": {
          "title": "Konfiguracja ręczna",
          "description": "Użyj tych informacji, jeśli Home Assistant nie może bezpiecznie zaktualizować dashboardu automatycznie."
        },
        "result": {
          "applied": "Zastosowano konfigurację Inteligentnej karty.",
          "expertApplied": "Zastosowano konfigurację eksperta Inteligentnej karty.",
          "recommendedApplied": "Zastosowano zalecaną konfigurację Inteligentnej karty.",
          "compatibilityApplied": "Zastosowano konfigurację zgodności Inteligentnej karty.",
          "resourceRegistered": "Zarejestrowano zasób Inteligentnej karty.",
          "cardAdded": "Karta RUBISE dodana do Przeglądu.",
          "cardRemoved": "Usunięto kartę utworzoną przez RUBISE.",
          "defaultHidden": "Domyślna karta alarmu Home Assistant ukryta.",
          "defaultShown": "Domyślna karta alarmu Home Assistant pokazana.",
          "noDuplicate": "Karta RUBISE Home Alarm już istnieje na tym dashboardzie.",
          "notManaged": "Ta karta nie została utworzona przez RUBISE i nie zostanie usunięta automatycznie.",
          "manualFallback": "Konfiguracja automatyczna nie była możliwa. Nadal możesz dodać kartę ręcznie.",
          "notSafe": "Nie można było bezpiecznie zmienić tego dashboardu, więc nie wprowadzono żadnych automatycznych zmian.",
          "reloadRequired": "Zarejestrowano",
          "copied": "Skopiowano",
          "copyFailed": "Kopiowanie nie powiodło się.",
          "statusFailed": "Nie udało się sprawdzić stanu konfiguracji.",
          "actionFailed": "Akcja konfiguracji Inteligentnej karty nie powiodła się.",
          "ok": "Gotowe.",
          "registered": "Zarejestrowano zasób Inteligentnej karty.",
          "updated": "Zaktualizowano zasób Inteligentnej karty.",
          "removed": "Usunięto kartę utworzoną przez RUBISE.",
          "hidden": "Domyślna karta alarmu Home Assistant ukryta.",
          "visible": "Domyślna karta alarmu Home Assistant pokazana.",
          "notFound": "Nie znaleziono karty utworzonej przez RUBISE.",
          "addFailed": "Nie udało się automatycznie dodać karty RUBISE.",
          "manualRequired": "Wymagana konfiguracja ręczna.",
          "targetViewMissing": "Nie znaleziono widoku docelowego dashboardu.",
          "entityNotFound": "Nie znaleziono encji alarmu w rejestrze encji.",
          "notManagedOrEdited": "Karta utworzona przez RUBISE została edytowana lub nie można jej zweryfikować, więc nie została usunięta automatycznie.",
          "defaultNotHiddenCardMissing": "Domyślna karta nie została ukryta, ponieważ najpierw nie można było zweryfikować karty RUBISE.",
          "invalidProfile": "Nieznany profil konfiguracji Inteligentnej karty."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Karta alarmu",
          "description": "Dostosuj kartę alarmu RUBISE i konfigurację dashboardu na dedykowanej karcie Karta alarmu.",
          "open": "Otwórz Kartę alarmu"
        }
      },
      "guidedSetup": {
        "title": "Prowadzona konfiguracja",
        "heading": "Uruchom prowadzoną konfigurację alarmu",
        "description": "W dowolnej chwili przejrzyj podstawową listę kontrolną konfiguracji alarmu: użytkownicy, strefy, czujniki, tryby uzbrojenia, powiadomienia, miejsca docelowe akcji, historia i Inteligentna karta alarmu.",
        "run": "Uruchom prowadzoną konfigurację",
        "lastCompleted": "Ostatnio ukończono: {{time}}",
        "never": "nigdy"
      },
      "warnings": {
        "title": "Ostrzeżenia",
        "phoneDepartureReliability": "Ostrzeżenie o niezawodności uzbrajania po wyjściu telefonu",
        "phoneDepartureReliabilityHelp": "Pokaż ponownie żółte ostrzeżenie konfiguracji, jeśli zostało odrzucone na stronie uzbrajania po wyjściu telefonu.",
        "showPhoneDepartureReliabilityAgain": "Pokaż ostrzeżenie ponownie"
      },
      "storageHealth": {
        "status": "Stan",
        "needsAttention": "Wymaga uwagi",
        "issues": "Problemy",
        "validate": "Zweryfikuj teraz",
        "notCommitted": "Niezatwierdzono",
        "classification": "Klasyfikacja",
        "lastMigration": "Ostatni most ze starszą wersją",
        "committed": "Zatwierdzono i zweryfikowano",
        "openRecovery": "Otwórz kopię zapasową i odzyskiwanie",
        "downloadDiagnostics": "Pobierz bezpieczną diagnostykę",
        "loadFailed": "Stan magazynu jest tymczasowo niedostępny.",
        "description": "Walidacja magazynu RUBISE tylko do odczytu. Walidacja nigdy nie zapisuje ponownie, nie resetuje ani nie migruje danych.",
        "title": "Stan magazynu",
        "valid": "Prawidłowy",
        "schema": "Schemat",
        "recommended": "Zalecane",
        "categories": {
          "access": "Dostęp do magazynu",
          "integrity": "Integralność magazynu",
          "general": "Walidacja magazynu",
          "schema": "Schemat lub migracja",
          "orphaned": "Dane osierocone lub starsze"
        },
        "unknownIssue": "RUBISE wykrył stan magazynu, który wymaga przeglądu.",
        "guidance": {
          "access": "Sprawdź uprawnienia magazynu Home Assistant i wolne miejsce na dysku, a potem zweryfikuj ponownie.",
          "orphaned": "Przejrzyj element przed wycofaniem. Nie usuwaj aktywnego magazynu wyłącznie na podstawie jego nazwy.",
          "schema": "Utwórz kopię zapasową, a potem przejrzyj diagnostykę migracji, zanim zmienisz lub wycofasz magazyn.",
          "integrity": "Pobierz bezpieczną diagnostykę i przywróć sprawną kopię zapasową, jeśli walidacja nadal się nie powiedzie.",
          "general": "Pobierz bezpieczną diagnostykę i przejrzyj szczegóły walidacji, zanim wprowadzisz zmiany w magazynie."
        },
        "retained": "Zachowane",
        "notPresent": "Brak",
        "layout": "Układ magazynu",
        "migrationRecovery": "Odzyskiwanie sprzed migracji",
        "removeMigrationRecovery": "Usuń odzyskiwanie migracji",
        "removeRecoveryFailed": "Nie udało się usunąć kopii odzyskiwania migracji.",
        "removeRecoveryPrompt": "Wpisz REMOVE MIGRATION RECOVERY, aby trwale usunąć zachowaną kopię odzyskiwania sprzed migracji.",
        "recoverAlarmState": "Odzyskaj stan alarmu",
        "recoverAlarmStateHelp": "Alarm jest w trakcie przejścia uzbrajania. To wznawia jego licznik lub kończy wygasłe przejście; nigdy nie uzbraja przed upływem terminu.",
        "transitionRecoveryFailed": "Nie udało się odzyskać stanu alarmu."
      },
      "navigation": {
        "interface": "Interfejs",
        "label": "Sekcje systemu",
        "activitySaving": "Aktywność i zapisywanie",
        "securityRecovery": "Bezpieczeństwo i odzyskiwanie",
        "systemDiagnostics": "System i diagnostyka"
      },
      "help": {
        "title": "Przewodnik po ustawieniach systemu",
        "description": "Elementy sterowania interfejsu zmieniają tylko wygląd. Elementy zapisywania i platformy wpływają na zachowanie w tle. Bezpieczeństwo i odzyskiwanie obejmuje chronioną administrację, kopie zapasowe, walidację magazynu i zapisy audytu. Diagnostyka zawiera informacje o konfiguracji i działaniu. Ustawienia RF Bridge są teraz na karcie RF Bridge."
      },
      "subtitle": "Uporządkuj preferencje interfejsu, aktywność i zapisywanie, bezpieczeństwo i odzyskiwanie oraz narzędzia diagnostyczne.",
      "sync": {
        "status": "Stan",
        "copyDiagnostics": "Skopiuj bezpieczną diagnostykę",
        "copied": "Skopiowano",
        "connection": "Połączenie",
        "states": {
          "synchronized": "Zsynchronizowano",
          "reconciling": "Synchronizacja",
          "conflict": "Wymagany przegląd",
          "stale": "Wymagane sprawdzenie rewizji",
          "error": "Błąd synchronizacji",
          "offline": "Offline"
        },
        "notAvailable": "Niedostępne",
        "reconcileNow": "Synchronizuj teraz",
        "keepLocal": "Zachowaj lokalne edycje",
        "lastChecked": "Ostatnie sprawdzenie rewizji",
        "lastReconciled": "Ostatnie uzgodnienie",
        "title": "Synchronizacja panelu",
        "revision": "Rewizja konfiguracji",
        "conflictTitle": "Wykryto zmiany zewnętrzne",
        "discardLocal": "Odrzuć lokalne edycje i zsynchronizuj",
        "copyFailed": "Nie udało się skopiować diagnostyki synchronizacji.",
        "conflictDescription": "Ten panel ma niezapisane edycje. „Zachowaj lokalne edycje” nakłada je na nowszą konfigurację serwera; odrzucenie je usuwa.",
        "description": "Utrzymuje konfigurację i stan alarmu na żywo aktualne bez ponownego wczytywania panelu ani odrzucania lokalnych edycji.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Dostęp z aplikacji RUBISE",
        "help": "Tylko profile administratorów RUBISE na aktywnych telefonach osobistych mogą otwierać Konfigurację i Historię alarmu.",
        "allowUsers": "Zezwalaj profilom Użytkownik na otwieranie Konfiguracji",
        "usersHelp": "Administratorzy mogą otwierać oba panele. Użytkownicy na aktywnych telefonach osobistych mogą otwierać Konfigurację. Goście nigdy nie mają dostępu.",
        "configLockRecommendation": "To daje pełny dostęp do konfiguracji. Zaleca się Blokadę konfiguracji, aby chronić zmiany. Goście nigdy nie mają dostępu.",
        "allowUsersHistory": "Zezwalaj profilom Użytkownik na otwieranie Historii alarmu",
        "historyUsersHelp": "Wymaga włączonej Historii alarmu. Dostęp do konfiguracji jest odrębny. Goście nie mają dostępu.",
        "options": {
          "all": "Dostęp bezpośredni",
          "elevation": "Wymagane potwierdzenie",
          "disabled": "Niedozwolone"
        },
        "optionDescriptions": {
          "all": "Dozwolone profile mogą otwierać bezpośrednio.",
          "elevation": "Potwierdź odblokowaniem telefonu lub kodem PIN administratora.",
          "disabled": "Niedozwolone"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Przed przywróceniem",
          "manual": "Migawka ręczna",
          "recovery": "Migawka odzyskiwania",
          "pre_import": "Przed importem",
          "scheduled": "Migawka zaplanowana"
        }
      },
      "pushServices": {
        "title": "Usługi push",
        "description": "Jak alerty z chmury docierają do telefonów, gdy RUBISE nie jest połączony z Home Assistant. Każdy telefon wybiera w Ustawienia > Zaawansowane > Gotowość wysyłania > Usługa push. Alerty są szyfrowane od końca do końca, niezależnie od usługi, która je przenosi.",
        "saved": "Zapisano. Telefony mogą teraz wybrać projekt Firebase tego domu.",
        "removed": "Usunięto. Telefony, które go używają, wracają do Tylko lokalnie, dopóki nie wybiorą innej usługi.",
        "updated": "Zaktualizowano.",
        "service": {
          "rubiseCloud": "Chmura RUBISE",
          "homeFirebase": "Projekt Firebase tego domu",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Tylko lokalnie"
        },
        "homeFirebase": {
          "title": "Projekt Firebase tego domu",
          "description": "Home Assistant wysyła alerty przez Twój własny projekt Firebase, bez bramki RUBISE pośrodku. Przenosi je nadal Google.",
          "project": "Projekt",
          "sender": "Wysyła jako",
          "remove": "Usuń",
          "keyWarning": "Klucz konta usługi może wysyłać powiadomienia w imieniu Twojego projektu. Home Assistant przechowuje go prywatnie, nigdy go więcej nie pokazuje i nie dołącza do kopii zapasowych.",
          "keyFile": "Klucz konta usługi (JSON)",
          "clientFile": "google-services.json",
          "save": "Użyj tego projektu"
        },
        "unifiedpush": {
          "title": "Zezwól na UnifiedPush",
          "description": "Telefony mogą używać dystrybutora UnifiedPush, takiego jak ntfy, więc alertów nie przenosi żadna usługa Google. Jego adres musi używać https."
        },
        "phones": {
          "title": "Telefony",
          "unavailable": "niedostępne w tym domu"
        },
        "errors": {
          "projectMismatch": "Oba pliki należą do różnych projektów Firebase.",
          "keyInvalid": "To nie jest plik klucza konta usługi Firebase.",
          "clientInvalid": "Ten google-services.json nie zawiera aplikacji Android dla eu.rubise.homealarm.",
          "keyRefused": "Google odrzucił ten klucz. Sprawdź, czy jest nadal aktywny i może wysyłać przez Firebase Cloud Messaging.",
          "googleUnreachable": "Google nie mógł sprawdzić tego klucza, więc nic nie zmieniono. Sprawdź połączenie Home Assistant z internetem i spróbuj ponownie.",
          "failed": "Nie udało się zmienić usług push. Spróbuj ponownie.",
          "filesRequired": "Wybierz oba pliki.",
          "fileTooLarge": "Te pliki nigdy nie są większe niż 64 KB.",
          "notJson": "Jeden z plików nie jest prawidłowym JSON."
        }
      },
      "safetyDisclaimer": "Informacja o bezpieczeństwie",
      "disclaimerAccepted": "Zaakceptowano {{date}} (wersja {{version}})",
      "disclaimerNotAccepted": "Jeszcze nie zaakceptowano — przejrzyj ją w Ustawienia › Naprawy"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Zintegrowane czujniki RF, parowanie i diagnostyka",
      "disabledNotice": "Zintegrowany RF Bridge jest wyłączony. Nadal możesz tu przeglądać dane rejestru i diagnostykę, ale parowanie i akcje odbioru na żywo pozostają zablokowane, dopóki nie włączysz go w Ustawieniach RF Bridge.",
      "refreshed": "Odświeżono dane RF Bridge.",
      "views": {
        "overview": "Przegląd",
        "pairing": "Parowanie",
        "sensors": "Czujniki",
        "importExport": "Import / Eksport",
        "diagnostics": "Diagnostyka",
        "help": "Pomoc",
        "settings": "Ustawienia"
      },
      "navSections": "Sekcje RF Bridge",
      "startPairing": "Rozpocznij parowanie",
      "refreshSensors": "Odśwież czujniki",
      "exportSensors": "Eksportuj czujniki",
      "downloadDiagnostics": "Pobierz diagnostykę",
      "openLiveView": "Otwórz widok na żywo",
      "notices": {
        "liveOpened": "Otwarto aktywność czujników na żywo.",
        "liveEnabled": "Włączono aktywność czujników na żywo.",
        "livePaused": "Wstrzymano aktywność czujników na żywo.",
        "liveClosed": "Zamknięto aktywność czujników na żywo.",
        "liveRefreshed": "Odświeżono aktywność czujników na żywo.",
        "pairingStarted": "Rozpoczęto okno parowania{{suffix}}.",
        "manualCreated": "Ręczny czujnik utworzono jako {{sensorId}}.",
        "metadataUpdated": "Zaktualizowano metadane czujnika.",
        "resetDone": "{{name}} zresetowano w trybie {{mode}}.",
        "codesUpdated": "Zaktualizowano kody.",
        "codesUpdatedResetRecommended": "Zaktualizowano kody. Przy istotnych zmianach podpisu zalecany jest reset uczenia.",
        "importFileLoaded": "Wczytano plik importu {{name}}. Zweryfikuj go przed zastosowaniem.",
        "invalidJson": "Wybrany plik nie jest prawidłowym JSON.",
        "chooseImportFile": "Najpierw wybierz plik importu.",
        "importPreviewUpdated": "Zaktualizowano podgląd importu.",
        "importComplete": "Import zakończony. Dodano: {{added}}, zastąpiono: {{replaced}}, pominięto: {{skipped}}.",
        "noExistingSignatureMatch": "Brak dopasowania do istniejącego podpisu",
        "exactSignatureMatch": "Dokładnie taki podpis już istnieje{{suffix}}",
        "overlappingSignatureMatch": "Istnieje nakładający się podpis{{suffix}}",
        "onSensor": " w: {{name}}",
        "anomalyUpdated": "Zaktualizowano anomalię.",
        "anomaliesDismissed": "Odrzucono anomalie.",
        "guidedPairingSaved": "Prowadzone parowanie zapisało: {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "Usunięto {{name}} z RF Bridge. Możesz przywrócić później.",
        "resetLearningTitle": "Resetuj uczenie",
        "resetLearningAndOverrideTitle": "Resetuj uczenie i wyczyść nadpisanie",
        "resetLearningMessage": "To zachowuje przynależność i typ użytkownika, ale czyści poznany stan działania.",
        "resetLearningAndOverrideMessage": "To zachowuje przynależność, ale czyści poznany stan działania i nadpisanie typu użytkownika.",
        "deleteSensorTitle": "Usuń czujnik",
        "deleteSensorMessage": "Usunąć {{name}}? To usuwa sparowany czujnik i jego poznany model.",
        "editCodesTitle": "Edytuj sparowane kody",
        "editCodesMessage": "Zmiana sparowanych kodów może zakłócić rozpoznawanie, unieważnić poznane zachowanie i może wymagać resetu uczenia.",
        "editCodesAcknowledge": "Rozumiem, że może to zakłócić rozpoznawanie",
        "fullReplaceTitle": "Import z pełnym zastąpieniem",
        "fullReplaceMessage": "To zastąpi bieżący zestaw czujników zaimportowanymi czujnikami.",
        "replaceAll": "Zastąp wszystko",
        "replaceAllTyped": "ZASTĄP WSZYSTKO",
        "currentSensors": "Bieżące czujniki: {{count}}",
        "currentSensors_one": "Bieżące czujniki: {{count}}",
        "currentSensors_few": "Bieżące czujniki: {{count}}",
        "currentSensors_many": "Bieżące czujniki: {{count}}",
        "incomingSensors": "Przychodzące czujniki: {{count}}",
        "incomingSensors_one": "Przychodzące czujniki: {{count}}",
        "incomingSensors_few": "Przychodzące czujniki: {{count}}",
        "incomingSensors_many": "Przychodzące czujniki: {{count}}",
        "replaceConflictsTitle": "Zastąp czujniki w konflikcie",
        "replaceConflictsMessage": "To może nadpisać istniejące czujniki, które mają z importem nakładające się podpisy.",
        "applyImport": "Zastosuj import",
        "sensorId": "Identyfikator czujnika: {{id}}",
        "type": "Typ: {{type}}",
        "signature": "Podpis: {{signature}}",
        "currentSignature": "Bieżący podpis: {{signature}}",
        "typeToContinue": "Wpisz {{value}}, aby kontynuować",
        "lifecycleDone": "Akcja cyklu życia czujnika RF zakończona: {{action}}.",
        "lifecycleForget": "Zapomnij odfiltrowanie",
        "lifecycleIrreversibleMessage": "Ta akcja nie może automatycznie przywrócić poprzedniej konfiguracji RF.",
        "lifecyclePreviewFailed": "Podgląd cyklu życia RF Bridge nie powiódł się",
        "lifecyclePurge": "Usuń konfigurację trwale",
        "lifecycleRestore": "Przywróć jako wyłączone",
        "lifecycleRestoreMessage": "Pochodne wpisy RUBISE zostaną utworzone ponownie bez uprawnień wyzwalania.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Podsumowanie systemu",
        "systemSummaryDescription": "Bieżący spis RF Bridge i pokrycie rozpoznawania.",
        "pairedSensors": "Sparowane czujniki",
        "manualOverrides": "Ręczne nadpisania",
        "sensorsWithWarnings": "Czujniki z ostrzeżeniami",
        "pairingStatus": "Stan parowania",
        "pairingStatusDescription": "Bieżący stan parowania i ostatni wynik.",
        "pairingIdle": "Parowanie bezczynne",
        "recentActivitySnapshot": "Migawka ostatniej aktywności",
        "recentActivityDescription": "Ostatnio widziane czujniki z najnowszego odświeżenia.",
        "noRecentActivity": "Brak migawki ostatniej aktywności",
        "liveViewHint": "Użyj Czujniki > Widok na żywo, aby monitorować aktywność czujników w czasie rzeczywistym.",
        "sensorHealth": "Stan czujników / ostrzeżenia",
        "sensorHealthDescription": "Otwórz grupy ostrzeżeń i czujniki wymagające przeglądu.",
        "diagnosticsHint": "Zaawansowane szczegóły anomalii i uczenia są dostępne w Diagnostyce.",
        "quickActions": {
          "title": "Szybkie akcje",
          "description": "Typowe akcje konserwacji RF Bridge.",
          "pair": {
            "title": "Sparuj czujnik",
            "description": "Otwórz okno parowania i naucz się nowego czujnika RF."
          },
          "sensors": {
            "title": "Przejrzyj czujniki",
            "description": "Szukaj, sprawdzaj i zarządzaj sparowanymi czujnikami RF."
          },
          "importExport": {
            "title": "Kopia zapasowa lub przywracanie",
            "description": "Wyeksportuj sparowane czujniki RF lub zweryfikuj plik importu."
          },
          "diagnostics": {
            "title": "Diagnostyka",
            "description": "Przejrzyj ostrzeżenia i pobierz diagnostykę RF Bridge."
          }
        },
        "quickActionsDescription": "Typowe akcje konserwacji RF Bridge.",
        "remaining": "Pozostało {{seconds}} s",
        "status": {
          "title": "Stan RF Bridge",
          "description": "Bieżący spis RF Bridge i pokrycie rozpoznawania."
        },
        "runtime": "Środowisko",
        "recentActivityCount": "Ostatnia aktywność",
        "warnings": {
          "title": "Ostrzeżenia"
        },
        "recentActivity": {
          "title": "Migawka ostatniej aktywności",
          "description": "Ostatnio widziane czujniki z najnowszego odświeżenia.",
          "emptyTitle": "Brak migawki ostatniej aktywności",
          "emptyDescription": "Użyj Czujniki > Widok na żywo, aby monitorować aktywność czujników w czasie rzeczywistym."
        },
        "noWarnings": "Brak ostrzeżeń czujników RF Bridge.",
        "warningGroups": {
          "mappingPending": "Otwarte/zamknięte jeszcze nieznane",
          "modeBlocked": "Zablokowane przez tryb",
          "suppressed": "Odfiltrowane",
          "needsReview": "Wymaga przeglądu",
          "noTriggerAnchor": "Brak kotwicy wyzwalacza",
          "anomaly": "Anomalia",
          "override": "Nadpisanie",
          "sliceEmpty": "Pusty wycinek",
          "codeEvidence": "Dowody kodów"
        }
      },
      "live": {
        "title": "Aktywność czujników na żywo",
        "description": "Trafienia czujników w czasie rzeczywistym, gdy ta szuflada jest otwarta.",
        "emptyTitle": "Brak jeszcze aktywności czujników na żywo",
        "emptyDescription": "Wyzwól czujnik, gdy ta szuflada jest otwarta, aby zobaczyć tu aktywność."
      },
      "importExport": {
        "exportTitle": "Eksport",
        "exportDescription": "Pobierz bieżące sparowane czujniki lub migawkę diagnostyczną.",
        "exportSensors": "Eksportuj czujniki",
        "downloadDiagnostics": "Pobierz diagnostykę",
        "importTitle": "Import",
        "importDescription": "Wybierz plik JSON z czujnikami i zweryfikuj go przed zastosowaniem.",
        "chooseJson": "Wybierz JSON z czujnikami",
        "validateImport": "Zweryfikuj import",
        "previewTitle": "Podgląd / zastosowanie",
        "previewDescription": "Przejrzyj przychodzące zmiany i wybierz sposób ich zastosowania.",
        "safe": "Bezpieczne",
        "duplicates": "Duplikaty",
        "conflicts": "Konflikty",
        "addSafe": "Dodaj bezpiecznie",
        "replaceConflicts": "Zastąp konflikty",
        "fullReplace": "Pełne zastąpienie",
        "fullReplaceWarning": "Pełne zastąpienie usuwa istniejące czujniki i zastępuje je.",
        "applyImport": "Zastosuj import",
        "noPreviewTitle": "Brak jeszcze podglądu importu",
        "noPreviewDescription": "Wybierz plik i zweryfikuj go, aby zobaczyć podgląd zmian.",
        "table": {
          "nameId": "Nazwa / ID",
          "type": "Typ",
          "action": "Akcja",
          "reason": "Powód"
        },
        "backup": {
          "title": "Kopia zapasowa",
          "description": "Wyeksportuj sparowane czujniki RF lub pobierz migawkę diagnostyczną."
        },
        "restore": {
          "title": "Przywracanie",
          "description": "Wybierz plik JSON z czujnikami i zweryfikuj go przed zastosowaniem zmian."
        },
        "noPreview": "Brak jeszcze podglądu importu."
      },
      "diagnostics": {
        "emptyTitle": "Nie wczytano diagnostyki",
        "emptyDescription": "Użyj odświeżenia lub pobrania, aby wczytać najnowszą migawkę diagnostyczną.",
        "snapshotSummary": "Podsumowanie migawki",
        "snapshotDescription": "Środowisko Home Assistant i sumy migawki RF Bridge.",
        "generated": "Wygenerowano",
        "haVersion": "Wersja HA",
        "python": "Python",
        "timeZone": "Strefa czasowa",
        "totalSensors": "Wszystkie czujniki",
        "uniqueCodes": "Unikalne kody RF",
        "dominantCodes": {
          "title": "Dominujące kody RF"
        },
        "sensorSummary": "Podsumowanie diagnostyki czujników",
        "sensorSummaryDescription": "Sparowane czujniki z bieżącymi grupami ostrzeżeń.",
        "anomalies": "Anomalie",
        "codeEvidence": "Dowody kodów",
        "sliceEmpty": "Pusty wycinek",
        "downloadTitle": "Pobieranie / surowa diagnostyka",
        "downloadDescription": "Pobierz migawkę lub sprawdź surowe dane diagnostyczne.",
        "downloadJson": "Pobierz JSON diagnostyki",
        "rawJson": "Surowy JSON diagnostyki",
        "snapshot": {
          "title": "Podsumowanie migawki"
        },
        "warnings": {
          "title": "Ostrzeżenia czujników"
        },
        "dominantCodesDescription": "Najczęściej obserwowane kody RF w bieżącej migawce diagnostycznej.",
        "noDominantCodes": "Brak dominujących kodów RF w tej migawce.",
        "showingTopCodes": "Pokazano najczęstsze kody RF.",
        "anomalyReview": {
          "title": "Przegląd anomalii",
          "description": "Przejrzyj kody RF, które wyglądają na powiązane ze sparowanymi czujnikami, ale nie są zaufanymi kodami wyzwalającymi.",
          "empty": "Brak nierozstrzygniętych anomalii RF.",
          "unresolved": "Nierozstrzygnięte",
          "associated": "Powiązane",
          "dismissed": "Odrzucone",
          "doesNotTrigger": "Nie wyzwala alarmu",
          "associateNonTriggering": "Powiąż jako niewyzwalający",
          "dismiss": "Odrzuć",
          "restore": "Przywróć",
          "unassociate": "Usuń powiązanie",
          "markAsBattery": "Oznacz jako baterię",
          "markAsTamper": "Oznacz jako sabotaż",
          "autoEvidenceNote": "Dowody automatyczne tylko oznaczają możliwe kody towarzyszące lub stanu. Rodzaj sabotażu lub stanu trzeba potwierdzić ręcznie albo jawnym dowodem z urządzenia. RF Bridge nie potrafi wykryć słabej baterii.",
          "seenInLastActivations": "Widziano w {{count}} z ostatnich {{total}} zaakceptowanych aktywacji",
          "seenInLastActivations_one": "Widziano w {{count}} z ostatnich {{total}} zaakceptowanych aktywacji",
          "seenInLastActivations_few": "Widziano w {{count}} z ostatnich {{total}} zaakceptowanych aktywacji",
          "seenInLastActivations_many": "Widziano w {{count}} z ostatnich {{total}} zaakceptowanych aktywacji"
        }
      },
      "detail": {
        "selectTitle": "Wybierz czujnik",
        "selectDescription": "Wybierz czujnik z listy, aby go tutaj sprawdzić.",
        "summary": "Podsumowanie",
        "summaryDescription": "Zarządzaj tożsamością czujnika i metadanymi nadpisania.",
        "name": "Nazwa",
        "nameHelp": "Nazwa wyświetlana w panelu",
        "userTypeOverride": "Nadpisanie typu użytkownika",
        "userTypeOverrideHelp": "Opcjonalne ręczne nadpisanie. Pozostaw nieustawione, aby zachować wnioskowane zachowanie.",
        "useInferredType": "Użyj wnioskowanego typu",
        "sensorId": "Identyfikator czujnika",
        "effectiveType": "Typ efektywny",
        "userType": "Typ użytkownika",
        "inherited": "Odziedziczony",
        "inferredType": "Typ wnioskowany",
        "managedZone": "Zarządzana strefa",
        "managedOrigin": "Zarządzane pochodzenie",
        "confidence": "Pewność",
        "created": "Utworzono",
        "saveChanges": "Zapisz zmiany",
        "resetChanges": "Cofnij zmiany",
        "alarmRouting": "Kierowanie alarmu",
        "alarmRoutingDescription": "Jak ten czujnik jest obecnie oceniany przez tor alarmu.",
        "alarmState": "Stan alarmu",
        "currentArmMode": "Bieżący tryb uzbrojenia",
        "triggerPathNow": "Aktualna ścieżka wyzwolenia",
        "blockReason": "Powód blokady",
        "noTriggerContext": "Brak aktywnego kontekstu wyzwolenia",
        "blocked": "Zablokowane",
        "notBlocked": "Niezablokowane",
        "recognition": "Rozpoznawanie",
        "recognitionDescription": "Bieżące uprawnienia wyzwalania i kondycja rozpoznawania.",
        "recognitionMode": "Tryb rozpoznawania",
        "triggerGate": "Bramka wyzwalania",
        "totalAttempts": "Łączna liczba prób",
        "recognizedBursts": "Rozpoznane wiązki",
        "suppressionRatio": "Współczynnik odfiltrowania",
        "lastSuppressedReason": "Ostatni powód odfiltrowania",
        "triggerCapableCodes": "Kody zdolne wyzwalać",
        "triggerCapableHelp": "Kody, którym wolno wyzwalać ten czujnik",
        "associatedOnlyCodes": "Kody tylko powiązane",
        "associatedOnlyHelp": "Posiadane kody, które nie są początkowymi kotwicami wyzwalania",
        "stateLearning": "Uczenie stanu",
        "stateLearningDescription": "Przedziały stanu drzwi, semantyka i dowody przejść.",
        "stateKind": "Rodzaj stanu",
        "learningStatus": "Stan uczenia",
        "semanticMapping": "Mapowanie semantyczne",
        "mappingReady": "Mapowanie gotowe",
        "mappingSource": "Źródło mapowania",
        "transitions": "Przejścia",
        "longIdleResolutions": "Rozstrzygnięcia po długiej bezczynności",
        "bucketA": "Sygnał A",
        "bucketAHelp": "Bieżący przedział stanu A",
        "bucketB": "Sygnał B",
        "bucketBHelp": "Bieżący przedział stanu B",
        "seedBucketA": "Zalążek przedziału A",
        "seedBucketAHelp": "Początkowe zalążki parowania strony A",
        "seedBucketB": "Zalążek przedziału B",
        "seedBucketBHelp": "Początkowe zalążki parowania strony B",
        "noStateTitle": "Brak trwałego modelu stanu",
        "noStateDescription": "Ten czujnik obecnie nie udostępnia trwałego modelu stanu.",
        "diagnosticsSummary": "Podsumowanie diagnostyki",
        "diagnosticsSummaryDescription": "Proste podsumowanie głębszych sygnałów działania. Pełne zestawienia są w Diagnostyce.",
        "anomaliesDetected": "Wykryte anomalie",
        "recognitionSuppressions": "Odfiltrowania rozpoznawania",
        "sliceEmptyCount": "Liczba pustych wycinków",
        "advancedDiagnostics": "Diagnostyka zaawansowana",
        "availableInDiagnostics": "Dostępne w Diagnostyce",
        "viewDiagnostics": "Zobacz diagnostykę",
        "codes": "Kody",
        "codesDescription": "Grupy kodów przynależności i wyzwalania tylko do odczytu.",
        "primarySignatureCodes": "Kody główne / podpisu",
        "primarySignatureHelp": "Główne kotwice przynależności",
        "baseline": "Linia bazowa",
        "baselineHelp": "Posiadane kody bazowe",
        "triggerCapable": "Zdolne wyzwalać",
        "triggerCapableInitialHelp": "Początkowe kotwice wyzwalania",
        "secondaryAssociated": "Dodatkowe / powiązane",
        "secondaryAssociatedHelp": "Posiadane kody niewyzwalające",
        "editPairedCodes": "Edytuj sparowane kody",
        "actionsDescription": "Bezpieczne, wrażliwe i niebezpieczne operacje konserwacji.",
        "safe": "Bezpieczne",
        "sensitive": "Wrażliwe",
        "dangerous": "Niebezpieczne",
        "saveNameType": "Zapisz nazwę/typ",
        "resetLearning": "Resetuj uczenie",
        "resetLearningAndOverride": "Resetuj uczenie i wyczyść nadpisanie",
        "deleteSensor": "Usuń czujnik",
        "openClosedOverride": "Nadpisanie otwarte / zamknięte",
        "needsBothSides": "Najpierw potrzebne są obie strony drzwi, A i B",
        "mappingConfidence": "Pewność {{confidence}} - {{reason}}",
        "unmapped": "niezmapowane",
        "swap": "Zamień",
        "automatic": "Automatycznie",
        "lastSeen": "Ostatnio widziano",
        "primaryCodes": "Kody główne",
        "secondaryCodes": "Kody dodatkowe",
        "acceptedValues": "Akceptowane wartości"
      },
      "codeList": {
        "none": "Brak",
        "codes": "Kody",
        "copied": "Skopiowano: {{title}}"
      },
      "signature": {
        "title": "Edytuj sparowane kody",
        "warning": "Zmiany podpisu mogą zakłócić rozpoznawanie, unieważnić poznane zachowanie i mogą później wymagać resetu uczenia.",
        "currentSignature": "Bieżący podpis",
        "currentBaseline": "Bieżąca linia bazowa",
        "currentTriggerCodes": "Bieżące kody zdolne wyzwalać",
        "proposedSignature": "Proponowany podpis",
        "added": "Dodano",
        "removed": "Usunięto",
        "validation": "Walidacja",
        "valid": "Podpis wygląda na prawidłowy",
        "invalid": "Podpis nie może być pusty",
        "likelyConflicts": "Prawdopodobne konflikty",
        "exact": "dokładny",
        "overlap": "nakładający się",
        "acknowledge": "Rozumiem, że może to zakłócić rozpoznawanie",
        "typeUpdate": "Wpisz UPDATE, aby kontynuować",
        "saveCodes": "Zapisz kody",
        "discardConfirm": "Odrzucić niezapisane zmiany podpisu?"
      },
      "time": {
        "never": "Nigdy",
        "none": "Brak",
        "noRecentActivity": "Brak ostatniej aktywności",
        "justNow": "Przed chwilą",
        "secondsAgo": "{{count}} s temu",
        "secondsAgo_one": "{{count}} s temu",
        "secondsAgo_few": "{{count}} s temu",
        "secondsAgo_many": "{{count}} s temu",
        "minutesAgo": "{{count}} min temu",
        "minutesAgo_one": "{{count}} min temu",
        "minutesAgo_few": "{{count}} min temu",
        "minutesAgo_many": "{{count}} min temu",
        "hoursAgo": "{{count}} godz. temu",
        "hoursAgo_one": "{{count}} godz. temu",
        "hoursAgo_few": "{{count}} godz. temu",
        "hoursAgo_many": "{{count}} godz. temu"
      },
      "warnings": {
        "mappingPending": {
          "label": "Otwarte/zamknięte jeszcze nieznane",
          "description": "Ten czujnik nadal wymaga przeglądu, zanim RUBISE będzie mógł w pełni sklasyfikować jego aktywność RF.",
          "effect": "Czujnik może być rozpoznany, ale część jego zachowania może jeszcze nie być zaufana.",
          "recommendedAction": "Otwórz Czujniki i przejrzyj mapowanie czujnika."
        },
        "modeBlocked": {
          "label": "Zablokowane przez tryb",
          "description": "Ten czujnik ma aktywność zablokowaną dla jednego lub kilku trybów alarmu.",
          "effect": "Aktywność może być ignorowana w trybach, w których czujnik nie może wyzwalać.",
          "recommendedAction": "Przejrzyj ustawienia trybów czujnika i przypisania stref."
        },
        "suppressed": {
          "label": "Odfiltrowane",
          "description": "Ten czujnik ma aktywność, która jest obecnie odfiltrowana przez zasady bezpieczeństwa RF Bridge.",
          "effect": "Odfiltrowana aktywność nie zostanie uznana za zaufany wyzwalacz.",
          "recommendedAction": "Otwórz Diagnostykę i przejrzyj ostatnią aktywność RF, zanim zmienisz zachowanie."
        },
        "needsReview": {
          "label": "Wymaga przeglądu",
          "description": "Ten czujnik ma poznane zachowanie lub metadane, które należy sprawdzić.",
          "effect": "RUBISE może nadal działać, ale czujnik może nie być optymalnie sklasyfikowany.",
          "recommendedAction": "Otwórz Czujniki i potwierdź typ czujnika, pomieszczenie i zachowanie wyzwalania."
        },
        "noTriggerAnchor": {
          "label": "Brak kotwicy wyzwalacza",
          "description": "RUBISE nie zidentyfikował dla tego czujnika zaufanego kodu RF zdolnego do wyzwalania.",
          "effect": "Czujnik może nie być w stanie wyzwolić alarmu, dopóki nie zostanie poznany niezawodny kod.",
          "recommendedAction": "Wyzwól czujnik normalnie lub sparuj go ponownie, aby RUBISE mógł poznać właściwy kod."
        },
        "common": {
          "whatItMeans": "Co to znaczy:",
          "effect": "Skutek:",
          "recommendedAction": "Co zrobić:"
        },
        "anomaly": {
          "label": "Anomalia",
          "description": "Ten czujnik nadaje kody RF, które nie pasują do jego normalnego poznanego zachowania.",
          "effect": "Niektóre kody mogą oznaczać sabotaż, przywrócenie, stan lub sygnały specyficzne dla urządzenia.",
          "recommendedAction": "Przejrzyj Diagnostykę i zdecyduj, czy dodatkowe kody mają pozostać tylko powiązane, czy zostać awansowane po powtarzanych dowodach."
        },
        "override": {
          "label": "Nadpisanie",
          "description": "Ten czujnik ma ręczne ustawienia, które nadpisują poznane zachowanie RF Bridge.",
          "effect": "Ręczne wybory mają pierwszeństwo przed automatycznym uczeniem.",
          "recommendedAction": "Przejrzyj czujnik, jeśli nadpisanie nie jest już potrzebne."
        },
        "sliceEmpty": {
          "label": "Pusty wycinek",
          "description": "RUBISE nie mógł wyprowadzić użytecznego wycinka aktywacji z ostatniej aktywności RF.",
          "effect": "Uczenie i diagnostyka mogą mieć mniej dowodów dla tego czujnika.",
          "recommendedAction": "Wyzwól czujnik ponownie i przejrzyj Diagnostykę, jeśli ostrzeżenie się utrzymuje."
        },
        "codeEvidence": {
          "label": "Dowody kodów",
          "description": "Ten czujnik ma dowody kodów RF, które nie są jeszcze dość mocne do automatycznego awansu.",
          "effect": "RUBISE zachowa ostrożność wobec kodu, dopóki powtarzana aktywność nie potwierdzi jego roli.",
          "recommendedAction": "Używaj czujnika normalnie i oceń, czy kod ma pozostać tylko powiązany."
        }
      },
      "status": {
        "idle": "Bezczynne",
        "success": "Powodzenie",
        "failed": "Niepowodzenie",
        "duplicate": "Duplikat",
        "latestOutcome": "Ostatni wynik parowania",
        "warning": "Ostrzeżenie",
        "review": "Wymaga przeglądu",
        "confirm": "Potwierdź"
      },
      "warningFilters": {
        "override": "Nadpisanie",
        "mapping_pending": "Otwarte/zamknięte jeszcze nieznane",
        "suppressed": "Odfiltrowane",
        "mode_blocked": "Zablokowane przez tryb",
        "unresolved": "Nierozstrzygnięte",
        "no_trigger_anchor": "Brak kotwicy wyzwalacza",
        "anomaly": "Anomalia",
        "needs_review": "Wymaga przeglądu",
        "slice_empty": "Pusty wycinek",
        "code_evidence": "Dowody kodów"
      },
      "sort": {
        "name": "Nazwa",
        "activity": "Aktywność",
        "type": "Typ",
        "created": "Utworzono"
      },
      "sensors": {
        "description": "Szukaj, filtruj i sprawdzaj sparowane czujniki.",
        "searchPlaceholder": "Szukaj nazwy, identyfikatora lub kodów",
        "type": "Typ",
        "warning": "Ostrzeżenie",
        "sort": "Sortuj",
        "liveViewOpen": "Widok na żywo otwarty",
        "resetFilters": "Zresetuj filtry",
        "filtersActive": "Filtry aktywne",
        "clearFilters": "Wyczyść filtry",
        "activeSearch": "Szukaj: {{value}}",
        "activeType": "Typ: {{value}}",
        "activeWarning": "Ostrzeżenie: {{value}}",
        "noMatch": "Żaden czujnik nie pasuje do bieżących filtrów",
        "noMatchDescription": "Spróbuj wyczyścić wyszukiwanie lub filtry ostrzeżeń.",
        "backToSensors": "Wróć do czujników",
        "empty": {
          "title": "Brak jeszcze sparowanych czujników RF",
          "description": "Rozpocznij parowanie, aby nauczyć się nowego czujnika RF: drzwi, PIR, pilota lub nieznanego."
        },
        "details": {
          "triggerCapableCodes": "Kody zdolne wyzwalać",
          "triggerCapableDescription": "Kody zaufane do aktywowania tego czujnika RF.",
          "associatedCodes": "Powiązane kody niewyzwalające",
          "associatedDescription": "Kody związane z tym czujnikiem, takie jak sabotaż, nadzór, stan lub nieznane sygnały dodatkowe. Nie wyzwalają alarmu.",
          "unresolvedAnomalies": "Nierozstrzygnięte anomalie",
          "noAssociatedCodes": "Brak powiązanych kodów niewyzwalających.",
          "noUnresolvedAnomalies": "Brak nierozstrzygniętych anomalii."
        },
        "lifecycleRemovedTitle": "Usunięte czujniki RF",
        "lifecycleRemovedBody": "RF Bridge przechowuje te rekordy, aby można je było bezpiecznie przywrócić. Przywrócone czujniki pozostają wyłączone.",
        "lifecycleSuppressedTitle": "Wyciszone sygnatury RF",
        "lifecycleSuppressedBody": "Zapomnij wyciszoną sygnaturę, aby to samo urządzenie RF można było sparować ponownie."
      },
      "pairing": {
        "control": "Sterowanie parowaniem",
        "controlDescription": "Rozpocznij okno parowania i monitoruj jego bieżący stan.",
        "window": "Okno parowania",
        "windowHelp": "Domyślnie {{defaultSeconds}} s. Możesz wybrać okno dla sesji od {{minSeconds}} s do {{maxSeconds}} s.",
        "finalizing": "Kończenie - przyjmowanie spóźnionych wiązek przez {{seconds}} s",
        "active": "Parowanie aktywne - pozostało {{remaining}} s z okna {{window}} s",
        "notRunYet": "Nie uruchomiono jeszcze parowania.",
        "manualAdd": "Ręczne dodanie czujnika",
        "manualAddDescription": "Rozwiązanie zapasowe tylko zaawansowane do dodania czujnika bezpośrednio ze znanych kodów.",
        "optionalDisplayName": "Opcjonalna nazwa wyświetlana",
        "typeOverride": "Nadpisanie typu",
        "unknownUnset": "Nieznany / nieustawiony",
        "signatureCodes": "Kody podpisu",
        "signaturePlaceholder": "Jeden kod w wierszu lub oddzielone przecinkami",
        "signatureHelp": "Dodaj tylko posiadane kody podpisu. Identyfikator czujnika jest generowany automatycznie.",
        "result": "Wynik parowania",
        "resultDescription": "Ostatni wynik parowania i posiadane grupy kodów.",
        "diagnostics": "Diagnostyka parowania",
        "diagnosticsDescription": "Wybór zwycięzcy i podsumowanie profilu parowania.",
        "summaryMode": "Tryb",
        "summaryWinnerReject": "Zwycięzca / odrzucone",
        "summaryCoverage": "Pokrycie",
        "summaryMargin": "Margines",
        "stateAnchorPrimaryCodes": "Główne kody kotwicy stanu",
        "familyAuxiliaryCodes": "Kody pomocnicze rodziny",
        "companionOnlyCodes": "Kody tylko towarzyszące",
        "rawPairingProfile": "Surowy profil parowania",
        "lastCreated": "Ostatnie parowanie utworzyło: {{sensor}}",
        "lastDuplicate": "Ostatnie parowanie pasowało do istniejącego czujnika.",
        "lastFailed": "Ostatnie parowanie nie powiodło się: {{reason}}",
        "pairedWithAuxiliary": "Sparowano z kodami pomocniczymi",
        "pairedAsDoorFamilySensor": "Sparowano jako czujnik rodziny drzwi",
        "pairedAsSimpleSensor": "Sparowano jako prosty czujnik",
        "matchedExistingSensor": "Dopasowano istniejący czujnik: {{sensor}}",
        "failedGeneric": "Parowanie nie powiodło się.",
        "openSensor": "Otwórz czujnik",
        "openExistingSensor": "Otwórz istniejący czujnik",
        "pairAnother": "Sparuj kolejny",
        "openDiagnostics": "Otwórz diagnostykę",
        "title": "Sparuj czujnik RF",
        "description": "Otwórz tymczasowe okno uczenia i wyzwól jeden czujnik RF.",
        "disabled": "Parowanie niedostępne, gdy RF Bridge jest wyłączony.",
        "status": {
          "idle": "Bezczynne",
          "listening": "Nasłuchiwanie",
          "success": "Powodzenie",
          "failed": "Niepowodzenie",
          "duplicate": "Duplikat"
        },
        "profile": {
          "title": "Co parujesz?",
          "auto": {
            "label": "Automatycznie / inteligentne wykrywanie",
            "description": "RUBISE analizuje aktywność RF i sam wybiera najlepszy model czujnika. To ustawienie domyślne, które dobrze działa dla większości czujników."
          },
          "doorContact": {
            "label": "Czujnik drzwi / kontaktron",
            "description": "Użyj dla czujników otwarty/zamknięty, takich jak drzwi, okna, bramy, szuflady lub kontaktrony. RUBISE zażąda dowodów obu stanów, zanim zapisze go jako zaufany czujnik drzwi."
          },
          "pirMotion": {
            "label": "Czujnik PIR / ruchu",
            "description": "Użyj dla czujników ruchu. RUBISE oczekuje powtarzanej aktywacji w stylu ruchu bez trwałych stanów otwarty/zamknięty."
          },
          "remoteOther": {
            "label": "Pilot / Przycisk / Inne",
            "description": "Użyj dla pilotów, przycisków paniki, dzwonków do drzwi, czujników jednorazowych lub nieznanych urządzeń RF. RUBISE nie będzie traktować tego jako czujnika drzwi/kontaktronu, chyba że później to przejrzysz."
          }
        },
        "instructions": {
          "auto": "Użyj istniejącej automatycznej logiki parowania. Najlepsze, gdy nie jesteś pewien lub gdy czujnik ma nietypowe zachowanie RF.",
          "doorContact": "Dla czujników drzwi/kontaktronów wykonaj podczas parowania 3 pełne cykle otwarcia/zamknięcia. Między ruchami odczekaj 2–3 sekundy, aby RUBISE wyraźnie rozdzielił stany.\n\nPrzykład:\nOtwórz -> czekaj 2-3 s -> Zamknij -> czekaj 2-3 s -> Otwórz -> czekaj 2-3 s -> Zamknij -> czekaj 2-3 s -> Otwórz -> czekaj 2-3 s -> Zamknij\n\nNie paruj czujnika drzwi, używając tylko jednego ruchu. RUBISE potrzebuje obu stanów, aby bezpiecznie używać go jako czujnika drzwi/kontaktronu.",
          "pirMotion": "Wyzwól czujnik ruchu kilka razy podczas parowania. Jeśli czujnik ma przerwę, odczekaj kilka sekund między wyzwoleniami.",
          "remoteOther": "Użyj tego dla pilotów, przycisków, dzwonków do drzwi, przycisków paniki lub urządzeń RF, które nie reprezentują trwałego stanu otwarty/zamknięty."
        },
        "lastNeedsReview": "Ostatnie parowanie wymaga przeglądu: {{reason}}",
        "confirm": {
          "title": "Znaleziono nowy czujnik RF",
          "detectedType": "Wykryty typ",
          "expectedProfile": "Oczekiwany profil",
          "triggerCapableCodes": "Kody zdolne wyzwalać",
          "nonTriggeringCodes": "Kody tylko powiązane / niewyzwalające",
          "stateMapping": "Mapowanie stanu otwarty/zamknięty",
          "warnings": "Ostrzeżenia"
        },
        "review": {
          "title": "Parowanie wymaga przeglądu"
        },
        "validation": {
          "autoMode": "Tryb automatyczny zachował dotychczasowe zachowanie parowania.",
          "guidedConfirmRequired": "Przejrzyj wykryty czujnik RF, zanim go zapiszesz.",
          "doorTwoStateConfirmed": "Parowanie drzwi/kontaktronu znalazło wiarygodne dowody obu stanów.",
          "pirStatelessTriggerConfirmed": "Parowanie w stylu ruchu znalazło wiarygodne dowody wyzwolenia.",
          "remoteStatelessTriggerConfirmed": "Parowanie pilota/przycisku znalazło wiarygodne dowody wyzwolenia.",
          "doorMissingSecondState": "Parowanie drzwi niekompletne. RUBISE wykrył tylko jeden wiarygodny stan drzwi, więc nie zapisano go jako zaufanego czujnika drzwi/kontaktronu.",
          "doorSemanticMappingAmbiguous": "Mapowanie stanu drzwi jest niejednoznaczne. Potwierdź strony otwarty/zamknięty, zanim zaufasz temu jako czujnikowi drzwi/kontaktronowi.",
          "doorSecondSideOnlyAnomaly": "Druga strona drzwi pojawiła się tylko jako anomalia lub dowód niewyzwalający.",
          "doorNoTriggerAnchor": "Parowanie drzwi nie znalazło kodu kotwicy zdolnego do wyzwalania.",
          "pirLooksTwoState": "To wygląda bardziej na czujnik drzwi/kontaktron niż na czujnik ruchu PIR.",
          "pirNoReliableTrigger": "Parowanie PIR nie znalazło wiarygodnego kodu wyzwalającego.",
          "remoteLooksTwoState": "To wygląda bardziej na czujnik drzwi/kontaktron niż na pilota/przycisk.",
          "ownerConflict": "Parowanie znalazło kody, które wydają się należeć do innego czujnika.",
          "duplicateSensor": "Parowanie pasowało do istniejącego czujnika.",
          "notEnoughEvidence": "Parowanie nie zebrało dość wiarygodnych dowodów RF."
        },
        "actions": {
          "tryAgain": "Spróbuj sparować ponownie",
          "saveAsUnknown": "Zapisz jako nieznany czujnik / bez stanu",
          "saveForReview": "Zapisz tylko do przeglądu",
          "confirmSave": "Potwierdź zapis",
          "saveAsPirAnyway": "Zapisz mimo to jako PIR",
          "saveAsRemoteAnyway": "Zapisz mimo to jako pilot/przycisk"
        },
        "lastPendingConfirmation": "Ostatnie parowanie jest gotowe do potwierdzenia: {{reason}}",
        "sharedCodesWarning": "Używane też przez inny czujnik: {{codes}}. Te kody nigdy nie wyzwalają tego czujnika.",
        "openSettings": "Otwórz ustawienia RF",
        "signalsHeard": "Odebrane sygnały: {{count}}",
        "failure": {
          "noSignal": "RUBISE nie odebrał żadnego sygnału. Sprawdź, czy moduł RF jest online, przysuń czujnik bliżej i spróbuj ponownie.",
          "tooFew": "RUBISE nie odebrał wystarczającej liczby wyraźnych sygnałów. Wyzwól czujnik 3 lub 4 razy co kilka sekund i spróbuj ponownie."
        },
        "doorNow": {
          "question": "Czy drzwi są teraz otwarte, czy zamknięte?",
          "help": "Dzięki temu RUBISE wie, który sygnał oznacza otwarcie, więc zamknięcie drzwi nigdy nie będzie wyglądać jak otwarcie.",
          "notSure": "Nie wiem",
          "savedOpen": "Zapisano: drzwi są otwarte.",
          "savedClosed": "Zapisano: drzwi są zamknięte."
        }
      },
      "actions": {
        "startPairing": "Rozpocznij parowanie",
        "openSensors": "Otwórz czujniki",
        "openImportExport": "Otwórz import / eksport",
        "openDiagnostics": "Otwórz diagnostykę",
        "openLiveView": "Otwórz widok na żywo",
        "openSystemSettings": "Otwórz ustawienia RF Bridge",
        "openDiagnosticsFiltered": "Otwórz Diagnostykę",
        "openSensorsFiltered": "Otwórz Czujniki",
        "openSensor": "Otwórz czujnik",
        "dismissAllAnomalies": "Odrzuć wszystkie anomalie",
        "openSettings": "Otwórz ustawienia"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Udostępniaj czujniki binarne RF Bridge",
          "description": "Utwórz encje binary_sensor Home Assistant dla zintegrowanych czujników RF Bridge. Wyłącz to, jeśli chcesz, aby RUBISE zarządzał czujnikami RF tylko wewnętrznie.",
          "warningDuplicateAvoidance": "Czujniki RF Bridge w obu przypadkach pozostają zarządzane na karcie RF Bridge. Wyłącz udostępnianie, aby uniknąć zduplikowanych wierszy binary_sensor w Home Assistant."
        },
        "title": "Ustawienia RF Bridge",
        "status": {
          "title": "Stan środowiska",
          "description": "Stan tylko do odczytu dla zintegrowanego środowiska, emisji zewnętrznych zdarzeń zgodności, sparowanych czujników i zachowanych wiązek."
        },
        "pairing": {
          "title": "Parowanie i przechowywanie",
          "description": "Dostrój okno uczenia, okres bezpieczeństwa dla spóźnionych wiązek i pojemność wiązek diagnostycznych."
        },
        "runtime": {
          "title": "Środowisko i integracje zewnętrzne",
          "description": "Steruj zintegrowanym odbiorem, emisją zewnętrznych zdarzeń zgodności i opcjonalnymi encjami Home Assistant."
        },
        "description": "Skonfiguruj zintegrowany odbiór RF, emisję zewnętrznych zdarzeń zgodności, okna parowania i pojemność zachowywanej diagnostyki."
      },
      "disabled": {
        "title": "RF Bridge jest wyłączony",
        "description": "Zapisane czujniki RF i diagnostyka pozostają dostępne. Parowanie i odbiór na żywo wymagają włączenia zintegrowanego środowiska RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Słaba bateria",
        "tamper": "Sabotaż",
        "supervision": "Nadzór",
        "status": "Kod stanu",
        "unknownSecondary": "Nieznany kod dodatkowy",
        "other": "Inny kod",
        "associated": "Kod powiązany",
        "trigger": "Kod wyzwalający",
        "unknownCompanion": "Nieznany kod towarzyszący",
        "possibleCompanion": "Możliwy kod towarzyszący",
        "possibleStatusCompanion": "Możliwy kod stanu / towarzyszący",
        "possibleBatteryStatusCompanion": "Możliwy kod baterii/stanu towarzyszący",
        "possibleTamperStatusCompanion": "Możliwy kod sabotażu/stanu towarzyszący"
      },
      "help": {
        "actions": {
          "openPairing": "Otwórz Parowanie",
          "openSensors": "Otwórz Czujniki",
          "openDiagnostics": "Otwórz Diagnostykę",
          "openSystem": "Otwórz ustawienia Systemu",
          "openImportExport": "Otwórz Import / Eksport"
        },
        "registry": {
          "services": "Usługi RF Bridge",
          "sensorTypes": "Zarządzane typy czujników RF",
          "warningCategories": "Kategorie ostrzeżeń diagnostycznych",
          "compatibilityEvents": "Opcjonalne zdarzenia zgodności",
          "anomalyActions": "Dostępne akcje przeglądu anomalii",
          "pairingProfiles": "Profile parowania obsługiwane w tej wersji"
        },
        "sections": {
          "setup": {
            "title": "Konfiguracja początkowa",
            "points": {
              "1": "Podłącz i zweryfikuj odbiornik lub most ESPHome w Home Assistant.",
              "2": "Włącz Zintegrowany RF Bridge w ustawieniach Systemu.",
              "3": "Zdecyduj, czy zdarzenia zgodności samodzielnej mają być odbierane podczas migracji.",
              "4": "Unikaj uruchamiania zduplikowanych rozstrzygających torów, które przyjmują tę samą ramkę dwa razy.",
              "5": "Otwórz Diagnostykę i potwierdź, że obserwacje docierają, zanim zaczniesz parowanie."
            },
            "summary": "Włącz jedno rozstrzygające środowisko i sprawdź czysty odbiór RF.",
            "intro": "Zacznij od odbioru sprzętowego, potem włącz zintegrowany menedżer i dopiero potem paruj czujniki alarmu."
          },
          "pairing": {
            "title": "Przewodnik parowania",
            "points": {
              "1": "Kontaktron drzwi: zacznij przy zamkniętych, uruchom parowanie kontaktronu drzwi, a potem kilka razy otwórz i zamknij.",
              "2": "PIR: poczekaj, aż się ustabilizuje, uruchom parowanie czujnika ruchu PIR, a potem wywołaj kilka oddzielnych aktywacji ruchu.",
              "3": "Pilot: uruchom parowanie Pilot / Inne i wielokrotnie naciskaj tylko zamierzony przycisk.",
              "4": "Przed potwierdzeniem przejrzyj główne kody wyzwalające i dowody dodatkowe/stanu.",
              "5": "Zduplikowany podpis jest odrzucany, ponieważ jedna tożsamość RF nie może bezpiecznie należeć do dwóch wpisów.",
              "6": "Jeśli przechwycenie jest zaszumione lub niejednoznaczne, anuluj i powtórz zamiast wymuszać mapowanie."
            },
            "summary": "Przechwytuj celowe, powtarzane czynności fizyczne w ograniczonym oknie parowania.",
            "intro": "Paruj jedno urządzenie naraz w cichym środowisku RF i użyj pasującego profilu."
          },
          "troubleshooting": {
            "title": "Rozwiązywanie problemów",
            "summary": "Szukaj usterek, sprawdzając po kolei transport, przynależność, uczenie i zasady.",
            "points": {
              "1": "Brak aktywności: sprawdź zasilanie odbiornika, logi, częstotliwość, obsługę protokołu, antenę i konfigurację odbioru.",
              "2": "Parowanie nic nie znajduje: podejdź bliżej, zwiększ liczbę celowych powtórzeń i ogranicz pobliski ruch RF.",
              "3": "Duplikat odrzucony: znajdź istniejącego właściciela zamiast tworzyć drugi wpis.",
              "4": "Rozpoznane, ale bez alarmu: sprawdź uprawnienia wyzwalania, stan włączenia czujnika, strefę, tryb i bieżący stan alarmu.",
              "5": "Zły stan otwarte/zamknięte: powtórz czyste testy kierunkowe i przejrzyj dowody mapowania.",
              "6": "Zbyt wiele anomalii: sprawdź szum odbiornika i rozmieszczenie sprzętu, zanim ręcznie sklasyfikujesz kody."
            },
            "intro": "Zacznij od odbiornika i przechodź dalej przez tor, zamiast zmieniać kilka ustawień naraz."
          },
          "esphome": {
            "title": "Relacja z ESPHome",
            "points": {
              "1": "Użyj udokumentowanej usługi odbioru RF RUBISE lub obsługiwanego mostu zdarzeń.",
              "2": "Przechowuj sekrety w konfiguracji ESPHome/Home Assistant, nigdy w diagnostyce RF ani eksportach.",
              "3": "Zweryfikuj wygenerowany YAML ESPHome przed wgraniem i przetestuj odbiór przed włączeniem stref alarmu."
            },
            "summary": "ESPHome może przenosić obserwacje RF; RUBISE pozostaje organem rozpoznawania.",
            "intro": "Odbiornik ESPHome może udostępniać przechwycone dane Home Assistant i RUBISE, nie podejmując decyzji alarmowych."
          },
          "what": {
            "title": "Co robi RF Bridge",
            "summary": "Podłącz popularne czujniki 433 MHz do zarządzanego toru alarmu RUBISE.",
            "points": {
              "1": "Używaj go dla zgodnych kontaktronów drzwi, czujników ruchu PIR, pilotów i podobnych jednokierunkowych urządzeń RF.",
              "2": "RF często jest nieuwierzytelnione i jednokierunkowe. Traktuj je jako wejście alarmu, a nie dowód tożsamości.",
              "3": "RF Bridge nie zastępuje użytkowników, stref, trybów, Menedżera czujników ani maszyny stanów alarmu."
            },
            "intro": "Zintegrowany RF Bridge odbiera obserwacje radiowe, grupuje wiązki, rozpoznaje sparowane urządzenia i emituje znormalizowaną aktywność czujników."
          },
          "sensorManagement": {
            "title": "Zarządzanie czujnikami RF",
            "points": {
              "1": "Wpis sparowanego czujnika RF przechowuje metadane rozpoznawania i uczenia.",
              "2": "Wpis Menedżera czujników kontroluje nazwę, typ, stan włączenia, strefę i zachowanie alarmu.",
              "3": "Opcjonalny binary_sensor Home Assistant to wygodna projekcja, a nie źródło prawdy RF.",
              "4": "Usunięcie lub wyłączenie jednej warstwy nie oznacza, że usunięto każdą inną warstwę."
            },
            "summary": "Znaj różnicę między sparowanymi wpisami RF, zarządzanymi czujnikami i encjami HA.",
            "intro": "Rejestr RF Bridge posiada tożsamość radiową; Menedżer czujników posiada konfigurację widoczną dla alarmu."
          },
          "edgeCases": {
            "title": "Ważne przypadki brzegowe",
            "points": {
              "1": "Jedna fizyczna czynność zwykle tworzy wiele zduplikowanych ramek; filtrowanie wiązek jest oczekiwane.",
              "2": "Ramki baterii lub nadzoru mogą pojawiać się bez czynności użytkownika.",
              "3": "Utracona ramka zamknięcia może pozostawić stan kontaktronu nieaktualnym do następnej obserwacji.",
              "4": "Dwóm urządzeniom z nakładającymi się identyfikatorami nie wolno przypisywać sprzecznej przynależności.",
              "5": "Zagłuszanie, powtórzenia, zakłócenia lub rozładowana bateria mogą uniemożliwić niezawodny odbiór."
            },
            "intro": "Proste urządzenia RF mają realne ograniczenia, których konfiguracja nie usunie całkowicie.",
            "summary": "Uwzględnij zduplikowane ramki, komunikaty baterii, zakłócenia i niepewność stanu przy łączności jednokierunkowej."
          },
          "security": {
            "title": "Bezpieczeństwo i prywatność",
            "points": {
              "1": "Nie używaj pilota ani czujnika RF jako jedynego czynnika tożsamości przy wrażliwym zatwierdzaniu rozbrojenia.",
              "2": "Używaj kodu PIN, tagu lub innych zarządzanych poświadczeń przez zwykły tor autoryzacji RUBISE.",
              "3": "Nigdy nie publikuj surowych kodów RF, poświadczeń, kodów PIN ani podpisów domu w zrzutach ekranu lub publicznych logach.",
              "4": "Ogranicz ekspozycję zdarzeń zgodności i chroń Home Assistant, MQTT, ESPHome oraz dostęp sieciowy.",
              "5": "Miej przetestowaną kopię zapasową i przejrzyj nietypową aktywność RF, zanim zaufasz nowym mapowaniom."
            },
            "intro": "Większość tanich czujników 433 MHz nie zapewnia silnego uwierzytelniania ani poufności.",
            "summary": "Traktuj RF jako obserwowalne, powtarzalne wejście i nie pokazuj wrażliwych dowodów w zwykłym interfejsie."
          },
          "frequency": {
            "title": "Zgodność 433 MHz",
            "summary": "Sama częstotliwość nie gwarantuje zgodności protokołu.",
            "points": {
              "1": "Przed zakupem sprzętu potwierdź częstotliwość urządzenia i lokalne przepisy radiowe.",
              "2": "Produkty szyfrowane, z kodem zmiennym, dwukierunkowe lub własnościowe mogą nie dać się nauczyć.",
              "3": "Zasięg zależy od anten, ścian, zakłóceń, baterii i rozmieszczenia odbiornika."
            },
            "intro": "Odbiornik musi obsługiwać modulację i protokół, które wytwarza fizyczny czujnik."
          },
          "zonesModes": {
            "title": "Strefy i tryby uzbrojenia",
            "points": {
              "1": "Po sparowaniu przypisz zarządzany czujnik do zamierzonej strefy.",
              "2": "Świadomie uwzględnij lub wyłącz tę strefę w każdym trybie uzbrojenia.",
              "3": "Użyj aktywności na żywo i kontrolowanego testu uzbrojenia, aby zweryfikować całą ścieżkę."
            },
            "summary": "Najpierw następuje rozpoznanie; bieżące zasady alarmu decydują o skutku.",
            "intro": "Prawidłowa aktywacja RF może być celowo zablokowana przez konfigurację stref i trybów."
          },
          "architecture": {
            "title": "Jak dane docierają do RUBISE",
            "intro": "RUBISE oddziela transport radiowy od rozpoznawania i autoryzacji alarmu.",
            "points": {
              "1": "Odbiornik przechwytuje ramkę, a zaufana integracja przekazuje znormalizowaną obserwację.",
              "2": "RF Bridge grupuje powtarzane ramki w wiązki i dopasowuje je do posiadanego sparowanego czujnika.",
              "3": "Rozpoznane zdarzenie trafia do Menedżera czujników, gdzie stosowane są zasady stref i trybów.",
              "4": "Surowe ramki RF nie mogą bezpośrednio wywoływać przejść alarmu ani omijać zarządzanego toru czujników."
            },
            "summary": "Odbiornik do ESPHome lub integracji, potem rozpoznawanie, Menedżer czujników i logika alarmu."
          },
          "testing": {
            "title": "Lista kontrolna bezpiecznego testowania",
            "points": {
              "1": "Pozostaw alarm rozbrojony i potwierdź, że odbiornik widzi fizyczne urządzenie.",
              "2": "Sparuj jedno urządzenie i zweryfikuj jego nazwę, typ i przynależność podpisu.",
              "3": "Użyj aktywności na żywo, aby przetestować każdy zamierzony stan lub aktywację ruchu.",
              "4": "Potwierdź, że ruch towarzyszący/stanu nie jest oznaczony jako zdolny do wyzwalania.",
              "5": "Przypisz właściwą strefę i sprawdź jej uwzględnienie w zamierzonym trybie uzbrojenia.",
              "6": "Przeprowadź kontrolowany test uzbrojenia, mając pod ręką upoważnioną metodę rozbrojenia."
            },
            "intro": "Samo udane przechwycenie radiowe nie jest testem alarmu od końca do końca.",
            "summary": "Weryfikuj odbiór, rozpoznawanie, zasady i zachowanie alarmu, warstwa po warstwie."
          },
          "diagnostics": {
            "title": "Diagnostyka i ostrzeżenia",
            "points": {
              "1": "„Otwarte/zamknięte jeszcze nieznane” i brak kotwicy wyzwalacza wskazują niepełne uczenie.",
              "2": "Zablokowane przez tryb oznacza, że rozpoznanie się powiodło, ale zasady alarmu zapobiegły wyzwoleniu.",
              "3": "Odfiltrowane zwykle oznacza zduplikowaną wiązkę lub ruch towarzyszący, który nie wyzwala.",
              "4": "Wymaga przeglądu, anomalie i dowody kodów wymagają celowej interpretacji przez człowieka.",
              "5": "Pobierz diagnostykę na potrzeby wsparcia, ale traktuj plik jako wrażliwe metadane domu."
            },
            "summary": "Czytaj dowody, odfiltrowanie i blokady zasad bez ujawniania surowych sygnałów domowych.",
            "intro": "Diagnostyka wyjaśnia jakość rozpoznania i dlaczego obserwacja stała się lub nie stała się aktywacją."
          },
          "sensorBehavior": {
            "title": "Zachowanie czujnika i uczenie",
            "points": {
              "1": "Kody główne wskazują dowody aktywacji poznane podczas celowego parowania.",
              "2": "Kody dodatkowe mogą oznaczać baterię, sabotaż, nadzór, stan lub nieznany ruch towarzyszący.",
              "3": "Uczenie poprawia się dzięki czystym, powtarzanym obserwacjom z rzeczywistych warunków.",
              "4": "Resetuj uczenie tylko wtedy, gdy dowody są nieaktualne lub wymaga tego celowa zmiana sprzętu."
            },
            "summary": "Powtarzane obserwacje oddzielają dowody wyzwolenia od ruchu baterii, sabotażu i nadzoru.",
            "intro": "Wiele czujników RF nadaje kilka powiązanych kodów; nie każdy posiadany kod powinien aktywować alarm."
          },
          "doorMapping": {
            "title": "Mapowanie otwarcia i zamknięcia drzwi",
            "summary": "Stan drzwi wymaga wiarygodnych dowodów kierunku.",
            "points": {
              "1": "Podczas parowania wykonuj celowe cykle otwierania i zamykania i unikaj poruszania innymi urządzeniami RF.",
              "2": "„Otwarte/zamknięte jeszcze nieznane” oznacza, że RUBISE rozpoznaje czujnik, ale nie wie, który sygnał oznacza otwarcie.",
              "3": "Nie wymuszaj ręcznie mapowania stanu na podstawie pojedynczej obserwacji.",
              "4": "Przetestuj oba przejścia w aktywności na żywo, zanim zaczniesz polegać na historii otwarte/zamknięte."
            },
            "intro": "Sparowany kontaktron może zostać rozpoznany, zanim RUBISE z pewnością pozna, która obserwacja oznacza otwarcie, a która zamknięcie."
          },
          "importExport": {
            "title": "Import, eksport i odzyskiwanie",
            "summary": "Zweryfikuj zmiany rejestru, zanim je zastosujesz.",
            "points": {
              "1": "Eksportuj przed istotną konserwacją rejestru RF.",
              "2": "Zweryfikuj import i przejrzyj podpisy bezpieczne, zduplikowane i konfliktowe.",
              "3": "Tryb Dodaj bezpiecznie jest ostrożną wartością domyślną; Zastąp konflikty i Pełne zastąpienie wymagają świadomego przeglądu.",
              "4": "Importy nie zastępują kontrolowanego testu fizycznego po przywróceniu."
            },
            "intro": "Eksporty zachowują konfigurację sparowanych czujników na potrzeby migracji i odzyskiwania; importy mogą kolidować z bieżącą przynależnością."
          },
          "binarySensors": {
            "title": "Opcjonalne czujniki binarne Home Assistant",
            "points": {
              "1": "Te encje odzwierciedlają stan zarządzanych czujników RF i są opcjonalne.",
              "2": "Ich wyłączenie nie wyłącza wewnętrznego rozpoznawania RF w RUBISE.",
              "3": "Nie przekazuj encji projekcji z powrotem do RUBISE jako zduplikowanego źródła alarmu."
            },
            "intro": "RUBISE może tworzyć encje binary_sensor HA dla zintegrowanych czujników RF.",
            "summary": "Udostępniaj rozpoznane stany dla dashboardów i automatyzacji bez tworzenia drugiej ścieżki alarmu."
          },
          "triggerAuthority": {
            "title": "Przynależność a uprawnienia wyzwalania",
            "points": {
              "1": "Parowanie dowodzi, że kody należą do jednego wpisu czujnika RF.",
              "2": "Kody zdolne wyzwalać to węższy podzbiór poparty dowodami aktywacji.",
              "3": "Kody towarzyszące, które nie wyzwalają, mogą aktualizować diagnostykę bez emitowania aktywacji.",
              "4": "Stan włączenia czujnika, przynależność do strefy, tryb uzbrojenia, pominięcia i stan alarmu nadal obowiązują."
            },
            "summary": "Rozpoznany kod nie ma automatycznie prawa wyzwalać.",
            "intro": "Powiązanie nie nadaje uprawnień wyzwalania. RUBISE wymaga jawnych poznanych dowodów wyzwolenia i zwykłych zasad alarmu."
          },
          "compatibility": {
            "title": "Zewnętrzne zdarzenia zgodności",
            "summary": "Publikuj zweryfikowaną aktywność zintegrowanego RF dla automatyzacji i innych integracji.",
            "points": {
              "1": "Włączaj emisję tylko wtedy, gdy zaufana automatyzacja lub integracja potrzebuje publicznego kontraktu zdarzeń.",
              "2": "Nazwy zdarzeń pozostają stałe: rf_bridge_burst, rf_bridge_frame, sensor, battery oraz wyniki parowania.",
              "3": "Każde wyemitowane zdarzenie niesie znaczniki pochodzenia zintegrowanego i znormalizowane pola.",
              "4": "Traktuj wartości RF i identyfikatory czujników jako prywatną telemetrię domu."
            },
            "intro": "Zewnętrzne zdarzenia zgodności to opcjonalne zdarzenia wyłącznie wyjściowe. RUBISE nigdy nie traktuje zdarzeń rf_bridge_* wywoływanych zewnętrznie jako wejścia RF."
          },
          "advanced": {
            "title": "Tryb zaawansowany i opis usług",
            "points": {
              "1": "Używaj usług do kontrolowanego odbioru, parowania, eksportu/importu, zgłoszenia przy starcie i resetu uczenia.",
              "2": "Wywołania usług nadal walidują dane i przechodzą przez menedżera RF Bridge.",
              "3": "Unikaj ręcznej edycji podpisów, chyba że przechwycono i zweryfikowano fizyczne zachowanie."
            },
            "summary": "Używaj narzędzi niskiego poziomu tylko wtedy, gdy zwykły prowadzony przebieg nie wystarcza.",
            "intro": "Tryb zaawansowany pokazuje dowody i elementy konserwacji; nie łagodzi zasad bezpieczeństwa alarmu."
          },
          "anomalies": {
            "points": {
              "1": "Powiązuj tylko dobrze zrozumiałe dowody sabotażu, nadzoru lub stanu.",
              "2": "Odrzucenie ukrywa przejrzianą anomalię; nie czyni kodu zdolnym do wyzwalania.",
              "3": "Usuń powiązanie kodu, gdy późniejsze dowody pokażą, że nie należy do czujnika.",
              "4": "Po każdej zmianie modelu powtórz kontrolowane testy."
            },
            "intro": "Anomalie to obserwacje, które nie pasują jeszcze z pewnością do poznanego modelu.",
            "summary": "Klasyfikuj lub odrzucaj dowody, nie awansując ich przypadkowo na wyzwalacz alarmu.",
            "title": "Przegląd anomalii"
          }
        },
        "backToOverview": "Wróć do przeglądu",
        "context": {
          "what": {
            "title": "Nowy w RF Bridge?",
            "description": "Przejrzyj architekturę, konfigurację początkową i granice bezpieczeństwa przed parowaniem."
          },
          "openGuide": "Otwórz powiązany przewodnik",
          "diagnostics": {
            "title": "Zamień ostrzeżenia na bezpieczne działania",
            "description": "Używaj dowodów i przeglądu anomalii bez awansowania niepewnych kodów RF."
          },
          "pairing": {
            "title": "Paruj według przemyślanej sekwencji testowej",
            "description": "Zobacz kroki parowania dla poszczególnych czujników, oczekiwane przechwycenia i obsługę duplikatów."
          },
          "sensorManagement": {
            "title": "Zrozum przynależność i uprawnienia wyzwalania",
            "description": "Dowiedz się, czym różnią się sparowane wpisy, zarządzane czujniki, strefy, tryby i opcjonalne encje HA."
          },
          "importExport": {
            "title": "Rób kopie zapasowe bez importowania niebezpiecznych konfliktów",
            "description": "Przejrzyj walidację, strategie scalania i zawartość eksportu RF."
          },
          "settings": {
            "title": "Skonfiguruj zintegrowane środowisko",
            "description": "Włącz przetwarzanie RF, zdarzenia zgodności, encje Home Assistant i przechowywanie parowania z tego dedykowanego widoku ustawień."
          }
        },
        "safetyTitle": "Granica bezpieczeństwa",
        "snapshot": {
          "paired": "Sparowane czujniki RF",
          "binarySensors": "Czujniki binarne HA",
          "runtime": "Zintegrowane środowisko",
          "compatEvents": "Emisja starszych zdarzeń",
          "bursts": "Zapisane wiązki diagnostyczne",
          "externalEvents": "Zgodność ze zdarzeniami samodzielnymi"
        },
        "loading": "Wczytywanie przewodnika RF Bridge...",
        "jumpLabel": "Przejdź do sekcji pomocy RF Bridge",
        "title": "Przewodnik po konfiguracji i bezpieczeństwie RF Bridge",
        "snapshotTitle": "Migawka bieżącej instalacji",
        "snapshotUnavailable": "Migawka RF Bridge na żywo niedostępna",
        "loadFailed": "Nie udało się wczytać widoku Pomocy.",
        "snapshotUnavailableHelp": "Przewodnik pozostaje dostępny. Nie udało się wczytać metadanych działania i żadne zachowanie RF nie zostało zmienione.",
        "snapshotDescription": "Liczby i przełączniki bezpieczne dla prywatności z bieżącego rejestru RF Bridge. Surowe kody RF nigdy nie są tu pokazywane.",
        "failureIsolation": "Parowanie, rozpoznawanie i działanie alarmu RF Bridge nie są naruszone. Ponów próbę wczytania przewodnika lub korzystaj dalej z innych kart.",
        "description": "Dowiedz się, jak urządzenia 433 MHz docierają do RUBISE, jak bezpiecznie parować czujniki, jak interpretować diagnostykę i jak testować bez osłabiania zabezpieczeń alarmu.",
        "safetySummary": "Surowe ramki RF nie mogą omijać menedżera parowania i rozpoznawania RF Bridge. Parowanie ustala przynależność; zwykłe kontrole Menedżera czujników, stref, trybów i alarmu nadal decydują, czy zdarzenie może wyzwolić alarm.",
        "eventsOutputOnly": "Te zdarzenia są tylko wychodzące. RUBISE nie reaguje na zdarzenia rf_bridge_* wysyłane przez inne systemy.",
        "eventField": "Pole",
        "eventFieldType": "Typ",
        "eventFieldRequired": "Wymagane"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Jeden z tych kodów RF już należy do innego czujnika, więc nie został zapisany. Otwórz ten czujnik albo sparuj ponownie."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "Kreator YAML",
      "devices": "Zarządzane urządzenia",
      "managedDevices": "Zarządzane urządzenia ESPHome",
      "discoveryResults": "Wyniki wykrywania",
      "relay": "Przekaźnik",
      "stateChecker": "Wskaźnik stanu",
      "alarmPanel": "Centralka alarmowa",
      "manager": {
        "intro": "Dodaj urządzenia ESPHome już połączone z Home Assistant, przypisz im rolę RUBISE Home Alarm i sprawdź wygenerowane dla nich usługi specyficzne dla roli.",
        "discoveryHint": "Wykrywanie jest opcjonalne. Wykryte urządzenia nigdy nie są zarządzane, dopóki ich nie dodasz.",
        "discovering": "Wykrywanie...",
        "discover": "Wykryj ESPHome",
        "reloadBridge": "Wczytaj most ponownie",
        "addManually": "Dodaj ręcznie",
        "noManagedDevices": "Nie ma jeszcze zarządzanych urządzeń ESPHome. Użyj wykrywania lub dodaj urządzenie ręcznie.",
        "discoveryIntro": "Urządzenia ESPHome są wykrywane z rejestrów urządzeń/encji Home Assistant. Wnioskowanie roli jest ostrożne; przejrzyj lub nadpisz rolę przed zapisem.",
        "noDiscoveryResults": "Nie znaleziono urządzeń ESPHome. Nadal możesz dodać urządzenie ręcznie, używając jego prefiksu węzła/usługi ESPHome.",
        "availableEntities": "Dostępne encje",
        "alreadyManaged": "Już zarządzane",
        "addDevice": "Dodaj zarządzane urządzenie ESPHome",
        "editDevice": "Edytuj zarządzane urządzenie ESPHome",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostyka",
            "refresh": "Odśwież stan",
            "openBuilder": "Otwórz kreator oprogramowania",
            "openStage2": "Otwórz oprogramowanie etapu 2",
            "reviewUnprotected": "Przejrzyj tryb niezabezpieczony"
          },
          "permission": {
            "enabled": "Włączone",
            "disabled": "Wyłączone",
            "unknown": "Niezweryfikowane"
          },
          "registration": {
            "ready": "Zarejestrowane",
            "unknown": "Niezweryfikowane",
            "pending": "Rejestracja oczekuje"
          },
          "labels": {
            "readinessReason": "Gotowość",
            "actionRegistration": "Wymagane akcje",
            "haPermission": "Uprawnienie akcji HA",
            "lastManifest": "Ostatni manifest oprogramowania"
          },
          "stage": "etap {{stage}}",
          "grow": {
            "ready": "Zainicjowano",
            "unknown": "Niezweryfikowane",
            "failed": "Inicjalizacja nie powiodła się"
          },
          "methods": {
            "unknown": "Niezgłoszone",
            "enhanced_github": "Wzmocniona z GitHub",
            "native_two_flash": "Natywna z dwoma wgraniami",
            "unprotected_native": "Natywna niezabezpieczona",
            "enhanced_local_copy": "Wzmocniona z kopii lokalnej"
          },
          "notObserved": "Nie zaobserwowano",
          "readiness": {
            "unknown": "Gotowość nieznana"
          },
          "refreshing": "Odświeżanie stanu odcisków palców…",
          "statusRefreshed": "Odświeżono gotowość odcisków palców.",
          "title": "Bezpieczeństwo i gotowość odcisków palców",
          "openingBuilder": "Otwieranie powiązanej definicji oprogramowania…",
          "statusRefreshFailed": "Nie udało się odświeżyć gotowości odcisków palców.",
          "builderUnavailable": "Z tym czytnikiem nie powiązano dokładnej definicji Kreatora YAML.",
          "help": "ESPHome Manager zarządza oprogramowaniem sprzętowym i fizycznym bezpieczeństwem modułu. Menedżer poświadczeń zarządza powiązaniami użytkowników i rejestracją."
        },
        "modern": {
          "notLinked": "Niepowiązane",
          "relayTransport": {
            "healthy": "Sprawny",
            "disconnected": "Rozłączony",
            "unknown": "Nie zaobserwowano sondy",
            "transport_unconfirmed": "Transport niepotwierdzony",
            "application_error": "Trasa Home Alarm niedostępna"
          },
          "groups": {
            "credential_reader": "Czytniki poświadczeń",
            "relay": "Przekaźniki",
            "alarm_panel": "Centralki alarmowe",
            "other": "Inne urządzenia",
            "state_checker": "Wskaźniki stanu"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Niedostępne",
            "waiting": "Oczekiwanie"
          },
          "actions": {
            "details": "Szczegóły",
            "copy": "Kopiuj",
            "testReader": "Testuj czytnik",
            "more": "Więcej akcji",
            "toggle": "Włącz lub wyłącz: {{name}}"
          },
          "sections": {
            "removed": "Usunięte urządzenia",
            "suppressed": "Odfiltrowane wykrycia"
          },
          "discovery": {
            "reachable": "Osiągalne",
            "unknownRole": "Rola nieznana",
            "prefixConflict": "Konflikt prefiksu",
            "noLiveEntities": "Brak encji na żywo",
            "addressConflict": "Konflikt adresu HA",
            "resolveFirst": "Najpierw rozwiąż w HA",
            "cleanupCandidate": "Kandydat do czyszczenia HA",
            "identityChanged": "Zmieniła się tożsamość węzła",
            "conflictHelp": "RUBISE nie powiąże go ponownie automatycznie. Najpierw rozwiąż konfliktowy wpis ESPHome w Home Assistant."
          },
          "drawer": {
            "overview": "Przegląd",
            "diagnostics": "Diagnostyka",
            "entities": "Encje",
            "services": "Usługi",
            "navigation": "Szczegóły urządzenia"
          },
          "labels": {
            "role": "Rola",
            "state": "Stan",
            "origin": "Pochodzenie",
            "availability": "Dostępność",
            "entities": "Encje",
            "services": "Usługi",
            "node": "Węzeł ESPHome",
            "lastEvent": "Ostatnie zdarzenie",
            "lastProbe": "Ostatnia sonda",
            "haDevice": "Urządzenie Home Assistant",
            "capabilities": "Możliwości",
            "profile": "Profil roli",
            "probeResult": "Wynik sondy",
            "readerChannel": "Kanał czytnika",
            "relayTransport": "Transport przekaźnika",
            "credentialClass": "Klasa poświadczenia",
            "inputs": "Wejścia poświadczeń",
            "lastActivity": "Ostatnia bezpieczna aktywność",
            "lastProbeSuccess": "Ostatnia udana sonda",
            "bootAnnouncement": "Komunikat startowy",
            "transport": "Transport natywnego API",
            "synchronization": "Synchronizacja stanu",
            "pendingReboot": "Powód oczekującego restartu",
            "recoveryLevel": "Poziom odczekania przy odzyskiwaniu"
          },
          "manual": "Ręcznie",
          "deviceCountOne": "1 urządzenie",
          "deviceCount": "Urządzenia: {{count}}",
          "deviceCount_one": "{{count}} urządzenie",
          "deviceCount_few": "{{count}} urządzenia",
          "deviceCount_many": "{{count}} urządzeń",
          "unknownNode": "Nieznany węzeł",
          "outgoingServices": "Home Assistant do ESPHome",
          "navigation": "Widoki ESPHome Manager",
          "incomingServices": "ESPHome do Home Alarm",
          "health": {
            "online": "Połączono z Home Assistant.",
            "fingerprintReady": "Czytnik odcisków palców jest gotowy.",
            "disabled": "Urządzenie jest wyłączone w RUBISE.",
            "waiting": "Oczekiwanie na stan powiązanej encji.",
            "fingerprintAction": "Bezpieczeństwo odcisków palców wymaga uwagi.",
            "firmwareAction": "Oprogramowanie sprzętowe odcisków palców wymaga uwagi.",
            "unavailable": "Żadna powiązana encja nie jest obecnie dostępna."
          },
          "subtitle": "Zarządzane urządzenia: {{count}}",
          "subtitle_one": "{{count}} zarządzane urządzenie",
          "subtitle_few": "{{count}} zarządzane urządzenia",
          "subtitle_many": "{{count}} zarządzanych urządzeń",
          "copied": "Skopiowano do schowka.",
          "sectionHelp": {
            "removed": "Wykluczone z wykrywania.",
            "discovered": "Kandydaci znalezieni w Home Assistant.",
            "suppressed": "Automatyczne ponowne wykrywanie jest zablokowane."
          },
          "entitySummary": "Powiązane encje Home Assistant: {{count}}",
          "entitySummary_one": "{{count}} powiązana encja Home Assistant",
          "entitySummary_few": "{{count}} powiązane encje Home Assistant",
          "entitySummary_many": "{{count}} powiązanych encji Home Assistant",
          "notObserved": "Nie zaobserwowano od restartu",
          "noEntities": "Nie powiązano żadnych encji Home Assistant.",
          "serviceCount": "Przychodzące: {{incoming}} · wychodzące: {{outgoing}}",
          "copyFailed": "Nie udało się skopiować do schowka.",
          "noOutgoingServices": "Brak usług wychodzących dla tej roli.",
          "noIncomingServices": "Brak usług przychodzących dla tej roli.",
          "noFingerprint": "Ten czytnik nie zgłasza obsługi odcisków palców.",
          "noReaderDiagnostics": "Brak diagnostyki specyficznej dla czytnika dla tej roli urządzenia.",
          "bootAnnouncement": {
            "pending": "Oczekuje",
            "received": "Odebrano"
          },
          "synchronization": {
            "pending": "Oczekuje",
            "ready": "Gotowe",
            "unavailable": "Niedostępne",
            "unknown": "Nie zaobserwowano"
          },
          "transportHealthySyncUnavailable": "Transport sprawny, synchronizacja stanu niedostępna.",
          "form": {
            "role": "Rola",
            "chooseRole": "Wybierz rolę",
            "deviceLabel": "Etykieta urządzenia",
            "haDeviceId": "Identyfikator urządzenia HA",
            "noBuilderLink": "Brak powiązania z kreatorem",
            "bridgeBehavior": "Zachowanie mostu",
            "credentialReader": "Czytnik poświadczeń",
            "entityIds": "Powiązane identyfikatory encji",
            "suggestedRole": "Sugerowana rola: {{role}}.",
            "node": "Węzeł ESPHome / prefiks usługi",
            "builderModule": "Powiązany moduł kreatora YAML",
            "deviceLabelHelp": "Przyjazna nazwa pokazywana tylko w Home Alarm.",
            "roleRequired": "Przed zapisem wybierz rolę zarządzanego urządzenia.",
            "nodeHelp": "Używany do budowania nazw usług, takich jak node_alarm_state_update.",
            "roleHelp": "Określa wygenerowany profil usług przychodzących i wychodzących.",
            "haDeviceIdHelp": "Opcjonalny identyfikator urządzenia z rejestru. Wykrywanie uzupełnia go automatycznie, gdy jest dostępny.",
            "entityIdsHelp": "Opcjonalne encje oddzielone przecinkami, używane do kontekstu i przyszłego wnioskowania możliwości.",
            "builderModuleHelp": "Tylko opcjonalna relacja. YAML kreatora i zarządzanie urządzeniem na żywo pozostają niezależne.",
            "bridgeBehaviorHelp": "Przychodzące usługi uzbrajania i rozbrajania ESPHome używają zwykłej ścieżki alarmu Home Assistant z podanym kodem lub kodem PIN. Nigdy nie omijają kontroli kodu PIN ani blokady."
          },
          "purge": {
            "title": "Usuń trwale: {{name}}",
            "resetSecurity": "Zresetuj zabezpieczenia modułu",
            "keepSecurityHelp": "Bez tego resetu moduł pozostaje zablokowany. RUBISE zachowuje jego hasło, więc moduł można dodać ponownie.",
            "deleteSlot": "Usuń jeden slot szablonu",
            "deleteAll": "Usuń wszystkie szablony odcisków palców",
            "warning": "Trwale usuń tę konfigurację ESPHome. Poświadczenia odcisków palców tej inkarnacji są natychmiast unieważniane. Czyszczenie sprzętu jest uruchamiane teraz, jeśli to możliwe, i pozostaje oczekujące dla dokładnie tego wycofanego urządzenia, gdy jest offline."
          },
          "confirm": {
            "restore": "Przywrócić {{name}}?",
            "rediscovery": "Zezwolić na ponowne wykrycie {{name}}?",
            "remove": "Usunąć {{name}} z ESPHome Manager? Jego usługi RUBISE i pochodne uprawnienia poświadczeń zostaną unieważnione, ale historia zostaje zachowana, a urządzenie można przywrócić jako wyłączone."
          },
          "feedback": {
            "reloaded": "Most ESPHome wczytany ponownie.",
            "purged": "Zarządzane urządzenie ESPHome usunięte trwale.",
            "enabled": "Urządzenie włączone, most wczytany ponownie.",
            "disabled": "Urządzenie wyłączone, most wczytany ponownie.",
            "rediscoveryAllowed": "Automatyczne ponowne wykrywanie jest znów dozwolone.",
            "saved": "Zarządzane urządzenie ESPHome zapisane, most wczytany ponownie.",
            "discoveryFound": "Wykrywanie znalazło kandydatów na urządzenia ESPHome: {{count}}.",
            "discoveryFound_one": "Wykrywanie znalazło {{count}} kandydata na urządzenie ESPHome.",
            "discoveryFound_few": "Wykrywanie znalazło {{count}} kandydatów na urządzenia ESPHome.",
            "discoveryFound_many": "Wykrywanie znalazło {{count}} kandydatów na urządzenia ESPHome.",
            "excluded": "Zarządzane urządzenie ESPHome wykluczone, most wczytany ponownie.",
            "restored": "Zarządzane urządzenie ESPHome przywrócone w stanie wyłączonym.",
            "operationFailed": "Operacja ESPHome Manager nie została ukończona. Odśwież stan urządzenia przed ponowieniem.",
            "partialFailure": "Konfiguracja została zapisana, ale operacja następcza nadal oczekuje lub się nie powiodła. Sprawdź stan urządzenia i ponów."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Uprawnienie akcji HA",
            "expectedFirmware": "Oczekiwane oprogramowanie",
            "observedFirmware": "Zaobserwowane oprogramowanie",
            "connection": "Ustalone połączenie",
            "connectionEvidence": "Dowody połączenia",
            "lastIngressResult": "Wynik ostatniego odbioru",
            "actionRegistered": "Akcja RF zarejestrowana",
            "lastIngress": "Ostatni zaakceptowany odbiór RF",
            "ingressCounts": "Odbiór otrzymano / zaakceptowano / odrzucono"
          },
          "actions": {
            "regenerateV3": "Wygeneruj nowe oprogramowanie",
            "openBuilder": "Otwórz kreator oprogramowania przekaźnika"
          },
          "health": {
            "applicationError": "Obieg natywnego API działa, ale zintegrowana trasa RF jest niedostępna.",
            "firmwareUpdateRequired": "Oprogramowanie tego urządzenia jest za stare dla tej wersji RUBISE, więc nic, co ono wysyła, nie dociera."
          }
        }
      },
      "help": {
        "title": "Pomoc",
        "required": "Wymagane",
        "optional": "Opcjonalne",
        "sensitive": "Wrażliwe",
        "roles": {
          "alarm_panel": {
            "title": "Centralka alarmowa",
            "description": "Urządzenie z klawiaturą/wyświetlaczem, które otrzymuje aktualizacje stanu i zasad na żywo oraz żąda uzbrojenia, rozbrojenia, poświadczeń, parowania i intencji alarmowych przez zwykły tor bezpieczeństwa RUBISE."
          },
          "title": "Zarządzane role",
          "state_checker": {
            "title": "Wskaźnik stanu",
            "description": "Urządzenie z wyświetlaczem lub diodami stanu, które otrzymuje aktualizacje stanu alarmu, wyzwolenia, czujników, parowania i SOS. Home Assistant pozostaje rozstrzygający."
          },
          "relay": {
            "title": "Most odbiornika RF",
            "description": "Odbiera surową lub znormalizowaną aktywność czujników RF i przekazuje ją do RUBISE. Ta rola nie jest ogólnym fizycznym sterownikiem syreny, stroboskopu ani przekaźnika wyjściowego."
          }
        },
        "copyExample": "Skopiuj przykład",
        "builder": {
          "title": "Kreator YAML",
          "description": "Kreator YAML tworzy obsługiwaną konfigurację początkową i kontrakt usług dla wybranej płytki, wyświetlacza i roli RUBISE.",
          "limit": "To nie jest ESPHome Dashboard, kompilator ani narzędzie do wgrywania. Zweryfikuj wygenerowany YAML w swojej instalacji ESPHome, trzymaj sekrety w sekretach ESPHome, skompiluj go i przetestuj prawdziwy sprzęt, zanim zaczniesz na nim polegać.",
          "supportedRoles": "Obsługiwane role",
          "supportedBoards": "Obsługiwane ustawienia wstępne płytek",
          "generatorVersion": "Wersja kontraktu generatora",
          "guideline": "Traktuj wygenerowany YAML jako działający przykład, a nie jedyny obsługiwany projekt. Wartością ESPHome Manager są jego protokoły: usługi oparte na rolach przez natywne API, wykrywanie po sygnaturze usług, synchronizacja stanu i zasad, kontrole połączenia oraz zabezpieczenia poleceń RUBISE. Zmodyfikowany lub napisany ręcznie YAML implementujący te same usługi jest obsługiwany w ten sam sposób."
        },
        "copySuccess": "Skopiowano przykład.",
        "direction": {
          "deviceToRubise": "Z urządzenia do RUBISE",
          "rubiseToDevice": "Z RUBISE do urządzenia"
        },
        "manager": {
          "title": "Zarządzane urządzenia",
          "description": "Zarządzane urządzenia łączą węzeł ESPHome już zarejestrowany w Home Assistant z rolą RUBISE. Rola określa, które usługi w zakresie węzła RUBISE rejestruje i wywołuje.",
          "discovery": "Wykrywanie tylko proponuje kandydatów. Przejrzyj prefiks węzła i rolę przed dodaniem urządzenia; wnioskowanie roli jest celowo ostrożne. Po zmianie własnych usług YAML wczytaj most ponownie."
        },
        "troubleshooting": {
          "title": "Rozwiązywanie problemów",
          "item2": "Brak aktualizacji stanu: wyślij status_ping, potwierdź, że urządzenie jest włączone i online, a potem sprawdź logi ESPHome i Home Assistant.",
          "item3": "Polecenie odrzucone: przeczytaj command_result; sprawdź stan alarmu, dostępność trybów, zasady kodu PIN, uprawnienia i blokadę.",
          "item1": "Brakujące usługi: sprawdź prefiks węzła, rolę, wygenerowane usługi API, ponowne wczytanie mostu i uprawnienie akcji Home Assistant.",
          "item4": "Aktywność RF zignorowana: potwierdź rolę odbiornika RF i wyślij prawidłowe surowe ramki albo kompletne znormalizowane zdarzenie czujnika.",
          "item7": "Przykład w Pomocy jest nieaktualny: użyj dokładnej listy usług środowiska pokazanej tutaj i zgłoś wersję schematu wraz z bezpieczną diagnostyką.",
          "item6": "Wygenerowany YAML już się nie waliduje: porównaj zmiany w wydaniu ESPHome i wygeneruj ponownie, a potem znów uruchom walidację i kompilację ESPHome.",
          "item5": "Wyświetlacz lub klawiatura zachowują się nieprawidłowo: porównaj wygenerowaną płytkę, wyświetlacz, obrót, wymiary, piny i ustawienia matrycy dotyku/klawiszy z prawdziwym sprzętem."
        },
        "openBuilder": "Otwórz Kreator YAML",
        "availableRoles": "Dostępne dla ról",
        "limitations": {
          "title": "Obecne ograniczenia",
          "item1": "ESPHome Manager nie kompiluje, nie wgrywa, nie aktualizuje ani nie odzyskuje oprogramowania ESPHome.",
          "item3": "Rola odbiornika RF nie zapewnia ogólnego kontraktu fizycznego przekaźnika wyjścia alarmu.",
          "item2": "Wykrywanie ról i wnioskowanie o sprzęcie to sugestie, a nie dowód okablowania lub możliwości.",
          "item4": "Własny YAML i komponenty innych firm pozostają w gestii administratora i mogą zmieniać się między wydaniami ESPHome.",
          "item5": "Przyjęcie usługi potwierdza, że RUBISE przetworzył żądanie; nie dowodzi, że fizyczny wyświetlacz, brzęczyk, czytnik lub przekaźnik zadziałał prawidłowo.",
          "item6": "fingerprint_delete_all może być zadeklarowane przez wygenerowany YAML Centralki alarmowej jako lokalny hak zgodności, ale RUBISE obecnie nie wywołuje go przez zarządzany kontrakt środowiska."
        },
        "testing": {
          "title": "Bezpieczny przebieg testowania",
          "step1": "Zachowaj działającą ścieżkę odzyskiwania i zrób kopię zapasową wdrożonego YAML.",
          "step4": "Użyj status_ping i sprawdź zwrócony stan, zanim zaczniesz testować elementy sterowania.",
          "step2": "Zweryfikuj i skompiluj przed wgraniem; ostrzeżenia nie są dowodem działania sprzętu.",
          "step3": "Potwierdź Wi-Fi, natywne API, szyfrowanie, OTA i synchronizację czasu.",
          "step5": "Testuj jedną upoważnioną akcję naraz, gdy alarm jest rozbrojony i nie trwa żaden incydent.",
          "step6": "Sprawdź command_result, Historię, zachowanie blokady kodu PIN, zachowanie przy ponownym połączeniu i fizyczne wejścia na prawdziwym urządzeniu."
        },
        "filterRole": "Filtruj usługi według roli",
        "setup": {
          "title": "Pełny samouczek konfiguracji",
          "step1": "Zainstaluj ESPHome i dodaj integrację ESPHome do Home Assistant.",
          "step4": "Zweryfikuj i skompiluj YAML w swojej instalacji ESPHome przed wgraniem na urządzenie.",
          "step2": "Utwórz moduł Kreatora YAML, wybierz rolę i obsługiwany sprzęt, a potem wygeneruj YAML.",
          "step3": "Przejrzyj podstawienia, piny, okablowanie wyświetlacza, szyfrowanie API, uwierzytelnianie OTA i sekrety Wi-Fi.",
          "step7": "Wczytaj most ESPHome ponownie i potwierdź, że oczekiwane usługi w zakresie węzła istnieją w Narzędziach deweloperskich Home Assistant.",
          "step5": "Dodaj urządzenie do Home Assistant i włącz opcję Zezwalaj urządzeniu na wykonywanie akcji Home Assistant, gdy wywołuje usługi RUBISE.",
          "step6": "Otwórz Zarządzane urządzenia, wykryj lub dodaj węzeł, sprawdź prefiks jego usług i przypisz pasującą rolę.",
          "step8": "Najpierw przetestuj synchronizację stanu, potem przetestuj polecenia przy rozbrojonym alarmie i zwykłym upoważnionym poświadczeniu."
        },
        "serviceReference": {
          "title": "Pełny opis usług",
          "description": "Usługi są ograniczone do węzła ESPHome. Zastąp <NODE> skonfigurowanym prefiksem usługi. Usługi z urządzenia do RUBISE rejestruje RUBISE; usługi z RUBISE do urządzenia musi zadeklarować YAML urządzenia."
        },
        "filterDirection": "Filtruj usługi według kierunku",
        "pinPolicies": "Zasady kodu PIN platform zewnętrznych",
        "copyError": "Nie udało się skopiować przykładu.",
        "custom": {
          "title": "Zmiana wygenerowanego lub własnego YAML",
          "warning": "Wygeneruj do osobnego pliku i porównaj zmiany, zanim zastąpisz wdrożony YAML. Zweryfikuj i skompiluj ponownie po każdej zmianie wersji ESPHome, płytki, frameworka, pinu, komponentu lub schematu usług.",
          "description": "Zachęcamy do dostosowywania wygenerowanego YAML lub pisania własnego dla innych płytek, wyświetlaczy, klawiatur, układów lub dodatkowych czujników. Zachowaj prefiks węzła, klucze usług, nazwy pól i typy pól zgodne z tym opisem środowiska: na tym polega RUBISE. Zachowaj lub zaimplementuj ponownie wygenerowaną logikę odzyskiwania i ochrony odcisków palców, gdy go przepisujesz."
        },
        "noFields": "Ta usługa nie ma pól danych.",
        "sync": {
          "title": "Synchronizacja stanu, zasad i wyników",
          "authority": "Żądania uzbrojenia i rozbrojenia trafiają do zwykłej ścieżki poleceń RUBISE. Uprawnienia kodu PIN, blokada, dostępność trybów, zasady stanu wyzwolenia i globalna ochrona stanu uzbrojenia są egzekwowane, zanim urządzenie otrzyma wynik polecenia.",
          "description": "Ping stanu urządzenia prosi RUBISE o zwrócenie bieżącego stanu alarmu i, dla Centralek alarmowych, bieżących zasad poleceń/kodu PIN. Aktualizacje Wskaźnika stanu i Centralki alarmowej niosą migawki zaplecza, a nie tworzą drugiej maszyny stanów alarmu."
        },
        "contract": {
          "device_policy_sync": "Wysyła do Centralki alarmowej bieżące wymagania kodu PIN i zasady platform zewnętrznych.",
          "state_sync": "Żąda migawki stanu zaplecza na żywo; Centralki alarmowe otrzymują też synchronizację zasad poleceń.",
          "intent_pipeline": "Kieruje intencję klawiatury, poświadczenia, parowania, SOS lub przymusu do odpowiedniego przebiegu RUBISE.",
          "sensor_pipeline": "Kieruje prawidłowe surowe ramki RF lub znormalizowaną aktywność czujników przez odpowiedni tor czujników RUBISE.",
          "device_feedback": "Zwraca wynik polecenia z zaplecza, aby urządzenie mogło pokazać informację zwrotną: przyjęte, odrzucone, zablokowane lub błąd.",
          "event_or_state_update": "Wysyła do urządzenia zdarzenie lub migawkę stanu rozstrzygającą z zaplecza. Niepowodzenie wysłania nie zmienia stanu alarmu.",
          "pairing_event": "Publikuje sygnał parowania dla skonfigurowanego przebiegu parowania RUBISE; nie tworzy bezpośrednio czujnika alarmu.",
          "command_result": "Uruchamia zwykły tor poleceń alarmu RUBISE i zwraca ustrukturyzowany wynik polecenia do urządzenia źródłowego, gdy jest to obsługiwane."
        },
        "unavailable": "Pomoc ESPHome jest tymczasowo niedostępna. Zarządzane urządzenia i Kreator YAML pozostają dostępne.",
        "nativeApiNotice": "Moduły ESPHome RUBISE używają natywnego API ESPHome w Home Assistant. MQTT nie jest wymagany dla tych zarządzanych kontraktów usług.",
        "description": "Skonfiguruj urządzenia ESPHome dla RUBISE, poznaj każdą zarządzaną rolę i korzystaj z pełnego opisu usług natywnego API.",
        "acceptedValues": "Akceptowane wartości"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Zegar / SCK",
          "reset": "Reset / RST",
          "clockHelp": "Wymagany zegar SPI RC522.",
          "mosiHelp": "Wyjście kontrolera do czytnika.",
          "misoHelp": "Wyjście czytnika do kontrolera.",
          "resetHelp": "Opcjonalne. IRQ zwykle pozostaje niepodłączone.",
          "csHelp": "Pin RC522 oznaczony SDA to wybór układu SPI, a nie SDA I²C.",
          "cs": "Wybór układu / SDA"
        },
        "spi": {
          "title": "Magistrala SPI RC522",
          "useBoardDefaults": "Użyj zalecanych pinów SPI dla tej płytki",
          "custom": "Niestandardowy tryb SPI: zegar, MOSI i MISO muszą być wszystkie wybrane.",
          "resolved": "Ustalone z wybranej płytki: zegar {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Ta niestandardowa płytka nie ma znanych domyślnych ustawień SPI. Wyłącz ustawienia domyślne płytki i wybierz wszystkie trzy piny SPI."
        },
        "enable": "Włącz czytnik RFID/NFC RC522",
        "powerWarning": "Zasilaj RC522 wyłącznie napięciem 3,3 V. Podłączenie do 5 V może uszkodzić czytnik.",
        "description": "RC522 wymaga kompletnej magistrali SPI. Zegar, MOSI i MISO domyślnie pochodzą z wybranego profilu płytki."
      },
      "gpioPlanner": {
        "planning": "Planowanie…",
        "auto": "Wybrane automatycznie",
        "removeButton": "Usuń przycisk",
        "displayEnable": "Włącz wyświetlacz",
        "moveUp": "Przesuń przycisk w górę",
        "hold3": "Przytrzymanie 3–5 sekund",
        "moveDown": "Przesuń przycisk w dół",
        "risky": "Ryzykowne piny: {details}.",
        "custom": "Przypisanie niestandardowe",
        "hold5": "Przytrzymanie 5–10 sekund",
        "ledEnable": "Włącz diody stanu",
        "addButton": "Dodaj przycisk fizyczny",
        "press": "Naciśnięcie (poniżej 3 sekund)",
        "hold10": "Przytrzymanie 10 sekund lub dłużej",
        "shared": "{source}; współdzielona linia szyny {bus}.",
        "unverified": "Niezweryfikowane piny płytki: {details}.",
        "applied": "Zastosowano plan GPIO bez konfliktów.",
        "extendedTitle": "Używam płytki z dodatkowymi GPIO",
        "resolve": "Rozwiąż konflikty / Zastosuj zalecenia ponownie",
        "displayHelp": "Wyłącz to dla centralek tylko z przyciskami, tylko z poświadczeniami lub bez wyświetlacza.",
        "ledHelp": "Wyłącz to, gdy centralka nie ma osobnego ani RGB wskaźnika stanu.",
        "insufficient": "Wybrane moduły potrzebują więcej GPIO; przejrzyj zgłoszone przypisania.",
        "buttonLimit": "Do ośmiu przycisków. Każde ukończone przytrzymanie uruchamia dokładnie jedną akcję czasu trwania po zwolnieniu.",
        "capacity": "Nie pozostało bezpiecznego GPIO dla: {roles}. Wyłącz moduł, zmniejsz rozmiar klawiatury lub skonfiguruj poniżej większą płytkę.",
        "extendedHelp": "Pozwala na ręczne wpisanie GPIO0–GPIO99 poza wybranym klasycznym profilem ESP32. Nie dopuszcza zduplikowanego okablowania poza szynami ani znanych elektrycznie nieprawidłowych przypisań."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Skopiowano",
          "copyYaml": "Skopiuj YAML",
          "copyKey": "Skopiuj klucz",
          "download": "Pobierz",
          "title": "Wygenerowany YAML",
          "downloadStageOne": "Pobierz Etap 1",
          "downloadStageTwo": "Pobierz Etap 2",
          "copyStageOne": "Skopiuj YAML Etapu 1",
          "copyStageTwo": "Skopiuj YAML Etapu 2",
          "stageOneTitle": "Etap 1: zmień hasło modułu",
          "savedApiKey": "Zapisany klucz szyfrowania API dla tego YAML",
          "stageTwoTitle": "Etap 2: połącz się ponownie z nowym hasłem",
          "stageTwoLocked": "Potwierdź ukończenie Etapu 1, aby odsłonić i włączyć Etap 2.",
          "stageOneAck": "Pomyślnie wgrałem Etap 1 i zachowałem wygenerowane hasło.",
          "savedApiKeyHelp": "Ten klucz jest przechowywany z tym modułem kreatora i używany ponownie przy ponownym generowaniu tego YAML.",
          "stageTwoHelp": "Wgraj ten plik jako drugi. Używa tego samego wygenerowanego hasła i nie próbuje kolejnej zmiany.",
          "stageOneHelp": "Wgraj ten plik jako pierwszy. Łączy się z bieżącym lub fabrycznym hasłem i zapisuje nowe wygenerowane hasło."
        },
        "localTo": "do",
        "consider": "Rozważ:",
        "meta": {
          "noManualFiles": "Bez ręcznych plików",
          "oneFlash": "1 wgranie oprogramowania",
          "passwordBinding": "Powiązanie hasła",
          "twoFlashes": "2 wgrania oprogramowania",
          "stockEsphome": "Standardowy komponent ESPHome",
          "manualCopy": "Ręczne kopiowanie komponentu",
          "offlineCompile": "Offline po lokalnej kopii",
          "noModuleIdentity": "Brak sprawdzenia tożsamości modułu",
          "firstCompileInternet": "Internet przy pierwszej kompilacji",
          "enhanced": "Powiązanie hasła i adresu"
        },
        "default": "Zalecane ustawienie domyślne",
        "title": "Bezpieczeństwo modułu odcisków palców",
        "methods": {
          "native": {
            "title": "Natywna ochrona ESPHome z dwoma wgraniami",
            "risk": "Wymagane są oba wgrania. Utrata wygenerowanego hasła lub pominięcie Etapu 2 może pozostawić moduł niedostępny.",
            "body": "Używa standardowego ESPHome. Etap 1 zmienia hasło modułu; Etap 2 łączy się ponownie z tym samym hasłem i usuwa instrukcję zmiany hasła."
          },
          "unprotected": {
            "title": "Niezabezpieczony natywny tryb zgodności",
            "body": "Używa standardowej obsługi odcisków palców opartej na slotach, z jednym wgraniem i bez komponentu zewnętrznego.",
            "risk": "Powodzenie komunikacji nie identyfikuje oryginalnego fizycznego modułu. Zgodny zamiennik z pasującymi zarejestrowanymi slotami może zostać zaakceptowany."
          },
          "github": {
            "title": "Wzmocniona ochrona z przypiętego wydania GitHub",
            "risk": "Pierwsza kompilacja wymaga dostępu do GitHub. Wydanie jest przypięte i zmienia się tylko wtedy, gdy świadomie wybierzesz nowszą wersję.",
            "body": "Wklej jeden YAML i wgraj raz. ESPHome pobiera samodzielny komponent odcisków palców RUBISE z niezmiennego wydania. Po połączeniu RUBISE ustawia i weryfikuje losowe hasło i adres modułu."
          },
          "local": {
            "title": "Wzmocniona ochrona z lokalnej kopii komponentu",
            "risk": "Musisz utrzymywać lokalną kopię kompletną i aktualizować ją ręcznie przy wyborze nowszego protokołu komponentu.",
            "body": "Używa tego samego wzmocnionego komponentu bez zależności od kompilacji online po ręcznym skopiowaniu pięciu plików komponentu do folderu components ESPHome."
          }
        },
        "localFiles": "Miejsce docelowe musi zawierać dokładnie:",
        "localIntro": "Skopiuj wydanie zawierające tylko komponent albo skopiuj",
        "nativeWarning": "Ukończ Etap 1 przed Etapem 2. Oba wygenerowane pliki mają to samo hasło. Przechowuj je bezpiecznie; RUBISE nigdy nie wypisuje go w diagnostyce."
      },
      "builder": {
        "addModule": "Dodaj moduł/urządzenie",
        "addModuleHeading": "Dodaj moduł ESPHome",
        "cancel": "Anuluj",
        "close": "Zamknij",
        "configureRc522": "Skonfiguruj RC522",
        "copied": "Skopiowano!",
        "copySecrets": "Skopiuj secrets.yaml",
        "currentGenerator": "Bieżący generator",
        "definitionValid": "Definicja prawidłowa",
        "definitionValidWarnings": "Definicja prawidłowa z ostrzeżeniami",
        "delete": "Usuń",
        "deleteConfirm": "Usunąć {{name}}?",
        "downloadSecrets": "Pobierz secrets.yaml",
        "duplicate": "Duplikuj",
        "edit": "Edytuj",
        "editModule": "Edytuj moduł ESPHome",
        "empty": "Brak modułów sprzętowych. Dodaj moduł Przekaźnika, Wskaźnika stanu, Centralki alarmowej lub Czytnika poświadczeń, aby wygenerować pierwszy YAML ESPHome.",
        "expandedHint": "Rozszerzony widok bieżącego podglądu okablowania.",
        "generate": "Generuj",
        "generatedSecrets": "Wygenerowany secrets.yaml",
        "generatedSecretsHelp": "Ten plik zawiera jawne wartości dla nazw sekretów, do których odwołuje się główny YAML. Umieść te wpisy w secrets.yaml ESPHome albo scal je z istniejącym plikiem.",
        "intro": "Buduj YAML sprzętu Home Alarm z zapisanych definicji modułów. Generowanie dla Przekaźnika, Wskaźnika stanu, Centralki alarmowej i Czytnika poświadczeń korzysta z tego samego przebiegu kreatora.",
        "moduleDeleted": "Moduł usunięty.",
        "moduleLabel": "Etykieta modułu",
        "moduleLabelHelp": "Zapisana nazwa w kreatorze, pokazywana w tym panelu; ustala też domyślne wartości przyjaznej nazwy, sluga i nazw sekretów.",
        "moduleType": "Typ modułu",
        "moduleTypeHelp": "Wybierz rolę sprzętu. Przekaźnik, Wskaźnik stanu, Centralka alarmowa i Czytnik poświadczeń korzystają z tego samego przebiegu kreatora, ale pokazują tylko pasujące elementy sterowania.",
        "needsConfiguration": "Wymaga konfiguracji",
        "noYamlUntilValid": "YAML nie jest pokazywany, dopóki walidacja nie zakończy się powodzeniem. Kompilacja ESPHome nadal odbywa się poza Home Assistant.",
        "notValidated": "Niezweryfikowano",
        "save": "Zapisz",
        "saving": "Zapisywanie…",
        "scaffold": "Szkielet",
        "scaffoldOnly": "Generowanie YAML w wersji 1 dla tego typu to tylko szkielet.",
        "toolbarHint": "Ten kreator weryfikuje konfigurację i wygenerowaną strukturę, ale nie kompiluje ESPHome wewnątrz Home Assistant.",
        "validate": "Zweryfikuj",
        "validationBlocked": "Walidacja definicji zablokowała generowanie.",
        "validationPassed": "Walidacja definicji zakończona powodzeniem. Walidacja i kompilacja przez ESPHome CLI to odrębne kontrole.",
        "validationWarnings": "Walidacja definicji zakończona z ostrzeżeniami. Walidacja i kompilacja przez ESPHome CLI to odrębne kontrole.",
        "wiringPreview": "Podgląd okablowania",
        "zoomTip": "Wskazówka: powiększenie przeglądarki lub gest szczypnięcia dobrze sprawdzają się tutaj do oglądania ciasnych szczegółów trasowania.",
        "guidelineTitle": "Wygenerowany YAML to punkt wyjścia",
        "guidelineNotice": "Działa tak, jak został wygenerowany, ale traktuj go jako wskazówkę i dostosuj do własnego sprzętu i potrzeb. Prawdziwa wartość tkwi w protokołach ESPHome Manager: znajduje każde urządzenie ESPHome, które zachowuje prefiks węzła oraz nazwy usług i pola swojej roli, utrzymuje je zsynchronizowane z alarmem, sprawdza jego połączenie i przepuszcza jego polecenia przez zwykłe kontrole bezpieczeństwa RUBISE. Pomoc wymienia każdą usługę."
      },
      "ui": {
        "actionButtons": "Przyciski akcji",
        "activeBuzzer": "Aktywny brzęczyk",
        "activeBuzzerSounder": "Aktywny brzęczyk / sygnalizator dźwiękowy",
        "advanced": "Zaawansowane",
        "advancedPathBoardsNotListed": "Zaawansowana ścieżka dla płytek, których nie ma na liście powyżej. Wpisz dokładny identyfikator płytki ESPHome.",
        "alarmPanelWiringGuide": "Instrukcja okablowania panelu alarmowego",
        "alarmPanelWiringPreview": "Podgląd okablowania panelu alarmowego",
        "allListedLevelsEmittedExactly": "Wszystkie wymienione poziomy są emitowane dokładnie tak, jak wybrano. NONE wyłącza logi oprogramowania układowego; DEBUG, VERBOSE i VERY_VERBOSE włączają dodatkowo szeregowe logowanie UART z prędkością 115200 bodów.",
        "allowedControlledBenchSetupBut": "Dozwolone w kontrolowanej instalacji testowej, ale zdecydowanie niezalecane, ponieważ dopóki zapasowy punkt dostępu jest aktywny, może się z nim połączyć każdy w pobliżu.",
        "allowedControlledBenchSetupBut2": "Dozwolone w kontrolowanej instalacji testowej, ale zdecydowanie niezalecane.",
        "alwaysRequirePinLocally": "Zawsze wymagaj kodu PIN lokalnie",
        "anyInputCapableGpioChoose": "Dowolny GPIO obsługujący wejście, wybrany przez Ciebie. Podłącz ten pin ESP32 do wyprowadzenia TX modułu odcisków palców.",
        "anyOutputCapableGpioChoose": "Dowolny GPIO obsługujący wyjście, wybrany przez Ciebie. Podłącz ten pin ESP32 do wyprowadzenia RX modułu odcisków palców.",
        "apiEncryptionKeyCopied": "Klucz szyfrowania API został skopiowany.",
        "apiEncryptionKeyGeneratedSave": "Klucz szyfrowania API został wygenerowany. Zapisz moduł, aby zachować go w tym YAML.",
        "apiEncryptionKeyValue": "Wartość klucza szyfrowania API",
        "apiSecretName": "Nazwa sekretu API",
        "arduinoDefaultAlarmPanelCredential": "Arduino jest domyślne dla wersji panelu alarmowego, czytnika poświadczeń i kontrolera stanu, ale możesz je zmienić, jeśli chcesz przetestować inny framework.",
        "armingRepeatInterval": "Interwał powtarzania podczas uzbrajania",
        "assignManagedSensor": "przypisz zarządzany czujnik",
        "backendStillValidatesEveryCommand": "Backend nadal weryfikuje każde polecenie; ta opcja określa tylko, kiedy fizyczny panel prosi o potwierdzenie lokalnie.",
        "backlightGpio": "GPIO podświetlenia",
        "base64Hint": "ESPHome oczekuje wartości base64 wygenerowanej z 32 losowych bajtów.",
        "beepDuringArmingCountdown": "Sygnał dźwiękowy podczas odliczania uzbrajania",
        "beepDuringTrigger": "Sygnał dźwiękowy przy wyzwoleniu",
        "beepSensorEvents": "Sygnał dźwiękowy przy zdarzeniach czujników",
        "beepStateChanges": "Sygnał dźwiękowy przy zmianie stanu",
        "bindEachLed": "Przypisz każde wyjście diody LED do zarządzanego czujnika RUBISE. Zastępuje to dawne sztywne nazewnictwo {{first}}, {{second}} i podobne.",
        "blueLed": "Niebieska dioda LED",
        "boardIdHint": "Wybierz identyfikator płytki ESPHome osobno od frameworka. Przekaźnik domyślnie używa ESP-IDF; panel alarmowy, czytnik poświadczeń i kontroler stanu używają Arduino.",
        "boardPreset": "Profil płytki",
        "boardSpiDefaults": "Użyj domyślnych wartości SPI płytki",
        "builderGeneratesEsphomeMatrixKeypad": "Generator tworzy matrix_keypad z ESPHome oraz key_collector. Jeśli naciśnięcie 2 daje 4, a A daje *, okablowanie wierszy i kolumn jest zamienione.",
        "buzzerBeepDuration": "Czas trwania sygnału brzęczyka",
        "buzzerSignalGpio": "GPIO sygnału brzęczyka",
        "buzzerVoltage": "Napięcie brzęczyka",
        "chooseHomeAlarmManagedSensor": "Wybierz zarządzany czujnik RUBISE, który ma zapalać tę diodę LED.",
        "clearGpios": "Wyczyść GPIO",
        "clockFormat": "Format zegara",
        "colorTag": "Etykieta koloru",
        "columnsFirst": "najpierw kolumny",
        "columnsFirst2": "Najpierw kolumny",
        "commandFeedbackWakeDuration": "Czas czuwania po poleceniu",
        "commonAnodeShownFourthLed": "Wspólna anoda jest pokazana tylko jako czwarty pin diody LED. Okablowanie zasilania i wspólne celowo nie jest prowadzone.",
        "commonCathodeShownFourthLed": "Wspólna katoda jest pokazana tylko jako czwarty pin diody LED. Okablowanie masy i wspólne celowo nie jest prowadzone.",
        "compactDashboardLayoutEnabledLarger": "Dla większych grup czujników aktywny jest kompaktowy układ panelu.",
        "connectPn532Sck": "Podłącz do SCK modułu PN532.",
        "connectorOrder": "Kolejność złączy",
        "connectorOrderCurrently": "Bieżąca kolejność złączy to {{order}}.",
        "connectorOrderPreviewNote": "Kolejność złączy: {{order}} · Podgląd używa bieżących wyborów GPIO w generatorze.",
        "connectorShort": "Złącze: {{order}}",
        "controlsSmallClockShownGenerated": "Steruje małym zegarem pokazywanym na ekranach generowanych paneli alarmowych.",
        "copied": "Skopiowano!",
        "copy": "Kopiuj",
        "copyFailedSelectTextCopy": "Kopiowanie nie powiodło się. Zaznacz tekst i skopiuj go ręcznie.",
        "credentialOutput": "Wyjście poświadczeń",
        "credentials": "Poświadczenia",
        "currentlyDisabled": "obecnie wyłączone",
        "customBoardHasNoKnown": "Ta niestandardowa płytka nie ma znanych domyślnych wartości SPI. Wybierz wszystkie trzy piny magistrali.",
        "customSpiStored": "Piny niestandardowej magistrali SPI są zapisane w definicji tego panelu.",
        "dedicatedPn532ChipSelectPin": "Dedykowany pin wyboru układu (chip select) dla PN532.",
        "defaultBackendBehaviorRequiresPin": "Domyślnie backend wymaga kodu PIN do rozbrojenia, chyba że RUBISE skonfigurowano inaczej.",
        "defaultOneBeepPerSecond": "Domyślnie rozlega się jeden sygnał na sekundę, gdy panel czeka lub się uzbraja.",
        "defaultPathLowCurrentActive": "Domyślna ścieżka dla niskoprądowych aktywnych brzęczyków, które można zasilać bezpośrednio z GPIO 3,3 V.",
        "definitionValidationFoundIssues": "Walidacja definicji wykryła problemy.",
        "definitionValidationPassed": "Walidacja definicji zakończyła się powodzeniem.",
        "deviceSlug": "Skrócona nazwa urządzenia",
        "disabled": "wyłączone",
        "disabledBecauseSetupApOpen": "Wyłączone, ponieważ punkt dostępu konfiguracji jest otwarty.",
        "discreteLedCount": "Liczba pojedynczych diod LED",
        "display": "Wyświetlacz",
        "displayBacklight": "Podświetlenie wyświetlacza",
        "displayDisabled": "Wyświetlacz wyłączony",
        "displayI2cAddress": "Adres I2C wyświetlacza",
        "displayPreset": "Profil wyświetlacza",
        "displayReset": "Reset wyświetlacza",
        "displayUpdateInterval": "Interwał odświeżania wyświetlacza",
        "displayedHomeAssistantUsedFallback": "Wyświetlana w Home Assistant i używana jako nazwa zapasowego punktu dostępu konfiguracji.",
        "displayedHomeAssistantUsedSetup": "Wyświetlana w Home Assistant i używana jako etykieta punktu dostępu konfiguracji.",
        "eachLedSlotBindsOne": "Każde miejsce diody LED jest powiązane z zarządzanym czujnikiem. Kilka diod LED może świecić jednocześnie.",
        "editMs": "Edytuj w ms",
        "editSeconds": "Edytuj w sekundach",
        "effectiveMatrixMapping": "Rzeczywiste mapowanie macierzy",
        "enableActiveBuzzerSounder": "Włącz aktywny brzęczyk / sygnalizator dźwiękowy",
        "enableAs608GrowFingerprintReader": "Włącz czytnik odcisków palców AS608 / Grow",
        "enableMatrixKeypad": "Włącz klawiaturę macierzową",
        "enablePhysicalActionButtons": "Włącz fizyczne przyciski akcji",
        "enablePn532NfcReaderSpi": "Włącz czytnik NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Domyślnie włączone, aby panel było słychać, gdy alarm zostanie wyzwolony.",
        "enabledLedChannels": "Włączone kanały diod LED",
        "enablesDetailedFingerprintComponentMessages": "Włącza szczegółowe komunikaty komponentu odcisków palców, gdy poziom logów to DEBUG lub bardziej szczegółowy. Wybrany poziom logów nadal ma pierwszeństwo, a GPIO1/GPIO3 pozostają zarezerwowane, gdy używa ich czytnik.",
        "encryptedApiKeyEsphome2026": "Zaszyfrowane kluczem API (ESPHome 2026.9 lub nowszy)",
        "esp32ControllerOutputPn532Mosi": "Wyjście kontrolera ESP32 do MOSI modułu PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF jest domyślne dla wersji przekaźnika.",
        "espIdfDefaultsCanVery": "Domyślne wartości ESP-IDF mogą być zbyt krótkie dla okablowania OLED na granicy stabilności. Użyj 10 ms lub 13 ms, gdy wyświetlacz odpowiada NACK lub sporadycznie zgłasza błędy.",
        "esphomeApiEncryptionExpectsBase64": "Szyfrowanie API ESPHome wymaga base64 wygenerowanego z dokładnie 32 losowych bajtów.",
        "esphomeDefault50khz": "Domyślne ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Używaj tego tylko wtedy, gdy Twój ESPHome Device Builder jest starszy niż 2026.9 i nie zna szyfrowania OTA. Hasło uwierzytelnia aktualizacje, ale oprogramowanie układowe jest wysyłane bez szyfrowania, a ESPHome 2026.9+ ostrzega, że marnuje to flash i RAM. Urządzenie, na którym już działa zaszyfrowane oprogramowanie układowe, wymaga w tym trybie instalacji z buildera 2026.9+ (lub wgrania przez USB), zanim starszy builder będzie mógł je zaktualizować.",
        "esphomeFrameworkDefault": "Domyślne ESPHome / frameworka",
        "esphomeManagerCompatibility": "Zgodność z ESPHome Manager",
        "esphomeNodeNameHaService": "Nazwa węzła ESPHome. Prefiks usługi HA używa podkreśleń zamiast myślników.",
        "esphomeNodeNameKeepLowercase": "Nazwa węzła ESPHome. Pisz ją małymi literami z myślnikami.",
        "esphomeNodeNameLowercaseLetters": "Nazwa węzła ESPHome. Używaj małych liter, cyfr i myślników.",
        "esphomeReportsDisplayCommunicationFailed": "Jeśli ESPHome zgłasza niepowodzenie komunikacji z wyświetlaczem, zacznij od wartości domyślnej lub 50 kHz, potwierdź adres w logu skanowania I2C, a następnie sprawdź okablowanie SDA/SCL i rezystory podciągające.",
        "esphomeSecretsYamlReferences": "Użyj odwołań do secrets.yaml z ESPHome",
        "expandPreview": "Rozwiń podgląd",
        "expandTimingLedBehaviorControls": "Rozwiń, aby zobaczyć ustawienia czasu i zachowania diod LED. Domyślnie są ukryte, aby najczęstsze okablowanie pozostało czytelne.",
        "expandedViewDisplayBusPer": "Rozwinięty widok magistrali wyświetlacza i wyjść diod LED dla poszczególnych czujników.",
        "expandedViewEsp32RelayBoard": "Rozwinięty widok płytki przekaźnika ESP32 i okablowania odbiornika RF.",
        "expandedViewKeypadDisplayLeds": "Rozwinięty widok klawiatury, wyświetlacza, diod LED, brzęczyka i prowadzenia opcjonalnych modułów.",
        "fingerprintReader": "Czytnik odcisków palców",
        "fingerprintSensing": "Wykrywanie odcisku palca",
        "fingerprintStartupDiagnostics": "Diagnostyka odcisków palców przy starcie",
        "fingerprintUartBaudRate": "Prędkość UART czytnika odcisków palców (baud)",
        "fingerprintWorkflow": "Otwarto przepływ odcisków palców „{{action}}”. Przejrzyj wygenerowane oprogramowanie układowe przed instalacją.",
        "fingerprintWorkflowStage": "Otwarto przepływ odcisków palców „{{action}}” dla etapu {{stage}}. Przejrzyj, pobierz i zainstaluj wyróżniony etap oprogramowania układowego.",
        "firmwareUpdatesApiEncryptionKey": "Aktualizacje oprogramowania układowego używają klucza szyfrowania API, więc transfer jest szyfrowany i osobne hasło OTA nie jest potrzebne. Wymaga ESPHome Device Builder 2026.9 lub nowszego. Jeśli urządzenie nadal działa na oprogramowaniu zbudowanym w ESPHome starszym niż 2026.9, builder nie wyśle do niego zaszyfrowanej aktualizacji: zainstaluj raz w trybie starszym z buildera 2026.9+, a potem wróć do trybu zwykłego.",
        "firstKeypadWiresInterpretedColumns": "Pierwsze przewody klawiatury są odczytywane jako kolumny, pozostałe jako wiersze.",
        "firstKeypadWiresInterpretedRows": "Pierwsze przewody klawiatury są odczytywane jako wiersze, pozostałe jako kolumny.",
        "followRubiseBackendPolicy": "Stosuj zasady backendu RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Wyświetlana nazwa urządzenia",
        "future": "przyszłe",
        "generatedPanelServicesMatchAlarm": "Generowane usługi panelu odpowiadają roli alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update oraz wywołania wychodzące arm/disarm/keypad_intent. Panele alarmowe używają usług ESPHome API w Home Assistant, a nie MQTT.",
        "generatedServicesMatchCredentialReader": "Generowane usługi odpowiadają roli credential_reader: kanonicznemu wejściu credential_scan oraz powiązanym usługom informacji zwrotnej czytnika, rejestracji, identyfikacji i stanu. To urządzenie nigdy nie udostępnia poleceń uzbrajania ani rozbrajania i nigdy nie autoryzuje poświadczeń lokalnie.",
        "generationBlockedValidation": "Generowanie zablokowane przez walidację.",
        "genericSensorType": "ogólny",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 to zalecana wartość domyślna dla typowych wersji przekaźnika ESP32. Piny powyżej GPIO39 są pokazane do planowania, ale walidacja blokuje je dla ESP32.",
        "gpioAssignments": "Przypisania GPIO",
        "gpioNumber": "Numer GPIO",
        "greenLed": "Zielona dioda LED",
        "ground3v3OtherCommonReturn": "Masa, 3V3 i inne wspólne linie powrotne są celowo pominięte, aby prowadzenie pozostało czytelne.",
        "groundReturnShownPinoutRouted": "Masa/powrót jest pokazana tylko w rozkładzie pinów. Podgląd z prowadzeniem rysuje wyłącznie ścieżkę sygnału.",
        "howLongDisplayStaysAwake": "Jak długo wyświetlacz pozostaje aktywny po zmianie stanu lub ponownym połączeniu.",
        "howLongEachSensorLed": "Jak długo dioda LED każdego czujnika pozostaje zapalona po aktywności.",
        "howLongPairingSuccessDuplicate": "Jak długo komunikaty o udanym, zduplikowanym lub nieudanym parowaniu pozostają widoczne.",
        "howLongSensorActivityStays": "Jak długo aktywność czujnika pozostaje widoczna na wyświetlaczu.",
        "howLongStartupScreenStays": "Jak długo ekran startowy pozostaje widoczny po włączeniu zasilania.",
        "howLongStartupStatusLed": "Jak długo stan startowy i autotest diod LED pozostają aktywne po włączeniu zasilania.",
        "howManyPerSensorLeds": "Ile diod LED na czujnik ma sterować ten panel.",
        "i2cAddress": "Adres I2C",
        "i2cBusSpeed": "Prędkość magistrali I2C",
        "i2cDisplayHeader": "Nagłówek wyświetlacza I2C",
        "i2cTimeout": "Limit czasu I2C",
        "inputFeedbackWakeDuration": "Czas czuwania po wprowadzeniu",
        "integratedHomeAlarmRfBridge": "Wbudowany RF Bridge RUBISE",
        "keep0DoNotWant": "Zostaw 0, jeśli ruch heartbeat nie ma budzić wyświetlacza panelu.",
        "keypad": "Klawiatura",
        "keypadConnectorStatus": "Kolejność złączy klawiatury ustawiona na {{order}}. Rzeczywiste wiersze: {{rows}}. Rzeczywiste kolumny: {{columns}}.",
        "keypadDisabled": "Klawiatura wyłączona",
        "keypadRecommendedDefaults": "Zalecane wartości domyślne: A = Uzbrój (w domu), B = Uzbrój (poza domem), C = Wyczyść wpis, D = Rozbrój. Klawisz # może potwierdzać rozbrojenie, a klawisz * może czyścić wpisany kod PIN.",
        "keypadSize": "Rozmiar klawiatury",
        "keypadTransposedHint": "Jeśli klawisze wydają się zamienione, zmień powyższy przełącznik kolejności złączy zamiast przepisywać każdy pin ręcznie.",
        "keypadWithSize": "Klawiatura {{size}}",
        "label": "Etykieta",
        "ledCommandDuration": "Czas świecenia diody przy poleceniu",
        "ledCommandFeedback": "Dioda LED przy potwierdzeniu polecenia",
        "ledDuringPairing": "Dioda LED podczas parowania",
        "ledHeartbeatDuration": "Czas świecenia diody przy heartbeat",
        "ledHoldDuration": "Czas podtrzymania diody LED",
        "ledPairingResult": "Dioda LED przy wyniku parowania",
        "ledSelfTestDuration": "Czas autotestu diod LED",
        "ledSensorEventDuration": "Czas świecenia diody przy zdarzeniu czujnika",
        "ledSensorEvents": "Diody LED przy zdarzeniach czujników",
        "ledSlotCount": "Liczba miejsc diod LED",
        "ledStartupSelfTest": "Autotest diod LED przy starcie",
        "ledStateHeartbeat": "Dioda LED przy heartbeat stanu",
        "ledStateUpdates": "Diody LED przy aktualizacjach stanu",
        "ledTriggeredAlarm": "Dioda LED przy wyzwolonym alarmie",
        "ledType": "Typ diody LED",
        "leds": "Diody LED",
        "legacyOtaPasswordEsphomeDevice": "Stare hasło OTA (ESPHome Device Builder starszy niż 2026.9)",
        "lengthEachOffBeepPulse": "Czas trwania każdego impulsu sygnału.",
        "loggerLevel": "Poziom logów",
        "lowCurrent33vActive": "Niskoprądowe aktywne brzęczyki 3,3 V często można zasilać bezpośrednio z GPIO ESP32, ale najpierw sprawdź pobór prądu.",
        "lowerValuesMakeKeypadPresses": "Niższe wartości sprawiają, że naciśnięcia klawiszy szybciej pojawiają się na ekranie, kosztem częstszego przerysowywania.",
        "lowerValuesRedrawOledMore": "Niższe wartości przerysowują OLED częściej i szybciej odzwierciedlają zmiany.",
        "managedSensor": "Zarządzany czujnik",
        "managedSensorLabelsComeHome": "Etykiety zarządzanych czujników pochodzą z RUBISE. Zasilanie i masa zostały pominięte, aby ścieżka sygnału pozostała czytelna.",
        "managedSensorLedMap": "Mapa diod LED zarządzanych czujników",
        "manualBoardId": "Ręczny identyfikator płytki",
        "mapsOneGpioOutputOne": "Powiąż wyjście GPIO ze wskaźnikiem aktywności zarządzanego czujnika.",
        "matrixColumns": "Kolumny: {{pins}}",
        "matrixRows": "Wiersze: {{pins}}",
        "milliseconds": "Milisekundy",
        "moduleDuplicated": "Moduł zduplikowany.",
        "moduleSaved": "Moduł zapisany.",
        "mostGrowCompatibleReaders57600": "Większość czytników zgodnych z Grow używa 57600. Zmieniaj to tylko wtedy, gdy dokumentacja czytnika podaje inną prędkość.",
        "mostSmallOleds0x3cTry": "Większość małych wyświetlaczy OLED używa 0x3C; jeśli panel nie odpowiada, spróbuj 0x3D.",
        "mustLeast8CharactersUsed": "Jeśli używane, musi mieć co najmniej 8 znaków.",
        "n100khzStandardMode": "100 kHz — tryb standardowy",
        "n10khzConservativeOledDefault": "10 kHz — ostrożna wartość dla OLED",
        "n10khzTroubleshootingLongWires": "10 kHz — diagnostyka / długie przewody",
        "n10msRecommendedEspIdfOled": "10 ms — zalecane przy diagnozowaniu OLED z ESP-IDF",
        "n13msEspIdfMaximum": "13 ms — maksimum ESP-IDF",
        "n1Led": "1 dioda LED",
        "n2Leds": "2 diody LED",
        "n33vActiveBuzzer": "Aktywny brzęczyk 3,3 V",
        "n33vActiveBuzzerDirect": "Aktywny brzęczyk 3,3 V · możliwy bezpośredni GPIO przy niskim prądzie",
        "n3Leds": "3 diody LED",
        "n3x3KeypadsCanCollectDigits": "Klawiatury 3x3 mogą zbierać tylko cyfry 1–9. Dodaj przyciski akcji dla poleceń uzbrajania i rozbrajania.",
        "n433MhzRfReceiver": "Odbiornik RF 433 MHz",
        "n50khzConservative": "50 kHz — ostrożnie",
        "n50khzModerate": "50 kHz — umiarkowanie",
        "n50msArduinoStyleForgivingTimeout": "50 ms — łagodny limit czasu w stylu Arduino",
        "n5vActiveBuzzer": "Aktywny brzęczyk 5 V",
        "n5vActiveBuzzerDriverTransistor": "Aktywny brzęczyk 5 V · wymagany sterownik lub tranzystor",
        "n5vActiveBuzzersShouldDriven": "Aktywne brzęczyki 5 V należy sterować przez tranzystor lub stopień sterownika, a nie bezpośrednio z pinu ESP32.",
        "noBoardSelected": "Nie wybrano płytki",
        "noManagedSensorsAvailableYet": "Nie ma jeszcze dostępnych zarządzanych czujników. Najpierw dodaj je w obszarze Czujniki/Urządzenia, a potem wróć tutaj, aby przypisać je do miejsc diod LED.",
        "noOutgoingServices": "brak usług wychodzących",
        "noTagGeneric": "Brak taga / ogólny",
        "none": "brak",
        "normalizedEsphome": "znormalizowane w ESPHome",
        "notUsed": "Nieużywane",
        "offDefaultBecauseStateChanges": "Domyślnie wyłączone, ponieważ zmiany stanu zwykle i tak widać na ekranie.",
        "offDefaultKeepNormalActivity": "Domyślnie wyłączone, aby zwykła aktywność pozostawała cicha.",
        "oledDisplay": "Wyświetlacz OLED",
        "oneTwoThreeChannelsDepending": "Użyj jednego, dwóch lub trzech kanałów, zależnie od tego, ile kolorów diod LED faktycznie podłączono.",
        "openSectionTuneDisplayWording": "Otwórz tę sekcję, aby dostosować teksty wyświetlacza przy starcie, zdarzeniach czujników, nakładkach alarmowych i parowaniu.",
        "openSectionTuneTextPrinted": "Otwórz tę sekcję, aby dostosować tekst wyświetlany na ekranie panelu. Każda grupa poniżej steruje innym momentem pracy panelu.",
        "openSetupApWithoutPassword": "Otwórz punkt dostępu konfiguracji bez hasła",
        "optionalBacklightControlTftPresets": "Opcjonalne sterowanie podświetleniem dla profili TFT.",
        "optionalConnectReaderPinExplicitly": "Opcjonalne. Podłączaj tylko do pinu czytnika wyraźnie oznaczonego jako WAKEUP, TOUCH lub wykrywanie palca; w przeciwnym razie zostaw puste.",
        "optionalModules": "Moduły opcjonalne",
        "optionalOledsRequiredSomeTft": "Opcjonalne dla OLED; wymagane w niektórych profilach TFT.",
        "optionalResetLineDisplaysExpose": "Opcjonalna linia resetu dla wyświetlaczy, które ją mają.",
        "optionalTftBacklightControl": "Opcjonalne sterowanie podświetleniem TFT.",
        "otaPasswordValue": "Wartość hasła OTA",
        "otaSecretName": "Nazwa sekretu OTA",
        "otaUpdateSecurity": "Bezpieczeństwo aktualizacji OTA",
        "outputStaysConfiguredHoldTime": "To wyjście pozostaje aktywne przez skonfigurowany czas podtrzymania, gdy powiązany czujnik zgłasza aktywność.",
        "pairingResultWakeDuration": "Czas czuwania po wyniku parowania",
        "pathDesignedActiveBuzzersBuilt": "Ta ścieżka jest przeznaczona dla aktywnych brzęczyków z wbudowanym generatorem. ESP32 jedynie włącza i wyłącza brzęczyk, tworząc sygnały alarmu.",
        "pinMaxLength": "Maksymalna długość kodu PIN",
        "pinPolicyArming": "Zasady kodu PIN dla uzbrajania",
        "pinPolicyDisarming": "Zasady kodu PIN dla rozbrajania",
        "pinoutPreview13Discrete": "Podgląd rozkładu pinów dla 1–3 pojedynczych diod LED",
        "pinsColumnsThenRows": "Piny 1–{{count}} są traktowane jako kolumny, następnie piny {{start}}–{{end}} jako wiersze.",
        "pinsColumnsThenRows_one": "Piny 1–{{count}} są traktowane jako kolumny, następnie piny {{start}}–{{end}} jako wiersze.",
        "pinsColumnsThenRows_few": "Piny 1–{{count}} są traktowane jako kolumny, następnie piny {{start}}–{{end}} jako wiersze.",
        "pinsColumnsThenRows_many": "Piny 1–{{count}} są traktowane jako kolumny, następnie piny {{start}}–{{end}} jako wiersze.",
        "pinsRowsThenColumns": "Piny 1–{{count}} są traktowane jako wiersze, następnie piny {{start}}–{{end}} jako kolumny.",
        "pinsRowsThenColumns_one": "Piny 1–{{count}} są traktowane jako wiersze, następnie piny {{start}}–{{end}} jako kolumny.",
        "pinsRowsThenColumns_few": "Piny 1–{{count}} są traktowane jako wiersze, następnie piny {{start}}–{{end}} jako kolumny.",
        "pinsRowsThenColumns_many": "Piny 1–{{count}} są traktowane jako wiersze, następnie piny {{start}}–{{end}} jako kolumny.",
        "pn532Cs": "CS modułu PN532",
        "pn532GndGround": "GND modułu PN532 -> Masa",
        "pn532OutputEsp32ControllerInput": "Wyjście PN532 do wejścia kontrolera ESP32.",
        "pn532SpiClock": "Zegar SPI modułu PN532",
        "pn532SpiWiring": "Okablowanie SPI modułu PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modułu PN532 -> 3V3 (sprawdź swoją płytkę)",
        "presetsLimitedVerifiedEsphomeDriver": "Profile są ograniczone do zweryfikowanych kombinacji sterownika i magistrali ESPHome, a nie do ogólnych nazw handlowych.",
        "previewShowsCurrentDisplayBus": "Podgląd pokazuje bieżące okablowanie magistrali wyświetlacza oraz mapę miejsc diod LED powiązanych z zarządzanymi czujnikami RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Podgląd pokazuje tylko fizyczne okablowanie odbiornika.",
        "quickVisualCheckBeforeSaving": "Szybka kontrola wzrokowa przed zapisem lub wgraniem. Pokazuje bieżący plan pinów, kolejność złączy i moduły opcjonalne.",
        "rc522GndGround": "GND modułu RC522 -> Masa",
        "rc522ResetNotConnected": "RESET modułu RC522 -> Niepodłączone",
        "rc522Vcc3v3": "VCC modułu RC522 -> tylko 3V3",
        "readsIso14443NfcTags": "Odczytuje tagi NFC ISO 14443-A i wysyła każdy UID do menedżera poświadczeń RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Zalecana alternatywa dla RC522. RC522 i PN532 wzajemnie się wykluczają w jednej definicji panelu.",
        "recommendedDefaultGpio4DataCommon": "Zalecana wartość domyślna: użyj GPIO4 dla DATA w typowych wersjach przekaźnika ESP32. Podgląd podąża za bieżącym wyborem w generatorze.",
        "recommendedGpios": "Użyj zalecanych GPIO",
        "recommendedGpiosMirrorKnownGood": "Zalecane GPIO odtwarzają sprawdzony układ poprzedniego kontrolera. Dostosuj je, jeśli Twoje okablowanie jest inne.",
        "recommendedGpiosPreselectedWorkingBaseline": "Zalecane GPIO są wstępnie wybrane, aby uzyskać działającą bazę. Zmień dowolne z nich, aby pasowały do Twojego okablowania.",
        "recommendedHomeAssistantAllowsAction": "Zalecane. Gdy Home Assistant dopuszcza akcję bez kodu PIN, wymagaj naciśnięcia # przed wysłaniem, aby uniknąć przypadkowej aktywacji.",
        "redLed": "Czerwona dioda LED",
        "relayConnectionCaption": "Podgląd pokazuje tylko fizyczne podłączenie odbiornika: DATA -> {{pin}}, a także 3V3 i GND.",
        "relayManagerCompat": "Wygenerowane serie przekaźnika są wysyłane przez {{burst}}, węzeł zgłasza się przez {{ping}}, a przekaźnik udostępnia {{outgoing}} do synchronizacji sterowanej przez menedżera. Bieżący profil roli przekaźnika: przychodzące {{incoming}}.",
        "relayV3SendsRawRf": "Przekaźnik wysyła surowe serie RF zarządzaną ścieżką wbudowanego RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Plik urządzenia jest otwarty. Wygeneruj go ponownie, sprawdź i samodzielnie wgraj do urządzenia.",
        "relayWiringGuide": "Instrukcja okablowania przekaźnika",
        "relayWiringPreview": "Podgląd okablowania przekaźnika",
        "requireConfirmationPinFreeActions": "Wymagaj potwierdzenia dla akcji bez kodu PIN",
        "resolvedSpiBus": "Magistrala SPI rozpoznana: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Odebrano serię RF",
        "rfBurstTarget": "Cel serii RF",
        "rfReceiverGpio": "GPIO odbiornika RF",
        "routingLegend": "Legenda prowadzenia",
        "rowsFirst": "najpierw wiersze",
        "rowsFirst2": "Najpierw wiersze",
        "rubisePanelSetting": "Użyj ustawienia panelu RUBISE",
        "saveBeforeGenerating": "Zapisz moduł przed wygenerowaniem YAML, aby wyeksportowane zostało zamienione mapowanie.",
        "savedModuleUsedOptionalSecrets": "Zapisywane razem z tym modułem i używane w opcjonalnym podglądzie secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Zapisywane razem z tym modułem i wpisywane bezpośrednio do głównego YAML.",
        "screenText": "Tekst na ekranie",
        "seconds": "Sekundy",
        "secretsModeExplainer": "Tryb secrets.yaml utrzymuje główny YAML urządzenia w czystości i odwołuje się do nazw przechowywanych w secrets.yaml ESPHome. Tryb zwykły zapisuje rzeczywiste wartości kluczy i haseł bezpośrednio w wygenerowanym YAML.",
        "secretsModeKeepsMainYaml": "Tryb sekretów utrzymuje główny YAML w czystości i może wygenerować odpowiadający mu podgląd secrets.yaml. Tryb zwykły zapisuje wrażliwe wartości bezpośrednio w YAML urządzenia.",
        "secretsYamlKeyFallbackProvisioning": "Klucz secrets.yaml dla hasła zapasowego punktu dostępu konfiguracji. Hasła ESPHome/WPA muszą mieć co najmniej 8 znaków.",
        "secretsYamlKeyUsedEsphome": "Klucz secrets.yaml używany przez ESPHome do szyfrowania API.",
        "secretsYamlKeyUsedLegacy": "Klucz secrets.yaml używany dla starego hasła OTA ESPHome.",
        "selectGpio": "Wybierz GPIO",
        "selectManagedSensor": "Wybierz zarządzany czujnik",
        "sendWithoutPin": "Wyślij bez kodu PIN",
        "sensorEventRepeatInterval": "Interwał powtarzania zdarzeń czujników",
        "sensorEventWakeDuration": "Czas czuwania na zdarzenie czujnika",
        "sensorLeds": "Diody LED czujników",
        "sensorOfType": "Czujnik typu {{type}}",
        "sensorWakeDuration": "Czas czuwania na czujnik",
        "sentUpstreamHomeAlarm": "wysłano do RUBISE",
        "setHardwareSwitchesJumpersSpi": "Przed włączeniem zasilania ustaw sprzętowe przełączniki/zworki w tryb SPI",
        "setPn532BoardSwitchesJumpers": "Przed włączeniem zasilania ustaw przełączniki lub zworki na płytce PN532 w tryb SPI. Przestrzegaj wymagań napięciowych wydrukowanych na Twoim konkretnym module.",
        "setupApPasswordValue": "Wartość hasła punktu dostępu konfiguracji",
        "setupApSecretName": "Nazwa sekretu punktu dostępu konfiguracji",
        "setupApSecurity": "Bezpieczeństwo punktu dostępu konfiguracji",
        "shownHomeAssistantUsedSetup": "Wyświetlana w Home Assistant i używana jako nazwa punktu dostępu konfiguracji.",
        "showsTimeAlarmStateMost": "Pokazuje czas, stan alarmu i ostatnią aktywność zarządzanego czujnika.",
        "signalFlow": "Przepływ sygnału",
        "singleColumnLayoutShownSmaller": "Dla mniejszych grup czujników pokazywany jest układ jednokolumnowy.",
        "singleLedsShownStandardTwo": "Pojedyncze diody LED są pokazane jako standardowe elementy dwupinowe. Linie zasilania i wspólnego powrotu widać tylko w rozkładzie pinów i nie są prowadzone.",
        "spiDisplayHeader": "Nagłówek wyświetlacza SPI",
        "startupMessageDuration": "Czas trwania komunikatu startowego",
        "startupScreenDuration": "Czas trwania ekranu startowego",
        "stateChangeRepeatInterval": "Interwał powtarzania zmian stanu",
        "stateCheckerCaption": "Kontroler stanu wiąże każde miejsce diody LED z zarządzanym czujnikiem RUBISE, więc panel na urządzeniu odzwierciedla rzeczywiste identyfikatory menedżera czujników zamiast stałych nazw.",
        "stateCheckerReusesVerifiedDisplay": "Kontroler stanu ponownie wykorzystuje listę zweryfikowanych profili wyświetlaczy panelu alarmowego, ale tutaj generowane są tylko funkcje wyświetlacza i wyjść.",
        "stateCheckerUsesManagedSensor": "Kontroler stanu używa identyfikatorów zarządzanych czujników RUBISE. Przypisuj czujniki w tym generatorze, zamiast na stałe wpisywać sensor_1, sensor_2 itd.",
        "stateCheckerWiringGuide": "Instrukcja okablowania kontrolera stanu",
        "stateCheckerWiringPreview": "Podgląd okablowania kontrolera stanu",
        "stateHeartbeatWakeDuration": "Czas czuwania na heartbeat stanu",
        "stateUpdateWakeDuration": "Czas czuwania na aktualizację stanu",
        "stateWakeDuration": "Czas czuwania na stan",
        "switchBetweenSecondsMillisecondsEditing": "Przełączaj między sekundami a milisekundami podczas edycji czasów wyświetlacza i diod LED.",
        "taggedBlue": "Oznaczona jako niebieska",
        "taggedGreen": "Oznaczona jako zielona",
        "taggedRed": "Oznaczona jako czerwona",
        "theseLabelsFeedStraightGenerated": "Te etykiety bezpośrednio zasilają wygenerowaną lambdę wyświetlacza, więc po eksporcie możesz zmieniać teksty panelu bez ręcznej edycji YAML.",
        "theseLabelsFeedStraightGenerated2": "Te etykiety bezpośrednio zasilają wygenerowaną lambdę wyświetlacza kontrolera stanu, więc po eksporcie możesz dostosowywać teksty panelu bez ręcznej edycji YAML.",
        "timingEditorUnits": "Jednostki edytora czasów",
        "timingValuesStoredMillisecondsCan": "Czasy są przechowywane w milisekundach. Tutaj możesz edytować je w sekundach lub w surowych milisekundach.",
        "timingsOptionalDisplayWordingState": "Opcjonalne czasy i teksty wyświetlacza dla panelu kontrolera stanu.",
        "transistorDriverStage5vActive": "Dla aktywnych brzęczyków 5 V użyj tranzystora lub stopnia sterownika. Generator zachowuje tę samą logikę GPIO, ale tor sprzętowy musi być buforowany.",
        "triggerRepeatInterval": "Interwał powtarzania wyzwolenia",
        "triggeredWakeDuration": "Czas czuwania na wyzwolenie",
        "uartLinesCrossEsp32Tx": "Linie UART są skrzyżowane: TX ESP32 → RX czytnika oraz TX czytnika → RX ESP32. Użyj wspólnej masy i napięcia wymaganego przez dokładny model czytnika.",
        "unassigned": "Nieprzypisane",
        "upThreeSeparateSingleColor": "Użyj do trzech niezależnych jednokolorowych diod LED. Jeśli oznaczysz je jako czerwoną, zieloną i niebieską, będą działać jak dyskretny wskaźnik RGB.",
        "usedGenerateOptionalSecretsYaml": "Używane do wygenerowania opcjonalnego podglądu secrets.yaml. Jeśli podano, musi mieć co najmniej 8 znaków.",
        "usedGenerateOptionalSecretsYaml2": "Używane do wygenerowania opcjonalnego podglądu secrets.yaml.",
        "usedOledDisplayBus": "Używane dla magistrali wyświetlacza OLED.",
        "useful3x3KeypadsPanelsDedicated": "Przydatne dla klawiatur 3x3 lub paneli z dedykowanymi przyciskami W domu/Poza domem/Rozbrój.",
        "usesEsphomeFingerprintGrowOver": "Używa fingerprint_grow z ESPHome przez UART. Rejestracją i uwierzytelnianiem zajmuje się centralnie menedżer poświadczeń.",
        "vcc3v3GndGroundIrq": "VCC: tylko 3V3 · GND: Masa · IRQ: Niepodłączone",
        "visualGuideDisplayBusSensor": "Wizualny przewodnik po magistrali wyświetlacza i wyjściach diod LED czujników aktualnie przypisanych w generatorze.",
        "visualGuideEsp32RelayBoard": "Wizualny przewodnik po płytce przekaźnika ESP32 i okablowaniu odbiornika RF.",
        "wakeDisplayShowState": "Wybudź wyświetlacz / pokaż stan",
        "wiringBoardPins": "Piny na płytce",
        "wiringBoardPinsHelp": "Policz piny wzdłuż obu krawędzi płytki i wybierz tutaj tę samą liczbę.",
        "wiringBuiltInScreen": "Wbudowane w płytkę, nic nie trzeba podłączać.",
        "wiringChoiceCaution": "{{net}}, używany też przez sam ESP32",
        "wiringChoiceSwap": "{{net}}, zamień z {{pin}}",
        "wiringChoosePin": "Wybierz pin",
        "wiringClear": "Wyczyść zaznaczenia",
        "wiringFit": "Dopasuj do okna",
        "wiringFixAll": "Napraw wszystko",
        "wiringFixMove": "Przenieś na {{pins}}",
        "wiringFixScreen": "Użyj tych pinów",
        "wiringFixUse": "Użyj {{pins}}",
        "wiringGenericBoard": "RUBISE nie zna rozmieszczenia pinów na tej płytce, dlatego pokazuje tylko te używane. Kieruj się nazwami nadrukowanymi na płytce.",
        "wiringIntro": "Wskaż przewód, pin lub element, aby prześledzić połączenie. Odhaczaj każde połączenie po jego wykonaniu.",
        "wiringIssueBoot": "ESP32 przy starcie sprawdza też te piny: {{pins}}. Jeśli płytka nie uruchamia się, gdy wszystko jest podłączone, przenieś jeden z nich na inny pin.",
        "wiringIssueBuiltIn": "Ekran na tej płytce jest podłączony do stałych pinów, więc ustawienia muszą się zgadzać: {{pins}}.",
        "wiringIssueConflict": "{{pin}} jest używany więcej niż raz: {{parts}}.",
        "wiringIssueConsole": "Połączenie USB także używa tych pinów: {{pins}}. Wgrywanie przez USB może się nie udać, gdy coś jest do nich podłączone.",
        "wiringIssueFlash": "{{pin}} należy do własnej pamięci ESP32 i nie można go użyć.",
        "wiringIssueInputOnly": "{{pin}} może tylko odczytywać sygnały, więc nie może sterować: {{parts}}.",
        "wiringIssueMissing": "{{pin}} nie ma jeszcze pinu.",
        "wiringIssueNoPull": "{{pin}} nie ma w ESP32 rezystora podciągającego, więc {{parts}} wymaga dodania go ręcznie.",
        "wiringIssueNotOnBoard": "{{pin}} nie należy do pinów tej płytki.",
        "wiringIssueOctal": "Płytki z dodatkową pamięcią (nazwa modułu kończy się na R8 lub R16) używają do niej tych pinów: {{pins}}. Sprawdź swoją, zanim coś tam podłączysz.",
        "wiringMove": "{{pin}} jest na {{net}}. Wybierz podświetlony pin, aby go przenieść. Zielone piny są wolne. Pomarańczowe zajmuje inny przewód, który wtedy zamienia się miejscem, albo mają drugie zadanie w ESP32.",
        "wiringMoveMissing": "{{pin}} nie ma jeszcze pinu. Wybierz jeden z podświetlonych pinów.",
        "wiringMoveNone": "Żaden inny pin na tej płytce nie nadaje się dla {{pin}}.",
        "wiringMoveTo": "Przenieś na",
        "wiringNeedBaseResistor": "Rezystor 1 kΩ, do tranzystora",
        "wiringNeedBreadboard": "Płytka stykowa albo płytka do lutowania",
        "wiringNeedButton": "Przycisk",
        "wiringNeedBuzzer3": "Aktywny brzęczyk, 3,3 V",
        "wiringNeedBuzzer5": "Aktywny brzęczyk, 5 V",
        "wiringNeedLed": "Dioda LED",
        "wiringNeedLedResistor": "Rezystor 220–330 Ω, do diod LED",
        "wiringNeedPullResistor": "Rezystor 10 kΩ, do pinów bez wewnętrznego rezystora",
        "wiringNeedRgbAnode": "Dioda LED RGB, wspólna anoda",
        "wiringNeedRgbCathode": "Dioda LED RGB, wspólna katoda",
        "wiringNeedTransistor": "Tranzystor NPN, na przykład BC547 lub 2N2222",
        "wiringNeedUsb": "Kabel USB, który przesyła też dane, a nie tylko zasilanie",
        "wiringNeedWires": "Przewody połączeniowe, najlepiej kilka więcej",
        "wiringNeeds": "Co będzie potrzebne",
        "wiringNoFreePin": "Nie ma już na to wolnego pinu. Wyłącz któryś element albo użyj płytki z większą liczbą pinów.",
        "wiringNotConnected": "Niepodłączone",
        "wiringPinCount": "Liczba pinów: {{count}}",
        "wiringPlaceLeft": "Lewa krawędź płytki, pin {{hole}} od strony anteny",
        "wiringPlaceLeftInner": "Lewa strona, rząd wewnętrzny, pin {{hole}} od strony anteny",
        "wiringPlaceRight": "Prawa krawędź płytki, pin {{hole}} od strony anteny",
        "wiringPlaceRightInner": "Prawa strona, rząd wewnętrzny, pin {{hole}} od strony anteny",
        "wiringPreview": "Podgląd okablowania",
        "wiringPrint": "Drukuj",
        "wiringPrintCheck": "Sprawdź, zanim cokolwiek podłączysz",
        "wiringPrintPart": "Element",
        "wiringPrintPin": "Pin elementu",
        "wiringPrintPlace": "Gdzie go znaleźć",
        "wiringPrintProblems": "Rozwiąż te problemy, zanim cokolwiek podłączysz",
        "wiringPrintTarget": "Połącz z",
        "wiringPrintWires": "Połączenia",
        "wiringProgress": "Połączono {{done}} z {{total}}",
        "wiringRail": "Szyna {{net}}",
        "wiringRailHint": "Szyna to jeden długi rząd płytki stykowej albo mała listwa zaciskowa. Zasila ją jeden przewód z płytki, a każdy element, który potrzebuje {{net}}, podłącza się do niej.",
        "wiringRails": "Szyny zasilania",
        "wiringResistor": "Rezystor 220–330 Ω szeregowo z każdym kolorem",
        "wiringSave": "Zapisz obraz",
        "wiringStepBack": "Wstecz",
        "wiringStepCount": "Przewód {{step}} z {{total}}",
        "wiringStepDone": "Gotowe, dalej",
        "wiringStepPower": "Podczas podłączania przewodów płytka powinna być odłączona od zasilania.",
        "wiringStepSkip": "Pomiń",
        "wiringSteps": "Podłącz krok po kroku",
        "wiringStepsFinished": "Wszystko jest podłączone",
        "wiringStepsFinishedHelp": "Przed podłączeniem zasilania sprawdź jeszcze raz, czy żaden przewód 3V3 ani 5V nie dotyka GND.",
        "wiringStepsLeave": "Pokaż wszystko",
        "wiringTick": "{{part}}: {{pin}} do {{target}}",
        "wiringTransistor": "Użyj tranzystora NPN, na przykład BC547 lub 2N2222. Kolejność nóżek (C, B, E) zależy od typu, więc sprawdź swój.",
        "wiringUartCross": "TX i RX krzyżują się między modułem a płytką",
        "wiringVoltageChoice": "Sprawdź swój moduł: niektóre wymagają 3,3 V, inne 5 V.",
        "wiringWhichBoard": "Twoja płytka",
        "wiringWhichBoardHelp": "Płytki z tym identyfikatorem występują w kilku wersjach. Wybierz tę, która wygląda jak twoja.",
        "wiringZoomIn": "Powiększ",
        "wiringZoomOut": "Pomniejsz",
        "writePlainValuesYaml": "Zapisz zwykłe wartości w YAML",
        "writtenDirectlyMainYaml": "Zapisywane bezpośrednio w głównym YAML.",
        "writtenDirectlyMainYamlMust": "Zapisywane bezpośrednio w głównym YAML. Musi mieć co najmniej 8 znaków.",
        "yamlCopied": "YAML skopiowany.",
        "yamlGenerated": "YAML wygenerowany.",
        "messages": {
          "state_checker_startup": {
            "title": "Start i spoczynek",
            "description": "Otwiera tekst pokazywany, gdy wyświetlacz się uruchamia, czeka na czas lub jest odłączony od Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Tytuł startowy",
                "help": "Górny nagłówek pokazywany podczas startu."
              },
              "startup_line1": {
                "label": "Wiersz startowy 1",
                "help": "Główny wiersz startowy, gdy kontroler łączy się z siecią."
              },
              "startup_line2": {
                "label": "Wiersz startowy 2",
                "help": "Dodatkowy wiersz startowy pod nagłówkiem."
              },
              "no_time": {
                "label": "Etykieta braku czasu",
                "help": "Pokazywana, gdy kontroler nie ma jeszcze prawidłowego zegara."
              },
              "ha_off": {
                "label": "Etykieta HA offline",
                "help": "Pokazywana, gdy Wi-Fi działa, ale API HA jest offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Nakładki czujników i alarmu",
            "description": "Otwiera etykiety bieżącej aktywności czujników, zapasowej nazwy czujnika oraz komunikatów uzbrajania i odliczania.",
            "fields": {
              "sensor_title": {
                "label": "Tytuł zdarzenia czujnika",
                "help": "Pokazywany, dopóki aktywna jest nakładka diody LED lub zdarzenia czujnika."
              },
              "sensor_fallback": {
                "label": "Zapasowa nazwa czujnika",
                "help": "Używana, gdy Home Assistant nie podaje nazwy czujnika."
              },
              "alarm_fallback": {
                "label": "Zapasowa etykieta alarmu",
                "help": "Tekst zapasowy, jeśli wyzwolony alarm nie ma etykiety czujnika."
              },
              "pending_title": {
                "label": "Tytuł uzbrajania",
                "help": "Pokazywany, gdy system odlicza do stanu uzbrojonego."
              },
              "entry_title": {
                "label": "Tytuł opóźnienia wejścia",
                "help": "Pokazywany, gdy trwa odliczanie opóźnienia wejścia i alarm można jeszcze rozbroić."
              },
              "pending_default_mode": {
                "label": "Zapasowy tryb podczas uzbrajania",
                "help": "Używany, gdy brakuje tekstu trybu uzbrojonego."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Komunikaty parowania",
            "description": "Otwiera etykiety używane podczas parowania oraz dla wyników: udane, duplikat lub niepowodzenie.",
            "fields": {
              "pairing_title": {
                "label": "Tytuł parowania",
                "help": "Nagłówek pokazywany, dopóki aktywny jest tryb parowania."
              },
              "pairing_result_title": {
                "label": "Tytuł wyniku parowania",
                "help": "Nagłówek pokazywany po zakończeniu parowania."
              },
              "pairing_success": {
                "label": "Tekst udanego parowania",
                "help": "Główny tekst pokazywany po udanym parowaniu."
              },
              "pairing_duplicate": {
                "label": "Tekst zduplikowanego parowania",
                "help": "Główny tekst pokazywany, gdy czujnik jest już znany."
              },
              "pairing_fail": {
                "label": "Tekst nieudanego parowania",
                "help": "Główny tekst pokazywany po nieudanym parowaniu."
              }
            }
          },
          "startup_idle": {
            "title": "Start i spoczynek",
            "description": "Otwiera tekst pokazywany, gdy panel się uruchamia, czeka na czas lub bezczynnie czeka, nie będąc jeszcze w pełni połączony.",
            "fields": {
              "startup_title": {
                "label": "Tytuł startowy",
                "help": "Górny nagłówek pokazywany podczas ekranu startowego."
              },
              "startup_line1": {
                "label": "Wiersz startowy 1",
                "help": "Pierwszy główny wiersz, gdy panel łączy się z siecią."
              },
              "startup_line2": {
                "label": "Wiersz startowy 2",
                "help": "Dodatkowy wiersz pod komunikatem startowym."
              },
              "no_time": {
                "label": "Etykieta braku czasu",
                "help": "Pokazywana, gdy panel nie ma jeszcze prawidłowego zegara."
              },
              "ha_off": {
                "label": "Etykieta HA offline",
                "help": "Pokazywana, gdy panel ma zasilanie, ale Home Assistant nie jest połączony."
              }
            }
          },
          "arming_pin": {
            "title": "Uzbrajanie i monity o PIN",
            "description": "Otwiera tekst używany do odliczania, gotowości do wpisania kodu PIN i lokalnego przepływu klawiatury.",
            "fields": {
              "pending_title": {
                "label": "Tytuł uzbrajania",
                "help": "Nagłówek pokazywany, gdy system odlicza do trybu uzbrojonego."
              },
              "entry_title": {
                "label": "Tytuł opóźnienia wejścia",
                "help": "Pokazywany, gdy trwa odliczanie opóźnienia wejścia i alarm można jeszcze rozbroić."
              },
              "pending_default_mode": {
                "label": "Zapasowy tryb podczas uzbrajania",
                "help": "Zapasowy tekst trybu pokazywany, gdy konkretny tryb uzbrojony jest niedostępny."
              },
              "pin_ready_title": {
                "label": "Tytuł „PIN gotowy”",
                "help": "Nagłówek pokazywany po wpisaniu cyfr, gdy panel czeka na akcję."
              },
              "pin_ready_detail": {
                "label": "Szczegół „PIN gotowy”",
                "help": "Mniejszy wiersz pomocy pokazywany pod nagłówkiem „PIN gotowy”."
              },
              "action_selected_title": {
                "label": "Tytuł wybranej akcji",
                "help": "Mały nagłówek pokazywany po wybraniu akcji uzbrajania lub rozbrajania, gdy panel czeka na uwierzytelnienie."
              },
              "pin_confirm_detail": {
                "label": "Szczegół potwierdzenia",
                "help": "Mniejszy wiersz pomocy pokazywany po wybraniu akcji, zwykle z prośbą o wpisanie kodu PIN i potwierdzenie klawiszem #."
              },
              "pinless_confirm_detail": {
                "label": "Szczegół potwierdzenia bez kodu PIN",
                "help": "Wiersz pomocy pokazywany, gdy akcja bez kodu PIN czeka na potwierdzenie."
              },
              "cmd_pin_entry": {
                "label": "Etykieta wpisywania kodu PIN",
                "help": "Tekst nakładki polecenia pokazywany podczas wpisywania cyfr."
              },
              "cmd_pin_ready": {
                "label": "Etykieta „PIN gotowy”",
                "help": "Tekst nakładki polecenia używany, gdy przepływ klawiatury zgłasza, że kod PIN jest gotowy."
              }
            }
          },
          "sensor_alarm": {
            "title": "Nakładki czujników i alarmu",
            "description": "Otwiera etykiety używane, gdy na ekranie pojawia się aktywność czujników, zapasowy stan alarmu lub ogólne nakładki poleceń.",
            "fields": {
              "sensor_title": {
                "label": "Tytuł zdarzenia czujnika",
                "help": "Nagłówek pokazywany nad bieżącą nakładką czujnika lub zdarzenia."
              },
              "sensor_fallback": {
                "label": "Zapasowa nazwa czujnika",
                "help": "Używana, gdy z Home Assistant nie jest dostępna nazwa czujnika."
              },
              "alarm_fallback": {
                "label": "Zapasowa etykieta alarmu",
                "help": "Zapasowa etykieta używana, gdy panel potrzebuje ogólnej nazwy alarmu."
              },
              "command_title": {
                "label": "Tytuł polecenia",
                "help": "Nagłówek pokazywany nad tymczasowymi komunikatami poleceń lub akcji."
              }
            }
          },
          "pairing": {
            "title": "Komunikaty parowania",
            "description": "Otwiera tekst używany w trybie parowania oraz dla wyników: udane, duplikat lub niepowodzenie.",
            "fields": {
              "pairing_title": {
                "label": "Tytuł parowania",
                "help": "Nagłówek pokazywany, dopóki aktywny jest tryb parowania."
              },
              "pairing_result_title": {
                "label": "Tytuł wyniku parowania",
                "help": "Nagłówek pokazywany, gdy prezentowany jest wynik parowania."
              },
              "pairing_success": {
                "label": "Tekst udanego parowania",
                "help": "Główny tekst wyniku dla udanego parowania."
              },
              "pairing_duplicate": {
                "label": "Tekst zduplikowanego parowania",
                "help": "Główny tekst wyniku, gdy czujnik jest już znany."
              },
              "pairing_fail": {
                "label": "Tekst nieudanego parowania",
                "help": "Główny tekst wyniku, gdy parowanie się nie powiodło."
              }
            }
          },
          "commands": {
            "title": "Etykiety poleceń i akcji",
            "description": "Otwiera krótkie etykiety lokalnej informacji zwrotnej, gdy panel się wybudza, łączy, traci Wi-Fi, wykonuje akcje lub odczytuje zdarzenia RFID/odcisków palców.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel gotowy",
                "help": "Pokazywane, gdy panel się uruchomił i jest gotowy."
              },
              "cmd_waiting_for_ha": {
                "label": "Oczekiwanie na HA",
                "help": "Pokazywane, gdy polecenie czeka na Home Assistant lub gdy połączenie z API jest niedostępne."
              },
              "cmd_ha_connected": {
                "label": "HA połączony",
                "help": "Pokazywane, gdy połączenie z API HA zostanie przywrócone."
              },
              "cmd_wifi_lost": {
                "label": "Utracono Wi-Fi",
                "help": "Pokazywane, gdy panel traci łączność Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Wpis wyczyszczony",
                "help": "Pokazywane po tym, jak akcja czyszczenia wpisu usunęła wpisany kod PIN."
              },
              "cmd_disarm_first": {
                "label": "Ostrzeżenie: najpierw rozbrój",
                "help": "Pokazywane przy próbie uzbrojenia, gdy alarm jest wyzwolony."
              },
              "cmd_arm_home": {
                "label": "Uzbrój (w domu)",
                "help": "Etykieta akcji pokazywana, gdy panel żąda „Uzbrój (w domu)”."
              },
              "cmd_arm_away": {
                "label": "Uzbrój (poza domem)",
                "help": "Etykieta akcji pokazywana, gdy panel żąda „Uzbrój (poza domem)”."
              },
              "cmd_arm_night": {
                "label": "Uzbrój (noc)",
                "help": "Etykieta akcji pokazywana, gdy panel żąda „Uzbrój (noc)”."
              },
              "cmd_arm_vacation": {
                "label": "Uzbrój (urlop)",
                "help": "Etykieta akcji pokazywana, gdy panel żąda „Uzbrój (urlop)”."
              },
              "cmd_arm_custom_bypass": {
                "label": "Niestandardowe pominięcie",
                "help": "Etykieta akcji pokazywana, gdy panel żąda niestandardowego pominięcia."
              },
              "cmd_disarm": {
                "label": "Rozbrój",
                "help": "Etykieta akcji pokazywana, gdy panel żąda „Rozbrój”."
              },
              "cmd_pairing": {
                "label": "Akcja parowania",
                "help": "Etykieta akcji pokazywana, gdy panel rozpoczyna parowanie."
              },
              "cmd_no_action": {
                "label": "Brak akcji",
                "help": "Pokazywane, gdy klawisz lub przycisk jest celowo zmapowany tak, aby nic nie robił."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Pokazywane, gdy odczytany zostanie tag RFID/NFC."
              },
              "cmd_finger": {
                "label": "Skanowanie palca",
                "help": "Pokazywane, gdy czytnik odcisków palców czeka na palec."
              },
              "cmd_finger_ok": {
                "label": "Palec rozpoznany",
                "help": "Pokazywane, gdy czytnik odcisków palców zgłasza udane dopasowanie."
              },
              "cmd_finger_fail": {
                "label": "Palec nierozpoznany",
                "help": "Pokazywane, gdy czytnik odcisków palców zgłasza brak dopasowania."
              }
            }
          }
        },
        "types": {
          "relay": "Most odbiornika RF na ESP32, który przekazuje do Home Assistant buforowane serie 433 MHz.",
          "state_checker": "Panel aktywności alarmu na ESP32 z jedną diodą LED na czujnik i wspólnym wyświetlaczem stanu.",
          "alarm_panel": "Panel alarmowy na ESP32 z klawiaturą i wyświetlaczem, z opcjonalnymi przyciskami, RC522 i czytnikiem odcisków palców.",
          "credential_reader": "Samodzielny czytnik NFC/odcisków palców na ESP32 z opcjonalną lokalną informacją zwrotną o stanie."
        }
      }
    },
    "validation": {
      "required": "Wymagane",
      "invalid": "Nieprawidłowe"
    },
    "dialogs": {
      "confirmDelete": "Potwierdź usunięcie",
      "confirm": "Potwierdź"
    },
    "notifications": {
      "title": "Powiadomienia",
      "general": {
        "label": "Ogólne",
        "shortcuts": {
          "title": "Skróty",
          "devices": {
            "title": "Urządzenia",
            "description": "Przejrzyj urządzenia powiadomień i zachowanie nadpisania głośności.",
            "action": "Otwórz urządzenia"
          },
          "groups": {
            "title": "Grupy",
            "description": "Twórz grupy powiadomień i zarządzaj nimi.",
            "action": "Otwórz grupy"
          },
          "rules": {
            "title": "Reguły",
            "description": "Wybierz, kto otrzymuje każde zdarzenie alarmu.",
            "action": "Otwórz reguły"
          },
          "escalation": {
            "title": "Eskalacja",
            "description": "Skontaktuj się z dodatkowymi miejscami docelowymi, jeśli alarm lub incydent SOS pozostaje nierozwiązany.",
            "action": "Otwórz eskalację"
          },
          "reminder": {
            "title": "Przypomnienie",
            "description": "Skonfiguruj przypomnienia o nadal trwającym wyzwoleniu.",
            "action": "Otwórz przypomnienie"
          },
          "messageEditor": {
            "title": "Edytor wiadomości",
            "description": "Dostosuj tekst powiadomień dla języka i zdarzenia.",
            "action": "Otwórz edytor wiadomości"
          },
          "actionable": {
            "title": "Powiadomienia z akcjami",
            "description": "Pozwól zaufanym powiadomieniom mobilnym oferować bezpieczne akcje alarmu i SOS.",
            "action": "Otwórz powiadomienia z akcjami"
          }
        }
      },
      "devices": {
        "label": "Urządzenia",
        "defaultMode": "Domyślny tryb powiadomień",
        "defaultModeHelp": "Używany dla każdego typu powiadomienia bez własnego trybu na tym urządzeniu, w tym Alarm wyzwolony i Przypomnienie o nadal trwającym wyzwoleniu. Zachowanie ważności, którego nigdy nie zmieniono, podąża za tym trybem i nigdy nie jest głośniejsze.",
        "severity": {
          "warning": "Ostrzeżenie",
          "info": "Info",
          "critical": "Krytyczne",
          "emergency": "Alarmowe"
        },
        "severityBehavior": {
          "title": "Zachowanie według ważności",
          "description": "Wybierz, czy każda ważność wysyła powiadomienia ciche, z wibracją czy z dźwiękiem.",
          "osWarning": "Systemy operacyjne telefonów mogą nadal stosować własne reguły dźwięku i skupienia, chyba że włączono nadpisanie głośności.",
          "resetDefaults": "Przywróć domyślne"
        },
        "volumeOverride": {
          "title": "Nadpisanie głośności",
          "description": "Używaj krytycznych ładunków powiadomień dla wybranych ważności, gdy tryb efektywny to Dźwięk.",
          "allow": "Zezwalaj na nadpisanie głośności/urządzenia",
          "severities": "Ważności z nadpisaniem",
          "profile": "Profil nadpisania",
          "profileCritical": "Powiadomienie krytyczne",
          "profileAndroidAlarmStream": "Strumień alarmu Androida",
          "profileIosCritical": "Alert krytyczny iOS",
          "warning": "Włączaj to tylko dla ważności alarmowych, które mają przebijać się przez zwykłe zachowanie głośności urządzenia.",
          "test": "Wyślij testowe powiadomienie krytyczne",
          "testSent": "Wysłano testowe powiadomienie.",
          "testFailed": "Testowe powiadomienie nie powiodło się.",
          "lastTest": "Szczegóły ostatniego testu",
          "effectiveMode": "Tryb efektywny",
          "overrideActive": "Nadpisanie aktywne",
          "service": "Usługa",
          "payloadPreview": "Podgląd ładunku",
          "platformUnknownChooseProfile": "Nie wykryto platformy. Wybierz ręcznie strumień alarmu Androida lub alert krytyczny iOS, aby uzyskać niezawodne nadpisanie."
        },
        "platform": {
          "title": "Platforma",
          "detected": "Wykryta platforma",
          "effective": "Platforma efektywna",
          "source": "Źródło",
          "confidence": {
            "label": "Pewność",
            "high": "Wysoka",
            "medium": "Średnia",
            "low": "Niska",
            "unknown": "Nieznana"
          },
          "override": "Nadpisanie platformy",
          "auto": "Wykrywanie automatyczne",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Nieznana / ostrożnie",
          "help": "Wykrywanie automatyczne używa metadanych aplikacji mobilnej Home Assistant, gdy są dostępne. Jeśli wykrycie jest błędne, wybierz Android lub iOS ręcznie.",
          "detectedAndroidRecommendation": "Zalecany profil nadpisania: strumień alarmu Androida.",
          "detectedIosRecommendation": "Zalecany profil nadpisania: alert krytyczny iOS.",
          "unknownWarning": "Nie wykryto platformy. Wybierz ręcznie strumień alarmu Androida lub alert krytyczny iOS, aby uzyskać niezawodne nadpisanie.",
          "profileMismatchWarning": "Wybrany profil nie pasuje do wykrytej platformy. RUBISE nadal uwzględni Twój jawnie wybrany profil.",
          "sources": {
            "mobile_app_device_info": "Informacje o urządzeniu aplikacji mobilnej",
            "mobile_app_entities": "Encje aplikacji mobilnej",
            "service_name": "Nazwa usługi notify",
            "device_id": "Identyfikator urządzenia",
            "manual": "Ręczne nadpisanie",
            "auto": "Wykrywanie automatyczne",
            "unknown": "Nieznane"
          }
        },
        "defaultModeClarification": "Tryb wybrany dla typu powiadomienia zawsze ma pierwszeństwo. W przeciwnym razie powiadomienia o alarmie, opóźnieniu wejścia, uzbrajaniu i przypomnieniu używają tego trybu domyślnego, niezależnie od ważności ustawionej przez tryb uzbrojenia lub Edytor wiadomości. Reguły SOS i Alertów czujników używają zachowania ważności poniżej.",
        "receipts": {
          "title": "Śledzenie potwierdzeń odbioru Companion",
          "description": "Gdy jest to obsługiwane, poproś aplikację Home Assistant Companion o potwierdzenie, że telefon otrzymał to powiadomienie. To nie dowodzi, że użytkownik je przeczytał.",
          "automatic": "Automatycznie",
          "request": "Zawsze żądaj",
          "disabled": "Wyłączone"
        },
        "setupMoved": {
          "open": "Otwórz Urządzenia powiadomień",
          "enabled": "Włączone: {{count}}",
          "enabled_one": "{{count}} włączone",
          "enabled_few": "{{count}} włączone",
          "enabled_many": "{{count}} włączonych",
          "removed": "Usunięte: {{count}}",
          "removed_one": "{{count}} usunięte",
          "removed_few": "{{count}} usunięte",
          "removed_many": "{{count}} usuniętych",
          "total": "Aktywne miejsca docelowe: {{count}}",
          "total_one": "{{count}} aktywne miejsce docelowe",
          "total_few": "{{count}} aktywne miejsca docelowe",
          "total_many": "{{count}} aktywnych miejsc docelowych",
          "title": "Konfiguracja urządzeń powiadomień została przeniesiona",
          "help": "Grupy, reguły zdarzeń, zasady eskalacji, szablony Edytora wiadomości i historia powiadomień pozostają w Powiadomieniach.",
          "description": "Wykrywanie urządzeń, preferencje wysyłania, testowanie, naprawa, zabezpieczenia aplikacji Companion i usuwanie są teraz zarządzane razem w Urządzeniach."
        },
        "lockScreenPrivacy": {
          "full": "Pokaż pełną treść",
          "title": "Prywatność ekranu blokady",
          "hide_sensitive": "Ukryj wrażliwe szczegóły",
          "generic": "Pokaż ogólny alert alarmu",
          "hide_names": "Ukryj nazwy użytkowników i czujników",
          "duress": "Powiadomienia przymusu zawsze używają dyskretnego ogólnego alertu i nigdy nie ujawniają akcji ani multimediów.",
          "companionNote": "W aplikacji Companion ten tekst zastępuje cały alert, a nie tylko widok ekranu blokady, a ukryte alerty nie mają przycisków ani obrazów. Kopia Companion telefonu, który przeszedł na RUBISE, również stosuje bardziej rygorystyczne ustawienie RUBISE.",
          "description": "Wybierz, co aplikacja RUBISE może ujawnić przed odblokowaniem telefonu. Rozstrzygająca skrzynka powiadomień pozostaje bez zmian."
        },
        "alarmPresentation": {
          "title": "Alert wyzwolonego alarmu",
          "description": "Jak to urządzenie pokazuje wyzwolony alarm lub SOS. Alerty przymusu zawsze pozostają dyskretne.",
          "defaultsPanel": "Centralki alarmowe zaczynają od alertu na pełnym ekranie i syreny alarmowej.",
          "defaultsPersonal": "Telefony osobiste zaczynają od zwykłego powiadomienia.",
          "style": "Styl alertu",
          "styles": {
            "notification": "Powiadomienie",
            "full_screen": "Pełny ekran, nad ekranem blokady"
          },
          "sound": "Dźwięk",
          "sounds": {
            "default": "Tak jak w ustawieniach powiadomień",
            "alarm": "Syrena alarmowa",
            "notification": "Dźwięk powiadomienia",
            "vibrate": "Tylko wibracja",
            "silent": "Cichy"
          },
          "persistent": "Zachowaj do obsłużenia",
          "repeatSound": "Powtarzaj dźwięk do otwarcia",
          "reset": "Użyj domyślnych"
        },
        "actionInput": {
          "title": "Przyciski alarmu",
          "description": "Jak ten telefon potwierdza Rozbrój, Wycisz syrenę i Fałszywy alarm z powiadomienia. Wystarczy kod PIN alarmu, nawet z ekranu blokady.",
          "noScreenLock": "Ten telefon nie ma blokady ekranu, więc do czasu jej ustawienia używana jest klawiatura kodu PIN.",
          "methods": {
            "device_unlock": "Odblokuj ten telefon (bez kodu PIN)",
            "pin_keypad": "Wyskakująca klawiatura kodu PIN",
            "pin_reply": "Wpisz kod PIN w powiadomieniu"
          }
        },
        "receives": {
          "title": "Co otrzymuje to urządzenie",
          "description": "Właściciel każdego telefonu może to zmienić w aplikacji RUBISE. Alertów bezpieczeństwa i alertów oznaczonych jako zawsze włączone nie można wyłączyć.",
          "loadFailed": "Nie udało się wczytać tej listy. Spróbuj ponownie.",
          "skipOwnActions": "Pomijaj moje własne akcje",
          "skipOwnActionsHelp": "Nie powiadamiaj tego urządzenia, gdy samo uzbroiło lub rozbroiło alarm. Alarmy, SOS i awarie zawsze docierają.",
          "reasons": {
            "groups": "Z: {groups}",
            "direct": "Wymienione w regule",
            "sensorRules": "Z reguł: {rules}",
            "safety": "Zawsze włączone ze względów bezpieczeństwa",
            "admin": "Zawsze włączone (ustawione przez Ciebie)",
            "opt_in": "Nie wysyłane do jego grup; właściciel może to włączyć",
            "rule_off": "Wyłączone w regułach",
            "admins_only": "Tylko administratorzy mogą to włączyć",
            "not_offered": "Nieoferowane temu urządzeniu"
          },
          "viaPerson": "jako {{name}}"
        },
        "phoneSettings": {
          "title": "Ten telefon stosuje własne ustawienia powiadomień",
          "upToDate": "Aktualne względem Home Assistant",
          "waiting": "Oczekiwanie, aż telefon zsynchronizuje najnowsze zmiany"
        }
      },
      "groupTab": "Grupy",
      "rules": "Reguły",
      "reminder": "Przypomnienie",
      "enableNotifications": "Włącz powiadomienia",
      "enableNotificationsHelp": "Pozwala RUBISE Home Alarm wysyłać powiadomienia do skonfigurowanych miejsc docelowych.",
      "noTargets": "Nie skonfigurowano miejsc docelowych powiadomień.",
      "silent": "Cichy",
      "vibrate": "Wibracja",
      "sound": "Dźwięk",
      "sameAsNotificationMode": "Tak jak tryb powiadomień",
      "customEventMeta": "Zdarzenie własne: {{event}}",
      "notificationLanguage": "Język powiadomień",
      "delivery": "Wysyłanie",
      "deliveryHelp": "To miejsce docelowe wysyła zdarzenia własne zamiast powiadomień mobilnych.",
      "notificationMode": "Tryb powiadomień",
      "notificationModeHelp": "Określa, jak to urządzenie otrzymuje powiadomienia.",
      "escalation": "Eskalacja",
      "escalationHelp": "Powtarzaj powiadomienia, dopóki alarm pozostaje aktywny.",
      "repeatInterval": "Odstęp powtórzeń (sekundy)",
      "maxRepeats": "Maksymalna liczba powtórzeń",
      "maxRepeatsHelp": "0 = powtarzaj, aż alarm przestanie być aktywny.",
      "escalationOverride": "Tryb eskalacji",
      "virtualAllHelp": "Grupa wirtualna zawierająca wszystkie włączone urządzenia powiadomień.",
      "builtInGroupHelp": "Grupa wbudowana, zarządzana przez RUBISE Home Alarm.",
      "customGroupHelp": "Własna grupa miejsc docelowych powiadomień.",
      "noDevices": "Brak urządzeń.",
      "noEnabledDevices": "Brak włączonych urządzeń.",
      "customGroups": "Własne grupy",
      "customGroupsHelp": "Twórz grupy powiadomień wielokrotnego użytku dla reguł.",
      "addGroup": "Dodaj grupę",
      "editGroup": "Edytuj grupę",
      "addNotificationGroup": "Dodaj grupę powiadomień",
      "groupName": "Nazwa grupy",
      "groupNameRequired": "Nazwa grupy jest wymagana.",
      "internalKey": "Klucz wewnętrzny",
      "builtInFixedKey": "Ta grupa wbudowana używa stałego klucza.",
      "members": "Członkowie",
      "noTargetsConfigured": "Nie skonfigurowano miejsc docelowych.",
      "nobody": "Nikt",
      "ruleHelp": "Wybierz, które grupy lub urządzenia otrzymują każdy typ zdarzenia.",
      "disabled": "wyłączone",
      "enabled": "włączone",
      "notifyGroups": "Grupy powiadomień",
      "stillTriggeredReminder": "Przypomnienie o aktywności przy nadal trwającym wyzwoleniu",
      "stillTriggeredReminderHelp": "Po przerwie wysyłaj przypomnienie, dopóki alarm pozostaje wyzwolony. Zostaw wymaganą nową aktywność czujnika dla przypomnień z bramką aktywności albo wyłącz ją dla przypomnień według zegara.",
      "requireNewSensorEvent": "Wymagaj nowej aktywności czujnika",
      "requireNewSensorEventHelp": "Gdy włączone, przypomnienia są wysyłane dopiero po nowej aktywności czujnika po przerwie. Wyłącz to, aby wysyłać przypomnienia według zegara, dopóki alarm pozostaje wyzwolony.",
      "useWatchdogDelay": "Użyj limitu czasu wyzwolenia jako przerwy",
      "useWatchdogDelayHelp": "Użyj limitu czasu wyzwolenia trybu uzbrojenia jako przerwy przypomnienia o aktywności.",
      "customDelay": "Przerwa przypomnienia o aktywności (sekundy)",
      "eventTypes": {
        "alarm_triggered": "Alarm wyzwolony",
        "alarm_armed": "Alarm uzbrojony",
        "alarm_disarmed": "Alarm rozbrojony",
        "failed_pin": "Nieudany kod PIN",
        "locked_out": "Konto zablokowane",
        "sensor_anomaly": "Anomalia czujnika",
        "sos_triggered": "SOS / przymus",
        "entry_delay_started": "Rozpoczęto opóźnienie wejścia",
        "alarm_still_triggered_reminder": "Alarm nadal wyzwolony (przypomnienie)",
        "sensor_offline": "Czujnik offline",
        "sensor_battery_low": "Niski poziom baterii czujnika",
        "sensor_tamper": "Naruszenie czujnika",
        "sensor_alert": "Alerty czujników",
        "armed_with_open_sensors": "Uzbrojono przy otwartych czujnikach"
      },
      "groups": {
        "builtin": {
          "all": "Wszystkie urządzenia",
          "securityAdmin": "Administrator bezpieczeństwa"
        }
      },
      "notifyGroupsLabel": "Powiadom grupy",
      "modes": {
        "silent": "Cichy",
        "vibrate": "Wibracja",
        "sound": "Dźwięk"
      },
      "messageEditor": {
        "title": "Edytor wiadomości",
        "description": "Dostosuj tytuły i treść powiadomień. Szablony można nadpisać globalnie dla języka lub dla konkretnego urządzenia powiadomień. Jeśli własny szablon jest nieprawidłowy, RUBISE wraca do bezpiecznych ustawień domyślnych, aby powiadomienia nigdy nie były blokowane.",
        "enableCustomTemplates": "Włącz własne szablony wiadomości",
        "enableCustomTemplatesHelp": "Gdy wyłączone, RUBISE używa wbudowanych domyślnych tekstów językowych dla każdego powiadomienia.",
        "language": {
          "label": "Język",
          "devicesUsing": "Urządzenia używające tego języka powiadomień: {count}.",
          "impact": "Zmiany tutaj dotyczą urządzeń: {count}, chyba że mają własne nadpisanie urządzenia."
        },
        "eventType": {
          "label": "Typ zdarzenia",
          "defaultDescription": "Szablon dla tego zdarzenia powiadomienia."
        },
        "editor": "Szablon",
        "titleField": "Tytuł",
        "messageField": "Wiadomość",
        "subtitleField": "Podtytuł",
        "imageField": "Obraz powiadomienia",
        "imageHelp": "Opcjonalna ścieżka Home Assistant zaczynająca się od /api/ lub /local/. RUBISE pobiera jeden obraz bezpośrednio na koncie zalogowanego użytkownika; przekierowania, nieobsługiwane typy i pliki powyżej 2 MB są odrzucane.",
        "imagePreview": "Obraz: {path}",
        "advancedActions": "Opcjonalne etykiety akcji",
        "primaryAction": "Etykieta akcji głównej",
        "secondaryAction": "Etykieta akcji dodatkowej",
        "actionLabelsHelp": "Etykiety akcji są zapisywane dla obsługiwanych platform powiadomień. Zostaw puste, aby odziedziczyć wartości domyślne.",
        "placeholders": {
          "title": "Dostępne symbole zastępcze",
          "description": "Kliknij symbol zastępczy, aby go skopiować. Dozwolone są tylko symbole z listy; nieznane lub niebezpieczne są odrzucane podczas walidacji. Używaj przetłumaczonych symboli etykiet, takich jak {mode_label}, {alarm_state_label} i {severity_label}, aby tekst był zrozumiały dla odbiorców.",
          "translatedLabels": "Przetłumaczone etykiety",
          "translatedLabelsHelp": "Użyj ich dla stanów alarmu, trybów, ważności, typów czujników, źródeł, akcji, wyników i przyczyn w wybranym języku powiadomień.",
          "namesAndIds": "Nazwy i identyfikatory",
          "namesAndIdsHelp": "Nazwy i identyfikatory ze zdarzenia, takie jak szczegóły czujnika, strefy, użytkownika, incydentu, reguły lub harmonogramu.",
          "timing": "Czas",
          "timingHelp": "Czytelne symbole czasu, takie jak {duration_text} i {remaining_text}, są lokalizowane dla wybranego języka powiadomień.",
          "rawAdvanced": "Surowe wartości zaawansowane",
          "rawAdvancedHelp": "Surowe symbole zastępcze mogą być przydatne w diagnostyce lub automatyzacjach zewnętrznych, ale mogą pokazywać zapisane identyfikatory, takie jak armed_home.",
          "other": "Inne symbole zastępcze",
          "otherHelp": "Dodatkowe bezpieczne wartości obsługiwane przez to zdarzenie powiadomienia."
        },
        "preview": {
          "title": "Podgląd",
          "action": "Podgląd wiadomości",
          "ok": "Podgląd w porządku",
          "invalid": "Nieprawidłowy szablon"
        },
        "defaultPreview": "Domyślne dla języka",
        "customPreview": "Własny podgląd",
        "resetEvent": "Zresetuj zdarzenie",
        "resetLanguage": "Zresetuj język",
        "resetAll": "Zresetuj wszystkie szablony",
        "sendTest": "Wyślij test",
        "testTarget": "Miejsce docelowe testu",
        "selectTarget": "Wybierz urządzenie lub grupę",
        "testHelp": "Wysyła testowe powiadomienie z przykładowymi danymi zdarzenia. Kierowanie i zachowanie ważności pozostają bez zmian.",
        "testSent": "Wysłano testowe powiadomienie.",
        "saved": "Zapisano szablon powiadomienia.",
        "futureReady": "Ten typ zdarzenia jest dostępny dla szablonów, ale obecny potok może jeszcze go nie emitować.",
        "emergencyWarning": "Wiadomości SOS, Przymusu i wyzwolenia alarmu to wiadomości alarmowe. Zadbaj, aby były jasne i rozpoznawalne.",
        "fallback": {
          "custom": "Używa własnego szablonu",
          "languageDefault": "Używa domyślnego dla języka",
          "englishDefault": "Używa domyślnego angielskiego",
          "hardcoded": "Używa zastępczego alarmowego"
        },
        "validation": {
          "empty_required": "To pole jest wymagane dla tego zdarzenia alarmowego",
          "unsupported_syntax": "Obsługiwane są tylko proste symbole zastępcze {name}. Nawiasy okrągłe, nawiasy kwadratowe, | i ; są niedozwolone.",
          "invalid_media_path": "Użyj bezpiecznej ścieżki obrazu Home Assistant /api/ lub /local/",
          "media_placeholders_not_supported": "Ścieżki obrazów nie mogą zawierać symboli zastępczych",
          "unknown_placeholder": "Nieznany symbol zastępczy",
          "sensitive_placeholder": "Symbole zastępcze wrażliwe są niedozwolone",
          "too_long": "Tekst jest za długi",
          "missing_recommended_placeholder": "Brakuje zalecanego symbolu zastępczego",
          "critical_terms_missing": "Szablony alarmowe muszą jasno wspominać rodzaj zagrożenia",
          "target_required": "Wybierz miejsce docelowe testu",
          "save_failed": "Zapis nie powiódł się",
          "preview_failed": "Podgląd nie powiódł się",
          "test_failed": "Test nie powiódł się",
          "invalid": "Nieprawidłowy szablon",
          "errorTitle": "Błąd szablonu",
          "raw_duration_seconds": "To używa surowych sekund. Użyj {duration_text} lub {remaining_text}, aby powiadomienie brzmiało bardziej naturalnie.",
          "raw_enum_placeholder": "Ten symbol zastępczy wstawia wewnętrzną wartość. Użyj odpowiedniego symbolu zastępczego *_label, aby uzyskać przetłumaczony tekst powiadomienia."
        },
        "importExport": "Import / Eksport",
        "importExportHelp": "Eksportuj tylko własne nadpisania. Importy są walidowane, zanim zastąpią bieżące nadpisania.",
        "exportTemplates": "Eksportuj szablony",
        "importTemplates": "Importuj szablony",
        "importJson": "JSON szablonów",
        "importInvalidJson": "Import szablonów musi być prawidłowym JSON-em.",
        "importFailed": "Import szablonów nie powiódł się.",
        "importSucceeded": "Import szablonów zakończony.",
        "loadFailed": "Nie udało się wczytać szablonów powiadomień.",
        "updateFailed": "Nie udało się zaktualizować szablonów powiadomień.",
        "resetFailed": "Nie udało się zresetować szablonów powiadomień.",
        "exportFailed": "Eksport szablonów nie powiódł się.",
        "scope": {
          "label": "Zakres edycji",
          "language": "Język",
          "device": "Urządzenie"
        },
        "device": {
          "label": "Urządzenie",
          "fallback": "Język urządzenia: {language}. Kolejność zapasowa: nadpisanie urządzenia, potem nadpisanie języka, potem domyślny język, potem domyślny angielski.",
          "inheritsLanguage": "To urządzenie obecnie dziedziczy własny szablon {language}, dopóki nie zapiszesz nadpisania urządzenia."
        },
        "titleTemplate": {
          "label": "Szablon tytułu"
        },
        "bodyTemplate": {
          "label": "Szablon wiadomości"
        },
        "resetDevice": "Zresetuj urządzenie",
        "fallbackChain": "Nadpisanie urządzenia -> nadpisanie języka -> domyślne dla języka -> domyślne angielskie -> zastępcze alarmowe",
        "statusHelp": "Wybrany szablon automatycznie podąża za łańcuchem zastępczym. Nieprawidłowy własny tekst jest ignorowany podczas wysyłania.",
        "actions": {
          "save": "Zapisz nadpisanie",
          "reset": "Przywróć domyślne",
          "test": "Wyślij testowe powiadomienie",
          "import": "Importuj szablony",
          "export": "Eksportuj szablony",
          "saveLanguageOverride": "Zapisz nadpisanie języka",
          "saveDeviceOverride": "Zapisz nadpisanie urządzenia",
          "resetThisEvent": "Zresetuj to zdarzenie",
          "resetSelectedLanguage": "Zresetuj wybrany język",
          "resetSelectedDevice": "Zresetuj wybrane urządzenie",
          "resetAllCustomTemplates": "Zresetuj wszystkie własne szablony"
        },
        "status": {
          "usingDefault": "Używa domyślnego",
          "languageOverride": "Aktywne własne nadpisanie języka",
          "deviceOverride": "Aktywne własne nadpisanie urządzenia",
          "deviceAndLanguageOverride": "Aktywne nadpisanie urządzenia; istnieje też nadpisanie języka",
          "inheritsLanguageOverride": "Dziedziczy nadpisanie języka",
          "invalidIgnored": "Nieprawidłowe nadpisanie zignorowane",
          "unsavedChanges": "Niezapisane zmiany",
          "languageOverrideActive": "Aktywne własne nadpisanie języka",
          "deviceOverrideActive": "Aktywne własne nadpisanie urządzenia",
          "languageOverrideAvailable": "Dostępne nadpisanie języka"
        },
        "errors": {
          "unknownPlaceholder": "Nieznany symbol zastępczy",
          "noDevices": "Nie skonfigurowano jeszcze urządzeń powiadomień. Dodaj urządzenie powiadomień, zanim utworzysz nadpisania wiadomości dla konkretnych urządzeń.",
          "saveFailed": "Zapis nie powiódł się",
          "previewFailed": "Podgląd nie powiódł się"
        },
        "confirmReset": {
          "title": "Zresetować szablon powiadomienia?",
          "body": "Zresetować to nadpisanie do odziedziczonej wartości domyślnej? Wysyłanie będzie dalej używać łańcucha zastępczego.",
          "allBody": "Zresetować wszystkie własne szablony powiadomień? Wbudowane wartości domyślne języka zostaną zachowane."
        },
        "mode": {
          "languageTemplates": "Szablony językowe",
          "deviceTemplates": "Szablony urządzeń"
        },
        "languageList": {
          "title": "Szablony językowe",
          "deviceCount": "Urządzenia: {count}",
          "customCount": "Własne szablony: {count}",
          "usingDefaults": "Używa ustawień domyślnych"
        },
        "deviceList": {
          "title": "Szablony urządzeń",
          "customCount": "Nadpisania urządzeń: {count}",
          "usingInherited": "Używa szablonów językowych/domyślnych"
        },
        "inheritedPreview": "Odziedziczone zastępcze",
        "devicePreview": "Własny podgląd urządzenia",
        "resetOptions": "Opcje resetowania",
        "resetOptionsHelp": "Akcje resetowania usuwają tylko własne nadpisania. Wbudowane wartości domyślne i bezpieczne zachowanie zastępcze pozostają dostępne.",
        "fallbackOrder": {
          "title": "Kolejność zastępcza",
          "view": "Pokaż kolejność zastępczą",
          "deviceOverride": "Nadpisanie urządzenia",
          "languageOverride": "Nadpisanie języka",
          "languageDefault": "Domyślne dla języka",
          "englishDefault": "Domyślne angielskie",
          "emergencyFallback": "Zastępcze alarmowe"
        },
        "warnings": {
          "title": "Ostrzeżenie szablonu",
          "saveAnyway": "Zapisz mimo to",
          "ignoreForTemplate": "Ignoruj dla tego szablonu",
          "insertPlaceholder": "Wstaw {placeholder}",
          "missingPlaceholder": {
            "title": "Brakuje zalecanego symbolu zastępczego: {placeholder}",
            "description": "Ten symbol zastępczy wstawia przetłumaczony stan alarmu lub wartość zdarzenia RUBISE, taką jak Wyzwolony, Uzbrojony w domu lub Rozbrojony. Może pomóc odbiorcom zrozumieć, co spowodowało powiadomienie, ale możesz go pominąć, jeśli Twoje sformułowanie jest jaśniejsze."
          },
          "emergencyClarity": {
            "title": "Ostrzeżenie o czytelności komunikatu alarmowego",
            "description": "To powiadomienie jest używane w sytuacjach SOS, przymusu, paniki lub zagrożenia. Wyraźnie określ odbiorcy rodzaj zagrożenia. Możesz użyć {incident_type}, {source}, {time} albo własnego, jasnego sformułowania w tym języku."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} pokazuje zapisaną wartość, a nie przetłumaczony tekst",
            "description": "Wstawia wewnętrzną wartość, taką jak armed_home. Użyj {replacement}, gdy odbiorcy powinni widzieć tekst w języku swoich powiadomień."
          }
        },
        "stateLabels": {
          "title": "Etykiety stanów",
          "description": "{alarm_state_label}, {mode_label} i {severity_label} używają przetłumaczonych etykiet RUBISE dla wybranego języka powiadomień. Surowe symbole zastępcze, takie jak {mode}, pozostają dostępne dla zaawansowanych lub diagnostycznych szablonów.",
          "triggered": "Wyzwolony",
          "armedHome": "Uzbrojony w domu",
          "armedAway": "Uzbrojony poza domem",
          "disarmed": "Rozbrojony",
          "pending": "Oczekujący",
          "sosTriggered": "Wyzwolono SOS / Przymus",
          "sosCleared": "Wyczyszczono SOS / Przymus"
        },
        "unsaved": {
          "title": "Niezapisane zmiany szablonu",
          "body": "Masz niezapisane zmiany szablonu. Zapisz je, odrzuć albo anuluj, aby kontynuować edycję.",
          "save": "Zapisz",
          "discard": "Odrzuć",
          "cancel": "Anuluj"
        },
        "actionLabels": {
          "acknowledge": "Potwierdź odbiór",
          "arm": "Uzbrój",
          "arm_now": "Uzbrój teraz",
          "clear": "Zamknij",
          "clear_with_pin": "Zamknij kodem PIN",
          "disarm": "Rozbrój",
          "disarm_with_pin": "Rozbrój kodem PIN",
          "false_alarm": "Fałszywy alarm",
          "false_alarm_with_pin": "Fałszywy alarm (PIN)",
          "open": "Akcja otwarcia",
          "open_rubise": "Otwórz RUBISE",
          "silence": "Akcja wyciszenia",
          "silence_siren": "Wycisz syrenę",
          "silence_siren_with_pin": "Wycisz syrenę (PIN)"
        },
        "delivery": {
          "title": "Sposób wysyłania",
          "description": "Wybierz, jak to zdarzenie jest wysyłane. To steruje zachowaniem ciszy, wibracji, dźwięku i nadpisania głośności, a nie tekstem wiadomości.",
          "resolved": "Ustalony sposób wysyłania: {behavior} z: {source}.",
          "preview": "Wysyłanie: {behavior} z: {source}.",
          "guideTitle": "Przewodnik po sposobie wysyłania",
          "guide": "Domyślne dla zdarzenia zachowuje zalecane zachowanie RUBISE dla wybranego typu powiadomienia. Domyślne dla urządzenia używa domyślnego trybu Cichy, Wibracja lub Dźwięk każdego urządzenia docelowego. Opcje ważności używają tabeli zachowań ważności tego urządzenia i mogą używać nadpisania głośności, jeśli urządzenie na to pozwala.",
          "options": {
            "inherit": "Użyj domyślnego dla zdarzenia",
            "device_default": "Użyj domyślnego trybu urządzenia",
            "info": "Info",
            "warning": "Ostrzeżenie",
            "critical": "Krytyczne",
            "emergency": "Alarmowe",
            "rule_severity": "Użyj ważności reguły"
          },
          "optionDescriptions": {
            "inherit": "Użyj domyślnego sposobu wysyłania RUBISE dla tego typu zdarzenia.",
            "device_default": "Użyj domyślnego trybu powiadomień każdego urządzenia docelowego. To normalna ścieżka cyklu życia alarmu.",
            "info": "Wyślij jako Info, używając zachowania ważności Info każdego urządzenia.",
            "warning": "Wyślij jako Ostrzeżenie, używając zachowania ważności Ostrzeżenie każdego urządzenia.",
            "critical": "Wyślij jako Krytyczne, używając zachowania ważności Krytyczne każdego urządzenia.",
            "emergency": "Wyślij jako Alarmowe, używając zachowania ważności Alarmowe każdego urządzenia.",
            "rule_severity": "Użyj ważności przenoszonej przez regułę Alertu czujnika lub kontekst zdarzenia."
          },
          "sources": {
            "runtime_override": "nadpisanie podglądu",
            "device_override": "nadpisanie urządzenia",
            "language_override": "nadpisanie języka",
            "event_default": "domyślne dla zdarzenia",
            "safe_fallback": "bezpieczne zastępcze"
          },
          "testResult": "Ostatni test użył: {behavior} z: {source}. Tryb efektywny: {mode}. Nadpisanie głośności: {override}.",
          "ruleSeverityUnavailable": "Ważność reguły jest pokazywana tylko dla typów powiadomień, które niosą ważność reguły lub zdarzenia, takich jak Alerty czujników.",
          "recommendations": {
            "general": "Użyj domyślnego dla zdarzenia, chyba że to zdarzenie wymaga celowego nadpisania sposobu wysyłania.",
            "alarm": "Zalecane dla zdarzeń cyklu życia alarmu: Użyj domyślnego trybu urządzenia, aby powiadomienia związane z alarmem podążały za domyślnym trybem powiadomień każdego urządzenia.",
            "sos": "Zalecane dla zdarzeń SOS / Przymus: ważność Alarmowa, chyba że polityka cichego przymusu celowo utrzymuje ciche wysyłanie.",
            "sensorAlert": "Zalecane dla Alertów czujników: Użyj ważności reguły, aby każda reguła alertu decydowała, czy powiadomienie jest informacyjne, ostrzegawcze, krytyczne czy alarmowe."
          },
          "selected": "Wybrano: {behavior}",
          "useEventDefaultWithValue": "Użyj domyślnego dla zdarzenia · {behavior}",
          "useInheritedWithValue": "Użyj odziedziczonego zachowania · {behavior} z: {source}",
          "fromSource": "{behavior} z: {source}",
          "effective": "Efektywnie: {behavior}",
          "sourceLabel": "Źródło: {source}",
          "behavior": {
            "inherit": "Zachowanie odziedziczone",
            "device_default": "Domyślny tryb urządzenia",
            "info": "Info",
            "warning": "Ostrzeżenie",
            "critical": "Krytyczne",
            "emergency": "Alarmowe",
            "rule_severity": "Ważność reguły"
          },
          "source": {
            "runtime_override": "Nadpisanie podglądu",
            "device_override": "Nadpisanie urządzenia",
            "language_override": "Nadpisanie języka",
            "event_default": "Domyślne dla zdarzenia",
            "rule_severity": "Reguła Alertu czujnika",
            "safe_fallback": "Bezpieczne zastępcze",
            "invalid_fallback": "Nieprawidłowe zastępcze",
            "languageOverrideNamed": "Nadpisanie języka: {language}",
            "deviceOverrideNamed": "Nadpisanie urządzenia: {device}"
          },
          "receipts": {
            "title": "Potwierdzenie odbioru Companion",
            "description": "Poproś aplikację Home Assistant Companion o potwierdzenie, że to powiadomienie dotarło do urządzenia mobilnego. Nieobsługiwane miejsca docelowe nadal są pokazywane tylko jako przyjęte przez Home Assistant.",
            "inherit": "Użyj ustawień urządzenia i historii",
            "request": "Żądaj potwierdzenia odbioru",
            "disabled": "Nie żądaj potwierdzeń odbioru"
          },
          "modeSeverityInheritance": "Dla Alarm wyzwolony i Przypomnienie o nadal trwającym wyzwoleniu opcja Dziedzicz używa ważności trybu uzbrojenia zapisanej przy rozpoczęciu incydentu. Jawny wybór w Edytorze wiadomości ma pierwszeństwo; jawny wybór Domyślne dla urządzenia pomija ważność trybu."
        },
        "testFailed": "Nie udało się wysłać testowego powiadomienia.",
        "rubise": {
          "deviceDeliveryNote": "Ten telefon używa aplikacji RUBISE. Tytuł, tekst i etykiety przycisków są pokazywane dokładnie tak, jak je napiszesz. Ważność wybiera tylko między krytyczną a awaryjną; dźwięk, wibracje i nadpisanie głośności dotyczą tylko telefonów z aplikacją Companion.",
          "companionBehavior": "Stosuje wybrane zachowanie: dźwięk, wibracje, kanał powiadomień i nadpisanie głośności — tam, gdzie urządzenie na to pozwala.",
          "appBehavior": "Pokazuje Twój tytuł, tekst i przyciski. Powiadomienia o alarmie, SOS i przymusie zawsze używają kanału alarmowego, ważność wybiera między krytyczną a awaryjną, a przymus pozostaje cichy. Własne ustawienia powiadomień telefonu mogą sprawić, że alerty będą mniej widoczne.",
          "lengthHint": "Przy wysyłaniu przez chmurę telefony z aplikacją RUBISE pokazują do 128 bajtów tytułu i 512 bajtów tekstu.",
          "actionLengthHint": "Przy wysyłaniu przez chmurę telefony z aplikacją RUBISE pokazują do 40 znaków na etykietę przycisku.",
          "titleCut": "Ten tytuł jest dłuższy niż 128 bajtów i zostanie skrócony przy wysyłaniu przez chmurę.",
          "bodyCut": "Ten tekst jest dłuższy niż 512 bajtów i zostanie skrócony przy wysyłaniu przez chmurę.",
          "speechNote": "Alerty odczytywane głosowo, które nie powinny podawać nazw, używają Twojego tekstu tylko wtedy, gdy nie zawiera on symboli zastępczych osoby, czujnika lub strefy. W przeciwnym razie używają domyślnego sformułowania.",
          "lockScreenNote": "Jeśli telefon ukrywa szczegóły powiadomień na ekranie blokady, aplikacja RUBISE pokazuje tam swój ogólny tekst zamiast tej wiadomości.",
          "previewTitle": "Podgląd aplikacji RUBISE: {{device}}",
          "previewSeverity": "Wyświetlane jako: {{severity}}",
          "severity": {
            "emergency": "Awaryjna (kanał alarmowy)",
            "critical": "Krytyczna (kanał alarmowy)",
            "high": "Wysoki priorytet",
            "app_default": "Domyślne ustawienie aplikacji"
          }
        },
        "textFallback": "Bez własnego tekstu to zdarzenie używa Twojego tekstu dla „{{event}}”."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm wyzwolony",
        "alarmDisarmed": "Alarm rozbrojony",
        "alarmArmed": "Alarm uzbrojony",
        "alarmArmedHome": "Uzbrojenie w domu",
        "alarmArmedAway": "Uzbrojenie poza domem",
        "alarmArmedNight": "Uzbrojenie na noc",
        "alarmArmedVacation": "Uzbrojenie na urlop",
        "alarmArmedCustomBypass": "Uzbrojenie z niestandardowym pominięciem",
        "alarmPending": "Alarm oczekujący",
        "entryDelay": "Opóźnienie wejścia",
        "exitDelay": "Opóźnienie wyjścia",
        "invalidPin": "Nieprawidłowy kod PIN",
        "failedPin": "Nieudany kod PIN",
        "pinLockout": "Blokada kodu PIN",
        "lockedOut": "Blokada systemu",
        "sensorAlert": "Alert czujnika",
        "zoneAlert": "Alert strefy",
        "sosIncidentCreated": "Utworzono incydent SOS",
        "sosIncidentCleared": "Zamknięto incydent SOS",
        "duressIncidentCreated": "Utworzono incydent przymusu",
        "duressIncidentCleared": "Zamknięto incydent przymusu",
        "sosTriggered": "Wyzwolono SOS / Przymus",
        "reminderAlarmActive": "Przypomnienie o nadal aktywnym alarmie",
        "alarmStillActive": "Alarm nadal aktywny",
        "reminderSensorOpen": "Przypomnienie o nadal otwartym czujniku",
        "sensorAnomaly": "Anomalia czujnika",
        "rfBridgeSensorEvent": "Zdarzenie czujnika RF Bridge",
        "rfBridgeWarning": "Ostrzeżenie RF Bridge",
        "esphomePanelCommandResult": "Wynik polecenia panelu ESPHome",
        "vacationScheduleRun": "Uruchomienie harmonogramu urlopu",
        "alarmSchedulerRun": "Uruchomienie harmonogramu alarmu",
        "actionScheduleRun": "Uruchomienie harmonogramu akcji",
        "alarmEscalation": "Eskalacja alarmu",
        "sosEscalation": "Eskalacja SOS",
        "duressEscalation": "Eskalacja przymusu",
        "alarmTriggeredActionable": "Alarm wyzwolony z akcjami",
        "sosIncidentCreatedActionable": "Utworzono incydent SOS z akcjami",
        "duressIncidentCreatedActionable": "Utworzono incydent przymusu z akcjami",
        "notificationActionResult": "Wynik akcji powiadomienia",
        "alarmActionDisarmAccepted": "Przyjęto rozbrojenie alarmu",
        "alarmActionDisarmRejected": "Odrzucono rozbrojenie alarmu",
        "sosActionClearAccepted": "Przyjęto zamknięcie SOS",
        "sosActionClearRejected": "Odrzucono zamknięcie SOS",
        "sosActionAcknowledgeAccepted": "Przyjęto potwierdzenie SOS",
        "sosActionAcknowledgeRejected": "Odrzucono potwierdzenie SOS",
        "notificationActionExpired": "Akcja powiadomienia wygasła",
        "notificationActionNoLongerApplies": "Akcja powiadomienia już nie ma zastosowania",
        "alarmStillTriggeredReminder": "Przypomnienie o nadal wyzwolonym alarmie",
        "alarmStillTriggeredReminderActionable": "Przypomnienie o nadal wyzwolonym alarmie z akcjami",
        "sosStillActiveReminder": "Przypomnienie o nadal aktywnym SOS",
        "sosStillActiveReminderActionable": "Przypomnienie o nadal aktywnym SOS z akcjami",
        "duressStillActiveReminder": "Przypomnienie o nadal aktywnym przymusie",
        "duressStillActiveReminderActionable": "Przypomnienie o nadal aktywnym przymusie z akcjami",
        "entryDelayStarted": "Rozpoczęto opóźnienie wejścia",
        "entryDelayStartedActionable": "Rozpoczęto opóźnienie wejścia z akcjami",
        "entryDelayActionDisarmAccepted": "Przyjęto rozbrojenie w opóźnieniu wejścia",
        "entryDelayActionDisarmRejected": "Odrzucono rozbrojenie w opóźnieniu wejścia",
        "phoneDepartureQuickArmPrompt": "Monit Szybkiego uzbrajania po wyjściu telefonu",
        "smartArmConfirmation": "Potwierdzenie Inteligentnego uzbrajania",
        "phoneDepartureArmSuccess": "Pomyślne uzbrojenie po wyjściu telefonu",
        "phoneDepartureArmBlocked": "Zablokowane uzbrojenie po wyjściu telefonu",
        "phoneDepartureArmFailed": "Nieudane uzbrojenie po wyjściu telefonu",
        "phoneDepartureArmSkipped": "Pominięte uzbrojenie po wyjściu telefonu",
        "armRequestAlreadyArmed": "Żądanie uzbrojenia przy już uzbrojonym alarmie",
        "sensorTamper": "Naruszenie czujnika",
        "sensorOffline": "Czujnik offline",
        "sensorBatteryLow": "Niski poziom baterii czujnika",
        "alarmActionSilenceAccepted": "Przyjęto wyciszenie syreny",
        "alarmActionSilenceRejected": "Odrzucono wyciszenie syreny",
        "armedWithOpenSensors": "Uzbrojono przy otwartych czujnikach",
        "userAbsenceStarted": "Rozpoczęto nieobecność",
        "userAbsenceEnded": "Zakończono nieobecność",
        "tagUsed": "Użyto tagu"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Wysyłane, gdy alarm przechodzi w stan wyzwolony.",
        "alarm_disarmed": "Wysyłane po rozbrojeniu alarmu.",
        "alarm_armed": "Wysyłane po uzbrojeniu alarmu.",
        "alarm_armed_home": "Wysyłane po uzbrojeniu w trybie W domu.",
        "alarm_armed_away": "Wysyłane po uzbrojeniu w trybie Poza domem.",
        "alarm_armed_night": "Wysyłane po uzbrojeniu w trybie Noc.",
        "alarm_armed_vacation": "Wysyłane po uzbrojeniu w trybie Urlop.",
        "alarm_armed_custom_bypass": "Wysyłane po uzbrojeniu w trybie Niestandardowe pominięcie.",
        "alarm_pending": "Wysyłane podczas opóźnienia wejścia lub wyjścia.",
        "entry_delay": "Wysyłane, gdy zaczyna się opóźnienie wejścia.",
        "exit_delay": "Wysyłane, gdy zaczyna się opóźnienie wyjścia.",
        "invalid_pin": "Wysyłane po wpisaniu nieprawidłowego kodu PIN.",
        "failed_pin": "Wysyłane po nieudanej próbie wpisania kodu PIN.",
        "pin_lockout": "Wysyłane, gdy aktywna jest blokada kodu PIN.",
        "locked_out": "Wysyłane, gdy system jest zablokowany.",
        "sensor_alert": "Wysyłane, gdy zadziała reguła Alertu czujnika.",
        "zone_alert": "Wysyłane, gdy zadziała reguła Alertu strefy.",
        "sos_incident_created": "Wysyłane po utworzeniu incydentu alarmowego SOS.",
        "sos_incident_cleared": "Wysyłane po zamknięciu incydentu SOS.",
        "duress_incident_created": "Wysyłane po użyciu kodu PIN przymusu lub źródła przymusu.",
        "duress_incident_cleared": "Wysyłane po zamknięciu incydentu przymusu.",
        "sos_triggered": "Wysyłane po wyzwoleniu SOS lub przymusu.",
        "reminder_alarm_active": "Wysyłane, gdy alarm jest nadal aktywny i włączone są przypomnienia.",
        "alarm_still_active": "Wysyłane, dopóki alarm pozostaje aktywny.",
        "reminder_sensor_open": "Wysyłane, gdy obserwowany czujnik pozostaje otwarty.",
        "sensor_anomaly": "Wysyłane, gdy RUBISE zgłasza anomalię czujnika.",
        "rf_bridge_sensor_event": "Wysyłane dla powiadomień o aktywności czujników RF Bridge.",
        "rf_bridge_warning": "Wysyłane dla powiadomień ostrzegawczych RF Bridge.",
        "esphome_panel_command_result": "Wysyłane, gdy polecenie panelu ESPHome zgłasza wynik.",
        "vacation_schedule_run": "Wysyłane po uruchomieniu harmonogramu urlopu.",
        "alarm_scheduler_run": "Wysyłane po uruchomieniu harmonogramu alarmu.",
        "action_schedule_run": "Wysyłane po uruchomieniu harmonogramu akcji.",
        "alarm_escalation": "Wysyłane, gdy zadziała eskalacja alarmu po tym, jak alarm pozostaje wyzwolony.",
        "sos_escalation": "Wysyłane, gdy zadziała eskalacja SOS po tym, jak incydent pozostaje aktywny.",
        "duress_escalation": "Wysyłane, gdy zadziała eskalacja przymusu po tym, jak incydent przymusu pozostaje aktywny.",
        "alarm_triggered_actionable": "Wysyłane, gdy alarm przechodzi w stan wyzwolony i włączone są przyciski akcji.",
        "sos_incident_created_actionable": "Wysyłane po utworzeniu incydentu alarmowego SOS, gdy włączone są przyciski akcji.",
        "duress_incident_created_actionable": "Wysyłane po utworzeniu incydentu przymusu, gdy włączone są przyciski akcji.",
        "notification_action_result": "Wysyłane po przyjęciu lub odrzuceniu akcji powiadomienia.",
        "alarm_action_disarm_accepted": "Wysyłane do urządzenia, które wykonało akcję, gdy rozbrojenie z powiadomienia się powiedzie.",
        "alarm_action_disarm_rejected": "Wysyłane do urządzenia, które wykonało akcję, gdy rozbrojenie z powiadomienia zostanie odrzucone.",
        "sos_action_clear_accepted": "Wysyłane do urządzenia, które wykonało akcję, gdy zamknięcie SOS się powiedzie.",
        "sos_action_clear_rejected": "Wysyłane do urządzenia, które wykonało akcję, gdy zamknięcie SOS zostanie odrzucone.",
        "sos_action_acknowledge_accepted": "Wysyłane do urządzenia, które wykonało akcję, gdy potwierdzenie SOS się powiedzie.",
        "sos_action_acknowledge_rejected": "Wysyłane do urządzenia, które wykonało akcję, gdy potwierdzenie SOS zostanie odrzucone.",
        "notification_action_expired": "Wysyłane, gdy akcja powiadomienia bez kodu PIN wygasła.",
        "notification_action_no_longer_applies": "Wysyłane, gdy akcja powiadomienia już nie odpowiada bieżącemu stanowi alarmu lub incydentu.",
        "alarm_still_triggered_reminder": "Wysyłane, gdy alarm pozostaje wyzwolony i włączone są powiadomienia przypominające.",
        "alarm_still_triggered_reminder_actionable": "Wysyłane, gdy alarm pozostaje wyzwolony, a powiadomienia przypominające zawierają przyciski akcji.",
        "sos_still_active_reminder": "Wysyłane, gdy incydent SOS pozostaje aktywny i włączone są powiadomienia przypominające.",
        "sos_still_active_reminder_actionable": "Wysyłane, gdy incydent SOS pozostaje aktywny, a powiadomienia przypominające zawierają przyciski akcji.",
        "duress_still_active_reminder": "Wysyłane, gdy incydent przymusu pozostaje aktywny i włączone są powiadomienia przypominające.",
        "duress_still_active_reminder_actionable": "Wysyłane, gdy incydent przymusu pozostaje aktywny, a powiadomienia przypominające zawierają przyciski akcji.",
        "entry_delay_started": "Wysyłane, gdy chroniony czujnik rozpoczyna opóźnienie wejścia, zanim alarm w pełni się wyzwoli.",
        "entry_delay_started_actionable": "Wysyłane, gdy zaczyna się opóźnienie wejścia i włączone są przyciski akcji.",
        "entry_delay_action_disarm_accepted": "Wysyłane do urządzenia, które wykonało akcję, gdy rozbrojenie w opóźnieniu wejścia się powiedzie.",
        "entry_delay_action_disarm_rejected": "Wysyłane do urządzenia, które wykonało akcję, gdy rozbrojenie w opóźnieniu wejścia zostanie odrzucone.",
        "phone_departure_quick_arm_prompt": "Wysyłane do skonfigurowanego urządzenia wyjścia, gdy profil prosi o zatwierdzenie Szybkiego uzbrajania.",
        "smart_arm_confirmation": "Wysyłane do telefonów, które mogą uzbrajać, gdy wyzwalacz Inteligentnego uzbrajania wymaga potwierdzenia.",
        "phone_departure_arm_success": "Wysyłane, gdy żądanie uzbrojenia po wyjściu telefonu się powiedzie.",
        "phone_departure_arm_blocked": "Wysyłane, gdy żądanie uzbrojenia po wyjściu telefonu zostanie zablokowane, na przykład gdy alarm jest już uzbrojony.",
        "phone_departure_arm_failed": "Wysyłane, gdy żądanie uzbrojenia po wyjściu telefonu nie przejdzie zwykłej walidacji.",
        "phone_departure_arm_skipped": "Wysyłane, gdy profil uzbrajania po wyjściu telefonu celowo pomija uzbrojenie lub monit.",
        "arm_request_already_armed": "Wysyłane, gdy żądanie uzbrojenia zostaje odrzucone, ponieważ alarm jest już uzbrojony.",
        "sensor_tamper": "Wysyłane, gdy czujnik MQTT zgłasza naruszenie.",
        "sensor_battery_low": "Wysyłane, gdy czujnik MQTT zgłasza niski poziom baterii.",
        "sensor_offline": "Wysyłane, gdy czujnik MQTT zgłasza stan offline lub przestaje wysyłać wiadomości dłużej niż jego czas nadzoru.",
        "alarm_action_silence_accepted": "Wysyłane do urządzenia, które wykonało akcję, gdy wyciszenie syreny z powiadomienia się powiedzie.",
        "alarm_action_silence_rejected": "Wysyłane do urządzenia, które wykonało akcję, gdy wyciszenie syreny z powiadomienia się nie powiedzie.",
        "armed_with_open_sensors": "Wysyłane, gdy alarm zostaje uzbrojony, a drzwi, okno lub styk są nadal otwarte.",
        "user_absence_started": "Wysyłane na własne telefony nieobecnej osoby, gdy jej nieobecność się zaczyna lub zmienia się czas jej zakończenia. Symbol zastępczy tekstu „do” zawiera słowo „do” i czas zakończenia albo „do czasu, aż ktoś zakończy Twoją nieobecność”.",
        "user_absence_ended": "Wysyłane na własne telefony osoby, gdy jej nieobecność się kończy lub wygasa.",
        "tag_used": "Wysyłane do administratorów, gdy ktoś użyje tagu, który ma ich o tym powiadamiać."
      },
      "actionable": {
        "title": "Z akcjami",
        "description": "Dodaj opcjonalne przyciski powiadomień mobilnych dla zdarzeń alarmu i SOS/Przymusu. Dotychczasowe powiadomienia pozostają bez zmian, gdy to jest wyłączone.",
        "defaultOff": "Domyślnie wyłączone. Włącz to tylko dla zaufanych urządzeń z aplikacją mobilną. Akcje chronione kodem PIN pozostają ważne i po dotknięciu są sprawdzane względem bieżącego stanu alarmu lub SOS.",
        "enable": "Włącz powiadomienia z akcjami",
        "enableHelp": "Pozwala RUBISE dołączać zabezpieczone przyciski akcji do wybranych powiadomień mobilnych.",
        "openUri": "Otwórz URI RUBISE",
        "openUriHelp": "URI używane przez akcję Otwórz RUBISE, na przykład /lovelace lub ścieżka pulpitu.",
        "openRubise": "Pokaż akcję Otwórz RUBISE",
        "requireUnlock": "Wymagaj odblokowania urządzenia, gdy jest to obsługiwane",
        "expiration": "Maksymalny wiek akcji (sekundy)",
        "expirationHelp": "Użyj 0, aby nie było limitu czasu, lub od 60 do 604800 sekund. Przycisk pozostaje jednorazowy i działa tylko dopóki obowiązują ten sam incydent, stan alarmu, przypisanie urządzenia i uprawnienia użytkownika.",
        "display": {
          "title": "Wyświetlanie powiadomień z akcjami",
          "description": "Określa, jak powiadomienia alarmu i SOS z akcjami pojawiają się na urządzeniach mobilnych. Tryby zastępowania wpływają tylko na widoczne powiadomienie; nie unieważniają starszych akcji chronionych kodem PIN.",
          "mode": "Tryb wyświetlania powiadomień z akcjami",
          "compatibility": "Tryb zgodności",
          "compatibilityDescription": "Zachowaj obecne zachowanie powiadomień. Najlepsza zgodność i ustawienie domyślne dla istniejących systemów.",
          "replace_per_incident": "Zastępuj dla każdego incydentu",
          "replace_per_incidentDescription": "Używaj jednego widocznego powiadomienia z akcjami na incydent alarmu lub SOS. Aktualizacje opóźnienia wejścia, wyzwolenia, przypomnienia i eskalacji zastępują poprzednie powiadomienie incydentu w obsługiwanych aplikacjach mobilnych.",
          "clear_then_replace": "Wyczyść, a potem zastąp",
          "clear_then_replaceDescription": "Wyczyść poprzednie widoczne powiadomienie incydentu przed wysłaniem zaktualizowanego. Używaj tylko wtedy, gdy Zastępuj dla każdego incydentu nie działa niezawodnie na Twoim urządzeniu z Androidem.",
          "warning": "To wpływa tylko na sposób prezentacji powiadomień. Akcje chronione kodem PIN ze starszych powiadomień nadal wymagają prawidłowego kodu PIN i są oceniane względem bieżącego stanu alarmu lub SOS."
        },
        "alarm": {
          "title": "Akcje przy wyzwolonym alarmie",
          "description": "Dodaje bezpieczne akcje do powiadomień o wyzwolonym alarmie. Rozbrojenie zawsze prosi o kod PIN i przechodzi zwykłym potokiem alarmu.",
          "enable": "Włącz akcje alarmu",
          "enableHelp": "Dołącz akcje do powiadomień o wyzwolonym alarmie.",
          "disarmWithPin": "Pokaż Rozbrój kodem PIN",
          "pinSafety": "Rozbrojenie z powiadomienia nigdy nie omija weryfikacji kodu PIN ani blokady. Akcje chronione kodem PIN pozostają użyteczne w starszych powiadomieniach, ale zawsze działają względem bieżącego stanu alarmu.",
          "reminderActions": "Pokaż akcje w przypomnieniach o alarmie",
          "silenceSiren": "Wycisz syrenę (alarm pozostaje wyzwolony; wszystkie panele RUBISE cichną, a automatyzacje otrzymują zdarzenie)",
          "falseAlarm": "Oznacz jako fałszywy alarm (rozbraja i zapisuje incydent jako fałszywy alarm)"
        },
        "sos": {
          "title": "Akcje SOS / Przymus",
          "description": "Dodaje akcje potwierdzenia, zamknięcia i otwarcia do powiadomień SOS/Przymus. Zamknięcie pozostaje chronione skonfigurowaną zasadą.",
          "enable": "Włącz akcje SOS / Przymus",
          "enableHelp": "Dołącz akcje do powiadomień o incydentach SOS/Przymus.",
          "acknowledge": "Pokaż akcję Potwierdź",
          "acknowledgePolicy": "Zasada potwierdzania",
          "acknowledgePolicyHelp": "Wybierz, czy potwierdzenie z powiadomienia wymaga kodu PIN administratora.",
          "clear": "Pokaż akcję Zamknij",
          "clearPolicy": "Zasada zamykania",
          "clearPolicyHelp": "Wybierz, jak powiadomienie może zamknąć aktywny incydent.",
          "trustedDevices": "Zaufane urządzenia do zamykania",
          "trustedDevicesHelp": "Tylko wybrane urządzenia mobilne mogą zamykać bez kodu PIN administratora. Używaj tego rzadko.",
          "noMobileDevices": "Nie skonfigurowano urządzeń powiadomień z aplikacją mobilną.",
          "safety": "Cichy przymus pozostaje dyskretny na zwykłych powierzchniach. Akcje SOS z kodem PIN administratora są trwałe i dotyczą bieżącego incydentu; zaufane akcje bez kodu PIN pozostają ograniczone do swojego pierwotnego incydentu.",
          "reminderActions": "Pokaż akcje w przypomnieniach SOS / Przymus"
        },
        "policies": {
          "no_pin": "Bez kodu PIN",
          "admin_pin": "Wymagany kod PIN administratora",
          "trusted_device_no_pin": "Zaufane urządzenie, bez kodu PIN",
          "disabled": "Wyłączone"
        },
        "confirmations": {
          "title": "Potwierdzenia wyniku akcji",
          "description": "Po przetworzeniu akcji powiadomienia RUBISE może w miarę możliwości odesłać potwierdzenie na urządzenie, które ją dotknęło.",
          "enable": "Włącz potwierdzenia wyniku akcji",
          "enableHelp": "Potwierdzenia są wysyłane tylko do urządzenia, które wykonało akcję, i nigdy nie zawierają wpisanego tekstu kodu PIN.",
          "accepted": "Wysyłaj potwierdzenia przyjęcia",
          "rejected": "Wysyłaj potwierdzenia odrzucenia",
          "expired": "Wysyłaj potwierdzenia wygaśnięcia lub utraty ważności",
          "silentDuressStyle": "Styl potwierdzenia cichego przymusu",
          "silentDuressStyleHelp": "Wybierz, ile szczegółów wysłać po udanej akcji cichego przymusu.",
          "bestEffort": "Wysyłanie potwierdzeń odbywa się w miarę możliwości. Ukończona akcja nigdy nie zostanie cofnięta, jeśli powiadomienie z potwierdzeniem nie zostanie wysłane.",
          "styles": {
            "none": "Brak potwierdzenia",
            "generic": "Ogólne potwierdzenie",
            "full": "Pełne szczegóły alarmowe"
          }
        },
        "entryDelay": {
          "title": "Akcje w opóźnieniu wejścia",
          "description": "Dodaje bezpieczne akcje do ostrzeżeń o opóźnieniu wejścia przed alarmem. Są wysyłane, zanim alarm w pełni się wyzwoli.",
          "enable": "Włącz akcje w opóźnieniu wejścia",
          "enableHelp": "Dołącz akcje do powiadomień ostrzegających o opóźnieniu wejścia.",
          "disarmWithPin": "Pokaż Rozbrój kodem PIN",
          "pinSafety": "Rozbrojenie w opóźnieniu wejścia zawsze prosi o kod PIN i używa zwykłego potoku alarmu. Starsze akcje z kodem PIN są przyjmowane tylko wtedy, gdy pozwalają na to bieżący stan i weryfikacja kodu PIN."
        },
        "secureDevice": {
          "unassigned": "Nieprzypisane",
          "profiles": {
            "personal": "Osobiste",
            "notification_only": "Tylko powiadomienia",
            "shared_alarm_interface": "Centralka alarmowa"
          },
          "policies": {
            "secure_device": "Zatwierdzenie na zabezpieczonym urządzeniu",
            "secure_device_with_pin_fallback": "Zabezpieczone urządzenie, z kodem PIN jako zapasowym",
            "rubise_pin": "kod PIN RUBISE"
          },
          "notConfigured": "Kod PIN lub tylko powiadomienie",
          "openCredentialManager": "Zarządzaj przypisaniami urządzeń",
          "configured": "Skonfigurowano bezpieczne zatwierdzanie",
          "title": "Autoryzacja akcji chronionych",
          "globalPolicy": "Globalna zasada akcji chronionych",
          "policyHelp": {
            "rubise_pin": "Zachowaj dotychczasowy przebieg z kodem PIN RUBISE wpisywanym w powiadomieniu.",
            "secure_device": "Oferuj tylko jednorazowy przycisk zatwierdzenia na zabezpieczonym urządzeniu dla gotowych, przypisanych urządzeń osobistych.",
            "secure_device_with_pin_fallback": "Preferuj zatwierdzenie na zabezpieczonym urządzeniu; użyj dotychczasowego przebiegu z kodem PIN, gdy możliwości lub gotowość są niedostępne."
          },
          "sosUnchanged": "Potwierdzenie i zamknięcie SOS nadal używają dotychczasowej zasady kodu PIN lub jawnie zaufanego urządzenia.",
          "description": "Wybierz domyślną zasadę dla całego systemu dla akcji alarmu. Przypisanie urządzeń, profil użycia, możliwości i nadpisania dla poszczególnych akcji są zarządzane w Menedżerze poświadczeń."
        }
      },
      "rulesPanel": {
        "title": "Reguły powiadomień",
        "description": "Wybierz, kto otrzymuje zdarzenia powiadomień alarmu, SOS, czujników i systemu. Skonfiguruj powtarzane przypomnienia dla nierozwiązanych zdarzeń.",
        "eventRouting": "Kierowanie zdarzeń",
        "repeatPolicies": "Zasady powtarzania / przypomnień",
        "reminderPolicy": "Zasady przypomnienia o nadal trwającym wyzwoleniu",
        "reminderPolicyDescription": "Wysyłaj powiadomienia następcze, gdy stan alarmu lub SOS jest nadal nierozwiązany.",
        "remindersAreFollowUps": "Przypomnienia nie są nowymi zdarzeniami alarmu. To powiadomienia następcze o nierozwiązanych stanach alarmu lub SOS.",
        "diagnostics": "Diagnostyka reguł",
        "diagnosticsDescription": "Szybkie liczby dla bieżącej konfiguracji kierowania.",
        "routingCount": "Trasy zdarzeń: {count}",
        "enabledDevicesCount": "Włączone urządzenia: {count}",
        "followsRule": "Podąża za regułą „{rule}”, dopóki jej nie zmienisz.",
        "phoneChoices": "Na telefonach osób",
        "safetyLocked": "Alert bezpieczeństwa: zawsze włączony. Telefon może jedynie zatrzymać wszystkie alerty.",
        "alwaysOn": "Zawsze włączone (ludzie nie mogą tego wyłączyć)",
        "whoCanTurnOn": "Kto jeszcze może to włączyć",
        "optIn": {
          "anyone": "Każdy",
          "admins": "Tylko administratorzy",
          "none": "Nikt"
        },
        "ringThrough": "Alert przez tryb Cichy i Nie przeszkadzać",
        "ringThroughHelp": "Przebija się przez tryb Cichy i Nie przeszkadzać w telefonie. Każdy telefon z RUBISE nadal stosuje własne ustawienie: wibracja pozostaje wibracją."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Przypomnienie o aktywności przy nadal trwającym wyzwoleniu",
          "description": "Po przerwie wysyłaj przypomnienie, dopóki alarm pozostaje wyzwolony."
        },
        "activityGateDescription": "Tryb z bramką aktywności czeka na nową aktywność czujników po przerwie. Tryb zegara wysyła po upływie przerwy, dopóki alarm pozostaje wyzwolony. Użyj Eskalacji, aby powiadamiać dodatkowe miejsca docelowe lub uruchamiać automatyzacje.",
        "requireNewSensorEvent": "Wymagaj nowej aktywności czujnika",
        "requireNewSensorEventDescription": "Gdy włączone, przypomnienia są wysyłane dopiero po nowej aktywności czujnika po przerwie. Wyłącz to, aby wysyłać przypomnienia według zegara, dopóki alarm pozostaje wyzwolony.",
        "useWatchdogDelay": "Użyj czasu trwania alarmu jako przerwy",
        "useWatchdogDelayDescription": "Użyj czasu trwania alarmu trybu uzbrojenia jako przerwy przypomnienia o aktywności.",
        "customDelay": "Przerwa przypomnienia o aktywności",
        "customDelayDescription": "Nowa aktywność czujnika musi wystąpić po upływie tego czasu od wyzwolenia alarmu lub od poprzedniego przypomnienia o aktywności.",
        "actionableReminder": "Przypomnienia z akcjami",
        "actionableReminderDescription": "Gdy powiadomienia z akcjami są włączone, przypomnienia mogą zawierać obsługiwane akcje. Samo przypomnienie nadal jest sterowane z tej karty.",
        "actionableReminderActive": "Powiadomienia przypominające będą zawierać świeże przyciski akcji, gdy są wysyłane do obsługiwanych urządzeń mobilnych."
      },
      "individualDevices": "Pojedyncze urządzenia",
      "history": {
        "title": "Historia",
        "heading": "Historia powiadomień",
        "description": "Ostatnie próby wysłania powiadomień z RUBISE Home Alarm. Rekordy są przechowywane do 7 dni i czyszczone automatycznie.",
        "retention": "Przechowywanie",
        "retentionDays": "Dni: {days}",
        "retentionHelp": "Historia powiadomień to krótkoterminowa historia do rozwiązywania problemów z wysyłaniem, a nie trwałe przechowywanie incydentów.",
        "storeMessagePreview": "Zapisuj w historii podgląd treści powiadomienia",
        "storeMessagePreviewWarning": "Podglądy wiadomości mogą zawierać informacje o alarmie i domownikach. Zostaw to wyłączone, chyba że potrzebujesz rozwiązywać problemy z wysyłaniem.",
        "retry": "Ponów",
        "clearHistory": "Wyczyść historię powiadomień",
        "clearHistoryConfirm": "Wyczyścić historię powiadomień? Historia alarmu, historia SOS, incydenty i ustawienia powiadomień pozostaną bez zmian.",
        "clearHistoryDone": "Wyczyszczono historię powiadomień.",
        "clearHistoryFailed": "Nie udało się wyczyścić historii powiadomień.",
        "settingsSaved": "Zapisano ustawienia historii powiadomień.",
        "settingsFailed": "Nie udało się zapisać ustawień historii powiadomień.",
        "last24Hours": "Ostatnie 24 godziny",
        "last2Days": "Ostatnie 2 dni",
        "last3Days": "Ostatnie 3 dni",
        "last7Days": "Ostatnie 7 dni",
        "customRange": "Zakres niestandardowy",
        "timeRange": "Zakres czasu",
        "destinationDevice": "Urządzenie docelowe",
        "destinationGroup": "Grupa docelowa",
        "result": "Wynik",
        "categoryFilter": "Kategoria",
        "allDevices": "Wszystkie urządzenia",
        "allGroups": "Wszystkie grupy",
        "allResults": "Wszystkie wyniki",
        "allCategories": "Wszystkie kategorie",
        "clearFilters": "Wyczyść filtry",
        "loadMore": "Wczytaj więcej",
        "noRecords": "Brak prób powiadomień w tym zakresie czasu. Wyślij testowe powiadomienie lub poczekaj na następne zdarzenie RUBISE.",
        "noMatches": "Żadne powiadomienia nie pasują do tych filtrów.",
        "historyUnavailable": "Historia powiadomień jest tymczasowo niedostępna. RUBISE nadal może normalnie wysyłać powiadomienia.",
        "unknownDestination": "Nieznane miejsce docelowe",
        "viaGroup": "przez {group}",
        "viewDetails": "Zobacz",
        "directDevice": "Bezpośrednie urządzenie",
        "defaultSeverity": "Domyślne urządzenia",
        "detailTitle": "Powiadomienie: {status}",
        "messagePreview": "Podgląd wiadomości",
        "column": {
          "time": "Czas",
          "result": "Wynik",
          "destination": "Miejsce docelowe",
          "reason": "Przyczyna",
          "category": "Kategoria",
          "delivery": "Wysyłanie",
          "details": "Szczegóły"
        },
        "status": {
          "accepted": "Przyjęto",
          "failed": "Niepowodzenie",
          "skipped": "Pominięto",
          "pending": "Oczekuje",
          "interrupted": "Przerwano"
        },
        "resultHelp": {
          "accepted": "Home Assistant przyjął żądanie usługi powiadomień.",
          "failed": "RUBISE nie zdołał pomyślnie przesłać żądania powiadomienia.",
          "skipped": "RUBISE celowo nie przesłał tego powiadomienia.",
          "pending": "Żądanie powiadomienia nie osiągnęło jeszcze wyniku końcowego.",
          "interrupted": "RUBISE został uruchomiony ponownie lub przeładowany, zanim znano wynik końcowy."
        },
        "category": {
          "alarm_lifecycle": "Cykl życia alarmu",
          "actionable_alarm": "Alarm z akcjami",
          "sos_duress": "SOS / Przymus",
          "sensor_alerts": "Alerty czujników",
          "temporary_access": "Dostęp tymczasowy",
          "phone_departure": "Uzbrajanie po wyjściu telefonu",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Wynik",
          "time": "Czas",
          "destination": "Miejsce docelowe",
          "originalRoute": "Trasa pierwotna",
          "category": "Kategoria",
          "reason": "Przyczyna",
          "severity": "Ważność",
          "deliveryBehavior": "Sposób wysyłania",
          "language": "Język",
          "actionable": "Z akcjami",
          "availableActions": "Dostępne akcje",
          "sourceEvent": "Zdarzenie źródłowe",
          "failureReason": "Przyczyna niepowodzenia",
          "messagePreview": "Podgląd wiadomości",
          "sendAttemptedAt": "Próba wysłania",
          "haAcceptedAt": "Home Assistant przyjął",
          "deviceDelivery": "Potwierdzenie odbioru przez urządzenie",
          "receipt": "Potwierdzenie odbioru Companion",
          "interaction": "Interakcja",
          "deliveryResolutionSource": "Rozstrzygnięto z",
          "messageEditorScope": "Zakres Edytora wiadomości",
          "effectiveNotificationMode": "Efektywny tryb urządzenia",
          "alarmMode": "Migawka trybu uzbrojenia",
          "modeNotificationSeverity": "Ważność powiadomienia trybu",
          "requestedDeliveryBehavior": "Żądany sposób wysyłania",
          "effectiveDeliveryBehavior": "Efektywny sposób wysyłania",
          "authorizationMethod": "Metoda autoryzacji",
          "assignedUser": "Przypisany użytkownik",
          "authorizationResult": "Wynik autoryzacji",
          "authorizationReason": "Przyczyna autoryzacji"
        },
        "reason": {
          "alarmTriggered": "Alarm wyzwolony przez {sensor_name}",
          "entryDelay": "Rozpoczęto opóźnienie wejścia dla {sensor_name}",
          "stillTriggeredActivity": "Alarm jest wyzwolony od {minutes} min",
          "alarmEscalation": "Eskalacja alarmu dla nierozwiązanego wyzwolonego alarmu",
          "sos": "Powiadomienie o incydencie SOS / Przymus",
          "sensorAlert": "Reguła Alertu czujnika {rule_name}",
          "temporaryAccess": "Powiadomienie o dostępie tymczasowym dla {user_name}",
          "locationAutoArm": "Powiadomienie o uzbrajaniu po wyjściu telefonu dla {profile_name}",
          "test": "Testowe powiadomienie",
          "system": "Powiadomienie systemowe"
        },
        "sentAt": "Wysłano do Home Assistant o {time}",
        "acceptedAt": "Home Assistant przyjął o {time}",
        "notSent": "Nie wysłano",
        "notAccepted": "Jeszcze nie przyjęto",
        "deviceDelivery": {
          "not_available": "Dla tego miejsca docelowego nie ma potwierdzenia odbioru przez urządzenie. Home Assistant przyjął żądanie, ale RUBISE nie może udowodnić, że telefon je wyświetlił.",
          "not_confirmed": "Nie potwierdzono przez urządzenie.",
          "confirmed": "Potwierdzono przez urządzenie.",
          "failed": "Odbiór przez urządzenie nie powiódł się."
        },
        "receiptThreshold": "Limit czasu na potwierdzenie odbioru (minuty)",
        "receiptThresholdHelp": "Po tym czasie przyjęte powiadomienie mobilne bez potwierdzenia odbioru Companion jest pokazywane jako brak zaobserwowanego potwierdzenia. Dozwolony zakres: 5–60 minut.",
        "receiptUntil": "czekanie do {time}",
        "receiptState": {
          "not_requested": "Nie żądano potwierdzenia odbioru.",
          "awaiting_receipt": "Oczekiwanie na potwierdzenie odbioru Companion.",
          "receipt_confirmed": "Potwierdzono odbiór Companion.",
          "receipt_confirmed_late": "Potwierdzono odbiór Companion po upływie limitu czasu.",
          "receipt_event_unmatched": "Zaobserwowano zdarzenie odbioru Companion, ale go nie dopasowano.",
          "no_receipt_observed": "Nie zaobserwowano potwierdzenia odbioru Companion.",
          "unsupported": "Śledzenie odbioru nie jest obsługiwane dla tego miejsca docelowego."
        },
        "receiptMatch": {
          "device_alias": "dopasowano urządzenie",
          "no_device_id": "dopasowano bez identyfikatora urządzenia",
          "token_only": "dopasowano po tokenie odbioru",
          "fallback_correlation": "dopasowano po metadanych powiadomienia",
          "fallback_content": "dopasowano po treści powiadomienia",
          "fallback_message": "dopasowano po wiadomości powiadomienia"
        },
        "receiptDiagnosticsTitle": "Nie udało się dopasować ostatniego zdarzenia odbioru Companion.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefon wyemitował zdarzenie odbioru, ale RUBISE nie zdołał dopasować go do jednego rekordu powiadomienia.",
          "unmatched_cleared_event": "Telefon wyemitował zdarzenie wyczyszczenia, ale RUBISE nie zdołał dopasować go do jednego rekordu powiadomienia.",
          "ambiguous_tokenless_receipt": "Zdarzenie odbioru nie zawierało tokenu wysyłania i pasowało do więcej niż jednego oczekującego powiadomienia.",
          "receipt_not_requested": "Zdarzenie pasowało do powiadomienia, które nie żądało potwierdzenia odbioru Companion."
        },
        "interactionState": {
          "none": "Nie użyto akcji powiadomienia.",
          "action_used": "Użyto akcji powiadomienia.",
          "notification_cleared": "Powiadomienie wyczyszczono."
        },
        "deliveryBehavior": {
          "device_default": "Domyślny tryb urządzenia",
          "info": "Info",
          "warning": "Ostrzeżenie",
          "critical": "Krytyczne",
          "emergency": "Alarmowe",
          "rule_severity": "Ważność reguły"
        },
        "notificationMode": {
          "silent": "Cichy",
          "vibrate": "Wibracja",
          "sound": "Dźwięk"
        },
        "messageEditorScope": {
          "device": "Urządzenie",
          "language": "Język",
          "event": "Zdarzenie"
        },
        "resolutionSource": {
          "device_default": "Domyślne urządzenia powiadomień",
          "message_editor_rule_severity": "Ważność reguły w Edytorze wiadomości",
          "fallback_device_default": "Bezpieczne zastępcze domyślnego trybu urządzenia",
          "message_editor_event": "Nadpisanie zdarzenia w Edytorze wiadomości",
          "message_editor_device": "Nadpisanie urządzenia w Edytorze wiadomości",
          "message_editor_language": "Nadpisanie języka w Edytorze wiadomości",
          "arm_mode": "Migawka trybu uzbrojenia z incydentu",
          "message_editor_device_default": "Jawny domyślny tryb urządzenia w Edytorze wiadomości",
          "arm_mode_device_default": "Polityka domyślnego trybu urządzenia z trybu uzbrojenia"
        },
        "authorizationResults": {
          "accepted": "Przyjęto",
          "rejected": "Odrzucono"
        },
        "authorizationMethods": {
          "secure_device": "Zatwierdzenie na zabezpieczonym urządzeniu",
          "trusted_device": "Jawnie zaufane urządzenie",
          "rubise_pin": "kod PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Typ miejsca docelowego",
        "targetTypes": {
          "generic": "Miejsce docelowe powiadomień",
          "mobileApp": "Aplikacja mobilna",
          "eventOutput": "Wyjście zdarzeń",
          "notifyEntity": "Encja notify",
          "legacyNotifyService": "Starsza usługa notify",
          "html5Push": "Powiadomienia przeglądarki (HTML5)"
        },
        "outputMode": "Tryb wyjścia",
        "payloadPreset": "Wzorzec ładunku",
        "payloadProfile": "Profil ładunku",
        "addEventOutput": "Dodaj wyjście zdarzeń",
        "capabilityCount": "Możliwości: {{count}}",
        "capabilityCount_one": "{{count}} możliwość",
        "capabilityCount_few": "{{count}} możliwości",
        "capabilityCount_many": "{{count}} możliwości",
        "capabilitiesTitle": "Możliwości transportu",
        "addTarget": "Dodaj miejsce docelowe powiadomień",
        "eventOutputSummary": "Wywołuje bezpieczne dla prywatności zdarzenie Home Assistant w trybie {{mode}} ze wzorcem ładunku {{preset}}.",
        "capabilitiesHelp": "Ustawienia są ograniczone do funkcji, które to miejsce docelowe może przedstawić. Nieobsługiwane elementy sterowania dźwiękiem mobilnym, głośnością krytyczną i akcjami nie są stosowane.",
        "eventOutputPrivacy": "Wyjścia zdarzeń udostępniają ograniczoną, bezpieczną dla prywatności kopertę. Nigdy nie zawierają kodów PIN, tokenów akcji, poświadczeń ani surowej konfiguracji usługi powiadomień."
      },
      "targets": {
        "status": {
          "ready": "Gotowe",
          "disabled": "Wyłączone",
          "needs_attention": "Wymaga uwagi"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Przypisano do: {{user}}",
        "companionApp": "Aplikacja Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Encja Home Assistant",
          "manual": "Ręcznie",
          "keypad": "Klawiatura",
          "card_gesture": "Gest na karcie",
          "esphome_panel": "Panel ESPHome",
          "pin": "Kod PIN",
          "service": "Usługa",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Inteligentna karta alarmu",
          "esphome": "ESPHome",
          "manual_test": "Test z panelu konfiguracji"
        },
        "results": {
          "success": "Sukces",
          "failure": "Niepowodzenie",
          "failed": "Nieudane",
          "error": "Błąd",
          "accepted": "Zaakceptowano",
          "rejected": "Odrzucono",
          "expired": "Wygasło",
          "cancelled": "Anulowano",
          "canceled": "Anulowano",
          "no_longer_applies": "Nie dotyczy już",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Nieprawidłowy kod PIN",
          "pin_required": "Wymagany kod PIN",
          "code_required": "Wymagany kod",
          "locked_out": "Zablokowano",
          "lockout": "Zablokowano",
          "permission_denied": "Brak uprawnień",
          "not_allowed": "Niedozwolone",
          "already_disarmed": "Już rozbrojony",
          "already_armed": "Już uzbrojony",
          "backend_error": "Błąd zaplecza",
          "ha_unavailable": "Home Assistant niedostępny",
          "open_sensors": "Otwarte czujniki",
          "location_fix_unconfirmed": "Nie udało się potwierdzić lokalizacji"
        },
        "incident_types": {
          "duress": "Przymus",
          "emergency": "Alarm awaryjny",
          "sos_incident": "Incydent SOS",
          "duress_incident": "Incydent przymusu",
          "alarm_notification": "Powiadomienie o alarmie",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Most MQTT",
      "description": "Połącz stan RUBISE Home Alarm, zdarzenia, polecenia i opcjonalnie zdarzenia czujników z Home Assistant przez MQTT.",
      "general": {
        "enable": "Włącz most MQTT",
        "status": "Stan MQTT",
        "baseTopic": "Temat bazowy",
        "baseTopicHelp": "Używany jako domyślny prefiks tematów. Istniejące niestandardowe tematy nie są nadpisywane.",
        "qos": "QoS",
        "qosHelp": "Jakość usługi MQTT: 0, 1 lub 2."
      },
      "publishing": {
        "title": "Publikowanie",
        "availability": "Publikuj dostępność",
        "availabilityTopic": "Temat dostępności",
        "state": "Publikuj stan",
        "stateTopic": "Temat stanu",
        "status": "Publikuj rozszerzony status",
        "statusTopic": "Temat statusu",
        "events": "Publikuj zdarzenia",
        "eventTopic": "Temat zdarzeń",
        "sensorActivity": "Publikuj aktywność czujników",
        "sensorActivityHelp": "Publikuje znormalizowaną aktywność czujników tylko po włączeniu.",
        "retainState": "Zachowaj stan (retain)",
        "retainStateHelp": "Zachowuje ostatni prosty stan alarmu dla nowych subskrybentów.",
        "retainStatus": "Zachowaj status (retain)",
        "retainStatusHelp": "Zachowuje ostatni rozszerzony status JSON dla nowych subskrybentów.",
        "retainEvents": "Zachowaj zdarzenia (retain)"
      },
      "commands": {
        "title": "Polecenia",
        "enable": "Włącz temat poleceń",
        "enableHelp": "Pozwala, aby ładunki MQTT żądały akcji uzbrojenia, rozbrojenia i statusu z użyciem istniejącej weryfikacji kodu PIN.",
        "commandTopic": "Temat poleceń",
        "requireCode": "Wymagaj kodu PIN dla poleceń",
        "requireCodeHelp": "Zalecane. Kody PIN nigdy nie są zapisywane w dzienniku ani publikowane.",
        "allowArmWithoutCode": "Zezwalaj na uzbrojenie bez kodu PIN",
        "allowArmWithoutCodeHelp": "Dotyczy tylko wtedy, gdy wymóg kodu PIN jest wyłączony.",
        "allowDisarmWithoutCode": "Zezwalaj na rozbrojenie bez kodu PIN",
        "allowDisarmWithoutCodeHelp": "Zdecydowanie niezalecane, chyba że broker i sieć są w pełni zaufane.",
        "publishResults": "Publikuj wyniki poleceń",
        "publishResultsHelp": "Publikuje wyniki zaakceptowania lub odrzucenia bez ujawniania kodów PIN.",
        "commandResultTopic": "Temat wyników poleceń",
        "allowedSources": "Dozwolone źródła",
        "allowedSourcesHelp": "Nazwy źródeł oddzielone przecinkami. Pozostaw puste, aby zezwolić na każde źródło."
      },
      "sensors": {
        "title": "Czujniki MQTT",
        "enableGeneric": "Włącz ogólny temat zdarzeń czujników",
        "enableGenericHelp": "Przyjmuje znormalizowane zdarzenia czujników JSON w skonfigurowanym temacie.",
        "sensorEventTopic": "Temat zdarzeń czujników",
        "allowUnknown": "Zezwalaj na nieznane czujniki",
        "allowUnknownHelp": "Nieznane czujniki MQTT mogą zapisywać aktywność tylko wtedy, gdy ta opcja lub automatyczne awansowanie jest włączone.",
        "autoPromote": "Automatycznie awansuj nieznane czujniki",
        "autoPromoteHelp": "Tworzy wpisy Menedżera czujników dla nowych identyfikatorów czujników MQTT.",
        "ignoreRetained": "Ignoruj zdarzenia czujników retained",
        "ignoreRetainedHelp": "Zalecane. Wiadomości czujników MQTT retained zwykle nie powinny wyzwalać alarmów.",
        "enableBindings": "Włącz powiązania czujników MQTT",
        "enableBindingsHelp": "Subskrybuj powiązania tematów stanu MQTT z Menedżera czujników dla zarządzanych czujników."
      },
      "discovery": {
        "title": "Wykrywanie / Zaawansowane",
        "enable": "Włącz wykrywanie MQTT",
        "enableHelp": "Publikuj opcjonalne konfiguracje wykrywania MQTT dla zewnętrznych odbiorców lub dodatkowych instancji Home Assistant.",
        "prefix": "Prefiks wykrywania",
        "publishAlarmPanel": "Publikuj wykrywanie centralki alarmowej",
        "publishBinarySensors": "Publikuj wykrywanie znanych czujników binarnych",
        "managedSensorSources": "Źródła zarządzanych czujników",
        "managedSensorSourcesHelp": "Wykrywanie MQTT udostępnia zarządzane czujniki RUBISE Home Alarm, w tym czujniki RF Bridge, MQTT, ESPHome, powiązane z encjami HA oraz dodane ręcznie.",
        "sourceMqtt": "Czujniki MQTT",
        "sourceRfBridge": "Czujniki RF Bridge",
        "sourceEsphome": "Czujniki ESPHome",
        "sourceHaEntity": "Czujniki powiązane z encjami HA",
        "sourceManual": "Czujniki niestandardowe / ręczne",
        "warning": "Wykrywanie MQTT jest przeznaczone dla zewnętrznych odbiorców MQTT lub dodatkowych instancji Home Assistant. Włączone w tej samej instancji Home Assistant może tworzyć zduplikowane encje.",
        "publishSensorActivity": "Publikuj tematy stanu poszczególnych czujników",
        "publishSensorActivityHelp": "Wymagane, aby binarne czujniki wykrywania MQTT otrzymywały aktualizacje stanu ON/OFF.",
        "retainDiscovery": "Zachowaj konfiguracje wykrywania (retain)",
        "retainDiscoveryHelp": "Zalecane, aby zewnętrzni odbiorcy zachowali konfigurację wykrywania po ponownym połączeniu.",
        "alarmPanelUnavailable": "Wykrywanie alarmu jest niedostępne, dopóki obsługa poleceń nadal wymaga bezpiecznego zachowania z weryfikacją kodu PIN. Staje się bezpieczne dopiero wtedy, gdy polecenia MQTT są włączone, a uzbrajanie i rozbrajanie są jawnie dozwolone bez kodów PIN.",
        "statusWarning": "Ostrzeżenie wykrywania: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Pominięto wykrywanie centralki alarmowej ({{value}}).",
          "binary_sensor_state_topics_disabled": "Wykrywanie czujników jest włączone, ale tematy stanu poszczególnych czujników są wyłączone, więc wykryte czujniki nie będą się aktualizować.",
          "skipped_rf_bridge_duplicates": "Pominięto czujniki RF Bridge, aby uniknąć zduplikowanych encji: {{value}}.",
          "stale_discovery_clear_failed": "Nie udało się wyczyścić starych konfiguracji wykrywania.",
          "discovery_publish_failed": "Konfiguracje wykrywania, których publikacja się nie powiodła: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testowa publikacja",
        "reload": "Przeładuj most MQTT",
        "publishDiscovery": "Publikuj wykrywanie teraz",
        "clearDiscovery": "Wyczyść konfiguracje wykrywania"
      },
      "warnings": {
        "security": "Polecenia MQTT mogą sterować alarmem. Włączaj tematy poleceń tylko na zaufanym brokerze i w zaufanej sieci.",
        "commands": "Polecenia rozbrojenia powinny wymagać kodu PIN. Nigdy nie publikuj poleceń z flagą retained.",
        "retainedEvents": "Zdarzenia retained mogą wprowadzać subskrybentów w błąd. Pozostaw wyłączone, chyba że wiesz, że tego potrzebujesz."
      },
      "status": {
        "available": "dostępny",
        "unavailable": "MQTT niedostępny",
        "disabled": "wyłączony",
        "subscriptions": "Aktywne subskrypcje: {{count}}",
        "subscriptions_one": "Aktywne subskrypcje: {{count}}",
        "subscriptions_few": "Aktywne subskrypcje: {{count}}",
        "subscriptions_many": "Aktywne subskrypcje: {{count}}",
        "lastError": "Ostatni błąd: {{error}}"
      },
      "errors": {
        "reloadFailed": "Przeładowanie mostu MQTT nie powiodło się.",
        "testPublishFailed": "Testowa publikacja MQTT nie powiodła się.",
        "discoveryPublishFailed": "Publikacja wykrywania MQTT nie powiodła się.",
        "discoveryClearFailed": "Wyczyszczenie wykrywania MQTT nie powiodło się."
      },
      "tagReaders": {
        "help": "Czytniki tagów MQTT przyjmują skany ze skonfigurowanych tematów MQTT. Czytnik najpierw identyfikuje użytkownika; każda akcja alarmowa nadal korzysta ze zwykłego potoku alarmu RUBISE.",
        "safety": "Nieznane czytniki i nieznane poświadczenia są ignorowane. Wiadomości skanowania MQTT retained są odrzucane i nie liczą się jako nieudane próby wpisania kodu PIN.",
        "saved": "Zapisano czytnik tagów MQTT.",
        "deleted": "Usunięto czytnik tagów MQTT.",
        "saveFailed": "Nie udało się zapisać czytnika tagów MQTT.",
        "deleteFailed": "Nie udało się usunąć czytnika tagów MQTT.",
        "noTopic": "Nie skonfigurowano tematu",
        "lastScan": "Ostatni skan: {{time}}",
        "name": "Nazwa czytnika",
        "topic": "Temat MQTT",
        "payloadFormat": "Format ładunku",
        "payloadFormats": {
          "plain": "Zwykły tekst",
          "json": "JSON"
        },
        "jsonPath": "Ścieżka JSON",
        "format": "Format poświadczenia",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "Zewnętrzny UID"
        },
        "normalization": {
          "label": "Normalizacja UID",
          "raw": "Surowy",
          "upperHex": "Wielkie litery szesnastkowe",
          "lower": "Małe litery",
          "stripSeparators": "Usuń separatory",
          "help": "Normalizuj zeskanowane wartości poświadczeń przed dopasowaniem do znanych aliasów."
        },
        "operationMode": "Tryb czytnika",
        "modes": {
          "authenticatePending": "Uwierzytelnij oczekującą akcję",
          "identityOnly": "Tylko identyfikacja",
          "directAction": "Akcja bezpośrednia"
        },
        "authenticationPolicy": "Zasada uwierzytelniania",
        "authPolicies": {
          "tagOnly": "Tylko tag",
          "tagThenPin": "Tag, potem kod PIN"
        },
        "directAction": "Akcja bezpośrednia",
        "directActions": {
          "none": "Brak akcji bezpośredniej",
          "armHome": "Uzbrój (w domu)",
          "armAway": "Uzbrój (poza domem)",
          "armNight": "Uzbrój (noc)",
          "disarm": "Rozbrój"
        },
        "cooldown": "Przerwa między skanami (sekundy)",
        "empty": "Nie skonfigurowano jeszcze czytników tagów MQTT.",
        "add": "Dodaj czytnik tagów MQTT",
        "subscriptionCount": "Subskrypcje czytników tagów: {{count}}",
        "subscriptionCount_one": "Subskrypcje czytników tagów: {{count}}",
        "subscriptionCount_few": "Subskrypcje czytników tagów: {{count}}",
        "subscriptionCount_many": "Subskrypcje czytników tagów: {{count}}",
        "defaultName": "Czytnik tagów MQTT",
        "readerIdentity": "Tożsamość czytnika",
        "scanFormat": "Format przychodzącego skanu",
        "authenticationBehavior": "Zachowanie uwierzytelniania",
        "safetyTiming": "Bezpieczeństwo i czas",
        "nameHelp": "Przyjazna nazwa wyświetlana w RUBISE Home Alarm.",
        "topicHelp": "Dokładny temat, w którym ten czytnik publikuje skany tagów.",
        "payloadFormatHelp": "Wybierz, czy czytnik wysyła poświadczenie jako zwykły tekst, czy w ładunku JSON. Zwykły tekst używa całego ładunku jako wartości poświadczenia.",
        "jsonPathHelp": "Pole JSON zawierające zeskanowany tag lub UID.",
        "formatHelp": "Jak RUBISE ma interpretować wartość poświadczenia z tego czytnika.",
        "pendingActionHelp": "Udany skan autoryzuje jedną dozwoloną akcję Inteligentnej karty alarmu na 30 sekund. Zarządzane panele mogą też najpierw wyświetlić akcję, a następnie zażądać skanu.",
        "identityOnlyHelp": "Skany identyfikują znane poświadczenie, ale nie zmieniają stanu alarmu.",
        "directActionHelp": "Skany mogą żądać wybranej akcji przez zwykły potok alarmu.",
        "authenticationPolicyHelp": "Wybierz, czy sam tag wystarcza, czy ten czytnik wymaga także kodu PIN.",
        "modeReview": "Ten czytnik ustawiono tu wcześniej na „{{chosen}}”, ale nadal działa jako „{{current}}”. Co chcesz wybrać?",
        "useMode": "Użyj: {{mode}}",
        "trustLimit": "Zaufanie do czytnika jest za niskie dla tego trybu. Skany są odrzucane lub tylko identyfikują osobę.",
        "directActionSelectHelp": "Akcja do zażądania, gdy ten czytnik działa w trybie akcji bezpośredniej.",
        "cooldownHelp": "Ignoruj powtórne skany tego samego poświadczenia z tego czytnika przez ten czas.",
        "trust": {
          "trusted": "Zaufany",
          "untrusted": "Niezaufany",
          "enrollmentOnly": "Tylko rejestracja"
        },
        "deleteReader": "Usuń czytnik"
      },
      "diagnostics": {
        "title": "Diagnostyka MQTT",
        "description": "Sprawdzaj kondycję mostu, subskrypcje, odebrane bajty ładunku, decyzje dotyczące powiązań i potok czujników bez zmiany stanu alarmu.",
        "bridgeHealth": "Kondycja mostu",
        "bridge": "Most MQTT",
        "bridgeEnabled": "Most włączony",
        "haMqtt": "MQTT Home Assistant",
        "subscriptions": "Wszystkie subskrypcje",
        "bindingSubscriptions": "Tematy powiązań czujników",
        "tagSubscriptions": "Tematy czytników tagów",
        "commandSubscription": "Subskrypcja poleceń",
        "lastMessage": "Ostatnia wiadomość MQTT",
        "activeBindings": "Powiązania czujników MQTT",
        "topic": "Temat",
        "expectedActive": "Oczekiwane aktywny/otwarty",
        "expectedInactive": "Oczekiwane nieaktywny/zamknięty",
        "lastResult": "Ostatni wynik",
        "inspect": "Sprawdź",
        "listenNext": "Nasłuchuj w pobliżu",
        "testPayload": "Testowy ładunek",
        "openSensor": "Otwórz czujniki",
        "noBindings": "Nie skonfigurowano powiązań stanu MQTT.",
        "liveInspector": "Podgląd wiadomości na żywo",
        "listening": "Nasłuchiwanie",
        "notListening": "Brak nasłuchiwania",
        "scope": "Zakres nasłuchiwania",
        "scopeConfigured": "Skonfigurowany ruch powiązań",
        "scopeBinding": "Wybrane powiązanie i pobliskie tematy",
        "scopeAllRubise": "Cały ruch w temacie bazowym RUBISE",
        "binding": "Powiązanie czujnika",
        "duration": "Czas trwania",
        "startListening": "Rozpocznij nasłuchiwanie",
        "stopListening": "Zatrzymaj nasłuchiwanie",
        "clear": "Wyczyść diagnostykę",
        "listeningUntil": "Tymczasowy nasłuch zatrzyma się o {{time}}.",
        "noEvents": "W tym buforze diagnostyki nie zaobserwowano żadnych wiadomości MQTT.",
        "dryRun": "Próba bez skutków",
        "simulateRetained": "Oceń jako wiadomość retained",
        "evaluate": "Oceń",
        "wouldAccept": "Ten ładunek zostałby zaakceptowany.",
        "wouldReject": "Ten ładunek zostałby odrzucony.",
        "noPublishNoAlarm": "Ten test nie publikuje w MQTT, nie aktualizuje czujnika ani nie wpływa na alarm.",
        "rawPayload": "Surowy ładunek",
        "escapedPayload": "Ładunek z ucieczkami",
        "hexPreview": "Bajty szesnastkowe",
        "payloadLength": "Długość ładunku",
        "normalizedPayload": "Znormalizowany ładunek",
        "expectedValues": "Oczekiwane wartości",
        "mappingResult": "Wynik mapowania",
        "generatedCommands": "Gotowe do skopiowania polecenia testowe",
        "windowsCmd": "Wiersz polecenia systemu Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Wiersz polecenia systemu Windows nie usuwa apostrofów. Użyj -m OPEN, a nie -m 'OPEN', bo inaczej apostrofy staną się częścią ładunku MQTT.",
        "retained": "retained",
        "notRetained": "nie retained",
        "bindingMatched": "Dopasowano powiązanie {{id}}",
        "noBindingMatched": "Żadne powiązanie nie pasuje do tego tematu",
        "closestTopic": "Najbliższy skonfigurowany temat: {{topic}}",
        "sensitivePayloadHidden": "Wrażliwy ładunek ukryty",
        "loadFailed": "Nie udało się wczytać diagnostyki MQTT.",
        "listenFailed": "Nie udało się uruchomić nasłuchu diagnostyki MQTT.",
        "stopFailed": "Nie udało się zatrzymać nasłuchu diagnostyki MQTT.",
        "evaluateFailed": "Nie udało się ocenić tego ładunku MQTT.",
        "clearFailed": "Nie udało się wyczyścić diagnostyki MQTT.",
        "health": {
          "healthy": "Sprawny",
          "never_received": "Oczekiwanie na pierwszą wiadomość",
          "repeated_unmapped_payloads": "Ładunki bez mapowania",
          "subscription_missing": "Brak subskrypcji",
          "binding_conflict": "Konflikt tematów",
          "sensor_disabled": "Czujnik wyłączony",
          "binding_disabled": "Powiązanie wyłączone"
        },
        "results": {
          "observed": "Zaobserwowano",
          "accepted": "Zaakceptowano",
          "rejected": "Odrzucono",
          "passed": "Zaliczono",
          "failed": "Niepowodzenie",
          "changed": "Zmieniono",
          "unchanged": "Bez zmian",
          "submitted": "Przekazano",
          "presentation_only": "Tylko prezentacja",
          "not_reached": "Nie osiągnięto",
          "not_run_dry_test": "Nie uruchomiono w teście bez skutków",
          "absent": "Brak",
          "ignored": "Zignorowano"
        },
        "reasons": {
          "invalid_payload": "Nie udało się zdekodować ani sparsować ładunku.",
          "payload_not_mapped": "Znormalizowana wartość nie pasuje do żadnej ze skonfigurowanych wartości tego powiązania.",
          "sensor_id_mismatch": "Identyfikator czujnika we wspólnym temacie należy do innego powiązania.",
          "retained_message_ignored": "Zasada bezpieczeństwa dla wiadomości retained odrzuciła tę wiadomość.",
          "topic_not_matched": "Temat nie pasuje dokładnie do żadnego skonfigurowanego powiązania.",
          "internal_error": "Potok przetwarzania czujników zakończył się bezpiecznym błędem.",
          "duplicate_state": "Czujnik powtórzył stan, który już zgłosił.",
          "auto_clear": "Czujnik wrócił do spoczynku po opóźnieniu powrotu.",
          "retrigger_suppressed": "Powtórzenie tego samego zdarzenia w oknie powtórzeń.",
          "retained_state_only": "Wiadomość retained ustawiła bieżący stan bez wyzwolenia.",
          "state_field_absent": "Wiadomość nie ma pola stanu (na przykład aktualizacja samej baterii), więc stan czujnika pozostaje bez zmian."
        },
        "stages": {
          "message_received": "Odebrano wiadomość",
          "binding_match": "Temat pasuje do powiązania",
          "binding_enabled": "Powiązanie włączone",
          "payload_decode": "Dekodowanie UTF-8",
          "retained_policy": "Zasada wiadomości retained",
          "payload_parse": "Parsowanie ładunku",
          "sensor_id_match": "Identyfikator czujnika we wspólnym temacie",
          "normalization": "Normalizacja",
          "payload_mapping": "Mapowanie ładunku",
          "activity_coalescing": "Łączenie wpisów historii aktywności",
          "sensor_pipeline": "Kanoniczny potok czujników",
          "state_field": "Pole stanu",
          "payload_size": "Rozmiar ładunku"
        },
        "pipelineResult": "Potok czujników",
        "submittedToPipeline": "Przekazano do zwykłego potoku czujników alarmu",
        "notSubmittedToPipeline": "Nie przekazano",
        "overviewHelp": "Sprawdzaj subskrypcje powiązań czujników, ostatnie wyniki mapowania i bezpieczną diagnostykę ładunków.",
        "openDiagnostics": "Otwórz diagnostykę",
        "identicalRepeated": "Zaobserwowano identyczne odrzucone wiadomości: {{count}}; pokazano jako jeden ograniczony rekord diagnostyczny.",
        "identicalRepeated_one": "Zaobserwowano identyczne odrzucone wiadomości: {{count}}; pokazano jako jeden ograniczony rekord diagnostyczny.",
        "identicalRepeated_few": "Zaobserwowano identyczne odrzucone wiadomości: {{count}}; pokazano jako jeden ograniczony rekord diagnostyczny.",
        "identicalRepeated_many": "Zaobserwowano identyczne odrzucone wiadomości: {{count}}; pokazano jako jeden ograniczony rekord diagnostyczny.",
        "qos": "QoS",
        "scopeTopic": "Jeden temat",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_few": "{{count}} min",
        "durationMinutes_many": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Menedżer MQTT",
      "subtitle": "Skonfiguruj opcjonalny most MQTT: publikowanie stanu, bezpieczne polecenia, przyjmowanie zdarzeń czujników, powiązania poszczególnych czujników i wykrywanie.",
      "sections": {
        "overview": "Przegląd",
        "publishing": "Publikowanie",
        "commands": "Polecenia",
        "sensors": "Czujniki",
        "discovery": "Wykrywanie",
        "advanced": "Zaawansowane",
        "tagReaders": "Czytniki tagów",
        "help": "Pomoc",
        "diagnostics": "Diagnostyka"
      },
      "fields": {
        "securityEvents": "Publikuj zdarzenia bezpieczeństwa",
        "integrationEvents": "Publikuj zdarzenia integracji",
        "schema": "Schemat MQTT",
        "topicSummary": "Podsumowanie tematów",
        "commandExample": "Przykład polecenia",
        "sensorEventExample": "Przykład zdarzenia czujnika"
      },
      "warnings": {
        "mqttUnavailable": "Aby udostępnić MQTT, skonfiguruj integrację MQTT w Home Assistant z brokerem, a następnie użyj tutaj opcji Przeładuj most MQTT.",
        "commandTopicEnabled": "Polecenia MQTT mogą sterować alarmem. Używaj tego tylko z zaufanym brokerem i siecią.",
        "commandsWithoutPin": "Polecenia bez kodu PIN są mniej bezpieczne. Wymagaj kodu PIN, chyba że źródło jest w pełni zaufane.",
        "disarmWithoutPin": "Rozbrojenie bez kodu PIN jest niebezpieczne, chyba że broker i sieć są ściśle zaufane.",
        "genericSensorEvents": "Ogólne zdarzenia czujników MQTT trafiają do zwykłego potoku czujników alarmu.",
        "unknownSensors": "Nieznane czujniki MQTT są dozwolone. Dokładnie sprawdzaj nazwy źródeł i identyfikatory.",
        "autoPromoteSensors": "Automatyczne awansowanie może tworzyć zarządzane czujniki z nowych identyfikatorów MQTT.",
        "retainEvents": "Wiadomości zdarzeń retained mogą wprowadzać subskrybentów w błąd i zwykle powinny pozostać wyłączone.",
        "discoveryEnabled": "Wykrywanie MQTT jest zaawansowane i może tworzyć zduplikowane encje w tej instancji Home Assistant."
      },
      "actions": {
        "openMqttManager": "Otwórz Menedżer MQTT",
        "openSensors": "Skonfiguruj powiązania czujników w sekcji Czujniki"
      },
      "status": {
        "bridge": "Most MQTT",
        "baseTopic": "Temat bazowy",
        "stateTopic": "Temat stanu",
        "commandTopic": "Temat poleceń",
        "genericSensorTopic": "Ogólny temat czujników",
        "sensorBindings": "Powiązania czujników",
        "discovery": "Wykrywanie",
        "reloaded": "Zażądano przeładowania mostu MQTT.",
        "testPublished": "Zażądano testowej publikacji MQTT.",
        "discoveryPublished": "Zażądano publikacji wykrywania MQTT.",
        "discoveryCleared": "Zażądano wyczyszczenia wykrywania MQTT."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm nigdy nie publikuje z powrotem wartości kodów PIN. Ładunki poleceń są weryfikowane przez istniejącą logikę alarmu.",
          "title": "Polecenia i wyniki poleceń",
          "description": "Najpierw zasubskrybuj temat wyniku, a potem opublikuj żądanie. Obsługiwane polecenia to PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS i DISARM.",
          "choose": "Przykład polecenia",
          "code": "Kod PIN użytkownika RUBISE zapisany jako ciąg w cudzysłowie, aby zachować początkowe zera. PING i STATUS go nie wymagają.",
          "requestId": "Wartość korelacji wygenerowana przez klienta, kopiowana do wyniku polecenia.",
          "source": "Stała nazwa klienta używana w kontekście audytu i opcjonalnym filtrze Dozwolone źródła.",
          "resultsTitle": "Obsługa wyników",
          "results": "accepted informuje, czy RUBISE zastosował żądanie. Wynik rejected zawiera bezpieczny powód i bieżący stan blokady.",
          "enabled": "Subskrypcja poleceń jest obecnie włączona.",
          "disabled": "Subskrypcja poleceń jest obecnie wyłączona. Włącz ją w sekcji Polecenia przed testowaniem.",
          "denials": "Typowe powody odmowy to invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed i retained_message_ignored."
        },
        "sensors": "Ogólne sensor_event przyjmuje znormalizowany JSON. Powiązania MQTT poszczególnych czujników konfiguruje się dla każdego zarządzanego czujnika na karcie Czujniki.",
        "advanced": "Te wartości są pokazywane dla klientów MQTT i diagnostyki. Wartości danych, klucze trybów, nazwy zdarzeń i nazwy tematów pozostają techniczne.",
        "securityEvents": "Publikuj zdarzenia cyklu życia alarmu i bezpieczeństwa, takie jak blokada, SOS i odmowa polecenia, gdy są dostępne.",
        "integrationEvents": "Publikuj wybrane zdarzenia mostu i integracji, takie jak aktywność RF Bridge lub ESPHome, gdy są włączone.",
        "intro": "Dowiedz się, jak łączyć klientów MQTT z brokerem używanym przez Home Assistant, poznaj tematy RUBISE i twórz bezpieczne polecenia, zdarzenia czujników, powiązania i skany tagów.",
        "platform": "Przykładowy format",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Powłoka Linux / macOS",
          "raw": "Surowy ładunek lub temat"
        },
        "bridgeAvailable": "MQTT dostępne · aktywne subskrypcje: {{count}}",
        "bridgeAvailable_one": "MQTT dostępne · {{count}} aktywna subskrypcja",
        "bridgeAvailable_few": "MQTT dostępne · {{count}} aktywne subskrypcje",
        "bridgeAvailable_many": "MQTT dostępne · {{count}} aktywnych subskrypcji",
        "bridgeUnavailable": "MQTT jest niedostępne lub rozłączone",
        "copy": "Kopiuj",
        "copied": "Skopiowano",
        "copyLabel": "Kopiuj: {{label}}",
        "copySuccess": "Skopiowano przykład MQTT.",
        "copyFailed": "Przeglądarka nie mogła skopiować tego przykładu MQTT.",
        "broker": {
          "title": "Konfiguracja brokera i połączenia",
          "description": "Broker MQTT to serwer wiadomości współdzielony przez Home Assistant, RUBISE i klientów MQTT. RUBISE korzysta z integracji MQTT w Home Assistant; nie łączy się bezpośrednio z brokerem ani nie przechowuje jego poświadczeń.",
          "whereTitle": "Gdzie działa broker",
          "whereBody": "Użyj dodatku Mosquitto Broker w Home Assistant OS, innego zaufanego komputera w sieci lokalnej albo innego brokera już skonfigurowanego dla Home Assistant.",
          "addressTitle": "Którego adresu użyć",
          "addressBody": "127.0.0.1 oznacza komputer, na którym działa mosquitto_pub. Z innego komputera użyj nazwy hosta lub adresu IP komputera z brokerem w sieci LAN.",
          "integrationTitle": "Połączenie z Home Assistant",
          "integrationBody": "Skonfiguruj Ustawienia → Urządzenia i usługi → MQTT, podając host brokera, port, uwierzytelnianie i ustawienia TLS. Menedżer MQTT staje się dostępny po połączeniu Home Assistant.",
          "securityTitle": "Porty i bezpieczeństwo",
          "securityBody": "Port 1883 zwykle oznacza nieszyfrowane MQTT, a 8883 zwykle oznacza MQTT przez TLS, ale użyj wartości skonfigurowanych na Twoim brokerze. Trzymaj tematy poleceń w zaufanej sieci.",
          "stepInstall": "Zainstaluj lub wskaż broker MQTT i utwórz poświadczenia zgodnie z dokumentacją brokera.",
          "stepIntegration": "Połącz integrację MQTT w Home Assistant z tym brokerem i upewnij się, że jest dostępna.",
          "stepEnable": "Włącz most MQTT RUBISE, a następnie włącz tylko te funkcje przychodzące, których zamierzasz używać.",
          "stepSubscribe": "Zasubskrybuj temat statusu lub wyniku, zanim opublikujesz żądanie testowe.",
          "authNote": "Uwierzytelnieni klienci mogą wymagać -u <USERNAME> oraz bezpiecznej opcji hasła swojego klienta. Dodaj opcje TLS, takie jak --cafile, tylko gdy wymaga tego broker. RUBISE nigdy nie przechowuje tych argumentów klienta."
        },
        "topics": {
          "title": "Tematy i kierunek wiadomości",
          "description": "Temat to nazwany kanał używany przez wydawców i subskrybentów. Te wartości odpowiadają bieżącej konfiguracji RUBISE.",
          "purpose": "Przeznaczenie",
          "topic": "Bieżący temat",
          "direction": "Kierunek",
          "behavior": "Zachowanie",
          "availability": "Dostępność",
          "availabilityDescription": "Stan online/offline mostu (retained).",
          "state": "Prosty stan",
          "stateDescription": "Stan alarmu w formie czytelnej dla maszyn (retained).",
          "status": "Rozszerzony status",
          "statusDescription": "Status JSON (retained) dla dashboardów i paneli.",
          "events": "Strumień zdarzeń",
          "eventsDescription": "Zdarzenia alarmu, bezpieczeństwa, integracji i opcjonalnie czujników (bez retained).",
          "commands": "Polecenia",
          "commandsDescription": "Żądania odbierane i weryfikowane przez RUBISE (bez retained).",
          "commandResults": "Wyniki poleceń",
          "commandResultsDescription": "Wynik zaakceptowania lub odrzucenia powiązany przez request_id (bez retained).",
          "sensorEvents": "Ogólne zdarzenia czujników",
          "sensorEventsDescription": "Znormalizowany JSON czujnika odbierany przez RUBISE (bez retained).",
          "retainWarning": "Ustaw retain dla dostępności, stanu i statusu, gdy przydatna jest bieżąca migawka. Nigdy nie ustawiaj retain dla poleceń, ogólnych zdarzeń czujników ani skanów tagów."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Ogólne zdarzenia czujników",
          "description": "Użyj sensor_event, gdy wydawca może wysłać kompletny znormalizowany obiekt czujnika zawierający identyfikator, typ, zdarzenie i stan.",
          "enabled": "Przyjmowanie ogólnych zdarzeń czujników jest obecnie włączone.",
          "disabled": "Przyjmowanie ogólnych zdarzeń czujników jest obecnie wyłączone. Włącz je w sekcji Czujniki przed testowaniem.",
          "distinction": "Ogólne zdarzenia czujników już opisują znormalizowane zdarzenie RUBISE. Powiązania poszczególnych czujników natomiast przekształcają istniejący prosty ładunek stanu urządzenia do tej znormalizowanej postaci."
        },
        "bindings": {
          "title": "Powiązania MQTT poszczególnych czujników",
          "description": "Powiązania stanu MQTT konfiguruje się dla zarządzanych czujników na karcie Czujniki. Subskrybują istniejący temat urządzenia i przekształcają jego stan tekstowy lub JSON w zdarzenie czujnika RUBISE.",
          "openSensors": "Otwórz czujniki",
          "stepNew": "Dla nowego czujnika MQTT otwórz Czujniki → Czujniki MQTT → Dodaj czujnik MQTT.",
          "stepExisting": "Dla istniejącego zarządzanego czujnika edytuj go i dodaj powiązanie z tematem stanu MQTT.",
          "stepConfigure": "Ustaw dokładny temat, format ładunku, QoS, akceptowane wartości, ścieżki JSON i zasadę dla wiadomości retained.",
          "stepReload": "Zapisz czujnik i przeładuj most MQTT, gdy zmieniona subskrypcja nie jest jeszcze aktywna.",
          "choose": "Skonfigurowane powiązanie",
          "topic": "Dokładny temat",
          "format": "Format i QoS",
          "acceptedActive": "Wartości otwarcia / aktywności",
          "acceptedInactive": "Wartości zamknięcia / nieaktywności",
          "paths": "Ścieżki JSON: stan={{state}}, identyfikator czujnika={{id}}, wymagany identyfikator={{match}}. To proste ścieżki z kropkami, a nie pełny JSONPath.",
          "mapping": "Listy ładunków tekstowych są dokładne i uwzględniają wielkość liter. Czujniki styku mapują wartości otwarcia/zamknięcia na stany styku; czujniki ruchu i inne mapują skonfigurowane wartości aktywności/nieaktywności zgodnie z typem zarządzanego czujnika.",
          "observability": "Odrzucone ładunki powiązań nigdy nie wyzwalają alarmu. Bezpieczne powody są zapisywane w dzienniku, a MQTT_SENSOR_EVENT_REJECTED jest emitowane w strumieniu zdarzeń, gdy publikowanie zdarzeń jest dostępne; kody PIN i sekrety poświadczeń nie są uwzględniane.",
          "noBindings": "Nie skonfigurowano powiązań stanu MQTT. Użyj opcji Otwórz czujniki, aby utworzyć jedno, a następnie wróć tutaj po dopasowane przykłady.",
          "bridgeDisabled": "Most MQTT jest wyłączony.",
          "globalDisabled": "Globalne powiązania czujników MQTT są wyłączone.",
          "sensorDisabled": "Zarządzany czujnik jest wyłączony.",
          "bindingDisabled": "To powiązanie jest wyłączone.",
          "topicMissing": "To powiązanie nie ma tematu.",
          "wildcardTopic": "Tematy z symbolami wieloznacznymi nie są dozwolone dla powiązań czujników.",
          "reservedTopic": "Ten temat koliduje z zarezerwowanym tematem RUBISE.",
          "ready": "To powiązanie kwalifikuje się do subskrypcji.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Czytniki tagów MQTT",
          "description": "Czytnik tagów subskrybuje jeden dokładny temat i przekazuje poświadczenie do zunifikowanego systemu tożsamości. To nie to samo co temat poleceń alarmu.",
          "choose": "Skonfigurowany czytnik",
          "topic": "Dokładny temat skanów",
          "payload": "Format ładunku i ścieżka JSON",
          "mode": "Tryb czytnika",
          "policy": "Uwierzytelnianie i normalizacja",
          "noReaders": "Nie skonfigurowano czytników tagów MQTT. Dodaj jeden w sekcji Czytniki tagów, aby wygenerować dopasowany przykład.",
          "safety": "Nieznane poświadczenia domyślnie nic nie robią. Skany retained są odrzucane, powtórzone identyfikatory zdarzeń i przerwy zapobiegają duplikatom, a każda akcja alarmowa nadal korzysta ze zwykłego potoku autoryzacji."
        },
        "examples": {
          "subscribeStatus": "Subskrybuj rozszerzony status",
          "subscribeResults": "Subskrybuj wyniki poleceń",
          "publishCommand": "Opublikuj wybrane polecenie",
          "publishSensorEvent": "Opublikuj ogólne zdarzenie czujnika",
          "publishBindingActive": "Opublikuj stan powiązania otwarty lub aktywny",
          "publishBindingInactive": "Opublikuj stan powiązania zamknięty lub nieaktywny",
          "publishTagScan": "Opublikuj skan czytnika tagów"
        },
        "rejections": {
          "reason": "Powód",
          "meaning": "Znaczenie",
          "action": "Co sprawdzić",
          "effect": "Skutek dla alarmu",
          "invalidPayload": "Parsowanie JSON lub ładunku nie powiodło się.",
          "notMapped": "Zaobserwowany stan nie pasuje do żadnej ze skonfigurowanych list ładunków.",
          "idMismatch": "Wiadomość JSON we wspólnym temacie należy do innego identyfikatora czujnika.",
          "retained": "Broker oznaczył wiadomość jako retained, a zasada bezpieczeństwa ją odrzuciła.",
          "internal": "Znormalizowany potok czujników był niedostępny lub przetwarzanie się nie powiodło.",
          "noSubscription": "Brak subskrypcji",
          "noSubscriptionMeaning": "RUBISE nigdy nie otrzymał wiadomości, ponieważ most, globalne powiązanie, czujnik, powiązanie lub temat są nieaktywne.",
          "checkJson": "Zweryfikuj JSON i skonfigurowane ścieżki z kropkami.",
          "checkLists": "Dopasuj dokładnie pisownię i wielkość liter do akceptowanych wartości.",
          "checkId": "Sprawdź json_sensor_id_path i match_sensor_id.",
          "publishWithoutRetain": "Opublikuj bez flagi retain.",
          "checkLogs": "Przejrzyj bezpieczne dzienniki Home Assistant i dostępność mostu.",
          "reload": "Włącz wszystkie bramki, użyj dokładnego tematu spoza zarezerwowanych i przeładuj most.",
          "noTrigger": "Odrzucono; brak wyzwolenia alarmu.",
          "intentionalIgnore": "Zignorowano dla tego powiązania.",
          "notReceived": "Żadne zdarzenie nie dociera do potoku czujników."
        },
        "troubleshooting": {
          "title": "Rozwiązywanie problemów i bezpieczeństwo",
          "unavailable": "MQTT niedostępne oznacza, że Home Assistant nie jest połączony z brokerem albo integracja MQTT nie jest załadowana.",
          "noResult": "Jeśli polecenia nie dają wyniku, najpierw zasubskrybuj, sprawdź dokładne bieżące tematy, włącz wyniki poleceń i upewnij się, że źródło jest dozwolone.",
          "invalidPayload": "W środowisku produkcyjnym używaj prawdziwego JSON. Użytkownicy PowerShell powinni preferować ConvertTo-Json, aby uniknąć usuwania cudzysłowów.",
          "retained": "Usuń z brokera wiadomości poleceń, czujników lub skanów z flagą retained, zanim ponownie połączysz klientów.",
          "reload": "Przeładuj most MQTT po zmianie tematów, powiązań, czytników lub ustawień wykrywania, gdy subskrypcje się nie aktualizują.",
          "privacy": "RUBISE nie umieszcza wartości kodów PIN, surowych poświadczeń ani haseł brokera w publikowanych wynikach ani w zwykłej diagnostyce."
        }
      },
      "errors": {
        "actionFailed": "Akcja MQTT nie powiodła się."
      },
      "modern": {
        "attention": "Wymaga uwagi",
        "bridgeHealth": "Kondycja mostu",
        "editReader": "Edytuj czytnik",
        "section": "Sekcja Menedżera MQTT",
        "subscriptions": "Subskrypcje",
        "inbound": "Funkcje przychodzące",
        "security": "Poziom bezpieczeństwa",
        "outbound": "Publikowanie wychodzące",
        "summary": "Podsumowanie operacyjne MQTT",
        "collapseReader": "Zwiń ustawienia czytnika",
        "outboundHelp": "Kanały stanu i zdarzeń publikowane przez RUBISE.",
        "noAttention": "Żadne ostrzeżenia konfiguracji MQTT nie wymagają uwagi.",
        "attentionHelp": "Ustawienia lub warunki działania warte sprawdzenia.",
        "securityHelp": "Zabezpieczenia o dużym wpływie i opcjonalne zachowanie wykrywania.",
        "schemaHelp": "Bieżący schemat MQTT RUBISE i skonfigurowany rejestr tematów.",
        "bridgeHealthHelp": "Dostępność MQTT w Home Assistant i bieżące podsumowanie połączenia RUBISE.",
        "advancedDescription": "Sprawdź aktywny schemat, rejestr tematów i bezpieczne przykłady ładunków.",
        "tagReadersDescription": "Zarządzaj zaufanymi czytnikami poświadczeń MQTT bez ujawniania wartości poświadczeń.",
        "sensorsDescription": "Odbieraj znormalizowane zdarzenia czujników i zarządzaj powiązaniami stanu MQTT poszczególnych czujników.",
        "inboundHelp": "Polecenia, zdarzenia czujników, powiązania i czytniki poświadczeń przyjmowane przez RUBISE.",
        "discoveryDescription": "Publikuj opcjonalne encje wykrywania MQTT Home Assistant i wybierz kwalifikujące się źródła zarządzanych czujników.",
        "publishingDescription": "Wybierz, które strumienie stanu i zdarzeń RUBISE są publikowane i jak obsługiwany jest stan retained.",
        "overviewDescription": "Zobacz od razu kondycję mostu, publikowanie wychodzące, sterowanie przychodzące i ustawienia bezpieczeństwa.",
        "commandsDescription": "Steruj alarmem przez zaufany temat poleceń MQTT, korzystając z istniejącego potoku autoryzacji."
      },
      "sensorsTab": {
        "add": "Dodaj czujnik MQTT",
        "turnOn": "Włącz",
        "listTitle": "Czujniki MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Brak komunikacji",
        "tamper": "Sabotaż",
        "healthSensors": "Czujniki MQTT",
        "listen": "Nasłuchuj",
        "lowBatteryCount": "Niski poziom baterii",
        "healthTitle": "Kondycja czujników",
        "state": "Stan: {{value}}",
        "edit": "Edytuj w sekcji Czujniki",
        "battery": "Bateria {{value}}%",
        "batteryLow": "Niski poziom baterii {{value}}%",
        "open": "Otwórz czujniki MQTT",
        "lastMessage": "Ostatnia wiadomość: {{value}}",
        "importZigbee2mqtt": "Importuj z Zigbee2MQTT",
        "genericTitle": "Zaawansowane: wspólny temat zdarzeń czujników",
        "empty": "Brak jeszcze czujników MQTT. Użyj opcji Dodaj czujnik MQTT.",
        "healthHelp": "Stan online, bateria i brak komunikacji czujników MQTT.",
        "inputOff": "Wejście czujników MQTT jest wyłączone, więc czujniki MQTT są ignorowane.",
        "summary": "Czujniki: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Wymagają uwagi: {{attention}}",
        "description": "Czujniki raportujące przez MQTT wraz z ich kondycją. Dodawaj czujniki tutaj lub w sekcji Czujniki."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Uzbrój (poza domem)",
          "arm_home": "Uzbrój (w domu)",
          "arm_night": "Uzbrój (noc)",
          "arm_vacation": "Uzbrój (urlop)",
          "arm_custom_bypass": "Uzbrój (pominięcie)",
          "disarm": "Rozbrój"
        },
        "compatible": "Zgodny",
        "title": "Format poleceń",
        "strict": "Ścisły (RUBISE)",
        "shellExample": "Test z wiersza poleceń",
        "haExample": "Centralka alarmowa MQTT w Home Assistant",
        "stateNames": "Nazwy stanów w temacie stanu",
        "help": "Wybierz, co przyjmuje temat poleceń.",
        "payloadNames": "Nazwy poleceń (pozostaw puste dla nazw standardowych)",
        "disarmNeedsCode": "W trybie zgodnym rozbrojenie zawsze wymaga kodu.",
        "stateNamesHelp": "Pozostaw puste, aby publikować nazwy stanów Home Assistant (armed_away, disarmed…). Ustaw nazwę tylko wtedy, gdy Twoja klawiatura oczekuje innej.",
        "strictHelp": "Każde uzbrojenie lub rozbrojenie musi zawierać identyfikator żądania i czas wygaśnięcia. Powtórzone lub spóźnione wiadomości są odrzucane. Użyj tego dla własnych automatyzacji i urządzeń RUBISE.",
        "compatibleHelp": "Przyjmuje to, co wysyłają standardowe klawiatury alarmowe MQTT: zwykłe ARM_AWAY lub DISARM albo JSON z poleceniem i kodem. Użyj tego dla centralki alarmowej MQTT w Home Assistant, klawiatur w stylu Alarmo i tabletów ściennych.",
        "compatibleRisk": "Każdy, kto może publikować w tym temacie, może próbować wydawać polecenia. W tym trybie rozbrojenie zawsze wymaga kodu, a błędne kody wliczają się do blokady kodu PIN. Zabezpiecz broker nazwą użytkownika i hasłem."
      },
      "getStarted": {
        "fix": {
          "zones": "Otwórz strefy",
          "haMqtt": "Skonfiguruj MQTT",
          "broker": "Otwórz ustawienia MQTT"
        },
        "status": {
          "broker": "Broker rozłączony",
          "haMqtt": "Integracja MQTT w Home Assistant nie jest skonfigurowana"
        },
        "steps": {
          "input": "Wejście czujników MQTT włączone",
          "haMqtt": "Integracja MQTT w Home Assistant",
          "sensors": "Dodane czujniki MQTT: {{count}}",
          "sensors_one": "Dodane czujniki MQTT: {{count}}",
          "sensors_few": "Dodane czujniki MQTT: {{count}}",
          "sensors_many": "Dodane czujniki MQTT: {{count}}",
          "broker": "Połączono z brokerem MQTT",
          "zones": "Czujniki w strefie: {{count}} z {{total}}",
          "zones_one": "Czujniki w strefie: {{count}} z {{total}}",
          "zones_few": "Czujniki w strefie: {{count}} z {{total}}",
          "zones_many": "Czujniki w strefie: {{count}} z {{total}}"
        },
        "title": "Zacznij od czujników MQTT",
        "help": {
          "input": "Włącza most MQTT i powiązania poszczególnych czujników.",
          "sensors": "Kreator konfiguracji nasłuchuje, gdy wyzwalasz każdy czujnik.",
          "haMqtt": "Dodaj integrację MQTT w Ustawienia → Urządzenia i usługi.",
          "broker": "Sprawdź, czy broker działa i czy integracja MQTT może się zalogować.",
          "zones": "Czujnik bez strefy działa w każdym trybie uzbrojenia."
        },
        "description": "Kilka kroków od braku MQTT do czujników chroniących Twój dom."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge wewnętrzny",
      "externalRfBridge": "RF Bridge zewnętrzny",
      "mqtt": "MQTT",
      "haEntity": "Encja HA",
      "custom": "Niestandardowe",
      "unknown": "Nieznane",
      "unmanaged": "Niezarządzane",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Rozbrojony",
        "arming": "Uzbrajanie",
        "arming_home": "Uzbrajanie (w domu)",
        "arming_away": "Uzbrajanie (poza domem)",
        "armed_home": "Uzbrojony (w domu)",
        "armed_away": "Uzbrojony (poza domem)",
        "armed_night": "Uzbrojony (noc)",
        "armed_vacation": "Uzbrojony (urlop)",
        "armed_custom_bypass": "Uzbrojony (niestandardowe pominięcie)",
        "pending": "Opóźnienie wejścia",
        "triggered": "Wyzwolony",
        "unavailable": "Niedostępny",
        "unknown": "Nieznany",
        "lockedOut": "Zablokowano"
      },
      "actions": {
        "armHome": "Uzbrój (w domu)",
        "armAway": "Uzbrój (poza domem)",
        "armNight": "Uzbrój (noc)",
        "armVacation": "Uzbrój (urlop)",
        "armCustomBypass": "Uzbrój (pominięcie)",
        "disarm": "Rozbrój",
        "clear": "Wyczyść",
        "enter": "Enter",
        "backspace": "Usuń znak",
        "history": "Historia",
        "guidedTest": "Uruchom prowadzony test alarmu"
      },
      "timers": {
        "exit_delay": "Opóźnienie wyjścia",
        "entry_delay": "Opóźnienie wejścia",
        "trigger_timeout": "Czas trwania alarmu",
        "lockout": "Blokada kodu PIN"
      },
      "messages": {
        "ready": "Gotowy",
        "readyToArm": "Gotowy do uzbrojenia",
        "sensorsActive": "Aktywnych czujników: {{count}}",
        "sensorsActive_one": "Aktywny czujnik: {{count}}",
        "sensorsActive_few": "Aktywne czujniki: {{count}}",
        "sensorsActive_many": "Aktywnych czujników: {{count}}",
        "noModesEnabled": "Brak włączonych trybów uzbrojenia. Skonfiguruj tryby w RUBISE Home Alarm.",
        "enterPin": "Wpisz kod PIN",
        "pinRequired": "Wymagany kod PIN",
        "wrongPin": "Błędny kod PIN",
        "pinLocked": "Kod PIN zablokowany",
        "commandAccepted": "Polecenie przyjęte",
        "commandUnavailable": "Polecenie niedostępne",
        "commandNotAllowed": "Polecenie niedozwolone",
        "missingCode": "Wymagany kod PIN",
        "invalidPayload": "Nieprawidłowa treść polecenia",
        "triggeredBy": "Wyzwolił: {{sensor}}",
        "recentActivity": "Ostatnia aktywność",
        "activeSensors": "Aktywne czujniki",
        "lastAction": "Ostatnia akcja",
        "sourceHealth": "Stan źródeł",
        "configError": "Skonfiguruj dla tej karty encję alarm_control_panel.",
        "eventsUnavailable": "Aktualizacje na żywo niedostępne; może być potrzebne okresowe odpytywanie.",
        "safetyGestureEnabled": "Gest bezpieczeństwa włączony"
      },
      "editor": {
        "layout": "Układ",
        "autoProfile": "Profil automatyczny",
        "updateMode": "Tryb aktualizacji",
        "pinEntryMode": "Tryb wprowadzania kodu PIN",
        "showRecentSensors": "Pokaż ostatnie czujniki",
        "showActiveSensors": "Pokaż aktywne czujniki",
        "showZones": "Pokaż strefy",
        "showSourceHealth": "Pokaż stan źródeł",
        "sosEnabled": "Gest bezpieczeństwa",
        "sosGesture": "Gest",
        "sosHoldSeconds": "Sekundy przytrzymania",
        "activityTimeFormat": {
          "label": "Czas aktywności",
          "elapsed": "Ile czasu temu",
          "clock": "Godzina zegarowa",
          "both": "Oba"
        },
        "moreViewMode": {
          "label": "Widok dodatkowych szczegółów",
          "takeover": "Ekran karty",
          "dialog": "Okno podręczne"
        },
        "iconUrl": {
          "label": "Własny adres URL ikony",
          "description": "Opcjonalny adres URL obrazu. Jeśli jest niedostępny, używane jest godło RUBISE."
        },
        "hiddenAction": {
          "title": "Ukryta akcja",
          "enabled": "Włącz ukrytą akcję",
          "description": "Opcjonalny ukryty gest do akcji alarmowych/SOS bez wyświetlania widocznego przycisku SOS.",
          "gesture": "Gest",
          "gestures": {
            "disabled": "Wyłączony",
            "cornerTopLeft": "Przytrzymaj lewy górny róg",
            "cornerTopRight": "Przytrzymaj prawy górny róg",
            "cornerBottomLeft": "Przytrzymaj lewy dolny róg",
            "cornerBottomRight": "Przytrzymaj prawy dolny róg",
            "holdDisarm": "Przytrzymaj Rozbrój",
            "holdPinButton": "Przytrzymaj przycisk klawiatury"
          },
          "holdSeconds": "Czas przytrzymania",
          "pinButton": "Przycisk klawiatury",
          "confirm": "Wymagaj potwierdzenia",
          "disarmWarning": "Jeśli Rozbrój otwiera potwierdzenie kodem PIN, skonfiguruj jako zapasowy gest przycisku klawiatury."
        },
        "language": {
          "label": "Język",
          "auto": "Auto",
          "description": "Auto używa języka panelu RUBISE, jeśli jest dostępny, następnie języka Home Assistant, a w ostateczności angielskiego."
        }
      },
      "pin": {
        "code": "Kod",
        "enterCode": "Wpisz kod",
        "enterCodeForAction": "Wpisz kod, aby wykonać: {{action}}"
      },
      "status": {
        "ready": "Gotowy",
        "readyToArm": "Gotowy do uzbrojenia",
        "protected": "Chroniony",
        "stateUnavailable": "Stan niedostępny",
        "alarmTriggered": "Alarm wyzwolony",
        "triggeredBy": "Wyzwolił: {{sensor}}",
        "entryDelay": "Opóźnienie wejścia · {{time}}",
        "exitDelay": "Opóźnienie wyjścia · {{time}}",
        "lockedOutRemaining": "Zablokowano · {{time}}",
        "activeSensors": "{{count}} aktywnego czujnika",
        "activeSensors_one": "{{count}} aktywny czujnik",
        "activeSensors_few": "{{count}} aktywne czujniki",
        "activeSensors_many": "{{count}} aktywnych czujników",
        "lastSensor": "Ostatni czujnik: {{sensor}}",
        "lastActivity": "Ostatnia aktywność: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktywne czujniki",
        "recentActivity": "Ostatnia aktywność"
      },
      "sensors": {
        "more": "+ {{count}} więcej",
        "more_one": "+ {{count}} więcej",
        "more_few": "+ {{count}} więcej",
        "more_many": "+ {{count}} więcej",
        "noneActive": "Brak aktywnych czujników",
        "noRecentActivity": "Brak ostatniej aktywności"
      },
      "more": {
        "showAll": "Pokaż wszystkie",
        "back": "Wstecz",
        "close": "Zamknij",
        "recentActivityTitle": "Ostatnia aktywność",
        "activeSensorsTitle": "Aktywne czujniki",
        "count": "{{count}} pozycji",
        "count_one": "{{count}} pozycja",
        "count_few": "{{count}} pozycje",
        "count_many": "{{count}} pozycji"
      },
      "hiddenAction": {
        "ready": "Akcja gotowa",
        "confirm": "Potwierdź",
        "cancel": "Anuluj",
        "sent": "Akcja wysłana",
        "failed": "Akcja nie powiodła się",
        "prompt": "Potwierdź tę akcję lub anuluj."
      },
      "sensorStates": {
        "open": "Otwarty",
        "closed": "Zamknięty",
        "detected": "Wykryto",
        "clear": "Spoczynek",
        "active": "Aktywny",
        "inactive": "Nieaktywny",
        "wet": "Mokro",
        "dry": "Sucho",
        "on": "Wł.",
        "off": "Wył.",
        "cleared": "Wrócił do spoczynku",
        "alarm": "Alarm",
        "triggered": "Wyzwolony",
        "motion": "Ruch",
        "no_motion": "Brak ruchu",
        "normal": "Normalny",
        "idle": "Bezczynny",
        "activity": "Aktywność"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Własny czujnik"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Przyjęto",
        "armingHome": "Uzbrajanie (w domu)",
        "armingAway": "Uzbrajanie (poza domem)",
        "armingNight": "Uzbrajanie (noc)",
        "armingVacation": "Uzbrajanie (urlop)",
        "armingCustom": "Uzbrajanie (pominięcie)",
        "disarmed": "Rozbrojono",
        "sending": "Wysyłanie...",
        "confirming": "Potwierdzanie...",
        "triggering": "Wyzwalanie...",
        "codeRequired": "Wymagany kod",
        "invalidCode": "Nieprawidłowy kod",
        "lockedOut": "Zablokowano - {{time}}",
        "commandNotAllowed": "Polecenie niedozwolone",
        "cannotArmOpenSensors": "Nie można uzbroić - czujniki otwarte",
        "alarmUnavailable": "Alarm niedostępny",
        "commandRejected": "Polecenie odrzucone",
        "sosAcknowledged": "SOS potwierdzony",
        "sosCleared": "SOS zamknięty"
      },
      "settings": {
        "title": "Karta Przeglądu",
        "description": "Skonfiguruj kompaktową kartę alarmu wyświetlaną na karcie Przegląd.",
        "theme": {
          "label": "Motyw karty",
          "description": "Wybierz styl kolorystyczny karty alarmu w Przeglądzie.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Niebieski",
            "noir": "Noir",
            "red": "Czerwony",
            "gold": "Złoty",
            "green": "Zielony",
            "pink": "Różowy",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Dopasuj elementy sterujące karty do motywu",
          "description": "Zastosuj wybrany kolor motywu do przycisków akcji, akcentów klawiatury, paneli aktywności, obramowań i poświaty. Krytyczne stany alarmu nadal używają kolorów ostrzegawczych."
        },
        "themeGlow": {
          "label": "Poświata motywu",
          "description": "Dodaje do karty delikatną poświatę i odcień koloru motywu. Wyłącz, aby uzyskać zwykłą kartę.",
          "options": {
            "off": "Wyłączona",
            "soft": "Delikatna",
            "full": "Pełna"
          }
        },
        "showHeaderIcon": {
          "label": "Pokaż ikonę w nagłówku",
          "description": "Pokaż godło RUBISE lub własny obraz obok tytułu karty."
        },
        "activeSensorLimit": {
          "label": "Liczba wyświetlanych aktywnych czujników",
          "description": "Ustaw 0, aby ukryć aktywne czujniki. Użyj wyższych wartości dla układów monitora lub panelu ściennego."
        },
        "recentActivityLimit": {
          "label": "Liczba wyświetlanych ostatnich aktywności",
          "description": "Ustaw 0, aby ukryć ostatnią aktywność."
        },
        "keypadMode": {
          "label": "Zachowanie klawiatury",
          "description": "Opcja „Zawsze pokazuj” przydaje się w panelach ściennych.",
          "options": {
            "auto": "Pokaż w razie potrzeby",
            "always": "Zawsze pokazuj klawiaturę",
            "hidden": "Ukryj klawiaturę"
          }
        },
        "pinPromptArm": {
          "label": "Monit o kod PIN przy uzbrajaniu",
          "description": "Określa, kiedy karta prosi o kod PIN przed uzbrojeniem. Kontrole kodu PIN po stronie zaplecza nadal obowiązują."
        },
        "pinPromptDisarm": {
          "label": "Monit o kod PIN przy rozbrajaniu",
          "description": "Określa, kiedy karta prosi o kod PIN przed rozbrojeniem. Kontrole kodu PIN po stronie zaplecza nadal obowiązują."
        },
        "pinPrompt": {
          "options": {
            "system": "Użyj ustawień alarmu",
            "always": "Zawsze pytaj najpierw",
            "onReject": "Pytaj tylko, gdy wymagane"
          }
        },
        "fastFeedback": {
          "label": "Szybka informacja wizualna",
          "description": "Aktualizuj kartę natychmiast, czekając na potwierdzenie stanu alarmu przez Home Assistant."
        },
        "showSensorSource": {
          "label": "Pokaż źródło czujnika"
        },
        "showSensorDuration": {
          "label": "Pokaż czas trwania czujnika"
        },
        "layout": {
          "label": "Układ karty",
          "description": "Wybierz, ile informacji pokazuje karta alarmu w Przeglądzie.",
          "options": {
            "auto": "Auto",
            "compact": "Kompaktowy",
            "standard": "Standardowy",
            "monitor": "Monitor",
            "wallPanel": "Panel ścienny"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Ekran potwierdzenia kodem PIN",
          "description": "Pokaż skupiony ekran potwierdzenia kodem PIN przed wysłaniem chronionych poleceń alarmu."
        },
        "pinTakeoverTimeout": {
          "label": "Limit czasu potwierdzenia kodem PIN",
          "description": "Jak długo ekran potwierdzenia pozostaje otwarty, zanim zostanie automatycznie anulowany."
        },
        "keypadButtonSize": {
          "label": "Rozmiar przycisków klawiatury",
          "description": "Wybierz rozmiar przycisków klawiatury używany na karcie alarmu w Przeglądzie."
        },
        "keypadDensity": {
          "label": "Odstępy klawiatury",
          "description": "Wybierz, jak gęsto rozmieszczone są przyciski klawiatury."
        },
        "unavailableGrace": {
          "label": "Okres tolerancji niedostępności",
          "description": "Utrzymuj widoczny ostatni znany stan karty przez tyle sekund, gdy Home Assistant łączy się ponownie. Ustaw 0, aby pokazywać niedostępność od razu."
        },
        "sos": {
          "title": "Wyświetlanie SOS / Przymusu",
          "description": "Określ, jak Inteligentna karta alarmu pokazuje aktywne incydenty alarmowe. Cichy przymus pozostaje ukryty, dopóki nie zostanie jawnie włączony.",
          "showSosIncidents": {
            "label": "Pokaż incydenty SOS",
            "description": "Pokazuj na karcie widoczne incydenty SOS lub głośnej paniki."
          },
          "showDuressIncidents": {
            "label": "Pokaż incydenty przymusu",
            "description": "Pokazuj na tej karcie incydenty cichego przymusu. Zostaw wyłączone dla wspólnych lub publicznych dashboardów."
          },
          "showButton": {
            "label": "Pokaż widoczny przycisk SOS",
            "description": "Dodaje przycisk SOS wymagający przytrzymania do potwierdzenia. Domyślnie jest wyłączony, aby uniknąć przypadkowych akcji paniki."
          },
          "holdSeconds": {
            "label": "Czas przytrzymania przycisku SOS",
            "description": "Jak długo trzeba przytrzymać widoczny przycisk SOS, zanim pojawi się potwierdzenie."
          },
          "showAcknowledge": {
            "label": "Pokaż akcję potwierdzenia",
            "description": "Pozwól karcie potwierdzać aktywne incydenty, gdy zasady zaplecza na to pozwalają."
          },
          "showClear": {
            "label": "Pokaż akcję zamknięcia",
            "description": "Pozwól karcie zamykać aktywne incydenty, gdy zasady zaplecza na to pozwalają."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Ekran potwierdzenia kodem PIN",
        "pinTakeoverTimeout": "Limit czasu potwierdzenia kodem PIN",
        "keypadButtonSize": "Rozmiar przycisków klawiatury",
        "keypadDensity": "Odstępy klawiatury",
        "advancedKeypad": "Opcje klawiatury",
        "keypadMode": "Zachowanie klawiatury",
        "activeSensorLimit": "Liczba wyświetlanych aktywnych czujników",
        "recentActivityLimit": "Liczba wyświetlanych ostatnich aktywności"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Mały",
          "medium": "Średni",
          "large": "Duży",
          "xl": "Bardzo duży",
          "custom": "Własny"
        },
        "density": {
          "compact": "Zwarty",
          "balanced": "Zrównoważony",
          "comfortable": "Wygodny"
        }
      },
      "takeover": {
        "title": "Potwierdź polecenie",
        "prompt": "Wpisz prawidłowy kod PIN, aby potwierdzić: {{action}}.",
        "cancel": "Anuluj",
        "ok": "OK",
        "timeout": "Anulowanie za {{seconds}} s",
        "accepted": "Polecenie przyjęte",
        "cancelled": "Wprowadzanie kodu PIN anulowane",
        "expired": "Upłynął czas wprowadzania kodu PIN",
        "invalidPin": "Nieprawidłowy kod PIN",
        "lockedOut": "Zablokowano",
        "commandRejected": "Polecenie odrzucone"
      },
      "layouts": {
        "monitorLabel": "Monitor czujników",
        "recentCount": "{{count}} ostatniego",
        "recentCount_one": "{{count}} ostatni",
        "recentCount_few": "{{count}} ostatnie",
        "recentCount_many": "{{count}} ostatnich"
      },
      "pin": {
        "sosControlGeneric": "Akcja dostępna - wpisz kod PIN sterowania",
        "sosControlAcknowledge": "SOS aktywny - wpisz kod PIN sterowania SOS, aby potwierdzić",
        "sosControlClear": "SOS aktywny - wpisz kod PIN sterowania SOS, aby zamknąć",
        "sosControlAcknowledgeThenClear": "SOS aktywny - wpisz kod PIN sterowania SOS, aby potwierdzić. Wpisz ponownie, aby zamknąć."
      },
      "unavailable": {
        "stateUnavailable": "Stan niedostępny",
        "reconnecting": "Ponowne łączenie...",
        "lastKnown": "Ostatni znany",
        "reconnectingLastKnown": "Ponowne łączenie... wyświetlany jest ostatni znany stan.",
        "commandNotSent": "Nie udało się wysłać polecenia. Home Assistant ponownie się łączy."
      },
      "sos": {
        "title": "Aktywny incydent SOS",
        "duressTitle": "Aktywny incydent alarmowy",
        "active": "Aktywny",
        "acknowledged": "Potwierdzony",
        "activeFor": "aktywny od {{time}}",
        "source": "Źródło: {{source}}",
        "acknowledge": "Potwierdź",
        "acknowledgeWithPin": "Potwierdź kodem PIN",
        "clear": "Zamknij",
        "clearWithPin": "Zamknij kodem PIN",
        "acknowledgeCommand": "Potwierdź incydent SOS",
        "clearCommand": "Zamknij incydent SOS",
        "noActiveIncident": "Brak aktywnego incydentu SOS",
        "button": "SOS",
        "buttonAria": "Przytrzymaj, aby uruchomić alarm SOS",
        "buttonHold": "Przytrzymaj {{seconds}} s",
        "behaviors": {
          "silent_duress": "Cichy przymus",
          "silent_disarm": "Cichy przymus",
          "loud_panic": "Głośna panika",
          "incident_only": "Tylko incydent",
          "trigger_alarm": "Wyzwól alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Nadal otwarte",
        "consequenceBypass": "Jeśli nadal będą otwarte w chwili uzbrojenia alarmu, zostaną pominięte do zamknięcia.",
        "consequenceViolation": "Jeśli nadal będą otwarte w chwili uzbrojenia alarmu, wyzwolą alarm.",
        "armAnyway": "Uzbrój mimo to",
        "cancel": "Anuluj",
        "cancelled": "Uzbrajanie anulowane.",
        "armingWithOpen": "Uzbrajanie. Nadal otwarte: {{sensors}}",
        "bypassed": "Pominięte do zamknięcia: {{sensors}}",
        "verificationFailed": "Nie udało się sprawdzić drzwi i okien.",
        "unavailableSensor": "{{name}} (niedostępny)"
      }
    },
    "alarmCard": {
      "title": "Karta alarmu",
      "description": "Zarejestruj zasób karty RUBISE, skopiuj szablony dashboardu i zarządzaj domyślnymi ustawieniami zapasowymi dla kart o minimalnej konfiguracji.",
      "sections": {
        "appearance": {
          "title": "Wygląd karty (ustawienia zapasowe)",
          "description": "Określ, jak własna karta alarmu RUBISE wygląda w dashboardach."
        },
        "content": {
          "title": "Zawartość dashboardu (ustawienia zapasowe)",
          "description": "Wybierz, ile informacji o czujnikach pojawia się na karcie."
        },
        "keypad": {
          "title": "Klawiatura i kod PIN (ustawienia zapasowe)",
          "description": "Skonfiguruj, jak karta prosi o kod PIN i jak go wyświetla."
        },
        "setup": {
          "title": "Konfiguracja inteligentnej karty",
          "description": "Zarejestruj zasób własnej karty i zapoznaj się ze wskazówkami do konfiguracji ręcznej."
        },
        "manual": {
          "title": "Konfiguracja ręczna",
          "description": "Skopiuj adres URL zasobu lub YAML karty, jeśli wolisz skonfigurować kartę samodzielnie."
        }
      },
      "setupGuidance": {
        "title": "Wskazówki konfiguracji",
        "description": "Zarejestruj zasób, uruchom ponownie lub załaduj ponownie Home Assistant, a następnie dodaj i skonfiguruj każdą kartę RUBISE w edytorze kart dashboardu.",
        "perCard": "Każda karta dashboardu może mieć własny układ, rozmiar, motyw, zachowanie klawiatury i sposób wyświetlania czujników.",
        "globalFallback": "Ustawienia globalne to tylko wartości zapasowe. Ustawienia poszczególnych kart mają pierwszeństwo."
      },
      "templates": {
        "title": "Szablony kart",
        "description": "Skopiuj początkową konfigurację YAML dla różnych typów dashboardów.",
        "standard": "Standardowa karta dashboardu",
        "mobile": "Kompaktowa karta mobilna",
        "wall": "Karta na tablet / panel ścienny",
        "monitor": "Karta monitora czujników",
        "compatibility": "Karta zgodności",
        "copy": "Kopiuj YAML",
        "copied": "Skopiowano"
      },
      "everyday": {
        "description": "Wartości domyślne dla każdej karty RUBISE. Karta może je nadpisać w edytorze dashboardu."
      },
      "globalFallback": {
        "title": "Globalne ustawienia zapasowe",
        "description": "Używane tylko wtedy, gdy pojedyncza karta RUBISE nie ma własnych ustawień. Skonfiguruj każdą kartę w edytorze dashboardu, aby uzyskać układy dla poszczególnych urządzeń.",
        "advanced": "Zaawansowane ustawienia zapasowe"
      },
      "smartSetup": {
        "title": "Inteligentna karta RUBISE Home Alarm",
        "description": "Zarejestruj zasób własnej karty RUBISE, a następnie uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę do dashboardu.",
        "resource": {
          "title": "Zasób karty",
          "register": "Zarejestruj zasób Inteligentnej karty",
          "check": "Sprawdź zasób",
          "installed": "Zainstalowano",
          "missing": "Brak",
          "reloadRequired": "Zarejestrowano",
          "manualRequired": "Wymagana konfiguracja ręczna",
          "unknown": "Nieznane",
          "registered": "Zarejestrowano",
          "refreshNotice": "Zasób zarejestrowany. Uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę RUBISE w edytorze dashboardu.",
          "reloadNotice": "Uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę RUBISE w edytorze dashboardu.",
          "refreshHelp": "Jeśli karta nie pojawia się w wyborze kart, uruchom ponownie lub załaduj ponownie Home Assistant, a następnie otwórz edytor dashboardu jeszcze raz.",
          "refreshButton": "Załaduj ponownie Home Assistant",
          "refreshConfirm": "Załadować teraz ponownie Home Assistant? Niezapisane zmiany w dashboardzie mogą zostać utracone."
        },
        "suggestions": {
          "title": "Sugestie konfiguracji",
          "expert": {
            "title": "Ekspert",
            "description": "Zarejestruj zasób karty, a następnie dodaj kartę ręcznie do dowolnego dashboardu."
          },
          "recommended": {
            "title": "Zalecane",
            "description": "Używaj inteligentnej karty RUBISE jako głównej karty alarmu. Po zarejestrowaniu zasobu dodaj ją ręcznie do widoku Przegląd. Jeśli chcesz mieć tylko jedną widoczną kartę, możesz samodzielnie usunąć lub ukryć domyślną kartę alarmu Home Assistant."
          },
          "compatibility": {
            "title": "Zgodność",
            "description": "Używaj obu kart. Zostaw widoczną domyślną kartę alarmu Home Assistant i dodaj obok niej inteligentną kartę RUBISE."
          }
        },
        "manual": {
          "title": "Ręczna konfiguracja karty",
          "subtitle": "Adres URL zasobu i przykładowy YAML do konfiguracji zaawansowanej/ręcznej.",
          "resourceUrl": "Adres URL zasobu",
          "resourceType": "Typ zasobu",
          "module": "Moduł JavaScript",
          "cardYaml": "YAML karty",
          "copyResource": "Kopiuj adres URL zasobu",
          "copyYaml": "Kopiuj YAML karty",
          "copied": "Skopiowano"
        }
      },
      "header": {
        "title": "Karta alarmu",
        "description": "Zarejestruj zasób karty RUBISE, uruchom ponownie lub załaduj ponownie Home Assistant, a następnie dodaj i skonfiguruj każdą kartę RUBISE w edytorze kart dashboardu.",
        "guidance": "Każda karta dashboardu może mieć własny układ, rozmiar, motyw, zachowanie klawiatury i sposób wyświetlania czujników. Ustawienia poszczególnych kart mają pierwszeństwo."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Ostrzeżenie",
      "critical": "Krytyczne",
      "emergency": "Alarmowe"
    },
    "sos": {
      "title": "SOS / Przymus",
      "description": "Skonfiguruj cichy przymus, akcje paniki, źródła tylko na wypadek zagrożenia, powiadomienia o incydentach i zewnętrzne zdarzenia automatyzacji SOS.",
      "status": {
        "disabled": "Wyłączone",
        "ready": "Gotowe",
        "active": "Aktywny incydent",
        "acknowledged": "Potwierdzony"
      },
      "profiles": {
        "duress": "Przymus",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Cichy przymus",
        "loudPanic": "Głośna panika",
        "incidentOnly": "Tylko incydent",
        "triggerAlarm": "Wyzwól alarm",
        "silentDuressDescription": "Zwykłe elementy alarmu pozostają spokojne, a w tle powstaje ukryty incydent alarmowy i powiadamiane są zaufane miejsca docelowe.",
        "loudPanicDescription": "Tworzy widoczny incydent alarmowy i wysyła powiadomienia alarmowe. Można go połączyć z syrenami lub akcjami alarmowymi.",
        "incidentOnlyDescription": "Tworzy incydent SOS/Przymus i powiadamia o nim, bez zmiany stanu alarmu.",
        "triggerAlarmDescription": "Tworzy incydent SOS/Przymus i wyzwala alarm zwykłym torem obsługi alarmu.",
        "silent_duress": {
          "label": "Cichy przymus",
          "description": "Zwykłe elementy alarmu pozostają spokojne, a w tle powstaje ukryty incydent alarmowy i powiadamiane są zaufane miejsca docelowe."
        },
        "loud_panic": {
          "label": "Głośna panika",
          "description": "Tworzy widoczny incydent alarmowy i wysyła powiadomienia alarmowe. Można go połączyć z syrenami lub akcjami alarmowymi."
        },
        "incident_only": {
          "label": "Tylko incydent",
          "description": "Tworzy incydent SOS/Przymus i powiadamia o nim, bez zmiany stanu alarmu."
        },
        "trigger_alarm": {
          "label": "Wyzwól alarm",
          "description": "Tworzy incydent SOS/Przymus i wyzwala alarm zwykłym torem obsługi alarmu."
        }
      },
      "behavior": {
        "title": "Zachowanie",
        "guideTitle": "Przewodnik po zachowaniach"
      },
      "fields": {
        "clearAtPanelHelp": "Kod PIN przymusu lub SOS rozpoczyna incydent, a zwykły kod PIN wpisany na fizycznej centralce go kończy, niezależnie od tego ustawienia.",
        "enabled": "Włącz SOS / Przymus",
        "enabledHelp": "Pozwala, aby awaryjne kody PIN, skonfigurowane źródła, gesty kartą i sprzętowe centralki tworzyły incydenty SOS / Przymus.",
        "defaultDuressBehavior": "Domyślne zachowanie dla przymusu",
        "defaultDuressBehaviorHelp": "Cichy przymus utrzymuje zwykłe elementy alarmu w spokoju, a jednocześnie powiadamia zaufane miejsca docelowe.",
        "defaultSosBehavior": "Domyślne zachowanie dla SOS",
        "defaultSosBehaviorHelp": "Głośna panika służy do wyraźnych sygnałów zagrożenia i można ją skonfigurować tak, aby wyzwalała alarm.",
        "blockAudibleDuringDuress": "Zachowaj ciszę automatyzacji podczas przymusu",
        "blockAudibleDuringDuressHelp": "Gdy trwa incydent przymusu, automatyzacje pomijają kroki wydające dźwięk, takie jak syreny, głośniki i komunikaty głosowe. Światła, webhooki i powiadomienia nadal działają. Jeśli to wyłączysz, automatyzacja może uruchomić syrenę i zdradzić, że ktoś wezwał pomoc.",
        "unknownSoundTitle": "RUBISE nie wie, czy te kroki wydają dźwięk",
        "unknownSoundBody": "Te kroki automatyzacji nadal działają podczas przymusu. Jeśli któryś steruje syreną lub głośnikiem, może zdradzić, że ktoś wezwał pomoc. Sprawdź każdy z nich i usuń kroki, które wydają dźwięk.",
        "unknownSoundMore": "I jeszcze {{count}}.",
        "unknownSoundMore_one": "I jeszcze {{count}}.",
        "unknownSoundMore_few": "I jeszcze {{count}}.",
        "unknownSoundMore_many": "I jeszcze {{count}}.",
        "includeDuressDetailsInEvents": "Dołącz szczegóły przymusu do zdarzeń",
        "includeDuressDetailsInEventsHelp": "Domyślnie wyłączone, więc zdarzenia Home Assistant, MQTT i węzły ESPHome pokazują incydent przymusu jako zwykłe ciche SOS. Włącz to tylko przy prywatnym monitorowaniu: wszystko, co nasłuchuje zdarzeń Home Assistant lub MQTT, mogłoby wtedy zobaczyć, że użyto przymusu. Reakcje „SOS zamknięte” nigdy nie są uruchamiane dla incydentu przymusu, nawet przy włączonej opcji."
      },
      "incident": {
        "title": "Bieżący stan incydentu",
        "none": "Brak aktywnego incydentu SOS.",
        "activeTitle": "Aktywny incydent alarmowy",
        "acknowledgedTitle": "Incydent alarmowy potwierdzony",
        "started": "Rozpoczęto {{time}}",
        "source": "Źródło: {{source}}",
        "clearHelp": "Zamknięcie zatrzymuje powtarzane powiadomienia i zapisuje, kto zakończył sytuację alarmową.",
        "acknowledgedBy": "Potwierdził(a): {{actor}} o {{time}}",
        "acknowledgeHelp": "Potwierdzenie zapisuje, że administrator zobaczył incydent. Incydent pozostaje aktywny do czasu zamknięcia.",
        "acknowledgeDialogHelp": "Wpisz kod PIN administratora lub włączony kod PIN sterowania incydentami SOS, aby potwierdzić ten incydent.",
        "acknowledgeAdminPinHelp": "Wpisz kod PIN administratora lub prawidłowy kod PIN sterowania incydentami SOS, który może potwierdzać incydenty.",
        "clearAdminPinHelp": "Wpisz kod PIN administratora lub prawidłowy kod PIN sterowania incydentami SOS, który może zamykać incydenty."
      },
      "pins": {
        "title": "Ustawienia kodów PIN",
        "duressTitle": "Kod PIN przymusu",
        "duressDescription": "Użyj go, gdy ktoś jest zmuszany do rozbrojenia alarmu. System może wyglądać, jakby rozbroił się normalnie, a zaufane kontakty zostaną po cichu powiadomione i zapisany zostanie incydent przymusu.",
        "sosTitle": "Kod PIN SOS",
        "sosDescription": "Użyj go do wyraźnego zgłoszenia paniki lub zagrożenia. W zależności od wybranego zachowania może wywołać głośną panikę, wyzwolić alarm albo utworzyć sam incydent.",
        "defaultWarning": "Domyślne awaryjne kody PIN łatwo odgadnąć. Zmień kod PIN przymusu, kod PIN SOS i kod PIN sterowania incydentami SOS, zanim zaczniesz polegać na trybie SOS / Przymus, albo zaznacz „Rozumiem i zezwalam na domyślne awaryjne kody PIN”, aby dopuścić domyślne kody na czas testów.",
        "newDuressPin": "Nowy kod PIN przymusu",
        "newSosPin": "Nowy kod PIN SOS",
        "duressDefaultPin": "Domyślny kod PIN przymusu: {{pin}}",
        "sosDefaultPin": "Domyślny kod PIN SOS: {{pin}}",
        "defaultPinHelp": "Zmień ten kod PIN, zanim zaczniesz polegać na trybie alarmowym. Domyślne awaryjne kody PIN trzeba zmienić lub wyraźnie potwierdzić przed włączeniem.",
        "confirmDefaultPin": "Rozumiem i zezwalam na domyślne awaryjne kody PIN",
        "incidentControlSection": "Sterowanie incydentem",
        "incidentControlTitle": "Kod PIN sterowania incydentami SOS",
        "incidentControlDescription": "Opcjonalny kod PIN do potwierdzania lub zamykania aktywnego incydentu SOS/Przymus ze zwykłej klawiatury alarmu. Ten kod PIN nie wyzwala SOS. Działa tylko wtedy, gdy trwa incydent SOS/Przymus.",
        "incidentControlDefaultPin": "Domyślny kod PIN sterowania incydentami SOS: {{pin}}",
        "incidentControlMode": "Gdy ten kod PIN zostanie wpisany",
        "incidentControlModeHelp": "Wybierz, co robi ten kod PIN, gdy trwa incydent SOS/Przymus.",
        "incidentControlModeHelpAcknowledgeThenClear": "Pierwsze prawidłowe wpisanie potwierdza aktywny incydent i wstrzymuje przypomnienia. Drugie prawidłowe wpisanie go zamyka.",
        "incidentControlModes": {
          "disabled": "Nic nie rób / Wyłączone",
          "acknowledge": "Potwierdź incydent",
          "clear": "Zamknij incydent",
          "acknowledgeThenClear": "Najpierw potwierdź, przy drugim wpisaniu zamknij"
        },
        "newIncidentControlPin": "Nowy kod PIN sterowania incydentami SOS",
        "adminPinDialogHelp": "Wpisz istniejący kod PIN administratora, aby zatwierdzić zmianę tego awaryjnego kodu PIN.",
        "defaultPinChanged": "Domyślny kod PIN został zmieniony.",
        "offWarning": "SOS / Przymus jest wyłączone, więc te kody PIN jeszcze nic nie robią."
      },
      "notifications": {
        "title": "Powiadomienia i eskalacja",
        "severity": "Ważność",
        "severityHelp": "Określa, jak powiadomienia SOS/Przymus są wysyłane przez istniejący mechanizm powiadomień, w tym reguły dźwięku, wibracji i nadpisania głośności dla poszczególnych urządzeń.",
        "repeatUntil": "Powtarzaj powiadomienia",
        "repeatUntilHelp": "Określa, kiedy przestają się wysyłać przypomnienia alarmowe.",
        "repeatInterval": "Odstęp powtórzeń (sekundy)",
        "repeatIntervalHelp": "Minimum 30 sekund. Domyślnie 300 sekund.",
        "groupsHelp": "Grupy powiadomień, które otrzymują incydenty SOS / Przymus.",
        "devicesHelp": "Bezpośrednie urządzenia powiadomień, które otrzymują incydenty SOS / Przymus.",
        "volumeOverrideTitle": "Nadpisanie głośności",
        "volumeOverrideHint": "Nadpisanie głośności ustawia się dla każdego urządzenia w Powiadomienia > Urządzenia.",
        "openDevices": "Otwórz urządzenia powiadomień",
        "peopleLabel": "Osoby do powiadomienia",
        "peopleHelp": "Każda osoba jest powiadamiana na wszystkich przypisanych do niej telefonach. Telefon z obiema aplikacjami jest powiadamiany tylko raz, przez aplikację RUBISE.",
        "personNoPhone": "Brak przypisanego telefonu. Przypisz go w sekcji Użytkownicy.",
        "noPeople": "Nie ma jeszcze włączonych użytkowników. Dodaj osoby w sekcji Użytkownicy.",
        "moreTargets": "Inne cele",
        "moreTargetsCount": "Inne cele (wybrano: {{count}})",
        "moreTargetsCount_one": "Inne cele (wybrano: {{count}})",
        "moreTargetsCount_few": "Inne cele (wybrano: {{count}})",
        "moreTargetsCount_many": "Inne cele (wybrano: {{count}})",
        "moreTargetsHelp": "Grupy powiadomień i pojedyncze telefony — dla instalacji, które nie opierają się na osobach.",
        "volumeOverrideCompanionHint": "Dotyczy tylko telefonów z aplikacją Companion i jest ustawiane dla każdego urządzenia w Powiadomienia > Urządzenia. Telefony z aplikacją RUBISE używają dźwięku alarmu ustawionego w aplikacji."
      },
      "repeat": {
        "never": "Nie powtarzaj",
        "acknowledged": "Do potwierdzenia",
        "cleared": "Do zamknięcia"
      },
      "sources": {
        "title": "Źródła alarmowe",
        "description": "Dedykowane czujniki i wejścia sprzętowe mogą tworzyć incydenty SOS / Przymus, nie stając się zwykłymi elementami sterowania alarmem.",
        "addTitle": "Dodaj źródło alarmowe",
        "editTitle": "Edytuj źródło alarmowe",
        "profile": "Profil",
        "behavior": "Zachowanie",
        "participation": "Udział w alarmie",
        "emergencyOnly": "Źródło tylko na wypadek zagrożenia",
        "alsoAlarmSensor": "Także czujnik alarmu",
        "emergencyOnlyHelp": "Źródła tylko na wypadek zagrożenia są przenoszone do ukrytej strefy SOS, która nie wyzwala alarmu. Wybierz „Także czujnik alarmu” tylko wtedy, gdy to samo wejście ma brać udział w zwykłych trybach alarmu."
      },
      "actions": {
        "acknowledge": "Potwierdź",
        "clearIncident": "Zamknij incydent",
        "setDuressPin": "Ustaw kod PIN przymusu",
        "setSosPin": "Ustaw kod PIN SOS",
        "addSource": "Dodaj źródło",
        "testDuress": "Testuj incydent przymusu",
        "testSos": "Testuj incydent SOS",
        "setIncidentControlPin": "Ustaw kod PIN sterowania SOS"
      },
      "recent": {
        "title": "Ostatnie incydenty",
        "empty": "Brak ostatnich incydentów do pokazania.",
        "description": "Ostatnia aktywność SOS/Przymus do szybkiego przeglądu. Zapisy audytu są zachowywane, nawet gdy ta lista zostanie wyczyszczona.",
        "displayWindow": "Okno wyświetlania ostatnich incydentów",
        "displayWindowHelp": "Określa, jak długo zamknięte incydenty pozostają widoczne na tej liście. Nie usuwa zapisów audytu.",
        "displayWindow7": "7 dni",
        "displayWindow14": "14 dni",
        "displayWindow30": "30 dni",
        "displayWindowAll": "Wszystkie",
        "clear": "Wyczyść ostatnie incydenty",
        "clearConfirmTitle": "Wyczyścić ostatnie incydenty?",
        "clearConfirmBody": "To tylko ukrywa zamknięte incydenty na liście ostatnich incydentów SOS / Przymus. Zapisy audytu i historia alarmu są zachowywane.",
        "emptyAfterClear": "Zamknięte incydenty nadal są zachowane w historii audytu."
      },
      "audit": {
        "sos_triggered": "Incydent utworzony",
        "sos_cleared": "Incydent zamknięty",
        "sos_acknowledged": "Incydent potwierdzony",
        "sos_pin_changed": "Zmieniono kod PIN SOS",
        "duress_pin_changed": "Zmieniono kod PIN przymusu",
        "sos_clear_policy_changed": "Zmieniono zasady zamykania",
        "ack_clear_pin_changed": "Zmieniono kod PIN sterowania incydentami SOS",
        "sos_acknowledged_by_incident_control_pin": "Incydent potwierdzony kodem PIN sterowania incydentami SOS",
        "sos_cleared_by_incident_control_pin": "Incydent zamknięty kodem PIN sterowania incydentami SOS",
        "sos_incident_control_pin_rejected": "Odrzucono kod PIN sterowania incydentami SOS",
        "sos_notification_action_rejected": "Odrzucono akcję powiadomienia SOS",
        "sos_audible_action_blocked": "Krok automatyzacji wyciszony podczas przymusu"
      },
      "errors": {
        "pinMin6": "Awaryjny kod PIN musi mieć co najmniej 6 cyfr",
        "pickSource": "Najpierw wybierz zarządzane źródło alarmowe",
        "confirmDefaultDuressPin": "Zmień kod PIN przymusu albo zaznacz „Rozumiem i zezwalam na domyślne awaryjne kody PIN”, zanim włączysz kod PIN przymusu.",
        "confirmDefaultSosPin": "Zmień kod PIN SOS albo zaznacz „Rozumiem i zezwalam na domyślne awaryjne kody PIN”, zanim włączysz kod PIN SOS.",
        "confirmDefaultIncidentControlPin": "Zmień kod PIN sterowania incydentami SOS albo zaznacz „Rozumiem i zezwalam na domyślne awaryjne kody PIN”, zanim go włączysz."
      },
      "haEvents": {
        "title": "Zdarzenia Home Assistant",
        "description": "Incydenty SOS/Przymus wysyłają też zdarzenia Home Assistant, aby zaawansowani użytkownicy mogli budować automatyzacje poza RUBISE Home Alarm.",
        "expand": "Pokaż nazwy zdarzeń"
      },
      "incidents": {
        "duressCreated": "Utworzono incydent przymusu",
        "sosCreated": "Utworzono incydent SOS",
        "cleared": "Incydent SOS zamknięty",
        "acknowledged": "Incydent SOS potwierdzony",
        "event": "Zdarzenie SOS / Przymus",
        "testIncident": "Incydent testowy",
        "sourceLine": "Źródło: {{source}}",
        "actorLine": "Źródło: {{source}} · Wykonał(a): {{actor}}",
        "statusCreated": "Aktywny",
        "statusAcknowledged": "Potwierdzony",
        "statusCleared": "Zamknięty",
        "acknowledgeAdminPinHelp": "Wpisz kod PIN administratora lub prawidłowy kod PIN sterowania incydentami SOS, który może potwierdzać incydenty.",
        "clearAdminPinHelp": "Wpisz kod PIN administratora lub prawidłowy kod PIN sterowania incydentami SOS, który może zamykać incydenty.",
        "statusHeldBack": "Wyciszony"
      },
      "readiness": {
        "title": "Gotowość awaryjna",
        "description": "Użyj tej listy kontrolnej, zanim zaczniesz polegać na SOS / Przymus w prawdziwej sytuacji alarmowej. To tylko wskazówka; zaplecze nadal egzekwuje wszystkie reguły bezpieczeństwa.",
        "readyBadge": "Gotowe",
        "summaryReady": "Podstawowe ustawienia SOS / Przymus wyglądają na gotowe.",
        "summaryWarnings": "{{count}} pozycji może wymagać przeglądu, zanim zaczniesz na tym polegać.",
        "summaryWarnings_one": "{{count}} pozycja może wymagać przeglądu, zanim zaczniesz na tym polegać.",
        "summaryWarnings_few": "{{count}} pozycje mogą wymagać przeglądu, zanim zaczniesz na tym polegać.",
        "summaryWarnings_many": "{{count}} pozycji może wymagać przeglądu, zanim zaczniesz na tym polegać.",
        "privacyTitle": "Prywatność cichego przymusu",
        "privacyDesc": "Cichy przymus utrzymuje zwykłe elementy alarmu w spokoju. Interfejs administratora i konfiguracji nadal może pokazywać incydenty ze względów bezpieczeństwa i do przeglądu audytu.",
        "systemEnabledTitle": "SOS / Przymus włączone",
        "systemEnabledDesc": "Awaryjne kody PIN, źródła, gesty i intencje centralek mogą tworzyć incydenty.",
        "systemDisabledTitle": "SOS / Przymus wyłączone",
        "systemDisabledDesc": "Sygnały alarmowe nie będą tworzyć incydentów SOS / Przymus, dopóki funkcja nie zostanie włączona.",
        "duressReadyTitle": "Kod PIN przymusu gotowy",
        "duressReadyDesc": "Kod PIN przymusu jest włączony i nie używa domyślnego awaryjnego kodu PIN.",
        "duressDefaultTitle": "Kod PIN przymusu nadal jest domyślny",
        "duressDefaultDesc": "Zmień kod PIN przymusu lub wyraźnie potwierdź domyślny, zanim włączysz to do prawdziwego użytku.",
        "duressDisabledTitle": "Kod PIN przymusu wyłączony",
        "duressDisabledDesc": "Przymus przez wymuszone rozbrojenie kodem PIN jest wyłączony. Inne źródła alarmowe nadal można stosować, jeśli są włączone.",
        "sosReadyTitle": "Kod PIN SOS gotowy",
        "sosReadyDesc": "Kod PIN SOS jest włączony i nie używa domyślnego awaryjnego kodu PIN.",
        "sosDefaultTitle": "Kod PIN SOS nadal jest domyślny",
        "sosDefaultDesc": "Zmień kod PIN SOS lub wyraźnie potwierdź domyślny, zanim włączysz to do prawdziwego użytku.",
        "sosDisabledTitle": "Kod PIN SOS wyłączony",
        "sosDisabledDesc": "Wyraźne zgłaszanie zagrożenia kodem PIN SOS jest wyłączone. Inne źródła alarmowe nadal można stosować, jeśli są włączone.",
        "notificationsReadyTitle": "Powiadomienia dostępne",
        "notificationsReadyDesc": "SOS / Przymus może korzystać z istniejącego mechanizmu powiadomień i reguł wysyłania na urządzenia.",
        "notificationsDisabledTitle": "Powiadomienia wyłączone",
        "notificationsDisabledDesc": "Incydenty alarmowe nadal mogą być zapisywane, ale powiadomienia mogą do nikogo nie dotrzeć.",
        "targetsReadyTitle": "Wybrano miejsca docelowe powiadomień",
        "targetsReadyDesc": "Skonfigurowane grupy lub urządzenia będą otrzymywać powiadomienia SOS / Przymus.",
        "targetsMissingTitle": "Nie wybrano miejsc docelowych SOS / Przymus",
        "targetsMissingDesc": "Wybierz co najmniej jedną grupę powiadomień lub urządzenie, aby zaufane kontakty były alarmowane.",
        "testReadyTitle": "Niedawno wysłano test",
        "testReadyDesc": "W dzienniku audytu jest test SOS / Przymus wykonany z panelu konfiguracji.",
        "testMissingTitle": "Nie znaleziono niedawnego testu",
        "testMissingDesc": "Wyślij testowy incydent po skonfigurowaniu miejsc docelowych i sposobu wysyłania na urządzenia.",
        "repeatReadyTitle": "Powtarzane przypomnienia włączone",
        "repeatReadyDesc": "Aktywne incydenty będą się powtarzać do skonfigurowanego warunku zatrzymania.",
        "repeatOffTitle": "Powtarzane przypomnienia wyłączone",
        "repeatOffDesc": "Powiadomienia alarmowe są wysyłane raz, chyba że nastąpi inna akcja dotycząca incydentu.",
        "clearProtectedTitle": "Zamknięcie wymaga kodu PIN administratora",
        "clearProtectedDesc": "Zamknięcie aktywnego incydentu wymaga potwierdzenia przez administratora.",
        "clearUnprotectedTitle": "Zamknięcie nie wymaga kodu PIN administratora",
        "clearUnprotectedDesc": "Incydenty można zamykać z tego panelu bez wpisywania kodu PIN administratora.",
        "sourcesReadyTitle": "Skonfigurowano źródła alarmowe",
        "sourcesReadyDesc": "Co najmniej jeden dedykowany czujnik lub źródło sprzętowe może tworzyć incydenty.",
        "sourcesMissingTitle": "Nie skonfigurowano źródeł alarmowych",
        "sourcesMissingDesc": "To w porządku, jeśli używasz tylko awaryjnych kodów PIN lub gestów kartą.",
        "warningBadgeOne": "1 pozycja",
        "warningBadgeMany": "{{count}} pozycji",
        "warningBadgeMany_one": "{{count}} pozycja",
        "warningBadgeMany_few": "{{count}} pozycje",
        "warningBadgeMany_many": "{{count}} pozycji",
        "summaryWarningOne": "1 pozycja może wymagać przeglądu, zanim zaczniesz na tym polegać."
      },
      "testing": {
        "title": "Testowanie i podgląd wysyłania",
        "summary": "Zobacz podgląd, kto zostanie powiadomiony, i wysyłaj celowe incydenty testowe.",
        "description": "Użyj tego, zanim zaczniesz polegać na SOS / Przymus. Testy tworzą wpisy audytu, ale są oznaczone jako testy z panelu konfiguracji.",
        "severity": "Ważność",
        "targets": "Zostaną powiadomieni",
        "repeat": "Zasady powtarzania",
        "lastTest": "Ostatni test",
        "noLastTest": "Nie wysłano jeszcze incydentu testowego",
        "lastTestBadge": "Przetestowano",
        "noTestBadge": "Nie przetestowano",
        "noTargets": "Nie wybrano miejsc docelowych",
        "moreTargets": "+ jeszcze {{count}}",
        "moreTargets_one": "+ jeszcze {{count}}",
        "moreTargets_few": "+ jeszcze {{count}}",
        "moreTargets_many": "+ jeszcze {{count}}",
        "deliveryTitle": "Sposób wysyłania na urządzenia",
        "deliveryDesc": "SOS / Przymus korzysta z istniejącego mechanizmu powiadomień, w tym z ustawień dźwięku, wibracji, języka i nadpisania głośności dla poszczególnych urządzeń.",
        "confirm": "To wysyła prawdziwe powiadomienia do wszystkich, którzy otrzymują incydenty SOS / Przymus, i tworzy incydent testowy. Zamknij go po zakończeniu.",
        "send": "Wyślij test"
      },
      "escalation": {
        "summary": "Eskalację SOS / Przymus konfiguruje się w Powiadomieniach. Działa tylko wtedy, gdy incydent pozostaje aktywny po upływie opóźnienia eskalacji.",
        "openSettings": "Otwórz ustawienia eskalacji"
      },
      "acknowledgement": {
        "title": "Zachowanie po potwierdzeniu",
        "description": "Potwierdzenie oznacza, że incydent został zauważony. Samo w sobie nie kończy sytuacji alarmowej.",
        "stopReminders": "Potwierdzenie zatrzymuje powtarzane przypomnienia",
        "stopRemindersHelp": "Domyślnie włączone. Incydent pozostaje aktywny, ale po potwierdzeniu przypomnienia przestają być wysyłane.",
        "stopEscalation": "Potwierdzenie zatrzymuje eskalację",
        "stopEscalationHelp": "Domyślnie wyłączone. Pozostaw eskalację aktywną, chyba że w Twoim sposobie działania potwierdzenie wystarcza do jej zatrzymania.",
        "sendConfirmation": "Wyślij potwierdzenie przyjęcia",
        "sendConfirmationHelp": "Wysyła informację zwrotną do urządzenia, które potwierdziło incydent, gdy włączone są potwierdzenia w powiadomieniach z akcjami.",
        "requirePin": "Wymagaj kodu PIN do potwierdzenia",
        "requirePinHelp": "Gdy włączone, potwierdzenie z tego panelu wymaga kodu PIN administratora lub włączonego kodu PIN sterowania incydentami SOS."
      },
      "recipients": {
        "title": "Kto zostanie powiadomiony",
        "noOneElse": "Nikt inny nie zostałby powiadomiony. Dodaj kolejny telefon lub osobę.",
        "noOneElseHelp": "Nadal możesz zapisać. W domu jednoosobowym można polegać na syrenach lub automatyzacjach.",
        "affected": "Dotyczy: {{ways}}",
        "checking": "Sprawdzanie, kto zostałby powiadomiony...",
        "unavailable": "Nie udało się sprawdzić, kto zostałby powiadomiony.",
        "unavailableHelp": "To nie potwierdza, że ktokolwiek zostanie powiadomiony.",
        "nobodyElse": "Nikt inny",
        "viaEscalation": "{{name}} (później, jeśli nie zostanie zamknięty)",
        "noWays": "Żaden sposób uruchamiania SOS nie jest jeszcze włączony.",
        "phoneWay": "Przycisk SOS na: {{name}}",
        "pill": "Sprawdź, kto jest powiadamiany",
        "personNoPhone": "Użytkownik {{name}} nie ma telefonu, który mógłby odbierać powiadomienia alarmowe.",
        "personDisabled": "Użytkownik {{name}} jest wyłączony lub już nie istnieje."
      },
      "guide": {
        "howItEnds": "Aby zakończyć incydent, wpisz zwykły kod PIN na ściennej centralce lub klawiaturze, nawet jeśli alarm już pokazuje Rozbrojony.",
        "open": "Prowadzona konfiguracja",
        "stepOf": "Krok {{step}} z {{total}}: {{title}}",
        "stepStart": "Jak się rozpoczyna",
        "stepAction": "Co robi",
        "stepWho": "Kto jest powiadamiany",
        "stepTest": "Bezpieczny test",
        "testHelp": "To wysyła testowe powiadomienie na te telefony. Bez syreny, bez alarmu i bez incydentu.",
        "testSend": "Wyślij test",
        "checkReceipts": "Sprawdź odbiór",
        "sent": "Wysłano",
        "received": "Odebrano",
        "unknown": "Niepotwierdzone",
        "failed": "Nie odebrano",
        "cooldown": "Poczekaj kilka sekund i spróbuj ponownie.",
        "testFailed": "Nie udało się wysłać testu."
      }
    },
    "setupWizard": {
      "title": "Prowadzona konfiguracja alarmu",
      "description": "Skonfiguruj użytkowników, strefy, tryby, miejsca docelowe powiadomień, telefony z RUBISE App, SOS, Urządzenia/kamery i mapę czujników — z pełnymi kartami o jedno kliknięcie dalej.",
      "loading": "Ładowanie stanu konfiguracji...",
      "exit": "Zamknij",
      "back": "Wstecz",
      "next": "Dalej",
      "skip": "Pomiń na razie",
      "finish": "Zakończ przegląd konfiguracji",
      "notCompleted": "Kreator konfiguracji nie został jeszcze ukończony.",
      "lastCompleted": "Ostatnio ukończono: {{time}}",
      "stepProgress": "Krok {{current}} z {{total}}",
      "testResult": "{{status}} o {{time}}",
      "overviewPrompt": {
        "title": "Dokończ prowadzoną konfigurację alarmu",
        "description": "Krótki kreator sprawdza użytkowników, strefy, tryby uzbrojenia, powiadomienia, telefony z RUBISE App, SOS / Przymus, historię, Urządzenia/kamery oraz sposób dodawania czujników.",
        "start": "Rozpocznij prowadzoną konfigurację",
        "dismiss": "Odrzuć"
      },
      "status": {
        "ready": "Gotowe",
        "warning": "Wymaga przeglądu",
        "missing": "Brak",
        "optional": "Opcjonalne",
        "skipped": "Pominięte"
      },
      "overall": {
        "ready": {
          "title": "Konfiguracja wygląda na gotową",
          "description": "Wymagane kontrole konfiguracji alarmu zakończyły się powodzeniem. Elementy opcjonalne można dopracować później."
        },
        "warning": {
          "title": "Konfiguracja jest użyteczna, ale wymaga przeglądu",
          "description": "Nie brakuje żadnego wymaganego elementu, ale co najmniej jeden obszar należy przetestować lub przejrzeć, zanim zaczniesz polegać na systemie."
        },
        "missing": {
          "title": "Konfiguracja nadal wymaga elementów obowiązkowych",
          "description": "Uzupełnij brakujące elementy, zanim zaczniesz polegać na RUBISE Home Alarm w kwestii ochrony."
        }
      },
      "steps": {
        "users": {
          "short": "Użytkownicy",
          "title": "Użytkownicy i kody PIN",
          "description": "Upewnij się, że co najmniej jeden włączony administrator może zarządzać alarmem i go odzyskać.",
          "helper": "Utwórz użytkownika administratora z kodem PIN lub obsługiwanym poświadczeniem. Wartości PIN są zapisywane przez te same bezpieczne API użytkowników co na karcie Użytkownicy."
        },
        "zones": {
          "short": "Strefy",
          "title": "Strefy alarmu",
          "description": "Utwórz zwykłe obszary alarmu, do których należą czujniki.",
          "helper": "Używaj stref do rzeczywistej ochrony alarmowej. Obszary tylko do alertów i tylko do SOS pozostają oddzielone od zwykłego wyzwalania alarmu."
        },
        "sensors": {
          "short": "Czujniki",
          "title": "Czujniki",
          "description": "Przejrzyj zarządzane czujniki i przypisz włączone czujniki do zwykłych stref alarmu.",
          "helper": "Czujniki konfiguruje się w pełnej karcie Czujniki, aby parowanie, powiązania i kolejki przeglądu pozostały widoczne."
        },
        "modes": {
          "short": "Tryby",
          "title": "Tryby uzbrojenia",
          "description": "Potwierdź, że Uzbrój (w domu) lub Uzbrój (poza domem) chroni co najmniej jedną zwykłą strefę.",
          "helper": "Sprawdź, które strefy uczestniczą w każdym trybie uzbrojenia. Kreator tylko sprawdza gotowość; nie uzbraja alarmu."
        },
        "notifications": {
          "short": "Miejsca",
          "title": "Miejsca docelowe powiadomień",
          "description": "Skonfiguruj co najmniej jedno włączone urządzenie lub grupę powiadomień (usługi notify Home Assistant, HTML5 lub inne miejsca docelowe).",
          "helper": "Użyj tego kroku dla ogólnych usług notify i grup. Telefony z RUBISE App konfiguruje się w następnym kroku w sekcji Urządzenia."
        },
        "notification_test": {
          "short": "Test",
          "title": "Test wysyłania powiadomień",
          "description": "Wyślij bezpieczne testowe powiadomienie konfiguracyjne, aby potwierdzić, że wysyłanie działa.",
          "helper": "To wysyła tylko wiadomość testową. Nie wyzwala alarmu, SOS / Przymusu, Alertów czujników ani przepisów."
        },
        "history_card": {
          "short": "Historia/karta",
          "title": "Historia i Inteligentna karta alarmu",
          "description": "Upewnij się, że masz czytelny codzienny element sterowania i sposób przeglądania historii.",
          "helper": "Przegląd to dashboard stanu. Inteligentna karta alarmu to element sterowania, a Historia to szczegółowy dziennik zdarzeń."
        },
        "review": {
          "short": "Przegląd",
          "title": "Przegląd gotowości",
          "description": "Przejrzyj podsumowanie konfiguracji i zakończ kreator.",
          "helper": "Ukończenie kreatora zapisuje migawkę gotowości dla interfejsu. Nie zmienia stanu ani zachowania alarmu."
        },
        "welcome": {
          "short": "Start",
          "title": "Witamy",
          "description": "Zacznij od podstaw, a zaawansowaną konfigurację zachowaj o jedno kliknięcie dalej.",
          "helper": "Użyj tego kreatora do pierwszej konfiguracji. Pełne karty otwieraj zawsze, gdy potrzebujesz szczegółowego strojenia."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Przymus",
          "description": "Przejrzyj awaryjne kody PIN, cichy przymus, zachowanie paniki i miejsca docelowe powiadomień.",
          "helper": "SOS / Przymus jest opcjonalny, ale zachowanie alarmowe powinno być przemyślane, zanim ktokolwiek na nim polega."
        },
        "mobile": {
          "short": "Telefony",
          "title": "RUBISE App / telefony komórkowe",
          "description": "Zarejestruj telefony Companion, aby stały się miejscami docelowymi powiadomień i później mogły odblokowywać bezpieczne akcje telefonu.",
          "helper": "Telefony rejestruje się w Urządzenia → Urządzenia powiadomień. Ten krok nie konfiguruje chmurowego App Check."
        },
        "devices": {
          "short": "Urządzenia",
          "title": "Urządzenia i kamery",
          "description": "Użyj centrum Urządzeń dla telefonów, kamer, akcji alarmu, źródeł zdarzeń i narzędzi cyklu życia.",
          "helper": "Zarejestrowane tu kamery tworzą zarządzane Czujniki kamer, które później przypisujesz w Czujnikach lub Strefach."
        },
        "sensors_guide": {
          "short": "Mapa czujników",
          "title": "Jak czujniki trafiają do RUBISE",
          "description": "Czujniki znajdują się na karcie Czujniki. RF Bridge, Menedżer MQTT, Menedżer ESPHome i Kamery zasilają ten rejestr na różne sposoby.",
          "helper": "Ten krok wyjaśnia mapę. Nie paruje sprzętu ani nie edytuje rekordów czujników."
        }
      },
      "actions": {
        "openUsers": "Otwórz Użytkowników",
        "openZones": "Otwórz Strefy",
        "openSensors": "Otwórz Czujniki",
        "openRfBridge": "Otwórz RF Bridge",
        "openModes": "Otwórz Tryby",
        "openNotifications": "Otwórz Powiadomienia",
        "sendTestNotification": "Wyślij powiadomienie testowe",
        "openRecipes": "Otwórz Przepisy",
        "openAlarmCard": "Otwórz Kartę alarmu",
        "openHistory": "Otwórz Historię",
        "openOverview": "Otwórz Przegląd",
        "openDevices": "Otwórz Urządzenia",
        "saveUser": "Zapisz użytkownika",
        "updateUser": "Zaktualizuj użytkownika",
        "saveZone": "Zapisz strefę",
        "saveMode": "Zapisz tryb",
        "saveNotifyTarget": "Zapisz miejsce docelowe",
        "saveNotificationGroup": "Zapisz grupę",
        "saveHistoryCard": "Zapisz ustawienia historii i karty",
        "openSos": "Otwórz SOS / Przymus",
        "saveSos": "Zapisz podstawy SOS / Przymusu",
        "openTab": "Otwórz kartę",
        "markReviewed": "Oznacz jako przejrzane",
        "openMqttManager": "Otwórz Menedżer MQTT",
        "openEsphomeManager": "Otwórz Menedżer ESPHome",
        "openMobileDevices": "Otwórz Urządzenia (telefony)",
        "openCameras": "Otwórz Kamery",
        "openAlarmActions": "Otwórz Akcje alarmu"
      },
      "fields": {
        "testTarget": "Miejsce docelowe testu",
        "severity": "Ważność testu",
        "userToEdit": "Użytkownik do edycji",
        "createNewUser": "Utwórz nowego użytkownika",
        "userName": "Nazwa użytkownika",
        "role": "Rola",
        "userEnabled": "Użytkownik włączony",
        "pin": "Kod PIN",
        "confirmPin": "Potwierdź kod PIN",
        "adminPin": "Kod PIN admina",
        "zoneToEdit": "Strefa do edycji",
        "createNewZone": "Utwórz nową strefę",
        "zoneName": "Nazwa strefy",
        "zoneSensors": "Czujniki w tej strefie",
        "sensorToEdit": "Czujnik do edycji",
        "createNewSensor": "Utwórz nowy czujnik",
        "sensorSource": "Źródło czujnika",
        "sensorId": "ID czujnika",
        "sensorIdHelper": "Użyj stałego ID z małych liter, np. entry_door.",
        "sensorName": "Nazwa czujnika",
        "sensorType": "Typ czujnika",
        "zone": "Strefa",
        "noZone": "Brak strefy",
        "recommendedHaSensor": "Zalecany czujnik Home Assistant",
        "chooseHaSensor": "Wybierz czujnik Home Assistant",
        "entityId": "ID encji",
        "mqttTopic": "Temat MQTT",
        "mqttTopicHelper": "Użyj tematu dla poszczególnego czujnika, który publikuje stan tego czujnika.",
        "sensorEnabled": "Czujnik włączony",
        "armMode": "Tryb uzbrojenia",
        "modeLabel": "Nazwa trybu",
        "triggerType": "Typ wyzwolenia",
        "exitDelay": "Opóźnienie wyjścia",
        "entryDelay": "Opóźnienie wejścia",
        "modeEnabled": "Tryb włączony",
        "activeZones": "Aktywne strefy",
        "notificationsEnabled": "Powiadomienia włączone",
        "notifyService": "Usługa notify",
        "notifyServiceHelper": "Przykład: notify.mobile_app_pixel_9",
        "notifyName": "Nazwa miejsca docelowego",
        "notificationLanguage": "Język powiadomień",
        "targetEnabled": "Miejsce docelowe włączone",
        "groupName": "Nazwa grupy",
        "actionType": "Typ akcji",
        "actionName": "Nazwa miejsca docelowego akcji",
        "actionEntityId": "ID encji akcji",
        "eventType": "Typ zdarzenia",
        "eventDataJson": "Dane zdarzenia JSON",
        "actionTarget": "Miejsce docelowe akcji",
        "testAction": "Testuj akcję",
        "historyPanel": "Włącz panel Historii",
        "cardResourceUrl": "Adres URL zasobu Inteligentnej karty alarmu",
        "sosEnabled": "Włącz SOS / Przymus",
        "defaultDuressBehavior": "Domyślne zachowanie przymusu",
        "defaultSosBehavior": "Domyślne zachowanie SOS"
      },
      "empty": {
        "noNotificationTargets": "Brak włączonych miejsc docelowych powiadomień",
        "noneYet": "Jeszcze brak",
        "noSensors": "Jeszcze brak zarządzanych czujników",
        "noZones": "Jeszcze brak zwykłych stref",
        "noActionTargets": "Jeszcze brak miejsc docelowych akcji"
      },
      "errors": {
        "loadFailed": "Nie udało się wczytać stanu prowadzonej konfiguracji.",
        "saveFailed": "Nie udało się zapisać postępu prowadzonej konfiguracji.",
        "testFailed": "Nie udało się wysłać testu konfiguracji.",
        "nameRequired": "Nazwa jest wymagana.",
        "pinRequired": "Kod PIN jest wymagany.",
        "pinMismatch": "Kody PIN nie są takie same.",
        "adminPinRequired": "Kod PIN administratora jest wymagany.",
        "userRequired": "Najpierw wybierz użytkownika.",
        "zoneNameRequired": "Nazwa strefy jest wymagana.",
        "sensorIdRequired": "Identyfikator czujnika jest wymagany.",
        "sensorIdFormat": "Identyfikator czujnika może zawierać litery, cyfry, podkreślenia i łączniki.",
        "sensorNameRequired": "Nazwa czujnika jest wymagana.",
        "entityRequired": "Identyfikator encji jest wymagany.",
        "topicRequired": "Temat MQTT jest wymagany.",
        "notifyServiceRequired": "Usługa powiadomień (notify) jest wymagana.",
        "groupNameRequired": "Nazwa grupy jest wymagana.",
        "eventTypeRequired": "Typ zdarzenia jest wymagany.",
        "jsonRequired": "Dane zdarzenia muszą być poprawnym JSON. Jeśli dane nie są potrzebne, wpisz {}.",
        "actionTargetRequired": "Najpierw wybierz miejsce docelowe akcji."
      },
      "metrics": {
        "users": "Użytkownicy",
        "admins": "Administratorzy",
        "admin_credentials": "Poświadczenia administratorów",
        "normal_zones": "Zwykłe strefy",
        "managed": "Zarządzane",
        "enabled": "Włączone",
        "assigned_enabled": "Przypisane włączone",
        "unassigned_enabled": "Nieprzypisane włączone",
        "rf_bridge_paired": "Sparowane RF",
        "armed_home_sensors": "Czujniki Uzbrój (w domu)",
        "armed_away_sensors": "Czujniki Uzbrój (poza domem)",
        "notifications_enabled": "Powiadomienia włączone",
        "enabled_devices": "Włączone urządzenia",
        "groups": "Grupy",
        "unavailable": "Niedostępne",
        "ok": "Wynik",
        "target_type": "Typ miejsca docelowego",
        "target_id": "Miejsce docelowe",
        "sent_devices": "Wysłano do urządzeń",
        "tested_at": "Czas testu",
        "alarm_reactions": "Reakcje alarmu",
        "action_targets": "Miejsca docelowe akcji",
        "last_test": "Ostatni test",
        "history_enabled": "Historia włączona",
        "smart_card_ready": "Karta gotowa",
        "skipped": "Pominięte",
        "execution": "Wykonanie",
        "message": "Wiadomość",
        "enabled_modes": "Włączone tryby",
        "armed_home_zones": "Strefy Uzbrój (w domu)",
        "armed_away_zones": "Strefy Uzbrój (poza domem)",
        "sos_enabled": "SOS włączone",
        "duress_pin_enabled": "Kod PIN przymusu",
        "sos_pin_enabled": "Kod PIN SOS",
        "companion_devices": "Telefony z aplikacją",
        "pending_registrations": "Rejestracje oczekujące",
        "active_registrations": "Rejestracje aktywne",
        "managed_cameras": "Zarządzane kamery",
        "cameras": "Kamery",
        "devices_reviewed": "Przejrzane urządzenia",
        "enabled_managed": "Włączone czujniki"
      },
      "readiness": {
        "ready": "Bieżąca konfiguracja przechodzi tę kontrolę.",
        "warning": "Ten obszar jest użyteczny, ale należy go przejrzeć lub przetestować.",
        "missing": "Ten wymagany obszar nadal wymaga konfiguracji, zanim zaczniesz polegać na alarmie.",
        "optional": "Ten krok jest opcjonalny dla konfiguracji tylko z powiadomieniami lub ręcznych.",
        "skipped": "Wybrano pominięcie tego kroku na razie."
      },
      "saved": "Zapisano. Prowadzona konfiguracja odświeżyła kontrole gotowości.",
      "welcome": {
        "title": "Skonfiguruj RUBISE Home Alarm bez opuszczania kreatora",
        "description": "Ten asystent tworzy podstawowych użytkowników, strefy, tryby, miejsca docelowe powiadomień, ścieżkę telefonów z RUBISE App, przegląd SOS / Przymus, ustawienia historii, wskazówki dotyczące Urządzeń/kamer oraz orientację w czujnikach, używane w pozostałej części panelu.",
        "principle": "Kreator zapisuje do tej samej konfiguracji co zwykłe karty. Osobno przechowuje tylko postęp konfiguracji."
      },
      "lists": {
        "users": "Użytkownicy",
        "zones": "Strefy",
        "sensors": "Czujniki",
        "notificationTargets": "Miejsca docelowe powiadomień",
        "actionTargets": "Miejsca docelowe akcji",
        "credentials": "Metadane ponownego powiązania poświadczeń",
        "companionTargets": "Miejsca docelowe Companion z RUBISE App",
        "cameras": "Zarządzane kamery"
      },
      "direct": {
        "users": {
          "title": "Utwórz lub edytuj użytkownika",
          "enabledHelp": "Wyłączeni użytkownicy pozostają zapisani, ale nie mogą obsługiwać alarmu.",
          "adminPinHelp": "Wymagany, gdy istniejące chronione ustawienia wymagają potwierdzenia administratora.",
          "firstAdminHelp": "Nie istnieje jeszcze administrator RUBISE, więc możesz utworzyć pierwszego administratora bez istniejącego kodu PIN administratora. Profile Admin mogą zmieniać każde ustawienie i otwierać konfigurację z aplikacji. Do codziennego użytku przypisz profil Użytkownik."
        },
        "zones": {
          "title": "Utwórz lub edytuj zwykłą strefę alarmu",
          "templates": {
            "entrance": "Wejście",
            "garage": "Garaż",
            "interior": "Wnętrze",
            "outdoor": "Na zewnątrz",
            "perimeter": "Obwód"
          }
        },
        "sensors": {
          "title": "Utwórz lub edytuj zarządzany czujnik",
          "enabledHelp": "Wyłączone czujniki pozostają zapisane, ale nie uczestniczą w trybach uzbrojenia.",
          "rfHelp": "Parowanie RF obsługuje karta RF Bridge, aby szczegóły parowania nie zostały utracone podczas przeglądu."
        },
        "modes": {
          "title": "Skonfiguruj zwykły tryb uzbrojenia",
          "enabledHelp": "Wyłączone tryby pozostają zapisane, ale nie są dostępne jako zwykłe akcje uzbrajania.",
          "advancedTitle": "Zakres trybu",
          "advancedHelp": "Wybierz, które strefy chroni ten tryb. Opóźnienia wejścia i wyjścia podaje się w sekundach."
        },
        "notifications": {
          "explanation": "Utwórz włączone miejsce docelowe lub grupę powiadomień, aby zdarzenia alarmowe mogły docierać do ludzi.",
          "enabledHelp": "Wyłączenie powiadomień zachowuje zapisane miejsca docelowe, ale zatrzymuje zwykłe wysyłanie.",
          "targetTitle": "Dodaj usługę notify lub ogólne miejsce docelowe",
          "targetEnabledHelp": "Wyłączone miejsca docelowe pozostają zapisane, ale nie są używane do wysyłania.",
          "groupTitle": "Dodaj grupę powiadomień",
          "groupsExisting": "Istniejące grupy są wymienione w Powiadomienia > Grupy.",
          "groupsEmpty": "Nie skonfigurowano jeszcze grup powiadomień."
        },
        "actions": {
          "title": "Dodaj bezpieczne miejsce docelowe akcji",
          "entityHelp": "Użyj sterowalnej encji Home Assistant, takiej jak light.hall, switch.siren, scene.night lub script.alert."
        },
        "history": {
          "explanation": "Włącz Historię i upewnij się, że zasób Inteligentnej karty alarmu jest dostępny dla dashboardów.",
          "historyHelp": "Historia przechowuje szczegółowy dziennik zdarzeń używany do przeglądu i rozwiązywania problemów.",
          "cardHelp": "Użyj adresu URL zainstalowanego zasobu Inteligentnej karty alarmu, chyba że hostujesz kartę w innym miejscu."
        },
        "mobile": {
          "explanation": "RUBISE App rejestruje się w Urządzenia → Urządzenia powiadomień. Po powiązaniu telefon staje się miejscem docelowym powiadomień i po kontrolach gotowości konfiguracji może później odblokowywać bezpieczne akcje telefonu.",
          "statusTitle": "Stan rejestracji telefonów",
          "empty": "Nie powiązano jeszcze żadnych miejsc docelowych powiadomień Companion z RUBISE App.",
          "pendingHelp": "Oczekujące rejestracje czekające na konfigurację przez administratora w Urządzeniach: {{count}}.",
          "pendingHelp_one": "Oczekujące rejestracje czekające na konfigurację przez administratora w Urządzeniach: {{count}}.",
          "pendingHelp_few": "Oczekujące rejestracje czekające na konfigurację przez administratora w Urządzeniach: {{count}}.",
          "pendingHelp_many": "Oczekujące rejestracje czekające na konfigurację przez administratora w Urządzeniach: {{count}}.",
          "helper": "W razie potrzeby zezwól użytkownikowi na rejestrację osobistego telefonu, a następnie dokończ oczekującą rejestrację w Urządzenia → Urządzenia powiadomień."
        },
        "devices": {
          "explanation": "Urządzenia to centrum dla telefonów, kamer, akcji alarmu, źródeł zdarzeń i narzędzi cyklu życia. Rozbudowana rejestracja pozostaje na tej karcie.",
          "hubTitle": "Centrum Urządzeń",
          "hubBody": "Użyj Urządzeń powiadomień dla telefonów z RUBISE App, Kamer dla źródeł wykrywania, Akcji alarmu dla syren/świateł/skryptów, a Źródeł zdarzeń dla własnego wejścia.",
          "camerasTitle": "Kamery",
          "camerasBody": "Zarejestruj kamery Home Assistant lub ONVIF, włącz kanały wykrywania (na przykład Osoba), a następnie przypisz powstałe Czujniki kamer w Czujnikach lub Strefach.",
          "camerasEmpty": "Brak jeszcze zarządzanych kamer."
        },
        "sensorsGuide": {
          "title": "Dodaj swoje czujniki",
          "description": "Alarm reaguje tylko na dodane czujniki. Wybierz, skąd pochodzą Twoje.",
          "pathsTitle": "Skąd pochodzą czujniki",
          "assignReminder": "Gdy czujniki już istnieją, przypisz je do stref i potwierdź, że Uzbrój (w domu) / Uzbrój (poza domem) obejmuje te strefy.",
          "paths": {
            "sensors": {
              "title": "Karta Czujniki",
              "body": "Dodaj czujniki binarne Home Assistant i inne encje, przejrzyj niezarządzanych kandydatów oraz edytuj szczegóły zarządzanych czujników."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Tutaj sparujesz czujniki RF. Sparowane urządzenia pojawiają się jako zarządzane czujniki RF na karcie Czujniki."
            },
            "mqtt_manager": {
              "title": "Menedżer MQTT",
              "body": "Włącz powiązania MQTT i wykrywanie. Powiązane tematy stają się zarządzanymi czujnikami MQTT."
            },
            "esphome_manager": {
              "title": "Menedżer ESPHome",
              "body": "Twórz klawiatury, panele i czytniki poświadczeń oraz zarządzaj nimi. Ta ścieżka dotyczy bardziej sprzętu i sterowania niż czujników drzwi/okien."
            },
            "cameras": {
              "title": "Urządzenia → Kamery",
              "body": "Kanały wykrywania kamer tworzą zarządzane Czujniki kamer, które po przypisaniu mogą wyzwalać alarm lub wysyłać alerty."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Czujnik ręczny/niestandardowy",
        "mqtt": "Temat stanu MQTT",
        "ha_entity": "Czujnik binarny Home Assistant"
      },
      "actionTypes": {
        "light": "Światło",
        "switch": "Przełącznik",
        "siren": "Syrena",
        "scene": "Scena",
        "script": "Skrypt",
        "helper": "Pomocnik",
        "custom_event": "Zdarzenie niestandardowe"
      },
      "testActions": {
        "turnOn": "Włącz",
        "turnOff": "Wyłącz",
        "toggle": "Przełącz"
      },
      "sos": {
        "explanation": "SOS / Przymus obsługuje wyłącznie sygnały zagrożenia. Przymus służy do ukrytych sytuacji wymuszonego rozbrojenia; SOS do jawnych przepływów paniki lub wezwania pomocy.",
        "enabledHelp": "Pozwala awaryjnym kodom PIN, skonfigurowanym źródłom, gestom na karcie i panelom sprzętowym tworzyć incydenty SOS / Przymus.",
        "duressPinHelp": "Domyślny kod PIN przymusu: {{pin}}. Użyj, gdy ktoś zmusza Cię do rozbrojenia; zaufane osoby mogą zostać powiadomione po cichu.",
        "sosPinHelp": "Domyślny kod PIN SOS: {{pin}}. Używaj do jawnego zgłoszenia zagrożenia, głośnej paniki, rejestrowania wyłącznie incydentu lub wyzwolenia alarmu, zależnie od zachowania.",
        "defaultPinWarning": "Domyślne awaryjne kody PIN łatwo odgadnąć. Zmień oba kody PIN, zanim zaczniesz polegać na trybie SOS / Przymus, lub jawnie zezwól na wartości domyślne na potrzeby testów.",
        "adminPinHelp": "Wymagany, ponieważ ustawienia SOS / Przymusu są wrażliwe pod względem bezpieczeństwa.",
        "behaviorGuide": "Przewodnik po zachowaniach",
        "targetsConfigured": "Dla SOS / Przymusu wybrano grupy powiadomień: {{groups}} oraz bezpośrednie urządzenia: {{devices}}.",
        "inheritsNotificationTargets": "Nie wybrano jeszcze dedykowanych miejsc docelowych SOS / Przymusu. Może nadal korzystać z istniejących ustawień wysyłania powiadomień; dostępne włączone miejsca docelowe powiadomień: {{count}}.",
        "inheritsNotificationTargets_one": "Nie wybrano jeszcze dedykowanych miejsc docelowych SOS / Przymusu. Może nadal korzystać z istniejących ustawień wysyłania powiadomień; dostępne włączone miejsca docelowe powiadomień: {{count}}.",
        "inheritsNotificationTargets_few": "Nie wybrano jeszcze dedykowanych miejsc docelowych SOS / Przymusu. Może nadal korzystać z istniejących ustawień wysyłania powiadomień; dostępne włączone miejsca docelowe powiadomień: {{count}}.",
        "inheritsNotificationTargets_many": "Nie wybrano jeszcze dedykowanych miejsc docelowych SOS / Przymusu. Może nadal korzystać z istniejących ustawień wysyłania powiadomień; dostępne włączone miejsca docelowe powiadomień: {{count}}.",
        "noNotificationTargets": "Nie skonfigurowano jeszcze włączonych miejsc docelowych powiadomień. Dodaj miejsce docelowe powiadomień, zanim zaczniesz polegać na alertach SOS / Przymus."
      },
      "review": {
        "coreTitle": "Podsumowanie konfiguracji podstawowej",
        "optionalTitle": "Opcjonalne obszary zaawansowane",
        "optionalDescription": "Te karty są przydatne, ale nie są wymagane do ukończenia pierwszej konfiguracji. Otwieraj je, gdy konfiguracja wymaga dokładniejszego strojenia.",
        "tabGuideTitle": "Do czego służy każda karta",
        "tabGuideDescription": "Użyj tej krótkiej mapy, gdy chcesz wiedzieć, gdzie należy dane ustawienie.",
        "status": {
          "configured": "Skonfigurowano",
          "reviewed": "Przejrzano",
          "notReviewed": "Nieprzejrzane",
          "available": "Dostępne",
          "disabled": "Wyłączone"
        },
        "optionalDetails": {
          "configured": "W tym obszarze istnieje konfiguracja.",
          "notConfigured": "Nie znaleziono jeszcze konfiguracji; przejrzyj tylko wtedy, gdy potrzebujesz tej funkcji.",
          "available": "Dostępne do późniejszej konfiguracji.",
          "disabled": "Funkcja jest wyłączona lub niedostępna."
        },
        "tabs": {
          "overview": {
            "title": "Przegląd",
            "description": "Dashboard stanu, podsumowanie gotowości, elementy wymagające uwagi, ostatnia aktywność i skróty."
          },
          "users": {
            "title": "Użytkownicy",
            "description": "Osoby, kody PIN administratorów, poświadczenia, blokada kodu PIN i dostęp do kont."
          },
          "modes": {
            "title": "Tryby",
            "description": "Uzbrój (w domu), Uzbrój (poza domem), Noc, Urlop, opóźnienia i udział stref."
          },
          "zones": {
            "title": "Strefy",
            "description": "Nazwane obszary alarmu, takie jak wejście, obwód, wnętrze, garaż lub zewnętrze."
          },
          "sensors": {
            "title": "Czujniki",
            "description": "Zarządzany rejestr czujników alarmu. Tutaj można dodawać encje HA; RF, MQTT, ESPHome i Kamery zasilają tę listę."
          },
          "sensor_alerts": {
            "title": "Alerty czujników",
            "description": "Reguły tylko do alertów, które powiadamiają bez zmiany głównego stanu alarmu."
          },
          "sos": {
            "title": "SOS / Przymus",
            "description": "Cichy przymus, zachowanie paniki, awaryjne kody PIN, źródła, incydenty i testy."
          },
          "notifications": {
            "title": "Powiadomienia",
            "description": "Urządzenia powiadomień, grupy, reguły, eskalacja, przypomnienia i szablony wiadomości."
          },
          "recipes": {
            "title": "Przepisy",
            "description": "Reakcje alarmu, zaplanowane akcje, harmonogramy urlopu i skróty harmonogramu alarmu."
          },
          "devices": {
            "title": "Urządzenia",
            "description": "Urządzenia powiadomień (telefony z RUBISE App), Kamery, Czujniki alarmu, Akcje alarmu, Źródła zdarzeń i narzędzia cyklu życia."
          },
          "mqtt_manager": {
            "title": "MQTT Manager",
            "description": "Opcjonalne publikowanie MQTT, polecenia, wykrywanie i czujniki sterowane przez MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Zintegrowane parowanie RF, rozpoznawanie czujników, kolejki przeglądu, diagnostyka oraz import/eksport."
          },
          "esphome_manager": {
            "title": "ESPHome Manager",
            "description": "Wygenerowane centralki alarmowe ESPHome, intencje klawiatury, centralki i stan urządzeń."
          },
          "alarm_card": {
            "title": "Karta alarmu",
            "description": "Konfiguracja Inteligentnej karty alarmu, zasoby, zachowanie dashboardu i wizualne opcje karty."
          },
          "system": {
            "title": "System",
            "description": "Konfiguracja globalna, kopia zapasowa i przywracanie, dziennik audytu, prowadzona konfiguracja oraz narzędzia konserwacji."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Włączona",
        "disabled": "Wyłączona",
        "passwordSet": "Kod PIN administratora lub hasło konfiguracji",
        "adminPinOnly": "Tylko kod PIN administratora"
      },
      "dialog": {
        "title": "Zatwierdź zmianę konfiguracji",
        "description": "Blokada konfiguracji jest włączona. Wpisz kod PIN administratora lub hasło Blokady konfiguracji, aby zastosować tę jedną zmianę.",
        "placeholder": "Kod PIN administratora lub hasło Blokady konfiguracji",
        "authorize": "Zatwierdź zmianę",
        "invalidSecret": "Ten kod PIN administratora lub hasło Blokady konfiguracji nie zostały przyjęte.",
        "lockedOut": "Zmiany konfiguracji są zablokowane na {{seconds}} s po nieudanych próbach."
      },
      "system": {
        "title": "Blokada konfiguracji",
        "heading": "Wymagaj autoryzacji dla każdej zmiany konfiguracji",
        "description": "Gdy włączone, panel pozostaje widoczny, ale każdy zapis, usunięcie, zatwierdzenie parowania, import, reset lub zmiana konfiguracji wymaga kodu PIN administratora lub hasła Blokady konfiguracji. To nie odblokowuje sesji.",
        "passwordStatus": "Metoda autoryzacji",
        "lastAuthorized": "Ostatnia zatwierdzona zmiana",
        "lockoutUntil": "Zmiany konfiguracji są zablokowane do {{time}} po nieudanych próbach autoryzacji.",
        "noAuthorizer": "Przed włączeniem utwórz włączony kod PIN administratora lub ustaw hasło Blokady konfiguracji.",
        "enable": "Włącz Blokadę konfiguracji",
        "disable": "Wyłącz Blokadę konfiguracji",
        "setPassword": "Ustaw hasło konfiguracji",
        "changePassword": "Zmień hasło konfiguracji",
        "adminPin": "Kod PIN administratora",
        "password": "Hasło konfiguracji",
        "confirmPassword": "Potwierdź hasło",
        "editor": {
          "enable": "Wpisz kod PIN administratora. Możesz też ustawić hasło Blokady konfiguracji do przyszłych zmian.",
          "disable": "Wpisz kod PIN administratora, aby wyłączyć Blokadę konfiguracji. Samo opcjonalne hasło konfiguracji nie może jej wyłączyć.",
          "change_password": "Wpisz kod PIN administratora, a potem ustaw nowe hasło Blokady konfiguracji. Pozostaw hasło puste, aby używać tylko kodu PIN administratora."
        },
        "errors": {
          "adminPinRequired": "Wpisz kod PIN administratora.",
          "passwordMismatch": "Potwierdzenie hasła nie pasuje."
        }
      },
      "lockNow": "Zablokuj teraz",
      "applyMine": "Zastosuj moje",
      "useCurrent": "Użyj bieżącego",
      "editHistory": "Ostatnie zmiany",
      "editingUntil": "Edycja odblokowana do {{time}}",
      "runtimeDegraded": "Zapisano; zastosowanie w czasie działania nie powiodło się.",
      "auditPending": "Zmiana zatwierdzona; zapis aktywności czeka na odzyskanie. Nie powtarzaj operacji.",
      "setupCodeUnavailable": "Reset został już zatwierdzony. Jego kodu konfiguracji nie można pokazać ponownie; w razie potrzeby rozpocznij nowy reset.",
      "saving": "Zapisywanie..."
    },
    "backup": {
      "title": "Kopia zapasowa / Przywracanie",
      "heading": "Asystent kopii zapasowej / przywracania",
      "description": "Wyeksportuj bezpieczną kopię zapasową RUBISE Home Alarm, zweryfikuj zaimportowaną kopię, porównaj ją z tym systemem i świadomie przywróć wybrane sekcje.",
      "safety": {
        "title": "Bezpieczeństwo",
        "summary": "Sekrety są domyślnie wyłączone z kopii. Przywracanie wymaga autoryzacji Blokady konfiguracji, gdy jest ona włączona.",
        "blocked": "Zablokowane: {{blockers}}.",
        "ready": "Gotowe: przebiegi alarmu i bezpieczeństwa są bezczynne."
      },
      "actions": {
        "createBackup": "Utwórz kopię zapasową",
        "importBackup": "Importuj / porównaj kopię zapasową",
        "download": "Pobierz kopię zapasową",
        "validate": "Zweryfikuj kopię zapasową",
        "compare": "Porównaj z bieżącą konfiguracją",
        "previewRestore": "Podgląd przywracania",
        "applyRestore": "Zastosuj przywracanie"
      },
      "export": {
        "scope": "Zakres kopii zapasowej",
        "customSectionsHelp": "Wybierz dokładnie, które sekcje konfiguracji uwzględnić.",
        "name": "Nazwa kopii zapasowej",
        "note": "Opcjonalna notatka",
        "namePlaceholder": "Przed dużą zmianą konfiguracji",
        "notePlaceholder": "Opisz, dlaczego utworzono tę kopię zapasową"
      },
      "exportScope": {
        "full": "Pełna kopia zapasowa",
        "core": "Podstawowa konfiguracja alarmu",
        "rfBridge": "Tylko RF Bridge",
        "notifications": "Powiadomienia",
        "recipes": "Przepisy",
        "sosDuress": "SOS / Przymus",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "ui": "Interfejs panelu i karty",
        "custom": "Sekcje niestandardowe",
        "auditLog": "Dziennik audytu konfiguracji"
      },
      "exportScopeDescriptions": {
        "full": "Zawiera wszystkie obsługiwane sekcje konfiguracji z usuniętymi wrażliwymi sekretami.",
        "core": "Użytkownicy, metadane ponownego powiązania poświadczeń, strefy, tryby i zarządzane czujniki.",
        "rfBridge": "Sparowane czujniki RF, metadane parowania i ustawienia RF Bridge.",
        "notifications": "Urządzenia powiadomień, grupy, reguły, Alerty czujników i szablony wiadomości.",
        "recipes": "Reakcje alarmu, harmonogramy, miejsca docelowe akcji i wyzwalacze Inteligentnego uzbrajania.",
        "sosDuress": "Ustawienia i źródła SOS / Przymus.",
        "esphomeManager": "Konfiguracja ESPHome Manager i kreatora.",
        "mqtt": "Konfiguracja mostu MQTT bez sekretów.",
        "ui": "Karta alarmu, panel historii, język, zegar i ustawienia interfejsu zgodności.",
        "custom": "Tylko sekcje wybrane poniżej.",
        "auditLog": "Zarchiwizowane wpisy audytu konfiguracji. Nie są uwzględniane w zwykłych kopiach zapasowych, chyba że zostaną wybrane."
      },
      "sections": {
        "users": "Użytkownicy",
        "zones": "Strefy",
        "modes": "Tryby",
        "sensors": "Czujniki",
        "sensorAlerts": "Alerty czujników",
        "notifications": "Powiadomienia",
        "notificationTemplates": "Szablony powiadomień",
        "recipes": "Przepisy",
        "smartArmTriggers": "Wyzwalacze Inteligentnego uzbrajania",
        "sosDuress": "SOS / Przymus",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "history": "Historia",
        "system": "System",
        "auditLog": "Dziennik audytu konfiguracji",
        "deviceCapabilities": "Możliwości urządzeń",
        "mobileApp": "Metadane aplikacji mobilnej (wymagana ponowna rejestracja)",
        "credentials": "Metadane ponownego powiązania poświadczeń",
        "guidedTest": "Uruchom prowadzony test alarmu",
        "escalation": "Eskalacja",
        "resourceLifecycle": "Cykl życia zasobów (usunięte i przywrócone elementy)"
      },
      "options": {
        "includeHistory": "Dołącz zapisy aktywności/historii",
        "includeSosIncidents": "Dołącz zapisy interfejsu incydentów SOS",
        "includeRfEvidence": "Dołącz dowody RF Bridge i przeglądy parowania",
        "includeHashedCredentials": "Dołącz bezpieczne zahaszowane kody PIN użytkowników",
        "hashedCredentialsWarning": "Dołączaj zahaszowane kody PIN użytkowników tylko przy przenoszeniu między zaufanymi systemami. Jawne kody PIN, hasła Blokady konfiguracji, tokeny i surowe poświadczenia nigdy nie są eksportowane.",
        "secretSafety": "Przenośne kopie zapasowe nie zawierają skrótów kodów PIN, sekretów Blokady konfiguracji, skrótów poświadczeń, tokenów, stanu działania, incydentów ani danych lokalizacji. Metadane poświadczeń są przywracane jako wyłączone i trzeba je powiązać ponownie.",
        "includeAuditLog": "Dołącz Dziennik audytu konfiguracji",
        "includeRfDetail": "Dodaje zachowane przeglądy parowania i wiązki RF.",
        "includeAuditDetail": "Dodaje zredagowaną sekcję audytu konfiguracji administratora.",
        "includeSosDetail": "Dodaje zachowane zapisy incydentów po filtrowaniu sekretów dla przenośności.",
        "includeHistoryDetail": "Dodaje zachowaną aktywność, incydenty alarmowe, wysyłanie powiadomień i historię wyjść bez współrzędnych."
      },
      "import": {
        "file": "Przenośny plik kopii zapasowej",
        "fileHelp": "Wybierz archiwum RUBISE .rubisebackup. Jego manifest, sekcje, sumy kontrolne i limity bezpieczeństwa są weryfikowane przed porównaniem.",
        "pasteJson": "Wklej JSON kopii zapasowej",
        "placeholder": "Wklej tutaj JSON kopii zapasowej..."
      },
      "summary": {
        "valid": "Archiwum kopii zapasowej jest prawidłowe",
        "invalid": "Archiwum kopii zapasowej wymaga uwagi",
        "created": "Utworzono: {{time}}",
        "warnings": "Ostrzeżenia",
        "errors": "Błędy",
        "counts": {
          "users": "Użytkownicy",
          "zones": "Strefy",
          "managedSensors": "Zarządzane czujniki",
          "rfBridgeSensors": "Czujniki RF Bridge",
          "notificationDevices": "Urządzenia powiadomień",
          "notificationRules": "Reguły powiadomień",
          "notificationTemplates": "Szablony powiadomień",
          "recipes": "Przepisy",
          "sosSources": "Źródła SOS",
          "esphomeDevices": "Urządzenia ESPHome",
          "auditEntries": "Wpisy audytu",
          "registeredActionTargets": "Zarejestrowane miejsca docelowe akcji"
        }
      },
      "compare": {
        "ready": "Podgląd przywracania gotowy",
        "blocked": "Podgląd przywracania wykrył blokujące konflikty",
        "description": "Przejrzyj zmienione sekcje przed zastosowaniem przywracania.",
        "diff": "Dodano: {{added}} · zmieniono: {{changed}} · usunięto: {{removed}}",
        "status": {
          "missing": "Brak",
          "unchanged": "Bez zmian",
          "changed": "Zmieniono",
          "added": "Dodano"
        },
        "revisionBound": "Ten plan przywracania jest powiązany z bieżącą konfiguracją i wygasa po 15 minutach."
      },
      "restore": {
        "title": "Przywróć kopię zapasową",
        "description": "Wybierz sekcje, obejrzyj podgląd zmian i wpisz RESTORE przed zastosowaniem. Przywracanie aktualizuje konfigurację dopiero po tym wyraźnym potwierdzeniu.",
        "sectionsHelp": "Wybierz sekcje do przywrócenia. Pozostaw ryzykowne sekcje niezaznaczone, jeśli potrzebujesz tylko części kopii zapasowej.",
        "confirmationRequired": "Przed zastosowaniem tej kopii zapasowej wpisz RESTORE.",
        "mode": {
          "label": "Tryb przywracania",
          "selective": "Selektywne zastąpienie",
          "mergeSafe": "Bezpieczne scalanie",
          "fullReplace": "Pełne zastąpienie"
        },
        "modeDescriptions": {
          "selective": "Zastąp tylko wybrane sekcje z kopii zapasowej.",
          "mergeSafe": "Dodaj brakujące zgodne elementy i zablokuj znane konflikty.",
          "fullReplace": "Zastąp wybrane sekcje dokładnie tak, jak zapisano je w kopii zapasowej."
        },
        "confirm": {
          "label": "Potwierdzenie",
          "placeholder": "Wpisz RESTORE",
          "description": "To zapobiega przypadkowemu przywróceniu. Asystent kopii zapasowej nie zmienia bezpośrednio aktywnego działania alarmu."
        }
      },
      "results": {
        "exportReady": "Pobranie kopii zapasowej jest gotowe.",
        "fileLoaded": "Wczytano {{name}}.",
        "restoreComplete": "Przywracanie zakończone dla sekcji: {{count}}.",
        "restoreComplete_one": "Przywracanie zakończone dla {{count}} sekcji.",
        "restoreComplete_few": "Przywracanie zakończone dla {{count}} sekcji.",
        "restoreComplete_many": "Przywracanie zakończone dla {{count}} sekcji.",
        "restoreCleanupWarning": "Przywracanie zakończone. Niektóre kolejne prace związane z przechowywaniem wymagają uwagi."
      },
      "errors": {
        "requestFailed": "Żądanie kopii zapasowej nie powiodło się.",
        "exportMissingBackup": "Odpowiedź eksportu nie zawierała kopii zapasowej.",
        "fileReadFailed": "Nie udało się odczytać wybranego pliku kopii zapasowej.",
        "backupJsonRequired": "Wybierz lub wklej plik JSON kopii zapasowej.",
        "invalidJson": "JSON kopii zapasowej jest nieprawidłowy.",
        "noRestoreSections": "Wybierz co najmniej jedną sekcję do przywrócenia.",
        "archiveRequired": "Najpierw wybierz plik .rubisebackup.",
        "archiveTooLarge": "Wybrana kopia zapasowa przekracza limit 10 MB.",
        "previewRequired": "Przed zastosowaniem obejrzyj podgląd przywracania ponownie."
      },
      "recovery": {
        "create": "Utwórz lokalną migawkę",
        "title": "Lokalne migawki odzyskiwania",
        "restore": "Przywróć wybraną migawkę",
        "created": "Utworzono lokalną migawkę odzyskiwania.",
        "restored": "Przywrócono lokalną migawkę odzyskiwania.",
        "empty": "Brak dostępnych lokalnych migawek odzyskiwania.",
        "createConfirmation": "Wpisz CREATE, aby utworzyć lokalną migawkę odzyskiwania.",
        "restoreConfirmation": "Wybierz migawkę i wpisz RESTORE, aby ją odzyskać.",
        "confirmation": "Wpisz CREATE dla nowej migawki lub RESTORE dla wybranej migawki",
        "description": "Prywatne migawki dokładnie tej samej instalacji. Nigdy nie opuszczają Home Assistant i nie można ich pobrać."
      }
    },
    "auditLog": {
      "title": "Dziennik audytu konfiguracji",
      "heading": "Śledź zmiany konfiguracji",
      "description": "Sprawdź, kto zmienił ustawienia RUBISE Home Alarm, kiedy to nastąpiło i które pola się zmieniły. Sekrety są zawsze zredagowane.",
      "open": "Otwórz dziennik audytu",
      "close": "Zamknij dziennik audytu",
      "empty": "Żaden wpis audytu konfiguracji nie pasuje do bieżących filtrów.",
      "loaded": "Wczytano wpisy audytu: {{count}}.",
      "loaded_one": "Wczytano {{count}} wpis audytu.",
      "loaded_few": "Wczytano {{count}} wpisy audytu.",
      "loaded_many": "Wczytano {{count}} wpisów audytu.",
      "exported": "Eksport dziennika audytu jest gotowy.",
      "confirmPurge": "Usunąć wpisy audytu starsze niż wybrany okres przechowywania? Ta czynność tworzy nowy wpis audytu.",
      "purged": "Usunięto wpisy audytu: {{count}}.",
      "purged_one": "Usunięto {{count}} wpis audytu.",
      "purged_few": "Usunięto {{count}} wpisy audytu.",
      "purged_many": "Usunięto {{count}} wpisów audytu.",
      "filters": {
        "category": "Kategoria",
        "actor": "Wykonawca",
        "dateRange": "Zakres dat",
        "search": "Szukaj"
      },
      "actions": {
        "refresh": "Odśwież",
        "export": "Eksportuj",
        "exportJson": "Eksportuj JSON",
        "exportCsv": "Eksportuj CSV",
        "purge": "Usuń stare wpisy",
        "viewDetails": "Pokaż szczegóły",
        "hideDetails": "Ukryj szczegóły"
      },
      "settings": {
        "title": "Ustawienia audytu",
        "enabled": "Dziennik audytu włączony",
        "retentionDays": "Okres przechowywania",
        "maxEntries": "Maksymalna liczba wpisów",
        "saved": "Zapisano ustawienia audytu."
      },
      "retention": {
        "days": "Dni: {{days}}",
        "forever": "Bezterminowo"
      },
      "categories": {
        "users": "Użytkownicy",
        "modes": "Tryby",
        "zones": "Strefy",
        "sensors": "Czujniki",
        "sensorAlerts": "Alerty czujników",
        "notifications": "Powiadomienia",
        "notificationTemplates": "Szablony powiadomień",
        "recipes": "Przepisy",
        "smartArmTriggers": "Wyzwalacze Inteligentnego uzbrajania",
        "sosDuress": "SOS / Przymus",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "system": "System",
        "configLock": "Blokada konfiguracji",
        "backupRestore": "Kopia zapasowa / Przywracanie",
        "guidedSetup": "Prowadzona konfiguracja",
        "history": "Historia",
        "auditLog": "Dziennik audytu konfiguracji",
        "deviceCapabilityRegistry": "Rejestr możliwości urządzeń",
        "guidedTest": "Uruchom prowadzony test alarmu"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Akcja",
        "method": "Metoda",
        "noFieldChanges": "Dla tego wpisu nie zapisano zmian na poziomie pól."
      },
      "sensitive": {
        "changed": "Zmieniono",
        "set": "Ustawiono",
        "notSet": "Nie ustawiono"
      },
      "summary": {
        "updated": "Konfiguracja zaktualizowana",
        "created": "Konfiguracja utworzona",
        "deleted": "Konfiguracja usunięta",
        "enabled": "Konfiguracja włączona",
        "disabled": "Konfiguracja wyłączona",
        "restored": "Konfiguracja przywrócona",
        "exported": "Konfiguracja wyeksportowana"
      },
      "errors": {
        "loadFailed": "Nie udało się wczytać dziennika audytu.",
        "exportFailed": "Nie udało się wyeksportować dziennika audytu.",
        "purgeFailed": "Nie udało się usunąć wpisów dziennika audytu.",
        "settingsFailed": "Nie udało się zapisać ustawień audytu."
      }
    },
    "deviceCapabilities": {
      "title": "Rejestr możliwości urządzeń",
      "description": "Przeglądaj sterowalne encje Home Assistant, rejestruj zaufane miejsca docelowe akcji i testuj akcje używane przez przepisy alarmu.",
      "open": "Otwórz rejestr",
      "refresh": "Odśwież możliwości",
      "system": {
        "heading": "Przejrzyj miejsca docelowe akcji",
        "summary": "Zarejestrowane: {{registered}} · dostępne: {{available}} · nieprzetestowane: {{untested}} · niedostępne: {{unavailable}}"
      },
      "summary": {
        "availableEntities": "Dostępne encje",
        "registeredTargets": "Zarejestrowane miejsca docelowe",
        "untestedTargets": "Nieprzetestowane miejsca docelowe",
        "unavailableTargets": "Niedostępne miejsca docelowe"
      },
      "sections": {
        "registered": "Zarejestrowane miejsca docelowe akcji",
        "registeredDescription": "Zaufane miejsca docelowe, które RUBISE może oferować w Przepisach, harmonogramach i edytorach reakcji alarmu.",
        "available": "Dostępne sterowalne encje",
        "availableDescription": "Encje Home Assistant ze znanymi bezpiecznymi akcjami. Nieznane domeny nadal można stosować przez ręczne wywołania usług.",
        "manual": "Ręczne rozwiązania zapasowe",
        "manualDescription": "Zarejestruj encję Home Assistant ręcznie albo nadal używaj zdarzeń niestandardowych i zaawansowanych wywołań usług."
      },
      "filters": {
        "search": "Szukaj",
        "domain": "Domena",
        "area": "Obszar",
        "availableOnly": "Tylko dostępne",
        "registeredOnly": "Tylko zarejestrowane"
      },
      "actions": {
        "registerTarget": "Zarejestruj miejsce docelowe",
        "editTarget": "Edytuj miejsce docelowe",
        "deleteTarget": "Usuń miejsce docelowe",
        "test": "Testuj",
        "refresh": "Odśwież"
      },
      "fields": {
        "entity": "Encja",
        "friendlyName": "Przyjazna nazwa",
        "category": "Kategoria",
        "preferredAction": "Preferowana akcja",
        "defaultParameters": "Parametry domyślne",
        "notes": "Notatki",
        "lastTested": "Ostatnio testowano"
      },
      "capabilities": {
        "turnOn": "Włącz",
        "turnOff": "Wyłącz",
        "toggle": "Przełącz",
        "activate": "Aktywuj",
        "run": "Uruchom",
        "lock": "Zablokuj",
        "unlock": "Odblokuj",
        "openCover": "Otwórz",
        "closeCover": "Zamknij",
        "stopCover": "Zatrzymaj",
        "press": "Naciśnij",
        "volumeSet": "Ustaw głośność",
        "manualService": "Ręczne wywołanie usługi"
      },
      "capabilityDescriptions": {
        "turn_on": "Włącz encję.",
        "turn_off": "Wyłącz encję.",
        "toggle": "Przełącz stan encji.",
        "activate_scene": "Aktywuj scenę.",
        "run_script": "Uruchom skrypt.",
        "lock": "Zablokuj encję zamka.",
        "unlock": "Odblokuj encję zamka.",
        "open_cover": "Otwórz osłonę.",
        "close_cover": "Zamknij osłonę.",
        "stop_cover": "Zatrzymaj ruch osłony.",
        "press_button": "Naciśnij encję przycisku.",
        "volume_set": "Ustaw głośność odtwarzacza multimediów.",
        "manual_service": "Użyj zaawansowanego wywołania usługi Home Assistant."
      },
      "parameters": {
        "brightness": "Jasność",
        "brightnessPct": "Jasność",
        "transition": "Przejście",
        "duration": "Czas trwania",
        "tone": "Dźwięk",
        "volume": "Głośność"
      },
      "status": {
        "available": "Dostępne",
        "unavailable": "Niedostępne",
        "unknown": "Nieznane"
      },
      "warnings": {
        "entityUnavailable": "Encja niedostępna",
        "entityMissing": "Brak encji",
        "unsupportedAction": "Nieobsługiwana akcja",
        "unknownCapability": "Nieznana możliwość",
        "untestedTarget": "Nieprzetestowane miejsce docelowe",
        "securitySensitiveAction": "Akcja wrażliwa dla bezpieczeństwa",
        "loudActionRequiresConfirmation": "Głośna akcja",
        "manualServiceUsed": "Usługa ręczna"
      },
      "test": {
        "title": "Testuj miejsce docelowe akcji",
        "warningSiren": "To może uruchomić syrenę lub głośne urządzenie. Kontynuować?",
        "warningUnlock": "Odblokowywanie jest wrażliwe dla bezpieczeństwa i nie jest zalecane w automatyzacjach alarmu.",
        "confirmRisky": "Ta akcja może być głośna lub wrażliwa dla bezpieczeństwa. Kontynuować?",
        "testing": "Testowanie...",
        "success": "Test zakończony powodzeniem",
        "failed": "Test nie powiódł się"
      }
    },
    "escalation": {
      "title": "Eskalacja",
      "description": "Skonfiguruj dodatkowe powiadomienia, jeśli alarm lub incydent SOS pozostaje nierozwiązany. Domyślne miejsca docelowe są powiadamiane od razu, jak dotąd; miejsca docelowe eskalacji są powiadamiane dopiero po upływie opóźnienia.",
      "enabled": "Włącz eskalację",
      "delayValue": "Opóźnienie: {{seconds}} s",
      "delay": {
        "label": "Eskaluj po",
        "default": "Domyślnie 600 sekund (10 minut). Minimum to 60 sekund."
      },
      "targets": "Miejsca docelowe eskalacji",
      "targetsHelp": "Wybierz dodatkowe grupy powiadomień lub pojedyncze urządzenia, z którymi skontaktujesz się tylko podczas eskalacji.",
      "targetCount": "Miejsca docelowe: {{count}}",
      "targetCount_one": "{{count}} miejsce docelowe",
      "targetCount_few": "{{count}} miejsca docelowe",
      "targetCount_many": "{{count}} miejsc docelowych",
      "groups": "Grupy powiadomień",
      "devices": "Pojedyncze urządzenia",
      "severity": "Ważność",
      "fireEvent": "Wyślij zdarzenie Home Assistant",
      "eventName": "Nazwa zdarzenia",
      "eventHelp": "Zaawansowane automatyzacje mogą nasłuchiwać tego zdarzenia Home Assistant.",
      "stopWhenAcknowledged": "Zatrzymaj po potwierdzeniu",
      "alarm": {
        "title": "Eskalacja alarmu",
        "description": "Eskaluj, gdy alarm po upływie opóźnienia nadal jest wyzwolony.",
        "flowHelp": "Zwykłe miejsca docelowe alarmu są powiadamiane od razu. Miejsca docelowe eskalacji są powiadamiane tylko wtedy, gdy alarm po upływie opóźnienia nadal jest aktywny."
      },
      "sos": {
        "title": "Eskalacja SOS / Przymus",
        "description": "Eskaluj, gdy incydent SOS lub przymusu po upływie opóźnienia nadal jest aktywny.",
        "flowHelp": "Zwykłe miejsca docelowe SOS są powiadamiane od razu. Miejsca docelowe eskalacji są powiadamiane tylko wtedy, gdy incydent po upływie opóźnienia nadal jest aktywny."
      },
      "repeat": {
        "enabled": "Powtarzaj eskalację",
        "interval": "Powtarzaj co",
        "maxRepeats": "Maksymalna liczba powtórzeń",
        "maxRepeatsHelp": "0 oznacza powtarzanie do czasu rozwiązania alarmu lub incydentu."
      },
      "warning": {
        "title": "Używaj eskalacji ostrożnie",
        "body": "Eskalacja może powiadomić dodatkowe osoby lub uruchomić zewnętrzne automatyzacje, jeśli alarm lub incydent SOS pozostaje nierozwiązany. Przetestuj ten przebieg i upewnij się, że odbiorcy rozumieją, co oznacza wiadomość.",
        "silentDuress": "Eskalacja cichego przymusu może ujawnić stan alarmowy większej liczbie odbiorców lub automatyzacji. Eskaluj tylko do zaufanych miejsc docelowych.",
        "autoReset": "Te tryby resetują alarm przed upływem opóźnienia, więc nigdy nie dochodzi do eskalacji: {modes}. Ustaw krótsze opóźnienie lub wyłącz „Automatyczny reset po upływie czasu” dla tych trybów."
      },
      "test": {
        "alarmNotification": "Testuj powiadomienie eskalacji alarmu",
        "sosNotification": "Testuj powiadomienie eskalacji SOS",
        "event": "Wyślij testowe zdarzenie eskalacji",
        "success": "Wysłano test eskalacji.",
        "failed": "Test eskalacji nie powiódł się."
      },
      "history": {
        "alarmScheduled": "Zaplanowano eskalację alarmu",
        "alarmCancelled": "Anulowano eskalację alarmu",
        "alarmSent": "Wysłano eskalację alarmu",
        "sosScheduled": "Zaplanowano eskalację SOS",
        "sosCancelled": "Anulowano eskalację SOS",
        "sosSent": "Wysłano eskalację SOS"
      },
      "events": {
        "alarmEscalated": "Alarm eskalowany",
        "sosEscalated": "SOS eskalowane"
      },
      "errors": {
        "noTargets": "Wybierz miejsca docelowe eskalacji albo włącz zdarzenie Home Assistant.",
        "invalidDelay": "Opóźnienie eskalacji musi wynosić co najmniej 60 sekund.",
        "targetMissing": "Co najmniej jedno miejsce docelowe eskalacji już nie istnieje."
      },
      "people": "Osoby"
    },
    "settingsSave": {
      "saved": "Zapisano",
      "unsaved": "{{count}} niezapisanej zmiany",
      "unsaved_one": "{{count}} niezapisana zmiana",
      "unsaved_few": "{{count}} niezapisane zmiany",
      "unsaved_many": "{{count}} niezapisanych zmian",
      "saving": "Zapisywanie...",
      "discard": "Odrzuć",
      "retry": "Ponów",
      "failed": "Zapis nie powiódł się",
      "failedWithReason": "Zapis nie powiódł się: {{reason}}",
      "configLockRequired": "Wymagane odblokowanie",
      "conflict": "Ustawienia zostały zmienione w innym miejscu. Odśwież stronę i sprawdź zmiany przed zapisem.",
      "partialFailure": "Nie udało się zapisać niektórych ustawień.",
      "reloaded": "Ustawienia zapisane i odświeżone.",
      "noPendingChanges": "Brak oczekujących zmian",
      "discardConfirm": "Odrzucić niezapisane zmiany ({{count}})?",
      "discardConfirm_one": "Odrzucić niezapisane zmiany ({{count}})?",
      "discardConfirm_few": "Odrzucić niezapisane zmiany ({{count}})?",
      "discardConfirm_many": "Odrzucić niezapisane zmiany ({{count}})?",
      "leaveConfirm": "Niektóre zmiany nie zostały jeszcze potwierdzone jako zapisane. Mimo to wyjść?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktywność i Historia",
        "description": "Skompresuj powtarzające się serie PIR lub ruchu w jedną czytelną sesję aktywności w Przeglądzie, Historii i Inteligentnej karcie alarmu. Surowa diagnostyka RF Bridge i ocena wyzwolenia alarmu pozostają bez zmian.",
        "enabled": {
          "label": "Kompresuj powtarzającą się aktywność ruchu",
          "description": "Gdy włączone, powtarzające się zdarzenia ruchu z tego samego czujnika są pokazywane jako jedna krótka sesja zamiast wielu zduplikowanych wierszy."
        },
        "viewMode": {
          "label": "Domyślny widok aktywności",
          "description": "Widok zgrupowany utrzymuje czytelność zwykłej historii. Widok surowy jest nadal dostępny przez API aktywności z view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sesje zgrupowane",
        "raw": "Zdarzenia surowe"
      },
      "types": {
        "pir": "Ruch PIR",
        "motion": "Ruch",
        "door": "Drzwi",
        "contact": "Kontaktron",
        "window": "Okno",
        "generic": "Aktywność ogólna"
      },
      "typeHelp": {
        "pir": "Domyślnie włączone dla typowych serii PIR.",
        "motion": "Domyślnie włączone dla zdarzeń typu ruch.",
        "door": "Domyślnie wyłączone, aby historia otwarcia/zamknięcia pozostała dokładna.",
        "contact": "Domyślnie wyłączone, aby przejścia kontaktronu pozostały dokładne.",
        "window": "Domyślnie wyłączone, aby historia otwarcia/zamknięcia okna pozostała dokładna.",
        "generic": "Domyślnie wyłączone dla nieznanej lub mieszanej aktywności."
      },
      "fields": {
        "gapSeconds": "Rozpocznij nową sesję po",
        "gapSecondsHelp": "Jeśli ten sam czujnik zgłosi się ponownie po tylu sekundach, pokaż to jako nowy wiersz aktywności.",
        "maxSessionSeconds": "Maksymalna sesja zgrupowana",
        "maxSessionSecondsHelp": "Najdłuższy czas, jaki może objąć jedna skompresowana sesja, zanim późniejsze zdarzenia rozpoczną nową."
      },
      "sensor": {
        "title": "Grupowanie aktywności",
        "description": "Nadpisz grupowanie aktywności tylko dla tego czujnika. Wyzwolenie alarmu nadal natychmiast korzysta z pierwszego zdarzenia.",
        "modes": {
          "default": "Użyj domyślnego ustawienia systemu",
          "enabled": "Zawsze grupuj ten czujnik",
          "disabled": "Nigdy nie grupuj tego czujnika"
        }
      },
      "card": {
        "repeatCount": "{{count}} zdarzenia",
        "repeatCount_one": "{{count}} zdarzenie",
        "repeatCount_few": "{{count}} zdarzenia",
        "repeatCount_many": "{{count}} zdarzeń"
      },
      "history": {
        "session": "Sesja aktywności",
        "sessionSummary": "Surowych zdarzeń: {{count}} w ciągu {{seconds}} s",
        "sessionSummary_one": "Surowych zdarzeń: {{count}} w ciągu {{seconds}} s",
        "sessionSummary_few": "Surowych zdarzeń: {{count}} w ciągu {{seconds}} s",
        "sessionSummary_many": "Surowych zdarzeń: {{count}} w ciągu {{seconds}} s",
        "started": "Rozpoczęto",
        "ended": "Zakończono"
      },
      "defaults": {
        "title": "Domyślne zasady grupowania",
        "description": "Te czasy są używane przez każdy typ aktywności ustawiony na zasady domyślne."
      },
      "overrides": {
        "title": "Zasady dla typów czujników",
        "description": "Wybierz, które typy aktywności są grupowane. Otwórz wiersz tylko wtedy, gdy dany typ wymaga własnych czasów.",
        "effectiveTiming": "przerwa {{gap}} s · maks. {{max}} s"
      },
      "status": {
        "enabled": "Włączone",
        "disabled": "Wyłączone",
        "default": "Używa domyślnych",
        "custom": "Własne czasy"
      },
      "override": {
        "edit": "Edytuj",
        "close": "Zamknij",
        "done": "Gotowe",
        "reset": "Przywróć domyślne",
        "policy": "Zasady",
        "defaultDescription": "Ten typ używa globalnych ustawień domyślnych: {{gap}} s do nowej sesji i {{max}} s maksymalnego czasu trwania sesji.",
        "disabledDescription": "Ten typ aktywności pozostaje dokładny i nie jest grupowany.",
        "modes": {
          "default": "Użyj domyślnych",
          "custom": "Własne",
          "disabled": "Wyłączone"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Wł.",
        "off": "Wył.",
        "action": "? Pomoc",
        "open": {
          "sos": "Otwórz SOS / Przymus",
          "mqtt_manager": "Otwórz Menedżer MQTT",
          "zones": "Otwórz Strefy",
          "modes": "Otwórz Tryby",
          "system": "Otwórz System",
          "devices": "Otwórz Urządzenia",
          "sensors": "Otwórz Czujniki",
          "alarm_card": "Otwórz Kartę alarmu",
          "esphome_manager": "Otwórz Menedżer ESPHome",
          "notifications": "Otwórz Powiadomienia"
        },
        "close": "Zamknij pomoc",
        "related": "Powiązane ustawienia",
        "currentSnapshot": "Podsumowanie bieżącej konfiguracji",
        "readOnly": "Ten przewodnik jest tylko do odczytu. Jego otwarcie nie zapisuje ani nie opóźnia zmian konfiguracji.",
        "contents": "Spis treści pomocy"
      },
      "users": {
        "snapshot": {
          "total": "Użytkownicy",
          "lockout": "Blokada kodu PIN",
          "enabled": "Włączeni użytkownicy",
          "temporary": "Harmonogramy dostępu tymczasowego"
        },
        "title": "Pomoc: Użytkownicy",
        "sections": {
          "troubleshooting": {
            "title": "Rozwiązywanie problemów",
            "bullet1": "Kod PIN odrzucony: sprawdź poprawny kod PIN użytkownika, okno tymczasowe i bieżący stan blokady.",
            "bullet3": "Brak odcisku palca lub RFID: upewnij się, że zarządzane urządzenie ESPHome i usługa rejestracji są dostępne.",
            "body": "Gdy dostęp jest odmawiany, sprawdź kolejno konto, harmonogram, rolę, poświadczenie, czytnik i stan blokady.",
            "bullet5": "Nieoczekiwany dostęp: najpierw wyłącz użytkownika, a następnie przejrzyj każde poświadczenie i niedawną aktywność, zanim cokolwiek włączysz ponownie.",
            "bullet2": "Tag zignorowany: sprawdź, czy rejestracja została ukończona, alias jest włączony, a skonfigurowany czytnik odebrał niezachowany (non-retained) skan.",
            "bullet4": "Akcja odrzucona po identyfikacji: poświadczenie zadziałało, ale rola użytkownika lub polityka dozwolonych akcji nie zezwoliła na żądaną akcję."
          },
          "testing": {
            "title": "Bezpieczne testowanie dostępu",
            "bullet1": "Upewnij się, że użytkownik jest włączony, a stan dostępu tymczasowego to Aktywny lub Bez ograniczeń.",
            "bullet4": "Po weryfikacji odwołaj poświadczenie testowe, jeśli nie jest przeznaczone do stałego użytku.",
            "bullet2": "Uzbrój tryb testowy o niskim ryzyku, a następnie sprawdź, czy oczekiwany użytkownik może rozbroić, jeśli pozwala na to jego rola.",
            "bullet3": "Testuj jedno poświadczenie naraz i sprawdź aktywność użytkownika lub diagnostykę pod kątem rozpoznanej tożsamości.",
            "warning": "Nie testuj blokady, przymusu ani SOS bez ostrzeżenia innych osób, które mogą otrzymać powiadomienia alarmowe.",
            "body": "Testuj nowych użytkowników i poświadczenia przy rozbrojonym alarmie i dostępnej innej metodzie rozbrojenia kontrolowanej przez administratora."
          },
          "roles": {
            "title": "Role i uprawnienia",
            "bullet2": "Użytkownik: uzbraja i rozbraja przez zatwierdzone ścieżki sterowania RUBISE.",
            "body": "Role Administrator, Użytkownik i Gość celowo mają różne uprawnienia. Profile administratora mogą zmieniać wszystkie ustawienia i otwierać konfigurację z aplikacji. Na co dzień przypisz profil Użytkownika.",
            "warning": "Wybierz najmniej uprzywilejowaną rolę, która nadal wspiera zwykłą rutynę tej osoby.",
            "bullet1": "Administrator: uzbraja, rozbraja, zmienia kody PIN i konfiguruje chronione ustawienia czasowe.",
            "bullet3": "Gość: tylko uzbraja. Gość nie może rozbrajać, chyba że rola lub implementacja zostanie zmieniona przyszłą, jawną polityką.",
            "example": "Przykład: domownik, który normalnie obsługuje alarm, używa roli Użytkownik. Krótkotrwały gość, który ma tylko zabezpieczyć posesję, może mieć rolę Gość."
          },
          "examples": {
            "title": "Typowe wzorce konfiguracji",
            "bullet3": "Krótka wizyta: rola Gość z ograniczonym oknem dostępu tymczasowego.",
            "body": "Buduj dostęp wokół osób i odpowiedzialności, a nie wokół urządzeń.",
            "bullet1": "Główny mieszkaniec: rola Użytkownik, unikalny kod PIN i opcjonalny osobisty tag lub odcisk palca.",
            "bullet2": "Opiekun systemu: rola Administrator z silnym kodem PIN używanym tylko do chronionej konfiguracji.",
            "bullet4": "Zgubiony tag: odwołaj lub usuń ten alias, a następnie zarejestruj zamiennik bez zmiany kodu PIN użytkownika.",
            "example": "Gdy poświadczenie zostanie zgubione, usuń tylko to poświadczenie, chyba że cały dostęp tej osoby ma wygasnąć."
          },
          "temporary": {
            "title": "Dostęp tymczasowy i wygasający",
            "bullet2": "Gdy dostęp tymczasowy jest włączony, czas zakończenia jest wymagany.",
            "bullet3": "Opcjonalne powiadomienia o rozpoczęciu, przed wygaśnięciem i o wygaśnięciu korzystają ze zwykłego routingu powiadomień.",
            "bullet1": "Czasy są przechowywane bezpiecznie i wyświetlane w skonfigurowanej strefie czasowej Home Assistant i formacie zegara RUBISE.",
            "example": "Przykład: utwórz Gościa, którego dostęp zaczyna się przed planowaną wizytą i wygasa wkrótce po niej. Przetestuj poświadczenie, gdy okno jest aktywne.",
            "body": "Dostęp tymczasowy dodaje użytkownikowi okno początku i końca bez tworzenia osobnego silnika alarmu. Przed oknem dostęp jest zaplanowany; w jego trakcie poświadczenia działają normalnie; po nim autoryzacja jest odrzucana."
          },
          "overview": {
            "title": "Jak działają użytkownicy i autoryzacja",
            "bullet1": "Używaj jednego użytkownika na osobę, aby aktywność i decyzje o dostępie były zrozumiałe.",
            "bullet3": "Zmiany chronionych ustawień użytkowników podlegają istniejącym zasadom Blokady konfiguracji.",
            "bullet2": "Używaj opisowych nazw, ale nigdy nie umieszczaj kodu PIN ani surowej wartości poświadczenia w nazwie ani etykiecie.",
            "body2": "Wyłączenie użytkownika odrzuca wszystkie powiązane z nim poświadczenia. Poświadczenie nigdy nie daje więcej uprawnień niż jego właściciel.",
            "body": "Użytkownik RUBISE reprezentuje jedną osobę lub tożsamość dostępu. Rola określa, jakie akcje alarmu są dozwolone, a kod PIN, tag, poświadczenie RFID lub odcisk palca potwierdza, który użytkownik żąda akcji."
          },
          "lockout": {
            "title": "Blokada kodu PIN i nieudane próby",
            "bullet3": "Odrzucenie przez czytnik poświadczeń jest liczone osobno od niepowodzeń kodu PIN.",
            "bullet1": "Udane uwierzytelnienie kodem PIN zeruje zgromadzony stan eskalacji blokady.",
            "bullet2": "Puste lub nieprawidłowe ustawienia liczbowe są odrzucane, zamiast po cichu zastępować zapisane wartości.",
            "warning": "Nie wyłączaj blokady tylko po to, by ułatwić testowanie. Użyj dedykowanego użytkownika testowego i potwierdź zapisany kod PIN.",
            "body": "Blokada kodu PIN spowalnia powtarzane błędne próby wpisania kodu PIN. Po przekroczeniu skonfigurowanego progu niepowodzeń RUBISE blokuje uwierzytelnianie kodem PIN na czas początkowy; kolejne blokady wydłużają się według mnożnika eskalacji."
          },
          "credentials": {
            "title": "Kody PIN, tagi, RFID i odciski palców",
            "bullet2": "Rejestracja RFID i odcisku palca korzysta z wybranego zarządzanego panelu ESPHome, jeśli jest obsługiwana.",
            "warning": "Przed zaakceptowaniem nowego poświadczenia sprawdź czytnik i użytkownika widocznych w panelu rejestracji.",
            "bullet1": "Rejestracja tagu wymaga oczekiwanego czytnika i zgodnych skanów weryfikacyjnych przed potwierdzeniem.",
            "bullet3": "Wyłączenie lub odwołanie jednego poświadczenia nie wyłącza automatycznie użytkownika ani jego pozostałych poświadczeń.",
            "bullet4": "Nieznane czytniki, nieznane poświadczenia i odrzucone zachowane (retained) skany MQTT nie liczą się jako nieudane próby kodu PIN.",
            "example": "Przykład: jeden użytkownik może mieć kod PIN do klawiatury i alias tagu do czytnika na ścianie. Oba prowadzą do tych samych uprawnień i tożsamości aktywności użytkownika.",
            "body": "Kod PIN jest weryfikowany przez RUBISE i po zapisaniu nigdy nie jest pokazywany. Tagi i poświadczenia sprzętowe są przechowywane jako chronione tożsamości lub zamaskowane aliasy, a nie jako surowe wartości."
          }
        },
        "intro": "Poznaj role, kody PIN, dostęp tymczasowy i poświadczenia, które identyfikują osoby w RUBISE Home Alarm.",
        "safetyNote": "Poświadczenia autoryzują akcje alarmu. Gdy dostęp ma zostać zakończony, natychmiast wyłącz konto lub poświadczenie; nie udostępniaj kodów PIN administratora."
      },
      "modes": {
        "title": "Pomoc: Tryby",
        "snapshot": {
          "zones": "Nazwane strefy",
          "enabled": "Włączone tryby",
          "sensors": "Znane czujniki",
          "total": "Obsługiwane tryby"
        },
        "sections": {
          "troubleshooting": {
            "title": "Rozwiązywanie problemów",
            "bullet3": "Złe opóźnienie: sprawdź nadpisanie dla strefy przed opóźnieniem wejścia dla całego trybu.",
            "bullet5": "Nowa strefa nieoczekiwanie aktywna: zapisz jawne ustawienie strefy w każdym dotkniętym trybie.",
            "body": "Gdy tryb zachowuje się nieoczekiwanie, porównaj warstwy: czujnik, strefę, wykluczenie i czas.",
            "bullet4": "Alarm nieoczekiwanie wyzerowany: sprawdź, czy włączono automatyczne zerowanie wyzwolenia, i jego czas trwania.",
            "bullet1": "Brak trybu: upewnij się, że jest włączony; ukryte wyłączone tryby mogą też być wykluczone ustawieniami interfejsu.",
            "bullet2": "Czujnik nie wyzwolił: upewnij się, że czujnik jest włączony, nie jest tylko do alertów, nie jest wykluczony i należy do aktywnej strefy."
          },
          "testing": {
            "title": "Bezpieczne testowanie trybu",
            "bullet4": "Rozbrój podczas opóźnienia wejścia i potwierdź, że nie następuje zdarzenie Wyzwolony.",
            "bullet1": "Upewnij się, że tryb jest włączony, i zanotuj jego opóźnienia wyjścia, wejścia oraz dla poszczególnych stref.",
            "warning": "Ostrzeż domowników i wyłącz akcje syren, gdy potrzebny jest cichy test.",
            "body": "Użyj kontrolowanego przejścia z dostępnymi powiadomieniami i znanym poświadczeniem do rozbrojenia.",
            "bullet2": "Uzbrój tryb i sprawdź, czy odliczanie Uzbrajania kończy się, zanim pojawi się stan chroniony.",
            "bullet3": "Aktywuj po jednym czujniku z każdej aktywnej strefy i potwierdź oczekiwane zachowanie Oczekiwanie lub Wyzwolony.",
            "bullet5": "Przejrzyj Historię alarmu i Historię powiadomień pod kątem osobnych zdarzeń cyklu życia: opóźnienia wejścia i wyzwolenia."
          },
          "overview": {
            "title": "Co kontroluje tryb uzbrojenia",
            "bullet1": "Wyłączone tryby pozostają skonfigurowane, ale nie mogą rozpocząć nowego przejścia do uzbrojenia.",
            "bullet3": "Alarm, który jest już uzbrojony, trzeba rozbroić, zanim będzie można wybrać inny tryb.",
            "bullet2": "Zerowe opóźnienie wyjścia uzbraja natychmiast; dodatnie opóźnienie najpierw przechodzi do stanu Uzbrajanie.",
            "body2": "Stały techniczny klucz trybu nie zmienia się po dostosowaniu etykiety, więc automatyzacje i zapisane odwołania pozostają zgodne.",
            "body": "Tryb uzbrojenia to zapisana polityka ochrony. Kontroluje, czy tryb jest dostępny, jego etykietę, które strefy uczestniczą, które czujniki są wykluczone oraz jak działają opóźnienia wyjścia, wejścia i wyzwolenia."
          },
          "zones": {
            "title": "Strefy i wykluczenia czujników",
            "bullet4": "Wykluczenie czujnika nadpisuje jego aktywną strefę w tym trybie.",
            "bullet3": "Wyłączenie strefy uniemożliwia jej czujnikom wyzwalanie tego trybu.",
            "bullet2": "Nieprzypisane to prawdziwa grupa zasad dla czujników, które nie należą do nazwanej strefy.",
            "bullet1": "Strefa, której nie ma jeszcze w starszej konfiguracji trybu, jest domyślnie traktowana jako aktywna.",
            "warning": "Po dodaniu, przeniesieniu, zmianie nazwy lub usunięciu stref otwórz każdy włączony tryb i sprawdź członkostwo stref oraz opóźnienia.",
            "body": "Strefy to szerokie grupy ochrony. Wykluczenia czujników to wąskie wyjątki w jednym trybie. Używaj stref do normalnej struktury, a wykluczeń tylko dla celowych różnic między czujnikami."
          },
          "examples": {
            "title": "Przykłady trybów i przypadki brzegowe",
            "bullet3": "Noc: wybrane czujniki ruchu na dole wykluczone, a zewnętrzne otwarcia pozostają aktywne.",
            "bullet1": "W domu: wejście i obwód aktywne, ruch we wnętrzu nieaktywny, drzwi wejściowe z opóźnieniem.",
            "bullet2": "Poza domem: wejście, obwód i wnętrze aktywne, z wystarczającym czasem wyjścia, by bezpiecznie wyjść.",
            "body": "Traktuj każdy tryb jako niezależną listę kontrolną, zamiast zakładać, że jeden tryb dziedziczy z innego.",
            "bullet4": "Otwarty czujnik przy uzbrajaniu: zwykła walidacja uzbrojenia może zablokować lub zgłosić ten stan zgodnie z bieżącą polityką.",
            "example": "Czujnik przeniesiony do nowej strefy może stać się aktywny w trybach, w których ta strefa nie ma jeszcze zapisanego ustawienia. Przejrzyj tryb, zamiast polegać na dawnym przypisaniu do strefy."
          },
          "evaluation": {
            "title": "Jak oceniane są zdarzenia czujników",
            "bullet2": "Czujnik wymieniony w wykluczeniach trybu jest w tym trybie ignorowany.",
            "bullet1": "Zarządzany czujnik musi być włączony i uprawniony do wyzwalania alarmu.",
            "bullet5": "Zdublowane lub późniejsze zdarzenie nie może ominąć kanonicznych reguł stanu alarmu.",
            "bullet3": "Nazwana strefa czujnika, albo Nieprzypisane, gdy jej nie ma, musi być aktywna w trybie.",
            "bullet4": "Stosowane jest nadpisanie czasu strefy; w przeciwnym razie używane są typ wyzwolenia trybu i opóźnienie wejścia.",
            "body": "RUBISE ocenia zarządzane zdarzenie czujnika w ustalonej kolejności, zanim rozpocznie opóźnienie wejścia lub wyzwolenie.",
            "example": "Przykład: włączony czujnik drzwi w aktywnej strefie Wejście z 30-sekundowym własnym opóźnieniem strefy wchodzi w stan Oczekiwanie na 30 sekund, nawet jeśli domyślnie tryb jest natychmiastowy."
          },
          "settings": {
            "title": "Etykiety, opóźnienia i zachowanie wyzwolenia",
            "bullet1": "Zachowanie natychmiastowego wyzwolenia nie stosuje ostrzeżenia przy wejściu dla danej strefy.",
            "bullet3": "Przy wyłączonym automatycznym zerowaniu stan Wyzwolony pozostaje aktywny do autoryzowanego rozbrojenia.",
            "bullet4": "Czas dla poszczególnych stref może używać domyślnej wartości trybu, wymusić zachowanie natychmiastowe lub określić własne opóźnienie.",
            "bullet2": "Zachowanie z opóźnieniem wejścia zaczyna od stanu Oczekiwanie, a wyzwala alarm tylko wtedy, gdy nie zostanie on rozbrojony na czas.",
            "warning": "Krótkie opóźnienie wejścia skraca czas reakcji. Długie opóźnienie zostawia więcej czasu, zanim alarm w pełni się wyzwoli.",
            "body": "Opóźnienie wyjścia określa, jak długo czeka uzbrajanie. Opóźnienie wejścia określa okres ostrzeżenia, zanim chronione zdarzenie stanie się wyzwoleniem. Czas trwania alarmu ma zastosowanie tylko wtedy, gdy włączono automatyczne zerowanie wyzwolenia."
          },
          "types": {
            "title": "W domu, Poza domem, Noc, Urlop i Niestandardowe pominięcie",
            "bullet3": "Uzbrój (noc) można dostosować do stref sypialnych i zachowania wejścia w nocy.",
            "warning": "Nazwy trybów są tylko wskazówką. Sprawdź aktywne strefy pokazane na każdej karcie trybu.",
            "bullet4": "Uzbrój (urlop) może stosować ostrzejszą lub dłuższą ochronę pustej posesji.",
            "bullet1": "Uzbrój (w domu) zwykle chroni wejścia i czujniki obwodu, gdy ludzie pozostają w środku.",
            "bullet5": "Uzbrój (niestandardowe pominięcie) to dodatkowa, jawna polityka, a nie automatyczny wyjątek tymczasowy.",
            "bullet2": "Uzbrój (poza domem) zwykle obejmuje także czujniki ruchu we wnętrzu, oprócz wejść i czujników obwodu.",
            "body": "RUBISE obsługuje pięć stałych trybów: Uzbrój (w domu), Uzbrój (poza domem), Uzbrój (noc), Uzbrój (urlop) i Uzbrój (niestandardowe pominięcie). Ich nazwy opisują zamierzone użycie, ale rzeczywista ochrona wynika z zapisanej konfiguracji stref i czasów."
          }
        },
        "intro": "Dowiedz się, jak każdy tryb uzbrojenia wybiera strefy, opóźnienia i wyjątki czujników, zanim alarm może się wyzwolić.",
        "safetyNote": "Zmiany trybów wpływają na przyszłe decyzje o uzbrajaniu i wyzwoleniu. Testuj zmiany przy rozbrojonym systemie i sprawdź każde chronione wejście, zanim na nich polegasz."
      },
      "zones": {
        "title": "Pomoc: Strefy",
        "snapshot": {
          "named": "Nazwane strefy",
          "empty": "Puste strefy",
          "assigned": "Przypisane czujniki",
          "unassigned": "Nieprzypisane czujniki"
        },
        "sections": {
          "overview": {
            "title": "Co robią strefy",
            "bullet2": "Strefa może być pusta, gdy urządzenia są planowane lub wymieniane.",
            "bullet3": "Alerty czujników i źródła tylko do alertów są oddzielone od zwykłej oceny wyzwalania stref.",
            "body2": "Nazwy stref są dla ludzi; RUBISE zachowuje stabilny wewnętrzny klucz strefy po zmianie nazwy istniejącej strefy.",
            "bullet1": "Używaj stref odpowiadających zachowaniu ochrony, takich jak Wejście, Obwód, Wnętrze albo piętro lub obszar.",
            "body": "Strefa grupuje zarządzane czujniki alarmowe, aby każdy tryb mógł włączyć grupę i zastosować jedną zasadę czasu. Czujnik może należeć do więcej niż jednej nazwanej strefy."
          },
          "troubleshooting": {
            "title": "Rozwiązywanie problemów",
            "bullet1": "Brak czujnika: sprawdź, czy istnieje i jest włączony w Czujnikach, zanim go przypiszesz.",
            "bullet5": "Nazwy wyglądające na zduplikowane: przed zmianą członkostwa porównaj identyfikatory czujników zarządzanych w Czujnikach.",
            "bullet3": "Usunięta strefa nadal wpływa na podsumowanie trybu: otwórz i zapisz tryb, aby usunąć lub zastąpić nieaktualne odwołania do czasu.",
            "bullet4": "Czujnik wyzwala się, choć uważano go za niechroniony: sprawdź zasadę strefy docelowej lub Nieprzypisanych oraz wyłączenia w trybach.",
            "bullet2": "Czujnik podlega kilku zasadom: sprawdź wszystkie jego członkostwa w zwykłych strefach i aktywne strefy w bieżącym trybie.",
            "body": "Gdy czujnik podlega niewłaściwej zasadzie, zacznij od jego identyfikatora czujnika zarządzanego, sprawdź każdą zwykłą strefę, która go zawiera, a potem które z tych stref są aktywne w trybie."
          },
          "unassigned": {
            "title": "Nieprzypisane czujniki",
            "bullet1": "Każdy tryb może niezależnie chronić lub ignorować Nieprzypisane.",
            "bullet2": "Po usunięciu nazwanej strefy jej czujniki bez innej strefy automatycznie trafiają do Nieprzypisanych.",
            "bullet3": "Nowe czujniki pozostają Nieprzypisane, dopóki celowo nie umieścisz ich w nazwanej strefie.",
            "warning": "Nie zakładaj, że nieprzypisany czujnik jest ignorowany. Domyślna zasada trybu może chronić Nieprzypisane.",
            "body": "Nieprzypisane to obliczana grupa zarządzanych czujników, które nie należą do żadnej nazwanej strefy. To nie jest zapisana strefa, którą można zmienić lub usunąć."
          },
          "testing": {
            "title": "Bezpieczne testowanie zmian stref",
            "bullet1": "Rozwiń każdą strefę i sprawdź, czy zawiera oczekiwane czujniki.",
            "bullet3": "Otwórz każdy włączony tryb i sprawdź aktywne strefy oraz opóźnienia dla stref.",
            "bullet2": "Sprawdź listę Nieprzypisanych pod kątem czujników przeniesionych przez usunięcie lub niepełną edycję.",
            "bullet4": "Uzbrój kontrolowany tryb testowy i aktywuj jeden reprezentatywny czujnik w każdej zmienionej strefie.",
            "bullet5": "Sprawdź oczekiwane opóźnienie wejścia lub natychmiastowe wyzwolenie, a potem rozbrój upoważnionym poświadczeniem.",
            "body": "Po edycji stref sprawdź wynikową zasadę na stronach Strefy i Tryby, zanim zaczniesz normalnie uzbrajać."
          },
          "membership": {
            "title": "Dodawanie, zmiana nazwy, przenoszenie i usuwanie",
            "bullet3": "Usunięcie usuwa nazwaną strefę. Czujniki bez innej strefy stają się Nieprzypisane.",
            "bullet1": "Zmiana nazwy zachowuje istniejący wewnętrzny klucz strefy i członkostwo czujników.",
            "bullet4": "Usunięcie strefy nie usuwa jej czujników ani historii ich aktywności.",
            "bullet2": "Przeniesienie czujnika zmienia, jaka zasada strefy i jakie opóźnienie dla strefy obowiązują przy przyszłych zdarzeniach.",
            "warning": "Obecne usuwanie nie przepisuje automatycznie każdego zapisanego odwołania do opóźnienia w trybie. Po usunięciu sprawdź i zapisz dotknięte tryby.",
            "body": "Dodając lub edytując strefę, określasz, które czujniki zawiera. Wybrane czujniki pozostają też w innych nazwanych strefach, do których należą."
          },
          "modeImpact": {
            "title": "Jak zmiany stref wpływają na tryby",
            "bullet3": "Strefa ze zmienioną nazwą zachowuje swoją zasadę, bo wewnętrzny klucz się nie zmienił.",
            "bullet2": "Nowo utworzona strefa bez jawnego starszego ustawienia trybu jest traktowana jako aktywna.",
            "bullet4": "Usunięta strefa znika z interfejsu Stref; jej czujniki bez innej strefy podlegają zasadzie Nieprzypisanych.",
            "bullet1": "Czujnik przeniesiony do innej strefy od razu podlega zasadzie trybu strefy docelowej.",
            "example": "Przykład: przeniesienie wewnętrznego czujnika ruchu do strefy Wejście może nadać mu opóźnienie wejścia w trybie Poza domem, jeśli Wejście ma opóźnione nadpisanie.",
            "body": "Tryby przechowują wybory aktywnych stref i opcjonalne opóźnienia według stabilnego klucza strefy. Zmiana członkostwa może więc zmienić ochronę bez zmiany samej karty trybu."
          },
          "behavior": {
            "title": "Zawsze aktywna i potwierdzenie przez dwa czujniki",
            "body": "Każda strefa ma dwa opcjonalne zachowania w sekcji Zachowanie strefy w oknie strefy.",
            "bullet1": "Zawsze aktywna (24 h): czujniki strefy wyzwalają alarm natychmiast w każdym stanie, także Rozbrojony oraz podczas opóźnień wyjścia lub wejścia. Żaden tryb, wyjątek ani pominięcie otwartego czujnika nie może ich uciszyć.",
            "bullet2": "Używaj Zawsze aktywna dla czujników gazu, wody lub sabotażu, które muszą uruchomić syrenę. Bez tego te czujniki wysyłają tylko swój Alert czujnika, gdy alarm jest rozbrojony.",
            "bullet3": "Wymaga drugiego czujnika: pojedyncze zadziałanie nie wyzwala alarmu. W oknie czasu (od 10 do 600 sekund) musi też zadziałać inny czujnik w tej samej strefie. Niepotwierdzone zadziałanie jest tylko zapisywane w historii.",
            "bullet4": "Potwierdzenie wymaga co najmniej dwóch czujników i nie można go łączyć z opcją Zawsze aktywna. Czujnik, który należy też do strefy bez potwierdzenia, nadal wyzwala alarm samodzielnie.",
            "warning": "Strefa Zawsze aktywna uruchamia alarm dniem i nocą, także gdy jesteś w domu i alarm jest rozbrojony. Pojedynczy kontaktron drzwi w strefie z potwierdzeniem nigdy sam nie wyzwoli alarmu."
          },
          "examples": {
            "title": "Praktyczne układy i przypadki brzegowe",
            "bullet1": "Wejście: drzwi używane do zwykłego przyjścia, często z opóźnieniem wejścia.",
            "bullet2": "Obwód: okna i zewnętrzne otwory, które mogą wyzwalać natychmiast.",
            "bullet3": "Wnętrze: czujniki ruchu zwykle aktywne w trybie Poza domem i nieaktywne w trybie W domu.",
            "bullet4": "Nieprzypisane: tymczasowe miejsce, które i tak trzeba sprawdzić w każdym trybie.",
            "body": "Wybieraj niewielką liczbę stref opartych na zachowaniu zamiast wielu pomieszczeń o identycznych zasadach.",
            "example": "Jeśli jedno okno wymaga innego zachowania niż reszta Obwodu, użyj wyłączenia czujnika w trybie albo odrębnej strefy, tylko gdy różnica jest zamierzona i utrzymywana."
          }
        },
        "intro": "Uporządkuj czujniki zarządzane w nazwane grupy ochrony i zrozum, jak zmiany stref wpływają na uzbrojone tryby.",
        "safetyNote": "Strefy porządkują decyzje alarmu; nie zastępują włączenia czujników, wyłączeń w trybach ani czasu dla poszczególnych trybów.",
        "modeReviewWarning": "Ważne: po każdej zmianie członkostwa, nazwy lub usunięciu strefy sprawdź każdy włączony tryb. Zasada dla nowej lub nieprzypisanej strefy może być domyślnie aktywna, a odwołania do czasu usuniętej strefy mogą pozostać w zapisanych danych trybu do czasu jego aktualizacji."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Ostrzeżenie",
          "critical": "Krytyczne",
          "emergency": "Alarmowe"
        },
        "snapshot": {
          "total": "Reguły",
          "enabled": "Włączone reguły",
          "recent": "Ostatnie alerty",
          "disabled": "Wyłączone reguły",
          "scheduled": "Reguły z harmonogramem",
          "severity": "Domyślna ważność"
        },
        "related": {
          "rules": "Otwórz Reguły",
          "zones": "Otwórz Strefy",
          "sensors": "Otwórz Czujniki",
          "recent": "Otwórz Ostatnie alerty",
          "notifications": "Otwórz Powiadomienia",
          "messageEditor": "Otwórz Edytor wiadomości",
          "settings": "Otwórz ustawienia Alertów czujników",
          "history": "Otwórz Historię powiadomień"
        },
        "sections": {
          "tutorials": {
            "title": "12. Samouczki",
            "bullet1": "Sprawdź, czy Test pojawia się w Historii powiadomień.",
            "bullet3": "Powtórz w trakcie przerwy i sprawdź, że drugi alert nie jest wysyłany.",
            "bullet4": "Użyj krótkiego tymczasowego okna harmonogramu, aby sprawdzić zachowanie wewnątrz i poza nim.",
            "bullet2": "Sprawdź, czy prawdziwa aktywacja pojawia się zarówno w Historii powiadomień, jak i w Ostatnich alertach.",
            "example": "Dla czujnika skrzynki pocztowej wybierz źródło kontaktowe, ważność Info, Zawsze, jedno osobiste urządzenie i wyłączone powiadomienie o powrocie do normy.",
            "body": "Zacznij od jednego źródła o niskim ryzyku i jednego znanego urządzenia. Zapisz regułę Info o ustawieniu Zawsze z krótką przerwą, użyj Testuj, a potem wykonaj jedną prawdziwą aktywację przy rozbrojonym alarmie."
          },
          "edgeCases": {
            "title": "14. Przypadki brzegowe",
            "bullet1": "Wyłączone lub niedostępne źródła nie generują alertu ani nie zmieniają stanu alarmu.",
            "bullet2": "Zmiany członkostwa w strefach działają w czasie działania; puste lub usunięte strefy nie mogą się wyzwolić.",
            "bullet3": "Usunięte miejsce docelowe lub pusta grupa mogą nie pozostawić żadnego włączonego miejsca docelowego, więc wysłanie nie jest deklarowane.",
            "warning": "Uzbrojony alarm może niezależnie przetwarzać to samo źródło według zwykłej zasady trybu.",
            "bullet4": "Niepowodzenie powiadomienia nigdy nie zmienia stanu alarmu, a pozostałe ustalone urządzenia są nadal próbowane po kolei.",
            "bullet5": "Reguły, ustawienia, Ostatnie alerty i znaczniki czasu przerwy są zapisywane w magazynie Alertów czujników; czyszczenie według okresu przechowywania nadal obowiązuje.",
            "body": "Zdarzenia czujników zarządzanych są oceniane jako aktywność; jawne zdarzenia nieaktywne i stany nieaktywne są ignorowane. Czujniki binarne Home Assistant wyzwalają się tylko przy rzeczywistym przejściu z wartości nieaktywnej na skonfigurowaną wartość aktywną, a nie w sposób ciągły, gdy są aktywne."
          },
          "events": {
            "title": "11. Zdarzenia Home Assistant",
            "warning": "Unikaj pętli automatyzacji, które wielokrotnie zmieniają to samo źródło. Dodaj warunki i odpowiednią przerwę.",
            "bullet2": "Jest przeznaczone do zaawansowanych automatyzacji Home Assistant. Aby uruchamiać akcje z samego RUBISE, powiąż regułę z reakcją alarmu; Alerty czujników nie uruchamiają żadnych innych akcji.",
            "bullet1": "Zdarzenie zawiera oczyszczone metadane reguły, źródła, czujnika, strefy, ważności, harmonogramu i miejsc docelowych, jeśli są dostępne.",
            "body": "Gdy włączone są globalne publikowanie zdarzeń i opcja zdarzenia reguły, RUBISE wywołuje rubise_home_alarm_sensor_alert po zapisaniu kwalifikującego się alertu."
          },
          "uses": {
            "title": "13. Typowe zastosowania",
            "bullet4": "Brama: kontaktron, Zawsze, przerwa 30 sekund.",
            "bullet3": "Szafka z lekami: kontaktron, Zawsze, urządzenie opiekuna, Ostrzeżenie.",
            "bullet1": "Szopa: ruch, Zawsze, urządzenie właściciela, Ostrzeżenie, przerwa 5 minut.",
            "bullet2": "Wolnostojący garaż: strefa, 22:00-07:00, grupa ochrony, Ostrzeżenie, przerwa 2 minuty.",
            "bullet5": "Drzwi zamrażarki: czujnik binarny z szablonu, który aktywuje się dopiero po żądanym czasie otwarcia.",
            "body": "Wybierz ważność i przerwę zgodnie z kosztem powtarzającej się aktywności, a nie z ważnością nazwy pomieszczenia."
          },
          "recent": {
            "title": "9. Ostatnie alerty",
            "bullet1": "To nie jest Historia alarmu, Historia powiadomień ani trwały magazyn audytu.",
            "bullet2": "Liczba dni przechowywania i maksymalna liczba wpisów są ustawiane w Ustawieniach i czyszczone automatycznie.",
            "bullet3": "Wyczyść ostatnie alerty usuwa tylko tę listę, a nie reguły, czujniki, znaczniki czasu przerwy, Historię alarmu ani Historię powiadomień.",
            "body": "Ostatnie alerty to krótka lista czasu działania rzeczywistych wyzwoleń Alertów czujników, które przeszły dopasowanie źródła, harmonogram, przerwę i ustalenie miejsc docelowych. Może pokazywać regułę, źródło, strefę, ważność, podsumowanie miejsc docelowych i czas."
          },
          "testing": {
            "title": "15. Bezpieczne testowanie",
            "bullet1": "Użyj jednego urządzenia testowego i ważności Info lub Ostrzeżenie.",
            "bullet4": "Przetestuj harmonogram nocny blisko jego początku, północy i końca.",
            "bullet3": "Powtórz w trakcie przerwy i po niej, aby sprawdzić granice blokowania.",
            "bullet2": "Przy rozbrojonym alarmie aktywuj źródło i sprawdź, że główny alarm pozostaje Rozbrojony.",
            "bullet5": "Testuj współdziałanie z uzbrojonym alarmem dopiero po sprawdzeniu syren, eskalacji, reakcji i niezawodnej metody rozbrojenia.",
            "warning": "Przed testowaniem zachowania Krytyczne, Alarmowe lub uzbrojonego alarmu uprzedź osoby, które mogą otrzymać powiadomienia bezpieczeństwa.",
            "body": "Najpierw przetestuj trasę, potem prawdziwą aktywację, przerwę, harmonogram i na końcu współdziałanie z alarmem w kontrolowanym środowisku."
          },
          "creating": {
            "title": "4. Tworzenie reguły",
            "bullet2": "Wybierz ważność: Info, Ostrzeżenie, Krytyczne lub Alarmowe.",
            "bullet1": "Wybierz jedno lub więcej włączonych urządzeń powiadomień albo grup.",
            "bullet3": "Wybierz Zawsze, Według harmonogramu lub Wyłączona i ustaw przerwę między alertami.",
            "bullet4": "Opcjonalne ustawienia to zdarzenie Home Assistant oraz umieszczenie tylko jako alert, jeśli typ źródła je obsługuje.",
            "bullet5": "Zapisz, a potem użyj Testuj, aby sprawdzić trasę i wygląd wiadomości bez symulowania zmiany stanu czujnika.",
            "example": "Wyraźna nazwa, taka jak Aktywność w szopie, łatwiej się diagnozuje niż model urządzenia czy wewnętrzny identyfikator encji.",
            "body": "Otwórz Reguły, wybierz Dodaj regułę alertu, nadaj jej nazwę odpowiadającą celowi, a następnie wybierz Czujnik zarządzany, Czujnik binarny Home Assistant lub Strefa i wskaż dokładne źródła."
          },
          "troubleshooting": {
            "title": "16. Rozwiązywanie problemów",
            "bullet4": "Zły czas: sprawdź strefę czasową Home Assistant, jego ustawienie formatu 12/24 godziny i dzień rozpoczęcia okna nocnego.",
            "bullet5": "Reguła strefy przestała działać: sprawdź, czy strefa nadal istnieje i zawiera włączone czujniki.",
            "bullet2": "Brak wpisu w Ostatnich alertach: zdarzenie nie przeszło dopasowania, harmonogramu, przerwy lub ustalenia miejsc docelowych.",
            "bullet6": "Brak zdarzenia HA: włącz zarówno globalne zdarzenia Alertów czujników, jak i opcję zdarzenia reguły.",
            "bullet1": "Jest wpis w Ostatnich alertach, ale brak powiadomienia na telefonie: sprawdź Historię powiadomień i zachowanie wysyłania urządzenia.",
            "bullet3": "Zbyt wiele alertów: wydłuż przerwę, zawęź harmonogram albo użyj czujnika binarnego z szablonu uwzględniającego czas trwania.",
            "body": "Jeśli Test działa, a prawdziwa aktywność nie, sprawdź w tej kolejności: globalne włączenie, regułę, przejście stanu źródła, harmonogram, przerwę, włączenie źródła, bieżące członkostwo w strefie i dostępność miejsc docelowych."
          },
          "alertOnly": {
            "title": "8. Czujniki tylko do alertów",
            "bullet3": "Przeniesienie czujnika zmienia jego zwykłe zachowanie w trybach i strefach.",
            "bullet1": "Tryb tylko do alertów to sposób organizacji czujników, a nie przełącznik powiadomień.",
            "warning": "Przed potwierdzeniem przeniesienia do trybu tylko do alertów sprawdź Tryby i członkostwo w strefach.",
            "bullet2": "Nie dotyczy reguł czujników binarnych Home Assistant ani bezpośrednio reguł stref.",
            "body": "Obsługiwane reguły czujników zarządzanych mogą przenosić czujniki do dedykowanego obszaru tylko do alertów. Czujnik pozostaje włączony dla Alertów czujników, ale nie wyzwala głównego alarmu przez to przypisanie do strefy."
          },
          "targets": {
            "title": "5. Miejsca docelowe i ważność",
            "bullet1": "Info nadaje się do rutynowej aktywności.",
            "bullet2": "Ostrzeżenie dotyczy aktywności wymagającej uwagi.",
            "bullet3": "Krytyczne i Alarmowe mogą wybierać mocniejsze zachowanie urządzenia i należy ich używać rozważnie.",
            "bullet4": "Historia powiadomień zapisuje rzeczywiste próby wysłania do poszczególnych urządzeń; Ostatnie alerty to tylko lista wyzwoleń Alertów czujników.",
            "warning": "Rutynowy ruch o ważności Krytyczne lub Alarmowe może uruchomić dźwięk lub nadpisanie głośności skonfigurowane dla danego urządzenia.",
            "body": "Reguła rozwiązuje wybrane grupy i urządzenia do aktualnie włączonych urządzeń powiadomień. Grupy używają swojego bieżącego składu. Jeśli nie da się wskazać żadnego włączonego miejsca docelowego, RUBISE nie wysyła powiadomienia i nie tworzy udanego wpisu w Ostatnich alertach."
          },
          "overview": {
            "title": "1. Co robią Alerty czujników",
            "bullet1": "Nie uzbrajają ani nie rozbrajają alarmu.",
            "bullet2": "Nie przechodzą w stan Opóźnienie wejścia ani Wyzwolony.",
            "bullet3": "Nie aktywują syren, reakcji alarmu ani Przepisów.",
            "bullet4": "Nadal obowiązują ustawienia wysyłania urządzeń powiadomień i zachowanie Edytora wiadomości.",
            "body2": "Po próbie rzeczywistego wysłania RUBISE zapisuje oczyszczony wpis w Ostatnich alertach i może wywołać opcjonalne zdarzenie Home Assistant.",
            "example": "Używaj Alertów czujników dla szopy, bramy, skrzynki pocztowej, szafki, drzwi zamrażarki, warsztatu, pomieszczenia gospodarczego lub innej aktywności, o której warto wiedzieć, bez traktowania jej jako włamania.",
            "body": "Alerty czujników powiadamiają, gdy wybrane binarne źródła aktywności staną się aktywne, nawet przy rozbrojonym RUBISE Home Alarm. Pasująca reguła przed wysłaniem sprawdza swój harmonogram, przerwę między alertami dla każdego źródła i włączone miejsca docelowe powiadomień."
          },
          "sources": {
            "title": "3. Źródła i typy reguł",
            "bullet2": "Reguły stref przechowują identyfikatory stref i ustalają bieżące członkostwo w czasie działania.",
            "bullet3": "Przeniesienie czujnika do wybranej strefy lub z niej zmienia to, co obserwuje jej reguła strefy.",
            "bullet4": "Pusta, usunięta lub nieprawidłowa strefa nie może wygenerować alertu i wymaga przeglądu konfiguracji.",
            "bullet1": "Encje liczbowe nie są obserwowane bezpośrednio; najpierw utwórz w Home Assistant czujnik binarny typu próg lub szablon.",
            "example": "Temperatura zamrażarki powyżej limitu: czujnik liczbowy -> czujnik binarny Home Assistant typu próg -> reguła Alertów czujników.",
            "body": "Reguły czujników zarządzanych obserwują źródła zarządzane przez RUBISE, w tym obsługiwane czujniki RF Bridge, MQTT, ESPHome, Home Assistant oraz niestandardowe. Reguły czujników binarnych Home Assistant obserwują wybrane encje binary_sensor. Reguły stref obserwują bieżących członków wybranych stref RUBISE."
          },
          "settings": {
            "title": "10. Ustawienia Alertów czujników",
            "bullet2": "Wartości domyślne uzupełniają nowe lub niekompletne wartości reguł; nie zmieniają głównych trybów alarmu.",
            "bullet3": "Te ustawienia nie zmieniają opóźnienia wejścia, przypomnień o wyzwoleniu, syren ani reguł powiadomień alarmowych.",
            "bullet1": "Miejsca docelowe, ważność, przerwa, harmonogram i ustawienia zdarzeń zapisane w regule mają pierwszeństwo.",
            "body": "Ustawienia zawierają wartości domyślne Alertów czujników i limity listy czasu działania: domyślną grupę, ważność, przerwę, automatyczny czas Home Assistant, zasadę zdarzeń Home Assistant oraz przechowywanie Ostatnich alertów i maksymalną liczbę wpisów."
          },
          "schedules": {
            "title": "6. Harmonogramy i okna czasowe",
            "example": "Wolnostojący garaż: dni robocze 22:00-06:00 i weekendy 23:00-08:00.",
            "bullet1": "Wiele okien może obejmować różne okresy dni roboczych i weekendów.",
            "bullet3": "Zmiany czasu letniego zgodnie z danymi stref czasowych dostarczonymi przez Home Assistant.",
            "bullet2": "Automatycznie używana jest bieżąca strefa czasowa Home Assistant; nieprawidłowa strefa czasowa platformy bezpiecznie przechodzi w czasie działania na UTC.",
            "body2": "Okno nocne, takie jak poniedziałek 22:00 do 06:00, zaczyna się w poniedziałek wieczorem i trwa do wtorku rano. Wybrany dzień jest dniem rozpoczęcia.",
            "body": "Zawsze dopuszcza aktywność w dowolnym czasie. Według harmonogramu dopuszcza aktywność tylko w jednym z zapisanych okien. Wyłączona zachowuje regułę, ale nigdy nie pozwala jej zadziałać."
          },
          "limits": {
            "title": "17. Ograniczenia i automatyzacje Home Assistant",
            "bullet2": "Do dowolnych usług, skryptów, ponowień, rozgałęzień lub sterowania urządzeniami użyj automatyzacji Home Assistant.",
            "bullet3": "Do stanu włamania, opóźnienia wejścia, syren, reakcji, przypomnień i eskalacji użyj głównego alarmu.",
            "bullet1": "Dla wartości liczbowych, czasów trwania lub warunków złożonych użyj w Home Assistant czujnika binarnego typu próg lub szablon.",
            "bullet4": "Zachowaj Alerty czujników do zwięzłej informacji o aktywności z przewidywalnymi harmonogramami, przerwami, miejscami docelowymi i ważnością.",
            "body": "Alerty czujników celowo obserwują aktywność binarną i zapewniają routing wyłącznie powiadomień. Nie są ogólnym silnikiem automatyzacji."
          },
          "cooldown": {
            "title": "7. Przerwa między alertami i powtarzająca się aktywność",
            "bullet4": "Wyczyszczenie Ostatnich alertów nie resetuje znaczników czasu przerwy reguł.",
            "bullet1": "Aktywność w trakcie przerwy jest odrzucana, a nie kolejkowana do późniejszego wysłania.",
            "bullet2": "Aktywacja się kwalifikuje, gdy upłyniony czas jest równy przerwie lub od niej większy.",
            "bullet3": "Znaczniki czasu przerwy są aktualizowane po ustaleniu miejsc docelowych i zakończeniu prób wysłania powiadomień.",
            "example": "Przy przerwie 60 sekund aktywność o 12:00:20 jest odrzucana po alercie z 12:00:00; aktywność o 12:01:00 może się zakwalifikować.",
            "body": "Przerwa między alertami jest sprawdzana osobno dla każdej reguły i każdego źródła wyzwalającego. W regule strefy przerwa jednego czujnika nie blokuje automatycznie innego czujnika w tej samej strefie."
          },
          "comparison": {
            "title": "2. Alerty czujników a główny alarm",
            "bullet1": "Ten sam fizyczny czujnik może uczestniczyć w obu systemach.",
            "bullet2": "Alert czujnika nigdy nie blokuje zwykłego wyzwolenia alarmu, gdy ten czujnik jest uwzględniany w uzbrojonym trybie.",
            "bullet3": "Dodanie czujnika do każdego trybu zamienia go w detekcję włamania; dodanie reguły alertu tylko zgłasza kwalifikującą się aktywność.",
            "warning": "Podczas testowania czujnika, który należy też do aktywnej strefy alarmowej, spodziewaj się obu skutków i przygotuj się na syreny, eskalacje i powiadomienia alarmowe.",
            "body": "Główny alarm chroni aktywne strefy zgodnie z bieżącym trybem uzbrojenia i może przejść w opóźnienie wejścia lub stan Wyzwolony. Alerty czujników to niezależne reguły tylko z powiadomieniami, z własnymi źródłami, harmonogramem, miejscami docelowymi, ważnością i przerwą między alertami."
          }
        },
        "title": "Pomoc: Alerty czujników",
        "openAria": "Otwórz pomoc Alertów czujników",
        "intro": "Dowiedz się, jak działa monitorowanie czujników i stref tylko z powiadomieniami, bez zmiany głównego stanu alarmu.",
        "safetyNote": "Alerty czujników mogą powiadamiać przy rozbrojonym alarmie, ale nigdy nie uzbrajają, nie rozbrajają, nie rozpoczynają opóźnienia wejścia, nie włączają syren ani nie uruchamiają reakcji alarmu."
      },
      "sosDuress": {
        "title": "Pomoc: SOS / Przymus",
        "intro": "Poznaj profile alarmowe, kody PIN, incydenty, powiadomienia, sterowanie Inteligentną kartą alarmu, źródła sprzętowe i bezpieczne testowanie.",
        "openAria": "Otwórz pomoc SOS i Przymus",
        "safetyNote": "SOS i Przymus mogą powiadamiać zaufane osoby, tworzyć trwałe incydenty alarmowe lub wyzwalać zwykły alarm. Zanim ktoś na tym zacznie polegać, sprawdź każde zachowanie i każde miejsce docelowe wysyłania.",
        "snapshot": {
          "enabled": "Przepływ alarmowy",
          "incident": "Bieżący incydent",
          "targets": "Trasy bezpośrednie",
          "sources": "Włączone źródła",
          "repeat": "Zasada powtarzania",
          "escalation": "Eskalacja"
        },
        "related": {
          "devices": "Otwórz Urządzenia powiadomień",
          "messageEditor": "Otwórz Edytor wiadomości",
          "history": "Otwórz Historię powiadomień",
          "alarmCard": "Otwórz ustawienia Inteligentnej karty alarmu",
          "esphome": "Otwórz Menedżer ESPHome",
          "users": "Otwórz Użytkownicy i poświadczenia",
          "system": "Otwórz ustawienia Systemu",
          "alarmHistory": "Otwórz Historię alarmu"
        },
        "sections": {
          "overview": {
            "title": "1. Czym jest SOS / Przymus",
            "body": "SOS / Przymus to przepływ RUBISE przeznaczony wyłącznie do sytuacji alarmowych. Tworzy oddzielny, trwały incydent z profilem alarmowym, zachowaniem, źródłem, trasą powiadomień i cyklem życia incydentu.",
            "body2": "Może pozostać niezależny od zwykłego alarmu albo celowo wejść na zwykłą ścieżkę Wyzwolony. O tym, który skutek nastąpi, decyduje wybrane zachowanie.",
            "bullet1": "Przymus jest przeznaczony do ukrytych sytuacji wymuszonego rozbrojenia.",
            "bullet2": "SOS jest przeznaczony do jawnej paniki lub sytuacji wymagających natychmiastowej pomocy.",
            "bullet3": "Aktywny incydent pozostaje osobno dostępny do przeglądu, nawet gdy zwykły alarm wygląda spokojnie lub później zmieni stan.",
            "example": "Dedykowany przycisk paniki może utworzyć widoczny incydent SOS, a kod PIN przymusu może utworzyć ukryty incydent podczas pozornie zwykłego rozbrojenia."
          },
          "separation": {
            "title": "2. Dlaczego jest oddzielony od alarmu",
            "body": "Zwykły stan alarmu odpowiada na pytanie, czy obiekt jest Rozbrojony, Uzbrajanie, Oczekiwanie, Uzbrojony lub Wyzwolony. Incydent alarmowy odpowiada na pytanie, czy ktoś zgłosił SOS lub Przymus oraz czy osoby reagujące go potwierdziły lub zamknęły.",
            "bullet1": "Tylko incydent może powiadamiać i zapisywać w audycie bez zmiany stanu alarmu.",
            "bullet2": "Cichy przymus może zastosować swój ukryty efekt, gdy incydent pozostaje aktywny.",
            "bullet3": "Wyzwól alarm celowo tworzy zarówno incydent alarmowy, jak i zwykłe wyzwolenie alarmu.",
            "warning": "Nie traktuj spokojnego lub Rozbrojonego wyglądu alarmu jako dowodu, że nie istnieje incydent Przymusu."
          },
          "comparison": {
            "title": "3. Przymus a SOS",
            "body": "Profil wyraża znaczenie aktywacji. Przymus stawia na dyskrecję, SOS na widoczną reakcję alarmową. Oba profile można połączyć ze zgodnym zachowaniem, ale połączenie powinno odpowiadać rzeczywistemu zastosowaniu.",
            "bullet1": "Profil Przymus: wymuszona interakcja, ukryte zgłoszenie, zaufani odbiorcy, domyślnie dyskretny interfejs.",
            "bullet2": "Profil SOS: jawna panika, widoczny incydent, powiadomienia alarmowe, opcjonalne wyzwolenie alarmu.",
            "bullet3": "Dla obu profili używaj różnych kodów PIN i wyraźnie oznaczonych źródeł sprzętowych.",
            "warning": "Nie konfiguruj ukrytego przepływu Przymusu tak, aby wysyłał widoczne sygnały, które mogłyby narazić kogoś na większe niebezpieczeństwo."
          },
          "behaviors": {
            "title": "4. Tryby zachowania",
            "body": "Każda aktywacja używa jednego z czterech trybów zachowania zarządzanych przez backend.",
            "bullet1": "Cichy przymus: tworzy ukryty incydent, wysyła powiadomienia do zaufanych osób i stosuje skonfigurowany efekt wyglądający na spokojny.",
            "bullet2": "Głośna panika: tworzy widoczny incydent alarmowy i można ją połączyć z syrenami lub akcjami alarmowymi.",
            "bullet3": "Tylko incydent: tworzy incydent i powiadamia o nim bez zmiany zwykłego stanu alarmu.",
            "bullet4": "Wyzwól alarm: tworzy incydent i wchodzi na zwykłą ścieżkę wyzwolenia alarmu, razem z jego reakcjami i powiadomieniami alarmowymi.",
            "warning": "Wyzwól alarm może wygenerować zarówno powiadomienia SOS / Przymus, jak i zwykłe powiadomienia o wyzwoleniu alarmu. Przetestuj obie trasy."
          },
          "pins": {
            "title": "5. Kody PIN, ustawienia domyślne i blokada",
            "body": "Aktywacja Przymusu, aktywacja SOS i sterowanie incydentami używają osobnych ustawień kodu PIN. Surowe wartości kodów PIN nigdy nie są pokazywane w tym przewodniku, zwracane przez API konfiguracji ani dołączane do powiadomień i zdarzeń.",
            "bullet1": "Fabryczny kod PIN przymusu to 000000. Zmień go przed prawdziwym użyciem; obsługa kodu PIN przymusu jest w konfiguracji domyślnej włączona.",
            "bullet2": "Fabryczny kod PIN SOS to 111111. Obsługa kodu PIN SOS jest domyślnie wyłączona.",
            "bullet3": "Fabryczny kod PIN sterowania incydentami to 222222. Sterowanie incydentami jest domyślnie wyłączone i nie może aktywować SOS.",
            "bullet4": "Domyślne awaryjne kody PIN wymagają jawnego potwierdzenia testowania, jeśli zostają zachowane.",
            "bullet5": "Aktywacja alarmowa może być dozwolona podczas zwykłej blokady kodu PIN, zależnie od zasady. Dostęp do sterowania incydentami podczas blokady to osobne ustawienie i jest domyślnie wyłączone.",
            "bullet6": "Zmiany konfiguracji i zamykanie chronione przez administratora nadal podlegają Blokadzie konfiguracji i autoryzacji backendu.",
            "warning": "Nigdy nie używaj ponownie zwykłego kodu PIN użytkownika, kodu PIN przymusu, kodu PIN SOS ani kodu PIN sterowania incydentami."
          },
          "lifecycle": {
            "title": "6. Cykl życia incydentu",
            "body": "Incydent przechodzi przez stany Aktywny, Potwierdzony i Zamknięty. Te stany są niezależne od zwykłego stanu alarmu.",
            "bullet1": "Aktywny: sytuacja alarmowa pozostaje nierozwiązana, a powtarzanie lub eskalacja mogą trwać.",
            "bullet2": "Potwierdzony: upoważniona osoba zapisuje, że incydent został zauważony; incydent nie jest rozwiązany.",
            "bullet3": "Zamknięty: incydent jest rozwiązany, powtarzane powiadomienia się kończą, a osoba, która go zamknęła, jest bezpiecznie zapisana.",
            "bullet4": "Powtórna aktywacja przy aktywnym incydencie aktualizuje aktywny incydent, zamiast tworzyć niezwiązany zwykły stan alarmu.",
            "bullet5": "Lista ostatnich incydentów służy do przeglądu; dziennik audytu i historia alarmu pozostają trwałymi źródłami dowodów.",
            "warning": "Potwierdzony nie oznacza bezpieczny i nie oznacza automatycznie Zamknięty."
          },
          "notifications": {
            "title": "7. Powiadomienia, powtarzanie i eskalacja",
            "body": "SOS / Przymus korzysta ze zwykłego mechanizmu powiadomień, w tym z języka dla każdego urządzenia, zachowania zależnego od ważności, zachowania wysyłania, urządzeń bezpośrednich, grup, szablonów Edytora wiadomości i Historii powiadomień.",
            "bullet1": "Powtarzanie można wyłączyć, kontynuować do potwierdzenia albo kontynuować do zamknięcia.",
            "bullet2": "Domyślny odstęp powtarzania to pięć minut; walidacja w czasie działania wymusza minimum 30 sekund.",
            "bullet3": "Potwierdzenie zatrzymuje przypomnienia, gdy ta zasada jest włączona. Zamknięcie zawsze zatrzymuje powtarzanie aktywnego incydentu.",
            "bullet4": "Eskalacja jest opcjonalna i domyślnie wyłączona. Działa tylko wtedy, gdy incydent pozostaje nierozwiązany po skonfigurowanym opóźnieniu.",
            "bullet5": "Potwierdzenie zatrzymuje eskalację tylko wtedy, gdy zasada eskalacji wyraźnie tak stanowi; zamknięcie ją zatrzymuje.",
            "bullet6": "Historia powiadomień zapisuje próby dla poszczególnych urządzeń jako Przyjęto, Niepowodzenie, Pominięto, Oczekuje lub Przerwano, bez twierdzenia, że odebrała je osoba.",
            "warning": "Wybieraj wyłącznie zaufanych odbiorców. Wiadomości alarmowe mogą ujawnić, że wystąpił incydent lub ukryty Przymus."
          },
          "incidentControl": {
            "title": "8. Potwierdzanie i zamykanie",
            "body": "Sterowanie w panelu i na Inteligentnej karcie alarmu używa flag autoryzacji backendu. Zależnie od zasady operacja może być dostępna bezpośrednio, wymagać kodu PIN sterowania incydentami albo kodu PIN administratora.",
            "bullet1": "Potwierdź zapisuje, że ktoś zobaczył incydent, i może zatrzymać przypomnienia, jeśli tak skonfigurowano.",
            "bullet2": "Zamknij rozwiązuje incydent, zatrzymuje powtarzane powiadomienia i zapisuje, kto go zamknął.",
            "bullet3": "Wymagaj kodu PIN administratora do zamknięcia jest domyślnie włączone.",
            "bullet4": "Opcjonalny kod PIN sterowania incydentami można skonfigurować do potwierdzania, zamykania lub potwierdzania, a następnie zamykania.",
            "bullet5": "Wprowadzenie kodu PIN sterowania incydentami działa tylko wtedy, gdy incydent SOS / Przymus jest aktywny, i samo nie wyzwala SOS.",
            "warning": "Nie zamykaj incydentu tylko po to, by wyciszyć powiadomienia. Najpierw upewnij się, że sytuacja alarmowa została rozwiązana."
          },
          "sources": {
            "title": "9. Źródła alarmowe",
            "body": "Dedykowane rekordy źródeł mogą wskazać zarządzany czujnik lub sygnał sprzętowy jako Przymus albo SOS i wybrać jego zachowanie. Źródła mogą być zasilane przez obsługiwane ścieżki RF Bridge, MQTT, Home Assistant, ESPHome lub czujników zarządzanych.",
            "bullet1": "Opcja Źródło tylko na wypadek zagrożenia wyklucza źródło ze zwykłego udziału w alarmie.",
            "bullet2": "Także czujnik alarmu pozwala, by źródło pozostało uwzględniane w zwykłej ocenie trybów, a oprócz tego mogło zgłaszać zagrożenie.",
            "bullet3": "Wyłączone, brakujące, nieznane lub nieprawidłowe źródła nie uzyskują uprawnień alarmowych.",
            "bullet4": "Zachowane skanowanie MQTT lub nieznane poświadczenie jest odrzucane własną ścieżką bezpieczeństwa i nie staje się próbą wprowadzenia awaryjnego kodu PIN.",
            "warning": "Dla dedykowanych wejść paniki lub ukrytych używaj opcji Źródło tylko na wypadek zagrożenia, chyba że świadomie potrzebne jest zwykłe zachowanie wykrywania włamania."
          },
          "smartCard": {
            "title": "10. Konfiguracja Inteligentnej karty alarmu",
            "body": "Ustawienia karty alarmu sterują widocznością incydentów, opcjonalnymi akcjami, widocznym przyciskiem przytrzymania SOS i ukrytymi gestami. To elementy prezentacji i wprowadzania; backend nadal waliduje każde żądanie.",
            "bullet1": "Widoczne incydenty SOS są domyślnie włączone; dyskretne incydenty Przymusu są domyślnie ukryte.",
            "bullet2": "Sterowanie Potwierdź i Zamknij jest domyślnie włączone, ale pojawia się tylko wtedy, gdy pozwalają na to incydent i zasady backendu.",
            "bullet3": "Widoczny przycisk SOS jest domyślnie wyłączony. Po włączeniu używa potwierdzonego przytrzymania, domyślnie przez trzy sekundy.",
            "bullet4": "Ukryte akcje alarmowe są domyślnie wyłączone i mogą używać przytrzymania lewego górnego, prawego górnego, lewego dolnego lub prawego dolnego rogu, przytrzymania Rozbrój albo przytrzymania wybranego przycisku kodu PIN.",
            "bullet5": "Ukryte przytrzymania domyślnie trwają trzy sekundy i mogą wymagać kroku potwierdzenia.",
            "bullet6": "Elementy sterowania z akcjami chronione kodem PIN nadal podlegają bieżącemu stanowi incydentu i autoryzacji przy późniejszym użyciu.",
            "warning": "Ukryte gesty nie są zabezpieczeniem przez ukrycie. Przetestuj ryzyko przypadkowej aktywacji na każdym układzie telefonu i tabletu."
          },
          "hardware": {
            "title": "11. ESPHome i panele sprzętowe",
            "body": "Zarządzane panele ESPHome i inne skonfigurowane integracje mogą przesłać zamiar SOS / Przymus przez zwykłą ścieżkę alarmową RUBISE. Panel dostarcza zamiar; RUBISE odpowiada za tożsamość, autoryzację, zachowanie, tworzenie incydentu i routing powiadomień.",
            "bullet1": "Nie umieszczaj prawdziwych kodów PIN, tagów ani sekretów poświadczeń w wygenerowanym YAML, tematach MQTT, dziennikach ani etykietach przycisków.",
            "bullet2": "Używaj odrębnych elementów sterowania i celowego przytrzymania dla operacji SOS, Przymus, potwierdzania i zamykania.",
            "bullet3": "Przed poleganiem na sprzęcie sprawdź zachowanie w trybie offline, po ponownym połączeniu, przy podwójnym naciśnięciu i przy niedostępnej usłudze.",
            "bullet4": "Wskaźnik powodzenia na sprzęcie musi odzwierciedlać wynik z backendu, a nie samo lokalne naciśnięcie przycisku.",
            "example": "Ścienny przycisk paniki przesyła zamiar SOS. RUBISE tworzy incydent i zwraca wynik przyjęcia lub odrzucenia przez ścieżkę zarządzanego panelu."
          },
          "events": {
            "title": "12. Zdarzenia Home Assistant",
            "body": "Zaawansowane automatyzacje mogą nasłuchiwać oczyszczonych zdarzeń cyklu życia, nie otrzymując kodów PIN ani sekretów poświadczeń.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatyzacje nie mogą zakładać, że zdarzenie zostało przejrzane przez człowieka. Dodaj jawne warunki, unikaj pętli i zachowaj rozróżnienie między Potwierdzony a Zamknięty."
          },
          "uses": {
            "title": "13. Zalecane zastosowania",
            "body": "Używaj profili alarmowych tylko w sytuacjach, w których trwały incydent i celowa ścieżka reakcji mają wartość.",
            "bullet1": "Ukryte zgłaszanie wymuszonego rozbrojenia z unikalnym kodem PIN przymusu i zaufanymi prywatnymi odbiorcami.",
            "bullet2": "Celowy przycisk paniki tworzący widoczny incydent SOS.",
            "bullet3": "Przycisk medyczny lub wzywania pomocy używający opcji Tylko incydent, gdy zwykłe wyzwolenie alarmu jest nieodpowiednie.",
            "bullet4": "Wejście alarmowe, które celowo uruchamia syreny i zwykły alarm przez Wyzwól alarm.",
            "bullet5": "Zarządzany panel ścienny z jawnymi elementami potwierdzania i zamykania dla upoważnionych służb reagowania."
          },
          "unsafeUses": {
            "title": "14. Niebezpieczne zastosowania, których należy unikać",
            "body": "Zachowania alarmowego nie należy przypisywać do rutynowych, hałaśliwych lub niejednoznacznych elementów sterowania.",
            "bullet1": "Nie używaj łatwego do odgadnięcia domyślnego kodu PIN poza kontrolowanym testowaniem.",
            "bullet2": "Nie wysyłaj ukrytych powiadomień Przymusu do niezaufanych, współdzielonych ani wyraźnie widocznych urządzeń.",
            "bullet3": "Nie używaj zwykłych czujników ruchu jako wejść paniki bez silnego filtrowania i wyraźnego powodu.",
            "bullet4": "Nie pozwalaj, by pojedyncze przypadkowe dotknięcie tworzyło sytuację alarmową; używaj celowych przytrzymań lub chronionego sprzętu.",
            "bullet5": "Nie zakładaj, że potwierdzenie usuwa zagrożenie ani że przyjęcie powiadomienia dowodzi, że ktoś je zobaczył.",
            "bullet6": "Nie twórz automatyzacji Home Assistant, które automatycznie zamykają incydenty bez zweryfikowanego procesu bezpieczeństwa."
          },
          "setup": {
            "title": "15. Pełny samouczek konfiguracji",
            "body": "Buduj przepływ alarmowy od wysyłania powiadomień do środka, a potem testuj każdą warstwę, gdy wszyscy zainteresowani wiedzą, że to test.",
            "bullet1": "Dodaj i przetestuj zaufane Urządzenia powiadomień, grupy, język i zachowanie wysyłania.",
            "bullet2": "Włącz SOS / Przymus i wybierz osobne zachowania domyślne dla Przymusu i SOS.",
            "bullet3": "Zmień każdy awaryjny kod PIN, którego zamierzasz używać; nieużywane typy kodów PIN pozostaw wyłączone.",
            "bullet4": "Wybierz zasady zatrzymywania powtarzania i eskalacji i sprawdź ich miejsca docelowe.",
            "bullet5": "Świadomie skonfiguruj sterowanie incydentami i zasadę zamykania przez administratora.",
            "bullet6": "Dodaj dedykowane źródła alarmowe i zdecyduj między opcjami Źródło tylko na wypadek zagrożenia a Także czujnik alarmu.",
            "bullet7": "W razie potrzeby skonfiguruj widoczność, elementy sterowania, przytrzymania i ukryte gesty Inteligentnej karty alarmu.",
            "bullet8": "Skonfiguruj i zweryfikuj zamiary ESPHome lub sprzętowe bez osadzania sekretów.",
            "bullet9": "Wyślij testy wysyłania, a potem utwórz, potwierdź i zamknij jeden oznaczony incydent testowy.",
            "bullet10": "Przed uznaniem przepływu za gotowy przejrzyj Historię powiadomień, Historię alarmu i Dziennik audytu konfiguracji.",
            "warning": "Uprzedź każdego odbiorcę przed testami. Głośna panika i Wyzwól alarm mogą uruchomić prawdziwe reakcje w domu."
          },
          "testing": {
            "title": "16. Samouczek bezpiecznego testowania",
            "body": "Zacznij od powiadomień i opcji Tylko incydent, zanim przetestujesz widoczną panikę lub zwykłe wyzwolenie alarmu.",
            "bullet1": "Upewnij się, że alarm jest Rozbrojony i że masz pod ręką niezawodne poświadczenie administratora.",
            "bullet2": "Użyj testu wysyłania w panelu i sprawdź każde zamierzone urządzenie w Historii powiadomień.",
            "bullet3": "Utwórz test Tylko incydent, sprawdź stan Aktywny, potwierdź go, sprawdź Potwierdzony, a potem zamknij.",
            "bullet4": "Przetestuj powtarzanie do potwierdzenia i do zamknięcia z krótkim bezpiecznym odstępem, a potem przywróć zamierzony odstęp.",
            "bullet5": "Testuj po jednym źródle sprzętowym lub karcie naraz i sprawdź jego profil, zachowanie, etykietę źródła i widoczność incydentu.",
            "bullet6": "Dopiero potem testuj Cichy przymus, Głośną panikę lub Wyzwól alarm przy kontrolowanych syrenach i reakcjach.",
            "warning": "Nigdy nie wykonuj niezapowiedzianego testu Przymusu ani paniki. Odbiorcy alarmu mogą zareagować tak, jakby incydent był prawdziwy."
          },
          "edgeCases": {
            "title": "17. Przypadki brzegowe",
            "body": "Obsługa alarmowa pozostaje zachowawcza, gdy konfiguracja, tożsamość, stan lub wysyłanie są niepełne.",
            "bullet1": "Potwierdzenie może zatrzymać przypomnienia, ale pozostawia incydent nierozwiązany.",
            "bullet2": "Eskalacja może trwać po potwierdzeniu, chyba że włączono jej opcję zatrzymania po potwierdzeniu.",
            "bullet3": "Awaria usługi powiadomień nie usuwa ani nie zamyka incydentu.",
            "bullet4": "Wyzwól alarm może wygenerować zarówno powiadomienia o zagrożeniu, jak i zwykłe powiadomienia o wyzwoleniu alarmu.",
            "bullet5": "Dyskretne incydenty Przymusu są ukryte na karcie, dopóki ich jawnie nie włączysz, ale pozostają aktywne w backendzie.",
            "bullet6": "Wyłączony kod PIN sterowania incydentami nie może potwierdzać ani zamykać ze zwykłej klawiatury.",
            "bullet7": "Dostęp do sterowania incydentami podczas zwykłej blokady jest odmawiany, jeśli nie został osobno włączony.",
            "bullet8": "Wyczyszczenie ostatnich wpisów w interfejsie nie usuwa dowodów z audytu ani historii alarmu.",
            "bullet9": "Zduplikowana lub powtórna aktywacja aktualizuje aktywny kontekst alarmowy, zamiast autoryzować niezwiązane akcje.",
            "bullet10": "Blokada konfiguracji chroni zmiany ustawień, ale nie zastępuje autoryzacji alarmowej w czasie działania."
          },
          "troubleshooting": {
            "title": "18. Rozwiązywanie problemów",
            "body": "Prześledź przepływ po kolei: globalne włączenie, źródło lub kod PIN, wybrane zachowanie, aktywny incydent, ustalenie miejsc docelowych, wysyłanie do poszczególnych urządzeń i autoryzacja sterowania incydentami.",
            "bullet1": "Brak incydentu: sprawdź, czy SOS / Przymus, kod PIN lub źródło oraz jego profil są włączone.",
            "bullet2": "Jest incydent, ale brak wiadomości na telefonie: sprawdź skonfigurowane miejsca docelowe, Urządzenia powiadomień i Historię powiadomień.",
            "bullet3": "Przymus niewidoczny na karcie: dyskretne incydenty są domyślnie ukryte; bezpiecznie sprawdź ustawienie wyświetlania karty.",
            "bullet4": "Brak Potwierdź lub Zamknij: sprawdź widoczność na karcie oraz zasady can_acknowledge i can_clear w backendzie.",
            "bullet5": "Prośba o kod PIN administratora: zamykanie jest domyślnie chronione przez administratora.",
            "bullet6": "Powtarzanie trwa po potwierdzeniu: powtarzanie może być skonfigurowane do zamknięcia albo zatrzymanie po potwierdzeniu może być wyłączone.",
            "bullet7": "Brak zdarzenia eskalacji: sprawdź, czy eskalacja jest włączona, opóźnienie upłynęło, incydent pozostał nierozwiązany i emitowanie zdarzeń jest włączone.",
            "bullet8": "Odrzucone naciśnięcie na sprzęcie: sprawdź wynik zarządzanego panelu i dzienniki backendu; nie ufaj samej lokalnej diodzie LED."
          },
          "security": {
            "title": "19. Granice bezpieczeństwa i prywatności",
            "body": "RUBISE trzyma autoryzację alarmową i stan incydentów w backendzie. Ten przewodnik i jego podsumowanie na żywo są tylko do odczytu i nigdy nie wyświetlają skonfigurowanych kodów PIN, surowych tagów, aliasów poświadczeń, tokenów akcji ani poświadczeń powiadomień.",
            "bullet1": "Kody PIN są weryfikowane chronionymi ścieżkami backendu i nie są zwracane do panelu.",
            "bullet2": "Powiadomienia i zdarzenia zawierają oczyszczony kontekst, a nie surowe poświadczenia.",
            "bullet3": "Rekordy incydentów i audytu identyfikują bezpiecznych wykonawców i źródła, jeśli są dostępne, bez ujawniania sekretów.",
            "bullet4": "Tylko upoważnieni użytkownicy konfiguracji powinni mieć dostęp do ustawień alarmowych, szczegółów incydentów na żywo i miejsc docelowych wysyłania.",
            "bullet5": "Przed udostępnieniem poza gospodarstwem domowym przejrzyj kopie zapasowe, diagnostykę oraz dane wyjściowe MQTT, ESPHome i automatyzacji.",
            "warning": "SOS / Przymus to lokalna pomoc bezpieczeństwa, a nie monitorowana usługa alarmowa. Upewnij się, jak w Twojej lokalizacji wezwać prawdziwą pomoc."
          }
        }
      },
      "recipes": {
        "related": {
          "notificationHistory": "Otwórz Historię powiadomień",
          "modes": "Otwórz Tryby",
          "sensors": "Otwórz Czujniki",
          "alarmHistory": "Otwórz Historię alarmu",
          "alarmScheduler": "Otwórz Harmonogram alarmu",
          "alarmReactions": "Otwórz Reakcje alarmu",
          "actionSchedules": "Otwórz Harmonogramy akcji",
          "smartArm": "Otwórz Wyzwalacze Inteligentnego uzbrajania",
          "vacationSchedules": "Otwórz Harmonogramy urlopu",
          "phoneDeparture": "Otwórz konfigurację uzbrajania po wyjściu telefonu",
          "tags": "Otwórz Tagi"
        },
        "title": "Pomoc: Przepisy",
        "snapshot": {
          "current": "Bieżący widok",
          "reactions": "Włączone reakcje",
          "alarmSchedules": "Włączone harmonogramy alarmu",
          "smartArm": "Włączone reguły Inteligentnego uzbrajania",
          "actionSchedules": "Włączone harmonogramy akcji",
          "vacationSchedules": "Włączone harmonogramy urlopu"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Przypadki brzegowe",
            "bullet3": "Restarty nie odtwarzają pominiętych wywołań czasowych.",
            "bullet1": "Usunięte lub niedostępne encje blokują akcję lub powodują jej niepowodzenie, zamiast być zgadywane.",
            "bullet2": "Nakładające się harmonogramy mogą działać oba, chyba że temu zapobiegną ich ograniczenia trybów lub godziny.",
            "bullet5": "Zduplikowane wywołania są w miarę możliwości zabezpieczone, ale niezależne przepisy pozostają niezależne.",
            "body": "Kontrole w czasie działania są celowo zachowawcze, gdy konfiguracja lub stan Home Assistant zmieni się nieoczekiwanie.",
            "bullet4": "Globalna blokada uzbrajania odrzuca każde żądanie uzbrojenia, jeśli bieżący stan alarmu nie jest Rozbrojony."
          },
          "overview": {
            "title": "1. Co robią Przepisy",
            "bullet3": "Reakcje alarmu uruchamiają akcje, gdy wystąpią wybrane stany cyklu życia alarmu.",
            "bullet1": "Harmonogram alarmu żąda akcji uzbrojenia lub opcjonalnie rozbrojenia o skonfigurowanej godzinie.",
            "bullet4": "Harmonogramy akcji i urlopu uruchamiają zarejestrowane akcje Home Assistant lub bezpieczne zdarzenia zgodności.",
            "bullet2": "Wyzwalacze Inteligentnego uzbrajania żądają uzbrojenia, gdy reguła czujnika lub obecności spełni swoje zabezpieczenia.",
            "body": "Przepisy zapewniają typowe, skoncentrowane na alarmie sterowanie bez potrzeby tworzenia osobnej automatyzacji Home Assistant dla każdej rutyny."
          },
          "actionSchedules": {
            "title": "9. Harmonogramy akcji",
            "bullet2": "Nocne akcje końcowe są wykonywane następnego dnia.",
            "warning": "Test wykonuje skonfigurowane akcje na prawdziwych miejscach docelowych Home Assistant.",
            "bullet3": "Uruchamiane są tylko skonfigurowane akcje końcowe; RUBISE nie wywnioskuje, jak odwrócić każde wywołanie usługi.",
            "bullet1": "O kwalifikowaniu decydują: nazwa, stan włączenia, dni tygodnia, godzina początku i końca oraz opcjonalne ograniczenie trybu alarmu.",
            "body": "Harmonogramy akcji uruchamiają listę akcji startowych o stałej godzinie i mogą uruchamiać akcje końcowe na końcu zakresu czasu."
          },
          "troubleshooting": {
            "title": "17. Rozwiązywanie problemów",
            "bullet5": "Zduplikowana akcja: poszukaj nakładających się Przepisów i automatyzacji Home Assistant.",
            "bullet1": "Brak następnego uruchomienia: sprawdź stan włączenia, dni tygodnia, godzinę i status harmonogramu.",
            "bullet4": "Zły czas lokalny: sprawdź strefę czasową Home Assistant i ustawienie wyświetlania zegara w panelu.",
            "bullet3": "Akcja nie powiodła się: sprawdź, czy miejsce docelowe nadal istnieje, a dane usługi lub zdarzenia są prawidłowe.",
            "bullet2": "Zablokowane uzbrojenie: sprawdź bieżący stan alarmu, dostępność trybu, zasadę kodu PIN, czujniki i warunki.",
            "body": "Gdy przepis się nie uruchamia, prześledź po kolei: zapisane włączenie, harmonogram lub wyzwalacz, zabezpieczenia w czasie działania, ustalenie miejsca docelowego i ostatni wynik."
          },
          "scheduleConcepts": {
            "title": "4. Pojęcia harmonogramów",
            "bullet3": "Ograniczenia trybów są sprawdzane w chwili wykonania.",
            "bullet1": "Ustawienia włączenia i dni tygodnia muszą jednocześnie zezwalać na uruchomienie.",
            "warning": "Przed poleganiem na harmonogramach działających bez nadzoru sprawdź strefę czasową Home Assistant.",
            "bullet4": "Pominięte uruchomienia podczas restartu lub awarii nie są automatycznie odtwarzane.",
            "bullet2": "Zakres nocny zaczyna się w wybrany dzień i kończy następnego ranka.",
            "body": "Harmonogramy używają czasu lokalnego Home Assistant. Zapisane godziny pozostają w formacie 24-godzinnym, nawet gdy panel wyświetla zegar 12-godzinny."
          },
          "vacationSchedules": {
            "title": "10. Harmonogramy urlopu",
            "bullet3": "Akcje startowe i końcowe pozostają jawne, także w oknach nocnych.",
            "warning": "Wyłącz lub wyczyść Ręcznie włączony, gdy tymczasowe nadpisanie przestanie być potrzebne.",
            "bullet2": "Można wymagać wyłącznie trybu Urlop, gdy rutyna nie może działać w innych trybach alarmu.",
            "bullet1": "Ręcznie włączony to celowe nadpisanie, odrębne od obliczonego okna harmonogramu.",
            "body": "Harmonogramy urlopu zapewniają okna cykliczne przypominające daty dla rutyn, które mają działać tylko w wybrane dni i godziny."
          },
          "examples": {
            "title": "13. Praktyczne przykłady",
            "bullet1": "Uzbrajaj alarm w trybie poza domem w każdy wieczór dnia roboczego za pomocą wpisu Harmonogramu alarmu.",
            "bullet2": "Żądaj Uzbrój (poza domem) po zamknięciu stabilnego czujnika ostatniego wyjścia za pomocą Inteligentnego uzbrajania.",
            "bullet4": "Uruchamiaj scenę oświetlenia o stałych porach przypominających zachód słońca za pomocą Harmonogramu akcji.",
            "bullet3": "Włączaj wybrane światła, gdy alarm stanie się Wyzwolony, za pomocą Reakcji alarmu.",
            "bullet5": "Użyj Harmonogramu urlopu do rutyn imitujących obecność, gdy aktywny jest tryb Urlop.",
            "body": "Zacznij od jednej wąskiej rutyny, sprawdź ją i dopiero potem dodawaj kolejne warunki lub odbiorców."
          },
          "statusResults": {
            "title": "12. Statusy i wyniki",
            "bullet1": "Wyłączony oznacza, że zapisana reguła pozostaje dostępna, ale nie może się uruchomić.",
            "bullet2": "Zablokowany lub pominięty wyjaśnia, dlaczego żądana akcja nie została zastosowana.",
            "bullet4": "Używaj Historii alarmu i Historii powiadomień, aby znaleźć powiązane dowody cyklu życia i wysyłania.",
            "bullet3": "Udany wynik akcji oznacza, że skonfigurowany tor obsługi przyjął żądanie; końcowy stan sprawdź w stanie miejsca docelowego w Home Assistant.",
            "body": "Wiersze Przepisów pokazują zapisane włączenie i fakty z czasu działania, takie jak następne uruchomienie, ostatnie uruchomienie, ostatni wynik, oczekujące opóźnienie, gotowe, zablokowane, pominięte lub wyłączone."
          },
          "safeTesting": {
            "title": "16. Bezpieczny przebieg testowania",
            "bullet2": "Używaj testów bez skutków tam, gdzie są dostępne, i przeczytaj każdą blokadę.",
            "bullet1": "Pozostaw przepis wyłączony podczas sprawdzania pól i miejsc docelowych.",
            "bullet4": "Sprawdź czas nocny, strefę czasową, ograniczenia trybów i zachowanie po restarcie.",
            "bullet5": "Włącz końcowy przepis dopiero wtedy, gdy jego wynik i historia są zrozumiałe.",
            "bullet3": "Do testów z prawdziwymi akcjami wybierz nieszkodliwe miejsce docelowe i obserwuj stan oraz dzienniki Home Assistant.",
            "body": "Testuj nowe rutyny w kontrolowanym oknie z jednym obserwowalnym miejscem docelowym, zanim włączysz wykonywanie bez nadzoru."
          },
          "actions": {
            "title": "3. Typy akcji i bezpieczeństwo",
            "bullet1": "Wybieraj zarejestrowane miejsca docelowe, bo RUBISE może je zweryfikować i czytelnie opisać.",
            "bullet2": "Ręczne identyfikatory encji służą do miejsc docelowych, których nie ma na liście, i muszą dokładnie odpowiadać Home Assistant.",
            "warning": "Ręczny test akcji może przełączyć prawdziwe urządzenie, uruchomić skrypt lub wysłać prawdziwe zdarzenie.",
            "bullet3": "Dane zdarzenia niestandardowego muszą być prawidłowym JSON i nie powinny zawierać kodów PIN, tokenów ani poświadczeń.",
            "body": "Akcje Przepisów mogą sterować zarejestrowanym miejscem docelowym Home Assistant, wywoływać obsługiwaną usługę, aktywować scenę lub skrypt albo wysyłać zdarzenie niestandardowe."
          },
          "phoneDeparture": {
            "title": "7. Uzbrajanie po wyjściu telefonu",
            "bullet3": "Mapa na żywo służy tylko do diagnostyki i nigdy nie decyduje, czy alarm może się uzbroić.",
            "bullet2": "Muszą być spełnione: routing powiadomień, aktualność danych, gotowość strefy Dom i warunki Nie uzbrajaj.",
            "warning": "Odświeżanie lokalizacji przez aplikację Companion działa w miarę możliwości. Nieaktualne lub niedostępne dane o obecności bezpiecznie blokują uzbrojenie.",
            "body": "Profile wyjścia telefonu używają stanu osoby lub trackera urządzenia w Home Assistant jako źródła prawdy dla przejść W domu i Poza domem.",
            "bullet1": "Profile mogą monitorować, wysyłać monit szybkiego uzbrojenia lub żądać automatycznego uzbrojenia po okresie tolerancji.",
            "bullet4": "Wyjście telefonu nigdy nie rozbraja i nie może zmienić alarmu, który jest już uzbrojony, w stanie oczekiwania, uzbrajania, wyzwolony, nieznany lub niedostępny."
          },
          "haAutomations": {
            "title": "2. Przepisy a automatyzacje Home Assistant",
            "bullet1": "Używaj Przepisów, gdy widoczne pola opisują całą rutynę.",
            "warning": "Unikaj uruchamiania tej samej rutyny w obu systemach, chyba że podwójne wykonanie jest zamierzone.",
            "body": "Przepisy to utrzymywane skróty do typowych rutyn alarmowych. Nie zastępują automatyzacji Home Assistant.",
            "bullet2": "Używaj automatyzacji Home Assistant do złożonych rozgałęzień, szablonów, progów liczbowych, ponowień, długich łańcuchów akcji lub integracji, których tu nie ma."
          },
          "tests": {
            "title": "11. Zachowanie testów i ręcznych uruchomień",
            "body": "Test nie oznacza tego samego w każdym obszarze Przepisów.",
            "bullet2": "Testowanie Harmonogramu alarmu przechodzi zwykłym torem obsługi alarmu i może zmienić stan alarmu.",
            "bullet3": "Testy Reakcji alarmu, Harmonogramów akcji i Harmonogramów urlopu wykonują prawdziwe skonfigurowane akcje.",
            "bullet1": "Testowanie reguł Inteligentnego uzbrajania oraz gotowość lub symulacja wyjścia telefonu to próby bez skutków i nie uzbrajają.",
            "warning": "Przed testem określ każde miejsce docelowe i upewnij się, że syreny, zamki, drzwi, oświetlenie i domownicy są przygotowani."
          },
          "limits": {
            "title": "18. Ograniczenia i zaawansowane wskazówki",
            "bullet2": "Nie odtwarzają pominiętych harmonogramów po przestoju.",
            "bullet4": "Przenieś zaawansowaną logikę do automatyzacji Home Assistant i zachowaj jednego wyraźnego właściciela każdej rutyny.",
            "body": "Przepisy stawiają na widoczne, przewidywalne rutyny, a nie na ogólny język automatyzacji.",
            "bullet1": "Nie zapewniają dowolnych szablonów, pętli, grafów rozgałęzień ani gwarantowanych ponowień.",
            "bullet3": "Nie wywnioskują własności, nie odwracają akcji ani nie omijają autoryzacji alarmu i kontroli bezpieczeństwa."
          },
          "connections": {
            "title": "14. Powiązania z resztą RUBISE",
            "bullet1": "Etykiety i dostępność trybów pochodzą z Trybów.",
            "bullet2": "Źródła Inteligentnego uzbrajania pochodzą z zarządzanych Czujników i ich bieżącego stanu.",
            "bullet3": "Wyniki i monity uzbrajania po wyjściu telefonu używają skonfigurowanych urządzeń powiadomień i grup.",
            "bullet4": "Historia alarmu wyjaśnia przejścia stanów; Historia powiadomień wyjaśnia próby wysłania i potwierdzenia odbioru.",
            "body": "Przepisy ponownie używają istniejących Trybów, Czujników, Użytkowników, Powiadomień, miejsc docelowych akcji, historii i kanonicznego toru obsługi alarmu."
          },
          "smartArm": {
            "bullet2": "Inteligentne uzbrajanie tylko uzbraja i nigdy nie rozbraja.",
            "bullet1": "Szablony to punkty wyjścia; sprawdź każde wygenerowane pole.",
            "bullet3": "Oczekujące opóźnienie jest anulowane, gdy reguła przestaje się kwalifikować.",
            "warning": "Używaj stabilnych, celowych źródeł, a nie czujników, które często migoczą lub aktywują się przypadkowo.",
            "bullet4": "Test jest próbą bez skutków i zgłasza, czy reguła zażądałaby uzbrojenia.",
            "body": "Inteligentne uzbrajanie obserwuje skonfigurowany czujnik zarządzany i może zażądać jednego trybu uzbrojenia po spełnieniu wyzwalacza, opóźnienia, harmonogramu, zasady kodu PIN, warunków i przerwy między uruchomieniami.",
            "title": "6. Wyzwalacze Inteligentnego uzbrajania"
          },
          "alarmReactions": {
            "bullet2": "Akcje są wykonywane po kolei przez wspólny mechanizm wykonywania akcji.",
            "bullet1": "Etykieta wyjaśnia rutynę; wybrane znaczniki stanów określają, kiedy się uruchamia.",
            "warning": "Zapobiegaj pętlom, gdy akcja reakcji może wywołać kolejne wybrane zdarzenie cyklu życia.",
            "bullet3": "Reakcja nie zmienia bezpośrednio stanu alarmu, chyba że skonfigurowana akcja wyraźnie wywołuje usługę alarmową.",
            "body": "Reakcje alarmu uruchamiają swoją listę akcji, gdy alarm wchodzi w jeden z wybranych stanów cyklu życia, w tym uzbrojony, rozbrojony, wyzwolony, oczekiwanie lub skonfigurowane stany SOS.",
            "title": "8. Reakcje alarmu"
          },
          "alarmScheduler": {
            "warning": "Testowanie wpisu Harmonogramu alarmu może uzbroić lub rozbroić prawdziwy alarm.",
            "bullet2": "Zaplanowane rozbrojenie jest celowo opcjonalne, ponieważ obniża bezpieczeństwo.",
            "bullet3": "Nadal obowiązują zwykła dostępność trybu, kontrole czujników, autoryzacja i zabezpieczenia bieżącego stanu.",
            "bullet1": "Każdy wpis określają: nazwa, stan włączenia, akcja, godzina, dni tygodnia, zasada kodu PIN, przerwa między uruchomieniami i opcjonalne akcje po sukcesie.",
            "body": "Harmonogram alarmu wysyła przez zwykły tor obsługi alarmu żądanie Uzbrój (w domu), Uzbrój (poza domem), Uzbrój (noc), Uzbrój (urlop), Uzbrój (niestandardowe pominięcie) albo wyraźnie dozwolone Rozbrój.",
            "title": "5. Harmonogram alarmu"
          },
          "tags": {
            "title": "19. Tagi",
            "body": "Tag to naklejka lub wydrukowany kod, który uzbraja, rozbraja lub uruchamia działania, gdy ktoś zeskanuje go telefonem lub centralką alarmową.",
            "bullet1": "Tag nigdy nie dowodzi, kto go zeskanował. Uzbrojenie i rozbrojenie nadal wymagają kodu PIN, osobistego tagu lub własnego telefonu danej osoby.",
            "bullet2": "Dla każdego tagu wybierz, czy na centralce alarmowej każdy może uruchomić jego działania, czy centralka najpierw pyta, kto to.",
            "bullet3": "Jeśli alarm odrzuci żądanie, pozostałe działania tagu też nie zostaną uruchomione.",
            "bullet4": "Zgubiony tag zastąpisz tutaj. Stara naklejka lub etykieta przestanie działać po zapisaniu.",
            "warning": "Każdy, kto zobaczy wydrukowany kod, może go skopiować. Przy zamkach i bramach, także garażowych, niech centralka pyta, kto to."
          }
        },
        "snapshotTabs": {
          "action_schedules": "Harmonogramy akcji",
          "vacation_schedules": "Harmonogramy urlopu",
          "alarm_scheduler": "Harmonogram alarmu",
          "reactions": "Reakcje alarmu",
          "smart_arm": "Wyzwalacze Inteligentnego uzbrajania",
          "tags": "Tagi"
        },
        "openAria": "Otwórz pomoc Przepisów",
        "intro": "Poznaj alarmowe harmonogramy i akcje RUBISE, wybierz właściwe narzędzie i testuj zmiany bez niespodzianek.",
        "safetyNote": "Niektóre testy Przepisów wykonują prawdziwe akcje, a testy Harmonogramu alarmu mogą zmienić stan alarmu. Przed użyciem Testuj przeczytaj sekcję o testach."
      },
      "devices": {
        "related": {
          "mqtt": "Otwórz Menedżer MQTT",
          "rfBridge": "Otwórz RF Bridge",
          "sensors": "Otwórz Czujniki",
          "recipes": "Otwórz Przepisy",
          "esphome": "Otwórz Menedżer ESPHome",
          "alarmSensors": "Otwórz Czujniki alarmowe",
          "alarmActions": "Otwórz Akcje alarmu",
          "eventSources": "Otwórz Źródła zdarzeń",
          "sensorAlerts": "Otwórz Alerty czujników",
          "notifications": "Otwórz Powiadomienia",
          "notificationDevices": "Otwórz Urządzenia powiadomień"
        },
        "title": "Pomoc: Urządzenia",
        "snapshotTabs": {
          "inputs": "Czujniki alarmowe",
          "mobile": "Urządzenia powiadomień",
          "outputs": "Akcje alarmu",
          "events": "Źródła zdarzeń"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Przypadki brzegowe",
            "bullet3": "Zdublowane źródło: dwa powiązania dla jednego fizycznego czujnika mogą tworzyć powtarzaną aktywność.",
            "bullet5": "Zmiana schematu zdarzenia własnego: zaktualizuj mapowania pól i przetestuj ponownie, zanim włączysz konsekwencje alarmu.",
            "warning": "Usunięcie encji Home Assistant nie usuwa automatycznie wszystkich odwołań RUBISE do jej zarządzanego czujnika lub celu akcji.",
            "bullet4": "Przywrócona encja: przed ponownym połączeniem sprawdź własność źródła, aby wewnętrznego lustra nie pomylić ze źródłem zewnętrznym.",
            "bullet2": "Usunięte urządzenie: wyłącz lub usuń jego zarządzany rekord RUBISE po upewnieniu się, że żadne Przepisy, strefy ani reguły nadal się do niego nie odwołują.",
            "bullet1": "Encja z nową nazwą: zaktualizuj lub utwórz ponownie powiązanie; stary identyfikator encji nie zmienia się automatycznie na nowy w każdym zapisanym rekordzie.",
            "body": "Rejestry encji i fizyczne integracje zmieniają się w czasie. RUBISE zachowuje zapisaną konfigurację, więc nieaktualne odwołania wymagają celowego przeglądu."
          },
          "alarmSensors": {
            "title": "4. Czujniki alarmowe",
            "bullet1": "Utwórz nowy czujnik nadaje encji nowy zarządzany identyfikator czujnika i nazwę wyświetlaną.",
            "bullet3": "Typ czujnika wybieraj według fizycznego zachowania, a nie tylko nazwy encji.",
            "bullet5": "Po połączeniu sprawdź w Czujnikach stan włączenia, powiązania i własność źródła.",
            "bullet4": "Użyj trybu tylko do alertów, gdy aktywność ma zasilać Alerty czujników bez wyzwalania uzbrojonego alarmu.",
            "example": "Dla binary_sensor.front_door utwórz czujnik Drzwi, przypisz go do Wejścia i przetestuj przejścia ze stanu zamkniętego do otwartego przy rozbrojonym alarmie.",
            "bullet2": "Powiąż z istniejącym czujnikiem dołącza encję do zarządzanego rekordu, który już reprezentuje to samo fizyczne źródło.",
            "warning": "Nie łącz tego samego fizycznego styku przez kilka aktywnych źródeł, chyba że zdublowane zdarzenia są celowo obsługiwane.",
            "body": "Połączenie zewnętrznego binary_sensor tworzy lub łączy zarządzany czujnik RUBISE z powiązaniem ha_entity_state. Powiązanie przekształca zmiany stanu Home Assistant w znormalizowaną aktywność dla stref, trybów, historii i Alertów czujników."
          },
          "eventSources": {
            "title": "6. Źródła zdarzeń",
            "example": "Zmapuj event.doorbell na zarządzany czujnik Dzwonek i akceptuj tylko typ zdarzenia press.",
            "bullet1": "Powiąż każde źródło z istniejącym zarządzanym czujnikiem lub utwórz wyraźnie nazwany docelowy czujnik.",
            "bullet4": "Mapowania nieaktywne mogą tworzyć osobne znormalizowane zdarzenie nieaktywne, gdy źródło je dostarcza.",
            "bullet3": "Dla zdarzeń magistrali wymagany jest zmapowany identyfikator czujnika; brakujące lub nieznane cele są bezpiecznie odrzucane.",
            "bullet2": "Dla encji zdarzeń wybierz akceptowane typy zdarzeń, gdy liczyć się mają tylko niektóre naciśnięcia lub gesty.",
            "warning": "Układy danych zdarzeń należą do integracji źródłowej i mogą się zmieniać. Po aktualizacji tej integracji przeprowadź test.",
            "body2": "Ręczne zewnętrzne źródło zdarzeń nasłuchuje jednej dokładnej nazwy zdarzenia magistrali Home Assistant i mapuje wybrane pola danych na identyfikator czujnika, nazwę, typ, stan i znacznik czasu.",
            "body": "Encja zdarzenia Home Assistant reprezentuje jednorazowe wystąpienie, takie jak naciśnięcie przycisku lub dzwonek do drzwi. RUBISE wykrywa zmianę jej znacznika czasu i może opcjonalnie filtrować atrybut event_type, zanim utworzy znormalizowaną aktywność czujnika."
          },
          "troubleshooting": {
            "title": "15. Rozwiązywanie problemów",
            "bullet7": "Nieaktualny widok: sprawdź stan synchronizacji i rozwiąż widoczną niezapisaną zmianę lub konflikt.",
            "bullet3": "Wejście nieaktywne: upewnij się, że encja zmienia stan, a zarządzany czujnik i powiązanie są włączone.",
            "bullet2": "Zła grupa źródła: sprawdź pochodzenie i powiązanie zarządzanego czujnika w Czujnikach lub w jego menedżerze źródła.",
            "bullet5": "Zdarzenie zignorowane: sprawdź dokładną nazwę zdarzenia, filtr typu zdarzenia, mapowanie identyfikatora czujnika i pola danych.",
            "bullet4": "Akcja niedostępna: sprawdź rejestr możliwości, flagi funkcji, dostępność encji i dokładną usługę.",
            "body": "Prześledź łańcuch od integracji będącej właścicielem przez stan Home Assistant, wykrywanie RUBISE, zapisane powiązanie i zasady aż do końcowej akcji.",
            "bullet1": "Brak encji: odśwież, upewnij się, że istnieje w Home Assistant, i sprawdź, czy jej domena jest obsługiwana przez dany widok wykrywania.",
            "bullet6": "Brak powiadomienia: przetestuj ostatecznie rozwiązane urządzenie w Powiadomieniach i sprawdź w Historii powiadomień wyniki Przyjęto, Niepowodzenie lub Pominięto."
          },
          "overview": {
            "title": "1. Co robią Urządzenia",
            "bullet1": "Czujniki alarmowe łączą wejścia aktywności z potokiem zarządzanych czujników.",
            "bullet3": "Źródła zdarzeń przekładają jednorazowe zdarzenia Home Assistant na zarządzaną aktywność czujników.",
            "bullet4": "Urządzenia powiadomień rejestrują mobilne usługi notify, ręczne usługi notify lub własne cele zdarzeń Home Assistant.",
            "example": "Styk drzwiowy może zostać tu wykryty, połączony jako Czujnik alarmowy, przypisany do strefy, a następnie oceniany przez włączone tryby uzbrojenia.",
            "body": "Urządzenia wykrywają zgodne encje już obecne w Home Assistant i pomagają połączyć je z RUBISE. Nie zastępują integracji, która jest właścicielem fizycznego urządzenia.",
            "body2": "Po wdrożeniu zarządzaj rekordami czujników alarmowych w Czujnikach, akcjami w Przepisach, routingiem powiadomień w Powiadomieniach, a sprzętem specyficznym dla źródła w Menedżerze MQTT, RF Bridge lub Menedżerze ESPHome.",
            "bullet2": "Akcje alarmu rejestrują sterowalne encje Home Assistant dla Przepisów."
          },
          "notificationDevices": {
            "title": "7. Urządzenia powiadomień",
            "bullet3": "Cele encji notify wywołują wykrytą encję notify.* przez obsługiwaną ścieżkę akcji notify. Są przydatne dla integracji, które udostępniają encje zamiast pojedynczych usług.",
            "bullet5": "Wyjścia zdarzeń wywołują skonfigurowane zdarzenie Home Assistant z ograniczoną, wersjonowaną kopertą dla automatyzacji i zewnętrznych mostków; nie są urządzeniami push.",
            "warning": "Przyjęcie przez Home Assistant wywołania usługi notify nie dowodzi, że telefon wyświetlił wiadomość ani że ktoś ją przeczytał. W przypadku innych typów celów przyjęcie również potwierdza tylko, że Home Assistant przyjął żądanie usługi, akcji lub zdarzenia.",
            "bullet1": "Cele aplikacji mobilnej używają usług notify.mobile_app_* i mogą obsługiwać akcje, zachowanie specyficzne dla platformy oraz zdarzenia potwierdzenia odbioru z Companion.",
            "bullet4": "Cele starszych usług notify zachowują zgodność z zainstalowanymi usługami notify, których nie można przedstawić jako encji notify.",
            "bullet2": "Cele push w przeglądarce HTML5 używają usługi notify HTML5 w Home Assistant. Na wysyłanie wpływa stan przeglądarki i uprawnień; potwierdzenia odbioru tylko z Companion i akcje mobilne są niedostępne.",
            "example": "Wykryj tu telefon Companion, cel przeglądarki HTML5 lub encję notify; skonfiguruj i przetestuj miejsce docelowe, a Powiadomienia otwórz tylko wtedy, gdy potrzebujesz grup, tras zdarzeń, szablonów lub Historii.",
            "body": "Urządzenia powiadomień rejestrują cele wysyłania według jednego wspólnego modelu RUBISE. Obsługiwane cele to usługi aplikacji mobilnej Companion, push w przeglądarce HTML5, encje notify, starsze usługi notify i Wyjścia zdarzeń Home Assistant. Rejestracja nie dodaje automatycznie celu do każdej reguły powiadomień.",
            "bullet8": "Użyj przepływu Testuj celu i sprawdź jego transport, efektywną politykę i wynik potwierdzenia odbioru, zanim zaufasz routingowi alarmu, SOS lub Alertów czujników.",
            "bullet7": "Skonfiguruj tu każdy cel: włączenie, język, zachowanie domyślne i dla ważności, nadpisanie głośności, potwierdzenia odbioru, eskalacja i diagnostyka platformy korzystają z kanonicznej konfiguracji Powiadomień.",
            "bullet6": "Automatyczne wykrywanie zapisuje metadane własności Home Assistant i unika po cichu łączenia celów, które tylko przypadkiem mają podobne nazwy.",
            "body2": "Każdy cel deklaruje możliwości. RUBISE zachowuje spójność routingu, języka, szablonów, grup i Historii, włączając tylko funkcje, które wybrany transport może bezpiecznie obsłużyć.",
            "bullet12": "Grupy, routing zdarzeń, szablony, własność polityki eskalacji i historia wysyłania pozostają w Powiadomieniach. Ta strona edytuje rekord celu bez duplikowania tych magazynów.",
            "bullet10": "Cele przeglądarki HTML5 obejmują naprawę, ponowne sprawdzenie, przeładowanie integracji, test i jawne wskazówki dotyczące zastąpienia. Przyjęcie usługi nie dowodzi, że przeglądarka wyświetliła powiadomienie.",
            "bullet9": "Dla osobistego urządzenia Companion przypisz jednego użytkownika RUBISE i sprawdź bezpieczne zatwierdzanie, zapasowy kod PIN, domyślną politykę akcji chronionych, ustawienia dla poszczególnych akcji i gotowość. Urządzenia współdzielone lub tylko do powiadomień nie mogą podszywać się pod użytkownika.",
            "bullet11": "Usunięcie z RUBISE jest odwracalne i wstrzymuje ponowne wykrywanie. Przywrócenie zwraca cel jako wyłączony; włącz go celowo po przejrzeniu odzyskanych tras. Trwałe usunięcie zachowuje reguły wstrzymania cyklu życia opisane przez RUBISE."
          },
          "examples": {
            "title": "12. Typowe przykłady konfiguracji",
            "bullet4": "Światło alarmowe: zarejestruj światło i dodaj reakcję na stan Wyzwolony w Przepisach.",
            "bullet1": "Styk drzwiowy: połącz binary_sensor.entry_door, wybierz Drzwi, przypisz Wejście i skonfiguruj opóźnienie wejścia.",
            "bullet5": "Zdarzenie dzwonka do drzwi: zmapuj encję zdarzenia na zarządzane źródło i użyj przepływu tylko do powiadomień.",
            "body": "Zacznij od jednego wejścia i jednego nieszkodliwego wyjścia, sprawdź całą ścieżkę, a potem dodawaj kolejne urządzenia.",
            "bullet2": "Ruch: połącz czujnik binarny ruchu, przypisz Wnętrze i włącz tę strefę tylko w odpowiednich trybach.",
            "example": "Przetestuj źródło w Home Assistant, połącz je w Urządzeniach, sprawdź w Czujnikach, przypisz jego zasady i na końcu wykonaj kontrolowany test od początku do końca.",
            "bullet3": "Ostrzeżenie o wycieku: połącz czujnik binarny wilgoci i użyj Alertów czujników lub trybu tylko do alertów, gdy nigdy nie ma wyzwalać alarmu włamaniowego."
          },
          "discovery": {
            "title": "2. Wykrywanie i własność",
            "bullet1": "Czujniki należące do MQTT są zarządzane w Menedżerze MQTT.",
            "bullet2": "Zintegrowane lub zewnętrzne czujniki RF Bridge są zarządzane w RF Bridge.",
            "bullet3": "Powiązania encji Home Assistant i własne zarządzane rekordy są zarządzane w Czujnikach.",
            "bullet4": "Lustra utworzone przez RUBISE są grupowane osobno, aby nie były łączone po raz drugi.",
            "bullet5": "Wykrywanie nie odbiera własności integracji Home Assistant, która utworzyła encję.",
            "warning": "Nie wiąż lustra RUBISE z powrotem z RUBISE. Użyj akcji zarządzania źródłem widocznej obok wiersza.",
            "example": "Zintegrowany czujnik binarny RF Bridge ma w Urządzeniach charakter informacyjny, ponieważ jego sparowany zarządzany czujnik już istnieje w RF Bridge i w Czujnikach.",
            "body": "Odświeżenie odczytuje bieżące stany Home Assistant i metadane rejestru. RUBISE klasyfikuje zarządzane źródła na podstawie zapisanych danych pochodzenia i powiązań, zanim użyje metadanych encji o niższej pewności."
          },
          "safeTesting": {
            "title": "14. Lista kontrolna bezpiecznego testowania",
            "bullet1": "Najpierw sprawdź stan lub zdarzenie encji źródłowej w Home Assistant.",
            "bullet4": "Dla powiadomień wyślij najpierw do jednego urządzenia testowego, a dopiero potem testuj grupy.",
            "bullet2": "Połącz jedno urządzenie i potwierdź jego zarządzany rekord oraz własność źródła.",
            "bullet6": "Na koniec przejrzyj Historię alarmu, Historię powiadomień i diagnostykę źródeł.",
            "bullet3": "Dla akcji wybierz nieszkodliwy stan docelowy i unikaj odblokowania, syreny oraz destrukcyjnych skryptów.",
            "body": "Testuj przy rozbrojonym alarmie, gdy ludzie są poinformowani i dostępna jest znana metoda rozbrojenia.",
            "warning": "Okno pomocy Urządzeń jest tylko do odczytu, ale elementy sterujące Testuj w innych miejscach mogą wykonywać prawdziwe wywołania usług.",
            "bullet5": "Dla wejść alarmu uzbrój kontrolowany tryb, sprawdź zamierzone opóźnienie i rozbrój, zanim przejdziesz dalej."
          },
          "compatibility": {
            "title": "3. Zgodne encje Home Assistant",
            "bullet2": "Źródła zdarzeń używają encji event.*; zewnętrzne źródła zdarzeń mogą też nasłuchiwać nazwanego zdarzenia magistrali Home Assistant.",
            "bullet1": "Klasa urządzenia Home Assistant zmienia znaczenie i sposób wyświetlania, ale nie dowodzi, że czujnik nadaje się do użycia w alarmie.",
            "bullet3": "Encje niedostępne i nieznane pozostają widoczne do diagnozy, ale nie należy na nich polegać, dopóki ich integracja nie będzie sprawna.",
            "example": "Liczbowy czujnik temperatury nie jest bezpośrednio wejściem alarmu. Utwórz w Home Assistant pomocnika Threshold lub szablonowy czujnik binarny, a następnie połącz ten czujnik binarny.",
            "body2": "Automatyczne wykrywanie akcji wyświetla encje light, switch, button, select, number, script, scene i siren. Rejestr możliwości może dodatkowo modelować cele lock, cover, fan, input_boolean i media_player, gdy są rejestrowane obsługiwanymi lub ręcznymi procesami.",
            "body": "Wykrywanie wejść alarmu akceptuje encje binary_sensor. Rozpoznaje klasy urządzeń: drzwi, otwarcie, ruch, okno, drzwi garażowe, obecność, dym, wilgoć, wibracje, gaz, tlenek węgla, sabotaż, zamek, dźwięk, problem, bezpieczeństwo i bateria, a inne czujniki binarne pozostają dostępne do celowego ręcznego przeglądu."
          },
          "manualFallbacks": {
            "title": "8. Ręczne dodawanie i rozwiązania zapasowe",
            "bullet1": "Dodaj ręczny czujnik alarmowy przyjmuje dokładny identyfikator encji binary_sensor.",
            "bullet4": "Ręczne źródła zdarzeń wymagają dokładnej nazwy zdarzenia i jawnych mapowań pól.",
            "bullet2": "Ręczne cele akcji wymagają dokładnej encji lub ścieżki usługi i należy je testować ostrożnie.",
            "bullet3": "Ręczne usługi notify pomijają prefiks notify., jeśli tak formularz opisuje identyfikator usługi.",
            "warning": "Nigdy nie wklejaj tokenów dostępu, haseł, kodów PIN, wartości tagów, sekretów webhooków ani poświadczeń brokera do nazw lub danych zdarzeń.",
            "bullet5": "Wpis ręczny nadal zależy od integracji Home Assistant, która jest jego właścicielem, i może stać się niedostępny, jeśli ta encja lub usługa zostanie przemianowana.",
            "example": "Jeśli obsługiwana usługa notify jest zainstalowana, ale nie została wykryta, dodaj jej dokładną usługę notify i wyślij test o niskim ryzyku w Powiadomieniach.",
            "body": "Ręczne dodawanie służy do encji lub usług, których bezpieczne wykrywanie nie może sklasyfikować. Wymaga dokładnych identyfikatorów i nie omija zwykłej walidacji."
          },
          "statesTesting": {
            "title": "11. Stany, dostępność i testowanie",
            "bullet2": "Potwierdź, że encje zdarzeń aktualizują się przy każdym zamierzonym naciśnięciu lub geście.",
            "bullet4": "Potwierdź, że usługi powiadomień są włączone, i przetestuj każde ostatecznie rozwiązane urządzenie.",
            "bullet5": "Powtórz testy po zmianie nazw encji, przeładowaniu integracji, aktualizacjach oprogramowania sprzętowego lub zmianach rejestru.",
            "bullet1": "Zanim połączysz czujniki binarne, potwierdź w Narzędziach deweloperskich Home Assistant, że przełączają się między stanem wyłączonym a włączonym.",
            "bullet3": "Potwierdź, że cele akcji udostępniają oczekiwaną obsługiwaną akcję, i przed testem sprawdź ostrzeżenia.",
            "example": "Drzwi pokazane jako niedostępne należy naprawić w ich integracji, zanim zaczną się testy trybów alarmu.",
            "body": "Stan encji Home Assistant to dane operacyjne na żywo. RUBISE nie czyni niedostępnej encji niezawodną przez samo jej zarejestrowanie."
          },
          "limits": {
            "title": "16. Ograniczenia i zaawansowane wskazówki dotyczące Home Assistant",
            "bullet1": "W tym procesie Urządzeń bezpośrednimi wejściami alarmu są tylko encje binary_sensor.",
            "bullet3": "Zdarzenia własne i ręczne rozwiązania zapasowe usług wymagają zaawansowanej wiedzy o Home Assistant.",
            "bullet4": "Użyj pomocników Threshold lub Template w Home Assistant, aby znormalizować nieobsługiwane dane, zanim trafią do RUBISE.",
            "bullet5": "Do konfiguracji i diagnostyki specyficznej dla źródła użyj Menedżera MQTT, RF Bridge lub Menedżera ESPHome.",
            "bullet2": "Wykrywanie opiera się na domenie i nie gwarantuje, że fizyczne urządzenie nadaje się do zastosowań w zabezpieczeniach.",
            "bullet6": "RUBISE nie naprawia zasięgu radiowego, dostarczania powiadomień push na telefony, oprogramowania sprzętowego urządzeń ani niedostępnych integracji Home Assistant.",
            "example": "Złożone przekształcenia zachowaj w pomocnikach lub automatyzacjach Home Assistant, a RUBISE udostępnij mały, stabilny kontrakt czujnika binarnego, zdarzenia lub usługi.",
            "body": "Urządzenia celowo zapewniają bezpieczne wdrażanie, a nie uniwersalny edytor encji ani kreator automatyzacji. Home Assistant nadal odpowiada za integracje, pomocników, szablony, zmiany rejestru encji i dostępność usług."
          },
          "unsupportedData": {
            "title": "10. Dostosowanie nieobsługiwanych danych",
            "bullet3": "Przypisz odpowiednią klasę urządzenia czujnika binarnego, aby Home Assistant czytelnie przedstawiał stany włączony i wyłączony.",
            "bullet1": "Użyj pomocnika Threshold, gdy czujnik liczbowy ma stać się aktywny powyżej lub poniżej limitu.",
            "bullet2": "Użyj szablonowego czujnika binarnego dla warunków obejmujących kilka encji lub niestandardowe stany.",
            "bullet4": "Użyj delay_on lub delay_off w szablonowym czujniku binarnym, gdy szum źródła wymaga celowej stabilizacji.",
            "warning": "RUBISE używa stanu czujnika binarnego, który otrzymuje. Zły próg lub szablon może powodować fałszywe alarmy albo ukryć prawdziwy stan.",
            "body": "Wejścia alarmu RUBISE to binarne źródła aktywności. Przekształć dane liczbowe, tekstowe lub złożone w sensowny czujnik binarny Home Assistant, zanim go połączysz.",
            "example": "Aktualny wzorzec YAML w Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Gdy wystarcza jeden próg liczbowy, preferuj pomocnika Threshold."
          },
          "customEvents": {
            "title": "9. Wyjścia zdarzeń i automatyzacje zgodności",
            "bullet1": "Użyj stałej nazwy zdarzenia pisanej małymi literami, zgodnej z regułami walidacji projektu, i udokumentuj nasłuchującego, który jest jej właścicielem.",
            "bullet3": "Wyjście minimalne pomija opcjonalne szczegóły dla integracji, które potrzebują tylko kontekstu routingu i wyniku; wyjście standardowe zawiera zwykłe bezpieczne pola do rozwiązywania problemów.",
            "bullet4": "Konsumenci zdarzeń muszą zweryfikować wersję schematu i pola, zanim zadziałają, i powinni ignorować pola, których nie rozumieją.",
            "example": "Utwórz cel Wyjścia zdarzenia, nasłuchuj jego zdarzenia w automatyzacji Home Assistant, zweryfikuj wersję koperty i przekaż tylko pola wymagane przez miejsce docelowe.",
            "warning": "Nie przekazuj pełnej koperty zdarzenia do niezaufanego systemu. Nawet zredagowany kontekst powiadomienia może ujawnić informacje o gospodarstwie domowym, alarmie, incydencie lub odbiorcach.",
            "bullet2": "Koperta kanoniczna jest wersjonowana i ograniczona. Identyfikuje zdarzenie, kategorię, migawkę celu, wyrenderowaną treść, politykę, bezpieczny kontekst i znacznik czasu, nie ujawniając wykonywalnych sekretów akcji.",
            "body": "Wyjścia zdarzeń pozwalają RUBISE wysłać zdarzenie magistrali Home Assistant dla automatyzacji lub mostka zgodności. Używają tego samego modelu routingu powiadomień, ale nie wywołują telefonu, przeglądarki ani usługi notify.",
            "bullet5": "Zadbaj o idempotentność konsumentów, ponieważ restarty, ponowienia lub zdublowane zdarzenia źródłowe mogą wpływać na zewnętrzne przepływy pracy.",
            "body2": "Wybierz tryb bezpośredni dla skonfigurowanej nazwy zdarzenia albo tryb współdzielony dla wspólnego zdarzenia wyjściowego RUBISE. Ustawienia standardowe i minimalne określają, ile bezpiecznego kontekstu jest dołączane."
          },
          "alarmActions": {
            "bullet1": "Światła i przełączniki zwykle obsługują włączenie, wyłączenie i przełączenie.",
            "bullet4": "Akcje odblokowania i syreny są oznaczone jako ryzykowne i mogą wymagać potwierdzenia.",
            "bullet3": "Syreny mogą udostępniać ton, czas trwania i głośność; ich aktywacja to prawdziwy test o dużym wpływie.",
            "example": "Zarejestruj światło w korytarzu, a następnie użyj Reakcji alarmu w Przepisach, aby włączać je tylko po wystąpieniu stanu Wyzwolony.",
            "warning": "Akcja Testuj może wywołać prawdziwą usługę Home Assistant. Ostrzeż domowników i wybierz nieszkodliwy stan przed testem.",
            "bullet5": "Ręczna usługa zapasowa jest zaawansowana, może nie dać się przetestować i musi używać dokładnej domeny, usługi i identyfikatora encji.",
            "bullet2": "Skrypty są uruchamiane, sceny aktywowane, przyciski naciskane, zamki zamykane lub otwierane, a rolety otwierane, zamykane lub zatrzymywane, gdy jest to obsługiwane.",
            "body": "Akcje alarmu rejestrują cele, którymi Przepisy mogą sterować po zdarzeniach alarmu lub według harmonogramów. Wykrywanie możliwości ogranicza każdy cel do akcji obsługiwanych przez jego domenę Home Assistant i flagi funkcji.",
            "title": "5. Akcje alarmu"
          }
        },
        "openAria": "Otwórz pomoc Urządzeń",
        "snapshot": {
          "notifications": "Miejsca docelowe powiadomień",
          "current": "Bieżący widok Urządzeń",
          "inputs": "Wykryte czujniki binarne",
          "events": "Wykryte encje zdarzeń",
          "outputs": "Wykryte encje akcji"
        },
        "intro": "Dowiedz się, jak RUBISE wykrywa encje Home Assistant i łączy czujniki alarmowe, cele akcji, źródła zdarzeń i miejsca docelowe powiadomień.",
        "safetyNote": "Urządzenia to centrum wdrażania. Połączenie encji zmienia konfigurację RUBISE, ale ten przewodnik tylko do odczytu nigdy nie zapisuje, nie testuje ani nie steruje urządzeniem."
      },
      "sensors": {
        "related": {
          "rfBridge": "Otwórz RF Bridge",
          "sos": "Otwórz SOS / Przymus",
          "zones": "Otwórz Strefy",
          "modes": "Otwórz Tryby",
          "sensorAlerts": "Otwórz Alerty czujników",
          "history": "Otwórz Historię alarmu",
          "mqttDiagnostics": "Otwórz diagnostykę MQTT",
          "recipes": "Otwórz Wyzwalacze Inteligentnego uzbrajania",
          "mqtt": "Otwórz ustawienia czujników MQTT",
          "devices": "Otwórz czujniki alarmowe w Urządzeniach"
        },
        "title": "Pomoc: Czujniki",
        "sections": {
          "bestPractices": {
            "title": "Dobre praktyki",
            "body": "Preferuj jawną tożsamość, jedno źródło prawdy i ostrożne ustawienia domyślne.",
            "bullet2": "Nie kieruj luster zgodności z powrotem do potoku, z którego pochodzą.",
            "bullet4": "Nieznane lub niedostępne źródła trzymaj poza chronionymi trybami do czasu weryfikacji.",
            "bullet5": "Przed usunięciem czujnika udokumentuj zależności stref, trybów, alertów, SOS i przepisów.",
            "bullet1": "Używaj stałych identyfikatorów i opisowych nazw wskazujących fizyczną lokalizację i przeznaczenie.",
            "bullet3": "Odrzucaj zachowane (retained) wejścia alarmu i weryfikuj źródła MQTT lub zdarzeń w zaufanej sieci."
          },
          "troubleshooting": {
            "title": "Rozwiązywanie problemów",
            "body": "Prześledź awarię od transportu źródła przez tożsamość, mapowanie i zasady do końcowego wyniku alarmu.",
            "bullet6": "Nieoczekiwane duplikaty: sprawdź wiele powiązań, przekazywanie zdarzeń zgodności i lustrzane encje.",
            "bullet5": "Niezgodność RF: sprawdź sparowany protokół i kod oraz ewentualną kolizję między zintegrowaną a zewnętrzną zgodnością.",
            "bullet4": "Encja HA zignorowana: upewnij się, że encja nadal istnieje, jest dostępna i weszła w skonfigurowany stan aktywny.",
            "bullet2": "Wiersz jest, ale brak alarmu: sprawdź stan włączenia, umieszczenie tylko do alertów, strefę, bieżący tryb, mapowanie zdarzenia i stan alarmu.",
            "bullet3": "MQTT zignorowany: sprawdź gotowość subskrypcji, flagę retain, dokładne mapowanie tekstu, ścieżkę JSON, wspólny identyfikator czujnika i przyczynę w diagnostyce.",
            "bullet1": "Brak wiersza: sprawdź, czy menedżer źródła jest włączony, subskrybuje lub nasłuchuje oraz używa oczekiwanego tematu, encji, kodu lub typu zdarzenia."
          },
          "sources": {
            "title": "Własność źródła",
            "bullet3": "Encja HA: Home Assistant jest właścicielem encji źródłowej; RUBISE obserwuje jej stan przez powiązanie.",
            "bullet4": "Własne: RUBISE lub zewnętrzna integracja odpowiada za dostarczanie zdarzeń dla ręcznie utworzonej tożsamości.",
            "bullet5": "Niezarządzane: aktywność istnieje bez kanonicznego zarządzanego rekordu i nie jest automatycznie zaufana.",
            "bullet1": "Zintegrowany RF Bridge: RF Bridge odpowiada za parowanie i metadane radiowe; Menedżer czujników odzwierciedla zarządzaną tożsamość.",
            "bullet6": "Normalizacja zdarzeń zewnętrznych: mapowanie przekłada wybrane zdarzenie Home Assistant na zarządzane zdarzenie czujnika.",
            "bullet2": "MQTT: Menedżer MQTT odpowiada za subskrypcje i transport danych; powiązanie w Czujnikach mapuje dane na znormalizowane zdarzenia.",
            "body": "Etykieta źródła wskazuje, który podsystem odpowiada za wykrywanie i transport. Menedżer czujników odpowiada za wspólną tożsamość i zasady alarmu."
          },
          "ha": {
            "title": "Czujniki encji Home Assistant",
            "bullet3": "Wybierz stany aktywne zgodne z rzeczywistą domeną i klasą urządzenia encji.",
            "bullet1": "Użyj Urządzenia -> Czujniki alarmowe, aby wykryć i połączyć obsługiwane encje binary_sensor.",
            "bullet4": "Nie wiąż lustra zgodności utworzonego przez RUBISE z powrotem z tym samym potokiem czujników.",
            "body": "Powiązania encji Home Assistant obserwują istniejącą encję i przekładają skonfigurowane stany aktywne na zdarzenia RUBISE.",
            "bullet2": "Encja źródłowa pozostaje własnością Home Assistant; jej usunięcie tam pozostawia powiązanie RUBISE niedostępne do czasu naprawy lub usunięcia."
          },
          "zonesModes": {
            "title": "Strefy i tryby uzbrojenia",
            "bullet2": "Przeniesienie czujnika zmienia reguły trybów na poziomie strefy, które go dotyczą.",
            "bullet3": "Wyjątki czujników dla danego trybu mogą nadpisać szersze zachowanie strefy.",
            "bullet1": "Nowe czujniki mogą zaczynać jako Nieprzypisane, dopóki celowo ich nie umieścisz.",
            "body": "Strefy grupują czujniki według obszaru lub przeznaczenia. Tryby uzbrojenia decydują, które strefy i wyjątki czujników są chronione.",
            "bullet4": "Po zmianie strefy czujnika drzwi, obwodu lub wnętrza sprawdź zasady opóźnienia wejścia i natychmiastowego wyzwolenia."
          },
          "edgeCases": {
            "title": "Ważne przypadki brzegowe",
            "bullet2": "Niedostępna encja Home Assistant nie może dostarczyć nowego przejścia stanu.",
            "bullet3": "Zachowana (retained) wiadomość MQTT może zostać odebrana, a mimo to celowo odrzucona.",
            "bullet1": "Wyłączony czujnik może nadal mieć starą historię, ale normalnie nie uczestniczy w działaniu.",
            "bullet5": "Usunięcie i ponowne utworzenie identyfikatora oznacza nową instancję czujnika, nawet jeśli widoczny identyfikator został użyty ponownie.",
            "body": "Źródło może być sprawne, a mimo to jego powiązanie lub zasady uniemożliwiają wynik alarmu, i odwrotnie.",
            "bullet4": "Dwa powiązania dla jednej tożsamości mogą tworzyć zdublowaną aktywność, chyba że źródło dostarcza stabilne identyfikatory zdarzeń lub działa przerwa między alertami."
          },
          "security": {
            "title": "Bezpieczeństwo i prywatność",
            "bullet1": "Używaj uwierzytelnionego MQTT, ograniczonego dostępu sieciowego, dokładnych tematów i niezachowanych (non-retained) komunikatów bezpieczeństwa.",
            "bullet4": "Stosuj zasadę najmniejszych uprawnień dla integracji zewnętrznych i wyłącz skompromitowane źródło, zanim zaczniesz je badać.",
            "bullet2": "Edycje czujników, usuwanie, mapowania zdarzeń zewnętrznych i ustawienia źródeł chroń istniejącymi zasadami Blokady konfiguracji.",
            "bullet3": "Zwykła diagnostyka nie powinna ujawniać surowych danych, poświadczeń, kodów PIN, tagów, sekretów webhooków ani współrzędnych.",
            "body": "Wejścia czujników mogą inicjować akcje bezpieczeństwa, dlatego transporty i dostęp do konfiguracji należy traktować jako zaufane powierzchnie sterowania.",
            "warning": "Zaufany transport nie czyni zaufanym każdego przychodzącego identyfikatora czujnika. Tożsamość i zasady nadal trzeba skonfigurować celowo."
          },
          "useCases": {
            "title": "Typowe wzorce konfiguracji",
            "body": "Wybierz jedną wyraźną ścieżkę własności dla każdego fizycznego źródła.",
            "bullet5": "Integracja zdarzeń firm trzecich: mapowanie zdarzenia zewnętrznego na stały zarządzany identyfikator.",
            "bullet2": "PIR wewnątrz: mapowanie ruchu aktywny/nieaktywny z grupowaniem aktywności dla czytelnej historii.",
            "bullet4": "Istniejące urządzenie MQTT: powiązanie z dokładnym tematem dla czujnika, z wyłączonymi wiadomościami zachowanymi (retained).",
            "bullet1": "Styk drzwiowy: mapowanie stanu otwarty/zamknięty, strefa wejścia lub obwodu, opcjonalne opóźnienie wejścia.",
            "bullet3": "Czujnik dymu lub wody: jawne mapowanie wykryto/spoczynek, alerty nastawione na bezpieczeństwo i starannie dobrany udział w alarmie."
          },
          "custom": {
            "title": "Własne zarządzane czujniki",
            "bullet3": "Zewnętrzna integracja nadal odpowiada za niezawodne dostarczanie i deduplikację.",
            "bullet1": "Własny czujnik bez powiązania jest nieaktywny, dopóki wstrzyknięcie lub integracja nie prześle aktywności.",
            "warning": "Ręczne wstrzyknięcie to test operacyjny i może wyzwolić alarm, jeśli pozwalają na to bieżące zasady.",
            "bullet2": "Zachowaj ten sam identyfikator czujnika przez cały okres istnienia jednego fizycznego źródła, aby strefy, historia i reguły pozostały spójne.",
            "body": "Własny czujnik to stała zarządzana tożsamość do ręcznych testów lub dla zewnętrznej integracji, która nie korzysta z wbudowanego menedżera źródeł."
          },
          "overview": {
            "title": "Co robi Menedżer czujników",
            "bullet3": "Sama historia aktywności nie sprawia automatycznie, że nieznane źródło staje się zaufane lub zdolne do wyzwolenia alarmu.",
            "bullet2": "RF Bridge, MQTT, encje Home Assistant, integracje własne i zdarzenia zewnętrzne trafiają do jednego znormalizowanego potoku czujników.",
            "bullet1": "Zarządzany czujnik ma stały identyfikator czujnika, nazwę wyświetlaną, typ, stan włączenia, metadane źródła, powiązania i kontekst zasad.",
            "body": "Menedżer czujników to kanoniczny rejestr tożsamości czujników i zasad alarmu. Sekcje źródeł to widoki tych samych zarządzanych rekordów, a nie osobne bazy czujników."
          },
          "controls": {
            "title": "Co zmieniają elementy sterujące",
            "warning": "Wstrzyknięcie aktywności korzysta z prawdziwego potoku czujników. Używaj go tylko do celowego testu.",
            "bullet2": "Reset statystyk czyści pochodne liczniki, a nie zarządzany czujnik ani jego konfigurację.",
            "bullet4": "Usuń uwzględnia źródło i po potwierdzeniu usuwa zarządzany rekord wraz z należącymi do niego odwołaniami.",
            "body": "Edycja zmienia pola tożsamości i zasad. Elementy sterujące powiązaniami zmieniają sposób, w jaki źródło trafia do tej tożsamości.",
            "bullet3": "Wyczyść historię usuwa zapisaną aktywność zgodnie z zabezpieczeniami konserwacji, a nie definicję czujnika.",
            "bullet1": "Włączenie lub wyłączenie decyduje, czy czujnik uczestniczy w normalnym przetwarzaniu; nie usuwa historii."
          },
          "mqtt": {
            "title": "Czujniki i powiązania MQTT",
            "bullet4": "Zachowane (retained) komunikaty bezpieczeństwa są domyślnie odrzucane, aby zapobiec ich odtworzeniu po restarcie.",
            "bullet3": "Wspólne tematy mogą wymagać zgodnego identyfikatora czujnika, aby jedna wiadomość trafiała tylko do właściwego powiązania.",
            "warning": "Nigdy nie publikuj poleceń, poświadczeń, skanów tagów ani zdarzeń aktywnych czujników alarmu z flagą retain MQTT.",
            "bullet1": "Powiązanie dla czujnika subskrybuje jeden dokładny, niezarezerwowany temat i mapuje skonfigurowane wartości tekstowe lub JSON.",
            "bullet2": "Mapowania tekstu są domyślnie dokładne i rozróżniają wielkość liter. Ścieżki JSON to proste ścieżki właściwości rozdzielone kropkami, a nie pełne wyrażenia JSONPath.",
            "bullet5": "Nieprawidłowe, niezmapowane, niezgodne, zachowane (retained) lub niesubskrybowane dane nie wyzwalają alarmu; bezpieczną przyczynę znajdziesz w Diagnostyce MQTT.",
            "body": "MQTT może dostarczać znormalizowane ogólne zdarzenia czujników lub proste dane stanu dla poszczególnych czujników. Obie ścieżki trafiają do normalnego potoku zarządzanych czujników."
          },
          "unmanaged": {
            "title": "Niezarządzane źródła aktywności",
            "bullet2": "Awansuj źródło dopiero po ustaleniu jego pochodzenia, typu i docelowej strefy.",
            "bullet1": "Są widoczne do przeglądu i diagnostyki, ale nie są automatycznie zaufane jako zwykłe czujniki alarmu.",
            "bullet3": "Zasady automatycznego awansu powinny ograniczać się do zaufanych transportów i poprawnie sformułowanych znormalizowanych zdarzeń.",
            "body": "Wiersze niezarządzane pojawiły się w aktywności lub statystykach, ale nie mają jeszcze kanonicznego rekordu zarządzanego czujnika.",
            "warning": "Nieznany identyfikator może być szumem, nieaktualną integracją lub niezaufanym źródłem zdarzeń. Zbadaj go przed awansem."
          },
          "externalEvents": {
            "title": "Normalizacja zdarzeń zewnętrznych",
            "bullet3": "Podgląd weryfikuje mapowanie bez wysyłania zdarzenia alarmu.",
            "bullet4": "Obsługa nieznanego czujnika określa, czy nowa tożsamość jest ignorowana, przeglądana, czy awansowana.",
            "warning": "Normalizuj tylko zdarzenia z zaufanych integracji. W przeciwnym razie zdarzenie Home Assistant może stać się wejściem alarmu.",
            "bullet2": "Użyj stałego identyfikatora czujnika dla jednego dedykowanego źródła albo ścieżki dynamicznej dla zaufanego strumienia zdarzeń z wielu czujników.",
            "body": "Mapowanie zdarzenia zewnętrznego nasłuchuje jednego typu zdarzenia Home Assistant i przekształca jego pola w znormalizowane zdarzenie czujnika RUBISE.",
            "bullet1": "Skonfiguruj typ zdarzenia oraz ścieżki właściwości identyfikatora czujnika i zdarzenia; nazwa, typ, stan i znacznik czasu są opcjonalne."
          },
          "testing": {
            "title": "Bezpieczne dodawanie i testowanie czujnika",
            "bullet4": "Podczas każdego testu na żywo miej pod ręką autoryzowaną metodę rozbrojenia.",
            "warning": "Narzędzia podglądu niczego nie zmieniają; Wstrzyknięcie aktywności i prawdziwe zdarzenia źródeł już tak.",
            "bullet1": "Najpierw użyj parowania RF, Diagnostyki MQTT, stanu encji Home Assistant lub własnego testu integracji źródłowej.",
            "bullet2": "Potwierdź zarządzany identyfikator, typ, stan włączenia, strefę, udział w trybach i oczekiwane mapowanie aktywny/spoczynek.",
            "bullet3": "Pierwszy fizyczny test aktywności wykonaj przy rozbrojonym alarmie i sprawdź historię, zanim przetestujesz kontrolowany tryb uzbrojenia.",
            "body": "Zacznij od właściciela źródła, utwórz lub wykryj tożsamość, sprawdź jej powiązanie, a przed testem przy uzbrojeniu potwierdź zasady."
          },
          "pipeline": {
            "title": "Znormalizowany potok zdarzeń",
            "bullet4": "Znormalizowane zdarzenie może zaktualizować stan i historię bez wyzwalania alarmu.",
            "bullet1": "Transport źródła odbiera zdarzenie, a następnie przypisuje je do zarządzanej tożsamości czujnika.",
            "bullet2": "Typ czujnika i zmapowane zdarzenie określają zachowanie: aktywny, nieaktywny, otwarty, zamknięty, wykryto lub spoczynek.",
            "bullet3": "O wyniku decydują stan włączenia, umieszczenie tylko do alertów, członkostwo w strefie, zasady trybu, opóźnienie wejścia i inne zabezpieczenia.",
            "body": "RUBISE przekłada każde obsługiwane źródło na znormalizowane zdarzenie czujnika, zanim zastosuje reguły czujnika, strefy, trybu i alarmu."
          },
          "identity": {
            "title": "Tożsamość czujnika i stałe identyfikatory",
            "bullet1": "Zmiana nazwy wyświetlanej nie zmienia identyfikatora czujnika.",
            "bullet3": "Faktyczne usunięcie zarządzanego czujnika usuwa należące do niego odwołania i zwalnia identyfikator do celowego ponownego użycia.",
            "warning": "Nie umieszczaj kodów PIN, tagów, poświadczeń, współrzędnych ani innych sekretów w identyfikatorach ani nazwach czujników.",
            "bullet2": "Kilka powiązań może zasilać tę samą zarządzaną tożsamość, jeśli reprezentują ten sam fizyczny czujnik.",
            "body": "Identyfikator czujnika to wewnętrzny kontrakt RUBISE między powiązaniami, strefami, trybami, historią, alertami, przepisami i integracjami."
          },
          "states": {
            "title": "Typy czujników, stany i zdarzenia",
            "bullet1": "Źródła drzwi, styków i okien zwykle mapują się na otwarty i zamknięty.",
            "bullet4": "Nieznane typy są traktowane ostrożnie, dopóki nie zostanie skonfigurowane ich znaczenie.",
            "bullet3": "Dym, tlenek węgla, woda i wibracje powinny używać jawnych mapowań wykryto/spoczynek lub mokro/sucho.",
            "bullet5": "Zdarzenia pilotów i przycisków wymagają jawnych zasad, zanim będą mogły żądać akcji alarmu, SOS lub przepisów.",
            "bullet2": "Źródła ruchu i PIR zwykle mapują się na aktywny i nieaktywny; powtarzaną aktywność można grupować na potrzeby wyświetlania bez opóźniania pierwszego zdarzenia alarmu.",
            "body": "Typ czujnika nadaje zdarzeniom znaczenie. Drzwi i styki mają stan; ruch, wibracje, dym, woda i wejścia pilotów mogą mieć inną semantykę aktywności i spoczynku."
          },
          "sosRecipes": {
            "title": "SOS, przepisy i wejścia zdalne",
            "bullet3": "Czujnikom pilotów i przycisków należy przypisać jeden wyraźny cel, aby uniknąć zdublowanych akcji.",
            "body": "Źródła alarmowe i wyzwalacze automatyzacji korzystają z jawnych zasad nałożonych na zarządzaną tożsamość czujnika.",
            "bullet1": "Źródła SOS / Przymus są konfigurowane osobno i mogą służyć tylko do sytuacji zagrożenia lub także uczestniczyć w alarmie.",
            "warning": "Wejścia alarmowe i automatyzacji testuj dopiero po ostrzeżeniu wszystkich osób, które mogą otrzymać powiadomienia lub akcje sprzętowe.",
            "bullet2": "Wyzwalacze Inteligentnego uzbrajania mogą żądać uzbrojenia przez normalny potok alarmu; nigdy nie omijają jego reguł stanu ani autoryzacji."
          },
          "history": {
            "title": "Historia, statystyki i mapa cieplna",
            "bullet4": "Historia alarmu zapisuje wyniki alarmu, a nie każdy komunikat na poziomie transportu.",
            "bullet3": "Diagnostyka RF i dzienniki źródeł mogą przechowywać kontekst transportu osobno od zwykłej historii czujnika.",
            "bullet2": "Reset statystyk, wyczyszczenie historii aktywności, czyszczenie mapy cieplnej i usunięcie zarządzanego czujnika to odrębne operacje.",
            "bullet1": "Grupowanie aktywności zmienia tylko prezentację; pierwsze znormalizowane zdarzenie nadal od razu trafia do oceny alarmu.",
            "body": "Aktywność czujników zasila ostatnią aktywność, historię czujnika, statystyki, analitykę mapy cieplnej i kontekst incydentów alarmu."
          },
          "rf": {
            "title": "Zintegrowane i zewnętrzne czujniki RF",
            "warning": "Przed testowaniem źródła RF przy uzbrojonym alarmie sprawdź protokół, kod, typ czujnika i strefę.",
            "bullet3": "Zewnętrzne zdarzenia zgodności są tylko wyjściowe i nigdy nie są przyjmowane z powrotem do RUBISE jako obserwacje RF.",
            "bullet4": "Usunięcie zintegrowanego czujnika RF usuwa jego sparowany rekord RF Bridge przez menedżera, który jest jego właścicielem.",
            "bullet1": "Edytuj tutaj zarządzaną nazwę lub typ; zintegrowane metadane RF są synchronizowane z powrotem do sparowanego rekordu.",
            "bullet2": "Opcjonalne binarne czujniki RF w Home Assistant to lustra zgodności, a nie drugie źródło, które należy odsyłać z powrotem do RUBISE.",
            "body": "Sparuj i diagnozuj zintegrowane czujniki 433 MHz w RF Bridge. Sparowany rekord jest odzwierciedlany w Menedżerze czujników z tym samym stałym identyfikatorem czujnika."
          },
          "alerts": {
            "title": "Alerty czujników i czujniki tylko do alertów",
            "bullet2": "Aktywność czujnika tylko do alertów może nadal pojawiać się w historii czujnika i diagnostyce.",
            "bullet3": "Harmonogramy, przerwy między alertami, miejsca docelowe i sposób wysyłania należą do reguły Alertów czujników.",
            "warning": "Przeniesienie chronionego czujnika do trybu tylko do alertów usuwa go z wyzwalania alarmu w każdym trybie.",
            "body": "Alerty czujników mogą powiadamiać o aktywności czujnika niezależnie od głównego cyklu alarmu.",
            "bullet1": "Ukryta strefa tylko do alertów utrzymuje czujnik dostępnym dla Alertów czujników, wyłączając go ze zwykłego wyzwalania alarmu."
          }
        },
        "snapshot": {
          "managed": "Zarządzane czujniki",
          "enabled": "Włączone czujniki",
          "alertOnly": "Czujniki tylko do alertów",
          "unassigned": "Nieprzypisane czujniki",
          "externalMappings": "Mapowania zdarzeń zewnętrznych",
          "unmanaged": "Niezarządzane źródła aktywności"
        },
        "intro": "Poznaj tożsamość czujnika, własność źródła, powiązania, udział w alarmie, testowanie i bezpieczne usuwanie w RUBISE Home Alarm.",
        "safetyNote": "Zmiany czujników mogą zmienić to, co wyzwala alarm. Zanim na nim polegasz, sprawdź strefę czujnika, stan włączenia, powiązania i udział w trybach."
      },
      "cameras": {
        "snapshot": {
          "managed": "Zarządzane kamery",
          "alerts": "Kanały z włączonymi alertami",
          "alarm": "Kanały z włączonym alarmem"
        },
        "related": {
          "sensors": "Otwórz Czujniki",
          "zones": "Otwórz Strefy",
          "modes": "Otwórz Tryby",
          "alerts": "Otwórz Alerty czujników",
          "cameras": "Otwórz Kamery"
        },
        "sections": {
          "testing": {
            "title": "Testowanie",
            "bullet1": "Test nie wstrzymuje produkcyjnej obsługi alarmu. Testuj ostrożnie przy uzbrojonym alarmie.",
            "bullet2": "Sprawdź ostatnie wykrycie, dostępność źródła, głębokość kolejki i stan ponownego łączenia ONVIF.",
            "body": "Uruchom bierny test wykrywania kamery, wyzwól osobno Osobę i ogólny Ruch i potwierdź, że do ścieżki alarmu trafia tylko skonfigurowany czujnik Osoba."
          },
          "privacy": {
            "title": "Prywatność",
            "warning": "Nie umieszczaj adresów URL strumieni z hasłami w nazwach kamer, tematach ani ręcznych etykietach źródeł.",
            "body": "RUBISE przechowuje tożsamość kamery, typ wykrycia, znacznik czasu i kontekst alarmu. Nie nagrywa wideo, dźwięku, twarzy ani zdjęć z konfiguracji."
          },
          "onvif": {
            "title": "Bezpośrednie ONVIF",
            "bullet1": "Wykryj urządzenie lokalne lub wpisz jego prywatny adres IP i port, przetestuj poświadczenia, a następnie przejrzyj profile i tematy.",
            "bullet3": "Poświadczenia są przechowywane we wpisie konfiguracji HA, a nie w rejestrze kamer RUBISE ani w przenośnej kopii zapasowej Czujników.",
            "bullet2": "Tematy bezpośrednie zaczynają jako tylko diagnostyczne. Zaobserwuj rzeczywisty temat i dokładny element logiczny, zanim awansujesz kanał Osoba.",
            "warning": "Nieudane połączenie ONVIF dotyczy tylko tej bezpośredniej kamery; po przywróceniu do innej instalacji HA powiąż poświadczenia ponownie.",
            "body": "Użyj encji ONVIF z HA, gdy kamera jest już skonfigurowana w Home Assistant. Bezpośrednie ONVIF służy do kamer lokalnych, które potrzebują osobnej ścieżki zdarzeń."
          },
          "sources": {
            "title": "Źródła kamer",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC i zdjęcia to ścieżki multimediów, a nie źródła wykrywania.",
            "bullet1": "Użyj ręcznego powiązania dla rejestratorów NVR, encji szablonowych i analityki spoza urządzenia kamery. Oddziel kanał w Menedżerze czujników, gdy potrzebuje innej strefy.",
            "body": "Kamery Home Assistant automatycznie udostępniają binarne czujniki i encje zdarzeń z tego samego urządzenia, także dla urządzeń z kilkoma profilami wideo ONVIF."
          },
          "overview": {
            "title": "Własność kamery",
            "body": "Kamera to urządzenie z niezależnymi możliwościami wideo i wykrywania. RUBISE korzysta z metadanych wykrywania; Home Assistant i integracja kamery odpowiadają za wideo, kodeki, strumienie i funkcje producenta."
          },
          "alerts": {
            "title": "Alerty i stan",
            "bullet1": "Stan systemu ostrzega, gdy włączone, aktywnie używane źródło wykrywania kamery jest brakujące lub niedostępne.",
            "body": "Alert i Wyzwalacz alarmu to niezależne ustawienia kanału. Reguły Alertów czujników mogą wskazywać dokładne kanały jednego Czujnika kamery. Samo niedostępne wideo nie unieważnia sprawnej encji wykrywania."
          },
          "media": {
            "title": "Multimedia i sterowanie",
            "bullet2": "Do funkcji producenta i ustawień strumienia użyj integracji HA, która jest ich właścicielem.",
            "bullet1": "Źródło tylko wideo nie może wyzwolić alarmu bez encji wykrywania.",
            "body": "Otwórz kamerę używa widoku kamery Home Assistant. Zrób zdjęcie żąda jednorazowego obrazu przez proxy HA na potrzeby konfiguracji i nie zapisuje go w RUBISE."
          },
          "recovery": {
            "title": "Naprawa i odzyskiwanie",
            "bullet2": "Przenośne kopie zapasowe Czujników zawierają metadane kamer i kanały, ale nie hasła bezpośredniego ONVIF.",
            "bullet1": "Wyłączone kamery zachowują swoje rekordy, ale nie przetwarzają zdarzeń. Wykluczone kamery nie biorą udziału w aktywnym wykrywaniu.",
            "body": "Odśwież możliwości, aby dodać nowe encje wykrywania HA bez zastępowania istniejących mapowań. Powiąż ponownie istniejący kanał, aby zachować jego identyfikator w Menedżerze czujników."
          },
          "personOnly": {
            "title": "Konfiguracja alarmu tylko dla osoby",
            "warning": "Nowe kanały są obserwowane biernie; trasy alertów i alarmu są domyślnie wyłączone.",
            "bullet1": "Ogólny Ruch pozostaw tylko obserwowany albo włącz Alerty czujników bez włączania wyzwalania alarmu.",
            "bullet2": "Nazwa kanału może sugerować wykrywanie osoby, ale nie dowodzi, że zdarzenia są dostarczane. Najpierw sprawdź rzeczywiste przejście stanu.",
            "body": "Zarejestruj kamerę, włącz Wyzwalacz alarmu na jej obserwowanym kanale Osoba, a następnie przypisz jej zarządzany Czujnik kamery do strefy wejściowej w Czujnikach lub Strefach. Tam wybierz udział w uzbrojonych trybach."
          }
        },
        "title": "Pomoc: Kamery",
        "intro": "Połącz wykrycia z kamer z RUBISE bez przenoszenia transmisji wideo i analizy do integracji alarmu.",
        "safetyNote": "Zmiany wykrywania kamer mogą wpłynąć na pokrycie alarmem. Zanim na nim polegasz, sprawdź dokładne źródło Osoba i jego strefę."
      }
    },
    "notificationDependencyHealth": {
      "action": "Sprawdź usunięte urządzenia",
      "notifications": "Usunięte urządzenia wpływają na trasy powiadomień: {{count}}. Sprawdź ich przywrócenie lub zastąp trasy.",
      "notifications_one": "Usunięte urządzenia wpływają na {{count}} trasę powiadomień. Sprawdź jej przywrócenie lub zastąp ją.",
      "notifications_few": "Usunięte urządzenia wpływają na {{count}} trasy powiadomień. Sprawdź ich przywrócenie lub zastąp trasy.",
      "notifications_many": "Usunięte urządzenia wpływają na {{count}} tras powiadomień. Sprawdź ich przywrócenie lub zastąp trasy.",
      "recipes": "Usunięte urządzenia wpływają na zależności powiadomień Inteligentnego uzbrajania lub Szybkiego uzbrojenia: {{count}}.",
      "recipes_one": "Usunięte urządzenia wpływają na {{count}} zależność powiadomień Inteligentnego uzbrajania lub Szybkiego uzbrojenia.",
      "recipes_few": "Usunięte urządzenia wpływają na {{count}} zależności powiadomień Inteligentnego uzbrajania lub Szybkiego uzbrojenia.",
      "recipes_many": "Usunięte urządzenia wpływają na {{count}} zależności powiadomień Inteligentnego uzbrajania lub Szybkiego uzbrojenia.",
      "sos": "Usunięte urządzenia wpływają na zależności wysyłania SOS lub zaufanych urządzeń: {{count}}. Uprawnienia bezpieczeństwa wymagają ponownego ręcznego zatwierdzenia.",
      "sos_one": "Usunięte urządzenia wpływają na {{count}} zależność wysyłania SOS lub zaufanego urządzenia. Uprawnienia bezpieczeństwa wymagają ponownego ręcznego zatwierdzenia.",
      "sos_few": "Usunięte urządzenia wpływają na {{count}} zależności wysyłania SOS lub zaufanych urządzeń. Uprawnienia bezpieczeństwa wymagają ponownego ręcznego zatwierdzenia.",
      "sos_many": "Usunięte urządzenia wpływają na {{count}} zależności wysyłania SOS lub zaufanych urządzeń. Uprawnienia bezpieczeństwa wymagają ponownego ręcznego zatwierdzenia."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Podgląd odzyskiwania",
        "package": "Importuj zaszyfrowany pakiet",
        "export": "Eksportuj zaszyfrowany pakiet",
        "apply": "Przywróć pasujące wpisy",
        "raw": "Przywróć surowy skarbiec i klucz",
        "download": "Pobierz zaszyfrowany pakiet"
      },
      "title": "Odzyskiwanie skarbca odcisków palców",
      "raw": {
        "vault": "Surowy plik skarbca odcisków palców",
        "key": "Surowy plik klucza skarbca odcisków palców"
      },
      "package": {
        "file": "Zaszyfrowany pakiet odzyskiwania",
        "passphrase": "Hasło pakietu odzyskiwania",
        "newPassphrase": "Nowe hasło pakietu odzyskiwania"
      },
      "errors": {
        "fileRequired": "Wybierz wszystkie wymagane pliki odzyskiwania.",
        "fileTooLarge": "Pliki odzyskiwania odcisków palców mogą mieć co najwyżej 4 MB."
      },
      "preview": "Dopasowano: {{matched}}, konflikty: {{conflicts}}, pominięto: {{ignored}}.",
      "exported": "Pobrano zaszyfrowany pakiet odzyskiwania odcisków palców.",
      "acknowledgement": "Rozumiem, że ta operacja dotyczy wielokrotnego użytku materiału autoryzacji modułów.",
      "description": "Odzyskaj wielokrotnego użytku materiał autoryzacji modułów Grow oddzielnie od zwykłych przenośnych kopii zapasowych.",
      "restored": "Brakujące pasujące wpisy skarbca zostały przywrócone. Każdy dotknięty czytnik wymaga teraz świeżej weryfikacji na żywo.",
      "warning": "Ten materiał może autoryzować chronione moduły odcisków palców. Przechowuj wyeksportowane pakiety offline i nigdy nie dołączaj ich do diagnostyki ani zwykłych kopii zapasowych."
    },
    "mqttWizard": {
      "title": "Dodaj czujnik MQTT",
      "steps": {
        "confirm": "Potwierdź",
        "details": "Nazwa",
        "done": "Gotowe",
        "listen": "Nasłuch",
        "ecosystem": "Typ urządzenia",
        "import": "Wybierz urządzenia",
        "test": "Test",
        "protect": "Ochrona"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Czujniki odbierane przez odbiornik radiowy rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Czujniki otwarcia drzwi i okien oraz ruchu Shelly, a także wejścia Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Przełączniki i wejścia Tasmota podłączone do styku drzwi, okna lub ruchu."
        },
        "generic": {
          "name": "Inne urządzenie",
          "description": "Dowolne inne urządzenie: wpisz temat do nasłuchu."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Czujniki Zigbee przez Zigbee2MQTT. Możesz też zaimportować je wszystkie naraz."
        },
        "tasmota_rf": {
          "name": "Most RF Tasmota",
          "description": "Czujniki 433 MHz odbierane przez Sonoff RF Bridge z Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Czujniki binarne ESPHome publikujące w MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Czujniki 433 MHz odbierane przez OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Urządzenie",
        "topic": "Temat",
        "code": "Kod",
        "sensorType": "Typ czujnika",
        "name": "Nazwa",
        "sensorId": "Identyfikator czujnika",
        "stateField": "Pole stanu",
        "health": "Raportowanie kondycji",
        "learnTopic": "Temat do nasłuchu",
        "baseTopicHelp": "Zwykle zigbee2mqtt.",
        "baseTopic": "Temat bazowy Zigbee2MQTT",
        "sensorIdHelp": "Małe litery, cyfry i podkreślenia.",
        "learnTopicHelp": "Na przykład home/garage/#. Symbol wieloznaczny obejmujący cały broker jest niedozwolony.",
        "protection": "Ochrona",
        "advanced": "Zaawansowane"
      },
      "actions": {
        "listen": "Rozpocznij nasłuch",
        "stop": "Zatrzymaj",
        "back": "Wstecz",
        "next": "Dalej",
        "add": "Dodaj czujnik",
        "refresh": "Odśwież",
        "useSecondCode": "Użyj",
        "finish": "Zakończ",
        "saving": "Zapisywanie…",
        "addAnother": "Dodaj kolejny",
        "listenAgain": "Nasłuchuj ponownie",
        "importDevices": "Importuj urządzenia",
        "importSelected": "Importuj: {{count}}",
        "importSelected_one": "Importuj: {{count}}",
        "importSelected_few": "Importuj: {{count}}",
        "importSelected_many": "Importuj: {{count}}",
        "swap": "Zamień obie wartości",
        "advanced": "Skonfiguruj ręcznie",
        "turnOnInput": "Włącz wejście czujników MQTT",
        "walkTest": "Uruchom pełny test obchodu"
      },
      "values": {
        "open": "Otwarty",
        "closed": "Zamknięty",
        "detected": "Wykryto",
        "clear": "Spoczynek",
        "active": "Aktywny",
        "inactive": "Nieaktywny",
        "wet": "Mokry",
        "dry": "Suchy"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "brak",
        "tamper": "sabotaż",
        "signal": "sygnał",
        "battery": "bateria"
      },
      "badges": {
        "likely": "Najbardziej prawdopodobne",
        "alreadyAdded": "Już dodano",
        "bothStates": "Widziano oba stany",
        "messages": "Wiadomości: {{count}}",
        "messages_one": "{{count}} wiadomość",
        "messages_few": "{{count}} wiadomości",
        "messages_many": "{{count}} wiadomości"
      },
      "codeLabel": "Kod {{code}}",
      "errors": {
        "nameRequired": "Wpisz nazwę.",
        "unknown_preset": "Nieznany typ urządzenia.",
        "invalid_topic": "Temat jest nieprawidłowy.",
        "nothingSelected": "Wybierz co najmniej jedno urządzenie.",
        "topic_required": "Wpisz temat do nasłuchu.",
        "invalid_base_topic": "Temat bazowy jest nieprawidłowy.",
        "sensor_id_exists": "Czujnik o tym identyfikatorze już istnieje.",
        "generic": "Nie udało się skonfigurować czujnika MQTT.",
        "noActiveValue": "Nie zarejestrowano wartości dla stanu wyzwolenia.",
        "binding_overlap": "Inny czujnik już używa tego tematu i wartości.",
        "idFormat": "Użyj małych liter, cyfr i podkreśleń w identyfikatorze czujnika.",
        "topic_too_broad": "Ten temat nasłuchiwałby cały broker. Użyj węższego tematu.",
        "mqtt_unavailable": "Most MQTT nie działa. Najpierw włącz most MQTT w Menedżerze MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT nie odpowiedział. Sprawdź temat bazowy i czy Zigbee2MQTT działa.",
        "mqtt_bridge_off": "Wejście czujników MQTT jest wyłączone. Najpierw je włącz.",
        "unknown_zone": "Ta strefa już nie istnieje. Wybierz inną.",
        "invalid_protection": "Wybierz, jak czujnik ma chronić Twój dom.",
        "ha_mqtt_not_set_up": "Integracja MQTT w Home Assistant nie jest skonfigurowana. Najpierw dodaj ją w Ustawienia → Urządzenia i usługi.",
        "broker_disconnected": "Home Assistant nie jest połączony z brokerem MQTT. Sprawdź broker i integrację MQTT."
      },
      "listenEnded": "Nasłuch zatrzymany",
      "confirmed": "Oba stany potwierdzone.",
      "waiting": "Oczekiwanie na czujnik…",
      "done": "Dodano czujniki: {{count}}.",
      "done_one": "Dodano {{count}} czujnik.",
      "done_few": "Dodano {{count}} czujniki.",
      "done_many": "Dodano {{count}} czujników.",
      "listening": "Nasłuch… pozostało {{seconds}} s",
      "autoClears": "Wraca do spoczynku samoczynnie po {{seconds}} s",
      "loadingDevices": "Odczytywanie listy urządzeń Zigbee2MQTT…",
      "noDevices": "Nie znaleziono obsługiwanych czujników Zigbee2MQTT.",
      "willTurnOnInput": "Wejście czujników MQTT zostanie włączone po zapisaniu.",
      "nothingHeard": "Nic nie usłyszano. Sprawdź typ urządzenia i nasłuchuj ponownie.",
      "triggerNow": {
        "openmqttgateway": "Teraz wyzwól czujnik: otwórz drzwi albo naciśnij przycisk pilota.",
        "rtl_433": "Teraz wyzwól czujnik: otwórz drzwi albo naciśnij przycisk pilota.",
        "generic": "Teraz wyzwól czujnik. Urządzenia, które wyślą wiadomość, pojawią się poniżej.",
        "tasmota": "Teraz wyzwól czujnik: otwórz drzwi lub okno albo naciśnij przycisk.",
        "esphome": "Teraz wyzwól czujnik: otwórz drzwi lub okno albo przejdź obok czujnika ruchu.",
        "shelly": "Teraz wyzwól czujnik: otwórz drzwi lub okno albo przejdź obok czujnika ruchu.",
        "zigbee2mqtt": "Teraz wyzwól czujnik: otwórz drzwi lub okno, przejdź przed czujnikiem ruchu albo naciśnij przycisk.",
        "tasmota_rf": "Teraz wyzwól czujnik: otwórz drzwi albo naciśnij przycisk pilota. Czujniki RF powtarzają swój kod kilka razy; to normalne."
      },
      "unconfirmedNote": "Widziano tylko jeden stan. Możesz kontynuować, ale najpierw sprawdź wartości.",
      "inputOff": "Wejście czujników MQTT jest wyłączone, więc czujniki MQTT nie mogą jeszcze dotrzeć do alarmu.",
      "doOpposite": "Teraz zrób odwrotnie (zamknij drzwi lub okno), aby RUBISE mógł potwierdzić oba stany.",
      "ecosystemIntro": "Skąd czujnik wysyła wiadomości MQTT? RUBISE uzupełni za Ciebie temat i wartości.",
      "importIntro": "Wybierz czujniki do dodania. Każdy z nich dostanie automatycznie skonfigurowane pole stanu, wartości otwarcia/zamknięcia, dostępność i baterię.",
      "secondCode": "Zaraz po tym kodzie dotarł inny kod ({{code}}). Jeśli to czujnik drzwi z osobnymi kodami otwarcia i zamknięcia, użyj go jako kodu zamknięcia.",
      "readiness": {
        "blocked": {
          "input": "Wejście czujników MQTT jest wyłączone, więc czujniki MQTT nie mogą jeszcze dotrzeć do alarmu.",
          "broker": "Home Assistant nie może teraz połączyć się z Twoim brokerem MQTT.",
          "haMqtt": "Integracja MQTT w Home Assistant nie jest jeszcze skonfigurowana, więc RUBISE nie słyszy żadnego urządzenia MQTT."
        },
        "haMqtt": {
          "fix": "Skonfiguruj MQTT",
          "label": "Integracja MQTT w Home Assistant",
          "help": "Dodaj integrację MQTT (na przykład z dodatkiem brokera Mosquitto) w Ustawienia → Urządzenia i usługi."
        },
        "title": "Zanim zaczniesz",
        "broker": {
          "fix": "Otwórz ustawienia MQTT",
          "label": "Połączono z brokerem MQTT",
          "help": "Sprawdź, czy broker działa oraz czy adres, nazwa użytkownika i hasło integracji MQTT są poprawne."
        },
        "input": {
          "label": "Wejście czujników MQTT w RUBISE",
          "help": "Włącza most MQTT i powiązania poszczególnych czujników."
        },
        "allReady": "MQTT jest połączone, a wejście czujników jest włączone."
      },
      "test": {
        "waiting": "Oczekiwanie na czujnik…",
        "message": "wiadomość",
        "received": "Odebrano: {{state}}",
        "policyOff": "Ignorowany po uzbrojeniu: {{modes}}.",
        "policyInstant": "{{mode}}: alarm uruchamia się natychmiast.",
        "trigger": {
          "moment": "Teraz wyzwól go raz. RUBISE pokaże tutaj, gdy to usłyszy.",
          "stateful": "Teraz otwórz i zamknij go raz. RUBISE pokaże tutaj, gdy to usłyszy."
        },
        "policyNotify": "Powiadamia: {{group}} o każdej porze i nigdy nie uruchamia alarmu.",
        "policyDelay": "{{mode}}: masz {{seconds}} s na rozbrojenie, zanim zabrzmi alarm.",
        "triggerMany": "Wyzwól każdy czujnik raz. Każdy z nich dostanie znacznik, gdy RUBISE go usłyszy.",
        "sensorAlertsOn": "Alerty czujników były wyłączone i są teraz włączone, więc można wysyłać powiadomienia o zagrożeniach."
      },
      "protect": {
        "none": "Brak strefy",
        "suggested": "Sugerowane",
        "notify": "Powiadamiaj mnie o każdej porze",
        "noAlarmType": "Przyciski i piloty nigdy nie uruchamiają alarmu; użyj ich w sekcji Przepisy.",
        "noneHelp": "Niezalecane: czujnik działa w każdym trybie uzbrojenia, z własnym opóźnieniem wejścia danego trybu.",
        "noneWarning": "Bez strefy ten czujnik jest aktywny w każdym trybie uzbrojenia: {{summary}}.",
        "noTargets": "W grupie {{group}} nikogo jeszcze nie ma, więc powiadomienia nie trafiłyby do nikogo. Dodaj telefon w sekcji Powiadomienia.",
        "notifyHelp": "Nigdy nie uruchamia alarmu. Wysyła powiadomienie do: {{group}}, gdy tylko się wyzwoli, niezależnie od tego, czy alarm jest uzbrojony.",
        "introHazard": "Czujniki dymu, zalania i CO zwykle powiadamiają Cię o każdej porze, zamiast uruchamiać alarm antywłamaniowy.",
        "intro": "Jak ten czujnik ma chronić Twój dom? Wiersz pod każdą opcją pokazuje, co robi w poszczególnych trybach uzbrojenia."
      }
    },
    "zonePolicy": {
      "off": "Wyłączona",
      "instant": "Natychmiast",
      "delay": "{{seconds}} s na rozbrojenie",
      "unassignedWarning": "Brak strefy: aktywny w każdym trybie uzbrojenia, z własnym opóźnieniem danego trybu. Wybierz strefę w sekcji Strefy.",
      "autoZone": "RUBISE przypisał czujnik {{sensor}} do strefy {{zone}}, gdy zgłosił się po raz pierwszy.",
      "changeZone": "Zmień strefę"
    }
  },
  "history": {
    "title": "Historia alarmu",
    "subtitle": "Dziennik zdarzeń · aktywność czujników · odtwarzanie",
    "panelFailed": "Nie udało się wczytać panelu Historii alarmu",
    "loading": "Wczytywanie...",
    "failedToLoad": "Nie udało się wczytać",
    "failedToLoadData": "Nie udało się wczytać danych",
    "retry": "Ponów",
    "refresh": "Odśwież",
    "csvLabel": "CSV",
    "exportCsv": "Eksportuj CSV",
    "print": "Drukuj",
    "choosePrint": "Wybierz, co wydrukować",
    "theme": "Motyw",
    "noDataTitle": "Brak danych",
    "noDataDetail": "Zdarzenia pojawią się tutaj w miarę używania systemu alarmowego.",
    "newActivity": "Wykryto nową aktywność alarmu",
    "dismiss": "Odrzuć",
    "tabs": {
      "timeline": "Oś czasu",
      "timelineShort": "Czas",
      "alarms": "Alarmy",
      "alarmsShort": "Alar",
      "sensors": "Czujniki",
      "sensorsShort": "Czuj",
      "users": "Użytkownicy",
      "usersShort": "Użyt",
      "heatmap": "Mapa cieplna",
      "heatmapShort": "Mapa",
      "maintenance": "Konserwacja",
      "maintenanceShort": "Kons"
    },
    "date": {
      "today": "Dzisiaj"
    },
    "common": {
      "unknown": "Nieznany",
      "unknownMode": "Nieznany tryb",
      "unknownSensor": "Nieznany czujnik",
      "unknownAction": "nieznana akcja",
      "eventSingular": "{{count}} zdarzenia",
      "eventSingular_one": "{{count}} zdarzenie",
      "eventSingular_few": "{{count}} zdarzenia",
      "eventSingular_many": "{{count}} zdarzeń",
      "eventPlural": "{{count}} zdarzenia",
      "eventPlural_one": "{{count}} zdarzenie",
      "eventPlural_few": "{{count}} zdarzenia",
      "eventPlural_many": "{{count}} zdarzeń",
      "triggerSingular": "{{count}} wyzwolenia",
      "triggerSingular_one": "{{count}} wyzwolenie",
      "triggerSingular_few": "{{count}} wyzwolenia",
      "triggerSingular_many": "{{count}} wyzwoleń",
      "triggerPlural": "{{count}} wyzwolenia",
      "triggerPlural_one": "{{count}} wyzwolenie",
      "triggerPlural_few": "{{count}} wyzwolenia",
      "triggerPlural_many": "{{count}} wyzwoleń",
      "itemSingular": "{{count}} pasującego elementu",
      "itemSingular_one": "{{count}} pasujący element",
      "itemSingular_few": "{{count}} pasujące elementy",
      "itemSingular_many": "{{count}} pasujących elementów",
      "itemPlural": "{{count}} pasującego elementu",
      "itemPlural_one": "{{count}} pasujący element",
      "itemPlural_few": "{{count}} pasujące elementy",
      "itemPlural_many": "{{count}} pasujących elementów",
      "itemForDaySingular": "{{count}} pasującego elementu z tego dnia",
      "itemForDaySingular_one": "{{count}} pasujący element z tego dnia",
      "itemForDaySingular_few": "{{count}} pasujące elementy z tego dnia",
      "itemForDaySingular_many": "{{count}} pasujących elementów z tego dnia",
      "itemForDayPlural": "{{count}} pasującego elementu z tego dnia",
      "itemForDayPlural_one": "{{count}} pasujący element z tego dnia",
      "itemForDayPlural_few": "{{count}} pasujące elementy z tego dnia",
      "itemForDayPlural_many": "{{count}} pasujących elementów z tego dnia",
      "noEvents": "Brak zdarzeń"
    },
    "themes": {
      "light": "Jasny",
      "dark": "Ciemny",
      "system": "Systemowy"
    },
    "themeFamilies": {
      "current": "Bieżący motyw",
      "blue": "Niebieski / Domyślny",
      "noir": "Noir",
      "red": "Czerwony",
      "gold": "Złoty",
      "green": "Zielony",
      "pink": "Różowy",
      "barebones": "Minimalistyczny"
    },
    "modes": {
      "disarmed": "Rozbrojony",
      "armed_home": "W domu",
      "armed_away": "Poza domem",
      "armed_night": "Noc",
      "armed_vacation": "Urlop",
      "armed_custom_bypass": "Niestandardowe pominięcie",
      "triggered": "Wyzwolony",
      "pending": "Oczekiwanie",
      "arming": "Uzbrajanie"
    },
    "contexts": {
      "instant": "Natychmiastowy",
      "triggered": "Wyzwolony"
    },
    "results": {
      "success": "sukces",
      "failure": "niepowodzenie",
      "blocked": "zablokowano",
      "warn": "ostrzeżenie",
      "cancelled": "anulowano"
    },
    "actions": {
      "arm_home": "Uzbrojenie: w domu",
      "arm_away": "Uzbrojenie: poza domem",
      "arm_night": "Uzbrojenie: noc",
      "arm_vacation": "Uzbrojenie: urlop",
      "arm_custom_bypass": "Uzbrojenie: niestandardowe pominięcie",
      "disarm": "Rozbrojenie",
      "set_pin": "Ustawienie kodu PIN",
      "set_delays": "Ustawienie opóźnień",
      "failed_pin": "Nieudany kod PIN",
      "locked_out": "Blokada systemu",
      "locked": "Odrzucono (system zablokowany)",
      "command_pin_cancelled": "Anulowano wpisywanie kodu PIN",
      "history_purge_recoverable": "Historia wyczyszczona",
      "history_cleanup": "Czyszczenie historii",
      "history_restore": "Historia przywrócona",
      "history_recovery_deleted": "Usunięto migawkę odzyskiwania",
      "history_settings_update": "Zaktualizowano ustawienia historii",
      "armed_with_open_sensors": "Uzbrojono z otwartymi czujnikami",
      "entry_delay_started": "Rozpoczęto opóźnienie wejścia",
      "configuration_updated": "Zaktualizowano konfigurację",
      "configuration_auto_configured": "Czujnik skonfigurowany automatycznie",
      "configuration_created": "Utworzono element konfiguracji",
      "configuration_deleted": "Usunięto element konfiguracji",
      "tag_run": "Użyto tagu"
    },
    "timeline": {
      "filters": {
        "trigger": "Wyzwolenie alarmu",
        "trigger_event": "Wyzwolony czujnik",
        "sensor": "Zdarzenie czujnika",
        "user": "Uzbrojenie / rozbrojenie",
        "system": "System"
      },
      "types": {
        "trigger": "Wyzwolenie alarmu",
        "trigger_event": "Wyzwolony czujnik",
        "sensor": "Zdarzenie czujnika",
        "user": "Akcja użytkownika",
        "system": "Zdarzenie systemowe"
      },
      "openCalendar": "Otwórz kalendarz",
      "calendar": "Kalendarz",
      "noMatchingEvents": "Żadne zdarzenia nie pasują do bieżących filtrów.",
      "replay": "Odtwórz",
      "session": "Sesja",
      "details": {
        "mode": "Tryb",
        "sensor": "Czujnik",
        "events": "Zdarzenia",
        "closed": "Zamknięte",
        "zone": "Strefa",
        "context": "Kontekst",
        "id": "ID",
        "type": "Typ",
        "event": "Zdarzenie",
        "state": "Stan",
        "time": "Czas",
        "user": "Użytkownik",
        "action": "Akcja",
        "result": "Wynik",
        "details": "Szczegóły"
      }
    },
    "alarms": {
      "noTriggers": "Nie zapisano jeszcze żadnych wyzwoleń alarmu.",
      "noSubEvents": "Nie zapisano podzdarzeń."
    },
    "sensors": {
      "noActivity": "Nie zapisano jeszcze aktywności czujników."
    },
    "users": {
      "noActivity": "Nie zapisano jeszcze aktywności użytkowników.",
      "correctPinLockout": "Poprawny kod PIN - wymuszono blokadę",
      "failedAttemptBefore": "{{count}} nieudanej próby przed poprawnym kodem",
      "failedAttemptBefore_one": "{{count}} nieudana próba przed poprawnym kodem",
      "failedAttemptBefore_few": "{{count}} nieudane próby przed poprawnym kodem",
      "failedAttemptBefore_many": "{{count}} nieudanych prób przed poprawnym kodem",
      "failedAttemptsBefore": "{{count}} nieudanej próby przed poprawnym kodem",
      "failedAttemptsBefore_one": "{{count}} nieudana próba przed poprawnym kodem",
      "failedAttemptsBefore_few": "{{count}} nieudane próby przed poprawnym kodem",
      "failedAttemptsBefore_many": "{{count}} nieudanych prób przed poprawnym kodem",
      "timestamp": "Znacznik czasu",
      "userId": "ID użytkownika",
      "details": "Szczegóły",
      "pinEntered": "Wpisano kod PIN",
      "digits": "{{count}} cyfry",
      "digits_one": "{{count}} cyfra",
      "digits_few": "{{count}} cyfry",
      "digits_many": "{{count}} cyfr",
      "note": "Uwaga",
      "validPinRejected": "Prawidłowy kod PIN odrzucony - aktywna blokada systemu",
      "unknown": "Nieznany",
      "pinFailures": "Błędne kody PIN",
      "episode": "epizod {{number}}",
      "attemptSingular": "{{count}} próby",
      "attemptSingular_one": "{{count}} próba",
      "attemptSingular_few": "{{count}} próby",
      "attemptSingular_many": "{{count}} prób",
      "attemptPlural": "{{count}} próby",
      "attemptPlural_one": "{{count}} próba",
      "attemptPlural_few": "{{count}} próby",
      "attemptPlural_many": "{{count}} prób",
      "lockedDuration": "zablokowano: {{duration}}",
      "noLockout": "bez blokady",
      "failedAttempts": "Nieudane próby",
      "systemLocked": "System zablokowany",
      "duringLockout": "W trakcie blokady",
      "correctPin": "Poprawny kod PIN",
      "accessRejected": "Dostęp odrzucony",
      "correctPinBadge": "POPRAWNY KOD PIN"
    },
    "heatmap": {
      "noData": "Brak danych czujników dla mapy cieplnej.",
      "activeSensors": "Aktywne czujniki",
      "events": "Zdarzenia",
      "anomalies": "Anomalie",
      "days": "{{count}} dnia",
      "days_one": "{{count}} dzień",
      "days_few": "{{count}} dni",
      "days_many": "{{count}} dni",
      "sensor": "Czujnik",
      "eventSingular": "{{count}} zdarzenia",
      "eventSingular_one": "{{count}} zdarzenie",
      "eventSingular_few": "{{count}} zdarzenia",
      "eventSingular_many": "{{count}} zdarzeń",
      "eventPlural": "{{count}} zdarzenia",
      "eventPlural_one": "{{count}} zdarzenie",
      "eventPlural_few": "{{count}} zdarzenia",
      "eventPlural_many": "{{count}} zdarzeń",
      "noEvents": "brak zdarzeń",
      "anomaly": "Anomalia",
      "lastSeen": "Ostatnio widziany",
      "avgInterval": "Śr. odstęp",
      "samples": "Próbki",
      "pattern": "Wzorzec",
      "activeDays": "Aktywne dni",
      "totalEvents": "Wszystkie zdarzenia",
      "stateBreakdown": "Podział stanów",
      "lessThanOneDay": "< 1 dnia",
      "avgDays": "{{count}} dnia",
      "avgDays_one": "{{count}} dzień",
      "avgDays_few": "{{count}} dni",
      "avgDays_many": "{{count}} dni",
      "inRange": "{{count}} w zakresie",
      "inRange_one": "{{count}} w zakresie",
      "inRange_few": "{{count}} w zakresie",
      "inRange_many": "{{count}} w zakresie",
      "activeInRange": "Aktywne w zakresie",
      "trackedAnalytics": "Śledzona analityka",
      "hiddenRows": "Ukryte wiersze",
      "showAllAnalytics": "Pokaż wszystkie wiersze analityki",
      "showAllAnalyticsHelp": "Uwzględnij śledzone wiersze analityki, nawet jeśli czujnik nie miał aktywności w wybranym zakresie.",
      "hide": "Ukryj",
      "hideFromHeatmap": "Ukryj na mapie cieplnej",
      "noActivityInRange": "Żaden czujnik nie miał aktywności w wybranym zakresie dni: {{days}}. Użyj opcji Pokaż wszystkie wiersze analityki, aby przejrzeć starsze śledzone czujniki.",
      "status": {
        "current": "Bieżący",
        "inactive": "Nieaktywny",
        "removed": "Usunięty",
        "history_only": "Tylko historia",
        "analytics_only": "Tylko analityka",
        "hidden": "Ukryty"
      }
    },
    "calendar": {
      "previousMonth": "Poprzedni miesiąc",
      "nextMonth": "Następny miesiąc",
      "close": "Zamknij",
      "latest": "Najnowsze",
      "activeDaySingular": "{{count}} aktywnego dnia w tym miesiącu",
      "activeDaySingular_one": "{{count}} aktywny dzień w tym miesiącu",
      "activeDaySingular_few": "{{count}} aktywne dni w tym miesiącu",
      "activeDaySingular_many": "{{count}} aktywnych dni w tym miesiącu",
      "activeDayPlural": "{{count}} aktywnego dnia w tym miesiącu",
      "activeDayPlural_one": "{{count}} aktywny dzień w tym miesiącu",
      "activeDayPlural_few": "{{count}} aktywne dni w tym miesiącu",
      "activeDayPlural_many": "{{count}} aktywnych dni w tym miesiącu",
      "noActivityThisMonth": "Brak aktywności w tym miesiącu",
      "jumpHere": "{{date}} - przejdź tutaj",
      "weekdays": {
        "su": "Nd",
        "mo": "Pn",
        "tu": "Wt",
        "we": "Śr",
        "th": "Cz",
        "fr": "Pt",
        "sa": "So",
        "mon": "Pon",
        "tue": "Wto",
        "wed": "Śro",
        "thu": "Czw",
        "fri": "Pią",
        "sat": "Sob",
        "sun": "Nie"
      }
    },
    "replay": {
      "title": "Tryb odtwarzania",
      "stop": "Zatrzymaj",
      "noEvents": "Brak zdarzeń do odtworzenia."
    },
    "printDialog": {
      "title": "Drukuj: {{title}}",
      "description": "Wybierz dni i typy elementów do uwzględnienia, zanim zostanie wygenerowany podgląd wydruku.",
      "allDays": "Wszystkie dni",
      "latest7": "Ostatnie 7 dni",
      "latest30": "Ostatnie 30 dni",
      "clearDays": "Wyczyść dni",
      "allTypes": "Wszystkie: {{type}}",
      "clearTypes": "Wyczyść: {{type}}",
      "daysHelp": "Przytnij archiwum tylko do dat, które naprawdę chcesz mieć na papierze.",
      "typesHelp": "Zachowaj tylko kategorie wierszy istotne dla tego raportu.",
      "noFilters": "Ta karta nie udostępnia obecnie dodatkowych filtrów wydruku, więc zostanie wydrukowany cały widok.",
      "cancel": "Anuluj",
      "print": "Drukuj",
      "defaultRecentNote": "Domyślnie ostatnie 7 dni, aby podgląd wydruku pozostał lekki. Przełącz na wszystkie dni, gdy potrzebujesz pełnego archiwum.",
      "allRowsSummary": "Wszystkie wiersze z bieżącej karty",
      "allDaysSummary": "wszystkie dni",
      "allTypesSummary": "wszystkie typy elementów",
      "unableToPrepare": "Nie można przygotować filtrów wydruku",
      "printFailed": "Drukowanie nie powiodło się",
      "noDataForView": "Brak danych dla tego widoku.",
      "documentTitle": "Historia alarmu - {{title}}",
      "eventLog": "Dziennik zdarzeń RUBISE Home Alarm",
      "printed": "Wydrukowano {{time}}",
      "rows": "Wiersze: {{count}}",
      "rows_one": "Wiersze: {{count}}",
      "rows_few": "Wiersze: {{count}}",
      "rows_many": "Wiersze: {{count}}",
      "footer": "Wygenerowano przez panel Historii RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Oś czasu",
      "alarms": "Alarmy",
      "sensors": "Czujniki",
      "users": "Użytkownicy",
      "heatmap": "Mapa cieplna (dni: {{days}})",
      "days": "Dni",
      "itemTypes": "Typy elementów",
      "timelineItemTypes": "Typy elementów osi czasu",
      "alarmItemTypes": "Typy elementów alarmu",
      "sensorEventTypes": "Typy zdarzeń czujników",
      "userActionTypes": "Typy akcji użytkowników",
      "daysColumns": "Dni / kolumny",
      "sensorStatus": "Stan czujników",
      "triggerSummary": "Podsumowanie wyzwoleń",
      "anomalySensors": "Czujniki z anomalią",
      "activeSensors": "Aktywne czujniki",
      "idleSensors": "Bezczynne czujniki",
      "statusAnomaly": "Anomalia",
      "statusActive": "Aktywny",
      "statusIdle": "Bezczynny"
    },
    "csv": {
      "ts": "Znacznik czasu",
      "type": "Typ",
      "title": "Tytuł",
      "start": "Początek",
      "mode": "Tryb",
      "initialSensor": "Czujnik początkowy",
      "eventTs": "Znacznik czasu zdarzenia",
      "eventSensor": "Czujnik zdarzenia",
      "zone": "Strefa",
      "context": "Kontekst",
      "day": "Dzień",
      "sensorId": "ID czujnika",
      "sensorName": "Nazwa czujnika",
      "sensorType": "Typ czujnika",
      "event": "Zdarzenie",
      "state": "Stan",
      "userId": "ID użytkownika",
      "userName": "Nazwa użytkownika",
      "action": "Akcja",
      "result": "Wynik",
      "details": "Szczegóły",
      "time": "Czas",
      "sensor": "Czujnik",
      "id": "ID",
      "total": "Razem",
      "lastSeen": "Ostatnio widziany",
      "status": "Status"
    },
    "maintenance": {
      "title": "Konserwacja historii",
      "description": "Czyść stare wpisy aktywności, zarządzaj przechowywaniem i odzyskuj ostatnie zmiany konserwacyjne. Główny widok historii to nadal Oś czasu.",
      "adminPin": "Kod PIN administratora",
      "retention": {
        "title": "Zasady przechowywania",
        "description": "Wybierz, jak długo RUBISE przechowuje widoczną historię i migawki odzyskiwania. Przechowywanie jest zablokowane na co najmniej 30 dni, z wyjątkiem zdarzeń bezpieczeństwa, które można przechowywać bezterminowo za pomocą -1.",
        "security": "Dni przechowywania zdarzeń bezpieczeństwa",
        "foreverHint": "Użyj -1, aby przechowywać zdarzenia bezpieczeństwa bezterminowo. Każda inna wartość jest utrzymywana na poziomie co najmniej 30 dni.",
        "sensorActivity": "Dni przechowywania aktywności czujników",
        "heatmap": "Dni przechowywania analityki mapy cieplnej",
        "recovery": "Dni przechowywania do odzyskania",
        "minimumHelp": "Minimum 30 dni.",
        "recoveryHelp": "Minimum 30 dni. Migawki odzyskiwania wygasają zgodnie z tymi zasadami przechowywania i nie są tutaj usuwane ręcznie.",
        "flushInterval": "Zapisuj historię co (sekundy)",
        "flushIntervalHelp": "2-60 sekund; domyślnie 10. Utrata zasilania może spowodować utratę niezapisanej historii informacyjnej. Liczniki bezpieczeństwa i potwierdzenia odbioru są zapisywane natychmiast.",
        "mergeInterval": "Scalaj historię co (minuty)",
        "mergeIntervalHelp": "1-1440 minut; domyślnie 15. Zapisy dziennika trwają podczas scalania.",
        "rfLearningHelp": "Te interwały dotyczą także uczenia RF. Przechowywanie historii nie usuwa danych treningowych RF."
      },
      "counts": {
        "visibleEvents": "Widoczne zdarzenia",
        "alarmTriggers": "Wyzwolenia alarmu",
        "sensorActivity": "Aktywność czujników",
        "sensorProfiles": "Profile czujników",
        "visible_events": "Widoczne zdarzenia",
        "activity_days": "Dni aktywności",
        "activity_events": "Zdarzenia aktywności",
        "user_activity_days": "Dni aktywności użytkowników",
        "user_events": "Zdarzenia użytkowników",
        "alarm_triggers": "Wyzwolenia alarmu",
        "alarm_trigger_events": "Zdarzenia wyzwolenia",
        "sensor_stats": "Profile czujników",
        "activity_sessions": "Sesje aktywności",
        "heatmap_analytics": "Analityka mapy cieplnej",
        "security_events": "Zdarzenia bezpieczeństwa",
        "internalDiagnostics": "Diagnostyka wewnętrzna"
      },
      "scopes": {
        "sensorActivity": "Aktywność czujników",
        "sensorActivityHelp": "Usuwa stare wiersze aktywności czujników z Osi czasu i Czujników.",
        "heatmapAnalytics": "Analityka mapy cieplnej",
        "heatmapAnalyticsHelp": "Usuwa starą analitykę profili czujników z mapy cieplnej.",
        "securityEvents": "Zdarzenia bezpieczeństwa",
        "securityEventsHelp": "Obejmuje wyzwolenia alarmu oraz wiersze audytu użytkowników i administratorów. Używaj tylko do celowej konserwacji."
      },
      "cleanup": {
        "title": "Asystent czyszczenia",
        "description": "Przed czyszczeniem wyświetl podgląd starych rekordów. Przed usunięciem czegokolwiek tworzona jest migawka odzyskiwania.",
        "olderThan": "Usuń rekordy starsze niż (dni)",
        "securityWarning": "Historia bezpieczeństwa podlega audytowi. Uwzględnij ją tylko wtedy, gdy celowo chcesz wyczyścić stare rekordy alarmów i użytkowników.",
        "confirmSecurity": "Rozumiem, że to czyszczenie obejmuje zdarzenia bezpieczeństwa.",
        "olderThanHelp": "Minimum 14 dni. Najpierw wyświetl podgląd, aby dokładnie potwierdzić, co zostanie usunięte.",
        "fullWarning": "To czyszczenie usunęłoby całą aktualnie widoczną Historię. Używaj go tylko wtedy, gdy celowo chcesz wykonać czyszczenie podobne do wyczyszczenia całości.",
        "confirmFull": "Rozumiem, że to czyszczenie usunie całą aktualnie widoczną Historię."
      },
      "purge": {
        "title": "Przywracalne wyczyszczenie",
        "description": "Natychmiast wyczyść widoczną Historię, zachowując migawkę odzyskiwania przez skonfigurowany okres odzyskiwania.",
        "warning": "To natychmiast ukrywa bieżące dane panelu Historii. Migawka odzyskiwania jest przechowywana tymczasowo, abyś mógł ją przywrócić z tej karty.",
        "confirm": "Rozumiem, że to teraz wyczyści widoczną Historię.",
        "confirmHelp": "Migawka odzyskiwania pozostaje dostępna, dopóki nie wygaśnie zgodnie z zasadami przechowywania.",
        "quotaTitle": "Miesięczny limit wyczyszczeń",
        "quotaHelp": "Pozostało przywracalnych wyczyszczeń: {{remaining}} z {{limit}} w miesiącu {{month}}.",
        "quotaBlocked": "Osiągnięto miesięczny limit przywracalnych wyczyszczeń. Nowe migawki wyczyszczenia są blokowane do następnego miesiąca."
      },
      "preview": {
        "title": "Podgląd",
        "cutoff": "Elementy, których dotyczyłaby zmiana, dla rekordów starszych niż {{days}} dni: {{total}}.",
        "total": "Elementy, których dotyczyłaby zmiana: {{total}}."
      },
      "recovery": {
        "title": "Migawki odzyskiwania",
        "description": "Migawki są tworzone przed przywracalnym wyczyszczeniem lub czyszczeniem i wygasają automatycznie.",
        "snapshotTitle": "Migawka {{id}}",
        "created": "Utworzono {{time}}",
        "expires": "Wygasa {{time}}",
        "empty": "Brak dostępnych migawek odzyskiwania.",
        "additiveHelp": "Przywracanie jest addytywne: scala odzyskane wiersze z powrotem z bieżącą Historią bez zastępowania nowszych wpisów.",
        "retentionManagedHelp": "Migawki są usuwane wyłącznie przez zasady przechowywania, a nie z tego interfejsu konserwacji."
      },
      "actions": {
        "saveSettings": "Zapisz ustawienia przechowywania",
        "previewCleanup": "Podgląd czyszczenia",
        "runCleanup": "Uruchom czyszczenie",
        "previewPurge": "Podgląd wyczyszczenia",
        "purgeVisible": "Wyczyść widoczną historię",
        "restoreMerge": "Przywróć (scal)",
        "restoreReplace": "Przywróć (zastąp)",
        "deleteSnapshot": "Usuń migawkę",
        "restoreSnapshot": "Przywróć migawkę"
      },
      "messages": {
        "settingsSaved": "Zapisano ustawienia historii.",
        "purgeComplete": "Widoczna historia została wyczyszczona, a odzyskiwanie jest dostępne.",
        "cleanupComplete": "Czyszczenie historii zakończone.",
        "restoreComplete": "Przywrócono migawkę odzyskiwania.",
        "snapshotDeleted": "Usunięto migawkę odzyskiwania.",
        "heatmapSensorUnhidden": "Przywrócono wiersz mapy cieplnej."
      },
      "errors": {
        "noHass": "API Home Assistant nie jest gotowe.",
        "loadFailed": "Nie udało się wczytać danych konserwacji historii.",
        "saveFailed": "Nie udało się zapisać ustawień historii.",
        "previewFailed": "Nie udało się wyświetlić podglądu akcji konserwacyjnej.",
        "purgeFailed": "Nie udało się wyczyścić widocznej historii.",
        "cleanupFailed": "Nie udało się uruchomić czyszczenia.",
        "restoreFailed": "Nie udało się przywrócić migawki odzyskiwania.",
        "deleteFailed": "Nie udało się usunąć migawki odzyskiwania.",
        "heatmapDisplayFailed": "Nie udało się zaktualizować ustawień wyświetlania mapy cieplnej."
      },
      "adminPinAction": "Kod PIN administratora dla chronionych akcji",
      "adminPinActionHelp": "Wymagany do zapisania ustawień, uruchomienia czyszczenia, wyczyszczenia widocznej historii lub przywrócenia migawek. Akcje podglądu nie wymagają kodu PIN.",
      "pinRequired": "Wpisz kod PIN administratora, aby uruchomić tę chronioną akcję.",
      "heatmapDisplay": {
        "title": "Wyświetlanie mapy cieplnej",
        "description": "Zarządzaj tym, które wiersze analityki pojawiają się na mapie cieplnej, bez usuwania historii ani analityki czujników.",
        "explanation": "Mapa cieplna domyślnie pokazuje teraz czujniki z aktywnością w wybranym zakresie. Ukryte wiersze są ukryte tylko na ekranie; historia alarmu i analityka mapy cieplnej pozostają dostępne, dopóki nie usunie ich czyszczenie zgodne z przechowywaniem.",
        "analyticsRetentionHelp": "Przechowywanie analityki mapy cieplnej jest kontrolowane przez powyższe zasady przechowywania i jest niezależne od zakresu widoku mapy cieplnej 7/14/30 dni.",
        "hiddenTitle": "Ukryte wiersze mapy cieplnej",
        "hiddenEmpty": "Żadne wiersze mapy cieplnej nie są ukryte.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Pokaż"
      }
    },
    "appearancePreview": {
      "alarm": "Wyzwolenie alarmu",
      "sensor": "Aktywność czujnika",
      "user": "Akcja użytkownika",
      "title": "Podgląd wyglądu"
    },
    "eventColorModes": {
      "themed": "Dopasuj do wybranego motywu",
      "semantic": "Zachowaj kolory kategorii"
    },
    "appearance": "Wygląd",
    "themeFamily": "Motyw kolorystyczny",
    "navigation": "Widok historii",
    "eventColors": "Kolory zdarzeń",
    "search": "Szukaj w historii",
    "colorMode": "Tryb jasny i ciemny",
    "appearanceDescriptions": {
      "semantic": "Zachowuje odrębne kolory alarmu, czujników i użytkowników, aby kategorie zdarzeń były od razu rozpoznawalne.",
      "themed": "Używa wybranego motywu kolorystycznego dla akcentów zdarzeń, zachowując etykiety, ikony i dostępny tekst.",
      "family": "Zmienia powierzchnie panelu, obramowania, akcenty, wykresy i wybrane elementy sterujące bez zmiany znaczenia zdarzeń."
    },
    "searchPlaceholder": "Szukaj nazw, akcji, czujników, trybów i wyników"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm wyzwolony",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm uzbrojony",
      "message": "Tryb: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm uzbrojony",
      "message": "{{user_name}} uzbroił(a) alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm rozbrojony",
      "message": "System rozbrojony"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm rozbrojony",
      "message": "{{user_name}} rozbroił(a) alarm"
    },
    "failed_pin": {
      "title": "⚠️ Nieudana próba wpisania kodu PIN",
      "message": "Możliwy nieautoryzowany dostęp"
    },
    "locked_out": {
      "title": "🔒 System zablokowany",
      "message": "Zbyt wiele prób. Zablokowano na {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Alert SOS / Przymus",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Czujnik bez komunikacji",
      "message": "{{sensor}} nieaktywny od liczby dni: {{days}}"
    },
    "sensor_alert": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor}} wykrył aktywność"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor_name}} został otwarty"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor_name}} wykrył ruch"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor_name}} wykrył wodę"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor_name}} wykrył dym"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alert czujnika",
      "message": "{{sensor_name}} wykrył gaz"
    },
    "sensor_alert_test": {
      "title": "🧪 Alert testowy",
      "message": "Test reguły {{rule_name}}. Alarm nie został wyzwolony."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm nadal aktywny",
      "message": "Alarm jest aktywny od {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Eskalacja alarmu",
      "message": "Alarm jest nadal aktywny po {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Eskalacja SOS",
      "message": "Incydent SOS / Przymus jest nadal aktywny po {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Eskalacja SOS",
      "message": "Incydent SOS / Przymus jest nadal aktywny po {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm wyzwolony",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Aktywny alarm SOS",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Aktywny alarm SOS",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Rozbrojenie zaakceptowane",
      "message": "Alarm został rozbrojony z akcji powiadomienia."
    },
    "alarm_action_disarm_rejected": {
      "title": "Rozbrojenie odrzucone",
      "message": "Nie udało się rozbroić alarmu z akcji powiadomienia."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zamknięty",
      "message": "Incydent SOS został zamknięty."
    },
    "sos_action_clear_rejected": {
      "title": "Zamknięcie SOS odrzucone",
      "message": "Nie udało się zamknąć incydentu SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potwierdzony",
      "message": "Incydent SOS został potwierdzony. Zamknij go, gdy zagrożenie minie."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potwierdzenie SOS odrzucone",
      "message": "Nie udało się potwierdzić incydentu SOS."
    },
    "notification_action_expired": {
      "title": "Akcja wygasła",
      "message": "Ta akcja powiadomienia bez kodu PIN wygasła. Otwórz RUBISE Home Alarm, aby zobaczyć bieżący stan."
    },
    "notification_action_no_longer_applies": {
      "title": "Akcja już nie dotyczy",
      "message": "Ta akcja powiadomienia nie odpowiada już bieżącemu stanowi alarmu ani incydentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm nadal wyzwolony",
      "message": "Alarm jest wyzwolony od {{duration_text}}. Ostatni czujnik: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm nadal wyzwolony",
      "message": "Alarm jest wyzwolony od {{duration_text}}. Ostatni czujnik: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {{incident_id}} jest aktywny od {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {{incident_id}} jest aktywny od {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {{incident_id}} jest aktywny od {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {{incident_id}} jest aktywny od {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Rozpoczęto opóźnienie wejścia",
      "message": "{{sensor_name}} otwarto, gdy stan alarmu to {{alarm_state_label}}. Rozbrój w ciągu {{remaining_text}}, aby zapobiec alarmowi."
    },
    "entry_delay_started_actionable": {
      "title": "Rozpoczęto opóźnienie wejścia",
      "message": "{{sensor_name}} otwarto, gdy stan alarmu to {{alarm_state_label}}. Rozbrój w ciągu {{remaining_text}}, aby zapobiec alarmowi."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Rozbrojono podczas opóźnienia wejścia",
      "message": "Ostrzeżenie opóźnienia wejścia zostało rozbrojone."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Rozbrojenie podczas opóźnienia wejścia odrzucone",
      "message": "Nie udało się rozbroić ostrzeżenia opóźnienia wejścia z akcji powiadomienia."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Dostępne szybkie uzbrojenie",
      "message": "{{departure_entity_name}} opuścił(a) dom. Dotknij, aby uzbroić alarm w trybie {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Uzbroić alarm?",
      "message": "{{rule_name}} prosi o uzbrojenie alarmu w trybie {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm uzbrojony: {{mode_label}}",
      "message": "Alarm uzbrojony po wyjściu telefonu o {{time}}, po wyjściu: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Żądanie uzbrojenia nie zostało zastosowane",
      "message": "Alarm jest już uzbrojony w trybie {{current_mode}}. Rozbrój i uzbrój ponownie, aby zmienić tryb."
    },
    "phone_departure_arm_failed": {
      "title": "Uzbrojenie po wyjściu nie powiodło się",
      "message": "Nie udało się zażądać trybu {{mode_label}} po wyjściu. Powód: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Uzbrojenie po wyjściu pominięte",
      "message": "{{profile_name}} nie zażądał uzbrojenia. Powód: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Żądanie uzbrojenia nie zostało zastosowane",
      "message": "Alarm jest już uzbrojony w trybie {{current_mode}}. Rozbrój i uzbrój ponownie, aby zmienić tryb."
    },
    "sensor_battery_low": {
      "title": "🪫 Niski poziom baterii",
      "message": "Bateria w czujniku {{sensor}} jest słaba"
    },
    "sensor_offline": {
      "title": "📴 Czujnik offline",
      "message": "{{sensor}} przestał raportować"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaż czujnika",
      "message": "{{sensor}} zgłasza sabotaż"
    },
    "alarm_action_silence_accepted": {
      "title": "Syrena wyciszona",
      "message": "Syrena została wyciszona. Alarm jest nadal wyzwolony."
    },
    "alarm_action_silence_rejected": {
      "title": "Syrena nie została wyciszona",
      "message": "Nie udało się wyciszyć syreny z akcji powiadomienia."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Uzbrojono z otwartymi czujnikami",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Rozmiar karty",
        "description": "Skaluj kartę alarmu w Przeglądzie dla dashboardów, tabletów lub paneli ściennych.",
        "custom": "Własny rozmiar",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Wyświetlanie SOS / Przymusu",
        "description": "Określ, jak Inteligentna karta alarmu pokazuje aktywne incydenty alarmowe. Cichy przymus pozostaje ukryty, dopóki nie zostanie jawnie włączony.",
        "showSosIncidents": {
          "label": "Pokaż incydenty SOS",
          "description": "Pokazuj na karcie widoczne incydenty SOS lub głośnej paniki."
        },
        "showDuressIncidents": {
          "label": "Pokaż incydenty przymusu",
          "description": "Pokazuj na tej karcie incydenty cichego przymusu. Zostaw wyłączone dla wspólnych lub publicznych dashboardów."
        },
        "showButton": {
          "label": "Pokaż widoczny przycisk SOS",
          "description": "Dodaje przycisk SOS wymagający przytrzymania do potwierdzenia. Domyślnie jest wyłączony, aby uniknąć przypadkowych akcji paniki."
        },
        "holdSeconds": {
          "label": "Czas przytrzymania przycisku SOS",
          "description": "Jak długo trzeba przytrzymać widoczny przycisk SOS, zanim pojawi się potwierdzenie."
        },
        "showAcknowledge": {
          "label": "Pokaż akcję potwierdzenia",
          "description": "Pozwól karcie potwierdzać aktywne incydenty, gdy zasady zaplecza na to pozwalają."
        },
        "showClear": {
          "label": "Pokaż akcję zamknięcia",
          "description": "Pozwól karcie zamykać aktywne incydenty, gdy zasady zaplecza na to pozwalają."
        }
      }
    },
    "editor": {
      "size": "Rozmiar karty",
      "custom": "Własny",
      "customSize": "Własny rozmiar",
      "theme": "Motyw",
      "matchThemeElements": "Dopasuj elementy sterujące do motywu",
      "themeGlow": "Poświata motywu",
      "everyday": "Codzienne",
      "appearance": "Wygląd",
      "changed": "Zmieniono",
      "showHeaderIcon": "Pokaż ikonę w nagłówku",
      "pinTakeoverEnabled": "Ekran potwierdzenia kodem PIN",
      "pinTakeoverTimeout": "Limit czasu potwierdzenia kodem PIN",
      "keypadButtonSize": "Rozmiar przycisków klawiatury",
      "keypadDensity": "Odstępy klawiatury",
      "advancedKeypad": "Opcje klawiatury",
      "keypadMode": "Zachowanie klawiatury",
      "activeSensorLimit": "Liczba wyświetlanych aktywnych czujników",
      "recentActivityLimit": "Liczba wyświetlanych ostatnich aktywności",
      "general": "Ogólne",
      "entity": "Encja",
      "name": "Nazwa",
      "content": "Zawartość",
      "keypadPin": "Klawiatura i kod PIN",
      "feedback": "Informacja zwrotna"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Mały",
        "medium": "Średni",
        "large": "Duży",
        "xl": "Bardzo duży",
        "custom": "Własny"
      },
      "density": {
        "compact": "Zwarty",
        "balanced": "Zrównoważony",
        "comfortable": "Wygodny"
      }
    },
    "takeover": {
      "title": "Potwierdź polecenie",
      "prompt": "Wpisz prawidłowy kod PIN, aby potwierdzić: {{action}}.",
      "cancel": "Anuluj",
      "ok": "OK",
      "timeout": "Anulowanie za {{seconds}} s",
      "accepted": "Polecenie przyjęte",
      "cancelled": "Wprowadzanie kodu PIN anulowane",
      "expired": "Upłynął czas wprowadzania kodu PIN",
      "invalidPin": "Nieprawidłowy kod PIN",
      "lockedOut": "Zablokowano",
      "commandRejected": "Polecenie odrzucone"
    },
    "layouts": {
      "monitorLabel": "Monitor czujników",
      "recentCount": "{{count}} ostatniego",
      "recentCount_one": "{{count}} ostatni",
      "recentCount_few": "{{count}} ostatnie",
      "recentCount_many": "{{count}} ostatnich"
    },
    "sos": {
      "title": "Aktywny incydent SOS",
      "duressTitle": "Aktywny incydent alarmowy",
      "active": "Aktywny",
      "acknowledged": "Potwierdzony",
      "activeFor": "aktywny od {{time}}",
      "source": "Źródło: {{source}}",
      "acknowledge": "Potwierdź",
      "acknowledgeWithPin": "Potwierdź kodem PIN",
      "clear": "Zamknij",
      "clearWithPin": "Zamknij kodem PIN",
      "acknowledgeCommand": "Potwierdź incydent SOS",
      "clearCommand": "Zamknij incydent SOS",
      "noActiveIncident": "Brak aktywnego incydentu SOS",
      "button": "SOS",
      "buttonAria": "Przytrzymaj, aby uruchomić alarm SOS",
      "buttonHold": "Przytrzymaj {{seconds}} s",
      "behaviors": {
        "silent_duress": "Cichy przymus",
        "silent_disarm": "Cichy przymus",
        "loud_panic": "Głośna panika",
        "incident_only": "Tylko incydent",
        "trigger_alarm": "Wyzwól alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Ostatnia aktywność:",
      "lastActivityShortLabel": "Ostatnio:"
    },
    "more": {
      "showAll": "Pokaż wszystkie",
      "back": "Wstecz",
      "close": "Zamknij",
      "recentActivityTitle": "Ostatnia aktywność",
      "activeSensorsTitle": "Aktywne czujniki",
      "count": "{{count}} pozycji",
      "count_one": "{{count}} pozycja",
      "count_few": "{{count}} pozycje",
      "count_many": "{{count}} pozycji"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Czas aktywności",
        "elapsed": "Ile czasu temu",
        "clock": "Godzina zegarowa",
        "both": "Oba"
      },
      "moreViewMode": {
        "label": "Widok dodatkowych szczegółów",
        "takeover": "Ekran karty",
        "dialog": "Okno podręczne"
      },
      "iconUrl": {
        "label": "Własny adres URL ikony",
        "description": "Opcjonalny adres URL obrazu. Jeśli jest niedostępny, używane jest godło RUBISE."
      },
      "hiddenAction": {
        "title": "Ukryta akcja",
        "enabled": "Włącz ukrytą akcję",
        "description": "Opcjonalny ukryty gest do akcji alarmowych/SOS bez wyświetlania widocznego przycisku SOS.",
        "gesture": "Gest",
        "gestures": {
          "disabled": "Wyłączony",
          "cornerTopLeft": "Przytrzymaj lewy górny róg",
          "cornerTopRight": "Przytrzymaj prawy górny róg",
          "cornerBottomLeft": "Przytrzymaj lewy dolny róg",
          "cornerBottomRight": "Przytrzymaj prawy dolny róg",
          "holdDisarm": "Przytrzymaj Rozbrój",
          "holdPinButton": "Przytrzymaj przycisk klawiatury"
        },
        "holdSeconds": "Czas przytrzymania",
        "pinButton": "Przycisk klawiatury",
        "confirm": "Wymagaj potwierdzenia",
        "disarmWarning": "Jeśli Rozbrój otwiera potwierdzenie kodem PIN, skonfiguruj jako zapasowy gest przycisku klawiatury."
      }
    },
    "hiddenAction": {
      "ready": "Akcja gotowa",
      "confirm": "Potwierdź",
      "cancel": "Anuluj",
      "sent": "Akcja wysłana",
      "failed": "Akcja nie powiodła się",
      "prompt": "Potwierdź tę akcję lub anuluj."
    },
    "credentialAuth": {
      "ready": "{{user}} uwierzytelniono",
      "nextAction": "Następna dozwolona akcja uzbrojenia lub rozbrojenia użyje tych poświadczeń."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Inteligentna karta RUBISE Home Alarm",
      "description": "Zarejestruj zasób własnej karty RUBISE, a następnie uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę do dashboardu.",
      "resource": {
        "title": "Zasób karty",
        "register": "Zarejestruj zasób Inteligentnej karty",
        "check": "Sprawdź zasób",
        "installed": "Zainstalowano",
        "missing": "Brak",
        "reloadRequired": "Zarejestrowano",
        "manualRequired": "Wymagana konfiguracja ręczna",
        "unknown": "Nieznane",
        "registered": "Zarejestrowano",
        "refreshNotice": "Zasób zarejestrowany. Uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę RUBISE w edytorze dashboardu.",
        "reloadNotice": "Uruchom ponownie lub załaduj ponownie Home Assistant, zanim dodasz kartę RUBISE w edytorze dashboardu.",
        "refreshHelp": "Jeśli karta nie pojawia się w wyborze kart, uruchom ponownie lub załaduj ponownie Home Assistant, a następnie otwórz edytor dashboardu jeszcze raz.",
        "refreshButton": "Załaduj ponownie Home Assistant",
        "refreshConfirm": "Załadować teraz ponownie Home Assistant? Niezapisane zmiany w dashboardzie mogą zostać utracone."
      },
      "suggestions": {
        "title": "Sugestie konfiguracji",
        "expert": {
          "title": "Ekspert",
          "description": "Zarejestruj zasób karty, a następnie dodaj kartę ręcznie do dowolnego dashboardu."
        },
        "recommended": {
          "title": "Zalecane",
          "description": "Używaj inteligentnej karty RUBISE jako głównej karty alarmu. Po zarejestrowaniu zasobu dodaj ją ręcznie do widoku Przegląd. Jeśli chcesz mieć tylko jedną widoczną kartę, możesz samodzielnie usunąć lub ukryć domyślną kartę alarmu Home Assistant."
        },
        "compatibility": {
          "title": "Zgodność",
          "description": "Używaj obu kart. Zostaw widoczną domyślną kartę alarmu Home Assistant i dodaj obok niej inteligentną kartę RUBISE."
        }
      },
      "manual": {
        "title": "Ręczna konfiguracja karty",
        "subtitle": "Adres URL zasobu i przykładowy YAML do konfiguracji zaawansowanej/ręcznej.",
        "resourceUrl": "Adres URL zasobu",
        "resourceType": "Typ zasobu",
        "module": "Moduł JavaScript",
        "cardYaml": "YAML karty",
        "copyResource": "Kopiuj adres URL zasobu",
        "copyYaml": "Kopiuj YAML karty",
        "copied": "Skopiowano"
      }
    },
    "header": {
      "title": "Karta alarmu",
      "description": "Zarejestruj zasób karty RUBISE, uruchom ponownie lub załaduj ponownie Home Assistant, a następnie dodaj i skonfiguruj każdą kartę RUBISE w edytorze kart dashboardu.",
      "guidance": "Każda karta dashboardu może mieć własny układ, rozmiar, motyw, zachowanie klawiatury i sposób wyświetlania czujników. Ustawienia poszczególnych kart mają pierwszeństwo."
    }
  },
  "notificationsHelp": {
    "tab": "Pomoc",
    "copy": "Kopiuj",
    "sections": {
      "rules": "Reguły",
      "groups": "Grupy",
      "general": "Ogólne",
      "devices": "Urządzenia",
      "escalation": "Eskalacja",
      "quickSetup": "Pełna konfiguracja",
      "editor": "Edytor wiadomości",
      "testing": "Lista kontrolna testów",
      "troubleshooting": "Rozwiązywanie problemów",
      "history": "Historia powiadomień",
      "security": "Prywatność i bezpieczeństwo",
      "overview": "Jak działają powiadomienia",
      "actionable": "Powiadomienia z akcjami",
      "reminders": "Przypomnienia o nadal wyzwolonym alarmie",
      "transports": "Typy miejsc docelowych i zgodność"
    },
    "copied": "Skopiowano",
    "historyResults": {
      "failed": {
        "title": "Niepowodzenie",
        "description": "RUBISE podjął próbę wysłania żądania, ale nie powiodło się lub przekroczono czas oczekiwania. Wyjaśnienie jest oczyszczone z danych wrażliwych."
      },
      "skipped": {
        "title": "Pominięto",
        "description": "RUBISE celowo nie wysłał do tego miejsca docelowego, ponieważ było wyłączone, puste, odfiltrowane, zdeduplikowane lub zastąpione."
      },
      "pending": {
        "title": "Oczekuje",
        "description": "Żądanie zostało rozpoczęte, ale nie ma jeszcze ostatecznego wyniku usługi."
      },
      "accepted": {
        "title": "Przyjęto",
        "description": "Home Assistant ukończył wywołanie usługi notify. To nie dowodzi, że telefon wyświetlił powiadomienie ani że ktoś je przeczytał."
      },
      "interrupted": {
        "title": "Przerwano",
        "description": "RUBISE został uruchomiony ponownie lub przeładowany, zanim wynik był znany."
      }
    },
    "content": {
      "escalationEventTitle": "Zdarzenie Home Assistant",
      "openRubiseTitle": "Otwórz RUBISE",
      "groupsPurposeTitle": "Po co używać grup",
      "ruleSeverityTitle": "Ważność zdarzenia",
      "timerModeTitle": "Przypomnienie czasowe",
      "alarmEscalationTitle": "Eskalacja alarmu",
      "severityTitle": "Zachowanie według ważności",
      "escalationTargetsTitle": "Dodatkowe miejsca docelowe",
      "actionableOptionalTitle": "Opcjonalne z założenia",
      "compatibilityTitle": "Tryb zgodności",
      "clearReplaceTitle": "Wyczyść, a potem zastąp",
      "languageTemplatesTitle": "Szablony językowe",
      "rulesPurposeTitle": "Reguły routingu zdarzeń",
      "generalEnableTitle": "Włącz powiadomienia",
      "groupResolutionTitle": "Rozwinięcie dla każdego urządzenia",
      "activityGatedTitle": "Wymagaj nowej aktywności",
      "replaceIncidentTitle": "Zastępuj w ramach incydentu",
      "deviceLanguageTitle": "Język powiadomień",
      "platformTitle": "Możliwości platformy",
      "sosActionsTitle": "Akcje incydentów SOS",
      "currentRegistryTitle": "Bieżący rejestr zdarzeń",
      "noPinActionsTitle": "Akcje bez kodu PIN",
      "validationTitle": "Podgląd i weryfikacja",
      "historyRetentionTitle": "Przechowywanie i czyszczenie",
      "generalShortcutsTitle": "Skróty konfiguracji",
      "writingTitle": "Pisanie przydatnych wiadomości",
      "emptyGroupTitle": "Puste lub wyłączone grupy",
      "reminderRepeatTitle": "Powtarzanie i maksymalna liczba",
      "deliveryOrderTitle": "Kolejność wyznaczania zachowania",
      "deviceTemplatesTitle": "Szablony dla urządzeń",
      "sharedEngineTitle": "Jeden wspólny silnik wysyłania",
      "volumeOverrideTitle": "Głośność i nadpisanie urządzenia",
      "reminderEscalationTitle": "Przypomnienie a eskalacja",
      "sosEscalationTitle": "Eskalacja SOS i Przymusu",
      "editorDeliveryTitle": "Nadpisanie sposobu wysyłania",
      "historyGroupsTitle": "Grupy i rozwiązane urządzenia",
      "historyDismissedTitle": "Zdarzenia odebrania i wyczyszczenia",
      "historyPrivacyTitle": "Podgląd wiadomości i prywatność",
      "earlyActivityTitle": "Aktywność przed upływem odstępu",
      "disarmActionTitle": "Rozbrajanie i weryfikacja kodu PIN",
      "receiptTitle": "Zasady potwierdzeń odbioru Companion",
      "ruleTemplateDifferenceTitle": "Reguły routingu a szablony",
      "durableActionsTitle": "Trwałe akcje chronione kodem PIN",
      "deliveryKeysTitle": "Dostępne klucze zachowania wysyłania",
      "ruleTargetsTitle": "Miejsca docelowe i ochrona przed duplikatami",
      "deviceIdentityTitle": "Tożsamość miejsca docelowego i transport",
      "editorReceiptTitle": "Nadpisanie polityki potwierdzeń odbioru",
      "groupHistoryTitle": "Historia po zmianach konfiguracji",
      "receiptKeysTitle": "Dostępne klucze zasad potwierdzeń odbioru",
      "historyReceiptsTitle": "Przyjęcie usługi a potwierdzenie odbioru",
      "deviceLanguageBody": "Każde urządzenie może otrzymywać własny język, niezależnie od języka panelu.",
      "compatibilityBody": "Wysyłaj komunikaty kolejnych etapów osobno dla urządzeń o ograniczonej obsłudze zastępowania.",
      "groupsPurposeBody": "Grupy zapewniają zestawy odbiorców wielokrotnego użytku, takie jak administratorzy lub kontakty alarmowe.",
      "historyGroupsBody": "Wysłanie do grupy tworzy jeden wpis dla każdego rozwiązanego urządzenia i zachowuje pierwotną trasę.",
      "escalationTargetsBody": "Miejsca docelowe eskalacji są powiadamiane po upływie opóźnienia i nie zastępują miejsc docelowych natychmiastowych zdarzenia.",
      "openRubiseBody": "Otwórz RUBISE przechodzi do odpowiedniego panelu. Samo w sobie nie zmienia stanu alarmu ani incydentu.",
      "activityGatedBody": "Przypomnienie jest wysyłane dopiero po kwalifikującej się nowej aktywności czujnika, gdy alarm nadal jest wyzwolony.",
      "ruleSeverityBody": "Ważność wpływa na zachowanie urządzenia, chyba że istnieje bardziej szczegółowe nadpisanie zdarzenia lub w Edytorze wiadomości.",
      "actionableOptionalBody": "Powiadomienie może pozostać tylko informacyjne. Włączaj akcje tylko tam, gdzie zdalne sterowanie jest uzasadnione.",
      "templateFallbackDiagram": "nadpisanie urządzenia\n  -> nadpisanie zdarzenia dla języka\n  -> bazowy szablon zdarzenia\n  -> bezpieczna wbudowana wartość zapasowa",
      "escalationEventBody": "Opcjonalne zdarzenie pozwala zaawansowanym automatyzacjom reagować. Użyj stałej nazwy i nie umieszczaj sekretów w danych.",
      "sosActionsBody": "Akcje potwierdzenia lub zamknięcia SOS korzystają z zasad sterowania incydentami i skonfigurowanej ścieżki autoryzacji.",
      "clearReplaceBody": "Wyczyść poprzedni komunikat przed wysłaniem nowszego etapu, bez unieważniania trwałych akcji ani historii.",
      "deviceTemplatesBody": "Nadpisanie dla urządzenia może wyspecjalizować jeden punkt końcowy. Stosuj je rzadko, aby wspólne brzmienie pozostało łatwe w utrzymaniu.",
      "ruleTemplateDifferenceBody": "Reguły określają, kto otrzymuje zdarzenie. Edytor wiadomości określa, co widzi odbiorca, i może nadpisać sposób wysyłania.",
      "rulesPurposeBody": "Reguły decydują, które urządzenia lub grupy otrzymują każde ustrukturyzowane zdarzenie. Nie dopasowują wyrenderowanych tytułów wiadomości.",
      "disarmActionBody": "Rozbrojenie chronione kodem PIN otwiera bezpieczny proces RUBISE. Kody PIN nigdy nie są przechowywane w szablonach ani w Historii powiadomień.",
      "validationBody": "Wyświetl podgląd każdego języka i przetestuj docelowe urządzenie, długie nazwy, etykiety akcji, ważność, zachowanie i potwierdzenia odbioru.",
      "historyRetentionBody": "Czyszczenie usuwa tylko wpisy o wysyłaniu powiadomień, a nie Historię alarmu, historię SOS, konfigurację ani incydenty.",
      "noPinActionsBody": "Akcje bez kodu PIN wymagają jawnej konfiguracji i ograniczonego zakresu; nie mogą stać się wielokrotnego użytku trwałymi elementami sterowania.",
      "replaceIncidentBody": "Wyższy etap może wizualnie zastąpić wcześniejszy. Alarm wyzwolony musi pozostać nowszy niż Opóźnienie wejścia.",
      "escalationSafety": "Eskalacja może powiadomić dodatkowe osoby lub ujawnić stan SOS. Przetestuj opóźnienia, limity powtórzeń, odbiorców i nasłuchujące automatyzacje.",
      "historyDismissedBody": "Obsługiwane znaczniki czasu odebrania i wyczyszczenia to dowód interakcji z urządzeniem. Wyczyszczenie może oznaczać odrzucenie lub zastąpienie.",
      "groupHistoryBody": "Historia przechowuje bezpieczne migawki nazw miejsc docelowych i grup przez okres przechowywania, bez zachowywania poświadczeń usług.",
      "placeholderBody": "Używaj tylko zmiennych wymienionych dla danego zdarzenia. Testuj brakujący opcjonalny kontekst zamiast po cichu wstawiać niepowiązane dane.",
      "quickSetupIntro": "Wykonaj te kroki po kolei, aby pierwsza konfiguracja była przewidywalna. Przetestuj każdą warstwę, zanim dodasz eskalację lub nadpisania urządzeń.",
      "alarmEscalationBody": "Skonfiguruj opóźnienie, ważność, dodatkowe miejsca docelowe, opcjonalne zdarzenie, odstęp powtarzania i maksymalną liczbę powtórzeń dla nierozwiązanych alarmów.",
      "sosEscalationBody": "Eskalacja SOS jest niezależna. Cichy przymus może ujawnić stan zagrożenia, dlatego wybierz zaufane miejsca docelowe i przetestuj cały proces.",
      "editorDeliveryBody": "Dziedzicz zachowuje normalne zachowanie. Jawne ustawienie Cichy, Wibracja lub Dźwięk nadpisuje szablon zdarzenia i jest zapisywane w historii.",
      "escalationIntro": "Eskalacja uruchamia się tylko wtedy, gdy alarm lub incydent SOS pozostaje nierozwiązany po upływie opóźnienia. Najpierw powiadamiane są miejsca docelowe natychmiastowe.",
      "testingIntro": "Testuj od prostego wysłania po zachowanie całego cyklu. Podstawowy test nie dowodzi poprawnego routingu alarmów, nadpisań, akcji ani potwierdzeń odbioru.",
      "emptyGroupBody": "Grupa bez włączonych miejsc docelowych nie może niczego wysłać. RUBISE zapisuje bezpieczny wynik pominięcia i nie wymyśla zapasowego odbiorcy.",
      "historyIntro": "Historia powiadomień to krótko przechowywany zapis operacyjny wyjaśniający, dlaczego RUBISE wybrał dane miejsce docelowe i co mógł zweryfikować.",
      "deviceIdentityBody": "Wybierz dokładne wykryte miejsce docelowe lub identyfikator punktu końcowego. Przyjazna nazwa RUBISE to tylko etykieta; wysyłanie używa zapisanego typu miejsca docelowego i identyfikatora transportu.",
      "severityBody": "Info, Ostrzeżenie, Krytyczne i Alarmowe mogą skutkować trybem cichym, wibracją lub dźwiękiem. Jawne nadpisania z Edytora wiadomości mają pierwszeństwo.",
      "generalShortcutsBody": "Użyj skrótów w sekcji Ogólne, aby przejść bezpośrednio do powiązanych ustawień. Przełączanie kart zachowuje wersje robocze wartości już przechowywane w Powiadomieniach.",
      "reminderRepeatBody": "Czas powtarzania określa kolejne przypomnienia. Maksimum ogranicza liczbę wysłań; zero może oznaczać kontynuację do rozwiązania, jeśli interfejs podaje takie zachowanie.",
      "actionableIntro": "Powiadomienia z akcjami dodają polecenia, takie jak Rozbrój lub Otwórz RUBISE. Żądania nadal przechodzą przez autoryzację RUBISE i kontrole stanu.",
      "timerModeBody": "Gdy nowa aktywność nie jest wymagana, przypomnienia są wysyłane w skonfigurowanym odstępie. Treść nadal skupia się na tym, jak długo alarm jest wyzwolony.",
      "actionSecurityWarning": "Traktuj powiadomienia z akcjami jak piloty zdalnego sterowania. Preferuj ochronę kodem PIN, zaufane urządzenia i najmniej uprzywilejowany zestaw akcji.",
      "languageTemplatesBody": "Edytuj jedno zdarzenie i jeden język naraz. Język urządzenia wybiera wyświetlany katalog, a brakujący własny tekst korzysta z łańcucha wartości zapasowych.",
      "reminderEscalationBody": "Przypomnienia informują bieżących odbiorców. Eskalacja może powiadomić dodatkowych odbiorców lub po kolejnym opóźnieniu wywołać zdarzenie automatyzacji.",
      "writingBody": "Zacznij od faktu z cyklu życia alarmu, potem podaj źródło i czas. W przypomnieniach najważniejszy jest czas trwania alarmu, a aktywność czujników to kontekst pomocniczy.",
      "historyReceiptsBody": "Przyjęto oznacza, że Home Assistant ukończył wywołanie usługi. Potwierdzone przez Companion oznacza, że nadeszło skorelowane zdarzenie aplikacji. Żadne z nich nie dowodzi, że ktoś to przeczytał.",
      "platformBody": "Android i iOS różnią się kanałami, zastępowaniem, potwierdzeniami odbioru i akcjami. RUBISE stosuje obsługiwane bezpieczne pola, zachowując spójny routing.",
      "editorIntro": "Edytor wiadomości dostosowuje tytuły, treści, zachowanie, politykę potwierdzeń odbioru i akcje zarejestrowanych zdarzeń bez zmiany reguł routingu.",
      "earlyActivityBody": "Aktywność może zostać zaobserwowana, zanim przypomnienie będzie należne. Silnik czeka na skonfigurowany próg czasowy zamiast wysyłać niekontrolowane duplikaty.",
      "editorReceiptBody": "Dziedzicz używa polityki urządzenia. Żądaj potwierdzenia odbioru prosi obsługiwane aplikacje Companion o zdarzenia korelacji. Nie żądaj potwierdzeń odbioru unika oczekiwania.",
      "globalDisableWarning": "Wyłączenie powiadomień może odciąć zdalne ścieżki ostrzegania i sterowania. Zanim zaczniesz polegać na tej konfiguracji, niezależnie sprawdź lokalne syreny i panele.",
      "overrideWarning": "Nadpisanie dźwięku lub głośności może ominąć zwykłe ustawienia głośności lub trybu skupienia telefonu. Zarezerwuj je dla celowych pilnych ścieżek i przetestuj każde urządzenie.",
      "durableActionsBody": "Nowsze powiadomienie lub wizualna zamiana nie unieważnia starszej akcji chronionej kodem PIN. O wyniku decydują prawidłowy kod PIN i bieżący stan.",
      "volumeOverrideBody": "Ładunki nadpisania platformy mogą omijać zwykłe zachowanie dźwięku telefonu dla wybranych poziomów ważności. Obsługa różni się w zależności od systemu operacyjnego i wersji aplikacji.",
      "securityIntro": "Powiadomienia mogą ujawniać stan gospodarstwa domowego i umożliwiać zdalne sterowanie. Stosuj zasadę najmniejszych uprawnień wobec odbiorców, akcji, podglądów i pilnych nadpisań.",
      "historyPrivacyBody": "Przechowywanie podglądu jest domyślnie wyłączone. Nigdy nie wolno przechowywać kodów PIN, tokenów akcji, poświadczeń, identyfikatorów tagów, współrzędnych, sekretów usług ani surowych danych.",
      "deliveryOrderBody": "RUBISE najpierw stosuje jawne nadpisanie z Edytora wiadomości, następnie zasady zdarzenia i strumienia alarmu, potem zachowanie według ważności, a na końcu ustawienie domyślne urządzenia.",
      "remindersIntro": "Przypomnienia o nadal trwającym wyzwoleniu informują, że alarm nadal jest w stanie Wyzwolony. Są odrębne od pierwszego powiadomienia Alarm wyzwolony i od alertów samych czujników.",
      "ruleTargetsBody": "Wybieraj tylko odbiorców, którzy potrzebują tego zdarzenia. Urządzenia bezpośrednie i grupy mogą wskazywać ten sam punkt końcowy; routing stosuje ochronę przed duplikatami dla każdego zdarzenia i miejsca docelowego.",
      "groupResolutionBody": "W momencie wysyłania grupa rozwija się do włączonych urządzeń. Każde miejsce docelowe otrzymuje własny język, zachowanie, wywołanie usługi i wpis w Historii, zachowując trasę grupy.",
      "defaultModeBody": "Zdarzenia wyzwolenia alarmu i zdarzenia bez bardziej szczegółowego zachowania używają ustawienia domyślnego urządzenia. Etykiety ważności klasyfikują inne zdarzenia i nie zastępują domyślnego ustawienia strumienia alarmu.",
      "currentRegistryBody": "Działający system zgłasza zarejestrowane definicje zdarzeń powiadomień: {{count}}. Identyfikatory techniczne są pokazywane na potrzeby automatyzacji i rozwiązywania problemów; zwykłe wiadomości używają przetłumaczonych etykiet.",
      "currentRegistryBody_one": "Działający system zgłasza {{count}} zarejestrowaną definicję zdarzenia powiadomienia. Identyfikatory techniczne są pokazywane na potrzeby automatyzacji i rozwiązywania problemów; zwykłe wiadomości używają przetłumaczonych etykiet.",
      "currentRegistryBody_few": "Działający system zgłasza {{count}} zarejestrowane definicje zdarzeń powiadomień. Identyfikatory techniczne są pokazywane na potrzeby automatyzacji i rozwiązywania problemów; zwykłe wiadomości używają przetłumaczonych etykiet.",
      "currentRegistryBody_many": "Działający system zgłasza {{count}} zarejestrowanych definicji zdarzeń powiadomień. Identyfikatory techniczne są pokazywane na potrzeby automatyzacji i rozwiązywania problemów; zwykłe wiadomości używają przetłumaczonych etykiet.",
      "receiptBody": "Przyjęcie przez Home Assistant dowodzi tylko, że wywołanie notify zostało ukończone. Obsługiwane aplikacje Companion mogą później emitować zdarzenia odebrania lub zamknięcia. To sygnały aplikacji, a nie dowód, że ktoś przeczytał wiadomość.",
      "devicesIntro": "Urządzenie powiadomień to miejsce docelowe RUBISE oparte na typowanym transporcie Home Assistant. Przechowuje język, domyślne zachowanie, zachowanie według ważności, zasady potwierdzeń odbioru, metadane platformy i możliwości niezależnie od swojej przyjaznej etykiety.",
      "entryTriggeredBoundary": "Opóźnienie wejścia to tylko ostrzeżenie przed wyzwoleniem. Jeśli alarm przejdzie w stan Wyzwolony, RUBISE niezależnie tworzy i kieruje powiadomienie Alarm wyzwolony. Opóźnienie wejścia nigdy nie może go wstrzymać ani zastąpić.",
      "generalEnableBody": "Globalny przełącznik kontroluje wysyłanie powiadomień RUBISE. Wyłączenie go wstrzymuje zwykłe wysyłanie, ale nie zmienia stanu alarmu, incydentów, reguł, rekordów urządzeń ani powiadomień Home Assistant utworzonych gdzie indziej.",
      "overviewIntro": "RUBISE tworzy ustrukturyzowane zdarzenie, wyznacza reguły i miejsca docelowe, renderuje właściwy język i szablon, stosuje zachowanie wysyłania, prosi Home Assistant o wywołanie każdej usługi notify i zapisuje jeden wynik wysyłania dla każdego wyznaczonego urządzenia.",
      "pipelineDiagram": "Zdarzenie RUBISE\n  -> konfiguracja zdarzenia i reguły routingu\n  -> wyznaczenie grup i urządzeń\n  -> język i szablon wiadomości\n  -> ważność i zachowanie wysyłania\n  -> usługa notify Home Assistant\n  -> opcjonalne potwierdzenie odbioru Companion\n  -> Historia powiadomień",
      "sharedEngineBody": "Cykl życia alarmu, SOS, Alerty czujników, przypomnienia, eskalacja, dostęp tymczasowy, wyjście telefonu, komunikaty systemowe i wysyłki testowe korzystają z tego samego modelu urządzeń, grup, zachowania, języka i historii. Niepowodzenie zapisu historii nigdy nie może zablokować powiadomienia o alarmie ani SOS.",
      "defaultModeTitle": "Domyślny tryb powiadomień",
      "placeholderTitle": "Zmienne",
      "mobileAppTransportTitle": "Aplikacja mobilna",
      "html5TransportTitle": "Push w przeglądarce (HTML5)",
      "notifyEntityTransportTitle": "Encja notify",
      "legacyTransportTitle": "Starsza usługa notify",
      "eventOutputTransportTitle": "Wyjście zdarzeń",
      "transportDiscoveryTitle": "Wykrywanie i własność",
      "capabilityNegotiationTitle": "Wysyłanie dopasowane do możliwości",
      "transportReceiptTitle": "Ograniczenia przyjęcia i potwierdzenia odbioru",
      "legacyTransportBody": "Wywołuje jawnie skonfigurowaną usługę notify dla integracji, które nie udostępniają encji notify. Zachowuje to zgodność, ale opcje specyficzne dla usługi nie są traktowane jako przenośne możliwości.",
      "transportsIntro": "RUBISE normalizuje kilka transportów powiadomień Home Assistant do jednego modelu routingu. Typ miejsca docelowego określa, które funkcje wysyłania są dostępne; nieobsługiwane funkcje są pomijane, a nie zgadywane.",
      "mobileAppTransportBody": "Wywołuje usługę notify.mobile_app_* należącą do rejestracji aplikacji Companion. To najbogatszy typ miejsca docelowego, który może obsługiwać przyciski akcji, opcje wysyłania dla Androida lub iOS, zachowanie zastępowania i zdarzenia potwierdzeń odbioru Companion.",
      "transportDiscoveryBody": "Wykrywanie korzysta z rejestru Home Assistant i metadanych usług, gdy są dostępne. Niejednoznaczne kandydatury sprawdzaj ręcznie; RUBISE nie może przypisywać własności przez nieprecyzyjne dopasowanie nazw ani po cichu przekierowywać miejsca docelowego na inne urządzenie w gospodarstwie domowym.",
      "notifyEntityTransportBody": "Wywołuje wykrytą encję notify.* przez obsługiwaną akcję notify Home Assistant. Możliwości zależą od integracji będącej właścicielem encji, więc RUBISE wysyła przenośną kopertę z tytułem i wiadomością, chyba że zadeklarowano bogatszą obsługę.",
      "html5TransportBody": "Używa powiadomień push HTML5 Home Assistant dla zarejestrowanych przeglądarek. Na wysyłanie wpływają uprawnienia przeglądarki, ograniczenia działania w tle i kondycja subskrypcji. Jeśli rejestracja wygaśnie, zarejestruj tę przeglądarkę ponownie, przeładuj HTML5 Push Notifications, sprawdź ponownie i zastąp zapisany punkt końcowy, gdy pojawi się nowy. RUBISE zachowuje stałe miejsce docelowe i jego trasy. Nie zakłada się akcji tylko dla urządzeń mobilnych, kanałów platformy ani potwierdzenia odbioru Companion.",
      "capabilityNegotiationBody": "Akcje, żądania potwierdzeń odbioru, nadpisania dźwięku, ładunki platformy i metadane zastępowania są stosowane tylko wtedy, gdy miejsce docelowe deklaruje ich obsługę. Język, szablony, grupy, reguły i Historia pozostają wspólne dla każdego typu miejsca docelowego.",
      "eventOutputTransportBody": "Wyzwala zdarzenie Home Assistant z ograniczoną, wersjonowaną kopertą powiadomienia. Jest przeznaczone dla automatyzacji i mostów zgodności, a nie jako dowód dostarczenia na urządzenie. Bezpośredni i współdzielony tryb zdarzeń oraz standardowe lub minimalne ustawienia wstępne kontrolują routing i poziom szczegółów.",
      "eventOutputPrivacyHelp": "Wyjścia zdarzeń mogą udostępniać automatyzacjom wyrenderowany kontekst powiadomień i alarmu. Używaj minimalnego wyjścia, gdy to możliwe, weryfikuj wersję schematu i przekazuj dalej tylko wymagane pola. RUBISE nigdy nie umieszcza w kanonicznej kopercie kodów PIN, tokenów akcji, sekretów poświadczeń ani surowych współrzędnych lokalizacji.",
      "transportReceiptBody": "Przyjęte oznacza, że Home Assistant ukończył wywołanie usługi lub akcji. Obsługiwane miejsca docelowe Companion mogą później potwierdzić odbiór przez aplikację, a obsługiwane przeglądarki HTML5 mogą emitować wywołania zwrotne odebrania, kliknięcia lub zamknięcia. Inne encje notify, starsze usługi i Wyjścia zdarzeń mogą nie mieć porównywalnego potwierdzenia odbioru po stronie urządzenia, więc Historia nie może nazywać ich dostarczonymi ani przeczytanymi."
    },
    "context": {
      "open": "Otwórz pomoc: {{section}}",
      "description": "Potrzebujesz wskazówek dla tej sekcji? Otwórz odpowiedni temat bez opuszczania Powiadomień."
    },
    "tests": {
      "group": {
        "title": "Rozwinięcie grupy",
        "description": "Upewnij się, że dla każdego rozwiązanego urządzenia jest jeden wynik w historii."
      },
      "severity": {
        "title": "Zachowanie dla ważności",
        "description": "Przetestuj mapowania dla Info, Ostrzeżenia, Krytyczne i Alarmowe."
      },
      "editor": {
        "title": "Wartość zapasowa szablonu",
        "description": "Przetestuj języki, długie etykiety, brakujący kontekst i nadpisania zachowania."
      },
      "actionable": {
        "title": "Autoryzacja akcji",
        "description": "Przetestuj prawidłowe i nieprawidłowe kody PIN, odrzucenie przez stan, trwałe starsze akcje i sterowanie incydentami."
      },
      "basic": {
        "title": "Podstawowe wysyłanie na urządzenia",
        "description": "Wyślij jeden zwykły test na każde skonfigurowane urządzenie."
      },
      "reminder": {
        "title": "Przypomnienie o trwającym wyzwoleniu",
        "description": "Sprawdź czas, warunek aktywności, treść skupioną na alarmie i zachowanie przy zatrzymaniu."
      },
      "override": {
        "title": "Nadpisanie dźwięku i głośności",
        "description": "Sprawdź pilne zdarzenia na prawdziwym telefonie, z jego trybem skupienia i ustawieniami głośności."
      },
      "escalation": {
        "title": "Opóźnienie i powtórzenia eskalacji",
        "description": "Sprawdź dodatkowe miejsca docelowe, wywołanie zdarzenia, odstęp i maksymalną liczbę."
      },
      "lifecycle": {
        "title": "Opóźnienie wejścia do Alarmu wyzwolonego",
        "description": "Poczekaj, aż opóźnienie wejścia upłynie, i sprawdź osobne powiadomienie Alarm wyzwolony oraz wpis w historii."
      },
      "receipt": {
        "title": "Korelacja potwierdzeń odbioru",
        "description": "Sprawdź, czy obsługiwane zdarzenia odebrania lub wyczyszczenia pasują do właściwego wiersza; brakujące potwierdzenia odbioru pozostają nieznane."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nic nie zostało wysłane",
        "description": "Sprawdź przełącznik globalny, regułę zdarzenia, urządzenie, usługę notify, członkostwo w grupie i pominięte wpisy w historii."
      },
      "actionRejected": {
        "title": "Akcja została odrzucona",
        "description": "Sprawdź autoryzację kodem PIN, blokadę, bieżący stan, uprawnienia i zakres akcji bez kodu PIN."
      },
      "noSound": {
        "title": "Telefon milczał",
        "description": "Sprawdź rozwiązane zachowanie, mapowanie ważności, kanał, tryb skupienia, głośność i ograniczenia platformy."
      },
      "olderAction": {
        "title": "Starsza akcja nadal działa",
        "description": "Jest to oczekiwane dla trwałych akcji chronionych kodem PIN; o wyniku decydują prawidłowy kod PIN i bieżący stan."
      },
      "overrideMissing": {
        "title": "Nadpisanie głośności nie zadziałało",
        "description": "Sprawdź wybraną ważność, efektywne zachowanie Dźwięk, obsługę platformy i szczegóły w historii."
      },
      "editorOverride": {
        "title": "Zachowanie Edytora wiadomości jest inne",
        "description": "Jawne nadpisanie zdarzenia ma pierwszeństwo przed ustawieniami domyślnymi urządzenia. Wybierz Dziedzicz, aby przywrócić normalne rozwiązywanie."
      },
      "partialGroup": {
        "title": "Odebrała tylko część grupy",
        "description": "Przefiltruj według grupy i porównaj urządzenia pod kątem wyników: wyłączone, pominięte, niepowodzenie lub nieobsługiwane."
      },
      "actionsMissing": {
        "title": "Brakuje akcji powiadomienia",
        "description": "Upewnij się, że zdarzenie i urządzenie obsługują akcje, a wysłanie użyło ścieżki z akcjami."
      },
      "receiptMissing": {
        "title": "Brak potwierdzenia odbioru z Companion",
        "description": "Obsługa bywa różna. Upewnij się, że żądano potwierdzenia odbioru, i sprawdź niedopasowane dane diagnostyczne. Brak potwierdzenia oznacza stan nieznany, a nie dowód niepowodzenia."
      },
      "triggerMissing": {
        "title": "Opóźnienie wejścia dotarło, ale Alarm wyzwolony nie",
        "description": "Upewnij się, że alarm osiągnął stan Wyzwolony oraz że Alarm wyzwolony jest włączony i skierowany. Opóźnienie wejścia nigdy go nie zastępuje."
      },
      "acceptedNotReceived": {
        "title": "Historia pokazuje Przyjęto, ale telefon tego nie wyświetlił",
        "description": "Przyjęto oznacza tylko, że Home Assistant przyjął wywołanie. Sprawdź sieć, rejestrację aplikacji, ograniczenia systemu, kanały i uprawnienia."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Wyślij podstawowy test",
        "description": "Sprawdź, czy Home Assistant przyjmuje wywołanie usługi i czy docelowy punkt końcowy je odbiera."
      },
      "rules": {
        "title": "Przypisz reguły zdarzeń",
        "description": "Wybierz odbiorców i ważność dla zarejestrowanych zdarzeń."
      },
      "editor": {
        "title": "Dostosuj wiadomości",
        "description": "Sprawdź podgląd tłumaczeń, zmiennych, zachowania, polityki potwierdzeń odbioru i akcji."
      },
      "reminders": {
        "title": "Skonfiguruj przypomnienia",
        "description": "Wybierz tylko czasomierz lub warunek aktywności, czas powtarzania i limity."
      },
      "configureDevice": {
        "title": "Skonfiguruj każde urządzenie",
        "description": "Ustaw język, tryb domyślny, zachowanie dla ważności, politykę potwierdzeń odbioru i niezbędne nadpisania platformy."
      },
      "groups": {
        "title": "Utwórz grupy odbiorców",
        "description": "Utwórz grupy wielokrotnego użytku i sprawdź, czy każdy członek jest włączony."
      },
      "discover": {
        "title": "Wykryj lub dodaj urządzenia",
        "description": "Zarejestruj każdą zamierzoną usługę notify i nadaj jej czytelną nazwę."
      },
      "actionable": {
        "title": "Włącz wymagane akcje",
        "description": "Preferuj akcje chronione kodem PIN i testuj zarówno odrzucenie, jak i powodzenie."
      },
      "escalation": {
        "title": "Dodaj eskalację ostrożnie",
        "description": "Wybierz opóźnione dodatkowe miejsca docelowe, opcjonalne zdarzenia i ograniczone powtórzenia."
      },
      "history": {
        "title": "Zweryfikuj Historię powiadomień",
        "description": "Sprawdź próby dla poszczególnych urządzeń, trasy, przyjęcie, potwierdzenia odbioru, błędy i pominięcia."
      },
      "enable": {
        "title": "Włącz wysyłanie powiadomień",
        "description": "Włącz Powiadomienia i upewnij się, że usługi notify w Home Assistant są dostępne."
      }
    },
    "title": "Pomoc dotycząca powiadomień",
    "tableOfContents": "Tematy pomocy dotyczącej powiadomień",
    "copyAria": "Kopiuj przykład do schowka",
    "unavailable": "Pomoc dotycząca powiadomień jest chwilowo niedostępna.",
    "deliveryUnaffected": "Konfiguracja powiadomień i ich wysyłanie pozostają dostępne.",
    "security": {
      "coordinates": "Powiadomienia i ich historia nie mogą przechowywać współrzędnych GPS ani danych trackerów.",
      "receipts": "Potwierdzenia odbioru z Companion potwierdzają skorelowane zdarzenie aplikacji, a nie to, że ktoś przeczytał lub zrozumiał wiadomość.",
      "tokens": "Sygnatury akcji, adresy URL webhooków, poświadczenia usług i surowe dane są wyłączone z historii widocznej dla użytkownika oraz z metadanych pomocy.",
      "sharedDevices": "Przejrzyj współdzielone tablety, grupy, miejsca docelowe eskalacji i podglądy, ponieważ wiadomości mogą ujawniać informacje o gospodarstwie domowym i zabezpieczeniach.",
      "pin": "Kody PIN są weryfikowane wyłącznie w bezpiecznych procesach alarmu lub incydentu i nigdy nie powinny trafiać do szablonów, podglądów, historii ani diagnostyki."
    },
    "readOnly": "Ten przewodnik jest tylko do odczytu. Jego otwarcie nie zapisuje ustawień, nie odrzuca wersji roboczych ani nie wysyła powiadomień.",
    "metadataUnavailable": "Nie udało się wczytać rejestru powiadomień na żywo. Przewodnik konfiguracji pozostaje dostępny, ale listy techniczne mogą być niekompletne.",
    "introduction": "Skonfiguruj, przetestuj i rozwiązuj problemy z powiadomieniami RUBISE, od routingu po odbiór na urządzeniu. Ten przewodnik odpowiada bieżącemu silnikowi powiadomień."
  },
  "credentialManager": {
    "title": "Menedżer poświadczeń",
    "tabs": {
      "credentials": "Poświadczenia",
      "help": "Pomoc",
      "readers": "Czytniki"
    },
    "actions": {
      "activity": "Aktywność",
      "test": "Test",
      "add": "Dodaj poświadczenie",
      "close": "Zamknij",
      "next": "Następna",
      "previous": "Poprzednia",
      "addOverride": "Dodaj nadpisanie",
      "removeSource": "Usuń źródło",
      "applyFilters": "Zastosuj filtry",
      "runSafeTest": "Uruchom bezpieczny test",
      "removeOverride": "Usuń nadpisanie",
      "enroll": "Zarejestruj poświadczenie",
      "forgetReader": "Zapomnij nieaktualny czytnik",
      "configureBehavior": "Skonfiguruj zachowanie czytnika",
      "configureSource": "Skonfiguruj lub usuń źródło",
      "clearAll": "Wyczyść wszystko",
      "cleanupNow": "Wyczyść teraz",
      "deleteFiltered": "Usuń przefiltrowane",
      "enableReader": "Włącz czytnik",
      "disableReader": "Wyłącz czytnik",
      "restoreReader": "Przywróć czytnik",
      "configureDefault": "Skonfiguruj ustawienie domyślne",
      "addTag": "Dodaj tag lub odcisk palca"
    },
    "labels": {
      "active": "Aktywne",
      "signed_out": "Wylogowane",
      "disabled": "Wyłączone",
      "removed": "Usunięte",
      "unavailable": "Niedostępne",
      "event": "Zdarzenie",
      "result": "Wynik",
      "allUsers": "Wszyscy użytkownicy",
      "allCredentials": "Wszystkie poświadczenia",
      "allReaders": "Wszystkie czytniki",
      "chooseCredential": "Wybierz poświadczenie",
      "chooseReader": "Wybierz czytnik",
      "unknownReader": "Nieznany czytnik",
      "reader": "Czytnik",
      "orphaned": "Osierocone",
      "replaced": "Zastąpione",
      "credential": "Poświadczenie",
      "unknownUser": "Nieznany użytkownik",
      "securityCapability": "Możliwości zabezpieczeń",
      "additionalVerification": "Dodatkowa weryfikacja",
      "review": "Przegląd",
      "user": "Użytkownik",
      "label": "Etykieta"
    },
    "behavior": {
      "identifyOnly": "Tylko identyfikacja",
      "directAction": "Akcja bezpośrednia",
      "singleAction": "Pojedyncza akcja",
      "inheritReader": "Dziedzicz z czytnika",
      "credentialOnly": "Tylko poświadczenie",
      "credentialThenPin": "Poświadczenie, potem kod PIN",
      "stateAware": "Uzbrajanie / rozbrajanie zależne od stanu",
      "authorizeNextAction": "Uwierzytelnienie"
    },
    "readers": {
      "overrides": "Nadpisania poświadczeń i czytników",
      "sources": {
        "homeAssistant": "Tagi Home Assistant",
        "esphome": "Czytniki ESPHome",
        "mqtt": "Czytniki MQTT",
        "rfBridge": "Czytniki RF Bridge",
        "external": "Czytniki zewnętrzne",
        "companion": "Czytniki Home Assistant / Companion"
      },
      "safeFallback": "Bezpieczne ustawienie zapasowe systemu",
      "inactiveGroup": "Niedostępne, usunięte i osierocone",
      "safeFallbackHelp": "Używane tylko wtedy, gdy ani nadpisanie poświadczenia i czytnika, ani ustawienie domyślne czytnika nie wybiera zachowania.",
      "overridesHelp": "Używaj ich tylko wtedy, gdy jedno poświadczenie ma działać inaczej na jednym czytniku. Nadpisania par wygrywają z ustawieniem domyślnym poświadczenia; osierocone nadpisania pozostają widoczne, ale nie mogą nadawać uprawnień.",
      "retiredHelp": "Ten czytnik jest zachowany na potrzeby audytu i widoczności osieroconych zasad. Nie może identyfikować, autoryzować, rejestrować ani wykonywać akcji.",
      "pairHelp": "Ten wyjątek dotyczy tylko wymienionego wyżej poświadczenia i czytnika. Usuń go, aby wrócić do ustawienia domyślnego poświadczenia.",
      "openEsphomeManager": "Otwórz Menedżer ESPHome",
      "labels": {
        "growStatus": "Moduł Grow",
        "desiredMethod": "Żądana metoda",
        "expectedFirmware": "Oczekiwany firmware",
        "observedFirmware": "Zaobserwowany firmware"
      },
      "readiness": {
        "ready": "Gotowy do rejestracji",
        "notReady": "Niegotowy do rejestracji"
      },
      "chooseExactBinding": "Wybierz dokładne Powiązanie czytnika",
      "availableUnlinked": "Dostępne / niepowiązane czytniki ESPHome",
      "physicalManagedByEsphome": "Fizyczny czytnik zarządzany przez Menedżer ESPHome",
      "exactBindingRequired": "Przed rozpoczęciem rejestracji odcisku palca wybierz bieżące Powiązanie czytnika z zweryfikowaną tożsamością czytnika.",
      "availableUnlinkedHelp": "Przejrzyj zarządzane czytniki ESPHome, które nie są powiązane z bieżącym Powiązaniem czytnika, wymagają naprawy cyklu życia lub są offline.",
      "physicalManagedByEsphomeHelp": "Oprogramowanie sprzętowe, bezpieczeństwo modułu, odzyskiwanie, wymiana i diagnostyka sprzętu są kontrolowane w Menedżerze ESPHome. Menedżer poświadczeń zarządza tylko powiązaniami logicznymi i rejestracją.",
      "templatePolicy": "Istniejące wzorce",
      "chooseAdoptUser": "Wybierz użytkownika, do którego należy ten odcisk palca",
      "templatePolicyAdoptConfirm": "Przejmij dopasowany wzorzec",
      "templatePolicyFresh": "Zarejestruj w następnym pustym miejscu",
      "templatePolicyErase": "Usuń wzorce i zarejestruj od nowa",
      "templatePolicyAdopt": "Zachowaj i przejmij istniejące wzorce (dopasowanie na żywo)",
      "templatePolicyAdoptMatched": "Dopasowane miejsce {{slot}}. Wybierz użytkownika i etykietę. Sam numer miejsca nie przypisuje własności.",
      "templatePolicyHelp": "Przejmuj dopasowanie na żywo dopiero po pokazaniu dopasowanego miejsca; numery miejsc nigdy nie przypisują własności. Usunięcie kasuje każdy wzorzec w module, także odciski palców już przypisane użytkownikom.",
      "templateInventory": "Inwentarz fizycznego modułu: zajęte miejsca {{occupied}} z {{capacity}}.",
      "policySummary": "Zachowanie: {{behavior}} · Weryfikacja: {{verification}} · Maks. uprawnienia: {{capability}}"
    },
    "test": {
      "ready": "Gotowe",
      "needsAttention": "Wymaga uwagi",
      "testing": "Testowanie…",
      "title": "Testuj tagi i odciski palców",
      "help": "Ten test sprawdza gotowość rozpoznawania i obowiązujące zasady. Nigdy nie rejestruje poświadczenia ani nie obsługuje alarmu.",
      "scanHelp": "Przyłóż tag lub palec, aby sprawdzić, czy zostanie rozpoznany. Podczas testu skany na tym czytniku tylko pokazują tutaj wynik. Nie sterują alarmem. Pozostałe czytniki działają jak zwykle.",
      "start": "Rozpocznij test",
      "stop": "Zatrzymaj test",
      "waiting": "Oczekiwanie na skan. Pozostały czas: {{time}}",
      "ended": "Test się zakończył.",
      "endedArmed": "Test się zakończył, ponieważ alarm nie jest już rozbrojony. Skany znów działają normalnie.",
      "withoutScan": "Sprawdź bez skanowania",
      "recognized": "Rozpoznano",
      "notRecognized": "Nie rozpoznano",
      "refused": "Rozpoznano, ale odrzucono",
      "outcome": "Podczas zwykłego użycia: {{result}}",
      "failed": "Nie udało się rozpocząć lub odświeżyć testu skanowania.",
      "reasons": {
        "credentialDisabled": "To poświadczenie jest wyłączone.",
        "userDisabled": "Konto tej osoby jest wyłączone.",
        "access": "Dostęp tej osoby nie jest teraz ważny.",
        "credentialKind": "Ten czytnik nie przyjmuje tego typu poświadczeń.",
        "role": "Rola tej osoby nie jest dozwolona na tym czytniku.",
        "credentialReader": "To poświadczenie nie jest dozwolone na tym czytniku.",
        "reader": "Ten czytnik jest wyłączony lub nie jest wystarczająco zaufany.",
        "action": "Ta akcja nie jest dozwolona lub nie została ustawiona.",
        "tagContent": "Zawartość tagu się zmieniła lub nie można jej sprawdzić.",
        "fingerprintModule": "Moduł odcisków palców nie mógł zweryfikować tego skanu.",
        "tagReader": "Ten tag nie jest skonfigurowany dla tego czytnika.",
        "tagLimits": "Tego tagu nie można teraz użyć. Sprawdź jego dni, godziny i ostatni dzień w Przepisach."
      }
    },
    "help": {
      "policy": "Zasady",
      "troubleshooting": "Rozwiązywanie problemów",
      "verify": "Weryfikacja",
      "present": "Użycie",
      "security": "Bezpieczeństwo",
      "ownership": "Własność",
      "flow": "Jak to działa",
      "applyPolicy": "Zastosowanie zasad",
      "flowTitle": "Przepływ poświadczenia",
      "topics": "Tematy pomocy Menedżera poświadczeń",
      "presentHelp": "Czytnik zgłasza alias poświadczenia.",
      "verifyHelp": "RUBISE ustala jego użytkownika i sprawdza dostęp.",
      "applyPolicyHelp": "Nadpisanie, ustawienie domyślne czytnika, potem bezpieczne ustawienie zapasowe.",
      "troubleshootingHelp": "Użyj Testu, aby potwierdzić rozpoznawanie i obowiązujące zasady bez uzbrajania ani rozbrajania. Transport ESPHome i MQTT konfiguruj w ich własnych panelach. Usunięte czytniki pozostają widoczne na potrzeby audytu, dopóki nie zostaną jawnie zapomniane."
    },
    "activity": {
      "loading": "Ładowanie…",
      "title": "Aktywność poświadczeń",
      "records": "Rekordów: {{count}} · strona {{page}} z {{pages}}",
      "records_one": "Rekordów: {{count}} · strona {{page}} z {{pages}}",
      "records_few": "Rekordów: {{count}} · strona {{page}} z {{pages}}",
      "records_many": "Rekordów: {{count}} · strona {{page}} z {{pages}}",
      "cleanupHelp": "Akcje czyszczenia wymagają kodu PIN admina i autoryzacji Blokady konfiguracji. Usuń przefiltrowane wymaga co najmniej jednego aktywnego filtru.",
      "entry": "Aktywność poświadczeń",
      "actions": {
        "credential_authenticated": "Poświadczenie zaakceptowane",
        "credential_denied": "Poświadczenie odrzucone",
        "credential_identity_denied": "Poświadczenie odrzucone",
        "credential_identity_seen": "Poświadczenie rozpoznane",
        "credential_identity_missing": "Nieznane poświadczenie",
        "credential_identity_unknown_reader": "Skan z nieznanego czytnika",
        "credential_identity_created": "Poświadczenie utworzone",
        "credential_identity_deleted": "Poświadczenie usunięte",
        "credential_alias_added": "Alias dodany",
        "credential_alias_deleted": "Alias usunięty",
        "credential_alias_revoked": "Alias odwołany",
        "credential_removed": "Poświadczenie usunięte",
        "credential_authorization_defaults_changed": "Zmieniono domyślne ustawienia autoryzacji",
        "credential_enrollment_started": "Rejestracja rozpoczęta",
        "credential_enrollment_scan_captured": "Zarejestrowano skan rejestracji",
        "credential_enrollment_verified": "Rejestracja zweryfikowana",
        "credential_enrollment_completed": "Rejestracja ukończona",
        "credential_enrollment_cancelled": "Rejestracja anulowana",
        "credential_enrollment_failed": "Rejestracja nie powiodła się",
        "credential_enrollment_confirmation_failed": "Potwierdzenie rejestracji nie powiodło się",
        "credential_enrollment_duplicate": "Poświadczenie już zarejestrowane",
        "credential_enrollment_mismatch": "Skany rejestracji nie pasowały do siebie",
        "credential_enrollment_wrong_device": "Skan z niewłaściwego czytnika",
        "credential_enrollment_inventory_rejected": "Inwentarz czytnika odrzucony",
        "credential_enrollment_event_ignored": "Zdarzenie rejestracji zignorowane",
        "credential_enrollment_changed": "Rejestracja zmieniona",
        "credential_enrollment_update": "Rejestracja zaktualizowana",
        "credential_session_started": "Autoryzacja rozpoczęta",
        "credential_session_consumed": "Autoryzacja wykorzystana",
        "credential_session_denied": "Autoryzacja odrzucona",
        "credential_session_expired": "Autoryzacja wygasła",
        "credential_session_invalidated": "Autoryzacja anulowana",
        "credential_session_absent": "Brak aktywnej autoryzacji",
        "credential_issuance_prepared": "Wydanie poświadczenia przygotowane",
        "credential_issuance_cancelled": "Wydanie poświadczenia anulowane",
        "credential_issued": "Poświadczenie wydane",
        "fingerprint_backend_mapping_removed": "Mapowanie odcisku palca usunięte",
        "fingerprint_delete_requested": "Zażądano usunięcia odcisku palca",
        "credential_scan_test_started": "Rozpoczęto test skanowania",
        "credential_scan_test_ended": "Zakończono test skanowania",
        "tag_run": "Użyto tagu"
      },
      "results": {
        "success": "Sukces",
        "failure": "Niepowodzenie",
        "denied": "Odrzucono",
        "accepted": "Zaakceptowano",
        "failed": "Niepowodzenie",
        "info": "Info",
        "pending": "Oczekuje",
        "cancelled": "Anulowano"
      }
    },
    "add": {
      "failed": "Nie udało się utworzyć poświadczenia.",
      "help": "Najpierw utwórz poświadczenie logiczne. Pozostaje nieaktywne, dopóki nie zarejestrujesz lub nie powiążesz aliasu czytnika."
    },
    "discovery": {
      "notAdded": "Nie dodano",
      "added": "Dodano",
      "add": "Dodaj jako wyłączony",
      "deviceId": "ID urządzenia Home Assistant",
      "title": "Znajdź czytniki",
      "scanning": "Wyszukiwanie czytników…",
      "scan": "Znajdź prawdopodobne czytniki",
      "showAll": "Pokaż wszystkie urządzenia HA",
      "unknownIntegration": "Nieznana integracja",
      "manual": "Zaawansowane: dodaj według ID urządzenia Home Assistant",
      "help": "Znajdź urządzenia Home Assistant, które emitują zdarzenia tag_scanned, oraz zarządzane czytniki ESPHome. Nowe czytniki zaczynają jako wyłączone i w trybie Tylko identyfikacja. Czytnik Home Assistant można też bezpiecznie poznać, gdy nadejdzie jego pierwszy skan.",
      "working": "Trwa praca…",
      "actions": {
        "enable": "Włącz czytnik",
        "restore": "Przywróć czytnik",
        "open": "Otwórz czytnik",
        "diagnose": "Diagnozuj czytnik",
        "add_to_reader_bindings": "Dodaj do Powiązań czytników",
        "forget_and_add": "Zapomnij pominięcie i dodaj",
        "retire_and_add": "Wycofaj nieaktualne powiązanie i dodaj"
      },
      "states": {
        "not_registered": "Nie zarejestrowano",
        "active_current": "Bieżące powiązanie",
        "offline": "Czytnik jest offline",
        "stale_incarnation": "Nieaktualna inkarnacja czytnika",
        "suppressed": "Ponowne wykrywanie jest pomijane",
        "disabled_current": "Bieżące powiązanie jest wyłączone",
        "excluded_current": "Bieżące powiązanie jest wykluczone"
      },
      "actionFailed": "Nie udało się wykonać akcji cyklu życia czytnika.",
      "noEsphomeReaders": "Nie znaleziono dostępnych ani niepowiązanych czytników poświadczeń ESPHome."
    },
    "defaults": {
      "title": "Ustawienia domyślne poświadczeń",
      "help": "Wybierz, co normalnie robi każde poświadczenie na każdym zgodnym czytniku. Konkretne nadpisanie poświadczenia i czytnika nadal ma pierwszeństwo."
    },
    "scope": {
      "manualCompatibility": "Zaawansowane: starsze lub zewnętrzne ID elementów sterujących",
      "selectedHelp": "Autoryzację mogą zużyć tylko zaznaczone elementy sterujące RUBISE lub Home Assistant.",
      "anyHelp": "Może ją zużyć dowolny obsługiwany interaktywny element sterowania alarmem RUBISE lub Home Assistant. Automatyzacje w tle i operacje administracyjne pozostają wykluczone.",
      "linkedHelp": "Autoryzację mogą zużyć tylko elementy sterujące fizycznie lub logicznie powiązane z tym czytnikiem. Dedykowany zarządzany czytnik łączy się z wbudowanymi interaktywnymi elementami sterowania alarmem RUBISE; zarządzany panel alarmowy łączy się sam ze sobą. W przypadku innych niepowiązanych czytników użyj opcji Wybrane elementy sterujące."
    },
    "policy": {
      "inheritHelp": "Użyj następnych skonfigurowanych zasad w łańcuchu pierwszeństwa.",
      "identifyHelp": "Zapisz, kto użył poświadczenia, ale nie autoryzuj ani nie obsługuj alarmu.",
      "authenticateHelp": "Utwórz krótką, jednorazową autoryzację dla następnej kwalifikującej się interaktywnej akcji alarmu.",
      "directHelp": "Natychmiast zażądaj skonfigurowanej akcji alarmu po przejściu wszystkich kontroli dostępu i czytnika."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "To oprogramowanie sprzętowe używa chronionego przepływu ponownego wgrywania. Otwórz powiązaną definicję Kreatora ESPHome, wykonaj wskazany etap wgrywania, a następnie wróć tutaj po ponownym połączeniu czytnika.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Akcje oczekują",
        "component_failed": "Błąd komponentu",
        "firmware_manifest_unavailable": "Brak manifestu",
        "firmware_mismatch": "Niezgodne oprogramowanie",
        "native_stage2_required": "Wymagany etap 2",
        "native_stage2_ready": "Chroniony natywnie",
        "protected_verified": "Chroniony",
        "unprotected": "Niechroniony",
        "provisioning_required": "Wymagana konfiguracja",
        "recovery_required": "Wymagane odzyskiwanie",
        "inventory_mismatch": "Niezgodny inwentarz",
        "replacement_suspected": "Podejrzenie wymiany",
        "provisioning": "Konfigurowanie",
        "verification_unavailable": "Weryfikacja niedostępna",
        "disabling": "Wyłączanie",
        "revision_stale": "Ponów Odzyskaj",
        "preview_required": "Otwórz Odzyskaj ponownie",
        "service_rejected": "Akcja odrzucona"
      },
      "working": "Trwa praca…",
      "actions": {
        "verify": "Zweryfikuj teraz",
        "provision": "Skonfiguruj czytnik",
        "replace": "Wymień moduł",
        "disable": "Wyłącz ochronę",
        "recover": "Odzyskaj",
        "refreshStatus": "Odśwież stan oprogramowania sprzętowego",
        "setup_new": "Skonfiguruj ten moduł",
        "verifyCredentials": "Zweryfikuj dane uwierzytelniające",
        "restore_credentials": "Przywróć dane uwierzytelniające",
        "enterCredentials": "Wpisz dane autoryzacyjne modułu",
        "useFactoryProfile": "Użyj standardowego profilu fabrycznego Grow",
        "recoverExisting": "Odzyskaj istniejący moduł",
        "reconnectExisting": "Połącz ponownie istniejący moduł",
        "delete_slot": "Usuń slot",
        "manageSlots": "Zarządzaj zapisanymi slotami",
        "reviewSlots": "Przejrzyj zapisane odciski palców",
        "setup_with_templates": "Skonfiguruj i przejrzyj wzorce",
        "reconnect_existing": "Połącz ponownie zarejestrowany moduł"
      },
      "dialogTitles": {
        "provision": "Zabezpiecz moduł odcisków palców",
        "verify": "Zweryfikuj moduł odcisków palców",
        "replace": "Wymień moduł odcisków palców",
        "recover": "Skonfiguruj lub napraw czytnik odcisków palców",
        "disable": "Wyłącz ochronę odcisków palców",
        "setup_new": "Zabezpiecz i skonfiguruj moduł",
        "restore_credentials": "Przywróć zweryfikowane dane uwierzytelniające modułu",
        "restore_credentials_input": "Wpisz dane autoryzacyjne modułu",
        "slots": "Zapisane sloty odcisków palców",
        "delete_slot": "Usuń zapisany slot odcisku palca",
        "setup_with_templates": "Skonfiguruj i przejrzyj zapisane odciski palców",
        "reconnect_existing": "Połącz ponownie zarejestrowany moduł odcisków palców"
      },
      "title": "Ochrona modułu odcisków palców",
      "failure": "Kontrola ochrony nie powiodła się: {{reason}}",
      "states": {
        "offline": "Czytnik odcisków palców jest offline.",
        "action_registration_pending": "Czytnik jest online, ale wymagane akcje Home Assistant są jeszcze rejestrowane. Poczekaj chwilę, a następnie odśwież stan oprogramowania sprzętowego.",
        "component_failed": "Moduł odcisków palców nie odpowiedział przez UART. Połącz TX ESP32 z RX modułu oraz RX ESP32 z TX modułu, ze wspólną masą i prędkością 57 600 baudów. Sygnały UART używają logiki 3,3 V, ale niekoniecznie jest to napięcie zasilania modułu: podłącz V+ modułu do napięcia wymaganego przez jego kartę katalogową (zwykle 5 V dla optycznych modułów Grow na 300 miejsc). Nie łącz TX z TX.",
        "firmware_manifest_unavailable": "Czytnik nie opublikował zgodnego manifestu oprogramowania sprzętowego.",
        "firmware_mismatch": "Aktualne oprogramowanie sprzętowe nie pasuje do skonfigurowanej metody zabezpieczenia odcisków palców.",
        "native_stage2_required": "Zainstalowano etap 1 ochrony natywnej. Przed rejestracją lub uwierzytelnianiem wgraj etap 2.",
        "native_stage2_ready": "Etap 2 natywnej ochrony dwuetapowej jest aktywny.",
        "protected_verified": "Ten czytnik jest powiązany ze zweryfikowanym fizycznym modułem odcisków palców.",
        "provisioning": "Trwa konfiguracja zabezpieczeń modułu. Autoryzacja odciskiem palca pozostaje zablokowana.",
        "unprotected": "Powiązanie modułu jest wyłączone. Może zostać zaakceptowany inny moduł z pasującymi zajętymi miejscami.",
        "replacement_suspected": "Podłączony moduł nie potwierdził oczekiwanej tożsamości. Autoryzacja odciskiem palca jest w kwarantannie.",
        "recovery_required": "Lokalny sekret ochrony jest niedostępny albo przerwana operacja wymaga odzyskiwania przez administratora. Modułów Grow nie można zresetować programowo bez prawidłowego bieżącego hasła; użyj udokumentowanego odzyskiwania u producenta lub wymień moduł, jeśli żaden zapisany kandydat się nie uwierzytelni.",
        "inventory_mismatch": "Inwentarz miejsc modułu zmienił się nieoczekiwanie. Przed przywróceniem dostępu odciskiem palca przejrzyj moduł.",
        "provisioning_required": "Ochrona jest włączona, ale fizyczny moduł trzeba zabezpieczyć, zanim odciski palców będą mogły autoryzować akcje.",
        "verification_unavailable": "Nie udało się ukończyć ostatniej weryfikacji modułu. Przed użyciem odcisków palców użyj Odzyskaj.",
        "disabling": "Moduł jest resetowany do fabrycznych wartości zabezpieczeń. Autoryzacja odciskiem palca pozostaje zablokowana do trwałego zapisania zmiany.",
        "esphome_entry_unavailable": "Wpis integracji ESPHome czytnika nie jest załadowany. Załaduj go ponownie i sprawdź, czy węzeł się ponownie połączy.",
        "firmware_update_required": "Zainstalowane oprogramowanie sprzętowe nie potrafi odpowiedzieć na żądanie stanu odcisków palców na żądanie. Wgraj je ponownie z aktualną definicją RUBISE.",
        "firmware_response_timeout": "RUBISE zażądał świeżego manifestu oprogramowania sprzętowego, ale czytnik nie odpowiedział na czas. Sprawdź uprawnienie do akcji HA, łączność i wygenerowaną akcję stanu.",
        "ha_actions_disabled": "Home Assistant blokuje akcje wysyłane przez to urządzenie ESPHome. Otwórz Ustawienia > Urządzenia i usługi > ESPHome, otwórz konfigurację tego urządzenia i włącz „Zezwalaj urządzeniu na wykonywanie akcji Home Assistant”.",
        "ha_actions_unknown": "RUBISE nie mógł zweryfikować uprawnienia do akcji Home Assistant dla tego urządzenia ESPHome. Upewnij się, że jego wpis integracji ESPHome nadal jest właścicielem zarządzanego urządzenia, jest załadowany i zezwala na akcje Home Assistant.",
        "unknown": "Gotowość odcisków palców nie została potwierdzona. Odśwież lub zdiagnozuj czytnik w Menedżerze ESPHome.",
        "preview_required": "To potwierdzenie wygasło lub już nie pasuje do czytnika. Rozpocznij akcję ponownie z bieżącej karty czytnika.",
        "service_rejected": "Home Assistant odrzucił ładunek akcji odcisku palca. Załaduj ponownie RUBISE i ponów Odzyskaj. Jeśli problem się utrzymuje, wgraj ponownie YAML czytnika.",
        "revision_stale": "Konfiguracja czytnika zmieniła się po otwarciu tego potwierdzenia. Sprawdź bieżący stan i rozpocznij akcję ponownie.",
        "verification_required": "Oprogramowanie sprzętowe jest połączone, ale zapisane w magazynie dane modułu nie zostały uwierzytelnione w tej sesji rozruchowej. Użyj Odzyskaj."
      },
      "freshEnrollmentRequired": "Każdy odcisk palca trzeba zarejestrować ponownie na module zastępczym. Dotychczasowe numery miejsc nie są zaufane.",
      "previews": {
        "replace": "RUBISE utworzy nową generację powiązania modułu. Wszystkie poprzednie poświadczenia odcisków palców zostaną zawieszone i będą wymagać ponownej rejestracji.",
        "verify": "RUBISE uwierzytelni bieżący moduł i porówna jego pojemność, poziom zabezpieczeń oraz pełny inwentarz slotów z chronionym rekordem.",
        "recover": "RUBISE najpierw wypróbuje bieżący sekret, zapisane częściowe pary etapów oraz niewyizolowane lokalne wpisy odzyskiwania pozostawione przez przerwane operacje. Te kontrole są tylko do odczytu; pamięć NVM modułu zostanie zmieniona dopiero po uwierzytelnieniu jednej z nich. Odciski palców pozostają zablokowane do pomyślnej weryfikacji końcowej.",
        "provision": "RUBISE zachowa istniejące wzorce fizycznie obecne w module, ustawi prywatne hasło i adres modułu, zweryfikuje inwentarz slotów i powiąże dane uwierzytelniające z tym modułem.",
        "disable": "RUBISE uwierzytelni bieżący moduł, zresetuje jego hasło i adres do wartości fabrycznych, a następnie dopuści starsze dopasowanie wyłącznie według slotów. To zmniejsza ochronę przed wymianą.",
        "restore_credentials_input": "Wpisz znane bieżące hasło i adres. RUBISE wykona uwierzytelnienie i weryfikację inwentarza tylko do odczytu, zanim zaproponuje cokolwiek zapisać.",
        "setup_new": "Ten pusty moduł uwierzytelnił się znanym profilem fabrycznym. Potwierdź, zanim RUBISE utworzy nową generację powiązania i zainstaluje losowe dane ochronne.",
        "restore_credentials": "Przesłana krotka autoryzacji uwierzytelniła się w bieżącej sesji rozruchowej. Potwierdź zredagowany wynik, zanim przywrócisz zaszyfrowany wpis magazynu lub zabezpieczysz pusty moduł.",
        "delete_slot": "Przejrzyj ten niepowiązany fizyczny wzorzec przed jego usunięciem. Powiązane poświadczenia trzeba usunąć w Menedżerze poświadczeń.",
        "slots": "RUBISE uwierzytelni chroniony moduł i odczyta jego pełny inwentarz slotów. To nie zmienia modułu.",
        "setup_with_templates": "Ten po raz pierwszy zauważony moduł uwierzytelnił się znanym profilem fabrycznym i zawiera zapisane odciski palców. RUBISE zabezpieczy go bez usuwania wzorców, a następnie otworzy przegląd zapisanych odcisków palców.",
        "reconnect_existing": "Inwentarz modułu uwierzytelnionego fabrycznie dokładnie odpowiada temu zarejestrowanemu czytnikowi. RUBISE przywróci istniejącą chronioną krotkę i zachowa jej powiązanie, generację oraz przypisania poświadczeń."
      },
      "refreshingStatus": "Odświeżanie stanu oprogramowania sprzętowego…",
      "statusReady": "Oprogramowanie sprzętowe czytnika odcisków palców i moduł Grow są gotowe do rejestracji.",
      "credentials": {
        "address": "Bieżący adres modułu",
        "password": "Bieżące hasło modułu",
        "addressHelp": "Dokładnie osiem cyfr szesnastkowych. Standardowy adres fabryczny: FFFFFFFF.",
        "passwordHelp": "Dokładnie osiem cyfr szesnastkowych. Jest weryfikowane jednorazowo i nigdy nie wraca do przeglądarki."
      },
      "appearsFactoryDefault": "Wygląda na ustawienia fabryczne",
      "inventoryCount": "Liczba zweryfikowanych wzorców: {{count}}",
      "inventoryCount_one": "Liczba zweryfikowanych wzorców: {{count}}",
      "inventoryCount_few": "Liczba zweryfikowanych wzorców: {{count}}",
      "inventoryCount_many": "Liczba zweryfikowanych wzorców: {{count}}",
      "detection": {
        "unsupported": "To oprogramowanie sprzętowe nie może wykonać chronionej konfiguracji modułu.",
        "factory_empty": "Wygląda na fabryczny i pusty. Gotowy do chronionej konfiguracji.",
        "unreachable": "Moduł nie odpowiedział na ograniczone, tylko do odczytu sondy wykrywania.",
        "known_protected": "Istniejąca zapisana w magazynie krotka autoryzacji uwierzytelnia ten moduł.",
        "ambiguous": "Moduł odpowiedział niespójnie. Sprawdź diagnostykę przed zmianą zabezpieczeń.",
        "credentials_required": "Moduł się komunikuje, ale żadna ze znanych RUBISE krotek autoryzacji go nie uwierzytelnia.",
        "factory_with_templates": "Fabryczne dane uwierzytelniające działają, ale istnieją wzorce. Konfiguracja jest zablokowana do czasu przeglądu wymiany lub przejęcia.",
        "known_recoverable": "Zapisana krotka autoryzacji dla tego samego powiązania modułu go uwierzytelnia. Odzyskiwanie zachowuje jego wzorce, miejsca, generację i powiązania poświadczeń."
      },
      "credentialResults": {
        "restore_known_binding": "Dane uwierzytelniające pasują do zaufanego powiązania modułu tego czytnika.",
        "setup_empty": "Dane uwierzytelniające uwierzytelniają pusty moduł. RUBISE zastąpi je nowymi, chronionymi danymi.",
        "inventory_review_required": "Dane uwierzytelniające działają, ale inwentarz nie może odziedziczyć tego powiązania. Użyj przeglądu wymiany lub przejęcia."
      },
      "credentialsAcknowledgement": "Zapisz te dane uwierzytelniające dopiero po pomyślnym uwierzytelnieniu na żywo i weryfikacji inwentarza.",
      "credentialsRestored": "Dane autoryzacyjne modułu zostały zweryfikowane i przywrócone. Przed rejestracją odśwież gotowość.",
      "setupAcknowledgement": "Rozumiem, że moduł zostanie zablokowany dla tej instalacji RUBISE do czasu wyłączenia ochrony online.",
      "freshEnrollmentAcknowledgement": "Rozumiem, że poprzednie powiązania odcisków palców zostaną zawieszone, a każdy odcisk palca trzeba zarejestrować ponownie.",
      "setupWarnings": "Sprzęt Grow nie może udowodnić, że jest fabrycznie nowy. RUBISE trwale zmieni hasło i adres tego modułu, a nowe dane uwierzytelniające będą istnieć tylko w zaszyfrowanym lokalnym magazynie. Konfiguracje standardowe lub fabryczne nie mogą z niego korzystać, dopóki ochrona jest włączona. Wyłącz ochronę, gdy moduł jest online, zanim przeniesiesz go do innego kontrolera. Utrata zarówno magazynu, jak i danych uwierzytelniających modułu może wymagać odzyskiwania u producenta lub wymiany modułu. Konfiguracja nie rejestruje ani nie usuwa wzorców odcisków palców.",
      "slots": {
        "delete": "Usuń",
        "slot": "Slot {{slot}}",
        "empty": "{{count}} pustego slotu",
        "empty_one": "{{count}} pusty slot",
        "empty_few": "{{count}} puste sloty",
        "empty_many": "{{count}} pustych slotów",
        "identifyAssign": "Zidentyfikuj i przypisz",
        "bindingSummary": "Powiązane: {{bound}} · niepowiązane: {{unbound}}",
        "unbound": "Niepowiązany fizyczny wzorzec",
        "summary": "Zajęte sloty: {{occupied}} z {{capacity}}",
        "none": "Moduł nie ma zapisanych wzorców odcisków palców.",
        "bound": "Powiązany z: {{name}}. Usuń go w Menedżerze poświadczeń.",
        "deleted": "Zapisany slot odcisku palca został usunięty, a zweryfikowany inwentarz zaktualizowany.",
        "deleteWarning": "Usunąć wzorzec odcisku palca zapisany w fizycznym slocie {{slot}}? Tego nie można cofnąć."
      },
      "uiStates": {
        "ready": "Gotowy",
        "checking": "Sprawdzanie modułu",
        "reviewTemplates": "Przejrzyj zapisane odciski palców",
        "reconnecting": "Automatyczne łączenie ponowne",
        "replacementRequired": "Wymagany przegląd wymiany",
        "reconnectRequired": "Wymagane potwierdzenie ponownego połączenia"
      },
      "reconciliation": {
        "ready": "Moduł zweryfikowany automatycznie.",
        "recovered": "Przerwana ochrona modułu została odzyskana automatycznie.",
        "factory_empty": "Ten moduł wygląda na fabryczny i jest gotowy do konfiguracji.",
        "unreachable": "Moduł nie odpowiedział na ograniczone kontrole autoryzacji.",
        "ambiguous": "Moduł odpowiedział, ale nie dało się bezpiecznie sklasyfikować jego stanu.",
        "disable_completed": "Przerwana operacja wyłączenia ochrony została dokończona automatycznie.",
        "inventory_mismatch": "Zapisany inwentarz odcisków palców nie pasuje do tego zarejestrowanego modułu.",
        "credentials_required": "Moduł się komunikuje, ale żadna znana krotka autoryzacji go nie uwierzytelnia.",
        "factory_with_templates": "Ten moduł wygląda na fabryczny i zawiera zapisane odciski palców wymagające przeglądu.",
        "factory_reconnect_required": "Zarejestrowany moduł używa autoryzacji fabrycznej i wymaga potwierdzenia ponownego połączenia.",
        "known_protected": "Zarejestrowana krotka autoryzacji RUBISE uwierzytelniła się.",
        "unsupported": "Zainstalowane oprogramowanie sprzętowe nie obsługuje tego przepływu uzgadniania.",
        "known_recoverable": "Zapisane dane odzyskiwania uwierzytelniły się. Przed użyciem tego czytnika potwierdź odzyskiwanie."
      }
    },
    "companion": {
      "unassigned": "Nieprzypisane",
      "assignedUser": "Przypisany użytkownik RUBISE",
      "chooseUser": "Wybierz użytkownika",
      "status": {
        "ready": "Gotowe",
        "notReady": "Niegotowe"
      },
      "actions": {
        "disarm": "Rozbrój",
        "arm_home": "Uzbrój (w domu)",
        "arm_away": "Uzbrój (poza domem)",
        "arm_night": "Uzbrój (noc)",
        "arm_vacation": "Uzbrój (urlop)",
        "arm_custom_bypass": "Uzbrój (niestandardowe pominięcie)"
      },
      "profiles": {
        "personal": "Osobiste",
        "notification_only": "Tylko powiadomienia",
        "shared_alarm_interface": "Panel alarmowy"
      },
      "capabilities": {
        "supported": "Obsługiwane",
        "unsupported": "Nieobsługiwane",
        "unknown": "Możliwości nieznane"
      },
      "check": "Sprawdź gotowość",
      "reason": "Gotowość: {{reason}}",
      "unassign": "Cofnij przypisanie urządzenia",
      "configure": "Skonfiguruj zabezpieczenia",
      "usageProfile": "Profil użycia urządzenia",
      "actionOverrides": "Nadpisania dla poszczególnych akcji",
      "dialogTitle": "Bezpieczne akcje — {{name}}",
      "policies": {
        "inherit": "Dziedzicz zasady globalne",
        "secure_device": "Bezpieczne zatwierdzanie przez urządzenie",
        "secure_device_with_pin_fallback": "Bezpieczne urządzenie z zapasowym kodem PIN",
        "rubise_pin": "Kod PIN RUBISE"
      },
      "secureApproval": "Bezpieczne zatwierdzanie przez urządzenie",
      "title": "Osobiste urządzenia Companion",
      "pinFallback": "Zezwól na zapasowy kod PIN RUBISE",
      "ready": "Bezpieczne zatwierdzanie przez urządzenie jest gotowe.",
      "userSummary": "Liczba przypisanych urządzeń Companion: {{count}}",
      "userSummary_one": "Liczba przypisanych urządzeń Companion: {{count}}",
      "userSummary_few": "Liczba przypisanych urządzeń Companion: {{count}}",
      "userSummary_many": "Liczba przypisanych urządzeń Companion: {{count}}",
      "saved": "Zabezpieczenia urządzenia Companion zapisane.",
      "notReady": "Bezpieczne zatwierdzanie przez urządzenie nie jest gotowe: {{reason}}.",
      "profileHelp": {
        "notification_only": "Odbiera tylko powiadomienia i nie może zatwierdzać chronionych akcji.",
        "personal": "Urządzenie kontrolowane przez jednego przypisanego użytkownika. Kwalifikuje się do bezpiecznego zatwierdzania przez urządzenie.",
        "shared_alarm_interface": "Wspólny element sterowania alarmem. Może odbierać powiadomienia, ale nie może podszywać się pod jednego użytkownika w celu bezpiecznego zatwierdzenia."
      },
      "empty": "Nie zarejestrowano żadnych miejsc docelowych powiadomień Companion App. Najpierw wykryj jedno w Urządzeniach.",
      "sosUnchanged": "Potwierdzanie i zamykanie SOS zachowują dotychczasowe zasady kodu PIN RUBISE i zaufanych urządzeń; to ustawienie nie rozszerza uprawnień SOS.",
      "securityWarning": "Przypisuj tylko osobiste urządzenie kontrolowane przez tego użytkownika. Wspólne tablety alarmowe i urządzenia tylko do powiadomień nie mogą zatwierdzać chronionych akcji.",
      "pinFallbackHelp": "Wygeneruj istniejącą akcję z kodem PIN, gdy nie można bezpiecznie zaoferować bezpiecznego zatwierdzenia. Niezgodność zabezpieczeń lub powtórzenie nigdy nie wraca do kodu PIN po stuknięciu przycisku.",
      "secureApprovalHelp": "Pozwól temu osobistemu urządzeniu zatwierdzić kwalifikującą się akcję w powiadomieniu po uwierzytelnieniu na urządzeniu. Zgoda jest jednorazowa, krótkotrwała i powiązana z tym urządzeniem, użytkownikiem, akcją i incydentem.",
      "description": "Przypisz zaufane miejsca docelowe powiadomień Companion App użytkownikom RUBISE i wybierz, jak zatwierdzane są chronione akcje alarmu. Menedżer poświadczeń jest źródłem prawdy dla tej relacji bezpieczeństwa.",
      "defaultPolicy": "Domyślne zasady chronionych akcji"
    },
    "errors": {
      "haReaderAddFailed": "Nie udało się dodać czytnika Home Assistant.",
      "defaultsSaveFailed": "Nie udało się zapisać ustawień domyślnych poświadczeń.",
      "activityLoadFailed": "Nie udało się załadować aktywności poświadczeń.",
      "readerPolicySaveFailed": "Nie udało się zapisać zasad czytnika poświadczeń.",
      "readerRestoreFailed": "Nie udało się przywrócić czytnika poświadczeń.",
      "enrollmentFailed": "Nie udało się ukończyć rejestracji poświadczeń.",
      "bindingSaveFailed": "Nie udało się zapisać powiązania czytnika poświadczeń.",
      "haDiscoveryFailed": "Nie udało się ukończyć wykrywania czytników Home Assistant.",
      "esphomeDiscoveryFailed": "Nie udało się ukończyć wykrywania czytników ESPHome.",
      "policyTestFailed": "Nie udało się ukończyć testu zasad poświadczeń.",
      "bindingRemoveFailed": "Nie udało się usunąć powiązania czytnika poświadczeń.",
      "activityCleanupFailed": "Nie udało się ukończyć czyszczenia aktywności poświadczeń.",
      "fingerprintPreviewFailed": "Nie udało się załadować podglądu ochrony odcisku palca.",
      "enrollmentStatusFailed": "Nie udało się odświeżyć stanu rejestracji poświadczeń.",
      "fingerprintOperationFailed": "Nie udało się ukończyć operacji ochrony odcisku palca.",
      "readerLifecycleFailed": "Nie udało się ukończyć zmiany cyklu życia czytnika poświadczeń.",
      "alarm_not_disarmed": "Rozbrój alarm, zanim rozpoczniesz test.",
      "test_busy": "Trwa inny test lub rejestracja. Spróbuj ponownie po zakończeniu."
    },
    "capability": {
      "untrusted": "Niezaufane",
      "identity_only": "Tylko identyfikacja",
      "authentication": "Uwierzytelnienie",
      "direct_action": "Akcja bezpośrednia"
    },
    "actionTags": {
      "title": "Tagi uruchamiające działania",
      "count_one": "{{count}} tag",
      "count_few": "{{count}} tagi",
      "count_many": "{{count}} tagów",
      "count": "{{count}} tagu",
      "edit": "Edytuj w Przepisach",
      "purpose": "Do czego służy?",
      "person": "Pokazuje, kim ktoś jest",
      "personHelp": "Tag, karta lub palec, które uzbrajają i rozbrajają w imieniu tej osoby.",
      "actions": "Uruchamia działania",
      "actionsHelp": "Naklejka lub kod, które gaszą światła, uzbrajają na noc i nie tylko. Ustawisz to w Przepisach.",
      "homeAssistantTitle": "Tagi Home Assistant",
      "homeAssistantHelp": "RUBISE nie ma dla nich ustawień. Home Assistant może już używać ich w automatyzacji.",
      "giveActions": "Przypisz działania",
      "makePersonal": "Zmień w osobisty",
      "open": "Pokaż ten tag",
      "loadFailed": "Nie udało się wczytać tagów Home Assistant.",
      "labelFailed": "Nie udało się otworzyć etykiety."
    }
  },
  "mqttReliability": {
    "queueDepth": "Wiadomości w kolejce",
    "overflow": "Odrzucone wiadomości",
    "expired": "Wygasłe polecenia",
    "duplicates": "Zduplikowane polecenia",
    "retainedState": "Zapisany stan brokera",
    "retainedPolicy": "Zapisane odczyty brokera",
    "ignore": "Ignoruj zapisane odczyty",
    "cleanup": "Oczekujące czyszczenie tematów",
    "state_only": "Wyświetlaj tylko zapisany stan",
    "trigger": "Pozwól zapisanym odczytom wyzwalać akcje"
  },
  "cameras": {
    "previewOff": "Automatyczny podgląd wyłączony",
    "genericMediaOnly": "Kamera ogólna publikuje obraz wideo, a nie zdarzenia wykrywania. Stan kamery „idle” nie oznacza ruchu ani osoby. Dodaj źródło wykrywania producenta lub ONVIF albo wybierz poniżej istniejącą encję HA.",
    "availableDetectionSources": "Źródła wykrywania Home Assistant",
    "chooseDetectionSource": "Wybierz źródło wykrywania",
    "sameDevice": "To samo urządzenie",
    "sameDeviceSources": "niezmapowane źródła na tym urządzeniu HA",
    "noPublishedSources": "Home Assistant nie opublikował żadnych encji wykrywania. Sam obraz z kamery nie umożliwia wykrywania osób.",
    "catalogSafety": "Nowe źródła zaczynają jako tylko diagnostyczne. Przed włączeniem do użycia w alarmie wybierz dokładne źródło wykrywania osoby i strefę alarmu.",
    "refreshPartial": "Zmiana mogła zostać zapisana, ale nie udało się odświeżyć stanu kamer. Odśwież stronę, zanim spróbujesz ponownie.",
    "snapshotSourceFailed": "Home Assistant nie mógł pobrać obrazu. Sprawdź adres URL obrazu statycznego lub źródło strumienia kamery w Home Assistant.",
    "snapshotNotSupported": "Ta kamera nie ma działającego źródła zdjęć. Skonfiguruj dostawcę obrazów w Home Assistant lub użyj zdjęć ONVIF.",
    "attention": "Wymagają uwagi",
    "available": "Dostępne",
    "unavailable": "Niedostępne",
    "configure": "Konfiguruj",
    "save": "Zapisz",
    "close": "Zamknij",
    "onvif": {
      "password": "Hasło",
      "up": "Pochylenie w górę",
      "zoom_in": "Przybliż",
      "username": "Nazwa użytkownika",
      "left": "Obrót w lewo",
      "zoom_out": "Oddal",
      "right": "Obrót w prawo",
      "down": "Pochylenie w dół",
      "port": "Port ONVIF",
      "add": "Dodaj kamerę",
      "topics": "tematy zdarzeń",
      "ptzAvailable": "PTZ dostępny",
      "profiles": "profile multimediów",
      "test": "Testuj połączenie",
      "select": "Użyj tej kamery",
      "ptzUnavailable": "Brak obsługi PTZ",
      "probeReady": "Połączenie zweryfikowane",
      "relink": "Powiąż ponownie kamerę ONVIF",
      "discover": "Wykryj kamery lokalne",
      "title": "Dodaj bezpośrednio kamerę ONVIF",
      "host": "Lokalny adres IP kamery",
      "name": "Nazwa wyświetlana (opcjonalnie)",
      "ptzControls": "Obrót, pochylenie i zoom kamery",
      "safeDefaults": "Tematy zdarzeń zaczynają jako tylko diagnostyczne. Po rejestracji wybierz jawnie wejście alarmu.",
      "clockProblem": "Zegar kamery jest nieprawidłowy lub nie można go odczytać, więc RUBISE ignoruje jej wykrycia. Ustaw datę i godzinę w kamerze, a potem sprawdź wykrycie na żywo.",
      "haTransportGuidance": "W Home Assistant otwórz Ustawienia > Urządzenia i usługi > ONVIF > Konfiguruj. Dla Tapo C200 najpierw wypróbuj transport RTSP UDP; UDP multicast także dostarczał zdarzenia Person w jednym teście, a TCP/HTTP nie. Transport RTSP steruje obrazem, więc przed użyciem w alarmie sprawdź na żywo zdarzenie Person dla każdej kamery."
    },
    "enable": "Włącz",
    "disable": "Wyłącz",
    "exclude": "Wyklucz",
    "restore": "Przywróć",
    "forget": "Zapomnij",
    "reconcile": "Odśwież możliwości",
    "lifecycle": {
      "managed": "Zarządzana",
      "disabled": "Wyłączona",
      "excluded": "Wykluczona"
    },
    "zone": "Strefa",
    "destination": {
      "diagnostics": "Tylko diagnostyka",
      "ignore": "Ignoruj",
      "alert_only": "Tylko alert",
      "alarm_sensor": "Czujnik alarmu"
    },
    "type": {
      "motion": "Ruch",
      "occupancy": "Obecność",
      "sound": "Dźwięk",
      "tamper": "Sabotaż",
      "custom": "Własny",
      "pet": "Zwierzę",
      "person": "Osoba",
      "vehicle": "Pojazd",
      "package": "Paczka",
      "doorbell": "Dzwonek do drzwi",
      "intrusion": "Włamanie",
      "crying": "Płacz dziecka",
      "glass_break": "Tłuczenie szkła",
      "scene_change": "Zmiana sceny",
      "line_crossing": "Przekroczenie linii",
      "health_problem": "Problem z kamerą"
    },
    "title": "Kamery",
    "stopTest": "Zatrzymaj test",
    "alertOnly": "Tylko alert",
    "working": "Trwa praca...",
    "openCamera": "Otwórz kamerę",
    "name": "Nazwa kamery",
    "destinationLabel": "Użycie w RUBISE",
    "add": "Zarządzaj kamerą",
    "takeSnapshot": "Zrób zdjęcie",
    "alarmSensors": "Czujniki kamer",
    "lastDetection": "Ostatnie wykrycie",
    "detectionType": "Typ wykrywania",
    "managed": "Zarządzane kamery",
    "candidates": "Kamery Home Assistant",
    "test": "Testuj wykrywanie",
    "group": {
      "home_assistant": "Kamery Home Assistant",
      "onvif": "Bezpośrednie kamery ONVIF",
      "manual": "Kamery ogólne / ręczne",
      "unavailable": "Niedostępne / Wymagają naprawy"
    },
    "discover": "Wykryj kamery",
    "noMedia": "Brak encji kamery",
    "detectionSource": "Encja wykrywania",
    "snapshotLoading": "Ładowanie zdjęcia",
    "addManual": "Dodaj źródło kamery",
    "sourceEventType": "Typ zdarzenia źródłowego",
    "onvifTopic": "Temat zdarzenia ONVIF",
    "keepZone": "Zachowaj bieżącą strefę",
    "detections": "Kanały wykrywania",
    "mapTopic": "Dodaj jako diagnostyczne",
    "testObserved": "Zaobserwowane wykrycia",
    "addDetection": "Dodaj źródło wykrywania",
    "unknownTopics": "Niezmapowane tematy ONVIF",
    "snapshotAlt": "Zdjęcie z konfiguracji kamery",
    "saved": "Ustawienia kamery zapisane.",
    "identity": "Stała tożsamość źródła",
    "empty": "Nie zarządzasz jeszcze żadnymi kamerami.",
    "cameraEntity": "Encja kamery Home Assistant (opcjonalnie)",
    "errors": {
      "onvif_ptz_busy": "Trwa inny ruch PTZ.",
      "onvif_credentials_invalid": "Wpisz nazwę użytkownika i hasło kamery.",
      "onvif_endpoint_invalid": "Wpisz prawidłowy lokalny host i port ONVIF.",
      "onvif_connect_timeout": "Kamera ONVIF nie odpowiedziała na czas.",
      "onvif_ptz_failed": "Polecenie PTZ nie powiodło się. Wykrywanie nie jest dotknięte.",
      "onvif_endpoint_already_managed": "Ten punkt końcowy ONVIF jest już zarządzany przez RUBISE.",
      "sensor_binding_conflict": "Ta encja jest już powiązana z innym zarządzanym czujnikiem.",
      "camera_zone_required": "Wybierz strefę, zanim użyjesz tego wykrywania w alarmie.",
      "camera_test_already_active": "Test wykrywania kamery już trwa. Najpierw go zatrzymaj.",
      "onvif_discovery_failed": "Wykrywanie ONVIF nie powiodło się; wpisz adres kamery ręcznie.",
      "camera_detection_entity_missing": "Encja wykrywania nie jest obecnie dostępna w Home Assistant.",
      "onvif_probe_busy": "Uruchomiono zbyt wiele testów połączenia z kamerami. Spróbuj ponownie za chwilę.",
      "onvif_ptz_unsupported": "Ten profil kamery nie obsługuje bezpiecznego ciągłego ruchu PTZ.",
      "camera_detection_source_conflict": "To źródło wykrywania jest już przypisane do innego kanału kamery.",
      "camera_save_failed": "Nie udało się zapisać konfiguracji kamery. Nie zastosowano żadnych zmian.",
      "onvif_discovery_unavailable": "Lokalne wykrywanie ONVIF jest niedostępne; wpisz adres kamery ręcznie.",
      "onvif_connect_failed": "Nie udało się połączyć z kamerą ONVIF. Sprawdź jej adres i dane logowania.",
      "camera_event_type_required": "Wpisz dokładny typ zdarzenia źródłowego, zanim użyjesz tego zdarzenia do alertów lub alarmów.",
      "onvif_already_in_home_assistant": "Ta kamera ONVIF jest już skonfigurowana w Home Assistant. Użyj zamiast tego jej encji HA.",
      "onvif_dependency_unavailable": "Nie udało się zainstalować opcjonalnej biblioteki ONVIF. Wykrycia kamer Home Assistant nie są dotknięte.",
      "onvif_ptz_stop_failed": "Polecenie zatrzymania PTZ nie powiodło się. Sprawdź położenie kamery; limit czasu po stronie urządzenia powinien zatrzymać ruch."
    },
    "onvifItem": "Element zdarzenia ONVIF (dokładne wejście, np. ishuman)",
    "snapshotPrivacy": "Ten podgląd konfiguracji nie jest przechowywany przez RUBISE.",
    "error": "Nie udało się zakończyć operacji na kamerze.",
    "snapshotUnavailable": "Home Assistant nie udostępnia proxy zdjęć dla tej kamery.",
    "forgetConfirm": "Zapomnieć tę kamerę i wszystkie zapisane bezpośrednie dane logowania ONVIF?",
    "snapshotFailed": "Żądanie zdjęcia nie powiodło się; wykrywanie kamery nie jest dotknięte.",
    "noDetections": "Nie skonfigurowano źródeł wykrywania. Dodaj obsługiwaną encję Home Assistant.",
    "discoveryUnavailable": "Wykrywanie kamer jest niedostępne. Wykrycia zarządzanych kamer pozostają aktywne.",
    "intro": "Używaj wykryć z kamer jako czujników i alertów alarmu. Obraz na żywo obsługuje Home Assistant.",
    "manualMediaNote": "Źródła tylko wideo nie dostarczają wykryć. Powiąż czujnik binarny lub encję zdarzeń na potrzeby alarmu.",
    "monitor": "Monitor",
    "manage": "Zarządzaj",
    "previous": "Poprzedni",
    "next": "Następny",
    "seconds": "sekundy",
    "off": "Wyłączone",
    "detectedAt": "Wykryto",
    "capturedAt": "Zrobiono",
    "refreshPreview": "Odśwież obraz",
    "noPreview": "Brak jeszcze podglądu",
    "captureFailed": "Nie udało się zrobić obrazu",
    "eventStills": "Obrazy z wykryć",
    "captureInterval": "Automatyczny podgląd",
    "noEventStills": "Brak obrazów z wykryć",
    "captureQueued": "Zrobienie obrazu zakolejkowano.",
    "eventStillAlt": "Obraz z wykrycia kamery",
    "captureOnDetection": "Zrób obraz przy tym wykryciu",
    "actionsMore": "Więcej akcji",
    "overview": "Przegląd",
    "diagnostics": "Diagnostyka",
    "useForAlerts": "Alerty czujników",
    "useForAlarm": "Wyzwalacz alarmu",
    "observedLive": "Zaobserwowano aktywność na żywo",
    "inferredType": "Typ wywnioskowany z nazwy",
    "advertisedOnly": "Dostępne, jeszcze nie zaobserwowane",
    "addOrRepairSource": "Dodaj lub napraw źródło wykrywania",
    "advancedSource": "Szczegóły źródła i mapowanie ręczne",
    "neverObserved": "Nie zapisano jeszcze aktywności wykrywania",
    "motionWarning": "Ogólny ruch może być wyzwalany przez owady, zwierzęta lub czułość kamery. Przed użyciem go w alarmie sprawdź prawdziwe zdarzenia.",
    "access": "Dostęp mobilny",
    "mobileControls": "Mobilne sterowanie kamerą",
    "mobileAccess": "Kto może oglądać tę kamerę",
    "mobileAccessModes": {
      "admin_only": "Tylko administratorzy",
      "all": "Wszystkie profile mobilne",
      "restricted": "Tylko wybrani użytkownicy"
    },
    "mobileAccessAllow": "Dozwoleni użytkownicy",
    "mobileAccessMode": "Zasady podglądu",
    "mobileAccessDeny": "Wykluczeni użytkownicy",
    "addCatalogDetection": "Dodaj z katalogu",
    "addManualDetection": "Dodaj ręcznie"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Pamięć {used}; odzyskiwanie {recovery}; wolne {free}",
      "capacityForecast": "Przyrost dziennika {daily}/dzień; zapas wystarczy na dni: {days} (bez odzyskiwania miejsca)",
      "capacityWarning": "Pamięć może osiągnąć rezerwę dziennika w ciągu 7 dni.",
      "pendingMutations": "Oczekujące {count}; szacowany rozmiar {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Eksport mieści się w limitach importera.",
      "importWarning": "Eksport jest blisko limitów importera lub poza nimi albo zgodność jest nieznana.",
      "importNearLimit": "Eksport się mieści, ale jest blisko limitu rozmiaru importera.",
      "importIncompatible": "Eksport nie spełnia bieżących limitów ani schematu importera.",
      "importUnknown": "Zgodność eksportu jest nieznana, ponieważ limit HTTP jest niedostępny."
    }
  }
};
