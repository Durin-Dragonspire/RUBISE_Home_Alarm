export default {
  "meta": {
    "id": "sk",
    "label": "Slovak",
    "nativeLabel": "Slovenčina",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panel RUBISE Home Alarm sa nepodarilo načítať."
    },
    "tabs": {
      "overview": "Prehľad",
      "users": "Používatelia",
      "modes": "Režimy",
      "zones": "Zóny",
      "sensors": "Senzory",
      "rfBridge": "RF Bridge",
      "devices": "Zariadenia",
      "recipes": "Recepty",
      "esphomeManager": "Správca ESPHome",
      "notifications": "Upozornenia",
      "sensorAlerts": "Upozornenia senzorov",
      "system": "Systém",
      "mqttManager": "Správca MQTT",
      "help": {
        "overview": "Aktuálny stav alarmu a súhrn nastavenia.",
        "users": "PIN kódy, roly a prístupové údaje.",
        "modes": "Správanie režimov zastrážení.",
        "zones": "Skupiny senzorov a oblasti.",
        "sensors": "Spravované senzory alarmu.",
        "sensorAlerts": "Pravidlá upozornení pre jednotlivé senzory.",
        "notifications": "Zariadenia na upozornenia, skupiny a pravidlá.",
        "recipes": "Akcie a plány spúšťané alarmom.",
        "devices": "Vyhľadať entity Home Assistant.",
        "mqttManager": "Bridge MQTT a vyhľadávanie.",
        "rfBridge": "Párovanie integrovaných RF senzorov a diagnostika.",
        "esphomeManager": "Zariadenia ESPHome a generátor YAML.",
        "system": "Globálne nastavenia.",
        "alarmCard": "Prispôsobte kartu alarmu na dashboarde a pomocníka nastavenia.",
        "sos": "Tichý nátlak, zdroje paniky a núdzové incidenty."
      },
      "alarmCard": "Karta alarmu",
      "sos": "SOS / Nátlak"
    },
    "common": {
      "actions": "Akcie",
      "add": "Pridať",
      "adding": "Pridáva sa...",
      "advancedMode": "Rozšírený režim",
      "alarm": "Alarm",
      "all": "Všetko",
      "apply": "Použiť",
      "available": "dostupné",
      "bindings": "väzby",
      "cancel": "Zrušiť",
      "close": "Zavrieť",
      "change": "Zmeniť",
      "clear": "Vymazať",
      "confirm": "Potvrdiť",
      "conflict": "Nastavenia boli zmenené inde. Pred uložením ich obnovte a skontrolujte.",
      "continue": "Pokračovať",
      "copy": "Kopírovať",
      "copied": "skopírované",
      "delete": "Odstrániť",
      "disable": "Vypnúť",
      "diagnostics": "Diagnostika",
      "disabled": "vypnuté",
      "duplicate": "Duplikovať",
      "edit": "Upraviť",
      "enable": "Zapnúť",
      "enabled": "zapnuté",
      "error": "Chyba",
      "export": "Exportovať",
      "import": "Importovať",
      "inactive": "Neaktívne",
      "active": "Aktívne",
      "id": "ID",
      "language": "Jazyk",
      "loading": "Načítava sa",
      "managed": "Spravované",
      "no": "Nie",
      "never": "nikdy",
      "none": "Žiadne",
      "refresh": "Obnoviť",
      "reload": "Znova načítať",
      "remove": "Odobrať",
      "replace": "Nahradiť",
      "retry": "Skúsiť znova",
      "reset": "Resetovať",
      "resetStats": "Resetovať štatistiky",
      "save": "Uložiť",
      "saved": "Uložené",
      "saving": "Ukladá sa...",
      "search": "Hľadať",
      "settings": "Nastavenia",
      "showAll": "Zobraziť všetky ({{count}})",
      "showAll_one": "Zobraziť všetky ({{count}})",
      "showAll_few": "Zobraziť všetky ({{count}})",
      "showLess": "Zobraziť menej",
      "unavailable": "nedostupné",
      "unknown": "Neznáme",
      "unsaved": "Neuložené",
      "validate": "Overiť",
      "yes": "Áno",
      "states": {
        "disarmed": "Odstrážené",
        "armed_home": "Zastrážené doma",
        "armed_away": "Zastrážené preč",
        "armed_night": "Zastrážené na noc",
        "armed_vacation": "Zastrážené na dovolenku",
        "armed_custom_bypass": "Zastrážené s vlastným vyradením",
        "arming_home": "Zastrážovanie doma",
        "arming_away": "Zastrážovanie preč",
        "arming": "Zastrážovanie",
        "pending": "Čaká",
        "triggered": "Alarm spustený",
        "sos_triggered": "SOS / Nátlak spustený",
        "sos_cleared": "SOS / Nátlak uzavretý"
      },
      "print": "Tlačiť",
      "deleteConfirm": "Odstrániť {{name}}?",
      "help": "Pomocník",
      "enabledLabel": "Zapnuté",
      "disabledLabel": "Vypnuté",
      "typeToConfirm": "Na potvrdenie napíšte frázu",
      "ok": "OK",
      "hide": "Skryť"
    },
    "errors": {
      "unexpected": "Vyskytla sa neočakávaná chyba",
      "loadConfig": "Konfiguráciu sa nepodarilo načítať",
      "panelSectionFailed": "Sekciu panela sa nepodarilo načítať",
      "saveFailed": "Uloženie zlyhalo",
      "adminPinRequired": "Pre túto zmenu sa vyžaduje PIN správcu",
      "reloadFailed": "Opätovné načítanie zlyhalo",
      "actionFailed": "Akcia zlyhala",
      "sectionFailedToLoad": "Sekciu panela sa nepodarilo načítať",
      "sectionFailedToRender": "Sekciu panela sa nepodarilo vykresliť",
      "configReloadFailed": "Opätovné načítanie konfigurácie zlyhalo",
      "retry": "Skúsiť znova",
      "reloadPanel": "Znova načítať panel",
      "resumeRecovered": "Panel sa obnovil po obnovení prehliadača",
      "activeTabUnavailable": "Aktívna sekcia už nie je dostupná",
      "adminPinTitle": "Potvrdiť PINom správcu",
      "admin_pin_required": "Pre túto zmenu sa vyžaduje PIN správcu",
      "transitionRecovered": {
        "title": "Prechod alarmu obnovený",
        "message": "Predchádzajúca operácia zastrážiť sa nedokončila a alarm sa vrátil do stavu Odstrážené."
      },
      "adminPinNotEntered": "Neuložené. Táto zmena vyžaduje PIN správcu.",
      "adminPinWrong": "Neuložené. Tento PIN správcu je nesprávny.",
      "door_side_unknown": "RUBISE dvere nezachytil zreteľne. Raz ich otvorte alebo zatvorte a odpovedzte znova.",
      "integrated_rf_bridge_disabled": "RF Bridge je vypnutý. Zapnite ho v nastaveniach RF Bridge.",
      "notifications_disabled": "Upozornenia sú vypnuté. Zapnite ich v časti Upozornenia.",
      "notification_device_disabled": "Toto zariadenie zatiaľ neprijíma upozornenia RUBISE. Najprv ho zapnite.",
      "no_enabled_notification_targets": "Upozornenia zatiaľ nemá zapnuté žiadne zariadenie.",
      "pin_already_in_use": "Tento PIN sa už používa. Zvoľte iný.",
      "invalid_pin_format": "PIN má 4 až 10 číslic."
    },
    "overview": {
      "currentState": "Aktuálny stav",
      "armDisarm": "Zastrážiť / Odstrážiť",
      "dashboards": "Dashboard",
      "enterPin": "Zadajte PIN",
      "pinRequired": "Vyžaduje sa PIN",
      "submit": "Odoslať",
      "cancelAction": "Zrušiť",
      "noActiveZones": "Žiadne aktívne zóny",
      "sensorsOnline": "Senzory online",
      "zonesCovered": "Pokryté zóny",
      "recentActivity": "Nedávna aktivita",
      "cards": {
        "notificationTargets": "Ciele upozornení",
        "sensorSummary": "Súhrn senzorov",
        "systemSetup": "Nastavenie systému",
        "automationSummary": "Súhrn automatizácií",
        "companionTargets": "Ciele upozornení Companion",
        "cameras": "Spravované kamery"
      },
      "metrics": {
        "enabled": "Zapnuté",
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "total": "Spolu",
        "managed": "Spravované",
        "known": "Známe",
        "alerts": "Upozornenia",
        "armModes": "Režimy zastrážení",
        "visibleZones": "Viditeľné zóny",
        "admins": "Správcovia",
        "otherUsers": "Ostatní používatelia",
        "alarmActions": "Akcie alarmu",
        "inputAdapters": "Vstupné adaptéry",
        "schedules": "Plány",
        "targets": "Ciele",
        "alertRules": "Pravidlá upozornení",
        "users": "Používatelia",
        "reactions": "Reakcie",
        "actionSchedules": "Plány akcií",
        "vacationSchedules": "Plány dovolenky",
        "alarmSchedules": "Plány alarmu",
        "paired": "Spárované",
        "warnings": "Varovania",
        "bursts": "Zhluky",
        "runtime": "Beh",
        "devices": "Zariadenia",
        "panels": "Panely"
      },
      "status": {
        "allTargetsReachable": "Všetky zapnuté ciele sú dostupné",
        "noEnabledTargets": "Žiadne zapnuté ciele upozornení",
        "noActiveSensorAlerts": "Žiadne aktívne upozornenia senzorov",
        "historyPanelEnabled": "Panel histórie je zapnutý",
        "historyPanelDisabled": "Panel histórie je vypnutý",
        "noAutomationRecipes": "Žiadne nastavené automatizačné recepty",
        "moreUnavailable": "Ďalších nedostupných: {{count}}",
        "moreUnavailable_one": "Ďalší nedostupný: {{count}}",
        "moreUnavailable_few": "Ďalšie nedostupné: {{count}}",
        "armModesEnabled": "Zapnutých režimov zastrážení: {{count}}",
        "armModesEnabled_one": "Zapnutý režim zastrážení: {{count}}",
        "armModesEnabled_few": "Zapnuté režimy zastrážení: {{count}}",
        "usersGuests": "Používatelia: {{users}}, hostia: {{guests}}",
        "reactionsSchedules": "Reakcie: {{reactions}}, plány: {{schedules}}",
        "targetsCount": "Cieľov: {{count}}",
        "targetsCount_one": "Cieľ: {{count}}",
        "targetsCount_few": "Ciele: {{count}}",
        "knownSensorsCount": "Známych senzorov: {{count}}",
        "knownSensorsCount_one": "Známy senzor: {{count}}",
        "knownSensorsCount_few": "Známe senzory: {{count}}",
        "sensorAlertsCount": "Upozornení senzorov: {{count}}",
        "sensorAlertsCount_one": "Upozornenie senzora: {{count}}",
        "sensorAlertsCount_few": "Upozornenia senzorov: {{count}}",
        "actionTargetsCount": "Cieľov akcií: {{count}}",
        "actionTargetsCount_one": "Cieľ akcie: {{count}}",
        "actionTargetsCount_few": "Ciele akcií: {{count}}"
      },
      "hero": {
        "title": "Aktuálny stav alarmu",
        "description": "Prehľad je dashboard stavu a navigácie. Na zastrážiť/odstrážiť použite Inteligentnú kartu alarmu.",
        "ready": "Pripravené",
        "protected": "Chránené",
        "pending": "Zastrážovanie alebo čakanie",
        "triggered": "Alarm spustený",
        "triggeredBy": "Spustil senzor {{sensor}}",
        "exitDelay": "Oneskorenie odchodu: {{seconds}} s",
        "entryDelay": "Oneskorenie vstupu: {{seconds}} s",
        "waiting": "Čaká sa na aktualizáciu",
        "lastActivity": "Posledná aktivita: {{sensor}} · {{time}}",
        "noActivity": "Žiadna nedávna aktivita senzorov"
      },
      "actions": {
        "openAlarmCard": "Otvoriť kartu alarmu",
        "openHistory": "Otvoriť históriu",
        "enableHistory": "Zapnúť históriu",
        "openNotifications": "Otvoriť upozornenia",
        "openSensors": "Otvoriť senzory",
        "openSensorAlerts": "Otvoriť upozornenia senzorov",
        "openSystem": "Otvoriť systém",
        "openUsers": "Otvoriť používateľov",
        "openRecipes": "Otvoriť recepty",
        "openRfBridge": "Otvoriť RF Bridge",
        "openEspHome": "Otvoriť správcu ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Informácia",
        "warn": "Vyžaduje pozornosť",
        "critical": "Kritické",
        "neutral": "Stav"
      },
      "health": {
        "title": "Stav systému",
        "description": "Kompaktné karty stavu hlavných podsystémov RUBISE Home Alarm.",
        "notifications": {
          "title": "Ciele upozornení",
          "ok": "Všetky zapnuté ciele sú dostupné",
          "unavailable": "Nedostupných cieľov: {{count}}",
          "unavailable_one": "Nedostupný cieľ: {{count}}",
          "unavailable_few": "Nedostupné ciele: {{count}}",
          "disabled": "Upozornenia sú vypnuté"
        },
        "sensors": {
          "title": "Súhrn senzorov",
          "ok": "Nie sú hlásené žiadne aktívne senzory",
          "active": "Aktívnych senzorov: {{count}}",
          "active_one": "Aktívny senzor: {{count}}",
          "active_few": "Aktívne senzory: {{count}}"
        },
        "system": {
          "title": "Nastavenie systému",
          "ok": "Základné nastavenie vyzerá pripravené",
          "historyOff": "Panel histórie je vypnutý"
        },
        "automation": {
          "title": "Súhrn automatizácií",
          "summary": "Reakcie: {{reactions}} · plány: {{schedules}}",
          "invalid": "Neplatných plánov: {{count}}",
          "invalid_one": "Neplatný plán: {{count}}",
          "invalid_few": "Neplatné plány: {{count}}"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Beh je aktívny",
          "enabled": "Zapnuté, čaká na aktivitu",
          "disabled": "Integrovaný RF Bridge je vypnutý"
        },
        "esphome": {
          "title": "Správca ESPHome",
          "summary": "Spravovaných zariadení: {{count}}",
          "summary_one": "Spravované zariadenie: {{count}}",
          "summary_few": "Spravované zariadenia: {{count}}",
          "empty": "Žiadne spravované zariadenia"
        }
      },
      "attention": {
        "title": "Vyžaduje pozornosť",
        "description": "Položky na riešenie s jasným dôvodom a dopadom.",
        "notificationsDisabled": {
          "title": "Upozornenia sú vypnuté",
          "description": "RUBISE je nastavený tak, aby neodosielal upozornenia.",
          "reason": "Globálny prepínač Upozornenia je vypnutý.",
          "impact": "Udalosti alarmu, SOS a upozornení senzorov sa môžu stále zaznamenávať, ale cez nastavené ciele nikto nebude upozornený."
        },
        "noNotificationTargets": {
          "title": "Nie sú nastavené žiadne ciele upozornení",
          "description": "Pre doručovanie upozornení nie je žiadny cieľ.",
          "reason": "Nie je nastavená žiadna mobilná aplikácia, služba notify ani cieľ vlastnej udalosti.",
          "impact": "Aj keď sú upozornenia zapnuté, RUBISE nemá kam odoslať správy alarmu alebo upozornení senzorov."
        },
        "notificationUnavailable": {
          "title": "Nedostupných cieľov upozornení: {{count}}",
          "title_one": "Nedostupný cieľ upozornení: {{count}}",
          "title_few": "Nedostupné ciele upozornení: {{count}}",
          "description": "Jeden alebo viac zapnutých cieľov upozornení momentálne nie je dosiahnuteľných.",
          "reason": "Zapnuté ciele ({{count}}) hlásia, že sú nedostupné alebo nemajú údaj o dostupnosti.",
          "reason_one": "Zapnutý cieľ ({{count}}) hlási, že je nedostupný alebo nemá údaj o dostupnosti.",
          "reason_few": "Zapnuté ciele ({{count}}) hlásia, že sú nedostupné alebo nemajú údaj o dostupnosti.",
          "impact": "Dôležité upozornenia alarmu alebo senzorov sa nemusia dostať na každé určené zariadenie alebo službu."
        },
        "noManagedSensors": {
          "title": "Žiadne spravované senzory alarmu",
          "description": "Alarm nemá k dispozícii spravovaný zoznam senzorov na vyhodnocovanie.",
          "reason": "Nie sú nastavené žiadne senzory spravované RUBISE.",
          "impact": "Zóny a režimy alarmu nemôžu chrániť domov, kým sa nepridajú a nepriradia senzory."
        },
        "activeSensors": {
          "title": "Aktívnych senzorov: {{count}}",
          "title_one": "Aktívny senzor: {{count}}",
          "title_few": "Aktívne senzory: {{count}}",
          "description": "Senzory sú aktívne, kým je ich stav pre stav alarmu relevantný.",
          "reason": "Alarm je zastrážený, zastrážuje sa, čaká alebo je spustený a aktívnych senzorov je {{count}}.",
          "reason_one": "Alarm je zastrážený, zastrážuje sa, čaká alebo je spustený a aktívny je {{count}} senzor.",
          "reason_few": "Alarm je zastrážený, zastrážuje sa, čaká alebo je spustený a aktívne sú {{count}} senzory.",
          "impact": "Otvorené alebo aktívne senzory môžu ovplyvniť pripravenosť, oneskorenie vstupu/odchodu alebo aktuálny kontext spustenia."
        },
        "sensorAlertsDisabled": {
          "title": "Upozornenia senzorov sú nastavené, ale vypnuté",
          "description": "Upozornenia o tichej prítomnosti sú nastavené, ale nespustia sa.",
          "reason": "Pravidiel upozornení senzorov: {{count}}, pričom funkcia Upozornenia senzorov je vypnutá.",
          "reason_one": "Pravidlo upozornení senzorov: {{count}}, pričom funkcia Upozornenia senzorov je vypnutá.",
          "reason_few": "Pravidlá upozornení senzorov: {{count}}, pričom funkcia Upozornenia senzorov je vypnutá.",
          "impact": "Hlavný alarm sa nemení, ale tieto pravidlá len na upozornenia nebudú upozorňovať, keď sa zodpovedajúce senzory alebo zóny aktivujú."
        },
        "historyDisabled": {
          "title": "Panel histórie je vypnutý",
          "description": "Podrobný natívny panel História nie je zaregistrovaný.",
          "reason": "Nastavenie panela História alarmu je vypnuté.",
          "impact": "Prehľad môže stále zobraziť krátky súhrn nedávnej aktivity, ale podrobné časové osi, prehrávanie, tepelné mapy a exporty nie sú z bočného panela dostupné."
        },
        "noAdmins": {
          "title": "Nie sú nastavení žiadni správcovia",
          "description": "Žiadny používateľ RUBISE momentálne nemá rolu správcu.",
          "reason": "Zoznam používateľov neobsahuje žiadneho používateľa s rolou správcu.",
          "impact": "Postupy správy a obnovy môžu byť nejasné, pretože akcie vyhradené správcovi vyžadujú účet správcu."
        },
        "invalidSchedules": {
          "title": "Neplatných plánov: {{count}}",
          "title_one": "Neplatný plán: {{count}}",
          "title_few": "Neplatné plány: {{count}}",
          "description": "Plánovač nedokázal zaregistrovať niektoré plány Receptov.",
          "reason": "Plány s neplatným časom, dňom, akciou alebo bezpečnostným nastavením: {{count}}.",
          "reason_one": "Plán s neplatným časom, dňom, akciou alebo bezpečnostným nastavením: {{count}}.",
          "reason_few": "Plány s neplatným časom, dňom, akciou alebo bezpečnostným nastavením: {{count}}.",
          "impact": "Tieto plány sa nespustia, kým sa nenapraví ich konfigurácia."
        },
        "noNextRun": {
          "title": "Plánov bez ďalšieho spustenia: {{count}}",
          "title_one": "Plán bez ďalšieho spustenia: {{count}}",
          "title_few": "Plány bez ďalšieho spustenia: {{count}}",
          "description": "Niektoré zapnuté plány sa podľa projekcie už nespustia.",
          "reason": "Plánov, ktoré sú zapnuté, ale nemajú budúci čas spustenia: {{count}}.",
          "reason_one": "Plán, ktorý je zapnutý, ale nemá budúci čas spustenia: {{count}}.",
          "reason_few": "Plány, ktoré sú zapnuté, ale nemajú budúci čas spustenia: {{count}}.",
          "impact": "Plán môže byť zámerne mimo rozsahu, alebo možno treba upraviť jeho dni, čas, akcie či obmedzenia režimov."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge je vypnutý, hoci má spárované senzory",
          "description": "Spárované RF senzory existujú, ale beh integrovaného RF Bridge je vypnutý.",
          "reason": "RF Bridge má uložené spárované senzory, kým je integrovaný príjem RF vypnutý.",
          "impact": "Uložené definície RF senzorov zostávajú, ale živá RF aktivita sa cez integrovaný bridge nespracúva."
        },
        "rfWarnings": {
          "title": "Varovaní RF Bridge: {{count}}",
          "title_one": "Varovanie RF Bridge: {{count}}",
          "title_few": "Varovania RF Bridge: {{count}}",
          "description": "Diagnostika RF Bridge našla skupiny varovaní, ktoré môžu vyžadovať kontrolu.",
          "reason": "Aktuálne hlásené skupiny varovaní RF Bridge: {{count}}.",
          "reason_one": "Aktuálne hlásená skupina varovaní RF Bridge: {{count}}.",
          "reason_few": "Aktuálne hlásené skupiny varovaní RF Bridge: {{count}}.",
          "impact": "Niektoré RF senzory môžu mať problémy s mapovaním, rozpoznávaním, potlačením alebo spúšťateľnosťou."
        },
        "esphomeWarnings": {
          "title": "Varovaní ESPHome: {{count}}",
          "title_one": "Varovanie ESPHome: {{count}}",
          "title_few": "Varovania ESPHome: {{count}}",
          "description": "Správca ESPHome má varovania vygenerované alebo na úrovni zariadenia.",
          "reason": "Aktuálne hlásené varovania ESPHome: {{count}}.",
          "reason_one": "Aktuálne hlásené varovanie ESPHome: {{count}}.",
          "reason_few": "Aktuálne hlásené varovania ESPHome: {{count}}.",
          "impact": "Vygenerované panely alebo spravované moduly môžu stále fungovať, ale ich konfiguráciu treba skontrolovať, kým sa na ne spoliehate."
        },
        "labels": {
          "reason": "Dôvod:",
          "impact": "Prečo na tom záleží:"
        },
        "dismiss": "Zavrieť",
        "dismissAria": "Zavrieť {{title}}",
        "showDismissed": "Zobraziť zavreté ({{count}})",
        "showDismissed_one": "Zobraziť zavreté ({{count}})",
        "showDismissed_few": "Zobraziť zavreté ({{count}})",
        "dismissedDescription": "Aktuálne oznámenia sú zavreté. Vrátia sa, ak sa zmení súvisiaci stav zdravia.",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}“ nikoho neupozorní",
          "description": "Toto upozornenie je zapnuté, ale žiadna z jeho skupín nemá zapnutý telefón ani cieľ.",
          "reason": "Každá skupina v tomto pravidle je prázdna, alebo jej zariadenia sú vypnuté či nepriradené správcovi.",
          "impact": "V takom prípade to RUBISE zaznamená, ale nikto upozornenie nedostane. Pridajte zariadenie do skupiny alebo vyberte inú skupinu."
        }
      },
      "registry": {
        "description": "Aktuálny prevádzkový stav zo zdieľaných kontrol backendu. Zdravé voliteľné systémy zostávajú kompaktné.",
        "openConfiguration": "Skontrolovať konfiguráciu",
        "healthySystems": "Zdravé systémy ({{count}})",
        "healthySystems_one": "Zdravé systémy ({{count}})",
        "healthySystems_few": "Zdravé systémy ({{count}})",
        "loading": "Stav systému sa načítava.",
        "states": {
          "healthy": "OK",
          "informational": "Informácia",
          "degraded": "Vyžaduje pozornosť",
          "critical": "Kritické",
          "unknown": "Neznáme",
          "disabled": "Vypnuté",
          "not_configured": "Nenastavené"
        },
        "categories": {
          "core_protection": "Základná ochrana",
          "communications": "Komunikácia",
          "automation": "Automatizácia",
          "integrity": "Integrita a údržba"
        },
        "providers": {
          "alarm_runtime": "Beh alarmu",
          "protection_coverage": "Pokrytie ochrany",
          "sensors": "Senzory",
          "credentials_access": "Prístupové údaje a prístup",
          "notifications": "Doručovanie upozornení",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recepty a plány",
          "sensor_alerts": "Upozornenia senzorov",
          "storage": "Stav úložiska",
          "backup_recovery": "Zálohovanie a obnova",
          "sos_duress": "SOS / Nátlak",
          "capability_registry": "Akcie alarmu",
          "guided_test": "Sprievodný test alarmu",
          "phone_departure": "Odchod telefónu",
          "history_retention": "Uchovávanie histórie",
          "configuration_sync": "Synchronizácia konfigurácie",
          "cameras": "Kamery"
        },
        "summary": {
          "sos": "Aktívny incident SOS: {{active}}",
          "phoneDeparture": "Pravidlá Inteligentného zastrážení: {{rules}}; profily polohy: {{profiles}}",
          "capabilities": "Zaregistrované ciele: {{targets}}; nedostupné: {{unavailable}}",
          "sync": "Revízia konfigurácie {{revision}} je synchronizovaná",
          "history": "Uchovávanie histórie: {{days}} dní",
          "guidedTest": "Stav sprievodného testu: {{status}}",
          "alarmRuntime": "Aktuálny stav: {{state}}",
          "protection": "Zapnuté režimy ({{modes}}) chránia senzory: {{sensors}}",
          "sensors": "Zapnuté: {{enabled}}; nedostupné: {{unavailable}}",
          "notifications": "Dostupné zapnuté ciele: {{available}} z {{eligible}}",
          "mqtt": "Aktívne odbery: {{subscriptions}}",
          "rfBridge": "Spárované senzory: {{paired}}; beh aktívny: {{runtime}}",
          "esphome": "Zapnuté zariadenia: {{enabled}}; nedostupné: {{unavailable}}; čakajú na živý stav: {{unknown}}",
          "recipes": "Aktívne automatizácie: {{active}}; neplatné: {{invalid}}",
          "sensorAlerts": "Pravidlá: {{rules}}; pozastavené: {{suspended}}",
          "storage": "Zápisy do kanonického úložiska sa monitorujú",
          "backup": "Dostupné záložné snímky na obnovu: {{snapshots}}",
          "checkFailed": "Túto kontrolu stavu sa nepodarilo dokončiť",
          "unknown": "Stav je momentálne neznámy",
          "access": "Používateľov: {{users}}; správcov: {{admins}}",
          "cameras": "Používané detekcie kamier: {{enabled}}; nedostupné: {{unavailable}}",
          "sosClear": "Žiadny aktívny incident SOS · ciele doručenia: {{targets}}",
          "sosActive": "Aktívny incident SOS · ciele doručenia: {{targets}}",
          "rfBridgeRunning": "Prijímač beží · spárované senzory: {{paired}}",
          "rfBridgeStopped": "Prijímač je zastavený · spárované senzory: {{paired}}"
        },
        "metrics": {
          "needs_review": "Vyžaduje kontrolu",
          "active_incident": "Aktívny incident",
          "delivery_targets": "Ciele doručenia",
          "profiles": "Profily",
          "targets": "Ciele",
          "revision": "Revízia",
          "retention_days": "Dni uchovávania",
          "active_session": "Aktívna relácia",
          "state": "Stav",
          "transition": "Prechod",
          "enabled_modes": "Zapnuté režimy",
          "protected_sensors": "Chránené senzory",
          "zones": "Zóny",
          "enabled": "Zapnuté",
          "unavailable": "Nedostupné",
          "active": "Aktívne",
          "users": "Používatelia",
          "admins": "Správcovia",
          "reachable": "Dosiahnuteľné",
          "needs_attention": "Vyžadujú pozornosť",
          "unknown": "Neznáme",
          "subscriptions": "Odbery",
          "available": "Dostupné",
          "paired": "Spárované",
          "runtime": "Beh",
          "warnings": "Varovania",
          "invalid": "Neplatné",
          "rules": "Pravidlá",
          "suspended": "Pozastavené",
          "write_failures": "Zlyhania zápisu",
          "blocked": "Zápisy zablokované",
          "recovery_snapshots": "Záložné snímky na obnovu",
          "history_pending": "História čaká na uloženie",
          "oldest_unsaved_seconds": "Najstaršia neuložená zmena",
          "unmerged_bytes": "História zatiaľ nezlúčená",
          "merge_failures": "Zlyhania zlúčenia",
          "cleanup_backlog": "Nahromadené čistenie",
          "rf_pending": "RF učenie čaká na uloženie",
          "rf_unmerged_bytes": "RF učenie zatiaľ nezlúčené",
          "rf_commit_ms": "Čas posledného uloženia RF",
          "rf_cleanup_backlog": "Nahromadené čistenie RF",
          "pending_mutation_estimated_bytes": "Veľkosť neuložených zmien",
          "pending_mutation_count": "Neuložené zmeny",
          "capacity_warning": "Nedostatok miesta na disku",
          "capacity_available": "Kontrola disku funguje",
          "recovery_archive_bytes": "Veľkosť archívu na obnovu"
        },
        "issues": {
          "guidedTest": {
            "title": "Posledný sprievodný test vyžaduje kontrolu",
            "description": "Položiek testu, ktoré zlyhali alebo vyžadujú kontrolu správcom: {{count}}.",
            "description_one": "Položka testu, ktorá zlyhala alebo vyžaduje kontrolu správcom: {{count}}.",
            "description_few": "Položky testu, ktoré zlyhali alebo vyžadujú kontrolu správcom: {{count}}.",
            "impact": "Ochranu netreba považovať za plne overenú, kým sa tieto položky testu nevyriešia."
          },
          "alarmUnavailable": {
            "title": "Beh alarmu nie je dostupný",
            "description": "Primárna entita alarmu momentálne nie je načítaná.",
            "impact": "Na stav alarmu a bezpečnostné akcie sa nemožno spoliehať, kým sa beh neobnoví."
          },
          "transition": {
            "title": "Prechod alarmu vyžaduje kontrolu",
            "description": "Diagnostika prechodu hlási nekonzistentný alebo zlyhaný stav watchdogu.",
            "impact": "Oneskorenie vstupu alebo odchodu sa nemusí dokončiť podľa očakávania."
          },
          "noModes": {
            "title": "Nie sú zapnuté žiadne režimy alarmu",
            "description": "Ochranu nemožno zastrážiť, pretože všetky režimy alarmu sú vypnuté.",
            "impact": "Domov nemá použiteľný režim zastrážení."
          },
          "sensorsUnavailable": {
            "title": "Nedostupných zapnutých senzorov: {{count}}",
            "title_one": "Nedostupný zapnutý senzor: {{count}}",
            "title_few": "Nedostupné zapnuté senzory: {{count}}",
            "description": "Nastavené ochranné senzory v Home Assistant chýbajú alebo sú nedostupné.",
            "impact": "Dotknuté oblasti nemusia hlásiť aktivitu votrelca."
          },
          "notificationTarget": {
            "title": "Cieľ upozornení vyžaduje pozornosť",
            "description": "Zapnutý cieľ je momentálne nedostupný ({{reason}}).",
            "impact": "Správy alarmu alebo SOS smerované na tento cieľ nemusia doraziť."
          },
          "mqtt": {
            "title": "MQTT je zapnuté, ale nedostupné",
            "description": "MQTT bridge momentálne nemôže použiť integráciu MQTT v Home Assistant.",
            "impact": "Nastavené vstupy a výstupy MQTT sa môžu prestať aktualizovať."
          },
          "rfRuntime": {
            "title": "Beh RF Bridge nie je aktívny",
            "description": "Integrovaný RF Bridge je zapnutý, ale nie je aktívny žiadny beh.",
            "impact": "Aktivita spárovaných RF senzorov sa nemusí dostať k alarmu."
          },
          "esphome": {
            "title": "{{name}} nie je dostupné",
            "description": "RUBISE nemôže potvrdiť, že toto zariadenie funguje. Funkčné zariadenie sa ozve aspoň raz za minútu a v poslednom čase nič neprišlo. Home Assistant ho napriek tomu môže ukazovať ako dostupné.",
            "impact": "Tento panel alebo modul nemusí prijímať ani odosielať aktualizácie alarmu."
          },
          "sensorAlerts": {
            "title": "Pravidlá upozornení senzorov vyžadujú ručnú opravu",
            "description": "Pravidlá, ktoré stratili závislosti upozornení, ktoré sa nedajú obnoviť automaticky: {{count}}.",
            "description_one": "Pravidlo, ktoré stratilo závislosti upozornení, ktoré sa nedajú obnoviť automaticky: {{count}}.",
            "description_few": "Pravidlá, ktoré stratili závislosti upozornení, ktoré sa nedajú obnoviť automaticky: {{count}}.",
            "impact": "Tieto pravidlá nebudú doručovať upozornenia, kým sa ich ciele nepreskúmajú."
          },
          "sensorAlertsSuspended": {
            "title": "Pravidlá upozornení senzorov sú dočasne pozastavené",
            "description": "Pravidlá čakajúce na odstránené zariadenia upozornení: {{count}}.",
            "description_one": "Pravidlo čakajúce na odstránené zariadenia upozornení: {{count}}.",
            "description_few": "Pravidlá čakajúce na odstránené zariadenia upozornení: {{count}}.",
            "impact": "Tieto pravidlá zostávajú bezpečné, ale nemôžu doručovať, kým sa nevráti vhodná cesta."
          },
          "storage": {
            "title": "Zápisy do kanonického úložiska zlyhávajú",
            "description": "RUBISE zistil po sebe idúce zlyhania zápisu do úložiska: {{count}}.",
            "description_one": "RUBISE zistil po sebe idúce zlyhanie zápisu do úložiska: {{count}}.",
            "description_few": "RUBISE zistil po sebe idúce zlyhania zápisu do úložiska: {{count}}.",
            "impact": "Zmeny konfigurácie nemusia prežiť reštart; ihneď skontrolujte stav úložiska."
          },
          "backup": {
            "title": "Obnova zo zálohy zlyhala",
            "description": "Posledný žurnál obnovy hlási zlyhanú obnovu alebo návrat.",
            "impact": "Pred ďalšou obnovou treba skontrolovať integritu konfigurácie."
          },
          "checkFailed": {
            "title": "Kontrola stavu systému zlyhala",
            "description": "Jeden podsystém nedokázal vypočítať svoj aktuálny stav.",
            "impact": "Ostatné výsledky stavu zostávajú platné, ale stav tohto podsystému je neznámy."
          },
          "history": {
            "title": "Uchovávanie histórie je neplatné",
            "description": "História alarmu je zapnutá, ale jej doba uchovávania nie je platná.",
            "impact": "Čistenie alebo uchovávanie histórie nemôže predvídateľne fungovať, kým sa nastavenie neopraví."
          },
          "sos": {
            "title": "SOS nemá cestu upozornení",
            "impact": "Núdzové správy sa nedajú doručiť, kým sa nevráti cesta upozornení.",
            "description": "Incident SOS alebo nátlaku je aktívny, ale nie je vhodný žiadny zapnutý cieľ upozornení."
          },
          "capabilities": {
            "title": "Ciele akcií alarmu vyžadujú kontrolu",
            "description": "Zapnuté ciele akcií, ktoré sú výslovne nedostupné: {{count}}.",
            "description_one": "Zapnutý cieľ akcie, ktorý je výslovne nedostupný: {{count}}.",
            "description_few": "Zapnuté ciele akcií, ktoré sú výslovne nedostupné: {{count}}.",
            "impact": "Recepty alebo ovládacie prvky, ktoré tieto ciele používajú, sa nemusia dokončiť."
          },
          "phoneDeparture": {
            "title": "Profily Odchodu telefónu vyžadujú kontrolu",
            "description": "Profily Inteligentného zastrážení alebo polohy s neplatnými závislosťami: {{count}}.",
            "description_one": "Profil Inteligentného zastrážení alebo polohy s neplatnými závislosťami: {{count}}.",
            "description_few": "Profily Inteligentného zastrážení alebo polohy s neplatnými závislosťami: {{count}}.",
            "impact": "Zastrážovanie podľa odchodu sa nemusí spustiť, kým sa tieto profily neopravia."
          },
          "cameraDetection": {
            "title": "Nedostupných vstupov detekcie kamier: {{count}}",
            "title_one": "Nedostupný vstup detekcie kamier: {{count}}",
            "title_few": "Nedostupné vstupy detekcie kamier: {{count}}",
            "impact": "Dotknuté kanály alarmu alebo upozornení kamery nemôžu hlásiť nové detekcie.",
            "description": "Nastavená entita detekcie kamery v Home Assistant chýba alebo je nedostupná."
          },
          "noProtectingSensors": {
            "title": "Žiadny senzor nechráni váš domov",
            "description": "Máte senzory, ale žiadny zapnutý režim zastrážania ich nepoužíva.",
            "impact": "Zastráženie nič nezachytí, kým niektorý režim nebude strážiť zónu so senzormi."
          },
          "sensorAlertsNoPhone": {
            "description": "Pravidlá upozornení, pri ktorých nie je komu dať vedieť: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} potrebuje nový firmvér",
            "description": "Firmvér tohto zariadenia je pre túto verziu RUBISE príliš starý, takže nič z toho, čo odošle, nedorazí. V paneli RUBISE otvorte Správca ESPHome, znova vygenerujte súbor zariadenia a nahrajte ho.",
            "impact": "Dovtedy klávesnica ani čítačka nemôže alarm zapnúť ani vypnúť a relé neodovzdáva svoje senzory 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Senzory 433 MHz môžu ukazovať starý stav",
            "description": "Pri žiadnom relé nie je potvrdené, že funguje, takže RUBISE od vašich senzorov 433 MHz ({{count}}) nič nedostáva. Každý ďalej ukazuje svoj posledný stav.",
            "impact": "Otvorené dvere sa môžu zobrazovať ako zatvorené a tieto senzory nemôžu spustiť alarm."
          }
        },
        "details": "Podrobnosti ({{count}})",
        "details_one": "Podrobnosti ({{count}})",
        "details_few": "Podrobnosti ({{count}})",
        "noConfigured": "Žiadne nastavené systémy"
      },
      "activity": {
        "title": "Nedávna aktivita",
        "description": "Odľahčený prehľad nedávnej aktivity senzorov. Úplný záznam udalostí otvoríte v Histórii.",
        "empty": "Zatiaľ nie je k dispozícii žiadna nedávna aktivita.",
        "unknownTime": "Neznámy čas",
        "justNow": "práve teraz",
        "minutesAgo": "pred {{count}} min",
        "minutesAgo_one": "pred {{count}} min",
        "minutesAgo_few": "pred {{count}} min",
        "hoursAgo": "pred {{count}} h",
        "hoursAgo_one": "pred {{count}} h",
        "hoursAgo_few": "pred {{count}} h"
      },
      "quickActions": {
        "title": "Rýchle akcie",
        "description": "Prejdite do správnej oblasti nastavenia alebo správy.",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornenia senzorov",
        "notifications": "Upozornenia",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Správca ESPHome",
        "recipes": "Recepty",
        "alarmCard": "Karta alarmu",
        "history": "História",
        "guidedTest": "Spustiť sprievodný test alarmu"
      }
    },
    "users": {
      "title": "Používatelia",
      "addUser": "Pridať používateľa",
      "editUser": "Upraviť používateľa",
      "name": "Meno",
      "role": "Rola",
      "pin": "PIN",
      "adminPin": "PIN správcu",
      "adminPinAddHelp": "Vyžaduje sa na autorizáciu pridania používateľa",
      "accountEnabled": "Účet je zapnutý",
      "noUsers": "Nie sú nastavení žiadni používatelia",
      "credentials": "Prístupové údaje",
      "credentialEnrollment": "Zápis prístupových údajov",
      "pinLockout": "Zablokovanie PIN",
      "sosDuressMode": "Režim SOS / Nátlak",
      "sosSources": "Zdroje SOS",
      "rfidTags": "Štítky RFID",
      "fingerprints": "Odtlačky prstov",
      "roles": {
        "admin": "Správca",
        "user": "Používateľ",
        "guest": "Hosť"
      },
      "errors": {
        "adminPinRequiredAdd": "Na pridávanie používateľov sa vyžaduje PIN správcu",
        "nameRequired": "Meno je povinné",
        "pinRequired": "PIN je povinný",
        "pinMin4": "PIN musí mať aspoň 4 číslice",
        "addFailed": "Používateľa sa nepodarilo pridať",
        "saveFailed": "Používateľa sa nepodarilo uložiť",
        "currentAdminPinRequired": "Vyžaduje sa aktuálny PIN správcu",
        "newPinRequired": "Nový PIN je povinný",
        "pinsDoNotMatch": "PIN kódy sa nezhodujú",
        "changePinFailed": "PIN sa nepodarilo zmeniť",
        "adminPinRequiredRemove": "Na odstraňovanie používateľov sa vyžaduje PIN správcu",
        "removeFailed": "Používateľa sa nepodarilo odstrániť",
        "lockoutMaxFailures": "Maximálny počet zlyhaní musí byť od 1 do 50",
        "lockoutInitial": "Počiatočná doba zablokovania musí byť od 1 do 86400 sekúnd",
        "lockoutMultiplier": "Násobiteľ musí byť od 1 do 100",
        "confirmDefaultSosPin": "Pred zapnutím SOS potvrďte predvolený PIN SOS",
        "adminPinRequired": "Vyžaduje sa PIN správcu",
        "sosPinMin6": "PIN SOS musí mať aspoň 6 číslic",
        "pickManagedSensor": "Najprv vyberte spravovaný senzor",
        "managedSensorNotFound": "Spravovaný senzor sa nenašiel",
        "selectManagedPanel": "Vyberte spravovaný panel alarmu",
        "credentialStartFailed": "Zápis sa nepodarilo spustiť",
        "credentialUpdateFailed": "Prístupový údaj sa nepodarilo aktualizovať",
        "credentialRemoveFailed": "Prístupový údaj sa nepodarilo odstrániť",
        "credentialCancelFailed": "Zápis sa nepodarilo zrušiť",
        "fingerprint_slot_in_use": "Tento slot teraz používa iný odtlačok prsta. Vymažte tento odtlačok a zapíšte prst znova.",
        "enrollment_active": "Ešte prebieha iný zápis. Najprv ho zrušte alebo počkajte, kým sa skončí."
      },
      "lockout": {
        "enable": "Zapnúť zablokovanie",
        "enableHelp": "Zablokovať prístup po opakovaných nesprávnych PIN",
        "logFailedAttempts": "Zaznamenávať neúspešné pokusy",
        "logFailedAttemptsHelp": "Zaznamenať každý neúspešný PIN do histórie aktivity",
        "maxFailures": "Maximum zlyhaní pred zablokovaním",
        "maxFailuresHelp": "Po sebe idúce nesprávne PIN, ktoré spustia prvé zablokovanie",
        "initialDuration": "Počiatočná doba zablokovania",
        "initialDurationHelp": "Ako dlho trvá prvé zablokovanie",
        "escalationMultiplier": "Násobiteľ eskalácie",
        "escalationMultiplierHelp": "Každé ďalšie zablokovanie trvá toľkokrát dlhšie",
        "units": {
          "failures": "zlyhaní",
          "seconds": "sekúnd",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Zdroje SOS by mali byť vyhradené vstupy len pre núdzové situácie. Keď sa tu použije spravovaný senzor, presunie sa do skrytej zóny SOS a vylúči zo všetkých bežných režimov alarmu.",
        "activeIncident": "Aktívny incident: {{type}} o {{time}}",
        "noActiveIncident": "Žiadny aktívny incident SOS",
        "enable": "Zapnúť režim SOS / Nátlak",
        "enableHelp": "Umožní PIN nátlaku a nastaveným zdrojom vytvárať incidenty SOS",
        "confirmDefaultPin": "Potvrdiť predvolený PIN SOS",
        "confirmDefaultPinHelp": "Vyžaduje sa pred zapnutím, kým núdzový PIN stále používa svoju predvolenú hodnotu.",
        "enablePin": "Zapnúť PIN SOS",
        "enablePinHelp": "Rozpoznávať vyhradený PIN SOS pre akcie zastrážiť a odstrážiť",
        "allowDuringLockout": "Povoliť počas zablokovania",
        "allowDuringLockoutHelp": "Umožní použiť PIN SOS a PIN nátlaku aj počas zablokovania PIN. Po 3 nesprávnych PIN sa zablokujú všetky PIN, kým sa zablokovanie neskončí.",
        "pinBehavior": "Správanie PIN",
        "pinBehaviorHelp": "Tiché odstrážiť je určené pre situácie násilného odstrážiť",
        "sourceBehavior": "Správanie zdroja",
        "sourceBehaviorHelp": "Samostatné SOS nemení stav alarmu",
        "silentDisarm": "Tiché odstrážiť",
        "standaloneSos": "Samostatné SOS",
        "logIncidents": "Zaznamenávať incidenty SOS",
        "logIncidentsHelp": "Ukladať záznamy do auditného protokolu SOS prístupného len správcom",
        "requireAdminClear": "Vyžadovať PIN správcu na uzavretie",
        "requireAdminClearHelp": "Ak je zapnuté, uzavretie incidentu vyžaduje PIN správcu",
        "notifyGroupsHelp": "Ciele pravidla upozornení sos_triggered",
        "notifyDevices": "Upozorniť zariadenia",
        "notifyDevicesHelp": "Priame ciele zariadení pre pravidlo upozornení sos_triggered",
        "noEnabledDevices": "Žiadne zapnuté zariadenia",
        "noSources": "Nie sú nastavené žiadne zdroje SOS",
        "sourceMetaManaged": "Spravovaný senzor {{id}} - {{summary}}",
        "sourceMetaLegacy": "starší zdroj",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Zmeniť PIN SOS",
        "addSource": "Pridať zdroj",
        "changePinTitle": "Zmeniť PIN SOS",
        "newPin": "Nový PIN SOS",
        "confirmPin": "Potvrdiť PIN SOS",
        "pinMinHelp": "Minimálne 6 číslic",
        "clearIncidentTitle": "Uzavrieť incident SOS",
        "clearWarning": "Uzavretím SOS sa aktívny incident potvrdí.",
        "clearAdminDisabled": "Požiadavka na PIN správcu je pri uzatváraní vypnutá.",
        "clearPolicyTitle": "Pravidlá uzavretia",
        "clearPolicyWarning": "Zmena tohto nastavenia vyžaduje PIN správcu.",
        "addSourceTitle": "Pridať zdroj SOS",
        "editSourceTitle": "Upraviť zdroj SOS",
        "sourceDialogWarning": "Zdroje SOS sa musia najprv pridať ako spravované senzory na kartách Senzory alebo Zariadenia. Tu vyberte vyhradený senzor len pre núdzové situácie; odstráni sa z bežných zón a umiestni do skrytej zóny SOS.",
        "sourceDialogHelp": "Vybraný senzor môže spustiť SOS z udalostí RF Bridge, väzieb entít HA, zdrojov externých udalostí alebo ručných/vlastných vložení senzorov, pokiaľ sa tieto vstupy zhodujú s týmto spravovaným senzorom.",
        "pickManagedSensor": "Vyberte zdroj spravovaného senzora...",
        "noManagedSensors": "Nie sú k dispozícii žiadne spravované senzory. Najprv pridajte núdzový vstup v Senzoroch alebo Zariadeniach a potom sa vráťte sem.",
        "supportedThrough": "Podporované cez: {{summary}}",
        "movedToTab": "Správanie SOS a Nátlaku sa teraz nastavuje na karte SOS / Nátlak. Prístupové údaje používateľov zostávajú tu; núdzové správanie, zdroje a nástroje incidentov sú vo vyhradenom pracovnom postupe.",
        "openSosTab": "Otvoriť SOS / Nátlak"
      },
      "dialogs": {
        "changePinTitle": "Zmeniť PIN - {{name}}",
        "currentAdminPin": "Aktuálny PIN správcu",
        "newPin": "Nový PIN",
        "confirmNewPin": "Potvrdiť nový PIN",
        "removeUserTitle": "Odstrániť používateľa - {{name}}",
        "removeUserWarning": "Tým sa {{name}} natrvalo odstráni zo systému. Jeho meno sa už nebude zobrazovať v budúcich záznamoch protokolu aktivity. Ak chcete zachovať históriu a zároveň zabrániť prístupu, použite namiesto toho Upraviť -> vypnúť účet.",
        "removalAuthHelp": "Vyžaduje sa na autorizáciu odstránenia",
        "removeUser": "Odstrániť používateľa"
      },
      "credentialsPanel": {
        "help": "Hardvérové prístupové údaje sa riadia existujúcimi oprávneniami roly tohto používateľa.",
        "addTag": "Pridať štítok",
        "addRfid": "Pridať RFID",
        "addFingerprint": "Pridať odtlačok prsta",
        "rfidTags": "Štítky RFID",
        "fingerprints": "Odtlačky prstov",
        "tagIdentities": "Identity štítkov",
        "noRfid": "Nie sú priradené žiadne prístupové údaje RFID.",
        "noFingerprints": "Nie sú priradené žiadne prístupové údaje odtlačkov prstov.",
        "noTagIdentities": "Nie sú priradené žiadne jednotné identity štítkov.",
        "rfidTag": "Štítok RFID",
        "fingerprint": "Odtlačok prsta",
        "tagIdentity": "Identita štítka",
        "noTagAliases": "Žiadne aliasy",
        "linkAlias": "Prepojiť alias",
        "revokeAlias": "Zrušiť alias",
        "deleteAlias": "Odstrániť alias",
        "revoked": "Zrušené",
        "unverified": "Neoverené",
        "finger": "Prst {{id}}",
        "maskedUidUnavailable": "Maskované UID nie je dostupné",
        "panel": "Panel {{id}}",
        "confidence": "Istota {{value}}",
        "created": "Vytvorené {{value}}",
        "lastUsed": "Naposledy použité {{value}}",
        "noActiveEnrollment": "Žiadny aktívny zápis prístupového údaja.",
        "fingerprintEnrollmentActive": "Zápis odtlačku prsta je aktívny",
        "rfidEnrollmentActive": "Zápis RFID je aktívny",
        "tagEnrollmentActive": "Zápis štítka je aktívny",
        "enrollmentUser": "Používateľ: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Čítačka: {{reader}}",
        "enrollmentStarted": "Spustené: {{time}}",
        "enrollmentExpires": "Vyprší: {{time}}",
        "fingerSlot": "Slot prsta: {{id}}",
        "tagScanProgress": "Zachytené skenovania štítka: {{count}} z 2. Naskenujte ten istý štítok druhýkrát, aby sa overil.",
        "tagScanProgress_one": "Zachytené skenovanie štítka: {{count}} z 2. Naskenujte ten istý štítok druhýkrát, aby sa overil.",
        "tagScanProgress_few": "Zachytené skenovania štítka: {{count}} z 2. Naskenujte ten istý štítok druhýkrát, aby sa overil.",
        "capturedAlias": "Zachytený alias: {{value}}",
        "cancelEnrollment": "Zrušiť zápis",
        "addCredentialTitle": "Pridať {{type}} - {{user}}",
        "addTagTitle": "Pridať štítok - {{user}}",
        "linkAliasTitle": "Prepojiť alias - {{name}}",
        "enrollHelp": "Spustí 3-minútové okno zápisu na vybranom spravovanom paneli alarmu. Najbližšie {{event}} sa viaže na tohto používateľa.",
        "tagEnrollHelp": "Spustí sprevádzané okno zápisu štítka. Skenovania počas zápisu sa zachytávajú iba na nastavenie a nezastrážia ani neodstrážia alarm. Naskenujte ten istý štítok dvakrát a potom potvrďte.",
        "linkAliasHelp": "Tým sa k vybranej identite štítka prepojí nový alias špecifický pre čítačku. Existujúca identita a oprávnenia zostanú rovnaké.",
        "fingerprintCompletion": "dokončenie zápisu odtlačku prsta",
        "rfidScan": "skenovanie štítka RFID",
        "selectPanel": "Vyberte spravovaný panel alarmu...",
        "defaultHaTagReader": "Predvolená čítačka štítkov Home Assistant",
        "labelOptional": "Označenie (voliteľné)",
        "fingerprintLabelHelp": "Priateľský názov tohto uloženého odtlačku prsta",
        "rfidLabelHelp": "Priateľský názov tohto uloženého štítka",
        "tagIdentityLabelHelp": "Priateľský názov tejto jednotnej identity štítka",
        "startEnrollment": "Spustiť zápis",
        "startTagEnrollment": "Spustiť zápis štítka",
        "starting": "Spúšťa sa...",
        "confirmTagTitle": "Potvrdiť zápis štítka",
        "confirmTagHelp": "Potvrďte overený alias štítka {{value}}. Surové ID štítkov sa v tomto paneli nikdy nezobrazujú ani neukladajú.",
        "confirmTag": "Potvrdiť štítok",
        "confirming": "Potvrdzuje sa...",
        "confirmTagFailed": "Zápis štítka sa nepodarilo potvrdiť.",
        "tagProtection": "Ochrana štítka",
        "compositeProtected": "Chránené UID + NDEF",
        "compositeProtectedHelp": "Prísne zložené overenie vyžaduje rovnaké hardvérové UID a úplný usporiadaný obsah NDEF na čítačke PN532.",
        "uidOnlyLegacy": "Iba UID · slabšie",
        "uidOnlyLegacyHelp": "Tento starší prístupový údaj overuje iba hardvérové UID a môže byť naklonovaný. Na vylepšenie ho dvakrát znova naskenujte čítačkou PN532.",
        "compositeEnrollmentHelp": "Táto čítačka PN532 po dvoch zhodných skenovaniach uloží prísny odtlačok UID + úplný NDEF.",
        "uidOnlyEnrollmentWarning": "Táto čítačka nevie overiť NDEF. Zápis bude iba UID a poskytuje slabšiu ochranu pred klonovaním.",
        "tagDetails": "Bezpečné podrobnosti štítka",
        "haUuidPresent": "UUID štítka Home Assistant je prítomné",
        "haUuidAbsent": "Žiadne UUID štítka Home Assistant",
        "uidStage": "Hardvérové UID",
        "ndefStage": "Obsah NDEF",
        "haUuidStage": "UUID Home Assistant",
        "notRequired": "Nevyžaduje sa",
        "revokeAliasTitle": "Zrušiť alias štítka",
        "revokeAliasHelp": "Zrušením {{value}} sa tento alias vypne, ale zachová sa auditná stopa a záznam identity štítka.",
        "deleteAliasTitle": "Odstrániť alias štítka",
        "deleteAliasHelp": "Odstránením {{value}} sa tento alias odstráni z identity. Ak chcete viditeľný vypnutý záznam, použite zrušenie.",
        "removeRfidTitle": "Odstrániť štítok RFID",
        "removeFingerprintTitle": "Odstrániť odtlačok prsta",
        "removeHelp": "Tým sa odstráni {{name}}. Odstránenie odtlačku prsta zároveň odstráni slot z fyzickej čítačky ešte pred odstránením mapovania v backende.",
        "removing": "Odstraňuje sa...",
        "cancelTitle": "Zrušiť zápis prístupového údaja",
        "cancelHelp": "Zrušenie z rovnakej relácie zvyčajne nevyžaduje PIN správcu. Ak ho backend požaduje, zadajte ho tu a skúste to znova.",
        "adminPinOptional": "PIN správcu (voliteľné)",
        "cancelling": "Ruší sa...",
        "enrollmentErrors": {
          "wrong_reader": "Skenujte z vybranej čítačky.",
          "wrong_source": "Skenujte z vybraného typu zdroja.",
          "reader_enrollment_disabled": "Zápis je pre túto čítačku vypnutý.",
          "credential_value_missing": "Skenovanie neobsahovalo použiteľnú hodnotu štítka.",
          "enrollment_mismatch": "Druhé skenovanie sa nezhodovalo s prvým. Naskenujte ten istý štítok znova.",
          "ndef_unavailable": "Čítačka nedokázala prečítať správu NDEF požadovanú týmto prístupovým údajom.",
          "ndef_malformed": "Štítok vrátil poškodený obsah NDEF.",
          "ndef_too_large": "Správa NDEF presahuje bezpečnostný limit 2 KiB.",
          "reader_cannot_verify_composite": "Vybraná čítačka nevie overiť zložený štítok. Použite čítačku PN532 s aktuálnym firmvérom RUBISE.",
          "ha_tag_uuid_invalid": "Správa NDEF obsahuje neplatné UUID štítka Home Assistant.",
          "device_failed": "Modul odtlačkov prstov nedokázal dokončiť zápis.",
          "fingerprint_slot_owned": "Tento odtlačok prsta je už zaregistrovaný pre používateľa RUBISE. Nič sa nezmenilo.",
          "storage_write_failed": "Modul nedokázal uložiť šablónu odtlačku prsta. Skontrolujte modul a skúste to znova.",
          "features_not_found": "Senzor nedokázal získať dostatok detailov odtlačku prsta. Položte prst inak a skúste to znova.",
          "sensor_error": "Senzor odtlačkov prstov odmietol operáciu zápisu. Skontrolujte jeho pripojenie a skúste to znova.",
          "image_too_messy": "Obraz odtlačku prsta bol príliš nejasný. Vyčistite senzor, položte prst inak a skúste to znova.",
          "invalid_slot": "Modul odmietol vybraný slot odtlačku prsta. Obnovte zoznam uložených slotov a skúste to znova.",
          "scans_do_not_match": "Dve skenovania odtlačku prsta sa nezhodovali. Nič sa nezapísalo; skúste to znova s rovnakým prstom a medzi skenovaniami ho položte inak.",
          "wrong_reader_named": "Štítok načítala čítačka {{reader}}. Skenujte na vybranej čítačke, alebo zápis zrušte a zvoľte {{reader}}.",
          "wrong_reader_disabled": "Štítok načítala čítačka {{reader}}, ktorá je vypnutá. Zrušte zápis, zapnite {{reader}} v časti Väzby čítačiek a pri novom zápise ju vyberte.",
          "credential_used_by_action_tag": "Tento štítok už spúšťa akcie, preto nemôže byť osobný."
        },
        "tagVerified": "Štítok overený - zachytené 2 z 2 zhodných skenovaní.",
        "waitingForConfirmation": "Čaká sa na potvrdenie správcom.",
        "confirmationExpiresIn": "Potvrdenie vyprší o: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN správcu nebol prijatý. Overený štítok stále čaká na potvrdenie.",
          "config_lock_required": "Vyžaduje sa autorizácia Zámku konfigurácie.",
          "enrollment_not_found": "Táto relácia zápisu už neexistuje. Spustite zápis znova.",
          "enrollment_not_verified": "Pred potvrdením naskenujte ten istý štítok dvakrát.",
          "enrollment_expired": "Okno skenovania štítka vypršalo. Spustite zápis znova.",
          "confirmation_expired": "Okno potvrdenia vypršalo. Spustite zápis znova.",
          "credential_missing": "Overený prístupový údaj už nie je dostupný. Spustite zápis znova.",
          "credential_already_assigned_same_user": "Tento štítok je už priradený tomuto používateľovi.",
          "credential_already_assigned_other_user": "Tento štítok je už priradený inému používateľovi RUBISE. Pred opätovným zápisom ho odstráňte alebo presuňte.",
          "user_not_found": "Vybraný používateľ už neexistuje.",
          "reader_not_found": "Vybraná čítačka štítkov už neexistuje.",
          "reader_disabled": "Vybraná čítačka štítkov je vypnutá.",
          "storage_failed": "Prístupový údaj sa nepodarilo uložiť. Overený štítok zostáva dostupný; skúste to znova.",
          "instance_reloaded": "Zápis bol zrušený, pretože sa RUBISE Home Alarm znova načítal. Spustite zápis znova."
        },
        "fingerprintSavedAs": "Uložené ako {{label}}.",
        "enrollmentExpiresIn": "Zápis vyprší o: {{time}}",
        "fingerprintSuccess": "Odtlačok prsta bol úspešne zapísaný.",
        "fingerprintFailed": "Zápis odtlačku prsta skončil: {{reason}}",
        "fingerprintProgress": "Zosnímanie odtlačku prsta {{current}} z {{total}} prijaté.",
        "fingerprintReposition": "Zdvihnite prst, položte ho inak a naskenujte znova.",
        "fingerprintReady": "Priložte rovnaký prst na senzor {{total}}-krát. Po každom prijatom zosnímaní ho zdvihnite a znova položte inak.",
        "fingerprintFinalizing": "Obe skenovania boli prijaté. Overuje sa uložená šablóna a zapisuje sa jej chránená väzba...",
        "tagReaderChoiceHelp": "Vyberte čítačku, na ktorej štítok naskenujete. Po spustení zápisu naskenujte štítok dvakrát.",
        "tagScanFirst": "Naskenujte štítok na vybranej čítačke.",
        "tagReviewHelp": "Skontrolujte podrobnosti, potom spustite zápis a naskenujte štítok dvakrát na tejto čítačke.",
        "tagEnrolled": "Štítok zapísaný",
        "rfidEnrolled": "Prístupový údaj RFID zapísaný",
        "fingerprintEnrolled": "Odtlačok prsta zapísaný",
        "enrollmentFailed": "Zápis sa nedokončil",
        "enrollmentEnded": "Zápis skončil: {{reason}}",
        "panelScannerGroup": "Skener panela alarmu",
        "panelScannerBusy": "{{panel}} (zaneprázdnený)",
        "panelScannerHelp": "Panel zobrazí meno osoby a zaregistruje nasledujúci QR kód, čiarový kód alebo štítok NFC, ktorý načíta. Stačí jedno skenovanie.",
        "copyNote": "Vytlačené QR kódy a čiarové kódy sa dajú skopírovať. Používajte ich tam, kde je kópia prijateľné riziko.",
        "panelScanTitle": "Skenovať na paneli alarmu",
        "panelScanWaiting": "Čaká sa na skenovanie na {{panel}}.",
        "panelScanRegistered": "Zaregistrované: {{value}}",
        "panelScanSameUser": "Táto osoba už tento kód alebo štítok má.",
        "panelScanOtherUser": "Tento kód alebo štítok už patrí niekomu inému. Nič sa nezmenilo.",
        "panelScanExpired": "Nič sa v čase nenaskenovalo.",
        "panelScanCancelled": "Žiadosť o skenovanie bola zrušená.",
        "panelScanAction": "Skenovať na paneli alarmu",
        "panelScannerChoose": "Alebo skenujte tabletom s panelom alarmu:",
        "panelScanHold": "{{panel}} teraz žiada o skenovanie pre používateľa {{user}}. Priložte QR kód, čiarový kód alebo štítok NFC k jeho kamere alebo čítačke NFC.",
        "panelScanHelp": "Zaregistrujte QR kód, čiarový kód alebo štítok NFC pomocou kamery alebo čítačky NFC tabletu, na ktorom beží aplikácia RUBISE ako Panel alarmu. Stačí jedno skenovanie. Správcovia to môžu urobiť aj v aplikácii RUBISE, v časti Nástroje → Štítky.",
        "panelScanNoPanels": "Zatiaľ nie je pripojený žiadny Panel alarmu. Ak chcete tu skenovať pomocou tabletu, priraďte mu v aplikácii RUBISE rolu Panel alarmu."
      },
      "temporaryAccess": {
        "title": "Dočasný prístup",
        "addGuest": "Pridať dočasného hosťa",
        "enable": "Zapnúť dočasný prístup",
        "help": "Obmedzte tohto používateľa a všetky jeho prístupové údaje na časové okno. Vypršanie odmietne prístup, ale používateľa nevypne ani neodstráni.",
        "starts": "Začína",
        "ends": "Končí",
        "timezone": "Časové pásmo",
        "quickDuration": "Rýchle trvanie",
        "sharedGuestWarning": "Zdieľané účty hostí znižujú presnosť auditu, pretože rovnaký PIN alebo štítok môže používať viac osôb.",
        "quick2h": "2 hodiny",
        "quick4h": "4 hodiny",
        "quick1d": "1 deň",
        "quickWeekend": "Víkend",
        "quick1w": "1 týždeň",
        "credentialsFollow": "Prístupové údaje tohto používateľa sa riadia rovnakým oknom dočasného prístupu.",
        "unlimited": "Neobmedzený prístup",
        "activeUntil": "Aktívne do {{time}}",
        "startsAt": "Začína {{time}}",
        "expiredAt": "Vypršalo {{time}}",
        "status": {
          "unlimited": "Neobmedzený",
          "active": "Dočasne aktívny",
          "scheduled": "Naplánovaný",
          "expired": "Vypršaný",
          "disabled": "Vypnutý"
        },
        "errors": {
          "endRequired": "Vyberte čas ukončenia dočasného prístupu",
          "invalidRange": "Čas ukončenia dočasného prístupu musí byť po čase začiatku"
        },
        "filters": {
          "all": "Všetci",
          "active": "Aktívni",
          "scheduled": "Naplánovaní",
          "expired": "Vypršaní",
          "disabled": "Vypnutí",
          "temporary": "Len dočasní"
        },
        "noFilterMatches": "Tomuto filtru nezodpovedajú žiadni používatelia"
      },
      "modern": {
        "summary": {
          "total": "Používatelia",
          "active": "Aktívni",
          "expired": "Vypršaní",
          "disabled": "Vypnutí",
          "scheduled": "Naplánovaní",
          "temporary": "Dočasní"
        },
        "status": {
          "active": "Aktívni",
          "expired": "Vypršaní",
          "disabled": "Vypnutí",
          "scheduled": "Naplánovaní"
        },
        "noPin": "Bez PIN",
        "setPin": "Nastaviť PIN",
        "temporary": "Dočasní",
        "configured": "Nastavené",
        "changePin": "Zmeniť PIN",
        "filterLabel": "Filtrovať používateľov",
        "search": "Hľadať používateľov",
        "userEnabled": "Používateľ je zapnutý",
        "collapseUser": "Zbaliť {{name}}",
        "accessWindow": "Okno prístupu",
        "userId": "ID používateľa: {{id}}",
        "currentAccess": "Aktuálny prístup",
        "notConfigured": "Nenastavené",
        "lockoutPolicy": "Pravidlá zablokovania",
        "pinConfigured": "PIN je nastavený",
        "securityStatus": "Stav zabezpečenia",
        "credentialSummary": "{{count}} prístupových údajov",
        "credentialSummary_one": "{{count}} prístupový údaj",
        "credentialSummary_few": "{{count}} prístupové údaje",
        "credentialAccess": "Prístup prístupových údajov",
        "summaryLabel": "Súhrn prístupu používateľov",
        "accessPermissions": "Prístup a oprávnenia",
        "noCredentials": "Nie sú priradené žiadne prístupové údaje",
        "sharedLockoutPolicy": "Používa systémové pravidlá zablokovania PIN",
        "removalImpact": "Prístupové údaje dotknuté odstránením používateľa",
        "noMatches": "Týmto filtrom ani vyhľadávaniu nezodpovedajú žiadni používatelia.",
        "roleDescriptions": {
          "guest": "Obmedzený prístup k alarmu podľa nastavenej roly a okna prístupu.",
          "user": "Štandardný prístup k ovládaniu alarmu podľa nastavených oprávnení roly.",
          "admin": "Plný prístup ku konfigurácii a ovládaniu alarmu, podľa požiadaviek PIN a Zámku konfigurácie. Profily správcu môžu meniť každé nastavenie a otvárať konfiguráciu z aplikácie. Na každodenné používanie priraďte profil Používateľ."
        },
        "roleChangeWarning": "Zmena roly z {{from}} na {{to}} mení, čo tento používateľ môže autorizovať.",
        "pinInactiveHelp": "Tento PIN zostáva uložený, ale kým je používateľ neaktívny, nemôže autorizovať akcie.",
        "securitySummary": "Aktuálny prístup je: {{status}}. Hardvérových prístupových údajov, ktoré dedia rolu a okno prístupu tohto používateľa: {{count}}.",
        "securitySummary_one": "Aktuálny prístup je: {{status}}. Hardvérový prístupový údaj, ktorý dedí rolu a okno prístupu tohto používateľa: {{count}}.",
        "securitySummary_few": "Aktuálny prístup je: {{status}}. Hardvérové prístupové údaje, ktoré dedia rolu a okno prístupu tohto používateľa: {{count}}.",
        "noCredentialsHelp": "Pridajte štítok, RFID údaj alebo odtlačok prsta, aby kompatibilné dôveryhodné čítačky tohto používateľa identifikovali.",
        "disableWarning": "Vypnutie tohto používateľa okamžite zabráni, aby jeho PIN a prístupové údaje autorizovali akcie alarmu.",
        "subtitle": "Spravujte oprávnenia používateľov, PIN kódy, dočasný prístup a prístupové údaje, ako sú štítky, RFID a odtlačky prstov.",
        "pinSecurityHelp": "PIN kódy autorizujú podporované akcie alarmu a podliehajú zablokovaniu PIN a stavu prístupu tohto používateľa.",
        "managePin": "Spravovať PIN",
        "expandUser": "Rozbaliť {{name}}",
        "editUser": "Upraviť používateľa",
        "authentication": "Overenie",
        "adminManagementNote": "Profily správcu môžu meniť každé nastavenie a otvárať konfiguráciu z aplikácie. Na každodenné používanie priraďte profil Používateľ."
      },
      "credentialsManager": {
        "usersTab": "Používatelia",
        "credentialsTab": "Prístupové údaje",
        "summary": {
          "total": "Spolu",
          "enabled": "Aktívne",
          "disabled": "Vypnuté",
          "fingerprint": "Odtlačky prstov",
          "tag": "Štítky",
          "rfid": "RFID",
          "action_tag": "Akčné štítky"
        },
        "filterBySource": "Filtrovať podľa zdroja",
        "filters": {
          "fingerprint": "Odtlačky prstov",
          "active": "Aktívne",
          "signed_out": "Odhlásené",
          "disabled": "Vypnuté",
          "expired": "Vypršané",
          "needs_attention": "Vyžaduje pozornosť",
          "all": "Všetky prístupové údaje",
          "tag": "Štítky",
          "rfid": "RFID",
          "action_tag": "Spúšťa akcie"
        },
        "types": {
          "fingerprint": "Odtlačok prsta",
          "tag": "Štítok",
          "rfid": "RFID",
          "action_tag": "Spúšťa akcie"
        },
        "status": {
          "active": "Aktívny",
          "signed_out": "Odhlásený",
          "disabled": "Vypnutý",
          "revoked": "Zrušený",
          "expired": "Vypršaný",
          "scheduled": "Naplánovaný",
          "needs_attention": "Vyžaduje pozornosť",
          "confirmed": "Potvrdené",
          "pending_cleanup": "Čaká na vyčistenie",
          "offline": "Čítačka je offline"
        },
        "continue": "Pokračovať",
        "created": "Vytvorené",
        "confirmAction": "Potvrdiť",
        "owner": "Vlastník",
        "aliases": "Aliasy",
        "allUsers": "Všetci používatelia",
        "lastUsed": "Naposledy použité",
        "allReaders": "Všetky čítačky",
        "allSources": "Všetky zdroje",
        "lastReader": "Posledná čítačka",
        "neverUsed": "Zatiaľ nepoužité",
        "chooseUser": "Vyberte používateľa",
        "addCredential": "Pridať prístupový údaj",
        "filterByUser": "Filtrovať podľa používateľa",
        "testCredential": "Otestovať pripravenosť",
        "credentialType": "Typ prístupového údaja",
        "allowedActions": "Povolené akcie",
        "filterByReader": "Filtrovať podľa čítačky",
        "effectiveStatus": "Účinný stav",
        "actionTitles": {
          "enable": "Zapnúť prístupový údaj",
          "delete": "Odstrániť prístupový údaj",
          "binding_enable": "Zapnúť väzbu čítačky",
          "binding_disable": "Vypnúť väzbu čítačky",
          "disable": "Vypnúť prístupový údaj",
          "policy": "Upraviť pravidlá autorizácie"
        },
        "title": "Správa prístupových údajov",
        "summaryLabel": "Súhrn prístupových údajov",
        "search": "Hľadať prístupové údaje",
        "userAccess": "Okno prístupu používateľa",
        "hardwareAuthority": "Vlastníctvo hardvéru",
        "identityDetails": "Identita a prístup",
        "attentionOnly": "Iba vyžadujúce pozornosť",
        "fingerprintBinding": "{{reader}} · šablóna {{slot}}",
        "navigationLabel": "Používatelia a prístupové údaje",
        "anyReader": "Ľubovoľná kompatibilná čítačka",
        "filterByTypeStatus": "Filtrovať podľa typu alebo stavu",
        "activity": "Nedávna aktivita a test",
        "expandCredential": "Rozbaliť podrobnosti prístupového údaja",
        "inheritRole": "Dedí oprávnenia roly používateľa",
        "noActivity": "Žiadna nedávna aktivita prístupového údaja.",
        "security": "Bezpečnosť a hardvérová autorita",
        "testing": "Kontroluje sa pripravenosť prístupového údaja...",
        "testFailed": "Test pripravenosti prístupového údaja zlyhal.",
        "empty": "Týmto filtrom nezodpovedajú žiadne prístupové údaje.",
        "actionHelp": {
          "binding_enable": "Zapnúť túto hardvérovú väzbu pre {{name}}.",
          "disable": "Vypnúť {{name}} bez odstránenia jeho aliasov alebo hardvérových väzieb.",
          "delete": "Natrvalo odstrániť {{name}}. Hardvérové väzby sa musia najprv odstrániť.",
          "binding_disable": "Vypnúť túto hardvérovú väzbu bez odstránenia šablóny zariadenia.",
          "enable": "Zapnúť {{name}} a nechať ho riadiť sa aktuálnymi pravidlami prístupu vlastníka.",
          "policy": "Vyberte, ako sa má {{name}} správať po úspešnom naskenovaní. Toto prepísanie má prednosť pred predvolenou hodnotou systému, pokiaľ ho neprepíše väzba špecifická pre čítačku."
        },
        "noAliases": "K tejto identite nie sú prepojené žiadne aliasy.",
        "noBindings": "Nie sú prepojené žiadne väzby hardvérových čítačiek.",
        "chooseUserError": "Vyberte používateľa, ktorý tento prístupový údaj vlastní.",
        "emptyHelp": "Vymažte filtre alebo pridajte prístupový údaj bez PIN.",
        "testNeedsAttention": "Nepripravené: {{status}}. Nevykonala sa žiadna akcia alarmu.",
        "userSummary": "Spolu: {{total}} · štítky: {{tag}} · RFID: {{rfid}} · odtlačky prstov: {{fingerprint}}",
        "testReady": "Pripravené. Tento test nezastrážil, neodstrážil ani neoveril žiadnu akciu.",
        "userSummaryHelp": "PIN kódy zostávajú oddelené. Štítky, údaje RFID a odtlačky prstov sa spravujú centrálne.",
        "subtitle": "Spravujte na jednom mieste identity bez PIN, aliasy, väzby čítačiek, prístup, zápis a nedávnu aktivitu prístupových údajov.",
        "hardwareAuthorityHelp": "RUBISE vlastní logický prístupový údaj a pravidlá prístupu. Čítačka alebo zariadenie ESPHome stále vlastní svoju fyzickú šablónu odtlačku prsta/RFID.",
        "readerBinding": "Väzba čítačky",
        "readerBindings": "Väzby čítačiek",
        "manageUser": "Spravovať prístupové údaje",
        "collapseCredential": "Zbaliť podrobnosti prístupového údaja",
        "aliasBindingSummary": "Aliasy: {{aliases}} · Väzby čítačiek: {{bindings}}",
        "authorization": {
          "behavior": "Správanie",
          "authenticationPolicy": "Pravidlá overenia",
          "directAction": "Priama akcia",
          "addBinding": "Pridať väzbu",
          "scope": "Rozsah udelenia",
          "readerTrust": "Dôvera v čítačku",
          "chooseReader": "Vyberte čítačku",
          "chooseCredential": "Vyberte prístupový údaj",
          "directActionType": "Typ priamej akcie",
          "systemDefaults": "Bezpečné predvolené hodnoty systému",
          "editPolicy": "Pravidlá autorizácie",
          "disarmedAction": "Akcia pri odstráženom alarme",
          "controlSurfaces": "Povolené ovládacie plochy",
          "window": "Okno autorizácie (sekundy)",
          "readerOverrides": "Prepísania prístupových údajov a čítačiek",
          "noOverrides": "Žiadne prepísania čítačiek špecifické pre prístupový údaj.",
          "systemDefaultsHelp": "Použije sa len vtedy, keď správanie nevyberie ani prístupový údaj, ani väzba čítačky."
        },
        "help": {
          "precedenceTitle": "Poradie pravidiel",
          "privacyTitle": "Súkromie a bezpečnosť",
          "trustTitle": "Dôvera v čítačku je strop",
          "title": "Sprievodca autorizáciou prístupových údajov",
          "directActionTitle": "Priame akcie a akcie podľa stavu",
          "ownershipTitle": "Identita a vlastníctvo hardvéru",
          "nextActionTitle": "Jednorazová autorizácia ďalšej akcie",
          "intro": "Správa prístupových údajov je jediné miesto, kde RUBISE priraďuje prístupové údaje bez PIN a určuje, čo môže úspešné predloženie urobiť.",
          "trustBody": "Dôvera obmedzuje maximálnu autoritu, ktorú môže čítačka uplatniť. Sama nikdy nevyberá Len identifikovať, Autorizovať ďalšiu akciu ani Priamu akciu.",
          "precedenceBody": "Najprv vyhráva zapnuté prepísanie prístupového údaja a čítačky, potom predvolená hodnota prístupového údaja, potom predvolená hodnota systému. Zdedené polia pokračujú na ďalšiu úroveň.",
          "ownershipBody": "RUBISE vlastní logickú identitu, aliasy, prístup a autorizáciu. Stránky MQTT, ESPHome a Home Assistant vlastnia iba prenos čítačky alebo fyzickú konfiguráciu hardvéru.",
          "directActionBody": "Priama akcia okamžite použije bežný kanál alarmu. Režim podľa stavu zastráži iba pri odstrážení a pri čakaní, spustení alebo zastrážení požiada o odstrážiť. Pri neznámom stave alarmu nevykoná nič.",
          "nextActionBody": "Autorizovať ďalšiu akciu vytvorí jedno schválenie v pamäti pre nastavené ovládacie plochy a časové okno. Spotrebuje ho prvý zodpovedajúci povolený pokus. Pri opätovnom načítaní sa vymaže a nikdy sa neukladá do záloh.",
          "privacyBody": "Verejné údaje obsahujú iba maskované aliasy a bezpečnú aktivitu. PIN kódy, surové UID, šablóny odtlačkov prstov, tajomstvá a schválenia za behu sa tu nikdy nezobrazujú. Všetky akcie stále vynucujú prístup používateľa, oprávnenia, stav alarmu a kontroly senzorov."
        },
        "enrollmentHelp": "Spustite sprevádzaný zápis, priložte prístupový údaj k vybranej čítačke a sledujte živý odpočet a kroky potvrdenia.",
        "userGroupSummary": "{{count}} prístupových údajov · aktívnych: {{active}}",
        "userGroupSummary_one": "{{count}} prístupový údaj · aktívnych: {{active}}",
        "userGroupSummary_few": "{{count}} prístupové údaje · aktívnych: {{active}}",
        "userGroupAttention": "{{count}} vyžaduje pozornosť",
        "userGroupAttention_one": "{{count}} vyžaduje pozornosť",
        "userGroupAttention_few": "{{count}} vyžadujú pozornosť"
      },
      "profileAuth": {
        "setupRequired": "Vyžaduje sa nastavenie",
        "configured": "Nastavené",
        "allowed": "Povolené",
        "unlink": "Zrušiť prepojenie",
        "password": "Heslo",
        "haUser": "Používateľ Home Assistant",
        "linkHaUser": "Prepojiť používateľa HA",
        "pinLogin": "Prihlásenie PIN",
        "resetPassword": "Resetovať heslo",
        "heading": "Prihlásenie profilu - {{name}}",
        "personalActivation": "Aktivácia osobného telefónu",
        "setupCodeTitle": "Jednorazový kód na nastavenie hesla",
        "noLinks": "Nie sú prepojení žiadni používatelia Home Assistant.",
        "adminApprovalRequired": "Vyžaduje sa schválenie správcom",
        "personalRegistration": "Povoliť registráciu osobného telefónu",
        "setupCodeHelp": "Tento kód sa zobrazí raz a vyprší za 15 minút.",
        "personalRegistrationHelp": "Používateľ môže aktivovať nové osobné telefóny. Existujúce telefóny sa pri vypnutí nezrušia.",
        "haLinkWarning": "Každý, kto sa môže prihlásiť do zdieľaného účtu Home Assistant, môže automaticky pristupovať k tomuto profilu RUBISE zo schváleného osobného zariadenia.",
        "passwordRequired": "Vyžaduje heslo aplikácie. Správcovia sa do aplikácie nemôžu prihlásiť svojím PIN alarmu; resetujte heslo, aby ste im dali jednorazový kód na nastavenie.",
        "open": "Prihlásenie profilu"
      },
      "absence": {
        "open": "Neprítomný…",
        "manage": "Neprítomnosť…",
        "badge": "Neprítomný",
        "badgeUntil": "Neprítomný do {until}",
        "dialogTitle": "{name} je preč",
        "explain": "Označte niekoho ako Neprítomného, kým je preč, napríklad na ceste. Keď neprítomnosť skončí, všetko sa vráti samo.",
        "effectAlerts": "Jeho telefóny nedostávajú upozornenia alarmu.",
        "effectDeparture": "Odchod telefónu ho ignoruje: jeho vlastné pravidlá odchodu sa pozastavia a nikdy neblokujú ani nezdržiavajú zastrážiť pre ostatných.",
        "effectSos": "Upozornenia SOS a nátlaku k nemu stále dorazia, ak je príjemcom SOS.",
        "effectApp": "Stále môže otvoriť aplikáciu, vidieť alarm a používať svoj PIN.",
        "untilDate": "Do dátumu a času",
        "until": "Neprítomný do",
        "untilTurnedOff": "Kým to niekto neukončí",
        "pinHelp": "Na začatie, zmenu alebo ukončenie neprítomnosti je potrebný PIN správcu.",
        "pinRequired": "Zadajte PIN správcu.",
        "untilInvalid": "Vyberte platný dátum a čas.",
        "untilPast": "Koniec musí byť v budúcnosti.",
        "noAdminWarning": "Každý správca by bol neprítomný, takže by nikto nedostával bezpečnostné upozornenia, napríklad o neúspešných pokusoch o PIN.",
        "start": "Označiť ako neprítomného",
        "update": "Uložiť zmeny",
        "end": "Ukončiť neprítomnosť",
        "saveFailed": "Neprítomnosť sa nepodarilo uložiť.",
        "badgeOnHold": "Neprítomný · pozastavené",
        "householdOnHold": "Všetci v domácnosti by potom boli označení ako Neprítomní, takže Neprítomný sa pozastaví: upozornenia alarmu budú dostávať všetci vrátane nich, kým neskončí neprítomnosť jednej osoby. Pre cestu, na ktorú odchádzajú všetci, radšej zastrážte Preč alebo Dovolenka.",
        "householdUncovered": "Všetci v domácnosti by potom boli označení ako Neprítomní a ochrana domácnosti je vypnutá, takže by nikto nevedel, ak alarm zaznie. Pre cestu, na ktorú odchádzajú všetci, radšej zastrážte Preč alebo Dovolenka.",
        "onHoldNow": "Všetci v domácnosti sú označení ako Neprítomní, takže Neprítomný je pozastavený: upozornenia alarmu dostávajú všetci, kým neskončí neprítomnosť jednej osoby.",
        "householdUncoveredNow": "Všetci v domácnosti sú označení ako Neprítomní a ochrana domácnosti je vypnutá: nikto sa nedozvie, ak alarm zaznie.",
        "safeguardTitle": "Neprítomní členovia domácnosti",
        "safeguardExplain": "Neprítomný sa nastavuje vždy len ručne. Ochrana domácnosti: ak sú všetci, ktorí majú v RUBISE telefón alebo cieľ upozornení, označení ako Neprítomní, Neprítomný sa pozastaví a upozornenia alarmu dostávajú naďalej všetci. Zmena vyžaduje PIN správcu.",
        "safeguardOn": "Ochrana domácnosti je zapnutá",
        "safeguardOff": "Ochrana domácnosti je vypnutá",
        "safeguardTurnOn": "Zapnúť ochranu domácnosti",
        "safeguardTurnOff": "Vypnúť ochranu domácnosti",
        "safeguardOffWarning": "Pri vypnutej ochrane znamená označenie všetkých ako Neprítomných, že nikto sa nedozvie, ak alarm zaznie."
      },
      "pinRule": "PIN má 4 až 10 číslic.",
      "guestCannotDisarm": "Hosť môže zastrážiť, ale nie odstrážiť. Ak má prichádzať pri zapnutom alarme, vyberte rolu Používateľ."
    },
    "modes": {
      "title": "Režimy",
      "labels": {
        "disarmed": "Odstrážené",
        "armed_home": "Zastrážené doma",
        "armed_away": "Zastrážené preč",
        "armed_night": "Zastrážené na noc",
        "armed_vacation": "Zastrážené na dovolenku",
        "armed_custom_bypass": "Vlastné vyradenie",
        "triggered": "Alarm spustený",
        "pending": "Čaká",
        "arming": "Zastrážovanie",
        "arming_home": "Zastrážovanie doma",
        "arming_away": "Zastrážovanie preč",
        "sos_triggered": "SOS / Nátlak spustený",
        "sos_cleared": "SOS / Nátlak uzavretý"
      },
      "exitDelay": "Oneskorenie odchodu",
      "entryDelay": "Oneskorenie vstupu",
      "triggerDelay": "Oneskorenie spustenia",
      "enabled": "Režim zapnutý",
      "fields": {
        "modeLabel": "Názov režimu",
        "modeLabelDescription": "Voliteľný vlastný názov zobrazený v paneli a v Inteligentnej karte alarmu. Ak ho necháte prázdny, použije sa preložený predvolený názov pre vybraný jazyk.",
        "triggerType": "Typ spustenia",
        "triggerTypeDescription": "Okamžite spustí alarm hneď. Oneskorenie vstupu vám dá čas na odstrážení skôr, než alarm zaznie.",
        "exitDelaySeconds": "Oneskorenie odchodu (sekundy)",
        "exitDelayDescription": "Čas na odchod, kým sa tento režim zastráži.",
        "entryDelaySeconds": "Čas na odstrážení po spustení zóny s oneskorením vstupu.",
        "triggerTimeoutSeconds": "Trvanie spusteného alarmu (sekundy)",
        "triggerTimeoutDescription": "Ako dlho môže alarm zostať spustený pred automatickým resetom.",
        "autoResetAfterTimeout": "Automatický reset po uplynutí času",
        "autoResetDescription": "Keď je vypnuté, alarm zostane spustený, kým ho neodstrážite.",
        "activeZonesAndDelays": "Aktívne zóny",
        "excludedSensors": "Výnimky senzorov",
        "excludedSensorsDescription": "Jednotlivé senzory vyraďte z tohto režimu len vtedy, keď výber zón nestačí.",
        "delay": "Oneskorenie",
        "delayMinusOne": "Použiť oneskorenie režimu",
        "zoneDelayDescription": "Vyberte, ktoré zóny sú v tomto režime chránené.",
        "useTranslatedDefault": "Použiť preložený predvolený názov"
      },
      "triggerTypes": {
        "instant": "Okamžite",
        "entry": "Oneskorenie vstupu"
      },
      "delays": {
        "title": "Časovanie",
        "edit": "Nastavte čas odchodu, čas vstupu a trvanie alarmu.",
        "exitDelay": "Oneskorenie odchodu",
        "entryDelay": "Oneskorenie vstupu",
        "triggerTimeout": "Trvanie spusteného alarmu",
        "autoReset": "Automatický reset po uplynutí času",
        "summary": "Odchod: {exit} s · Vstup: {entry} s · Trvanie alarmu: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm zostane spustený, kým ho neodstrážite.",
        "untilDisarmed": "Do odstrážené"
      },
      "zoneDelays": {
        "title": "Oneskorenia zón",
        "description": "Nastavte rôzne oneskorenia vstupu pre jednotlivé zóny.",
        "edit": "Upraviť oneskorenia zón",
        "useModeDefault": "Použiť oneskorenie režimu",
        "instant": "Okamžite",
        "custom": "Vlastné oneskorenie",
        "customSeconds": "Vlastné oneskorenie v sekundách",
        "inactive": "Neaktívne",
        "summary": {
          "default": "Používa oneskorenie režimu",
          "instant": "Okamžite",
          "custom": "Vlastné oneskorenie: {seconds} s"
        },
        "validation": {
          "invalid": "Zadajte vlastné oneskorenie v sekundách."
        },
        "sharedSensorHelp": "Ak senzor patrí do viacerých aktívnych zón, každá zóna, ktorá ho obsahuje, mu musí dať rovnaké účinné oneskorenie. Pred uložením režimu tieto oneskorenia zón zosúlaďte."
      },
      "summary": {
        "modes": "Režimy",
        "zonesUsed": "Použité zóny",
        "enabled": "Zapnuté režimy",
        "customDelays": "Vlastné oneskorenia",
        "exceptions": "Výnimky senzorov",
        "label": "Súhrn konfigurácie režimu"
      },
      "sections": {
        "timing": "Časovanie",
        "protection": "Ochrana",
        "zoneDelays": "Oneskorenia zón",
        "identity": "Identita režimu",
        "exceptions": "Výnimky senzorov",
        "impact": "Dopad konfigurácie",
        "identityHelp": "Nastavte zobrazovaný názov a vyberte, či aktivita chráneného senzora spustí alarm okamžite, alebo spustí oneskorenie vstupu.",
        "impactHelp": "Tieto údaje popisujú potenciálne chránené senzory podľa aktuálnej konfigurácie. Skutočná dostupnosť a stav alarmu sa vyhodnotia pri použití režimu.",
        "notifications": "Upozornenia alarmu",
        "notificationsHelp": "Vyberte závažnosť použitú pri spustení tohto režimu a pri neskorších pripomenutiach, že alarm stále trvá. Oneskorenie vstupu a nesúvisiace upozornenia si ponechávajú vlastné pravidlá."
      },
      "card": {
        "emptyZone": "Prázdna zóna",
        "sensorCount": "{{count}} senzorov",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "exceptionCount": "{{count}} výnimiek",
        "exceptionCount_one": "{{count}} výnimka",
        "exceptionCount_few": "{{count}} výnimky",
        "zoneCount": "{{count}} aktívnych zón",
        "zoneCount_one": "{{count}} aktívna zóna",
        "zoneCount_few": "{{count}} aktívne zóny",
        "customDelayCount": "{{count}} vlastných oneskorení",
        "customDelayCount_one": "{{count}} vlastné oneskorenie",
        "customDelayCount_few": "{{count}} vlastné oneskorenia",
        "noProtectedZones": "Žiadne chránené zóny",
        "activeExceptions": "Výnimky v aktívnych zónach",
        "includesUnassigned": "Zahŕňa nepriradené senzory",
        "potentiallyProtected": "Potenciálne chránené senzory",
        "noSensorsConfigured": "Pre výnimky špecifické pre režim nie sú k dispozícii žiadne senzory.",
        "redundantException": "Momentálne nie je v aktívnej zóne; ponechané pre budúcu konfiguráciu",
        "alwaysOnSensor": "V zóne Vždy aktívna; vždy aktívne",
        "activateZoneForDelay": "Pred nastavením oneskorenia pre konkrétnu zónu aktivujte zónu v časti Ochrana.",
        "noZonesConfigured": "Zatiaľ nie sú nastavené žiadne chránené zóny. Pred použitím tohto režimu vytvorte zóny.",
        "noProtectedZonesHelp": "Tento režim momentálne nemá žiadne aktívne chránené zóny. Dá sa zastrážiť, ale bežné zónové senzory ho nespustia.",
        "unassignedWarning": "Nepriradené senzory sú zahrnuté. Nové alebo neusporiadané senzory môžu tento režim ovplyvniť, kým ich nepriradíte do bežnej zóny."
      },
      "expand": "Rozbaliť podrobnosti režimu",
      "collapse": "Zbaliť podrobnosti režimu",
      "subtitle": "Porovnajte a nastavte, ako každý zastrážený režim chráni zóny, rieši časovanie a vyraďuje jednotlivé senzory.",
      "notificationSeverity": {
        "options": {
          "info": "Informácia",
          "warning": "Varovanie",
          "critical": "Kritická",
          "emergency": "Núdzová",
          "device_default": "Použiť predvolené nastavenie zariadenia na upozornenia"
        },
        "cardSummary": "Upozornenia: {{severity}}",
        "label": "Závažnosť upozornení alarmu",
        "help": {
          "info": "Používa nastavené správanie Informácie každého cieľa.",
          "warning": "Používa nastavené správanie Varovania každého cieľa.",
          "device_default": "Každý cieľ používa vlastný predvolený režim upozornení, kým ho Editor správ explicitne neprepíše.",
          "emergency": "Používa nastavené správanie Núdzovej úrovne každého cieľa. Môže použiť najsilnejší nastavený spôsob doručenia.",
          "critical": "Používa nastavené správanie Kritickej úrovne každého cieľa. Pred použitím skontrolujte nastavenia zvuku a vynútenia hlasitosti."
        },
        "description": "Platí pre upozornenia Alarm spustený a pripomenutia, že alarm stále trvá, pri incidentoch začatých v tomto režime. Explicitné správanie doručenia v Editore správ má prednosť."
      },
      "sharedZones": "Spoločné pre zóny",
      "openSensors": {
        "title": "Otvorené dvere a okná",
        "description": "Čo RUBISE urobí, keď je pri zastrážení otvorený dverný, okenný alebo iný kontakt. Pohybové senzory sa nekontrolujú.",
        "promptLabel": "Pri zastrážení z Inteligentnej karty alarmu",
        "prompt": {
          "confirm": "Požiadať o potvrdenie",
          "confirmHelp": "Zobrazí otvorené senzory a zastráži až po výbere možnosti Zastrážiť aj tak.",
          "warn": "Zastrážiť a upozorniť",
          "warnHelp": "Zastráži okamžite a ukáže, ktoré senzory sú otvorené."
        },
        "armedLabel": "Ak je senzor pri zastrážení alarmu stále otvorený",
        "armed": {
          "bypass": "Vyradiť, kým sa nezatvorí",
          "bypassHelp": "Alarm sa zastráži, odošle upozornenie Zastrážené s otvorenými senzormi a tento senzor ignoruje, kým sa nezatvorí. Potom chráni normálne.",
          "violation": "Považovať za otvorenie",
          "violationHelp": "Otvorený vstupný senzor spustí oneskorenie vstupu a otvorený okamžitý senzor spustí alarm, akoby sa práve otvoril."
        },
        "unattendedNote": "Plány, odchod telefónu, MQTT, NFC štítky a HomeKit alebo Google sa nemôžu pýtať, preto zastrážia a upozornia. Rovnako zastrážia a upozornia aj widgety aplikácie a tlačidlá upozornení.",
        "allowedTitle": "Povolené otvorené",
        "allowedDescription": "Kontakty, ktoré môžu v tomto režime zostať otvorené, napríklad dvere spálne v noci. Nikdy sa nehlásia a kým sú otvorené, zostávajú vyradené, kým sa nezatvoria.",
        "notProtectedInMode": "v tomto režime nechránené",
        "noContacts": "Nie sú nastavené žiadne dverné, okenné ani kontaktné senzory."
      }
    },
    "zones": {
      "title": "Zóny",
      "addZone": "Pridať zónu",
      "editZone": "Upraviť zónu",
      "noZones": "Nie sú nastavené žiadne zóny",
      "zoneName": "Názov zóny",
      "zoneNameRequired": "Názov zóny je povinný",
      "options": {
        "title": "Správanie zóny"
      },
      "alwaysOn": {
        "label": "Vždy aktívna (24 hodín)",
        "help": "Senzory v tejto zóne spustia alarm okamžite v každom stave, vrátane Odstrážené a počas oneskorenia odchodu alebo vstupu. Žiadny režim ich nemôže vypnúť. Použite ju pre senzory plynu, vody alebo sabotáže, ktoré musia spustiť sirénu.",
        "warning": "Alarm, sirény a Reakcie alarmu sa spustia dňom aj nocou, aj keď ste doma a alarm je odstrážený. Pridávajte len senzory, ktoré musia vždy spustiť alarm.",
        "badge": "Vždy aktívna",
        "impact": "Okamžite v každom stave, vrátane Odstrážené"
      },
      "confirmation": {
        "label": "Vyžaduje druhý senzor",
        "help": "Jediný senzor alarm nespustí. V rámci časového okna musí zareagovať aj iný senzor v tejto zóne. Znižuje počet falošných poplachov z jedného chybného alebo príliš citlivého senzora.",
        "notWithAlwaysOn": "Nie je dostupné pre zónu Vždy aktívna, ktorá spúšťa okamžite.",
        "window": "Časové okno potvrdenia",
        "note": "Jedno samostatné spustenie sa len zaznamená v histórii. Jediný dverný kontakt v tejto zóne alarm sám nespustí.",
        "needsTwo": "Potvrdenie dvoma senzormi vyžaduje v zóne aspoň dva senzory.",
        "windowRange": "Časové okno potvrdenia musí byť 10 až 600 sekúnd.",
        "badge": "Druhý senzor do {seconds} s"
      },
      "deleteZone": "Odstrániť zónu",
      "sensorsInZone": "Senzory v tejto zóne",
      "noSensorsDiscovered": "Zatiaľ neboli nájdené žiadne senzory",
      "assignedSensors": "Priradené senzory",
      "sensorCount": "{{count}} senzorov",
      "sensorCount_one": "{{count}} senzor",
      "sensorCount_few": "{{count}} senzory",
      "unassignedDescription": "{{count}} senzorov mimo zóny",
      "unassignedDescription_one": "{{count}} senzor mimo zóny",
      "unassignedDescription_few": "{{count}} senzory mimo zóny",
      "builtin": {
        "entrance": "Vstup",
        "perimeter": "Obvod",
        "interior": "Interiér",
        "unassigned": "Nepriradené"
      },
      "summary": {
        "zones": "Zóny",
        "empty": "Prázdne zóny",
        "assigned": "Priradené senzory",
        "unassigned": "Nepriradené senzory",
        "label": "Súhrn konfigurácie zón"
      },
      "instant": "Okamžite",
      "modeImpact": "Dopad na režimy",
      "entryDelay": "Oneskorenie vstupu",
      "deleteDialog": {
        "title": "Odstrániť zónu",
        "confirm": "Odstrániť zónu",
        "delays": "Odkazy na vlastné oneskorenia",
        "sensors": "Senzory bez inej zóny sa stanú nepriradenými",
        "modes": "Zapnuté režimy používajú túto zónu",
        "question": "Odstrániť {{zone}}? Pred pokračovaním skontrolujte dopad.",
        "result": "Samotné senzory zostanú zachované. Senzor sa stane nepriradeným, len ak nepatrí do žiadnej inej bežnej zóny. Režimy alarmu a nastavenia časovania sa inak nemenia."
      },
      "reviewModes": "Skontrolovať režimy",
      "customDelay": "Vlastné: {{seconds}} s",
      "zoneIdentity": "Identita zóny",
      "manageSensors": "Spravovať senzory",
      "assignSensors": "Priradiť senzory",
      "modeCount": "{{count}} aktívnych režimov",
      "modeCount_one": "{{count}} aktívny režim",
      "modeCount_few": "{{count}} aktívne režimy",
      "notUsedByModesShort": "Nepoužíva sa v režimoch",
      "noSensors": "Nie sú priradené žiadne senzory",
      "expand": "Rozbaliť podrobnosti zóny",
      "entryDelayCount": "{{count}} s oneskorením vstupu",
      "entryDelayCount_one": "{{count}} s oneskorením vstupu",
      "entryDelayCount_few": "{{count}} s oneskorením vstupu",
      "collapse": "Zbaliť podrobnosti zóny",
      "emptyState": {
        "title": "Vytvorte svoju prvú chránenú zónu",
        "body": "Zóny zoskupujú senzory do oblastí, ktoré môžu zastrážené režimy chrániť. Pridajte zónu a potom priraďte nájdené senzory."
      },
      "unassignedEmpty": "Všetky nájdené senzory sú priradené",
      "notUsedByModes": "Túto zónu nepoužíva žiadny zapnutý režim zastrážení.",
      "unassignedHelp": "Nové zatiaľ nepriradené senzory sa zobrazia tu.",
      "emptyZoneHelp": "Priraďte senzory teraz alebo nechajte túto zónu pripravenú pre budúce zariadenia.",
      "modeImpactHelp": "Zmena členstva v zóne ovplyvní každý zapnutý režim, ktorý túto zónu chráni.",
      "sensorPickerHelp": "Vyberte senzory chránené touto zónou. Senzor môže patriť do viac ako jednej bežnej zóny.",
      "subtitle": "Usporiadajte senzory alarmu do prehľadných chránených oblastí a skontrolujte, ako sa každá zóna zúčastňuje zastrážených režimov.",
      "membershipWarning": "Zmena členstva ovplyvní zapnuté režimy, ktoré túto zónu používajú: {{count}}. Po uložení skontrolujte ich ochranu.",
      "membershipWarning_one": "Zmena členstva ovplyvní zapnutý režim, ktorý túto zónu používa: {{count}}. Po uložení skontrolujte jeho ochranu.",
      "membershipWarning_few": "Zmena členstva ovplyvní zapnuté režimy, ktoré túto zónu používajú: {{count}}. Po uložení skontrolujte ich ochranu.",
      "unassignedWarning": "Tieto senzory nemajú zónu, preto sa počítajú v každom režime zastrážania. Vyberte zónu pre každý z nich.",
      "overlapReview": {
        "back": "Späť",
        "memberships": "Zóny: {{zones}}",
        "confirm": "Potvrdiť zdieľané členstvo",
        "delayConflictTitle": "Pred uložením zosúlaďte oneskorenia zón",
        "title": "Potvrďte zdieľané členstvo senzora",
        "modes": "Potenciálne ovplyvnené režimy: {{modes}}",
        "delayConflict": "Senzor {{sensor}} má v režime {{mode}} protichodné účinné oneskorenia: {{zones}}.",
        "body": "Tieto senzory už patria do inej bežnej zóny. Pred uložením skontrolujte zdieľanú ochranu.",
        "warning": "Aktivácia akejkoľvek zóny, ktorá obsahuje zdieľaný senzor, chráni tento fyzický senzor. Jedna udalosť sa vyhodnotí iba raz."
      },
      "alsoBelongsTo": "Patrí aj do: {{zones}}",
      "chooseZone": "Vyberte zónu",
      "elsewhere": {
        "updated": "Táto zóna bola práve zmenená inde. Tieto zmeny sa teraz zobrazujú aj tu.",
        "conflict": "Toto bolo tiež zmenené inde: {{changes}}. Uložením zachováte svoju verziu.",
        "deleted": "Táto zóna bola odstránená inde. Pokračujte zatvorením tohto okna."
      },
      "alertOnlyMember": "Teraz iba upozornenia: pošle oznámenie, ale nespustí alarm. Začiarknutím ho presuniete do tejto zóny.",
      "zoneNameTaken": "Zóna s názvom „{{name}}“ už existuje. Zvoľte iný názov."
    },
    "sensorTypes": {
      "door": "Dvere",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Pohyb (PIR)",
      "motion": "Pohyb",
      "rf": "RF signál",
      "remote": "Diaľkový ovládač / tlačidlo",
      "vibration": "Vibrácie",
      "smoke": "Dym",
      "co": "Oxid uhoľnatý",
      "water": "Voda",
      "unknown": "Neznáme",
      "camera": "Kamera",
      "garage_door": "Garážové dvere",
      "garage": "Garážové dvere",
      "opening": "Otvor",
      "laser": "Laserový lúč",
      "glass_break": "Rozbitie skla",
      "tamper": "Sabotáž",
      "gas": "Plyn",
      "moisture": "Únik vody",
      "leak": "Únik vody",
      "occupancy": "Obsadenosť",
      "presence": "Prítomnosť",
      "heat": "Teplo",
      "sound": "Zvuk",
      "safety": "Bezpečnosť"
    },
    "sensors": {
      "title": "Senzory",
      "managed": "Spravované senzory",
      "unmanaged": "Nespravované senzory",
      "integratedRfBridge": "Senzory integrovaného RF Bridge",
      "externalRfBridge": "Kompatibilné senzory externého RF Bridge",
      "external": "Externé senzory",
      "custom": "Vlastné senzory",
      "externalEventNormalization": "Normalizácia externých udalostí",
      "addSensor": "Pridať senzor",
      "promoteToManaged": "Povýšiť na spravovaný",
      "resetStats": "Resetovať štatistiky",
      "clearHistory": "Vymazať históriu",
      "inject": "Vložiť",
      "reportStatistics": "Nahlásiť štatistiky",
      "noCustomSensors": "Zatiaľ žiadne vlastné senzory - pridajte jeden nižšie, alebo sa tu zobrazia po povýšení.",
      "unmanagedDescription": "{{count}} má históriu aktivity, ale nemá spravovaný záznam",
      "unmanagedDescription_one": "{{count}} má históriu aktivity, ale nemá spravovaný záznam",
      "unmanagedDescription_few": "{{count}} majú históriu aktivity, ale nemajú spravovaný záznam",
      "unmanagedHelp": "má históriu aktivity, ale nemá spravovaný záznam",
      "unmanagedBadge": "Nespravované",
      "lastSeen": "Naposledy videné",
      "origins": {
        "integratedRfBridge": "Interný RF Bridge",
        "externalRfBridge": "Externý RF Bridge (kompatibilita)",
        "external": "Externé"
      },
      "fields": {
        "sensorId": "ID senzora",
        "sensorIdHelp": "Iba malé písmená, číslice a podčiarkovníky",
        "sensorName": "Názov senzora",
        "displayName": "Zobrazovaný názov",
        "stateOverride": "Prepísanie stavu (voliteľné)",
        "stateOverrideHelp": "napr. „open“ - nechajte prázdne pre automatické zistenie",
        "alarmStateOverride": "Prepísanie stavu alarmu (voliteľné)",
        "alarmStateOverrideHelp": "Ak necháte pole prázdne, použije sa aktuálny stav alarmu",
        "removeFromZones": "Odstrániť zo zón",
        "removeFromZonesHelp": "Odstrániť tento senzor zo všetkých nastavených zón alarmu.",
        "removeFromHeatmap": "Odstrániť z tepelnej mapy",
        "removeFromHeatmapHelp": "Skryť tento senzor v tepelnej mape, pričom sa zachová bežná história aktivity.",
        "clearHistoryHelp": "Natrvalo odstrániť históriu aktivity a údaje tepelnej mapy a štatistík tohto senzora.",
        "eventType": "Typ udalosti",
        "maps": "Mapuje",
        "label": "Označenie",
        "haEventType": "Typ udalosti HA",
        "mqttPerSensorTopic": "Topic stavu pre jednotlivý senzor",
        "mqttGenericSensorEvent": "Všeobecný topic MQTT sensor_event",
        "mqttGenericSensorEventHelp": "Tento senzor počúva cez zdieľaný topic MQTT sensor_event. Payload musí obsahovať ID tohto senzora.",
        "activeOpenPayloads": "Payloady aktívny/otvorený",
        "inactiveClosedPayloads": "Payloady neaktívny/zatvorený",
        "binarySensorEntityHelp": "V tejto verzii sa ako vstupy alarmu podporujú iba entity binary_sensor.",
        "sensorType": "Typ senzora"
      },
      "bindings": {
        "entityBindings": "Väzby entít",
        "noBindings": "Žiadne väzby - senzor prijíma iba udalosti RF",
        "addBinding": "Pridať väzbu",
        "addEntityBinding": "Pridať väzbu entity",
        "entityBinding": "Väzba entity",
        "rfBridgeEvent": "Udalosť RF Bridge",
        "manualOnly": "Len ručne",
        "entityId": "ID entity",
        "activeStates": "Aktívne stavy (oddelené čiarkou)",
        "activeStatesHelp": "Predvolené: „on“",
        "kinds": {
          "ha_entity_state": "Väzba entity",
          "rf_bridge_event": "Udalosť RF Bridge",
          "manual": "Len ručne",
          "mqtt_state": "Topic stavu MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Topic stavu MQTT",
        "enableBinding": "Zapnúť väzbu",
        "mqttHelp": "Väzby MQTT prevádzajú existujúce správy zariadení MQTT na udalosti senzorov Home Alarm.",
        "topic": "Topic",
        "topicHelp": "Zástupné znaky nie sú vo verzii 1.1 podporované.",
        "payloadFormatText": "Textový payload",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignorovať retained správy",
        "ignoreRetainedHelp": "Odporúčané. Retained správy MQTT by zvyčajne nemali spúšťať alarmy.",
        "retainedCanTriggerAlarm": "Retained správy môžu spustiť alarm",
        "retainedCanTriggerAlarmHelp": "Zapnite to, len ak rozumiete riziku opätovne prehrávaných retained stavov.",
        "openPayloads": "Payloady otvorené",
        "closedPayloads": "Payloady zatvorené",
        "activePayloads": "Payloady aktívne",
        "inactivePayloads": "Payloady neaktívne",
        "wetPayloads": "Payloady mokré",
        "dryPayloads": "Payloady suché",
        "detectedPayloads": "Payloady zistené",
        "clearPayloads": "Payloady v pokoji",
        "jsonSensorIdPath": "Cesta k ID senzora v JSON",
        "jsonSensorIdPathHelp": "Bodková cesta používaná pre zdieľané topicy, napríklad payload.id",
        "jsonStatePath": "Cesta k stavu v JSON",
        "jsonStatePathHelp": "Vyžaduje sa v režime JSON, napríklad state alebo payload.state",
        "jsonEventPath": "Cesta k udalosti v JSON",
        "jsonEventPathHelp": "Voliteľné. Ak je prítomná, prepíše odvodenú udalosť.",
        "jsonNamePath": "Cesta k názvu v JSON",
        "jsonNamePathHelp": "Voliteľné prepísanie zobrazovaného názvu iba pre históriu/protokolovanie.",
        "matchSensorId": "Zhodovať ID senzora",
        "matchSensorIdHelp": "Odporúčané pre zdieľané topicy JSON, aby jeden topic mohol napájať viacero spravovaných senzorov.",
        "retainedWarning": "Nepovoľujte, aby retained správy spúšťali alarmy, pokiaľ výslovne nechcete, aby retained stav prehrávaný znova vstupoval do kanála alarmu.",
        "validation": {
          "entityIdRequired": "ID entity je povinné",
          "topicRequired": "Topic je povinný",
          "wildcardsNotSupported": "Zástupné znaky MQTT tu zatiaľ nie sú podporované",
          "invalidQos": "QoS musí byť 0, 1 alebo 2",
          "payloadMappingRequired": "Pre textový režim pridajte aspoň jedno mapovanie payloadu",
          "jsonStatePathRequired": "Cesta k stavu v JSON je povinná",
          "payloadMappingOverlap": "Rovnaká normalizovaná hodnota nemôže znamenať aktívny aj neaktívny stav: {{values}}",
          "invalidNumber": "Zadajte celé číslo od 0 do {{max}}."
        },
        "editBinding": "Upraviť väzbu",
        "normalization": "Normalizácia payloadu",
        "trimWhitespace": "Orezať okolité medzery",
        "trimWhitespaceHelp": "Pred porovnaním odstráni medzery, tabulátory a konce riadkov.",
        "normalizeLineEndings": "Normalizovať konce riadkov",
        "normalizeLineEndingsHelp": "Zaobchádza s koncami riadkov Windows a Unix rovnako.",
        "caseSensitive": "Rozlišovať veľkosť písmen",
        "caseSensitiveHelp": "Keď je zapnuté, ON a on sú rôzne payloady.",
        "stripSurroundingQuotes": "Odstrániť okolité zodpovedajúce úvodzovky",
        "stripSurroundingQuotesHelp": "Pokročilá možnosť kompatibility pre zariadenia, ktoré obsahujú doslovné úvodzovky.",
        "unknownPayloadPolicy": "Správanie pri neznámom payloade",
        "rejectKeepState": "Odmietnuť a ponechať aktuálny stav senzora",
        "removeKeepsSensor": "Odstránenie väzby zachová spravovaný senzor a rezervuje jeho ID. Na odstránenie senzora a uvoľnenie jeho ID použite Odstrániť senzor.",
        "autoClearSeconds": "Návrat do pokoja po (sekundách)",
        "burstAndHealth": "Opakovania a dohľad",
        "retriggerSeconds": "Okno opakovaní (sekundy)",
        "supervisionHours": "Nahlásiť chýbanie po (hodinách)",
        "presetHealth": "Nastavil to aj sprievodca nastavením: {{fields}}.",
        "supervisionHoursHelp": "Označí senzor ako nemý a upozorní, keď nič neprišlo po túto dobu. 0 alebo prázdne hodnotu vypne.",
        "autoClearSecondsHelp": "Pre senzory, ktoré hlásia iba pri spustení: po tomto čase sa vrátia do pokoja. Ignoruje sa, ak senzor hlási vlastnú hodnotu pokoja.",
        "retriggerSecondsHelp": "Opakovania rovnakej aktívnej správy v tomto okne sa počítajú ako jedna udalosť. Užitočné pre RF senzory, ktoré odosielajú svoj kód viackrát.",
        "entityMissing": "Home Assistant nemá entitu s názvom {{entity}}. Skontrolujte, či je napísaná správne. Kým nebude existovať, tento senzor nič nechráni."
      },
      "dialogs": {
        "injectEvent": "Vložiť udalosť",
        "injectHelp": "Ručne vloží udalosť senzora do kanála alarmu, akoby sa senzor spustil.",
        "resetStatsHelp": "Tým sa vynulujú analytické údaje senzora {{name}}. História aktivity zostane zachovaná a prehľadávateľná.",
        "clearHistoryWarning": "Tým sa natrvalo odstránia všetky záznamy aktivity tohto senzora za všetky dátumy. Nedá sa to vrátiť späť. Štatistiky sa tiež vynulujú.",
        "clearHistoryCannotUndo": "Tým sa natrvalo odstránia všetky záznamy aktivity tohto senzora za všetky dátumy. Nedá sa to vrátiť späť.",
        "typeSensorNameToConfirm": "Na potvrdenie napíšte názov senzora",
        "deleteSensor": "Odstrániť senzor",
        "deleteWarning": "Odstráni spravovaný záznam senzora {{name}}. História aktivity sa zachová, pokiaľ ju nižšie výslovne nevymažete."
      },
      "actions": {
        "injecting": "Vkladá sa...",
        "clearAllHistory": "Vymazať celú históriu",
        "addMqttSensor": "Pridať senzor MQTT",
        "addCustomSensor": "Pridať vlastný senzor",
        "addHaEntitySensor": "Pridať senzor entity HA",
        "addFromDevices": "Pridať zo Zariadení",
        "openRfBridge": "Otvoriť RF Bridge",
        "promoteToMqtt": "Povýšiť na MQTT",
        "promoteToCustom": "Povýšiť na vlastný",
        "promoteToHaEntity": "Povýšiť na entitu HA",
        "configureMqttBinding": "Nastaviť väzbu MQTT",
        "configureEntityBinding": "Nastaviť väzbu entity",
        "injectAccepted": "Udalosť senzora bola prijatá na spracovanie."
      },
      "validation": {
        "sensorIdRequired": "ID senzora je povinné",
        "sensorIdFormat": "ID musí obsahovať malé písmená, číslice alebo podčiarkovníky",
        "sensorNameRequired": "Názov senzora je povinný",
        "sensorIdExists": "Senzor s týmto ID už existuje",
        "injectFailed": "Vloženie zlyhalo",
        "nameDoesNotMatch": "Názov sa nezhoduje - na potvrdenie napíšte názov senzora presne",
        "nameDoesNotMatchClearHistory": "Názov sa nezhoduje - na vymazanie histórie napíšte názov senzora presne",
        "labelRequired": "Označenie je povinné",
        "eventTypeRequired": "Typ udalosti je povinný",
        "sensorIdMappingRequired": "Mapovanie poľa sensor_id je povinné - systém musí senzor identifikovať",
        "binarySensorRequired": "Pre vstupy alarmu použite entitu binary_sensor"
      },
      "externalEventHelp": "Namapujte vlastné typy udalostí HA do kanála alarmu určením, ktoré polia prichádzajúcej udalosti zodpovedajú sensor_id, názvu, typu a stavu. Nenamapované polia používajú bezpečné záložné hodnoty.",
      "noExternalEventSources": "Nie sú nastavené žiadne externé zdroje udalostí.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifikuje senzor",
          "sensorName": "Prázdne pole použije ID senzora",
          "state": "Napríklad motion alebo open; môže byť prázdne",
          "time": "Prázdne pole použije aktuálny čas",
          "unused": "Uloží sa s udalosťou, ale alarm to nepoužíva"
        },
        "add": "Pridať externý zdroj udalostí",
        "edit": "Upraviť externý zdroj udalostí"
      },
      "sections": {
        "integratedRfBridge": "Senzory integrovaného RF Bridge",
        "integratedRfBridgeDesc": "Senzory patriace do párovania a importu integrovaného RF Bridge.",
        "mqtt": "Senzory MQTT",
        "mqttDesc": "Senzory riadené všeobecnými payloadmi MQTT sensor_event alebo väzbami na topic stavu jednotlivých senzorov MQTT.",
        "haEntity": "Senzory entít HA",
        "haEntityDesc": "Entity Home Assistant binary_sensor viazané ako vstupy alarmu.",
        "custom": "Vlastné senzory",
        "customDesc": "Ručné, zástupné, testovacie alebo externé integračné senzory, ktoré nepatria do vyhradeného správcu zdroja.",
        "unmanaged": "Nespravované senzory",
        "unmanagedDesc": "Senzory s históriou aktivity, ale bez spravovaného záznamu.",
        "externalNormalization": "Normalizácia externých udalostí",
        "externalNormalizationDesc": "Namapujte vlastné typy udalostí Home Assistant do kanála alarmu určením, ktoré polia prichádzajúcej udalosti zodpovedajú ID senzora, názvu, typu, stavu a udalosti."
      },
      "empty": {
        "noRfBridgeSensors": "Žiadne senzory integrovaného RF Bridge. Spárujte alebo importujte senzory na karte RF Bridge.",
        "noMqttSensors": "Zatiaľ žiadne senzory MQTT.",
        "noHaEntitySensors": "Žiadne senzory entít HA. Pridajte jeden cez Zariadenia -> Vstupy alarmu.",
        "noCustomSensors": "Zatiaľ žiadne vlastné senzory."
      },
      "warnings": {
        "rfBridgeDisabled": "Integrovaný RF Bridge je vypnutý. Existujúce RF senzory zostávajú dostupné pre históriu, zóny a nastavenia, ale živý príjem RF je vypnutý.",
        "mqttDisabled": "MQTT Bridge je vypnutý. Existujúce senzory MQTT sú uložené, ale nebudú dostávať aktualizácie MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Všeobecný zdroj MQTT sensor_event",
        "entity": "Entita",
        "rfBridgeBinding": "Väzba RF Bridge",
        "sourceHint": "Zdroj",
        "format": "Formát"
      },
      "badges": {
        "haEntityExposed": "Entita HA je sprístupnená",
        "internalOnly": "Len interne"
      },
      "delete": {
        "title": "Odstrániť senzor",
        "description": "Natrvalo odstrániť {{name}} ({{id}}) a všetky jeho aktívne väzby.",
        "dependencies": "Dotknutá aktívna konfigurácia",
        "bindingsRemoved": "Počet väzieb, ktoré sa odstránia: {{count}}.",
        "bindingsRemoved_one": "Počet väzieb, ktoré sa odstránia: {{count}}.",
        "bindingsRemoved_few": "Počet väzieb, ktoré sa odstránia: {{count}}.",
        "membershipsRemoved": "Počet členstiev v zónach alebo režimoch, ktoré sa odstránia: {{count}}.",
        "membershipsRemoved_one": "Počet členstiev v zónach alebo režimoch, ktoré sa odstránia: {{count}}.",
        "membershipsRemoved_few": "Počet členstiev v zónach alebo režimoch, ktoré sa odstránia: {{count}}.",
        "rulesDisabled": "Počet pravidiel Upozornení senzorov alebo receptov, ktoré sa vypnú: {{count}}.",
        "rulesDisabled_one": "Počet pravidiel Upozornení senzorov alebo receptov, ktoré sa vypnú: {{count}}.",
        "rulesDisabled_few": "Počet pravidiel Upozornení senzorov alebo receptov, ktoré sa vypnú: {{count}}.",
        "historyPreserved": "História aktivity a analytika zostanú čitateľné.",
        "releaseId": "ID senzora {{id}} bude ihneď k dispozícii na opätovné použitie.",
        "confirm": "Odstrániť senzor",
        "success": "{{name}} bol odstránený. ID {{id}} je teraz k dispozícii.",
        "failed": "Senzor sa nepodarilo odstrániť.",
        "instanceMismatch": "Tento senzor sa po otvorení dialógu zmenil. Pred odstránením obnovte stránku.",
        "idNowAvailable": "ID {{id}} je teraz k dispozícii."
      },
      "help": {
        "openAria": "Otvoriť Pomocníka k senzorom",
        "links": {
          "custom": "Ako fungujú vlastné senzory",
          "ha": "Ako fungujú senzory entít Home Assistant",
          "rf": "Ako funguje vlastníctvo RF senzorov",
          "mqtt": "Ako fungujú väzby senzorov MQTT",
          "unmanaged": "Skontrolovať zdroje nespravovanej aktivity",
          "externalEvents": "Ako funguje normalizácia externých udalostí"
        },
        "panelDescription": "Spravujte identitu senzorov, väzby zdrojov, účasť v alarme a diagnostiku naprieč RF, MQTT, Home Assistant a vlastnými integráciami."
      },
      "modern": {
        "filters": {
          "all": "Všetky",
          "custom": "Vlastné",
          "unmanaged": "Nespravované",
          "event_mappings": "Mapovania udalostí",
          "source": "Filtrovať podľa zdroja",
          "status": "Filtrovať podľa stavu",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zóna",
          "origin": "Pôvod",
          "policy": "Pravidlo",
          "bindings": "Väzby",
          "currentState": "Aktuálny stav",
          "bindingHealth": "Stav väzby",
          "activeModes": "Aktívne v režimoch",
          "sourceBinding": "Zdroj a väzba",
          "zoneModes": "Dopad na zóny a režimy",
          "identity": "Identita a účasť",
          "normalPolicy": "Bežná účasť v alarme",
          "participation": "Účasť v alarme"
        },
        "title": "Senzory",
        "summary": {
          "enabled": "Zapnuté",
          "disabled": "Vypnuté",
          "unassigned": "Nepriradené",
          "alertOnly": "Len upozornenia",
          "label": "Súhrn senzorov",
          "attention": "Vyžadujú pozornosť",
          "total": "Spravované senzory"
        },
        "status": {
          "enabled": "Zapnuté",
          "disabled": "Vypnuté",
          "alert_only": "Len upozornenia",
          "unassigned": "Nepriradené",
          "all": "Všetky stavy",
          "needs_attention": "Vyžadujú pozornosť"
        },
        "actions": {
          "configure": "Nastaviť",
          "openRf": "Otvoriť RF Bridge",
          "openMqtt": "Otvoriť správcu MQTT",
          "openZones": "Otvoriť zóny",
          "openModes": "Otvoriť režimy",
          "addMapping": "Pridať mapovanie",
          "openAlerts": "Otvoriť upozornenia senzorov",
          "more": "Ďalšie akcie senzora",
          "expand": "Rozbaliť podrobnosti senzora",
          "collapse": "Zbaliť podrobnosti senzora",
          "splitCameraChannel": "Oddeliť senzor",
          "channelSplit": "Detekcia bola presunutá do vlastného senzora. Jeho zónu priraďte v Zónach."
        },
        "addSensor": "Pridať senzor",
        "badges": {
          "alertOnly": "Len upozornenia",
          "unassigned": "Nepriradené"
        },
        "groups": {
          "count": "{{count}} položiek",
          "count_one": "{{count}} položka",
          "count_few": "{{count}} položky",
          "mqtt": {
            "title": "Senzory MQTT",
            "description": "Senzory riadené všeobecnými udalosťami MQTT alebo väzbami na topic stavu."
          },
          "custom": {
            "title": "Vlastné senzory",
            "description": "Ručné senzory a senzory externých integrácií spravované priamo v RUBISE."
          },
          "unmanaged": {
            "title": "Nespravované senzory",
            "description": "Záznamy aktivity, ktoré zatiaľ nemajú identitu spravovaného senzora."
          },
          "attention": "{{count}} vyžaduje pozornosť",
          "attention_one": "{{count}} vyžaduje pozornosť",
          "attention_few": "{{count}} vyžadujú pozornosť",
          "ha_entity": {
            "title": "Senzory entít Home Assistant",
            "description": "Entity Home Assistant viazané ako vstupy alarmu."
          },
          "integrated_rf_bridge": {
            "title": "Senzory integrovaného RF Bridge",
            "description": "Spárované senzory patriace integrovanému RF Bridge."
          },
          "event_mappings": {
            "title": "Normalizácia externých udalostí",
            "description": "Mapovania, ktoré prekladajú vlastné udalosti Home Assistant na normalizovanú aktivitu senzorov."
          },
          "camera": {
            "title": "Senzory kamier",
            "description": "Detekcie kamier spravované cez centrálny kanál senzorov."
          }
        },
        "addFromHa": "Pridať z Home Assistant",
        "pairRf": "Spárovať RF senzor",
        "search": "Hľadať senzory",
        "addMqtt": "Pridať senzor MQTT",
        "health": {
          "healthy": "Väzba je v poriadku",
          "sourceUnavailable": "Zdroj nie je dostupný",
          "manual": "Bez automatickej väzby",
          "missingBinding": "Chýba povinná väzba",
          "available": "Entita je dostupná",
          "deviceIssue": "Zariadenie vyžaduje pozornosť"
        },
        "addCustom": "Pridať vlastný senzor",
        "lastActivity": "Posledná aktivita: {{value}}",
        "empty": {
          "noMatchesTitle": "Žiadne zodpovedajúce senzory",
          "noMappings": "Aktuálnym filtrom nezodpovedajú žiadne mapovania externých udalostí.",
          "noUnmanaged": "Aktuálnym filtrom nezodpovedajú žiadne záznamy nespravovanej aktivity.",
          "noMatches": "Zmeňte vyhľadávanie alebo filtre, alebo pridajte senzor pre tento zdroj."
        },
        "subtitle": "Spravujte identitu senzorov, väzby zdrojov, účasť v alarme, zóny, aktivitu a diagnostiku."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zóny",
          "sensors": "Senzory",
          "phases": "Fázy testu",
          "name": "Názov relácie",
          "duration": "Trvanie relácie",
          "namePlaceholder": "Test inštalácie",
          "noMode": "Bez referenčného režimu",
          "session": "Nastavenie testovacej relácie",
          "mode": "Referenčný režim zastrážení",
          "acknowledge": "Rozumiem, že ide o tieňový test a skutočný alarm zostáva odstrážený.",
          "readers": "Čítačky prístupových údajov",
          "notificationTarget": "Cieľ upozornení",
          "credentials": "Prístupové údaje a čítačky",
          "actionTargets": "Ciele akcií a sirén",
          "outputs": "Upozornenia a výstupy",
          "credentialsHelp": "Vyberte skutočné prístupové údaje a čítačky, ktoré sa môžu počas tieňovej relácie použiť.",
          "outputsHelp": "Vyberte voliteľné ciele upozornení a výstupov. Upozornenia používajú bežný kanál doručovania. Vybraný výstup sa spustí až po výslovnom potvrdení a overení PIN správcu.",
          "sessionType": "Typ relácie",
          "presets": "Rýchle prednastavenia testu"
        },
        "metrics": {
          "passed": "Úspešné",
          "attention": "Vyžaduje pozornosť",
          "total": "Vybrané",
          "progress": "Priebeh",
          "credentials": "Pozorované prístupové údaje"
        },
        "actions": {
          "resume": "Pokračovať",
          "start": "Spustiť test",
          "finish": "Dokončiť test",
          "sessions": "Testovacie relácie",
          "run": "Spustiť sprievodný test",
          "needsReview": "Vyžaduje kontrolu",
          "retest": "Opakovať test",
          "pause": "Pozastaviť",
          "inaccessible": "Označiť ako neprístupné",
          "skip": "Preskočiť",
          "rehearseDelays": "Spustiť skúšku tieňových oneskorení",
          "adminPin": "PIN správcu",
          "sendNotification": "Odoslať testovacie upozornenie",
          "testOutput": "Spustiť zameraný test",
          "liveTitle": "Zameraný živý test výstupu",
          "none": "Pre túto reláciu nebol vybraný žiadny cieľ akcie ani sirény.",
          "confirmOutput": "Spustiť zameraný živý test cieľa {target}? Vybrané zariadenie sa môže zapnúť, zaznieť alebo pohnúť. Stav alarmu sa nezmení.",
          "liveWarning": "Tento voliteľný test môže aktivovať vybrané zariadenie. Vyžaduje výslovné potvrdenie a PIN správcu. Nikdy nezastráži ani neodstráži RUBISE."
        },
        "tabs": {
          "reports": "Správy",
          "session": "Testovacia relácia"
        },
        "phases": {
          "delays": "Kontrola oneskorení",
          "review": "Záverečná kontrola",
          "credentials": "Test prístupových údajov",
          "walk_test": "Test obchôdzkou senzorov",
          "notifications": "Kontrola upozornení",
          "actions": "Kontrola akcií a výstupov"
        },
        "events": "Pozorované udalosti",
        "title": "Sprievodný test alarmu",
        "session": {
          "expires": "Relácia vyprší {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Počas tejto relácie sa nedalo bezpečne dosiahnuť.",
          "reviewed": "Skontrolované v tieňovom režime; môže byť stále potrebné kontrolované živé potvrdenie."
        },
        "waiting": "Čaká sa na aktivitu fyzického senzora...",
        "reports": {
          "empty": "Zatiaľ nie sú k dispozícii žiadne správy sprievodných testov.",
          "json": "Stiahnuť JSON",
          "csv": "Stiahnuť CSV"
        },
        "shadow": {
          "title": "Tieňový test: živý alarm zostáva odstrážený",
          "body": "Udalosti vybraných fyzických senzorov a prístupových údajov sa pozorujú bez spustenia oneskorenia vstupu, spustenia alarmu, spúšťania receptov alebo ovládania hardvéru."
        },
        "notReady": "Test sa nemôže začať, kým neprejdú kontroly pripravenosti.",
        "errors": {
          "acknowledge": "Pred spustením potvrďte bezpečnostné obmedzenie tieňového testu.",
          "popupBlocked": "Prehliadač zablokoval okno tlače. Povoľte vyskakovacie okná pre Home Assistant a skúste to znova."
        },
        "phaseHelp": {
          "review": "Pred dokončením správy potvrďte výsledky, obmedzenia a následné úlohy.",
          "delays": "Skontrolujte časovanie vstupu a odchodu vybraného režimu bez spustenia živého odpočtu.",
          "actions": "Skontrolujte sirény, relé, MQTT, ESPHome a výstupy receptov. Táto tieňová relácia ich neaktivuje.",
          "notifications": "Skontrolujte smerovanie a ak je potrebné overiť doručenie, použite existujúci kontrolovaný test upozornení.",
          "credentials": "Použite schválené prístupové údaje na ich bežných čítačkách. Skenovanie sa pozoruje, ale nespustí sa žiadna akcia alarmu.",
          "walk_test": "Aktivujte každý vybraný fyzický senzor. Kontakty treba otvoriť a zatvoriť; pohybové senzory potrebujú jednu aktiváciu."
        },
        "subtitle": "Overte senzory, prístupové údaje, oneskorenia, upozornenia a výstupy v kontrolovanej tieňovej relácii.",
        "status": {
          "passed": "Úspešné",
          "needs_review": "Vyžaduje kontrolu",
          "skipped": "Preskočené",
          "active": "Aktívne",
          "paused": "Pozastavené",
          "cancelled": "Zrušené",
          "expired": "Vypršané",
          "failed": "Zlyhalo",
          "unavailable": "Nedostupné",
          "denied": "Zamietnuté",
          "waiting": "Čaká",
          "starting": "Spúšťa sa",
          "recognized": "Rozpoznané",
          "in_progress": "Prebieha",
          "inaccessible": "Neprístupné",
          "completed": "Dokončené",
          "idle": "Nebeží"
        },
        "event": {
          "pause": "Test pozastavený",
          "start": "Test spustený",
          "resume": "Test obnovený",
          "finish": "Test dokončený",
          "cancel": "Test zrušený",
          "skip": "Senzor preskočený",
          "credential_observed": "Prístupový údaj pozorovaný",
          "phase_result": "Výsledok fázy zaznamenaný",
          "retest_sensor": "Opakovaný test senzora spustený",
          "sensor_observed": "Fyzický senzor pozorovaný",
          "needs_review": "Senzor označený na kontrolu",
          "observation_ignored": "Nebezpečné pozorovanie ignorované",
          "inaccessible": "Senzor označený ako neprístupný",
          "out_of_scope_sensor_observed": "Senzor mimo rozsahu bezpečne pozorovaný"
        },
        "unknownReader": "Neznáma čítačka",
        "confirm": {
          "finish": "Dokončiť tento sprievodný test a vytvoriť jeho správu?",
          "cancel": "Zrušiť tento sprievodný test? Už zozbierané pozorovania zostanú v jeho správe.",
          "finishIncomplete": "Vybrané senzory, ktoré sú stále neúplné: {{count}}. Dokončiť test a zaznamenať ich ako vyžadujúce pozornosť?",
          "finishIncomplete_one": "Vybraný senzor, ktorý je stále neúplný: {{count}}. Dokončiť test a zaznamenať ho ako vyžadujúci pozornosť?",
          "finishIncomplete_few": "Vybrané senzory, ktoré sú stále neúplné: {{count}}. Dokončiť test a zaznamenať ich ako vyžadujúce pozornosť?"
        },
        "credentials": {
          "waiting": "Použite skutočný prístupový údaj na nastavenej čítačke. Rozpoznanie sa zaznamená, ale nespustí sa žiadna akcia alarmu."
        },
        "presets": {
          "credentials": "Prístupové údaje a čítačky",
          "full_installation": "Celá inštalácia",
          "sensors": "Všetky senzory alarmu",
          "notifications": "Len upozornenia",
          "actions": "Len sirény a akcie"
        },
        "sessionTypes": {
          "selected_sensors": "Vybrané senzory",
          "selected_zones": "Vybrané zóny",
          "full_installation": "Celá inštalácia",
          "failed_items_retest": "Opakovať neúspešné položky",
          "post_maintenance": "Kontrola po údržbe"
        },
        "delays": {
          "exit": "Oneskorenie odchodu",
          "entry": "Oneskorenie vstupu",
          "trigger": "Oneskorenie spustenia",
          "mode": "Referenčný režim",
          "noMode": "Pri vytváraní relácie vyberte referenčný režim, aby ste mohli nacvičiť jeho nastavenie časovania."
        },
        "readiness": {
          "warningTitle": "Upozornenie o pripravenosti",
          "session_already_active": "Relácia sprievodného testu je už aktívna.",
          "alarm_not_disarmed": "Pred spustením sprievodného testu odstrážte alarm.",
          "system_restore_active": "Počkajte, kým sa dokončí operácia obnovy systému.",
          "rf_pairing_active": "Párovanie RF je aktívne a môže ovplyvniť pozorovania senzorov.",
          "sos_incident_active": "Pred testovaním vyriešte aktívny incident SOS alebo nátlaku.",
          "alarm_transition_or_incident_active": "Počkajte, kým sa dokončí aktívny prechod alarmu alebo incident.",
          "credential_enrollment_active": "Zápis prístupového údaja je aktívny a môže ovplyvniť pozorovania prístupových údajov."
        },
        "notifications": {
          "none": "Pre túto reláciu nebol vybraný žiadny cieľ upozornení."
        }
      },
      "mqttHealth": {
        "turnOn": "Zapnúť",
        "online": "Online",
        "offline": "Offline",
        "silent": "Nemý",
        "tamper": "Sabotáž",
        "connection": "Pripojenie",
        "unknown": "Neznáme",
        "batteryLabel": "Batéria",
        "refresh": "Obnoviť",
        "signal": "Signál",
        "lastMessage": "Posledná správa",
        "state": "Stav: {{value}}",
        "title": "Zariadenie MQTT",
        "recent": "Nedávne správy",
        "battery": "Batéria {{value}} %",
        "subscribed": "Počúva topic",
        "batteryLow": "Slabá batéria {{value}} %",
        "importZigbee2mqtt": "Importovať zo Zigbee2MQTT",
        "notReported": "Zariadenie nehlási",
        "listenFailed": "Počúvanie sa nepodarilo spustiť.",
        "listen": "Počúvať ďalšiu správu",
        "listening": "Počúva sa 2 minúty. Senzor spustite teraz.",
        "noRecent": "Žiadne nedávne správy. Použite Počúvať a potom senzor spustite.",
        "inputOff": "Vstup senzorov MQTT je vypnutý. Senzory MQTT sa ignorujú, kým ho nezapnete."
      }
    },
    "sensorAlerts": {
      "title": "Upozornenia senzorov",
      "rules": "Pravidlá",
      "addRule": "Pridať pravidlo",
      "enable": "Zapnúť upozornenia senzorov",
      "enableDescription": "Odosielať upozornenia, keď sa jednotlivé senzory spustia mimo alarmu",
      "noRules": "Nie sú nastavené žiadne pravidlá. Pridajte pravidlo, aby ste dostávali upozornenia z jednotlivých senzorov.",
      "addRuleDialog": "Pridať pravidlo upozornenia senzora",
      "editRuleDialog": "Upraviť pravidlo upozornenia senzora",
      "deleteRule": "Odstrániť pravidlo",
      "monitoring": {
        "title": "Upozornenia binary sensorov Home Assistant",
        "description": "Upozornenia binary sensorov Home Assistant vás upozornia, keď vybrané senzory zistia aktivitu, aj keď je alarm odstrážený. Nespúšťajú alarm ani nemenia stav alarmu.",
        "notAlarm": "Upozornenia binary sensorov Home Assistant sú nezávislé od zastráženia alarmu. Odosielajú upozornenia a udalosti, ale nespúšťajú alarm."
      },
      "tabs": {
        "rules": "Pravidlá",
        "active": "Nedávne upozornenia",
        "settings": "Nastavenia"
      },
      "actions": {
        "addRule": "Pridať pravidlo upozornenia",
        "addMonitoringAlert": "Pridať upozornenie binary sensora Home Assistant",
        "addRuleShort": "Pridať pravidlo",
        "test": "Test",
        "edit": "Upraviť",
        "delete": "Odstrániť",
        "acknowledge": "Potvrdiť",
        "mute": "Stlmiť na 1 hodinu",
        "muteUntilCleared": "Stlmiť do návratu do pokoja",
        "save": "Uložiť",
        "cancel": "Zrušiť",
        "createAlert": "Vytvoriť upozornenie",
        "selectSensors": "Vybrať senzory",
        "selectZones": "Vybrať zóny",
        "selectTargets": "Vybrať ciele",
        "advancedSettings": "Rozšírené nastavenia",
        "saveSelection": "Uložiť výber",
        "saveTargets": "Uložiť ciele",
        "saveAdvanced": "Uložiť rozšírené nastavenia",
        "addSensorAlert": "Pridať pravidlo upozornenia",
        "refreshHelp": "Znova načítať pravidlá Upozornení senzorov a stav nedávnych upozornení"
      },
      "dialog": {
        "addTitle": "Pridať upozornenie senzora",
        "editTitle": "Upraviť upozornenie senzora",
        "subtitle": "Odoslať upozornenie, keď sa vybrané senzory alebo zóny aktivujú. Alarm sa tým nespustí.",
        "selectSensorsTitle": "Vybrať senzory",
        "selectTargetsTitle": "Vybrať ciele upozornení",
        "advancedTitle": "Rozšírené nastavenia",
        "selectMonitoringSensorsTitle": "Vybrať monitorujúce senzory"
      },
      "alertTypes": {
        "default": {
          "title": "Predvolené - akákoľvek aktivita senzora",
          "description": "Upozorniť, keď sa vybrané senzory zmenia alebo aktivujú."
        },
        "activity": {
          "title": "Zistená aktivita",
          "description": "Pre senzory pohybu, obsadenosti, vibrácií, prítomnosti a zvuku."
        },
        "opened": {
          "title": "Dvere/okno otvorené",
          "description": "Pre dvere, okná, brány, garážové dvere a senzory poštových schránok."
        },
        "leftOpen": {
          "title": "Ponechané otvorené",
          "description": "Upozorniť, ak dvere, okno, brána alebo garážové dvere zostanú otvorené príliš dlho."
        },
        "safety": {
          "title": "Zistené ohrozenie bezpečnosti",
          "description": "Pre senzory úniku vody, dymu, CO, plynu, tepla a bezpečnosti."
        },
        "deviceHealth": {
          "title": "Zariadenie vyžaduje pozornosť",
          "description": "Pre senzory so slabou batériou, sabotážou, problémom, nedostupné alebo zastarané senzory."
        },
        "unavailable": {
          "title": "Senzor nedostupný",
          "description": "Upozorniť, ak vybrané senzory zostanú nedostupné."
        },
        "silent": {
          "title": "Senzor mlčí príliš dlho",
          "description": "Upozorniť, ak vybrané senzory nehlásili príliš dlho."
        },
        "custom": {
          "title": "Vlastné binárne upozornenie",
          "description": "Spôsob spustenia vyberte ručne."
        }
      },
      "steps": {
        "template": "Vybrať šablónu"
      },
      "fields": {
        "ruleName": "Názov pravidla",
        "sensors": "Senzory",
        "targets": "Ciele",
        "zones": "Zóny",
        "eventTypes": "Typy udalostí",
        "onlySpecificModes": "Iba v určitých režimoch",
        "notifyGroups": "Upozorniť skupiny",
        "notifySpecificDevices": "Upozorniť konkrétne zariadenia",
        "cooldown": "Pauza",
        "cooldownSeconds": "Pauza (sekundy)",
        "ruleEnabled": "Pravidlo zapnuté",
        "sensor": "Senzor",
        "trigger": "Spúšťač",
        "duration": "Trvanie (sekundy)",
        "noActivityDuration": "Trvanie bez aktivity (sekundy)",
        "notificationGroups": "Skupiny upozornení",
        "repeat": "Opakovať upozornenia",
        "repeatInterval": "Interval opakovania",
        "notifyOnClear": "Upozorniť pri návrate do pokoja",
        "title": "Názov upozornenia",
        "message": "Vlastná správa",
        "messagePreview": "Náhľad správy",
        "fireEvents": "Spúšťať udalosti Home Assistant",
        "defaultGroup": "Predvolená skupina upozornení",
        "showAcknowledged": "Zobraziť potvrdené upozornenia",
        "severity": "Závažnosť",
        "category": "Kategória",
        "alertType": "Typ upozornenia",
        "searchSensors": "Hľadať senzory...",
        "notify": "Upozorniť",
        "summary": "Súhrn",
        "advancedOptions": "Rozšírené možnosti",
        "notifyWhen": "Upozorniť, keď",
        "waitBeforeNotifying": "Počkať pred upozornením",
        "activeStates": "Aktívne stavy",
        "clearStates": "Stavy pokoja",
        "alarmStateCondition": "Iba keď je alarm",
        "groups": "Skupiny",
        "mobileDevices": "Mobilné zariadenia",
        "customEventTargets": "Ciele vlastných udalostí",
        "sendTo": "Odoslať na",
        "off": "Vypnuté",
        "source": "Zdroj",
        "schedule": "Plán",
        "searchZones": "Hľadať zóny",
        "devices": "Zariadenia",
        "modeFilter": "Filter režimov",
        "searchMonitoringSensors": "Hľadať monitorujúce senzory",
        "unknownBinaryClass": "Neznáma binárna trieda"
      },
      "types": {
        "specificSensors": "Konkrétne senzory",
        "zone": "Zóna"
      },
      "eventTypes": {
        "any": "Akákoľvek udalosť",
        "motion": "Pohyb",
        "contact": "Kontakt (otvorenie/zatvorenie)",
        "signal": "Strata signálu",
        "vibration": "Vibrácie",
        "smoke": "Dym",
        "co": "CO",
        "water": "Voda",
        "activity": "Aktivita"
      },
      "categories": {
        "activity": "Aktivita",
        "safety": "Bezpečnosť",
        "maintenance": "Údržba",
        "perimeter": "Obvod",
        "deviceHealth": "Stav zariadenia",
        "custom": "Vlastné"
      },
      "severity": {
        "info": "Informácia",
        "warning": "Varovanie",
        "critical": "Kritická",
        "emergency": "Núdzová"
      },
      "templates": {
        "activityDetected": {
          "title": "Zistená aktivita",
          "description": "Použite pre aktivitu pohybu, obsadenosti, vibrácií, zvuku alebo prítomnosti."
        },
        "opened": {
          "title": "Dvere/okno otvorené",
          "description": "Použite pre dvere, okná, otvory a garážové dvere."
        },
        "leftOpen": {
          "title": "Ponechané otvorené",
          "description": "Upozorniť, ak dvere, okno alebo otvor zostanú nejaký čas aktívne."
        },
        "waterLeak": {
          "title": "Únik vody",
          "description": "Kritické upozornenie pre senzory úniku alebo vlhkosti."
        },
        "smokeFire": {
          "title": "Dym / požiar",
          "description": "Núdzové upozornenie pre senzory dymu alebo tepla."
        },
        "coGas": {
          "title": "CO / plyn",
          "description": "Núdzové upozornenie pre senzory oxidu uhoľnatého alebo plynu."
        },
        "tamperDetected": {
          "title": "Zistená sabotáž",
          "description": "Kritické upozornenie pre senzory sabotáže alebo problému."
        },
        "batteryLow": {
          "title": "Slabá batéria",
          "description": "Upozornenie na údržbu pre senzory batérie alebo problému."
        },
        "sensorUnavailable": {
          "title": "Senzor nedostupný",
          "description": "Upozorniť, ak binary sensor Home Assistant zostane nedostupný."
        },
        "sensorSilent": {
          "title": "Senzor mlčí príliš dlho",
          "description": "Upozorniť, ak spravovaný senzor alebo binary sensor nehlásil príliš dlho."
        },
        "customBinary": {
          "title": "Vlastné upozornenie binary sensora Home Assistant",
          "description": "Vytvorte vlastné upozornenie pre spravované senzory alebo entity binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Senzor sa aktivuje",
        "staysActive": "Senzor zostane nejaký čas aktívny",
        "becomesInactive": "Senzor sa stane neaktívnym",
        "anyChange": "Senzor zmení stav",
        "unavailableFor": "Senzor je nedostupný",
        "noActivityFor": "Senzor nejaký čas nehlásil"
      },
      "durations": {
        "immediately": "Okamžite",
        "seconds30": "30 sekúnd",
        "minute1": "1 minúta",
        "minutes5": "5 minút",
        "minutes10": "10 minút",
        "minutes30": "30 minút",
        "hour1": "1 hodina",
        "hours24": "24 hodín",
        "custom": "Vlastné"
      },
      "summary": {
        "selectedSensor": "Vybraný senzor",
        "selectedSensors": "Vybrané senzory",
        "noSensorsSelected": "0 vybraných",
        "noTargetsSelected": "Nie sú vybrané žiadne ciele",
        "oneSensor": "1 senzor",
        "sensorCount": "{{count}} senzorov",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "targetCount": "{{count}} cieľov",
        "targetCount_one": "{{count}} cieľ",
        "targetCount_few": "{{count}} ciele",
        "zoneCount": "{{count}} zón",
        "zoneCount_one": "{{count}} zóna",
        "zoneCount_few": "{{count}} zóny",
        "default": "{{sensor}} upozorní {{targets}}, keď sa zistí aktivita.",
        "activity": "{{sensor}} upozorní {{targets}}, keď sa zistí aktivita.",
        "opened": "{{sensor}} upozorní {{targets}}, keď sa otvorí.",
        "leftOpen": "{{sensor}} upozorní {{targets}}, ak zostane otvorený {{duration}}.",
        "safety": "{{sensor}} upozorní {{targets}}, keď sa zistí ohrozenie bezpečnosti.",
        "deviceHealth": "{{sensor}} upozorní {{targets}}, keď zariadenie vyžaduje pozornosť.",
        "unavailable": "{{sensor}} upozorní {{targets}}, ak zostane nedostupný.",
        "silent": "{{sensor}} upozorní {{targets}}, ak nehlásil {{duration}}.",
        "custom": "{{sensor}} upozorní {{targets}} podľa vybraného spúšťača.",
        "binarySensorWithSeverity": "Binary sensory: {{sensors}} -> ciele: {{targets}} · {{severity}}",
        "managedSensorWithSeverity": "Spravované senzory: {{sensors}} -> ciele: {{targets}} · {{severity}}",
        "zoneWithSeverity": "Zóny: {{sensors}} -> ciele: {{targets}} · {{severity}}"
      },
      "conditions": {
        "always": "Vždy",
        "disarmedOnly": "Iba keď je odstrážené",
        "armedOnly": "Iba keď je zastrážené",
        "selectedStates": "Vybrané stavy alarmu"
      },
      "discovery": {
        "recommended": "Odporúčané senzory Home Assistant",
        "rubiseManaged": "Spravované senzory RUBISE",
        "sourceManaged": "Senzory RF Bridge / MQTT",
        "otherBinary": "Ostatné binary sensory Home Assistant",
        "usesDevicesDiscovery": "Vyhľadávanie kandidátov znovu používa dátový model zobrazenia Zariadenia.",
        "custom": "Vlastné",
        "recommendedManaged": "Odporúčané spravované senzory",
        "recommendedBinary": "Odporúčané binary sensory",
        "securityBinary": "Bezpečnostné binary sensory",
        "deviceHealthBinary": "Binary sensory stavu zariadenia",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entita HA"
      },
      "help": {
        "numericThresholds": "Pre teplotu, vlhkosť, CO2 alebo iné číselné prahové hodnoty najprv vytvorte v Home Assistant threshold alebo šablónový binary_sensor a potom ho sem pridajte.",
        "binaryOnly": "Ciele entít Home Assistant sú v tejto fáze obmedzené na binary_sensor, ale upozornenia binary sensorov Home Assistant môžu priamo sledovať aj spravované senzory RUBISE.",
        "canAlsoTriggerAlarm": "Toto pridáva iba upozornenia. Ak sa spravovaný senzor používa aj v Zónach, stále môže spustiť alarm, keď je zastrážený.",
        "numericSensorsUnsupported": "Číselné senzory zatiaľ nie sú pre upozornenia binary sensorov Home Assistant podporované.",
        "safetyBinarySensor": "Bezpečnostné senzory by zvyčajne mali používať kritickú alebo núdzovú závažnosť.",
        "severityBehavior": "Závažnosť určuje správanie upozornení používané vybranými cieľmi.",
        "notificationOnly": "Upozornenia senzorov odosielajú iba upozornenia a udalosti. Nespúšťajú alarm.",
        "rulesIntro": "Upozornenia senzorov upozorňujú vybrané ciele, keď sa senzory alebo zóny aktivujú. Fungujú aj pri odstráženom alarme a nikdy nespúšťajú alarm.",
        "recentAlerts": "Tu sa zobrazujú nedávne spustenia Upozornení senzorov. Upozornenia z tejto karty ručne nepridávate."
      },
      "sourceTypes": {
        "sensorRule": "Pravidlo senzora",
        "zoneRule": "Pravidlo zóny",
        "binaryRule": "Pravidlo binary sensora",
        "managedSensors": "Spravované senzory",
        "zones": "Zóny",
        "homeAssistantBinarySensors": "Binary sensory Home Assistant"
      },
      "schedule": {
        "always": "Vždy aktívne",
        "scheduled": "Plánované",
        "disabled": "Vypnuté",
        "from": "Aktívne od",
        "to": "Aktívne do",
        "timezone": "Čas plánu",
        "scheduledRange": "Plánované {{start}}-{{end}}",
        "overnightHelp": "Nočné rozsahy sú podporované. Napríklad 22:00 až 06:00 začne vo vybraný deň a pokračuje do nasledujúceho rána."
      },
      "zonePicker": {
        "title": "Vybrať zóny",
        "subtitle": "Pravidlá zón automaticky pokrývajú senzory, ktoré sú aktuálne priradené ku každej vybranej zóne.",
        "sensorCount": "{{count}} senzorov",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "emptyWarning": "K tejto zóne nie sú priradené žiadne senzory.",
        "emptyBadge": "Prázdna zóna"
      },
      "preview": {
        "willNotify": "Upozorní:"
      },
      "empty": {
        "noSensors": "Neboli nájdené žiadne senzory",
        "noRulesTitle": "Zatiaľ žiadne pravidlá Upozornení senzorov",
        "noRulesBody": "Vytvorte upozornenia pre pohyb, dvere, úniky, dym, batériu, sabotáž alebo nedostupné senzory. Upozornenia senzorov odosielajú upozornenia aj vtedy, keď je alarm odstrážený.",
        "noRules": "Nie sú nastavené žiadne pravidlá upozornení binary sensorov Home Assistant. Pridajte pravidlo, aby ste dostávali upozornenia z vybraných senzorov aj pri odstráženom alarme.",
        "noActiveAlerts": "Žiadne nedávne Upozornenia senzorov.",
        "noRecentAlertsTitle": "Žiadne nedávne Upozornenia senzorov.",
        "noRecentAlertsBody": "Keď sa pravidlo Upozornení senzorov spustí, zobrazí sa tu spolu s pravidlom, senzorom, závažnosťou, cieľom a časom."
      },
      "status": {
        "active": "aktívne",
        "critical": "kritické",
        "acknowledged": "potvrdené"
      },
      "validation": {
        "ruleNameRequired": "Názov pravidla je povinný",
        "selectSensor": "Vyberte aspoň jeden senzor",
        "selectZone": "Vyberte aspoň jednu zónu",
        "selectEventType": "Vyberte aspoň jeden typ udalosti",
        "selectTarget": "Vyberte aspoň jeden cieľ upozornení",
        "invalidSchedule": "Opravte rozsah času plánu.",
        "invalidCooldown": "Zadajte pauzu od 0 do 86400 sekúnd."
      },
      "description": "Odosielať upozornenia z vybraných senzorov aj pri odstráženom alarme.",
      "saved": "Upozornenie senzora uložené.",
      "alertSent": "Testovacie upozornenie odoslané.",
      "confirmDelete": "Odstrániť toto pravidlo upozornenia senzora?",
      "sections": {
        "managed": "Spravované senzory",
        "binary": "Binary sensory Home Assistant"
      },
      "sources": {
        "managed": "Spravované senzory",
        "managedShort": "Spravované",
        "binary": "Binary sensory Home Assistant",
        "binaryShort": "Binary HA",
        "zone": "Zóny",
        "zoneShort": "Zóna"
      },
      "cooldowns": {
        "none": "Bez pauzy"
      },
      "alertOnly": {
        "label": "Režim iba upozornení",
        "badge": "Iba upozornenia",
        "help": "Presuňte vybrané spravované senzory do nespúšťajúcej zóny iba upozornení. Môžu odosielať upozornenia Upozornení senzorov, ale z tejto zóny nespustia hlavný alarm.",
        "zoneName": "Senzory iba upozornení",
        "unassignWhenUnchecked": "Ak nie je začiarknuté, RUBISE môže vybrané spravované senzory odstrániť zo zóny iba upozornení a nechať ich nepriradené.",
        "confirmTitle": "Presunúť senzory do režimu iba upozornení?",
        "confirmMessage": "Niektoré vybrané senzory sú priradené k alarmovým zónam. Presunom do režimu iba upozornení sa z týchto zón odstránia.",
        "confirmMove": "Presunúť do režimu iba upozornení",
        "secondaryHelp": "Použite to pre senzory, ktoré chcete sledovať bez toho, aby spúšťali alarm."
      },
      "settings": {
        "description": "Tieto predvolené hodnoty sa použijú, keď nové pravidlá Upozornení senzorov neurčujú vlastné ciele, závažnosť ani pauzu. Plány automaticky používajú čas Home Assistant. Hlavný alarm neovplyvňujú.",
        "defaultGroupHelp": "Použije sa, keď nové pravidlo Upozornení senzorov nevyberie vlastný cieľ upozornení.",
        "defaultSeverity": "Predvolená závažnosť",
        "defaultSeverityHelp": "Používa sa pre nové alebo nešpecifikované pravidlá Upozornení senzorov. Závažnosť určuje, ako existujúci systém upozornení upozornenie doručí.",
        "defaultCooldown": "Predvolená pauza",
        "defaultCooldownHelp": "Ako dlho musí to isté pravidlo a senzor čakať, kým môže upozorniť znova.",
        "scheduleTimezoneHelp": "Používa sa pre plánované okná Upozornení senzorov vrátane nočných rozsahov, napríklad 22:00 až 06:00.",
        "fireEventsHelp": "Pri spustení Upozornenia senzora vyšle aj udalosť rubise_home_alarm_sensor_alert. Je určená iba pre automatizácie a protokolovanie Home Assistant; alarm nespúšťa. Reakcie alarmu prepojené s pravidlom sa spustia bez ohľadu na toto nastavenie."
      },
      "sourceDescriptions": {
        "managed": "Senzory RUBISE spravované alarmovým systémom. Najlepšie pre dvere, senzory pohybu, senzory RF Bridge a ďalšie nastavené alarmové senzory.",
        "zone": "Sledujte každý spravovaný senzor priradený k vybraným zónam. Senzory, ktoré sa do zóny pridajú neskôr, sa zahrnú automaticky.",
        "binary": "Bezpečnostné senzory alebo senzory prítomnosti z Home Assistant, napríklad senzory dymu, plynu, úniku, dverí, pohybu, vibrácií alebo obsadenosti."
      },
      "selection": {
        "managedHelp": "Vyberte jeden alebo viac spravovaných senzorov RUBISE na sledovanie.",
        "zoneHelp": "Vyberte jednu alebo viac zón. Pravidlo sleduje senzory, ktoré sú aktuálne priradené k týmto zónam.",
        "zonesHelp": "Vyberte jednu alebo viac zón. Pravidlo sleduje senzory, ktoré sú aktuálne priradené k týmto zónam.",
        "binaryHelp": "Vyberte jeden alebo viac binary sensorov Home Assistant na sledovanie.",
        "missingSaved": "Uložené senzory vyžadujúce pozornosť",
        "missingSavedHelp": "Tento uložený senzor už nie je v aktuálnom katalógu kandidátov. Zrušte jeho začiarknutie, aby sa odkaz odstránil."
      },
      "scheduleDescriptions": {
        "always": "Toto pravidlo môže upozorniť kedykoľvek.",
        "scheduled": "Toto pravidlo upozorňuje iba počas vybraných časových okien.",
        "disabled": "Pravidlo je uložené, ale neupozorní, kým sa znova nezapne."
      },
      "errors": {
        "invalid_source": "Vyberte, čo má toto pravidlo sledovať.",
        "notification_target_required": "Vyberte cieľ upozornení.",
        "unknown_notification_groups": "Jedna z vybraných skupín upozornení už neexistuje.",
        "unknown_notification_devices": "Jedno z vybraných zariadení na upozornenia už neexistuje.",
        "invalid_severity": "Vyberte platnú závažnosť.",
        "invalid_sensor_alert_severity": "Vyberte platnú predvolenú závažnosť.",
        "invalid_schedule_mode": "Vyberte platný režim plánu.",
        "invalid_schedule_window": "Opravte rozsah času plánu.",
        "scheduled_windows_required": "Pridajte okno plánu alebo vyberte Vždy aktívne.",
        "invalid_schedule_time": "Použite platné časy plánu vo formáte HH:MM.",
        "invalid_schedule_day": "Vyberte platné dni plánu.",
        "invalid_cooldown": "Zadajte pauzu od 0 do 86400 sekúnd.",
        "zones_required": "Vyberte aspoň jednu zónu.",
        "sensors_required": "Vyberte aspoň jeden senzor.",
        "entities_required": "Vyberte aspoň jeden binary sensor Home Assistant.",
        "only_binary_sensor_supported": "Tu sa dajú použiť iba entity binary_sensor Home Assistant.",
        "unknown_managed_sensors": "Jeden z vybraných spravovaných senzorov už neexistuje.",
        "rule_not_found": "Toto pravidlo Upozornení senzorov sa nenašlo.",
        "duplicate_rule_id": "Pravidlo Upozornení senzorov s týmto ID už existuje.",
        "no_enabled_notification_targets": "Žiadny vybraný cieľ upozornení nie je momentálne zapnutý a pripravený.",
        "notification_delivery_failed": "Test sa nepodarilo doručiť žiadnemu vybranému cieľu upozornení.",
        "unknown_notification_users": "Jedna z vybraných osôb už neexistuje."
      },
      "badges": {
        "info": "Informácia",
        "warning": "Varovanie",
        "critical": "Kritická",
        "emergency": "Núdzová"
      },
      "recent": {
        "clear": "Vymazať nedávne upozornenia",
        "clearConfirmTitle": "Vymazať nedávne upozornenia?",
        "clearConfirmBody": "Vymazať kanál Nedávne upozornenia? Vymaže sa len kanál Upozornení senzorov. História alarmu ani pravidlá upozornení sa neodstránia.",
        "clearSuccess": "Nedávne upozornenia boli vymazané.",
        "retentionTitle": "Kanál nedávnych upozornení",
        "retentionDescription": "Nedávne upozornenia sú odľahčený kanál spustení Upozornení senzorov. Pomáha overiť, ktoré pravidlo sa nedávno spustilo.",
        "retentionDays": "Uchovávať nedávne upozornenia",
        "retentionDaysHelp": "Počet dní uchovávania záznamov kanála Upozornení senzorov. Povolený rozsah: 1 až 365.",
        "maxEntries": "Maximálny počet nedávnych upozornení",
        "maxEntriesHelp": "Maximálny počet uchovávaných záznamov kanála Upozornení senzorov. Povolený rozsah: 10 až 1000.",
        "notAlarmHistory": "Tento kanál nie je história alarmu ani auditný záznam.",
        "invalidSettings": "Zadajte hodnoty uchovávania nedávnych upozornení v povolenom rozsahu.",
        "timeToday": "Dnes, {{time}}",
        "timeYesterday": "Včera, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Zapnuté pravidlá",
          "user_disabled": "Vypnuté používateľom",
          "needs_attention": "Vyžaduje pozornosť / ručnú opravu",
          "temporarily_suspended": "Dočasne pozastavené"
        },
        "badges": {
          "needsAttention": "Vyžaduje pozornosť",
          "suspended": "Pozastavené"
        },
        "openDevices": "Otvoriť Zariadenia",
        "unknownDevice": "odstránený alebo vypnutý cieľ",
        "blockedBy": "Blokované závislosťou od zariadenia na upozornenia: {{devices}}",
        "descriptions": {
          "enabled": "Tieto pravidlá majú bežať a nemajú žiadnu blokujúcu závislosť od odstráneného zariadenia.",
          "user_disabled": "Tieto pravidlá vypol správca a nikdy sa nezapnú automaticky.",
          "needs_attention": "Obnova už nie je bezpečná ani možná. Pred zapnutím pravidla skontrolujte a uložte platný náhradný cieľ.",
          "temporarily_suspended": "Tieto pravidlá sú zapnuté, ale teraz nemôžu nič odoslať. Pri každom je uvedené, na čo čaká."
        },
        "noPhone": "Nikto by sa to nedozvedel. Zapnite telefón v časti Zariadenia alebo upravte pravidlo a vyberte, komu dať vedieť."
      },
      "alertSentCount": "Testovacie upozornenie prijalo cieľov: {{count}}.",
      "alertSentCount_one": "Testovacie upozornenie prijal cieľ: {{count}}.",
      "alertSentCount_few": "Testovacie upozornenie prijali ciele: {{count}}.",
      "testPartial": "Testovacie upozornenie prijali ciele: {{accepted}}; zlyhali ciele: {{failed}}.",
      "testOutcomeUnknown": "Žiadosť o upozornenie vypršala po odoslaní a mohla byť napriek tomu doručená.",
      "testNotSent": "Test sa neodoslal. Toto pravidlo teraz nemôže doručovať upozornenia. Skontrolujte, či sú pravidlo a Upozornenia senzorov zapnuté.",
      "testWouldNotFireNow": "Test odoslaný. Skutočné upozornenie by sa teraz nespustilo kvôli plánu alebo filtru režimov tohto pravidla.",
      "cameraChannels": "Kanály detekcie pre toto upozornenie",
      "deviceRules": {
        "help": "Pravidlá vytvorené spravovanými zariadeniami, napríklad alarmovým panelom ESPHome. Upravte ich tu alebo na zariadení.",
        "status": "Stav",
        "empty": "Zatiaľ žiadne pravidlá zariadení. Spravované zariadenia, ktoré si vytvárajú vlastné pravidlá upozornení, ich zobrazia tu."
      },
      "reactions": {
        "runs": "Spustí: {{reactions}}"
      }
    },
    "devices": {
      "title": "Zariadenia",
      "mobileDevices": "Mobilné zariadenia",
      "manualAddedDevices": "Ručne pridané zariadenia",
      "customEventTargets": "Ciele vlastných udalostí",
      "alarmInputs": "Vstupy alarmu - Binary sensory",
      "alarmInputsTab": "Vstupy alarmu",
      "actionTargets": {
        "title": "Akcie alarmu",
        "description": "Pripojte svetlá, spínače, tlačidlá, skripty, scény, sirény a ďalšie ovládateľné entity, aby Recepty mohli reagovať, keď sa zmení stav alarmu.",
        "sections": {
          "connected": "Pripojené zariadenia akcií",
          "available": "Dostupné zariadenia akcií",
          "manual": "Ručné zariadenie akcie"
        },
        "actions": {
          "addAsActionDevice": "Pridať ako zariadenie akcie",
          "useInRecipes": "Použiť v Receptoch",
          "addManualActionDevice": "Pridať ručné zariadenie akcie"
        }
      },
      "rfBridgeBinarySensors": "Binary sensory RF-Bridge",
      "manualInput": "Ručný vstup",
      "registeredTargets": "Zaregistrované ciele",
      "discoveredOutputEntities": "Objavené výstupné entity",
      "eventEntities": "Entity udalostí",
      "managedDevices": "Spravované zariadenia",
      "notes": {
        "mobileDevices": "Ciele pre Android a iPhone sa objavujú zo služieb notify mobile_app v Home Assistant. Otvorením Zariadení alebo Upozornení sa tento zoznam obnoví. Dostupnosť je len informatívna.",
        "manualNotify": "Pridajte služby notify, ktoré sa neobjavili automaticky. Použite názov služby tak, ako je zobrazený v HA, napríklad notify.mobile_app_phone alebo mobile_app_phone.",
        "customEventTargets": "Ciele vlastných udalostí sa dajú vybrať všade, kde sa dá vybrať cieľ telefónu, ale doručenie spustí udalosť Home Assistant namiesto push upozornenia.",
        "rfBridgeBinarySensors": "Tieto senzory spravuje RF Bridge a sledujú sa automaticky. Použite Priradiť ako vstup, aby ste pridali väzbu entity pre zmeny stavu v reálnom čase.",
        "manualInput": "Pridajte ľubovoľnú entitu HA ako vstup alarmu - užitočné pre entity, ktoré sa neobjavili automaticky, virtuálne senzory alebo vlastné integrácie.",
        "registeredTargets": "Tieto ciele sú dostupné v Akciách alarmu a Plánoch. Pridajte vlastné ciele pre entity, ktoré sa neobjavili automaticky.",
        "discoveredOutputs": "Automaticky objavené svetlá, spínače a ďalšie ovládateľné entity.",
        "eventEntities": "Entity udalostí sa spúšťajú pri fyzických akciách, ako sú stlačenia tlačidiel a zvonenie zvončeka. Ich stav je vždy časová pečiatka; akákoľvek zmena stavu znamená, že nastala udalosť. Pridajte ich nižšie ako Zdroj senzora, aby sa udalosti smerovali do alarmového reťazca."
      },
      "empty": {
        "noMobileDevices": "Zatiaľ neboli objavené žiadne zariadenia na upozornenia z mobilnej aplikácie.",
        "noManualDevices": "Neboli pridané žiadne ručné zariadenia na upozornenia.",
        "noCustomEventTargets": "Neboli pridané žiadne ciele upozornení vlastných udalostí.",
        "noBinarySensors": "Nenašli sa žiadne kompatibilné binary sensory.",
        "noRegisteredTargets": "Zatiaľ žiadne zaregistrované ciele. Zaregistrujte entity nižšie alebo pridajte vlastné.",
        "noOutputEntities": "Nenašli sa žiadne výstupné entity.",
        "noEventEntities": "Objavovaním sa nenašli žiadne entity udalostí.",
        "noConnectedEventSources": "Zatiaľ nie sú pripojené žiadne zdroje udalostí. Pridajte jeden zo zoznamu nižšie."
      },
      "actions": {
        "bindAsInput": "Priradiť ako vstup",
        "scanning": "Skenuje sa...",
        "refreshMobileDevices": "Objaviť ciele upozornení",
        "manualNotifyDevice": "Ručné zariadenie notify",
        "customEventTarget": "Cieľ vlastnej udalosti",
        "addAlarmInput": "Pridať vstup alarmu",
        "customTarget": "Vlastný cieľ",
        "customEvent": "Vlastná udalosť",
        "registerAsTarget": "Zaregistrovať ako cieľ",
        "addAsSensorSource": "Pridať ako zdroj senzora",
        "addCustomEventEntity": "Pridať entitu vlastnej udalosti"
      },
      "labels": {
        "customEvent": "Vlastná udalosť",
        "registered": "Zaregistrované",
        "sensorSourceActive": "Zdroj senzora aktívny"
      },
      "intro": {
        "title": "Pripojiť zariadenia",
        "body": "Pripojte entity Home Assistant k RUBISE Home Alarm. Zariadenia vám pomáhajú objavovať a pridávať entity; dlhodobá správa prebieha v Senzoroch, Receptoch a Upozorneniach."
      },
      "tabs": {
        "alarmSensors": "Alarmové senzory",
        "alarmActions": "Akcie alarmu",
        "eventSources": "Zdroje udalostí",
        "notificationDevices": "Zariadenia na upozornenia",
        "lifecycle": "Životný cyklus"
      },
      "alarmSensors": {
        "title": "Alarmové senzory",
        "description": "Pripojte binary sensory Home Assistant, napríklad senzory dverí, okien, pohybu, dymu a úniku vody, aby mohli spustiť alarm.",
        "recommendedDescription": "Odporúčané externé binary sensory Home Assistant sú zvyčajne najlepšími kandidátmi na pridanie ako alarmové senzory.",
        "rubiseEntitiesDescription": "Tieto binary sensory vytvára RUBISE Home Alarm kvôli viditeľnosti v Home Assistant. Zvyčajne sú už pripojené cez svoj zdrojový systém a nie je potrebné ich pridávať späť ako alarmové senzory.",
        "sourceManagedDescription": "Tieto entity pochádzajú zo zdrojov MQTT alebo RF Bridge, ktoré RUBISE Home Alarm už vie spravovať cez karty Senzory, Správca MQTT alebo RF Bridge. Predvolene sú tu skryté, aby sa predišlo duplicitným väzbám.",
        "otherDescription": "Iné binary sensory sa dajú stále použiť, ale ich trieda zariadenia nie je jedným z bežných typov alarmových senzorov. Pred pridaním skontrolujte stav entity.",
        "manualDescription": "Pridajte ľubovoľný binary_sensor Home Assistant ako vstup alarmu, ak sa neobjavil automaticky. Použite ID entity presne tak, ako je zobrazené v Home Assistant.",
        "sections": {
          "connected": "Pripojené alarmové senzory",
          "recommended": "Odporúčané senzory Home Assistant",
          "rubiseEntities": "Entity RUBISE Home Alarm",
          "sourceManaged": "Binary sensory spravované zdrojom",
          "mqttBinary": "Binary sensory MQTT",
          "rfBridgeBinary": "Binary sensory RF Bridge",
          "other": "Ostatné binary sensory",
          "manual": "Ručný alarmový senzor"
        },
        "empty": {
          "noConnected": "Zatiaľ žiadne pripojené alarmové senzory Home Assistant.",
          "noRecommended": "Nenašli sa žiadne odporúčané externé binary sensory.",
          "noOther": "Nenašli sa žiadne ďalšie binary sensory."
        },
        "actions": {
          "addAsAlarmSensor": "Pridať ako alarmový senzor",
          "manageInSensors": "Spravovať v Senzoroch",
          "viewInSensors": "Zobraziť v Senzoroch",
          "alreadyRepresented": "Už zastúpené",
          "addManualAlarmSensor": "Pridať ručný alarmový senzor",
          "manageInMqttManager": "Spravovať v Správcovi MQTT",
          "manageInRfBridge": "Spravovať v RF Bridge"
        },
        "typesHelp": "Čo znamenajú tieto typy?"
      },
      "eventSources": {
        "title": "Zdroje udalostí",
        "description": "Pripojte entity udalostí Home Assistant, napríklad tlačidlá, zvončeky, diaľkové ovládače alebo jednorazové akcie, aby sa ich udalosti dali premeniť na aktivitu alarmových senzorov.",
        "help": "Zdroje udalostí sa nesprávajú ako bežné senzory otvorené/zatvorené. Spustia sa, keď nastane udalosť, a potom sa vrátia do čakania na ďalšiu udalosť.",
        "sections": {
          "connected": "Pripojené zdroje udalostí",
          "available": "Dostupné zdroje udalostí",
          "manual": "Ručný zdroj udalostí"
        },
        "actions": {
          "addEventSource": "Pridať zdroj udalostí",
          "manageNormalization": "Spravovať normalizáciu",
          "addManualEventSource": "Pridať ručný zdroj udalostí"
        },
        "lastLabel": "posledné",
        "typesLabel": "typy"
      },
      "notificationDevices": {
        "title": "Zariadenia na upozornenia",
        "description": "Spravujte ciele aplikácie Companion, push upozornení prehliadača HTML5, entít notify, starších služieb a výstupov udalostí.",
        "help": "Objavte ciele upozornení z Home Assistant a potom ich skontrolujte a zapnite v RUBISE. Ručné služby a výstupy udalostí zostávajú dostupné pre integrácie, ktoré sa nedajú objaviť.",
        "sections": {
          "mobile": "Objavené ciele upozornení",
          "manual": "Ručné služby upozornení",
          "customEvents": "Ciele upozornení vlastných udalostí"
        },
        "actions": {
          "configureInNotifications": "Nastaviť v Upozorneniach",
          "addManualNotifyService": "Pridať ručnú službu notify",
          "addCustomEventTarget": "Pridať cieľ vlastnej udalosti",
          "removeFromRubise": "Odstrániť z RUBISE",
          "restore": "Obnoviť",
          "deletePermanently": "Odstrániť natrvalo",
          "completeSetup": "Dokončiť nastavenie",
          "manage": "Spravovať",
          "editEventTarget": "Upraviť udalosť"
        },
        "lifecycle": {
          "removedTitle": "Odstránené zariadenia",
          "removedDescription": "Vylúčené ciele zostávajú uložené, aby ich objavovanie nemohlo pridať znova. Sú vypnuté a odpojené od každej trasy RUBISE.",
          "empty": "Žiadne odstránené zariadenia na upozornenia.",
          "removedAt": "Odstránené: {{time}}",
          "stableId": "Stabilné ID: {{id}}",
          "notAvailable": "Nedostupné",
          "feedback": {
            "removed": "Zariadenie odstránené z RUBISE a odpojené živé odkazy: {{count}}. Bezpečné trasy sa uložili na obnovu.",
            "removed_one": "Zariadenie odstránené z RUBISE a odpojený živý odkaz: {{count}}. Bezpečné trasy sa uložili na obnovu.",
            "removed_few": "Zariadenie odstránené z RUBISE a odpojené živé odkazy: {{count}}. Bezpečné trasy sa uložili na obnovu.",
            "restored": "Zariadenie obnovené vypnuté. Bezpečné trasy obnovené: {{restored}}; konflikty: {{conflicts}} a ručné závislosti: {{manual}} stále vyžadujú kontrolu.",
            "purged": "Konfigurácia zariadenia bola natrvalo odstránená. História doručovania zostáva dostupná. Pozastavené pravidlá, ktoré od neho závisely, teraz vyžadujú ručnú opravu.",
            "restoredStillOff": "Zariadenie je obnovené, ale stále vypnuté, takže zatiaľ nič nedostáva. Zapnite ho, keď budete pripravení.",
            "turnOn": "Zapnúť"
          },
          "dialog": {
            "title": "Odstrániť zariadenie na upozornenia z RUBISE?",
            "detach": "Cieľ sa vypne a odpojí od všetkých trás upozornení RUBISE.",
            "discovery": "Objavovanie si vylúčenie zapamätá a tento cieľ znova nepridá ani nezapne.",
            "homeAssistant": "Podkladová entita, zariadenie, služba alebo registrácia prehliadača HTML5 v Home Assistant sa neodstráni.",
            "restore": "Neskôr ho môžete obnoviť, ale vráti sa vypnuté a bez trás."
          },
          "purgeDialog": {
            "title": "Natrvalo odstrániť toto odstránené zariadenie?",
            "warning": "Tým sa natrvalo odstráni konfigurácia zariadenia RUBISE, uložené predvoľby a prepísania šablón správ špecifické pre zariadenie. Nedá sa to obnoviť.",
            "history": "Existujúca história doručovania upozornení sa zachová.",
            "homeAssistant": "Podkladová entita, zariadenie, služba alebo registrácia prehliadača HTML5 v Home Assistant sa neodstráni.",
            "suppression": "Pri cieľoch objavených v Home Assistant si RUBISE ponechá iba skrytú značku potlačenia, aby objavovanie nemohlo zariadenie znova vytvoriť."
          },
          "preview": {
            "automatic": "Zmeny trás bezpečné pre závislosti",
            "manual": "Ručné opätovné schválenie alebo natrvalo odvolaný stav",
            "routeCount": "Bezpečných väzieb trás, ktoré sa dajú automaticky odpojiť alebo obnoviť: {{count}}.",
            "routeCount_one": "Bezpečná väzba trasy, ktorú sa dá automaticky odpojiť alebo obnoviť: {{count}}.",
            "routeCount_few": "Bezpečné väzby trás, ktoré sa dajú automaticky odpojiť alebo obnoviť: {{count}}.",
            "sensorAlerts": "Pravidlá Upozornení senzorov, ktoré sa môžu pozastaviť alebo obnoviť podľa použiteľných zapnutých cieľov: {{count}}.",
            "sensorAlerts_one": "Pravidlo Upozornení senzorov, ktoré sa môže pozastaviť alebo obnoviť podľa použiteľných zapnutých cieľov: {{count}}.",
            "sensorAlerts_few": "Pravidlá Upozornení senzorov, ktoré sa môžu pozastaviť alebo obnoviť podľa použiteľných zapnutých cieľov: {{count}}.",
            "conflicts": "Trasy, ktoré sa nedajú automaticky obnoviť, pretože ich vlastník bol upravený alebo odstránený: {{count}}.",
            "conflicts_one": "Trasa, ktorú sa nedá automaticky obnoviť, pretože jej vlastník bol upravený alebo odstránený: {{count}}.",
            "conflicts_few": "Trasy, ktoré sa nedajú automaticky obnoviť, pretože ich vlastník bol upravený alebo odstránený: {{count}}."
          },
          "restoreDialog": {
            "title": "Obnoviť toto zariadenie na upozornenia do RUBISE?",
            "manual": "Dôveryhodné oprávnenie bez PIN, oprávnenie Rýchleho zastrážiť a odvolané akcie za behu sa nikdy neobnovujú automaticky.",
            "disabled": "Zariadenie sa vráti vypnuté. Trasy sa môžu obnoviť, ale doručovanie sa nezačne, kým správca zariadenie nezapne."
          }
        },
        "html5": {
          "status": {
            "available": "Dostupné",
            "entityMissing": "Entita chýba",
            "disabled": "Vypnuté",
            "unknown": "Stav neznámy",
            "pendingReload": "Prebieha opätovné načítanie",
            "subscriptionExpired": "Odber vypršal",
            "registrationRemoved": "Registrácia odstránená",
            "replacementAvailable": "Dostupná náhrada",
            "temporarilyUnavailable": "Dočasne nedostupné"
          },
          "actions": {
            "sendTest": "Odoslať test",
            "repair": "Opraviť",
            "addTarget": "Pridať cieľ",
            "useReplacement": "Použiť náhradu",
            "reload": "Znova načítať integráciu",
            "registrationReady": "Zaregistroval som tento prehliadač",
            "recheck": "Skontrolovať znova"
          },
          "repair": {
            "stepsTitle": "Kroky obnovy",
            "manualPath": "Ručná cesta: {{path}}.",
            "chooseReplacement": "Vybrať náhradu",
            "endpoint": "Novo objavený koncový bod HTML5",
            "stepRegister": "Povoľte upozornenia a znova zaregistrujte push upozornenia prehliadača HTML5.",
            "stepOpen": "Otvorte Home Assistant v prehliadači, ktorý má dostávať upozornenia.",
            "stepRecheck": "Vráťte sa sem a vyberte Skontrolovať znova. Ak sa objaví nový koncový bod, nahraďte nižšie uložený koncový bod.",
            "preserveReferences": "Náhrada mení iba koncový bod Home Assistant. Stabilné ID cieľa RUBISE a všetky existujúce odkazy sa zachovajú.",
            "title": "Opraviť cieľ push upozornení prehliadača"
          },
          "candidates": {
            "available": "Dostupné na pridanie",
            "title": "Nové registrácie prehliadača",
            "description": "Tieto koncové body HTML5 sú viditeľné v Home Assistant, ale nie sú nastavené v RUBISE. Pred pridaním skontrolujte názov prehliadača; RUBISE nikdy nehádá vlastníctvo podľa názvu."
          },
          "lastFailure": "Posledné zlyhanie odoslania: {{time}}",
          "feedback": {
            "rechecked": "Stav prevádzky znova skontrolovaný.",
            "reloaded": "HTML5 Push Notifications boli znova načítané a stav prevádzky znova skontrolovaný.",
            "reloadUnavailable": "Automatické opätovné načítanie nebolo dostupné. Otvorte {{path}}, načítajte ho znova a potom znova skontrolujte.",
            "testAccepted": "Home Assistant prijal testovaciu požiadavku. To nedokazuje, že ju prehliadač zobrazil.",
            "testConfirmed": "Prehliadač potvrdil príjem testovacieho upozornenia.",
            "testUnconfirmed": "Poskytovateľ push upozornení Home Assistant test prijal, ale RUBISE do 3 sekúnd nedostal potvrdenie z prehliadača. Skontrolujte povolenia upozornení v prehliadači a operačnom systéme, údaje stránky a service worker a spracovanie HTTPS a WebSocket v reverznom proxy.",
            "registrationReady": "Registrácia prehliadača zaznamenaná. Znova načítajte HTML5 Push Notifications a potom znova skontrolujte nový koncový bod.",
            "replaced": "Náhrada uložená. Existujúce skupiny, pravidlá a šablóny stále odkazujú na ten istý cieľ RUBISE."
          },
          "reason": {
            "available": "Home Assistant momentálne sprístupňuje tento cieľ push upozornení prehliadača.",
            "entityMissing": "Uložená entita upozornení Home Assistant momentálne nie je načítaná.",
            "registrationRemoved": "Predchádzajúca registrácia prehliadača už v Home Assistant nie je prítomná.",
            "disabled": "Táto entita upozornení je vypnutá v registri entít Home Assistant.",
            "unknown": "RUBISE nevedel zistiť aktuálny stav prevádzky tohto cieľa.",
            "pendingReload": "RUBISE požiadal Home Assistant o opätovné načítanie HTML5 Push Notifications a čaká na zosúladenie.",
            "temporarilyUnavailable": "Uložený cieľ je dočasne nedostupný. Jeho konfigurácia a odkazy sú zachované.",
            "replacementAvailable": "Je dostupná nová nenastavená registrácia prehliadača. Pred nahradením uloženého koncového bodu ju skontrolujte.",
            "subscriptionExpired": "Odber prehliadača odmietol odoslanie ako vypršaný. Znova zaregistrujte push upozornenia prehliadača a potom nahraďte tento cieľ novým koncovým bodom."
          },
          "manualPath": "Nastavenia > Zariadenia a služby > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Osobný",
            "notification_only": "Iba upozornenia",
            "shared_alarm_interface": "Alarmový panel"
          },
          "configured": "nastavené",
          "notConfigured": "nenastavené",
          "summary": "{{profile}} · zabezpečené akcie: {{status}}",
          "configure": "Nastaviť v Správe prístupových údajov"
        },
        "setup": {
          "assignedUser": "Priradený používateľ RUBISE",
          "usageProfile": "Profil používania zariadenia",
          "pinFallback": "Povoliť náhradu cez PIN RUBISE",
          "testSeverity": "Závažnosť testu",
          "sendTest": "Odoslať test",
          "browserPush": "Push upozornenia prehliadača",
          "unassigned": "Nepriradené",
          "total": "Spolu cieľov",
          "delivery": "Prijímať upozornenia RUBISE na tomto zariadení",
          "companionDevices": "Zariadenia aplikácie Companion",
          "testTitle": "Otestovať cieľ upozornení",
          "otherServices": "Iné služby upozornení",
          "companionSecurity": "Zabezpečenie osobného zariadenia Companion",
          "secureApproval": "Povoliť zabezpečené schvaľovanie zariadením",
          "title": "Nastaviť cieľ upozornení",
          "noBrowserPush": "Nie sú nastavené žiadne ciele push upozornení prehliadača.",
          "deliveryHelp": "Keď je zapnuté, RUBISE odosiela na toto zariadenie správy alarmu a systému. Vypnutím sa upozornenia pozastavia bez odstránenia jeho nastavenia.",
          "securityHelp": "Schvaľovanie chránených akcií je citlivé na bezpečnosť a ukladá sa okamžite cez Správu prístupových údajov s kontrolou správcu a Zámku konfigurácie.",
          "effectiveMode": "Účinný režim",
          "addTarget": "Pridať cieľ",
          "transport": "Prenos",
          "useDeviceDefault": "Použiť predvolené zariadenia",
          "readiness": "Pripravenosť nastavenia",
          "overrideApplied": "Prepísanie hlasitosti použité",
          "receipt": "Stav potvrdenia",
          "testConfirmed": "Cieľ potvrdil príjem testovacieho upozornenia.",
          "testAccepted": "Home Assistant test prijal. Skontrolujte cieľ, či sa zobrazil.",
          "testKind": "Typ testu",
          "testActionable": "Tlačidlá akcií",
          "testPlain": "Obyčajné upozornenie",
          "testPlainHelp": "Testuje základné doručenie bez tlačidiel akcií.",
          "testActionableHelp": "Odošle neškodné tlačidlo Otvoriť RUBISE. Nezastráži, neodstráži, nepotvrdí ani nevymaže nič.",
          "testUnconfirmed": "Home Assistant dokončil požiadavku na odoslanie, ale RUBISE nedostal potvrdenie zo zariadenia. Skontrolujte registráciu upozornení aplikácie Companion, povolenia a diagnostiku push.",
          "essentials": "Základné",
          "appRegistration": "Registrácia aplikácie",
          "appRegistrationHelp": "Vyberte čakajúcu registráciu aplikácie RUBISE zobrazenú na telefóne, ktorý nastavujete.",
          "selectAppRegistration": "Vybrať registráciu aplikácie",
          "appRegistrationRequired": "Vyberte čakajúcu registráciu aplikácie RUBISE pre tento cieľ upozornení.",
          "saveAndVerify": "Uložiť a overiť",
          "appTitle": "Nastaviť aplikáciu RUBISE",
          "savingAndVerifying": "Ukladá sa a overuje…",
          "advancedSecurity": "Pravidlo chránených akcií",
          "readinessNotChecked": "Uložte a overte, aby sa toto zariadenie skontrolovalo.",
          "saveFailed": "Nastavenie aplikácie Companion sa nepodarilo uložiť.",
          "verifiedReady": "Nastavenie bolo uložené a toto zariadenie je pripravené.",
          "advanced": "Rozšírené nastavenia upozornení a zabezpečenia",
          "verifiedAttention": "Nastavenie bolo uložené, ale jedna alebo viac kontrol pripravenosti vyžaduje pozornosť.",
          "userRequired": "Pre profily rozhrania alarmu Osobný alebo Zdieľaný vyberte priradeného používateľa RUBISE.",
          "deliveryReadinessHelp": "Overenie kontroluje doručovanie a požiadavky pre vybraný profil používania.",
          "readinessHelp": "Každá kontrola musí prejsť, než toto osobné zariadenie môže bezpečne schvaľovať chránené akcie alarmu.",
          "savedVerificationFailed": "Nastavenie bolo uložené, ale pripravenosť sa nepodarilo skontrolovať. Skontrolujte pripojenie a skúste overenie znova.",
          "partialSave": "Zabezpečenie Companion bolo uložené, ale nastavenia upozornení nie. Uložený bezpečnostný stav sa obnovil; skontrolujte chybu a uložte znova.",
          "reviewStep": "Kontrola",
          "previous": "Späť",
          "next": "Ďalej",
          "identityStep": "Identita",
          "alertsStep": "Upozornenia a zabezpečenie",
          "progressLabel": "Priebeh nastavenia zariadenia",
          "staleConflict": "Toto nastavenie sa počas úprav zmenilo inde. Váš koncept sa zachoval. Pred ďalším uložením skontrolujte tieto polia: {{fields}}"
        },
        "status": {
          "ready": "Pripravené",
          "setupRequired": "Vyžaduje nastavenie",
          "needsAttention": "Vyžaduje pozornosť"
        },
        "summary": {
          "user": "Používateľ: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Doručovanie: {{status}}",
          "secureActions": "Zabezpečené akcie: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registrácie aplikácií",
          "description": "Spravujte inštalácie aplikácie RUBISE, ktoré sa pripojili k tejto inštancii Home Assistant. Oprávnenie registrácie je oddelené od doručovania upozornení na cieľ.",
          "status": {
            "pending": "Čaká na nastavenie",
            "active": "Aktívna",
            "signed_out": "Odhlásená",
            "disabled": "Vypnutá",
            "revoked": "Odvolaná"
          },
          "select": "Vybrať {{name}}",
          "reportedName": "Nahlásený názov zariadenia: {{name}}",
          "platformVersion": "{{platform}} · aplikácia {{version}}",
          "lastSeen": "Naposledy videné: {{time}}",
          "stableId": "ID registrácie: {{id}}",
          "assignedUser": "Priradený používateľ: {{user}}",
          "linkedTarget": "Cieľ upozornení: {{target}}",
          "notLinked": "Nepripojené",
          "revokedAt": "Odvolané: {{time}}",
          "manageTarget": "Spravovať cieľ",
          "rename": "Premenovať",
          "enable": "Znova zapnúť",
          "disable": "Vypnúť",
          "revoke": "Odvolať",
          "selected": "Vybraných čakajúcich registrácií: {{count}}",
          "selected_one": "Vybraná čakajúca registrácia: {{count}}",
          "selected_few": "Vybrané čakajúce registrácie: {{count}}",
          "revokeSelected": "Odvolať vybrané",
          "empty": "Zatiaľ sa nepripojila žiadna registrácia aplikácie RUBISE.",
          "revokedTitle": "Rozšírené · História registrácií",
          "revokedDescription": "Odvolané záznamy sú skryté v hlavnom zozname zariadení a po nastavenej dobe uchovávania sa automaticky vymažú.",
          "noRevoked": "Žiadne registrácie neboli odvolané.",
          "feedback": {
            "set_alias": "Názov registrácie uložený.",
            "disable": "Vypnutých registrácií: {{count}}.",
            "disable_one": "Vypnutá registrácia: {{count}}.",
            "disable_few": "Vypnuté registrácie: {{count}}.",
            "enable": "Znova zapnutých registrácií: {{count}}.",
            "enable_one": "Znova zapnutá registrácia: {{count}}.",
            "enable_few": "Znova zapnuté registrácie: {{count}}.",
            "revoke": "Odvolaných a od RUBISE odpojených registrácií: {{count}}.",
            "revoke_one": "Odvolaná a od RUBISE odpojená registrácia: {{count}}.",
            "revoke_few": "Odvolané a od RUBISE odpojené registrácie: {{count}}.",
            "reject_takeover": "Žiadosť o zmenu účtu odmietnutá.",
            "approve_takeover": "Zmena účtu schválená. Zariadenie musí nastavenie dokončiť znova.",
            "deny_role_request": "Žiadosť o rolu zamietnutá. Existujúca schválená rola sa nemení.",
            "approve_targetless_panel": "Alarmový panel schválený. Doručovanie upozornení zostáva nepripojené.",
            "sos_button_on": "Tlačidlo SOS zapnuté pre tento telefón.",
            "sos_button_off": "Tlačidlo SOS vypnuté pre tento telefón."
          },
          "manageFailed": "Zmenu registrácie aplikácie sa nepodarilo uložiť.",
          "noTarget": "RUBISE zatiaľ nemohol vytvoriť cieľ nastavenia pre túto registráciu aplikácie. Nechajte aplikáciu pripojenú a skúste Dokončiť nastavenie znova.",
          "renameTitle": "Premenovať registráciu aplikácie",
          "selectTargetTitle": "Vybrať cieľ upozornení",
          "revokeTitle": "Odvolať registrácie aplikácií ({{count}})?",
          "revokeTitle_one": "Odvolať registráciu aplikácie ({{count}})?",
          "revokeTitle_few": "Odvolať registrácie aplikácií ({{count}})?",
          "alias": "Alias správcu",
          "aliasHelp": "Tento názov sa ukladá iba v RUBISE a pri opätovnom pripojení aplikácie sa neprepíše. Ak ho necháte prázdny, použije sa nahlásený názov zariadenia.",
          "selectTargetHelp": "Vyberte cieľ upozornení Home Assistant pre {{name}}.",
          "notificationTarget": "Cieľ upozornení",
          "revokeWarning": "Odvolanie je konečné. Prístup RUBISE, zaregistrované kľúče, priradenia a čakajúce zabezpečené schválenia pre vybrané registrácie sa odstránia.",
          "haRegistrationRemains": "RUBISE z Home Assistant odstráni aj zariadenie tohto telefónu a jeho senzory. Zariadenia Home Assistant Companion to neovplyvní.",
          "confirmRevoke": "Odvolať registráciu",
          "ready": "Pripravené",
          "setupRequired": "Vyžaduje nastavenie",
          "offline": "Offline",
          "needsAttention": "Vyžaduje pozornosť",
          "advancedDiagnostics": "Rozšírená diagnostika",
          "saveRetention": "Uložiť nastavenia uchovávania",
          "haCleanup": "Vyčistiť zariadenia aplikácie v Home Assistant",
          "haCleanupHelp": "Odstráni zariadenia a senzory, ktoré po sebe zanechali staré alebo nahradené prihlásenia aplikácie RUBISE v Home Assistant. Zariadenia Home Assistant Companion sa nikdy nedotknú.",
          "haCleanupConfirm": "Odstrániť z Home Assistant zastarané zariadenia aplikácie RUBISE ({count})? {names}",
          "haCleanupNone": "V Home Assistant nie sú žiadne zastarané zariadenia aplikácie RUBISE.",
          "haCleanupDone": "Z Home Assistant sa odstránili zastarané zariadenia aplikácie RUBISE ({count}).",
          "signedOut": "Odhlásené",
          "revocationReason": "Dôvod: {{reason}}",
          "rejectTakeover": "Odmietnuť žiadosť",
          "historyPage": "Strana {{page}} z {{pages}}",
          "notificationReady": "Upozornenia RUBISE pripravené",
          "registrationHistory": "História registrácií",
          "notificationPaused": "Upozornenia RUBISE pozastavené",
          "approveTakeover": "Schváliť zmenu účtu",
          "rejectTakeoverTitle": "Odmietnuť túto zmenu účtu?",
          "lastTrustedActivity": "Posledná dôveryhodná aktivita: {{time}}",
          "approveTakeoverTitle": "Schváliť túto zmenu účtu?",
          "revokedRetention": "Uchovávanie odvolaných záznamov (dni)",
          "inactiveExpiry": "Platnosť neaktívnej registrácie (dni)",
          "rejectTakeoverWarning": "Žiadajúci účet nezíska žiadne oprávnenie. Súčasná registrácia a priradenie zostanú nezmenené.",
          "retentionConfirm": "Registrácie, ktoré už prekročili {{days}} dní nečinnosti a budú okamžite odvolané: {{count}}. Použiť túto kratšiu platnosť?",
          "retentionConfirm_one": "Registrácia, ktorá už prekročila {{days}} dní nečinnosti a bude okamžite odvolaná: {{count}}. Použiť túto kratšiu platnosť?",
          "retentionConfirm_few": "Registrácie, ktoré už prekročili {{days}} dní nečinnosti a budú okamžite odvolané: {{count}}. Použiť túto kratšiu platnosť?",
          "retentionHelp": "Čakajúce, aktívne a odhlásené zariadenia sa odvolajú po 1–365 dňoch nečinnosti. Vypnuté zariadenia sú vyňaté. Podrobnosti o odvolaných sa uchovávajú 7–365 dní.",
          "approveTakeoverWarning": "Predchádzajúce priradenie a každý prevádzkový kľúč zariadenia sa odstránia. Nový účet Home Assistant musí dokončiť nastavenie, než získa akékoľvek oprávnenie RUBISE.",
          "orphanedTransport": "Nahradený prenos mobilnej aplikácie Home Assistant sa nepodarilo automaticky odstrániť. Nemá žiadne oprávnenie RUBISE; starý záznam zariadenia Home Assistant odstráňte počas údržby.",
          "takeoverPending": "Opätovné pripojenie z iného používateľa Home Assistant bolo týmto zariadením overené {{time}}. Nebolo prenesené žiadne oprávnenie. Skontrolujte účet a ak je zmena očakávaná, túto registráciu odvolajte.",
          "denyRoleRequest": "Zamietnuť žiadosť o rolu",
          "effectiveRole": "Schválená rola: {{role}}",
          "approveWithoutNotifications": "Schváliť bez upozornení",
          "roleRequestPending": "Požadovaná rola: {{role}}. Ovládanie alarmu je pozastavené, kým sa táto žiadosť nevyrieši v nastavení zariadenia.",
          "denyRoleConfirm": "Zamietnuť žiadosť o rolu {{role}}? Súčasná schválená rola a registrácia zariadenia sa zachovajú.",
          "disabled": "Vypnuté",
          "manageRegistration": "Spravovať registráciu",
          "sosButton": {
            "title": "Tlačidlo SOS",
            "confirm": "Tento telefón bude zobrazovať tlačidlo SOS. Podržanie vyvolá núdzu. PIN nie je potrebný.",
            "limit": "V tomto vydaní iba osobné telefóny.",
            "hiddenUntilOn": "Kým nie je SOS zapnuté, tlačidlo zostáva skryté."
          },
          "notifyNameConflict": "Táto registrácia RUBISE a iná aplikácia v tom istom telefóne, zvyčajne Home Assistant Companion, zdieľajú názov notify Home Assistant {{service}}. Automatizácie, ktoré ho používajú, môžu zasiahnuť nesprávnu aplikáciu. Odvolajte túto registráciu, ak aplikácia RUBISE už nie je nainštalovaná, alebo otvorte aplikáciu RUBISE, aby sa zaregistrovala pod vlastným názvom.",
          "replacedTargetOff": "Tento telefón prevzal upozornenia od zariadenia {{name}}, ktoré stále nedostáva žiadne upozornenia.",
          "bringBackReplaced": "Vrátiť {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Zariadenie je aktívne",
            "help": "Obnovte toto zariadenie, ak bolo odstránené z RUBISE."
          },
          "target_available": {
            "label": "Home Assistant sa vie spojiť s aplikáciou",
            "help": "Otvorte aplikáciu a skontrolujte jej registráciu upozornení Home Assistant a povolenia."
          },
          "user_assigned": {
            "label": "Je priradený používateľ RUBISE",
            "help": "Vyberte osobu, ktorá toto zariadenie vlastní alebo používa."
          },
          "personal_profile": {
            "label": "Je vybraný osobný profil",
            "help": "Zabezpečené schvaľovanie zariadením vyžaduje osobný profil."
          },
          "target_enabled": {
            "label": "Upozornenia RUBISE sú zapnuté",
            "help": "Zapnite Prijímať upozornenia RUBISE na tomto zariadení a potom znova uložte."
          },
          "secure_action_enabled": {
            "label": "Zabezpečené schvaľovanie zariadením je zapnuté",
            "help": "Zapnite zabezpečené schvaľovanie zariadením pre chránené akcie alarmu."
          },
          "capability_supported": {
            "label": "Overené akcie sú podporované",
            "help": "Aktualizujte alebo znova zaregistrujte aplikáciu RUBISE, aby Home Assistant hlásil podporu overených akcií."
          },
          "restore_reconciled": {
            "label": "Obnovený bezpečnostný stav je zosúladený",
            "help": "Po obnove zálohy skontrolujte a uložte priradenie zariadenia."
          },
          "user_access": {
            "label": "Priradený používateľ má momentálne prístup",
            "help": "Skontrolujte plán prístupu a povolenia používateľa."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Dvere / brána",
          "description": "Hlási, či sú dvere, brána alebo podobný kontaktný senzor otvorené alebo zatvorené. Zvyčajne spúšťa alarm, keď sa otvorí."
        },
        "window": {
          "label": "Okno",
          "description": "Hlási, či je kontaktný senzor okna otvorený alebo zatvorený. Zvyčajne spúšťa alarm, keď sa otvorí."
        },
        "opening": {
          "label": "Otvor",
          "description": "Hlási, či sú dvere, okno, poklop alebo podobný otvor otvorené alebo zatvorené."
        },
        "motion": {
          "label": "Pohyb",
          "description": "Hlási pohyb. Zvyčajne spúšťa alarm, keď sa pohyb aktivuje."
        },
        "occupancy": {
          "label": "Obsadenosť",
          "description": "Hlási prítomnosť alebo obsadenosť. Zvyčajne spúšťa alarm, keď sa prítomnosť aktivuje."
        },
        "vibration": {
          "label": "Vibrácie",
          "description": "Hlási otrasy, sabotáž, náraz alebo pohyb chráneného predmetu."
        },
        "smoke": {
          "label": "Dym",
          "description": "Hlási zistenie dymu. Zvyčajne sa používa pre bezpečnostné upozornenia a naliehavé oznámenia."
        },
        "moisture": {
          "label": "Vlhkosť / únik vody",
          "description": "Hlási zistenie vody alebo vlhkosti. Zvyčajne sa používa pre bezpečnostné upozornenia alebo reakcie automatizácií."
        },
        "gas": {
          "label": "Plyn",
          "description": "Hlási zistenie nebezpečného plynu. Zvyčajne sa používa pre bezpečnostné upozornenia a naliehavé oznámenia."
        },
        "carbonMonoxide": {
          "label": "Oxid uhoľnatý",
          "description": "Hlási zistenie oxidu uhoľnatého. Zvyčajne sa používa pre bezpečnostné upozornenia a naliehavé oznámenia."
        },
        "tamper": {
          "label": "Sabotáž",
          "description": "Hlási, že senzor alebo zariadenie mohli byť otvorené, presunuté alebo sabotované."
        },
        "battery": {
          "label": "Batéria",
          "description": "Hlási stav slabej batérie. Zvyčajne užitočné pre upozornenia na údržbu, nie ako spúšťač alarmu pri vlámaní."
        },
        "unknown": {
          "label": "Neznáme",
          "description": "Entita nezverejňuje rozpoznanú triedu zariadenia. Stále ju môžete pridať ručne, ale overte, ktorý stav sa má považovať za aktívny."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Svetlo",
          "description": "Dá sa zapnúť/vypnúť a môže podporovať jas, farbu alebo efekty."
        },
        "switch": {
          "label": "Spínač",
          "description": "Jednoduché zariadenie zapnúť/vypnúť, napríklad relé sirény, zásuvka alebo sieťový vypínač."
        },
        "button": {
          "label": "Tlačidlo",
          "description": "Okamžitá akcia, napríklad reštart, impulz, test alebo spúšťač. Tlačidlá nezostávajú zapnuté ani vypnuté."
        },
        "script": {
          "label": "Skript",
          "description": "Spustí skript Home Assistant. Užitočné pre zložité reakcie alarmu."
        },
        "scene": {
          "label": "Scéna",
          "description": "Aktivuje uloženú scénu Home Assistant."
        },
        "siren": {
          "label": "Siréna",
          "description": "Ovláda entitu sirény, ak je dostupná. Užitočné pre reakcie spúšťané alarmom."
        },
        "select": {
          "label": "Výber",
          "description": "Pokročilá ovládateľná entita s voliteľnými možnosťami. Použite len vtedy, ak rozumiete správaniu zariadenia."
        },
        "number": {
          "label": "Číslo",
          "description": "Pokročilá ovládateľná entita s číselnými hodnotami. Použite len vtedy, ak rozumiete správaniu zariadenia."
        }
      },
      "badges": {
        "connected": "Pripojené",
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "unknown": "Neznáme",
        "rubiseEntity": "Entita RUBISE",
        "sourceManaged": "Spravované zdrojom",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrovaný RF Bridge",
        "externalRfBridge": "Externý RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binary sensory RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensory sprístupnené integrovaným RF Bridge. Zobrazujú sa iba vtedy, keď je zapnuté sprístupnenie binary sensorov RF Bridge."
      },
      "sourceManaged": {
        "title": "Binary sensory spravované zdrojom",
        "description": "Tieto entity generujú alebo spravujú zdroje RUBISE Home Alarm, ako sú MQTT alebo RF Bridge. Predvolene sú tu skryté, aby sa predišlo duplicitným väzbám.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Externý RF Bridge",
          "haEntity": "Entita HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Neznáme"
        },
        "actions": {
          "manageMqtt": "Spravovať v Správcovi MQTT",
          "manageRfBridge": "Spravovať v RF Bridge",
          "manageSensors": "Spravovať v Senzoroch",
          "internalSource": "Interný zdroj",
          "unknownSource": "Neznámy zdroj"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Natrvalo odstrániť túto odstránenú entitu z RUBISE?",
        "homeAssistantUnchanged": "Podkladová entita alebo zariadenie Home Assistant sa neodstráni.",
        "purgedFeedback": "Odstránená entita bola natrvalo vymazaná z úložiska RUBISE. Ak v Home Assistant stále existuje, môže byť objavená znova.",
        "excludeWarning": "Odstrániť túto entitu z RUBISE? Jej živé väzby RUBISE sa odpoja a zostane dostupná v Odstránených zariadeniach na obnovenie.",
        "purgeWarning": "Tým sa odstráni uložené vylúčenie a nedá sa to vrátiť. Ak entita v Home Assistant stále existuje, objavovanie ju môže ponúknuť znova ako nového kandidáta.",
        "excludedFeedback": "Entita bola odstránená z RUBISE. Odpojené živé väzby: {{count}}.",
        "excludedFeedback_one": "Entita bola odstránená z RUBISE. Odpojená živá väzba: {{count}}.",
        "excludedFeedback_few": "Entita bola odstránená z RUBISE. Odpojené živé väzby: {{count}}.",
        "restoredFeedback": "Entita bola obnovená do objavovania. Skontrolujte a znova zapnite ju, než bude môcť spúšťať trasy alarmu."
      },
      "lifecycle": {
        "sosUse": "Zdroje spustenia SOS, ktoré používajú tento senzor: {{count}}. Kým je odstránený, nemôžu spustiť SOS, a vymazanie natrvalo ich zmaže.",
        "recoveryUnavailable": "Uložené nastavenia tejto položky chýbajú, preto ju nemožno obnoviť. Zvoľte „{{purge}}“, potom „{{forget}}“ v časti „{{suppressed}}“ a pridajte ju znova.",
        "views": {
          "active": "Aktívne",
          "suppressed": "Potlačené",
          "needs_attention": "Vyžaduje pozornosť",
          "excluded": "Vylúčené"
        },
        "types": {
          "action_target": "Akcia alarmu",
          "notification_target": "Cieľ upozornení",
          "alarm_sensor": "Alarmový senzor",
          "event_source": "Zdroj udalostí",
          "credential_reader": "Čítačka prístupových údajov"
        },
        "actions": {
          "enable": "Zapnúť",
          "disable": "Vypnúť",
          "restore": "Obnoviť",
          "purge": "Vymazať natrvalo",
          "forget": "Zabudnúť",
          "exclude": "Vylúčiť"
        },
        "selectResource": "Vybrať {{name}}",
        "selected": "Vybraných: {{count}}",
        "selected_one": "Vybraný: {{count}}",
        "selected_few": "Vybrané: {{count}}",
        "viewsLabel": "Zobrazenia životného cyklu",
        "title": "Centrum životného cyklu",
        "previewTitle": "Skontrolovať zmeny životného cyklu",
        "empty": "Žiadne zdroje nezodpovedajú tomuto zobrazeniu životného cyklu.",
        "confirm": {
          "enable": "Používanie za behu sa obnoví. Nezmenené závislosti sa obnovia, len keď je každý požadovaný zdroj aktívny a zapnutý.",
          "disable": "Používanie za behu sa pozastaví, ale uložené závislosti zostanú pripojené.",
          "forget": "Náhrobok potlačenia sa natrvalo odstráni. Objavovanie môže tento zdroj opäť ponúknuť.",
          "restore": "Zdroj sa obnoví vypnutý. Pravidlá, ktoré od neho závisia, zostanú pozastavené, kým nestlačíte Zapnúť. Nezmenené bezpečné väzby sa obnovia hneď; bezpečnostné oprávnenie stále vyžaduje ručné schválenie.",
          "purge": "Konfigurácia a údaje na obnovu sa natrvalo odstránia. Zostane minimálny náhrobok, aby zdroj nemohlo objavovanie znova vytvoriť.",
          "exclude": "Zdroj sa vypne, odpojí od živého používania a potlačí sa jeho objavovanie. Bezpečné väzby sa ponechajú pre obnovenie s kontrolou konfliktov."
        },
        "previewDescription": "Skontrolujte akciu {{action}} pre zdrojov: {{count}}. Celá dávka uspeje, alebo sa neuloží žiadna zmena.",
        "previewDescription_one": "Skontrolujte akciu {{action}} pre zdroj: {{count}}. Celá dávka uspeje, alebo sa neuloží žiadna zmena.",
        "previewDescription_few": "Skontrolujte akciu {{action}} pre zdroje: {{count}}. Celá dávka uspeje, alebo sa neuloží žiadna zmena.",
        "description": "Spravujte všeobecné zdroje RUBISE na jednom mieste. Zdroje Správcu ESPHome a RF Bridge zostávajú vo vlastných paneloch.",
        "providers": {
          "manual": "Ručne",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikácia Companion",
          "mobile_app": "Mobilná aplikácia",
          "ha_entity": "Entita Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Štítok Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Stav neznámy",
          "runtime": "Za behu",
          "available": "Dostupné",
          "unavailable": "Nedostupné"
        }
      },
      "dialogs": {
        "activeStates": "Aktívne stavy (oddelené čiarkou)",
        "activeStatesHelp": "Predvolené: on",
        "addAlarmInput": "Pridať vstup alarmu",
        "addCustomEvent": "Pridať vlastnú udalosť",
        "addCustomTarget": "Pridať vlastný cieľ",
        "addEvent": "Pridať udalosť",
        "addSensorSource": "Pridať ako zdroj senzora",
        "addTarget": "Pridať cieľ",
        "bind": "Priradiť",
        "bindHeading": "Priradiť — {{name}}",
        "createNewSensor": "Vytvoriť nový senzor",
        "customEventIntro": "Vlastné udalosti sa zobrazujú v tvorcovi akcií Receptov a spúšťajú sa cez zbernicu udalostí Home Assistant. Použite ich, keď chcete spúšťať vlastné automatizácie namiesto priameho ovládania zariadení.",
        "customEventNameHelp": "Čitateľný popis zobrazený vo výbere akcií Receptov",
        "customEventTypeHelp": "Reťazec typu udalosti Home Assistant, ktorá sa má spustiť",
        "customEventTypes": "Vlastné typy (oddelené čiarkou, voliteľné)",
        "customTargetEntityHelp": "Úplné ID entity Home Assistant zariadenia",
        "customTargetNameHelp": "Predvolene zobrazovaný názov entity alebo ID entity",
        "displayNameHelp": "Predvolene čitateľná verzia názvu služby",
        "displayNameOptional": "Zobrazovaný názov (voliteľné)",
        "displayNamePickerHelp": "Zobrazuje sa vo výbere cieľov upozornení",
        "enableTargetNow": "Zapnúť ako cieľ upozornení teraz",
        "entityFound": "Nájdené: {{name}} — stav: {{state}}",
        "entityFoundName": "Nájdené: {{name}}",
        "entityId": "ID entity",
        "entityIdHelp": "Úplné ID entity Home Assistant, ktoré sa má použiť ako spúšťač vstupu alarmu",
        "entityLabel": "Entita",
        "entityNotFound": "Nenájdené v Home Assistant — aj tak sa uloží.",
        "eventType": "Typ udalosti",
        "eventTypeHelp": "Typ udalosti Home Assistant, ktorá sa spustí, keď tento cieľ dostane upozornenie",
        "eventTypesFilter": "Filter typov udalostí (voliteľné — ak nie je vybraný žiadny, spúšťajú všetky udalosti)",
        "label": "Popis",
        "linkExistingSensor": "Prepojiť s existujúcim senzorom",
        "missingEventType": "chýba typ udalosti",
        "notifyEntityHelp": "Vyberte alebo zadajte entitu notify Home Assistant. Ciele Browser Push používajú spätné volania HTML5, keď sú dostupné.",
        "notifyService": "Služba notify",
        "notifyServiceHelp": "Použite názov služby notify Home Assistant. Predpona notify. je voliteľná.",
        "outputModes": {
          "notificationMirror": "Zrkadliť každé zodpovedajúce upozornenie",
          "routedTarget": "Smerovaný cieľ"
        },
        "payloadPresets": {
          "compact": "Kompaktný",
          "custom_fields": "Vlastné polia",
          "custom_payload": "Vlastné údaje payload",
          "full_safe": "Úplný bezpečný",
          "standard": "Štandardný"
        },
        "payloadProfiles": {
          "basicMessage": "Základná správa",
          "customData": "Vlastné údaje",
          "mobileApp": "Kompatibilita s mobilnou aplikáciou",
          "titleMessage": "Názov + správa"
        },
        "selectSensor": "Vybrať senzor",
        "sensorIdExtHelp": "Musí končiť na _ext pri senzoroch viazaných na entitu",
        "sensorIdPatternHelp": "Musí zodpovedať [a-z0-9_]+; odporúča sa koncovka _ext",
        "staticEventData": "Statické údaje udalosti JSON",
        "staticEventDataHelp": "Voliteľný objekt zlúčený do spustenej udalosti Home Assistant. Príklad: {\"route\":\"security\"}",
        "targetExists": "Tento cieľ už existuje. Uložením sa aktualizuje jeho názov a stav zapnutia.",
        "targetSensor": "Cieľový senzor"
      },
      "errors": {
        "eventTypeFormat": "Typ udalosti môže obsahovať iba písmená, číslice a podčiarkovníky",
        "alreadyRegistered": "Tento cieľ je už zaregistrovaný",
        "bindingFailed": "Priradenie senzora zlyhalo",
        "entityIdRequired": "ID entity je povinné",
        "eventTypeRequired": "Typ udalosti je povinný",
        "lifecycleFailed": "Zmena životného cyklu zariadenia na upozornenia zlyhala",
        "notifyEntityRequired": "Entita notify je povinná",
        "notifyServiceRequired": "Služba notify je povinná",
        "selectExistingSensor": "Vyberte existujúci senzor",
        "sensorIdExists": "ID senzora už existuje",
        "sensorIdFormat": "ID senzora musí zodpovedať [a-z0-9_]+",
        "sensorIdRequired": "ID senzora je povinné",
        "sensorNameRequired": "Názov senzora je povinný",
        "sensorNotFound": "Senzor sa nenašiel"
      }
    },
    "recipes": {
      "title": "Recepty",
      "alarmReactions": "Reakcie alarmu",
      "inputAdapters": "Vstupné adaptéry",
      "vacationSchedules": "Plány dovolenky",
      "addAlarmAction": "Pridať akciu alarmu",
      "editAlarmAction": "Upraviť akciu alarmu",
      "addSchedule": "Pridať plán",
      "editSchedule": "Upraviť plán",
      "noAlarmActions": "Nie sú nastavené žiadne akcie alarmu.",
      "noSchedules": "Nie sú nastavené žiadne plány.",
      "noActions": "Žiadne akcie",
      "test": "Test",
      "testing": "Testuje sa...",
      "fired": "Spustené!",
      "vacation": {
        "title": "Plány dovolenky",
        "haTime": "Čas HA",
        "schedulerStatus": "Plánovač",
        "schedulerActive": "aktívny",
        "schedulerDisabled": "vypnutý",
        "registeredSchedules": "zaregistrovaných plánov",
        "invalidSchedulesWarning": "Neplatných plánov, ktoré nie sú zaregistrované: {{count}}.",
        "invalidSchedulesWarning_one": "Neplatný plán, ktorý nie je zaregistrovaný: {{count}}.",
        "invalidSchedulesWarning_few": "Neplatné plány, ktoré nie sú zaregistrované: {{count}}.",
        "addSchedule": "Pridať plán dovolenky",
        "editSchedule": "Upraviť plán",
        "empty": {
          "title": "Zatiaľ žiadne plány dovolenky.",
          "description": "Vytvorte jednoduchý plán, ktorý zapne svetlá alebo spínače, kým ste preč."
        },
        "name": "Názov plánu",
        "enabled": "Zapnuté",
        "manualOn": "Ručne zapnuté",
        "manualOnHelp": "Ručný režim dovolenky pre tento plán. Nevypína plánované vykonávanie.",
        "days": "Dni",
        "everyDay": "Každý deň",
        "startTime": "Čas začiatku",
        "endTime": "Čas konca",
        "startAction": "Akcia začiatku",
        "endActionHelp": "Akcie konca sa vykonajú, iba keď má plán výslovnú akciu konca.",
        "test": "Test",
        "nextRun": "Ďalšie",
        "nextRunNone": "Žiadne ďalšie spustenie",
        "lastRun": "Posledné",
        "neverRun": "Nikdy nespustené",
        "lastResult": "Posledný výsledok",
        "errors": {
          "scheduleFailed": "Plán zlyhal."
        },
        "validation": {
          "nameRequired": "Názov plánu je povinný",
          "daysRequired": "Vyberte aspoň jeden deň",
          "invalidTime": "Zadajte platný čas",
          "actionRequired": "Vyberte cieľ akcie a službu"
        },
        "requireVacationMode": "Vyžadovať režim Dovolenka",
        "requireVacationModeHelp": "Keď je zapnuté, tento plán beží, iba kým je alarm zastrážený na dovolenku.",
        "status": {
          "disabled": "Vypnuté",
          "invalid": "Neplatné",
          "no_action": "Žiadna akcia",
          "scheduled": "Plánované",
          "completed": "Dokončené"
        },
        "scope": "Rozsah",
        "manualSimulation": {
          "label": "Ručná simulácia dovolenky",
          "description": "Zapne tento plán okamžite pre ručnú simuláciu prítomnosti alebo testovanie. Plánované časy začiatku a konca stále fungujú normálne.",
          "badge": "Ručná simulácia",
          "help": "Spustí tento plán dovolenky, ako keby bol práve aktívny. Užitočné pre simuláciu prítomnosti alebo testovanie. Plánované časy začiatku a konca stále fungujú normálne.",
          "on": "Ručná simulácia zapnutá",
          "off": "Ručná simulácia vypnutá"
        },
        "onlyVacationMode": {
          "label": "Spúšťať iba v režime Dovolenka",
          "description": "Keď je zapnuté, tento plán beží, iba kým je alarm zastrážený na dovolenku. Vypnite to, ak chcete, aby tá istá rutina simulácie prítomnosti bežala aj vtedy, keď režim Dovolenka nie je aktívny.",
          "badge": "Iba režim Dovolenka"
        },
        "startActions": "Akcie začiatku",
        "endActions": "Akcie konca",
        "actionsHelp": "Akcie začiatku sa vykonajú v čase začiatku. Akcie konca sa vykonajú, iba keď je nastavený čas konca.",
        "endActionsHelp": "Akcie konca sa vykonajú v čase konca. Nechajte prázdne, aby RUBISE odvodil bezpečné opačné akcie, ak je to možné.",
        "enabledHelp": "Umožňuje tomuto plánu dovolenky bežať v plánovanom čase.",
        "enabledBadge": "Zapnuté",
        "disabledBadge": "Vypnuté",
        "controls": "Ovládanie",
        "scheduleControls": "Ovládanie plánu",
        "scopeAndControl": "Rozsah a ovládanie",
        "browserTime": "Čas prehliadača",
        "timezoneMismatch": "Časové pásma sa líšia — časy plánov sa vykladajú v čase Home Assistant."
      },
      "manualOn": "Ručne ZAP.",
      "fields": {
        "label": "Popis",
        "triggerWhenAlarmStateIs": "Spustiť, keď je stav alarmu:",
        "offTime": "Čas vypnutia",
        "activeDays": "Aktívne dni",
        "onlyVacationMode": "Aktívne iba v režime Dovolenka",
        "manualOverrideActive": "Ručné prepísanie aktívne",
        "manualOverrideHelp": "Vynúti okamžité vykonanie akcií zapnutia bez ohľadu na stav alarmu. Užitočné pre testovanie.",
        "onTimeActions": "Akcie v čase zapnutia (čas vypnutia automaticky obráti turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Keď sa spustí Upozornenie senzora:"
      },
      "description": "Recepty vykonávajú jednoduché akcie, keď sa zmení stav alarmu alebo keď príde plánovaný čas. Môžu ovládať svetlá, spínače, scény, skripty alebo vysielať udalosti kompatibility. Recepty nenahrádzajú automatizácie Home Assistant; poskytujú bežné skratky zamerané na alarm.",
      "tabs": {
        "alarmReactions": "Reakcie alarmu",
        "actionSchedules": "Plány akcií",
        "vacationSchedules": "Plány dovolenky",
        "alarmScheduler": "Plánovač alarmu",
        "smartArmTriggers": "Inteligentné spúšťače zastrážení",
        "tags": "Štítky"
      },
      "help": {
        "alarmReactions": "Vykonajte akcie, keď alarm prejde do vybraného stavu, napríklad spustený, zastrážený preč alebo odstrážený, alebo keď sa spustí prepojené pravidlo Upozornení senzorov.",
        "actionSchedules": "Vykonajte akcie v pevnom čase. Plán môžete voliteľne obmedziť na jeden režim alarmu.",
        "vacationSchedules": "Vykonávajte akcie napodobňujúce prítomnosť, kým ste preč alebo kým je aktívny režim Dovolenka.",
        "alarmScheduler": "Automaticky zastráži alarm v pevných časoch. Plánované odstrážanie je voliteľné a malo by sa používať opatrne.",
        "smartArmTriggers": "Nechajte vybrané senzory požiadať o zastrážanie cez bežný reťazec alarmu. Inteligentné zastrážanie môže iba zastrážiť; alarm nikdy neodstráži."
      },
      "actions": {
        "title": "Akcie",
        "add": "Pridať akciu",
        "addReaction": "Pridať reakciu",
        "deviceAction": "Akcia zariadenia",
        "deviceActionHelp": "Ovládajte známu entitu Home Assistant, ktorú RUBISE vie spracovať priamo, napríklad svetlo, spínač, scénu, skript alebo pomocníka.",
        "customEvent": "Vlastná udalosť",
        "customEventHelp": "Vlastná udalosť spustí udalosť Home Assistant kvôli kompatibilite s automatizáciami alebo integráciami, ktoré RUBISE priamo neovláda.",
        "editorHelp": "Ak je dostupný, vyberte zaregistrovaný cieľ. Ručné ID entity použite, iba keď cieľ nie je v zozname.",
        "eventType": "Typ udalosti",
        "eventData": "Údaje udalosti JSON",
        "eventDataHelp": "Použite platný JSON. Ak nie sú potrebné žiadne údaje, použite {}.",
        "customEvents": "Vlastné udalosti",
        "noTargets": "Zatiaľ žiadne zaregistrované ciele. Otvorte Zariadenia a zaregistrujte cieľ, alebo zadajte ID entity ručne.",
        "entityId": "ID entity",
        "state": "Stav",
        "entityNotFound": "Entita sa v Home Assistant nenašla",
        "selectAction": "Vyberte akciu...",
        "service": "Služba, napríklad turn_on",
        "types": {
          "device": "Akcia zariadenia",
          "homeAssistantService": "Služba Home Assistant",
          "sceneScript": "Scéna alebo skript",
          "customEvent": "Vlastná udalosť"
        },
        "helpers": {
          "device": "Ovládajte známu entitu Home Assistant, ktorú RUBISE vie spracovať priamo, napríklad svetlo, spínač, scénu, skript alebo pomocníka.",
          "homeAssistantService": "Zavolajte službu Home Assistant, napríklad light.turn_on, switch.turn_off alebo script.turn_on.",
          "sceneScript": "Aktivujte scénu alebo spustite skript.",
          "customEvent": "Spustite udalosť Home Assistant kvôli kompatibilite s inými automatizáciami alebo integráciami.",
          "eventData": "Údaje udalosti musia byť platný JSON. Ak nie sú potrebné žiadne údaje, použite {}.",
          "serviceData": "Voliteľné údaje služby Home Assistant ako JSON. Ak nie sú potrebné žiadne údaje, použite {}."
        },
        "editor": {
          "type": "Typ akcie",
          "chooseRegisteredTarget": "Vybrať zaregistrovaný cieľ",
          "manualEntityHelp": "Použite to, iba keď cieľ nie je v zozname.",
          "noTargets": "Nenašli sa žiadne zaregistrované ciele. Zadajte ID entity Home Assistant ručne.",
          "serviceName": "Názov služby",
          "serviceData": "Údaje služby JSON",
          "addSuccessAction": "Pridať akciu po úspechu",
          "addReactionAction": "Pridať akciu reakcie",
          "addScheduledAction": "Pridať plánovanú akciu",
          "addStartAction": "Pridať akciu začiatku",
          "addEndAction": "Pridať akciu konca",
          "target": "Cieľ",
          "manualEntityId": "Ručné ID entity",
          "remove": "Odstrániť akciu"
        },
        "validation": {
          "invalidJson": "Údaje udalosti musia byť platný JSON. Ak nie sú potrebné žiadne údaje, použite {}."
        },
        "compatibilityAcknowledge": "Rozumiem, že táto akcia kompatibility môže ovládať vybranú entitu Home Assistant.",
        "compatibilityWarning": "Pokročilé ručné volania služieb obchádzajú editor zaregistrovaných akcií. RUBISE stále overuje ich doménu, službu, entitu a údaje v čase vykonania.",
        "devicesGroup": "Zariadenia",
        "eventOptionPrefix": "[Udalosť] {{name}}"
      },
      "dialogs": {
        "addReaction": "Pridať reakciu alarmu",
        "editReaction": "Upraviť reakciu alarmu",
        "reactionSubtitle": "Odošlite akciu Home Assistant, keď nastanú vybrané stavy alarmu alebo sa spustí prepojené Upozornenie senzora.",
        "triggerHelp": "Vyberte, ktoré stavy alarmu spustia túto reakciu. Príklad: Spustený zapne svetlá, keď sa alarm spustí.",
        "actionScheduleSubtitle": "Vykonajte akcie v pevnom čase. Plán môžete voliteľne obmedziť na jeden režim alarmu.",
        "vacationSubtitle": "Vykonávajte akcie napodobňujúce prítomnosť, kým ste preč alebo kým je aktívny režim Dovolenka.",
        "alarmScheduleSubtitle": "Požiadajte o zastrážanie alebo voliteľné odstrážanie cez existujúci reťazec alarmu.",
        "overnightHelp": "Nočné rozsahy sú podporované. Napríklad 22:00 až 06:00 začne vo vybraný deň a pokračuje do nasledujúceho rána.",
        "sensorAlertTriggerHelp": "Vyberte pravidlá Upozornení senzorov, ktoré túto reakciu spustia, keď sa aktivujú, aj keď upozornenie nedostane žiadny telefón. Použite stavy alarmu, pravidlá Upozornení senzorov, alebo obe.",
        "noSensorAlertRules": "Zatiaľ žiadne pravidlá Upozornení senzorov. Pridajte jedno na karte Upozornenia senzorov."
      },
      "validation": {
        "nameRequired": "Názov je povinný",
        "daysRequired": "Vyberte aspoň jeden deň",
        "invalidTime": "Zadajte platný čas",
        "invalidJson": "Údaje udalosti musia byť platný JSON. Ak nie sú potrebné žiadne údaje, použite {}.",
        "triggerRequired": "Vyberte aspoň jeden stav alarmu alebo pravidlo Upozornení senzorov"
      },
      "modeFilters": {
        "always": "Vždy",
        "disarmed": "Iba keď je odstrážené",
        "armedHome": "Iba keď je zastrážené doma",
        "armedAway": "Iba keď je zastrážené preč",
        "armedNight": "Iba keď je zastrážené na noc",
        "armedVacation": "Iba keď je zastrážené na dovolenku",
        "armedCustomBypass": "Iba keď je zastrážené s vlastným vyradením"
      },
      "actionSchedules": {
        "add": "Pridať plán akcií",
        "edit": "Upraviť plán akcií",
        "modeFilter": "Obmedzenie režimu alarmu",
        "empty": {
          "title": "Zatiaľ žiadne plány akcií.",
          "description": "Pridajte plán, aby sa jednoduché akcie Home Assistant vykonávali v pevnom čase."
        },
        "startActions": "Akcie začiatku",
        "endActions": "Akcie konca",
        "regenerateEndActions": "Vygenerovať akcie konca znova",
        "regenerateConfirm": "Nahradiť súčasné akcie konca bezpečnými opačnými akciami odvodenými z akcií začiatku?",
        "endActionsHelp": "Akcie konca sa vykonajú v čase konca v zobrazenom poradí. Ukladajú sa nezávisle od fázy začiatku."
      },
      "scheduler": {
        "add": "Pridať plán alarmu",
        "edit": "Upraviť plán alarmu",
        "alarmAction": "Akcia alarmu",
        "time": "Čas",
        "timezone": "Časové pásmo",
        "allowDisarm": "Povoliť tomuto plánu odstrážiť alarm",
        "allowDisarmHelp": "Plánované odstrážanie môže znížiť bezpečnosť. Zapnite ho iba pre dôveryhodné rutiny.",
        "disarmWarning": "Plánované odstrážanie môže znížiť bezpečnosť. Používajte ho iba pre dôveryhodné rutiny.",
        "disarmBadge": "Plánované odstrážanie",
        "successActions": "Akcie po úspechu",
        "successActionsHelp": "Voliteľné akcie, ktoré sa vykonajú až po úspechu plánovanej akcie alarmu.",
        "empty": {
          "title": "Zatiaľ žiadne plány alarmu.",
          "description": "Pridajte plán, aby sa alarm zastrážil automaticky."
        },
        "actions": {
          "armHome": "Zastrážiť doma",
          "armAway": "Zastrážiť preč",
          "armNight": "Zastrážiť na noc",
          "armVacation": "Zastrážiť na dovolenku",
          "armCustomBypass": "Zastrážiť s vlastným vyradením",
          "disarm": "Odstrážiť"
        },
        "pinPolicies": {
          "backend": "Použiť nastavenia alarmu",
          "always": "Vždy vyžadovať PIN",
          "never": "Bez PIN, len ak to backend povoľuje"
        },
        "validation": {
          "disarmRequiresConfirmation": "Pred uložením plánu odstrážanie zapnite potvrdenie plánovaného odstrážanie."
        },
        "approved": "Schválené",
        "approvalRequired": "Vyžaduje sa schválenie",
        "reviewApprove": "Skontrolovať a schváliť",
        "approvalConfirm": "Schváliť presne tento plán? Neskoršie zmeny jeho akcie, načasovania, opakovania alebo akcií po úspechu schválenie odvolajú. Čas sa automaticky riadi Home Assistant.",
        "scopedApprovalHelp": "Uloženie zmien odvolá akékoľvek predchádzajúce schválenie. Správca musí skontrolovať a schváliť presne túto akciu, načasovanie, opakovanie a definíciu akcií po úspechu, než sa dá zapnúť. Čas plánu sa automaticky riadi Home Assistant."
      },
      "reactions": {
        "add": "Pridať reakciu",
        "edit": "Upraviť reakciu",
        "sensorAlertBadge": "Upozornenie senzora: {{name}}",
        "ruleRemoved": "Pravidlo odstránené"
      },
      "schedules": {
        "addActionSchedule": "Pridať plán akcií",
        "addVacationSchedule": "Pridať plán dovolenky"
      },
      "smartArm": {
        "add": "Pridať spúšťač Inteligentného zastrážení",
        "enableFeature": "Zapnúť Inteligentné spúšťače zastrážení",
        "globalStatus": "Inteligentné zastrážanie",
        "enabled": "Zapnuté",
        "disabled": "Vypnuté",
        "invalid": "Neplatné",
        "rulesConfigured": "nastavených pravidiel",
        "conditions": "Podmienky",
        "cooldown": "Pauza {{seconds}} s",
        "oncePerWindow": "Raz za okno plánu",
        "delay": "čakajúce oneskorenie",
        "lastResult": "Posledný výsledok",
        "lastOk": "Pripravené na zastrážanie",
        "test": "Test",
        "testWouldRun": "Test by požiadal o zastrážanie",
        "testWouldNotRun": "Test by sa nespustil",
        "sourceUnknown": "Neznámy zdroj",
        "safetyNote": "Inteligentné spúšťače zastrážení iba žiadajú o zastrážanie cez existujúci reťazec alarmu. Nemôžu odstrážiť, obísť pravidlá PIN ani priamo zmeniť stav alarmu.",
        "armOnlyWarning": "Inteligentné zastrážanie je iba na zastrážanie. Na odstrážanie podľa hodín použite Plánovač alarmu a odstrážanie tam ponechajte voliteľné.",
        "empty": {
          "title": "Zatiaľ žiadne spúšťače Inteligentného zastrážení.",
          "description": "Pridajte spúšťač, aby dôveryhodný senzor mohol požiadať o zastrážanie, keď sú splnené správne podmienky."
        },
        "pending": {
          "title": "Inteligentné zastrážanie čaká",
          "runsAt": "spustí sa o",
          "cancel": "Zrušiť čakajúce zastrážení"
        },
        "dialog": {
          "add": "Pridať spúšťač Inteligentného zastrážení",
          "edit": "Upraviť spúšťač Inteligentného zastrážení",
          "subtitle": "Vyberte senzor, spúšťač, akciu zastrážania, plán a poistky. Táto funkcia iba žiada o zastrážanie."
        },
        "templates": {
          "title": "Úvodné šablóny",
          "leave_house": {
            "title": "Odchod z domu",
            "description": "Použite posledný východ, bránu alebo vonkajšie dvere na vyžiadanie Zastrážiť preč."
          },
          "bedtime": {
            "title": "Večierka",
            "description": "Použite senzor na chodbe alebo v spálni na vyžiadanie Zastrážiť na noc počas večera."
          },
          "manual_sensor": {
            "title": "Vlastný senzor",
            "description": "Začnite jednoduchou žiadosťou o zastrážanie založenou na senzore."
          },
          "area_protection": {
            "title": "Ochrana oblasti",
            "description": "Použite senzor oblasti na vyžiadanie zastrážení vybraného režimu po čakajúcom oneskorení."
          }
        },
        "sections": {
          "source": "Zdroj",
          "trigger": "Spúšťač",
          "action": "Žiadosť o zastrážanie",
          "schedule": "Plán",
          "conditions": "Poistky"
        },
        "fields": {
          "name": "Názov spúšťača",
          "enabledHelp": "Vypnuté spúšťače Inteligentného zastrážení zostanú uložené, ale nežiadajú o zastrážanie.",
          "manualEntity": "Ručné ID entity Home Assistant",
          "durationSeconds": "Trvanie v sekundách",
          "windowSeconds": "Sekundy okna zatvorenia",
          "delaySeconds": "Sekundy čakajúceho oneskorenia",
          "pinPolicy": "Pravidlo PIN",
          "allowCancel": "Povoliť zrušenie počas čakajúceho oneskorenia",
          "allowCancelHelp": "Ak sa senzor počas oneskorenia vráti späť, čakajúce zastráženie sa zruší. Netýka sa to „Aktivuje sa“ a „Otvorí sa“, pretože tlačidlá a pohybové senzory sa vracajú do pokoja samy.",
          "from": "Od",
          "to": "Do",
          "timezone": "Časové pásmo",
          "blockTriggered": "Blokovať, kým je alarm spustený",
          "blockTriggeredHelp": "Zabraňuje začatiu novej žiadosti o zastrážanie počas aktívneho alarmu.",
          "blockPending": "Blokovať, kým alarm čaká",
          "blockPendingHelp": "Zabraňuje hromadeniu žiadostí Inteligentného zastrážení nad oneskorením vstupu alebo odchodu.",
          "blockSos": "Blokovať počas SOS / Nátlak",
          "blockSosHelp": "Núdzové incidenty bránia automatickým žiadostiam o zastrážanie.",
          "cooldownSeconds": "Sekundy pauzy",
          "disarmBlockSeconds": "Čakanie po odstrážení (sekundy)",
          "disarmBlockHelp": "Senzor nemôže zastrážiť tak skoro po odstrážení, takže príchod domov alarm znova nezastráži. Hodnota 0 to vypne.",
          "oncePerWindow": "Raz za okno plánu",
          "oncePerWindowHelp": "Zabraňuje tomu, aby ten istý spúšťač zastrážil opakovane počas jedného plánovaného okna."
        },
        "sources": {
          "choose": "Vybrať zdroj senzora",
          "managed": "Spravované senzory",
          "rfBridge": "Senzory RF Bridge",
          "binarySensors": "Binary sensory Home Assistant",
          "sensor": "Spravovaný senzor",
          "rf_bridge_sensor": "Senzor RF Bridge",
          "ha_binary_sensor": "Binary sensor Home Assistant",
          "service": "Zdroj služby"
        },
        "sourceHelp": "Používajte dôveryhodné senzory, ktoré predstavujú zámernú prítomnosť alebo odchod. Zdroje Inteligentného zastrážení by nemali byť senzory, ktoré často kolíšu alebo sa spúšťajú náhodou.",
        "triggers": {
          "becomesActive": "Aktivuje sa",
          "becomesInactive": "Stane sa neaktívnym",
          "opens": "Otvorí sa",
          "closes": "Zatvorí sa",
          "activeFor": "Aktívny počas",
          "inactiveFor": "Neaktívny počas",
          "opensThenCloses": "Otvorí sa a potom zatvorí"
        },
        "triggerHelp": "Vyberte prechod senzora, ktorý má vyžiadať zastrážení. Spúšťače s trvaním čakajú pred vyhodnotením podmienok.",
        "pinPolicies": {
          "useAlarmSettings": "Použiť nastavenia alarmu",
          "neverRequirePin": "Bez PIN, len ak to backend povoľuje",
          "requireConfirmation": "Vyžadovať potvrdenie"
        },
        "schedule": {
          "always": "Vždy aktívne",
          "scheduled": "Plánované",
          "disabled": "Vypnuté"
        },
        "scheduleHelp": {
          "always": "Tento spúšťač môže žiadať o zastrážanie kedykoľvek.",
          "scheduled": "Tento spúšťač žiada o zastrážanie iba počas vybraného časového okna. Nočné rozsahy sú podporované.",
          "disabled": "Spúšťač je uložený, ale nebude žiadať o zastrážanie, kým sa znova nezapne."
        },
        "validation": {
          "sourceRequired": "Vyberte zdrojový senzor alebo zadajte entitu binary sensora Home Assistant."
        },
        "blockReasons": {
          "none": "Žiadny blokujúci dôvod",
          "disabled": "Vypnuté",
          "global_disabled": "Inteligentné zastrážanie vypnuté",
          "validation_failed": "Overenie zlyhalo",
          "schedule_disabled": "Plán vypnutý",
          "outside_schedule": "Mimo plánu",
          "alarm_state_not_allowed": "Stav alarmu nie je povolený",
          "alarm_triggered": "Alarm je spustený",
          "alarm_pending": "Alarm čaká",
          "sos_active": "SOS / Nátlak aktívne",
          "pending_exists": "Čaká iná žiadosť Inteligentného zastrážení",
          "cooldown_active": "Pauza aktívna",
          "already_ran_this_window": "V tomto okne plánu už prebehlo",
          "clear_zone_active": "Požadovaná pokojná zóna je aktívna",
          "clear_sensor_active": "Požadovaný pokojný senzor je aktívny",
          "required_entity_inactive": "Požadovaná entita je neaktívna",
          "required_entity_active": "Entita, ktorá musí byť neaktívna, je aktívna",
          "no_motion_window": "Podmienka bez pohybu nie je splnená",
          "presence_home": "Podmienka prítomnosti hovorí, že niekto je doma",
          "presence_away": "Podmienka prítomnosti hovorí, že všetci sú preč",
          "requires_confirmation": "Vyžaduje sa potvrdenie",
          "pending_expired": "Oneskorenie sa skončilo, keď bol Home Assistant vypnutý",
          "confirmation_not_sent": "Žiadny telefón nebolo možné požiadať o potvrdenie",
          "dependency_suspended": "Pozastavené: používaný senzor bol zakázaný alebo odstránený",
          "no_matching_rule": "Žiadne zodpovedajúce pravidlo",
          "source_inactive": "Zdroj je neaktívny",
          "rule_not_found": "Pravidlo sa nenašlo",
          "disarm_not_supported": "Inteligentné zastrážanie nemôže odstrážiť",
          "invalid_alarm_action": "Neplatná akcia zastrážení",
          "source_required": "Zdroj je povinný",
          "invalid_schedule": "Neplatný plán",
          "days_required": "Vyberte aspoň jeden deň",
          "allowed": "Povolené",
          "feature_disabled": "Inteligentné zastrážanie vypnuté",
          "rule_disabled": "Pravidlo vypnuté",
          "schedule_inactive": "Mimo plánu",
          "pending_rule_exists": "Čaká iná žiadosť Inteligentného zastrážení",
          "already_fired_this_window": "V tomto okne plánu už prebehlo",
          "zone_not_clear": "Požadovaná pokojná zóna je aktívna",
          "sensor_not_clear": "Požadovaný pokojný senzor je aktívny",
          "entity_condition_failed": "Podmienka entity nie je splnená",
          "motion_recently_detected": "Podmienka nedávneho pohybu nie je splnená",
          "manual_disarm_block": "Zablokované po ručnom odstrážanie",
          "unknown_source": "Neznámy zdroj",
          "trigger_not_matched": "Podmienka spúšťača nezodpovedá",
          "waiting_for_close": "Čaká sa na udalosť zatvorenia",
          "location_profile_disabled": "Profil Odchodu telefónu je vypnutý",
          "location_safety_ack_required": "Vyžaduje sa potvrdenie bezpečnosti",
          "location_entity_required": "Vyžaduje sa entita prítomnosti",
          "location_invalid_entity": "Neplatná entita prítomnosti",
          "location_state_unsafe": "Stav prítomnosti je neznámy alebo nedostupný",
          "location_not_home_before_departure": "Entita pred odchodom nebola doma",
          "location_not_away": "Entita nie je preč z domu",
          "location_not_everyone_away": "Nie všetci vybraní sú preč",
          "location_stale": "Aktualizácia prítomnosti je príliš stará",
          "location_condition_failed": "Je aktívna podmienka nezastrážiť",
          "location_episode_active": "Epizóda odchodu už čaká",
          "location_episode_completed": "Táto epizóda odchodu už prebehla",
          "location_alarm_not_disarmed": "Alarm nie je odstrážený",
          "household_home": "Niekto je doma",
          "household_unavailable": "Prítomnosť domácnosti nie je dostupná",
          "household_unknown": "Poloha člena domácnosti je neznáma",
          "user_absent": "Osoba je označená ako Neprítomný"
        }
      },
      "locationAware": {
        "title": "Zastrážanie pri odchode telefónu",
        "description": "Voliteľne zastráži alarm, keď vybrané entity prítomnosti Home Assistant opustia Domov. Používa iba zónu Domov Home Assistant.",
        "globalEnabled": "Zapnúť zastrážanie pri odchode telefónu",
        "add": "Pridať profil zastrážení telefónu",
        "minutes": "min odkladacej lehoty",
        "episode": "Epizóda",
        "resetEpisode": "Obnoviť epizódu",
        "testWouldArm": "Test by požiadal o zastrážanie",
        "testWouldNotArm": "Test by nezastrážil",
        "testArmAccepted": "Testovacie zastrážení prijaté",
        "testArmFailed": "Testovacie zastrážení zlyhalo",
        "safetyNote": "Zastrážanie pri odchode telefónu je voliteľné a opatrné. Nikdy neodstráži, polohy GPS ukladá, len ak je to zapnuté, a pred žiadosťou o zastrážanie skontroluje, či je alarm stále odstrážený.",
        "armOnlyWarning": "Táto funkcia môže iba zastrážiť. Nikdy neodstráži alarm a nikdy neobchádza bežný reťazec alarmu.",
        "policyHelp": "Konkrétna osoba sleduje jednu vybranú osobu. Ktorákoľvek vybraná sleduje prvú vybranú entitu, ktorá opustí Domov. Všetky vybrané čaká, kým nie sú preč všetky vybrané entity.",
        "noPresenceEntities": "Nenašli sa žiadne entity person ani device_tracker. Najprv vytvorte osobu alebo sledovač zariadenia Home Assistant.",
        "safetyAckText": "Pred zapnutím to dôkladne skontrolujte. Neznáme alebo nedostupné stavy polohy zlyhajú bezpečne a telefóny, ktoré sú po reštarte už preč, nezastrážia, kým sa nevrátia Domov a znova neodídu.",
        "empty": {
          "title": "Zatiaľ žiadne profily odchodu telefónu.",
          "description": "Pridajte profil, aby sa po odchode vybraného telefónu alebo osoby z Domova požiadalo o zastrážanie."
        },
        "dialog": {
          "add": "Pridať zastrážanie pri odchode telefónu",
          "edit": "Upraviť zastrážanie pri odchode telefónu",
          "subtitle": "Použite entity person alebo device_tracker Home Assistant na vyžiadanie zastrážania po odchode. RUBISE hodnoty polohy neukladá."
        },
        "sections": {
          "departure": "Spúšťač odchodu",
          "armRequest": "Žiadosť o zastrážanie",
          "conditions": "Nezastrážiť, keď",
          "notificationRouting": "Smerovanie upozornení"
        },
        "fields": {
          "name": "Názov profilu",
          "enabledHelp": "Vypnuté profily zostanú uložené, ale nežiadajú o zastrážanie.",
          "triggerPolicy": "Pravidlo spúšťača",
          "entities": "Entity prítomnosti",
          "primaryEntity": "Konkrétna osoba",
          "graceMinutes": "Minúty odkladacej lehoty",
          "recentUpdateHours": "Hodiny okna nedávnej aktualizácie",
          "requireRecentUpdate": "Vyžadovať nedávnu aktualizáciu prítomnosti",
          "requireRecentUpdateHelp": "Zablokuje zastrážanie, ak sa vybrané entity prítomnosti nedávno neaktualizovali.",
          "requireConfirmedLocation": "Pred zastrážaním počkať na potvrdenú polohu",
          "requireConfirmedLocationHelp": "Keď je vypnuté, RUBISE zastráži po skončení odpočítavania, aj keď tento telefón nevie poslať novú polohu. Hlásenie o návrate domov ho stále zruší.",
          "manualDisarmSuppression": "Potlačiť po ručnom odstrážaní",
          "manualDisarmSuppressionHelp": "Keď tento profil zastráži, nezastráži znova, kým sa entita odchodu nevráti Domov a znova neodíde.",
          "safetyAcknowledged": "Rozumiem, že to môže zastrážiť alarm, keď vybrané telefóny opustia Domov.",
          "graceRadiusEnabled": "Zobraziť diagnostickú rezervu mapy",
          "graceRadiusDistance": "Zobrazovaná rezerva mapy",
          "graceRadiusUnit": "Jednotka",
          "graceRadiusHelp": "Iba vizuálna pomôcka. O stave Doma alebo Preč stále rozhoduje stav Home Assistant; táto rezerva nikdy neoprávňuje zastrážanie.",
          "behavior": "Po odkladacej lehote odchodu",
          "targetArmMode": "Cieľový režim zastrážania",
          "quickArmDevice": "Zariadenie na upozornenia Rýchleho zastrážiť",
          "chooseNotificationDevice": "Vybrať zariadenie na upozornenia",
          "quickArmDeviceHelp": "Výzva k odchodu sa odošle iba na toto nastavené zariadenie na upozornenia.",
          "quickArmAuthentication": "Overenie Rýchleho zastrážiť",
          "assignedUser": "Priradený používateľ RUBISE",
          "chooseUser": "Vybrať používateľa",
          "assignedUserHelp": "Vyžaduje sa pre Rýchle zastrážiť bez PIN, aby sa oprávnenia dali skontrolovať bez hádania.",
          "blockedResultRoute": "Upozorniť, keď je žiadosť o zastrážanie zablokovaná",
          "primaryNotificationTarget": "Primárny cieľ upozornení",
          "notificationGroups": "Skupiny upozornení"
        },
        "policies": {
          "specificPerson": "Odíde konkrétna osoba",
          "anySelected": "Odíde ktorákoľvek vybraná osoba",
          "everyoneSelected": "Všetci vybraní sú preč"
        },
        "conditions": {
          "help": "Tieto voliteľné poistky sú oddelené od spúšťača odchodu. Ak sa podmienka nedá vyhodnotiť, profil nezastráži.",
          "add": "Pridať podmienku",
          "entity": "ID entity",
          "operator": "Operátor",
          "value": "Hodnota",
          "operators": {
            "stateEquals": "Stav sa rovná",
            "stateNotEquals": "Stav sa nerovná",
            "stateIn": "Stav je jeden z",
            "numericAbove": "Číselný stav nad",
            "numericBelow": "Číselný stav pod",
            "isUnknown": "Je neznámy",
            "isUnavailable": "Je nedostupný"
          }
        },
        "validation": {
          "entityRequired": "Vyberte aspoň jednu osobu alebo sledovač zariadenia.",
          "primaryRequired": "Vyberte konkrétnu osobu na sledovanie.",
          "safetyAckRequired": "Pred zapnutím tohto profilu potvrďte bezpečnostnú poznámku.",
          "quickArmDeviceRequired": "Vyberte zariadenie na upozornenia, ktoré má dostať výzvu Rýchleho zastrážiť.",
          "quickArmUserRequired": "Vyberte používateľa RUBISE pre Rýchle zastrážiť bez PIN.",
          "quickArmNoPinAckRequired": "Pred uložením potvrďte upozornenie na Rýchle zastrážiť bez PIN.",
          "notificationTargetRequired": "Vyberte aspoň jedno zariadenie na upozornenia alebo skupinu pre tento profil odchodu."
        },
        "setupAndTest": "Nastaviť a otestovať",
        "setupPrimary": "Nastaviť zastrážanie pri odchode telefónu",
        "onboardingAction": "Pridať profil",
        "viewSetupSteps": "Zobraziť kroky nastavenia",
        "status": {
          "noProfiles": "Vypnuté - žiadne profily",
          "paused": "Pozastavené",
          "monitoring": "Sleduje sa profilov: {count}"
        },
        "master": {
          "title": "Automatizácia odchodu telefónu",
          "description": "Keď je vypnutá, všetky profily odchodu telefónu sú pozastavené. Ručné ovládanie alarmu a uložené nastavenia profilov sa nemenia."
        },
        "readiness": {
          "ready": "Pripravené",
          "paused": "Pozastavené",
          "needs_home_zone": "Vyžaduje pozornosť",
          "needs_presence_entity": "Vyžaduje pozornosť",
          "entity_unavailable": "Vyžaduje pozornosť",
          "presence_stale": "Vyžaduje pozornosť",
          "coordinates_unavailable": "Značka na mape nedostupná",
          "invalid_profile": "Vyžaduje pozornosť",
          "condition_error": "Zablokované",
          "blocked": "Zablokované",
          "waiting_for_departure": "Čaká na odchod",
          "grace_active": "Odkladacia lehota",
          "already_armed": "Preskočené",
          "suppressed": "Potlačené",
          "needs_notification_target": "Vyžaduje cieľ upozornení"
        },
        "readinessDescriptions": {
          "ready": "Profil má informácie potrebné pre bezpečnú epizódu odchodu.",
          "feature_disabled": "Automatizácia odchodu telefónu alebo Inteligentné zastrážanie je pozastavené.",
          "location_profile_disabled": "Tento profil je uložený, ale vypnutý.",
          "needs_home_zone": "Poloha alebo polomer zóny Domov v Home Assistant nie je dostupná.",
          "needs_presence_entity": "Vyberte platnú entitu person alebo device_tracker.",
          "entity_unavailable": "Vybraná entita prítomnosti je neznáma alebo nedostupná.",
          "presence_stale": "Vybraný telefón alebo osoba neposkytli nedávnu aktualizáciu.",
          "coordinates_unavailable": "Tento sledovač zdieľa iba stav zóny. Zastrážanie pri odchode môže stále fungovať, ale značku nemožno zobraziť.",
          "invalid_profile": "Profil má chýbajúce alebo neplatné nastavenia.",
          "condition_error": "Podmienku Nezastrážiť sa nepodarilo vyhodnotiť.",
          "location_condition_failed": "Podmienka Nezastrážiť je aktívna.",
          "already_armed": "Alarm nie je odstrážený, takže sa nevykoná žiadna automatická žiadosť o zastrážanie.",
          "waiting_for_departure": "Profil čaká na skutočný prechod z Domov na Preč.",
          "already_away_no_episode": "Vybraná entita je už preč. Vráťte sa Domov a potom znova odíďte, aby sa začala nová epizóda odchodu.",
          "grace_active": "Bol zistený odchod a beží odkladacia lehota.",
          "suppressed": "Ochrana ručného odstrážania potláča ďalšiu automatickú žiadosť o zastrážanie pre tento odchod.",
          "allowed": "Aktuálne kontroly prešli.",
          "location_not_away": "Vybraná entita nie je preč z Domova.",
          "location_not_everyone_away": "Ešte nie sú preč všetci vybraní.",
          "location_stale": "Údaje o prítomnosti sú príliš staré.",
          "location_alarm_not_disarmed": "Alarm nie je odstrážený.",
          "paused_alarm_not_disarmed": "Obnovenie polohy je pozastavené, pretože alarm nie je odstrážený. Kontroly sa obnovia po odstrážení alarmu.",
          "location_grace_radius_unavailable": "Náhľad rezervy mapy potrebuje súradnice vybraného sledovača naživo.",
          "location_within_grace_radius": "Vybraný sledovač je vizuálne vnútri zóny Domov plus diagnostická rezerva mapy.",
          "quick_arm_device_required": "Vyberte zariadenie na upozornenia, ktoré má dostať výzvu Rýchleho zastrážiť.",
          "quick_arm_user_required": "Vyberte používateľa RUBISE, ktorého oprávňuje tento profil Rýchleho zastrážiť bez PIN.",
          "quick_arm_no_pin_ack_required": "Pred zapnutím tohto profilu potvrďte upozornenie na Rýchle zastrážiť bez PIN.",
          "quick_arm_prompt_failed": "RUBISE nemohol odoslať výzvu Rýchleho zastrážiť.",
          "monitor_only": "Tento profil zaznamená výsledok odchodu, ale nezastráži ani neodošle výzvu na akciu.",
          "stale_departure_episode": "Táto akcia Rýchleho zastrážiť už nezodpovedá aktuálnej epizóde odchodu.",
          "notification_target_required": "Pred zapnutím tohto profilu vyberte aspoň jedno zariadenie na upozornenia alebo skupinu.",
          "notification_target_unavailable": "Nastavený cieľ upozornenia na odchod nemá žiadne zapnuté zariadenia.",
          "diagnostic_map_margin_only": "Zobrazená rezerva je iba vizuálna. Rozhodujúci zostáva stav Doma/Preč v Home Assistant.",
          "stale_home_verification_disabled": "Overenie zastaraného stavu Doma je pre tento profil vypnuté.",
          "fresh_home": "Vybraný telefón alebo osoba je Doma a jeho aktualizácia je stále čerstvá.",
          "stale_home": "Vybraný telefón alebo osoba je stále Doma, ale dlhšie sa neaktualizoval.",
          "no_companion_refresh_target": "Pre tento profil nie je nastavené žiadne kompatibilné zariadenie na upozornenia aplikácie Companion.",
          "multiple_companion_refresh_targets": "Našlo sa viac ako jeden kompatibilný cieľ aplikácie Companion. Vyberte jeden cieľ upozornení.",
          "stale_home_no_refresh_target": "Aktualizácia Doma je zastaraná, ale RUBISE nemá žiadne kompatibilné zariadenie aplikácie Companion, ktoré by mohol požiadať o novú aktualizáciu.",
          "location_refresh_pending": "Žiadosť o obnovenie polohy už čaká na odpoveď.",
          "location_refresh_cooldown": "Nedávno už bola vyžiadaná obnova polohy. RUBISE čaká, kým sa opýta znova.",
          "location_refresh_no_timely_response": "Home Assistant prijal príkaz na obnovenie, ale počas časného okna odpovede sa nezistila žiadna aktualizácia sledovača.",
          "location_refresh_command_received_no_tracker_yet": "Zdá sa, že telefón príkaz na obnovenie prijal, ale Home Assistant zatiaľ nedostal novú aktualizáciu sledovača.",
          "location_refresh_phone_ack_no_tracker_update": "Zdá sa, že telefón príkaz na obnovenie prijal, ale Home Assistant nedostal novú aktualizáciu sledovača pred uplynutím neskorého okna odpovede.",
          "location_refresh_no_phone_ack": "RUBISE nevedel potvrdiť, že telefón prijal príkaz na obnovenie polohy, a nezistila sa žiadna nová aktualizácia sledovača.",
          "location_refresh_no_response": "Pred uplynutím neskorého okna odpovede sa nezistila žiadna nová aktualizácia polohy v Home Assistant.",
          "location_refresh_no_response_final": "Pred uplynutím neskorého okna odpovede sa nezistila žiadna aktualizácia sledovača.",
          "location_refresh_request_failed": "Home Assistant odmietol žiadosť o obnovenie polohy aplikácie Companion.",
          "tracker_updated_after_refresh": "Home Assistant aktualizoval tento sledovač po žiadosti o obnovenie.",
          "tracker_updated_still_home": "Sledovač sa po žiadosti o obnovenie aktualizoval a je stále Doma.",
          "tracker_updated_away": "Sledovač sa po žiadosti o obnovenie aktualizoval a je Preč. Pre zastrážanie je stále potrebná bežná zmena stavu z Doma na Preč.",
          "tracker_updated_unavailable": "Sledovač sa po žiadosti o obnovenie aktualizoval, ale je neznámy alebo nedostupný.",
          "home_update_not_stale": "Vybraná aktualizácia Doma nie je dosť stará na vyžiadanie overenia zastaraného stavu Doma.",
          "not_home": "Vybraný telefón alebo osoba momentálne nie je Doma.",
          "companion_location_refresh_unavailable": "Adaptér obnovenia polohy aplikácie Companion nie je dostupný.",
          "last_update_trigger_push_notification": "Aplikácia Companion nahlásila spúšťač aktualizácie polohy cez push upozornenie.",
          "last_update_trigger_observed": "Senzor posledného spúšťača aktualizácie aplikácie Companion sa po žiadosti o obnovenie zmenil.",
          "user_absent": "Pozastavené, kým je táto osoba označená ako Neprítomný. Obnoví sa samo, keď neprítomnosť skončí."
        },
        "map": {
          "title": "Náhľad zóny Domov",
          "currentHomeZone": "Aktuálna zóna Domov",
          "radius": "Polomer: {radius} m",
          "homeZoneNeedsAttention": "Zóna Domov vyžaduje pozornosť. RUBISE nemôže bezpečne použiť zastrážanie pri odchode telefónu, kým Home Assistant nemá platnú polohu a polomer zóny Domov.",
          "liveLocationNote": "Polohy naživo sa zobrazujú iba v tomto náhľade nastavenia a RUBISE ich neukladá.",
          "coordinatesUnavailable": "Súradnice nedostupné. Tento sledovač momentálne poskytuje iba stav zóny.",
          "coordinatesUnavailableShort": "Značka na mape nedostupná: tento sledovač poskytuje iba stav zóny.",
          "lastUpdated": "Naposledy aktualizované",
          "updatedSeconds": "Aktualizované pred {seconds} s",
          "accuracy": "Presnosť +/- {meters} m",
          "diagnosticOnly": "Mapa je iba diagnostická; pre automatizáciu zostáva rozhodujúci stav entity Home Assistant.",
          "markerAvailable": "Náhľad mapy dostupný",
          "noSelectedTrackers": "Zatiaľ nie sú vybrané žiadne sledovače."
        },
        "test": {
          "safeReadiness": "Spustiť bezpečný test pripravenosti",
          "simulateDeparture": "Simulovať odchod",
          "noAlarmActionPerformed": "Nevykonala sa žiadna akcia alarmu.",
          "wouldRequest": "Test by požiadal o zastrážanie",
          "wouldNotRequest": "Test by nezastrážil",
          "simulationComplete": "Simulácia dokončená",
          "simulationWouldArm": "RUBISE by požiadal o {action}"
        },
        "setup": {
          "title": "Nastaviť zastrážanie pri odchode telefónu",
          "subtitle": "RUBISE používa zónu Domov a entity prítomnosti Home Assistant. Nepoužíva externého poskytovateľa máp a nikdy sám neodstráži.",
          "homeBoundary": "1. Hranica vášho domova",
          "homeBoundaryIntro": "RUBISE nevytvára vlastnú hranicu na mape. Používa stred a polomer zóny Domov v Home Assistant a sleduje nastavenú osobu alebo telefón, či nezmení stav z Doma na Preč.",
          "openZoneSettings": "Otvoriť nastavenia zón Home Assistant",
          "zoneSteps": {
            "openSettings": "Otvorte Nastavenia Home Assistant.",
            "openZones": "Otvorte Oblasti, štítky a zóny.",
            "selectHome": "Vyberte zónu Domov.",
            "adjust": "V prípade potreby upravte polohu na mape, súradnice GPS alebo polomer.",
            "save": "Uložte, vráťte sa do RUBISE a obnovte tento kontrolný zoznam."
          },
          "phoneTracking": "2. Nastavte sledovanie polohy telefónu",
          "phoneTrackingIntro": "Pre spoľahlivé zistenie odchodu musí Home Assistant dostávať aktualizácie polohy z telefónu na pozadí.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Nainštalujte aplikáciu Home Assistant Companion a prihláste sa.",
          "iphoneAlways": "V Nastaveniach iOS povoľte prístup k polohe: Vždy.",
          "iphonePrecise": "Ponechajte zapnutú Presnú polohu.",
          "androidTitle": "Android",
          "androidInstall": "Nainštalujte aplikáciu Home Assistant Companion a prihláste sa.",
          "androidAlways": "Povoľte polohu po celý čas a ponechajte zapnuté služby určovania polohy.",
          "androidBackground": "V aplikácii Companion zapnite Polohu na pozadí a Sledovanie podľa zón.",
          "confirmTracker": "Overte, že sa telefón zobrazuje v Home Assistant.",
          "mapPrivacy": "Zastrážanie pri odchode môže používať stav zóny Doma/Preč. Presné súradnice sú potrebné iba pre značku na živej mape nastavenia.",
          "personSetup": "3. Vytvorte alebo skontrolujte osobu Home Assistant",
          "personIntro": "Osoba Home Assistant sa odporúča, keď jeden člen domácnosti má viac ako jeden sledovač. Pre priame správanie pri odchode telefónu môžete vybrať aj konkrétny device_tracker.",
          "openPeopleSettings": "Otvoriť nastavenia Osôb Home Assistant",
          "personCaution": "Pozor: ak osoba zahŕňa stacionárny sledovač, napríklad prítomnosť podľa Wi-Fi alebo routera, Home Assistant môže túto osobu držať Doma dlhšie než GPS sledovač telefónu.",
          "createProfile": "4. Vyberte, kedy má RUBISE žiadať o zastrážanie",
          "createProfileIntro": "Vyberte štýl spúšťača, ktorý zodpovedá rutine vašej domácnosti.",
          "specificExample": "Vybraná osoba opustí Domov, skončí odkladacia lehota a RUBISE požiada o Zastrážiť preč. Ostatní členovia domácnosti to neblokujú, pokiaľ nie sú pridaní ako podmienky Nezastrážiť.",
          "anyExample": "Profil môže spustiť prvá vybraná osoba alebo telefón, ktorý opustí Domov.",
          "everyoneExample": "RUBISE čaká, kým nie sú preč všetci vybraní, a až potom začne odkladaciu lehotu.",
          "anyWarning": "Ktorákoľvek vybraná osoba môže zastrážiť, kým je niekto iný ešte doma. Používajte opatrne.",
          "safetyBehavior": "5. Čo sa stane po odchode telefónu",
          "lifecycle": "Telefón je Doma -> telefón opustí zónu Domov v Home Assistant -> začne odkladacia lehota -> RUBISE skontroluje bezpečnostné podmienky -> RUBISE raz požiada o bežné zastrážanie.",
          "graceExplanation": "Odkladacia lehota: čaká pred zastrážením, aby krátka cesta mimo zóny alebo rýchly návrat Domov alarm nezastrážili. Voliteľné overenie zastaraného stavu Doma môže požiadať kompatibilný telefón s aplikáciou Companion o jednu novú aktualizáciu, ale zastrážanie môže spustiť iba skutočná zmena stavu z Doma na Preč.",
          "alreadyArmedProtection": "Ochrana pred už zastráženým stavom: RUBISE žiada o automatické zastrážanie, iba kým je alarm Odstrážený.",
          "manualDisarmProtection": "Ochrana ručného odstrážania: po automatickom zastrážení pri odchode ručné odstrážanie bráni ďalšiemu pokusu, kým sa osoba nevráti Domov a znova neodíde.",
          "safeTest": "6. Otestujte pred zapnutím skutočného zastrážania",
          "realWorldTest": "Kontrolovaný test v reálnom svete",
          "realSteps": {
            "enableAfterSafe": "Funkciu zapnite až po úspešných bezpečných testoch.",
            "shortGrace": "Nastavte krátku dočasnú odkladaciu lehotu, napríklad 1 minútu.",
            "disarmed": "Uistite sa, že alarm je odstrážený a viete ho bežne odstrážiť.",
            "leave": "Opustite zónu Domov s vybraným telefónom.",
            "confirm": "Počkajte mimo zóny Domov, kým neskončí odkladacia lehota, a overte, že RUBISE požiada o vybraný režim zastrážania.",
            "disarm": "Vráťte sa alebo použite oprávnený ručný prístupový údaj na odstrážanie.",
            "noSecondArm": "Overte, že nenastane druhá automatická žiadosť o zastrážanie, kým je telefón stále preč."
          },
          "realCaution": "Nespúšťajte skutočný test odchodu, ak by zastrážanie alarmu mohlo niekoho prekvapiť.",
          "troubleshooting": "7. Bežné problémy",
          "reliabilityRefresh": "Voliteľné overenie zastaraného stavu Doma môže požiadať kompatibilný telefón s aplikáciou Companion o jednu novú aktualizáciu, keď sa zdá, že uviazol na Doma. Odpoveď na obnovenie nikdy sama nezastráži alarm.",
          "androidPrecise": "Ponechajte zapnutú presnú polohu.",
          "androidSingleAccurate": "Zapnite senzor Single Accurate Location a nepožadujte príliš prísnu presnosť.",
          "androidNotifications": "Povoľte upozornenia, aby tichý príkaz na obnovenie polohy mohol dosiahnuť aplikáciu.",
          "androidBattery": "Vypnite optimalizáciu batérie pre aplikáciu Home Assistant alebo ju nastavte na bez obmedzení.",
          "androidBackgroundData": "Povoľte mobilné dáta na pozadí pre aplikáciu Home Assistant.",
          "androidChecklist": "Kontrolný zoznam pre Android",
          "iosChecklist": "Kontrolný zoznam pre iPhone / iPad",
          "iosBackgroundRefresh": "Ponechajte zapnuté Obnovovanie aplikácií na pozadí, ak je dostupné.",
          "iosNotifications": "Povoľte upozornenia z aplikácie Home Assistant.",
          "remoteAccess": "Overte, že vzdialený prístup k Home Assistant funguje mimo Wi-Fi.",
          "remoteAccessWarning": "Ak aktualizácie fungujú cez Wi-Fi, ale nie mimo nej, skontrolujte externú URL aplikácie Companion, Home Assistant Cloud alebo vzdialený prístup, povolenie mobilných dát a pripojenie TLS/SSL.",
          "refreshTroubleshooting": "Prečo obnovenie nemusí fungovať",
          "refreshTroubleshootingIntro": "RUBISE môže požiadať aplikáciu Companion o aktualizáciu polohy. Telefón, operačný systém, sieť a povolenia aplikácie ju však môžu odmietnuť, oneskoriť alebo preskočiť. RUBISE koná, až keď Home Assistant dostane nový stav sledovača.",
          "refreshTarget": "Cieľ príkazu na obnovenie",
          "refreshTargetUnavailable": "Pre tento profil momentálne nie je určený žiadny kompatibilný cieľ notify aplikácie Companion.",
          "refreshWatchedEntities": "Sledovaná odpoveď sledovača",
          "refreshWatchedUnavailable": "Zatiaľ nebol určený žiadny sledovač schopný obnovenia.",
          "directServiceIntro": "Na overenie, či samotná aplikácia Home Assistant Companion odpovedá, spustite toto z Nástrojov pre vývojárov Home Assistant -> Služby:",
          "directServiceAfter": "Po spustení skontrolujte, či sa sledovač zariadenia aktualizuje, či sa spúšťač poslednej aktualizácie Companion zmení na Push Notification a či sa telefón vie spojiť s Home Assistant mimo Wi-Fi.",
          "directServiceNeedsProfile": "Vytvorte alebo vyberte profil, aby sa vygenerovalo presné volanie služby Home Assistant pre jeho mobilný cieľ."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefón nikdy neopustí Domov",
            "body": "Skontrolujte povolenie polohy na pozadí, sledovanie polohy v aplikácii Companion, Sledovanie podľa zón v Androide, Vždy a Presnú polohu v iPhone, vybranú entitu a či Home Assistant dostáva aktualizácie, kým je telefón preč."
          },
          "markerMissing": {
            "title": "Značka telefónu sa na mape nezobrazuje",
            "body": "Sledovač možno posiela iba názvy zón namiesto presných súradníc. Zastrážanie pri odchode môže stále používať stav Doma/Preč."
          },
          "personStaysHome": {
            "title": "Osoba zostáva Doma po odchode telefónu",
            "body": "Osoba môže používať stacionárny sledovač, napríklad Wi-Fi, Bluetooth alebo prítomnosť podľa routera. Pre správanie pri odchode špecifické pre telefón vyberte priamo device_tracker telefónu."
          },
          "needsAttention": {
            "title": "Profil zobrazuje Vyžaduje pozornosť",
            "body": "Otvorte podrobnosti stavu profilu. RUBISE by mal zobraziť presný problém, napríklad chýbajúcu entitu, nedostupnú entitu, zastaranú aktualizáciu, chýbajúcu zónu Domov, neplatnú podmienku alebo stav alarmu, ktorý nie je vhodný."
          },
          "didNotArm": {
            "title": "Nezastrážilo",
            "body": "Skontrolujte, či po spustení RUBISE nastal skutočný prechod z Doma na Preč, skončila odkladacia lehota, alarm bol Odstrážený, nezodpovedala žiadna podmienka Nezastrážiť, údaje o polohe boli čerstvé a vybraný režim prešiel bežnými kontrolami zastrážania."
          }
        },
        "liveMap": {
          "action": "Test polohy naživo",
          "actionShort": "Test naživo",
          "openForProfile": "Otvoriť test polohy naživo pre tento profil",
          "title": "Test domácej zóny naživo",
          "description": "Overte zónu Domov v Home Assistant a polohy zariadení naživo, ktoré používa Zastrážanie pri odchode telefónu.",
          "safetyNote": "Toto je iba diagnostický pohľad naživo. Nikdy nemení stav alarmu a RUBISE neukladá históriu polôh.",
          "trackedOnly": "Iba sledované zariadenia",
          "allLocationDevices": "Všetky zariadenia HA schopné určiť polohu",
          "deviceScope": "Rozsah zariadení s polohou",
          "homeZone": "Domáca zóna",
          "devices": "Zariadenia a stav sledovania",
          "available": "Dostupné",
          "unavailable": "Nedostupné",
          "needsAttention": "Vyžaduje pozornosť",
          "radius": "Polomer",
          "sourceHomeAssistant": "Zdroj: Home Assistant",
          "centerConfigured": "Stred nastavený",
          "coordinatesHidden": "Súradnice sú v diagnostike RUBISE skryté.",
          "homeZoneNeedsAttention": "Home Assistant neposkytol použiteľnú polohu a polomer zóny Domov.",
          "liveDiagnosticOnly": "Iba diagnostika naživo",
          "diagnosticOnly": "Iba vizuálna diagnostika. Pre zastrážanie pri odchode zostáva rozhodujúci stav entity Home Assistant.",
          "coordinatesAvailable": "Súradnice dostupné",
          "coordinatesUnavailable": "Súradnice nedostupné",
          "mapPreviewLimited": "Náhľad mapy obmedzený",
          "nativeRendererUnavailable": "Natívny vykresľovač mapy nie je dostupný",
          "fallbackDiagram": "Diagram polohy domácej zóny",
          "retryRenderer": "Skúsiť vykresľovač mapy znova",
          "copySafeDiagnostics": "Kopírovať bezpečnú diagnostiku",
          "copied": "Skopírované",
          "refreshState": "Obnoviť stav naživo",
          "profileSelector": "Testovaný profil",
          "allProfiles": "Všetky profily",
          "trackedByRubise": "Sleduje RUBISE",
          "trackedByProfile": "Sleduje profil {profile}",
          "diagnosticsOnly": "Iba diagnostika",
          "lastUpdated": "Naposledy aktualizované",
          "updatedSeconds": "Aktualizované pred {seconds} s",
          "updatedMinutes": "Aktualizované pred {minutes} min",
          "updatedHours": "Aktualizované pred {hours} h",
          "updatedDays": "Aktualizované pred {days} dňami",
          "unknownAge": "Posledná aktualizácia neznáma",
          "accuracy": "Presnosť +/- {meters} m",
          "notStored": "Polohy naživo sa zobrazujú iba v tomto náhľade nastavenia a RUBISE ich neukladá.",
          "noProfiles": "Zatiaľ nie sú nastavené žiadne zapnuté profily odchodu telefónu.",
          "noEntities": "Pre tento výber nie sú viditeľné žiadne entity schopné určiť polohu.",
          "noMarkerExplanation": "Zastrážanie pri odchode môže stále používať stav Doma/Preč, ale nie je dostupná žiadna značka naživo.",
          "visualOnly": "Diagnostický diagram",
          "insideVisual": "Vizuálne vnútri zóny Domov",
          "outsideVisual": "Vizuálne mimo zóny Domov",
          "mapUnavailable": "Náhľad mapy nie je dostupný. Zastrážanie pri odchode telefónu zostáva nedotknuté.",
          "diagnosticListAvailable": "Diagnostický zoznam naživo je stále dostupný a nevykoná sa žiadna akcia alarmu.",
          "readinessResult": "Výsledok pripravenosti",
          "simulationResult": "Simulácia odchodu",
          "unnamedProfile": "Nepomenovaný profil",
          "stale": "Zastarané",
          "states": {
            "home": "Doma",
            "not_home": "Preč",
            "away": "Preč",
            "unknown": "Neznáme",
            "unavailable": "Nedostupné",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historický snímok",
          "historicalDiagnosticSnapshot": "Historický diagnostický snímok. Rozhodujúci zostáva stav Home Assistant naživo.",
          "takeoverPending": "Opätovné pripojenie z iného používateľa Home Assistant bolo týmto zariadením overené {{time}}. Nebolo prenesené žiadne oprávnenie. Skontrolujte účet a ak je zmena očakávaná, túto registráciu odvolajte.",
          "orphanedTransport": "Nahradený prenos mobilnej aplikácie Home Assistant sa nepodarilo automaticky odstrániť. Nemá žiadne oprávnenie RUBISE; starý záznam zariadenia Home Assistant odstráňte počas údržby.",
          "denyRoleRequest": "Zamietnuť žiadosť o rolu",
          "roleRequestPending": "Požadovaná rola: {{role}}. Ovládanie alarmu je pozastavené, kým sa táto žiadosť nevyrieši v nastavení zariadenia.",
          "denyRoleConfirm": "Zamietnuť žiadosť o rolu {{role}}? Súčasná schválená rola a registrácia zariadenia sa zachovajú."
        },
        "graceRadiusSummary": "+ {distance} {unit} rezerva mapy",
        "units": {
          "meters": "Metre",
          "feet": "Stopy",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Zastrážiť automaticky",
          "quickArmPrompt": "Poslať upozornenie Rýchleho zastrážiť",
          "monitorOnly": "Iba sledovať",
          "help": "Vyberte, čo sa stane po uplynutí odkladacej lehoty odchodu a prejdení všetkých bezpečnostných kontrol."
        },
        "noNotificationDestination": "Zatiaľ nie sú nastavené žiadne zariadenia na upozornenia.",
        "quickArm": {
          "title": "Upozornenie Rýchleho zastrážiť",
          "description": "Odchádzajúcej osobe pošlite tlačidlo upozornenia namiesto automatického zastrážania.",
          "requirePin": "Vyžadovať PIN",
          "noPin": "Nevyžadovať PIN",
          "noPinWarning": "Rýchle zastrážiť bez PIN umožňuje tomuto zariadeniu požiadať o vybraný režim zastrážania bez zadania PIN. Používajte iba na dôveryhodnom osobnom zariadení.",
          "noPinAck": "Rozumiem, že toto dôveryhodné zariadenie môže počas aktuálnej epizódy odchodu požiadať o tento režim zastrážania bez PIN."
        },
        "confirmation": {
          "title": "Potvrdenie zastrážania",
          "description": "Vyberte, kto dostane výsledok po úspešnej alebo zablokovanej žiadosti o zastrážanie pri odchode.",
          "phoneArmingDevices": "Všetky telefóny so zastrážaním cez telefón",
          "initiatorOnly": "Iba zariadenie odchodu alebo iniciujúce zariadenie",
          "initiatorPlusSelected": "Zariadenie odchodu alebo iniciujúce zariadenie plus vybraní príjemcovia",
          "selectedRecipients": "Iba vybraní príjemcovia",
          "allEnabledDevices": "Všetky zapnuté zariadenia na upozornenia"
        },
        "blockedRoute": {
          "off": "Vypnuté",
          "initiatorOnly": "Iba zariadenie odchodu alebo iniciujúce zariadenie",
          "fallback": "Vybraní náhradní príjemcovia"
        },
        "notificationRouting": {
          "title": "Smerovanie upozornení",
          "description": "Vyberte, kam RUBISE posiela výzvy Rýchleho zastrážiť a výsledky zastrážania pri odchode pre tento profil.",
          "required": "Tento profil potrebuje cieľ upozornení, kým sa dá zapnúť.",
          "help": "Profily Automatického zastrážania a Rýchleho zastrážiť vždy upozornia dotknuté zariadenie odchodu alebo vybranú trasu. Profily iba na sledovanie môžu zostať tiché.",
          "enabledDevices": "zapnutých zariadení"
        },
        "reliability": {
          "title": "Spoľahlivosť polohy",
          "description": "Voliteľné kontroly pre telefóny, ktoré sa zdajú uviaznuté na Doma, pretože Home Assistant nedostal nedávnu aktualizáciu. Tieto kontroly nikdy samy nezastrážia.",
          "summary": "kontrola zastaranosti {minutes} min",
          "staleHomeVerification": "Overovať zastarané aktualizácie Doma",
          "staleHomeHelp": "Keď je vybraný telefón stále Doma, ale nedávno sa neaktualizoval, RUBISE môže požiadať jedno kompatibilné zariadenie s aplikáciou Companion o novú aktualizáciu polohy.",
          "maxHomeAgeMinutes": "Maximálny vek aktualizácie Doma (minúty)",
          "minRefreshIntervalMinutes": "Minimálny interval obnovenia (minúty)",
          "responseWindowSeconds": "Okno odpovede (sekundy)",
          "lateWindowMinutes": "Neskoré okno odpovede (minúty)",
          "wifiHint": "Použiť odpojenie od Wi-Fi ako náznak obnovenia",
          "wifiHintHelp": "Iba voliteľný náznak. Zmena stavu Wi-Fi môže vyžiadať novú aktualizáciu telefónu, ale nikdy sa nepočíta ako odchod.",
          "wifiStatusEntity": "Entita stavu Wi-Fi",
          "wifiHintNotice": "Použite binary sensor alebo pomocníka, ktorý predstavuje stav pripojenia Wi-Fi. Nikdy to nie je spúšťač zastrážania.",
          "notifyOnStale": "Upozorniť, keď sa aktualizácia Doma stane zastaranou",
          "notifyOnRefreshFailure": "Upozorniť, keď žiadosť o obnovenie zlyhá",
          "notifyOnRecovery": "Upozorniť, keď sa zastaraný sledovač zotaví",
          "requestLocationUpdate": "Vyžiadať aktualizáciu polohy telefónu",
          "testAction": "Otestovať spoľahlivosť",
          "testResult": "Test spoľahlivosti",
          "refreshResult": "Žiadosť o obnovenie polohy",
          "refreshRequested": "Aktualizácia polohy Companion vyžiadaná. Čaká sa až {seconds} s na včasnú aktualizáciu sledovača; neskoré odpovede sa potom stále priraďujú.",
          "diagnosticOnly": "Výsledok obnovenia je iba diagnostický. Zastrážanie stále vyžaduje bežnú zmenu stavu z Doma na Preč.",
          "fullTestAction": "Spustiť úplný test obnovenia polohy aplikácie Companion",
          "fullTestRunning": "Beží úplný test obnovenia. Môže čakať až {seconds} s na včasnú odpoveď sledovača.",
          "target": "Cieľ: {target}",
          "commandLabel": "Príkaz: {command}",
          "stagePreflight": "Predbežná kontrola",
          "stageNotify": "Volanie služby notify",
          "stageReceipt": "Potvrdenie Companion",
          "stageUpdateTrigger": "Spúšťač poslednej aktualizácie",
          "stageTracker": "Aktualizácia sledovača",
          "stageResult": "Výsledok",
          "stagePassed": "Prešlo",
          "notifyAccepted": "Prijaté Home Assistant cez {service}.",
          "receiptRequested": "Potvrdenie vyžiadané. História upozornení ukáže, či udalosť potvrdenia Companion zodpovedala tomuto príkazu.",
          "receiptNotRequested": "Potvrdenie nebolo pre tento cieľ vyžiadané.",
          "triggerEntitiesWatched": "Sledované možné senzory spúšťača poslednej aktualizácie: {count}.",
          "triggerUnavailable": "S týmto profilom nie je bezpečne spojený žiadny senzor spúšťača poslednej aktualizácie Companion.",
          "trackerTimely": "Sledovač sa aktualizoval v rámci včasného okna po {seconds} s.",
          "trackerLate": "Sledovač sa aktualizoval neskoro po {seconds} s.",
          "noTimelyResponse": "V priebehu {seconds} s sa nezistila žiadna aktualizácia sledovača. Neskoré odpovede sa stále sledujú.",
          "noResponse": "Pred uplynutím {minutes}-minútového neskorého okna odpovede sa nezistila žiadna aktualizácia sledovača.",
          "waitingForTracker": "Čaká sa až {seconds} s na včasnú aktualizáciu sledovača.",
          "watchedTrackers": "Sledované entity odpovede sledovača: {entities}"
        },
        "history": {
          "title": "História aktivity odchodu telefónu",
          "description": "Nedávne rozhodnutia Zastrážania pri odchode telefónu, aktualizácie sledovačov, žiadosti o obnovenie, odkladacie lehoty a výsledky zastrážení. Tento záznam je iba diagnostický a nikdy neovláda zastrážanie.",
          "unavailable": "História aktivity odchodu telefónu je dočasne nedostupná.",
          "capacityWarning": "Staršie záznamy aktivity odchodu telefónu boli vyčistené, pretože sa dosiahol bezpečnostný limit.",
          "retention": "Uchovávanie",
          "retentionHelp": "Záznamy sa po vybranej dobe uchovávania automaticky čistia.",
          "days": "Dní: {count}",
          "coordinatePolicy": "Snímky súradníc",
          "coordinatePolicyHelp": "Predvolene žiadne. Približné a presné snímky sú voliteľné údaje na riešenie problémov a nikdy sa nezobrazujú v hromadnej histórii, upozorneniach ani protokoloch.",
          "detailedUpdates": "Zaznamenávať podrobné aktualizácie sledovača",
          "detailedUpdatesHelp": "Keď je zapnuté, okrem súhrnnej aktivity sa uchovávajú aj významné pozorovania aktualizácií sledovača.",
          "coordinateScope": "Rozsah zachytávania súradníc",
          "profileSection": "História aktivity",
          "profileSectionHelp": "Vyberte, či tento profil zaznamenáva ďalšie aktualizácie sledovača alebo prepisuje globálne pravidlo snímok súradníc.",
          "profileDetailedUpdates": "Zaznamenávať podrobné aktualizácie pre tento profil",
          "profileDetailedUpdatesHelp": "Použite to pri diagnostike jedného telefónu alebo osoby bez zapnutia podrobného zachytávania pre každý profil.",
          "profileCoordinatePolicy": "Pravidlo snímok súradníc profilu",
          "profileCoordinatePolicyHelp": "Globálne používa celosystémové nastavenie histórie aktivity odchodu telefónu.",
          "clearConfirm": "Vymazať históriu aktivity odchodu telefónu? História alarmu, história upozornení a nastavenia profilov zostanú nedotknuté.",
          "retry": "Skúsiť znova",
          "downloadSnapshot": "Stiahnuť snímok histórie",
          "downloadSnapshotFailed": "Snímok histórie aktivity odchodu telefónu sa nepodarilo stiahnuť.",
          "downloadSnapshotPrivacy": "Tento diagnostický snímok obsahuje iba bezpečný hromadný pohľad na históriu. Presné súradnice, PIN kódy, štítky, prístupové údaje, tokeny upozornení a surové údaje sledovačov nie sú zahrnuté.",
          "clear": "Vymazať históriu aktivity",
          "loadMore": "Načítať viac",
          "noRecords": "Tomuto zobrazeniu nezodpovedajú žiadne záznamy aktivity odchodu telefónu.",
          "unknownProfile": "Neznámy profil",
          "noReason": "Nebol zaznamenaný žiadny ďalší dôvod.",
          "coordinatesStored": "Snímok súradníc uložený",
          "coordinatesHidden": "Žiadny snímok súradníc",
          "coordinatesHiddenHelp": "Súradnice sú pre tento záznam vypnuté, nedostupné z Home Assistant alebo skryté pravidlom.",
          "coordinateSnapshotVisible": "Snímok súradníc je viditeľný iba v tomto zobrazení podrobností, pretože bol výslovne zapnutý.",
          "ranges": {
            "1": "Posledných 24 hodín",
            "7": "Posledných 7 dní",
            "30": "Posledných 30 dní",
            "90": "Posledných 90 dní"
          },
          "filters": {
            "timeRange": "Časové rozpätie",
            "profile": "Profil",
            "entity": "Osoba alebo sledovač",
            "category": "Kategória",
            "outcome": "Výsledok",
            "detailLevel": "Podrobnosť",
            "coordinates": "Súradnice",
            "allProfiles": "Všetky profily",
            "allEntities": "Všetky osoby a sledovače",
            "allCategories": "Všetky kategórie",
            "allOutcomes": "Všetky výsledky",
            "allDetails": "Súhrn aj podrobnosti",
            "allCoordinates": "Všetky stavy súradníc",
            "withCoordinates": "So snímkom súradníc",
            "withoutCoordinates": "Bez snímku súradníc",
            "clear": "Vymazať filtre"
          },
          "summary": {
            "total": "Spolu: {count}",
            "success": "Úspešných: {count}",
            "failure": "Zlyhaných: {count}",
            "blocked": "Zablokovaných: {count}",
            "cancelled": "Zrušených: {count}",
            "with_coordinates": "So súradnicami: {count}"
          },
          "categories": {
            "tracker": "Sledovač",
            "refresh": "Obnovenie polohy",
            "episode": "Epizóda odchodu",
            "grace": "Odkladacia lehota",
            "arm": "Žiadosť o zastrážanie",
            "quick_arm": "Rýchle zastrážiť",
            "profile": "Profil",
            "system": "Systém"
          },
          "outcomes": {
            "success": "Úspech",
            "failure": "Zlyhanie",
            "blocked": "Zablokované",
            "skipped": "Preskočené",
            "cancelled": "Zrušené",
            "info": "Informácia",
            "pending": "Čaká",
            "no_timely_response": "Žiadna včasná odpoveď",
            "no_response": "Žiadna odpoveď"
          },
          "detailLevels": {
            "summary": "Súhrn",
            "detailed": "Podrobné"
          },
          "coordinatePolicies": {
            "global": "Použiť globálne nastavenie",
            "none": "Neukladať súradnice",
            "approximate": "Ukladať približné snímky",
            "exact": "Ukladať presné snímky"
          },
          "coordinateScopes": {
            "significant": "Iba významné udalosti",
            "detailed": "Súhrnné a podrobné aktualizácie"
          },
          "events": {
            "tracker_state_changed": "Stav sledovača sa zmenil",
            "tracker_update_observed": "Zaznamenaná aktualizácia sledovača",
            "tracker_stale_detected": "Sledovač zastaral",
            "tracker_recovered": "Sledovač sa zotavil",
            "wifi_hint_detected": "Zistený náznak odchodu z Wi-Fi",
            "wifi_hint_ignored": "Náznak odchodu z Wi-Fi ignorovaný",
            "location_refresh_planned": "Obnovenie polohy naplánované",
            "location_refresh_preflight_blocked": "Predbežná kontrola obnovenia polohy zablokovaná",
            "location_refresh_requested": "Obnovenie polohy vyžiadané",
            "location_refresh_accepted": "Obnovenie polohy prijaté",
            "location_refresh_failed": "Obnovenie polohy zlyhalo",
            "location_refresh_receipt_confirmed": "Príjem obnovenia polohy potvrdený",
            "location_refresh_command_accepted": "Príkaz na obnovenie polohy prijatý",
            "location_refresh_command_failed": "Príkaz na obnovenie polohy zlyhal",
            "location_refresh_update_trigger_observed": "Zaznamenaný spúšťač aktualizácie polohy",
            "location_refresh_tracker_response_timely": "Zaznamenaná včasná odpoveď sledovača",
            "location_refresh_tracker_response_late": "Zaznamenaná neskorá odpoveď sledovača",
            "location_refresh_no_timely_response": "Žiadna včasná odpoveď",
            "location_refresh_command_received_no_tracker_yet": "Príkaz prijatý, čaká sa na sledovač",
            "location_refresh_phone_ack_no_tracker_update": "Telefón potvrdil, ale sledovač sa neaktualizoval",
            "location_refresh_no_phone_ack": "Žiadne potvrdenie telefónu",
            "location_refresh_no_response_final": "Žiadna odpoveď pred uplynutím neskorého okna",
            "location_refresh_paused_alarm_not_disarmed": "Obnovenie polohy pozastavené, pretože alarm nie je odstrážený",
            "location_refresh_response_fresh": "Zaznamenaná nová aktualizácia polohy",
            "location_refresh_response_late": "Zaznamenaná neskorá aktualizácia polohy",
            "location_refresh_no_response": "Žiadna odpoveď na obnovenie polohy",
            "departure_episode_started": "Epizóda odchodu sa začala",
            "departure_grace_started": "Odkladacia lehota odchodu sa začala",
            "departure_grace_cancelled": "Odkladacia lehota odchodu zrušená",
            "departure_grace_completed": "Odkladacia lehota odchodu dokončená",
            "quick_arm_prompt_sent": "Výzva Rýchleho zastrážiť odoslaná",
            "quick_arm_action_used": "Akcia Rýchleho zastrážiť použitá",
            "auto_arm_requested": "Automatické zastrážanie vyžiadané",
            "arm_request_accepted": "Žiadosť o zastrážanie prijatá",
            "arm_request_blocked": "Žiadosť o zastrážanie zablokovaná",
            "arm_request_failed": "Žiadosť o zastrážanie zlyhala",
            "arm_request_skipped_already_armed": "Žiadosť o zastrážanie preskočená, pretože alarm už bol zastrážený",
            "profile_paused": "Profil pozastavený",
            "profile_resumed": "Profil obnovený",
            "profile_needs_attention": "Profil vyžaduje pozornosť",
            "history_capacity_cleanup": "Vyčistenie kapacity histórie"
          },
          "detailTitle": "Podrobnosti aktivity odchodu telefónu",
          "detail": {
            "event": "Udalosť",
            "time": "Čas",
            "outcome": "Výsledok",
            "profile": "Profil",
            "entity": "Osoba alebo sledovač",
            "state": "Zmena stavu",
            "category": "Kategória",
            "detailLevel": "Úroveň podrobností",
            "reason": "Dôvod",
            "coordinates": "Snímok súradníc",
            "safeSummaryParams": "Bezpečné súhrnné údaje",
            "safeDiagnostics": "Bezpečná diagnostika",
            "privacyNote": "Toto zobrazenie podrobností nikdy neukladá PIN kódy, štítky, prístupové údaje, tokeny upozornení ani surové údaje sledovačov. Snímky súradníc sa zobrazujú iba vtedy, keď sú výslovne zapnuté."
          },
          "disabledNotice": "História aktivity odchodu telefónu je pozastavená. Zastrážanie pri odchode telefónu stále funguje normálne, ale nová diagnostická aktivita sa nezaznamenáva.",
          "enabled": "Zaznamenávať históriu aktivity odchodu telefónu",
          "enabledHelp": "Uchováva krátku diagnostickú históriu zmien prítomnosti, žiadostí o obnovenie, odkladacích lehôt a výsledkov zastrážení pri odchode.",
          "longRetentionConfirm": "Dlhé uchovávanie môže odhaliť rutiny domácnosti a rýchlo zväčšiť úložisko. Pokračovať s touto dobou uchovávania?",
          "exactCoordinatesConfirm": "Presné snímky polohy môžu odhaliť vzorce pohybu domácnosti a ukladajú sa lokálne do vyčistenia. Zapnúť ukladanie presných súradníc?",
          "viewOnMap": "Zobraziť na testovacej mape zóny Domov",
          "open": "Otvoriť históriu aktivity",
          "modalTitle": "História aktivity odchodu telefónu",
          "modalDescription": "Prezrite si nedávne aktualizácie sledovačov, žiadosti o obnovenie, odkladacie lehoty a výsledky zastrážení pri odchode bez načítania celého záznamu na hlavnej stránke.",
          "settings": "Nastavenia histórie",
          "advancedFilters": "Filtre",
          "calendarView": "Zobrazenie kalendára",
          "monthPrevious": "Predchádzajúci mesiac",
          "monthNext": "Nasledujúci mesiac",
          "calendarUnavailable": "Zobrazenie kalendára je dočasne nedostupné.",
          "coordinateMarker": "Poloha: {count}",
          "selectedDay": "Vybraný deň: {day}",
          "noActivityForDay": "Pre tento deň nebola zaznamenaná žiadna aktivita odchodu telefónu.",
          "lastActivity": "Posledná aktivita",
          "noRecentActivity": "Žiadna nedávna aktivita",
          "viewActivity": "Zobraziť aktivitu",
          "closeDetail": "Zavrieť podrobnosti",
          "weekdays": {
            "sun": "Ne",
            "mon": "Po",
            "tue": "Ut",
            "wed": "St",
            "thu": "Št",
            "fri": "Pi",
            "sat": "So"
          }
        },
        "warning": {
          "title": "Poloha telefónu sa môže oneskoriť",
          "body": "Zastrážanie pri odchode telefónu závisí od aktualizácií prítomnosti Home Assistant. Telefóny môžu oneskoriť aktualizácie GPS na pozadí kvôli batérii, mobilným dátam, operačnému systému alebo obmedzeniam aplikácie Companion. Túto funkciu otestujte na vlastnom telefóne, než sa na ňu spoľahnete.",
          "learnMore": "Otvoriť sprievodcu nastavením a testovaním",
          "dismissForever": "Zavrieť navždy",
          "dismissConfirmBody": "Skryť toto upozornenie na spoľahlivosť Zastrážania pri odchode telefónu? Môžete ho znova zobraziť v časti Systém > Nastavenia rozhrania."
        },
        "departureSystem": {
          "peerRefresh": "Požiadať ostatné telefóny o aktuálnu polohu, keď niekto odíde",
          "peerRefreshHelp": "Zastrážanie čaká až 60 sekúnd po odkladacej lehote na ich odpovede. Telefóny s vypnutými aktualizáciami polohy sa nikdy nepýtajú.",
          "state": {
            "home": "Doma",
            "away": "Preč",
            "unknown": "Neznáme",
            "absent": "Neprítomný"
          },
          "unknownPhone": "telefón",
          "wifiModes": {
            "wifi_only": "Iba Wi-Fi",
            "wifi_or_location": "Wi-Fi alebo poloha",
            "wifi_and_location": "Wi-Fi a poloha (najbezpečnejšie)"
          },
          "householdTitle": "Kontrola domácnosti",
          "reportingZones": "Iba aktualizácie zón",
          "createdOn": "Vytvorené na zariadení {name}",
          "reportingOff": "Aktualizácie polohy vypnuté",
          "exempt": "Ignoruje kontrolu domácnosti",
          "extraPeople": "Započítať aj týchto ľudí:",
          "reportingInterval": "Aktualizácie každých {minutes} min",
          "homeNetworks": "Domáce siete Wi-Fi: {count}",
          "departureGrace": "Rozsah odchodu: {meters} m",
          "wifiArming": "Zastrážanie cez domácu Wi-Fi",
          "exemptLabel": "Zastrážiť, aj keď sú ostatní doma",
          "wifiGrace": "Minúty mimo domácej Wi-Fi",
          "unknownAsHome": "Počítať členov s neznámou polohou ako doma",
          "wifiOnlyAckRequired": "Pred uložením potvrďte upozornenie o samotnej Wi-Fi.",
          "exemptAckRequired": "Pred uložením potvrďte upozornenie o kontrole domácnosti.",
          "wifiOnlyAck": "Rozumiem riziku zastrážení iba podľa Wi-Fi",
          "exemptAck": "Rozumiem, že toto pravidlo môže zastrážiť alarm, kým sú ľudia vo vnútri",
          "unknownAsHomeWarning": "Ak je to zapnuté, telefón, ktorý je vypnutý alebo offline, blokuje každé pravidlo odchodu.",
          "exemptHelp": "Preskočí kontrolu domácnosti pre toto pravidlo. Použite ju iba pre režimy Doma alebo Noc.",
          "householdOffWarning": "Kontrola domácnosti je vypnutá: každé pravidlo zastráži samo, aj keď je niekto iný ešte doma.",
          "wifiArmingHelp": "{name} hlási, keď opustí vašu domácu sieť Wi-Fi. RUBISE stále rozhoduje a uplatňuje každú kontrolu domácnosti.",
          "wifiOnlyWarning": "Wi-Fi môže vypadnúť z mnohých dôvodov, napríklad pri reštarte routera alebo slabom signáli. Pri samotnej Wi-Fi je jedinou ochranou odkladacia lehota.",
          "householdHelp": "Pravidlá odchodu nezastrážia, kým je doma ktokoľvek iný sledovaný RUBISE. Počítajú sa všetci sledovaní pravidlom a ľudia, ktorých tu zaškrtnete."
        },
        "pausedAbsent": "Pozastavené: neprítomný"
      },
      "operationalStates": {
        "active": "Pripravené",
        "suspended": "Pozastavené",
        "needs_attention": "Vyžaduje pozornosť",
        "invalid": "Neplatné"
      },
      "issues": {
        "invalid_name": "Názov je neplatný",
        "invalid_alarm_action": "Akcia alarmu je neplatná",
        "days_required": "Vyberte aspoň jeden deň v týždni",
        "action_target_removed": "Cieľ akcie bol odstránený",
        "invalid_time": "Plánovaný čas je neplatný",
        "approval_schedule_changed": "Zmeny plánu odvolali schválenie",
        "recipe_changed_while_suspended": "Recept sa počas pozastavenia zmenil",
        "approval_required": "Vyžaduje sa schválenie správcom",
        "approval_revoked": "Schválenie správcom bolo odvolané",
        "action_target_purged": "Cieľ akcie bol natrvalo odstránený",
        "invalid_timezone": "Časové pásmo nie je platné časové pásmo IANA",
        "scheduled_disarm_not_allowed": "Plánované odstrážanie nebolo výslovne povolené",
        "legacy_pin_migration_review_required": "Vyžaduje sa kontrola po odstránení staršieho uloženého oprávnenia PIN",
        "action_required": "Pridajte aspoň jednu akciu",
        "invalid_start_time": "Čas začiatku je neplatný",
        "action_target_disabled": "Cieľ akcie je vypnutý",
        "invalid_mode_filter": "Obmedzenie režimu alarmu je neplatné",
        "id_required": "Chýba identifikátor receptu",
        "invalid_trigger_state": "Stav spúšťača nie je podporovaný",
        "invalid_action": "Definícia akcie je neplatná",
        "trigger_states_required": "Vyberte aspoň jeden stav alarmu alebo pravidlo Upozornení senzorov",
        "invalid_json_payload": "Údaje akcie nie sú platný JSON",
        "json_payload_must_be_object": "Údaje akcie musia byť objekt JSON",
        "invalid_event_action": "Akcia vlastnej udalosti je neplatná",
        "invalid_service_action": "Akcia služby Home Assistant je neplatná",
        "too_many_actions": "Recept obsahuje príliš veľa akcií",
        "action_payload_too_large": "Údaje akcie presahujú limit veľkosti",
        "no_end_action": "Čas konca vyžaduje výslovnú akciu konca",
        "missing_event_type": "Názov vlastnej udalosti chýba alebo je neplatný",
        "manual_action_acknowledgement_required": "Akcia kompatibility vyžaduje potvrdenie správcom",
        "invalid_days": "Neplatné dni",
        "invalid_delay_seconds": "Neplatné oneskorenie",
        "invalid_cooldown_seconds": "Neplatná pauza",
        "invalid_date_range": "Neplatný rozsah dátumov",
        "invalid_time_window": "Neplatné časové okno",
        "invalid_random_offset": "Neplatný náhodný posun",
        "invalid_recurrence": "Neplatné nastavenie opakovania",
        "nobody_home_requires_arm": "Kontrola „nikto doma“ je určená iba na zastrážanie",
        "invalid_sensor_alert_rule_ids": "Prepojené pravidlo Upozornení senzorov je neplatné",
        "too_many_sensor_alert_rules": "Prepojte najviac 16 pravidiel Upozornení senzorov"
      },
      "confirmDelete": "Odstrániť {{name}}? Odstráni sa aj jeho stav za behu.",
      "testUnnamedRecipe": "tento recept",
      "testLiveConfirm": "Toto je živý test {{name}} a vykoná reálne akcie: {{count}}. Môže ovládať pripojené zariadenia alebo zmeniť stav alarmu. Pokračovať?",
      "testLiveConfirm_one": "Toto je živý test {{name}} a vykoná reálnu akciu: {{count}}. Môže ovládať pripojené zariadenia alebo zmeniť stav alarmu. Pokračovať?",
      "testLiveConfirm_few": "Toto je živý test {{name}} a vykoná reálne akcie: {{count}}. Môže ovládať pripojené zariadenia alebo zmeniť stav alarmu. Pokračovať?",
      "time": {
        "automaticTimezone": "Automaticky používa čas Home Assistant ({{timezone}}). Zmeny časového pásma a zobrazenia 12/24 hodín sa použijú bez úpravy tohto plánu."
      },
      "dateRange": {
        "from": "Od",
        "to": "Do",
        "label": "Obmedziť na dátumy",
        "badge": "{{start}} – {{end}}",
        "help": "Spúšťa sa iba medzi týmito dátumami a potom sa sám vypne."
      },
      "results": {
        "skipped_by_user": "Preskočené",
        "cooldown_active": "Pauza",
        "household_home": "Niekto bol doma",
        "householdHomeNamed": "{{name}} bol doma",
        "outside_schedule": "Mimo svojich dní alebo časov",
        "mode_filter_inactive": "Režim alarmu nezodpovedal",
        "missed_while_offline": "Zmeškané, kým bol Home Assistant offline",
        "household_unavailable": "Prítomnosť domácnosti nebola dostupná",
        "state_changed_during_delay": "Stav alarmu sa počas oneskorenia zmenil",
        "household_unknown": "Poloha člena domácnosti bola neznáma",
        "action_target_not_registered": "Zariadenie nie je pridané v Zariadenia → Akcie alarmu",
        "action_target_unavailable": "Zariadenie je nedostupné",
        "action_capability_changed": "Zariadenie už túto akciu nepodporuje",
        "action_confirmation_required": "Akcia musí byť potvrdená v recepte",
        "action_target_excluded": "Zariadenie bolo odstránené z Akcií alarmu",
        "action_validation_failed": "Nastavenia akcie nevyhovujú zariadeniu",
        "incomplete_action": "Akcia je neúplná",
        "service_call_timeout": "Home Assistant akciu nepotvrdil včas"
      },
      "repeat": {
        "once": "Raz",
        "date": "Dátum",
        "label": "Opakovanie",
        "weekly": "Každý týždeň",
        "onceOn": "Raz dňa {{date}}",
        "dateRequired": "Vyberte dátum spustenia.",
        "onceHelp": "Spustí sa raz v tento dátum a potom sa sám vypne. Neskôr ho môžete znova zapnúť."
      },
      "runOnce": {
        "rearm": "Zapnúť znova",
        "badge": "Spustí sa raz",
        "label": "Spustiť raz a potom vypnúť",
        "help": "Po nasledujúcom úspešnom spustení sa sám vypne. Na ďalšie použitie ho znova zapnite."
      },
      "skip": {
        "undo": "Zrušiť preskočenie",
        "skipNext": "Preskočiť ďalšie spustenie",
        "skipping": "Preskakuje sa {{date}}"
      },
      "nobodyHome": {
        "badge": "Nikto doma",
        "label": "Iba keď nikto nie je doma",
        "help": "Používa domácnosť z Odchodu telefónu, alebo každú osobu Home Assistant, ak žiadna nie je. Ak je niekto doma alebo sa prítomnosť nedá overiť, nič sa nezastráži."
      },
      "randomOffset": {
        "badge": "Náhodne ±{{minutes}} min",
        "label": "Náhodný posun (minúty)",
        "help": "Posunie každý začiatok a koniec o najviac tento počet minút, každý deň inak, aby dom nevyzeral automatizovane. 0 to vypne."
      },
      "reactionLimits": {
        "title": "Kedy reagovať",
        "delay": "Oneskorenie (sekundy)",
        "delayBadge": "Po {{seconds}} s",
        "cooldown": "Pauza (minúty)",
        "mode": "Iba keď je zastrážené ako",
        "cooldownBadge": "Pauza {{minutes}} min",
        "window": "Iba medzi týmito časmi",
        "windowHelp": "Rozsah môže prechádzať cez polnoc.",
        "modeHelp": "Kontroluje režim, v ktorom bol alarm zastrážený.",
        "delayHelp": "S oneskorením sa akcie vykonajú, iba ak je alarm po uplynutí oneskorenia stále v rovnakom stave.",
        "sensorAlertNote": "Pri Upozornení senzora je režimom aktuálny režim alarmu a Iba keď je odstrážené platí, kým je alarm odstrážený. Po oneskorení sa akcie vykonajú, ak je reakcia stále zapnutá a stále prepojená s pravidlom."
      },
      "errors": {
        "invalid_recurrence": "Vyberte platné nastavenie opakovania.",
        "no_next_run": "Nie je naplánované žiadne nasledujúce spustenie na preskočenie.",
        "date_range_in_past": "Tento rozsah dátumov už skončil.",
        "invalid_delay_seconds": "Oneskorenie musí byť 0 až 3600 sekúnd.",
        "invalid_time_window": "Vyberte rôzne časy začiatku a konca.",
        "once_date_in_past": "Tento dátum a čas už uplynuli.",
        "invalid_cooldown_seconds": "Pauza musí byť 0 až 1440 minút.",
        "invalid_random_offset": "Náhodný posun musí byť 0 až 60 minút.",
        "invalid_date_range": "Vyberte dátum začiatku, ktorý je rovnaký ako dátum konca alebo skorší.",
        "scheduler_unavailable": "Plánovač zatiaľ nebeží. Skúste to o chvíľu znova.",
        "nobody_home_requires_arm": "„Iba keď nikto nie je doma“ je určené iba na zastrážanie.",
        "smart_arm_rule_revision_conflict": "Toto pravidlo bolo zmenené inde, napríklad v aplikácii RUBISE. Načítajte znova a skúste to ešte raz.",
        "tag_is_personal": "Toto je niečí osobný štítok, preto nemôže spúšťať akcie.",
        "tag_already_used": "Už ho používa iný štítok v tomto zozname.",
        "tag_not_in_home_assistant": "Home Assistant už tento štítok nemá.",
        "alarm_step_not_allowed": "Čo má alarm urobiť, vyberte v časti Alarm, nie ako akciu."
      },
      "tags": {
        "help": "Štítok použijete tak, že ho naskenujete telefónom alebo panelom alarmu. Štítok nikdy nedokazuje, kto ho naskenoval, preto sa odstráženie overuje rovnako ako pri tlačidle Odstrážiť.",
        "empty": "Zatiaľ žiadne štítky. Pridajte si jeden k vchodovým dverám, na nočný stolík alebo do garáže.",
        "add": "Nový štítok",
        "neverUsed": "Zatiaľ nepoužitý",
        "lastUsed": "Naposledy použitý: {{details}}",
        "alarmNone": "Nechať bez zmeny",
        "alarmSwitch": "Zastrážiť, keď je vypnutý; odstrážiť, keď je zapnutý",
        "alarmMode": "Zastrážiť v tomto režime",
        "actionsAfterAlarm": "Voliteľné akcie, ktoré sa spustia po tom, čo alarm prijme požiadavku.",
        "homeAssistant": "Spustiť aj automatizácie Home Assistanta",
        "homeAssistantHelp": "Home Assistant dostane štítok s týmto názvom pre vaše automatizácie.",
        "who": "Kto ho môže použiť",
        "onPanel": "Na paneli alarmu",
        "ask": "Opýtať sa, kto to je",
        "anyone": "Ktokoľvek",
        "onPanelHelp": "Zastráženie a odstráženie vždy vyžadujú PIN alebo osobný štítok.",
        "anyoneWarning": "Tieto akcie môže spustiť ktokoľvek, kto stojí pri paneli, a jedna z nich niečo otvorí alebo spustí skript.",
        "people": "Len tieto osoby",
        "devices": "Len na týchto zariadeniach",
        "noneIsAll": "Ak nič nevyberiete, je povolené všetko.",
        "when": "Kedy funguje",
        "onlyBetween": "Len medzi týmito časmi",
        "ends": "Ukončiť po určitom dátume",
        "lastDay": "Posledný deň",
        "pause": "Pauza medzi skenovaniami (sekundy)",
        "link": "Štítok",
        "linkRubise": "Nálepka alebo vytlačený kód RUBISE",
        "linkScanned": "Nálepka alebo kód, ktorý ste už mali",
        "linkHomeAssistant": "Štítok Home Assistanta „{{name}}“",
        "replace": "Nahradiť stratený štítok",
        "replaceBody": "Stará nálepka alebo vytlačený kód prestane po uložení fungovať. Potom zapíšte alebo vytlačte nový.",
        "label": "Nálepka a kód",
        "nothing": "Pridajte akciu alebo vyberte, čo má alarm urobiť.",
        "start": {
          "title": "Začať s",
          "good_night": "Dobrú noc",
          "leaving": "Odchod z domu",
          "home": "Som doma",
          "lights": "Svetlá",
          "garage": "Garáž"
        },
        "nextScan": "Pri ďalšom skene",
        "nextScanHelp": "Pridajte sem akcie a štítok sa bude striedať: jeden sken spustí akcie vyššie, ďalší sken tieto.",
        "whenDisarming": "Pri odstrážení",
        "whenDisarmingHelp": "Nechajte prázdne, ak sa majú spustiť rovnaké akcie ako pri zastrážení.",
        "notify": "Dať vedieť správcom, keď sa použije",
        "notifyHelp": "Na telefón im príde upozornenie s názvom štítka, kto ho použil a kde.",
        "readers": "Aj na týchto čítačkách",
        "readersHelp": "Ak štítok zastráži, odstráži, niečo otvorí alebo sa pýta, kto to je, daná osoba hneď potom na čítačke naskenuje svoj vlastný štítok alebo prst.",
        "labelHelp": "Vytlačte tento kód a umiestnite ho tam, kde ho budete používať. Ak chcete radšej zapísať NFC nálepku, otvorte štítok v aplikácii v časti Nástroje > Štítky.",
        "personalNote": "Štítky, ktoré ukazujú, kto to je, nájdete v Správe prístupových údajov.",
        "openCredentialManager": "Otvoriť Správu prístupových údajov"
      }
    },
    "system": {
      "statistics": "Štatistiky",
      "sensors": "Senzory",
      "zones": "Zóny",
      "alertRules": "Pravidlá upozornení",
      "users": "Používatelia",
      "uiSettings": "Nastavenia rozhrania",
      "panelLanguage": "Jazyk panela",
      "panelLanguageHelp": "Platí pre panely RUBISE Home Alarm a História alarmu. Zariadenia na upozornenia si ponechávajú vlastný jazyk.",
      "ui": {
        "clockFormat": {
          "label": "Formát hodín",
          "description": "Určuje, ako sa v paneloch RUBISE Home Alarm zobrazujú časy. Vykonávanie plánov stále používa miestny čas Home Assistant.",
          "options": {
            "auto": "Auto",
            "24h": "24-hodinový",
            "12h": "12-hodinový"
          }
        }
      },
      "historyAppearance": {
        "title": "Vzhľad Histórie alarmu",
        "description": "Vyberte farebnú tému natívneho panela História alarmu. Svetlý a tmavý režim sa v Histórii alarmu stále prepínajú dynamicky.",
        "theme": {
          "label": "Téma Histórie alarmu",
          "description": "Ovláda iba farby a vizuálne efekty natívneho panela História alarmu.",
          "options": {
            "blue": "Modrá / Predvolená",
            "noir": "Noir",
            "red": "Červená",
            "gold": "Zlatá",
            "green": "Zelená",
            "pink": "Ružová",
            "barebones": "Minimalistická"
          },
          "optionDescriptions": {
            "blue": "Predvolená modrá téma RUBISE s modrou/indigovou tmavou paletou a azúrovou svetlou paletou.",
            "noir": "Čierne a odtiene sivej s minimálnym farebným nádychom.",
            "red": "Tmavá paleta vínovej červenej a svetlá paleta šarlátovej červenej.",
            "gold": "Tmavá paleta medovej zlatej a svetlá paleta zlatožltej.",
            "green": "Tmavá paleta smaragdového lesa a svetlá paleta limetkovej zelenej.",
            "pink": "Tmavá paleta malinovej ružovej a svetlá paleta jahodovej ružovej.",
            "barebones": "Rýchly režim s plnými svetlými/tmavými paletami a zníženými tieňmi, žiarou, rozmazaním, farebnými prechodmi a animáciami pre pomalé prehliadače alebo nástenné panely."
          }
        },
        "themeUiElements": {
          "label": "Farby udalostí témy",
          "description": "Vyberte, či ovládacie prvky kategórií udalostí zachovajú známe farby alebo sa prispôsobia vybranej téme Histórie.",
          "options": {
            "semantic": "Zachovať farby udalostí",
            "themed": "Zodpovedať vybranej téme"
          },
          "optionDescriptions": {
            "semantic": "Spustenie alarmu, spustený senzor, udalosť senzora a ovládacie prvky zastrážania/odstrážania si zachovajú známe farby kategórií.",
            "themed": "Ovládacie prvky udalostí sa prispôsobia vybranej téme pre jednotnejší vzhľad."
          }
        },
        "note": "Toto mení iba panel História alarmu. Nemení hlavný konfiguračný panel ani tému Home Assistant."
      },
      "hideDisabledArmModes": "Skryť vypnuté režimy zastrážania",
      "hideDisabledArmModesHelp": "Na paneli Prehľad zobraziť iba zapnuté režimy",
      "sidebarPanels": "Bočné panely",
      "configurationPanel": "Konfiguračný panel RUBISE Home Alarm",
      "configurationPanelHelp": "Prepnite cez Nastavenia > Zariadenia a služby > RUBISE Home Alarm > Konfigurovať",
      "alarmHistoryPanel": "Panel História alarmu",
      "reloadIntegrationHelp": "Znova načítajte integráciu, aby sa zmeny použili",
      "reloadIntegration": "Znova načítať integráciu",
      "reloadPanelVisibility": "Použiť zmeny viditeľnosti panelov (obnoví stránku)",
      "integratedRfBridge": "Integrovaný RF Bridge",
      "integratedRfBridgeEnabled": "Integrovaný RF Bridge zapnutý",
      "integratedRfBridgeEnabledHelp": "Zapne interné párovanie, príjem a beh registra RF.",
      "consumeExternalRfBridgeEvents": "Externý príjem udalostí RF vyradený",
      "consumeExternalRfBridgeEventsHelp": "RUBISE už nespracúva externe spúšťané udalosti rf_bridge_*.",
      "emitCompatRfBridgeEvents": "Vysielať externé udalosti kompatibility",
      "emitCompatRfBridgeEventsHelp": "Zverejňovať overenú integrovanú aktivitu RF ako zdokumentované udalosti rf_bridge_* pre automatizácie a ďalšie integrácie.",
      "createRfBinarySensors": "Vytvoriť entity binary sensor RF",
      "createRfBinarySensorsHelp": "Sprístupniť integrované senzory RF ako entity binary_sensor Home Assistant.",
      "pairingWindowSeconds": "Sekundy okna párovania",
      "pairingWindowSecondsHelp": "Ako dlho zostane okno učenia otvorené pred odkladacou lehotou.",
      "pairingSafetyEnabled": "Bezpečnostné okno párovania zapnuté",
      "pairingSafetyEnabledHelp": "Prijať krátku odkladaciu lehotu neskorých záberov po zatvorení hlavného okna párovania.",
      "pairingSafetySeconds": "Sekundy bezpečnostného okna párovania",
      "pairingSafetySecondsHelp": "Dĺžka odkladacej lehoty neskorých záberov po hlavnom okne učenia.",
      "maxStoredBursts": "Maximum uložených záberov",
      "maxStoredBurstsHelp": "Obmedzte uchovávaný zásobník záberov používaný pre diagnostiku a kontext importu.",
      "integratedRuntime": "Integrovaný beh",
      "standaloneCompatRuntime": "Vyradený beh externého príjmu",
      "pairedRfSensors": "Spárované senzory RF",
      "storedBursts": "Uložené zábery",
      "externalPlatforms": {
        "title": "Externé platformy",
        "alarmEntity": "Entita alarmu",
        "pinPolicy": "Pravidlo PIN pre externé platformy",
        "pinPolicyHelp": "Určuje, ako sa správajú volania služby alarm_control_panel v Home Assistant pre HomeKit, Google Home a ďalšie externé platformy.",
        "codeRequiredForArming": "Kód vyžadovaný na zastrážanie",
        "enabledModes": "Zapnuté režimy",
        "configureInHomeAssistant": "HomeKit a Google Home nastavte v Home Assistant, nie tu.",
        "noPinWarning": "Odstrážanie bez PIN je pre externé platformy zapnuté. Použite to iba vtedy, ak sú vaša inštancia Home Assistant, hlasoví asistenti a sieť plne dôveryhodné.",
        "policies": {
          "armWithoutPin": "Zastrážiť bez PIN, odstrážiť s PIN",
          "alwaysRequirePin": "Vždy vyžadovať PIN",
          "noPinRequired": "Povoliť zastrážanie a odstrážanie bez PIN"
        }
      },
      "systemInfo": "Informácie o systéme",
      "haVersion": "Verzia Home Assistant",
      "alarmState": "Stav alarmu",
      "integration": "Integrácia",
      "alwaysOn": "ZAP.",
      "officialLanguages": "Oficiálne jazyky",
      "funStyles": "Zábavné štýly",
      "selectedLanguage": "Vybraný jazyk: {{language}}",
      "description": "Popis: {{description}}",
      "panelTabs": {
        "title": "Karty panela",
        "description": "Vyberte, ktoré konfiguračné karty sa zobrazia v hornej navigácii. Skrytie karty nevypne danú funkciu ani neodstráni jej nastavenia.",
        "alwaysVisible": "Vždy viditeľné",
        "showAll": "Zobraziť všetko",
        "hideIntegrationManagers": "Skryť správcov integrácií",
        "errorCannotHideAll": "Aspoň jedna konfigurovateľná karta musí zostať viditeľná.",
        "errorInvalidTabs": "Jedno alebo viac ID kariet nie je platných."
      },
      "smartCardSetup": {
        "title": "Inteligentná karta RUBISE Home Alarm",
        "description": "Nastavte modernú kartu alarmu RUBISE na dashboarde Home Assistant. Predvolená entita alarmu Home Assistant naďalej funguje na pozadí.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Iba zaregistrujte kartu. Najlepšie, ak dashboardy radšej upravujete sami.",
            "action": "Použiť expertné nastavenie"
          },
          "recommended": {
            "title": "Odporúčané",
            "description": "Pridajte kartu RUBISE do Prehľadu a skryte predvolenú kartu alarmu Home Assistant, kde je to podporované.",
            "action": "Použiť odporúčané nastavenie"
          },
          "compatibility": {
            "title": "Kompatibilita",
            "description": "Pridajte kartu RUBISE, ale ponechajte viditeľnú aj predvolenú kartu alarmu Home Assistant.",
            "action": "Použiť nastavenie kompatibility"
          }
        },
        "resource": {
          "title": "Zdroj karty",
          "register": "Zaregistrovať zdroj Inteligentnej karty",
          "installed": "Nainštalované",
          "missing": "Chýba",
          "needsReload": "Vyžaduje sa opätovné načítanie",
          "manualRequired": "Vyžaduje sa ručné nastavenie",
          "unknown": "Neznáme"
        },
        "dashboard": {
          "title": "Karta dashboardu",
          "add": "Pridať Inteligentnú kartu RUBISE do Prehľadu",
          "remove": "Odstrániť kartu vytvorenú RUBISE",
          "added": "Pridané",
          "notAdded": "Nepridané",
          "alreadyExists": "Už existuje",
          "manualRequired": "Vyžaduje sa ručné nastavenie",
          "target": "Cieľový dashboard",
          "unknown": "Neznáme"
        },
        "defaultCard": {
          "title": "Predvolená karta alarmu Home Assistant",
          "hide": "Skryť predvolenú kartu alarmu Home Assistant",
          "show": "Zobraziť predvolenú kartu alarmu Home Assistant",
          "visible": "Viditeľná",
          "hidden": "Skrytá",
          "notSupported": "Nepodporované",
          "manualRequired": "Vyžaduje sa ručné nastavenie",
          "unknown": "Neznáme",
          "description": "Zachová entitu alarmu, automatizácie, služby a históriu funkčné, ale skryje predvolenú kartu v automatických dashboardoch Prehľad, kde je to podporované."
        },
        "actions": {
          "check": "Skontrolovať nastavenie",
          "copyYaml": "Kopírovať YAML karty na ručné nastavenie",
          "copyResource": "Kopírovať URL zdroja",
          "copied": "Skopírované",
          "openHelp": "Otvoriť pomocníka k nastaveniu"
        },
        "manual": {
          "title": "Ručné nastavenie",
          "description": "Použite tieto údaje, ak Home Assistant nevie dashboard bezpečne aktualizovať automaticky."
        },
        "result": {
          "applied": "Nastavenie inteligentnej karty použité.",
          "expertApplied": "Expertné nastavenie inteligentnej karty použité.",
          "recommendedApplied": "Odporúčané nastavenie inteligentnej karty použité.",
          "compatibilityApplied": "Nastavenie kompatibility inteligentnej karty použité.",
          "resourceRegistered": "Zdroj inteligentnej karty zaregistrovaný.",
          "cardAdded": "Karta RUBISE pridaná do Prehľadu.",
          "cardRemoved": "Karta vytvorená RUBISE odstránená.",
          "defaultHidden": "Predvolená karta alarmu Home Assistant skrytá.",
          "defaultShown": "Predvolená karta alarmu Home Assistant zobrazená.",
          "noDuplicate": "Karta RUBISE Home Alarm už na tomto dashboarde existuje.",
          "notManaged": "Táto karta nebola vytvorená RUBISE a nebude sa automaticky odstraňovať.",
          "manualFallback": "Automatické nastavenie nebolo možné. Kartu môžete stále pridať ručne.",
          "notSafe": "Tento dashboard sa nepodarilo bezpečne zmeniť, takže sa neurobili žiadne automatické zmeny.",
          "reloadRequired": "Zaregistrované",
          "copied": "Skopírované",
          "copyFailed": "Kopírovanie zlyhalo.",
          "statusFailed": "Stav nastavenia sa nepodarilo skontrolovať.",
          "actionFailed": "Akcia nastavenia inteligentnej karty zlyhala.",
          "ok": "Hotovo.",
          "registered": "Zdroj inteligentnej karty zaregistrovaný.",
          "updated": "Zdroj inteligentnej karty aktualizovaný.",
          "removed": "Karta vytvorená RUBISE odstránená.",
          "hidden": "Predvolená karta alarmu Home Assistant skrytá.",
          "visible": "Predvolená karta alarmu Home Assistant zobrazená.",
          "notFound": "Nenašla sa žiadna karta vytvorená RUBISE.",
          "addFailed": "Kartu RUBISE sa nepodarilo pridať automaticky.",
          "manualRequired": "Vyžaduje sa ručné nastavenie.",
          "targetViewMissing": "Cieľové zobrazenie dashboardu sa nenašlo.",
          "entityNotFound": "Entita alarmu sa v registri entít nenašla.",
          "notManagedOrEdited": "Karta vytvorená RUBISE bola upravená alebo ju nebolo možné overiť, takže sa neodstránila automaticky.",
          "defaultNotHiddenCardMissing": "Predvolená karta nebola skrytá, pretože najprv sa nepodarilo overiť kartu RUBISE.",
          "invalidProfile": "Neznámy profil nastavenia inteligentnej karty."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Karta alarmu",
          "description": "Prispôsobte kartu alarmu RUBISE a nastavenie dashboardu na vyhradenej karte Karta alarmu.",
          "open": "Otvoriť Kartu alarmu"
        }
      },
      "guidedSetup": {
        "title": "Sprievodné nastavenie",
        "heading": "Spustiť sprievodné nastavenie alarmu",
        "description": "Kedykoľvek si prezrite kontrolný zoznam základného nastavenia alarmu: používatelia, zóny, senzory, režimy zastrážania, upozornenia, ciele akcií, história a Inteligentná karta alarmu.",
        "run": "Spustiť sprievodné nastavenie",
        "lastCompleted": "Naposledy dokončené: {{time}}",
        "never": "nikdy"
      },
      "warnings": {
        "title": "Upozornenia",
        "phoneDepartureReliability": "Upozornenie na spoľahlivosť Zastrážania pri odchode telefónu",
        "phoneDepartureReliabilityHelp": "Znova zobraziť žlté upozornenie k nastaveniu, ak bolo zatvorené zo stránky Zastrážania pri odchode telefónu.",
        "showPhoneDepartureReliabilityAgain": "Znova zobraziť upozornenie"
      },
      "storageHealth": {
        "status": "Stav",
        "needsAttention": "Vyžaduje pozornosť",
        "valid": "Platné",
        "schema": "Schéma",
        "issues": "Problémy",
        "validate": "Overiť teraz",
        "notCommitted": "Nepotvrdené",
        "title": "Stav úložiska",
        "classification": "Klasifikácia",
        "lastMigration": "Posledný starší most",
        "committed": "Potvrdené a overené",
        "openRecovery": "Otvoriť zálohu a obnovu",
        "downloadDiagnostics": "Stiahnuť bezpečnú diagnostiku",
        "loadFailed": "Stav úložiska je dočasne nedostupný.",
        "description": "Overenie živého úložiska RUBISE iba na čítanie. Overenie nikdy neprepisuje, neresetuje ani nemigruje údaje.",
        "recommended": "Odporúčané",
        "categories": {
          "access": "Prístup k úložisku",
          "integrity": "Integrita úložiska",
          "general": "Overenie úložiska",
          "schema": "Schéma alebo migrácia",
          "orphaned": "Osirotené alebo staršie údaje"
        },
        "unknownIssue": "RUBISE našiel stav úložiska, ktorý vyžaduje kontrolu.",
        "guidance": {
          "access": "Skontrolujte povolenia úložiska Home Assistant a voľné miesto na disku a potom overte znova.",
          "orphaned": "Pred vyradením položku skontrolujte. Neodstraňujte živé úložisko iba podľa jeho názvu.",
          "schema": "Vytvorte zálohu a potom skontrolujte diagnostiku migrácie, než úložisko zmeníte alebo vyradíte.",
          "integrity": "Stiahnite bezpečnú diagnostiku a obnovte overenú zálohu, ak overenie naďalej zlyháva.",
          "general": "Stiahnite bezpečnú diagnostiku a pred zmenami úložiska skontrolujte podrobnosti overenia."
        },
        "retained": "Zachované",
        "notPresent": "Neprítomné",
        "layout": "Rozloženie úložiska",
        "migrationRecovery": "Obnova pred migráciou",
        "removeMigrationRecovery": "Odstrániť obnovu migrácie",
        "removeRecoveryFailed": "Kópiu obnovy migrácie sa nepodarilo odstrániť.",
        "removeRecoveryPrompt": "Napíšte REMOVE MIGRATION RECOVERY, aby sa natrvalo odstránila zachovaná kópia obnovy pred migráciou.",
        "recoverAlarmState": "Obnoviť stav alarmu",
        "recoverAlarmStateHelp": "Alarm je v prechode zastrážania. Tým sa obnoví jeho časovač alebo dokončí vypršaný prechod; nikdy nezastráži pred termínom.",
        "transitionRecoveryFailed": "Stav alarmu sa nepodarilo obnoviť."
      },
      "navigation": {
        "label": "Sekcie systému",
        "activitySaving": "Aktivita a ukladanie",
        "securityRecovery": "Bezpečnosť a obnova",
        "systemDiagnostics": "Systém a diagnostika",
        "interface": "Rozhranie"
      },
      "help": {
        "title": "Sprievodca nastaveniami systému",
        "description": "Ovládacie prvky rozhrania menia iba vzhľad. Ovládacie prvky ukladania a platformy ovplyvňujú správanie na pozadí. Bezpečnosť a obnova obsahuje chránenú administráciu, zálohy, overenie úložiska a záznamy auditu. Diagnostika obsahuje informácie o nastavení a behu. Nastavenia RF Bridge sú teraz na karte RF Bridge."
      },
      "subtitle": "Usporiadajte preferencie rozhrania, aktivitu a ukladanie, bezpečnosť a obnovu a diagnostické nástroje.",
      "sync": {
        "status": "Stav",
        "copyDiagnostics": "Kopírovať bezpečnú diagnostiku",
        "copied": "Skopírované",
        "states": {
          "synchronized": "Synchronizované",
          "reconciling": "Synchronizuje sa",
          "conflict": "Vyžaduje sa kontrola",
          "stale": "Vyžaduje sa kontrola revízie",
          "error": "Chyba synchronizácie",
          "offline": "Offline"
        },
        "notAvailable": "Nedostupné",
        "reconcileNow": "Synchronizovať teraz",
        "keepLocal": "Ponechať miestne úpravy",
        "lastChecked": "Posledná kontrola revízie",
        "lastReconciled": "Posledné zosúladenie",
        "title": "Synchronizácia panela",
        "revision": "Revízia konfigurácie",
        "conflictTitle": "Zistené vonkajšie zmeny",
        "discardLocal": "Zahodiť miestne úpravy a synchronizovať",
        "copyFailed": "Diagnostiku synchronizácie sa nepodarilo skopírovať.",
        "conflictDescription": "Tento panel má neuložené úpravy. Ponechať miestne úpravy ich presunie na novšiu konfiguráciu zo servera; zahodiť ich odstráni.",
        "description": "Udržiava konfiguráciu a živý stav alarmu aktuálne bez opätovného načítania panela alebo zahodenia miestnych úprav.",
        "connection": "Pripojenie",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Prístup z aplikácie RUBISE",
        "help": "Konfiguráciu a Históriu alarmu môžu otvoriť iba profily správcu RUBISE na aktívnych osobných telefónoch.",
        "allowUsers": "Povoliť profilom Používateľ otvoriť Konfiguráciu",
        "usersHelp": "Správcovia môžu otvoriť oba panely. Používatelia na aktívnych osobných telefónoch môžu otvoriť Konfiguráciu. Hostia nikdy nezískajú prístup.",
        "configLockRecommendation": "Toto udeľuje plný prístup ku konfigurácii. Odporúča sa Zámok konfigurácie na ochranu zmien. Hostia nikdy nezískajú prístup.",
        "allowUsersHistory": "Povoliť profilom Používateľ otvoriť Históriu alarmu",
        "historyUsersHelp": "Vyžaduje zapnutú Históriu alarmu. Prístup ku konfigurácii je samostatný. Hostia nemajú prístup.",
        "options": {
          "all": "Priamy prístup",
          "elevation": "Vyžaduje sa potvrdenie",
          "disabled": "Nepovolené"
        },
        "optionDescriptions": {
          "all": "Povolené profily môžu otvoriť priamo.",
          "elevation": "Potvrďte odomknutím telefónu alebo PIN správcu.",
          "disabled": "Nepovolené"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Pred obnovou",
          "manual": "Ručný snímok",
          "recovery": "Snímok obnovy",
          "pre_import": "Pred importom",
          "scheduled": "Plánovaný snímok"
        }
      },
      "pushServices": {
        "title": "Push služby",
        "description": "Ako sa cloudové upozornenia dostanú na telefóny, keď RUBISE nie je pripojený k Home Assistant. Každý telefón si vyberá v Nastavenia > Rozšírené > Pripravenosť doručovania > Služba push. Upozornenia sú end-to-end šifrované bez ohľadu na to, ktorá služba ich prenáša.",
        "saved": "Uložené. Telefóny si teraz môžu vybrať projekt Firebase tejto domácnosti.",
        "removed": "Odstránené. Telefóny, ktoré ho používali, prejdú na Iba lokálne, kým si nevyberú inú službu.",
        "updated": "Aktualizované.",
        "service": {
          "rubiseCloud": "Cloud RUBISE",
          "homeFirebase": "Projekt Firebase tejto domácnosti",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Iba lokálne"
        },
        "homeFirebase": {
          "title": "Projekt Firebase tejto domácnosti",
          "description": "Home Assistant odosiela upozornenia cez váš vlastný projekt Firebase, bez brány RUBISE uprostred. Google ich stále prenáša.",
          "project": "Projekt",
          "sender": "Odosiela ako",
          "remove": "Odstrániť",
          "keyWarning": "Kľúč servisného účtu môže odosielať upozornenia ako váš projekt. Home Assistant ho drží v súkromí a nikdy ho znova nezobrazí ani nezahrnie do záloh.",
          "keyFile": "Kľúč servisného účtu (JSON)",
          "clientFile": "google-services.json",
          "save": "Použiť tento projekt"
        },
        "unifiedpush": {
          "title": "Povoliť UnifiedPush",
          "description": "Telefóny môžu používať distribútora UnifiedPush, napríklad ntfy, takže upozornenia neprenáša žiadna služba Google. Jeho adresa musí používať https."
        },
        "phones": {
          "title": "Telefóny",
          "unavailable": "nedostupné v tejto domácnosti"
        },
        "errors": {
          "projectMismatch": "Tieto dva súbory patria rôznym projektom Firebase.",
          "keyInvalid": "Toto nie je súbor kľúča servisného účtu Firebase.",
          "clientInvalid": "Tento google-services.json neobsahuje aplikáciu pre Android pre eu.rubise.homealarm.",
          "keyRefused": "Google tento kľúč odmietol. Skontrolujte, či je stále aktívny a smie odosielať cez Firebase Cloud Messaging.",
          "googleUnreachable": "Google nemohol tento kľúč overiť, takže sa nič nezmenilo. Skontrolujte pripojenie Home Assistant k internetu a skúste to znova.",
          "failed": "Push služby sa nepodarilo zmeniť. Skúste to znova.",
          "filesRequired": "Vyberte oba súbory.",
          "fileTooLarge": "Tieto súbory nikdy nie sú väčšie ako 64 KB.",
          "notJson": "Jeden zo súborov nie je platný JSON."
        }
      },
      "safetyDisclaimer": "Bezpečnostné upozornenie",
      "disclaimerAccepted": "Prijaté {{date}} (verzia {{version}})",
      "disclaimerNotAccepted": "Zatiaľ neprijaté — skontrolujte ho v Nastavenia › Opravy"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrované senzory RF, párovanie a diagnostika",
      "disabledNotice": "Integrovaný RF Bridge je vypnutý. Údaje registra a diagnostiku si tu stále môžete pozrieť, ale párovanie a akcie živého príjmu zostanú zablokované, kým ho nezapnete v Nastaveniach RF Bridge.",
      "refreshed": "Údaje RF Bridge obnovené.",
      "views": {
        "overview": "Prehľad",
        "pairing": "Párovanie",
        "sensors": "Senzory",
        "importExport": "Import / Export",
        "diagnostics": "Diagnostika",
        "help": "Pomocník",
        "settings": "Nastavenia"
      },
      "navSections": "Sekcie RF Bridge",
      "startPairing": "Spustiť párovanie",
      "refreshSensors": "Obnoviť senzory",
      "exportSensors": "Exportovať senzory",
      "downloadDiagnostics": "Stiahnuť diagnostiku",
      "openLiveView": "Otvoriť živé zobrazenie",
      "notices": {
        "liveOpened": "Živá aktivita senzorov otvorená.",
        "liveEnabled": "Živá aktivita senzorov zapnutá.",
        "livePaused": "Živá aktivita senzorov pozastavená.",
        "liveClosed": "Živá aktivita senzorov zatvorená.",
        "liveRefreshed": "Živá aktivita senzorov obnovená.",
        "pairingStarted": "Okno párovania spustené{{suffix}}.",
        "manualCreated": "Ručný senzor vytvorený ako {{sensorId}}.",
        "metadataUpdated": "Metadáta senzora aktualizované.",
        "resetDone": "{{name}} bol resetovaný v režime {{mode}}.",
        "codesUpdated": "Kódy aktualizované.",
        "codesUpdatedResetRecommended": "Kódy aktualizované. Pri výraznej zmene podpisu sa odporúča reset učenia.",
        "importFileLoaded": "Načítaný importný súbor {{name}}. Pred použitím ho overte.",
        "invalidJson": "Vybraný súbor nie je platný JSON.",
        "chooseImportFile": "Najprv vyberte importný súbor.",
        "importPreviewUpdated": "Náhľad importu aktualizovaný.",
        "importComplete": "Import dokončený. Pridané: {{added}}, nahradené: {{replaced}}, preskočené: {{skipped}}.",
        "noExistingSignatureMatch": "Žiadna zhoda s existujúcim podpisom",
        "exactSignatureMatch": "Presný podpis už existuje{{suffix}}",
        "overlappingSignatureMatch": "Prekrývajúci sa podpis existuje{{suffix}}",
        "onSensor": " na {{name}}",
        "anomalyUpdated": "Anomália aktualizovaná.",
        "anomaliesDismissed": "Anomálie zamietnuté.",
        "guidedPairingSaved": "Sprievodné párovanie uložilo {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} bolo odstránené z RF Bridge. Neskôr to môžete obnoviť.",
        "resetLearningTitle": "Reset učenia",
        "resetLearningAndOverrideTitle": "Reset učenia a vymazanie prepísania",
        "resetLearningMessage": "Zachová vlastníctvo a typ používateľa, ale vymaže naučený stav za behu.",
        "resetLearningAndOverrideMessage": "Zachová vlastníctvo, ale vymaže naučený stav za behu a prepísanie typu používateľa.",
        "deleteSensorTitle": "Odstrániť senzor",
        "deleteSensorMessage": "Odstrániť {{name}}? Tým sa odstráni spárovaný senzor a jeho naučený model.",
        "editCodesTitle": "Upraviť spárované kódy",
        "editCodesMessage": "Zmena spárovaných kódov môže narušiť rozpoznávanie, zneplatniť naučené správanie a môže vyžadovať reset učenia.",
        "editCodesAcknowledge": "Rozumiem, že to môže narušiť rozpoznávanie",
        "fullReplaceTitle": "Import s úplnou náhradou",
        "fullReplaceMessage": "Tým sa súčasná sada senzorov nahradí importovanými senzormi.",
        "replaceAll": "Nahradiť všetko",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Súčasných senzorov: {{count}}",
        "currentSensors_one": "Súčasný senzor: {{count}}",
        "currentSensors_few": "Súčasné senzory: {{count}}",
        "incomingSensors": "Prichádzajúcich senzorov: {{count}}",
        "incomingSensors_one": "Prichádzajúci senzor: {{count}}",
        "incomingSensors_few": "Prichádzajúce senzory: {{count}}",
        "replaceConflictsTitle": "Nahradiť konfliktné senzory",
        "replaceConflictsMessage": "Môže to prepísať existujúce senzory, ktoré majú s importom prekrývajúce sa podpisy.",
        "applyImport": "Použiť import",
        "sensorId": "ID senzora: {{id}}",
        "type": "Typ: {{type}}",
        "signature": "Podpis: {{signature}}",
        "currentSignature": "Súčasný podpis: {{signature}}",
        "typeToContinue": "Na pokračovanie napíšte {{value}}",
        "lifecycleDone": "Akcia životného cyklu senzora RF dokončená: {{action}}.",
        "lifecycleForget": "Zabudnúť potlačenie",
        "lifecycleIrreversibleMessage": "Táto akcia nemôže automaticky obnoviť predchádzajúcu konfiguráciu RF.",
        "lifecyclePreviewFailed": "Náhľad životného cyklu RF Bridge zlyhal",
        "lifecyclePurge": "Natrvalo odstrániť konfiguráciu",
        "lifecycleRestore": "Obnoviť vypnuté",
        "lifecycleRestoreMessage": "Odvodené záznamy RUBISE sa znova vytvoria bez oprávnenia spúšťať.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Súhrn systému",
        "systemSummaryDescription": "Aktuálny inventár RF Bridge a pokrytie rozpoznávania.",
        "pairedSensors": "Spárované senzory",
        "manualOverrides": "Ručné prepísania",
        "sensorsWithWarnings": "Senzory s upozorneniami",
        "pairingStatus": "Stav párovania",
        "pairingStatusDescription": "Aktuálny stav párovania a najnovší výsledok.",
        "pairingIdle": "Párovanie nečinné",
        "recentActivitySnapshot": "Snímok nedávnej aktivity",
        "recentActivityDescription": "Naposledy videné senzory z posledného obnovenia.",
        "noRecentActivity": "Žiadny snímok nedávnej aktivity",
        "liveViewHint": "Aktivitu senzorov v reálnom čase sledujte cez Senzory > Živé zobrazenie.",
        "sensorHealth": "Stav senzorov / upozornenia",
        "sensorHealthDescription": "Otvorte skupiny upozornení a senzory, ktoré vyžadujú kontrolu.",
        "diagnosticsHint": "Pokročilé podrobnosti o anomáliách a učení sú dostupné v Diagnostike.",
        "quickActions": {
          "title": "Rýchle akcie",
          "description": "Bežné akcie údržby RF Bridge.",
          "pair": {
            "title": "Spárovať senzor",
            "description": "Otvorte okno párovania a naučte nový senzor RF."
          },
          "sensors": {
            "title": "Skontrolovať senzory",
            "description": "Hľadajte, kontrolujte a spravujte spárované senzory RF."
          },
          "importExport": {
            "title": "Záloha alebo obnova",
            "description": "Exportujte spárované senzory RF alebo overte importný súbor."
          },
          "diagnostics": {
            "title": "Diagnostika",
            "description": "Skontrolujte upozornenia a stiahnite diagnostiku RF Bridge."
          }
        },
        "quickActionsDescription": "Bežné akcie údržby RF Bridge.",
        "remaining": "Zostáva {{seconds}} s",
        "status": {
          "title": "Stav RF Bridge",
          "description": "Aktuálny inventár RF Bridge a pokrytie rozpoznávania."
        },
        "runtime": "Beh",
        "recentActivityCount": "Nedávna aktivita",
        "warnings": {
          "title": "Upozornenia"
        },
        "recentActivity": {
          "title": "Snímok nedávnej aktivity",
          "description": "Naposledy videné senzory z posledného obnovenia.",
          "emptyTitle": "Žiadny snímok nedávnej aktivity",
          "emptyDescription": "Aktivitu senzorov v reálnom čase sledujte cez Senzory > Živé zobrazenie."
        },
        "noWarnings": "Žiadne upozornenia senzorov RF Bridge.",
        "warningGroups": {
          "mappingPending": "Otvorené/zatvorené zatiaľ nie je známe",
          "modeBlocked": "Zablokované režimom",
          "suppressed": "Potlačené",
          "needsReview": "Vyžaduje kontrolu",
          "noTriggerAnchor": "Bez kotvy spúšťača",
          "anomaly": "Anomália",
          "override": "Prepísanie",
          "sliceEmpty": "Prázdny rez",
          "codeEvidence": "Dôkaz kódu"
        }
      },
      "live": {
        "title": "Živá aktivita senzorov",
        "description": "Zásahy senzorov v reálnom čase, kým je tento panel otvorený.",
        "emptyTitle": "Zatiaľ žiadna živá aktivita senzorov",
        "emptyDescription": "Spustite senzor, kým je tento panel otvorený, aby sa tu zobrazila aktivita."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Stiahnite súčasné spárované senzory alebo diagnostický snímok.",
        "exportSensors": "Exportovať senzory",
        "downloadDiagnostics": "Stiahnuť diagnostiku",
        "importTitle": "Import",
        "importDescription": "Vyberte súbor JSON senzorov a pred použitím ho overte.",
        "chooseJson": "Vybrať JSON senzorov",
        "validateImport": "Overiť import",
        "previewTitle": "Náhľad / použitie",
        "previewDescription": "Skontrolujte prichádzajúce zmeny a vyberte, ako ich použiť.",
        "safe": "Bezpečné",
        "duplicates": "Duplikáty",
        "conflicts": "Konflikty",
        "addSafe": "Pridať bezpečné",
        "replaceConflicts": "Nahradiť konflikty",
        "fullReplace": "Úplná náhrada",
        "fullReplaceWarning": "Úplná náhrada odstráni a nahradí existujúce senzory.",
        "applyImport": "Použiť import",
        "noPreviewTitle": "Zatiaľ žiadny náhľad importu",
        "noPreviewDescription": "Vyberte súbor a overte ho, aby sa zobrazil náhľad zmien.",
        "table": {
          "nameId": "Názov / ID",
          "type": "Typ",
          "action": "Akcia",
          "reason": "Dôvod"
        },
        "backup": {
          "title": "Záloha",
          "description": "Exportujte spárované senzory RF alebo stiahnite diagnostický snímok."
        },
        "restore": {
          "title": "Obnova",
          "description": "Vyberte súbor JSON senzorov a pred použitím zmien ho overte."
        },
        "noPreview": "Zatiaľ žiadny náhľad importu."
      },
      "diagnostics": {
        "emptyTitle": "Nie je načítaná žiadna diagnostika",
        "emptyDescription": "Najnovší diagnostický snímok načítate obnovením alebo stiahnutím.",
        "snapshotSummary": "Súhrn snímku",
        "snapshotDescription": "Prostredie Home Assistant a súčty snímku RF Bridge.",
        "generated": "Vygenerované",
        "haVersion": "Verzia HA",
        "python": "Python",
        "timeZone": "Časové pásmo",
        "totalSensors": "Spolu senzorov",
        "uniqueCodes": "Jedinečné kódy RF",
        "dominantCodes": {
          "title": "Dominantné kódy RF"
        },
        "sensorSummary": "Súhrn diagnostiky senzorov",
        "sensorSummaryDescription": "Spárované senzory so súčasnými skupinami upozornení.",
        "anomalies": "Anomálie",
        "codeEvidence": "Dôkaz kódu",
        "sliceEmpty": "Prázdny rez",
        "downloadTitle": "Stiahnutie / surová diagnostika",
        "downloadDescription": "Stiahnite snímok alebo si prezrite surové diagnostické dáta.",
        "downloadJson": "Stiahnuť JSON diagnostiky",
        "rawJson": "Surový JSON diagnostiky",
        "snapshot": {
          "title": "Súhrn snímku"
        },
        "warnings": {
          "title": "Upozornenia senzorov"
        },
        "dominantCodesDescription": "Najčastejšie pozorované kódy RF v aktuálnom diagnostickom snímku.",
        "noDominantCodes": "V tomto snímku nie sú dominantné kódy RF.",
        "showingTopCodes": "Zobrazujú sa najčastejšie kódy RF.",
        "anomalyReview": {
          "title": "Kontrola anomálií",
          "description": "Skontrolujte kódy RF, ktoré vyzerajú súvisiace so spárovanými senzormi, ale nie sú dôveryhodnými kódmi spúšťača.",
          "empty": "Žiadne nevyriešené anomálie RF.",
          "unresolved": "Nevyriešené",
          "associated": "Priradené",
          "dismissed": "Zamietnuté",
          "doesNotTrigger": "Nespúšťa alarm",
          "associateNonTriggering": "Priradiť ako nespúšťajúci",
          "dismiss": "Zamietnuť",
          "restore": "Obnoviť",
          "unassociate": "Zrušiť priradenie",
          "markAsBattery": "Označiť ako batériu",
          "markAsTamper": "Označiť ako sabotáž",
          "autoEvidenceNote": "Automatický dôkaz iba označuje možné sprievodné alebo stavové kódy. Druh sabotáže alebo stavu musí byť potvrdený ručne alebo výslovným dôkazom zariadenia. RF Bridge nedokáže zistiť slabú batériu.",
          "seenInLastActivations": "Videné v {{count}} z posledných {{total}} prijatých aktivácií",
          "seenInLastActivations_one": "Videné v {{count}} z posledných {{total}} prijatých aktivácií",
          "seenInLastActivations_few": "Videné v {{count}} z posledných {{total}} prijatých aktivácií"
        }
      },
      "detail": {
        "selectTitle": "Vyberte senzor",
        "selectDescription": "Vyberte senzor zo zoznamu, aby sa tu zobrazili jeho podrobnosti.",
        "summary": "Súhrn",
        "summaryDescription": "Spravujte identitu senzora a metadáta prepísania.",
        "name": "Názov",
        "nameHelp": "Zobrazovaný názov v paneli",
        "userTypeOverride": "Prepísanie typu používateľa",
        "userTypeOverrideHelp": "Voliteľné ručné prepísanie. Nenastavené ponechá odvodené správanie.",
        "useInferredType": "Použiť odvodený typ",
        "sensorId": "ID senzora",
        "effectiveType": "Účinný typ",
        "userType": "Typ používateľa",
        "inherited": "Zdedené",
        "inferredType": "Odvodený typ",
        "managedZone": "Spravovaná zóna",
        "managedOrigin": "Spravovaný pôvod",
        "confidence": "Istota",
        "created": "Vytvorené",
        "saveChanges": "Uložiť zmeny",
        "resetChanges": "Obnoviť zmeny",
        "alarmRouting": "Smerovanie alarmu",
        "alarmRoutingDescription": "Ako reťazec alarmu tento senzor momentálne vyhodnocuje.",
        "alarmState": "Stav alarmu",
        "currentArmMode": "Aktuálny režim zastrážania",
        "triggerPathNow": "Cesta spúšťača teraz",
        "blockReason": "Dôvod blokovania",
        "noTriggerContext": "Žiadny aktívny kontext spúšťača",
        "blocked": "Zablokované",
        "notBlocked": "Nezablokované",
        "recognition": "Rozpoznávanie",
        "recognitionDescription": "Aktuálne oprávnenie spúšťať a stav rozpoznávania.",
        "recognitionMode": "Režim rozpoznávania",
        "triggerGate": "Brána spúšťača",
        "totalAttempts": "Pokusov spolu",
        "recognizedBursts": "Rozpoznané zábery",
        "suppressionRatio": "Pomer potlačenia",
        "lastSuppressedReason": "Posledný dôvod potlačenia",
        "triggerCapableCodes": "Kódy schopné spúšťať",
        "triggerCapableHelp": "Kódy, ktoré smú spúšťať tento senzor",
        "associatedOnlyCodes": "Iba priradené kódy",
        "associatedOnlyHelp": "Vlastnené kódy, ktoré nie sú počiatočnými kotvami spúšťača",
        "stateLearning": "Učenie stavu",
        "stateLearningDescription": "Skupiny stavov dverí, sémantika a dôkazy prechodov.",
        "stateKind": "Druh stavu",
        "learningStatus": "Stav učenia",
        "semanticMapping": "Sémantické mapovanie",
        "mappingReady": "Mapovanie pripravené",
        "mappingSource": "Zdroj mapovania",
        "transitions": "Prechody",
        "longIdleResolutions": "Rozlíšenia dlhej nečinnosti",
        "bucketA": "Signál A",
        "bucketAHelp": "Aktuálna skupina stavu A",
        "bucketB": "Signál B",
        "bucketBHelp": "Aktuálna skupina stavu B",
        "seedBucketA": "Východisková skupina A",
        "seedBucketAHelp": "Počiatočné údaje párovania strany A",
        "seedBucketB": "Východisková skupina B",
        "seedBucketBHelp": "Počiatočné údaje párovania strany B",
        "noStateTitle": "Žiadny trvalý model stavu",
        "noStateDescription": "Tento senzor momentálne nesprístupňuje trvalý model stavu.",
        "diagnosticsSummary": "Súhrn diagnostiky",
        "diagnosticsSummaryDescription": "Jednoduchý súhrn hlbších signálov za behu. Úplné rozpisy sú v Diagnostike.",
        "anomaliesDetected": "Zistené anomálie",
        "recognitionSuppressions": "Potlačenia rozpoznávania",
        "sliceEmptyCount": "Počet prázdnych rezov",
        "advancedDiagnostics": "Pokročilá diagnostika",
        "availableInDiagnostics": "Dostupné v Diagnostike",
        "viewDiagnostics": "Zobraziť diagnostiku",
        "codes": "Kódy",
        "codesDescription": "Skupiny kódov vlastníctva a spúšťača iba na čítanie.",
        "primarySignatureCodes": "Primárne / podpisové kódy",
        "primarySignatureHelp": "Primárne kotvy vlastníctva",
        "baseline": "Základ",
        "baselineHelp": "Vlastnené základné kódy",
        "triggerCapable": "Schopné spúšťať",
        "triggerCapableInitialHelp": "Počiatočné kotvy spúšťača",
        "secondaryAssociated": "Sekundárne / priradené",
        "secondaryAssociatedHelp": "Vlastnené kódy, ktoré nespúšťajú",
        "editPairedCodes": "Upraviť spárované kódy",
        "actionsDescription": "Bezpečné, citlivé a nebezpečné operácie údržby.",
        "safe": "Bezpečné",
        "sensitive": "Citlivé",
        "dangerous": "Nebezpečné",
        "saveNameType": "Uložiť názov/typ",
        "resetLearning": "Reset učenia",
        "resetLearningAndOverride": "Reset učenia a vymazanie prepísania",
        "deleteSensor": "Odstrániť senzor",
        "openClosedOverride": "Prepísanie otvorené / zatvorené",
        "needsBothSides": "Najprv vyžaduje obe strany dverí A aj B",
        "mappingConfidence": "Istota {{confidence}} - {{reason}}",
        "unmapped": "nepriradené",
        "swap": "Vymeniť",
        "automatic": "Automaticky",
        "lastSeen": "Naposledy videné",
        "primaryCodes": "Primárne kódy",
        "secondaryCodes": "Sekundárne kódy",
        "acceptedValues": "Prijaté hodnoty"
      },
      "codeList": {
        "none": "Žiadne",
        "codes": "Kódy",
        "copied": "{{title}} skopírované"
      },
      "signature": {
        "title": "Upraviť spárované kódy",
        "warning": "Zmeny podpisu môžu narušiť rozpoznávanie, zneplatniť naučené správanie a potom môžu vyžadovať reset učenia.",
        "currentSignature": "Súčasný podpis",
        "currentBaseline": "Súčasný základ",
        "currentTriggerCodes": "Súčasné kódy schopné spúšťať",
        "proposedSignature": "Navrhovaný podpis",
        "added": "Pridané",
        "removed": "Odstránené",
        "validation": "Overenie",
        "valid": "Podpis vyzerá platne",
        "invalid": "Podpis nemôže byť prázdny",
        "likelyConflicts": "Pravdepodobné konflikty",
        "exact": "presná zhoda",
        "overlap": "prekrytie",
        "acknowledge": "Rozumiem, že to môže narušiť rozpoznávanie",
        "typeUpdate": "Na pokračovanie napíšte UPDATE",
        "saveCodes": "Uložiť kódy",
        "discardConfirm": "Zahodiť neuložené zmeny podpisu?"
      },
      "time": {
        "never": "Nikdy",
        "none": "Žiadne",
        "noRecentActivity": "Žiadna nedávna aktivita",
        "justNow": "Práve teraz",
        "secondsAgo": "Pred {{count}} s",
        "secondsAgo_one": "Pred {{count}} s",
        "secondsAgo_few": "Pred {{count}} s",
        "minutesAgo": "Pred {{count}} min",
        "minutesAgo_one": "Pred {{count}} min",
        "minutesAgo_few": "Pred {{count}} min",
        "hoursAgo": "Pred {{count}} h",
        "hoursAgo_one": "Pred {{count}} h",
        "hoursAgo_few": "Pred {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Otvorené/zatvorené zatiaľ nie je známe",
          "description": "Tento senzor stále vyžaduje kontrolu, kým RUBISE dokáže úplne klasifikovať jeho aktivitu RF.",
          "effect": "Senzor sa môže rozpoznať, ale niektorému správaniu sa zatiaľ nemusí dať dôverovať.",
          "recommendedAction": "Otvorte Senzory a skontrolujte mapovanie senzora."
        },
        "modeBlocked": {
          "label": "Zablokované režimom",
          "description": "Tento senzor má aktivitu, ktorá je zablokovaná v jednom alebo viacerých režimoch alarmu.",
          "effect": "Aktivita sa môže ignorovať v režimoch, v ktorých tento senzor nesmie spúšťať.",
          "recommendedAction": "Skontrolujte nastavenia režimov senzora a priradenia zón."
        },
        "suppressed": {
          "label": "Potlačené",
          "description": "Tento senzor má aktivitu, ktorú momentálne potláčajú bezpečnostné pravidlá RF Bridge.",
          "effect": "Potlačená aktivita sa nepovýši na dôveryhodný spúšťač.",
          "recommendedAction": "Pred zmenou správania otvorte Diagnostiku a skontrolujte nedávnu aktivitu RF."
        },
        "needsReview": {
          "label": "Vyžaduje kontrolu",
          "description": "Tento senzor má naučené správanie alebo metadáta, ktoré by sa mali skontrolovať.",
          "effect": "RUBISE môže ďalej fungovať, ale senzor nemusí byť optimálne klasifikovaný.",
          "recommendedAction": "Otvorte Senzory a potvrďte typ senzora, miestnosť a správanie spúšťača."
        },
        "noTriggerAnchor": {
          "label": "Bez kotvy spúšťača",
          "description": "RUBISE neurčil pre tento senzor dôveryhodný kód RF schopný spúšťať.",
          "effect": "Senzor nemusí vedieť spustiť alarm, kým sa nenaučí spoľahlivý kód.",
          "recommendedAction": "Spustite senzor bežným spôsobom alebo ho spárujte znova, aby sa RUBISE naučil správny kód."
        },
        "common": {
          "whatItMeans": "Čo to znamená:",
          "effect": "Dopad:",
          "recommendedAction": "Čo robiť:"
        },
        "anomaly": {
          "label": "Anomália",
          "description": "Tento senzor vysiela kódy RF, ktoré nezodpovedajú jeho bežnému naučenému správaniu.",
          "effect": "Niektoré kódy môžu predstavovať sabotáž, obnovenie, stav alebo signály špecifické pre zariadenie.",
          "recommendedAction": "Skontrolujte Diagnostiku a rozhodnite, či majú extra kódy zostať iba priradené, alebo sa po opakovaných dôkazoch povýšiť."
        },
        "override": {
          "label": "Prepísanie",
          "description": "Tento senzor má ručné nastavenia, ktoré prepisujú naučené správanie RF Bridge.",
          "effect": "Ručné voľby majú prednosť pred automatickým učením.",
          "recommendedAction": "Ak prepísanie už nie je potrebné, senzor skontrolujte."
        },
        "sliceEmpty": {
          "label": "Prázdny rez",
          "description": "RUBISE nedokázal z nedávnej aktivity RF odvodiť užitočný rez aktivácie.",
          "effect": "Učenie a diagnostika môžu mať pre tento senzor menej dôkazov.",
          "recommendedAction": "Spustite senzor znova a ak upozornenie pretrváva, skontrolujte Diagnostiku."
        },
        "codeEvidence": {
          "label": "Dôkaz kódu",
          "description": "Tento senzor má dôkaz kódu RF, ktorý zatiaľ nie je dosť silný na automatické povýšenie.",
          "effect": "RUBISE bude kód držať opatrne, kým opakovaná aktivita nepotvrdí jeho úlohu.",
          "recommendedAction": "Používajte senzor normálne a skontrolujte, či má kód zostať iba priradený."
        }
      },
      "status": {
        "idle": "Nečinné",
        "success": "Úspech",
        "failed": "Zlyhalo",
        "duplicate": "Duplikát",
        "latestOutcome": "Posledný výsledok párovania",
        "warning": "Varovanie",
        "review": "Vyžaduje kontrolu",
        "confirm": "Potvrdiť"
      },
      "warningFilters": {
        "override": "Prepísanie",
        "mapping_pending": "Otvorené/zatvorené zatiaľ nie je známe",
        "suppressed": "Potlačené",
        "mode_blocked": "Zablokované režimom",
        "unresolved": "Nevyriešené",
        "no_trigger_anchor": "Bez kotvy spúšťača",
        "anomaly": "Anomália",
        "needs_review": "Vyžaduje kontrolu",
        "slice_empty": "Prázdny rez",
        "code_evidence": "Dôkaz kódu"
      },
      "sort": {
        "name": "Názov",
        "activity": "Aktivita",
        "type": "Typ",
        "created": "Vytvorené"
      },
      "sensors": {
        "description": "Hľadajte, filtrujte a kontrolujte spárované senzory.",
        "searchPlaceholder": "Hľadať názov, ID alebo kódy",
        "type": "Typ",
        "warning": "Upozornenie",
        "sort": "Zoradiť",
        "liveViewOpen": "Živé zobrazenie otvorené",
        "resetFilters": "Obnoviť filtre",
        "filtersActive": "Aktívne filtre",
        "clearFilters": "Vymazať filtre",
        "activeSearch": "Hľadanie: {{value}}",
        "activeType": "Typ: {{value}}",
        "activeWarning": "Upozornenie: {{value}}",
        "noMatch": "Aktuálnym filtrom nezodpovedajú žiadne senzory",
        "noMatchDescription": "Skúste vymazať vyhľadávanie alebo filtre upozornení.",
        "backToSensors": "Späť na senzory",
        "empty": {
          "title": "Zatiaľ žiadne spárované senzory RF",
          "description": "Spustite párovanie, aby sa naučil nový senzor RF dverí, PIR, diaľkový ovládač alebo neznámy senzor."
        },
        "details": {
          "triggerCapableCodes": "Kódy schopné spúšťať",
          "triggerCapableDescription": "Kódy dôveryhodné na aktiváciu tohto senzora RF.",
          "associatedCodes": "Priradené kódy, ktoré nespúšťajú",
          "associatedDescription": "Kódy súvisiace s týmto senzorom, napríklad sabotáž, dohľad, stav alebo neznáme sekundárne signály. Tieto alarm nespúšťajú.",
          "unresolvedAnomalies": "Nevyriešené anomálie",
          "noAssociatedCodes": "Žiadne priradené kódy, ktoré nespúšťajú.",
          "noUnresolvedAnomalies": "Žiadne nevyriešené anomálie."
        },
        "lifecycleRemovedTitle": "Odstránené RF senzory",
        "lifecycleRemovedBody": "RF Bridge uchováva tieto záznamy, aby sa dali bezpečne obnoviť. Obnovené senzory zostanú zakázané.",
        "lifecycleSuppressedTitle": "Potlačené RF podpisy",
        "lifecycleSuppressedBody": "Zabudnite potlačený podpis, aby sa rovnaké RF zariadenie dalo znova spárovať."
      },
      "pairing": {
        "control": "Ovládanie párovania",
        "controlDescription": "Spustite okno párovania a sledujte jeho aktuálny stav.",
        "window": "Okno párovania",
        "windowHelp": "Predvolená hodnota je {{defaultSeconds}} s. Pre reláciu môžete vybrať okno medzi {{minSeconds}} s a {{maxSeconds}} s.",
        "finalizing": "Dokončuje sa - prijímajú sa neskoré zábery počas {{seconds}} s",
        "active": "Párovanie aktívne - zostáva {{remaining}} s z okna {{window}} s",
        "notRunYet": "Párovanie zatiaľ nebolo spustené.",
        "manualAdd": "Ručné pridanie senzora",
        "manualAddDescription": "Pokročilá náhrada na pridanie senzora priamo zo známych kódov.",
        "optionalDisplayName": "Voliteľný zobrazovaný názov",
        "typeOverride": "Prepísanie typu",
        "unknownUnset": "Neznáme / nenastavené",
        "signatureCodes": "Podpisové kódy",
        "signaturePlaceholder": "Jeden kód na riadok alebo oddelené čiarkami",
        "signatureHelp": "Pridajte iba vlastnené podpisové kódy. ID senzora sa vygeneruje automaticky.",
        "result": "Výsledok párovania",
        "resultDescription": "Posledný výsledok párovania a skupiny vlastnených kódov.",
        "diagnostics": "Diagnostika párovania",
        "diagnosticsDescription": "Výber víťaza a súhrn profilu párovania.",
        "summaryMode": "Režim",
        "summaryWinnerReject": "Víťaz / zamietnutý",
        "summaryCoverage": "Pokrytie",
        "summaryMargin": "Rozdiel",
        "stateAnchorPrimaryCodes": "Primárne kódy kotvy stavu",
        "familyAuxiliaryCodes": "Pomocné kódy rodiny",
        "companionOnlyCodes": "Iba sprievodné kódy",
        "rawPairingProfile": "Surový profil párovania",
        "lastCreated": "Posledné párovanie vytvorilo {{sensor}}",
        "lastDuplicate": "Posledné párovanie sa zhodovalo s existujúcim senzorom.",
        "lastFailed": "Posledné párovanie zlyhalo: {{reason}}",
        "pairedWithAuxiliary": "Spárované s pomocnými kódmi",
        "pairedAsDoorFamilySensor": "Spárované ako senzor rodiny dverí",
        "pairedAsSimpleSensor": "Spárované ako jednoduchý senzor",
        "matchedExistingSensor": "Zhoda s existujúcim senzorom {{sensor}}",
        "failedGeneric": "Párovanie zlyhalo.",
        "openSensor": "Otvoriť senzor",
        "openExistingSensor": "Otvoriť existujúci senzor",
        "pairAnother": "Spárovať ďalší",
        "openDiagnostics": "Otvoriť diagnostiku",
        "title": "Spárovať senzor RF",
        "description": "Otvorte dočasné okno učenia a spustite jeden senzor RF.",
        "disabled": "Párovanie nie je dostupné, kým je RF Bridge vypnutý.",
        "status": {
          "idle": "Nečinné",
          "listening": "Počúva",
          "success": "Úspech",
          "failed": "Zlyhalo",
          "duplicate": "Duplikát"
        },
        "profile": {
          "title": "Čo párujete?",
          "auto": {
            "label": "Auto / Inteligentné zisťovanie",
            "description": "RUBISE analyzuje aktivitu RF a sám rozhodne o najlepšom modeli senzora. Toto je predvolené nastavenie a funguje dobre pre väčšinu senzorov."
          },
          "doorContact": {
            "label": "Senzor dverí / kontaktu",
            "description": "Použite pre senzory otvorené/zatvorené, ako sú dvere, okná, brány, zásuvky alebo kontaktné senzory. RUBISE bude pred uložením ako dôveryhodného senzora dverí vyžadovať dôkaz oboch stavov."
          },
          "pirMotion": {
            "label": "Senzor PIR / pohybu",
            "description": "Použite pre pohybové senzory. RUBISE očakáva opakovanú aktiváciu v štýle pohybu bez trvalých stavov otvorené/zatvorené."
          },
          "remoteOther": {
            "label": "Diaľkový ovládač / Tlačidlo / Iné",
            "description": "Použite pre diaľkové ovládače, panikové tlačidlá, zvončeky, jednorazové senzory alebo neznáme zariadenia RF. RUBISE to nebude považovať za senzor dverí/kontaktu, kým ho neskôr neskontrolujete."
          }
        },
        "instructions": {
          "auto": "Použite existujúcu logiku automatického párovania. Najlepšie, keď si nie ste istí alebo keď má senzor nezvyčajné správanie RF.",
          "doorContact": "Pri senzoroch dverí/kontaktu dokončite počas párovania 3 úplné cykly otvorenia/zatvorenia. Medzi pohybmi počkajte 2 až 3 sekundy, aby RUBISE mohol jasne oddeliť stavy.\n\nPríklad:\nOtvoriť -> počkať 2-3 s -> Zatvoriť -> počkať 2-3 s -> Otvoriť -> počkať 2-3 s -> Zatvoriť -> počkať 2-3 s -> Otvoriť -> počkať 2-3 s -> Zatvoriť\n\nSenzor dverí nepárujte iba jedným pohybom. RUBISE potrebuje oba stavy, aby ho mohol bezpečne používať ako senzor dverí/kontaktu.",
          "pirMotion": "Počas párovania pohybový senzor niekoľkokrát spustite. Ak má senzor pauzu, medzi spusteniami počkajte niekoľko sekúnd.",
          "remoteOther": "Použite to pre diaľkové ovládače, tlačidlá, zvončeky, panikové tlačidlá alebo zariadenia RF, ktoré nepredstavujú trvalý stav otvorené/zatvorené."
        },
        "lastNeedsReview": "Posledné párovanie vyžaduje kontrolu: {{reason}}",
        "confirm": {
          "title": "Nájdený nový senzor RF",
          "detectedType": "Zistený typ",
          "expectedProfile": "Očakávaný profil",
          "triggerCapableCodes": "Kódy schopné spúšťať",
          "nonTriggeringCodes": "Iba priradené kódy / kódy, ktoré nespúšťajú",
          "stateMapping": "Mapovanie stavu otvorené/zatvorené",
          "warnings": "Upozornenia"
        },
        "review": {
          "title": "Párovanie vyžaduje kontrolu"
        },
        "validation": {
          "autoMode": "Režim Auto zachoval existujúce správanie párovania.",
          "guidedConfirmRequired": "Pred uložením skontrolujte zistený senzor RF.",
          "doorTwoStateConfirmed": "Párovanie dverí/kontaktu našlo dôveryhodný dôkaz oboch stavov.",
          "pirStatelessTriggerConfirmed": "Párovanie v štýle pohybu našlo spoľahlivý dôkaz spúšťača.",
          "remoteStatelessTriggerConfirmed": "Párovanie diaľkového ovládača/tlačidla našlo spoľahlivý dôkaz spúšťača.",
          "doorMissingSecondState": "Párovanie dverí je neúplné. RUBISE zistil iba jeden spoľahlivý stav dverí, takže ho neuložil ako dôveryhodný senzor dverí/kontaktu.",
          "doorSemanticMappingAmbiguous": "Mapovanie stavu dverí je nejednoznačné. Pred dôverou tomuto senzoru ako senzoru dverí/kontaktu potvrďte strany otvorené/zatvorené.",
          "doorSecondSideOnlyAnomaly": "Druhá strana dverí sa objavila iba ako anomália alebo dôkaz, ktorý nespúšťa.",
          "doorNoTriggerAnchor": "Párovanie dverí nenašlo kotviaci kód schopný spúšťať.",
          "pirLooksTwoState": "Toto vyzerá skôr ako senzor dverí/kontaktu než pohybový senzor PIR.",
          "pirNoReliableTrigger": "Párovanie PIR nenašlo spoľahlivý kód spúšťača.",
          "remoteLooksTwoState": "Toto vyzerá skôr ako senzor dverí/kontaktu než zariadenie diaľkového ovládača/tlačidla.",
          "ownerConflict": "Párovanie našlo kódy, ktoré zrejme patria inému senzoru.",
          "duplicateSensor": "Párovanie sa zhodovalo s existujúcim senzorom.",
          "notEnoughEvidence": "Párovanie nezozbieralo dostatok spoľahlivých dôkazov RF."
        },
        "actions": {
          "tryAgain": "Skúsiť párovanie znova",
          "saveAsUnknown": "Uložiť ako neznámy / bezstavový senzor",
          "saveForReview": "Uložiť iba na kontrolu",
          "confirmSave": "Potvrdiť uloženie",
          "saveAsPirAnyway": "Aj tak uložiť ako PIR",
          "saveAsRemoteAnyway": "Aj tak uložiť ako diaľkový ovládač/tlačidlo"
        },
        "lastPendingConfirmation": "Posledné párovanie je pripravené na potvrdenie: {{reason}}",
        "sharedCodesWarning": "Používa ich aj iný senzor: {{codes}}. Tieto kódy tento senzor nikdy nespúšťajú.",
        "openSettings": "Otvoriť nastavenia RF",
        "signalsHeard": "Zachytené signály: {{count}}",
        "failure": {
          "noSignal": "RUBISE nezachytil žiadny signál. Skontrolujte, či je modul RF online, presuňte senzor bližšie a skúste to znova.",
          "tooFew": "RUBISE nezachytil dosť zreteľných signálov. Aktivujte senzor 3- alebo 4-krát s odstupom niekoľkých sekúnd a skúste to znova."
        },
        "doorNow": {
          "question": "Sú dvere práve teraz otvorené alebo zatvorené?",
          "help": "RUBISE tak vie, ktorý signál znamená otvorenie, a zatvorenie dverí nikdy nebude vyzerať ako otvorenie.",
          "notSure": "Neviem",
          "savedOpen": "Uložené: dvere sú otvorené.",
          "savedClosed": "Uložené: dvere sú zatvorené."
        }
      },
      "actions": {
        "startPairing": "Spustiť párovanie",
        "openSensors": "Otvoriť senzory",
        "openImportExport": "Otvoriť import / export",
        "openDiagnostics": "Otvoriť diagnostiku",
        "openLiveView": "Otvoriť živé zobrazenie",
        "openSystemSettings": "Otvoriť nastavenia RF Bridge",
        "openDiagnosticsFiltered": "Otvoriť Diagnostiku",
        "openSensorsFiltered": "Otvoriť Senzory",
        "openSensor": "Otvoriť senzor",
        "dismissAllAnomalies": "Zamietnuť všetky anomálie",
        "openSettings": "Otvoriť nastavenia"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Sprístupniť binary sensory RF Bridge",
          "description": "Vytvorte entity binary_sensor Home Assistant pre integrované senzory RF Bridge. Vypnite to, ak chcete, aby senzory RF spravoval iba RUBISE interne.",
          "warningDuplicateAvoidance": "Senzory RF Bridge sa v každom prípade spravujú na karte RF Bridge. Vypnite sprístupnenie, aby ste sa vyhli duplicitným riadkom binary_sensor v Home Assistant."
        },
        "title": "Nastavenia RF Bridge",
        "status": {
          "title": "Stav behu",
          "description": "Stav iba na čítanie pre integrovaný beh, vysielanie externých udalostí kompatibility, spárované senzory a uchovávané zábery."
        },
        "pairing": {
          "title": "Párovanie a uchovávanie",
          "description": "Doladte okno učenia, bezpečnostnú lehotu neskorých záberov a kapacitu diagnostických záberov."
        },
        "runtime": {
          "title": "Beh a externé integrácie",
          "description": "Ovládajte integrovaný príjem, vysielanie externých udalostí kompatibility a voliteľné entity Home Assistant."
        },
        "description": "Nastavte integrovaný príjem RF, vysielanie externých udalostí kompatibility, okná párovania a kapacitu uchovávanej diagnostiky."
      },
      "disabled": {
        "title": "RF Bridge je vypnutý",
        "description": "Uložené senzory RF a diagnostika zostávajú dostupné. Párovanie a živý príjem vyžadujú zapnutie integrovaného behu RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Slabá batéria",
        "tamper": "Sabotáž",
        "supervision": "Dohľad",
        "status": "Stavový kód",
        "unknownSecondary": "Neznámy sekundárny kód",
        "other": "Iný kód",
        "associated": "Priradený kód",
        "trigger": "Kód spúšťača",
        "unknownCompanion": "Neznámy sprievodný kód",
        "possibleCompanion": "Možný sprievodný kód",
        "possibleStatusCompanion": "Možný stavový / sprievodný kód",
        "possibleBatteryStatusCompanion": "Možný sprievodný kód batérie/stavu",
        "possibleTamperStatusCompanion": "Možný sprievodný kód sabotáže/stavu"
      },
      "help": {
        "actions": {
          "openPairing": "Otvoriť Párovanie",
          "openSensors": "Otvoriť Senzory",
          "openDiagnostics": "Otvoriť Diagnostiku",
          "openSystem": "Otvoriť Nastavenia systému",
          "openImportExport": "Otvoriť Import / Export"
        },
        "registry": {
          "services": "Služby RF Bridge",
          "sensorTypes": "Spravované typy senzorov RF",
          "warningCategories": "Kategórie diagnostických upozornení",
          "compatibilityEvents": "Voliteľné udalosti kompatibility",
          "anomalyActions": "Dostupné akcie kontroly anomálií",
          "pairingProfiles": "Profily párovania podporované touto verziou"
        },
        "sections": {
          "setup": {
            "title": "Počiatočné nastavenie",
            "points": {
              "1": "Pripojte a overte prijímač alebo most ESPHome v Home Assistant.",
              "2": "Zapnite Integrovaný RF Bridge v nastaveniach Systému.",
              "3": "Rozhodnite, či sa majú počas migrácie spracúvať samostatné udalosti kompatibility.",
              "4": "Nespúšťajte duplicitné autoritatívne reťazce, ktoré by prijímali ten istý rámec dvakrát.",
              "5": "Pred začatím párovania otvorte Diagnostiku a overte, že pozorovania prichádzajú."
            },
            "summary": "Zapnite jeden autoritatívny beh a overte čistý príjem RF.",
            "intro": "Začnite príjmom hardvéru, potom zapnite integrovaného správcu a až potom párujte alarmové senzory."
          },
          "pairing": {
            "title": "Sprievodca párovaním",
            "points": {
              "1": "Kontakt dverí: začnite so zatvorenými, spustite párovanie Kontaktu dverí a potom ich niekoľkokrát otvorte a zatvorte.",
              "2": "PIR: nechajte ho ustáliť, spustite párovanie Pohybu PIR a potom vytvorte niekoľko oddelených aktivácií pohybu.",
              "3": "Diaľkový ovládač: spustite párovanie Diaľkový ovládač / Iné a opakovane stláčajte iba zamýšľané tlačidlo.",
              "4": "Pred potvrdením skontrolujte primárne kódy spúšťača a sekundárne/stavové dôkazy.",
              "5": "Duplicitný podpis sa odmietne, pretože jedna identita RF nemôže bezpečne patriť dvom záznamom.",
              "6": "Ak je zachytenie rušivé alebo nejednoznačné, zrušte ho a zopakujte namiesto vynucovania priradenia."
            },
            "summary": "Zachyťte zámerné, opakované fyzické akcie v ohraničenom okne párovania.",
            "intro": "Párujte jedno zariadenie naraz v tichom prostredí RF a použite zodpovedajúci profil."
          },
          "anomalies": {
            "title": "Kontrola anomálií",
            "points": {
              "1": "Priraďujte iba dobre pochopené dôkazy sabotáže, dohľadu alebo stavu.",
              "2": "Zamietnutie skryje skontrolovanú anomáliu; kód tým nezíska schopnosť spúšťať.",
              "3": "Priradenie kódu zrušte, keď neskoršie dôkazy ukážu, že k senzoru nepatrí.",
              "4": "Po každej zmene modelu zopakujte kontrolované testovanie."
            },
            "intro": "Anomálie sú pozorovania, ktoré zatiaľ s istotou nezapadajú do naučeného modelu.",
            "summary": "Klasifikujte alebo zamietnite dôkazy bez náhodného povýšenia na spúšťač alarmu."
          },
          "troubleshooting": {
            "title": "Riešenie problémov",
            "summary": "Chyby lokalizujte kontrolou prenosu, vlastníctva, učenia a pravidiel v tomto poradí.",
            "points": {
              "1": "Žiadna aktivita: overte napájanie prijímača, protokoly, frekvenciu, podporu protokolu, anténu a konfiguráciu príjmu.",
              "2": "Párovanie nič nenašlo: priblížte sa, zvýšte počet zámerných opakovaní a znížte okolitý prenos RF.",
              "3": "Duplikát odmietnutý: nájdite existujúceho vlastníka namiesto vytvorenia druhého záznamu.",
              "4": "Rozpoznané, ale bez alarmu: skontrolujte oprávnenie spúšťať, stav zapnutia senzora, zónu, režim a aktuálny stav alarmu.",
              "5": "Nesprávny stav otvorené/zatvorené: zopakujte čisté smerové testovanie a skontrolujte dôkazy mapovania.",
              "6": "Príliš veľa anomálií: skôr než kódy ručne klasifikujete, skontrolujte šum prijímača a umiestnenie hardvéru."
            },
            "intro": "Začnite pri prijímači a postupujte reťazcom dopredu namiesto zmeny viacerých nastavení naraz."
          },
          "esphome": {
            "title": "Vzťah k ESPHome",
            "points": {
              "1": "Použite zdokumentovanú službu príjmu RF RUBISE alebo podporovaný most udalostí.",
              "2": "Tajné údaje ponechajte v konfigurácii ESPHome/Home Assistant, nikdy v diagnostike ani exportoch RF.",
              "3": "Pred nahraním overte vygenerované YAML ESPHome a pred zapnutím zón alarmu otestujte príjem."
            },
            "summary": "ESPHome môže prenášať pozorovania RF; RUBISE zostáva autoritou rozpoznávania.",
            "intro": "Prijímač ESPHome môže sprístupniť zachytené údaje Home Assistant a RUBISE bez vlastnenia rozhodnutí alarmu."
          },
          "what": {
            "title": "Čo RF Bridge robí",
            "summary": "Pripojte bežné senzory 433 MHz do spravovaného alarmového reťazca RUBISE.",
            "points": {
              "1": "Použite ho pre kompatibilné kontakty dverí, pohybové senzory PIR, diaľkové ovládače a podobné jednosmerné zariadenia RF.",
              "2": "RF je často neoverované a jednosmerné. Považujte ho za vstup alarmu, nie za dôkaz identity.",
              "3": "RF Bridge nenahrádza používateľov, zóny, režimy, Správcu senzorov ani stavový automat alarmu."
            },
            "intro": "Integrovaný RF Bridge prijíma rádiové pozorovania, zoskupuje zábery, rozpoznáva spárované zariadenia a vysiela normalizovanú aktivitu senzorov."
          },
          "sensorManagement": {
            "title": "Správa senzorov RF",
            "points": {
              "1": "Záznam spárovaného senzora RF ukladá metadáta rozpoznávania a učenia.",
              "2": "Záznam Správcu senzorov ovláda názov, typ, stav zapnutia, zónu a správanie alarmu.",
              "3": "Voliteľný binary_sensor Home Assistant je pohodlná projekcia, nie zdroj pravdy RF.",
              "4": "Odstránenie alebo vypnutie jednej vrstvy neznamená, že sa odstránili všetky ostatné."
            },
            "summary": "Poznajte rozdiel medzi spárovanými záznamami RF, spravovanými senzormi a entitami HA.",
            "intro": "Register RF Bridge vlastní rádiovú identitu; Správca senzorov vlastní konfiguráciu viazanú na alarm."
          },
          "edgeCases": {
            "title": "Dôležité okrajové prípady",
            "points": {
              "1": "Jedna fyzická akcia bežne vytvorí mnoho duplicitných rámcov; potlačenie záberov je očakávané.",
              "2": "Rámce batérie alebo dohľadu môžu prísť bez akcie používateľa.",
              "3": "Stratený rámec zatvorenia môže nechať premietnutý stav kontaktu zastaraný až do ďalšieho pozorovania.",
              "4": "Dve zariadenia s prekrývajúcimi sa identifikátormi nesmú dostať konfliktné vlastníctvo.",
              "5": "Rušenie, prehrávanie, interferencia alebo vybitá batéria môžu zabrániť spoľahlivému príjmu."
            },
            "intro": "Jednoduché zariadenia RF majú skutočné obmedzenia, ktoré konfigurácia nedokáže úplne odstrániť.",
            "summary": "Počítajte s duplicitnými rámcami, správami batérie, rušením a jednosmernou neistotou stavu."
          },
          "security": {
            "title": "Bezpečnosť a súkromie",
            "points": {
              "1": "RF diaľkový ovládač ani senzor nepoužívajte ako jediný faktor identity pre citlivú autorizáciu odstrážania.",
              "2": "Použite PIN, štítok alebo iné spravované prístupové údaje cez bežný autorizačný reťazec RUBISE.",
              "3": "Surové kódy RF, prístupové údaje, PIN kódy ani podpisy domácnosti nikdy nezverejňujte na snímkach obrazovky ani vo verejných protokoloch.",
              "4": "Obmedzte vystavenie udalostí kompatibility a chráňte Home Assistant, MQTT, ESPHome a sieťový prístup.",
              "5": "Uchovávajte otestovanú zálohu a pred dôverou novým mapovaniam skontrolujte neobvyklú aktivitu RF."
            },
            "intro": "Väčšina lacných senzorov 433 MHz neposkytuje silné overenie ani dôvernosť.",
            "summary": "RF považujte za pozorovateľný, opakovane prehrávateľný vstup a citlivé dôkazy držte mimo bežného rozhrania."
          },
          "frequency": {
            "title": "Kompatibilita 433 MHz",
            "summary": "Samotná frekvencia nezaručuje kompatibilitu protokolu.",
            "points": {
              "1": "Pred kúpou hardvéru overte frekvenciu zariadenia a miestne rádiové predpisy.",
              "2": "Šifrované, s pohyblivým kódom, obojsmerné alebo proprietárne produkty sa nemusia dať naučiť.",
              "3": "Dosah závisí od antén, stien, rušenia, batérií a umiestnenia prijímača."
            },
            "intro": "Prijímač musí podporovať moduláciu a protokol, ktorý vytvára fyzický senzor."
          },
          "zonesModes": {
            "title": "Zóny a režimy zastrážania",
            "points": {
              "1": "Po spárovaní priraďte spravovaný senzor do zamýšľanej zóny.",
              "2": "Zámerne zahrňte alebo vylúčte túto zónu v každom režime zastrážania.",
              "3": "Na overenie celej cesty použite živú aktivitu a kontrolovaný test zastrážania."
            },
            "summary": "Rozpoznanie nastane ako prvé; následok určuje aktuálne pravidlo alarmu.",
            "intro": "Platná aktivácia RF môže byť zámerne zablokovaná konfiguráciou zóny a režimu."
          },
          "architecture": {
            "title": "Ako sa údaje dostanú do RUBISE",
            "intro": "RUBISE oddeľuje rádiový prenos od rozpoznávania a autorizácie alarmu.",
            "points": {
              "1": "Prijímač zachytí rámec a dôveryhodná integrácia preposiela normalizované pozorovanie.",
              "2": "RF Bridge zoskupuje opakované rámce do záberov a priraďuje ich k vlastnenému spárovanému senzoru.",
              "3": "Rozpoznaná udalosť vstúpi do Správcu senzorov, kde sa uplatní pravidlo zóny a režimu.",
              "4": "Surové RF rámce nesmú priamo volať prechody alarmu ani obchádzať spravovaný reťazec senzorov."
            },
            "summary": "Prijímač do ESPHome alebo integrácie, potom rozpoznanie, Správca senzorov a logika alarmu."
          },
          "testing": {
            "title": "Bezpečný kontrolný zoznam testovania",
            "points": {
              "1": "Ponechajte alarm odstrážený a overte, že prijímač vidí fyzické zariadenie.",
              "2": "Spárujte jedno zariadenie a overte jeho názov, typ a vlastníctvo podpisu.",
              "3": "Pomocou živej aktivity otestujte každý zamýšľaný stav alebo aktiváciu pohybu.",
              "4": "Overte, že sprievodný/stavový prenos nie je označený ako schopný spúšťať.",
              "5": "Priraďte správnu zónu a overte zahrnutie v zamýšľanom režime zastrážania.",
              "6": "Spustite kontrolovaný test zastrážania s pripravenou oprávnenou metódou odstrážania."
            },
            "intro": "Samotné úspešné rádiové zachytenie nie je test alarmu od začiatku do konca.",
            "summary": "Overujte príjem, rozpoznanie, pravidlá a správanie alarmu po jednej vrstve."
          },
          "diagnostics": {
            "title": "Diagnostika a upozornenia",
            "points": {
              "1": "„Otvorené/zatvorené zatiaľ nie je známe“ a chýbajúca kotva spúšťača naznačujú neúplné učenie.",
              "2": "Zablokované režimom znamená, že rozpoznanie uspelo, ale pravidlo alarmu zabránilo spusteniu.",
              "3": "Potlačené zvyčajne naznačuje duplicitný záber alebo sprievodný prenos, ktorý nespúšťa.",
              "4": "Vyžaduje kontrolu, anomália a dôkazy kódov si vyžadujú zámerný ľudský výklad.",
              "5": "Stiahnite diagnostiku pre podporu, ale súbor považujte za citlivé metadáta domácnosti."
            },
            "summary": "Čítajte dôkazy, potlačenie a blokátory pravidiel bez odhaľovania surových signálov domácnosti.",
            "intro": "Diagnostika vysvetľuje kvalitu rozpoznania a prečo sa pozorovanie stalo alebo nestalo aktiváciou."
          },
          "sensorBehavior": {
            "title": "Správanie senzora a učenie",
            "points": {
              "1": "Primárne kódy určujú dôkaz aktivácie naučený počas zámerného párovania.",
              "2": "Sekundárne kódy môžu predstavovať batériu, sabotáž, dohľad, stav alebo neznámy sprievodný prenos.",
              "3": "Učenie sa zlepšuje s čistými opakovanými pozorovaniami v reálnych podmienkach.",
              "4": "Učenie resetujte iba vtedy, keď sú dôkazy zastarané alebo to vyžaduje zámerná zmena hardvéru."
            },
            "summary": "Opakované pozorovania oddeľujú dôkazy o spustení od prenosu batérie, sabotáže a dohľadu.",
            "intro": "Mnohé senzory RF vysielajú niekoľko súvisiacich kódov; nie každý vlastnený kód by mal aktivovať alarm."
          },
          "doorMapping": {
            "title": "Mapovanie otvorených a zatvorených dverí",
            "summary": "Stav dverí vyžaduje dôveryhodný smerový dôkaz.",
            "points": {
              "1": "Počas párovania použite zámerné cykly otvorenia a zatvorenia a vyhnite sa pohybu ostatných zariadení RF.",
              "2": "„Otvorené/zatvorené zatiaľ nie je známe“ znamená, že RUBISE senzor rozpozná, ale nevie, ktorý signál znamená otvorenie.",
              "3": "Priradenie stavu ručne nevynucujte z jediného pozorovania.",
              "4": "Pred spoľahnutím sa na históriu otvorené/zatvorené otestujte oba prechody v živej aktivite."
            },
            "intro": "Spárovaný kontakt sa môže rozpoznať skôr, než RUBISE s istotou vie, ktoré pozorovanie znamená otvorené alebo zatvorené."
          },
          "importExport": {
            "title": "Import, export a obnova",
            "summary": "Pred použitím zmien registra ich overte.",
            "points": {
              "1": "Pred významnou údržbou registra RF exportujte.",
              "2": "Overte import a skontrolujte bezpečné, duplicitné a konfliktné podpisy.",
              "3": "Pridať bezpečne je opatrné predvolené nastavenie; nahradenie konfliktov a úplná náhrada vyžadujú zámernú kontrolu.",
              "4": "Importy nenahrádzajú kontrolovaný fyzický test po obnove."
            },
            "intro": "Exporty zachovávajú konfiguráciu spárovaných senzorov pre migráciu a obnovu; importy môžu byť v konflikte so súčasným vlastníctvom."
          },
          "binarySensors": {
            "title": "Voliteľné binary sensory Home Assistant",
            "points": {
              "1": "Tieto entity zrkadlia spravovaný stav RF a sú voliteľné.",
              "2": "Ich vypnutie nevypína interné rozpoznávanie RF v RUBISE.",
              "3": "Premietnutú entitu nevracajte do RUBISE ako duplicitný zdroj alarmu."
            },
            "intro": "RUBISE môže vytvárať entity binary_sensor HA pre integrované senzory RF.",
            "summary": "Sprístupnite rozpoznané stavy pre dashboardy a automatizácie bez vytvorenia druhej cesty alarmu."
          },
          "triggerAuthority": {
            "title": "Vlastníctvo versus oprávnenie spúšťať",
            "points": {
              "1": "Párovanie dokazuje, že kódy patria jednému záznamu senzora RF.",
              "2": "Kódy schopné spúšťať sú užšia podmnožina podložená dôkazmi aktivácie.",
              "3": "Sprievodné kódy, ktoré nespúšťajú, môžu aktualizovať diagnostiku bez vyslania aktivácie.",
              "4": "Stav zapnutia senzora, zahrnutie do zóny, režim zastrážania, vyradenia a stav alarmu stále platia."
            },
            "summary": "Rozpoznaný kód nemá automaticky povolené spúšťať.",
            "intro": "Priradenie neudeľuje oprávnenie spúšťať. RUBISE vyžaduje výslovný naučený dôkaz spúšťača a bežné pravidlo alarmu."
          },
          "compatibility": {
            "title": "Externé udalosti kompatibility",
            "summary": "Zverejňujte overenú integrovanú aktivitu RF pre automatizácie a ďalšie integrácie.",
            "points": {
              "1": "Vysielanie zapnite, iba keď dôveryhodná automatizácia alebo integrácia potrebuje verejnú zmluvu udalostí.",
              "2": "Názvy udalostí zostávajú stabilné: rf_bridge_burst, rf_bridge_frame, sensor, battery a výsledky párovania.",
              "3": "Každá vyslaná udalosť nesie značky integrovaného pôvodu a normalizované polia.",
              "4": "Hodnoty RF a identifikátory senzorov považujte za súkromnú telemetriu domácnosti."
            },
            "intro": "Externé udalosti kompatibility sú voliteľné udalosti iba na výstup. RUBISE nikdy nepovažuje externe spúšťané udalosti rf_bridge_* za príjem RF."
          },
          "advanced": {
            "title": "Pokročilý režim a referencia služieb",
            "points": {
              "1": "Služby používajte na kontrolovaný príjem, párovanie, export/import, oznámenie pri štarte a reset učenia.",
              "2": "Volania služieb stále overujú dáta a prechádzajú cez správcu RF Bridge.",
              "3": "Podpisy ručne neupravujte, pokiaľ ste fyzické správanie nezachytili a neoverili."
            },
            "summary": "Nízkoúrovňové nástroje používajte, iba keď bežný sprievodný postup nestačí.",
            "intro": "Pokročilý režim odhaľuje dôkazy a ovládanie údržby; neuvoľňuje bezpečnostné pravidlá alarmu."
          }
        },
        "backToOverview": "Späť na prehľad",
        "context": {
          "what": {
            "title": "Ste v RF Bridge noví?",
            "description": "Pred párovaním si prezrite architektúru, počiatočné nastavenie a bezpečnostné hranice."
          },
          "openGuide": "Otvoriť súvisiaceho sprievodcu",
          "diagnostics": {
            "title": "Premeňte upozornenia na bezpečné akcie",
            "description": "Používajte dôkazy a kontrolu anomálií bez povyšovania neistých kódov RF."
          },
          "pairing": {
            "title": "Párujte so zámerným testovacím postupom",
            "description": "Pozrite si kroky párovania pre jednotlivé senzory, očakávané zachytenia a spracovanie duplikátov."
          },
          "sensorManagement": {
            "title": "Pochopte vlastníctvo a oprávnenie spúšťať",
            "description": "Zistite, ako sa líšia spárované záznamy, spravované senzory, zóny, režimy a voliteľné entity HA."
          },
          "importExport": {
            "title": "Zálohujte bez importu nebezpečných konfliktov",
            "description": "Pozrite si overovanie, stratégie zlučovania a čo obsahuje export RF."
          },
          "settings": {
            "title": "Nastavte integrovaný beh",
            "description": "Zapnite spracovanie RF, udalosti kompatibility, entity Home Assistant a uchovávanie párovania z tohto vyhradeného zobrazenia nastavení."
          }
        },
        "safetyTitle": "Bezpečnostná hranica",
        "snapshot": {
          "paired": "Spárované senzory RF",
          "binarySensors": "Binary sensory HA",
          "runtime": "Integrovaný beh",
          "compatEvents": "Vysielanie starších udalostí",
          "bursts": "Uložené diagnostické zábery",
          "externalEvents": "Samostatná kompatibilita udalostí"
        },
        "jumpLabel": "Prejsť do sekcie pomocníka RF Bridge",
        "title": "Sprievodca nastavením a bezpečnosťou RF Bridge",
        "snapshotTitle": "Snímok aktuálnej inštalácie",
        "snapshotUnavailable": "Živý snímok RF Bridge nie je dostupný",
        "loadFailed": "Zobrazenie Pomocníka sa nepodarilo načítať.",
        "snapshotUnavailableHelp": "Sprievodca zostáva dostupný. Metadáta za behu sa nepodarilo načítať a správanie RF sa nezmenilo.",
        "snapshotDescription": "Počty a prepínače bezpečné pre súkromie z aktuálneho registra RF Bridge. Surové kódy RF sa tu nikdy nezobrazujú.",
        "failureIsolation": "Párovanie, rozpoznávanie a prevádzka alarmu RF Bridge nie sú ovplyvnené. Skúste sprievodcu načítať znova alebo pokračujte v používaní ostatných kariet.",
        "description": "Zistite, ako sa zariadenia na 433 MHz dostanú do RUBISE, ako bezpečne spárovať senzory, ako čítať diagnostiku a ako testovať bez oslabenia ochrany alarmu.",
        "safetySummary": "Surové RF rámce nesmú obchádzať správcu párovania a rozpoznávania RF Bridge. Párovanie určuje vlastníctvo; bežné kontroly Správcu senzorov, zóny, režimu a alarmu stále rozhodujú, či udalosť môže spustiť alarm.",
        "loading": "Načítava sa sprievodca RF Bridge...",
        "eventsOutputOnly": "Tieto udalosti sú iba odchádzajúce. RUBISE nereaguje na udalosti rf_bridge_* vyvolané inými systémami.",
        "eventField": "Pole",
        "eventFieldType": "Typ",
        "eventFieldRequired": "Povinné"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Jeden z týchto kódov RF už patrí inému senzoru, takže sa neuložil. Otvorte tento senzor alebo párujte znova."
      }
    },
    "esphome": {
      "title": "Správca ESPHome",
      "yamlBuilder": "Tvorca YAML",
      "devices": "Spravované zariadenia",
      "managedDevices": "Spravované zariadenia ESPHome",
      "discoveryResults": "Výsledky objavovania",
      "relay": "Relé",
      "stateChecker": "Kontrola stavu",
      "alarmPanel": "Alarmový panel",
      "manager": {
        "intro": "Pridajte zariadenia ESPHome, ktoré sú už pripojené k Home Assistant, priraďte im úlohu RUBISE Home Alarm a skontrolujte pre ne vygenerované služby podľa úlohy.",
        "discoveryHint": "Objavovanie je na vyžiadanie. Zistené zariadenia sa nikdy nespravujú, kým ich nepridáte.",
        "discovering": "Objavuje sa...",
        "discover": "Objaviť ESPHome",
        "reloadBridge": "Znova načítať most",
        "addManually": "Pridať ručne",
        "noManagedDevices": "Zatiaľ žiadne spravované zariadenia ESPHome. Použite objavovanie alebo pridajte zariadenie ručne.",
        "discoveryIntro": "Zariadenia ESPHome sa zisťujú z registrov zariadení/entít Home Assistant. Určenie úlohy je opatrné; pred uložením úlohu skontrolujte alebo prepíšte.",
        "noDiscoveryResults": "Nenašli sa žiadne zariadenia ESPHome. Zariadenie môžete stále pridať ručne pomocou jeho predpony uzla/služby ESPHome.",
        "availableEntities": "Dostupné entity",
        "alreadyManaged": "Už spravované",
        "addDevice": "Pridať spravované zariadenie ESPHome",
        "editDevice": "Upraviť spravované zariadenie ESPHome",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostika",
            "refresh": "Obnoviť stav",
            "openBuilder": "Otvoriť tvorcu firmvéru",
            "openStage2": "Otvoriť firmvér Fázy 2",
            "reviewUnprotected": "Skontrolovať nechránený režim"
          },
          "permission": {
            "enabled": "Zapnuté",
            "disabled": "Vypnuté",
            "unknown": "Neoverené"
          },
          "registration": {
            "ready": "Zaregistrované",
            "unknown": "Neoverené",
            "pending": "Registrácia čaká"
          },
          "labels": {
            "readinessReason": "Pripravenosť",
            "actionRegistration": "Požadované akcie",
            "haPermission": "Oprávnenie akcie HA",
            "lastManifest": "Posledný manifest firmvéru"
          },
          "stage": "fáza {{stage}}",
          "grow": {
            "ready": "Inicializované",
            "unknown": "Neoverené",
            "failed": "Inicializácia zlyhala"
          },
          "methods": {
            "unknown": "Nenahlásené",
            "enhanced_github": "Rozšírené GitHub",
            "native_two_flash": "Natívne s dvoma nahraniami",
            "unprotected_native": "Nechránené natívne",
            "enhanced_local_copy": "Rozšírená lokálna kópia"
          },
          "notObserved": "Nepozorované",
          "readiness": {
            "unknown": "Pripravenosť neznáma"
          },
          "refreshing": "Obnovuje sa stav odtlačkov prstov…",
          "statusRefreshed": "Pripravenosť odtlačkov prstov obnovená.",
          "title": "Zabezpečenie a pripravenosť odtlačkov prstov",
          "openingBuilder": "Otvára sa prepojená definícia firmvéru…",
          "statusRefreshFailed": "Pripravenosť odtlačkov prstov sa nepodarilo obnoviť.",
          "builderUnavailable": "K tejto čítačke nie je prepojená žiadna presná definícia tvorcu YAML.",
          "help": "Správca ESPHome vlastní firmvér a fyzické zabezpečenie modulu. Správa prístupových údajov vlastní väzby používateľov a zaregistrovanie."
        },
        "modern": {
          "notLinked": "Nepripojené",
          "relayTransport": {
            "healthy": "V poriadku",
            "disconnected": "Odpojené",
            "unknown": "Nepozorovaná žiadna sonda",
            "transport_unconfirmed": "Prenos nepotvrdený",
            "application_error": "Cesta Home Alarm nedostupná"
          },
          "groups": {
            "credential_reader": "Čítačky prístupových údajov",
            "relay": "Relé",
            "alarm_panel": "Alarmové panely",
            "other": "Ostatné zariadenia",
            "state_checker": "Kontroly stavu"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Nedostupné",
            "waiting": "Čaká"
          },
          "actions": {
            "details": "Podrobnosti",
            "copy": "Kopírovať",
            "testReader": "Otestovať čítačku",
            "more": "Ďalšie akcie",
            "toggle": "Zapnúť alebo vypnúť {{name}}"
          },
          "sections": {
            "removed": "Odstránené zariadenia",
            "suppressed": "Potlačené objavenia"
          },
          "discovery": {
            "reachable": "Dosiahnuteľné",
            "unknownRole": "Úloha neznáma",
            "prefixConflict": "Konflikt predpony",
            "noLiveEntities": "Žiadne živé entity",
            "addressConflict": "Konflikt adresy HA",
            "resolveFirst": "Najprv vyriešiť v HA",
            "cleanupCandidate": "Kandidát na vyčistenie HA",
            "identityChanged": "Identita uzla sa zmenila",
            "conflictHelp": "RUBISE ho automaticky nespáruje znova. Najprv vyriešte konfliktný záznam ESPHome v Home Assistant."
          },
          "drawer": {
            "overview": "Prehľad",
            "diagnostics": "Diagnostika",
            "entities": "Entity",
            "services": "Služby",
            "navigation": "Podrobnosti zariadenia"
          },
          "labels": {
            "role": "Úloha",
            "state": "Stav",
            "origin": "Pôvod",
            "availability": "Dostupnosť",
            "entities": "Entity",
            "services": "Služby",
            "node": "Uzol ESPHome",
            "lastEvent": "Posledná udalosť",
            "lastProbe": "Posledná sonda",
            "haDevice": "Zariadenie Home Assistant",
            "capabilities": "Schopnosti",
            "profile": "Profil úlohy",
            "probeResult": "Výsledok sondy",
            "readerChannel": "Kanál čítačky",
            "relayTransport": "Prenos relé",
            "credentialClass": "Trieda prístupových údajov",
            "inputs": "Vstupy prístupových údajov",
            "lastActivity": "Posledná bezpečná aktivita",
            "lastProbeSuccess": "Posledná úspešná sonda",
            "bootAnnouncement": "Oznámenie pri štarte",
            "transport": "Prenos Native API",
            "synchronization": "Synchronizácia stavu",
            "pendingReboot": "Dôvod čakajúceho reštartu",
            "recoveryLevel": "Úroveň oneskorenia obnovy"
          },
          "manual": "Ručne",
          "deviceCountOne": "1 zariadenie",
          "deviceCount": "Zariadení: {{count}}",
          "deviceCount_one": "Zariadenie: {{count}}",
          "deviceCount_few": "Zariadenia: {{count}}",
          "unknownNode": "Neznámy uzol",
          "outgoingServices": "Home Assistant do ESPHome",
          "navigation": "Zobrazenia Správcu ESPHome",
          "incomingServices": "ESPHome do Home Alarm",
          "health": {
            "online": "Pripojené k Home Assistant.",
            "fingerprintReady": "Čítačka odtlačkov prstov je pripravená.",
            "disabled": "Zariadenie je v RUBISE vypnuté.",
            "waiting": "Čaká sa na stav prepojenej entity.",
            "fingerprintAction": "Zabezpečenie odtlačkov prstov vyžaduje pozornosť.",
            "firmwareAction": "Firmvér odtlačkov prstov vyžaduje pozornosť.",
            "unavailable": "Momentálne nie je dostupná žiadna prepojená entita."
          },
          "subtitle": "Spravovaných zariadení: {{count}}",
          "subtitle_one": "Spravované zariadenie: {{count}}",
          "subtitle_few": "Spravované zariadenia: {{count}}",
          "copied": "Skopírované do schránky.",
          "sectionHelp": {
            "removed": "Vylúčené z objavovania.",
            "discovered": "Kandidáti nájdení v Home Assistant.",
            "suppressed": "Automatické opätovné objavovanie je zablokované."
          },
          "entitySummary": "Prepojených entít Home Assistant: {{count}}",
          "entitySummary_one": "Prepojená entita Home Assistant: {{count}}",
          "entitySummary_few": "Prepojené entity Home Assistant: {{count}}",
          "notObserved": "Od reštartu nepozorované",
          "noEntities": "Nie sú prepojené žiadne entity Home Assistant.",
          "serviceCount": "Prichádzajúce: {{incoming}} · odchádzajúce: {{outgoing}}",
          "copyFailed": "Nepodarilo sa skopírovať do schránky.",
          "noOutgoingServices": "Pre túto úlohu nie sú žiadne odchádzajúce služby.",
          "noIncomingServices": "Pre túto úlohu nie sú žiadne prichádzajúce služby.",
          "noFingerprint": "Táto čítačka neoznamuje schopnosť odtlačkov prstov.",
          "noReaderDiagnostics": "Pre túto úlohu zariadenia nie je dostupná žiadna diagnostika špecifická pre čítačku.",
          "bootAnnouncement": {
            "pending": "Čaká",
            "received": "Prijaté"
          },
          "synchronization": {
            "pending": "Čaká",
            "ready": "Pripravené",
            "unavailable": "Nedostupné",
            "unknown": "Nepozorované"
          },
          "transportHealthySyncUnavailable": "Prenos je v poriadku, synchronizácia stavu nie je dostupná.",
          "form": {
            "role": "Úloha",
            "chooseRole": "Vybrať úlohu",
            "deviceLabel": "Popis zariadenia",
            "haDeviceId": "ID zariadenia HA",
            "noBuilderLink": "Žiadne prepojenie s tvorcom",
            "bridgeBehavior": "Správanie mosta",
            "credentialReader": "Čítačka prístupových údajov",
            "entityIds": "ID prepojených entít",
            "suggestedRole": "Navrhovaná úloha: {{role}}.",
            "node": "Uzol ESPHome / predpona služby",
            "builderModule": "Prepojený modul tvorcu YAML",
            "deviceLabelHelp": "Zobrazovaný názov iba v Home Alarm.",
            "roleRequired": "Pred uložením vyberte úlohu spravovaného zariadenia.",
            "nodeHelp": "Používa sa na zostavenie názvov služieb, napríklad node_alarm_state_update.",
            "roleHelp": "Určuje vygenerovaný profil prichádzajúcich a odchádzajúcich služieb.",
            "haDeviceIdHelp": "Voliteľné ID zariadenia v registri. Objavovanie ho vyplní automaticky, ak je dostupné.",
            "entityIdsHelp": "Voliteľné entity oddelené čiarkami použité pre kontext a budúce odvodenie schopností.",
            "builderModuleHelp": "Iba voliteľný vzťah. YAML tvorcu a správa živého zariadenia zostávajú nezávislé.",
            "bridgeBehaviorHelp": "Prichádzajúce služby ESPHome na zastrážanie a odstrážanie používajú bežnú cestu alarmu Home Assistant s poskytnutým kódom alebo PIN. Nikdy neobchádzajú kontroly PIN ani zámku."
          },
          "purge": {
            "title": "Vymazať natrvalo {{name}}",
            "resetSecurity": "Obnoviť zabezpečenie modulu",
            "keepSecurityHelp": "Bez tohto obnovenia zostane modul uzamknutý. RUBISE si ponechá jeho heslo, takže modul možno znova pridať.",
            "deleteSlot": "Odstrániť jeden slot šablóny",
            "deleteAll": "Odstrániť všetky šablóny odtlačkov prstov",
            "warning": "Natrvalo vymaže túto konfiguráciu ESPHome. Prístupové údaje odtlačkov prstov pre túto inkarnáciu sa okamžite odvolajú. Vyčistenie hardvéru sa spustí hneď, keď je to možné, a pre presné vyradené zariadenie zostane čakajúce, ak je offline."
          },
          "confirm": {
            "restore": "Obnoviť {{name}}?",
            "rediscovery": "Povoliť opätovné objavenie {{name}}?",
            "remove": "Odstrániť {{name}} zo Správcu ESPHome? Jeho služby RUBISE a odvodené oprávnenie prístupových údajov sa odvolajú, ale história sa zachová a zariadenie sa dá obnoviť vypnuté."
          },
          "feedback": {
            "reloaded": "Most ESPHome znova načítaný.",
            "purged": "Spravované zariadenie ESPHome natrvalo vymazané.",
            "enabled": "Zariadenie zapnuté a most znova načítaný.",
            "disabled": "Zariadenie vypnuté a most znova načítaný.",
            "rediscoveryAllowed": "Automatické opätovné objavovanie je znova povolené.",
            "saved": "Spravované zariadenie ESPHome uložené a most znova načítaný.",
            "discoveryFound": "Objavovanie našlo kandidátov na zariadenia ESPHome: {{count}}.",
            "discoveryFound_one": "Objavovanie našlo kandidáta na zariadenie ESPHome: {{count}}.",
            "discoveryFound_few": "Objavovanie našlo kandidátov na zariadenia ESPHome: {{count}}.",
            "excluded": "Spravované zariadenie ESPHome vylúčené a most znova načítaný.",
            "restored": "Spravované zariadenie ESPHome obnovené vo vypnutom stave.",
            "operationFailed": "Operácia Správcu ESPHome sa nedokončila. Pred ďalším pokusom obnovte stav zariadenia.",
            "partialFailure": "Konfigurácia bola uložená, ale následná operácia stále čaká alebo zlyhala. Skontrolujte stav zariadenia a skúste to znova."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Oprávnenie akcie HA",
            "expectedFirmware": "Očakávaný firmvér",
            "observedFirmware": "Pozorovaný firmvér",
            "connection": "Určené pripojenie",
            "connectionEvidence": "Dôkaz pripojenia",
            "lastIngressResult": "Posledný výsledok príjmu",
            "actionRegistered": "Akcia RF zaregistrovaná",
            "lastIngress": "Posledný prijatý príjem RF",
            "ingressCounts": "Príjem prijatý / akceptovaný / odmietnutý"
          },
          "actions": {
            "regenerateV3": "Vygenerovať nový firmvér",
            "openBuilder": "Otvoriť tvorcu firmvéru relé"
          },
          "health": {
            "applicationError": "Okruh Native API funguje, ale cesta integrovaného RF nie je dostupná.",
            "firmwareUpdateRequired": "Firmvér tohto zariadenia je pre túto verziu RUBISE príliš starý, takže nič z toho, čo odošle, nedorazí."
          }
        }
      },
      "help": {
        "title": "Pomocník",
        "required": "Povinné",
        "optional": "Voliteľné",
        "sensitive": "Citlivé",
        "roles": {
          "alarm_panel": {
            "title": "Alarmový panel",
            "description": "Zariadenie s klávesnicou/displejom, ktoré prijíma živé aktualizácie stavu a pravidiel a cez bežný bezpečnostný reťazec RUBISE žiada o zámery zastrážania, odstrážania, prístupových údajov, párovania a núdze."
          },
          "title": "Spravované úlohy",
          "state_checker": {
            "title": "Kontrola stavu",
            "description": "Zobrazovacie alebo LED stavové zariadenie, ktoré prijíma aktualizácie stavu alarmu, spustenia, senzorov, párovania a SOS. Rozhodujúci zostáva Home Assistant."
          },
          "relay": {
            "title": "Most prijímača RF",
            "description": "Prijíma surovú alebo normalizovanú aktivitu senzorov RF a preposiela ju do RUBISE. Táto úloha nie je všeobecným ovládačom fyzickej sirény, stroboskopu ani výstupného relé."
          }
        },
        "copyExample": "Kopírovať príklad",
        "builder": {
          "title": "Tvorca YAML",
          "description": "Tvorca YAML vytvorí podporovanú východiskovú konfiguráciu a zmluvu služieb pre vybranú dosku, displej a úlohu RUBISE.",
          "limit": "Nie je to ESPHome Dashboard, kompilátor ani nahrávač. Vygenerovaný YAML overte vo svojej inštalácii ESPHome, tajné údaje ponechajte v ESPHome secrets, skompilujte ho a pred spoľahnutím sa naň otestujte skutočný hardvér.",
          "supportedRoles": "Podporované úlohy",
          "supportedBoards": "Podporované predvoľby dosiek",
          "generatorVersion": "Verzia zmluvy generátora",
          "guideline": "Vygenerovaný YAML berte ako funkčný príklad, nie jediný podporovaný návrh. Hodnota Správcu ESPHome je v jeho protokoloch: služby podľa úlohy cez natívne API, objavovanie podľa podpisu služby, synchronizácia stavu a pravidiel, kontroly pripojenia a bezpečnosť príkazov RUBISE. Upravený alebo ručne napísaný YAML, ktorý implementuje tie isté služby, je podporovaný rovnako."
        },
        "copySuccess": "Príklad skopírovaný.",
        "direction": {
          "deviceToRubise": "Zariadenie do RUBISE",
          "rubiseToDevice": "RUBISE do zariadenia"
        },
        "manager": {
          "title": "Spravované zariadenia",
          "description": "Spravované zariadenia prepájajú uzol ESPHome, ktorý je už zaregistrovaný v Home Assistant, s úlohou RUBISE. Úloha určuje, ktoré služby viazané na uzol RUBISE registruje a volá.",
          "discovery": "Objavovanie iba navrhuje kandidátov. Pred pridaním zariadenia skontrolujte predponu uzla a úlohu; určenie úlohy je zámerne opatrné. Po zmene vlastných služieb YAML znova načítajte most."
        },
        "troubleshooting": {
          "title": "Riešenie problémov",
          "item2": "Žiadne aktualizácie stavu: pošlite status_ping, overte, že zariadenie je zapnuté a online, a potom skontrolujte protokoly ESPHome a Home Assistant.",
          "item3": "Príkaz odmietnutý: prečítajte command_result; skontrolujte stav alarmu, dostupnosť režimu, pravidlo PIN, oprávnenia a zámok.",
          "item1": "Chýbajúce služby: overte predponu uzla, úlohu, vygenerované služby API, opätovné načítanie mosta a oprávnenie akcií Home Assistant.",
          "item4": "Aktivita RF ignorovaná: overte úlohu prijímača RF a pošlite buď platné surové rámce, alebo úplnú normalizovanú udalosť senzora.",
          "item7": "Príklad v Pomocníkovi je zastaraný: použite presný zoznam služieb za behu zobrazený tu a nahláste verziu schémy s bezpečnou diagnostikou.",
          "item6": "Vygenerovaný YAML sa už neoveruje: porovnajte zmeny vydania ESPHome a vygenerujte znova, potom znova spustite overenie a kompiláciu ESPHome.",
          "item5": "Displej alebo klávesnica sa správa nesprávne: porovnajte vygenerovanú dosku, displej, otočenie, rozmery, piny a nastavenia matice dotyku/klávesov so skutočným hardvérom."
        },
        "openBuilder": "Otvoriť Tvorcu YAML",
        "availableRoles": "Dostupné pre úlohy",
        "limitations": {
          "title": "Aktuálne obmedzenia",
          "item1": "Správca ESPHome nekompiluje, nenahráva, neaktualizuje ani neobnovuje firmvér ESPHome.",
          "item3": "Úloha prijímača RF neposkytuje všeobecnú zmluvu fyzického výstupného relé alarmu.",
          "item2": "Objavovanie úloh a odvodenie hardvéru sú návrhy, nie dôkaz zapojenia alebo schopností.",
          "item4": "Vlastný YAML a komponenty tretích strán zostávajú v zodpovednosti správcu a môžu sa meniť medzi vydaniami ESPHome.",
          "item5": "Prijatie služby potvrdzuje, že RUBISE spracoval žiadosť; nedokazuje, že fyzický displej, bzučiak, čítačka alebo relé konali správne.",
          "item6": "fingerprint_delete_all môže byť vo vygenerovanom YAML Alarmového panela deklarovaný ako lokálny kompatibilný háčik, ale RUBISE ho cez spravovanú zmluvu behu momentálne nevolá."
        },
        "testing": {
          "title": "Bezpečný postup testovania",
          "step1": "Ponechajte funkčnú cestu obnovy a zálohujte nasadený YAML.",
          "step4": "Použite status_ping a pred testovaním ovládania skontrolujte vrátený stav.",
          "step2": "Pred nahraním overte a skompilujte; upozornenia nie sú dôkazom o hardvéri.",
          "step3": "Potvrďte Wi-Fi, natívne API, šifrovanie, OTA a synchronizáciu času.",
          "step5": "Testujte jednu oprávnenú akciu naraz, kým je alarm odstrážený a nie je aktívny žiadny incident.",
          "step6": "Na skutočnom zariadení overte command_result, Históriu, správanie zámku PIN, správanie pri opätovnom pripojení a fyzické vstupy."
        },
        "filterRole": "Filtrovať služby podľa úlohy",
        "setup": {
          "title": "Úplný návod na nastavenie",
          "step1": "Nainštalujte ESPHome a pridajte integráciu ESPHome do Home Assistant.",
          "step4": "Pred nahraním do zariadenia overte a skompilujte YAML vo svojej inštalácii ESPHome.",
          "step2": "Vytvorte modul Tvorcu YAML, vyberte úlohu a podporovaný hardvér a potom vygenerujte YAML.",
          "step3": "Skontrolujte substitúcie, piny, zapojenie displeja, šifrovanie API, overenie OTA a tajné údaje Wi-Fi.",
          "step7": "Znova načítajte most ESPHome a v Nástrojoch pre vývojárov Home Assistant overte, že očakávané služby viazané na uzol existujú.",
          "step5": "Pridajte zariadenie do Home Assistant a zapnite „Allow the device to perform Home Assistant actions“, keď volá služby RUBISE.",
          "step6": "Otvorte Spravované zariadenia, objavte alebo pridajte uzol, overte predponu jeho služieb a priraďte zodpovedajúcu úlohu.",
          "step8": "Najprv otestujte synchronizáciu stavu a potom príkazy pri odstráženom alarme a s bežným oprávneným prístupovým údajom."
        },
        "serviceReference": {
          "title": "Úplná referencia služieb",
          "description": "Služby sú viazané na uzol ESPHome. Nahraďte <NODE> nastavenou predponou služieb. Služby zariadenie do RUBISE registruje RUBISE; služby RUBISE do zariadenia musí deklarovať YAML zariadenia."
        },
        "filterDirection": "Filtrovať služby podľa smeru",
        "pinPolicies": "Pravidlá PIN externých platforiem",
        "copyError": "Príklad sa nepodarilo skopírovať.",
        "custom": {
          "title": "Zmena vygenerovaného alebo vlastného YAML",
          "warning": "Pred nahradením nasadeného YAML ho vygenerujte do samostatného súboru a porovnajte zmeny. Po každej zmene verzie ESPHome, dosky, frameworku, pinu, komponentu alebo schémy služieb znova overte a skompilujte.",
          "description": "Vygenerovaný YAML môžete upraviť alebo napísať vlastný pre iné dosky, displeje, klávesnice, rozloženia alebo ďalšie senzory. Predponu uzla, kľúče služieb, názvy polí a typy polí ponechajte v súlade s touto referenciou behu: na tom RUBISE stojí. Pri prepisovaní ponechajte alebo znova implementujte vygenerovanú logiku obnovy a ochrany odtlačkov prstov."
        },
        "noFields": "Táto služba nemá žiadne polia dát.",
        "sync": {
          "title": "Synchronizácia stavu, pravidiel a výsledkov",
          "authority": "Žiadosti o zastrážanie a odstrážanie vstupujú do bežnej cesty príkazov RUBISE. Oprávnenia PIN, zámok, dostupnosť režimu, pravidlá spusteného stavu a globálna poistka stavu zastrážania sa uplatnia predtým, než zariadenie dostane výsledok príkazu.",
          "description": "Stavový ping zariadenia žiada RUBISE o vrátenie aktuálneho stavu alarmu a pri Alarmových paneloch aj aktuálneho pravidla príkazov/PIN. Aktualizácie Kontroly stavu a Alarmového panela nesú snímky z backendu namiesto vytvárania druhého stavového automatu alarmu."
        },
        "contract": {
          "device_policy_sync": "Odošle Alarmovému panelu aktuálne požiadavky na PIN a pravidlo externých platforiem.",
          "state_sync": "Požiada o živý snímok stavu z backendu; Alarmové panely dostanú aj synchronizáciu pravidiel príkazov.",
          "intent_pipeline": "Smeruje zámer z klávesnice, prístupového údaja, párovania, SOS alebo nátlaku do zodpovedajúceho pracovného postupu RUBISE.",
          "sensor_pipeline": "Smeruje platné surové rámce RF alebo normalizovanú aktivitu senzorov cez príslušný reťazec senzorov RUBISE.",
          "device_feedback": "Vráti výsledok príkazu z backendu, aby zariadenie mohlo zobraziť spätnú väzbu prijaté, odmietnuté, zamknuté alebo chyba.",
          "event_or_state_update": "Odošle zariadeniu udalosť alebo snímok stavu autoritatívny z backendu. Zlyhanie doručenia nemení stav alarmu.",
          "pairing_event": "Zverejní signál párovania pre nastavený pracovný postup párovania RUBISE; priamo nevytvára alarmový senzor.",
          "command_result": "Spustí bežný reťazec príkazov alarmu RUBISE a, ak je to podporované, vráti pôvodnému spravovanému zariadeniu štruktúrovaný výsledok príkazu."
        },
        "unavailable": "Pomocník ESPHome je dočasne nedostupný. Spravované zariadenia a Tvorca YAML zostávajú dostupné.",
        "nativeApiNotice": "Moduly ESPHome RUBISE používajú natívne API ESPHome v Home Assistant. MQTT sa pre tieto spravované zmluvy služieb nevyžaduje.",
        "description": "Nastavte zariadenia ESPHome pre RUBISE, pochopte každú spravovanú úlohu a použite úplnú referenciu služieb natívneho API.",
        "acceptedValues": "Prijaté hodnoty"
      },
      "gpioPlanner": {
        "resolve": "Vyriešiť konflikty / Znova použiť odporúčania",
        "planning": "Plánuje sa…",
        "applied": "Plán GPIO bez konfliktov bol použitý.",
        "insufficient": "Vybrané moduly potrebujú viac GPIO; skontrolujte nahlásené priradenia.",
        "capacity": "Pre {roles} nezostáva žiadny bezpečný GPIO. Vypnite modul, zmenšite klávesnicu alebo nižšie nastavte väčšiu dosku.",
        "risky": "Rizikové piny: {details}.",
        "unverified": "Neoverené piny dosky: {details}.",
        "extendedTitle": "Používam dosku s dodatočnými GPIO",
        "extendedHelp": "Umožňuje ručné zadanie GPIO0–GPIO99 mimo vybraného klasického profilu ESP32. Nepovoľuje duplicitné zapojenie mimo zbernice ani známe elektricky neplatné priradenia.",
        "auto": "Vybrané automaticky",
        "custom": "Vlastné priradenie",
        "shared": "{source}; zdieľaná linka zbernice {bus}.",
        "displayEnable": "Zapnúť displej",
        "displayHelp": "Vypnite to pre panely iba s tlačidlami, iba s prístupovými údajmi alebo bez displeja.",
        "ledEnable": "Zapnúť stavové LED",
        "ledHelp": "Vypnite to, ak panel nemá samostatný ani RGB stavový indikátor.",
        "addButton": "Pridať fyzické tlačidlo",
        "buttonLimit": "Najviac osem tlačidiel. Každé dokončené podržanie po uvoľnení vykoná presne jednu akciu podľa trvania.",
        "press": "Stlačenie (do 3 sekúnd)",
        "hold3": "Podržanie 3–5 sekúnd",
        "hold5": "Podržanie 5–10 sekúnd",
        "hold10": "Podržanie 10 sekúnd alebo dlhšie",
        "moveUp": "Posunúť tlačidlo vyššie",
        "moveDown": "Posunúť tlačidlo nižšie",
        "removeButton": "Odstrániť tlačidlo"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Povinný hodinový signál SPI pre RC522.",
          "mosiHelp": "Výstup riadiaceho zariadenia do čítačky.",
          "misoHelp": "Výstup čítačky do riadiaceho zariadenia.",
          "resetHelp": "Voliteľné. IRQ sa bežne nechá nezapojený.",
          "csHelp": "Pin RC522 označený SDA je výber čipu SPI, nie I²C SDA.",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "enable": "Zapnúť čítačku RFID/NFC RC522",
        "spi": {
          "title": "Zbernica SPI RC522",
          "useBoardDefaults": "Použiť odporúčané piny SPI pre túto dosku",
          "custom": "Vlastný režim SPI: Clock, MOSI a MISO musia byť všetky vybrané.",
          "resolved": "Určené z vybranej dosky: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Táto vlastná doska nemá žiadne známe predvolené SPI. Vypnite predvolené hodnoty dosky a vyberte všetky tri piny SPI."
        },
        "powerWarning": "RC522 napájajte iba 3,3 V. Pripojenie na 5 V môže čítačku poškodiť.",
        "description": "RC522 vyžaduje úplnú zbernicu SPI. Clock, MOSI a MISO sa predvolene preberajú z vybraného profilu dosky."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Skopírované",
          "copyYaml": "Kopírovať YAML",
          "copyKey": "Kopírovať kľúč",
          "download": "Stiahnuť",
          "title": "Vygenerovaný YAML",
          "downloadStageOne": "Stiahnuť Fázu 1",
          "downloadStageTwo": "Stiahnuť Fázu 2",
          "copyStageOne": "Kopírovať YAML Fázy 1",
          "copyStageTwo": "Kopírovať YAML Fázy 2",
          "stageOneTitle": "Fáza 1: zmeňte heslo modulu",
          "savedApiKey": "Uložený šifrovací kľúč API pre tento YAML",
          "stageTwoTitle": "Fáza 2: znova sa pripojte s novým heslom",
          "stageTwoLocked": "Potvrďte dokončenie Fázy 1, aby sa Fáza 2 zobrazila a zapla.",
          "stageOneAck": "Fázu 1 som úspešne nahral a vygenerované heslo mám k dispozícii.",
          "savedApiKeyHelp": "Tento kľúč je uložený s týmto modulom tvorcu a použije sa znova, keď sa tento YAML vygeneruje znova.",
          "stageTwoHelp": "Nahrajte tento súbor ako druhý. Používa to isté vygenerované heslo a nepokúša sa o ďalšiu zmenu.",
          "stageOneHelp": "Nahrajte tento súbor ako prvý. Pripojí sa so súčasným alebo továrenským heslom a zapíše nové vygenerované heslo."
        },
        "localTo": "do",
        "consider": "Zvážte:",
        "meta": {
          "noManualFiles": "Žiadne ručné súbory",
          "oneFlash": "1 nahratie firmvéru",
          "passwordBinding": "Väzba hesla",
          "twoFlashes": "2 nahratia firmvéru",
          "stockEsphome": "Štandardný komponent ESPHome",
          "manualCopy": "Ručné skopírovanie komponentu",
          "offlineCompile": "Offline po lokálnej kópii",
          "noModuleIdentity": "Bez kontroly identity modulu",
          "firstCompileInternet": "Internet pri prvej kompilácii",
          "enhanced": "Väzba hesla a adresy"
        },
        "default": "Odporúčané predvolené",
        "title": "Zabezpečenie modulu odtlačkov prstov",
        "methods": {
          "native": {
            "title": "Natívna ochrana ESPHome s dvoma nahraniami",
            "risk": "Potrebné sú obe nahratia. Strata vygenerovaného hesla alebo preskočenie Fázy 2 môže modul nechať neprístupný.",
            "body": "Používa štandardný ESPHome. Fáza 1 zmení heslo modulu; Fáza 2 sa znova pripojí s tým istým heslom a odstráni inštrukciu zmeny hesla."
          },
          "unprotected": {
            "title": "Nechránený natívny režim kompatibility",
            "body": "Používa štandardnú prevádzku odtlačkov prstov podľa slotov s jedným nahraním a bez externého komponentu.",
            "risk": "Úspešná komunikácia neurčuje pôvodný fyzický modul. Kompatibilná náhrada so zhodnými zaregistrovanými slotmi sa môže prijať."
          },
          "github": {
            "title": "Rozšírená ochrana z pripnutého vydania GitHub",
            "risk": "Prvá kompilácia potrebuje prístup ku GitHub. Vydanie je pripnuté a mení sa, iba keď zámerne vyberiete novšiu verziu.",
            "body": "Vložte jeden YAML a nahrajte raz. ESPHome stiahne samostatný komponent odtlačkov prstov RUBISE z nemenného vydania. Po pripojení RUBISE pridelí a overí náhodné heslo a adresu modulu."
          },
          "local": {
            "title": "Rozšírená ochrana z lokálnej kópie komponentu",
            "risk": "Lokálnu kópiu musíte udržiavať úplnú a ručne ju aktualizovať pri výbere novšieho protokolu komponentu.",
            "body": "Používa ten istý rozšírený komponent bez závislosti od online kompilácie po ručnom skopírovaní piatich súborov komponentu do priečinka components ESPHome."
          }
        },
        "localFiles": "Cieľ musí obsahovať presne:",
        "localIntro": "Skopírujte iba vydanie komponentu, alebo skopírujte",
        "nativeWarning": "Dokončite Fázu 1 pred Fázou 2. Oba vygenerované súbory zdieľajú jedno heslo. Uložte ho bezpečne; RUBISE ho nikdy nevypíše v diagnostike."
      },
      "builder": {
        "addModule": "Pridať modul/zariadenie",
        "addModuleHeading": "Pridať modul ESPHome",
        "cancel": "Zrušiť",
        "close": "Zavrieť",
        "configureRc522": "Nastaviť RC522",
        "copied": "Skopírované!",
        "copySecrets": "Kopírovať secrets.yaml",
        "currentGenerator": "Aktuálny generátor",
        "definitionValid": "Definícia platná",
        "definitionValidWarnings": "Definícia platná s upozorneniami",
        "delete": "Odstrániť",
        "deleteConfirm": "Odstrániť {{name}}?",
        "downloadSecrets": "Stiahnuť secrets.yaml",
        "duplicate": "Duplikovať",
        "edit": "Upraviť",
        "editModule": "Upraviť modul ESPHome",
        "empty": "Zatiaľ žiadne hardvérové moduly. Pridajte modul Relé, Kontrola stavu, Alarmový panel alebo Čítačka prístupových údajov, aby sa vygeneroval prvý YAML ESPHome.",
        "expandedHint": "Zväčšené zobrazenie aktuálneho náhľadu zapojenia.",
        "generate": "Generovať",
        "generatedSecrets": "Vygenerovaný secrets.yaml",
        "generatedSecretsHelp": "Tento súbor obsahuje čisté hodnoty pre názvy tajných údajov, na ktoré odkazuje hlavný YAML. Vložte tieto záznamy do secrets.yaml ESPHome alebo ich zlúčte do existujúceho súboru.",
        "intro": "Zostavte YAML hardvéru Home Alarm z uložených definícií modulov. Generovanie Relé, Kontroly stavu, Alarmového panela a Čítačky prístupových údajov zdieľa tento postup tvorcu.",
        "moduleDeleted": "Modul odstránený.",
        "moduleLabel": "Popis modulu",
        "moduleLabelHelp": "Uložený názov tvorcu zobrazený v tomto paneli; zároveň určuje predvolený zobrazovaný názov, slug a názvy tajných údajov.",
        "moduleType": "Typ modulu",
        "moduleTypeHelp": "Vyberte hardvérovú úlohu. Relé, Kontrola stavu, Alarmový panel a Čítačka prístupových údajov používajú rovnaký postup tvorcu, ale zobrazujú iba zodpovedajúce ovládacie prvky.",
        "needsConfiguration": "Vyžaduje konfiguráciu",
        "noYamlUntilValid": "Kým overenie neprejde, nezobrazí sa žiadny YAML. Kompilácia ESPHome sa stále vykonáva mimo Home Assistant.",
        "notValidated": "Neoverené",
        "save": "Uložiť",
        "saving": "Ukladá sa…",
        "scaffold": "Kostra",
        "scaffoldOnly": "Generovanie YAML je pre tento typ vo verzii 1 iba kostra.",
        "toolbarHint": "Tento tvorca overuje konfiguráciu a vygenerovanú štruktúru, ale nekompiluje ESPHome vnútri Home Assistant.",
        "validate": "Overiť",
        "validationBlocked": "Overenie definície zablokovalo generovanie.",
        "validationPassed": "Overenie definície prešlo. Overenie ESPHome CLI a kompilácia sú samostatné kontroly.",
        "validationWarnings": "Overenie definície prešlo s upozorneniami. Overenie ESPHome CLI a kompilácia sú samostatné kontroly.",
        "wiringPreview": "Náhľad zapojenia",
        "zoomTip": "Tip: priblíženie prehliadača alebo priblíženie štipnutím tu funguje dobre na kontrolu tesných detailov vedenia.",
        "guidelineTitle": "Vygenerovaný YAML je východisko",
        "guidelineNotice": "Funguje tak, ako je vygenerovaný, ale berte ho ako vodidlo a prispôsobte ho vlastnému hardvéru a potrebám. Skutočná hodnota je v protokoloch Správcu ESPHome: nájde každé zariadenie ESPHome, ktoré si zachová predponu uzla a názvy služieb a polí svojej úlohy, udržiava ho v synchronizácii s alarmom, kontroluje jeho pripojenie a jeho príkazy prepúšťa cez bežné bezpečnostné kontroly RUBISE. Pomocník uvádza každú službu."
      },
      "ui": {
        "actionButtons": "Akčné tlačidlá",
        "activeBuzzer": "Aktívny bzučiak",
        "activeBuzzerSounder": "Aktívny bzučiak / zvuková signalizácia",
        "advanced": "Rozšírené",
        "advancedPathBoardsNotListed": "Rozšírená cesta pre dosky, ktoré nie sú uvedené vyššie. Zadajte presné ID dosky ESPHome.",
        "alarmPanelWiringGuide": "Sprievodca zapojením poplachového panela",
        "alarmPanelWiringPreview": "Náhľad zapojenia poplachového panela",
        "allListedLevelsEmittedExactly": "Všetky uvedené úrovne sa vypisujú presne tak, ako sú vybrané. NONE vypne protokoly firmvéru; DEBUG, VERBOSE a VERY_VERBOSE navyše zapnú sériové protokolovanie UART rýchlosťou 115200 baudov.",
        "allowedControlledBenchSetupBut": "Povolené pre kontrolované skúšobné nasadenie, ale dôrazne neodporúčané, pretože k záložnému prístupovému bodu sa môže počas jeho aktivity pripojiť ktokoľvek v dosahu.",
        "allowedControlledBenchSetupBut2": "Povolené pre kontrolované skúšobné nasadenie, ale dôrazne neodporúčané.",
        "alwaysRequirePinLocally": "Vždy vyžadovať PIN lokálne",
        "anyInputCapableGpioChoose": "Ľubovoľný GPIO schopný vstupu podľa vášho výberu. Pripojte tento pin ESP32 ku kontaktu TX modulu odtlačkov prstov.",
        "anyOutputCapableGpioChoose": "Ľubovoľný GPIO schopný výstupu podľa vášho výberu. Pripojte tento pin ESP32 ku kontaktu RX modulu odtlačkov prstov.",
        "apiEncryptionKeyCopied": "Šifrovací kľúč API skopírovaný.",
        "apiEncryptionKeyGeneratedSave": "Šifrovací kľúč API vygenerovaný. Uložte modul, aby zostal v tomto YAML.",
        "apiEncryptionKeyValue": "Hodnota šifrovacieho kľúča API",
        "apiSecretName": "Názov tajomstva API",
        "arduinoDefaultAlarmPanelCredential": "Arduino je predvolené pre zostavenia poplachového panela, čítačky prístupových údajov a kontroly stavu, ale môžete ho zmeniť, ak potrebujete vyskúšať iný framework.",
        "armingRepeatInterval": "Interval opakovania pri zastrážení",
        "assignManagedSensor": "priradiť spravovaný senzor",
        "backendStillValidatesEveryCommand": "Backend každý príkaz stále overuje; táto voľba len určuje, kedy fyzický panel žiada o potvrdenie lokálne.",
        "backlightGpio": "GPIO podsvietenia",
        "base64Hint": "ESPHome očakáva hodnotu base64 vygenerovanú z 32 náhodných bajtov.",
        "beepDuringArmingCountdown": "Pípnutie počas odpočtu zastráženia",
        "beepDuringTrigger": "Pípnutie pri spustení poplachu",
        "beepSensorEvents": "Pípnutie pri udalostiach senzorov",
        "beepStateChanges": "Pípnutie pri zmenách stavu",
        "bindEachLed": "Priraďte každý výstup LED spravovanému senzoru RUBISE. Nahrádza to skoršie pevné pomenovanie {{first}}, {{second}} a podobne.",
        "blueLed": "Modrá LED",
        "boardIdHint": "ID dosky ESPHome vyberte oddelene od frameworku. Relé v predvolenom nastavení používa ESP-IDF; poplachový panel, čítačka prístupových údajov a kontrola stavu používajú Arduino.",
        "boardPreset": "Predvoľba dosky",
        "boardSpiDefaults": "Použiť predvolené hodnoty SPI dosky",
        "builderGeneratesEsphomeMatrixKeypad": "Generátor vytvára matrix_keypad z ESPHome a key_collector. Ak stlačenie 2 vráti 4, alebo A vráti *, je zapojenie riadkov a stĺpcov prehodené.",
        "buzzerBeepDuration": "Dĺžka pípnutia bzučiaka",
        "buzzerSignalGpio": "GPIO signálu bzučiaka",
        "buzzerVoltage": "Napätie bzučiaka",
        "chooseHomeAlarmManagedSensor": "Vyberte spravovaný senzor RUBISE, ktorý má túto LED rozsvietiť.",
        "clearGpios": "Vymazať GPIO",
        "clockFormat": "Formát hodín",
        "colorTag": "Farebný štítok",
        "columnsFirst": "najprv stĺpce",
        "columnsFirst2": "Najprv stĺpce",
        "commandFeedbackWakeDuration": "Čas bdelosti po príkaze",
        "commonAnodeShownFourthLed": "Spoločná anóda je zobrazená len ako štvrtý pin LED. Zapojenie napájania a spoločné vedenie sa zámerne nevedie.",
        "commonCathodeShownFourthLed": "Spoločná katóda je zobrazená len ako štvrtý pin LED. Zapojenie zeme a spoločné vedenie sa zámerne nevedie.",
        "compactDashboardLayoutEnabledLarger": "Pre väčšie skupiny senzorov je aktívne kompaktné rozloženie panela.",
        "connectPn532Sck": "Pripojte k SCK modulu PN532.",
        "connectorOrder": "Poradie konektorov",
        "connectorOrderCurrently": "Aktuálne poradie konektorov je {{order}}.",
        "connectorOrderPreviewNote": "Poradie konektorov: {{order}} · Náhľad používa aktuálne voľby GPIO v generátore.",
        "connectorShort": "Konektor: {{order}}",
        "controlsSmallClockShownGenerated": "Riadi malé hodiny zobrazené na displejoch vygenerovaných poplachových panelov.",
        "copied": "Skopírované!",
        "copy": "Kopírovať",
        "copyFailedSelectTextCopy": "Kopírovanie zlyhalo. Označte text a skopírujte ho ručne.",
        "credentialOutput": "Výstup prístupových údajov",
        "credentials": "Prístupové údaje",
        "currentlyDisabled": "momentálne zakázané",
        "customBoardHasNoKnown": "Táto vlastná doska nemá známe predvolené hodnoty SPI. Vyberte všetky tri piny zbernice.",
        "customSpiStored": "Piny vlastnej zbernice SPI sú uložené v definícii tohto panela.",
        "dedicatedPn532ChipSelectPin": "Vyhradený pin výberu čipu (chip select) pre PN532.",
        "defaultBackendBehaviorRequiresPin": "Backend v predvolenom nastavení vyžaduje PIN na odstráženie, ak RUBISE nie je nastavený inak.",
        "defaultOneBeepPerSecond": "V predvolenom nastavení zaznie jedno pípnutie za sekundu, kým panel čaká alebo zastráži.",
        "defaultPathLowCurrentActive": "Predvolená cesta pre nízkoodberové aktívne bzučiaky, ktoré možno budiť priamo z GPIO 3,3 V.",
        "definitionValidationFoundIssues": "Overenie definície našlo problémy.",
        "definitionValidationPassed": "Overenie definície prebehlo úspešne.",
        "deviceSlug": "Skrátený názov zariadenia",
        "disabled": "zakázané",
        "disabledBecauseSetupApOpen": "Zakázané, pretože prístupový bod nastavenia je otvorený.",
        "discreteLedCount": "Počet jednotlivých LED",
        "display": "Displej",
        "displayBacklight": "Podsvietenie displeja",
        "displayDisabled": "Displej zakázaný",
        "displayI2cAddress": "I2C adresa displeja",
        "displayPreset": "Predvoľba displeja",
        "displayReset": "Reset displeja",
        "displayUpdateInterval": "Interval obnovenia displeja",
        "displayedHomeAssistantUsedFallback": "Zobrazuje sa v Home Assistante a používa sa pre názov záložného prístupového bodu nastavenia.",
        "displayedHomeAssistantUsedSetup": "Zobrazuje sa v Home Assistante a používa sa pre štítok prístupového bodu nastavenia.",
        "eachLedSlotBindsOne": "Každé miesto LED je priradené spravovanému senzoru. Viac LED môže svietiť súčasne.",
        "editMs": "Upraviť v ms",
        "editSeconds": "Upraviť v sekundách",
        "effectiveMatrixMapping": "Skutočné mapovanie matice",
        "enableActiveBuzzerSounder": "Povoliť aktívny bzučiak / zvukovú signalizáciu",
        "enableAs608GrowFingerprintReader": "Povoliť čítačku odtlačkov prstov AS608 / Grow",
        "enableMatrixKeypad": "Povoliť maticovú klávesnicu",
        "enablePhysicalActionButtons": "Povoliť fyzické akčné tlačidlá",
        "enablePn532NfcReaderSpi": "Povoliť NFC čítačku PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "V predvolenom nastavení povolené, aby bol panel počuť pri spustení poplachu.",
        "enabledLedChannels": "Povolené kanály LED",
        "enablesDetailedFingerprintComponentMessages": "Zapne podrobné správy komponentu odtlačkov prstov, keď je úroveň protokolu DEBUG alebo podrobnejšia. Vybraná úroveň protokolu stále rozhoduje a GPIO1/GPIO3 zostávajú rezervované, ak ich čítačka používa.",
        "encryptedApiKeyEsphome2026": "Šifrované kľúčom API (ESPHome 2026.9 alebo novší)",
        "esp32ControllerOutputPn532Mosi": "Výstup riadiaceho obvodu ESP32 na MOSI modulu PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF je predvolené pre zostavenia relé.",
        "espIdfDefaultsCanVery": "Predvolené hodnoty ESP-IDF môžu byť príliš krátke pre hraničné zapojenie OLED. Použite 10 ms alebo 13 ms, keď displej odpovedá NACK alebo občas hlási chyby.",
        "esphomeApiEncryptionExpectsBase64": "Šifrovanie API ESPHome vyžaduje base64 vygenerované z presne 32 náhodných bajtov.",
        "esphomeDefault50khz": "Predvolená hodnota ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Použite len vtedy, ak je váš ESPHome Device Builder starší ako 2026.9 a nepozná šifrovanie OTA. Heslo overuje aktualizácie, ale firmvér sa odosiela nešifrovane a ESPHome 2026.9+ upozorňuje, že to plytvá flash pamäťou a RAM. Zariadenie, na ktorom už beží šifrovaný firmvér, v tomto režime potrebuje inštaláciu zo zostavovača 2026.9+ (alebo nahratie cez USB), kým ho bude môcť aktualizovať starší zostavovač.",
        "esphomeFrameworkDefault": "Predvolená hodnota ESPHome / frameworku",
        "esphomeManagerCompatibility": "Kompatibilita s ESPHome Manager",
        "esphomeNodeNameHaService": "Názov uzla ESPHome. Predpona služby HA používa podčiarkovníky namiesto pomlčiek.",
        "esphomeNodeNameKeepLowercase": "Názov uzla ESPHome. Píšte ho malými písmenami s pomlčkami.",
        "esphomeNodeNameLowercaseLetters": "Názov uzla ESPHome. Použite malé písmená, číslice a pomlčky.",
        "esphomeReportsDisplayCommunicationFailed": "Ak ESPHome hlási zlyhanie komunikácie s displejom, začnite predvolenou hodnotou alebo 50 kHz, potvrďte adresu v protokole skenovania I2C a potom skontrolujte zapojenie SDA/SCL a pull-up rezistory.",
        "esphomeSecretsYamlReferences": "Použiť odkazy na secrets.yaml z ESPHome",
        "expandPreview": "Rozbaliť náhľad",
        "expandTimingLedBehaviorControls": "Rozbaľte, aby ste videli ovládacie prvky časovania a správania LED. V predvolenom stave sú skryté, aby najbežnejšie zapojenie zostalo prehľadné.",
        "expandedViewDisplayBusPer": "Rozbalený pohľad na zbernicu displeja a výstupy LED podľa senzorov.",
        "expandedViewEsp32RelayBoard": "Rozbalený pohľad na dosku relé ESP32 a zapojenie RF prijímača.",
        "expandedViewKeypadDisplayLeds": "Rozbalený pohľad na klávesnicu, displej, LED, bzučiak a vedenie voliteľných modulov.",
        "fingerprintReader": "Čítačka odtlačkov prstov",
        "fingerprintSensing": "Detekcia odtlačku prsta",
        "fingerprintStartupDiagnostics": "Diagnostika odtlačkov prstov pri spustení",
        "fingerprintUartBaudRate": "Rýchlosť UART čítačky odtlačkov prstov (baud)",
        "fingerprintWorkflow": "Otvorený priebeh odtlačkov prstov „{{action}}“. Pred inštaláciou skontrolujte vygenerovaný firmvér.",
        "fingerprintWorkflowStage": "Otvorený priebeh odtlačkov prstov „{{action}}“ pre fázu {{stage}}. Skontrolujte, stiahnite a nainštalujte zvýraznenú fázu firmvéru.",
        "firmwareUpdatesApiEncryptionKey": "Aktualizácie firmvéru používajú šifrovací kľúč API, takže prenos je šifrovaný a samostatné heslo OTA nie je potrebné. Vyžaduje ESPHome Device Builder 2026.9 alebo novší. Ak na zariadení stále beží firmvér zostavený ESPHome starším ako 2026.9, zostavovač mu šifrovanú aktualizáciu nepošle: raz nainštalujte v staršom režime zo zostavovača 2026.9+ a potom sa vráťte do bežného režimu.",
        "firstKeypadWiresInterpretedColumns": "Prvé vodiče klávesnice sa čítajú ako stĺpce, zvyšné ako riadky.",
        "firstKeypadWiresInterpretedRows": "Prvé vodiče klávesnice sa čítajú ako riadky, zvyšné ako stĺpce.",
        "followRubiseBackendPolicy": "Riadiť sa zásadami backendu RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Zobrazovaný názov zariadenia",
        "future": "budúce",
        "generatedPanelServicesMatchAlarm": "Vygenerované služby panela zodpovedajú úlohe alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update a odchádzajúce volania arm/disarm/keypad_intent. Poplachové panely používajú služby ESPHome API v Home Assistante, nie MQTT.",
        "generatedServicesMatchCredentialReader": "Vygenerované služby zodpovedajú úlohe credential_reader: kanonickému vstupu credential_scan a súvisiacim službám spätnej väzby čítačky, registrácie, identifikácie a stavu. Toto zariadenie nikdy nezverejňuje príkazy na zastrážiť alebo odstrážiť a nikdy lokálne neautorizuje prístupové údaje.",
        "generationBlockedValidation": "Generovanie zablokované overením.",
        "genericSensorType": "všeobecné",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 je odporúčaná predvolená hodnota pre bežné zostavenia relé ESP32. Piny nad GPIO39 sa zobrazujú na plánovanie, ale overenie ich pre ESP32 blokuje.",
        "gpioAssignments": "Priradenia GPIO",
        "gpioNumber": "Číslo GPIO",
        "greenLed": "Zelená LED",
        "ground3v3OtherCommonReturn": "Zem, 3V3 a ďalšie spoločné spätné vodiče sú zámerne vynechané, aby vedenie zostalo čitateľné.",
        "groundReturnShownPinoutRouted": "Zem/spätný vodič je zobrazený len v rozložení pinov. Náhľad s vedením kreslí len cestu signálu.",
        "howLongDisplayStaysAwake": "Ako dlho zostane displej aktívny po zmene stavu alebo opätovnom pripojení.",
        "howLongEachSensorLed": "Ako dlho svieti LED každého senzora po aktivite.",
        "howLongPairingSuccessDuplicate": "Ako dlho zostanú viditeľné správy o úspešnom, duplicitnom alebo neúspešnom párovaní.",
        "howLongSensorActivityStays": "Ako dlho zostane aktivita senzora viditeľná na displeji.",
        "howLongStartupScreenStays": "Ako dlho zostane úvodná obrazovka viditeľná po zapnutí napájania.",
        "howLongStartupStatusLed": "Ako dlho zostanú úvodný stav a autotest LED aktívne po zapnutí napájania.",
        "howManyPerSensorLeds": "Koľko LED na senzor má tento panel ovládať.",
        "i2cAddress": "Adresa I2C",
        "i2cBusSpeed": "Rýchlosť zbernice I2C",
        "i2cDisplayHeader": "Hlavička displeja I2C",
        "i2cTimeout": "Časový limit I2C",
        "inputFeedbackWakeDuration": "Čas bdelosti po vstupe",
        "integratedHomeAlarmRfBridge": "Vstavaný RF Bridge RUBISE",
        "keep0DoNotWant": "Nechajte 0, ak prevádzka heartbeat nemá budiť displej panela.",
        "keypad": "Klávesnica",
        "keypadConnectorStatus": "Poradie konektorov klávesnice nastavené na {{order}}. Skutočné riadky: {{rows}}. Skutočné stĺpce: {{columns}}.",
        "keypadDisabled": "Klávesnica zakázaná",
        "keypadRecommendedDefaults": "Odporúčané predvolené hodnoty: A = Zastrážiť (doma), B = Zastrážiť (preč), C = Vymazať vstup, D = Odstrážiť. Kláves # môže potvrdiť odstráženie a kláves * môže vymazať zadaný PIN.",
        "keypadSize": "Veľkosť klávesnice",
        "keypadTransposedHint": "Ak sa klávesy zdajú prehodené, zmeňte vyššie prepínač poradia konektorov namiesto ručného prepisovania každého pinu.",
        "keypadWithSize": "Klávesnica {{size}}",
        "label": "Štítok",
        "ledCommandDuration": "Čas svietenia LED pri príkaze",
        "ledCommandFeedback": "LED pri potvrdení príkazu",
        "ledDuringPairing": "LED pri párovaní",
        "ledHeartbeatDuration": "Čas svietenia LED pri heartbeat",
        "ledHoldDuration": "Čas pridržania LED",
        "ledPairingResult": "LED pri výsledku párovania",
        "ledSelfTestDuration": "Čas autotestu LED",
        "ledSensorEventDuration": "Čas svietenia LED pri udalosti senzora",
        "ledSensorEvents": "LED pri udalostiach senzorov",
        "ledSlotCount": "Počet miest LED",
        "ledStartupSelfTest": "Autotest LED pri spustení",
        "ledStateHeartbeat": "LED pri heartbeat stavu",
        "ledStateUpdates": "LED pri aktualizáciách stavu",
        "ledTriggeredAlarm": "LED pri spustenom poplachu",
        "ledType": "Typ LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Staré heslo OTA (ESPHome Device Builder starší ako 2026.9)",
        "lengthEachOffBeepPulse": "Dĺžka každého pípnutia.",
        "loggerLevel": "Úroveň protokolu",
        "lowCurrent33vActive": "Nízkoodberové aktívne bzučiaky 3,3 V sa dajú často budiť priamo z GPIO ESP32, ale najprv skontrolujte odber prúdu.",
        "lowerValuesMakeKeypadPresses": "Nižšie hodnoty spôsobia, že sa stlačenia klávesov objavia na obrazovke rýchlejšie, za cenu častejšieho prekresľovania.",
        "lowerValuesRedrawOledMore": "Nižšie hodnoty prekresľujú OLED častejšie a rýchlejšie odzrkadľujú zmeny.",
        "managedSensor": "Spravovaný senzor",
        "managedSensorLabelsComeHome": "Štítky spravovaných senzorov pochádzajú z RUBISE. Napájanie a zem sú vynechané, aby cesta signálu zostala čitateľná.",
        "managedSensorLedMap": "Mapa LED spravovaných senzorov",
        "manualBoardId": "Ručné ID dosky",
        "mapsOneGpioOutputOne": "Priraďte výstup GPIO indikátoru aktivity spravovaného senzora.",
        "matrixColumns": "Stĺpce: {{pins}}",
        "matrixRows": "Riadky: {{pins}}",
        "milliseconds": "Milisekundy",
        "moduleDuplicated": "Modul duplikovaný.",
        "moduleSaved": "Modul uložený.",
        "mostGrowCompatibleReaders57600": "Väčšina čítačiek kompatibilných s Grow používa 57600. Meňte to, len ak dokumentácia čítačky uvádza inú rýchlosť.",
        "mostSmallOleds0x3cTry": "Väčšina malých OLED používa 0x3C; skúste 0x3D, ak panel neodpovedá.",
        "mustLeast8CharactersUsed": "Ak sa používa, musí mať aspoň 8 znakov.",
        "n100khzStandardMode": "100 kHz – štandardný režim",
        "n10khzConservativeOledDefault": "10 kHz – opatrná hodnota pre OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – riešenie problémov / dlhé vodiče",
        "n10msRecommendedEspIdfOled": "10 ms – odporúčané na riešenie problémov s OLED pri ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – maximum ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktívny bzučiak 3,3 V",
        "n33vActiveBuzzerDirect": "Aktívny bzučiak 3,3 V · priamy GPIO možný pri nízkom prúde",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Klávesnice 3x3 dokážu zachytiť len číslice 1–9. Pridajte akčné tlačidlá pre príkazy zastrážiť a odstrážiť.",
        "n433MhzRfReceiver": "RF prijímač 433 MHz",
        "n50khzConservative": "50 kHz – opatrne",
        "n50khzModerate": "50 kHz – stredné",
        "n50msArduinoStyleForgivingTimeout": "50 ms – zhovievavý časový limit v štýle Arduino",
        "n5vActiveBuzzer": "Aktívny bzučiak 5 V",
        "n5vActiveBuzzerDriverTransistor": "Aktívny bzučiak 5 V · potrebný budič alebo tranzistor",
        "n5vActiveBuzzersShouldDriven": "Aktívne bzučiaky 5 V treba budiť cez tranzistor alebo budiaci stupeň, nie priamo z pinu ESP32.",
        "noBoardSelected": "Nie je vybratá žiadna doska",
        "noManagedSensorsAvailableYet": "Zatiaľ nie sú k dispozícii žiadne spravované senzory. Najprv ich pridajte v oblasti Senzory/Zariadenia a potom sa vráťte sem, aby ste ich priradili miestam LED.",
        "noOutgoingServices": "žiadne odchádzajúce služby",
        "noTagGeneric": "Bez štítka / všeobecné",
        "none": "žiadne",
        "normalizedEsphome": "normalizované v ESPHome",
        "notUsed": "Nepoužité",
        "offDefaultBecauseStateChanges": "V predvolenom stave vypnuté, pretože zmeny stavu sú zvyčajne už viditeľné na obrazovke.",
        "offDefaultKeepNormalActivity": "V predvolenom stave vypnuté, aby bežná aktivita zostala tichá.",
        "oledDisplay": "Displej OLED",
        "oneTwoThreeChannelsDepending": "Použite jeden, dva alebo tri kanály podľa toho, koľko farieb LED ste skutočne zapojili.",
        "openSectionTuneDisplayWording": "Otvorte túto sekciu na úpravu textov displeja pri spustení, pri udalostiach senzorov, v prekrytiach poplachu a pri párovaní.",
        "openSectionTuneTextPrinted": "Otvorte túto sekciu na úpravu textu zobrazeného na obrazovke panela. Každá skupina nižšie riadi iný okamih práce panela.",
        "openSetupApWithoutPassword": "Otvoriť prístupový bod nastavenia bez hesla",
        "optionalBacklightControlTftPresets": "Voliteľné ovládanie podsvietenia pre predvoľby TFT.",
        "optionalConnectReaderPinExplicitly": "Voliteľné. Pripojte len k pinu čítačky výslovne označenému WAKEUP, TOUCH alebo detekcia prsta; inak nechajte prázdne.",
        "optionalModules": "Voliteľné moduly",
        "optionalOledsRequiredSomeTft": "Voliteľné pre OLED; vyžadované pri niektorých predvoľbách TFT.",
        "optionalResetLineDisplaysExpose": "Voliteľná linka resetu pre displeje, ktoré ju majú.",
        "optionalTftBacklightControl": "Voliteľné ovládanie podsvietenia TFT.",
        "otaPasswordValue": "Hodnota hesla OTA",
        "otaSecretName": "Názov tajomstva OTA",
        "otaUpdateSecurity": "Zabezpečenie aktualizácií OTA",
        "outputStaysConfiguredHoldTime": "Tento výstup zostane aktívny po nastavený čas pridržania, keď priradený senzor hlási aktivitu.",
        "pairingResultWakeDuration": "Čas bdelosti po výsledku párovania",
        "pathDesignedActiveBuzzersBuilt": "Táto cesta je určená pre aktívne bzučiaky so vstavaným oscilátorom. ESP32 bzučiak iba zapína a vypína, aby vytvoril poplachové pípnutia.",
        "pinMaxLength": "Maximálna dĺžka PIN",
        "pinPolicyArming": "Zásady PIN pre zastrážiť",
        "pinPolicyDisarming": "Zásady PIN pre odstrážiť",
        "pinoutPreview13Discrete": "Náhľad rozloženia pinov pre 1–3 jednotlivé LED",
        "pinsColumnsThenRows": "Piny 1–{{count}} sa berú ako stĺpce, potom piny {{start}}–{{end}} ako riadky.",
        "pinsColumnsThenRows_one": "Piny 1–{{count}} sa berú ako stĺpce, potom piny {{start}}–{{end}} ako riadky.",
        "pinsColumnsThenRows_few": "Piny 1–{{count}} sa berú ako stĺpce, potom piny {{start}}–{{end}} ako riadky.",
        "pinsRowsThenColumns": "Piny 1–{{count}} sa berú ako riadky, potom piny {{start}}–{{end}} ako stĺpce.",
        "pinsRowsThenColumns_one": "Piny 1–{{count}} sa berú ako riadky, potom piny {{start}}–{{end}} ako stĺpce.",
        "pinsRowsThenColumns_few": "Piny 1–{{count}} sa berú ako riadky, potom piny {{start}}–{{end}} ako stĺpce.",
        "pn532Cs": "CS modulu PN532",
        "pn532GndGround": "GND modulu PN532 -> Zem",
        "pn532OutputEsp32ControllerInput": "Výstup PN532 na vstup riadiaceho obvodu ESP32.",
        "pn532SpiClock": "Hodiny SPI modulu PN532",
        "pn532SpiWiring": "Zapojenie SPI modulu PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modulu PN532 -> 3V3 (skontrolujte svoju dosku)",
        "presetsLimitedVerifiedEsphomeDriver": "Predvoľby sú obmedzené na overené kombinácie ovládača a zbernice ESPHome, nie na všeobecné obchodné názvy.",
        "previewShowsCurrentDisplayBus": "Náhľad ukazuje aktuálne zapojenie zbernice displeja a mapu miest LED priradených spravovaným senzorom RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Náhľad ukazuje len fyzické zapojenie prijímača.",
        "quickVisualCheckBeforeSaving": "Rýchla vizuálna kontrola pred uložením alebo nahratím. Ukazuje aktuálny plán pinov, poradie konektorov a voliteľné moduly.",
        "rc522GndGround": "GND modulu RC522 -> Zem",
        "rc522ResetNotConnected": "RESET modulu RC522 -> Nezapojené",
        "rc522Vcc3v3": "VCC modulu RC522 -> iba 3V3",
        "readsIso14443NfcTags": "Číta NFC štítky ISO 14443-A a každé UID odosiela správcovi prístupových údajov RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Odporúčaná alternatíva k RC522. RC522 a PN532 sa v jednej definícii panela navzájom vylučujú.",
        "recommendedDefaultGpio4DataCommon": "Odporúčaná predvolená hodnota: použite GPIO4 pre DATA pri bežných zostaveniach relé ESP32. Náhľad sleduje aktuálnu voľbu v generátore.",
        "recommendedGpios": "Použiť odporúčané GPIO",
        "recommendedGpiosMirrorKnownGood": "Odporúčané GPIO zodpovedajú osvedčenému rozloženiu predchádzajúceho riadiaceho obvodu. Upravte ich, ak je vaše zapojenie iné.",
        "recommendedGpiosPreselectedWorkingBaseline": "Odporúčané GPIO sú predvybrané ako funkčný základ. Ľubovoľné z nich zmeňte podľa svojho zapojenia.",
        "recommendedHomeAssistantAllowsAction": "Odporúčané. Keď Home Assistant povolí akciu bez PIN, vyžadujte pred odoslaním stlačenie #, aby nedošlo k náhodnému spusteniu.",
        "redLed": "Červená LED",
        "relayConnectionCaption": "Náhľad ukazuje len fyzické pripojenie prijímača: DATA -> {{pin}}, plus 3V3 a GND.",
        "relayManagerCompat": "Vygenerované dávky relé sa odosielajú cez {{burst}}, uzol sa hlási cez {{ping}} a relé sprístupňuje {{outgoing}} pre synchronizáciu riadenú správcom. Aktuálny profil úlohy relé: prichádzajúce {{incoming}}.",
        "relayV3SendsRawRf": "Relé odosiela surové RF dávky spravovanou cestou vstavaného RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Súbor zariadenia je otvorený. Vygenerujte ho znova, skontrolujte a sami nahrajte do zariadenia.",
        "relayWiringGuide": "Sprievodca zapojením relé",
        "relayWiringPreview": "Náhľad zapojenia relé",
        "requireConfirmationPinFreeActions": "Vyžadovať potvrdenie pri akciách bez PIN",
        "resolvedSpiBus": "Zbernica SPI vyriešená: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Prijatá RF dávka",
        "rfBurstTarget": "Cieľ RF dávky",
        "rfReceiverGpio": "GPIO RF prijímača",
        "routingLegend": "Legenda vedenia",
        "rowsFirst": "najprv riadky",
        "rowsFirst2": "Najprv riadky",
        "rubisePanelSetting": "Použiť nastavenie panela RUBISE",
        "saveBeforeGenerating": "Pred generovaním YAML modul uložte, aby sa exportovalo prehodené mapovanie.",
        "savedModuleUsedOptionalSecrets": "Ukladá sa s týmto modulom a používa sa vo voliteľnom náhľade secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Ukladá sa s týmto modulom a zapisuje sa priamo do hlavného YAML.",
        "screenText": "Text na obrazovke",
        "seconds": "Sekundy",
        "secretsModeExplainer": "Režim secrets.yaml udržiava hlavný YAML zariadenia čistý a odkazuje na názvy uložené v secrets.yaml ESPHome. Jednoduchý režim zapisuje skutočné hodnoty kľúčov a hesiel priamo do vygenerovaného YAML.",
        "secretsModeKeepsMainYaml": "Režim tajomstiev udržiava hlavný YAML čistý a môže vygenerovať zodpovedajúci náhľad secrets.yaml. Jednoduchý režim zapisuje citlivé hodnoty priamo do YAML zariadenia.",
        "secretsYamlKeyFallbackProvisioning": "Kľúč secrets.yaml pre heslo záložného prístupového bodu nastavenia. Heslá ESPHome/WPA musia mať aspoň 8 znakov.",
        "secretsYamlKeyUsedEsphome": "Kľúč secrets.yaml, ktorý ESPHome používa pre šifrovanie API.",
        "secretsYamlKeyUsedLegacy": "Kľúč secrets.yaml používaný pre staré heslo OTA ESPHome.",
        "selectGpio": "Vybrať GPIO",
        "selectManagedSensor": "Vybrať spravovaný senzor",
        "sendWithoutPin": "Odoslať bez PIN",
        "sensorEventRepeatInterval": "Interval opakovania udalostí senzorov",
        "sensorEventWakeDuration": "Čas bdelosti na udalosť senzora",
        "sensorLeds": "LED senzorov",
        "sensorOfType": "Senzor typu {{type}}",
        "sensorWakeDuration": "Čas bdelosti na senzor",
        "sentUpstreamHomeAlarm": "odoslané do RUBISE",
        "setHardwareSwitchesJumpersSpi": "Pred zapnutím napájania prepnite hardvérové prepínače/prepojky do režimu SPI",
        "setPn532BoardSwitchesJumpers": "Pred zapnutím napájania prepnite prepínače alebo prepojky na doske PN532 do režimu SPI. Dodržte požiadavky na napätie vytlačené na vašom konkrétnom module.",
        "setupApPasswordValue": "Hodnota hesla prístupového bodu nastavenia",
        "setupApSecretName": "Názov tajomstva prístupového bodu nastavenia",
        "setupApSecurity": "Zabezpečenie prístupového bodu nastavenia",
        "shownHomeAssistantUsedSetup": "Zobrazuje sa v Home Assistante a používa sa pre názov prístupového bodu nastavenia.",
        "showsTimeAlarmStateMost": "Zobrazuje čas, stav poplachu a poslednú aktivitu spravovaného senzora.",
        "signalFlow": "Tok signálu",
        "singleColumnLayoutShownSmaller": "Pre menšie skupiny senzorov sa zobrazuje jednostĺpcové rozloženie.",
        "singleLedsShownStandardTwo": "Jednotlivé LED sú zobrazené ako štandardné dvojpinové súčiastky. Napájacie a spoločné spätné vodiče sú vidieť len v rozložení pinov a nevedú sa.",
        "spiDisplayHeader": "Hlavička displeja SPI",
        "startupMessageDuration": "Čas zobrazenia úvodnej správy",
        "startupScreenDuration": "Čas zobrazenia úvodnej obrazovky",
        "stateChangeRepeatInterval": "Interval opakovania zmien stavu",
        "stateCheckerCaption": "Kontrola stavu priraďuje každé miesto LED spravovanému senzoru RUBISE, takže panel na zariadení odráža skutočné ID správcu senzorov namiesto pevných názvov.",
        "stateCheckerReusesVerifiedDisplay": "Kontrola stavu znova používa zoznam overených predvolieb displeja poplachového panela, ale tu sa generujú len funkcie displeja a výstupov.",
        "stateCheckerUsesManagedSensor": "Kontrola stavu používa ID spravovaných senzorov RUBISE. Senzory priraďujte v tomto generátore namiesto pevného zapísania sensor_1, sensor_2 a podobne.",
        "stateCheckerWiringGuide": "Sprievodca zapojením kontroly stavu",
        "stateCheckerWiringPreview": "Náhľad zapojenia kontroly stavu",
        "stateHeartbeatWakeDuration": "Čas bdelosti na heartbeat stavu",
        "stateUpdateWakeDuration": "Čas bdelosti na aktualizáciu stavu",
        "stateWakeDuration": "Čas bdelosti na stav",
        "switchBetweenSecondsMillisecondsEditing": "Pri úprave časov displeja a LED prepínajte medzi sekundami a milisekundami.",
        "taggedBlue": "Označené ako modrá",
        "taggedGreen": "Označené ako zelená",
        "taggedRed": "Označené ako červená",
        "theseLabelsFeedStraightGenerated": "Tieto štítky priamo napájajú vygenerovanú lambdu displeja, takže po exporte môžete texty panela meniť bez ručnej úpravy YAML.",
        "theseLabelsFeedStraightGenerated2": "Tieto štítky priamo napájajú vygenerovanú lambdu displeja kontroly stavu, takže po exporte môžete texty panela prispôsobiť bez ručnej úpravy YAML.",
        "timingEditorUnits": "Jednotky editora časovania",
        "timingValuesStoredMillisecondsCan": "Časy sa ukladajú v milisekundách. Tu ich môžete upravovať v sekundách alebo v surových milisekundách.",
        "timingsOptionalDisplayWordingState": "Voliteľné časy a texty displeja pre panel kontroly stavu.",
        "transistorDriverStage5vActive": "Pre aktívne bzučiaky 5 V použite tranzistor alebo budiaci stupeň. Generátor zachováva rovnakú logiku GPIO, ale hardvérová cesta musí byť oddelená.",
        "triggerRepeatInterval": "Interval opakovania pri spustení",
        "triggeredWakeDuration": "Čas bdelosti na spustenie",
        "uartLinesCrossEsp32Tx": "Vedenia UART sa križujú: TX ESP32 → RX čítačky a TX čítačky → RX ESP32. Použite spoločnú zem a napätie, ktoré vyžaduje presný model čítačky.",
        "unassigned": "Nepriradené",
        "upThreeSeparateSingleColor": "Použite až tri nezávislé jednofarebné LED. Keď ich označíte ako červenú, zelenú a modrú, správajú sa ako samostatný indikátor RGB.",
        "usedGenerateOptionalSecretsYaml": "Používa sa na vygenerovanie voliteľného náhľadu secrets.yaml. Ak je zadané, musí mať aspoň 8 znakov.",
        "usedGenerateOptionalSecretsYaml2": "Používa sa na vygenerovanie voliteľného náhľadu secrets.yaml.",
        "usedOledDisplayBus": "Používa sa pre zbernicu displeja OLED.",
        "useful3x3KeypadsPanelsDedicated": "Užitočné pre klávesnice 3x3 alebo panely s vyhradenými tlačidlami Doma/Preč/Odstrážiť.",
        "usesEsphomeFingerprintGrowOver": "Používa fingerprint_grow z ESPHome cez UART. Registráciu a overovanie centrálne zabezpečuje správca prístupových údajov.",
        "vcc3v3GndGroundIrq": "VCC: iba 3V3 · GND: Zem · IRQ: Nezapojené",
        "visualGuideDisplayBusSensor": "Vizuálny sprievodca zbernicou displeja a výstupmi LED senzorov aktuálne priradenými v generátore.",
        "visualGuideEsp32RelayBoard": "Vizuálny sprievodca doskou relé ESP32 a zapojením RF prijímača.",
        "wakeDisplayShowState": "Zobudiť displej / zobraziť stav",
        "wiringBoardPins": "Piny na vašej doske",
        "wiringBoardPinsHelp": "Spočítajte piny pozdĺž oboch okrajov dosky a vyberte tu rovnaký počet.",
        "wiringBuiltInScreen": "Vstavané v doske, nie je čo pripájať.",
        "wiringChoiceCaution": "{{net}}, používa ho aj samotný ESP32",
        "wiringChoiceSwap": "{{net}}, vymeniť s {{pin}}",
        "wiringChoosePin": "Vyberte pin",
        "wiringClear": "Zrušiť odškrtnutie",
        "wiringFit": "Prispôsobiť oknu",
        "wiringFixAll": "Opraviť všetko",
        "wiringFixMove": "Presunúť na {{pins}}",
        "wiringFixScreen": "Použiť tieto piny",
        "wiringFixUse": "Použiť {{pins}}",
        "wiringGenericBoard": "RUBISE nepozná rozmiestnenie pinov na tejto doske, preto uvádza len tie použité. Riaďte sa názvami vytlačenými na doske.",
        "wiringIntro": "Ukážte na vodič, pin alebo súčiastku a uvidíte, kam vedie. Každé hotové spojenie si odškrtnite.",
        "wiringIssueBoot": "ESP32 pri štarte kontroluje aj tieto piny: {{pins}}. Ak sa doska so všetkým zapojeným nespustí, presuňte jeden z nich na iný pin.",
        "wiringIssueBuiltIn": "Displej na tejto doske je zapojený na pevné piny, nastavenia im preto musia zodpovedať: {{pins}}.",
        "wiringIssueConflict": "{{pin}} je použitý viackrát: {{parts}}.",
        "wiringIssueConsole": "Pripojenie USB používa aj tieto piny: {{pins}}. Nahrávanie cez USB môže zlyhať, kým je k nim niečo pripojené.",
        "wiringIssueFlash": "{{pin}} patrí vlastnej pamäti ESP32 a nedá sa použiť.",
        "wiringIssueInputOnly": "{{pin}} vie signály iba čítať, takže nemôže ovládať {{parts}}.",
        "wiringIssueMissing": "{{pin}} zatiaľ nemá pin.",
        "wiringIssueNoPull": "{{pin}} nemá vnútri ESP32 žiadny pull rezistor, takže pre {{parts}} by ho bolo potrebné pridať ručne.",
        "wiringIssueNotOnBoard": "{{pin}} nie je medzi pinmi tejto dosky.",
        "wiringIssueOctal": "Dosky s prídavnou pamäťou (názov modulu sa končí na R8 alebo R16) na ňu používajú tieto piny: {{pins}}. Skôr než tam niečo pripojíte, skontrolujte svoju dosku.",
        "wiringMove": "{{pin}} je na {{net}}. Ak ho chcete presunúť, vyberte rozsvietený pin. Zelené piny sú voľné. Oranžové obsadil iný vodič, ktorý si potom vymení miesto, alebo majú na ESP32 druhú úlohu.",
        "wiringMoveMissing": "{{pin}} zatiaľ nemá pin. Vyberte jeden z rozsvietených pinov.",
        "wiringMoveNone": "Žiadny iný pin na tejto doske sa pre {{pin}} nehodí.",
        "wiringMoveTo": "Presunúť na",
        "wiringNeedBaseResistor": "Rezistor 1 kΩ, pre tranzistor",
        "wiringNeedBreadboard": "Kontaktné pole alebo doska na spájkovanie",
        "wiringNeedButton": "Tlačidlo",
        "wiringNeedBuzzer3": "Aktívny bzučiak, 3,3 V",
        "wiringNeedBuzzer5": "Aktívny bzučiak, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Rezistor 220–330 Ω, pre LED",
        "wiringNeedPullResistor": "Rezistor 10 kΩ, pre piny bez vnútorného rezistora",
        "wiringNeedRgbAnode": "RGB LED, spoločná anóda",
        "wiringNeedRgbCathode": "RGB LED, spoločná katóda",
        "wiringNeedTransistor": "Tranzistor NPN, napríklad BC547 alebo 2N2222",
        "wiringNeedUsb": "Kábel USB, ktorý prenáša aj dáta, nielen napájanie",
        "wiringNeedWires": "Prepojovacie vodiče, radšej o pár viac",
        "wiringNeeds": "Čo budete potrebovať",
        "wiringNoFreePin": "Nezostáva na to žiadny voľný pin. Vypnite niektorú súčiastku alebo použite dosku s viacerými pinmi.",
        "wiringNotConnected": "Nezapojené",
        "wiringPinCount": "Počet pinov: {{count}}",
        "wiringPlaceLeft": "Ľavý okraj dosky, pin {{hole}} od konca s anténou",
        "wiringPlaceLeftInner": "Ľavá strana, vnútorný rad, pin {{hole}} od konca s anténou",
        "wiringPlaceRight": "Pravý okraj dosky, pin {{hole}} od konca s anténou",
        "wiringPlaceRightInner": "Pravá strana, vnútorný rad, pin {{hole}} od konca s anténou",
        "wiringPreview": "Náhľad zapojenia",
        "wiringPrint": "Tlačiť",
        "wiringPrintCheck": "Skontrolujte, skôr než čokoľvek pripojíte",
        "wiringPrintPart": "Súčiastka",
        "wiringPrintPin": "Pin na súčiastke",
        "wiringPrintPlace": "Kde ho nájdete",
        "wiringPrintProblems": "Vyriešte tieto problémy, skôr než čokoľvek pripojíte",
        "wiringPrintTarget": "Pripojiť k",
        "wiringPrintWires": "Spojenia",
        "wiringProgress": "Zapojené {{done}} z {{total}}",
        "wiringRail": "Lišta {{net}}",
        "wiringRailHint": "Lišta je jeden dlhý rad kontaktného poľa alebo malá svorkovnica. Napája ju jeden vodič z dosky a pripojí sa k nej každá súčiastka, ktorá potrebuje {{net}}.",
        "wiringRails": "Napájacie lišty",
        "wiringResistor": "Rezistor 220–330 Ω v sérii s každou farbou",
        "wiringSave": "Uložiť obrázok",
        "wiringStepBack": "Späť",
        "wiringStepCount": "Vodič {{step}} z {{total}}",
        "wiringStepDone": "Hotovo, ďalší",
        "wiringStepPower": "Počas zapájania vodičov majte dosku odpojenú od napájania.",
        "wiringStepSkip": "Preskočiť",
        "wiringSteps": "Zapojiť krok za krokom",
        "wiringStepsFinished": "Všetko je zapojené",
        "wiringStepsFinishedHelp": "Skôr než dosku pripojíte k napájaniu, ešte raz skontrolujte, že sa žiadny vodič 3V3 ani 5V nedotýka GND.",
        "wiringStepsLeave": "Zobraziť všetko",
        "wiringTick": "{{part}}: {{pin}} na {{target}}",
        "wiringTransistor": "Použite tranzistor NPN, napríklad BC547 alebo 2N2222. Poradie jeho vývodov (C, B, E) sa podľa typu líši, preto si ho overte.",
        "wiringUartCross": "TX a RX sa medzi modulom a doskou krížia",
        "wiringVoltageChoice": "Skontrolujte svoj modul: niektoré potrebujú 3,3 V, iné 5 V.",
        "wiringWhichBoard": "Vaša doska",
        "wiringWhichBoardHelp": "Dosky s týmto ID existujú vo viacerých vyhotoveniach. Vyberte to, ktoré vyzerá ako vaše.",
        "wiringZoomIn": "Priblížiť",
        "wiringZoomOut": "Oddialiť",
        "writePlainValuesYaml": "Zapísať jednoduché hodnoty do YAML",
        "writtenDirectlyMainYaml": "Zapisuje sa priamo do hlavného YAML.",
        "writtenDirectlyMainYamlMust": "Zapisuje sa priamo do hlavného YAML. Musí mať aspoň 8 znakov.",
        "yamlCopied": "YAML skopírovaný.",
        "yamlGenerated": "YAML vygenerovaný.",
        "messages": {
          "state_checker_startup": {
            "title": "Spustenie a pokoj",
            "description": "Otvorí text zobrazený, kým sa displej spúšťa, čaká na čas alebo je odpojený od Home Assistanta.",
            "fields": {
              "startup_title": {
                "label": "Úvodný názov",
                "help": "Horná hlavička zobrazená počas spustenia."
              },
              "startup_line1": {
                "label": "Úvodný riadok 1",
                "help": "Hlavný úvodný riadok, kým sa kontrola pripája."
              },
              "startup_line2": {
                "label": "Úvodný riadok 2",
                "help": "Vedľajší úvodný riadok pod hlavičkou."
              },
              "no_time": {
                "label": "Štítok bez času",
                "help": "Zobrazí sa, keď kontrola ešte nemá platné hodiny."
              },
              "ha_off": {
                "label": "Štítok HA offline",
                "help": "Zobrazí sa, keď Wi-Fi funguje, ale API HA je offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Prekrytia senzorov a poplachu",
            "description": "Otvorí štítky pre aktuálnu aktivitu senzorov, záložný názov senzora a správy o zastrážení a odpočte.",
            "fields": {
              "sensor_title": {
                "label": "Názov udalosti senzora",
                "help": "Zobrazí sa, kým je aktívne prekrytie LED alebo udalosti senzora."
              },
              "sensor_fallback": {
                "label": "Záložný názov senzora",
                "help": "Používa sa, keď Home Assistant neposkytne názov senzora."
              },
              "alarm_fallback": {
                "label": "Záložný štítok poplachu",
                "help": "Záložný text, ak spustený poplach nemá štítok senzora."
              },
              "pending_title": {
                "label": "Názov zastrážiť",
                "help": "Zobrazí sa, kým systém odpočítava do zastráženého stavu."
              },
              "entry_title": {
                "label": "Názov oneskorenia vstupu",
                "help": "Zobrazí sa, kým plynie oneskorenie vstupu a systém možno ešte odstrážiť."
              },
              "pending_default_mode": {
                "label": "Záložný režim pri zastrážení",
                "help": "Používa sa, keď chýba text zastráženého režimu."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Správy párovania",
            "description": "Otvorí štítky používané počas párovania a pre výsledky úspech, duplicita alebo zlyhanie.",
            "fields": {
              "pairing_title": {
                "label": "Názov párovania",
                "help": "Hlavička zobrazená, kým je aktívny režim párovania."
              },
              "pairing_result_title": {
                "label": "Názov výsledku párovania",
                "help": "Hlavička zobrazená po dokončení párovania."
              },
              "pairing_success": {
                "label": "Text úspešného párovania",
                "help": "Hlavný text zobrazený pri úspešnom párovaní."
              },
              "pairing_duplicate": {
                "label": "Text duplicitného párovania",
                "help": "Hlavný text zobrazený, keď je senzor už známy."
              },
              "pairing_fail": {
                "label": "Text neúspešného párovania",
                "help": "Hlavný text zobrazený pri neúspešnom párovaní."
              }
            }
          },
          "startup_idle": {
            "title": "Spustenie a pokoj",
            "description": "Otvorí text zobrazený, kým sa panel spúšťa, čaká na čas alebo je nečinný bez toho, aby bol ešte plne pripojený.",
            "fields": {
              "startup_title": {
                "label": "Úvodný názov",
                "help": "Horná hlavička zobrazená počas úvodnej obrazovky."
              },
              "startup_line1": {
                "label": "Úvodný riadok 1",
                "help": "Prvý hlavný riadok, kým sa panel pripája."
              },
              "startup_line2": {
                "label": "Úvodný riadok 2",
                "help": "Vedľajší riadok pod úvodnou správou."
              },
              "no_time": {
                "label": "Štítok bez času",
                "help": "Zobrazí sa, keď panel ešte nemá platné hodiny."
              },
              "ha_off": {
                "label": "Štítok HA offline",
                "help": "Zobrazí sa, keď je panel napájaný, ale Home Assistant nie je pripojený."
              }
            }
          },
          "arming_pin": {
            "title": "Zastrážiť a výzvy na PIN",
            "description": "Otvorí text používaný pre odpočet, pripravenosť zadania PIN a miestny tok klávesnice.",
            "fields": {
              "pending_title": {
                "label": "Názov zastrážiť",
                "help": "Hlavička zobrazená, kým systém odpočítava do zastráženého režimu."
              },
              "entry_title": {
                "label": "Názov oneskorenia vstupu",
                "help": "Zobrazí sa, kým plynie oneskorenie vstupu a systém možno ešte odstrážiť."
              },
              "pending_default_mode": {
                "label": "Záložný režim pri zastrážení",
                "help": "Záložný text režimu zobrazený, keď konkrétny zastrážený režim nie je dostupný."
              },
              "pin_ready_title": {
                "label": "Názov „PIN pripravený“",
                "help": "Hlavička zobrazená po zadaní číslic, keď panel čaká na akciu."
              },
              "pin_ready_detail": {
                "label": "Podrobnosť „PIN pripravený“",
                "help": "Menší riadok nápovedy zobrazený pod hlavičkou „PIN pripravený“."
              },
              "action_selected_title": {
                "label": "Názov vybranej akcie",
                "help": "Malá hlavička zobrazená po výbere akcie zastrážiť alebo odstrážiť, keď panel čaká na overenie."
              },
              "pin_confirm_detail": {
                "label": "Podrobnosť potvrdenia",
                "help": "Menší riadok nápovedy zobrazený po výbere akcie, zvyčajne s výzvou, aby používateľ zadal PIN a potvrdil #."
              },
              "pinless_confirm_detail": {
                "label": "Podrobnosť potvrdenia bez PIN",
                "help": "Riadok nápovedy zobrazený, keď akcia bez PIN čaká na potvrdenie."
              },
              "cmd_pin_entry": {
                "label": "Štítok zadávania PIN",
                "help": "Text prekrytia príkazu zobrazený pri zadávaní číslic."
              },
              "cmd_pin_ready": {
                "label": "Štítok „PIN pripravený“",
                "help": "Text prekrytia príkazu používaný, keď tok klávesnice hlási, že je PIN pripravený."
              }
            }
          },
          "sensor_alarm": {
            "title": "Prekrytia senzorov a poplachu",
            "description": "Otvorí štítky používané, keď sa na obrazovke objaví aktivita senzorov, záložný stav poplachu alebo všeobecné prekrytia príkazov.",
            "fields": {
              "sensor_title": {
                "label": "Názov udalosti senzora",
                "help": "Hlavička zobrazená nad aktuálnym prekrytím senzora alebo udalosti."
              },
              "sensor_fallback": {
                "label": "Záložný názov senzora",
                "help": "Používa sa, keď z Home Assistanta nie je dostupný názov senzora."
              },
              "alarm_fallback": {
                "label": "Záložný štítok poplachu",
                "help": "Záložný štítok používaný, keď panel potrebuje všeobecný názov poplachu."
              },
              "command_title": {
                "label": "Názov príkazu",
                "help": "Hlavička zobrazená nad dočasnými správami o príkazoch alebo akciách."
              }
            }
          },
          "pairing": {
            "title": "Správy párovania",
            "description": "Otvorí text používaný počas režimu párovania a pre výsledky úspech, duplicita alebo zlyhanie.",
            "fields": {
              "pairing_title": {
                "label": "Názov párovania",
                "help": "Hlavička zobrazená, kým je aktívny režim párovania."
              },
              "pairing_result_title": {
                "label": "Názov výsledku párovania",
                "help": "Hlavička zobrazená pri prezentácii výsledku párovania."
              },
              "pairing_success": {
                "label": "Text úspešného párovania",
                "help": "Hlavný text výsledku pri úspešnom párovaní."
              },
              "pairing_duplicate": {
                "label": "Text duplicitného párovania",
                "help": "Hlavný text výsledku, keď je senzor už známy."
              },
              "pairing_fail": {
                "label": "Text neúspešného párovania",
                "help": "Hlavný text výsledku, keď párovanie zlyhá."
              }
            }
          },
          "commands": {
            "title": "Štítky príkazov a akcií",
            "description": "Otvorí krátke štítky miestnej spätnej väzby, keď sa panel prebudí, pripojí, stratí Wi-Fi, vykoná akcie alebo prečíta udalosti RFID/odtlačkov prstov.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel pripravený",
                "help": "Zobrazí sa, keď sa panel spustil a je pripravený."
              },
              "cmd_waiting_for_ha": {
                "label": "Čakanie na HA",
                "help": "Zobrazí sa, kým príkaz čaká na Home Assistant alebo keď nie je dostupné pripojenie k API."
              },
              "cmd_ha_connected": {
                "label": "HA pripojené",
                "help": "Zobrazí sa, keď sa obnoví pripojenie k API HA."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi stratené",
                "help": "Zobrazí sa, keď panel stratí pripojenie k Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Vstup vymazaný",
                "help": "Zobrazí sa potom, čo akcia vymazania vstupu zmazala zadaný PIN."
              },
              "cmd_disarm_first": {
                "label": "Upozornenie: najprv odstráženie",
                "help": "Zobrazí sa pri pokuse o zastrážení, kým je poplach spustený."
              },
              "cmd_arm_home": {
                "label": "Zastrážiť (doma)",
                "help": "Štítok akcie zobrazený, keď panel žiada „Zastrážiť (doma)“."
              },
              "cmd_arm_away": {
                "label": "Zastrážiť (preč)",
                "help": "Štítok akcie zobrazený, keď panel žiada „Zastrážiť (preč)“."
              },
              "cmd_arm_night": {
                "label": "Zastrážiť (noc)",
                "help": "Štítok akcie zobrazený, keď panel žiada „Zastrážiť (noc)“."
              },
              "cmd_arm_vacation": {
                "label": "Zastrážiť (dovolenka)",
                "help": "Štítok akcie zobrazený, keď panel žiada „Zastrážiť (dovolenka)“."
              },
              "cmd_arm_custom_bypass": {
                "label": "Vlastné vyradenie",
                "help": "Štítok akcie zobrazený, keď panel žiada vlastné vyradenie."
              },
              "cmd_disarm": {
                "label": "Odstrážiť",
                "help": "Štítok akcie zobrazený, keď panel žiada „Odstrážiť“."
              },
              "cmd_pairing": {
                "label": "Akcia párovania",
                "help": "Štítok akcie zobrazený, keď panel spustí párovanie."
              },
              "cmd_no_action": {
                "label": "Žiadna akcia",
                "help": "Zobrazí sa, keď je kláves alebo tlačidlo zámerne namapované tak, aby nerobilo nič."
              },
              "cmd_rfid_tag": {
                "label": "Štítok RFID",
                "help": "Zobrazí sa, keď sa prečíta štítok RFID/NFC."
              },
              "cmd_finger": {
                "label": "Snímanie prsta",
                "help": "Zobrazí sa, kým čítačka odtlačkov prstov čaká na prst."
              },
              "cmd_finger_ok": {
                "label": "Prst rozpoznaný",
                "help": "Zobrazí sa, keď čítačka odtlačkov prstov hlási úspešnú zhodu."
              },
              "cmd_finger_fail": {
                "label": "Prst nerozpoznaný",
                "help": "Zobrazí sa, keď čítačka odtlačkov prstov hlási, že zhoda nebola nájdená."
              }
            }
          }
        },
        "types": {
          "relay": "Most RF prijímača na ESP32, ktorý odovzdáva do Home Assistanta bufferované dávky 433 MHz.",
          "state_checker": "Panel aktivity poplachu na ESP32 s jednou LED na senzor a spoločným displejom stavu.",
          "alarm_panel": "Poplachový panel na ESP32 s klávesnicou a displejom, s voliteľnými tlačidlami, RC522 a čítačkou odtlačkov prstov.",
          "credential_reader": "Samostatná čítačka NFC/odtlačkov prstov na ESP32 s voliteľnou miestnou spätnou väzbou o stave."
        }
      }
    },
    "validation": {
      "required": "Povinné",
      "invalid": "Neplatné"
    },
    "dialogs": {
      "confirmDelete": "Potvrdiť odstránenie",
      "confirm": "Potvrdiť"
    },
    "notifications": {
      "title": "Upozornenia",
      "general": {
        "label": "Všeobecné",
        "shortcuts": {
          "title": "Skratky",
          "devices": {
            "title": "Zariadenia",
            "description": "Skontrolujte zariadenia na upozornenia a správanie prepísania hlasitosti.",
            "action": "Otvoriť zariadenia"
          },
          "groups": {
            "title": "Skupiny",
            "description": "Vytvárajte a spravujte skupiny upozornení.",
            "action": "Otvoriť skupiny"
          },
          "rules": {
            "title": "Pravidlá",
            "description": "Vyberte, kto dostane každú udalosť alarmu.",
            "action": "Otvoriť pravidlá"
          },
          "escalation": {
            "title": "Eskalácia",
            "description": "Kontaktujte ďalšie ciele, ak alarm alebo incident SOS zostane nevyriešený.",
            "action": "Otvoriť eskaláciu"
          },
          "reminder": {
            "title": "Pripomienka",
            "description": "Nastavte pripomienkové upozornenia pri stále spustenom alarme.",
            "action": "Otvoriť pripomienku"
          },
          "messageEditor": {
            "title": "Editor správ",
            "description": "Prispôsobte text upozornení podľa jazyka a udalosti.",
            "action": "Otvoriť editor správ"
          },
          "actionable": {
            "title": "Interaktívne upozornenia",
            "description": "Povoľte dôveryhodným mobilným upozorneniam ponúkať bezpečné akcie alarmu a SOS.",
            "action": "Otvoriť interaktívne upozornenia"
          }
        }
      },
      "devices": {
        "label": "Zariadenia",
        "defaultMode": "Predvolený režim upozornení",
        "defaultModeHelp": "Používa sa pre každý typ upozornenia bez vlastného režimu na tomto zariadení vrátane Alarm spustený a Pripomienka pri stále spustenom alarme. Správanie závažnosti, ktoré ste nikdy nezmenili, sleduje tento režim a nikdy nie je hlasnejšie.",
        "severity": {
          "warning": "Varovanie",
          "info": "Informácia",
          "critical": "Kritická",
          "emergency": "Núdzová"
        },
        "severityBehavior": {
          "title": "Správanie závažnosti",
          "description": "Vyberte, či každá závažnosť posiela tiché upozornenia, upozornenia s vibráciou alebo so zvukom.",
          "osWarning": "Operačné systémy telefónov môžu stále uplatniť vlastné pravidlá zvuku a režimu sústredenia, pokiaľ nie je zapnuté prepísanie hlasitosti.",
          "resetDefaults": "Obnoviť predvolené"
        },
        "volumeOverride": {
          "title": "Prepísanie hlasitosti",
          "description": "Použite kritické dáta upozornení pre vybrané závažnosti, keď je účinným režimom Zvuk.",
          "allow": "Povoliť prepísanie hlasitosti/zariadenia",
          "severities": "Prepísať závažnosti",
          "profile": "Profil prepísania",
          "profileCritical": "Kritické upozornenie",
          "profileAndroidAlarmStream": "Prúd alarmu Android",
          "profileIosCritical": "Kritické upozornenie iOS",
          "warning": "Zapnite to iba pre závažnosti alarmu, ktoré majú prekonať bežné správanie hlasitosti zariadenia.",
          "test": "Odoslať testovacie kritické upozornenie",
          "testSent": "Testovacie upozornenie odoslané.",
          "testFailed": "Testovacie upozornenie zlyhalo.",
          "lastTest": "Podrobnosti posledného testu",
          "effectiveMode": "Účinný režim",
          "overrideActive": "Prepísanie aktívne",
          "service": "Služba",
          "payloadPreview": "Náhľad dát",
          "platformUnknownChooseProfile": "Platforma nebola zistená. Pre spoľahlivé správanie prepísania ručne vyberte Prúd alarmu Android alebo Kritické upozornenie iOS."
        },
        "platform": {
          "title": "Platforma",
          "detected": "Zistená platforma",
          "effective": "Účinná platforma",
          "source": "Zdroj",
          "confidence": {
            "label": "Istota",
            "high": "Vysoká",
            "medium": "Stredná",
            "low": "Nízka",
            "unknown": "Neznáma"
          },
          "override": "Prepísanie platformy",
          "auto": "Automatické zistenie",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Neznáma / opatrná",
          "help": "Automatické zistenie používa metadáta mobilnej aplikácie Home Assistant, ak sú dostupné. Ak je zistenie nesprávne, vyberte Android alebo iOS ručne.",
          "detectedAndroidRecommendation": "Odporúčaný profil prepísania: Prúd alarmu Android.",
          "detectedIosRecommendation": "Odporúčaný profil prepísania: Kritické upozornenie iOS.",
          "unknownWarning": "Platforma nebola zistená. Pre spoľahlivé správanie prepísania ručne vyberte Prúd alarmu Android alebo Kritické upozornenie iOS.",
          "profileMismatchWarning": "Vybraný profil nezodpovedá zistenej platforme. RUBISE aj tak rešpektuje váš výslovný profil.",
          "sources": {
            "mobile_app_device_info": "Informácie o zariadení mobilnej aplikácie",
            "mobile_app_entities": "Entity mobilnej aplikácie",
            "service_name": "Názov služby notify",
            "device_id": "ID zariadenia",
            "manual": "Ručné prepísanie",
            "auto": "Automatické zistenie",
            "unknown": "Neznáma"
          }
        },
        "defaultModeClarification": "Režim zvolený pre typ upozornenia vždy vyhráva. Inak upozornenia alarmu, oneskorenia vstupu, zastrážania a pripomienok používajú tento predvolený režim bez ohľadu na závažnosť nastavenú režimom zastrážania alebo Editorom správ. Pravidlá SOS a Upozornení senzorov používajú správanie závažnosti nižšie.",
        "receipts": {
          "title": "Sledovanie potvrdení Companion",
          "description": "Ak je to podporované, požiada aplikáciu Home Assistant Companion o potvrdenie, že telefón toto upozornenie prijal. Nedokazuje, že ho používateľ prečítal.",
          "automatic": "Automaticky",
          "request": "Vždy požadovať",
          "disabled": "Vypnuté"
        },
        "setupMoved": {
          "open": "Otvoriť Zariadenia na upozornenia",
          "enabled": "Zapnutých: {{count}}",
          "enabled_one": "Zapnuté: {{count}}",
          "enabled_few": "Zapnuté: {{count}}",
          "removed": "Odstránených: {{count}}",
          "removed_one": "Odstránené: {{count}}",
          "removed_few": "Odstránené: {{count}}",
          "total": "Aktívnych cieľov: {{count}}",
          "total_one": "Aktívny cieľ: {{count}}",
          "total_few": "Aktívne ciele: {{count}}",
          "title": "Nastavenie zariadení na upozornenia sa presunulo",
          "help": "Skupiny, pravidlá udalostí, politiky eskalácie, šablóny Editora správ a história upozornení zostávajú v Upozorneniach.",
          "description": "Objavovanie zariadení, preferencie doručovania, testovanie, oprava, zabezpečenie Companion a odstránenie sa teraz spravujú spoločne v Zariadeniach."
        },
        "lockScreenPrivacy": {
          "full": "Zobraziť úplný obsah",
          "title": "Súkromie zamknutej obrazovky",
          "hide_sensitive": "Skryť citlivé podrobnosti",
          "generic": "Zobraziť všeobecné upozornenie alarmu",
          "hide_names": "Skryť mená používateľov a senzorov",
          "duress": "Upozornenia na nátlak vždy používajú nenápadné všeobecné upozornenie a nikdy neodhaľujú akcie ani médiá.",
          "companionNote": "V aplikácii Companion tento text nahrádza celé upozornenie, nielen zobrazenie na zamknutej obrazovke, a skryté upozornenia nemajú tlačidlá ani obrázky. Kópia Companion telefónu, ktorý prešiel na RUBISE, sa tiež riadi prísnejším nastavením RUBISE.",
          "description": "Vyberte, čo smie aplikácia RUBISE odhaliť pred odomknutím telefónu. Autoritatívna schránka upozornení sa nemení."
        },
        "alarmPresentation": {
          "title": "Upozornenie na spustený alarm",
          "description": "Ako toto zariadenie zobrazuje spustený alarm alebo SOS. Upozornenia na nátlak zostávajú vždy nenápadné.",
          "defaultsPanel": "Alarmové panely začínajú upozornením na celú obrazovku a sirénou alarmu.",
          "defaultsPersonal": "Osobné telefóny začínajú bežným upozornením.",
          "style": "Štýl upozornenia",
          "styles": {
            "notification": "Upozornenie",
            "full_screen": "Na celú obrazovku, nad zamknutou obrazovkou"
          },
          "sound": "Zvuk",
          "sounds": {
            "default": "Rovnako ako nastavenia upozornení",
            "alarm": "Siréna alarmu",
            "notification": "Zvuk upozornenia",
            "vibrate": "Iba vibrovať",
            "silent": "Tichý"
          },
          "persistent": "Ponechať do vybavenia",
          "repeatSound": "Opakovať zvuk, kým sa neotvorí",
          "reset": "Použiť predvolené"
        },
        "actionInput": {
          "title": "Tlačidlá alarmu",
          "description": "Ako tento telefón potvrdzuje Odstrážiť, Umlčať sirénu a Falošný poplach z upozornenia. Postačí PIN alarmu, aj zo zamknutej obrazovky.",
          "noScreenLock": "Tento telefón nemá zámok obrazovky, takže sa používa klávesnica PIN, kým ho nenastavíte.",
          "methods": {
            "device_unlock": "Odomknúť tento telefón (bez PIN)",
            "pin_keypad": "Vyskakovacia klávesnica PIN",
            "pin_reply": "Zadať PIN v upozornení"
          }
        },
        "receives": {
          "title": "Čo toto zariadenie dostáva",
          "description": "Majiteľ každého telefónu to môže zmeniť v aplikácii RUBISE. Bezpečnostné upozornenia a upozornenia, ktoré označíte ako vždy zapnuté, sa nedajú vypnúť.",
          "loadFailed": "Tento zoznam sa nepodarilo načítať. Skúste to znova.",
          "skipOwnActions": "Preskočiť moje vlastné akcie",
          "skipOwnActionsHelp": "Neupozorňovať toto zariadenie, keď samo zastrážilo alebo odstrážilo alarm. Alarmy, SOS a zlyhania vždy prejdú.",
          "reasons": {
            "groups": "Zo skupín: {groups}",
            "direct": "Uvedené v pravidle",
            "sensorRules": "Z pravidiel: {rules}",
            "safety": "Vždy zapnuté z bezpečnostných dôvodov",
            "admin": "Vždy zapnuté (nastavil správca)",
            "opt_in": "Neposiela sa jeho skupinám; majiteľ to môže zapnúť",
            "rule_off": "Vypnuté v pravidlách",
            "admins_only": "Zapnúť to môžu iba správcovia",
            "not_offered": "Nie je ponúkané tomuto zariadeniu"
          },
          "viaPerson": "ako {{name}}"
        },
        "phoneSettings": {
          "title": "Tento telefón používa vlastné nastavenia upozornení",
          "upToDate": "Aktuálne s Home Assistant",
          "waiting": "Čaká sa, kým telefón synchronizuje najnovšie zmeny"
        }
      },
      "groupTab": "Skupiny",
      "rules": "Pravidlá",
      "reminder": "Pripomienka",
      "enableNotifications": "Zapnúť upozornenia",
      "enableNotificationsHelp": "Umožní RUBISE Home Alarm odosielať upozornenia na nastavené ciele.",
      "noTargets": "Nie sú nastavené žiadne ciele upozornení.",
      "silent": "Tichý",
      "vibrate": "Vibrovať",
      "sound": "Zvuk",
      "sameAsNotificationMode": "Rovnako ako režim upozornení",
      "customEventMeta": "Vlastná udalosť: {{event}}",
      "notificationLanguage": "Jazyk upozornení",
      "delivery": "Doručovanie",
      "deliveryHelp": "Tento cieľ posiela vlastné udalosti namiesto mobilných upozornení.",
      "notificationMode": "Režim upozornení",
      "notificationModeHelp": "Určuje, ako toto zariadenie dostáva upozornenia.",
      "escalation": "Eskalácia",
      "escalationHelp": "Opakovať upozornenia, kým je alarm aktívny.",
      "repeatInterval": "Interval opakovania (sekundy)",
      "maxRepeats": "Maximálny počet opakovaní",
      "maxRepeatsHelp": "0 = opakovať, kým alarm nie je aktívny.",
      "escalationOverride": "Režim eskalácie",
      "virtualAllHelp": "Virtuálna skupina obsahujúca každé zapnuté zariadenie na upozornenia.",
      "builtInGroupHelp": "Vstavaná skupina spravovaná RUBISE Home Alarm.",
      "customGroupHelp": "Vlastná skupina cieľov upozornení.",
      "noDevices": "Žiadne zariadenia.",
      "noEnabledDevices": "Žiadne zapnuté zariadenia.",
      "customGroups": "Vlastné skupiny",
      "customGroupsHelp": "Vytvorte opakovane použiteľné skupiny upozornení pre pravidlá.",
      "addGroup": "Pridať skupinu",
      "editGroup": "Upraviť skupinu",
      "addNotificationGroup": "Pridať skupinu upozornení",
      "groupName": "Názov skupiny",
      "groupNameRequired": "Názov skupiny je povinný.",
      "internalKey": "Interný kľúč",
      "builtInFixedKey": "Táto vstavaná skupina používa pevný kľúč.",
      "members": "Členovia",
      "noTargetsConfigured": "Nie sú nastavené žiadne ciele.",
      "nobody": "Nikto",
      "ruleHelp": "Vyberte, ktoré skupiny alebo zariadenia dostanú každý typ udalosti.",
      "disabled": "vypnuté",
      "enabled": "zapnuté",
      "notifyGroups": "Upozorniť skupiny",
      "stillTriggeredReminder": "Pripomienka aktivity pri stále spustenom alarme",
      "stillTriggeredReminderHelp": "Po pauze posielajte pripomienku, kým alarm zostáva spustený. Ponechajte vyžadovanie novej aktivity senzora pre pripomienky podmienené aktivitou, alebo ho vypnite pre časovačové pripomienky.",
      "requireNewSensorEvent": "Vyžadovať novú aktivitu senzora",
      "requireNewSensorEventHelp": "Keď je zapnuté, pripomienky sa posielajú až po novej aktivite senzora po pauze. Vypnite to, aby sa posielali časovačové pripomienky, kým alarm zostáva spustený.",
      "useWatchdogDelay": "Použiť časový limit spustenia ako pauzu",
      "useWatchdogDelayHelp": "Použiť časový limit spustenia zastráženého režimu ako pauzu pripomienky aktivity.",
      "customDelay": "Pauza pripomienky aktivity (sekundy)",
      "eventTypes": {
        "alarm_triggered": "Alarm spustený",
        "alarm_armed": "Alarm zastrážený",
        "alarm_disarmed": "Alarm odstrážený",
        "failed_pin": "Nesprávny PIN",
        "locked_out": "Účet zamknutý",
        "sensor_anomaly": "Anomália senzora",
        "sos_triggered": "SOS / nátlak",
        "entry_delay_started": "Oneskorenie vstupu sa začalo",
        "alarm_still_triggered_reminder": "Alarm je stále spustený (pripomienka)",
        "sensor_offline": "Senzor offline",
        "sensor_battery_low": "Slabá batéria senzora",
        "sensor_tamper": "Sabotáž senzora",
        "sensor_alert": "Upozornenia senzorov",
        "armed_with_open_sensors": "Zastrážené s otvorenými senzormi"
      },
      "groups": {
        "builtin": {
          "all": "Všetky zariadenia",
          "securityAdmin": "Správca zabezpečenia"
        }
      },
      "notifyGroupsLabel": "Upozorniť skupiny",
      "modes": {
        "silent": "Tichý",
        "vibrate": "Vibrovať",
        "sound": "Zvuk"
      },
      "messageEditor": {
        "title": "Editor správ",
        "description": "Prispôsobte názvy a texty upozornení. Šablóny sa dajú prepísať globálne podľa jazyka alebo pre konkrétne zariadenie na upozornenia. Ak je vlastná šablóna neplatná, RUBISE sa vráti k bezpečným predvoleným hodnotám, takže upozornenia nikdy neblokuje.",
        "enableCustomTemplates": "Zapnúť vlastné šablóny správ",
        "enableCustomTemplatesHelp": "Keď je vypnuté, RUBISE používa pre každé upozornenie vstavané predvolené hodnoty jazyka.",
        "language": {
          "label": "Jazyk",
          "devicesUsing": "Zariadení používajúcich tento jazyk upozornení: {count}.",
          "impact": "Zmeny tu ovplyvnia zariadenia: {count}, pokiaľ nemajú vlastné prepísanie zariadenia."
        },
        "eventType": {
          "label": "Typ udalosti",
          "defaultDescription": "Šablóna pre túto udalosť upozornenia."
        },
        "editor": "Šablóna",
        "titleField": "Nadpis",
        "messageField": "Správa",
        "subtitleField": "Podnadpis",
        "imageField": "Obrázok upozornenia",
        "imageHelp": "Voliteľná cesta Home Assistant začínajúca /api/ alebo /local/. RUBISE stiahne jeden obrázok priamo s prihláseným účtom; presmerovania, nepodporované typy a súbory nad 2 MB sa odmietnu.",
        "imagePreview": "Obrázok: {path}",
        "advancedActions": "Voliteľné popisy akcií",
        "primaryAction": "Popis primárnej akcie",
        "secondaryAction": "Popis sekundárnej akcie",
        "actionLabelsHelp": "Popisy akcií sa ukladajú pre podporované platformy upozornení. Ak ich necháte prázdne, použijú sa predvolené.",
        "placeholders": {
          "title": "Dostupné zástupné symboly",
          "description": "Kliknutím na zástupný symbol ho skopírujete. Povolené sú iba uvedené zástupné symboly; neznáme alebo nebezpečné sa pri overení odmietnu. Pre text priateľský k príjemcovi použite preložené zástupné symboly popisov, napríklad {mode_label}, {alarm_state_label} a {severity_label}.",
          "translatedLabels": "Preložené popisy",
          "translatedLabelsHelp": "Použite ich pre stavy alarmu, režimy, závažnosť, typy senzorov, zdroje, akcie, výsledky a dôvody vo vybranom jazyku upozornení.",
          "namesAndIds": "Názvy a ID",
          "namesAndIdsHelp": "Názvy a identifikátory z udalosti, napríklad podrobnosti o senzore, zóne, používateľovi, incidente, pravidle alebo pláne.",
          "timing": "Načasovanie",
          "timingHelp": "Čitateľné zástupné symboly času, napríklad {duration_text} a {remaining_text}, sa lokalizujú do vybraného jazyka upozornení.",
          "rawAdvanced": "Surové pokročilé hodnoty",
          "rawAdvancedHelp": "Surové zástupné symboly môžu byť užitočné pre diagnostiku alebo externé automatizácie, ale môžu zobrazovať uložené ID, napríklad armed_home.",
          "other": "Ostatné zástupné symboly",
          "otherHelp": "Ďalšie bezpečné hodnoty podporované touto udalosťou upozornenia."
        },
        "preview": {
          "title": "Náhľad",
          "action": "Zobraziť náhľad správy",
          "ok": "Náhľad v poriadku",
          "invalid": "Neplatná šablóna"
        },
        "defaultPreview": "Predvolené nastavenie jazyka",
        "customPreview": "Vlastný náhľad",
        "resetEvent": "Obnoviť udalosť",
        "resetLanguage": "Obnoviť jazyk",
        "resetAll": "Obnoviť všetky šablóny",
        "sendTest": "Odoslať test",
        "testTarget": "Cieľ testu",
        "selectTarget": "Vyberte zariadenie alebo skupinu",
        "testHelp": "Odošle testovacie upozornenie s ukážkovými údajmi udalosti. Smerovanie a správanie závažnosti sa nemenia.",
        "testSent": "Testovacie upozornenie odoslané.",
        "saved": "Šablóna upozornenia uložená.",
        "futureReady": "Tento typ udalosti je dostupný pre šablóny, ale súčasný reťazec ho zatiaľ nemusí vysielať.",
        "emergencyWarning": "Správy SOS, Nátlak a spustenia alarmu sú núdzové správy. Udržte ich jasné a rozpoznateľné.",
        "fallback": {
          "custom": "Používa sa vlastná šablóna",
          "languageDefault": "Používa sa predvolené nastavenie jazyka",
          "englishDefault": "Používa sa anglické predvolené",
          "hardcoded": "Používa sa núdzová náhrada"
        },
        "validation": {
          "empty_required": "Toto pole je pre túto núdzovú udalosť povinné",
          "unsupported_syntax": "Podporované sú iba jednoduché zástupné symboly {name}. Zátvorky, hranaté zátvorky, | a ; nie sú povolené.",
          "invalid_media_path": "Použite bezpečnú cestu obrázka Home Assistant /api/ alebo /local/",
          "media_placeholders_not_supported": "Cesty obrázkov nemôžu obsahovať zástupné symboly",
          "unknown_placeholder": "Neznámy zástupný symbol",
          "sensitive_placeholder": "Citlivé zástupné symboly nie sú povolené",
          "too_long": "Text je príliš dlhý",
          "missing_recommended_placeholder": "Chýba odporúčaný zástupný symbol",
          "critical_terms_missing": "Núdzové šablóny musia jasne uvádzať typ núdze",
          "target_required": "Vyberte cieľ testu",
          "save_failed": "Uloženie zlyhalo",
          "preview_failed": "Náhľad zlyhal",
          "test_failed": "Test zlyhal",
          "invalid": "Neplatná šablóna",
          "errorTitle": "Chyba šablóny",
          "raw_duration_seconds": "Používa sa surový počet sekúnd. Pre prirodzenejšie upozornenie použite {duration_text} alebo {remaining_text}.",
          "raw_enum_placeholder": "Tento zástupný symbol vkladá internú hodnotu. Pre preložený text upozornenia použite zodpovedajúci zástupný symbol *_label."
        },
        "importExport": "Import / Export",
        "importExportHelp": "Exportujte iba vlastné prepísania. Importy sa pred nahradením súčasných prepísaní overia.",
        "exportTemplates": "Exportovať šablóny",
        "importTemplates": "Importovať šablóny",
        "importJson": "JSON šablón",
        "importInvalidJson": "Import šablón musí byť platný JSON.",
        "importFailed": "Import šablón zlyhal.",
        "importSucceeded": "Import šablón dokončený.",
        "loadFailed": "Šablóny upozornení sa nepodarilo načítať.",
        "updateFailed": "Šablóny upozornení sa nepodarilo aktualizovať.",
        "resetFailed": "Šablóny upozornení sa nepodarilo obnoviť.",
        "exportFailed": "Export šablón zlyhal.",
        "scope": {
          "label": "Rozsah úprav",
          "language": "Jazyk",
          "device": "Zariadenie"
        },
        "device": {
          "label": "Zariadenie",
          "fallback": "Jazyk zariadenia: {language}. Poradie náhrady: prepísanie zariadenia, potom prepísanie jazyka, potom predvolené nastavenie jazyka, potom anglické predvolené.",
          "inheritsLanguage": "Toto zariadenie momentálne dedí vlastnú šablónu jazyka {language}, kým neuložíte prepísanie zariadenia."
        },
        "titleTemplate": {
          "label": "Šablóna nadpisu"
        },
        "bodyTemplate": {
          "label": "Šablóna správy"
        },
        "resetDevice": "Obnoviť zariadenie",
        "fallbackChain": "Prepísanie zariadenia -> prepísanie jazyka -> predvolené nastavenie jazyka -> anglické predvolené -> núdzová náhrada",
        "statusHelp": "Vybraná šablóna automaticky sleduje reťazec náhrad. Neplatný vlastný text sa pri doručení ignoruje.",
        "actions": {
          "save": "Uložiť prepísanie",
          "reset": "Obnoviť predvolené",
          "test": "Odoslať testovacie upozornenie",
          "import": "Importovať šablóny",
          "export": "Exportovať šablóny",
          "saveLanguageOverride": "Uložiť prepísanie jazyka",
          "saveDeviceOverride": "Uložiť prepísanie zariadenia",
          "resetThisEvent": "Obnoviť túto udalosť",
          "resetSelectedLanguage": "Obnoviť vybraný jazyk",
          "resetSelectedDevice": "Obnoviť vybrané zariadenie",
          "resetAllCustomTemplates": "Obnoviť všetky vlastné šablóny"
        },
        "status": {
          "usingDefault": "Používa sa predvolené",
          "languageOverride": "Vlastné prepísanie jazyka je aktívne",
          "deviceOverride": "Vlastné prepísanie zariadenia je aktívne",
          "deviceAndLanguageOverride": "Prepísanie zariadenia je aktívne; existuje aj prepísanie jazyka",
          "inheritsLanguageOverride": "Dedí sa prepísanie jazyka",
          "invalidIgnored": "Neplatné prepísanie ignorované",
          "unsavedChanges": "Neuložené zmeny",
          "languageOverrideActive": "Vlastné prepísanie jazyka je aktívne",
          "deviceOverrideActive": "Vlastné prepísanie zariadenia je aktívne",
          "languageOverrideAvailable": "Prepísanie jazyka je dostupné"
        },
        "errors": {
          "unknownPlaceholder": "Neznámy zástupný symbol",
          "noDevices": "Zatiaľ nie sú nastavené žiadne zariadenia na upozornenia. Pred vytvorením prepísaní správ pre konkrétne zariadenie pridajte zariadenie na upozornenia.",
          "saveFailed": "Uloženie zlyhalo",
          "previewFailed": "Náhľad zlyhal"
        },
        "confirmReset": {
          "title": "Obnoviť šablónu upozornenia?",
          "body": "Obnoviť toto prepísanie na zdedené predvolené? Doručovanie bude pokračovať podľa reťazca náhrad.",
          "allBody": "Obnoviť všetky vlastné šablóny upozornení? Vstavané predvolené hodnoty jazyka sa zachovajú."
        },
        "mode": {
          "languageTemplates": "Šablóny jazyka",
          "deviceTemplates": "Šablóny zariadenia"
        },
        "languageList": {
          "title": "Šablóny jazyka",
          "deviceCount": "Zariadení: {count}",
          "customCount": "Vlastných šablón: {count}",
          "usingDefaults": "Používajú sa predvolené"
        },
        "deviceList": {
          "title": "Šablóny zariadenia",
          "customCount": "Prepísaní zariadenia: {count}",
          "usingInherited": "Používajú sa šablóny jazyka/predvolené"
        },
        "inheritedPreview": "Zdedená náhrada",
        "devicePreview": "Vlastný náhľad zariadenia",
        "resetOptions": "Možnosti obnovenia",
        "resetOptionsHelp": "Akcie obnovenia odstránia iba vlastné prepísania. Vstavané predvolené hodnoty a náhrada bezpečná pre audit zostávajú dostupné.",
        "fallbackOrder": {
          "title": "Poradie náhrad",
          "view": "Zobraziť poradie náhrad",
          "deviceOverride": "Prepísanie zariadenia",
          "languageOverride": "Prepísanie jazyka",
          "languageDefault": "Predvolené nastavenie jazyka",
          "englishDefault": "Anglické predvolené",
          "emergencyFallback": "Núdzová náhrada"
        },
        "warnings": {
          "title": "Upozornenie šablóny",
          "saveAnyway": "Aj tak uložiť",
          "ignoreForTemplate": "Ignorovať pre túto šablónu",
          "insertPlaceholder": "Vložiť {placeholder}",
          "missingPlaceholder": {
            "title": "Chýba odporúčaný zástupný symbol: {placeholder}",
            "description": "Tento zástupný symbol vkladá preložený stav alarmu alebo hodnotu udalosti RUBISE, napríklad Alarm spustený, Zastrážené doma alebo Odstrážené. Môže príjemcom pomôcť pochopiť, čo upozornenie spôsobilo, ale môžete ho vynechať, ak je vaša vlastná formulácia jasnejšia."
          },
          "emergencyClarity": {
            "title": "Upozornenie na zrozumiteľnosť núdze",
            "description": "Toto upozornenie sa používa pri SOS, nátlaku, panike alebo núdzových situáciách. Typ núdze uveďte príjemcovi jasne. Môžete použiť {incident_type}, {source}, {time} alebo vlastnú jasnú formuláciu v tomto jazyku."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} zobrazuje uloženú hodnotu, nie preložený text",
            "description": "Toto vkladá internú hodnotu, napríklad armed_home. Použite {replacement}, keď majú príjemcovia vidieť text vo svojom jazyku upozornení."
          }
        },
        "stateLabels": {
          "title": "Popisy stavov",
          "description": "{alarm_state_label}, {mode_label} a {severity_label} používajú preložené popisy RUBISE pre vybraný jazyk upozornení. Surové zástupné symboly ako {mode} zostávajú dostupné pre pokročilé alebo diagnostické šablóny.",
          "triggered": "Spustený",
          "armedHome": "Zastrážené doma",
          "armedAway": "Zastrážené preč",
          "disarmed": "Odstrážené",
          "pending": "Čaká",
          "sosTriggered": "SOS / Nátlak spustené",
          "sosCleared": "SOS / Nátlak uzavreté"
        },
        "unsaved": {
          "title": "Neuložené zmeny šablóny",
          "body": "Máte neuložené zmeny šablóny. Uložte ich, zahoďte ich alebo zrušte a pokračujte v úpravách.",
          "save": "Uložiť",
          "discard": "Zahodiť",
          "cancel": "Zrušiť"
        },
        "actionLabels": {
          "acknowledge": "Potvrdiť",
          "arm": "Zastrážiť",
          "arm_now": "Zastrážiť teraz",
          "clear": "Uzavrieť",
          "clear_with_pin": "Uzavrieť pomocou PIN",
          "disarm": "Odstrážiť",
          "disarm_with_pin": "Odstrážiť s PIN",
          "false_alarm": "Falošný poplach",
          "false_alarm_with_pin": "Falošný poplach (PIN)",
          "open": "Akcia Otvoriť",
          "open_rubise": "Otvoriť RUBISE",
          "silence": "Akcia Umlčať",
          "silence_siren": "Umlčať sirénu",
          "silence_siren_with_pin": "Umlčať sirénu (PIN)"
        },
        "delivery": {
          "title": "Správanie doručovania",
          "description": "Vyberte, ako sa táto udalosť doručuje. Ovláda tiché, vibračné, zvukové správanie a prepísanie hlasitosti, nie text správy.",
          "resolved": "Určené doručenie: {behavior} z {source}.",
          "preview": "Doručenie: {behavior} z {source}.",
          "guideTitle": "Sprievodca správaním doručovania",
          "guide": "Predvolené udalosti zachováva odporúčané správanie RUBISE pre vybraný typ upozornenia. Predvolené zariadenia používa predvolený režim Tichý, Vibrovať alebo Zvuk každého cieľového zariadenia. Možnosti závažnosti používajú tabuľku správania závažnosti daného zariadenia a môžu použiť prepísanie hlasitosti, ak to zariadenie povoľuje.",
          "options": {
            "inherit": "Použiť predvolené udalosti",
            "device_default": "Použiť predvolený režim zariadenia",
            "info": "Informácia",
            "warning": "Varovanie",
            "critical": "Kritická",
            "emergency": "Núdzová",
            "rule_severity": "Použiť závažnosť pravidla"
          },
          "optionDescriptions": {
            "inherit": "Použiť predvolené správanie doručovania RUBISE pre tento typ udalosti.",
            "device_default": "Použiť predvolený režim upozornení každého cieľového zariadenia. Toto je bežná cesta životného cyklu alarmu.",
            "info": "Doručiť ako Informácia podľa správania závažnosti Informácia každého zariadenia.",
            "warning": "Doručiť ako Varovanie podľa správania závažnosti Varovanie každého zariadenia.",
            "critical": "Doručiť ako Kritická podľa správania závažnosti Kritická každého zariadenia.",
            "emergency": "Doručiť ako Núdzová podľa správania závažnosti Núdzová každého zariadenia.",
            "rule_severity": "Použiť závažnosť, ktorú nesie pravidlo Upozornení senzorov alebo kontext udalosti."
          },
          "sources": {
            "runtime_override": "prepísanie náhľadu",
            "device_override": "prepísanie zariadenia",
            "language_override": "prepísanie jazyka",
            "event_default": "predvolené udalosti",
            "safe_fallback": "bezpečná náhrada"
          },
          "testResult": "Posledný test použil {behavior} z {source}. Účinný režim: {mode}. Prepísanie hlasitosti: {override}.",
          "ruleSeverityUnavailable": "Závažnosť pravidla sa zobrazuje iba pri typoch upozornení, ktoré nesú závažnosť pravidla alebo udalosti, napríklad Upozornenia senzorov.",
          "recommendations": {
            "general": "Použite predvolené udalosti, pokiaľ táto udalosť nepotrebuje zámerné prepísanie doručovania.",
            "alarm": "Odporúčané pre udalosti životného cyklu alarmu: Použiť predvolený režim zariadenia, aby upozornenia súvisiace s alarmom sledovali predvolený režim upozornení každého zariadenia.",
            "sos": "Odporúčané pre udalosti SOS / Nátlak: závažnosť Núdzová, pokiaľ pravidlo tichého nátlaku zámerne nenecháva doručovanie tiché.",
            "sensorAlert": "Odporúčané pre Upozornenia senzorov: Použiť závažnosť pravidla, aby každé pravidlo upozornenia rozhodlo, či je upozornenie informačné, varovné, kritické alebo núdzové."
          },
          "selected": "Vybrané: {behavior}",
          "useEventDefaultWithValue": "Použiť predvolené udalosti · {behavior}",
          "useInheritedWithValue": "Použiť zdedené správanie · {behavior} z {source}",
          "fromSource": "{behavior} z {source}",
          "effective": "Účinné: {behavior}",
          "sourceLabel": "Zdroj: {source}",
          "behavior": {
            "inherit": "Zdedené správanie",
            "device_default": "Predvolený režim zariadenia",
            "info": "Informácia",
            "warning": "Varovanie",
            "critical": "Kritická",
            "emergency": "Núdzová",
            "rule_severity": "Závažnosť pravidla"
          },
          "source": {
            "runtime_override": "Prepísanie náhľadu",
            "device_override": "Prepísanie zariadenia",
            "language_override": "Prepísanie jazyka",
            "event_default": "Predvolené udalosti",
            "rule_severity": "Pravidlo Upozornenia senzora",
            "safe_fallback": "Bezpečná náhrada",
            "invalid_fallback": "Neplatná náhrada",
            "languageOverrideNamed": "Prepísanie jazyka {language}",
            "deviceOverrideNamed": "Prepísanie zariadenia {device}"
          },
          "receipts": {
            "title": "Potvrdenie príjmu Companion",
            "description": "Požiadajte aplikáciu Home Assistant Companion o potvrdenie, že toto upozornenie dorazilo na mobilné zariadenie. Nepodporované ciele sa stále zobrazia iba ako prijaté Home Assistant.",
            "inherit": "Použiť nastavenia zariadenia a histórie",
            "request": "Požadovať potvrdenie príjmu",
            "disabled": "Nepožadovať potvrdenia"
          },
          "modeSeverityInheritance": "Pri Alarm spustený a Pripomienka pri stále spustenom alarme Zdediť používa závažnosť zastráženého režimu zachytenú pri začiatku incidentu. Výslovná voľba v Editore správ má prednosť; výslovný výber Predvolené zariadenia obchádza závažnosť režimu."
        },
        "testFailed": "Testovacie upozornenie sa nepodarilo odoslať.",
        "rubise": {
          "deviceDeliveryNote": "Tento telefón používa aplikáciu RUBISE. Názov, text a popisy tlačidiel sa zobrazia tak, ako ich napíšete. Závažnosť volí len medzi kritickou a núdzovou; zvuk, vibrácie a prepísanie hlasitosti platia len pre telefóny s aplikáciou Companion.",
          "companionBehavior": "Riadi sa zvoleným správaním: zvuk, vibrácie, kanál oznámení a prepísanie hlasitosti tam, kde to zariadenie dovoľuje.",
          "appBehavior": "Zobrazí váš názov, text a tlačidlá. Poplachové oznámenia, SOS a nátlak vždy používajú poplachový kanál, závažnosť volí medzi kritickou a núdzovou a nátlak zostane tichý. Vlastné nastavenia oznámení telefónu môžu upozornenia urobiť nenápadnejšími.",
          "lengthHint": "Pri odosielaní cez cloud zobrazujú telefóny s aplikáciou RUBISE až 128 bajtov názvu a 512 bajtov textu.",
          "actionLengthHint": "Pri odosielaní cez cloud zobrazujú telefóny s aplikáciou RUBISE až 40 znakov na popis tlačidla.",
          "titleCut": "Tento názov je dlhší ako 128 bajtov a pri odoslaní cez cloud bude skrátený.",
          "bodyCut": "Tento text je dlhší ako 512 bajtov a pri odoslaní cez cloud bude skrátený.",
          "speechNote": "Hlasové upozornenia, ktoré nemajú hovoriť mená, použijú váš text len vtedy, ak neobsahuje zástupné symboly osoby, senzora alebo zóny. Inak použijú predvolené znenie.",
          "lockScreenNote": "Ak telefón na zamknutej obrazovke skrýva podrobnosti oznámení, aplikácia RUBISE tam namiesto tejto správy zobrazí svoj všeobecný text.",
          "previewTitle": "Náhľad aplikácie RUBISE: {{device}}",
          "previewSeverity": "Zobrazí sa ako: {{severity}}",
          "severity": {
            "emergency": "Núdzové (poplachový kanál)",
            "critical": "Kritické (poplachový kanál)",
            "high": "Vysoká priorita",
            "app_default": "Predvolená hodnota aplikácie"
          }
        },
        "textFallback": "Ak nemá vlastný text, táto udalosť použije váš text pre „{{event}}“."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm spustený",
        "alarmDisarmed": "Alarm odstrážený",
        "alarmArmed": "Alarm zastrážený",
        "alarmArmedHome": "Zastrážiť doma",
        "alarmArmedAway": "Zastrážiť preč",
        "alarmArmedNight": "Zastrážiť na noc",
        "alarmArmedVacation": "Zastrážiť na dovolenku",
        "alarmArmedCustomBypass": "Zastrážiť s vlastným vyradením",
        "alarmPending": "Alarm čaká",
        "entryDelay": "Oneskorenie vstupu",
        "exitDelay": "Oneskorenie odchodu",
        "invalidPin": "Neplatný PIN",
        "failedPin": "Nesprávny PIN",
        "pinLockout": "Zámok PIN",
        "lockedOut": "Zámok systému",
        "sensorAlert": "Upozornenie senzora",
        "zoneAlert": "Upozornenie zóny",
        "sosIncidentCreated": "Incident SOS vytvorený",
        "sosIncidentCleared": "Incident SOS uzavretý",
        "duressIncidentCreated": "Incident Nátlaku vytvorený",
        "duressIncidentCleared": "Incident Nátlaku uzavretý",
        "sosTriggered": "SOS / Nátlak spustené",
        "reminderAlarmActive": "Pripomienka aktívneho alarmu",
        "alarmStillActive": "Alarm stále aktívny",
        "reminderSensorOpen": "Pripomienka stále otvoreného senzora",
        "sensorAnomaly": "Anomália senzora",
        "rfBridgeSensorEvent": "Udalosť senzora RF Bridge",
        "rfBridgeWarning": "Upozornenie RF Bridge",
        "esphomePanelCommandResult": "Výsledok príkazu panela ESPHome",
        "vacationScheduleRun": "Spustenie plánu dovolenky",
        "alarmSchedulerRun": "Spustenie plánovača alarmu",
        "actionScheduleRun": "Spustenie plánu akcií",
        "alarmEscalation": "Eskalácia alarmu",
        "sosEscalation": "Eskalácia SOS",
        "duressEscalation": "Eskalácia nátlaku",
        "alarmTriggeredActionable": "Alarm spustený s akciami",
        "sosIncidentCreatedActionable": "Incident SOS vytvorený s akciami",
        "duressIncidentCreatedActionable": "Incident Nátlaku vytvorený s akciami",
        "notificationActionResult": "Výsledok akcie upozornenia",
        "alarmActionDisarmAccepted": "Odstrážanie alarmu prijaté",
        "alarmActionDisarmRejected": "Odstrážanie alarmu odmietnuté",
        "sosActionClearAccepted": "Uzavretie SOS prijaté",
        "sosActionClearRejected": "Uzavretie SOS odmietnuté",
        "sosActionAcknowledgeAccepted": "Potvrdenie SOS prijaté",
        "sosActionAcknowledgeRejected": "Potvrdenie SOS odmietnuté",
        "notificationActionExpired": "Akcia upozornenia vypršala",
        "notificationActionNoLongerApplies": "Akcia upozornenia už neplatí",
        "alarmStillTriggeredReminder": "Pripomienka stále spusteného alarmu",
        "alarmStillTriggeredReminderActionable": "Pripomienka stále spusteného alarmu s akciami",
        "sosStillActiveReminder": "Pripomienka stále aktívneho SOS",
        "sosStillActiveReminderActionable": "Pripomienka stále aktívneho SOS s akciami",
        "duressStillActiveReminder": "Pripomienka stále aktívneho nátlaku",
        "duressStillActiveReminderActionable": "Pripomienka stále aktívneho nátlaku s akciami",
        "entryDelayStarted": "Oneskorenie vstupu sa začalo",
        "entryDelayStartedActionable": "Oneskorenie vstupu sa začalo s akciami",
        "entryDelayActionDisarmAccepted": "Odstrážanie počas oneskorenia vstupu prijaté",
        "entryDelayActionDisarmRejected": "Odstrážanie počas oneskorenia vstupu odmietnuté",
        "phoneDepartureQuickArmPrompt": "Výzva Rýchleho zastrážiť pri odchode telefónu",
        "smartArmConfirmation": "Potvrdenie inteligentného zastráženia",
        "phoneDepartureArmSuccess": "Zastrážanie pri odchode telefónu úspešné",
        "phoneDepartureArmBlocked": "Zastrážanie pri odchode telefónu zablokované",
        "phoneDepartureArmFailed": "Zastrážanie pri odchode telefónu zlyhalo",
        "phoneDepartureArmSkipped": "Zastrážanie pri odchode telefónu preskočené",
        "armRequestAlreadyArmed": "Žiadosť o zastrážanie – už zastrážené",
        "sensorTamper": "Sabotáž senzora",
        "sensorOffline": "Senzor offline",
        "sensorBatteryLow": "Slabá batéria senzora",
        "alarmActionSilenceAccepted": "Umlčanie sirény prijaté",
        "alarmActionSilenceRejected": "Umlčanie sirény odmietnuté",
        "armedWithOpenSensors": "Zastrážené s otvorenými senzormi",
        "userAbsenceStarted": "Neprítomnosť sa začala",
        "userAbsenceEnded": "Neprítomnosť skončila",
        "tagUsed": "Použitý štítok"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Odošle sa, keď alarm prejde do stavu spustený.",
        "alarm_disarmed": "Odošle sa, keď sa alarm odstrážil.",
        "alarm_armed": "Odošle sa, keď sa alarm zastrážil.",
        "alarm_armed_home": "Odošle sa, keď sa zastrážil režim Doma.",
        "alarm_armed_away": "Odošle sa, keď sa zastrážil režim Preč.",
        "alarm_armed_night": "Odošle sa, keď sa zastrážil režim Noc.",
        "alarm_armed_vacation": "Odošle sa, keď sa zastrážil režim Dovolenka.",
        "alarm_armed_custom_bypass": "Odošle sa, keď sa zastrážil režim Vlastné vyradenie.",
        "alarm_pending": "Odošle sa počas oneskorenia vstupu alebo odchodu.",
        "entry_delay": "Odošle sa, keď sa začne oneskorenie vstupu.",
        "exit_delay": "Odošle sa, keď sa začne oneskorenie odchodu.",
        "invalid_pin": "Odošle sa, keď sa zadá neplatný PIN.",
        "failed_pin": "Odošle sa, keď pokus o PIN zlyhá.",
        "pin_lockout": "Odošle sa, keď je aktívny zámok PIN.",
        "locked_out": "Odošle sa, keď je systém zamknutý.",
        "sensor_alert": "Odošle sa, keď sa spustí pravidlo Upozornení senzorov.",
        "zone_alert": "Odošle sa, keď sa spustí pravidlo Upozornení zóny.",
        "sos_incident_created": "Odošle sa, keď sa vytvorí núdzový incident SOS.",
        "sos_incident_cleared": "Odošle sa, keď sa incident SOS uzavrie.",
        "duress_incident_created": "Odošle sa, keď sa použije PIN nátlaku alebo zdroj nátlaku.",
        "duress_incident_cleared": "Odošle sa, keď sa incident nátlaku uzavrie.",
        "sos_triggered": "Odošle sa, keď sa spustí SOS alebo nátlak.",
        "reminder_alarm_active": "Odošle sa, keď je alarm stále aktívny a sú zapnuté pripomienky.",
        "alarm_still_active": "Odošle sa, kým alarm zostáva aktívny.",
        "reminder_sensor_open": "Odošle sa, keď sledovaný senzor zostáva otvorený.",
        "sensor_anomaly": "Odošle sa, keď RUBISE nahlási anomáliu senzora.",
        "rf_bridge_sensor_event": "Odošle sa pre upozornenia na aktivitu senzorov RF Bridge.",
        "rf_bridge_warning": "Odošle sa pre upozornenia RF Bridge.",
        "esphome_panel_command_result": "Odošle sa, keď príkaz panela ESPHome nahlási výsledok.",
        "vacation_schedule_run": "Odošle sa, keď sa spustí plán dovolenky.",
        "alarm_scheduler_run": "Odošle sa, keď sa spustí plán alarmu.",
        "action_schedule_run": "Odošle sa, keď sa spustí plán akcií.",
        "alarm_escalation": "Odošle sa, keď sa spustí eskalácia alarmu po tom, čo alarm zostal spustený.",
        "sos_escalation": "Odošle sa, keď sa spustí eskalácia SOS po tom, čo incident zostal aktívny.",
        "duress_escalation": "Odošle sa, keď sa spustí eskalácia nátlaku po tom, čo incident nátlaku zostal aktívny.",
        "alarm_triggered_actionable": "Odošle sa, keď alarm prejde do stavu spustený a sú zapnuté tlačidlá akcií.",
        "sos_incident_created_actionable": "Odošle sa, keď sa vytvorí núdzový incident SOS a sú zapnuté tlačidlá akcií.",
        "duress_incident_created_actionable": "Odošle sa, keď sa vytvorí incident nátlaku a sú zapnuté tlačidlá akcií.",
        "notification_action_result": "Odošle sa po prijatí alebo odmietnutí akcie upozornenia.",
        "alarm_action_disarm_accepted": "Odošle sa konajúcemu zariadeniu, keď odstrážanie z upozornenia uspeje.",
        "alarm_action_disarm_rejected": "Odošle sa konajúcemu zariadeniu, keď je odstrážanie z upozornenia odmietnuté.",
        "sos_action_clear_accepted": "Odošle sa konajúcemu zariadeniu, keď uzavretie SOS uspeje.",
        "sos_action_clear_rejected": "Odošle sa konajúcemu zariadeniu, keď je uzavretie SOS odmietnuté.",
        "sos_action_acknowledge_accepted": "Odošle sa konajúcemu zariadeniu, keď potvrdenie SOS uspeje.",
        "sos_action_acknowledge_rejected": "Odošle sa konajúcemu zariadeniu, keď je potvrdenie SOS odmietnuté.",
        "notification_action_expired": "Odošle sa, keď vypršala akcia upozornenia bez PIN.",
        "notification_action_no_longer_applies": "Odošle sa, keď akcia upozornenia už nezodpovedá aktuálnemu stavu alarmu alebo incidentu.",
        "alarm_still_triggered_reminder": "Odošle sa, keď alarm zostáva spustený a sú zapnuté pripomienkové upozornenia.",
        "alarm_still_triggered_reminder_actionable": "Odošle sa, keď alarm zostáva spustený a pripomienkové upozornenia obsahujú tlačidlá akcií.",
        "sos_still_active_reminder": "Odošle sa, keď incident SOS zostáva aktívny a sú zapnuté pripomienkové upozornenia.",
        "sos_still_active_reminder_actionable": "Odošle sa, keď incident SOS zostáva aktívny a pripomienkové upozornenia obsahujú tlačidlá akcií.",
        "duress_still_active_reminder": "Odošle sa, keď incident nátlaku zostáva aktívny a sú zapnuté pripomienkové upozornenia.",
        "duress_still_active_reminder_actionable": "Odošle sa, keď incident nátlaku zostáva aktívny a pripomienkové upozornenia obsahujú tlačidlá akcií.",
        "entry_delay_started": "Odošle sa, keď chránený senzor začne oneskorenie vstupu skôr, než sa alarm úplne spustí.",
        "entry_delay_started_actionable": "Odošle sa, keď sa začne oneskorenie vstupu a sú zapnuté tlačidlá akcií.",
        "entry_delay_action_disarm_accepted": "Odošle sa konajúcemu zariadeniu, keď odstrážanie počas oneskorenia vstupu uspeje.",
        "entry_delay_action_disarm_rejected": "Odošle sa konajúcemu zariadeniu, keď je odstrážanie počas oneskorenia vstupu odmietnuté.",
        "phone_departure_quick_arm_prompt": "Odošle sa na nastavené zariadenie odchodu, keď profil žiada o schválenie Rýchleho zastrážiť.",
        "smart_arm_confirmation": "Odosiela sa telefónom, ktoré môžu zastrážiť, keď inteligentný spúšťač zastráženia vyžaduje potvrdenie.",
        "phone_departure_arm_success": "Odošle sa, keď žiadosť o zastrážanie pri odchode telefónu uspeje.",
        "phone_departure_arm_blocked": "Odošle sa, keď je žiadosť o zastrážanie pri odchode telefónu zablokovaná, napríklad keď je alarm už zastrážený.",
        "phone_departure_arm_failed": "Odošle sa, keď žiadosť o zastrážanie pri odchode telefónu neprejde bežným overením.",
        "phone_departure_arm_skipped": "Odošle sa, keď profil odchodu telefónu zámerne preskočí zastrážanie alebo výzvu.",
        "arm_request_already_armed": "Odošle sa, keď je žiadosť o zastrážanie odmietnutá, pretože alarm je už zastrážený.",
        "sensor_tamper": "Odošle sa, keď senzor MQTT nahlási sabotáž.",
        "sensor_battery_low": "Odošle sa, keď senzor MQTT nahlási slabú batériu.",
        "sensor_offline": "Odošle sa, keď senzor MQTT nahlási offline alebo prestane posielať správy dlhšie než jeho čas dohľadu.",
        "alarm_action_silence_accepted": "Odošle sa konajúcemu zariadeniu, keď umlčanie sirény z upozornenia uspeje.",
        "alarm_action_silence_rejected": "Odošle sa konajúcemu zariadeniu, keď umlčanie sirény z upozornenia zlyhá.",
        "armed_with_open_sensors": "Odošle sa, keď sa alarm zastrážil, kým sú dvere, okno alebo kontakt stále otvorené.",
        "user_absence_started": "Odošle sa vlastným telefónom neprítomnej osoby, keď sa jej neprítomnosť začne alebo sa zmení čas jej konca. Zástupný symbol textu „do“ vypisuje „do“ a čas konca, alebo „kým vašu neprítomnosť niekto neukončí“.",
        "user_absence_ended": "Odošle sa vlastným telefónom osoby, keď jej neprítomnosť skončí alebo vyprší.",
        "tag_used": "Odosiela sa správcom, keď niekto použije štítok, pri ktorom je to zapnuté."
      },
      "actionable": {
        "title": "Interaktívne",
        "description": "Pridajte voliteľné tlačidlá mobilných upozornení pre udalosti alarmu a SOS/Nátlak. Existujúce upozornenia zostávajú nezmenené, kým je to vypnuté.",
        "defaultOff": "Predvolene vypnuté. Zapnite to iba pre dôveryhodné zariadenia s mobilnou aplikáciou. Akcie chránené PIN zostávajú platné a pri klepnutí sa kontrolujú voči aktuálnemu stavu alarmu alebo SOS.",
        "enable": "Zapnúť interaktívne upozornenia",
        "enableHelp": "Umožňuje RUBISE pripájať zabezpečené tlačidlá akcií k vybraným mobilným upozorneniam.",
        "openUri": "Otvoriť URI RUBISE",
        "openUriHelp": "URI používané akciou Otvoriť RUBISE, napríklad /lovelace alebo cesta dashboardu.",
        "openRubise": "Zobraziť akciu Otvoriť RUBISE",
        "requireUnlock": "Vyžadovať odomknutie zariadenia, ak je to podporované",
        "expiration": "Maximálny vek akcie (sekundy)",
        "expirationHelp": "Použite 0 pre bez časového limitu, alebo 60 až 604800 sekúnd. Tlačidlo zostáva jednorazové a funguje, iba kým platí ten istý incident, stav alarmu, priradenie zariadenia a oprávnenie používateľa.",
        "display": {
          "title": "Zobrazenie interaktívnych upozornení",
          "description": "Určuje, ako sa interaktívne upozornenia alarmu a SOS zobrazujú na mobilných zariadeniach. Režimy nahrádzania ovplyvňujú iba viditeľné upozornenie; neodvolávajú staršie akcie chránené PIN.",
          "mode": "Režim zobrazenia interaktívnych upozornení",
          "compatibility": "Režim kompatibility",
          "compatibilityDescription": "Ponechať súčasné správanie upozornení. Najlepšia kompatibilita a predvolené pre existujúce systémy.",
          "replace_per_incident": "Nahradiť pre každý incident",
          "replace_per_incidentDescription": "Použiť jedno viditeľné interaktívne upozornenie na každý incident alarmu alebo SOS. Aktualizácie oneskorenia vstupu, spustenia, pripomienky a eskalácie nahradia predchádzajúce upozornenie incidentu v podporovaných mobilných aplikáciách.",
          "clear_then_replace": "Najprv vymazať, potom nahradiť",
          "clear_then_replaceDescription": "Pred odoslaním aktualizovaného upozornenia vymazať predchádzajúce viditeľné upozornenie incidentu. Použite iba vtedy, ak Nahradiť pre každý incident nie je na vašom zariadení Android spoľahlivé.",
          "warning": "Toto ovplyvňuje iba zobrazenie upozornení. Akcie chránené PIN zo starších upozornení stále vyžadujú platný PIN a vyhodnocujú sa voči aktuálnemu stavu alarmu alebo SOS."
        },
        "alarm": {
          "title": "Akcie pri spustenom alarme",
          "description": "Pridáva bezpečné akcie k upozorneniam na spustený alarm. Odstrážanie vždy žiada PIN a prechádza bežným reťazcom alarmu.",
          "enable": "Zapnúť akcie alarmu",
          "enableHelp": "Pripojiť akcie k upozorneniam na spustený alarm.",
          "disarmWithPin": "Zobraziť Odstrážiť s PIN",
          "pinSafety": "Odstrážanie z upozornenia nikdy neobchádza overenie PIN ani zámok. Akcie chránené PIN zostávajú použiteľné zo starších upozornení, ale vždy sa vykonajú voči aktuálnemu stavu alarmu.",
          "reminderActions": "Zobraziť akcie pri pripomienkach alarmu",
          "silenceSiren": "Umlčať sirénu (alarm zostane spustený; každý panel RUBISE stíchne a automatizácie dostanú udalosť)",
          "falseAlarm": "Označiť ako falošný poplach (odstráži a zaznamená incident ako falošný poplach)"
        },
        "sos": {
          "title": "Akcie SOS / Nátlak",
          "description": "Pridáva akcie potvrdiť, uzavrieť a otvoriť k upozorneniam SOS/Nátlak. Uzavretie zostáva chránené nastavenou politikou.",
          "enable": "Zapnúť akcie SOS / Nátlak",
          "enableHelp": "Pripojiť akcie k upozorneniam na incidenty SOS/Nátlak.",
          "acknowledge": "Zobraziť akciu Potvrdiť",
          "acknowledgePolicy": "Pravidlo potvrdenia",
          "acknowledgePolicyHelp": "Vyberte, či potvrdenie z upozornenia vyžaduje PIN správcu.",
          "clear": "Zobraziť akciu Uzavrieť",
          "clearPolicy": "Pravidlo uzavretia",
          "clearPolicyHelp": "Vyberte, ako smie upozornenie uzavrieť aktívny incident.",
          "trustedDevices": "Dôveryhodné zariadenia na uzavretie",
          "trustedDevicesHelp": "Bez PIN správcu môžu uzavrieť iba vybrané mobilné zariadenia. Používajte to striedmo.",
          "noMobileDevices": "Nie sú nastavené žiadne zariadenia na upozornenia z mobilnej aplikácie.",
          "safety": "Tichý nátlak zostáva pokojný na bežných plochách. Akcie SOS s PIN správcu zostávajú trvalé a vzťahujú sa na aktuálny incident; dôveryhodné akcie bez PIN zostávajú viazané na pôvodný incident.",
          "reminderActions": "Zobraziť akcie pri pripomienkach SOS / Nátlak"
        },
        "policies": {
          "no_pin": "Bez PIN",
          "admin_pin": "Vyžaduje sa PIN správcu",
          "trusted_device_no_pin": "Dôveryhodné zariadenie, bez PIN",
          "disabled": "Vypnuté"
        },
        "confirmations": {
          "title": "Potvrdenia výsledku akcie",
          "description": "Po spracovaní akcie upozornenia môže RUBISE poslať potvrdenie späť zariadeniu, ktoré na ňu klepol, bez záruky doručenia.",
          "enable": "Zapnúť potvrdenia výsledku akcie",
          "enableHelp": "Potvrdenia sa posielajú iba konajúcemu zariadeniu a nikdy neobsahujú odoslaný text PIN.",
          "accepted": "Posielať potvrdenia o prijatí",
          "rejected": "Posielať potvrdenia o odmietnutí",
          "expired": "Posielať potvrdenia o vypršaní alebo už neplatnosti",
          "silentDuressStyle": "Štýl potvrdenia pri tichom nátlaku",
          "silentDuressStyleHelp": "Vyberte, aké podrobnosti poslať, keď akcia pri tichom nátlaku uspeje.",
          "bestEffort": "Doručenie potvrdenia je bez záruky. Nikdy nezruší dokončenú akciu, ak potvrdzujúce upozornenie zlyhá.",
          "styles": {
            "none": "Bez potvrdenia",
            "generic": "Všeobecné potvrdenie",
            "full": "Úplné núdzové podrobnosti"
          }
        },
        "entryDelay": {
          "title": "Akcie počas oneskorenia vstupu",
          "description": "Pridáva bezpečné akcie k varovaniam oneskorenia vstupu pred alarmom. Tie sa odosielajú skôr, než sa alarm úplne spustí.",
          "enable": "Zapnúť akcie oneskorenia vstupu",
          "enableHelp": "Pripojiť akcie k upozorneniam varovania oneskorenia vstupu.",
          "disarmWithPin": "Zobraziť Odstrážiť s PIN",
          "pinSafety": "Odstrážanie počas oneskorenia vstupu vždy žiada PIN a používa bežný reťazec alarmu. Staršie akcie PIN sa prijmú, iba keď to súčasný stav a overenie PIN dovolia."
        },
        "secureDevice": {
          "unassigned": "Nepriradené",
          "profiles": {
            "personal": "Osobný",
            "notification_only": "Iba upozornenia",
            "shared_alarm_interface": "Alarmový panel"
          },
          "policies": {
            "secure_device": "Zabezpečené schválenie zariadením",
            "secure_device_with_pin_fallback": "Zabezpečené zariadenie s náhradou PIN",
            "rubise_pin": "PIN RUBISE"
          },
          "notConfigured": "PIN alebo iba upozornenia",
          "openCredentialManager": "Spravovať priradenia zariadení",
          "configured": "Zabezpečené schválenie nastavené",
          "title": "Autorizácia chránených akcií",
          "globalPolicy": "Globálne pravidlo chránených akcií",
          "policyHelp": {
            "rubise_pin": "Ponechať existujúci vložený postup PIN RUBISE.",
            "secure_device": "Ponúknuť iba jednorazové tlačidlo zabezpečeného schválenia pripraveným priradeným osobným zariadeniam.",
            "secure_device_with_pin_fallback": "Uprednostniť zabezpečené schválenie zariadením; keď schopnosť alebo pripravenosť nie je dostupná, vygenerovať existujúci postup PIN."
          },
          "sosUnchanged": "Potvrdenie a uzavretie SOS naďalej používajú existujúcu politiku PIN alebo výslovne dôveryhodného zariadenia.",
          "description": "Vyberte celosystémové predvolené nastavenie pre akcie alarmu. Priradenie zariadení, profil používania, schopnosti a prepísania jednotlivých akcií sa spravujú v Správe prístupových údajov."
        }
      },
      "rulesPanel": {
        "title": "Pravidlá upozornení",
        "description": "Vyberte, kto dostane udalosti alarmu, SOS, senzorov a systémových upozornení. Nastavte opakované pripomienky pre nevyriešené udalosti.",
        "eventRouting": "Smerovanie udalostí",
        "repeatPolicies": "Pravidlá opakovania / pripomienok",
        "reminderPolicy": "Pravidlo pripomienok pri stále spustenom alarme",
        "reminderPolicyDescription": "Posielajte následné upozornenia, keď je stav alarmu alebo SOS stále nevyriešený.",
        "remindersAreFollowUps": "Pripomienky nie sú nové udalosti alarmu. Sú to následné upozornenia pre nevyriešené stavy alarmu alebo SOS.",
        "diagnostics": "Diagnostika pravidiel",
        "diagnosticsDescription": "Rýchle počty pre aktuálnu konfiguráciu smerovania.",
        "routingCount": "Trás udalostí: {count}",
        "enabledDevicesCount": "Zapnutých zariadení: {count}",
        "followsRule": "Sleduje „{rule}“, kým to nezmeníte.",
        "phoneChoices": "Na telefónoch ľudí",
        "safetyLocked": "Bezpečnostné upozornenie: vždy zapnuté. Telefón môže zastaviť iba všetky upozornenia.",
        "alwaysOn": "Vždy zapnuté (ľudia to nemôžu vypnúť)",
        "whoCanTurnOn": "Kto iný to môže zapnúť",
        "optIn": {
          "anyone": "Ktokoľvek",
          "admins": "Iba správcovia",
          "none": "Nikto"
        },
        "ringThrough": "Upozorniť aj cez Tichý režim a Nerušiť",
        "ringThroughHelp": "Prekoná Tichý režim a Nerušiť na telefóne. Každý telefón RUBISE stále sleduje vlastné nastavenie: vibrovanie zostane vibrovaním."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Pripomienka aktivity pri stále spustenom alarme",
          "description": "Po pauze posielajte pripomienku, kým alarm zostáva spustený."
        },
        "activityGateDescription": "Režim podmienený aktivitou čaká po pauze na novú aktivitu senzora. Režim časovača posiela, keď pauza uplynie a alarm zostáva spustený. Na upozornenie ďalších cieľov alebo spustenie automatizácií použite Eskaláciu.",
        "requireNewSensorEvent": "Vyžadovať novú aktivitu senzora",
        "requireNewSensorEventDescription": "Keď je zapnuté, pripomienky sa posielajú až po novej aktivite senzora po pauze. Vypnite to, aby sa posielali časovačové pripomienky, kým alarm zostáva spustený.",
        "useWatchdogDelay": "Použiť časový limit spustenia ako pauzu",
        "useWatchdogDelayDescription": "Použiť časový limit spustenia zastráženého režimu ako pauzu pripomienky aktivity.",
        "customDelay": "Pauza pripomienky aktivity",
        "customDelayDescription": "Nová aktivita senzora musí nastať po uplynutí tohto času od spustenia alarmu alebo od predchádzajúcej pripomienky aktivity.",
        "actionableReminder": "Interaktívne pripomienky",
        "actionableReminderDescription": "Keď sú zapnuté interaktívne upozornenia, pripomienky môžu obsahovať podporované akcie. Samotná pripomienka zostáva riadená touto kartou.",
        "actionableReminderActive": "Pripomienkové upozornenia budú pri odoslaní na podporované mobilné zariadenia obsahovať nové tlačidlá akcií."
      },
      "individualDevices": "Jednotlivé zariadenia",
      "history": {
        "title": "História",
        "heading": "História upozornení",
        "description": "Nedávne pokusy o doručenie upozornení z RUBISE Home Alarm. Záznamy sa uchovávajú najviac 7 dní a čistia sa automaticky.",
        "retention": "Uchovávanie",
        "retentionDays": "Dní: {days}",
        "retentionHelp": "História upozornení je krátkodobá história na riešenie problémov s doručovaním, nie trvalé úložisko incidentov.",
        "storeMessagePreview": "Ukladať v histórii náhľad správy upozornenia",
        "storeMessagePreviewWarning": "Náhľady správ môžu obsahovať informácie o alarme a domácnosti. Nechajte to vypnuté, pokiaľ nepotrebujete riešiť problémy s doručovaním.",
        "retry": "Skúsiť znova",
        "clearHistory": "Vymazať históriu upozornení",
        "clearHistoryConfirm": "Vymazať históriu upozornení? História alarmu, história SOS, incidenty a nastavenia upozornení zostanú nedotknuté.",
        "clearHistoryDone": "História upozornení vymazaná.",
        "clearHistoryFailed": "Históriu upozornení sa nepodarilo vymazať.",
        "settingsSaved": "Nastavenia histórie upozornení uložené.",
        "settingsFailed": "Nastavenia histórie upozornení sa nepodarilo uložiť.",
        "last24Hours": "Posledných 24 hodín",
        "last2Days": "Posledné 2 dni",
        "last3Days": "Posledné 3 dni",
        "last7Days": "Posledných 7 dní",
        "customRange": "Vlastný rozsah",
        "timeRange": "Časové rozpätie",
        "destinationDevice": "Cieľové zariadenie",
        "destinationGroup": "Cieľová skupina",
        "result": "Výsledok",
        "categoryFilter": "Kategória",
        "allDevices": "Všetky zariadenia",
        "allGroups": "Všetky skupiny",
        "allResults": "Všetky výsledky",
        "allCategories": "Všetky kategórie",
        "clearFilters": "Vymazať filtre",
        "loadMore": "Načítať viac",
        "noRecords": "V tomto časovom rozpätí nie sú žiadne pokusy o upozornenie. Odošlite testovacie upozornenie alebo počkajte na ďalšiu udalosť RUBISE.",
        "noMatches": "Týmto filtrom nezodpovedajú žiadne upozornenia.",
        "historyUnavailable": "História upozornení je dočasne nedostupná. RUBISE môže upozornenia stále bežne odosielať.",
        "unknownDestination": "Neznáme miesto určenia",
        "viaGroup": "cez {group}",
        "viewDetails": "Zobraziť",
        "directDevice": "Priame zariadenie",
        "defaultSeverity": "Predvolené zariadenia",
        "detailTitle": "Upozornenie {status}",
        "messagePreview": "Náhľad správy",
        "column": {
          "time": "Čas",
          "result": "Výsledok",
          "destination": "Cieľ",
          "reason": "Dôvod",
          "category": "Kategória",
          "delivery": "Doručenie",
          "details": "Podrobnosti"
        },
        "status": {
          "accepted": "Prijaté",
          "failed": "Zlyhalo",
          "skipped": "Preskočené",
          "pending": "Čaká",
          "interrupted": "Prerušené"
        },
        "resultHelp": {
          "accepted": "Home Assistant prijal žiadosť služby upozornení.",
          "failed": "RUBISE nemohol úspešne odoslať žiadosť o upozornenie.",
          "skipped": "RUBISE toto upozornenie zámerne neodoslal.",
          "pending": "Žiadosť o upozornenie zatiaľ nedosiahla konečný výsledok.",
          "interrupted": "RUBISE sa reštartoval alebo znova načítal, kým nebol známy konečný výsledok."
        },
        "category": {
          "alarm_lifecycle": "Životný cyklus alarmu",
          "actionable_alarm": "Interaktívny alarm",
          "sos_duress": "SOS / Nátlak",
          "sensor_alerts": "Upozornenia senzorov",
          "temporary_access": "Dočasný prístup",
          "phone_departure": "Zastrážanie pri odchode telefónu",
          "system": "Systém",
          "test": "Test"
        },
        "detail": {
          "result": "Výsledok",
          "time": "Čas",
          "destination": "Cieľ",
          "originalRoute": "Pôvodná trasa",
          "category": "Kategória",
          "reason": "Dôvod",
          "severity": "Závažnosť",
          "deliveryBehavior": "Správanie doručovania",
          "language": "Jazyk",
          "actionable": "Interaktívne",
          "availableActions": "Dostupné akcie",
          "sourceEvent": "Zdrojová udalosť",
          "failureReason": "Dôvod zlyhania",
          "messagePreview": "Náhľad správy",
          "sendAttemptedAt": "Pokus o odoslanie",
          "haAcceptedAt": "Home Assistant prijal",
          "deviceDelivery": "Potvrdenie doručenia zariadením",
          "receipt": "Potvrdenie Companion",
          "interaction": "Interakcia",
          "deliveryResolutionSource": "Určené z",
          "messageEditorScope": "Rozsah Editora správ",
          "effectiveNotificationMode": "Účinný režim zariadenia",
          "alarmMode": "Snímok zastráženého režimu",
          "modeNotificationSeverity": "Závažnosť upozornenia režimu",
          "requestedDeliveryBehavior": "Požadované správanie doručovania",
          "effectiveDeliveryBehavior": "Účinné správanie doručovania",
          "authorizationMethod": "Spôsob autorizácie",
          "assignedUser": "Priradený používateľ",
          "authorizationResult": "Výsledok autorizácie",
          "authorizationReason": "Dôvod autorizácie"
        },
        "reason": {
          "alarmTriggered": "Alarm spustil {sensor_name}",
          "entryDelay": "Oneskorenie vstupu sa začalo pre {sensor_name}",
          "stillTriggeredActivity": "Alarm je spustený už {minutes} min",
          "alarmEscalation": "Eskalácia nevyriešeného spusteného alarmu",
          "sos": "Upozornenie na incident SOS / Nátlak",
          "sensorAlert": "Pravidlo Upozornení senzorov {rule_name}",
          "temporaryAccess": "Upozornenie na dočasný prístup pre {user_name}",
          "locationAutoArm": "Upozornenie na zastrážanie pri odchode telefónu pre {profile_name}",
          "test": "Testovacie upozornenie",
          "system": "Systémové upozornenie"
        },
        "sentAt": "Odoslané do Home Assistant o {time}",
        "acceptedAt": "Home Assistant prijal o {time}",
        "notSent": "Neodoslané",
        "notAccepted": "Zatiaľ neprijaté",
        "deviceDelivery": {
          "not_available": "Pre tento cieľ nie je dostupné žiadne potvrdenie doručenia zariadením. Home Assistant žiadosť prijal, ale RUBISE nemôže dokázať, že telefón upozornenie zobrazil.",
          "not_confirmed": "Zariadením nepotvrdené.",
          "confirmed": "Potvrdené zariadením.",
          "failed": "Doručenie zariadením zlyhalo."
        },
        "receiptThreshold": "Časový limit potvrdenia (minúty)",
        "receiptThresholdHelp": "Po tomto čase sa prijaté mobilné upozornenie bez potvrdenia Companion zobrazí ako bez zaznamenaného potvrdenia. Povolený rozsah: 5–60 minút.",
        "receiptUntil": "čaká do {time}",
        "receiptState": {
          "not_requested": "Potvrdenie nebolo požadované.",
          "awaiting_receipt": "Čaká sa na potvrdenie Companion.",
          "receipt_confirmed": "Potvrdenie Companion potvrdené.",
          "receipt_confirmed_late": "Potvrdenie Companion potvrdené po uplynutí časového limitu.",
          "receipt_event_unmatched": "Udalosť potvrdenia Companion videná, ale nezhodovala sa.",
          "no_receipt_observed": "Nebolo zaznamenané žiadne potvrdenie Companion.",
          "unsupported": "Sledovanie potvrdení nie je pre tento cieľ podporované."
        },
        "receiptMatch": {
          "device_alias": "zhoda podľa zariadenia",
          "no_device_id": "zhoda bez ID zariadenia",
          "token_only": "zhoda podľa tokenu potvrdenia",
          "fallback_correlation": "zhoda podľa metadát upozornenia",
          "fallback_content": "zhoda podľa obsahu upozornenia",
          "fallback_message": "zhoda podľa správy upozornenia"
        },
        "receiptDiagnosticsTitle": "Nedávna udalosť potvrdenia Companion sa nepodarilo priradiť.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefón vysielal udalosť potvrdenia, ale RUBISE ju nevedel priradiť k jednému záznamu upozornenia.",
          "unmatched_cleared_event": "Telefón vysielal udalosť vymazania, ale RUBISE ju nevedel priradiť k jednému záznamu upozornenia.",
          "ambiguous_tokenless_receipt": "Udalosť potvrdenia neobsahovala token doručenia a zodpovedala viac než jednému čakajúcemu upozorneniu.",
          "receipt_not_requested": "Udalosť zodpovedala upozorneniu, ktoré nevyžadovalo potvrdenie Companion."
        },
        "interactionState": {
          "none": "Nepoužitá žiadna akcia upozornenia.",
          "action_used": "Akcia upozornenia použitá.",
          "notification_cleared": "Upozornenie vymazané."
        },
        "deliveryBehavior": {
          "device_default": "Predvolené zariadenia",
          "info": "Informácia",
          "warning": "Varovanie",
          "critical": "Kritická",
          "emergency": "Núdzová",
          "rule_severity": "Závažnosť pravidla"
        },
        "notificationMode": {
          "silent": "Tichý",
          "vibrate": "Vibrovať",
          "sound": "Zvuk"
        },
        "messageEditorScope": {
          "device": "Zariadenie",
          "language": "Jazyk",
          "event": "Udalosť"
        },
        "resolutionSource": {
          "device_default": "Predvolené zariadenia na upozornenia",
          "message_editor_rule_severity": "Závažnosť pravidla v Editore správ",
          "fallback_device_default": "Bezpečná náhrada predvolenými hodnotami zariadenia",
          "message_editor_event": "Prepísanie udalosti v Editore správ",
          "message_editor_device": "Prepísanie zariadenia v Editore správ",
          "message_editor_language": "Prepísanie jazyka v Editore správ",
          "arm_mode": "Snímok incidentu zastráženého režimu",
          "message_editor_device_default": "Výslovné predvolené zariadenia v Editore správ",
          "arm_mode_device_default": "Politika predvolených hodnôt zariadenia zastráženého režimu"
        },
        "authorizationResults": {
          "accepted": "Prijaté",
          "rejected": "Odmietnuté"
        },
        "authorizationMethods": {
          "secure_device": "Zabezpečené schválenie zariadením",
          "trusted_device": "Výslovne dôveryhodné zariadenie",
          "rubise_pin": "PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Typ cieľa",
        "targetTypes": {
          "generic": "Cieľ upozornení",
          "mobileApp": "Mobilná aplikácia",
          "eventOutput": "Výstup udalosti",
          "notifyEntity": "Entita notify",
          "html5Push": "Push upozornenia prehliadača (HTML5)",
          "legacyNotifyService": "Staršia služba notify"
        },
        "outputMode": "Režim výstupu",
        "payloadPreset": "Predvoľba dát",
        "payloadProfile": "Profil dát",
        "addEventOutput": "Pridať výstup udalosti",
        "capabilityCount": "Schopností: {{count}}",
        "capabilityCount_one": "Schopnosť: {{count}}",
        "capabilityCount_few": "Schopnosti: {{count}}",
        "capabilitiesTitle": "Schopnosti prenosu",
        "addTarget": "Pridať cieľ upozornení",
        "eventOutputSummary": "Spustí udalosť Home Assistant bezpečnú z hľadiska súkromia v režime {{mode}} s predvoľbou dát {{preset}}.",
        "capabilitiesHelp": "Nastavenia sú obmedzené na funkcie, ktoré tento cieľ vie reprezentovať. Nepodporované ovládanie mobilného zvuku, kritickej hlasitosti a akcií sa nepoužije.",
        "eventOutputPrivacy": "Výstupy udalostí vystavujú ohraničenú obálku bezpečnú z hľadiska súkromia. Nikdy nezahŕňajú PIN kódy, tokeny akcií, prístupové údaje ani surovú konfiguráciu služby upozornení."
      },
      "targets": {
        "status": {
          "ready": "Pripravené",
          "disabled": "Vypnuté",
          "needs_attention": "Vyžaduje pozornosť"
        },
        "rubiseApp": "Aplikácia RUBISE",
        "assignedUser": "Priradené používateľovi {{user}}",
        "companionApp": "Aplikácia Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entita Home Assistant",
          "manual": "Ručne",
          "keypad": "Klávesnica",
          "card_gesture": "Gesto karty",
          "esphome_panel": "Panel ESPHome",
          "pin": "PIN",
          "service": "Služba",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Inteligentná karta alarmu",
          "esphome": "ESPHome",
          "manual_test": "Test konfiguračného panela"
        },
        "results": {
          "success": "Úspech",
          "failure": "Zlyhanie",
          "failed": "Zlyhalo",
          "error": "Chyba",
          "accepted": "Prijaté",
          "rejected": "Odmietnuté",
          "expired": "Vypršalo",
          "cancelled": "Zrušené",
          "canceled": "Zrušené",
          "no_longer_applies": "Už neplatí",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Neplatný PIN",
          "pin_required": "Vyžaduje sa PIN",
          "code_required": "Vyžaduje sa kód",
          "locked_out": "Zamknuté",
          "lockout": "Zamknuté",
          "permission_denied": "Povolenie zamietnuté",
          "not_allowed": "Nepovolené",
          "already_disarmed": "Už odstrážené",
          "already_armed": "Už zastrážené",
          "backend_error": "Chyba backendu",
          "ha_unavailable": "Home Assistant nedostupný",
          "open_sensors": "Otvorené senzory",
          "location_fix_unconfirmed": "Polohu sa nepodarilo potvrdiť"
        },
        "incident_types": {
          "duress": "Nátlak",
          "emergency": "Núdza",
          "sos_incident": "Incident SOS",
          "duress_incident": "Incident nátlaku",
          "alarm_notification": "Upozornenie alarmu",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Most MQTT",
      "description": "Premostite stav RUBISE Home Alarm, udalosti, príkazy a voliteľné udalosti senzorov cez MQTT v Home Assistant.",
      "general": {
        "enable": "Zapnúť most MQTT",
        "status": "Stav MQTT",
        "baseTopic": "Základný topic",
        "baseTopicHelp": "Používa sa ako predvolená predpona topicu. Existujúce vlastné topicy sa neprepíšu.",
        "qos": "QoS",
        "qosHelp": "Kvalita služby MQTT: 0, 1 alebo 2."
      },
      "publishing": {
        "title": "Publikovanie",
        "availability": "Publikovať dostupnosť",
        "availabilityTopic": "Topic dostupnosti",
        "state": "Publikovať stav",
        "stateTopic": "Topic stavu",
        "status": "Publikovať bohatý stav",
        "statusTopic": "Topic stavu (status)",
        "events": "Publikovať udalosti",
        "eventTopic": "Topic udalostí",
        "sensorActivity": "Publikovať aktivitu senzorov",
        "sensorActivityHelp": "Publikuje normalizovanú aktivitu senzorov iba keď je zapnuté.",
        "retainState": "Uchovávať stav (retain)",
        "retainStateHelp": "Uchováva najnovší jednoduchý stav alarmu pre nových odberateľov.",
        "retainStatus": "Uchovávať status (retain)",
        "retainStatusHelp": "Uchováva najnovší bohatý JSON stavu pre nových odberateľov.",
        "retainEvents": "Uchovávať udalosti (retain)"
      },
      "commands": {
        "title": "Príkazy",
        "enable": "Zapnúť topic príkazov",
        "enableHelp": "Umožňuje, aby údaje MQTT žiadali akcie zastrážiť/odstrážiť/stav cez existujúce overenie PIN.",
        "commandTopic": "Topic príkazov",
        "requireCode": "Vyžadovať PIN pre príkazy",
        "requireCodeHelp": "Odporúčané. PIN kódy sa nikdy nezaznamenávajú ani nepublikujú.",
        "allowArmWithoutCode": "Povoliť zastrážanie bez PIN",
        "allowArmWithoutCodeHelp": "Platí iba vtedy, keď je požiadavka na PIN vypnutá.",
        "allowDisarmWithoutCode": "Povoliť odstrážanie bez PIN",
        "allowDisarmWithoutCodeHelp": "Dôrazne sa neodporúča, pokiaľ nie sú váš broker a sieť plne dôveryhodné.",
        "publishResults": "Publikovať výsledky príkazov",
        "publishResultsHelp": "Publikuje výsledky prijaté/zamietnuté bez odhalenia hodnôt PIN.",
        "commandResultTopic": "Topic výsledku príkazu",
        "allowedSources": "Povolené zdroje",
        "allowedSourcesHelp": "Názvy zdrojov oddelené čiarkami. Nechajte prázdne, aby sa povolil ľubovoľný zdroj."
      },
      "sensors": {
        "title": "Senzory MQTT",
        "enableGeneric": "Zapnúť všeobecný topic udalostí senzorov",
        "enableGenericHelp": "Prijíma normalizované udalosti senzorov v JSON na nastavenom topicu.",
        "sensorEventTopic": "Topic udalostí senzorov",
        "allowUnknown": "Povoliť neznáme senzory",
        "allowUnknownHelp": "Neznáme senzory MQTT môžu zaznamenávať aktivitu iba vtedy, keď je toto zapnuté alebo je zapnuté automatické povýšenie.",
        "autoPromote": "Automaticky povýšiť neznáme senzory",
        "autoPromoteHelp": "Vytvorí záznamy Správcu senzorov pre nové ID senzorov MQTT.",
        "ignoreRetained": "Ignorovať retained udalosti senzorov",
        "ignoreRetainedHelp": "Odporúčané. Retained správy senzorov MQTT by zvyčajne nemali spúšťať alarmy.",
        "enableBindings": "Zapnúť väzby senzorov MQTT",
        "enableBindingsHelp": "Odoberať väzby topicov stavu MQTT Správcu senzorov pre spravované senzory."
      },
      "discovery": {
        "title": "Objavovanie / Pokročilé",
        "enable": "Zapnúť objavovanie MQTT",
        "enableHelp": "Publikujte voliteľné konfigurácie objavovania MQTT pre externých spotrebiteľov alebo sekundárne inštancie Home Assistant.",
        "prefix": "Predpona objavovania",
        "publishAlarmPanel": "Publikovať objavovanie alarmového panela",
        "publishBinarySensors": "Publikovať objavovanie známych binary senzorov",
        "managedSensorSources": "Zdroje spravovaných senzorov",
        "managedSensorSourcesHelp": "Objavovanie MQTT sprístupňuje spravované senzory RUBISE Home Alarm vrátane RF Bridge, MQTT, ESPHome, viazaných na entitu HA a ručne pridaných senzorov.",
        "sourceMqtt": "Senzory MQTT",
        "sourceRfBridge": "Senzory RF Bridge",
        "sourceEsphome": "Senzory ESPHome",
        "sourceHaEntity": "Senzory viazané na entitu HA",
        "sourceManual": "Vlastné / ručné senzory",
        "warning": "Objavovanie MQTT je určené pre externých spotrebiteľov MQTT alebo sekundárne inštancie Home Assistant. Ak je zapnuté v tej istej inštancii Home Assistant, môže vytvoriť duplicitné entity.",
        "publishSensorActivity": "Publikovať topicy stavu pre jednotlivé senzory",
        "publishSensorActivityHelp": "Potrebné, aby binary senzory objavovania MQTT dostávali aktualizácie stavu ON/OFF.",
        "retainDiscovery": "Uchovávať konfigurácie objavovania (retain)",
        "retainDiscoveryHelp": "Odporúčané, aby si externí spotrebitelia zachovali konfiguráciu objavovania aj po opätovnom pripojení.",
        "alarmPanelUnavailable": "Objavovanie alarmu nie je dostupné, kým spracovanie príkazov stále vyžaduje bezpečné správanie s ohľadom na PIN. Bezpečným sa stane až vtedy, keď sú zapnuté príkazy MQTT a zastrážanie aj odstrážanie sú výslovne povolené bez PIN.",
        "statusWarning": "Upozornenie objavovania: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Objavovanie alarmového panela bolo preskočené ({{value}}).",
          "binary_sensor_state_topics_disabled": "Objavovanie senzorov je zapnuté, ale topicy stavu pre jednotlivé senzory sú vypnuté, takže objavené senzory sa nebudú aktualizovať.",
          "skipped_rf_bridge_duplicates": "Senzory RF Bridge preskočené, aby sa predišlo duplicitným entitám: {{value}}.",
          "stale_discovery_clear_failed": "Staré konfigurácie objavovania sa nepodarilo vymazať.",
          "discovery_publish_failed": "Konfigurácie objavovania, ktoré sa nepodarilo publikovať: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testovacie publikovanie",
        "reload": "Znova načítať most MQTT",
        "publishDiscovery": "Publikovať objavovanie teraz",
        "clearDiscovery": "Vymazať konfigurácie objavovania"
      },
      "warnings": {
        "security": "Príkazy MQTT môžu ovládať alarm. Topicy príkazov zapnite iba na dôveryhodnom brokeri a sieti.",
        "commands": "Príkazy odstrážania by mali vyžadovať PIN. Nikdy nepublikujte retained príkazové správy.",
        "retainedEvents": "Retained udalosti môžu mýliť odberateľov. Nechajte to vypnuté, pokiaľ neviete, že to potrebujete."
      },
      "status": {
        "available": "dostupné",
        "unavailable": "MQTT nedostupné",
        "disabled": "vypnuté",
        "subscriptions": "Aktívnych odberov: {{count}}",
        "subscriptions_one": "Aktívny odber: {{count}}",
        "subscriptions_few": "Aktívne odbery: {{count}}",
        "lastError": "Posledná chyba: {{error}}"
      },
      "errors": {
        "reloadFailed": "Opätovné načítanie mosta MQTT zlyhalo.",
        "testPublishFailed": "Testovacie publikovanie MQTT zlyhalo.",
        "discoveryPublishFailed": "Publikovanie objavovania MQTT zlyhalo.",
        "discoveryClearFailed": "Vymazanie objavovania MQTT zlyhalo."
      },
      "tagReaders": {
        "help": "Čítačky štítkov MQTT prijímajú skeny z nastavených topicov MQTT. Čítačka najprv určí používateľa; každá akcia alarmu stále používa bežný reťazec alarmu RUBISE.",
        "safety": "Neznáme čítačky a neznáme prístupové údaje sa ignorujú. Retained správy skenov MQTT sa odmietajú a nepočítajú sa ako neúspešné pokusy o PIN.",
        "saved": "Čítačka štítkov MQTT uložená.",
        "deleted": "Čítačka štítkov MQTT odstránená.",
        "saveFailed": "Čítačku štítkov MQTT sa nepodarilo uložiť.",
        "deleteFailed": "Čítačku štítkov MQTT sa nepodarilo odstrániť.",
        "noTopic": "Žiadny nastavený topic",
        "lastScan": "Posledný sken: {{time}}",
        "name": "Názov čítačky",
        "topic": "Topic MQTT",
        "payloadFormat": "Formát payloadu",
        "payloadFormats": {
          "plain": "Čistý text",
          "json": "JSON"
        },
        "jsonPath": "Cesta JSON",
        "format": "Formát prístupového údaja",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "Externé UID"
        },
        "normalization": {
          "label": "Normalizácia UID",
          "raw": "Surové",
          "upperHex": "Hex veľkými písmenami",
          "lower": "Text malými písmenami",
          "stripSeparators": "Odstrániť oddeľovače",
          "help": "Pred porovnaním so známymi aliasmi normalizovať hodnoty naskenovaných prístupových údajov."
        },
        "operationMode": "Režim čítačky",
        "modes": {
          "authenticatePending": "Overiť čakajúcu akciu",
          "identityOnly": "Iba identifikovať",
          "directAction": "Priama akcia"
        },
        "authenticationPolicy": "Pravidlo overenia",
        "authPolicies": {
          "tagOnly": "Iba štítok",
          "tagThenPin": "Štítok a potom PIN"
        },
        "directAction": "Priama akcia",
        "directActions": {
          "none": "Žiadna priama akcia",
          "armHome": "Zastrážiť doma",
          "armAway": "Zastrážiť preč",
          "armNight": "Zastrážiť na noc",
          "disarm": "Odstrážiť"
        },
        "cooldown": "Sekundy pauzy skenovania",
        "empty": "Zatiaľ nie sú nastavené žiadne čítačky štítkov MQTT.",
        "add": "Pridať čítačku štítkov MQTT",
        "subscriptionCount": "Odberov čítačiek štítkov: {{count}}",
        "subscriptionCount_one": "Odber čítačiek štítkov: {{count}}",
        "subscriptionCount_few": "Odbery čítačiek štítkov: {{count}}",
        "defaultName": "Čítačka štítkov MQTT",
        "readerIdentity": "Identita čítačky",
        "scanFormat": "Formát prichádzajúceho skenu",
        "authenticationBehavior": "Správanie overenia",
        "safetyTiming": "Bezpečnosť a načasovanie",
        "nameHelp": "Zobrazovaný názov v RUBISE Home Alarm.",
        "topicHelp": "Presný topic, na ktorý táto čítačka publikuje skeny štítkov.",
        "payloadFormatHelp": "Vyberte, či čítačka posiela prístupový údaj ako čistý text alebo v payloade JSON. Čistý text používa celý payload ako hodnotu prístupového údaja.",
        "jsonPathHelp": "Pole JSON obsahujúce naskenovaný štítok alebo UID.",
        "formatHelp": "Ako má RUBISE vykladať hodnotu prístupového údaja z tejto čítačky.",
        "pendingActionHelp": "Úspešný sken autorizuje jednu povolenú akciu Inteligentnej karty alarmu na 30 sekúnd. Spravované panely môžu tiež najprv zobraziť akciu a potom požiadať o sken.",
        "identityOnlyHelp": "Skeny identifikujú známy prístupový údaj, ale nemenia stav alarmu.",
        "directActionHelp": "Skeny môžu požiadať o vybranú akciu cez bežný reťazec alarmu.",
        "authenticationPolicyHelp": "Vyberte, či samotný štítok stačí, alebo či táto čítačka vyžaduje aj PIN.",
        "modeReview": "Táto čítačka tu bola predtým nastavená na „{{chosen}}“, ale stále funguje ako „{{current}}“. Čo chcete použiť?",
        "useMode": "Použiť: {{mode}}",
        "trustLimit": "Dôvera v čítačku je pre tento režim príliš nízka. Skeny sa odmietnu alebo iba identifikujú osobu.",
        "directActionSelectHelp": "Akcia, o ktorú sa má žiadať, keď je táto čítačka v režime Priama akcia.",
        "cooldownHelp": "Ignorovať opakované skeny toho istého prístupového údaja z tejto čítačky počas tejto doby.",
        "trust": {
          "trusted": "Dôveryhodná",
          "untrusted": "Nedôveryhodná",
          "enrollmentOnly": "Iba zaregistrovanie"
        },
        "deleteReader": "Odstrániť čítačku"
      },
      "diagnostics": {
        "title": "Diagnostika MQTT",
        "description": "Skontrolujte stav mosta, odbery, prijaté bajty payloadu, rozhodnutia o väzbách a reťazec senzorov bez zmeny stavu alarmu.",
        "bridgeHealth": "Stav mosta",
        "bridge": "Most MQTT",
        "bridgeEnabled": "Most zapnutý",
        "haMqtt": "MQTT Home Assistant",
        "subscriptions": "Všetky odbery",
        "bindingSubscriptions": "Topicy väzieb senzorov",
        "tagSubscriptions": "Topicy čítačiek štítkov",
        "commandSubscription": "Odber príkazov",
        "lastMessage": "Posledná správa MQTT",
        "activeBindings": "Väzby senzorov MQTT",
        "topic": "Topic",
        "expectedActive": "Očakávané aktívne/otvorené",
        "expectedInactive": "Očakávané neaktívne/zatvorené",
        "lastResult": "Posledný výsledok",
        "inspect": "Skontrolovať",
        "listenNext": "Počúvať v okolí",
        "testPayload": "Testovací payload",
        "openSensor": "Otvoriť Senzory",
        "noBindings": "Nie sú nastavené žiadne väzby stavu MQTT.",
        "liveInspector": "Živý inšpektor správ",
        "listening": "Počúva",
        "notListening": "Nepočúva",
        "scope": "Rozsah počúvania",
        "scopeConfigured": "Nastavená prevádzka väzieb",
        "scopeBinding": "Vybraná väzba a topicy v okolí",
        "scopeAllRubise": "Všetka prevádzka základného topicu RUBISE",
        "binding": "Väzba senzora",
        "duration": "Trvanie",
        "startListening": "Začať počúvať",
        "stopListening": "Prestať počúvať",
        "clear": "Vymazať diagnostiku",
        "listeningUntil": "Dočasné počúvanie sa zastaví o {{time}}.",
        "noEvents": "V tejto pamäti diagnostiky neboli pozorované žiadne správy MQTT.",
        "dryRun": "Skúšobný beh",
        "simulateRetained": "Vyhodnotiť ako retained správu",
        "evaluate": "Vyhodnotiť",
        "wouldAccept": "Tento payload by sa prijal.",
        "wouldReject": "Tento payload by sa odmietol.",
        "noPublishNoAlarm": "Tento test nepublikuje MQTT, neaktualizuje senzor ani neovplyvňuje alarm.",
        "rawPayload": "Surový payload",
        "escapedPayload": "Payload s únikmi",
        "hexPreview": "Hex bajty",
        "payloadLength": "Dĺžka payloadu",
        "normalizedPayload": "Normalizovaný payload",
        "expectedValues": "Očakávané hodnoty",
        "mappingResult": "Výsledok mapovania",
        "generatedCommands": "Testovacie príkazy pripravené na kopírovanie",
        "windowsCmd": "Príkazový riadok Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Príkazový riadok Windows neodstraňuje jednoduché úvodzovky. Použite -m OPEN, nie -m 'OPEN', inak sa apostrofy stanú súčasťou payloadu MQTT.",
        "retained": "retained",
        "notRetained": "nie retained",
        "bindingMatched": "Zodpovedá väzba {{id}}",
        "noBindingMatched": "Tomuto topicu nezodpovedá žiadna väzba",
        "closestTopic": "Najbližší nastavený topic: {{topic}}",
        "sensitivePayloadHidden": "Citlivý payload skrytý",
        "loadFailed": "Diagnostiku MQTT sa nepodarilo načítať.",
        "listenFailed": "Počúvanie diagnostiky MQTT sa nepodarilo spustiť.",
        "stopFailed": "Počúvanie diagnostiky MQTT sa nepodarilo zastaviť.",
        "evaluateFailed": "Tento payload MQTT sa nepodarilo vyhodnotiť.",
        "clearFailed": "Diagnostiku MQTT sa nepodarilo vymazať.",
        "health": {
          "healthy": "V poriadku",
          "never_received": "Čaká sa na prvú správu",
          "repeated_unmapped_payloads": "Payloady nie sú namapované",
          "subscription_missing": "Neodoberá sa",
          "binding_conflict": "Konflikt topicov",
          "sensor_disabled": "Senzor vypnutý",
          "binding_disabled": "Väzba vypnutá"
        },
        "results": {
          "observed": "Pozorované",
          "accepted": "Prijaté",
          "rejected": "Odmietnuté",
          "passed": "Prešlo",
          "failed": "Zlyhalo",
          "changed": "Zmenené",
          "unchanged": "Nezmenené",
          "submitted": "Odoslané",
          "presentation_only": "Iba prezentácia",
          "not_reached": "Nedosiahnuté",
          "not_run_dry_test": "Nespustené v skúšobnom teste",
          "absent": "Neprítomný",
          "ignored": "Ignorované"
        },
        "reasons": {
          "invalid_payload": "Payload sa nepodarilo dekódovať ani spracovať.",
          "payload_not_mapped": "Normalizovaná hodnota nezodpovedá žiadnej z nastavených hodnôt tejto väzby.",
          "sensor_id_mismatch": "ID senzora zo zdieľaného topicu patrí inej väzbe.",
          "retained_message_ignored": "Bezpečnostné pravidlo pre retained správy túto správu odmietlo.",
          "topic_not_matched": "Topic presne nezodpovedá nastavenej väzbe.",
          "internal_error": "Reťazec spracovania senzora bezpečne zlyhal.",
          "duplicate_state": "Senzor zopakoval stav, ktorý už nahlásil.",
          "auto_clear": "Senzor sa po oneskorení návratu vrátil do pokoja.",
          "retrigger_suppressed": "Opakovanie tej istej udalosti v okne opakovania.",
          "retained_state_only": "Retained správa nastavila aktuálny stav bez spustenia.",
          "state_field_absent": "Správa nemá pole stavu (napríklad aktualizácia iba batérie), takže stav senzora sa nezmenil."
        },
        "stages": {
          "message_received": "Správa prijatá",
          "binding_match": "Topic zodpovedá väzbe",
          "binding_enabled": "Väzba zapnutá",
          "payload_decode": "Dekódovanie UTF-8",
          "retained_policy": "Pravidlo retained správ",
          "payload_parse": "Spracovanie payloadu",
          "sensor_id_match": "ID senzora zdieľaného topicu",
          "normalization": "Normalizácia",
          "payload_mapping": "Mapovanie payloadu",
          "activity_coalescing": "Zlučovanie histórie aktivity",
          "sensor_pipeline": "Kanonický reťazec senzorov",
          "state_field": "Pole stavu",
          "payload_size": "Veľkosť payloadu"
        },
        "pipelineResult": "Reťazec senzorov",
        "submittedToPipeline": "Odoslané do bežného reťazca alarmových senzorov",
        "notSubmittedToPipeline": "Neodoslané",
        "overviewHelp": "Skontrolujte odbery väzieb senzorov, nedávne výsledky mapovania a bezpečnú diagnostiku payloadu.",
        "openDiagnostics": "Otvoriť Diagnostiku",
        "identicalRepeated": "Pozorované rovnaké odmietnuté správy: {{count}}; zobrazené ako jeden ohraničený diagnostický záznam.",
        "identicalRepeated_one": "Pozorovaná rovnaká odmietnutá správa: {{count}}; zobrazená ako jeden ohraničený diagnostický záznam.",
        "identicalRepeated_few": "Pozorované rovnaké odmietnuté správy: {{count}}; zobrazené ako jeden ohraničený diagnostický záznam.",
        "qos": "QoS",
        "scopeTopic": "Jeden topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_few": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Správca MQTT",
      "subtitle": "Nastavte voliteľný Most MQTT na publikovanie stavu, zabezpečené príkazy, príjem udalostí senzorov, väzby jednotlivých senzorov a Objavovanie.",
      "sections": {
        "overview": "Prehľad",
        "publishing": "Publikovanie",
        "commands": "Príkazy",
        "sensors": "Senzory",
        "discovery": "Objavovanie",
        "advanced": "Pokročilé",
        "tagReaders": "Čítačky štítkov",
        "help": "Pomocník",
        "diagnostics": "Diagnostika"
      },
      "fields": {
        "securityEvents": "Publikovať bezpečnostné udalosti",
        "integrationEvents": "Publikovať udalosti integrácie",
        "schema": "Schéma MQTT",
        "topicSummary": "Súhrn topicov",
        "commandExample": "Príklad príkazu",
        "sensorEventExample": "Príklad udalosti senzora"
      },
      "warnings": {
        "mqttUnavailable": "Aby bolo MQTT dostupné, nastavte integráciu MQTT v Home Assistant s brokerom a potom tu použite Znova načítať most MQTT.",
        "commandTopicEnabled": "Príkazy MQTT môžu ovládať alarm. Používajte to iba s dôveryhodným brokerom a sieťou.",
        "commandsWithoutPin": "Príkazy bez PIN sú menej bezpečné. Vyžadujte PIN, pokiaľ zdroj nie je plne dôveryhodný.",
        "disarmWithoutPin": "Odstrážanie bez PIN je nebezpečné, pokiaľ nie sú váš broker a sieť prísne dôveryhodné.",
        "genericSensorEvents": "Všeobecné udalosti senzorov MQTT vstupujú do bežného reťazca alarmových senzorov.",
        "unknownSensors": "Neznáme senzory MQTT sú povolené. Pozorne skontrolujte názvy a ID zdrojov.",
        "autoPromoteSensors": "Automatické povýšenie môže z nových ID MQTT vytvárať spravované senzory.",
        "retainEvents": "Retained správy udalostí môžu mýliť odberateľov a mali by zvyčajne zostať vypnuté.",
        "discoveryEnabled": "Objavovanie MQTT je pokročilé a môže v tejto inštancii Home Assistant vytvárať duplicitné entity."
      },
      "actions": {
        "openMqttManager": "Otvoriť Správcu MQTT",
        "openSensors": "Väzby senzorov nastavte v Senzoroch"
      },
      "status": {
        "bridge": "Most MQTT",
        "baseTopic": "Základný topic",
        "stateTopic": "Topic stavu",
        "commandTopic": "Topic príkazov",
        "genericSensorTopic": "Všeobecný topic senzorov",
        "sensorBindings": "Väzby senzorov",
        "discovery": "Objavovanie",
        "reloaded": "Opätovné načítanie mosta MQTT vyžiadané.",
        "testPublished": "Testovacie publikovanie MQTT vyžiadané.",
        "discoveryPublished": "Publikovanie objavovania MQTT vyžiadané.",
        "discoveryCleared": "Vymazanie objavovania MQTT vyžiadané."
      },
      "help": {
        "commands": {
          "summary": "Hodnoty PIN RUBISE Home Alarm nikdy nepublikuje späť. Payloady príkazov overuje existujúca logika alarmu.",
          "title": "Príkazy a výsledky príkazov",
          "description": "Najprv odoberajte topic výsledku a potom publikujte žiadosť. Podporované príkazy sú PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS a DISARM.",
          "choose": "Príklad príkazu",
          "code": "PIN používateľa RUBISE zachovaný ako reťazec v úvodzovkách, aby sa zachovali úvodné nuly. PING a STATUS ho nepotrebujú.",
          "requestId": "Korelačná hodnota vygenerovaná klientom, skopírovaná do výsledku príkazu.",
          "source": "Stabilný názov klienta používaný v kontexte auditu a voliteľnom filtri Povolené zdroje.",
          "resultsTitle": "Spracovanie výsledku",
          "results": "accepted uvádza, či RUBISE žiadosť použil. Odmietnutý výsledok obsahuje bezpečný dôvod a aktuálny stav zámku.",
          "enabled": "Odber príkazov je momentálne zapnutý.",
          "disabled": "Odber príkazov je momentálne vypnutý. Pred testovaním ho zapnite v Príkazoch.",
          "denials": "Bežné dôvody odmietnutia zahŕňajú invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed a retained_message_ignored."
        },
        "sensors": "Všeobecné sensor_event akceptuje normalizovaný JSON. Väzby MQTT jednotlivých senzorov sa nastavujú na každom spravovanom senzore na karte Senzory.",
        "advanced": "Tieto hodnoty sa zobrazujú pre klientov MQTT a diagnostiku. Hodnoty údajov, kľúče režimov, názvy udalostí a názvy topicov zostávajú technické.",
        "securityEvents": "Publikovať udalosti životného cyklu alarmu/zabezpečenia, napríklad zámok, SOS a zamietnutie príkazu, keď sú dostupné.",
        "integrationEvents": "Publikovať vybrané udalosti mosta/integrácie, napríklad aktivitu RF Bridge alebo ESPHome, keď je to zapnuté.",
        "intro": "Zistite, ako pripojiť klientov MQTT k brokerovi používanému Home Assistant, pochopte topicy RUBISE a zostavte bezpečné príkazy, udalosti senzorov, väzby a skeny štítkov.",
        "platform": "Formát príkladu",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Surový payload alebo topic"
        },
        "bridgeAvailable": "MQTT dostupné · aktívnych odberov: {{count}}",
        "bridgeAvailable_one": "MQTT dostupné · aktívny odber: {{count}}",
        "bridgeAvailable_few": "MQTT dostupné · aktívne odbery: {{count}}",
        "bridgeUnavailable": "MQTT je nedostupné alebo odpojené",
        "copy": "Kopírovať",
        "copied": "Skopírované",
        "copyLabel": "Kopírovať {{label}}",
        "copySuccess": "Príklad MQTT skopírovaný.",
        "copyFailed": "Prehliadač nevedel skopírovať tento príklad MQTT.",
        "broker": {
          "title": "Nastavenie brokera a pripojenia",
          "description": "Broker MQTT je server správ zdieľaný Home Assistant, RUBISE a klientmi MQTT. RUBISE používa integráciu MQTT v Home Assistant; nepripája sa k brokerovi priamo ani neukladá prihlasovacie údaje brokera.",
          "whereTitle": "Kde broker beží",
          "whereBody": "Použite doplnok Mosquitto Broker v Home Assistant OS, iný dôveryhodný počítač v lokálnej sieti alebo iný broker, ktorý je už pre Home Assistant nastavený.",
          "addressTitle": "Ktorú adresu použiť",
          "addressBody": "127.0.0.1 znamená počítač, na ktorom beží mosquitto_pub. Z iného počítača použite názov hostiteľa v LAN alebo IP adresu počítača s brokerom.",
          "integrationTitle": "Pripojenie Home Assistant",
          "integrationBody": "Nastavte Nastavenia → Zariadenia a služby → MQTT s hostiteľom brokera, portom, overením a nastaveniami TLS. Správca MQTT sa sprístupní po pripojení Home Assistant.",
          "securityTitle": "Porty a zabezpečenie",
          "securityBody": "Port 1883 bežne znamená nešifrované MQTT a 8883 bežne znamená MQTT cez TLS, ale použite hodnoty nastavené na vašom brokerovi. Topicy príkazov ponechajte v dôveryhodnej sieti.",
          "stepInstall": "Nainštalujte alebo určte broker MQTT a vytvorte prihlasovacie údaje podľa dokumentácie brokera.",
          "stepIntegration": "Pripojte integráciu MQTT v Home Assistant k tomuto brokerovi a overte, že je dostupná.",
          "stepEnable": "Zapnite most MQTT RUBISE a potom zapnite iba prichádzajúce funkcie, ktoré chcete používať.",
          "stepSubscribe": "Pred publikovaním testovacej žiadosti odoberajte topic stavu alebo výsledku.",
          "authNote": "Overení klienti môžu potrebovať -u <USERNAME> a možnosť bezpečného hesla svojho klienta. Možnosti TLS, napríklad --cafile, pridajte iba vtedy, ak to broker vyžaduje. RUBISE tieto argumenty klienta nikdy neukladá."
        },
        "topics": {
          "title": "Topicy a smer správ",
          "description": "Topic je pomenovaný kanál používaný publikujúcimi a odoberajúcimi. Tieto hodnoty vychádzajú zo súčasnej konfigurácie RUBISE.",
          "purpose": "Účel",
          "topic": "Súčasný topic",
          "direction": "Smer",
          "behavior": "Správanie",
          "availability": "Dostupnosť",
          "availabilityDescription": "Retained stav mosta online/offline.",
          "state": "Jednoduchý stav",
          "stateDescription": "Retained strojovo čitateľný stav alarmu.",
          "status": "Bohatý stav",
          "statusDescription": "Retained stav JSON pre dashboardy a panely.",
          "events": "Prúd udalostí",
          "eventsDescription": "Non-retained udalosti alarmu, zabezpečenia, integrácií a voliteľné udalosti senzorov.",
          "commands": "Príkazy",
          "commandsDescription": "Non-retained žiadosti prijaté a overené RUBISE.",
          "commandResults": "Výsledky príkazov",
          "commandResultsDescription": "Non-retained výsledok prijaté alebo zamietnuté, priradený cez request_id.",
          "sensorEvents": "Všeobecné udalosti senzorov",
          "sensorEventsDescription": "Non-retained normalizovaný JSON senzora prijatý RUBISE.",
          "retainWarning": "Dostupnosť, stav a status uchovávajte (retain), keď je užitočný aktuálny snímok. Príkazy, všeobecné udalosti senzorov ani skeny štítkov nikdy neuchovávajte."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Všeobecné udalosti senzorov",
          "description": "Použite sensor_event, keď vie publikujúci poslať úplný normalizovaný objekt senzora obsahujúci ID, typ, udalosť a stav.",
          "enabled": "Príjem všeobecných udalostí senzorov je momentálne zapnutý.",
          "disabled": "Príjem všeobecných udalostí senzorov je momentálne vypnutý. Pred testovaním ho zapnite v Senzoroch.",
          "distinction": "Všeobecné udalosti senzorov už popisujú normalizovanú udalosť RUBISE. Väzby jednotlivých senzorov namiesto toho prekladajú existujúci jednoduchý payload stavu zariadenia do tejto normalizovanej podoby."
        },
        "bindings": {
          "title": "Väzby MQTT jednotlivých senzorov",
          "description": "Väzby stavu MQTT sa nastavujú na spravovaných senzoroch na karte Senzory. Odoberajú existujúci topic zariadenia a prekladajú jeho textový alebo JSON stav na udalosť senzora RUBISE.",
          "openSensors": "Otvoriť Senzory",
          "stepNew": "Pre nový senzor MQTT otvorte Senzory → Senzory MQTT → Pridať senzor MQTT.",
          "stepExisting": "Pri existujúcom spravovanom senzore ho upravte a pridajte väzbu topicu stavu MQTT.",
          "stepConfigure": "Nastavte presný topic, formát payloadu, QoS, prijaté hodnoty, cesty JSON a pravidlo pre retained správy.",
          "stepReload": "Senzor uložte a znova načítajte most MQTT, keď zmenený odber ešte nie je aktívny.",
          "choose": "Nastavená väzba",
          "topic": "Presný topic",
          "format": "Formát a QoS",
          "acceptedActive": "Hodnoty otvorené / aktívne",
          "acceptedInactive": "Hodnoty zatvorené / neaktívne",
          "paths": "Cesty JSON: stav={{state}}, ID senzora={{id}}, požadované ID={{match}}. Ide o jednoduché cesty s bodkami, nie úplný JSONPath.",
          "mapping": "Zoznamy textových payloadov sú presné a rozlišujú veľkosť písmen. Kontaktné senzory mapujú hodnoty otvorené/zatvorené na stavy kontaktu; pohybové a ďalšie senzory mapujú nastavené hodnoty aktívne/neaktívne podľa typu spravovaného senzora.",
          "observability": "Odmietnuté payloady väzieb nikdy nespustia alarm. Bezpečné dôvody sa zaznamenajú a MQTT_SENSOR_EVENT_REJECTED sa vyšle do prúdu udalostí, keď je publikovanie udalostí dostupné; PIN kódy a tajné údaje prístupových údajov sa nezahŕňajú.",
          "noBindings": "Nie sú nastavené žiadne väzby stavu MQTT. Použite Otvoriť Senzory na vytvorenie jednej a vráťte sa sem pre príklady na mieru.",
          "bridgeDisabled": "Most MQTT je vypnutý.",
          "globalDisabled": "Globálne väzby senzorov MQTT sú vypnuté.",
          "sensorDisabled": "Spravovaný senzor je vypnutý.",
          "bindingDisabled": "Táto väzba je vypnutá.",
          "topicMissing": "Táto väzba nemá topic.",
          "wildcardTopic": "Zástupné topicy nie sú pre väzby senzorov povolené.",
          "reservedTopic": "Tento topic je v konflikte s vyhradeným topicom RUBISE.",
          "ready": "Táto väzba je spôsobilá na odber.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Čítačky štítkov MQTT",
          "description": "Čítačka štítkov odoberá jeden presný topic a predkladá prístupový údaj jednotnému systému identity. Nie je to to isté ako topic príkazov alarmu.",
          "choose": "Nastavená čítačka",
          "topic": "Presný topic skenu",
          "payload": "Formát payloadu a cesta JSON",
          "mode": "Režim čítačky",
          "policy": "Overenie a normalizácia",
          "noReaders": "Nie sú nastavené žiadne čítačky štítkov MQTT. Pridajte jednu v Čítačkách štítkov, aby sa vygeneroval príklad na mieru.",
          "safety": "Neznáme prístupové údaje predvolene nerobia nič. Retained skeny sa odmietajú, opakované ID udalostí a pauzy zabraňujú duplicitám a každá akcia alarmu stále používa bežný autorizačný reťazec."
        },
        "examples": {
          "subscribeStatus": "Odoberať bohatý stav",
          "subscribeResults": "Odoberať výsledky príkazov",
          "publishCommand": "Publikovať vybraný príkaz",
          "publishSensorEvent": "Publikovať všeobecnú udalosť senzora",
          "publishBindingActive": "Publikovať stav väzby otvorené alebo aktívne",
          "publishBindingInactive": "Publikovať stav väzby zatvorené alebo neaktívne",
          "publishTagScan": "Publikovať sken čítačky štítkov"
        },
        "rejections": {
          "reason": "Dôvod",
          "meaning": "Význam",
          "action": "Čo skontrolovať",
          "effect": "Vplyv na alarm",
          "invalidPayload": "Spracovanie JSON alebo payloadu zlyhalo.",
          "notMapped": "Pozorovaný stav nezodpovedal žiadnemu z nastavených zoznamov payloadov.",
          "idMismatch": "Správa JSON zo zdieľaného topicu patrí inému ID senzora.",
          "retained": "Broker označil správu ako retained a bezpečnostné pravidlo ju odmietlo.",
          "internal": "Normalizovaný reťazec senzorov nebol dostupný alebo spracovanie zlyhalo.",
          "noSubscription": "Žiadny odber",
          "noSubscriptionMeaning": "RUBISE správu nikdy neprijal, pretože most, globálna väzba, senzor, väzba alebo topic nie je aktívny.",
          "checkJson": "Overte JSON a nastavené cesty s bodkami.",
          "checkLists": "Pravopis a veľkosť písmen presne porovnajte s prijatými hodnotami.",
          "checkId": "Skontrolujte json_sensor_id_path a match_sensor_id.",
          "publishWithoutRetain": "Publikujte bez príznaku retain.",
          "checkLogs": "Skontrolujte bezpečné protokoly Home Assistant a dostupnosť mosta.",
          "reload": "Zapnite všetky brány, použite presný nevyhradený topic a znova načítajte most.",
          "noTrigger": "Odmietnuté; žiadne spustenie alarmu.",
          "intentionalIgnore": "Pre túto väzbu ignorované.",
          "notReceived": "Žiadna udalosť nedosiahne reťazec senzorov."
        },
        "troubleshooting": {
          "title": "Riešenie problémov a bezpečnosť",
          "unavailable": "MQTT nedostupné znamená, že Home Assistant nie je pripojený k brokerovi alebo integrácia MQTT nie je načítaná.",
          "noResult": "Ak príkazy nedávajú žiadny výsledok, najprv odoberajte, overte presné súčasné topicy, zapnite výsledky príkazov a potvrďte, že zdroj je povolený.",
          "invalidPayload": "V produkcii používajte skutočný JSON. Používatelia PowerShell by mali uprednostniť ConvertTo-Json, aby sa predišlo odstráneniu úvodzoviek.",
          "retained": "Pred opätovným pripojením klientov odstráňte z brokera retained správy príkazov, senzorov alebo skenov.",
          "reload": "Po zmene topicov, väzieb, čítačiek alebo nastavení Objavovania, keď sa odbery neaktualizujú, znova načítajte most MQTT.",
          "privacy": "RUBISE nezahŕňa hodnoty PIN, surové prístupové údaje ani heslá brokera do publikovaných výsledkov ani bežnej diagnostiky."
        }
      },
      "errors": {
        "actionFailed": "Akcia MQTT zlyhala."
      },
      "modern": {
        "editReader": "Upraviť čítačku",
        "attention": "Vyžaduje pozornosť",
        "bridgeHealth": "Stav mosta",
        "section": "Sekcia Správcu MQTT",
        "subscriptions": "Odbery",
        "inbound": "Prichádzajúce funkcie",
        "security": "Bezpečnostná poloha",
        "outbound": "Odchádzajúce publikovanie",
        "summary": "Prevádzkový súhrn MQTT",
        "collapseReader": "Zbaliť nastavenia čítačky",
        "outboundHelp": "Kanály stavu a udalostí publikované RUBISE.",
        "noAttention": "Žiadne upozornenia konfigurácie MQTT nevyžadujú pozornosť.",
        "attentionHelp": "Nastavenia alebo podmienky behu, ktoré stoja za kontrolu.",
        "securityHelp": "Ochrany s veľkým dopadom a voliteľné správanie objavovania.",
        "schemaHelp": "Aktuálna schéma MQTT RUBISE a nastavený register topicov.",
        "bridgeHealthHelp": "Dostupnosť MQTT Home Assistant a súhrn aktuálneho pripojenia RUBISE.",
        "advancedDescription": "Skontrolujte aktívnu schému, register topicov a bezpečné príklady payloadov.",
        "tagReadersDescription": "Spravujte dôveryhodné čítačky prístupových údajov MQTT bez odhaľovania hodnôt prístupových údajov.",
        "sensorsDescription": "Prijímajte normalizované udalosti senzorov a spravujte väzby stavu MQTT jednotlivých senzorov.",
        "inboundHelp": "Príkazy, udalosti senzorov, väzby a čítačky prístupových údajov, ktoré RUBISE akceptuje.",
        "discoveryDescription": "Publikujte voliteľné entity objavovania MQTT Home Assistant a vyberte vhodné zdroje spravovaných senzorov.",
        "publishingDescription": "Vyberte, ktoré prúdy stavu a udalostí RUBISE sa publikujú a ako sa spracúva retained stav.",
        "overviewDescription": "Na jeden pohľad skontrolujte stav mosta, odchádzajúce publikovanie, prichádzajúce ovládanie a bezpečnostné nastavenia.",
        "commandsDescription": "Ovládajte alarm cez dôveryhodný topic príkazov MQTT pomocou existujúceho autorizačného reťazca."
      },
      "sensorsTab": {
        "add": "Pridať senzor MQTT",
        "turnOn": "Zapnúť",
        "listTitle": "Senzory MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Mlčí",
        "tamper": "Sabotáž",
        "healthSensors": "Senzory MQTT",
        "listen": "Počúvať",
        "lowBatteryCount": "Slabá batéria",
        "healthTitle": "Stav senzorov",
        "state": "Stav: {{value}}",
        "edit": "Upraviť v Senzoroch",
        "battery": "Batéria {{value}} %",
        "batteryLow": "Slabá batéria {{value}} %",
        "open": "Otvoriť senzory MQTT",
        "lastMessage": "Posledná správa: {{value}}",
        "importZigbee2mqtt": "Importovať zo Zigbee2MQTT",
        "genericTitle": "Pokročilé: zdieľaný topic udalostí senzorov",
        "empty": "Zatiaľ žiadne senzory MQTT. Použite Pridať senzor MQTT.",
        "healthHelp": "Stav online, batéria a mlčanie senzorov MQTT.",
        "inputOff": "Príjem senzorov MQTT je vypnutý, takže senzory MQTT sa ignorujú.",
        "summary": "Senzory: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Vyžadujú pozornosť: {{attention}}",
        "description": "Senzory, ktoré hlásia cez MQTT, spolu s ich stavom. Senzory pridávajte tu alebo v Senzoroch."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Zastrážiť preč",
          "arm_home": "Zastrážiť doma",
          "arm_night": "Zastrážiť na noc",
          "arm_vacation": "Zastrážiť na dovolenku",
          "arm_custom_bypass": "Zastrážiť s vlastným vyradením",
          "disarm": "Odstrážiť"
        },
        "compatible": "Kompatibilný",
        "title": "Formát príkazov",
        "strict": "Prísny (RUBISE)",
        "shellExample": "Test z príkazového riadka",
        "haExample": "Alarmový panel MQTT Home Assistant",
        "stateNames": "Názvy stavov na topicu stavu",
        "help": "Vyberte, čo topic príkazov akceptuje.",
        "payloadNames": "Názvy príkazov (nechajte prázdne pre štandardné názvy)",
        "disarmNeedsCode": "V kompatibilnom režime odstrážanie vždy vyžaduje kód.",
        "stateNamesHelp": "Nechajte prázdne, aby sa publikovali názvy stavov Home Assistant (armed_away, disarmed…). Názov nastavte iba vtedy, ak vaša klávesnica očakáva iný.",
        "strictHelp": "Každé zastrážanie alebo odstrážanie musí obsahovať ID žiadosti a čas vypršania. Opakované alebo oneskorené správy sa odmietnu. Použite pre vlastné automatizácie a zariadenia RUBISE.",
        "compatibleHelp": "Akceptuje to, čo posielajú štandardné klávesnice alarmu MQTT: čisté ARM_AWAY alebo DISARM, alebo JSON s command a code. Použite pre alarmový panel MQTT Home Assistant, klávesnice v štýle Alarmo a nástenné tablety.",
        "compatibleRisk": "Každý, kto môže publikovať na tento topic, môže skúšať príkazy. Odstrážanie v tomto režime vždy vyžaduje kód a nesprávne kódy sa počítajú do zámku PIN. Chráňte svoj broker používateľským menom a heslom."
      },
      "getStarted": {
        "fix": {
          "zones": "Otvoriť Zóny",
          "haMqtt": "Nastaviť MQTT",
          "broker": "Otvoriť nastavenia MQTT"
        },
        "status": {
          "broker": "Broker odpojený",
          "haMqtt": "Integrácia MQTT v Home Assistant nie je nastavená"
        },
        "steps": {
          "input": "Príjem senzorov MQTT zapnutý",
          "haMqtt": "Integrácia MQTT v Home Assistant",
          "sensors": "Pridaných senzorov MQTT: {{count}}",
          "sensors_one": "Pridaný senzor MQTT: {{count}}",
          "sensors_few": "Pridané senzory MQTT: {{count}}",
          "broker": "Pripojené k brokerovi MQTT",
          "zones": "Senzory v zóne: {{count}} z {{total}}",
          "zones_one": "Senzor v zóne: {{count}} z {{total}}",
          "zones_few": "Senzory v zóne: {{count}} z {{total}}"
        },
        "title": "Začíname so senzormi MQTT",
        "help": {
          "input": "Zapne most MQTT a väzby jednotlivých senzorov.",
          "sensors": "Sprievodné nastavenie počúva, kým spúšťate každý senzor.",
          "haMqtt": "Pridajte integráciu MQTT v Nastavenia → Zariadenia a služby.",
          "broker": "Skontrolujte, či broker beží a či sa integrácia MQTT vie prihlásiť.",
          "zones": "Senzor bez zóny sa počíta v každom režime zastrážania."
        },
        "description": "Niekoľko krokov od stavu bez MQTT po senzory, ktoré chránia váš domov."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "Interný RF Bridge",
      "externalRfBridge": "Externý RF Bridge",
      "mqtt": "MQTT",
      "haEntity": "Entita HA",
      "custom": "Vlastné",
      "unknown": "Neznáme",
      "unmanaged": "Nespravované",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Odstrážené",
        "arming": "Zastrážovanie",
        "arming_home": "Zastrážovanie doma",
        "arming_away": "Zastrážovanie preč",
        "armed_home": "Zastrážené doma",
        "armed_away": "Zastrážené preč",
        "armed_night": "Zastrážené na noc",
        "armed_vacation": "Zastrážené na dovolenku",
        "armed_custom_bypass": "Zastrážené s vlastným vyradením",
        "pending": "Oneskorenie vstupu",
        "triggered": "Alarm spustený",
        "unavailable": "Nedostupné",
        "unknown": "Neznáme",
        "lockedOut": "Zablokované"
      },
      "actions": {
        "armHome": "Zastrážiť doma",
        "armAway": "Zastrážiť preč",
        "armNight": "Zastrážiť na noc",
        "armVacation": "Zastrážiť na dovolenku",
        "armCustomBypass": "Zastrážiť vlastné",
        "disarm": "Odstrážiť",
        "clear": "Vymazať",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "História",
        "guidedTest": "Spustiť sprievodný test alarmu"
      },
      "timers": {
        "exit_delay": "Oneskorenie odchodu",
        "entry_delay": "Oneskorenie vstupu",
        "trigger_timeout": "Trvanie spusteného alarmu",
        "lockout": "Zablokovanie PIN"
      },
      "messages": {
        "ready": "Pripravené",
        "readyToArm": "Pripravené na zastrážení",
        "sensorsActive": "Aktívnych senzorov: {{count}}",
        "sensorsActive_one": "Aktívny senzor: {{count}}",
        "sensorsActive_few": "Aktívne senzory: {{count}}",
        "noModesEnabled": "Nie sú zapnuté žiadne režimy zastrážení. Režimy nastavte v RUBISE Home Alarm.",
        "enterPin": "Zadajte PIN",
        "pinRequired": "Vyžaduje sa PIN",
        "wrongPin": "Nesprávny PIN",
        "pinLocked": "PIN zablokovaný",
        "commandAccepted": "Príkaz prijatý",
        "commandUnavailable": "Príkaz nie je dostupný",
        "commandNotAllowed": "Príkaz nie je povolený",
        "missingCode": "Vyžaduje sa PIN",
        "invalidPayload": "Neplatné dáta príkazu",
        "triggeredBy": "Spustil senzor {{sensor}}",
        "recentActivity": "Nedávna aktivita",
        "activeSensors": "Aktívne senzory",
        "lastAction": "Posledná akcia",
        "sourceHealth": "Stav zdroja",
        "configError": "Pre túto kartu nastavte entitu alarm_control_panel.",
        "eventsUnavailable": "Živé aktualizácie nie sú dostupné; môže byť potrebný záložný polling.",
        "safetyGestureEnabled": "Bezpečnostné gesto zapnuté"
      },
      "editor": {
        "layout": "Rozloženie",
        "autoProfile": "Automatický profil",
        "updateMode": "Režim aktualizácie",
        "pinEntryMode": "Režim zadávania PIN",
        "showRecentSensors": "Zobraziť nedávne senzory",
        "showActiveSensors": "Zobraziť aktívne senzory",
        "showZones": "Zobraziť zóny",
        "showSourceHealth": "Zobraziť stav zdroja",
        "sosEnabled": "Bezpečnostné gesto",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Sekundy podržania",
        "activityTimeFormat": {
          "label": "Čas aktivity",
          "elapsed": "Pred ako dlho",
          "clock": "Čas na hodinách",
          "both": "Obe"
        },
        "moreViewMode": {
          "label": "Zobrazenie ďalších podrobností",
          "takeover": "Obrazovka karty",
          "dialog": "Vyskakovacie okno"
        },
        "iconUrl": {
          "label": "Vlastná URL ikony",
          "description": "Voliteľná URL obrázka. Ak nie je dostupná, použije sa emblém RUBISE."
        },
        "hiddenAction": {
          "title": "Skrytá akcia",
          "enabled": "Zapnúť skrytú akciu",
          "description": "Voliteľné skryté gesto pre núdzové akcie/SOS bez zobrazenia viditeľného tlačidla SOS.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Vypnuté",
            "cornerTopLeft": "Podržať ľavý horný roh",
            "cornerTopRight": "Podržať pravý horný roh",
            "cornerBottomLeft": "Podržať ľavý dolný roh",
            "cornerBottomRight": "Podržať pravý dolný roh",
            "holdDisarm": "Podržať Odstrážiť",
            "holdPinButton": "Podržať tlačidlo klávesnice"
          },
          "holdSeconds": "Dĺžka podržania",
          "pinButton": "Tlačidlo klávesnice",
          "confirm": "Vyžadovať potvrdenie",
          "disarmWarning": "Ak Odstrážiť otvorí potvrdenie PIN, nastavte ako zálohu gesto s tlačidlom klávesnice."
        },
        "language": {
          "label": "Jazyk",
          "auto": "Automaticky",
          "description": "Automaticky sleduje jazyk panela RUBISE, ak je dostupný, potom jazyk Home Assistant, a ako záložný používa angličtinu."
        }
      },
      "pin": {
        "code": "Kód",
        "enterCode": "Zadajte kód",
        "enterCodeForAction": "Zadajte kód pre akciu: {{action}}"
      },
      "status": {
        "ready": "Pripravené",
        "readyToArm": "Pripravené na zastrážení",
        "protected": "Chránené",
        "stateUnavailable": "Stav nie je dostupný",
        "alarmTriggered": "Alarm spustený",
        "triggeredBy": "Spustil senzor {{sensor}}",
        "entryDelay": "Oneskorenie vstupu · {{time}}",
        "exitDelay": "Oneskorenie odchodu · {{time}}",
        "lockedOutRemaining": "Zablokované · {{time}}",
        "activeSensors": "Aktívnych senzorov: {{count}}",
        "activeSensors_one": "Aktívny senzor: {{count}}",
        "activeSensors_few": "Aktívne senzory: {{count}}",
        "lastSensor": "Posledný senzor: {{sensor}}",
        "lastActivity": "Posledná aktivita: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktívne senzory",
        "recentActivity": "Nedávna aktivita"
      },
      "sensors": {
        "more": "+ ďalších {{count}}",
        "more_one": "+ ďalší {{count}}",
        "more_few": "+ ďalšie {{count}}",
        "noneActive": "Žiadne aktívne senzory",
        "noRecentActivity": "Žiadna nedávna aktivita"
      },
      "more": {
        "showAll": "Zobraziť všetko",
        "back": "Späť",
        "close": "Zavrieť",
        "recentActivityTitle": "Nedávna aktivita",
        "activeSensorsTitle": "Aktívne senzory",
        "count": "{{count}} položiek",
        "count_one": "{{count}} položka",
        "count_few": "{{count}} položky"
      },
      "hiddenAction": {
        "ready": "Akcia pripravená",
        "confirm": "Potvrdiť",
        "cancel": "Zrušiť",
        "sent": "Akcia odoslaná",
        "failed": "Akcia zlyhala",
        "prompt": "Potvrďte túto akciu alebo ju zrušte."
      },
      "sensorStates": {
        "open": "Otvorené",
        "closed": "Zatvorené",
        "detected": "Zistené",
        "clear": "V pokoji",
        "active": "Aktívne",
        "inactive": "Neaktívne",
        "wet": "Mokré",
        "dry": "Suché",
        "on": "Zapnuté",
        "off": "Vypnuté",
        "cleared": "V pokoji",
        "alarm": "Alarm",
        "triggered": "Spustené",
        "motion": "Pohyb",
        "no_motion": "Bez pohybu",
        "normal": "Normálne",
        "idle": "Nečinné",
        "activity": "Aktivita"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Vlastný senzor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Prijaté",
        "armingHome": "Zastrážovanie doma",
        "armingAway": "Zastrážovanie preč",
        "armingNight": "Zastrážovanie na noc",
        "armingVacation": "Zastrážovanie na dovolenku",
        "armingCustom": "Zastrážovanie vlastné",
        "disarmed": "Odstrážené",
        "sending": "Odosiela sa...",
        "confirming": "Potvrdzuje sa...",
        "triggering": "Spúšťa sa...",
        "codeRequired": "Vyžaduje sa kód",
        "invalidCode": "Neplatný kód",
        "lockedOut": "Zablokované - {{time}}",
        "commandNotAllowed": "Príkaz nie je povolený",
        "cannotArmOpenSensors": "Nedá sa zastrážiť - senzory sú otvorené",
        "alarmUnavailable": "Alarm nie je dostupný",
        "commandRejected": "Príkaz zamietnutý",
        "sosAcknowledged": "SOS potvrdené",
        "sosCleared": "SOS uzavreté"
      },
      "settings": {
        "title": "Karta Prehľadu",
        "description": "Nastavte kompaktnú kartu alarmu zobrazenú na karte Prehľad.",
        "theme": {
          "label": "Motív karty",
          "description": "Vyberte farebný štýl karty alarmu v Prehľade.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Modrý",
            "noir": "Noir",
            "red": "Červený",
            "gold": "Zlatý",
            "green": "Zelený",
            "pink": "Ružový",
            "auto": "Automaticky"
          }
        },
        "matchThemeElements": {
          "label": "Prispôsobiť ovládacie prvky karty motívu",
          "description": "Použiť vybranú farbu motívu na tlačidlá akcií, akcenty klávesnice, panely aktivity, orámovania a žiaru. Kritické stavy alarmu stále používajú výstražné farby."
        },
        "themeGlow": {
          "label": "Žiara motívu",
          "description": "Pridá karte jemnú žiaru a nádych farby motívu. Pre obyčajnú kartu vypnite.",
          "options": {
            "off": "Vypnuté",
            "soft": "Jemná",
            "full": "Plná"
          }
        },
        "showHeaderIcon": {
          "label": "Zobraziť ikonu v záhlaví",
          "description": "Zobrazí emblém RUBISE alebo váš vlastný obrázok vedľa názvu karty."
        },
        "activeSensorLimit": {
          "label": "Počet zobrazených aktívnych senzorov",
          "description": "Nastavte 0 na skrytie aktívnych senzorov. Vyššie hodnoty použite pre rozloženia monitora alebo nástenného panela."
        },
        "recentActivityLimit": {
          "label": "Počet zobrazených nedávnych aktivít",
          "description": "Nastavte 0 na skrytie nedávnej aktivity."
        },
        "keypadMode": {
          "label": "Správanie klávesnice",
          "description": "Možnosť Vždy zobraziť sa hodí pre nástenné panely.",
          "options": {
            "auto": "Zobraziť, keď je potrebná",
            "always": "Vždy zobraziť klávesnicu",
            "hidden": "Skryť klávesnicu"
          }
        },
        "pinPromptArm": {
          "label": "Výzva na PIN pri zastrážení",
          "description": "Určuje, kedy karta pred zastrážením žiada PIN. Kontroly PIN na strane backendu stále platia."
        },
        "pinPromptDisarm": {
          "label": "Výzva na PIN pri odstrážení",
          "description": "Určuje, kedy karta pred odstrážením žiada PIN. Kontroly PIN na strane backendu stále platia."
        },
        "pinPrompt": {
          "options": {
            "system": "Použiť nastavenia alarmu",
            "always": "Vždy sa najprv opýtať",
            "onReject": "Pýtať sa, len ak je potrebné"
          }
        },
        "fastFeedback": {
          "label": "Rýchla vizuálna odozva",
          "description": "Okamžite aktualizovať kartu, kým sa čaká na potvrdenie stavu alarmu z Home Assistant."
        },
        "showSensorSource": {
          "label": "Zobraziť zdroj senzora"
        },
        "showSensorDuration": {
          "label": "Zobraziť trvanie senzora"
        },
        "layout": {
          "label": "Rozloženie karty",
          "description": "Vyberte, koľko informácií zobrazuje karta alarmu v Prehľade.",
          "options": {
            "auto": "Automaticky",
            "compact": "Kompaktné",
            "standard": "Štandardné",
            "monitor": "Monitor",
            "wallPanel": "Nástenný panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Obrazovka potvrdenia PIN",
          "description": "Pred odoslaním chránených príkazov alarmu zobraziť sústredenú obrazovku na potvrdenie PIN."
        },
        "pinTakeoverTimeout": {
          "label": "Časový limit potvrdenia PIN",
          "description": "Ako dlho zostane obrazovka potvrdenia otvorená, kým sa automaticky zruší."
        },
        "keypadButtonSize": {
          "label": "Veľkosť tlačidiel klávesnice",
          "description": "Vyberte veľkosť tlačidiel klávesnice používanú na karte alarmu v Prehľade."
        },
        "keypadDensity": {
          "label": "Rozostupy klávesnice",
          "description": "Vyberte, ako husto sú rozmiestnené tlačidlá klávesnice."
        },
        "unavailableGrace": {
          "label": "Odkladacia lehota nedostupnosti",
          "description": "Ponechať naposledy známy stav karty viditeľný tento počet sekúnd, kým sa Home Assistant znova pripája. Nastavte 0 na okamžité zobrazenie nedostupnosti."
        },
        "sos": {
          "title": "Zobrazenie SOS / Nátlak",
          "description": "Určite, ako Inteligentná karta alarmu zobrazuje aktívne núdzové incidenty. Tichý nátlak zostane skrytý, kým ho výslovne nezapnete.",
          "showSosIncidents": {
            "label": "Zobrazovať incidenty SOS",
            "description": "Zobrazovať na karte viditeľné incidenty SOS alebo hlasnej paniky."
          },
          "showDuressIncidents": {
            "label": "Zobrazovať incidenty nátlaku",
            "description": "Zobrazovať na tejto karte incidenty tichého nátlaku. Pri zdieľaných alebo verejných dashboardoch nechajte vypnuté."
          },
          "showButton": {
            "label": "Zobraziť viditeľné tlačidlo SOS",
            "description": "Pridá tlačidlo SOS s potvrdením podržaním. Predvolene je vypnuté, aby sa predišlo náhodným panickým akciám."
          },
          "holdSeconds": {
            "label": "Čas podržania tlačidla SOS",
            "description": "Ako dlho treba podržať viditeľné tlačidlo SOS, kým sa zobrazí potvrdenie."
          },
          "showAcknowledge": {
            "label": "Zobraziť akciu potvrdenia",
            "description": "Umožniť karte potvrdzovať aktívne incidenty, ak to backend povoľuje."
          },
          "showClear": {
            "label": "Zobraziť akciu uzavretia",
            "description": "Umožniť karte uzatvárať aktívne incidenty, ak to backend povoľuje."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Obrazovka potvrdenia PIN",
        "pinTakeoverTimeout": "Časový limit potvrdenia PIN",
        "keypadButtonSize": "Veľkosť tlačidiel klávesnice",
        "keypadDensity": "Rozostupy klávesnice",
        "advancedKeypad": "Možnosti klávesnice",
        "keypadMode": "Správanie klávesnice",
        "activeSensorLimit": "Počet zobrazených aktívnych senzorov",
        "recentActivityLimit": "Počet zobrazených nedávnych aktivít"
      },
      "keypad": {
        "size": {
          "auto": "Automaticky",
          "small": "Malé",
          "medium": "Stredné",
          "large": "Veľké",
          "xl": "Extra veľké",
          "custom": "Vlastné"
        },
        "density": {
          "compact": "Kompaktné",
          "balanced": "Vyvážené",
          "comfortable": "Pohodlné"
        }
      },
      "takeover": {
        "title": "Potvrdiť príkaz",
        "prompt": "Na potvrdenie akcie {{action}} zadajte platný PIN.",
        "cancel": "Zrušiť",
        "ok": "OK",
        "timeout": "Zrušenie o {{seconds}} s",
        "accepted": "Príkaz prijatý",
        "cancelled": "Zadávanie PIN zrušené",
        "expired": "Čas na zadanie PIN vypršal",
        "invalidPin": "Neplatný PIN",
        "lockedOut": "Zablokované",
        "commandRejected": "Príkaz zamietnutý"
      },
      "layouts": {
        "monitorLabel": "Monitor senzorov",
        "recentCount": "{{count}} nedávnych",
        "recentCount_one": "{{count}} nedávna",
        "recentCount_few": "{{count}} nedávne"
      },
      "pin": {
        "sosControlGeneric": "Akcia je dostupná - zadajte ovládací PIN",
        "sosControlAcknowledge": "SOS je aktívne - na potvrdenie zadajte ovládací PIN pre SOS",
        "sosControlClear": "SOS je aktívne - na uzavretie zadajte ovládací PIN pre SOS",
        "sosControlAcknowledgeThenClear": "SOS je aktívne - na potvrdenie zadajte ovládací PIN pre SOS. Na uzavretie ho zadajte znova."
      },
      "unavailable": {
        "stateUnavailable": "Stav nie je dostupný",
        "reconnecting": "Opätovné pripájanie...",
        "lastKnown": "Naposledy známe",
        "reconnectingLastKnown": "Opätovné pripájanie... zobrazuje sa naposledy známy stav.",
        "commandNotSent": "Príkaz sa nepodarilo odoslať. Home Assistant sa znova pripája."
      },
      "sos": {
        "title": "Aktívny incident SOS",
        "duressTitle": "Aktívny núdzový incident",
        "active": "Aktívny",
        "acknowledged": "Potvrdený",
        "activeFor": "aktívny {{time}}",
        "source": "Zdroj: {{source}}",
        "acknowledge": "Potvrdiť",
        "acknowledgeWithPin": "Potvrdiť pomocou PIN",
        "clear": "Uzavrieť",
        "clearWithPin": "Uzavrieť pomocou PIN",
        "acknowledgeCommand": "Potvrdiť incident SOS",
        "clearCommand": "Uzavrieť incident SOS",
        "noActiveIncident": "Žiadny aktívny incident SOS",
        "button": "SOS",
        "buttonAria": "Podržaním spustíte núdzové SOS",
        "buttonHold": "Podržte {{seconds}} s",
        "behaviors": {
          "silent_duress": "Tichý nátlak",
          "silent_disarm": "Tichý nátlak",
          "loud_panic": "Hlasná panika",
          "incident_only": "Len incident",
          "trigger_alarm": "Spustiť alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Stále otvorené",
        "consequenceBypass": "Ak sú pri zastrážení alarmu stále otvorené, vyradia sa, kým sa nezatvoria.",
        "consequenceViolation": "Ak sú pri zastrážení alarmu stále otvorené, spustia alarm.",
        "armAnyway": "Zastrážiť aj tak",
        "cancel": "Zrušiť",
        "cancelled": "Zastrážovanie zrušené.",
        "armingWithOpen": "Zastrážovanie. Stále otvorené: {{sensors}}",
        "bypassed": "Vyradené, kým sa nezatvoria: {{sensors}}",
        "verificationFailed": "Dvere a okná sa nepodarilo overiť.",
        "unavailableSensor": "{{name}} (nedostupné)"
      }
    },
    "alarmCard": {
      "title": "Karta alarmu",
      "description": "Zaregistrujte zdroj karty RUBISE, skopírujte šablóny dashboardu a spravujte záložné predvolené hodnoty pre minimálne nastavené karty.",
      "sections": {
        "appearance": {
          "title": "Vzhľad záložnej karty",
          "description": "Určite, ako sa vlastná karta alarmu RUBISE zobrazuje na dashboardoch."
        },
        "content": {
          "title": "Obsah záložného dashboardu",
          "description": "Vyberte, koľko informácií o senzoroch sa na karte zobrazí."
        },
        "keypad": {
          "title": "Záložná klávesnica a PIN",
          "description": "Nastavte, ako karta žiada a zobrazuje zadanie PIN."
        },
        "setup": {
          "title": "Nastavenie inteligentnej karty",
          "description": "Zaregistrujte zdroj vlastnej karty a pozrite si pokyny na ručné nastavenie."
        },
        "manual": {
          "title": "Ručné nastavenie",
          "description": "Ak si kartu radšej nastavíte sami, skopírujte URL zdroja alebo YAML karty."
        }
      },
      "setupGuidance": {
        "title": "Pokyny na nastavenie",
        "description": "Zaregistrujte zdroj, reštartujte alebo znova načítajte Home Assistant a potom pridajte a nastavte každú kartu RUBISE v editore kariet dashboardu.",
        "perCard": "Každá karta dashboardu môže mať vlastné rozloženie, veľkosť, motív, správanie klávesnice a zobrazenie senzorov.",
        "globalFallback": "Globálne nastavenia sú len záložné predvolené hodnoty. Nastavenia jednotlivých kariet majú prednosť."
      },
      "templates": {
        "title": "Šablóny kariet",
        "description": "Skopírujte východiskovú konfiguráciu YAML pre rôzne typy dashboardov.",
        "standard": "Štandardná karta dashboardu",
        "mobile": "Kompaktná mobilná karta",
        "wall": "Karta pre tablet / nástenný panel",
        "monitor": "Karta monitora senzorov",
        "compatibility": "Karta kompatibility",
        "copy": "Kopírovať YAML",
        "copied": "Skopírované"
      },
      "everyday": {
        "description": "Predvolené hodnoty pre každú kartu RUBISE. Karta ich môže prepísať vo svojom editore na dashboarde."
      },
      "globalFallback": {
        "title": "Globálne záložné predvolené hodnoty",
        "description": "Použijú sa, len keď jednotlivá karta RUBISE nemá vlastné nastavenia. Rozloženie pre jednotlivé zariadenia nastavte v editore dashboardu pre každú kartu.",
        "advanced": "Rozšírené záložné predvolené hodnoty"
      },
      "smartSetup": {
        "title": "Inteligentná karta RUBISE Home Alarm",
        "description": "Zaregistrujte zdroj vlastnej karty RUBISE a potom pred pridaním karty na dashboard reštartujte alebo znova načítajte Home Assistant.",
        "resource": {
          "title": "Zdroj karty",
          "register": "Zaregistrovať zdroj Inteligentnej karty",
          "check": "Skontrolovať zdroj",
          "installed": "Nainštalované",
          "missing": "Chýba",
          "reloadRequired": "Zaregistrované",
          "manualRequired": "Vyžaduje sa ručné nastavenie",
          "unknown": "Neznáme",
          "registered": "Zaregistrované",
          "refreshNotice": "Zdroj je zaregistrovaný. Pred pridaním karty RUBISE v editore dashboardu reštartujte alebo znova načítajte Home Assistant.",
          "reloadNotice": "Pred pridaním karty RUBISE v editore dashboardu reštartujte alebo znova načítajte Home Assistant.",
          "refreshHelp": "Ak sa karta nezobrazí vo výbere kariet, reštartujte alebo znova načítajte Home Assistant a potom znova otvorte editor dashboardu.",
          "refreshButton": "Znova načítať Home Assistant",
          "refreshConfirm": "Znova načítať Home Assistant teraz? Neuložené úpravy dashboardu sa môžu stratiť."
        },
        "suggestions": {
          "title": "Návrhy nastavenia",
          "expert": {
            "title": "Expert",
            "description": "Zaregistrujte zdroj karty a potom kartu ručne pridajte na ľubovoľný dashboard."
          },
          "recommended": {
            "title": "Odporúčané",
            "description": "Používajte inteligentnú kartu RUBISE ako hlavnú kartu alarmu. Po zaregistrovaní zdroja ju ručne pridajte do Prehľadu. Ak chcete mať viditeľnú iba jednu kartu, predvolenú kartu alarmu Home Assistant môžete sami odstrániť alebo skryť."
          },
          "compatibility": {
            "title": "Kompatibilita",
            "description": "Používajte obe karty. Ponechajte viditeľnú predvolenú kartu alarmu Home Assistant a vedľa nej pridajte inteligentnú kartu RUBISE."
          }
        },
        "manual": {
          "title": "Ručné nastavenie karty",
          "subtitle": "URL zdroja a príklad YAML pre pokročilé alebo ručné nastavenie.",
          "resourceUrl": "URL zdroja",
          "resourceType": "Typ zdroja",
          "module": "Modul JavaScript",
          "cardYaml": "YAML karty",
          "copyResource": "Kopírovať URL zdroja",
          "copyYaml": "Kopírovať YAML karty",
          "copied": "Skopírované"
        }
      },
      "header": {
        "title": "Karta alarmu",
        "description": "Zaregistrujte zdroj karty RUBISE, reštartujte alebo znova načítajte Home Assistant a potom pridajte a nastavte každú kartu RUBISE v editore kariet dashboardu.",
        "guidance": "Každá karta dashboardu môže mať vlastné rozloženie, veľkosť, motív, správanie klávesnice a zobrazenie senzorov. Nastavenia jednotlivých kariet majú prednosť."
      }
    },
    "severity": {
      "info": "Informácia",
      "warning": "Varovanie",
      "critical": "Kritická",
      "emergency": "Núdzová"
    },
    "sos": {
      "title": "SOS / Nátlak",
      "description": "Nastavte tichý nátlak, panické akcie, zdroje len pre núdzové situácie, upozornenia na incidenty a externé automatizačné udalosti SOS.",
      "status": {
        "disabled": "Vypnuté",
        "ready": "Pripravené",
        "active": "Aktívny incident",
        "acknowledged": "Potvrdený"
      },
      "profiles": {
        "duress": "Nátlak",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Tichý nátlak",
        "loudPanic": "Hlasná panika",
        "incidentOnly": "Len incident",
        "triggerAlarm": "Spustiť alarm",
        "silentDuressDescription": "Udržiava bežné plochy alarmu pokojné, pričom vytvorí skrytý núdzový incident a upozorní dôveryhodné ciele.",
        "loudPanicDescription": "Vytvorí viditeľný núdzový incident a odošle núdzové upozornenia. Dá sa spárovať so sirénami alebo núdzovými akciami.",
        "incidentOnlyDescription": "Vytvorí incident SOS/Nátlak a upozorní naň bez zmeny stavu alarmu.",
        "triggerAlarmDescription": "Vytvorí incident SOS/Nátlak a spustí alarm cez bežný kanál alarmu.",
        "silent_duress": {
          "label": "Tichý nátlak",
          "description": "Udržiava bežné plochy alarmu pokojné, pričom vytvorí skrytý núdzový incident a upozorní dôveryhodné ciele."
        },
        "loud_panic": {
          "label": "Hlasná panika",
          "description": "Vytvorí viditeľný núdzový incident a odošle núdzové upozornenia. Dá sa spárovať so sirénami alebo núdzovými akciami."
        },
        "incident_only": {
          "label": "Len incident",
          "description": "Vytvorí incident SOS/Nátlak a upozorní naň bez zmeny stavu alarmu."
        },
        "trigger_alarm": {
          "label": "Spustiť alarm",
          "description": "Vytvorí incident SOS/Nátlak a spustí alarm cez bežný kanál alarmu."
        }
      },
      "behavior": {
        "title": "Správanie",
        "guideTitle": "Sprievodca správaním"
      },
      "fields": {
        "clearAtPanelHelp": "PIN nátlaku alebo SOS spustí incident a bežný PIN zadaný na fyzickom paneli ho ukončí, nech toto nastavenie hovorí čokoľvek.",
        "enabled": "Zapnúť SOS / Nátlak",
        "enabledHelp": "Umožní núdzovým PIN kódom, nastaveným zdrojom, gestám karty a hardvérovým panelom vytvárať incidenty SOS / Nátlak.",
        "defaultDuressBehavior": "Predvolené správanie Nátlaku",
        "defaultDuressBehaviorHelp": "Tichý nátlak udržiava bežné plochy alarmu pokojné, pričom upozorňuje dôveryhodné ciele.",
        "defaultSosBehavior": "Predvolené správanie SOS",
        "defaultSosBehaviorHelp": "Hlasná panika je určená pre výslovné núdzové signály a dá sa nastaviť tak, aby spustila alarm.",
        "blockAudibleDuringDuress": "Udržiavať automatizácie počas nátlaku ticho",
        "blockAudibleDuringDuressHelp": "Kým je aktívny incident nátlaku, automatizácie preskakujú kroky, ktoré vydávajú zvuk, napríklad sirény, reproduktory a hovorené správy. Svetlá, webhooky a upozornenia sa stále vykonávajú. Ak to vypnete, automatizácia by mohla spustiť sirénu a prezradiť, že niekto požiadal o pomoc.",
        "unknownSoundTitle": "RUBISE nevie povedať, či tieto kroky vydávajú zvuk",
        "unknownSoundBody": "Tieto kroky automatizácie sa počas nátlaku stále vykonávajú. Ak niektorý ovláda sirénu alebo reproduktor, mohol by prezradiť, že niekto požiadal o pomoc. Skontrolujte každý a odstráňte kroky, ktoré vydávajú zvuk.",
        "unknownSoundMore": "A ďalších: {{count}}.",
        "unknownSoundMore_one": "A ďalší: {{count}}.",
        "unknownSoundMore_few": "A ďalšie: {{count}}.",
        "includeDuressDetailsInEvents": "Zahrnúť podrobnosti nátlaku do udalostí",
        "includeDuressDetailsInEventsHelp": "Predvolene vypnuté, takže udalosti Home Assistant, MQTT a uzly ESPHome zobrazujú incident nátlaku ako bežné tiché SOS. Zapnite to iba pri súkromnom monitorovaní: čokoľvek prihlásené na odber udalostí Home Assistant alebo MQTT by potom mohlo vidieť, že sa použil nátlak. Reakcie „SOS uzavreté“ sa pri incidente nátlaku nikdy nespúšťajú, ani keď je to zapnuté."
      },
      "incident": {
        "title": "Stav aktuálneho incidentu",
        "none": "Žiadny aktívny incident SOS.",
        "activeTitle": "Aktívny núdzový incident",
        "acknowledgedTitle": "Núdzový incident potvrdený",
        "started": "Začiatok {{time}}",
        "source": "Zdroj: {{source}}",
        "clearHelp": "Uzavretie zastaví opakované upozornenia a zaznamená, kto núdzu vyriešil.",
        "acknowledgedBy": "Potvrdil {{actor}} o {{time}}",
        "acknowledgeHelp": "Potvrdenie zaznamenáva, že správca incident videl. Incident zostáva aktívny, kým sa neuzavrie.",
        "acknowledgeDialogHelp": "Na potvrdenie tohto incidentu zadajte PIN správcu alebo zapnutý ovládací PIN incidentov SOS.",
        "acknowledgeAdminPinHelp": "Zadajte PIN správcu alebo platný ovládací PIN incidentov SOS, ktorý smie potvrdzovať incidenty.",
        "clearAdminPinHelp": "Zadajte PIN správcu alebo platný ovládací PIN incidentov SOS, ktorý smie uzatvárať incidenty."
      },
      "pins": {
        "title": "Nastavenia PIN",
        "duressTitle": "PIN Nátlaku",
        "duressDescription": "Použite, keď je niekto nútený odstrážiť alarm. Systém môže vyzerať, že odstrážil normálne, kým sú dôveryhodné kontakty potichu upozornené a zaznamená sa incident Nátlaku.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Použite na výslovnú paniku alebo núdzovú aktiváciu. Podľa vybraného správania môže vytvoriť hlasnú paniku, spustiť alarm alebo vytvoriť núdzu len ako incident.",
        "defaultWarning": "Predvolené núdzové PIN kódy sa ľahko uhádnu. Pred spoľahnutím sa na režim SOS / Nátlak zmeňte PIN Nátlaku, PIN SOS a ovládací PIN incidentov SOS, alebo zaškrtnite „Rozumiem“, aby ste povolili predvolené PIN kódy na testovanie.",
        "newDuressPin": "Nový PIN Nátlaku",
        "newSosPin": "Nový PIN SOS",
        "duressDefaultPin": "Predvolený PIN Nátlaku: {{pin}}",
        "sosDefaultPin": "Predvolený PIN SOS: {{pin}}",
        "defaultPinHelp": "Pred spoľahnutím sa na núdzový režim tento PIN zmeňte. Predvolené núdzové PIN kódy sa pred zapnutím musia zmeniť alebo výslovne potvrdiť.",
        "confirmDefaultPin": "Rozumiem a povoľujem predvolené núdzové PIN kódy",
        "incidentControlSection": "Ovládanie incidentu",
        "incidentControlTitle": "Ovládací PIN incidentov SOS",
        "incidentControlDescription": "Voliteľný PIN na potvrdenie alebo uzavretie aktívneho incidentu SOS/Nátlak z bežnej klávesnice alarmu. Tento PIN nespúšťa SOS. Funguje len počas aktívneho incidentu SOS/Nátlak.",
        "incidentControlDefaultPin": "Predvolený ovládací PIN incidentov SOS: {{pin}}",
        "incidentControlMode": "Keď sa tento PIN zadá",
        "incidentControlModeHelp": "Vyberte, čo tento PIN robí počas aktívneho incidentu SOS/Nátlak.",
        "incidentControlModeHelpAcknowledgeThenClear": "Prvé platné zadanie potvrdí aktívny incident a pozastaví pripomenutia. Druhé platné zadanie ho uzavrie.",
        "incidentControlModes": {
          "disabled": "Nerobiť nič / Vypnuté",
          "acknowledge": "Potvrdiť incident",
          "clear": "Uzavrieť incident",
          "acknowledgeThenClear": "Najprv potvrdiť, pri druhom zadaní uzavrieť"
        },
        "newIncidentControlPin": "Nový ovládací PIN incidentov SOS",
        "adminPinDialogHelp": "Na autorizáciu tejto zmeny núdzového PIN zadajte existujúci PIN správcu.",
        "defaultPinChanged": "Predvolený PIN bol zmenený.",
        "offWarning": "SOS / Nátlak je vypnuté, takže tieto PIN kódy zatiaľ nič nerobia."
      },
      "notifications": {
        "title": "Upozornenia a eskalácia",
        "severity": "Závažnosť",
        "severityHelp": "Určuje, ako existujúci systém upozornení doručuje upozornenia SOS/Nátlak vrátane pravidiel zvuku, vibrácií a vynútenia hlasitosti pre jednotlivé zariadenia.",
        "repeatUntil": "Opakovať upozornenia",
        "repeatUntilHelp": "Určuje, kedy sa núdzové pripomenutia zastavia.",
        "repeatInterval": "Interval opakovania (sekundy)",
        "repeatIntervalHelp": "Minimálne 30 sekúnd. Predvolená hodnota je 300 sekúnd.",
        "groupsHelp": "Skupiny upozornení, ktoré dostávajú incidenty SOS / Nátlak.",
        "devicesHelp": "Priame zariadenia na upozornenia, ktoré dostávajú incidenty SOS / Nátlak.",
        "volumeOverrideTitle": "Vynútenie hlasitosti",
        "volumeOverrideHint": "Vynútenie hlasitosti sa riadi pre každé zariadenie v časti Upozornenia > Zariadenia.",
        "openDevices": "Otvoriť zariadenia na upozornenia",
        "peopleLabel": "Osoby na upozornenie",
        "peopleHelp": "Každá osoba je upozornená na všetkých telefónoch, ktoré jej boli priradené. Telefón s oboma aplikáciami je upozornený iba raz, prostredníctvom aplikácie RUBISE.",
        "personNoPhone": "Nie je priradený žiadny telefón. Priraďte ho v sekcii Používatelia.",
        "noPeople": "Zatiaľ nie sú povolení žiadni používatelia. Pridajte osoby v sekcii Používatelia.",
        "moreTargets": "Ďalšie ciele",
        "moreTargetsCount": "Ďalšie ciele (vybrané: {{count}})",
        "moreTargetsCount_one": "Ďalšie ciele (vybrané: {{count}})",
        "moreTargetsCount_few": "Ďalšie ciele (vybrané: {{count}})",
        "moreTargetsHelp": "Skupiny oznámení a jednotlivé telefóny pre inštalácie, ktoré nie sú založené na osobách.",
        "volumeOverrideCompanionHint": "Platí iba pre telefóny s aplikáciou Companion a nastavuje sa pre každé zariadenie v Oznámenia > Zariadenia. Telefóny s aplikáciou RUBISE používajú zvuk poplachu nastavený v aplikácii."
      },
      "repeat": {
        "never": "Neopakovať",
        "acknowledged": "Do potvrdenia",
        "cleared": "Do uzavretia"
      },
      "sources": {
        "title": "Núdzové zdroje",
        "description": "Vyhradené senzory a hardvérové vstupy môžu vytvárať incidenty SOS / Nátlak bez toho, aby sa stali bežnými ovládacími prvkami alarmu.",
        "addTitle": "Pridať núdzový zdroj",
        "editTitle": "Upraviť núdzový zdroj",
        "profile": "Profil",
        "behavior": "Správanie",
        "participation": "Účasť v alarme",
        "emergencyOnly": "Zdroj len pre núdzové situácie",
        "alsoAlarmSensor": "Aj senzor alarmu",
        "emergencyOnlyHelp": "Zdroje len pre núdzové situácie sa presunú do skrytej nespúšťajúcej zóny SOS. Možnosť Aj senzor alarmu použite, len ak sa má tento istý vstup zúčastňovať aj v bežných režimoch alarmu."
      },
      "actions": {
        "acknowledge": "Potvrdiť",
        "clearIncident": "Uzavrieť incident",
        "setDuressPin": "Nastaviť PIN Nátlaku",
        "setSosPin": "Nastaviť PIN SOS",
        "addSource": "Pridať zdroj",
        "testDuress": "Testovať incident Nátlaku",
        "testSos": "Testovať incident SOS",
        "setIncidentControlPin": "Nastaviť ovládací PIN SOS"
      },
      "recent": {
        "title": "Nedávne incidenty",
        "empty": "Žiadne nedávne incidenty na zobrazenie.",
        "description": "Nedávna aktivita SOS/Nátlak sa zobrazuje pre rýchlu kontrolu. Auditné záznamy sa zachovajú aj po vymazaní tohto zoznamu.",
        "displayWindow": "Okno zobrazenia nedávnych incidentov",
        "displayWindowHelp": "Určuje, ako dlho uzavreté incidenty zostanú viditeľné v tomto zozname. Auditné záznamy neodstráni.",
        "displayWindow7": "7 dní",
        "displayWindow14": "14 dní",
        "displayWindow30": "30 dní",
        "displayWindowAll": "Všetko",
        "clear": "Vymazať nedávne incidenty",
        "clearConfirmTitle": "Vymazať nedávne incidenty?",
        "clearConfirmBody": "Tým sa uzavreté incidenty iba skryjú v zozname nedávnych incidentov SOS / Nátlak. Auditné záznamy a história alarmu sa zachovajú.",
        "emptyAfterClear": "Uzavreté incidenty sa stále uchovávajú v auditnej histórii."
      },
      "audit": {
        "sos_triggered": "Incident vytvorený",
        "sos_cleared": "Incident uzavretý",
        "sos_acknowledged": "Incident potvrdený",
        "sos_pin_changed": "PIN SOS zmenený",
        "duress_pin_changed": "PIN Nátlaku zmenený",
        "sos_clear_policy_changed": "Pravidlo uzavretia zmenené",
        "ack_clear_pin_changed": "Ovládací PIN incidentov SOS zmenený",
        "sos_acknowledged_by_incident_control_pin": "Incident potvrdený ovládacím PIN incidentov SOS",
        "sos_cleared_by_incident_control_pin": "Incident uzavretý ovládacím PIN incidentov SOS",
        "sos_incident_control_pin_rejected": "Ovládací PIN incidentov SOS odmietnutý",
        "sos_notification_action_rejected": "Akcia upozornenia SOS odmietnutá",
        "sos_audible_action_blocked": "Krok automatizácie utlmený počas nátlaku"
      },
      "errors": {
        "pinMin6": "Núdzový PIN musí mať aspoň 6 číslic",
        "pickSource": "Najprv vyberte spravovaný núdzový zdroj",
        "confirmDefaultDuressPin": "Zmeňte PIN Nátlaku alebo zaškrtnite „Rozumiem“ pred zapnutím PIN Nátlaku.",
        "confirmDefaultSosPin": "Zmeňte PIN SOS alebo zaškrtnite „Rozumiem“ pred zapnutím PIN SOS.",
        "confirmDefaultIncidentControlPin": "Zmeňte ovládací PIN incidentov SOS alebo zaškrtnite „Rozumiem“ pred jeho zapnutím."
      },
      "haEvents": {
        "title": "Udalosti Home Assistant",
        "description": "Incidenty SOS/Nátlak vysielajú aj udalosti Home Assistant, aby pokročilí používatelia mohli vytvárať automatizácie mimo RUBISE Home Alarm.",
        "expand": "Zobraziť názvy udalostí"
      },
      "incidents": {
        "duressCreated": "Incident Nátlaku vytvorený",
        "sosCreated": "Incident SOS vytvorený",
        "cleared": "Incident SOS uzavretý",
        "acknowledged": "Incident SOS potvrdený",
        "event": "Udalosť SOS / Nátlak",
        "testIncident": "Testovací incident",
        "sourceLine": "Zdroj: {{source}}",
        "actorLine": "Zdroj: {{source}} · Vykonal: {{actor}}",
        "statusCreated": "Aktívny",
        "statusAcknowledged": "Potvrdený",
        "statusCleared": "Uzavretý",
        "acknowledgeAdminPinHelp": "Zadajte PIN správcu alebo platný ovládací PIN incidentov SOS, ktorý smie potvrdzovať incidenty.",
        "clearAdminPinHelp": "Zadajte PIN správcu alebo platný ovládací PIN incidentov SOS, ktorý smie uzatvárať incidenty.",
        "statusHeldBack": "Utlmené"
      },
      "readiness": {
        "title": "Núdzová pripravenosť",
        "description": "Tento kontrolný zoznam použite predtým, než sa spoľahnete na SOS / Nátlak v skutočnej núdzi. Je to len sprievodca; backend stále vynucuje všetky bezpečnostné pravidlá.",
        "readyBadge": "Pripravené",
        "summaryReady": "Základné nastavenia SOS / Nátlak vyzerajú pripravené.",
        "summaryWarnings": "Položiek, ktoré môžu vyžadovať kontrolu, kým sa na to spoľahnete: {{count}}.",
        "summaryWarnings_one": "Položka, ktorá môže vyžadovať kontrolu, kým sa na to spoľahnete: {{count}}.",
        "summaryWarnings_few": "Položky, ktoré môžu vyžadovať kontrolu, kým sa na to spoľahnete: {{count}}.",
        "privacyTitle": "Súkromie tichého nátlaku",
        "privacyDesc": "Tichý nátlak udržiava bežné plochy alarmu pokojné. Rozhranie správcu/konfigurácie môže stále zobrazovať incidenty pre bezpečnosť a audit.",
        "systemEnabledTitle": "SOS / Nátlak zapnuté",
        "systemEnabledDesc": "Núdzové PIN kódy, zdroje, gestá a zámery panelov môžu vytvárať incidenty.",
        "systemDisabledTitle": "SOS / Nátlak vypnuté",
        "systemDisabledDesc": "Núdzové signály nevytvoria incidenty SOS / Nátlak, kým sa funkcia nezapne.",
        "duressReadyTitle": "PIN Nátlaku pripravený",
        "duressReadyDesc": "PIN Nátlaku je zapnutý a nepoužíva predvolený núdzový PIN.",
        "duressDefaultTitle": "PIN Nátlaku je stále predvolený",
        "duressDefaultDesc": "Pred použitím v praxi PIN Nátlaku zmeňte alebo výslovne potvrďte predvolený.",
        "duressDisabledTitle": "PIN Nátlaku vypnutý",
        "duressDisabledDesc": "Nátlak vynúteného odstrážiť cez PIN je vypnutý. Ostatné núdzové zdroje sa stále dajú použiť, ak sú zapnuté.",
        "sosReadyTitle": "PIN SOS pripravený",
        "sosReadyDesc": "PIN SOS je zapnutý a nepoužíva predvolený núdzový PIN.",
        "sosDefaultTitle": "PIN SOS je stále predvolený",
        "sosDefaultDesc": "Pred použitím v praxi PIN SOS zmeňte alebo výslovne potvrďte predvolený.",
        "sosDisabledTitle": "PIN SOS vypnutý",
        "sosDisabledDesc": "Výslovná núdzová aktivácia cez PIN SOS je vypnutá. Ostatné núdzové zdroje sa stále dajú použiť, ak sú zapnuté.",
        "notificationsReadyTitle": "Upozornenia dostupné",
        "notificationsReadyDesc": "SOS / Nátlak môže používať existujúci systém upozornení a pravidlá doručovania zariadení.",
        "notificationsDisabledTitle": "Upozornenia vypnuté",
        "notificationsDisabledDesc": "Núdzové incidenty sa môžu stále zaznamenávať, ale upozornenia sa nemusia nikoho dotknúť.",
        "targetsReadyTitle": "Ciele upozornení vybrané",
        "targetsReadyDesc": "Nastavené skupiny alebo zariadenia dostanú upozornenia SOS / Nátlak.",
        "targetsMissingTitle": "Nie sú vybrané žiadne ciele SOS / Nátlak",
        "targetsMissingDesc": "Vyberte aspoň jednu skupinu alebo zariadenie na upozornenia, aby boli dôveryhodné kontakty upozornené.",
        "testReadyTitle": "Test nedávno odoslaný",
        "testReadyDesc": "V auditnom zázname existuje test SOS / Nátlak z konfiguračného panela.",
        "testMissingTitle": "Nenašiel sa žiadny nedávny test",
        "testMissingDesc": "Po nastavení cieľov a správania doručovania zariadení odošlite testovací incident.",
        "repeatReadyTitle": "Opakované pripomenutia zapnuté",
        "repeatReadyDesc": "Aktívne incidenty sa budú opakovať do nastavenej podmienky zastavenia.",
        "repeatOffTitle": "Opakované pripomenutia vypnuté",
        "repeatOffDesc": "Núdzové upozornenia sa odošlú raz, pokiaľ nenastane iná akcia incidentu.",
        "clearProtectedTitle": "Uzavretie vyžaduje PIN správcu",
        "clearProtectedDesc": "Uzavretie aktívneho incidentu vyžaduje potvrdenie správcom.",
        "clearUnprotectedTitle": "Uzavretie nevyžaduje PIN správcu",
        "clearUnprotectedDesc": "Incidenty sa dajú z tohto panela uzavrieť bez zadania PIN správcu.",
        "sourcesReadyTitle": "Núdzové zdroje nastavené",
        "sourcesReadyDesc": "Incidenty môže vytvárať aspoň jeden vyhradený senzor alebo hardvérový zdroj.",
        "sourcesMissingTitle": "Žiadne núdzové zdroje nie sú nastavené",
        "sourcesMissingDesc": "To je v poriadku, ak používate iba núdzové PIN kódy alebo gestá karty.",
        "warningBadgeOne": "1 položka",
        "warningBadgeMany": "{{count}} položiek",
        "warningBadgeMany_one": "{{count}} položka",
        "warningBadgeMany_few": "{{count}} položky",
        "summaryWarningOne": "1 položka môže vyžadovať kontrolu, kým sa na to spoľahnete."
      },
      "testing": {
        "title": "Testovanie a náhľad doručenia",
        "summary": "Zobrazte, kto bude upozornený, a odošlite zámerné testovacie incidenty.",
        "description": "Použite to predtým, než sa spoľahnete na SOS / Nátlak. Testy vytvárajú auditné záznamy, ale sú označené ako testy konfiguračného panela.",
        "severity": "Závažnosť",
        "targets": "Upozorní",
        "repeat": "Pravidlá opakovania",
        "lastTest": "Posledný test",
        "noLastTest": "Zatiaľ nebol odoslaný žiadny testovací incident",
        "lastTestBadge": "Testované",
        "noTestBadge": "Netestované",
        "noTargets": "Nie sú vybrané žiadne ciele",
        "moreTargets": "+ ďalších {{count}}",
        "moreTargets_one": "+ ďalší {{count}}",
        "moreTargets_few": "+ ďalšie {{count}}",
        "deliveryTitle": "Správanie doručovania zariadení",
        "deliveryDesc": "SOS / Nátlak používa existujúci systém upozornení vrátane nastavení zvuku, vibrácií, jazyka a vynútenia hlasitosti pre jednotlivé zariadenia.",
        "confirm": "Tým sa odošlú skutočné upozornenia všetkým, ktorí dostávajú incidenty SOS / Nátlak, a vytvorí sa testovací incident. Keď skončíte, uzavrite ho.",
        "send": "Odoslať test"
      },
      "escalation": {
        "summary": "Eskalácia SOS / Nátlak sa nastavuje v Upozorneniach. Spustí sa, len ak incident zostane aktívny po oneskorení eskalácie.",
        "openSettings": "Otvoriť nastavenia eskalácie"
      },
      "acknowledgement": {
        "title": "Správanie potvrdenia",
        "description": "Potvrdenie potvrdzuje, že incident bol videný. Núdzu samo o sebe neuzavrie.",
        "stopReminders": "Potvrdenie zastaví opakované pripomenutia",
        "stopRemindersHelp": "Predvolene zapnuté. Incident zostáva aktívny, ale pripomenutia sa po potvrdení zastavia.",
        "stopEscalation": "Potvrdenie zastaví eskaláciu",
        "stopEscalationHelp": "Predvolene vypnuté. Nechajte eskaláciu aktívnu, pokiaľ váš postup nepovažuje potvrdenie za dostatočné na zastavenie eskalácie.",
        "sendConfirmation": "Odoslať potvrdenie o potvrdení",
        "sendConfirmationHelp": "Odoslať výsledné potvrdenie späť zariadeniu, ktoré incident potvrdilo, keď sú zapnuté interaktívne potvrdenia.",
        "requirePin": "Vyžadovať PIN na potvrdenie",
        "requirePinHelp": "Ak je zapnuté, potvrdenie z tohto panela vyžaduje PIN správcu alebo zapnutý ovládací PIN incidentov SOS."
      },
      "recipients": {
        "title": "Kto sa dozvie",
        "noOneElse": "Nikto iný by sa nedozvedel. Pridajte ďalší telefón alebo osobu.",
        "noOneElseHelp": "Stále môžete uložiť. Domácnosť s jednou osobou sa môže spoliehať na sirény alebo automatizácie.",
        "affected": "Ovplyvňuje: {{ways}}",
        "checking": "Kontroluje sa, kto by sa dozvedel...",
        "unavailable": "Nepodarilo sa skontrolovať, kto by sa dozvedel.",
        "unavailableHelp": "Toto nepotvrdzuje, že by sa niekto dozvedel.",
        "nobodyElse": "Nikto iný",
        "viaEscalation": "{{name}} (neskôr, ak sa neuzavrie)",
        "noWays": "Zatiaľ nie je zapnutý žiadny spôsob spustenia SOS.",
        "phoneWay": "Tlačidlo SOS na zariadení {{name}}",
        "pill": "Skontrolovať, kto sa dozvie",
        "personNoPhone": "Používateľ {{name}} nemá telefón, ktorý by mohol prijímať poplachové oznámenia.",
        "personDisabled": "Používateľ {{name}} je zakázaný alebo už neexistuje."
      },
      "guide": {
        "howItEnds": "Na ukončenie incidentu zadajte bežný PIN na nástennom paneli alebo klávesnici, aj keď alarm už ukazuje Odstrážené.",
        "open": "Sprievodné nastavenie",
        "stepOf": "Krok {{step}} z {{total}}: {{title}}",
        "stepStart": "Ako sa spustí",
        "stepAction": "Čo robí",
        "stepWho": "Kto sa dozvie",
        "stepTest": "Bezpečný test",
        "testHelp": "Odošle testovacie oznámenie na tieto telefóny. Žiadna siréna, žiadny alarm a žiadny incident.",
        "testSend": "Odoslať test",
        "checkReceipts": "Skontrolovať potvrdenia",
        "sent": "Odoslané",
        "received": "Prijaté",
        "unknown": "Nepotvrdené",
        "failed": "Neprijaté",
        "cooldown": "Počkajte niekoľko sekúnd a skúste to znova.",
        "testFailed": "Test sa nepodarilo odoslať."
      }
    },
    "setupWizard": {
      "title": "Sprievodca nastavením alarmu",
      "description": "Nastavte používateľov, zóny, režimy, ciele upozornení, telefóny s aplikáciou RUBISE, SOS, Zariadenia/kamery a mapu senzorov — s úplnými kartami na jedno kliknutie.",
      "loading": "Načítava sa stav nastavenia...",
      "exit": "Zavrieť",
      "back": "Späť",
      "next": "Ďalej",
      "skip": "Zatiaľ preskočiť",
      "finish": "Dokončiť kontrolu nastavenia",
      "notCompleted": "Sprievodca nastavením ešte nebol dokončený.",
      "lastCompleted": "Naposledy dokončené: {{time}}",
      "stepProgress": "Krok {{current}} z {{total}}",
      "testResult": "{{status}} o {{time}}",
      "overviewPrompt": {
        "title": "Dokončiť sprievodné nastavenie alarmu",
        "description": "Krátky sprievodca skontroluje používateľov, zóny, režimy zastrážení, upozornenia, telefóny s aplikáciou RUBISE, SOS / Nátlak, históriu, Zariadenia/kamery a spôsob pridávania senzorov.",
        "start": "Spustiť sprievodné nastavenie",
        "dismiss": "Zavrieť"
      },
      "status": {
        "ready": "Pripravené",
        "warning": "Vyžaduje kontrolu",
        "missing": "Chýba",
        "optional": "Voliteľné",
        "skipped": "Preskočené"
      },
      "overall": {
        "ready": {
          "title": "Nastavenie vyzerá pripravené",
          "description": "Povinné kontroly nastavenia alarmu prešli. Voliteľné položky možno doladiť neskôr."
        },
        "warning": {
          "title": "Nastavenie je použiteľné, ale s položkami na kontrolu",
          "description": "Nechýba žiadna povinná položka nastavenia, ale jednu alebo viac oblastí treba pred spoľahnutím sa na systém otestovať alebo skontrolovať."
        },
        "missing": {
          "title": "Nastavenie ešte vyžaduje povinné položky",
          "description": "Dokončite chýbajúce položky, kým sa na RUBISE Home Alarm spoľahnete pri ochrane."
        }
      },
      "steps": {
        "users": {
          "short": "Používatelia",
          "title": "Používatelia a PIN kódy",
          "description": "Uistite sa, že aspoň jeden zapnutý správca môže spravovať a obnoviť alarm.",
          "helper": "Vytvorte používateľa-správcu s PIN alebo podporovaným prístupovým údajom. Hodnoty PIN sa zapisujú cez rovnaké zabezpečené API používateľov ako na karte Používatelia."
        },
        "zones": {
          "short": "Zóny",
          "title": "Zóny alarmu",
          "description": "Vytvorte bežné oblasti alarmu, do ktorých senzory patria.",
          "helper": "Zóny používajte pre skutočné pokrytie alarmom. Oblasti len na upozornenia a len pre SOS zostávajú oddelené od bežného spúšťania alarmu."
        },
        "sensors": {
          "short": "Senzory",
          "title": "Senzory",
          "description": "Skontrolujte spravované senzory a priraďte zapnuté senzory do bežných zón alarmu.",
          "helper": "Senzory sa nastavujú v plnej karte Senzory, aby párovanie, väzby a fronty kontroly zostali viditeľné."
        },
        "modes": {
          "short": "Režimy",
          "title": "Režimy zastrážení",
          "description": "Potvrďte, že Zastrážiť doma alebo Zastrážiť preč chráni aspoň jednu bežnú zónu.",
          "helper": "Skontrolujte, ktoré zóny sa zúčastňujú v každom režime zastrážení. Sprievodca iba kontroluje pripravenosť; alarm nezastráži."
        },
        "notifications": {
          "short": "Ciele",
          "title": "Ciele upozornení",
          "description": "Nastavte aspoň jedno zapnuté zariadenie alebo skupinu upozornení (služby notify Home Assistant, HTML5 alebo iné ciele).",
          "helper": "Tento krok použite pre všeobecné služby notify a skupiny. Telefóny s aplikáciou RUBISE sa nastavujú v ďalšom kroku v časti Zariadenia."
        },
        "notification_test": {
          "short": "Test upozornení",
          "title": "Test doručenia upozornení",
          "description": "Odošlite bezpečné testovacie upozornenie na nastavenie, aby ste potvrdili, že doručovanie funguje.",
          "helper": "Odošle sa iba testovacia správa. Nespustí alarm, SOS / Nátlak, Upozornenia senzorov ani recepty."
        },
        "history_card": {
          "short": "História/karta",
          "title": "História a Inteligentná karta alarmu",
          "description": "Uistite sa, že máte prehľadný každodenný ovládací prvok a spôsob kontroly histórie.",
          "helper": "Prehľad je dashboard stavu. Inteligentná karta alarmu je ovládací prvok a História je podrobný záznam udalostí."
        },
        "review": {
          "short": "Kontrola",
          "title": "Kontrola pripravenosti",
          "description": "Skontrolujte súhrn nastavenia a dokončite sprievodcu.",
          "helper": "Dokončenie sprievodcu uloží snímku pripravenosti pre rozhranie. Nemení stav ani správanie alarmu."
        },
        "welcome": {
          "short": "Vitajte",
          "title": "Vitajte",
          "description": "Začnite základmi a pokročilú konfiguráciu majte na jedno kliknutie.",
          "helper": "Tohto sprievodcu použite pri prvom nastavení. Plné karty otvorte vždy, keď potrebujete podrobné ladenie."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Nátlak",
          "description": "Skontrolujte núdzové PIN kódy, tichý nátlak, správanie paniky a ciele upozornení.",
          "helper": "SOS / Nátlak je voliteľné, ale núdzové správanie by malo byť premyslené, kým sa naň niekto spoľahne."
        },
        "mobile": {
          "short": "Telefóny",
          "title": "Aplikácia RUBISE / mobilné telefóny",
          "description": "Zaregistrujte telefóny Companion, aby sa stali cieľmi upozornení a neskôr mohli odomykať zabezpečené akcie telefónu.",
          "helper": "Telefóny sa zapisujú v časti Zariadenia → Zariadenia na upozornenia. Tento krok nenastavuje cloudový App Check."
        },
        "devices": {
          "short": "Zariadenia",
          "title": "Zariadenia a kamery",
          "description": "Centrum Zariadenia použite pre telefóny, kamery, akcie alarmu, zdroje udalostí a nástroje životného cyklu.",
          "helper": "Tu zapísané kamery vytvoria spravované Senzory kamier, ktoré neskôr priradíte v Senzoroch alebo Zónach."
        },
        "sensors_guide": {
          "short": "Mapa senzorov",
          "title": "Ako senzory vstupujú do RUBISE",
          "description": "Senzory žijú v karte Senzory. RF Bridge, Správca MQTT, Správca ESPHome a Kamery do tohto registra prispievajú každý inak.",
          "helper": "Tento krok vysvetľuje mapu. Nepáruje hardvér ani neupravuje záznamy senzorov."
        }
      },
      "actions": {
        "openUsers": "Otvoriť používateľov",
        "openZones": "Otvoriť zóny",
        "openSensors": "Otvoriť senzory",
        "openRfBridge": "Otvoriť RF Bridge",
        "openModes": "Otvoriť režimy",
        "openNotifications": "Otvoriť upozornenia",
        "sendTestNotification": "Odoslať testovacie upozornenie",
        "openRecipes": "Otvoriť recepty",
        "openAlarmCard": "Otvoriť kartu alarmu",
        "openHistory": "Otvoriť históriu",
        "openOverview": "Otvoriť prehľad",
        "openDevices": "Otvoriť zariadenia",
        "saveUser": "Uložiť používateľa",
        "updateUser": "Aktualizovať používateľa",
        "saveZone": "Uložiť zónu",
        "saveMode": "Uložiť režim",
        "saveNotifyTarget": "Uložiť cieľ",
        "saveNotificationGroup": "Uložiť skupinu",
        "saveHistoryCard": "Uložiť nastavenia histórie a karty",
        "openSos": "Otvoriť SOS / Nátlak",
        "saveSos": "Uložiť základy SOS / Nátlak",
        "openTab": "Otvoriť kartu",
        "markReviewed": "Označiť ako skontrolované",
        "openMqttManager": "Otvoriť správcu MQTT",
        "openEsphomeManager": "Otvoriť správcu ESPHome",
        "openMobileDevices": "Otvoriť zariadenia (telefóny)",
        "openCameras": "Otvoriť kamery",
        "openAlarmActions": "Otvoriť akcie alarmu"
      },
      "fields": {
        "testTarget": "Otestovať cieľ",
        "severity": "Otestovať závažnosť",
        "userToEdit": "Používateľ na úpravu",
        "createNewUser": "Vytvoriť nového používateľa",
        "userName": "Meno používateľa",
        "role": "Rola",
        "userEnabled": "Používateľ zapnutý",
        "pin": "PIN",
        "confirmPin": "Potvrdiť PIN",
        "adminPin": "PIN správcu",
        "zoneToEdit": "Zóna na úpravu",
        "createNewZone": "Vytvoriť novú zónu",
        "zoneName": "Názov zóny",
        "zoneSensors": "Senzory v tejto zóne",
        "sensorToEdit": "Senzor na úpravu",
        "createNewSensor": "Vytvoriť nový senzor",
        "sensorSource": "Zdroj senzora",
        "sensorId": "ID senzora",
        "sensorIdHelper": "Použite stabilné ID z malých písmen, napríklad entry_door.",
        "sensorName": "Názov senzora",
        "sensorType": "Typ senzora",
        "zone": "Zóna",
        "noZone": "Zatiaľ bez zóny",
        "recommendedHaSensor": "Odporúčaný senzor Home Assistant",
        "chooseHaSensor": "Vyberte senzor Home Assistant",
        "entityId": "ID entity",
        "mqttTopic": "Topic MQTT",
        "mqttTopicHelper": "Použite topic pre jednotlivý senzor, ktorý publikuje stav tohto senzora.",
        "sensorEnabled": "Senzor zapnutý",
        "armMode": "Režim zastrážení",
        "modeLabel": "Názov režimu",
        "triggerType": "Typ spustenia",
        "exitDelay": "Oneskorenie odchodu",
        "entryDelay": "Oneskorenie vstupu",
        "modeEnabled": "Režim zapnutý",
        "activeZones": "Aktívne zóny",
        "notificationsEnabled": "Upozornenia zapnuté",
        "notifyService": "Služba notify",
        "notifyServiceHelper": "Príklad: notify.mobile_app_pixel_9",
        "notifyName": "Názov cieľa",
        "notificationLanguage": "Jazyk upozornení",
        "targetEnabled": "Cieľ zapnutý",
        "groupName": "Názov skupiny",
        "actionType": "Typ akcie",
        "actionName": "Názov cieľa akcie",
        "actionEntityId": "ID entity akcie",
        "eventType": "Typ udalosti",
        "eventDataJson": "JSON údajov udalosti",
        "actionTarget": "Cieľ akcie",
        "testAction": "Otestovať akciu",
        "historyPanel": "Zapnúť panel Histórie",
        "cardResourceUrl": "URL zdroja Inteligentnej karty alarmu",
        "sosEnabled": "Zapnúť SOS / Nátlak",
        "defaultDuressBehavior": "Predvolené správanie Nátlaku",
        "defaultSosBehavior": "Predvolené správanie SOS"
      },
      "empty": {
        "noNotificationTargets": "Žiadne zapnuté ciele upozornení",
        "noneYet": "Zatiaľ žiadne",
        "noSensors": "Zatiaľ žiadne spravované senzory",
        "noZones": "Zatiaľ žiadne bežné zóny",
        "noActionTargets": "Zatiaľ žiadne ciele akcií"
      },
      "errors": {
        "loadFailed": "Stav sprievodného nastavenia sa nepodarilo načítať.",
        "saveFailed": "Priebeh sprievodného nastavenia sa nepodarilo uložiť.",
        "testFailed": "Testovacie nastavenie sa nepodarilo odoslať.",
        "nameRequired": "Názov je povinný.",
        "pinRequired": "PIN je povinný.",
        "pinMismatch": "Hodnoty PIN sa nezhodujú.",
        "adminPinRequired": "PIN správcu je povinný.",
        "userRequired": "Najprv vyberte používateľa.",
        "zoneNameRequired": "Názov zóny je povinný.",
        "sensorIdRequired": "ID senzora je povinné.",
        "sensorIdFormat": "ID senzora môže obsahovať písmená, číslice, podčiarkovníky a pomlčky.",
        "sensorNameRequired": "Názov senzora je povinný.",
        "entityRequired": "ID entity je povinné.",
        "topicRequired": "Topic MQTT je povinný.",
        "notifyServiceRequired": "Služba notify je povinná.",
        "groupNameRequired": "Názov skupiny je povinný.",
        "eventTypeRequired": "Typ udalosti je povinný.",
        "jsonRequired": "Údaje udalosti musia byť platný JSON. Ak nie sú potrebné žiadne údaje, použite {}.",
        "actionTargetRequired": "Najprv vyberte cieľ akcie."
      },
      "metrics": {
        "users": "Používatelia",
        "admins": "Správcovia",
        "admin_credentials": "Prístupové údaje správcu",
        "normal_zones": "Bežné zóny",
        "managed": "Spravované",
        "enabled": "Zapnuté",
        "assigned_enabled": "Priradené zapnuté",
        "unassigned_enabled": "Nepriradené zapnuté",
        "rf_bridge_paired": "RF spárované",
        "armed_home_sensors": "Senzory Zastrážiť doma",
        "armed_away_sensors": "Senzory Zastrážiť preč",
        "notifications_enabled": "Upozornenia zapnuté",
        "enabled_devices": "Zapnuté zariadenia",
        "groups": "Skupiny",
        "unavailable": "Nedostupné",
        "ok": "Výsledok",
        "target_type": "Typ cieľa",
        "target_id": "Cieľ",
        "sent_devices": "Odoslané zariadenia",
        "tested_at": "Testované",
        "alarm_reactions": "Reakcie alarmu",
        "action_targets": "Ciele akcií",
        "last_test": "Posledný test",
        "history_enabled": "História zapnutá",
        "smart_card_ready": "Inteligentná karta pripravená",
        "skipped": "Preskočené",
        "execution": "Vykonanie",
        "message": "Správa",
        "enabled_modes": "Zapnuté režimy",
        "armed_home_zones": "Zóny Zastrážiť doma",
        "armed_away_zones": "Zóny Zastrážiť preč",
        "sos_enabled": "SOS zapnuté",
        "duress_pin_enabled": "PIN Nátlaku",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Telefóny Companion",
        "pending_registrations": "Čakajúce registrácie",
        "active_registrations": "Aktívne registrácie",
        "managed_cameras": "Spravované kamery",
        "cameras": "Kamery",
        "devices_reviewed": "Skontrolované zariadenia",
        "enabled_managed": "Zapnuté senzory"
      },
      "readiness": {
        "ready": "Aktuálna konfigurácia túto kontrolu spĺňa.",
        "warning": "Táto oblasť je použiteľná, ale treba ju skontrolovať alebo otestovať.",
        "missing": "Táto povinná oblasť ešte vyžaduje nastavenie, kým sa spoľahnete na alarm.",
        "optional": "Tento krok je voliteľný pre nastavenia len s upozorneniami alebo ručné nastavenia.",
        "skipped": "Tento krok ste sa rozhodli zatiaľ preskočiť."
      },
      "saved": "Uložené. Sprievodca nastavením obnovil kontroly pripravenosti.",
      "welcome": {
        "title": "Nastavte RUBISE Home Alarm bez opustenia sprievodcu",
        "description": "Tento asistent vytvorí základných používateľov, zóny, režimy, ciele upozornení, cestu telefónu s aplikáciou RUBISE, kontrolu SOS / Nátlak, nastavenia histórie, pokyny k Zariadeniam/kamerám a orientáciu v senzoroch, ktoré používa zvyšok panela.",
        "principle": "Sprievodca zapisuje do rovnakej konfigurácie ako bežné karty. Samostatne ukladá iba priebeh nastavenia."
      },
      "lists": {
        "users": "Používatelia",
        "zones": "Zóny",
        "sensors": "Senzory",
        "notificationTargets": "Ciele upozornení",
        "actionTargets": "Ciele akcií",
        "credentials": "Metadáta opätovného prepojenia prístupových údajov",
        "companionTargets": "Ciele Companion aplikácie RUBISE",
        "cameras": "Spravované kamery"
      },
      "direct": {
        "users": {
          "title": "Vytvoriť alebo upraviť používateľa",
          "enabledHelp": "Vypnutí používatelia zostávajú uložení, ale nemôžu ovládať alarm.",
          "adminPinHelp": "Vyžaduje sa, keď existujúce chránené nastavenia vyžadujú potvrdenie správcom.",
          "firstAdminHelp": "Zatiaľ neexistuje žiadny správca RUBISE, takže prvého správcu môžete vytvoriť bez existujúceho PIN správcu. Profily správcu môžu meniť každé nastavenie a otvárať konfiguráciu z aplikácie. Na každodenné používanie priraďte profil Používateľ."
        },
        "zones": {
          "title": "Vytvoriť alebo upraviť bežnú zónu alarmu",
          "templates": {
            "entrance": "Vstup",
            "garage": "Garáž",
            "interior": "Interiér",
            "outdoor": "Vonku",
            "perimeter": "Obvod"
          }
        },
        "sensors": {
          "title": "Vytvoriť alebo upraviť spravovaný senzor",
          "enabledHelp": "Vypnuté senzory zostávajú uložené, ale nezúčastňujú sa režimov zastrážení.",
          "rfHelp": "Párovanie RF rieši karta RF Bridge, aby sa podrobnosti párovania pri kontrole nestratili."
        },
        "modes": {
          "title": "Nastaviť bežný režim zastrážení",
          "enabledHelp": "Vypnuté režimy zostávajú uložené, ale nie sú dostupné ako bežné akcie zastrážiť.",
          "advancedTitle": "Pokrytie režimu",
          "advancedHelp": "Vyberte, ktoré zóny tento režim chráni. Oneskorenia vstupu a odchodu sa zadávajú v sekundách."
        },
        "notifications": {
          "explanation": "Vytvorte zapnutý cieľ alebo skupinu upozornení, aby sa udalosti alarmu dostali k ľuďom.",
          "enabledHelp": "Vypnutie upozornení ponechá ciele uložené, ale zastaví bežné doručovanie.",
          "targetTitle": "Pridať službu notify alebo všeobecný cieľ",
          "targetEnabledHelp": "Vypnuté ciele zostávajú uložené, ale nepoužívajú sa na doručovanie.",
          "groupTitle": "Pridať skupinu upozornení",
          "groupsExisting": "Existujúce skupiny sú uvedené v časti Upozornenia > Skupiny.",
          "groupsEmpty": "Zatiaľ nie sú nastavené žiadne skupiny upozornení."
        },
        "actions": {
          "title": "Pridať bezpečný cieľ akcie",
          "entityHelp": "Použite ovládateľnú entitu Home Assistant, napríklad light.hall, switch.siren, scene.night alebo script.alert."
        },
        "history": {
          "explanation": "Zapnite Históriu a uistite sa, že zdroj Inteligentnej karty alarmu je dostupný pre dashboardy.",
          "historyHelp": "História ukladá podrobný záznam udalostí používaný na kontrolu a riešenie problémov.",
          "cardHelp": "Použite URL nainštalovaného zdroja Inteligentnej karty alarmu, pokiaľ kartu nehostujete inde."
        },
        "mobile": {
          "explanation": "Aplikácia RUBISE sa registruje v časti Zariadenia → Zariadenia na upozornenia. Po prepojení sa telefón stane cieľom upozornení a po kontrolách pripravenosti nastavenia môže neskôr odomykať zabezpečené akcie telefónu.",
          "statusTitle": "Stav registrácie telefónu",
          "empty": "Zatiaľ nie sú prepojené žiadne ciele upozornení Companion aplikácie RUBISE.",
          "pendingHelp": "Čakajúcich registrácií, ktoré čakajú na nastavenie správcom v Zariadeniach: {{count}}.",
          "pendingHelp_one": "Čakajúca registrácia, ktorá čaká na nastavenie správcom v Zariadeniach: {{count}}.",
          "pendingHelp_few": "Čakajúce registrácie, ktoré čakajú na nastavenie správcom v Zariadeniach: {{count}}.",
          "helper": "V prípade potreby povoľte používateľovi registráciu osobného telefónu a potom dokončite čakajúcu registráciu v Zariadenia → Zariadenia na upozornenia."
        },
        "devices": {
          "explanation": "Zariadenia sú centrom pre telefóny, kamery, akcie alarmu, zdroje udalostí a nástroje životného cyklu. Náročný zápis zostáva na tejto karte.",
          "hubTitle": "Centrum Zariadenia",
          "hubBody": "Zariadenia na upozornenia použite pre telefóny s aplikáciou RUBISE, Kamery pre zdroje detekcie, Akcie alarmu pre sirény/svetlá/skripty a Zdroje udalostí pre vlastný vstup.",
          "camerasTitle": "Kamery",
          "camerasBody": "Zapíšte kamery Home Assistant alebo ONVIF, zapnite kanály detekcie (napríklad Osoba) a výsledné Senzory kamier priraďte v Senzoroch alebo Zónach.",
          "camerasEmpty": "Zatiaľ žiadne spravované kamery."
        },
        "sensorsGuide": {
          "title": "Pridajte svoje senzory",
          "description": "Alarm reaguje len na senzory, ktoré pridáte. Vyberte, odkiaľ pochádzajú vaše.",
          "pathsTitle": "Odkiaľ senzory pochádzajú",
          "assignReminder": "Keď senzory existujú, priraďte ich do zón a overte, že Zastrážiť doma / Zastrážiť preč tieto zóny pokrýva.",
          "paths": {
            "sensors": {
              "title": "Karta Senzory",
              "body": "Pridajte binary sensory Home Assistant a ďalšie entity, skontrolujte nespravovaných kandidátov a upravte podrobnosti spravovaných senzorov."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Tu spárujte RF senzory. Spárované zariadenia sa zobrazia ako spravované RF senzory v karte Senzory."
            },
            "mqtt_manager": {
              "title": "Správca MQTT",
              "body": "Zapnite väzby MQTT a vyhľadávanie. Viazané topicy sa stanú spravovanými senzormi MQTT."
            },
            "esphome_manager": {
              "title": "Správca ESPHome",
              "body": "Vytvárajte a spravujte klávesnice, panely a čítačky prístupových údajov. Táto cesta je skôr o hardvéri/ovládaní než o dverných/okenných senzoroch."
            },
            "cameras": {
              "title": "Zariadenia → Kamery",
              "body": "Kanály detekcie kamier vytvárajú spravované Senzory kamier, ktoré po priradení môžu spúšťať alarm alebo upozornenia."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Ručný/vlastný senzor",
        "mqtt": "Topic stavu MQTT",
        "ha_entity": "Binary sensor Home Assistant"
      },
      "actionTypes": {
        "light": "Svetlo",
        "switch": "Spínač",
        "siren": "Siréna",
        "scene": "Scéna",
        "script": "Skript",
        "helper": "Pomocník",
        "custom_event": "Vlastná udalosť"
      },
      "testActions": {
        "turnOn": "Zapnúť",
        "turnOff": "Vypnúť",
        "toggle": "Prepnúť"
      },
      "sos": {
        "explanation": "SOS / Nátlak rieši signály len pre núdzové situácie. Nátlak je určený pre skryté situácie vynúteného odstrážiť; SOS je určené pre výslovnú paniku alebo postupy „pomoc hneď“.",
        "enabledHelp": "Umožní núdzovým PIN kódom, nastaveným zdrojom, gestám karty a hardvérovým panelom vytvárať incidenty SOS / Nátlak.",
        "duressPinHelp": "Predvolený PIN Nátlaku: {{pin}}. Použite, keď vás niekto núti odstrážiť; dôveryhodné kontakty možno upozorniť potichu.",
        "sosPinHelp": "Predvolený PIN SOS: {{pin}}. Použite na výslovnú núdzovú aktiváciu, hlasnú paniku, zaznamenanie len incidentu alebo spustenie alarmu podľa správania.",
        "defaultPinWarning": "Predvolené núdzové PIN kódy sa ľahko uhádnu. Pred spoľahnutím sa na režim SOS / Nátlak zmeňte oba PIN kódy alebo výslovne povoľte predvolené na testovanie.",
        "adminPinHelp": "Vyžaduje sa, pretože nastavenia SOS / Nátlak sú citlivé na bezpečnosť.",
        "behaviorGuide": "Sprievodca správaním",
        "targetsConfigured": "SOS / Nátlak má vybraných skupín upozornení: {{groups}} a priamych zariadení: {{devices}}.",
        "inheritsNotificationTargets": "Zatiaľ nie sú vybrané žiadne vyhradené ciele SOS / Nátlak. Stále môže používať existujúce nastavenia doručovania upozornení; dostupných zapnutých cieľov upozornení: {{count}}.",
        "inheritsNotificationTargets_one": "Zatiaľ nie sú vybrané žiadne vyhradené ciele SOS / Nátlak. Stále môže používať existujúce nastavenia doručovania upozornení; dostupný zapnutý cieľ upozornení: {{count}}.",
        "inheritsNotificationTargets_few": "Zatiaľ nie sú vybrané žiadne vyhradené ciele SOS / Nátlak. Stále môže používať existujúce nastavenia doručovania upozornení; dostupné zapnuté ciele upozornení: {{count}}.",
        "noNotificationTargets": "Zatiaľ nie sú nastavené žiadne zapnuté ciele upozornení. Pred spoľahnutím sa na upozornenia SOS / Nátlak pridajte cieľ upozornení."
      },
      "review": {
        "coreTitle": "Súhrn základného nastavenia",
        "optionalTitle": "Voliteľné pokročilé oblasti",
        "optionalDescription": "Tieto karty sú užitočné, ale na dokončenie prvého nastavenia nie sú povinné. Otvorte ich, keď vaše nastavenie potrebuje hlbšie ladenie.",
        "tabGuideTitle": "Čo robí každá karta",
        "tabGuideDescription": "Túto rýchlu mapu použite, keď potrebujete vedieť, kam nastavenie patrí.",
        "status": {
          "configured": "Nastavené",
          "reviewed": "Skontrolované",
          "notReviewed": "Neskontrolované",
          "available": "Dostupné",
          "disabled": "Vypnuté"
        },
        "optionalDetails": {
          "configured": "V tejto oblasti existuje konfigurácia.",
          "notConfigured": "Zatiaľ sa nenašlo žiadne nastavenie; skontrolujte iba vtedy, ak túto funkciu potrebujete.",
          "available": "Dostupné pre neskoršie nastavenie.",
          "disabled": "Funkcia je vypnutá alebo nedostupná."
        },
        "tabs": {
          "overview": {
            "title": "Prehľad",
            "description": "Dashboard stavu, súhrn pripravenosti, položky vyžadujúce pozornosť, nedávna aktivita a skratky."
          },
          "users": {
            "title": "Používatelia",
            "description": "Ľudia, PIN kódy správcov, prístupové údaje, zablokovanie PIN a prístup k účtom."
          },
          "modes": {
            "title": "Režimy",
            "description": "Zastrážiť doma, Zastrážiť preč, Noc, Dovolenka, oneskorenia a účasť zón."
          },
          "zones": {
            "title": "Zóny",
            "description": "Pomenované oblasti alarmu, napríklad vstup, obvod, interiér, garáž alebo vonku."
          },
          "sensors": {
            "title": "Senzory",
            "description": "Register spravovaných senzorov alarmu. Entity HA sa dajú pridať tu; RF, MQTT, ESPHome a Kamery do tohto zoznamu prispievajú každé."
          },
          "sensor_alerts": {
            "title": "Upozornenia senzorov",
            "description": "Pravidlá len na upozornenia, ktoré upozorňujú bez zmeny hlavného stavu alarmu."
          },
          "sos": {
            "title": "SOS / Nátlak",
            "description": "Tichý nátlak, správanie paniky, núdzové PIN kódy, zdroje, incidenty a testy."
          },
          "notifications": {
            "title": "Upozornenia",
            "description": "Zariadenia na upozornenia, skupiny, pravidlá, eskalácia, pripomenutia a šablóny správ."
          },
          "recipes": {
            "title": "Recepty",
            "description": "Reakcie alarmu, plánované akcie, plány dovolenky a skratky plánovača alarmu."
          },
          "devices": {
            "title": "Zariadenia",
            "description": "Zariadenia na upozornenia (telefóny s aplikáciou RUBISE), Kamery, Senzory alarmu, Akcie alarmu, Zdroje udalostí a nástroje životného cyklu."
          },
          "mqtt_manager": {
            "title": "Správca MQTT",
            "description": "Voliteľné publikovanie MQTT, príkazy, vyhľadávanie a senzory riadené MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrované párovanie RF, rozpoznávanie senzorov, fronty kontroly, diagnostika a import/export."
          },
          "esphome_manager": {
            "title": "Správca ESPHome",
            "description": "Vygenerované panely alarmu ESPHome, zámery klávesnice, panely a stav zariadení."
          },
          "alarm_card": {
            "title": "Karta alarmu",
            "description": "Nastavenie Inteligentnej karty alarmu, zdroje, správanie dashboardu a vizuálne možnosti karty."
          },
          "system": {
            "title": "Systém",
            "description": "Globálna konfigurácia, záloha/obnova, auditný záznam, sprievodné nastavenie a nástroje údržby."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Zapnuté",
        "disabled": "Vypnuté",
        "passwordSet": "PIN správcu alebo heslo konfigurácie",
        "adminPinOnly": "Iba PIN správcu"
      },
      "dialog": {
        "title": "Autorizovať zmenu konfigurácie",
        "description": "Zámok konfigurácie je zapnutý. Zadajte PIN správcu alebo heslo Zámku konfigurácie, aby sa táto jedna zmena použila.",
        "placeholder": "PIN správcu alebo heslo Zámku konfigurácie",
        "authorize": "Autorizovať zmenu",
        "invalidSecret": "Tento PIN správcu alebo heslo Zámku konfigurácie nebolo prijaté.",
        "lockedOut": "Zmeny konfigurácie sú po neúspešných pokusoch zamknuté na {{seconds}} s."
      },
      "system": {
        "title": "Zámok konfigurácie",
        "heading": "Vyžadovať autorizáciu pre každú zmenu konfigurácie",
        "description": "Keď je zapnutý, panel zostáva viditeľný, ale každé uloženie, odstránenie, schválenie párovania, import, reset alebo zmena nastavenia vyžaduje PIN správcu alebo heslo Zámku konfigurácie. Toto neodomyká reláciu.",
        "passwordStatus": "Spôsob autorizácie",
        "lastAuthorized": "Posledná autorizovaná zmena",
        "lockoutUntil": "Zmeny konfigurácie sú po neúspešných pokusoch o autorizáciu zamknuté do {{time}}.",
        "noAuthorizer": "Pred zapnutím vytvorte zapnutý PIN správcu alebo nastavte heslo Zámku konfigurácie.",
        "enable": "Zapnúť Zámok konfigurácie",
        "disable": "Vypnúť Zámok konfigurácie",
        "setPassword": "Nastaviť heslo konfigurácie",
        "changePassword": "Zmeniť heslo konfigurácie",
        "adminPin": "PIN správcu",
        "password": "Heslo konfigurácie",
        "confirmPassword": "Potvrdiť heslo",
        "editor": {
          "enable": "Zadajte PIN správcu. Pre budúce zmeny môžete nastaviť aj heslo Zámku konfigurácie.",
          "disable": "Zadajte PIN správcu na vypnutie Zámku konfigurácie. Voliteľné heslo konfigurácie ho samo vypnúť nemôže.",
          "change_password": "Zadajte PIN správcu a potom nastavte nové heslo Zámku konfigurácie. Ak chcete použiť iba PIN správcu, nechajte heslo prázdne."
        },
        "errors": {
          "adminPinRequired": "Zadajte PIN správcu.",
          "passwordMismatch": "Potvrdenie hesla sa nezhoduje."
        }
      },
      "lockNow": "Zamknúť teraz",
      "applyMine": "Použiť moje",
      "useCurrent": "Použiť aktuálne",
      "editHistory": "Nedávne zmeny",
      "editingUntil": "Úpravy odomknuté do {{time}}",
      "runtimeDegraded": "Uložené; použitie za behu zlyhalo.",
      "auditPending": "Zmena je potvrdená; zaznamenanie aktivity čaká na obnovu. Operáciu neopakujte.",
      "setupCodeUnavailable": "Reset je už potvrdený. Jeho kód na nastavenie sa nedá znova zobraziť; v prípade potreby začnite nový reset.",
      "saving": "Ukladá sa..."
    },
    "backup": {
      "title": "Záloha / Obnova",
      "heading": "Asistent zálohy / obnovy",
      "description": "Exportujte bezpečnú zálohu RUBISE Home Alarm, overte importovanú zálohu, porovnajte ju s týmto systémom a vybrané sekcie obnovte zámerne.",
      "safety": {
        "title": "Bezpečnosť",
        "summary": "Tajné údaje sú predvolene vylúčené. Obnova vyžaduje autorizáciu Zámku konfigurácie, keď je zapnutý.",
        "blocked": "Zablokované: {{blockers}}.",
        "ready": "Pripravené: pracovné postupy alarmu a zabezpečenia nie sú vyťažené."
      },
      "actions": {
        "createBackup": "Vytvoriť zálohu",
        "importBackup": "Importovať / porovnať zálohu",
        "download": "Stiahnuť zálohu",
        "validate": "Overiť zálohu",
        "compare": "Porovnať so súčasným nastavením",
        "previewRestore": "Zobraziť náhľad obnovy",
        "applyRestore": "Použiť obnovu"
      },
      "export": {
        "scope": "Rozsah zálohy",
        "customSectionsHelp": "Vyberte presne, ktoré sekcie konfigurácie zahrnúť.",
        "name": "Názov zálohy",
        "note": "Voliteľná poznámka",
        "namePlaceholder": "Pred veľkou zmenou konfigurácie",
        "notePlaceholder": "Popíšte, prečo sa táto záloha vytvorila"
      },
      "exportScope": {
        "full": "Úplná záloha",
        "core": "Základné nastavenie alarmu",
        "rfBridge": "Iba RF Bridge",
        "notifications": "Upozornenia",
        "recipes": "Recepty",
        "sosDuress": "SOS / Nátlak",
        "esphomeManager": "Správca ESPHome",
        "mqtt": "MQTT",
        "ui": "Panel a rozhranie karty",
        "custom": "Vlastné sekcie",
        "auditLog": "Auditný záznam konfigurácie"
      },
      "exportScopeDescriptions": {
        "full": "Zahŕňa všetky podporované sekcie konfigurácie s odstránenými citlivými tajnými údajmi.",
        "core": "Používatelia, metadáta opätovného spárovania prístupových údajov, zóny, režimy a spravované senzory.",
        "rfBridge": "Spárované senzory RF, metadáta párovania a nastavenia RF Bridge.",
        "notifications": "Zariadenia na upozornenia, skupiny, pravidlá, Upozornenia senzorov a šablóny správ.",
        "recipes": "Reakcie alarmu, plány, ciele akcií a spúšťače Inteligentného zastrážania.",
        "sosDuress": "Nastavenia a zdroje SOS / Nátlak.",
        "esphomeManager": "Konfigurácia Správcu ESPHome a tvorcu.",
        "mqtt": "Konfigurácia mosta MQTT bez tajných údajov.",
        "ui": "Karta alarmu, panel histórie, jazyk, hodiny a nastavenia kompatibility rozhrania.",
        "custom": "Iba sekcie vybrané nižšie.",
        "auditLog": "Archivované záznamy auditu konfigurácie. Nezahŕňa sa do bežných záloh, pokiaľ sa nevyberie."
      },
      "sections": {
        "users": "Používatelia",
        "zones": "Zóny",
        "modes": "Režimy",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornenia senzorov",
        "notifications": "Upozornenia",
        "notificationTemplates": "Šablóny upozornení",
        "recipes": "Recepty",
        "smartArmTriggers": "Spúšťače Inteligentného zastrážania",
        "sosDuress": "SOS / Nátlak",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Správca ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "history": "História",
        "system": "Systém",
        "auditLog": "Auditný záznam konfigurácie",
        "deviceCapabilities": "Schopnosti zariadení",
        "mobileApp": "Metadáta mobilnej aplikácie (vyžaduje sa opätovná registrácia)",
        "credentials": "Metadáta opätovného spárovania prístupových údajov",
        "guidedTest": "Spustiť sprievodný test alarmu",
        "escalation": "Eskalácia",
        "resourceLifecycle": "Životný cyklus zdrojov (odstránené a obnovené položky)"
      },
      "options": {
        "includeHistory": "Zahrnúť záznamy aktivity/histórie",
        "includeSosIncidents": "Zahrnúť záznamy incidentov SOS v rozhraní",
        "includeRfEvidence": "Zahrnúť dôkazy RF Bridge a kontroly párovania",
        "includeHashedCredentials": "Zahrnúť bezpečné hašované PIN prístupové údaje používateľov",
        "hashedCredentialsWarning": "Hašované PIN používateľov zahrňte iba pri presune medzi systémami, ktorým dôverujete. Čisté PIN, heslá Zámku konfigurácie, tokeny a surové prístupové údaje sa nikdy neexportujú.",
        "secretSafety": "Prenosné zálohy vylučujú haše PIN, tajné údaje Zámku konfigurácie, haše prístupových údajov, tokeny, stav za behu, incidenty a údaje o polohe. Metadáta prístupových údajov sa obnovia vypnuté a musia sa spárovať znova.",
        "includeAuditLog": "Zahrnúť auditný záznam konfigurácie",
        "includeRfDetail": "Pridáva uchovávané kontroly párovania a RF zábery.",
        "includeAuditDetail": "Pridáva redigovanú sekciu auditu konfigurácie správcu.",
        "includeSosDetail": "Pridáva uchovávané záznamy incidentov po prenosnom filtrovaní tajných údajov.",
        "includeHistoryDetail": "Pridáva uchovávanú aktivitu, incidenty alarmu, doručovanie upozornení a históriu odchodov bez súradníc."
      },
      "import": {
        "file": "Prenosný súbor zálohy",
        "fileHelp": "Vyberte archív RUBISE .rubisebackup. Jeho manifest, sekcie, kontrolné súčty a bezpečnostné limity sa pred porovnaním overia.",
        "pasteJson": "Vložiť JSON zálohy",
        "placeholder": "Sem vložte JSON zálohy..."
      },
      "summary": {
        "valid": "Archív zálohy je platný",
        "invalid": "Archív zálohy vyžaduje pozornosť",
        "created": "Vytvorené: {{time}}",
        "warnings": "Upozornenia",
        "errors": "Chyby",
        "counts": {
          "users": "Používatelia",
          "zones": "Zóny",
          "managedSensors": "Spravované senzory",
          "rfBridgeSensors": "Senzory RF Bridge",
          "notificationDevices": "Zariadenia na upozornenia",
          "notificationRules": "Pravidlá upozornení",
          "notificationTemplates": "Šablóny upozornení",
          "recipes": "Recepty",
          "sosSources": "Zdroje SOS",
          "esphomeDevices": "Zariadenia ESPHome",
          "auditEntries": "Záznamy auditu",
          "registeredActionTargets": "Zaregistrované ciele akcií"
        }
      },
      "compare": {
        "ready": "Náhľad obnovy je pripravený",
        "blocked": "Náhľad obnovy našiel blokujúce konflikty",
        "description": "Pred použitím obnovy skontrolujte zmenené sekcie.",
        "diff": "Pridané: {{added}} · zmenené: {{changed}} · odstránené: {{removed}}",
        "status": {
          "missing": "Chýba",
          "unchanged": "Nezmenené",
          "changed": "Zmenené",
          "added": "Pridané"
        },
        "revisionBound": "Tento plán obnovy je viazaný na súčasnú konfiguráciu a po 15 minútach vyprší."
      },
      "restore": {
        "title": "Obnoviť zálohu",
        "description": "Vyberte sekcie, zobrazte náhľad zmien a pred použitím napíšte RESTORE. Obnova aktualizuje konfiguráciu až po tomto výslovnom potvrdení.",
        "sectionsHelp": "Vyberte sekcie na obnovu. Rizikové sekcie ponechajte nezačiarknuté, ak potrebujete len časť zálohy.",
        "confirmationRequired": "Pred použitím tejto zálohy napíšte RESTORE.",
        "mode": {
          "label": "Režim obnovy",
          "selective": "Selektívna náhrada",
          "mergeSafe": "Bezpečné zlúčenie",
          "fullReplace": "Úplná náhrada"
        },
        "modeDescriptions": {
          "selective": "Nahradiť iba vybrané sekcie zo zálohy.",
          "mergeSafe": "Pridať chýbajúce kompatibilné položky a zablokovať známe konflikty.",
          "fullReplace": "Nahradiť vybrané sekcie presne tak, ako sú uložené v zálohe."
        },
        "confirm": {
          "label": "Potvrdenie",
          "placeholder": "Napíšte RESTORE",
          "description": "Tým sa predchádza náhodným obnovám. Asistent zálohy nemení priamo správanie aktívneho alarmu."
        }
      },
      "results": {
        "exportReady": "Stiahnutie zálohy je pripravené.",
        "fileLoaded": "Načítané: {{name}}.",
        "restoreComplete": "Obnova dokončená pre sekcie: {{count}}.",
        "restoreComplete_one": "Obnova dokončená pre sekciu: {{count}}.",
        "restoreComplete_few": "Obnova dokončená pre sekcie: {{count}}.",
        "restoreCleanupWarning": "Obnova dokončená. Niektoré následné práce s úložiskom vyžadujú pozornosť."
      },
      "errors": {
        "requestFailed": "Žiadosť o zálohu zlyhala.",
        "exportMissingBackup": "Odpoveď exportu neobsahovala zálohu.",
        "fileReadFailed": "Vybraný súbor zálohy sa nepodarilo prečítať.",
        "backupJsonRequired": "Vyberte alebo vložte súbor JSON zálohy.",
        "invalidJson": "JSON zálohy je neplatný.",
        "noRestoreSections": "Vyberte aspoň jednu sekciu na obnovu.",
        "archiveRequired": "Najprv vyberte súbor .rubisebackup.",
        "archiveTooLarge": "Vybraná záloha presahuje limit 10 MB.",
        "previewRequired": "Pred použitím obnovy zobrazte jej náhľad znova."
      },
      "recovery": {
        "create": "Vytvoriť lokálny snímok",
        "title": "Lokálne snímky obnovy",
        "restore": "Obnoviť vybraný snímok",
        "created": "Lokálny snímok obnovy vytvorený.",
        "restored": "Lokálny snímok obnovy obnovený.",
        "empty": "Nie sú dostupné žiadne lokálne snímky obnovy.",
        "createConfirmation": "Napíšte CREATE, aby sa vytvoril lokálny snímok obnovy.",
        "restoreConfirmation": "Vyberte snímok a napíšte RESTORE, aby sa obnovil.",
        "confirmation": "Pre nový snímok napíšte CREATE, pre vybraný snímok RESTORE",
        "description": "Súkromné, presne rovnaké snímky tej istej inštalácie. Nikdy neopúšťajú Home Assistant a nedajú sa stiahnuť."
      }
    },
    "auditLog": {
      "title": "Auditný záznam konfigurácie",
      "heading": "Sledovať zmeny konfigurácie",
      "description": "Pozrite si, kto zmenil nastavenia RUBISE Home Alarm, kedy sa to stalo a ktoré polia sa zmenili. Tajné údaje sú vždy redigované.",
      "open": "Otvoriť auditný záznam",
      "close": "Zavrieť auditný záznam",
      "empty": "Aktuálnym filtrom nezodpovedajú žiadne záznamy auditu konfigurácie.",
      "loaded": "Načítané záznamy auditu: {{count}}.",
      "loaded_one": "Načítaný záznam auditu: {{count}}.",
      "loaded_few": "Načítané záznamy auditu: {{count}}.",
      "exported": "Export auditného záznamu je pripravený.",
      "confirmPurge": "Vymazať záznamy auditu staršie než vybraná doba uchovávania? Táto akcia vytvorí nový záznam auditu.",
      "purged": "Vymazané záznamy auditu: {{count}}.",
      "purged_one": "Vymazaný záznam auditu: {{count}}.",
      "purged_few": "Vymazané záznamy auditu: {{count}}.",
      "filters": {
        "category": "Kategória",
        "actor": "Aktér",
        "dateRange": "Rozsah dátumov",
        "search": "Hľadať"
      },
      "actions": {
        "refresh": "Obnoviť",
        "export": "Exportovať",
        "exportJson": "Exportovať JSON",
        "exportCsv": "Exportovať CSV",
        "purge": "Vymazať staré záznamy",
        "viewDetails": "Zobraziť podrobnosti",
        "hideDetails": "Skryť podrobnosti"
      },
      "settings": {
        "title": "Nastavenia auditu",
        "enabled": "Auditný záznam zapnutý",
        "retentionDays": "Doba uchovávania",
        "maxEntries": "Maximálny počet záznamov",
        "saved": "Nastavenia auditu uložené."
      },
      "retention": {
        "days": "{{days}} dní",
        "forever": "Navždy"
      },
      "categories": {
        "users": "Používatelia",
        "modes": "Režimy",
        "zones": "Zóny",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornenia senzorov",
        "notifications": "Upozornenia",
        "notificationTemplates": "Šablóny upozornení",
        "recipes": "Recepty",
        "smartArmTriggers": "Inteligentné spúšťače zastrážení",
        "sosDuress": "SOS / Nátlak",
        "rfBridge": "RF Bridge",
        "esphome": "Správca ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "system": "Systém",
        "configLock": "Zámok konfigurácie",
        "backupRestore": "Záloha / Obnova",
        "guidedSetup": "Sprievodné nastavenie",
        "history": "História",
        "auditLog": "Auditný záznam konfigurácie",
        "deviceCapabilityRegistry": "Register schopností zariadení",
        "guidedTest": "Spustiť sprievodný test alarmu"
      },
      "actor": {
        "system": "Systém"
      },
      "details": {
        "action": "Akcia",
        "method": "Metóda",
        "noFieldChanges": "Pre tento záznam neboli zaznamenané žiadne zmeny na úrovni polí."
      },
      "sensitive": {
        "changed": "Zmenené",
        "set": "Nastavené",
        "notSet": "Nenastavené"
      },
      "summary": {
        "updated": "Konfigurácia aktualizovaná",
        "created": "Konfigurácia vytvorená",
        "deleted": "Konfigurácia odstránená",
        "enabled": "Konfigurácia zapnutá",
        "disabled": "Konfigurácia vypnutá",
        "restored": "Konfigurácia obnovená",
        "exported": "Konfigurácia exportovaná"
      },
      "errors": {
        "loadFailed": "Auditný záznam sa nepodarilo načítať.",
        "exportFailed": "Auditný záznam sa nepodarilo exportovať.",
        "purgeFailed": "Auditný záznam sa nepodarilo vymazať.",
        "settingsFailed": "Nastavenia auditu sa nepodarilo uložiť."
      }
    },
    "deviceCapabilities": {
      "title": "Register schopností zariadení",
      "description": "Prezrite si ovládateľné entity Home Assistant, zaregistrujte dôveryhodné ciele akcií a otestujte akcie používané recepty alarmu.",
      "open": "Otvoriť register",
      "refresh": "Obnoviť schopnosti",
      "system": {
        "heading": "Skontrolovať ciele akcií",
        "summary": "Zaregistrované: {{registered}} · dostupné: {{available}} · netestované: {{untested}} · nedostupné: {{unavailable}}"
      },
      "summary": {
        "availableEntities": "Dostupné entity",
        "registeredTargets": "Zaregistrované ciele",
        "untestedTargets": "Netestované ciele",
        "unavailableTargets": "Nedostupné ciele"
      },
      "sections": {
        "registered": "Zaregistrované ciele akcií",
        "registeredDescription": "Dôveryhodné ciele, ktoré RUBISE vie ponúknuť v Receptoch, plánoch a editoroch reakcií alarmu.",
        "available": "Dostupné ovládateľné entity",
        "availableDescription": "Entity Home Assistant so známymi bezpečnými akciami. Neznáme domény sa dajú stále použiť cez ručné volania služieb.",
        "manual": "Ručné náhrady",
        "manualDescription": "Zaregistrujte entitu Home Assistant ručne alebo ďalej používajte vlastné udalosti a pokročilé volania služieb."
      },
      "filters": {
        "search": "Hľadať",
        "domain": "Doména",
        "area": "Oblasť",
        "availableOnly": "Iba dostupné",
        "registeredOnly": "Iba zaregistrované"
      },
      "actions": {
        "registerTarget": "Zaregistrovať cieľ",
        "editTarget": "Upraviť cieľ",
        "deleteTarget": "Odstrániť cieľ",
        "test": "Test",
        "refresh": "Obnoviť"
      },
      "fields": {
        "entity": "Entita",
        "friendlyName": "Zobrazovaný názov",
        "category": "Kategória",
        "preferredAction": "Preferovaná akcia",
        "defaultParameters": "Predvolené parametre",
        "notes": "Poznámky",
        "lastTested": "Naposledy testované"
      },
      "capabilities": {
        "turnOn": "Zapnúť",
        "turnOff": "Vypnúť",
        "toggle": "Prepnúť",
        "activate": "Aktivovať",
        "run": "Spustiť",
        "lock": "Zamknúť",
        "unlock": "Odomknúť",
        "openCover": "Otvoriť",
        "closeCover": "Zavrieť",
        "stopCover": "Zastaviť",
        "press": "Stlačiť",
        "volumeSet": "Nastaviť hlasitosť",
        "manualService": "Ručné volanie služby"
      },
      "capabilityDescriptions": {
        "turn_on": "Zapnúť entitu.",
        "turn_off": "Vypnúť entitu.",
        "toggle": "Prepnúť stav entity.",
        "activate_scene": "Aktivovať scénu.",
        "run_script": "Spustiť skript.",
        "lock": "Zamknúť entitu zámku.",
        "unlock": "Odomknúť entitu zámku.",
        "open_cover": "Otvoriť zakrytie.",
        "close_cover": "Zavrieť zakrytie.",
        "stop_cover": "Zastaviť pohyb zakrytia.",
        "press_button": "Stlačiť entitu tlačidla.",
        "volume_set": "Nastaviť hlasitosť prehrávača médií.",
        "manual_service": "Použiť pokročilé volanie služby Home Assistant."
      },
      "parameters": {
        "brightness": "Jas",
        "brightnessPct": "Jas",
        "transition": "Prechod",
        "duration": "Trvanie",
        "tone": "Tón",
        "volume": "Hlasitosť"
      },
      "status": {
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "unknown": "Neznáme"
      },
      "warnings": {
        "entityUnavailable": "Entita nedostupná",
        "entityMissing": "Entita chýba",
        "unsupportedAction": "Nepodporovaná akcia",
        "unknownCapability": "Neznáma schopnosť",
        "untestedTarget": "Netestovaný cieľ",
        "securitySensitiveAction": "Akcia citlivá na bezpečnosť",
        "loudActionRequiresConfirmation": "Hlasná akcia",
        "manualServiceUsed": "Ručná služba"
      },
      "test": {
        "title": "Otestovať cieľ akcie",
        "warningSiren": "Môže to aktivovať sirénu alebo hlasné zariadenie. Pokračovať?",
        "warningUnlock": "Odomykanie je citlivé na bezpečnosť a pre automatizácie alarmu sa neodporúča.",
        "confirmRisky": "Táto akcia môže byť hlasná alebo citlivá na bezpečnosť. Pokračovať?",
        "testing": "Testuje sa...",
        "success": "Test uspel",
        "failed": "Test zlyhal"
      }
    },
    "escalation": {
      "title": "Eskalácia",
      "description": "Nastavte ďalšie upozornenia, ak alarm alebo incident SOS zostane nevyriešený. Predvolené ciele sa upozornia okamžite ako doteraz; ciele eskalácie sa kontaktujú až po oneskorení.",
      "enabled": "Zapnúť eskaláciu",
      "delayValue": "Oneskorenie {{seconds}} s",
      "delay": {
        "label": "Eskalovať po",
        "default": "Predvolená hodnota je 600 sekúnd (10 minút). Minimum je 60 sekúnd."
      },
      "targets": "Ciele eskalácie",
      "targetsHelp": "Vyberte ďalšie skupiny upozornení alebo jednotlivé zariadenia, ktoré sa kontaktujú len počas eskalácie.",
      "targetCount": "Cieľov: {{count}}",
      "targetCount_one": "Cieľ: {{count}}",
      "targetCount_few": "Ciele: {{count}}",
      "groups": "Skupiny upozornení",
      "devices": "Jednotlivé zariadenia",
      "severity": "Závažnosť",
      "fireEvent": "Spustiť udalosť Home Assistant",
      "eventName": "Názov udalosti",
      "eventHelp": "Pokročilé automatizácie môžu na túto udalosť Home Assistant počúvať.",
      "stopWhenAcknowledged": "Zastaviť po potvrdení",
      "alarm": {
        "title": "Eskalácia alarmu",
        "description": "Eskalovať, keď alarm po oneskorení zostane spustený.",
        "flowHelp": "Bežné ciele alarmu sa upozornia okamžite. Ciele eskalácie sa upozornia, iba ak alarm po oneskorení zostane aktívny."
      },
      "sos": {
        "title": "Eskalácia SOS / Nátlak",
        "description": "Eskalovať, keď incident SOS alebo nátlaku po oneskorení zostane aktívny.",
        "flowHelp": "Bežné ciele SOS sa upozornia okamžite. Ciele eskalácie sa upozornia, iba ak je incident po oneskorení stále aktívny."
      },
      "repeat": {
        "enabled": "Opakovať eskaláciu",
        "interval": "Opakovať každých",
        "maxRepeats": "Maximálny počet opakovaní",
        "maxRepeatsHelp": "0 znamená opakovať, kým sa alarm alebo incident nevyrieši."
      },
      "warning": {
        "title": "Eskaláciu používajte opatrne",
        "body": "Eskalácia môže upozorniť ďalšie osoby alebo spustiť externé automatizácie, ak alarm alebo incident SOS zostane nevyriešený. Otestujte postup a uistite sa, že príjemcovia chápu, čo správa znamená.",
        "silentDuress": "Eskalácia tichého nátlaku môže núdzový stav odhaliť viacerým príjemcom alebo automatizáciám. Eskalujte iba na dôveryhodné ciele.",
        "autoReset": "Tieto režimy resetujú alarm skôr, než oneskorenie uplynie, takže k eskalácii nikdy nedôjde: {modes}. Nastavte kratšie oneskorenie alebo v týchto režimoch vypnite „Automatický reset po uplynutí času“."
      },
      "test": {
        "alarmNotification": "Otestovať upozornenie eskalácie alarmu",
        "sosNotification": "Otestovať upozornenie eskalácie SOS",
        "event": "Spustiť testovaciu udalosť eskalácie",
        "success": "Test eskalácie odoslaný.",
        "failed": "Test eskalácie zlyhal."
      },
      "history": {
        "alarmScheduled": "Eskalácia alarmu naplánovaná",
        "alarmCancelled": "Eskalácia alarmu zrušená",
        "alarmSent": "Eskalácia alarmu odoslaná",
        "sosScheduled": "Eskalácia SOS naplánovaná",
        "sosCancelled": "Eskalácia SOS zrušená",
        "sosSent": "Eskalácia SOS odoslaná"
      },
      "events": {
        "alarmEscalated": "Alarm eskalovaný",
        "sosEscalated": "SOS eskalované"
      },
      "errors": {
        "noTargets": "Vyberte ciele eskalácie alebo zapnite udalosť Home Assistant.",
        "invalidDelay": "Oneskorenie eskalácie musí byť aspoň 60 sekúnd.",
        "targetMissing": "Jeden alebo viac cieľov eskalácie už neexistuje."
      },
      "people": "Osoby"
    },
    "settingsSave": {
      "saved": "Uložené",
      "unsaved": "Neuložených zmien: {{count}}",
      "unsaved_one": "Neuložená zmena: {{count}}",
      "unsaved_few": "Neuložené zmeny: {{count}}",
      "saving": "Ukladá sa...",
      "discard": "Zahodiť",
      "retry": "Skúsiť znova",
      "failed": "Uloženie zlyhalo",
      "failedWithReason": "Uloženie zlyhalo: {{reason}}",
      "configLockRequired": "Vyžaduje sa odomknutie",
      "conflict": "Nastavenia boli zmenené inde. Pred uložením ich obnovte a skontrolujte.",
      "partialFailure": "Niektoré nastavenia sa nepodarilo uložiť.",
      "reloaded": "Nastavenia boli uložené a obnovené.",
      "noPendingChanges": "Žiadne čakajúce zmeny",
      "discardConfirm": "Zahodiť neuložené zmeny: {{count}}?",
      "discardConfirm_one": "Zahodiť neuloženú zmenu: {{count}}?",
      "discardConfirm_few": "Zahodiť neuložené zmeny: {{count}}?",
      "leaveConfirm": "Niektoré zmeny ešte nie sú potvrdené ako uložené. Napriek tomu odísť?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivita a história",
        "description": "Zlúči opakované dávky PIR alebo pohybu do jednej čitateľnej relácie aktivity v Prehľade, Histórii a Inteligentnej karte alarmu. Surová diagnostika RF Bridge a vyhodnocovanie spustenia alarmu sa nemenia.",
        "enabled": {
          "label": "Zlučovať opakovanú pohybovú aktivitu",
          "description": "Keď je zapnuté, opakované pohybové udalosti z rovnakého senzora sa zobrazia ako jedna krátka relácia namiesto mnohých duplicitných riadkov."
        },
        "viewMode": {
          "label": "Predvolené zobrazenie aktivity",
          "description": "Zoskupené zobrazenie udržiava bežnú históriu čitateľnú. Surové zobrazenie je stále dostupné cez API aktivity s view=raw."
        }
      },
      "viewModes": {
        "grouped": "Zoskupené relácie",
        "raw": "Surové udalosti"
      },
      "types": {
        "pir": "Pohyb PIR",
        "motion": "Pohyb",
        "door": "Dvere",
        "contact": "Kontakt",
        "window": "Okno",
        "generic": "Všeobecná aktivita"
      },
      "typeHelp": {
        "pir": "Predvolene zapnuté pre bežné dávky PIR.",
        "motion": "Predvolene zapnuté pre udalosti typu pohyb.",
        "door": "Predvolene vypnuté, aby história otvorenia/zatvorenia zostala presná.",
        "contact": "Predvolene vypnuté, aby prechody kontaktov zostali presné.",
        "window": "Predvolene vypnuté, aby história otvorenia/zatvorenia okna zostala presná.",
        "generic": "Predvolene vypnuté pre neznámu alebo zmiešanú aktivitu."
      },
      "fields": {
        "gapSeconds": "Začať novú reláciu po",
        "gapSecondsHelp": "Ak ten istý senzor hlási znova po tolkých sekundách, zobrazí sa ako nový riadok aktivity.",
        "maxSessionSeconds": "Maximálna zoskupená relácia",
        "maxSessionSecondsHelp": "Najdlhší čas, ktorý môže jedna zlúčená relácia pokryť, kým ďalšie udalosti začnú novú reláciu."
      },
      "sensor": {
        "title": "Zlučovanie aktivity",
        "description": "Prepíšte zoskupovanie aktivity iba pre tento senzor. Spustenie alarmu stále ihneď používa prvú udalosť.",
        "modes": {
          "default": "Použiť predvolené nastavenie systému",
          "enabled": "Tento senzor vždy zoskupovať",
          "disabled": "Tento senzor nikdy nezoskupovať"
        }
      },
      "card": {
        "repeatCount": "Udalostí: {{count}}",
        "repeatCount_one": "Udalosť: {{count}}",
        "repeatCount_few": "Udalosti: {{count}}"
      },
      "history": {
        "session": "Relácia aktivity",
        "sessionSummary": "Surových udalostí: {{count}} za {{seconds}} s",
        "sessionSummary_one": "Surová udalosť: {{count}} za {{seconds}} s",
        "sessionSummary_few": "Surové udalosti: {{count}} za {{seconds}} s",
        "started": "Začiatok",
        "ended": "Koniec"
      },
      "defaults": {
        "title": "Predvolené pravidlo zoskupovania",
        "description": "Tieto časovania používa každý typ aktivity nastavený na predvolené pravidlo."
      },
      "overrides": {
        "title": "Pravidlá podľa typu senzora",
        "description": "Vyberte, ktoré typy aktivity sa zoskupujú. Riadok otvorte, iba keď daný typ potrebuje vlastné časovanie.",
        "effectiveTiming": "Medzera {{gap}} s · max. {{max}} s"
      },
      "status": {
        "enabled": "Zapnuté",
        "disabled": "Vypnuté",
        "default": "Používa predvolené",
        "custom": "Vlastné časovanie"
      },
      "override": {
        "edit": "Upraviť",
        "close": "Zavrieť",
        "done": "Hotovo",
        "reset": "Obnoviť predvolené",
        "policy": "Pravidlo",
        "defaultDescription": "Tento typ používa globálnu predvolenú hodnotu: {{gap}} s do novej relácie a {{max}} s maximálna dĺžka relácie.",
        "disabledDescription": "Tento typ aktivity zostáva presný a nezoskupuje sa.",
        "modes": {
          "default": "Použiť predvolené",
          "custom": "Vlastné",
          "disabled": "Vypnuté"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Zap.",
        "action": "? Pomocník",
        "open": {
          "sos": "Otvoriť SOS / Nátlak",
          "mqtt_manager": "Otvoriť Správcu MQTT",
          "zones": "Otvoriť Zóny",
          "modes": "Otvoriť Režimy",
          "system": "Otvoriť Systém",
          "devices": "Otvoriť Zariadenia",
          "sensors": "Otvoriť Senzory",
          "alarm_card": "Otvoriť Kartu alarmu",
          "esphome_manager": "Otvoriť Správcu ESPHome",
          "notifications": "Otvoriť Upozornenia"
        },
        "close": "Zavrieť pomocníka",
        "contents": "Obsah pomocníka",
        "related": "Súvisiace nastavenia",
        "currentSnapshot": "Súhrn súčasnej konfigurácie",
        "readOnly": "Tento sprievodca je iba na čítanie. Jeho otvorenie neodosiela ani nezdržuje úpravy konfigurácie.",
        "off": "Vyp."
      },
      "users": {
        "snapshot": {
          "total": "Používatelia",
          "lockout": "Zámok PIN",
          "enabled": "Zapnutí používatelia",
          "temporary": "Plány dočasného prístupu"
        },
        "title": "Pomocník k používateľom",
        "sections": {
          "troubleshooting": {
            "title": "Riešenie problémov",
            "bullet1": "PIN odmietnutý: overte správny PIN používateľa, okno dočasného prístupu a aktuálny stav zámku.",
            "bullet3": "Odtlačok prsta alebo RFID chýba: overte, že spravované zariadenie ESPHome a služba zápisu sú dostupné.",
            "body": "Keď je prístup zamietnutý, skontrolujte v tomto poradí účet, plán, rolu, prístupový údaj, čítačku a stav zámku.",
            "bullet5": "Neočakávaný prístup: najprv vypnite používateľa a potom pred opätovným zapnutím čohokoľvek skontrolujte každý prístupový údaj a nedávnu aktivitu.",
            "bullet2": "Štítok ignorovaný: overte, že zápis skončil, alias je zapnutý a nastavená čítačka prijala non-retained sken.",
            "bullet4": "Akcia zamietnutá po identifikácii: prístupový údaj fungoval, ale rola používateľa alebo pravidlo povolených akcií požadovanú akciu nepovolili."
          },
          "testing": {
            "title": "Bezpečné testovanie prístupu",
            "bullet1": "Overte, že používateľ je zapnutý a stav dočasného prístupu je Aktívny alebo Neobmedzený.",
            "bullet4": "Po overení odvolajte testovací prístupový údaj, ak nie je určený na trvalé použitie.",
            "bullet2": "Zastrážte režim s nízkym rizikom a potom overte, že očakávaný používateľ môže odstrážiť, keď to jeho rola dovoľuje.",
            "bullet3": "Testujte jeden prístupový údaj naraz a skontrolujte aktivitu používateľa alebo diagnostiku pre určenú identitu.",
            "warning": "Nezačínajte testy zámku, nátlaku ani SOS bez upozornenia ďalších ľudí, ktorí môžu dostať núdzové upozornenia.",
            "body": "Nových používateľov a prístupové údaje testujte pri odstrážení alarmu a keď je k dispozícii iný spôsob odstráženia riadený správcom."
          },
          "roles": {
            "title": "Roly a oprávnenia",
            "bullet2": "Používateľ: zastrážiť a odstrážiť cez schválené ovládacie cesty RUBISE.",
            "body": "Roly Správca, Používateľ a Hosť majú zámerne rôznu právomoc. Profily správcu môžu meniť každé nastavenie a otvárať konfiguráciu z aplikácie. Na každodenné použitie priraďte profil Používateľ.",
            "warning": "Vyberte najmenej výkonnú rolu, ktorá stále podporuje bežnú rutinu osoby.",
            "bullet3": "Hosť: iba zastrážiť. Hosť nemôže odstrážiť, pokiaľ rolu alebo implementáciu nezmení budúce výslovné pravidlo.",
            "example": "Príklad: člen domácnosti, ktorý alarm bežne ovláda, používa Používateľa. Krátkodobý návštevník, ktorý má iba zabezpečiť objekt, môže použiť Hosťa.",
            "bullet1": "Správca: zastrážiť, odstrážiť, meniť PIN a nastavovať chránené časovacie nastavenia."
          },
          "examples": {
            "title": "Bežné vzory nastavenia",
            "bullet3": "Krátka návšteva: rola Hosť s ohraničeným oknom dočasného prístupu.",
            "body": "Prístup stavajte okolo ľudí a zodpovedností, nie okolo zariadení.",
            "bullet1": "Hlavný obyvateľ: rola Používateľ, jedinečný PIN a voliteľný osobný štítok alebo odtlačok prsta.",
            "bullet2": "Správca systému: rola Správca so silným PIN používaným iba na chránenú konfiguráciu.",
            "bullet4": "Stratený štítok: odvolajte alebo odstráňte tento alias a potom zapíšte náhradu bez zmeny PIN používateľa.",
            "example": "Keď sa stratí jeden prístupový údaj, odstráňte iba ten, pokiaľ nemá skončiť všetok prístup osoby."
          },
          "temporary": {
            "title": "Dočasný a vypršiavajúci prístup",
            "bullet2": "Pri zapnutom dočasnom prístupe sa vyžaduje čas ukončenia.",
            "bullet3": "Voliteľné upozornenia na začiatok, pred vypršaním a vypršanie používajú bežné smerovanie upozornení.",
            "bullet1": "Časy sa ukladajú bezpečne a zobrazujú v nastavenom časovom pásme Home Assistant a formáte hodín RUBISE.",
            "example": "Príklad: vytvorte Hosťa, ktorého prístup začne pred plánovanou návštevou a krátko po nej vyprší. Prístupový údaj otestujte, kým je okno aktívne.",
            "body": "Dočasný prístup pridáva používateľovi okno so začiatkom a koncom bez vytvorenia samostatného nástroja alarmu. Pred oknom je prístup naplánovaný; počas neho prístupové údaje fungujú bežne; po ňom je autorizácia zamietnutá."
          },
          "overview": {
            "title": "Ako fungujú používatelia a autorizácia",
            "bullet1": "Používajte jedného používateľa na osobu, aby aktivita a rozhodnutia o prístupe zostali zrozumiteľné.",
            "bullet3": "Zmeny chránených nastavení používateľov sa riadia existujúcim pravidlom Zámku konfigurácie.",
            "bullet2": "Používajte popisné mená, ale nikdy nedávajte PIN ani surovú hodnotu prístupového údaju do mena alebo popisu.",
            "body2": "Vypnutie používateľa zamietne každý prístupový údaj s ním spojený. Prístupový údaj nikdy neudelí viac oprávnení, než má jeho vlastník.",
            "body": "Používateľ RUBISE predstavuje jednu osobu alebo prístupovú identitu. Rola určuje, ktoré akcie alarmu sú povolené, kým každý PIN, štítok, prístupový údaj RFID alebo odtlačok prsta dokazuje, ktorý používateľ akciu žiada."
          },
          "lockout": {
            "title": "Zámok PIN a neúspešné pokusy",
            "bullet3": "Odmietnutie čítačkou prístupových údajov sa vedie oddelene od počítania zlyhaní PIN.",
            "bullet1": "Úspešné overenie PIN obnoví nahromadený stav eskalácie zámku.",
            "bullet2": "Prázdne alebo neplatné číselné nastavenia sa odmietnu namiesto ticha nahradenia uložených hodnôt.",
            "warning": "Nevypínajte zámok len kvôli jednoduchšiemu testovaniu. Použite vyhradeného testovacieho používateľa a namiesto toho potvrďte uložený PIN.",
            "body": "Zámok PIN spomaľuje opakované nesprávne pokusy o PIN. Po dosiahnutí nastaveného prahu zlyhaní RUBISE zablokuje overenie PIN na počiatočné trvanie; neskoršie zámky sú dlhšie podľa eskalačného násobiteľa."
          },
          "credentials": {
            "title": "PIN, štítky, RFID a odtlačky prstov",
            "bullet2": "Zápis RFID a odtlačku prsta používa vybraný spravovaný panel ESPHome, keď je to podporované.",
            "warning": "Pred prijatím nového prístupového údaja potvrďte čítačku a používateľa zobrazených v paneli zápisu.",
            "bullet1": "Zápis štítku vyžaduje očakávanú čítačku a zodpovedajúce overovacie skeny pred potvrdením.",
            "bullet3": "Vypnutie alebo odvolanie jedného prístupového údaja automaticky nevypne používateľa ani jeho ďalšie prístupové údaje.",
            "bullet4": "Neznáme čítačky, neznáme prístupové údaje a odmietnuté retained skeny MQTT sa nepočítajú ako neúspešné pokusy o PIN.",
            "example": "Príklad: jeden používateľ môže mať PIN pre klávesnicu a alias štítku pre nástennú čítačku. Obe sa premietnu na rovnaké oprávnenia a identitu aktivity používateľa.",
            "body": "PIN overuje RUBISE a po uložení sa nikdy nezobrazí. Štítky a hardvérové prístupové údaje sa ukladajú ako chránené identity alebo maskované aliasy, nie ako odhalené surové hodnoty."
          }
        },
        "intro": "Pochopte roly, PIN, dočasný prístup a prístupové údaje, ktoré identifikujú ľudí pre RUBISE Home Alarm.",
        "safetyNote": "Prístupové údaje oprávňujú akcie alarmu. Keď má prístup skončiť, ihneď vypnite účet alebo prístupový údaj; nezdieľajte PIN správcu."
      },
      "modes": {
        "title": "Pomocník k režimom",
        "snapshot": {
          "zones": "Pomenované zóny",
          "enabled": "Zapnuté režimy",
          "total": "Podporované režimy",
          "sensors": "Známe senzory"
        },
        "sections": {
          "troubleshooting": {
            "title": "Riešenie problémov",
            "bullet3": "Nesprávne oneskorenie: skontrolujte prepísanie pre zónu skôr než oneskorenie vstupu celého režimu.",
            "bullet5": "Nová zóna neočakávane aktívna: uložte výslovné nastavenie zóny v každom dotknutom režime.",
            "body": "Keď sa režim správa neočakávane, porovnajte vrstvy senzora, zóny, vylúčenia a časovania.",
            "bullet4": "Alarm sa neočakávane obnovil: skontrolujte, či je zapnuté automatické obnovenie spustenia a aký je jeho časový limit.",
            "bullet1": "Režim chýba: overte, že je zapnutý; skryté vypnuté režimy môžu byť vylúčené aj nastaveniami rozhrania.",
            "bullet2": "Senzor nespustil: overte, že je senzor zapnutý, nie iba s upozornením, nevylúčený a v aktívnej zóne."
          },
          "testing": {
            "title": "Bezpečné otestovanie režimu",
            "bullet4": "Odstrážte počas oneskorenia vstupu a overte, že nenasleduje udalosť Spustený.",
            "bullet1": "Overte, že režim je zapnutý, a poznačte si jeho oneskorenia odchodu, vstupu a pre jednotlivé zóny.",
            "warning": "Upozornite členov domácnosti a vypnite akcie sirény, keď sa vyžaduje tichý test.",
            "body": "Použite kontrolovaný postup s dostupnými upozorneniami a známym prístupovým údajom na odstrážanie.",
            "bullet2": "Zastrážte režim a overte, že odpočítavanie Zastrážovania skončí skôr, než sa objaví chránený stav.",
            "bullet3": "Aktivujte jeden senzor z každej aktívnej zóny a overte očakávané správanie Čaká alebo Spustený.",
            "bullet5": "Skontrolujte Históriu alarmu a Históriu upozornení pre samostatné udalosti životného cyklu oneskorenia vstupu a spustenia."
          },
          "overview": {
            "title": "Čo riadi režim zastrážania",
            "bullet1": "Vypnuté režimy zostávajú nastavené, ale nemôžu začať nový prechod zastrážania.",
            "bullet3": "Už zastrážený alarm sa musí odstrážiť, kým sa dá vybrať iný režim.",
            "bullet2": "Nulové oneskorenie odchodu zastráži okamžite; kladné oneskorenie najprv vstúpi do stavu Zastrážovanie.",
            "body2": "Stabilný technický kľúč režimu sa pri úprave zobrazovaného popisu nemení, takže automatizácie a uložené odkazy zostávajú kompatibilné.",
            "body": "Režim zastrážania je uložené pravidlo ochrany. Riadi, či je režim dostupný, jeho zobrazovaný popis, ktoré zóny sa zúčastňujú, ktoré senzory sú vylúčené a ako sa správa časovanie odchodu, vstupu a spustenia."
          },
          "zones": {
            "title": "Zóny a vylúčenia senzorov",
            "bullet4": "Vylúčenie senzora prepíše jeho aktívnu zónu pre daný režim.",
            "bullet3": "Vypnutie zóny zabráni jej senzorom spúšťať daný režim.",
            "bullet2": "Nepriradené je skutočná skupina pravidiel pre senzory, ktoré nie sú v pomenovanej zóne.",
            "bullet1": "Zóna, ktorá ešte nie je uložená v staršej konfigurácii režimu, sa predvolene považuje za aktívnu.",
            "warning": "Po pridaní, presune, premenovaní alebo odstránení zón otvorte každý zapnutý režim a overte členstvo v zónach a oneskorenia.",
            "body": "Zóny sú široké skupiny ochrany. Vylúčenia senzorov sú úzke výnimky v rámci jedného režimu. Zóny používajte na bežnú štruktúru a vylúčenia iba pre zámerné rozdiely jednotlivých senzorov."
          },
          "examples": {
            "title": "Príklady režimov a okrajové prípady",
            "bullet3": "Noc: vybraný pohyb na prízemí vylúčený, kým vonkajšie otvory zostávajú aktívne.",
            "bullet1": "Doma: vstup a obvod aktívne, interiérový pohyb neaktívny, dvere vstupu s oneskorením.",
            "bullet2": "Preč: vstup, obvod a interiér aktívne, s dostatočným časom na bezpečný odchod.",
            "body": "Každý režim berte ako nezávislý kontrolný zoznam a nepredpokladajte, že jeden režim dedí od iného.",
            "bullet4": "Otvorený senzor pri zastrážení: bežná kontrola zastrážania môže podľa súčasných pravidiel stav zablokovať alebo nahlásiť.",
            "example": "Senzor presunutý do novej zóny sa môže stať aktívnym v režimoch, kde táto zóna ešte nemá uložené nastavenie. Skontrolujte režim namiesto spoliehania sa na staré priradenie zóny."
          },
          "evaluation": {
            "title": "Ako sa vyhodnocujú udalosti senzorov",
            "bullet2": "Senzor uvedený vo vylúčeniach režimu sa pre tento režim ignoruje.",
            "bullet1": "Spravovaný senzor musí byť zapnutý a spôsobilý na spúšťanie alarmu.",
            "bullet5": "Duplicitná alebo neskoršia udalosť nemôže obísť kanonické pravidlá stavu alarmu.",
            "bullet3": "Pomenovaná zóna senzora alebo Nepriradené, keď žiadnu nemá, musí byť v režime aktívna.",
            "bullet4": "Uplatní sa prepísanie časovania zóny; inak sa použije typ spustenia režimu a oneskorenie vstupu.",
            "body": "RUBISE vyhodnocuje udalosť spravovaného senzora v pevnom poradí skôr, než začne oneskorenie vstupu alebo spustenie.",
            "example": "Príklad: zapnutý senzor dverí v aktívnej zóne Vstup s vlastným 30-sekundovým oneskorením zóny spustí stav Čaká na 30 sekúnd, aj keď je predvolené nastavenie režimu okamžité."
          },
          "settings": {
            "title": "Popisy, oneskorenia a správanie spustenia",
            "bullet1": "Správanie okamžitého spustenia nepoužíva pre dotknutú zónu žiadne varovanie pri vstupe.",
            "bullet3": "Pri vypnutom automatickom obnovení zostáva Spustený aktívny až do autorizovaného odstráženia.",
            "bullet4": "Časovanie pre jednotlivé zóny môže použiť predvolené nastavenie režimu, vynútiť okamžité správanie alebo určiť vlastné oneskorenie.",
            "bullet2": "Správanie oneskorenia vstupu začína stavom Čaká a spustí sa, iba ak sa alarm včas neodstráži.",
            "warning": "Krátke oneskorenie vstupu skracuje čas reakcie. Dlhé oneskorenie necháva viac času, kým sa alarm úplne spustí.",
            "body": "Oneskorenie odchodu určuje, ako dlho zastrážanie čaká. Oneskorenie vstupu určuje obdobie varovania, kým sa chránená udalosť stane spustením. Časový limit spustenia platí iba pri zapnutom automatickom obnovení spustenia."
          },
          "types": {
            "title": "Doma, Preč, Noc, Dovolenka a Vlastné vyradenie",
            "bullet3": "Zastrážiť na noc sa dá prispôsobiť priestorom na spanie a správaniu vstupu cez noc.",
            "warning": "Názvy režimov sú iba orientačné. Skontrolujte aktívne zóny zobrazené v každej karte režimu.",
            "bullet4": "Zastrážiť na dovolenku môže používať prísnejšiu alebo dlhšiu ochranu prázdneho objektu.",
            "bullet1": "Zastrážiť doma bežne chráni vstupy a senzory obvodu, kým ľudia zostávajú vnútri.",
            "bullet5": "Zastrážiť s vlastným vyradením je ďalšie výslovné pravidlo, nie automatická dočasná výnimka.",
            "bullet2": "Zastrážiť preč bežne zahŕňa okrem vstupov a senzorov obvodu aj interiérové senzory pohybu.",
            "body": "RUBISE podporuje päť stabilných režimov: Zastrážiť doma, Zastrážiť preč, Zastrážiť na noc, Zastrážiť na dovolenku a Zastrážiť s vlastným vyradením. Ich názvy opisujú zamýšľané použitie, ale skutočná ochrana vychádza z vašej uloženej konfigurácie zón a časovania."
          }
        },
        "intro": "Zistite, ako každý zastrážený režim vyberá zóny, oneskorenia a výnimky senzorov skôr, než sa alarm môže spustiť.",
        "safetyNote": "Zmeny režimov ovplyvňujú budúce rozhodnutia o zastrážení a spustení. Zmeny testujte pri odstrážení a pred spoliehaním sa na ne overte každý chránený vstup."
      },
      "zones": {
        "title": "Pomocník k Zónam",
        "snapshot": {
          "named": "Pomenované zóny",
          "empty": "Prázdne zóny",
          "assigned": "Priradené senzory",
          "unassigned": "Nepriradené senzory"
        },
        "sections": {
          "overview": {
            "title": "Čo robia zóny",
            "bullet2": "Zóna môže byť prázdna, kým sa plánujú alebo vymieňajú zariadenia.",
            "bullet3": "Upozornenia senzorov a zdroje iba s upozornením sú oddelené od bežného vyhodnotenia spustenia zóny.",
            "body2": "Názvy zón sú pre ľudí; RUBISE pri premenovaní existujúcej zóny zachováva stabilný interný kľúč zóny.",
            "bullet1": "Používajte zóny zodpovedajúce správaniu ochrany, napríklad Vstup, Obvod, Interiér alebo poschodie či oblasť.",
            "body": "Zóna zoskupuje spravované senzory alarmu, aby každý režim mohol skupinu zapnúť a použiť jedno pravidlo časovania. Senzor môže patriť do viacerých pomenovaných zón."
          },
          "troubleshooting": {
            "title": "Riešenie problémov",
            "bullet1": "Senzor chýba: pred priradením overte, že v Senzoroch existuje a je zapnutý.",
            "bullet5": "Zdanlivo duplicitné názvy: pred zmenou členstva porovnajte spravované ID senzorov v Senzoroch.",
            "bullet3": "Odstránená zóna stále ovplyvňuje súhrn režimu: otvorte a uložte režim, aby sa odstránili alebo nahradili zastarané odkazy na časovanie.",
            "bullet4": "Senzor spúšťa, hoci sa považoval za nechránený: skontrolujte pravidlo cieľovej zóny alebo Nepriradených a vylúčenia režimu.",
            "bullet2": "Senzor sa objavuje vo viacerých pravidlách: skontrolujte všetky jeho členstvá v bežných zónach a aktívne zóny v súčasnom režime.",
            "body": "Keď sa senzor objaví v nesprávnom pravidle, začnite jeho spravovaným ID senzora, skontrolujte každú bežnú zónu, ktorá ho obsahuje, a potom overte, ktoré z týchto zón sú v režime aktívne."
          },
          "unassigned": {
            "title": "Nepriradené senzory",
            "bullet1": "Každý režim môže Nepriradené chrániť alebo ignorovať nezávisle.",
            "bullet2": "Po odstránení pomenovanej zóny sa jej senzory bez inej zóny automaticky presunú do Nepriradených.",
            "bullet3": "Nové senzory zostávajú Nepriradené, kým ich zámerne neumiestnite do pomenovanej zóny.",
            "warning": "Nepredpokladajte, že nepriradený senzor sa ignoruje. Predvolené pravidlo režimu môže chrániť Nepriradené.",
            "body": "Nepriradené je vypočítaná skupina spravovaných senzorov, ktoré nepatria do žiadnej pomenovanej zóny. Nie je to uložená zóna, ktorú by sa dalo premenovať alebo odstrániť."
          },
          "testing": {
            "title": "Bezpečné testovanie zmien zón",
            "bullet1": "Rozbaľte každú zónu a overte, že obsahuje senzory, ktoré v nej čakáte.",
            "bullet3": "Otvorte každý zapnutý režim a overte aktívne zóny a oneskorenia pre jednotlivé zóny.",
            "bullet2": "Skontrolujte zoznam Nepriradených na senzory presunuté odstránením alebo neúplnou úpravou.",
            "bullet4": "Zastrážte kontrolovaný testovací režim a aktivujte jeden reprezentatívny senzor v každej zmenenej zóne.",
            "bullet5": "Overte očakávané oneskorenie vstupu alebo okamžité spustenie a potom odstrážte oprávneným prístupovým údajom.",
            "body": "Po úprave zón overte výsledné pravidlo zo stránok Zóny aj Režimy, než budete zastrážať bežne."
          },
          "membership": {
            "title": "Pridanie, premenovanie, presun a odstránenie",
            "bullet3": "Odstránenie odstráni pomenovanú zónu. Senzory bez inej zóny budú Nepriradené.",
            "bullet1": "Premenovanie zachová existujúci interný kľúč zóny a členstvo senzorov.",
            "bullet4": "Odstránenie zóny neodstráni jej senzory ani históriu ich aktivity.",
            "bullet2": "Presun senzora mení, ktoré pravidlo zóny a oneskorenie pre jednotlivé zóny sa uplatní na budúce udalosti.",
            "warning": "Súčasné odstránenie automaticky neprepíše každý uložený odkaz na oneskorenie režimu. Po odstránení skontrolujte a uložte dotknuté režimy.",
            "body": "Pridaním alebo úpravou zóny určíte, ktoré senzory obsahuje. Vybrané senzory zostanú aj v ostatných pomenovaných zónach, do ktorých patria."
          },
          "modeImpact": {
            "title": "Ako zmeny zón ovplyvňujú režimy",
            "bullet3": "Premenovaná zóna si zachová svoje pravidlo, pretože interný kľúč sa nezmenil.",
            "bullet2": "Novo vytvorená zóna bez výslovného staršieho nastavenia režimu sa považuje za aktívnu.",
            "bullet4": "Odstránená zóna zmizne z rozhrania Zón; jej senzory bez inej zóny sledujú pravidlo Nepriradených.",
            "bullet1": "Senzor presunutý do inej zóny okamžite sleduje pravidlo režimu cieľovej zóny.",
            "example": "Príklad: presun interiérového senzora pohybu do Vstupu mu v režime Preč môže dať oneskorenie vstupu, ak má Vstup oneskorené prepísanie.",
            "body": "Režimy ukladajú voľby aktívnych zón a voliteľné oneskorenia podľa stabilného kľúča zóny. Zmena členstva teda môže zmeniť ochranu bez zmeny samotnej karty režimu."
          },
          "behavior": {
            "title": "Vždy zapnuté a potvrdenie dvoma senzormi",
            "body": "Každá zóna má dve voliteľné správania v sekcii Správanie zóny v dialógu zóny.",
            "bullet1": "Vždy zapnuté (24 hodín): senzory zóny spustia alarm okamžite v každom stave, vrátane Odstráženého a počas oneskorení odchodu alebo vstupu. Žiadny režim, výnimka ani vyradenie otvoreného senzora ich nemôže umlčať.",
            "bullet2": "Vždy zapnuté použite pre senzory plynu, vody alebo sabotáže, ktoré musia spustiť sirénu. Bez toho tieto senzory posielajú iba svoje Upozornenie senzora, kým je alarm odstrážený.",
            "bullet3": "Vyžaduje druhý senzor: jedno spustenie alarm nespustí. V rámci okna (10 až 600 sekúnd) sa musí spustiť aj iný senzor v tej istej zóne. Nepotvrdené spustenie sa iba zaznamená v histórii.",
            "bullet4": "Potvrdenie vyžaduje aspoň dva senzory a nedá sa kombinovať s Vždy zapnuté. Senzor, ktorý je aj v zóne bez potvrdenia, stále spúšťa sám.",
            "warning": "Zóna Vždy zapnuté spustí deň aj noc, vrátane času, keď ste doma a alarm je odstrážený. Jeden dverný kontakt v zóne s potvrdením nikdy nespustí alarm sám."
          },
          "examples": {
            "title": "Praktické rozloženia a okrajové prípady",
            "bullet1": "Vstup: dvere používané na bežný príchod, často s oneskorením vstupu.",
            "bullet2": "Obvod: okná a vonkajšie otvory, ktoré sa môžu spúšťať okamžite.",
            "bullet3": "Interiér: senzory pohybu, bežne aktívne v režime Preč a neaktívne v režime Doma.",
            "bullet4": "Nepriradené: dočasná odkladacia oblasť, ktorú treba stále skontrolovať v každom režime.",
            "body": "Uprednostnite malý počet zón zameraných na správanie pred mnohými miestnosťami s rovnakými pravidlami.",
            "example": "Ak jedno okno potrebuje iné správanie než zvyšok Obvodu, použite vylúčenie senzora v režime alebo samostatnú zónu iba vtedy, keď je rozdiel zámerný a udržiavaný."
          }
        },
        "intro": "Usporiadajte spravované senzory do pomenovaných skupín ochrany a pochopte, ako zmeny zón ovplyvňujú zastrážané režimy.",
        "safetyNote": "Zóny usporadúvajú rozhodnutia alarmu; nenahrádzajú zapnutie senzorov, vylúčenia režimov ani časovanie pre jednotlivé režimy.",
        "modeReviewWarning": "Dôležité: po akejkoľvek zmene členstva v zóne, premenovaní alebo odstránení skontrolujte každý zapnutý režim. Pravidlo novej alebo nepriradenej zóny môže byť predvolene aktívne a odkazy na časovanie odstránenej zóny môžu v uložených údajoch režimu zostať, kým sa režim neaktualizuje."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Informácia",
          "warning": "Varovanie",
          "critical": "Kritická",
          "emergency": "Núdzová"
        },
        "snapshot": {
          "total": "Pravidlá",
          "enabled": "Zapnuté pravidlá",
          "recent": "Nedávne upozornenia",
          "disabled": "Vypnuté pravidlá",
          "scheduled": "Plánované pravidlá",
          "severity": "Predvolená závažnosť"
        },
        "related": {
          "rules": "Otvoriť Pravidlá",
          "zones": "Otvoriť Zóny",
          "sensors": "Otvoriť Senzory",
          "recent": "Otvoriť Nedávne upozornenia",
          "notifications": "Otvoriť Upozornenia",
          "messageEditor": "Otvoriť Editor správ",
          "settings": "Otvoriť nastavenia Upozornení senzorov",
          "history": "Otvoriť Históriu upozornení"
        },
        "sections": {
          "tutorials": {
            "title": "12. Návody",
            "bullet1": "Overte, že sa Test zobrazí v Histórii upozornení.",
            "bullet3": "Zopakujte počas pauzy a overte, že sa druhé upozornenie neodošle.",
            "bullet4": "Použite krátke dočasné časové okno plánu a overte správanie vo vnútri aj mimo neho.",
            "bullet2": "Overte, že sa skutočná aktivácia zobrazí v Histórii upozornení aj v Nedávnych upozorneniach.",
            "example": "Pre kontakt poštovej schránky vyberte zdroj kontaktu, závažnosť Informácia, Vždy, jedno osobné zariadenie a vypnuté vymazanie upozornenia.",
            "body": "Začnite jedným nízkorizikovým zdrojom a jedným známym zariadením. Uložte pravidlo Informácia, vždy aktívne, s krátkou pauzou, použite Test a potom vykonajte jednu skutočnú aktiváciu pri odstrážení alarmu."
          },
          "edgeCases": {
            "title": "14. Okrajové prípady",
            "bullet1": "Vypnuté alebo nedostupné zdroje nevytvárajú upozornenie ani nemenia stav alarmu.",
            "bullet2": "Zmeny členstva v zóne sa prejavia za behu; prázdne alebo odstránené zóny sa nemôžu spustiť.",
            "bullet3": "Odstránený cieľ alebo prázdna skupina môžu nechať bez zapnutého cieľa, takže sa neoznámi žiadne odoslanie.",
            "warning": "Zastrážený alarm môže ten istý zdroj nezávisle spracovať podľa svojho bežného pravidla režimu.",
            "bullet4": "Zlyhanie upozornenia nikdy nemení stav alarmu a ostatné vyhodnotené zariadenia sa stále skúšajú postupne.",
            "bullet5": "Pravidlá, nastavenia, Nedávne upozornenia a časové pečiatky pauzy sa ukladajú v úložisku Upozornení senzorov; čistenie podľa uchovávania sa stále uplatňuje.",
            "body": "Spravované udalosti sa vyhodnocujú ako aktivita; výslovné neaktívne udalosti a neaktívne stavy sa ignorujú. Binárne senzory Home Assistant sa spúšťajú iba pri skutočnom prechode z neaktívnej hodnoty na nastavenú aktívnu hodnotu, nie nepretržite, kým sú aktívne."
          },
          "events": {
            "title": "11. Udalosti Home Assistant",
            "warning": "Vyhnite sa slučkám automatizácií, ktoré opakovane menia ten istý zdroj. Pridajte podmienky a vhodnú pauzu.",
            "bullet2": "Je určená pre pokročilé automatizácie Home Assistant. Na spúšťanie akcií priamo z RUBISE prepojte pravidlo s Reakciou alarmu; Upozornenia senzorov žiadne iné akcie nespúšťajú.",
            "bullet1": "Udalosť obsahuje očistené metadáta pravidla, zdroja, senzora, zóny, závažnosti, plánu a cieľov, kde sú dostupné.",
            "body": "Keď sú zapnuté globálne publikovanie udalostí aj voľba udalosti pravidla, RUBISE po zaznamenaní spôsobilého upozornenia spustí rubise_home_alarm_sensor_alert."
          },
          "uses": {
            "title": "13. Bežné použitia",
            "bullet4": "Brána: kontakt, Vždy, 30-sekundová pauza.",
            "bullet3": "Skrinka s liekmi: kontakt, Vždy, zariadenie opatrovateľa, Varovanie.",
            "bullet1": "Zadná kôlňa: pohyb, Vždy, zariadenie majiteľa, Varovanie, 5-minútová pauza.",
            "bullet2": "Oddelená garáž: zóna, 22:00–07:00, bezpečnostná skupina, Varovanie, 2-minútová pauza.",
            "bullet5": "Dvere mrazničky: šablónový binárny senzor, ktorý sa aktivuje až po požadovanej dĺžke otvorenia.",
            "body": "Vyberte závažnosť a pauzu podľa ceny opakovanej aktivity, nie podľa dôležitosti názvu miestnosti."
          },
          "recent": {
            "title": "9. Nedávne upozornenia",
            "bullet1": "Nie je to História alarmu, História upozornení ani trvalé auditné úložisko.",
            "bullet2": "Dni uchovávania a maximálny počet záznamov sa riadia v Nastaveniach a čistia sa automaticky.",
            "bullet3": "Vymazanie Nedávnych upozornení odstráni iba tento prúd, nie pravidlá, senzory, časové pečiatky pauzy, Históriu alarmu ani Históriu upozornení.",
            "body": "Nedávne upozornenia sú krátky prúd za behu skutočných spustení Upozornení senzorov, ktoré prešli zhodou zdroja, plánom, pauzou a vyhodnotením cieľov. Môže zobrazovať pravidlo, zdroj, zónu, závažnosť, súhrn cieľov a čas."
          },
          "testing": {
            "title": "15. Bezpečné testovanie",
            "bullet1": "Použite jedno testovacie zariadenie a závažnosť Informácia alebo Varovanie.",
            "bullet4": "Otestujte nočný plán blízko jeho začiatku, polnoci a konca.",
            "bullet3": "Zopakujte vo vnútri pauzy aj po nej na overenie hraníc potlačenia.",
            "bullet2": "Pri odstrážení aktivujte zdroj a overte, že hlavný alarm zostáva Odstrážený.",
            "bullet5": "Interakciu so zastráženým alarmom testujte až po kontrole sirén, eskalácií, reakcií a spoľahlivého spôsobu odstráženia.",
            "warning": "Pred testovaním správania Kritická, Núdzová alebo zastráženého alarmu upozornite ľudí, ktorí môžu dostať bezpečnostné upozornenia.",
            "body": "Najprv otestujte smerovanie, potom skutočnú aktiváciu, pauzu, plán a nakoniec interakciu s alarmom v kontrolovanom prostredí."
          },
          "creating": {
            "title": "4. Vytvorenie pravidla",
            "bullet2": "Vyberte závažnosť Informácia, Varovanie, Kritická alebo Núdzová.",
            "bullet1": "Vyberte jedno alebo viac zapnutých zariadení na upozornenia alebo skupín.",
            "bullet3": "Vyberte Vždy, Plánované alebo Vypnuté a nastavte pauzu.",
            "bullet4": "Voliteľné ovládacie prvky zahŕňajú udalosť Home Assistant a umiestnenie iba s upozornením, keď to typ zdroja podporuje.",
            "bullet5": "Uložte a potom použite Test na overenie smerovania a vykreslenia správy bez simulácie zmeny stavu senzora.",
            "example": "Jasný názov, napríklad Aktivita v zadnej kôlni, sa diagnostikuje ľahšie než model zariadenia alebo interné ID entity.",
            "body": "Otvorte Pravidlá, vyberte Pridať pravidlo upozornenia, pomenujte ho podľa účelu, potom vyberte Spravovaný senzor, Binárny senzor Home Assistant alebo Zóna a zvoľte presné zdroje."
          },
          "troubleshooting": {
            "title": "16. Riešenie problémov",
            "bullet4": "Zlý čas: overte časové pásmo Home Assistant, jeho predvoľbu 12/24-hodinového formátu a deň začiatku nočného okna.",
            "bullet5": "Pravidlo zóny prestalo fungovať: overte, že zóna stále existuje a obsahuje zapnuté senzory.",
            "bullet2": "Žiadny záznam v Nedávnych: udalosť neprešla zhodou, plánom, pauzou alebo vyhodnotením cieľov.",
            "bullet6": "Udalosť HA chýba: zapnite globálne udalosti Upozornení senzorov aj voľbu udalosti pravidla.",
            "bullet1": "Záznam v Nedávnych je, ale telefón upozornenie nedostal: skontrolujte Históriu upozornení a správanie doručenia zariadenia.",
            "bullet3": "Príliš veľa upozornení: predĺžte pauzu, zúžte plán alebo použite šablónový binárny senzor s ohľadom na trvanie.",
            "body": "Ak Test funguje, ale skutočná aktivita nie, skontrolujte v tomto poradí globálne zapnutie, pravidlo, prechod stavu zdroja, plán, pauzu, zapnutie zdroja, súčasné členstvo v zóne a dostupnosť cieľa."
          },
          "alertOnly": {
            "title": "8. Senzory iba s upozornením",
            "bullet3": "Presun senzora mení jeho bežné správanie režimov a zón.",
            "bullet1": "Iba upozornenie je voľba organizácie senzora, nie prepínač upozornení.",
            "warning": "Pred potvrdením presunu do iba upozornenia skontrolujte Režimy a členstvo v zónach.",
            "bullet2": "Nevzťahuje sa na pravidlá binárnych senzorov Home Assistant ani priamo na pravidlá zón.",
            "body": "Podporované pravidlá spravovaných senzorov môžu presunúť senzory do vyhradenej oblasti iba s upozornením. Senzor zostáva zapnutý pre Upozornenia senzorov, ale cez toto priradenie zóny nespúšťa hlavný alarm."
          },
          "targets": {
            "title": "5. Ciele a závažnosť",
            "bullet1": "Informácia je vhodná pre bežnú aktivitu.",
            "bullet2": "Varovanie je pre aktivitu vyžadujúcu pozornosť.",
            "bullet3": "Kritická a Núdzová môžu zvoliť silnejšie správanie zariadenia a mali by sa používať zámerne.",
            "bullet4": "História upozornení zaznamenáva skutočné pokusy o doručenie pre jednotlivé zariadenia; Nedávne upozornenia sú iba prúd spustení Upozornení senzorov.",
            "warning": "Bežný pohyb so závažnosťou Kritická alebo Núdzová môže vyvolať správanie prepísania zvuku alebo hlasitosti nastavené pre dané zariadenie.",
            "body": "Pravidlo vyhodnotí vybrané skupiny a zariadenia na aktuálne zapnuté zariadenia na upozornenia. Skupiny používajú svoje aktuálne členstvo. Ak sa nevyhodnotí žiadny zapnutý cieľ, RUBISE nič neodošle ani nevytvorí úspešné spustenie v Nedávnych upozorneniach."
          },
          "overview": {
            "title": "1. Čo robia Upozornenia senzorov",
            "bullet1": "Nezastrážia ani neodstrážia alarm.",
            "bullet2": "Nevstupujú do Oneskorenia vstupu ani stavu Spustený.",
            "bullet3": "Neaktivujú sirény, reakcie alarmu ani Recepty.",
            "bullet4": "Nastavenia doručenia zariadení na upozornenia a správanie Editora správ sa stále uplatňujú.",
            "body2": "Po pokuse o skutočné odoslanie RUBISE uloží očistený záznam Nedávnych upozornení a môže spustiť voliteľnú udalosť Home Assistant.",
            "example": "Upozornenia senzorov použite pre kôlňu, bránu, schránku, skrinku, dvere mrazničky, dielňu, sklad alebo inú aktivitu, o ktorej chcete vedieť, bez toho, aby sa brala ako vlámanie.",
            "body": "Upozornenia senzorov vás upozornia, keď sa vybrané binárne zdroje aktivity stanú aktívnymi, aj keď je RUBISE Home Alarm odstrážený. Zodpovedajúce pravidlo pred odoslaním skontroluje svoj plán, pauzu pre jednotlivý zdroj a zapnuté ciele upozornení."
          },
          "sources": {
            "title": "3. Zdroje a typy pravidiel",
            "bullet2": "Pravidlá zón ukladajú ID zón a členstvo vyhodnocujú za behu.",
            "bullet3": "Presun senzora do vybranej zóny alebo z nej mení, čo jeho pravidlo zóny sleduje.",
            "bullet4": "Prázdna, odstránená alebo neplatná zóna nemôže vytvoriť upozornenie a vyžaduje kontrolu konfigurácie.",
            "bullet1": "Číselné entity sa nesledujú priamo; najprv vytvorte binárny senzor Threshold alebo šablónový binárny senzor v Home Assistant.",
            "example": "Teplota mrazničky nad limitom: číselný senzor → binárny senzor Threshold v Home Assistant → pravidlo Upozornenia senzora.",
            "body": "Pravidlá spravovaných senzorov sledujú zdroje spravované RUBISE vrátane podporovaných senzorov RF Bridge, MQTT, ESPHome, Home Assistant a vlastných. Pravidlá binárnych senzorov Home Assistant sledujú vybrané entity binary_sensor. Pravidlá zón sledujú aktuálnych členov vybraných zón RUBISE."
          },
          "settings": {
            "title": "10. Nastavenia Upozornení senzorov",
            "bullet2": "Predvolené hodnoty vypĺňajú nové alebo neúplné hodnoty pravidiel; nemenia hlavné režimy alarmu.",
            "bullet3": "Tieto nastavenia nemenia oneskorenie vstupu, pripomienky spustenia, sirény ani pravidlá upozornení alarmu.",
            "bullet1": "Ciele, závažnosť, pauza, plán a nastavenia udalosti špecifické pre pravidlo majú prednosť, ak sú uložené.",
            "body": "Nastavenia obsahujú predvolené hodnoty Upozornení senzorov a limity prúdu za behu: predvolenú skupinu, závažnosť, pauzu, automatický čas Home Assistant, pravidlo udalosti Home Assistant a uchovávanie Nedávnych upozornení s maximálnym počtom záznamov."
          },
          "schedules": {
            "title": "6. Plány a časové okná",
            "example": "Oddelená garáž: pracovné dni 22:00–06:00 a víkendy 23:00–08:00.",
            "bullet1": "Viaceré okná môžu pokrývať rôzne obdobia pracovných dní a víkendov.",
            "bullet3": "Zmeny letného času sa riadia údajmi o časovom pásme dodanými Home Assistant.",
            "bullet2": "Automaticky sa používa súčasné časové pásmo Home Assistant; neplatné časové pásmo platformy sa za behu bezpečne vráti na UTC.",
            "body2": "Nočné okno, napríklad pondelok 22:00 až 06:00, začína v pondelok večer a pokračuje do utorka ráno. Vybraný deň je deň začiatku.",
            "body": "Vždy povoľuje aktivitu kedykoľvek. Plánované povoľuje aktivitu iba v jednom z uložených okien. Vypnuté ponechá pravidlo, ale nikdy ho nenechá spustiť."
          },
          "limits": {
            "title": "17. Limity a automatizácie Home Assistant",
            "bullet2": "Pre ľubovoľné služby, skripty, opakovania, vetvenie alebo ovládanie zariadení použite automatizácie Home Assistant.",
            "bullet3": "Pre stav vlámania, oneskorenie vstupu, sirény, reakcie, pripomienky a eskaláciu použite hlavný alarm.",
            "bullet1": "Pre číselné hodnoty, trvania alebo zložené podmienky použite binárny senzor Threshold alebo šablónový binárny senzor v Home Assistant.",
            "bullet4": "Upozornenia senzorov ponechajte pre stručný prehľad aktivity s predvídateľnými plánmi, pauzami, cieľmi a závažnosťou.",
            "body": "Upozornenia senzorov zámerne sledujú binárnu aktivitu a poskytujú smerovanie iba s upozornením. Nie sú to všeobecný nástroj automatizácie."
          },
          "cooldown": {
            "title": "7. Pauza a opakovaná aktivita",
            "bullet4": "Vymazanie Nedávnych upozornení neobnovuje časové pečiatky pauzy pravidla.",
            "bullet1": "Aktivita počas pauzy sa zahodí, nezaradí sa na neskoršie doručenie.",
            "bullet2": "Aktivácia je spôsobilá, keď je uplynulý čas rovný pauze alebo väčší.",
            "bullet3": "Časové pečiatky pauzy sa aktualizujú po vyhodnotení cieľov a dokončení pokusov o upozornenie.",
            "example": "Pri 60-sekundovej pauze sa aktivita o 12:00:20 po upozornení o 12:00:00 potlačí; aktivita o 12:01:00 môže byť spôsobilá.",
            "body": "Pauza sa kontroluje pre každé pravidlo a každý spúšťajúci zdroj. V pravidle zóny pauza jedného senzora automaticky nepotláča iný senzor v tej istej zóne."
          },
          "comparison": {
            "title": "2. Upozornenia senzorov a hlavný alarm",
            "bullet1": "Ten istý fyzický senzor sa môže zúčastňovať v oboch systémoch.",
            "bullet2": "Upozornenie senzora nikdy nepotláča bežné spustenie alarmu, keď je senzor v zastrážanom režime spôsobilý.",
            "bullet3": "Pridanie senzora do každého režimu z neho robí detekciu vlámania; pridanie pravidla upozornenia iba hlási spôsobilú aktivitu.",
            "warning": "Pri testovaní senzora, ktorý patrí aj do aktívnej zóny alarmu, očakávajte oba výsledky a počítajte so sirénami, eskaláciami a upozorneniami alarmu.",
            "body": "Hlavný alarm chráni aktívne zóny podľa súčasného zastráženého režimu a môže vstúpiť do Oneskorenia vstupu alebo stavu Spustený. Upozornenia senzorov sú nezávislé pravidlá iba s upozornením s vlastnými zdrojmi, plánom, cieľmi, závažnosťou a pauzou."
          }
        },
        "title": "Pomocník k Upozorneniam senzorov",
        "openAria": "Otvoriť pomocníka k Upozorneniam senzorov",
        "intro": "Zistite, ako funguje monitorovanie senzorov a zón iba s upozornením bez zmeny hlavného stavu alarmu.",
        "safetyNote": "Upozornenia senzorov môžu upozorniť aj pri odstrážení alarmu, ale nikdy nezastrážia, neodstrážia, nespustia Oneskorenie vstupu, nespustia sirény ani neprevedú reakcie alarmu."
      },
      "sosDuress": {
        "title": "Pomocník k SOS / Nátlaku",
        "intro": "Pochopte núdzové profily, PIN, incidenty, upozornenia, ovládanie Inteligentnej karty alarmu, hardvérové zdroje a bezpečné testovanie.",
        "openAria": "Otvoriť pomocníka k SOS a Nátlaku",
        "safetyNote": "SOS a Nátlak môžu kontaktovať dôveryhodné osoby, vytvárať trvalé núdzové incidenty alebo spustiť bežný alarm. Skôr než sa na ne niekto spolieha, skontrolujte každé správanie a cieľ doručenia.",
        "snapshot": {
          "enabled": "Núdzový postup",
          "incident": "Aktuálny incident",
          "targets": "Priame trasy",
          "sources": "Zapnuté zdroje",
          "repeat": "Pravidlo opakovania",
          "escalation": "Eskalácia"
        },
        "related": {
          "devices": "Otvoriť Zariadenia na upozornenia",
          "messageEditor": "Otvoriť Editor správ",
          "history": "Otvoriť Históriu upozornení",
          "alarmCard": "Otvoriť nastavenia Karty alarmu",
          "esphome": "Otvoriť Správcu ESPHome",
          "users": "Otvoriť Používateľov a prístupové údaje",
          "system": "Otvoriť nastavenia Systému",
          "alarmHistory": "Otvoriť Históriu alarmu"
        },
        "sections": {
          "overview": {
            "title": "1. Čo je SOS / Nátlak",
            "body": "SOS / Nátlak je núdzový postup RUBISE určený iba pre núdzu. Vytvára samostatný, trvalý incident s núdzovým profilom, správaním, zdrojom, trasou upozornení a životným cyklom incidentu.",
            "body2": "Môže zostať nezávislý od bežného alarmu alebo zámerne vstúpiť do bežnej cesty Spustený. O tom, ktorý účinok nastane, rozhoduje zvolené správanie.",
            "bullet1": "Nátlak je určený pre skryté situácie vynúteného odstráženia.",
            "bullet2": "SOS je určené pre výslovné situácie paniky alebo okamžitej pomoci.",
            "bullet3": "Aktívny incident zostáva samostatne preskúmateľný, aj keď sa bežný alarm javí pokojný alebo neskôr zmení stav.",
            "example": "Vyhradené tlačidlo paniky môže vytvoriť viditeľný incident SOS, kým PIN nátlaku môže vytvoriť skrytý incident počas zdanlivo bežného odstráženia."
          },
          "separation": {
            "title": "2. Prečo je oddelený od alarmu",
            "body": "Stav bežného alarmu odpovedá, či je objekt Odstrážený, Zastrážovanie, Čaká, Zastrážený alebo Spustený. Núdzový incident odpovedá, či niekto ohlásil SOS alebo Nátlak a či zasahujúci incident potvrdili alebo uzavreli.",
            "bullet1": "Iba incident môže upozorniť a auditovať bez zmeny stavu alarmu.",
            "bullet2": "Tichý nátlak môže uplatniť svoj skrytý účinok, kým incident zostáva aktívny.",
            "bullet3": "Spustiť alarm zámerne vytvorí núdzový incident aj bežné spustenie alarmu.",
            "warning": "Pokojný alebo Odstrážený povrch alarmu nepovažujte za dôkaz, že neexistuje incident Nátlaku."
          },
          "comparison": {
            "title": "3. Nátlak a SOS",
            "body": "Profil vyjadruje význam aktivácie. Nátlak uprednostňuje diskrétnosť; SOS uprednostňuje viditeľnú núdzovú reakciu. Ktorýkoľvek profil sa dá spárovať s kompatibilným správaním, ale párovanie by malo zodpovedať skutočnému prípadu použitia.",
            "bullet1": "Profil Nátlak: vynútená interakcia, skryté hlásenie, dôveryhodní príjemcovia, predvolene diskrétne rozhranie.",
            "bullet2": "Profil SOS: výslovná panika, viditeľný incident, núdzové upozornenia, voliteľné spustenie alarmu.",
            "bullet3": "Pre oba profily používajte rôzne PIN a jasne označené hardvérové zdroje.",
            "warning": "Skrytý postup Nátlaku nenastavujte tak, aby vysielal viditeľné ukazovatele, ktoré by mohli niekoho vystaviť väčšiemu riziku."
          },
          "behaviors": {
            "title": "4. Režimy správania",
            "body": "Každá aktivácia používa jeden zo štyroch režimov správania vlastnených backendom.",
            "bullet1": "Tichý nátlak: vytvorí skrytý incident, pošle dôveryhodné upozornenia a použije nastavený pokojne vyzerajúci účinok.",
            "bullet2": "Hlasná panika: vytvorí viditeľný núdzový incident a dá sa spárovať so sirénami alebo núdzovými akciami.",
            "bullet3": "Iba incident: vytvorí incident a upozorní naň bez zmeny bežného stavu alarmu.",
            "bullet4": "Spustiť alarm: vytvorí incident a vstúpi do bežného reťazca spustenia alarmu vrátane jeho reakcií a upozornení alarmu.",
            "warning": "Spustiť alarm môže vyvolať upozornenia SOS / Nátlak aj bežné upozornenia Alarm spustený. Otestujte obe trasy."
          },
          "pins": {
            "title": "5. PIN, predvolené hodnoty a zámok",
            "body": "Aktivácia Nátlaku, aktivácia SOS a ovládanie incidentu používajú samostatné nastavenia PIN. Surové hodnoty PIN tento sprievodca nikdy nezobrazuje, API konfigurácie ich nevracajú a nie sú súčasťou upozornení ani udalostí.",
            "bullet1": "Dodaný PIN Nátlaku je 000000. Pred skutočným použitím ho zmeňte; podpora PIN Nátlaku je v predvolenej konfigurácii zapnutá.",
            "bullet2": "Dodaný PIN SOS je 111111. Podpora PIN SOS je na začiatku vypnutá.",
            "bullet3": "Dodaný PIN ovládania incidentu je 222222. Ovládanie incidentu je na začiatku vypnuté a nemôže aktivovať SOS.",
            "bullet4": "Predvolené núdzové PIN vyžadujú pri ponechaní výslovné potvrdenie testovania.",
            "bullet5": "Núdzová aktivácia môže byť podľa pravidla povolená aj počas bežného zámku PIN. Prístup ovládania incidentu počas zámku je samostatné nastavenie a predvolene je vypnutý.",
            "bullet6": "Zmeny konfigurácie a vymazanie chránené správcom sa stále riadia Zámkom konfigurácie a autorizáciou backendu.",
            "warning": "Nikdy nepoužívajte znova bežný PIN používateľa, PIN Nátlaku, PIN SOS ani PIN ovládania incidentu."
          },
          "lifecycle": {
            "title": "6. Životný cyklus incidentu",
            "body": "Incident prechádza stavmi Aktívny, Potvrdený a Uzavretý. Tieto stavy sú nezávislé od bežného stavu alarmu.",
            "bullet1": "Aktívny: núdza zostáva nevyriešená a opakovanie alebo eskalácia môže pokračovať.",
            "bullet2": "Potvrdený: oprávnená osoba zaznamená, že incident videla; incident nie je vyriešený.",
            "bullet3": "Uzavretý: incident je vyriešený, opakované upozornenia sa zastavia a riešiteľ sa bezpečne zaznamená.",
            "bullet4": "Opakovaná aktivácia počas aktívneho incidentu aktualizuje aktívny incident namiesto vytvorenia nesúvisiaceho bežného stavu alarmu.",
            "bullet5": "Zoznam nedávnych incidentov je kontrolný povrch; audit a história alarmu zostávajú trvalými dôkazovými povrchmi.",
            "warning": "Potvrdený neznamená bezpečný a automaticky neznamená Uzavretý."
          },
          "notifications": {
            "title": "7. Upozornenia, opakovania a eskalácia",
            "body": "SOS / Nátlak používa bežný nástroj upozornení vrátane jazyka pre jednotlivé zariadenia, správania podľa závažnosti, správania doručenia, priamych zariadení, skupín, šablón Editora správ a Histórie upozornení.",
            "bullet1": "Opakovanie možno vypnúť, nechať pokračovať do potvrdenia alebo nechať pokračovať do uzavretia.",
            "bullet2": "Predvolený interval opakovania je päť minút; validácia za behu vynucuje minimum 30 sekúnd.",
            "bullet3": "Potvrdenie zastaví pripomienky, keď je toto pravidlo zapnuté. Uzavretie vždy zastaví opakovania aktívneho incidentu.",
            "bullet4": "Eskalácia je voliteľná a predvolene vypnutá. Spustí sa iba vtedy, keď incident zostane po nastavenom oneskorení nevyriešený.",
            "bullet5": "Potvrdenie zastaví eskaláciu iba vtedy, keď to pravidlo eskalácie výslovne uvádza; uzavretie ju zastaví.",
            "bullet6": "História upozornení zaznamenáva pokusy pre jednotlivé zariadenia ako Prijaté, Zlyhalo, Preskočené, Čaká alebo Prerušené bez tvrdenia, že ich človek prijal.",
            "warning": "Vyberte iba dôveryhodných príjemcov. Núdzové správy môžu odhaliť, že nastal incident alebo skrytá udalosť Nátlaku."
          },
          "incidentControl": {
            "title": "8. Potvrdenie a uzavretie",
            "body": "Ovládacie prvky panela a Inteligentnej karty alarmu používajú príznaky autorizácie backendu. Podľa pravidla môže byť operácia dostupná priamo, vyžadovať PIN ovládania incidentu alebo PIN správcu.",
            "bullet1": "Potvrdiť zaznamená, že niekto incident videl, a pri nastavení môže zastaviť pripomienky.",
            "bullet2": "Uzavrieť vyrieši incident, zastaví opakované upozornenia a zaznamená, kto ho vyriešil.",
            "bullet3": "Vyžadovať správcu na uzavretie je predvolene zapnuté.",
            "bullet4": "Voliteľný PIN ovládania incidentu možno nastaviť pre potvrdenie, uzavretie alebo potvrdenie a následné uzavretie.",
            "bullet5": "Zadanie PIN ovládania incidentu funguje iba počas aktívneho incidentu SOS / Nátlak a samo SOS nespustí.",
            "warning": "Neuzatvárajte incident len preto, aby ste umlčali upozornenia. Najprv overte, že núdza je vyriešená."
          },
          "sources": {
            "title": "9. Núdzové zdroje",
            "body": "Vyhradené záznamy zdrojov môžu určiť spravovaný senzor alebo hardvérový signál ako Nátlak alebo SOS a vybrať jeho správanie. Zdroje môžu napájať podporované cesty RF Bridge, MQTT, Home Assistant, ESPHome alebo spravovaných senzorov.",
            "bullet1": "Iba núdza vylučuje zdroj z bežnej účasti v alarme.",
            "bullet2": "Aj senzor alarmu necháva zdroj spôsobilý na bežné vyhodnotenie režimu aj na núdzovú aktiváciu.",
            "bullet3": "Vypnuté, chýbajúce, neznáme alebo neplatné zdroje nezískavajú núdzové oprávnenie.",
            "bullet4": "Retained sken MQTT alebo neznámy prístupový údaj odmietne jeho vlastná bezpečnostná cesta a nestane sa núdzovým pokusom o PIN.",
            "warning": "Pre vyhradené vstupy paniky alebo skryté vstupy použite Iba núdza, pokiaľ sa zámerne nevyžaduje bežné správanie pri vlámaní."
          },
          "smartCard": {
            "title": "10. Nastavenie Inteligentnej karty alarmu",
            "body": "Nastavenia Karty alarmu riadia viditeľnosť incidentov, voliteľné akcie, viditeľné tlačidlo SOS s podržaním a skryté gestá. Ide o ovládacie prvky prezentácie a vstupu; backend stále overuje každú žiadosť.",
            "bullet1": "Viditeľné incidenty SOS sú predvolene zapnuté; diskrétne incidenty Nátlaku sú predvolene skryté.",
            "bullet2": "Ovládacie prvky Potvrdiť a Uzavrieť sú predvolene zapnuté, ale zobrazia sa iba vtedy, keď to incident a pravidlo backendu dovoľujú.",
            "bullet3": "Viditeľné tlačidlo SOS je predvolene vypnuté. Po zapnutí používa potvrdené podržanie s predvolenými tromi sekundami.",
            "bullet4": "Skryté núdzové akcie sú predvolene vypnuté a môžu používať podržanie rohu vľavo hore, vpravo hore, vľavo dole alebo vpravo dole, podržanie Odstrážiť alebo podržanie vybraného tlačidla PIN.",
            "bullet5": "Skryté podržania sú predvolene tri sekundy a môžu vyžadovať krok potvrdenia.",
            "bullet6": "Ovládacie prvky s akciami chránené PIN zostávajú pri neskoršom použití podliehať aktuálnemu stavu incidentu a autorizácii.",
            "warning": "Skryté gestá nie sú bezpečnosť utajením. Otestujte riziko náhodnej aktivácie na každom rozložení telefónu a tabletu."
          },
          "hardware": {
            "title": "11. ESPHome a hardvérové panely",
            "body": "Spravované panely ESPHome a iné nastavené integrácie môžu odoslať zámer SOS / Nátlak cez bežný núdzový reťazec RUBISE. Panel dodáva zámer; RUBISE vlastní identitu, autorizáciu, správanie, vytvorenie incidentu a smerovanie upozornení.",
            "bullet1": "Nevkladajte skutočné PIN, štítky ani tajné údaje prístupových údajov do vygenerovaného YAML, topicov MQTT, protokolov ani popisov tlačidiel.",
            "bullet2": "Pre operácie SOS, Nátlak, potvrdenie a uzavretie používajte odlišné ovládacie prvky a zámerné podržanie.",
            "bullet3": "Pred spoliehaním sa na hardvér overte správanie pri offline, opätovnom pripojení, dvojitom stlačení a nedostupnej službe.",
            "bullet4": "Hardvérový ukazovateľ úspechu musí odrážať výsledok backendu, nie iba lokálne stlačenie tlačidla.",
            "example": "Nástenné tlačidlo paniky odošle zámer SOS. RUBISE vytvorí incident a vráti prijatý alebo odmietnutý výsledok cez cestu spravovaného panela."
          },
          "events": {
            "title": "12. Udalosti Home Assistant",
            "body": "Pokročilé automatizácie môžu počúvať očistené udalosti životného cyklu bez prijímania PIN alebo tajných údajov prístupových údajov.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatizácie nesmú predpokladať, že udalosť skontroloval človek. Pridajte výslovné podmienky, vyhnite sa slučkám a zachovajte rozdiel medzi Potvrdený a Uzavretý."
          },
          "uses": {
            "title": "13. Odporúčané použitia",
            "body": "Núdzové profily používajte iba v situáciách, kde je cenný trvalý incident a zámerná cesta reakcie.",
            "bullet1": "Skryté hlásenie vynúteného odstráženia s jedinečným PIN Nátlaku a dôveryhodnými súkromnými príjemcami.",
            "bullet2": "Zámerné tlačidlo paniky, ktoré vytvorí viditeľný incident SOS.",
            "bullet3": "Tlačidlo na zdravotnú pomoc alebo asistenciu s režimom Iba incident, keď je bežné spustenie alarmu nevhodné.",
            "bullet4": "Núdzový vstup, ktorý zámerne spúšťa sirény a bežný alarm cez Spustiť alarm.",
            "bullet5": "Spravovaný nástenný panel s výslovnými ovládacími prvkami potvrdenia a uzavretia pre oprávnených zasahujúcich."
          },
          "unsafeUses": {
            "title": "14. Nebezpečné použitia, ktorým sa treba vyhnúť",
            "body": "Núdzové správanie by sa nemalo pripájať na bežné, hlučné alebo nejednoznačné ovládacie prvky.",
            "bullet1": "Nepoužívajte ľahko uhádnuteľný predvolený PIN mimo kontrolovaného testovania.",
            "bullet2": "Neposielajte skryté upozornenia Nátlaku nedôveryhodným, zdieľaným ani nápadne zobrazeným zariadeniam.",
            "bullet3": "Nepoužívajte bežné senzory pohybu ako vstupy paniky bez silného filtrovania a jasného dôvodu.",
            "bullet4": "Nedovoľte, aby jediné náhodné klepnutie vytvorilo núdzu; používajte zámerné podržania alebo chránený hardvér.",
            "bullet5": "Nepredpokladajte, že potvrdenie rieši nebezpečenstvo alebo že prijatie upozornenia dokazuje, že ho niekto videl.",
            "bullet6": "Nevytvárajte automatizácie Home Assistant, ktoré automaticky uzatvárajú incidenty bez overeného bezpečnostného postupu."
          },
          "setup": {
            "title": "15. Návod na kompletné nastavenie",
            "body": "Núdzový postup stavajte od doručovania upozornení smerom dovnútra a každú vrstvu testujte, kým všetci dotknutí vedia, že ide o test.",
            "bullet1": "Pridajte a otestujte dôveryhodné Zariadenia na upozornenia, skupiny, jazyk a správanie doručenia.",
            "bullet2": "Zapnite SOS / Nátlak a vyberte samostatné predvolené správanie pre Nátlak a SOS.",
            "bullet3": "Zmeňte každý núdzový PIN, ktorý plánujete používať; nepoužívané typy PIN nechajte vypnuté.",
            "bullet4": "Vyberte pravidlá zastavenia opakovania a eskalácie a overte ich ciele.",
            "bullet5": "Zámerne nastavte pravidlá ovládania incidentu a uzavretia správcom.",
            "bullet6": "Pridajte vyhradené núdzové zdroje a rozhodnite sa medzi Iba núdza a Aj senzor alarmu.",
            "bullet7": "V prípade potreby nastavte viditeľnosť Inteligentnej karty alarmu, ovládacie prvky, podržania a skryté gestá.",
            "bullet8": "Nastavte a overte zámery ESPHome alebo hardvéru bez vkladania tajných údajov.",
            "bullet9": "Pošlite testy doručenia a potom vytvorte, potvrďte a uzavrite jeden označený testovací incident.",
            "bullet10": "Pred vyhlásením postupu za pripravený skontrolujte Históriu upozornení, Históriu alarmu a Auditný denník konfigurácie.",
            "warning": "Pred testami informujte každého príjemcu. Hlasná panika a Spustiť alarm môžu aktivovať skutočné reakcie v domácnosti."
          },
          "testing": {
            "title": "16. Návod na bezpečné testovanie",
            "body": "Pred testovaním viditeľnej paniky alebo bežného spustenia alarmu začnite upozorneniami a režimom Iba incident.",
            "bullet1": "Overte, že alarm je Odstrážený a je k dispozícii spoľahlivý prístupový údaj správcu.",
            "bullet2": "Použite test doručenia panela a v Histórii upozornení overte každé zamýšľané zariadenie.",
            "bullet3": "Vytvorte test Iba incident, overte Aktívny, potvrďte ho, overte Potvrdený a potom ho uzavrite.",
            "bullet4": "Otestujte opakovanie do potvrdenia aj do uzavretia s krátkym bezpečným intervalom a potom obnovte zamýšľaný interval.",
            "bullet5": "Testujte naraz jeden hardvérový zdroj alebo zdroj karty a overte jeho profil, správanie, označenie zdroja a viditeľnosť incidentu.",
            "bullet6": "Až potom testujte Tichý nátlak, Hlasnú paniku alebo Spustiť alarm s ovládanými sirénami a reakciami.",
            "warning": "Nikdy nevykonávajte neohlásený test Nátlaku ani paniky. Núdzoví príjemcovia môžu reagovať, ako keby bol incident skutočný."
          },
          "edgeCases": {
            "title": "17. Okrajové prípady",
            "body": "Núdzové spracovanie zostáva opatrné, keď je konfigurácia, identita, stav alebo doručenie neúplné.",
            "bullet1": "Potvrdenie môže zastaviť pripomienky, ale ponechá incident nevyriešený.",
            "bullet2": "Eskalácia môže pokračovať po potvrdení, pokiaľ nie je zapnutá jej voľba zastavenia pri potvrdení.",
            "bullet3": "Zlyhanie služby upozornení incident nevymaže ani neuzavrie.",
            "bullet4": "Spustiť alarm môže vytvoriť núdzový aj bežný prúd upozornení Alarm spustený.",
            "bullet5": "Diskrétne incidenty Nátlaku karta skrýva, pokiaľ nie sú výslovne zapnuté, ale v backende zostávajú aktívne.",
            "bullet6": "Vypnutý PIN ovládania incidentu nemôže z bežnej klávesnice potvrdzovať ani uzatvárať.",
            "bullet7": "Prístup ovládania incidentu počas bežného zámku je zamietnutý, pokiaľ nie je samostatne zapnutý.",
            "bullet8": "Vymazanie nedávnych záznamov rozhrania neodstráni auditné dôkazy ani dôkazy z histórie alarmu.",
            "bullet9": "Duplicitná alebo opakovaná aktivácia aktualizuje aktívny núdzový kontext namiesto autorizácie nesúvisiacich akcií.",
            "bullet10": "Zámok konfigurácie chráni zmeny nastavení, ale nenahrádza núdzovú autorizáciu za behu."
          },
          "troubleshooting": {
            "title": "18. Riešenie problémov",
            "body": "Postup sledujte v poradí: globálne zapnutie, zdroj alebo PIN, zvolené správanie, aktívny incident, vyhodnotenie cieľov, doručenie na zariadenie a autorizácia ovládania incidentu.",
            "bullet1": "Žiadny incident: overte, že SOS / Nátlak, PIN alebo zdroj a jeho profil sú zapnuté.",
            "bullet2": "Incident je, ale telefón správu nedostal: skontrolujte nastavené ciele, Zariadenia na upozornenia a Históriu upozornení.",
            "bullet3": "Nátlak sa na karte nezobrazuje: diskrétne incidenty sú predvolene skryté; bezpečne skontrolujte nastavenie zobrazenia karty.",
            "bullet4": "Chýba Potvrdiť alebo Uzavrieť: skontrolujte viditeľnosť na karte a pravidlo backendu can_acknowledge a can_clear.",
            "bullet5": "Žiada sa PIN správcu: uzavretie je predvolene chránené správcom.",
            "bullet6": "Opakovanie pokračuje po potvrdení: opakovanie môže byť nastavené do uzavretia alebo môže byť vypnuté zastavenie pri potvrdení.",
            "bullet7": "Chýba udalosť eskalácie: overte, že eskalácia je zapnutá, oneskorenie uplynulo, incident zostal nevyriešený a vysielanie udalostí je zapnuté.",
            "bullet8": "Hardvérové stlačenie odmietnuté: skontrolujte výsledok spravovaného panela a protokoly backendu; nespoliehajte sa iba na lokálnu LED."
          },
          "security": {
            "title": "19. Bezpečnostné a súkromné hranice",
            "body": "RUBISE drží núdzovú autorizáciu a stav incidentu v backende. Tento sprievodca a jeho živý súhrn sú iba na čítanie a nikdy nezobrazujú nastavené PIN, surové štítky, aliasy prístupových údajov, tokeny akcií ani prihlasovacie údaje upozornení.",
            "bullet1": "PIN sa overujú cez chránené cesty backendu a do panela sa nevracajú.",
            "bullet2": "Upozornenia a udalosti obsahujú očistený kontext, nie surové prístupové údaje.",
            "bullet3": "Záznamy incidentov a auditu identifikujú bezpečných aktérov a zdroje, kde sú dostupné, bez odhalenia tajných údajov.",
            "bullet4": "K núdzovým nastaveniam, živým podrobnostiam incidentov a cieľom doručenia by mali mať prístup iba oprávnení používatelia konfigurácie.",
            "bullet5": "Pred zdieľaním mimo domácnosti skontrolujte zálohy, diagnostiku, výstupy MQTT, ESPHome a automatizácií.",
            "warning": "SOS / Nátlak je lokálna bezpečnostná pomôcka, nie monitorovaná núdzová služba. Overte si, ako sa vo vašej lokalite kontaktuje skutočná pomoc."
          }
        }
      },
      "recipes": {
        "related": {
          "notificationHistory": "Otvoriť Históriu upozornení",
          "modes": "Otvoriť Režimy",
          "sensors": "Otvoriť Senzory",
          "alarmHistory": "Otvoriť Históriu alarmu",
          "alarmScheduler": "Otvoriť Plánovač alarmu",
          "alarmReactions": "Otvoriť Reakcie alarmu",
          "actionSchedules": "Otvoriť Plány akcií",
          "smartArm": "Otvoriť Inteligentné spúšťače zastrážení",
          "vacationSchedules": "Otvoriť Plány dovolenky",
          "phoneDeparture": "Otvoriť nastavenie Odchodu telefónu",
          "tags": "Otvoriť Štítky"
        },
        "title": "Pomocník k Receptom",
        "snapshot": {
          "current": "Aktuálne zobrazenie",
          "reactions": "Zapnuté reakcie",
          "alarmSchedules": "Zapnuté plány alarmu",
          "smartArm": "Zapnuté pravidlá Inteligentného zastrážania",
          "actionSchedules": "Zapnuté plány akcií",
          "vacationSchedules": "Zapnuté plány dovolenky"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Okrajové prípady",
            "bullet3": "Reštarty neprehrávajú zmeškané časové spätné volania.",
            "bullet1": "Odstránené alebo nedostupné entity blokujú svoju akciu alebo ju zlyhajú namiesto hádania.",
            "bullet2": "Prekrývajúce sa plány sa môžu vykonať oba, pokiaľ tomu nezabránia ich limity režimov alebo časy.",
            "bullet5": "Duplicitné spätné volania sú chránené, kde je to možné, ale nezávislé recepty zostávajú nezávislé.",
            "body": "Kontroly za behu sú zámerne opatrné, keď sa konfigurácia alebo stav Home Assistant neočakávane zmenia.",
            "bullet4": "Globálna ochrana zastrážania odmietne každú žiadosť o zastrážanie, pokiaľ súčasný stav alarmu nie je Odstrážený."
          },
          "overview": {
            "title": "1. Čo robia Recepty",
            "bullet3": "Reakcie alarmu spúšťajú akcie, keď nastanú vybrané stavy životného cyklu alarmu.",
            "bullet1": "Plánovač alarmu vyžiada zastrážanie alebo voliteľne odstrážanie v nastavený čas.",
            "bullet4": "Plány akcií a dovolenky spúšťajú registrované akcie Home Assistant alebo bezpečné kompatibilitné udalosti.",
            "bullet2": "Inteligentné spúšťače zastrážení vyžiadajú zastrážanie po tom, ako pravidlo senzora alebo prítomnosti prejde svojimi ochranami.",
            "body": "Recepty poskytujú bežnú orchestráciu zameranú na alarm bez potreby samostatnej automatizácie Home Assistant pre každú rutinu."
          },
          "actionSchedules": {
            "title": "9. Plány akcií",
            "bullet2": "Záverečné akcie nočného rozsahu sa vykonajú nasledujúci deň.",
            "warning": "Test vykoná nastavené akcie voči skutočným cieľom Home Assistant.",
            "bullet3": "Vykonajú sa iba nastavené záverečné akcie; RUBISE nevyvodzuje, ako zvrátiť každé volanie služby.",
            "bullet1": "Spôsobilosť určujú názov, zapnutý stav, dni v týždni, čas začiatku a konca a voliteľný limit režimu alarmu.",
            "body": "Plány akcií vykonajú zoznam úvodných akcií v pevný čas a na konci časového rozsahu môžu vykonať záverečné akcie."
          },
          "troubleshooting": {
            "title": "17. Riešenie problémov",
            "bullet5": "Duplicitná akcia: hľadajte prekrývajúce sa Recepty a automatizácie Home Assistant.",
            "bullet1": "Žiadne ďalšie spustenie: skontrolujte zapnutý stav, dni v týždni, čas a stav plánovača.",
            "bullet4": "Nesprávny miestny čas: skontrolujte časové pásmo Home Assistant a nastavenie zobrazenia hodín panela.",
            "bullet3": "Akcia zlyhala: overte, že cieľ stále existuje a údaje služby alebo udalosti sú platné.",
            "bullet2": "Zablokované zastrážanie: skontrolujte súčasný stav alarmu, dostupnosť režimu, pravidlo PIN, senzory a podmienky.",
            "body": "Keď sa recept nespustí, sledujte v tomto poradí jeho uloženú aktiváciu, plán alebo spúšťač, ochrany za behu, vyhodnotenie cieľov a posledný výsledok."
          },
          "scheduleConcepts": {
            "title": "4. Pojmy plánov",
            "bullet3": "Limity režimov sa kontrolujú v čase vykonania.",
            "bullet1": "Spustenie musia povoliť zapnuté nastavenie aj nastavenie dní v týždni.",
            "warning": "Pred spoliehaním sa na plány bez dozoru skontrolujte časové pásmo Home Assistant.",
            "bullet4": "Zmeškané spustenia počas reštartu alebo výpadku sa automaticky neprehrávajú.",
            "bullet2": "Nočný rozsah začína vo vybraný deň a končí nasledujúce ráno.",
            "body": "Plány používajú miestny čas Home Assistant. Uložené časy zostávajú v 24-hodinovom tvare, aj keď panel zobrazuje 12-hodinové hodiny."
          },
          "vacationSchedules": {
            "title": "10. Plány dovolenky",
            "bullet3": "Úvodné a záverečné akcie zostávajú výslovné, aj cez nočné okná.",
            "warning": "Vypnite alebo vymažte Ručné zapnutie, keď už dočasné prepísanie nie je potrebné.",
            "bullet2": "Môžete vyžadovať iba režim Dovolenka, keď sa rutina nesmie spúšťať v iných režimoch alarmu.",
            "bullet1": "Ručné zapnutie je zámerné prepísanie a je oddelené od vypočítaného okna plánu.",
            "body": "Plány dovolenky poskytujú opakujúce sa okná podobné dátumom pre rutiny, ktoré sa majú spúšťať iba vo vybrané dni a časy."
          },
          "examples": {
            "title": "13. Praktické príklady",
            "bullet1": "Zastrážiť preč každý pracovný večer záznamom Plánovača alarmu.",
            "bullet2": "Vyžiadať Zastrážiť preč po zatvorení stabilného senzora posledného východu pomocou Inteligentného zastrážania.",
            "bullet4": "Spustiť svetelnú scénu v pevných časoch podobných západu slnka pomocou Plánu akcií.",
            "bullet3": "Zapnúť vybrané svetlá, keď sa alarm stane Spustený, pomocou Reakcie alarmu.",
            "bullet5": "Použiť Plán dovolenky pre rutiny so vzhľadom obývaného domu, kým je aktívny režim Dovolenka.",
            "body": "Začnite jednou úzkou rutinou, overte ju a až potom pridajte ďalšie podmienky alebo príjemcov."
          },
          "statusResults": {
            "title": "12. Stavy a výsledky",
            "bullet1": "Vypnuté znamená, že uložené pravidlo zostáva dostupné, ale nemôže sa spustiť.",
            "bullet2": "Zablokované alebo preskočené vysvetľuje, prečo sa žiadna požadovaná akcia nepoužila.",
            "bullet4": "Pre súvisiace dôkazy životného cyklu a doručenia použite Históriu alarmu a Históriu upozornení.",
            "bullet3": "Úspešný výsledok akcie znamená, že nastavený reťazec žiadosť prijal; konečný stav zistíte v stave cieľa v Home Assistant.",
            "body": "Riadky Receptov zobrazujú uloženú aktiváciu a prevádzkové údaje, ako je ďalšie spustenie, posledné spustenie, posledný výsledok, čakajúce oneskorenie, pripravené, zablokované, preskočené alebo vypnuté."
          },
          "safeTesting": {
            "title": "16. Bezpečný postup testovania",
            "bullet2": "Použite skúšobné testy, kde sú dostupné, a prečítajte si každý blokátor.",
            "bullet1": "Recept ponechajte vypnutý, kým kontrolujete polia a ciele.",
            "bullet4": "Overte nočné časovanie, časové pásmo, limity režimov a správanie pri reštarte.",
            "bullet5": "Konečný recept zapnite až vtedy, keď sú jeho výsledok a história zrozumiteľné.",
            "bullet3": "Pri testoch so skutočnými akciami vyberte neškodný cieľ a sledujte stav a protokoly Home Assistant.",
            "body": "Nové rutiny testujte v kontrolovanom okne s jedným pozorovateľným cieľom skôr, než zapnete vykonávanie bez dozoru."
          },
          "actions": {
            "title": "3. Typy akcií a bezpečnosť",
            "bullet1": "Uprednostnite registrované ciele, pretože RUBISE ich vie overiť a jasne opísať.",
            "bullet2": "Ručné ID entít sú pre ciele, ktoré nie sú uvedené, a musia presne zodpovedať Home Assistant.",
            "warning": "Test ručnej akcie môže prepnúť skutočné zariadenie, spustiť skript alebo vyslať skutočnú udalosť.",
            "bullet3": "Údaje vlastnej udalosti musia byť platný JSON a nemali by obsahovať PIN, tokeny ani prihlasovacie údaje.",
            "body": "Akcie Receptov môžu ovládať registrovaný cieľ Home Assistant, volať podporovanú službu, aktivovať scénu alebo skript, alebo vyslať vlastnú udalosť."
          },
          "phoneDeparture": {
            "title": "7. Zastrážanie pri odchode telefónu",
            "bullet3": "Živá mapa je iba diagnostická a nikdy nerozhoduje, či sa alarm smie zastrážiť.",
            "bullet2": "Musí prejsť smerovanie upozornení, aktuálnosť údajov, pripravenosť zóny Doma a podmienky Nezastrážiť.",
            "warning": "Obnovenie polohy Companion je na báze najlepšej snahy. Zastarané alebo nedostupné údaje o prítomnosti bezpečne blokujú.",
            "body": "Profily Odchodu telefónu používajú stav osoby alebo sledovača zariadenia v Home Assistant ako autoritu pre prechody Doma a Preč.",
            "bullet1": "Profily môžu sledovať, poslať výzvu Rýchleho zastrážiť alebo vyžiadať automatické zastrážanie po odkladacej lehote.",
            "bullet4": "Odchod telefónu nikdy neodstráži a nemôže zmeniť alarm, ktorý je už zastrážený, čaká, zastrážuje sa, je spustený, neznámy alebo nedostupný."
          },
          "haAutomations": {
            "title": "2. Recepty a automatizácie Home Assistant",
            "bullet1": "Recepty použite, keď viditeľné polia opisujú celú rutinu.",
            "warning": "Nespúšťajte tú istú rutinu v oboch systémoch, pokiaľ duplicitné vykonanie nie je zámerné.",
            "body": "Recepty sú udržiavané skratky pre bežné rutiny alarmu. Nenahrádzajú automatizácie Home Assistant.",
            "bullet2": "Automatizácie Home Assistant použite pre zložité vetvenie, šablóny, číselné prahy, opakovania, dlhé reťazce akcií alebo integrácie, ktoré tu nie sú zastúpené."
          },
          "tests": {
            "title": "11. Správanie testu a ručného spustenia",
            "body": "Test neznamená to isté v každej oblasti Receptov.",
            "bullet2": "Testovanie Plánovača alarmu sleduje bežný reťazec alarmu a môže zmeniť stav alarmu.",
            "bullet3": "Testy Reakcie alarmu, Plánu akcií a Plánu dovolenky vykonávajú skutočné nastavené akcie.",
            "bullet1": "Testovanie pravidla Inteligentného zastrážania a pripravenosť alebo simulácia Odchodu telefónu sú skúšobné behy a nezastrážia.",
            "warning": "Pred testovaním určite každý cieľ a zabezpečte, aby boli sirény, zámky, dvere, osvetlenie a členovia domácnosti pripravení."
          },
          "limits": {
            "title": "18. Limity a pokročilé pokyny",
            "bullet2": "Neprehrávajú zmeškané plány po výpadku.",
            "bullet4": "Pokročilú logiku presuňte do automatizácií Home Assistant a pre každú rutinu ponechajte jedného jasného vlastníka.",
            "body": "Recepty uprednostňujú viditeľné, predvídateľné rutiny pred univerzálnym jazykom automatizácie.",
            "bullet1": "Neposkytujú ľubovoľné šablóny, slučky, vetviace grafy ani zaručené opakovania.",
            "bullet3": "Nevyvodzujú vlastníctvo, nezvracajú akcie a neobchádzajú autorizáciu alarmu ani bezpečnostné kontroly."
          },
          "connections": {
            "title": "14. Prepojenia s ostatnými časťami RUBISE",
            "bullet1": "Popisy a dostupnosť režimov pochádzajú z Režimov.",
            "bullet2": "Zdroje Inteligentného zastrážania pochádzajú zo spravovaných Senzorov a ich súčasného stavu.",
            "bullet3": "Výsledky a výzvy Odchodu telefónu používajú nastavené zariadenia na upozornenia a skupiny.",
            "bullet4": "História alarmu vysvetľuje prechody stavov; História upozornení vysvetľuje pokusy o odoslanie a potvrdenia.",
            "body": "Recepty znova používajú existujúce Režimy, Senzory, Používateľov, Upozornenia, ciele akcií, históriu a kanonický reťazec alarmu."
          },
          "smartArm": {
            "bullet2": "Inteligentné zastrážanie iba zastráži a nikdy neodstráži.",
            "bullet1": "Šablóny sú východiská; skontrolujte každé vygenerované pole.",
            "bullet3": "Čakajúce oneskorenie sa zruší, keď pravidlo už nespĺňa podmienky.",
            "warning": "Používajte stabilné zámerné zdroje, nie senzory, ktoré bežne kolíšu alebo sa aktivujú náhodou.",
            "bullet4": "Testovací vyhodnocovač je skúšobný beh a hlási, či by pravidlo žiadalo zastrážanie.",
            "body": "Inteligentné zastrážanie sleduje nastavený spravovaný senzor a môže vyžiadať jeden režim zastrážania, keď jeho spúšťač, oneskorenie, plán, pravidlo PIN, podmienky a pauza prejdú.",
            "title": "6. Inteligentné spúšťače zastrážení"
          },
          "alarmReactions": {
            "bullet2": "Akcie sa vykonávajú v poradí cez spoločný vykonávač akcií.",
            "bullet1": "Popis vysvetľuje rutinu; vybrané čipy stavov určujú, kedy sa spustí.",
            "warning": "Predchádzajte slučkám, keď akcia reakcie môže vyvolať ďalšiu vybranú udalosť životného cyklu.",
            "bullet3": "Reakcia priamo nemení stav alarmu, pokiaľ jej nastavená akcia výslovne nevolá službu alarmu.",
            "body": "Reakcie alarmu vykonajú svoj zoznam akcií, keď alarm vstúpi do jedného z vybraných stavov životného cyklu vrátane zastráženého, odstráženého, spusteného, čakajúceho alebo nastavených stavov SOS.",
            "title": "8. Reakcie alarmu"
          },
          "alarmScheduler": {
            "warning": "Test záznamu Plánovača alarmu môže zastrážiť alebo odstrážiť skutočný alarm.",
            "bullet2": "Plánované odstrážanie je zámerne len na výslovné povolenie, pretože znižuje bezpečnosť.",
            "bullet3": "Stále platí bežná dostupnosť režimu, kontroly senzorov, autorizácia a ochrany podľa aktuálneho stavu.",
            "bullet1": "Každý záznam určuje názov, zapnutý stav, akciu, čas, dni v týždni, pravidlo PIN, pauzu a voliteľné akcie po úspechu.",
            "body": "Plánovač alarmu posiela žiadosť Zastrážiť doma, preč, na noc, na dovolenku, s vlastným vyradením alebo výslovne povolenú žiadosť Odstrážiť cez bežný reťazec alarmu.",
            "title": "5. Plánovač alarmu"
          },
          "tags": {
            "title": "19. Štítky",
            "body": "Štítok je nálepka alebo vytlačený kód, ktorý zastráži, odstráži alebo spustí akcie, keď ho niekto naskenuje telefónom alebo panelom alarmu.",
            "bullet1": "Štítok nikdy nedokazuje, kto ho naskenoval. Na zastráženie a odstráženie je naďalej potrebný PIN, osobný štítok alebo vlastný telefón danej osoby.",
            "bullet2": "Pri každom štítku vyberte, či jeho akcie môže na paneli alarmu spustiť ktokoľvek, alebo či sa panel najprv opýta, kto to je.",
            "bullet3": "Ak alarm požiadavku odmietne, nespustia sa ani ostatné akcie štítka.",
            "bullet4": "Stratený štítok nahraďte tu. Stará nálepka alebo vytlačený kód prestane po uložení fungovať.",
            "warning": "Kto vytlačený kód uvidí, môže si ho skopírovať. Pri zámkoch, garážových bránach a bránach nechajte panel opýtať sa, kto to je."
          }
        },
        "snapshotTabs": {
          "action_schedules": "Plány akcií",
          "vacation_schedules": "Plány dovolenky",
          "alarm_scheduler": "Plánovač alarmu",
          "reactions": "Reakcie alarmu",
          "smart_arm": "Inteligentné spúšťače zastrážení",
          "tags": "Štítky"
        },
        "openAria": "Otvoriť pomocníka k Receptom",
        "intro": "Pochopte plány a akcie RUBISE zamerané na alarm, vyberte správny nástroj a testujte zmeny bez prekvapení.",
        "safetyNote": "Niektoré testy Receptov vykonávajú skutočné akcie a testy Plánovača alarmu môžu zmeniť stav alarmu. Pred použitím Test si prečítajte sekciu o testovaní."
      },
      "devices": {
        "related": {
          "mqtt": "Otvoriť Správcu MQTT",
          "rfBridge": "Otvoriť RF Bridge",
          "sensors": "Otvoriť Senzory",
          "recipes": "Otvoriť Recepty",
          "esphome": "Otvoriť Správcu ESPHome",
          "alarmSensors": "Otvoriť Senzory alarmu",
          "alarmActions": "Otvoriť Akcie alarmu",
          "eventSources": "Otvoriť Zdroje udalostí",
          "sensorAlerts": "Otvoriť Upozornenia senzorov",
          "notifications": "Otvoriť Upozornenia",
          "notificationDevices": "Otvoriť Zariadenia na upozornenia"
        },
        "title": "Pomocník k zariadeniam",
        "snapshotTabs": {
          "inputs": "Senzory alarmu",
          "outputs": "Akcie alarmu",
          "events": "Zdroje udalostí",
          "mobile": "Zariadenia na upozornenia"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Okrajové prípady",
            "bullet3": "Duplicitný zdroj: dve väzby pre jeden fyzický senzor môžu vytvoriť opakovanú aktivitu.",
            "bullet5": "Zmena schémy vlastnej udalosti: pred zapnutím dôsledkov pre alarm aktualizujte mapovania polí a znova otestujte.",
            "warning": "Odstránenie entity Home Assistant automaticky neodstráni každý odkaz RUBISE na jej spravovaný senzor alebo cieľ akcie.",
            "bullet4": "Obnovená entita: pred opätovným pripojením overte vlastníctvo zdroja, aby sa interné zrkadlo nezamenilo za externý zdroj.",
            "bullet2": "Odstránené zariadenie: vypnite alebo odstráňte jeho spravovaný záznam RUBISE po potvrdení, že naň neodkazujú žiadne Recepty, zóny ani pravidlá.",
            "bullet1": "Premenovaná entita: aktualizujte alebo znova vytvorte väzbu; staré ID entity sa nestane automaticky novým v každom uloženom zázname.",
            "body": "Registre entít a fyzické integrácie sa časom menia. RUBISE zachováva uloženú konfiguráciu, takže zastaralé odkazy vyžadujú zámernú kontrolu."
          },
          "alarmSensors": {
            "title": "4. Senzory alarmu",
            "bullet1": "Vytvoriť nový senzor dá entite nové spravované ID senzora a zobrazovaný názov.",
            "bullet3": "Typ senzora vyberte podľa fyzického správania, nielen podľa názvu entity.",
            "bullet5": "Po pripojení overte zapnutý stav, väzby a vlastníctvo zdroja v Senzoroch.",
            "bullet4": "Použite iba upozornenie, keď má aktivita podporovať Upozornenia senzorov bez spustenia zastráženého alarmu.",
            "example": "Pre binary_sensor.front_door vytvorte senzor Dvere, priraďte ho do Vstupu a otestujte prechody zatvorené → otvorené pri odstrážení.",
            "bullet2": "Prepojiť s existujúcim senzorom pripojí entitu k spravovanému záznamu, ktorý už predstavuje ten istý fyzický zdroj.",
            "warning": "Nepripájajte ten istý fyzický kontakt cez niekoľko živých zdrojov, pokiaľ sa duplicitné udalosti zámerne nespracúvajú.",
            "body": "Pripojenie externého binary_sensor vytvorí alebo prepojí spravovaný senzor RUBISE s väzbou ha_entity_state. Väzba prevádza zmeny stavu Home Assistant na normalizovanú aktivitu pre zóny, režimy, históriu a Upozornenia senzorov."
          },
          "alarmActions": {
            "title": "5. Akcie alarmu",
            "bullet1": "Svetlá a spínače bežne podporujú zapnúť, vypnúť a prepnúť.",
            "bullet4": "Akcie odomknutia a sirény sú označené ako rizikové a môžu vyžadovať potvrdenie.",
            "bullet3": "Sirény môžu sprístupniť tón, trvanie a hlasitosť; ich aktivácia je skutočný test s veľkým dopadom.",
            "example": "Zaregistrujte svetlo na chodbe a potom pomocou Reakcie alarmu v Receptoch ho zapnite iba pri udalosti Spustený.",
            "warning": "Akcia Test môže volať skutočnú službu Home Assistant. Pred testom upozornite osoby v dome a vyberte neškodný stav.",
            "bullet5": "Ručná záloha služby je pokročilá, nemusí byť testovateľná a musí používať presnú doménu, službu a ID entity.",
            "bullet2": "Skripty sa spustia, scény sa aktivujú, tlačidlá sa stlačia, zámky sa zamknú alebo odomknú a rolety sa otvoria, zatvoria alebo zastavia, keď je to podporované.",
            "body": "Akcie alarmu registrujú ciele, ktoré môžu Recepty ovládať po udalostiach alarmu alebo podľa plánov. Zisťovanie schopností obmedzuje každý cieľ na akcie podporované jeho doménou Home Assistant a príznakmi funkcií."
          },
          "eventSources": {
            "title": "6. Zdroje udalostí",
            "example": "Namapujte event.doorbell na spravovaný senzor Zvonček a akceptujte iba typ udalosti stlačenia.",
            "bullet1": "Každý zdroj prepojte s existujúcim spravovaným senzorom alebo vytvorte jasne pomenovaný cieľový senzor.",
            "bullet4": "Neaktívne mapovania môžu vytvoriť samostatnú normalizovanú neaktívnu udalosť, keď ju zdroj poskytuje.",
            "bullet3": "Pri udalostiach zbernice sa vyžaduje namapované ID senzora; chýbajúce alebo neznáme ciele sa bezpečne zahodia.",
            "bullet2": "Pri entitách udalostí vyberte akceptované typy udalostí, keď sa majú počítať iba niektoré stlačenia alebo gestá.",
            "warning": "Rozloženie payloadu udalosti patrí zdrojovej integrácii a môže sa zmeniť. Po aktualizácii tejto integrácie otestujte.",
            "body2": "Ručný externý zdroj udalostí počúva jeden presný názov udalosti zbernice Home Assistant a mapuje vybrané polia payloadu na ID senzora, názov, typ, stav a časovú pečiatku.",
            "body": "Entita udalosti Home Assistant predstavuje jednorazový výskyt, napríklad stlačenie tlačidla alebo zazvonenie. RUBISE zistí zmenu jej časovej pečiatky a môže voliteľne filtrovať atribút event_type skôr, než vytvorí normalizovanú aktivitu senzora."
          },
          "troubleshooting": {
            "title": "15. Riešenie problémov",
            "bullet7": "Zastaraný pohľad: skontrolujte stav synchronizácie a vyriešte každú viditeľnú neuloženú zmenu alebo konflikt.",
            "bullet3": "Vstup neaktívny: overte, že entita mení stav a že spravovaný senzor aj väzba sú zapnuté.",
            "bullet2": "Nesprávna skupina zdroja: skontrolujte pôvod a väzbu spravovaného senzora v Senzoroch alebo v jeho správcovi zdroja.",
            "bullet5": "Udalosť ignorovaná: overte presný názov udalosti, filter typu udalosti, mapovanie ID senzora a polia payloadu.",
            "bullet4": "Akcia nedostupná: skontrolujte register schopností, príznaky funkcií, dostupnosť entity a presnú službu.",
            "body": "Sledujte reťazec od vlastniacej integrácie cez stav Home Assistant, objavenie RUBISE, uloženú väzbu a pravidlá až po konečnú akciu.",
            "bullet1": "Entita chýba: obnovte, overte, že existuje v Home Assistant, a skontrolujte, či jej doménu podporuje príslušné zobrazenie objavovania.",
            "bullet6": "Upozornenie chýba: otestujte výsledné zariadenie v Upozorneniach a v Histórii upozornení skontrolujte stav Prijaté, Zlyhalo alebo Preskočené."
          },
          "overview": {
            "title": "1. Čo robia Zariadenia",
            "bullet1": "Senzory alarmu pripájajú vstupy aktivity k reťazcu spravovaných senzorov.",
            "bullet3": "Zdroje udalostí prekladajú jednorazové udalosti Home Assistant na spravovanú aktivitu senzorov.",
            "bullet4": "Zariadenia na upozornenia registrujú mobilné služby notify, ručné služby notify alebo vlastné ciele udalostí Home Assistant.",
            "example": "Dverný kontakt sa tu môže objaviť, pripojiť ako Senzor alarmu, priradiť do zóny a potom ho vyhodnocujú zapnuté režimy zastrážania.",
            "body": "Zariadenia objavujú kompatibilné entity, ktoré už existujú v Home Assistant, a pomáhajú ich pripojiť k RUBISE. Nenahrádzajú integráciu, ktorá vlastní fyzické zariadenie.",
            "body2": "Po zavedení spravujte záznamy senzorov alarmu v Senzoroch, akcie v Receptoch, smerovanie upozornení v Upozorneniach a hardvér špecifický pre zdroj v Správcovi MQTT, RF Bridge alebo Správcovi ESPHome.",
            "bullet2": "Akcie alarmu registrujú ovládateľné entity Home Assistant pre Recepty."
          },
          "notificationDevices": {
            "title": "7. Zariadenia na upozornenia",
            "bullet3": "Ciele entity notify volajú objavenú entitu notify.* cez podporovanú cestu akcie notify. Hodia sa pre integrácie, ktoré sprístupňujú entity namiesto jednotlivých služieb.",
            "bullet5": "Výstupy udalostí spúšťajú nastavenú udalosť Home Assistant s ohraničenou, verzovanou obálkou pre automatizácie a externé mosty; nie sú to push zariadenia.",
            "warning": "Prijatie volania služby notify Home Assistant nedokazuje, že telefón upozornenie zobrazil alebo človek správu prečítal. Pri iných typoch cieľov prijatie podobne potvrdzuje iba to, že Home Assistant prijal žiadosť o službu, akciu alebo udalosť.",
            "bullet1": "Ciele Mobile App používajú služby notify.mobile_app_* a môžu podporovať akcie, správanie doručenia platformy a udalosti potvrdenia Companion.",
            "bullet4": "Ciele staršej služby notify zachovávajú kompatibilitu s nainštalovanými službami notify, ktoré sa nedajú vyjadriť ako entita notify.",
            "bullet2": "Ciele push v prehliadači HTML5 používajú službu notify HTML5 v Home Assistant. Doručenie ovplyvňuje stav prehliadača a oprávnení; potvrdenia iba pre Companion a mobilné akcie nie sú dostupné.",
            "example": "Tu objavte telefón Companion, cieľ prehliadača HTML5 alebo entitu notify; nastavte a otestujte cieľ a až potom otvorte Upozornenia, keď potrebujete skupiny, trasy udalostí, šablóny alebo Históriu.",
            "body": "Zariadenia na upozornenia registrujú ciele doručenia v jednom spoločnom modeli RUBISE. Podporované ciele zahŕňajú služby Mobile App aplikácie Companion, push v prehliadači HTML5, entity notify, staršie služby notify a Výstupy udalostí Home Assistant. Registrácia cieľ automaticky nepridá do každého pravidla upozornení.",
            "bullet8": "Použite postup Test cieľa a skontrolujte jeho transport, účinné pravidlo a výsledok potvrdenia skôr, než sa spoliehate na smerovanie alarmu, SOS alebo Upozornení senzorov.",
            "bullet7": "Každý cieľ nastavte tu: zapnutie, jazyk, predvolené správanie a správanie podľa závažnosti, prepísanie hlasitosti, potvrdenia, eskalácia a diagnostika platformy používajú kanonickú konfiguráciu Upozornení.",
            "bullet6": "Automatické objavovanie zaznamenáva metadáta vlastníctva Home Assistant a vyhýba sa ticho zlučovaným cieľom, ktoré majú iba podobné názvy.",
            "body2": "Každý cieľ deklaruje schopnosti. RUBISE zachováva jednotné smerovanie, jazyk, šablóny, skupiny a Históriu a zapína iba funkcie, ktoré vybraný transport vie bezpečne podporiť.",
            "bullet12": "Skupiny, smerovanie udalostí, šablóny, vlastníctvo pravidiel eskalácie a história doručenia zostávajú v Upozorneniach. Táto stránka upravuje záznam cieľa bez duplikovania týchto úložísk.",
            "bullet10": "Ciele prehliadača HTML5 zahŕňajú opravu, opätovnú kontrolu, opätovné načítanie integrácie, test a výslovné pokyny na nahradenie. Prijatie službou nie je dôkaz, že prehliadač upozornenie zobrazil.",
            "bullet9": "Pre osobné zariadenie Companion priraďte jedného používateľa RUBISE a skontrolujte zabezpečené schválenie, záložný PIN, predvolené pravidlo chránených akcií, prepísania pre jednotlivé akcie a pripravenosť. Zdieľané zariadenia alebo zariadenia iba na upozornenia sa nemôžu vydávať za používateľa.",
            "bullet11": "Odobrať z RUBISE je vratné a potláča opätovné objavenie. Obnoviť vráti cieľ vypnutý; zapnite ho zámerne po kontrole obnovených trás. Trvalé odstránenie zachováva pravidlá potlačenia životného cyklu zdokumentované v RUBISE."
          },
          "examples": {
            "title": "12. Bežné príklady nastavenia",
            "bullet4": "Svetlo alarmu: zaregistrujte svetlo a pridajte reakciu Spustený v Receptoch.",
            "bullet1": "Dverný kontakt: pripojte binary_sensor.entry_door, vyberte Dvere, priraďte Vstup a nastavte oneskorenie vstupu.",
            "bullet5": "Udalosť zvončeka: namapujte entitu udalosti na spravovaný zdroj a použite postup iba s upozornením.",
            "body": "Začnite jedným vstupom a jedným neškodným výstupom, overte celú cestu a potom pridajte ďalšie zariadenia.",
            "bullet2": "Pohyb: pripojte binárny senzor pohybu, priraďte Interiér a zapnite túto zónu iba vo vhodných režimoch.",
            "example": "Zdroj otestujte v Home Assistant, pripojte ho v Zariadeniach, overte ho v Senzoroch, priraďte jeho pravidlá a nakoniec spustite kontrolovaný test od začiatku do konca.",
            "bullet3": "Upozornenie na únik: pripojte binárny senzor vlhkosti a použite Upozornenia senzorov alebo správanie iba s upozornením, keď nemá nikdy spustiť alarm proti vlámaniu."
          },
          "discovery": {
            "title": "2. Objavovanie a vlastníctvo",
            "bullet1": "Senzory vlastnené MQTT sa spravujú v Správcovi MQTT.",
            "bullet2": "Integrované alebo externé senzory RF Bridge sa spravujú v RF Bridge.",
            "bullet3": "Väzby entít Home Assistant a vlastné spravované záznamy sa spravujú v Senzoroch.",
            "bullet4": "Zrkadlá vytvorené RUBISE sú zoskupené osobitne, aby sa nepripájali druhýkrát.",
            "bullet5": "Objavovanie nepreberá vlastníctvo od integrácie Home Assistant, ktorá entitu vytvorila.",
            "warning": "Nevažte zrkadlo RUBISE späť do RUBISE. Použite akciu správy zdroja zobrazenú pri riadku.",
            "example": "Binárny senzor integrovaného RF Bridge je v Zariadeniach iba informatívny, pretože jeho spárovaný spravovaný senzor už existuje v RF Bridge a Senzoroch.",
            "body": "Obnoviť číta živé stavy a metadáta registra Home Assistant. RUBISE klasifikuje spravované zdroje podľa uloženého pôvodu a údajov o väzbe skôr, než použije metadáta entity s nižšou istotou."
          },
          "safeTesting": {
            "title": "14. Kontrolný zoznam bezpečného testovania",
            "bullet1": "Najprv overte stav alebo udalosť zdrojovej entity v Home Assistant.",
            "bullet4": "Pri upozorneniach pošlite najprv jedno testovacie zariadenie, až potom testujte skupiny.",
            "bullet2": "Pripojte jedno zariadenie a potvrďte jeho spravovaný záznam a vlastníctvo zdroja.",
            "bullet6": "Potom skontrolujte Históriu alarmu, Históriu upozornení a diagnostiku zdroja.",
            "bullet3": "Pri akciách vyberte neškodný cieľový stav a vyhnite sa odomknutiu, siréne alebo deštruktívnym skriptom.",
            "body": "Testujte pri odstrážení alarmu, keď sú ľudia informovaní a je k dispozícii známy spôsob odstráženia.",
            "warning": "Dialóg Pomocník k zariadeniam je iba na čítanie, ale ovládacie prvky Test inde môžu vykonávať skutočné volania služieb.",
            "bullet5": "Pri vstupoch alarmu zastrážte kontrolovaný režim, vyskúšajte zamýšľané oneskorenie a pred eskaláciou odstrážte."
          },
          "compatibility": {
            "title": "3. Kompatibilné entity Home Assistant",
            "bullet2": "Zdroje udalostí používajú entity event.*; externé zdroje udalostí môžu počúvať aj pomenovanú udalosť zbernice Home Assistant.",
            "bullet1": "Trieda zariadenia Home Assistant mení význam a zobrazenie, ale nedokazuje, že senzor je bezpečný na použitie v alarme.",
            "bullet3": "Nedostupné a neznáme entity zostávajú viditeľné na diagnostiku, ale nemali by sa na ne spoliehať, kým nie je vlastniaca integrácia v poriadku.",
            "example": "Číselný teplotný senzor nie je priamo vstupom alarmu. V Home Assistant vytvorte pomocníka Threshold alebo šablónový binárny senzor a potom pripojte tento binárny senzor.",
            "body2": "Automatické objavovanie akcií uvádza entity light, switch, button, select, number, script, scene a siren. Register schopností môže navyše modelovať ciele lock, cover, fan, input_boolean a media_player, keď sú zaregistrované cez podporované alebo ručné postupy.",
            "body": "Objavovanie vstupov alarmu akceptuje entity binary_sensor. Rozpoznáva triedy zariadení dvere, otvor, pohyb, okno, garážové dvere, obsadenosť, dym, vlhkosť, vibrácie, plyn, oxid uhoľnatý, sabotáž, zámok, zvuk, problém, bezpečnosť a batéria, kým ostatné binárne senzory zostávajú dostupné na zámerné ručné posúdenie."
          },
          "manualFallbacks": {
            "title": "8. Ručné pridania a zálohy",
            "bullet1": "Pridať ručný senzor alarmu akceptuje presné ID entity binary_sensor.",
            "bullet4": "Ručné zdroje udalostí vyžadujú presný názov udalosti a výslovné mapovania polí.",
            "bullet2": "Ručné ciele akcií vyžadujú presnú cestu entity alebo služby a mali by sa testovať opatrne.",
            "bullet3": "Ručné služby notify vynechávajú predponu notify., keď tak formulár popisuje ID služby.",
            "warning": "Nikdy nevkladajte prístupové tokeny, heslá, PIN, hodnoty štítkov, tajné údaje webhookov ani prihlasovacie údaje brokera do názvov alebo údajov udalostí.",
            "bullet5": "Ručný záznam zostáva závislý od vlastniacej integrácie Home Assistant a môže sa stať nedostupným, ak sa entita alebo služba premenuje.",
            "example": "Ak je podporovaná služba notify nainštalovaná, ale neobjavená, pridajte jej presnú službu notify a pošlite nízkorizikový test v Upozorneniach.",
            "body": "Ručné pridania existujú pre entity alebo služby, ktoré bezpečné objavovanie nevie klasifikovať. Vyžadujú presné identifikátory a neobchádzajú bežné overovanie."
          },
          "statesTesting": {
            "title": "11. Stavy, dostupnosť a testovanie",
            "bullet2": "Overte, že sa entity udalostí aktualizujú pri každom zamýšľanom stlačení alebo geste.",
            "bullet4": "Overte, že služby upozornení sú zapnuté, a otestujte každé výsledné zariadenie.",
            "bullet5": "Testy opakujte po premenovaní entít, opätovnom načítaní integrácií, aktualizáciách firmvéru alebo zmenách registra.",
            "bullet1": "Pred pripojením binárnych senzorov overte v Nástrojoch pre vývojárov Home Assistant, že prepínajú medzi vypnuté a zapnuté.",
            "bullet3": "Overte, že ciele akcií sprístupňujú očakávanú podporovanú akciu, a pred testom skontrolujte varovania.",
            "example": "Dvere zobrazené ako nedostupné opravte v ich vlastniacej integrácii pred testovaním režimov alarmu.",
            "body": "Stav entity Home Assistant sú živé prevádzkové údaje. RUBISE nerobí nedostupnú entitu spoľahlivou tým, že ju zaregistruje."
          },
          "limits": {
            "title": "16. Limity a pokročilé pokyny pre Home Assistant",
            "bullet1": "V tomto postupe Zariadení sú priamymi vstupmi alarmu iba entity binary_sensor.",
            "bullet3": "Vlastné udalosti a ručné zálohy služieb vyžadujú pokročilé znalosti Home Assistant.",
            "bullet4": "Použite pomocníkov Threshold alebo Template z Home Assistant na normalizáciu nepodporovaných údajov pred RUBISE.",
            "bullet5": "Pre konfiguráciu a diagnostiku špecifickú pre zdroj použite Správcu MQTT, RF Bridge alebo Správcu ESPHome.",
            "bullet2": "Objavovanie je založené na doméne a nezaručuje, že je fyzické zariadenie vhodné na bezpečnostné použitie.",
            "bullet6": "RUBISE neopravuje rádiové pokrytie, doručovanie mobilného push, firmvér zariadení ani nedostupné integrácie Home Assistant.",
            "example": "Zložité transformácie ponechajte v pomocníkoch alebo automatizáciách Home Assistant a RUBISE sprístupnite malý, stabilný binárny senzor, udalosť alebo zmluvu služby.",
            "body": "Zariadenia zámerne poskytujú bezpečné zavedenie, nie univerzálny editor entít ani nástroj na tvorbu automatizácií. Home Assistant zostáva zodpovedný za integrácie, pomocníkov, šablóny, zmeny registra entít a dostupnosť služieb."
          },
          "unsupportedData": {
            "title": "10. Ako urobiť nepodporované údaje kompatibilnými",
            "bullet3": "Priraďte vhodnú triedu zariadenia binárneho senzora, aby Home Assistant zobrazoval zapnuté a vypnuté zmysluplne.",
            "bullet1": "Použite pomocníka Threshold, keď sa má číselný senzor stať aktívnym nad alebo pod limitom.",
            "bullet2": "Použite šablónový binárny senzor pre podmienky zahŕňajúce viac entít alebo neštandardné stavy.",
            "bullet4": "Použite delay_on alebo delay_off v šablónovom binárnom senzore, keď šum zdroja vyžaduje zámernú stabilizáciu.",
            "warning": "RUBISE používa stav binárneho senzora, ktorý dostane. Zlý prah alebo šablóna môže vytvoriť falošné alarmy alebo skryť skutočnú podmienku.",
            "body": "Vstupy alarmu RUBISE sú binárne zdroje aktivity. Číselné, textové alebo zložené údaje pred pripojením preveďte na zmysluplný binárny senzor Home Assistant.",
            "example": "Súčasný vzor YAML pre Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Ak stačí jeden číselný prah, uprednostnite pomocníka Threshold."
          },
          "customEvents": {
            "title": "9. Výstupy udalostí a kompatibilitné automatizácie",
            "bullet1": "Použite stabilný názov udalosti malými písmenami, ktorý zodpovedá pravidlám overovania projektu, a zdokumentujte poslucháča, ktorý ju vlastní.",
            "bullet3": "Minimálny výstup vynecháva voliteľné podrobnosti pre integrácie, ktoré potrebujú iba kontext smerovania a výsledku; štandardný výstup poskytuje bežné bezpečné polia na riešenie problémov.",
            "bullet4": "Spotrebitelia udalostí musia pred konaním overiť verziu schémy a polia a mali by ignorovať polia, ktorým nerozumejú.",
            "example": "Vytvorte cieľ Výstup udalosti, počúvajte jeho udalosť v automatizácii Home Assistant, overte verziu obálky a preposielajte iba polia, ktoré cieľ vyžaduje.",
            "warning": "Nepreposielajte úplnú obálku udalosti nedôveryhodnému systému. Aj upravený kontext upozornenia môže odhaliť informácie o domácnosti, alarme, incidente alebo príjemcovi.",
            "bullet2": "Kanonická obálka je verzovaná a ohraničená. Identifikuje udalosť, kategóriu, snímok cieľa, vykreslený obsah, pravidlo, bezpečný kontext a časovú pečiatku bez odhalenia tajných údajov spustiteľných akcií.",
            "body": "Výstupy udalostí umožňujú RUBISE vyslať udalosť zbernice Home Assistant pre automatizáciu alebo kompatibilitný most. Používajú rovnaký model smerovania upozornení, ale nevolajú telefón, prehliadač ani službu notify.",
            "bullet5": "Spotrebiteľov udržujte idempotentných, pretože reštarty, opakovania alebo duplicitné udalosti zo vstupu môžu ovplyvniť externé pracovné postupy.",
            "body2": "Vyberte priamy režim pre nastavený názov udalosti alebo zdieľaný režim pre spoločnú výstupnú udalosť RUBISE. Štandardné a minimálne predvoľby riadia, koľko bezpečného kontextu sa zahrnie."
          }
        },
        "openAria": "Otvoriť pomocníka k zariadeniam",
        "snapshot": {
          "notifications": "Ciele upozornení",
          "current": "Súčasné zobrazenie Zariadení",
          "inputs": "Objavené binárne senzory",
          "events": "Objavené entity udalostí",
          "outputs": "Objavené entity akcií"
        },
        "intro": "Zistite, ako RUBISE objavuje entity Home Assistant a pripája senzory alarmu, ciele akcií, zdroje udalostí a ciele upozornení.",
        "safetyNote": "Zariadenia sú centrum zavádzania. Pripojenie entity mení konfiguráciu RUBISE, ale tento sprievodca len na čítanie nikdy neukladá, netestuje ani neovláda zariadenie."
      },
      "sensors": {
        "related": {
          "rfBridge": "Otvoriť RF Bridge",
          "sos": "Otvoriť SOS / Nátlak",
          "zones": "Otvoriť Zóny",
          "modes": "Otvoriť Režimy",
          "sensorAlerts": "Otvoriť Upozornenia senzorov",
          "history": "Otvoriť Históriu alarmu",
          "mqttDiagnostics": "Otvoriť diagnostiku MQTT",
          "recipes": "Otvoriť Inteligentné spúšťače zastrážení",
          "mqtt": "Otvoriť nastavenia senzorov MQTT",
          "devices": "Otvoriť senzory alarmu v Zariadeniach"
        },
        "title": "Pomocník k senzorom",
        "sections": {
          "bestPractices": {
            "title": "Osvedčené postupy",
            "body": "Uprednostnite výslovnú identitu, jeden zdroj pravdy a konzervatívne predvolené hodnoty.",
            "bullet2": "Nevracajte kompatibilitné zrkadlá späť do reťazca, z ktorého pochádzajú.",
            "bullet4": "Neznáme alebo nedostupné zdroje ponechajte mimo chránených režimov, kým ich neoveríte.",
            "bullet5": "Pred odstránením senzora zdokumentujte závislosti zón, režimov, upozornení, SOS a receptov.",
            "bullet1": "Používajte stabilné ID a popisné názvy, ktoré určujú fyzické umiestnenie a účel.",
            "bullet3": "Odmietajte retained vstupy alarmu a zdroje MQTT alebo udalostí overujte v dôveryhodnej sieti."
          },
          "troubleshooting": {
            "title": "Riešenie problémov",
            "body": "Sledujte zlyhania od transportu zdroja cez identitu, mapovanie a pravidlá až po konečný výsledok alarmu.",
            "bullet6": "Neočakávané duplicity: skontrolujte viaceré väzby, preposielanie kompatibilitných udalostí a zrkadlené entity.",
            "bullet5": "Nezhoda RF: skontrolujte spárovaný protokol/kód a prípadnú kolíziu integrovaných a externých kompatibilitných zdrojov.",
            "bullet4": "Entita HA ignorovaná: overte, že entita stále existuje, je dostupná a vstúpila do nastaveného aktívneho stavu.",
            "bullet2": "Riadok sa zobrazuje, ale alarm nie: skontrolujte zapnutý stav, umiestnenie iba na upozornenie, zónu, súčasný režim, mapovanie udalosti a stav alarmu.",
            "bullet3": "MQTT ignorované: skontrolujte pripravenosť odberu, príznak retain, presné textové mapovanie, cestu JSON, zdieľané ID senzora a dôvod v diagnostike.",
            "bullet1": "Nezobrazuje sa riadok: overte, že správca zdroja je zapnutý, odoberá alebo počúva a používa očakávaný topic, entitu, kód alebo typ udalosti."
          },
          "sources": {
            "title": "Vlastníctvo zdroja",
            "bullet3": "Entita HA: Home Assistant vlastní zdrojovú entitu; RUBISE pozoruje jej stav cez väzbu.",
            "bullet4": "Vlastný: RUBISE alebo externá integrácia vlastní doručovanie udalostí pre ručne vytvorenú identitu.",
            "bullet5": "Nespravovaný: aktivita existuje bez kanonického spravovaného záznamu a nie je automaticky dôveryhodná.",
            "bullet1": "Integrovaný RF Bridge: RF Bridge vlastní párovanie a rádiové metadáta; Správca senzorov zrkadlí spravovanú identitu.",
            "bullet6": "Normalizácia externých udalostí: mapovanie preloží zvolenú udalosť Home Assistant na spravovanú udalosť senzora.",
            "bullet2": "MQTT: Správca MQTT vlastní odbery a transport payloadov; väzba v Senzoroch mapuje payloady na normalizované udalosti.",
            "body": "Označenie zdroja vám hovorí, ktorý podsystém vlastní objavovanie a transport. Správca senzorov vlastní spoločnú identitu a pravidlá alarmu."
          },
          "ha": {
            "title": "Senzory entít Home Assistant",
            "bullet3": "Vyberte aktívne stavy, ktoré zodpovedajú skutočnej doméne a triede zariadenia entity.",
            "bullet1": "Použite Zariadenia → Senzory alarmu na objavenie a pripojenie podporovaných entít binary_sensor.",
            "bullet4": "Nevážte kompatibilitné zrkadlo vytvorené RUBISE späť do toho istého reťazca senzorov.",
            "body": "Väzby entít Home Assistant pozorujú existujúcu entitu a preložia nastavené aktívne stavy na udalosti RUBISE.",
            "bullet2": "Zdrojovú entitu vlastní naďalej Home Assistant; jej odstránenie tam necháva väzbu RUBISE nedostupnú, kým sa neopraví alebo neodstráni."
          },
          "zonesModes": {
            "title": "Zóny a režimy zastrážania",
            "bullet2": "Presun senzora mení, ktoré pravidlá režimov na úrovni zóny sa naňho vzťahujú.",
            "bullet3": "Výnimky senzorov pre konkrétny režim môžu prepísať širšie správanie zóny.",
            "bullet1": "Nové senzory môžu začať v Nepriradených, kým ich zámerne neumiestnite.",
            "body": "Zóny zoskupujú senzory podľa oblasti alebo účelu. Režimy zastrážania rozhodujú, ktoré zóny a výnimky senzorov sú chránené.",
            "bullet4": "Po zmene zóny senzora dverí, obvodu alebo interiéru skontrolujte pravidlá oneskorenia vstupu a okamžitého spustenia."
          },
          "edgeCases": {
            "title": "Dôležité okrajové prípady",
            "bullet2": "Nedostupná entita Home Assistant nemôže poskytnúť čerstvý prechod.",
            "bullet3": "Retained správa MQTT sa môže prijať a byť zámerne odmietnutá.",
            "bullet1": "Vypnutý senzor môže mať stále starú históriu, ale bežne sa nezúčastňuje.",
            "bullet5": "Odstránenie a opätovné vytvorenie ID predstavuje novú inštanciu senzora aj vtedy, keď sa viditeľné ID použije znova.",
            "body": "Zdroj môže byť v poriadku, kým jeho väzba alebo pravidlá bránia výsledku alarmu; môže nastať aj opak.",
            "bullet4": "Dve väzby pre jednu identitu môžu vytvárať duplicitnú aktivitu, pokiaľ zdroj neposkytuje stabilné ID udalostí alebo pauzu."
          },
          "security": {
            "title": "Bezpečnosť a súkromie",
            "bullet1": "Používajte overené MQTT, obmedzený prístup k sieti, presné topicy a non-retained bezpečnostné správy.",
            "bullet4": "Pre externé integrácie používajte princíp najmenších oprávnení a kompromitovaný zdroj pred vyšetrovaním vypnite.",
            "bullet2": "Úpravy senzorov, odstránenie, mapovania externých udalostí a nastavenia zdrojov chráňte existujúcim pravidlom Zámku konfigurácie.",
            "bullet3": "Bežná diagnostika by nemala odhaľovať surové payloady, prístupové údaje, PIN, štítky, tajné údaje webhookov ani súradnice.",
            "body": "Vstupy senzorov môžu spúšťať bezpečnostné akcie, preto sa transporty a prístup ku konfigurácii musia považovať za dôveryhodné ovládacie plochy.",
            "warning": "Dôveryhodný transport nerobí dôveryhodným každé prichádzajúce ID senzora. Identita a pravidlá sa musia stále nastaviť zámerne."
          },
          "useCases": {
            "title": "Bežné vzory nastavenia",
            "body": "Pre každý fyzický zdroj vyberte jednu jasnú cestu vlastníctva.",
            "bullet5": "Integrácia udalostí tretej strany: mapovanie externej udalosti na stabilné spravované ID.",
            "bullet2": "Interiérový PIR: mapovanie pohybu aktívne/neaktívne so zoskupovaním aktivity pre čitateľnú históriu.",
            "bullet4": "Existujúce zariadenie MQTT: väzba presného topicu pre jednotlivý senzor s vypnutými retained správami.",
            "bullet1": "Dverný kontakt: mapovanie stavu otvorené/zatvorené, zóna vstupu alebo obvodu, voliteľné oneskorenie vstupu.",
            "bullet3": "Senzor dymu alebo vody: výslovné mapovanie zistené/čisté, upozornenia zamerané na bezpečnosť a starostlivo zvolená účasť v alarme."
          },
          "custom": {
            "title": "Vlastné spravované senzory",
            "bullet3": "Externá integrácia zostáva zodpovedná za spoľahlivé doručovanie a deduplikáciu.",
            "bullet1": "Vlastný senzor bez väzby je nečinný, kým injekcia alebo integrácia neodošle aktivitu.",
            "warning": "Ručné vloženie je prevádzkový test a môže spustiť alarm, keď to súčasné pravidlá dovoľujú.",
            "bullet2": "Ponechajte rovnaké ID senzora počas celej životnosti jedného fyzického zdroja, aby zóny, história a pravidlá zostali súdržné.",
            "body": "Vlastný senzor je stabilná spravovaná identita pre ručné testovanie alebo externú integráciu, ktorá nepoužíva vstavaný správca zdrojov."
          },
          "overview": {
            "title": "Čo robí Správca senzorov",
            "bullet3": "Samotná história aktivity neurobí neznámy zdroj automaticky dôveryhodným ani schopným spustiť alarm.",
            "bullet2": "RF Bridge, MQTT, entity Home Assistant, vlastné integrácie a externé udalosti vstupujú do jedného normalizovaného reťazca senzorov.",
            "bullet1": "Spravovaný senzor má stabilné ID senzora, zobrazovaný názov, typ, zapnutý stav, metadáta zdroja, väzby a kontext pravidiel.",
            "body": "Správca senzorov je kanonický register identity senzorov a pravidiel alarmu. Sekcie zdrojov sú pohľady na tie isté spravované záznamy, nie samostatné databázy senzorov."
          },
          "controls": {
            "title": "Čo ovládacie prvky menia",
            "warning": "Vložiť aktivitu používa skutočný reťazec senzorov. Použite to iba na zámerný test.",
            "bullet2": "Obnoviť štatistiky vymaže odvodené počítadlá, nie spravovaný senzor ani jeho konfiguráciu.",
            "bullet4": "Odstrániť zohľadňuje zdroj a po potvrdení odstráni spravovaný záznam spolu s vlastnenými odkazmi.",
            "body": "Upraviť mení polia identity a pravidiel. Ovládacie prvky väzieb menia, ako sa zdroj dostane k tejto identite.",
            "bullet3": "Vymazať históriu odstráni zaznamenanú aktivitu podľa ochrán údržby, nie definíciu senzora.",
            "bullet1": "Zapnúť alebo vypnúť určuje, či senzor vstupuje do bežného spracovania; neodstraňuje históriu."
          },
          "mqtt": {
            "title": "Senzory a väzby MQTT",
            "bullet4": "Retained bezpečnostné správy sa predvolene odmietajú, aby sa zabránilo opakovaniu po reštarte.",
            "bullet3": "Zdieľané topicy môžu vyžadovať zhodné ID senzora, aby jedna správa dosiahla iba určenú väzbu.",
            "warning": "Príkazy, prístupové údaje, skeny štítkov ani udalosti aktívnych senzorov alarmu nikdy nepublikujte s príznakom retain v MQTT.",
            "bullet1": "Väzba jednotlivého senzora odoberá jeden presný nevyhradený topic a mapuje nastavené textové alebo JSON hodnoty.",
            "bullet2": "Textové mapovania sú predvolene presné a rozlišujú veľkosť písmen. Cesty JSON sú jednoduché cesty vlastností oddelené bodkami, nie úplné výrazy JSONPath.",
            "bullet5": "Poškodené, nenamapované, nezhodné, retained alebo neodoberané payloady alarm nespustia; bezpečný dôvod nájdete v Diagnostike MQTT.",
            "body": "MQTT môže doručovať normalizované všeobecné udalosti senzorov alebo jednoduché payloady stavu jednotlivých senzorov. Obe cesty vstupujú do bežného reťazca spravovaných senzorov."
          },
          "unmanaged": {
            "title": "Nespravované zdroje aktivity",
            "bullet2": "Zdroj povýšte až po zistení jeho pôvodu, typu a zamýšľanej zóny.",
            "bullet1": "Sú viditeľné na kontrolu a diagnostiku, ale nie sú automaticky dôveryhodné ako bežné senzory alarmu.",
            "bullet3": "Pravidlá automatického povýšenia by mali byť obmedzené na dôveryhodné transporty a správne tvarované normalizované udalosti.",
            "body": "Nespravované riadky sa objavili v aktivite alebo štatistikách, ale zatiaľ nemajú kanonický záznam spravovaného senzora.",
            "warning": "Neznáme ID môže byť šum, zastaraná integrácia alebo nedôveryhodný zdroj udalostí. Pred povýšením ho preskúmajte."
          },
          "externalEvents": {
            "title": "Normalizácia externých udalostí",
            "bullet3": "Náhľad overí mapovanie bez odoslania udalosti alarmu.",
            "bullet4": "Spracovanie neznámych senzorov určuje, či sa nová identita ignoruje, skontroluje alebo povýši.",
            "warning": "Normalizujte iba udalosti z dôveryhodných integrácií. Udalosť Home Assistant sa inak môže stať vstupom alarmu.",
            "bullet2": "Použite statické ID senzora pre jeden vyhradený zdroj alebo dynamickú cestu pre dôveryhodný prúd udalostí viacerých senzorov.",
            "body": "Mapovanie externej udalosti počúva jeden typ udalosti Home Assistant a jej polia prevádza na normalizovanú udalosť senzora RUBISE.",
            "bullet1": "Nastavte typ udalosti a cesty vlastností pre ID senzora a udalosť; názov, typ, stav a časová pečiatka sú voliteľné."
          },
          "testing": {
            "title": "Bezpečné pridanie a otestovanie senzora",
            "bullet4": "Počas každého živého testu alarmu majte k dispozícii autorizovaný spôsob odstrážania.",
            "warning": "Nástroje náhľadu nič nemenia; Vložiť aktivitu a skutočné udalosti zdroja menia.",
            "bullet1": "Najprv použite párovanie RF, Diagnostiku MQTT, stav entity Home Assistant alebo vlastný test zdrojovej integrácie.",
            "bullet2": "Potvrďte spravované ID, typ, zapnutý stav, zónu, účasť v režimoch a očakávané mapovanie aktívne/čisté.",
            "bullet3": "Prvý test fyzickej aktivity vykonajte pri odstrážení a overte históriu skôr, než otestujete kontrolovaný zastrážený režim.",
            "body": "Začnite vlastníkom zdroja, vytvorte alebo objavte identitu, overte jej väzbu a potom pred zastráženým testom potvrďte pravidlá."
          },
          "pipeline": {
            "title": "Normalizovaný reťazec udalostí",
            "bullet4": "Normalizovaná udalosť môže aktualizovať stav a históriu bez spustenia alarmu.",
            "bullet1": "Transport zdroja prijme udalosť a potom ju priradí k spravovanej identite senzora.",
            "bullet2": "Typ senzora a priradená udalosť určujú správanie aktívne, neaktívne, otvorené, zatvorené, zistené alebo čisté.",
            "bullet3": "O výsledku rozhodujú zapnutý stav, umiestnenie iba na upozornenie, členstvo v zóne, pravidlá režimu, oneskorenie vstupu a ďalšie ochrany.",
            "body": "RUBISE preloží každý podporovaný zdroj na normalizovanú udalosť senzora skôr, než použije pravidlá senzora, zóny, režimu a alarmu."
          },
          "identity": {
            "title": "Identita senzora a stabilné ID",
            "bullet1": "Zmena zobrazovaného názvu nemení ID senzora.",
            "bullet3": "Skutočné spravované odstránenie odstráni vlastnené odkazy a uvoľní ID na zámerné opätovné použitie.",
            "warning": "Nekódujte PIN, štítky, prístupové údaje, súradnice ani iné tajné údaje do ID alebo názvov senzorov.",
            "bullet2": "Niekoľko väzieb môže napájať tú istú spravovanú identitu, keď predstavujú ten istý fyzický senzor.",
            "body": "ID senzora je interná zmluva RUBISE naprieč väzbami, zónami, režimami, históriou, upozorneniami, receptami a integráciami."
          },
          "states": {
            "title": "Typy senzorov, stavy a udalosti",
            "bullet1": "Zdroje dverí, kontaktov a okien sa bežne mapujú na otvorené a zatvorené.",
            "bullet4": "Neznáme typy sa spracúvajú opatrne, kým sa nenastaví ich význam.",
            "bullet3": "Dym, oxid uhoľnatý, voda a vibrácie by mali používať výslovné mapovania zistené/čisté alebo mokré/suché.",
            "bullet5": "Udalosti diaľkových ovládačov a tlačidiel vyžadujú výslovné pravidlo, kým smú žiadať akcie alarmu, SOS alebo receptov.",
            "bullet2": "Zdroje pohybu a PIR sa bežne mapujú na aktívne a neaktívne; opakovaná aktivita sa môže zoskupiť na zobrazenie bez oneskorenia prvej udalosti alarmu.",
            "body": "Typ senzora dáva udalostiam význam. Dvere a kontakty majú stav; pohyb, vibrácie, dym, voda a vzdialené vstupy môžu mať odlišnú sémantiku aktívne a čisté."
          },
          "sosRecipes": {
            "title": "SOS, Recepty a vzdialené vstupy",
            "bullet3": "Senzorom diaľkových ovládačov a tlačidiel priraďte jeden jasný účel, aby sa predišlo duplicitným akciám.",
            "body": "Núdzové zdroje a spúšťače automatizácie používajú výslovné pravidlá nad spravovanou identitou senzora.",
            "bullet1": "Zdroje SOS / Nátlak sa nastavujú samostatne a môžu byť iba núdzové alebo sa zúčastňovať aj na alarme.",
            "warning": "Núdzové vstupy a vstupy automatizácie testujte až po upozornení každého, kto môže dostávať upozornenia alebo hardvérové akcie.",
            "bullet2": "Inteligentné spúšťače zastrážení môžu žiadať zastrážanie cez bežný reťazec alarmu; nikdy neobchádzajú jeho pravidlá stavu a autorizácie."
          },
          "history": {
            "title": "História, štatistiky a tepelná mapa",
            "bullet4": "História alarmu zaznamenáva výsledky alarmu, nie každú správu na úrovni transportu.",
            "bullet3": "Diagnostika RF a protokoly zdrojov môžu uchovávať kontext transportu oddelene od bežnej histórie senzorov.",
            "bullet2": "Obnovenie štatistík, vymazanie histórie aktivity, vyčistenie tepelnej mapy a spravované odstránenie sú samostatné operácie.",
            "bullet1": "Zoskupovanie aktivity mení iba prezentáciu; prvá normalizovaná udalosť sa stále okamžite dostane do vyhodnotenia alarmu.",
            "body": "Aktivita senzorov podporuje nedávnu aktivitu, históriu senzorov, štatistiky, analytiku tepelnej mapy a kontext incidentov alarmu."
          },
          "rf": {
            "title": "Integrované a externé senzory RF",
            "warning": "Pred testovaním zdroja RF pri zastrážení potvrďte protokol, kód, typ senzora a zónu.",
            "bullet3": "Externé kompatibilitné udalosti sú iba výstupné a nikdy sa neprijímajú späť do RUBISE ako pozorovania RF.",
            "bullet4": "Odstránenie integrovaného senzora RF odstráni jeho spárovaný záznam RF Bridge cez vlastniaceho správcu.",
            "bullet1": "Spravovaný názov alebo typ upravte tu; metadáta integrovaného RF sa synchronizujú späť do spárovaného záznamu.",
            "bullet2": "Voliteľné binárne senzory RF v Home Assistant sú kompatibilitné zrkadlá, nie druhý zdroj, ktorý by sa mal vracať do RUBISE.",
            "body": "Integrované senzory 433 MHz párujte a diagnostikujte v RF Bridge. Spárovaný záznam sa zrkadlí do Správcu senzorov s rovnakým stabilným ID senzora."
          },
          "alerts": {
            "title": "Upozornenia senzorov a senzory iba s upozornením",
            "bullet2": "Aktivita iba s upozornením sa môže stále zobraziť v histórii senzora a diagnostike.",
            "bullet3": "Plány, pauzy, ciele a správanie doručenia patria pravidlu Upozornení senzorov.",
            "warning": "Presun chráneného senzora do zóny iba s upozornením ho vyradí zo spúšťania alarmu vo všetkých režimoch.",
            "body": "Upozornenia senzorov môžu oznamovať aktivitu senzora nezávisle od hlavného životného cyklu alarmu.",
            "bullet1": "Skrytá zóna iba s upozornením ponecháva senzor dostupný pre Upozornenia senzorov a vylučuje ho z bežného spúšťania alarmu."
          }
        },
        "snapshot": {
          "managed": "Spravované senzory",
          "enabled": "Zapnuté senzory",
          "alertOnly": "Senzory iba s upozornením",
          "unassigned": "Nepriradené senzory",
          "externalMappings": "Mapovania externých udalostí",
          "unmanaged": "Nespravované zdroje aktivity"
        },
        "intro": "Pochopte identitu senzora, vlastníctvo zdroja, väzby, účasť v alarme, testovanie a bezpečné odstránenie v RUBISE Home Alarm.",
        "safetyNote": "Zmeny senzorov môžu zmeniť to, čo spúšťa alarm. Pred spoliehaním sa na senzor skontrolujte jeho zónu, zapnutý stav, väzby a účasť v režimoch."
      },
      "cameras": {
        "snapshot": {
          "managed": "Spravované kamery",
          "alerts": "Kanály s povolenými upozorneniami",
          "alarm": "Kanály s povoleným alarmom"
        },
        "related": {
          "sensors": "Otvoriť Senzory",
          "zones": "Otvoriť Zóny",
          "modes": "Otvoriť Režimy",
          "alerts": "Otvoriť Upozornenia senzorov",
          "cameras": "Otvoriť Kamery"
        },
        "sections": {
          "testing": {
            "title": "Testovanie",
            "bullet1": "Test nepotláča produkčné spracovanie alarmu. Testujte opatrne, keď je alarm zastrážený.",
            "bullet2": "Skontrolujte poslednú detekciu, dostupnosť zdroja, hĺbku fronty a stav opätovného pripojenia ONVIF.",
            "body": "Spustite pasívny test detekcie kamery, spustite Osobu a všeobecný Pohyb zvlášť a overte, že do cesty alarmu vstúpi iba nastavený senzor Osoba."
          },
          "privacy": {
            "title": "Súkromie",
            "warning": "Neumiestňujte adresy URL prúdov s heslami do názvov kamier, topicov ani ručných označení zdroja.",
            "body": "RUBISE ukladá identitu kamery, typ detekcie, časovú pečiatku a kontext alarmu. Nezaznamenáva video, zvuk, tváre ani snímky z nastavenia."
          },
          "onvif": {
            "title": "Priame ONVIF",
            "bullet1": "Objavte lokálne zariadenie alebo zadajte jeho súkromnú adresu IP a port, otestujte prihlasovacie údaje a potom skontrolujte profily a topicy.",
            "bullet3": "Prihlasovacie údaje drží položka konfigurácie HA, nie register kamier RUBISE ani prenosná záloha Senzorov.",
            "bullet2": "Priame topicy začínajú iba ako diagnostika. Pred povýšením kanála Osoba pozorujte skutočný topic a presnú booleovskú položku.",
            "warning": "Zlyhanie pripojenia ONVIF ovplyvní iba túto priamu kameru; po obnovení do inej inštalácie HA prepojte prihlasovacie údaje znova.",
            "body": "Entity HA ONVIF použite, keď je kamera už nastavená v Home Assistant. Priame ONVIF je pre lokálne kamery, ktoré potrebujú samostatnú cestu udalostí."
          },
          "sources": {
            "title": "Zdroje kamier",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC a snímky sú cesty média, nie zdroje detekcie.",
            "bullet1": "Ručnú väzbu použite pre NVR, šablónové entity a analytiku mimo zariadenia kamery. Kanál oddeľte v Správcovi senzorov, keď potrebuje inú zónu.",
            "body": "Zariadenia kamier Home Assistant automaticky sprístupňujú binárne senzory a entity udalostí z rovnakého zariadenia, vrátane zariadení s niekoľkými videoprofilmi ONVIF."
          },
          "overview": {
            "title": "Vlastníctvo kamery",
            "body": "Kamera je zariadenie s nezávislými schopnosťami média a detekcie. RUBISE spracúva metadáta detekcie; Home Assistant a integrácia kamery vlastnia video, kodeky, prúdy a ovládanie výrobcu."
          },
          "alerts": {
            "title": "Upozornenia a stav",
            "bullet1": "Zdravie systému varuje, keď chýba alebo je nedostupný zapnutý a aktívne používaný zdroj detekcie kamery.",
            "body": "Upozornenie a Spustenie alarmu sú nezávislé ovládacie prvky kanála. Pravidlá Upozornení senzorov môžu cieliť presné kanály jedného Senzora kamery. Samotné offline médium neruší zdravú entitu detekcie."
          },
          "media": {
            "title": "Médiá a ovládanie",
            "bullet2": "Pre ovládanie výrobcu a nastavenia prúdu použite vlastniacu integráciu HA.",
            "bullet1": "Zdroj iba s videom nemôže spustiť alarm bez entity detekcie.",
            "body": "Otvoriť kameru používa zobrazenie kamery Home Assistant. Urobiť snímku žiada jednorazový obraz cez proxy HA pre nastavenie a v RUBISE ho neukladá."
          },
          "recovery": {
            "title": "Oprava a obnova",
            "bullet2": "Prenosné zálohy Senzorov obsahujú metadáta kamier a kanály, ale nie priame heslá ONVIF.",
            "bullet1": "Vypnuté kamery si ponechajú záznamy, ale nespracúvajú udalosti. Vylúčené kamery zostávajú mimo aktívneho objavovania.",
            "body": "Obnovte schopnosti, aby sa pridali nové entity detekcie HA bez nahradenia existujúcich priradení. Existujúci kanál znova previažte, aby sa zachovalo jeho ID v Správcovi senzorov."
          },
          "personOnly": {
            "title": "Nastavenie alarmu iba pre osobu",
            "warning": "Nové kanály sa pozorujú pasívne; trasy upozornení a alarmu sú na začiatku vypnuté.",
            "bullet1": "Všeobecný Pohyb nechajte iba pozorovaný, alebo zapnite Upozornenia senzorov bez zapnutia spúšťania alarmu.",
            "bullet2": "Názov kanála môže naznačovať detekciu osoby, ale nedokazuje, že sa udalosti doručujú. Najprv overte živý prechod.",
            "body": "Zaregistrujte kameru, zapnite Spustenie alarmu na jej pozorovanom kanáli Osoba a potom priraďte jej spravovaný Senzor kamery do zóny vstupu v Senzoroch alebo Zónach. Účasť v zastrážených režimoch vyberte tam."
          }
        },
        "title": "Pomocník ku kamerám",
        "intro": "Pripojte detekcie kamier k RUBISE bez presúvania prenosu videa a analýzy do integrácie alarmu.",
        "safetyNote": "Zmeny detekcie kamier môžu ovplyvniť pokrytie alarmu. Pred spoliehaním sa na ne overte presný zdroj Osoba a jeho zónu."
      }
    },
    "notificationDependencyHealth": {
      "action": "Skontrolovať odstránené zariadenia",
      "notifications": "Trás upozornení ovplyvnených odstránenými zariadeniami: {{count}}. Skontrolujte obnovenie alebo trasy nahraďte.",
      "notifications_one": "Trasa upozornení ovplyvnená odstránenými zariadeniami: {{count}}. Skontrolujte obnovenie alebo trasy nahraďte.",
      "notifications_few": "Trasy upozornení ovplyvnené odstránenými zariadeniami: {{count}}. Skontrolujte obnovenie alebo trasy nahraďte.",
      "recipes": "Závislostí upozornení Inteligentného zastrážania alebo Rýchleho zastrážiť ovplyvnených odstránenými zariadeniami: {{count}}.",
      "recipes_one": "Závislosť upozornení Inteligentného zastrážania alebo Rýchleho zastrážiť ovplyvnená odstránenými zariadeniami: {{count}}.",
      "recipes_few": "Závislosti upozornení Inteligentného zastrážania alebo Rýchleho zastrážiť ovplyvnené odstránenými zariadeniami: {{count}}.",
      "sos": "Závislostí doručovania SOS alebo dôveryhodných zariadení ovplyvnených odstránenými zariadeniami: {{count}}. Bezpečnostné oprávnenie vyžaduje ručné opätovné schválenie.",
      "sos_one": "Závislosť doručovania SOS alebo dôveryhodného zariadenia ovplyvnená odstránenými zariadeniami: {{count}}. Bezpečnostné oprávnenie vyžaduje ručné opätovné schválenie.",
      "sos_few": "Závislosti doručovania SOS alebo dôveryhodných zariadení ovplyvnené odstránenými zariadeniami: {{count}}. Bezpečnostné oprávnenie vyžaduje ručné opätovné schválenie."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Zobraziť náhľad obnovy",
        "package": "Importovať šifrovaný balík",
        "export": "Exportovať šifrovaný balík",
        "apply": "Obnoviť zodpovedajúce záznamy",
        "raw": "Obnoviť surový trezor a kľúč",
        "download": "Stiahnuť šifrovaný balík"
      },
      "title": "Obnova trezoru odtlačkov prstov",
      "raw": {
        "vault": "Súbor surového trezoru odtlačkov prstov",
        "key": "Súbor surového kľúča trezoru odtlačkov prstov"
      },
      "package": {
        "file": "Šifrovaný balík obnovy",
        "passphrase": "Heslová fráza balíka obnovy",
        "newPassphrase": "Nová heslová fráza balíka obnovy"
      },
      "errors": {
        "fileRequired": "Vyberte každý požadovaný súbor obnovy.",
        "fileTooLarge": "Súbory obnovy odtlačkov prstov môžu mať najviac 4 MB."
      },
      "preview": "Zhodné {{matched}}, konflikty {{conflicts}}, ignorované {{ignored}}.",
      "exported": "Šifrovaný balík obnovy odtlačkov prstov bol stiahnutý.",
      "acknowledgement": "Rozumiem, že táto operácia pracuje s opakovane použiteľným autorizačným materiálom modulov.",
      "description": "Obnovte opakovane použiteľný autorizačný materiál modulov Grow oddelene od bežných prenosných záloh.",
      "restored": "Chýbajúce zodpovedajúce záznamy trezoru boli obnovené. Každá dotknutá čítačka teraz vyžaduje novú živú verifikáciu.",
      "warning": "Tento materiál môže autorizovať chránené moduly odtlačkov prstov. Exportované balíky uchovávajte offline a nikdy ich nezahŕňajte do diagnostiky ani bežných záloh."
    },
    "mqttWizard": {
      "title": "Pridať senzor MQTT",
      "steps": {
        "confirm": "Potvrdiť",
        "details": "Názov",
        "done": "Hotovo",
        "listen": "Počúvať",
        "ecosystem": "Typ zariadenia",
        "import": "Vybrať zariadenia",
        "test": "Test",
        "protect": "Ochrana"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Senzory prijímané rádiovým prijímačom rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Senzory dverí, okien a pohybu Shelly a vstupy Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Spínače a vstupy Tasmota zapojené na kontakt dverí, okna alebo pohybu."
        },
        "generic": {
          "name": "Iné zariadenie",
          "description": "Akékoľvek iné zariadenie: zadajte topic, ktorý sa má počúvať."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Senzory Zigbee cez Zigbee2MQTT. Môžete ich importovať aj všetky naraz."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Senzory 433 MHz prijímané cez Sonoff RF Bridge s Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Binary senzory ESPHome publikujúce do MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Senzory 433 MHz prijímané cez OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Zariadenie",
        "topic": "Topic",
        "code": "Kód",
        "sensorType": "Typ senzora",
        "name": "Názov",
        "sensorId": "ID senzora",
        "stateField": "Pole stavu",
        "health": "Hlásenie stavu",
        "learnTopic": "Topic na počúvanie",
        "baseTopicHelp": "Zvyčajne zigbee2mqtt.",
        "baseTopic": "Základný topic Zigbee2MQTT",
        "sensorIdHelp": "Malé písmená, čísla a podčiarkovníky.",
        "learnTopicHelp": "Napríklad home/garage/#. Zástupný znak pre celý broker nie je povolený.",
        "protection": "Ochrana",
        "advanced": "Pokročilé"
      },
      "actions": {
        "listen": "Začať počúvať",
        "stop": "Zastaviť",
        "back": "Späť",
        "next": "Ďalej",
        "add": "Pridať senzor",
        "refresh": "Obnoviť",
        "useSecondCode": "Použiť ho",
        "finish": "Dokončiť",
        "saving": "Ukladá sa…",
        "addAnother": "Pridať ďalší",
        "listenAgain": "Počúvať znova",
        "importDevices": "Importovať zariadenia",
        "importSelected": "Importovať {{count}}",
        "importSelected_one": "Importovať {{count}}",
        "importSelected_few": "Importovať {{count}}",
        "swap": "Vymeniť obe hodnoty",
        "advanced": "Nastaviť radšej ručne",
        "turnOnInput": "Zapnúť príjem senzorov MQTT",
        "walkTest": "Spustiť úplný test chôdzou"
      },
      "values": {
        "open": "Otvorené",
        "closed": "Zatvorené",
        "detected": "Zistené",
        "clear": "Čisté",
        "active": "Aktívne",
        "inactive": "Neaktívne",
        "wet": "Mokré",
        "dry": "Suché"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "žiadne",
        "tamper": "sabotáž",
        "signal": "signál",
        "battery": "batéria"
      },
      "badges": {
        "likely": "Najpravdepodobnejšie",
        "alreadyAdded": "Už pridané",
        "bothStates": "Videné oba stavy",
        "messages": "Správ: {{count}}",
        "messages_one": "Správa: {{count}}",
        "messages_few": "Správy: {{count}}"
      },
      "codeLabel": "Kód {{code}}",
      "errors": {
        "nameRequired": "Zadajte názov.",
        "unknown_preset": "Neznámy typ zariadenia.",
        "invalid_topic": "Topic nie je platný.",
        "nothingSelected": "Vyberte aspoň jedno zariadenie.",
        "topic_required": "Zadajte topic na počúvanie.",
        "invalid_base_topic": "Základný topic nie je platný.",
        "sensor_id_exists": "Senzor s týmto ID už existuje.",
        "generic": "Senzor MQTT sa nepodarilo nastaviť.",
        "noActiveValue": "Pre spustený stav sa nezachytila žiadna hodnota.",
        "binding_overlap": "Tento topic a hodnotu už používa iný senzor.",
        "idFormat": "Pre ID senzora použite malé písmená, čísla a podčiarkovníky.",
        "topic_too_broad": "Tento topic by počúval celý broker. Použite užší topic.",
        "mqtt_unavailable": "Most MQTT nebeží. Najprv zapnite most MQTT v Správcovi MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT neodpovedal. Skontrolujte základný topic a či Zigbee2MQTT beží.",
        "mqtt_bridge_off": "Príjem senzorov MQTT je vypnutý. Najprv ho zapnite.",
        "unknown_zone": "Táto zóna už neexistuje. Vyberte inú.",
        "invalid_protection": "Vyberte, ako má senzor chrániť váš domov.",
        "ha_mqtt_not_set_up": "Integrácia MQTT v Home Assistant nie je nastavená. Najprv ju pridajte v Nastavenia → Zariadenia a služby.",
        "broker_disconnected": "Home Assistant nie je pripojený k brokerovi MQTT. Skontrolujte broker a integráciu MQTT."
      },
      "listenEnded": "Počúvanie zastavené",
      "confirmed": "Oba stavy potvrdené.",
      "waiting": "Čaká sa na senzor…",
      "done": "Pridané senzory: {{count}}.",
      "done_one": "Pridaný senzor: {{count}}.",
      "done_few": "Pridané senzory: {{count}}.",
      "listening": "Počúva sa… zostáva {{seconds}} s",
      "autoClears": "Samo sa vráti do pokoja po {{seconds}} s",
      "loadingDevices": "Číta sa zoznam zariadení Zigbee2MQTT…",
      "noDevices": "Nenašli sa žiadne podporované senzory Zigbee2MQTT.",
      "willTurnOnInput": "Príjem senzorov MQTT sa po uložení zapne.",
      "nothingHeard": "Nič sa nezachytilo. Skontrolujte typ zariadenia a počúvajte znova.",
      "triggerNow": {
        "openmqttgateway": "Teraz senzor spustite: otvorte dvere alebo stlačte tlačidlo diaľkového ovládača.",
        "rtl_433": "Teraz senzor spustite: otvorte dvere alebo stlačte tlačidlo diaľkového ovládača.",
        "generic": "Teraz senzor spustite. Zariadenia, ktoré pošlú správu, sa zobrazia nižšie.",
        "tasmota": "Teraz senzor spustite: otvorte dvere alebo okno, alebo stlačte tlačidlo.",
        "esphome": "Teraz senzor spustite: otvorte dvere alebo okno, alebo prejdite popri pohybovom senzore.",
        "shelly": "Teraz senzor spustite: otvorte dvere alebo okno, alebo prejdite popri pohybovom senzore.",
        "zigbee2mqtt": "Teraz senzor spustite: otvorte dvere alebo okno, prejdite pred pohybovým senzorom alebo stlačte tlačidlo.",
        "tasmota_rf": "Teraz senzor spustite: otvorte dvere alebo stlačte tlačidlo diaľkového ovládača. Senzory RF opakujú svoj kód niekoľkokrát; to je normálne."
      },
      "unconfirmedNote": "Videný bol iba jeden stav. Môžete pokračovať, ale najprv skontrolujte hodnoty.",
      "inputOff": "Príjem senzorov MQTT je vypnutý, takže senzory MQTT zatiaľ nedosiahnu alarm.",
      "doOpposite": "Teraz urobte opak (zatvorte dvere alebo okno), aby RUBISE mohol potvrdiť oba stavy.",
      "ecosystemIntro": "Odkiaľ senzor posiela svoje správy MQTT? RUBISE za vás vyplní topic a hodnoty.",
      "importIntro": "Vyberte senzory na pridanie. Každému sa automaticky nastaví pole stavu, hodnoty otvorené/zatvorené, dostupnosť a batéria.",
      "secondCode": "Hneď po tomto prišiel iný kód ({{code}}). Ak ide o senzor dverí s oddelenými kódmi otvorenia a zatvorenia, použite ho ako kód zatvorenia.",
      "readiness": {
        "blocked": {
          "input": "Príjem senzorov MQTT je vypnutý, takže senzory MQTT zatiaľ nedosiahnu alarm.",
          "broker": "Home Assistant sa momentálne nevie spojiť s vaším brokerom MQTT.",
          "haMqtt": "Integrácia MQTT v Home Assistant zatiaľ nie je nastavená, takže RUBISE nepočuje žiadne zariadenie MQTT."
        },
        "haMqtt": {
          "fix": "Nastaviť MQTT",
          "label": "Integrácia MQTT v Home Assistant",
          "help": "Pridajte integráciu MQTT (napríklad s doplnkom brokera Mosquitto) v Nastavenia → Zariadenia a služby."
        },
        "title": "Skôr než začnete",
        "broker": {
          "fix": "Otvoriť nastavenia MQTT",
          "label": "Pripojené k brokerovi MQTT",
          "help": "Skontrolujte, či broker beží a či sú adresa, používateľské meno a heslo integrácie MQTT správne."
        },
        "input": {
          "label": "Príjem senzorov MQTT v RUBISE",
          "help": "Zapne most MQTT a väzby jednotlivých senzorov."
        },
        "allReady": "MQTT je pripojené a príjem senzorov je zapnutý."
      },
      "test": {
        "waiting": "Čaká sa na senzor…",
        "message": "správa",
        "received": "Prijaté: {{state}}",
        "policyOff": "Pri zastrážení ignorované: {{modes}}.",
        "policyInstant": "{{mode}}: alarm zaznie okamžite.",
        "trigger": {
          "moment": "Teraz ho raz spustite. RUBISE tu ukáže, keď ho zachytí.",
          "stateful": "Teraz ho raz otvorte a zatvorte. RUBISE tu ukáže, keď ho zachytí."
        },
        "policyNotify": "Upozorní skupinu {{group}} kedykoľvek a nikdy nespustí alarm.",
        "policyDelay": "{{mode}}: máte {{seconds}} s na odstrážanie, než alarm zaznie.",
        "triggerMany": "Spustite každý senzor raz. Každý dostane odškrtnutie, keď ho RUBISE zachytí.",
        "sensorAlertsOn": "Upozornenia senzorov boli vypnuté a teraz sú zapnuté, takže sa môžu odosielať upozornenia na nebezpečenstvo."
      },
      "protect": {
        "none": "Bez zóny",
        "suggested": "Navrhované",
        "notify": "Upozorniť ma kedykoľvek",
        "noAlarmType": "Tlačidlá a diaľkové ovládače nikdy nespúšťajú alarm; použite ich v Receptoch.",
        "noneHelp": "Neodporúča sa: senzor sa počíta v každom režime zastrážania s vlastným oneskorením vstupu daného režimu.",
        "noneWarning": "Bez zóny je tento senzor aktívny v každom režime zastrážania: {{summary}}.",
        "noTargets": "V skupine {{group}} zatiaľ nikto nie je, takže upozornenia by nešli nikam. Pridajte telefón v Upozorneniach.",
        "notifyHelp": "Nikdy nespustí alarm. Pri každom spustení pošle upozornenie skupine {{group}}, zastrážené alebo nie.",
        "introHazard": "Senzory dymu, úniku a CO vás zvyčajne upozorňujú kedykoľvek namiesto spustenia alarmu proti vlámaniu.",
        "intro": "Ako má tento senzor chrániť váš domov? Riadok pod každou voľbou ukazuje, čo robí v jednotlivých režimoch zastrážania."
      }
    },
    "zonePolicy": {
      "off": "Vypnuté",
      "instant": "Okamžite",
      "delay": "{{seconds}} s na odstrážanie",
      "unassignedWarning": "Žiadna zóna: aktívne v každom režime zastrážania s vlastným oneskorením daného režimu. Vyberte zónu v Zónach.",
      "autoZone": "RUBISE zaradil senzor {{sensor}} do zóny {{zone}}, keď sa prvýkrát ohlásil.",
      "changeZone": "Zmeniť zónu"
    }
  },
  "history": {
    "title": "História alarmu",
    "subtitle": "Denník udalostí · aktivita senzorov · prehrávanie",
    "panelFailed": "Panel História alarmu sa nepodarilo načítať",
    "loading": "Načítava sa...",
    "failedToLoad": "Načítanie zlyhalo",
    "failedToLoadData": "Údaje sa nepodarilo načítať",
    "retry": "Skúsiť znova",
    "refresh": "Obnoviť",
    "csvLabel": "CSV",
    "exportCsv": "Exportovať CSV",
    "print": "Tlačiť",
    "choosePrint": "Vyberte, čo tlačiť",
    "theme": "Téma",
    "noDataTitle": "Zatiaľ žiadne údaje",
    "noDataDetail": "Udalosti sa tu zobrazia, keď sa budete alarmový systém používať.",
    "newActivity": "Zistená nová aktivita alarmu",
    "dismiss": "Zavrieť",
    "tabs": {
      "timeline": "Časová os",
      "timelineShort": "Čas",
      "alarms": "Alarmy",
      "alarmsShort": "Alr.",
      "sensors": "Senzory",
      "sensorsShort": "Sen.",
      "users": "Používatelia",
      "usersShort": "Pou.",
      "heatmap": "Tepelná mapa",
      "heatmapShort": "Tep.",
      "maintenance": "Údržba",
      "maintenanceShort": "Údr."
    },
    "date": {
      "today": "Dnes"
    },
    "common": {
      "unknown": "Neznáme",
      "unknownMode": "Neznámy režim",
      "unknownSensor": "Neznámy senzor",
      "unknownAction": "neznáma akcia",
      "eventSingular": "{{count}} udalostí",
      "eventSingular_one": "{{count}} udalosť",
      "eventSingular_few": "{{count}} udalosti",
      "eventPlural": "{{count}} udalostí",
      "eventPlural_one": "{{count}} udalosť",
      "eventPlural_few": "{{count}} udalosti",
      "triggerSingular": "{{count}} spustení",
      "triggerSingular_one": "{{count}} spustenie",
      "triggerSingular_few": "{{count}} spustenia",
      "triggerPlural": "{{count}} spustení",
      "triggerPlural_one": "{{count}} spustenie",
      "triggerPlural_few": "{{count}} spustenia",
      "itemSingular": "{{count}} zodpovedajúcich položiek",
      "itemSingular_one": "{{count}} zodpovedajúca položka",
      "itemSingular_few": "{{count}} zodpovedajúce položky",
      "itemPlural": "{{count}} zodpovedajúcich položiek",
      "itemPlural_one": "{{count}} zodpovedajúca položka",
      "itemPlural_few": "{{count}} zodpovedajúce položky",
      "itemForDaySingular": "{{count}} zodpovedajúcich položiek za tento deň",
      "itemForDaySingular_one": "{{count}} zodpovedajúca položka za tento deň",
      "itemForDaySingular_few": "{{count}} zodpovedajúce položky za tento deň",
      "itemForDayPlural": "{{count}} zodpovedajúcich položiek za tento deň",
      "itemForDayPlural_one": "{{count}} zodpovedajúca položka za tento deň",
      "itemForDayPlural_few": "{{count}} zodpovedajúce položky za tento deň",
      "noEvents": "Žiadne udalosti"
    },
    "themes": {
      "light": "Svetlý",
      "dark": "Tmavý",
      "system": "Systémový"
    },
    "themeFamilies": {
      "current": "Aktuálna téma",
      "blue": "Modrá / Predvolená",
      "noir": "Noir",
      "red": "Červená",
      "gold": "Zlatá",
      "green": "Zelená",
      "pink": "Ružová",
      "barebones": "Minimalistická"
    },
    "modes": {
      "disarmed": "Odstrážené",
      "armed_home": "Doma",
      "armed_away": "Preč",
      "armed_night": "Noc",
      "armed_vacation": "Dovolenka",
      "armed_custom_bypass": "Vlastné vyradenie",
      "triggered": "Spustený",
      "pending": "Čaká",
      "arming": "Zastrážovanie"
    },
    "contexts": {
      "instant": "Okamžite",
      "triggered": "Spustený"
    },
    "results": {
      "success": "úspech",
      "failure": "zlyhanie",
      "blocked": "zablokované",
      "warn": "varovanie",
      "cancelled": "zrušené"
    },
    "actions": {
      "arm_home": "Zastrážiť doma",
      "arm_away": "Zastrážiť preč",
      "arm_night": "Zastrážiť na noc",
      "arm_vacation": "Zastrážiť na dovolenku",
      "arm_custom_bypass": "Zastrážiť s vlastným vyradením",
      "disarm": "Odstrážiť",
      "set_pin": "Nastaviť PIN",
      "set_delays": "Nastaviť oneskorenia",
      "failed_pin": "Nesprávny PIN",
      "locked_out": "Zámok systému",
      "locked": "Odmietnuté (systém zamknutý)",
      "command_pin_cancelled": "Zadanie PIN zrušené",
      "history_purge_recoverable": "História vymazaná",
      "history_cleanup": "Vyčistenie histórie",
      "history_restore": "História obnovená",
      "history_recovery_deleted": "Snímok obnovy odstránený",
      "history_settings_update": "Nastavenia histórie aktualizované",
      "armed_with_open_sensors": "Zastrážené s otvorenými senzormi",
      "entry_delay_started": "Oneskorenie vstupu sa začalo",
      "configuration_updated": "Konfigurácia aktualizovaná",
      "configuration_auto_configured": "Senzor nastavený automaticky",
      "configuration_created": "Položka konfigurácie vytvorená",
      "configuration_deleted": "Položka konfigurácie odstránená",
      "tag_run": "Použitý štítok"
    },
    "timeline": {
      "filters": {
        "trigger": "Spustenie alarmu",
        "trigger_event": "Spustený senzor",
        "sensor": "Udalosť senzora",
        "user": "Zastrážiť / Odstrážiť",
        "system": "Systém"
      },
      "types": {
        "trigger": "Spustenie alarmu",
        "trigger_event": "Spustený senzor",
        "sensor": "Udalosť senzora",
        "user": "Akcia používateľa",
        "system": "Systémová udalosť"
      },
      "openCalendar": "Otvoriť kalendár",
      "calendar": "Kalendár",
      "noMatchingEvents": "Aktuálnym filtrom nezodpovedajú žiadne udalosti.",
      "replay": "Prehrávanie",
      "session": "Relácia",
      "details": {
        "mode": "Režim",
        "sensor": "Senzor",
        "events": "Udalosti",
        "closed": "Zatvorené",
        "zone": "Zóna",
        "context": "Kontext",
        "id": "ID",
        "type": "Typ",
        "event": "Udalosť",
        "state": "Stav",
        "time": "Čas",
        "user": "Používateľ",
        "action": "Akcia",
        "result": "Výsledok",
        "details": "Podrobnosti"
      }
    },
    "alarms": {
      "noTriggers": "Zatiaľ nebolo zaznamenané žiadne spustenie alarmu.",
      "noSubEvents": "Nezaznamenané žiadne podudalosti."
    },
    "sensors": {
      "noActivity": "Zatiaľ nebola zaznamenaná žiadna aktivita senzorov."
    },
    "users": {
      "noActivity": "Zatiaľ nebola zaznamenaná žiadna aktivita používateľov.",
      "correctPinLockout": "Správny PIN - zámok vynútený",
      "failedAttemptBefore": "{{count}} neúspešných pokusov pred správnym kódom",
      "failedAttemptBefore_one": "{{count}} neúspešný pokus pred správnym kódom",
      "failedAttemptBefore_few": "{{count}} neúspešné pokusy pred správnym kódom",
      "failedAttemptsBefore": "{{count}} neúspešných pokusov pred správnym kódom",
      "failedAttemptsBefore_one": "{{count}} neúspešný pokus pred správnym kódom",
      "failedAttemptsBefore_few": "{{count}} neúspešné pokusy pred správnym kódom",
      "timestamp": "Časová pečiatka",
      "userId": "ID používateľa",
      "details": "Podrobnosti",
      "pinEntered": "Zadaný PIN",
      "digits": "{{count}} číslic",
      "digits_one": "{{count}} číslica",
      "digits_few": "{{count}} číslice",
      "note": "Poznámka",
      "validPinRejected": "Platný PIN odmietnutý - zámok systému je aktívny",
      "unknown": "Neznáme",
      "pinFailures": "Zlyhania PIN",
      "episode": "epizóda {{number}}",
      "attemptSingular": "{{count}} pokusov",
      "attemptSingular_one": "{{count}} pokus",
      "attemptSingular_few": "{{count}} pokusy",
      "attemptPlural": "{{count}} pokusov",
      "attemptPlural_one": "{{count}} pokus",
      "attemptPlural_few": "{{count}} pokusy",
      "lockedDuration": "zamknuté {{duration}}",
      "noLockout": "bez zámku",
      "failedAttempts": "Neúspešné pokusy",
      "systemLocked": "Systém zamknutý",
      "duringLockout": "Počas zámku",
      "correctPin": "Správny PIN",
      "accessRejected": "Prístup odmietnutý",
      "correctPinBadge": "SPRÁVNY PIN"
    },
    "heatmap": {
      "noData": "Pre tepelnú mapu nie sú dostupné údaje senzorov.",
      "activeSensors": "Aktívne senzory",
      "events": "Udalosti",
      "anomalies": "Anomálie",
      "days": "{{count}} dní",
      "days_one": "{{count}} deň",
      "days_few": "{{count}} dni",
      "sensor": "Senzor",
      "eventSingular": "{{count}} udalostí",
      "eventSingular_one": "{{count}} udalosť",
      "eventSingular_few": "{{count}} udalosti",
      "eventPlural": "{{count}} udalostí",
      "eventPlural_one": "{{count}} udalosť",
      "eventPlural_few": "{{count}} udalosti",
      "noEvents": "žiadne udalosti",
      "anomaly": "Anomália",
      "lastSeen": "Naposledy videné",
      "avgInterval": "Priemerný interval",
      "samples": "Vzorky",
      "pattern": "Vzor",
      "activeDays": "Aktívne dni",
      "totalEvents": "Udalostí spolu",
      "stateBreakdown": "Rozpis stavov",
      "lessThanOneDay": "< 1 deň",
      "avgDays": "{{count}} dní",
      "avgDays_one": "{{count}} deň",
      "avgDays_few": "{{count}} dni",
      "inRange": "{{count}} v rozsahu",
      "inRange_one": "{{count}} v rozsahu",
      "inRange_few": "{{count}} v rozsahu",
      "activeInRange": "Aktívne v rozsahu",
      "trackedAnalytics": "Sledovaná analytika",
      "hiddenRows": "Skryté riadky",
      "showAllAnalytics": "Zobraziť všetky riadky analytiky",
      "showAllAnalyticsHelp": "Zahrnúť sledované riadky analytiky aj vtedy, keď senzor nemal vo vybranom rozsahu žiadnu aktivitu.",
      "hide": "Skryť",
      "hideFromHeatmap": "Skryť z tepelnej mapy",
      "noActivityInRange": "Vo vybranom rozsahu {{days}} dní nemal aktivitu žiadny senzor. Použite Zobraziť všetky riadky analytiky na kontrolu starších sledovaných senzorov.",
      "status": {
        "current": "Aktuálne",
        "inactive": "Neaktívne",
        "removed": "Odstránené",
        "history_only": "Iba história",
        "analytics_only": "Iba analytika",
        "hidden": "Skryté"
      }
    },
    "calendar": {
      "previousMonth": "Predchádzajúci mesiac",
      "nextMonth": "Nasledujúci mesiac",
      "close": "Zavrieť",
      "latest": "Najnovšie",
      "activeDaySingular": "{{count}} aktívnych dní tento mesiac",
      "activeDaySingular_one": "{{count}} aktívny deň tento mesiac",
      "activeDaySingular_few": "{{count}} aktívne dni tento mesiac",
      "activeDayPlural": "{{count}} aktívnych dní tento mesiac",
      "activeDayPlural_one": "{{count}} aktívny deň tento mesiac",
      "activeDayPlural_few": "{{count}} aktívne dni tento mesiac",
      "noActivityThisMonth": "V tomto mesiaci bez aktivity",
      "jumpHere": "{{date}} - prejsť sem",
      "weekdays": {
        "su": "Ne",
        "mo": "Po",
        "tu": "Ut",
        "we": "St",
        "th": "Št",
        "fr": "Pi",
        "sa": "So",
        "mon": "Pon",
        "tue": "Uto",
        "wed": "Str",
        "thu": "Štv",
        "fri": "Pia",
        "sat": "Sob",
        "sun": "Ned"
      }
    },
    "replay": {
      "title": "Režim prehrávania",
      "stop": "Zastaviť",
      "noEvents": "Žiadne udalosti na prehranie."
    },
    "printDialog": {
      "title": "Tlačiť {{title}}",
      "description": "Pred vytvorením náhľadu tlače vyberte dni a typy položiek, ktoré sa majú zahrnúť.",
      "allDays": "Všetky dni",
      "latest7": "Posledných 7 dní",
      "latest30": "Posledných 30 dní",
      "clearDays": "Vymazať dni",
      "allTypes": "Všetky: {{type}}",
      "clearTypes": "Vymazať: {{type}}",
      "daysHelp": "Zúžte archív iba na dátumy, ktoré skutočne chcete na papieri.",
      "typesHelp": "Ponechajte iba kategórie riadkov, ktoré sú pre túto správu dôležité.",
      "noFilters": "Táto karta momentálne neposkytuje ďalšie filtre tlače, takže sa vytlačí celé zobrazenie.",
      "cancel": "Zrušiť",
      "print": "Tlačiť",
      "defaultRecentNote": "Predvolene sa používa posledných 7 dní, aby bol náhľad tlače ľahký. Na úplný archív prepnite na všetky dni.",
      "allRowsSummary": "Všetky riadky zo súčasnej karty",
      "allDaysSummary": "všetky dni",
      "allTypesSummary": "všetky typy položiek",
      "unableToPrepare": "Filtre tlače sa nepodarilo pripraviť",
      "printFailed": "Tlač zlyhala",
      "noDataForView": "Pre toto zobrazenie nie sú údaje.",
      "documentTitle": "História alarmu - {{title}}",
      "eventLog": "Denník udalostí RUBISE Home Alarm",
      "printed": "Vytlačené {{time}}",
      "rows": "Riadkov: {{count}}",
      "rows_one": "Riadok: {{count}}",
      "rows_few": "Riadky: {{count}}",
      "footer": "Vygenerované panelom História RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Časová os",
      "alarms": "Alarmy",
      "sensors": "Senzory",
      "users": "Používatelia",
      "heatmap": "Tepelná mapa ({{days}} dní)",
      "days": "Dni",
      "itemTypes": "Typy položiek",
      "timelineItemTypes": "Typy položiek časovej osi",
      "alarmItemTypes": "Typy položiek alarmu",
      "sensorEventTypes": "Typy udalostí senzorov",
      "userActionTypes": "Typy akcií používateľov",
      "daysColumns": "Dni / stĺpce",
      "sensorStatus": "Stav senzorov",
      "triggerSummary": "Súhrn spustení",
      "anomalySensors": "Senzory s anomáliou",
      "activeSensors": "Aktívne senzory",
      "idleSensors": "Nečinné senzory",
      "statusAnomaly": "Anomália",
      "statusActive": "Aktívny",
      "statusIdle": "Nečinný"
    },
    "csv": {
      "ts": "Časová pečiatka",
      "type": "Typ",
      "title": "Názov",
      "start": "Začiatok",
      "mode": "Režim",
      "initialSensor": "Prvý senzor",
      "eventTs": "Časová pečiatka udalosti",
      "eventSensor": "Senzor udalosti",
      "zone": "Zóna",
      "context": "Kontext",
      "day": "Deň",
      "sensorId": "ID senzora",
      "sensorName": "Názov senzora",
      "sensorType": "Typ senzora",
      "event": "Udalosť",
      "state": "Stav",
      "userId": "ID používateľa",
      "userName": "Meno používateľa",
      "action": "Akcia",
      "result": "Výsledok",
      "details": "Podrobnosti",
      "time": "Čas",
      "sensor": "Senzor",
      "id": "ID",
      "total": "Spolu",
      "lastSeen": "Naposledy videné",
      "status": "Stav"
    },
    "maintenance": {
      "title": "Údržba histórie",
      "description": "Vyčistite starú aktivitu, spravujte uchovávanie a obnovte nedávne zmeny údržby. Časová os zostáva hlavným zobrazením histórie.",
      "adminPin": "PIN správcu",
      "retention": {
        "title": "Pravidlo uchovávania",
        "description": "Vyberte, ako dlho RUBISE uchováva viditeľnú históriu a snímky obnovy. Uchovávanie je zamknuté na 30 dní alebo viac, okrem bezpečnostných udalostí, ktoré sa dajú uchovávať navždy hodnotou -1.",
        "security": "Dni uchovávania bezpečnostných udalostí",
        "foreverHint": "Použite -1 na uchovávanie bezpečnostných udalostí navždy. Akákoľvek iná hodnota sa uchováva na 30 dní alebo viac.",
        "sensorActivity": "Dni uchovávania aktivity senzorov",
        "heatmap": "Dni uchovávania analytiky tepelnej mapy",
        "recovery": "Dni obnoviteľného vymazania",
        "minimumHelp": "Minimum 30 dní.",
        "recoveryHelp": "Minimum 30 dní. Snímky obnovy podľa tohto pravidla uchovávania vypršia a nemažú sa tu ručne.",
        "flushInterval": "Ukladať históriu každých (sekúnd)",
        "flushIntervalHelp": "2-60 sekúnd; predvolene 10. Pri strate napájania sa môže stratiť neuložená informačná história. Bezpečnostné počítadlá a potvrdenia sa ukladajú okamžite.",
        "mergeInterval": "Zlučovať históriu každých (minút)",
        "mergeIntervalHelp": "1-1440 minút; predvolene 15. Ukladanie žurnálu pokračuje aj počas zlučovania.",
        "rfLearningHelp": "Tieto intervaly platia aj pre učenie RF. Uchovávanie histórie neodstraňuje tréningové údaje RF."
      },
      "counts": {
        "visibleEvents": "Viditeľné udalosti",
        "alarmTriggers": "Spustenia alarmu",
        "sensorActivity": "Aktivita senzorov",
        "sensorProfiles": "Profily senzorov",
        "visible_events": "Viditeľné udalosti",
        "activity_days": "Dni aktivity",
        "activity_events": "Udalosti aktivity",
        "user_activity_days": "Dni aktivity používateľov",
        "user_events": "Udalosti používateľov",
        "alarm_triggers": "Spustenia alarmu",
        "alarm_trigger_events": "Udalosti spustenia",
        "sensor_stats": "Profily senzorov",
        "activity_sessions": "Relácie aktivity",
        "heatmap_analytics": "Analytika tepelnej mapy",
        "security_events": "Bezpečnostné udalosti",
        "internalDiagnostics": "Interná diagnostika"
      },
      "scopes": {
        "sensorActivity": "Aktivita senzorov",
        "sensorActivityHelp": "Odstráni staré riadky aktivity senzorov z Časovej osi a Senzorov.",
        "heatmapAnalytics": "Analytika tepelnej mapy",
        "heatmapAnalyticsHelp": "Odstráni starú analytiku profilov senzorov z Tepelnej mapy.",
        "securityEvents": "Bezpečnostné udalosti",
        "securityEventsHelp": "Zahŕňa spustenia alarmu a auditné riadky používateľov/správcov. Použite iba pri zámernej údržbe."
      },
      "cleanup": {
        "title": "Asistent čistenia",
        "description": "Pred čistením si pozrite náhľad starých záznamov. Pred odstránením čohokoľvek sa vytvorí snímok obnovy.",
        "olderThan": "Odstrániť záznamy staršie než (dní)",
        "securityWarning": "Bezpečnostná história je citlivá pre audit. Zahrňte ju iba vtedy, keď zámerne chcete vyčistiť staré záznamy alarmu a používateľov.",
        "confirmSecurity": "Rozumiem, že toto čistenie zahŕňa bezpečnostné udalosti.",
        "olderThanHelp": "Minimum 14 dní. Najprv si pozrite náhľad, aby ste potvrdili, čo sa presne odstráni.",
        "fullWarning": "Toto čistenie by odstránilo všetku momentálne viditeľnú Históriu. Použite to iba vtedy, keď zámerne chcete čistenie podobné vymazaniu.",
        "confirmFull": "Rozumiem, že toto čistenie odstráni všetku momentálne viditeľnú Históriu."
      },
      "purge": {
        "title": "Obnoviteľné vymazanie",
        "description": "Okamžite vymaže viditeľnú Históriu a ponechá snímok obnovy po nastavené okno obnovy.",
        "warning": "Tým sa údaje panela História okamžite skryjú. Snímok obnovy sa dočasne uchová, aby ste ho mohli obnoviť z tejto karty.",
        "confirm": "Rozumiem, že toto teraz vymaže viditeľnú Históriu.",
        "confirmHelp": "Snímok obnovy zostane dostupný, kým ho pravidlo uchovávania nenechá vypršať.",
        "quotaTitle": "Mesačný limit vymazaní",
        "quotaHelp": "Obnoviteľných vymazaní zostáva {{remaining}} z {{limit}} za {{month}}.",
        "quotaBlocked": "Mesačný limit obnoviteľných vymazaní bol dosiahnutý. Nové snímky vymazania sú zablokované do ďalšieho mesiaca."
      },
      "preview": {
        "title": "Náhľad",
        "cutoff": "Dotknutých položiek: {{total}} pre záznamy staršie než {{days}} dní.",
        "total": "Dotknutých položiek: {{total}}."
      },
      "recovery": {
        "title": "Snímky obnovy",
        "description": "Snímky sa vytvárajú pred obnoviteľným vymazaním alebo čistením a vypršia automaticky.",
        "snapshotTitle": "Snímok {{id}}",
        "created": "Vytvorené {{time}}",
        "expires": "Vyprší {{time}}",
        "empty": "Nie sú dostupné žiadne snímky obnovy.",
        "additiveHelp": "Obnova je aditívna: zlúči obnovené riadky späť do súčasnej Histórie bez nahradenia novších záznamov.",
        "retentionManagedHelp": "Snímky odstraňuje iba pravidlo uchovávania, nie toto rozhranie údržby."
      },
      "actions": {
        "saveSettings": "Uložiť nastavenia uchovávania",
        "previewCleanup": "Zobraziť náhľad čistenia",
        "runCleanup": "Spustiť čistenie",
        "previewPurge": "Zobraziť náhľad vymazania",
        "purgeVisible": "Vymazať viditeľnú históriu",
        "restoreMerge": "Obnoviť zlúčením",
        "restoreReplace": "Obnoviť nahradením",
        "deleteSnapshot": "Odstrániť snímok",
        "restoreSnapshot": "Obnoviť snímok"
      },
      "messages": {
        "settingsSaved": "Nastavenia histórie uložené.",
        "purgeComplete": "Viditeľná história bola vymazaná a obnova je dostupná.",
        "cleanupComplete": "Vyčistenie histórie dokončené.",
        "restoreComplete": "Snímok obnovy obnovený.",
        "snapshotDeleted": "Snímok obnovy odstránený.",
        "heatmapSensorUnhidden": "Riadok tepelnej mapy obnovený."
      },
      "errors": {
        "noHass": "API Home Assistant nie je pripravené.",
        "loadFailed": "Údaje údržby histórie sa nepodarilo načítať.",
        "saveFailed": "Nastavenia histórie sa nepodarilo uložiť.",
        "previewFailed": "Náhľad akcie údržby sa nepodarilo zobraziť.",
        "purgeFailed": "Viditeľnú históriu sa nepodarilo vymazať.",
        "cleanupFailed": "Čistenie sa nepodarilo spustiť.",
        "restoreFailed": "Snímok obnovy sa nepodarilo obnoviť.",
        "deleteFailed": "Snímok obnovy sa nepodarilo odstrániť.",
        "heatmapDisplayFailed": "Nastavenia zobrazenia tepelnej mapy sa nepodarilo aktualizovať."
      },
      "adminPinAction": "PIN správcu pre chránené akcie",
      "adminPinActionHelp": "Vyžaduje sa na uloženie nastavení, spustenie čistenia, vymazanie viditeľnej histórie alebo obnovu snímkov. Akcie náhľadu PIN nepotrebujú.",
      "pinRequired": "Zadajte PIN správcu na spustenie tejto chránenej akcie.",
      "heatmapDisplay": {
        "title": "Zobrazenie tepelnej mapy",
        "description": "Spravujte, ktoré riadky analytiky sa v Tepelnej mape zobrazujú, bez mazania histórie alebo analytiky senzorov.",
        "explanation": "Tepelná mapa teraz predvolene zobrazuje senzory s aktivitou vo vybranom rozsahu. Skryté riadky sú skryté iba zo zobrazenia; história alarmu a analytika tepelnej mapy zostávajú dostupné, kým ich nevyčistí uchovávanie.",
        "analyticsRetentionHelp": "Uchovávanie analytiky tepelnej mapy riadi pravidlo uchovávania vyššie a je nezávislé od rozsahu zobrazenia tepelnej mapy 7/14/30 dní.",
        "hiddenTitle": "Skryté riadky tepelnej mapy",
        "hiddenEmpty": "Nie sú skryté žiadne riadky tepelnej mapy.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Zobraziť"
      }
    },
    "appearancePreview": {
      "alarm": "Spustenie alarmu",
      "sensor": "Aktivita senzora",
      "user": "Akcia používateľa",
      "title": "Náhľad vzhľadu"
    },
    "eventColorModes": {
      "themed": "Zodpovedať vybranej téme",
      "semantic": "Zachovať farby kategórií"
    },
    "appearance": "Vzhľad",
    "themeFamily": "Farebná téma",
    "navigation": "Zobrazenie histórie",
    "eventColors": "Farby udalostí",
    "search": "Hľadať v histórii",
    "colorMode": "Svetlý a tmavý režim",
    "appearanceDescriptions": {
      "semantic": "Zachováva odlišné farby alarmu, senzora a používateľa, aby boli kategórie udalostí okamžite rozpoznateľné.",
      "themed": "Používa vybranú farebnú tému pre akcenty udalostí, pričom zachová popisy, ikony a prístupný text.",
      "family": "Mení povrchy panela, orámovanie, akcenty, grafy a vybrané ovládacie prvky bez zmeny významu udalostí."
    },
    "searchPlaceholder": "Hľadať mená, akcie, senzory, režimy a výsledky"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm spustený",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm zastrážený",
      "message": "Režim: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm zastrážený",
      "message": "{{user_name}} zastrážil alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm odstrážený",
      "message": "Systém odstrážený"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm odstrážený",
      "message": "{{user_name}} odstrážil alarm"
    },
    "failed_pin": {
      "title": "⚠️ Neúspešný pokus o PIN",
      "message": "Možný neoprávnený prístup"
    },
    "locked_out": {
      "title": "🔒 Systém zamknutý",
      "message": "Príliš veľa pokusov. Zamknuté na {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Upozornenie SOS / Nátlak",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor mlčí",
      "message": "{{sensor}} je neaktívny {{days}} dní"
    },
    "sensor_alert": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor}} zistil aktivitu"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor_name}} bol otvorený"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor_name}} zistil pohyb"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor_name}} zistil vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor_name}} zistil dym"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{{sensor_name}} zistil plyn"
    },
    "sensor_alert_test": {
      "title": "🧪 Testovacie upozornenie",
      "message": "Test pravidla {{rule_name}}. Alarm sa nespustil."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stále aktívny",
      "message": "Alarm je aktívny už {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Eskalácia alarmu",
      "message": "Alarm je stále aktívny po {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Eskalácia SOS",
      "message": "Incident SOS / Nátlak je stále aktívny po {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Eskalácia SOS",
      "message": "Incident SOS / Nátlak je stále aktívny po {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm spustený",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Núdza SOS je aktívna",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Núdza SOS je aktívna",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Odstrážanie prijaté",
      "message": "Alarm bol odstrážený z akcie upozornenia."
    },
    "alarm_action_disarm_rejected": {
      "title": "Odstrážanie odmietnuté",
      "message": "Alarm sa z akcie upozornenia nepodarilo odstrážiť."
    },
    "sos_action_clear_accepted": {
      "title": "SOS uzavreté",
      "message": "Incident SOS bol uzavretý."
    },
    "sos_action_clear_rejected": {
      "title": "Uzavretie SOS odmietnuté",
      "message": "Incident SOS sa nepodarilo uzavrieť."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrdené",
      "message": "Incident SOS bol potvrdený. Uzavrite ho, keď sa núdza vyrieši."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrdenie SOS odmietnuté",
      "message": "Incident SOS sa nepodarilo potvrdiť."
    },
    "notification_action_expired": {
      "title": "Akcia vypršala",
      "message": "Táto akcia upozornenia bez PIN vypršala. Aktuálny stav zistíte v RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Akcia sa už neuplatňuje",
      "message": "Táto akcia upozornenia už nezodpovedá aktuálnemu stavu alarmu alebo incidentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je stále spustený",
      "message": "Alarm je spustený už {{duration_text}}. Posledný senzor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je stále spustený",
      "message": "Alarm je spustený už {{duration_text}}. Posledný senzor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {{incident_id}} je aktívny už {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {{incident_id}} je aktívny už {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {{incident_id}} je aktívny už {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {{incident_id}} je aktívny už {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Oneskorenie vstupu sa začalo",
      "message": "{{sensor_name}} sa otvoril, keď bol alarm v stave {{alarm_state_label}}. Odstrážte alarm do {{remaining_text}}, aby sa nespustil."
    },
    "entry_delay_started_actionable": {
      "title": "Oneskorenie vstupu sa začalo",
      "message": "{{sensor_name}} sa otvoril, keď bol alarm v stave {{alarm_state_label}}. Odstrážte alarm do {{remaining_text}}, aby sa nespustil."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Oneskorenie vstupu odstrážené",
      "message": "Varovanie oneskorenia vstupu bolo odstrážené."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Odstrážanie oneskorenia vstupu odmietnuté",
      "message": "Varovanie oneskorenia vstupu sa z akcie upozornenia nepodarilo odstrážiť."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Rýchle zastrážanie k dispozícii",
      "message": "{{departure_entity_name}} opustil domov. Klepnutím zastrážite alarm v režime {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Zastrážiť alarm?",
      "message": "{{rule_name}} žiada o zastráženie alarmu v režime {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm zastrážený: {{mode_label}}",
      "message": "Alarm zastrážený odchodom telefónu o {{time}}, po odchode: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Žiadosť o zastrážanie nebola použitá",
      "message": "Alarm je už zastrážený v režime {{current_mode}}. Odstrážte a znova zastrážte, aby sa režim zmenil."
    },
    "phone_departure_arm_failed": {
      "title": "Zastrážanie pri odchode zlyhalo",
      "message": "Režim {{mode_label}} sa po odchode nepodarilo vyžiadať. Dôvod: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Zastrážanie pri odchode preskočené",
      "message": "{{profile_name}} nevyžiadal zastrážanie. Dôvod: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Žiadosť o zastrážanie nebola použitá",
      "message": "Alarm je už zastrážený v režime {{current_mode}}. Odstrážte a znova zastrážte, aby sa režim zmenil."
    },
    "sensor_battery_low": {
      "title": "🪫 Slabá batéria",
      "message": "{{sensor}} má slabú batériu"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{{sensor}} prestal hlásiť"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotáž senzora",
      "message": "{{sensor}} hlási sabotáž"
    },
    "alarm_action_silence_accepted": {
      "title": "Siréna stíšená",
      "message": "Siréna bola stíšená. Alarm je stále spustený."
    },
    "alarm_action_silence_rejected": {
      "title": "Siréna nebola stíšená",
      "message": "Sirénu sa z akcie upozornenia nepodarilo stíšiť."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Zastrážené s otvorenými senzormi",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Veľkosť karty",
        "description": "Zmeňte mierku karty alarmu v Prehľade pre dashboardy, tablety alebo nástenné panely.",
        "custom": "Vlastná veľkosť",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Zobrazenie SOS / Nátlak",
        "description": "Určite, ako Inteligentná karta alarmu zobrazuje aktívne núdzové incidenty. Tichý nátlak zostane skrytý, kým ho výslovne nezapnete.",
        "showSosIncidents": {
          "label": "Zobrazovať incidenty SOS",
          "description": "Zobrazovať na karte viditeľné incidenty SOS alebo hlasnej paniky."
        },
        "showDuressIncidents": {
          "label": "Zobrazovať incidenty nátlaku",
          "description": "Zobrazovať na tejto karte incidenty tichého nátlaku. Pri zdieľaných alebo verejných dashboardoch nechajte vypnuté."
        },
        "showButton": {
          "label": "Zobraziť viditeľné tlačidlo SOS",
          "description": "Pridá tlačidlo SOS s potvrdením podržaním. Predvolene je vypnuté, aby sa predišlo náhodným panickým akciám."
        },
        "holdSeconds": {
          "label": "Čas podržania tlačidla SOS",
          "description": "Ako dlho treba podržať viditeľné tlačidlo SOS, kým sa zobrazí potvrdenie."
        },
        "showAcknowledge": {
          "label": "Zobraziť akciu potvrdenia",
          "description": "Umožniť karte potvrdzovať aktívne incidenty, ak to backend povoľuje."
        },
        "showClear": {
          "label": "Zobraziť akciu uzavretia",
          "description": "Umožniť karte uzatvárať aktívne incidenty, ak to backend povoľuje."
        }
      }
    },
    "editor": {
      "size": "Veľkosť karty",
      "custom": "Vlastná",
      "customSize": "Vlastná veľkosť",
      "theme": "Motív",
      "matchThemeElements": "Prispôsobiť ovládacie prvky motívu",
      "themeGlow": "Žiara motívu",
      "everyday": "Bežné",
      "appearance": "Vzhľad",
      "changed": "Zmenené",
      "showHeaderIcon": "Zobraziť ikonu v záhlaví",
      "pinTakeoverEnabled": "Obrazovka potvrdenia PIN",
      "pinTakeoverTimeout": "Časový limit potvrdenia PIN",
      "keypadButtonSize": "Veľkosť tlačidiel klávesnice",
      "keypadDensity": "Rozostupy klávesnice",
      "advancedKeypad": "Možnosti klávesnice",
      "keypadMode": "Správanie klávesnice",
      "activeSensorLimit": "Počet zobrazených aktívnych senzorov",
      "recentActivityLimit": "Počet zobrazených nedávnych aktivít",
      "general": "Všeobecné",
      "entity": "Entita",
      "name": "Názov",
      "content": "Obsah",
      "keypadPin": "Klávesnica a PIN",
      "feedback": "Spätná väzba"
    },
    "keypad": {
      "size": {
        "auto": "Automaticky",
        "small": "Malé",
        "medium": "Stredné",
        "large": "Veľké",
        "xl": "Extra veľké",
        "custom": "Vlastné"
      },
      "density": {
        "compact": "Kompaktné",
        "balanced": "Vyvážené",
        "comfortable": "Pohodlné"
      }
    },
    "takeover": {
      "title": "Potvrdiť príkaz",
      "prompt": "Na potvrdenie akcie {{action}} zadajte platný PIN.",
      "cancel": "Zrušiť",
      "ok": "OK",
      "timeout": "Zrušenie o {{seconds}} s",
      "accepted": "Príkaz prijatý",
      "cancelled": "Zadávanie PIN zrušené",
      "expired": "Čas na zadanie PIN vypršal",
      "invalidPin": "Neplatný PIN",
      "lockedOut": "Zablokované",
      "commandRejected": "Príkaz zamietnutý"
    },
    "layouts": {
      "monitorLabel": "Monitor senzorov",
      "recentCount": "{{count}} nedávnych",
      "recentCount_one": "{{count}} nedávna",
      "recentCount_few": "{{count}} nedávne"
    },
    "sos": {
      "title": "Aktívny incident SOS",
      "duressTitle": "Aktívny núdzový incident",
      "active": "Aktívny",
      "acknowledged": "Potvrdený",
      "activeFor": "aktívny {{time}}",
      "source": "Zdroj: {{source}}",
      "acknowledge": "Potvrdiť",
      "acknowledgeWithPin": "Potvrdiť pomocou PIN",
      "clear": "Uzavrieť",
      "clearWithPin": "Uzavrieť pomocou PIN",
      "acknowledgeCommand": "Potvrdiť incident SOS",
      "clearCommand": "Uzavrieť incident SOS",
      "noActiveIncident": "Žiadny aktívny incident SOS",
      "button": "SOS",
      "buttonAria": "Podržaním spustíte núdzové SOS",
      "buttonHold": "Podržte {{seconds}} s",
      "behaviors": {
        "silent_duress": "Tichý nátlak",
        "silent_disarm": "Tichý nátlak",
        "loud_panic": "Hlasná panika",
        "incident_only": "Len incident",
        "trigger_alarm": "Spustiť alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Posledná aktivita:",
      "lastActivityShortLabel": "Posledná:"
    },
    "more": {
      "showAll": "Zobraziť všetko",
      "back": "Späť",
      "close": "Zavrieť",
      "recentActivityTitle": "Nedávna aktivita",
      "activeSensorsTitle": "Aktívne senzory",
      "count": "{{count}} položiek",
      "count_one": "{{count}} položka",
      "count_few": "{{count}} položky"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Čas aktivity",
        "elapsed": "Pred ako dlho",
        "clock": "Čas na hodinách",
        "both": "Obe"
      },
      "moreViewMode": {
        "label": "Zobrazenie ďalších podrobností",
        "takeover": "Obrazovka karty",
        "dialog": "Vyskakovacie okno"
      },
      "iconUrl": {
        "label": "Vlastná URL ikony",
        "description": "Voliteľná URL obrázka. Ak nie je dostupná, použije sa emblém RUBISE."
      },
      "hiddenAction": {
        "title": "Skrytá akcia",
        "enabled": "Zapnúť skrytú akciu",
        "description": "Voliteľné skryté gesto pre núdzové akcie/SOS bez zobrazenia viditeľného tlačidla SOS.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Vypnuté",
          "cornerTopLeft": "Podržať ľavý horný roh",
          "cornerTopRight": "Podržať pravý horný roh",
          "cornerBottomLeft": "Podržať ľavý dolný roh",
          "cornerBottomRight": "Podržať pravý dolný roh",
          "holdDisarm": "Podržať Odstrážiť",
          "holdPinButton": "Podržať tlačidlo klávesnice"
        },
        "holdSeconds": "Dĺžka podržania",
        "pinButton": "Tlačidlo klávesnice",
        "confirm": "Vyžadovať potvrdenie",
        "disarmWarning": "Ak Odstrážiť otvorí potvrdenie PIN, nastavte ako zálohu gesto s tlačidlom klávesnice."
      }
    },
    "hiddenAction": {
      "ready": "Akcia pripravená",
      "confirm": "Potvrdiť",
      "cancel": "Zrušiť",
      "sent": "Akcia odoslaná",
      "failed": "Akcia zlyhala",
      "prompt": "Potvrďte túto akciu alebo ju zrušte."
    },
    "credentialAuth": {
      "ready": "Overený používateľ {{user}}",
      "nextAction": "Ďalšia povolená akcia zastrážiť alebo odstrážiť použije tento prístupový údaj."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Inteligentná karta RUBISE Home Alarm",
      "description": "Zaregistrujte zdroj vlastnej karty RUBISE a potom pred pridaním karty na dashboard reštartujte alebo znova načítajte Home Assistant.",
      "resource": {
        "title": "Zdroj karty",
        "register": "Zaregistrovať zdroj Inteligentnej karty",
        "check": "Skontrolovať zdroj",
        "installed": "Nainštalované",
        "missing": "Chýba",
        "reloadRequired": "Zaregistrované",
        "manualRequired": "Vyžaduje sa ručné nastavenie",
        "unknown": "Neznáme",
        "registered": "Zaregistrované",
        "refreshNotice": "Zdroj je zaregistrovaný. Pred pridaním karty RUBISE v editore dashboardu reštartujte alebo znova načítajte Home Assistant.",
        "reloadNotice": "Pred pridaním karty RUBISE v editore dashboardu reštartujte alebo znova načítajte Home Assistant.",
        "refreshHelp": "Ak sa karta nezobrazí vo výbere kariet, reštartujte alebo znova načítajte Home Assistant a potom znova otvorte editor dashboardu.",
        "refreshButton": "Znova načítať Home Assistant",
        "refreshConfirm": "Znova načítať Home Assistant teraz? Neuložené úpravy dashboardu sa môžu stratiť."
      },
      "suggestions": {
        "title": "Návrhy nastavenia",
        "expert": {
          "title": "Expert",
          "description": "Zaregistrujte zdroj karty a potom kartu ručne pridajte na ľubovoľný dashboard."
        },
        "recommended": {
          "title": "Odporúčané",
          "description": "Používajte inteligentnú kartu RUBISE ako hlavnú kartu alarmu. Po zaregistrovaní zdroja ju ručne pridajte do Prehľadu. Ak chcete mať viditeľnú iba jednu kartu, predvolenú kartu alarmu Home Assistant môžete sami odstrániť alebo skryť."
        },
        "compatibility": {
          "title": "Kompatibilita",
          "description": "Používajte obe karty. Ponechajte viditeľnú predvolenú kartu alarmu Home Assistant a vedľa nej pridajte inteligentnú kartu RUBISE."
        }
      },
      "manual": {
        "title": "Ručné nastavenie karty",
        "subtitle": "URL zdroja a príklad YAML pre pokročilé alebo ručné nastavenie.",
        "resourceUrl": "URL zdroja",
        "resourceType": "Typ zdroja",
        "module": "Modul JavaScript",
        "cardYaml": "YAML karty",
        "copyResource": "Kopírovať URL zdroja",
        "copyYaml": "Kopírovať YAML karty",
        "copied": "Skopírované"
      }
    },
    "header": {
      "title": "Karta alarmu",
      "description": "Zaregistrujte zdroj karty RUBISE, reštartujte alebo znova načítajte Home Assistant a potom pridajte a nastavte každú kartu RUBISE v editore kariet dashboardu.",
      "guidance": "Každá karta dashboardu môže mať vlastné rozloženie, veľkosť, motív, správanie klávesnice a zobrazenie senzorov. Nastavenia jednotlivých kariet majú prednosť."
    }
  },
  "notificationsHelp": {
    "tab": "Pomocník",
    "copy": "Kopírovať",
    "sections": {
      "rules": "Pravidlá",
      "groups": "Skupiny",
      "general": "Všeobecné",
      "devices": "Zariadenia",
      "escalation": "Eskalácia",
      "quickSetup": "Kompletné nastavenie",
      "editor": "Editor správ",
      "testing": "Kontrolný zoznam testu",
      "troubleshooting": "Riešenie problémov",
      "history": "História upozornení",
      "security": "Súkromie a bezpečnosť",
      "overview": "Ako upozornenia fungujú",
      "actionable": "Upozornenia s akciami",
      "reminders": "Pripomienky stále spusteného alarmu",
      "transports": "Typy cieľov a kompatibilita"
    },
    "copied": "Skopírované",
    "historyResults": {
      "failed": {
        "title": "Zlyhalo",
        "description": "RUBISE sa o žiadosť pokúsil, ale zlyhala alebo vypršal čas. Vysvetlenie je očistené."
      },
      "skipped": {
        "title": "Preskočené",
        "description": "RUBISE tento cieľ úmyselne neodoslal, pretože bol vypnutý, prázdny, vyfiltrovaný, deduplikovaný alebo nahradený."
      },
      "pending": {
        "title": "Čaká",
        "description": "Žiadosť sa začala, ale zatiaľ nemá konečný výsledok služby."
      },
      "accepted": {
        "title": "Prijaté",
        "description": "Home Assistant dokončil volanie služby notify. To nedokazuje zobrazenie na telefóne ani prečítanie človekom."
      },
      "interrupted": {
        "title": "Prerušené",
        "description": "RUBISE sa reštartoval alebo znova načítal skôr, než bol výsledok známy."
      }
    },
    "content": {
      "escalationEventTitle": "Udalosť Home Assistant",
      "openRubiseTitle": "Otvoriť RUBISE",
      "groupsPurposeTitle": "Prečo používať skupiny",
      "ruleSeverityTitle": "Závažnosť udalosti",
      "timerModeTitle": "Časovačová pripomienka",
      "alarmEscalationTitle": "Eskalácia alarmu",
      "severityTitle": "Správanie podľa závažnosti",
      "escalationTargetsTitle": "Ďalšie ciele",
      "actionableOptionalTitle": "Voliteľné z princípu",
      "compatibilityTitle": "Režim kompatibility",
      "languageTemplatesTitle": "Jazykové šablóny",
      "rulesPurposeTitle": "Pravidlá smerovania udalostí",
      "generalEnableTitle": "Zapnúť upozornenia",
      "groupResolutionTitle": "Rozbalenie po zariadeniach",
      "activityGatedTitle": "Vyžadovať novú aktivitu",
      "replaceIncidentTitle": "Nahradiť pre každý incident",
      "deviceLanguageTitle": "Jazyk upozornení",
      "platformTitle": "Schopnosti platformy",
      "sosActionsTitle": "Akcie incidentu SOS",
      "currentRegistryTitle": "Súčasný register udalostí",
      "noPinActionsTitle": "Akcie bez PIN",
      "validationTitle": "Náhľad a overenie",
      "historyRetentionTitle": "Uchovávanie a vymazanie",
      "generalShortcutsTitle": "Skratky konfigurácie",
      "writingTitle": "Písanie užitočných správ",
      "emptyGroupTitle": "Prázdne alebo vypnuté skupiny",
      "reminderRepeatTitle": "Opakovanie a maximálny počet",
      "defaultModeTitle": "Predvolený režim upozornení",
      "deliveryOrderTitle": "Poradie určovania správania",
      "deviceTemplatesTitle": "Šablóny pre konkrétne zariadenie",
      "sharedEngineTitle": "Jeden spoločný nástroj doručovania",
      "volumeOverrideTitle": "Hlasitosť a prepísanie zariadenia",
      "reminderEscalationTitle": "Pripomienka a eskalácia",
      "sosEscalationTitle": "Eskalácia SOS a nátlaku",
      "editorDeliveryTitle": "Prepísanie správania doručenia",
      "historyGroupsTitle": "Skupiny a vyhodnotené zariadenia",
      "historyDismissedTitle": "Udalosti prijatia a zrušenia",
      "historyPrivacyTitle": "Náhľad správ a súkromie",
      "earlyActivityTitle": "Aktivita pred intervalom",
      "disarmActionTitle": "Odstrážanie a overenie PIN",
      "receiptTitle": "Pravidlo potvrdenia Companion",
      "ruleTemplateDifferenceTitle": "Pravidlá smerovania a šablóny",
      "durableActionsTitle": "Trvalé akcie chránené PIN",
      "deliveryKeysTitle": "Dostupné kľúče správania doručenia",
      "ruleTargetsTitle": "Ciele a ochrana pred duplicitami",
      "deviceIdentityTitle": "Identita cieľa a transport",
      "editorReceiptTitle": "Prepísanie pravidla potvrdenia",
      "groupHistoryTitle": "História po zmenách konfigurácie",
      "receiptKeysTitle": "Dostupné kľúče pravidiel potvrdenia",
      "historyReceiptsTitle": "Prijatie službou a potvrdenie",
      "deviceLanguageBody": "Každé zariadenie môže dostávať svoj vlastný jazyk nezávisle od jazyka panela.",
      "compatibilityBody": "Správy životného cyklu posielať samostatne pre zariadenia s obmedzenou podporou nahrádzania.",
      "groupsPurposeBody": "Skupiny poskytujú opakovane použiteľné množiny príjemcov, napríklad správcov alebo núdzové kontakty.",
      "historyGroupsBody": "Odoslanie skupine vytvorí jeden záznam pre každé vyhodnotené zariadenie a zachová pôvodnú trasu.",
      "escalationTargetsBody": "Ciele eskalácie sa kontaktujú po oneskorení a nenahrádzajú okamžité ciele udalosti.",
      "openRubiseBody": "Otvoriť RUBISE prejde na príslušný panel. Samo o sebe nemení stav alarmu ani incidentu.",
      "activityGatedBody": "Pripomienka sa pošle až po novej kvalifikujúcej aktivite senzora, kým alarm zostáva spustený.",
      "ruleSeverityBody": "Závažnosť ovplyvňuje správanie zariadenia, pokiaľ neexistuje konkrétnejšie prepísanie udalosti alebo Editora správ.",
      "actionableOptionalBody": "Upozornenie môže zostať informatívne. Akcie zapnite iba tam, kde je vzdialené ovládanie vhodné.",
      "templateFallbackDiagram": "prepísanie zariadenia\n  -> prepísanie udalosti pre jazyk\n  -> základná šablóna udalosti\n  -> bezpečná vstavaná záloha",
      "escalationEventBody": "Voliteľná udalosť umožňuje reagovať pokročilým automatizáciám. Použite stabilný názov a nedávajte do payloadov tajné údaje.",
      "sosActionsBody": "Akcie potvrdenia alebo uzavretia SOS používajú pravidlo ovládania incidentu a nastavenú autorizačnú cestu.",
      "clearReplaceBody": "Pred odoslaním novšej fázy vymažte predchádzajúce zobrazenie bez zneplatnenia trvalých akcií alebo histórie.",
      "deviceTemplatesBody": "Prepísanie zariadenia môže špecializovať jeden koncový bod. Prepísania udržujte zriedkavé, aby spoločné formulácie zostali udržiavateľné.",
      "ruleTemplateDifferenceBody": "Pravidlá odpovedajú na to, kto udalosť dostane. Editor správ odpovedá na to, čo vidia, a môže prepísať správanie doručenia.",
      "rulesPurposeBody": "Pravidlá rozhodujú, ktoré zariadenia alebo skupiny dostanú každú štruktúrovanú udalosť. Nezhodujú sa podľa vykreslených názvov správ.",
      "disarmActionBody": "Odstrážanie chránené PIN otvorí zabezpečený tok RUBISE. PIN sa nikdy neukladá v šablónach ani v Histórii upozornení.",
      "validationBody": "Zobrazte náhľad každého jazyka a otestujte zamýšľané zariadenie, dlhé názvy, popisy akcií, závažnosť, správanie a potvrdenia.",
      "historyRetentionBody": "Vymazanie odstráni iba záznamy o doručení upozornení, nie Históriu alarmu, históriu SOS, konfiguráciu ani incidenty.",
      "noPinActionsBody": "Akcie bez PIN vyžadujú výslovné nastavenie a obmedzený rozsah; nesmú sa stať opakovane použiteľnými trvalými ovládacími prvkami.",
      "replaceIncidentBody": "Vyššia fáza životného cyklu môže vizuálne nahradiť skoršiu fázu. Alarm spustený musí zostať novší než Oneskorenie vstupu.",
      "escalationSafety": "Eskalácia môže upozorniť ďalších ľudí alebo prezradiť stav SOS. Otestujte oneskorenia, limity opakovania, príjemcov a poslucháčov.",
      "historyDismissedBody": "Podporované časové pečiatky prijatia a zrušenia sú dôkaz interakcie so zariadením. Zrušené môže znamenať zatvorenie alebo nahradenie.",
      "groupHistoryBody": "História uchováva bezpečné snímky názvov cieľov a skupín počas svojho obdobia uchovávania bez uchovávania prihlasovacích údajov služieb.",
      "placeholderBody": "Používajte iba zástupné symboly uvedené pre udalosť. Otestujte chýbajúci voliteľný kontext namiesto ticho vkladaných nesúvisiacich údajov.",
      "quickSetupIntro": "Dokončite tieto kroky v poradí pre predvídateľné prvé nastavenie. Pred pridaním eskalácie alebo prepísaní zariadení otestujte každú vrstvu.",
      "alarmEscalationBody": "Nastavte oneskorenie, závažnosť, ďalšie ciele, voliteľnú udalosť, interval opakovania a maximálny počet opakovaní pre nevyriešené alarmy.",
      "sosEscalationBody": "Eskalácia SOS je nezávislá. Tichý nátlak môže prezradiť stav núdze, preto vyberte dôveryhodné ciele a otestujte postup.",
      "editorDeliveryBody": "Zdediť zachová bežné správanie. Výslovné Tiché, Vibrovať alebo Zvuk prepíše šablónu udalosti a zaznamená sa v histórii.",
      "escalationIntro": "Eskalácia sa spustí iba vtedy, keď incident alarmu alebo SOS zostane po svojom oneskorení nevyriešený. Okamžité ciele sa upozornia ako prvé.",
      "testingIntro": "Testujte od jednoduchého doručenia po správanie životného cyklu. Základný test nedokazuje smerovanie alarmu, prepísanie, akcie ani potvrdenia.",
      "emptyGroupBody": "Skupina bez zapnutých cieľov nemôže doručovať. RUBISE zaznamená bezpečný preskočený výsledok a nevymýšľa náhradného príjemcu.",
      "historyIntro": "História upozornení je prevádzkový záznam s krátkym uchovávaním, ktorý vysvetľuje, prečo RUBISE vybral cieľ a čo vedel overiť.",
      "deviceIdentityBody": "Vyberte presný objavený cieľ alebo identifikátor koncového bodu. Zobrazovaný názov v RUBISE je iba popis; doručenie používa uložený typ cieľa a identifikátor transportu.",
      "severityBody": "Informácia, Varovanie, Kritická a Núdzová sa môžu premietnuť na tichý, vibračný alebo zvukový režim. Výslovné prepísania v Editore správ majú prednosť.",
      "generalShortcutsBody": "Pomocou skratiek vo Všeobecných sa môžete presunúť priamo k súvisiacim nastaveniam. Prepínanie kariet zachováva hodnoty konceptov, ktoré už Upozornenia držia.",
      "reminderRepeatBody": "Časovanie opakovania riadi ďalšie pripomienky. Maximum obmedzuje počet odoslaní; nula môže pokračovať až do vyriešenia, kde to rozhranie uvádza.",
      "actionableIntro": "Upozornenia s akciami pridávajú príkazy, napríklad Odstrážiť alebo Otvoriť RUBISE. Žiadosti stále prechádzajú autorizáciou RUBISE a kontrolou stavu.",
      "timerModeBody": "Keď nová aktivita nie je vyžadovaná, pripomína sa v nastavenom intervale. Zameranie správy zostáva na tom, ako dlho je alarm spustený.",
      "actionSecurityWarning": "Upozornenia s akciami berte ako diaľkové ovládače. Uprednostnite ochranu PIN, dôveryhodné zariadenia a najmenej výkonnú potrebnú sadu akcií.",
      "languageTemplatesBody": "Upravujte naraz jednu udalosť a jeden jazyk. Jazyk zariadenia vyberá vykreslený katalóg a chýbajúci vlastný text sleduje záložný reťazec.",
      "reminderEscalationBody": "Pripomienky udržiavajú súčasných príjemcov informovaných. Eskalácia môže po ďalšom oneskorení kontaktovať ďalších príjemcov alebo spustiť udalosť automatizácie.",
      "writingBody": "Začnite faktom o životnom cykle, potom zdroj a čas. Pri pripomienkach je primárna dĺžka trvania alarmu a aktivita senzora je podporný kontext.",
      "historyReceiptsBody": "Prijaté znamená, že Home Assistant dokončil volanie služby. Potvrdené aplikáciou Companion znamená, že dorazila korelovaná udalosť aplikácie. Ani jedno nedokazuje, že to človek prečítal.",
      "platformBody": "Android a iOS sa líšia v kanáloch, nahrádzaní, potvrdeniach a akciách. RUBISE použije podporované bezpečné polia a zachová jednotné smerovanie.",
      "editorIntro": "Editor správ upravuje názvy, texty, správanie, pravidlo potvrdenia a akcie registrovaných udalostí bez zmeny pravidiel smerovania.",
      "earlyActivityBody": "Aktivita sa môže zistiť skôr, než je pripomienka splatná. Nástroj čaká na nastavenú časovú bránu namiesto odosielania nekontrolovaných duplicít.",
      "editorReceiptBody": "Zdediť používa pravidlo zariadenia. Vyžiadať potvrdenie žiada podporované aplikácie Companion o korelačné udalosti. Nevyžiadané sa vyhne čakaniu.",
      "globalDisableWarning": "Vypnutie upozornení môže odstrániť vzdialené cesty varovania a ovládania. Pred spoliehaním sa na toto nastavenie nezávisle overte miestne sirény a panely.",
      "overrideWarning": "Prepísanie zvuku alebo hlasitosti môže obísť bežnú hlasitosť telefónu alebo očakávania režimu sústredenia. Vyhraďte ho pre zámerné naliehavé cesty a otestujte každé zariadenie.",
      "durableActionsBody": "Novšie upozornenie ani vizuálne nahradenie neruší staršiu akciu chránenú PIN. O výsledku rozhoduje platný PIN a aktuálny stav.",
      "volumeOverrideBody": "Payloady prepísania platformy môžu obísť bežné správanie zvuku telefónu pre vybrané závažnosti. Podpora sa líši podľa operačného systému a verzie aplikácie.",
      "securityIntro": "Upozornenia môžu odhaliť stav domácnosti a poskytovať vzdialené ovládanie. Uplatnite princíp najmenších oprávnení na príjemcov, akcie, náhľady a naliehavé prepísania.",
      "historyPrivacyBody": "Ukladanie náhľadov je predvolene vypnuté. PIN, tokeny akcií, prístupové údaje, ID štítkov, súradnice, tajné údaje služieb a surové payloady sa nesmú nikdy ukladať.",
      "deliveryOrderBody": "RUBISE najprv použije výslovné prepísanie z Editora správ, potom pravidlo udalosti a prúdu alarmu, potom správanie podľa závažnosti a nakoniec predvolené nastavenie zariadenia.",
      "remindersIntro": "Pripomienky stále spusteného alarmu hlásia, že alarm zostáva Spustený. Sú oddelené od úvodného upozornenia Alarm spustený a od upozornení iba zo senzorov.",
      "ruleTargetsBody": "Vyberte iba príjemcov, ktorí udalosť potrebujú. Priame zariadenia a skupiny sa môžu vyhodnotiť na ten istý koncový bod; smerovanie používa ochranu pred duplicitami pre každú udalosť a cieľ.",
      "groupResolutionBody": "Pri odosielaní sa skupina rozbalí na zapnuté zariadenia. Každý cieľ dostane vlastný jazyk, správanie, volanie služby a záznam v Histórii, pričom sa zachová trasa skupiny.",
      "defaultModeBody": "Udalosti spustenia alarmu a udalosti bez konkrétnejšieho správania používajú predvolené nastavenie zariadenia. Popisy závažnosti klasifikujú ostatné udalosti a nenahrádzajú predvolené nastavenie prúdu alarmu.",
      "currentRegistryBody": "Bežiaci systém hlási počet registrovaných definícií udalostí upozornení: {{count}}. Technické ID sa zobrazujú pre automatizácie a riešenie problémov; bežné správy používajú preložené popisy.",
      "currentRegistryBody_one": "Bežiaci systém hlási počet registrovaných definícií udalostí upozornení: {{count}}. Technické ID sa zobrazujú pre automatizácie a riešenie problémov; bežné správy používajú preložené popisy.",
      "currentRegistryBody_few": "Bežiaci systém hlási počet registrovaných definícií udalostí upozornení: {{count}}. Technické ID sa zobrazujú pre automatizácie a riešenie problémov; bežné správy používajú preložené popisy.",
      "receiptBody": "Prijatie Home Assistant dokazuje iba to, že volanie notify skončilo. Podporované aplikácie Companion môžu neskôr vyslať udalosti prijatia alebo zrušenia. Ide o signály aplikácie, nie dôkaz, že človek správu prečítal.",
      "devicesIntro": "Zariadenie na upozornenia je cieľ RUBISE podporený typovaným transportom Home Assistant. Ukladá jazyk, predvolené správanie, správanie podľa závažnosti, pravidlo potvrdenia, metadáta platformy a schopnosti nezávisle od svojho zobrazovaného názvu.",
      "entryTriggeredBoundary": "Oneskorenie vstupu je iba varovanie pred spustením. Ak alarm prejde do stavu Spustený, RUBISE nezávisle vytvorí a nasmeruje upozornenie Alarm spustený. Oneskorenie vstupu ho nesmie nikdy potlačiť ani nahradiť.",
      "generalEnableBody": "Globálny prepínač riadi odosielanie upozornení RUBISE. Jeho vypnutie pozastaví bežné odosielanie, ale nemení stav alarmu, incidenty, pravidlá, záznamy zariadení ani upozornenia Home Assistant vytvorené inde.",
      "overviewIntro": "RUBISE vytvorí štruktúrovanú udalosť, vyhodnotí pravidlá a ciele, vykreslí správny jazyk a šablónu, použije správanie doručenia, požiada Home Assistant o zavolanie každej služby notify a zaznamená jeden výsledok doručenia pre každé vyhodnotené zariadenie.",
      "pipelineDiagram": "Udalosť RUBISE\n  -> konfigurácia udalosti a pravidlá smerovania\n  -> vyhodnotenie skupiny a zariadenia\n  -> jazyk a šablóna správy\n  -> závažnosť a správanie doručenia\n  -> služba notify Home Assistant\n  -> voliteľné potvrdenie Companion\n  -> História upozornení",
      "sharedEngineBody": "Životný cyklus alarmu, SOS, Upozornenia senzorov, pripomienky, eskalácia, dočasný prístup, odchod telefónu, systémové správy a testovacie odoslania používajú rovnaký model zariadení, skupín, správania, jazyka a histórie. Zlyhanie zápisu histórie nesmie nikdy zablokovať upozornenie na alarm alebo SOS.",
      "clearReplaceTitle": "Vymazať a potom nahradiť",
      "placeholderTitle": "Zástupné symboly",
      "mobileAppTransportTitle": "Mobilná aplikácia",
      "html5TransportTitle": "Push v prehliadači (HTML5)",
      "notifyEntityTransportTitle": "Entita notify",
      "legacyTransportTitle": "Staršia služba notify",
      "eventOutputTransportTitle": "Výstup udalosti",
      "transportDiscoveryTitle": "Objavovanie a vlastníctvo",
      "transportReceiptTitle": "Limity prijatia a potvrdenia",
      "legacyTransportBody": "Volá výslovne nastavenú službu notify pre integrácie, ktoré nezverejňujú entitu notify. Tým sa zachováva kompatibilita, ale možnosti špecifické pre službu sa nepovažujú za prenosné schopnosti.",
      "transportsIntro": "RUBISE zjednocuje niekoľko transportov upozornení Home Assistant do jedného modelu smerovania. Typ cieľa určuje, ktoré funkcie doručenia sú dostupné; nepodporované funkcie sa vynechajú namiesto toho, aby sa hádali.",
      "capabilityNegotiationTitle": "Doručenie podľa schopností",
      "mobileAppTransportBody": "Volá službu notify.mobile_app_*, ktorú vlastní registrácia aplikácie Companion. Je to najbohatší typ cieľa a môže podporovať tlačidlá s akciami, možnosti doručenia pre Android alebo iOS, správanie pri nahrádzaní a udalosti potvrdenia Companion.",
      "transportDiscoveryBody": "Objavovanie používa register a metadáta služieb Home Assistant, kde sú dostupné. Nejednoznačných kandidátov skontrolujte ručne; RUBISE nesmie priraďovať vlastníctvo približným porovnávaním názvov ani ticho presmerovať cieľ na iné zariadenie domácnosti.",
      "notifyEntityTransportBody": "Volá objavenú entitu notify.* cez podporovanú akciu notify v Home Assistant. Schopnosti závisia od integrácie, ktorá entitu vlastní, takže RUBISE posiela prenosnú obálku s názvom a správou, pokiaľ nie je deklarovaná bohatšia podpora.",
      "html5TransportBody": "Používa push HTML5 v Home Assistant pre registrované prehliadače. Doručenie ovplyvňujú povolenia prehliadača, obmedzenia na pozadí a stav odberu. Ak registrácia vyprší, zaregistrujte ten prehliadač znova, znova načítajte HTML5 Push Notifications, skontrolujte znova a nahraďte uložený koncový bod, keď sa objaví nový. RUBISE zachová stabilný cieľ a jeho trasy. Akcie iba pre mobil, kanály platformy a potvrdenie Companion sa nepredpokladajú.",
      "capabilityNegotiationBody": "Akcie, žiadosti o potvrdenie, prepísania zvuku, payloady platformy a metadáta nahrádzania sa použijú iba vtedy, keď cieľ deklaruje podporu. Jazyk, šablóny, skupiny, pravidlá a História zostávajú spoločné pre každý typ cieľa.",
      "eventOutputTransportBody": "Spustí udalosť Home Assistant s ohraničenou, verzovanou obálkou upozornenia. Je určená pre automatizácie a kompatibilitné mosty, nie ako dôkaz doručenia na zariadenie. Priame a zdieľané režimy udalostí spolu so štandardnými alebo minimálnymi predvoľbami riadia smerovanie a úroveň podrobností.",
      "eventOutputPrivacyHelp": "Výstupy udalostí môžu automatizáciám odhaliť vykreslený kontext upozornenia a alarmu. Používajte minimálny výstup, kde je to možné, overujte verziu schémy a preposielajte iba potrebné polia. RUBISE nikdy nezahŕňa PIN, tokeny akcií, tajné údaje prístupových údajov ani surové súradnice polohy do kanonickej obálky.",
      "transportReceiptBody": "Prijaté znamená, že Home Assistant dokončil volanie služby alebo akcie. Podporované ciele Companion môžu neskôr potvrdiť prijatie aplikáciou a podporované prehliadače HTML5 môžu vyslať spätné volania prijatia, kliknutia alebo zatvorenia. Iné entity notify, staršie služby a výstupy udalostí nemusia mať porovnateľné potvrdenie na strane zariadenia, preto ich História nesmie označovať ako doručené ani prečítané."
    },
    "context": {
      "open": "Otvoriť pomocníka: {{section}}",
      "description": "Potrebujete pomoc k tejto sekcii? Otvorte zodpovedajúcu tému bez opustenia Upozornení."
    },
    "tests": {
      "group": {
        "title": "Rozbalenie skupiny",
        "description": "Overte jeden výsledok v histórii pre každé vyhodnotené zariadenie."
      },
      "severity": {
        "title": "Správanie podľa závažnosti",
        "description": "Otestujte priradenia Informácia, Varovanie, Kritická a Núdzová."
      },
      "editor": {
        "title": "Záloha šablóny",
        "description": "Otestujte jazyky, dlhé popisy, chýbajúci kontext a prepísania správania."
      },
      "actionable": {
        "title": "Autorizácia akcií",
        "description": "Otestujte platné a neplatné PIN, odmietnutie podľa stavu, trvalé staršie akcie a ovládanie incidentu."
      },
      "basic": {
        "title": "Základné doručenie na zariadenie",
        "description": "Pošlite jeden bežný test každému nastavenému zariadeniu."
      },
      "reminder": {
        "title": "Pripomienka stále spusteného alarmu",
        "description": "Overte časovanie, podmienenie aktivitou, formuláciu zameranú na alarm a správanie zastavenia."
      },
      "override": {
        "title": "Prepísanie zvuku a hlasitosti",
        "description": "Overte naliehavé udalosti na skutočnom telefóne s jeho nastaveniami sústredenia a hlasitosti."
      },
      "escalation": {
        "title": "Oneskorenie eskalácie a opakovania",
        "description": "Overte ďalšie ciele, spustenie udalosti, interval a maximálny počet."
      },
      "lifecycle": {
        "title": "Oneskorenie vstupu až po Alarm spustený",
        "description": "Nechajte oneskorenie vstupu vypršať a overte samostatné upozornenie Alarm spustený a záznam v histórii."
      },
      "receipt": {
        "title": "Korelácia potvrdení",
        "description": "Overte, že podporované udalosti prijatia alebo zrušenia zodpovedajú správnemu riadku; chýbajúce potvrdenia zostávajú neznáme."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nič sa neodoslalo",
        "description": "Skontrolujte globálny prepínač, pravidlo udalosti, zariadenie, službu notify, členstvo v skupine a preskočené v histórii."
      },
      "actionRejected": {
        "title": "Akcia bola odmietnutá",
        "description": "Skontrolujte autorizáciu PIN, zámok, aktuálny stav, oprávnenia a rozsah bez PIN."
      },
      "noSound": {
        "title": "Telefón zostal ticho",
        "description": "Skontrolujte určené správanie, priradenie závažnosti, kanál, režim sústredenia, hlasitosť a obmedzenia platformy."
      },
      "olderAction": {
        "title": "Staršia akcia stále funguje",
        "description": "To sa očakáva pri trvalých akciách chránených PIN; o výsledku rozhoduje platný PIN a aktuálny stav."
      },
      "overrideMissing": {
        "title": "Prepísanie hlasitosti sa neuplatnilo",
        "description": "Overte vybranú závažnosť, účinné správanie Zvuk, podporu platformy a podrobnosti v histórii."
      },
      "editorOverride": {
        "title": "Správanie Editora správ sa líši",
        "description": "Výslovné prepísanie udalosti má prednosť pred predvolenými nastaveniami zariadenia. Vyberte Zdediť na obnovenie bežného vyhodnotenia."
      },
      "partialGroup": {
        "title": "Dostala to iba časť skupiny",
        "description": "Filtrujte podľa skupiny a porovnajte každé zariadenie s ohľadom na vypnuté, preskočené, zlyhané alebo nepodporované výsledky."
      },
      "actionsMissing": {
        "title": "Chýbajú akcie upozornení",
        "description": "Overte, že udalosť a zariadenie podporujú akcie a že odoslanie použilo cestu s akciami."
      },
      "receiptMissing": {
        "title": "Nedorazilo žiadne potvrdenie Companion",
        "description": "Podpora sa líši. Overte, že potvrdenie bolo vyžiadané, a skontrolujte nespárovanú diagnostiku. Absencia je neznáma, nie dôkaz zlyhania."
      },
      "triggerMissing": {
        "title": "Oneskorenie vstupu prišlo, ale Alarm spustený nie",
        "description": "Overte, že alarm dosiahol stav Spustený a že Alarm spustený je zapnutý a nasmerovaný. Oneskorenie vstupu nikdy nie je náhradou."
      },
      "acceptedNotReceived": {
        "title": "História hovorí Prijaté, ale telefón to nezobrazil",
        "description": "Prijaté znamená iba to, že Home Assistant prijal volanie. Skontrolujte sieť, registráciu aplikácie, obmedzenia OS, kanály a oprávnenia."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Odoslať základný test",
        "description": "Overte, že Home Assistant prijme volanie služby a zamýšľaný koncový bod ho dostane."
      },
      "rules": {
        "title": "Priradiť pravidlá udalostí",
        "description": "Vyberte príjemcov a závažnosť pre registrované udalosti."
      },
      "editor": {
        "title": "Prispôsobiť správy",
        "description": "Pozrite si náhľad prekladov, zástupných symbolov, správania, pravidla potvrdenia a akcií."
      },
      "reminders": {
        "title": "Nastaviť pripomienky",
        "description": "Vyberte iba časovač alebo podmienenie aktivitou, časovanie opakovania a limity."
      },
      "configureDevice": {
        "title": "Nastaviť každé zariadenie",
        "description": "Nastavte jazyk, predvolený režim, správanie podľa závažnosti, pravidlo potvrdenia a potrebné prepísania platformy."
      },
      "groups": {
        "title": "Vytvoriť skupiny príjemcov",
        "description": "Vytvorte opakovane použiteľné skupiny a overte, že je každý člen zapnutý."
      },
      "discover": {
        "title": "Objaviť alebo pridať zariadenia",
        "description": "Zaregistrujte každú zamýšľanú službu notify a dajte jej zrozumiteľný názov."
      },
      "actionable": {
        "title": "Zapnúť potrebné akcie",
        "description": "Uprednostnite akcie chránené PIN a otestujte odmietnutie aj úspech."
      },
      "escalation": {
        "title": "Eskaláciu pridajte opatrne",
        "description": "Vyberte oneskorené ďalšie ciele, voliteľné udalosti a ohraničené opakovania."
      },
      "enable": {
        "title": "Zapnúť doručovanie upozornení",
        "description": "Zapnite Upozornenia a overte, že služby notify v Home Assistant sú dostupné."
      },
      "history": {
        "description": "Skontrolujte pokusy pre každé zariadenie, trasy, prijatie, potvrdenia, zlyhania a preskočenia.",
        "title": "Overiť Históriu upozornení"
      }
    },
    "title": "Pomocník k upozorneniam",
    "tableOfContents": "Témy pomocníka k upozorneniam",
    "copyAria": "Kopírovať príklad do schránky",
    "unavailable": "Pomocník k upozorneniam je dočasne nedostupný.",
    "deliveryUnaffected": "Nastavenie a doručovanie upozornení zostáva dostupné.",
    "security": {
      "coordinates": "Upozornenia a ich história nesmú ukladať súradnice GPS ani payloady sledovačov.",
      "receipts": "Potvrdenia Companion potvrdzujú korelovanú udalosť aplikácie, nie to, že človek správu prečítal alebo pochopil.",
      "tokens": "Podpisy akcií, adresy URL webhookov, prihlasovacie údaje služieb a surové payloady sú vylúčené z histórie viditeľnej používateľom aj z metadát pomocníka.",
      "sharedDevices": "Skontrolujte zdieľané tablety, skupiny, ciele eskalácie a náhľady, pretože správy môžu odhaliť informácie o domácnosti a bezpečnosti.",
      "pin": "PIN sa overujú iba cez zabezpečené toky alarmu alebo incidentu a nikdy nepatria do šablón, náhľadov, histórie ani diagnostiky."
    },
    "readOnly": "Tento sprievodca je iba na čítanie. Jeho otvorenie neukladá nastavenia, nezahadzuje koncepty ani neodosiela upozornenia.",
    "metadataUnavailable": "Živý register upozornení sa nepodarilo načítať. Sprievodca nastavením zostáva dostupný, ale technické zoznamy môžu byť neúplné.",
    "introduction": "Nastavte, otestujte a riešte problémy s upozorneniami RUBISE od smerovania až po prijatie na zariadení. Tento sprievodca vychádza zo súčasného nástroja upozornení."
  },
  "credentialManager": {
    "title": "Správa prístupových údajov",
    "tabs": {
      "credentials": "Prístupové údaje",
      "help": "Pomocník",
      "readers": "Čítačky"
    },
    "actions": {
      "activity": "Aktivita",
      "test": "Test",
      "add": "Pridať prístupový údaj",
      "close": "Zavrieť",
      "next": "Ďalší",
      "previous": "Predchádzajúci",
      "addOverride": "Pridať prepísanie",
      "removeSource": "Odstrániť zdroj",
      "applyFilters": "Použiť filtre",
      "runSafeTest": "Spustiť bezpečný test",
      "removeOverride": "Odstrániť prepísanie",
      "enroll": "Zapísať prístupový údaj",
      "forgetReader": "Zabudnúť zastaranú čítačku",
      "configureBehavior": "Nastaviť správanie čítačky",
      "configureSource": "Nastaviť alebo odstrániť zdroj",
      "clearAll": "Vymazať všetko",
      "cleanupNow": "Vyčistiť teraz",
      "deleteFiltered": "Odstrániť filtrované",
      "enableReader": "Zapnúť čítačku",
      "disableReader": "Vypnúť čítačku",
      "restoreReader": "Obnoviť čítačku",
      "configureDefault": "Nastaviť predvolené",
      "addTag": "Pridať štítok alebo odtlačok prsta"
    },
    "labels": {
      "active": "Aktívne",
      "signed_out": "Odhlásené",
      "disabled": "Vypnuté",
      "removed": "Odstránené",
      "unavailable": "Nedostupné",
      "event": "Udalosť",
      "result": "Výsledok",
      "allUsers": "Všetci používatelia",
      "allCredentials": "Všetky prístupové údaje",
      "allReaders": "Všetky čítačky",
      "chooseCredential": "Vyberte prístupový údaj",
      "chooseReader": "Vyberte čítačku",
      "unknownReader": "Neznáma čítačka",
      "reader": "Čítačka",
      "orphaned": "Osirelé",
      "replaced": "Nahradené",
      "credential": "Prístupový údaj",
      "unknownUser": "Neznámy používateľ",
      "securityCapability": "Bezpečnostná schopnosť",
      "additionalVerification": "Dodatočné overenie",
      "review": "Skontrolovať",
      "user": "Používateľ",
      "label": "Označenie"
    },
    "behavior": {
      "identifyOnly": "Len identifikovať",
      "directAction": "Priama akcia",
      "singleAction": "Jedna akcia",
      "credentialOnly": "Iba prístupový údaj",
      "authorizeNextAction": "Overenie",
      "credentialThenPin": "Prístupový údaj, potom PIN",
      "stateAware": "Zastrážiť / Odstrážiť podľa stavu",
      "inheritReader": "Zdediť z čítačky"
    },
    "readers": {
      "overrides": "Prepísania prístupových údajov a čítačiek",
      "sources": {
        "homeAssistant": "Štítky Home Assistant",
        "esphome": "Čítačky ESPHome",
        "mqtt": "Čítačky MQTT",
        "rfBridge": "Čítačky RF Bridge",
        "external": "Externé čítačky",
        "companion": "Čítačky Home Assistant / Companion"
      },
      "safeFallback": "Bezpečná systémová záloha",
      "inactiveGroup": "Nedostupné, odstránené a osirelé",
      "safeFallbackHelp": "Použije sa len vtedy, keď správanie nevyberie ani prepísanie prístupového údaja a čítačky, ani predvolená hodnota čítačky.",
      "overridesHelp": "Použite ich, iba keď sa jeden prístupový údaj má na jednej čítačke správať inak. Prepísania dvojice majú prednosť pred predvolenou hodnotou prístupového údaja; osirelé prepísania zostávajú viditeľné, ale nemôžu udeliť oprávnenie.",
      "retiredHelp": "Táto čítačka sa uchováva kvôli auditu a viditeľnosti osirelých pravidiel. Nemôže identifikovať, autorizovať, zapisovať ani vykonávať akcie.",
      "pairHelp": "Táto výnimka platí iba pre vyššie uvedený prístupový údaj a čítačku. Odstránením sa vrátite k predvolenej hodnote prístupového údaja.",
      "openEsphomeManager": "Otvoriť správcu ESPHome",
      "labels": {
        "growStatus": "Modul Grow",
        "desiredMethod": "Požadovaná metóda",
        "expectedFirmware": "Očakávaný firmvér",
        "observedFirmware": "Pozorovaný firmvér"
      },
      "readiness": {
        "ready": "Pripravené na zápis",
        "notReady": "Nepripravené na zápis"
      },
      "chooseExactBinding": "Vyberte presnú väzbu čítačky",
      "availableUnlinked": "Dostupné / neprepojené čítačky ESPHome",
      "physicalManagedByEsphome": "Fyzická čítačka spravovaná správcom ESPHome",
      "exactBindingRequired": "Pred spustením zápisu odtlačku prsta vyberte aktuálnu väzbu čítačky s overenou identitou čítačky.",
      "availableUnlinkedHelp": "Skontrolujte spravované čítačky ESPHome, ktoré nie sú prepojené s aktuálnou väzbou čítačky, vyžadujú opravu životného cyklu alebo sú offline.",
      "physicalManagedByEsphomeHelp": "Firmvér, zabezpečenie modulu, obnova, výmena a hardvérová diagnostika sa riadia v správcovi ESPHome. Správa prístupových údajov spravuje iba logické väzby a zápis.",
      "templatePolicy": "Existujúce šablóny",
      "chooseAdoptUser": "Vyberte používateľa, ktorý tento odtlačok prsta vlastní",
      "templatePolicyAdoptConfirm": "Prevziať zhodnú šablónu",
      "templatePolicyFresh": "Zapísať do ďalšieho prázdneho slotu",
      "templatePolicyErase": "Vymazať šablóny a zapísať nanovo",
      "templatePolicyAdopt": "Ponechať a prevziať existujúce šablóny (živá zhoda)",
      "templatePolicyAdoptMatched": "Zhodný slot {{slot}}. Vyberte používateľa a označenie. Samotné číslo slotu nepriraďuje vlastníctvo.",
      "templatePolicyHelp": "Živú zhodu prevezmite až po zobrazení zhodného slotu; čísla slotov nikdy nepriraďujú vlastníctvo. Vymazanie odstráni každú šablónu v module vrátane odtlačkov prstov už priradených používateľom.",
      "templateInventory": "Inventár fyzického modulu: obsadených {{occupied}} z {{capacity}} slotov.",
      "policySummary": "Správanie: {{behavior}} · Overenie: {{verification}} · Maximálne oprávnenie: {{capability}}"
    },
    "test": {
      "ready": "Pripravené",
      "needsAttention": "Vyžaduje pozornosť",
      "testing": "Testuje sa…",
      "title": "Otestovať štítky a odtlačky prstov",
      "help": "Tento test vyhodnotí pripravenosť rozpoznania a účinné pravidlá. Nikdy nezapíše prístupový údaj ani neovláda alarm.",
      "scanHelp": "Priložte štítok alebo prst a zistite, či bude rozpoznaný. Počas testu sa načítania na tejto čítačke iba zobrazia tu ako výsledok. Neovládajú alarm. Ostatné čítačky fungujú ako zvyčajne.",
      "start": "Spustiť test",
      "stop": "Zastaviť test",
      "waiting": "Čaká sa na načítanie. Zostávajúci čas: {{time}}",
      "ended": "Test sa skončil.",
      "endedArmed": "Test sa skončil, pretože alarm už nie je odstrážený. Načítania opäť fungujú normálne.",
      "withoutScan": "Skontrolovať bez načítania",
      "recognized": "Rozpoznané",
      "notRecognized": "Nerozpoznané",
      "refused": "Rozpoznané, ale odmietnuté",
      "outcome": "Pri bežnom používaní: {{result}}",
      "failed": "Test načítania sa nepodarilo spustiť alebo aktualizovať.",
      "reasons": {
        "credentialDisabled": "Tento prístupový údaj je vypnutý.",
        "userDisabled": "Účet tejto osoby je vypnutý.",
        "access": "Prístup tejto osoby teraz nie je platný.",
        "credentialKind": "Táto čítačka neprijíma tento typ prístupového údaja.",
        "role": "Rola tejto osoby nie je na tejto čítačke povolená.",
        "credentialReader": "Tento prístupový údaj nie je na tejto čítačke povolený.",
        "reader": "Táto čítačka je vypnutá alebo nie je dostatočne dôveryhodná.",
        "action": "Táto akcia nie je povolená alebo nie je nastavená.",
        "tagContent": "Obsah štítka sa zmenil alebo sa nedá overiť.",
        "fingerprintModule": "Modul odtlačkov prstov nemohol toto načítanie overiť.",
        "tagReader": "Tento štítok nie je pre túto čítačku nastavený.",
        "tagLimits": "Štítok sa teraz nedá použiť. Skontrolujte jeho dni, časy a posledný deň v Receptoch."
      }
    },
    "help": {
      "policy": "Pravidlá",
      "troubleshooting": "Riešenie problémov",
      "present": "Predložiť",
      "security": "Bezpečnosť",
      "ownership": "Vlastníctvo",
      "flow": "Ako to funguje",
      "applyPolicy": "Použiť pravidlá",
      "topics": "Témy pomocníka Správy prístupových údajov",
      "presentHelp": "Čítačka nahlási alias prístupového údaja.",
      "verifyHelp": "RUBISE nájde jeho používateľa a skontroluje prístup.",
      "applyPolicyHelp": "Prepísanie, predvolená hodnota čítačky, potom bezpečná záloha.",
      "troubleshootingHelp": "Pomocou Testu overte rozpoznanie a účinné pravidlá bez zastrážiť alebo odstrážiť. Prenos ESPHome a MQTT nastavujte v ich vlastných paneloch. Odstránené čítačky zostávajú viditeľné pre audit, kým ich výslovne nezabudnete.",
      "flowTitle": "Tok prístupového údaja",
      "verify": "Overiť"
    },
    "activity": {
      "loading": "Načítava sa…",
      "title": "Aktivita prístupových údajov",
      "records": "Záznamov: {{count}} · strana {{page}} z {{pages}}",
      "records_one": "Záznamov: {{count}} · strana {{page}} z {{pages}}",
      "records_few": "Záznamov: {{count}} · strana {{page}} z {{pages}}",
      "cleanupHelp": "Akcie čistenia vyžadujú PIN správcu a autorizáciu Zámku konfigurácie. Odstrániť filtrované vyžaduje aspoň jeden aktívny filter.",
      "entry": "Aktivita prístupových údajov",
      "actions": {
        "credential_authenticated": "Prístupový údaj prijatý",
        "credential_denied": "Prístupový údaj zamietnutý",
        "credential_identity_denied": "Prístupový údaj zamietnutý",
        "credential_identity_seen": "Prístupový údaj rozpoznaný",
        "credential_identity_missing": "Neznámy prístupový údaj",
        "credential_identity_unknown_reader": "Skenovanie z neznámej čítačky",
        "credential_identity_created": "Prístupový údaj vytvorený",
        "credential_identity_deleted": "Prístupový údaj odstránený",
        "credential_alias_added": "Alias pridaný",
        "credential_alias_deleted": "Alias odstránený",
        "credential_alias_revoked": "Alias zrušený",
        "credential_removed": "Prístupový údaj odobraný",
        "credential_authorization_defaults_changed": "Predvolené autorizácie zmenené",
        "credential_enrollment_started": "Zápis spustený",
        "credential_enrollment_scan_captured": "Skenovanie zápisu zachytené",
        "credential_enrollment_verified": "Zápis overený",
        "credential_enrollment_completed": "Zápis dokončený",
        "credential_enrollment_cancelled": "Zápis zrušený",
        "credential_enrollment_failed": "Zápis zlyhal",
        "credential_enrollment_confirmation_failed": "Potvrdenie zápisu zlyhalo",
        "credential_enrollment_duplicate": "Prístupový údaj je už zapísaný",
        "credential_enrollment_mismatch": "Skenovania zápisu sa nezhodovali",
        "credential_enrollment_wrong_device": "Skenovanie z nesprávnej čítačky",
        "credential_enrollment_inventory_rejected": "Inventár čítačky odmietnutý",
        "credential_enrollment_event_ignored": "Udalosť zápisu ignorovaná",
        "credential_enrollment_changed": "Zápis zmenený",
        "credential_enrollment_update": "Zápis aktualizovaný",
        "credential_session_started": "Autorizácia spustená",
        "credential_session_consumed": "Autorizácia použitá",
        "credential_session_denied": "Autorizácia zamietnutá",
        "credential_session_expired": "Autorizácia vypršala",
        "credential_session_invalidated": "Autorizácia zrušená",
        "credential_session_absent": "Žiadna aktívna autorizácia",
        "credential_issuance_prepared": "Vydanie prístupového údaja pripravené",
        "credential_issuance_cancelled": "Vydanie prístupového údaja zrušené",
        "credential_issued": "Prístupový údaj vydaný",
        "fingerprint_backend_mapping_removed": "Mapovanie odtlačku prsta odstránené",
        "fingerprint_delete_requested": "Odstránenie odtlačku prsta vyžiadané",
        "credential_scan_test_started": "Test načítania spustený",
        "credential_scan_test_ended": "Test načítania ukončený",
        "tag_run": "Štítok použitý"
      },
      "results": {
        "success": "Úspech",
        "failure": "Zlyhanie",
        "denied": "Zamietnuté",
        "accepted": "Prijaté",
        "failed": "Zlyhalo",
        "info": "Informácia",
        "pending": "Čaká",
        "cancelled": "Zrušené"
      }
    },
    "add": {
      "failed": "Prístupový údaj sa nepodarilo vytvoriť.",
      "help": "Najprv vytvorte logický prístupový údaj. Zostane neaktívny, kým nezapíšete alebo neprepojíte alias čítačky."
    },
    "discovery": {
      "notAdded": "Nepridané",
      "added": "Pridané",
      "add": "Pridať vypnuté",
      "deviceId": "ID zariadenia Home Assistant",
      "title": "Vyhľadať čítačky",
      "scanning": "Hľadajú sa čítačky…",
      "scan": "Vyhľadať pravdepodobné čítačky",
      "showAll": "Zobraziť všetky zariadenia HA",
      "unknownIntegration": "Neznáma integrácia",
      "manual": "Rozšírené: pridať podľa ID zariadenia Home Assistant",
      "help": "Vyhľadajte zariadenia Home Assistant, ktoré vysielajú udalosti tag_scanned, a spravované čítačky ESPHome. Nové čítačky začínajú vypnuté a ako Len identifikovať. Čítačku Home Assistant sa dá bezpečne naučiť aj vtedy, keď príde jej prvé skenovanie.",
      "working": "Pracuje sa…",
      "actions": {
        "enable": "Zapnúť čítačku",
        "restore": "Obnoviť čítačku",
        "open": "Otvoriť čítačku",
        "diagnose": "Diagnostikovať čítačku",
        "add_to_reader_bindings": "Pridať do väzieb čítačiek",
        "forget_and_add": "Zabudnúť potlačenie a pridať",
        "retire_and_add": "Vyradiť zastaranú väzbu a pridať"
      },
      "states": {
        "not_registered": "Neregistrovaná",
        "active_current": "Aktuálna väzba",
        "offline": "Čítačka je offline",
        "stale_incarnation": "Zastaraná inkarnácia čítačky",
        "suppressed": "Opätovné vyhľadávanie je potlačené",
        "disabled_current": "Aktuálna väzba je vypnutá",
        "excluded_current": "Aktuálna väzba je vylúčená"
      },
      "actionFailed": "Akciu životného cyklu čítačky sa nepodarilo dokončiť.",
      "noEsphomeReaders": "Nenašli sa žiadne dostupné ani neprepojené čítačky prístupových údajov ESPHome."
    },
    "defaults": {
      "title": "Predvolené hodnoty prístupových údajov",
      "help": "Vyberte, čo každý prístupový údaj bežne robí na každej kompatibilnej čítačke. Konkrétne prepísanie pre prístupový údaj a čítačku má stále prednosť."
    },
    "scope": {
      "manualCompatibility": "Rozšírené: staršie alebo externé ID ovládacích prvkov",
      "selectedHelp": "Autorizáciu môžu spotrebovať iba zaškrtnuté ovládacie prvky RUBISE alebo Home Assistant.",
      "anyHelp": "Môže ju spotrebovať ľubovoľný podporovaný interaktívny ovládací prvok alarmu RUBISE alebo Home Assistant. Automatizácie na pozadí a administratívne operácie zostávajú vylúčené.",
      "linkedHelp": "Autorizáciu môžu spotrebovať iba ovládacie prvky fyzicky alebo logicky prepojené s touto čítačkou. Vyhradená spravovaná čítačka sa prepája s vstavanými interaktívnymi ovládacími prvkami alarmu RUBISE; spravovaný panel alarmu sa prepája sám so sebou. Pre ostatné neprepojené čítačky použite Vybrané ovládacie prvky."
    },
    "policy": {
      "inheritHelp": "Použiť ďalšie nastavené pravidlo v poradí priority.",
      "identifyHelp": "Zaznamenať, kto prístupový údaj predložil, ale alarm neautorizovať ani neovládať.",
      "authenticateHelp": "Vytvoriť krátku jednorazovú autorizáciu pre ďalšiu vhodnú interaktívnu akciu alarmu.",
      "directHelp": "Po úspešných kontrolách prístupu a čítačky okamžite požiadať o nastavenú akciu alarmu."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Tento firmvér používa chránený postup preflashovania. Otvorte prepojenú definíciu v Generátore ESPHome, dokončite uvedený krok flashovania a vráťte sa sem po opätovnom pripojení čítačky.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Akcie čakajú",
        "component_failed": "Komponent zlyhal",
        "firmware_manifest_unavailable": "Chýba manifest",
        "firmware_mismatch": "Nezhoda firmvéru",
        "native_stage2_required": "Vyžaduje sa fáza 2",
        "native_stage2_ready": "Natívne chránené",
        "protected_verified": "Chránené",
        "unprotected": "Nechránené",
        "provisioning": "Príprava",
        "provisioning_required": "Vyžaduje sa nastavenie",
        "recovery_required": "Vyžaduje sa obnova",
        "inventory_mismatch": "Nezhoda inventára",
        "replacement_suspected": "Podozrenie na výmenu",
        "verification_unavailable": "Overenie nedostupné",
        "disabling": "Vypína sa",
        "revision_stale": "Skúsiť Obnoviť znova",
        "preview_required": "Znova otvoriť Obnoviť",
        "service_rejected": "Akcia odmietnutá"
      },
      "actions": {
        "recover": "Obnoviť",
        "provision": "Nastaviť čítačku",
        "replace": "Vymeniť modul",
        "disable": "Vypnúť ochranu",
        "verify": "Overiť teraz",
        "refreshStatus": "Obnoviť stav firmvéru",
        "setup_new": "Nastaviť tento modul",
        "verifyCredentials": "Overiť údaje",
        "restore_credentials": "Obnoviť údaje",
        "enterCredentials": "Zadať autorizačné údaje modulu",
        "useFactoryProfile": "Použiť štandardný továrenský profil Grow",
        "recoverExisting": "Obnoviť existujúci modul",
        "reconnectExisting": "Znova pripojiť existujúci modul",
        "delete_slot": "Odstrániť slot",
        "manageSlots": "Spravovať uložené sloty",
        "reviewSlots": "Skontrolovať uložené odtlačky prstov",
        "setup_with_templates": "Nastaviť a skontrolovať šablóny",
        "reconnect_existing": "Znova pripojiť registrovaný modul"
      },
      "working": "Pracuje sa…",
      "dialogTitles": {
        "provision": "Zabezpečiť modul odtlačkov prstov",
        "verify": "Overiť modul odtlačkov prstov",
        "replace": "Vymeniť modul odtlačkov prstov",
        "recover": "Nastaviť alebo opraviť čítačku odtlačkov prstov",
        "disable": "Vypnúť ochranu odtlačkov prstov",
        "setup_new": "Chrániť a nastaviť modul",
        "restore_credentials": "Obnoviť overené údaje modulu",
        "restore_credentials_input": "Zadať autorizačné údaje modulu",
        "slots": "Uložené sloty odtlačkov prstov",
        "delete_slot": "Odstrániť uložený slot odtlačku prsta",
        "setup_with_templates": "Nastaviť a skontrolovať uložené odtlačky prstov",
        "reconnect_existing": "Znova pripojiť registrovaný modul odtlačkov prstov"
      },
      "title": "Ochrana modulu odtlačkov prstov",
      "failure": "Kontrola ochrany zlyhala: {{reason}}",
      "states": {
        "offline": "Čítačka odtlačkov prstov je offline.",
        "action_registration_pending": "Čítačka je online, ale požadované akcie Home Assistant sa ešte registrujú. Chvíľu počkajte a potom obnovte stav firmvéru.",
        "component_failed": "Modul odtlačkov prstov neodpovedal cez UART. Pripojte ESP32 TX na RX modulu a ESP32 RX na TX modulu so spoločnou zemou a 57 600 baud. Signály UART používajú logiku 3,3 V, ale to nemusí byť napájacie napätie modulu: V+ modulu pripojte na napätie požadované jeho datasheetom (bežne 5 V pre optické 300-slotové moduly Grow). Nepripájajte TX na TX.",
        "firmware_manifest_unavailable": "Čítačka nepublikovala kompatibilný manifest firmvéru.",
        "firmware_mismatch": "Živý firmvér nezodpovedá nastavenej metóde zabezpečenia odtlačkov prstov.",
        "native_stage2_required": "Natívna ochrana, fáza 1, je nainštalovaná. Pred zápisom alebo overením flashnite fázu 2.",
        "native_stage2_ready": "Natívna dvojflashová ochrana, fáza 2, je aktívna.",
        "protected_verified": "Táto čítačka je viazaná na svoj overený fyzický modul odtlačkov prstov.",
        "provisioning": "Zabezpečenie modulu sa pripravuje. Autorizácia odtlačkom prsta zostáva zablokovaná.",
        "unprotected": "Väzba modulu je vypnutá. Môže sa prijať iný modul so zhodnými obsadenými slotmi.",
        "replacement_suspected": "Pripojený modul nepreukázal očakávanú identitu. Autorizácia odtlačkom prsta je v karanténe.",
        "recovery_required": "Lokálne ochranné tajomstvo nie je dostupné alebo prerušená operácia vyžaduje obnovu správcom. Moduly Grow sa nedajú resetovať softvérovo bez platného aktuálneho hesla; ak žiadny kandidát z trezoru neoverí, použite zdokumentovanú obnovu od výrobcu alebo modul vymeňte.",
        "inventory_mismatch": "Inventár slotov modulu sa neočakávane zmenil. Pred obnovením prístupu odtlačkami prstov modul skontrolujte.",
        "provisioning_required": "Ochrana je zapnutá, ale fyzický modul sa musí zabezpečiť, než budú môcť odtlačky prstov autorizovať akcie.",
        "verification_unavailable": "Posledné overenie modulu sa nepodarilo dokončiť. Pred použitím odtlačkov prstov použite Obnoviť.",
        "disabling": "Modul sa resetuje na továrenské hodnoty zabezpečenia. Autorizácia odtlačkom prsta zostáva zablokovaná, kým sa zmena trvalo neuloží.",
        "esphome_entry_unavailable": "Záznam integrácie ESPHome tejto čítačky nie je načítaný. Znova ho načítajte a overte, že sa uzol znova pripojí.",
        "firmware_update_required": "Nainštalovaný firmvér nevie odpovedať na požiadavku stavu odtlačkov prstov na požiadanie. Preflashujte ho aktuálnou definíciou RUBISE.",
        "firmware_response_timeout": "RUBISE si vyžiadal nový manifest firmvéru, ale čítačka neodpovedala včas. Skontrolujte oprávnenie akcií HA, pripojenie a vygenerovanú akciu stavu.",
        "ha_actions_disabled": "Home Assistant blokuje akcie odoslané týmto zariadením ESPHome. Otvorte Nastavenia > Zariadenia a služby > ESPHome, otvorte konfiguráciu tohto zariadenia a zapnite „Allow the device to perform Home Assistant actions“.",
        "ha_actions_unknown": "RUBISE nedokázal overiť oprávnenie akcií Home Assistant pre toto zariadenie ESPHome. Overte, že jeho záznam integrácie ESPHome stále vlastní spravované zariadenie, je načítaný a povoľuje akcie Home Assistant.",
        "unknown": "Pripravenosť odtlačkov prstov nebola potvrdená. Obnovte alebo diagnostikujte čítačku v správcovi ESPHome.",
        "preview_required": "Toto potvrdenie vypršalo alebo už nezodpovedá čítačke. Spustite akciu znova z aktuálnej karty čítačky.",
        "service_rejected": "Home Assistant odmietol payload akcie odtlačkov prstov. Znova načítajte RUBISE a skúste Obnoviť znova. Ak problém pretrváva, preflashujte YAML čítačky.",
        "revision_stale": "Konfigurácia čítačky sa zmenila po otvorení tohto potvrdenia. Skontrolujte aktuálny stav a spustite akciu znova.",
        "verification_required": "Firmvér je pripojený, ale údaje modulu v trezore neboli v tejto relácii spustenia overené. Použite Obnoviť."
      },
      "freshEnrollmentRequired": "Každý odtlačok prsta sa musí na náhradnom module zapísať znova. Existujúce čísla slotov sa neberú ako dôveryhodné.",
      "previews": {
        "replace": "RUBISE vytvorí novú generáciu väzby modulu. Všetky predchádzajúce prístupové údaje odtlačkov prstov sa pozastavia a vyžadujú nový zápis.",
        "verify": "RUBISE overí aktuálny modul a porovná jeho kapacitu, úroveň zabezpečenia a úplný inventár slotov s chráneným záznamom.",
        "recover": "RUBISE najprv vyskúša aktuálne tajomstvo, uložené páry čiastkových fáz a lokálne záznamy obnovy bez karantény, ktoré zostali po prerušených operáciách. Tieto kontroly sú len na čítanie; NVM modulu sa zmení až po úspešnom overení. Odtlačky prstov zostávajú zablokované, kým neprejde konečné overenie.",
        "provision": "RUBISE zachová existujúce fyzicky prítomné šablóny, nastaví súkromné heslo a adresu modulu, overí inventár slotov a naviaže údaje na tento modul.",
        "disable": "RUBISE overí aktuálny modul, resetuje jeho heslo a adresu na továrenské hodnoty a potom povolí staršie porovnávanie len podľa slotov. Tým sa znižuje ochrana pred výmenou.",
        "restore_credentials_input": "Zadajte známe aktuálne heslo a adresu. RUBISE vykoná overenie a kontrolu inventára len na čítanie, skôr než ponúkne čokoľvek uložiť.",
        "setup_new": "Tento prázdny modul sa overil známym továrenským profilom. Potvrďte skôr, než RUBISE vytvorí novú generáciu väzby a nainštaluje náhodné ochranné údaje.",
        "restore_credentials": "Odoslaná autorizačná štvorica sa overila v aktuálnej relácii spustenia. Pred obnovením zašifrovaného záznamu v trezore alebo ochranou prázdneho modulu potvrďte upravený výsledok.",
        "delete_slot": "Pred odstránením skontrolujte túto nepriradenú fyzickú šablónu. Priradené prístupové údaje sa musia odstrániť v Správe prístupových údajov.",
        "slots": "RUBISE overí chránený modul a prečíta jeho úplný inventár slotov. Modul sa tým nezmení.",
        "setup_with_templates": "Tento prvýkrát videný modul sa overil známym továrenským profilom a obsahuje uložené odtlačky prstov. RUBISE ho ochráni bez vymazania šablón a potom otvorí kontrolu uložených odtlačkov prstov.",
        "reconnect_existing": "Inventár modulu overeného továrenskými údajmi presne zodpovedá tejto registrovanej čítačke. RUBISE obnoví existujúcu chránenú štvoricu a zachová jej väzbu, generáciu a priradenia údajov."
      },
      "refreshingStatus": "Obnovuje sa stav firmvéru…",
      "statusReady": "Firmvér čítačky odtlačkov prstov a modul Grow sú pripravené na zápis.",
      "credentials": {
        "address": "Aktuálna adresa modulu",
        "password": "Aktuálne heslo modulu",
        "addressHelp": "Presne osem hexadecimálnych číslic. Štandardná továrenská adresa: FFFFFFFF.",
        "passwordHelp": "Presne osem hexadecimálnych číslic. Overí sa raz a nikdy sa nevráti do prehliadača."
      },
      "appearsFactoryDefault": "Vyzerá ako továrenské predvolené",
      "inventoryCount": "Počet overených šablón: {{count}}",
      "inventoryCount_one": "Počet overených šablón: {{count}}",
      "inventoryCount_few": "Počet overených šablón: {{count}}",
      "detection": {
        "unsupported": "Tento firmvér nedokáže vykonať chránené nastavenie modulu.",
        "factory_empty": "Vyzerá ako továrenské predvolené a prázdny. Pripravený na chránené nastavenie.",
        "unreachable": "Modul neodpovedal na ohraničené detekčné sondy len na čítanie.",
        "known_protected": "Existujúca autorizačná štvorica z trezoru tento modul overuje.",
        "ambiguous": "Modul odpovedal nekonzistentne. Pred zmenou zabezpečenia skontrolujte diagnostiku.",
        "credentials_required": "Modul komunikuje, ale žiadna zo známych autorizačných štvoríc RUBISE ho nepotvrdzuje.",
        "factory_with_templates": "Továrenské údaje overujú, ale šablóny existujú. Nastavenie je zablokované do posúdenia výmeny alebo prevzatia.",
        "known_recoverable": "Uložená autorizačná štvorica pre túto istú väzbu modulu ho overuje. Obnova zachová jeho šablóny, sloty, generáciu a väzby prístupových údajov."
      },
      "credentialResults": {
        "restore_known_binding": "Údaje zodpovedajú dôveryhodnej väzbe modulu tejto čítačky.",
        "setup_empty": "Údaje overujú prázdny modul. RUBISE ich nahradí novými chránenými údajmi.",
        "inventory_review_required": "Údaje overujú, ale inventár nemôže zdediť túto väzbu. Použite posúdenie výmeny alebo prevzatia."
      },
      "credentialsAcknowledgement": "Tieto údaje uložte až po úspešnom živom overení a overení inventára.",
      "credentialsRestored": "Autorizačné údaje modulu boli overené a obnovené. Pred zápisom obnovte pripravenosť.",
      "setupAcknowledgement": "Rozumiem, že modul bude zamknutý na túto inštaláciu RUBISE, kým sa ochrana nevypne online.",
      "freshEnrollmentAcknowledgement": "Rozumiem, že predchádzajúce väzby odtlačkov prstov budú pozastavené a každý odtlačok prsta sa musí zapísať znova.",
      "setupWarnings": "Hardvér Grow nevie dokázať, že je skutočne nový. RUBISE natrvalo zmení heslo a adresu tohto modulu a nové údaje budú existovať iba v šifrovanom lokálnom trezore. Štandardné alebo továrenské konfigurácie ho nemôžu používať, kým je ochrana zapnutá. Pred presunom na iný ovládač ochranu vypnite, keď je modul online. Strata trezoru aj údajov modulu môže vyžadovať obnovu od výrobcu alebo výmenu modulu. Nastavenie nezapisuje ani nevymazáva šablóny odtlačkov prstov.",
      "slots": {
        "delete": "Odstrániť",
        "slot": "Slot {{slot}}",
        "empty": "Prázdnych slotov: {{count}}",
        "empty_one": "Prázdny slot: {{count}}",
        "empty_few": "Prázdne sloty: {{count}}",
        "identifyAssign": "Identifikovať a priradiť",
        "bindingSummary": "Priradených: {{bound}} · nepriradených: {{unbound}}",
        "unbound": "Nepriradená fyzická šablóna",
        "summary": "Obsadených slotov: {{occupied}} z {{capacity}}",
        "none": "Modul nemá uložené žiadne šablóny odtlačkov prstov.",
        "bound": "Priradené k {{name}}. Odstráňte to v Správe prístupových údajov.",
        "deleted": "Uložený slot odtlačku prsta bol odstránený a overený inventár sa aktualizoval.",
        "deleteWarning": "Odstrániť šablónu odtlačku prsta uloženú vo fyzickom slote {{slot}}? Nedá sa to vrátiť späť."
      },
      "uiStates": {
        "ready": "Pripravené",
        "checking": "Kontroluje sa modul",
        "reviewTemplates": "Skontrolovať uložené odtlačky prstov",
        "reconnecting": "Automaticky sa znova pripája",
        "replacementRequired": "Vyžaduje sa kontrola výmeny",
        "reconnectRequired": "Vyžaduje sa potvrdenie opätovného pripojenia"
      },
      "reconciliation": {
        "ready": "Modul bol overený automaticky.",
        "recovered": "Prerušená ochrana modulu bola automaticky obnovená.",
        "factory_empty": "Tento modul vyzerá ako továrenské predvolený a je pripravený na nastavenie.",
        "unreachable": "Modul neodpovedal na ohraničené autorizačné kontroly.",
        "ambiguous": "Modul odpovedal, ale jeho stav sa nedal bezpečne klasifikovať.",
        "disable_completed": "Prerušená operácia vypnutia ochrany sa dokončila automaticky.",
        "inventory_mismatch": "Inventár uložených odtlačkov prstov nezodpovedá tomuto registrovanému modulu.",
        "credentials_required": "Modul komunikuje, ale neoveruje ho žiadna známa autorizačná štvorica.",
        "factory_with_templates": "Tento modul vyzerá ako továrenské predvolený a obsahuje uložené odtlačky prstov, ktoré vyžadujú kontrolu.",
        "factory_reconnect_required": "Registrovaný modul používa továrenskú autorizáciu a vyžaduje potvrdenie opätovného pripojenia.",
        "known_protected": "Registrovaná autorizačná štvorica RUBISE sa overila.",
        "unsupported": "Nainštalovaný firmvér nepodporuje tento postup zosúladenia.",
        "known_recoverable": "Uložený obnovovací údaj sa overil. Pred použitím tejto čítačky potvrďte obnovu."
      }
    },
    "companion": {
      "unassigned": "Nepriradené",
      "assignedUser": "Priradený používateľ RUBISE",
      "chooseUser": "Vyberte používateľa",
      "status": {
        "ready": "Pripravené",
        "notReady": "Nepripravené"
      },
      "actions": {
        "disarm": "Odstrážiť",
        "arm_home": "Zastrážiť doma",
        "arm_away": "Zastrážiť preč",
        "arm_night": "Zastrážiť na noc",
        "arm_vacation": "Zastrážiť na dovolenku",
        "arm_custom_bypass": "Zastrážiť s vlastným vyradením"
      },
      "profiles": {
        "personal": "Osobné",
        "notification_only": "Len upozornenia",
        "shared_alarm_interface": "Panel alarmu"
      },
      "capabilities": {
        "supported": "Podporované",
        "unsupported": "Nepodporované",
        "unknown": "Schopnosť neznáma"
      },
      "check": "Skontrolovať pripravenosť",
      "reason": "Pripravenosť: {{reason}}",
      "unassign": "Zrušiť priradenie zariadenia",
      "configure": "Nastaviť zabezpečenie",
      "usageProfile": "Profil použitia zariadenia",
      "actionOverrides": "Prepísania podľa akcií",
      "dialogTitle": "Bezpečné akcie — {{name}}",
      "policies": {
        "inherit": "Zdediť globálne pravidlo",
        "secure_device": "Bezpečné schválenie zariadenia",
        "secure_device_with_pin_fallback": "Bezpečné zariadenie so záložným PIN",
        "rubise_pin": "PIN RUBISE"
      },
      "secureApproval": "Bezpečné schválenie zariadenia",
      "title": "Osobné zariadenia Companion",
      "pinFallback": "Povoliť záložný PIN RUBISE",
      "defaultPolicy": "Predvolené pravidlo chránených akcií",
      "ready": "Bezpečné schválenie zariadenia je pripravené.",
      "userSummary": "Priradených zariadení Companion: {{count}}",
      "userSummary_one": "Priradené zariadenie Companion: {{count}}",
      "userSummary_few": "Priradené zariadenia Companion: {{count}}",
      "saved": "Zabezpečenie zariadenia Companion bolo uložené.",
      "notReady": "Bezpečné schválenie zariadenia nie je pripravené: {{reason}}.",
      "profileHelp": {
        "notification_only": "Prijíma iba upozornenia a nemôže schvaľovať chránené akcie.",
        "personal": "Zariadenie ovládané jedným priradeným používateľom. Vhodné na bezpečné schválenie zariadenia.",
        "shared_alarm_interface": "Zdieľané ovládanie alarmu. Môže prijímať upozornenia, ale nemôže vystupovať ako jeden používateľ pri bezpečnom schvaľovaní."
      },
      "empty": "Nie sú zaregistrované žiadne ciele upozornení aplikácie Companion. Najprv jeden vyhľadajte v Zariadeniach.",
      "sosUnchanged": "Potvrdenie a uzavretie SOS zachovávajú existujúci PIN RUBISE a pravidlá dôveryhodných zariadení; toto nastavenie nerozširuje oprávnenia SOS.",
      "securityWarning": "Priraďte iba osobné zariadenie ovládané týmto používateľom. Zdieľané tablety alarmu a zariadenia len na upozornenia nemôžu schvaľovať chránené akcie.",
      "pinFallbackHelp": "Vytvoriť existujúcu akciu s PIN, keď sa bezpečné schválenie nedá bezpečne ponúknuť. Nezhoda zabezpečenia ani opakovanie sa po ťuknutí na tlačidlo nikdy nevrátia na záložný postup.",
      "secureApprovalHelp": "Umožniť tomuto osobnému zariadeniu schváliť vhodnú akciu upozornenia po overení zariadenia. Udelenie je jednorazové, krátkodobé a viazané na toto zariadenie, používateľa, akciu a incident.",
      "description": "Priraďte dôveryhodné ciele upozornení aplikácie Companion používateľom RUBISE a vyberte, ako sa schvaľujú chránené akcie alarmu. Správa prístupových údajov je zdrojom pravdy pre tento bezpečnostný vzťah."
    },
    "errors": {
      "haReaderAddFailed": "Čítačku Home Assistant sa nepodarilo pridať.",
      "defaultsSaveFailed": "Predvolené hodnoty prístupových údajov sa nepodarilo uložiť.",
      "activityLoadFailed": "Aktivitu prístupových údajov sa nepodarilo načítať.",
      "readerPolicySaveFailed": "Pravidlá čítačky prístupových údajov sa nepodarilo uložiť.",
      "readerRestoreFailed": "Čítačku prístupových údajov sa nepodarilo obnoviť.",
      "enrollmentFailed": "Zápis prístupového údaja sa nepodarilo dokončiť.",
      "bindingSaveFailed": "Väzbu čítačky prístupových údajov sa nepodarilo uložiť.",
      "haDiscoveryFailed": "Vyhľadávanie čítačiek Home Assistant sa nepodarilo dokončiť.",
      "esphomeDiscoveryFailed": "Vyhľadávanie čítačiek ESPHome sa nepodarilo dokončiť.",
      "policyTestFailed": "Test pravidiel prístupového údaja sa nepodarilo dokončiť.",
      "bindingRemoveFailed": "Väzbu čítačky prístupových údajov sa nepodarilo odstrániť.",
      "activityCleanupFailed": "Vyčistenie aktivity prístupových údajov sa nepodarilo dokončiť.",
      "fingerprintPreviewFailed": "Náhľad ochrany odtlačkov prstov sa nepodarilo načítať.",
      "enrollmentStatusFailed": "Stav zápisu prístupového údaja sa nepodarilo obnoviť.",
      "fingerprintOperationFailed": "Operáciu ochrany odtlačkov prstov sa nepodarilo dokončiť.",
      "readerLifecycleFailed": "Zmenu životného cyklu čítačky prístupových údajov sa nepodarilo dokončiť.",
      "alarm_not_disarmed": "Pred spustením testu odstrážte alarm.",
      "test_busy": "Prebieha iný test alebo zápis. Skúste to znova, keď sa skončí."
    },
    "capability": {
      "untrusted": "Nedôveryhodné",
      "identity_only": "Len identifikovať",
      "authentication": "Overenie",
      "direct_action": "Priama akcia"
    },
    "actionTags": {
      "title": "Štítky, ktoré spúšťajú akcie",
      "count_one": "{{count}} štítok",
      "count_few": "{{count}} štítky",
      "count_many": "{{count}} štítka",
      "count": "{{count}} štítkov",
      "edit": "Upraviť v Receptoch",
      "purpose": "Na čo slúži?",
      "person": "Ukázať, kto to je",
      "personHelp": "Štítok, karta alebo prst, ktorý zastražuje a odstražuje v mene tejto osoby.",
      "actions": "Spúšťať akcie",
      "actionsHelp": "Nálepka alebo kód, ktorý zhasne svetlá, zastráži na noc a ďalšie. Nastavíte ho v Receptoch.",
      "homeAssistantTitle": "Štítky Home Assistanta",
      "homeAssistantHelp": "RUBISE pre ne nemá žiadne nastavenia. Home Assistant ich už možno používa v automatizácii.",
      "giveActions": "Priradiť akcie",
      "makePersonal": "Zmeniť na osobný",
      "open": "Zobraziť tento štítok",
      "loadFailed": "Štítky Home Assistanta sa nepodarilo načítať.",
      "labelFailed": "Štítok na tlač sa nepodarilo otvoriť."
    }
  },
  "mqttReliability": {
    "queueDepth": "Správy vo fronte",
    "overflow": "Zahodené správy",
    "expired": "Vypršané príkazy",
    "duplicates": "Duplicitné príkazy",
    "retainedState": "Uložený stav brokera",
    "retainedPolicy": "Uložené hodnoty brokera",
    "ignore": "Ignorovať uložené hodnoty",
    "cleanup": "Čaká čistenie topicov",
    "state_only": "Zobraziť len uložený stav",
    "trigger": "Povoliť, aby uložené hodnoty spúšťali akcie"
  },
  "cameras": {
    "previewOff": "Automatický náhľad vypnutý",
    "genericMediaOnly": "Generic Camera publikuje video, nie udalosti detekcie. Stav kamery „idle“ neznamená pohyb ani osobu. Pridajte zdroj detekcie od výrobcu alebo ONVIF, alebo nižšie vyberte existujúcu entitu HA.",
    "availableDetectionSources": "Zdroje detekcie Home Assistant",
    "chooseDetectionSource": "Vyberte zdroj detekcie",
    "sameDevice": "To isté zariadenie",
    "sameDeviceSources": "nenamapované zdroje na tomto zariadení HA",
    "noPublishedSources": "Home Assistant nepublikoval žiadne entity detekcie. Samotný obraz z kamery nemôže poskytnúť detekciu osoby.",
    "catalogSafety": "Nové zdroje začínajú iba ako diagnostika. Pred použitím pre alarm vyberte presný zdroj osoby a zónu alarmu.",
    "refreshPartial": "Zmena mohla byť uložená, ale stav kamery sa nepodarilo obnoviť. Pred ďalším pokusom obnovte stránku.",
    "snapshotSourceFailed": "Home Assistant nedokázal získať snímok. Skontrolujte URL statického obrázka alebo zdroj streamu kamery v Home Assistant.",
    "snapshotNotSupported": "Táto kamera nemá funkčný zdroj snímkov. Nastavte poskytovateľa statických obrázkov v Home Assistant alebo použite snímky ONVIF.",
    "attention": "Vyžadujú pozornosť",
    "available": "Dostupné",
    "unavailable": "Nedostupné",
    "configure": "Nastaviť",
    "save": "Uložiť",
    "close": "Zavrieť",
    "onvif": {
      "password": "Heslo",
      "up": "Sklopiť nahor",
      "zoom_in": "Priblížiť",
      "username": "Používateľské meno",
      "left": "Natočiť doľava",
      "zoom_out": "Oddialiť",
      "right": "Natočiť doprava",
      "down": "Sklopiť nadol",
      "port": "Port ONVIF",
      "add": "Pridať kameru",
      "topics": "topicy udalostí",
      "ptzAvailable": "PTZ dostupné",
      "profiles": "mediálne profily",
      "test": "Otestovať pripojenie",
      "select": "Použiť túto kameru",
      "ptzUnavailable": "Bez schopnosti PTZ",
      "probeReady": "Pripojenie overené",
      "relink": "Znova prepojiť kameru ONVIF",
      "discover": "Vyhľadať lokálne kamery",
      "title": "Pridať priamu kameru ONVIF",
      "host": "IP adresa lokálnej kamery",
      "name": "Zobrazovaný názov (voliteľné)",
      "ptzControls": "Natáčanie, sklápanie a priblíženie kamery",
      "safeDefaults": "Topicy udalostí začínajú iba ako diagnostika. Po zápise výslovne vyberte vstup alarmu.",
      "clockProblem": "Hodiny kamery idú nesprávne alebo sa nedajú prečítať, preto RUBISE jej detekcie ignoruje. Nastavte v kamere dátum a čas a potom overte živú detekciu.",
      "haTransportGuidance": "V Home Assistant otvorte Nastavenia > Zariadenia a služby > ONVIF > Konfigurovať. Pre Tapo C200 najprv vyskúšajte prenos RTSP UDP; UDP multicast doručil udalosti Person aj v jednom teste, kým TCP/HTTP nie. Prenos RTSP riadi video, preto pred použitím pre alarm overte živú udalosť Person pre každú kameru."
    },
    "enable": "Zapnúť",
    "disable": "Vypnúť",
    "exclude": "Vylúčiť",
    "restore": "Obnoviť",
    "forget": "Zabudnúť",
    "reconcile": "Obnoviť schopnosti",
    "lifecycle": {
      "managed": "Spravované",
      "disabled": "Vypnuté",
      "excluded": "Vylúčené"
    },
    "zone": "Zóna",
    "destination": {
      "diagnostics": "Len diagnostika",
      "ignore": "Ignorovať",
      "alert_only": "Len upozornenia",
      "alarm_sensor": "Senzor alarmu"
    },
    "type": {
      "motion": "Pohyb",
      "occupancy": "Obsadenosť",
      "sound": "Zvuk",
      "tamper": "Sabotáž",
      "custom": "Vlastné",
      "pet": "Zviera",
      "person": "Osoba",
      "vehicle": "Vozidlo",
      "package": "Balík",
      "doorbell": "Zvonček",
      "intrusion": "Narušenie",
      "crying": "Plač dieťaťa",
      "glass_break": "Rozbitie skla",
      "scene_change": "Zmena scény",
      "line_crossing": "Prekročenie čiary",
      "health_problem": "Problém kamery"
    },
    "title": "Kamery",
    "stopTest": "Zastaviť test",
    "alertOnly": "Len upozornenia",
    "working": "Pracuje sa...",
    "openCamera": "Otvoriť kameru",
    "name": "Názov kamery",
    "destinationLabel": "Použitie v RUBISE",
    "add": "Spravovať kameru",
    "takeSnapshot": "Vytvoriť snímok",
    "alarmSensors": "Senzory kamier",
    "lastDetection": "Posledná detekcia",
    "detectionType": "Typ detekcie",
    "managed": "Spravované kamery",
    "candidates": "Kamery Home Assistant",
    "test": "Testovať detekcie",
    "group": {
      "home_assistant": "Kamery Home Assistant",
      "onvif": "Priame kamery ONVIF",
      "manual": "Všeobecné / ručné kamery",
      "unavailable": "Nedostupné / vyžadujú opravu"
    },
    "discover": "Vyhľadať kamery",
    "noMedia": "Žiadna entita kamery",
    "detectionSource": "Entita detekcie",
    "snapshotLoading": "Načítava sa snímok",
    "addManual": "Pridať zdroj kamery",
    "sourceEventType": "Typ udalosti zdroja",
    "onvifTopic": "Topic udalosti ONVIF",
    "keepZone": "Ponechať aktuálnu zónu",
    "detections": "Kanály detekcie",
    "mapTopic": "Pridať ako diagnostiku",
    "testObserved": "Pozorované detekcie",
    "addDetection": "Pridať zdroj detekcie",
    "unknownTopics": "Nenamapované topicy ONVIF",
    "snapshotAlt": "Snímok na nastavenie kamery",
    "saved": "Nastavenia kamery boli uložené.",
    "identity": "Stabilná identita zdroja",
    "empty": "Zatiaľ nie sú spravované žiadne kamery.",
    "cameraEntity": "Entita kamery Home Assistant (voliteľné)",
    "errors": {
      "onvif_ptz_busy": "Prebieha iný pohyb PTZ.",
      "onvif_credentials_invalid": "Zadajte používateľské meno a heslo kamery.",
      "onvif_endpoint_invalid": "Zadajte platného lokálneho hostiteľa a port ONVIF.",
      "onvif_connect_timeout": "Kamera ONVIF neodpovedala včas.",
      "onvif_ptz_failed": "Príkaz PTZ zlyhal. Detekcia nie je ovplyvnená.",
      "onvif_endpoint_already_managed": "Tento koncový bod ONVIF už spravuje RUBISE.",
      "sensor_binding_conflict": "Táto entita je už viazaná na iný spravovaný senzor.",
      "camera_zone_required": "Pred použitím tejto detekcie pre alarm vyberte zónu.",
      "camera_test_already_active": "Test detekcie kamery už beží. Najprv ho zastavte.",
      "onvif_discovery_failed": "Vyhľadávanie ONVIF zlyhalo; zadajte adresu kamery ručne.",
      "camera_detection_entity_missing": "Entita detekcie momentálne nie je v Home Assistant dostupná.",
      "onvif_probe_busy": "Beží príliš veľa testov pripojenia kamier. Skúste to o chvíľu znova.",
      "onvif_ptz_unsupported": "Tento profil kamery nepodporuje bezpečný nepretržitý pohyb PTZ.",
      "camera_detection_source_conflict": "Tento zdroj detekcie je už priradený inému kanálu kamery.",
      "camera_save_failed": "Konfiguráciu kamery sa nepodarilo uložiť. Nepoužili sa žiadne zmeny.",
      "onvif_discovery_unavailable": "Lokálne vyhľadávanie ONVIF nie je dostupné; zadajte adresu kamery ručne.",
      "onvif_connect_failed": "K kamere ONVIF sa nepodarilo pripojiť. Skontrolujte jej adresu a prihlasovacie údaje.",
      "camera_event_type_required": "Pred použitím tejto udalosti pre upozornenia alebo alarmy zadajte presný typ udalosti zdroja.",
      "onvif_already_in_home_assistant": "Táto kamera ONVIF je už nastavená v Home Assistant. Použite namiesto toho jej entity HA.",
      "onvif_dependency_unavailable": "Voliteľnú knižnicu ONVIF sa nepodarilo nainštalovať. Detekcie kamier Home Assistant nie sú ovplyvnené.",
      "onvif_ptz_stop_failed": "Príkaz na zastavenie PTZ zlyhal. Skontrolujte polohu kamery; časový limit na strane zariadenia by mal pohyb zastaviť."
    },
    "onvifItem": "Položka udalosti ONVIF (presný vstup, napr. ishuman)",
    "snapshotPrivacy": "Tento náhľad na nastavenie RUBISE neukladá.",
    "error": "Operáciu kamery sa nepodarilo dokončiť.",
    "snapshotUnavailable": "Home Assistant pre túto kameru neposkytuje proxy snímkov.",
    "forgetConfirm": "Zabudnúť túto kameru a všetky uložené prihlasovacie údaje priameho ONVIF?",
    "snapshotFailed": "Požiadavka na snímok zlyhala; detekcia kamery nie je ovplyvnená.",
    "noDetections": "Nie sú nastavené žiadne zdroje detekcie. Pridajte podporovanú entitu Home Assistant.",
    "discoveryUnavailable": "Vyhľadávanie kamier nie je dostupné. Spravované detekcie kamier zostávajú aktívne.",
    "intro": "Používajte detekcie kamier ako senzory alarmu a upozornenia. Živé video rieši Home Assistant.",
    "manualMediaNote": "Zdroje len s videom neposkytujú detekcie. Pre použitie v alarme prepojte binary sensor alebo entitu udalosti.",
    "monitor": "Monitor",
    "manage": "Spravovať",
    "previous": "Predchádzajúci",
    "next": "Ďalší",
    "seconds": "sekúnd",
    "off": "Vypnuté",
    "detectedAt": "Zistené",
    "capturedAt": "Zachytené",
    "refreshPreview": "Obnoviť snímok",
    "noPreview": "Zatiaľ bez náhľadu",
    "captureFailed": "Zachytenie zlyhalo",
    "eventStills": "Snímky detekcií",
    "captureInterval": "Automatický náhľad",
    "noEventStills": "Žiadne snímky detekcií",
    "captureQueued": "Zachytenie snímku zaradené do fronty.",
    "eventStillAlt": "Snímok detekcie kamery",
    "captureOnDetection": "Zachytiť snímok pri tejto detekcii",
    "actionsMore": "Ďalšie akcie",
    "overview": "Prehľad",
    "diagnostics": "Diagnostika",
    "useForAlerts": "Upozornenia senzorov",
    "useForAlarm": "Spustenie alarmu",
    "observedLive": "Pozorovaná živá aktivita",
    "inferredType": "Typ odvodený z názvu",
    "advertisedOnly": "Dostupné, zatiaľ nepozorované",
    "addOrRepairSource": "Pridať alebo opraviť zdroj detekcie",
    "advancedSource": "Podrobnosti zdroja a ručné mapovanie",
    "neverObserved": "Zatiaľ nezaznamenaná žiadna aktivita detekcie",
    "motionWarning": "Všeobecný pohyb môžu spustiť hmyz, domáce zvieratá alebo citlivosť kamery. Pred použitím pre alarm overte skutočné udalosti.",
    "access": "Mobilný prístup",
    "mobileControls": "Ovládanie kamery v mobile",
    "mobileAccess": "Kto môže túto kameru zobraziť",
    "mobileAccessModes": {
      "admin_only": "Iba správcovia",
      "all": "Všetky mobilné profily",
      "restricted": "Iba vybraní používatelia"
    },
    "mobileAccessAllow": "Povolení používatelia",
    "mobileAccessMode": "Pravidlo zobrazovania",
    "mobileAccessDeny": "Vylúčení používatelia",
    "addCatalogDetection": "Pridať z katalógu",
    "addManualDetection": "Pridať ručne"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Úložisko {used}; obnova {recovery}; voľné {free}",
      "capacityForecast": "Rast žurnálu {daily}/deň; rezerva vystačí na {days} dní (bez uvoľňovania)",
      "capacityWarning": "Úložisko môže dosiahnuť rezervu žurnálu do 7 dní.",
      "pendingMutations": "Čaká {count}; odhadovaná veľkosť {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Export vyhovuje limitom importéra.",
      "importWarning": "Export je blízko limitov importéra alebo mimo nich, alebo kompatibilita nie je známa.",
      "importNearLimit": "Export vyhovuje, ale je blízko limitu veľkosti importéra.",
      "importIncompatible": "Export nespĺňa súčasné limity ani schému importéra.",
      "importUnknown": "Kompatibilita exportu nie je známa, pretože limit HTTP nie je dostupný."
    }
  }
};
