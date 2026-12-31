export default {
  "meta": {
    "id": "hr",
    "label": "Croatian",
    "nativeLabel": "Hrvatski",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panel RUBISE Home Alarm nije se uspio učitati."
    },
    "tabs": {
      "overview": "Pregled",
      "users": "Korisnici",
      "modes": "Načini",
      "zones": "Zone",
      "sensors": "Senzori",
      "rfBridge": "RF Bridge",
      "devices": "Uređaji",
      "recipes": "Recepti",
      "esphomeManager": "ESPHome upravitelj",
      "notifications": "Obavijesti",
      "sensorAlerts": "Upozorenja senzora",
      "system": "Sustav",
      "mqttManager": "MQTT upravitelj",
      "help": {
        "overview": "Trenutno stanje alarma i sažetak postavljanja.",
        "users": "PIN-ovi, uloge i vjerodajnice.",
        "modes": "Ponašanje načina naoružavanja.",
        "zones": "Skupine senzora i područja.",
        "sensors": "Upravljani alarmni senzori.",
        "sensorAlerts": "Pravila upozorenja po senzoru.",
        "notifications": "Uređaji za obavijesti, skupine i pravila.",
        "recipes": "Radnje i rasporedi pokrenuti alarmom.",
        "devices": "Otkrijte entitete Home Assistanta.",
        "mqttManager": "MQTT most i otkrivanje.",
        "rfBridge": "Uparivanje i dijagnostika integriranih RF senzora.",
        "esphomeManager": "ESPHome uređaji i YAML graditelj.",
        "system": "Globalne postavke.",
        "alarmCard": "Prilagodite karticu alarma na nadzornoj ploči i pomoćnika za postavljanje.",
        "sos": "Tiha prisila, izvori panike i hitni događaji."
      },
      "alarmCard": "Kartica alarma",
      "sos": "SOS / Prisila"
    },
    "common": {
      "actions": "Radnje",
      "add": "Dodaj",
      "adding": "Dodavanje...",
      "advancedMode": "Napredni način",
      "alarm": "Alarm",
      "all": "Sve",
      "apply": "Primijeni",
      "available": "dostupno",
      "bindings": "povezivanja",
      "cancel": "Odustani",
      "close": "Zatvori",
      "change": "Promijeni",
      "clear": "Očisti",
      "confirm": "Potvrdi",
      "conflict": "Postavke su promijenjene drugdje. Osvježite i pregledajte prije spremanja.",
      "continue": "Nastavi",
      "copy": "Kopiraj",
      "copied": "kopirano",
      "delete": "Izbriši",
      "disable": "Onemogući",
      "diagnostics": "Dijagnostika",
      "disabled": "onemogućeno",
      "duplicate": "Dupliciraj",
      "edit": "Uredi",
      "enable": "Omogući",
      "enabled": "omogućeno",
      "error": "Pogreška",
      "export": "Izvezi",
      "import": "Uvezi",
      "inactive": "Neaktivno",
      "active": "Aktivno",
      "id": "ID",
      "language": "Jezik",
      "loading": "Učitavanje",
      "managed": "Upravljano",
      "no": "Ne",
      "never": "nikad",
      "none": "Nema",
      "refresh": "Osvježi",
      "reload": "Ponovno učitaj",
      "remove": "Ukloni",
      "replace": "Zamijeni",
      "retry": "Pokušaj ponovno",
      "reset": "Poništi",
      "resetStats": "Poništi statistiku",
      "save": "Spremi",
      "saved": "Spremljeno",
      "saving": "Spremanje...",
      "search": "Traži",
      "settings": "Postavke",
      "showAll": "Prikaži sve ({{count}})",
      "showAll_one": "Prikaži sve ({{count}})",
      "showAll_few": "Prikaži sve ({{count}})",
      "showLess": "Prikaži manje",
      "unavailable": "nedostupno",
      "unknown": "Nepoznato",
      "unsaved": "Nespremljeno",
      "validate": "Provjeri",
      "yes": "Da",
      "states": {
        "disarmed": "Razoružano",
        "armed_home": "Naoružano – kod kuće",
        "armed_away": "Naoružano – odsutan",
        "armed_night": "Naoružano – noć",
        "armed_vacation": "Naoružano – odmor",
        "armed_custom_bypass": "Naoružano – prilagođeno zaobilaženje",
        "arming_home": "Naoružavanje – kod kuće",
        "arming_away": "Naoružavanje – odsutan",
        "arming": "Naoružavanje",
        "pending": "Na čekanju",
        "triggered": "Okinut",
        "sos_triggered": "SOS / Prisila okinuta",
        "sos_cleared": "SOS / Prisila zatvorena"
      },
      "print": "Ispiši",
      "deleteConfirm": "Izbrisati {{name}}?",
      "help": "Pomoć",
      "enabledLabel": "Omogućeno",
      "disabledLabel": "Onemogućeno",
      "typeToConfirm": "Upišite frazu za potvrdu",
      "ok": "U redu",
      "hide": "Sakrij"
    },
    "errors": {
      "unexpected": "Dogodila se neočekivana pogreška",
      "loadConfig": "Učitavanje konfiguracije nije uspjelo",
      "panelSectionFailed": "Odjeljak panela nije se uspio učitati",
      "saveFailed": "Spremanje nije uspjelo",
      "adminPinRequired": "Za ovu promjenu potreban je PIN administratora",
      "reloadFailed": "Ponovno učitavanje nije uspjelo",
      "actionFailed": "Radnja nije uspjela",
      "sectionFailedToLoad": "Odjeljak panela nije se uspio učitati",
      "sectionFailedToRender": "Odjeljak panela nije se uspio prikazati",
      "configReloadFailed": "Ponovno učitavanje konfiguracije nije uspjelo",
      "retry": "Ponovi",
      "reloadPanel": "Ponovno učitaj panel",
      "resumeRecovered": "Panel je oporavljen nakon nastavka preglednika",
      "activeTabUnavailable": "Aktivni odjeljak više nije dostupan",
      "adminPinTitle": "Potvrdite PIN-om administratora",
      "admin_pin_required": "Za ovu promjenu potreban je PIN administratora",
      "transitionRecovered": {
        "title": "Prijelaz alarma oporavljen",
        "message": "Prethodna operacija naoružavanja nije dovršena i alarm je vraćen u stanje Razoružano."
      },
      "adminPinNotEntered": "Nije spremljeno. Za ovu promjenu potreban je administratorski PIN.",
      "adminPinWrong": "Nije spremljeno. Taj administratorski PIN nije točan.",
      "door_side_unknown": "RUBISE nije jasno čuo vrata. Otvorite ih ili zatvorite jednom pa ponovno odgovorite.",
      "integrated_rf_bridge_disabled": "RF Bridge je isključen. Uključite ga u postavkama RF Bridgea.",
      "notifications_disabled": "Obavijesti su isključene. Uključite ih u Obavijestima.",
      "notification_device_disabled": "Ovaj uređaj još ne prima upozorenja RUBISE. Prvo ga omogućite.",
      "no_enabled_notification_targets": "Nijedan uređaj još nije omogućen za obavijesti.",
      "pin_already_in_use": "Ovaj se PIN već koristi. Odaberite drugi.",
      "invalid_pin_format": "PIN ima od 4 do 10 znamenki."
    },
    "overview": {
      "currentState": "Trenutno stanje",
      "armDisarm": "Naoružaj / Razoružaj",
      "dashboards": "Nadzorna ploča",
      "enterPin": "Unesite PIN",
      "pinRequired": "PIN je obavezan",
      "submit": "Pošalji",
      "cancelAction": "Odustani",
      "noActiveZones": "Nema aktivnih zona",
      "sensorsOnline": "Senzori na mreži",
      "zonesCovered": "Pokrivene zone",
      "recentActivity": "Nedavna aktivnost",
      "cards": {
        "notificationTargets": "Ciljevi obavijesti",
        "sensorSummary": "Sažetak senzora",
        "systemSetup": "Postavljanje sustava",
        "automationSummary": "Sažetak automatizacije",
        "companionTargets": "Ciljevi obavijesti Companion",
        "cameras": "Upravljane kamere"
      },
      "metrics": {
        "enabled": "Omogućeno",
        "available": "Dostupno",
        "unavailable": "Nedostupno",
        "total": "Ukupno",
        "managed": "Upravljano",
        "known": "Poznato",
        "alerts": "Upozorenja",
        "armModes": "Načini naoružavanja",
        "visibleZones": "Vidljive zone",
        "admins": "Administratori",
        "otherUsers": "Ostali korisnici",
        "alarmActions": "Radnje alarma",
        "inputAdapters": "Ulazni adapteri",
        "schedules": "Rasporedi",
        "targets": "Ciljevi",
        "alertRules": "Pravila upozorenja",
        "users": "Korisnici",
        "reactions": "Reakcije",
        "actionSchedules": "Rasporedi radnji",
        "vacationSchedules": "Rasporedi odmora",
        "alarmSchedules": "Rasporedi alarma",
        "paired": "Upareno",
        "warnings": "Upozorenja",
        "bursts": "Nizovi",
        "runtime": "Izvođenje",
        "devices": "Uređaji",
        "panels": "Paneli"
      },
      "status": {
        "allTargetsReachable": "Svi omogućeni ciljevi su dostupni",
        "noEnabledTargets": "Nema omogućenih ciljeva obavijesti",
        "noActiveSensorAlerts": "Nema aktivnih upozorenja senzora",
        "historyPanelEnabled": "Panel Povijesti omogućen",
        "historyPanelDisabled": "Panel Povijesti onemogućen",
        "noAutomationRecipes": "Nema podešenih recepata automatizacije",
        "moreUnavailable": "još {{count}} nedostupnih",
        "moreUnavailable_one": "još {{count}} nedostupan",
        "moreUnavailable_few": "još {{count}} nedostupna",
        "armModesEnabled": "{{count}} omogućenih načina naoružavanja",
        "armModesEnabled_one": "{{count}} omogućen način naoružavanja",
        "armModesEnabled_few": "{{count}} omogućena načina naoružavanja",
        "usersGuests": "Korisnika: {{users}}, gostiju: {{guests}}",
        "reactionsSchedules": "Reakcije: {{reactions}}, rasporedi: {{schedules}}",
        "targetsCount": "{{count}} ciljeva",
        "targetsCount_one": "{{count}} cilj",
        "targetsCount_few": "{{count}} cilja",
        "knownSensorsCount": "{{count}} poznatih senzora",
        "knownSensorsCount_one": "{{count}} poznati senzor",
        "knownSensorsCount_few": "{{count}} poznata senzora",
        "sensorAlertsCount": "{{count}} upozorenja senzora",
        "sensorAlertsCount_one": "{{count}} upozorenje senzora",
        "sensorAlertsCount_few": "{{count}} upozorenja senzora",
        "actionTargetsCount": "{{count}} ciljeva radnji",
        "actionTargetsCount_one": "{{count}} cilj radnje",
        "actionTargetsCount_few": "{{count}} cilja radnji"
      },
      "hero": {
        "title": "Trenutno stanje alarma",
        "description": "Pregled je nadzorna ploča zdravlja i navigacije. Za kontrole naoružavanja/razoružavanja koristite Pametnu karticu alarma.",
        "ready": "Spremno",
        "protected": "Zaštićeno",
        "pending": "Naoružavanje ili čekanje",
        "triggered": "Alarm se oglasio",
        "triggeredBy": "Okinuo: {{sensor}}",
        "exitDelay": "Odgoda izlaza: {{seconds}} s",
        "entryDelay": "Odgoda ulaza: {{seconds}} s",
        "waiting": "Čeka se ažuriranje",
        "lastActivity": "Zadnja aktivnost: {{sensor}} · {{time}}",
        "noActivity": "Nema nedavne aktivnosti senzora"
      },
      "actions": {
        "openAlarmCard": "Otvori Karticu alarma",
        "openHistory": "Otvori Povijest",
        "enableHistory": "Omogući Povijest",
        "openNotifications": "Otvori Obavijesti",
        "openSensors": "Otvori Senzore",
        "openSensorAlerts": "Otvori Upozorenja senzora",
        "openSystem": "Otvori Sustav",
        "openUsers": "Otvori Korisnike",
        "openRecipes": "Otvori Recepte",
        "openRfBridge": "Otvori RF Bridge",
        "openEspHome": "Otvori ESPHome upravitelj"
      },
      "tones": {
        "ok": "U redu",
        "info": "Informacija",
        "warn": "Treba pažnju",
        "critical": "Kritično",
        "neutral": "Status"
      },
      "health": {
        "title": "Zdravlje sustava",
        "description": "Kompaktne kartice stanja glavnih podsustava RUBISE Home Alarm.",
        "notifications": {
          "title": "Ciljevi obavijesti",
          "ok": "Svi omogućeni ciljevi su dostupni",
          "unavailable": "Nedostupnih ciljeva: {{count}}",
          "unavailable_one": "Nedostupan cilj: {{count}}",
          "unavailable_few": "Nedostupna cilja: {{count}}",
          "disabled": "Obavijesti onemogućene"
        },
        "sensors": {
          "title": "Sažetak senzora",
          "ok": "Nema prijavljenih aktivnih senzora",
          "active": "Aktivnih senzora: {{count}}",
          "active_one": "Aktivan senzor: {{count}}",
          "active_few": "Aktivna senzora: {{count}}"
        },
        "system": {
          "title": "Postavljanje sustava",
          "ok": "Osnovno postavljanje izgleda spremno",
          "historyOff": "Panel Povijesti onemogućen"
        },
        "automation": {
          "title": "Sažetak automatizacije",
          "summary": "Reakcije: {{reactions}} · rasporedi: {{schedules}}",
          "invalid": "Neispravnih rasporeda: {{count}}",
          "invalid_one": "Neispravan raspored: {{count}}",
          "invalid_few": "Neispravna rasporeda: {{count}}"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Izvođenje aktivno",
          "enabled": "Omogućeno, čeka aktivnost",
          "disabled": "Integrirani RF Bridge onemogućen"
        },
        "esphome": {
          "title": "ESPHome upravitelj",
          "summary": "Upravljanih uređaja: {{count}}",
          "summary_one": "Upravljani uređaj: {{count}}",
          "summary_few": "Upravljana uređaja: {{count}}",
          "empty": "Nema upravljanih uređaja"
        }
      },
      "attention": {
        "title": "Treba pažnju",
        "description": "Stavke za koje se može nešto poduzeti, s jasnim razlogom i utjecajem.",
        "notificationsDisabled": {
          "title": "Obavijesti su onemogućene",
          "description": "RUBISE je podešen da ne šalje dostave obavijesti.",
          "reason": "Globalna sklopka Obavijesti je isključena.",
          "impact": "Događaji alarma, SOS-a i Upozorenja senzora mogu se i dalje bilježiti, ali nitko neće biti obaviješten putem podešenih ciljeva."
        },
        "noNotificationTargets": {
          "title": "Nije podešen nijedan cilj obavijesti",
          "description": "Ne postoji odredište za dostavu upozorenja.",
          "reason": "Nije podešena mobilna aplikacija, usluga notify ni cilj prilagođenog događaja.",
          "impact": "Čak i ako su obavijesti omogućene, RUBISE nema kamo poslati poruke alarma ili upozorenja senzora."
        },
        "notificationUnavailable": {
          "title": "Nedostupnih ciljeva obavijesti: {{count}}",
          "title_one": "Nedostupan cilj obavijesti: {{count}}",
          "title_few": "Nedostupna cilja obavijesti: {{count}}",
          "description": "Jedan ili više omogućenih ciljeva obavijesti trenutno nije dostupan.",
          "reason": "Omogućenih ciljeva koji javljaju nedostupnost ili nemaju podatak o dostupnosti: {{count}}.",
          "reason_one": "Omogućeni cilj koji javlja nedostupnost ili nema podatak o dostupnosti: {{count}}.",
          "reason_few": "Omogućena cilja koja javljaju nedostupnost ili nemaju podatak o dostupnosti: {{count}}.",
          "impact": "Važne obavijesti alarma ili upozorenja senzora možda neće stići na svaki predviđeni uređaj ili uslugu."
        },
        "noManagedSensors": {
          "title": "Nema upravljanih alarmnih senzora",
          "description": "Alarm nema upravljani popis senzora za procjenu.",
          "reason": "Nisu podešeni senzori kojima upravlja RUBISE.",
          "impact": "Zone i načini alarma ne mogu štititi dom dok se senzori ne dodaju i dodijele."
        },
        "activeSensors": {
          "title": "Aktivnih senzora: {{count}}",
          "title_one": "Aktivan senzor: {{count}}",
          "title_few": "Aktivna senzora: {{count}}",
          "description": "Senzori su aktivni dok ih stanje alarma čini relevantnima.",
          "reason": "Alarm je naoružan, u naoružavanju, na čekanju ili okinut; aktivnih senzora: {{count}}.",
          "reason_one": "Alarm je naoružan, u naoružavanju, na čekanju ili okinut; aktivan senzor: {{count}}.",
          "reason_few": "Alarm je naoružan, u naoružavanju, na čekanju ili okinut; aktivna senzora: {{count}}.",
          "impact": "Otvoreni ili aktivni senzori mogu utjecati na spremnost, odgodu ulaza/izlaza ili trenutni kontekst okidanja."
        },
        "sensorAlertsDisabled": {
          "title": "Upozorenja senzora su podešena, ali onemogućena",
          "description": "Tiha upozorenja o prisutnosti su podešena, ali se neće pokrenuti.",
          "reason": "Pravila upozorenja senzora: {{count}}, a značajka Upozorenja senzora je onemogućena.",
          "reason_one": "Pravilo upozorenja senzora: {{count}}, a značajka Upozorenja senzora je onemogućena.",
          "reason_few": "Pravila upozorenja senzora: {{count}}, a značajka Upozorenja senzora je onemogućena.",
          "impact": "Glavni alarm je nepromijenjen, ali ta pravila samo za obavijesti neće obavještavati kada odgovarajući senzori ili zone postanu aktivni."
        },
        "historyDisabled": {
          "title": "Panel Povijesti onemogućen",
          "description": "Detaljni izvorni panel Povijesti nije registriran.",
          "reason": "Postavka panela Povijesti alarma je isključena.",
          "impact": "Pregled i dalje može prikazati kratak sažetak nedavne aktivnosti, ali detaljne vremenske crte, ponovna reprodukcija, toplinske karte i izvozi nisu dostupni s bočne trake."
        },
        "noAdmins": {
          "title": "Nema podešenih administratora",
          "description": "Nijedan RUBISE korisnik trenutno nema ulogu administratora.",
          "reason": "Popis korisnika nema nijednog korisnika s ulogom administratora.",
          "impact": "Tijekovi upravljanja i oporavka mogu postati nejasni jer radnje zaštićene administratorom trebaju administratorski račun."
        },
        "invalidSchedules": {
          "title": "Neispravnih rasporeda: {{count}}",
          "title_one": "Neispravan raspored: {{count}}",
          "title_few": "Neispravna rasporeda: {{count}}",
          "description": "Neke rasporede Recepata planer nije mogao registrirati.",
          "reason": "{{count}} rasporeda ima neispravnu konfiguraciju vremena, dana, radnje ili sigurnosti.",
          "reason_one": "{{count}} raspored ima neispravnu konfiguraciju vremena, dana, radnje ili sigurnosti.",
          "reason_few": "{{count}} rasporeda ima neispravnu konfiguraciju vremena, dana, radnje ili sigurnosti.",
          "impact": "Ti se rasporedi neće izvršavati dok se konfiguracija ne ispravi."
        },
        "noNextRun": {
          "title": "{{count}} rasporeda bez sljedećeg izvođenja",
          "title_one": "{{count}} raspored bez sljedećeg izvođenja",
          "title_few": "{{count}} rasporeda bez sljedećeg izvođenja",
          "description": "Neki omogućeni rasporedi trenutno nemaju planirano ponovno izvođenje.",
          "reason": "{{count}} rasporeda je omogućeno, ali nema budućeg vremena izvođenja.",
          "reason_one": "{{count}} raspored je omogućen, ali nema budućeg vremena izvođenja.",
          "reason_few": "{{count}} rasporeda je omogućeno, ali nema budućeg vremena izvođenja.",
          "impact": "Raspored je možda namjerno izvan opsega, ili mu treba podesiti dane, vrijeme, radnje ili ograničenja načina."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge onemogućen uz uparene senzore",
          "description": "Upareni RF senzori postoje, ali je izvođenje integriranog RF Bridgea isključeno.",
          "reason": "RF Bridge ima spremljene uparene senzore dok je integrirani prijem RF-a onemogućen.",
          "impact": "Spremljene definicije RF senzora ostaju, ali se aktivnost RF-a uživo neće obrađivati putem integriranog mosta."
        },
        "rfWarnings": {
          "title": "Upozorenja RF Bridge: {{count}}",
          "title_one": "Upozorenje RF Bridge: {{count}}",
          "title_few": "Upozorenja RF Bridge: {{count}}",
          "description": "Dijagnostika RF Bridgea pronašla je skupine upozorenja koje će možda trebati pregledati.",
          "reason": "Trenutno prijavljenih skupina upozorenja RF Bridge: {{count}}.",
          "reason_one": "Trenutno prijavljena skupina upozorenja RF Bridge: {{count}}.",
          "reason_few": "Trenutno prijavljene skupine upozorenja RF Bridge: {{count}}.",
          "impact": "Neki RF senzori mogu imati probleme s mapiranjem, prepoznavanjem, potiskivanjem ili mogućnošću okidanja."
        },
        "esphomeWarnings": {
          "title": "Upozorenja ESPHome: {{count}}",
          "title_one": "Upozorenje ESPHome: {{count}}",
          "title_few": "Upozorenja ESPHome: {{count}}",
          "description": "ESPHome upravitelj ima generirana upozorenja ili upozorenja na razini uređaja.",
          "reason": "Trenutno prijavljenih upozorenja ESPHome: {{count}}.",
          "reason_one": "Trenutno prijavljeno upozorenje ESPHome: {{count}}.",
          "reason_few": "Trenutno prijavljena upozorenja ESPHome: {{count}}.",
          "impact": "Generirani paneli ili upravljani moduli možda i dalje rade, ali konfiguraciju treba pregledati prije nego što se na njih oslonite."
        },
        "labels": {
          "reason": "Razlog:",
          "impact": "Zašto je važno:"
        },
        "dismiss": "Odbaci",
        "dismissAria": "Odbaci: {{title}}",
        "showDismissed": "Prikaži odbačene ({{count}})",
        "showDismissed_one": "Prikaži odbačene ({{count}})",
        "showDismissed_few": "Prikaži odbačene ({{count}})",
        "dismissedDescription": "Trenutne obavijesti su odbačene. Vratit će se ako se promijeni povezano stanje zdravlja.",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}“ ne obavještava nikoga",
          "description": "Ova obavijest je uključena, ali nijedna njezina grupa nema omogućen telefon ili cilj.",
          "reason": "Svaka grupa u ovom pravilu je prazna, ili su njezini uređaji onemogućeni ili nisu dodijeljeni administratoru.",
          "impact": "Kada se to dogodi, RUBISE to bilježi, ali nitko ne prima obavijest. Dodajte uređaj u grupu ili odaberite drugu grupu."
        }
      },
      "registry": {
        "description": "Trenutno operativno zdravlje iz zajedničkih provjera pozadinskog sustava. Ispravni neobavezni sustavi ostaju kompaktni.",
        "openConfiguration": "Pregledaj konfiguraciju",
        "healthySystems": "Ispravni sustavi ({{count}})",
        "healthySystems_one": "Ispravni sustavi ({{count}})",
        "healthySystems_few": "Ispravni sustavi ({{count}})",
        "loading": "Zdravlje sustava se učitava.",
        "states": {
          "healthy": "U redu",
          "informational": "Informacija",
          "degraded": "Treba pažnju",
          "critical": "Kritično",
          "unknown": "Nepoznato",
          "disabled": "Onemogućeno",
          "not_configured": "Nije podešeno"
        },
        "categories": {
          "core_protection": "Osnovna zaštita",
          "communications": "Komunikacije",
          "automation": "Automatizacija",
          "integrity": "Cjelovitost i održavanje"
        },
        "providers": {
          "alarm_runtime": "Izvođenje alarma",
          "protection_coverage": "Pokrivenost zaštitom",
          "sensors": "Senzori",
          "credentials_access": "Vjerodajnice i pristup",
          "notifications": "Dostava obavijesti",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recepti i rasporedi",
          "sensor_alerts": "Upozorenja senzora",
          "storage": "Zdravlje pohrane",
          "backup_recovery": "Sigurnosna kopija i oporavak",
          "sos_duress": "SOS / Prisila",
          "capability_registry": "Radnje alarma",
          "guided_test": "Vođeni test alarma",
          "phone_departure": "Odlazak telefona",
          "history_retention": "Zadržavanje povijesti",
          "configuration_sync": "Sinkronizacija konfiguracije",
          "cameras": "Kamere"
        },
        "summary": {
          "sos": "SOS događaj aktivan: {{active}}",
          "phoneDeparture": "Pravila pametnog naoružavanja: {{rules}}; profila lokacije: {{profiles}}",
          "capabilities": "Registriranih ciljeva: {{targets}}; nedostupnih: {{unavailable}}",
          "sync": "Revizija konfiguracije {{revision}} je sinkronizirana",
          "history": "Zadržavanje povijesti: {{days}} dana",
          "guidedTest": "Status vođenog testa: {{status}}",
          "alarmRuntime": "Trenutno stanje: {{state}}",
          "protection": "Omogućeni načini ({{modes}}) štite senzore: {{sensors}}",
          "sensors": "Omogućeno: {{enabled}}; nedostupno: {{unavailable}}",
          "notifications": "Dostupno je {{available}} od {{eligible}} omogućenih ciljeva",
          "mqtt": "Aktivnih pretplata: {{subscriptions}}",
          "rfBridge": "Uparenih senzora: {{paired}}; izvođenje aktivno: {{runtime}}",
          "esphome": "Omogućenih uređaja: {{enabled}}; nedostupnih: {{unavailable}}; čeka se status uživo: {{unknown}}",
          "recipes": "Aktivnih automatizacija: {{active}}; neispravnih: {{invalid}}",
          "sensorAlerts": "Pravila: {{rules}}; suspendirano: {{suspended}}",
          "storage": "Zapisivanja kanonske pohrane se nadziru",
          "backup": "Dostupnih snimki za oporavak: {{snapshots}}",
          "checkFailed": "Ova provjera zdravlja nije se mogla dovršiti",
          "unknown": "Zdravlje je trenutno nepoznato",
          "access": "Korisnika: {{users}}; administratora: {{admins}}",
          "cameras": "Detekcija kamera u upotrebi: {{enabled}}; nedostupno: {{unavailable}}",
          "sosClear": "Nema aktivnog SOS događaja · ciljevi dostave: {{targets}}",
          "sosActive": "SOS događaj aktivan · ciljevi dostave: {{targets}}",
          "rfBridgeRunning": "Prijamnik radi · upareni senzori: {{paired}}",
          "rfBridgeStopped": "Prijamnik zaustavljen · upareni senzori: {{paired}}"
        },
        "metrics": {
          "needs_review": "Treba pregled",
          "active_incident": "Aktivan događaj",
          "delivery_targets": "Ciljevi dostave",
          "profiles": "Profili",
          "targets": "Ciljevi",
          "revision": "Revizija",
          "retention_days": "Dani zadržavanja",
          "active_session": "Aktivna sesija",
          "state": "Stanje",
          "transition": "Prijelaz",
          "enabled_modes": "Omogućeni načini",
          "protected_sensors": "Zaštićeni senzori",
          "zones": "Zone",
          "enabled": "Omogućeno",
          "unavailable": "Nedostupno",
          "active": "Aktivno",
          "users": "Korisnici",
          "admins": "Administratori",
          "reachable": "Dostupno",
          "needs_attention": "Treba pažnju",
          "unknown": "Nepoznato",
          "subscriptions": "Pretplate",
          "available": "Dostupno",
          "paired": "Upareno",
          "runtime": "Izvođenje",
          "warnings": "Upozorenja",
          "invalid": "Neispravno",
          "rules": "Pravila",
          "suspended": "Suspendirano",
          "write_failures": "Neuspjela zapisivanja",
          "blocked": "Blokirana zapisivanja",
          "recovery_snapshots": "Snimke za oporavak",
          "history_pending": "Povijest čeka spremanje",
          "oldest_unsaved_seconds": "Najstarija nespremljena promjena",
          "unmerged_bytes": "Povijest još nije spojena",
          "merge_failures": "Neuspjela spajanja",
          "cleanup_backlog": "Zaostatak čišćenja",
          "rf_pending": "RF učenje čeka spremanje",
          "rf_unmerged_bytes": "RF učenje još nije spojeno",
          "rf_commit_ms": "Vrijeme zadnjeg RF spremanja",
          "rf_cleanup_backlog": "Zaostatak RF čišćenja",
          "pending_mutation_estimated_bytes": "Veličina nespremljenih promjena",
          "pending_mutation_count": "Nespremljene promjene",
          "capacity_warning": "Malo prostora na disku",
          "capacity_available": "Provjera diska radi",
          "recovery_archive_bytes": "Veličina arhive za oporavak"
        },
        "issues": {
          "guidedTest": {
            "title": "Zadnji vođeni test treba pregled",
            "description": "Stavki testa koje nisu uspjele ili zahtijevaju pregled administratora: {{count}}.",
            "description_one": "Stavka testa koja nije uspjela ili zahtijeva pregled administratora: {{count}}.",
            "description_few": "Stavke testa koje nisu uspjele ili zahtijevaju pregled administratora: {{count}}.",
            "impact": "Zaštitu ne treba smatrati potpuno provjerenom dok se te stavke testa ne riješe."
          },
          "alarmUnavailable": {
            "title": "Izvođenje alarma je nedostupno",
            "description": "Primarni entitet alarma trenutno nije učitan.",
            "impact": "Na stanje alarma i sigurnosne radnje ne može se osloniti dok se izvođenje ne oporavi."
          },
          "transition": {
            "title": "Prijelaz alarma treba pregled",
            "description": "Dijagnostika prijelaza javlja nedosljedno ili neuspjelo stanje nadzornika (watchdog).",
            "impact": "Odgoda ulaza ili izlaza možda se neće dovršiti kako se očekuje."
          },
          "noModes": {
            "title": "Nijedan način alarma nije omogućen",
            "description": "Zaštita se ne može naoružati jer je svaki način alarma onemogućen.",
            "impact": "Dom nema upotrebljiv naoružani način zaštite."
          },
          "sensorsUnavailable": {
            "title": "Nedostupnih omogućenih senzora: {{count}}",
            "title_one": "Nedostupan omogućeni senzor: {{count}}",
            "title_few": "Nedostupna omogućena senzora: {{count}}",
            "description": "Podešeni senzori zaštite nedostaju ili su nedostupni u Home Assistantu.",
            "impact": "Zahvaćena područja možda neće javljati aktivnost provale."
          },
          "notificationTarget": {
            "title": "Cilj obavijesti treba pažnju",
            "description": "Omogućeni cilj je trenutno nedostupan ({{reason}}).",
            "impact": "Poruke alarma ili SOS-a usmjerene na ovaj cilj možda neće stići."
          },
          "mqtt": {
            "title": "MQTT je omogućen, ali nedostupan",
            "description": "MQTT most trenutno ne može koristiti MQTT integraciju Home Assistanta.",
            "impact": "Podešeni MQTT ulazi i izlazi mogli bi se prestati ažurirati."
          },
          "rfRuntime": {
            "title": "Izvođenje RF Bridgea nije aktivno",
            "description": "Integrirani RF Bridge je omogućen, ali nijedno izvođenje nije aktivno.",
            "impact": "Aktivnost uparenih RF senzora možda neće stići do alarma."
          },
          "esphome": {
            "title": "{{name}} je nedostupan",
            "description": "RUBISE ne može potvrditi da ovaj uređaj radi. Uređaj koji radi javlja se barem jednom u minuti, a u zadnje vrijeme ništa nije stiglo. Home Assistant ga i dalje može prikazivati kao dostupnog.",
            "impact": "Ovaj panel ili modul možda neće primati ili slati ažuriranja alarma."
          },
          "sensorAlerts": {
            "title": "Pravila Upozorenja senzora trebaju ručni popravak",
            "description": "Pravila koja su izgubila ovisnosti o obavijestima koje se ne mogu automatski vratiti: {{count}}",
            "description_one": "Pravilo koje je izgubilo ovisnosti o obavijestima koje se ne mogu automatski vratiti: {{count}}",
            "description_few": "Pravila koja su izgubila ovisnosti o obavijestima koje se ne mogu automatski vratiti: {{count}}",
            "impact": "Ta pravila neće dostavljati upozorenja dok se njihovi ciljevi ne pregledaju."
          },
          "sensorAlertsSuspended": {
            "title": "Pravila Upozorenja senzora su privremeno suspendirana",
            "description": "Pravila koja čekaju uklonjene uređaje za obavijesti: {{count}}",
            "description_one": "Pravilo koje čeka uklonjene uređaje za obavijesti: {{count}}",
            "description_few": "Pravila koja čekaju uklonjene uređaje za obavijesti: {{count}}",
            "impact": "Ta pravila ostaju sigurna, ali ne mogu dostavljati dok se ne vrati prikladna ruta."
          },
          "storage": {
            "title": "Zapisivanja kanonske pohrane ne uspijevaju",
            "description": "RUBISE je otkrio uzastopnih pogrešaka zapisivanja pohrane: {{count}}",
            "description_one": "RUBISE je otkrio uzastopnu pogrešku zapisivanja pohrane: {{count}}",
            "description_few": "RUBISE je otkrio uzastopne pogreške zapisivanja pohrane: {{count}}",
            "impact": "Promjene konfiguracije možda neće preživjeti ponovno pokretanje; odmah pregledajte zdravlje pohrane."
          },
          "backup": {
            "title": "Oporavak sigurnosne kopije nije uspio",
            "description": "Zadnji dnevnik vraćanja javlja neuspjeli oporavak ili povratak.",
            "impact": "Cjelovitost konfiguracije treba pregledati prije novog vraćanja."
          },
          "checkFailed": {
            "title": "Provjera zdravlja sustava nije uspjela",
            "description": "Jedan podsustav nije mogao izračunati svoje trenutno zdravlje.",
            "impact": "Ostali rezultati zdravlja ostaju valjani, ali je stanje ovog podsustava nepoznato."
          },
          "history": {
            "title": "Zadržavanje povijesti je neispravno",
            "description": "Povijest alarma je omogućena, ali njezino razdoblje zadržavanja nije ispravno.",
            "impact": "Čišćenje ili zadržavanje povijesti ne može predvidljivo raditi dok se postavka ne ispravi."
          },
          "sos": {
            "title": "SOS nema rutu obavijesti",
            "impact": "Hitne poruke ne mogu se dostaviti dok se ruta obavijesti ne vrati.",
            "description": "SOS ili događaj prisile je aktivan, ali nijedan omogućeni cilj obavijesti nije prikladan."
          },
          "capabilities": {
            "title": "Ciljeve radnji alarma treba pregledati",
            "description": "Omogućenih ciljeva radnji koji su izričito nedostupni: {{count}}",
            "description_one": "Omogućeni cilj radnje koji je izričito nedostupan: {{count}}",
            "description_few": "Omogućena cilja radnji koja su izričito nedostupna: {{count}}",
            "impact": "Recepti ili kontrole koji koriste te ciljeve možda se neće dovršiti."
          },
          "phoneDeparture": {
            "title": "Profile Odlaska telefona treba pregledati",
            "description": "Profila pametnog naoružavanja ili lokacije s neispravnim ovisnostima: {{count}}",
            "description_one": "Profil pametnog naoružavanja ili lokacije s neispravnim ovisnostima: {{count}}",
            "description_few": "Profila pametnog naoružavanja ili lokacije s neispravnim ovisnostima: {{count}}",
            "impact": "Naoružavanje na temelju odlaska možda se neće izvršavati dok se ti profili ne poprave."
          },
          "cameraDetection": {
            "title": "Nedostupnih ulaza detekcije kamere: {{count}}",
            "title_one": "Nedostupan ulaz detekcije kamere: {{count}}",
            "title_few": "Nedostupna ulaza detekcije kamere: {{count}}",
            "impact": "Zahvaćeni kanali alarma ili upozorenja kamere ne mogu javljati nove detekcije.",
            "description": "Podešeni entitet detekcije kamere nedostaje ili je nedostupan u Home Assistantu."
          },
          "noProtectingSensors": {
            "title": "Nijedan senzor ne štiti vaš dom",
            "description": "Imate senzore, ali nijedan omogućeni način naoružavanja ih ne koristi.",
            "impact": "Naoružavanje neće ništa otkriti dok neki način ne nadzire zonu sa senzorima."
          },
          "sensorAlertsNoPhone": {
            "description": "Pravila upozorenja bez ikoga koga bi obavijestila: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} treba novi firmware",
            "description": "Firmware ovog uređaja prestar je za ovu verziju RUBISE-a, pa ništa što šalje ne stiže. Na RUBISE ploči otvorite ESPHome upravitelj, ponovno generirajte datoteku uređaja i učitajte je.",
            "impact": "Do tada tipkovnica ili čitač ne može uključiti ni isključiti alarm, a relej ne prosljeđuje svoje senzore od 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Senzori od 433 MHz možda prikazuju staro stanje",
            "description": "Ni za jedan relej nije potvrđeno da radi, pa RUBISE ne čuje vaše senzore od 433 MHz ({{count}}). Svaki i dalje prikazuje svoje posljednje stanje.",
            "impact": "Otvorena vrata mogu se prikazivati kao zatvorena, a ti senzori ne mogu pokrenuti alarm."
          }
        },
        "details": "Pojedinosti ({{count}})",
        "details_one": "Pojedinosti ({{count}})",
        "details_few": "Pojedinosti ({{count}})",
        "noConfigured": "Nema podešenih sustava"
      },
      "activity": {
        "title": "Nedavna aktivnost",
        "description": "Lagan prikaz nedavne aktivnosti senzora. Otvorite Povijest za cijeli zapisnik događaja.",
        "empty": "Nedavna aktivnost još nije dostupna.",
        "unknownTime": "Nepoznato vrijeme",
        "justNow": "upravo sada",
        "minutesAgo": "prije {{count}} min",
        "minutesAgo_one": "prije {{count}} min",
        "minutesAgo_few": "prije {{count}} min",
        "hoursAgo": "prije {{count}} h",
        "hoursAgo_one": "prije {{count}} h",
        "hoursAgo_few": "prije {{count}} h"
      },
      "quickActions": {
        "title": "Brze radnje",
        "description": "Skočite na pravo područje postavljanja ili upravljanja.",
        "sensors": "Senzori",
        "sensorAlerts": "Upozorenja senzora",
        "notifications": "Obavijesti",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome upravitelj",
        "recipes": "Recepti",
        "alarmCard": "Kartica alarma",
        "history": "Povijest",
        "guidedTest": "Pokreni vođeni test alarma"
      }
    },
    "users": {
      "title": "Korisnici",
      "addUser": "Dodaj korisnika",
      "editUser": "Uredi korisnika",
      "name": "Ime",
      "role": "Uloga",
      "pin": "PIN",
      "adminPin": "PIN administratora",
      "adminPinAddHelp": "Potreban za odobrenje dodavanja korisnika",
      "accountEnabled": "Račun omogućen",
      "noUsers": "Nema podešenih korisnika",
      "credentials": "Vjerodajnice",
      "credentialEnrollment": "Upis vjerodajnica",
      "pinLockout": "Zaključavanje PIN-a",
      "sosDuressMode": "Način SOS / Prisila",
      "sosSources": "SOS izvori",
      "rfidTags": "RFID oznake",
      "fingerprints": "Otisci prstiju",
      "roles": {
        "admin": "Administrator",
        "user": "Korisnik",
        "guest": "Gost"
      },
      "errors": {
        "adminPinRequiredAdd": "PIN administratora potreban je za dodavanje korisnika",
        "nameRequired": "Ime je obavezno",
        "pinRequired": "PIN je obavezan",
        "pinMin4": "PIN mora imati najmanje 4 znamenke",
        "addFailed": "Dodavanje korisnika nije uspjelo",
        "saveFailed": "Spremanje korisnika nije uspjelo",
        "currentAdminPinRequired": "Potreban je trenutni PIN administratora",
        "newPinRequired": "Novi PIN je obavezan",
        "pinsDoNotMatch": "PIN-ovi se ne podudaraju",
        "changePinFailed": "Promjena PIN-a nije uspjela",
        "adminPinRequiredRemove": "PIN administratora potreban je za uklanjanje korisnika",
        "removeFailed": "Uklanjanje korisnika nije uspjelo",
        "lockoutMaxFailures": "Najveći broj neuspjeha mora biti između 1 i 50",
        "lockoutInitial": "Početno trajanje zaključavanja mora biti između 1 i 86400 sekundi",
        "lockoutMultiplier": "Množitelj mora biti između 1 i 100",
        "confirmDefaultSosPin": "Potvrdite zadani SOS PIN prije omogućavanja SOS-a",
        "adminPinRequired": "PIN administratora je obavezan",
        "sosPinMin6": "SOS PIN mora imati najmanje 6 znamenki",
        "pickManagedSensor": "Prvo odaberite upravljani senzor",
        "managedSensorNotFound": "Upravljani senzor nije pronađen",
        "selectManagedPanel": "Odaberite upravljani alarmni panel",
        "credentialStartFailed": "Pokretanje upisa nije uspjelo",
        "credentialUpdateFailed": "Ažuriranje vjerodajnice nije uspjelo",
        "credentialRemoveFailed": "Uklanjanje vjerodajnice nije uspjelo",
        "credentialCancelFailed": "Otkazivanje upisa nije uspjelo",
        "fingerprint_slot_in_use": "Drugi otisak prsta sada koristi ovaj utor. Izbrišite ovaj i ponovno upišite prst.",
        "enrollment_active": "Drugi upis još traje. Najprije ga otkažite ili pričekajte da završi."
      },
      "lockout": {
        "enable": "Omogući zaključavanje",
        "enableHelp": "Zaključaj pristup nakon ponovljenih neuspjeha PIN-a",
        "logFailedAttempts": "Bilježi neuspjele pokušaje",
        "logFailedAttemptsHelp": "Zabilježi svaki neuspješan PIN u povijesti aktivnosti",
        "maxFailures": "Najveći broj neuspjeha prije zaključavanja",
        "maxFailuresHelp": "Uzastopni pogrešni PIN-ovi koji pokreću prvo zaključavanje",
        "initialDuration": "Početno trajanje zaključavanja",
        "initialDurationHelp": "Koliko traje prvo zaključavanje",
        "escalationMultiplier": "Množitelj eskalacije",
        "escalationMultiplierHelp": "Svako sljedeće zaključavanje traje toliko puta dulje",
        "units": {
          "failures": "neuspjeha",
          "seconds": "sekundi",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS izvori trebaju biti namjenski ulazi samo za hitne slučajeve. Kada se ovdje koristi upravljani senzor, premješta se u skrivenu SOS zonu i isključuje iz svih običnih načina alarma.",
        "activeIncident": "Aktivan događaj: {{type}} u {{time}}",
        "noActiveIncident": "Nema aktivnog SOS događaja",
        "enable": "Omogući način SOS / Prisila",
        "enableHelp": "Dopušta PIN prisile i podešenim izvorima stvaranje SOS događaja",
        "confirmDefaultPin": "Potvrdi zadani SOS PIN",
        "confirmDefaultPinHelp": "Potrebno prije omogućavanja dok hitni PIN još koristi zadanu vrijednost.",
        "enablePin": "Omogući SOS PIN",
        "enablePinHelp": "Prepoznaj namjenski SOS PIN za radnje naoružavanja i razoružavanja",
        "allowDuringLockout": "Dopusti tijekom zaključavanja",
        "allowDuringLockoutHelp": "Omogućuje da SOS PIN i PIN za prisilu rade tijekom zaključavanja PIN-a. Nakon 3 pogrešna PIN-a svi su PIN-ovi blokirani dok zaključavanje ne završi.",
        "pinBehavior": "Ponašanje PIN-a",
        "pinBehaviorHelp": "Tiho razoružavanje namijenjeno je situacijama prisilnog razoružavanja",
        "sourceBehavior": "Ponašanje izvora",
        "sourceBehaviorHelp": "Samostalni SOS ne mijenja stanje alarma",
        "silentDisarm": "Tiho razoružavanje",
        "standaloneSos": "Samostalni SOS",
        "logIncidents": "Bilježi SOS događaje",
        "logIncidentsHelp": "Pohrani zapise u SOS revizijski dnevnik samo za administratore",
        "requireAdminClear": "Zahtijevaj PIN administratora za zatvaranje",
        "requireAdminClearHelp": "Kada je omogućeno, zatvaranje događaja zahtijeva PIN administratora",
        "notifyGroupsHelp": "Ciljevi za pravilo obavijesti sos_triggered",
        "notifyDevices": "Obavijesti uređaje",
        "notifyDevicesHelp": "Izravni ciljevi uređaja za pravilo obavijesti sos_triggered",
        "noEnabledDevices": "Nema omogućenih uređaja",
        "noSources": "Nisu podešeni SOS izvori",
        "sourceMetaManaged": "Upravljani senzor {{id}} – {{summary}}",
        "sourceMetaLegacy": "naslijeđeni izvor",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "Promijeni SOS PIN",
        "addSource": "Dodaj izvor",
        "changePinTitle": "Promijeni SOS PIN",
        "newPin": "Novi SOS PIN",
        "confirmPin": "Potvrdi SOS PIN",
        "pinMinHelp": "Najmanje 6 znamenki",
        "clearIncidentTitle": "Zatvori SOS događaj",
        "clearWarning": "Zatvaranje SOS-a potvrđuje aktivni događaj.",
        "clearAdminDisabled": "Zahtjev za PIN administratora onemogućen je za operacije zatvaranja.",
        "clearPolicyTitle": "Pravilo zatvaranja",
        "clearPolicyWarning": "Promjena ove postavke zahtijeva PIN administratora.",
        "addSourceTitle": "Dodaj SOS izvor",
        "editSourceTitle": "Uredi SOS izvor",
        "sourceDialogWarning": "SOS izvori moraju se prvo dodati kao upravljani senzori na karticama Senzori ili Uređaji. Ovdje odaberite namjenski senzor samo za hitne slučajeve; bit će uklonjen iz običnih zona i smješten u skrivenu SOS zonu.",
        "sourceDialogHelp": "Odabrani senzor može okinuti SOS iz događaja RF Bridgea, povezivanja entiteta HA, vanjskih izvora događaja ili ručnih/prilagođenih ubacivanja senzora sve dok se ti ulazi razrješavaju na ovaj upravljani senzor.",
        "pickManagedSensor": "Odaberite izvor upravljanog senzora...",
        "noManagedSensors": "Nema dostupnih upravljanih senzora. Prvo dodajte hitni ulaz u Senzorima ili Uređajima, zatim se vratite ovdje.",
        "supportedThrough": "Podržano putem: {{summary}}",
        "movedToTab": "Ponašanje SOS-a i Prisile sada se podešava na kartici SOS / Prisila. Vjerodajnice korisnika ostaju ovdje; hitno ponašanje, izvori i alati za događaje nalaze se u namjenskom tijeku rada.",
        "openSosTab": "Otvori SOS / Prisila"
      },
      "dialogs": {
        "changePinTitle": "Promijeni PIN – {{name}}",
        "currentAdminPin": "Trenutni PIN administratora",
        "newPin": "Novi PIN",
        "confirmNewPin": "Potvrdi novi PIN",
        "removeUserTitle": "Ukloni korisnika – {{name}}",
        "removeUserWarning": "Ovo trajno uklanja {{name}} iz sustava. Njegovo ime više se neće pojavljivati u budućim zapisima dnevnika aktivnosti. Da povijest ostane netaknuta, a pristup bude spriječen, umjesto toga upotrijebite Uredi -> onemogući račun.",
        "removalAuthHelp": "Potrebno za odobrenje uklanjanja",
        "removeUser": "Ukloni korisnika"
      },
      "credentialsPanel": {
        "help": "Hardverske vjerodajnice slijede postojeće dozvole uloge ovog korisnika.",
        "addTag": "Dodaj oznaku",
        "addRfid": "Dodaj RFID",
        "addFingerprint": "Dodaj otisak prsta",
        "rfidTags": "RFID oznake",
        "fingerprints": "Otisci prstiju",
        "tagIdentities": "Identiteti oznaka",
        "noRfid": "Nisu dodijeljene RFID vjerodajnice.",
        "noFingerprints": "Nisu dodijeljene vjerodajnice otiska prsta.",
        "noTagIdentities": "Nisu dodijeljeni objedinjeni identiteti oznaka.",
        "rfidTag": "RFID oznaka",
        "fingerprint": "Otisak prsta",
        "tagIdentity": "Identitet oznake",
        "noTagAliases": "Nema aliasa",
        "linkAlias": "Poveži alias",
        "revokeAlias": "Opozovi alias",
        "deleteAlias": "Izbriši alias",
        "revoked": "Opozvano",
        "unverified": "Neprovjereno",
        "finger": "Prst {{id}}",
        "maskedUidUnavailable": "Maskirani UID nedostupan",
        "panel": "Panel {{id}}",
        "confidence": "Pouzdanost {{value}}",
        "created": "Stvoreno {{value}}",
        "lastUsed": "Zadnja upotreba {{value}}",
        "noActiveEnrollment": "Nema aktivnog upisa vjerodajnice.",
        "fingerprintEnrollmentActive": "Upis otiska prsta aktivan",
        "rfidEnrollmentActive": "Upis RFID-a aktivan",
        "tagEnrollmentActive": "Upis oznake aktivan",
        "enrollmentUser": "Korisnik: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Čitač: {{reader}}",
        "enrollmentStarted": "Pokrenuto: {{time}}",
        "enrollmentExpires": "Ističe: {{time}}",
        "fingerSlot": "Utor za prst: {{id}}",
        "tagScanProgress": "Snimljenih očitanja oznake: {{count}} od 2. Skenirajte istu oznaku drugi put radi provjere.",
        "tagScanProgress_one": "Snimljeno očitanje oznake: {{count}} od 2. Skenirajte istu oznaku drugi put radi provjere.",
        "tagScanProgress_few": "Snimljena očitanja oznake: {{count}} od 2. Skenirajte istu oznaku drugi put radi provjere.",
        "capturedAlias": "Snimljeni alias: {{value}}",
        "cancelEnrollment": "Otkaži upis",
        "addCredentialTitle": "Dodaj {{type}} – {{user}}",
        "addTagTitle": "Dodaj oznaku – {{user}}",
        "linkAliasTitle": "Poveži alias – {{name}}",
        "enrollHelp": "Pokreće 3-minutni prozor upisa na odabranom upravljanom alarmnom panelu. Sljedeći {{event}} povezuje se s ovim korisnikom.",
        "tagEnrollHelp": "Pokreće vođeni prozor upisa oznake. Očitanja tijekom upisa snimaju se samo za postavljanje i neće naoružati niti razoružati alarm. Skenirajte istu oznaku dvaput, zatim potvrdite.",
        "linkAliasHelp": "Ovo povezuje novi alias specifičan za čitač s odabranim identitetom oznake. Postojeći identitet i dozvole ostaju isti.",
        "fingerprintCompletion": "dovršetak upisa otiska prsta",
        "rfidScan": "Očitanje RFID oznake",
        "selectPanel": "Odaberite upravljani alarmni panel...",
        "defaultHaTagReader": "Zadani čitač oznaka Home Assistanta",
        "labelOptional": "Oznaka (neobavezno)",
        "fingerprintLabelHelp": "Prijateljski naziv za ovaj spremljeni otisak prsta",
        "rfidLabelHelp": "Prijateljski naziv za ovu spremljenu oznaku",
        "tagIdentityLabelHelp": "Prijateljski naziv za ovaj objedinjeni identitet oznake",
        "startEnrollment": "Pokreni upis",
        "startTagEnrollment": "Pokreni upis oznake",
        "starting": "Pokretanje...",
        "confirmTagTitle": "Potvrdi upis oznake",
        "confirmTagHelp": "Potvrdite provjereni alias oznake {{value}}. Sirovi ID-ovi oznaka nikad se ne prikazuju niti spremaju u ovom panelu.",
        "confirmTag": "Potvrdi oznaku",
        "confirming": "Potvrđivanje...",
        "confirmTagFailed": "Potvrda upisa oznake nije uspjela.",
        "tagProtection": "Zaštita oznake",
        "compositeProtected": "Zaštićeno UID + NDEF",
        "compositeProtectedHelp": "Stroga složena provjera zahtijeva isti hardverski UID i potpuni uređeni NDEF sadržaj na PN532 čitaču.",
        "uidOnlyLegacy": "Samo UID · slabije",
        "uidOnlyLegacyHelp": "Ova naslijeđena vjerodajnica provjerava samo hardverski UID i može se klonirati. Skenirajte je dvaput PN532 čitačem da biste je nadogradili.",
        "compositeEnrollmentHelp": "Ovaj PN532 čitač spremit će strogi otisak UID + potpuni NDEF nakon dva podudarna očitanja.",
        "uidOnlyEnrollmentWarning": "Ovaj čitač ne može provjeriti NDEF. Upis će biti samo UID i pruža slabiju zaštitu od kloniranja.",
        "tagDetails": "Sigurne pojedinosti oznake",
        "haUuidPresent": "UUID oznake Home Assistanta prisutan",
        "haUuidAbsent": "Nema UUID-a oznake Home Assistanta",
        "uidStage": "Hardverski UID",
        "ndefStage": "NDEF sadržaj",
        "haUuidStage": "UUID Home Assistanta",
        "notRequired": "Nije potrebno",
        "revokeAliasTitle": "Opozovi alias oznake",
        "revokeAliasHelp": "Opozivanje {{value}} onemogućuje ovaj alias, ali zadržava revizijski trag i zapis identiteta oznake.",
        "deleteAliasTitle": "Izbriši alias oznake",
        "deleteAliasHelp": "Brisanje {{value}} uklanja ovaj alias iz identiteta. Koristite opoziv ako želite vidljiv onemogućen zapis.",
        "removeRfidTitle": "Ukloni RFID oznaku",
        "removeFingerprintTitle": "Ukloni otisak prsta",
        "removeHelp": "Ovo uklanja {{name}}. Uklanjanje otiska prsta također briše utor s fizičkog čitača prije uklanjanja mapiranja u pozadinskom sustavu.",
        "removing": "Uklanjanje...",
        "cancelTitle": "Otkaži upis vjerodajnice",
        "cancelHelp": "Otkazivanje iz iste sesije obično ne zahtijeva PIN administratora. Ako ga pozadinski sustav zatraži, unesite ga ovdje i pokušajte ponovno.",
        "adminPinOptional": "PIN administratora (neobavezno)",
        "cancelling": "Otkazivanje...",
        "enrollmentErrors": {
          "wrong_reader": "Skenirajte s odabranog čitača.",
          "wrong_source": "Skenirajte s odabrane vrste izvora.",
          "reader_enrollment_disabled": "Upis je onemogućen za ovaj čitač.",
          "credential_value_missing": "Očitanje nije sadržavalo upotrebljivu vrijednost oznake.",
          "enrollment_mismatch": "Drugo očitanje nije se podudaralo s prvim. Ponovno skenirajte istu oznaku.",
          "ndef_unavailable": "Čitač nije mogao pročitati NDEF poruku koju zahtijeva ova vjerodajnica.",
          "ndef_malformed": "Oznaka je vratila neispravan NDEF sadržaj.",
          "ndef_too_large": "NDEF poruka premašuje sigurnosno ograničenje od 2 KiB.",
          "reader_cannot_verify_composite": "Odabrani čitač ne može provjeriti složenu vjerodajnicu oznake. Koristite PN532 čitač s aktualnim RUBISE firmwareom.",
          "ha_tag_uuid_invalid": "NDEF poruka sadrži neispravan UUID oznake Home Assistanta.",
          "device_failed": "Modul otiska prsta nije mogao dovršiti upis.",
          "fingerprint_slot_owned": "Ovaj otisak prsta već je registriran za RUBISE korisnika. Ništa nije promijenjeno.",
          "storage_write_failed": "Modul nije mogao spremiti predložak otiska prsta. Provjerite modul i pokušajte ponovno.",
          "features_not_found": "Senzor nije mogao izdvojiti dovoljno detalja otiska prsta. Ponovno namjestite prst i pokušajte ponovno.",
          "sensor_error": "Senzor otiska prsta odbio je operaciju upisa. Provjerite njegovu vezu i pokušajte ponovno.",
          "image_too_messy": "Slika otiska prsta bila je previše nejasna. Očistite senzor, ponovno namjestite prst i pokušajte ponovno.",
          "invalid_slot": "Modul je odbio odabrani utor otiska prsta. Osvježite popis spremljenih utora i pokušajte ponovno.",
          "scans_do_not_match": "Dva očitanja otiska prsta nisu se podudarala. Ništa nije upisano; pokušajte ponovno istim prstom i ponovno ga namjestite između očitanja.",
          "wrong_reader_named": "Očitanje je stiglo s čitača {{reader}}. Skenirajte na odabranom čitaču ili otkažite i odaberite {{reader}}.",
          "wrong_reader_disabled": "Očitanje je stiglo s čitača {{reader}}, koji je isključen. Otkažite, omogućite {{reader}} u odjeljku „Povezivanja čitača” i odaberite ga pri novom upisu.",
          "credential_used_by_action_tag": "Ova oznaka već pokreće radnje, pa ne može biti osobna oznaka."
        },
        "tagVerified": "Oznaka provjerena – snimljena 2 od 2 podudarna očitanja.",
        "waitingForConfirmation": "Čeka se potvrda administratora.",
        "confirmationExpiresIn": "Potvrda ističe za: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN administratora nije prihvaćen. Provjerena oznaka još čeka potvrdu.",
          "config_lock_required": "Potrebna je autorizacija Zaključavanja konfiguracije.",
          "enrollment_not_found": "Ova sesija upisa više ne postoji. Ponovno pokrenite upis.",
          "enrollment_not_verified": "Prije potvrde skenirajte istu oznaku dvaput.",
          "enrollment_expired": "Prozor za očitanje oznake je istekao. Ponovno pokrenite upis.",
          "confirmation_expired": "Prozor potvrde je istekao. Ponovno pokrenite upis.",
          "credential_missing": "Provjerena vjerodajnica više nije dostupna. Ponovno pokrenite upis.",
          "credential_already_assigned_same_user": "Ova oznaka već je dodijeljena ovom korisniku.",
          "credential_already_assigned_other_user": "Ova oznaka već je dodijeljena drugom RUBISE korisniku. Uklonite je ili prenesite prije ponovnog upisa.",
          "user_not_found": "Odabrani korisnik više ne postoji.",
          "reader_not_found": "Odabrani čitač oznaka više ne postoji.",
          "reader_disabled": "Odabrani čitač oznaka je onemogućen.",
          "storage_failed": "Vjerodajnica nije mogla biti spremljena. Provjerena oznaka ostaje dostupna; pokušajte ponovno.",
          "instance_reloaded": "Upis je otkazan jer se RUBISE Home Alarm ponovno učitao. Ponovno pokrenite upis."
        },
        "enrollmentExpiresIn": "Upis ističe za: {{time}}",
        "fingerprintSuccess": "Otisak prsta uspješno upisan.",
        "fingerprintFailed": "Upis otiska prsta završen: {{reason}}",
        "fingerprintProgress": "Snimanje otiska prsta {{current}} od {{total}} prihvaćeno.",
        "fingerprintReposition": "Podignite prst, ponovno ga namjestite i skenirajte opet.",
        "fingerprintReady": "Stavite isti prst na senzor {{total}} puta. Nakon svakog prihvaćenog snimanja podignite ga i ponovno namjestite.",
        "fingerprintSavedAs": "Spremljeno kao {{label}}.",
        "fingerprintFinalizing": "Oba očitanja su prihvaćena. Provjera spremljenog predloška i potvrda njegova zaštićenog povezivanja...",
        "tagReaderChoiceHelp": "Odaberite čitač na kojem ćete skenirati oznaku. Nakon pokretanja upisa dvaput skenirajte oznaku.",
        "tagScanFirst": "Skenirajte oznaku na odabranom čitaču.",
        "tagReviewHelp": "Provjerite pojedinosti, zatim pokrenite upis i dvaput skenirajte oznaku na ovom čitaču.",
        "tagEnrolled": "Oznaka upisana",
        "rfidEnrolled": "RFID vjerodajnica upisana",
        "fingerprintEnrolled": "Otisak prsta upisan",
        "enrollmentFailed": "Upis nije dovršen",
        "enrollmentEnded": "Upis završen: {{reason}}",
        "panelScannerGroup": "Skener alarmnog panela",
        "panelScannerBusy": "{{panel}} (zauzet)",
        "panelScannerHelp": "Panel prikazuje ime osobe i registrira sljedeći QR kod, crtični kod ili NFC oznaku koju pročita. Jedno skeniranje je dovoljno.",
        "copyNote": "Ispisani QR kodovi i crtični kodovi mogu se kopirati. Koristite ih tamo gdje je kopija prihvatljiv rizik.",
        "panelScanTitle": "Skeniraj na alarmnom panelu",
        "panelScanWaiting": "Čeka se skeniranje na {{panel}}.",
        "panelScanRegistered": "Registrirano: {{value}}",
        "panelScanSameUser": "Ova osoba već ima ovaj kod ili oznaku.",
        "panelScanOtherUser": "Ovaj kod ili oznaka već pripada nekome drugome. Ništa nije promijenjeno.",
        "panelScanExpired": "Ništa nije skenirano na vrijeme.",
        "panelScanCancelled": "Zahtjev za skeniranje je otkazan.",
        "panelScanAction": "Skeniraj na alarmnom panelu",
        "panelScannerChoose": "Ili skenirajte tabletom alarmnog panela:",
        "panelScanHold": "{{panel}} sada traži skeniranje za {{user}}. Prinesite QR kod, crtični kod ili NFC oznaku njegovoj kameri ili NFC čitaču.",
        "panelScanHelp": "Registrirajte QR kod, crtični kod ili NFC oznaku kamerom ili NFC čitačem tableta na kojem radi RUBISE aplikacija kao Alarmni panel. Jedno skeniranje je dovoljno. Administratori to mogu učiniti i u aplikaciji RUBISE, pod Alati → Oznake.",
        "panelScanNoPanels": "Alarmni panel još nije povezan. Dodijelite tabletu ulogu Alarmni panel u RUBISE aplikaciji kako biste ovdje skenirali njime."
      },
      "temporaryAccess": {
        "title": "Privremeni pristup",
        "addGuest": "Dodaj privremenog gosta",
        "enable": "Omogući privremeni pristup",
        "help": "Ograničite ovog korisnika i sve njegove vjerodajnice na vremenski prozor. Istek odbija pristup, ali ne onemogućuje niti briše korisnika.",
        "starts": "Počinje",
        "ends": "Završava",
        "timezone": "Vremenska zona",
        "quickDuration": "Brzo trajanje",
        "sharedGuestWarning": "Zajednički gostinjski računi smanjuju točnost revizije jer više osoba može koristiti isti PIN ili oznaku.",
        "quick2h": "2 sata",
        "quick4h": "4 sata",
        "quick1d": "1 dan",
        "quickWeekend": "Vikend",
        "quick1w": "1 tjedan",
        "credentialsFollow": "Vjerodajnice ovog korisnika prate isti prozor privremenog pristupa.",
        "unlimited": "Neograničen pristup",
        "activeUntil": "Aktivno do {{time}}",
        "startsAt": "Počinje {{time}}",
        "expiredAt": "Isteklo {{time}}",
        "status": {
          "unlimited": "Neograničeno",
          "active": "Privremeno aktivno",
          "scheduled": "Zakazano",
          "expired": "Isteklo",
          "disabled": "Onemogućeno"
        },
        "errors": {
          "endRequired": "Odaberite vrijeme završetka privremenog pristupa",
          "invalidRange": "Vrijeme završetka privremenog pristupa mora biti nakon vremena početka"
        },
        "filters": {
          "all": "Sve",
          "active": "Aktivno",
          "scheduled": "Zakazano",
          "expired": "Isteklo",
          "disabled": "Onemogućeno",
          "temporary": "Samo privremeno"
        },
        "noFilterMatches": "Nijedan korisnik ne odgovara ovom filtru"
      },
      "modern": {
        "summary": {
          "total": "Korisnici",
          "active": "Aktivno",
          "expired": "Isteklo",
          "scheduled": "Zakazano",
          "temporary": "Privremeno",
          "disabled": "Onemogućeno"
        },
        "status": {
          "active": "Aktivno",
          "expired": "Isteklo",
          "scheduled": "Zakazano",
          "disabled": "Onemogućeno"
        },
        "noPin": "Nema PIN-a",
        "setPin": "Postavi PIN",
        "temporary": "Privremeno",
        "configured": "Podešeno",
        "managePin": "Upravljaj PIN-om",
        "changePin": "Promijeni PIN",
        "filterLabel": "Filtriraj korisnike",
        "search": "Traži korisnike",
        "userEnabled": "Korisnik omogućen",
        "collapseUser": "Sažmi: {{name}}",
        "accessWindow": "Prozor pristupa",
        "userId": "ID korisnika: {{id}}",
        "currentAccess": "Trenutni pristup",
        "notConfigured": "Nije podešeno",
        "lockoutPolicy": "Pravilo zaključavanja",
        "pinConfigured": "PIN podešen",
        "securityStatus": "Sigurnosni status",
        "credentialSummary": "{{count}} vjerodajnica",
        "credentialSummary_one": "{{count}} vjerodajnica",
        "credentialSummary_few": "{{count}} vjerodajnice",
        "credentialAccess": "Pristup vjerodajnicama",
        "summaryLabel": "Sažetak pristupa korisnika",
        "accessPermissions": "Pristup i dozvole",
        "noCredentials": "Nema dodijeljenih vjerodajnica",
        "sharedLockoutPolicy": "Koristi sustavno pravilo zaključavanja PIN-a",
        "removalImpact": "Vjerodajnice zahvaćene uklanjanjem korisnika",
        "noMatches": "Nijedan korisnik ne odgovara ovim filtrima ili pretraživanju.",
        "roleDescriptions": {
          "guest": "Ograničen pristup alarmu prema podešenoj ulozi i prozoru pristupa.",
          "user": "Standardni pristup upravljanju alarmom prema podešenim dozvolama uloge.",
          "admin": "Potpuni pristup konfiguraciji i upravljanju alarmom, podložan zahtjevima PIN-a i Zaključavanja konfiguracije. Administratorski profili mogu mijenjati svaku postavku i otvoriti konfiguraciju iz aplikacije. Za svakodnevnu upotrebu dodijelite profil Korisnik."
        },
        "roleChangeWarning": "Promjena uloge iz {{from}} u {{to}} mijenja što ovaj korisnik može odobriti.",
        "pinInactiveHelp": "Ovaj PIN ostaje pohranjen, ali ne može odobravati radnje dok je korisnik neaktivan.",
        "securitySummary": "Trenutni pristup je {{status}}. Hardverskih vjerodajnica koje nasljeđuju ulogu i prozor pristupa ovog korisnika: {{count}}.",
        "securitySummary_one": "Trenutni pristup je {{status}}. Hardverska vjerodajnica koja nasljeđuje ulogu i prozor pristupa ovog korisnika: {{count}}.",
        "securitySummary_few": "Trenutni pristup je {{status}}. Hardverske vjerodajnice koje nasljeđuju ulogu i prozor pristupa ovog korisnika: {{count}}.",
        "noCredentialsHelp": "Dodajte oznaku, RFID vjerodajnicu ili otisak prsta kako bi kompatibilni pouzdani čitači mogli prepoznati ovog korisnika.",
        "disableWarning": "Onemogućivanje ovog korisnika odmah sprječava da njegov PIN i vjerodajnice odobravaju radnje alarma.",
        "subtitle": "Upravljajte dozvolama korisnika, PIN-ovima, privremenim pristupom i vjerodajnicama kao što su oznake, RFID i otisci prstiju.",
        "pinSecurityHelp": "PIN-ovi odobravaju podržane radnje alarma i podliježu zaključavanju PIN-a i statusu pristupa ovog korisnika.",
        "expandUser": "Proširi: {{name}}",
        "editUser": "Uredi korisnika",
        "authentication": "Autentifikacija",
        "adminManagementNote": "Administratorski profili mogu mijenjati svaku postavku i otvoriti konfiguraciju iz aplikacije. Za svakodnevnu upotrebu dodijelite profil Korisnik."
      },
      "credentialsManager": {
        "usersTab": "Korisnici",
        "credentialsTab": "Vjerodajnice",
        "summary": {
          "total": "Ukupno",
          "enabled": "Aktivno",
          "disabled": "Onemogućeno",
          "fingerprint": "Otisci prstiju",
          "tag": "Oznake",
          "rfid": "RFID",
          "action_tag": "Oznake s radnjama"
        },
        "filterBySource": "Filtriraj po izvoru",
        "filters": {
          "fingerprint": "Otisci prstiju",
          "active": "Aktivno",
          "signed_out": "Odjavljeno",
          "disabled": "Onemogućeno",
          "expired": "Isteklo",
          "needs_attention": "Treba pažnju",
          "all": "Sve vjerodajnice",
          "tag": "Oznake",
          "rfid": "RFID",
          "action_tag": "Pokreće radnje"
        },
        "types": {
          "fingerprint": "Otisak prsta",
          "tag": "Oznaka",
          "rfid": "RFID",
          "action_tag": "Pokreće radnje"
        },
        "status": {
          "active": "Aktivno",
          "signed_out": "Odjavljeno",
          "disabled": "Onemogućeno",
          "revoked": "Opozvano",
          "expired": "Isteklo",
          "scheduled": "Zakazano",
          "needs_attention": "Treba pažnju",
          "confirmed": "Potvrđeno",
          "offline": "Čitač izvan mreže",
          "pending_cleanup": "Čišćenje na čekanju"
        },
        "continue": "Nastavi",
        "created": "Stvoreno",
        "confirmAction": "Potvrdi",
        "owner": "Vlasnik",
        "aliases": "Aliasi",
        "allUsers": "Svi korisnici",
        "lastUsed": "Zadnja upotreba",
        "allReaders": "Svi čitači",
        "allSources": "Svi izvori",
        "lastReader": "Zadnji čitač",
        "neverUsed": "Još nije korišteno",
        "chooseUser": "Odaberite korisnika",
        "addCredential": "Dodaj vjerodajnicu",
        "filterByUser": "Filtriraj po korisniku",
        "testCredential": "Testiraj spremnost",
        "credentialType": "Vrsta vjerodajnice",
        "allowedActions": "Dopuštene radnje",
        "filterByReader": "Filtriraj po čitaču",
        "effectiveStatus": "Učinkovit status",
        "actionTitles": {
          "enable": "Omogući vjerodajnicu",
          "delete": "Izbriši vjerodajnicu",
          "binding_enable": "Omogući povezivanje čitača",
          "disable": "Onemogući vjerodajnicu",
          "binding_disable": "Onemogući povezivanje čitača",
          "policy": "Uredi pravilo autorizacije"
        },
        "manageUser": "Upravljaj vjerodajnicama",
        "summaryLabel": "Sažetak vjerodajnica",
        "search": "Traži vjerodajnice",
        "userAccess": "Prozor pristupa korisnika",
        "hardwareAuthority": "Vlasništvo nad hardverom",
        "identityDetails": "Identitet i pristup",
        "attentionOnly": "Samo one koje trebaju pažnju",
        "fingerprintBinding": "{{reader}} · predložak {{slot}}",
        "navigationLabel": "Korisnici i vjerodajnice",
        "anyReader": "Bilo koji kompatibilni čitač",
        "filterByTypeStatus": "Filtriraj po vrsti ili statusu",
        "activity": "Nedavna aktivnost i test",
        "expandCredential": "Proširi pojedinosti vjerodajnice",
        "collapseCredential": "Sažmi pojedinosti vjerodajnice",
        "inheritRole": "Nasljeđuje dozvole uloge korisnika",
        "noActivity": "Nema nedavne aktivnosti vjerodajnice.",
        "security": "Sigurnost i hardverska nadležnost",
        "testing": "Provjera spremnosti vjerodajnice...",
        "testFailed": "Test spremnosti vjerodajnice nije uspio.",
        "empty": "Nijedna vjerodajnica ne odgovara ovim filtrima.",
        "actionHelp": {
          "binding_enable": "Omogućite ovo hardversko povezivanje za {{name}}.",
          "disable": "Onemogućite {{name}} bez brisanja njegovih aliasa ili hardverskih povezivanja.",
          "delete": "Trajno izbrišite {{name}}. Hardverska povezivanja moraju se prvo ukloniti.",
          "binding_disable": "Onemogućite ovo hardversko povezivanje bez brisanja predloška uređaja.",
          "enable": "Omogućite {{name}} i dopustite mu da slijedi trenutno pravilo pristupa vlasnika.",
          "policy": "Odaberite kako se {{name}} ponaša nakon uspješnog očitanja. Ovo nadjačavanje ima prednost pred zadanom vrijednošću sustava, osim ako ga ne nadjača povezivanje specifično za čitač."
        },
        "noAliases": "S ovim identitetom nije povezan nijedan alias.",
        "noBindings": "Nisu povezana hardverska povezivanja čitača.",
        "chooseUserError": "Odaberite korisnika koji posjeduje ovu vjerodajnicu.",
        "emptyHelp": "Očistite filtre ili dodajte vjerodajnicu bez PIN-a.",
        "testNeedsAttention": "Nije spremno: {{status}}. Nikakva radnja alarma nije izvršena.",
        "userSummary": "Ukupno {{total}} · oznaka: {{tag}} · RFID: {{rfid}} · otisaka prstiju: {{fingerprint}}",
        "testReady": "Spremno. Ovaj test nije naoružao, razoružao niti autentificirao radnju.",
        "userSummaryHelp": "PIN-ovi ostaju odvojeni. Oznakama, RFID vjerodajnicama i otiscima prstiju upravlja se središnje.",
        "subtitle": "Upravljajte identitetima bez PIN-a, aliasima, povezivanjima čitača, pristupom, upisom i nedavnom aktivnošću vjerodajnica na jednom mjestu.",
        "hardwareAuthorityHelp": "RUBISE posjeduje logičku vjerodajnicu i pravila pristupa. Čitač ili ESPHome uređaj i dalje posjeduje svoj fizički predložak otiska prsta/RFID-a.",
        "readerBinding": "Povezivanje čitača",
        "readerBindings": "Povezivanja čitača",
        "title": "Upravljanje vjerodajnicama",
        "aliasBindingSummary": "Aliasi: {{aliases}} · Povezivanja čitača: {{bindings}}",
        "authorization": {
          "behavior": "Ponašanje",
          "authenticationPolicy": "Pravilo autentifikacije",
          "directAction": "Izravna radnja",
          "addBinding": "Dodaj povezivanje",
          "scope": "Opseg odobrenja",
          "readerTrust": "Povjerenje u čitač",
          "chooseReader": "Odaberi čitač",
          "chooseCredential": "Odaberi vjerodajnicu",
          "directActionType": "Vrsta izravne radnje",
          "systemDefaults": "Sigurne zadane vrijednosti sustava",
          "editPolicy": "Pravilo autorizacije",
          "disarmedAction": "Radnja dok je razoružano",
          "controlSurfaces": "Dopuštene upravljačke površine",
          "window": "Prozor autorizacije (sekunde)",
          "readerOverrides": "Nadjačavanja vjerodajnice i čitača",
          "noOverrides": "Nema nadjačavanja čitača specifičnih za vjerodajnicu.",
          "systemDefaultsHelp": "Koristi se samo kada ni vjerodajnica ni povezivanje čitača ne odabiru ponašanje."
        },
        "help": {
          "precedenceTitle": "Prvenstvo pravila",
          "privacyTitle": "Privatnost i sigurnost",
          "trustTitle": "Povjerenje u čitač je gornja granica",
          "title": "Vodič za autorizaciju vjerodajnica",
          "directActionTitle": "Izravne radnje i radnje svjesne stanja",
          "ownershipTitle": "Identitet i vlasništvo nad hardverom",
          "nextActionTitle": "Jednokratno odobrenje sljedeće radnje",
          "intro": "Upravljanje vjerodajnicama jedino je mjesto na kojem RUBISE dodjeljuje vjerodajnice bez PIN-a i odlučuje što uspješno predočenje smije učiniti.",
          "trustBody": "Povjerenje ograničava najveću ovlast koju čitač može imati. Samo po sebi nikad ne bira Samo identifikacija, Odobri sljedeću radnju ili Izravnu radnju.",
          "precedenceBody": "Prvo pobjeđuje omogućeno nadjačavanje vjerodajnice i čitača, zatim zadana vrijednost vjerodajnice, pa zadana vrijednost sustava. Naslijeđena polja prelaze na sljedeću razinu.",
          "ownershipBody": "RUBISE posjeduje logički identitet, aliase, pristup i autorizaciju. MQTT, ESPHome i stranice Home Assistanta posjeduju samo prijenos čitača ili fizičku konfiguraciju hardvera.",
          "directActionBody": "Izravna radnja odmah koristi uobičajeni alarmni cjevovod. Način svjestan stanja naoružava samo dok je razoružano, a traži razoružavanje dok je na čekanju, okinuto ili naoružano. Nepoznato stanje alarma ne izvršava nikakvu radnju.",
          "nextActionBody": "Odobri sljedeću radnju stvara jedno odobrenje u memoriji za podešene upravljačke površine i vremenski prozor. Prvi odgovarajući dopušteni pokušaj troši ga. Briše se pri ponovnom učitavanju i nikad se ne sprema u sigurnosne kopije.",
          "privacyBody": "Javni podaci sadrže samo maskirane aliase i sigurnu aktivnost. PIN-ovi, sirovi UID-ovi, predlošci otisaka prstiju, tajne i odobrenja u izvođenju nikad se ovdje ne otkrivaju. Sve radnje i dalje provode pristup korisnika, dozvole, stanje alarma i provjere senzora."
        },
        "enrollmentHelp": "Pokrenite vođeni upis, predočite vjerodajnicu odabranom čitaču i slijedite odbrojavanje uživo i korake potvrde.",
        "userGroupSummary": "Vjerodajnica: {{count}} · aktivnih: {{active}}",
        "userGroupSummary_one": "Vjerodajnica: {{count}} · aktivnih: {{active}}",
        "userGroupSummary_few": "Vjerodajnice: {{count}} · aktivnih: {{active}}",
        "userGroupAttention": "Treba pažnju: {{count}}",
        "userGroupAttention_one": "Treba pažnju: {{count}}",
        "userGroupAttention_few": "Trebaju pažnju: {{count}}"
      },
      "profileAuth": {
        "setupRequired": "Potrebno postavljanje",
        "configured": "Podešeno",
        "allowed": "Dopušteno",
        "unlink": "Prekini vezu",
        "password": "Lozinka",
        "haUser": "Korisnik Home Assistanta",
        "linkHaUser": "Poveži HA korisnika",
        "pinLogin": "Prijava PIN-om",
        "resetPassword": "Poništi lozinku",
        "heading": "Prijava profila – {{name}}",
        "personalActivation": "Aktivacija osobnog telefona",
        "setupCodeTitle": "Jednokratni kod za postavljanje lozinke",
        "noLinks": "Nema povezanih korisnika Home Assistanta.",
        "adminApprovalRequired": "Potrebno odobrenje administratora",
        "personalRegistration": "Dopusti registraciju osobnog telefona",
        "setupCodeHelp": "Ovaj se kod prikazuje jednom i istječe za 15 minuta.",
        "personalRegistrationHelp": "Korisnik može aktivirati nove osobne telefone. Postojeći telefoni se ne opozivaju kada se ovo onemogući.",
        "haLinkWarning": "Svatko tko se može prijaviti na zajednički Home Assistant račun može automatski pristupiti ovom RUBISE profilu s odobrenog osobnog uređaja.",
        "passwordRequired": "Potrebna je lozinka aplikacije. Administratori se u aplikaciju ne mogu prijaviti svojim PIN-om alarma; poništite lozinku kako biste im dali jednokratni kod za postavljanje.",
        "open": "Prijava profila"
      },
      "absence": {
        "open": "Odsutan…",
        "manage": "Odsutnost…",
        "badge": "Odsutan",
        "badgeUntil": "Odsutan do {until}",
        "dialogTitle": "{name} je odsutan",
        "explain": "Označite nekoga kao Odsutnog dok je na putu, na primjer na putovanju. Sve se samo vraća kada odsutnost završi.",
        "effectAlerts": "Njihovi telefoni ne primaju obavijesti alarma.",
        "effectDeparture": "Odlazak telefona ih zanemaruje: njihova vlastita pravila odlaska miruju i nikada ne blokiraju niti odgađaju naoružavanje za ostale.",
        "effectSos": "SOS i upozorenja o prisili i dalje do njih stižu ako su primatelj SOS-a.",
        "effectApp": "I dalje mogu otvoriti aplikaciju, vidjeti alarm i koristiti svoj PIN.",
        "untilDate": "Do datuma i vremena",
        "until": "Odsutan do",
        "untilTurnedOff": "Dok netko ne završi",
        "pinHelp": "Za početak, promjenu ili završetak odsutnosti potreban je PIN administratora.",
        "pinRequired": "Unesite PIN administratora.",
        "untilInvalid": "Odaberite valjan datum i vrijeme.",
        "untilPast": "Završetak mora biti u budućnosti.",
        "noAdminWarning": "Svi administratori bili bi odsutni, pa nitko ne bi primao sigurnosna upozorenja poput neuspjelih pokušaja PIN-a.",
        "start": "Označi kao odsutnog",
        "update": "Spremi promjene",
        "end": "Završi odsutnost",
        "saveFailed": "Odsutnost nije mogla biti spremljena.",
        "badgeOnHold": "Odsutan · na čekanju",
        "householdOnHold": "Tada bi svi u kućanstvu bili označeni kao Odsutni, pa Odsutan prelazi na čekanje: upozorenja alarma i dalje stižu svima, uključujući njih, dok odsutnost jedne osobe ne završi. Za putovanje na koje odlaze svi, naoružajte Odsutan ili Odmor.",
        "householdUncovered": "Tada bi svi u kućanstvu bili označeni kao Odsutni, a zaštita kućanstva je isključena, pa nitko ne bi bio obaviješten ako se alarm oglasi. Za putovanje na koje odlaze svi, naoružajte Odsutan ili Odmor.",
        "onHoldNow": "Svi u kućanstvu označeni su kao Odsutni, pa je Odsutan na čekanju: upozorenja alarma stižu svima dok odsutnost jedne osobe ne završi.",
        "householdUncoveredNow": "Svi u kućanstvu označeni su kao Odsutni, a zaštita kućanstva je isključena: nitko neće biti obaviješten ako se alarm oglasi.",
        "safeguardTitle": "Odsutni članovi kućanstva",
        "safeguardExplain": "Odsutan se postavlja isključivo ručno. Zaštita kućanstva: ako su svi s telefonom ili ciljem obavijesti u RUBISE-u označeni kao Odsutni, Odsutan prelazi na čekanje i upozorenja alarma i dalje stižu svima. Za promjenu je potreban PIN administratora.",
        "safeguardOn": "Zaštita kućanstva uključena",
        "safeguardOff": "Zaštita kućanstva isključena",
        "safeguardTurnOn": "Uključi zaštitu kućanstva",
        "safeguardTurnOff": "Isključi zaštitu kućanstva",
        "safeguardOffWarning": "S isključenom zaštitom, ako označite sve kao Odsutne, nitko neće biti obaviješten ako se alarm oglasi."
      },
      "pinRule": "PIN ima od 4 do 10 znamenki.",
      "guestCannotDisarm": "Gost može naoružati, ali ne i razoružati. Odaberite Korisnik ako mora ulaziti dok je alarm uključen."
    },
    "modes": {
      "title": "Načini",
      "labels": {
        "disarmed": "Razoružano",
        "armed_home": "Naoružano – kod kuće",
        "armed_away": "Naoružano – odsutan",
        "armed_night": "Naoružano – noć",
        "armed_vacation": "Naoružano – odmor",
        "armed_custom_bypass": "Prilagođeno zaobilaženje",
        "triggered": "Okinut",
        "pending": "Na čekanju",
        "arming": "Naoružavanje",
        "arming_home": "Naoružavanje – kod kuće",
        "arming_away": "Naoružavanje – odsutan",
        "sos_triggered": "SOS / Prisila okinuta",
        "sos_cleared": "SOS / Prisila zatvorena"
      },
      "exitDelay": "Odgoda izlaza",
      "entryDelay": "Odgoda ulaza",
      "triggerDelay": "Odgoda okidanja",
      "enabled": "Način omogućen",
      "fields": {
        "modeLabel": "Oznaka načina",
        "modeLabelDescription": "Neobavezan prilagođeni naziv prikazan u panelu i Pametnoj kartici alarma. Ostavite prazno za prevedenu zadanu vrijednost odabranog jezika.",
        "triggerType": "Vrsta okidanja",
        "triggerTypeDescription": "Odmah okida odmah. Odgoda ulaza daje vam vremena da razoružate prije nego što se alarm oglasi.",
        "exitDelaySeconds": "Odgoda izlaza (sekunde)",
        "exitDelayDescription": "Vrijeme za odlazak prije nego što ovaj način postane naoružan.",
        "entryDelaySeconds": "Vrijeme za razoružavanje nakon što se okine zona s odgodom ulaza.",
        "triggerTimeoutSeconds": "Vremensko ograničenje okidanja (sekunde)",
        "triggerTimeoutDescription": "Koliko dugo alarm može ostati okinut prije automatskog poništavanja.",
        "autoResetAfterTimeout": "Automatsko poništavanje nakon isteka",
        "autoResetDescription": "Kada je isključeno, alarm ostaje okinut dok se ne razoruža.",
        "activeZonesAndDelays": "Aktivne zone",
        "excludedSensors": "Iznimke senzora",
        "excludedSensorsDescription": "Pojedinačne senzore isključite iz ovog načina samo kada odabir zona nije dovoljan.",
        "delay": "Odgoda",
        "delayMinusOne": "Koristi odgodu načina",
        "zoneDelayDescription": "Odaberite koje su zone zaštićene u ovom načinu.",
        "useTranslatedDefault": "Koristi prevedenu zadanu vrijednost"
      },
      "triggerTypes": {
        "instant": "Odmah",
        "entry": "Odgoda ulaza"
      },
      "delays": {
        "title": "Vrijeme",
        "edit": "Postavite vrijeme izlaza, vrijeme ulaza i trajanje alarma.",
        "exitDelay": "Odgoda izlaza",
        "entryDelay": "Odgoda ulaza",
        "triggerTimeout": "Vremensko ograničenje okidanja",
        "autoReset": "Automatsko poništavanje nakon isteka",
        "summary": "Izlaz: {exit} s · Ulaz: {entry} s · Vremensko ograničenje okidanja: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm ostaje okinut dok se ne razoruža.",
        "untilDisarmed": "Do razoružavanja"
      },
      "zoneDelays": {
        "title": "Odgode zona",
        "description": "Postavite različite odgode ulaza za pojedine zone.",
        "edit": "Uredi odgode zona",
        "useModeDefault": "Koristi odgodu načina",
        "instant": "Odmah",
        "custom": "Prilagođena odgoda",
        "customSeconds": "Prilagođena odgoda u sekundama",
        "inactive": "Nije aktivno",
        "summary": {
          "default": "Koristi odgodu načina",
          "instant": "Odmah",
          "custom": "Prilagođena odgoda: {seconds} s"
        },
        "validation": {
          "invalid": "Unesite prilagođenu odgodu u sekundama."
        },
        "sharedSensorHelp": "Kada senzor pripada više aktivnih zona, svaka zona koja ga sadrži mora mu dati istu učinkovitu odgodu. Uskladite te odgode zona prije spremanja načina."
      },
      "summary": {
        "modes": "Načini",
        "zonesUsed": "Korištene zone",
        "enabled": "Omogućeni načini",
        "customDelays": "Prilagođene odgode",
        "exceptions": "Iznimke senzora",
        "label": "Sažetak konfiguracije načina"
      },
      "sections": {
        "timing": "Vrijeme",
        "protection": "Zaštita",
        "zoneDelays": "Odgode zona",
        "identity": "Identitet načina",
        "exceptions": "Iznimke senzora",
        "impact": "Utjecaj konfiguracije",
        "identityHelp": "Postavite prikazanu oznaku i odaberite hoće li zaštićena aktivnost senzora okinuti alarm odmah ili pokrenuti odgodu ulaza.",
        "impactHelp": "Ove brojke opisuju potencijalno zaštićene senzore prema trenutnoj konfiguraciji. Stvarna dostupnost i uvjeti alarma ocjenjuju se kada se način koristi.",
        "notifications": "Obavijesti alarma",
        "notificationsHelp": "Odaberite razinu koja se koristi kada ovaj način okine alarm i za kasnije podsjetnike da je alarm još okinut. Odgoda ulaza i nepovezane obavijesti zadržavaju vlastita pravila."
      },
      "card": {
        "emptyZone": "Prazna zona",
        "sensorCount": "{{count}} senzora",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzora",
        "exceptionCount": "{{count}} iznimaka",
        "exceptionCount_one": "{{count}} iznimka",
        "exceptionCount_few": "{{count}} iznimke",
        "zoneCount": "{{count}} aktivnih zona",
        "zoneCount_one": "{{count}} aktivna zona",
        "zoneCount_few": "{{count}} aktivne zone",
        "customDelayCount": "{{count}} prilagođenih odgoda",
        "customDelayCount_one": "{{count}} prilagođena odgoda",
        "customDelayCount_few": "{{count}} prilagođene odgode",
        "noProtectedZones": "Nema zaštićenih zona",
        "activeExceptions": "Iznimke u aktivnim zonama",
        "includesUnassigned": "Uključuje nedodijeljene senzore",
        "potentiallyProtected": "Potencijalno zaštićeni senzori",
        "noSensorsConfigured": "Nema dostupnih senzora za iznimke specifične za način.",
        "redundantException": "Trenutno nije u aktivnoj zoni; zadržano za buduću konfiguraciju",
        "alwaysOnSensor": "U zoni Uvijek uključeno; uvijek aktivno",
        "activateZoneForDelay": "Aktivirajte zonu u odjeljku Zaštita prije postavljanja odgode za pojedinu zonu.",
        "noZonesConfigured": "Zone zaštite još nisu podešene. Stvorite zone prije nego što se oslonite na ovaj način.",
        "noProtectedZonesHelp": "Ovaj način trenutno nema aktivnih zona zaštite. Može se naoružati, ali ga obični senzori zona neće okinuti.",
        "unassignedWarning": "Nedodijeljeni senzori su uključeni. Novi ili neorganizirani senzori mogu utjecati na ovaj način dok se ne dodijele običnoj zoni."
      },
      "expand": "Proširi pojedinosti načina",
      "collapse": "Sažmi pojedinosti načina",
      "subtitle": "Usporedite i podesite kako svaki naoružani način štiti zone, upravlja vremenom i isključuje pojedinačne senzore.",
      "notificationSeverity": {
        "options": {
          "info": "Informacija",
          "warning": "Upozorenje",
          "critical": "Kritično",
          "emergency": "Hitno",
          "device_default": "Koristi zadano uređaja za obavijesti"
        },
        "cardSummary": "Obavijesti: {{severity}}",
        "label": "Razina obavijesti alarma",
        "help": {
          "info": "Koristi konfigurirano ponašanje Informacija svakog odredišta.",
          "warning": "Koristi konfigurirano ponašanje Upozorenje svakog odredišta.",
          "device_default": "Svako odredište koristi vlastiti zadani način obavijesti, osim ako ga Uređivač poruka izričito ne nadjača.",
          "emergency": "Koristi konfigurirano ponašanje Hitno svakog odredišta. To može uključiti najjaču podešenu obradu dostave.",
          "critical": "Koristi konfigurirano ponašanje Kritično svakog odredišta. Pregledajte postavke zvuka i nadjačavanja glasnoće prije nego što se oslonite na to."
        },
        "description": "Odnosi se na obavijesti Alarm se oglasio i podsjetnik da je alarm još okinut za događaje započete u ovom načinu. Izričito ponašanje dostave iz Uređivača poruka ima prednost."
      },
      "sharedZones": "Zajedničko za zone",
      "openSensors": {
        "title": "Otvorena vrata i prozori",
        "description": "Što RUBISE radi kada su vrata, prozor ili drugi kontakt otvoreni tijekom naoružavanja. Senzori pokreta se ne provjeravaju.",
        "promptLabel": "Kada naoružate iz Pametne kartice alarma",
        "prompt": {
          "confirm": "Pitaj za potvrdu",
          "confirmHelp": "Navedi otvorene senzore i naoružaj tek nakon što odaberete Ipak naoružaj.",
          "warn": "Naoružaj, zatim upozori",
          "warnHelp": "Naoružaj odmah i prikaži koji su senzori otvoreni."
        },
        "armedLabel": "Ako je senzor još otvoren kada se alarm naoružava",
        "armed": {
          "bypass": "Zaobiđi ga dok se ne zatvori",
          "bypassHelp": "Alarm se naoružava, šalje obavijest Naoružano s otvorenim senzorima i zanemaruje taj senzor dok se ne zatvori. Zatim štiti normalno.",
          "violation": "Tretiraj kao otvaranje",
          "violationHelp": "Otvoreni ulazni senzor pokreće odgodu ulaza, a otvoreni trenutni senzor okida alarm, kao da se upravo otvorio."
        },
        "unattendedNote": "Rasporedi, odlazak telefona, MQTT, NFC oznake te HomeKit ili Google ne mogu pitati, pa naoružavaju i upozore. Widgeti aplikacije i gumbi obavijesti također naoružavaju i upozore.",
        "allowedTitle": "Dopušteno otvoreno",
        "allowedDescription": "Kontakti koji smiju ostati otvoreni u ovom načinu, poput vrata spavaće sobe noću. Nikad se ne prijavljuju, a dok su otvoreni ostaju zaobiđeni dok se ne zatvore.",
        "notProtectedInMode": "nije zaštićeno u ovom načinu",
        "noContacts": "Nisu podešeni senzori vrata, prozora ili kontakata."
      }
    },
    "zones": {
      "title": "Zone",
      "addZone": "Dodaj zonu",
      "editZone": "Uredi zonu",
      "noZones": "Nema podešenih zona",
      "zoneName": "Naziv zone",
      "zoneNameRequired": "Naziv zone je obavezan",
      "options": {
        "title": "Ponašanje zone"
      },
      "alwaysOn": {
        "label": "Uvijek uključeno (24 sata)",
        "help": "Senzori u ovoj zoni odmah okidaju alarm u svakom stanju, uključujući Razoružano te tijekom odgode izlaza ili ulaza. Nijedan način ih ne može isključiti. Koristite za senzore plina, vode ili sabotaže koji moraju oglasiti sirenu.",
        "warning": "Alarm, sirene i Reakcije alarma oglasit će se danju i noću, uključujući i dok ste kod kuće i razoružani. Dodajte samo senzore koji uvijek moraju podići alarm.",
        "badge": "Uvijek uključeno",
        "impact": "Odmah u svakom stanju, uključujući Razoružano"
      },
      "confirmation": {
        "label": "Treba drugi senzor",
        "help": "Jedan senzor ne okida alarm. Unutar vremenskog prozora mora se okinuti i drugi senzor u ovoj zoni. Smanjuje lažne alarme zbog jednog neispravnog ili preosjetljivog senzora.",
        "notWithAlwaysOn": "Nije dostupno za zonu Uvijek uključeno, koja okida odmah.",
        "window": "Prozor potvrde",
        "note": "Jedno samostalno okidanje samo se bilježi u povijesti. Jedan kontakt vrata u ovoj zoni neće sam okinuti alarm.",
        "needsTwo": "Potvrda s dva senzora zahtijeva barem dva senzora u zoni.",
        "windowRange": "Prozor potvrde mora biti između 10 i 600 sekundi.",
        "badge": "Drugi senzor unutar {seconds} s"
      },
      "deleteZone": "Izbriši zonu",
      "sensorsInZone": "Senzori u ovoj zoni",
      "noSensorsDiscovered": "Još nije otkriven nijedan senzor",
      "assignedSensors": "Dodijeljeni senzori",
      "sensorCount": "{{count}} senzora",
      "sensorCount_one": "{{count}} senzor",
      "sensorCount_few": "{{count}} senzora",
      "unassignedDescription": "{{count}} senzora nije ni u jednoj zoni",
      "unassignedDescription_one": "{{count}} senzor nije ni u jednoj zoni",
      "unassignedDescription_few": "{{count}} senzora nije ni u jednoj zoni",
      "builtin": {
        "entrance": "Ulaz",
        "perimeter": "Obod",
        "interior": "Unutrašnjost",
        "unassigned": "Nedodijeljeno"
      },
      "summary": {
        "zones": "Zone",
        "empty": "Prazne zone",
        "assigned": "Dodijeljeni senzori",
        "unassigned": "Nedodijeljeni senzori",
        "label": "Sažetak konfiguracije zona"
      },
      "instant": "Odmah",
      "modeImpact": "Utjecaj na načine",
      "entryDelay": "Odgoda ulaza",
      "deleteDialog": {
        "title": "Izbriši zonu",
        "confirm": "Izbriši zonu",
        "delays": "Reference na prilagođene odgode",
        "sensors": "Senzori bez druge zone postaju nedodijeljeni",
        "modes": "Omogućeni načini koriste ovu zonu",
        "question": "Izbrisati {{zone}}? Pregledajte utjecaj prije nastavka.",
        "result": "Sami senzori ostaju. Senzor postaje nedodijeljen samo ako nema članstva u drugoj normalnoj zoni. Načini alarma i postavke vremena inače se ne mijenjaju."
      },
      "reviewModes": "Pregledaj načine",
      "customDelay": "prilagođeno {{seconds}} s",
      "zoneIdentity": "Identitet zone",
      "manageSensors": "Upravljaj senzorima",
      "assignSensors": "Dodijeli senzore",
      "modeCount": "{{count}} aktivnih načina",
      "modeCount_one": "{{count}} aktivan način",
      "modeCount_few": "{{count}} aktivna načina",
      "notUsedByModesShort": "Ne koristi se u načinima",
      "noSensors": "Nema dodijeljenih senzora",
      "expand": "Proširi pojedinosti zone",
      "entryDelayCount": "{{count}} s odgodom ulaza",
      "entryDelayCount_one": "{{count}} s odgodom ulaza",
      "entryDelayCount_few": "{{count}} s odgodom ulaza",
      "collapse": "Sažmi pojedinosti zone",
      "emptyState": {
        "title": "Stvorite svoju prvu zonu zaštite",
        "body": "Zone grupiraju senzore u područja koja naoružani načini mogu štititi. Dodajte zonu sada, zatim dodijelite otkrivene senzore."
      },
      "unassignedEmpty": "Svi otkriveni senzori su dodijeljeni",
      "notUsedByModes": "Ovu zonu ne koristi nijedan omogućeni način naoružavanja.",
      "unassignedHelp": "Novi senzori koji još nisu dodijeljeni pojavit će se ovdje.",
      "emptyZoneHelp": "Dodijelite senzore sada ili ostavite ovu zonu spremnu za buduće uređaje.",
      "modeImpactHelp": "Promjena članstva u zoni utječe na svaki omogućeni način koji štiti ovu zonu.",
      "sensorPickerHelp": "Odaberite senzore koje ova zona štiti. Senzor može pripadati više od jedne normalne zone.",
      "subtitle": "Organizirajte alarmne senzore u jasna područja zaštite i pregledajte kako svaka zona sudjeluje u naoružanim načinima.",
      "membershipWarning": "Promjena članstva utječe na omogućene načine koji koriste ovu zonu: {{count}}. Nakon spremanja pregledajte njihovu zaštitu.",
      "membershipWarning_one": "Promjena članstva utječe na {{count}} omogućen način koji koristi ovu zonu. Nakon spremanja pregledajte njegovu zaštitu.",
      "membershipWarning_few": "Promjena članstva utječe na {{count}} omogućena načina koja koriste ovu zonu. Nakon spremanja pregledajte njihovu zaštitu.",
      "unassignedWarning": "Ovi senzori nemaju zonu pa se računaju u svakom načinu naoružavanja. Odaberite zonu za svaki od njih.",
      "overlapReview": {
        "back": "Natrag",
        "memberships": "Zone: {{zones}}",
        "confirm": "Potvrdi zajedničko članstvo",
        "delayConflictTitle": "Uskladite odgode zona prije spremanja",
        "title": "Potvrdite zajedničko članstvo senzora",
        "modes": "Potencijalno zahvaćeni načini: {{modes}}",
        "delayConflict": "{{sensor}} ima proturječne učinkovite odgode u načinu {{mode}}: {{zones}}.",
        "body": "Ovi senzori već pripadaju drugoj normalnoj zoni. Pregledajte zajedničku zaštitu prije spremanja.",
        "warning": "Aktiviranje bilo koje zone koja sadrži zajednički senzor štiti taj fizički senzor. Jedan događaj ocjenjuje se samo jednom."
      },
      "alsoBelongsTo": "Pripada i: {{zones}}",
      "chooseZone": "Odaberite zonu",
      "elsewhere": {
        "updated": "Ova je zona upravo promijenjena drugdje. Te se promjene sada prikazuju i ovdje.",
        "conflict": "I ovo je promijenjeno drugdje: {{changes}}. Spremanjem zadržavate svoju verziju.",
        "deleted": "Ova je zona izbrisana drugdje. Zatvorite ovaj prozor za nastavak."
      },
      "alertOnlyMember": "Sada je samo upozorenje: obavještava, ali ne pokreće alarm. Označite ga da ga premjestite u ovu zonu.",
      "zoneNameTaken": "Zona s nazivom „{{name}}” već postoji. Odaberite drugi naziv."
    },
    "sensorTypes": {
      "door": "Vrata",
      "contact": "Kontakt",
      "window": "Prozor",
      "pir": "Kretanje (PIR)",
      "motion": "Kretanje",
      "rf": "RF signal",
      "remote": "Daljinski / tipka",
      "vibration": "Vibracija",
      "smoke": "Dim",
      "co": "Ugljikov monoksid",
      "water": "Voda",
      "unknown": "Nepoznato",
      "camera": "Kamera",
      "garage_door": "Garažna vrata",
      "garage": "Garažna vrata",
      "opening": "Otvor",
      "laser": "Laserska zraka",
      "glass_break": "Razbijanje stakla",
      "tamper": "Sabotaža",
      "gas": "Plin",
      "moisture": "Curenje vode",
      "leak": "Curenje vode",
      "occupancy": "Prisutnost u prostoru",
      "presence": "Prisutnost",
      "heat": "Toplina",
      "sound": "Zvuk",
      "safety": "Sigurnost"
    },
    "sensors": {
      "title": "Senzori",
      "managed": "Upravljani senzori",
      "unmanaged": "Neupravljani senzori",
      "integratedRfBridge": "Senzori integriranog RF Bridgea",
      "externalRfBridge": "Senzori kompatibilnosti vanjskog RF Bridgea",
      "external": "Vanjski senzori",
      "custom": "Prilagođeni senzori",
      "externalEventNormalization": "Normalizacija vanjskih događaja",
      "addSensor": "Dodaj senzor",
      "promoteToManaged": "Promoviraj u upravljano",
      "resetStats": "Poništi statistiku",
      "clearHistory": "Očisti povijest",
      "inject": "Ubaci",
      "reportStatistics": "Prijavi statistiku",
      "noCustomSensors": "Još nema prilagođenih senzora – dodajte jedan ispod ili će se ovdje pojaviti kada se promaknu.",
      "unmanagedDescription": "{{count}} ima povijest aktivnosti, ali nema upravljani zapis",
      "unmanagedDescription_one": "{{count}} ima povijest aktivnosti, ali nema upravljani zapis",
      "unmanagedDescription_few": "{{count}} imaju povijest aktivnosti, ali nemaju upravljani zapis",
      "unmanagedHelp": "imaju povijest aktivnosti, ali nemaju upravljani zapis",
      "unmanagedBadge": "Neupravljano",
      "lastSeen": "Zadnji put viđeno",
      "origins": {
        "integratedRfBridge": "Interni RF Bridge",
        "externalRfBridge": "Vanjski RF Bridge (kompatibilnost)",
        "external": "Vanjski"
      },
      "fields": {
        "sensorId": "ID senzora",
        "sensorIdHelp": "Samo mala slova, znamenke i podcrte",
        "sensorName": "Naziv senzora",
        "displayName": "Prikazani naziv",
        "stateOverride": "Nadjačavanje stanja (neobavezno)",
        "stateOverrideHelp": "npr. „open“ – ostavite prazno za automatsko prepoznavanje",
        "alarmStateOverride": "Nadjačavanje stanja alarma (neobavezno)",
        "alarmStateOverrideHelp": "Ostavite prazno za trenutno stanje alarma",
        "removeFromZones": "Ukloni iz zona",
        "removeFromZonesHelp": "Ukloni ovaj senzor iz svih podešenih alarmnih zona.",
        "removeFromHeatmap": "Ukloni s toplinske karte",
        "removeFromHeatmapHelp": "Sakrijte ovaj senzor s toplinske karte, a zadržite redovitu povijest aktivnosti.",
        "clearHistoryHelp": "Trajno izbrišite povijest aktivnosti ovog senzora i podatke toplinske karte/statistike.",
        "eventType": "Vrsta događaja",
        "maps": "Mapira",
        "label": "Oznaka",
        "haEventType": "Vrsta HA događaja",
        "mqttPerSensorTopic": "Tema stanja po senzoru",
        "mqttGenericSensorEvent": "Opća MQTT tema sensor_event",
        "mqttGenericSensorEventHelp": "Ovaj senzor sluša putem zajedničke MQTT teme sensor_event. Sadržaj mora uključivati ID ovog senzora.",
        "activeOpenPayloads": "Aktivni/otvoreni sadržaji",
        "inactiveClosedPayloads": "Neaktivni/zatvoreni sadržaji",
        "binarySensorEntityHelp": "U ovoj su verziji kao alarmni ulazi podržani samo entiteti binary_sensor.",
        "sensorType": "Vrsta senzora"
      },
      "bindings": {
        "entityBindings": "Povezivanja entiteta",
        "noBindings": "Nema povezivanja – senzor prima samo RF događaje",
        "addBinding": "Dodaj povezivanje",
        "addEntityBinding": "Dodaj povezivanje entiteta",
        "entityBinding": "Povezivanje entiteta",
        "rfBridgeEvent": "Događaj RF Bridgea",
        "manualOnly": "Samo ručno",
        "entityId": "ID entiteta",
        "activeStates": "Aktivna stanja (odvojena zarezom)",
        "activeStatesHelp": "Zadano: „on“",
        "kinds": {
          "ha_entity_state": "Povezivanje entiteta",
          "rf_bridge_event": "Događaj RF Bridgea",
          "manual": "Samo ručno",
          "mqtt_state": "MQTT tema stanja",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT tema stanja",
        "enableBinding": "Omogući povezivanje",
        "mqttHelp": "MQTT povezivanja pretvaraju postojeće poruke MQTT uređaja u događaje senzora Home Alarm.",
        "topic": "Tema",
        "topicHelp": "Zamjenski znakovi nisu podržani u verziji v1.1.",
        "payloadFormatText": "Tekstualni sadržaj",
        "payloadFormatJson": "JSON sadržaj",
        "qos": "QoS",
        "ignoreRetained": "Zanemari zadržane poruke",
        "ignoreRetainedHelp": "Preporučeno. Zadržane MQTT poruke obično ne bi trebale okidati alarme.",
        "retainedCanTriggerAlarm": "Zadržane poruke mogu okinuti alarm",
        "retainedCanTriggerAlarmHelp": "Omogućite samo ako razumijete rizik ponovno reproduciranih zadržanih stanja.",
        "openPayloads": "Sadržaji za otvoreno",
        "closedPayloads": "Sadržaji za zatvoreno",
        "activePayloads": "Sadržaji za aktivno",
        "inactivePayloads": "Sadržaji za neaktivno",
        "wetPayloads": "Sadržaji za mokro",
        "dryPayloads": "Sadržaji za suho",
        "detectedPayloads": "Sadržaji za otkriveno",
        "clearPayloads": "Sadržaji za mirno",
        "jsonSensorIdPath": "JSON putanja ID-a senzora",
        "jsonSensorIdPathHelp": "Putanja s točkama koja se koristi za zajedničke teme, na primjer payload.id",
        "jsonStatePath": "JSON putanja stanja",
        "jsonStatePathHelp": "Obavezno u JSON načinu, na primjer state ili payload.state",
        "jsonEventPath": "JSON putanja događaja",
        "jsonEventPathHelp": "Neobavezno. Nadjačava izvedeni događaj kada je prisutna.",
        "jsonNamePath": "JSON putanja naziva",
        "jsonNamePathHelp": "Neobavezno nadjačavanje prikazanog naziva samo za povijest/zapisnike.",
        "matchSensorId": "Podudaranje ID-a senzora",
        "matchSensorIdHelp": "Preporučeno za zajedničke JSON teme kako bi jedna tema mogla napajati više upravljanih senzora.",
        "retainedWarning": "Ne dopuštajte da zadržane poruke okidaju alarme osim ako izričito ne želite da ponovno reproducirano zadržano stanje uđe u alarmni cjevovod.",
        "validation": {
          "entityIdRequired": "ID entiteta je obavezan",
          "topicRequired": "Tema je obavezna",
          "wildcardsNotSupported": "MQTT zamjenski znakovi ovdje još nisu podržani",
          "invalidQos": "QoS mora biti 0, 1 ili 2",
          "payloadMappingRequired": "Dodajte barem jedno mapiranje sadržaja za tekstualni način",
          "jsonStatePathRequired": "JSON putanja stanja je obavezna",
          "payloadMappingOverlap": "Ista normalizirana vrijednost ne može istodobno značiti aktivno i neaktivno: {{values}}",
          "invalidNumber": "Unesite cijeli broj od 0 do {{max}}."
        },
        "editBinding": "Uredi povezivanje",
        "normalization": "Normalizacija sadržaja",
        "trimWhitespace": "Obreži okolni razmak",
        "trimWhitespaceHelp": "Uklanja razmake, tabulatore i završetke redaka prije podudaranja.",
        "normalizeLineEndings": "Normaliziraj završetke redaka",
        "normalizeLineEndingsHelp": "Dosljedno tretira završetke redaka sustava Windows i Unix.",
        "caseSensitive": "Podudaranje s razlikovanjem velikih i malih slova",
        "caseSensitiveHelp": "Kada je omogućeno, ON i on su različiti sadržaji.",
        "stripSurroundingQuotes": "Ukloni okolne navodnike koji se podudaraju",
        "stripSurroundingQuotesHelp": "Napredna opcija kompatibilnosti za uređaje koji uključuju doslovne navodnike.",
        "unknownPayloadPolicy": "Ponašanje za nepoznat sadržaj",
        "rejectKeepState": "Odbij i zadrži trenutno stanje senzora",
        "removeKeepsSensor": "Uklanjanje povezivanja zadržava upravljani senzor i rezervira njegov ID senzora. Koristite Izbriši senzor za uklanjanje senzora i oslobađanje njegova ID-a.",
        "autoClearSeconds": "Vrati u mirno nakon (sekunde)",
        "burstAndHealth": "Ponavljanja i nadzor",
        "retriggerSeconds": "Prozor ponavljanja (sekunde)",
        "supervisionHours": "Prijavi nestanak nakon (sati)",
        "presetHealth": "Vodeno postavljanje također podešava: {{fields}}.",
        "supervisionHoursHelp": "Označi senzor kao tihi i obavijesti kada ništa ne stigne toliko dugo. 0 ili prazno isključuje.",
        "autoClearSecondsHelp": "Za senzore koji javljaju samo kada se okinu: vrati se u mirno nakon ovog vremena. Zanemaruje se kada senzor sam javlja vrijednost za mirno.",
        "retriggerSecondsHelp": "Ponavljanja iste aktivne poruke unutar ovog prozora broje se kao jedan događaj. Korisno za RF senzore koji svoj kod šalju više puta.",
        "entityMissing": "Home Assistant nema entitet pod nazivom {{entity}}. Provjerite je li točno napisan. Dok ne postoji, ovaj senzor ništa ne štiti."
      },
      "dialogs": {
        "injectEvent": "Ubaci događaj",
        "injectHelp": "Ručno ubacuje događaj senzora u alarmni cjevovod kao da se senzor okinuo.",
        "resetStatsHelp": "Ovo poništava analitičke podatke za {{name}}. Povijest aktivnosti ostaje netaknuta i može se pregledavati.",
        "clearHistoryWarning": "Ovo trajno briše sve zapise dnevnika aktivnosti za ovaj senzor za sve datume. To se ne može poništiti. Statistika će se također poništiti.",
        "clearHistoryCannotUndo": "Ovo trajno briše sve zapise dnevnika aktivnosti za ovaj senzor za sve datume. To se ne može poništiti.",
        "typeSensorNameToConfirm": "Upišite naziv senzora za potvrdu",
        "deleteSensor": "Izbriši senzor",
        "deleteWarning": "Uklanja upravljani zapis za {{name}}. Povijest aktivnosti se čuva osim ako je izričito ne očistite u nastavku."
      },
      "actions": {
        "injecting": "Ubacivanje...",
        "clearAllHistory": "Očisti svu povijest",
        "addMqttSensor": "Dodaj MQTT senzor",
        "addCustomSensor": "Dodaj prilagođeni senzor",
        "addHaEntitySensor": "Dodaj senzor entiteta HA",
        "addFromDevices": "Dodaj iz Uređaja",
        "openRfBridge": "Otvori RF Bridge",
        "promoteToMqtt": "Promoviraj u MQTT",
        "promoteToCustom": "Promoviraj u prilagođeni",
        "promoteToHaEntity": "Promoviraj u entitet HA",
        "configureMqttBinding": "Podesi MQTT povezivanje",
        "configureEntityBinding": "Podesi povezivanje entiteta",
        "injectAccepted": "Događaj senzora prihvaćen za obradu."
      },
      "validation": {
        "sensorIdRequired": "ID senzora je obavezan",
        "sensorIdFormat": "ID mora sadržavati samo mala slova, znamenke ili podcrte",
        "sensorNameRequired": "Naziv senzora je obavezan",
        "sensorIdExists": "Senzor s ovim ID-om već postoji",
        "injectFailed": "Ubacivanje nije uspjelo",
        "nameDoesNotMatch": "Naziv se ne podudara – upišite naziv senzora točno za potvrdu",
        "nameDoesNotMatchClearHistory": "Naziv se ne podudara – upišite naziv senzora točno za čišćenje povijesti",
        "labelRequired": "Oznaka je obavezna",
        "eventTypeRequired": "Vrsta događaja je obavezna",
        "sensorIdMappingRequired": "Mapiranje polja sensor_id je obavezno – sustav mora prepoznati senzor",
        "binarySensorRequired": "Za alarmne ulaze koristite entitet binary_sensor"
      },
      "externalEventHelp": "Mapirajte prilagođene vrste HA događaja u alarmni cjevovod određivanjem koja dolazna polja događaja odgovaraju sensor_id, nazivu, vrsti i stanju. Nemapirana polja koriste sigurne zamjene.",
      "noExternalEventSources": "Nema podešenih vanjskih izvora događaja.",
      "externalSources": {
        "notes": {
          "sensorId": "Identificira senzor",
          "sensorName": "Prazno koristi ID senzora",
          "state": "Na primjer motion ili open; može biti prazno",
          "time": "Prazno koristi trenutačno vrijeme",
          "unused": "Sprema se s događajem, ali ga alarm ne koristi"
        },
        "add": "Dodaj vanjski izvor događaja",
        "edit": "Uredi vanjski izvor događaja"
      },
      "sections": {
        "integratedRfBridge": "Senzori integriranog RF Bridgea",
        "integratedRfBridgeDesc": "Senzori u vlasništvu integriranog RF Bridge toka uparivanja i uvoza.",
        "mqtt": "MQTT senzori",
        "mqttDesc": "Senzori koje pokreću opći MQTT sadržaji sensor_event ili povezivanja tema stanja pojedinih senzora.",
        "haEntity": "Senzori entiteta HA",
        "haEntityDesc": "Entiteti binary_sensor Home Assistanta povezani kao alarmni ulazi.",
        "custom": "Prilagođeni senzori",
        "customDesc": "Ručni, rezervirani, testni senzori ili senzori vanjskih integracija koji ne pripadaju namjenskom upravitelju izvora.",
        "unmanaged": "Neupravljani senzori",
        "unmanagedDesc": "Senzori s poviješću aktivnosti, ali bez upravljanog zapisa.",
        "externalNormalization": "Normalizacija vanjskih događaja",
        "externalNormalizationDesc": "Mapirajte prilagođene vrste događaja Home Assistanta u alarmni cjevovod određivanjem koja dolazna polja događaja odgovaraju ID-u senzora, nazivu, vrsti, stanju i događaju."
      },
      "empty": {
        "noRfBridgeSensors": "Nema senzora integriranog RF Bridgea. Uparite ili uvezite senzore s kartice RF Bridge.",
        "noMqttSensors": "Još nema MQTT senzora.",
        "noHaEntitySensors": "Nema senzora entiteta HA. Dodajte jedan iz Uređaji -> Alarmni ulazi.",
        "noCustomSensors": "Još nema prilagođenih senzora."
      },
      "warnings": {
        "rfBridgeDisabled": "Integrirani RF Bridge je onemogućen. Postojeći RF senzori ostaju dostupni za povijest, zone i postavke, ali je RF prijem uživo onemogućen.",
        "mqttDisabled": "MQTT most je onemogućen. Postojeći MQTT senzori su pohranjeni, ali neće primati MQTT ažuriranja."
      },
      "details": {
        "genericMqttSensorEvent": "Opći MQTT izvor sensor_event",
        "entity": "Entitet",
        "rfBridgeBinding": "Povezivanje RF Bridgea",
        "sourceHint": "Izvor",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "Entitet HA izložen",
        "internalOnly": "Samo interno"
      },
      "delete": {
        "title": "Izbriši senzor",
        "description": "Trajno izbrišite {{name}} ({{id}}) i sva njegova aktivna povezivanja.",
        "dependencies": "Zahvaćena aktivna konfiguracija",
        "bindingsRemoved": "Povezivanja koja će biti uklonjena: {{count}}.",
        "bindingsRemoved_one": "Povezivanje koje će biti uklonjeno: {{count}}.",
        "bindingsRemoved_few": "Povezivanja koja će biti uklonjena: {{count}}.",
        "membershipsRemoved": "Članstava u zonama ili načinima koja će biti uklonjena: {{count}}.",
        "membershipsRemoved_one": "Članstvo u zoni ili načinu koje će biti uklonjeno: {{count}}.",
        "membershipsRemoved_few": "Članstva u zonama ili načinima koja će biti uklonjena: {{count}}.",
        "rulesDisabled": "Pravila Upozorenja senzora ili recepata koja će biti onemogućena: {{count}}.",
        "rulesDisabled_one": "Pravilo Upozorenja senzora ili recepta koje će biti onemogućeno: {{count}}.",
        "rulesDisabled_few": "Pravila Upozorenja senzora ili recepata koja će biti onemogućena: {{count}}.",
        "historyPreserved": "Povijesna aktivnost i analitika ostaju čitljive.",
        "releaseId": "ID senzora {{id}} postat će dostupan za trenutnu ponovnu upotrebu.",
        "confirm": "Izbriši senzor",
        "success": "{{name}} je izbrisan. ID {{id}} sada je dostupan.",
        "failed": "Senzor nije mogao biti izbrisan.",
        "instanceMismatch": "Ovaj senzor promijenjen je nakon otvaranja dijaloga. Osvježite prije brisanja.",
        "idNowAvailable": "ID {{id}} sada je dostupan."
      },
      "help": {
        "openAria": "Otvori pomoć za Senzore",
        "links": {
          "custom": "Kako funkcioniraju prilagođeni senzori",
          "ha": "Kako funkcioniraju senzori entiteta Home Assistanta",
          "rf": "Kako funkcionira vlasništvo RF senzora",
          "mqtt": "Kako funkcioniraju MQTT povezivanja senzora",
          "unmanaged": "Pregledajte neupravljane izvore aktivnosti",
          "externalEvents": "Kako funkcionira normalizacija vanjskih događaja"
        },
        "panelDescription": "Upravljajte identitetom senzora, povezivanjima izvora, sudjelovanjem u alarmu i dijagnostikom za RF, MQTT, Home Assistant i prilagođene integracije."
      },
      "modern": {
        "summary": {
          "disabled": "Onemogućeno",
          "enabled": "Omogućeno",
          "unassigned": "Nedodijeljeno",
          "alertOnly": "Samo upozorenja",
          "label": "Sažetak senzora",
          "attention": "Trebaju pažnju",
          "total": "Upravljani senzori"
        },
        "status": {
          "disabled": "Onemogućeno",
          "enabled": "Omogućeno",
          "alert_only": "Samo upozorenja",
          "unassigned": "Nedodijeljeno",
          "all": "Svi statusi",
          "needs_attention": "Treba pažnju"
        },
        "filters": {
          "all": "Sve",
          "custom": "Prilagođeno",
          "unmanaged": "Neupravljano",
          "event_mappings": "Mapiranja događaja",
          "source": "Filtriraj po izvoru",
          "status": "Filtriraj po statusu",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zona",
          "origin": "Podrijetlo",
          "policy": "Pravilo",
          "currentState": "Trenutno stanje",
          "bindingHealth": "Zdravlje povezivanja",
          "activeModes": "Aktivno u načinima",
          "sourceBinding": "Izvor i povezivanje",
          "participation": "Sudjelovanje u alarmu",
          "zoneModes": "Utjecaj na zone i načine",
          "identity": "Identitet i sudjelovanje",
          "normalPolicy": "Normalno sudjelovanje u alarmu",
          "bindings": "Povezivanja"
        },
        "title": "Senzori",
        "actions": {
          "configure": "Podesi",
          "openRf": "Otvori RF Bridge",
          "openMqtt": "Otvori MQTT upravitelj",
          "openZones": "Otvori Zone",
          "openModes": "Otvori Načine",
          "addMapping": "Dodaj mapiranje",
          "openAlerts": "Otvori Upozorenja senzora",
          "more": "Više radnji senzora",
          "expand": "Proširi pojedinosti senzora",
          "collapse": "Sažmi pojedinosti senzora",
          "splitCameraChannel": "Odvoji senzor",
          "channelSplit": "Detekcija je premještena na vlastiti senzor. Dodijelite njegovu zonu u Zonama."
        },
        "addSensor": "Dodaj senzor",
        "badges": {
          "alertOnly": "Samo upozorenja",
          "unassigned": "Nedodijeljeno"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT senzori",
            "description": "Senzori koje pokreću opći MQTT događaji ili povezivanja tema stanja."
          },
          "custom": {
            "title": "Prilagođeni senzori",
            "description": "Ručni senzori i senzori vanjskih integracija kojima izravno upravlja RUBISE."
          },
          "unmanaged": {
            "title": "Neupravljani senzori",
            "description": "Zapisi aktivnosti koji još nemaju identitet upravljanog senzora."
          },
          "attention": "{{count}} treba pažnju",
          "attention_one": "{{count}} treba pažnju",
          "attention_few": "{{count}} trebaju pažnju",
          "ha_entity": {
            "title": "Senzori entiteta Home Assistanta",
            "description": "Entiteti Home Assistanta povezani kao alarmni ulazi."
          },
          "integrated_rf_bridge": {
            "title": "Senzori integriranog RF Bridgea",
            "description": "Upareni senzori u vlasništvu integriranog RF Bridgea."
          },
          "event_mappings": {
            "title": "Normalizacija vanjskih događaja",
            "description": "Mapiranja koja pretvaraju prilagođene događaje Home Assistanta u normaliziranu aktivnost senzora."
          },
          "count": "{{count}} stavki",
          "count_one": "{{count}} stavka",
          "count_few": "{{count}} stavke",
          "camera": {
            "title": "Senzori kamera",
            "description": "Detekcije kamera kojima se upravlja putem središnjeg cjevovoda senzora."
          }
        },
        "addFromHa": "Dodaj iz Home Assistanta",
        "pairRf": "Upari RF senzor",
        "search": "Traži senzore",
        "addMqtt": "Dodaj MQTT senzor",
        "health": {
          "healthy": "Povezivanje ispravno",
          "available": "Entitet dostupan",
          "sourceUnavailable": "Izvor nedostupan",
          "manual": "Nema automatskog povezivanja",
          "missingBinding": "Nedostaje potrebno povezivanje",
          "deviceIssue": "Uređaj treba pažnju"
        },
        "addCustom": "Dodaj prilagođeni senzor",
        "lastActivity": "Zadnja aktivnost: {{value}}",
        "empty": {
          "noMatchesTitle": "Nema odgovarajućih senzora",
          "noMappings": "Nijedno mapiranje vanjskih događaja ne odgovara trenutnim filtrima.",
          "noUnmanaged": "Nijedan zapis neupravljane aktivnosti ne odgovara trenutnim filtrima.",
          "noMatches": "Promijenite pretraživanje ili filtre, ili dodajte senzor za ovaj izvor."
        },
        "subtitle": "Upravljajte identitetom senzora, povezivanjima izvora, sudjelovanjem u alarmu, zonama, aktivnošću i dijagnostikom."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zone",
          "sensors": "Senzori",
          "phases": "Faze testa",
          "name": "Naziv sesije",
          "duration": "Trajanje sesije",
          "namePlaceholder": "Test instalacije",
          "noMode": "Bez referentnog načina",
          "session": "Postavljanje testne sesije",
          "mode": "Referentni način naoružavanja",
          "acknowledge": "Razumijem da je ovo sjenoviti test i da stvarni alarm ostaje razoružan.",
          "readers": "Čitači vjerodajnica",
          "notificationTarget": "Cilj obavijesti",
          "credentials": "Vjerodajnice i čitači",
          "actionTargets": "Ciljevi radnji i sirena",
          "outputs": "Obavijesti i izlazi",
          "credentialsHelp": "Odaberite stvarne vjerodajnice i čitače koji se mogu predočiti tijekom sjenovite sesije.",
          "outputsHelp": "Odaberite neobavezne ciljeve obavijesti i izlaza. Obavijesti koriste uobičajeni kanal dostave. Odabrani izlaz izvršava se tek nakon izričite potvrde i autorizacije PIN-om administratora.",
          "sessionType": "Vrsta sesije",
          "presets": "Brzi predlošci testa"
        },
        "metrics": {
          "passed": "Prošlo",
          "attention": "Treba pažnju",
          "total": "Odabrano",
          "progress": "Napredak",
          "credentials": "Uočene vjerodajnice"
        },
        "actions": {
          "pause": "Pauziraj",
          "resume": "Nastavi",
          "start": "Pokreni test",
          "finish": "Završi test",
          "sessions": "Testne sesije",
          "run": "Pokreni vođeni test",
          "needsReview": "Treba pregled",
          "retest": "Ponovi test",
          "inaccessible": "Označi kao nedostupno",
          "skip": "Preskoči",
          "sendNotification": "Pošalji testnu obavijest",
          "testOutput": "Pokreni fokusirani test",
          "adminPin": "PIN administratora",
          "liveTitle": "Fokusirani test izlaza uživo",
          "rehearseDelays": "Pokreni sjenovitu probu odgoda",
          "none": "Za ovu sesiju nije odabran nijedan cilj radnje ili sirene.",
          "confirmOutput": "Pokrenuti fokusirani test uživo za {target}? Odabrani uređaj može se uključiti, oglasiti ili pomaknuti. Stanje alarma neće se promijeniti.",
          "liveWarning": "Ovaj neobavezni test može naoružati odabrani uređaj. Zahtijeva izričitu potvrdu i PIN administratora. Nikad ne naoružava niti razoružava RUBISE."
        },
        "tabs": {
          "reports": "Izvješća",
          "session": "Testna sesija"
        },
        "phases": {
          "delays": "Pregled odgoda",
          "review": "Završni pregled",
          "credentials": "Test vjerodajnica",
          "walk_test": "Test obilaska senzora",
          "notifications": "Pregled obavijesti",
          "actions": "Pregled radnji i izlaza"
        },
        "events": "Uočeni događaji",
        "session": {
          "expires": "Sesija ističe {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Nije bilo moguće sigurno doći do njega tijekom ove sesije.",
          "reviewed": "Pregledano u sjenovitom načinu; još može biti potrebna kontrolirana potvrda uživo."
        },
        "waiting": "Čeka se aktivnost fizičkog senzora...",
        "reports": {
          "empty": "Još nema izvješća vođenih testova.",
          "json": "Preuzmi JSON",
          "csv": "Preuzmi CSV"
        },
        "shadow": {
          "title": "Sjenoviti test: stvarni alarm ostaje razoružan",
          "body": "Odabrani fizički senzor i događaji vjerodajnica uočavaju se bez pokretanja odgode ulaza, okidanja alarma, izvršavanja recepata ili upravljanja hardverom."
        },
        "notReady": "Test se ne može pokrenuti dok provjere spremnosti ne prođu.",
        "errors": {
          "acknowledge": "Prije pokretanja potvrdite sigurnosno ograničenje sjenovitog testa.",
          "popupBlocked": "Preglednik je blokirao prozor za ispis. Dopustite skočne prozore za Home Assistant i pokušajte ponovno."
        },
        "phaseHelp": {
          "review": "Potvrdite rezultate, ograničenja i daljnji rad prije dovršetka izvješća.",
          "delays": "Pregledajte vrijeme ulaza i izlaza odabranog načina bez pokretanja stvarnog odbrojavanja.",
          "actions": "Pregledajte izlaze sirena, releja, MQTT-a, ESPHomea i recepata. Ova sjenovita sesija ih ne aktivira.",
          "notifications": "Pregledajte usmjeravanje i koristite postojeći kontrolirani test obavijesti kada je potrebna provjera dostave.",
          "credentials": "Predočite odobrene vjerodajnice na njihovim uobičajenim čitačima. Očitanje se uočava, ali se ne izvršava nikakva radnja alarma.",
          "walk_test": "Aktivirajte svaki odabrani fizički senzor. Kontakti se moraju otvoriti i zatvoriti; senzori pokreta trebaju jednu aktivaciju."
        },
        "subtitle": "Provjerite senzore, vjerodajnice, odgode, obavijesti i izlaze u kontroliranoj sjenovitoj sesiji.",
        "status": {
          "passed": "Prošlo",
          "needs_review": "Treba pregled",
          "skipped": "Preskočeno",
          "active": "Aktivno",
          "paused": "Pauzirano",
          "cancelled": "Otkazano",
          "expired": "Isteklo",
          "failed": "Neuspjelo",
          "unavailable": "Nedostupno",
          "denied": "Odbijeno",
          "waiting": "Čeka se",
          "starting": "Pokretanje",
          "completed": "Dovršeno",
          "recognized": "Prepoznato",
          "in_progress": "U tijeku",
          "inaccessible": "Nedostupno",
          "idle": "Ne radi"
        },
        "event": {
          "pause": "Test pauziran",
          "start": "Test pokrenut",
          "resume": "Test nastavljen",
          "finish": "Test završen",
          "cancel": "Test otkazan",
          "skip": "Senzor preskočen",
          "phase_result": "Rezultat faze zabilježen",
          "retest_sensor": "Ponovni test senzora pokrenut",
          "sensor_observed": "Fizički senzor uočen",
          "needs_review": "Senzor označen za pregled",
          "observation_ignored": "Nesigurno opažanje zanemareno",
          "inaccessible": "Senzor označen kao nedostupan",
          "out_of_scope_sensor_observed": "Senzor izvan opsega uočen na siguran način",
          "credential_observed": "Vjerodajnica uočena"
        },
        "unknownReader": "Nepoznat čitač",
        "confirm": {
          "finish": "Završiti ovaj vođeni test i izraditi njegovo izvješće?",
          "cancel": "Otkazati ovaj vođeni test? Već prikupljena opažanja ostat će u njegovu izvješću.",
          "finishIncomplete": "Odabranih senzora koji još nisu dovršeni: {{count}}. Završiti test i zabilježiti ih kao one koji trebaju pažnju?",
          "finishIncomplete_one": "Odabrani senzor koji još nije dovršen: {{count}}. Završiti test i zabilježiti ga kao onaj koji treba pažnju?",
          "finishIncomplete_few": "Odabrana senzora koja još nisu dovršena: {{count}}. Završiti test i zabilježiti ih kao ona koja trebaju pažnju?"
        },
        "credentials": {
          "waiting": "Predočite stvarnu vjerodajnicu na podešenom čitaču. Prepoznavanje se bilježi, ali se nikakva radnja alarma neće izvršiti."
        },
        "title": "Vođeni test alarma",
        "presets": {
          "credentials": "Vjerodajnice i čitači",
          "full_installation": "Cijela instalacija",
          "sensors": "Svi alarmni senzori",
          "notifications": "Samo obavijesti",
          "actions": "Samo sirene i radnje"
        },
        "sessionTypes": {
          "selected_sensors": "Odabrani senzori",
          "selected_zones": "Odabrane zone",
          "full_installation": "Cijela instalacija",
          "failed_items_retest": "Ponovi test neuspjelih stavki",
          "post_maintenance": "Provjera nakon održavanja"
        },
        "delays": {
          "exit": "Odgoda izlaza",
          "entry": "Odgoda ulaza",
          "trigger": "Odgoda okidanja",
          "mode": "Referentni način",
          "noMode": "Odaberite referentni način pri izradi sesije kako biste uvježbali njegovu konfiguraciju vremena."
        },
        "readiness": {
          "warningTitle": "Upozorenje o spremnosti",
          "session_already_active": "Sesija vođenog testa već je aktivna.",
          "alarm_not_disarmed": "Razoružajte alarm prije pokretanja vođenog testa.",
          "system_restore_active": "Pričekajte da se završi operacija vraćanja sustava.",
          "rf_pairing_active": "RF uparivanje je aktivno i može utjecati na uočavanje senzora.",
          "sos_incident_active": "Riješite aktivni SOS događaj ili događaj prisile prije testiranja.",
          "alarm_transition_or_incident_active": "Pričekajte da se završi aktivni prijelaz alarma ili događaj.",
          "credential_enrollment_active": "Upis vjerodajnice je aktivan i može utjecati na uočavanje vjerodajnica."
        },
        "notifications": {
          "none": "Za ovu sesiju nije odabran nijedan cilj obavijesti."
        }
      },
      "mqttHealth": {
        "turnOn": "Uključi",
        "online": "Na mreži",
        "offline": "Izvan mreže",
        "silent": "Tih",
        "tamper": "Sabotaža",
        "connection": "Veza",
        "unknown": "Nepoznato",
        "batteryLabel": "Baterija",
        "refresh": "Osvježi",
        "signal": "Signal",
        "lastMessage": "Zadnja poruka",
        "state": "Stanje: {{value}}",
        "title": "MQTT uređaj",
        "recent": "Nedavne poruke",
        "battery": "Baterija {{value}} %",
        "subscribed": "Sluša temu",
        "batteryLow": "Slaba baterija {{value}} %",
        "importZigbee2mqtt": "Uvezi iz Zigbee2MQTT",
        "notReported": "Uređaj nije javio",
        "listenFailed": "Slušanje nije moglo započeti.",
        "listen": "Slušaj sljedeću poruku",
        "listening": "Slušanje 2 minute. Okinite senzor sada.",
        "noRecent": "Nema nedavnih poruka. Upotrijebite Slušaj, zatim okinite senzor.",
        "inputOff": "Ulaz MQTT senzora je isključen. MQTT senzori se zanemaruju dok se ne uključi."
      }
    },
    "sensorAlerts": {
      "title": "Upozorenja senzora",
      "rules": "Pravila",
      "addRule": "Dodaj pravilo",
      "enable": "Omogući upozorenja senzora",
      "enableDescription": "Šalji obavijesti kada se pojedinačni senzori okinu izvan alarma",
      "noRules": "Nisu podešena pravila. Dodajte pravilo da biste primali upozorenja pojedinačnih senzora.",
      "addRuleDialog": "Dodaj pravilo upozorenja senzora",
      "editRuleDialog": "Uredi pravilo upozorenja senzora",
      "deleteRule": "Izbriši pravilo",
      "monitoring": {
        "title": "Upozorenja binarnih senzora Home Assistanta",
        "description": "Upozorenja binarnih senzora Home Assistanta obavještavaju vas kada odabrani senzori otkriju aktivnost, čak i kada je alarm razoružan. Ne okidaju alarm niti mijenjaju njegovo stanje.",
        "notAlarm": "Upozorenja binarnih senzora Home Assistanta neovisna su o naoružavanju alarma. Šalju obavijesti i događaje, ali ne okidaju alarm."
      },
      "tabs": {
        "rules": "Pravila",
        "active": "Nedavna upozorenja",
        "settings": "Postavke"
      },
      "actions": {
        "addRule": "Dodaj pravilo upozorenja",
        "addMonitoringAlert": "Dodaj upozorenje binarnog senzora Home Assistanta",
        "addRuleShort": "Dodaj pravilo",
        "test": "Testiraj",
        "edit": "Uredi",
        "delete": "Izbriši",
        "acknowledge": "Potvrdi",
        "mute": "Utišaj 1 sat",
        "muteUntilCleared": "Utišaj dok se ne očisti",
        "save": "Spremi",
        "cancel": "Odustani",
        "createAlert": "Stvori upozorenje",
        "selectSensors": "Odaberi senzore",
        "selectZones": "Odaberi zone",
        "selectTargets": "Odaberi ciljeve",
        "advancedSettings": "Napredne postavke",
        "saveSelection": "Spremi odabir",
        "saveTargets": "Spremi ciljeve",
        "saveAdvanced": "Spremi napredne postavke",
        "addSensorAlert": "Dodaj pravilo upozorenja",
        "refreshHelp": "Ponovno učitaj pravila Upozorenja senzora i stanje nedavnih upozorenja"
      },
      "dialog": {
        "addTitle": "Dodaj Upozorenje senzora",
        "editTitle": "Uredi Upozorenje senzora",
        "subtitle": "Pošalji obavijest kada odabrani senzori ili zone postanu aktivni. Ovo neće okinuti alarm.",
        "selectSensorsTitle": "Odaberi senzore",
        "selectTargetsTitle": "Odaberi ciljeve obavijesti",
        "advancedTitle": "Napredne postavke",
        "selectMonitoringSensorsTitle": "Odaberi senzore za nadzor"
      },
      "alertTypes": {
        "default": {
          "title": "Zadano – bilo koja aktivnost senzora",
          "description": "Obavijesti kada se odabrani senzori promijene ili postanu aktivni."
        },
        "activity": {
          "title": "Otkrivena aktivnost",
          "description": "Za senzore kretanja, prisutnosti u prostoru, vibracije, prisutnosti i zvuka."
        },
        "opened": {
          "title": "Vrata/prozor otvoreni",
          "description": "Za vrata, prozore, kapije, garažna vrata i senzore poštanskog sandučića."
        },
        "leftOpen": {
          "title": "Ostavljeno otvoreno",
          "description": "Obavijesti ako vrata, prozor, kapija ili garažna vrata predugo ostanu otvorena."
        },
        "safety": {
          "title": "Otkrivena opasnost",
          "description": "Za senzore curenja vode, dima, CO, plina, topline i sigurnosti."
        },
        "deviceHealth": {
          "title": "Uređaj treba pažnju",
          "description": "Za senzore s praznom baterijom, sabotažom, problemom, nedostupne ili zastarjele senzore."
        },
        "unavailable": {
          "title": "Senzor nedostupan",
          "description": "Obavijesti ako odabrani senzori ostanu nedostupni."
        },
        "silent": {
          "title": "Senzor predugo šuti",
          "description": "Obavijesti ako se odabrani senzori predugo nisu javili."
        },
        "custom": {
          "title": "Prilagođeno binarno upozorenje",
          "description": "Ručno odaberite ponašanje okidanja."
        }
      },
      "steps": {
        "template": "Odaberi predložak"
      },
      "fields": {
        "ruleName": "Naziv pravila",
        "sensors": "Senzori",
        "targets": "Ciljevi",
        "zones": "Zone",
        "eventTypes": "Vrste događaja",
        "onlySpecificModes": "Samo u određenim načinima",
        "notifyGroups": "Obavijesti skupine",
        "notifySpecificDevices": "Obavijesti određene uređaje",
        "cooldown": "Stanka",
        "cooldownSeconds": "Stanka (sekunde)",
        "ruleEnabled": "Pravilo omogućeno",
        "sensor": "Senzor",
        "trigger": "Okidač",
        "duration": "Trajanje (sekunde)",
        "noActivityDuration": "Trajanje bez aktivnosti (sekunde)",
        "notificationGroups": "Skupine obavijesti",
        "repeat": "Ponavljaj obavijesti",
        "repeatInterval": "Interval ponavljanja",
        "notifyOnClear": "Obavijesti kada se očisti",
        "title": "Naziv upozorenja",
        "message": "Prilagođena poruka",
        "messagePreview": "Pretpregled poruke",
        "fireEvents": "Pokreći događaje Home Assistanta",
        "defaultGroup": "Zadana skupina obavijesti",
        "showAcknowledged": "Prikaži potvrđena upozorenja",
        "severity": "Ozbiljnost",
        "category": "Kategorija",
        "alertType": "Vrsta upozorenja",
        "searchSensors": "Traži senzore...",
        "notify": "Obavijesti",
        "summary": "Sažetak",
        "advancedOptions": "Napredne opcije",
        "notifyWhen": "Obavijesti kada",
        "waitBeforeNotifying": "Pričekaj prije obavještavanja",
        "activeStates": "Aktivna stanja",
        "clearStates": "Stanja čišćenja",
        "alarmStateCondition": "Samo kada je alarm",
        "groups": "Skupine",
        "mobileDevices": "Mobilni uređaji",
        "customEventTargets": "Prilagođeni ciljevi događaja",
        "sendTo": "Pošalji na",
        "off": "Isključeno",
        "source": "Izvor",
        "schedule": "Raspored",
        "searchZones": "Traži zone",
        "devices": "Uređaji",
        "modeFilter": "Filtar načina",
        "searchMonitoringSensors": "Traži senzore za nadzor",
        "unknownBinaryClass": "Nepoznata binarna klasa"
      },
      "types": {
        "specificSensors": "Određeni senzori",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Bilo koji događaj",
        "motion": "Kretanje",
        "contact": "Kontakt (otvoreno/zatvoreno)",
        "signal": "Signal izgubljen",
        "vibration": "Vibracija",
        "smoke": "Dim",
        "co": "CO",
        "water": "Voda",
        "activity": "Aktivnost"
      },
      "categories": {
        "activity": "Aktivnost",
        "safety": "Sigurnost",
        "maintenance": "Održavanje",
        "perimeter": "Obod",
        "deviceHealth": "Stanje uređaja",
        "custom": "Prilagođeno"
      },
      "severity": {
        "info": "Informacija",
        "warning": "Upozorenje",
        "critical": "Kritično",
        "emergency": "Hitno"
      },
      "templates": {
        "activityDetected": {
          "title": "Otkrivena aktivnost",
          "description": "Koristite za aktivnost kretanja, prisutnosti u prostoru, vibracije, zvuka ili prisutnosti."
        },
        "opened": {
          "title": "Vrata/prozor otvoreni",
          "description": "Koristite za vrata, prozore, otvore i garažna vrata."
        },
        "leftOpen": {
          "title": "Ostavljeno otvoreno",
          "description": "Obavijesti ako vrata, prozor ili otvor neko vrijeme ostanu aktivni."
        },
        "waterLeak": {
          "title": "Curenje vode",
          "description": "Kritično upozorenje za senzore curenja ili vlage."
        },
        "smokeFire": {
          "title": "Dim / požar",
          "description": "Hitno upozorenje za senzore dima ili topline."
        },
        "coGas": {
          "title": "CO / plin",
          "description": "Hitno upozorenje za senzore ugljikova monoksida ili plina."
        },
        "tamperDetected": {
          "title": "Otkrivena sabotaža",
          "description": "Kritično upozorenje za senzore sabotaže ili problema."
        },
        "batteryLow": {
          "title": "Slaba baterija",
          "description": "Upozorenje o održavanju za senzore baterije ili problema."
        },
        "sensorUnavailable": {
          "title": "Senzor nedostupan",
          "description": "Upozori ako binarni senzor Home Assistanta ostane nedostupan."
        },
        "sensorSilent": {
          "title": "Senzor predugo šuti",
          "description": "Upozori ako se upravljani senzor ili binarni senzor predugo nije javio."
        },
        "customBinary": {
          "title": "Prilagođeno upozorenje binarnog senzora Home Assistanta",
          "description": "Stvorite prilagođeno upozorenje za upravljane senzore ili entitete binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Senzor postaje aktivan",
        "staysActive": "Senzor neko vrijeme ostaje aktivan",
        "becomesInactive": "Senzor postaje neaktivan",
        "anyChange": "Senzor mijenja stanje",
        "unavailableFor": "Senzor je nedostupan",
        "noActivityFor": "Senzor se neko vrijeme nije javio"
      },
      "durations": {
        "immediately": "Odmah",
        "seconds30": "30 sekundi",
        "minute1": "1 minuta",
        "minutes5": "5 minuta",
        "minutes10": "10 minuta",
        "minutes30": "30 minuta",
        "hour1": "1 sat",
        "hours24": "24 sata",
        "custom": "Prilagođeno"
      },
      "summary": {
        "selectedSensor": "Odabrani senzor",
        "selectedSensors": "Odabrani senzori",
        "noSensorsSelected": "0 odabrano",
        "noTargetsSelected": "Nisu odabrani ciljevi",
        "oneSensor": "1 senzor",
        "sensorCount": "{{count}} senzora",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzora",
        "targetCount": "{{count}} ciljeva",
        "targetCount_one": "{{count}} cilj",
        "targetCount_few": "{{count}} cilja",
        "zoneCount": "{{count}} zona",
        "zoneCount_one": "{{count}} zona",
        "zoneCount_few": "{{count}} zone",
        "default": "{{sensor}} će obavijestiti {{targets}} kada se otkrije aktivnost.",
        "activity": "{{sensor}} će obavijestiti {{targets}} kada se otkrije aktivnost.",
        "opened": "{{sensor}} će obavijestiti {{targets}} kada se otvori.",
        "leftOpen": "{{sensor}} će obavijestiti {{targets}} ako ostane otvoren {{duration}}.",
        "safety": "{{sensor}} će obavijestiti {{targets}} kada se otkrije sigurnosno stanje.",
        "deviceHealth": "{{sensor}} će obavijestiti {{targets}} kada uređaj treba pažnju.",
        "unavailable": "{{sensor}} će obavijestiti {{targets}} ako ostane nedostupan.",
        "silent": "{{sensor}} će obavijestiti {{targets}} ako se nije javio {{duration}}.",
        "custom": "{{sensor}} će obavijestiti {{targets}} prema odabranom okidaču.",
        "binarySensorWithSeverity": "Binarnih senzora: {{sensors}} -> ciljeva: {{targets}} · {{severity}}",
        "managedSensorWithSeverity": "Upravljanih senzora: {{sensors}} -> ciljeva: {{targets}} · {{severity}}",
        "zoneWithSeverity": "Zona: {{sensors}} -> ciljeva: {{targets}} · {{severity}}"
      },
      "conditions": {
        "always": "Uvijek",
        "disarmedOnly": "Samo kada je razoružano",
        "armedOnly": "Samo kada je naoružano",
        "selectedStates": "Odabrana stanja alarma"
      },
      "discovery": {
        "recommended": "Preporučeni senzori Home Assistanta",
        "rubiseManaged": "RUBISE upravljani senzori",
        "sourceManaged": "RF Bridge / MQTT senzori",
        "otherBinary": "Ostali binarni senzori Home Assistanta",
        "usesDevicesDiscovery": "Otkrivanje kandidata ponovno koristi podatkovni model prikaza Uređaji.",
        "custom": "Prilagođeno",
        "recommendedManaged": "Preporučeni upravljani senzori",
        "recommendedBinary": "Preporučeni binarni senzori",
        "securityBinary": "Sigurnosni binarni senzori",
        "deviceHealthBinary": "Binarni senzori stanja uređaja",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA entitet"
      },
      "help": {
        "numericThresholds": "Za temperaturu, vlažnost, CO2 ili druge numeričke pragove prvo stvorite prag ili predložak binary_sensor u Home Assistantu, zatim ga dodajte ovdje.",
        "binaryOnly": "Ciljevi entiteta Home Assistanta u ovoj verziji ograničeni su na binary_sensor, ali upozorenja binarnih senzora Home Assistanta mogu izravno pratiti i upravljane RUBISE senzore.",
        "canAlsoTriggerAlarm": "Ovo dodaje samo obavijesti. Ako se upravljani senzor koristi i u Zonama, i dalje može okinuti alarm kada je naoružan.",
        "numericSensorsUnsupported": "Numerički senzori još nisu podržani za upozorenja binarnih senzora Home Assistanta.",
        "safetyBinarySensor": "Sigurnosni senzori obično bi trebali koristiti kritičnu ili hitnu ozbiljnost.",
        "severityBehavior": "Ozbiljnost određuje ponašanje obavijesti koje koriste odabrani ciljevi.",
        "notificationOnly": "Upozorenja senzora šalju samo obavijesti i događaje. Ne okidaju alarm.",
        "rulesIntro": "Upozorenja senzora obavještavaju odabrane ciljeve kada senzori ili zone postanu aktivni. Rade čak i kada je alarm razoružan i nikad ne okidaju alarm.",
        "recentAlerts": "Nedavna okidanja Upozorenja senzora pojavljuju se ovdje. Upozorenja se ne dodaju ručno s ove kartice."
      },
      "sourceTypes": {
        "sensorRule": "Pravilo senzora",
        "zoneRule": "Pravilo zone",
        "binaryRule": "Pravilo binarnog senzora",
        "managedSensors": "Upravljani senzori",
        "zones": "Zone",
        "homeAssistantBinarySensors": "Binarni senzori Home Assistanta"
      },
      "schedule": {
        "always": "Uvijek aktivno",
        "scheduled": "Zakazano",
        "disabled": "Onemogućeno",
        "from": "Aktivno od",
        "to": "Aktivno do",
        "timezone": "Vrijeme rasporeda",
        "scheduledRange": "Zakazano {{start}}-{{end}}",
        "overnightHelp": "Noćni rasponi su podržani. Na primjer, 22:00 do 06:00 počinje na odabrani dan i nastavlja se u sljedeće jutro."
      },
      "zonePicker": {
        "title": "Odaberi zone",
        "subtitle": "Pravila zona automatski pokrivaju senzore koji su trenutno dodijeljeni svakoj odabranoj zoni.",
        "sensorCount": "{{count}} senzora",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzora",
        "emptyWarning": "Ovoj zoni nije dodijeljen nijedan senzor.",
        "emptyBadge": "Prazna zona"
      },
      "preview": {
        "willNotify": "Obavijestit će:"
      },
      "empty": {
        "noSensors": "Nisu otkriveni senzori",
        "noRulesTitle": "Još nema pravila Upozorenja senzora",
        "noRulesBody": "Stvorite upozorenja za kretanje, vrata, curenja, dim, bateriju, sabotažu ili nedostupne senzore. Upozorenja senzora šalju obavijesti čak i kada je alarm razoružan.",
        "noRules": "Nisu podešena pravila upozorenja binarnih senzora Home Assistanta. Dodajte pravilo da biste primali obavijesti odabranih senzora čak i kada je alarm razoružan.",
        "noActiveAlerts": "Nema nedavnih Upozorenja senzora.",
        "noRecentAlertsTitle": "Nema nedavnih Upozorenja senzora.",
        "noRecentAlertsBody": "Kada se pravilo Upozorenja senzora okine, ovdje će se pojaviti s pravilom, senzorom, ozbiljnošću, ciljem i vremenom."
      },
      "status": {
        "active": "aktivno",
        "critical": "kritično",
        "acknowledged": "potvrđeno"
      },
      "validation": {
        "ruleNameRequired": "Naziv pravila je obavezan",
        "selectSensor": "Odaberite barem jedan senzor",
        "selectZone": "Odaberite barem jednu zonu",
        "selectEventType": "Odaberite barem jednu vrstu događaja",
        "selectTarget": "Odaberite barem jedan cilj obavijesti",
        "invalidSchedule": "Ispravite vremenski raspon rasporeda.",
        "invalidCooldown": "Unesite stanku od 0 do 86400 sekundi."
      },
      "description": "Šaljite obavijesti odabranih senzora čak i kada je alarm razoružan.",
      "saved": "Upozorenje senzora spremljeno.",
      "alertSent": "Probno upozorenje poslano.",
      "confirmDelete": "Izbrisati ovo pravilo upozorenja senzora?",
      "sections": {
        "managed": "Upravljani senzori",
        "binary": "Binarni senzori Home Assistanta"
      },
      "sources": {
        "managed": "Upravljani senzori",
        "managedShort": "Upravljano",
        "binary": "Binarni senzori Home Assistanta",
        "binaryShort": "HA binarni",
        "zone": "Zone",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Bez stanke"
      },
      "alertOnly": {
        "label": "Način samo upozorenja",
        "badge": "Samo upozorenje",
        "help": "Premjestite odabrane upravljane senzore u zonu samo za upozorenja koja ne okida. Mogu slati obavijesti Upozorenja senzora, ali iz te zone neće okinuti glavni alarm.",
        "zoneName": "Senzori samo za upozorenja",
        "unassignWhenUnchecked": "Kada nije označeno, RUBISE može ukloniti odabrane upravljane senzore iz zone samo za upozorenja i ostaviti ih nedodijeljenima.",
        "confirmTitle": "Premjestiti senzore u samo upozorenja?",
        "confirmMessage": "Neki odabrani senzori dodijeljeni su alarmnim zonama. Premještanje u samo upozorenja uklanja ih iz tih zona.",
        "confirmMove": "Premjesti u samo upozorenja",
        "secondaryHelp": "Koristite ovo za senzore koje želite nadzirati bez da postanu okidači alarma."
      },
      "settings": {
        "description": "Ove zadane vrijednosti koriste se kada nova pravila Upozorenja senzora ne navode vlastite ciljeve, ozbiljnost ili stanku. Rasporedi automatski koriste vrijeme Home Assistanta. Ne utječu na glavni alarm.",
        "defaultGroupHelp": "Koristi se kada novo pravilo Upozorenja senzora ne odabere vlastiti cilj obavijesti.",
        "defaultSeverity": "Zadana ozbiljnost",
        "defaultSeverityHelp": "Koriste je nova ili neodređena pravila Upozorenja senzora. Ozbiljnost određuje kako postojeći mehanizam obavijesti isporučuje upozorenje.",
        "defaultCooldown": "Zadana stanka",
        "defaultCooldownHelp": "Koliko dugo isto pravilo i isti senzor moraju čekati prije nego ponovno mogu obavijestiti.",
        "scheduleTimezoneHelp": "Koristi se za zakazane prozore Upozorenja senzora, uključujući noćne raspone poput 22:00 do 06:00.",
        "fireEventsHelp": "Također šalji događaj rubise_home_alarm_sensor_alert kada se Upozorenje senzora okine. Ovo je samo za automatizacije i zapisivanje u Home Assistantu; ne okida alarm. Reakcije alarma povezane s pravilom izvršavaju se bez obzira je li ovo uključeno."
      },
      "sourceDescriptions": {
        "managed": "RUBISE senzori kojima upravlja alarmni sustav. Najbolje za vrata, senzore kretanja, RF Bridge senzore i druge podešene alarmne senzore.",
        "zone": "Pratite svaki upravljani senzor dodijeljen odabranim zonama. Senzori koji se kasnije dodaju u zonu uključuju se automatski.",
        "binary": "Sigurnosni senzori ili senzori prisutnosti iz Home Assistanta, poput senzora dima, plina, curenja, vrata, kretanja, vibracije ili prisutnosti u prostoru."
      },
      "selection": {
        "managedHelp": "Odaberite jedan ili više RUBISE upravljanih senzora za praćenje.",
        "zoneHelp": "Odaberite jednu ili više zona. Pravilo prati senzore koji su trenutno dodijeljeni tim zonama.",
        "zonesHelp": "Odaberite jednu ili više zona. Pravilo prati senzore koji su trenutno dodijeljeni tim zonama.",
        "binaryHelp": "Odaberite jedan ili više binarnih senzora Home Assistanta za praćenje.",
        "missingSaved": "Spremljeni senzori koji trebaju pažnju",
        "missingSavedHelp": "Ovaj spremljeni senzor više nije prisutan u trenutnom katalogu kandidata. Odznačite ga da biste uklonili referencu."
      },
      "scheduleDescriptions": {
        "always": "Ovo pravilo može obavještavati u bilo koje vrijeme.",
        "scheduled": "Ovo pravilo obavještava samo tijekom odabranih vremenskih prozora.",
        "disabled": "Pravilo je spremljeno, ali neće obavještavati dok se ponovno ne omogući."
      },
      "errors": {
        "invalid_source": "Odaberite što ovo pravilo treba pratiti.",
        "notification_target_required": "Odaberite cilj obavijesti.",
        "unknown_notification_groups": "Jedna od odabranih skupina obavijesti više ne postoji.",
        "unknown_notification_devices": "Jedan od odabranih uređaja za obavijesti više ne postoji.",
        "invalid_severity": "Odaberite valjanu ozbiljnost.",
        "invalid_sensor_alert_severity": "Odaberite valjanu zadanu ozbiljnost.",
        "invalid_schedule_mode": "Odaberite valjan način rasporeda.",
        "invalid_schedule_window": "Ispravite vremenski raspon rasporeda.",
        "scheduled_windows_required": "Dodajte prozor rasporeda ili odaberite Uvijek aktivno.",
        "invalid_schedule_time": "Koristite valjana vremena rasporeda u obliku HH:MM.",
        "invalid_schedule_day": "Odaberite valjane dane rasporeda.",
        "invalid_cooldown": "Unesite stanku od 0 do 86400 sekundi.",
        "zones_required": "Odaberite barem jednu zonu.",
        "sensors_required": "Odaberite barem jedan senzor.",
        "entities_required": "Odaberite barem jedan binarni senzor Home Assistanta.",
        "only_binary_sensor_supported": "Ovdje se mogu koristiti samo entiteti binary_sensor Home Assistanta.",
        "unknown_managed_sensors": "Jedan od odabranih upravljanih senzora više ne postoji.",
        "rule_not_found": "Ovo pravilo Upozorenja senzora nije pronađeno.",
        "duplicate_rule_id": "Pravilo Upozorenja senzora s ovim ID-om već postoji.",
        "no_enabled_notification_targets": "Nijedan odabrani cilj obavijesti trenutno nije omogućen i spreman.",
        "notification_delivery_failed": "Test nije mogao biti isporučen nijednom odabranom cilju obavijesti.",
        "unknown_notification_users": "Jedna od odabranih osoba više ne postoji."
      },
      "badges": {
        "info": "Informacija",
        "warning": "Upozorenje",
        "critical": "Kritično",
        "emergency": "Hitno"
      },
      "recent": {
        "clear": "Očisti nedavna upozorenja",
        "clearConfirmTitle": "Očistiti nedavna upozorenja?",
        "clearConfirmBody": "Očistiti popis Nedavnih upozorenja? Ovo čisti samo popis Upozorenja senzora. Ne briše povijest alarma niti pravila upozorenja.",
        "clearSuccess": "Nedavna upozorenja očišćena.",
        "retentionTitle": "Popis nedavnih upozorenja",
        "retentionDescription": "Nedavna upozorenja je lagan popis okidanja Upozorenja senzora. Pomaže provjeriti koje se pravilo nedavno okinulo.",
        "retentionDays": "Čuvaj nedavna upozorenja",
        "retentionDaysHelp": "Broj dana čuvanja unosa popisa Upozorenja senzora. Dopušteni raspon: 1 do 365.",
        "maxEntries": "Najviše nedavnih upozorenja",
        "maxEntriesHelp": "Najveći broj unosa popisa Upozorenja senzora koji se čuvaju. Dopušteni raspon: 10 do 1000.",
        "notAlarmHistory": "Ovaj popis nije povijest alarma niti revizijski dnevnik.",
        "invalidSettings": "Unesite vrijednosti zadržavanja nedavnih upozorenja unutar dopuštenog raspona.",
        "timeToday": "Danas, {{time}}",
        "timeYesterday": "Jučer, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Omogućena pravila",
          "needs_attention": "Treba pažnju / ručni popravak",
          "temporarily_suspended": "Privremeno obustavljeno",
          "user_disabled": "Onemogućio korisnik"
        },
        "badges": {
          "needsAttention": "Treba pažnju",
          "suspended": "Obustavljeno"
        },
        "openDevices": "Otvori Uređaje",
        "unknownDevice": "uklonjeni ili onemogućeni cilj",
        "blockedBy": "Blokirano ovisnošću o uređaju za obavijesti: {{devices}}",
        "descriptions": {
          "enabled": "Ova pravila trebaju raditi i nemaju prepreku zbog ovisnosti o uklonjenom uređaju.",
          "user_disabled": "Ova pravila onemogućio je administrator i nikada se ne omogućuju automatski.",
          "needs_attention": "Oporavak više nije siguran ili moguć. Pregledajte i spremite valjani zamjenski cilj prije omogućavanja pravila.",
          "temporarily_suspended": "Ova su pravila uključena, ali trenutačno ne mogu ništa poslati. Uz svako piše što čeka."
        },
        "noPhone": "Nitko ne bi bio obaviješten. Uključite telefon u kartici Uređaji ili uredite pravilo i odaberite koga obavijestiti."
      },
      "alertSentCount": "Probno upozorenje prihvatilo je ciljeva: {{count}}.",
      "alertSentCount_one": "Probno upozorenje prihvatio je cilj: {{count}}.",
      "alertSentCount_few": "Probno upozorenje prihvatila su cilja: {{count}}.",
      "testPartial": "Probno upozorenje prihvatilo je ciljeva: {{accepted}}; neuspjelih ciljeva: {{failed}}.",
      "testOutcomeUnknown": "Zahtjev za obavijest istekao je nakon slanja i možda je ipak isporučen.",
      "testNotSent": "Test nije poslan. Ovo pravilo trenutno ne može isporučivati upozorenja. Provjerite jesu li pravilo i Upozorenja senzora uključeni.",
      "testWouldNotFireNow": "Test poslan. Pravo upozorenje trenutno se ne bi okinulo zbog rasporeda ili filtra načina ovog pravila.",
      "cameraChannels": "Kanali detekcije za ovo upozorenje",
      "deviceRules": {
        "help": "Pravila koja stvaraju upravljani uređaji, poput ESPHome alarmnog panela. Uredite ih ovdje ili na uređaju.",
        "status": "Stanje",
        "empty": "Još nema pravila uređaja. Upravljani uređaji koji stvaraju vlastita pravila upozorenja navode ih ovdje."
      },
      "reactions": {
        "runs": "Izvršava: {{reactions}}"
      }
    },
    "devices": {
      "title": "Uređaji",
      "mobileDevices": "Mobilni uređaji",
      "manualAddedDevices": "Ručno dodani uređaji",
      "customEventTargets": "Ciljevi prilagođenih događaja",
      "alarmInputs": "Alarmni ulazi – binarni senzori",
      "alarmInputsTab": "Alarmni ulazi",
      "actionTargets": {
        "title": "Radnje alarma",
        "description": "Povežite svjetla, prekidače, gumbe, skripte, scene, sirene i druge entitete kojima se može upravljati kako bi Recepti mogli reagirati kada alarm promijeni stanje.",
        "sections": {
          "connected": "Povezani uređaji radnji",
          "available": "Dostupni uređaji radnji",
          "manual": "Ručni uređaj radnji"
        },
        "actions": {
          "addAsActionDevice": "Dodaj kao uređaj radnji",
          "useInRecipes": "Koristi u Receptima",
          "addManualActionDevice": "Dodaj ručni uređaj radnji"
        }
      },
      "rfBridgeBinarySensors": "Binarni senzori RF-Bridgea",
      "manualInput": "Ručni unos",
      "registeredTargets": "Registrirani ciljevi",
      "discoveredOutputEntities": "Otkriveni izlazni entiteti",
      "eventEntities": "Entiteti događaja",
      "managedDevices": "Upravljani uređaji",
      "notes": {
        "mobileDevices": "Android i iPhone ciljevi otkrivaju se iz usluga obavijesti mobile_app Home Assistanta. Otvaranje Uređaja ili Obavijesti osvježava ovaj popis. Dostupnost je samo informativna.",
        "manualNotify": "Dodajte usluge obavijesti koje se ne otkrivaju automatski. Koristite naziv usluge kako je prikazan u HA, na primjer notify.mobile_app_phone ili mobile_app_phone.",
        "customEventTargets": "Ciljevi prilagođenih događaja mogu se odabrati svugdje gdje se može odabrati cilj telefona, ali isporuka pokreće događaj Home Assistanta umjesto push obavijesti.",
        "rfBridgeBinarySensors": "Ovim senzorima upravlja RF Bridge i automatski se prate. Koristite Poveži kao ulaz za dodavanje povezivanja entiteta za promjene stanja u stvarnom vremenu.",
        "manualInput": "Dodajte bilo koji HA entitet kao alarmni ulaz – korisno za entitete koji se ne otkrivaju automatski, virtualne senzore ili prilagođene integracije.",
        "registeredTargets": "Ovi su ciljevi dostupni u Radnjama alarma i Rasporedima. Dodajte prilagođene ciljeve za entitete koji se ne otkrivaju automatski.",
        "discoveredOutputs": "Automatski otkrivena svjetla, prekidači i drugi entiteti kojima se može upravljati.",
        "eventEntities": "Entiteti događaja okidaju se na fizičke radnje poput pritisaka na gumbe i zvonjave zvona na vratima. Njihovo stanje je uvijek vremenska oznaka; svaka promjena stanja znači da se dogodio događaj. Dodajte ih dolje kao Izvor senzora da biste usmjerili događaje u alarmni cjevovod."
      },
      "empty": {
        "noMobileDevices": "Još nisu otkriveni uređaji za obavijesti mobilne aplikacije.",
        "noManualDevices": "Nisu dodani ručni uređaji za obavijesti.",
        "noCustomEventTargets": "Nisu dodani ciljevi obavijesti prilagođenih događaja.",
        "noBinarySensors": "Nisu pronađeni kompatibilni binarni senzori.",
        "noRegisteredTargets": "Još nema registriranih ciljeva. Registrirajte entitete u nastavku ili dodajte prilagođene.",
        "noOutputEntities": "Nisu pronađeni izlazni entiteti.",
        "noEventEntities": "Otkrivanjem nisu pronađeni entiteti događaja.",
        "noConnectedEventSources": "Još nisu povezani izvori događaja. Dodajte jedan s popisa u nastavku."
      },
      "actions": {
        "bindAsInput": "Poveži kao ulaz",
        "scanning": "Skeniranje...",
        "refreshMobileDevices": "Otkrij ciljeve obavijesti",
        "manualNotifyDevice": "Ručni uređaj za obavijesti",
        "customEventTarget": "Cilj prilagođenog događaja",
        "addAlarmInput": "Dodaj alarmni ulaz",
        "customTarget": "Prilagođeni cilj",
        "customEvent": "Prilagođeni događaj",
        "registerAsTarget": "Registriraj kao cilj",
        "addAsSensorSource": "Dodaj kao izvor senzora",
        "addCustomEventEntity": "Dodaj prilagođeni entitet događaja"
      },
      "labels": {
        "customEvent": "Prilagođeni događaj",
        "registered": "Registrirano",
        "sensorSourceActive": "Izvor senzora aktivan"
      },
      "intro": {
        "title": "Povežite uređaje",
        "body": "Povežite entitete Home Assistanta s RUBISE Home Alarmom. Uređaji vam pomažu otkriti i dodati entitete; dugoročno upravljanje odvija se u Senzorima, Receptima i Obavijestima."
      },
      "tabs": {
        "alarmSensors": "Alarmni senzori",
        "alarmActions": "Radnje alarma",
        "eventSources": "Izvori događaja",
        "notificationDevices": "Uređaji za obavijesti",
        "lifecycle": "Životni ciklus"
      },
      "alarmSensors": {
        "title": "Alarmni senzori",
        "description": "Povežite binarne senzore Home Assistanta, poput senzora vrata, prozora, kretanja, dima i curenja, kako bi mogli okinuti alarm.",
        "recommendedDescription": "Preporučeni vanjski binarni senzori Home Assistanta obično su najbolji kandidati za dodavanje kao alarmni senzori.",
        "rubiseEntitiesDescription": "Ove binarne senzore stvara RUBISE Home Alarm radi vidljivosti u Home Assistantu. Obično su već povezani preko svog izvornog sustava i ne treba ih ponovno dodavati kao alarmne senzore.",
        "sourceManagedDescription": "Ovi entiteti dolaze iz MQTT ili RF Bridge izvora kojima RUBISE Home Alarm već može upravljati preko kartica Senzori, MQTT upravitelj ili RF Bridge. Prema zadanim postavkama skriveni su ovdje kako bi se izbjegla dupla povezivanja.",
        "otherDescription": "Drugi binarni senzori još se mogu koristiti, ali njihova klasa uređaja nije jedna od uobičajenih vrsta alarmnih senzora. Provjerite stanje entiteta prije dodavanja.",
        "manualDescription": "Dodajte bilo koji binary_sensor Home Assistanta kao alarmni ulaz ako nije otkriven automatski. Koristite ID entiteta točno kako je prikazan u Home Assistantu.",
        "sections": {
          "connected": "Povezani alarmni senzori",
          "recommended": "Preporučeni senzori Home Assistanta",
          "rubiseEntities": "Entiteti RUBISE Home Alarma",
          "sourceManaged": "Binarni senzori kojima upravlja izvor",
          "mqttBinary": "MQTT binarni senzori",
          "rfBridgeBinary": "RF Bridge binarni senzori",
          "other": "Ostali binarni senzori",
          "manual": "Ručni alarmni senzor"
        },
        "empty": {
          "noConnected": "Još nema povezanih alarmnih senzora Home Assistanta.",
          "noRecommended": "Nisu pronađeni preporučeni vanjski binarni senzori.",
          "noOther": "Nisu pronađeni drugi binarni senzori."
        },
        "actions": {
          "addAsAlarmSensor": "Dodaj kao alarmni senzor",
          "manageInSensors": "Upravljaj u Senzorima",
          "viewInSensors": "Prikaži u Senzorima",
          "alreadyRepresented": "Već zastupljeno",
          "addManualAlarmSensor": "Dodaj ručni alarmni senzor",
          "manageInMqttManager": "Upravljaj u MQTT upravitelju",
          "manageInRfBridge": "Upravljaj u RF Bridgeu"
        },
        "typesHelp": "Što znače ove vrste?"
      },
      "eventSources": {
        "title": "Izvori događaja",
        "description": "Povežite entitete događaja Home Assistanta, poput gumba, zvona na vratima, daljinskih upravljača ili jednokratnih radnji, kako bi se njihovi događaji mogli pretvoriti u aktivnost alarmnog senzora.",
        "help": "Izvori događaja ne ponašaju se kao uobičajeni senzori otvoreno/zatvoreno. Okidaju se kada se dogodi događaj, a zatim se vraćaju na čekanje sljedećeg događaja.",
        "sections": {
          "connected": "Povezani izvori događaja",
          "available": "Dostupni izvori događaja",
          "manual": "Ručni izvor događaja"
        },
        "actions": {
          "addEventSource": "Dodaj izvor događaja",
          "manageNormalization": "Upravljaj normalizacijom",
          "addManualEventSource": "Dodaj ručni izvor događaja"
        },
        "lastLabel": "zadnje",
        "typesLabel": "vrste"
      },
      "notificationDevices": {
        "title": "Uređaji za obavijesti",
        "description": "Upravljajte ciljevima aplikacije Companion, HTML5 push preglednika, entiteta obavijesti, naslijeđenih usluga i izlaza događaja.",
        "help": "Otkrijte ciljeve obavijesti iz Home Assistanta, zatim ih pregledajte i omogućite u RUBISE-u. Ručne usluge i izlazi događaja ostaju dostupni za integracije koje se ne mogu otkriti.",
        "sections": {
          "mobile": "Otkriveni ciljevi obavijesti",
          "manual": "Ručne usluge obavijesti",
          "customEvents": "Ciljevi obavijesti prilagođenih događaja"
        },
        "actions": {
          "configureInNotifications": "Podesi u Obavijestima",
          "addManualNotifyService": "Dodaj ručnu uslugu obavijesti",
          "addCustomEventTarget": "Dodaj cilj prilagođenog događaja",
          "removeFromRubise": "Ukloni iz RUBISE-a",
          "restore": "Vrati",
          "deletePermanently": "Izbriši trajno",
          "completeSetup": "Dovrši postavljanje",
          "manage": "Upravljaj",
          "editEventTarget": "Uredi događaj"
        },
        "lifecycle": {
          "removedTitle": "Uklonjeni uređaji",
          "removedDescription": "Isključeni ciljevi ostaju spremljeni kako ih otkrivanje ne bi moglo ponovno dodati. Onemogućeni su i odvojeni od svake RUBISE rute.",
          "empty": "Nema uklonjenih uređaja za obavijesti.",
          "removedAt": "Uklonjeno: {{time}}",
          "stableId": "Stabilan ID: {{id}}",
          "notAvailable": "Nije dostupno",
          "feedback": {
            "removed": "Uređaj uklonjen iz RUBISE-a, a odvojeno je živih referenci: {{count}}. Sigurne rute spremljene su za oporavak.",
            "removed_one": "Uređaj uklonjen iz RUBISE-a, a odvojena je živa referenca: {{count}}. Sigurne rute spremljene su za oporavak.",
            "removed_few": "Uređaj uklonjen iz RUBISE-a, a odvojene su žive reference: {{count}}. Sigurne rute spremljene su za oporavak.",
            "restored": "Uređaj vraćen onemogućen. Oporavljenih sigurnih ruta: {{restored}}; sukoba: {{conflicts}} i ručnih ovisnosti koje još treba pregledati: {{manual}}.",
            "purged": "Konfiguracija uređaja trajno je izbrisana. Povijest isporuke ostaje dostupna. Obustavljena pravila koja su o njemu ovisila sada zahtijevaju ručni popravak.",
            "restoredStillOff": "Uređaj je vraćen, ali je još isključen pa još ništa ne prima. Uključite ga kada budete spremni.",
            "turnOn": "Uključi"
          },
          "dialog": {
            "title": "Ukloniti uređaj za obavijesti iz RUBISE-a?",
            "detach": "Cilj će biti onemogućen i odvojen od svih RUBISE ruta obavijesti.",
            "discovery": "Otkrivanje će zapamtiti isključenje i neće ponovno dodati niti omogućiti ovaj cilj.",
            "homeAssistant": "Temeljni entitet, uređaj, usluga ili HTML5 registracija preglednika u Home Assistantu neće biti izbrisani.",
            "restore": "Možete ga kasnije vratiti, ali će se vratiti onemogućen i bez ruta."
          },
          "purgeDialog": {
            "title": "Trajno izbrisati ovaj uklonjeni uređaj?",
            "warning": "Ovo trajno briše RUBISE konfiguraciju uređaja, spremljene postavke i nadjačavanja predložaka poruka specifična za uređaj. Ne može se vratiti.",
            "history": "Postojeća povijest isporuke obavijesti se čuva.",
            "homeAssistant": "Temeljni entitet, uređaj, usluga ili HTML5 registracija preglednika u Home Assistantu nije izbrisana.",
            "suppression": "Za ciljeve koje je otkrio Home Assistant RUBISE čuva samo skrivenu oznaku potiskivanja kako otkrivanje ne bi moglo ponovno stvoriti uređaj."
          },
          "restoreDialog": {
            "title": "Vratiti ovaj uređaj za obavijesti u RUBISE?",
            "manual": "Pouzdana ovlast bez PIN-a, ovlast Brzog naoružavanja i opozvane radnje u izvođenju nikad se ne vraćaju automatski.",
            "disabled": "Uređaj se vraća onemogućen. Rute se mogu oporaviti, ali isporuka se neće nastaviti dok administrator ne omogući uređaj."
          },
          "preview": {
            "manual": "Ručno ponovno odobrenje ili trajno opozvano stanje",
            "routeCount": "Sigurnih povezivanja ruta koja se mogu automatski odvojiti ili vratiti: {{count}}.",
            "routeCount_one": "Sigurno povezivanje rute koje se može automatski odvojiti ili vratiti: {{count}}.",
            "routeCount_few": "Sigurna povezivanja ruta koja se mogu automatski odvojiti ili vratiti: {{count}}.",
            "sensorAlerts": "Pravila Upozorenja senzora koja se mogu obustaviti ili nastaviti ovisno o upotrebljivim omogućenim ciljevima: {{count}}.",
            "sensorAlerts_one": "Pravilo Upozorenja senzora koje se može obustaviti ili nastaviti ovisno o upotrebljivim omogućenim ciljevima: {{count}}.",
            "sensorAlerts_few": "Pravila Upozorenja senzora koja se mogu obustaviti ili nastaviti ovisno o upotrebljivim omogućenim ciljevima: {{count}}.",
            "conflicts": "Ruta koje se ne mogu automatski vratiti jer je njihov vlasnik uređen ili izbrisan: {{count}}.",
            "conflicts_one": "Ruta koja se ne može automatski vratiti jer je njezin vlasnik uređen ili izbrisan: {{count}}.",
            "conflicts_few": "Rute koje se ne mogu automatski vratiti jer je njihov vlasnik uređen ili izbrisan: {{count}}.",
            "automatic": "Promjene ruta sigurne za ovisnosti"
          }
        },
        "html5": {
          "status": {
            "available": "Dostupno",
            "entityMissing": "Entitet nedostaje",
            "disabled": "Onemogućeno",
            "unknown": "Stanje nepoznato",
            "pendingReload": "Ponovno učitavanje u tijeku",
            "subscriptionExpired": "Pretplata istekla",
            "registrationRemoved": "Registracija uklonjena",
            "replacementAvailable": "Zamjena dostupna",
            "temporarilyUnavailable": "Privremeno nedostupno"
          },
          "actions": {
            "sendTest": "Pošalji test",
            "addTarget": "Dodaj cilj",
            "useReplacement": "Koristi zamjenu",
            "reload": "Ponovno učitaj integraciju",
            "registrationReady": "Registrirao sam ovaj preglednik",
            "repair": "Popravi",
            "recheck": "Provjeri ponovno"
          },
          "repair": {
            "stepsTitle": "Koraci oporavka",
            "manualPath": "Ručna putanja: {{path}}.",
            "chooseReplacement": "Odaberite zamjenu",
            "title": "Popravi cilj push preglednika",
            "endpoint": "Novootkrivena HTML5 krajnja točka",
            "stepRegister": "Dopustite obavijesti i ponovno registrirajte HTML5 push preglednika.",
            "stepOpen": "Otvorite Home Assistant u pregledniku koji treba primati obavijesti.",
            "stepRecheck": "Vratite se ovdje i odaberite Provjeri ponovno. Ako se pojavi nova krajnja točka, zamijenite spremljenu krajnju točku u nastavku.",
            "preserveReferences": "Zamjena mijenja samo krajnju točku Home Assistanta. Stabilan ID RUBISE cilja i sve postojeće reference su sačuvani."
          },
          "candidates": {
            "available": "Dostupno za dodavanje",
            "title": "Nove registracije preglednika",
            "description": "Ove HTML5 krajnje točke vidljive su u Home Assistantu, ali nisu podešene u RUBISE-u. Pregledajte naziv preglednika prije dodavanja; RUBISE nikad ne pogađa vlasništvo po nazivu."
          },
          "lastFailure": "Zadnji neuspjeh slanja: {{time}}",
          "feedback": {
            "rechecked": "Stanje izvođenja ponovno provjereno.",
            "reloaded": "HTML5 Push Notifications ponovno učitan i stanje izvođenja ponovno provjereno.",
            "reloadUnavailable": "Automatsko ponovno učitavanje nije bilo dostupno. Otvorite {{path}}, ponovno ga učitajte, zatim ponovno provjerite.",
            "testAccepted": "Home Assistant je prihvatio zahtjev za test. To ne dokazuje da ga je preglednik prikazao.",
            "testConfirmed": "Preglednik je potvrdio primitak probne obavijesti.",
            "testUnconfirmed": "Push pružatelj Home Assistanta prihvatio je test, ali RUBISE nije primio potvrdu preglednika u roku od 3 sekunde. Provjerite dozvole obavijesti preglednika i operacijskog sustava, podatke web-mjesta i service worker te rukovanje HTTPS-om i WebSocketom na obrnutom posredniku.",
            "registrationReady": "Registracija preglednika zabilježena. Ponovno učitajte HTML5 Push Notifications, zatim ponovno provjerite ima li nove krajnje točke.",
            "replaced": "Zamjena spremljena. Postojeće skupine, pravila i predlošci i dalje upućuju na isti RUBISE cilj."
          },
          "reason": {
            "available": "Home Assistant trenutno izlaže ovaj cilj push preglednika.",
            "entityMissing": "Spremljeni entitet obavijesti Home Assistanta trenutno nije učitan.",
            "registrationRemoved": "Prethodna registracija preglednika više nije prisutna u Home Assistantu.",
            "disabled": "Ovaj entitet obavijesti onemogućen je u registru entiteta Home Assistanta.",
            "unknown": "RUBISE nije mogao utvrditi trenutno stanje izvođenja ovog cilja.",
            "pendingReload": "RUBISE je zatražio da Home Assistant ponovno učita HTML5 Push Notifications i čeka usklađivanje.",
            "temporarilyUnavailable": "Spremljeni cilj privremeno je nedostupan. Njegova konfiguracija i reference su sačuvane.",
            "replacementAvailable": "Dostupna je nova nepodešena registracija preglednika. Pregledajte je prije zamjene spremljene krajnje točke.",
            "subscriptionExpired": "Pretplata preglednika odbila je slanje kao isteklu. Ponovno registrirajte push preglednika, zatim zamijenite ovaj cilj novom krajnjom točkom."
          },
          "manualPath": "Postavke > Uređaji i usluge > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Osobni",
            "notification_only": "Samo obavijesti",
            "shared_alarm_interface": "Alarmni panel"
          },
          "configured": "podešeno",
          "notConfigured": "nije podešeno",
          "summary": "{{profile}} · sigurne radnje: {{status}}",
          "configure": "Podesi u Upravljanju vjerodajnicama"
        },
        "setup": {
          "assignedUser": "Dodijeljeni RUBISE korisnik",
          "usageProfile": "Profil upotrebe uređaja",
          "pinFallback": "Dopusti povratak na RUBISE PIN",
          "testSeverity": "Ozbiljnost testa",
          "sendTest": "Pošalji test",
          "browserPush": "Push preglednika",
          "unassigned": "Nije dodijeljeno",
          "total": "Ukupno ciljeva",
          "delivery": "Primaj RUBISE upozorenja na ovom uređaju",
          "companionDevices": "Uređaji aplikacije Companion",
          "testTitle": "Testiraj cilj obavijesti",
          "otherServices": "Ostale usluge obavijesti",
          "companionSecurity": "Sigurnost osobnog Companiona",
          "secureApproval": "Dopusti sigurno odobrenje uređaja",
          "title": "Podesi cilj obavijesti",
          "noBrowserPush": "Nisu podešeni ciljevi push preglednika.",
          "deliveryHelp": "Kada je omogućeno, RUBISE šalje poruke alarma i sustava na ovaj uređaj. Isključivanje pauzira upozorenja bez brisanja postavljanja.",
          "securityHelp": "Odobravanje zaštićenih radnji osjetljivo je za sigurnost i sprema se odmah preko Upravljanja vjerodajnicama uz provjere administratora i Zaključavanja konfiguracije.",
          "effectiveMode": "Učinkoviti način",
          "addTarget": "Dodaj cilj",
          "transport": "Prijenos",
          "useDeviceDefault": "Koristi zadano uređaja",
          "readiness": "Spremnost postavljanja",
          "overrideApplied": "Nadjačavanje glasnoće primijenjeno",
          "receipt": "Stanje potvrde primitka",
          "testConfirmed": "Cilj je potvrdio primitak probne obavijesti.",
          "testAccepted": "Home Assistant je prihvatio test. Provjerite odredište kako biste potvrdili da je prikazan.",
          "testKind": "Vrsta testa",
          "testActionable": "Gumbi radnji",
          "testPlain": "Obična obavijest",
          "testPlainHelp": "Testira osnovnu isporuku bez gumba radnji.",
          "testActionableHelp": "Šalje bezopasan gumb Otvori RUBISE. Ne naoružava, ne razoružava, ne potvrđuje niti zatvara ništa.",
          "testUnconfirmed": "Home Assistant je dovršio zahtjev za slanje, ali RUBISE nije primio potvrdu uređaja. Provjerite registraciju obavijesti aplikacije Companion, dozvole i push dijagnostiku.",
          "essentials": "Osnove",
          "appRegistration": "Registracija aplikacije",
          "appRegistrationHelp": "Odaberite registraciju RUBISE App na čekanju prikazanu na telefonu koji postavljate.",
          "selectAppRegistration": "Odaberite registraciju aplikacije",
          "appRegistrationRequired": "Odaberite registraciju RUBISE App na čekanju za ovaj cilj obavijesti.",
          "saveAndVerify": "Spremi i provjeri",
          "appTitle": "Postavi RUBISE App",
          "savingAndVerifying": "Spremanje i provjera…",
          "advancedSecurity": "Pravilo zaštićenih radnji",
          "readinessNotChecked": "Spremite i provjerite kako biste provjerili ovaj uređaj.",
          "saveFailed": "Postavljanje aplikacije Companion nije moglo biti spremljeno.",
          "verifiedReady": "Postavljanje je spremljeno i ovaj uređaj je spreman.",
          "advanced": "Napredne postavke obavijesti i sigurnosti",
          "verifiedAttention": "Postavljanje je spremljeno, ali jedna ili više provjera spremnosti treba pažnju.",
          "userRequired": "Odaberite dodijeljenog RUBISE korisnika za profile Osobni ili Zajedničko alarmno sučelje.",
          "deliveryReadinessHelp": "Provjera ispituje isporuku i zahtjeve za odabrani profil upotrebe.",
          "readinessHelp": "Svaka provjera mora proći prije nego ovaj osobni uređaj može sigurno odobravati zaštićene radnje alarma.",
          "savedVerificationFailed": "Postavljanje je spremljeno, ali spremnost se nije mogla provjeriti. Provjerite vezu i ponovno pokušajte provjeru.",
          "partialSave": "Sigurnost Companiona je spremljena, ali postavke obavijesti nisu. Spremljeno sigurnosno stanje je osvježeno; pregledajte pogrešku i ponovno spremite.",
          "reviewStep": "Pregled",
          "previous": "Natrag",
          "next": "Dalje",
          "identityStep": "Identitet",
          "alertsStep": "Upozorenja i sigurnost",
          "progressLabel": "Napredak postavljanja uređaja",
          "staleConflict": "Ovo postavljanje promijenilo se drugdje dok ste ga uređivali. Vaš nacrt je sačuvan. Pregledajte ova polja prije ponovnog spremanja: {{fields}}"
        },
        "status": {
          "ready": "Spremno",
          "setupRequired": "Potrebno postavljanje",
          "needsAttention": "Treba pažnju"
        },
        "summary": {
          "user": "Korisnik: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Isporuka: {{status}}",
          "secureActions": "Sigurne radnje: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registracije aplikacije",
          "description": "Upravljajte instalacijama RUBISE App koje su se povezale s ovom instancom Home Assistanta. Ovlast registracije odvojena je od isporuke na cilj obavijesti.",
          "status": {
            "pending": "Čeka postavljanje",
            "active": "Aktivno",
            "signed_out": "Odjavljeno",
            "disabled": "Onemogućeno",
            "revoked": "Opozvano"
          },
          "select": "Odaberi {{name}}",
          "reportedName": "Prijavljeni naziv uređaja: {{name}}",
          "platformVersion": "{{platform}} · aplikacija {{version}}",
          "lastSeen": "Zadnji put viđeno: {{time}}",
          "stableId": "ID registracije: {{id}}",
          "assignedUser": "Dodijeljeni korisnik: {{user}}",
          "linkedTarget": "Cilj obavijesti: {{target}}",
          "notLinked": "Nije povezano",
          "revokedAt": "Opozvano: {{time}}",
          "manageTarget": "Upravljaj ciljem",
          "rename": "Preimenuj",
          "enable": "Ponovno omogući",
          "disable": "Onemogući",
          "revoke": "Opozovi",
          "selected": "Odabranih registracija na čekanju: {{count}}",
          "selected_one": "Odabrana registracija na čekanju: {{count}}",
          "selected_few": "Odabrane registracije na čekanju: {{count}}",
          "revokeSelected": "Opozovi odabrano",
          "empty": "Još se nijedna registracija RUBISE App nije povezala.",
          "revokedTitle": "Napredno · Povijest registracija",
          "revokedDescription": "Opozvani zapisi skriveni su s glavnog popisa uređaja i automatski se brišu nakon podešenog razdoblja zadržavanja.",
          "noRevoked": "Nijedna registracija nije opozvana.",
          "feedback": {
            "set_alias": "Naziv registracije spremljen.",
            "disable": "Onemogućenih registracija: {{count}}.",
            "disable_one": "Onemogućena registracija: {{count}}.",
            "disable_few": "Onemogućene registracije: {{count}}.",
            "enable": "Ponovno omogućenih registracija: {{count}}.",
            "enable_one": "Ponovno omogućena registracija: {{count}}.",
            "enable_few": "Ponovno omogućene registracije: {{count}}.",
            "revoke": "Registracije opozvane i odvojene od RUBISE-a: {{count}}.",
            "revoke_one": "Registracija opozvana i odvojena od RUBISE-a: {{count}}.",
            "revoke_few": "Registracije opozvane i odvojene od RUBISE-a: {{count}}.",
            "reject_takeover": "Zahtjev za promjenu računa odbijen.",
            "approve_takeover": "Promjena računa odobrena. Uređaj mora ponovno dovršiti postavljanje.",
            "deny_role_request": "Zahtjev za ulogu odbijen. Postojeća odobrena uloga nije promijenjena.",
            "approve_targetless_panel": "Alarmni panel odobren. Isporuka obavijesti ostaje nepovezana.",
            "sos_button_on": "SOS gumb uključen za ovaj telefon.",
            "sos_button_off": "SOS gumb isključen za ovaj telefon."
          },
          "manageFailed": "Promjena registracije aplikacije nije mogla biti spremljena.",
          "noTarget": "RUBISE još nije mogao stvoriti cilj postavljanja za ovu registraciju aplikacije. Ostavite aplikaciju povezanom, zatim ponovno pokušajte Dovrši postavljanje.",
          "renameTitle": "Preimenuj registraciju aplikacije",
          "selectTargetTitle": "Odaberite cilj obavijesti",
          "revokeTitle": "Opozvati registracije aplikacije ({{count}})?",
          "revokeTitle_one": "Opozvati registraciju aplikacije ({{count}})?",
          "revokeTitle_few": "Opozvati registracije aplikacije ({{count}})?",
          "alias": "Alias administratora",
          "aliasHelp": "Ovaj se naziv sprema samo u RUBISE i ne prepisuje se kada se aplikacija ponovno poveže. Ostavite prazno za korištenje prijavljenog naziva uređaja.",
          "selectTargetHelp": "Odaberite cilj obavijesti Home Assistanta za {{name}}.",
          "notificationTarget": "Cilj obavijesti",
          "revokeWarning": "Opoziv je konačan. RUBISE pristup, registrirani ključevi, dodjele i sigurna odobrenja na čekanju za odabrane registracije bit će uklonjeni.",
          "haRegistrationRemains": "RUBISE također uklanja uređaj ovog telefona i njegove senzore iz Home Assistanta. Uređaji Home Assistant Companion nisu pogođeni.",
          "confirmRevoke": "Opozovi registraciju",
          "ready": "Spremno",
          "setupRequired": "Potrebno postavljanje",
          "offline": "Izvan mreže",
          "needsAttention": "Treba pažnju",
          "advancedDiagnostics": "Napredna dijagnostika",
          "saveRetention": "Spremi postavke zadržavanja",
          "haCleanup": "Očisti uređaje aplikacije u Home Assistantu",
          "haCleanupHelp": "Uklanja uređaje i senzore koje su stare ili zamijenjene prijave u RUBISE aplikaciju ostavile u Home Assistantu. Uređaji Home Assistant Companion nikad se ne diraju.",
          "haCleanupConfirm": "Ukloniti zastarjele RUBISE uređaje aplikacije iz Home Assistanta ({count})? {names}",
          "haCleanupNone": "Nema zastarjelih RUBISE uređaja aplikacije u Home Assistantu.",
          "haCleanupDone": "Uklonjeno zastarjelih RUBISE uređaja aplikacije iz Home Assistanta: {count}.",
          "signedOut": "Odjavljeno",
          "revocationReason": "Razlog: {{reason}}",
          "rejectTakeover": "Odbij zahtjev",
          "historyPage": "Stranica {{page}} od {{pages}}",
          "notificationReady": "RUBISE upozorenja spremna",
          "registrationHistory": "Povijest registracija",
          "notificationPaused": "RUBISE upozorenja pauzirana",
          "approveTakeover": "Odobri promjenu računa",
          "rejectTakeoverTitle": "Odbiti ovu promjenu računa?",
          "lastTrustedActivity": "Zadnja pouzdana aktivnost: {{time}}",
          "approveTakeoverTitle": "Odobriti ovu promjenu računa?",
          "revokedRetention": "Zadržavanje opozvanih zapisa (dani)",
          "inactiveExpiry": "Istek neaktivne registracije (dani)",
          "rejectTakeoverWarning": "Račun koji traži neće dobiti nikakvu ovlast. Trenutna registracija i dodjela ostaju nepromijenjene.",
          "retentionConfirm": "Registracije koje su već premašile {{days}} dana neaktivnosti i bit će odmah opozvane: {{count}}. Primijeniti ovaj kraći istek?",
          "retentionConfirm_one": "Registracija koja je već premašila {{days}} dana neaktivnosti i bit će odmah opozvana: {{count}}. Primijeniti ovaj kraći istek?",
          "retentionConfirm_few": "Registracije koje su već premašile {{days}} dana neaktivnosti i bit će odmah opozvane: {{count}}. Primijeniti ovaj kraći istek?",
          "retentionHelp": "Uređaji na čekanju, aktivni i odjavljeni opozivaju se nakon 1–365 neaktivnih dana. Onemogućeni uređaji su izuzeti. Pojedinosti opozvanih čuvaju se 7–365 dana.",
          "approveTakeoverWarning": "Prethodna dodjela i svaki operativni ključ uređaja bit će uklonjeni. Novi račun Home Assistanta mora dovršiti postavljanje prije nego dobije bilo kakvu RUBISE ovlast.",
          "orphanedTransport": "Zamijenjeni prijenos mobilne aplikacije Home Assistanta nije se mogao automatski izbrisati. Nema RUBISE ovlast; uklonite stari unos uređaja Home Assistanta tijekom održavanja.",
          "takeoverPending": "Ponovno povezivanje s drugim korisnikom Home Assistanta provjerio je ovaj uređaj {{time}}. Nikakva ovlast nije prenesena. Pregledajte račun i opozovite ovu registraciju ako promjena nije očekivana.",
          "denyRoleRequest": "Odbij zahtjev za ulogu",
          "effectiveRole": "Odobrena uloga: {{role}}",
          "approveWithoutNotifications": "Odobri bez obavijesti",
          "roleRequestPending": "Zatražena uloga: {{role}}. Kontrole alarma su pauzirane dok se ovaj zahtjev ne riješi u postavljanju uređaja.",
          "denyRoleConfirm": "Odbiti zahtjev za ulogu {{role}}? Trenutna odobrena uloga i registracija uređaja bit će sačuvani.",
          "disabled": "Onemogućeno",
          "manageRegistration": "Upravljaj registracijom",
          "sosButton": {
            "title": "SOS gumb",
            "confirm": "Ovaj telefon prikazivat će SOS gumb. Pritisak i držanje podiže hitni slučaj. PIN nije potreban.",
            "limit": "U ovom izdanju samo za osobne telefone.",
            "hiddenUntilOn": "Dok SOS nije uključen, gumb ostaje skriven."
          },
          "notifyNameConflict": "Ova RUBISE registracija i druga aplikacija na istom telefonu, obično Home Assistant Companion, dijele naziv obavijesti Home Assistanta {{service}}. Automatizacije koje ga koriste mogle bi doći do pogrešne aplikacije. Opozovite ovu registraciju ako RUBISE aplikacija više nije instalirana ili otvorite RUBISE aplikaciju kako bi se registrirala pod vlastitim nazivom.",
          "replacedTargetOff": "Ovaj telefon preuzeo je obavijesti od {{name}}, koji još uvijek ne prima nikakva upozorenja.",
          "bringBackReplaced": "Vrati {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Uređaj je aktivan",
            "help": "Vratite ovaj uređaj ako je uklonjen iz RUBISE-a."
          },
          "target_available": {
            "label": "Home Assistant može doći do aplikacije",
            "help": "Otvorite aplikaciju i provjerite njezinu registraciju obavijesti Home Assistanta i dozvole."
          },
          "user_assigned": {
            "label": "RUBISE korisnik je dodijeljen",
            "help": "Odaberite osobu koja posjeduje ili koristi ovaj uređaj."
          },
          "personal_profile": {
            "label": "Odabran je osobni profil",
            "help": "Sigurno odobrenje uređaja zahtijeva osobni profil."
          },
          "target_enabled": {
            "label": "RUBISE upozorenja su omogućena",
            "help": "Uključite Primaj RUBISE upozorenja na ovom uređaju, zatim ponovno spremite."
          },
          "secure_action_enabled": {
            "label": "Sigurno odobrenje uređaja je omogućeno",
            "help": "Omogućite sigurno odobrenje uređaja za zaštićene radnje alarma."
          },
          "capability_supported": {
            "label": "Autentificirane radnje su podržane",
            "help": "Ažurirajte ili ponovno registrirajte RUBISE aplikaciju kako bi Home Assistant javljao podršku za autentificirane radnje."
          },
          "restore_reconciled": {
            "label": "Vraćeno sigurnosno stanje je usklađeno",
            "help": "Nakon vraćanja sigurnosne kopije pregledajte i spremite dodjelu uređaja."
          },
          "user_access": {
            "label": "Dodijeljeni korisnik trenutno ima pristup",
            "help": "Pregledajte raspored pristupa i dozvole korisnika."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Vrata / kapija",
          "description": "Javlja je li kontaktni senzor vrata, kapije ili sličnog otvoren ili zatvoren. Obično okida alarm kada postane otvoren."
        },
        "window": {
          "label": "Prozor",
          "description": "Javlja je li kontaktni senzor prozora otvoren ili zatvoren. Obično okida alarm kada postane otvoren."
        },
        "opening": {
          "label": "Otvor",
          "description": "Javlja je li vrata, prozor, otvor ili sličan otvor otvoren ili zatvoren."
        },
        "motion": {
          "label": "Kretanje",
          "description": "Javlja kretanje. Obično okida alarm kada kretanje postane aktivno."
        },
        "occupancy": {
          "label": "Prisutnost u prostoru",
          "description": "Javlja prisutnost ili zauzetost prostora. Obično okida alarm kada prisutnost postane aktivna."
        },
        "vibration": {
          "label": "Vibracija",
          "description": "Javlja podrhtavanje, diranje, udarac ili kretanje na zaštićenom predmetu."
        },
        "smoke": {
          "label": "Dim",
          "description": "Javlja otkrivanje dima. Obično se koristi za sigurnosna upozorenja i hitne obavijesti."
        },
        "moisture": {
          "label": "Vlaga / curenje vode",
          "description": "Javlja otkrivanje vode ili vlage. Obično se koristi za sigurnosna upozorenja ili reakcije automatizacije."
        },
        "gas": {
          "label": "Plin",
          "description": "Javlja otkrivanje opasnog plina. Obično se koristi za sigurnosna upozorenja i hitne obavijesti."
        },
        "carbonMonoxide": {
          "label": "Ugljikov monoksid",
          "description": "Javlja otkrivanje ugljikova monoksida. Obično se koristi za sigurnosna upozorenja i hitne obavijesti."
        },
        "tamper": {
          "label": "Sabotaža",
          "description": "Javlja da je senzor ili uređaj možda otvoren, premješten ili da je diran."
        },
        "battery": {
          "label": "Baterija",
          "description": "Javlja stanje slabe baterije. Obično je korisno za obavijesti o održavanju, a ne kao okidač alarma za provalu."
        },
        "unknown": {
          "label": "Nepoznato",
          "description": "Entitet ne izlaže prepoznatu klasu uređaja. I dalje ga možete dodati ručno, ali provjerite koje stanje treba računati kao aktivno."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Svjetlo",
          "description": "Može se uključiti/isključiti i može podržavati svjetlinu, boju ili efekte."
        },
        "switch": {
          "label": "Prekidač",
          "description": "Jednostavan uređaj uključeno/isključeno, poput releja sirene, utičnice ili strujnog prekidača."
        },
        "button": {
          "label": "Gumb",
          "description": "Trenutna radnja poput ponovnog pokretanja, impulsa, testa ili okidača. Gumbi ne ostaju uključeni ili isključeni."
        },
        "script": {
          "label": "Skripta",
          "description": "Pokreće skriptu Home Assistanta. Korisno za složene reakcije alarma."
        },
        "scene": {
          "label": "Scena",
          "description": "Aktivira spremljenu scenu Home Assistanta."
        },
        "siren": {
          "label": "Sirena",
          "description": "Upravlja entitetom sirene ako je dostupan. Korisno za reakcije pokrenute alarmom."
        },
        "select": {
          "label": "Odabir",
          "description": "Napredni entitet kojim se može upravljati s opcijama za odabir. Koristite samo ako razumijete ponašanje uređaja."
        },
        "number": {
          "label": "Broj",
          "description": "Napredni entitet kojim se može upravljati s numeričkim vrijednostima. Koristite samo ako razumijete ponašanje uređaja."
        }
      },
      "badges": {
        "connected": "Povezano",
        "available": "Dostupno",
        "unavailable": "Nedostupno",
        "unknown": "Nepoznato",
        "rubiseEntity": "RUBISE entitet",
        "sourceManaged": "Upravljano izvorom",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrirani RF Bridge",
        "externalRfBridge": "Vanjski RF Bridge",
        "autoDiscovered": "Automatski"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binarni senzori"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binarni senzori koje izlaže integrirani RF Bridge. Prikazuju se samo kada je omogućeno izlaganje binarnih senzora RF Bridgea."
      },
      "sourceManaged": {
        "title": "Binarni senzori kojima upravlja izvor",
        "description": "Ove entitete generiraju ili njima upravljaju izvori RUBISE Home Alarma poput MQTT-a ili RF Bridgea. Prema zadanim postavkama skriveni su ovdje kako bi se izbjegla dupla povezivanja.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Vanjski RF Bridge",
          "haEntity": "HA entitet",
          "rubiseInternal": "RUBISE",
          "unknown": "Nepoznato"
        },
        "actions": {
          "manageMqtt": "Upravljaj u MQTT upravitelju",
          "manageRfBridge": "Upravljaj u RF Bridgeu",
          "manageSensors": "Upravljaj u Senzorima",
          "internalSource": "Unutarnji izvor",
          "unknownSource": "Nepoznat izvor"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Trajno izbrisati ovaj uklonjeni entitet iz RUBISE-a?",
        "homeAssistantUnchanged": "Temeljni entitet ili uređaj u Home Assistantu nije izbrisan.",
        "purgedFeedback": "Uklonjeni entitet trajno je izbrisan iz RUBISE pohrane. Može se ponovno otkriti ako još postoji u Home Assistantu.",
        "excludeWarning": "Ukloniti ovaj entitet iz RUBISE-a? Njegove žive RUBISE veze bit će odvojene, a ostat će dostupan u Uklonjenim uređajima radi vraćanja.",
        "purgeWarning": "Ovo briše spremljeno isključenje i ne može se poništiti. Ako entitet još postoji u Home Assistantu, otkrivanje ga može ponovno ponuditi kao novog kandidata.",
        "excludedFeedback": "Entitet je uklonjen iz RUBISE-a. Odvojeno je živih veza: {{count}}.",
        "excludedFeedback_one": "Entitet je uklonjen iz RUBISE-a. Odvojena je živa veza: {{count}}.",
        "excludedFeedback_few": "Entitet je uklonjen iz RUBISE-a. Odvojene su žive veze: {{count}}.",
        "restoredFeedback": "Entitet je vraćen u otkrivanje. Pregledajte ga i ponovno omogućite prije nego može okinuti rute alarma."
      },
      "lifecycle": {
        "sosUse": "Izvori okidanja SOS-a koji koriste ovaj senzor: {{count}}. Ne mogu pokrenuti SOS dok je uklonjen, a trajno uklanjanje ih briše.",
        "recoveryUnavailable": "Spremljene postavke ove stavke nedostaju pa se ne može vratiti. Odaberite „{{purge}}“, zatim „{{forget}}“ pod „{{suppressed}}“ i dodajte je ponovno.",
        "views": {
          "active": "Aktivno",
          "suppressed": "Potisnuto",
          "needs_attention": "Treba pažnju",
          "excluded": "Isključeno"
        },
        "types": {
          "action_target": "Radnja alarma",
          "notification_target": "Cilj obavijesti",
          "alarm_sensor": "Alarmni senzor",
          "event_source": "Izvor događaja",
          "credential_reader": "Čitač vjerodajnica"
        },
        "actions": {
          "enable": "Omogući",
          "disable": "Onemogući",
          "restore": "Vrati",
          "purge": "Ukloni trajno",
          "forget": "Zaboravi",
          "exclude": "Isključi"
        },
        "selectResource": "Odaberi {{name}}",
        "selected": "Odabrano: {{count}}",
        "selected_one": "Odabrano: {{count}}",
        "selected_few": "Odabrano: {{count}}",
        "viewsLabel": "Prikazi životnog ciklusa",
        "title": "Središte životnog ciklusa",
        "previewTitle": "Pregled promjena životnog ciklusa",
        "empty": "Nijedan resurs ne odgovara ovom prikazu životnog ciklusa.",
        "confirm": {
          "enable": "Upotreba u izvođenju se nastavlja. Nepromijenjene ovisnosti nastavljaju se samo kada je svaki potrebni resurs aktivan i omogućen.",
          "disable": "Upotreba u izvođenju se pauzira, ali spremljene ovisnosti ostaju povezane.",
          "forget": "Nadgrobna oznaka potiskivanja trajno se briše. Otkrivanje može ponovno ponuditi ovaj resurs.",
          "restore": "Resurs se vraća onemogućen. Pravila koja o njemu ovise ostaju obustavljena dok ne pritisnete Omogući. Nepromijenjene sigurne veze vraćaju se sada; sigurnosna ovlast i dalje zahtijeva ručno odobrenje.",
          "purge": "Konfiguracija i podaci za oporavak trajno se uklanjaju. Ostaje minimalna nadgrobna oznaka kako otkrivanje ne bi moglo ponovno stvoriti resurs.",
          "exclude": "Resurs će biti onemogućen, odvojen od žive upotrebe i potisnut iz otkrivanja. Sigurne veze se zadržavaju za vraćanje s provjerom sukoba."
        },
        "previewDescription": "Pregledajte radnju {{action}} za resurse: {{count}}. Cijela serija uspijeva ili se nijedna promjena ne sprema.",
        "previewDescription_one": "Pregledajte radnju {{action}} za resurs: {{count}}. Cijela serija uspijeva ili se nijedna promjena ne sprema.",
        "previewDescription_few": "Pregledajte radnju {{action}} za resurse: {{count}}. Cijela serija uspijeva ili se nijedna promjena ne sprema.",
        "description": "Upravljajte općim RUBISE resursima na jednom mjestu. Resursi ESPHome upravitelja i RF Bridgea ostaju u svojim panelima.",
        "providers": {
          "manual": "Ručno",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikacija Companion",
          "mobile_app": "Mobilna aplikacija",
          "ha_entity": "Entitet Home Assistanta",
          "mqtt": "MQTT",
          "home_assistant_tag": "Oznaka Home Assistanta",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Stanje nepoznato",
          "runtime": "Izvođenje",
          "available": "Dostupno",
          "unavailable": "Nedostupno"
        }
      },
      "dialogs": {
        "activeStates": "Aktivna stanja (odvojena zarezom)",
        "activeStatesHelp": "Zadano: on",
        "addAlarmInput": "Dodaj alarmni ulaz",
        "addCustomEvent": "Dodaj prilagođeni događaj",
        "addCustomTarget": "Dodaj prilagođeni cilj",
        "addEvent": "Dodaj događaj",
        "addSensorSource": "Dodaj kao izvor senzora",
        "addTarget": "Dodaj cilj",
        "bind": "Poveži",
        "bindHeading": "Poveži — {{name}}",
        "createNewSensor": "Stvori novi senzor",
        "customEventIntro": "Prilagođeni događaji pojavljuju se u graditelju radnji Recepata i pokreću se preko sabirnice događaja Home Assistanta. Koristite ih kada želite okinuti vlastite automatizacije umjesto izravnog upravljanja uređajima.",
        "customEventNameHelp": "Čitljiva oznaka prikazana u biraču radnji Recepata",
        "customEventTypeHelp": "Niz vrste događaja Home Assistanta koji se pokreće",
        "customEventTypes": "Prilagođene vrste (odvojene zarezom, neobavezno)",
        "customTargetEntityHelp": "Puni ID entiteta uređaja u Home Assistantu",
        "customTargetNameHelp": "Zadano je prijateljski naziv entiteta ili ID entiteta",
        "displayNameHelp": "Zadano je čitljiva verzija naziva usluge",
        "displayNameOptional": "Prikazani naziv (neobavezno)",
        "displayNamePickerHelp": "Prikazuje se u biračima ciljeva obavijesti",
        "enableTargetNow": "Omogući kao cilj obavijesti odmah",
        "entityFound": "Pronađeno: {{name}} — stanje: {{state}}",
        "entityFoundName": "Pronađeno: {{name}}",
        "entityId": "ID entiteta",
        "entityIdHelp": "Puni ID entiteta Home Assistanta koji se koristi kao okidač alarmnog ulaza",
        "entityLabel": "Entitet",
        "entityNotFound": "Nije pronađeno u Home Assistantu — i dalje će biti spremljeno.",
        "eventType": "Vrsta događaja",
        "eventTypeHelp": "Vrsta događaja Home Assistanta koja se pokreće kada ovaj cilj primi obavijest",
        "eventTypesFilter": "Filtar vrsta događaja (neobavezno – ako nijedna nije odabrana, okidaju svi događaji)",
        "label": "Oznaka",
        "linkExistingSensor": "Poveži s postojećim senzorom",
        "missingEventType": "nedostaje vrsta događaja",
        "notifyEntityHelp": "Odaberite ili unesite entitet obavijesti Home Assistanta. Ciljevi Browser Push koriste HTML5 povratne pozive kada su dostupni.",
        "notifyService": "Usluga obavijesti",
        "notifyServiceHelp": "Koristite naziv usluge obavijesti Home Assistanta. Prefiks notify. nije obavezan.",
        "outputModes": {
          "notificationMirror": "Zrcali svaku odgovarajuću obavijest",
          "routedTarget": "Usmjereni cilj"
        },
        "payloadPresets": {
          "compact": "Kompaktno",
          "custom_fields": "Prilagođena polja",
          "custom_payload": "Prilagođeni sadržaj",
          "full_safe": "Potpuno sigurno",
          "standard": "Standardno"
        },
        "payloadProfiles": {
          "basicMessage": "Osnovna poruka",
          "customData": "Prilagođeni podaci",
          "mobileApp": "Kompatibilnost s mobilnom aplikacijom",
          "titleMessage": "Naslov + poruka"
        },
        "selectSensor": "Odaberi senzor",
        "sensorIdExtHelp": "Mora završavati na _ext za senzore povezane s entitetom",
        "sensorIdPatternHelp": "Mora odgovarati [a-z0-9_]+; preporučuje se završetak na _ext",
        "staticEventData": "JSON statičnih podataka događaja",
        "staticEventDataHelp": "Neobavezan objekt spojen u pokrenuti događaj Home Assistanta. Primjer: {\"route\":\"security\"}",
        "targetExists": "Ovaj cilj već postoji. Spremanje će ažurirati njegov naziv i stanje omogućenosti.",
        "targetSensor": "Ciljni senzor"
      },
      "errors": {
        "eventTypeFormat": "Vrsta događaja smije sadržavati samo slova, brojeve i podvlake",
        "alreadyRegistered": "Ovo je odredište već registrirano",
        "bindingFailed": "Povezivanje senzora nije uspjelo",
        "entityIdRequired": "ID entiteta je obavezan",
        "eventTypeRequired": "Vrsta događaja je obavezna",
        "lifecycleFailed": "Promjena životnog ciklusa uređaja za obavijesti nije uspjela",
        "notifyEntityRequired": "Entitet obavijesti je obavezan",
        "notifyServiceRequired": "Usluga obavijesti je obavezna",
        "selectExistingSensor": "Odaberite postojeći senzor",
        "sensorIdExists": "ID senzora već postoji",
        "sensorIdFormat": "ID senzora mora odgovarati [a-z0-9_]+",
        "sensorIdRequired": "ID senzora je obavezan",
        "sensorNameRequired": "Naziv senzora je obavezan",
        "sensorNotFound": "Senzor nije pronađen"
      }
    },
    "recipes": {
      "title": "Recepti",
      "alarmReactions": "Reakcije alarma",
      "inputAdapters": "Ulazni adapteri",
      "vacationSchedules": "Rasporedi odmora",
      "addAlarmAction": "Dodaj radnju alarma",
      "editAlarmAction": "Uredi radnju alarma",
      "addSchedule": "Dodaj raspored",
      "editSchedule": "Uredi raspored",
      "noAlarmActions": "Nisu podešene radnje alarma.",
      "noSchedules": "Nisu podešeni rasporedi.",
      "noActions": "Nema radnji",
      "test": "Testiraj",
      "testing": "Testiranje...",
      "fired": "Izvršeno!",
      "vacation": {
        "title": "Rasporedi odmora",
        "haTime": "HA vrijeme",
        "schedulerStatus": "Planer",
        "schedulerActive": "aktivno",
        "schedulerDisabled": "onemogućeno",
        "registeredSchedules": "registriranih rasporeda",
        "invalidSchedulesWarning": "Nevaljanih rasporeda koji nisu registrirani: {{count}}.",
        "invalidSchedulesWarning_one": "Nevaljan raspored koji nije registriran: {{count}}.",
        "invalidSchedulesWarning_few": "Nevaljana rasporeda koja nisu registrirana: {{count}}.",
        "addSchedule": "Dodaj raspored odmora",
        "editSchedule": "Uredi raspored",
        "empty": {
          "title": "Još nema rasporeda odmora.",
          "description": "Stvorite jednostavan raspored za uključivanje svjetala ili prekidača dok ste odsutni."
        },
        "name": "Naziv rasporeda",
        "enabled": "Omogućeno",
        "manualOn": "Ručno uključeno",
        "manualOnHelp": "Ručni način odmora za ovaj raspored. Ne onemogućuje zakazano izvršavanje.",
        "days": "Dani",
        "everyDay": "Svaki dan",
        "startTime": "Vrijeme početka",
        "endTime": "Vrijeme završetka",
        "startAction": "Početna radnja",
        "endActionHelp": "Završne radnje izvršavaju se samo kada raspored ima izričitu završnu radnju.",
        "test": "Testiraj",
        "nextRun": "Sljedeće",
        "nextRunNone": "Nema sljedećeg izvršavanja",
        "lastRun": "Zadnje",
        "neverRun": "Nikad izvršeno",
        "lastResult": "Zadnji rezultat",
        "errors": {
          "scheduleFailed": "Raspored nije uspio."
        },
        "validation": {
          "nameRequired": "Naziv rasporeda je obavezan",
          "daysRequired": "Odaberite barem jedan dan",
          "invalidTime": "Unesite valjano vrijeme",
          "actionRequired": "Odaberite cilj radnje i uslugu"
        },
        "requireVacationMode": "Zahtijevaj način Odmor",
        "requireVacationModeHelp": "Kada je omogućeno, ovaj se raspored izvršava samo dok je alarm naoružan – odmor.",
        "status": {
          "disabled": "Onemogućeno",
          "invalid": "Nevaljano",
          "no_action": "Nema radnje",
          "scheduled": "Zakazano",
          "completed": "Dovršeno"
        },
        "scope": "Opseg",
        "manualSimulation": {
          "label": "Ručna simulacija odmora",
          "description": "Odmah uključuje ovaj raspored za ručnu simulaciju prisutnosti ili testiranje. Zakazana vremena početka i završetka i dalje rade uobičajeno.",
          "badge": "Ručna simulacija",
          "help": "Izvršava ovaj raspored odmora kao da je trenutno aktivan. Korisno za simulaciju prisutnosti ili testiranje. Zakazana vremena početka i završetka i dalje rade uobičajeno.",
          "on": "Ručna simulacija uključena",
          "off": "Ručna simulacija isključena"
        },
        "onlyVacationMode": {
          "label": "Izvršavaj samo u načinu Odmor",
          "description": "Kada je omogućeno, ovaj se raspored izvršava samo dok je alarm naoružan – odmor. Isključite ovo ako želite da se ista rutina prisutnosti izvršava i kada način Odmor nije aktivan.",
          "badge": "Samo način Odmor"
        },
        "startActions": "Početne radnje",
        "endActions": "Završne radnje",
        "actionsHelp": "Početne radnje izvršavaju se u vrijeme početka. Završne radnje izvršavaju se samo kada je podešeno vrijeme završetka.",
        "endActionsHelp": "Završne radnje izvršavaju se u vrijeme završetka. Ostavite prazno kako bi RUBISE, kada je moguće, izveo sigurne obrnute radnje.",
        "enabledHelp": "Omogućuje ovom rasporedu odmora da se izvrši u zakazano vrijeme.",
        "enabledBadge": "Omogućeno",
        "disabledBadge": "Onemogućeno",
        "controls": "Kontrole",
        "scheduleControls": "Kontrole rasporeda",
        "scopeAndControl": "Opseg i kontrola",
        "browserTime": "Vrijeme preglednika",
        "timezoneMismatch": "Vremenske zone se razlikuju — vremena rasporeda tumače se u vremenu Home Assistanta."
      },
      "manualOn": "Ručno UKLJUČENO",
      "fields": {
        "label": "Oznaka",
        "triggerWhenAlarmStateIs": "Okini kada je stanje alarma:",
        "offTime": "Vrijeme isključivanja",
        "activeDays": "Aktivni dani",
        "onlyVacationMode": "Aktivno samo u načinu Odmor",
        "manualOverrideActive": "Ručno nadjačavanje aktivno",
        "manualOverrideHelp": "Prisiljava radnje uključivanja da se izvrše odmah bez obzira na stanje alarma. Korisno za testiranje.",
        "onTimeActions": "Radnje u vrijeme uključivanja (vrijeme isključivanja automatski obrće turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Kada se okine Upozorenje senzora:"
      },
      "description": "Recepti izvršavaju jednostavne radnje kada alarm promijeni stanje ili kada se dosegne raspored. Mogu upravljati svjetlima, prekidačima, scenama, skriptama ili slati događaje radi kompatibilnosti. Recepti ne zamjenjuju automatizacije Home Assistanta; pružaju uobičajene prečace usmjerene na alarm.",
      "tabs": {
        "alarmReactions": "Reakcije alarma",
        "actionSchedules": "Rasporedi radnji",
        "vacationSchedules": "Rasporedi odmora",
        "alarmScheduler": "Planer alarma",
        "smartArmTriggers": "Okidači pametnog naoružavanja",
        "tags": "Oznake"
      },
      "help": {
        "alarmReactions": "Izvršavaj radnje kada alarm uđe u odabrano stanje, poput okinut, naoružan – odsutan ili razoružan, ili kada se okine povezano pravilo Upozorenja senzora.",
        "actionSchedules": "Izvršavaj radnje u utvrđeno vrijeme. Raspored možete po želji ograničiti na jedan način alarma.",
        "vacationSchedules": "Izvršavaj radnje u stilu prisutnosti dok ste odsutni ili dok je aktivan način Odmor.",
        "alarmScheduler": "Automatski naoružajte alarm u utvrđeno vrijeme. Zakazano razoružavanje je neobavezno i treba je koristiti pažljivo.",
        "smartArmTriggers": "Neka odabrani senzori zatraže naoružavanje kroz uobičajeni alarmni cjevovod. Pametno naoružavanje može samo naoružati; nikada ne razoružava alarm."
      },
      "actions": {
        "title": "Radnje",
        "add": "Dodaj radnju",
        "addReaction": "Dodaj reakciju",
        "deviceAction": "Radnja uređaja",
        "deviceActionHelp": "Upravljajte poznatim entitetom Home Assistanta kojim RUBISE može izravno rukovati, poput svjetla, prekidača, scene, skripte ili pomoćnika.",
        "customEvent": "Prilagođeni događaj",
        "customEventHelp": "Prilagođeni događaj pokreće događaj Home Assistanta radi kompatibilnosti s automatizacijama ili integracijama kojima RUBISE ne upravlja izravno.",
        "editorHelp": "Odaberite registrirani cilj kada je dostupan. Ručni ID entiteta koristite samo kada cilj nije naveden.",
        "eventType": "Vrsta događaja",
        "eventData": "JSON podaci događaja",
        "eventDataHelp": "Koristite valjan JSON. Upotrijebite {} ako podaci nisu potrebni.",
        "customEvents": "Prilagođeni događaji",
        "noTargets": "Još nema registriranih ciljeva. Otvorite Uređaje i registrirajte cilj ili ručno unesite ID entiteta.",
        "entityId": "ID entiteta",
        "state": "Stanje",
        "entityNotFound": "Entitet nije pronađen u Home Assistantu",
        "selectAction": "Odaberi radnju...",
        "service": "Usluga, na primjer turn_on",
        "types": {
          "device": "Radnja uređaja",
          "homeAssistantService": "Usluga Home Assistanta",
          "sceneScript": "Scena ili skripta",
          "customEvent": "Prilagođeni događaj"
        },
        "helpers": {
          "device": "Upravljajte poznatim entitetom Home Assistanta kojim RUBISE može izravno rukovati, poput svjetla, prekidača, scene, skripte ili pomoćnika.",
          "homeAssistantService": "Pozovite uslugu Home Assistanta poput light.turn_on, switch.turn_off ili script.turn_on.",
          "sceneScript": "Aktivirajte scenu ili pokrenite skriptu.",
          "customEvent": "Pokrenite događaj Home Assistanta radi kompatibilnosti s drugim automatizacijama ili integracijama.",
          "eventData": "Podaci događaja moraju biti valjan JSON. Upotrijebite {} ako podaci nisu potrebni.",
          "serviceData": "Neobavezni podaci usluge Home Assistanta kao JSON. Upotrijebite {} ako podaci nisu potrebni."
        },
        "editor": {
          "type": "Vrsta radnje",
          "chooseRegisteredTarget": "Odaberi registrirani cilj",
          "manualEntityHelp": "Koristite ovo samo kada cilj nije naveden.",
          "noTargets": "Nisu pronađeni registrirani ciljevi. Ručno unesite ID entiteta Home Assistanta.",
          "serviceName": "Naziv usluge",
          "serviceData": "JSON podataka usluge",
          "addSuccessAction": "Dodaj radnju nakon uspjeha",
          "addReactionAction": "Dodaj radnju reakcije",
          "addScheduledAction": "Dodaj zakazanu radnju",
          "addStartAction": "Dodaj početnu radnju",
          "addEndAction": "Dodaj završnu radnju",
          "target": "Cilj",
          "manualEntityId": "Ručni ID entiteta",
          "remove": "Ukloni radnju"
        },
        "validation": {
          "invalidJson": "Podaci događaja moraju biti valjan JSON. Upotrijebite {} ako podaci nisu potrebni."
        },
        "compatibilityAcknowledge": "Razumijem da ova radnja kompatibilnosti može upravljati odabranim entitetom Home Assistanta.",
        "compatibilityWarning": "Napredni ručni pozivi usluga zaobilaze uređivač registriranih radnji. RUBISE i dalje provjerava njihovu domenu, uslugu, entitet i podatke u trenutku izvršavanja.",
        "devicesGroup": "Uređaji",
        "eventOptionPrefix": "[Događaj] {{name}}"
      },
      "dialogs": {
        "addReaction": "Dodaj reakciju alarma",
        "editReaction": "Uredi reakciju alarma",
        "reactionSubtitle": "Pošaljite radnju Home Assistanta kada nastupe odabrana stanja alarma ili se okine povezano Upozorenje senzora.",
        "triggerHelp": "Odaberite koja će stanja alarma pokrenuti ovu reakciju. Primjer: Okinut uključuje svjetla kada se alarm oglasi.",
        "actionScheduleSubtitle": "Izvršavaj radnje u utvrđeno vrijeme. Raspored možete po želji ograničiti na jedan način alarma.",
        "vacationSubtitle": "Izvršavaj radnje u stilu prisutnosti dok ste odsutni ili dok je aktivan način Odmor.",
        "alarmScheduleSubtitle": "Zatražite naoružavanje alarma ili neobavezno razoružavanje kroz postojeći alarmni cjevovod.",
        "overnightHelp": "Noćni rasponi su podržani. Na primjer, 22:00 do 06:00 počinje na odabrani dan i nastavlja se u sljedeće jutro.",
        "sensorAlertTriggerHelp": "Odaberite pravila Upozorenja senzora koja pokreću ovu reakciju kada se okinu, čak i ako nijedan telefon ne primi upozorenje. Koristite stanja alarma, pravila Upozorenja senzora ili oboje.",
        "noSensorAlertRules": "Još nema pravila Upozorenja senzora. Dodajte jedno na kartici Upozorenja senzora."
      },
      "validation": {
        "nameRequired": "Naziv je obavezan",
        "daysRequired": "Odaberite barem jedan dan",
        "invalidTime": "Unesite valjano vrijeme",
        "invalidJson": "Podaci događaja moraju biti valjan JSON. Upotrijebite {} ako podaci nisu potrebni.",
        "triggerRequired": "Odaberite barem jedno stanje alarma ili pravilo Upozorenja senzora"
      },
      "modeFilters": {
        "always": "Uvijek",
        "disarmed": "Samo kada je razoružano",
        "armedHome": "Samo kada je naoružano – kod kuće",
        "armedAway": "Samo kada je naoružano – odsutan",
        "armedNight": "Samo kada je naoružano – noć",
        "armedVacation": "Samo kada je naoružano – odmor",
        "armedCustomBypass": "Samo kada je naoružano – prilagođeno zaobilaženje"
      },
      "actionSchedules": {
        "add": "Dodaj raspored radnji",
        "edit": "Uredi raspored radnji",
        "modeFilter": "Ograničenje načina alarma",
        "empty": {
          "title": "Još nema rasporeda radnji.",
          "description": "Dodajte raspored za izvršavanje jednostavnih radnji Home Assistanta u utvrđeno vrijeme."
        },
        "startActions": "Početne radnje",
        "endActions": "Završne radnje",
        "regenerateEndActions": "Ponovno generiraj završne radnje",
        "regenerateConfirm": "Zamijeniti trenutne završne radnje sigurnim inverznim radnjama izvedenim iz početnih radnji?",
        "endActionsHelp": "Završne radnje izvršavaju se u vrijeme završetka prikazanim redoslijedom. Spremaju se neovisno o početnoj fazi."
      },
      "scheduler": {
        "add": "Dodaj raspored alarma",
        "edit": "Uredi raspored alarma",
        "alarmAction": "Radnja alarma",
        "time": "Vrijeme",
        "timezone": "Vremenska zona",
        "allowDisarm": "Dopusti ovom rasporedu da razoružava alarm",
        "allowDisarmHelp": "Zakazano razoružavanje može smanjiti sigurnost. Omogućite je samo za pouzdane rutine.",
        "disarmWarning": "Zakazano razoružavanje može smanjiti sigurnost. Koristite samo za pouzdane rutine.",
        "disarmBadge": "Zakazano razoružavanje",
        "successActions": "Radnje nakon uspjeha",
        "successActionsHelp": "Neobavezne radnje koje se izvršavaju tek nakon što zakazana radnja alarma uspije.",
        "empty": {
          "title": "Još nema rasporeda alarma.",
          "description": "Dodajte raspored za automatsko naoružavanje alarma."
        },
        "actions": {
          "armHome": "Naoružaj – kod kuće",
          "armAway": "Naoružaj – odsutan",
          "armNight": "Naoružaj – noć",
          "armVacation": "Naoružaj – odmor",
          "armCustomBypass": "Naoružaj – prilagođeno zaobilaženje",
          "disarm": "Razoružaj"
        },
        "pinPolicies": {
          "backend": "Koristi postavke alarma",
          "always": "Uvijek zahtijevaj PIN",
          "never": "Bez PIN-a, samo ako pozadinski sustav dopušta"
        },
        "validation": {
          "disarmRequiresConfirmation": "Omogućite potvrdu zakazanog razoružavanja prije spremanja rasporeda razoružavanja."
        },
        "approved": "Odobreno",
        "approvalRequired": "Potrebno odobrenje",
        "reviewApprove": "Pregledaj i odobri",
        "approvalConfirm": "Odobriti upravo ovaj raspored? Kasnije promjene njegove radnje, vremena, ponavljanja ili radnji nakon uspjeha opozvat će odobrenje. Vrijeme automatski prati Home Assistant.",
        "scopedApprovalHelp": "Spremanje promjena opoziva svako prethodno odobrenje. Administrator mora pregledati i odobriti upravo ovu radnju, vrijeme, ponavljanje i definiciju radnji nakon uspjeha prije nego se može omogućiti. Vrijeme rasporeda automatski prati Home Assistant."
      },
      "reactions": {
        "add": "Dodaj reakciju",
        "edit": "Uredi reakciju",
        "sensorAlertBadge": "Upozorenje senzora: {{name}}",
        "ruleRemoved": "Pravilo uklonjeno"
      },
      "schedules": {
        "addActionSchedule": "Dodaj raspored radnji",
        "addVacationSchedule": "Dodaj raspored odmora"
      },
      "smartArm": {
        "add": "Dodaj okidač pametnog naoružavanja",
        "enableFeature": "Omogući okidače pametnog naoružavanja",
        "globalStatus": "Pametno naoružavanje",
        "enabled": "Omogućeno",
        "disabled": "Onemogućeno",
        "invalid": "Nevaljano",
        "rulesConfigured": "podešenih pravila",
        "conditions": "Uvjeti",
        "cooldown": "stanka {{seconds}} s",
        "oncePerWindow": "Jednom po prozoru rasporeda",
        "delay": "odgoda na čekanju",
        "lastResult": "Zadnji rezultat",
        "lastOk": "Spremno za naoružavanje",
        "test": "Testiraj",
        "testWouldRun": "Test bi zatražio naoružavanje",
        "testWouldNotRun": "Test se ne bi izvršio",
        "sourceUnknown": "Nepoznat izvor",
        "safetyNote": "Okidači pametnog naoružavanja samo traže naoružavanje kroz postojeći alarmni cjevovod. Ne mogu razoružati, zaobići pravila PIN-a niti izravno promijeniti stanje alarma.",
        "armOnlyWarning": "Pametno naoružavanje samo naoružava. Za razoružavanje prema satu koristite Planer alarma i ondje ostavite razoružavanje kao opciju.",
        "empty": {
          "title": "Još nema okidača pametnog naoružavanja.",
          "description": "Dodajte okidač kako bi pouzdan senzor mogao zatražiti naoružavanje kada su ispunjeni pravi uvjeti."
        },
        "pending": {
          "title": "Pametno naoružavanje na čekanju",
          "runsAt": "izvršava se u",
          "cancel": "Otkaži naoružavanje na čekanju"
        },
        "dialog": {
          "add": "Dodaj okidač pametnog naoružavanja",
          "edit": "Uredi okidač pametnog naoružavanja",
          "subtitle": "Odaberite senzor, okidač, radnju naoružavanja, raspored i zaštite. Ova značajka samo traži naoružavanje."
        },
        "templates": {
          "title": "Početni predlošci",
          "leave_house": {
            "title": "Napuštanje kuće",
            "description": "Koristite završni izlaz, kapiju ili vanjska vrata za zahtjev Naoružaj – odsutan."
          },
          "bedtime": {
            "title": "Vrijeme spavanja",
            "description": "Koristite senzor u hodniku ili spavaćoj sobi za zahtjev Naoružaj – noć tijekom večeri."
          },
          "manual_sensor": {
            "title": "Prilagođeni senzor",
            "description": "Počnite od jednostavnog zahtjeva za naoružavanje na temelju senzora."
          },
          "area_protection": {
            "title": "Zaštita područja",
            "description": "Koristite senzor područja za zahtjev naoružavanja odabranog načina nakon odgode na čekanju."
          }
        },
        "sections": {
          "source": "Izvor",
          "trigger": "Okidač",
          "action": "Zahtjev za naoružavanje",
          "schedule": "Raspored",
          "conditions": "Zaštite"
        },
        "fields": {
          "name": "Naziv okidača",
          "enabledHelp": "Onemogućeni okidači pametnog naoružavanja ostaju spremljeni, ali ne traže naoružavanje.",
          "manualEntity": "Ručni ID entiteta Home Assistanta",
          "durationSeconds": "Trajanje u sekundama",
          "windowSeconds": "Sekunde prozora zatvaranja",
          "delaySeconds": "Sekunde odgode na čekanju",
          "pinPolicy": "Pravilo PIN-a",
          "allowCancel": "Dopusti otkazivanje tijekom odgode na čekanju",
          "allowCancelHelp": "Ako se senzor tijekom odgode vrati u prethodno stanje, naoružavanje na čekanju se otkazuje. To ne vrijedi za „Postaje aktivan” i „Otvara se”, jer se tipke i senzori pokreta sami vraćaju u mirovanje.",
          "from": "Od",
          "to": "Do",
          "timezone": "Vremenska zona",
          "blockTriggered": "Blokiraj dok je alarm okinut",
          "blockTriggeredHelp": "Izbjegava pokretanje novog zahtjeva za naoružavanje tijekom aktivnog alarma.",
          "blockPending": "Blokiraj dok je alarm na čekanju",
          "blockPendingHelp": "Izbjegava slaganje zahtjeva pametnog naoružavanja povrh odgode ulaza ili izlaza.",
          "blockSos": "Blokiraj tijekom SOS / Prisile",
          "blockSosHelp": "Hitni događaji sprječavaju automatske zahtjeve za naoružavanje.",
          "cooldownSeconds": "Sekunde stanke",
          "disarmBlockSeconds": "Čekanje nakon razoružavanja (sekunde)",
          "disarmBlockHelp": "Senzor ne može naoružati tako brzo nakon razoružavanja, pa dolazak kući ne naoružava alarm ponovno. 0 isključuje ovo.",
          "oncePerWindow": "Jednom po prozoru rasporeda",
          "oncePerWindowHelp": "Sprječava da isti okidač više puta naoružava alarm tijekom jednog zakazanog prozora."
        },
        "sources": {
          "choose": "Odaberi izvor senzora",
          "managed": "Upravljani senzori",
          "rfBridge": "RF Bridge senzori",
          "binarySensors": "Binarni senzori Home Assistanta",
          "sensor": "Upravljani senzor",
          "rf_bridge_sensor": "RF Bridge senzor",
          "ha_binary_sensor": "Binarni senzor Home Assistanta",
          "service": "Izvor usluge"
        },
        "sourceHelp": "Koristite pouzdane senzore koji predstavljaju namjernu prisutnost ili izlazno ponašanje. Izvori pametnog naoružavanja ne bi trebali biti senzori koji često titraju ili se slučajno okidaju.",
        "triggers": {
          "becomesActive": "Postaje aktivan",
          "becomesInactive": "Postaje neaktivan",
          "opens": "Otvara se",
          "closes": "Zatvara se",
          "activeFor": "Aktivan tijekom",
          "inactiveFor": "Neaktivan tijekom",
          "opensThenCloses": "Otvara se pa zatvara"
        },
        "triggerHelp": "Odaberite prijelaz senzora koji treba zatražiti naoružavanje. Okidači s trajanjem čekaju prije procjene uvjeta.",
        "pinPolicies": {
          "useAlarmSettings": "Koristi postavke alarma",
          "neverRequirePin": "Bez PIN-a, samo ako pozadinski sustav dopušta",
          "requireConfirmation": "Zahtijevaj potvrdu"
        },
        "schedule": {
          "always": "Uvijek aktivno",
          "scheduled": "Zakazano",
          "disabled": "Onemogućeno"
        },
        "scheduleHelp": {
          "always": "Ovaj okidač može zatražiti naoružavanje u bilo koje vrijeme.",
          "scheduled": "Ovaj okidač traži naoružavanje samo tijekom odabranog vremenskog prozora. Noćni rasponi su podržani.",
          "disabled": "Okidač je spremljen, ali neće tražiti naoružavanje dok se ponovno ne omogući."
        },
        "validation": {
          "sourceRequired": "Odaberite izvorni senzor ili unesite entitet binarnog senzora Home Assistanta."
        },
        "blockReasons": {
          "none": "Nema razloga za blokadu",
          "disabled": "Onemogućeno",
          "global_disabled": "Pametno naoružavanje onemogućeno",
          "validation_failed": "Provjera nije uspjela",
          "schedule_disabled": "Raspored onemogućen",
          "outside_schedule": "Izvan rasporeda",
          "alarm_state_not_allowed": "Stanje alarma nije dopušteno",
          "alarm_triggered": "Alarm je okinut",
          "alarm_pending": "Alarm je na čekanju",
          "sos_active": "SOS / Prisila aktivna",
          "pending_exists": "Drugi zahtjev pametnog naoružavanja je na čekanju",
          "cooldown_active": "Stanka aktivna",
          "already_ran_this_window": "Već izvršeno tijekom ovog prozora rasporeda",
          "clear_zone_active": "Potrebna mirna zona je aktivna",
          "clear_sensor_active": "Potreban mirni senzor je aktivan",
          "required_entity_inactive": "Potreban entitet je neaktivan",
          "required_entity_active": "Entitet koji mora biti neaktivan je aktivan",
          "no_motion_window": "Uvjet bez kretanja nije ispunjen",
          "presence_home": "Uvjet prisutnosti kaže da je netko kod kuće",
          "presence_away": "Uvjet prisutnosti kaže da su svi odsutni",
          "requires_confirmation": "Potrebna potvrda",
          "pending_expired": "Odgoda je završila dok je Home Assistant bio isključen",
          "confirmation_not_sent": "Nijedan telefon nije bilo moguće pitati za potvrdu",
          "dependency_suspended": "Pauzirano: senzor koji se koristi onemogućen je ili uklonjen",
          "no_matching_rule": "Nema odgovarajućeg pravila",
          "source_inactive": "Izvor je neaktivan",
          "rule_not_found": "Pravilo nije pronađeno",
          "disarm_not_supported": "Pametno naoružavanje ne može razoružati",
          "invalid_alarm_action": "Nevaljana radnja naoružavanja",
          "source_required": "Izvor je obavezan",
          "invalid_schedule": "Nevaljan raspored",
          "days_required": "Odaberite barem jedan dan",
          "allowed": "Dopušteno",
          "feature_disabled": "Pametno naoružavanje onemogućeno",
          "rule_disabled": "Pravilo onemogućeno",
          "schedule_inactive": "Izvan rasporeda",
          "pending_rule_exists": "Drugi zahtjev pametnog naoružavanja je na čekanju",
          "already_fired_this_window": "Već izvršeno tijekom ovog prozora rasporeda",
          "zone_not_clear": "Potrebna mirna zona je aktivna",
          "sensor_not_clear": "Potreban mirni senzor je aktivan",
          "entity_condition_failed": "Uvjet entiteta nije ispunjen",
          "motion_recently_detected": "Uvjet nedavnog kretanja nije ispunjen",
          "manual_disarm_block": "Blokirano nakon ručnog razoružavanja",
          "unknown_source": "Nepoznat izvor",
          "trigger_not_matched": "Uvjet okidača nije podudaran",
          "waiting_for_close": "Čeka se događaj zatvaranja",
          "location_profile_disabled": "Profil odlaska telefona onemogućen",
          "location_safety_ack_required": "Potrebna sigurnosna potvrda",
          "location_entity_required": "Potreban je entitet prisutnosti",
          "location_invalid_entity": "Nevaljan entitet prisutnosti",
          "location_state_unsafe": "Stanje prisutnosti je nepoznato ili nedostupno",
          "location_not_home_before_departure": "Entitet nije bio kod kuće prije odlaska",
          "location_not_away": "Entitet nije izvan kuće",
          "location_not_everyone_away": "Nisu svi odabrani odsutni",
          "location_stale": "Ažuriranje prisutnosti je prestaro",
          "location_condition_failed": "Aktivan je uvjet „ne naoružavaj“",
          "location_episode_active": "Epizoda odlaska već je na čekanju",
          "location_episode_completed": "Ova epizoda odlaska već je izvršena",
          "location_alarm_not_disarmed": "Alarm nije razoružan",
          "household_home": "Netko je kod kuće",
          "household_unavailable": "Prisutnost kućanstva je nedostupna",
          "household_unknown": "Lokacija člana kućanstva je nepoznata",
          "user_absent": "Osoba je označena kao Odsutna"
        }
      },
      "locationAware": {
        "title": "Naoružavanje pri odlasku telefona",
        "description": "Po želji naoružajte alarm kada odabrani entiteti prisutnosti Home Assistanta napuste Kuću. Koristi se samo zona Kuća Home Assistanta.",
        "globalEnabled": "Omogući naoružavanje pri odlasku telefona",
        "add": "Dodaj profil naoružavanja telefonom",
        "minutes": "min odgodnog vremena",
        "episode": "Epizoda",
        "resetEpisode": "Poništi epizodu",
        "testWouldArm": "Test bi zatražio naoružavanje",
        "testWouldNotArm": "Test ne bi naoružao",
        "testArmAccepted": "Probno naoružavanje prihvaćeno",
        "testArmFailed": "Probno naoružavanje nije uspjelo",
        "safetyNote": "Naoružavanje pri odlasku telefona je neobavezna i konzervativna. Nikad ne razoružava, sprema GPS lokacije samo ako je to uključeno i provjerava je li alarm još razoružan prije traženja naoružavanja.",
        "armOnlyWarning": "Ova značajka može samo naoružati. Nikad ne razoružava alarm i nikad ne zaobilazi uobičajeni alarmni cjevovod.",
        "policyHelp": "Određena osoba prati jednu odabranu osobu. Bilo koja odabrana prati prvi odabrani entitet koji napusti Kuću. Svi odabrani čeka dok svi odabrani entiteti nisu odsutni.",
        "noPresenceEntities": "Nisu pronađeni entiteti person ili device_tracker. Prvo stvorite osobu ili praćenje uređaja u Home Assistantu.",
        "safetyAckText": "Pažljivo ovo pregledajte prije omogućavanja. Nepoznata ili nedostupna stanja lokacije zatvaraju se na sigurnu stranu, a telefoni koji su već odsutni nakon ponovnog pokretanja ne naoružavaju alarm dok se ne vrate kući i ponovno ne odu.",
        "empty": {
          "title": "Još nema profila odlaska telefona.",
          "description": "Dodajte profil za traženje naoružavanja nakon što odabrani telefon ili osoba napusti Kuću."
        },
        "dialog": {
          "add": "Dodaj naoružavanje pri odlasku telefona",
          "edit": "Uredi naoružavanje pri odlasku telefona",
          "subtitle": "Koristite entitete person ili device_tracker Home Assistanta za traženje naoružavanja nakon odlaska. RUBISE ne sprema vrijednosti lokacije."
        },
        "sections": {
          "departure": "Okidač odlaska",
          "armRequest": "Zahtjev za naoružavanje",
          "conditions": "Ne naoružavaj kada",
          "notificationRouting": "Usmjeravanje obavijesti"
        },
        "fields": {
          "name": "Naziv profila",
          "enabledHelp": "Onemogućeni profili ostaju spremljeni, ali ne traže naoružavanje.",
          "triggerPolicy": "Pravilo okidača",
          "entities": "Entiteti prisutnosti",
          "primaryEntity": "Određena osoba",
          "graceMinutes": "Minute odgodnog vremena",
          "recentUpdateHours": "Sati prozora nedavnog ažuriranja",
          "requireRecentUpdate": "Zahtijevaj nedavno ažuriranje prisutnosti",
          "requireRecentUpdateHelp": "Blokira naoružavanje ako se odabrani entiteti prisutnosti nisu nedavno ažurirali.",
          "requireConfirmedLocation": "Čekaj potvrđenu lokaciju prije naoružavanja",
          "requireConfirmedLocationHelp": "Kada je isključeno, RUBISE naoružava kada odbrojavanje završi, čak i ako ovaj telefon ne može poslati svježu lokaciju. Izvješće da je netko kod kuće i dalje je otkazuje.",
          "manualDisarmSuppression": "Potisni nakon ručnog razoružavanja",
          "manualDisarmSuppressionHelp": "Nakon što ovaj profil naoružava alarm, neće ga ponovno naoružati dok se entitet odlaska ne vrati kući i ponovno ne ode.",
          "safetyAcknowledged": "Razumijem da ovo može naoružati alarm kada odabrani telefoni napuste Kuću.",
          "graceRadiusEnabled": "Prikaži dijagnostičku marginu karte",
          "graceRadiusDistance": "Margina prikaza karte",
          "graceRadiusUnit": "Jedinica",
          "graceRadiusHelp": "Samo vizualna pomoć. Stanje Home Assistanta i dalje odlučuje o Kod kuće ili Izvan kuće; ova margina nikad ne odobrava naoružavanje.",
          "behavior": "Nakon odgodnog vremena odlaska",
          "targetArmMode": "Ciljni način naoružavanja",
          "quickArmDevice": "Uređaj za obavijest Brzog naoružavanja",
          "chooseNotificationDevice": "Odaberi uređaj za obavijesti",
          "quickArmDeviceHelp": "Poziv za odlazak šalje se samo na ovaj podešeni uređaj za obavijesti.",
          "quickArmAuthentication": "Autentifikacija Brzog naoružavanja",
          "assignedUser": "Dodijeljeni RUBISE korisnik",
          "chooseUser": "Odaberi korisnika",
          "assignedUserHelp": "Potrebno za Brže naoružavanje bez PIN-a kako bi se dozvole mogle provjeriti bez nagađanja.",
          "blockedResultRoute": "Obavijesti kada je zahtjev za naoružavanje blokiran",
          "primaryNotificationTarget": "Primarni cilj obavijesti",
          "notificationGroups": "Skupine obavijesti"
        },
        "policies": {
          "specificPerson": "Određena osoba odlazi",
          "anySelected": "Bilo koja odabrana osoba odlazi",
          "everyoneSelected": "Svi odabrani su odsutni"
        },
        "conditions": {
          "help": "Ove neobavezne zaštite odvojene su od okidača odlaska. Ako se uvjet ne može procijeniti, profil ne naoružava alarm.",
          "add": "Dodaj uvjet",
          "entity": "ID entiteta",
          "operator": "Operator",
          "value": "Vrijednost",
          "operators": {
            "stateEquals": "Stanje je jednako",
            "stateNotEquals": "Stanje nije jednako",
            "stateIn": "Stanje je jedno od",
            "numericAbove": "Numeričko stanje iznad",
            "numericBelow": "Numeričko stanje ispod",
            "isUnknown": "Je nepoznato",
            "isUnavailable": "Je nedostupno"
          }
        },
        "validation": {
          "entityRequired": "Odaberite barem jednu osobu ili uređaj za praćenje.",
          "primaryRequired": "Odaberite određenu osobu za praćenje.",
          "safetyAckRequired": "Potvrdite sigurnosnu napomenu prije omogućavanja ovog profila.",
          "quickArmDeviceRequired": "Odaberite uređaj za obavijesti koji treba primiti poziv Brzog naoružavanja.",
          "quickArmUserRequired": "Odaberite RUBISE korisnika za Brzo naoružavanje bez PIN-a.",
          "quickArmNoPinAckRequired": "Potvrdite upozorenje Brzog naoružavanja bez PIN-a prije spremanja.",
          "notificationTargetRequired": "Odaberite barem jedan uređaj ili skupinu za obavijesti za ovaj profil odlaska."
        },
        "setupAndTest": "Postavi i testiraj",
        "setupPrimary": "Postavi naoružavanje pri odlasku telefona",
        "onboardingAction": "Dodaj profil",
        "viewSetupSteps": "Prikaži korake postavljanja",
        "status": {
          "noProfiles": "Isključeno – nema profila",
          "paused": "Pauzirano",
          "monitoring": "Nadzor profila: {count}"
        },
        "master": {
          "title": "Automatizacija odlaska telefona",
          "description": "Kada je isključeno, svi profili odlaska telefona su pauzirani. Ručne kontrole alarma i spremljene postavke profila ostaju nepromijenjene."
        },
        "readiness": {
          "ready": "Spremno",
          "paused": "Pauzirano",
          "needs_home_zone": "Treba pažnju",
          "needs_presence_entity": "Treba pažnju",
          "entity_unavailable": "Treba pažnju",
          "presence_stale": "Treba pažnju",
          "coordinates_unavailable": "Oznaka na karti nedostupna",
          "invalid_profile": "Treba pažnju",
          "condition_error": "Blokirano",
          "blocked": "Blokirano",
          "waiting_for_departure": "Čeka se odlazak",
          "grace_active": "Odgodno vrijeme",
          "already_armed": "Preskočeno",
          "suppressed": "Potisnuto",
          "needs_notification_target": "Treba cilj obavijesti"
        },
        "readinessDescriptions": {
          "ready": "Profil ima podatke potrebne za siguran događaj odlaska.",
          "feature_disabled": "Automatizacija odlaska telefona ili pametno naoružavanje je pauzirano.",
          "location_profile_disabled": "Ovaj profil je spremljen, ali onemogućen.",
          "needs_home_zone": "Lokacija ili polumjer kućne zone Home Assistanta nije dostupan.",
          "needs_presence_entity": "Odaberite valjan entitet person ili device_tracker.",
          "entity_unavailable": "Odabrani entitet prisutnosti je nepoznat ili nedostupan.",
          "presence_stale": "Odabrani telefon ili osoba nije pružila nedavno ažuriranje.",
          "coordinates_unavailable": "Ovaj tracker dijeli samo stanje zone. Naoružavanje pri odlasku možda će i dalje raditi, ali se oznaka ne može prikazati.",
          "invalid_profile": "Profil ima nedostajuće ili nevaljane postavke.",
          "condition_error": "Uvjet Ne naoružavaj nije se mogao procijeniti.",
          "location_condition_failed": "Uvjet Ne naoružavaj je aktivan.",
          "already_armed": "Alarm nije razoružan, pa neće biti automatskog zahtjeva za naoružavanje.",
          "waiting_for_departure": "Profil čeka pravi prijelaz iz Kod kuće u Izvan kuće.",
          "already_away_no_episode": "Odabrani entitet je već izvan kuće. Vratite se kući, zatim ponovno odite kako biste započeli novu epizodu odlaska.",
          "grace_active": "Odlazak je otkriven i odgodno vrijeme teče.",
          "suppressed": "Zaštita ručnog razoružavanja potiskuje još jedan automatski zahtjev za naoružavanje za ovaj odlazak.",
          "allowed": "Trenutne provjere su prošle.",
          "location_not_away": "Odabrani entitet nije izvan kuće.",
          "location_not_everyone_away": "Još nisu svi odabrani izvan kuće.",
          "location_stale": "Podaci o prisutnosti su prestari.",
          "location_alarm_not_disarmed": "Alarm nije razoružan.",
          "paused_alarm_not_disarmed": "Osvježavanje lokacije je pauzirano jer alarm nije razoružan. Provjere se nastavljaju kada se alarm razoružava.",
          "location_grace_radius_unavailable": "Pretpregled margine karte treba koordinate uživo za odabrani tracker.",
          "location_within_grace_radius": "Odabrani tracker vizualno je unutar kućne zone uz dijagnostičku marginu karte.",
          "quick_arm_device_required": "Odaberite uređaj za obavijesti koji treba primiti poziv Brzog naoružavanja.",
          "quick_arm_user_required": "Odaberite RUBISE korisnika kojeg ovlašćuje ovaj profil Brzog naoružavanja bez PIN-a.",
          "quick_arm_no_pin_ack_required": "Potvrdite upozorenje Brzog naoružavanja bez PIN-a prije omogućavanja ovog profila.",
          "quick_arm_prompt_failed": "RUBISE nije mogao poslati poziv Brzog naoružavanja.",
          "monitor_only": "Ovaj profil bilježi rezultat odlaska, ali ne naoružava alarm niti šalje poziv na radnju.",
          "stale_departure_episode": "Ova radnja Brzog naoružavanja više se ne podudara s trenutnom epizodom odlaska.",
          "notification_target_required": "Odaberite barem jedan uređaj ili skupinu za obavijesti prije omogućavanja ovog profila.",
          "notification_target_unavailable": "Podešeni cilj obavijesti o odlasku nema omogućenih uređaja.",
          "diagnostic_map_margin_only": "Margina prikaza je samo vizualna. Stanje Kod kuće/Izvan kuće u Home Assistantu ostaje mjerodavno.",
          "stale_home_verification_disabled": "Provjera zastarjelog stanja Kod kuće onemogućena je za ovaj profil.",
          "fresh_home": "Odabrani telefon ili osoba je kod kuće i njegovo ažuriranje je još svježe.",
          "stale_home": "Odabrani telefon ili osoba je još kod kuće, ali se nedavno nije ažurirala.",
          "no_companion_refresh_target": "Za ovaj profil nije podešen kompatibilan uređaj za obavijesti aplikacije Companion.",
          "multiple_companion_refresh_targets": "Pronađeno je više od jednog kompatibilnog cilja aplikacije Companion. Odaberite jedan cilj obavijesti.",
          "stale_home_no_refresh_target": "Ažuriranje stanja Kod kuće je zastarjelo, ali RUBISE nema kompatibilan uređaj aplikacije Companion od kojeg bi zatražio svježe ažuriranje.",
          "location_refresh_pending": "Zahtjev za osvježavanje lokacije već čeka odgovor.",
          "location_refresh_cooldown": "Nedavno je već zatražen zahtjev za osvježavanje lokacije. RUBISE čeka prije ponovnog traženja.",
          "location_refresh_no_timely_response": "Home Assistant je prihvatio naredbu za osvježavanje, ali tijekom pravovremenog prozora odgovora nije uočeno nikakvo ažuriranje trackera.",
          "location_refresh_command_received_no_tracker_yet": "Čini se da je telefon primio naredbu za osvježavanje, ali Home Assistant još nije primio svježe ažuriranje trackera.",
          "location_refresh_phone_ack_no_tracker_update": "Čini se da je telefon primio naredbu za osvježavanje, ali Home Assistant nije primio svježe ažuriranje trackera prije isteka kasnog prozora odgovora.",
          "location_refresh_no_phone_ack": "RUBISE nije mogao potvrditi da je telefon primio naredbu za osvježavanje lokacije i nije uočeno svježe ažuriranje trackera.",
          "location_refresh_no_response": "Prije isteka kasnog prozora odgovora nije uočeno svježe ažuriranje lokacije u Home Assistantu.",
          "location_refresh_no_response_final": "Prije isteka kasnog prozora odgovora nije uočeno ažuriranje trackera.",
          "location_refresh_request_failed": "Home Assistant je odbio zahtjev za osvježavanje lokacije aplikacije Companion.",
          "tracker_updated_after_refresh": "Home Assistant je ažurirao ovaj tracker nakon zahtjeva za osvježavanje.",
          "tracker_updated_still_home": "Tracker se ažurirao nakon zahtjeva za osvježavanje i još je kod kuće.",
          "tracker_updated_away": "Tracker se ažurirao nakon zahtjeva za osvježavanje i izvan je kuće. Za naoružavanje je i dalje potrebna uobičajena promjena stanja iz Kod kuće u Izvan kuće.",
          "tracker_updated_unavailable": "Tracker se ažurirao nakon zahtjeva za osvježavanje, ali je nepoznat ili nedostupan.",
          "home_update_not_stale": "Odabrano ažuriranje stanja Kod kuće nije dovoljno staro za traženje provjere zastarjelog stanja Kod kuće.",
          "not_home": "Odabrani telefon ili osoba trenutno nije kod kuće.",
          "companion_location_refresh_unavailable": "Adapter za osvježavanje lokacije aplikacije Companion nije dostupan.",
          "last_update_trigger_push_notification": "Aplikacija Companion prijavila je okidač ažuriranja lokacije push obavijesti.",
          "last_update_trigger_observed": "Senzor zadnjeg okidača ažuriranja aplikacije Companion promijenio se nakon zahtjeva za osvježavanje.",
          "user_absent": "Pauzirano dok je ova osoba označena kao Odsutna. Nastavlja se samo kada odsutnost završi."
        },
        "map": {
          "title": "Pretpregled kućne zone",
          "currentHomeZone": "Trenutna kućna zona",
          "radius": "Polumjer: {radius} m",
          "homeZoneNeedsAttention": "Kućna zona treba pažnju. RUBISE ne može sigurno koristiti naoružavanje pri odlasku telefona dok Home Assistant nema valjanu kućnu lokaciju i polumjer.",
          "liveLocationNote": "Lokacije uživo prikazuju se samo u ovom pretpregledu postavljanja i RUBISE ih ne sprema.",
          "coordinatesUnavailable": "Koordinate nedostupne. Ovaj tracker trenutno pruža samo stanje zone.",
          "coordinatesUnavailableShort": "Oznaka na karti nedostupna: ovaj tracker pruža samo stanje zone.",
          "lastUpdated": "Zadnje ažuriranje",
          "updatedSeconds": "Ažurirano prije {seconds} s",
          "accuracy": "Točnost +/- {meters} m",
          "diagnosticOnly": "Karta je samo dijagnostička; stanje entiteta Home Assistanta ostaje mjerodavno za automatizaciju.",
          "markerAvailable": "Pretpregled karte dostupan",
          "noSelectedTrackers": "Još nema odabranih trackera."
        },
        "test": {
          "safeReadiness": "Pokreni siguran test spremnosti",
          "simulateDeparture": "Simuliraj odlazak",
          "noAlarmActionPerformed": "Nikakva radnja alarma nije izvršena.",
          "wouldRequest": "Test bi zatražio naoružavanje",
          "wouldNotRequest": "Test ne bi naoružao",
          "simulationComplete": "Simulacija dovršena",
          "simulationWouldArm": "RUBISE bi zatražio: {action}"
        },
        "setup": {
          "title": "Postavi naoružavanje pri odlasku telefona",
          "subtitle": "RUBISE koristi kućnu zonu i entitete prisutnosti Home Assistanta. Ne koristi vanjskog pružatelja karata i nikad ne razoružava automatski.",
          "homeBoundary": "1. Vaša kućna granica",
          "homeBoundaryIntro": "RUBISE ne stvara vlastitu granicu na karti. Koristi središte i polumjer kućne zone Home Assistanta, zatim prati podešenu osobu ili telefon radi promjene iz Kod kuće u Izvan kuće.",
          "openZoneSettings": "Otvori postavke zona Home Assistanta",
          "zoneSteps": {
            "openSettings": "Otvorite Postavke Home Assistanta.",
            "openZones": "Otvorite Područja, oznake i zone.",
            "selectHome": "Odaberite kućnu zonu.",
            "adjust": "Po potrebi uredite položaj na karti, GPS koordinate ili polumjer.",
            "save": "Spremite, zatim se vratite u RUBISE i osvježite ovaj kontrolni popis."
          },
          "phoneTracking": "2. Postavite praćenje lokacije telefona",
          "phoneTrackingIntro": "Za pouzdano otkrivanje odlaska Home Assistant mora primati ažuriranja lokacije u pozadini s telefona.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Instalirajte aplikaciju Home Assistant Companion i prijavite se.",
          "iphoneAlways": "U iOS postavkama dopustite pristup lokaciji: Uvijek.",
          "iphonePrecise": "Neka Precizna lokacija ostane omogućena.",
          "androidTitle": "Android",
          "androidInstall": "Instalirajte aplikaciju Home Assistant Companion i prijavite se.",
          "androidAlways": "Dopustite lokaciju cijelo vrijeme i neka usluge lokacije ostanu omogućene.",
          "androidBackground": "U aplikaciji Companion omogućite Lokaciju u pozadini i Praćenje prema zonama.",
          "confirmTracker": "Potvrdite da se telefon pojavljuje u Home Assistantu.",
          "mapPrivacy": "Naoružavanje pri odlasku može koristiti stanje zone Kod kuće/Izvan kuće. Točne koordinate potrebne su samo za oznaku na karti postavljanja uživo.",
          "personSetup": "3. Stvorite ili provjerite osobu u Home Assistantu",
          "personIntro": "Osoba u Home Assistantu preporučuje se kada jedan član kućanstva ima više od jednog trackera. Za izravno ponašanje pri odlasku telefona možete odabrati i određeni device_tracker.",
          "openPeopleSettings": "Otvori postavke osoba Home Assistanta",
          "personCaution": "Napomena: ako osoba uključuje nepomični tracker poput Wi-Fi-ja ili prisutnosti usmjerivača, Home Assistant može tu osobu zadržati kod kuće dulje nego GPS tracker telefona.",
          "createProfile": "4. Odaberite kada RUBISE treba zatražiti naoružavanje",
          "createProfileIntro": "Odaberite stil okidača koji odgovara rutini vašeg kućanstva.",
          "specificExample": "Odabrana osoba napusti Kuću, odgodno vrijeme završi, zatim RUBISE traži Naoružaj – odsutan. Ostali članovi kućanstva ne blokiraju ovo osim ako su dodani kao uvjeti Ne naoružavaj.",
          "anyExample": "Prva odabrana osoba ili telefon koji napusti Kuću može pokrenuti profil.",
          "everyoneExample": "RUBISE čeka dok svi odabrani nisu odsutni prije početka odgodnog vremena.",
          "anyWarning": "Bilo koja odabrana osoba može naoružati alarm dok je netko drugi još kod kuće. Koristite pažljivo.",
          "safetyBehavior": "5. Što se događa nakon odlaska telefona",
          "lifecycle": "Telefon je kod kuće -> telefon napušta kućnu zonu Home Assistanta -> odgodno vrijeme počinje -> RUBISE provjerava sigurnosne uvjete -> RUBISE jednom traži uobičajeno naoružavanje.",
          "graceExplanation": "Odgodno vrijeme: čeka prije naoružavanja kako kratak izlazak iz zone ili brz povratak kući ne bi naoružao alarm. Neobavezna provjera zastarjelog stanja Kod kuće može zatražiti jedno svježe ažuriranje od kompatibilnog telefona s aplikacijom Companion, ali naoružavanje može pokrenuti samo prava promjena stanja iz Kod kuće u Izvan kuće.",
          "alreadyArmedProtection": "Zaštita od već naoružanog: RUBISE traži automatsko naoružavanje samo dok je alarm Razoružano.",
          "manualDisarmProtection": "Zaštita ručnog razoružavanja: nakon automatskog naoružavanja pri odlasku, ručno razoružavanje sprječava novi pokušaj dok se osoba ne vrati kući i ponovno ne ode.",
          "safeTest": "6. Testirajte prije omogućavanja stvarnog naoružavanja",
          "realWorldTest": "Kontrolirani test u stvarnom svijetu",
          "realSteps": {
            "enableAfterSafe": "Omogućite značajku tek nakon što prođu sigurni testovi.",
            "shortGrace": "Postavite kratko privremeno odgodno vrijeme, na primjer 1 minutu.",
            "disarmed": "Pobrinite se da je alarm razoružan i da ga možete uobičajeno razoružati.",
            "leave": "Napustite kućnu zonu s odabranim telefonom.",
            "confirm": "Pričekajte izvan kućne zone dok odgodno vrijeme ne završi i potvrdite da RUBISE traži odabrani način naoružavanja.",
            "disarm": "Vratite se ili upotrijebite ovlaštenu ručnu vjerodajnicu za razoružavanje.",
            "noSecondArm": "Potvrdite da se ne dogodi drugi automatski zahtjev za naoružavanje dok telefon ostaje odsutan."
          },
          "realCaution": "Ne provodite stvarni test odlaska ako bi nekoga moglo iznenaditi naoružavanje alarma.",
          "troubleshooting": "7. Česti problemi",
          "reliabilityRefresh": "Neobavezna provjera zastarjelog stanja Kod kuće može zatražiti jedno svježe ažuriranje od kompatibilnog telefona s aplikacijom Companion kada se čini da je zapeo na Kod kuće. Odgovor na osvježavanje nikad sam ne naoružava alarm.",
          "androidPrecise": "Neka precizna lokacija ostane omogućena.",
          "androidSingleAccurate": "Omogućite senzor Single Accurate Location i izbjegavajte previše strog zahtjev za točnost.",
          "androidNotifications": "Dopustite obavijesti kako bi tiha naredba za osvježavanje lokacije mogla doći do aplikacije.",
          "androidBattery": "Onemogućite optimizaciju baterije za aplikaciju Home Assistant ili je postavite na neograničeno.",
          "androidBackgroundData": "Dopustite mobilne podatke u pozadini za aplikaciju Home Assistant.",
          "androidChecklist": "Kontrolni popis za Android",
          "iosChecklist": "Kontrolni popis za iPhone / iPad",
          "iosBackgroundRefresh": "Neka Osvježavanje aplikacija u pozadini ostane omogućeno gdje je dostupno.",
          "iosNotifications": "Dopustite obavijesti iz aplikacije Home Assistant.",
          "remoteAccess": "Potvrdite da udaljeni pristup Home Assistantu radi izvan Wi-Fi-ja.",
          "remoteAccessWarning": "Ako ažuriranja rade na Wi-Fi-ju, ali ne i izvan njega, provjerite vanjski URL aplikacije Companion, Home Assistant Cloud ili udaljeni pristup, dozvolu mobilnih podataka i TLS/SSL povezivost.",
          "refreshTroubleshooting": "Zašto osvježavanje možda ne radi",
          "refreshTroubleshootingIntro": "RUBISE može zatražiti od aplikacije Companion ažuriranje lokacije. Telefon, operacijski sustav, mreža i dozvole aplikacije ipak ga mogu odbiti, odgoditi ili preskočiti. RUBISE djeluje tek nakon što Home Assistant primi svježe stanje trackera.",
          "refreshTarget": "Cilj naredbe za osvježavanje",
          "refreshTargetUnavailable": "Za ovaj profil trenutno nije određen kompatibilan cilj obavijesti aplikacije Companion.",
          "refreshWatchedEntities": "Praćeni odgovor trackera",
          "refreshWatchedUnavailable": "Još nije određen tracker koji podržava osvježavanje.",
          "directServiceIntro": "Da biste provjerili odgovara li sam Home Assistant Companion, pokrenite ovo iz Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "Nakon pokretanja provjerite ažurira li se uređaj za praćenje, mijenja li se okidač zadnjeg ažuriranja aplikacije Companion u Push Notification i može li telefon doći do Home Assistanta izvan Wi-Fi-ja.",
          "directServiceNeedsProfile": "Stvorite ili odaberite profil kako biste generirali točan poziv usluge Home Assistanta za njegov mobilni cilj."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon nikad ne napušta Kuću",
            "body": "Provjerite dozvolu lokacije u pozadini, praćenje lokacije aplikacije Companion, Android Praćenje prema zonama, iPhone Uvijek i Preciznu lokaciju, odabrani entitet i prima li Home Assistant ažuriranja dok je telefon odsutan."
          },
          "markerMissing": {
            "title": "Oznaka telefona ne pojavljuje se na karti",
            "body": "Tracker možda šalje samo nazive zona umjesto točnih koordinata. Naoružavanje pri odlasku i dalje može koristiti stanje Kod kuće/Izvan kuće."
          },
          "personStaysHome": {
            "title": "Osoba ostaje kod kuće nakon odlaska telefona",
            "body": "Osoba možda koristi nepomični tracker poput Wi-Fi-ja, Bluetootha ili prisutnosti usmjerivača. Odaberite device_tracker telefona izravno za ponašanje pri odlasku specifično za telefon."
          },
          "needsAttention": {
            "title": "Profil prikazuje Treba pažnju",
            "body": "Otvorite pojedinosti stanja profila. RUBISE bi trebao prikazati točan problem, poput nedostajućeg entiteta, nedostupnog entiteta, zastarjelog ažuriranja, nedostajuće kućne zone, nevaljanog uvjeta ili stanja alarma koje nije prihvatljivo."
          },
          "didNotArm": {
            "title": "Nije naoružano",
            "body": "Provjerite je li se nakon pokretanja RUBISE-a dogodio pravi prijelaz iz Kod kuće u Izvan kuće, je li odgodno vrijeme završilo, je li alarm bio Razoružano, nije li se podudarao nijedan uvjet Ne naoružavaj, jesu li podaci o lokaciji bili svježi i je li odabrani način prošao uobičajene provjere naoružavanja."
          }
        },
        "liveMap": {
          "action": "Test lokacije uživo",
          "actionShort": "Test uživo",
          "openForProfile": "Otvori test lokacije uživo za ovaj profil",
          "title": "Test kućne zone uživo",
          "description": "Provjerite kućnu zonu Home Assistanta i lokacije uređaja uživo koje koristi Naoružavanje pri odlasku telefona.",
          "safetyNote": "Ovo je samo dijagnostički prikaz uživo. Nikad ne mijenja stanje alarma, a RUBISE ne sprema povijest lokacija.",
          "trackedOnly": "Samo praćeni uređaji",
          "allLocationDevices": "Svi HA uređaji s mogućnošću lokacije",
          "deviceScope": "Opseg uređaja s lokacijom",
          "homeZone": "Kućna zona",
          "devices": "Uređaji i stanje praćenja",
          "available": "Dostupno",
          "unavailable": "Nedostupno",
          "needsAttention": "Treba pažnju",
          "radius": "Polumjer",
          "sourceHomeAssistant": "Izvor: Home Assistant",
          "centerConfigured": "Središte podešeno",
          "coordinatesHidden": "Koordinate su skrivene u RUBISE dijagnostici.",
          "homeZoneNeedsAttention": "Home Assistant nije pružio upotrebljivu lokaciju i polumjer kućne zone.",
          "liveDiagnosticOnly": "Samo dijagnostika uživo",
          "diagnosticOnly": "Samo vizualna dijagnostika. Stanje entiteta Home Assistanta ostaje mjerodavno za naoružavanje pri odlasku.",
          "coordinatesAvailable": "Koordinate dostupne",
          "coordinatesUnavailable": "Koordinate nedostupne",
          "mapPreviewLimited": "Pretpregled karte ograničen",
          "nativeRendererUnavailable": "Izvorni prikazivač karte nedostupan",
          "fallbackDiagram": "Dijagram lokacije kućne zone",
          "retryRenderer": "Ponovno pokušaj prikazivač karte",
          "copySafeDiagnostics": "Kopiraj sigurnu dijagnostiku",
          "copied": "Kopirano",
          "refreshState": "Osvježi stanje uživo",
          "profileSelector": "Profil za testiranje",
          "allProfiles": "Svi profili",
          "trackedByRubise": "Prati RUBISE",
          "trackedByProfile": "Prati {profile}",
          "diagnosticsOnly": "Samo dijagnostika",
          "lastUpdated": "Zadnje ažuriranje",
          "updatedSeconds": "Ažurirano prije {seconds} s",
          "updatedMinutes": "Ažurirano prije {minutes} min",
          "updatedHours": "Ažurirano prije {hours} h",
          "updatedDays": "Ažurirano prije {days} dana",
          "unknownAge": "Zadnje ažuriranje nepoznato",
          "accuracy": "Točnost +/- {meters} m",
          "notStored": "Lokacije uživo prikazuju se samo u ovom pretpregledu postavljanja i RUBISE ih ne sprema.",
          "noProfiles": "Još nisu podešeni omogućeni profili odlaska telefona.",
          "noEntities": "Za ovaj odabir nisu vidljivi entiteti s mogućnošću lokacije.",
          "noMarkerExplanation": "Naoružavanje pri odlasku i dalje može koristiti stanje Kod kuće/Izvan kuće, ali oznaka uživo nije dostupna.",
          "visualOnly": "Dijagnostički dijagram",
          "insideVisual": "Vizualno unutar kućne zone",
          "outsideVisual": "Vizualno izvan kućne zone",
          "mapUnavailable": "Pretpregled karte nedostupan. Naoružavanje pri odlasku telefona nije pogođena.",
          "diagnosticListAvailable": "Dijagnostički popis uživo i dalje je dostupan i nikakva radnja alarma neće biti izvršena.",
          "readinessResult": "Rezultat spremnosti",
          "simulationResult": "Simulacija odlaska",
          "unnamedProfile": "Profil bez naziva",
          "stale": "Zastarjelo",
          "states": {
            "home": "Kod kuće",
            "not_home": "Izvan kuće",
            "away": "Izvan kuće",
            "unknown": "Nepoznato",
            "unavailable": "Nedostupno",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Povijesna snimka",
          "historicalDiagnosticSnapshot": "Povijesna dijagnostička snimka. Stanje uživo u Home Assistantu ostaje mjerodavno.",
          "takeoverPending": "Ponovno povezivanje s drugim korisnikom Home Assistanta provjerio je ovaj uređaj {{time}}. Nikakva ovlast nije prenesena. Pregledajte račun i opozovite ovu registraciju ako promjena nije očekivana.",
          "orphanedTransport": "Zamijenjeni prijenos mobilne aplikacije Home Assistanta nije se mogao automatski izbrisati. Nema RUBISE ovlast; uklonite stari unos uređaja Home Assistanta tijekom održavanja.",
          "denyRoleRequest": "Odbij zahtjev za ulogu",
          "roleRequestPending": "Zatražena uloga: {{role}}. Kontrole alarma su pauzirane dok se ovaj zahtjev ne riješi u postavljanju uređaja.",
          "denyRoleConfirm": "Odbiti zahtjev za ulogu {{role}}? Trenutna odobrena uloga i registracija uređaja bit će sačuvani."
        },
        "graceRadiusSummary": "+ {distance} {unit} margine karte",
        "units": {
          "meters": "Metri",
          "feet": "Stope",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Naoružaj automatski",
          "quickArmPrompt": "Pošalji obavijest brzog naoružavanja",
          "monitorOnly": "Samo nadzor",
          "help": "Odaberite što se događa nakon što završi odgodno vrijeme odlaska i prođu sve sigurnosne provjere."
        },
        "noNotificationDestination": "Još nisu podešeni uređaji za obavijesti.",
        "quickArm": {
          "title": "Obavijest Brzog naoružavanja",
          "description": "Pošaljite osobi koja odlazi gumb u obavijesti umjesto automatskog naoružavanja.",
          "requirePin": "Zahtijevaj PIN",
          "noPin": "Ne zahtijevaj PIN",
          "noPinWarning": "Brzo naoružavanje bez PIN-a omogućuje ovom uređaju da zatraži odabrani način naoružavanja bez unosa PIN-a. Koristite samo na pouzdanom osobnom uređaju.",
          "noPinAck": "Razumijem da ovaj pouzdani uređaj može zatražiti ovaj način naoružavanja bez PIN-a tijekom trenutne epizode odlaska."
        },
        "confirmation": {
          "title": "Potvrda naoružavanja",
          "description": "Odaberite tko prima rezultat nakon što zahtjev za naoružavanje pri odlasku uspije ili bude blokiran.",
          "phoneArmingDevices": "Svi telefoni s naoružavanjem telefonom",
          "initiatorOnly": "Samo uređaj odlaska ili pokretanja",
          "initiatorPlusSelected": "Uređaj odlaska ili pokretanja plus odabrani primatelji",
          "selectedRecipients": "Samo odabrani primatelji",
          "allEnabledDevices": "Svi omogućeni uređaji za obavijesti"
        },
        "blockedRoute": {
          "off": "Isključeno",
          "initiatorOnly": "Samo uređaj odlaska ili pokretanja",
          "fallback": "Odabrani rezervni primatelji"
        },
        "notificationRouting": {
          "title": "Usmjeravanje obavijesti",
          "description": "Odaberite kamo RUBISE šalje pozive Brzog naoružavanja i ishode naoružavanja pri odlasku za ovaj profil.",
          "required": "Ovaj profil treba cilj obavijesti prije nego se može omogućiti.",
          "help": "Profili Automatskog naoružavanja i Brzog naoružavanja uvijek obavještavaju zahvaćeni uređaj odlaska ili odabranu rutu. Profili samo za nadzor mogu ostati tihi.",
          "enabledDevices": "omogućenih uređaja"
        },
        "reliability": {
          "title": "Pouzdanost lokacije",
          "description": "Neobavezne provjere za telefone koji se čine zapelima kod kuće jer Home Assistant nije primio nedavno ažuriranje. Ove provjere nikad same ne naoružavaju alarm.",
          "summary": "provjera zastarjelosti {minutes} min",
          "staleHomeVerification": "Provjeri zastarjela ažuriranja stanja Kod kuće",
          "staleHomeHelp": "Kada je odabrani telefon još kod kuće, ali se nedavno nije ažurirao, RUBISE može zatražiti jedno svježe ažuriranje lokacije od jednog kompatibilnog uređaja s aplikacijom Companion.",
          "maxHomeAgeMinutes": "Najveća starost ažuriranja stanja Kod kuće (minute)",
          "minRefreshIntervalMinutes": "Najmanji interval osvježavanja (minute)",
          "responseWindowSeconds": "Prozor odgovora (sekunde)",
          "lateWindowMinutes": "Kasni prozor odgovora (minute)",
          "wifiHint": "Koristi prekid Wi-Fi veze kao naznaku za osvježavanje",
          "wifiHintHelp": "Samo neobavezna naznaka. Promjena stanja Wi-Fi-ja može zatražiti svježe ažuriranje telefona, ali se nikad ne računa kao odlazak.",
          "wifiStatusEntity": "Entitet stanja Wi-Fi-ja",
          "wifiHintNotice": "Koristite binarni senzor ili pomoćnik koji predstavlja stanje Wi-Fi veze. Ovo nikad nije okidač naoružavanja.",
          "notifyOnStale": "Obavijesti kada ažuriranje stanja Kod kuće postane zastarjelo",
          "notifyOnRefreshFailure": "Obavijesti kada zahtjev za osvježavanje ne uspije",
          "notifyOnRecovery": "Obavijesti kada se zastarjeli tracker oporavi",
          "requestLocationUpdate": "Zatraži ažuriranje lokacije telefona",
          "testAction": "Testiraj pouzdanost",
          "testResult": "Test pouzdanosti",
          "refreshResult": "Zahtjev za osvježavanje lokacije",
          "refreshRequested": "Zatraženo ažuriranje lokacije aplikacije Companion. Čeka se do {seconds} s na pravovremeno ažuriranje trackera; kasni odgovori se i poslije povezuju.",
          "diagnosticOnly": "Rezultat osvježavanja samo je dijagnostički. Naoružavanje i dalje zahtijeva uobičajenu promjenu stanja iz Kod kuće u Izvan kuće.",
          "fullTestAction": "Pokreni potpuni test osvježavanja lokacije aplikacije Companion",
          "fullTestRunning": "Pokreće se potpuni test osvježavanja. Može čekati do {seconds} s na pravovremeni odgovor trackera.",
          "target": "Cilj: {target}",
          "commandLabel": "Naredba: {command}",
          "stagePreflight": "Predprovjera",
          "stageNotify": "Poziv usluge obavijesti",
          "stageReceipt": "Potvrda aplikacije Companion",
          "stageUpdateTrigger": "Zadnji okidač ažuriranja",
          "stageTracker": "Ažuriranje trackera",
          "stageResult": "Rezultat",
          "stagePassed": "Prošlo",
          "notifyAccepted": "Home Assistant prihvatio putem {service}.",
          "receiptRequested": "Zatražena potvrda primitka. Povijest obavijesti pokazat će je li događaj potvrde aplikacije Companion odgovarao ovoj naredbi.",
          "receiptNotRequested": "Potvrda primitka nije zatražena za ovaj cilj.",
          "triggerEntitiesWatched": "Praćenih mogućih senzora zadnjeg okidača ažuriranja: {count}.",
          "triggerUnavailable": "Nijedan senzor zadnjeg okidača ažuriranja aplikacije Companion nije sigurno povezan s ovim profilom.",
          "trackerTimely": "Tracker se ažurirao unutar pravovremenog prozora nakon {seconds} s.",
          "trackerLate": "Tracker se ažurirao kasno, nakon {seconds} s.",
          "noTimelyResponse": "Ažuriranje trackera nije uočeno unutar {seconds} s. Kasni odgovori i dalje se prate.",
          "noResponse": "Ažuriranje trackera nije uočeno prije isteka kasnog prozora odgovora od {minutes} min.",
          "waitingForTracker": "Čeka se do {seconds} s na pravovremeno ažuriranje trackera.",
          "watchedTrackers": "Praćeni entiteti odgovora trackera: {entities}"
        },
        "history": {
          "title": "Povijest aktivnosti odlaska telefona",
          "description": "Nedavne odluke Naoružavanja pri odlasku telefona, ažuriranja trackera, zahtjevi za osvježavanje, odgodna vremena i ishodi naoružavanja. Ovaj dnevnik je samo dijagnostički i nikad ne upravlja naoružavanjem.",
          "unavailable": "Povijest aktivnosti odlaska telefona privremeno je nedostupna.",
          "capacityWarning": "Stariji zapisi aktivnosti odlaska telefona očišćeni su jer je dosegnuto sigurnosno ograničenje.",
          "retention": "Zadržavanje",
          "retentionHelp": "Zapisi se automatski čiste nakon odabranog razdoblja zadržavanja.",
          "days": "Dana: {count}",
          "coordinatePolicy": "Snimke koordinata",
          "coordinatePolicyHelp": "Zadano je nijedna. Približne i točne snimke su neobavezni podaci za rješavanje problema i nikad se ne prikazuju u skupnoj povijesti, obavijestima ili zapisnicima.",
          "detailedUpdates": "Bilježi detaljna ažuriranja trackera",
          "detailedUpdatesHelp": "Kada je omogućeno, značajna opažanja ažuriranja trackera čuvaju se uz sažetu aktivnost.",
          "coordinateScope": "Opseg snimanja koordinata",
          "profileSection": "Povijest aktivnosti",
          "profileSectionHelp": "Odaberite bilježi li ovaj profil dodatna ažuriranja trackera ili nadjačava globalno pravilo snimki koordinata.",
          "profileDetailedUpdates": "Bilježi detaljna ažuriranja za ovaj profil",
          "profileDetailedUpdatesHelp": "Koristite ovo pri dijagnosticiranju jednog telefona ili osobe bez omogućavanja detaljnog snimanja za svaki profil.",
          "profileCoordinatePolicy": "Pravilo snimki koordinata profila",
          "profileCoordinatePolicyHelp": "Globalno koristi sustavnu postavku Povijesti aktivnosti odlaska telefona.",
          "clearConfirm": "Očistiti povijest aktivnosti odlaska telefona? Povijest alarma, povijest obavijesti i postavke profila nisu pogođeni.",
          "retry": "Ponovi",
          "downloadSnapshot": "Preuzmi snimku povijesti",
          "downloadSnapshotFailed": "Snimka povijesti aktivnosti odlaska telefona nije se mogla preuzeti.",
          "downloadSnapshotPrivacy": "Ova dijagnostička snimka sadrži samo siguran skupni prikaz povijesti. Točne koordinate, PIN-ovi, oznake, vjerodajnice, tokeni obavijesti i sirovi podaci trackera nisu uključeni.",
          "clear": "Očisti povijest aktivnosti",
          "loadMore": "Učitaj još",
          "noRecords": "Nijedan zapis aktivnosti odlaska telefona ne odgovara ovom prikazu.",
          "unknownProfile": "Nepoznat profil",
          "noReason": "Nije zabilježen dodatni razlog.",
          "coordinatesStored": "Snimka koordinata pohranjena",
          "coordinatesHidden": "Nema snimke koordinata",
          "coordinatesHiddenHelp": "Koordinate su onemogućene za ovaj zapis, nedostupne iz Home Assistanta ili skrivene pravilom.",
          "coordinateSnapshotVisible": "Snimka koordinata vidljiva je samo u ovom prikazu pojedinosti jer je izričito omogućena.",
          "ranges": {
            "1": "Zadnja 24 sata",
            "7": "Zadnjih 7 dana",
            "30": "Zadnjih 30 dana",
            "90": "Zadnjih 90 dana"
          },
          "filters": {
            "timeRange": "Vremenski raspon",
            "profile": "Profil",
            "entity": "Osoba ili tracker",
            "category": "Kategorija",
            "outcome": "Ishod",
            "detailLevel": "Detalj",
            "coordinates": "Koordinate",
            "allProfiles": "Svi profili",
            "allEntities": "Sve osobe i trackeri",
            "allCategories": "Sve kategorije",
            "allOutcomes": "Svi ishodi",
            "allDetails": "Sažeto i detaljno",
            "allCoordinates": "Sva stanja koordinata",
            "withCoordinates": "sa snimkom koordinata",
            "withoutCoordinates": "bez snimke koordinata",
            "clear": "Očisti filtre"
          },
          "summary": {
            "total": "Ukupno {count}",
            "success": "Uspješno: {count}",
            "failure": "Neuspjelo: {count}",
            "blocked": "Blokirano: {count}",
            "cancelled": "Otkazano: {count}",
            "with_coordinates": "S koordinatama: {count}"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Osvježavanje lokacije",
            "episode": "Epizoda odlaska",
            "grace": "Odgodno vrijeme",
            "arm": "Zahtjev za naoružavanje",
            "quick_arm": "Brzo naoružavanje",
            "profile": "Profil",
            "system": "Sustav"
          },
          "outcomes": {
            "success": "Uspjeh",
            "failure": "Neuspjeh",
            "blocked": "Blokirano",
            "skipped": "Preskočeno",
            "cancelled": "Otkazano",
            "info": "Informacija",
            "pending": "Na čekanju",
            "no_timely_response": "Nema pravovremenog odgovora",
            "no_response": "Nema odgovora"
          },
          "detailLevels": {
            "summary": "Sažetak",
            "detailed": "Detaljno"
          },
          "coordinatePolicies": {
            "global": "Koristi globalnu postavku",
            "none": "Ne pohranjuj koordinate",
            "approximate": "Pohrani približne snimke",
            "exact": "Pohrani točne snimke"
          },
          "coordinateScopes": {
            "significant": "Samo značajni događaji",
            "detailed": "Sažeta i detaljna ažuriranja"
          },
          "events": {
            "tracker_state_changed": "Stanje trackera promijenjeno",
            "tracker_update_observed": "Ažuriranje trackera uočeno",
            "tracker_stale_detected": "Tracker je postao zastario",
            "tracker_recovered": "Tracker oporavljen",
            "wifi_hint_detected": "Otkrivena naznaka odlaska s Wi-Fi-ja",
            "wifi_hint_ignored": "Naznaka odlaska s Wi-Fi-ja zanemarena",
            "location_refresh_planned": "Osvježavanje lokacije planirano",
            "location_refresh_preflight_blocked": "Predprovjera osvježavanja lokacije blokirana",
            "location_refresh_requested": "Osvježavanje lokacije zatraženo",
            "location_refresh_accepted": "Osvježavanje lokacije prihvaćeno",
            "location_refresh_failed": "Osvježavanje lokacije nije uspjelo",
            "location_refresh_receipt_confirmed": "Potvrda primitka osvježavanja lokacije primljena",
            "location_refresh_command_accepted": "Naredba osvježavanja lokacije prihvaćena",
            "location_refresh_command_failed": "Naredba osvježavanja lokacije nije uspjela",
            "location_refresh_update_trigger_observed": "Okidač ažuriranja lokacije uočen",
            "location_refresh_tracker_response_timely": "Pravovremeni odgovor trackera uočen",
            "location_refresh_tracker_response_late": "Kasni odgovor trackera uočen",
            "location_refresh_no_timely_response": "Nema pravovremenog odgovora",
            "location_refresh_command_received_no_tracker_yet": "Naredba primljena, čeka se tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefon je potvrdio, ali se tracker nije ažurirao",
            "location_refresh_no_phone_ack": "Nema potvrde telefona",
            "location_refresh_no_response_final": "Nema odgovora prije isteka kasnog prozora",
            "location_refresh_paused_alarm_not_disarmed": "Osvježavanje lokacije pauzirano jer alarm nije razoružan",
            "location_refresh_response_fresh": "Svježe ažuriranje lokacije uočeno",
            "location_refresh_response_late": "Kasno ažuriranje lokacije uočeno",
            "location_refresh_no_response": "Nema odgovora na osvježavanje lokacije",
            "departure_episode_started": "Epizoda odlaska započela",
            "departure_grace_started": "Odgodno vrijeme odlaska započelo",
            "departure_grace_cancelled": "Odgodno vrijeme odlaska otkazano",
            "departure_grace_completed": "Odgodno vrijeme odlaska završilo",
            "quick_arm_prompt_sent": "Poziv Brzog naoružavanja poslan",
            "quick_arm_action_used": "Radnja Brzog naoružavanja iskorištena",
            "auto_arm_requested": "Automatsko naoružavanje zatraženo",
            "arm_request_accepted": "Zahtjev za naoružavanje prihvaćen",
            "arm_request_blocked": "Zahtjev za naoružavanje blokiran",
            "arm_request_failed": "Zahtjev za naoružavanje nije uspio",
            "arm_request_skipped_already_armed": "Zahtjev za naoružavanje preskočen jer je alarm već bio naoružan",
            "profile_paused": "Profil pauziran",
            "profile_resumed": "Profil nastavljen",
            "profile_needs_attention": "Profil treba pažnju",
            "history_capacity_cleanup": "Čišćenje kapaciteta povijesti"
          },
          "detailTitle": "Pojedinosti aktivnosti odlaska telefona",
          "detail": {
            "event": "Događaj",
            "time": "Vrijeme",
            "outcome": "Ishod",
            "profile": "Profil",
            "entity": "Osoba ili tracker",
            "state": "Promjena stanja",
            "category": "Kategorija",
            "detailLevel": "Razina detalja",
            "reason": "Razlog",
            "coordinates": "Snimka koordinata",
            "safeSummaryParams": "Sigurni sažeti podaci",
            "safeDiagnostics": "Sigurna dijagnostika",
            "privacyNote": "Ovaj prikaz pojedinosti nikad ne sprema PIN-ove, oznake, vjerodajnice, tokene obavijesti niti sirove podatke trackera. Snimke koordinata pojavljuju se samo kada su izričito omogućene."
          },
          "disabledNotice": "Povijest aktivnosti odlaska telefona je pauzirana. Naoružavanje pri odlasku telefona i dalje radi normalno, ali se nova dijagnostička aktivnost ne bilježi.",
          "enabled": "Bilježi povijest aktivnosti odlaska telefona",
          "enabledHelp": "Čuva kratku dijagnostičku povijest promjena prisutnosti, zahtjeva za osvježavanje, odgodnih vremena i ishoda naoružavanja pri odlasku.",
          "longRetentionConfirm": "Dugo zadržavanje može otkriti rutine kućanstva i brzo povećati pohranu. Nastaviti s ovim razdobljem zadržavanja?",
          "exactCoordinatesConfirm": "Točne snimke lokacije mogu otkriti obrasce putovanja kućanstva i pohranjuju se lokalno do čišćenja. Omogućiti pohranu točnih koordinata?",
          "viewOnMap": "Prikaži na karti testa kućne zone",
          "open": "Otvori povijest aktivnosti",
          "modalTitle": "Povijest aktivnosti odlaska telefona",
          "modalDescription": "Pregledajte nedavna ažuriranja trackera, zahtjeve za osvježavanje, odgodna vremena i ishode naoružavanja pri odlasku bez učitavanja cijelog dnevnika na glavnoj stranici.",
          "settings": "Postavke povijesti",
          "advancedFilters": "Filtri",
          "calendarView": "Prikaz kalendara",
          "monthPrevious": "Prethodni mjesec",
          "monthNext": "Sljedeći mjesec",
          "calendarUnavailable": "Prikaz kalendara privremeno je nedostupan.",
          "coordinateMarker": "{count} lokacija",
          "selectedDay": "Odabrani dan: {day}",
          "noActivityForDay": "Za ovaj dan nije zabilježena aktivnost odlaska telefona.",
          "lastActivity": "Zadnja aktivnost",
          "noRecentActivity": "Nema nedavne aktivnosti",
          "viewActivity": "Prikaži aktivnost",
          "closeDetail": "Zatvori pojedinosti",
          "weekdays": {
            "sun": "Ned",
            "mon": "Pon",
            "tue": "Uto",
            "wed": "Sri",
            "thu": "Čet",
            "fri": "Pet",
            "sat": "Sub"
          }
        },
        "warning": {
          "title": "Lokacija telefona može kasniti",
          "body": "Naoružavanje pri odlasku telefona ovisi o ažuriranjima prisutnosti Home Assistanta. Telefoni mogu odgađati GPS ažuriranja u pozadini zbog baterije, mobilnih podataka, operacijskog sustava ili ograničenja aplikacije Companion. Testirajte ovu značajku vlastitim telefonom prije nego se oslonite na nju.",
          "learnMore": "Otvori vodič za postavljanje i testiranje",
          "dismissForever": "Odbaci zauvijek",
          "dismissConfirmBody": "Sakriti ovo upozorenje o pouzdanosti naoružavanja pri odlasku telefona? Možete ga ponovno prikazati u Sustav > Postavke sučelja."
        },
        "departureSystem": {
          "peerRefresh": "Zatraži svježu lokaciju od ostalih telefona kada netko ode",
          "peerRefreshHelp": "Naoružavanje čeka do 60 sekundi nakon odgodnog vremena na njihove odgovore. Telefoni s isključenim ažuriranjima lokacije nikad se ne pitaju.",
          "state": {
            "home": "Kod kuće",
            "away": "Izvan kuće",
            "unknown": "Nepoznato",
            "absent": "Odsutan"
          },
          "unknownPhone": "telefon",
          "wifiModes": {
            "wifi_only": "Samo Wi-Fi",
            "wifi_or_location": "Wi-Fi ili lokacija",
            "wifi_and_location": "Wi-Fi i lokacija (najsigurnije)"
          },
          "householdTitle": "Provjera kućanstva",
          "reportingZones": "Samo ažuriranja zona",
          "createdOn": "Stvoreno na uređaju {name}",
          "reportingOff": "Ažuriranja lokacije isključena",
          "exempt": "Zanemaruje provjeru kućanstva",
          "extraPeople": "Računaj i ove osobe:",
          "reportingInterval": "Ažuriranja svakih {minutes} min",
          "homeNetworks": "Kućnih Wi-Fi mreža: {count}",
          "departureGrace": "Raspon odlaska: {meters} m",
          "wifiArming": "Naoružavanje kućnim Wi-Fi-jem",
          "exemptLabel": "Naoružaj čak i ako su drugi kod kuće",
          "wifiGrace": "Minute izvan kućnog Wi-Fi-ja",
          "unknownAsHome": "Računaj članove s nepoznatom lokacijom kao kod kuće",
          "wifiOnlyAckRequired": "Potvrdite upozorenje o samo Wi-Fi-ju prije spremanja.",
          "exemptAckRequired": "Potvrdite upozorenje o provjeri kućanstva prije spremanja.",
          "wifiOnlyAck": "Razumijem rizik naoružavanja samo putem Wi-Fi-ja",
          "exemptAck": "Razumijem da ovo pravilo može naoružati alarm dok su ljudi unutra",
          "unknownAsHomeWarning": "Ako je ovo uključeno, telefon koji je isključen ili izvan mreže blokira svako pravilo odlaska.",
          "exemptHelp": "Preskače provjeru kućanstva za ovo pravilo. Koristite ga samo za načine Kod kuće ili Noć.",
          "householdOffWarning": "Provjera kućanstva je isključena: svako pravilo naoružava samostalno, čak i ako je netko drugi još kod kuće.",
          "wifiArmingHelp": "{name} javlja kada napusti vaš kućni Wi-Fi. RUBISE i dalje odlučuje i primjenjuje svaku provjeru kućanstva.",
          "wifiOnlyWarning": "Wi-Fi može nestati iz mnogo razloga, poput ponovnog pokretanja usmjerivača ili slabog signala. Uz samo Wi-Fi, odgodno vrijeme jedina je zaštita.",
          "householdHelp": "Pravila odlaska ne naoružavaju alarm dok je kod kuće bilo tko drugi kojeg RUBISE prati. Računaju se svi koje pravilo nadzire, plus osobe koje ovdje označite."
        },
        "pausedAbsent": "Pauzirano: odsutan"
      },
      "operationalStates": {
        "active": "Spremno",
        "suspended": "Obustavljeno",
        "needs_attention": "Treba pažnju",
        "invalid": "Nevaljano"
      },
      "issues": {
        "invalid_name": "Naziv je nevaljan",
        "invalid_alarm_action": "Radnja alarma je nevaljana",
        "days_required": "Odaberite barem jedan dan u tjednu",
        "action_target_removed": "Cilj radnje je uklonjen",
        "invalid_time": "Zakazano vrijeme je nevaljano",
        "approval_schedule_changed": "Promjene rasporeda opozvale su odobrenje",
        "recipe_changed_while_suspended": "Recept se promijenio dok je bio obustavljen",
        "approval_required": "Potrebno je odobrenje administratora",
        "approval_revoked": "Odobrenje administratora je opozvano",
        "action_target_purged": "Cilj radnje je trajno izbrisan",
        "invalid_timezone": "Vremenska zona nije valjana IANA vremenska zona",
        "scheduled_disarm_not_allowed": "Zakazano razoružavanje nije izričito dopušteno",
        "legacy_pin_migration_review_required": "Potreban je pregled nakon uklanjanja naslijeđene spremljene PIN ovlasti",
        "action_required": "Dodajte barem jednu radnju",
        "invalid_start_time": "Vrijeme početka je nevaljano",
        "action_target_disabled": "Cilj radnje je onemogućen",
        "invalid_mode_filter": "Ograničenje načina alarma je nevaljano",
        "id_required": "Nedostaje identifikator recepta",
        "invalid_trigger_state": "Stanje okidača nije podržano",
        "invalid_action": "Definicija radnje je nevaljana",
        "trigger_states_required": "Odaberite barem jedno stanje alarma ili pravilo Upozorenja senzora",
        "invalid_json_payload": "Podaci radnje nisu valjani JSON",
        "json_payload_must_be_object": "Podaci radnje moraju biti JSON objekt",
        "invalid_event_action": "Radnja prilagođenog događaja je nevaljana",
        "invalid_service_action": "Radnja usluge Home Assistanta je nevaljana",
        "too_many_actions": "Recept sadrži previše radnji",
        "action_payload_too_large": "Podaci radnje premašuju ograničenje veličine",
        "no_end_action": "Vrijeme završetka zahtijeva izričitu završnu radnju",
        "missing_event_type": "Naziv prilagođenog događaja nedostaje ili je nevaljan",
        "manual_action_acknowledgement_required": "Radnja kompatibilnosti zahtijeva potvrdu administratora",
        "invalid_days": "Nevaljani dani",
        "invalid_delay_seconds": "Nevaljana odgoda",
        "invalid_cooldown_seconds": "Nevaljana stanka",
        "invalid_date_range": "Nevaljan raspon datuma",
        "invalid_time_window": "Nevaljan vremenski prozor",
        "invalid_random_offset": "Nevaljan nasumični pomak",
        "invalid_recurrence": "Nevaljana postavka ponavljanja",
        "nobody_home_requires_arm": "Provjera „nitko kod kuće“ vrijedi samo za naoružavanje",
        "invalid_sensor_alert_rule_ids": "Povezano pravilo Upozorenja senzora je nevaljano",
        "too_many_sensor_alert_rules": "Povežite najviše 16 pravila Upozorenja senzora"
      },
      "confirmDelete": "Izbrisati {{name}}? Njegovo stanje izvođenja također će biti uklonjeno.",
      "testUnnamedRecipe": "ovaj recept",
      "testLiveConfirm": "Ovo je test uživo za {{name}} i izvršit će stvarnih radnji: {{count}}. Može upravljati priključenom opremom ili promijeniti stanje alarma. Nastaviti?",
      "testLiveConfirm_one": "Ovo je test uživo za {{name}} i izvršit će stvarnu radnju: {{count}}. Može upravljati priključenom opremom ili promijeniti stanje alarma. Nastaviti?",
      "testLiveConfirm_few": "Ovo je test uživo za {{name}} i izvršit će stvarne radnje: {{count}}. Može upravljati priključenom opremom ili promijeniti stanje alarma. Nastaviti?",
      "time": {
        "automaticTimezone": "Automatski koristi vrijeme Home Assistanta ({{timezone}}). Promjene vremenske zone i prikaza 12/24 sata primjenjuju se bez uređivanja ovog rasporeda."
      },
      "dateRange": {
        "from": "Od",
        "to": "Do",
        "label": "Ograniči na datume",
        "badge": "{{start}} – {{end}}",
        "help": "Izvršava se samo između ovih datuma, zatim se sam isključuje."
      },
      "results": {
        "skipped_by_user": "Preskočeno",
        "cooldown_active": "Stanka",
        "household_home": "Netko je bio kod kuće",
        "householdHomeNamed": "{{name}} je bio/la kod kuće",
        "outside_schedule": "Izvan svojih dana ili vremena",
        "mode_filter_inactive": "Način alarma nije se podudarao",
        "missed_while_offline": "Propušteno dok je Home Assistant bio izvan mreže",
        "household_unavailable": "Prisutnost kućanstva bila je nedostupna",
        "state_changed_during_delay": "Stanje alarma promijenilo se tijekom odgode",
        "household_unknown": "Lokacija člana kućanstva bila je nepoznata",
        "action_target_not_registered": "Uređaj nije dodan u Uređaji → Radnje alarma",
        "action_target_unavailable": "Uređaj je nedostupan",
        "action_capability_changed": "Uređaj više ne podržava ovu radnju",
        "action_confirmation_required": "Radnju treba potvrditi u receptu",
        "action_target_excluded": "Uređaj je uklonjen iz Radnji alarma",
        "action_validation_failed": "Postavke radnje ne odgovaraju uređaju",
        "incomplete_action": "Radnja je nepotpuna",
        "service_call_timeout": "Home Assistant nije na vrijeme potvrdio radnju"
      },
      "repeat": {
        "once": "Jednom",
        "date": "Datum",
        "label": "Ponavljanje",
        "weekly": "Svaki tjedan",
        "onceOn": "Jednom {{date}}",
        "dateRequired": "Odaberite datum izvršavanja.",
        "onceHelp": "Izvršava se jednom na ovaj datum, zatim se sam isključuje. Poslije ga možete ponovno uključiti."
      },
      "runOnce": {
        "rearm": "Ponovno uključi",
        "badge": "Izvršava se jednom",
        "label": "Izvrši jednom, zatim isključi",
        "help": "Sam se isključuje nakon sljedećeg uspješnog izvršavanja. Ponovno ga uključite za novu upotrebu."
      },
      "skip": {
        "undo": "Poništi preskakanje",
        "skipNext": "Preskoči sljedeće izvršavanje",
        "skipping": "Preskače se {{date}}"
      },
      "nobodyHome": {
        "badge": "Nitko kod kuće",
        "label": "Samo kada nitko nije kod kuće",
        "help": "Koristi kućanstvo iz Odlaska telefona ili sve osobe u Home Assistantu ako ga nema. Ako je itko kod kuće ili se prisutnost ne može provjeriti, ništa se ne naoružava."
      },
      "randomOffset": {
        "badge": "Nasumično ±{{minutes}} min",
        "label": "Nasumični pomak (minute)",
        "help": "Pomiče svaki početak i kraj za najviše toliko minuta, svaki dan drukčije, kako kuća ne bi izgledala automatizirano. 0 ga isključuje."
      },
      "reactionLimits": {
        "title": "Kada reagirati",
        "delay": "Odgoda (sekunde)",
        "delayBadge": "Nakon {{seconds}} s",
        "cooldown": "Stanka (minute)",
        "mode": "Samo kada je naoružano kao",
        "cooldownBadge": "Stanka {{minutes}} min",
        "window": "Samo između ovih vremena",
        "windowHelp": "Raspon može prijeći ponoć.",
        "modeHelp": "Provjerava način u kojem je alarm naoružan.",
        "delayHelp": "S odgodom se radnje izvršavaju samo ako je alarm i dalje u istom stanju kada odgoda završi.",
        "sensorAlertNote": "Za Upozorenje senzora način je trenutni način alarma, a Samo kada je razoružano podudara se dok je alarm razoružan. Nakon odgode radnje se izvršavaju ako je reakcija i dalje uključena i još povezana s pravilom."
      },
      "errors": {
        "invalid_recurrence": "Odaberite valjanu postavku ponavljanja.",
        "no_next_run": "Nema nadolazećeg izvršavanja za preskakanje.",
        "date_range_in_past": "Taj raspon datuma već je završio.",
        "invalid_delay_seconds": "Odgoda mora biti od 0 do 3600 sekundi.",
        "invalid_time_window": "Odaberite različita vremena početka i završetka.",
        "once_date_in_past": "Taj datum i vrijeme već su prošli.",
        "invalid_cooldown_seconds": "Stanka mora biti od 0 do 1440 minuta.",
        "invalid_random_offset": "Nasumični pomak mora biti od 0 do 60 minuta.",
        "invalid_date_range": "Odaberite datum početka koji je na datum završetka ili prije njega.",
        "scheduler_unavailable": "Planer još ne radi. Pokušajte ponovno za trenutak.",
        "nobody_home_requires_arm": "„Samo kada nitko nije kod kuće“ vrijedi samo za naoružavanje.",
        "smart_arm_rule_revision_conflict": "Ovo pravilo promijenjeno je drugdje, na primjer u RUBISE aplikaciji. Ponovno učitajte i pokušajte opet.",
        "tag_is_personal": "Ovo je nečija osobna oznaka, pa ne može pokretati radnje.",
        "tag_already_used": "Već je koristi druga oznaka s ovog popisa.",
        "tag_not_in_home_assistant": "Home Assistant više nema ovu oznaku.",
        "alarm_step_not_allowed": "Što alarm radi odaberite pod Alarm, a ne kao radnju."
      },
      "tags": {
        "help": "Skenirajte oznaku telefonom ili pločom alarma da biste je upotrijebili. Oznaka nikad ne dokazuje tko ju je skenirao, pa se razoružavanje provjerava kao kod gumba Razoružaj.",
        "empty": "Još nema oznaka. Dodajte jednu za ulazna vrata, noćni ormarić ili garažu.",
        "add": "Nova oznaka",
        "neverUsed": "Još nije korištena",
        "lastUsed": "Zadnji put korištena: {{details}}",
        "alarmNone": "Ostavi kako jest",
        "alarmSwitch": "Naoružaj kad je isključen, razoružaj kad je uključen",
        "alarmMode": "Naoružaj u ovom načinu",
        "actionsAfterAlarm": "Neobavezne radnje koje se pokreću nakon što alarm prihvati zahtjev.",
        "homeAssistant": "Pokreni i automatizacije Home Assistanta",
        "homeAssistantHelp": "Home Assistant dobiva oznaku s ovim nazivom za vaše automatizacije.",
        "who": "Tko je može koristiti",
        "onPanel": "Na ploči alarma",
        "ask": "Pitaj tko je",
        "anyone": "Bilo tko",
        "onPanelHelp": "Za naoružavanje i razoružavanje uvijek je potreban PIN ili osobna oznaka.",
        "anyoneWarning": "Svatko tko stoji kraj ploče može pokrenuti ove radnje, a jedna od njih nešto otvara ili pokreće skriptu.",
        "people": "Samo ove osobe",
        "devices": "Samo na ovim uređajima",
        "noneIsAll": "Ne odaberite ništa da biste dopustili sve.",
        "when": "Kada radi",
        "onlyBetween": "Samo između ovih vremena",
        "ends": "Zaustavi nakon datuma",
        "lastDay": "Zadnji dan",
        "pause": "Pauza između skeniranja (sekunde)",
        "link": "Oznaka",
        "linkRubise": "RUBISE naljepnica ili ispisani kod",
        "linkScanned": "Naljepnica ili kod koje ste već imali",
        "linkHomeAssistant": "Oznaka Home Assistanta „{{name}}”",
        "replace": "Zamijeni izgubljenu oznaku",
        "replaceBody": "Stara naljepnica ili ispisani kod prestaje raditi kad spremite. Nakon toga zapišite ili ispišite novu.",
        "label": "Naljepnica i kod",
        "nothing": "Dodajte radnju ili odaberite što alarm radi.",
        "start": {
          "title": "Počnite s",
          "good_night": "Laku noć",
          "leaving": "Odlazak od kuće",
          "home": "Kod kuće sam",
          "lights": "Svjetla",
          "garage": "Garaža"
        },
        "nextScan": "Pri sljedećem skeniranju",
        "nextScanHelp": "Ovdje dodajte radnje da se oznaka izmjenjuje: jedno skeniranje pokreće radnje iznad, a sljedeće ove.",
        "whenDisarming": "Kad razoružava",
        "whenDisarmingHelp": "Ostavite prazno da se pokrenu iste radnje kao kad naoružava.",
        "notify": "Obavijesti administratore kad se koristi",
        "notifyHelp": "Na telefon dobivaju upozorenje s nazivom oznake, tko ju je koristio i gdje.",
        "readers": "I na ovim čitačima",
        "readersHelp": "Ako oznaka naoružava, razoružava, nešto otvara ili pita tko je, ta osoba odmah nakon toga na čitaču skenira svoju oznaku ili prst.",
        "labelHelp": "Ispišite ovaj kod i stavite ga tamo gdje ćete ga koristiti. Ako radije želite zapisati NFC naljepnicu, otvorite oznaku u aplikaciji u odjeljku Alati > Oznake.",
        "personalNote": "Oznake koje pokazuju tko je netko nalaze se u Upravljanju vjerodajnicama.",
        "openCredentialManager": "Otvori Upravljanje vjerodajnicama"
      }
    },
    "system": {
      "statistics": "Statistika",
      "sensors": "Senzori",
      "zones": "Zone",
      "alertRules": "Pravila upozorenja",
      "users": "Korisnici",
      "uiSettings": "Postavke sučelja",
      "panelLanguage": "Jezik panela",
      "panelLanguageHelp": "Primjenjuje se na panele RUBISE Home Alarm i Povijest alarma. Uređaji za obavijesti zadržavaju vlastiti jezik.",
      "ui": {
        "clockFormat": {
          "label": "Format sata",
          "description": "Određuje kako se vremena prikazuju u panelima RUBISE Home Alarm. Izvršavanje rasporeda i dalje koristi lokalno vrijeme Home Assistanta.",
          "options": {
            "auto": "Automatski",
            "24h": "24-satni",
            "12h": "12-satni"
          }
        }
      },
      "historyAppearance": {
        "title": "Izgled Povijesti alarma",
        "description": "Odaberite temu boja koju koristi izvorni panel Povijesti alarma. Svijetli i tamni način i dalje se dinamički mijenjaju unutar Povijesti alarma.",
        "theme": {
          "label": "Tema Povijesti alarma",
          "description": "Određuje samo boje i vizualne efekte izvornog panela Povijesti alarma.",
          "options": {
            "blue": "Plava / zadano",
            "noir": "Noir",
            "red": "Crvena",
            "gold": "Zlatna",
            "green": "Zelena",
            "pink": "Ružičasta",
            "barebones": "Minimalna"
          },
          "optionDescriptions": {
            "blue": "Zadana RUBISE plava tema s plavom/indigo tamnom paletom i cijan svijetlom paletom.",
            "noir": "Crne i sive palete s minimalnom nijansom boje.",
            "red": "Tamna paleta boje vina i svijetla paleta grimizno crvene.",
            "gold": "Tamna paleta boje meda i svijetla paleta zlatnožute.",
            "green": "Tamna paleta smaragdne šume i svijetla paleta limeta zelene.",
            "pink": "Tamna paleta boje maline i svijetla paleta jagodno ružičaste.",
            "barebones": "Brzi način s potpunim svijetlim/tamnim paletama i smanjenim sjenama, sjajem, zamućenjem, prijelazima i animacijama za spore preglednike ili zidne panele."
          }
        },
        "themeUiElements": {
          "label": "Boje događaja u temi",
          "description": "Odaberite zadržavaju li kontrole kategorija događaja poznate boje ili se podudaraju s odabranom temom Povijesti.",
          "options": {
            "semantic": "Zadrži boje događaja",
            "themed": "Prilagodi odabranoj temi"
          },
          "optionDescriptions": {
            "semantic": "Okidač alarma, okinuti senzor, događaj senzora i kontrole naoružavanja/razoružavanja zadržavaju svoje poznate boje kategorija.",
            "themed": "Kontrole događaja prilagođavaju se odabranoj temi za ujednačeniji izgled."
          }
        },
        "note": "Ovo mijenja samo panel Povijesti alarma. Ne mijenja glavni konfiguracijski panel niti temu Home Assistanta."
      },
      "hideDisabledArmModes": "Sakrij onemogućene načine naoružavanja",
      "hideDisabledArmModesHelp": "Prikaži samo omogućene načine na panelu pregleda",
      "sidebarPanels": "Bočni paneli",
      "configurationPanel": "Konfiguracijski panel RUBISE Home Alarma",
      "configurationPanelHelp": "Uključite putem Postavke > Uređaji i usluge > RUBISE Home Alarm > Podesi",
      "alarmHistoryPanel": "Panel Povijest alarma",
      "reloadIntegrationHelp": "Ponovno učitajte integraciju za primjenu promjena",
      "reloadIntegration": "Ponovno učitaj integraciju",
      "reloadPanelVisibility": "Primijeni promjene vidljivosti panela (osvježava stranicu)",
      "integratedRfBridge": "Integrirani RF Bridge",
      "integratedRfBridgeEnabled": "Integrirani RF Bridge omogućen",
      "integratedRfBridgeEnabledHelp": "Uključuje unutarnje uparivanje, prihvat i izvođenje RF registra.",
      "consumeExternalRfBridgeEvents": "Vanjski RF ulaz događaja povučen",
      "consumeExternalRfBridgeEventsHelp": "RUBISE više ne obrađuje događaje rf_bridge_* pokrenute izvana.",
      "emitCompatRfBridgeEvents": "Šalji vanjske događaje kompatibilnosti",
      "emitCompatRfBridgeEventsHelp": "Objavite provjerenu integriranu RF aktivnost kao dokumentirane događaje rf_bridge_* za automatizacije i druge integracije.",
      "createRfBinarySensors": "Stvori RF binarne senzore",
      "createRfBinarySensorsHelp": "Izložite integrirane RF senzore kao entitete binary_sensor Home Assistanta.",
      "pairingWindowSeconds": "Sekunde prozora uparivanja",
      "pairingWindowSecondsHelp": "Koliko dugo prozor učenja ostaje otvoren prije odgodnog vremena.",
      "pairingSafetyEnabled": "Sigurnosni prozor uparivanja omogućen",
      "pairingSafetyEnabledHelp": "Prihvati kratko odgodno vrijeme za kasne nizove nakon zatvaranja glavnog prozora uparivanja.",
      "pairingSafetySeconds": "Sekunde sigurnosnog prozora uparivanja",
      "pairingSafetySecondsHelp": "Duljina odgodnog vremena za kasne nizove nakon glavnog prozora učenja.",
      "maxStoredBursts": "Najviše spremljenih nizova",
      "maxStoredBurstsHelp": "Ograničite zadržani međuspremnik nizova koji se koristi za dijagnostiku i kontekst uvoza.",
      "integratedRuntime": "Integrirano izvođenje",
      "standaloneCompatRuntime": "Povučeno izvođenje vanjskog ulaza",
      "pairedRfSensors": "Upareni RF senzori",
      "storedBursts": "Spremljeni nizovi",
      "externalPlatforms": {
        "title": "Vanjske platforme",
        "alarmEntity": "Alarmni entitet",
        "pinPolicy": "Pravilo PIN-a za vanjske platforme",
        "pinPolicyHelp": "Određuje kako se ponašaju pozivi usluge alarm_control_panel Home Assistanta za HomeKit, Google Home i druge vanjske platforme.",
        "codeRequiredForArming": "Kod potreban za naoružavanje",
        "enabledModes": "Omogućeni načini",
        "configureInHomeAssistant": "HomeKit i Google Home podesite u Home Assistantu, ne ovdje.",
        "noPinWarning": "Razoružavanje bez PIN-a omogućeno je za vanjske platforme. Koristite ovo samo ako su vaša instanca Home Assistanta, glasovni pomoćnici i mreža potpuno pouzdani.",
        "policies": {
          "armWithoutPin": "Naoružavanje bez PIN-a, razoružavanje s PIN-om",
          "alwaysRequirePin": "Uvijek zahtijevaj PIN",
          "noPinRequired": "Dopusti naoružavanje i razoružavanje bez PIN-a"
        }
      },
      "systemInfo": "Informacije o sustavu",
      "haVersion": "Verzija Home Assistanta",
      "alarmState": "Stanje alarma",
      "integration": "Integracija",
      "alwaysOn": "UKLJUČENO",
      "officialLanguages": "Službeni jezici",
      "funStyles": "Zabavni stilovi",
      "selectedLanguage": "Odabrani jezik: {{language}}",
      "description": "Opis: {{description}}",
      "panelTabs": {
        "title": "Kartice panela",
        "description": "Odaberite koje se konfiguracijske kartice pojavljuju u gornjoj navigaciji. Skrivanje kartice ne onemogućuje tu značajku niti briše njezine postavke.",
        "alwaysVisible": "Uvijek vidljivo",
        "showAll": "Prikaži sve",
        "hideIntegrationManagers": "Sakrij upravitelje integracija",
        "errorCannotHideAll": "Barem jedna podesiva kartica mora ostati vidljiva.",
        "errorInvalidTabs": "Jedan ili više ID-ova kartica nije valjano."
      },
      "smartCardSetup": {
        "title": "Pametna kartica RUBISE Home Alarma",
        "description": "Postavite modernu RUBISE karticu alarma na nadzornu ploču Home Assistanta. Zadani alarmni entitet Home Assistanta i dalje radi u pozadini.",
        "profile": {
          "expert": {
            "title": "Stručno",
            "description": "Registrirajte samo karticu. Najbolje ako volite sami uređivati nadzorne ploče.",
            "action": "Primijeni stručno postavljanje"
          },
          "recommended": {
            "title": "Preporučeno",
            "description": "Dodajte RUBISE karticu u Pregled i sakrijte zadanu karticu alarma Home Assistanta gdje je podržano.",
            "action": "Primijeni preporučeno postavljanje"
          },
          "compatibility": {
            "title": "Kompatibilnost",
            "description": "Dodajte RUBISE karticu, ali neka i zadana kartica alarma Home Assistanta ostane vidljiva.",
            "action": "Primijeni postavljanje kompatibilnosti"
          }
        },
        "resource": {
          "title": "Resurs kartice",
          "register": "Registriraj resurs Pametne kartice",
          "installed": "Instalirano",
          "missing": "Nedostaje",
          "needsReload": "Potrebno ponovno učitavanje",
          "manualRequired": "Potrebno ručno postavljanje",
          "unknown": "Nepoznato"
        },
        "dashboard": {
          "title": "Kartica na nadzornoj ploči",
          "add": "Dodaj RUBISE Pametnu karticu u Pregled",
          "remove": "Ukloni karticu koju je stvorio RUBISE",
          "added": "Dodano",
          "notAdded": "Nije dodano",
          "alreadyExists": "Već postoji",
          "manualRequired": "Potrebno ručno postavljanje",
          "target": "Ciljna nadzorna ploča",
          "unknown": "Nepoznato"
        },
        "defaultCard": {
          "title": "Zadana kartica alarma Home Assistanta",
          "hide": "Sakrij zadanu karticu alarma Home Assistanta",
          "show": "Prikaži zadanu karticu alarma Home Assistanta",
          "visible": "Vidljivo",
          "hidden": "Skriveno",
          "notSupported": "Nije podržano",
          "manualRequired": "Potrebno ručno postavljanje",
          "unknown": "Nepoznato",
          "description": "Zadržava alarmni entitet, automatizacije, usluge i povijest u radu, ali skriva zadanu karticu s automatskih nadzornih ploča Pregleda gdje je podržano."
        },
        "actions": {
          "check": "Provjeri postavljanje",
          "copyYaml": "Kopiraj YAML kartice za ručno postavljanje",
          "copyResource": "Kopiraj URL resursa",
          "copied": "Kopirano",
          "openHelp": "Otvori pomoć za postavljanje"
        },
        "manual": {
          "title": "Ručno postavljanje",
          "description": "Koristite ove podatke ako Home Assistant ne može sigurno automatski ažurirati nadzornu ploču."
        },
        "result": {
          "applied": "Postavljanje pametne kartice primijenjeno.",
          "expertApplied": "Stručno postavljanje pametne kartice primijenjeno.",
          "recommendedApplied": "Preporučeno postavljanje pametne kartice primijenjeno.",
          "compatibilityApplied": "Postavljanje kompatibilnosti pametne kartice primijenjeno.",
          "resourceRegistered": "Resurs pametne kartice registriran.",
          "cardAdded": "RUBISE kartica dodana u Pregled.",
          "cardRemoved": "Kartica koju je stvorio RUBISE uklonjena.",
          "defaultHidden": "Zadana kartica alarma Home Assistanta skrivena.",
          "defaultShown": "Zadana kartica alarma Home Assistanta prikazana.",
          "noDuplicate": "Kartica RUBISE Home Alarma već postoji na ovoj nadzornoj ploči.",
          "notManaged": "Ovu karticu nije stvorio RUBISE i neće se automatski ukloniti.",
          "manualFallback": "Automatsko postavljanje nije bilo moguće. Karticu i dalje možete dodati ručno.",
          "notSafe": "Ovu nadzornu ploču nije bilo moguće sigurno promijeniti, pa nisu napravljene automatske promjene.",
          "reloadRequired": "Registrirano",
          "copied": "Kopirano",
          "copyFailed": "Kopiranje nije uspjelo.",
          "statusFailed": "Stanje postavljanja nije se moglo provjeriti.",
          "actionFailed": "Radnja postavljanja pametne kartice nije uspjela.",
          "ok": "Gotovo.",
          "registered": "Resurs pametne kartice registriran.",
          "updated": "Resurs pametne kartice ažuriran.",
          "removed": "Kartica koju je stvorio RUBISE uklonjena.",
          "hidden": "Zadana kartica alarma Home Assistanta skrivena.",
          "visible": "Zadana kartica alarma Home Assistanta prikazana.",
          "notFound": "Nije pronađena nijedna kartica koju je stvorio RUBISE.",
          "addFailed": "RUBISE karticu nije bilo moguće automatski dodati.",
          "manualRequired": "Potrebno ručno postavljanje.",
          "targetViewMissing": "Ciljni prikaz nadzorne ploče nije pronađen.",
          "entityNotFound": "Alarmni entitet nije pronađen u registru entiteta.",
          "notManagedOrEdited": "Kartica koju je stvorio RUBISE uređena je ili se nije mogla provjeriti, pa nije automatski uklonjena.",
          "defaultNotHiddenCardMissing": "Zadana kartica nije skrivena jer se RUBISE kartica prvo nije mogla provjeriti.",
          "invalidProfile": "Nepoznat profil postavljanja pametne kartice."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Kartica alarma",
          "description": "Prilagodite RUBISE karticu alarma i postavljanje nadzorne ploče na namjenskoj kartici Kartica alarma.",
          "open": "Otvori Karticu alarma"
        }
      },
      "guidedSetup": {
        "title": "Vođeno postavljanje",
        "heading": "Pokreni vođeno postavljanje alarma",
        "description": "U svakom trenutku pregledajte kontrolni popis osnovnog postavljanja alarma: korisnici, zone, senzori, načini naoružavanja, obavijesti, ciljevi radnji, povijest i Pametna kartica alarma.",
        "run": "Pokreni vođeno postavljanje",
        "lastCompleted": "Zadnje dovršeno: {{time}}",
        "never": "nikad"
      },
      "warnings": {
        "title": "Upozorenja",
        "phoneDepartureReliability": "Upozorenje o pouzdanosti Naoružavanja pri odlasku telefona",
        "phoneDepartureReliabilityHelp": "Ponovno prikaži žuto upozorenje postavljanja ako je odbačeno sa stranice Naoružavanje pri odlasku telefona.",
        "showPhoneDepartureReliabilityAgain": "Ponovno prikaži upozorenje"
      },
      "storageHealth": {
        "needsAttention": "Treba pažnju",
        "schema": "Shema",
        "issues": "Problemi",
        "validate": "Provjeri sada",
        "notCommitted": "Nije potvrđeno",
        "title": "Stanje pohrane",
        "classification": "Klasifikacija",
        "lastMigration": "Zadnji naslijeđeni most",
        "committed": "Potvrđeno i provjereno",
        "openRecovery": "Otvori sigurnosnu kopiju i oporavak",
        "downloadDiagnostics": "Preuzmi sigurnu dijagnostiku",
        "loadFailed": "Stanje pohrane privremeno je nedostupno.",
        "description": "Provjera RUBISE pohrane uživo samo za čitanje. Provjera nikad ne prepisuje, ne poništava niti ne migrira podatke.",
        "status": "Stanje",
        "valid": "Valjano",
        "recommended": "Preporučeno",
        "categories": {
          "access": "Pristup pohrani",
          "integrity": "Cjelovitost pohrane",
          "general": "Provjera pohrane",
          "schema": "Shema ili migracija",
          "orphaned": "Osirotjeli ili naslijeđeni podaci"
        },
        "unknownIssue": "RUBISE je pronašao stanje pohrane koje treba pregledati.",
        "guidance": {
          "access": "Provjerite dozvole pohrane Home Assistanta i slobodan prostor na disku, zatim ponovno provjerite.",
          "orphaned": "Pregledajte stavku prije povlačenja. Ne uklanjajte pohranu uživo samo na temelju njezina naziva.",
          "schema": "Stvorite sigurnosnu kopiju, zatim pregledajte dijagnostiku migracije prije promjene ili povlačenja pohrane.",
          "integrity": "Preuzmite sigurnu dijagnostiku i vratite provjerenu sigurnosnu kopiju ako provjera i dalje ne uspijeva.",
          "general": "Preuzmite sigurnu dijagnostiku i pregledajte pojedinosti provjere prije promjena pohrane."
        },
        "retained": "Zadržano",
        "notPresent": "Nije prisutno",
        "layout": "Raspored pohrane",
        "migrationRecovery": "Oporavak prije migracije",
        "removeMigrationRecovery": "Ukloni oporavak migracije",
        "removeRecoveryFailed": "Kopija za oporavak migracije nije mogla biti uklonjena.",
        "removeRecoveryPrompt": "Upišite REMOVE MIGRATION RECOVERY za trajno uklanjanje zadržane kopije za oporavak prije migracije.",
        "recoverAlarmState": "Oporavi stanje alarma",
        "recoverAlarmStateHelp": "Alarm je u prijelazu naoružavanja. Ovo nastavlja njegov mjerač vremena ili dovršava istekli prijelaz; nikad ne naoružava prije roka.",
        "transitionRecoveryFailed": "Stanje alarma nije se moglo oporaviti."
      },
      "navigation": {
        "interface": "Sučelje",
        "label": "Odjeljci sustava",
        "activitySaving": "Aktivnost i spremanje",
        "securityRecovery": "Sigurnost i oporavak",
        "systemDiagnostics": "Sustav i dijagnostika"
      },
      "help": {
        "title": "Vodič kroz postavke sustava",
        "description": "Kontrole sučelja mijenjaju samo prikaz. Kontrole spremanja i platforme utječu na ponašanje u pozadini. Sigurnost i oporavak sadrže zaštićenu administraciju, sigurnosne kopije, provjeru pohrane i revizijske zapise. Dijagnostika sadrži podatke o postavljanju i izvođenju. Postavke RF Bridgea sada se nalaze na kartici RF Bridge."
      },
      "subtitle": "Organizirajte postavke sučelja, aktivnost i spremanje, sigurnost i oporavak te dijagnostičke alate.",
      "sync": {
        "status": "Stanje",
        "copyDiagnostics": "Kopiraj sigurnu dijagnostiku",
        "copied": "Kopirano",
        "connection": "Veza",
        "states": {
          "synchronized": "Sinkronizirano",
          "reconciling": "Sinkronizacija",
          "conflict": "Potreban pregled",
          "stale": "Potrebna provjera revizije",
          "error": "Pogreška sinkronizacije",
          "offline": "Izvan mreže"
        },
        "notAvailable": "Nije dostupno",
        "reconcileNow": "Sinkroniziraj sada",
        "keepLocal": "Zadrži lokalne izmjene",
        "lastChecked": "Zadnja provjera revizije",
        "lastReconciled": "Zadnje usklađivanje",
        "title": "Sinkronizacija panela",
        "revision": "Revizija konfiguracije",
        "conflictTitle": "Otkrivene vanjske promjene",
        "discardLocal": "Odbaci lokalne izmjene i sinkroniziraj",
        "copyFailed": "Dijagnostika sinkronizacije nije se mogla kopirati.",
        "conflictDescription": "Ovaj panel ima nespremljene izmjene. Zadrži lokalne izmjene prenosi ih na noviju konfiguraciju poslužitelja; odbaci ih uklanja.",
        "description": "Održava konfiguraciju i stanje alarma uživo ažurnima bez ponovnog učitavanja panela ili odbacivanja lokalnih izmjena.",
        "online": "Na mreži",
        "offline": "Izvan mreže"
      },
      "appAccess": {
        "label": "Pristup iz RUBISE aplikacije",
        "help": "Konfiguraciju i povijest alarma mogu otvoriti samo RUBISE administratorski profili na aktivnim osobnim telefonima.",
        "allowUsers": "Dopusti profilima Korisnik otvaranje Konfiguracije",
        "usersHelp": "Administratori mogu otvoriti oba panela. Korisnici na aktivnim osobnim telefonima mogu otvoriti Konfiguraciju. Gosti nikad nemaju pristup.",
        "configLockRecommendation": "Ovo daje potpuni pristup konfiguraciji. Preporučuje se Zaključavanje konfiguracije radi zaštite promjena. Gosti nikad nemaju pristup.",
        "allowUsersHistory": "Dopusti profilima Korisnik otvaranje Povijesti alarma",
        "historyUsersHelp": "Zahtijeva omogućenu Povijest alarma. Pristup konfiguraciji je zasebno. Gosti nemaju pristup.",
        "options": {
          "all": "Izravan pristup",
          "elevation": "Potrebna potvrda",
          "disabled": "Nije dopušteno"
        },
        "optionDescriptions": {
          "all": "Dopušteni profili mogu otvoriti izravno.",
          "elevation": "Potvrdite otključavanjem telefona ili PIN-om administratora.",
          "disabled": "Nije dopušteno"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Prije vraćanja",
          "manual": "Ručna snimka",
          "recovery": "Snimka za oporavak",
          "pre_import": "Prije uvoza",
          "scheduled": "Zakazana snimka"
        }
      },
      "pushServices": {
        "title": "Push usluge",
        "description": "Kako oblačna upozorenja stižu do telefona kada RUBISE nije povezan s Home Assistantom. Svaki telefon bira pod Postavke > Napredno > Spremnost isporuke > Push usluga. Upozorenja su od kraja do kraja šifrirana bez obzira koja ih usluga prenosi.",
        "saved": "Spremljeno. Telefoni sada mogu odabrati Firebase projekt ovog doma.",
        "removed": "Uklonjeno. Telefoni koji ga koriste vraćaju se na Samo lokalno dok ne odaberu drugu uslugu.",
        "updated": "Ažurirano.",
        "service": {
          "rubiseCloud": "RUBISE oblak",
          "homeFirebase": "Firebase projekt ovog doma",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Samo lokalno"
        },
        "homeFirebase": {
          "title": "Firebase projekt ovog doma",
          "description": "Home Assistant šalje upozorenja preko vašeg vlastitog Firebase projekta, bez RUBISE pristupnika između. Google ih i dalje prenosi.",
          "project": "Projekt",
          "sender": "Šalje kao",
          "remove": "Ukloni",
          "keyWarning": "Ključ servisnog računa može slati obavijesti kao vaš projekt. Home Assistant ga čuva privatnim i nikad ga ne prikazuje ponovno niti uključuje u sigurnosne kopije.",
          "keyFile": "Ključ servisnog računa (JSON)",
          "clientFile": "google-services.json",
          "save": "Koristi ovaj projekt"
        },
        "unifiedpush": {
          "title": "Dopusti UnifiedPush",
          "description": "Telefoni mogu koristiti UnifiedPush distributera poput ntfy-ja, pa nijedna Googleova usluga ne prenosi upozorenja. Njegova adresa mora koristiti https."
        },
        "phones": {
          "title": "Telefoni",
          "unavailable": "nije dostupno u ovom domu"
        },
        "errors": {
          "projectMismatch": "Dvije datoteke pripadaju različitim Firebase projektima.",
          "keyInvalid": "To nije datoteka ključa Firebase servisnog računa.",
          "clientInvalid": "Taj google-services.json nema Android aplikaciju za eu.rubise.homealarm.",
          "keyRefused": "Google je odbio ovaj ključ. Provjerite je li još aktivan i smije li slati putem usluge Firebase Cloud Messaging.",
          "googleUnreachable": "Google nije mogao provjeriti ovaj ključ pa ništa nije promijenjeno. Provjerite internetsku vezu Home Assistanta i pokušajte ponovno.",
          "failed": "Push usluge nisu mogle biti promijenjene. Pokušajte ponovno.",
          "filesRequired": "Odaberite obje datoteke.",
          "fileTooLarge": "Ove datoteke nikad nisu veće od 64 KB.",
          "notJson": "Jedna od datoteka nije valjan JSON."
        }
      },
      "safetyDisclaimer": "Sigurnosna napomena",
      "disclaimerAccepted": "Prihvaćeno {{date}} (verzija {{version}})",
      "disclaimerNotAccepted": "Još nije prihvaćeno — provjerite u Postavke › Popravci"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrirani RF senzori, uparivanje i dijagnostika",
      "disabledNotice": "Integrirani RF Bridge je onemogućen. Ovdje i dalje možete pregledavati podatke registra i dijagnostiku, ali uparivanje i radnje prihvata uživo ostaju blokirane dok ga ne omogućite u Postavkama RF Bridgea.",
      "refreshed": "Podaci RF Bridgea osvježeni.",
      "views": {
        "overview": "Pregled",
        "pairing": "Uparivanje",
        "sensors": "Senzori",
        "importExport": "Uvoz / Izvoz",
        "diagnostics": "Dijagnostika",
        "help": "Pomoć",
        "settings": "Postavke"
      },
      "navSections": "Odjeljci RF Bridgea",
      "startPairing": "Pokreni uparivanje",
      "refreshSensors": "Osvježi senzore",
      "exportSensors": "Izvezi senzore",
      "downloadDiagnostics": "Preuzmi dijagnostiku",
      "openLiveView": "Otvori prikaz uživo",
      "notices": {
        "liveOpened": "Aktivnost senzora uživo otvorena.",
        "liveEnabled": "Aktivnost senzora uživo omogućena.",
        "livePaused": "Aktivnost senzora uživo pauzirana.",
        "liveClosed": "Aktivnost senzora uživo zatvorena.",
        "liveRefreshed": "Aktivnost senzora uživo osvježena.",
        "pairingStarted": "Prozor uparivanja pokrenut{{suffix}}.",
        "manualCreated": "Ručni senzor stvoren kao {{sensorId}}.",
        "metadataUpdated": "Metapodaci senzora ažurirani.",
        "resetDone": "{{name}} je poništen u načinu {{mode}}.",
        "codesUpdated": "Kodovi ažurirani.",
        "codesUpdatedResetRecommended": "Kodovi ažurirani. Za značajne promjene potpisa preporučuje se poništavanje učenja.",
        "importFileLoaded": "Učitana datoteka uvoza {{name}}. Provjerite je prije primjene.",
        "invalidJson": "Odabrana datoteka nije valjan JSON.",
        "chooseImportFile": "Prvo odaberite datoteku uvoza.",
        "importPreviewUpdated": "Pretpregled uvoza ažuriran.",
        "importComplete": "Uvoz dovršen. Dodano: {{added}}, zamijenjeno: {{replaced}}, preskočeno: {{skipped}}.",
        "noExistingSignatureMatch": "Nema podudaranja s postojećim potpisom",
        "exactSignatureMatch": "Točan potpis već postoji{{suffix}}",
        "overlappingSignatureMatch": "Preklapajući potpis postoji{{suffix}}",
        "onSensor": " na {{name}}",
        "anomalyUpdated": "Anomalija ažurirana.",
        "anomaliesDismissed": "Anomalije odbačene.",
        "guidedPairingSaved": "Vođeno uparivanje spremilo {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} je uklonjen iz RF Bridgea. Možete ga kasnije vratiti.",
        "resetLearningTitle": "Poništi učenje",
        "resetLearningAndOverrideTitle": "Poništi učenje i ukloni nadjačavanje",
        "resetLearningMessage": "Ovo zadržava vlasništvo i vrstu korisnika, ali briše naučeno stanje izvođenja.",
        "resetLearningAndOverrideMessage": "Ovo zadržava vlasništvo, ali briše naučeno stanje izvođenja i nadjačavanje vrste korisnika.",
        "deleteSensorTitle": "Izbriši senzor",
        "deleteSensorMessage": "Izbrisati {{name}}? Ovo uklanja upareni senzor i njegov naučeni model.",
        "editCodesTitle": "Uredi uparene kodove",
        "editCodesMessage": "Promjena uparenih kodova može prekinuti prepoznavanje, poništiti naučeno ponašanje i možda zahtijevati poništavanje učenja.",
        "editCodesAcknowledge": "Razumijem da ovo može prekinuti prepoznavanje",
        "fullReplaceTitle": "Uvoz s potpunom zamjenom",
        "fullReplaceMessage": "Ovo će zamijeniti trenutni skup senzora uvezenim senzorima.",
        "replaceAll": "Zamijeni sve",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Trenutni senzori: {{count}}",
        "currentSensors_one": "Trenutni senzor: {{count}}",
        "currentSensors_few": "Trenutni senzori: {{count}}",
        "incomingSensors": "Dolazni senzori: {{count}}",
        "incomingSensors_one": "Dolazni senzor: {{count}}",
        "incomingSensors_few": "Dolazni senzori: {{count}}",
        "replaceConflictsTitle": "Zamijeni sukobljene senzore",
        "replaceConflictsMessage": "Ovo može prepisati postojeće senzore koji dijele preklapajuće potpise s uvozom.",
        "applyImport": "Primijeni uvoz",
        "sensorId": "ID senzora: {{id}}",
        "type": "Vrsta: {{type}}",
        "signature": "Potpis: {{signature}}",
        "currentSignature": "Trenutni potpis: {{signature}}",
        "typeToContinue": "Upišite {{value}} za nastavak",
        "lifecycleDone": "Radnja životnog ciklusa RF senzora dovršena: {{action}}.",
        "lifecycleForget": "Zaboravi potiskivanje",
        "lifecycleIrreversibleMessage": "Ova radnja ne može automatski vratiti prethodnu RF konfiguraciju.",
        "lifecyclePreviewFailed": "Pretpregled životnog ciklusa RF Bridgea nije uspio",
        "lifecyclePurge": "Trajno izbriši konfiguraciju",
        "lifecycleRestore": "Vrati onemogućeno",
        "lifecycleRestoreMessage": "Izvedeni RUBISE zapisi bit će ponovno stvoreni bez ovlasti okidanja.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Sažetak sustava",
        "systemSummaryDescription": "Trenutni popis RF Bridgea i pokrivenost prepoznavanja.",
        "pairedSensors": "Upareni senzori",
        "manualOverrides": "Ručna nadjačavanja",
        "sensorsWithWarnings": "Senzori s upozorenjima",
        "pairingStatus": "Stanje uparivanja",
        "pairingStatusDescription": "Trenutno stanje uparivanja i najnoviji ishod.",
        "pairingIdle": "Uparivanje u mirovanju",
        "recentActivitySnapshot": "Snimka nedavne aktivnosti",
        "recentActivityDescription": "Najnovije viđeni senzori iz zadnjeg osvježavanja.",
        "noRecentActivity": "Nema snimke nedavne aktivnosti",
        "liveViewHint": "Koristite Senzori > Prikaz uživo za praćenje aktivnosti senzora u stvarnom vremenu.",
        "sensorHealth": "Stanje senzora / upozorenja",
        "sensorHealthDescription": "Otvorite skupine upozorenja i senzore koji trebaju pregled.",
        "diagnosticsHint": "Napredni detalji o anomalijama i učenju dostupni su u Dijagnostici.",
        "quickActions": {
          "title": "Brze radnje",
          "description": "Uobičajene radnje održavanja RF Bridgea.",
          "pair": {
            "title": "Upari senzor",
            "description": "Otvorite prozor uparivanja i naučite novi RF senzor."
          },
          "sensors": {
            "title": "Pregledaj senzore",
            "description": "Tražite, pregledavajte i upravljajte uparenim RF senzorima."
          },
          "importExport": {
            "title": "Sigurnosna kopija ili vraćanje",
            "description": "Izvezite uparene RF senzore ili provjerite datoteku uvoza."
          },
          "diagnostics": {
            "title": "Dijagnostika",
            "description": "Pregledajte upozorenja i preuzmite dijagnostiku RF Bridgea."
          }
        },
        "quickActionsDescription": "Uobičajene radnje održavanja RF Bridgea.",
        "remaining": "Preostalo {{seconds}} s",
        "status": {
          "title": "Stanje RF Bridgea",
          "description": "Trenutni popis RF Bridgea i pokrivenost prepoznavanja."
        },
        "runtime": "Izvođenje",
        "recentActivityCount": "Nedavna aktivnost",
        "warnings": {
          "title": "Upozorenja"
        },
        "recentActivity": {
          "title": "Snimka nedavne aktivnosti",
          "description": "Najnovije viđeni senzori iz zadnjeg osvježavanja.",
          "emptyTitle": "Nema snimke nedavne aktivnosti",
          "emptyDescription": "Koristite Senzori > Prikaz uživo za praćenje aktivnosti senzora u stvarnom vremenu."
        },
        "noWarnings": "Nema upozorenja RF Bridge senzora.",
        "warningGroups": {
          "mappingPending": "Otvoreno/zatvoreno još nije poznato",
          "modeBlocked": "Blokirano načinom",
          "suppressed": "Potisnuto",
          "needsReview": "Treba pregled",
          "noTriggerAnchor": "Nema uporišta okidača",
          "anomaly": "Anomalija",
          "override": "Nadjačavanje",
          "sliceEmpty": "Prazan odsječak",
          "codeEvidence": "Dokaz koda"
        }
      },
      "live": {
        "title": "Aktivnost senzora uživo",
        "description": "Aktivnosti senzora u stvarnom vremenu dok je ova ladica otvorena.",
        "emptyTitle": "Još nema aktivnosti senzora uživo",
        "emptyDescription": "Okinite senzor dok je ova ladica otvorena da biste vidjeli aktivnost ovdje."
      },
      "importExport": {
        "exportTitle": "Izvoz",
        "exportDescription": "Preuzmite trenutno uparene senzore ili dijagnostičku snimku.",
        "exportSensors": "Izvezi senzore",
        "downloadDiagnostics": "Preuzmi dijagnostiku",
        "importTitle": "Uvoz",
        "importDescription": "Odaberite JSON datoteku senzora i provjerite je prije primjene.",
        "chooseJson": "Odaberi JSON senzora",
        "validateImport": "Provjeri uvoz",
        "previewTitle": "Pretpregled / primjena",
        "previewDescription": "Pregledajte dolazne promjene i odaberite kako ih primijeniti.",
        "safe": "Sigurno",
        "duplicates": "Duplikati",
        "conflicts": "Sukobi",
        "addSafe": "Dodaj sigurno",
        "replaceConflicts": "Zamijeni sukobe",
        "fullReplace": "Potpuna zamjena",
        "fullReplaceWarning": "Potpuna zamjena uklanja i zamjenjuje postojeće senzore.",
        "applyImport": "Primijeni uvoz",
        "noPreviewTitle": "Još nema pretpregleda uvoza",
        "noPreviewDescription": "Odaberite datoteku i provjerite je za pretpregled promjena.",
        "table": {
          "nameId": "Naziv / ID",
          "type": "Vrsta",
          "action": "Radnja",
          "reason": "Razlog"
        },
        "backup": {
          "title": "Sigurnosna kopija",
          "description": "Izvezite uparene RF senzore ili preuzmite dijagnostičku snimku."
        },
        "restore": {
          "title": "Vraćanje",
          "description": "Odaberite JSON datoteku senzora i provjerite je prije primjene promjena."
        },
        "noPreview": "Još nema pretpregleda uvoza."
      },
      "diagnostics": {
        "emptyTitle": "Dijagnostika nije učitana",
        "emptyDescription": "Upotrijebite osvježavanje ili preuzimanje za učitavanje najnovije dijagnostičke snimke.",
        "snapshotSummary": "Sažetak snimke",
        "snapshotDescription": "Okruženje Home Assistanta i ukupni brojevi snimke RF Bridgea.",
        "generated": "Generirano",
        "haVersion": "HA verzija",
        "python": "Python",
        "timeZone": "Vremenska zona",
        "totalSensors": "Ukupno senzora",
        "uniqueCodes": "Jedinstveni RF kodovi",
        "dominantCodes": {
          "title": "Dominantni RF kodovi"
        },
        "sensorSummary": "Sažetak dijagnostike senzora",
        "sensorSummaryDescription": "Upareni senzori s trenutnim skupinama upozorenja.",
        "anomalies": "Anomalije",
        "codeEvidence": "Dokaz koda",
        "sliceEmpty": "Prazan odsječak",
        "downloadTitle": "Preuzimanje / sirova dijagnostika",
        "downloadDescription": "Preuzmite snimku ili pregledajte sirovi sadržaj dijagnostike.",
        "downloadJson": "Preuzmi JSON dijagnostike",
        "rawJson": "Sirovi JSON dijagnostike",
        "snapshot": {
          "title": "Sažetak snimke"
        },
        "warnings": {
          "title": "Upozorenja senzora"
        },
        "dominantCodesDescription": "Najčešće opažani RF kodovi u trenutnoj dijagnostičkoj snimci.",
        "noDominantCodes": "Nema dominantnih RF kodova u ovoj snimci.",
        "showingTopCodes": "Prikazuju se najčešći RF kodovi.",
        "anomalyReview": {
          "title": "Pregled anomalija",
          "description": "Pregledajte RF kodove koji izgledaju povezani s uparenim senzorima, ali nisu pouzdani kodovi okidanja.",
          "empty": "Nema neriješenih RF anomalija.",
          "unresolved": "Neriješeno",
          "associated": "Povezano",
          "dismissed": "Odbačeno",
          "doesNotTrigger": "Ne okida alarm",
          "associateNonTriggering": "Poveži kao koji ne okida",
          "dismiss": "Odbaci",
          "restore": "Vrati",
          "unassociate": "Prekini povezanost",
          "markAsBattery": "Označi kao bateriju",
          "markAsTamper": "Označi kao sabotažu",
          "autoEvidenceNote": "Automatski dokazi samo označavaju moguće prateće kodove ili kodove stanja. Vrsta sabotaže ili stanja mora se potvrditi ručno ili izričitim dokazom uređaja. RF Bridge ne može otkriti slabu bateriju.",
          "seenInLastActivations": "Viđeno u {{count}} od zadnjih {{total}} prihvaćenih aktivacija",
          "seenInLastActivations_one": "Viđeno u {{count}} od zadnjih {{total}} prihvaćenih aktivacija",
          "seenInLastActivations_few": "Viđeno u {{count}} od zadnjih {{total}} prihvaćenih aktivacija"
        }
      },
      "detail": {
        "selectTitle": "Odaberite senzor",
        "selectDescription": "Odaberite senzor s popisa kako biste ga ovdje pregledali.",
        "summary": "Sažetak",
        "summaryDescription": "Upravljajte identitetom senzora i metapodacima nadjačavanja.",
        "name": "Naziv",
        "nameHelp": "Prikazani naziv u panelu",
        "userTypeOverride": "Nadjačavanje vrste korisnika",
        "userTypeOverrideHelp": "Neobavezno ručno nadjačavanje. Ostavite nepostavljeno za zadržavanje zaključenog ponašanja.",
        "useInferredType": "Koristi zaključenu vrstu",
        "sensorId": "ID senzora",
        "effectiveType": "Učinkovita vrsta",
        "userType": "Vrsta korisnika",
        "inherited": "Naslijeđeno",
        "inferredType": "Zaključena vrsta",
        "managedZone": "Upravljana zona",
        "managedOrigin": "Upravljano podrijetlo",
        "confidence": "Pouzdanost",
        "created": "Stvoreno",
        "saveChanges": "Spremi promjene",
        "resetChanges": "Poništi promjene",
        "alarmRouting": "Usmjeravanje alarma",
        "alarmRoutingDescription": "Kako alarmni cjevovod trenutno procjenjuje ovaj senzor.",
        "alarmState": "Stanje alarma",
        "currentArmMode": "Trenutni način naoružavanja",
        "triggerPathNow": "Trenutni put okidanja",
        "blockReason": "Razlog blokade",
        "noTriggerContext": "Nema aktivnog konteksta okidanja",
        "blocked": "Blokirano",
        "notBlocked": "Nije blokirano",
        "recognition": "Prepoznavanje",
        "recognitionDescription": "Trenutna ovlast okidanja i zdravlje prepoznavanja.",
        "recognitionMode": "Način prepoznavanja",
        "triggerGate": "Vrata okidanja",
        "totalAttempts": "Ukupno pokušaja",
        "recognizedBursts": "Prepoznati nizovi",
        "suppressionRatio": "Omjer potiskivanja",
        "lastSuppressedReason": "Zadnji razlog potiskivanja",
        "triggerCapableCodes": "Kodovi sposobni za okidanje",
        "triggerCapableHelp": "Kodovi kojima je dopušteno okidati ovaj senzor",
        "associatedOnlyCodes": "Samo povezani kodovi",
        "associatedOnlyHelp": "Kodovi u vlasništvu koji nisu početna uporišta okidanja",
        "stateLearning": "Učenje stanja",
        "stateLearningDescription": "Skupine stanja vrata, semantika i dokazi prijelaza.",
        "stateKind": "Vrsta stanja",
        "learningStatus": "Stanje učenja",
        "semanticMapping": "Semantičko mapiranje",
        "mappingReady": "Mapiranje spremno",
        "mappingSource": "Izvor mapiranja",
        "transitions": "Prijelazi",
        "longIdleResolutions": "Rješenja duge neaktivnosti",
        "bucketA": "Signal A",
        "bucketAHelp": "Trenutna skupina stanja A",
        "bucketB": "Signal B",
        "bucketBHelp": "Trenutna skupina stanja B",
        "seedBucketA": "Početna skupina A",
        "seedBucketAHelp": "Početne vrijednosti uparivanja strane A",
        "seedBucketB": "Početna skupina B",
        "seedBucketBHelp": "Početne vrijednosti uparivanja strane B",
        "noStateTitle": "Nema trajnog modela stanja",
        "noStateDescription": "Ovaj senzor trenutno ne izlaže trajni model stanja.",
        "diagnosticsSummary": "Sažetak dijagnostike",
        "diagnosticsSummaryDescription": "Jednostavan sažetak dubljih signala izvođenja. Potpuni prikazi nalaze se u Dijagnostici.",
        "anomaliesDetected": "Otkrivene anomalije",
        "recognitionSuppressions": "Potiskivanja prepoznavanja",
        "sliceEmptyCount": "Broj praznih odsječaka",
        "advancedDiagnostics": "Napredna dijagnostika",
        "availableInDiagnostics": "Dostupno u Dijagnostici",
        "viewDiagnostics": "Prikaži dijagnostiku",
        "codes": "Kodovi",
        "codesDescription": "Skupine kodova vlasništva i okidanja samo za čitanje.",
        "primarySignatureCodes": "Primarni / potpisni kodovi",
        "primarySignatureHelp": "Primarna uporišta vlasništva",
        "baseline": "Osnovica",
        "baselineHelp": "Kodovi osnovice u vlasništvu",
        "triggerCapable": "Sposoban za okidanje",
        "triggerCapableInitialHelp": "Početna uporišta okidanja",
        "secondaryAssociated": "Sekundarni / povezani",
        "secondaryAssociatedHelp": "Kodovi u vlasništvu koji ne okidaju",
        "editPairedCodes": "Uredi uparene kodove",
        "actionsDescription": "Sigurne, osjetljive i opasne operacije održavanja.",
        "safe": "Sigurno",
        "sensitive": "Osjetljivo",
        "dangerous": "Opasno",
        "saveNameType": "Spremi naziv/vrstu",
        "resetLearning": "Poništi učenje",
        "resetLearningAndOverride": "Poništi učenje i ukloni nadjačavanje",
        "deleteSensor": "Izbriši senzor",
        "openClosedOverride": "Nadjačavanje otvoreno / zatvoreno",
        "needsBothSides": "Prvo su potrebne obje strane vrata A i B",
        "mappingConfidence": "Pouzdanost {{confidence}} - {{reason}}",
        "unmapped": "nemapirano",
        "swap": "Zamijeni",
        "automatic": "Automatski",
        "lastSeen": "Zadnji put viđeno",
        "primaryCodes": "Primarni kodovi",
        "secondaryCodes": "Sekundarni kodovi",
        "acceptedValues": "Prihvaćene vrijednosti"
      },
      "codeList": {
        "none": "Nema",
        "codes": "Kodovi",
        "copied": "{{title}} kopirano"
      },
      "signature": {
        "title": "Uredi uparene kodove",
        "warning": "Promjene potpisa mogu prekinuti prepoznavanje, poništiti naučeno ponašanje i poslije možda zahtijevati poništavanje učenja.",
        "currentSignature": "Trenutni potpis",
        "currentBaseline": "Trenutna osnovica",
        "currentTriggerCodes": "Trenutni kodovi sposobni za okidanje",
        "proposedSignature": "Predloženi potpis",
        "added": "Dodano",
        "removed": "Uklonjeno",
        "validation": "Provjera",
        "valid": "Potpis izgleda valjano",
        "invalid": "Potpis ne smije biti prazan",
        "likelyConflicts": "Vjerojatni sukobi",
        "exact": "točno",
        "overlap": "preklapanje",
        "acknowledge": "Razumijem da ovo može prekinuti prepoznavanje",
        "typeUpdate": "Upišite UPDATE za nastavak",
        "saveCodes": "Spremi kodove",
        "discardConfirm": "Odbaciti nespremljene promjene potpisa?"
      },
      "time": {
        "never": "Nikad",
        "none": "Nema",
        "noRecentActivity": "Nema nedavne aktivnosti",
        "justNow": "Upravo sada",
        "secondsAgo": "prije {{count}} s",
        "secondsAgo_one": "prije {{count}} s",
        "secondsAgo_few": "prije {{count}} s",
        "minutesAgo": "prije {{count}} min",
        "minutesAgo_one": "prije {{count}} min",
        "minutesAgo_few": "prije {{count}} min",
        "hoursAgo": "prije {{count}} h",
        "hoursAgo_one": "prije {{count}} h",
        "hoursAgo_few": "prije {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Otvoreno/zatvoreno još nije poznato",
          "description": "Ovaj senzor još treba pregled prije nego RUBISE može potpuno razvrstati njegovu RF aktivnost.",
          "effect": "Senzor se možda prepoznaje, ali neko ponašanje možda još nije pouzdano.",
          "recommendedAction": "Otvorite Senzore i pregledajte mapiranje senzora."
        },
        "modeBlocked": {
          "label": "Blokirano načinom",
          "description": "Ovaj senzor ima aktivnost koja je blokirana za jedan ili više načina alarma.",
          "effect": "Aktivnost se može zanemariti u načinima u kojima senzoru nije dopušteno okidati.",
          "recommendedAction": "Pregledajte postavke načina senzora i dodjele zona."
        },
        "suppressed": {
          "label": "Potisnuto",
          "description": "Ovaj senzor ima aktivnost koju trenutno potiskuju sigurnosna pravila RF Bridgea.",
          "effect": "Potisnuta aktivnost neće biti promovirana kao pouzdan okidač.",
          "recommendedAction": "Otvorite Dijagnostiku i pregledajte nedavnu RF aktivnost prije promjene ponašanja."
        },
        "needsReview": {
          "label": "Treba pregled",
          "description": "Ovaj senzor ima naučeno ponašanje ili metapodatke koje treba provjeriti.",
          "effect": "RUBISE bi mogao nastaviti raditi, ali senzor možda nije optimalno razvrstan.",
          "recommendedAction": "Otvorite Senzore i potvrdite vrstu senzora, prostoriju i ponašanje okidanja."
        },
        "noTriggerAnchor": {
          "label": "Nema uporišta okidača",
          "description": "RUBISE nije utvrdio pouzdan RF kod sposoban za okidanje za ovaj senzor.",
          "effect": "Senzor možda neće moći okinuti alarm dok se ne nauči pouzdan kod.",
          "recommendedAction": "Okinite senzor uobičajeno ili ga ponovno uparite kako bi RUBISE mogao naučiti ispravan kod."
        },
        "common": {
          "whatItMeans": "Što to znači:",
          "effect": "Učinak:",
          "recommendedAction": "Što učiniti:"
        },
        "anomaly": {
          "label": "Anomalija",
          "description": "Ovaj senzor šalje RF kodove koji se ne podudaraju s njegovim uobičajenim naučenim ponašanjem.",
          "effect": "Neki kodovi mogu predstavljati sabotažu, vraćanje, stanje ili signale specifične za uređaj.",
          "recommendedAction": "Pregledajte Dijagnostiku i odlučite trebaju li dodatni kodovi ostati samo povezani ili biti promovirani nakon ponovljenih dokaza."
        },
        "override": {
          "label": "Nadjačavanje",
          "description": "Ovaj senzor ima ručne postavke koje nadjačavaju naučeno ponašanje RF Bridgea.",
          "effect": "Ručni odabiri imaju prednost pred automatskim učenjem.",
          "recommendedAction": "Pregledajte senzor ako nadjačavanje više nije potrebno."
        },
        "sliceEmpty": {
          "label": "Prazan odsječak",
          "description": "RUBISE nije mogao izvesti koristan odsječak aktivacije iz nedavne RF aktivnosti.",
          "effect": "Učenje i dijagnostika mogu imati manje dokaza za ovaj senzor.",
          "recommendedAction": "Ponovno okinite senzor i pregledajte Dijagnostiku ako upozorenje ostane."
        },
        "codeEvidence": {
          "label": "Dokaz koda",
          "description": "Ovaj senzor ima dokaz RF koda koji još nije dovoljno jak za automatsku promociju.",
          "effect": "RUBISE će kod držati oprezno dok ponovljena aktivnost ne potvrdi njegovu ulogu.",
          "recommendedAction": "Koristite senzor uobičajeno i procijenite treba li kod ostati samo povezan."
        }
      },
      "status": {
        "idle": "Mirovanje",
        "success": "Uspjeh",
        "failed": "Neuspjelo",
        "duplicate": "Duplikat",
        "latestOutcome": "Najnoviji ishod uparivanja",
        "warning": "Upozorenje",
        "review": "Treba pregled",
        "confirm": "Potvrdi"
      },
      "warningFilters": {
        "override": "Nadjačavanje",
        "mapping_pending": "Otvoreno/zatvoreno još nije poznato",
        "suppressed": "Potisnuto",
        "mode_blocked": "Blokirano načinom",
        "unresolved": "Neriješeno",
        "no_trigger_anchor": "Nema uporišta okidača",
        "anomaly": "Anomalija",
        "needs_review": "Treba pregled",
        "slice_empty": "Prazan odsječak",
        "code_evidence": "Dokaz koda"
      },
      "sort": {
        "name": "Naziv",
        "activity": "Aktivnost",
        "type": "Vrsta",
        "created": "Stvoreno"
      },
      "sensors": {
        "description": "Tražite, filtrirajte i pregledavajte uparene senzore.",
        "searchPlaceholder": "Traži naziv, ID ili kodove",
        "type": "Vrsta",
        "warning": "Upozorenje",
        "sort": "Sortiraj",
        "liveViewOpen": "Prikaz uživo otvoren",
        "resetFilters": "Poništi filtre",
        "filtersActive": "Filtri aktivni",
        "clearFilters": "Očisti filtre",
        "activeSearch": "Pretraga: {{value}}",
        "activeType": "Vrsta: {{value}}",
        "activeWarning": "Upozorenje: {{value}}",
        "noMatch": "Nijedan senzor ne odgovara trenutnim filtrima",
        "noMatchDescription": "Pokušajte očistiti pretragu ili filtre upozorenja.",
        "backToSensors": "Natrag na senzore",
        "empty": {
          "title": "Još nema uparenih RF senzora",
          "description": "Pokrenite uparivanje kako biste naučili novi RF senzor vrata, PIR, daljinski ili nepoznati senzor."
        },
        "details": {
          "triggerCapableCodes": "Kodovi sposobni za okidanje",
          "triggerCapableDescription": "Kodovi kojima se vjeruje da aktiviraju ovaj RF senzor.",
          "associatedCodes": "Povezani kodovi koji ne okidaju",
          "associatedDescription": "Kodovi povezani s ovim senzorom, poput sabotaže, nadzora, stanja ili nepoznatih sekundarnih signala. Oni ne okidaju alarm.",
          "unresolvedAnomalies": "Neriješene anomalije",
          "noAssociatedCodes": "Nema povezanih kodova koji ne okidaju.",
          "noUnresolvedAnomalies": "Nema neriješenih anomalija."
        },
        "lifecycleRemovedTitle": "Uklonjeni RF senzori",
        "lifecycleRemovedBody": "RF Bridge čuva ove zapise kako bi se mogli sigurno vratiti. Vraćeni senzori ostaju onemogućeni.",
        "lifecycleSuppressedTitle": "Potisnuti RF potpisi",
        "lifecycleSuppressedBody": "Zaboravite potisnuti potpis kako bi se isti RF uređaj mogao ponovno upariti."
      },
      "pairing": {
        "control": "Upravljanje uparivanjem",
        "controlDescription": "Pokrenite prozor uparivanja i pratite njegovo trenutno stanje.",
        "window": "Prozor uparivanja",
        "windowHelp": "Zadano je {{defaultSeconds}} s. Možete odabrati prozor po sesiji između {{minSeconds}} s i {{maxSeconds}} s.",
        "finalizing": "Završavanje - prihvaćanje kasnih nizova još {{seconds}} s",
        "active": "Uparivanje aktivno - preostalo {{remaining}} s od prozora od {{window}} s",
        "notRunYet": "Uparivanje još nije pokrenuto.",
        "manualAdd": "Ručno dodavanje senzora",
        "manualAddDescription": "Napredna zamjena samo za izravno dodavanje senzora iz poznatih kodova.",
        "optionalDisplayName": "Neobavezni prikazani naziv",
        "typeOverride": "Nadjačavanje vrste",
        "unknownUnset": "Nepoznato / nepostavljeno",
        "signatureCodes": "Potpisni kodovi",
        "signaturePlaceholder": "Jedan kod po retku ili odvojeni zarezom",
        "signatureHelp": "Dodajte samo potpisne kodove u vlasništvu. ID senzora generira se automatski.",
        "result": "Rezultat uparivanja",
        "resultDescription": "Najnoviji ishod uparivanja i skupine kodova u vlasništvu.",
        "diagnostics": "Dijagnostika uparivanja",
        "diagnosticsDescription": "Odabir pobjednika i sažetak profila uparivanja.",
        "summaryMode": "Način",
        "summaryWinnerReject": "Pobjednik / odbijen",
        "summaryCoverage": "Pokrivenost",
        "summaryMargin": "Margina",
        "stateAnchorPrimaryCodes": "Primarni kodovi uporišta stanja",
        "familyAuxiliaryCodes": "Pomoćni kodovi obitelji",
        "companionOnlyCodes": "Samo prateći kodovi",
        "rawPairingProfile": "Sirovi profil uparivanja",
        "lastCreated": "Zadnje uparivanje stvorilo je {{sensor}}",
        "lastDuplicate": "Zadnje uparivanje podudaralo se s postojećim senzorom.",
        "lastFailed": "Zadnje uparivanje nije uspjelo: {{reason}}",
        "pairedWithAuxiliary": "Upareno s pomoćnim kodovima",
        "pairedAsDoorFamilySensor": "Upareno kao senzor obitelji vrata",
        "pairedAsSimpleSensor": "Upareno kao jednostavan senzor",
        "matchedExistingSensor": "Podudarno s postojećim senzorom {{sensor}}",
        "failedGeneric": "Uparivanje nije uspjelo.",
        "openSensor": "Otvori senzor",
        "openExistingSensor": "Otvori postojeći senzor",
        "pairAnother": "Upari još jedan",
        "openDiagnostics": "Otvori dijagnostiku",
        "title": "Upari RF senzor",
        "description": "Otvorite privremeni prozor učenja i okinite jedan RF senzor.",
        "disabled": "Uparivanje nije dostupno dok je RF Bridge onemogućen.",
        "status": {
          "idle": "Mirovanje",
          "listening": "Slušanje",
          "success": "Uspjeh",
          "failed": "Neuspjelo",
          "duplicate": "Duplikat"
        },
        "profile": {
          "title": "Što uparujete?",
          "auto": {
            "label": "Automatski / pametno prepoznavanje",
            "description": "RUBISE analizira RF aktivnost i sam odlučuje o najboljem modelu senzora. Ovo je zadano i dobro radi za većinu senzora."
          },
          "doorContact": {
            "label": "Senzor vrata / kontakta",
            "description": "Koristite za senzore otvoreno/zatvoreno poput vrata, prozora, kapija, ladica ili kontaktnih senzora. RUBISE će zahtijevati dokaz oba stanja prije spremanja kao pouzdan senzor vrata."
          },
          "pirMotion": {
            "label": "PIR / senzor kretanja",
            "description": "Koristite za senzore kretanja. RUBISE očekuje ponovljenu aktivaciju u stilu kretanja bez trajnih stanja otvoreno/zatvoreno."
          },
          "remoteOther": {
            "label": "Daljinski / gumb / ostalo",
            "description": "Koristite za daljinske upravljače, tipke panike, zvona na vratima, jednokratne senzore ili nepoznate RF uređaje. RUBISE ovo neće tretirati kao senzor vrata/kontakta osim ako ga kasnije ne pregledate."
          }
        },
        "instructions": {
          "auto": "Koristite postojeću automatsku logiku uparivanja. Najbolje kada niste sigurni ili kada senzor ima neobično RF ponašanje.",
          "doorContact": "Za senzore vrata/kontakta tijekom uparivanja dovršite 3 puna ciklusa otvaranja/zatvaranja. Između svakog pokreta pričekajte 2 do 3 sekunde kako bi RUBISE jasno razdvojio stanja.\n\nPrimjer:\nOtvori -> čekaj 2-3 s -> Zatvori -> čekaj 2-3 s -> Otvori -> čekaj 2-3 s -> Zatvori -> čekaj 2-3 s -> Otvori -> čekaj 2-3 s -> Zatvori\n\nNe uparujte senzor vrata samo jednim pokretom. RUBISE treba oba stanja da bi ga sigurno koristio kao senzor vrata/kontakta.",
          "pirMotion": "Nekoliko puta okinite senzor kretanja tijekom uparivanja. Ako senzor ima stanku, pričekajte nekoliko sekundi između okidanja.",
          "remoteOther": "Koristite ovo za daljinske upravljače, gumbe, zvona na vratima, tipke panike ili RF uređaje koji ne predstavljaju trajno stanje otvoreno/zatvoreno."
        },
        "lastNeedsReview": "Zadnje uparivanje treba pregled: {{reason}}",
        "confirm": {
          "title": "Pronađen novi RF senzor",
          "detectedType": "Otkrivena vrsta",
          "expectedProfile": "Očekivani profil",
          "triggerCapableCodes": "Kodovi sposobni za okidanje",
          "nonTriggeringCodes": "Samo povezani kodovi / kodovi koji ne okidaju",
          "stateMapping": "Mapiranje stanja otvoreno/zatvoreno",
          "warnings": "Upozorenja"
        },
        "review": {
          "title": "Uparivanje treba pregled"
        },
        "validation": {
          "autoMode": "Automatski način zadržao je postojeće ponašanje uparivanja.",
          "guidedConfirmRequired": "Pregledajte otkriveni RF senzor prije spremanja.",
          "doorTwoStateConfirmed": "Uparivanje vrata/kontakta pronašlo je pouzdan dokaz za oba stanja.",
          "pirStatelessTriggerConfirmed": "Uparivanje u stilu kretanja pronašlo je pouzdan dokaz okidanja.",
          "remoteStatelessTriggerConfirmed": "Uparivanje daljinskog/gumba pronašlo je pouzdan dokaz okidanja.",
          "doorMissingSecondState": "Uparivanje vrata nepotpuno. RUBISE je otkrio samo jedno pouzdano stanje vrata, pa nije spremljen kao pouzdan senzor vrata/kontakta.",
          "doorSemanticMappingAmbiguous": "Mapiranje stanja vrata je dvosmisleno. Potvrdite strane otvoreno/zatvoreno prije nego mu povjerujete kao senzoru vrata/kontakta.",
          "doorSecondSideOnlyAnomaly": "Druga strana vrata pojavila se samo kao anomalija ili dokaz koji ne okida.",
          "doorNoTriggerAnchor": "Uparivanje vrata nije pronašlo kod uporišta sposoban za okidanje.",
          "pirLooksTwoState": "Ovo više liči na senzor vrata/kontakta nego na PIR senzor kretanja.",
          "pirNoReliableTrigger": "Uparivanje PIR-a nije pronašlo pouzdan kod okidanja.",
          "remoteLooksTwoState": "Ovo više liči na senzor vrata/kontakta nego na daljinski/gumb uređaj.",
          "ownerConflict": "Uparivanje je pronašlo kodove za koje se čini da pripadaju drugom senzoru.",
          "duplicateSensor": "Uparivanje se podudaralo s postojećim senzorom.",
          "notEnoughEvidence": "Uparivanje nije prikupilo dovoljno pouzdanih RF dokaza."
        },
        "actions": {
          "tryAgain": "Pokušaj uparivanje ponovno",
          "saveAsUnknown": "Spremi kao nepoznat senzor / senzor bez stanja",
          "saveForReview": "Spremi samo za pregled",
          "confirmSave": "Potvrdi spremanje",
          "saveAsPirAnyway": "Ipak spremi kao PIR",
          "saveAsRemoteAnyway": "Ipak spremi kao daljinski/gumb"
        },
        "lastPendingConfirmation": "Zadnje uparivanje spremno je za potvrdu: {{reason}}",
        "sharedCodesWarning": "Koristi ga i drugi senzor: {{codes}}. Ovi kodovi nikad ne okidaju ovaj senzor.",
        "openSettings": "Otvori RF postavke",
        "signalsHeard": "Primljeni signali: {{count}}",
        "failure": {
          "noSignal": "RUBISE nije primio nijedan signal. Provjerite je li RF modul na mreži, približite senzor i pokušajte ponovno.",
          "tooFew": "RUBISE nije primio dovoljno jasnih signala. Aktivirajte senzor 3 ili 4 puta u razmaku od nekoliko sekundi i pokušajte ponovno."
        },
        "doorNow": {
          "question": "Jesu li vrata trenutačno otvorena ili zatvorena?",
          "help": "Tako RUBISE zna koji signal znači otvoreno pa zatvaranje vrata nikada neće izgledati kao otvaranje.",
          "notSure": "Nisam siguran/na",
          "savedOpen": "Spremljeno: vrata su otvorena.",
          "savedClosed": "Spremljeno: vrata su zatvorena."
        }
      },
      "actions": {
        "startPairing": "Pokreni uparivanje",
        "openSensors": "Otvori senzore",
        "openImportExport": "Otvori uvoz / izvoz",
        "openDiagnostics": "Otvori dijagnostiku",
        "openLiveView": "Otvori prikaz uživo",
        "openSystemSettings": "Otvori postavke RF Bridgea",
        "openDiagnosticsFiltered": "Otvori Dijagnostiku",
        "openSensorsFiltered": "Otvori Senzore",
        "openSensor": "Otvori senzor",
        "dismissAllAnomalies": "Odbaci sve anomalije",
        "openSettings": "Otvori postavke"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Izloži binarne senzore RF Bridgea",
          "description": "Stvorite entitete binary_sensor Home Assistanta za integrirane senzore RF Bridgea. Isključite ako želite da RUBISE samo interno upravlja RF senzorima.",
          "warningDuplicateAvoidance": "RF Bridge senzorima i dalje se upravlja na kartici RF Bridge u oba slučaja. Onemogućite izlaganje kako biste izbjegli duple retke binary_sensor u Home Assistantu."
        },
        "title": "Postavke RF Bridgea",
        "status": {
          "title": "Stanje izvođenja",
          "description": "Stanje samo za čitanje za integrirano izvođenje, slanje vanjskih događaja kompatibilnosti, uparene senzore i zadržane nizove."
        },
        "runtime": {
          "title": "Izvođenje i vanjske integracije",
          "description": "Upravljajte integriranim ulazom, slanjem vanjskih događaja kompatibilnosti i neobaveznim entitetima Home Assistanta."
        },
        "pairing": {
          "description": "Podesite prozor učenja, sigurnosno razdoblje za kasne nizove i kapacitet dijagnostičkih nizova.",
          "title": "Uparivanje i zadržavanje"
        },
        "description": "Podesite integrirani RF ulaz, slanje vanjskih događaja kompatibilnosti, prozore uparivanja i zadržani kapacitet dijagnostike."
      },
      "disabled": {
        "title": "RF Bridge je onemogućen",
        "description": "Spremljeni RF senzori i dijagnostika ostaju dostupni. Uparivanje i prihvat uživo zahtijevaju omogućavanje integriranog izvođenja RF Bridgea."
      },
      "codeKinds": {
        "batteryLow": "Slaba baterija",
        "tamper": "Sabotaža",
        "supervision": "Nadzor",
        "status": "Kod stanja",
        "unknownSecondary": "Nepoznat sekundarni kod",
        "other": "Ostali kod",
        "associated": "Povezani kod",
        "trigger": "Kod okidanja",
        "unknownCompanion": "Nepoznat prateći kod",
        "possibleCompanion": "Mogući prateći kod",
        "possibleStatusCompanion": "Mogući kod stanja / prateći kod",
        "possibleBatteryStatusCompanion": "Moguća prateća baterija/stanje",
        "possibleTamperStatusCompanion": "Moguća prateća sabotaža/stanje"
      },
      "help": {
        "actions": {
          "openPairing": "Otvori Uparivanje",
          "openSensors": "Otvori Senzore",
          "openDiagnostics": "Otvori Dijagnostiku",
          "openSystem": "Otvori postavke Sustava",
          "openImportExport": "Otvori Uvoz / Izvoz"
        },
        "registry": {
          "services": "Usluge RF Bridgea",
          "sensorTypes": "Vrste upravljanih RF senzora",
          "compatibilityEvents": "Neobavezni događaji kompatibilnosti",
          "anomalyActions": "Dostupne radnje pregleda anomalija",
          "pairingProfiles": "Profili uparivanja podržani ovom verzijom",
          "warningCategories": "Kategorije dijagnostičkih upozorenja"
        },
        "sections": {
          "setup": {
            "title": "Početno postavljanje",
            "points": {
              "1": "Povežite i provjerite prijemnik ili ESPHome most u Home Assistantu.",
              "2": "Omogućite Integrirani RF Bridge u postavkama Sustava.",
              "3": "Odaberite treba li tijekom migracije obrađivati samostalne događaje kompatibilnosti.",
              "4": "Izbjegavajte izvođenje dupliciranih mjerodavnih cjevovoda koji isti okvir prihvaćaju dvaput.",
              "5": "Otvorite Dijagnostiku i potvrdite da opažanja stižu prije početka uparivanja."
            },
            "summary": "Omogućite jedno mjerodavno izvođenje i provjerite čist RF prijem.",
            "intro": "Počnite s hardverskim prijemom, zatim omogućite integriranog upravitelja i tek nakon toga uparite alarmne senzore."
          },
          "pairing": {
            "title": "Vodič za uparivanje",
            "points": {
              "1": "Kontakt vrata: počnite zatvoreno, pokrenite uparivanje kontakta vrata, zatim ga nekoliko puta otvorite i zatvorite.",
              "2": "PIR: pustite da se smiri, pokrenite uparivanje PIR kretanja, zatim izazovite nekoliko odvojenih aktivacija kretanja.",
              "3": "Daljinski: pokrenite uparivanje Daljinski / Ostalo i višekratno pritisnite samo željeni gumb.",
              "4": "Prije potvrde pregledajte primarne okidačke kodove i sekundarne dokaze/dokaze stanja.",
              "5": "Duplikat potpisa se odbija jer jedan RF identitet ne može sigurno pripadati dvama zapisima.",
              "6": "Ako je snimka bučna ili dvosmislena, otkažite i ponovite umjesto prisiljavanja mapiranja."
            },
            "summary": "Snimite namjerne, ponovljene fizičke radnje unutar ograničenog prozora uparivanja.",
            "intro": "Uparujte jedan po jedan uređaj u mirnom RF okruženju i koristite odgovarajući profil."
          },
          "troubleshooting": {
            "title": "Rješavanje problema",
            "summary": "Pronađite kvarove redom provjeravajući prijenos, vlasništvo, učenje i pravila.",
            "points": {
              "1": "Nema aktivnosti: provjerite napajanje prijemnika, zapisnike, frekvenciju, podršku protokola, antenu i konfiguraciju prihvata.",
              "2": "Uparivanje ništa ne nalazi: približite se, povećajte broj namjernih ponavljanja i smanjite RF promet u blizini.",
              "3": "Duplikat odbijen: pronađite postojećeg vlasnika umjesto stvaranja drugog zapisa.",
              "4": "Prepoznato, ali nema alarma: provjerite ovlast okidanja, stanje omogućenosti senzora, zonu, način i trenutno stanje alarma.",
              "5": "Pogrešno stanje otvoreno/zatvoreno: ponovite čisto smjerno testiranje i pregledajte dokaze mapiranja.",
              "6": "Previše anomalija: prije ručnog razvrstavanja kodova provjerite šum prijemnika i položaj hardvera."
            },
            "intro": "Počnite od prijemnika i krećite se naprijed kroz cjevovod umjesto mijenjanja nekoliko postavki odjednom."
          },
          "esphome": {
            "title": "Odnos s ESPHomeom",
            "points": {
              "1": "Koristite dokumentiranu RUBISE uslugu RF prihvata ili podržani most događaja.",
              "2": "Tajne držite u konfiguraciji ESPHomea/Home Assistanta, nikad u RF dijagnostici ili izvozima.",
              "3": "Provjerite generirani ESPHome YAML prije flashanja i testirajte prijem prije omogućavanja alarmnih zona."
            },
            "summary": "ESPHome može prenositi RF opažanja; RUBISE ostaje autoritet za prepoznavanje.",
            "intro": "ESPHome prijemnik može izložiti snimljene podatke Home Assistantu i RUBISE-u bez donošenja odluka o alarmu."
          },
          "what": {
            "title": "Što radi RF Bridge",
            "summary": "Povežite uobičajene senzore od 433 MHz s RUBISE-ovim upravljanim alarmnim cjevovodom.",
            "points": {
              "1": "Koristite ga za kompatibilne kontakte vrata, PIR senzore kretanja, daljinske upravljače i slične jednosmjerne RF uređaje.",
              "2": "RF je često neautentificiran i jednosmjeran. Tretirajte ga kao alarmni ulaz, a ne kao dokaz identiteta.",
              "3": "RF Bridge ne zamjenjuje korisnike, zone, načine, Upravitelja senzora niti stroj stanja alarma."
            },
            "intro": "Integrirani RF Bridge prima radijska opažanja, grupira nizove, prepoznaje uparene uređaje i šalje normalizirane aktivnosti senzora."
          },
          "sensorManagement": {
            "title": "Upravljanje RF senzorima",
            "points": {
              "1": "Zapis uparenog RF senzora sprema metapodatke prepoznavanja i učenja.",
              "2": "Zapis Upravitelja senzora kontrolira naziv, vrstu, stanje omogućenosti, zonu i ponašanje alarma.",
              "3": "Neobavezni binary_sensor Home Assistanta je prikladna projekcija, a ne izvor istine za RF.",
              "4": "Brisanje ili onemogućavanje jednog sloja ne znači da su uklonjeni i svi ostali slojevi."
            },
            "summary": "Znajte razliku između uparenih RF zapisa, upravljanih senzora i HA entiteta.",
            "intro": "Registar RF Bridgea posjeduje radijski identitet; Upravitelj senzora posjeduje konfiguraciju okrenutu alarmu."
          },
          "edgeCases": {
            "title": "Važni granični slučajevi",
            "points": {
              "1": "Jedna fizička radnja obično stvara mnogo dupliciranih okvira; potiskivanje nizova je očekivano.",
              "2": "Okviri baterije ili nadzora mogu stići bez radnje korisnika.",
              "3": "Izgubljen okvir zatvaranja može ostaviti projicirano stanje kontakta zastarjelim do sljedećeg opažanja.",
              "4": "Dva uređaja s preklapajućim identifikatorima ne smiju dobiti sukobljeno vlasništvo.",
              "5": "Ometanje, ponavljanje, smetnje ili prazna baterija mogu spriječiti pouzdan prijem."
            },
            "intro": "Jednostavni RF uređaji imaju stvarna ograničenja koja konfiguracija ne može u potpunosti ukloniti.",
            "summary": "Planirajte duplicirane okvire, poruke baterije, smetnje i nesigurnost stanja kod jednosmjernih uređaja."
          },
          "security": {
            "title": "Sigurnost i privatnost",
            "points": {
              "1": "Ne koristite RF daljinski ili senzor kao jedini čimbenik identiteta za osjetljivu autorizaciju razoružavanja.",
              "2": "Koristite PIN, oznaku ili druge upravljane vjerodajnice kroz RUBISE-ov uobičajeni cjevovod autorizacije.",
              "3": "Nikad ne objavljujte sirove RF kodove, vjerodajnice, PIN-ove ili potpise kućanstva na snimkama zaslona ili javnim zapisnicima.",
              "4": "Ograničite izloženost događaja kompatibilnosti i zaštitite Home Assistant, MQTT, ESPHome i mrežni pristup.",
              "5": "Držite testiranu sigurnosnu kopiju i pregledajte neobičnu RF aktivnost prije nego povjerujete novim mapiranjima."
            },
            "intro": "Većina jeftinih senzora od 433 MHz ne pruža jaku autentifikaciju niti povjerljivost.",
            "summary": "Tretirajte RF kao uočljiv ulaz koji se može ponoviti i držite osjetljive dokaze izvan uobičajenog sučelja."
          },
          "frequency": {
            "title": "Kompatibilnost 433 MHz",
            "summary": "Sama frekvencija ne jamči kompatibilnost protokola.",
            "points": {
              "1": "Potvrdite frekvenciju uređaja i lokalne radijske propise prije kupnje hardvera.",
              "2": "Šifrirani, proizvodi s promjenjivim kodom, dvosmjerni ili vlasnički proizvodi možda se ne mogu naučiti.",
              "3": "Domet ovisi o antenama, zidovima, smetnjama, baterijama i položaju prijemnika."
            },
            "intro": "Prijemnik mora podržavati modulaciju i protokol koje proizvodi fizički senzor."
          },
          "zonesModes": {
            "title": "Zone i načini naoružavanja",
            "points": {
              "1": "Nakon uparivanja dodijelite upravljani senzor željenoj zoni.",
              "2": "Namjerno uključite ili isključite tu zonu u svakom načinu naoružavanja.",
              "3": "Koristite aktivnost uživo i kontrolirani test naoružavanja za provjeru cijelog puta."
            },
            "summary": "Prvo se događa prepoznavanje; trenutno pravilo alarma odlučuje o posljedici.",
            "intro": "Valjana RF aktivacija može biti namjerno blokirana konfiguracijom zone i načina."
          },
          "architecture": {
            "title": "Kako podaci stižu do RUBISE-a",
            "intro": "RUBISE odvaja radijski prijenos od prepoznavanja i autorizacije alarma.",
            "points": {
              "1": "Prijemnik snima okvir, a pouzdana integracija prosljeđuje normalizirano opažanje.",
              "2": "RF Bridge grupira ponovljene okvire u nizove i povezuje ih s uparenim senzorom koji mu pripada.",
              "3": "Prepoznati događaj ulazi u Upravitelja senzora, gdje se primjenjuju pravila zone i načina.",
              "4": "Sirovi RF okviri ne smiju izravno pozivati prijelaze alarma niti zaobilaziti cjevovod upravljanih senzora."
            },
            "summary": "Prijemnik do ESPHomea ili integracije, zatim prepoznavanje, Upravitelj senzora i alarmna logika."
          },
          "testing": {
            "title": "Kontrolni popis za sigurno testiranje",
            "points": {
              "1": "Neka alarm ostane razoružan i potvrdite da prijemnik vidi fizički uređaj.",
              "2": "Uparite jedan uređaj i provjerite njegov naziv, vrstu i vlasništvo nad potpisom.",
              "3": "Koristite aktivnost uživo za testiranje svakog namjeravanog stanja ili aktivacije kretanja.",
              "4": "Potvrdite da prateći promet/promet stanja nije označen kao sposoban za okidanje.",
              "5": "Dodijelite ispravnu zonu i provjerite uključenost u namjeravani način naoružavanja.",
              "6": "Pokrenite kontrolirani test naoružavanja uz spremnu ovlaštenu metodu razoružavanja."
            },
            "intro": "Uspješno radijsko snimanje samo po sebi nije cjeloviti test alarma.",
            "summary": "Provjerite prijem, prepoznavanje, pravila i ponašanje alarma sloj po sloj."
          },
          "diagnostics": {
            "title": "Dijagnostika i upozorenja",
            "points": {
              "1": "„Otvoreno/zatvoreno još nije poznato” i nepostojanje uporišta okidača upućuju na nepotpuno učenje.",
              "2": "Blokirano načinom znači da je prepoznavanje uspjelo, ali je pravilo alarma spriječilo okidanje.",
              "3": "Potisnuto obično upućuje na duplicirani niz ili prateći promet koji ne okida.",
              "4": "Treba pregled, anomalija i dokazi koda zahtijevaju namjerno ljudsko tumačenje.",
              "5": "Preuzmite dijagnostiku za podršku, ali datoteku tretirajte kao osjetljive metapodatke kućanstva."
            },
            "summary": "Čitajte dokaze, potiskivanje i prepreke pravila bez izlaganja sirovih signala kućanstva.",
            "intro": "Dijagnostika objašnjava kvalitetu prepoznavanja i zašto je opažanje postalo ili nije postalo aktivacija."
          },
          "sensorBehavior": {
            "title": "Ponašanje senzora i učenje",
            "points": {
              "1": "Primarni kodovi određuju dokaz aktivacije naučen tijekom namjernog uparivanja.",
              "2": "Sekundarni kodovi mogu predstavljati bateriju, sabotažu, nadzor, stanje ili nepoznati prateći promet.",
              "3": "Učenje se poboljšava čistim ponovljenim opažanjima u stvarnim uvjetima.",
              "4": "Poništite učenje samo kada su dokazi zastarjeli ili namjerna promjena hardvera to zahtijeva."
            },
            "summary": "Ponovljena opažanja odvajaju dokaz okidanja od prometa baterije, sabotaže i nadzora.",
            "intro": "Mnogi RF senzori šalju nekoliko povezanih kodova; ne bi svaki vlastiti kod trebao aktivirati alarm."
          },
          "doorMapping": {
            "title": "Mapiranje otvorenih i zatvorenih vrata",
            "summary": "Stanje vrata treba pouzdan smjerni dokaz.",
            "points": {
              "1": "Tijekom uparivanja koristite namjerne cikluse otvaranja i zatvaranja i izbjegavajte pomicanje drugih RF uređaja.",
              "2": "„Otvoreno/zatvoreno još nije poznato” znači da RUBISE prepoznaje senzor, ali ne zna koji signal znači otvoreno.",
              "3": "Ne prisiljavajte ručno mapiranje stanja iz jednog opažanja.",
              "4": "Testirajte oba prijelaza u aktivnosti uživo prije nego se oslonite na povijest otvoreno/zatvoreno."
            },
            "intro": "Upareni kontakt može se prepoznati prije nego RUBISE pouzdano zna koje opažanje znači otvoreno ili zatvoreno."
          },
          "importExport": {
            "title": "Uvoz, izvoz i oporavak",
            "summary": "Provjerite promjene registra prije njihove primjene.",
            "points": {
              "1": "Izvezite prije većeg održavanja RF registra.",
              "2": "Provjerite uvoz i pregledajte sigurne, duplicirane i sukobljene potpise.",
              "3": "Dodaj-sigurno je konzervativna zadana vrijednost; zamijeni-sukobe i potpuna zamjena zahtijevaju namjeran pregled.",
              "4": "Uvozi ne zamjenjuju kontrolirani fizički test nakon vraćanja."
            },
            "intro": "Izvozi čuvaju konfiguraciju uparenih senzora za migraciju i oporavak; uvozi se mogu sukobiti s trenutnim vlasništvom."
          },
          "binarySensors": {
            "title": "Neobavezni binarni senzori Home Assistanta",
            "points": {
              "1": "Ovi entiteti zrcale stanje upravljanih RF senzora i neobavezni su.",
              "2": "Njihovo isključivanje ne onemogućuje RUBISE-ovo unutarnje RF prepoznavanje.",
              "3": "Ne vraćajte projicirani entitet natrag u RUBISE kao dupli alarmni izvor."
            },
            "intro": "RUBISE može stvoriti HA entitete binary_sensor za integrirane RF senzore.",
            "summary": "Izložite prepoznata stanja za nadzorne ploče i automatizacije bez stvaranja drugog puta alarma."
          },
          "triggerAuthority": {
            "title": "Vlasništvo naspram ovlasti okidanja",
            "points": {
              "1": "Uparivanje dokazuje da kodovi pripadaju jednom zapisu RF senzora.",
              "2": "Kodovi sposobni za okidanje uži su podskup podržan dokazom aktivacije.",
              "3": "Pratećim kodovima koji ne okidaju može se ažurirati dijagnostika bez slanja aktivacije.",
              "4": "Stanje omogućenosti senzora, uključenost zone, način naoružavanja, zaobilaženja i stanje alarma i dalje vrijede."
            },
            "summary": "Prepoznat kod nije automatski dopušten za okidanje.",
            "intro": "Povezanost ne daje ovlast okidanja. RUBISE zahtijeva izričit naučeni dokaz okidanja i uobičajeno pravilo alarma."
          },
          "compatibility": {
            "title": "Vanjski događaji kompatibilnosti",
            "summary": "Objavite provjerenu integriranu RF aktivnost za automatizacije i druge integracije.",
            "points": {
              "1": "Omogućite slanje samo kada pouzdana automatizacija ili integracija treba javni ugovor događaja.",
              "2": "Nazivi događaja ostaju stabilni: rf_bridge_burst, rf_bridge_frame, sensor, battery i rezultati uparivanja.",
              "3": "Svaki poslani događaj nosi oznake integriranog podrijetla i normalizirana polja.",
              "4": "RF vrijednosti i identifikatore senzora tretirajte kao privatnu telemetriju kućanstva."
            },
            "intro": "Vanjski događaji kompatibilnosti neobavezni su događaji samo za izlaz. RUBISE nikad ne tretira izvana pokrenute događaje rf_bridge_* kao RF ulaz."
          },
          "advanced": {
            "title": "Napredni način i referenca usluga",
            "points": {
              "1": "Koristite usluge za kontrolirani prihvat, uparivanje, izvoz/uvoz, najavu pokretanja i poništavanje učenja.",
              "2": "Pozivi usluga i dalje provjeravaju sadržaje i prolaze kroz upravitelja RF Bridgea.",
              "3": "Izbjegavajte ručno uređivanje potpisa osim ako niste snimili i provjerili fizičko ponašanje."
            },
            "summary": "Koristite alate niske razine samo kada uobičajeni vođeni tijek rada nije dovoljan.",
            "intro": "Napredni način otkriva dokaze i kontrole održavanja; ne ublažava sigurnosna pravila alarma."
          },
          "anomalies": {
            "points": {
              "1": "Povežite samo dobro shvaćene dokaze sabotaže, nadzora ili stanja.",
              "2": "Odbacivanje skriva pregledanu anomaliju; ne čini kod sposobnim za okidanje.",
              "3": "Prekinite povezanost koda kada kasniji dokazi pokažu da ne pripada senzoru.",
              "4": "Ponovite kontrolirano testiranje nakon svake promjene modela."
            },
            "intro": "Anomalije su opažanja koja se još ne uklapaju pouzdano u naučeni model.",
            "summary": "Razvrstajte ili odbacite dokaze bez slučajnog promoviranja u okidač alarma.",
            "title": "Pregled anomalija"
          }
        },
        "backToOverview": "Natrag na pregled",
        "context": {
          "what": {
            "title": "Novi ste u RF Bridgeu?",
            "description": "Pregledajte arhitekturu, početno postavljanje i sigurnosne granice prije uparivanja."
          },
          "openGuide": "Otvori povezani vodič",
          "diagnostics": {
            "title": "Pretvorite upozorenja u sigurne radnje",
            "description": "Koristite dokaze i pregled anomalija bez promoviranja nesigurnih RF kodova."
          },
          "pairing": {
            "title": "Uparujte s namjernim testnim slijedom",
            "description": "Pogledajte korake uparivanja specifične za senzor, očekivana snimanja i rukovanje duplikatima."
          },
          "sensorManagement": {
            "title": "Razumijte vlasništvo i ovlast okidanja",
            "description": "Saznajte kako se razlikuju upareni zapisi, upravljani senzori, zone, načini i neobavezni HA entiteti."
          },
          "importExport": {
            "title": "Napravite sigurnosnu kopiju bez uvoza nesigurnih sukoba",
            "description": "Pregledajte provjeru, strategije spajanja i što RF izvoz sadrži."
          },
          "settings": {
            "title": "Podesite integrirano izvođenje",
            "description": "Omogućite RF obradu, događaje kompatibilnosti, entitete Home Assistanta i zadržavanje uparivanja iz ovog namjenskog prikaza postavki."
          }
        },
        "safetyTitle": "Sigurnosna granica",
        "snapshot": {
          "paired": "Upareni RF senzori",
          "binarySensors": "HA binarni senzori",
          "runtime": "Integrirano izvođenje",
          "compatEvents": "Slanje naslijeđenih događaja",
          "bursts": "Spremljeni dijagnostički nizovi",
          "externalEvents": "Kompatibilnost samostalnih događaja"
        },
        "jumpLabel": "Idi na odjeljak pomoći RF Bridgea",
        "title": "Vodič za postavljanje i sigurnost RF Bridgea",
        "snapshotTitle": "Snimka trenutne instalacije",
        "snapshotUnavailable": "Snimka RF Bridgea uživo nedostupna",
        "loadFailed": "Prikaz Pomoći nije se mogao učitati.",
        "snapshotUnavailableHelp": "Vodič ostaje dostupan. Metapodaci izvođenja nisu se mogli učitati i nijedno RF ponašanje nije promijenjeno.",
        "snapshotDescription": "Brojevi i prekidači iz trenutnog registra RF Bridgea sigurni za privatnost. Sirovi RF kodovi nikad se ovdje ne prikazuju.",
        "failureIsolation": "Uparivanje, prepoznavanje i rad alarma RF Bridgea nisu pogođeni. Ponovno pokušajte vodič ili nastavite koristiti ostale kartice.",
        "description": "Saznajte kako uređaji od 433 MHz stižu do RUBISE-a, kako sigurno upariti senzore, protumačiti dijagnostiku i testirati bez slabljenja zaštite alarma.",
        "safetySummary": "Sirovi RF okviri ne smiju zaobići upravitelja uparivanja i prepoznavanja RF Bridgea. Uparivanje utvrđuje vlasništvo; uobičajene provjere Upravitelja senzora, zone, načina i alarma i dalje odlučuju može li događaj okinuti alarm.",
        "loading": "Učitavanje vodiča za RF Bridge...",
        "eventsOutputOnly": "Ovi su događaji samo odlazni. RUBISE ne reagira na rf_bridge_* događaje koje pokreću drugi sustavi.",
        "eventField": "Polje",
        "eventFieldType": "Vrsta",
        "eventFieldRequired": "Obavezno"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Jedan od ovih RF kodova već pripada drugom senzoru, pa nije spremljen. Otvorite taj senzor ili ponovno uparite."
      }
    },
    "esphome": {
      "title": "ESPHome upravitelj",
      "yamlBuilder": "YAML graditelj",
      "devices": "Upravljani uređaji",
      "managedDevices": "Upravljani ESPHome uređaji",
      "discoveryResults": "Rezultati otkrivanja",
      "relay": "Relej",
      "stateChecker": "Provjera stanja",
      "alarmPanel": "Alarmni panel",
      "manager": {
        "intro": "Dodajte ESPHome uređaje koji su već povezani s Home Assistantom, dodijelite im ulogu u RUBISE Home Alarmu i pregledajte usluge specifične za ulogu generirane za njih.",
        "discoveryHint": "Otkrivanje je opcionalno. Otkriveni uređaji nikad se ne upravljaju dok ih ne dodate.",
        "discovering": "Otkrivanje...",
        "discover": "Otkrij ESPHome",
        "reloadBridge": "Ponovno učitaj most",
        "addManually": "Dodaj ručno",
        "noManagedDevices": "Još nema upravljanih ESPHome uređaja. Koristite otkrivanje ili ručno dodajte uređaj.",
        "discoveryIntro": "ESPHome uređaji otkrivaju se iz registara uređaja/entiteta Home Assistanta. Zaključivanje uloge je konzervativno; pregledajte ili nadjačajte ulogu prije spremanja.",
        "noDiscoveryResults": "Nisu pronađeni ESPHome uređaji. Uređaj i dalje možete dodati ručno koristeći njegov ESPHome prefiks čvora/usluge.",
        "availableEntities": "Dostupni entiteti",
        "alreadyManaged": "Već upravljano",
        "addDevice": "Dodaj upravljani ESPHome uređaj",
        "editDevice": "Uredi upravljani ESPHome uređaj",
        "fingerprint": {
          "actions": {
            "diagnostics": "Dijagnostika",
            "refresh": "Osvježi stanje",
            "openBuilder": "Otvori graditelj firmwarea",
            "openStage2": "Otvori firmware faze 2",
            "reviewUnprotected": "Pregledaj nezaštićeni način"
          },
          "permission": {
            "enabled": "Omogućeno",
            "disabled": "Onemogućeno",
            "unknown": "Nije provjereno"
          },
          "registration": {
            "ready": "Registrirano",
            "unknown": "Nije provjereno",
            "pending": "Registracija na čekanju"
          },
          "labels": {
            "readinessReason": "Spremnost",
            "actionRegistration": "Potrebne radnje",
            "haPermission": "HA dozvola za radnje",
            "lastManifest": "Zadnji manifest firmwarea"
          },
          "stage": "faza {{stage}}",
          "grow": {
            "ready": "Inicijalizirano",
            "unknown": "Nije provjereno",
            "failed": "Inicijalizacija nije uspjela"
          },
          "methods": {
            "unknown": "Nije prijavljeno",
            "enhanced_github": "Pojačano GitHub",
            "native_two_flash": "Izvorno s dva flashanja",
            "unprotected_native": "Nezaštićeno izvorno",
            "enhanced_local_copy": "Pojačano lokalna kopija"
          },
          "notObserved": "Nije uočeno",
          "readiness": {
            "unknown": "Spremnost nepoznata"
          },
          "refreshing": "Osvježavanje stanja otiska prsta…",
          "statusRefreshed": "Spremnost otiska prsta osvježena.",
          "title": "Sigurnost i spremnost otiska prsta",
          "openingBuilder": "Otvaranje povezane definicije firmwarea…",
          "statusRefreshFailed": "Spremnost otiska prsta nije se mogla osvježiti.",
          "builderUnavailable": "Ovom čitaču nije povezana točna definicija YAML graditelja.",
          "help": "ESPHome upravitelj upravlja firmwareom i fizičkom sigurnošću modula. Upravljanje vjerodajnicama upravlja povezivanjima korisnika i upisom."
        },
        "modern": {
          "notLinked": "Nije povezano",
          "relayTransport": {
            "healthy": "Ispravno",
            "disconnected": "Prekinuta veza",
            "unknown": "Nije uočena nikakva sonda",
            "transport_unconfirmed": "Prijenos nepotvrđen",
            "application_error": "Ruta Home Alarma nedostupna"
          },
          "groups": {
            "credential_reader": "Čitači vjerodajnica",
            "relay": "Releji",
            "alarm_panel": "Alarmni paneli",
            "other": "Ostali uređaji",
            "state_checker": "Provjere stanja"
          },
          "availability": {
            "online": "Na mreži",
            "unavailable": "Nedostupno",
            "waiting": "Čeka se"
          },
          "actions": {
            "details": "Pojedinosti",
            "copy": "Kopiraj",
            "testReader": "Testiraj čitač",
            "more": "Više radnji",
            "toggle": "Omogući ili onemogući {{name}}"
          },
          "sections": {
            "removed": "Uklonjeni uređaji",
            "suppressed": "Potisnuta otkrivanja"
          },
          "discovery": {
            "reachable": "Dostupno",
            "unknownRole": "Uloga nepoznata",
            "prefixConflict": "Sukob prefiksa",
            "noLiveEntities": "Nema entiteta uživo",
            "addressConflict": "Sukob HA adrese",
            "resolveFirst": "Prvo riješite u HA",
            "cleanupCandidate": "Kandidat za HA čišćenje",
            "identityChanged": "Identitet čvora promijenjen",
            "conflictHelp": "RUBISE ga neće automatski ponovno povezati. Prvo riješite sukobljeni ESPHome unos u Home Assistantu."
          },
          "drawer": {
            "overview": "Pregled",
            "diagnostics": "Dijagnostika",
            "entities": "Entiteti",
            "services": "Usluge",
            "navigation": "Pojedinosti uređaja"
          },
          "labels": {
            "role": "Uloga",
            "state": "Stanje",
            "origin": "Podrijetlo",
            "availability": "Dostupnost",
            "entities": "Entiteti",
            "services": "Usluge",
            "node": "ESPHome čvor",
            "lastEvent": "Zadnji događaj",
            "lastProbe": "Zadnja sonda",
            "haDevice": "Uređaj Home Assistanta",
            "capabilities": "Mogućnosti",
            "profile": "Profil uloge",
            "probeResult": "Rezultat sonde",
            "readerChannel": "Kanal čitača",
            "relayTransport": "Prijenos releja",
            "credentialClass": "Klasa vjerodajnice",
            "inputs": "Ulazi vjerodajnica",
            "lastActivity": "Zadnja sigurna aktivnost",
            "lastProbeSuccess": "Zadnja uspješna sonda",
            "bootAnnouncement": "Najava pokretanja",
            "transport": "Prijenos Native API",
            "synchronization": "Sinkronizacija stanja",
            "pendingReboot": "Razlog ponovnog pokretanja na čekanju",
            "recoveryLevel": "Razina povratnog odgađanja oporavka"
          },
          "manual": "Ručno",
          "deviceCountOne": "1 uređaj",
          "deviceCount": "Uređaja: {{count}}",
          "deviceCount_one": "Uređaj: {{count}}",
          "deviceCount_few": "Uređaja: {{count}}",
          "unknownNode": "Nepoznat čvor",
          "outgoingServices": "Home Assistant prema ESPHomeu",
          "navigation": "Prikazi ESPHome upravitelja",
          "incomingServices": "ESPHome prema Home Alarmu",
          "health": {
            "online": "Povezano s Home Assistantom.",
            "fingerprintReady": "Čitač otiska prsta je spreman.",
            "disabled": "Uređaj je onemogućen u RUBISE-u.",
            "waiting": "Čeka se stanje povezanog entiteta.",
            "fingerprintAction": "Sigurnost otiska prsta treba pažnju.",
            "firmwareAction": "Firmware otiska prsta treba pažnju.",
            "unavailable": "Nijedan povezani entitet trenutno nije dostupan."
          },
          "subtitle": "Upravljanih uređaja: {{count}}",
          "subtitle_one": "Upravljani uređaj: {{count}}",
          "subtitle_few": "Upravljana uređaja: {{count}}",
          "copied": "Kopirano u međuspremnik.",
          "sectionHelp": {
            "removed": "Isključeno iz otkrivanja.",
            "discovered": "Kandidati pronađeni u Home Assistantu.",
            "suppressed": "Automatsko ponovno otkrivanje je blokirano."
          },
          "entitySummary": "Povezanih entiteta Home Assistanta: {{count}}",
          "entitySummary_one": "Povezan entitet Home Assistanta: {{count}}",
          "entitySummary_few": "Povezana entiteta Home Assistanta: {{count}}",
          "notObserved": "Nije uočeno od ponovnog pokretanja",
          "noEntities": "Nijedan entitet Home Assistanta nije povezan.",
          "serviceCount": "Dolazno: {{incoming}} · odlazno: {{outgoing}}",
          "copyFailed": "Kopiranje u međuspremnik nije uspjelo.",
          "noOutgoingServices": "Nema odlaznih usluga za ovu ulogu.",
          "noIncomingServices": "Nema dolaznih usluga za ovu ulogu.",
          "noFingerprint": "Ovaj čitač ne oglašava mogućnost otiska prsta.",
          "noReaderDiagnostics": "Za ovu ulogu uređaja nije dostupna dijagnostika specifična za čitač.",
          "bootAnnouncement": {
            "pending": "Na čekanju",
            "received": "Primljeno"
          },
          "synchronization": {
            "pending": "Na čekanju",
            "ready": "Spremno",
            "unavailable": "Nedostupno",
            "unknown": "Nije uočeno"
          },
          "transportHealthySyncUnavailable": "Prijenos je ispravan, sinkronizacija stanja nedostupna.",
          "form": {
            "role": "Uloga",
            "chooseRole": "Odaberi ulogu",
            "deviceLabel": "Oznaka uređaja",
            "haDeviceId": "HA ID uređaja",
            "noBuilderLink": "Nema veze s graditeljem",
            "bridgeBehavior": "Ponašanje mosta",
            "credentialReader": "Čitač vjerodajnica",
            "entityIds": "ID-ovi povezanih entiteta",
            "suggestedRole": "Predložena uloga: {{role}}.",
            "node": "ESPHome čvor / prefiks usluge",
            "builderModule": "Povezani modul YAML graditelja",
            "deviceLabelHelp": "Prijateljski naziv prikazan samo u Home Alarmu.",
            "roleRequired": "Prije spremanja odaberite ulogu upravljanog uređaja.",
            "nodeHelp": "Koristi se za izradu naziva usluga poput node_alarm_state_update.",
            "roleHelp": "Određuje generirani profil dolaznih i odlaznih usluga.",
            "haDeviceIdHelp": "Neobavezni ID uređaja iz registra. Otkrivanje ga automatski popunjava kada je dostupan.",
            "entityIdsHelp": "Neobavezni entiteti odvojeni zarezom koji se koriste za kontekst i buduće zaključivanje mogućnosti.",
            "builderModuleHelp": "Samo neobavezan odnos. YAML graditelja i upravljanje uređajem uživo ostaju neovisni.",
            "bridgeBehaviorHelp": "Dolazne ESPHome usluge naoružavanja i razoružavanja koriste uobičajeni put alarma Home Assistanta s dostavljenim kodom ili PIN-om. Nikad ne zaobilaze provjere PIN-a ili zaključavanja."
          },
          "purge": {
            "title": "Trajno ukloni {{name}}",
            "resetSecurity": "Poništi sigurnost modula",
            "keepSecurityHelp": "Bez ovog poništavanja modul ostaje zaključan. RUBISE čuva njegovu lozinku, pa se modul može ponovno dodati.",
            "deleteSlot": "Izbriši jedan utor predloška",
            "deleteAll": "Izbriši sve predloške otisaka prstiju",
            "warning": "Trajno izbrišite ovu ESPHome konfiguraciju. Vjerodajnice otisaka prstiju za ovu inkarnaciju opozivaju se odmah. Čišćenje hardvera izvodi se sada kada je moguće, a za točno umirovljeni uređaj ostaje na čekanju kada je izvan mreže."
          },
          "confirm": {
            "restore": "Vratiti {{name}}?",
            "rediscovery": "Dopustiti ponovno otkrivanje uređaja {{name}}?",
            "remove": "Ukloniti {{name}} iz ESPHome upravitelja? Njegove RUBISE usluge i izvedena ovlast vjerodajnica bit će opozvane, ali povijest se čuva i uređaj se može vratiti onemogućen."
          },
          "feedback": {
            "reloaded": "ESPHome most ponovno učitan.",
            "purged": "Upravljani ESPHome uređaj trajno uklonjen.",
            "enabled": "Uređaj omogućen i most ponovno učitan.",
            "disabled": "Uređaj onemogućen i most ponovno učitan.",
            "rediscoveryAllowed": "Automatsko ponovno otkrivanje ponovno je dopušteno.",
            "saved": "Upravljani ESPHome uređaj spremljen i most ponovno učitan.",
            "discoveryFound": "Otkrivanjem je pronađeno kandidata za ESPHome uređaje: {{count}}.",
            "discoveryFound_one": "Otkrivanjem je pronađen kandidat za ESPHome uređaj: {{count}}.",
            "discoveryFound_few": "Otkrivanjem su pronađena kandidata za ESPHome uređaje: {{count}}.",
            "excluded": "Upravljani ESPHome uređaj isključen i most ponovno učitan.",
            "restored": "Upravljani ESPHome uređaj vraćen u onemogućenom stanju.",
            "operationFailed": "Operacija ESPHome upravitelja nije dovršena. Osvježite stanje uređaja prije ponovnog pokušaja.",
            "partialFailure": "Konfiguracija je spremljena, ali naknadna operacija je još na čekanju ili nije uspjela. Pregledajte stanje uređaja i pokušajte ponovno."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA dozvola za radnje",
            "expectedFirmware": "Očekivani firmware",
            "observedFirmware": "Uočeni firmware",
            "connection": "Određena veza",
            "connectionEvidence": "Dokaz veze",
            "lastIngressResult": "Zadnji rezultat ulaza",
            "actionRegistered": "RF radnja registrirana",
            "lastIngress": "Zadnji prihvaćeni RF ulaz",
            "ingressCounts": "Ulaz primljen / prihvaćen / odbijen"
          },
          "actions": {
            "regenerateV3": "Generiraj novi firmware",
            "openBuilder": "Otvori graditelj firmwarea releja"
          },
          "health": {
            "applicationError": "Povratni put Native API-ja radi, ali je ruta integriranog RF-a nedostupna.",
            "firmwareUpdateRequired": "Firmware ovog uređaja prestar je za ovu verziju RUBISE-a, pa ništa što šalje ne stiže."
          }
        }
      },
      "help": {
        "title": "Pomoć",
        "required": "Obavezno",
        "optional": "Neobavezno",
        "sensitive": "Osjetljivo",
        "copyExample": "Kopiraj primjer",
        "builder": {
          "title": "YAML graditelj",
          "description": "YAML graditelj stvara podržanu početnu konfiguraciju i ugovor usluga za odabranu ploču, zaslon i RUBISE ulogu.",
          "limit": "Nije ESPHome Dashboard, kompajler niti flasher. Provjerite generirani YAML u svojoj ESPHome instalaciji, držite tajne u ESPHome tajnama, kompilirajte ga i testirajte pravi hardver prije nego se oslonite na njega.",
          "supportedRoles": "Podržane uloge",
          "supportedBoards": "Podržane unaprijed postavljene ploče",
          "generatorVersion": "Verzija ugovora generatora",
          "guideline": "Generirani YAML tretirajte kao radni primjer, a ne jedini podržani dizajn. Vrijednost ESPHome upravitelja su njegovi protokoli: usluge temeljene na ulogama preko izvornog API-ja, otkrivanje prema potpisu usluge, sinkronizacija stanja i pravila, provjere veze i RUBISE-ova sigurnost naredbi. Prilagođeni ili ručno pisani YAML koji implementira iste usluge podržan je na isti način."
        },
        "roles": {
          "title": "Upravljane uloge",
          "state_checker": {
            "title": "Provjera stanja",
            "description": "Zaslon ili LED uređaj stanja koji prima ažuriranja stanja alarma, okidanja, senzora, uparivanja i SOS-a. Home Assistant ostaje mjerodavan."
          },
          "relay": {
            "title": "RF prijemni most",
            "description": "Prima sirovu ili normaliziranu RF aktivnost senzora i prosljeđuje je u RUBISE. Ova uloga nije generički kontroler fizičke sirene, bljeskalice ili izlaznog releja."
          },
          "alarm_panel": {
            "description": "Uređaj s tipkovnicom/zaslonom koji prima ažuriranja stanja i pravila uživo te traži namjere naoružavanja, razoružavanja, vjerodajnica, uparivanja i hitne namjere kroz RUBISE-ov uobičajeni sigurnosni cjevovod.",
            "title": "Alarmni panel"
          }
        },
        "copySuccess": "Primjer kopiran.",
        "direction": {
          "deviceToRubise": "Uređaj prema RUBISE-u",
          "rubiseToDevice": "RUBISE prema uređaju"
        },
        "manager": {
          "title": "Upravljani uređaji",
          "description": "Upravljani uređaji povezuju ESPHome čvor već registriran u Home Assistantu s RUBISE ulogom. Uloga određuje koje usluge s opsegom čvora RUBISE registrira i poziva.",
          "discovery": "Otkrivanje samo predlaže kandidate. Pregledajte prefiks čvora i ulogu prije dodavanja uređaja; zaključivanje uloge namjerno je konzervativno. Ponovno učitajte most nakon promjene prilagođenih YAML usluga."
        },
        "troubleshooting": {
          "title": "Rješavanje problema",
          "item2": "Nema ažuriranja stanja: pošaljite status_ping, potvrdite da je uređaj omogućen i na mreži, zatim pregledajte zapisnike ESPHomea i Home Assistanta.",
          "item3": "Naredba odbijena: pročitajte command_result; provjerite stanje alarma, dostupnost načina, pravilo PIN-a, dozvole i zaključavanje.",
          "item1": "Nedostaju usluge: provjerite prefiks čvora, ulogu, generirane API usluge, ponovno učitavanje mosta i dozvolu radnji Home Assistanta.",
          "item4": "RF aktivnost zanemarena: potvrdite ulogu RF prijemnika i pošaljite valjane sirove okvire ili potpun normalizirani događaj senzora.",
          "item7": "Primjer iz Pomoći je zastario: koristite točan popis usluga u izvođenju prikazan ovdje i prijavite verziju sheme uz sigurnu dijagnostiku.",
          "item6": "Generirani YAML se više ne provjerava: usporedite promjene izdanja ESPHomea i ponovno generirajte, zatim ponovno pokrenite ESPHome provjeru i kompilaciju.",
          "item5": "Zaslon ili tipkovnica ponaša se pogrešno: usporedite generiranu ploču, zaslon, rotaciju, dimenzije, pinove i postavke matrice dodira/tipki sa stvarnim hardverom."
        },
        "openBuilder": "Otvori YAML graditelj",
        "availableRoles": "Dostupno za uloge",
        "limitations": {
          "title": "Trenutna ograničenja",
          "item1": "ESPHome upravitelj ne kompilira, ne flashira, ne ažurira niti oporavlja ESPHome firmware.",
          "item3": "Uloga RF prijemnika ne pruža generički ugovor fizičkog izlaznog releja alarma.",
          "item2": "Otkrivanje uloga i zaključivanje hardvera su prijedlozi, a ne dokaz ožičenja ili mogućnosti.",
          "item4": "Prilagođeni YAML i komponente trećih strana ostaju odgovornost administratora i mogu se mijenjati između izdanja ESPHomea.",
          "item5": "Prihvaćanje usluge potvrđuje da je RUBISE obradio zahtjev; ne dokazuje da su fizički zaslon, zujalica, čitač ili relej ispravno djelovali.",
          "item6": "fingerprint_delete_all može biti deklariran u generiranom YAML-u Alarmnog panela kao lokalna kuka za kompatibilnost, ali ga RUBISE trenutno ne poziva kroz ugovor upravljanog izvođenja."
        },
        "testing": {
          "title": "Sigurni tijek testiranja",
          "step1": "Održavajte radni put oporavka i napravite sigurnosnu kopiju postavljenog YAML-a.",
          "step4": "Koristite status_ping i pregledajte vraćeno stanje prije testiranja kontrola.",
          "step2": "Provjerite i kompilirajte prije flashanja; upozorenja nisu dokaz o hardveru.",
          "step3": "Potvrdite Wi-Fi, izvorni API, šifriranje, OTA i vremensku sinkronizaciju.",
          "step5": "Testirajte jednu ovlaštenu radnju odjednom dok je alarm razoružan i nijedan događaj nije aktivan.",
          "step6": "Provjerite command_result, Povijest, ponašanje zaključavanja PIN-a, ponašanje ponovnog povezivanja i fizičke ulaze na stvarnom uređaju."
        },
        "filterRole": "Filtriraj usluge po ulozi",
        "setup": {
          "title": "Potpuni vodič za postavljanje",
          "step1": "Instalirajte ESPHome i dodajte ESPHome integraciju u Home Assistant.",
          "step4": "Provjerite i kompilirajte YAML u svojoj ESPHome instalaciji prije flashanja uređaja.",
          "step2": "Stvorite modul YAML graditelja, odaberite ulogu i podržani hardver, zatim generirajte YAML.",
          "step3": "Pregledajte zamjene, pinove, ožičenje zaslona, API šifriranje, OTA autentifikaciju i Wi-Fi tajne.",
          "step7": "Ponovno učitajte ESPHome most i potvrdite da očekivane usluge s opsegom čvora postoje u Home Assistant Developer Tools.",
          "step5": "Dodajte uređaj u Home Assistant i omogućite Allow the device to perform Home Assistant actions kada poziva RUBISE usluge.",
          "step6": "Otvorite Upravljane uređaje, otkrijte ili dodajte čvor, provjerite njegov prefiks usluge i dodijelite odgovarajuću ulogu.",
          "step8": "Prvo testirajte sinkronizaciju stanja, zatim testirajte naredbe uz razoružan alarm i uobičajenu ovlaštenu vjerodajnicu."
        },
        "serviceReference": {
          "title": "Potpuna referenca usluga",
          "description": "Usluge imaju opseg ESPHome čvora. Zamijenite <NODE> podešenim prefiksom usluge. Usluge uređaj-prema-RUBISE-u registrira RUBISE; usluge RUBISE-prema-uređaju mora deklarirati YAML uređaja."
        },
        "filterDirection": "Filtriraj usluge po smjeru",
        "pinPolicies": "Pravila PIN-a vanjskih platformi",
        "copyError": "Primjer nije mogao biti kopiran.",
        "custom": {
          "title": "Promjena generiranog ili prilagođenog YAML-a",
          "warning": "Ponovno generirajte u zasebnu datoteku i usporedite promjene prije zamjene postavljenog YAML-a. Ponovno provjerite i kompilirajte nakon svake promjene verzije ESPHomea, ploče, frameworka, pina, komponente ili sheme usluge.",
          "description": "Potičemo vas da prilagodite generirani YAML ili napišete vlastiti za druge ploče, zaslone, tipkovnice, rasporede ili dodatne senzore. Prefiks čvora, ključeve usluga, nazive polja i vrste polja držite usklađenima s ovom referencom izvođenja: na to se RUBISE oslanja. Zadržite ili ponovno implementirajte generiranu logiku oporavka i zaštite otiska prsta kada ga prepisujete."
        },
        "noFields": "Ova usluga nema polja sadržaja.",
        "sync": {
          "title": "Sinkronizacija stanja, pravila i rezultata",
          "authority": "Zahtjevi za naoružavanje i razoružavanje ulaze u uobičajeni RUBISE put naredbi. Dozvole PIN-a, zaključavanje, dostupnost načina, pravila okinutog stanja i globalna zaštita stanja naoružavanja provode se prije nego uređaj primi rezultat naredbe.",
          "description": "Ping stanja uređaja traži od RUBISE-a da vrati trenutno stanje alarma i, za Alarmne panele, trenutno pravilo naredbi/PIN-a. Ažuriranja Provjere stanja i Alarmnog panela nose snimke pozadinskog sustava umjesto stvaranja drugog stroja stanja alarma."
        },
        "contract": {
          "device_policy_sync": "Šalje trenutne zahtjeve za PIN i pravilo vanjske platforme Alarmnom panelu.",
          "state_sync": "Traži snimku stanja pozadinskog sustava uživo; Alarmni paneli također primaju sinkronizaciju pravila naredbi.",
          "intent_pipeline": "Usmjerava namjeru tipkovnice, vjerodajnice, uparivanja, SOS-a ili prisile u odgovarajući RUBISE tijek rada.",
          "sensor_pipeline": "Usmjerava valjane sirove RF okvire ili normaliziranu aktivnost senzora kroz odgovarajući RUBISE cjevovod senzora.",
          "device_feedback": "Vraća rezultat naredbe pozadinskog sustava kako bi uređaj mogao prikazati povratnu informaciju o prihvaćanju, odbijanju, zaključavanju ili pogrešci.",
          "event_or_state_update": "Šalje uređaju događaj ili snimku stanja koju jamči pozadinski sustav. Neuspjela isporuka ne mijenja stanje alarma.",
          "pairing_event": "Objavljuje signal uparivanja za podešeni RUBISE tijek uparivanja; ne stvara izravno alarmni senzor.",
          "command_result": "Pokreće uobičajeni RUBISE cjevovod alarmnih naredbi i vraća strukturirani rezultat naredbe izvornom upravljanom uređaju kada je podržano."
        },
        "unavailable": "ESPHome pomoć privremeno je nedostupna. Upravljani uređaji i YAML graditelj ostaju dostupni.",
        "nativeApiNotice": "RUBISE ESPHome moduli koriste izvorni ESPHome API Home Assistanta. MQTT nije potreban za ove ugovore upravljanih usluga.",
        "description": "Postavite ESPHome uređaje za RUBISE, razumijte svaku upravljanu ulogu i koristite potpunu referencu usluga izvornog API-ja.",
        "acceptedValues": "Prihvaćene vrijednosti"
      },
      "gpioPlanner": {
        "resolve": "Riješi sukobe / Ponovno primijeni preporuke",
        "planning": "Planiranje…",
        "applied": "Plan GPIO-a bez sukoba je primijenjen.",
        "insufficient": "Odabrani moduli trebaju više GPIO-a; pregledajte prijavljene dodjele.",
        "capacity": "Nema preostalog sigurnog GPIO-a za {roles}. Onemogućite modul, smanjite veličinu tipkovnice ili podesite veću ploču u nastavku.",
        "risky": "Rizični pinovi: {details}.",
        "unverified": "Neprovjereni pinovi ploče: {details}.",
        "extendedTitle": "Koristim ploču s dodatnim GPIO-ima",
        "extendedHelp": "Dopušta ručni unos GPIO0–GPIO99 izvan odabranog klasičnog ESP32 profila. Ne dopušta dupliciranje ožičenja izvan sabirnice niti poznate električki nevaljane dodjele.",
        "auto": "Automatski odabrano",
        "custom": "Prilagođena dodjela",
        "shared": "{source}; dijeljena linija sabirnice {bus}.",
        "displayEnable": "Omogući zaslon",
        "displayHelp": "Onemogućite ovo za panele samo s gumbima, samo s vjerodajnicama ili bez zaslona.",
        "ledEnable": "Omogući LED statusa",
        "ledHelp": "Onemogućite ovo kada panel nema zasebni ili RGB pokazivač stanja.",
        "addButton": "Dodaj fizički gumb",
        "buttonLimit": "Do osam gumba. Svako dovršeno držanje izvršava točno jednu radnju trajanja pri otpuštanju.",
        "press": "Pritisak (kraći od 3 sekunde)",
        "hold3": "Držanje 3–5 sekundi",
        "hold5": "Držanje 5–10 sekundi",
        "hold10": "Držanje 10 sekundi ili dulje",
        "moveUp": "Pomakni gumb gore",
        "moveDown": "Pomakni gumb dolje",
        "removeButton": "Ukloni gumb"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "reset": "Reset / RST",
          "clockHelp": "Obavezni RC522 SPI clock.",
          "mosiHelp": "Izlaz kontrolera prema čitaču.",
          "misoHelp": "Izlaz čitača prema kontroleru.",
          "resetHelp": "Neobavezno. IRQ se obično ostavlja nepovezan.",
          "csHelp": "Pin RC522 označen SDA je SPI chip select, a ne I²C SDA.",
          "cs": "Chip select / SDA"
        },
        "enable": "Omogući RC522 RFID/NFC čitač",
        "spi": {
          "title": "RC522 SPI sabirnica",
          "useBoardDefaults": "Koristi preporučene SPI pinove za ovu ploču",
          "custom": "Prilagođeni SPI način: Clock, MOSI i MISO moraju biti odabrani.",
          "resolved": "Određeno iz odabrane ploče: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Ova prilagođena ploča nema poznatih SPI zadanih vrijednosti. Isključite zadane vrijednosti ploče i odaberite sva tri SPI pina."
        },
        "powerWarning": "RC522 napajajte samo s 3,3 V. Spajanje na 5 V može oštetiti čitač.",
        "description": "RC522 zahtijeva potpunu SPI sabirnicu. Clock, MOSI i MISO prema zadanim postavkama dolaze iz odabranog profila ploče."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopirano",
          "copyYaml": "Kopiraj YAML",
          "copyKey": "Kopiraj ključ",
          "download": "Preuzmi",
          "title": "Generirani YAML",
          "downloadStageOne": "Preuzmi Fazu 1",
          "downloadStageTwo": "Preuzmi Fazu 2",
          "copyStageOne": "Kopiraj YAML Faze 1",
          "copyStageTwo": "Kopiraj YAML Faze 2",
          "stageOneTitle": "Faza 1: promijenite lozinku modula",
          "savedApiKey": "Spremljeni ključ šifriranja API-ja za ovaj YAML",
          "stageTwoTitle": "Faza 2: ponovno se povežite s novom lozinkom",
          "stageTwoLocked": "Potvrdite dovršetak Faze 1 kako biste prikazali i omogućili Fazu 2.",
          "stageOneAck": "Uspješno sam flashao Fazu 1 i generiranu lozinku imam pri ruci.",
          "savedApiKeyHelp": "Ovaj ključ sprema se s ovim modulom graditelja i ponovno koristi kada se ovaj YAML ponovno generira.",
          "stageTwoHelp": "Flashajte ovu datoteku drugu. Koristi istu generiranu lozinku i ne pokušava novu promjenu.",
          "stageOneHelp": "Prvo flashajte ovu datoteku. Povezuje se s trenutnom ili tvorničkom lozinkom i zapisuje novu generiranu lozinku."
        },
        "localTo": "u",
        "consider": "Razmotrite:",
        "meta": {
          "noManualFiles": "Bez ručnih datoteka",
          "oneFlash": "1 flashanje firmwarea",
          "passwordBinding": "Povezivanje lozinke",
          "twoFlashes": "2 flashanja firmwarea",
          "stockEsphome": "Izvorna ESPHome komponenta",
          "manualCopy": "Ručno kopiranje komponente",
          "offlineCompile": "Izvan mreže nakon lokalne kopije",
          "noModuleIdentity": "Bez provjere identiteta modula",
          "firstCompileInternet": "Internet za prvu kompilaciju",
          "enhanced": "Povezivanje lozinke i adrese"
        },
        "default": "Preporučena zadana vrijednost",
        "title": "Sigurnost modula otiska prsta",
        "methods": {
          "native": {
            "title": "Izvorna ESPHome zaštita s dva flashanja",
            "risk": "Oba flashanja su obavezna. Gubitak generirane lozinke ili preskakanje Faze 2 može ostaviti modul nedostupnim.",
            "body": "Koristi izvorni ESPHome. Faza 1 mijenja lozinku modula; Faza 2 ponovno se povezuje s istom lozinkom i uklanja uputu za promjenu lozinke."
          },
          "unprotected": {
            "title": "Nezaštićeni izvorni način kompatibilnosti",
            "body": "Koristi izvorni rad otiska prsta zasnovan na utorima s jednim flashanjem i bez vanjske komponente.",
            "risk": "Uspješna komunikacija ne identificira izvorni fizički modul. Kompatibilna zamjena s podudarnim upisanim utorima može biti prihvaćena."
          },
          "github": {
            "title": "Pojačana zaštita iz fiksiranog izdanja na GitHubu",
            "risk": "Prva kompilacija treba pristup GitHubu. Izdanje je fiksirano i mijenja se samo kada namjerno odaberete noviju verziju.",
            "body": "Zalijepite jedan YAML i flashajte jednom. ESPHome preuzima RUBISE-ovu samostalnu komponentu otiska prsta iz nepromjenjivog izdanja. Nakon povezivanja RUBISE postavlja i provjerava nasumičnu lozinku i adresu modula."
          },
          "local": {
            "title": "Pojačana zaštita iz lokalne kopije komponente",
            "risk": "Lokalnu kopiju morate držati potpunom i ručno je ažurirati pri odabiru novijeg protokola komponente.",
            "body": "Koristi istu pojačanu komponentu bez ovisnosti o mrežnoj kompilaciji nakon što ručno kopirate pet datoteka komponente u mapu components ESPHomea."
          }
        },
        "localFiles": "Odredište mora sadržavati točno:",
        "localIntro": "Kopirajte izdanje samo s komponentom ili kopirajte",
        "nativeWarning": "Dovršite Fazu 1 prije Faze 2. Obje generirane datoteke dijele jednu lozinku. Pohranite je na sigurno; RUBISE je nikad ne ispisuje u dijagnostici."
      },
      "builder": {
        "addModule": "Dodaj modul/uređaj",
        "addModuleHeading": "Dodaj ESPHome modul",
        "cancel": "Odustani",
        "close": "Zatvori",
        "configureRc522": "Podesi RC522",
        "copied": "Kopirano!",
        "copySecrets": "Kopiraj secrets.yaml",
        "currentGenerator": "Trenutni generator",
        "definitionValid": "Definicija valjana",
        "definitionValidWarnings": "Definicija valjana uz upozorenja",
        "delete": "Izbriši",
        "deleteConfirm": "Izbrisati {{name}}?",
        "downloadSecrets": "Preuzmi secrets.yaml",
        "duplicate": "Dupliciraj",
        "edit": "Uredi",
        "editModule": "Uredi ESPHome modul",
        "empty": "Još nema hardverskih modula. Dodajte modul Relej, Provjera stanja, Alarmni panel ili Čitač vjerodajnica kako biste generirali prvi ESPHome YAML.",
        "expandedHint": "Prošireni prikaz trenutnog pretpregleda ožičenja.",
        "generate": "Generiraj",
        "generatedSecrets": "Generirani secrets.yaml",
        "generatedSecretsHelp": "Ova datoteka sadrži obične vrijednosti za nazive tajni na koje upućuje glavni YAML. Stavite ove unose u ESPHomeov secrets.yaml ili ih spojite u postojeću datoteku.",
        "intro": "Izgradite hardverski YAML za Home Alarm iz spremljenih definicija modula. Generiranje za Relej, Provjeru stanja, Alarmni panel i Čitač vjerodajnica dijeli ovaj tijek graditelja.",
        "moduleDeleted": "Modul izbrisan.",
        "moduleLabel": "Oznaka modula",
        "moduleLabelHelp": "Spremljeni naziv graditelja prikazan u ovom panelu; također zadaje zadane vrijednosti prijateljskog naziva, slug-a i naziva tajni.",
        "moduleType": "Vrsta modula",
        "moduleTypeHelp": "Odaberite hardversku ulogu. Relej, Provjera stanja, Alarmni panel i Čitač vjerodajnica koriste isti tijek graditelja, ali izlažu samo odgovarajuće kontrole.",
        "needsConfiguration": "Treba konfiguraciju",
        "noYamlUntilValid": "YAML se ne prikazuje dok provjera ne prođe. ESPHome kompilacija i dalje se odvija izvan Home Assistanta.",
        "notValidated": "Nije provjereno",
        "save": "Spremi",
        "saving": "Spremanje…",
        "scaffold": "Kostur",
        "scaffoldOnly": "Generiranje YAML-a za ovu vrstu u verziji v1 samo je kostur.",
        "toolbarHint": "Ovaj graditelj provjerava konfiguraciju i generiranu strukturu, ali ne kompilira ESPHome unutar Home Assistanta.",
        "validate": "Provjeri",
        "validationBlocked": "Provjera definicije blokirala je generiranje.",
        "validationPassed": "Provjera definicije je prošla. Provjera ESPHome CLI-jem i kompilacija zasebne su provjere.",
        "validationWarnings": "Provjera definicije prošla je uz upozorenja. Provjera ESPHome CLI-jem i kompilacija zasebne su provjere.",
        "wiringPreview": "Pretpregled ožičenja",
        "zoomTip": "Savjet: zumiranje preglednika ili zumiranje prstima ovdje dobro radi za pregled uskih detalja usmjeravanja.",
        "guidelineTitle": "Generirani YAML je polazište",
        "guidelineNotice": "Radi kako je generiran, ali tretirajte ga kao smjernicu i prilagodite vlastitom hardveru i potrebama. Prava vrijednost je u protokolima ESPHome upravitelja: pronalazi svaki ESPHome uređaj koji zadržava prefiks čvora i nazive usluga i polja svoje uloge, održava ga usklađenim s alarmom, provjerava njegovu vezu i propušta njegove naredbe kroz RUBISE-ove uobičajene sigurnosne provjere. Pomoć navodi svaku uslugu."
      },
      "ui": {
        "actionButtons": "Radne tipke",
        "activeBuzzer": "Aktivno zujalo",
        "activeBuzzerSounder": "Aktivno zujalo / zvučna signalizacija",
        "advanced": "Napredno",
        "advancedPathBoardsNotListed": "Napredni put za ploče koje nisu navedene iznad. Unesite točan ID ESPHome ploče.",
        "alarmPanelWiringGuide": "Vodič za ožičenje alarmne ploče",
        "alarmPanelWiringPreview": "Pregled ožičenja alarmne ploče",
        "allListedLevelsEmittedExactly": "Sve navedene razine ispisuju se točno onako kako su odabrane. NONE isključuje zapise firmvera; DEBUG, VERBOSE i VERY_VERBOSE dodatno uključuju UART serijsko zapisivanje na 115200 baud.",
        "allowedControlledBenchSetupBut": "Dopušteno za kontrolirano ispitivanje, ali se izričito ne preporučuje jer se bilo tko u dometu može spojiti na rezervnu pristupnu točku dok je aktivna.",
        "allowedControlledBenchSetupBut2": "Dopušteno za kontrolirano ispitivanje, ali se izričito ne preporučuje.",
        "alwaysRequirePinLocally": "Uvijek zahtijevaj PIN lokalno",
        "anyInputCapableGpioChoose": "Bilo koji GPIO sposoban za ulaz po vašem izboru. Spojite ovaj pin ESP32 na TX kontakt modula za otiske prstiju.",
        "anyOutputCapableGpioChoose": "Bilo koji GPIO sposoban za izlaz po vašem izboru. Spojite ovaj pin ESP32 na RX kontakt modula za otiske prstiju.",
        "apiEncryptionKeyCopied": "API ključ za šifriranje kopiran.",
        "apiEncryptionKeyGeneratedSave": "API ključ za šifriranje generiran. Spremite modul kako bi ostao u ovom YAML-u.",
        "apiEncryptionKeyValue": "Vrijednost API ključa za šifriranje",
        "apiSecretName": "Naziv API tajne",
        "arduinoDefaultAlarmPanelCredential": "Arduino je zadan za gradnje alarmne ploče, čitača vjerodajnica i provjere stanja, ali ga možete promijeniti ako trebate isprobati drugi okvir.",
        "armingRepeatInterval": "Interval ponavljanja pri naoružavanju",
        "assignManagedSensor": "dodijeli upravljani senzor",
        "backendStillValidatesEveryCommand": "Pozadina i dalje provjerava svaku naredbu; ovaj izbor samo određuje kada fizička ploča traži potvrdu lokalno.",
        "backlightGpio": "GPIO pozadinskog osvjetljenja",
        "base64Hint": "ESPHome očekuje base64 vrijednost generiranu iz 32 nasumična bajta.",
        "beepDuringArmingCountdown": "Pisak tijekom odbrojavanja naoružavanja",
        "beepDuringTrigger": "Pisak kad se alarm oglasi",
        "beepSensorEvents": "Pisak pri događajima senzora",
        "beepStateChanges": "Pisak pri promjenama stanja",
        "bindEachLed": "Dodijelite svaki LED izlaz jednom upravljanom RUBISE senzoru. Time se zamjenjuje raniji fiksni naziv {{first}}, {{second}} i slično.",
        "blueLed": "Plava LED",
        "boardIdHint": "ID ESPHome ploče odaberite odvojeno od okvira. Relej je zadano na ESP-IDF; alarmna ploča, čitač vjerodajnica i provjera stanja koriste Arduino.",
        "boardPreset": "Predložak ploče",
        "boardSpiDefaults": "Koristi zadane SPI vrijednosti ploče",
        "builderGeneratesEsphomeMatrixKeypad": "Generator gradi matrix_keypad iz ESPHomea i key_collector. Ako pritisak na 2 vrati 4, ili A vrati *, retci i stupci su zamijenjeni.",
        "buzzerBeepDuration": "Trajanje pisaka zujala",
        "buzzerSignalGpio": "GPIO signala zujala",
        "buzzerVoltage": "Napon zujala",
        "chooseHomeAlarmManagedSensor": "Odaberite upravljani RUBISE senzor koji treba upaliti ovu LED.",
        "clearGpios": "Očisti GPIO",
        "clockFormat": "Format sata",
        "colorTag": "Oznaka boje",
        "columnsFirst": "prvo stupci",
        "columnsFirst2": "Prvo stupci",
        "commandFeedbackWakeDuration": "Vrijeme budnosti nakon naredbe",
        "commonAnodeShownFourthLed": "Zajednička anoda prikazana je samo kao četvrti pin LED-a. Ožičenje napajanja i zajednički vod namjerno se ne crtaju.",
        "commonCathodeShownFourthLed": "Zajednička katoda prikazana je samo kao četvrti pin LED-a. Ožičenje mase i zajednički vod namjerno se ne crtaju.",
        "compactDashboardLayoutEnabledLarger": "Za veće skupine senzora aktivan je kompaktni raspored ploče.",
        "connectPn532Sck": "Spojite na SCK modula PN532.",
        "connectorOrder": "Redoslijed konektora",
        "connectorOrderCurrently": "Trenutni redoslijed konektora je {{order}}.",
        "connectorOrderPreviewNote": "Redoslijed konektora: {{order}} · Pregled koristi trenutne GPIO izbore u generatoru.",
        "connectorShort": "Konektor: {{order}}",
        "controlsSmallClockShownGenerated": "Upravlja malim satom prikazanim na zaslonima generiranih alarmnih ploča.",
        "copied": "Kopirano!",
        "copy": "Kopiraj",
        "copyFailedSelectTextCopy": "Kopiranje nije uspjelo. Označite tekst i kopirajte ga ručno.",
        "credentialOutput": "Izlaz vjerodajnica",
        "credentials": "Vjerodajnice",
        "currentlyDisabled": "trenutno onemogućeno",
        "customBoardHasNoKnown": "Ova prilagođena ploča nema poznatih zadanih SPI vrijednosti. Odaberite sva tri pina sabirnice.",
        "customSpiStored": "Pinovi prilagođene SPI sabirnice spremaju se u definiciji ove ploče.",
        "dedicatedPn532ChipSelectPin": "Namjenski pin za odabir čipa (chip select) za PN532.",
        "defaultBackendBehaviorRequiresPin": "Pozadina zadano zahtijeva PIN za razoružavanje osim ako RUBISE nije postavljen drukčije.",
        "defaultOneBeepPerSecond": "Zadano se čuje jedan pisak u sekundi dok ploča čeka ili naoružava.",
        "defaultPathLowCurrentActive": "Zadani put za zujala niske potrošnje koja se mogu pokretati izravno iz GPIO-a od 3,3 V.",
        "definitionValidationFoundIssues": "Provjera definicije pronašla je probleme.",
        "definitionValidationPassed": "Provjera definicije uspješno je prošla.",
        "deviceSlug": "Skraćeni naziv uređaja",
        "disabled": "onemogućeno",
        "disabledBecauseSetupApOpen": "Onemogućeno jer je pristupna točka za postavljanje otvorena.",
        "discreteLedCount": "Broj pojedinačnih LED-ova",
        "display": "Zaslon",
        "displayBacklight": "Pozadinsko osvjetljenje zaslona",
        "displayDisabled": "Zaslon onemogućen",
        "displayI2cAddress": "I2C adresa zaslona",
        "displayPreset": "Predložak zaslona",
        "displayReset": "Reset zaslona",
        "displayUpdateInterval": "Interval osvježavanja zaslona",
        "displayedHomeAssistantUsedFallback": "Prikazuje se u Home Assistantu i koristi se za naziv rezervne pristupne točke za postavljanje.",
        "displayedHomeAssistantUsedSetup": "Prikazuje se u Home Assistantu i koristi se za oznaku pristupne točke za postavljanje.",
        "eachLedSlotBindsOne": "Svako LED mjesto dodijeljeno je jednom upravljanom senzoru. Više LED-ova može svijetliti istodobno.",
        "editMs": "Uredi u ms",
        "editSeconds": "Uredi u sekundama",
        "effectiveMatrixMapping": "Stvarno mapiranje matrice",
        "enableActiveBuzzerSounder": "Omogući aktivno zujalo / zvučnu signalizaciju",
        "enableAs608GrowFingerprintReader": "Omogući čitač otisaka prstiju AS608 / Grow",
        "enableMatrixKeypad": "Omogući matričnu tipkovnicu",
        "enablePhysicalActionButtons": "Omogući fizičke radne tipke",
        "enablePn532NfcReaderSpi": "Omogući NFC čitač PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Zadano omogućeno kako bi se ploča čula kad se alarm oglasi.",
        "enabledLedChannels": "Omogućeni LED kanali",
        "enablesDetailedFingerprintComponentMessages": "Uključuje detaljne poruke komponente za otiske prstiju kad je razina zapisa DEBUG ili detaljnija. Odabrana razina zapisa i dalje odlučuje, a GPIO1/GPIO3 ostaju rezervirani ako ih čitač koristi.",
        "encryptedApiKeyEsphome2026": "Šifrirano API ključem (ESPHome 2026.9 ili noviji)",
        "esp32ControllerOutputPn532Mosi": "Izlaz upravljačkog sklopa ESP32 na MOSI modula PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF je zadan za gradnje releja.",
        "espIdfDefaultsCanVery": "Zadane vrijednosti ESP-IDF mogu biti prekratke za granično ožičenje OLED-a. Koristite 10 ms ili 13 ms kad zaslon odgovara s NACK ili povremeno prijavljuje pogreške.",
        "esphomeApiEncryptionExpectsBase64": "Šifriranje ESPHome API-ja zahtijeva base64 generiran iz točno 32 nasumična bajta.",
        "esphomeDefault50khz": "Zadano ESPHomea (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Koristite samo ako je vaš ESPHome Device Builder stariji od 2026.9 i ne poznaje OTA šifriranje. Lozinka provjerava ažuriranja, ali se firmver šalje nešifriran, a ESPHome 2026.9+ upozorava da to troši flash memoriju i RAM. Uređaj na kojem već radi šifrirani firmver u ovom načinu treba instalaciju iz buildera 2026.9+ (ili učitavanje putem USB-a) prije nego ga stariji builder može ažurirati.",
        "esphomeFrameworkDefault": "Zadano ESPHomea / okvira",
        "esphomeManagerCompatibility": "Kompatibilnost s ESPHome Managerom",
        "esphomeNodeNameHaService": "Naziv ESPHome čvora. Prefiks HA servisa koristi podvlake umjesto crtica.",
        "esphomeNodeNameKeepLowercase": "Naziv ESPHome čvora. Pišite ga malim slovima s crticama.",
        "esphomeNodeNameLowercaseLetters": "Naziv ESPHome čvora. Koristite mala slova, brojke i crtice.",
        "esphomeReportsDisplayCommunicationFailed": "Ako ESPHome prijavi neuspjelu komunikaciju sa zaslonom, počnite sa zadanom vrijednošću ili 50 kHz, potvrdite adresu u zapisu I2C skeniranja, a zatim provjerite ožičenje SDA/SCL i pull-up otpornike.",
        "esphomeSecretsYamlReferences": "Koristi reference secrets.yaml iz ESPHomea",
        "expandPreview": "Proširi pregled",
        "expandTimingLedBehaviorControls": "Proširite za kontrole vremena i ponašanja LED-ova. Zadano su skrivene kako bi uobičajeno ožičenje ostalo pregledno.",
        "expandedViewDisplayBusPer": "Prošireni prikaz sabirnice zaslona i LED izlaza po senzoru.",
        "expandedViewEsp32RelayBoard": "Prošireni prikaz ESP32 releja i ožičenja RF prijamnika.",
        "expandedViewKeypadDisplayLeds": "Prošireni prikaz tipkovnice, zaslona, LED-ova, zujala i vodova dodatnih modula.",
        "fingerprintReader": "Čitač otisaka prstiju",
        "fingerprintSensing": "Detekcija otiska prsta",
        "fingerprintStartupDiagnostics": "Dijagnostika otiska prsta pri pokretanju",
        "fingerprintUartBaudRate": "Brzina UART-a čitača otisaka prstiju (baud)",
        "fingerprintWorkflow": "Otvoren tijek otiska prsta „{{action}}“. Prije instalacije pregledajte generirani firmver.",
        "fingerprintWorkflowStage": "Otvoren tijek otiska prsta „{{action}}“ za fazu {{stage}}. Pregledajte, preuzmite i instalirajte istaknutu fazu firmvera.",
        "firmwareUpdatesApiEncryptionKey": "Ažuriranja firmvera koriste API ključ za šifriranje pa je prijenos šifriran i zasebna OTA lozinka nije potrebna. Zahtijeva ESPHome Device Builder 2026.9 ili noviji. Ako na uređaju još radi firmver izgrađen ESPHomeom starijim od 2026.9, builder mu neće poslati šifrirano ažuriranje: jednom instalirajte u starijem načinu iz buildera 2026.9+, a zatim se vratite na uobičajeni način.",
        "firstKeypadWiresInterpretedColumns": "Prve žice tipkovnice čitaju se kao stupci, preostale kao retci.",
        "firstKeypadWiresInterpretedRows": "Prve žice tipkovnice čitaju se kao retci, preostale kao stupci.",
        "followRubiseBackendPolicy": "Slijedi pravila pozadine RUBISE",
        "framework": "Okvir",
        "friendlyDeviceName": "Prikazani naziv uređaja",
        "future": "buduće",
        "generatedPanelServicesMatchAlarm": "Generirani servisi ploče odgovaraju ulozi alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update te odlazni pozivi arm/disarm/keypad_intent. Alarmne ploče koriste servise ESPHome API-ja u Home Assistantu, ne MQTT.",
        "generatedServicesMatchCredentialReader": "Generirani servisi odgovaraju ulozi credential_reader: kanonskom ulazu credential_scan i povezanim servisima povratne informacije čitača, upisa, identifikacije i stanja. Ovaj uređaj nikad ne objavljuje naredbe za naoružavanje ili razoružavanje i nikad lokalno ne autorizira vjerodajnice.",
        "generationBlockedValidation": "Generiranje je blokirano provjerom.",
        "genericSensorType": "općenito",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 je preporučena zadana vrijednost za uobičajene gradnje ESP32 releja. Pinovi iznad GPIO39 prikazuju se za planiranje, ali ih provjera za ESP32 blokira.",
        "gpioAssignments": "Dodjele GPIO-a",
        "gpioNumber": "Broj GPIO-a",
        "greenLed": "Zelena LED",
        "ground3v3OtherCommonReturn": "Masa, 3V3 i drugi zajednički povratni vodovi namjerno su izostavljeni kako bi ožičenje ostalo čitljivo.",
        "groundReturnShownPinoutRouted": "Masa/povratni vod prikazani su samo u rasporedu pinova. Pregled ožičenja crta samo put signala.",
        "howLongDisplayStaysAwake": "Koliko dugo zaslon ostaje aktivan nakon promjene stanja ili ponovnog povezivanja.",
        "howLongEachSensorLed": "Koliko dugo svijetli LED svakog senzora nakon aktivnosti.",
        "howLongPairingSuccessDuplicate": "Koliko dugo ostaju vidljive poruke o uspješnom, dvostrukom ili neuspjelom uparivanju.",
        "howLongSensorActivityStays": "Koliko dugo aktivnost senzora ostaje vidljiva na zaslonu.",
        "howLongStartupScreenStays": "Koliko dugo uvodni zaslon ostaje vidljiv nakon uključivanja napajanja.",
        "howLongStartupStatusLed": "Koliko dugo uvodno stanje i samotest LED-ova ostaju aktivni nakon uključivanja napajanja.",
        "howManyPerSensorLeds": "Koliko LED-ova po senzoru ova ploča treba upravljati.",
        "i2cAddress": "I2C adresa",
        "i2cBusSpeed": "Brzina I2C sabirnice",
        "i2cDisplayHeader": "Zaglavlje I2C zaslona",
        "i2cTimeout": "I2C vremensko ograničenje",
        "inputFeedbackWakeDuration": "Vrijeme budnosti nakon unosa",
        "integratedHomeAlarmRfBridge": "Ugrađeni RUBISE RF Bridge",
        "keep0DoNotWant": "Ostavite 0 ako promet heartbeata ne smije buditi zaslon ploče.",
        "keypad": "Tipkovnica",
        "keypadConnectorStatus": "Redoslijed konektora tipkovnice postavljen na {{order}}. Stvarni retci: {{rows}}. Stvarni stupci: {{columns}}.",
        "keypadDisabled": "Tipkovnica onemogućena",
        "keypadRecommendedDefaults": "Preporučene zadane vrijednosti: A = Naoružaj (kod kuće), B = Naoružaj (odsutan), C = Očisti unos, D = Razoružaj. Tipka # može potvrditi razoružavanje, a tipka * može očistiti uneseni PIN.",
        "keypadSize": "Veličina tipkovnice",
        "keypadTransposedHint": "Ako se tipke čine zamijenjenima, promijenite gore prekidač redoslijeda konektora umjesto ručnog prepisivanja svakog pina.",
        "keypadWithSize": "Tipkovnica {{size}}",
        "label": "Oznaka",
        "ledCommandDuration": "Trajanje svjetla LED-a pri naredbi",
        "ledCommandFeedback": "LED pri potvrdi naredbe",
        "ledDuringPairing": "LED pri uparivanju",
        "ledHeartbeatDuration": "Trajanje svjetla LED-a pri heartbeatu",
        "ledHoldDuration": "Vrijeme zadržavanja LED-a",
        "ledPairingResult": "LED pri ishodu uparivanja",
        "ledSelfTestDuration": "Trajanje samotesta LED-ova",
        "ledSensorEventDuration": "Trajanje svjetla LED-a pri događaju senzora",
        "ledSensorEvents": "LED pri događajima senzora",
        "ledSlotCount": "Broj LED mjesta",
        "ledStartupSelfTest": "Samotest LED-ova pri pokretanju",
        "ledStateHeartbeat": "LED pri heartbeatu stanja",
        "ledStateUpdates": "LED pri ažuriranjima stanja",
        "ledTriggeredAlarm": "LED kad se alarm oglasi",
        "ledType": "Vrsta LED-a",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Stara OTA lozinka (ESPHome Device Builder stariji od 2026.9)",
        "lengthEachOffBeepPulse": "Trajanje svakog piska.",
        "loggerLevel": "Razina zapisa",
        "lowCurrent33vActive": "Zujala niske potrošnje od 3,3 V često se mogu pokretati izravno iz GPIO-a ESP32, ali prvo provjerite potrošnju struje.",
        "lowerValuesMakeKeypadPresses": "Niže vrijednosti čine da se pritisci tipki brže pojave na zaslonu, uz češće ponovno crtanje.",
        "lowerValuesRedrawOledMore": "Niže vrijednosti češće ponovno crtaju OLED i brže prikazuju promjene.",
        "managedSensor": "Upravljani senzor",
        "managedSensorLabelsComeHome": "Oznake upravljanih senzora dolaze iz RUBISE-a. Napajanje i masa izostavljeni su kako bi put signala ostao čitljiv.",
        "managedSensorLedMap": "Mapa LED-ova upravljanih senzora",
        "manualBoardId": "Ručni ID ploče",
        "mapsOneGpioOutputOne": "Dodijelite GPIO izlaz indikatoru aktivnosti upravljanog senzora.",
        "matrixColumns": "Stupci: {{pins}}",
        "matrixRows": "Retci: {{pins}}",
        "milliseconds": "Milisekunde",
        "moduleDuplicated": "Modul dupliciran.",
        "moduleSaved": "Modul spremljen.",
        "mostGrowCompatibleReaders57600": "Većina čitača kompatibilnih s Growom koristi 57600. Mijenjajte samo ako dokumentacija čitača navodi drugu brzinu.",
        "mostSmallOleds0x3cTry": "Većina malih OLED-ova koristi 0x3C; pokušajte 0x3D ako ploča ne odgovara.",
        "mustLeast8CharactersUsed": "Ako se koristi, mora imati najmanje 8 znakova.",
        "n100khzStandardMode": "100 kHz – standardni način",
        "n10khzConservativeOledDefault": "10 kHz – oprezna vrijednost za OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – otklanjanje pogrešaka / dugi vodovi",
        "n10msRecommendedEspIdfOled": "10 ms – preporučeno za otklanjanje problema s OLED-om uz ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – maksimum ESP-IDF-a",
        "n1Led": "1 LED",
        "n2Leds": "2 LED-a",
        "n33vActiveBuzzer": "Aktivno zujalo 3,3 V",
        "n33vActiveBuzzerDirect": "Aktivno zujalo 3,3 V · izravan GPIO moguć pri maloj struji",
        "n3Leds": "3 LED-a",
        "n3x3KeypadsCanCollectDigits": "Tipkovnice 3x3 mogu hvatati samo znamenke 1–9. Dodajte radne tipke za naredbe naoružavanja i razoružavanja.",
        "n433MhzRfReceiver": "RF prijamnik 433 MHz",
        "n50khzConservative": "50 kHz – oprezno",
        "n50khzModerate": "50 kHz – srednje",
        "n50msArduinoStyleForgivingTimeout": "50 ms – tolerantno vremensko ograničenje u stilu Arduina",
        "n5vActiveBuzzer": "Aktivno zujalo 5 V",
        "n5vActiveBuzzerDriverTransistor": "Aktivno zujalo 5 V · potreban pokretač ili tranzistor",
        "n5vActiveBuzzersShouldDriven": "Aktivna zujala od 5 V treba pokretati preko tranzistora ili pokretačkog stupnja, a ne izravno iz pina ESP32.",
        "noBoardSelected": "Nijedna ploča nije odabrana",
        "noManagedSensorsAvailableYet": "Još nema dostupnih upravljanih senzora. Prvo ih dodajte u području Senzori/Uređaji, a zatim se vratite ovamo kako biste ih dodijelili LED mjestima.",
        "noOutgoingServices": "nema odlaznih servisa",
        "noTagGeneric": "Bez oznake / općenito",
        "none": "nema",
        "normalizedEsphome": "normalizirano u ESPHomeu",
        "notUsed": "Neiskorišteno",
        "offDefaultBecauseStateChanges": "Zadano isključeno jer su promjene stanja obično već vidljive na zaslonu.",
        "offDefaultKeepNormalActivity": "Zadano isključeno kako bi uobičajena aktivnost ostala tiha.",
        "oledDisplay": "OLED zaslon",
        "oneTwoThreeChannelsDepending": "Koristite jedan, dva ili tri kanala, ovisno o tome koliko ste boja LED-a stvarno spojili.",
        "openSectionTuneDisplayWording": "Otvorite ovaj odjeljak za uređivanje tekstova zaslona pri pokretanju, pri događajima senzora, u alarmnim prekrivanjima i pri uparivanju.",
        "openSectionTuneTextPrinted": "Otvorite ovaj odjeljak za uređivanje teksta prikazanog na zaslonu ploče. Svaka skupina u nastavku upravlja drugim trenutkom rada ploče.",
        "openSetupApWithoutPassword": "Otvori pristupnu točku za postavljanje bez lozinke",
        "optionalBacklightControlTftPresets": "Neobavezno upravljanje pozadinskim osvjetljenjem za TFT predloške.",
        "optionalConnectReaderPinExplicitly": "Neobavezno. Spojite samo na pin čitača izričito označen WAKEUP, TOUCH ili detekcija prsta; inače ostavite prazno.",
        "optionalModules": "Dodatni moduli",
        "optionalOledsRequiredSomeTft": "Neobavezno za OLED; potrebno za neke TFT predloške.",
        "optionalResetLineDisplaysExpose": "Neobavezna linija reseta za zaslone koji je imaju.",
        "optionalTftBacklightControl": "Neobavezno upravljanje pozadinskim osvjetljenjem TFT-a.",
        "otaPasswordValue": "Vrijednost OTA lozinke",
        "otaSecretName": "Naziv OTA tajne",
        "otaUpdateSecurity": "Zaštita OTA ažuriranja",
        "outputStaysConfiguredHoldTime": "Ovaj izlaz ostaje aktivan koliko iznosi postavljeno vrijeme zadržavanja kad dodijeljeni senzor prijavi aktivnost.",
        "pairingResultWakeDuration": "Vrijeme budnosti nakon ishoda uparivanja",
        "pathDesignedActiveBuzzersBuilt": "Ovaj put namijenjen je aktivnim zujalima s ugrađenim oscilatorom. ESP32 samo uključuje i isključuje zujalo kako bi stvorio alarmne piskove.",
        "pinMaxLength": "Najveća duljina PIN-a",
        "pinPolicyArming": "PIN pravila za naoružavanje",
        "pinPolicyDisarming": "PIN pravila za razoružavanje",
        "pinoutPreview13Discrete": "Pregled rasporeda pinova za 1–3 pojedinačna LED-a",
        "pinsColumnsThenRows": "Pinovi 1–{{count}} čitaju se kao stupci, zatim pinovi {{start}}–{{end}} kao retci.",
        "pinsColumnsThenRows_one": "Pinovi 1–{{count}} čitaju se kao stupci, zatim pinovi {{start}}–{{end}} kao retci.",
        "pinsColumnsThenRows_few": "Pinovi 1–{{count}} čitaju se kao stupci, zatim pinovi {{start}}–{{end}} kao retci.",
        "pinsRowsThenColumns": "Pinovi 1–{{count}} čitaju se kao retci, zatim pinovi {{start}}–{{end}} kao stupci.",
        "pinsRowsThenColumns_one": "Pinovi 1–{{count}} čitaju se kao retci, zatim pinovi {{start}}–{{end}} kao stupci.",
        "pinsRowsThenColumns_few": "Pinovi 1–{{count}} čitaju se kao retci, zatim pinovi {{start}}–{{end}} kao stupci.",
        "pn532Cs": "CS modula PN532",
        "pn532GndGround": "GND modula PN532 -> Masa",
        "pn532OutputEsp32ControllerInput": "Izlaz PN532 na ulaz upravljačkog sklopa ESP32.",
        "pn532SpiClock": "SPI takt modula PN532",
        "pn532SpiWiring": "SPI ožičenje modula PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modula PN532 -> 3V3 (provjerite svoju ploču)",
        "presetsLimitedVerifiedEsphomeDriver": "Predlošci su ograničeni na provjerene kombinacije ESPHome upravljača i sabirnice, a ne na opće trgovačke nazive.",
        "previewShowsCurrentDisplayBus": "Pregled prikazuje trenutno ožičenje sabirnice zaslona i mapu LED mjesta dodijeljenih upravljanim RUBISE senzorima.",
        "previewShowsPhysicalReceiverWiring": "Pregled prikazuje samo fizičko ožičenje prijamnika.",
        "quickVisualCheckBeforeSaving": "Brza vizualna provjera prije spremanja ili učitavanja. Prikazuje trenutni plan pinova, redoslijed konektora i dodatne module.",
        "rc522GndGround": "GND modula RC522 -> Masa",
        "rc522ResetNotConnected": "RESET modula RC522 -> Nije spojeno",
        "rc522Vcc3v3": "VCC modula RC522 -> samo 3V3",
        "readsIso14443NfcTags": "Čita NFC oznake ISO 14443-A i svaki UID šalje upravitelju vjerodajnica RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Preporučena alternativa RC522. RC522 i PN532 međusobno se isključuju u jednoj definiciji ploče.",
        "recommendedDefaultGpio4DataCommon": "Preporučena zadana vrijednost: koristite GPIO4 za DATA u uobičajenim gradnjama ESP32 releja. Pregled prati trenutni izbor u generatoru.",
        "recommendedGpios": "Koristi preporučene GPIO-e",
        "recommendedGpiosMirrorKnownGood": "Preporučeni GPIO-i odgovaraju provjerenom rasporedu prethodnog upravljačkog sklopa. Prilagodite ih ako je vaše ožičenje drukčije.",
        "recommendedGpiosPreselectedWorkingBaseline": "Preporučeni GPIO-i unaprijed su odabrani kao radna osnova. Promijenite bilo koji prema svom ožičenju.",
        "recommendedHomeAssistantAllowsAction": "Preporučeno. Kad Home Assistant dopusti radnju bez PIN-a, zahtijevajte pritisak na # prije slanja kako ne bi došlo do slučajnog okidanja.",
        "redLed": "Crvena LED",
        "relayConnectionCaption": "Pregled prikazuje samo fizičko spajanje prijamnika: DATA -> {{pin}}, plus 3V3 i GND.",
        "relayManagerCompat": "Generirani paketi releja šalju se putem {{burst}}, čvor se javlja putem {{ping}}, a relej izlaže {{outgoing}} za sinkronizaciju koju vodi upravitelj. Trenutni profil uloge releja: dolazno {{incoming}}.",
        "relayV3SendsRawRf": "Relej šalje sirove RF pakete upravljanim putem ugrađenog RF Bridgea.",
        "relayV3WorkflowOpenedRegenerate": "Datoteka uređaja je otvorena. Ponovno je generirajte, pregledajte i sami učitajte na uređaj.",
        "relayWiringGuide": "Vodič za ožičenje releja",
        "relayWiringPreview": "Pregled ožičenja releja",
        "requireConfirmationPinFreeActions": "Zahtijevaj potvrdu za radnje bez PIN-a",
        "resolvedSpiBus": "SPI sabirnica razriješena: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Primljeni RF paket",
        "rfBurstTarget": "Cilj RF paketa",
        "rfReceiverGpio": "GPIO RF prijamnika",
        "routingLegend": "Legenda ožičenja",
        "rowsFirst": "prvo retci",
        "rowsFirst2": "Prvo retci",
        "rubisePanelSetting": "Koristi postavku ploče RUBISE",
        "saveBeforeGenerating": "Spremite modul prije generiranja YAML-a kako bi se izvezlo zamijenjeno mapiranje.",
        "savedModuleUsedOptionalSecrets": "Sprema se uz ovaj modul i koristi se u neobaveznom pregledu secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Sprema se uz ovaj modul i zapisuje izravno u glavni YAML.",
        "screenText": "Tekst na zaslonu",
        "seconds": "Sekunde",
        "secretsModeExplainer": "Način secrets.yaml drži glavni YAML uređaja čistim i upućuje na nazive pohranjene u secrets.yaml ESPHomea. Jednostavan način zapisuje stvarne vrijednosti ključeva i lozinki izravno u generirani YAML.",
        "secretsModeKeepsMainYaml": "Način tajni drži glavni YAML čistim i može generirati odgovarajući pregled secrets.yaml. Jednostavan način zapisuje osjetljive vrijednosti izravno u YAML uređaja.",
        "secretsYamlKeyFallbackProvisioning": "Ključ secrets.yaml za lozinku rezervne pristupne točke za postavljanje. ESPHome/WPA lozinke moraju imati najmanje 8 znakova.",
        "secretsYamlKeyUsedEsphome": "Ključ secrets.yaml koji ESPHome koristi za šifriranje API-ja.",
        "secretsYamlKeyUsedLegacy": "Ključ secrets.yaml koji se koristi za staru ESPHome OTA lozinku.",
        "selectGpio": "Odaberi GPIO",
        "selectManagedSensor": "Odaberi upravljani senzor",
        "sendWithoutPin": "Pošalji bez PIN-a",
        "sensorEventRepeatInterval": "Interval ponavljanja događaja senzora",
        "sensorEventWakeDuration": "Vrijeme budnosti po događaju senzora",
        "sensorLeds": "LED-ovi senzora",
        "sensorOfType": "Senzor vrste {{type}}",
        "sensorWakeDuration": "Vrijeme budnosti po senzoru",
        "sentUpstreamHomeAlarm": "poslano u RUBISE",
        "setHardwareSwitchesJumpersSpi": "Prije uključivanja napajanja prebacite hardverske prekidače/premosnike u SPI način",
        "setPn532BoardSwitchesJumpers": "Prije uključivanja napajanja prebacite prekidače ili premosnike na ploči PN532 u SPI način. Poštujte zahtjeve za napon otisnute na vašem konkretnom modulu.",
        "setupApPasswordValue": "Vrijednost lozinke pristupne točke za postavljanje",
        "setupApSecretName": "Naziv tajne pristupne točke za postavljanje",
        "setupApSecurity": "Zaštita pristupne točke za postavljanje",
        "shownHomeAssistantUsedSetup": "Prikazuje se u Home Assistantu i koristi se za naziv pristupne točke za postavljanje.",
        "showsTimeAlarmStateMost": "Prikazuje vrijeme, stanje alarma i posljednju aktivnost upravljanog senzora.",
        "signalFlow": "Tok signala",
        "singleColumnLayoutShownSmaller": "Za manje skupine senzora prikazuje se jednostupčani raspored.",
        "singleLedsShownStandardTwo": "Pojedinačni LED-ovi prikazani su kao standardne komponente s dva pina. Napajanje i zajednički povratni vodovi vide se samo u rasporedu pinova i ne crtaju se.",
        "spiDisplayHeader": "Zaglavlje SPI zaslona",
        "startupMessageDuration": "Trajanje uvodne poruke",
        "startupScreenDuration": "Trajanje uvodnog zaslona",
        "stateChangeRepeatInterval": "Interval ponavljanja promjena stanja",
        "stateCheckerCaption": "Provjera stanja dodjeljuje svako LED mjesto upravljanom RUBISE senzoru pa ploča na uređaju odražava stvarne ID-ove upravitelja senzora umjesto fiksnih naziva.",
        "stateCheckerReusesVerifiedDisplay": "Provjera stanja ponovno koristi popis provjerenih predložaka zaslona alarmne ploče, ali se ovdje generiraju samo značajke zaslona i izlaza.",
        "stateCheckerUsesManagedSensor": "Provjera stanja koristi ID-ove upravljanih senzora RUBISE. Senzore dodjeljujte u ovom generatoru umjesto fiksnog upisivanja sensor_1, sensor_2 i slično.",
        "stateCheckerWiringGuide": "Vodič za ožičenje provjere stanja",
        "stateCheckerWiringPreview": "Pregled ožičenja provjere stanja",
        "stateHeartbeatWakeDuration": "Vrijeme budnosti po heartbeatu stanja",
        "stateUpdateWakeDuration": "Vrijeme budnosti po ažuriranju stanja",
        "stateWakeDuration": "Vrijeme budnosti po stanju",
        "switchBetweenSecondsMillisecondsEditing": "Pri uređivanju vremena zaslona i LED-ova prebacujte se između sekundi i milisekundi.",
        "taggedBlue": "Označeno kao plavo",
        "taggedGreen": "Označeno kao zeleno",
        "taggedRed": "Označeno kao crveno",
        "theseLabelsFeedStraightGenerated": "Ove oznake izravno hrane generiranu lambdu zaslona pa nakon izvoza možete mijenjati tekstove ploče bez ručnog uređivanja YAML-a.",
        "theseLabelsFeedStraightGenerated2": "Ove oznake izravno hrane generiranu lambdu zaslona provjere stanja pa nakon izvoza možete prilagoditi tekstove ploče bez ručnog uređivanja YAML-a.",
        "timingEditorUnits": "Jedinice uređivača vremena",
        "timingValuesStoredMillisecondsCan": "Vremena se spremaju u milisekundama. Ovdje ih možete uređivati u sekundama ili u sirovim milisekundama.",
        "timingsOptionalDisplayWordingState": "Neobavezna vremena i tekstovi zaslona za ploču provjere stanja.",
        "transistorDriverStage5vActive": "Za aktivna zujala od 5 V koristite tranzistor ili pokretački stupanj. Generator zadržava istu GPIO logiku, ali hardverski put mora biti odvojen.",
        "triggerRepeatInterval": "Interval ponavljanja kad se alarm oglasi",
        "triggeredWakeDuration": "Vrijeme budnosti kad se alarm oglasi",
        "uartLinesCrossEsp32Tx": "UART vodovi se križaju: TX ESP32 → RX čitača i TX čitača → RX ESP32. Koristite zajedničku masu i napon koji zahtijeva točan model čitača.",
        "unassigned": "Nedodijeljeno",
        "upThreeSeparateSingleColor": "Koristite do tri neovisne jednobojne LED-ice. Kad ih označite kao crvenu, zelenu i plavu, ponašaju se kao zaseban RGB pokazatelj.",
        "usedGenerateOptionalSecretsYaml": "Koristi se za generiranje neobaveznog pregleda secrets.yaml. Ako je unesen, mora imati najmanje 8 znakova.",
        "usedGenerateOptionalSecretsYaml2": "Koristi se za generiranje neobaveznog pregleda secrets.yaml.",
        "usedOledDisplayBus": "Koristi se za OLED sabirnicu zaslona.",
        "useful3x3KeypadsPanelsDedicated": "Korisno za tipkovnice 3x3 ili ploče s namjenskim tipkama Kod kuće/Odsutan/Razoružaj.",
        "usesEsphomeFingerprintGrowOver": "Koristi fingerprint_grow iz ESPHomea preko UART-a. Upis i provjeru središnje obavlja upravitelj vjerodajnica.",
        "vcc3v3GndGroundIrq": "VCC: samo 3V3 · GND: Masa · IRQ: Nije spojeno",
        "visualGuideDisplayBusSensor": "Vizualni vodič kroz sabirnicu zaslona i LED izlaze senzora trenutno dodijeljene u generatoru.",
        "visualGuideEsp32RelayBoard": "Vizualni vodič kroz ESP32 relej i ožičenje RF prijamnika.",
        "wakeDisplayShowState": "Probudi zaslon / prikaži stanje",
        "wiringBoardPins": "Pinovi na vašoj ploči",
        "wiringBoardPinsHelp": "Prebrojite pinove duž oba ruba ploče i ovdje odaberite isti broj.",
        "wiringBuiltInScreen": "Ugrađeno u ploču, nema se što spajati.",
        "wiringChoiceCaution": "{{net}}, koristi ga i sam ESP32",
        "wiringChoiceSwap": "{{net}}, zamijeni s {{pin}}",
        "wiringChoosePin": "Odaberite pin",
        "wiringClear": "Ukloni kvačice",
        "wiringFit": "Prilagodi prozoru",
        "wiringFixAll": "Popravi sve",
        "wiringFixMove": "Premjesti na {{pins}}",
        "wiringFixScreen": "Upotrijebi ove pinove",
        "wiringFixUse": "Upotrijebi {{pins}}",
        "wiringGenericBoard": "RUBISE ne zna gdje su pinovi na ovoj ploči, pa navodi samo one koji se koriste. Ravnajte se prema oznakama otisnutima na ploči.",
        "wiringIntro": "Pokažite na žicu, pin ili komponentu da biste pratili spoj. Označite svaki spoj kad ga napravite.",
        "wiringIssueBoot": "ESP32 pri pokretanju provjerava i ove pinove: {{pins}}. Ako se ploča ne pokrene kad je sve spojeno, premjestite jedan od njih na drugi pin.",
        "wiringIssueBuiltIn": "Zaslon na ovoj ploči spojen je na stalne pinove, pa postavke moraju odgovarati: {{pins}}.",
        "wiringIssueConflict": "{{pin}} koristi se više puta: {{parts}}.",
        "wiringIssueConsole": "USB veza također koristi ove pinove: {{pins}}. Prijenos putem USB-a može ne uspjeti dok je nešto spojeno na njih.",
        "wiringIssueFlash": "{{pin}} pripada vlastitoj memoriji ESP32 i ne može se koristiti.",
        "wiringIssueInputOnly": "{{pin}} može samo čitati signale, pa ne može upravljati: {{parts}}.",
        "wiringIssueMissing": "{{pin}} još nema pin.",
        "wiringIssueNoPull": "{{pin}} nema pull otpornik unutar ESP32, pa bi ga za {{parts}} trebalo dodati ručno.",
        "wiringIssueNotOnBoard": "{{pin}} nije među pinovima ove ploče.",
        "wiringIssueOctal": "Ploče s dodatnom memorijom (naziv modula završava na R8 ili R16) za nju koriste ove pinove: {{pins}}. Provjerite svoju prije nego što ondje nešto spojite.",
        "wiringMove": "{{pin}} je na {{net}}. Odaberite osvijetljeni pin da biste ga premjestili. Zeleni pinovi su slobodni. Narančaste zauzima druga žica, koja tada mijenja mjesto, ili imaju drugu zadaću na ESP32.",
        "wiringMoveMissing": "{{pin}} još nema pin. Odaberite jedan od osvijetljenih pinova.",
        "wiringMoveNone": "Nijedan drugi pin na ovoj ploči ne odgovara za {{pin}}.",
        "wiringMoveTo": "Premjesti na",
        "wiringNeedBaseResistor": "Otpornik od 1 kΩ, za tranzistor",
        "wiringNeedBreadboard": "Eksperimentalna pločica ili pločica za lemljenje",
        "wiringNeedButton": "Tipkalo",
        "wiringNeedBuzzer3": "Aktivno zujalo, 3,3 V",
        "wiringNeedBuzzer5": "Aktivno zujalo, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Otpornik od 220–330 Ω, za LED",
        "wiringNeedPullResistor": "Otpornik od 10 kΩ, za pinove bez unutarnjeg otpornika",
        "wiringNeedRgbAnode": "RGB LED, zajednička anoda",
        "wiringNeedRgbCathode": "RGB LED, zajednička katoda",
        "wiringNeedTransistor": "NPN tranzistor, kao što je BC547 ili 2N2222",
        "wiringNeedUsb": "USB kabel koji prenosi i podatke, ne samo napajanje",
        "wiringNeedWires": "Spojne žice, bolje nekoliko više",
        "wiringNeeds": "Što vam treba",
        "wiringNoFreePin": "Za ovo više nema slobodnog pina. Isključite neku komponentu ili upotrijebite ploču s više pinova.",
        "wiringNotConnected": "Nije spojeno",
        "wiringPinCount": "Broj pinova: {{count}}",
        "wiringPlaceLeft": "Lijevi rub ploče, pin {{hole}} od strane s antenom",
        "wiringPlaceLeftInner": "Lijeva strana, unutarnji red, pin {{hole}} od strane s antenom",
        "wiringPlaceRight": "Desni rub ploče, pin {{hole}} od strane s antenom",
        "wiringPlaceRightInner": "Desna strana, unutarnji red, pin {{hole}} od strane s antenom",
        "wiringPreview": "Pregled ožičenja",
        "wiringPrint": "Ispis",
        "wiringPrintCheck": "Provjerite prije nego što išta spojite",
        "wiringPrintPart": "Komponenta",
        "wiringPrintPin": "Pin na komponenti",
        "wiringPrintPlace": "Gdje se nalazi",
        "wiringPrintProblems": "Riješite ove probleme prije nego što išta spojite",
        "wiringPrintTarget": "Spaja se na",
        "wiringPrintWires": "Spojevi",
        "wiringProgress": "Spojeno {{done}} od {{total}}",
        "wiringRail": "Vod {{net}}",
        "wiringRailHint": "Vod napajanja jedan je dugi red eksperimentalne pločice ili mala redna stezaljka. Napaja ga jedna žica s ploče, a na njega se spaja svaka komponenta koja treba {{net}}.",
        "wiringRails": "Vodovi napajanja",
        "wiringResistor": "Otpornik od 220–330 Ω u seriji sa svakom bojom",
        "wiringSave": "Spremi sliku",
        "wiringStepBack": "Natrag",
        "wiringStepCount": "Žica {{step}} od {{total}}",
        "wiringStepDone": "Gotovo, dalje",
        "wiringStepPower": "Držite ploču isključenu iz napajanja dok spajate žice.",
        "wiringStepSkip": "Preskoči",
        "wiringSteps": "Spajaj korak po korak",
        "wiringStepsFinished": "Sve je spojeno",
        "wiringStepsFinishedHelp": "Prije nego što uključite ploču u napajanje, još jednom provjerite da nijedna žica 3V3 ili 5V ne dodiruje GND.",
        "wiringStepsLeave": "Prikaži sve",
        "wiringTick": "{{part}}: {{pin}} na {{target}}",
        "wiringTransistor": "Upotrijebite NPN tranzistor kao što je BC547 ili 2N2222. Raspored nožica (C, B, E) razlikuje se od tipa do tipa, pa provjerite svoj.",
        "wiringUartCross": "TX i RX križaju se između modula i ploče",
        "wiringVoltageChoice": "Provjerite svoj modul: neki trebaju 3,3 V, a neki 5 V.",
        "wiringWhichBoard": "Vaša ploča",
        "wiringWhichBoardHelp": "Ploče s ovim ID-om postoje u više oblika. Odaberite onu koja izgleda kao vaša.",
        "wiringZoomIn": "Povećaj",
        "wiringZoomOut": "Smanji",
        "writePlainValuesYaml": "Upiši jednostavne vrijednosti u YAML",
        "writtenDirectlyMainYaml": "Zapisuje se izravno u glavni YAML.",
        "writtenDirectlyMainYamlMust": "Zapisuje se izravno u glavni YAML. Mora imati najmanje 8 znakova.",
        "yamlCopied": "YAML kopiran.",
        "yamlGenerated": "YAML generiran.",
        "messages": {
          "state_checker_startup": {
            "title": "Pokretanje i mirovanje",
            "description": "Otvara tekst prikazan dok se zaslon pokreće, čeka vrijeme ili je odspojen od Home Assistanta.",
            "fields": {
              "startup_title": {
                "label": "Naslov uvoda",
                "help": "Gornje zaglavlje prikazano tijekom pokretanja."
              },
              "startup_line1": {
                "label": "Redak uvoda 1",
                "help": "Glavni redak uvoda dok se provjera povezuje."
              },
              "startup_line2": {
                "label": "Redak uvoda 2",
                "help": "Sporedni redak uvoda ispod zaglavlja."
              },
              "no_time": {
                "label": "Oznaka bez vremena",
                "help": "Prikazuje se kad provjera još nema valjan sat."
              },
              "ha_off": {
                "label": "Oznaka HA izvan mreže",
                "help": "Prikazuje se kad Wi-Fi radi, ali je HA API izvan mreže."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Prekrivanja senzora i alarma",
            "description": "Otvara oznake za trenutnu aktivnost senzora, rezervni naziv senzora i poruke o naoružavanju i odbrojavanju.",
            "fields": {
              "sensor_title": {
                "label": "Naslov događaja senzora",
                "help": "Prikazuje se dok je aktivno prekrivanje LED-a ili događaja senzora."
              },
              "sensor_fallback": {
                "label": "Rezervni naziv senzora",
                "help": "Koristi se kad Home Assistant ne pruži naziv senzora."
              },
              "alarm_fallback": {
                "label": "Rezervna oznaka alarma",
                "help": "Rezervni tekst ako alarm koji se oglasio nema oznaku senzora."
              },
              "pending_title": {
                "label": "Naslov naoružavanja",
                "help": "Prikazuje se dok sustav odbrojava do naoružanog stanja."
              },
              "entry_title": {
                "label": "Naslov odgode ulaza",
                "help": "Prikazuje se dok traje odgoda ulaza i alarm se još može razoružati."
              },
              "pending_default_mode": {
                "label": "Rezervni način naoružavanja",
                "help": "Koristi se kad nedostaje tekst naoružanog načina."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Poruke uparivanja",
            "description": "Otvara oznake koje se koriste tijekom uparivanja i za ishode uspjeh, duplikat ili neuspjeh.",
            "fields": {
              "pairing_title": {
                "label": "Naslov uparivanja",
                "help": "Zaglavlje prikazano dok je način uparivanja aktivan."
              },
              "pairing_result_title": {
                "label": "Naslov ishoda uparivanja",
                "help": "Zaglavlje prikazano nakon završetka uparivanja."
              },
              "pairing_success": {
                "label": "Tekst uspješnog uparivanja",
                "help": "Glavni tekst prikazan pri uspješnom uparivanju."
              },
              "pairing_duplicate": {
                "label": "Tekst dvostrukog uparivanja",
                "help": "Glavni tekst prikazan kad je senzor već poznat."
              },
              "pairing_fail": {
                "label": "Tekst neuspjelog uparivanja",
                "help": "Glavni tekst prikazan pri neuspjelom uparivanju."
              }
            }
          },
          "startup_idle": {
            "title": "Pokretanje i mirovanje",
            "description": "Otvara tekst prikazan dok se ploča pokreće, čeka vrijeme ili miruje a još nije potpuno povezana.",
            "fields": {
              "startup_title": {
                "label": "Naslov uvoda",
                "help": "Gornje zaglavlje prikazano tijekom uvodnog zaslona."
              },
              "startup_line1": {
                "label": "Redak uvoda 1",
                "help": "Prvi glavni redak dok se ploča povezuje."
              },
              "startup_line2": {
                "label": "Redak uvoda 2",
                "help": "Sporedni redak ispod uvodne poruke."
              },
              "no_time": {
                "label": "Oznaka bez vremena",
                "help": "Prikazuje se kad ploča još nema valjan sat."
              },
              "ha_off": {
                "label": "Oznaka HA izvan mreže",
                "help": "Prikazuje se kad ploča ima napajanje, ali Home Assistant nije povezan."
              }
            }
          },
          "arming_pin": {
            "title": "Naoružavanje i upiti za PIN",
            "description": "Otvara tekst koji se koristi za odbrojavanje, spremnost za unos PIN-a i lokalni tijek tipkovnice.",
            "fields": {
              "pending_title": {
                "label": "Naslov naoružavanja",
                "help": "Zaglavlje prikazano dok sustav odbrojava do naoružanog načina."
              },
              "entry_title": {
                "label": "Naslov odgode ulaza",
                "help": "Prikazuje se dok traje odgoda ulaza i alarm se još može razoružati."
              },
              "pending_default_mode": {
                "label": "Rezervni način naoružavanja",
                "help": "Rezervni tekst načina prikazan kad određeni naoružani način nije dostupan."
              },
              "pin_ready_title": {
                "label": "Naslov „PIN spreman“",
                "help": "Zaglavlje prikazano nakon unosa znamenki dok ploča čeka radnju."
              },
              "pin_ready_detail": {
                "label": "Detalj „PIN spreman“",
                "help": "Manji redak savjeta prikazan ispod zaglavlja „PIN spreman“."
              },
              "action_selected_title": {
                "label": "Naslov odabrane radnje",
                "help": "Malo zaglavlje prikazano nakon odabira radnje naoružavanja ili razoružavanja dok ploča čeka potvrdu."
              },
              "pin_confirm_detail": {
                "label": "Detalj potvrde",
                "help": "Manji redak savjeta prikazan nakon odabira radnje, obično s porukom da korisnik unese PIN i potvrdi s #."
              },
              "pinless_confirm_detail": {
                "label": "Detalj potvrde bez PIN-a",
                "help": "Redak savjeta prikazan dok radnja bez PIN-a čeka potvrdu."
              },
              "cmd_pin_entry": {
                "label": "Oznaka unosa PIN-a",
                "help": "Tekst prekrivanja naredbe prikazan dok se unose znamenke."
              },
              "cmd_pin_ready": {
                "label": "Oznaka „PIN spreman“",
                "help": "Tekst prekrivanja naredbe koji se koristi kad tijek tipkovnice prijavi da je PIN spreman."
              }
            }
          },
          "sensor_alarm": {
            "title": "Prekrivanja senzora i alarma",
            "description": "Otvara oznake koje se koriste kad se na zaslonu pojavi aktivnost senzora, rezervno alarmno stanje ili opća prekrivanja naredbi.",
            "fields": {
              "sensor_title": {
                "label": "Naslov događaja senzora",
                "help": "Zaglavlje prikazano iznad trenutnog prekrivanja senzora ili događaja."
              },
              "sensor_fallback": {
                "label": "Rezervni naziv senzora",
                "help": "Koristi se kad iz Home Assistanta nije dostupan naziv senzora."
              },
              "alarm_fallback": {
                "label": "Rezervna oznaka alarma",
                "help": "Rezervna oznaka koja se koristi kad ploča treba opći naziv alarma."
              },
              "command_title": {
                "label": "Naslov naredbe",
                "help": "Zaglavlje prikazano iznad privremenih poruka o naredbama ili radnjama."
              }
            }
          },
          "pairing": {
            "title": "Poruke uparivanja",
            "description": "Otvara tekst koji se koristi tijekom načina uparivanja i za ishode uspjeh, duplikat ili neuspjeh.",
            "fields": {
              "pairing_title": {
                "label": "Naslov uparivanja",
                "help": "Zaglavlje prikazano dok je način uparivanja aktivan."
              },
              "pairing_result_title": {
                "label": "Naslov ishoda uparivanja",
                "help": "Zaglavlje prikazano pri prikazu ishoda uparivanja."
              },
              "pairing_success": {
                "label": "Tekst uspješnog uparivanja",
                "help": "Glavni tekst ishoda pri uspješnom uparivanju."
              },
              "pairing_duplicate": {
                "label": "Tekst dvostrukog uparivanja",
                "help": "Glavni tekst ishoda kad je senzor već poznat."
              },
              "pairing_fail": {
                "label": "Tekst neuspjelog uparivanja",
                "help": "Glavni tekst ishoda kad uparivanje ne uspije."
              }
            }
          },
          "commands": {
            "title": "Oznake naredbi i radnji",
            "description": "Otvara kratke oznake lokalne povratne informacije kad se ploča probudi, poveže, izgubi Wi-Fi, izvrši radnje ili pročita RFID/otisak prsta.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Ploča spremna",
                "help": "Prikazuje se kad se ploča pokrenula i spremna je."
              },
              "cmd_waiting_for_ha": {
                "label": "Čekanje HA",
                "help": "Prikazuje se dok naredba čeka Home Assistant ili kad veza s API-jem nije dostupna."
              },
              "cmd_ha_connected": {
                "label": "HA povezan",
                "help": "Prikazuje se kad se veza s HA API-jem vrati."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi izgubljen",
                "help": "Prikazuje se kad ploča izgubi Wi-Fi vezu."
              },
              "cmd_cleared": {
                "label": "Unos očišćen",
                "help": "Prikazuje se nakon što je radnja brisanja unosa obrisala upisani PIN."
              },
              "cmd_disarm_first": {
                "label": "Upozorenje: prvo razoružajte",
                "help": "Prikazuje se pri pokušaju naoružavanja dok se alarm oglasio."
              },
              "cmd_arm_home": {
                "label": "Naoružaj (kod kuće)",
                "help": "Oznaka radnje prikazana kad ploča traži „Naoružaj (kod kuće)“."
              },
              "cmd_arm_away": {
                "label": "Naoružaj (odsutan)",
                "help": "Oznaka radnje prikazana kad ploča traži „Naoružaj (odsutan)“."
              },
              "cmd_arm_night": {
                "label": "Naoružaj (noć)",
                "help": "Oznaka radnje prikazana kad ploča traži „Naoružaj (noć)“."
              },
              "cmd_arm_vacation": {
                "label": "Naoružaj (odmor)",
                "help": "Oznaka radnje prikazana kad ploča traži „Naoružaj (odmor)“."
              },
              "cmd_arm_custom_bypass": {
                "label": "Prilagođeno zaobilaženje",
                "help": "Oznaka radnje prikazana kad ploča traži prilagođeno zaobilaženje."
              },
              "cmd_disarm": {
                "label": "Razoružaj",
                "help": "Oznaka radnje prikazana kad ploča traži „Razoružaj“."
              },
              "cmd_pairing": {
                "label": "Radnja uparivanja",
                "help": "Oznaka radnje prikazana kad ploča pokrene uparivanje."
              },
              "cmd_no_action": {
                "label": "Nema radnje",
                "help": "Prikazuje se kad je tipka ili gumb namjerno mapiran da ne radi ništa."
              },
              "cmd_rfid_tag": {
                "label": "RFID oznaka",
                "help": "Prikazuje se kad se pročita RFID/NFC oznaka."
              },
              "cmd_finger": {
                "label": "Skeniranje prsta",
                "help": "Prikazuje se dok čitač otisaka prstiju čeka prst."
              },
              "cmd_finger_ok": {
                "label": "Prst prepoznat",
                "help": "Prikazuje se kad čitač otisaka prstiju prijavi uspješno podudaranje."
              },
              "cmd_finger_fail": {
                "label": "Prst nije prepoznat",
                "help": "Prikazuje se kad čitač otisaka prstiju prijavi da podudaranje nije pronađeno."
              }
            }
          }
        },
        "types": {
          "relay": "Most RF prijamnika na ESP32 koji u Home Assistant prosljeđuje spremljene pakete od 433 MHz.",
          "state_checker": "Ploča aktivnosti alarma na ESP32 s jednom LED-icom po senzoru i zajedničkim zaslonom stanja.",
          "alarm_panel": "Alarmna ploča na ESP32 s tipkovnicom i zaslonom, s neobaveznim tipkama, RC522 i čitačem otisaka prstiju.",
          "credential_reader": "Samostalni NFC čitač / čitač otisaka prstiju na ESP32 s neobaveznom lokalnom povratnom informacijom o stanju."
        }
      }
    },
    "validation": {
      "required": "Obavezno",
      "invalid": "Nevaljano"
    },
    "dialogs": {
      "confirmDelete": "Potvrdi brisanje",
      "confirm": "Potvrdi"
    },
    "notifications": {
      "title": "Obavijesti",
      "general": {
        "label": "Općenito",
        "shortcuts": {
          "title": "Prečaci",
          "devices": {
            "title": "Uređaji",
            "description": "Pregledajte uređaje za obavijesti i ponašanje nadjačavanja glasnoće.",
            "action": "Otvori uređaje"
          },
          "groups": {
            "title": "Skupine",
            "description": "Stvarajte i održavajte skupine obavijesti.",
            "action": "Otvori skupine"
          },
          "rules": {
            "title": "Pravila",
            "description": "Odaberite tko prima svaki događaj alarma.",
            "action": "Otvori pravila"
          },
          "escalation": {
            "title": "Eskalacija",
            "description": "Kontaktirajte dodatne ciljeve ako alarm ili SOS događaj ostane neriješen.",
            "action": "Otvori eskalaciju"
          },
          "reminder": {
            "title": "Podsjetnik",
            "description": "Podesite podsjetnike o još okinutom alarmu.",
            "action": "Otvori podsjetnik"
          },
          "messageEditor": {
            "title": "Uređivač poruka",
            "description": "Prilagodite tekst obavijesti po jeziku i događaju.",
            "action": "Otvori uređivač poruka"
          },
          "actionable": {
            "title": "Obavijesti s radnjama",
            "description": "Dopustite pouzdanim mobilnim obavijestima da nude sigurne radnje alarma i SOS-a.",
            "action": "Otvori obavijesti s radnjama"
          }
        }
      },
      "devices": {
        "label": "Uređaji",
        "defaultMode": "Zadani način obavijesti",
        "defaultModeHelp": "Koristi se za svaku vrstu obavijesti bez vlastitog načina na ovom uređaju, uključujući Alarm se oglasio i Podsjetnik o još okinutom alarmu. Ponašanje ozbiljnosti koje nikad niste promijenili slijedi ovaj način i nikad nije glasnije.",
        "severity": {
          "warning": "Upozorenje",
          "info": "Informacija",
          "critical": "Kritično",
          "emergency": "Hitno"
        },
        "severityBehavior": {
          "title": "Ponašanje ozbiljnosti",
          "description": "Odaberite šalje li svaka ozbiljnost tihe obavijesti, obavijesti s vibracijom ili sa zvukom.",
          "osWarning": "Operacijski sustavi telefona i dalje mogu primijeniti vlastita pravila zvuka i fokusa osim ako je nadjačavanje glasnoće omogućeno.",
          "resetDefaults": "Vrati zadano"
        },
        "volumeOverride": {
          "title": "Nadjačavanje glasnoće",
          "description": "Koristi kritične sadržaje obavijesti za odabrane ozbiljnosti kada je učinkoviti način Zvuk.",
          "allow": "Dopusti nadjačavanje glasnoće/uređaja",
          "severities": "Ozbiljnosti za nadjačavanje",
          "profile": "Profil nadjačavanja",
          "profileCritical": "Kritična obavijest",
          "profileAndroidAlarmStream": "Android alarmni tok",
          "profileIosCritical": "iOS kritično upozorenje",
          "warning": "Omogućite ovo samo za ozbiljnosti alarma koje trebaju probiti uobičajeno ponašanje glasnoće uređaja.",
          "test": "Pošalji probnu kritičnu obavijest",
          "testSent": "Probna obavijest poslana.",
          "testFailed": "Probna obavijest nije uspjela.",
          "lastTest": "Pojedinosti zadnjeg testa",
          "effectiveMode": "Učinkoviti način",
          "overrideActive": "Nadjačavanje aktivno",
          "service": "Usluga",
          "payloadPreview": "Pretpregled sadržaja",
          "platformUnknownChooseProfile": "Platforma nije prepoznata. Ručno odaberite Android alarmni tok ili iOS kritično upozorenje za pouzdano ponašanje nadjačavanja."
        },
        "platform": {
          "title": "Platforma",
          "detected": "Otkrivena platforma",
          "effective": "Učinkovita platforma",
          "source": "Izvor",
          "confidence": {
            "label": "Pouzdanost",
            "high": "Visoka",
            "medium": "Srednja",
            "low": "Niska",
            "unknown": "Nepoznato"
          },
          "override": "Nadjačavanje platforme",
          "auto": "Automatsko otkrivanje",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Nepoznato / konzervativno",
          "help": "Automatsko otkrivanje koristi metapodatke mobilne aplikacije Home Assistanta kada su dostupni. Ako je otkrivanje pogrešno, ručno odaberite Android ili iOS.",
          "detectedAndroidRecommendation": "Preporučeni profil nadjačavanja: Android alarmni tok.",
          "detectedIosRecommendation": "Preporučeni profil nadjačavanja: iOS kritično upozorenje.",
          "unknownWarning": "Platforma nije prepoznata. Ručno odaberite Android alarmni tok ili iOS kritično upozorenje za pouzdano ponašanje nadjačavanja.",
          "profileMismatchWarning": "Odabrani profil ne odgovara otkrivenoj platformi. RUBISE će ipak poštovati vaš izričiti profil.",
          "sources": {
            "mobile_app_device_info": "Podaci o uređaju mobilne aplikacije",
            "mobile_app_entities": "Entiteti mobilne aplikacije",
            "service_name": "Naziv usluge obavijesti",
            "device_id": "ID uređaja",
            "manual": "Ručno nadjačavanje",
            "auto": "Automatsko otkrivanje",
            "unknown": "Nepoznato"
          }
        },
        "defaultModeClarification": "Način odabran za vrstu obavijesti uvijek pobjeđuje. Inače obavijesti o alarmu, odgodi ulaza, naoružavanju i podsjetniku koriste ovaj zadani način, bez obzira na ozbiljnost koju postavlja naoružani način ili Uređivač poruka. SOS i pravila Upozorenja senzora koriste ponašanje ozbiljnosti u nastavku.",
        "receipts": {
          "title": "Praćenje potvrde primitka aplikacije Companion",
          "description": "Kada je podržano, zatražite od aplikacije Home Assistant Companion da potvrdi da je telefon primio ovu obavijest. Ovo ne dokazuje da ju je korisnik pročitao.",
          "automatic": "Automatski",
          "request": "Uvijek zatraži",
          "disabled": "Onemogućeno"
        },
        "setupMoved": {
          "open": "Otvori Uređaje za obavijesti",
          "enabled": "Omogućeno: {{count}}",
          "enabled_one": "Omogućeno: {{count}}",
          "enabled_few": "Omogućeno: {{count}}",
          "removed": "Uklonjeno: {{count}}",
          "removed_one": "Uklonjeno: {{count}}",
          "removed_few": "Uklonjeno: {{count}}",
          "total": "Aktivnih ciljeva: {{count}}",
          "total_one": "Aktivan cilj: {{count}}",
          "total_few": "Aktivna cilja: {{count}}",
          "title": "Postavljanje uređaja za obavijesti premješteno je",
          "help": "Skupine, pravila događaja, politike eskalacije, predlošci Uređivača poruka i povijest obavijesti ostaju u Obavijestima.",
          "description": "Otkrivanje uređaja, postavke isporuke, testiranje, popravak, sigurnost aplikacije Companion i uklanjanje sada se zajednički upravljaju u Uređajima."
        },
        "lockScreenPrivacy": {
          "full": "Prikaži puni sadržaj",
          "title": "Privatnost zaslona zaključavanja",
          "hide_sensitive": "Sakrij osjetljive pojedinosti",
          "generic": "Prikaži generičko upozorenje alarma",
          "hide_names": "Sakrij nazive korisnika i senzora",
          "duress": "Obavijesti o prisili uvijek koriste diskretno generičko upozorenje i nikad ne izlažu radnje niti medije.",
          "companionNote": "U aplikaciji Companion ovaj tekst zamjenjuje cijelo upozorenje, a ne samo prikaz zaslona zaključavanja, a skrivena upozorenja nemaju gumbe ni slike. Companion kopija telefona koji je prešao na RUBISE također slijedi strožu RUBISE postavku.",
          "description": "Odaberite što RUBISE aplikacija smije otkriti prije otključavanja telefona. Mjerodavni sandučić obavijesti ostaje nepromijenjen."
        },
        "alarmPresentation": {
          "title": "Upozorenje o okinutom alarmu",
          "description": "Kako ovaj uređaj prikazuje okinuti alarm ili SOS. Upozorenja o prisili uvijek ostaju diskretna.",
          "defaultsPanel": "Alarmni paneli počinju s upozorenjem preko cijelog zaslona i alarmnom sirenom.",
          "defaultsPersonal": "Osobni telefoni počinju s uobičajenom obavijesti.",
          "style": "Stil upozorenja",
          "styles": {
            "notification": "Obavijest",
            "full_screen": "Cijeli zaslon, preko zaslona zaključavanja"
          },
          "sound": "Zvuk",
          "sounds": {
            "default": "Isto kao postavke obavijesti",
            "alarm": "Alarmna sirena",
            "notification": "Zvuk obavijesti",
            "vibrate": "Samo vibracija",
            "silent": "Tiho"
          },
          "persistent": "Zadrži dok se ne obradi",
          "repeatSound": "Ponavljaj zvuk dok se ne otvori",
          "reset": "Koristi zadano"
        },
        "actionInput": {
          "title": "Gumbi alarma",
          "description": "Kako ovaj telefon potvrđuje Razoružaj, Utišaj sirenu i Lažni alarm iz obavijesti. PIN alarma je dovoljan, čak i sa zaslona zaključavanja.",
          "noScreenLock": "Ovaj telefon nema zaključavanje zaslona, pa se koristi PIN tipkovnica dok ga ne postavite.",
          "methods": {
            "device_unlock": "Otključaj ovaj telefon (bez PIN-a)",
            "pin_keypad": "Skočni prozor PIN tipkovnice",
            "pin_reply": "Upišite PIN u obavijesti"
          }
        },
        "receives": {
          "title": "Što ovaj uređaj prima",
          "description": "Vlasnik svakog telefona može ih promijeniti u RUBISE aplikaciji. Sigurnosna upozorenja i upozorenja koja označite kao uvijek uključena ne mogu se isključiti.",
          "loadFailed": "Popis se nije mogao učitati. Pokušajte ponovno.",
          "skipOwnActions": "Preskoči moje vlastite radnje",
          "skipOwnActionsHelp": "Ne obavještavaj ovaj uređaj kada je on sam naoružao ili razoružao alarm. Alarmi, SOS i pogreške uvijek stižu.",
          "reasons": {
            "groups": "Iz: {groups}",
            "direct": "Imenovano u pravilu",
            "sensorRules": "Iz pravila {rules}",
            "safety": "Uvijek uključeno zbog sigurnosti",
            "admin": "Uvijek uključeno (postavili ste vi)",
            "opt_in": "Ne šalje se njegovim skupinama; vlasnik ga može uključiti",
            "rule_off": "Isključeno u pravilima",
            "admins_only": "Samo administratori mogu ovo uključiti",
            "not_offered": "Nije ponuđeno ovom uređaju"
          },
          "viaPerson": "kao {{name}}"
        },
        "phoneSettings": {
          "title": "Ovaj telefon primjenjuje vlastite postavke obavijesti",
          "upToDate": "Ažurno s Home Assistantom",
          "waiting": "Čeka se da telefon sinkronizira najnovije promjene"
        }
      },
      "groupTab": "Skupine",
      "rules": "Pravila",
      "reminder": "Podsjetnik",
      "enableNotifications": "Omogući obavijesti",
      "enableNotificationsHelp": "Dopušta RUBISE Home Alarmu slanje obavijesti na podešene ciljeve.",
      "noTargets": "Nijedan cilj obavijesti nije podešen.",
      "silent": "Tiho",
      "vibrate": "Vibracija",
      "sound": "Zvuk",
      "sameAsNotificationMode": "Isto kao način obavijesti",
      "customEventMeta": "Prilagođeni događaj: {{event}}",
      "notificationLanguage": "Jezik obavijesti",
      "delivery": "Isporuka",
      "deliveryHelp": "Ovaj cilj šalje prilagođene događaje umjesto mobilnih obavijesti.",
      "notificationMode": "Način obavijesti",
      "notificationModeHelp": "Određuje kako ovaj uređaj prima obavijesti.",
      "escalation": "Eskalacija",
      "escalationHelp": "Ponavljaj obavijesti dok alarm ostaje aktivan.",
      "repeatInterval": "Interval ponavljanja (sekunde)",
      "maxRepeats": "Najveći broj ponavljanja",
      "maxRepeatsHelp": "0 = ponavljaj dok alarm više nije aktivan.",
      "escalationOverride": "Način eskalacije",
      "virtualAllHelp": "Virtualna skupina koja sadrži svaki omogućeni uređaj za obavijesti.",
      "builtInGroupHelp": "Ugrađena skupina kojom upravlja RUBISE Home Alarm.",
      "customGroupHelp": "Prilagođena skupina ciljeva obavijesti.",
      "noDevices": "Nema uređaja.",
      "noEnabledDevices": "Nema omogućenih uređaja.",
      "customGroups": "Prilagođene skupine",
      "customGroupsHelp": "Stvorite skupine obavijesti za višekratnu uporabu u pravilima.",
      "addGroup": "Dodaj skupinu",
      "editGroup": "Uredi skupinu",
      "addNotificationGroup": "Dodaj skupinu obavijesti",
      "groupName": "Naziv skupine",
      "groupNameRequired": "Naziv skupine je obavezan.",
      "internalKey": "Interni ključ",
      "builtInFixedKey": "Ova ugrađena skupina koristi fiksni ključ.",
      "members": "Članovi",
      "noTargetsConfigured": "Nijedan cilj nije podešen.",
      "nobody": "Nitko",
      "ruleHelp": "Odaberite koje skupine ili uređaji primaju svaku vrstu događaja.",
      "disabled": "onemogućeno",
      "enabled": "omogućeno",
      "notifyGroups": "Obavijesti skupine",
      "stillTriggeredReminder": "Podsjetnik o aktivnosti pri još okinutom alarmu",
      "stillTriggeredReminderHelp": "Nakon stanke pošaljite podsjetnik dok alarm ostaje okinut. Zadržite obaveznu novu aktivnost senzora za podsjetnike vezane uz aktivnost ili je isključite za podsjetnike prema mjeraču vremena.",
      "requireNewSensorEvent": "Zahtijevaj novu aktivnost senzora",
      "requireNewSensorEventHelp": "Kada je omogućeno, podsjetnici se šalju tek nakon nove aktivnosti senzora poslije stanke. Isključite za slanje podsjetnika prema mjeraču vremena dok alarm ostaje okinut.",
      "useWatchdogDelay": "Koristi istek okidanja kao stanku",
      "useWatchdogDelayHelp": "Koristite istek okidanja naoružanog načina kao stanku podsjetnika o aktivnosti.",
      "customDelay": "Stanka podsjetnika o aktivnosti (sekunde)",
      "eventTypes": {
        "alarm_triggered": "Alarm se oglasio",
        "alarm_armed": "Alarm naoružan",
        "alarm_disarmed": "Alarm razoružan",
        "failed_pin": "Neuspješan PIN",
        "locked_out": "Račun zaključan",
        "sensor_anomaly": "Anomalija senzora",
        "sos_triggered": "SOS / prisila",
        "entry_delay_started": "Odgoda ulaza započela",
        "alarm_still_triggered_reminder": "Alarm je još okinut (podsjetnik)",
        "sensor_offline": "Senzor izvan mreže",
        "sensor_battery_low": "Slaba baterija senzora",
        "sensor_tamper": "Senzor sabotiran",
        "sensor_alert": "Upozorenja senzora",
        "armed_with_open_sensors": "Naoružano s otvorenim senzorima"
      },
      "groups": {
        "builtin": {
          "all": "Svi uređaji",
          "securityAdmin": "Sigurnosni administrator"
        }
      },
      "notifyGroupsLabel": "Obavijesti skupine",
      "modes": {
        "silent": "Tiho",
        "vibrate": "Vibracija",
        "sound": "Zvuk"
      },
      "messageEditor": {
        "title": "Uređivač poruka",
        "description": "Prilagodite naslove i poruke obavijesti. Predlošci se mogu nadjačati globalno po jeziku ili za određeni uređaj za obavijesti. Ako je prilagođeni predložak nevaljan, RUBISE se vraća na sigurne zadane vrijednosti kako obavijesti nikad ne bi bile blokirane.",
        "enableCustomTemplates": "Omogući prilagođene predloške poruka",
        "enableCustomTemplatesHelp": "Kada je onemogućeno, RUBISE koristi ugrađene zadane vrijednosti jezika za svaku obavijest.",
        "language": {
          "label": "Jezik",
          "devicesUsing": "Uređaja koji koriste ovaj jezik obavijesti: {count}.",
          "impact": "Promjene ovdje utječu na uređaje: {count}, osim ako nemaju vlastito nadjačavanje uređaja."
        },
        "eventType": {
          "label": "Vrsta događaja",
          "defaultDescription": "Predložak za ovaj događaj obavijesti."
        },
        "editor": "Predložak",
        "titleField": "Naslov",
        "messageField": "Poruka",
        "subtitleField": "Podnaslov",
        "imageField": "Slika obavijesti",
        "imageHelp": "Neobavezna putanja Home Assistanta koja počinje s /api/ ili /local/. RUBISE izravno preuzima jednu sliku s prijavljenim računom; preusmjeravanja, nepodržane vrste i datoteke veće od 2 MB se odbijaju.",
        "imagePreview": "Slika: {path}",
        "advancedActions": "Neobavezne oznake radnji",
        "primaryAction": "Oznaka primarne radnje",
        "secondaryAction": "Oznaka sekundarne radnje",
        "actionLabelsHelp": "Oznake radnji spremaju se za podržane platforme obavijesti. Ostavite prazno za nasljeđivanje zadanih vrijednosti.",
        "placeholders": {
          "title": "Dostupni rezervirani izrazi",
          "description": "Kliknite rezervirani izraz da ga kopirate. Dopušteni su samo navedeni rezervirani izrazi; nepoznati ili nesigurni odbijaju se pri provjeri. Za tekst prilagođen primatelju koristite prevedene rezervirane izraze oznaka kao što su {mode_label}, {alarm_state_label} i {severity_label}.",
          "translatedLabels": "Prevedene oznake",
          "translatedLabelsHelp": "Koristite ih za stanja alarma, načine, ozbiljnost, vrste senzora, izvore, radnje, rezultate i razloge na odabranom jeziku obavijesti.",
          "namesAndIds": "Nazivi i ID-ovi",
          "namesAndIdsHelp": "Nazivi i identifikatori iz događaja, kao što su pojedinosti o senzoru, zoni, korisniku, događaju, pravilu ili rasporedu.",
          "timing": "Vrijeme",
          "timingHelp": "Čitljivi rezervirani izrazi vremena kao što su {duration_text} i {remaining_text} lokalizirani su za odabrani jezik obavijesti.",
          "rawAdvanced": "Sirove napredne vrijednosti",
          "rawAdvancedHelp": "Sirovi rezervirani izrazi mogu biti korisni za dijagnostiku ili vanjske automatizacije, ali mogu prikazati pohranjene ID-ove poput armed_home.",
          "other": "Ostali rezervirani izrazi",
          "otherHelp": "Dodatne sigurne vrijednosti koje podržava ovaj događaj obavijesti."
        },
        "preview": {
          "title": "Pretpregled",
          "action": "Pretpregledaj poruku",
          "ok": "Pretpregled u redu",
          "invalid": "Nevaljan predložak"
        },
        "defaultPreview": "Zadano jezika",
        "customPreview": "Prilagođeni pretpregled",
        "resetEvent": "Poništi događaj",
        "resetLanguage": "Poništi jezik",
        "resetAll": "Poništi sve predloške",
        "sendTest": "Pošalji test",
        "testTarget": "Testni cilj",
        "selectTarget": "Odaberite uređaj ili skupinu",
        "testHelp": "Šalje probnu obavijest s uzorkom podataka događaja. Usmjeravanje i ponašanje ozbiljnosti ostaju nepromijenjeni.",
        "testSent": "Probna obavijest poslana.",
        "saved": "Predložak obavijesti spremljen.",
        "futureReady": "Ova vrsta događaja dostupna je za predloške, ali je trenutni cjevovod možda još ne emitira.",
        "emergencyWarning": "Poruke o SOS-u, prisili i okinutom alarmu su hitne poruke. Neka budu jasne i prepoznatljive.",
        "fallback": {
          "custom": "Koristi se prilagođeni predložak",
          "languageDefault": "Koristi se zadano jezika",
          "englishDefault": "Koristi se englesko zadano",
          "hardcoded": "Koristi se hitna zamjena"
        },
        "validation": {
          "empty_required": "Ovo polje je obavezno za ovaj hitni događaj",
          "unsupported_syntax": "Podržani su samo jednostavni rezervirani izrazi {name}. Zagrade, uglate zagrade, | i ; nisu dopušteni.",
          "invalid_media_path": "Koristite sigurnu putanju slike Home Assistanta /api/ ili /local/",
          "media_placeholders_not_supported": "Putanje slika ne mogu sadržavati rezervirane izraze",
          "unknown_placeholder": "Nepoznat rezervirani izraz",
          "sensitive_placeholder": "Osjetljivi rezervirani izrazi nisu dopušteni",
          "too_long": "Tekst je predug",
          "missing_recommended_placeholder": "Preporučeni rezervirani izraz nedostaje",
          "critical_terms_missing": "Hitni predlošci moraju jasno navesti vrstu hitnog slučaja",
          "target_required": "Odaberite testni cilj",
          "save_failed": "Spremanje nije uspjelo",
          "preview_failed": "Pretpregled nije uspio",
          "test_failed": "Test nije uspio",
          "invalid": "Nevaljan predložak",
          "errorTitle": "Pogreška predloška",
          "raw_duration_seconds": "Ovo koristi sirove sekunde. Koristite {duration_text} ili {remaining_text} za prirodniju obavijest.",
          "raw_enum_placeholder": "Ovaj rezervirani izraz umeće internu vrijednost. Koristite odgovarajući rezervirani izraz *_label za preveden tekst obavijesti."
        },
        "importExport": "Uvoz / izvoz",
        "importExportHelp": "Izvezite samo prilagođena nadjačavanja. Uvozi se provjeravaju prije nego zamijene trenutna nadjačavanja.",
        "exportTemplates": "Izvezi predloške",
        "importTemplates": "Uvezi predloške",
        "importJson": "JSON predložaka",
        "importInvalidJson": "Uvoz predložaka mora biti valjan JSON.",
        "importFailed": "Uvoz predložaka nije uspio.",
        "importSucceeded": "Uvoz predložaka dovršen.",
        "loadFailed": "Učitavanje predložaka obavijesti nije uspjelo.",
        "updateFailed": "Ažuriranje predložaka obavijesti nije uspjelo.",
        "resetFailed": "Poništavanje predložaka obavijesti nije uspjelo.",
        "exportFailed": "Izvoz predložaka nije uspio.",
        "scope": {
          "label": "Opseg uređivanja",
          "language": "Jezik",
          "device": "Uređaj"
        },
        "device": {
          "label": "Uređaj",
          "fallback": "Jezik uređaja: {language}. Povratni redoslijed: nadjačavanje uređaja, zatim nadjačavanje jezika, zatim zadana vrijednost jezika, zatim engleska zadana vrijednost.",
          "inheritsLanguage": "Ovaj uređaj trenutno nasljeđuje prilagođeni predložak jezika {language} dok ne spremite nadjačavanje uređaja."
        },
        "titleTemplate": {
          "label": "Predložak naslova"
        },
        "bodyTemplate": {
          "label": "Predložak poruke"
        },
        "resetDevice": "Poništi uređaj",
        "fallbackChain": "Nadjačavanje uređaja -> nadjačavanje jezika -> zadano jezika -> englesko zadano -> hitna zamjena",
        "statusHelp": "Odabrani predložak automatski slijedi lanac zamjene. Nevaljan prilagođeni tekst zanemaruje se pri isporuci.",
        "actions": {
          "save": "Spremi nadjačavanje",
          "reset": "Vrati na zadano",
          "test": "Pošalji probnu obavijest",
          "import": "Uvezi predloške",
          "export": "Izvezi predloške",
          "saveLanguageOverride": "Spremi nadjačavanje jezika",
          "saveDeviceOverride": "Spremi nadjačavanje uređaja",
          "resetThisEvent": "Poništi ovaj događaj",
          "resetSelectedLanguage": "Poništi odabrani jezik",
          "resetSelectedDevice": "Poništi odabrani uređaj",
          "resetAllCustomTemplates": "Poništi sve prilagođene predloške"
        },
        "status": {
          "usingDefault": "Koristi se zadano",
          "languageOverride": "Aktivno prilagođeno nadjačavanje jezika",
          "deviceOverride": "Aktivno prilagođeno nadjačavanje uređaja",
          "deviceAndLanguageOverride": "Nadjačavanje uređaja aktivno; postoji i nadjačavanje jezika",
          "inheritsLanguageOverride": "Nasljeđuje se nadjačavanje jezika",
          "invalidIgnored": "Nevaljano nadjačavanje zanemareno",
          "unsavedChanges": "Nespremljene promjene",
          "languageOverrideActive": "Aktivno prilagođeno nadjačavanje jezika",
          "deviceOverrideActive": "Aktivno prilagođeno nadjačavanje uređaja",
          "languageOverrideAvailable": "Nadjačavanje jezika dostupno"
        },
        "errors": {
          "unknownPlaceholder": "Nepoznat rezervirani izraz",
          "noDevices": "Još nije podešen nijedan uređaj za obavijesti. Dodajte uređaj za obavijesti prije stvaranja nadjačavanja poruka za pojedini uređaj.",
          "saveFailed": "Spremanje nije uspjelo",
          "previewFailed": "Pretpregled nije uspio"
        },
        "confirmReset": {
          "title": "Poništiti predložak obavijesti?",
          "body": "Poništiti ovo nadjačavanje na naslijeđeno zadano? Isporuka će se nastaviti koristeći lanac zamjene.",
          "allBody": "Poništiti sve prilagođene predloške obavijesti? Ugrađene zadane vrijednosti jezika se zadržavaju."
        },
        "mode": {
          "languageTemplates": "Predlošci jezika",
          "deviceTemplates": "Predlošci uređaja"
        },
        "languageList": {
          "title": "Predlošci jezika",
          "deviceCount": "Uređaja: {count}",
          "customCount": "Prilagođenih predložaka: {count}",
          "usingDefaults": "Koriste se zadane vrijednosti"
        },
        "deviceList": {
          "title": "Predlošci uređaja",
          "customCount": "Nadjačavanja uređaja: {count}",
          "usingInherited": "Koriste se predlošci jezika/zadani predlošci"
        },
        "inheritedPreview": "Naslijeđena zamjena",
        "devicePreview": "Prilagođeni pretpregled uređaja",
        "resetOptions": "Mogućnosti poništavanja",
        "resetOptionsHelp": "Radnje poništavanja uklanjaju samo prilagođena nadjačavanja. Ugrađene zadane vrijednosti i zamjensko ponašanje sigurno za reviziju ostaju dostupni.",
        "fallbackOrder": {
          "title": "Redoslijed zamjene",
          "view": "Prikaži redoslijed zamjene",
          "deviceOverride": "Nadjačavanje uređaja",
          "languageOverride": "Nadjačavanje jezika",
          "languageDefault": "Zadano jezika",
          "englishDefault": "Englesko zadano",
          "emergencyFallback": "Hitna zamjena"
        },
        "warnings": {
          "title": "Upozorenje predloška",
          "saveAnyway": "Ipak spremi",
          "ignoreForTemplate": "Zanemari za ovaj predložak",
          "insertPlaceholder": "Umetni {placeholder}",
          "missingPlaceholder": {
            "title": "Preporučeni rezervirani izraz nedostaje: {placeholder}",
            "description": "Ovaj rezervirani izraz umeće RUBISE-ov preveden status alarma ili vrijednost događaja, kao što su Okinut, Naoružano – kod kuće ili Razoružano. Može pomoći primateljima da shvate što je izazvalo obavijest, ali ga možete izostaviti ako je vaša prilagođena formulacija jasnija."
          },
          "emergencyClarity": {
            "title": "Upozorenje o jasnoći hitnog slučaja",
            "description": "Ova se obavijest koristi za SOS, prisilu, paniku ili hitne situacije. Neka vrsta hitnog slučaja bude jasna primatelju. Možete koristiti {incident_type}, {source}, {time} ili vlastitu jasnu formulaciju na ovom jeziku."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} prikazuje pohranjenu vrijednost, a ne preveden tekst",
            "description": "Ovo umeće internu vrijednost, kao što je armed_home. Koristite {replacement} kada primatelji trebaju vidjeti tekst na jeziku svojih obavijesti."
          }
        },
        "stateLabels": {
          "title": "Oznake stanja",
          "description": "{alarm_state_label}, {mode_label} i {severity_label} koriste RUBISE-ove prevedene oznake za odabrani jezik obavijesti. Sirovi rezervirani izrazi poput {mode} ostaju dostupni za napredne ili dijagnostičke predloške.",
          "triggered": "Okinut",
          "armedHome": "Naoružano – kod kuće",
          "armedAway": "Naoružano – odsutan",
          "disarmed": "Razoružano",
          "pending": "Na čekanju",
          "sosTriggered": "SOS / Prisila okinuta",
          "sosCleared": "SOS / Prisila poništena"
        },
        "unsaved": {
          "title": "Nespremljene promjene predloška",
          "body": "Imate nespremljene promjene predloška. Spremite ih, odbacite ih ili odustanite da biste nastavili uređivati.",
          "save": "Spremi",
          "discard": "Odbaci",
          "cancel": "Odustani"
        },
        "actionLabels": {
          "acknowledge": "Potvrdi primitak",
          "arm": "Naoružaj",
          "arm_now": "Naoružaj odmah",
          "clear": "Zatvori",
          "clear_with_pin": "Zatvori PIN-om",
          "disarm": "Razoružaj",
          "disarm_with_pin": "Razoružaj PIN-om",
          "false_alarm": "Lažni alarm",
          "false_alarm_with_pin": "Lažni alarm (PIN)",
          "open": "Radnja otvaranja",
          "open_rubise": "Otvori RUBISE",
          "silence": "Radnja utišavanja",
          "silence_siren": "Utišaj sirenu",
          "silence_siren_with_pin": "Utišaj sirenu (PIN)"
        },
        "delivery": {
          "title": "Ponašanje isporuke",
          "description": "Odaberite kako se ovaj događaj isporučuje. Ovo određuje ponašanje tihog, vibracije, zvuka i nadjačavanja glasnoće, a ne tekst poruke.",
          "resolved": "Određena isporuka: {behavior} iz: {source}.",
          "preview": "Isporuka: {behavior} iz: {source}.",
          "guideTitle": "Vodič za ponašanje isporuke",
          "guide": "Zadano događaja zadržava RUBISE-ovo preporučeno ponašanje za odabranu vrstu obavijesti. Zadano uređaja koristi zadani način Tiho, Vibracija ili Zvuk svakog ciljnog uređaja. Opcije ozbiljnosti koriste tablicu ponašanja ozbiljnosti tog uređaja i mogu koristiti nadjačavanje glasnoće ako ga uređaj dopušta.",
          "options": {
            "inherit": "Koristi zadano događaja",
            "device_default": "Koristi zadani način uređaja",
            "info": "Informacija",
            "warning": "Upozorenje",
            "critical": "Kritično",
            "emergency": "Hitno",
            "rule_severity": "Koristi ozbiljnost pravila"
          },
          "optionDescriptions": {
            "inherit": "Koristi RUBISE-ovo zadano ponašanje isporuke za ovu vrstu događaja.",
            "device_default": "Koristi zadani način obavijesti svakog ciljnog uređaja. Ovo je uobičajeni put životnog ciklusa alarma.",
            "info": "Isporuči kao Informaciju koristeći ponašanje ozbiljnosti Informacija svakog uređaja.",
            "warning": "Isporuči kao Upozorenje koristeći ponašanje ozbiljnosti Upozorenje svakog uređaja.",
            "critical": "Isporuči kao Kritično koristeći ponašanje ozbiljnosti Kritično svakog uređaja.",
            "emergency": "Isporuči kao Hitno koristeći ponašanje ozbiljnosti Hitno svakog uređaja.",
            "rule_severity": "Koristi ozbiljnost koju nosi pravilo Upozorenja senzora ili kontekst događaja."
          },
          "sources": {
            "runtime_override": "nadjačavanje pretpregleda",
            "device_override": "nadjačavanje uređaja",
            "language_override": "nadjačavanje jezika",
            "event_default": "zadano događaja",
            "safe_fallback": "sigurna zamjena"
          },
          "testResult": "Zadnji test koristio je {behavior} iz: {source}. Učinkoviti način: {mode}. Nadjačavanje glasnoće: {override}.",
          "ruleSeverityUnavailable": "Ozbiljnost pravila prikazuje se samo za vrste obavijesti koje nose ozbiljnost pravila ili događaja, kao što su Upozorenja senzora.",
          "recommendations": {
            "general": "Koristite zadano događaja osim ako ovaj događaj ne treba namjerno nadjačavanje isporuke.",
            "alarm": "Preporučeno za događaje životnog ciklusa alarma: Koristi zadani način uređaja, tako da obavijesti vezane uz alarm slijede zadani način obavijesti svakog uređaja.",
            "sos": "Preporučeno za SOS / Prisila događaje: ozbiljnost Hitno, osim ako pravilo tihe prisile namjerno drži isporuku tihom.",
            "sensorAlert": "Preporučeno za Upozorenja senzora: Koristi ozbiljnost pravila, tako da svako pravilo upozorenja odlučuje je li obavijest informacija, upozorenje, kritična ili hitna."
          },
          "selected": "Odabrano: {behavior}",
          "useEventDefaultWithValue": "Koristi zadano događaja · {behavior}",
          "useInheritedWithValue": "Koristi naslijeđeno ponašanje · {behavior} iz: {source}",
          "fromSource": "{behavior} iz: {source}",
          "effective": "Učinkovito: {behavior}",
          "sourceLabel": "Izvor: {source}",
          "behavior": {
            "inherit": "Naslijeđeno ponašanje",
            "device_default": "Zadani način uređaja",
            "info": "Informacija",
            "warning": "Upozorenje",
            "critical": "Kritično",
            "emergency": "Hitno",
            "rule_severity": "Ozbiljnost pravila"
          },
          "source": {
            "runtime_override": "Nadjačavanje pretpregleda",
            "device_override": "Nadjačavanje uređaja",
            "language_override": "Nadjačavanje jezika",
            "event_default": "Zadano događaja",
            "rule_severity": "Pravilo Upozorenja senzora",
            "safe_fallback": "Sigurna zamjena",
            "invalid_fallback": "Nevaljana zamjena",
            "languageOverrideNamed": "Nadjačavanje jezika: {language}",
            "deviceOverrideNamed": "Nadjačavanje uređaja: {device}"
          },
          "receipts": {
            "title": "Potvrda primitka u aplikaciji Companion",
            "description": "Zatražite od aplikacije Home Assistant Companion da potvrdi da je ova obavijest stigla na mobilni uređaj. Nepodržani ciljevi i dalje se prikazuju samo kao prihvaćeni od Home Assistanta.",
            "inherit": "Koristi postavke uređaja i povijesti",
            "request": "Zatraži potvrdu primitka",
            "disabled": "Ne traži potvrde primitka"
          },
          "modeSeverityInheritance": "Za Alarm se oglasio i Podsjetnik o još okinutom alarmu, Naslijedi koristi ozbiljnost naoružanog načina zabilježenu kada događaj započne. Izričiti odabir Uređivača poruka ima prednost; izričit odabir Zadano uređaja zaobilazi ozbiljnost načina."
        },
        "testFailed": "Probna obavijest nije se mogla poslati.",
        "rubise": {
          "deviceDeliveryNote": "Ovaj telefon koristi aplikaciju RUBISE. Naslov, tekst i oznake gumba prikazuju se onako kako ih napišete. Težina bira samo između kritične i hitne; zvuk, vibracija i nadjačavanje glasnoće vrijede samo za telefone s aplikacijom Companion.",
          "companionBehavior": "Slijedi odabrano ponašanje: zvuk, vibraciju, kanal obavijesti i nadjačavanje glasnoće gdje ih uređaj dopušta.",
          "appBehavior": "Prikazuje vaš naslov, tekst i gumbe. Alarmne obavijesti, SOS i prisila uvijek koriste alarmni kanal, težina bira između kritične i hitne, a prisila ostaje tiha. Prilagođene postavke obavijesti na telefonu mogu učiniti upozorenja diskretnijima.",
          "lengthHint": "Pri slanju putem oblaka telefoni s aplikacijom RUBISE prikazuju do 128 bajtova naslova i 512 bajtova teksta.",
          "actionLengthHint": "Pri slanju putem oblaka telefoni s aplikacijom RUBISE prikazuju do 40 znakova po oznaci gumba.",
          "titleCut": "Ovaj je naslov dulji od 128 bajtova i bit će skraćen pri slanju putem oblaka.",
          "bodyCut": "Ovaj je tekst dulji od 512 bajtova i bit će skraćen pri slanju putem oblaka.",
          "speechNote": "Glasovna upozorenja koja ne smiju izgovarati imena koriste vaš tekst samo ako ne sadrži rezervirana mjesta za osobu, senzor ili zonu. Inače koriste zadani tekst.",
          "lockScreenNote": "Ako telefon na zaključanom zaslonu skriva pojedinosti obavijesti, aplikacija RUBISE tamo prikazuje svoj opći tekst umjesto ove poruke.",
          "previewTitle": "Pregled aplikacije RUBISE: {{device}}",
          "previewSeverity": "Prikazuje se kao: {{severity}}",
          "severity": {
            "emergency": "Hitno (alarmni kanal)",
            "critical": "Kritično (alarmni kanal)",
            "high": "Visok prioritet",
            "app_default": "Zadano aplikacije"
          }
        },
        "textFallback": "Ako nema vlastiti tekst, ovaj događaj koristi vaš tekst za „{{event}}”."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm se oglasio",
        "alarmDisarmed": "Alarm razoružan",
        "alarmArmed": "Alarm naoružan",
        "alarmArmedHome": "Naoružaj – kod kuće",
        "alarmArmedAway": "Naoružaj – odsutan",
        "alarmArmedNight": "Naoružaj – noć",
        "alarmArmedVacation": "Naoružaj – odmor",
        "alarmArmedCustomBypass": "Naoružaj – prilagođeno zaobilaženje",
        "alarmPending": "Alarm na čekanju",
        "entryDelay": "Odgoda ulaza",
        "exitDelay": "Odgoda izlaza",
        "invalidPin": "Nevaljan PIN",
        "failedPin": "Neuspješan PIN",
        "pinLockout": "Zaključavanje PIN-a",
        "lockedOut": "Zaključavanje sustava",
        "sensorAlert": "Upozorenje senzora",
        "zoneAlert": "Upozorenje zone",
        "sosIncidentCreated": "SOS događaj stvoren",
        "sosIncidentCleared": "SOS događaj zatvoren",
        "duressIncidentCreated": "Događaj prisile stvoren",
        "duressIncidentCleared": "Događaj prisile zatvoren",
        "sosTriggered": "SOS / Prisila okinuta",
        "reminderAlarmActive": "Podsjetnik da je alarm još aktivan",
        "alarmStillActive": "Alarm je još aktivan",
        "reminderSensorOpen": "Podsjetnik da je senzor još otvoren",
        "sensorAnomaly": "Anomalija senzora",
        "rfBridgeSensorEvent": "Događaj senzora RF Bridge",
        "rfBridgeWarning": "Upozorenje RF Bridge",
        "esphomePanelCommandResult": "Rezultat naredbe ESPHome panela",
        "vacationScheduleRun": "Pokretanje rasporeda odmora",
        "alarmSchedulerRun": "Pokretanje planera alarma",
        "actionScheduleRun": "Pokretanje rasporeda radnji",
        "alarmEscalation": "Eskalacija alarma",
        "sosEscalation": "Eskalacija SOS-a",
        "duressEscalation": "Eskalacija prisile",
        "alarmTriggeredActionable": "Alarm se oglasio, s radnjama",
        "sosIncidentCreatedActionable": "SOS događaj stvoren s radnjama",
        "duressIncidentCreatedActionable": "Događaj prisile stvoren s radnjama",
        "notificationActionResult": "Rezultat radnje obavijesti",
        "alarmActionDisarmAccepted": "Razoružavanje alarma prihvaćeno",
        "alarmActionDisarmRejected": "Razoružavanje alarma odbijeno",
        "sosActionClearAccepted": "Zatvaranje SOS-a prihvaćeno",
        "sosActionClearRejected": "Zatvaranje SOS-a odbijeno",
        "sosActionAcknowledgeAccepted": "Potvrda primitka SOS-a prihvaćena",
        "sosActionAcknowledgeRejected": "Potvrda primitka SOS-a odbijena",
        "notificationActionExpired": "Radnja obavijesti istekla",
        "notificationActionNoLongerApplies": "Radnja obavijesti više ne vrijedi",
        "alarmStillTriggeredReminder": "Podsjetnik da je alarm još okinut",
        "alarmStillTriggeredReminderActionable": "Podsjetnik da je alarm još okinut s radnjama",
        "sosStillActiveReminder": "Podsjetnik da je SOS još aktivan",
        "sosStillActiveReminderActionable": "Podsjetnik da je SOS još aktivan s radnjama",
        "duressStillActiveReminder": "Podsjetnik da je prisila još aktivna",
        "duressStillActiveReminderActionable": "Podsjetnik da je prisila još aktivna s radnjama",
        "entryDelayStarted": "Odgoda ulaza započela",
        "entryDelayStartedActionable": "Odgoda ulaza započela s radnjama",
        "entryDelayActionDisarmAccepted": "Razoružavanje u odgodi ulaza prihvaćeno",
        "entryDelayActionDisarmRejected": "Razoružavanje u odgodi ulaza odbijeno",
        "phoneDepartureQuickArmPrompt": "Upit Brzog naoružavanja pri odlasku telefona",
        "smartArmConfirmation": "Potvrda pametnog naoružavanja",
        "phoneDepartureArmSuccess": "Naoružavanje pri odlasku telefona uspjelo",
        "phoneDepartureArmBlocked": "Naoružavanje pri odlasku telefona blokirano",
        "phoneDepartureArmFailed": "Naoružavanje pri odlasku telefona neuspješna",
        "phoneDepartureArmSkipped": "Naoružavanje pri odlasku telefona preskočeno",
        "armRequestAlreadyArmed": "Zahtjev za naoružavanje, alarm već naoružan",
        "sensorTamper": "Sabotaža senzora",
        "sensorOffline": "Senzor izvan mreže",
        "sensorBatteryLow": "Slaba baterija senzora",
        "alarmActionSilenceAccepted": "Utišavanje sirene prihvaćeno",
        "alarmActionSilenceRejected": "Utišavanje sirene odbijeno",
        "armedWithOpenSensors": "Naoružano s otvorenim senzorima",
        "userAbsenceStarted": "Odsutnost započela",
        "userAbsenceEnded": "Odsutnost završila",
        "tagUsed": "Korištena oznaka"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Šalje se kada alarm prijeđe u okinuto stanje.",
        "alarm_disarmed": "Šalje se kada se alarm razoružava.",
        "alarm_armed": "Šalje se kada se alarm naoružava.",
        "alarm_armed_home": "Šalje se kada se naoruža način Kod kuće.",
        "alarm_armed_away": "Šalje se kada se naoruža način Odsutan.",
        "alarm_armed_night": "Šalje se kada se naoruža način Noć.",
        "alarm_armed_vacation": "Šalje se kada se naoruža način Odmor.",
        "alarm_armed_custom_bypass": "Šalje se kada se naoruža način Prilagođeno zaobilaženje.",
        "alarm_pending": "Šalje se tijekom odgode ulaza ili izlaza.",
        "entry_delay": "Šalje se kada započne odgoda ulaza.",
        "exit_delay": "Šalje se kada započne odgoda izlaza.",
        "invalid_pin": "Šalje se kada se unese nevaljan PIN.",
        "failed_pin": "Šalje se kada pokušaj unosa PIN-a ne uspije.",
        "pin_lockout": "Šalje se kada je zaključavanje PIN-a aktivno.",
        "locked_out": "Šalje se kada je sustav zaključan.",
        "sensor_alert": "Šalje se kada se pokrene pravilo Upozorenja senzora.",
        "zone_alert": "Šalje se kada se pokrene pravilo Upozorenja zone.",
        "sos_incident_created": "Šalje se kada se stvori SOS hitni događaj.",
        "sos_incident_cleared": "Šalje se kada se SOS događaj zatvori.",
        "duress_incident_created": "Šalje se kada se koristi PIN prisile ili izvor prisile.",
        "duress_incident_cleared": "Šalje se kada se događaj prisile zatvori.",
        "sos_triggered": "Šalje se kada se okine SOS ili prisila.",
        "reminder_alarm_active": "Šalje se kada je alarm još aktivan i podsjetnici su omogućeni.",
        "alarm_still_active": "Šalje se dok alarm ostaje aktivan.",
        "reminder_sensor_open": "Šalje se kada nadzirani senzor ostane otvoren.",
        "sensor_anomaly": "Šalje se kada RUBISE prijavi anomaliju senzora.",
        "rf_bridge_sensor_event": "Šalje se za obavijesti o aktivnosti senzora RF Bridge.",
        "rf_bridge_warning": "Šalje se za obavijesti upozorenja RF Bridge.",
        "esphome_panel_command_result": "Šalje se kada naredba ESPHome panela prijavi rezultat.",
        "vacation_schedule_run": "Šalje se kada se pokrene raspored odmora.",
        "alarm_scheduler_run": "Šalje se kada se pokrene raspored alarma.",
        "action_schedule_run": "Šalje se kada se pokrene raspored radnji.",
        "alarm_escalation": "Šalje se kada se pokrene eskalacija alarma nakon što alarm ostane okinut.",
        "sos_escalation": "Šalje se kada se pokrene eskalacija SOS-a nakon što događaj ostane aktivan.",
        "duress_escalation": "Šalje se kada se pokrene eskalacija prisile nakon što događaj prisile ostane aktivan.",
        "alarm_triggered_actionable": "Šalje se kada alarm prijeđe u okinuto stanje i gumbi radnji su omogućeni.",
        "sos_incident_created_actionable": "Šalje se kada se stvori SOS hitni događaj i gumbi radnji su omogućeni.",
        "duress_incident_created_actionable": "Šalje se kada se stvori događaj prisile i gumbi radnji su omogućeni.",
        "notification_action_result": "Šalje se nakon što je radnja obavijesti prihvaćena ili odbijena.",
        "alarm_action_disarm_accepted": "Šalje se uređaju koji djeluje kada razoružavanje iz obavijesti uspije.",
        "alarm_action_disarm_rejected": "Šalje se uređaju koji djeluje kada je razoružavanje iz obavijesti odbijeno.",
        "sos_action_clear_accepted": "Šalje se uređaju koji djeluje kada zatvaranje SOS-a uspije.",
        "sos_action_clear_rejected": "Šalje se uređaju koji djeluje kada je zatvaranje SOS-a odbijeno.",
        "sos_action_acknowledge_accepted": "Šalje se uređaju koji djeluje kada potvrda primitka SOS-a uspije.",
        "sos_action_acknowledge_rejected": "Šalje se uređaju koji djeluje kada je potvrda primitka SOS-a odbijena.",
        "notification_action_expired": "Šalje se kada je istekla radnja obavijesti bez PIN-a.",
        "notification_action_no_longer_applies": "Šalje se kada radnja obavijesti više ne odgovara trenutnom stanju alarma ili događaja.",
        "alarm_still_triggered_reminder": "Šalje se kada alarm ostane okinut i obavijesti podsjetnika su omogućene.",
        "alarm_still_triggered_reminder_actionable": "Šalje se kada alarm ostane okinut i obavijesti podsjetnika uključuju gumbe radnji.",
        "sos_still_active_reminder": "Šalje se kada SOS događaj ostane aktivan i obavijesti podsjetnika su omogućene.",
        "sos_still_active_reminder_actionable": "Šalje se kada SOS događaj ostane aktivan i obavijesti podsjetnika uključuju gumbe radnji.",
        "duress_still_active_reminder": "Šalje se kada događaj prisile ostane aktivan i obavijesti podsjetnika su omogućene.",
        "duress_still_active_reminder_actionable": "Šalje se kada događaj prisile ostane aktivan i obavijesti podsjetnika uključuju gumbe radnji.",
        "entry_delay_started": "Šalje se kada zaštićeni senzor pokrene odgodu ulaza prije nego što se alarm potpuno okine.",
        "entry_delay_started_actionable": "Šalje se kada započne odgoda ulaza i gumbi radnji su omogućeni.",
        "entry_delay_action_disarm_accepted": "Šalje se uređaju koji djeluje kada razoružavanje u odgodi ulaza uspije.",
        "entry_delay_action_disarm_rejected": "Šalje se uređaju koji djeluje kada je razoružavanje u odgodi ulaza odbijeno.",
        "phone_departure_quick_arm_prompt": "Šalje se podešenom uređaju za odlazak kada profil traži odobrenje Brzog naoružavanja.",
        "smart_arm_confirmation": "Šalje se telefonima koji mogu naoružati kada okidač pametnog naoružavanja zahtijeva potvrdu.",
        "phone_departure_arm_success": "Šalje se kada zahtjev za naoružavanje pri odlasku telefona uspije.",
        "phone_departure_arm_blocked": "Šalje se kada je zahtjev za naoružavanje pri odlasku telefona blokiran, na primjer kada je alarm već naoružan.",
        "phone_departure_arm_failed": "Šalje se kada zahtjev za naoružavanje pri odlasku telefona ne prođe uobičajenu provjeru.",
        "phone_departure_arm_skipped": "Šalje se kada profil odlaska telefona namjerno preskoči naoružavanje ili upit.",
        "arm_request_already_armed": "Šalje se kada je zahtjev za naoružavanje odbijen jer je alarm već naoružan.",
        "sensor_tamper": "Šalje se kada MQTT senzor prijavi sabotažu.",
        "sensor_battery_low": "Šalje se kada MQTT senzor prijavi slabu bateriju.",
        "sensor_offline": "Šalje se kada MQTT senzor prijavi da je izvan mreže ili prestane slati poruke dulje od svog vremena nadzora.",
        "alarm_action_silence_accepted": "Šalje se uređaju koji djeluje kada utišavanje sirene iz obavijesti uspije.",
        "alarm_action_silence_rejected": "Šalje se uređaju koji djeluje kada utišavanje sirene iz obavijesti ne uspije.",
        "armed_with_open_sensors": "Šalje se kada se alarm naoružava dok su vrata, prozor ili kontakt još otvoreni.",
        "user_absence_started": "Šalje se vlastitim telefonima odsutne osobe kada njezina odsutnost započne ili se promijeni vrijeme završetka. Rezervirani izraz teksta „do“ čita „do“ plus vrijeme završetka ili „dok netko ne završi vašu odsutnost“.",
        "user_absence_ended": "Šalje se vlastitim telefonima osobe kada njezina odsutnost završi ili istekne.",
        "tag_used": "Šalje se administratorima kad netko koristi oznaku koja je postavljena da ih obavijesti."
      },
      "actionable": {
        "title": "S radnjama",
        "description": "Dodajte neobavezne gumbe mobilnih obavijesti za događaje alarma i SOS-a/prisile. Postojeće obavijesti ostaju nepromijenjene dok je ovo onemogućeno.",
        "defaultOff": "Prema zadanim postavkama onemogućeno. Omogućite ovo samo za pouzdane uređaje s mobilnom aplikacijom. Radnje zaštićene PIN-om ostaju valjane i provjeravaju se prema trenutnom stanju alarma ili SOS-a kada se dodirnu.",
        "enable": "Omogući obavijesti s radnjama",
        "enableHelp": "Dopušta RUBISE-u da priloži sigurne gumbe radnji odabranim mobilnim obavijestima.",
        "openUri": "Otvori RUBISE URI",
        "openUriHelp": "URI koji koristi radnja Otvori RUBISE, na primjer /lovelace ili putanja nadzorne ploče.",
        "openRubise": "Prikaži radnju Otvori RUBISE",
        "requireUnlock": "Zahtijevaj otključavanje uređaja kada je podržano",
        "expiration": "Najveća starost radnje (sekunde)",
        "expirationHelp": "Koristite 0 za bez vremenskog ograničenja ili 60 do 604800 sekundi. Gumb ostaje jednokratan i radi samo dok vrijede isti događaj, stanje alarma, dodjela uređaja i korisnička dozvola.",
        "display": {
          "title": "Prikaz obavijesti s radnjama",
          "description": "Određuje kako se obavijesti alarma i SOS-a s radnjama prikazuju na mobilnim uređajima. Načini zamjene utječu samo na vidljivu obavijest; ne opozivaju starije radnje zaštićene PIN-om.",
          "mode": "Način prikaza obavijesti s radnjama",
          "compatibility": "Način kompatibilnosti",
          "compatibilityDescription": "Zadržite trenutno ponašanje obavijesti. Najbolja kompatibilnost i zadano za postojeće sustave.",
          "replace_per_incident": "Zamijeni po događaju",
          "replace_per_incidentDescription": "Koristite jednu vidljivu obavijest s radnjama po događaju alarma ili SOS-a. Ažuriranja odgode ulaza, okidanja, podsjetnika i eskalacije zamjenjuju prethodnu obavijest događaja u podržanim mobilnim aplikacijama.",
          "clear_then_replace": "Očisti pa zamijeni",
          "clear_then_replaceDescription": "Očistite prethodnu vidljivu obavijest događaja prije slanja ažurirane. Koristite samo ako Zamijeni po događaju nije pouzdano na vašem Android uređaju.",
          "warning": "Ovo utječe samo na prikaz obavijesti. Radnje zaštićene PIN-om iz starijih obavijesti i dalje zahtijevaju valjan PIN i procjenjuju se prema trenutnom stanju alarma ili SOS-a."
        },
        "alarm": {
          "title": "Radnje za okinuti alarm",
          "description": "Dodaje sigurne radnje obavijestima o okinutom alarmu. Razoružavanje uvijek traži PIN i prolazi kroz uobičajeni cjevovod alarma.",
          "enable": "Omogući radnje alarma",
          "enableHelp": "Priloži radnje obavijestima o okinutom alarmu.",
          "disarmWithPin": "Prikaži Razoružaj PIN-om",
          "pinSafety": "Razoružavanje iz obavijesti nikad ne zaobilazi provjeru PIN-a niti zaključavanje. Radnje zaštićene PIN-om ostaju upotrebljive iz starijih obavijesti, ali se uvijek izvršavaju prema trenutnom stanju alarma.",
          "reminderActions": "Prikaži radnje na podsjetnicima alarma",
          "silenceSiren": "Utišaj sirenu (alarm ostaje okinut; svaki RUBISE panel utihne i automatizacije dobivaju događaj)",
          "falseAlarm": "Označi lažni alarm (razoružava i bilježi događaj kao lažni alarm)"
        },
        "sos": {
          "title": "Radnje SOS-a / prisile",
          "description": "Dodaje radnje potvrde primitka, zatvaranja i otvaranja obavijestima SOS-a/prisile. Zatvaranje ostaje zaštićeno podešenim pravilom.",
          "enable": "Omogući radnje SOS-a / prisile",
          "enableHelp": "Priloži radnje obavijestima o događajima SOS-a/prisile.",
          "acknowledge": "Prikaži radnju Potvrdi primitak",
          "acknowledgePolicy": "Pravilo potvrde primitka",
          "acknowledgePolicyHelp": "Odaberite treba li potvrda primitka iz obavijesti PIN administratora.",
          "clear": "Prikaži radnju Zatvori",
          "clearPolicy": "Pravilo zatvaranja",
          "clearPolicyHelp": "Odaberite kako obavijest smije zatvoriti aktivan događaj.",
          "trustedDevices": "Pouzdani uređaji za zatvaranje",
          "trustedDevicesHelp": "Samo odabrani mobilni uređaji mogu zatvoriti događaj bez PIN-a administratora. Koristite ovo štedljivo.",
          "noMobileDevices": "Nijedan uređaj za obavijesti s mobilnom aplikacijom nije podešen.",
          "safety": "Tiha prisila ostaje mirna na uobičajenim površinama. SOS radnje s PIN-om administratora ostaju trajne i odnose se na trenutni događaj; pouzdane radnje bez PIN-a ostaju ograničene na svoj izvorni događaj.",
          "reminderActions": "Prikaži radnje na podsjetnicima SOS-a / prisile"
        },
        "policies": {
          "no_pin": "Bez PIN-a",
          "admin_pin": "Potreban PIN administratora",
          "trusted_device_no_pin": "Pouzdan uređaj, bez PIN-a",
          "disabled": "Onemogućeno"
        },
        "confirmations": {
          "title": "Potvrde rezultata radnji",
          "description": "Nakon obrade radnje obavijesti RUBISE može poslati potvrdu uz najbolji pokušaj natrag uređaju koji ju je dodirnuo.",
          "enable": "Omogući potvrde rezultata radnji",
          "enableHelp": "Potvrde se šalju samo uređaju koji djeluje i nikad ne uključuju unesen tekst PIN-a.",
          "accepted": "Šalji potvrde prihvaćanja",
          "rejected": "Šalji potvrde odbijanja",
          "expired": "Šalji potvrde isteka ili da radnja više ne vrijedi",
          "silentDuressStyle": "Stil potvrde tihe prisile",
          "silentDuressStyleHelp": "Odaberite koliko pojedinosti poslati kada tiha radnja prisile uspije.",
          "bestEffort": "Isporuka potvrde je uz najbolji pokušaj. Nikad ne poništava dovršenu radnju ako obavijest o potvrdi ne uspije.",
          "styles": {
            "none": "Bez potvrde",
            "generic": "Generička potvrda",
            "full": "Potpune pojedinosti hitnog slučaja"
          }
        },
        "entryDelay": {
          "title": "Radnje odgode ulaza",
          "description": "Dodaje sigurne radnje upozorenjima odgode ulaza prije alarma. Šalju se prije nego što se alarm potpuno okine.",
          "enable": "Omogući radnje odgode ulaza",
          "enableHelp": "Priloži radnje obavijestima upozorenja odgode ulaza.",
          "disarmWithPin": "Prikaži Razoružaj PIN-om",
          "pinSafety": "Razoružavanje u odgodi ulaza uvijek traži PIN i koristi uobičajeni cjevovod alarma. Starije PIN radnje prihvaćaju se samo kada to dopuštaju trenutno stanje i provjera PIN-a."
        },
        "secureDevice": {
          "unassigned": "Nedodijeljeno",
          "profiles": {
            "personal": "Osobni",
            "notification_only": "Samo obavijesti",
            "shared_alarm_interface": "Alarmni panel"
          },
          "policies": {
            "secure_device": "Odobrenje sigurnog uređaja",
            "secure_device_with_pin_fallback": "Siguran uređaj, uz PIN kao zamjenu",
            "rubise_pin": "RUBISE PIN"
          },
          "notConfigured": "PIN ili samo obavijest",
          "openCredentialManager": "Upravljaj dodjelama uređaja",
          "configured": "Sigurno odobrenje podešeno",
          "title": "Autorizacija zaštićenih radnji",
          "globalPolicy": "Globalno pravilo zaštićenih radnji",
          "policyHelp": {
            "rubise_pin": "Zadržite postojeći tijek RUBISE PIN-a u obavijesti.",
            "secure_device": "Nudite samo jednokratni gumb sigurnog odobrenja spremnim dodijeljenim osobnim uređajima.",
            "secure_device_with_pin_fallback": "Prednost ima odobrenje sigurnog uređaja; generirajte postojeći tijek PIN-a kada mogućnost ili spremnost nisu dostupni."
          },
          "sosUnchanged": "Potvrda primitka i zatvaranje SOS-a i dalje koriste svoje postojeće pravilo PIN-a ili izričito pouzdanog uređaja.",
          "description": "Odaberite zadanu vrijednost za cijeli sustav za radnje alarma. Dodjela uređaja, profil korištenja, mogućnosti i nadjačavanja po radnji upravljaju se u Upravljanju vjerodajnicama."
        }
      },
      "rulesPanel": {
        "title": "Pravila obavijesti",
        "description": "Odaberite tko prima događaje obavijesti o alarmu, SOS-u, senzorima i sustavu. Podesite ponavljane podsjetnike za neriješene događaje.",
        "eventRouting": "Usmjeravanje događaja",
        "repeatPolicies": "Pravila ponavljanja / podsjetnika",
        "reminderPolicy": "Pravilo podsjetnika o još okinutom alarmu",
        "reminderPolicyDescription": "Šaljite naknadne obavijesti kada je stanje alarma ili SOS-a još neriješeno.",
        "remindersAreFollowUps": "Podsjetnici nisu novi događaji alarma. To su naknadne obavijesti za neriješena stanja alarma ili SOS-a.",
        "diagnostics": "Dijagnostika pravila",
        "diagnosticsDescription": "Brzi brojevi za trenutnu konfiguraciju usmjeravanja.",
        "routingCount": "Ruta događaja: {count}",
        "enabledDevicesCount": "Omogućenih uređaja: {count}",
        "followsRule": "Slijedi „{rule}“ dok ga ne promijenite.",
        "phoneChoices": "Na telefonima korisnika",
        "safetyLocked": "Sigurnosno upozorenje: uvijek uključeno. Telefon može samo zaustaviti sva upozorenja.",
        "alwaysOn": "Uvijek uključeno (korisnici ne mogu isključiti)",
        "whoCanTurnOn": "Tko još može uključiti",
        "optIn": {
          "anyone": "Bilo tko",
          "admins": "Samo administratori",
          "none": "Nitko"
        },
        "ringThrough": "Upozori i kroz Tiho i Ne ometaj",
        "ringThroughHelp": "Probija Tiho i Ne ometaj telefona. Svaki RUBISE telefon i dalje slijedi vlastitu postavku: vibracija ostaje vibracija."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Podsjetnik o aktivnosti pri još okinutom alarmu",
          "description": "Nakon stanke pošaljite podsjetnik dok alarm ostaje okinut."
        },
        "activityGateDescription": "Način vezan uz aktivnost čeka novu aktivnost senzora nakon stanke. Način s mjeračem vremena šalje kada stanka istekne dok alarm ostaje okinut. Za obavještavanje dodatnih ciljeva ili pokretanje automatizacija koristite Eskalaciju.",
        "requireNewSensorEvent": "Zahtijevaj novu aktivnost senzora",
        "requireNewSensorEventDescription": "Kada je omogućeno, podsjetnici se šalju tek nakon nove aktivnosti senzora poslije stanke. Isključite za slanje podsjetnika prema mjeraču vremena dok alarm ostaje okinut.",
        "useWatchdogDelay": "Koristi istek okidanja kao stanku",
        "useWatchdogDelayDescription": "Koristite istek okidanja naoružanog načina kao stanku podsjetnika o aktivnosti.",
        "customDelay": "Stanka podsjetnika o aktivnosti",
        "customDelayDescription": "Nova aktivnost senzora mora se dogoditi nakon što prođe ovo vrijeme od okidanja alarma ili od prethodnog podsjetnika o aktivnosti.",
        "actionableReminder": "Podsjetnici s radnjama",
        "actionableReminderDescription": "Kada su omogućene obavijesti s radnjama, podsjetnici mogu uključivati podržane radnje. Samim podsjetnikom i dalje upravlja ova kartica.",
        "actionableReminderActive": "Obavijesti podsjetnika uključivat će svježe gumbe radnji kada se šalju na podržane mobilne uređaje."
      },
      "individualDevices": "Pojedinačni uređaji",
      "history": {
        "title": "Povijest",
        "heading": "Povijest obavijesti",
        "description": "Nedavni pokušaji isporuke obavijesti iz RUBISE Home Alarma. Zapisi se čuvaju do 7 dana i automatski se čiste.",
        "retention": "Zadržavanje",
        "retentionDays": "Dana: {days}",
        "retentionHelp": "Povijest obavijesti je kratkoročna povijest za rješavanje problema s isporukom, a ne trajna pohrana događaja.",
        "storeMessagePreview": "Pohrani pretpregled poruke obavijesti u povijest",
        "storeMessagePreviewWarning": "Pretpregledi poruka mogu sadržavati podatke o alarmu i kućanstvu. Ostavite ovo onemogućeno osim ako vam nije potrebno rješavanje problema s isporukom.",
        "retry": "Ponovi",
        "clearHistory": "Očisti povijest obavijesti",
        "clearHistoryConfirm": "Očistiti povijest obavijesti? Povijest alarma, povijest SOS-a, događaji i postavke obavijesti nisu zahvaćeni.",
        "clearHistoryDone": "Povijest obavijesti očišćena.",
        "clearHistoryFailed": "Čišćenje povijesti obavijesti nije uspjelo.",
        "settingsSaved": "Postavke povijesti obavijesti spremljene.",
        "settingsFailed": "Spremanje postavki povijesti obavijesti nije uspjelo.",
        "last24Hours": "Zadnja 24 sata",
        "last2Days": "Zadnja 2 dana",
        "last3Days": "Zadnja 3 dana",
        "last7Days": "Zadnjih 7 dana",
        "customRange": "Prilagođeni raspon",
        "timeRange": "Vremenski raspon",
        "destinationDevice": "Odredišni uređaj",
        "destinationGroup": "Odredišna skupina",
        "result": "Rezultat",
        "categoryFilter": "Kategorija",
        "allDevices": "Svi uređaji",
        "allGroups": "Sve skupine",
        "allResults": "Svi rezultati",
        "allCategories": "Sve kategorije",
        "clearFilters": "Očisti filtre",
        "loadMore": "Učitaj više",
        "noRecords": "Nema pokušaja obavijesti u ovom vremenskom rasponu. Pošaljite probnu obavijest ili pričekajte sljedeći RUBISE događaj.",
        "noMatches": "Nijedna obavijest ne odgovara ovim filtrima.",
        "historyUnavailable": "Povijest obavijesti privremeno je nedostupna. RUBISE i dalje može normalno slati obavijesti.",
        "unknownDestination": "Nepoznato odredište",
        "viaGroup": "putem: {group}",
        "viewDetails": "Prikaži",
        "directDevice": "Izravan uređaj",
        "defaultSeverity": "Zadano uređaja",
        "detailTitle": "Obavijest: {status}",
        "messagePreview": "Pretpregled poruke",
        "column": {
          "time": "Vrijeme",
          "result": "Rezultat",
          "destination": "Odredište",
          "reason": "Razlog",
          "category": "Kategorija",
          "delivery": "Isporuka",
          "details": "Pojedinosti"
        },
        "status": {
          "accepted": "Prihvaćeno",
          "failed": "Neuspjelo",
          "skipped": "Preskočeno",
          "pending": "Na čekanju",
          "interrupted": "Prekinuto"
        },
        "resultHelp": {
          "accepted": "Home Assistant prihvatio je zahtjev usluge obavijesti.",
          "failed": "RUBISE nije uspješno predao zahtjev za obavijest.",
          "skipped": "RUBISE namjerno nije predao ovu obavijest.",
          "pending": "Zahtjev za obavijest još nije dostigao konačan ishod.",
          "interrupted": "RUBISE se ponovno pokrenuo ili ponovno učitao prije nego što je konačan ishod bio poznat."
        },
        "category": {
          "alarm_lifecycle": "Životni ciklus alarma",
          "actionable_alarm": "Alarm s radnjama",
          "sos_duress": "SOS / Prisila",
          "sensor_alerts": "Upozorenja senzora",
          "temporary_access": "Privremeni pristup",
          "phone_departure": "Naoružavanje pri odlasku telefona",
          "system": "Sustav",
          "test": "Test"
        },
        "detail": {
          "result": "Rezultat",
          "time": "Vrijeme",
          "destination": "Odredište",
          "originalRoute": "Izvorna ruta",
          "category": "Kategorija",
          "reason": "Razlog",
          "severity": "Ozbiljnost",
          "deliveryBehavior": "Ponašanje isporuke",
          "language": "Jezik",
          "actionable": "S radnjama",
          "availableActions": "Dostupne radnje",
          "sourceEvent": "Izvorni događaj",
          "failureReason": "Razlog neuspjeha",
          "messagePreview": "Pretpregled poruke",
          "sendAttemptedAt": "Pokušaj slanja",
          "haAcceptedAt": "Home Assistant prihvatio",
          "deviceDelivery": "Potvrda isporuke na uređaj",
          "receipt": "Potvrda primitka Companion",
          "interaction": "Interakcija",
          "deliveryResolutionSource": "Određeno iz",
          "messageEditorScope": "Opseg Uređivača poruka",
          "effectiveNotificationMode": "Učinkoviti način uređaja",
          "alarmMode": "Snimka naoružanog načina",
          "modeNotificationSeverity": "Ozbiljnost obavijesti načina",
          "requestedDeliveryBehavior": "Zatraženo ponašanje isporuke",
          "effectiveDeliveryBehavior": "Učinkovito ponašanje isporuke",
          "authorizationMethod": "Način autorizacije",
          "assignedUser": "Dodijeljeni korisnik",
          "authorizationResult": "Rezultat autorizacije",
          "authorizationReason": "Razlog autorizacije"
        },
        "reason": {
          "alarmTriggered": "Alarm okinuo senzor {sensor_name}",
          "entryDelay": "Odgoda ulaza započela za {sensor_name}",
          "stillTriggeredActivity": "Alarm je okinut već {minutes} min",
          "alarmEscalation": "Eskalacija alarma zbog neriješenog okinutog alarma",
          "sos": "Obavijest o SOS / Prisila događaju",
          "sensorAlert": "Pravilo Upozorenja senzora {rule_name}",
          "temporaryAccess": "Obavijest o privremenom pristupu za {user_name}",
          "locationAutoArm": "Obavijest o naoružavanju pri odlasku telefona za {profile_name}",
          "test": "Probna obavijest",
          "system": "Obavijest sustava"
        },
        "sentAt": "Poslano Home Assistantu u {time}",
        "acceptedAt": "Home Assistant prihvatio u {time}",
        "notSent": "Nije poslano",
        "notAccepted": "Još nije prihvaćeno",
        "deviceDelivery": {
          "not_available": "Za ovaj cilj nije dostupna potvrda isporuke na uređaj. Home Assistant je prihvatio zahtjev, ali RUBISE ne može dokazati da je telefon prikazao obavijest.",
          "not_confirmed": "Uređaj nije potvrdio.",
          "confirmed": "Uređaj je potvrdio.",
          "failed": "Isporuka na uređaj nije uspjela."
        },
        "receiptThreshold": "Istek potvrde primitka (minute)",
        "receiptThresholdHelp": "Nakon ovog vremena, prihvaćena mobilna obavijest bez potvrde primitka iz aplikacije Companion prikazuje se kao bez uočene potvrde. Dopušteni raspon: 5–60 minuta.",
        "receiptUntil": "čeka se do {time}",
        "receiptState": {
          "not_requested": "Potvrda primitka nije zatražena.",
          "awaiting_receipt": "Čeka se potvrda primitka iz aplikacije Companion.",
          "receipt_confirmed": "Potvrda primitka iz aplikacije Companion potvrđena.",
          "receipt_confirmed_late": "Potvrda primitka iz aplikacije Companion potvrđena nakon isteka.",
          "receipt_event_unmatched": "Događaj potvrde primitka iz aplikacije Companion viđen, ali nije povezan.",
          "no_receipt_observed": "Nije uočena potvrda primitka iz aplikacije Companion.",
          "unsupported": "Praćenje potvrde primitka nije podržano za ovaj cilj."
        },
        "receiptMatch": {
          "device_alias": "povezani uređaj",
          "no_device_id": "povezano bez ID-a uređaja",
          "token_only": "povezano prema tokenu potvrde primitka",
          "fallback_correlation": "povezano prema metapodacima obavijesti",
          "fallback_content": "povezano prema sadržaju obavijesti",
          "fallback_message": "povezano prema poruci obavijesti"
        },
        "receiptDiagnosticsTitle": "Nedavni događaj potvrde primitka iz aplikacije Companion nije se mogao povezati.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefon je emitirao događaj potvrde primitka, ali ga RUBISE nije mogao povezati s jednim zapisom obavijesti.",
          "unmatched_cleared_event": "Telefon je emitirao događaj uklanjanja, ali ga RUBISE nije mogao povezati s jednim zapisom obavijesti.",
          "ambiguous_tokenless_receipt": "Događaj potvrde primitka nije sadržavao token isporuke i odgovarao je više od jedne obavijesti na čekanju.",
          "receipt_not_requested": "Događaj je odgovarao obavijesti koja nije zahtijevala potvrdu primitka iz aplikacije Companion."
        },
        "interactionState": {
          "none": "Nijedna radnja obavijesti nije korištena.",
          "action_used": "Radnja obavijesti korištena.",
          "notification_cleared": "Obavijest očišćena."
        },
        "deliveryBehavior": {
          "device_default": "Zadano uređaja",
          "info": "Informacija",
          "warning": "Upozorenje",
          "critical": "Kritično",
          "emergency": "Hitno",
          "rule_severity": "Ozbiljnost pravila"
        },
        "notificationMode": {
          "silent": "Tiho",
          "vibrate": "Vibracija",
          "sound": "Zvuk"
        },
        "messageEditorScope": {
          "device": "Uređaj",
          "language": "Jezik",
          "event": "Događaj"
        },
        "resolutionSource": {
          "device_default": "Zadano uređaja za obavijesti",
          "message_editor_rule_severity": "Ozbiljnost pravila u Uređivaču poruka",
          "fallback_device_default": "Sigurna zamjena zadanog uređaja",
          "message_editor_event": "Nadjačavanje događaja u Uređivaču poruka",
          "message_editor_device": "Nadjačavanje uređaja u Uređivaču poruka",
          "message_editor_language": "Nadjačavanje jezika u Uređivaču poruka",
          "arm_mode": "Snimka događaja naoružanog načina",
          "message_editor_device_default": "Izričito zadano uređaja u Uređivaču poruka",
          "arm_mode_device_default": "Pravilo zadanog načina uređaja naoružanog načina"
        },
        "authorizationResults": {
          "accepted": "Prihvaćeno",
          "rejected": "Odbijeno"
        },
        "authorizationMethods": {
          "secure_device": "Odobrenje sigurnog uređaja",
          "trusted_device": "Izričito pouzdan uređaj",
          "rubise_pin": "RUBISE PIN"
        }
      },
      "compatibility": {
        "targetType": "Vrsta cilja",
        "targetTypes": {
          "generic": "Cilj obavijesti",
          "mobileApp": "Mobilna aplikacija",
          "eventOutput": "Izlaz događaja",
          "notifyEntity": "Entitet Notify",
          "legacyNotifyService": "Naslijeđena usluga Notify",
          "html5Push": "Push u pregledniku (HTML5)"
        },
        "outputMode": "Način izlaza",
        "payloadPreset": "Predložak sadržaja",
        "payloadProfile": "Profil sadržaja",
        "addEventOutput": "Dodaj izlaz događaja",
        "capabilityCount": "Mogućnosti: {{count}}",
        "capabilityCount_one": "Mogućnost: {{count}}",
        "capabilityCount_few": "Mogućnosti: {{count}}",
        "capabilitiesTitle": "Mogućnosti prijenosa",
        "addTarget": "Dodaj cilj obavijesti",
        "eventOutputSummary": "Pokreće Home Assistant događaj siguran za privatnost u načinu {{mode}} koristeći predložak sadržaja {{preset}}.",
        "capabilitiesHelp": "Postavke su ograničene na značajke koje ovaj cilj može predstaviti. Nepodržane kontrole mobilnog zvuka, kritične glasnoće i radnji se ne primjenjuju.",
        "eventOutputPrivacy": "Izlazi događaja izlažu ograničenu omotnicu sigurnu za privatnost. Nikad ne uključuju PIN-ove, tokene radnji, vjerodajnice niti sirovu konfiguraciju usluge obavijesti."
      },
      "targets": {
        "status": {
          "ready": "Spremno",
          "disabled": "Onemogućeno",
          "needs_attention": "Treba pažnju"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Dodijeljeno korisniku {{user}}",
        "companionApp": "Aplikacija Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entitet Home Assistanta",
          "manual": "Ručno",
          "keypad": "Tipkovnica",
          "card_gesture": "Gesta kartice",
          "esphome_panel": "ESPHome panel",
          "pin": "PIN",
          "service": "Usluga",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Pametna kartica alarma",
          "esphome": "ESPHome",
          "manual_test": "Test konfiguracijskog panela"
        },
        "results": {
          "success": "Uspjeh",
          "failure": "Neuspjeh",
          "failed": "Neuspjelo",
          "error": "Pogreška",
          "accepted": "Prihvaćeno",
          "rejected": "Odbijeno",
          "expired": "Isteklo",
          "cancelled": "Otkazano",
          "canceled": "Otkazano",
          "no_longer_applies": "Više ne vrijedi",
          "ok": "U redu"
        },
        "reasons": {
          "invalid_pin": "Nevaljan PIN",
          "pin_required": "Potreban PIN",
          "code_required": "Potreban kod",
          "locked_out": "Zaključano",
          "lockout": "Zaključano",
          "permission_denied": "Dozvola odbijena",
          "not_allowed": "Nije dopušteno",
          "already_disarmed": "Već razoružano",
          "already_armed": "Već naoružano",
          "backend_error": "Pogreška pozadinskog sustava",
          "ha_unavailable": "Home Assistant nedostupan",
          "open_sensors": "Otvoreni senzori",
          "location_fix_unconfirmed": "Lokacija se nije mogla potvrditi"
        },
        "incident_types": {
          "duress": "Prisila",
          "emergency": "Hitni slučaj",
          "sos_incident": "SOS događaj",
          "duress_incident": "Događaj prisile",
          "alarm_notification": "Obavijest o alarmu",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT most",
      "description": "Povežite stanje RUBISE Home Alarma, događaje, naredbe i neobavezne događaje senzora preko Home Assistant MQTT-a.",
      "general": {
        "enable": "Omogući MQTT most",
        "status": "MQTT status",
        "baseTopic": "Osnovna tema",
        "baseTopicHelp": "Koristi se kao zadani prefiks teme. Postojeće prilagođene teme se ne prepisuju.",
        "qos": "QoS",
        "qosHelp": "MQTT kvaliteta usluge: 0, 1 ili 2."
      },
      "publishing": {
        "title": "Objavljivanje",
        "availability": "Objavljuj dostupnost",
        "availabilityTopic": "Tema dostupnosti",
        "state": "Objavljuj stanje",
        "stateTopic": "Tema stanja",
        "status": "Objavljuj bogat status",
        "statusTopic": "Tema statusa",
        "events": "Objavljuj događaje",
        "eventTopic": "Tema događaja",
        "sensorActivity": "Objavljuj aktivnost senzora",
        "sensorActivityHelp": "Objavljuje normaliziranu aktivnost senzora samo kada je omogućeno.",
        "retainState": "Zadrži stanje (retain)",
        "retainStateHelp": "Zadržava zadnje jednostavno stanje alarma za nove pretplatnike.",
        "retainStatus": "Zadrži status (retain)",
        "retainStatusHelp": "Zadržava zadnji bogati JSON statusa za nove pretplatnike.",
        "retainEvents": "Zadrži događaje (retain)"
      },
      "commands": {
        "title": "Naredbe",
        "enable": "Omogući temu naredbi",
        "enableHelp": "Dopušta MQTT sadržajima da traže radnje naoružavanja/razoružavanja/statusa kroz postojeću provjeru PIN-a.",
        "commandTopic": "Tema naredbi",
        "requireCode": "Zahtijevaj PIN za naredbe",
        "requireCodeHelp": "Preporučeno. PIN-ovi se nikad ne bilježe niti objavljuju.",
        "allowArmWithoutCode": "Dopusti naoružavanje bez PIN-a",
        "allowArmWithoutCodeHelp": "Vrijedi samo kada je zahtjev za PIN onemogućen.",
        "allowDisarmWithoutCode": "Dopusti razoružavanje bez PIN-a",
        "allowDisarmWithoutCodeHelp": "Izrazito se ne preporučuje osim ako vaš broker i mreža nisu potpuno pouzdani.",
        "publishResults": "Objavljuj rezultate naredbi",
        "publishResultsHelp": "Objavljuje prihvaćene/odbijene rezultate bez otkrivanja vrijednosti PIN-a.",
        "commandResultTopic": "Tema rezultata naredbi",
        "allowedSources": "Dopušteni izvori",
        "allowedSourcesHelp": "Nazivi izvora odvojeni zarezom. Ostavite prazno za dopuštanje bilo kojeg izvora."
      },
      "sensors": {
        "title": "MQTT senzori",
        "enableGeneric": "Omogući generičku temu događaja senzora",
        "enableGenericHelp": "Prihvaća normalizirane JSON događaje senzora na podešenoj temi.",
        "sensorEventTopic": "Tema događaja senzora",
        "allowUnknown": "Dopusti nepoznate senzore",
        "allowUnknownHelp": "Nepoznati MQTT senzori mogu bilježiti aktivnost samo kada je ovo omogućeno ili je omogućeno automatsko promoviranje.",
        "autoPromote": "Automatski promoviraj nepoznate senzore",
        "autoPromoteHelp": "Stvara zapise Upravitelja senzora za nove ID-ove MQTT senzora.",
        "ignoreRetained": "Zanemari zadržane događaje senzora",
        "ignoreRetainedHelp": "Preporučeno. Zadržane MQTT poruke senzora obično ne bi trebale okidati alarme.",
        "enableBindings": "Omogući MQTT povezivanja senzora",
        "enableBindingsHelp": "Pretplatite se na povezivanja MQTT tema stanja Upravitelja senzora za upravljane senzore."
      },
      "discovery": {
        "title": "Otkrivanje / napredno",
        "enable": "Omogući MQTT otkrivanje",
        "enableHelp": "Objavljujte neobavezne konfiguracije MQTT otkrivanja za vanjske potrošače ili sekundarne instance Home Assistanta.",
        "prefix": "Prefiks otkrivanja",
        "publishAlarmPanel": "Objavljuj otkrivanje alarmnog kontrolnog panela",
        "publishBinarySensors": "Objavljuj otkrivanje poznatih binarnih senzora",
        "managedSensorSources": "Izvori upravljanih senzora",
        "managedSensorSourcesHelp": "MQTT otkrivanje izlaže upravljane senzore RUBISE Home Alarma, uključujući RF Bridge, MQTT, ESPHome, senzore povezane s HA entitetom i ručno dodane senzore.",
        "sourceMqtt": "MQTT senzori",
        "sourceRfBridge": "RF Bridge senzori",
        "sourceEsphome": "ESPHome senzori",
        "sourceHaEntity": "Senzori povezani s HA entitetom",
        "sourceManual": "Prilagođeni / ručni senzori",
        "warning": "MQTT otkrivanje namijenjeno je vanjskim MQTT potrošačima ili sekundarnim instancama Home Assistanta. Može stvoriti duplicirane entitete ako je omogućeno u istoj instanci Home Assistanta.",
        "publishSensorActivity": "Objavljuj teme stanja po senzoru",
        "publishSensorActivityHelp": "Potrebno da binarni senzori MQTT otkrivanja primaju ažuriranja stanja ON/OFF.",
        "retainDiscovery": "Zadrži konfiguracije otkrivanja (retain)",
        "retainDiscoveryHelp": "Preporučeno kako bi vanjski potrošači zadržali konfiguraciju otkrivanja nakon ponovnog povezivanja.",
        "alarmPanelUnavailable": "Otkrivanje alarma nije dostupno dok obrada naredbi još zahtijeva sigurno ponašanje svjesno PIN-a. Postaje sigurno tek kada su MQTT naredbe omogućene i i naoružavanje i razoružavanje izričito su dopuštene bez PIN-a.",
        "statusWarning": "Upozorenje otkrivanja: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Otkrivanje alarmnog panela preskočeno ({{value}}).",
          "binary_sensor_state_topics_disabled": "Otkrivanje senzora je uključeno, ali su teme stanja po senzoru isključene, pa se otkriveni senzori neće ažurirati.",
          "skipped_rf_bridge_duplicates": "RF Bridge senzori preskočeni radi izbjegavanja dupliciranih entiteta: {{value}}.",
          "stale_discovery_clear_failed": "Stare konfiguracije otkrivanja nisu se mogle očistiti.",
          "discovery_publish_failed": "Konfiguracije otkrivanja koje nisu objavljene: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testno objavljivanje",
        "reload": "Ponovno učitaj MQTT most",
        "publishDiscovery": "Objavi otkrivanje sada",
        "clearDiscovery": "Očisti konfiguracije otkrivanja"
      },
      "warnings": {
        "security": "MQTT naredbe mogu upravljati alarmom. Omogućite teme naredbi samo na pouzdanom brokeru i mreži.",
        "commands": "Naredbe razoružavanja trebale bi zahtijevati PIN. Nikad ne objavljujte zadržane poruke naredbi.",
        "retainedEvents": "Zadržani događaji mogu zbuniti pretplatnike. Ostavite isključeno osim ako znate da vam je potrebno."
      },
      "status": {
        "available": "dostupno",
        "unavailable": "MQTT nedostupan",
        "disabled": "onemogućeno",
        "subscriptions": "Aktivnih pretplata: {{count}}",
        "subscriptions_one": "Aktivna pretplata: {{count}}",
        "subscriptions_few": "Aktivne pretplate: {{count}}",
        "lastError": "Zadnja pogreška: {{error}}"
      },
      "errors": {
        "reloadFailed": "Ponovno učitavanje MQTT mosta nije uspjelo.",
        "testPublishFailed": "Testno objavljivanje MQTT-a nije uspjelo.",
        "discoveryPublishFailed": "Objavljivanje MQTT otkrivanja nije uspjelo.",
        "discoveryClearFailed": "Čišćenje MQTT otkrivanja nije uspjelo."
      },
      "tagReaders": {
        "help": "MQTT čitači oznaka prihvaćaju skeniranja s podešenih MQTT tema. Čitač prvo identificira korisnika; svaka radnja alarma i dalje koristi uobičajeni RUBISE cjevovod alarma.",
        "safety": "Nepoznati čitači i nepoznate vjerodajnice se zanemaruju. Zadržane MQTT poruke skeniranja se odbijaju i ne računaju se kao neuspjeli pokušaji PIN-a.",
        "saved": "MQTT čitač oznaka spremljen.",
        "deleted": "MQTT čitač oznaka izbrisan.",
        "saveFailed": "Spremanje MQTT čitača oznaka nije uspjelo.",
        "deleteFailed": "Brisanje MQTT čitača oznaka nije uspjelo.",
        "noTopic": "Tema nije podešena",
        "lastScan": "Zadnje skeniranje: {{time}}",
        "name": "Naziv čitača",
        "topic": "MQTT tema",
        "payloadFormat": "Format sadržaja",
        "payloadFormats": {
          "plain": "Običan tekst",
          "json": "JSON"
        },
        "jsonPath": "JSON putanja",
        "format": "Format vjerodajnice",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Vanjski UID"
        },
        "normalization": {
          "label": "Normalizacija UID-a",
          "raw": "Sirovo",
          "upperHex": "Heksadecimalno velikim slovima",
          "lower": "Tekst malim slovima",
          "stripSeparators": "Ukloni razdjelnike",
          "help": "Normalizirajte skenirane vrijednosti vjerodajnica prije podudaranja s poznatim aliasima."
        },
        "operationMode": "Način čitača",
        "modes": {
          "authenticatePending": "Autentificiraj radnju na čekanju",
          "identityOnly": "Samo identifikacija",
          "directAction": "Izravna radnja"
        },
        "authenticationPolicy": "Pravilo autentifikacije",
        "authPolicies": {
          "tagOnly": "Samo oznaka",
          "tagThenPin": "Oznaka pa PIN"
        },
        "directAction": "Izravna radnja",
        "directActions": {
          "none": "Bez izravne radnje",
          "armHome": "Naoružaj – kod kuće",
          "armAway": "Naoružaj – odsutan",
          "armNight": "Naoružaj – noć",
          "disarm": "Razoružaj"
        },
        "cooldown": "Stanka skeniranja u sekundama",
        "empty": "Još nije podešen nijedan MQTT čitač oznaka.",
        "add": "Dodaj MQTT čitač oznaka",
        "subscriptionCount": "Pretplata čitača oznaka: {{count}}",
        "subscriptionCount_one": "Pretplata čitača oznaka: {{count}}",
        "subscriptionCount_few": "Pretplata čitača oznaka: {{count}}",
        "defaultName": "MQTT čitač oznaka",
        "readerIdentity": "Identitet čitača",
        "scanFormat": "Format dolaznog skeniranja",
        "authenticationBehavior": "Ponašanje autentifikacije",
        "safetyTiming": "Sigurnost i vrijeme",
        "nameHelp": "Prijateljski naziv prikazan u RUBISE Home Alarmu.",
        "topicHelp": "Točna tema na koju ovaj čitač objavljuje skeniranja oznaka.",
        "payloadFormatHelp": "Odaberite šalje li čitač vjerodajnicu kao običan tekst ili unutar JSON sadržaja. Običan tekst koristi cijeli sadržaj kao vrijednost vjerodajnice.",
        "jsonPathHelp": "JSON polje koje sadrži skeniranu oznaku ili UID.",
        "formatHelp": "Kako RUBISE treba protumačiti vrijednost vjerodajnice s ovog čitača.",
        "pendingActionHelp": "Uspješno skeniranje ovlašćuje jednu dopuštenu radnju Pametne kartice alarma na 30 sekundi. Upravljani paneli također mogu prvo prikazati radnju, a zatim zatražiti skeniranje.",
        "identityOnlyHelp": "Skeniranja identificiraju poznatu vjerodajnicu, ali ne mijenjaju stanje alarma.",
        "directActionHelp": "Skeniranja mogu zatražiti odabranu radnju kroz uobičajeni cjevovod alarma.",
        "authenticationPolicyHelp": "Odaberite je li oznaka sama dovoljna ili ovaj čitač dodatno zahtijeva PIN.",
        "modeReview": "Ovaj je čitač ovdje ranije postavljen na „{{chosen}}”, ali i dalje radi kao „{{current}}”. Što želite koristiti?",
        "useMode": "Koristi: {{mode}}",
        "trustLimit": "Povjerenje u čitač prenisko je za ovaj način. Skeniranja se odbijaju ili samo identificiraju osobu.",
        "directActionSelectHelp": "Radnja koju treba zatražiti kada je ovaj čitač u načinu Izravna radnja.",
        "cooldownHelp": "Zanemari ponovljena skeniranja iste vjerodajnice s ovog čitača tijekom ovog vremena.",
        "trust": {
          "trusted": "Pouzdano",
          "untrusted": "Nepouzdano",
          "enrollmentOnly": "Samo upis"
        },
        "deleteReader": "Izbriši čitač"
      },
      "diagnostics": {
        "title": "MQTT dijagnostika",
        "description": "Pregledajte zdravlje mosta, pretplate, primljene bajtove sadržaja, odluke povezivanja i cjevovod senzora bez promjene stanja alarma.",
        "bridgeHealth": "Zdravlje mosta",
        "bridge": "MQTT most",
        "bridgeEnabled": "Most omogućen",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Sve pretplate",
        "bindingSubscriptions": "Teme povezivanja senzora",
        "tagSubscriptions": "Teme čitača oznaka",
        "commandSubscription": "Pretplata na naredbe",
        "lastMessage": "Zadnja MQTT poruka",
        "activeBindings": "MQTT povezivanja senzora",
        "topic": "Tema",
        "expectedActive": "Očekivano aktivno/otvoreno",
        "expectedInactive": "Očekivano neaktivno/zatvoreno",
        "lastResult": "Zadnji rezultat",
        "inspect": "Pregledaj",
        "listenNext": "Slušaj u blizini",
        "testPayload": "Testni sadržaj",
        "openSensor": "Otvori senzore",
        "noBindings": "Nijedno MQTT povezivanje stanja nije podešeno.",
        "liveInspector": "Pregledavač poruka uživo",
        "listening": "Slušanje",
        "notListening": "Ne sluša se",
        "scope": "Opseg slušanja",
        "scopeConfigured": "Promet podešenih povezivanja",
        "scopeBinding": "Odabrano povezivanje i obližnje teme",
        "scopeAllRubise": "Sav promet osnovne teme RUBISE-a",
        "binding": "Povezivanje senzora",
        "duration": "Trajanje",
        "startListening": "Počni slušati",
        "stopListening": "Prestani slušati",
        "clear": "Očisti dijagnostiku",
        "listeningUntil": "Privremeni slušatelj prestaje u {{time}}.",
        "noEvents": "U ovom međuspremniku dijagnostike nisu uočene MQTT poruke.",
        "dryRun": "Probni rad",
        "simulateRetained": "Procijeni kao zadržanu poruku",
        "evaluate": "Procijeni",
        "wouldAccept": "Ovaj sadržaj bio bi prihvaćen.",
        "wouldReject": "Ovaj sadržaj bio bi odbijen.",
        "noPublishNoAlarm": "Ovaj test ne objavljuje MQTT, ne ažurira senzor niti utječe na alarm.",
        "rawPayload": "Sirovi sadržaj",
        "escapedPayload": "Sadržaj s escape znakovima",
        "hexPreview": "Heksadecimalni bajtovi",
        "payloadLength": "Duljina sadržaja",
        "normalizedPayload": "Normalizirani sadržaj",
        "expectedValues": "Očekivane vrijednosti",
        "mappingResult": "Rezultat mapiranja",
        "generatedCommands": "Testne naredbe spremne za kopiranje",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt ne uklanja jednostruke navodnike. Koristite -m OPEN, a ne -m 'OPEN', ili apostrofi postaju dio MQTT sadržaja.",
        "retained": "zadržano (retained)",
        "notRetained": "nije zadržano",
        "bindingMatched": "Podudarno povezivanje {{id}}",
        "noBindingMatched": "Nijedno povezivanje ne odgovara ovoj temi",
        "closestTopic": "Najbliža podešena tema: {{topic}}",
        "sensitivePayloadHidden": "Osjetljiv sadržaj skriven",
        "loadFailed": "Učitavanje MQTT dijagnostike nije uspjelo.",
        "listenFailed": "Pokretanje slušatelja MQTT dijagnostike nije uspjelo.",
        "stopFailed": "Zaustavljanje slušatelja MQTT dijagnostike nije uspjelo.",
        "evaluateFailed": "Procjena ovog MQTT sadržaja nije uspjela.",
        "clearFailed": "Čišćenje MQTT dijagnostike nije uspjelo.",
        "health": {
          "healthy": "Ispravno",
          "never_received": "Čeka se prva poruka",
          "repeated_unmapped_payloads": "Sadržaji nisu mapirani",
          "subscription_missing": "Nije pretplaćeno",
          "binding_conflict": "Sukob tema",
          "sensor_disabled": "Senzor onemogućen",
          "binding_disabled": "Povezivanje onemogućeno"
        },
        "results": {
          "observed": "Uočeno",
          "accepted": "Prihvaćeno",
          "rejected": "Odbijeno",
          "passed": "Prošlo",
          "failed": "Neuspjelo",
          "changed": "Promijenjeno",
          "unchanged": "Nepromijenjeno",
          "submitted": "Predano",
          "presentation_only": "Samo prikaz",
          "not_reached": "Nije dosegnuto",
          "not_run_dry_test": "Nije pokrenuto u probnom testu",
          "absent": "Odsutno",
          "ignored": "Zanemareno"
        },
        "reasons": {
          "invalid_payload": "Sadržaj se nije mogao dekodirati ili parsirati.",
          "payload_not_mapped": "Normalizirana vrijednost ne odgovara nijednoj podešenoj vrijednosti ovog povezivanja.",
          "sensor_id_mismatch": "ID senzora dijeljene teme pripada drugom povezivanju.",
          "retained_message_ignored": "Pravilo sigurnosti zadržanih poruka odbilo je ovu poruku.",
          "topic_not_matched": "Tema se točno ne podudara s podešenim povezivanjem.",
          "internal_error": "Cjevovod obrade senzora sigurno je zakazao.",
          "duplicate_state": "Senzor je ponovio stanje koje je već prijavio.",
          "auto_clear": "Senzor se vratio u mirno stanje nakon svoje odgode vraćanja.",
          "retrigger_suppressed": "Ponavljanje istog događaja unutar prozora ponavljanja.",
          "retained_state_only": "Zadržana poruka postavila je trenutno stanje bez okidanja.",
          "state_field_absent": "Poruka nema polje stanja (na primjer ažuriranje samo baterije), pa se stanje senzora ne mijenja."
        },
        "stages": {
          "message_received": "Poruka primljena",
          "binding_match": "Tema odgovara povezivanju",
          "binding_enabled": "Povezivanje omogućeno",
          "payload_decode": "UTF-8 dekodiranje",
          "retained_policy": "Pravilo zadržanih poruka",
          "payload_parse": "Parsiranje sadržaja",
          "sensor_id_match": "ID senzora dijeljene teme",
          "normalization": "Normalizacija",
          "payload_mapping": "Mapiranje sadržaja",
          "activity_coalescing": "Spajanje povijesti aktivnosti",
          "sensor_pipeline": "Kanonski cjevovod senzora",
          "state_field": "Polje stanja",
          "payload_size": "Veličina sadržaja"
        },
        "pipelineResult": "Cjevovod senzora",
        "submittedToPipeline": "Predano uobičajenom cjevovodu senzora alarma",
        "notSubmittedToPipeline": "Nije predano",
        "overviewHelp": "Pregledajte pretplate povezivanja senzora, nedavne rezultate mapiranja i sigurnu dijagnostiku sadržaja.",
        "openDiagnostics": "Otvori dijagnostiku",
        "identicalRepeated": "Uočenih jednakih odbijenih poruka: {{count}}; prikazano kao jedan ograničen dijagnostički zapis.",
        "identicalRepeated_one": "Uočena jednaka odbijena poruka: {{count}}; prikazano kao jedan ograničen dijagnostički zapis.",
        "identicalRepeated_few": "Uočene jednake odbijene poruke: {{count}}; prikazano kao jedan ograničen dijagnostički zapis.",
        "qos": "QoS",
        "scopeTopic": "Jedna tema",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_few": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT upravitelj",
      "subtitle": "Podesite neobavezni MQTT most za objavljivanje stanja, sigurne naredbe, prihvat događaja senzora, povezivanja po senzoru i otkrivanje.",
      "sections": {
        "overview": "Pregled",
        "publishing": "Objavljivanje",
        "commands": "Naredbe",
        "sensors": "Senzori",
        "discovery": "Otkrivanje",
        "advanced": "Napredno",
        "tagReaders": "Čitači oznaka",
        "help": "Pomoć",
        "diagnostics": "Dijagnostika"
      },
      "fields": {
        "securityEvents": "Objavljuj sigurnosne događaje",
        "integrationEvents": "Objavljuj događaje integracija",
        "schema": "MQTT shema",
        "topicSummary": "Sažetak tema",
        "commandExample": "Primjer naredbe",
        "sensorEventExample": "Primjer događaja senzora"
      },
      "warnings": {
        "mqttUnavailable": "Da bi MQTT bio dostupan, podesite MQTT integraciju Home Assistanta s brokerom, zatim ovdje koristite Ponovno učitaj MQTT most.",
        "commandTopicEnabled": "MQTT naredbe mogu upravljati alarmom. Koristite ovo samo s pouzdanim brokerom i mrežom.",
        "commandsWithoutPin": "Naredbe bez PIN-a manje su sigurne. Zahtijevajte PIN osim ako je izvor potpuno pouzdan.",
        "disarmWithoutPin": "Razoružavanje bez PIN-a nije sigurna osim ako su vaš broker i mreža strogo pouzdani.",
        "genericSensorEvents": "Generički MQTT događaji senzora ulaze u uobičajeni cjevovod senzora alarma.",
        "unknownSensors": "Nepoznati MQTT senzori su dopušteni. Pažljivo pregledajte nazive izvora i ID-ove.",
        "autoPromoteSensors": "Automatsko promoviranje može stvoriti upravljane senzore iz novih MQTT ID-ova.",
        "retainEvents": "Zadržane poruke događaja mogu zbuniti pretplatnike i obično bi trebale ostati onemogućene.",
        "discoveryEnabled": "MQTT otkrivanje je napredno i može stvoriti duplicirane entitete u ovoj instanci Home Assistanta."
      },
      "actions": {
        "openMqttManager": "Otvori MQTT upravitelj",
        "openSensors": "Podesite povezivanja senzora u Senzorima"
      },
      "status": {
        "bridge": "MQTT most",
        "baseTopic": "Osnovna tema",
        "stateTopic": "Tema stanja",
        "commandTopic": "Tema naredbi",
        "genericSensorTopic": "Generička tema senzora",
        "sensorBindings": "Povezivanja senzora",
        "discovery": "Otkrivanje",
        "reloaded": "Zatraženo ponovno učitavanje MQTT mosta.",
        "testPublished": "Zatraženo testno objavljivanje MQTT-a.",
        "discoveryPublished": "Zatraženo objavljivanje MQTT otkrivanja.",
        "discoveryCleared": "Zatraženo čišćenje MQTT otkrivanja."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm nikad ne objavljuje natrag vrijednosti PIN-a. Sadržaje naredbi provjerava postojeća logika alarma.",
          "title": "Naredbe i rezultati naredbi",
          "description": "Prvo se pretplatite na temu rezultata, zatim objavite zahtjev. Podržane naredbe su PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS i DISARM.",
          "choose": "Primjer naredbe",
          "code": "RUBISE PIN korisnika čuva se kao string pod navodnicima kako bi se sačuvale vodeće nule. PING i STATUS ga ne trebaju.",
          "requestId": "Vrijednost korelacije koju generira klijent, kopirana u rezultat naredbe.",
          "source": "Stabilan naziv klijenta koji se koristi u kontekstu revizije i neobaveznom filtru Dopušteni izvori.",
          "resultsTitle": "Obrada rezultata",
          "results": "accepted prijavljuje je li RUBISE primijenio zahtjev. Odbijeni rezultat uključuje siguran razlog i trenutno stanje zaključavanja.",
          "enabled": "Pretplata na naredbe trenutno je omogućena.",
          "disabled": "Pretplata na naredbe trenutno je onemogućena. Omogućite je u Naredbama prije testiranja.",
          "denials": "Uobičajeni razlozi odbijanja uključuju invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed i retained_message_ignored."
        },
        "sensors": "Generički sensor_event prihvaća normalizirani JSON. MQTT povezivanja po senzoru podešavaju se na svakom upravljanom senzoru u kartici Senzori.",
        "advanced": "Ove su vrijednosti prikazane za MQTT klijente i dijagnostiku. Vrijednosti podataka, ključevi načina, nazivi događaja i nazivi tema ostaju tehnički.",
        "securityEvents": "Objavljuj događaje životnog ciklusa alarma/sigurnosti kao što su zaključavanje, SOS i odbijanje naredbi kada su dostupni.",
        "integrationEvents": "Objavljuj odabrane događaje mosta/integracije kao što je aktivnost RF Bridgea ili ESPHomea kada je omogućeno.",
        "intro": "Naučite kako povezati MQTT klijente s brokerom koji koristi Home Assistant, razumjeti RUBISE teme te graditi sigurne naredbe, događaje senzora, povezivanja i skeniranja oznaka.",
        "platform": "Format primjera",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS ljuska",
          "raw": "Sirovi sadržaj ili tema"
        },
        "bridgeAvailable": "MQTT dostupan · aktivnih pretplata: {{count}}",
        "bridgeAvailable_one": "MQTT dostupan · aktivna pretplata: {{count}}",
        "bridgeAvailable_few": "MQTT dostupan · aktivne pretplate: {{count}}",
        "bridgeUnavailable": "MQTT je nedostupan ili odspojen",
        "copy": "Kopiraj",
        "copied": "Kopirano",
        "copyLabel": "Kopiraj {{label}}",
        "copySuccess": "MQTT primjer kopiran.",
        "copyFailed": "Preglednik nije mogao kopirati ovaj MQTT primjer.",
        "broker": {
          "title": "Postavljanje brokera i veze",
          "description": "MQTT broker je poslužitelj poruka koji dijele Home Assistant, RUBISE i MQTT klijenti. RUBISE koristi MQTT integraciju Home Assistanta; ne povezuje se izravno s brokerom niti pohranjuje vjerodajnice brokera.",
          "whereTitle": "Gdje radi broker",
          "whereBody": "Koristite dodatak Mosquitto Broker na Home Assistant OS-u, drugo pouzdano računalo na lokalnoj mreži ili drugi broker koji je već podešen za Home Assistant.",
          "addressTitle": "Koju adresu koristiti",
          "addressBody": "127.0.0.1 znači računalo na kojem radi mosquitto_pub. S drugog računala koristite LAN naziv računala ili IP adresu računala brokera.",
          "integrationTitle": "Veza s Home Assistantom",
          "integrationBody": "Podesite Postavke → Uređaji i usluge → MQTT s hostom brokera, portom, autentifikacijom i TLS postavkama. MQTT upravitelj postaje dostupan nakon što se Home Assistant poveže.",
          "securityTitle": "Portovi i sigurnost",
          "securityBody": "Port 1883 obično znači nešifrirani MQTT, a 8883 obično znači MQTT preko TLS-a, ali koristite vrijednosti podešene na vašem brokeru. Teme naredbi držite na pouzdanoj mreži.",
          "stepInstall": "Instalirajte ili utvrdite MQTT broker i stvorite vjerodajnice prema dokumentaciji brokera.",
          "stepIntegration": "Povežite MQTT integraciju Home Assistanta s tim brokerom i potvrdite da je dostupna.",
          "stepEnable": "Omogućite RUBISE MQTT most, zatim omogućite samo dolazne značajke koje namjeravate koristiti.",
          "stepSubscribe": "Pretplatite se na temu statusa ili rezultata prije objavljivanja testnog zahtjeva.",
          "authNote": "Autentificirani klijenti možda trebaju -u <USERNAME> i opciju sigurne lozinke svog klijenta. TLS opcije poput --cafile dodajte samo kada to broker zahtijeva. RUBISE nikad ne pohranjuje ove argumente klijenta."
        },
        "topics": {
          "title": "Teme i smjer poruka",
          "description": "Tema je imenovani kanal koji koriste izdavači i pretplatnici. Ove vrijednosti prate trenutnu RUBISE konfiguraciju.",
          "purpose": "Svrha",
          "topic": "Trenutna tema",
          "direction": "Smjer",
          "behavior": "Ponašanje",
          "availability": "Dostupnost",
          "availabilityDescription": "Zadržano stanje mosta na mreži/izvan mreže.",
          "state": "Jednostavno stanje",
          "stateDescription": "Zadržano strojno čitljivo stanje alarma.",
          "status": "Bogati status",
          "statusDescription": "Zadržani JSON status za nadzorne ploče i panele.",
          "events": "Tok događaja",
          "eventsDescription": "Nezadržani događaji alarma, sigurnosti, integracija i neobavezni događaji senzora.",
          "commands": "Naredbe",
          "commandsDescription": "Nezadržani zahtjevi koje RUBISE prima i provjerava.",
          "commandResults": "Rezultati naredbi",
          "commandResultsDescription": "Nezadržani prihvaćeni ili odbijeni rezultat povezan preko request_id.",
          "sensorEvents": "Generički događaji senzora",
          "sensorEventsDescription": "Nezadržani normalizirani JSON senzora koji RUBISE prima.",
          "retainWarning": "Zadržite dostupnost, stanje i status kada je koristan trenutni snimak. Nikad ne zadržavajte naredbe, generičke događaje senzora ni skeniranja oznaka."
        },
        "direction": {
          "inbound": "Klijent → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Generički događaji senzora",
          "description": "Koristite sensor_event kada izdavač može poslati potpun normalizirani objekt senzora koji sadrži ID, vrstu, događaj i stanje.",
          "enabled": "Prihvat generičkih događaja senzora trenutno je omogućen.",
          "disabled": "Prihvat generičkih događaja senzora trenutno je onemogućen. Omogućite ga u Senzorima prije testiranja.",
          "distinction": "Generički događaji senzora već opisuju normalizirani RUBISE događaj. Povezivanja po senzoru umjesto toga prevode postojeći jednostavni sadržaj stanja uređaja u taj normalizirani oblik."
        },
        "bindings": {
          "title": "MQTT povezivanja po senzoru",
          "description": "MQTT povezivanja stanja podešavaju se na upravljanim senzorima u kartici Senzori. Pretplaćuju se na postojeću temu uređaja i prevode njegovo tekstualno ili JSON stanje u događaj RUBISE senzora.",
          "openSensors": "Otvori Senzore",
          "stepNew": "Za novi MQTT senzor otvorite Senzori → MQTT senzori → Dodaj MQTT senzor.",
          "stepExisting": "Za postojeći upravljani senzor uredite ga i dodajte povezivanje MQTT teme stanja.",
          "stepConfigure": "Postavite točnu temu, format sadržaja, QoS, prihvaćene vrijednosti, JSON putanje i pravilo zadržanih poruka.",
          "stepReload": "Spremite senzor i ponovno učitajte MQTT most kada promijenjena pretplata još nije aktivna.",
          "choose": "Podešeno povezivanje",
          "topic": "Točna tema",
          "format": "Format i QoS",
          "acceptedActive": "Vrijednosti otvoreno / aktivno",
          "acceptedInactive": "Vrijednosti zatvoreno / neaktivno",
          "paths": "JSON putanje: stanje={{state}}, ID senzora={{id}}, obavezni ID={{match}}. To su jednostavne putanje s točkama, a ne potpuni JSONPath.",
          "mapping": "Popisi tekstualnih sadržaja su točni i razlikuju velika i mala slova. Kontaktni senzori mapiraju vrijednosti otvoreno/zatvoreno na stanja kontakta; senzori pokreta i ostali mapiraju podešene vrijednosti aktivno/neaktivno koristeći vrstu upravljanog senzora.",
          "observability": "Odbijeni sadržaji povezivanja nikad ne okidaju alarm. Sigurni razlozi se bilježe, a MQTT_SENSOR_EVENT_REJECTED emitira se na toku događaja kada je objavljivanje događaja dostupno; PIN-ovi i tajne vjerodajnica nisu uključeni.",
          "noBindings": "Nijedno MQTT povezivanje stanja nije podešeno. Koristite Otvori Senzore za stvaranje jednog, zatim se vratite ovdje za prilagođene primjere.",
          "bridgeDisabled": "MQTT most je onemogućen.",
          "globalDisabled": "Globalna MQTT povezivanja senzora su onemogućena.",
          "sensorDisabled": "Upravljani senzor je onemogućen.",
          "bindingDisabled": "Ovo povezivanje je onemogućeno.",
          "topicMissing": "Ovo povezivanje nema temu.",
          "wildcardTopic": "Zamjenski znakovi u temama nisu dopušteni za povezivanja senzora.",
          "reservedTopic": "Ova tema je u sukobu s rezerviranom RUBISE temom.",
          "ready": "Ovo povezivanje ispunjava uvjete za pretplatu.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT čitači oznaka",
          "description": "Čitač oznaka pretplaćuje se na jednu točnu temu i predaje vjerodajnicu ujedinjenom sustavu identiteta. Nije isto što i tema naredbi alarma.",
          "choose": "Podešeni čitač",
          "topic": "Točna tema skeniranja",
          "payload": "Format sadržaja i JSON putanja",
          "mode": "Način čitača",
          "policy": "Autentifikacija i normalizacija",
          "noReaders": "Nijedan MQTT čitač oznaka nije podešen. Dodajte jedan u Čitačima oznaka za generiranje prilagođenog primjera.",
          "safety": "Nepoznate vjerodajnice prema zadanim postavkama ne rade ništa. Zadržana skeniranja se odbijaju, ponovljeni ID-ovi događaja i stanke sprječavaju duplikate, a svaka radnja alarma i dalje koristi uobičajeni cjevovod autorizacije."
        },
        "examples": {
          "subscribeStatus": "Pretplati se na bogati status",
          "subscribeResults": "Pretplati se na rezultate naredbi",
          "publishCommand": "Objavi odabranu naredbu",
          "publishSensorEvent": "Objavi generički događaj senzora",
          "publishBindingActive": "Objavi stanje povezivanja otvoreno ili aktivno",
          "publishBindingInactive": "Objavi stanje povezivanja zatvoreno ili neaktivno",
          "publishTagScan": "Objavi skeniranje čitača oznaka"
        },
        "rejections": {
          "reason": "Razlog",
          "meaning": "Značenje",
          "action": "Što provjeriti",
          "effect": "Učinak na alarm",
          "invalidPayload": "Parsiranje JSON-a ili sadržaja nije uspjelo.",
          "notMapped": "Uočeno stanje nije odgovaralo nijednom podešenom popisu sadržaja.",
          "idMismatch": "JSON poruka dijeljene teme pripada drugom ID-u senzora.",
          "retained": "Broker je označio poruku kao zadržanu i pravilo sigurnosti ju je odbilo.",
          "internal": "Normalizirani cjevovod senzora bio je nedostupan ili obrada nije uspjela.",
          "noSubscription": "Nema pretplate",
          "noSubscriptionMeaning": "RUBISE nikad nije primio poruku jer su most, globalno povezivanje, senzor, povezivanje ili tema neaktivni.",
          "checkJson": "Provjerite JSON i podešene putanje s točkama.",
          "checkLists": "Točno uskladite pravopis i velika/mala slova s prihvaćenim vrijednostima.",
          "checkId": "Provjerite json_sensor_id_path i match_sensor_id.",
          "publishWithoutRetain": "Objavite bez zastavice retain.",
          "checkLogs": "Pregledajte sigurne zapise Home Assistanta i dostupnost mosta.",
          "reload": "Omogućite sva vrata, koristite točnu nerezerviranu temu i ponovno učitajte most.",
          "noTrigger": "Odbijeno; bez okidanja alarma.",
          "intentionalIgnore": "Zanemareno za ovo povezivanje.",
          "notReceived": "Nijedan događaj ne dolazi do cjevovoda senzora."
        },
        "troubleshooting": {
          "title": "Rješavanje problema i sigurnost",
          "unavailable": "MQTT nedostupan znači da Home Assistant nije povezan s brokerom ili MQTT integracija nije učitana.",
          "noResult": "Ako naredbe ne daju rezultat, prvo se pretplatite, provjerite točne trenutne teme, omogućite rezultate naredbi i potvrdite da je izvor dopušten.",
          "invalidPayload": "Za produkciju koristite pravi JSON. Korisnici PowerShella trebali bi radije koristiti ConvertTo-Json kako bi izbjegli uklanjanje navodnika.",
          "retained": "Uklonite zadržane poruke naredbi, senzora ili skeniranja s brokera prije ponovnog povezivanja klijenata.",
          "reload": "Ponovno učitajte MQTT most nakon promjene tema, povezivanja, čitača ili postavki Otkrivanja kada se pretplate ne ažuriraju.",
          "privacy": "RUBISE ne uključuje vrijednosti PIN-a, sirove vjerodajnice niti lozinke brokera u objavljene rezultate ni uobičajenu dijagnostiku."
        }
      },
      "errors": {
        "actionFailed": "MQTT radnja nije uspjela."
      },
      "modern": {
        "editReader": "Uredi čitač",
        "attention": "Treba pažnju",
        "bridgeHealth": "Zdravlje mosta",
        "section": "Odjeljak MQTT upravitelja",
        "subscriptions": "Pretplate",
        "inbound": "Dolazne značajke",
        "security": "Sigurnosno stanje",
        "outbound": "Odlazno objavljivanje",
        "summary": "Operativni sažetak MQTT-a",
        "collapseReader": "Sažmi postavke čitača",
        "outboundHelp": "Kanali stanja i događaja koje objavljuje RUBISE.",
        "noAttention": "Nijedno upozorenje MQTT konfiguracije ne treba pažnju.",
        "attentionHelp": "Postavke ili uvjeti izvođenja vrijedni pregleda.",
        "securityHelp": "Zaštite velikog učinka i neobavezno ponašanje otkrivanja.",
        "schemaHelp": "Trenutna RUBISE MQTT shema i podešeni registar tema.",
        "bridgeHealthHelp": "Dostupnost MQTT-a Home Assistanta i trenutni sažetak veze RUBISE-a.",
        "advancedDescription": "Pregledajte aktivnu shemu, registar tema i sigurne primjere sadržaja.",
        "tagReadersDescription": "Upravljajte pouzdanim MQTT čitačima vjerodajnica bez otkrivanja vrijednosti vjerodajnica.",
        "sensorsDescription": "Primajte normalizirane događaje senzora i upravljajte MQTT povezivanjima stanja po senzoru.",
        "inboundHelp": "Naredbe, događaji senzora, povezivanja i čitači vjerodajnica koje RUBISE prihvaća.",
        "discoveryDescription": "Objavljujte neobavezne entitete Home Assistant MQTT otkrivanja i odaberite prihvatljive izvore upravljanih senzora.",
        "publishingDescription": "Odaberite koji se RUBISE tokovi stanja i događaja objavljuju i kako se postupa sa zadržanim stanjem.",
        "overviewDescription": "Pregledajte zdravlje mosta, odlazno objavljivanje, dolazne kontrole i sigurnosne postavke na prvi pogled.",
        "commandsDescription": "Upravljajte alarmom preko pouzdane MQTT teme naredbi koristeći postojeći cjevovod autorizacije."
      },
      "sensorsTab": {
        "add": "Dodaj MQTT senzor",
        "turnOn": "Uključi",
        "listTitle": "MQTT senzori",
        "online": "Na mreži",
        "offline": "Izvan mreže",
        "silent": "Šuti",
        "tamper": "Sabotaža",
        "healthSensors": "MQTT senzori",
        "listen": "Slušaj",
        "lowBatteryCount": "Slaba baterija",
        "healthTitle": "Zdravlje senzora",
        "state": "Stanje: {{value}}",
        "edit": "Uredi u Senzorima",
        "battery": "Baterija {{value}} %",
        "batteryLow": "Slaba baterija {{value}} %",
        "open": "Otvori MQTT senzore",
        "lastMessage": "Zadnja poruka: {{value}}",
        "importZigbee2mqtt": "Uvezi iz Zigbee2MQTT-a",
        "genericTitle": "Napredno: dijeljena tema događaja senzora",
        "empty": "Još nema MQTT senzora. Koristite Dodaj MQTT senzor.",
        "healthHelp": "Stanje na mreži, baterija i šutnja MQTT senzora.",
        "inputOff": "MQTT ulaz senzora je isključen, pa se MQTT senzori zanemaruju.",
        "summary": "Senzori: {{sensors}} · Na mreži: {{online}} · Izvan mreže: {{offline}} · Trebaju pažnju: {{attention}}",
        "description": "Senzori koji se javljaju preko MQTT-a, s njihovim zdravljem. Dodajte senzore ovdje ili u Senzorima."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Naoružaj – odsutan",
          "arm_home": "Naoružaj – kod kuće",
          "arm_night": "Naoružaj – noć",
          "arm_vacation": "Naoružaj – odmor",
          "arm_custom_bypass": "Naoružaj – prilagođeno zaobilaženje",
          "disarm": "Razoružaj"
        },
        "compatible": "Kompatibilno",
        "title": "Format naredbi",
        "strict": "Strogo (RUBISE)",
        "shellExample": "Test iz naredbenog retka",
        "haExample": "MQTT alarmni panel Home Assistanta",
        "stateNames": "Nazivi stanja na temi stanja",
        "help": "Odaberite što tema naredbi prihvaća.",
        "payloadNames": "Nazivi naredbi (ostavite prazno za standardne nazive)",
        "disarmNeedsCode": "U kompatibilnom načinu razoružavanje uvijek treba kod.",
        "stateNamesHelp": "Ostavite prazno za objavljivanje naziva stanja Home Assistanta (armed_away, disarmed…). Postavite naziv samo ako vaša tipkovnica očekuje drugi.",
        "strictHelp": "Svako naoružavanje ili razoružavanje mora uključivati ID zahtjeva i vrijeme isteka. Ponovljene ili zakašnjele poruke se odbijaju. Koristite ovo za vlastite automatizacije i RUBISE uređaje.",
        "compatibleHelp": "Prihvaća ono što šalju standardne MQTT alarmne tipkovnice: običan ARM_AWAY ili DISARM, ili JSON s naredbom i kodom. Koristite ovo za MQTT alarmni panel Home Assistanta, tipkovnice u stilu Alarma i zidne tablete.",
        "compatibleRisk": "Svatko tko može objavljivati na ovoj temi može pokušati naredbe. Razoružavanje u ovom načinu uvijek treba kod, a pogrešni kodovi računaju se prema zaključavanju PIN-a. Zaštitite svoj broker korisničkim imenom i lozinkom."
      },
      "getStarted": {
        "fix": {
          "zones": "Otvori Zone",
          "haMqtt": "Postavi MQTT",
          "broker": "Otvori MQTT postavke"
        },
        "status": {
          "broker": "Broker odspojen",
          "haMqtt": "MQTT integracija Home Assistanta nije postavljena"
        },
        "steps": {
          "input": "MQTT ulaz senzora uključen",
          "haMqtt": "MQTT integracija Home Assistanta",
          "sensors": "Dodanih MQTT senzora: {{count}}",
          "sensors_one": "Dodan MQTT senzor: {{count}}",
          "sensors_few": "Dodana MQTT senzora: {{count}}",
          "broker": "Povezano s MQTT brokerom",
          "zones": "Senzora u zoni: {{count}} od {{total}}",
          "zones_one": "Senzora u zoni: {{count}} od {{total}}",
          "zones_few": "Senzora u zoni: {{count}} od {{total}}"
        },
        "title": "Započnite s MQTT senzorima",
        "help": {
          "input": "Uključuje MQTT most i povezivanja po senzoru.",
          "sensors": "Vođeno postavljanje sluša dok aktivirate svaki senzor.",
          "haMqtt": "Dodajte MQTT integraciju u Postavke → Uređaji i usluge.",
          "broker": "Provjerite radi li broker i može li se MQTT integracija prijaviti.",
          "zones": "Senzor bez zone računa se u svakom načinu naoružavanja."
        },
        "description": "Nekoliko koraka od nepostojanja MQTT-a do senzora koji štite vaš dom."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge interni",
      "externalRfBridge": "RF Bridge vanjski",
      "mqtt": "MQTT",
      "haEntity": "HA entitet",
      "custom": "Prilagođeno",
      "unknown": "Nepoznato",
      "unmanaged": "Neupravljano",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Razoružano",
        "arming": "Naoružavanje",
        "arming_home": "Naoružavanje – kod kuće",
        "arming_away": "Naoružavanje – odsutan",
        "armed_home": "Naoružano – kod kuće",
        "armed_away": "Naoružano – odsutan",
        "armed_night": "Naoružano – noć",
        "armed_vacation": "Naoružano – odmor",
        "armed_custom_bypass": "Naoružano – prilagođeno zaobilaženje",
        "pending": "Odgoda ulaza",
        "triggered": "Okinut",
        "unavailable": "Nedostupno",
        "unknown": "Nepoznato",
        "lockedOut": "Zaključano"
      },
      "actions": {
        "armHome": "Naoružaj – kod kuće",
        "armAway": "Naoružaj – odsutan",
        "armNight": "Naoružaj – noć",
        "armVacation": "Naoružaj – odmor",
        "armCustomBypass": "Naoružaj – prilagođeno",
        "disarm": "Razoružaj",
        "clear": "Očisti",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "Povijest",
        "guidedTest": "Pokreni vođeni test alarma"
      },
      "timers": {
        "exit_delay": "Odgoda izlaza",
        "entry_delay": "Odgoda ulaza",
        "trigger_timeout": "Vremensko ograničenje okidanja",
        "lockout": "Zaključavanje PIN-a"
      },
      "messages": {
        "ready": "Spremno",
        "readyToArm": "Spremno za naoružavanje",
        "sensorsActive": "Aktivnih senzora: {{count}}",
        "sensorsActive_one": "Aktivan senzor: {{count}}",
        "sensorsActive_few": "Aktivna senzora: {{count}}",
        "noModesEnabled": "Nijedan način naoružavanja nije omogućen. Podesite načine u RUBISE Home Alarm.",
        "enterPin": "Unesite PIN",
        "pinRequired": "PIN je obavezan",
        "wrongPin": "Pogrešan PIN",
        "pinLocked": "PIN zaključan",
        "commandAccepted": "Naredba prihvaćena",
        "commandUnavailable": "Naredba nedostupna",
        "commandNotAllowed": "Naredba nije dopuštena",
        "missingCode": "PIN je obavezan",
        "invalidPayload": "Neispravan sadržaj naredbe",
        "triggeredBy": "Okinuo: {{sensor}}",
        "recentActivity": "Nedavna aktivnost",
        "activeSensors": "Aktivni senzori",
        "lastAction": "Zadnja radnja",
        "sourceHealth": "Zdravlje izvora",
        "configError": "Podesite entitet alarm_control_panel za ovu karticu.",
        "eventsUnavailable": "Ažuriranja uživo nisu dostupna; možda će biti potrebna rezervna provjera (polling).",
        "safetyGestureEnabled": "Sigurnosni pokret omogućen"
      },
      "editor": {
        "layout": "Raspored",
        "autoProfile": "Automatski profil",
        "updateMode": "Način ažuriranja",
        "pinEntryMode": "Način unosa PIN-a",
        "showRecentSensors": "Prikaži nedavne senzore",
        "showActiveSensors": "Prikaži aktivne senzore",
        "showZones": "Prikaži zone",
        "showSourceHealth": "Prikaži zdravlje izvora",
        "sosEnabled": "Sigurnosni pokret",
        "sosGesture": "Pokret",
        "sosHoldSeconds": "Sekunde držanja",
        "activityTimeFormat": {
          "label": "Vrijeme aktivnosti",
          "elapsed": "Koliko davno",
          "clock": "Sat",
          "both": "Oboje"
        },
        "moreViewMode": {
          "label": "Prikaz dodatnih pojedinosti",
          "takeover": "Zaslon kartice",
          "dialog": "Skočni prozor"
        },
        "iconUrl": {
          "label": "URL prilagođene ikone",
          "description": "Neobavezan URL slike. Ako nije dostupan, koristi se RUBISE amblem."
        },
        "hiddenAction": {
          "title": "Skrivena radnja",
          "enabled": "Omogući skrivenu radnju",
          "description": "Neobavezan skriveni pokret za hitne radnje/SOS bez prikaza vidljivog SOS gumba.",
          "gesture": "Pokret",
          "gestures": {
            "disabled": "Onemogućeno",
            "cornerTopLeft": "Držite gornji lijevi kut",
            "cornerTopRight": "Držite gornji desni kut",
            "cornerBottomLeft": "Držite donji lijevi kut",
            "cornerBottomRight": "Držite donji desni kut",
            "holdDisarm": "Držite Razoružaj",
            "holdPinButton": "Držite gumb tipkovnice"
          },
          "holdSeconds": "Trajanje držanja",
          "pinButton": "Gumb tipkovnice",
          "confirm": "Zahtijevaj potvrdu",
          "disarmWarning": "Ako Razoružaj otvara potvrdu PIN-a, podesite pokret gumba tipkovnice kao rezervu."
        },
        "language": {
          "label": "Jezik",
          "auto": "Automatski",
          "description": "Automatski prati jezik RUBISE panela kada je dostupan, zatim jezik Home Assistanta, a kao rezerva engleski."
        }
      },
      "pin": {
        "code": "Kod",
        "enterCode": "Unesite kod",
        "enterCodeForAction": "Unesite kod za: {{action}}"
      },
      "status": {
        "ready": "Spremno",
        "readyToArm": "Spremno za naoružavanje",
        "protected": "Zaštićeno",
        "stateUnavailable": "Stanje nedostupno",
        "alarmTriggered": "Alarm se oglasio",
        "triggeredBy": "Okinuo: {{sensor}}",
        "entryDelay": "Odgoda ulaza · {{time}}",
        "exitDelay": "Odgoda izlaza · {{time}}",
        "lockedOutRemaining": "Zaključano · {{time}}",
        "activeSensors": "Aktivnih senzora: {{count}}",
        "activeSensors_one": "Aktivan senzor: {{count}}",
        "activeSensors_few": "Aktivna senzora: {{count}}",
        "lastSensor": "Zadnji senzor: {{sensor}}",
        "lastActivity": "Zadnja aktivnost: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktivni senzori",
        "recentActivity": "Nedavna aktivnost"
      },
      "sensors": {
        "more": "+ još {{count}}",
        "more_one": "+ još {{count}}",
        "more_few": "+ još {{count}}",
        "noneActive": "Nema aktivnih senzora",
        "noRecentActivity": "Nema nedavne aktivnosti"
      },
      "more": {
        "showAll": "Prikaži sve",
        "back": "Natrag",
        "close": "Zatvori",
        "recentActivityTitle": "Nedavna aktivnost",
        "activeSensorsTitle": "Aktivni senzori",
        "count": "{{count}} stavki",
        "count_one": "{{count}} stavka",
        "count_few": "{{count}} stavke"
      },
      "hiddenAction": {
        "ready": "Radnja spremna",
        "confirm": "Potvrdi",
        "cancel": "Odustani",
        "sent": "Radnja poslana",
        "failed": "Radnja nije uspjela",
        "prompt": "Potvrdite ovu radnju ili odustanite."
      },
      "sensorStates": {
        "open": "Otvoreno",
        "closed": "Zatvoreno",
        "detected": "Otkriveno",
        "clear": "Mirno",
        "active": "Aktivno",
        "inactive": "Neaktivno",
        "wet": "Mokro",
        "dry": "Suho",
        "on": "Uključeno",
        "off": "Isključeno",
        "cleared": "Očišćeno",
        "alarm": "Alarm",
        "triggered": "Okinut",
        "motion": "Pokret",
        "no_motion": "Nema pokreta",
        "normal": "Normalno",
        "idle": "Mirovanje",
        "activity": "Aktivnost"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Prilagođeni senzor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Prihvaćeno",
        "armingHome": "Naoružavanje – kod kuće",
        "armingAway": "Naoružavanje – odsutan",
        "armingNight": "Naoružavanje – noć",
        "armingVacation": "Naoružavanje – odmor",
        "armingCustom": "Naoružavanje – prilagođeno",
        "disarmed": "Razoružano",
        "sending": "Slanje...",
        "confirming": "Potvrđivanje...",
        "triggering": "Okidanje...",
        "codeRequired": "Potreban je kod",
        "invalidCode": "Neispravan kod",
        "lockedOut": "Zaključano – {{time}}",
        "commandNotAllowed": "Naredba nije dopuštena",
        "cannotArmOpenSensors": "Naoružavanje nije moguće – senzori otvoreni",
        "alarmUnavailable": "Alarm nedostupan",
        "commandRejected": "Naredba odbijena",
        "sosAcknowledged": "SOS potvrđen",
        "sosCleared": "SOS zatvoren"
      },
      "settings": {
        "title": "Kartica Pregleda",
        "description": "Podesite kompaktnu karticu alarma prikazanu na kartici Pregled.",
        "theme": {
          "label": "Tema kartice",
          "description": "Odaberite stil boja koji koristi kartica alarma na Pregledu.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Plava",
            "noir": "Noir",
            "red": "Crvena",
            "gold": "Zlatna",
            "green": "Zelena",
            "pink": "Roza",
            "auto": "Automatski"
          }
        },
        "matchThemeElements": {
          "label": "Uskladi kontrole kartice s temom",
          "description": "Primijeni boju odabrane teme na gumbe radnji, naglaske tipkovnice, panele aktivnosti, rubove i sjaj. Kritična stanja alarma i dalje koriste boje upozorenja."
        },
        "themeGlow": {
          "label": "Sjaj teme",
          "description": "Dodajte mekani sjaj i nijansu boje teme kartici. Isključite za običnu karticu.",
          "options": {
            "off": "Isključeno",
            "soft": "Mekano",
            "full": "Puno"
          }
        },
        "showHeaderIcon": {
          "label": "Prikaži ikonu zaglavlja",
          "description": "Prikažite RUBISE amblem ili vlastitu sliku pokraj naslova kartice."
        },
        "activeSensorLimit": {
          "label": "Prikazani aktivni senzori",
          "description": "Postavite na 0 da sakrijete Aktivne senzore. Veće vrijednosti koristite za rasporede nadzora ili zidnih panela."
        },
        "recentActivityLimit": {
          "label": "Prikazana nedavna aktivnost",
          "description": "Postavite na 0 da sakrijete Nedavnu aktivnost."
        },
        "keypadMode": {
          "label": "Ponašanje tipkovnice",
          "description": "Uvijek prikaži korisno je za zidne panele.",
          "options": {
            "auto": "Prikaži kada je potrebno",
            "always": "Uvijek prikaži tipkovnicu",
            "hidden": "Sakrij tipkovnicu"
          }
        },
        "pinPromptArm": {
          "label": "Zahtjev za PIN pri naoružavanju",
          "description": "Određuje kada kartica traži PIN prije naoružavanja. Provjere PIN-a u pozadinskom sustavu i dalje vrijede."
        },
        "pinPromptDisarm": {
          "label": "Zahtjev za PIN pri razoružavanju",
          "description": "Određuje kada kartica traži PIN prije razoružavanja. Provjere PIN-a u pozadinskom sustavu i dalje vrijede."
        },
        "pinPrompt": {
          "options": {
            "system": "Koristi postavke alarma",
            "always": "Uvijek prvo pitaj",
            "onReject": "Pitaj samo ako je potrebno"
          }
        },
        "fastFeedback": {
          "label": "Brza vizualna povratna informacija",
          "description": "Odmah ažurirajte karticu dok se čeka da Home Assistant potvrdi stanje alarma."
        },
        "showSensorSource": {
          "label": "Prikaži izvor senzora"
        },
        "showSensorDuration": {
          "label": "Prikaži trajanje senzora"
        },
        "layout": {
          "label": "Raspored kartice",
          "description": "Odaberite koliko informacija prikazuje kartica alarma na Pregledu.",
          "options": {
            "auto": "Automatski",
            "compact": "Kompaktno",
            "standard": "Standardno",
            "monitor": "Nadzor",
            "wallPanel": "Zidni panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Zaslon potvrde PIN-a",
          "description": "Prikažite usredotočeni zaslon potvrde PIN-a prije slanja zaštićenih naredbi alarma."
        },
        "pinTakeoverTimeout": {
          "label": "Vremensko ograničenje potvrde PIN-a",
          "description": "Koliko dugo zaslon potvrde ostaje otvoren prije automatskog otkazivanja."
        },
        "keypadButtonSize": {
          "label": "Veličina gumba tipkovnice",
          "description": "Odaberite veličinu gumba tipkovnice koju koristi kartica alarma na Pregledu."
        },
        "keypadDensity": {
          "label": "Razmak tipkovnice",
          "description": "Odaberite koliko je gusto razmaknuta tipkovnica."
        },
        "unavailableGrace": {
          "label": "Odgodno vrijeme nedostupnosti",
          "description": "Zadnje poznato stanje kartice ostaje vidljivo toliko sekundi dok se Home Assistant ponovno povezuje. Postavite na 0 za trenutni prikaz nedostupnosti."
        },
        "sos": {
          "title": "Prikaz SOS / Prisila",
          "description": "Odredite kako Pametna kartica alarma prikazuje aktivne hitne događaje. Tiha prisila ostaje skrivena osim ako se izričito ne omogući.",
          "showSosIncidents": {
            "label": "Prikaži SOS događaje",
            "description": "Prikaži vidljive SOS događaje ili događaje glasne panike na kartici."
          },
          "showDuressIncidents": {
            "label": "Prikaži događaje prisile",
            "description": "Prikaži događaje tihe prisile na ovoj kartici. Ostavite isključeno za zajedničke ili javne nadzorne ploče."
          },
          "showButton": {
            "label": "Prikaži vidljivi SOS gumb",
            "description": "Dodaje SOS gumb koji treba držati radi potvrde. Zadano je onemogućen kako bi se izbjegle slučajne radnje panike."
          },
          "holdSeconds": {
            "label": "Trajanje držanja SOS gumba",
            "description": "Koliko dugo se vidljivi SOS gumb mora držati prije nego što se pojavi potvrda."
          },
          "showAcknowledge": {
            "label": "Prikaži radnju potvrde",
            "description": "Dopustite kartici da potvrdi aktivne događaje kada to politika pozadinskog sustava dopušta."
          },
          "showClear": {
            "label": "Prikaži radnju zatvaranja",
            "description": "Dopustite kartici da zatvori aktivne događaje kada to politika pozadinskog sustava dopušta."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Zaslon potvrde PIN-a",
        "pinTakeoverTimeout": "Vremensko ograničenje potvrde PIN-a",
        "keypadButtonSize": "Veličina gumba tipkovnice",
        "keypadDensity": "Razmak tipkovnice",
        "advancedKeypad": "Mogućnosti tipkovnice",
        "keypadMode": "Ponašanje tipkovnice",
        "activeSensorLimit": "Prikazani aktivni senzori",
        "recentActivityLimit": "Prikazana nedavna aktivnost"
      },
      "keypad": {
        "size": {
          "auto": "Automatski",
          "small": "Malo",
          "medium": "Srednje",
          "large": "Veliko",
          "xl": "Vrlo veliko",
          "custom": "Prilagođeno"
        },
        "density": {
          "compact": "Kompaktno",
          "balanced": "Uravnoteženo",
          "comfortable": "Udobno"
        }
      },
      "takeover": {
        "title": "Potvrdi naredbu",
        "prompt": "Unesite važeći PIN da biste potvrdili: {{action}}.",
        "cancel": "Odustani",
        "ok": "U redu",
        "timeout": "Odustaje za {{seconds}} s",
        "accepted": "Naredba prihvaćena",
        "cancelled": "Unos PIN-a otkazan",
        "expired": "Unos PIN-a je istekao",
        "invalidPin": "Neispravan PIN",
        "lockedOut": "Zaključano",
        "commandRejected": "Naredba odbijena"
      },
      "layouts": {
        "monitorLabel": "Nadzor senzora",
        "recentCount": "{{count}} nedavnih",
        "recentCount_one": "{{count}} nedavni",
        "recentCount_few": "{{count}} nedavna"
      },
      "pin": {
        "sosControlGeneric": "Radnja dostupna – unesite PIN za upravljanje",
        "sosControlAcknowledge": "SOS aktivan – unesite SOS PIN za upravljanje radi potvrde",
        "sosControlClear": "SOS aktivan – unesite SOS PIN za upravljanje radi zatvaranja",
        "sosControlAcknowledgeThenClear": "SOS aktivan – unesite SOS PIN za upravljanje radi potvrde. Unesite ponovno za zatvaranje."
      },
      "unavailable": {
        "stateUnavailable": "Stanje nedostupno",
        "reconnecting": "Ponovno povezivanje...",
        "lastKnown": "Zadnje poznato",
        "reconnectingLastKnown": "Ponovno povezivanje... prikazano je zadnje poznato stanje.",
        "commandNotSent": "Naredba nije mogla biti poslana. Home Assistant se ponovno povezuje."
      },
      "sos": {
        "title": "SOS događaj aktivan",
        "duressTitle": "Hitni događaj aktivan",
        "active": "Aktivno",
        "acknowledged": "Potvrđeno",
        "activeFor": "aktivno {{time}}",
        "source": "Izvor: {{source}}",
        "acknowledge": "Potvrdi",
        "acknowledgeWithPin": "Potvrdi PIN-om",
        "clear": "Zatvori",
        "clearWithPin": "Zatvori PIN-om",
        "acknowledgeCommand": "Potvrdi SOS događaj",
        "clearCommand": "Zatvori SOS događaj",
        "noActiveIncident": "Nema aktivnog SOS događaja",
        "button": "SOS",
        "buttonAria": "Držite za pokretanje SOS hitnog slučaja",
        "buttonHold": "Držite {{seconds}} s",
        "behaviors": {
          "silent_duress": "Tiha prisila",
          "silent_disarm": "Tiha prisila",
          "loud_panic": "Glasna panika",
          "incident_only": "Samo događaj",
          "trigger_alarm": "Okini alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Još otvoreno",
        "consequenceBypass": "Ako su još otvoreni kada se alarm naoružava, zaobilaze se dok se ne zatvore.",
        "consequenceViolation": "Ako su još otvoreni kada se alarm naoružava, pokrenut će alarm.",
        "armAnyway": "Ipak naoružaj",
        "cancel": "Odustani",
        "cancelled": "Naoružavanje otkazano.",
        "armingWithOpen": "Naoružavanje. Još otvoreno: {{sensors}}",
        "bypassed": "Zaobiđeno do zatvaranja: {{sensors}}",
        "verificationFailed": "Nije moguće provjeriti vrata i prozore.",
        "unavailableSensor": "{{name}} (nedostupno)"
      }
    },
    "alarmCard": {
      "title": "Kartica alarma",
      "description": "Registrirajte resurs RUBISE kartice, kopirajte predloške nadzorne ploče i upravljajte rezervnim zadanim vrijednostima za minimalno podešene kartice.",
      "sections": {
        "appearance": {
          "title": "Rezervni izgled kartice",
          "description": "Odredite kako se RUBISE prilagođena kartica alarma prikazuje na nadzornim pločama."
        },
        "content": {
          "title": "Rezervni sadržaj nadzorne ploče",
          "description": "Odaberite koliko se informacija o senzorima prikazuje na kartici."
        },
        "keypad": {
          "title": "Rezervna tipkovnica i PIN",
          "description": "Podesite kako kartica traži i prikazuje unos PIN-a."
        },
        "setup": {
          "title": "Postavljanje pametne kartice",
          "description": "Registrirajte resurs prilagođene kartice i pregledajte upute za ručno postavljanje."
        },
        "manual": {
          "title": "Ručno postavljanje",
          "description": "Kopirajte URL resursa ili YAML kartice ako karticu radije postavljate sami."
        }
      },
      "setupGuidance": {
        "title": "Upute za postavljanje",
        "description": "Registrirajte resurs, ponovno pokrenite ili ponovno učitajte Home Assistant, zatim dodajte i podesite svaku RUBISE karticu u uređivaču kartica nadzorne ploče.",
        "perCard": "Svaka kartica nadzorne ploče može imati vlastiti raspored, veličinu, temu, ponašanje tipkovnice i prikaz senzora.",
        "globalFallback": "Globalne postavke samo su rezervne zadane vrijednosti. Postavke pojedine kartice imaju prednost."
      },
      "templates": {
        "title": "Predlošci kartica",
        "description": "Kopirajte početnu YAML konfiguraciju za različite vrste nadzornih ploča.",
        "standard": "Standardna kartica nadzorne ploče",
        "mobile": "Mobilna kompaktna kartica",
        "wall": "Kartica za tablet / zidni panel",
        "monitor": "Kartica nadzora senzora",
        "compatibility": "Kartica kompatibilnosti",
        "copy": "Kopiraj YAML",
        "copied": "Kopirano"
      },
      "everyday": {
        "description": "Zadane vrijednosti za svaku RUBISE karticu. Kartica ih može nadjačati u svom uređivaču nadzorne ploče."
      },
      "globalFallback": {
        "title": "Globalne rezervne zadane vrijednosti",
        "description": "Koriste se samo kada pojedina RUBISE kartica nema vlastite postavke. Podesite svaku karticu u uređivaču nadzorne ploče za rasporede po uređaju.",
        "advanced": "Napredne rezervne zadane vrijednosti"
      },
      "smartSetup": {
        "title": "Pametna kartica RUBISE Home Alarm",
        "description": "Registrirajte resurs RUBISE prilagođene kartice, zatim ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja kartice na nadzornu ploču.",
        "resource": {
          "title": "Resurs kartice",
          "register": "Registriraj resurs pametne kartice",
          "check": "Provjeri resurs",
          "installed": "Instalirano",
          "missing": "Nedostaje",
          "reloadRequired": "Registrirano",
          "manualRequired": "Potrebna ručna postavka",
          "unknown": "Nepoznato",
          "registered": "Registrirano",
          "refreshNotice": "Resurs je registriran. Ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja RUBISE kartice u uređivaču nadzorne ploče.",
          "reloadNotice": "Ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja RUBISE kartice u uređivaču nadzorne ploče.",
          "refreshHelp": "Ako se kartica ne pojavi u odabiru kartica, ponovno pokrenite ili ponovno učitajte Home Assistant, a zatim ponovno otvorite uređivač nadzorne ploče.",
          "refreshButton": "Ponovno učitaj Home Assistant",
          "refreshConfirm": "Ponovno učitati Home Assistant sada? Nespremljene izmjene nadzorne ploče mogu se izgubiti."
        },
        "suggestions": {
          "title": "Prijedlozi postavljanja",
          "expert": {
            "title": "Stručno",
            "description": "Registrirajte resurs kartice, zatim ručno dodajte karticu na bilo koju nadzornu ploču."
          },
          "recommended": {
            "title": "Preporučeno",
            "description": "Koristite RUBISE pametnu karticu kao glavnu karticu alarma. Dodajte je ručno na Pregled nakon registracije resursa. Zadanu karticu alarma Home Assistant možete sami ukloniti ili sakriti ako želite samo jednu vidljivu karticu."
          },
          "compatibility": {
            "title": "Kompatibilnost",
            "description": "Koristite obje kartice. Zadržite vidljivom zadanu karticu alarma Home Assistant i dodajte RUBISE pametnu karticu pokraj nje."
          }
        },
        "manual": {
          "title": "Ručno postavljanje kartice",
          "subtitle": "URL resursa i primjer YAML-a za napredno/ručno postavljanje.",
          "resourceUrl": "URL resursa",
          "resourceType": "Vrsta resursa",
          "module": "JavaScript modul",
          "cardYaml": "YAML kartice",
          "copyResource": "Kopiraj URL resursa",
          "copyYaml": "Kopiraj YAML kartice",
          "copied": "Kopirano"
        }
      },
      "header": {
        "title": "Kartica alarma",
        "description": "Registrirajte resurs RUBISE kartice, ponovno pokrenite ili ponovno učitajte Home Assistant, zatim dodajte i podesite svaku RUBISE karticu u uređivaču kartica nadzorne ploče.",
        "guidance": "Svaka kartica nadzorne ploče može imati vlastiti raspored, veličinu, temu, ponašanje tipkovnice i prikaz senzora. Postavke pojedine kartice imaju prednost."
      }
    },
    "severity": {
      "info": "Informacija",
      "warning": "Upozorenje",
      "critical": "Kritično",
      "emergency": "Hitno"
    },
    "sos": {
      "title": "SOS / Prisila",
      "description": "Podesite tihu prisilu, radnje panike, izvore samo za hitne slučajeve, obavijesti o događajima i vanjske SOS automatizacijske događaje.",
      "status": {
        "disabled": "Onemogućeno",
        "ready": "Spremno",
        "active": "Aktivan događaj",
        "acknowledged": "Potvrđeno"
      },
      "profiles": {
        "duress": "Prisila",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Tiha prisila",
        "loudPanic": "Glasna panika",
        "incidentOnly": "Samo događaj",
        "triggerAlarm": "Okini alarm",
        "silentDuressDescription": "Održava uobičajene površine alarma mirnima dok stvara skriveni hitni događaj i tiho obavještava pouzdane ciljeve.",
        "loudPanicDescription": "Stvara vidljiv hitni događaj i šalje hitne obavijesti. Može se upariti sa sirenama ili hitnim radnjama.",
        "incidentOnlyDescription": "Stvara SOS/Prisila događaj i šalje obavijesti o njemu bez promjene stanja alarma.",
        "triggerAlarmDescription": "Stvara SOS/Prisila događaj i okida alarm kroz uobičajeni alarmni cjevovod.",
        "silent_duress": {
          "label": "Tiha prisila",
          "description": "Održava uobičajene površine alarma mirnima dok stvara skriveni hitni događaj i tiho obavještava pouzdane ciljeve."
        },
        "loud_panic": {
          "label": "Glasna panika",
          "description": "Stvara vidljiv hitni događaj i šalje hitne obavijesti. Može se upariti sa sirenama ili hitnim radnjama."
        },
        "incident_only": {
          "label": "Samo događaj",
          "description": "Stvara SOS/Prisila događaj i šalje obavijesti o njemu bez promjene stanja alarma."
        },
        "trigger_alarm": {
          "label": "Okini alarm",
          "description": "Stvara SOS/Prisila događaj i okida alarm kroz uobičajeni alarmni cjevovod."
        }
      },
      "behavior": {
        "title": "Ponašanje",
        "guideTitle": "Vodič ponašanja"
      },
      "fields": {
        "clearAtPanelHelp": "PIN za prisilu ili SOS pokreće događaj, a uobičajeni PIN unesen na fizičkom panelu ga završava, bez obzira na ovu postavku.",
        "enabled": "Omogući SOS / Prisilu",
        "enabledHelp": "Dopušta hitnim PIN-ovima, podešenim izvorima, gestama kartice i hardverskim panelima stvaranje SOS / Prisila događaja.",
        "defaultDuressBehavior": "Zadano ponašanje Prisile",
        "defaultDuressBehaviorHelp": "Tiha prisila održava uobičajene površine alarma mirnima dok obavještava pouzdane ciljeve.",
        "defaultSosBehavior": "Zadano ponašanje SOS-a",
        "defaultSosBehaviorHelp": "Glasna panika služi za izričite hitne signale i može se podesiti da okine alarm.",
        "blockAudibleDuringDuress": "Neka automatizacije šute tijekom prisile",
        "blockAudibleDuringDuressHelp": "Dok je događaj prisile aktivan, automatizacije preskaču korake koji proizvode zvuk, poput sirena, zvučnika i izgovorenih poruka. Svjetla, webhookovi i obavijesti i dalje rade. Ako ovo isključite, automatizacija bi mogla oglasiti sirenu i otkriti da je netko zatražio pomoć.",
        "unknownSoundTitle": "RUBISE ne može znati proizvode li ovi koraci zvuk",
        "unknownSoundBody": "Ovi koraci automatizacije nastavljaju raditi tijekom prisile. Ako neki upravlja sirenom ili zvučnikom, mogao bi otkriti da je netko zatražio pomoć. Provjerite svaki i uklonite svaki korak koji proizvodi zvuk.",
        "unknownSoundMore": "I još {{count}}.",
        "unknownSoundMore_one": "I još {{count}}.",
        "unknownSoundMore_few": "I još {{count}}.",
        "includeDuressDetailsInEvents": "Uključi pojedinosti prisile u događaje",
        "includeDuressDetailsInEventsHelp": "Prema zadanim postavkama isključeno, pa Home Assistant događaji, MQTT i ESPHome čvorovi prikazuju događaj prisile kao običan tihi SOS. Uključite samo za privatni nadzor: sve što je pretplaćeno na Home Assistant događaje ili MQTT moglo bi tada vidjeti da je prisila korištena. Reakcije „SOS zatvoren“ nikad se ne izvršavaju za događaj prisile, čak ni s ovim uključenim."
      },
      "incident": {
        "title": "Stanje trenutnog događaja",
        "none": "Nema aktivnog SOS događaja.",
        "activeTitle": "Hitni događaj aktivan",
        "acknowledgedTitle": "Hitni događaj potvrđen",
        "started": "Počelo {{time}}",
        "source": "Izvor: {{source}}",
        "clearHelp": "Zatvaranje zaustavlja ponovljene obavijesti i bilježi tko je riješio hitni slučaj.",
        "acknowledgedBy": "Potvrdio/la: {{actor}} u {{time}}",
        "acknowledgeHelp": "Potvrda bilježi da je administrator vidio događaj. Događaj ostaje aktivan dok se ne zatvori.",
        "acknowledgeDialogHelp": "Unesite PIN administratora ili omogućeni PIN za upravljanje SOS događajem kako biste potvrdili ovaj događaj.",
        "acknowledgeAdminPinHelp": "Unesite PIN administratora ili valjani PIN za upravljanje SOS događajem kojem je dopušteno potvrđivati događaje.",
        "clearAdminPinHelp": "Unesite PIN administratora ili valjani PIN za upravljanje SOS događajem kojem je dopušteno zatvarati događaje."
      },
      "pins": {
        "title": "Postavke PIN-a",
        "duressTitle": "PIN za prisilu",
        "duressDescription": "Koristite ovo kada je netko prisiljen razoružati alarm. Sustav može izgledati kao da se uobičajeno razoružava, dok se pouzdani kontakti tiho obavještavaju, a događaj Prisile se bilježi.",
        "sosTitle": "SOS PIN",
        "sosDescription": "Koristite ovo za izričitu paniku ili hitnu aktivaciju. Ovisno o odabranom ponašanju, može stvoriti glasnu paniku, okinuti alarm ili stvoriti hitni slučaj samo kao događaj.",
        "defaultWarning": "Zadani hitni PIN-ovi lako se pogađaju. Promijenite PIN za prisilu, SOS PIN i PIN za upravljanje SOS događajem prije nego se oslonite na način SOS / Prisila ili označite „Razumijem“ kako biste dopustili zadane PIN-ove za testiranje.",
        "newDuressPin": "Novi PIN za prisilu",
        "newSosPin": "Novi SOS PIN",
        "duressDefaultPin": "Zadani PIN za prisilu: {{pin}}",
        "sosDefaultPin": "Zadani SOS PIN: {{pin}}",
        "defaultPinHelp": "Promijenite ovaj PIN prije nego se oslonite na hitni način. Zadani hitni PIN-ovi moraju se promijeniti ili izričito potvrditi prije omogućavanja.",
        "confirmDefaultPin": "Razumijem i dopuštam zadane hitne PIN-ove",
        "incidentControlSection": "Upravljanje događajem",
        "incidentControlTitle": "PIN za upravljanje SOS događajem",
        "incidentControlDescription": "Neobavezni PIN koji se koristi za potvrdu ili zatvaranje aktivnog SOS/Prisila događaja s uobičajene alarmne tipkovnice. Ovaj PIN ne okida SOS. Radi samo dok je SOS/Prisila događaj aktivan.",
        "incidentControlDefaultPin": "Zadani PIN za upravljanje SOS događajem: {{pin}}",
        "incidentControlMode": "Kada se ovaj PIN unese",
        "incidentControlModeHelp": "Odaberite što ovaj PIN radi dok je SOS/Prisila događaj aktivan.",
        "incidentControlModeHelpAcknowledgeThenClear": "Prvi valjani unos potvrđuje aktivni događaj i zaustavlja podsjetnike. Drugi valjani unos zatvara ga.",
        "incidentControlModes": {
          "disabled": "Ne radi ništa / Onemogućeno",
          "acknowledge": "Potvrdi događaj",
          "clear": "Zatvori događaj",
          "acknowledgeThenClear": "Prvo potvrdi, zatvori pri drugom unosu"
        },
        "newIncidentControlPin": "Novi PIN za upravljanje SOS događajem",
        "adminPinDialogHelp": "Unesite postojeći PIN administratora za odobrenje ove promjene hitnog PIN-a.",
        "defaultPinChanged": "Zadani PIN je promijenjen.",
        "offWarning": "SOS / Prisila je isključena pa ovi PIN-ovi još ništa ne rade."
      },
      "notifications": {
        "title": "Obavijesti i eskalacija",
        "severity": "Ozbiljnost",
        "severityHelp": "Određuje kako postojeći mehanizam obavijesti isporučuje SOS/Prisila obavijesti, uključujući pravila zvuka, vibracije i nadjačavanja glasnoće po uređaju.",
        "repeatUntil": "Ponavljaj obavijesti",
        "repeatUntilHelp": "Određuje kada hitni podsjetnici prestaju.",
        "repeatInterval": "Interval ponavljanja (sekunde)",
        "repeatIntervalHelp": "Najmanje 30 sekundi. Zadano je 300 sekundi.",
        "groupsHelp": "Skupine obavijesti koje primaju SOS / Prisila događaje.",
        "devicesHelp": "Izravni uređaji za obavijesti koji primaju SOS / Prisila događaje.",
        "volumeOverrideTitle": "Nadjačavanje glasnoće",
        "volumeOverrideHint": "Nadjačavanje glasnoće kontrolira se po uređaju u Obavijesti > Uređaji.",
        "openDevices": "Otvori uređaje za obavijesti",
        "peopleLabel": "Osobe za obavijest",
        "peopleHelp": "Svaka osoba dobiva obavijest na svim telefonima koji su joj dodijeljeni. Telefon s obje aplikacije dobiva obavijest samo jednom, putem aplikacije RUBISE.",
        "personNoPhone": "Nije dodijeljen nijedan telefon. Dodijelite ga u odjeljku Korisnici.",
        "noPeople": "Još nema omogućenih korisnika. Dodajte osobe u odjeljku Korisnici.",
        "moreTargets": "Dodatni ciljevi",
        "moreTargetsCount": "Dodatni ciljevi (odabrano: {{count}})",
        "moreTargetsCount_one": "Dodatni ciljevi (odabrano: {{count}})",
        "moreTargetsCount_few": "Dodatni ciljevi (odabrano: {{count}})",
        "moreTargetsHelp": "Grupe obavijesti i pojedinačni telefoni za instalacije koje se ne temelje na osobama.",
        "volumeOverrideCompanionHint": "Vrijedi samo za telefone s aplikacijom Companion i postavlja se za svaki uređaj u Obavijesti > Uređaji. Telefoni s aplikacijom RUBISE koriste zvuk alarma postavljen u aplikaciji."
      },
      "repeat": {
        "never": "Ne ponavljaj",
        "acknowledged": "Dok se ne potvrdi",
        "cleared": "Dok se ne zatvori"
      },
      "sources": {
        "title": "Hitni izvori",
        "description": "Namjenski senzori i hardverski ulazi mogu stvarati SOS / Prisila događaje bez postajanja uobičajenim kontrolama alarma.",
        "addTitle": "Dodaj hitni izvor",
        "editTitle": "Uredi hitni izvor",
        "profile": "Profil",
        "behavior": "Ponašanje",
        "participation": "Sudjelovanje u alarmu",
        "emergencyOnly": "Izvor samo za hitne slučajeve",
        "alsoAlarmSensor": "Također alarmni senzor",
        "emergencyOnlyHelp": "Izvori samo za hitne slučajeve premještaju se u skrivenu SOS zonu koja ne okida. Koristite „također alarmni senzor“ samo ako isti ulaz treba sudjelovati u uobičajenim načinima alarma."
      },
      "actions": {
        "acknowledge": "Potvrdi",
        "clearIncident": "Zatvori događaj",
        "setDuressPin": "Postavi PIN za prisilu",
        "setSosPin": "Postavi SOS PIN",
        "addSource": "Dodaj izvor",
        "testDuress": "Testiraj događaj Prisile",
        "testSos": "Testiraj SOS događaj",
        "setIncidentControlPin": "Postavi PIN za upravljanje SOS-om"
      },
      "recent": {
        "title": "Nedavni događaji",
        "empty": "Nema nedavnih događaja za prikaz.",
        "description": "Nedavna SOS/Prisila aktivnost prikazana za brzi pregled. Revizijski zapisi se čuvaju čak i kada se ovaj popis očisti.",
        "displayWindow": "Prozor prikaza nedavnih događaja",
        "displayWindowHelp": "Određuje koliko dugo zatvoreni događaji ostaju vidljivi na ovom popisu. Ne briše revizijske zapise.",
        "displayWindow7": "7 dana",
        "displayWindow14": "14 dana",
        "displayWindow30": "30 dana",
        "displayWindowAll": "Sve",
        "clear": "Očisti nedavne događaje",
        "clearConfirmTitle": "Očistiti nedavne događaje?",
        "clearConfirmBody": "Ovo samo skriva zatvorene događaje s popisa nedavnih SOS / Prisila događaja. Revizijski zapisi i povijest alarma se čuvaju.",
        "emptyAfterClear": "Zatvoreni događaji i dalje se čuvaju u revizijskoj povijesti."
      },
      "audit": {
        "sos_triggered": "Događaj stvoren",
        "sos_cleared": "Događaj zatvoren",
        "sos_acknowledged": "Događaj potvrđen",
        "sos_pin_changed": "SOS PIN promijenjen",
        "duress_pin_changed": "PIN za prisilu promijenjen",
        "sos_clear_policy_changed": "Pravilo zatvaranja promijenjeno",
        "ack_clear_pin_changed": "PIN za upravljanje SOS događajem promijenjen",
        "sos_acknowledged_by_incident_control_pin": "Događaj potvrđen PIN-om za upravljanje SOS događajem",
        "sos_cleared_by_incident_control_pin": "Događaj zatvoren PIN-om za upravljanje SOS događajem",
        "sos_incident_control_pin_rejected": "PIN za upravljanje SOS događajem odbijen",
        "sos_notification_action_rejected": "Radnja SOS obavijesti odbijena",
        "sos_audible_action_blocked": "Korak automatizacije držan tiho tijekom prisile"
      },
      "errors": {
        "pinMin6": "Hitni PIN mora imati najmanje 6 znamenki",
        "pickSource": "Prvo odaberite upravljani hitni izvor",
        "confirmDefaultDuressPin": "Promijenite PIN za prisilu ili označite „Razumijem“ prije omogućavanja PIN-a za prisilu.",
        "confirmDefaultSosPin": "Promijenite SOS PIN ili označite „Razumijem“ prije omogućavanja SOS PIN-a.",
        "confirmDefaultIncidentControlPin": "Promijenite PIN za upravljanje SOS događajem ili označite „Razumijem“ prije njegova omogućavanja."
      },
      "haEvents": {
        "title": "Događaji Home Assistanta",
        "description": "SOS/Prisila događaji također šalju događaje Home Assistanta kako bi napredni korisnici mogli graditi automatizacije izvan RUBISE Home Alarma.",
        "expand": "Prikaži nazive događaja"
      },
      "incidents": {
        "duressCreated": "Događaj prisile stvoren",
        "sosCreated": "SOS događaj stvoren",
        "cleared": "SOS događaj zatvoren",
        "acknowledged": "SOS događaj potvrđen",
        "event": "SOS / Prisila događaj",
        "testIncident": "Probni događaj",
        "sourceLine": "Izvor: {{source}}",
        "actorLine": "Izvor: {{source}} · Od: {{actor}}",
        "statusCreated": "Aktivno",
        "statusAcknowledged": "Potvrđeno",
        "statusCleared": "Zatvoreno",
        "acknowledgeAdminPinHelp": "Unesite PIN administratora ili valjani PIN za upravljanje SOS događajem kojem je dopušteno potvrđivati događaje.",
        "clearAdminPinHelp": "Unesite PIN administratora ili valjani PIN za upravljanje SOS događajem kojem je dopušteno zatvarati događaje.",
        "statusHeldBack": "Držano tiho"
      },
      "readiness": {
        "title": "Hitna spremnost",
        "description": "Koristite ovaj kontrolni popis prije nego se oslonite na SOS / Prisilu u stvarnom hitnom slučaju. To je samo vodič; pozadinski sustav i dalje provodi sva sigurnosna pravila.",
        "readyBadge": "Spremno",
        "summaryReady": "Osnovne postavke SOS / Prisile izgledaju spremno.",
        "summaryWarnings": "Stavke koje možda treba pregledati prije nego se na ovo osloni: {{count}}.",
        "summaryWarnings_one": "Stavka koju možda treba pregledati prije nego se na ovo osloni: {{count}}.",
        "summaryWarnings_few": "Stavke koje možda treba pregledati prije nego se na ovo osloni: {{count}}.",
        "privacyTitle": "Privatnost tihe prisile",
        "privacyDesc": "Tiha prisila održava uobičajene površine alarma mirnima. Administratorsko/konfiguracijsko sučelje i dalje može prikazivati događaje radi sigurnosti i revizije.",
        "systemEnabledTitle": "SOS / Prisila omogućena",
        "systemEnabledDesc": "Hitni PIN-ovi, izvori, geste i namjere panela mogu stvarati događaje.",
        "systemDisabledTitle": "SOS / Prisila onemogućena",
        "systemDisabledDesc": "Hitni signali neće stvarati SOS / Prisila događaje dok se značajka ne omogući.",
        "duressReadyTitle": "PIN za prisilu spreman",
        "duressReadyDesc": "PIN za prisilu je omogućen i ne koristi zadani hitni PIN.",
        "duressDefaultTitle": "PIN za prisilu je još zadani",
        "duressDefaultDesc": "Promijenite PIN za prisilu ili izričito potvrdite zadani prije omogućavanja za stvarnu upotrebu.",
        "duressDisabledTitle": "PIN za prisilu onemogućen",
        "duressDisabledDesc": "Prisilno razoružavanje PIN-om je isključena. Drugi hitni izvori i dalje se mogu koristiti ako su omogućeni.",
        "sosReadyTitle": "SOS PIN spreman",
        "sosReadyDesc": "SOS PIN je omogućen i ne koristi zadani hitni PIN.",
        "sosDefaultTitle": "SOS PIN je još zadani",
        "sosDefaultDesc": "Promijenite SOS PIN ili izričito potvrdite zadani prije omogućavanja za stvarnu upotrebu.",
        "sosDisabledTitle": "SOS PIN onemogućen",
        "sosDisabledDesc": "Izričita hitna aktivacija SOS PIN-om je isključena. Drugi hitni izvori i dalje se mogu koristiti ako su omogućeni.",
        "notificationsReadyTitle": "Obavijesti dostupne",
        "notificationsReadyDesc": "SOS / Prisila može koristiti postojeći mehanizam obavijesti i pravila isporuke po uređaju.",
        "notificationsDisabledTitle": "Obavijesti onemogućene",
        "notificationsDisabledDesc": "Hitni događaji i dalje se mogu bilježiti, ali obavijesti možda neće nikoga doseći.",
        "targetsReadyTitle": "Ciljevi obavijesti odabrani",
        "targetsReadyDesc": "Podešene skupine ili uređaji primat će SOS / Prisila obavijesti.",
        "targetsMissingTitle": "Nisu odabrani SOS / Prisila ciljevi",
        "targetsMissingDesc": "Odaberite barem jednu skupinu ili uređaj za obavijesti kako bi pouzdani kontakti bili upozoreni.",
        "testReadyTitle": "Nedavno poslan test",
        "testReadyDesc": "U revizijskom dnevniku postoji SOS / Prisila test iz konfiguracijskog panela.",
        "testMissingTitle": "Nije pronađen nedavni test",
        "testMissingDesc": "Pošaljite probni događaj nakon podešavanja ciljeva i ponašanja isporuke na uređajima.",
        "repeatReadyTitle": "Ponavljani podsjetnici omogućeni",
        "repeatReadyDesc": "Aktivni događaji ponavljat će se do podešenog uvjeta zaustavljanja.",
        "repeatOffTitle": "Ponavljani podsjetnici isključeni",
        "repeatOffDesc": "Hitne obavijesti šalju se jednom osim ako se ne dogodi druga radnja događaja.",
        "clearProtectedTitle": "Zatvaranje zahtijeva PIN administratora",
        "clearProtectedDesc": "Zatvaranje aktivnog događaja zahtijeva potvrdu administratora.",
        "clearUnprotectedTitle": "Zatvaranje ne zahtijeva PIN administratora",
        "clearUnprotectedDesc": "Događaji se mogu zatvoriti s ovog panela bez unosa PIN-a administratora.",
        "sourcesReadyTitle": "Hitni izvori podešeni",
        "sourcesReadyDesc": "Barem jedan namjenski senzor ili hardverski izvor može stvarati događaje.",
        "sourcesMissingTitle": "Nisu podešeni hitni izvori",
        "sourcesMissingDesc": "To je u redu ako koristite samo hitne PIN-ove ili geste kartice.",
        "warningBadgeOne": "1 stavka",
        "warningBadgeMany": "Stavki: {{count}}",
        "warningBadgeMany_one": "{{count}} stavka",
        "warningBadgeMany_few": "{{count}} stavke",
        "summaryWarningOne": "1 stavku možda treba pregledati prije nego se na ovo osloni."
      },
      "testing": {
        "title": "Testiranje i pretpregled isporuke",
        "summary": "Pregledajte tko će biti obaviješten i pošaljite namjerne probne događaje.",
        "description": "Koristite ovo prije nego se oslonite na SOS / Prisilu. Testovi stvaraju revizijske unose, ali su označeni kao testovi iz konfiguracijskog panela.",
        "severity": "Ozbiljnost",
        "targets": "Obavijestit će",
        "repeat": "Pravilo ponavljanja",
        "lastTest": "Zadnji test",
        "noLastTest": "Još nije poslan probni događaj",
        "lastTestBadge": "Testirano",
        "noTestBadge": "Nije testirano",
        "noTargets": "Nisu odabrani ciljevi",
        "moreTargets": "+ još {{count}}",
        "moreTargets_one": "+ još {{count}}",
        "moreTargets_few": "+ još {{count}}",
        "deliveryTitle": "Ponašanje isporuke na uređajima",
        "deliveryDesc": "SOS / Prisila koristi postojeći mehanizam obavijesti, uključujući postavke zvuka, vibracije, jezika i nadjačavanja glasnoće po uređaju.",
        "confirm": "Ovo šalje prave obavijesti svima koji primaju SOS / Prisila događaje i stvara probni događaj. Zatvorite ga kada završite.",
        "send": "Pošalji test"
      },
      "escalation": {
        "summary": "Eskalacija SOS / Prisile podešava se u Obavijestima. Izvodi se samo ako događaj ostane aktivan nakon odgode eskalacije.",
        "openSettings": "Otvori postavke eskalacije"
      },
      "acknowledgement": {
        "title": "Ponašanje potvrde",
        "description": "Potvrda znači da je događaj viđen. Sama po sebi ne zatvara hitni slučaj.",
        "stopReminders": "Potvrda zaustavlja ponovljene podsjetnike",
        "stopRemindersHelp": "Zadano uključeno. Događaj ostaje aktivan, ali podsjetnici prestaju nakon potvrde.",
        "stopEscalation": "Potvrda zaustavlja eskalaciju",
        "stopEscalationHelp": "Zadano isključeno. Ostavite eskalaciju aktivnom osim ako vaš tijek rada ne smatra potvrdu dovoljnom za zaustavljanje eskalacije.",
        "sendConfirmation": "Pošalji potvrdu o potvrđivanju",
        "sendConfirmationHelp": "Pošalji potvrdu rezultata uređaju koji je potvrdio događaj kada su omogućene potvrde s radnjama.",
        "requirePin": "Zahtijevaj PIN za potvrdu",
        "requirePinHelp": "Kada je omogućeno, potvrda s ovog panela zahtijeva PIN administratora ili omogućeni PIN za upravljanje SOS događajem."
      },
      "recipients": {
        "title": "Tko će biti obaviješten",
        "noOneElse": "Nitko drugi ne bi bio obaviješten. Dodajte još jedan telefon ili osobu.",
        "noOneElseHelp": "I dalje možete spremiti. Kućanstvo s jednom osobom može se osloniti na sirene ili automatizacije.",
        "affected": "Utječe na: {{ways}}",
        "checking": "Provjera tko bi bio obaviješten...",
        "unavailable": "Nije bilo moguće provjeriti tko bi bio obaviješten.",
        "unavailableHelp": "Ovo ne potvrđuje da će itko biti obaviješten.",
        "nobodyElse": "Nitko drugi",
        "viaEscalation": "{{name}} (kasnije, ako se ne zatvori)",
        "noWays": "Još nije uključen nijedan način pokretanja SOS-a.",
        "phoneWay": "SOS gumb na uređaju {{name}}",
        "pill": "Provjeri tko je obaviješten",
        "personNoPhone": "Korisnik {{name}} nema telefon koji može primati alarmne obavijesti.",
        "personDisabled": "Korisnik {{name}} je onemogućen ili više ne postoji."
      },
      "guide": {
        "howItEnds": "Za završetak događaja unesite uobičajeni PIN na zidnom panelu ili tipkovnici, čak i ako alarm već prikazuje Razoružano.",
        "open": "Vođeno postavljanje",
        "stepOf": "Korak {{step}} od {{total}}: {{title}}",
        "stepStart": "Kako počinje",
        "stepAction": "Što radi",
        "stepWho": "Tko je obaviješten",
        "stepTest": "Siguran test",
        "testHelp": "Ovo šalje probnu obavijest na ove telefone. Bez sirene, bez alarma i bez događaja.",
        "testSend": "Pošalji test",
        "checkReceipts": "Provjeri potvrde primitka",
        "sent": "Poslano",
        "received": "Primljeno",
        "unknown": "Nije potvrđeno",
        "failed": "Nije primljeno",
        "cooldown": "Pričekajte nekoliko sekundi, zatim pokušajte ponovno.",
        "testFailed": "Test nije mogao biti poslan."
      }
    },
    "setupWizard": {
      "title": "Vođeno postavljanje alarma",
      "description": "Podesite korisnike, zone, načine, ciljeve obavijesti, telefone s RUBISE aplikacijom, SOS, Uređaje/kamere i kartu senzora – s punim karticama udaljenima jedan klik.",
      "loading": "Učitavanje stanja postavljanja...",
      "exit": "Zatvori",
      "back": "Natrag",
      "next": "Dalje",
      "skip": "Preskoči za sada",
      "finish": "Završi pregled postavljanja",
      "notCompleted": "Čarobnjak za postavljanje još nije dovršen.",
      "lastCompleted": "Zadnje dovršeno: {{time}}",
      "stepProgress": "Korak {{current}} od {{total}}",
      "testResult": "{{status}} u {{time}}",
      "overviewPrompt": {
        "title": "Dovršite vođeno postavljanje alarma",
        "description": "Kratki čarobnjak provjerava korisnike, zone, načine naoružavanja, obavijesti, telefone s RUBISE aplikacijom, SOS / Prisilu, povijest, Uređaje/kamere i način dodavanja senzora.",
        "start": "Pokreni vođeno postavljanje",
        "dismiss": "Odbaci"
      },
      "status": {
        "ready": "Spremno",
        "warning": "Treba pregled",
        "missing": "Nedostaje",
        "optional": "Neobavezno",
        "skipped": "Preskočeno"
      },
      "overall": {
        "ready": {
          "title": "Postavljanje izgleda spremno",
          "description": "Obavezne provjere postavljanja alarma su prošle. Neobavezne stavke mogu se doraditi kasnije."
        },
        "warning": {
          "title": "Postavljanje je upotrebljivo uz stavke za pregled",
          "description": "Nijedna obavezna stavka ne nedostaje, ali jedno ili više područja treba testirati ili pregledati prije oslanjanja na sustav."
        },
        "missing": {
          "title": "Postavljanju još nedostaju obavezne stavke",
          "description": "Dovršite stavke koje nedostaju prije nego se za zaštitu oslonite na RUBISE Home Alarm."
        }
      },
      "steps": {
        "users": {
          "short": "Korisnici",
          "title": "Korisnici i PIN-ovi",
          "description": "Pobrinite se da barem jedan omogućeni administrator može upravljati alarmom i oporaviti ga.",
          "helper": "Stvorite administratora s PIN-om ili podržanom vjerodajnicom. Vrijednosti PIN-a zapisuju se kroz ista sigurna korisnička API-ja kao i kartica Korisnici."
        },
        "zones": {
          "short": "Zone",
          "title": "Alarmne zone",
          "description": "Stvorite uobičajena alarmna područja kojima senzori pripadaju.",
          "helper": "Koristite zone za stvarnu pokrivenost alarmom. Područja samo za upozorenja i samo za SOS ostaju odvojena od uobičajenog okidanja alarma."
        },
        "sensors": {
          "short": "Senzori",
          "title": "Senzori",
          "description": "Pregledajte upravljane senzore i dodijelite omogućene senzore uobičajenim alarmnim zonama.",
          "helper": "Senzori se podešavaju na punoj kartici Senzori kako bi uparivanje, povezivanja i redovi pregleda ostali vidljivi."
        },
        "modes": {
          "short": "Načini",
          "title": "Načini naoružavanja",
          "description": "Potvrdite da Naoružaj – kod kuće ili Naoružaj – odsutan štiti barem jednu uobičajenu zonu.",
          "helper": "Pregledajte koje zone sudjeluju u kojem načinu naoružavanja. Čarobnjak samo provjerava spremnost; ne naoružava alarm."
        },
        "notifications": {
          "short": "Ciljevi",
          "title": "Ciljevi obavijesti",
          "description": "Podesite barem jedan omogućeni uređaj ili skupinu za obavijesti (usluge obavijesti Home Assistanta, HTML5 ili drugi ciljevi).",
          "helper": "Koristite ovaj korak za generičke usluge obavijesti i skupine. Telefoni s RUBISE aplikacijom postavljaju se u sljedećem koraku pod Uređajima."
        },
        "notification_test": {
          "short": "Test obavijesti",
          "title": "Test isporuke obavijesti",
          "description": "Pošaljite sigurnu probnu obavijest postavljanja kako biste potvrdili da isporuka radi.",
          "helper": "Ovo šalje samo probnu poruku. Ne okida alarm, SOS / Prisilu, Upozorenja senzora niti recepte."
        },
        "history_card": {
          "short": "Povijest/kartica",
          "title": "Povijest i Pametna kartica alarma",
          "description": "Potvrdite da imate jasnu svakodnevnu upravljačku površinu i način pregleda povijesti.",
          "helper": "Pregled je nadzorna ploča stanja. Pametna kartica alarma je upravljačka površina, a Povijest je detaljan dnevnik događaja."
        },
        "review": {
          "short": "Pregled",
          "title": "Pregled spremnosti",
          "description": "Pregledajte sažetak postavljanja i završite čarobnjak.",
          "helper": "Dovršetak čarobnjaka sprema snimku spremnosti za sučelje. Ne mijenja stanje niti ponašanje alarma."
        },
        "welcome": {
          "short": "Dobrodošli",
          "title": "Dobrodošli",
          "description": "Počnite s osnovama, a napredna konfiguracija neka ostane na jedan klik.",
          "helper": "Koristite ovaj čarobnjak za postavljanje pri prvom pokretanju. Otvorite pune kartice kad god trebate detaljno podešavanje."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Prisila",
          "description": "Pregledajte hitne PIN-ove, tihu prisilu, ponašanje panike i ciljeve obavijesti.",
          "helper": "SOS / Prisila je neobavezna, ali hitno ponašanje treba biti promišljeno prije nego se itko osloni na njega."
        },
        "mobile": {
          "short": "Telefoni",
          "title": "RUBISE aplikacija / mobilni telefoni",
          "description": "Registrirajte Companion telefone kako bi postali ciljevi obavijesti i kasnije mogli otključavati sigurne radnje telefona.",
          "helper": "Telefoni se upisuju pod Uređaji → Uređaji za obavijesti. Ovaj korak ne podešava App Check u oblaku."
        },
        "devices": {
          "short": "Uređaji",
          "title": "Uređaji i kamere",
          "description": "Koristite središte Uređaji za telefone, kamere, radnje alarma, izvore događaja i alate životnog ciklusa.",
          "helper": "Ovdje upisane kamere stvaraju upravljane senzore kamera koje kasnije dodjeljujete u Senzorima ili Zonama."
        },
        "sensors_guide": {
          "short": "Karta senzora",
          "title": "Kako senzori ulaze u RUBISE",
          "description": "Senzori žive na kartici Senzori. RF Bridge, MQTT upravitelj, ESPHome upravitelj i Kamere svaki na svoj način pune taj registar.",
          "helper": "Ovaj korak objašnjava kartu. Ne uparuje hardver niti uređuje zapise senzora."
        }
      },
      "actions": {
        "openUsers": "Otvori Korisnike",
        "openZones": "Otvori Zone",
        "openSensors": "Otvori Senzore",
        "openRfBridge": "Otvori RF Bridge",
        "openModes": "Otvori Načine",
        "openNotifications": "Otvori Obavijesti",
        "sendTestNotification": "Pošalji probnu obavijest",
        "openRecipes": "Otvori Recepte",
        "openAlarmCard": "Otvori Karticu alarma",
        "openHistory": "Otvori Povijest",
        "openOverview": "Otvori Pregled",
        "openDevices": "Otvori Uređaje",
        "saveUser": "Spremi korisnika",
        "updateUser": "Ažuriraj korisnika",
        "saveZone": "Spremi zonu",
        "saveMode": "Spremi način",
        "saveNotifyTarget": "Spremi cilj",
        "saveNotificationGroup": "Spremi skupinu",
        "saveHistoryCard": "Spremi postavke povijesti i kartice",
        "openSos": "Otvori SOS / Prisilu",
        "saveSos": "Spremi osnove SOS / Prisile",
        "openTab": "Otvori karticu",
        "markReviewed": "Označi kao pregledano",
        "openMqttManager": "Otvori MQTT upravitelj",
        "openEsphomeManager": "Otvori ESPHome upravitelj",
        "openMobileDevices": "Otvori Uređaje (telefoni)",
        "openCameras": "Otvori Kamere",
        "openAlarmActions": "Otvori Radnje alarma"
      },
      "fields": {
        "testTarget": "Testiraj cilj",
        "severity": "Testiraj ozbiljnost",
        "userToEdit": "Korisnik za uređivanje",
        "createNewUser": "Stvori novog korisnika",
        "userName": "Ime korisnika",
        "role": "Uloga",
        "userEnabled": "Korisnik omogućen",
        "pin": "PIN",
        "confirmPin": "Potvrdi PIN",
        "adminPin": "PIN administratora",
        "zoneToEdit": "Zona za uređivanje",
        "createNewZone": "Stvori novu zonu",
        "zoneName": "Naziv zone",
        "zoneSensors": "Senzori u ovoj zoni",
        "sensorToEdit": "Senzor za uređivanje",
        "createNewSensor": "Stvori novi senzor",
        "sensorSource": "Izvor senzora",
        "sensorId": "ID senzora",
        "sensorIdHelper": "Koristite stabilan ID malim slovima, na primjer entry_door.",
        "sensorName": "Naziv senzora",
        "sensorType": "Vrsta senzora",
        "zone": "Zona",
        "noZone": "Još nema zone",
        "recommendedHaSensor": "Preporučeni senzor Home Assistanta",
        "chooseHaSensor": "Odaberite senzor Home Assistanta",
        "entityId": "ID entiteta",
        "mqttTopic": "MQTT tema",
        "mqttTopicHelper": "Koristite temu po senzoru koja objavljuje stanje ovog senzora.",
        "sensorEnabled": "Senzor omogućen",
        "armMode": "Način naoružavanja",
        "modeLabel": "Oznaka načina",
        "triggerType": "Vrsta okidača",
        "exitDelay": "Odgoda izlaza",
        "entryDelay": "Odgoda ulaza",
        "modeEnabled": "Način omogućen",
        "activeZones": "Aktivne zone",
        "notificationsEnabled": "Obavijesti omogućene",
        "notifyService": "Usluga obavijesti",
        "notifyServiceHelper": "Primjer: notify.mobile_app_pixel_9",
        "notifyName": "Naziv cilja",
        "notificationLanguage": "Jezik obavijesti",
        "targetEnabled": "Cilj omogućen",
        "groupName": "Naziv skupine",
        "actionType": "Vrsta radnje",
        "actionName": "Naziv cilja radnje",
        "actionEntityId": "ID entiteta radnje",
        "eventType": "Vrsta događaja",
        "eventDataJson": "JSON podaci događaja",
        "actionTarget": "Cilj radnje",
        "testAction": "Testiraj radnju",
        "historyPanel": "Omogući ploču Povijest",
        "cardResourceUrl": "URL resursa Pametne kartice alarma",
        "sosEnabled": "Omogući SOS / Prisilu",
        "defaultDuressBehavior": "Zadano ponašanje Prisile",
        "defaultSosBehavior": "Zadano ponašanje SOS-a"
      },
      "empty": {
        "noNotificationTargets": "Nema omogućenih ciljeva obavijesti",
        "noneYet": "Još ništa",
        "noSensors": "Još nema upravljanih senzora",
        "noZones": "Još nema uobičajenih zona",
        "noActionTargets": "Još nema ciljeva radnji"
      },
      "errors": {
        "loadFailed": "Učitavanje stanja vođenog postavljanja nije uspjelo.",
        "saveFailed": "Spremanje napretka vođenog postavljanja nije uspjelo.",
        "testFailed": "Slanje probne poruke postavljanja nije uspjelo.",
        "nameRequired": "Naziv je obavezan.",
        "pinRequired": "PIN je obavezan.",
        "pinMismatch": "Vrijednosti PIN-a se ne podudaraju.",
        "adminPinRequired": "PIN administratora je obavezan.",
        "userRequired": "Prvo odaberite korisnika.",
        "zoneNameRequired": "Naziv zone je obavezan.",
        "sensorIdRequired": "ID senzora je obavezan.",
        "sensorIdFormat": "ID senzora može sadržavati slova, brojeve, podcrte i crtice.",
        "sensorNameRequired": "Naziv senzora je obavezan.",
        "entityRequired": "ID entiteta je obavezan.",
        "topicRequired": "MQTT tema je obavezna.",
        "notifyServiceRequired": "Usluga obavijesti je obavezna.",
        "groupNameRequired": "Naziv skupine je obavezan.",
        "eventTypeRequired": "Vrsta događaja je obavezna.",
        "jsonRequired": "Podaci događaja moraju biti valjani JSON. Upotrijebite {} ako podaci nisu potrebni.",
        "actionTargetRequired": "Prvo odaberite cilj radnje."
      },
      "metrics": {
        "users": "Korisnici",
        "admins": "Administratori",
        "admin_credentials": "Vjerodajnice administratora",
        "normal_zones": "Uobičajene zone",
        "managed": "Upravljano",
        "enabled": "Omogućeno",
        "assigned_enabled": "Dodijeljeni omogućeni",
        "unassigned_enabled": "Nedodijeljeni omogućeni",
        "rf_bridge_paired": "RF upareno",
        "armed_home_sensors": "Senzori za Naoružaj – kod kuće",
        "armed_away_sensors": "Senzori za Naoružaj – odsutan",
        "notifications_enabled": "Obavijesti omogućene",
        "enabled_devices": "Omogućeni uređaji",
        "groups": "Skupine",
        "unavailable": "Nedostupno",
        "ok": "Rezultat",
        "target_type": "Vrsta cilja",
        "target_id": "Cilj",
        "sent_devices": "Poslano uređajima",
        "tested_at": "Testirano u",
        "alarm_reactions": "Reakcije alarma",
        "action_targets": "Ciljevi radnji",
        "last_test": "Zadnji test",
        "history_enabled": "Povijest omogućena",
        "smart_card_ready": "Pametna kartica spremna",
        "skipped": "Preskočeno",
        "execution": "Izvršenje",
        "message": "Poruka",
        "enabled_modes": "Omogućeni načini",
        "armed_home_zones": "Zone za Naoružaj – kod kuće",
        "armed_away_zones": "Zone za Naoružaj – odsutan",
        "sos_enabled": "SOS omogućen",
        "duress_pin_enabled": "PIN za prisilu",
        "sos_pin_enabled": "SOS PIN",
        "companion_devices": "Companion telefoni",
        "pending_registrations": "Registracije na čekanju",
        "active_registrations": "Aktivne registracije",
        "managed_cameras": "Upravljane kamere",
        "cameras": "Kamere",
        "devices_reviewed": "Pregledani uređaji",
        "enabled_managed": "Omogućeni senzori"
      },
      "readiness": {
        "ready": "Trenutna konfiguracija prolazi ovu provjeru.",
        "warning": "Ovo područje je upotrebljivo, ali ga treba pregledati ili testirati.",
        "missing": "Ovo obavezno područje još treba postaviti prije nego se oslonite na alarm.",
        "optional": "Ovaj korak je neobavezan za postavke samo s obavijestima ili ručne postavke.",
        "skipped": "Odlučili ste preskočiti ovaj korak za sada."
      },
      "saved": "Spremljeno. Vođeno postavljanje osvježilo je provjere spremnosti.",
      "welcome": {
        "title": "Postavite RUBISE Home Alarm bez napuštanja čarobnjaka",
        "description": "Ovaj pomoćnik stvara osnovne korisnike, zone, načine, ciljeve obavijesti, put telefona s RUBISE aplikacijom, pregled SOS / Prisile, postavke povijesti, smjernice za Uređaje/kamere i orijentaciju o senzorima koju koristi ostatak panela.",
        "principle": "Čarobnjak piše u istu konfiguraciju kao i uobičajene kartice. Zasebno sprema samo napredak postavljanja."
      },
      "lists": {
        "users": "Korisnici",
        "zones": "Zone",
        "sensors": "Senzori",
        "notificationTargets": "Ciljevi obavijesti",
        "actionTargets": "Ciljevi radnji",
        "credentials": "Metapodaci ponovnog povezivanja vjerodajnica",
        "companionTargets": "Companion ciljevi RUBISE aplikacije",
        "cameras": "Upravljane kamere"
      },
      "direct": {
        "users": {
          "title": "Stvori ili uredi korisnika",
          "enabledHelp": "Onemogućeni korisnici ostaju spremljeni, ali ne mogu upravljati alarmom.",
          "adminPinHelp": "Potrebno kada postojeće zaštićene postavke zahtijevaju potvrdu administratora.",
          "firstAdminHelp": "Još ne postoji RUBISE administrator, pa prvog administratora možete stvoriti bez postojećeg PIN-a administratora. Administratorski profili mogu mijenjati svaku postavku i otvoriti konfiguraciju iz aplikacije. Za svakodnevnu upotrebu dodijelite profil Korisnik."
        },
        "zones": {
          "title": "Stvori ili uredi uobičajenu alarmnu zonu",
          "templates": {
            "entrance": "Ulaz",
            "garage": "Garaža",
            "interior": "Unutrašnjost",
            "outdoor": "Vanjski prostor",
            "perimeter": "Obod"
          }
        },
        "sensors": {
          "title": "Stvori ili uredi upravljani senzor",
          "enabledHelp": "Onemogućeni senzori ostaju spremljeni, ali ne sudjeluju u načinima naoružavanja.",
          "rfHelp": "RF uparivanjem upravlja kartica RF Bridge kako se pojedinosti uparivanja ne bi izgubile tijekom pregleda."
        },
        "modes": {
          "title": "Podesi uobičajeni način naoružavanja",
          "enabledHelp": "Onemogućeni načini ostaju spremljeni, ali nisu dostupni kao uobičajene radnje naoružavanja.",
          "advancedTitle": "Pokrivenost načina",
          "advancedHelp": "Odaberite koje zone ovaj način štiti. Odgode ulaza i izlaza koriste sekunde."
        },
        "notifications": {
          "explanation": "Stvorite omogućeni cilj ili skupinu obavijesti kako bi događaji alarma mogli doprijeti do ljudi.",
          "enabledHelp": "Isključivanje obavijesti zadržava ciljeve spremljenima, ali zaustavlja uobičajenu isporuku.",
          "targetTitle": "Dodaj uslugu obavijesti ili generički cilj",
          "targetEnabledHelp": "Onemogućeni ciljevi ostaju spremljeni, ali se ne koriste za isporuku.",
          "groupTitle": "Dodaj skupinu obavijesti",
          "groupsExisting": "Postojeće skupine navedene su u Obavijesti > Skupine.",
          "groupsEmpty": "Još nisu podešene skupine obavijesti."
        },
        "actions": {
          "title": "Dodaj siguran cilj radnje",
          "entityHelp": "Koristite entitet Home Assistanta kojim se može upravljati, na primjer light.hall, switch.siren, scene.night ili script.alert."
        },
        "history": {
          "explanation": "Omogućite Povijest i pobrinite se da je resurs Pametne kartice alarma dostupan nadzornim ppločama.",
          "historyHelp": "Povijest sprema detaljan dnevnik događaja koji se koristi za pregled i rješavanje problema.",
          "cardHelp": "Koristite URL instaliranog resursa Pametne kartice alarma osim ako karticu ne hostate negdje drugdje."
        },
        "mobile": {
          "explanation": "RUBISE aplikacija registrira se pod Uređaji → Uređaji za obavijesti. Nakon povezivanja telefon postaje cilj obavijesti i kasnije, nakon provjera spremnosti postavljanja, može otključavati sigurne radnje telefona.",
          "statusTitle": "Stanje registracije telefona",
          "empty": "Još nije povezan nijedan Companion cilj obavijesti RUBISE aplikacije.",
          "pendingHelp": "Registracija na čekanju čeka postavljanje administratora u Uređajima: {{count}}.",
          "pendingHelp_one": "Registracija na čekanju čeka postavljanje administratora u Uređajima: {{count}}.",
          "pendingHelp_few": "Registracije na čekanju čekaju postavljanje administratora u Uređajima: {{count}}.",
          "helper": "Po potrebi dopustite registraciju osobnog telefona kod korisnika, zatim dovršite registraciju na čekanju u Uređaji → Uređaji za obavijesti."
        },
        "devices": {
          "explanation": "Uređaji su središte za telefone, kamere, radnje alarma, izvore događaja i alate životnog ciklusa. Opsežan upis ostaje na toj kartici.",
          "hubTitle": "Središte Uređaji",
          "hubBody": "Koristite Uređaje za obavijesti za telefone s RUBISE aplikacijom, Kamere za izvore detekcije, Radnje alarma za sirene/svjetla/skripte i Izvore događaja za prilagođeni ulaz.",
          "camerasTitle": "Kamere",
          "camerasBody": "Upišite kamere Home Assistanta ili ONVIF, omogućite kanale detekcije (na primjer Osoba), zatim dobivene senzore kamera dodijelite u Senzorima ili Zonama.",
          "camerasEmpty": "Još nema upravljanih kamera."
        },
        "sensorsGuide": {
          "title": "Dodajte svoje senzore",
          "description": "Alarm reagira samo na senzore koje dodate. Odaberite odakle dolaze vaši.",
          "pathsTitle": "Odakle dolaze senzori",
          "assignReminder": "Nakon što senzori postoje, dodijelite ih zonama i potvrdite da Naoružaj – kod kuće / Naoružaj – odsutan pokriva te zone.",
          "paths": {
            "sensors": {
              "title": "Kartica Senzori",
              "body": "Dodajte binarne senzore Home Assistanta i druge entitete, pregledajte neupravljane kandidate i uredite pojedinosti upravljanih senzora."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Ovdje uparite RF senzore. Upareni uređaji pojavljuju se kao upravljani RF senzori na kartici Senzori."
            },
            "mqtt_manager": {
              "title": "MQTT upravitelj",
              "body": "Omogućite MQTT povezivanja i otkrivanje. Povezane teme postaju upravljani MQTT senzori."
            },
            "esphome_manager": {
              "title": "ESPHome upravitelj",
              "body": "Gradite i upravljajte tipkovnicama, panelima i čitačima vjerodajnica. Ovaj put je više hardver/upravljanje nego senzori vrata/prozora."
            },
            "cameras": {
              "title": "Uređaji → Kamere",
              "body": "Kanali detekcije kamera stvaraju upravljane senzore kamera koji, kada su dodijeljeni, mogu okinuti alarm ili upozoriti."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Ručni/prilagođeni senzor",
        "mqtt": "MQTT tema stanja",
        "ha_entity": "Binarni senzor Home Assistanta"
      },
      "actionTypes": {
        "light": "Svjetlo",
        "switch": "Prekidač",
        "siren": "Sirena",
        "scene": "Scena",
        "script": "Skripta",
        "helper": "Pomoćnik",
        "custom_event": "Prilagođeni događaj"
      },
      "testActions": {
        "turnOn": "Uključi",
        "turnOff": "Isključi",
        "toggle": "Preklopi"
      },
      "sos": {
        "explanation": "SOS / Prisila obrađuje signale samo za hitne slučajeve. Prisila je za prikrivene situacije prisilnog razoružavanja; SOS je za izričite tijekove panike ili poziva u pomoć odmah.",
        "enabledHelp": "Dopušta hitnim PIN-ovima, podešenim izvorima, gestama kartice i hardverskim panelima stvaranje SOS / Prisila događaja.",
        "duressPinHelp": "Zadani PIN Prisile: {{pin}}. Koristite kada vas netko tjera da razoružate; pouzdani kontakti mogu se obavijestiti tiho.",
        "sosPinHelp": "Zadani SOS PIN: {{pin}}. Koristite za izričitu aktivaciju hitnog slučaja, glasnu paniku, bilježenje samo događaja ili okidanje alarma, ovisno o ponašanju.",
        "defaultPinWarning": "Zadani hitni PIN-ovi lako se pogađaju. Promijenite oba PIN-a prije nego se oslonite na način SOS / Prisila ili izričito dopustite zadane vrijednosti za testiranje.",
        "adminPinHelp": "Potrebno jer su postavke SOS / Prisile osjetljive za sigurnost.",
        "behaviorGuide": "Vodič ponašanja",
        "targetsConfigured": "SOS / Prisila ima odabranih skupina obavijesti: {{groups}} i izravnih uređaja: {{devices}}.",
        "inheritsNotificationTargets": "Još nisu odabrani namjenski ciljevi za SOS / Prisilu. I dalje može koristiti postojeće postavke isporuke obavijesti; dostupnih omogućenih ciljeva obavijesti: {{count}}.",
        "inheritsNotificationTargets_one": "Još nisu odabrani namjenski ciljevi za SOS / Prisilu. I dalje može koristiti postojeće postavke isporuke obavijesti; dostupan omogućeni cilj obavijesti: {{count}}.",
        "inheritsNotificationTargets_few": "Još nisu odabrani namjenski ciljevi za SOS / Prisilu. I dalje može koristiti postojeće postavke isporuke obavijesti; dostupna omogućena cilja obavijesti: {{count}}.",
        "noNotificationTargets": "Još nisu podešeni omogućeni ciljevi obavijesti. Dodajte cilj obavijesti prije nego se oslonite na upozorenja SOS / Prisile."
      },
      "review": {
        "coreTitle": "Sažetak osnovnog postavljanja",
        "optionalTitle": "Neobavezna napredna područja",
        "optionalDescription": "Ove su kartice korisne, ali nisu potrebne za dovršetak postavljanja pri prvom pokretanju. Otvorite ih kada vašem postavljanju treba dublje podešavanje.",
        "tabGuideTitle": "Što radi koja kartica",
        "tabGuideDescription": "Koristite ovu brzu kartu kada trebate znati kamo postavka pripada.",
        "status": {
          "configured": "Podešeno",
          "reviewed": "Pregledano",
          "notReviewed": "Nije pregledano",
          "available": "Dostupno",
          "disabled": "Onemogućeno"
        },
        "optionalDetails": {
          "configured": "U ovom području postoji konfiguracija.",
          "notConfigured": "Postavljanje još nije pronađeno; pregledajte samo ako vam treba ova značajka.",
          "available": "Dostupno za kasnije podešavanje.",
          "disabled": "Značajka je onemogućena ili nedostupna."
        },
        "tabs": {
          "overview": {
            "title": "Pregled",
            "description": "Nadzorna ploča stanja, sažetak spremnosti, stavke koje traže pažnju, nedavna aktivnost i prečaci."
          },
          "users": {
            "title": "Korisnici",
            "description": "Osobe, PIN-ovi administratora, vjerodajnice, zaključavanje PIN-a i pristup računu."
          },
          "modes": {
            "title": "Načini",
            "description": "Naoružaj – kod kuće, Naoružaj – odsutan, Noć, Odmor, odgode i sudjelovanje zona."
          },
          "zones": {
            "title": "Zone",
            "description": "Imenovana alarmna područja poput ulaza, oboda, unutrašnjosti, garaže ili vanjskog prostora."
          },
          "sensors": {
            "title": "Senzori",
            "description": "Registar upravljanih alarmnih senzora. Ovdje se mogu dodati HA entiteti; RF, MQTT, ESPHome i Kamere pune ovaj popis."
          },
          "sensor_alerts": {
            "title": "Upozorenja senzora",
            "description": "Pravila samo za upozorenja koja obavještavaju bez promjene glavnog stanja alarma."
          },
          "sos": {
            "title": "SOS / Prisila",
            "description": "Tiha prisila, ponašanje panike, hitni PIN-ovi, izvori, događaji i testovi."
          },
          "notifications": {
            "title": "Obavijesti",
            "description": "Uređaji za obavijesti, skupine, pravila, eskalacija, podsjetnici i predlošci poruka."
          },
          "recipes": {
            "title": "Recepti",
            "description": "Reakcije alarma, zakazane radnje, rasporedi odmora i prečaci Planera alarma."
          },
          "devices": {
            "title": "Uređaji",
            "description": "Uređaji za obavijesti (telefoni s RUBISE aplikacijom), Kamere, Alarmni senzori, Radnje alarma, Izvori događaja i alati životnog ciklusa."
          },
          "mqtt_manager": {
            "title": "MQTT upravitelj",
            "description": "Neobavezno MQTT objavljivanje, naredbe, otkrivanje i senzori pokretani MQTT-om."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrirano RF uparivanje, prepoznavanje senzora, redovi pregleda, dijagnostika i uvoz/izvoz."
          },
          "esphome_manager": {
            "title": "ESPHome upravitelj",
            "description": "Generirani ESPHome alarmni paneli, namjere tipkovnice, paneli i stanje uređaja."
          },
          "alarm_card": {
            "title": "Kartica alarma",
            "description": "Postavljanje Pametne kartice alarma, resursi, ponašanje nadzorne ploče i vizualne opcije kartice."
          },
          "system": {
            "title": "Sustav",
            "description": "Globalna konfiguracija, sigurnosna kopija/vraćanje, revizijski dnevnik, vođeno postavljanje i alati za održavanje."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Omogućeno",
        "disabled": "Onemogućeno",
        "passwordSet": "PIN administratora ili lozinka konfiguracije",
        "adminPinOnly": "Samo PIN administratora"
      },
      "dialog": {
        "title": "Odobri promjenu konfiguracije",
        "description": "Zaključavanje konfiguracije je omogućeno. Unesite PIN administratora ili lozinku Zaključavanja konfiguracije za primjenu ove jedne promjene.",
        "placeholder": "PIN administratora ili lozinka Zaključavanja konfiguracije",
        "authorize": "Odobri promjenu",
        "invalidSecret": "Taj PIN administratora ili lozinka Zaključavanja konfiguracije nije prihvaćena.",
        "lockedOut": "Promjene konfiguracije zaključane su {{seconds}} s nakon neuspjelih pokušaja."
      },
      "system": {
        "title": "Zaključavanje konfiguracije",
        "heading": "Zahtijevaj odobrenje za svaku promjenu konfiguracije",
        "description": "Kada je omogućeno, panel ostaje vidljiv, ali svako spremanje, brisanje, odobrenje uparivanja, uvoz, poništavanje ili promjena postavljanja zahtijeva PIN administratora ili lozinku Zaključavanja konfiguracije. Ovo ne otključava sesiju.",
        "passwordStatus": "Način autorizacije",
        "lastAuthorized": "Zadnja odobrena promjena",
        "lockoutUntil": "Promjene konfiguracije zaključane su do {{time}} nakon neuspjelih pokušaja autorizacije.",
        "noAuthorizer": "Prije omogućavanja stvorite omogućeni PIN administratora ili postavite lozinku Zaključavanja konfiguracije.",
        "enable": "Omogući Zaključavanje konfiguracije",
        "disable": "Onemogući Zaključavanje konfiguracije",
        "setPassword": "Postavi lozinku konfiguracije",
        "changePassword": "Promijeni lozinku konfiguracije",
        "adminPin": "PIN administratora",
        "password": "Lozinka konfiguracije",
        "confirmPassword": "Potvrdi lozinku",
        "editor": {
          "enable": "Unesite PIN administratora. Možete postaviti i lozinku Zaključavanja konfiguracije za buduće promjene.",
          "disable": "Unesite PIN administratora za onemogućavanje Zaključavanja konfiguracije. Neobavezna lozinka konfiguracije sama ga ne može onemogućiti.",
          "change_password": "Unesite PIN administratora, zatim postavite novu lozinku Zaključavanja konfiguracije. Ostavite lozinku praznom za korištenje samo PIN-a administratora."
        },
        "errors": {
          "adminPinRequired": "Unesite PIN administratora.",
          "passwordMismatch": "Potvrda lozinke se ne podudara."
        }
      },
      "lockNow": "Zaključaj sada",
      "applyMine": "Primijeni moje",
      "useCurrent": "Koristi trenutno",
      "editHistory": "Nedavne promjene",
      "editingUntil": "Uređivanje otključano do {{time}}",
      "runtimeDegraded": "Spremljeno; primjena u izvođenju nije uspjela.",
      "auditPending": "Promjena je potvrđena; bilježenje aktivnosti čeka oporavak. Ne ponavljajte radnju.",
      "setupCodeUnavailable": "Poništavanje je već potvrđeno. Njegov kod za postavljanje ne može se ponovno prikazati; po potrebi pokrenite novo poništavanje.",
      "saving": "Spremanje..."
    },
    "backup": {
      "title": "Sigurnosna kopija / Vraćanje",
      "heading": "Pomoćnik za sigurnosnu kopiju / vraćanje",
      "description": "Izvezite sigurnu sigurnosnu kopiju RUBISE Home Alarma, provjerite uvezenu kopiju, usporedite je s ovim sustavom i namjerno vratite odabrane odjeljke.",
      "safety": {
        "title": "Sigurnost",
        "summary": "Tajne su prema zadanim postavkama isključene. Vraćanje zahtijeva autorizaciju Zaključavanja konfiguracije kada je ono omogućeno.",
        "blocked": "Blokirano: {{blockers}}.",
        "ready": "Spremno: tijekovi alarma i sigurnosti miruju."
      },
      "actions": {
        "createBackup": "Stvori sigurnosnu kopiju",
        "importBackup": "Uvezi / usporedi sigurnosnu kopiju",
        "download": "Preuzmi sigurnosnu kopiju",
        "validate": "Provjeri sigurnosnu kopiju",
        "compare": "Usporedi s trenutnim postavljanjem",
        "previewRestore": "Pregledaj vraćanje",
        "applyRestore": "Primijeni vraćanje"
      },
      "export": {
        "scope": "Opseg sigurnosne kopije",
        "customSectionsHelp": "Odaberite točno koji odjeljci konfiguracije će biti uključeni.",
        "name": "Naziv sigurnosne kopije",
        "note": "Neobavezna napomena",
        "namePlaceholder": "Prije veće promjene konfiguracije",
        "notePlaceholder": "Opišite zašto je ova sigurnosna kopija stvorena"
      },
      "exportScope": {
        "full": "Potpuna sigurnosna kopija",
        "core": "Osnovno postavljanje alarma",
        "rfBridge": "Samo RF Bridge",
        "notifications": "Obavijesti",
        "recipes": "Recepti",
        "sosDuress": "SOS / Prisila",
        "esphomeManager": "ESPHome upravitelj",
        "mqtt": "MQTT",
        "ui": "Panel i sučelje kartice",
        "custom": "Prilagođeni odjeljci",
        "auditLog": "Revizijski dnevnik konfiguracije"
      },
      "exportScopeDescriptions": {
        "full": "Uključuje sve podržane odjeljke konfiguracije s uklonjenim osjetljivim tajnama.",
        "core": "Korisnici, metapodaci ponovnog povezivanja vjerodajnica, zone, načini i upravljani senzori.",
        "rfBridge": "Upareni RF senzori, metapodaci uparivanja i postavke RF Bridgea.",
        "notifications": "Uređaji za obavijesti, skupine, pravila, Upozorenja senzora i predlošci poruka.",
        "recipes": "Reakcije alarma, rasporedi, ciljevi radnji i okidači pametnog naoružavanja.",
        "sosDuress": "Postavke i izvori SOS / Prisile.",
        "esphomeManager": "Konfiguracija ESPHome upravitelja i graditelja.",
        "mqtt": "Konfiguracija MQTT mosta bez tajni.",
        "ui": "Kartica alarma, ploča povijesti, jezik, sat i postavke sučelja za kompatibilnost.",
        "custom": "Samo odjeljci odabrani u nastavku.",
        "auditLog": "Arhivirani unosi revizije konfiguracije. Nije uključeno u uobičajene sigurnosne kopije osim ako se odabere."
      },
      "sections": {
        "users": "Korisnici",
        "zones": "Zone",
        "modes": "Načini",
        "sensors": "Senzori",
        "sensorAlerts": "Upozorenja senzora",
        "notifications": "Obavijesti",
        "notificationTemplates": "Predlošci obavijesti",
        "recipes": "Recepti",
        "smartArmTriggers": "Okidači pametnog naoružavanja",
        "sosDuress": "SOS / Prisila",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome upravitelj",
        "mqtt": "MQTT",
        "alarmCard": "Kartica alarma",
        "history": "Povijest",
        "system": "Sustav",
        "auditLog": "Revizijski dnevnik konfiguracije",
        "deviceCapabilities": "Mogućnosti uređaja",
        "mobileApp": "Metapodaci mobilne aplikacije (potreban je ponovni upis)",
        "credentials": "Metapodaci ponovnog povezivanja vjerodajnica",
        "guidedTest": "Pokreni vođeni test alarma",
        "escalation": "Eskalacija",
        "resourceLifecycle": "Životni ciklus resursa (uklonjene i vraćene stavke)"
      },
      "options": {
        "includeHistory": "Uključi zapise aktivnosti/povijesti",
        "includeSosIncidents": "Uključi zapise sučelja SOS događaja",
        "includeRfEvidence": "Uključi dokaze RF Bridgea i preglede uparivanja",
        "includeHashedCredentials": "Uključi sigurne hashirane vjerodajnice PIN-a korisnika",
        "hashedCredentialsWarning": "Hashirane PIN-ove korisnika uključite samo pri prijenosu između sustava kojima vjerujete. Obični PIN-ovi, lozinke Zaključavanja konfiguracije, tokeni i sirove vjerodajnice nikad se ne izvoze.",
        "secretSafety": "Prenosive sigurnosne kopije isključuju hasheve PIN-ova, tajne Zaključavanja konfiguracije, hasheve vjerodajnica, tokene, stanje izvođenja, događaje i podatke o lokaciji. Metapodaci vjerodajnica vraćaju se onemogućeni i moraju se ponovno povezati.",
        "includeAuditLog": "Uključi revizijski dnevnik konfiguracije",
        "includeRfDetail": "Dodaje zadržane preglede uparivanja i RF nizove.",
        "includeAuditDetail": "Dodaje redigirani odjeljak revizije konfiguracije administratora.",
        "includeSosDetail": "Dodaje zadržane zapise događaja nakon filtriranja prenosivih tajni.",
        "includeHistoryDetail": "Dodaje zadržanu aktivnost, alarmne događaje, isporuku obavijesti i povijest odlaska bez koordinata."
      },
      "import": {
        "file": "Datoteka prenosive sigurnosne kopije",
        "fileHelp": "Odaberite RUBISE .rubisebackup arhivu. Njezin manifest, odjeljci, kontrolni zbrojevi i sigurnosna ograničenja provjeravaju se prije usporedbe.",
        "pasteJson": "Zalijepi JSON sigurnosne kopije",
        "placeholder": "Ovdje zalijepite JSON sigurnosne kopije..."
      },
      "summary": {
        "valid": "Arhiva sigurnosne kopije je valjana",
        "invalid": "Arhiva sigurnosne kopije treba pažnju",
        "created": "Stvoreno: {{time}}",
        "warnings": "Upozorenja",
        "errors": "Pogreške",
        "counts": {
          "users": "Korisnici",
          "zones": "Zone",
          "managedSensors": "Upravljani senzori",
          "rfBridgeSensors": "RF Bridge senzori",
          "notificationDevices": "Uređaji za obavijesti",
          "notificationRules": "Pravila obavijesti",
          "notificationTemplates": "Predlošci obavijesti",
          "recipes": "Recepti",
          "sosSources": "SOS izvori",
          "esphomeDevices": "ESPHome uređaji",
          "auditEntries": "Unosi revizije",
          "registeredActionTargets": "Registrirani ciljevi radnji"
        }
      },
      "compare": {
        "ready": "Pretpregled vraćanja spreman",
        "blocked": "Pretpregled vraćanja pronašao je blokirajuće sukobe",
        "description": "Pregledajte promijenjene odjeljke prije primjene vraćanja.",
        "diff": "{{added}} dodano · {{changed}} promijenjeno · {{removed}} uklonjeno",
        "status": {
          "missing": "Nedostaje",
          "unchanged": "Nepromijenjeno",
          "changed": "Promijenjeno",
          "added": "Dodano"
        },
        "revisionBound": "Ovaj plan vraćanja vezan je uz trenutnu konfiguraciju i istječe nakon 15 minuta."
      },
      "restore": {
        "title": "Vrati sigurnosnu kopiju",
        "description": "Odaberite odjeljke, pregledajte promjene i upišite RESTORE prije primjene. Vraćanje ažurira konfiguraciju tek nakon ove izričite potvrde.",
        "sectionsHelp": "Odaberite odjeljke za vraćanje. Rizične odjeljke ostavite neoznačenima ako vam treba samo dio sigurnosne kopije.",
        "confirmationRequired": "Upišite RESTORE prije primjene ove sigurnosne kopije.",
        "mode": {
          "label": "Način vraćanja",
          "selective": "Selektivna zamjena",
          "mergeSafe": "Sigurno spajanje",
          "fullReplace": "Potpuna zamjena"
        },
        "modeDescriptions": {
          "selective": "Zamijeni samo odabrane odjeljke iz sigurnosne kopije.",
          "mergeSafe": "Dodaj nedostajuće kompatibilne stavke i blokiraj poznate sukobe.",
          "fullReplace": "Zamijeni odabrane odjeljke točno onako kako su pohranjeni u sigurnosnoj kopiji."
        },
        "confirm": {
          "label": "Potvrda",
          "placeholder": "Upišite RESTORE",
          "description": "Ovo sprječava slučajna vraćanja. Pomoćnik za sigurnosnu kopiju ne mijenja izravno aktivno ponašanje alarma."
        }
      },
      "results": {
        "exportReady": "Preuzimanje sigurnosne kopije je spremno.",
        "fileLoaded": "Učitano: {{name}}.",
        "restoreComplete": "Vraćanje dovršeno za odjeljaka: {{count}}.",
        "restoreComplete_one": "Vraćanje dovršeno za odjeljak: {{count}}.",
        "restoreComplete_few": "Vraćanje dovršeno za odjeljka: {{count}}.",
        "restoreCleanupWarning": "Vraćanje dovršeno. Neki naknadni radovi na pohrani trebaju pažnju."
      },
      "errors": {
        "requestFailed": "Zahtjev za sigurnosnu kopiju nije uspio.",
        "exportMissingBackup": "Odgovor izvoza nije uključivao sigurnosnu kopiju.",
        "fileReadFailed": "Odabrana datoteka sigurnosne kopije nije se mogla pročitati.",
        "backupJsonRequired": "Odaberite ili zalijepite JSON datoteku sigurnosne kopije.",
        "invalidJson": "JSON sigurnosne kopije je nevaljan.",
        "noRestoreSections": "Odaberite barem jedan odjeljak za vraćanje.",
        "archiveRequired": "Prvo odaberite datoteku .rubisebackup.",
        "archiveTooLarge": "Odabrana sigurnosna kopija premašuje ograničenje od 10 MB.",
        "previewRequired": "Ponovno pregledajte vraćanje prije primjene."
      },
      "recovery": {
        "create": "Stvori lokalnu snimku",
        "restore": "Vrati odabranu snimku",
        "created": "Lokalna snimka za oporavak stvorena.",
        "restored": "Lokalna snimka za oporavak vraćena.",
        "empty": "Nema dostupnih lokalnih snimki za oporavak.",
        "createConfirmation": "Upišite CREATE za izradu lokalne snimke za oporavak.",
        "restoreConfirmation": "Odaberite snimku i upišite RESTORE za njezin oporavak.",
        "confirmation": "Upišite CREATE za novu snimku ili RESTORE za odabranu snimku",
        "description": "Privatne, točne snimke iste instalacije. Nikad ne napuštaju Home Assistant i ne mogu se preuzeti.",
        "title": "Lokalne snimke za oporavak"
      }
    },
    "auditLog": {
      "title": "Revizijski dnevnik konfiguracije",
      "heading": "Pratite promjene konfiguracije",
      "description": "Pregledajte tko je promijenio postavke RUBISE Home Alarma, kada se to dogodilo i koja su polja promijenjena. Tajne su uvijek redigirane.",
      "open": "Otvori revizijski dnevnik",
      "close": "Zatvori revizijski dnevnik",
      "empty": "Nijedan unos revizije konfiguracije ne odgovara trenutnim filtrima.",
      "loaded": "Učitano unosa revizije: {{count}}.",
      "loaded_one": "Učitan unos revizije: {{count}}.",
      "loaded_few": "Učitana unosa revizije: {{count}}.",
      "exported": "Izvoz revizijskog dnevnika je spreman.",
      "confirmPurge": "Očistiti unose revizije starije od odabranog razdoblja zadržavanja? Ova radnja stvara novi unos revizije.",
      "purged": "Očišćeno unosa revizije: {{count}}.",
      "purged_one": "Očišćen unos revizije: {{count}}.",
      "purged_few": "Očišćena unosa revizije: {{count}}.",
      "filters": {
        "category": "Kategorija",
        "actor": "Izvršitelj",
        "dateRange": "Raspon datuma",
        "search": "Traži"
      },
      "actions": {
        "refresh": "Osvježi",
        "export": "Izvezi",
        "exportJson": "Izvezi JSON",
        "exportCsv": "Izvezi CSV",
        "purge": "Očisti stare unose",
        "viewDetails": "Prikaži pojedinosti",
        "hideDetails": "Sakrij pojedinosti"
      },
      "settings": {
        "title": "Postavke revizije",
        "enabled": "Revizijski dnevnik omogućen",
        "retentionDays": "Razdoblje zadržavanja",
        "maxEntries": "Najveći broj unosa",
        "saved": "Postavke revizije spremljene."
      },
      "retention": {
        "days": "{{days}} dana",
        "forever": "Zauvijek"
      },
      "categories": {
        "users": "Korisnici",
        "modes": "Načini",
        "zones": "Zone",
        "sensors": "Senzori",
        "sensorAlerts": "Upozorenja senzora",
        "notifications": "Obavijesti",
        "notificationTemplates": "Predlošci obavijesti",
        "recipes": "Recepti",
        "smartArmTriggers": "Okidači pametnog naoružavanja",
        "sosDuress": "SOS / Prisila",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome upravitelj",
        "mqtt": "MQTT",
        "alarmCard": "Kartica alarma",
        "system": "Sustav",
        "configLock": "Zaključavanje konfiguracije",
        "backupRestore": "Sigurnosna kopija / Vraćanje",
        "guidedSetup": "Vođeno postavljanje",
        "history": "Povijest",
        "auditLog": "Revizijski dnevnik konfiguracije",
        "deviceCapabilityRegistry": "Registar mogućnosti uređaja",
        "guidedTest": "Pokreni vođeni test alarma"
      },
      "actor": {
        "system": "Sustav"
      },
      "details": {
        "action": "Radnja",
        "method": "Metoda",
        "noFieldChanges": "Za ovaj unos nisu zabilježene promjene na razini polja."
      },
      "sensitive": {
        "changed": "Promijenjeno",
        "set": "Postavljeno",
        "notSet": "Nije postavljeno"
      },
      "summary": {
        "updated": "Konfiguracija ažurirana",
        "created": "Konfiguracija stvorena",
        "deleted": "Konfiguracija izbrisana",
        "enabled": "Konfiguracija omogućena",
        "disabled": "Konfiguracija onemogućena",
        "restored": "Konfiguracija vraćena",
        "exported": "Konfiguracija izvezena"
      },
      "errors": {
        "loadFailed": "Učitavanje revizijskog dnevnika nije uspjelo.",
        "exportFailed": "Izvoz revizijskog dnevnika nije uspio.",
        "purgeFailed": "Čišćenje revizijskog dnevnika nije uspjelo.",
        "settingsFailed": "Spremanje postavki revizije nije uspjelo."
      }
    },
    "deviceCapabilities": {
      "title": "Registar mogućnosti uređaja",
      "description": "Pregledajte entitete Home Assistanta kojima se može upravljati, registrirajte pouzdane ciljeve radnji i testirajte radnje koje koriste recepti alarma.",
      "open": "Otvori registar",
      "refresh": "Osvježi mogućnosti",
      "system": {
        "heading": "Pregled ciljeva radnji",
        "summary": "Registrirano: {{registered}} · dostupno: {{available}} · netestirano: {{untested}} · nedostupno: {{unavailable}}"
      },
      "summary": {
        "availableEntities": "Dostupni entiteti",
        "registeredTargets": "Registrirani ciljevi",
        "untestedTargets": "Netestirani ciljevi",
        "unavailableTargets": "Nedostupni ciljevi"
      },
      "sections": {
        "registered": "Registrirani ciljevi radnji",
        "registeredDescription": "Pouzdani ciljevi koje RUBISE može ponuditi u Receptima, rasporedima i uređivačima reakcija alarma.",
        "available": "Dostupni entiteti kojima se može upravljati",
        "availableDescription": "Entiteti Home Assistanta sa poznatim sigurnim radnjama. Nepoznate domene i dalje se mogu koristiti preko ručnih poziva usluga.",
        "manual": "Ručne zamjene",
        "manualDescription": "Ručno registrirajte entitet Home Assistanta ili nastavite koristiti prilagođene događaje i napredne pozive usluga."
      },
      "filters": {
        "search": "Traži",
        "domain": "Domena",
        "area": "Područje",
        "availableOnly": "Samo dostupni",
        "registeredOnly": "Samo registrirani"
      },
      "actions": {
        "registerTarget": "Registriraj cilj",
        "editTarget": "Uredi cilj",
        "deleteTarget": "Izbriši cilj",
        "test": "Testiraj",
        "refresh": "Osvježi"
      },
      "fields": {
        "entity": "Entitet",
        "friendlyName": "Prijateljski naziv",
        "category": "Kategorija",
        "preferredAction": "Željena radnja",
        "defaultParameters": "Zadani parametri",
        "notes": "Bilješke",
        "lastTested": "Zadnje testirano"
      },
      "capabilities": {
        "turnOn": "Uključi",
        "turnOff": "Isključi",
        "toggle": "Preklopi",
        "activate": "Aktiviraj",
        "run": "Pokreni",
        "lock": "Zaključaj",
        "unlock": "Otključaj",
        "openCover": "Otvori",
        "closeCover": "Zatvori",
        "stopCover": "Zaustavi",
        "press": "Pritisni",
        "volumeSet": "Postavi glasnoću",
        "manualService": "Ručni poziv usluge"
      },
      "capabilityDescriptions": {
        "turn_on": "Uključite entitet.",
        "turn_off": "Isključite entitet.",
        "toggle": "Preklopite stanje entiteta.",
        "activate_scene": "Aktivirajte scenu.",
        "run_script": "Pokrenite skriptu.",
        "lock": "Zaključajte entitet brave.",
        "unlock": "Otključajte entitet brave.",
        "open_cover": "Otvorite zastor/rolete.",
        "close_cover": "Zatvorite zastor/rolete.",
        "stop_cover": "Zaustavite kretanje zastora/roleta.",
        "press_button": "Pritisnite entitet gumba.",
        "volume_set": "Postavite glasnoću medijskog playera.",
        "manual_service": "Koristite napredni poziv usluge Home Assistanta."
      },
      "parameters": {
        "brightness": "Svjetlina",
        "brightnessPct": "Svjetlina",
        "transition": "Prijelaz",
        "duration": "Trajanje",
        "tone": "Ton",
        "volume": "Glasnoća"
      },
      "status": {
        "available": "Dostupno",
        "unavailable": "Nedostupno",
        "unknown": "Nepoznato"
      },
      "warnings": {
        "entityUnavailable": "Entitet nedostupan",
        "entityMissing": "Entitet nedostaje",
        "unsupportedAction": "Nepodržana radnja",
        "unknownCapability": "Nepoznata mogućnost",
        "untestedTarget": "Netestiran cilj",
        "securitySensitiveAction": "Radnja osjetljiva za sigurnost",
        "loudActionRequiresConfirmation": "Glasna radnja",
        "manualServiceUsed": "Ručna usluga"
      },
      "test": {
        "title": "Testiraj cilj radnje",
        "warningSiren": "Ovo može aktivirati sirenu ili glasan uređaj. Nastaviti?",
        "warningUnlock": "Otključavanje je osjetljivo za sigurnost i ne preporučuje se za automatizacije alarma.",
        "confirmRisky": "Ova radnja može biti glasna ili osjetljiva za sigurnost. Nastaviti?",
        "testing": "Testiranje...",
        "success": "Test uspio",
        "failed": "Test nije uspio"
      }
    },
    "escalation": {
      "title": "Eskalacija",
      "description": "Podesite dodatne obavijesti ako alarm ili SOS događaj ostane neriješen. Zadani ciljevi obavještavaju se odmah kao i prije; ciljevi eskalacije kontaktiraju se tek nakon odgode.",
      "enabled": "Omogući eskalaciju",
      "delayValue": "odgoda {{seconds}} s",
      "delay": {
        "label": "Eskaliraj nakon",
        "default": "Zadano je 600 sekundi (10 minuta). Najmanje je 60 sekundi."
      },
      "targets": "Ciljevi eskalacije",
      "targetsHelp": "Odaberite dodatne skupine obavijesti ili pojedinačne uređaje koji će se kontaktirati samo tijekom eskalacije.",
      "targetCount": "Ciljeva: {{count}}",
      "targetCount_one": "Cilj: {{count}}",
      "targetCount_few": "Cilja: {{count}}",
      "groups": "Skupine obavijesti",
      "devices": "Pojedinačni uređaji",
      "severity": "Ozbiljnost",
      "fireEvent": "Pokreni događaj Home Assistanta",
      "eventName": "Naziv događaja",
      "eventHelp": "Napredne automatizacije mogu osluškivati ovaj događaj Home Assistanta.",
      "stopWhenAcknowledged": "Zaustavi kada je potvrđeno",
      "alarm": {
        "title": "Eskalacija alarma",
        "description": "Eskaliraj kada alarm ostane okinut nakon odgode.",
        "flowHelp": "Uobičajeni ciljevi alarma obavještavaju se odmah. Ciljevi eskalacije obavještavaju se samo ako alarm ostane aktivan nakon odgode."
      },
      "sos": {
        "title": "Eskalacija SOS / Prisile",
        "description": "Eskaliraj kada SOS ili događaj prisile ostane aktivan nakon odgode.",
        "flowHelp": "Uobičajeni SOS ciljevi obavještavaju se odmah. Ciljevi eskalacije obavještavaju se samo ako je događaj i dalje aktivan nakon odgode."
      },
      "repeat": {
        "enabled": "Ponavljaj eskalaciju",
        "interval": "Ponavljaj svakih",
        "maxRepeats": "Najviše ponavljanja",
        "maxRepeatsHelp": "0 znači ponavljati dok se alarm ili događaj ne riješi."
      },
      "warning": {
        "title": "Eskalaciju koristite pažljivo",
        "body": "Eskalacija može obavijestiti dodatne osobe ili pokrenuti vanjske automatizacije ako alarm ili SOS događaj ostane neriješen. Testirajte tijek rada i pobrinite se da primatelji razumiju što poruka znači.",
        "silentDuress": "Eskalacija tihe prisile može otkriti hitni status većem broju primatelja ili automatizacija. Eskalirajte samo prema pouzdanim ciljevima.",
        "autoReset": "Ovi načini rada poništavaju alarm prije isteka odgode, pa se nikada ne eskalira: {modes}. Upotrijebite kraću odgodu ili isključite „Automatsko poništavanje nakon isteka” za te načine rada."
      },
      "test": {
        "alarmNotification": "Testiraj obavijest eskalacije alarma",
        "sosNotification": "Testiraj obavijest SOS eskalacije",
        "event": "Pokreni probni događaj eskalacije",
        "success": "Test eskalacije poslan.",
        "failed": "Test eskalacije nije uspio."
      },
      "history": {
        "alarmScheduled": "Eskalacija alarma zakazana",
        "alarmCancelled": "Eskalacija alarma otkazana",
        "alarmSent": "Eskalacija alarma poslana",
        "sosScheduled": "SOS eskalacija zakazana",
        "sosCancelled": "SOS eskalacija otkazana",
        "sosSent": "SOS eskalacija poslana"
      },
      "events": {
        "alarmEscalated": "Alarm eskaliran",
        "sosEscalated": "SOS eskaliran"
      },
      "errors": {
        "noTargets": "Odaberite ciljeve eskalacije ili omogućite događaj Home Assistanta.",
        "invalidDelay": "Odgoda eskalacije mora biti najmanje 60 sekundi.",
        "targetMissing": "Jedan ili više ciljeva eskalacije više ne postoji."
      },
      "people": "Osobe"
    },
    "settingsSave": {
      "saved": "Spremljeno",
      "unsaved": "Nespremljenih promjena: {{count}}",
      "unsaved_one": "Nespremljena promjena: {{count}}",
      "unsaved_few": "Nespremljene promjene: {{count}}",
      "saving": "Spremanje...",
      "discard": "Odbaci",
      "retry": "Ponovi",
      "failed": "Spremanje nije uspjelo",
      "failedWithReason": "Spremanje nije uspjelo: {{reason}}",
      "configLockRequired": "Potrebno otključavanje",
      "conflict": "Postavke su promijenjene drugdje. Osvježite i pregledajte prije spremanja.",
      "partialFailure": "Neke postavke nije bilo moguće spremiti.",
      "reloaded": "Postavke spremljene i osvježene.",
      "noPendingChanges": "Nema promjena na čekanju",
      "discardConfirm": "Odbaciti nespremljene promjene ({{count}})?",
      "discardConfirm_one": "Odbaciti nespremljenu promjenu ({{count}})?",
      "discardConfirm_few": "Odbaciti nespremljene promjene ({{count}})?",
      "leaveConfirm": "Neke promjene još nisu potvrđene kao spremljene. Ipak napustiti?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivnost i povijest",
        "description": "Sažmite ponovljene PIR nizove ili nizove kretanja u jednu čitljivu sesiju aktivnosti u Pregledu, Povijesti i Pametnoj kartici alarma. Sirova RF Bridge dijagnostika i procjena okidanja alarma ostaju nepromijenjeni.",
        "enabled": {
          "label": "Sažmi ponovljenu aktivnost kretanja",
          "description": "Kada je omogućeno, ponovljeni događaji kretanja istog senzora prikazuju se kao jedna kratka sesija umjesto mnogo dupliciranih redaka."
        },
        "viewMode": {
          "label": "Zadani prikaz aktivnosti",
          "description": "Grupirani prikaz održava uobičajenu povijest čitljivom. Sirovi prikaz i dalje je dostupan preko API-ja aktivnosti s view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grupirane sesije",
        "raw": "Sirovi događaji"
      },
      "types": {
        "pir": "PIR kretanje",
        "motion": "Kretanje",
        "door": "Vrata",
        "contact": "Kontakt",
        "window": "Prozor",
        "generic": "Opća aktivnost"
      },
      "typeHelp": {
        "pir": "Omogućeno prema zadanim postavkama za uobičajene PIR nizove.",
        "motion": "Omogućeno prema zadanim postavkama za događaje tipa kretanja.",
        "door": "Onemogućeno prema zadanim postavkama kako bi povijest otvaranja/zatvaranja ostala točna.",
        "contact": "Onemogućeno prema zadanim postavkama kako bi prijelazi kontakta ostali točni.",
        "window": "Onemogućeno prema zadanim postavkama kako bi povijest otvaranja/zatvaranja prozora ostala točna.",
        "generic": "Onemogućeno prema zadanim postavkama za nepoznatu ili mješovitu aktivnost."
      },
      "fields": {
        "gapSeconds": "Započni novu sesiju nakon",
        "gapSecondsHelp": "Ako isti senzor ponovno javi nakon toliko sekundi, prikaži to kao novi redak aktivnosti.",
        "maxSessionSeconds": "Najduža grupirana sesija",
        "maxSessionSecondsHelp": "Najdulje vrijeme koje jedna sažeta sesija može pokriti prije nego kasniji događaji započnu novu sesiju."
      },
      "sensor": {
        "title": "Grupiranje aktivnosti",
        "description": "Nadjačajte grupiranje aktivnosti samo za ovaj senzor. Okidanje alarma i dalje odmah koristi prvi događaj.",
        "modes": {
          "default": "Koristi zadano sustava",
          "enabled": "Uvijek grupiraj ovaj senzor",
          "disabled": "Nikad ne grupiraj ovaj senzor"
        }
      },
      "card": {
        "repeatCount": "{{count}} događaja",
        "repeatCount_one": "{{count}} događaj",
        "repeatCount_few": "{{count}} događaja"
      },
      "history": {
        "session": "Sesija aktivnosti",
        "sessionSummary": "{{count}} sirovih događaja u {{seconds}} s",
        "sessionSummary_one": "{{count}} sirovi događaj u {{seconds}} s",
        "sessionSummary_few": "{{count}} sirova događaja u {{seconds}} s",
        "started": "Započelo",
        "ended": "Završilo"
      },
      "defaults": {
        "title": "Zadano pravilo grupiranja",
        "description": "Ovi vremenski parametri koriste se za svaku vrstu aktivnosti postavljenu na zadano pravilo."
      },
      "overrides": {
        "title": "Pravila po vrsti senzora",
        "description": "Odaberite koje se vrste aktivnosti grupiraju. Otvorite redak samo kada ta vrsta treba prilagođeno vrijeme.",
        "effectiveTiming": "razmak {{gap}} s · najviše {{max}} s"
      },
      "status": {
        "enabled": "Omogućeno",
        "disabled": "Onemogućeno",
        "default": "Koristi zadano",
        "custom": "Prilagođeno vrijeme"
      },
      "override": {
        "edit": "Uredi",
        "close": "Zatvori",
        "done": "Gotovo",
        "reset": "Vrati na zadano",
        "policy": "Pravilo",
        "defaultDescription": "Ova vrsta koristi globalnu zadanu vrijednost: {{gap}} s prije nove sesije i najviše {{max}} s trajanja sesije.",
        "disabledDescription": "Ova vrsta aktivnosti ostaje točna i ne grupira se.",
        "modes": {
          "default": "Koristi zadano",
          "custom": "Prilagođeno",
          "disabled": "Onemogućeno"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Uključeno",
        "action": "? Pomoć",
        "open": {
          "sos": "Otvori SOS / prisilu",
          "mqtt_manager": "Otvori MQTT upravitelj",
          "zones": "Otvori Zone",
          "modes": "Otvori Načine",
          "system": "Otvori Sustav",
          "devices": "Otvori Uređaje",
          "sensors": "Otvori Senzore",
          "alarm_card": "Otvori Alarmnu karticu",
          "esphome_manager": "Otvori ESPHome upravitelj",
          "notifications": "Otvori Obavijesti"
        },
        "close": "Zatvori pomoć",
        "related": "Povezane postavke",
        "currentSnapshot": "Sažetak trenutne konfiguracije",
        "readOnly": "Ovaj vodič je samo za čitanje. Njegovo otvaranje ne šalje niti odgađa izmjene konfiguracije.",
        "contents": "Sadržaj pomoći",
        "off": "Isključeno"
      },
      "users": {
        "snapshot": {
          "total": "Korisnici",
          "lockout": "Zaključavanje PIN-a",
          "enabled": "Omogućeni korisnici",
          "temporary": "Rasporedi privremenog pristupa"
        },
        "title": "Pomoć za korisnike",
        "sections": {
          "troubleshooting": {
            "title": "Rješavanje problema",
            "bullet1": "PIN odbijen: potvrdite ispravan PIN korisnika, prozor privremenog pristupa i trenutni status zaključavanja.",
            "bullet3": "Otisak prsta ili RFID nedostaje: potvrdite da su upravljani ESPHome uređaj i usluga upisa dostupni.",
            "body": "Kada je pristup odbijen, provjerite redom račun, raspored, ulogu, vjerodajnicu, čitač i stanje zaključavanja.",
            "bullet5": "Neočekivan pristup: prvo onemogućite korisnika, zatim pregledajte svaku vjerodajnicu i nedavnu aktivnost prije ponovnog omogućavanja bilo čega.",
            "bullet2": "Oznaka zanemarena: potvrdite da je upis dovršen, da je alias omogućen i da je podešeni čitač primio nezadržano skeniranje.",
            "bullet4": "Radnja odbijena nakon identifikacije: vjerodajnica je radila, ali uloga korisnika ili pravilo dopuštenih radnji nije dopustilo traženu radnju."
          },
          "testing": {
            "title": "Sigurno testiranje pristupa",
            "bullet1": "Potvrdite da je korisnik omogućen i da je status privremenog pristupa Aktivan ili Neograničen.",
            "bullet4": "Opozovite testnu vjerodajnicu nakon provjere kada nije namijenjena trajnoj uporabi.",
            "bullet2": "Naoružajte način testiranja niskog rizika, zatim provjerite može li očekivani korisnik razoružati kada to njegova uloga dopušta.",
            "bullet3": "Testirajte jednu vjerodajnicu odjednom i pregledajte aktivnost korisnika ili dijagnostiku za razriješeni identitet.",
            "warning": "Ne testirajte zaključavanje, prisilu ili SOS bez upozoravanja drugih osoba koje mogu primiti hitne obavijesti.",
            "body": "Testirajte nove korisnike i vjerodajnice dok je alarm razoružan i dostupna je druga metoda razoružavanja koju kontrolira administrator."
          },
          "roles": {
            "title": "Uloge i dozvole",
            "bullet2": "Korisnik: naoružava i razoružava kroz odobrene RUBISE kontrolne putove.",
            "body": "Uloge administratora, korisnika i gosta namjerno imaju različite ovlasti. Administratorski profili mogu promijeniti svaku postavku i otvoriti konfiguraciju iz aplikacije. Za svakodnevnu uporabu dodijelite profil korisnika.",
            "warning": "Odaberite najmanje moćnu ulogu koja i dalje podržava uobičajenu rutinu osobe.",
            "bullet1": "Administrator: naoružava, razoružava, mijenja PIN-ove i podešava zaštićene postavke vremena.",
            "bullet3": "Gost: samo naoružava. Gost ne može razoružati osim ako buduće izričito pravilo ne promijeni ulogu ili implementaciju.",
            "example": "Primjer: član kućanstva koji uobičajeno upravlja alarmom koristi Korisnika. Kratkotrajni posjetitelj koji treba samo osigurati objekt može koristiti Gosta."
          },
          "examples": {
            "title": "Uobičajeni obrasci postavljanja",
            "bullet3": "Kratak posjet: uloga Gosta s ograničenim prozorom privremenog pristupa.",
            "body": "Gradite pristup oko ljudi i odgovornosti, a ne oko uređaja.",
            "bullet1": "Glavni stanar: uloga Korisnik, jedinstven PIN i neobavezna osobna oznaka ili otisak prsta.",
            "bullet2": "Održavatelj sustava: uloga Administratora s jakim PIN-om koji se koristi samo za zaštićenu konfiguraciju.",
            "bullet4": "Izgubljena oznaka: opozovite ili izbrišite taj alias, zatim upišite zamjenu bez promjene PIN-a korisnika.",
            "example": "Kada se izgubi jedna vjerodajnica, uklonite samo tu vjerodajnicu osim ako sav pristup osobe treba prestati."
          },
          "temporary": {
            "title": "Privremeni i istječući pristup",
            "bullet2": "Vrijeme završetka je obavezno kada je privremeni pristup omogućen.",
            "bullet3": "Neobavezne obavijesti o početku, prije isteka i isteku koriste uobičajeno usmjeravanje obavijesti.",
            "bullet1": "Vremena se pohranjuju sigurno i prikazuju koristeći podešenu vremensku zonu Home Assistanta i format sata RUBISE-a.",
            "example": "Primjer: stvorite Gosta čiji pristup počinje prije planiranog posjeta i ističe nedugo nakon njega. Testirajte vjerodajnicu dok je prozor aktivan.",
            "body": "Privremeni pristup dodaje korisniku prozor početka i završetka bez stvaranja zasebnog mehanizma alarma. Prije prozora pristup je zakazan; tijekom njega vjerodajnice rade normalno; nakon njega autorizacija je odbijena."
          },
          "overview": {
            "title": "Kako rade korisnici i autorizacija",
            "bullet1": "Koristite jednog korisnika po osobi kako bi aktivnost i odluke o pristupu ostale razumljive.",
            "bullet3": "Promjene zaštićenih korisničkih postavki slijede postojeće pravilo Zaključavanja konfiguracije.",
            "bullet2": "Koristite opisne nazive, ali nikad ne stavljajte PIN ili sirovu vrijednost vjerodajnice u naziv ili oznaku.",
            "body2": "Onemogućavanje korisnika odbija svaku vjerodajnicu povezanu s tim korisnikom. Vjerodajnica nikad ne daje više dozvola nego što ih ima njezin vlasnik.",
            "body": "RUBISE korisnik predstavlja jednu osobu ili identitet pristupa. Uloga određuje koje su radnje alarma dopuštene, dok svaki PIN, oznaka, RFID vjerodajnica ili otisak prsta dokazuje koji korisnik traži radnju."
          },
          "lockout": {
            "title": "Zaključavanje PIN-a i neuspjeli pokušaji",
            "bullet3": "Odbijanje čitača vjerodajnica drži se odvojeno od evidencije neuspjeha PIN-a.",
            "bullet1": "Uspješna PIN autentifikacija poništava nakupljeno stanje eskalacije zaključavanja.",
            "bullet2": "Prazne ili nevaljane numeričke postavke se odbijaju umjesto da tiho zamijene spremljene vrijednosti.",
            "warning": "Ne onemogućavajte zaključavanje samo radi lakšeg testiranja. Koristite namjenskog testnog korisnika i potvrdite spremljeni PIN.",
            "body": "Zaključavanje PIN-a usporava ponovljene netočne pokušaje PIN-a. Nakon podešenog praga neuspjeha RUBISE blokira PIN autentifikaciju na početno trajanje; kasnija zaključavanja postaju dulja koristeći množitelj eskalacije."
          },
          "credentials": {
            "title": "PIN-ovi, oznake, RFID i otisci prstiju",
            "bullet2": "RFID i upis otiska prsta koriste odabrani upravljani ESPHome panel kada je podržano.",
            "warning": "Potvrdite čitač i korisnika prikazane u panelu upisa prije prihvaćanja nove vjerodajnice.",
            "bullet1": "Upis oznake zahtijeva očekivani čitač i odgovarajuća skeniranja provjere prije potvrde.",
            "bullet3": "Onemogućavanje ili opoziv jedne vjerodajnice ne onemogućuje automatski korisnika ni njegove druge vjerodajnice.",
            "bullet4": "Nepoznati čitači, nepoznate vjerodajnice i odbijena zadržana MQTT skeniranja ne računaju se kao neuspjeli pokušaji PIN-a.",
            "example": "Primjer: jedan korisnik može imati PIN za tipkovnicu i alias oznake za zidni čitač. Oboje se razrješavaju na iste dozvole i identitet aktivnosti korisnika.",
            "body": "PIN provjerava RUBISE i nikad se ne prikazuje nakon spremanja. Oznake i hardverske vjerodajnice pohranjuju se kao zaštićeni identiteti ili maskirani aliasi, a ne kao izložene sirove vrijednosti."
          }
        },
        "intro": "Razumijte uloge, PIN-ove, privremeni pristup i vjerodajnice koje identificiraju osobe u RUBISE Home Alarmu.",
        "safetyNote": "Vjerodajnice ovlašćuju radnje alarma. Odmah onemogućite račun ili vjerodajnicu kada pristup treba prestati; ne dijelite PIN-ove administratora."
      },
      "modes": {
        "title": "Pomoć za načine",
        "snapshot": {
          "zones": "Imenovane zone",
          "enabled": "Omogućeni načini",
          "sensors": "Poznati senzori",
          "total": "Podržani načini"
        },
        "sections": {
          "troubleshooting": {
            "title": "Rješavanje problema",
            "bullet3": "Pogrešna odgoda: pregledajte nadjačavanje po zoni prije odgode ulaza za cijeli način.",
            "bullet5": "Nova zona neočekivano aktivna: spremite izričitu postavku zone u svakom zahvaćenom načinu.",
            "body": "Kada se način ponaša neočekivano, usporedite slojeve senzora, zone, isključenja i vremena.",
            "bullet4": "Alarm se neočekivano poništio: provjerite je li omogućeno automatsko poništavanje okidanja i njegov istek.",
            "bullet1": "Način nedostaje: potvrdite da je omogućen; skriveni onemogućeni načini mogu biti isključeni i postavkama sučelja.",
            "bullet2": "Senzor nije okinuo: potvrdite da je senzor omogućen, nije samo za upozorenja, nije isključen i nalazi se u aktivnoj zoni."
          },
          "testing": {
            "title": "Sigurno testiranje načina",
            "bullet4": "Razoružajte tijekom odgode ulaza i potvrdite da ne slijedi nikakav događaj Okinut.",
            "bullet1": "Potvrdite da je način omogućen i zabilježite njegove odgode izlaza, ulaza i po zoni.",
            "warning": "Upozorite ukućane i onemogućite radnje sirene kada je potreban tihi test.",
            "body": "Koristite kontrolirani obilazak uz dostupne obavijesti i poznatu vjerodajnicu za razoružavanje.",
            "bullet2": "Naoružajte način i provjerite da odbrojavanje Naoružavanja završi prije nego se pojavi zaštićeno stanje.",
            "bullet3": "Aktivirajte po jedan senzor iz svake aktivne zone i potvrdite očekivano ponašanje Na čekanju ili Okinut.",
            "bullet5": "Pregledajte Povijest alarma i Povijest obavijesti radi zasebnih događaja životnog ciklusa odgode ulaza i okidanja."
          },
          "overview": {
            "title": "Što kontrolira način naoružavanja",
            "bullet1": "Onemogućeni načini ostaju podešeni, ali ne mogu započeti novi prijelaz naoružavanja.",
            "bullet3": "Alarm koji je već naoružan mora se razoružati prije nego se može odabrati drugi način.",
            "bullet2": "Nulta odgoda izlaza naoružava odmah; pozitivna odgoda prvo ulazi u stanje Naoružavanje.",
            "body2": "Stabilni tehnički ključ načina ne mijenja se kada prilagodite njegovu prikaznu oznaku, pa automatizacije i spremljene reference ostaju kompatibilne.",
            "body": "Način naoružavanja je spremljeno pravilo zaštite. Kontrolira je li način dostupan, njegovu prikaznu oznaku, koje zone sudjeluju, koji su senzori isključeni i kako se ponaša vrijeme izlaza, ulaza i okidanja."
          },
          "zones": {
            "title": "Zone i isključenja senzora",
            "bullet4": "Isključivanje senzora nadjačava njegovu aktivnu zonu za taj način.",
            "bullet3": "Onemogućavanje zone sprječava njezine senzore da okidaju taj način.",
            "bullet2": "Nedodijeljeno je prava skupina pravila za senzore koji nisu u imenovanoj zoni.",
            "bullet1": "Zona koja još nije pohranjena u starijoj konfiguraciji načina smatra se prema zadanim postavkama aktivnom.",
            "warning": "Nakon dodavanja, premještanja, preimenovanja ili brisanja zona otvorite svaki omogućeni način i provjerite članstvo u zonama i odgode.",
            "body": "Zone su široke skupine zaštite. Isključenja senzora su uske iznimke unutar jednog načina. Koristite zone za uobičajenu strukturu, a isključenja samo za namjerne razlike po senzoru."
          },
          "examples": {
            "title": "Primjeri načina i rubni slučajevi",
            "bullet3": "Noć: odabrani pokret u prizemlju isključen dok vanjski otvori ostaju aktivni.",
            "bullet1": "Kod kuće: ulaz i perimetar aktivni, unutarnji pokret neaktivan, vrata ulaza odgođena.",
            "bullet2": "Odsutan: ulaz, perimetar i unutrašnjost aktivni, uz dovoljno vremena izlaza za sigurno odlaženje.",
            "body": "Tretirajte svaki način kao neovisan kontrolni popis umjesto pretpostavke da jedan način nasljeđuje drugi.",
            "bullet4": "Otvoren senzor pri naoružavanju: uobičajena provjera naoružavanja može blokirati ili prijaviti stanje prema trenutnom pravilu.",
            "example": "Senzor premješten u novu zonu može postati aktivan u načinima u kojima ta zona još nema spremljenu postavku. Pregledajte način umjesto oslanjanja na staru dodjelu zone."
          },
          "evaluation": {
            "title": "Kako se procjenjuju događaji senzora",
            "bullet2": "Senzor naveden u isključenjima načina zanemaruje se za taj način.",
            "bullet1": "Upravljani senzor mora biti omogućen i prihvatljiv za okidanje alarma.",
            "bullet5": "Duplicirani ili kasniji događaj ne može zaobići kanonska pravila stanja alarma.",
            "bullet3": "Imenovana zona senzora, ili Nedodijeljeno kada je nema, mora biti aktivna u načinu.",
            "bullet4": "Primjenjuje se nadjačavanje vremena zone; inače se koriste vrsta okidanja načina i odgoda ulaza.",
            "body": "RUBISE procjenjuje događaj upravljanog senzora utvrđenim redoslijedom prije početka odgode ulaza ili okidanja.",
            "example": "Primjer: omogućeni senzor vrata u aktivnoj zoni Ulaz s prilagođenom odgodom zone od 30 sekundi ulazi u Na čekanju 30 sekundi, čak i ako je zadana vrijednost načina trenutna."
          },
          "settings": {
            "title": "Oznake, odgode i ponašanje okidanja",
            "bullet1": "Ponašanje trenutnog okidanja ne koristi upozorenje o ulazu za zahvaćenu zonu.",
            "bullet3": "S isključenim automatskim poništavanjem Okinut ostaje aktivan do ovlaštenog razoružavanja.",
            "bullet4": "Vrijeme po zoni može koristiti zadanu vrijednost načina, nametnuti trenutno ponašanje ili definirati prilagođenu odgodu.",
            "bullet2": "Ponašanje odgode ulaza započinje stanjem Na čekanju, zatim okida samo ako alarm nije razoružan na vrijeme.",
            "warning": "Kratka odgoda ulaza skraćuje vrijeme odgovora. Duga odgoda ostavlja više vremena prije nego se alarm potpuno okine.",
            "body": "Odgoda izlaza određuje koliko naoružavanje čeka. Odgoda ulaza određuje razdoblje upozorenja prije nego zaštićeni događaj postane okidanje. Istek okidanja primjenjuje se samo kada je omogućeno automatsko poništavanje okidanja."
          },
          "types": {
            "title": "Kod kuće, Odsutan, Noć, Odmor i Prilagođeno zaobilaženje",
            "bullet3": "Naoružaj – noć može se prilagoditi prostorima za spavanje i ponašanju ulaza tijekom noći.",
            "warning": "Nazivi načina samo su smjernica. Pregledajte aktivne zone prikazane na svakoj kartici načina.",
            "bullet4": "Naoružaj – odmor može koristiti strožu ili dugotrajniju zaštitu za prazno imanje.",
            "bullet1": "Naoružaj – kod kuće obično štiti ulaze i perimetarske senzore dok ljudi ostaju unutra.",
            "bullet5": "Naoružaj – prilagođeno zaobilaženje je dodatno izričito pravilo, a ne automatska privremena iznimka.",
            "bullet2": "Naoružaj – odsutan obično uključuje unutarnje senzore pokreta kao i ulaze i perimetarske senzore.",
            "body": "RUBISE podržava pet stabilnih načina: Naoružaj – kod kuće, Naoružaj – odsutan, Naoružaj – noć, Naoružaj – odmor i Naoružaj – prilagođeno zaobilaženje. Njihovi nazivi opisuju namjeravanu uporabu, ali stvarna zaštita dolazi iz vaše spremljene konfiguracije zona i vremena."
          }
        },
        "intro": "Saznajte kako svaki naoružani način odabire zone, odgode i iznimke senzora prije nego što alarm može okinuti.",
        "safetyNote": "Promjene načina utječu na buduće odluke o naoružavanju i okidanju. Testirajte promjene dok je sustav razoružan i provjerite svaki zaštićeni ulaz prije nego se oslonite na njih."
      },
      "zones": {
        "title": "Pomoć za Zone",
        "snapshot": {
          "named": "Imenovane zone",
          "empty": "Prazne zone",
          "assigned": "Dodijeljeni senzori",
          "unassigned": "Nedodijeljeni senzori"
        },
        "sections": {
          "overview": {
            "title": "Što zone rade",
            "bullet2": "Zona može biti prazna dok se uređaji planiraju ili zamjenjuju.",
            "bullet3": "Upozorenja senzora i izvori samo za upozorenja odvojeni su od uobičajene procjene okidanja zone.",
            "body2": "Nazivi zona namijenjeni su ljudima; RUBISE čuva stabilan interni ključ zone kada preimenujete postojeću zonu.",
            "bullet1": "Koristite zone koje odgovaraju ponašanju zaštite, kao što su Ulaz, Perimetar, Unutrašnjost ili kat ili područje.",
            "body": "Zona grupira upravljane alarmne senzore tako da svaki način može omogućiti skupinu i primijeniti jedno pravilo vremena. Senzor može pripadati u više imenovanih zona."
          },
          "troubleshooting": {
            "title": "Rješavanje problema",
            "bullet1": "Senzor nedostaje: potvrdite da postoji i da je omogućen u Senzorima prije dodjele.",
            "bullet5": "Nazivi koji izgledaju dupliciran: usporedite ID-ove upravljanih senzora u Senzorima prije promjene članstva.",
            "bullet3": "Izbrisana zona još utječe na sažetak načina: otvorite i spremite način kako biste uklonili ili zamijenili zastarjele reference vremena.",
            "bullet4": "Senzor okida iako se mislilo da nije zaštićen: pregledajte pravilo odredišne zone ili Nedodijeljeno i isključenja načina.",
            "bullet2": "Senzor se pojavljuje u nekoliko pravila: pregledajte sva njegova članstva u uobičajenim zonama i aktivne zone u trenutnom načinu.",
            "body": "Kada se senzor pojavi u pogrešnom pravilu, počnite s njegovim ID-om upravljanog senzora, pregledajte svaku uobičajenu zonu koja ga sadrži, zatim provjerite koje su od tih zona aktivne u načinu."
          },
          "unassigned": {
            "title": "Nedodijeljeni senzori",
            "bullet1": "Svaki način može neovisno štititi ili zanemariti Nedodijeljeno.",
            "bullet2": "Kad se imenovana zona izbriše, njezini senzori bez druge zone automatski prelaze u Nedodijeljeno.",
            "bullet3": "Novi senzori ostaju Nedodijeljeni dok ih namjerno ne smjestite u imenovanu zonu.",
            "warning": "Ne pretpostavljajte da se nedodijeljeni senzor zanemaruje. Zadano pravilo načina može štititi Nedodijeljeno.",
            "body": "Nedodijeljeno je izračunata skupina upravljanih senzora koji ne pripadaju nijednoj imenovanoj zoni. Nije pohranjena zona koja se može preimenovati ili izbrisati."
          },
          "testing": {
            "title": "Sigurno testirajte promjene zona",
            "bullet1": "Proširite svaku zonu i potvrdite da sadrži senzore koje očekujete.",
            "bullet3": "Otvorite svaki omogućeni način i potvrdite aktivne zone i odgode po zoni.",
            "bullet2": "Provjerite popis Nedodijeljeno za senzore premještene brisanjem ili nepotpunim uređivanjem.",
            "bullet4": "Naoružajte kontrolirani testni način i naoružajte jedan reprezentativni senzor po promijenjenoj zoni.",
            "bullet5": "Potvrdite očekivanu odgodu ulaza ili trenutno okidanje, zatim razoružajte ovlaštenom vjerodajnicom.",
            "body": "Nakon uređivanja zona provjerite dobiveno pravilo na stranicama Zone i Načini prije uobičajenog naoružavanja."
          },
          "membership": {
            "title": "Dodavanje, preimenovanje, premještanje i brisanje",
            "bullet3": "Brisanje uklanja imenovanu zonu. Senzori bez druge zone postaju Nedodijeljeni.",
            "bullet1": "Preimenovanje čuva postojeći interni ključ zone i članstvo senzora.",
            "bullet4": "Brisanje zone ne briše njezine senzore ni povijest njihove aktivnosti.",
            "bullet2": "Premještanje senzora mijenja koje se pravilo zone i odgoda po zoni primjenjuju na buduće događaje.",
            "warning": "Trenutno brisanje ne prepisuje automatski svaku spremljenu referencu odgode načina. Nakon brisanja pregledajte i spremite zahvaćene načine.",
            "body": "Dodavanjem ili uređivanjem zone određujete koje senzore sadrži. Odabrani senzori ostaju i u drugim imenovanim zonama kojima pripadaju."
          },
          "modeImpact": {
            "title": "Kako promjene zona utječu na načine",
            "bullet3": "Preimenovana zona zadržava svoje pravilo jer se interni ključ nije promijenio.",
            "bullet2": "Novostvorena zona bez izričite starije postavke načina smatra se aktivnom.",
            "bullet4": "Izbrisana zona nestaje iz sučelja Zona; njezini senzori bez druge zone slijede pravilo Nedodijeljeno.",
            "bullet1": "Senzor premješten u drugu zonu odmah slijedi pravilo načina odredišne zone.",
            "example": "Primjer: premještanje unutarnjeg senzora pokreta u Ulaz može mu dati odgodu ulaza u načinu Odsutan ako Ulaz ima odgođeno nadjačavanje.",
            "body": "Načini pohranjuju izbore aktivnih zona i neobavezne odgode prema stabilnom ključu zone. Promjena članstva stoga može promijeniti zaštitu bez promjene same kartice načina."
          },
          "behavior": {
            "title": "Uvijek uključeno i potvrda drugim senzorom",
            "body": "Svaka zona ima dva neobavezna ponašanja pod Ponašanje zone u dijalogu zone.",
            "bullet1": "Uvijek uključeno (24 sata): senzori zone odmah okidaju alarm u svakom stanju, uključujući Razoružano i tijekom odgoda izlaza ili ulaza. Nijedan način, iznimka ni zaobilaženje otvorenog senzora ne može ih utišati.",
            "bullet2": "Koristite Uvijek uključeno za senzore plina, vode ili sabotaže koji moraju oglasiti sirenu. Bez toga ti senzori šalju samo svoje Upozorenje senzora dok je alarm razoružan.",
            "bullet3": "Treba drugi senzor: jedno okidanje ne okida alarm. Drugi senzor u istoj zoni također se mora aktivirati unutar prozora (10 do 600 sekundi). Nepotvrđeno okidanje samo se bilježi u povijesti.",
            "bullet4": "Potvrda treba najmanje dva senzora i ne može se kombinirati s Uvijek uključeno. Senzor koji je također u zoni bez potvrde i dalje okida sam.",
            "warning": "Zona Uvijek uključeno oglašava se danju i noću, uključujući dok ste kod kuće i razoružani. Jedan kontakt vrata u zoni potvrde nikad sam ne okida alarm."
          },
          "examples": {
            "title": "Praktični rasporedi i rubni slučajevi",
            "bullet1": "Ulaz: vrata za uobičajeni dolazak, često s odgodom ulaza.",
            "bullet2": "Perimetar: prozori i vanjski otvori koji mogu okidati trenutno.",
            "bullet3": "Unutrašnjost: senzori pokreta koji su obično aktivni u načinu Odsutan i neaktivni u načinu Kod kuće.",
            "bullet4": "Nedodijeljeno: privremeno odlagalište koje se ipak mora pregledati u svakom načinu.",
            "body": "Radije koristite mali broj zona usmjerenih na ponašanje nego mnogo prostorija s istim pravilima.",
            "example": "Ako jedan prozor treba drugačije ponašanje od ostatka Perimetra, koristite isključenje senzora u načinu ili zasebnu zonu samo kada je razlika namjerna i održavana."
          }
        },
        "intro": "Organizirajte upravljane senzore u imenovane skupine zaštite i razumijte kako promjene zona utječu na naoružane načine.",
        "safetyNote": "Zone organiziraju odluke alarma; ne zamjenjuju omogućavanje senzora, isključenja načina ni vrijeme po načinu.",
        "modeReviewWarning": "Važno: nakon svake promjene članstva, preimenovanja ili brisanja zone pregledajte svaki omogućeni način. Pravilo nove ili nedodijeljene zone može biti prema zadanim postavkama aktivno, a reference vremena izbrisane zone mogu ostati u spremljenim podacima načina dok se način ne ažurira."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Informacija",
          "warning": "Upozorenje",
          "critical": "Kritično",
          "emergency": "Hitno"
        },
        "snapshot": {
          "total": "Pravila",
          "enabled": "Omogućena pravila",
          "recent": "Nedavna upozorenja",
          "disabled": "Onemogućena pravila",
          "scheduled": "Zakazana pravila",
          "severity": "Zadana ozbiljnost"
        },
        "related": {
          "rules": "Otvori Pravila",
          "zones": "Otvori Zone",
          "sensors": "Otvori Senzore",
          "recent": "Otvori Nedavna upozorenja",
          "notifications": "Otvori Obavijesti",
          "history": "Otvori Povijest obavijesti",
          "settings": "Otvori postavke Upozorenja senzora",
          "messageEditor": "Otvori Uređivač poruka"
        },
        "sections": {
          "tutorials": {
            "title": "12. Vodiči",
            "bullet1": "Potvrdite da se Test pojavljuje u Povijesti obavijesti.",
            "bullet3": "Ponovite unutar stanke i provjerite da se drugo upozorenje ne šalje.",
            "bullet4": "Koristite kratak privremeni prozor rasporeda za provjeru ponašanja unutar i izvan njega.",
            "bullet2": "Potvrdite da se prava aktivacija pojavljuje i u Povijesti obavijesti i u Nedavnim upozorenjima.",
            "example": "Za kontakt poštanskog sandučića odaberite izvor kontakta, ozbiljnost Informacija, Uvijek, jedan osobni uređaj i isključeno čišćenje obavijesti.",
            "body": "Počnite s jednim izvorom niskog rizika i jednim poznatim uređajem. Spremite pravilo Informacija s uvijek aktivnim rasporedom i kratkom stankom, koristite Test, zatim izvedite jedno pravo naoružavanje dok je alarm razoružan."
          },
          "edgeCases": {
            "title": "14. Rubni slučajevi",
            "bullet1": "Onemogućeni ili nedostupni izvori ne proizvode upozorenje niti mijenjaju stanje alarma.",
            "bullet2": "Promjene članstva u zoni stupaju na snagu tijekom izvođenja; prazne ili izbrisane zone ne mogu okinuti.",
            "bullet3": "Izbrisani cilj ili prazna skupina mogu ne ostaviti nijedno omogućeno odredište, pa se slanje ne tvrdi.",
            "warning": "Naoružani alarm može neovisno obraditi isti izvor kroz svoje uobičajeno pravilo načina.",
            "bullet4": "Neuspjeh obavijesti nikad ne mijenja stanje alarma, a ostali razriješeni uređaji i dalje se pokušavaju redom.",
            "bullet5": "Pravila, postavke, Nedavna upozorenja i vremenske oznake stanke pohranjuju se u pohrani Upozorenja senzora; čišćenje zadržavanja i dalje se primjenjuje.",
            "body": "Upravljani događaji procjenjuju se kao aktivnost; izričiti neaktivni događaji i neaktivna stanja se zanemaruju. Binarni senzori Home Assistanta okidaju samo na pravi prijelaz iz neaktivne vrijednosti u podešenu aktivnu vrijednost, a ne neprekidno dok su aktivni."
          },
          "events": {
            "title": "11. Događaji Home Assistanta",
            "warning": "Izbjegavajte petlje automatizacije koje opetovano mijenjaju isti izvor. Dodajte uvjete i prikladnu stanku.",
            "bullet2": "Namijenjen je naprednim automatizacijama Home Assistanta. Za pokretanje radnji iz samog RUBISE-a povežite pravilo s Reakcijom alarma; Upozorenja senzora ne pokreću nikakve druge radnje.",
            "bullet1": "Događaj sadrži pročišćene metapodatke pravila, izvora, senzora, zone, ozbiljnosti, rasporeda i cilja gdje su dostupni.",
            "body": "Kada su omogućeni globalno objavljivanje događaja i opcija događaja pravila, RUBISE pokreće rubise_home_alarm_sensor_alert nakon bilježenja prihvatljivog upozorenja."
          },
          "uses": {
            "title": "13. Uobičajene uporabe",
            "bullet4": "Vrata dvorišta: kontakt, Uvijek, stanka 30 sekundi.",
            "bullet3": "Ormarić s lijekovima: kontakt, Uvijek, uređaj njegovatelja, Upozorenje.",
            "bullet1": "Stražnja šupa: pokret, Uvijek, uređaj vlasnika, Upozorenje, stanka 5 minuta.",
            "bullet2": "Odvojena garaža: zona, 22:00-07:00, sigurnosna skupina, Upozorenje, stanka 2 minute.",
            "bullet5": "Vrata škrinje: predložak binarnog senzora koji se aktivira tek nakon željenog trajanja otvorenosti.",
            "body": "Odaberite ozbiljnost i stanku koje odgovaraju cijeni ponovljene aktivnosti, a ne važnosti naziva prostorije."
          },
          "recent": {
            "title": "9. Nedavna upozorenja",
            "bullet1": "To nije Povijest alarma, Povijest obavijesti niti trajna pohrana revizije.",
            "bullet2": "Dani zadržavanja i najveći broj unosa kontroliraju se u Postavkama i automatski se čiste.",
            "bullet3": "Očisti Nedavna upozorenja uklanja samo ovaj tok, a ne pravila, senzore, vremenske oznake stanke, Povijest alarma ni Povijest obavijesti.",
            "body": "Nedavna upozorenja su kratak tok izvođenja stvarnih okidanja Upozorenja senzora koja su prošla podudaranje izvora, raspored, stanku i razrješavanje ciljeva. Može prikazati pravilo, izvor, zonu, ozbiljnost, sažetak odredišta i vrijeme."
          },
          "testing": {
            "title": "15. Sigurno testiranje",
            "bullet1": "Koristite jedan testni uređaj i ozbiljnost Informacija ili Upozorenje.",
            "bullet4": "Testirajte noćni raspored blizu njegovog početka, ponoći i kraja.",
            "bullet3": "Ponovite unutar i nakon stanke da provjerite granice potiskivanja.",
            "bullet2": "Dok je razoružano, naoružajte izvor i potvrdite da glavni alarm ostaje Razoružano.",
            "bullet5": "Međudjelovanje s naoružanim alarmom testirajte tek nakon pregleda sirena, eskalacija, reakcija i pouzdane metode razoružavanja.",
            "warning": "Upozorite ljude koji mogu primiti sigurnosne obavijesti prije testiranja ponašanja Kritično, Hitno ili naoružanog alarma.",
            "body": "Prvo testirajte usmjeravanje, zatim pravu aktivaciju, stanku, raspored i na kraju međudjelovanje s alarmom u kontroliranom okruženju."
          },
          "creating": {
            "title": "4. Stvaranje pravila",
            "bullet2": "Odaberite ozbiljnost Informacija, Upozorenje, Kritično ili Hitno.",
            "bullet1": "Odaberite jedan ili više omogućenih uređaja za obavijesti ili skupina.",
            "bullet3": "Odaberite Uvijek, Zakazano ili Onemogućeno i podesite stanku.",
            "bullet4": "Neobavezne kontrole uključuju događaj Home Assistanta i smještaj samo za upozorenja gdje ga vrsta izvora podržava.",
            "bullet5": "Spremite, zatim koristite Test za provjeru usmjeravanja i prikaza poruke bez simuliranja promjene stanja senzora.",
            "example": "Jasan naziv poput Aktivnost stražnje šupe lakše je dijagnosticirati od modela uređaja ili internog ID-a entiteta.",
            "body": "Otvorite Pravila, odaberite Dodaj pravilo upozorenja, dajte mu naziv prema svrsi, zatim odaberite Upravljani senzor, Binarni senzor Home Assistanta ili Zona i odaberite točne izvore."
          },
          "troubleshooting": {
            "title": "16. Rješavanje problema",
            "bullet4": "Pogrešno vrijeme: provjerite vremensku zonu Home Assistanta, njegovu postavku 12/24 sata i dan početka noćnog prozora.",
            "bullet5": "Pravilo zone je prestalo: potvrdite da zona još postoji i sadrži omogućene senzore.",
            "bullet2": "Nema Nedavnog unosa: događaj nije prošao podudaranje, raspored, stanku ili razrješavanje cilja.",
            "bullet6": "HA događaj nedostaje: omogućite i globalne događaje Upozorenja senzora i opciju događaja pravila.",
            "bullet1": "Nedavni unos postoji, ali nema obavijesti na telefonu: pregledajte Povijest obavijesti i ponašanje isporuke uređaja.",
            "bullet3": "Previše upozorenja: produljite stanku, suzite raspored ili koristite predložak binarnog senzora koji uzima u obzir trajanje.",
            "body": "Ako Test radi, a prava aktivnost ne, redom provjerite globalno omogućavanje, pravilo, prijelaz stanja izvora, raspored, stanku, omogućenost izvora, trenutno članstvo u zoni i dostupnost cilja."
          },
          "alertOnly": {
            "title": "8. Senzori samo za upozorenja",
            "bullet3": "Premještanje senzora mijenja njegovo uobičajeno ponašanje načina i zone.",
            "bullet1": "Samo upozorenja je izbor organizacije senzora, a ne sklopka obavijesti.",
            "warning": "Pregledajte Načine i članstvo u zonama prije potvrde premještanja u samo upozorenja.",
            "bullet2": "Ne vrijedi za pravila binarnih senzora Home Assistanta niti izravno za pravila zona.",
            "body": "Podržana pravila upravljanih senzora mogu premjestiti senzore u namjensko područje samo za upozorenja. Senzor ostaje omogućen za Upozorenja senzora, ali ne okida glavni alarm kroz tu dodjelu zone."
          },
          "targets": {
            "title": "5. Ciljevi i ozbiljnost",
            "bullet1": "Informacija je prikladna za rutinsku aktivnost.",
            "bullet2": "Upozorenje je za aktivnost koja treba pažnju.",
            "bullet3": "Kritično i Hitno mogu odabrati jače ponašanje uređaja i treba ih koristiti namjerno.",
            "bullet4": "Povijest obavijesti bilježi stvarne pokušaje isporuke po uređaju; Nedavna upozorenja su samo tok okidanja Upozorenja senzora.",
            "warning": "Rutinski pokret s ozbiljnošću Kritično ili Hitno može proizvesti ponašanje zvuka ili nadjačavanja glasnoće podešeno za taj uređaj.",
            "body": "Pravilo razrješava odabrane skupine i uređaje na trenutno omogućene uređaje za obavijesti. Skupine koriste svoje trenutno članstvo. Ako se nijedno omogućeno odredište ne razriješi, RUBISE ne šalje niti stvara uspješno okidanje Nedavnih upozorenja."
          },
          "overview": {
            "title": "1. Što rade Upozorenja senzora",
            "bullet1": "Ne naoružavaju i ne razoružavaju alarm.",
            "bullet2": "Ne ulaze u odgodu ulaza niti u Okinut.",
            "bullet3": "Ne aktiviraju sirene, reakcije alarma ni Recepte.",
            "bullet4": "Postavke isporuke uređaja za obavijesti i ponašanje Uređivača poruka i dalje se primjenjuju.",
            "body2": "Nakon pokušaja pravog slanja RUBISE pohranjuje pročišćen unos Nedavnih upozorenja i može pokrenuti neobavezni događaj Home Assistanta.",
            "example": "Koristite Upozorenja senzora za šupu, vrata dvorišta, poštanski sandučić, ormar, vrata škrinje, radionicu, spremište ili drugu aktivnost koju vrijedi znati bez tretiranja kao provale.",
            "body": "Upozorenja senzora obavještavaju vas kada odabrani binarni izvori aktivnosti postanu aktivni, čak i dok je RUBISE Home Alarm razoružan. Odgovarajuće pravilo provjerava svoj raspored, stanku po izvoru i omogućene ciljeve obavijesti prije slanja."
          },
          "sources": {
            "title": "3. Izvori i vrste pravila",
            "bullet2": "Pravila zona pohranjuju ID-ove zona i razrješavaju trenutno članstvo tijekom izvođenja.",
            "bullet3": "Premještanje senzora u odabranu zonu ili iz nje mijenja što njezino pravilo zone prati.",
            "bullet4": "Prazna, izbrisana ili nevaljana zona ne može proizvesti upozorenje i zahtijeva pregled konfiguracije.",
            "bullet1": "Numerički entiteti se ne prate izravno; prvo stvorite binarni senzor praga ili predloška u Home Assistantu.",
            "example": "Temperatura škrinje iznad granice: numerički senzor -> binarni senzor praga Home Assistanta -> pravilo Upozorenja senzora.",
            "body": "Pravila upravljanih senzora prate izvore pod upravljanjem RUBISE-a, uključujući podržane RF Bridge, MQTT, ESPHome, Home Assistant i prilagođene senzore. Pravila binarnih senzora Home Assistanta prate odabrane entitete binary_sensor. Pravila zona prate trenutne članove odabranih RUBISE zona."
          },
          "settings": {
            "title": "10. Postavke Upozorenja senzora",
            "bullet2": "Zadane vrijednosti popunjavaju nove ili nepotpune vrijednosti pravila; ne mijenjaju glavne načine alarma.",
            "bullet3": "Ove postavke ne mijenjaju odgodu ulaza, podsjetnike o okidanju, sirene niti pravila obavijesti alarma.",
            "bullet1": "Ciljevi, ozbiljnost, stanka, raspored i postavke događaja specifični za pravilo imaju prednost gdje su pohranjeni.",
            "body": "Postavke sadrže zadane vrijednosti Upozorenja senzora i ograničenja toka izvođenja: zadanu skupinu, ozbiljnost, stanku, automatsko vrijeme Home Assistanta, pravilo događaja Home Assistanta te zadržavanje i najveći broj unosa Nedavnih upozorenja."
          },
          "schedules": {
            "title": "6. Rasporedi i vremenski prozori",
            "example": "Odvojena garaža: radnim danima 22:00-06:00 i vikendom 23:00-08:00.",
            "bullet1": "Više prozora može pokriti različita razdoblja radnim danima i vikendom.",
            "bullet3": "Promjene ljetnog računanja vremena slijede podatke o vremenskoj zoni koje daje Home Assistant.",
            "bullet2": "Trenutna vremenska zona Home Assistanta koristi se automatski; nevaljana vremenska zona platforme sigurno se vraća na UTC tijekom izvođenja.",
            "body2": "Noćni prozor poput ponedjeljka 22:00 do 06:00 počinje u ponedjeljak navečer i nastavlja se u utorak ujutro. Odabrani dan je dan početka.",
            "body": "Uvijek dopušta aktivnost u bilo koje vrijeme. Zakazano dopušta aktivnost samo unutar jednog od spremljenih prozora. Onemogućeno zadržava pravilo, ali mu nikad ne dopušta okidanje."
          },
          "limits": {
            "title": "17. Ograničenja i automatizacije Home Assistanta",
            "bullet2": "Za proizvoljne usluge, skripte, ponovne pokušaje, grananje ili upravljanje uređajima koristite automatizacije Home Assistanta.",
            "bullet3": "Za stanje provale, odgodu ulaza, sirene, reakcije, podsjetnike i eskalaciju koristite glavni alarm.",
            "bullet1": "Za numeričke vrijednosti, trajanja ili složene uvjete koristite binarni senzor praga ili predloška Home Assistanta.",
            "bullet4": "Upozorenja senzora ostavite za sažetu svjesnost o aktivnosti s predvidljivim rasporedima, stankama, ciljevima i ozbiljnošću.",
            "body": "Upozorenja senzora namjerno prate binarnu aktivnost i pružaju usmjeravanje samo s obavijestima. Nisu opći mehanizam automatizacije."
          },
          "cooldown": {
            "title": "7. Stanka i ponovljena aktivnost",
            "bullet4": "Čišćenje Nedavnih upozorenja ne poništava vremenske oznake stanke pravila.",
            "bullet1": "Aktivnost unutar stanke se odbacuje, a ne stavlja u red za kasniju isporuku.",
            "bullet2": "Aktivacija je prihvatljiva kada je proteklo vrijeme jednako ili veće od stanke.",
            "bullet3": "Vremenske oznake stanke ažuriraju se nakon što se odredišta razriješe i pokušaji obavijesti dovrše.",
            "example": "sa stankom od 60 sekundi aktivnost u 12:00:20 potisnuta je nakon upozorenja u 12:00:00; aktivnost u 12:01:00 može biti prihvatljiva.",
            "body": "Stanka se provjerava po pravilu i po izvoru okidanja. U pravilu zone stanka jednog senzora automatski ne potiskuje drugi senzor u istoj zoni."
          },
          "comparison": {
            "title": "2. Upozorenja senzora naspram glavnog alarma",
            "bullet1": "Isti fizički senzor može sudjelovati u oba sustava.",
            "bullet2": "Upozorenje senzora nikad ne potiskuje uobičajeno okidanje alarma kada je taj senzor prihvatljiv u naoružanom načinu.",
            "bullet3": "Dodavanje senzora u svaki način čini ga detekcijom provale; dodavanje pravila upozorenja samo prijavljuje prihvatljivu aktivnost.",
            "warning": "Kada testirate senzor koji pripada i aktivnoj alarmnoj zoni, očekujte oba ishoda i planirajte sirene, eskalacije i obavijesti alarma.",
            "body": "Glavni alarm štiti aktivne zone prema trenutnom naoružanom načinu i može ući u odgodu ulaza ili Okinut. Upozorenja senzora su neovisna pravila samo s obavijestima s vlastitim izvorima, rasporedom, ciljevima, ozbiljnošću i stankom."
          }
        },
        "title": "Pomoć za Upozorenja senzora",
        "openAria": "Otvori pomoć za Upozorenja senzora",
        "intro": "Saznajte kako radi nadzor senzora i zona samo s obavijestima bez promjene glavnog stanja alarma.",
        "safetyNote": "Upozorenja senzora mogu obavijestiti dok je alarm razoružan, ali nikad ne naoružavaju, ne razoružavaju, ne pokreću odgodu ulaza, ne okidaju sirene niti pokreću reakcije alarma."
      },
      "sosDuress": {
        "title": "Pomoć za SOS / prisilu",
        "intro": "Razumijte profile hitnih slučajeva, PIN-ove, događaje, obavijesti, kontrole Pametne kartice alarma, hardverske izvore i sigurno testiranje.",
        "openAria": "Otvori pomoć za SOS i prisilu",
        "safetyNote": "SOS i prisila mogu kontaktirati pouzdane osobe, stvoriti trajne događaje hitnog slučaja ili okinuti uobičajeni alarm. Pregledajte svako ponašanje i cilj isporuke prije nego se itko osloni na njih.",
        "snapshot": {
          "enabled": "Tijek rada hitnog slučaja",
          "incident": "Trenutni događaj",
          "targets": "Izravne rute",
          "sources": "Omogućeni izvori",
          "repeat": "Pravilo ponavljanja",
          "escalation": "Eskalacija"
        },
        "related": {
          "devices": "Otvori Uređaje za obavijesti",
          "messageEditor": "Otvori Uređivač poruka",
          "history": "Otvori Povijest obavijesti",
          "alarmCard": "Otvori postavke Alarmne kartice",
          "esphome": "Otvori ESPHome upravitelj",
          "users": "Otvori Korisnike i vjerodajnice",
          "system": "Otvori postavke Sustava",
          "alarmHistory": "Otvori Povijest alarma"
        },
        "sections": {
          "overview": {
            "title": "1. Što je SOS / prisila",
            "body": "SOS / prisila je RUBISE-ov tijek rada samo za hitne slučajeve. Stvara zaseban, trajan događaj s profilom hitnog slučaja, ponašanjem, izvorom, rutom obavijesti i životnim ciklusom događaja.",
            "body2": "Može ostati neovisan o uobičajenom alarmu ili namjerno ući u uobičajeni put Okinut. Odabrano ponašanje određuje koji se učinak događa.",
            "bullet1": "Prisila je namijenjena prikrivenim situacijama prisilnog razoružavanja.",
            "bullet2": "SOS je namijenjen izričitim situacijama panike ili pomoći odmah.",
            "bullet3": "Aktivan događaj ostaje zasebno pregledljiv čak i kada uobičajeni alarm izgleda mirno ili kasnije promijeni stanje.",
            "example": "Namjenski gumb panike može stvoriti vidljiv SOS događaj, dok PIN prisile može stvoriti prikriven događaj tijekom naizgled uobičajenog razoružavanja."
          },
          "separation": {
            "title": "2. Zašto je odvojen od alarma",
            "body": "Uobičajeno stanje alarma odgovara je li objekt Razoružano, Naoružavanje, Na čekanju, Naoružano ili Okinut. Događaj hitnog slučaja odgovara je li netko prijavio SOS ili prisilu i jesu li ga djelatnici potvrdili ili zatvorili.",
            "bullet1": "Samo događaj može obavijestiti i revidirati bez promjene stanja alarma.",
            "bullet2": "Tiha prisila može primijeniti svoj prikriveni učinak dok događaj ostaje aktivan.",
            "bullet3": "Okini alarm namjerno stvara i događaj hitnog slučaja i uobičajeno okidanje alarma.",
            "warning": "Ne tretirajte miran ili Razoružano prikaz alarma kao dokaz da ne postoji događaj prisile."
          },
          "comparison": {
            "title": "3. Prisila naspram SOS-a",
            "body": "Profil izražava značenje aktivacije. Prisila daje prednost diskreciji; SOS daje prednost vidljivom odgovoru na hitni slučaj. Oba profila mogu se upariti s kompatibilnim ponašanjem, ali uparivanje treba odgovarati stvarnom slučaju uporabe.",
            "bullet1": "Profil prisile: prisilna interakcija, prikriveno izvješćivanje, pouzdani primatelji, prema zadanim postavkama diskretno sučelje.",
            "bullet2": "Profil SOS-a: izričita panika, vidljiv događaj, obavijesti o hitnom slučaju, neobavezno okidanje alarma.",
            "bullet3": "Koristite različite PIN-ove i jasno označene hardverske izvore za ta dva profila.",
            "warning": "Ne podešavajte prikriveni tijek rada Prisile tako da emitira vidljive pokazatelje koji bi nekoga mogli dovesti u veću opasnost."
          },
          "behaviors": {
            "title": "4. Načini ponašanja",
            "body": "Svaka aktivacija koristi jedan od četiri načina ponašanja u vlasništvu pozadinskog sustava.",
            "bullet1": "Tiha prisila: stvara prikriven događaj, šalje pouzdane obavijesti i primjenjuje podešeni učinak koji djeluje mirno.",
            "bullet2": "Glasna panika: stvara vidljiv događaj hitnog slučaja i može se upariti sa sirenama ili radnjama hitnog slučaja.",
            "bullet3": "Samo događaj: stvara i obavještava o događaju bez promjene uobičajenog stanja alarma.",
            "bullet4": "Okini alarm: stvara događaj i ulazi u uobičajeni cjevovod okidanja alarma, uključujući njegove reakcije i obavijesti alarma.",
            "warning": "Okini alarm može proizvesti i obavijesti SOS / prisile i redovne obavijesti Alarm se oglasio. Testirajte oba puta."
          },
          "pins": {
            "title": "5. PIN-ovi, zadane vrijednosti i zaključavanje",
            "body": "Aktivacija prisile, aktivacija SOS-a i upravljanje događajem koriste zasebne postavke PIN-a. Sirove vrijednosti PIN-a ovaj vodič nikad ne prikazuje, API-ji konfiguracije ih ne vraćaju, a ne uključuju se ni u obavijesti i događaje.",
            "bullet1": "Isporučeni PIN prisile je 000000. Promijenite ga prije prave uporabe; podrška za PIN prisile u zadanoj konfiguraciji počinje omogućena.",
            "bullet2": "Isporučeni SOS PIN je 111111. Podrška za SOS PIN počinje onemogućena.",
            "bullet3": "Isporučeni PIN za upravljanje događajem je 222222. Upravljanje događajem počinje onemogućeno i ne može aktivirati SOS.",
            "bullet4": "Zadani PIN-ovi hitnih slučajeva zahtijevaju izričitu potvrdu testiranja kada se zadrže.",
            "bullet5": "Aktivacija hitnog slučaja može biti dopuštena tijekom uobičajenog zaključavanja PIN-a prema pravilu. Pristup upravljanju događajem tijekom zaključavanja zasebna je postavka i prema zadanim postavkama je isključena.",
            "bullet6": "Promjene konfiguracije i zatvaranje zaštićeno administratorom i dalje slijede Zaključavanje konfiguracije i autorizaciju pozadinskog sustava.",
            "warning": "Nikad ne koristite ponovno uobičajeni PIN korisnika, PIN prisile, SOS PIN ni PIN za upravljanje događajem."
          },
          "lifecycle": {
            "title": "6. Životni ciklus događaja",
            "body": "Događaj prolazi stanja Aktivan, Potvrđen i Zatvoren. Ta su stanja neovisna o uobičajenom stanju alarma.",
            "bullet1": "Aktivan: hitni slučaj ostaje neriješen i ponavljanja ili eskalacija mogu se nastaviti.",
            "bullet2": "Potvrđen: ovlaštena osoba bilježi da je događaj viđen; događaj nije riješen.",
            "bullet3": "Zatvoren: događaj je riješen, ponovljene obavijesti prestaju i osoba koja ga je riješila sigurno se bilježi.",
            "bullet4": "Ponovljena aktivacija dok je događaj aktivan ažurira aktivni događaj umjesto stvaranja nepovezanog uobičajenog stanja alarma.",
            "bullet5": "Popis nedavnih događaja je površina za pregled; revizija i povijest alarma ostaju trajne površine dokaza.",
            "warning": "Potvrđen ne znači siguran i ne znači automatski Zatvoren."
          },
          "notifications": {
            "title": "7. Obavijesti, ponavljanja i eskalacija",
            "body": "SOS / prisila koristi uobičajeni mehanizam obavijesti, uključujući jezik po uređaju, ponašanje ozbiljnosti, ponašanje isporuke, izravne uređaje, skupine, predloške Uređivača poruka i Povijest obavijesti.",
            "bullet1": "Ponavljanje se može onemogućiti, nastaviti do potvrde primitka ili nastaviti do zatvaranja.",
            "bullet2": "Zadani interval ponavljanja je pet minuta; provjera tijekom izvođenja nameće najmanje 30 sekundi.",
            "bullet3": "Potvrda primitka zaustavlja podsjetnike kada je to pravilo omogućeno. Zatvaranje uvijek zaustavlja ponavljanja aktivnog događaja.",
            "bullet4": "Eskalacija je neobavezna i prema zadanim postavkama onemogućena. Pokreće se samo dok događaj ostaje neriješen nakon podešene odgode.",
            "bullet5": "Potvrda primitka zaustavlja eskalaciju samo kada pravilo eskalacije to izričito kaže; zatvaranje je zaustavlja.",
            "bullet6": "Povijest obavijesti bilježi pokušaje po uređaju kao Prihvaćeno, Neuspjelo, Preskočeno, Na čekanju ili Prekinuto bez tvrdnje da je čovjek primio poruku.",
            "warning": "Odaberite samo pouzdane primatelje. Poruke hitnog slučaja mogu otkriti da se dogodio događaj ili prikriveni događaj prisile."
          },
          "incidentControl": {
            "title": "8. Potvrda primitka i zatvaranje",
            "body": "Kontrole panela i Pametne kartice alarma koriste zastavice autorizacije pozadinskog sustava. Ovisno o pravilu, operacija može biti dostupna izravno, zahtijevati PIN za upravljanje događajem ili zahtijevati PIN administratora.",
            "bullet1": "Potvrda primitka bilježi da je netko vidio događaj i može zaustaviti podsjetnike kada je tako podešeno.",
            "bullet2": "Zatvaranje rješava događaj, zaustavlja ponovljene obavijesti i bilježi tko ga je riješio.",
            "bullet3": "Zahtijevaj administratora za zatvaranje prema zadanim je postavkama omogućeno.",
            "bullet4": "Neobavezni PIN za upravljanje događajem može se podesiti za potvrdu primitka, zatvaranje ili potvrdu primitka pa zatvaranje.",
            "bullet5": "Unos PIN-a za upravljanje događajem radi samo dok je SOS / prisila događaj aktivan i sam ne okida SOS.",
            "warning": "Ne zatvarajte događaj samo radi utišavanja obavijesti. Prvo potvrdite da je hitni slučaj riješen."
          },
          "sources": {
            "title": "9. Izvori hitnih slučajeva",
            "body": "Namjenski zapisi izvora mogu označiti upravljani senzor ili hardverski signal kao Prisilu ili SOS i odabrati njegovo ponašanje. Izvore mogu hraniti podržani putovi RF Bridgea, MQTT-a, Home Assistanta, ESPHomea ili upravljanih senzora.",
            "bullet1": "Samo hitni slučaj isključuje izvor iz uobičajenog sudjelovanja u alarmu.",
            "bullet2": "Također alarmni senzor omogućuje da izvor ostane prihvatljiv za uobičajenu procjenu načina kao i za aktivaciju hitnog slučaja.",
            "bullet3": "Onemogućeni, nedostajući, nepoznati ili nevaljani izvori ne dobivaju ovlast hitnog slučaja.",
            "bullet4": "Zadržano MQTT skeniranje ili nepoznata vjerodajnica odbija se vlastitim sigurnosnim putem i ne postaje pokušaj PIN-a hitnog slučaja.",
            "warning": "Koristite Samo hitni slučaj za namjenske ulaze panike ili prikrivene ulaze osim ako je uobičajeno ponašanje provale namjerno potrebno."
          },
          "smartCard": {
            "title": "10. Postavljanje Pametne kartice alarma",
            "body": "Postavke Alarmne kartice kontroliraju vidljivost događaja, neobavezne radnje, vidljivi gumb SOS-a s držanjem i skrivene geste. To su kontrole prikaza i unosa; pozadinski sustav i dalje provjerava svaki zahtjev.",
            "bullet1": "Vidljivi SOS događaji su prema zadanim postavkama uključeni; diskretni događaji prisile prema zadanim postavkama su skriveni.",
            "bullet2": "Kontrole Potvrdi primitak i Zatvori prema zadanim postavkama su uključene, ali se pojavljuju samo kada ih događaj i pravilo pozadinskog sustava dopuštaju.",
            "bullet3": "Vidljivi gumb SOS-a prema zadanim postavkama je isključen. Kada je omogućen, koristi potvrđeno držanje sa zadanih tri sekunde.",
            "bullet4": "Skrivene radnje hitnog slučaja prema zadanim postavkama su isključene i mogu koristiti držanje kuta gore lijevo, gore desno, dolje lijevo ili dolje desno, držanje Razoružaj ili držanje odabranog PIN gumba.",
            "bullet5": "Skrivena držanja prema zadanim postavkama traju tri sekunde i mogu zahtijevati korak potvrde.",
            "bullet6": "Kontrole s radnjama zaštićene PIN-om ostaju podložne trenutnom stanju događaja i autorizaciji kada se kasnije koriste.",
            "warning": "Skrivene geste nisu sigurnost kroz nejasnoću. Testirajte rizik slučajne aktivacije na svakom rasporedu telefona i tableta."
          },
          "hardware": {
            "title": "11. ESPHome i hardverski paneli",
            "body": "Upravljani ESPHome paneli i druge podešene integracije mogu poslati namjeru SOS-a / prisile kroz RUBISE-ov uobičajeni cjevovod hitnih slučajeva. Panel daje namjeru; RUBISE posjeduje identitet, autorizaciju, ponašanje, stvaranje događaja i usmjeravanje obavijesti.",
            "bullet1": "Ne stavljajte prave PIN-ove, oznake ni tajne vjerodajnica u generirani YAML, MQTT teme, zapisnike ili oznake gumba.",
            "bullet2": "Koristite zasebne kontrole i namjerno držanje za operacije SOS-a, prisile, potvrde primitka i zatvaranja.",
            "bullet3": "Potvrdite ponašanje izvan mreže, ponovnog povezivanja, dvostrukog pritiska i nedostupne usluge prije nego se oslonite na hardver.",
            "bullet4": "Hardverski pokazatelj uspjeha mora odražavati rezultat pozadinskog sustava, a ne samo lokalni pritisak gumba.",
            "example": "Zidni gumb panike šalje namjeru SOS-a. RUBISE stvara događaj i vraća prihvaćeni ili odbijeni rezultat kroz put upravljanog panela."
          },
          "events": {
            "title": "12. Događaji Home Assistanta",
            "body": "Napredne automatizacije mogu slušati przatvorene događaje životnog ciklusa bez primanja PIN-ova ili tajni vjerodajnica.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatizacije ne smiju pretpostaviti da je događaj pregledao čovjek. Dodajte izričite uvjete, izbjegavajte petlje i očuvajte razliku između Potvrđen i Zatvoren."
          },
          "uses": {
            "title": "13. Preporučene uporabe",
            "body": "Koristite profile hitnih slučajeva samo za situacije u kojima su trajan događaj i namjeran put odgovora vrijedni.",
            "bullet1": "Prikriveno izvješćivanje o prisilnom razoružavanju s jedinstvenim PIN-om prisile i pouzdanim privatnim primateljima.",
            "bullet2": "Namjenski gumb panike koji stvara vidljiv SOS događaj.",
            "bullet3": "Gumb za medicinsku pomoć ili asistenciju koji koristi Samo događaj kada uobičajeno okidanje alarma nije prikladno.",
            "bullet4": "Ulaz hitnog slučaja koji namjerno okida sirene i uobičajeni alarm kroz Okini alarm.",
            "bullet5": "Upravljani zidni panel s izričitim kontrolama potvrde primitka i zatvaranja za ovlaštene djelatnike."
          },
          "unsafeUses": {
            "title": "14. Nesigurne uporabe koje treba izbjegavati",
            "body": "Ponašanje hitnog slučaja ne treba vezati uz rutinske, bučne ili dvosmislene kontrole.",
            "bullet1": "Ne koristite lako pogodiv zadani PIN izvan kontroliranog testiranja.",
            "bullet2": "Ne šaljite prikrivene obavijesti o prisili nepouzdanim, dijeljenim ili istaknuto prikazanim uređajima.",
            "bullet3": "Ne koristite uobičajene senzore pokreta kao ulaze panike bez snažnog filtriranja i jasnog razloga.",
            "bullet4": "Ne dopustite da jedan slučajni dodir stvori hitni slučaj; koristite namjerna držanja ili zaštićeni hardver.",
            "bullet5": "Ne pretpostavljajte da potvrda primitka rješava opasnost niti da prihvaćanje obavijesti dokazuje da ju je netko vidio.",
            "bullet6": "Ne stvarajte automatizacije Home Assistanta koje automatski zatvaraju događaje bez provjerenog sigurnosnog postupka."
          },
          "setup": {
            "title": "15. Vodič za potpuno postavljanje",
            "body": "Gradite tijek rada hitnog slučaja od isporuke obavijesti prema unutra, zatim testirajte svaki sloj dok svi zahvaćeni znaju da je riječ o testu.",
            "bullet1": "Dodajte i testirajte pouzdane Uređaje za obavijesti, skupine, jezik i ponašanje isporuke.",
            "bullet2": "Omogućite SOS / prisilu i odaberite zasebna zadana ponašanja za Prisilu i SOS.",
            "bullet3": "Promijenite svaki PIN hitnog slučaja koji planirate koristiti; neiskorištene vrste PIN-a ostavite onemogućenima.",
            "bullet4": "Odaberite pravila zaustavljanja ponavljanja i eskalacije i provjerite njihove ciljeve.",
            "bullet5": "Namjerno podesite pravilo upravljanja događajem i zatvaranja koje štiti administrator.",
            "bullet6": "Dodajte namjenske izvore hitnih slučajeva i odlučite između Samo hitni slučaj i Također alarmni senzor.",
            "bullet7": "Po potrebi podesite vidljivost Pametne kartice alarma, kontrole, držanja i skrivene geste.",
            "bullet8": "Podesite i provjerite ESPHome ili hardverske namjere bez ugrađivanja tajni.",
            "bullet9": "Pošaljite testove isporuke, zatim stvorite, potvrdite primitak i zatvorite jedan označeni testni događaj.",
            "bullet10": "Pregledajte Povijest obavijesti, Povijest alarma i Zapisnik revizije konfiguracije prije nego tijek rada proglasite spremnim.",
            "warning": "Obavijestite svakog primatelja prije testova. Glasna panika i Okini alarm mogu aktivirati prave reakcije u kućanstvu."
          },
          "testing": {
            "title": "16. Vodič za sigurno testiranje",
            "body": "Počnite s obavijestima i Samo događaj prije testiranja vidljive panike ili uobičajenog okidanja alarma.",
            "bullet1": "Potvrdite da je alarm Razoružano i da je dostupna pouzdana vjerodajnica administratora.",
            "bullet2": "Koristite test isporuke panela i provjerite svaki željeni uređaj u Povijesti obavijesti.",
            "bullet3": "Stvorite test Samo događaj, provjerite Aktivan, potvrdite primitak, provjerite Potvrđen, zatim ga zatvorite.",
            "bullet4": "Testirajte ponavljanje do potvrde primitka i ponavljanje do zatvaranja s kratkim sigurnim intervalom, zatim vratite željeni interval.",
            "bullet5": "Testirajte jedan hardverski izvor ili izvor kartice odjednom i provjerite njegov profil, ponašanje, oznaku izvora i vidljivost događaja.",
            "bullet6": "Tek tada testirajte Tihu prisilu, Glasnu paniku ili Okini alarm uz kontrolirane sirene i reakcije.",
            "warning": "Nikad ne izvodite nenajavljen test prisile ili panike. Primatelji hitnih slučajeva mogu reagirati kao da je događaj stvaran."
          },
          "edgeCases": {
            "title": "17. Rubni slučajevi",
            "body": "Postupanje u hitnim slučajevima ostaje konzervativno kada su konfiguracija, identitet, stanje ili isporuka nepotpuni.",
            "bullet1": "Potvrda primitka može zaustaviti podsjetnike, ali ostavlja događaj neriješenim.",
            "bullet2": "Eskalacija se može nastaviti nakon potvrde primitka osim ako je omogućena njezina opcija zaustavljanja pri potvrdi.",
            "bullet3": "Neuspjeh usluge obavijesti ne briše niti zatvara događaj.",
            "bullet4": "Okini alarm može generirati i tokove obavijesti hitnog slučaja i uobičajene obavijesti Alarm se oglasio.",
            "bullet5": "Diskretni događaji prisile su skriveni na kartici osim ako se izričito omoguće, ali ostaju aktivni u pozadinskom sustavu.",
            "bullet6": "Onemogućen PIN za upravljanje događajem ne može potvrditi primitak ni zatvoriti događaj s uobičajene tipkovnice.",
            "bullet7": "Pristup upravljanju događajem tijekom uobičajenog zaključavanja je odbijen osim ako je zasebno omogućen.",
            "bullet8": "Čišćenje nedavnih unosa sučelja ne briše dokaze revizije ni povijesti alarma.",
            "bullet9": "Duplicirana ili ponovljena aktivacija ažurira aktivni kontekst hitnog slučaja umjesto ovlašćivanja nepovezanih radnji.",
            "bullet10": "Zaključavanje konfiguracije štiti promjene postavki, ali ne zamjenjuje autorizaciju hitnog slučaja tijekom izvođenja."
          },
          "troubleshooting": {
            "title": "18. Rješavanje problema",
            "body": "Pratite tijek rada redom: globalno omogućavanje, izvor ili PIN, odabrano ponašanje, aktivan događaj, razrješavanje ciljeva, isporuka po uređaju i autorizacija upravljanja događajem.",
            "bullet1": "Nema događaja: potvrdite da su SOS / prisila, PIN ili izvor i njegov profil omogućeni.",
            "bullet2": "Događaj postoji, ali nema poruke na telefonu: pregledajte podešene ciljeve, Uređaje za obavijesti i Povijest obavijesti.",
            "bullet3": "Prisila nije vidljiva na kartici: diskretni događaji su prema zadanim postavkama skriveni; sigurno pregledajte postavku prikaza kartice.",
            "bullet4": "Potvrdi primitak ili Zatvori nedostaju: pregledajte vidljivost kartice te pravilo can_acknowledge i can_clear pozadinskog sustava.",
            "bullet5": "Traži se PIN administratora: zatvaranje je prema zadanim postavkama zaštićeno administratorom.",
            "bullet6": "Ponavljanje se nastavlja nakon potvrde primitka: ponavljanje može biti podešeno do zatvaranja ili je zaustavljanje pri potvrdi isključeno.",
            "bullet7": "Događaj eskalacije nedostaje: provjerite je li eskalacija omogućena, je li odgoda protekla, je li događaj ostao neriješen i je li emitiranje događaja omogućeno.",
            "bullet8": "Hardverski pritisak odbijen: pregledajte rezultat upravljanog panela i zapisnike pozadinskog sustava; ne vjerujte samom lokalnom LED-u."
          },
          "security": {
            "title": "19. Granice sigurnosti i privatnosti",
            "body": "RUBISE drži autorizaciju hitnog slučaja i stanje događaja u pozadinskom sustavu. Ovaj vodič i njegov sažetak uživo su samo za čitanje i nikad ne prikazuju podešene PIN-ove, sirove oznake, aliase vjerodajnica, tokene radnji ni vjerodajnice obavijesti.",
            "bullet1": "PIN-ovi se provjeravaju kroz zaštićene putove pozadinskog sustava i ne vraćaju se panelu.",
            "bullet2": "Obavijesti i događaji sadrže pročišćen kontekst, a ne sirove vjerodajnice.",
            "bullet3": "Zapisi događaja i revizije identificiraju sigurne aktere i izvore gdje su dostupni, bez otkrivanja tajni.",
            "bullet4": "Samo ovlašteni korisnici konfiguracije smiju pristupati postavkama hitnih slučajeva, pojedinostima događaja uživo i ciljevima isporuke.",
            "bullet5": "Pregledajte sigurnosne kopije, dijagnostiku, MQTT, ESPHome i izlaze automatizacija prije dijeljenja izvan kućanstva.",
            "warning": "SOS / prisila je lokalno sigurnosno pomagalo, a ne nadzirana služba za hitne slučajeve. Potvrdite kako ćete na svojoj lokaciji kontaktirati stvarnu pomoć."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Otvori Načine",
          "sensors": "Otvori Senzore",
          "alarmHistory": "Otvori Povijest alarma",
          "alarmScheduler": "Otvori Planer alarma",
          "alarmReactions": "Otvori Reakcije alarma",
          "actionSchedules": "Otvori Rasporede radnji",
          "smartArm": "Otvori Okidače pametnog naoružavanja",
          "vacationSchedules": "Otvori Rasporede odmora",
          "notificationHistory": "Otvori Povijest obavijesti",
          "phoneDeparture": "Otvori postavljanje Odlaska telefona",
          "tags": "Otvori Oznake"
        },
        "title": "Pomoć za Recepte",
        "snapshot": {
          "current": "Trenutni prikaz",
          "reactions": "Omogućene reakcije",
          "alarmSchedules": "Omogućeni rasporedi alarma",
          "smartArm": "Omogućena pravila pametnog naoružavanja",
          "actionSchedules": "Omogućeni rasporedi radnji",
          "vacationSchedules": "Omogućeni rasporedi odmora"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Rubni slučajevi",
            "bullet3": "Ponovna pokretanja ne ponavljaju propuštene vremenske pozive.",
            "bullet1": "Izbrisani ili nedostupni entiteti blokiraju ili ne uspijevaju izvesti svoju radnju umjesto da se pogađaju.",
            "bullet2": "Preklapajući rasporedi mogu se oba izvesti osim ako to ne sprječavaju njihova ograničenja načina ili vremena.",
            "bullet5": "Duplicirani pozivi zaštićeni su gdje je moguće, ali neovisni recepti ostaju neovisni.",
            "body": "Provjere tijekom izvođenja namjerno su konzervativne kada se konfiguracija ili stanje Home Assistanta neočekivano promijene.",
            "bullet4": "Globalna zaštita naoružavanja odbija svaki zahtjev za naoružavanje osim ako je trenutno stanje alarma Razoružano."
          },
          "overview": {
            "title": "1. Što rade Recepti",
            "bullet3": "Reakcije alarma izvode radnje kada nastupe odabrana stanja životnog ciklusa alarma.",
            "bullet1": "Planer alarma traži radnju naoružavanja ili neobaveznog razoružavanja u podešeno vrijeme.",
            "bullet4": "Rasporedi radnji i odmora izvode registrirane radnje Home Assistanta ili sigurne događaje kompatibilnosti.",
            "bullet2": "Okidači pametnog naoružavanja traže naoružavanje nakon što senzor ili pravilo prisutnosti prođe svoje zaštite.",
            "body": "Recepti pružaju uobičajenu orkestraciju usmjerenu na alarm bez potrebe za zasebnom automatizacijom Home Assistanta za svaku rutinu."
          },
          "alarmScheduler": {
            "title": "5. Planer alarma",
            "warning": "Testiranje unosa Planera alarma može naoružati ili razoružati pravi alarm.",
            "bullet2": "Zakazano razoružavanje namjerno je opcionalno jer smanjuje sigurnost.",
            "bullet3": "Uobičajena dostupnost načina, provjere senzora, autorizacija i zaštite trenutnog stanja i dalje se primjenjuju.",
            "bullet1": "Naziv, omogućeno stanje, radnja, vrijeme, radni dani, pravilo PIN-a, stanka i neobavezne radnje uspjeha određuju svaki unos.",
            "body": "Planer alarma šalje zahtjev Naoružaj – kod kuće, odsutan, noć, odmor, prilagođeno zaobilaženje ili izričito dopušteno razoružavanje kroz uobičajeni cjevovod alarma."
          },
          "actionSchedules": {
            "title": "9. Rasporedi radnji",
            "bullet2": "Noćne završne radnje izvode se sljedećeg dana.",
            "warning": "Test izvršava podešene radnje na pravim ciljevima Home Assistanta.",
            "bullet3": "Izvode se samo podešene završne radnje; RUBISE ne zaključuje kako poništiti svaki poziv usluge.",
            "bullet1": "Naziv, omogućeno stanje, radni dani, vrijeme početka i završetka te neobavezno ograničenje načina alarma kontroliraju prihvatljivost.",
            "body": "Rasporedi radnji izvode popis početnih radnji u fiksno vrijeme i mogu izvesti završne radnje na kraju vremenskog raspona."
          },
          "troubleshooting": {
            "title": "17. Rješavanje problema",
            "bullet5": "Duplicirana radnja: potražite preklapajuće Recepte i automatizacije Home Assistanta.",
            "bullet1": "Nema sljedećeg pokretanja: provjerite omogućeno stanje, radne dane, vrijeme i status planera.",
            "bullet4": "Pogrešno lokalno vrijeme: provjerite vremensku zonu Home Assistanta i postavku prikaza sata panela.",
            "bullet3": "Radnja nije uspjela: potvrdite da cilj još postoji i da su podaci usluge ili događaja valjani.",
            "bullet2": "Naoružavanje blokirano: provjerite trenutno stanje alarma, dostupnost načina, pravilo PIN-a, senzore i uvjete.",
            "body": "Kada se recept ne izvodi, redom pratite njegovu spremljenu omogućenost, raspored ili okidač, zaštite tijekom izvođenja, razrješavanje ciljeva i zadnji rezultat."
          },
          "scheduleConcepts": {
            "title": "4. Pojmovi rasporeda",
            "bullet3": "Ograničenja načina provjeravaju se u trenutku izvršavanja.",
            "bullet1": "Postavke omogućenosti i radnih dana moraju oboje dopuštati pokretanje.",
            "warning": "Provjerite vremensku zonu Home Assistanta prije nego se oslonite na raspored bez nadzora.",
            "bullet4": "Propuštena pokretanja tijekom ponovnog pokretanja ili ispada ne ponavljaju se automatski.",
            "bullet2": "Noćni raspon počinje odabranog dana i završava sljedećeg jutra.",
            "body": "Rasporedi koriste lokalno vrijeme Home Assistanta. Pohranjena vremena ostaju u 24-satnom obliku čak i kada panel prikazuje 12-satni sat."
          },
          "smartArm": {
            "title": "6. Okidači pametnog naoružavanja",
            "bullet2": "Pametno naoružavanje samo naoružava i nikad ne razoružava.",
            "bullet1": "Predlošci su polazišta; pregledajte svako generirano polje.",
            "bullet3": "Odgoda na čekanju se otkazuje kada pravilo više ne ispunjava uvjete.",
            "warning": "Koristite stabilne namjerne izvore, a ne senzore koji se obično nestabilno prebacuju ili se slučajno aktiviraju.",
            "bullet4": "Ispitivač testa je probni rad i javlja bi li pravilo zatražilo naoružavanje.",
            "body": "Pametno naoružavanje promatra podešeni upravljani senzor i može zatražiti jedan način naoružavanja nakon što prođu njegov okidač, odgoda, raspored, pravilo PIN-a, uvjeti i stanka."
          },
          "vacationSchedules": {
            "title": "10. Rasporedi odmora",
            "bullet3": "Početne i završne radnje ostaju izričite, uključujući noćne prozore.",
            "warning": "Onemogućite ili očistite Ručno uključeno kada privremeno nadjačavanje više nije potrebno.",
            "bullet2": "Može se zahtijevati samo način Odmor kada se rutina ne smije izvoditi u drugim načinima alarma.",
            "bullet1": "Ručno uključeno je namjerno nadjačavanje i odvojeno je od izračunatog prozora rasporeda.",
            "body": "Rasporedi odmora pružaju ponavljajuće prozore nalik datumima za rutine koje se trebaju izvoditi samo odabranih dana i sati."
          },
          "examples": {
            "title": "13. Praktični primjeri",
            "bullet1": "Naoružajte Odsutan svake radne večeri pomoću unosa Planera alarma.",
            "bullet2": "Zatražite Naoružaj – odsutan nakon što se zatvori stabilan senzor završnog izlaza pomoću Pametnog naoružavanja.",
            "bullet4": "Pokrenite scenu rasvjete u fiksno vrijeme nalik zalasku sunca pomoću Rasporeda radnji.",
            "bullet3": "Uključite odabrana svjetla kada alarm postane Okinut pomoću Reakcije alarma.",
            "bullet5": "Koristite Raspored odmora za rutine koje izgledaju kao da je netko kod kuće dok je način Odmor aktivan.",
            "body": "Počnite s jednom uskom rutinom, provjerite je, i tek tada dodajte više uvjeta ili primatelja."
          },
          "statusResults": {
            "title": "12. Statusi i rezultati",
            "bullet1": "Onemogućeno znači da spremljeno pravilo ostaje dostupno, ali se ne može izvesti.",
            "bullet2": "Blokirano ili preskočeno objašnjava zašto nijedna tražena radnja nije primijenjena.",
            "bullet4": "Koristite Povijest alarma i obavijesti za povezane dokaze životnog ciklusa i isporuke.",
            "bullet3": "Uspješan rezultat radnje znači da je podešeni cjevovod prihvatio zahtjev; za konačno stanje pregledajte stanje cilja u Home Assistantu.",
            "body": "Retci Recepata prikazuju spremljenu omogućenost i činjenice izvođenja kao što su sljedeće pokretanje, zadnje pokretanje, zadnji rezultat, odgoda na čekanju, spremno, blokirano, preskočeno ili onemogućeno."
          },
          "safeTesting": {
            "title": "16. Tijek sigurnog testiranja",
            "bullet2": "Koristite probne testove gdje su dostupni i pročitajte svaku blokadu.",
            "bullet1": "Držite recept onemogućen dok provjeravate polja i ciljeve.",
            "bullet4": "Provjerite noćno vrijeme, vremensku zonu, ograničenja načina i ponašanje pri ponovnom pokretanju.",
            "bullet5": "Omogućite konačni recept tek nakon što su njegov rezultat i povijest razumljivi.",
            "bullet3": "Za testove s pravim radnjama odaberite bezopasan cilj i pratite stanje i zapisnike Home Assistanta.",
            "body": "Testirajte nove rutine u kontroliranom prozoru s jednim vidljivim ciljem prije omogućavanja izvršavanja bez nadzora."
          },
          "actions": {
            "title": "3. Vrste radnji i sigurnost",
            "bullet1": "Radije koristite registrirane ciljeve jer ih RUBISE može provjeriti i jasno opisati.",
            "bullet2": "Ručni ID-ovi entiteta namijenjeni su ciljevima koji nisu navedeni i moraju točno odgovarati Home Assistantu.",
            "warning": "Ručni test radnje može prebaciti pravi uređaj, pokrenuti skriptu ili emitirati pravi događaj.",
            "bullet3": "Podaci prilagođenog događaja moraju biti valjan JSON i ne smiju sadržavati PIN-ove, tokene ni vjerodajnice.",
            "body": "Radnje Recepata mogu upravljati registriranim ciljem Home Assistanta, pozvati podržanu uslugu, aktivirati scenu ili skriptu ili emitirati prilagođeni događaj."
          },
          "phoneDeparture": {
            "title": "7. Naoružavanje pri odlasku telefona",
            "bullet3": "Karta uživo samo je dijagnostička i nikad ne odlučuje smije li se alarm naoružati.",
            "bullet2": "Usmjeravanje obavijesti, svježina, spremnost kućne zone i uvjeti Ne naoružavaj moraju proći.",
            "warning": "Osvježavanje lokacije aplikacije Companion je uz najbolji pokušaj. Zastarjeli ili nedostupni podaci o prisutnosti sigurno blokiraju.",
            "body": "Profili Odlaska telefona koriste stanje osobe ili praćenja uređaja Home Assistanta kao mjerodavno za prijelaze Kod kuće i Izvan kuće.",
            "bullet1": "Profili mogu nadzirati, poslati upit Brzog naoružavanja ili zatražiti automatsko naoružavanje nakon odgodnog vremena.",
            "bullet4": "Odlazak telefona nikad ne razoružava i ne može promijeniti alarm koji je već naoružan, na čekanju, u naoružavanju, okinut, nepoznat ili nedostupan."
          },
          "haAutomations": {
            "title": "2. Recepti i automatizacije Home Assistanta",
            "bullet1": "Koristite Recepte kada vidljiva polja opisuju cijelu rutinu.",
            "warning": "Izbjegavajte izvođenje iste rutine u oba sustava osim ako je dvostruko izvršavanje namjerno.",
            "body": "Recepti su održavane prečice za uobičajene rutine alarma. Ne zamjenjuju automatizacije Home Assistanta.",
            "bullet2": "Koristite automatizacije Home Assistanta za složeno grananje, predloške, numeričke pragove, ponovne pokušaje, duge lance radnji ili integracije koje ovdje nisu zastupljene."
          },
          "tests": {
            "title": "11. Ponašanje testa i ručnog pokretanja",
            "body": "Test ne znači isto u svakom području Recepata.",
            "bullet2": "Testiranje Planera alarma slijedi uobičajeni cjevovod alarma i može promijeniti stanje alarma.",
            "bullet3": "Testovi Reakcije alarma, Rasporeda radnji i Rasporeda odmora izvršavaju prave podešene radnje.",
            "bullet1": "Testiranje pravila pametnog naoružavanja te spremnost ili simulacija Odlaska telefona su probni radovi i ne naoružavaju.",
            "warning": "Prije testiranja utvrdite svaki cilj i pobrinite se da su sirene, brave, vrata, rasvjeta i ukućani pripremljeni."
          },
          "limits": {
            "title": "18. Ograničenja i napredne smjernice",
            "bullet2": "Ne ponavljaju propuštene rasporede nakon prekida rada.",
            "bullet4": "Naprednu logiku premjestite u automatizacije Home Assistanta i držite jednog jasnog vlasnika za svaku rutinu.",
            "body": "Recepti daju prednost vidljivim, predvidljivim rutinama pred općim jezikom automatizacije.",
            "bullet1": "Ne pružaju proizvoljne predloške, petlje, grafove grananja ni zajamčene ponovne pokušaje.",
            "bullet3": "Ne zaključuju vlasništvo, ne poništavaju radnje i ne zaobilaze autorizaciju alarma i sigurnosne provjere."
          },
          "connections": {
            "title": "14. Veze s ostatkom RUBISE-a",
            "bullet1": "Oznake i dostupnost načina dolaze iz Načina.",
            "bullet2": "Izvori pametnog naoružavanja dolaze iz upravljanih Senzora i njihovog trenutnog stanja.",
            "bullet3": "Ishodi i upiti Odlaska telefona koriste podešene uređaje za obavijesti i skupine.",
            "bullet4": "Povijest alarma objašnjava prijelaze stanja; Povijest obavijesti objašnjava pokušaje slanja i potvrde primitka.",
            "body": "Recepti ponovno koriste postojeće Načine, Senzore, Korisnike, Obavijesti, ciljeve radnji, povijest i kanonski cjevovod alarma."
          },
          "alarmReactions": {
            "bullet2": "Radnje se izvode redom kroz zajednički izvršitelj radnji.",
            "bullet1": "Oznaka objašnjava rutinu; odabrane oznake stanja određuju kada se izvodi.",
            "warning": "Spriječite petlje kada radnja reakcije može proizvesti drugi odabrani događaj životnog ciklusa.",
            "bullet3": "Reakcija izravno ne mijenja stanje alarma osim ako njezina podešena radnja izričito ne pozove uslugu alarma.",
            "body": "Reakcije alarma izvode svoj popis radnji kada alarm uđe u jedno od odabranih stanja životnog ciklusa, uključujući naoružano, razoružano, okinuto, na čekanju ili podešena SOS stanja.",
            "title": "8. Reakcije alarma"
          },
          "tags": {
            "title": "19. Oznake",
            "body": "Oznaka je naljepnica ili ispisani kod koji naoružava, razoružava ili pokreće radnje kad ga netko skenira telefonom ili pločom alarma.",
            "bullet1": "Oznaka nikad ne dokazuje tko ju je skenirao. Za naoružavanje i razoružavanje i dalje je potreban PIN, osobna oznaka ili vlastiti telefon te osobe.",
            "bullet2": "Za svaku oznaku odaberite može li na ploči alarma bilo tko pokrenuti njezine radnje ili ploča najprije pita tko je.",
            "bullet3": "Ako alarm odbije zahtjev, ne pokreću se ni ostale radnje oznake.",
            "bullet4": "Ako izgubite oznaku, zamijenite je ovdje. Stara naljepnica ili ispisani kod prestaje raditi kad spremite.",
            "warning": "Tko god vidi ispisani kod, može ga kopirati. Za brave, garažna vrata i dvorišna vrata neka ploča pita tko je."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Planer alarma",
          "action_schedules": "Rasporedi radnji",
          "smart_arm": "Okidači pametnog naoružavanja",
          "vacation_schedules": "Rasporedi odmora",
          "reactions": "Reakcije alarma",
          "tags": "Oznake"
        },
        "openAria": "Otvori pomoć za Recepte",
        "intro": "Razumijte RUBISE-ove rasporede i radnje usmjerene na alarm, odaberite pravi alat i testirajte promjene bez iznenađenja.",
        "safetyNote": "Neki testovi Recepata izvršavaju prave radnje, a testovi Planera alarma mogu promijeniti stanje alarma. Pročitajte odjeljak o testiranju prije korištenja Testa."
      },
      "devices": {
        "related": {
          "mqtt": "Otvori MQTT upravitelj",
          "rfBridge": "Otvori RF Bridge",
          "sensors": "Otvori Senzore",
          "recipes": "Otvori Recepte",
          "esphome": "Otvori ESPHome upravitelj",
          "alarmSensors": "Otvori Alarmne senzore",
          "alarmActions": "Otvori Radnje alarma",
          "eventSources": "Otvori Izvore događaja",
          "sensorAlerts": "Otvori Upozorenja senzora",
          "notifications": "Otvori Obavijesti",
          "notificationDevices": "Otvori Uređaje za obavijesti"
        },
        "title": "Pomoć za uređaje",
        "snapshotTabs": {
          "inputs": "Alarmni senzori",
          "outputs": "Radnje alarma",
          "events": "Izvori događaja",
          "mobile": "Uređaji za obavijesti"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Rubni slučajevi",
            "bullet3": "Duplicirani izvor: dva povezivanja za jedan fizički senzor mogu stvoriti ponovljenu aktivnost.",
            "bullet5": "Promjena sheme prilagođenog događaja: ažurirajte mapiranja polja i ponovno testirajte prije omogućavanja posljedica alarma.",
            "warning": "Brisanje entiteta Home Assistanta ne uklanja automatski svaku RUBISE referencu na njegov upravljani senzor ili cilj radnje.",
            "bullet4": "Vraćeni entitet: provjerite vlasništvo izvora prije ponovnog povezivanja kako se interno zrcalo ne bi zamijenilo s vanjskim izvorom.",
            "bullet2": "Uklonjen uređaj: onemogućite ili izbrišite njegov upravljani RUBISE zapis nakon potvrde da ga više nijedan Recept, zona ili pravilo ne referencira.",
            "bullet1": "Preimenovani entitet: ažurirajte ili ponovno stvorite povezivanje; stari ID entiteta ne postaje automatski novi u svakom spremljenom zapisu.",
            "body": "Registri entiteta i fizičke integracije mijenjaju se tijekom vremena. RUBISE čuva spremljenu konfiguraciju, pa zastarjele reference zahtijevaju namjeran pregled."
          },
          "alarmSensors": {
            "title": "4. Alarmni senzori",
            "bullet1": "Stvori novi senzor daje entitetu novi ID upravljanog senzora i prikazni naziv.",
            "bullet3": "Vrstu senzora odaberite prema fizičkom ponašanju, a ne samo prema nazivu entiteta.",
            "bullet5": "Nakon povezivanja provjerite omogućeno stanje, povezivanja i vlasništvo izvora u Senzorima.",
            "bullet4": "Koristite samo za upozorenja kada aktivnost treba podržavati Upozorenja senzora bez okidanja naoružanog alarma.",
            "example": "Za binary_sensor.front_door stvorite senzor Vrata, dodijelite ga zoni Ulaz i testirajte prijelaze zatvoreno u otvoreno dok je razoružano.",
            "bullet2": "Poveži s postojećim senzorom pridružuje entitet upravljanom zapisu koji već predstavlja isti fizički izvor.",
            "warning": "Ne povezujte isti fizički kontakt kroz nekoliko izvora uživo osim ako se duplicirani događaji namjerno obrađuju.",
            "body": "Povezivanje vanjskog binary_sensor stvara ili povezuje upravljani RUBISE senzor s povezivanjem ha_entity_state. Povezivanje pretvara promjene stanja Home Assistanta u normaliziranu aktivnost za zone, načine, povijest i Upozorenja senzora."
          },
          "alarmActions": {
            "title": "5. Radnje alarma",
            "bullet1": "Svjetla i prekidači obično podržavaju uključivanje, isključivanje i prebacivanje.",
            "bullet4": "Radnje otključavanja i sirene označene su kao rizične i mogu zahtijevati potvrdu.",
            "bullet3": "Sirene mogu izlagati ton, trajanje i glasnoću; aktiviranje jedne je pravi test velikog učinka.",
            "example": "Registrirajte svjetlo u hodniku, zatim koristite Reakciju alarma u Receptima da se uključi samo kada nastupi Okinut.",
            "warning": "Radnja Test može pozvati pravu uslugu Home Assistanta. Upozorite ukućane i odaberite bezopasno stanje prije testiranja.",
            "bullet5": "Ručna zamjenska usluga je napredna, možda se ne može testirati i mora koristiti točnu domenu, uslugu i ID entiteta.",
            "bullet2": "Skripte se pokreću, scene aktiviraju, gumbi pritišću, brave zaključavaju ili otključavaju, a zastori otvaraju, zatvaraju ili zaustavljaju kada je podržano.",
            "body": "Radnje alarma registriraju ciljeve kojima Recepti mogu upravljati nakon događaja alarma ili rasporeda. Otkrivanje mogućnosti ograničava svaki cilj na radnje koje podržavaju njegova domena Home Assistanta i zastavice značajki."
          },
          "eventSources": {
            "title": "6. Izvori događaja",
            "example": "Mapirajte event.doorbell na upravljani senzor Zvono na vratima i prihvatite samo vrstu događaja pritiska.",
            "bullet1": "Povežite svaki izvor s postojećim upravljanim senzorom ili stvorite jasno imenovan ciljni senzor.",
            "bullet4": "Neaktivna mapiranja mogu stvoriti zasebni normalizirani neaktivni događaj kada ga izvor pruži.",
            "bullet3": "Za događaje sabirnice mapirani ID senzora je obavezan; nedostajući ili nepoznati ciljevi sigurno se odbacuju.",
            "bullet2": "Za entitete događaja odaberite prihvaćene vrste događaja kada se trebaju brojati samo neki pritisci ili geste.",
            "warning": "Rasporedi sadržaja događaja pripadaju integraciji izvora i mogu se promijeniti. Testirajte nakon ažuriranja te integracije.",
            "body2": "Ručni vanjski izvor događaja sluša jedan točan naziv događaja sabirnice Home Assistanta i mapira odabrana polja sadržaja u ID senzora, naziv, vrstu, stanje i vremensku oznaku.",
            "body": "Entitet događaja Home Assistanta predstavlja jednokratnu pojavu poput pritiska gumba ili događaja zvona na vratima. RUBISE otkriva promjenu njegove vremenske oznake i može neobavezno filtrirati atribut event_type prije stvaranja normalizirane aktivnosti senzora."
          },
          "troubleshooting": {
            "title": "15. Rješavanje problema",
            "bullet7": "Zastarjeli prikaz: pregledajte status sinkronizacije i riješite svaku vidljivu nespremljenu promjenu ili sukob.",
            "bullet3": "Ulaz neaktivan: potvrdite da entitet mijenja stanje te da su upravljani senzor i povezivanje omogućeni.",
            "bullet2": "Pogrešna skupina izvora: pregledajte podrijetlo i povezivanje upravljanog senzora u Senzorima ili njegovom upravitelju izvora.",
            "bullet5": "Događaj zanemaren: potvrdite točan naziv događaja, filtar vrste događaja, mapiranje ID-a senzora i polja sadržaja.",
            "bullet4": "Radnja nedostupna: pregledajte registar mogućnosti, zastavice značajki, dostupnost entiteta i točnu uslugu.",
            "body": "Pratite lanac od integracije koja je posjeduje do stanja Home Assistanta, RUBISE otkrivanja, spremljenog povezivanja, pravila i konačne radnje.",
            "bullet1": "Entitet nedostaje: osvježite, potvrdite da postoji u Home Assistantu i provjerite podržava li njegovu domenu odgovarajući prikaz otkrivanja.",
            "bullet6": "Obavijest nedostaje: testirajte konačni uređaj u Obavijestima i pregledajte Povijest obavijesti za Prihvaćeno, Neuspjelo ili Preskočeno."
          },
          "overview": {
            "title": "1. Što radi Uređaji",
            "bullet2": "Radnje alarma registriraju entitete Home Assistanta kojima se može upravljati iz Recepata.",
            "bullet1": "Alarmni senzori povezuju ulaze aktivnosti s cjevovodom upravljanih senzora.",
            "bullet3": "Izvori događaja prevode jednokratne događaje Home Assistanta u upravljanu aktivnost senzora.",
            "bullet4": "Uređaji za obavijesti registriraju mobilne usluge notify, ručne usluge notify ili prilagođene ciljeve događaja Home Assistanta.",
            "example": "Kontakt vrata može se ovdje otkriti, povezati kao Alarmni senzor, dodijeliti zoni i zatim procijeniti omogućenim načinima naoružavanja.",
            "body": "Uređaji otkrivaju kompatibilne entitete koji već postoje u Home Assistantu i pomažu ih povezati s RUBISE-om. Ne zamjenjuju integraciju koja posjeduje fizički uređaj.",
            "body2": "Nakon uvođenja upravljajte zapisima alarmnih senzora u Senzorima, radnjama u Receptima, usmjeravanjem obavijesti u Obavijestima, a hardverom specifičnim za izvor u MQTT upravitelju, RF Bridgeu ili ESPHome upravitelju."
          },
          "notificationDevices": {
            "title": "7. Uređaji za obavijesti",
            "bullet3": "Ciljevi entiteta notify pozivaju otkriveni entitet notify.* kroz podržani put radnje notify. Korisni su za integracije koje izlažu entitete umjesto pojedinačnih usluga.",
            "bullet5": "Izlazi događaja pokreću podešeni događaj Home Assistanta s ograničenim, verzioniranim omotom za automatizacije i vanjske mostove; nisu push uređaji.",
            "warning": "Prihvaćanje poziva usluge notify od strane Home Assistanta ne dokazuje da je telefon prikazao obavijest ili da je osoba pročitala poruku. Za ostale vrste ciljeva prihvaćanje isto tako potvrđuje samo da je Home Assistant prihvatio zahtjev usluge, radnje ili događaja.",
            "bullet1": "Ciljevi mobilne aplikacije koriste usluge notify.mobile_app_* i mogu podržavati radnje, ponašanje isporuke platforme i događaje potvrde primitka Companion.",
            "bullet4": "Ciljevi naslijeđenih usluga notify čuvaju kompatibilnost s instaliranim uslugama notify koje se ne mogu predstaviti kao entitet notify.",
            "bullet2": "Ciljevi push preglednika HTML5 koriste uslugu notify HTML5 Home Assistanta. Stanje preglednika i dozvola utječe na isporuku; potvrde primitka samo za Companion i mobilne radnje nisu dostupne.",
            "example": "Ovdje otkrijte Companion telefon, HTML5 cilj preglednika ili entitet notify; podesite i testirajte odredište, zatim otvorite Obavijesti samo kada trebate skupine, rute događaja, predloške ili Povijest.",
            "body": "Uređaji za obavijesti registriraju ciljeve isporuke koristeći jedan zajednički RUBISE model. Podržani ciljevi uključuju usluge mobilne aplikacije Companion, push preglednika HTML5, entitete notify, naslijeđene usluge notify i Izlaze događaja Home Assistanta. Registracija ne dodaje automatski cilj u svako pravilo obavijesti.",
            "bullet8": "Koristite tijek Test cilja i pregledajte njegov prijenos, učinkovito pravilo i rezultat potvrde primitka prije nego se oslonite na usmjeravanje alarma, SOS-a ili Upozorenja senzora.",
            "bullet7": "Svaki cilj podesite ovdje: omogućavanje, jezik, zadano ponašanje i ponašanje ozbiljnosti, nadjačavanje glasnoće, potvrde primitka, eskalacija i dijagnostika platforme koriste kanonsku konfiguraciju Obavijesti.",
            "bullet6": "Automatsko otkrivanje bilježi metapodatke vlasništva Home Assistanta i izbjegava tiho spajanje ciljeva koji samo slučajno imaju slične nazive.",
            "body2": "Svaki cilj navodi mogućnosti. RUBISE drži usmjeravanje, jezik, predloške, skupine i Povijest dosljednima uz omogućavanje samo značajki koje odabrani prijenos može sigurno podržati.",
            "bullet12": "Skupine, usmjeravanje događaja, predlošci, vlasništvo nad pravilima eskalacije i povijest isporuke ostaju u Obavijestima. Ova stranica uređuje zapis cilja bez dupliciranja tih pohrana.",
            "bullet10": "HTML5 ciljevi preglednika uključuju popravak, ponovnu provjeru, ponovno učitavanje integracije, test i izričite smjernice za zamjenu. Prihvaćanje usluge nije dokaz da je preglednik prikazao obavijest.",
            "bullet9": "Za osobni Companion uređaj dodijelite jednog RUBISE korisnika i pregledajte sigurno odobrenje, zamjenu PIN-om, zadano pravilo zaštićenih radnji, nadjačavanja po radnji i spremnost. Dijeljeni uređaji ili uređaji samo za obavijesti ne mogu se lažno predstavljati kao korisnik.",
            "bullet11": "Ukloni iz RUBISE-a je povratno i suzbija ponovno otkrivanje. Vrati vraća cilj onemogućen; omogućite ga namjerno nakon pregleda oporavljenih ruta. Trajno brisanje zadržava pravila suzbijanja životnog ciklusa koja RUBISE dokumentira."
          },
          "examples": {
            "title": "12. Uobičajeni primjeri postavljanja",
            "bullet4": "Svjetlo alarma: registrirajte svjetlo i dodajte reakciju na Okinut u Receptima.",
            "bullet1": "Kontakt vrata: povežite binary_sensor.entry_door, odaberite Vrata, dodijelite Ulaz i podesite odgodu ulaza.",
            "bullet5": "Događaj zvona na vratima: mapirajte entitet događaja na upravljani izvor i koristite tijek rada samo s obavijestima.",
            "body": "Počnite s jednim ulazom i jednim bezopasnim izlazom, provjerite cijeli put, zatim dodajte još uređaja.",
            "bullet2": "Pokret: povežite binarni senzor pokreta, dodijelite Unutrašnjost i omogućite tu zonu samo u prikladnim načinima.",
            "example": "Testirajte izvor u Home Assistantu, povežite ga u Uređajima, provjerite ga u Senzorima, dodijelite mu pravilo i na kraju provedite kontrolirani test od početka do kraja.",
            "bullet3": "Upozorenje o curenju: povežite binarni senzor vlage i koristite Upozorenja senzora ili ponašanje samo za upozorenja kada nikad ne smije okinuti alarm za provalu."
          },
          "discovery": {
            "title": "2. Otkrivanje i vlasništvo",
            "bullet1": "Senzorima u vlasništvu MQTT-a upravlja se u MQTT upravitelju.",
            "bullet2": "Integriranim ili vanjskim RF Bridge senzorima upravlja se u RF Bridgeu.",
            "bullet3": "Povezivanjima entiteta Home Assistanta i prilagođenim upravljanim zapisima upravlja se u Senzorima.",
            "bullet4": "Zrcala koje je stvorio RUBISE grupirana su zasebno kako se ne bi povezala drugi put.",
            "bullet5": "Otkrivanje ne oduzima vlasništvo integraciji Home Assistanta koja je stvorila entitet.",
            "warning": "Ne povezujte RUBISE zrcalo natrag u RUBISE. Koristite radnju upravljanja izvorom prikazanu pored retka.",
            "example": "Integrirani binarni senzor RF Bridgea u Uređajima je samo informativan jer njegov upareni upravljani senzor već postoji u RF Bridgeu i Senzorima.",
            "body": "Osvježi čita stanja uživo i metapodatke registra Home Assistanta. RUBISE razvrstava upravljane izvore prema spremljenom podrijetlu i podacima povezivanja prije nego koristi metapodatke entiteta niže pouzdanosti."
          },
          "safeTesting": {
            "title": "14. Kontrolni popis sigurnog testiranja",
            "bullet1": "Prvo provjerite stanje ili događaj izvornog entiteta u Home Assistantu.",
            "bullet4": "Za obavijesti pošaljite na jedan testni uređaj prije testiranja skupina.",
            "bullet2": "Povežite jedan uređaj i potvrdite njegov upravljani zapis i vlasništvo izvora.",
            "bullet6": "Nakon toga pregledajte Povijest alarma, Povijest obavijesti i dijagnostiku izvora.",
            "bullet3": "Za radnje odaberite bezopasno ciljno stanje i izbjegavajte otključavanje, sirenu ili destruktivne skripte.",
            "body": "Testirajte dok je alarm razoružan, ljudi su obaviješteni i dostupna je poznata metoda razoružavanja.",
            "warning": "Dijalog Pomoć za uređaje je samo za čitanje, ali kontrole Testiraj drugdje mogu izvesti prave pozive usluga.",
            "bullet5": "Za alarmne ulaze naoružajte kontrolirani način, provjerite željenu odgodu i razoružajte prije eskalacije."
          },
          "compatibility": {
            "title": "3. Kompatibilni entiteti Home Assistanta",
            "bullet2": "Izvori događaja koriste entitete event.*; vanjski izvori događaja mogu slušati i imenovani događaj sabirnice Home Assistanta.",
            "bullet1": "Klasa uređaja Home Assistanta mijenja značenje i prikaz, ali ne dokazuje da je senzor siguran za uporabu u alarmu.",
            "bullet3": "Nedostupni i nepoznati entiteti ostaju vidljivi za dijagnozu, ali se ne bi trebalo oslanjati na njih dok integracija koja ih posjeduje nije ispravna.",
            "example": "Numerički senzor temperature nije izravno alarmni ulaz. Stvorite pomoćnik Threshold ili predložak binarnog senzora u Home Assistantu, zatim povežite taj binarni senzor.",
            "body2": "Automatsko otkrivanje radnji navodi entitete light, switch, button, select, number, script, scene i siren. Registar mogućnosti može dodatno modelirati ciljeve lock, cover, fan, input_boolean i media_player kada su registrirani kroz podržane ili ručne tijekove rada.",
            "body": "Otkrivanje alarmnih ulaza prihvaća entitete binary_sensor. Prepoznaje klase uređaja vrata, otvora, pokreta, prozora, garažnih vrata, prisutnosti, dima, vlage, vibracije, plina, ugljikovog monoksida, sabotaže, brave, zvuka, problema, sigurnosti i baterije, dok ostali binarni senzori ostaju dostupni za namjeran ručni pregled."
          },
          "manualFallbacks": {
            "title": "8. Ručna dodavanja i zamjene",
            "bullet1": "Dodaj ručni alarmni senzor prihvaća točan ID entiteta binary_sensor.",
            "bullet4": "Ručni izvori događaja zahtijevaju točan naziv događaja i izričita mapiranja polja.",
            "bullet2": "Ručni ciljevi radnji zahtijevaju točan entitet ili put usluge i treba ih testirati konzervativno.",
            "bullet3": "Ručne usluge notify izostavljaju prefiks notify. kada obrazac tako opisuje ID usluge.",
            "warning": "Nikad ne lijepite pristupne tokene, lozinke, PIN-ove, vrijednosti oznaka, tajne webhookova ni vjerodajnice brokera u nazive ili podatke događaja.",
            "bullet5": "Ručni unos ostaje ovisan o integraciji Home Assistanta koja ga posjeduje i može postati nedostupan ako se taj entitet ili usluga preimenuje.",
            "example": "Ako je podržana usluga notify instalirana, ali nije otkrivena, dodajte njezinu točnu uslugu notify i pošaljite test niskog rizika u Obavijestima.",
            "body": "Ručna dodavanja postoje za entitete ili usluge koje sigurno otkrivanje ne može razvrstati. Zahtijevaju točne identifikatore i ne zaobilaze uobičajenu provjeru."
          },
          "statesTesting": {
            "title": "11. Stanja, dostupnost i testiranje",
            "bullet2": "Potvrdite da se entiteti događaja ažuriraju za svaki željeni pritisak ili gestu.",
            "bullet4": "Potvrdite da su usluge obavijesti omogućene i testirajte svaki konačni razriješeni uređaj.",
            "bullet5": "Ponovite testove nakon preimenovanja entiteta, ponovnog učitavanja integracija, ažuriranja firmwarea ili promjena registra.",
            "bullet1": "Prije povezivanja potvrdite da se binarni senzori prebacuju između isključeno i uključeno u Alatima za razvojne programere Home Assistanta.",
            "bullet3": "Potvrdite da ciljevi radnji izlažu očekivanu podržanu radnju i pregledajte upozorenja prije testiranja.",
            "example": "Vrata prikazana kao nedostupna treba popraviti u integraciji koja ih posjeduje prije testiranja načina alarma.",
            "body": "Stanje entiteta Home Assistanta su operativni podaci uživo. RUBISE ne čini nedostupan entitet pouzdanim njegovom registracijom."
          },
          "limits": {
            "title": "16. Ograničenja i napredne smjernice za Home Assistant",
            "bullet1": "Samo entiteti binary_sensor su izravni alarmni ulazi u ovom tijeku rada Uređaja.",
            "bullet3": "Prilagođeni događaji i ručne zamjenske usluge zahtijevaju napredno znanje Home Assistanta.",
            "bullet4": "Koristite pomoćnike Threshold ili Template Home Assistanta za normalizaciju nepodržanih podataka prije RUBISE-a.",
            "bullet5": "Koristite MQTT upravitelj, RF Bridge ili ESPHome upravitelj za konfiguraciju i dijagnostiku specifičnu za izvor.",
            "bullet2": "Otkrivanje se temelji na domeni i ne jamči da je fizički uređaj prikladan za sigurnosnu uporabu.",
            "bullet6": "RUBISE ne popravlja pokrivenost radija, isporuku mobilnih push obavijesti, firmware uređaja ni nedostupne integracije Home Assistanta.",
            "example": "Složene transformacije držite u pomoćnicima ili automatizacijama Home Assistanta, zatim RUBISE-u izložite mali, stabilan ugovor binarnog senzora, događaja ili usluge.",
            "body": "Uređaji namjerno pružaju sigurno uvođenje, a ne univerzalni uređivač entiteta ni graditelj automatizacija. Home Assistant ostaje odgovoran za integracije, pomoćnike, predloške, promjene registra entiteta i dostupnost usluga."
          },
          "unsupportedData": {
            "title": "10. Činjenje nepodržanih podataka kompatibilnima",
            "bullet3": "Dodijelite prikladnu klasu uređaja binarnog senzora kako bi Home Assistant smisleno prikazivao uključeno i isključeno.",
            "bullet1": "Koristite pomoćnik Threshold kada numerički senzor treba postati aktivan iznad ili ispod granice.",
            "bullet2": "Koristite predložak binarnog senzora za uvjete koji uključuju nekoliko entiteta ili nestandardna stanja.",
            "bullet4": "Koristite delay_on ili delay_off u predlošku binarnog senzora kada šum izvora treba namjerno stabilizirati.",
            "warning": "RUBISE koristi stanje binarnog senzora koje primi. Loš prag ili predložak može stvoriti lažne alarme ili sakriti stvarno stanje.",
            "body": "RUBISE alarmni ulazi su binarni izvori aktivnosti. Pretvorite numeričke, tekstualne ili složene podatke u smislen binarni senzor Home Assistanta prije povezivanja.",
            "example": "Trenutni obrazac YAML-a Home Assistanta: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Radije koristite pomoćnik Threshold kada je dovoljan jedan numerički prag."
          },
          "customEvents": {
            "title": "9. Izlazi događaja i automatizacije kompatibilnosti",
            "bullet1": "Koristite stabilan naziv događaja malim slovima koji odgovara pravilima provjere projekta i dokumentirajte slušatelja koji ga posjeduje.",
            "bullet3": "Minimalni izlaz izostavlja neobavezne pojedinosti za integracije kojima treba samo kontekst usmjeravanja i rezultata; standardni izlaz pruža uobičajena sigurna polja za rješavanje problema.",
            "bullet4": "Potrošači događaja moraju provjeriti verziju sheme i polja prije djelovanja te bi trebali zanemariti polja koja ne razumiju.",
            "example": "Stvorite cilj Izlaz događaja, slušajte njegov događaj u automatizaciji Home Assistanta, provjerite verziju omota i prosljeđujte samo polja koja odredište zahtijeva.",
            "warning": "Ne prosljeđujte cijeli omot događaja nepouzdanom sustavu. Čak i uređen kontekst obavijesti može otkriti informacije o kućanstvu, alarmu, događaju ili primatelju.",
            "bullet2": "Kanonski omot je verzioniran i ograničen. Identificira događaj, kategoriju, snimku cilja, prikazani sadržaj, pravilo, siguran kontekst i vremensku oznaku bez otkrivanja izvršivih tajni radnji.",
            "body": "Izlazi događaja omogućuju RUBISE-u da emitira događaj sabirnice Home Assistanta za automatizaciju ili most kompatibilnosti. Koriste isti model usmjeravanja obavijesti, ali ne pozivaju telefon, preglednik ni uslugu notify.",
            "bullet5": "Držite potrošače idempotentnima jer ponovna pokretanja, ponovni pokušaji ili duplicirani uzvodni događaji mogu utjecati na vanjske tijekove rada.",
            "body2": "Odaberite izravni način za podešeni naziv događaja ili dijeljeni način za zajednički RUBISE izlazni događaj. Standardni i minimalni predlošci određuju koliko je sigurnog konteksta uključeno."
          }
        },
        "openAria": "Otvori pomoć za Uređaje",
        "snapshot": {
          "notifications": "Ciljevi obavijesti",
          "current": "Trenutni prikaz Uređaja",
          "inputs": "Otkriveni binarni senzori",
          "events": "Otkriveni entiteti događaja",
          "outputs": "Otkriveni entiteti radnji"
        },
        "intro": "Saznajte kako RUBISE otkriva entitete Home Assistanta i povezuje alarmne senzore, ciljeve radnji, izvore događaja i odredišta obavijesti.",
        "safetyNote": "Uređaji su središte za uvođenje. Povezivanje entiteta mijenja RUBISE konfiguraciju, ali ovaj vodič samo za čitanje nikad ne sprema, ne testira niti upravlja uređajem."
      },
      "sensors": {
        "related": {
          "rfBridge": "Otvori RF Bridge",
          "sos": "Otvori SOS / prisilu",
          "zones": "Otvori Zone",
          "modes": "Otvori Načine",
          "sensorAlerts": "Otvori Upozorenja senzora",
          "history": "Otvori Povijest alarma",
          "mqttDiagnostics": "Otvori MQTT dijagnostiku",
          "recipes": "Otvori Okidače pametnog naoružavanja",
          "mqtt": "Otvori postavke MQTT senzora",
          "devices": "Otvori alarmne senzore u Uređajima"
        },
        "title": "Pomoć za senzore",
        "sections": {
          "bestPractices": {
            "title": "Najbolje prakse",
            "body": "Preferirajte izričit identitet, jedan izvor istine i konzervativne zadane vrijednosti.",
            "bullet2": "Izbjegavajte vraćanje zrcala kompatibilnosti u cjevovod iz kojeg potječu.",
            "bullet4": "Držite nepoznate ili nedostupne izvore izvan zaštićenih načina dok se ne provjere.",
            "bullet5": "Dokumentirajte ovisnosti zone, načina, upozorenja, SOS-a i recepta prije brisanja senzora.",
            "bullet1": "Koristite stabilne ID-ove i opisne nazive koji identificiraju fizičku lokaciju i svrhu.",
            "bullet3": "Odbacite zadržane ulaze alarma i provjerite MQTT ili izvore događaja na pouzdanoj mreži."
          },
          "troubleshooting": {
            "title": "Rješavanje problema",
            "body": "Pratite neuspjehe od prijenosa izvora do identiteta, mapiranja, pravila i konačnog ishoda alarma.",
            "bullet6": "Neočekivani duplikati: provjerite više povezivanja, prosljeđivanje događaja kompatibilnosti i zrcaljene entitete.",
            "bullet5": "RF neusklađenost: pregledajte upareni protokol/kod i svaki sukob integriranog i vanjskog kompatibilnog.",
            "bullet4": "HA entitet zanemaren: potvrdite da entitet još postoji, da je dostupan i da je ušao u podešeno aktivno stanje.",
            "bullet2": "Redak se pojavljuje, ali nema alarma: provjerite omogućeno stanje, smještaj samo za upozorenja, zonu, trenutni način, mapiranje događaja i stanje alarma.",
            "bullet3": "MQTT zanemaren: pregledajte spremnost pretplate, zastavicu retain, točno tekstualno mapiranje, JSON putanju, dijeljeni ID senzora i razlog dijagnostike.",
            "bullet1": "Nijedan redak se ne pojavljuje: potvrdite da je upravitelj izvora omogućen, pretplaćen ili sluša i koristi očekivanu temu, entitet, kod ili vrstu događaja."
          },
          "sources": {
            "title": "Vlasništvo izvora",
            "bullet3": "HA entitet: Home Assistant posjeduje izvorni entitet; RUBISE promatra njegovo stanje preko povezivanja.",
            "bullet4": "Prilagođeno: RUBISE ili vanjska integracija posjeduje isporuku događaja za ručno stvoren identitet.",
            "bullet5": "Neupravljano: aktivnost postoji bez kanonskog upravljanog zapisa i nije automatski pouzdana.",
            "bullet1": "Integrirani RF Bridge: RF Bridge posjeduje uparivanje i radijske metapodatke; Upravitelj senzora zrcali upravljani identitet.",
            "bullet6": "Normalizacija vanjskih događaja: mapiranje prevodi odabrani događaj Home Assistanta u događaj upravljanog senzora.",
            "bullet2": "MQTT: MQTT upravitelj posjeduje pretplate i prijenos sadržaja; povezivanje Senzora mapira sadržaje u normalizirane događaje.",
            "body": "Oznaka izvora govori koji podsustav posjeduje otkrivanje i prijenos. Upravitelj senzora posjeduje zajednički identitet i pravila alarma."
          },
          "ha": {
            "title": "Senzori entiteta Home Assistanta",
            "bullet3": "Odaberite aktivna stanja koja odgovaraju stvarnoj domeni i klasi uređaja entiteta.",
            "bullet1": "Koristite Uređaji → Alarmni senzori za otkrivanje i povezivanje podržanih entiteta binary_sensor.",
            "bullet4": "Ne povezujte zrcalo kompatibilnosti koje je stvorio RUBISE natrag u isti cjevovod senzora.",
            "body": "Povezivanja entiteta Home Assistanta promatraju postojeći entitet i prevode podešena aktivna stanja u RUBISE događaje.",
            "bullet2": "Izvorni entitet ostaje u vlasništvu Home Assistanta; njegovo brisanje tamo ostavlja RUBISE povezivanje nedostupnim dok se ne popravi ili ukloni."
          },
          "zonesModes": {
            "title": "Zone i načini naoružavanja",
            "bullet2": "Premještanje senzora mijenja koja se pravila načina na razini zone primjenjuju na njega.",
            "bullet3": "Iznimke senzora specifične za način mogu nadjačati šire ponašanje zone.",
            "bullet1": "Novi senzori mogu započeti u Nedodijeljeno dok ih namjerno ne smjestite.",
            "body": "Zone grupiraju senzore po području ili svrsi. Načini naoružavanja određuju koje su zone i iznimke senzora zaštićene.",
            "bullet4": "Pregledajte pravilo odgode ulaza i trenutnog okidanja nakon promjene zone senzora vrata, perimetra ili unutrašnjosti."
          },
          "edgeCases": {
            "title": "Važni rubni slučajevi",
            "bullet2": "Nedostupan entitet Home Assistanta ne može dati svježi prijelaz.",
            "bullet3": "Zadržana MQTT poruka može biti primljena, ali namjerno odbijena.",
            "bullet1": "Onemogućeni senzor i dalje može imati staru povijest, ali ne sudjeluje uobičajeno.",
            "bullet5": "Brisanje i ponovno stvaranje ID-a predstavlja novu instancu senzora čak i kada se vidljivi ID ponovno koristi.",
            "body": "Izvor može biti ispravan dok njegovo povezivanje ili pravilo sprječava ishod alarma, a može se dogoditi i obrnuto.",
            "bullet4": "Dva povezivanja za jedan identitet mogu izazvati duplicirane aktivnosti osim ako izvor ne pruža stabilne ID-ove događaja ili ponašanje stanke."
          },
          "security": {
            "title": "Sigurnost i privatnost",
            "bullet1": "Koristite autentificirani MQTT, ograničen mrežni pristup, točne teme i nezadržane sigurnosne poruke.",
            "bullet4": "Koristite najmanje ovlasti za vanjske integracije i onemogućite ugroženi izvor prije njegovog istraživanja.",
            "bullet2": "Zaštitite izmjene senzora, brisanje, mapiranja vanjskih događaja i postavke izvora postojećim pravilom Zaključavanja konfiguracije.",
            "bullet3": "Uobičajena dijagnostika ne bi trebala otkrivati sirove sadržaje, vjerodajnice, PIN-ove, oznake, tajne webhookova ni koordinate.",
            "body": "Ulazi senzora mogu pokrenuti sigurnosne radnje, pa se prijenosi i pristup konfiguraciji moraju tretirati kao pouzdane kontrolne površine.",
            "warning": "Pouzdan prijenos ne čini svaki dolazni ID senzora pouzdanim. Identitet i pravila i dalje se moraju namjerno podesiti."
          },
          "useCases": {
            "title": "Uobičajeni obrasci postavljanja",
            "body": "Odaberite jedan jasan put vlasništva za svaki fizički izvor.",
            "bullet5": "Integracija događaja treće strane: mapiranje vanjskog događaja na stabilan upravljani ID.",
            "bullet2": "Unutarnji PIR: mapiranje pokreta aktivno/neaktivno s grupiranjem aktivnosti radi čitljive povijesti.",
            "bullet4": "Postojeći MQTT uređaj: povezivanje točne teme po senzoru uz onemogućene zadržane poruke.",
            "bullet1": "Kontakt vrata: mapiranje otvoreno/zatvoreno sa stanjem, zona ulaza ili perimetra, neobavezna odgoda ulaza.",
            "bullet3": "Senzor dima ili vode: izričito mapiranje otkriveno/mirno, upozorenja usmjerena na sigurnost i pažljivo odabrano sudjelovanje u alarmu."
          },
          "custom": {
            "title": "Prilagođeni upravljani senzori",
            "bullet3": "Vanjska integracija ostaje odgovorna za pouzdanu isporuku i deduplikaciju.",
            "bullet1": "Prilagođeni senzor bez povezivanja je neaktivan dok ubrizgavanje ili integracija ne pošalje aktivnost.",
            "warning": "Ručno ubrizgavanje je operativni test i može okinuti alarm kada to trenutno pravilo dopušta.",
            "bullet2": "Zadržite isti ID senzora tijekom života jednog fizičkog izvora kako bi zone, povijest i pravila ostali usklađeni.",
            "body": "Prilagođeni senzor je stabilan upravljani identitet za ručno testiranje ili vanjsku integraciju koja ne koristi ugrađenog upravitelja izvora."
          },
          "overview": {
            "title": "Što radi Upravitelj senzora",
            "bullet3": "Sama povijest aktivnosti ne čini nepoznati izvor automatski pouzdanim ni sposobnim za alarm.",
            "bullet2": "RF Bridge, MQTT, entiteti Home Assistanta, prilagođene integracije i vanjski događaji ulaze u jedan normalizirani cjevovod senzora.",
            "bullet1": "Upravljani senzor ima stabilan ID senzora, prikazni naziv, vrstu, omogućeno stanje, metapodatke izvora, povezivanja i kontekst pravila.",
            "body": "Upravitelj senzora je kanonski registar identiteta senzora i pravila alarma. Odjeljci izvora su prikazi istih upravljanih zapisa, a ne zasebne baze senzora."
          },
          "controls": {
            "title": "Što kontrole mijenjaju",
            "warning": "Ubrizgavanje aktivnosti koristi pravi cjevovod senzora. Koristite ga samo za namjeran test.",
            "bullet2": "Poništi statistiku briše izvedene brojače, a ne upravljani senzor ni njegovu konfiguraciju.",
            "bullet4": "Izbriši je svjestan izvora i nakon potvrde uklanja upravljani zapis zajedno s posjedovanim referencama.",
            "body": "Uredi mijenja polja identiteta i pravila. Kontrole povezivanja mijenjaju kako izvor dolazi do tog identiteta.",
            "bullet3": "Očisti povijest uklanja zabilježenu aktivnost prema zaštitama održavanja, a ne definiciju senzora.",
            "bullet1": "Omogući ili onemogući određuje sudjeluje li senzor u uobičajenoj obradi; ne briše povijest."
          },
          "mqtt": {
            "title": "MQTT senzori i povezivanja",
            "bullet4": "Zadržane sigurnosne poruke prema zadanim postavkama se odbijaju kako bi se spriječila ponovna reprodukcija nakon ponovnog pokretanja.",
            "bullet3": "Dijeljene teme mogu zahtijevati odgovarajući ID senzora kako bi jedna poruka stigla samo do namijenjenog povezivanja.",
            "warning": "Nikad ne objavljujte naredbe, vjerodajnice, skeniranja oznaka ili događaje aktivnih alarmnih senzora sa zastavicom MQTT retain.",
            "bullet1": "Povezivanje po senzoru pretplaćuje se na jednu točnu, nerezerviranu temu i mapira podešene tekstualne ili JSON vrijednosti.",
            "bullet2": "Tekstualna mapiranja su točna i prema zadanim postavkama razlikuju velika i mala slova. JSON putanje su jednostavne putanje svojstava odvojene točkama, a ne potpuni JSONPath izrazi.",
            "bullet5": "Neispravni, nemapirani, neusklađeni, zadržani ili nepretplaćeni sadržaji ne okidaju alarm; za siguran razlog pregledajte MQTT dijagnostiku.",
            "body": "MQTT može isporučiti normalizirane generičke događaje senzora ili jednostavne sadržaje stanja po senzoru. Oba puta ulaze u uobičajeni cjevovod upravljanih senzora."
          },
          "unmanaged": {
            "title": "Neupravljani izvori aktivnosti",
            "bullet2": "Promovirajte izvor tek nakon što utvrdite njegovo podrijetlo, vrstu i namijenjenu zonu.",
            "bullet1": "Vidljivi su za pregled i dijagnostiku, ali nisu automatski pouzdani kao uobičajeni alarmni senzori.",
            "bullet3": "Pravila automatskog promoviranja treba ograničiti na pouzdane prijenose i dobro oblikovane normalizirane događaje.",
            "body": "Neupravljani redci pojavili su se u aktivnosti ili statistici, ali još nemaju kanonski upravljani zapis senzora.",
            "warning": "Nepoznat ID može biti šum, zastarjela integracija ili nepouzdan izvor događaja. Istražite ga prije promoviranja."
          },
          "externalEvents": {
            "title": "Normalizacija vanjskih događaja",
            "bullet3": "Pretpregled provjerava mapiranje bez slanja događaja alarma.",
            "bullet4": "Postupanje s nepoznatim senzorom određuje hoće li se novi identitet zanemariti, pregledati ili promovirati.",
            "warning": "Normalizirajte događaje samo iz pouzdanih integracija. Inače događaj Home Assistanta može postati ulaz alarma.",
            "bullet2": "Koristite statični ID senzora za jedan namjenski izvor ili dinamičku putanju za pouzdan tok događaja s više senzora.",
            "body": "Mapiranje vanjskog događaja sluša jednu vrstu događaja Home Assistanta i pretvara njegova polja u normalizirani događaj RUBISE senzora.",
            "bullet1": "Podesite vrstu događaja plus putanje svojstava za ID senzora i događaj; naziv, vrsta, stanje i vremenska oznaka su neobavezni."
          },
          "testing": {
            "title": "Sigurno dodavanje i testiranje senzora",
            "bullet4": "Tijekom svakog testa alarma uživo držite dostupnu ovlaštenu metodu razoružavanja.",
            "warning": "Alati pretpregleda ne mijenjaju stanje; Ubrizgavanje aktivnosti i pravi događaji izvora mijenjaju.",
            "bullet1": "Prvo koristite RF uparivanje, MQTT dijagnostiku, stanje entiteta Home Assistanta ili vlastiti test integracije izvora.",
            "bullet2": "Potvrdite upravljani ID, vrstu, omogućeno stanje, zonu, sudjelovanje u načinima i očekivano mapiranje aktivno/mirno.",
            "bullet3": "Prvi test fizičke aktivnosti obavite dok je razoružano i provjerite povijest prije testiranja kontroliranog naoružanog načina.",
            "body": "Počnite s vlasnikom izvora, stvorite ili otkrijte identitet, provjerite njegovo povezivanje, zatim potvrdite pravila prije naoružanog testa."
          },
          "pipeline": {
            "title": "Normalizirani cjevovod događaja",
            "bullet4": "Normalizirani događaj može ažurirati stanje i povijest bez okidanja alarma.",
            "bullet1": "Prijenos izvora prima događaj, zatim ga razrješava na upravljani identitet senzora.",
            "bullet2": "Vrsta senzora i mapirani događaj određuju ponašanje aktivno, neaktivno, otvoreno, zatvoreno, otkriveno ili mirno.",
            "bullet3": "Omogućeno stanje, smještaj samo za upozorenja, članstvo u zoni, pravilo načina, odgoda ulaza i druge zaštite odlučuju o ishodu.",
            "body": "RUBISE prevodi svaki podržani izvor u normalizirani događaj senzora prije primjene pravila senzora, zone, načina i alarma."
          },
          "identity": {
            "title": "Identitet senzora i stabilni ID-ovi",
            "bullet1": "Promjena prikaznog naziva ne mijenja ID senzora.",
            "bullet3": "Pravo upravljano brisanje uklanja posjedovane reference i oslobađa ID za namjernu ponovnu uporabu.",
            "warning": "Ne kodirajte PIN-ove, oznake, vjerodajnice, koordinate ili druge tajne u ID-ove ili nazive senzora.",
            "bullet2": "Nekoliko povezivanja može hraniti isti upravljani identitet kada predstavljaju isti fizički senzor.",
            "body": "ID senzora je RUBISE-ov interni ugovor kroz povezivanja, zone, načine, povijest, upozorenja, recepte i integracije."
          },
          "states": {
            "title": "Vrste senzora, stanja i događaji",
            "bullet1": "Izvori vrata, kontakata i prozora obično se mapiraju na otvoreno i zatvoreno.",
            "bullet4": "Nepoznate vrste obrađuju se konzervativno dok se njihovo značenje ne podesi.",
            "bullet3": "Dim, ugljikov monoksid, voda i vibracija trebaju koristiti izričita mapiranja otkriveno/mirno ili mokro/suho.",
            "bullet5": "Daljinski i gumbni događaji zahtijevaju izričito pravilo prije nego smiju tražiti radnje alarma, SOS-a ili recepta.",
            "bullet2": "Izvori pokreta i PIR obično se mapiraju na aktivno i neaktivno; ponovljena aktivnost može se grupirati za prikaz bez odgode prvog događaja alarma.",
            "body": "Vrsta senzora daje događajima značenje. Vrata i kontakti imaju stanje; pokret, vibracija, dim, voda i daljinski ulazi mogu koristiti različite semantike aktivnog i mirnog."
          },
          "sosRecipes": {
            "title": "SOS, Recepti i daljinski ulazi",
            "bullet3": "Daljinskim i gumbnim senzorima treba dodijeliti jednu jasnu svrhu kako bi se izbjegle duplicirane radnje.",
            "body": "Izvori hitnih slučajeva i okidači automatizacije koriste izričita pravila povrh identiteta upravljanog senzora.",
            "bullet1": "SOS / prisila izvori podešavaju se zasebno i mogu biti samo za hitne slučajeve ili sudjelovati i u alarmu.",
            "warning": "Testirajte ulaze hitnih slučajeva i automatizacije tek nakon upozoravanja svake osobe koja može primiti obavijesti ili hardverske radnje.",
            "bullet2": "Okidači pametnog naoružavanja mogu tražiti naoružavanje kroz uobičajeni cjevovod alarma; nikad ne zaobilaze njegova pravila stanja i autorizacije."
          },
          "history": {
            "title": "Povijest, statistika i toplinska karta",
            "bullet4": "Povijest alarma bilježi ishode alarma, a ne svaku poruku na razini prijenosa.",
            "bullet3": "RF dijagnostika i zapisnici izvora mogu zadržati kontekst prijenosa odvojeno od uobičajene povijesti senzora.",
            "bullet2": "Poništavanje statistike, čišćenje povijesti aktivnosti, čišćenje toplinske karte i upravljano brisanje su zasebne operacije.",
            "bullet1": "Grupiranje aktivnosti mijenja samo prikaz; prvi normalizirani događaj i dalje odmah ulazi u procjenu alarma.",
            "body": "Aktivnost senzora podržava nedavnu aktivnost, povijest senzora, statistiku, analitiku toplinske karte i kontekst događaja alarma."
          },
          "rf": {
            "title": "Integrirani i vanjski RF senzori",
            "warning": "Potvrdite protokol, kod, vrstu senzora i zonu prije testiranja RF izvora dok je naoružano.",
            "bullet3": "Vanjski događaji kompatibilnosti su samo izlazni i nikad se ne prihvaćaju natrag u RUBISE kao RF opažanja.",
            "bullet4": "Brisanje integriranog RF senzora uklanja njegov upareni zapis RF Bridgea kroz upravitelja koji ga posjeduje.",
            "bullet1": "Ovdje uredite upravljani naziv ili vrstu; integrirani RF metapodaci sinkroniziraju se natrag u upareni zapis.",
            "bullet2": "Neobavezni RF binarni senzori Home Assistanta su zrcala kompatibilnosti, a ne drugi izvor koji bi trebalo vraćati u RUBISE.",
            "body": "Uparite i dijagnosticirajte integrirane 433 MHz senzore u RF Bridgeu. Upareni zapis zrcali se u Upravitelja senzora s istim stabilnim ID-om senzora."
          },
          "alerts": {
            "title": "Upozorenja senzora i senzori samo za upozorenja",
            "bullet2": "Aktivnost samo za upozorenja i dalje se može pojaviti u povijesti senzora i dijagnostici.",
            "bullet3": "Rasporedi, stanke, ciljevi i ponašanje isporuke pripadaju pravilu Upozorenja senzora.",
            "warning": "Premještanje zaštićenog senzora u samo upozorenja uklanja ga iz okidanja alarma u svakom načinu.",
            "body": "Upozorenja senzora mogu obavijestiti o aktivnosti senzora neovisno o glavnom životnom ciklusu alarma.",
            "bullet1": "Skrivena zona samo za upozorenja drži senzor dostupnim Upozorenjima senzora uz isključivanje iz uobičajenog okidanja alarma."
          }
        },
        "snapshot": {
          "managed": "Upravljani senzori",
          "enabled": "Omogućeni senzori",
          "alertOnly": "Senzori samo za upozorenja",
          "unassigned": "Nedodijeljeni senzori",
          "externalMappings": "Mapiranja vanjskih događaja",
          "unmanaged": "Neupravljani izvori aktivnosti"
        },
        "intro": "Razumijte identitet senzora, vlasništvo izvora, povezivanja, sudjelovanje u alarmu, testiranje i sigurno uklanjanje u RUBISE Home Alarmu.",
        "safetyNote": "Promjene senzora mogu promijeniti što okida alarm. Pregledajte zonu senzora, omogućeno stanje, povezivanja i sudjelovanje u načinima prije nego se oslonite na njega."
      },
      "cameras": {
        "snapshot": {
          "managed": "Upravljane kamere",
          "alerts": "Kanali s uključenim upozorenjima",
          "alarm": "Kanali s uključenim alarmom"
        },
        "related": {
          "sensors": "Otvori Senzore",
          "zones": "Otvori Zone",
          "modes": "Otvori Načine",
          "alerts": "Otvori Upozorenja senzora",
          "cameras": "Otvori Kamere"
        },
        "sections": {
          "testing": {
            "title": "Testiranje",
            "bullet1": "Test ne potiskuje produkcijsku obradu alarma. Testirajte pažljivo dok je naoružano.",
            "bullet2": "Pregledajte zadnju detekciju, dostupnost izvora, dubinu reda i status ponovnog povezivanja ONVIF-a.",
            "body": "Pokrenite pasivni test detekcije kamere, zasebno aktivirajte Osobu i generički Pokret te potvrdite da samo podešeni senzor Osoba ulazi u put alarma."
          },
          "privacy": {
            "title": "Privatnost",
            "warning": "Ne stavljajte URL-ove tokova s lozinkama u nazive kamera, teme ili oznake ručnih izvora.",
            "body": "RUBISE pohranjuje identitet kamere, vrstu detekcije, vremensku oznaku i kontekst alarma. Ne snima video, zvuk, lica ni slike postavljanja."
          },
          "onvif": {
            "title": "Izravni ONVIF",
            "bullet1": "Otkrijte lokalni uređaj ili unesite njegovu privatnu IP adresu i port, testirajte vjerodajnice, zatim pregledajte profile i teme.",
            "bullet3": "Vjerodajnice drži HA konfiguracijski unos, a ne RUBISE-ov registar kamera niti prijenosna sigurnosna kopija Senzora.",
            "bullet2": "Izravne teme počinju samo kao dijagnostika. Promatrajte stvarnu temu i točnu logičku stavku prije promoviranja kanala Osoba.",
            "warning": "Neuspjela ONVIF veza utječe samo na tu izravnu kameru; ponovno povežite vjerodajnice nakon vraćanja na drugu HA instalaciju.",
            "body": "Koristite HA ONVIF entitete kada je kamera već podešena u Home Assistantu. Izravni ONVIF je za lokalne kamere kojima treba zasebni put događaja."
          },
          "sources": {
            "title": "Izvori kamere",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC i snimke su putovi medija, a ne izvori detekcije.",
            "bullet1": "Koristite ručno povezivanje za NVR-ove, predložak entitete i analitiku izvan uređaja kamere. Odvojite kanal u Upravitelju senzora kada treba drugu zonu.",
            "body": "Uređaji kamera Home Assistanta automatski izlažu binarne senzore i entitete događaja istog uređaja, uključujući uređaje s više ONVIF video profila."
          },
          "overview": {
            "title": "Vlasništvo nad kamerom",
            "body": "Kamera je uređaj s neovisnim mogućnostima medija i detekcije. RUBISE koristi metapodatke detekcije; Home Assistant i integracija kamere posjeduju video, kodeke, tokove i kontrole proizvođača."
          },
          "alerts": {
            "title": "Upozorenja i zdravlje",
            "bullet1": "Zdravlje sustava upozorava kada nedostaje ili je nedostupan omogućen, aktivno korišten izvor detekcije kamere.",
            "body": "Upozorenje i Okidanje alarma neovisne su kontrole kanala. Pravila Upozorenja senzora mogu ciljati točne kanale na jednom Senzoru kamere. Medij izvan mreže sam po sebi ne opoziva ispravan entitet detekcije."
          },
          "media": {
            "title": "Mediji i kontrole",
            "bullet2": "Za kontrole proizvođača i postavke toka koristite integraciju Home Assistanta koja je posjeduje.",
            "bullet1": "Izvor samo s videom ne može okinuti alarm bez entiteta detekcije.",
            "body": "Otvori kameru koristi prikaz kamere Home Assistanta. Snimi sliku traži jednokratnu HA proxy sliku za postavljanje i ne sprema je u RUBISE."
          },
          "recovery": {
            "title": "Popravak i oporavak",
            "bullet2": "Prijenosne sigurnosne kopije Senzora sadrže metapodatke kamera i kanale, ali ne izravne ONVIF lozinke.",
            "bullet1": "Onemogućene kamere zadržavaju svoje zapise, ali ne obrađuju događaje. Isključene kamere ostaju izvan aktivnog otkrivanja.",
            "body": "Osvježite mogućnosti za dodavanje novih HA entiteta detekcije bez zamjene postojećih mapiranja. Ponovno povežite postojeći kanal radi očuvanja njegovog ID-a u Upravitelju senzora."
          },
          "personOnly": {
            "title": "Postavljanje alarma samo za osobu",
            "warning": "Novi kanali se promatraju pasivno; rute upozorenja i alarma počinju isključene.",
            "bullet1": "Ostavite generički Pokret samo promatran ili uključite Upozorenja senzora bez uključivanja okidanja alarma.",
            "bullet2": "Naziv kanala može sugerirati detekciju osobe, ali ne dokazuje da se događaji isporučuju. Prvo provjerite prijelaz uživo.",
            "body": "Upišite kameru, uključite Okidanje alarma na njezinom uočenom kanalu Osoba, zatim dodijelite njezin upravljani Senzor kamere zoni ulaza u Senzorima ili Zonama. Tamo odaberite sudjelovanje u naoružanim načinima."
          }
        },
        "title": "Pomoć za kamere",
        "intro": "Povežite detekcije kamera s RUBISE-om bez premještanja prijenosa videa ili analize u alarmnu integraciju.",
        "safetyNote": "Promjene detekcije kamera mogu utjecati na pokrivenost alarmom. Provjerite točan izvor Osoba i njegovu zonu prije nego se oslonite na njega."
      }
    },
    "notificationDependencyHealth": {
      "action": "Pregledaj uklonjene uređaje",
      "notifications": "Ruta obavijesti zahvaćenih uklonjenim uređajima: {{count}}. Pregledajte vraćanje ili zamijenite rute.",
      "notifications_one": "Ruta obavijesti zahvaćenih uklonjenim uređajima: {{count}}. Pregledajte vraćanje ili zamijenite rute.",
      "notifications_few": "Ruta obavijesti zahvaćenih uklonjenim uređajima: {{count}}. Pregledajte vraćanje ili zamijenite rute.",
      "recipes": "Ovisnosti obavijesti Pametnog naoružavanja ili Brzog naoružavanja zahvaćenih uklonjenim uređajima: {{count}}.",
      "recipes_one": "Ovisnost obavijesti Pametnog naoružavanja ili Brzog naoružavanja zahvaćena uklonjenim uređajima: {{count}}.",
      "recipes_few": "Ovisnosti obavijesti Pametnog naoružavanja ili Brzog naoružavanja zahvaćene uklonjenim uređajima: {{count}}.",
      "sos": "Ovisnosti isporuke SOS-a ili pouzdanih uređaja zahvaćenih uklonjenim uređajima: {{count}}. Sigurnosna ovlast zahtijeva ručno ponovno odobrenje.",
      "sos_one": "Ovisnost isporuke SOS-a ili pouzdanog uređaja zahvaćena uklonjenim uređajima: {{count}}. Sigurnosna ovlast zahtijeva ručno ponovno odobrenje.",
      "sos_few": "Ovisnosti isporuke SOS-a ili pouzdanih uređaja zahvaćene uklonjenim uređajima: {{count}}. Sigurnosna ovlast zahtijeva ručno ponovno odobrenje."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Pregledaj oporavak",
        "package": "Uvezi šifrirani paket",
        "export": "Izvezi šifrirani paket",
        "apply": "Vrati odgovarajuće unose",
        "raw": "Vrati sirovi trezor i ključ",
        "download": "Preuzmi šifrirani paket"
      },
      "title": "Oporavak trezora otiska prsta",
      "raw": {
        "vault": "Datoteka sirovog trezora otiska prsta",
        "key": "Datoteka sirovog ključa trezora otiska prsta"
      },
      "package": {
        "file": "Šifrirani paket za oporavak",
        "passphrase": "Lozinka paketa za oporavak",
        "newPassphrase": "Nova lozinka paketa za oporavak"
      },
      "errors": {
        "fileRequired": "Odaberite svaku potrebnu datoteku za oporavak.",
        "fileTooLarge": "Datoteke za oporavak otiska prsta moraju biti 4 MB ili manje."
      },
      "preview": "Podudarno: {{matched}}, sukobi: {{conflicts}}, zanemareno: {{ignored}}.",
      "exported": "Šifrirani paket za oporavak otiska prsta preuzet.",
      "acknowledgement": "Razumijem da ova operacija rukuje višekratno upotrebljivim materijalom za autorizaciju modula.",
      "description": "Oporavite višekratno upotrebljiv materijal za autorizaciju Grow modula odvojeno od uobičajenih prenosivih sigurnosnih kopija.",
      "restored": "Nedostajući odgovarajući unosi trezora vraćeni. Svaki zahvaćeni čitač sada zahtijeva novu provjeru uživo.",
      "warning": "Ovaj materijal može autorizirati zaštićene module otiska prsta. Izvezene pakete čuvajte izvan mreže i nikad ih ne uključujte u dijagnostiku ili uobičajene sigurnosne kopije."
    },
    "mqttWizard": {
      "title": "Dodaj MQTT senzor",
      "steps": {
        "confirm": "Potvrdi",
        "details": "Naziv",
        "done": "Gotovo",
        "listen": "Slušaj",
        "ecosystem": "Vrsta uređaja",
        "import": "Odaberi uređaje",
        "test": "Test",
        "protect": "Zaštita"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Senzori koje prima radijski prijemnik rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly senzori vrata, prozora i pokreta te Shelly ulazi."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota prekidači i ulazi spojeni na kontakt vrata, prozora ili pokreta."
        },
        "generic": {
          "name": "Drugi uređaj",
          "description": "Bilo koji drugi uređaj: unesite temu koju treba slušati."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee senzori preko Zigbee2MQTT-a. Možete ih uvesti i sve odjednom."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz senzori koje prima Sonoff RF Bridge s Tasmotom."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binarni senzori koji objavljuju na MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz senzori koje prima OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Uređaj",
        "topic": "Tema",
        "code": "Kod",
        "sensorType": "Vrsta senzora",
        "name": "Naziv",
        "sensorId": "ID senzora",
        "stateField": "Polje stanja",
        "health": "Prijava zdravlja",
        "learnTopic": "Tema za slušanje",
        "baseTopicHelp": "Obično zigbee2mqtt.",
        "baseTopic": "Osnovna tema Zigbee2MQTT-a",
        "sensorIdHelp": "Mala slova, brojevi i podcrte.",
        "learnTopicHelp": "Na primjer home/garage/#. Zamjenski znak za cijeli broker nije dopušten.",
        "protection": "Zaštita",
        "advanced": "Napredno"
      },
      "actions": {
        "listen": "Počni slušati",
        "stop": "Zaustavi",
        "back": "Natrag",
        "next": "Dalje",
        "add": "Dodaj senzor",
        "refresh": "Osvježi",
        "useSecondCode": "Koristi ga",
        "finish": "Završi",
        "saving": "Spremanje…",
        "addAnother": "Dodaj još jedan",
        "listenAgain": "Slušaj ponovno",
        "importDevices": "Uvezi uređaje",
        "importSelected": "Uvezi: {{count}}",
        "importSelected_one": "Uvezi: {{count}}",
        "importSelected_few": "Uvezi: {{count}}",
        "swap": "Zamijeni dvije vrijednosti",
        "advanced": "Postavi ručno umjesto toga",
        "turnOnInput": "Uključi MQTT ulaz senzora",
        "walkTest": "Pokreni potpuni test hodanja"
      },
      "values": {
        "open": "Otvoreno",
        "closed": "Zatvoreno",
        "detected": "Otkriveno",
        "clear": "Mirno",
        "active": "Aktivno",
        "inactive": "Neaktivno",
        "wet": "Mokro",
        "dry": "Suho"
      },
      "healthParts": {
        "availability": "na mreži/izvan mreže",
        "none": "nema",
        "tamper": "sabotaža",
        "signal": "signal",
        "battery": "baterija"
      },
      "badges": {
        "likely": "Najvjerojatnije",
        "alreadyAdded": "Već dodano",
        "bothStates": "Viđena oba stanja",
        "messages": "Poruka: {{count}}",
        "messages_one": "Poruka: {{count}}",
        "messages_few": "Poruke: {{count}}"
      },
      "codeLabel": "Kod {{code}}",
      "errors": {
        "nameRequired": "Unesite naziv.",
        "unknown_preset": "Nepoznata vrsta uređaja.",
        "invalid_topic": "Tema nije valjana.",
        "nothingSelected": "Odaberite barem jedan uređaj.",
        "topic_required": "Unesite temu za slušanje.",
        "invalid_base_topic": "Osnovna tema nije valjana.",
        "sensor_id_exists": "Senzor s ovim ID-om već postoji.",
        "generic": "MQTT senzor se nije mogao postaviti.",
        "noActiveValue": "Za okinuto stanje nije zabilježena nijedna vrijednost.",
        "binding_overlap": "Drugi senzor već koristi ovu temu i vrijednost.",
        "idFormat": "Koristite mala slova, brojeve i podcrte za ID senzora.",
        "topic_too_broad": "Ta tema slušala bi cijeli broker. Koristite užu temu.",
        "mqtt_unavailable": "MQTT most ne radi. Prvo uključite MQTT most u MQTT upravitelju.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT nije odgovorio. Provjerite osnovnu temu i radi li Zigbee2MQTT.",
        "mqtt_bridge_off": "MQTT ulaz senzora je isključen. Prvo ga uključite.",
        "unknown_zone": "Ta zona više ne postoji. Odaberite drugu.",
        "invalid_protection": "Odaberite kako senzor treba štititi vaš dom.",
        "ha_mqtt_not_set_up": "MQTT integracija Home Assistanta nije postavljena. Prvo je dodajte u Postavke → Uređaji i usluge.",
        "broker_disconnected": "Home Assistant nije povezan s MQTT brokerom. Provjerite broker i MQTT integraciju."
      },
      "listenEnded": "Slušanje zaustavljeno",
      "confirmed": "Oba stanja potvrđena.",
      "waiting": "Čeka se senzor…",
      "done": "Dodano senzora: {{count}}.",
      "done_one": "Dodan senzor: {{count}}.",
      "done_few": "Dodana senzora: {{count}}.",
      "listening": "Slušanje… preostalo {{seconds}} s",
      "autoClears": "Samo se vraća u mirno nakon {{seconds}} s",
      "loadingDevices": "Čitanje popisa uređaja Zigbee2MQTT…",
      "noDevices": "Nisu pronađeni podržani Zigbee2MQTT senzori.",
      "willTurnOnInput": "MQTT ulaz senzora bit će uključen kada spremite.",
      "nothingHeard": "Ništa nije čuveno. Provjerite vrstu uređaja i slušajte ponovno.",
      "triggerNow": {
        "openmqttgateway": "Sada aktivirajte senzor: otvorite vrata ili pritisnite gumb daljinskog.",
        "rtl_433": "Sada aktivirajte senzor: otvorite vrata ili pritisnite gumb daljinskog.",
        "generic": "Sada aktivirajte senzor. Uređaji koji pošalju poruku pojavljuju se u nastavku.",
        "tasmota": "Sada aktivirajte senzor: otvorite vrata ili prozor ili pritisnite gumb.",
        "esphome": "Sada aktivirajte senzor: otvorite vrata ili prozor ili prođite pokraj senzora pokreta.",
        "shelly": "Sada aktivirajte senzor: otvorite vrata ili prozor ili prođite pokraj senzora pokreta.",
        "zigbee2mqtt": "Sada aktivirajte senzor: otvorite vrata ili prozor, prošećite ispred senzora pokreta ili pritisnite gumb.",
        "tasmota_rf": "Sada aktivirajte senzor: otvorite vrata ili pritisnite gumb daljinskog. RF senzori nekoliko puta ponavljaju svoj kod; to je normalno."
      },
      "unconfirmedNote": "Viđeno je samo jedno stanje. Možete nastaviti, ali prvo provjerite vrijednosti.",
      "inputOff": "MQTT ulaz senzora je isključen, pa MQTT senzori još ne mogu doprijeti do alarma.",
      "doOpposite": "Sada učinite suprotno (zatvorite vrata ili prozor) kako bi RUBISE mogao potvrditi oba stanja.",
      "ecosystemIntro": "Odakle senzor šalje svoje MQTT poruke? RUBISE za vas popunjava temu i vrijednosti.",
      "importIntro": "Odaberite senzore za dodavanje. Svaki dobiva polje stanja, vrijednosti otvoreno/zatvoreno, dostupnost i bateriju podešene za vas.",
      "secondCode": "Drugi kod ({{code}}) stigao je odmah nakon ovog. Ako je ovo senzor vrata s odvojenim kodovima za otvoreno i zatvoreno, koristite ga kao kod za zatvoreno.",
      "readiness": {
        "blocked": {
          "input": "MQTT ulaz senzora je isključen, pa MQTT senzori još ne mogu doprijeti do alarma.",
          "broker": "Home Assistant trenutno ne može doći do vašeg MQTT brokera.",
          "haMqtt": "MQTT integracija Home Assistanta još nije postavljena, pa RUBISE ne može čuti nijedan MQTT uređaj."
        },
        "haMqtt": {
          "fix": "Postavi MQTT",
          "label": "MQTT integracija Home Assistanta",
          "help": "Dodajte MQTT integraciju (na primjer s dodatkom Mosquitto broker) u Postavke → Uređaji i usluge."
        },
        "title": "Prije nego počnete",
        "broker": {
          "fix": "Otvori MQTT postavke",
          "label": "Povezano s MQTT brokerom",
          "help": "Provjerite radi li broker i jesu li adresa, korisničko ime i lozinka MQTT integracije ispravni."
        },
        "input": {
          "label": "RUBISE MQTT ulaz senzora",
          "help": "Uključuje MQTT most i povezivanja po senzoru."
        },
        "allReady": "MQTT je povezan i ulaz senzora je uključen."
      },
      "test": {
        "waiting": "Čeka se senzor…",
        "message": "poruka",
        "received": "Primljeno: {{state}}",
        "policyOff": "Zanemareno kada je naoružano: {{modes}}.",
        "policyInstant": "{{mode}}: alarm se oglašava odmah.",
        "trigger": {
          "moment": "Sada ga jednom aktivirajte. RUBISE ovdje prikazuje kada ga čuje.",
          "stateful": "Sada ga jednom otvorite i zatvorite. RUBISE ovdje prikazuje kada ga čuje."
        },
        "policyNotify": "Obavještava skupinu {{group}} u bilo koje vrijeme i nikad ne oglašava alarm.",
        "policyDelay": "{{mode}}: imate {{seconds}} s za razoružavanje prije nego što se alarm oglasi.",
        "triggerMany": "Aktivirajte svaki senzor jednom. Svaki dobiva kvačicu kada ga RUBISE čuje.",
        "sensorAlertsOn": "Upozorenja senzora bila su isključena, a sada su uključena, pa se mogu slati obavijesti o opasnostima."
      },
      "protect": {
        "none": "Bez zone",
        "suggested": "Predloženo",
        "notify": "Obavijesti me u bilo koje vrijeme",
        "noAlarmType": "Gumbi i daljinski upravljači nikad ne oglašavaju alarm; koristite ih u Receptima.",
        "noneHelp": "Ne preporučuje se: senzor se računa u svakom načinu naoružavanja, s vlastitom odgodom ulaza tog načina.",
        "noneWarning": "Bez zone ovaj senzor je aktivan u svakom načinu naoružavanja: {{summary}}.",
        "noTargets": "U skupini {{group}} još nema nikoga, pa obavijesti ne bi išle nikamo. Dodajte telefon u Obavijestima.",
        "notifyHelp": "Nikad ne oglašava alarm. Šalje obavijest skupini {{group}} kad god se okine, naoružano ili ne.",
        "introHazard": "Senzori dima, curenja i CO obično vas obavještavaju u bilo koje vrijeme umjesto da oglase alarm za provalu.",
        "intro": "Kako bi ovaj senzor trebao štititi vaš dom? Redak ispod svakog izbora prikazuje što radi u svakom načinu naoružavanja."
      }
    },
    "zonePolicy": {
      "off": "Isključeno",
      "instant": "Trenutno",
      "delay": "{{seconds}} s do razoružavanja",
      "unassignedWarning": "Nema zone: aktivno u svakom načinu naoružavanja, s vlastitom odgodom tog načina. Odaberite zonu u Zonama.",
      "autoZone": "RUBISE je senzor {{sensor}} stavio u zonu {{zone}} kada se prvi put javio.",
      "changeZone": "Promijeni zonu"
    }
  },
  "history": {
    "title": "Povijest alarma",
    "subtitle": "Zapisnik događaja · aktivnost senzora · reprodukcija",
    "panelFailed": "Panel Povijesti alarma nije se učitao",
    "loading": "Učitavanje...",
    "failedToLoad": "Učitavanje nije uspjelo",
    "failedToLoadData": "Učitavanje podataka nije uspjelo",
    "retry": "Pokušaj ponovno",
    "refresh": "Osvježi",
    "csvLabel": "CSV",
    "exportCsv": "Izvezi CSV",
    "print": "Ispiši",
    "choosePrint": "Odaberite što ispisati",
    "theme": "Tema",
    "noDataTitle": "Još nema podataka",
    "noDataDetail": "Događaji će se pojaviti ovdje kako se alarmni sustav bude koristio.",
    "newActivity": "Otkrivena nova aktivnost alarma",
    "dismiss": "Odbaci",
    "tabs": {
      "timeline": "Vremenska crta",
      "timelineShort": "Vrijeme",
      "alarms": "Alarmi",
      "alarmsShort": "Alar",
      "sensors": "Senzori",
      "sensorsShort": "Senz",
      "users": "Korisnici",
      "usersShort": "Kor.",
      "heatmap": "Toplinska karta",
      "heatmapShort": "Topl.",
      "maintenance": "Održavanje",
      "maintenanceShort": "Održ."
    },
    "date": {
      "today": "Danas"
    },
    "common": {
      "unknown": "Nepoznato",
      "unknownMode": "Nepoznat način",
      "unknownSensor": "Nepoznat senzor",
      "unknownAction": "nepoznata radnja",
      "eventSingular": "{{count}} događaja",
      "eventSingular_one": "{{count}} događaj",
      "eventSingular_few": "{{count}} događaja",
      "eventPlural": "{{count}} događaja",
      "eventPlural_one": "{{count}} događaj",
      "eventPlural_few": "{{count}} događaja",
      "triggerSingular": "{{count}} okidanja",
      "triggerSingular_one": "{{count}} okidanje",
      "triggerSingular_few": "{{count}} okidanja",
      "triggerPlural": "{{count}} okidanja",
      "triggerPlural_one": "{{count}} okidanje",
      "triggerPlural_few": "{{count}} okidanja",
      "itemSingular": "Odgovarajućih stavki: {{count}}",
      "itemSingular_one": "Odgovarajuća stavka: {{count}}",
      "itemSingular_few": "Odgovarajuće stavke: {{count}}",
      "itemPlural": "Odgovarajućih stavki: {{count}}",
      "itemPlural_one": "Odgovarajuća stavka: {{count}}",
      "itemPlural_few": "Odgovarajuće stavke: {{count}}",
      "itemForDaySingular": "Odgovarajućih stavki za ovaj dan: {{count}}",
      "itemForDaySingular_one": "Odgovarajuća stavka za ovaj dan: {{count}}",
      "itemForDaySingular_few": "Odgovarajuće stavke za ovaj dan: {{count}}",
      "itemForDayPlural": "Odgovarajućih stavki za ovaj dan: {{count}}",
      "itemForDayPlural_one": "Odgovarajuća stavka za ovaj dan: {{count}}",
      "itemForDayPlural_few": "Odgovarajuće stavke za ovaj dan: {{count}}",
      "noEvents": "Nema događaja"
    },
    "themes": {
      "light": "Svijetlo",
      "dark": "Tamno",
      "system": "Sustav"
    },
    "themeFamilies": {
      "current": "Trenutna tema",
      "blue": "Plava / zadano",
      "noir": "Noir",
      "red": "Crvena",
      "gold": "Zlatna",
      "green": "Zelena",
      "pink": "Ružičasta",
      "barebones": "Minimalna"
    },
    "modes": {
      "disarmed": "Razoružano",
      "armed_home": "Kod kuće",
      "armed_away": "Odsutan",
      "armed_night": "Noć",
      "armed_vacation": "Odmor",
      "armed_custom_bypass": "Prilagođeno zaobilaženje",
      "triggered": "Okinut",
      "pending": "Na čekanju",
      "arming": "Naoružavanje"
    },
    "contexts": {
      "instant": "Trenutno",
      "triggered": "Okinut"
    },
    "results": {
      "success": "uspjeh",
      "failure": "neuspjeh",
      "blocked": "blokirano",
      "warn": "upozorenje",
      "cancelled": "otkazano"
    },
    "actions": {
      "arm_home": "Naoružaj – kod kuće",
      "arm_away": "Naoružaj – odsutan",
      "arm_night": "Naoružaj – noć",
      "arm_vacation": "Naoružaj – odmor",
      "arm_custom_bypass": "Naoružaj – prilagođeno zaobilaženje",
      "disarm": "Razoružaj",
      "set_pin": "Postavi PIN",
      "set_delays": "Postavi odgode",
      "failed_pin": "Neuspješan PIN",
      "locked_out": "Zaključavanje sustava",
      "locked": "Odbijeno (sustav zaključan)",
      "command_pin_cancelled": "Unos PIN-a otkazan",
      "history_purge_recoverable": "Povijest očišćena",
      "history_cleanup": "Čišćenje povijesti",
      "history_restore": "Povijest vraćena",
      "history_recovery_deleted": "Snimka oporavka izbrisana",
      "history_settings_update": "Postavke povijesti ažurirane",
      "armed_with_open_sensors": "Naoružano s otvorenim senzorima",
      "entry_delay_started": "Odgoda ulaza započela",
      "configuration_updated": "Konfiguracija ažurirana",
      "configuration_auto_configured": "Senzor automatski postavljen",
      "configuration_created": "Stavka konfiguracije stvorena",
      "configuration_deleted": "Stavka konfiguracije izbrisana",
      "tag_run": "Upotrijebljena oznaka"
    },
    "timeline": {
      "filters": {
        "trigger": "Okidanje alarma",
        "trigger_event": "Okinut senzor",
        "sensor": "Događaj senzora",
        "user": "Naoružavanje / razoružavanje",
        "system": "Sustav"
      },
      "types": {
        "trigger": "Okidanje alarma",
        "trigger_event": "Okinut senzor",
        "sensor": "Događaj senzora",
        "user": "Radnja korisnika",
        "system": "Događaj sustava"
      },
      "openCalendar": "Otvori kalendar",
      "calendar": "Kalendar",
      "noMatchingEvents": "Nijedan događaj ne odgovara trenutnim filtrima.",
      "replay": "Reprodukcija",
      "session": "Sesija",
      "details": {
        "mode": "Način",
        "sensor": "Senzor",
        "events": "Događaji",
        "closed": "Zatvoreno",
        "zone": "Zona",
        "context": "Kontekst",
        "id": "ID",
        "type": "Vrsta",
        "event": "Događaj",
        "state": "Stanje",
        "time": "Vrijeme",
        "user": "Korisnik",
        "action": "Radnja",
        "result": "Rezultat",
        "details": "Pojedinosti"
      }
    },
    "alarms": {
      "noTriggers": "Još nema zabilježenih okidanja alarma.",
      "noSubEvents": "Nema zabilježenih podređenih događaja."
    },
    "sensors": {
      "noActivity": "Još nema zabilježene aktivnosti senzora."
    },
    "users": {
      "noActivity": "Još nema zabilježene aktivnosti korisnika.",
      "correctPinLockout": "Ispravan PIN - zaključavanje na snazi",
      "failedAttemptBefore": "Neuspjelih pokušaja prije ispravnog koda: {{count}}",
      "failedAttemptBefore_one": "Neuspješan pokušaj prije ispravnog koda: {{count}}",
      "failedAttemptBefore_few": "Neuspješna pokušaja prije ispravnog koda: {{count}}",
      "failedAttemptsBefore": "Neuspjelih pokušaja prije ispravnog koda: {{count}}",
      "failedAttemptsBefore_one": "Neuspješan pokušaj prije ispravnog koda: {{count}}",
      "failedAttemptsBefore_few": "Neuspješna pokušaja prije ispravnog koda: {{count}}",
      "timestamp": "Vremenska oznaka",
      "userId": "ID korisnika",
      "details": "Pojedinosti",
      "pinEntered": "Uneseni PIN",
      "digits": "{{count}} znamenki",
      "digits_one": "{{count}} znamenka",
      "digits_few": "{{count}} znamenke",
      "note": "Napomena",
      "validPinRejected": "Valjan PIN odbijen - zaključavanje sustava aktivno",
      "unknown": "Nepoznato",
      "pinFailures": "Neuspjeli PIN-ovi",
      "episode": "epizoda {{number}}",
      "attemptSingular": "{{count}} pokušaja",
      "attemptSingular_one": "{{count}} pokušaj",
      "attemptSingular_few": "{{count}} pokušaja",
      "attemptPlural": "{{count}} pokušaja",
      "attemptPlural_one": "{{count}} pokušaj",
      "attemptPlural_few": "{{count}} pokušaja",
      "lockedDuration": "zaključano {{duration}}",
      "noLockout": "bez zaključavanja",
      "failedAttempts": "Neuspjeli pokušaji",
      "systemLocked": "Sustav zaključan",
      "duringLockout": "Tijekom zaključavanja",
      "correctPin": "Ispravan PIN",
      "accessRejected": "Pristup odbijen",
      "correctPinBadge": "ISPRAVAN PIN"
    },
    "heatmap": {
      "noData": "Nema podataka senzora za toplinsku kartu.",
      "activeSensors": "Aktivni senzori",
      "events": "Događaji",
      "anomalies": "Anomalije",
      "days": "{{count}} dana",
      "days_one": "{{count}} dan",
      "days_few": "{{count}} dana",
      "sensor": "Senzor",
      "eventSingular": "{{count}} događaja",
      "eventSingular_one": "{{count}} događaj",
      "eventSingular_few": "{{count}} događaja",
      "eventPlural": "{{count}} događaja",
      "eventPlural_one": "{{count}} događaj",
      "eventPlural_few": "{{count}} događaja",
      "noEvents": "nema događaja",
      "anomaly": "Anomalija",
      "lastSeen": "Zadnje viđeno",
      "avgInterval": "Prosječni interval",
      "samples": "Uzorci",
      "pattern": "Obrazac",
      "activeDays": "Aktivni dani",
      "totalEvents": "Ukupno događaja",
      "stateBreakdown": "Raspodjela stanja",
      "lessThanOneDay": "< 1 dan",
      "avgDays": "{{count}} dana",
      "avgDays_one": "{{count}} dan",
      "avgDays_few": "{{count}} dana",
      "inRange": "{{count}} u rasponu",
      "inRange_one": "{{count}} u rasponu",
      "inRange_few": "{{count}} u rasponu",
      "activeInRange": "Aktivni u rasponu",
      "trackedAnalytics": "Praćena analitika",
      "hiddenRows": "Skriveni redovi",
      "showAllAnalytics": "Prikaži sve retke analitike",
      "showAllAnalyticsHelp": "Uključite praćene retke analitike čak i kada senzor nije imao aktivnosti u odabranom rasponu.",
      "hide": "Sakrij",
      "hideFromHeatmap": "Sakrij s toplinske karte",
      "noActivityInRange": "Nijedan senzor nije imao aktivnost u odabranom rasponu od {{days}} dana. Koristite Prikaži sve retke analitike za pregled starijih praćenih senzora.",
      "status": {
        "current": "Trenutno",
        "inactive": "Neaktivno",
        "removed": "Uklonjeno",
        "history_only": "Samo povijest",
        "analytics_only": "Samo analitika",
        "hidden": "Skriveno"
      }
    },
    "calendar": {
      "previousMonth": "Prethodni mjesec",
      "nextMonth": "Sljedeći mjesec",
      "close": "Zatvori",
      "latest": "Najnovije",
      "activeDaySingular": "Aktivnih dana ovog mjeseca: {{count}}",
      "activeDaySingular_one": "Aktivan dan ovog mjeseca: {{count}}",
      "activeDaySingular_few": "Aktivna dana ovog mjeseca: {{count}}",
      "activeDayPlural": "Aktivnih dana ovog mjeseca: {{count}}",
      "activeDayPlural_one": "Aktivan dan ovog mjeseca: {{count}}",
      "activeDayPlural_few": "Aktivna dana ovog mjeseca: {{count}}",
      "noActivityThisMonth": "Nema aktivnosti ovog mjeseca",
      "jumpHere": "{{date}} - skoči ovdje",
      "weekdays": {
        "su": "Ne",
        "mo": "Po",
        "tu": "Ut",
        "we": "Sr",
        "th": "Če",
        "fr": "Pe",
        "sa": "Su",
        "mon": "Pon",
        "tue": "Uto",
        "wed": "Sri",
        "thu": "Čet",
        "fri": "Pet",
        "sat": "Sub",
        "sun": "Ned"
      }
    },
    "replay": {
      "title": "Način reprodukcije",
      "stop": "Zaustavi",
      "noEvents": "Nema događaja za reprodukciju."
    },
    "printDialog": {
      "title": "Ispiši: {{title}}",
      "description": "Odaberite dane i vrste stavki za uključivanje prije izrade pretpregleda ispisa.",
      "allDays": "Svi dani",
      "latest7": "Zadnjih 7 dana",
      "latest30": "Zadnjih 30 dana",
      "clearDays": "Očisti dane",
      "allTypes": "Sve: {{type}}",
      "clearTypes": "Očisti: {{type}}",
      "daysHelp": "Smanjite arhivu samo na datume koje stvarno želite na papiru.",
      "typesHelp": "Zadržite samo kategorije redaka koje su važne za ovo izvješće.",
      "noFilters": "Ova kartica trenutno ne nudi dodatne filtre ispisa, pa će se ispisati cijeli prikaz.",
      "cancel": "Odustani",
      "print": "Ispiši",
      "defaultRecentNote": "Zadano zadnjih 7 dana kako bi pretpregled ispisa ostao lagan. Prijeđite na sve dane kad god vam treba cijela arhiva.",
      "allRowsSummary": "Svi redci iz trenutne kartice",
      "allDaysSummary": "svi dani",
      "allTypesSummary": "sve vrste stavki",
      "unableToPrepare": "Filtre ispisa nije moguće pripremiti",
      "printFailed": "Ispis nije uspio",
      "noDataForView": "Nema podataka za ovaj prikaz.",
      "documentTitle": "Povijest alarma - {{title}}",
      "eventLog": "Zapisnik događaja RUBISE Home Alarma",
      "printed": "Ispisano {{time}}",
      "rows": "Redaka: {{count}}",
      "rows_one": "Redak: {{count}}",
      "rows_few": "Retka: {{count}}",
      "footer": "Generirao panel Povijesti RUBISE Home Alarma."
    },
    "printDatasets": {
      "timeline": "Vremenska crta",
      "alarms": "Alarmi",
      "sensors": "Senzori",
      "users": "Korisnici",
      "heatmap": "Toplinska karta ({{days}} dana)",
      "days": "Dani",
      "itemTypes": "Vrste stavki",
      "timelineItemTypes": "Vrste stavki vremenske crte",
      "alarmItemTypes": "Vrste stavki alarma",
      "sensorEventTypes": "Vrste događaja senzora",
      "userActionTypes": "Vrste radnji korisnika",
      "daysColumns": "Dani / stupci",
      "sensorStatus": "Status senzora",
      "triggerSummary": "Sažetak okidanja",
      "anomalySensors": "Senzori s anomalijom",
      "activeSensors": "Aktivni senzori",
      "idleSensors": "Neaktivni senzori",
      "statusAnomaly": "Anomalija",
      "statusActive": "Aktivno",
      "statusIdle": "Mirovanje"
    },
    "csv": {
      "ts": "Vremenska oznaka",
      "type": "Vrsta",
      "title": "Naslov",
      "start": "Početak",
      "mode": "Način",
      "initialSensor": "Početni senzor",
      "eventTs": "Vremenska oznaka događaja",
      "eventSensor": "Senzor događaja",
      "zone": "Zona",
      "context": "Kontekst",
      "day": "Dan",
      "sensorId": "ID senzora",
      "sensorName": "Naziv senzora",
      "sensorType": "Vrsta senzora",
      "event": "Događaj",
      "state": "Stanje",
      "userId": "ID korisnika",
      "userName": "Ime korisnika",
      "action": "Radnja",
      "result": "Rezultat",
      "details": "Pojedinosti",
      "time": "Vrijeme",
      "sensor": "Senzor",
      "id": "ID",
      "total": "Ukupno",
      "lastSeen": "Zadnje viđeno",
      "status": "Status"
    },
    "maintenance": {
      "title": "Održavanje povijesti",
      "description": "Očistite staru aktivnost, upravljajte zadržavanjem i oporavite nedavne promjene održavanja. Vremenska crta ostaje glavni prikaz povijesti.",
      "adminPin": "PIN administratora",
      "retention": {
        "title": "Pravilo zadržavanja",
        "description": "Odaberite koliko dugo RUBISE čuva vidljivu povijest i snimke oporavka. Zadržavanje je zaključano na 30 dana ili više, osim što se sigurnosni događaji mogu čuvati zauvijek s -1.",
        "security": "Dani zadržavanja sigurnosnih događaja",
        "foreverHint": "Koristite -1 za trajno čuvanje sigurnosnih događaja. Svaka druga vrijednost čuva se na 30 dana ili više.",
        "sensorActivity": "Dani zadržavanja aktivnosti senzora",
        "heatmap": "Dani zadržavanja analitike toplinske karte",
        "recovery": "Dani povratnog brisanja",
        "minimumHelp": "Najmanje 30 dana.",
        "recoveryHelp": "Najmanje 30 dana. Snimke oporavka isteknu prema ovom pravilu zadržavanja i ovdje se ne brišu ručno.",
        "flushInterval": "Spremaj povijest svakih (sekundi)",
        "flushIntervalHelp": "2–60 sekundi; zadano 10. Gubitak napajanja može izgubiti nespremljenu informativnu povijest. Sigurnosni brojači i potvrde spremaju se odmah.",
        "mergeInterval": "Spajaj povijest svakih (minuta)",
        "mergeIntervalHelp": "1–1440 minuta; zadano 15. Spremanje dnevnika nastavlja se tijekom spajanja.",
        "rfLearningHelp": "Ovi intervali vrijede i za RF učenje. Zadržavanje povijesti ne briše RF podatke za učenje."
      },
      "counts": {
        "visibleEvents": "Vidljivi događaji",
        "alarmTriggers": "Okidanja alarma",
        "sensorActivity": "Aktivnost senzora",
        "sensorProfiles": "Profili senzora",
        "visible_events": "Vidljivi događaji",
        "activity_days": "Dani aktivnosti",
        "activity_events": "Događaji aktivnosti",
        "user_activity_days": "Dani aktivnosti korisnika",
        "user_events": "Događaji korisnika",
        "alarm_triggers": "Okidanja alarma",
        "alarm_trigger_events": "Događaji okidanja",
        "sensor_stats": "Profili senzora",
        "activity_sessions": "Sesije aktivnosti",
        "heatmap_analytics": "Analitika toplinske karte",
        "security_events": "Sigurnosni događaji",
        "internalDiagnostics": "Interna dijagnostika"
      },
      "scopes": {
        "sensorActivity": "Aktivnost senzora",
        "sensorActivityHelp": "Uklanja stare retke aktivnosti senzora s Vremenske crte i Senzora.",
        "heatmapAnalytics": "Analitika toplinske karte",
        "heatmapAnalyticsHelp": "Uklanja staru analitiku profila senzora s toplinske karte.",
        "securityEvents": "Sigurnosni događaji",
        "securityEventsHelp": "Uključuje okidanja alarma i retke revizije korisnika/administratora. Koristite samo za namjerno održavanje."
      },
      "cleanup": {
        "title": "Pomoćnik za čišćenje",
        "description": "Pregledajte stare zapise prije čišćenja. Snimka oporavka stvara se prije nego što se išta ukloni.",
        "olderThan": "Ukloni zapise starije od (dana)",
        "securityWarning": "Sigurnosna povijest osjetljiva je zbog revizije. Uključite je samo kada namjerno želite očistiti stare zapise alarma i korisnika.",
        "confirmSecurity": "Razumijem da ovo čišćenje uključuje sigurnosne događaje.",
        "olderThanHelp": "Najmanje 14 dana. Prvo pregledajte da potvrdite što će točno biti uklonjeno.",
        "fullWarning": "Ovo čišćenje uklonilo bi svu trenutno vidljivu Povijest. Koristite to samo kada namjerno želite čišćenje nalik brisanju.",
        "confirmFull": "Razumijem da će ovo čišćenje ukloniti svu trenutno vidljivu Povijest."
      },
      "purge": {
        "title": "Povratno brisanje",
        "description": "Odmah očistite vidljivu Povijest uz zadržavanje snimke oporavka tijekom podešenog razdoblja oporavka.",
        "warning": "Ovo odmah skriva podatke trenutnog panela Povijesti. Snimka oporavka privremeno se čuva kako biste je mogli vratiti iz ove kartice.",
        "confirm": "Razumijem da će ovo sada očistiti vidljivu Povijest.",
        "confirmHelp": "Snimka oporavka ostaje dostupna dok je pravilo zadržavanja ne istekne.",
        "quotaTitle": "Mjesečno ograničenje brisanja",
        "quotaHelp": "Preostalih povratnih brisanja za {{month}}: {{remaining}} od {{limit}}.",
        "quotaBlocked": "Mjesečno ograničenje povratnih brisanja je dosegnuto. Nove snimke brisanja blokirane su do sljedećeg mjeseca."
      },
      "preview": {
        "title": "Pretpregled",
        "cutoff": "Stavki koje bi bile zahvaćene za zapise starije od {{days}} dana: {{total}}.",
        "total": "Stavki koje bi bile zahvaćene: {{total}}."
      },
      "recovery": {
        "title": "Snimke oporavka",
        "description": "Snimke se stvaraju prije povratnog brisanja ili čišćenja i automatski ističu.",
        "snapshotTitle": "Snimka {{id}}",
        "created": "Stvoreno {{time}}",
        "expires": "Ističe {{time}}",
        "empty": "Nema dostupnih snimki oporavka.",
        "additiveHelp": "Vraćanje je dodavanjem: spaja oporavljene retke natrag u trenutnu Povijest bez zamjene novijih unosa.",
        "retentionManagedHelp": "Snimke se uklanjaju samo pravilom zadržavanja, a ne iz ovog sučelja održavanja."
      },
      "actions": {
        "saveSettings": "Spremi postavke zadržavanja",
        "previewCleanup": "Pretpregledaj čišćenje",
        "runCleanup": "Pokreni čišćenje",
        "previewPurge": "Pretpregledaj brisanje",
        "purgeVisible": "Obriši vidljivu povijest",
        "restoreMerge": "Vrati spajanjem",
        "restoreReplace": "Vrati zamjenom",
        "deleteSnapshot": "Izbriši snimku",
        "restoreSnapshot": "Vrati snimku"
      },
      "messages": {
        "settingsSaved": "Postavke povijesti spremljene.",
        "purgeComplete": "Vidljiva povijest je obrisana i oporavak je dostupan.",
        "cleanupComplete": "Čišćenje povijesti dovršeno.",
        "restoreComplete": "Snimka oporavka vraćena.",
        "snapshotDeleted": "Snimka oporavka izbrisana.",
        "heatmapSensorUnhidden": "Redak toplinske karte vraćen."
      },
      "errors": {
        "noHass": "Home Assistant API nije spreman.",
        "loadFailed": "Učitavanje podataka održavanja povijesti nije uspjelo.",
        "saveFailed": "Spremanje postavki povijesti nije uspjelo.",
        "previewFailed": "Pretpregled radnje održavanja nije uspio.",
        "purgeFailed": "Brisanje vidljive povijesti nije uspjelo.",
        "cleanupFailed": "Pokretanje čišćenja nije uspjelo.",
        "restoreFailed": "Vraćanje snimke oporavka nije uspjelo.",
        "deleteFailed": "Brisanje snimke oporavka nije uspjelo.",
        "heatmapDisplayFailed": "Ažuriranje postavki prikaza toplinske karte nije uspjelo."
      },
      "adminPinAction": "PIN administratora za zaštićene radnje",
      "adminPinActionHelp": "Potreban za spremanje postavki, pokretanje čišćenja, brisanje vidljive povijesti ili vraćanje snimki. Radnje pretpregleda ne trebaju PIN.",
      "pinRequired": "Unesite PIN administratora za pokretanje ove zaštićene radnje.",
      "heatmapDisplay": {
        "title": "Prikaz toplinske karte",
        "description": "Upravljajte koji se retci analitike pojavljuju na toplinskoj karti bez brisanja povijesti ili analitike senzora.",
        "explanation": "Toplinska karta sada prema zadanim postavkama prikazuje senzore s aktivnošću u odabranom rasponu. Skriveni redovi samo su skriveni iz prikaza; povijest alarma i analitika toplinske karte ostaju dostupne dok ih čišćenje zadržavanja ne ukloni.",
        "analyticsRetentionHelp": "Zadržavanje analitike toplinske karte određuje pravilo zadržavanja iznad i neovisno je o rasponu prikaza toplinske karte od 7/14/30 dana.",
        "hiddenTitle": "Skriveni redovi toplinske karte",
        "hiddenEmpty": "Nijedan redak toplinske karte nije skriven.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Otkrij"
      }
    },
    "appearancePreview": {
      "alarm": "Okidanje alarma",
      "sensor": "Aktivnost senzora",
      "user": "Radnja korisnika",
      "title": "Pretpregled izgleda"
    },
    "eventColorModes": {
      "themed": "Prati odabranu temu",
      "semantic": "Zadrži boje kategorija"
    },
    "appearance": "Izgled",
    "themeFamily": "Tema boja",
    "navigation": "Prikaz povijesti",
    "eventColors": "Boje događaja",
    "search": "Pretraži povijest",
    "colorMode": "Svijetli i tamni način",
    "appearanceDescriptions": {
      "semantic": "Zadržava zasebne boje alarma, senzora i korisnika kako bi se kategorije događaja odmah prepoznavale.",
      "themed": "Koristi odabranu temu boja za naglaske događaja uz zadržavanje oznaka, ikona i pristupačnog teksta.",
      "family": "Mijenja površine panela, rubove, naglaske, grafikone i odabrane kontrole bez promjene značenja događaja."
    },
    "searchPlaceholder": "Pretražite nazive, radnje, senzore, načine i rezultate"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm se oglasio",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm naoružan",
      "message": "Način: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm naoružan",
      "message": "{{user_name}} je naoružao alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm razoružan",
      "message": "Sustav razoružan"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm razoružan",
      "message": "{{user_name}} je razoružao alarm"
    },
    "failed_pin": {
      "title": "⚠️ Neuspješan pokušaj PIN-a",
      "message": "Mogući neovlašteni pristup"
    },
    "locked_out": {
      "title": "🔒 Sustav zaključan",
      "message": "Previše pokušaja. Zaključano na {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / upozorenje o prisili",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor šuti",
      "message": "{{sensor}} neaktivan {{days}} dana"
    },
    "sensor_alert": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor}} je otkrio aktivnost"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor_name}} je otvoren"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor_name}} je otkrio pokret"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor_name}} je otkrio vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor_name}} je otkrio dim"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{{sensor_name}} je otkrio plin"
    },
    "sensor_alert_test": {
      "title": "🧪 Probno upozorenje",
      "message": "Test pravila {{rule_name}}. Alarm nije okinut."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm je još aktivan",
      "message": "Alarm je aktivan već {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Eskalacija alarma",
      "message": "Alarm je još aktivan nakon {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Eskalacija SOS-a",
      "message": "SOS / događaj prisile je još aktivan nakon {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Eskalacija SOS-a",
      "message": "SOS / događaj prisile je još aktivan nakon {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm se oglasio",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS hitni slučaj aktivan",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS hitni slučaj aktivan",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Razoružavanje prihvaćeno",
      "message": "Alarm je razoružan radnjom iz obavijesti."
    },
    "alarm_action_disarm_rejected": {
      "title": "Razoružavanje odbijeno",
      "message": "Alarm se nije mogao razoružati radnjom iz obavijesti."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zatvoren",
      "message": "SOS događaj je zatvoren."
    },
    "sos_action_clear_rejected": {
      "title": "Zatvaranje SOS-a odbijeno",
      "message": "SOS događaj nije se mogao zatvoriti."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrđen",
      "message": "Primitak SOS događaja je potvrđen. Zatvorite ga kada se hitni slučaj riješi."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrda primitka SOS-a odbijena",
      "message": "Primitak SOS događaja nije se mogao potvrditi."
    },
    "notification_action_expired": {
      "title": "Radnja istekla",
      "message": "Ova radnja obavijesti bez PIN-a je istekla. Otvorite RUBISE Home Alarm za trenutno stanje."
    },
    "notification_action_no_longer_applies": {
      "title": "Radnja više ne vrijedi",
      "message": "Ova radnja obavijesti više ne odgovara trenutnom stanju alarma ili događaja."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je još okinut",
      "message": "Alarm je okinut već {{duration_text}}. Zadnji senzor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je još okinut",
      "message": "Alarm je okinut već {{duration_text}}. Zadnji senzor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {{incident_id}} aktivan je već {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {{incident_id}} aktivan je već {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {{incident_id}} aktivan je već {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {{incident_id}} aktivan je već {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Odgoda ulaza započela",
      "message": "{{sensor_name}} otvoren dok je stanje: {{alarm_state_label}}. Razoružajte u roku od {{remaining_text}} kako biste spriječili alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Odgoda ulaza započela",
      "message": "{{sensor_name}} otvoren dok je stanje: {{alarm_state_label}}. Razoružajte u roku od {{remaining_text}} kako biste spriječili alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Razoružano tijekom odgode ulaza",
      "message": "Alarm je razoružan tijekom odgode ulaza."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Razoružavanje u odgodi ulaza odbijeno",
      "message": "Alarm se tijekom odgode ulaza nije mogao razoružati radnjom iz obavijesti."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Brzo naoružavanje dostupno",
      "message": "{{departure_entity_name}} je napustio kuću. Dodirnite za naoružavanje alarma u načinu {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Naoružati alarm?",
      "message": "{{rule_name}} traži naoružavanje alarma u načinu {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm naoružan: {{mode_label}}",
      "message": "Alarm naoružan odlaskom telefona u {{time}} nakon što je otišao: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Zahtjev za naoružavanje nije primijenjen",
      "message": "Alarm je već naoružan u načinu {{current_mode}}. Razoružajte i ponovno naoružajte za promjenu načina."
    },
    "phone_departure_arm_failed": {
      "title": "Naoružavanje pri odlasku neuspješno",
      "message": "Način {{mode_label}} nije se mogao zatražiti nakon odlaska. Razlog: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Naoružavanje pri odlasku preskočeno",
      "message": "{{profile_name}} nije zatražio naoružavanje. Razlog: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Zahtjev za naoružavanje nije primijenjen",
      "message": "Alarm je već naoružan u načinu {{current_mode}}. Razoružajte i ponovno naoružajte za promjenu načina."
    },
    "sensor_battery_low": {
      "title": "🪫 Slaba baterija",
      "message": "Baterija senzora {{sensor}} je slaba"
    },
    "sensor_offline": {
      "title": "📴 Senzor izvan mreže",
      "message": "{{sensor}} je prestao javljati"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaža senzora",
      "message": "{{sensor}} javlja sabotažu"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena utišana",
      "message": "Sirena je utišana. Alarm je još okinut."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena nije utišana",
      "message": "Sirena se nije mogla utišati radnjom iz obavijesti."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Naoružano s otvorenim senzorima",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Veličina kartice",
        "description": "Skalirajte karticu alarma na Pregledu za nadzorne ploče, tablete ili zidne panele.",
        "custom": "Prilagođena veličina",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Prikaz SOS / Prisila",
        "description": "Odredite kako Pametna kartica alarma prikazuje aktivne hitne događaje. Tiha prisila ostaje skrivena osim ako se izričito ne omogući.",
        "showSosIncidents": {
          "label": "Prikaži SOS događaje",
          "description": "Prikaži vidljive SOS događaje ili događaje glasne panike na kartici."
        },
        "showDuressIncidents": {
          "label": "Prikaži događaje prisile",
          "description": "Prikaži događaje tihe prisile na ovoj kartici. Ostavite isključeno za zajedničke ili javne nadzorne ploče."
        },
        "showButton": {
          "label": "Prikaži vidljivi SOS gumb",
          "description": "Dodaje SOS gumb koji treba držati radi potvrde. Zadano je onemogućen kako bi se izbjegle slučajne radnje panike."
        },
        "holdSeconds": {
          "label": "Trajanje držanja SOS gumba",
          "description": "Koliko dugo se vidljivi SOS gumb mora držati prije nego što se pojavi potvrda."
        },
        "showAcknowledge": {
          "label": "Prikaži radnju potvrde",
          "description": "Dopustite kartici da potvrdi aktivne događaje kada to politika pozadinskog sustava dopušta."
        },
        "showClear": {
          "label": "Prikaži radnju zatvaranja",
          "description": "Dopustite kartici da zatvori aktivne događaje kada to politika pozadinskog sustava dopušta."
        }
      }
    },
    "editor": {
      "size": "Veličina kartice",
      "custom": "Prilagođeno",
      "customSize": "Prilagođena veličina",
      "theme": "Tema",
      "matchThemeElements": "Uskladi kontrole s temom",
      "themeGlow": "Sjaj teme",
      "everyday": "Svakodnevno",
      "appearance": "Izgled",
      "changed": "Promijenjeno",
      "showHeaderIcon": "Prikaži ikonu zaglavlja",
      "pinTakeoverEnabled": "Zaslon potvrde PIN-a",
      "pinTakeoverTimeout": "Vremensko ograničenje potvrde PIN-a",
      "keypadButtonSize": "Veličina gumba tipkovnice",
      "keypadDensity": "Razmak tipkovnice",
      "advancedKeypad": "Mogućnosti tipkovnice",
      "keypadMode": "Ponašanje tipkovnice",
      "activeSensorLimit": "Prikazani aktivni senzori",
      "recentActivityLimit": "Prikazana nedavna aktivnost",
      "general": "Općenito",
      "entity": "Entitet",
      "name": "Naziv",
      "content": "Sadržaj",
      "keypadPin": "Tipkovnica i PIN",
      "feedback": "Povratna informacija"
    },
    "keypad": {
      "size": {
        "auto": "Automatski",
        "small": "Malo",
        "medium": "Srednje",
        "large": "Veliko",
        "xl": "Vrlo veliko",
        "custom": "Prilagođeno"
      },
      "density": {
        "compact": "Kompaktno",
        "balanced": "Uravnoteženo",
        "comfortable": "Udobno"
      }
    },
    "takeover": {
      "title": "Potvrdi naredbu",
      "prompt": "Unesite važeći PIN da biste potvrdili: {{action}}.",
      "cancel": "Odustani",
      "ok": "U redu",
      "timeout": "Odustaje za {{seconds}} s",
      "accepted": "Naredba prihvaćena",
      "cancelled": "Unos PIN-a otkazan",
      "expired": "Unos PIN-a je istekao",
      "invalidPin": "Neispravan PIN",
      "lockedOut": "Zaključano",
      "commandRejected": "Naredba odbijena"
    },
    "layouts": {
      "monitorLabel": "Nadzor senzora",
      "recentCount": "{{count}} nedavnih",
      "recentCount_one": "{{count}} nedavni",
      "recentCount_few": "{{count}} nedavna"
    },
    "sos": {
      "title": "SOS događaj aktivan",
      "duressTitle": "Hitni događaj aktivan",
      "active": "Aktivno",
      "acknowledged": "Potvrđeno",
      "activeFor": "aktivno {{time}}",
      "source": "Izvor: {{source}}",
      "acknowledge": "Potvrdi",
      "acknowledgeWithPin": "Potvrdi PIN-om",
      "clear": "Zatvori",
      "clearWithPin": "Zatvori PIN-om",
      "acknowledgeCommand": "Potvrdi SOS događaj",
      "clearCommand": "Zatvori SOS događaj",
      "noActiveIncident": "Nema aktivnog SOS događaja",
      "button": "SOS",
      "buttonAria": "Držite za pokretanje SOS hitnog slučaja",
      "buttonHold": "Držite {{seconds}} s",
      "behaviors": {
        "silent_duress": "Tiha prisila",
        "silent_disarm": "Tiha prisila",
        "loud_panic": "Glasna panika",
        "incident_only": "Samo događaj",
        "trigger_alarm": "Okini alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Zadnja aktivnost:",
      "lastActivityShortLabel": "Zadnje:"
    },
    "more": {
      "showAll": "Prikaži sve",
      "back": "Natrag",
      "close": "Zatvori",
      "recentActivityTitle": "Nedavna aktivnost",
      "activeSensorsTitle": "Aktivni senzori",
      "count": "{{count}} stavki",
      "count_one": "{{count}} stavka",
      "count_few": "{{count}} stavke"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Vrijeme aktivnosti",
        "elapsed": "Koliko davno",
        "clock": "Sat",
        "both": "Oboje"
      },
      "moreViewMode": {
        "label": "Prikaz dodatnih pojedinosti",
        "takeover": "Zaslon kartice",
        "dialog": "Skočni prozor"
      },
      "iconUrl": {
        "label": "URL prilagođene ikone",
        "description": "Neobavezan URL slike. Ako nije dostupan, koristi se RUBISE amblem."
      },
      "hiddenAction": {
        "title": "Skrivena radnja",
        "enabled": "Omogući skrivenu radnju",
        "description": "Neobavezan skriveni pokret za hitne radnje/SOS bez prikaza vidljivog SOS gumba.",
        "gesture": "Pokret",
        "gestures": {
          "disabled": "Onemogućeno",
          "cornerTopLeft": "Držite gornji lijevi kut",
          "cornerTopRight": "Držite gornji desni kut",
          "cornerBottomLeft": "Držite donji lijevi kut",
          "cornerBottomRight": "Držite donji desni kut",
          "holdDisarm": "Držite Razoružaj",
          "holdPinButton": "Držite gumb tipkovnice"
        },
        "holdSeconds": "Trajanje držanja",
        "pinButton": "Gumb tipkovnice",
        "confirm": "Zahtijevaj potvrdu",
        "disarmWarning": "Ako Razoružaj otvara potvrdu PIN-a, podesite pokret gumba tipkovnice kao rezervu."
      }
    },
    "hiddenAction": {
      "ready": "Radnja spremna",
      "confirm": "Potvrdi",
      "cancel": "Odustani",
      "sent": "Radnja poslana",
      "failed": "Radnja nije uspjela",
      "prompt": "Potvrdite ovu radnju ili odustanite."
    },
    "credentialAuth": {
      "ready": "{{user}} je autentificiran",
      "nextAction": "Sljedeća dopuštena radnja naoružavanja ili razoružavanja koristit će ovu vjerodajnicu."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Pametna kartica RUBISE Home Alarm",
      "description": "Registrirajte resurs prilagođene kartice RUBISE, zatim ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja kartice na nadzornu ploču.",
      "resource": {
        "title": "Resurs kartice",
        "register": "Registriraj resurs pametne kartice",
        "check": "Provjeri resurs",
        "installed": "Instalirano",
        "missing": "Nedostaje",
        "reloadRequired": "Registrirano",
        "manualRequired": "Potrebna ručna postavka",
        "unknown": "Nepoznato",
        "registered": "Registrirano",
        "refreshNotice": "Resurs je registriran. Ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja RUBISE kartice u uređivaču nadzorne ploče.",
        "reloadNotice": "Ponovno pokrenite ili ponovno učitajte Home Assistant prije dodavanja RUBISE kartice u uređivaču nadzorne ploče.",
        "refreshHelp": "Ako se kartica ne pojavi u odabiru kartica, ponovno pokrenite ili ponovno učitajte Home Assistant, a zatim ponovno otvorite uređivač nadzorne ploče.",
        "refreshButton": "Ponovno učitaj Home Assistant",
        "refreshConfirm": "Ponovno učitati Home Assistant sada? Nespremljene izmjene nadzorne ploče mogu se izgubiti."
      },
      "suggestions": {
        "title": "Prijedlozi postavljanja",
        "expert": {
          "title": "Stručno",
          "description": "Registrirajte resurs kartice, zatim ručno dodajte karticu na bilo koju nadzornu ploču."
        },
        "recommended": {
          "title": "Preporučeno",
          "description": "Koristite RUBISE pametnu karticu kao glavnu karticu alarma. Dodajte je ručno na Pregled nakon registracije resursa. Zadanu karticu alarma Home Assistant možete sami ukloniti ili sakriti ako želite samo jednu vidljivu karticu."
        },
        "compatibility": {
          "title": "Kompatibilnost",
          "description": "Koristite obje kartice. Zadržite vidljivom zadanu karticu alarma Home Assistant i dodajte RUBISE pametnu karticu pokraj nje."
        }
      },
      "manual": {
        "title": "Ručno postavljanje kartice",
        "subtitle": "URL resursa i primjer YAML-a za napredno/ručno postavljanje.",
        "resourceUrl": "URL resursa",
        "resourceType": "Vrsta resursa",
        "module": "JavaScript modul",
        "cardYaml": "YAML kartice",
        "copyResource": "Kopiraj URL resursa",
        "copyYaml": "Kopiraj YAML kartice",
        "copied": "Kopirano"
      }
    },
    "header": {
      "title": "Kartica alarma",
      "description": "Registrirajte resurs RUBISE kartice, ponovno pokrenite ili ponovno učitajte Home Assistant, zatim dodajte i podesite svaku RUBISE karticu u uređivaču kartica nadzorne ploče.",
      "guidance": "Svaka kartica nadzorne ploče može imati vlastiti raspored, veličinu, temu, ponašanje tipkovnice i prikaz senzora. Postavke pojedine kartice imaju prednost."
    }
  },
  "notificationsHelp": {
    "tab": "Pomoć",
    "copy": "Kopiraj",
    "sections": {
      "rules": "Pravila",
      "groups": "Skupine",
      "general": "Općenito",
      "devices": "Uređaji",
      "escalation": "Eskalacija",
      "quickSetup": "Potpuno postavljanje",
      "editor": "Uređivač poruka",
      "testing": "Kontrolni popis testiranja",
      "troubleshooting": "Rješavanje problema",
      "history": "Povijest obavijesti",
      "security": "Privatnost i sigurnost",
      "overview": "Kako obavijesti rade",
      "actionable": "Obavijesti s radnjama",
      "reminders": "Podsjetnici o još okinutom alarmu",
      "transports": "Vrste ciljeva i kompatibilnost"
    },
    "copied": "Kopirano",
    "historyResults": {
      "failed": {
        "title": "Neuspjelo",
        "description": "RUBISE je pokušao zahtjev, ali nije uspio ili je istekao. Objašnjenje je pročišćeno."
      },
      "skipped": {
        "title": "Preskočeno",
        "description": "RUBISE namjerno nije predao ovo odredište jer je bilo onemogućeno, prazno, filtrirano, deduplicirano ili nadmašeno."
      },
      "pending": {
        "title": "Na čekanju",
        "description": "Zahtjev je pokrenut, ali još nema konačnog ishoda usluge."
      },
      "accepted": {
        "title": "Prihvaćeno",
        "description": "Home Assistant je dovršio poziv usluge notify. To ne dokazuje prikaz na telefonu niti da je čovjek čitao."
      },
      "interrupted": {
        "title": "Prekinuto",
        "description": "RUBISE se ponovno pokrenuo ili ponovno učitao prije nego što je ishod bio poznat."
      }
    },
    "content": {
      "escalationEventTitle": "Događaj Home Assistanta",
      "openRubiseTitle": "Otvori RUBISE",
      "placeholderTitle": "Rezervirani izrazi",
      "groupsPurposeTitle": "Zašto koristiti skupine",
      "ruleSeverityTitle": "Ozbiljnost događaja",
      "timerModeTitle": "Podsjetnik prema mjeraču vremena",
      "alarmEscalationTitle": "Eskalacija alarma",
      "severityTitle": "Ponašanje ozbiljnosti",
      "escalationTargetsTitle": "Dodatni ciljevi",
      "actionableOptionalTitle": "Neobavezno po dizajnu",
      "compatibilityTitle": "Način kompatibilnosti",
      "languageTemplatesTitle": "Predlošci jezika",
      "rulesPurposeTitle": "Pravila usmjeravanja događaja",
      "generalEnableTitle": "Omogući obavijesti",
      "groupResolutionTitle": "Proširenje po uređaju",
      "activityGatedTitle": "Zahtijevaj novu aktivnost",
      "replaceIncidentTitle": "Zamijeni po događaju",
      "deviceLanguageTitle": "Jezik obavijesti",
      "platformTitle": "Mogućnosti platforme",
      "sosActionsTitle": "Radnje SOS događaja",
      "currentRegistryTitle": "Trenutni registar događaja",
      "noPinActionsTitle": "Radnje bez PIN-a",
      "validationTitle": "Pretpregled i provjera",
      "historyRetentionTitle": "Zadržavanje i čišćenje",
      "generalShortcutsTitle": "Prečaci konfiguracije",
      "writingTitle": "Pisanje korisnih poruka",
      "emptyGroupTitle": "Prazne ili onemogućene skupine",
      "reminderRepeatTitle": "Ponavljanje i najveći broj",
      "deliveryOrderTitle": "Redoslijed razrješavanja ponašanja",
      "deviceTemplatesTitle": "Predlošci za pojedini uređaj",
      "sharedEngineTitle": "Jedan zajednički mehanizam isporuke",
      "volumeOverrideTitle": "Nadjačavanje glasnoće i uređaja",
      "reminderEscalationTitle": "Podsjetnik naspram eskalacije",
      "sosEscalationTitle": "Eskalacija SOS-a i prisile",
      "editorDeliveryTitle": "Nadjačavanje ponašanja isporuke",
      "historyGroupsTitle": "Skupine i razriješeni uređaji",
      "historyDismissedTitle": "Događaji primljeno i uklonjeno",
      "historyPrivacyTitle": "Pretpregled poruka i privatnost",
      "earlyActivityTitle": "Aktivnost prije intervala",
      "disarmActionTitle": "Razoružavanje i provjera PIN-a",
      "receiptTitle": "Pravilo potvrde primitka Companion",
      "ruleTemplateDifferenceTitle": "Pravila usmjeravanja naspram predložaka",
      "durableActionsTitle": "Trajne radnje zaštićene PIN-om",
      "deliveryKeysTitle": "Dostupni ključevi ponašanja isporuke",
      "ruleTargetsTitle": "Ciljevi i zaštita od duplikata",
      "deviceIdentityTitle": "Identitet cilja i prijenos",
      "editorReceiptTitle": "Nadjačavanje pravila potvrde primitka",
      "groupHistoryTitle": "Povijest nakon promjena konfiguracije",
      "receiptKeysTitle": "Dostupni ključevi pravila potvrde primitka",
      "historyReceiptsTitle": "Prihvaćanje usluge naspram potvrde primitka",
      "deviceLanguageBody": "Svaki uređaj može primati vlastiti jezik neovisno o jeziku panela.",
      "compatibilityBody": "Šaljite poruke životnog ciklusa zasebno za uređaje s ograničenom podrškom za zamjenu.",
      "groupsPurposeBody": "Skupine pružaju skupove primatelja za višekratnu uporabu, poput administratora ili hitnih kontakata.",
      "historyGroupsBody": "Slanje skupini stvara jedan zapis po razriješenom uređaju i čuva izvornu rutu.",
      "escalationTargetsBody": "Ciljevi eskalacije kontaktiraju se nakon odgode i ne zamjenjuju neposredne ciljeve događaja.",
      "openRubiseBody": "Otvori RUBISE vodi na odgovarajući panel. Sam po sebi ne mijenja stanje alarma ni događaja.",
      "activityGatedBody": "Podsjetnik se šalje tek nakon kvalificirane nove aktivnosti senzora dok alarm ostaje okinut.",
      "ruleSeverityBody": "Ozbiljnost utječe na ponašanje uređaja osim ako ne postoji specifičnije nadjačavanje događaja ili Uređivača poruka.",
      "actionableOptionalBody": "Obavijest može ostati informativna. Omogućite radnje samo gdje je daljinsko upravljanje prikladno.",
      "templateFallbackDiagram": "nadjačavanje uređaja\n  -> nadjačavanje događaja jezika\n  -> osnovni predložak događaja\n  -> sigurna ugrađena zamjena",
      "escalationEventBody": "Neobavezan događaj omogućuje naprednim automatizacijama da reagiraju. Koristite stabilan naziv i izbjegavajte tajne u sadržajima.",
      "sosActionsBody": "Radnje potvrde primitka ili zatvaranja SOS-a koriste pravilo upravljanja događajem i podešeni put autorizacije.",
      "clearReplaceBody": "Očistite prethodni prikaz prije slanja novije faze bez poništavanja trajnih radnji ili povijesti.",
      "deviceTemplatesBody": "Nadjačavanje uređaja može specijalizirati jednu krajnju točku. Držite nadjačavanja rijetkima kako bi zajednički tekst ostao održiv.",
      "ruleTemplateDifferenceBody": "Pravila odgovaraju tko prima događaj. Uređivač poruka odgovara što vide i može nadjačati ponašanje isporuke.",
      "rulesPurposeBody": "Pravila odlučuju koji uređaji ili skupine primaju svaki strukturirani događaj. Ne podudaraju se s prikazanim naslovima poruka.",
      "disarmActionBody": "Razoružavanje zaštićeno PIN-om otvara siguran RUBISE tijek. PIN-ovi se nikad ne pohranjuju u predlošcima niti u Povijesti obavijesti.",
      "validationBody": "Pretpregledajte svaki jezik i testirajte željeni uređaj, duge nazive, oznake radnji, ozbiljnost, ponašanje i potvrde primitka.",
      "historyRetentionBody": "Čišćenje uklanja samo zapise isporuke obavijesti, a ne Povijest alarma, povijest SOS-a, konfiguraciju ni događaje.",
      "noPinActionsBody": "Radnje bez PIN-a zahtijevaju izričitu konfiguraciju i ograničen opseg; ne smiju postati trajne kontrole za višekratnu uporabu.",
      "replaceIncidentBody": "Viša faza životnog ciklusa može vizualno zamijeniti raniju fazu. Obavijest Alarm se oglasio mora ostati novija od Odgode ulaza.",
      "escalationSafety": "Eskalacija može obavijestiti dodatne osobe ili otkriti stanje SOS-a. Testirajte odgode, ograničenja ponavljanja, primatelje i slušatelje.",
      "historyDismissedBody": "Podržane vremenske oznake primljeno i uklonjeno su dokaz interakcije s uređajem. Uklonjeno može značiti odbacivanje ili zamjenu.",
      "groupHistoryBody": "Povijest čuva sigurne snimke odredišta i naziva skupina tijekom razdoblja zadržavanja bez zadržavanja vjerodajnica usluga.",
      "placeholderBody": "Koristite samo rezervirane izraze navedene za događaj. Testirajte nedostajući neobavezni kontekst umjesto tihog umetanja nepovezanih podataka.",
      "quickSetupIntro": "Dovršite ove korake redom za predvidljivo prvo postavljanje. Testirajte svaki sloj prije dodavanja eskalacije ili nadjačavanja uređaja.",
      "alarmEscalationBody": "Podesite odgodu, ozbiljnost, dodatne ciljeve, neobavezan događaj, interval ponavljanja i najveći broj ponavljanja za neriješene alarme.",
      "sosEscalationBody": "Eskalacija SOS-a je neovisna. Tiha prisila može otkriti status hitnog slučaja, pa odaberite pouzdane ciljeve i testirajte tijek rada.",
      "editorDeliveryBody": "Naslijedi zadržava uobičajeno ponašanje. Izričito Tiho, Vibracija ili Zvuk nadjačava predložak tog događaja i bilježi se u povijesti.",
      "escalationIntro": "Eskalacija se pokreće samo kada alarm ili SOS događaj ostane neriješen nakon svoje odgode. Neposredni ciljevi se obavještavaju prvi.",
      "testingIntro": "Testirajte od jednostavne isporuke do ponašanja životnog ciklusa. Osnovni test ne dokazuje usmjeravanje alarma, nadjačavanja, radnje ni potvrde primitka.",
      "emptyGroupBody": "Skupina bez omogućenih odredišta ne može isporučiti. RUBISE bilježi siguran preskočen rezultat i ne izmišlja zamjenskog primatelja.",
      "historyIntro": "Povijest obavijesti je operativni zapis kratkog zadržavanja koji objašnjava zašto je RUBISE odabrao odredište i što je mogao provjeriti.",
      "deviceIdentityBody": "Odaberite točan otkriveni cilj ili identifikator za krajnju točku. Prijateljski RUBISE naziv samo je oznaka; isporuka koristi spremljenu vrstu cilja i identifikator prijenosa.",
      "severityBody": "Informacija, Upozorenje, Kritično i Hitno mogu se razriješiti u tiho, vibraciju ili zvuk. Izričita nadjačavanja Uređivača poruka imaju prednost.",
      "generalShortcutsBody": "Koristite prečace u Općenito za izravan prelazak na povezane postavke. Prebacivanje kartica čuva vrijednosti nacrta koje Obavijesti već drže.",
      "reminderRepeatBody": "Vrijeme ponavljanja upravlja kasnijim podsjetnicima. Najveći broj ograničava slanja; nula može nastaviti do rješenja tamo gdje sučelje navodi to ponašanje.",
      "actionableIntro": "Obavijesti s radnjama dodaju naredbe poput Razoružaj ili Otvori RUBISE. Zahtjevi i dalje prolaze kroz RUBISE autorizaciju i provjere stanja.",
      "timerModeBody": "Kada nova aktivnost nije obavezna, podsjećajte u podešenom intervalu. Težište poruke ostaje koliko dugo je alarm okinut.",
      "actionSecurityWarning": "Obavijesti s radnjama tretirajte kao daljinske upravljače. Radije koristite zaštitu PIN-om, pouzdane uređaje i najmanje moćan skup radnji koji je potreban.",
      "languageTemplatesBody": "Uređujte jedan događaj i jezik odjednom. Jezik uređaja odabire prikazani katalog, a nedostajući prilagođeni tekst slijedi lanac zamjene.",
      "reminderEscalationBody": "Podsjetnici drže trenutne primatelje obaviještenima. Eskalacija može kontaktirati dodatne primatelje ili pokrenuti događaj automatizacije nakon nove odgode.",
      "writingBody": "Počnite činjenicom životnog ciklusa, zatim izvorom i vremenom. Kod podsjetnika je primarno trajanje alarma, a aktivnost senzora je potporni kontekst.",
      "historyReceiptsBody": "Prihvaćeno znači da je Home Assistant dovršio poziv usluge. Potvrđeno od Companiona znači da je stigao povezani događaj aplikacije. Ništa od toga ne dokazuje da je čovjek čitao.",
      "platformBody": "Android i iOS razlikuju se u kanalima, zamjeni, potvrdama primitka i radnjama. RUBISE primjenjuje podržana sigurna polja uz zadržavanje dosljednog usmjeravanja.",
      "editorIntro": "Uređivač poruka prilagođava naslove, tekstove, ponašanje, pravilo potvrde primitka i radnje registriranih događaja bez promjene pravila usmjeravanja.",
      "earlyActivityBody": "Aktivnost se može uočiti prije nego što je podsjetnik na redu. Mehanizam čeka podešena vremenska vrata umjesto slanja nekontroliranih duplikata.",
      "editorReceiptBody": "Naslijedi koristi pravilo uređaja. Zatraži potvrdu traži od podržanih aplikacija Companion korelacijske događaje. Nije zatraženo izbjegava čekanje.",
      "globalDisableWarning": "Onemogućavanje obavijesti može ukloniti udaljene putove upozorenja i upravljanja. Neovisno provjerite lokalne sirene i panele prije nego se oslonite na ovo postavljanje.",
      "overrideWarning": "Nadjačavanje zvuka ili glasnoće može zaobići uobičajena očekivanja glasnoće ili fokusa telefona. Ostavite ga za namjerne hitne putove i testirajte svaki uređaj.",
      "durableActionsBody": "Novija obavijest ili vizualna zamjena ne poništava stariju radnju zaštićenu PIN-om. Ishod određuju valjan PIN i trenutno stanje.",
      "volumeOverrideBody": "Sadržaji nadjačavanja platforme mogu zaobići uobičajeno ponašanje zvuka telefona za odabrane ozbiljnosti. Podrška se razlikuje po operacijskom sustavu i verziji aplikacije.",
      "securityIntro": "Obavijesti mogu otkriti stanje kućanstva i pružiti daljinsko upravljanje. Primijenite načelo najmanjih ovlasti na primatelje, radnje, pretpreglede i hitna nadjačavanja.",
      "historyPrivacyBody": "Pohrana pretpregleda je prema zadanim postavkama isključena. PIN-ovi, tokeni radnji, vjerodajnice, ID-ovi oznaka, koordinate, tajne usluga i sirovi sadržaji nikad se ne smiju pohranjivati.",
      "deliveryOrderBody": "RUBISE prvo razrješava izričito nadjačavanje Uređivača poruka, zatim pravilo događaja i toka alarma, zatim ponašanje ozbiljnosti, i na kraju zadano ponašanje uređaja.",
      "remindersIntro": "Podsjetnici o još okinutom alarmu javljaju da alarm ostaje Okinut. Odvojeni su od početne obavijesti Alarm se oglasio i upozorenja samo senzora.",
      "ruleTargetsBody": "Odaberite samo primatelje kojima događaj treba. Izravni uređaji i skupine mogu se razriješiti na istu krajnju točku; usmjeravanje primjenjuje zaštitu od duplikata po događaju i odredištu.",
      "groupResolutionBody": "U trenutku slanja skupina se proširuje na omogućene uređaje. Svako odredište prima vlastiti jezik, ponašanje, poziv usluge i zapis Povijesti uz zadržavanje rute skupine.",
      "defaultModeBody": "Događaji okidanja alarma i događaji bez specifičnijeg ponašanja koriste zadano ponašanje uređaja. Oznake ozbiljnosti razvrstavaju ostale događaje i ne zamjenjuju zadano ponašanje toka alarma.",
      "currentRegistryBody": "Sustav u radu prijavljuje registriranih definicija događaja obavijesti: {{count}}. Tehnički ID-ovi prikazani su za automatizaciju i rješavanje problema; uobičajene poruke koriste prevedene oznake.",
      "currentRegistryBody_one": "Sustav u radu prijavljuje registriranu definiciju događaja obavijesti: {{count}}. Tehnički ID-ovi prikazani su za automatizaciju i rješavanje problema; uobičajene poruke koriste prevedene oznake.",
      "currentRegistryBody_few": "Sustav u radu prijavljuje registrirane definicije događaja obavijesti: {{count}}. Tehnički ID-ovi prikazani su za automatizaciju i rješavanje problema; uobičajene poruke koriste prevedene oznake.",
      "receiptBody": "Prihvaćanje Home Assistanta dokazuje samo da je poziv notify dovršen. Podržane Companion aplikacije mogu kasnije emitirati događaje primitka ili uklanjanja. To su signali aplikacije, a ne dokaz da je osoba pročitala poruku.",
      "devicesIntro": "Uređaj za obavijesti je RUBISE odredište potkrijepljeno tipiziranim prijenosom Home Assistanta. Pohranjuje jezik, zadano ponašanje, ponašanje ozbiljnosti, pravilo potvrde primitka, metapodatke platforme i mogućnosti neovisno o svojoj prijateljskoj oznaci.",
      "entryTriggeredBoundary": "Odgoda ulaza je samo upozorenje prije okidanja. Ako alarm prijeđe u Okinut, RUBISE neovisno stvara i usmjerava obavijest Alarm se oglasio. Odgoda ulaza nikad je ne smije potisnuti niti zamijeniti.",
      "generalEnableBody": "Globalna sklopka upravlja slanjem RUBISE obavijesti. Njezino isključivanje pauzira uobičajena slanja, ali ne mijenja stanje alarma, događaje, pravila, zapise uređaja niti Home Assistant obavijesti stvorene drugdje.",
      "overviewIntro": "RUBISE stvara strukturirani događaj, razrješava pravila i ciljeve, prikazuje ispravan jezik i predložak, primjenjuje ponašanje isporuke, traži od Home Assistanta da pozove svaku uslugu notify i bilježi jedan rezultat isporuke po razriješenom uređaju.",
      "pipelineDiagram": "RUBISE događaj\n  -> konfiguracija događaja i pravila usmjeravanja\n  -> razrješavanje skupine i uređaja\n  -> jezik i predložak poruke\n  -> ozbiljnost i ponašanje isporuke\n  -> Home Assistant usluga notify\n  -> neobavezna potvrda primitka Companion\n  -> Povijest obavijesti",
      "sharedEngineBody": "Životni ciklus alarma, SOS, Upozorenja senzora, podsjetnici, eskalacija, privremeni pristup, odlazak telefona, poruke sustava i probna slanja koriste isti model uređaja, skupina, ponašanja, jezika i povijesti. Neuspjeh zapisa u povijest nikad ne smije blokirati obavijest o alarmu ili SOS-u.",
      "defaultModeTitle": "Zadani način obavijesti",
      "clearReplaceTitle": "Očisti pa zamijeni",
      "mobileAppTransportTitle": "Mobilna aplikacija",
      "html5TransportTitle": "Push u pregledniku (HTML5)",
      "notifyEntityTransportTitle": "Entitet Notify",
      "legacyTransportTitle": "Naslijeđena usluga Notify",
      "eventOutputTransportTitle": "Izlaz događaja",
      "transportDiscoveryTitle": "Otkrivanje i vlasništvo",
      "transportReceiptTitle": "Ograničenja prihvaćanja i potvrde primitka",
      "legacyTransportBody": "Poziva izričito podešenu uslugu notify za integracije koje ne izlažu entitet notify. Time se čuva kompatibilnost, ali opcije specifične za uslugu ne tretiraju se kao prenosive mogućnosti.",
      "transportsIntro": "RUBISE normalizira nekoliko prijenosa obavijesti Home Assistanta u jedan model usmjeravanja. Vrsta cilja određuje koje su značajke isporuke dostupne; nepodržane značajke izostavljaju se umjesto da se pogađaju.",
      "capabilityNegotiationTitle": "Isporuka svjesna mogućnosti",
      "mobileAppTransportBody": "Poziva uslugu notify.mobile_app_* u vlasništvu registracije aplikacije Companion. Najbogatija je vrsta cilja i može podržavati gumbe radnji, opcije isporuke za Android ili iOS, ponašanje zamjene i događaje potvrde primitka Companion.",
      "transportDiscoveryBody": "Otkrivanje koristi registar i metapodatke usluga Home Assistanta gdje su dostupni. Dvosmislene kandidate pregledajte ručno; RUBISE ne smije dodjeljivati vlasništvo neodređenim podudaranjem naziva niti tiho preusmjeravati cilj na drugi uređaj kućanstva.",
      "notifyEntityTransportBody": "Poziva otkriveni entitet notify.* kroz podržanu radnju notify Home Assistanta. Mogućnosti ovise o integraciji koja posjeduje entitet, pa RUBISE šalje prenosivi omot naslova i poruke osim ako nije navedena bogatija podrška.",
      "html5TransportBody": "Koristi HTML5 push Home Assistanta za registrirane preglednike. Dozvole preglednika, ograničenja rada u pozadini i zdravlje pretplate utječu na isporuku. Ako registracija istekne, ponovno registrirajte taj preglednik, ponovno učitajte HTML5 Push Notifications, ponovno provjerite i zamijenite spremljenu krajnju točku kada se pojavi nova. RUBISE čuva stabilan cilj i njegove rute. Radnje samo za mobilne uređaje, kanali platforme i potvrda primitka Companion ne pretpostavljaju se.",
      "capabilityNegotiationBody": "Radnje, zahtjevi za potvrdu primitka, nadjačavanja zvuka, sadržaji platforme i metapodaci zamjene primjenjuju se samo kada cilj navede podršku. Jezik, predlošci, skupine, pravila i Povijest ostaju zajednički svakoj vrsti cilja.",
      "eventOutputTransportBody": "Pokreće događaj Home Assistanta s ograničenim, verzioniranim omotom obavijesti. Namijenjeno je automatizacijama i mostovima kompatibilnosti, a ne kao dokaz isporuke na uređaj. Izravni i dijeljeni načini događaja te standardni ili minimalni predlošci određuju usmjeravanje i razinu pojedinosti.",
      "eventOutputPrivacyHelp": "Izlazi događaja mogu automatizacijama izložiti prikazani kontekst obavijesti i alarma. Koristite minimalni izlaz gdje je moguće, provjerite verziju sheme i prosljeđujte samo obavezna polja. RUBISE nikad ne uključuje PIN-ove, tokene radnji, tajne vjerodajnica niti sirove koordinate lokacije u kanonski omot.",
      "transportReceiptBody": "Prihvaćeno znači da je Home Assistant dovršio poziv usluge ili radnje. Podržani Companion ciljevi mogu kasnije potvrditi primitak u aplikaciji, a podržani HTML5 preglednici mogu emitirati povratne pozive primljeno, kliknuto ili zatvoreno. Ostali entiteti notify, naslijeđene usluge i Izlazi događaja možda nemaju usporedivu potvrdu primitka na uređaju, pa ih Povijest ne smije nazivati isporučenima ni pročitanima."
    },
    "context": {
      "open": "Otvori pomoć: {{section}}",
      "description": "Trebate smjernice za ovaj odjeljak? Otvorite odgovarajuću temu bez napuštanja Obavijesti."
    },
    "tests": {
      "group": {
        "title": "Proširenje skupine",
        "description": "Potvrdite jedan rezultat u povijesti za svaki razriješeni uređaj."
      },
      "severity": {
        "title": "Ponašanje ozbiljnosti",
        "description": "Testirajte pridruživanja Informacija, Upozorenje, Kritično i Hitno."
      },
      "editor": {
        "title": "Zamjena predloška",
        "description": "Testirajte jezike, duge oznake, nedostajući kontekst i nadjačavanja ponašanja."
      },
      "actionable": {
        "title": "Autorizacija radnje",
        "description": "Testirajte valjane i nevaljane PIN-ove, odbijanje zbog stanja, trajne starije radnje i upravljanje događajem."
      },
      "basic": {
        "title": "Osnovna isporuka na uređaj",
        "description": "Pošaljite jedan običan test svakom podešenom uređaju."
      },
      "reminder": {
        "title": "Podsjetnik o još okinutom alarmu",
        "description": "Provjerite vrijeme, ograničenje aktivnošću, tekst usmjeren na alarm i ponašanje zaustavljanja."
      },
      "override": {
        "title": "Nadjačavanje zvuka i glasnoće",
        "description": "Provjerite hitne događaje na pravom telefonu s njegovim postavkama fokusa i glasnoće."
      },
      "escalation": {
        "title": "Odgoda eskalacije i ponavljanja",
        "description": "Provjerite dodatne ciljeve, pokretanje događaja, interval i najveći broj."
      },
      "lifecycle": {
        "title": "Od odgode ulaza do obavijesti Alarm se oglasio",
        "description": "Pustite da odgoda ulaza istekne i provjerite zasebnu obavijest Alarm se oglasio i zapis u povijesti."
      },
      "receipt": {
        "title": "Korelacija potvrde primitka",
        "description": "Provjerite da podržani događaji primljeno ili uklonjeno odgovaraju pravom retku; nedostajuće potvrde ostaju nepoznate."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Ništa nije poslano",
        "description": "Provjerite globalnu sklopku, pravilo događaja, uređaj, uslugu notify, članstvo u skupini i preskočenu povijest."
      },
      "actionRejected": {
        "title": "Radnja je odbijena",
        "description": "Provjerite PIN autorizaciju, zaključavanje, trenutno stanje, dozvole i opseg bez PIN-a."
      },
      "noSound": {
        "title": "Telefon je ostao tih",
        "description": "Provjerite razriješeno ponašanje, pridruživanje ozbiljnosti, kanal, način fokusa, glasnoću i ograničenja platforme."
      },
      "olderAction": {
        "title": "Starija radnja još radi",
        "description": "Ovo je očekivano za trajne radnje zaštićene PIN-om; ishod određuju valjan PIN i trenutno stanje."
      },
      "overrideMissing": {
        "title": "Nadjačavanje glasnoće nije primijenjeno",
        "description": "Provjerite odabranu ozbiljnost, učinkovito ponašanje Zvuk, podršku platforme i pojedinosti povijesti."
      },
      "editorOverride": {
        "title": "Ponašanje Uređivača poruka se razlikuje",
        "description": "Izričito nadjačavanje događaja ima prednost pred zadanim vrijednostima uređaja. Odaberite Naslijedi za vraćanje uobičajenog razrješavanja."
      },
      "partialGroup": {
        "title": "Samo dio skupine ga je primio",
        "description": "Filtrirajte po skupini i usporedite svaki uređaj radi onemogućenih, preskočenih, neuspjelih ili nepodržanih rezultata."
      },
      "actionsMissing": {
        "title": "Radnje obavijesti nedostaju",
        "description": "Potvrdite da događaj i uređaj podržavaju radnje te da je slanje koristilo put s radnjama."
      },
      "receiptMissing": {
        "title": "Nije se pojavila potvrda primitka Companion",
        "description": "Podrška varira. Potvrdite da je potvrda primitka zatražena i pregledajte dijagnostiku nepodudaranja. Izostanak je nepoznat, a ne dokaz neuspjeha."
      },
      "triggerMissing": {
        "title": "Odgoda ulaza je stigla, ali obavijest Alarm se oglasio nije",
        "description": "Potvrdite da je alarm dosegnuo Okinut te da je obavijest Alarm se oglasio omogućena i usmjerena. Odgoda ulaza nikad nije zamjena."
      },
      "acceptedNotReceived": {
        "title": "Povijest kaže Prihvaćeno, ali telefon ga nije prikazao",
        "description": "Prihvaćeno znači samo da je Home Assistant prihvatio poziv. Provjerite mrežu, registraciju aplikacije, ograničenja OS-a, kanale i dozvole."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Pošalji osnovni test",
        "description": "Potvrdite da Home Assistant prihvaća poziv usluge i da ga željena krajnja točka prima."
      },
      "rules": {
        "title": "Dodijeli pravila događaja",
        "description": "Odaberite primatelje i ozbiljnost za registrirane događaje."
      },
      "editor": {
        "title": "Prilagodi poruke",
        "description": "Pretpregledajte prijevode, rezervirane izraze, ponašanje, pravilo potvrde primitka i radnje."
      },
      "reminders": {
        "title": "Podesi podsjetnike",
        "description": "Odaberite samo mjerač vremena ili ograničenje aktivnošću, vrijeme ponavljanja i ograničenja."
      },
      "configureDevice": {
        "title": "Podesi svaki uređaj",
        "description": "Postavite jezik, zadani način, ponašanje ozbiljnosti, pravilo potvrde primitka i potrebna nadjačavanja platforme."
      },
      "groups": {
        "title": "Izgradi skupine primatelja",
        "description": "Stvorite skupine za višekratnu uporabu i provjerite je li svaki član omogućen."
      },
      "discover": {
        "title": "Otkrij ili dodaj uređaje",
        "description": "Registrirajte svaku željenu uslugu notify i dajte joj jasan naziv."
      },
      "actionable": {
        "title": "Omogući potrebne radnje",
        "description": "Radije koristite radnje zaštićene PIN-om i testirajte odbijanje kao i uspjeh."
      },
      "escalation": {
        "title": "Pažljivo dodaj eskalaciju",
        "description": "Odaberite odgođene dodatne ciljeve, neobavezne događaje i ograničena ponavljanja."
      },
      "enable": {
        "title": "Omogući isporuku obavijesti",
        "description": "Uključite Obavijesti i potvrdite da su usluge notify Home Assistanta dostupne."
      },
      "history": {
        "description": "Provjerite pokušaje po uređaju, rute, prihvaćanje, potvrde primitka, neuspjehe i preskakanja.",
        "title": "Provjeri Povijest obavijesti"
      }
    },
    "title": "Pomoć za obavijesti",
    "tableOfContents": "Teme pomoći za obavijesti",
    "copyAria": "Kopiraj primjer u međuspremnik",
    "unavailable": "Pomoć za obavijesti privremeno je nedostupna.",
    "deliveryUnaffected": "Konfiguracija i isporuka obavijesti ostaju dostupne.",
    "security": {
      "coordinates": "Obavijesti i njihova povijest ne smiju pohranjivati GPS koordinate ni sadržaje trackera.",
      "receipts": "Potvrde primitka Companion potvrđuju povezani događaj aplikacije, a ne da je osoba pročitala ili razumjela poruku.",
      "tokens": "Potpisi radnji, URL-ovi webhookova, vjerodajnice usluga i sirovi sadržaji isključeni su iz povijesti i metapodataka pomoći koji su vidljivi korisniku.",
      "sharedDevices": "Pregledajte dijeljene tablete, skupine, ciljeve eskalacije i pretpreglede jer poruke mogu otkriti informacije o kućanstvu i sigurnosti.",
      "pin": "PIN-ovi se provjeravaju samo kroz sigurne tokove alarma ili događaja i nikad ne pripadaju predlošcima, pretpregledima, povijesti ni dijagnostici."
    },
    "readOnly": "Ovaj vodič je samo za čitanje. Njegovo otvaranje ne sprema postavke, ne odbacuje nacrte niti šalje obavijesti.",
    "metadataUnavailable": "Registar obavijesti uživo nije se mogao učitati. Vodič za postavljanje ostaje dostupan, ali tehnički popisi mogu biti nepotpuni.",
    "introduction": "Postavite, testirajte i rješavajte probleme RUBISE obavijesti od usmjeravanja do primitka na uređaju. Ovaj vodič prati trenutni mehanizam obavijesti."
  },
  "credentialManager": {
    "title": "Upravljanje vjerodajnicama",
    "tabs": {
      "credentials": "Vjerodajnice",
      "help": "Pomoć",
      "readers": "Čitači"
    },
    "actions": {
      "activity": "Aktivnost",
      "test": "Test",
      "add": "Dodaj vjerodajnicu",
      "close": "Zatvori",
      "next": "Sljedeće",
      "previous": "Prethodno",
      "addOverride": "Dodaj nadjačavanje",
      "removeSource": "Ukloni izvor",
      "applyFilters": "Primijeni filtre",
      "runSafeTest": "Pokreni siguran test",
      "removeOverride": "Ukloni nadjačavanje",
      "enroll": "Upiši vjerodajnicu",
      "forgetReader": "Zaboravi zastarjeli čitač",
      "configureBehavior": "Podesi ponašanje čitača",
      "configureSource": "Podesi ili ukloni izvor",
      "cleanupNow": "Očisti sada",
      "deleteFiltered": "Izbriši filtrirano",
      "clearAll": "Očisti sve",
      "enableReader": "Omogući čitač",
      "restoreReader": "Vrati čitač",
      "configureDefault": "Podesi zadano",
      "disableReader": "Onemogući čitač",
      "addTag": "Dodaj oznaku ili otisak prsta"
    },
    "labels": {
      "active": "Aktivno",
      "signed_out": "Odjavljeno",
      "disabled": "Onemogućeno",
      "removed": "Uklonjeno",
      "unavailable": "Nedostupno",
      "event": "Događaj",
      "result": "Rezultat",
      "allUsers": "Svi korisnici",
      "allCredentials": "Sve vjerodajnice",
      "allReaders": "Svi čitači",
      "chooseCredential": "Odaberi vjerodajnicu",
      "chooseReader": "Odaberi čitač",
      "unknownReader": "Nepoznat čitač",
      "reader": "Čitač",
      "orphaned": "Osirotjelo",
      "replaced": "Zamijenjeno",
      "unknownUser": "Nepoznat korisnik",
      "securityCapability": "Sigurnosna mogućnost",
      "additionalVerification": "Dodatna provjera",
      "credential": "Vjerodajnica",
      "review": "Pregledaj",
      "user": "Korisnik",
      "label": "Oznaka"
    },
    "behavior": {
      "identifyOnly": "Samo identifikacija",
      "directAction": "Izravna radnja",
      "singleAction": "Jedna radnja",
      "inheritReader": "Naslijedi čitač",
      "credentialOnly": "Samo vjerodajnica",
      "authorizeNextAction": "Autentifikacija",
      "credentialThenPin": "Vjerodajnica, zatim PIN",
      "stateAware": "Naoružavanje / razoružavanje svjesno stanja"
    },
    "readers": {
      "overrides": "Nadjačavanja vjerodajnice i čitača",
      "sources": {
        "homeAssistant": "Oznake Home Assistanta",
        "esphome": "ESPHome čitači",
        "mqtt": "MQTT čitači",
        "rfBridge": "RF Bridge čitači",
        "external": "Vanjski čitači",
        "companion": "Čitači Home Assistanta / Companion"
      },
      "safeFallback": "Sigurna sustavna zamjena",
      "inactiveGroup": "Nedostupno, uklonjeno i osirotjelo",
      "safeFallbackHelp": "Koristi se samo kada ni nadjačavanje vjerodajnice i čitača ni zadana vrijednost čitača ne odabiru ponašanje.",
      "overridesHelp": "Koristite ih samo kada se jedna vjerodajnica treba ponašati drukčije na jednom čitaču. Nadjačavanja u paru imaju prednost pred zadanom vrijednošću vjerodajnice; osirotjela nadjačavanja ostaju vidljiva, ali ne mogu dati ovlast.",
      "retiredHelp": "Ovaj čitač čuva se radi revizije i vidljivosti osirotjelih pravila. Ne može identificirati, odobravati, upisivati niti izvršavati radnje.",
      "pairHelp": "Ova iznimka vrijedi samo za gore navedenu vjerodajnicu i čitač. Uklonite je za povratak na zadanu vrijednost vjerodajnice.",
      "openEsphomeManager": "Otvori ESPHome upravitelj",
      "labels": {
        "growStatus": "Grow modul",
        "desiredMethod": "Željena metoda",
        "expectedFirmware": "Očekivani firmware",
        "observedFirmware": "Uočeni firmware"
      },
      "readiness": {
        "ready": "Spremno za upis",
        "notReady": "Nije spremno za upis"
      },
      "chooseExactBinding": "Odaberite točno povezivanje čitača",
      "availableUnlinked": "Dostupni / nepovezani ESPHome čitači",
      "physicalManagedByEsphome": "Fizički čitač kojim upravlja ESPHome upravitelj",
      "exactBindingRequired": "Prije pokretanja upisa otiska prsta odaberite trenutno povezivanje čitača s provjerenim identitetom čitača.",
      "availableUnlinkedHelp": "Pregledajte upravljane ESPHome čitače koji nisu povezani s trenutnim povezivanjem čitača, trebaju popravak životnog ciklusa ili su izvan mreže.",
      "physicalManagedByEsphomeHelp": "Firmware, sigurnost modula, oporavak, zamjena i hardverska dijagnostika kontroliraju se u ESPHome upravitelju. Upravljanje vjerodajnicama upravlja samo logičkim povezivanjima i upisom.",
      "templatePolicy": "Postojeći predlošci",
      "chooseAdoptUser": "Odaberite korisnika koji posjeduje ovaj otisak prsta",
      "templatePolicyAdoptConfirm": "Preuzmi podudarni predložak",
      "templatePolicyFresh": "Upiši u sljedeći prazni utor",
      "templatePolicyErase": "Izbriši predloške i upiši iznova",
      "templatePolicyAdopt": "Zadrži i preuzmi postojeće predloške (podudaranje uživo)",
      "templatePolicyAdoptMatched": "Podudarni utor {{slot}}. Odaberite korisnika i oznaku. Sam broj utora ne dodjeljuje vlasništvo.",
      "templatePolicyHelp": "Podudaranje uživo preuzmite tek nakon što se prikaže podudarni utor; brojevi utora nikad ne dodjeljuju vlasništvo. Brisanje briše svaki predložak na modulu, uključujući otiske prstiju već dodijeljene korisnicima.",
      "templateInventory": "Popis fizičkog modula: zauzeto {{occupied}} od {{capacity}} utora.",
      "policySummary": "Ponašanje: {{behavior}} · Provjera: {{verification}} · Najveća ovlast: {{capability}}"
    },
    "test": {
      "ready": "Spremno",
      "needsAttention": "Treba pažnju",
      "testing": "Testiranje…",
      "title": "Testiraj oznake i otiske prstiju",
      "help": "Ovaj test utvrđuje spremnost prepoznavanja i učinkovito pravilo. Nikada ne upisuje vjerodajnicu niti upravlja alarmom.",
      "scanHelp": "Prislonite oznaku ili prst da vidite hoće li biti prepoznati. Tijekom testa očitanja na ovom čitaču samo prikazuju rezultat ovdje. Ne upravljaju alarmom. Ostali čitači rade kao i obično.",
      "start": "Pokreni test",
      "stop": "Zaustavi test",
      "waiting": "Čeka se očitanje. Preostalo vrijeme: {{time}}",
      "ended": "Test je završio.",
      "endedArmed": "Test je završio jer alarm više nije razoružan. Očitanja ponovno rade normalno.",
      "withoutScan": "Provjeri bez očitanja",
      "recognized": "Prepoznato",
      "notRecognized": "Nije prepoznato",
      "refused": "Prepoznato, ali odbijeno",
      "outcome": "Pri uobičajenoj upotrebi: {{result}}",
      "failed": "Test očitanja nije bilo moguće pokrenuti ili osvježiti.",
      "reasons": {
        "credentialDisabled": "Ova je vjerodajnica onemogućena.",
        "userDisabled": "Račun ove osobe je onemogućen.",
        "access": "Pristup ove osobe trenutačno ne vrijedi.",
        "credentialKind": "Ovaj čitač ne prihvaća ovu vrstu vjerodajnice.",
        "role": "Uloga ove osobe nije dopuštena na ovom čitaču.",
        "credentialReader": "Ova vjerodajnica nije dopuštena na ovom čitaču.",
        "reader": "Ovaj je čitač onemogućen ili nije dovoljno pouzdan.",
        "action": "Ova radnja nije dopuštena ili nije podešena.",
        "tagContent": "Sadržaj oznake se promijenio ili se ne može provjeriti.",
        "fingerprintModule": "Modul otiska prsta nije mogao potvrditi ovo očitanje.",
        "tagReader": "Ova oznaka nije postavljena za ovaj čitač.",
        "tagLimits": "Oznaka se sada ne može koristiti. Provjerite njezine dane, vremena i zadnji dan u Receptima."
      }
    },
    "help": {
      "policy": "Pravilo",
      "troubleshooting": "Rješavanje problema",
      "present": "Predoči",
      "security": "Sigurnost",
      "ownership": "Vlasništvo",
      "flow": "Kako radi",
      "applyPolicy": "Primijeni pravilo",
      "presentHelp": "Čitač prijavljuje alias vjerodajnice.",
      "verifyHelp": "RUBISE utvrđuje korisnika i provjerava pristup.",
      "applyPolicyHelp": "Nadjačavanje, zadana vrijednost čitača, zatim sigurna zamjena.",
      "troubleshootingHelp": "Koristite Test za potvrdu prepoznavanja i učinkovitog pravila bez naoružavanja ili razoružavanja. ESPHome i MQTT prijenos podesite u njihovim vlastitim panelima. Uklonjeni čitači ostaju vidljivi radi revizije dok ih izričito ne zaboravite.",
      "topics": "Teme pomoći za Upravljanje vjerodajnicama",
      "flowTitle": "Tijek vjerodajnice",
      "verify": "Provjeri"
    },
    "activity": {
      "loading": "Učitavanje…",
      "title": "Aktivnost vjerodajnica",
      "records": "Zapisa: {{count}} · stranica {{page}} od {{pages}}",
      "records_one": "Zapis: {{count}} · stranica {{page}} od {{pages}}",
      "records_few": "Zapisa: {{count}} · stranica {{page}} od {{pages}}",
      "cleanupHelp": "Radnje čišćenja zahtijevaju PIN administratora i autorizaciju Zaključavanja konfiguracije. Izbriši filtrirano zahtijeva barem jedan aktivan filtar.",
      "entry": "Aktivnost vjerodajnica",
      "actions": {
        "credential_authenticated": "Vjerodajnica prihvaćena",
        "credential_denied": "Vjerodajnica odbijena",
        "credential_identity_denied": "Vjerodajnica odbijena",
        "credential_identity_seen": "Vjerodajnica prepoznata",
        "credential_identity_missing": "Nepoznata vjerodajnica",
        "credential_identity_unknown_reader": "Očitanje s nepoznatog čitača",
        "credential_identity_created": "Vjerodajnica stvorena",
        "credential_identity_deleted": "Vjerodajnica izbrisana",
        "credential_alias_added": "Alias dodan",
        "credential_alias_deleted": "Alias izbrisan",
        "credential_alias_revoked": "Alias opozvan",
        "credential_removed": "Vjerodajnica uklonjena",
        "credential_authorization_defaults_changed": "Zadane vrijednosti autorizacije promijenjene",
        "credential_enrollment_started": "Upis započet",
        "credential_enrollment_scan_captured": "Očitanje za upis snimljeno",
        "credential_enrollment_verified": "Upis provjeren",
        "credential_enrollment_completed": "Upis dovršen",
        "credential_enrollment_cancelled": "Upis otkazan",
        "credential_enrollment_failed": "Upis nije uspio",
        "credential_enrollment_confirmation_failed": "Potvrda upisa nije uspjela",
        "credential_enrollment_duplicate": "Vjerodajnica je već upisana",
        "credential_enrollment_mismatch": "Očitanja za upis nisu se podudarala",
        "credential_enrollment_wrong_device": "Očitanje s pogrešnog čitača",
        "credential_enrollment_inventory_rejected": "Popis čitača odbijen",
        "credential_enrollment_event_ignored": "Događaj upisa zanemaren",
        "credential_enrollment_changed": "Upis promijenjen",
        "credential_enrollment_update": "Upis ažuriran",
        "credential_session_started": "Autorizacija započeta",
        "credential_session_consumed": "Autorizacija iskorištena",
        "credential_session_denied": "Autorizacija odbijena",
        "credential_session_expired": "Autorizacija istekla",
        "credential_session_invalidated": "Autorizacija otkazana",
        "credential_session_absent": "Nema aktivne autorizacije",
        "credential_issuance_prepared": "Izdavanje vjerodajnice pripremljeno",
        "credential_issuance_cancelled": "Izdavanje vjerodajnice otkazano",
        "credential_issued": "Vjerodajnica izdana",
        "fingerprint_backend_mapping_removed": "Mapiranje otiska prsta uklonjeno",
        "fingerprint_delete_requested": "Zatraženo brisanje otiska prsta",
        "credential_scan_test_started": "Test očitanja započet",
        "credential_scan_test_ended": "Test očitanja završen",
        "tag_run": "Oznaka korištena"
      },
      "results": {
        "success": "Uspjeh",
        "failure": "Neuspjeh",
        "denied": "Odbijeno",
        "accepted": "Prihvaćeno",
        "failed": "Neuspjelo",
        "info": "Informacija",
        "pending": "Na čekanju",
        "cancelled": "Otkazano"
      }
    },
    "add": {
      "failed": "Vjerodajnica nije mogla biti stvorena.",
      "help": "Prvo stvorite logičku vjerodajnicu. Ostaje neaktivna dok ne upišete ili povežete alias čitača."
    },
    "discovery": {
      "notAdded": "Nije dodano",
      "added": "Dodano",
      "add": "Dodaj onemogućeno",
      "deviceId": "ID uređaja Home Assistanta",
      "title": "Pronađi čitače",
      "scanning": "Traženje čitača…",
      "scan": "Pronađi vjerojatne čitače",
      "showAll": "Prikaži sve HA uređaje",
      "unknownIntegration": "Nepoznata integracija",
      "manual": "Napredno: dodaj prema ID-u uređaja Home Assistanta",
      "help": "Pronađite uređaje Home Assistanta koji šalju događaje tag_scanned i upravljane ESPHome čitače. Novi čitači počinju onemogućeni i samo s identifikacijom. Čitač Home Assistanta može se sigurno naučiti i kada stigne njegovo prvo očitanje.",
      "working": "Radim…",
      "actions": {
        "enable": "Omogući čitač",
        "restore": "Vrati čitač",
        "open": "Otvori čitač",
        "diagnose": "Dijagnosticiraj čitač",
        "add_to_reader_bindings": "Dodaj u povezivanja čitača",
        "forget_and_add": "Zaboravi potiskivanje i dodaj",
        "retire_and_add": "Povuci zastarjelo povezivanje i dodaj"
      },
      "states": {
        "not_registered": "Nije registrirano",
        "active_current": "Trenutno povezivanje",
        "offline": "Čitač je izvan mreže",
        "stale_incarnation": "Zastarjela inkarnacija čitača",
        "suppressed": "Ponovno otkrivanje je potisnuto",
        "disabled_current": "Trenutno povezivanje je onemogućeno",
        "excluded_current": "Trenutno povezivanje je isključeno"
      },
      "actionFailed": "Radnja životnog ciklusa čitača nije mogla biti dovršena.",
      "noEsphomeReaders": "Nisu pronađeni dostupni ili nepovezani ESPHome čitači vjerodajnica."
    },
    "defaults": {
      "title": "Zadane vrijednosti vjerodajnica",
      "help": "Odaberite što svaka vjerodajnica obično radi na svakom kompatibilnom čitaču. Specifično nadjačavanje vjerodajnice i čitača i dalje ima prednost."
    },
    "scope": {
      "manualCompatibility": "Napredno: naslijeđeni ili vanjski ID-ovi kontrola",
      "selectedHelp": "Odobrenje mogu potrošiti samo označene kontrole RUBISE-a ili Home Assistanta.",
      "anyHelp": "Odobrenje može potrošiti bilo koja podržana interaktivna kontrola alarma RUBISE-a ili Home Assistanta. Automatizacije u pozadini i administrativne operacije ostaju isključene.",
      "linkedHelp": "Odobrenje mogu potrošiti samo kontrole fizički ili logički povezane s ovim čitačem. Namjenski upravljani čitač povezan je s RUBISE-ovim ugrađenim interaktivnim kontrolama alarma; upravljani alarmni panel povezan je sam sa sobom. Za ostale nepovezane čitače koristite Odabrane kontrole."
    },
    "policy": {
      "inheritHelp": "Koristi sljedeće podešeno pravilo u lancu prvenstva.",
      "identifyHelp": "Zabilježi tko je predočio vjerodajnicu, ali ne odobravaj niti upravljaj alarmom.",
      "authenticateHelp": "Stvori kratko jednokratno odobrenje za sljedeću prihvatljivu interaktivnu radnju alarma.",
      "directHelp": "Odmah zatraži podešenu radnju alarma nakon što prođu sve provjere pristupa i čitača."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Ovaj firmware koristi zaštićeni tijek ponovnog flashanja. Otvorite povezanu definiciju ESPHome Buildera, dovršite naznačenu fazu flashanja, zatim se vratite ovdje nakon što se čitač ponovno poveže.",
      "shortStates": {
        "offline": "Izvan mreže",
        "action_registration_pending": "Radnje na čekanju",
        "component_failed": "Komponenta nije uspjela",
        "firmware_manifest_unavailable": "Manifest nedostaje",
        "firmware_mismatch": "Firmware se ne podudara",
        "native_stage2_required": "Potrebna faza 2",
        "native_stage2_ready": "Izvorno zaštićeno",
        "protected_verified": "Zaštićeno",
        "unprotected": "Nezaštićeno",
        "provisioning_required": "Potrebno postavljanje",
        "recovery_required": "Potreban oporavak",
        "inventory_mismatch": "Popis se ne podudara",
        "replacement_suspected": "Sumnja na zamjenu",
        "provisioning": "Postavljanje",
        "verification_unavailable": "Provjera nedostupna",
        "disabling": "Onemogućavanje",
        "revision_stale": "Ponovi Oporavak",
        "preview_required": "Ponovno otvori Oporavak",
        "service_rejected": "Radnja odbijena"
      },
      "working": "Radim…",
      "actions": {
        "verify": "Provjeri sada",
        "provision": "Postavi čitač",
        "replace": "Zamijeni modul",
        "recover": "Oporavi",
        "disable": "Onemogući zaštitu",
        "refreshStatus": "Osvježi stanje firmwarea",
        "setup_new": "Postavi ovaj modul",
        "verifyCredentials": "Provjeri vjerodajnice",
        "restore_credentials": "Vrati vjerodajnice",
        "enterCredentials": "Unesite vjerodajnice za autorizaciju modula",
        "useFactoryProfile": "Koristi standardni tvornički profil Grow",
        "recoverExisting": "Oporavi postojeći modul",
        "reconnectExisting": "Ponovno poveži postojeći modul",
        "delete_slot": "Izbriši utor",
        "manageSlots": "Upravljaj spremljenim utorima",
        "reviewSlots": "Pregledaj spremljene otiske prstiju",
        "setup_with_templates": "Postavi i pregledaj predloške",
        "reconnect_existing": "Ponovno poveži registrirani modul"
      },
      "dialogTitles": {
        "provision": "Osiguraj modul otiska prsta",
        "verify": "Provjeri modul otiska prsta",
        "replace": "Zamijeni modul otiska prsta",
        "recover": "Postavi ili popravi čitač otiska prsta",
        "disable": "Onemogući zaštitu otiska prsta",
        "setup_new": "Zaštiti i postavi modul",
        "restore_credentials": "Vrati provjerene vjerodajnice modula",
        "restore_credentials_input": "Unesite vjerodajnice za autorizaciju modula",
        "slots": "Spremljeni utori otisaka prstiju",
        "delete_slot": "Izbriši spremljeni utor otiska prsta",
        "setup_with_templates": "Postavi i pregledaj spremljene otiske prstiju",
        "reconnect_existing": "Ponovno poveži registrirani modul otiska prsta"
      },
      "title": "Zaštita modula otiska prsta",
      "failure": "Provjera zaštite nije uspjela: {{reason}}",
      "states": {
        "offline": "Čitač otiska prsta je izvan mreže.",
        "action_registration_pending": "Čitač je na mreži, ali se potrebne radnje Home Assistanta još registriraju. Pričekajte kratko, zatim osvježite stanje firmwarea.",
        "component_failed": "Modul otiska prsta nije odgovorio preko UART-a. Spojite ESP32 TX na RX modula i ESP32 RX na TX modula, sa zajedničkom masom i 57.600 baud. UART signali koriste logiku od 3,3 V, ali to nije nužno napon napajanja modula: spojite V+ modula na napon koji zahtijeva njegov podatkovni list (obično 5 V za optičke Grow module s 300 utora). Ne spajajte TX na TX.",
        "firmware_manifest_unavailable": "Čitač nije objavio kompatibilan manifest firmwarea.",
        "firmware_mismatch": "Firmware uživo ne odgovara podešenoj sigurnosnoj metodi otiska prsta.",
        "native_stage2_required": "Izvorna zaštita, faza 1, je instalirana. Prije upisa ili autentifikacije flashajte fazu 2.",
        "native_stage2_ready": "Izvorna zaštita s dva flashanja, faza 2, je aktivna.",
        "protected_verified": "Ovaj čitač povezan je sa svojim provjerenim fizičkim modulom otiska prsta.",
        "provisioning": "Sigurnost modula se priprema. Autorizacija otiskom prsta ostaje blokirana.",
        "unprotected": "Povezivanje modula je onemogućeno. Može biti prihvaćen drugi modul s podudarnim zauzetim utorima.",
        "replacement_suspected": "Povezani modul nije dokazao očekivani identitet. Autorizacija otiskom prsta je u karanteni.",
        "recovery_required": "Lokalna tajna zaštite nije dostupna ili prekinuta operacija zahtijeva oporavak administratora. Grow moduli ne mogu se resetirati softverom bez valjane trenutne lozinke; koristite dokumentirani oporavak kod proizvođača ili zamijenite modul ako nijedan trezorirani kandidat ne prođe autentifikaciju.",
        "inventory_mismatch": "Popis utora modula neočekivano se promijenio. Pregledajte modul prije vraćanja pristupa otiscima prstiju.",
        "provisioning_required": "Zaštita je omogućena, ali fizički modul mora biti osiguran prije nego otisci prstiju mogu odobravati radnje.",
        "verification_unavailable": "Zadnja provjera modula nije se mogla dovršiti. Prije korištenja otisaka prstiju upotrijebite Oporavak.",
        "disabling": "Modul se vraća na tvorničke sigurnosne vrijednosti. Autorizacija otiskom prsta ostaje blokirana dok promjena nije trajno spremljena.",
        "esphome_entry_unavailable": "Unos ESPHome integracije čitača nije učitan. Ponovno ga učitajte i potvrdite da se čvor ponovno povezuje.",
        "firmware_update_required": "Instalirani firmware ne može odgovoriti na zahtjev za stanje otiska prsta na zahtjev. Ponovno ga flashajte aktualnom RUBISE definicijom.",
        "firmware_response_timeout": "RUBISE je zatražio svjež manifest firmwarea, ali čitač nije odgovorio na vrijeme. Provjerite dopuštenje HA radnje, povezivost i generiranu radnju stanja.",
        "ha_actions_disabled": "Home Assistant blokira radnje koje šalje ovaj ESPHome uređaj. Otvorite Postavke > Uređaji i usluge > ESPHome, otvorite konfiguraciju ovog uređaja i omogućite ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE nije mogao provjeriti dopuštenje za radnje Home Assistanta za ovaj ESPHome uređaj. Potvrdite da njegov unos ESPHome integracije i dalje posjeduje upravljani uređaj, da je učitan i da dopušta radnje Home Assistanta.",
        "unknown": "Spremnost otiska prsta nije potvrđena. Osvježite ili dijagnosticirajte čitač u ESPHome upravitelju.",
        "preview_required": "Ova potvrda je istekla ili se više ne podudara s čitačem. Ponovno pokrenite radnju s kartice trenutnog čitača.",
        "service_rejected": "Home Assistant je odbio teret radnje otiska prsta. Ponovno učitajte RUBISE i ponovite Oporavak. Ako se nastavi, ponovno flashajte YAML čitača.",
        "revision_stale": "Konfiguracija čitača promijenila se nakon otvaranja ove potvrde. Pregledajte trenutno stanje i ponovno pokrenite radnju.",
        "verification_required": "Firmware je povezan, ali trezorirana vjerodajnica modula nije autentificirana u ovoj sesiji pokretanja. Upotrijebite Oporavak."
      },
      "freshEnrollmentRequired": "Svaki otisak prsta mora se ponovno upisati na zamjenskom modulu. Postojeći brojevi utora nisu pouzdani.",
      "previews": {
        "replace": "RUBISE će stvoriti novu generaciju povezivanja modula. Sve prethodne vjerodajnice otisaka prstiju bit će obustavljene i zahtijevat će novi upis.",
        "verify": "RUBISE će autentificirati trenutni modul i usporediti njegov kapacitet, razinu sigurnosti i potpuni popis utora sa zaštićenim zapisom.",
        "recover": "RUBISE će prvo isprobati trenutnu tajnu, spremljene parove djelomičnih faza i lokalne unose oporavka koji nisu u karanteni, a ostali su od prekinutih operacija. Te su provjere samo za čitanje; NVM modula mijenja se tek nakon što se jedan autentificira. Otisci prstiju ostaju blokirani dok završna provjera ne uspije.",
        "provision": "RUBISE će sačuvati postojeće predloške koji su fizički prisutni, postaviti privatnu lozinku i adresu modula, provjeriti popis utora i povezati vjerodajnice s ovim modulom.",
        "disable": "RUBISE će autentificirati trenutni modul, vratiti njegovu lozinku i adresu na tvorničke vrijednosti, a zatim dopustiti naslijeđeno podudaranje samo po utoru. To smanjuje zaštitu od zamjene.",
        "restore_credentials_input": "Unesite poznatu trenutnu lozinku i adresu. RUBISE provodi autentifikaciju i provjeru popisa samo za čitanje prije nego ponudi da išta spremi.",
        "setup_new": "Ovaj prazni modul autentificirao se poznatim tvorničkim profilom. Potvrdite prije nego RUBISE stvori novu generaciju povezivanja i instalira nasumične zaštitne vjerodajnice.",
        "restore_credentials": "Predana autorizacijska n-torka autentificirala se u trenutnoj sesiji pokretanja. Potvrdite redigirani rezultat prije vraćanja šifriranog unosa u trezoru ili zaštite praznog modula.",
        "delete_slot": "Pregledajte ovaj nepovezani fizički predložak prije brisanja. Povezane vjerodajnice moraju se ukloniti u Upravljanju vjerodajnicama.",
        "slots": "RUBISE će autentificirati zaštićeni modul i pročitati njegov potpuni popis utora. Ovo ne mijenja modul.",
        "setup_with_templates": "Ovaj prvi put viđeni modul autentificirao se poznatim tvorničkim profilom i sadrži spremljene otiske prstiju. RUBISE će ga zaštititi bez brisanja predložaka, a zatim otvoriti pregled spremljenih otisaka prstiju.",
        "reconnect_existing": "Popis modula autentificiranog tvorničkim profilom točno odgovara ovom registriranom čitaču. RUBISE će vratiti postojeću zaštićenu n-torku i sačuvati njegovo povezivanje, generaciju i dodjele vjerodajnica."
      },
      "refreshingStatus": "Osvježavanje stanja firmwarea…",
      "statusReady": "Firmware čitača otiska prsta i Grow modul spremni su za upis.",
      "credentials": {
        "address": "Trenutna adresa modula",
        "password": "Trenutna lozinka modula",
        "addressHelp": "Točno osam heksadecimalnih znamenki. Standardna tvornička adresa: FFFFFFFF.",
        "passwordHelp": "Točno osam heksadecimalnih znamenki. Provjerava se jednom i nikad se ne vraća pregledniku."
      },
      "appearsFactoryDefault": "Izgleda kao tvornički zadano",
      "inventoryCount": "Broj provjerenih predložaka: {{count}}",
      "inventoryCount_one": "Broj provjerenih predložaka: {{count}}",
      "inventoryCount_few": "Broj provjerenih predložaka: {{count}}",
      "detection": {
        "unsupported": "Ovaj firmware ne može izvesti zaštićeno postavljanje modula.",
        "factory_empty": "Izgleda kao tvornički zadano i prazno. Spremno za zaštićeno postavljanje.",
        "unreachable": "Modul nije odgovorio na ograničene dijagnostičke sonde samo za čitanje.",
        "known_protected": "Postojeća trezorirana autorizacijska n-torka autentificira ovaj modul.",
        "ambiguous": "Modul je odgovorio nedosljedno. Prije promjene sigurnosti pregledajte dijagnostiku.",
        "credentials_required": "Modul komunicira, ali nijedna od RUBISE-ovih poznatih autorizacijskih n-torki ga ne autentificira.",
        "factory_with_templates": "Tvorničke vjerodajnice se autentificiraju, ali predlošci postoje. Postavljanje je blokirano do pregleda zamjene ili preuzimanja.",
        "known_recoverable": "Spremljena autorizacijska n-torka za isto povezivanje modula autentificira ga. Oporavak čuva njegove predloške, utore, generaciju i povezivanja vjerodajnica."
      },
      "credentialResults": {
        "restore_known_binding": "Vjerodajnice odgovaraju pouzdanom povezivanju modula ovog čitača.",
        "setup_empty": "Vjerodajnice autentificiraju prazan modul. RUBISE će ih zamijeniti novim zaštićenim vjerodajnicama.",
        "inventory_review_required": "Vjerodajnice se autentificiraju, ali popis ne može naslijediti ovo povezivanje. Koristite zamjenu ili pregled preuzimanja."
      },
      "credentialsAcknowledgement": "Spremite ove vjerodajnice tek nakon uspješne autentifikacije uživo i provjere popisa.",
      "credentialsRestored": "Vjerodajnice za autorizaciju modula provjerene su i vraćene. Prije upisa osvježite spremnost.",
      "setupAcknowledgement": "Razumijem da će modul biti zaključan za ovu RUBISE instalaciju dok se zaštita ne onemogući na mreži.",
      "freshEnrollmentAcknowledgement": "Razumijem da će prethodna povezivanja otisaka prstiju biti obustavljena i da se svaki otisak prsta mora ponovno upisati.",
      "setupWarnings": "Grow hardver ne može dokazati da je doista nov. RUBISE će trajno promijeniti lozinku i adresu ovog modula, a nove vjerodajnice postojat će samo u šifriranom lokalnom trezoru. Standardne ili tvornički zadane konfiguracije ne mogu ga koristiti dok je zaštita omogućena. Onemogućite zaštitu dok je modul na mreži prije nego ga premjestite na drugi kontroler. Gubitak i trezora i vjerodajnica modula može zahtijevati oporavak kod proizvođača ili zamjenu modula. Postavljanje ne upisuje niti briše predloške otisaka prstiju.",
      "slots": {
        "delete": "Izbriši",
        "slot": "Utor {{slot}}",
        "empty": "Praznih utora: {{count}}",
        "empty_one": "Prazan utor: {{count}}",
        "empty_few": "Prazna utora: {{count}}",
        "identifyAssign": "Identificiraj i dodijeli",
        "bindingSummary": "Povezano: {{bound}} · nepovezano: {{unbound}}",
        "unbound": "Nepovezani fizički predložak",
        "summary": "Zauzeto {{occupied}} od {{capacity}} utora",
        "none": "Modul nema spremljenih predložaka otisaka prstiju.",
        "bound": "Povezano s: {{name}}. Uklonite ga u Upravljanju vjerodajnicama.",
        "deleted": "Spremljeni utor otiska prsta je izbrisan, a provjereni popis ažuriran.",
        "deleteWarning": "Izbrisati predložak otiska prsta spremljen u fizičkom utoru {{slot}}? Ovo se ne može poništiti."
      },
      "uiStates": {
        "ready": "Spremno",
        "checking": "Provjera modula",
        "reviewTemplates": "Pregledaj spremljene otiske prstiju",
        "reconnecting": "Automatsko ponovno povezivanje",
        "replacementRequired": "Potreban pregled zamjene",
        "reconnectRequired": "Potrebna potvrda ponovnog povezivanja"
      },
      "reconciliation": {
        "ready": "Modul je automatski provjeren.",
        "recovered": "Prekinuta zaštita modula automatski je oporavljena.",
        "factory_empty": "Ovaj modul izgleda tvornički zadan i spreman je za postavljanje.",
        "unreachable": "Modul nije odgovorio na ograničene provjere autorizacije.",
        "ambiguous": "Modul je odgovorio, ali se njegovo stanje nije moglo sigurno razvrstati.",
        "disable_completed": "Prekinuta operacija onemogućavanja zaštite automatski je dovršena.",
        "inventory_mismatch": "Popis spremljenih otisaka prstiju ne odgovara ovom registriranom modulu.",
        "credentials_required": "Modul komunicira, ali nijedna poznata autorizacijska n-torka ne prolazi autentifikaciju.",
        "factory_with_templates": "Ovaj modul izgleda tvornički zadan i sadrži spremljene otiske prstiju koje treba pregledati.",
        "factory_reconnect_required": "Registrirani modul koristi tvorničku autorizaciju i zahtijeva potvrdu ponovnog povezivanja.",
        "known_protected": "Registrirana RUBISE autorizacijska n-torka je autentificirana.",
        "unsupported": "Instalirani firmware ne podržava ovaj tijek usklađivanja.",
        "known_recoverable": "Spremljena vjerodajnica oporavka je autentificirana. Potvrdite oporavak prije korištenja ovog čitača."
      }
    },
    "companion": {
      "unassigned": "Nedodijeljeno",
      "assignedUser": "Dodijeljeni RUBISE korisnik",
      "chooseUser": "Odaberite korisnika",
      "status": {
        "ready": "Spremno",
        "notReady": "Nije spremno"
      },
      "actions": {
        "disarm": "Razoružaj",
        "arm_home": "Naoružaj – kod kuće",
        "arm_away": "Naoružaj – odsutan",
        "arm_night": "Naoružaj – noć",
        "arm_vacation": "Naoružaj – odmor",
        "arm_custom_bypass": "Naoružaj – prilagođeno zaobilaženje"
      },
      "profiles": {
        "personal": "Osobni",
        "notification_only": "Samo obavijesti",
        "shared_alarm_interface": "Alarmni panel"
      },
      "capabilities": {
        "supported": "Podržano",
        "unsupported": "Nije podržano",
        "unknown": "Mogućnost nepoznata"
      },
      "check": "Provjeri spremnost",
      "reason": "Spremnost: {{reason}}",
      "unassign": "Ukloni dodjelu uređaja",
      "configure": "Podesi sigurnost",
      "usageProfile": "Profil upotrebe uređaja",
      "actionOverrides": "Nadjačavanja po radnji",
      "dialogTitle": "Sigurne radnje — {{name}}",
      "policies": {
        "inherit": "Naslijedi globalno pravilo",
        "secure_device": "Sigurno odobrenje uređaja",
        "secure_device_with_pin_fallback": "Siguran uređaj, uz povratak na PIN",
        "rubise_pin": "RUBISE PIN"
      },
      "secureApproval": "Sigurno odobrenje uređaja",
      "title": "Osobni Companion uređaji",
      "pinFallback": "Dopusti povratak na RUBISE PIN",
      "defaultPolicy": "Zadano pravilo zaštićenih radnji",
      "ready": "Sigurno odobrenje uređaja je spremno.",
      "userSummary": "Dodijeljenih Companion uređaja: {{count}}",
      "userSummary_one": "Dodijeljeni Companion uređaj: {{count}}",
      "userSummary_few": "Dodijeljena Companion uređaja: {{count}}",
      "saved": "Sigurnost Companion uređaja je spremljena.",
      "notReady": "Sigurno odobrenje uređaja nije spremno: {{reason}}.",
      "profileHelp": {
        "notification_only": "Prima samo obavijesti i ne može odobravati zaštićene radnje.",
        "personal": "Uređaj koji kontrolira jedan dodijeljeni korisnik. Prihvatljiv za sigurno odobrenje uređaja.",
        "shared_alarm_interface": "Zajednička alarmna kontrola. Može primati obavijesti, ali se ne može predstavljati kao jedan korisnik za sigurno odobrenje."
      },
      "empty": "Nije registriran nijedan cilj obavijesti aplikacije Companion. Prvo ga otkrijte u Uređajima.",
      "sosUnchanged": "SOS potvrda i zatvaranje zadržavaju svoj postojeći RUBISE PIN i pravila pouzdanih uređaja; ova postavka ne proširuje SOS ovlasti.",
      "securityWarning": "Dodijelite samo osobni uređaj koji kontrolira ovaj korisnik. Zajednički alarmni tableti i uređaji samo za obavijesti ne mogu odobravati zaštićene radnje.",
      "pinFallbackHelp": "Stvori postojeću radnju PIN-a kada se sigurno odobrenje ne može sigurno ponuditi. Nepodudaranje sigurnosti ili ponavljanje nikad se ne vraća na PIN nakon dodira gumba.",
      "secureApprovalHelp": "Dopustite ovom osobnom uređaju da odobri prihvatljivu radnju obavijesti nakon autentifikacije uređaja. Odobrenje je jednokratno, kratkotrajno i vezano uz ovaj uređaj, korisnika, radnju i događaj.",
      "description": "Dodijelite pouzdane ciljeve obavijesti aplikacije Companion korisnicima RUBISE-a i odaberite kako se odobravaju zaštićene radnje alarma. Upravljanje vjerodajnicama izvor je istine za ovaj sigurnosni odnos."
    },
    "errors": {
      "haReaderAddFailed": "Čitač Home Assistanta nije mogao biti dodan.",
      "defaultsSaveFailed": "Zadane vrijednosti vjerodajnica nisu mogle biti spremljene.",
      "activityLoadFailed": "Aktivnost vjerodajnica nije se mogla učitati.",
      "readerPolicySaveFailed": "Pravilo čitača vjerodajnica nije moglo biti spremljeno.",
      "readerRestoreFailed": "Čitač vjerodajnica nije mogao biti vraćen.",
      "enrollmentFailed": "Upis vjerodajnice nije mogao biti dovršen.",
      "bindingSaveFailed": "Povezivanje čitača vjerodajnica nije moglo biti spremljeno.",
      "haDiscoveryFailed": "Otkrivanje čitača Home Assistanta nije moglo biti dovršeno.",
      "esphomeDiscoveryFailed": "Otkrivanje ESPHome čitača nije moglo biti dovršeno.",
      "policyTestFailed": "Test pravila vjerodajnice nije mogao biti dovršen.",
      "bindingRemoveFailed": "Povezivanje čitača vjerodajnica nije moglo biti uklonjeno.",
      "activityCleanupFailed": "Čišćenje aktivnosti vjerodajnica nije moglo biti dovršeno.",
      "fingerprintPreviewFailed": "Pretpregled zaštite otiska prsta nije se mogao učitati.",
      "enrollmentStatusFailed": "Stanje upisa vjerodajnice nije se moglo osvježiti.",
      "fingerprintOperationFailed": "Operacija zaštite otiska prsta nije mogla biti dovršena.",
      "readerLifecycleFailed": "Promjena životnog ciklusa čitača vjerodajnica nije mogla biti dovršena.",
      "alarm_not_disarmed": "Razoružajte alarm prije pokretanja testa.",
      "test_busy": "U tijeku je drugi test ili upis. Pokušajte ponovno kad završi."
    },
    "capability": {
      "untrusted": "Nepouzdano",
      "identity_only": "Samo identifikacija",
      "authentication": "Autentifikacija",
      "direct_action": "Izravna radnja"
    },
    "actionTags": {
      "title": "Oznake koje pokreću radnje",
      "count_one": "{{count}} oznaka",
      "count_few": "{{count}} oznake",
      "count": "{{count}} oznaka",
      "edit": "Uredi u Receptima",
      "purpose": "Čemu služi?",
      "person": "Pokazuje tko je netko",
      "personHelp": "Oznaka, kartica ili prst koji uključuje i isključuje alarm u ime te osobe.",
      "actions": "Pokreće radnje",
      "actionsHelp": "Naljepnica ili kod koji gasi svjetla, uključuje noćni način i još mnogo toga. Postavljate je u Receptima.",
      "homeAssistantTitle": "Oznake Home Assistanta",
      "homeAssistantHelp": "RUBISE za njih nema postavki. Home Assistant ih možda već koristi u automatizaciji.",
      "giveActions": "Dodijeli joj radnje",
      "makePersonal": "Neka bude osobna",
      "open": "Prikaži ovu oznaku",
      "loadFailed": "Oznake Home Assistanta nije bilo moguće učitati.",
      "labelFailed": "Naljepnicu nije bilo moguće otvoriti."
    }
  },
  "mqttReliability": {
    "queueDepth": "Poruke u redu",
    "overflow": "Odbačene poruke",
    "expired": "Istekle naredbe",
    "duplicates": "Duplicirane naredbe",
    "retainedState": "Spremljeno stanje brokera",
    "retainedPolicy": "Spremljena očitanja brokera",
    "ignore": "Zanemari spremljena očitanja",
    "cleanup": "Čišćenje tema na čekanju",
    "state_only": "Prikaži samo spremljeno stanje",
    "trigger": "Dopusti spremljenim očitanjima da okidaju radnje"
  },
  "cameras": {
    "previewOff": "Automatski pretpregled isključen",
    "genericMediaOnly": "Generic Camera objavljuje video, a ne događaje detekcije. Stanje kamere „idle“ ne označava kretanje niti osobu. Dodajte izvor detekcije proizvođača ili ONVIF ili odaberite postojeći HA entitet u nastavku.",
    "availableDetectionSources": "Izvori detekcije Home Assistanta",
    "chooseDetectionSource": "Odaberite izvor detekcije",
    "sameDevice": "Isti uređaj",
    "sameDeviceSources": "nemapiranih izvora na ovom HA uređaju",
    "noPublishedSources": "Home Assistant nije objavio nijedan entitet detekcije. Sam video prijenos kamere ne može pružiti detekciju osoba.",
    "catalogSafety": "Novi izvori počinju samo kao dijagnostika. Prije uključivanja za alarm odaberite točan izvor osobe i alarmnu zonu.",
    "refreshPartial": "Promjena je možda spremljena, ali stanje kamere nije se moglo osvježiti. Osvježite stranicu prije ponovnog pokušaja.",
    "snapshotSourceFailed": "Home Assistant nije mogao dohvatiti sliku. Provjerite URL statične slike kamere ili izvor prijenosa u Home Assistantu.",
    "snapshotNotSupported": "Ova kamera nema radni izvor snimke. Podesite pružatelja statičnih slika u Home Assistantu ili koristite ONVIF snimke.",
    "attention": "Trebaju pažnju",
    "available": "Dostupno",
    "unavailable": "Nedostupno",
    "configure": "Podesi",
    "save": "Spremi",
    "close": "Zatvori",
    "enable": "Omogući",
    "disable": "Onemogući",
    "exclude": "Isključi",
    "restore": "Vrati",
    "forget": "Zaboravi",
    "reconcile": "Osvježi mogućnosti",
    "lifecycle": {
      "managed": "Upravljano",
      "disabled": "Onemogućeno",
      "excluded": "Isključeno"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Samo dijagnostika",
      "ignore": "Zanemari",
      "alert_only": "Samo upozorenje",
      "alarm_sensor": "Alarmni senzor"
    },
    "type": {
      "motion": "Kretanje",
      "occupancy": "Prisutnost",
      "sound": "Zvuk",
      "tamper": "Sabotaža",
      "custom": "Prilagođeno",
      "pet": "Kućni ljubimac",
      "person": "Osoba",
      "vehicle": "Vozilo",
      "package": "Paket",
      "doorbell": "Zvono na vratima",
      "intrusion": "Upad",
      "crying": "Plač bebe",
      "glass_break": "Razbijanje stakla",
      "scene_change": "Promjena scene",
      "line_crossing": "Prelazak linije",
      "health_problem": "Problem s kamerom"
    },
    "title": "Kamere",
    "onvif": {
      "up": "Nagni prema gore",
      "zoom_in": "Zumiraj",
      "username": "Korisničko ime",
      "password": "Lozinka",
      "left": "Zakreni ulijevo",
      "zoom_out": "Odzumiraj",
      "right": "Zakreni udesno",
      "down": "Nagni prema dolje",
      "port": "ONVIF port",
      "add": "Dodaj kameru",
      "topics": "tema događaja",
      "ptzAvailable": "PTZ dostupan",
      "profiles": "medijskih profila",
      "test": "Testiraj vezu",
      "select": "Koristi ovu kameru",
      "ptzUnavailable": "Nema PTZ mogućnosti",
      "probeReady": "Veza provjerena",
      "relink": "Ponovno poveži ONVIF kameru",
      "discover": "Otkrij lokalne kamere",
      "title": "Dodaj izravnu ONVIF kameru",
      "host": "Lokalna IP adresa kamere",
      "name": "Prikazani naziv (neobavezno)",
      "ptzControls": "Zakretanje, nagib i zumiranje kamere",
      "safeDefaults": "Teme događaja počinju samo kao dijagnostika. Nakon upisa izričito odaberite alarmni ulaz.",
      "clockProblem": "Sat kamere je netočan ili se ne može očitati, pa RUBISE zanemaruje njezina otkrivanja. Postavite datum i vrijeme kamere, a zatim provjerite otkrivanje uživo.",
      "haTransportGuidance": "U Home Assistantu otvorite Postavke > Uređaji i usluge > ONVIF > Podesi. Za Tapo C200 prvo pokušajte RTSP prijenos UDP; UDP multicast je u jednom testu također isporučio događaje Osoba, dok TCP/HTTP nije. RTSP prijenos upravlja videom, stoga prije korištenja za alarm provjerite događaj Osoba uživo za svaku kameru."
    },
    "stopTest": "Zaustavi test",
    "alertOnly": "Samo upozorenje",
    "working": "Radim...",
    "openCamera": "Otvori kameru",
    "name": "Naziv kamere",
    "destinationLabel": "RUBISE upotreba",
    "add": "Upravljaj kamerom",
    "takeSnapshot": "Snimi sliku",
    "alarmSensors": "Senzori kamera",
    "lastDetection": "Zadnja detekcija",
    "detectionType": "Vrsta detekcije",
    "managed": "Upravljane kamere",
    "candidates": "Kamere Home Assistanta",
    "test": "Testiraj detekcije",
    "group": {
      "home_assistant": "Kamere Home Assistanta",
      "onvif": "Izravne ONVIF kamere",
      "manual": "Generičke / ručne kamere",
      "unavailable": "Nedostupno / treba popravak"
    },
    "discover": "Otkrij kamere",
    "noMedia": "Nema entiteta kamere",
    "detectionSource": "Entitet detekcije",
    "snapshotLoading": "Učitavanje snimke",
    "addManual": "Dodaj izvor kamere",
    "sourceEventType": "Vrsta događaja izvora",
    "onvifTopic": "Tema ONVIF događaja",
    "keepZone": "Zadrži trenutnu zonu",
    "detections": "Kanali detekcije",
    "mapTopic": "Dodaj kao dijagnostiku",
    "testObserved": "Uočene detekcije",
    "addDetection": "Dodaj izvor detekcije",
    "unknownTopics": "Nemapirane ONVIF teme",
    "snapshotAlt": "Snimka za postavljanje kamere",
    "saved": "Postavke kamere spremljene.",
    "identity": "Stabilan identitet izvora",
    "empty": "Još nema upravljanih kamera.",
    "cameraEntity": "Entitet kamere Home Assistanta (neobavezno)",
    "errors": {
      "onvif_ptz_busy": "Drugo PTZ kretanje je u tijeku.",
      "onvif_credentials_invalid": "Unesite korisničko ime i lozinku kamere.",
      "onvif_endpoint_invalid": "Unesite valjan lokalni ONVIF host i port.",
      "onvif_connect_timeout": "ONVIF kamera nije odgovorila na vrijeme.",
      "onvif_ptz_failed": "PTZ naredba nije uspjela. Detekcija nije pogođena.",
      "onvif_endpoint_already_managed": "Ovom ONVIF krajnjom točkom već upravlja RUBISE.",
      "sensor_binding_conflict": "Ovaj entitet već je povezan s drugim upravljanim senzorom.",
      "camera_zone_required": "Prije korištenja ove detekcije za alarm odaberite zonu.",
      "camera_test_already_active": "Test detekcije kamere već je u tijeku. Prvo ga zaustavite.",
      "onvif_discovery_failed": "ONVIF otkrivanje nije uspjelo; unesite adresu kamere ručno.",
      "camera_detection_entity_missing": "Entitet detekcije trenutno nije dostupan u Home Assistantu.",
      "onvif_probe_busy": "Pokrenuto je previše testova veze s kamerama. Pokušajte ponovno uskoro.",
      "onvif_ptz_unsupported": "Ovaj profil kamere ne podržava sigurno neprekidno PTZ kretanje.",
      "camera_detection_source_conflict": "Ovaj izvor detekcije već je dodijeljen drugom kanalu kamere.",
      "camera_save_failed": "Konfiguracija kamere nije mogla biti spremljena. Nijedna promjena nije primijenjena.",
      "onvif_discovery_unavailable": "Lokalno ONVIF otkrivanje nije dostupno; unesite adresu kamere ručno.",
      "onvif_connect_failed": "Nije moguće povezati se s ONVIF kamerom. Provjerite njezinu adresu i vjerodajnice.",
      "camera_event_type_required": "Prije korištenja ovog događaja za upozorenja ili alarme unesite točnu vrstu događaja izvora.",
      "onvif_already_in_home_assistant": "Ova ONVIF kamera već je podešena u Home Assistantu. Umjesto toga koristite njezine HA entitete.",
      "onvif_dependency_unavailable": "Neobavezna ONVIF biblioteka nije mogla biti instalirana. Detekcije kamera Home Assistanta nisu pogođene.",
      "onvif_ptz_stop_failed": "PTZ naredba zaustavljanja nije uspjela. Provjerite položaj kamere; istek vremena na uređaju trebao bi zaustaviti kretanje."
    },
    "onvifItem": "Stavka ONVIF događaja (točan unos, npr. ishuman)",
    "snapshotPrivacy": "RUBISE ne sprema ovaj pretpregled postavljanja.",
    "error": "Radnja kamere nije mogla biti dovršena.",
    "snapshotUnavailable": "Home Assistant ne pruža posrednika snimki za ovu kameru.",
    "forgetConfirm": "Zaboraviti ovu kameru i sve spremljene izravne ONVIF vjerodajnice?",
    "snapshotFailed": "Zahtjev za snimku nije uspio; detekcija kamere nije pogođena.",
    "noDetections": "Nisu podešeni izvori detekcije. Dodajte podržani entitet Home Assistanta.",
    "discoveryUnavailable": "Otkrivanje kamera nije dostupno. Detekcije upravljanih kamera ostaju aktivne.",
    "intro": "Koristite detekcije kamera kao alarmne senzore i upozorenja. Home Assistant upravlja videom uživo.",
    "manualMediaNote": "Izvori samo s videom ne pružaju detekcije. Za upotrebu u alarmu povežite binarni senzor ili entitet događaja.",
    "monitor": "Nadzor",
    "manage": "Upravljanje",
    "previous": "Prethodno",
    "next": "Sljedeće",
    "seconds": "sekundi",
    "off": "Isključeno",
    "detectedAt": "Otkriveno",
    "capturedAt": "Snimljeno",
    "refreshPreview": "Osvježi sliku",
    "noPreview": "Još nema pretpregleda",
    "captureFailed": "Snimanje nije uspjelo",
    "eventStills": "Slike detekcija",
    "captureInterval": "Automatski pretpregled",
    "noEventStills": "Nema slika detekcija",
    "captureQueued": "Snimanje slike je stavljeno u red.",
    "eventStillAlt": "Slika detekcije kamere",
    "captureOnDetection": "Snimi sliku pri ovoj detekciji",
    "actionsMore": "Više radnji",
    "overview": "Pregled",
    "diagnostics": "Dijagnostika",
    "useForAlerts": "Upozorenja senzora",
    "useForAlarm": "Okidač alarma",
    "observedLive": "Aktivnost uočena uživo",
    "inferredType": "Vrsta zaključena iz naziva",
    "advertisedOnly": "Dostupno, još neuočeno",
    "addOrRepairSource": "Dodaj ili popravi izvor detekcije",
    "advancedSource": "Pojedinosti izvora i ručno mapiranje",
    "neverObserved": "Još nema zabilježene aktivnosti detekcije",
    "motionWarning": "Opće kretanje mogu okinuti kukci, kućni ljubimci ili osjetljivost kamere. Prije korištenja za alarm provjerite stvarne događaje.",
    "access": "Mobilni pristup",
    "mobileControls": "Mobilne kontrole kamere",
    "mobileAccess": "Tko može gledati ovu kameru",
    "mobileAccessModes": {
      "admin_only": "Samo administratori",
      "all": "Svi mobilni profili",
      "restricted": "Samo odabrani korisnici"
    },
    "mobileAccessAllow": "Dopušteni korisnici",
    "mobileAccessMode": "Pravilo gledanja",
    "mobileAccessDeny": "Isključeni korisnici",
    "addCatalogDetection": "Dodaj iz kataloga",
    "addManualDetection": "Dodaj ručno"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Pohrana {used}; oporavak {recovery}; slobodno {free}",
      "capacityForecast": "Rast dnevnika {daily}/dan; rezerva za {days} dana (bez povrata prostora)",
      "capacityWarning": "Pohrana bi mogla dosegnuti rezervu dnevnika unutar 7 dana.",
      "pendingMutations": "Na čekanju {count}; procijenjena veličina {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Izvoz odgovara ograničenjima uvoznika.",
      "importWarning": "Izvoz je blizu ili izvan ograničenja uvoznika, ili je kompatibilnost nepoznata.",
      "importNearLimit": "Izvoz odgovara, ali je blizu ograničenja veličine uvoznika.",
      "importIncompatible": "Izvoz ne zadovoljava trenutna ograničenja ili shemu uvoznika.",
      "importUnknown": "Kompatibilnost izvoza je nepoznata jer HTTP ograničenje nije dostupno."
    }
  }
};
