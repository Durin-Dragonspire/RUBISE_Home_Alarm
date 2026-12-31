export default {
  "meta": {
    "id": "hu",
    "label": "Hungarian",
    "nativeLabel": "Magyar",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "A RUBISE Home Alarm panel betöltése sikertelen."
    },
    "tabs": {
      "overview": "Áttekintés",
      "users": "Felhasználók",
      "modes": "Módok",
      "zones": "Zónák",
      "sensors": "Érzékelők",
      "rfBridge": "RF Bridge",
      "devices": "Eszközök",
      "recipes": "Receptek",
      "esphomeManager": "ESPHome-kezelő",
      "notifications": "Értesítések",
      "sensorAlerts": "Érzékelőjelzések",
      "system": "Rendszer",
      "mqttManager": "MQTT-kezelő",
      "help": {
        "overview": "A riasztó jelenlegi állapota és a beállítások összegzése.",
        "users": "PIN-kódok, szerepkörök és hitelesítők.",
        "modes": "Az élesítési módok viselkedése.",
        "zones": "Érzékelőcsoportok és területek.",
        "sensors": "Kezelt riasztóérzékelők.",
        "sensorAlerts": "Érzékelőnkénti jelzési szabályok.",
        "notifications": "Értesítési eszközök, csoportok és szabályok.",
        "recipes": "Riasztás által kiváltott műveletek és ütemezések.",
        "devices": "Home Assistant entitások felderítése.",
        "mqttManager": "MQTT-híd és felderítés.",
        "rfBridge": "Integrált RF-érzékelők párosítása és diagnosztikája.",
        "esphomeManager": "ESPHome-eszközök és YAML-készítő.",
        "system": "Globális beállítások.",
        "alarmCard": "Az irányítópult riasztókártyájának és a beállítássegédnek testreszabása.",
        "sos": "Néma kényszer, pánikforrások és vészhelyzeti események."
      },
      "alarmCard": "Riasztókártya",
      "sos": "SOS / Kényszer"
    },
    "common": {
      "actions": "Műveletek",
      "add": "Hozzáadás",
      "adding": "Hozzáadás...",
      "advancedMode": "Speciális mód",
      "alarm": "Riasztó",
      "all": "Mind",
      "apply": "Alkalmaz",
      "available": "elérhető",
      "bindings": "kötés(ek)",
      "cancel": "Mégse",
      "close": "Bezárás",
      "change": "Módosítás",
      "clear": "Törlés",
      "confirm": "Megerősítés",
      "conflict": "A beállítások máshol módosultak. Mentés előtt frissítsen és tekintse át őket.",
      "continue": "Folytatás",
      "copy": "Másolás",
      "copied": "másolva",
      "delete": "Törlés",
      "disable": "Letiltás",
      "diagnostics": "Diagnosztika",
      "disabled": "letiltva",
      "duplicate": "Kettőzés",
      "edit": "Szerkesztés",
      "enable": "Engedélyezés",
      "enabled": "engedélyezve",
      "error": "Hiba",
      "export": "Exportálás",
      "import": "Importálás",
      "inactive": "Inaktív",
      "active": "Aktív",
      "id": "Azonosító",
      "language": "Nyelv",
      "loading": "Betöltés",
      "managed": "Kezelt",
      "no": "Nem",
      "never": "soha",
      "none": "Nincs",
      "refresh": "Frissítés",
      "reload": "Újratöltés",
      "remove": "Eltávolítás",
      "replace": "Csere",
      "retry": "Újra",
      "reset": "Visszaállítás",
      "resetStats": "Statisztika törlése",
      "save": "Mentés",
      "saved": "Mentve",
      "saving": "Mentés...",
      "search": "Keresés",
      "settings": "Beállítások",
      "showAll": "Mind megjelenítése ({{count}})",
      "showAll_one": "Mind megjelenítése ({{count}})",
      "showLess": "Kevesebb megjelenítése",
      "unavailable": "nem elérhető",
      "unknown": "Ismeretlen",
      "unsaved": "Nincs mentve",
      "validate": "Ellenőrzés",
      "yes": "Igen",
      "states": {
        "disarmed": "Hatástalanítva",
        "armed_home": "Élesítve otthon",
        "armed_away": "Élesítve távol",
        "armed_night": "Élesítve éjszaka",
        "armed_vacation": "Élesítve szabadság",
        "armed_custom_bypass": "Élesítve egyéni kihagyással",
        "arming_home": "Élesítés folyamatban (otthon)",
        "arming_away": "Élesítés folyamatban (távol)",
        "arming": "Élesítés folyamatban",
        "pending": "Függőben",
        "triggered": "Riasztás",
        "sos_triggered": "SOS / Kényszer riasztás",
        "sos_cleared": "SOS / Kényszer lezárva"
      },
      "print": "Nyomtatás",
      "deleteConfirm": "Törli: {{name}}?",
      "help": "Súgó",
      "enabledLabel": "Engedélyezve",
      "disabledLabel": "Letiltva",
      "typeToConfirm": "A megerősítéshez írja be a kifejezést",
      "ok": "OK",
      "hide": "Elrejtés"
    },
    "errors": {
      "unexpected": "Váratlan hiba történt",
      "loadConfig": "A konfiguráció betöltése sikertelen",
      "panelSectionFailed": "A panel szakaszának betöltése sikertelen",
      "saveFailed": "A mentés sikertelen",
      "adminPinRequired": "Ehhez a módosításhoz rendszergazdai PIN szükséges",
      "reloadFailed": "Az újratöltés sikertelen",
      "actionFailed": "A művelet sikertelen",
      "sectionFailedToLoad": "A panel szakaszának betöltése sikertelen",
      "sectionFailedToRender": "A panel szakaszának megjelenítése sikertelen",
      "configReloadFailed": "A konfiguráció újratöltése sikertelen",
      "retry": "Újra",
      "reloadPanel": "Panel újratöltése",
      "resumeRecovered": "A panel a böngésző folytatása után helyreállt",
      "activeTabUnavailable": "Az aktív szakasz már nem érhető el",
      "adminPinTitle": "Megerősítés rendszergazdai PIN-nel",
      "admin_pin_required": "Ehhez a módosításhoz rendszergazdai PIN szükséges",
      "transitionRecovered": {
        "title": "A riasztási átmenet helyreállt",
        "message": "Az előző élesítési művelet nem fejeződött be, és a riasztó Hatástalanítva állapotba tért vissza."
      },
      "adminPinNotEntered": "Nincs mentve. Ehhez a módosításhoz rendszergazdai PIN-kód kell.",
      "adminPinWrong": "Nincs mentve. Ez a rendszergazdai PIN-kód hibás.",
      "door_side_unknown": "A RUBISE nem hallotta tisztán az ajtót. Nyissa ki vagy csukja be egyszer, majd válaszoljon újra.",
      "integrated_rf_bridge_disabled": "Az RF Bridge ki van kapcsolva. Kapcsolja be az RF Bridge beállításaiban.",
      "notifications_disabled": "Az értesítések ki vannak kapcsolva. Kapcsolja be őket az Értesítésekben.",
      "notification_device_disabled": "Ez az eszköz még nem kap RUBISE-riasztásokat. Először engedélyezze.",
      "no_enabled_notification_targets": "Még egyetlen eszköz sincs engedélyezve az értesítésekhez.",
      "pin_already_in_use": "Ez a PIN-kód már használatban van. Válasszon másikat.",
      "invalid_pin_format": "A PIN-kód 4–10 számjegyből áll."
    },
    "overview": {
      "currentState": "Jelenlegi állapot",
      "armDisarm": "Élesítés / Hatástalanítás",
      "dashboards": "Irányítópult",
      "enterPin": "Adja meg a PIN-kódot",
      "pinRequired": "PIN szükséges",
      "submit": "Küldés",
      "cancelAction": "Mégse",
      "noActiveZones": "Nincs aktív zóna",
      "sensorsOnline": "Online érzékelők",
      "zonesCovered": "Lefedett zónák",
      "recentActivity": "Legutóbbi tevékenység",
      "cards": {
        "notificationTargets": "Értesítési célok",
        "sensorSummary": "Érzékelők összegzése",
        "systemSetup": "Rendszerbeállítás",
        "automationSummary": "Automatizálások összegzése",
        "companionTargets": "Companion értesítési célok",
        "cameras": "Kezelt kamerák"
      },
      "metrics": {
        "enabled": "Engedélyezve",
        "available": "Elérhető",
        "unavailable": "Nem elérhető",
        "total": "Összesen",
        "managed": "Kezelt",
        "known": "Ismert",
        "alerts": "Jelzések",
        "armModes": "Élesítési módok",
        "visibleZones": "Látható zónák",
        "admins": "Rendszergazdák",
        "otherUsers": "További felhasználók",
        "alarmActions": "Riasztási műveletek",
        "inputAdapters": "Bemeneti adapterek",
        "schedules": "Ütemezések",
        "targets": "Célok",
        "alertRules": "Jelzésszabályok",
        "users": "Felhasználók",
        "reactions": "Reakciók",
        "actionSchedules": "Műveletütemezések",
        "vacationSchedules": "Szabadságütemezések",
        "alarmSchedules": "Riasztóütemezések",
        "paired": "Párosítva",
        "warnings": "Figyelmeztetések",
        "bursts": "Csomók",
        "runtime": "Futás",
        "devices": "Eszközök",
        "panels": "Panelek"
      },
      "status": {
        "allTargetsReachable": "Minden engedélyezett cél elérhető",
        "noEnabledTargets": "Nincs engedélyezett értesítési cél",
        "noActiveSensorAlerts": "Nincs aktív érzékelőjelzés",
        "historyPanelEnabled": "Az Előzmények panel engedélyezve van",
        "historyPanelDisabled": "Az Előzmények panel le van tiltva",
        "noAutomationRecipes": "Nincs beállított automatizálási recept",
        "moreUnavailable": "{{count}} további nem elérhető",
        "moreUnavailable_one": "{{count}} további nem elérhető",
        "armModesEnabled": "{{count}} élesítési mód engedélyezve",
        "armModesEnabled_one": "{{count}} élesítési mód engedélyezve",
        "usersGuests": "{{users}} felhasználó, {{guests}} vendég",
        "reactionsSchedules": "{{reactions}} reakció, {{schedules}} ütemezés",
        "targetsCount": "{{count}} cél",
        "targetsCount_one": "{{count}} cél",
        "knownSensorsCount": "{{count}} ismert érzékelő",
        "knownSensorsCount_one": "{{count}} ismert érzékelő",
        "sensorAlertsCount": "{{count}} érzékelőjelzés",
        "sensorAlertsCount_one": "{{count}} érzékelőjelzés",
        "actionTargetsCount": "{{count}} műveletcél",
        "actionTargetsCount_one": "{{count}} műveletcél"
      },
      "hero": {
        "title": "Jelenlegi riasztási állapot",
        "description": "Az Áttekintés állapot- és navigációs irányítópult. Az élesítéshez és hatástalanításhoz használja az Okos riasztókártyát.",
        "ready": "Kész",
        "protected": "Védett",
        "pending": "Élesítés vagy várakozás",
        "triggered": "Riasztás aktív",
        "triggeredBy": "Kiváltotta: {{sensor}}",
        "exitDelay": "Kilépési késleltetés: {{seconds}} mp",
        "entryDelay": "Belépési késleltetés: {{seconds}} mp",
        "waiting": "Frissítésre vár",
        "lastActivity": "Utolsó tevékenység: {{sensor}} · {{time}}",
        "noActivity": "Nincs legutóbbi érzékelőtevékenység"
      },
      "actions": {
        "openAlarmCard": "Riasztókártya megnyitása",
        "openHistory": "Előzmények megnyitása",
        "enableHistory": "Előzmények engedélyezése",
        "openNotifications": "Értesítések megnyitása",
        "openSensors": "Érzékelők megnyitása",
        "openSensorAlerts": "Érzékelőjelzések megnyitása",
        "openSystem": "Rendszer megnyitása",
        "openUsers": "Felhasználók megnyitása",
        "openRecipes": "Receptek megnyitása",
        "openRfBridge": "RF Bridge megnyitása",
        "openEspHome": "ESPHome-kezelő megnyitása"
      },
      "tones": {
        "ok": "OK",
        "info": "Infó",
        "warn": "Figyelmet igényel",
        "critical": "Kritikus",
        "neutral": "Állapot"
      },
      "health": {
        "title": "Rendszerállapot",
        "description": "Kompakt állapotkártyák a RUBISE Home Alarm fő alrendszereihez.",
        "notifications": {
          "title": "Értesítési célok",
          "ok": "Minden engedélyezett cél elérhető",
          "unavailable": "{{count}} cél nem elérhető",
          "unavailable_one": "{{count}} cél nem elérhető",
          "disabled": "Az értesítések le vannak tiltva"
        },
        "sensors": {
          "title": "Érzékelők összegzése",
          "ok": "Nincs jelentett aktív érzékelő",
          "active": "{{count}} aktív érzékelő",
          "active_one": "{{count}} aktív érzékelő"
        },
        "system": {
          "title": "Rendszerbeállítás",
          "ok": "Az alapbeállítás késznek tűnik",
          "historyOff": "Az Előzmények panel le van tiltva"
        },
        "automation": {
          "title": "Automatizálások összegzése",
          "summary": "{{reactions}} reakció · {{schedules}} ütemezés",
          "invalid": "{{count}} érvénytelen ütemezés",
          "invalid_one": "{{count}} érvénytelen ütemezés"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "A futtatás aktív",
          "enabled": "Engedélyezve, tevékenységre vár",
          "disabled": "Az integrált RF Bridge le van tiltva"
        },
        "esphome": {
          "title": "ESPHome-kezelő",
          "summary": "{{count}} kezelt eszköz",
          "summary_one": "{{count}} kezelt eszköz",
          "empty": "Nincs kezelt eszköz"
        }
      },
      "attention": {
        "title": "Figyelmet igényel",
        "description": "Teendők egyértelmű okkal és hatással.",
        "notificationsDisabled": {
          "title": "Az értesítések le vannak tiltva",
          "description": "A RUBISE úgy van beállítva, hogy nem küld értesítéseket.",
          "reason": "A globális Értesítések kapcsoló ki van kapcsolva.",
          "impact": "A riasztási, SOS- és érzékelőjelzési események továbbra is rögzíthetők, de a beállított célokon keresztül senki sem kap értesítést."
        },
        "noNotificationTargets": {
          "title": "Nincs beállított értesítési cél",
          "description": "Nincs célhely a jelzések kézbesítéséhez.",
          "reason": "Nincs beállítva mobilalkalmazás, notify szolgáltatás vagy egyéni eseménycél.",
          "impact": "Még ha az értesítések engedélyezve is vannak, a RUBISE-nak nincs hová küldenie a riasztási vagy érzékelőjelzési üzeneteket."
        },
        "notificationUnavailable": {
          "title": "{{count}} értesítési cél nem elérhető",
          "title_one": "{{count}} értesítési cél nem elérhető",
          "description": "Egy vagy több engedélyezett értesítési cél jelenleg nem érhető el.",
          "reason": "{{count}} engedélyezett cél nem elérhetőnek jelez, vagy hiányzik az elérhetőségi adata.",
          "reason_one": "{{count}} engedélyezett cél nem elérhetőnek jelez, vagy hiányzik az elérhetőségi adata.",
          "impact": "A fontos riasztási vagy érzékelőjelzési értesítések nem biztos, hogy minden kívánt eszközhöz vagy szolgáltatáshoz eljutnak."
        },
        "noManagedSensors": {
          "title": "Nincs kezelt riasztóérzékelő",
          "description": "A riasztónak nincs értékelhető kezelt érzékelőállománya.",
          "reason": "Nincs beállított RUBISE által kezelt érzékelő.",
          "impact": "A zónák és a riasztási módok nem tudják védeni az otthont, amíg nem ad hozzá és nem rendel hozzá érzékelőket."
        },
        "activeSensors": {
          "title": "{{count}} aktív érzékelő",
          "title_one": "{{count}} aktív érzékelő",
          "description": "Az érzékelők aktívak, miközben a riasztó állapota relevánssá teszi őket.",
          "reason": "A riasztó élesítve van, élesítés alatt áll, függőben van vagy riasztott, és {{count}} érzékelő aktív.",
          "reason_one": "A riasztó élesítve van, élesítés alatt áll, függőben van vagy riasztott, és {{count}} érzékelő aktív.",
          "impact": "A nyitott vagy aktív érzékelők hatással lehetnek az élesíthetőségre, a belépési/kilépési késleltetésre vagy a riasztás aktuális környezetére."
        },
        "sensorAlertsDisabled": {
          "title": "Az Érzékelőjelzések be vannak állítva, de le vannak tiltva",
          "description": "A néma jelenlétjelzések be vannak állítva, de nem fognak megszólalni.",
          "reason": "{{count}} Érzékelőjelzés-szabály létezik, miközben az Érzékelőjelzések funkció le van tiltva.",
          "reason_one": "{{count}} Érzékelőjelzés-szabály létezik, miközben az Érzékelőjelzések funkció le van tiltva.",
          "impact": "A fő riasztó nem változik, de ezek a csak értesítést adó szabályok nem értesítenek, amikor a megfelelő érzékelők vagy zónák aktívvá válnak."
        },
        "historyDisabled": {
          "title": "Az Előzmények panel le van tiltva",
          "description": "A részletes natív Előzmények panel nincs regisztrálva.",
          "reason": "A Riasztási előzmények panel beállítása ki van kapcsolva.",
          "impact": "Az Áttekintés továbbra is mutathat rövid összegzést a legutóbbi tevékenységről, de a részletes idővonalak, az újrajátszás, a hőtérképek és az exportok nem érhetők el az oldalsávról."
        },
        "noAdmins": {
          "title": "Nincs beállított rendszergazda felhasználó",
          "description": "Jelenleg egyetlen RUBISE-felhasználó sem rendelkezik rendszergazdai szerepkörrel.",
          "reason": "A Felhasználók listájában nulla rendszergazdai szerepkörű felhasználó van.",
          "impact": "A kezelési és helyreállítási folyamatok nehezen követhetővé válhatnak, mert a rendszergazdai műveletekhez rendszergazdai fiók kell."
        },
        "invalidSchedules": {
          "title": "{{count}} érvénytelen ütemezés",
          "title_one": "{{count}} érvénytelen ütemezés",
          "description": "Néhány Receptek-ütemezést nem sikerült regisztrálni az ütemezőben.",
          "reason": "{{count}} ütemezés időpontja, napja, művelete vagy biztonsági beállítása érvénytelen.",
          "reason_one": "{{count}} ütemezés időpontja, napja, művelete vagy biztonsági beállítása érvénytelen.",
          "impact": "Ezek az ütemezések nem futnak, amíg a konfigurációjukat ki nem javítják."
        },
        "noNextRun": {
          "title": "{{count}} ütemezésnek nincs következő futása",
          "title_one": "{{count}} ütemezésnek nincs következő futása",
          "description": "Néhány engedélyezett ütemezés a tervek szerint nem fog újra lefutni.",
          "reason": "{{count}} ütemezés engedélyezett, de nincs jövőbeli futási ideje.",
          "reason_one": "{{count}} ütemezés engedélyezett, de nincs jövőbeli futási ideje.",
          "impact": "Lehet, hogy az ütemezés szándékosan van hatókörön kívül, vagy módosítani kell a napjait, időpontját, műveleteit vagy módkorlátait."
        },
        "rfBridgeDisabled": {
          "title": "Az RF Bridge le van tiltva, miközben párosított érzékelők vannak",
          "description": "Vannak párosított RF-érzékelők, de az integrált RF Bridge futtatása ki van kapcsolva.",
          "reason": "Az RF Bridge-ben párosított érzékelők vannak tárolva, miközben az integrált RF-bevitel le van tiltva.",
          "impact": "A tárolt RF-érzékelődefiníciók megmaradnak, de az élő RF-tevékenységet az integrált híd nem dolgozza fel."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge figyelmeztetés",
          "title_one": "{{count}} RF Bridge figyelmeztetés",
          "description": "Az RF Bridge diagnosztikája áttekintést igénylő figyelmeztetéscsoportokat talált.",
          "reason": "Jelenleg {{count}} RF Bridge figyelmeztetéscsoport van jelezve.",
          "reason_one": "Jelenleg {{count}} RF Bridge figyelmeztetéscsoport van jelezve.",
          "impact": "Egyes RF-érzékelőknél leképezési, felismerési, elnyomási vagy kiválthatósági problémák lehetnek."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome figyelmeztetés",
          "title_one": "{{count}} ESPHome figyelmeztetés",
          "description": "Az ESPHome-kezelő generált vagy eszközszintű figyelmeztetéseket jelez.",
          "reason": "Jelenleg {{count}} ESPHome figyelmeztetés van jelezve.",
          "reason_one": "Jelenleg {{count}} ESPHome figyelmeztetés van jelezve.",
          "impact": "A generált panelek vagy kezelt modulok még működhetnek, de használat előtt érdemes átnézni a konfigurációjukat."
        },
        "labels": {
          "reason": "Ok:",
          "impact": "Miért fontos:"
        },
        "dismiss": "Elvetés",
        "dismissAria": "Elvetés: {{title}}",
        "showDismissed": "Elvetettek megjelenítése ({{count}})",
        "showDismissed_one": "Elvetettek megjelenítése ({{count}})",
        "dismissedDescription": "A jelenlegi közlemények el vannak vetve. Visszatérnek, ha a kapcsolódó állapot megváltozik.",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}” senkit sem értesít",
          "description": "Ez az értesítés be van kapcsolva, de egyik csoportjának sincs engedélyezett telefonja vagy célja.",
          "reason": "A szabály minden csoportja üres, vagy az eszközei le vannak tiltva, illetve nincsenek rendszergazdához rendelve.",
          "impact": "Ilyenkor a RUBISE rögzíti az esetet, de senki sem kap értesítést. Adjon hozzá eszközt a csoporthoz, vagy válasszon másik csoportot."
        }
      },
      "registry": {
        "description": "Az aktuális működési állapot a közös háttérellenőrzések alapján. Az egészséges, opcionális rendszerek kompakt módon jelennek meg.",
        "openConfiguration": "Konfiguráció áttekintése",
        "healthySystems": "Egészséges rendszerek ({{count}})",
        "healthySystems_one": "Egészséges rendszerek ({{count}})",
        "loading": "A rendszerállapot betöltése folyamatban van.",
        "states": {
          "healthy": "OK",
          "informational": "Infó",
          "degraded": "Figyelmet igényel",
          "critical": "Kritikus",
          "unknown": "Ismeretlen",
          "disabled": "Letiltva",
          "not_configured": "Nincs beállítva"
        },
        "categories": {
          "core_protection": "Alapvédelem",
          "communications": "Kommunikáció",
          "automation": "Automatizálás",
          "integrity": "Integritás és karbantartás"
        },
        "providers": {
          "alarm_runtime": "Riasztó futása",
          "protection_coverage": "Védelmi lefedettség",
          "sensors": "Érzékelők",
          "credentials_access": "Hitelesítők és hozzáférés",
          "notifications": "Értesítések kézbesítése",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Receptek és ütemezések",
          "sensor_alerts": "Érzékelőjelzések",
          "storage": "Tárhely állapota",
          "backup_recovery": "Biztonsági mentés és helyreállítás",
          "sos_duress": "SOS / Kényszer",
          "capability_registry": "Riasztási műveletek",
          "guided_test": "Vezetett riasztópróba",
          "phone_departure": "Telefon távozása",
          "history_retention": "Előzmények megőrzése",
          "configuration_sync": "Konfiguráció szinkronizálása",
          "cameras": "Kamerák"
        },
        "summary": {
          "sos": "SOS-esemény aktív: {{active}}",
          "phoneDeparture": "{{rules}} Okos élesítési szabály; {{profiles}} helyprofil",
          "capabilities": "{{targets}} regisztrált cél; {{unavailable}} nem elérhető",
          "sync": "A(z) {{revision}}. konfigurációs változat szinkronizálva van",
          "history": "Előzmények megőrzése: {{days}} nap",
          "guidedTest": "A vezetett próba állapota: {{status}}",
          "alarmRuntime": "Jelenlegi állapot: {{state}}",
          "protection": "{{modes}} engedélyezett mód véd {{sensors}} érzékelőt",
          "sensors": "{{enabled}} engedélyezve; {{unavailable}} nem elérhető",
          "notifications": "{{eligible}} engedélyezett célból {{available}} elérhető",
          "mqtt": "{{subscriptions}} aktív feliratkozás",
          "rfBridge": "{{paired}} párosított érzékelő; futás aktív: {{runtime}}",
          "esphome": "{{enabled}} engedélyezett eszköz; {{unavailable}} nem elérhető; {{unknown}} élő állapotra vár",
          "recipes": "{{active}} aktív automatizálás; {{invalid}} érvénytelen",
          "sensorAlerts": "{{rules}} szabály; {{suspended}} felfüggesztve",
          "storage": "A kanonikus tárolóírások figyelve vannak",
          "backup": "{{snapshots}} helyreállítási pillanatkép érhető el",
          "checkFailed": "Ezt az állapotellenőrzést nem sikerült befejezni",
          "unknown": "Az állapot jelenleg ismeretlen",
          "access": "{{users}} felhasználó; {{admins}} rendszergazda",
          "cameras": "{{enabled}} kameraérzékelés használatban; {{unavailable}} nem elérhető",
          "sosClear": "Nincs aktív SOS-esemény · kézbesítési célok: {{targets}}",
          "sosActive": "SOS-esemény aktív · kézbesítési célok: {{targets}}",
          "rfBridgeRunning": "A vevő fut · párosított érzékelők: {{paired}}",
          "rfBridgeStopped": "A vevő leállt · párosított érzékelők: {{paired}}"
        },
        "metrics": {
          "needs_review": "Áttekintést igényel",
          "active_incident": "Aktív esemény",
          "delivery_targets": "Kézbesítési célok",
          "profiles": "Profilok",
          "targets": "Célok",
          "revision": "Változat",
          "retention_days": "Megőrzési napok",
          "active_session": "Aktív munkamenet",
          "state": "Állapot",
          "transition": "Átmenet",
          "enabled_modes": "Engedélyezett módok",
          "protected_sensors": "Védett érzékelők",
          "zones": "Zónák",
          "enabled": "Engedélyezve",
          "unavailable": "Nem elérhető",
          "active": "Aktív",
          "users": "Felhasználók",
          "admins": "Rendszergazdák",
          "reachable": "Elérhető",
          "needs_attention": "Figyelmet igényel",
          "unknown": "Ismeretlen",
          "subscriptions": "Feliratkozások",
          "available": "Elérhető",
          "paired": "Párosítva",
          "runtime": "Futás",
          "warnings": "Figyelmeztetések",
          "invalid": "Érvénytelen",
          "rules": "Szabályok",
          "suspended": "Felfüggesztve",
          "write_failures": "Írási hibák",
          "blocked": "Blokkolt írások",
          "recovery_snapshots": "Helyreállítási pillanatképek",
          "history_pending": "Mentésre váró előzmények",
          "oldest_unsaved_seconds": "Legrégebbi nem mentett módosítás",
          "unmerged_bytes": "Még nem egyesített előzmények",
          "merge_failures": "Egyesítési hibák",
          "cleanup_backlog": "Takarítási lemaradás",
          "rf_pending": "Mentésre váró RF-tanulás",
          "rf_unmerged_bytes": "Még nem egyesített RF-tanulás",
          "rf_commit_ms": "Utolsó RF-mentés ideje",
          "rf_cleanup_backlog": "RF takarítási lemaradás",
          "pending_mutation_estimated_bytes": "Nem mentett módosítások mérete",
          "pending_mutation_count": "Nem mentett módosítások",
          "capacity_warning": "Kevés lemezterület",
          "capacity_available": "A lemezellenőrzés működik",
          "recovery_archive_bytes": "Helyreállítási archívum mérete"
        },
        "issues": {
          "guidedTest": {
            "title": "A legutóbbi vezetett próba áttekintést igényel",
            "description": "{{count}} próbaelem sikertelen volt, vagy rendszergazdai áttekintést igényel.",
            "description_one": "{{count}} próbaelem sikertelen volt, vagy rendszergazdai áttekintést igényel.",
            "impact": "A védelmet addig nem érdemes teljesen ellenőrzöttnek tekinteni, amíg ezek a próbaelemek nincsenek megoldva."
          },
          "alarmUnavailable": {
            "title": "A riasztó futása nem érhető el",
            "description": "Az elsődleges riasztóentitás jelenleg nincs betöltve.",
            "impact": "A riasztó állapotára és a biztonsági műveletekre addig nem lehet támaszkodni, amíg a futás helyre nem áll."
          },
          "transition": {
            "title": "A riasztási átmenet áttekintést igényel",
            "description": "Az átmenet diagnosztikája következetlen vagy hibás watchdog-állapotot jelez.",
            "impact": "Előfordulhat, hogy a belépési vagy kilépési késleltetés nem a várt módon fejeződik be."
          },
          "noModes": {
            "title": "Nincs engedélyezett riasztási mód",
            "description": "A védelem nem élesíthető, mert minden riasztási mód le van tiltva.",
            "impact": "Az otthonnak nincs használható élesítési módja."
          },
          "sensorsUnavailable": {
            "title": "{{count}} engedélyezett érzékelő nem elérhető",
            "title_one": "{{count}} engedélyezett érzékelő nem elérhető",
            "description": "A beállított védelmi érzékelők hiányoznak vagy nem érhetők el a Home Assistantban.",
            "impact": "Az érintett területek nem biztos, hogy jeleznek behatolást."
          },
          "notificationTarget": {
            "title": "Egy értesítési cél figyelmet igényel",
            "description": "Az engedélyezett cél jelenleg nem érhető el ({{reason}}).",
            "impact": "Az erre a célra irányított riasztási vagy SOS-üzenetek nem biztos, hogy megérkeznek."
          },
          "mqtt": {
            "title": "Az MQTT engedélyezve van, de nem érhető el",
            "description": "Az MQTT-híd jelenleg nem tudja használni a Home Assistant MQTT-integrációját.",
            "impact": "A beállított MQTT-bemenetek és -kimenetek leállhatnak a frissítéssel."
          },
          "rfRuntime": {
            "title": "Az RF Bridge futása inaktív",
            "description": "Az integrált RF Bridge engedélyezve van, de nincs aktív futás.",
            "impact": "A párosított RF-érzékelők tevékenysége nem biztos, hogy eljut a riasztóhoz."
          },
          "esphome": {
            "title": "{{name}} nem elérhető",
            "description": "A RUBISE nem tudja megerősíteni, hogy ez az eszköz működik. Egy működő eszköz percenként legalább egyszer jelentkezik, és az utóbbi időben semmi sem érkezett. A Home Assistant ettől még elérhetőnek mutathatja.",
            "impact": "Ez a panel vagy modul esetleg nem kap vagy nem küld riasztási frissítéseket."
          },
          "sensorAlerts": {
            "title": "Az Érzékelőjelzés-szabályok kézi javítást igényelnek",
            "description": "{{count}} szabály elvesztette az értesítési függőségeit, amelyeket nem lehet automatikusan visszaállítani.",
            "description_one": "{{count}} szabály elvesztette az értesítési függőségeit, amelyeket nem lehet automatikusan visszaállítani.",
            "impact": "Ezek a szabályok nem küldenek jelzéseket, amíg a céljaikat át nem nézik."
          },
          "sensorAlertsSuspended": {
            "title": "Az Érzékelőjelzés-szabályok átmenetileg fel vannak függesztve",
            "description": "{{count}} szabály eltávolított értesítési eszközökre vár.",
            "description_one": "{{count}} szabály eltávolított értesítési eszközökre vár.",
            "impact": "Ezek a szabályok biztonságban maradnak, de nem tudnak kézbesíteni, amíg megfelelő útvonal nem tér vissza."
          },
          "storage": {
            "title": "A kanonikus tárolóírások sikertelenek",
            "description": "A RUBISE {{count}} egymást követő tárolóírási hibát észlelt.",
            "description_one": "A RUBISE {{count}} egymást követő tárolóírási hibát észlelt.",
            "impact": "A konfigurációs módosítások nem biztos, hogy túlélik az újraindítást; azonnal tekintse át a tárhely állapotát."
          },
          "backup": {
            "title": "A biztonsági mentés helyreállítása sikertelen",
            "description": "A legutóbbi visszaállítási napló sikertelen helyreállítást vagy visszagörgetést jelez.",
            "impact": "A konfiguráció integritását át kell nézni egy újabb visszaállítás előtt."
          },
          "checkFailed": {
            "title": "Egy rendszerállapot-ellenőrzés sikertelen volt",
            "description": "Egy alrendszer nem tudta kiszámítani a jelenlegi állapotát.",
            "impact": "A többi állapoteredmény érvényes marad, de ennek az alrendszernek az állapota ismeretlen."
          },
          "history": {
            "title": "Az előzmények megőrzése érvénytelen",
            "description": "A Riasztási előzmények engedélyezve van, de a megőrzési időtartam nem érvényes.",
            "impact": "Az előzmények takarítása és megőrzése nem működhet kiszámíthatóan, amíg a beállítást ki nem javítják."
          },
          "sos": {
            "title": "Az SOS-nek nincs értesítési útvonala",
            "impact": "A vészhelyzeti üzenetek nem kézbesíthetők, amíg az értesítési útvonal helyre nem áll.",
            "description": "SOS- vagy kényszeresemény aktív, de egyetlen engedélyezett értesítési cél sem alkalmas."
          },
          "capabilities": {
            "title": "A riasztási műveletek céljai áttekintést igényelnek",
            "description": "{{count}} engedélyezett műveletcél kifejezetten nem elérhető.",
            "description_one": "{{count}} engedélyezett műveletcél kifejezetten nem elérhető.",
            "impact": "Az ezeket a célokat használó receptek vagy vezérlők nem biztos, hogy befejeződnek."
          },
          "phoneDeparture": {
            "title": "A Telefon távozása profilok áttekintést igényelnek",
            "description": "{{count}} Okos élesítési vagy helyprofil érvénytelen függőségekkel rendelkezik.",
            "description_one": "{{count}} Okos élesítési vagy helyprofil érvénytelen függőségekkel rendelkezik.",
            "impact": "A távozás alapú élesítés nem biztos, hogy lefut, amíg ezeket a profilokat ki nem javítják."
          },
          "cameraDetection": {
            "title": "{{count}} kameraérzékelési bemenet nem elérhető",
            "title_one": "{{count}} kameraérzékelési bemenet nem elérhető",
            "impact": "Az érintett kamerariasztási vagy -jelzési csatornák nem tudnak új észleléseket jelenteni.",
            "description": "Egy beállított kameraérzékelési entitás hiányzik vagy nem érhető el a Home Assistantban."
          },
          "noProtectingSensors": {
            "title": "Egyetlen érzékelő sem védi az otthonát",
            "description": "Vannak érzékelői, de egyetlen engedélyezett élesítési mód sem használja őket.",
            "impact": "Az élesítés semmit sem észlel, amíg egy mód nem figyel olyan zónát, amelyben érzékelő van."
          },
          "sensorAlertsNoPhone": {
            "description": "Címzett nélküli jelzésszabályok: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}}: új firmware kell",
            "description": "Az eszköz firmware-e túl régi a RUBISE ezen verziójához, ezért semmi sem érkezik meg abból, amit küld. Nyisd meg a RUBISE panelen: ESPHome-kezelő, generáld újra az eszköz fájlját, és flasheld rá.",
            "impact": "Addig a billentyűzet vagy az olvasó nem tud élesíteni és hatástalanítani, a relé pedig nem továbbítja a 433 MHz-es érzékelőit."
          },
          "esphomeRfSensors": {
            "title": "A 433 MHz-es érzékelők régi állapotot mutathatnak",
            "description": "Egyetlen reléről sincs megerősítve, hogy működik, ezért a RUBISE nem hallja a 433 MHz-es érzékelőidet ({{count}}). Mindegyik továbbra is az utolsó állapotát mutatja.",
            "impact": "Egy nyitott ajtó zártnak látszhat, és ezek az érzékelők nem tudják kiváltani a riasztást."
          }
        },
        "details": "Részletek ({{count}})",
        "details_one": "Részletek ({{count}})",
        "noConfigured": "Nincs beállított rendszer"
      },
      "activity": {
        "title": "Legutóbbi tevékenység",
        "description": "A legutóbbi érzékelőtevékenység könnyű nézete. A teljes eseménynaplóhoz nyissa meg az Előzményeket.",
        "empty": "Még nincs elérhető legutóbbi tevékenység.",
        "unknownTime": "Ismeretlen időpont",
        "justNow": "éppen most",
        "minutesAgo": "{{count}} perce",
        "minutesAgo_one": "{{count}} perce",
        "hoursAgo": "{{count}} órája",
        "hoursAgo_one": "{{count}} órája"
      },
      "quickActions": {
        "title": "Gyorsműveletek",
        "description": "Ugrás a megfelelő beállítási vagy kezelési területre.",
        "sensors": "Érzékelők",
        "sensorAlerts": "Érzékelőjelzések",
        "notifications": "Értesítések",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-kezelő",
        "recipes": "Receptek",
        "alarmCard": "Riasztókártya",
        "history": "Előzmények",
        "guidedTest": "Vezetett riasztópróba futtatása"
      }
    },
    "users": {
      "title": "Felhasználók",
      "addUser": "Felhasználó hozzáadása",
      "editUser": "Felhasználó szerkesztése",
      "name": "Név",
      "role": "Szerepkör",
      "pin": "PIN",
      "adminPin": "Rendszergazdai PIN",
      "adminPinAddHelp": "Felhasználó hozzáadásának engedélyezéséhez szükséges",
      "accountEnabled": "Fiók engedélyezve",
      "noUsers": "Nincs beállított felhasználó",
      "credentials": "Hitelesítők",
      "credentialEnrollment": "Hitelesítők regisztrálása",
      "pinLockout": "PIN-zárolás",
      "sosDuressMode": "SOS / Kényszer mód",
      "sosSources": "SOS-források",
      "rfidTags": "RFID-címkék",
      "fingerprints": "Ujjlenyomatok",
      "roles": {
        "admin": "Rendszergazda",
        "user": "Felhasználó",
        "guest": "Vendég"
      },
      "errors": {
        "adminPinRequiredAdd": "Felhasználók hozzáadásához rendszergazdai PIN szükséges",
        "nameRequired": "A név kötelező",
        "pinRequired": "A PIN kötelező",
        "pinMin4": "A PIN-nek legalább 4 számjegyből kell állnia",
        "addFailed": "A felhasználó hozzáadása sikertelen",
        "saveFailed": "A felhasználó mentése sikertelen",
        "currentAdminPinRequired": "A jelenlegi rendszergazdai PIN kötelező",
        "newPinRequired": "Az új PIN kötelező",
        "pinsDoNotMatch": "A PIN-kódok nem egyeznek",
        "changePinFailed": "A PIN módosítása sikertelen",
        "adminPinRequiredRemove": "Felhasználók eltávolításához rendszergazdai PIN szükséges",
        "removeFailed": "A felhasználó eltávolítása sikertelen",
        "lockoutMaxFailures": "A maximális hibák számának 1 és 50 között kell lennie",
        "lockoutInitial": "A kezdeti zárolási időtartamnak 1 és 86400 másodperc között kell lennie",
        "lockoutMultiplier": "A szorzónak 1 és 100 között kell lennie",
        "confirmDefaultSosPin": "Az SOS engedélyezése előtt erősítse meg az alapértelmezett SOS PIN-t",
        "adminPinRequired": "Rendszergazdai PIN kötelező",
        "sosPinMin6": "Az SOS PIN-nek legalább 6 számjegyből kell állnia",
        "pickManagedSensor": "Először válasszon kezelt érzékelőt",
        "managedSensorNotFound": "A kezelt érzékelő nem található",
        "selectManagedPanel": "Válasszon kezelt riasztópanelt",
        "credentialStartFailed": "A regisztrálás elindítása sikertelen",
        "credentialUpdateFailed": "A hitelesítő frissítése sikertelen",
        "credentialRemoveFailed": "A hitelesítő eltávolítása sikertelen",
        "credentialCancelFailed": "A regisztrálás megszakítása sikertelen",
        "fingerprint_slot_in_use": "Ezt a tárhelyet most egy másik ujjlenyomat használja. Törölje ezt, és regisztrálja újra az ujjat.",
        "enrollment_active": "Még folyamatban van egy másik regisztrálás. Előbb szakítsa meg, vagy várja meg a végét."
      },
      "lockout": {
        "enable": "Zárolás engedélyezése",
        "enableHelp": "A hozzáférés zárolása ismételt PIN-hibák után",
        "logFailedAttempts": "Sikertelen kísérletek naplózása",
        "logFailedAttemptsHelp": "Minden hibás PIN rögzítése a tevékenységi előzményekben",
        "maxFailures": "Maximális hibaszám zárolás előtt",
        "maxFailuresHelp": "Egymás utáni hibás PIN-kódok, amelyek kiváltják az első zárolást",
        "initialDuration": "Kezdeti zárolási időtartam",
        "initialDurationHelp": "Mennyi ideig tart az első zárolás",
        "escalationMultiplier": "Növelő szorzó",
        "escalationMultiplierHelp": "Minden későbbi zárolás ennyiszer hosszabb ideig tart",
        "units": {
          "failures": "hiba",
          "seconds": "másodperc",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Az SOS-forrásoknak kizárólag vészhelyzeti bemeneteknek kell lenniük. Ha itt kezelt érzékelőt használ, az egy rejtett SOS-zónába kerül, és minden normál riasztási módból kizárásra kerül.",
        "activeIncident": "Aktív esemény: {{type}}, {{time}}",
        "noActiveIncident": "Nincs aktív SOS-esemény",
        "enable": "SOS / Kényszer mód engedélyezése",
        "enableHelp": "Lehetővé teszi, hogy a kényszer-PIN és a beállított források SOS-eseményeket hozzanak létre",
        "confirmDefaultPin": "Alapértelmezett SOS PIN megerősítése",
        "confirmDefaultPinHelp": "Engedélyezés előtt kötelező, ha egy vészhelyzeti PIN még az alapértelmezett értékét használja.",
        "enablePin": "SOS PIN engedélyezése",
        "enablePinHelp": "A dedikált SOS PIN felismerése élesítési és hatástalanítási műveletekhez",
        "allowDuringLockout": "Engedélyezés zárolás alatt",
        "allowDuringLockoutHelp": "Az SOS PIN és a kényszer-PIN a PIN-zárolás alatt is működik. 3 hibás PIN-kód után minden PIN-kód le van tiltva a zárolás végéig.",
        "pinBehavior": "PIN viselkedése",
        "pinBehaviorHelp": "A néma hatástalanítás kényszerített hatástalanítási helyzetekre szolgál",
        "sourceBehavior": "Forrás viselkedése",
        "sourceBehaviorHelp": "Az önálló SOS nem változtatja meg a riasztó állapotát",
        "silentDisarm": "Néma hatástalanítás",
        "standaloneSos": "Önálló SOS",
        "logIncidents": "SOS-események naplózása",
        "logIncidentsHelp": "A bejegyzések tárolása a csak rendszergazdák számára elérhető SOS-auditnaplóban",
        "requireAdminClear": "Lezáráshoz rendszergazdai PIN szükséges",
        "requireAdminClearHelp": "Ha engedélyezve van, egy esemény lezárásához rendszergazdai PIN kell",
        "notifyGroupsHelp": "Az sos_triggered értesítési szabály célpontjai",
        "notifyDevices": "Eszközök értesítése",
        "notifyDevicesHelp": "Az sos_triggered értesítési szabály közvetlen eszközcéljai",
        "noEnabledDevices": "Nincs engedélyezett eszköz",
        "noSources": "Nincs beállított SOS-forrás",
        "sourceMetaManaged": "Kezelt érzékelő: {{id}} - {{summary}}",
        "sourceMetaLegacy": "régi forrás",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "SOS PIN módosítása",
        "addSource": "Forrás hozzáadása",
        "changePinTitle": "SOS PIN módosítása",
        "newPin": "Új SOS PIN",
        "confirmPin": "SOS PIN megerősítése",
        "pinMinHelp": "Legalább 6 számjegy",
        "clearIncidentTitle": "SOS-esemény lezárása",
        "clearWarning": "Az SOS lezárása tudomásul veszi az aktív eseményt.",
        "clearAdminDisabled": "A rendszergazdai PIN követelménye le van tiltva a lezárási műveleteknél.",
        "clearPolicyTitle": "Lezárási szabályzat",
        "clearPolicyWarning": "Ennek a beállításnak a módosításához rendszergazdai PIN szükséges.",
        "addSourceTitle": "SOS-forrás hozzáadása",
        "editSourceTitle": "SOS-forrás szerkesztése",
        "sourceDialogWarning": "Az SOS-forrásokat előbb kezelt érzékelőként kell hozzáadni az Érzékelők vagy Eszközök lapon. Itt válasszon egy dedikált, csak vészhelyzeti érzékelőt; az eltávolításra kerül a normál zónákból, és a rejtett SOS-zónába kerül.",
        "sourceDialogHelp": "A kiválasztott érzékelő SOS-t válthat ki RF Bridge eseményekből, HA-entitáskötésekből, külső eseményforrásokból vagy kézi/egyéni érzékelő-beküldésekből, amennyiben ezek a bemenetek erre a kezelt érzékelőre oldódnak fel.",
        "pickManagedSensor": "Kezelt érzékelőforrás kiválasztása...",
        "noManagedSensors": "Nincs elérhető kezelt érzékelő. Először adja hozzá a vészhelyzeti bemenetet az Érzékelőknél vagy az Eszközöknél, majd térjen vissza ide.",
        "supportedThrough": "Támogatva ezen keresztül: {{summary}}",
        "movedToTab": "Az SOS és a Kényszer viselkedése most az SOS / Kényszer lapon állítható be. A felhasználói hitelesítők itt maradnak; a vészhelyzeti viselkedés, a források és az eseményeszközök a dedikált munkafolyamatban találhatók.",
        "openSosTab": "SOS / Kényszer megnyitása"
      },
      "dialogs": {
        "changePinTitle": "PIN módosítása - {{name}}",
        "currentAdminPin": "Jelenlegi rendszergazdai PIN",
        "newPin": "Új PIN",
        "confirmNewPin": "Új PIN megerősítése",
        "removeUserTitle": "Felhasználó eltávolítása - {{name}}",
        "removeUserWarning": "Ez véglegesen eltávolítja a következőt a rendszerből: {{name}}. A neve a jövőbeli tevékenységnapló-bejegyzésekben már nem jelenik meg. Ha meg szeretné őrizni az előzményeket, de meg akarja akadályozni a hozzáférést, inkább a Szerkesztés -> a fiók letiltása lehetőséget használja.",
        "removalAuthHelp": "Az eltávolítás engedélyezéséhez szükséges",
        "removeUser": "Felhasználó eltávolítása"
      },
      "credentialsPanel": {
        "help": "A hardveres hitelesítők a felhasználó meglévő szerepkör-jogosultságait követik.",
        "addTag": "Címke hozzáadása",
        "addRfid": "RFID hozzáadása",
        "addFingerprint": "Ujjlenyomat hozzáadása",
        "rfidTags": "RFID-címkék",
        "fingerprints": "Ujjlenyomatok",
        "tagIdentities": "Címkeazonosságok",
        "noRfid": "Nincs hozzárendelt RFID-hitelesítő.",
        "noFingerprints": "Nincs hozzárendelt ujjlenyomat-hitelesítő.",
        "noTagIdentities": "Nincs hozzárendelt egységes címkeazonosság.",
        "rfidTag": "RFID-címke",
        "fingerprint": "Ujjlenyomat",
        "tagIdentity": "Címkeazonosság",
        "noTagAliases": "Nincs alias",
        "linkAlias": "Alias társítása",
        "revokeAlias": "Alias visszavonása",
        "deleteAlias": "Alias törlése",
        "revoked": "Visszavonva",
        "unverified": "Nem ellenőrzött",
        "finger": "{{id}}. ujj",
        "maskedUidUnavailable": "A maszkolt UID nem elérhető",
        "panel": "{{id}}. panel",
        "confidence": "Megbízhatóság: {{value}}",
        "created": "Létrehozva: {{value}}",
        "lastUsed": "Utoljára használva: {{value}}",
        "noActiveEnrollment": "Nincs aktív hitelesítői regisztrálás.",
        "fingerprintEnrollmentActive": "Ujjlenyomat-regisztrálás aktív",
        "rfidEnrollmentActive": "RFID-regisztrálás aktív",
        "tagEnrollmentActive": "Címkeregisztrálás aktív",
        "enrollmentUser": "Felhasználó: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Olvasó: {{reader}}",
        "enrollmentStarted": "Elindítva: {{time}}",
        "enrollmentExpires": "Lejár: {{time}}",
        "fingerSlot": "Ujjlenyomat-tárhely: {{id}}",
        "tagScanProgress": "Rögzített címkeleolvasások: {{count}}/2. A hitelesítéshez olvassa le ugyanazt a címkét másodszor is.",
        "tagScanProgress_one": "Rögzített címkeleolvasások: {{count}}/2. A hitelesítéshez olvassa le ugyanazt a címkét másodszor is.",
        "capturedAlias": "Rögzített alias: {{value}}",
        "cancelEnrollment": "Regisztrálás megszakítása",
        "addCredentialTitle": "{{type}} hozzáadása - {{user}}",
        "addTagTitle": "Címke hozzáadása - {{user}}",
        "linkAliasTitle": "Alias társítása - {{name}}",
        "enrollHelp": "3 perces regisztrálási időablakot indít a kiválasztott kezelt riasztópanelen. A következő {{event}} ehhez a felhasználóhoz kötődik.",
        "tagEnrollHelp": "Vezetett címkeregisztrálási időablakot indít. A regisztrálás közbeni leolvasásokat a rendszer csak a beállításhoz rögzíti, és nem élesít vagy hatástalanít vele. Olvassa le kétszer ugyanazt a címkét, majd erősítse meg.",
        "linkAliasHelp": "Ez egy új, olvasóspecifikus aliast társít a kiválasztott címkeazonossághoz. A meglévő azonosság és jogosultságok változatlanok maradnak.",
        "fingerprintCompletion": "az ujjlenyomat-regisztrálás befejezése",
        "rfidScan": "RFID-címke leolvasása",
        "selectPanel": "Kezelt riasztópanel kiválasztása...",
        "defaultHaTagReader": "Alapértelmezett Home Assistant címkeolvasó",
        "labelOptional": "Címke (opcionális)",
        "fingerprintLabelHelp": "Barátságos név ennek a tárolt ujjlenyomatnak",
        "rfidLabelHelp": "Barátságos név ennek a tárolt címkének",
        "tagIdentityLabelHelp": "Barátságos név ennek az egységes címkeazonosságnak",
        "startEnrollment": "Regisztrálás indítása",
        "startTagEnrollment": "Címkeregisztrálás indítása",
        "starting": "Indítás...",
        "confirmTagTitle": "Címkeregisztrálás megerősítése",
        "confirmTagHelp": "Erősítse meg az ellenőrzött címkealiast: {{value}}. A nyers címkeazonosítók ebben a panelben soha nem jelennek meg és nem tárolódnak.",
        "confirmTag": "Címke megerősítése",
        "confirming": "Megerősítés...",
        "confirmTagFailed": "A címkeregisztrálás megerősítése sikertelen.",
        "tagProtection": "Címkevédelem",
        "compositeProtected": "UID + NDEF védett",
        "compositeProtectedHelp": "A szigorú összetett ellenőrzéshez ugyanaz a hardveres UID és a teljes, sorrendben lévő NDEF-tartalom szükséges egy PN532 olvasón.",
        "uidOnlyLegacy": "Csak UID · gyengébb",
        "uidOnlyLegacyHelp": "Ez a régi hitelesítő csak a hardveres UID-t ellenőrzi, és klónozható. A frissítéshez olvassa le kétszer egy PN532 olvasóval.",
        "compositeEnrollmentHelp": "Ez a PN532 olvasó két egyező leolvasás után szigorú UID + teljes NDEF ujjlenyomatot ment.",
        "uidOnlyEnrollmentWarning": "Ez az olvasó nem tudja ellenőrizni az NDEF-et. A regisztrálás csak UID-alapú lesz, és gyengébb klónozásvédelmet nyújt.",
        "tagDetails": "Biztonságos címkeadatok",
        "haUuidPresent": "Home Assistant címke-UUID jelen van",
        "haUuidAbsent": "Nincs Home Assistant címke-UUID",
        "uidStage": "Hardveres UID",
        "ndefStage": "NDEF-tartalom",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Nem szükséges",
        "revokeAliasTitle": "Címkealias visszavonása",
        "revokeAliasHelp": "A(z) {{value}} visszavonása letiltja ezt az aliast, de megtartja az auditnyomot és a címkeazonosság-rekordot.",
        "deleteAliasTitle": "Címkealias törlése",
        "deleteAliasHelp": "A(z) {{value}} törlése eltávolítja ezt az aliast az azonosságból. Ha látható, letiltott rekordot szeretne, használja a visszavonást.",
        "removeRfidTitle": "RFID-címke eltávolítása",
        "removeFingerprintTitle": "Ujjlenyomat eltávolítása",
        "removeHelp": "Ez eltávolítja a következőt: {{name}}. Az ujjlenyomat eltávolítása a fizikai olvasóból is törli a tárhelyet, mielőtt a háttérrendszer leképezése eltávolításra kerülne.",
        "removing": "Eltávolítás...",
        "cancelTitle": "Hitelesítői regisztrálás megszakítása",
        "cancelHelp": "Ugyanabból a munkamenetből megszakítva általában nincs szükség rendszergazdai PIN-re. Ha a háttérrendszer kéri, adja meg itt, és próbálja újra.",
        "adminPinOptional": "Rendszergazdai PIN (opcionális)",
        "cancelling": "Megszakítás...",
        "enrollmentErrors": {
          "wrong_reader": "Olvassa le a kiválasztott olvasóval.",
          "wrong_source": "Olvassa le a kiválasztott forrástípussal.",
          "reader_enrollment_disabled": "A regisztrálás le van tiltva ennél az olvasónál.",
          "credential_value_missing": "A leolvasás nem tartalmazott használható címkeértéket.",
          "enrollment_mismatch": "A második leolvasás nem egyezett az elsővel. Olvassa le újra ugyanazt a címkét.",
          "ndef_unavailable": "Az olvasó nem tudta beolvasni a hitelesítőhöz szükséges NDEF-üzenetet.",
          "ndef_malformed": "A címke hibás NDEF-tartalmat adott vissza.",
          "ndef_too_large": "Az NDEF-üzenet meghaladja a 2 KiB-os biztonsági korlátot.",
          "reader_cannot_verify_composite": "A kiválasztott olvasó nem tudja ellenőrizni az összetett címkehitelesítőt. Használjon PN532 olvasót a jelenlegi RUBISE firmware-rel.",
          "ha_tag_uuid_invalid": "Az NDEF-üzenet érvénytelen Home Assistant címke-UUID-t tartalmaz.",
          "device_failed": "Az ujjlenyomat-modul nem tudta befejezni a regisztrálást.",
          "fingerprint_slot_owned": "Ez az ujjlenyomat már egy RUBISE-felhasználóhoz van regisztrálva. Semmi sem változott.",
          "storage_write_failed": "A modul nem tudta menteni az ujjlenyomat-sablont. Ellenőrizze a modult, és próbálja újra.",
          "features_not_found": "Az érzékelő nem tudott elég ujjlenyomat-részletet kinyerni. Helyezze át az ujját, és próbálja újra.",
          "sensor_error": "Az ujjlenyomat-érzékelő elutasította a regisztrálási műveletet. Ellenőrizze a kapcsolatát, és próbálja újra.",
          "image_too_messy": "Az ujjlenyomat képe túl homályos volt. Tisztítsa meg az érzékelőt, helyezze át az ujját, és próbálja újra.",
          "invalid_slot": "A modul elutasította a kiválasztott ujjlenyomat-tárhelyet. Frissítse a mentett tárhelyek listáját, és próbálja újra.",
          "scans_do_not_match": "A két ujjlenyomat-leolvasás nem egyezett. Semmi sem lett regisztrálva; próbálja újra ugyanazzal az ujjal, és a leolvasások között helyezze át.",
          "wrong_reader_named": "Ez a leolvasás innen érkezett: {{reader}}. Használja a kiválasztott olvasót, vagy szakítsa meg, és válassza ezt: {{reader}}.",
          "wrong_reader_disabled": "Ez a leolvasás innen érkezett: {{reader}}, amely ki van kapcsolva. Szakítsa meg, engedélyezze az Olvasókötések alatt ezt: {{reader}}, majd az új regisztráláskor válassza ki.",
          "credential_used_by_action_tag": "Ez a címke már műveleteket futtat, ezért nem lehet személyes címke."
        },
        "tagVerified": "A címke ellenőrizve - 2/2 egyező leolvasás rögzítve.",
        "waitingForConfirmation": "Várakozás a rendszergazdai megerősítésre.",
        "confirmationExpiresIn": "A megerősítés lejár: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "A rendszergazdai PIN-t nem fogadta el a rendszer. Az ellenőrzött címke még megerősítésre vár.",
          "config_lock_required": "Konfigurációzár-engedélyezés szükséges.",
          "enrollment_not_found": "Ez a regisztrálási munkamenet már nem létezik. Indítsa újra a regisztrálást.",
          "enrollment_not_verified": "A megerősítés előtt olvassa le kétszer ugyanazt a címkét.",
          "enrollment_expired": "A címkeleolvasási időablak lejárt. Indítsa újra a regisztrálást.",
          "confirmation_expired": "A megerősítési időablak lejárt. Indítsa újra a regisztrálást.",
          "credential_missing": "Az ellenőrzött hitelesítő már nem érhető el. Indítsa újra a regisztrálást.",
          "credential_already_assigned_same_user": "Ez a címke már hozzá van rendelve ehhez a felhasználóhoz.",
          "credential_already_assigned_other_user": "Ez a címke már egy másik RUBISE-felhasználóhoz van rendelve. Távolítsa el vagy vigye át, mielőtt újra regisztrálja.",
          "user_not_found": "A kiválasztott felhasználó már nem létezik.",
          "reader_not_found": "A kiválasztott címkeolvasó már nem létezik.",
          "reader_disabled": "A kiválasztott címkeolvasó le van tiltva.",
          "storage_failed": "A hitelesítőt nem sikerült menteni. Az ellenőrzött címke továbbra is elérhető; próbálja újra.",
          "instance_reloaded": "A regisztrálás megszakadt, mert a RUBISE Home Alarm újratöltődött. Indítsa újra a regisztrálást."
        },
        "fingerprintSavedAs": "Mentve mint: {{label}}.",
        "enrollmentExpiresIn": "A regisztrálás lejár: {{time}}",
        "fingerprintSuccess": "Az ujjlenyomat sikeresen regisztrálva.",
        "fingerprintFailed": "Az ujjlenyomat regisztrálása véget ért: {{reason}}",
        "fingerprintProgress": "Ujjlenyomat-leolvasás: {{current}}/{{total}} elfogadva.",
        "fingerprintReposition": "Emelje fel az ujját, helyezze át, és olvassa le újra.",
        "fingerprintReady": "Helyezze ugyanazt az ujját az érzékelőre {{total}} alkalommal. Minden elfogadott leolvasás után emelje fel és helyezze át az ujját.",
        "fingerprintFinalizing": "Mindkét leolvasás elfogadva. A mentett sablon ellenőrzése és a védett kötés véglegesítése...",
        "tagReaderChoiceHelp": "Válassza ki azt az olvasót, amellyel a címkét le fogja olvasni. A regisztrálás indítása után olvassa le kétszer a címkét.",
        "tagScanFirst": "Olvassa le a címkét a kiválasztott olvasón.",
        "tagReviewHelp": "Ellenőrizze az adatokat, majd indítsa el a regisztrálást, és olvassa le kétszer a címkét ezen az olvasón.",
        "tagEnrolled": "Címke regisztrálva",
        "rfidEnrolled": "RFID-hitelesítő regisztrálva",
        "fingerprintEnrolled": "Ujjlenyomat regisztrálva",
        "enrollmentFailed": "A regisztrálás nem fejeződött be",
        "enrollmentEnded": "A regisztrálás véget ért: {{reason}}",
        "panelScannerGroup": "Riasztópanel-olvasó",
        "panelScannerBusy": "{{panel}} (foglalt)",
        "panelScannerHelp": "A panel megjeleníti a személy nevét, és regisztrálja a következő QR-kódot, vonalkódot vagy NFC-címkét, amelyet beolvas. Egy leolvasás elég.",
        "copyNote": "A nyomtatott QR-kódok és vonalkódok másolhatók. Ott használja őket, ahol a másolat elfogadható kockázat.",
        "panelScanTitle": "Leolvasás riasztópanelen",
        "panelScanWaiting": "Várakozás leolvasásra: {{panel}}.",
        "panelScanRegistered": "Regisztrálva: {{value}}",
        "panelScanSameUser": "Ennek a személynek már megvan ez a kód vagy címke.",
        "panelScanOtherUser": "Ez a kód vagy címke már valaki máshoz tartozik. Semmi sem változott.",
        "panelScanExpired": "Időben nem történt leolvasás.",
        "panelScanCancelled": "A leolvasási kérés megszakadt.",
        "panelScanAction": "Leolvasás riasztópanelen",
        "panelScannerChoose": "Vagy olvassa le egy riasztópanel-táblagéppel:",
        "panelScanHold": "A(z) {{panel}} most leolvasást kér ehhez: {{user}}. Tartsa a QR-kódot, vonalkódot vagy NFC-címkét a kamerája vagy NFC-olvasója elé.",
        "panelScanHelp": "Regisztráljon QR-kódot, vonalkódot vagy NFC-címkét egy olyan táblagép kamerájával vagy NFC-olvasójával, amelyen a RUBISE alkalmazás Riasztópanelként fut. Egy leolvasás elég. A rendszergazdák ezt a RUBISE alkalmazásban is megtehetik, itt: Eszközök → Címkék.",
        "panelScanNoPanels": "Még nincs csatlakoztatott Riasztópanel. Adja meg egy táblagépnek a Riasztópanel szerepkört a RUBISE alkalmazásban, hogy itt leolvasásra használhassa."
      },
      "temporaryAccess": {
        "title": "Ideiglenes hozzáférés",
        "addGuest": "Ideiglenes vendég hozzáadása",
        "enable": "Ideiglenes hozzáférés engedélyezése",
        "help": "Korlátozza ezt a felhasználót és minden hitelesítőjét egy időablakra. A lejárat elutasítja a hozzáférést, de nem tiltja le és nem törli a felhasználót.",
        "starts": "Kezdet",
        "ends": "Vég",
        "timezone": "Időzóna",
        "quickDuration": "Gyors időtartam",
        "sharedGuestWarning": "A megosztott vendégfiókok csökkentik a naplózás pontosságát, mert több személy is használhatja ugyanazt a PIN-kódot vagy címkét.",
        "quick2h": "2 óra",
        "quick4h": "4 óra",
        "quick1d": "1 nap",
        "quickWeekend": "Hétvége",
        "quick1w": "1 hét",
        "credentialsFollow": "A felhasználó hitelesítői ugyanazt az ideiglenes hozzáférési időablakot követik.",
        "unlimited": "Korlátlan hozzáférés",
        "activeUntil": "Aktív eddig: {{time}}",
        "startsAt": "Kezdete: {{time}}",
        "expiredAt": "Lejárt: {{time}}",
        "status": {
          "unlimited": "Korlátlan",
          "active": "Ideiglenes aktív",
          "scheduled": "Ütemezett",
          "expired": "Lejárt",
          "disabled": "Letiltva"
        },
        "errors": {
          "endRequired": "Válasszon befejezési időpontot az ideiglenes hozzáféréshez",
          "invalidRange": "Az ideiglenes hozzáférés befejezési időpontjának a kezdési időpont után kell lennie"
        },
        "filters": {
          "all": "Mind",
          "active": "Aktív",
          "scheduled": "Ütemezett",
          "expired": "Lejárt",
          "disabled": "Letiltva",
          "temporary": "Csak ideiglenes"
        },
        "noFilterMatches": "Egyetlen felhasználó sem felel meg ennek a szűrőnek"
      },
      "modern": {
        "summary": {
          "total": "Felhasználók",
          "active": "Aktív",
          "expired": "Lejárt",
          "disabled": "Letiltva",
          "scheduled": "Ütemezett",
          "temporary": "Ideiglenes"
        },
        "status": {
          "active": "Aktív",
          "expired": "Lejárt",
          "disabled": "Letiltva",
          "scheduled": "Ütemezett"
        },
        "noPin": "Nincs PIN",
        "setPin": "PIN beállítása",
        "temporary": "Ideiglenes",
        "configured": "Beállítva",
        "expandUser": "{{name}} kibontása",
        "changePin": "PIN módosítása",
        "filterLabel": "Felhasználók szűrése",
        "search": "Felhasználók keresése",
        "userEnabled": "Felhasználó engedélyezve",
        "collapseUser": "{{name}} összecsukása",
        "accessWindow": "Hozzáférési időablak",
        "userId": "Felhasználóazonosító: {{id}}",
        "currentAccess": "Jelenlegi hozzáférés",
        "notConfigured": "Nincs beállítva",
        "lockoutPolicy": "Zárolási szabályzat",
        "pinConfigured": "PIN beállítva",
        "securityStatus": "Biztonsági állapot",
        "credentialSummary": "{{count}} hitelesítő",
        "credentialSummary_one": "{{count}} hitelesítő",
        "credentialAccess": "Hitelesítői hozzáférés",
        "summaryLabel": "Felhasználói hozzáférések összegzése",
        "accessPermissions": "Hozzáférés és jogosultságok",
        "noCredentials": "Nincs hozzárendelt hitelesítő",
        "sharedLockoutPolicy": "A rendszer PIN-zárolási szabályzatát használja",
        "removalImpact": "A felhasználó eltávolítása által érintett hitelesítők",
        "noMatches": "Egyetlen felhasználó sem felel meg ezeknek a szűrőknek vagy a keresésnek.",
        "roleDescriptions": {
          "guest": "Korlátozott riasztási hozzáférés a beállított szerepkörnek és hozzáférési időablaknak megfelelően.",
          "user": "Szokásos riasztásvezérlési hozzáférés a beállított szerepkör-jogosultságoknak megfelelően.",
          "admin": "Teljes konfigurációs és riasztásvezérlési hozzáférés, a PIN- és Konfigurációzár-követelmények függvényében. A rendszergazdai profilok minden beállítást módosíthatnak, és megnyithatják a konfigurációt az alkalmazásból. Mindennapi használathoz rendeljen Felhasználó profilt."
        },
        "roleChangeWarning": "A szerepkör módosítása erről: {{from}} erre: {{to}} megváltoztatja, hogy mit engedélyezhet ez a felhasználó.",
        "pinInactiveHelp": "Ez a PIN tárolva marad, de nem engedélyezhet műveleteket, amíg a felhasználó inaktív.",
        "securitySummary": "A jelenlegi hozzáférés: {{status}}. {{count}} hardveres hitelesítő örökli a felhasználó szerepkörét és hozzáférési időablakát.",
        "securitySummary_one": "A jelenlegi hozzáférés: {{status}}. {{count}} hardveres hitelesítő örökli a felhasználó szerepkörét és hozzáférési időablakát.",
        "noCredentialsHelp": "Adjon hozzá címkét, RFID-hitelesítőt vagy ujjlenyomatot, hogy a kompatibilis megbízható olvasók azonosítani tudják ezt a felhasználót.",
        "disableWarning": "A felhasználó letiltása azonnal megakadályozza, hogy a PIN-kódja és a hitelesítői riasztási műveleteket engedélyezzenek.",
        "subtitle": "Kezelje a felhasználói jogosultságokat, PIN-kódokat, ideiglenes hozzáférést és a hitelesítőket, például címkéket, RFID-t és ujjlenyomatokat.",
        "pinSecurityHelp": "A PIN-kódok a támogatott riasztási műveleteket engedélyezik, és továbbra is a PIN-zárolás és a felhasználó hozzáférési állapota vonatkozik rájuk.",
        "managePin": "PIN kezelése",
        "editUser": "Felhasználó szerkesztése",
        "authentication": "Hitelesítés",
        "adminManagementNote": "A rendszergazdai profilok minden beállítást módosíthatnak, és megnyithatják a konfigurációt az alkalmazásból. Mindennapi használathoz rendeljen Felhasználó profilt."
      },
      "credentialsManager": {
        "usersTab": "Felhasználók",
        "credentialsTab": "Hitelesítők",
        "summary": {
          "total": "Összesen",
          "enabled": "Aktív",
          "disabled": "Letiltva",
          "fingerprint": "Ujjlenyomatok",
          "tag": "Címkék",
          "rfid": "RFID",
          "action_tag": "Műveleti címkék"
        },
        "filterBySource": "Szűrés forrás szerint",
        "filters": {
          "fingerprint": "Ujjlenyomatok",
          "active": "Aktív",
          "signed_out": "Kijelentkeztetve",
          "disabled": "Letiltva",
          "expired": "Lejárt",
          "needs_attention": "Figyelmet igényel",
          "all": "Minden hitelesítő",
          "tag": "Címkék",
          "rfid": "RFID",
          "action_tag": "Műveleteket futtat"
        },
        "types": {
          "fingerprint": "Ujjlenyomat",
          "tag": "Címke",
          "rfid": "RFID",
          "action_tag": "Műveleteket futtat"
        },
        "status": {
          "active": "Aktív",
          "signed_out": "Kijelentkeztetve",
          "disabled": "Letiltva",
          "revoked": "Visszavonva",
          "expired": "Lejárt",
          "scheduled": "Ütemezett",
          "needs_attention": "Figyelmet igényel",
          "confirmed": "Megerősítve",
          "offline": "Az olvasó offline",
          "pending_cleanup": "Takarítás függőben"
        },
        "continue": "Folytatás",
        "created": "Létrehozva",
        "confirmAction": "Megerősítés",
        "owner": "Tulajdonos",
        "aliases": "Aliasok",
        "allUsers": "Minden felhasználó",
        "lastUsed": "Utoljára használva",
        "allReaders": "Minden olvasó",
        "allSources": "Minden forrás",
        "lastReader": "Utolsó olvasó",
        "neverUsed": "Még nem használták",
        "chooseUser": "Válasszon felhasználót",
        "addCredential": "Hitelesítő hozzáadása",
        "filterByUser": "Szűrés felhasználó szerint",
        "readerBinding": "Olvasókötés",
        "testCredential": "Készenlét tesztelése",
        "credentialType": "Hitelesítő típusa",
        "allowedActions": "Engedélyezett műveletek",
        "readerBindings": "Olvasókötések",
        "filterByReader": "Szűrés olvasó szerint",
        "effectiveStatus": "Tényleges állapot",
        "actionTitles": {
          "enable": "Hitelesítő engedélyezése",
          "delete": "Hitelesítő törlése",
          "disable": "Hitelesítő letiltása",
          "binding_enable": "Olvasókötés engedélyezése",
          "binding_disable": "Olvasókötés letiltása",
          "policy": "Engedélyezési szabályzat szerkesztése"
        },
        "title": "Hitelesítők kezelése",
        "manageUser": "Hitelesítők kezelése",
        "summaryLabel": "Hitelesítők összegzése",
        "search": "Hitelesítők keresése",
        "userAccess": "Felhasználó hozzáférési időablaka",
        "hardwareAuthority": "Hardver tulajdonlása",
        "identityDetails": "Azonosítás és hozzáférés",
        "attentionOnly": "Csak a figyelmet igénylők",
        "fingerprintBinding": "{{reader}} · sablon: {{slot}}",
        "navigationLabel": "Felhasználók és hitelesítők",
        "anyReader": "Bármely kompatibilis olvasó",
        "filterByTypeStatus": "Szűrés típus vagy állapot szerint",
        "activity": "Legutóbbi tevékenység és teszt",
        "expandCredential": "Hitelesítő részleteinek kibontása",
        "collapseCredential": "Hitelesítő részleteinek összecsukása",
        "inheritRole": "Örökli a felhasználó szerepkörének jogosultságait",
        "noActivity": "Nincs legutóbbi hitelesítői tevékenység.",
        "security": "Biztonság és hardveres illetékesség",
        "testing": "A hitelesítő készenlétének ellenőrzése...",
        "testFailed": "A hitelesítő készenléti tesztje sikertelen volt.",
        "aliasBindingSummary": "Aliasok: {{aliases}} · Olvasókötések: {{bindings}}",
        "empty": "Egyetlen hitelesítő sem felel meg ezeknek a szűrőknek.",
        "actionHelp": {
          "binding_enable": "Engedélyezi ezt a hardverkötést a(z) {{name}} hitelesítőhöz.",
          "disable": "Letiltja a(z) {{name}} hitelesítőt az aliasai vagy hardverkötései törlése nélkül.",
          "delete": "Véglegesen törli a(z) {{name}} hitelesítőt. A hardverkötéseket előbb el kell távolítani.",
          "binding_disable": "Letiltja ezt a hardverkötést az eszközsablon törlése nélkül.",
          "enable": "Engedélyezi a(z) {{name}} hitelesítőt, és lehetővé teszi, hogy kövesse a tulajdonos jelenlegi hozzáférési szabályzatát.",
          "policy": "Válassza ki, hogyan viselkedjen a(z) {{name}} sikeres leolvasás után. Ez a felülbírálás elsőbbséget élvez a rendszer alapértelmezésével szemben, hacsak olvasóspecifikus kötés nem bírálja felül."
        },
        "noAliases": "Ehhez az azonosítóhoz nincs alias társítva.",
        "noBindings": "Nincs társított hardveres olvasókötés.",
        "chooseUserError": "Válassza ki a hitelesítő tulajdonosát.",
        "emptyHelp": "Törölje a szűrőket, vagy adjon hozzá nem PIN alapú hitelesítőt.",
        "testNeedsAttention": "Nem kész: {{status}}. Riasztási művelet nem történt.",
        "userSummary": "Összesen {{total}} · {{tag}} címke · {{rfid}} RFID · {{fingerprint}} ujjlenyomat",
        "testReady": "Kész. Ez a teszt nem élesített, nem hatástalanított és nem hitelesített műveletet.",
        "userSummaryHelp": "A PIN-kódok külön maradnak. A címkéket, RFID-hitelesítőket és ujjlenyomatokat központilag kezeli.",
        "subtitle": "Egy helyen kezelheti a nem PIN alapú azonosítókat, aliasokat, olvasókötéseket, hozzáférést, regisztrálást és a legutóbbi hitelesítői tevékenységet.",
        "hardwareAuthorityHelp": "A RUBISE birtokolja a logikai hitelesítőt és a hozzáférési szabályzatot. Az olvasó vagy az ESPHome-eszköz továbbra is a saját fizikai ujjlenyomat-/RFID-sablonját birtokolja.",
        "authorization": {
          "behavior": "Viselkedés",
          "authenticationPolicy": "Hitelesítési szabályzat",
          "directAction": "Közvetlen művelet",
          "addBinding": "Kötés hozzáadása",
          "scope": "Engedély hatóköre",
          "readerTrust": "Olvasó megbízhatósága",
          "chooseReader": "Olvasó kiválasztása",
          "chooseCredential": "Hitelesítő kiválasztása",
          "directActionType": "Közvetlen művelet típusa",
          "systemDefaults": "A rendszer biztonságos alapértelmezései",
          "editPolicy": "Engedélyezési szabályzat",
          "disarmedAction": "Művelet hatástalanított állapotban",
          "controlSurfaces": "Engedélyezett vezérlőfelületek",
          "window": "Engedélyezési időablak (másodperc)",
          "readerOverrides": "Hitelesítő- és olvasófelülbírálások",
          "noOverrides": "Nincs hitelesítőspecifikus olvasófelülbírálás.",
          "systemDefaultsHelp": "Csak akkor használatos, ha sem a hitelesítő, sem az olvasókötés nem választ viselkedést."
        },
        "help": {
          "precedenceTitle": "Szabályzati elsőbbség",
          "privacyTitle": "Adatvédelem és biztonság",
          "trustTitle": "Az olvasó megbízhatósága felső korlát",
          "title": "Hitelesítői engedélyezési útmutató",
          "directActionTitle": "Közvetlen és állapotfüggő műveletek",
          "ownershipTitle": "Azonosítás és hardvertulajdon",
          "nextActionTitle": "Egyszer használatos következő műveleti engedély",
          "intro": "A Hitelesítők kezelése az az egyetlen hely, ahol a RUBISE a nem PIN alapú hitelesítőket hozzárendeli, és eldönti, mit tehet egy sikeres bemutatás.",
          "trustBody": "A megbízhatóság korlátozza, hogy egy olvasó legfeljebb mekkora jogkört gyakorolhat. Önmagában soha nem választja ki az Csak azonosítás, a Következő művelet engedélyezése vagy a Közvetlen művelet módot.",
          "precedenceBody": "Az engedélyezett hitelesítő-olvasó felülbírálás nyer először, utána a hitelesítő alapértelmezése, végül a rendszer alapértelmezése. Az örökölt mezők a következő szintre lépnek tovább.",
          "ownershipBody": "A RUBISE birtokolja a logikai azonosítót, az aliasokat, a hozzáférést és az engedélyezést. Az MQTT, az ESPHome és a Home Assistant oldalak csak az olvasó átvitelét vagy a fizikai hardverkonfigurációt birtokolják.",
          "directActionBody": "A Közvetlen művelet azonnal a szokásos riasztási csatornát használja. Az állapotfüggő mód csak hatástalanított állapotban élesít, és függő, riasztott vagy élesített állapotban hatástalanítást kér. Ismeretlen riasztási állapotban nem végez műveletet.",
          "nextActionBody": "A Következő művelet engedélyezése egyetlen, memóriában tárolt jóváhagyást hoz létre a beállított vezérlőfelületekre és időablakra. Az első megfelelő, engedélyezett kísérlet felhasználja. Újratöltéskor törlődik, és soha nem kerül mentésekbe.",
          "privacyBody": "A nyilvános adatok csak maszkolt aliasokat és biztonságos tevékenységet tartalmaznak. PIN-kódok, nyers UID-k, ujjlenyomat-sablonok, titkok és futásidejű jóváhagyások itt soha nem jelennek meg. Minden művelet továbbra is érvényesíti a felhasználói hozzáférést, a jogosultságokat, a riasztási állapotot és az érzékelőellenőrzéseket."
        },
        "enrollmentHelp": "Indítson vezetett regisztrálást, mutassa be a hitelesítőt a kiválasztott olvasónak, és kövesse az élő visszaszámlálást és a megerősítési lépéseket.",
        "userGroupSummary": "{{count}} hitelesítő · {{active}} aktív",
        "userGroupSummary_one": "{{count}} hitelesítő · {{active}} aktív",
        "userGroupAttention": "{{count}} igényel figyelmet",
        "userGroupAttention_one": "{{count}} igényel figyelmet"
      },
      "profileAuth": {
        "setupRequired": "Beállítás szükséges",
        "configured": "Beállítva",
        "allowed": "Engedélyezve",
        "unlink": "Leválasztás",
        "password": "Jelszó",
        "haUser": "Home Assistant-felhasználó",
        "linkHaUser": "HA-felhasználó összekapcsolása",
        "pinLogin": "PIN-bejelentkezés",
        "resetPassword": "Jelszó visszaállítása",
        "heading": "Profilbejelentkezés - {{name}}",
        "personalActivation": "Személyes telefon aktiválása",
        "setupCodeTitle": "Egyszeri jelszóbeállító kód",
        "noLinks": "Nincs összekapcsolt Home Assistant-felhasználó.",
        "adminApprovalRequired": "Rendszergazdai jóváhagyás szükséges",
        "personalRegistration": "Személyes telefon regisztrálásának engedélyezése",
        "setupCodeHelp": "Ez a kód egyszer jelenik meg, és 15 perc múlva lejár.",
        "personalRegistrationHelp": "A felhasználó új személyes telefonokat aktiválhat. A meglévő telefonok nem kerülnek visszavonásra, ha ezt letiltja.",
        "haLinkWarning": "Bárki, aki be tud jelentkezni egy megosztott Home Assistant-fiókba, automatikusan hozzáférhet ehhez a RUBISE-profilhoz egy jóváhagyott személyes eszközről.",
        "passwordRequired": "Alkalmazásjelszó szükséges. A rendszergazdák nem tudnak bejelentkezni az alkalmazásba a riasztó PIN-kódjukkal; állítsa vissza a jelszót, hogy egyszeri beállítókódot kapjanak.",
        "open": "Profilbejelentkezés"
      },
      "absence": {
        "open": "Távollét…",
        "manage": "Távollét…",
        "badge": "Távollévő",
        "badgeUntil": "Távollévő eddig: {until}",
        "dialogTitle": "{name} távol van",
        "explain": "Jelölje meg valakit Távollévőként, amíg távol van, például utazás közben. A távollét végén minden magától visszaáll.",
        "effectAlerts": "A telefonjaik nem kapnak riasztási értesítéseket.",
        "effectDeparture": "A Telefon távozása figyelmen kívül hagyja őket: a saját távozási szabályaik szünetelnek, és soha nem akadályozzák vagy késleltetik a többiek élesítését.",
        "effectSos": "Az SOS- és kényszerjelzések továbbra is eljutnak hozzájuk, ha SOS-címzettek.",
        "effectApp": "Továbbra is megnyithatják az alkalmazást, láthatják a riasztót, és használhatják a PIN-kódjukat.",
        "untilDate": "Megadott dátumig és időpontig",
        "until": "Távollévő eddig",
        "untilTurnedOff": "Amíg valaki be nem fejezi",
        "pinHelp": "A távollét indításához, módosításához vagy befejezéséhez rendszergazdai PIN szükséges.",
        "pinRequired": "Adjon meg rendszergazdai PIN-t.",
        "untilInvalid": "Válasszon érvényes dátumot és időpontot.",
        "untilPast": "A befejezésnek a jövőben kell lennie.",
        "noAdminWarning": "Minden rendszergazda távollévő lenne, így senki sem kapna biztonsági jelzéseket, például sikertelen PIN-próbálkozásokról.",
        "start": "Megjelölés távollévőként",
        "update": "Módosítások mentése",
        "end": "Távollét befejezése",
        "saveFailed": "A távollétet nem sikerült menteni.",
        "badgeOnHold": "Távollévő · felfüggesztve",
        "householdOnHold": "Ekkor a háztartás minden tagja Távollévőként lenne megjelölve, ezért a Távollét felfüggesztésre kerül: a riasztási jelzések mindenkihez eljutnak, őket is beleértve, amíg egy személy távolléte véget nem ér. Ha mindenki elutazik, inkább az Élesítés távol vagy az Élesítés szabadság módot használja.",
        "householdUncovered": "Ekkor a háztartás minden tagja Távollévőként lenne megjelölve, és a háztartási védelem ki van kapcsolva, így senki sem értesülne a riasztásról. Ha mindenki elutazik, inkább az Élesítés távol vagy az Élesítés szabadság módot használja.",
        "onHoldNow": "A háztartás minden tagja Távollévőként van megjelölve, ezért a Távollét fel van függesztve: a riasztási jelzések mindenkihez eljutnak, amíg egy személy távolléte véget nem ér.",
        "householdUncoveredNow": "A háztartás minden tagja Távollévőként van megjelölve, és a háztartási védelem ki van kapcsolva: senki sem értesül a riasztásról.",
        "safeguardTitle": "Távollévő háztartástagok",
        "safeguardExplain": "A Távollétet mindig kézzel kell beállítani. Háztartási védelem: ha a RUBISE-ban mindenki, akinek telefonja vagy értesítési célja van, Távollévőként van megjelölve, a Távollét felfüggesztésre kerül, és a riasztási jelzések továbbra is mindenkihez eljutnak. A módosításhoz rendszergazdai PIN szükséges.",
        "safeguardOn": "Háztartási védelem bekapcsolva",
        "safeguardOff": "Háztartási védelem kikapcsolva",
        "safeguardTurnOn": "A háztartási védelem bekapcsolása",
        "safeguardTurnOff": "A háztartási védelem kikapcsolása",
        "safeguardOffWarning": "Kikapcsolt védelem mellett, ha mindenki Távollévőként van megjelölve, senki sem értesül a riasztásról."
      },
      "pinRule": "A PIN-kód 4–10 számjegyből áll.",
      "guestCannotDisarm": "A vendég élesíthet, de nem hatástalaníthat. Válassza a Felhasználó szerepkört, ha bekapcsolt riasztó mellett is be kell mennie."
    },
    "modes": {
      "title": "Módok",
      "labels": {
        "disarmed": "Hatástalanítva",
        "armed_home": "Élesítve otthon",
        "armed_away": "Élesítve távol",
        "armed_night": "Élesítve éjszaka",
        "armed_vacation": "Élesítve szabadság",
        "armed_custom_bypass": "Egyéni kihagyás",
        "triggered": "Riasztás",
        "pending": "Függőben",
        "arming": "Élesítés",
        "arming_home": "Élesítés folyamatban (otthon)",
        "arming_away": "Élesítés folyamatban (távol)",
        "sos_triggered": "SOS / Kényszer riasztás",
        "sos_cleared": "SOS / Kényszer lezárva"
      },
      "exitDelay": "Kilépési késleltetés",
      "entryDelay": "Belépési késleltetés",
      "triggerDelay": "Kiváltási késleltetés",
      "enabled": "Mód engedélyezve",
      "fields": {
        "modeLabel": "Mód címkéje",
        "modeLabelDescription": "Opcionális egyéni név, amely a panelen és az Okos riasztókártyán jelenik meg. Hagyja üresen, ha a kiválasztott nyelv lefordított alapértelmezését szeretné használni.",
        "triggerType": "Kiváltás típusa",
        "triggerTypeDescription": "Az Azonnali opció azonnal riaszt. A belépési késleltetés időt ad a hatástalanításra, mielőtt a riasztó megszólal.",
        "exitDelaySeconds": "Kilépési késleltetés (másodperc)",
        "exitDelayDescription": "Idő a távozásra, mielőtt ez a mód élesítve lesz.",
        "entryDelaySeconds": "Idő a hatástalanításra, miután egy belépési késleltetésű zóna riasztást váltott ki.",
        "triggerTimeoutSeconds": "Riasztási időkorlát (másodperc)",
        "triggerTimeoutDescription": "Mennyi ideig maradhat a riasztó aktív az automatikus visszaállításig.",
        "autoResetAfterTimeout": "Automatikus visszaállítás az időkorlát után",
        "autoResetDescription": "Kikapcsolt állapotban a riasztó a hatástalanításig aktív marad.",
        "activeZonesAndDelays": "Aktív zónák",
        "excludedSensors": "Érzékelő-kivételek",
        "excludedSensorsDescription": "Csak akkor zárjon ki egyes érzékelőket ebből a módból, ha a zónaválasztás nem elég.",
        "delay": "Késleltetés",
        "delayMinusOne": "Mód késleltetésének használata",
        "zoneDelayDescription": "Válassza ki, mely zónák védettek ebben a módban.",
        "useTranslatedDefault": "Lefordított alapértelmezés használata"
      },
      "triggerTypes": {
        "instant": "Azonnali",
        "entry": "Belépési késleltetés"
      },
      "delays": {
        "title": "Időzítés",
        "edit": "Állítsa be a kilépési időt, a belépési időt és a riasztás időtartamát.",
        "exitDelay": "Kilépési késleltetés",
        "entryDelay": "Belépési késleltetés",
        "triggerTimeout": "Riasztási időkorlát",
        "autoReset": "Automatikus visszaállítás az időkorlát után",
        "summary": "Kilépés: {exit} mp · Belépés: {entry} mp · Riasztási időkorlát: {timeout}",
        "stayTriggeredUntilDisarmed": "A riasztás a hatástalanításig aktív marad.",
        "untilDisarmed": "Hatástalanításig"
      },
      "zoneDelays": {
        "title": "Zónakésleltetések",
        "description": "Állítson be eltérő belépési késleltetést az egyes zónákhoz.",
        "edit": "Zónakésleltetések szerkesztése",
        "useModeDefault": "Mód késleltetésének használata",
        "instant": "Azonnali",
        "custom": "Egyéni késleltetés",
        "customSeconds": "Egyéni késleltetés másodpercben",
        "inactive": "Nem aktív",
        "summary": {
          "default": "A mód késleltetését használja",
          "instant": "Azonnali",
          "custom": "Egyéni késleltetés: {seconds} mp"
        },
        "validation": {
          "invalid": "Adjon meg egyéni késleltetést másodpercben."
        },
        "sharedSensorHelp": "Ha egy érzékelő több aktív zónához tartozik, minden tartalmazó zónának ugyanazt a tényleges késleltetést kell megadnia. A mód mentése előtt egyeztesse ezeket a zónakésleltetéseket."
      },
      "sections": {
        "timing": "Időzítés",
        "protection": "Védelem",
        "zoneDelays": "Zónakésleltetések",
        "identity": "Mód azonosítása",
        "exceptions": "Érzékelő-kivételek",
        "impact": "A konfiguráció hatása",
        "identityHelp": "Állítsa be a megjelenített címkét, és válassza ki, hogy a védett érzékelő tevékenysége azonnal riaszt, vagy belépési késleltetést indít.",
        "impactHelp": "Ezek az adatok a jelenlegi konfiguráció szerint potenciálisan védett érzékelőkre vonatkoznak. Az élő elérhetőséget és a riasztási feltételeket a mód használatakor értékeli a rendszer.",
        "notifications": "Riasztási értesítések",
        "notificationsHelp": "Válassza ki a súlyossági szintet, amelyet a mód riasztásakor és a későbbi, még aktív riasztást jelző emlékeztetőknél használ a rendszer. A belépési késleltetés és a nem kapcsolódó értesítések saját szabályzatukat követik."
      },
      "summary": {
        "modes": "Módok",
        "zonesUsed": "Használt zónák",
        "enabled": "Engedélyezett módok",
        "customDelays": "Egyéni késleltetések",
        "exceptions": "Érzékelő-kivételek",
        "label": "Módok konfigurációjának összegzése"
      },
      "card": {
        "emptyZone": "Üres zóna",
        "sensorCount": "{{count}} érzékelő",
        "sensorCount_one": "{{count}} érzékelő",
        "exceptionCount": "{{count}} kivétel",
        "exceptionCount_one": "{{count}} kivétel",
        "zoneCount": "{{count}} aktív zóna",
        "zoneCount_one": "{{count}} aktív zóna",
        "customDelayCount": "{{count}} egyéni késleltetés",
        "customDelayCount_one": "{{count}} egyéni késleltetés",
        "noProtectedZones": "Nincs védett zóna",
        "activeExceptions": "Kivételek az aktív zónákban",
        "includesUnassigned": "Tartalmazza a hozzá nem rendelt érzékelőket",
        "potentiallyProtected": "Potenciálisan védett érzékelők",
        "noSensorsConfigured": "Nincs elérhető érzékelő a módspecifikus kivételekhez.",
        "redundantException": "Jelenleg nincs aktív zónában; a későbbi konfigurációhoz megőrizve",
        "alwaysOnSensor": "Mindig aktív zónában van; mindig aktív",
        "activateZoneForDelay": "Zónaspecifikus késleltetés beállítása előtt aktiválja a zónát a Védelem részben.",
        "noZonesConfigured": "Még nincs védelmi zóna beállítva. Hozzon létre zónákat, mielőtt erre a módra támaszkodna.",
        "noProtectedZonesHelp": "Ennek a módnak jelenleg nincs aktív védelmi zónája. Élesíthető, de a szokásos zónaérzékelők nem váltanak ki vele riasztást.",
        "unassignedWarning": "A hozzá nem rendelt érzékelők is szerepelnek. Az új vagy rendszerezetlen érzékelők hatással lehetnek erre a módra, amíg nem rendeli őket normál zónához."
      },
      "expand": "Mód részleteinek kibontása",
      "collapse": "Mód részleteinek összecsukása",
      "subtitle": "Hasonlítsa össze és állítsa be, hogyan védi az egyes élesítési módok a zónákat, hogyan kezelik az időzítést, és mely érzékelőket hagyják ki.",
      "notificationSeverity": {
        "options": {
          "info": "Infó",
          "warning": "Figyelmeztetés",
          "critical": "Kritikus",
          "emergency": "Vészhelyzet",
          "device_default": "Az értesítési eszköz alapértelmezésének használata"
        },
        "cardSummary": "Értesítések: {{severity}}",
        "label": "Riasztási értesítés súlyossága",
        "help": {
          "info": "Minden célhely beállított Infó viselkedését használja.",
          "warning": "Minden célhely beállított Figyelmeztetés viselkedését használja.",
          "device_default": "Minden célhely a saját alapértelmezett értesítési módját használja, hacsak az Üzenetszerkesztő kifejezetten felül nem bírálja.",
          "emergency": "Minden célhely beállított Vészhelyzet viselkedését használja. Ez a legerősebb beállított kézbesítési módot is használhatja.",
          "critical": "Minden célhely beállított Kritikus viselkedését használja. A használat előtt tekintse át a hang- és hangerő-felülbírálási beállításokat."
        },
        "description": "A Riasztás és a Még mindig aktív riasztás emlékeztető értesítésekre vonatkozik azoknál az eseményeknél, amelyek ebben a módban indultak. Az Üzenetszerkesztő kifejezett kézbesítési beállítása elsőbbséget élvez."
      },
      "sharedZones": "Minden zónában közös",
      "openSensors": {
        "title": "Nyitott ajtók és ablakok",
        "description": "Mit tesz a RUBISE, ha élesítéskor egy ajtó, ablak vagy más érintkező nyitva van. A mozgásérzékelőket nem ellenőrzi.",
        "promptLabel": "Élesítéskor az Okos riasztókártyáról",
        "prompt": {
          "confirm": "Megerősítés kérése",
          "confirmHelp": "Felsorolja a nyitott érzékelőket, és csak azután élesít, hogy a Mégis élesít lehetőséget választja.",
          "warn": "Élesítés, majd figyelmeztetés",
          "warnHelp": "Azonnal élesít, és megmutatja, mely érzékelők nyitottak."
        },
        "armedLabel": "Ha egy érzékelő még nyitva van a riasztó élesítésekor",
        "armed": {
          "bypass": "Kihagyás, amíg bezárul",
          "bypassHelp": "A riasztó élesít, Élesítve nyitott érzékelőkkel értesítést küld, és figyelmen kívül hagyja az érzékelőt, amíg be nem zárul. Utána a szokásos módon véd.",
          "violation": "Nyitásként kezelés",
          "violationHelp": "A nyitott belépési érzékelő elindítja a belépési késleltetést, a nyitott azonnali érzékelő pedig riasztást vált ki, mintha éppen most nyílt volna ki."
        },
        "unattendedNote": "Az ütemezések, a telefon távozása, az MQTT, az NFC-címkék, valamint a HomeKit vagy a Google nem tudnak rákérdezni, ezért élesítenek és figyelmeztetnek. Az alkalmazás-widgetek és az értesítési gombok is élesítenek és figyelmeztetnek.",
        "allowedTitle": "Nyitva engedélyezett",
        "allowedDescription": "Olyan érintkezők, amelyek ebben a módban nyitva maradhatnak, például egy hálószobaajtó éjszaka. Soha nem jelenti őket, és nyitva állapotban kihagyva maradnak, amíg be nem záródnak.",
        "notProtectedInMode": "ebben a módban nem védett",
        "noContacts": "Nincs beállított ajtó-, ablak- vagy érintkezőérzékelő."
      }
    },
    "zones": {
      "title": "Zónák",
      "addZone": "Zóna hozzáadása",
      "editZone": "Zóna szerkesztése",
      "noZones": "Nincs beállított zóna",
      "zoneName": "Zóna neve",
      "zoneNameRequired": "A zóna neve kötelező",
      "options": {
        "title": "Zóna viselkedése"
      },
      "alwaysOn": {
        "label": "Mindig aktív (0–24 óra)",
        "help": "A zóna érzékelői minden állapotban azonnal riasztást váltanak ki, beleértve a Hatástalanítva állapotot és a kilépési vagy belépési késleltetést is. Egyetlen mód sem kapcsolhatja ki őket. Használja gáz-, víz- vagy szabotázsérzékelőkhöz, amelyeknek meg kell szólaltatniuk a szirénát.",
        "warning": "A riasztó, a szirénák és a Riasztási reakciók éjjel-nappal megszólalnak, akkor is, ha otthon van és a riasztó hatástalanítva van. Csak olyan érzékelőket adjon hozzá, amelyeknek mindig riasztást kell kiváltaniuk.",
        "badge": "Mindig aktív",
        "impact": "Azonnali minden állapotban, a Hatástalanítva állapotot is beleértve"
      },
      "confirmation": {
        "label": "Második érzékelő szükséges",
        "help": "Egyetlen érzékelő nem vált ki riasztást. A zóna egy másik érzékelőjének is jeleznie kell az időablakon belül. Csökkenti a téves riasztásokat egy hibás vagy túlérzékeny érzékelő miatt.",
        "notWithAlwaysOn": "Mindig aktív zónánál nem érhető el, mert az azonnal riaszt.",
        "window": "Megerősítési időablak",
        "note": "Egyetlen jelzést csak az előzmények rögzítenek. A zóna egyetlen ajtóérintkezője önmagában nem vált ki riasztást.",
        "needsTwo": "A kétérzékelős megerősítéshez legalább két érzékelő kell a zónában.",
        "windowRange": "A megerősítési időablaknak 10 és 600 másodperc között kell lennie.",
        "badge": "Második érzékelő {seconds} mp-en belül"
      },
      "deleteZone": "Zóna törlése",
      "sensorsInZone": "Érzékelők ebben a zónában",
      "noSensorsDiscovered": "Még nem találtunk érzékelőt",
      "assignedSensors": "Hozzárendelt érzékelők",
      "sensorCount": "{{count}} érzékelő",
      "sensorCount_one": "{{count}} érzékelő",
      "unassignedDescription": "{{count}} érzékelő nincs egyetlen zónában sem",
      "unassignedDescription_one": "{{count}} érzékelő nincs egyetlen zónában sem",
      "builtin": {
        "entrance": "Bejárat",
        "perimeter": "Külső kerület",
        "interior": "Belső tér",
        "unassigned": "Hozzá nem rendelt"
      },
      "summary": {
        "zones": "Zónák",
        "empty": "Üres zónák",
        "assigned": "Hozzárendelt érzékelők",
        "unassigned": "Hozzá nem rendelt érzékelők",
        "label": "Zónák konfigurációjának összegzése"
      },
      "instant": "Azonnali",
      "modeImpact": "Hatás a módokra",
      "entryDelay": "Belépési késleltetés",
      "deleteDialog": {
        "title": "Zóna törlése",
        "confirm": "Zóna törlése",
        "delays": "Egyéni késleltetési hivatkozások",
        "sensors": "A más zónához nem tartozó érzékelők hozzá nem rendeltté válnak",
        "modes": "Engedélyezett módok használják ezt a zónát",
        "question": "Törli ezt: {{zone}}? A folytatás előtt tekintse át a hatásokat.",
        "result": "Maguk az érzékelők megmaradnak. Egy érzékelő csak akkor válik hozzá nem rendeltté, ha nincs más normál zónatagsága. A riasztási módok és az időzítési beállítások egyébként nem változnak."
      },
      "reviewModes": "Módok áttekintése",
      "customDelay": "{{seconds}} mp egyéni",
      "zoneIdentity": "Zóna azonosítása",
      "manageSensors": "Érzékelők kezelése",
      "assignSensors": "Érzékelők hozzárendelése",
      "modeCount": "{{count}} aktív mód",
      "modeCount_one": "{{count}} aktív mód",
      "notUsedByModesShort": "Módok nem használják",
      "noSensors": "Nincs hozzárendelt érzékelő",
      "expand": "Zóna részleteinek kibontása",
      "entryDelayCount": "{{count}} belépési késleltetéssel",
      "entryDelayCount_one": "{{count}} belépési késleltetéssel",
      "collapse": "Zóna részleteinek összecsukása",
      "emptyState": {
        "title": "Hozza létre az első védelmi zónát",
        "body": "A zónák az érzékelőket olyan területekbe csoportosítják, amelyeket az élesített módok védhetnek. Adjon hozzá most egy zónát, majd rendelje hozzá a megtalált érzékelőket."
      },
      "unassignedEmpty": "Minden megtalált érzékelő hozzá van rendelve",
      "notUsedByModes": "Ezt a zónát egyetlen engedélyezett élesítési mód sem használja.",
      "unassignedHelp": "A még nem hozzárendelt új érzékelők itt jelennek meg.",
      "emptyZoneHelp": "Rendeljen hozzá érzékelőket most, vagy tartsa készenlétben ezt a zónát a jövőbeli eszközökhöz.",
      "modeImpactHelp": "A zóna tagságának módosítása minden olyan engedélyezett módot érint, amely védi ezt a zónát.",
      "sensorPickerHelp": "Válassza ki a zóna által védett érzékelőket. Egy érzékelő több normál zónához is tartozhat.",
      "subtitle": "Rendezze a riasztóérzékelőket átlátható védelmi területekre, és tekintse át, hogyan vesz részt az egyes zónák az élesített módokban.",
      "membershipWarning": "A tagság módosítása {{count}} engedélyezett módot érint, amely használja ezt a zónát. Mentés után tekintse át a védelmüket.",
      "membershipWarning_one": "A tagság módosítása {{count}} engedélyezett módot érint, amely használja ezt a zónát. Mentés után tekintse át a védelmüket.",
      "unassignedWarning": "Ezeknek az érzékelőknek nincs zónájuk, ezért minden élesítési módban számítanak. Válasszon zónát mindegyiknek.",
      "overlapReview": {
        "back": "Vissza",
        "memberships": "Zónák: {{zones}}",
        "confirm": "Megosztott tagság megerősítése",
        "delayConflictTitle": "Egyeztesse a zónakésleltetéseket mentés előtt",
        "title": "Megosztott érzékelőtagság megerősítése",
        "modes": "Potenciálisan érintett módok: {{modes}}",
        "delayConflict": "A(z) {{sensor}} érzékelőnek ellentmondó tényleges késleltetései vannak itt: {{mode}}: {{zones}}.",
        "body": "Ezek az érzékelők már egy másik normál zónához tartoznak. Mentés előtt tekintse át a megosztott védelmet.",
        "warning": "Bármely, megosztott érzékelőt tartalmazó zóna aktiválása védi azt a fizikai érzékelőt. Egy eseményt csak egyszer értékel a rendszer."
      },
      "alsoBelongsTo": "Ide is tartozik: {{zones}}",
      "chooseZone": "Válasszon zónát",
      "elsewhere": {
        "updated": "Ezt a zónát épp most módosították máshol. A módosítások már itt is láthatók.",
        "conflict": "Ezt máshol is módosították: {{changes}}. Mentéskor az Ön változata marad meg.",
        "deleted": "Ezt a zónát máshol törölték. A folytatáshoz zárja be ezt az ablakot."
      },
      "alertOnlyMember": "Most csak jelzés: értesít, de nem indítja el a riasztást. Jelölje be, hogy ebbe a zónába kerüljön.",
      "zoneNameTaken": "Már van „{{name}}” nevű zóna. Válasszon másik nevet."
    },
    "sensorTypes": {
      "door": "Ajtó",
      "contact": "Érintkező",
      "window": "Ablak",
      "pir": "Mozgás (PIR)",
      "motion": "Mozgás",
      "rf": "RF-jel",
      "remote": "Távirányító / gomb",
      "vibration": "Rezgés",
      "smoke": "Füst",
      "co": "Szén-monoxid",
      "water": "Víz",
      "unknown": "Ismeretlen",
      "camera": "Kamera",
      "garage_door": "Garázsajtó",
      "garage": "Garázsajtó",
      "opening": "Nyílás",
      "laser": "Lézersorompó",
      "glass_break": "Üvegtörés",
      "tamper": "Szabotázs",
      "gas": "Gáz",
      "moisture": "Vízszivárgás",
      "leak": "Vízszivárgás",
      "occupancy": "Jelenlét (foglaltság)",
      "presence": "Jelenlét",
      "heat": "Hő",
      "sound": "Hang",
      "safety": "Biztonság"
    },
    "sensors": {
      "title": "Érzékelők",
      "managed": "Kezelt érzékelők",
      "unmanaged": "Nem kezelt érzékelők",
      "integratedRfBridge": "Integrált RF Bridge érzékelők",
      "externalRfBridge": "Külső RF Bridge kompatibilitási érzékelők",
      "external": "Külső érzékelők",
      "custom": "Egyéni érzékelők",
      "externalEventNormalization": "Külső események normalizálása",
      "addSensor": "Érzékelő hozzáadása",
      "promoteToManaged": "Előléptetés kezeltté",
      "resetStats": "Statisztika törlése",
      "clearHistory": "Előzmények törlése",
      "inject": "Beküldés",
      "reportStatistics": "Statisztika jelentése",
      "noCustomSensors": "Még nincs egyéni érzékelő - adjon hozzá egyet lent, vagy előléptetéskor itt jelennek meg.",
      "unmanagedDescription": "{{count}} érzékelőnek van tevékenységelőzménye, de nincs kezelt rekordja",
      "unmanagedDescription_one": "{{count}} érzékelőnek van tevékenységelőzménye, de nincs kezelt rekordja",
      "unmanagedHelp": "van tevékenységelőzménye, de nincs kezelt rekordja",
      "unmanagedBadge": "Nem kezelt",
      "lastSeen": "Utoljára látva",
      "origins": {
        "integratedRfBridge": "RF Bridge belső",
        "externalRfBridge": "RF Bridge külső kompat.",
        "external": "Külső"
      },
      "fields": {
        "sensorId": "Érzékelőazonosító",
        "sensorIdHelp": "Csak kisbetűk, számjegyek és aláhúzások",
        "sensorName": "Érzékelő neve",
        "displayName": "Megjelenített név",
        "stateOverride": "Állapot felülbírálása (opcionális)",
        "stateOverrideHelp": "pl. „open” - hagyja üresen az automatikus észleléshez",
        "alarmStateOverride": "Riasztási állapot felülbírálása (opcionális)",
        "alarmStateOverrideHelp": "Hagyja üresen a jelenlegi riasztási állapot használatához",
        "removeFromZones": "Eltávolítás a zónákból",
        "removeFromZonesHelp": "Távolítsa el ezt az érzékelőt a beállított riasztózónákból.",
        "removeFromHeatmap": "Eltávolítás a hőtérképről",
        "removeFromHeatmapHelp": "Elrejti ezt az érzékelőt a Hőtérképről, miközben a szokásos tevékenységelőzményt megtartja.",
        "clearHistoryHelp": "Véglegesen törli az érzékelő tevékenységelőzményét és hőtérkép-/statisztikai adatait.",
        "eventType": "Eseménytípus",
        "maps": "Leképezések",
        "label": "Címke",
        "haEventType": "HA-eseménytípus",
        "mqttPerSensorTopic": "Érzékelőnkénti állapottopic",
        "mqttGenericSensorEvent": "Általános MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "Ez az érzékelő a megosztott MQTT sensor_event topicon keresztül figyel. A payloadnak tartalmaznia kell ezt az érzékelőazonosítót.",
        "activeOpenPayloads": "Aktív/nyitott payloadok",
        "inactiveClosedPayloads": "Inaktív/zárt payloadok",
        "binarySensorEntityHelp": "Ebben a verzióban csak binary_sensor entitások támogatottak riasztóbemenetként.",
        "sensorType": "Érzékelő típusa"
      },
      "bindings": {
        "entityBindings": "Entitáskötések",
        "noBindings": "Nincs kötés - az érzékelő csak RF-eseményeket kap",
        "addBinding": "Kötés hozzáadása",
        "addEntityBinding": "Entitáskötés hozzáadása",
        "entityBinding": "Entitáskötés",
        "rfBridgeEvent": "RF Bridge esemény",
        "manualOnly": "Csak kézi",
        "entityId": "Entitásazonosító",
        "activeStates": "Aktív állapotok (vesszővel elválasztva)",
        "activeStatesHelp": "Alapértelmezett: „on”",
        "kinds": {
          "ha_entity_state": "Entitáskötés",
          "rf_bridge_event": "RF Bridge esemény",
          "manual": "Csak kézi",
          "mqtt_state": "MQTT állapottopic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT állapottopic",
        "enableBinding": "Kötés engedélyezése",
        "mqttHelp": "Az MQTT-kötések a meglévő MQTT-eszközüzeneteket Home Alarm érzékelőeseményekké alakítják.",
        "topic": "Topic",
        "topicHelp": "A helyettesítő karakterek az 1.1-es verzióban nem támogatottak.",
        "payloadFormatText": "Szöveges payload",
        "payloadFormatJson": "JSON-adattartalom",
        "qos": "QoS",
        "ignoreRetained": "Retained üzenetek figyelmen kívül hagyása",
        "ignoreRetainedHelp": "Ajánlott. A retained MQTT-üzenetek általában nem válthatnak ki riasztást.",
        "retainedCanTriggerAlarm": "A retained üzenetek riasztást válthatnak ki",
        "retainedCanTriggerAlarmHelp": "Csak akkor engedélyezze, ha érti az ismételten lejátszott retained állapotok kockázatát.",
        "openPayloads": "Nyitott payloadok",
        "closedPayloads": "Zárt payloadok",
        "activePayloads": "Aktív payloadok",
        "inactivePayloads": "Inaktív payloadok",
        "wetPayloads": "Nedves payloadok",
        "dryPayloads": "Száraz payloadok",
        "detectedPayloads": "Észlelt payloadok",
        "clearPayloads": "Nincs észlelés payloadok",
        "jsonSensorIdPath": "JSON érzékelőazonosító-útvonal",
        "jsonSensorIdPathHelp": "Ponttal elválasztott útvonal megosztott topicokhoz, például payload.id",
        "jsonStatePath": "JSON állapotútvonal",
        "jsonStatePathHelp": "JSON módban kötelező, például state vagy payload.state",
        "jsonEventPath": "JSON eseményútvonal",
        "jsonEventPathHelp": "Opcionális. Ha jelen van, felülbírálja a származtatott eseményt.",
        "jsonNamePath": "JSON névútvonal",
        "jsonNamePathHelp": "Opcionális megjelenített név felülbírálása, csak előzményekhez/naplózáshoz.",
        "matchSensorId": "Érzékelőazonosító egyeztetése",
        "matchSensorIdHelp": "Megosztott JSON topicokhoz ajánlott, hogy egy topic több kezelt érzékelőt tudjon táplálni.",
        "retainedWarning": "Ne engedje, hogy a retained üzenetek riasztást váltsanak ki, hacsak kifejezetten nem akarja, hogy az ismételten lejátszott retained állapot belépjen a riasztási csatornába.",
        "validation": {
          "entityIdRequired": "Az entitásazonosító kötelező",
          "topicRequired": "A topic kötelező",
          "wildcardsNotSupported": "Az MQTT helyettesítő karakterek itt még nem támogatottak",
          "invalidQos": "A QoS értéke 0, 1 vagy 2 lehet",
          "payloadMappingRequired": "Szöveges módhoz adjon meg legalább egy payload-leképezést",
          "jsonStatePathRequired": "A JSON állapotútvonal kötelező",
          "payloadMappingOverlap": "Ugyanaz a normalizált érték nem jelenthet egyszerre aktívat és inaktívat: {{values}}",
          "invalidNumber": "Adjon meg egy egész számot 0 és {{max}} között."
        },
        "editBinding": "Kötés szerkesztése",
        "normalization": "Payload normalizálása",
        "trimWhitespace": "Környező szóközök levágása",
        "trimWhitespaceHelp": "Egyeztetés előtt eltávolítja a szóközöket, tabulátorokat és sorvégeket.",
        "normalizeLineEndings": "Sorvégek normalizálása",
        "normalizeLineEndingsHelp": "A Windows és Unix sorvégeket egységesen kezeli.",
        "caseSensitive": "Kis- és nagybetűk megkülönböztetése",
        "caseSensitiveHelp": "Ha engedélyezve van, az ON és az on különböző payload.",
        "stripSurroundingQuotes": "Egyező környező idézőjelek eltávolítása",
        "stripSurroundingQuotesHelp": "Speciális kompatibilitási lehetőség olyan eszközökhöz, amelyek szó szerinti idézőjeleket is küldenek.",
        "unknownPayloadPolicy": "Ismeretlen payload kezelése",
        "rejectKeepState": "Elutasítás, az érzékelő jelenlegi állapotának megtartásával",
        "removeKeepsSensor": "A kötés eltávolítása megtartja a kezelt érzékelőt, és fenntartja az érzékelőazonosítót. Az érzékelő eltávolításához és az azonosító felszabadításához használja az Érzékelő törlése lehetőséget.",
        "autoClearSeconds": "Visszaállás ennyi idő után (másodperc)",
        "burstAndHealth": "Ismétlések és felügyelet",
        "retriggerSeconds": "Ismétlési időablak (másodperc)",
        "supervisionHours": "Hiány jelentése ennyi idő után (óra)",
        "presetHealth": "A vezetett beállítás ezeket is beállítja: {{fields}}.",
        "supervisionHoursHelp": "Az érzékelőt némának jelöli, és értesít, ha ennyi ideig semmi sem érkezik. A 0 vagy az üres érték kikapcsolja.",
        "autoClearSecondsHelp": "Csak kiváltáskor jelentő érzékelőknél: ennyi idő után visszatér a nyugalmi állapotba. Figyelmen kívül marad, ha az érzékelő saját nyugalmi értéket jelent.",
        "retriggerSecondsHelp": "Ugyanannak az aktív üzenetnek az ezen az időablakon belüli ismétlései egy eseménynek számítanak. Hasznos azoknál az RF-érzékelőknél, amelyek a kódjukat többször elküldik.",
        "entityMissing": "A Home Assistantban nincs {{entity}} nevű entitás. Ellenőrizze az írásmódot. Amíg nem létezik, ez az érzékelő nem véd semmit."
      },
      "dialogs": {
        "injectEvent": "Esemény beküldése",
        "injectHelp": "Kézzel beküld egy érzékelőeseményt a riasztási csatornába, mintha az érzékelő kiváltott volna.",
        "resetStatsHelp": "Ez nullázza a(z) {{name}} elemzési adatait. A tevékenységi előzmények érintetlenek és böngészhetők maradnak.",
        "clearHistoryWarning": "Ez véglegesen törli az érzékelő összes tevékenységnapló-bejegyzését minden dátumra. Ez nem vonható vissza. A statisztikák is nullázódnak.",
        "clearHistoryCannotUndo": "Ez véglegesen törli az érzékelő összes tevékenységnapló-bejegyzését minden dátumra. Ez nem vonható vissza.",
        "typeSensorNameToConfirm": "A megerősítéshez írja be az érzékelő nevét",
        "deleteSensor": "Érzékelő törlése",
        "deleteWarning": "Eltávolítja a(z) {{name}} kezelt rekordját. A tevékenységi előzmények megmaradnak, hacsak lent kifejezetten nem törli őket."
      },
      "actions": {
        "injecting": "Beküldés...",
        "clearAllHistory": "Teljes előzmény törlése",
        "addMqttSensor": "MQTT-érzékelő hozzáadása",
        "addCustomSensor": "Egyéni érzékelő hozzáadása",
        "addHaEntitySensor": "HA-entitásérzékelő hozzáadása",
        "addFromDevices": "Hozzáadás az Eszközökből",
        "openRfBridge": "RF Bridge megnyitása",
        "promoteToMqtt": "Előléptetés MQTT-vé",
        "promoteToCustom": "Előléptetés egyénivé",
        "promoteToHaEntity": "Előléptetés HA-entitássá",
        "configureMqttBinding": "MQTT-kötés beállítása",
        "configureEntityBinding": "Entitáskötés beállítása",
        "injectAccepted": "Az érzékelőesemény feldolgozásra elfogadva."
      },
      "validation": {
        "sensorIdRequired": "Az érzékelőazonosító kötelező",
        "sensorIdFormat": "Az azonosítónak kisbetűkből, számjegyekből vagy aláhúzásokból kell állnia",
        "sensorNameRequired": "Az érzékelő neve kötelező",
        "sensorIdExists": "Ilyen azonosítóval már létezik érzékelő",
        "injectFailed": "A beküldés sikertelen",
        "nameDoesNotMatch": "A név nem egyezik - a megerősítéshez pontosan írja be az érzékelő nevét",
        "nameDoesNotMatchClearHistory": "A név nem egyezik - az előzmények törléséhez pontosan írja be az érzékelő nevét",
        "labelRequired": "A címke kötelező",
        "eventTypeRequired": "Az eseménytípus kötelező",
        "sensorIdMappingRequired": "A sensor_id mezőleképezés kötelező - a rendszernek azonosítania kell az érzékelőt",
        "binarySensorRequired": "Riasztóbemenethez használjon binary_sensor entitást"
      },
      "externalEventHelp": "Képezze le az egyéni HA-eseménytípusokat a riasztási csatornába azzal, hogy meghatározza, mely beérkező eseménymezők felelnek meg a sensor_id-nek, névnek, típusnak és állapotnak. A le nem képezett mezők biztonságos tartalékértékeket használnak.",
      "noExternalEventSources": "Nincs beállított külső eseményforrás.",
      "externalSources": {
        "notes": {
          "sensorId": "Azonosítja az érzékelőt",
          "sensorName": "Üresen az érzékelő azonosítóját használja",
          "state": "Például motion vagy open; üres is lehet",
          "time": "Üresen az aktuális időt használja",
          "unused": "Az eseménnyel együtt tárolódik, de a riasztó nem használja"
        },
        "add": "Külső eseményforrás hozzáadása",
        "edit": "Külső eseményforrás szerkesztése"
      },
      "sections": {
        "integratedRfBridge": "Integrált RF Bridge érzékelők",
        "integratedRfBridgeDesc": "Az integrált RF Bridge párosítási és importálási folyamata által birtokolt érzékelők.",
        "mqtt": "MQTT-érzékelők",
        "mqttDesc": "Az általános MQTT sensor_event payloadokkal vagy az érzékelőnkénti MQTT állapottopic-kötésekkel vezérelt érzékelők.",
        "haEntity": "HA-entitásérzékelők",
        "haEntityDesc": "Riasztóbemenetként kötött Home Assistant binary_sensor entitások.",
        "custom": "Egyéni érzékelők",
        "customDesc": "Kézi, helyőrző, teszt vagy külső integrációs érzékelők, amelyek nem tartoznak külön forráskezelőhöz.",
        "unmanaged": "Nem kezelt érzékelők",
        "unmanagedDesc": "Tevékenységelőzménnyel rendelkező, de kezelt rekord nélküli érzékelők.",
        "externalNormalization": "Külső események normalizálása",
        "externalNormalizationDesc": "Képezze le az egyéni Home Assistant eseménytípusokat a riasztási csatornába azzal, hogy meghatározza, mely beérkező eseménymezők felelnek meg az érzékelőazonosítónak, névnek, típusnak, állapotnak és eseménynek."
      },
      "empty": {
        "noRfBridgeSensors": "Nincs integrált RF Bridge érzékelő. Párosítson vagy importáljon érzékelőket az RF Bridge lapon.",
        "noMqttSensors": "Még nincs MQTT-érzékelő.",
        "noHaEntitySensors": "Nincs HA-entitásérzékelő. Adjon hozzá egyet az Eszközök -> Riasztóbemenetek menüpontban.",
        "noCustomSensors": "Még nincs egyéni érzékelő."
      },
      "warnings": {
        "rfBridgeDisabled": "Az integrált RF Bridge le van tiltva. A meglévő RF-érzékelők továbbra is elérhetők az előzményekhez, zónákhoz és beállításokhoz, de az élő RF-bevitel le van tiltva.",
        "mqttDisabled": "Az MQTT Bridge le van tiltva. A meglévő MQTT-érzékelők tárolva vannak, de nem kapnak MQTT-frissítéseket."
      },
      "details": {
        "genericMqttSensorEvent": "Általános MQTT sensor_event forrás",
        "entity": "Entitás",
        "rfBridgeBinding": "RF Bridge-kötés",
        "sourceHint": "Forrás",
        "format": "Formátum"
      },
      "badges": {
        "haEntityExposed": "HA-entitásként közzétéve",
        "internalOnly": "Csak belső"
      },
      "delete": {
        "title": "Érzékelő törlése",
        "description": "Véglegesen törli ezt: {{name}} ({{id}}), és minden aktív kötését.",
        "dependencies": "Érintett aktív konfiguráció",
        "bindingsRemoved": "{{count}} kötés eltávolításra kerül.",
        "bindingsRemoved_one": "{{count}} kötés eltávolításra kerül.",
        "membershipsRemoved": "{{count}} zóna- vagy módtagság eltávolításra kerül.",
        "membershipsRemoved_one": "{{count}} zóna- vagy módtagság eltávolításra kerül.",
        "rulesDisabled": "{{count}} Érzékelőjelzés- vagy receptszabály letiltásra kerül.",
        "rulesDisabled_one": "{{count}} Érzékelőjelzés- vagy receptszabály letiltásra kerül.",
        "historyPreserved": "A korábbi tevékenység és az elemzések olvashatók maradnak.",
        "releaseId": "A(z) {{id}} érzékelőazonosító azonnal újra felhasználható lesz.",
        "confirm": "Érzékelő törlése",
        "success": "A(z) {{name}} törölve. A(z) {{id}} azonosító mostantól elérhető.",
        "failed": "Az érzékelőt nem sikerült törölni.",
        "instanceMismatch": "Ez az érzékelő a párbeszédablak megnyitása után megváltozott. Törlés előtt frissítsen.",
        "idNowAvailable": "A(z) {{id}} azonosító mostantól elérhető."
      },
      "help": {
        "openAria": "Érzékelők súgójának megnyitása",
        "links": {
          "custom": "Hogyan működnek az egyéni érzékelők",
          "ha": "Hogyan működnek a Home Assistant entitásérzékelők",
          "rf": "Hogyan működik az RF-érzékelők tulajdonlása",
          "mqtt": "Hogyan működnek az MQTT-érzékelők kötései",
          "unmanaged": "Nem kezelt tevékenységforrások áttekintése",
          "externalEvents": "Hogyan működik a külső események normalizálása"
        },
        "panelDescription": "Kezelje az érzékelők azonosítását, forráskötéseit, riasztásban való részvételét és diagnosztikáját RF-, MQTT-, Home Assistant- és egyéni integrációk között."
      },
      "modern": {
        "filters": {
          "custom": "Egyéni",
          "all": "Mind",
          "unmanaged": "Nem kezelt",
          "event_mappings": "Eseményleképezések",
          "source": "Szűrés forrás szerint",
          "status": "Szűrés állapot szerint",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zóna",
          "origin": "Eredet",
          "policy": "Szabályzat",
          "bindings": "Kötések",
          "currentState": "Jelenlegi állapot",
          "bindingHealth": "A kötés állapota",
          "activeModes": "Aktív ezekben a módokban",
          "sourceBinding": "Forrás és kötés",
          "participation": "Részvétel a riasztásban",
          "zoneModes": "Hatás a zónákra és módokra",
          "identity": "Azonosítás és részvétel",
          "normalPolicy": "Normál részvétel a riasztásban"
        },
        "title": "Érzékelők",
        "summary": {
          "enabled": "Engedélyezve",
          "disabled": "Letiltva",
          "unassigned": "Hozzá nem rendelt",
          "alertOnly": "Csak jelzés",
          "label": "Érzékelők összegzése",
          "attention": "Figyelmet igényel",
          "total": "Kezelt érzékelők"
        },
        "status": {
          "enabled": "Engedélyezve",
          "disabled": "Letiltva",
          "alert_only": "Csak jelzés",
          "unassigned": "Hozzá nem rendelt",
          "all": "Minden állapot",
          "needs_attention": "Figyelmet igényel"
        },
        "actions": {
          "configure": "Beállítás",
          "openRf": "RF Bridge megnyitása",
          "openMqtt": "MQTT-kezelő megnyitása",
          "openZones": "Zónák megnyitása",
          "openModes": "Módok megnyitása",
          "openAlerts": "Érzékelőjelzések megnyitása",
          "more": "További érzékelőműveletek",
          "expand": "Érzékelő részleteinek kibontása",
          "collapse": "Érzékelő részleteinek összecsukása",
          "addMapping": "Leképezés hozzáadása",
          "splitCameraChannel": "Külön érzékelő",
          "channelSplit": "Az észlelés külön érzékelőbe került. Rendelje hozzá a zónát a Zónák között."
        },
        "badges": {
          "alertOnly": "Csak jelzés",
          "unassigned": "Hozzá nem rendelt"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT-érzékelők",
            "description": "Általános MQTT-eseményekkel vagy állapottopic-kötésekkel vezérelt érzékelők."
          },
          "custom": {
            "title": "Egyéni érzékelők",
            "description": "A RUBISE által közvetlenül kezelt kézi és külső integrációs érzékelők."
          },
          "unmanaged": {
            "title": "Nem kezelt érzékelők",
            "description": "Olyan tevékenységrekordok, amelyeknek még nincs kezelt érzékelőazonosítójuk."
          },
          "attention": "{{count}} igényel figyelmet",
          "attention_one": "{{count}} igényel figyelmet",
          "ha_entity": {
            "title": "Home Assistant entitásérzékelők",
            "description": "Riasztóbemenetként kötött Home Assistant entitások."
          },
          "integrated_rf_bridge": {
            "title": "Integrált RF Bridge érzékelők",
            "description": "Az integrált RF Bridge tulajdonában lévő párosított érzékelők."
          },
          "event_mappings": {
            "title": "Külső események normalizálása",
            "description": "Leképezések, amelyek az egyéni Home Assistant eseményeket normalizált érzékelőtevékenységgé alakítják."
          },
          "count": "{{count}} elem",
          "count_one": "{{count}} elem",
          "camera": {
            "title": "Kameraérzékelők",
            "description": "A központi érzékelőcsatornán keresztül kezelt kameraészlelések."
          }
        },
        "pairRf": "RF-érzékelő párosítása",
        "search": "Érzékelők keresése",
        "addMqtt": "MQTT-érzékelő hozzáadása",
        "health": {
          "healthy": "A kötés rendben van",
          "available": "Az entitás elérhető",
          "sourceUnavailable": "A forrás nem elérhető",
          "manual": "Nincs automatikus kötés",
          "missingBinding": "A szükséges kötés hiányzik",
          "deviceIssue": "Az eszköz figyelmet igényel"
        },
        "lastActivity": "Utolsó tevékenység: {{value}}",
        "empty": {
          "noMatchesTitle": "Nincs egyező érzékelő",
          "noMappings": "Egyetlen külső eseményleképezés sem felel meg a jelenlegi szűrőknek.",
          "noUnmanaged": "Egyetlen nem kezelt tevékenységrekord sem felel meg a jelenlegi szűrőknek.",
          "noMatches": "Módosítsa a keresést vagy a szűrőket, vagy adjon hozzá érzékelőt ehhez a forráshoz."
        },
        "subtitle": "Kezelje az érzékelők azonosítását, forráskötéseit, riasztásban való részvételét, zónáit, tevékenységét és diagnosztikáját.",
        "addSensor": "Érzékelő hozzáadása",
        "addFromHa": "Hozzáadás a Home Assistantból",
        "addCustom": "Egyéni érzékelő hozzáadása"
      },
      "guidedTest": {
        "setup": {
          "zones": "Zónák",
          "sensors": "Érzékelők",
          "phases": "Tesztfázisok",
          "name": "Munkamenet neve",
          "duration": "Munkamenet időtartama",
          "namePlaceholder": "Telepítési teszt",
          "noMode": "Nincs referenciamód",
          "session": "Tesztmunkamenet beállítása",
          "mode": "Referencia élesítési mód",
          "acknowledge": "Tudomásul veszem, hogy ez árnyékteszt, és az éles riasztó hatástalanítva marad.",
          "readers": "Hitelesítőolvasók",
          "notificationTarget": "Értesítési cél",
          "credentials": "Hitelesítők és olvasók",
          "actionTargets": "Művelet- és sziréna-célok",
          "outputs": "Értesítések és kimenetek",
          "credentialsHelp": "Válassza ki azokat a valódi hitelesítőket és olvasókat, amelyeket az árnyékmunkamenet alatt használni lehet.",
          "outputsHelp": "Válasszon opcionális értesítési és kimeneti célokat. Az értesítések a szokásos kézbesítési csatornát használják. A kiválasztott kimenet csak kifejezett megerősítés és rendszergazdai PIN-engedélyezés után fut.",
          "sessionType": "Munkamenet típusa",
          "presets": "Gyors tesztelőbeállítások"
        },
        "metrics": {
          "passed": "Sikeres",
          "attention": "Figyelmet igényel",
          "total": "Kiválasztva",
          "progress": "Előrehaladás",
          "credentials": "Megfigyelt hitelesítők"
        },
        "actions": {
          "pause": "Szünet",
          "resume": "Folytatás",
          "start": "Teszt indítása",
          "finish": "Teszt befejezése",
          "sessions": "Tesztmunkamenetek",
          "run": "Vezetett teszt futtatása",
          "inaccessible": "Megjelölés elérhetetlenként",
          "needsReview": "Áttekintést igényel",
          "retest": "Újratesztelés",
          "skip": "Kihagyás",
          "sendNotification": "Tesztértesítés küldése",
          "testOutput": "Célzott teszt futtatása",
          "adminPin": "Rendszergazdai PIN",
          "liveTitle": "Célzott élő kimeneti teszt",
          "rehearseDelays": "Árnyék-késleltetési próba futtatása",
          "none": "Ehhez a munkamenethez nem választottak ki művelet- vagy sziréna-célt.",
          "confirmOutput": "Lefuttat egy célzott élő tesztet a következővel: {target}? A kiválasztott eszköz kapcsolhat, megszólalhat vagy mozoghat. A riasztó állapota nem változik.",
          "liveWarning": "Ez az opcionális teszt aktiválhatja a kiválasztott eszközt. Kifejezett megerősítést és rendszergazdai PIN-kódot igényel. Soha nem élesíti és nem hatástalanítja a RUBISE-t."
        },
        "tabs": {
          "reports": "Jelentések",
          "session": "Tesztmunkamenet"
        },
        "phases": {
          "delays": "Késleltetések áttekintése",
          "review": "Záró áttekintés",
          "credentials": "Hitelesítők tesztje",
          "walk_test": "Érzékelők bejárási tesztje",
          "notifications": "Értesítések áttekintése",
          "actions": "Műveletek és kimenetek áttekintése"
        },
        "events": "Megfigyelt események",
        "title": "Vezetett riasztópróba",
        "session": {
          "expires": "A munkamenet lejár: {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Ebben a munkamenetben nem volt biztonságosan elérhető.",
          "reviewed": "Árnyék módban áttekintve; szabályozott élő megerősítésre még szükség lehet."
        },
        "waiting": "Várakozás fizikai érzékelőtevékenységre...",
        "reports": {
          "empty": "Még nincsenek elérhető vezetett tesztjelentések.",
          "json": "JSON letöltése",
          "csv": "CSV letöltése"
        },
        "shadow": {
          "title": "Árnyékteszt: az éles riasztó hatástalanítva marad",
          "body": "A kiválasztott fizikai érzékelők és hitelesítők eseményeit a rendszer megfigyeli anélkül, hogy belépési késleltetést indítana, riasztást váltana ki, recepteket futtatna vagy hardvert vezérelne."
        },
        "notReady": "A teszt nem indítható el, amíg az előkészültségi ellenőrzések át nem mennek.",
        "errors": {
          "acknowledge": "Indítás előtt vegye tudomásul az árnyékteszt biztonsági korlátozását.",
          "popupBlocked": "A böngésző letiltotta a nyomtatási ablakot. Engedélyezze a felugró ablakokat a Home Assistanthoz, és próbálja újra."
        },
        "phaseHelp": {
          "review": "A jelentés befejezése előtt erősítse meg az eredményeket, a korlátozásokat és a további teendőket.",
          "delays": "Tekintse át a kiválasztott mód belépési és kilépési időzítését élő visszaszámlálás indítása nélkül.",
          "actions": "Tekintse át a szirénákat, relékat, MQTT-t, ESPHome-ot és a recept-kimeneteket. Ez az árnyékmunkamenet nem aktiválja őket.",
          "notifications": "Tekintse át az útvonalakat, és használja a meglévő szabályozott értesítési tesztet, ha kézbesítés-ellenőrzésre van szükség.",
          "credentials": "Mutassa be a jóváhagyott hitelesítőket a szokásos olvasókon. A leolvasást a rendszer megfigyeli, de riasztási művelet nem fut.",
          "walk_test": "Aktiválja a kiválasztott fizikai érzékelőket. Az érintkezőket ki kell nyitni és be kell zárni; a mozgásérzékelőknek egy aktiválás elég."
        },
        "subtitle": "Ellenőrizze az érzékelőket, hitelesítőket, késleltetéseket, értesítéseket és kimeneteket szabályozott árnyékmunkamenetben.",
        "status": {
          "passed": "Sikeres",
          "needs_review": "Áttekintést igényel",
          "skipped": "Kihagyva",
          "active": "Aktív",
          "paused": "Szüneteltetve",
          "cancelled": "Megszakítva",
          "expired": "Lejárt",
          "failed": "Sikertelen",
          "unavailable": "Nem elérhető",
          "denied": "Elutasítva",
          "waiting": "Várakozik",
          "starting": "Indul",
          "completed": "Befejezve",
          "recognized": "Felismerve",
          "in_progress": "Folyamatban",
          "inaccessible": "Elérhetetlen",
          "idle": "Nem fut"
        },
        "event": {
          "pause": "A teszt szünetel",
          "start": "A teszt elindult",
          "resume": "A teszt folytatódott",
          "finish": "A teszt befejeződött",
          "cancel": "A teszt megszakadt",
          "skip": "Érzékelő kihagyva",
          "credential_observed": "Hitelesítő megfigyelve",
          "phase_result": "Fázis eredménye rögzítve",
          "retest_sensor": "Érzékelő újratesztelése elindult",
          "sensor_observed": "Fizikai érzékelő megfigyelve",
          "needs_review": "Érzékelő áttekintésre megjelölve",
          "observation_ignored": "Nem biztonságos megfigyelés figyelmen kívül hagyva",
          "inaccessible": "Érzékelő elérhetetlennek jelölve",
          "out_of_scope_sensor_observed": "Hatókörön kívüli érzékelő biztonságosan megfigyelve"
        },
        "unknownReader": "Ismeretlen olvasó",
        "confirm": {
          "finish": "Befejezi ezt a vezetett tesztet, és létrehozza a jelentését?",
          "cancel": "Megszakítja ezt a vezetett tesztet? A már összegyűjtött megfigyelések megmaradnak a jelentésében.",
          "finishIncomplete": "{{count}} kiválasztott érzékelő még hiányos. Befejezi a tesztet, és figyelmet igénylőként rögzíti őket?",
          "finishIncomplete_one": "{{count}} kiválasztott érzékelő még hiányos. Befejezi a tesztet, és figyelmet igénylőként rögzíti őket?"
        },
        "credentials": {
          "waiting": "Mutasson be egy valódi hitelesítőt egy beállított olvasón. A felismerés rögzítésre kerül, de riasztási művelet nem fut."
        },
        "presets": {
          "credentials": "Hitelesítők és olvasók",
          "full_installation": "Teljes telepítés",
          "sensors": "Minden riasztóérzékelő",
          "notifications": "Csak értesítések",
          "actions": "Csak szirénák és műveletek"
        },
        "sessionTypes": {
          "selected_sensors": "Kiválasztott érzékelők",
          "selected_zones": "Kiválasztott zónák",
          "full_installation": "Teljes telepítés",
          "failed_items_retest": "Sikertelen elemek újratesztelése",
          "post_maintenance": "Karbantartás utáni ellenőrzés"
        },
        "delays": {
          "exit": "Kilépési késleltetés",
          "entry": "Belépési késleltetés",
          "trigger": "Kiváltási késleltetés",
          "mode": "Referenciamód",
          "noMode": "A munkamenet létrehozásakor válasszon referenciamódot az időzítési konfiguráció begyakorlásához."
        },
        "readiness": {
          "warningTitle": "Készenléti figyelmeztetés",
          "session_already_active": "Egy vezetett tesztmunkamenet már aktív.",
          "alarm_not_disarmed": "Vezetett teszt indítása előtt hatástalanítsa a riasztót.",
          "system_restore_active": "Várja meg, amíg a rendszer-visszaállítás befejeződik.",
          "rf_pairing_active": "Az RF-párosítás aktív, és hatással lehet az érzékelők megfigyelésére.",
          "sos_incident_active": "Teszt előtt oldja meg az aktív SOS- vagy kényszereseményt.",
          "alarm_transition_or_incident_active": "Várja meg, amíg az aktív riasztási átmenet vagy esemény befejeződik.",
          "credential_enrollment_active": "A hitelesítők regisztrálása aktív, és hatással lehet a hitelesítők megfigyelésére."
        },
        "notifications": {
          "none": "Ehhez a munkamenethez nem választottak ki értesítési célt."
        }
      },
      "mqttHealth": {
        "turnOn": "Bekapcsolás",
        "online": "Online",
        "offline": "Offline",
        "silent": "Néma",
        "tamper": "Szabotázs",
        "connection": "Kapcsolat",
        "unknown": "Ismeretlen",
        "batteryLabel": "Akkumulátor",
        "refresh": "Frissítés",
        "signal": "Jel",
        "lastMessage": "Utolsó üzenet",
        "state": "Állapot: {{value}}",
        "title": "MQTT-eszköz",
        "recent": "Legutóbbi üzenetek",
        "battery": "Akkumulátor {{value}}%",
        "subscribed": "A topic figyelése",
        "batteryLow": "Alacsony akkumulátor {{value}}%",
        "importZigbee2mqtt": "Importálás a Zigbee2MQTT-ből",
        "notReported": "Az eszköz nem jelenti",
        "listenFailed": "A figyelést nem sikerült elindítani.",
        "listen": "A következő üzenet figyelése",
        "listening": "Figyelés 2 percig. Váltsa ki most az érzékelőt.",
        "noRecent": "Nincs legutóbbi üzenet. Használja a Figyelést, majd váltsa ki az érzékelőt.",
        "inputOff": "Az MQTT-érzékelőbemenet ki van kapcsolva. Az MQTT-érzékelőket figyelmen kívül hagyja a rendszer, amíg be nem kapcsolja."
      }
    },
    "sensorAlerts": {
      "title": "Érzékelőjelzések",
      "rules": "Szabályok",
      "addRule": "Szabály hozzáadása",
      "enable": "Érzékelőjelzések engedélyezése",
      "enableDescription": "Értesítések küldése, ha egyes érzékelők a riasztáson kívül aktiválódnak",
      "noRules": "Nincs beállított szabály. Adjon hozzá szabályt, hogy jelzéseket kapjon az egyes érzékelőktől.",
      "addRuleDialog": "Érzékelőjelzés-szabály hozzáadása",
      "editRuleDialog": "Érzékelőjelzés-szabály szerkesztése",
      "deleteRule": "Szabály törlése",
      "monitoring": {
        "title": "Home Assistant binary sensor jelzések",
        "description": "A Home Assistant binary sensor jelzések értesítik, ha a kiválasztott érzékelők tevékenységet észlelnek, akkor is, ha a riasztó hatástalanítva van. Nem váltanak ki riasztást, és nem változtatják meg a riasztó állapotát.",
        "notAlarm": "A Home Assistant binary sensor jelzések függetlenek a riasztó élesítésétől. Értesítéseket és eseményeket küldenek, de nem váltanak ki riasztást."
      },
      "tabs": {
        "rules": "Szabályok",
        "active": "Legutóbbi jelzések",
        "settings": "Beállítások"
      },
      "actions": {
        "addRule": "Jelzési szabály hozzáadása",
        "addMonitoringAlert": "Home Assistant binary sensor jelzés hozzáadása",
        "addRuleShort": "Szabály hozzáadása",
        "test": "Teszt",
        "edit": "Szerkesztés",
        "delete": "Törlés",
        "acknowledge": "Tudomásulvétel",
        "mute": "Némítás 1 órára",
        "muteUntilCleared": "Némítás a lezárásig",
        "save": "Mentés",
        "cancel": "Mégse",
        "createAlert": "Jelzés létrehozása",
        "selectSensors": "Érzékelők kiválasztása",
        "selectZones": "Zónák kiválasztása",
        "selectTargets": "Célok kiválasztása",
        "advancedSettings": "Speciális beállítások",
        "saveSelection": "Kijelölés mentése",
        "saveTargets": "Célok mentése",
        "saveAdvanced": "Speciális beállítások mentése",
        "addSensorAlert": "Jelzési szabály hozzáadása",
        "refreshHelp": "Érzékelőjelzés-szabályok és a legutóbbi jelzések állapotának újratöltése"
      },
      "dialog": {
        "addTitle": "Érzékelőjelzés hozzáadása",
        "editTitle": "Érzékelőjelzés szerkesztése",
        "subtitle": "Értesítés küldése, ha a kiválasztott érzékelők vagy zónák aktívvá válnak. Ez nem vált ki riasztást.",
        "selectSensorsTitle": "Érzékelők kiválasztása",
        "selectTargetsTitle": "Értesítési célok kiválasztása",
        "advancedTitle": "Speciális beállítások",
        "selectMonitoringSensorsTitle": "Figyelő érzékelők kiválasztása"
      },
      "alertTypes": {
        "default": {
          "title": "Alapértelmezett - bármilyen érzékelőtevékenység",
          "description": "Értesítés, ha a kiválasztott érzékelők állapota változik vagy aktívvá válnak."
        },
        "activity": {
          "title": "Tevékenység észlelve",
          "description": "Mozgás-, jelenlét-, rezgés-, foglaltság- és hangérzékelőkhöz."
        },
        "opened": {
          "title": "Ajtó/ablak kinyitva",
          "description": "Ajtókhoz, ablakokhoz, kapukhoz, garázsajtókhoz és postaládaérzékelőkhöz."
        },
        "leftOpen": {
          "title": "Nyitva maradt",
          "description": "Értesítés, ha egy ajtó, ablak, kapu vagy garázsajtó túl sokáig nyitva marad."
        },
        "safety": {
          "title": "Biztonsági észlelés",
          "description": "Vízszivárgás-, füst-, CO-, gáz-, hő- és biztonsági érzékelőkhöz."
        },
        "deviceHealth": {
          "title": "Az eszköz figyelmet igényel",
          "description": "Alacsony akkumulátor, szabotázs, probléma, nem elérhető vagy elavult érzékelőkhöz."
        },
        "unavailable": {
          "title": "Az érzékelő nem elérhető",
          "description": "Értesítés, ha a kiválasztott érzékelők nem elérhetők maradnak."
        },
        "silent": {
          "title": "Az érzékelő túl sokáig néma",
          "description": "Értesítés, ha a kiválasztott érzékelők túl rég nem jelentettek."
        },
        "custom": {
          "title": "Egyéni bináris jelzés",
          "description": "Válassza ki kézzel a kiváltási viselkedést."
        }
      },
      "steps": {
        "template": "Sablon kiválasztása"
      },
      "fields": {
        "ruleName": "Szabály neve",
        "sensors": "Érzékelők",
        "targets": "Célok",
        "zones": "Zónák",
        "eventTypes": "Eseménytípusok",
        "onlySpecificModes": "Csak adott módokban",
        "notifyGroups": "Csoportok értesítése",
        "notifySpecificDevices": "Adott eszközök értesítése",
        "cooldown": "Várakozási idő",
        "cooldownSeconds": "Várakozási idő (másodperc)",
        "ruleEnabled": "Szabály engedélyezve",
        "sensor": "Érzékelő",
        "trigger": "Kiváltó",
        "duration": "Időtartam (másodperc)",
        "noActivityDuration": "Tevékenység nélküli időtartam (másodperc)",
        "notificationGroups": "Értesítési csoportok",
        "repeat": "Értesítések ismétlése",
        "repeatInterval": "Ismétlési időköz",
        "notifyOnClear": "Értesítés visszaálláskor",
        "title": "Jelzés neve",
        "message": "Egyéni üzenet",
        "messagePreview": "Üzenet előnézete",
        "fireEvents": "Home Assistant események kiváltása",
        "defaultGroup": "Alapértelmezett értesítési csoport",
        "showAcknowledged": "Tudomásul vett jelzések megjelenítése",
        "severity": "Súlyosság",
        "category": "Kategória",
        "alertType": "Jelzés típusa",
        "searchSensors": "Érzékelők keresése...",
        "notify": "Értesítés",
        "summary": "Összegzés",
        "advancedOptions": "Speciális beállítások",
        "notifyWhen": "Értesítés, amikor",
        "waitBeforeNotifying": "Várakozás értesítés előtt",
        "activeStates": "Aktív állapotok",
        "clearStates": "Nyugalmi állapotok",
        "alarmStateCondition": "Csak ha a riasztó",
        "groups": "Csoportok",
        "mobileDevices": "Mobileszközök",
        "customEventTargets": "Egyéni eseménycélok",
        "sendTo": "Küldés ide",
        "off": "Ki",
        "source": "Forrás",
        "schedule": "Ütemezés",
        "searchZones": "Zónák keresése",
        "devices": "Eszközök",
        "modeFilter": "Módszűrő",
        "searchMonitoringSensors": "Figyelő érzékelők keresése",
        "unknownBinaryClass": "Ismeretlen bináris osztály"
      },
      "types": {
        "specificSensors": "Adott érzékelők",
        "zone": "Zóna"
      },
      "eventTypes": {
        "any": "Bármilyen esemény",
        "motion": "Mozgás",
        "contact": "Érintkező (nyit/zár)",
        "signal": "Jelvesztés",
        "vibration": "Rezgés",
        "smoke": "Füst",
        "co": "CO",
        "water": "Víz",
        "activity": "Tevékenység"
      },
      "categories": {
        "activity": "Tevékenység",
        "safety": "Biztonság",
        "maintenance": "Karbantartás",
        "perimeter": "Külső kerület",
        "deviceHealth": "Eszköz állapota",
        "custom": "Egyéni"
      },
      "severity": {
        "info": "Infó",
        "warning": "Figyelmeztetés",
        "critical": "Kritikus",
        "emergency": "Vészhelyzet"
      },
      "templates": {
        "activityDetected": {
          "title": "Tevékenység észlelve",
          "description": "Mozgás-, foglaltság-, rezgés-, hang- vagy jelenléttevékenységhez használja."
        },
        "opened": {
          "title": "Ajtó/ablak kinyitva",
          "description": "Ajtókhoz, ablakokhoz, nyílásokhoz és garázsajtókhoz használja."
        },
        "leftOpen": {
          "title": "Nyitva maradt",
          "description": "Értesítés, ha egy ajtó, ablak vagy nyílás egy ideig aktív marad."
        },
        "waterLeak": {
          "title": "Vízszivárgás",
          "description": "Kritikus jelzés szivárgás- vagy nedvességérzékelőkhöz."
        },
        "smokeFire": {
          "title": "Füst / tűz",
          "description": "Vészhelyzeti jelzés füst- vagy hőérzékelőkhöz."
        },
        "coGas": {
          "title": "CO / gáz",
          "description": "Vészhelyzeti jelzés szén-monoxid- vagy gázérzékelőkhöz."
        },
        "tamperDetected": {
          "title": "Szabotázs észlelve",
          "description": "Kritikus jelzés szabotázs- vagy problémaérzékelőkhöz."
        },
        "batteryLow": {
          "title": "Alacsony akkumulátor",
          "description": "Karbantartási jelzés akkumulátor- vagy problémaérzékelőkhöz."
        },
        "sensorUnavailable": {
          "title": "Az érzékelő nem elérhető",
          "description": "Figyelmeztetés, ha egy Home Assistant binary sensor nem elérhető marad."
        },
        "sensorSilent": {
          "title": "Az érzékelő túl sokáig néma",
          "description": "Figyelmeztetés, ha egy kezelt érzékelő vagy binary sensor túl rég nem jelentett."
        },
        "customBinary": {
          "title": "Egyéni Home Assistant binary sensor jelzés",
          "description": "Egyéni jelzés létrehozása kezelt érzékelőkhöz vagy binary_sensor entitásokhoz."
        }
      },
      "triggers": {
        "becomesActive": "Az érzékelő aktívvá válik",
        "staysActive": "Az érzékelő egy ideig aktív marad",
        "becomesInactive": "Az érzékelő inaktívvá válik",
        "anyChange": "Az érzékelő állapota változik",
        "unavailableFor": "Az érzékelő nem elérhető",
        "noActivityFor": "Az érzékelő egy ideje nem jelentett"
      },
      "durations": {
        "immediately": "Azonnal",
        "seconds30": "30 másodperc",
        "minute1": "1 perc",
        "minutes5": "5 perc",
        "minutes10": "10 perc",
        "minutes30": "30 perc",
        "hour1": "1 óra",
        "hours24": "24 óra",
        "custom": "Egyéni"
      },
      "summary": {
        "selectedSensor": "Kiválasztott érzékelő",
        "selectedSensors": "Kiválasztott érzékelők",
        "noSensorsSelected": "0 kiválasztva",
        "noTargetsSelected": "Nincs cél kiválasztva",
        "oneSensor": "1 érzékelő",
        "sensorCount": "{{count}} érzékelő",
        "sensorCount_one": "{{count}} érzékelő",
        "targetCount": "{{count}} cél",
        "targetCount_one": "{{count}} cél",
        "zoneCount": "{{count}} zóna",
        "zoneCount_one": "{{count}} zóna",
        "default": "{{sensor}} értesíti: {{targets}}, ha tevékenységet észlel.",
        "activity": "{{sensor}} értesíti: {{targets}}, ha tevékenységet észlel.",
        "opened": "{{sensor}} értesíti: {{targets}}, ha kinyílik.",
        "leftOpen": "{{sensor}} értesíti: {{targets}}, ha {{duration}} ideig nyitva marad.",
        "safety": "{{sensor}} értesíti: {{targets}}, ha biztonsági állapotot észlel.",
        "deviceHealth": "{{sensor}} értesíti: {{targets}}, ha az eszköz figyelmet igényel.",
        "unavailable": "{{sensor}} értesíti: {{targets}}, ha nem elérhető marad.",
        "silent": "{{sensor}} értesíti: {{targets}}, ha {{duration}} ideig nem jelentett.",
        "custom": "{{sensor}} értesíti: {{targets}} a kiválasztott kiváltó szerint.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor -> {{targets}} cél · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} kezelt érzékelő -> {{targets}} cél · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zóna -> {{targets}} cél · {{severity}}"
      },
      "conditions": {
        "always": "Mindig",
        "disarmedOnly": "Csak hatástalanítva",
        "armedOnly": "Csak élesítve",
        "selectedStates": "Kiválasztott riasztási állapotok"
      },
      "discovery": {
        "recommended": "Ajánlott Home Assistant érzékelők",
        "rubiseManaged": "RUBISE által kezelt érzékelők",
        "sourceManaged": "RF Bridge / MQTT érzékelők",
        "otherBinary": "Más Home Assistant binary sensorok",
        "usesDevicesDiscovery": "A jelölt-felderítés az Eszközök nézet adatmodelljét használja újra.",
        "custom": "Egyéni",
        "recommendedManaged": "Ajánlott kezelt érzékelők",
        "recommendedBinary": "Ajánlott binary sensorok",
        "securityBinary": "Biztonsági binary sensorok",
        "deviceHealthBinary": "Eszközállapot binary sensorok",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entitás"
      },
      "help": {
        "numericThresholds": "Hőmérséklet, páratartalom, CO2 vagy más numerikus küszöbértékek esetén előbb hozzon létre egy Home Assistant threshold vagy template binary_sensort, majd adja hozzá ide.",
        "binaryOnly": "A Home Assistant entitáscélok ebben a verzióban a binary_sensorra korlátozódnak, de a Home Assistant binary sensor jelzések közvetlenül a RUBISE által kezelt érzékelőket is figyelhetik.",
        "canAlsoTriggerAlarm": "Ez csak értesítéseket ad hozzá. Ha egy kezelt érzékelő a Zónákban is szerepel, élesített állapotban továbbra is kiválthat riasztást.",
        "numericSensorsUnsupported": "A numerikus érzékelők a Home Assistant binary sensor jelzéseknél még nem támogatottak.",
        "safetyBinarySensor": "A biztonsági érzékelőknél általában kritikus vagy vészhelyzeti súlyosságot érdemes használni.",
        "severityBehavior": "A súlyosság azt szabályozza, hogy a kiválasztott célok milyen értesítési viselkedést használnak.",
        "notificationOnly": "Az Érzékelőjelzések csak értesítéseket és eseményeket küldenek. Nem váltanak ki riasztást.",
        "rulesIntro": "Az Érzékelőjelzések értesítik a kiválasztott célokat, amikor az érzékelők vagy zónák aktívvá válnak. Akkor is működnek, ha a riasztó hatástalanítva van, és soha nem váltanak ki riasztást.",
        "recentAlerts": "A legutóbbi Érzékelőjelzés-kiváltások itt jelennek meg. Ezen a lapon nem kell kézzel jelzéseket hozzáadnia."
      },
      "sourceTypes": {
        "sensorRule": "Érzékelőszabály",
        "zoneRule": "Zónaszabály",
        "binaryRule": "Binary sensor szabály",
        "managedSensors": "Kezelt érzékelők",
        "zones": "Zónák",
        "homeAssistantBinarySensors": "Home Assistant binary sensorok"
      },
      "schedule": {
        "always": "Mindig aktív",
        "scheduled": "Ütemezett",
        "disabled": "Letiltva",
        "from": "Aktív ettől",
        "to": "Aktív eddig",
        "timezone": "Ütemezés időzónája",
        "scheduledRange": "Ütemezve: {{start}}-{{end}}",
        "overnightHelp": "Az éjszakán átnyúló tartományok támogatottak. Például 22:00 és 06:00 között a kiválasztott napon kezdődik, és másnap reggelig tart."
      },
      "zonePicker": {
        "title": "Zónák kiválasztása",
        "subtitle": "A zónaszabályok automatikusan lefedik az egyes kiválasztott zónákhoz jelenleg rendelt érzékelőket.",
        "sensorCount": "{{count}} érzékelő",
        "sensorCount_one": "{{count}} érzékelő",
        "emptyWarning": "Ehhez a zónához nincs érzékelő rendelve.",
        "emptyBadge": "Üres zóna"
      },
      "preview": {
        "willNotify": "Értesít:"
      },
      "empty": {
        "noSensors": "Nem találtunk érzékelőt",
        "noRulesTitle": "Még nincs Érzékelőjelzés-szabály",
        "noRulesBody": "Hozzon létre jelzéseket mozgás-, ajtó-, szivárgás-, füst-, akkumulátor-, szabotázs- vagy nem elérhető érzékelőkhöz. Az Érzékelőjelzések akkor is küldenek értesítést, ha a riasztó hatástalanítva van.",
        "noRules": "Nincs beállított Home Assistant binary sensor jelzési szabály. Adjon hozzá szabályt, hogy a kiválasztott érzékelőktől akkor is kapjon értesítéseket, ha a riasztó hatástalanítva van.",
        "noActiveAlerts": "Nincs legutóbbi Érzékelőjelzés.",
        "noRecentAlertsTitle": "Nincs legutóbbi Érzékelőjelzés.",
        "noRecentAlertsBody": "Amikor egy Érzékelőjelzés-szabály kiváltódik, itt jelenik meg a szabállyal, érzékelővel, súlyossággal, céllal és időponttal."
      },
      "status": {
        "active": "aktív",
        "critical": "kritikus",
        "acknowledged": "tudomásul véve"
      },
      "validation": {
        "ruleNameRequired": "A szabály neve kötelező",
        "selectSensor": "Válasszon legalább egy érzékelőt",
        "selectZone": "Válasszon legalább egy zónát",
        "selectEventType": "Válasszon legalább egy eseménytípust",
        "selectTarget": "Válasszon legalább egy értesítési célt",
        "invalidSchedule": "Javítsa ki az ütemezés időtartományát.",
        "invalidCooldown": "Adjon meg 0 és 86400 közötti várakozási időt másodpercben."
      },
      "description": "Értesítéseket küld a kiválasztott érzékelőktől akkor is, ha a riasztó hatástalanítva van.",
      "saved": "Az érzékelőjelzés mentve.",
      "alertSent": "A tesztjelzés elküldve.",
      "confirmDelete": "Törli ezt az érzékelőjelzés-szabályt?",
      "sections": {
        "managed": "Kezelt érzékelők",
        "binary": "Home Assistant binary sensorok"
      },
      "sources": {
        "managed": "Kezelt érzékelők",
        "managedShort": "Kezelt",
        "binary": "Home Assistant binary sensorok",
        "binaryShort": "HA bináris",
        "zone": "Zónák",
        "zoneShort": "Zóna"
      },
      "cooldowns": {
        "none": "Nincs várakozási idő"
      },
      "alertOnly": {
        "label": "Csak jelzés mód",
        "badge": "Csak jelzés",
        "help": "Helyezze át a kiválasztott kezelt érzékelőket egy nem kiváltó, csak jelzést adó zónába. Érzékelőjelzés-értesítéseket küldhetnek, de abból a zónából nem váltják ki a fő riasztót.",
        "zoneName": "Csak jelző érzékelők",
        "unassignWhenUnchecked": "Ha nincs bejelölve, a RUBISE eltávolíthatja a kiválasztott kezelt érzékelőket a csak jelző zónából, és hozzá nem rendelt állapotban hagyhatja őket.",
        "confirmTitle": "Áthelyezi az érzékelőket csak jelző módba?",
        "confirmMessage": "Néhány kiválasztott érzékelő riasztózónákhoz van rendelve. A csak jelző módba helyezés eltávolítja őket ezekből a zónákból.",
        "confirmMove": "Áthelyezés csak jelző módba",
        "secondaryHelp": "Használja olyan érzékelőkhöz, amelyeket figyelni szeretne anélkül, hogy riasztást váltanának ki."
      },
      "settings": {
        "description": "Ezeket az alapértelmezéseket akkor használja a rendszer, ha az új Érzékelőjelzés-szabályok nem adnak meg saját célokat, súlyosságot vagy várakozási időt. Az ütemezések automatikusan a Home Assistant idejét használják. A fő riasztót nem érintik.",
        "defaultGroupHelp": "Akkor használatos, ha egy új Érzékelőjelzés-szabály nem választ saját értesítési célt.",
        "defaultSeverity": "Alapértelmezett súlyosság",
        "defaultSeverityHelp": "Az új vagy meg nem határozott Érzékelőjelzés-szabályok használják. A súlyosság azt szabályozza, hogyan kézbesíti a meglévő értesítési motor a jelzést.",
        "defaultCooldown": "Alapértelmezett várakozási idő",
        "defaultCooldownHelp": "Mennyi ideig kell várnia ugyanannak a szabálynak és érzékelőnek, mielőtt újra értesíthet.",
        "scheduleTimezoneHelp": "Az ütemezett Érzékelőjelzés-időablakokhoz használatos, beleértve az éjszakán átnyúló tartományokat, például 22:00 és 06:00 között.",
        "fireEventsHelp": "Az rubise_home_alarm_sensor_alert esemény kibocsátása is, amikor egy Érzékelőjelzés kiváltódik. Ez csak Home Assistant automatizálásokhoz és naplózáshoz való; nem vált ki riasztást. A szabályhoz kapcsolt Riasztási reakciók ettől függetlenül lefutnak."
      },
      "sourceDescriptions": {
        "managed": "A riasztórendszer által kezelt RUBISE-érzékelők. Ajtókhoz, mozgásérzékelőkhöz, RF Bridge érzékelőkhöz és más beállított riasztóérzékelőkhöz ideális.",
        "zone": "Figyeli a kiválasztott zónákhoz rendelt összes kezelt érzékelőt. A zónához később hozzáadott érzékelők automatikusan bekerülnek.",
        "binary": "Home Assistant biztonsági vagy jelenlétérzékelők, például füst-, gáz-, szivárgás-, ajtó-, mozgás-, rezgés- vagy foglaltságérzékelők."
      },
      "selection": {
        "managedHelp": "Válasszon egy vagy több figyelendő, RUBISE által kezelt érzékelőt.",
        "zoneHelp": "Válasszon egy vagy több zónát. A szabály az ezekhez a zónákhoz jelenleg rendelt érzékelőket figyeli.",
        "zonesHelp": "Válasszon egy vagy több zónát. A szabály az ezekhez a zónákhoz jelenleg rendelt érzékelőket figyeli.",
        "binaryHelp": "Válasszon egy vagy több figyelendő Home Assistant binary sensort.",
        "missingSaved": "Figyelmet igénylő mentett érzékelők",
        "missingSavedHelp": "Ez a mentett érzékelő már nincs jelen a jelenlegi jelöltkatalógusban. Törölje a jelölést a hivatkozás eltávolításához."
      },
      "scheduleDescriptions": {
        "always": "Ez a szabály bármikor értesíthet.",
        "scheduled": "Ez a szabály csak a kiválasztott időablakokban értesít.",
        "disabled": "A szabály mentve van, de nem értesít, amíg újra nem engedélyezik."
      },
      "errors": {
        "invalid_source": "Válassza ki, mit figyeljen ez a szabály.",
        "notification_target_required": "Válasszon értesítési célt.",
        "unknown_notification_groups": "A kiválasztott értesítési csoportok egyike már nem létezik.",
        "unknown_notification_devices": "A kiválasztott értesítési eszközök egyike már nem létezik.",
        "invalid_severity": "Válasszon érvényes súlyosságot.",
        "invalid_sensor_alert_severity": "Válasszon érvényes alapértelmezett súlyosságot.",
        "invalid_schedule_mode": "Válasszon érvényes ütemezési módot.",
        "invalid_schedule_window": "Javítsa ki az ütemezés időtartományát.",
        "scheduled_windows_required": "Adjon hozzá ütemezési időablakot, vagy válassza a Mindig aktív lehetőséget.",
        "invalid_schedule_time": "Használjon érvényes ÓÓ:PP ütemezési időpontokat.",
        "invalid_schedule_day": "Válasszon érvényes ütemezési napokat.",
        "invalid_cooldown": "Adjon meg 0 és 86400 közötti várakozási időt másodpercben.",
        "zones_required": "Válasszon legalább egy zónát.",
        "sensors_required": "Válasszon legalább egy érzékelőt.",
        "entities_required": "Válasszon legalább egy Home Assistant binary sensort.",
        "only_binary_sensor_supported": "Itt csak Home Assistant binary_sensor entitások használhatók.",
        "unknown_managed_sensors": "A kiválasztott kezelt érzékelők egyike már nem létezik.",
        "rule_not_found": "Ez az Érzékelőjelzés-szabály nem található.",
        "duplicate_rule_id": "Ilyen azonosítójú Érzékelőjelzés-szabály már létezik.",
        "no_enabled_notification_targets": "Jelenleg egyetlen kiválasztott értesítési cél sem engedélyezett és kész.",
        "notification_delivery_failed": "A tesztet egyik kiválasztott értesítési célnak sem sikerült kézbesíteni.",
        "unknown_notification_users": "A kiválasztott személyek egyike már nem létezik."
      },
      "badges": {
        "info": "Infó",
        "warning": "Figyelmeztetés",
        "critical": "Kritikus",
        "emergency": "Vészhelyzet"
      },
      "recent": {
        "clear": "Legutóbbi jelzések törlése",
        "clearConfirmTitle": "Törli a legutóbbi jelzéseket?",
        "clearConfirmBody": "Törli a Legutóbbi jelzések hírfolyamot? Ez csak az Érzékelőjelzések hírfolyamát törli. Nem törli a riasztási előzményeket vagy a jelzési szabályokat.",
        "clearSuccess": "A legutóbbi jelzések törölve.",
        "retentionTitle": "Legutóbbi jelzések hírfolyama",
        "retentionDescription": "A Legutóbbi jelzések az Érzékelőjelzés-kiváltások könnyű hírfolyama. Segít ellenőrizni, melyik szabály váltott ki nemrég.",
        "retentionDays": "Legutóbbi jelzések megőrzése",
        "retentionDaysHelp": "Ennyi napig őrzi az Érzékelőjelzés-hírfolyam bejegyzéseit. Megengedett tartomány: 1–365.",
        "maxEntries": "Legutóbbi jelzések maximális száma",
        "maxEntriesHelp": "A megtartandó Érzékelőjelzés-hírfolyam bejegyzések maximális száma. Megengedett tartomány: 10–1000.",
        "notAlarmHistory": "Ez a hírfolyam nem a riasztási előzmény vagy az auditnapló.",
        "invalidSettings": "Adjon meg a megengedett tartományba eső értékeket a legutóbbi jelzések megőrzéséhez.",
        "timeToday": "Ma, {{time}}",
        "timeYesterday": "Tegnap, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Engedélyezett szabályok",
          "user_disabled": "A felhasználó letiltotta",
          "needs_attention": "Figyelmet igényel / kézi javítás",
          "temporarily_suspended": "Átmenetileg felfüggesztve"
        },
        "badges": {
          "needsAttention": "Figyelmet igényel",
          "suspended": "Felfüggesztve"
        },
        "openDevices": "Eszközök megnyitása",
        "unknownDevice": "eltávolított vagy letiltott cél",
        "blockedBy": "Az értesítési eszköz függősége blokkolja: {{devices}}",
        "descriptions": {
          "enabled": "Ezeknek a szabályoknak futniuk kell, és nincs eltávolított eszköz miatti akadályuk.",
          "user_disabled": "Ezeket a szabályokat egy rendszergazda letiltotta, és soha nem engedélyeződnek automatikusan.",
          "needs_attention": "A helyreállítás már nem biztonságos vagy nem lehetséges. A szabály engedélyezése előtt tekintsen át és mentsen egy érvényes csereszabályt.",
          "temporarily_suspended": "Ezek a szabályok be vannak kapcsolva, de most nem tudnak semmit küldeni. Mindegyiknél látható, mire vár."
        },
        "noPhone": "Senki sem kapna értesítést. Kapcsoljon be egy telefont az Eszközök lapon, vagy szerkessze a szabályt, és válassza ki, ki kapjon értesítést."
      },
      "alertSentCount": "A tesztjelzést {{count}} cél fogadta el.",
      "alertSentCount_one": "A tesztjelzést {{count}} cél fogadta el.",
      "testPartial": "A tesztjelzést {{accepted}} cél fogadta el; {{failed}} cél sikertelen volt.",
      "testOutcomeUnknown": "Az értesítési kérés a kiküldés után időtúllépést okozott, de lehet, hogy mégis kézbesítették.",
      "testNotSent": "A teszt nem lett elküldve. Ez a szabály jelenleg nem tud jelzést kézbesíteni. Ellenőrizze, hogy a szabály és az Érzékelőjelzések be vannak-e kapcsolva.",
      "testWouldNotFireNow": "A teszt elküldve. Egy valódi jelzés most nem váltódna ki a szabály ütemezése vagy módszűrője miatt.",
      "cameraChannels": "Észlelési csatornák ehhez a jelzéshez",
      "deviceRules": {
        "help": "Kezelt eszközök által létrehozott szabályok, például egy ESPHome riasztópanelé. Szerkessze őket itt vagy az eszközön.",
        "status": "Állapot",
        "empty": "Még nincsenek eszközszabályok. A saját jelzési szabályokat létrehozó kezelt eszközök itt jelennek meg."
      },
      "reactions": {
        "runs": "Futtat: {{reactions}}"
      }
    },
    "devices": {
      "title": "Eszközök",
      "mobileDevices": "Mobileszközök",
      "manualAddedDevices": "Kézzel hozzáadott eszközök",
      "customEventTargets": "Egyéni eseménycélok",
      "alarmInputs": "Riasztóbemenetek - binary sensorok",
      "alarmInputsTab": "Riasztóbemenetek",
      "actionTargets": {
        "title": "Riasztási műveletek",
        "description": "Csatlakoztasson lámpákat, kapcsolókat, gombokat, szkripteket, jeleneteket, szirénákat és más vezérelhető entitásokat, hogy a Receptek reagálhassanak, amikor a riasztó állapota változik.",
        "sections": {
          "connected": "Csatlakoztatott műveleteszközök",
          "available": "Elérhető műveleteszközök",
          "manual": "Kézi műveleteszköz"
        },
        "actions": {
          "addAsActionDevice": "Hozzáadás műveleteszközként",
          "useInRecipes": "Használat a Receptekben",
          "addManualActionDevice": "Kézi műveleteszköz hozzáadása"
        }
      },
      "rfBridgeBinarySensors": "RF Bridge binary sensorok",
      "manualInput": "Kézi bemenet",
      "registeredTargets": "Regisztrált célok",
      "discoveredOutputEntities": "Felderített kimeneti entitások",
      "eventEntities": "Eseményentitások",
      "managedDevices": "Kezelt eszközök",
      "notes": {
        "mobileDevices": "Az Android- és iPhone-célok a Home Assistant mobile_app notify szolgáltatásaiból derülnek fel. Az Eszközök vagy az Értesítések megnyitása frissíti ezt a listát. Az elérhetőség csak tájékoztató jellegű.",
        "manualNotify": "Adjon hozzá olyan notify szolgáltatásokat, amelyeket nem derít fel automatikusan. Használja a HA-ban látható szolgáltatásnevet, például notify.mobile_app_phone vagy mobile_app_phone.",
        "customEventTargets": "Az egyéni eseménycélok mindenhol kiválaszthatók, ahol telefoncél választható, de a kézbesítés push-értesítés helyett Home Assistant eseményt vált ki.",
        "rfBridgeBinarySensors": "Ezeket az érzékelőket az RF Bridge kezeli, és automatikusan követi. A valós idejű állapotváltozásokhoz használja a Kötés bemenetként lehetőséget entitáskötés hozzáadásához.",
        "manualInput": "Adjon hozzá bármilyen HA-entitást riasztóbemenetként - hasznos az automatikusan fel nem derített entitásokhoz, virtuális érzékelőkhöz vagy egyéni integrációkhoz.",
        "registeredTargets": "Ezek a célok elérhetők a Riasztási műveletekben és az Ütemezésekben. Adjon hozzá egyéni célokat az automatikusan fel nem derített entitásokhoz.",
        "discoveredOutputs": "Automatikusan felderített lámpák, kapcsolók és más vezérelhető entitások.",
        "eventEntities": "Az eseményentitások fizikai műveleteknél, például gombnyomásnál és csengetésnél váltódnak ki. Az állapotuk mindig időbélyeg; bármilyen állapotváltozás azt jelenti, hogy esemény történt. Adja hozzá őket lent Érzékelőforrásként, hogy az eseményeket a riasztási csatornába irányítsa."
      },
      "empty": {
        "noMobileDevices": "Még nincs felderített mobilalkalmazás-értesítési eszköz.",
        "noManualDevices": "Nincs kézzel hozzáadott értesítési eszköz.",
        "noCustomEventTargets": "Nincs hozzáadott egyéni eseményértesítési cél.",
        "noBinarySensors": "Nem található kompatibilis binary sensor.",
        "noRegisteredTargets": "Még nincs regisztrált cél. Regisztráljon entitásokat lent, vagy adjon hozzá egyénieket.",
        "noOutputEntities": "Nem található kimeneti entitás.",
        "noEventEntities": "A felderítés nem talált eseményentitást.",
        "noConnectedEventSources": "Még nincs csatlakoztatott eseményforrás. Adjon hozzá egyet az alábbi listáról."
      },
      "actions": {
        "bindAsInput": "Kötés bemenetként",
        "scanning": "Keresés...",
        "refreshMobileDevices": "Értesítési célok felderítése",
        "manualNotifyDevice": "Kézi notify eszköz",
        "customEventTarget": "Egyéni eseménycél",
        "addAlarmInput": "Riasztóbemenet hozzáadása",
        "customTarget": "Egyéni cél",
        "customEvent": "Egyéni esemény",
        "registerAsTarget": "Regisztrálás célként",
        "addAsSensorSource": "Hozzáadás érzékelőforrásként",
        "addCustomEventEntity": "Egyéni eseményentitás hozzáadása"
      },
      "labels": {
        "customEvent": "Egyéni esemény",
        "registered": "Regisztrálva",
        "sensorSourceActive": "Az érzékelőforrás aktív"
      },
      "intro": {
        "title": "Eszközök csatlakoztatása",
        "body": "Csatlakoztassa a Home Assistant entitásokat a RUBISE Home Alarmhoz. Az Eszközök segít felderíteni és hozzáadni az entitásokat; a hosszú távú kezelés az Érzékelőkben, a Receptekben és az Értesítésekben történik."
      },
      "tabs": {
        "alarmSensors": "Riasztóérzékelők",
        "alarmActions": "Riasztási műveletek",
        "eventSources": "Eseményforrások",
        "notificationDevices": "Értesítési eszközök",
        "lifecycle": "Életciklus"
      },
      "alarmSensors": {
        "title": "Riasztóérzékelők",
        "description": "Csatlakoztasson Home Assistant binary sensorokat, például ajtó-, ablak-, mozgás-, füst- és szivárgásérzékelőket, hogy riasztást válthassanak ki.",
        "recommendedDescription": "Az ajánlott külső Home Assistant binary sensorok általában a legjobb jelöltek riasztóérzékelőnek.",
        "rubiseEntitiesDescription": "Ezeket a binary sensorokat a RUBISE Home Alarm hozza létre a Home Assistantban való láthatóság érdekében. Általában már csatlakoznak a forrásrendszerükön keresztül, és nem kell őket riasztóérzékelőként újra hozzáadni.",
        "sourceManagedDescription": "Ezek az entitások olyan MQTT- vagy RF Bridge forrásokból származnak, amelyeket a RUBISE Home Alarm már kezelni tud az Érzékelők, az MQTT-kezelő vagy az RF Bridge lapokon. Alapértelmezés szerint el vannak rejtve itt, hogy elkerüljük a kettős kötéseket.",
        "otherDescription": "Más binary sensorok is használhatók lehetnek, de az eszközosztályuk nem tartozik a gyakori riasztóérzékelő-típusok közé. Hozzáadás előtt ellenőrizze az entitás állapotát.",
        "manualDescription": "Adjon hozzá bármilyen Home Assistant binary_sensort riasztóbemenetként, ha nem derült fel automatikusan. Az entitásazonosítót pontosan úgy használja, ahogy a Home Assistantban látható.",
        "sections": {
          "connected": "Csatlakoztatott riasztóérzékelők",
          "recommended": "Ajánlott Home Assistant érzékelők",
          "rubiseEntities": "RUBISE Home Alarm entitások",
          "sourceManaged": "Forrás által kezelt binary sensorok",
          "mqttBinary": "MQTT binary sensorok",
          "rfBridgeBinary": "RF Bridge binary sensorok",
          "other": "Más binary sensorok",
          "manual": "Kézi riasztóérzékelő"
        },
        "empty": {
          "noConnected": "Még nincs csatlakoztatott Home Assistant riasztóérzékelő.",
          "noRecommended": "Nem található ajánlott külső binary sensor.",
          "noOther": "Nem található más binary sensor."
        },
        "actions": {
          "addAsAlarmSensor": "Hozzáadás riasztóérzékelőként",
          "manageInSensors": "Kezelés az Érzékelőkben",
          "viewInSensors": "Megtekintés az Érzékelőkben",
          "alreadyRepresented": "Már képviselve van",
          "addManualAlarmSensor": "Kézi riasztóérzékelő hozzáadása",
          "manageInMqttManager": "Kezelés az MQTT-kezelőben",
          "manageInRfBridge": "Kezelés az RF Bridge-ben"
        },
        "typesHelp": "Mit jelentenek ezek a típusok?"
      },
      "eventSources": {
        "title": "Eseményforrások",
        "description": "Csatlakoztasson Home Assistant eseményentitásokat, például gombokat, csengőket, távirányítókat vagy egyszeri műveleteket, hogy eseményeik riasztóérzékelő-tevékenységgé alakíthatók legyenek.",
        "help": "Az eseményforrások nem úgy viselkednek, mint a szokásos nyitott/zárt érzékelők. Akkor váltódnak ki, amikor esemény történik, majd visszatérnek a következő esemény várására.",
        "sections": {
          "connected": "Csatlakoztatott eseményforrások",
          "available": "Elérhető eseményforrások",
          "manual": "Kézi eseményforrás"
        },
        "actions": {
          "addEventSource": "Eseményforrás hozzáadása",
          "manageNormalization": "Normalizálás kezelése",
          "addManualEventSource": "Kézi eseményforrás hozzáadása"
        },
        "lastLabel": "utolsó",
        "typesLabel": "típusok"
      },
      "notificationDevices": {
        "title": "Értesítési eszközök",
        "description": "Companion alkalmazás, HTML5 böngészős push, notify entitás, régi szolgáltatás és eseménykimeneti célok kezelése.",
        "help": "Derítse fel az értesítési célokat a Home Assistantból, majd tekintse át és engedélyezze őket a RUBISE-ban. A kézi szolgáltatások és eseménykimenetek elérhetők maradnak azokhoz az integrációkhoz, amelyek nem deríthetők fel.",
        "sections": {
          "mobile": "Felderített értesítési célok",
          "manual": "Kézi értesítési szolgáltatások",
          "customEvents": "Egyéni eseményértesítési célok"
        },
        "actions": {
          "configureInNotifications": "Beállítás az Értesítésekben",
          "addManualNotifyService": "Kézi notify szolgáltatás hozzáadása",
          "addCustomEventTarget": "Egyéni eseménycél hozzáadása",
          "removeFromRubise": "Eltávolítás a RUBISE-ból",
          "restore": "Visszaállítás",
          "deletePermanently": "Végleges törlés",
          "completeSetup": "Beállítás befejezése",
          "manage": "Kezelés",
          "editEventTarget": "Esemény szerkesztése"
        },
        "lifecycle": {
          "removedTitle": "Eltávolított eszközök",
          "removedDescription": "A kizárt célok mentve maradnak, hogy a felderítés ne adhassa vissza őket. Le vannak tiltva, és le vannak választva minden RUBISE-útvonalról.",
          "empty": "Nincs eltávolított értesítési eszköz.",
          "removedAt": "Eltávolítva: {{time}}",
          "stableId": "Állandó azonosító: {{id}}",
          "notAvailable": "Nem elérhető",
          "feedback": {
            "removed": "Az eszköz eltávolítva a RUBISE-ból, és {{count}} élő hivatkozás leválasztva. A biztonságos útvonalak mentve lettek a helyreállításhoz.",
            "removed_one": "Az eszköz eltávolítva a RUBISE-ból, és {{count}} élő hivatkozás leválasztva. A biztonságos útvonalak mentve lettek a helyreállításhoz.",
            "restored": "Az eszköz letiltva visszaállítva. {{restored}} biztonságos útvonal helyreállt; {{conflicts}} ütközés és {{manual}} kézi függőség még áttekintést igényel.",
            "purged": "Az eszköz konfigurációja véglegesen törölve. A kézbesítési előzmények elérhetők maradnak. A tőle függő felfüggesztett szabályok most kézi javítást igényelnek.",
            "restoredStillOff": "Az eszköz visszaállítva, de még ki van kapcsolva, ezért egyelőre semmit sem kap. Kapcsolja be, ha készen áll.",
            "turnOn": "Bekapcsolás"
          },
          "dialog": {
            "title": "Eltávolítja az értesítési eszközt a RUBISE-ból?",
            "detach": "A cél le lesz tiltva, és leválasztva minden RUBISE értesítési útvonalról.",
            "discovery": "A felderítés megjegyzi a kizárást, és nem adja vissza vagy engedélyezi újra ezt a célt.",
            "homeAssistant": "A mögöttes Home Assistant entitás, eszköz, szolgáltatás vagy HTML5 böngészőregisztráció nem törlődik.",
            "restore": "Később visszaállíthatja, de letiltva és útvonalak nélkül tér vissza."
          },
          "purgeDialog": {
            "title": "Véglegesen törli ezt az eltávolított eszközt?",
            "warning": "Ez véglegesen törli a RUBISE eszközkonfigurációját, a mentett beállításokat és az eszközspecifikus üzenetsablon-felülbírálásokat. Nem állítható vissza.",
            "history": "A meglévő értesítéskézbesítési előzmények megmaradnak.",
            "homeAssistant": "A mögöttes Home Assistant entitás, eszköz, szolgáltatás vagy HTML5 böngészőregisztráció nem törlődik.",
            "suppression": "A Home Assistant által felderített céloknál a RUBISE csak egy rejtett elnyomási jelölőt tart meg, hogy a felderítés ne hozhassa létre újra az eszközt."
          },
          "preview": {
            "automatic": "Függőségbiztos útvonalmódosítások",
            "manual": "Kézi újrajóváhagyás vagy véglegesen visszavont állapot",
            "routeCount": "{{count}} biztonságos útvonalkötés leválasztható vagy automatikusan visszaállítható.",
            "routeCount_one": "{{count}} biztonságos útvonalkötés leválasztható vagy automatikusan visszaállítható.",
            "sensorAlerts": "{{count}} Érzékelőjelzés-szabály felfüggesztődhet vagy folytatódhat a használható, engedélyezett célok függvényében.",
            "sensorAlerts_one": "{{count}} Érzékelőjelzés-szabály felfüggesztődhet vagy folytatódhat a használható, engedélyezett célok függvényében.",
            "conflicts": "{{count}} útvonal nem állítható vissza automatikusan, mert a tulajdonosukat szerkesztették vagy törölték.",
            "conflicts_one": "{{count}} útvonal nem állítható vissza automatikusan, mert a tulajdonosát szerkesztették vagy törölték."
          },
          "restoreDialog": {
            "title": "Visszaállítja ezt az értesítési eszközt a RUBISE-ba?",
            "manual": "A megbízható PIN nélküli jogkör, a Gyors élesítési jogkör és a visszavont futásidejű műveletek soha nem állnak vissza automatikusan.",
            "disabled": "Az eszköz letiltva tér vissza. Az útvonalak helyreállhatnak, de a kézbesítés nem folytatódik, amíg egy rendszergazda nem engedélyezi az eszközt."
          }
        },
        "html5": {
          "status": {
            "available": "Elérhető",
            "entityMissing": "Az entitás hiányzik",
            "disabled": "Letiltva",
            "pendingReload": "Újratöltés folyamatban",
            "subscriptionExpired": "Az előfizetés lejárt",
            "registrationRemoved": "A regisztráció eltávolítva",
            "replacementAvailable": "Csere elérhető",
            "temporarilyUnavailable": "Átmenetileg nem elérhető",
            "unknown": "Állapot ismeretlen"
          },
          "actions": {
            "sendTest": "Teszt küldése",
            "repair": "Javítás",
            "recheck": "Újraellenőrzés",
            "useReplacement": "Csere használata",
            "reload": "Integráció újratöltése",
            "registrationReady": "Regisztráltam ezt a böngészőt",
            "addTarget": "Cél hozzáadása"
          },
          "repair": {
            "stepsTitle": "Helyreállítási lépések",
            "manualPath": "Kézi elérési út: {{path}}.",
            "chooseReplacement": "Csere kiválasztása",
            "title": "Böngészős push cél javítása",
            "endpoint": "Újonnan felderített HTML5 végpont",
            "stepRegister": "Engedélyezze az értesítéseket, és regisztrálja újra a HTML5 böngészős pusht.",
            "stepOpen": "Nyissa meg a Home Assistantot abban a böngészőben, amelynek értesítéseket kell kapnia.",
            "stepRecheck": "Térjen vissza ide, és válassza az Újraellenőrzést. Ha új végpont jelenik meg, cserélje le vele lent a mentett végpontot.",
            "preserveReferences": "A csere csak a Home Assistant végpontját változtatja. A RUBISE állandó célazonosítója és minden meglévő hivatkozás megmarad."
          },
          "candidates": {
            "available": "Hozzáadásra elérhető",
            "title": "Új böngészőregisztrációk",
            "description": "Ezek a HTML5 végpontok láthatók a Home Assistantban, de nincsenek beállítva a RUBISE-ban. Hozzáadás előtt tekintse át a böngésző nevét; a RUBISE soha nem találgatja a tulajdonost név alapján."
          },
          "lastFailure": "Utolsó küldési hiba: {{time}}",
          "feedback": {
            "rechecked": "A futásidejű állapot újra ellenőrizve.",
            "reloaded": "A HTML5 Push Notifications újratöltve, a futásidejű állapot újra ellenőrizve.",
            "reloadUnavailable": "Az automatikus újratöltés nem volt elérhető. Nyissa meg ezt: {{path}}, töltse újra, majd ellenőrizze újra.",
            "testAccepted": "A Home Assistant elfogadta a tesztkérést. Ez nem bizonyítja, hogy a böngésző megjelenítette.",
            "testConfirmed": "A böngésző megerősítette a tesztértesítés fogadását.",
            "testUnconfirmed": "A Home Assistant push-szolgáltatója elfogadta a tesztet, de a RUBISE 3 másodpercen belül nem kapott böngészői megerősítést. Ellenőrizze a böngésző és az operációs rendszer értesítési engedélyeit, a webhelyadatokat és a service workert, valamint a fordított proxy HTTPS- és WebSocket-kezelését.",
            "registrationReady": "A böngészőregisztráció feljegyezve. Töltse újra a HTML5 Push Notifications-t, majd ellenőrizze újra az új végpontot.",
            "replaced": "A csere mentve. A meglévő csoportok, szabályok és sablonok továbbra is ugyanarra a RUBISE-célra hivatkoznak."
          },
          "reason": {
            "available": "A Home Assistant jelenleg elérhetővé teszi ezt a böngészős push célt.",
            "entityMissing": "A mentett Home Assistant értesítési entitás jelenleg nincs betöltve.",
            "registrationRemoved": "A korábbi böngészőregisztráció már nincs jelen a Home Assistantban.",
            "disabled": "Ez az értesítési entitás le van tiltva a Home Assistant entitásnyilvántartásában.",
            "unknown": "A RUBISE nem tudta megállapítani ennek a célnak a jelenlegi futásidejű állapotát.",
            "pendingReload": "A RUBISE kérte a Home Assistantot a HTML5 Push Notifications újratöltésére, és az egyeztetésre vár.",
            "temporarilyUnavailable": "A mentett cél átmenetileg nem elérhető. A konfigurációja és a hivatkozásai megmaradnak.",
            "replacementAvailable": "Új, beállítatlan böngészőregisztráció érhető el. A mentett végpont lecserélése előtt tekintse át.",
            "subscriptionExpired": "A böngészőelőfizetés lejártként utasított el egy küldést. Regisztrálja újra a böngészős pusht, majd cserélje le ezt a célt az új végpontra."
          },
          "manualPath": "Beállítások > Eszközök és szolgáltatások > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Személyes",
            "notification_only": "Csak értesítések",
            "shared_alarm_interface": "Riasztópanel"
          },
          "configured": "beállítva",
          "notConfigured": "nincs beállítva",
          "summary": "{{profile}} · biztonságos műveletek: {{status}}",
          "configure": "Beállítás a Hitelesítők kezelésében"
        },
        "setup": {
          "assignedUser": "Hozzárendelt RUBISE-felhasználó",
          "usageProfile": "Eszközhasználati profil",
          "pinFallback": "RUBISE PIN-tartalék engedélyezése",
          "testSeverity": "Teszt súlyossága",
          "sendTest": "Teszt küldése",
          "browserPush": "Böngészős push",
          "unassigned": "Nincs hozzárendelve",
          "total": "Összes cél",
          "delivery": "RUBISE-jelzések fogadása ezen az eszközön",
          "companionDevices": "Companion alkalmazás-eszközök",
          "testTitle": "Értesítési cél tesztelése",
          "otherServices": "Más értesítési szolgáltatások",
          "companionSecurity": "Személyes Companion biztonság",
          "secureApproval": "Biztonságos eszközjóváhagyás engedélyezése",
          "title": "Értesítési cél beállítása",
          "noBrowserPush": "Nincs beállított böngészős push cél.",
          "deliveryHelp": "Ha engedélyezve van, a RUBISE riasztási és rendszerüzeneteket küld erre az eszközre. A kikapcsolás szünetelteti a jelzéseket a beállítás törlése nélkül.",
          "securityHelp": "A védett műveletek jóváhagyása biztonságérzékeny, és azonnal mentésre kerül a Hitelesítők kezelésén keresztül, rendszergazdai és Konfigurációzár-ellenőrzéssel.",
          "effectiveMode": "Tényleges mód",
          "addTarget": "Cél hozzáadása",
          "transport": "Átvitel",
          "useDeviceDefault": "Eszköz alapértelmezésének használata",
          "readiness": "Beállítási készenlét",
          "overrideApplied": "Hangerő-felülbírálás alkalmazva",
          "receipt": "Fogadás állapota",
          "testConfirmed": "A cél megerősítette a tesztértesítés fogadását.",
          "testAccepted": "A Home Assistant elfogadta a tesztet. A megjelenítés megerősítéséhez ellenőrizze a célt.",
          "testKind": "Teszt típusa",
          "testActionable": "Műveletgombok",
          "testPlain": "Egyszerű értesítés",
          "testPlainHelp": "Az alapvető kézbesítést teszteli műveletgombok nélkül.",
          "testActionableHelp": "Ártalmatlan RUBISE megnyitása gombot küld. Nem élesít, nem hatástalanít, nem vesz tudomásul és nem zár le semmit.",
          "testUnconfirmed": "A Home Assistant befejezte a küldési kérést, de a RUBISE nem kapott eszközmegerősítést. Ellenőrizze a Companion alkalmazás értesítési regisztrációját, az engedélyeket és a push diagnosztikát.",
          "essentials": "Alapok",
          "appRegistration": "Alkalmazásregisztráció",
          "appRegistrationHelp": "Válassza ki a függőben lévő RUBISE Alkalmazás-regisztrációt, amely a beállított telefonon látható.",
          "selectAppRegistration": "Alkalmazásregisztráció kiválasztása",
          "appRegistrationRequired": "Válassza ki az ehhez az értesítési célhoz tartozó függőben lévő RUBISE Alkalmazás-regisztrációt.",
          "saveAndVerify": "Mentés és ellenőrzés",
          "appTitle": "RUBISE Alkalmazás beállítása",
          "savingAndVerifying": "Mentés és ellenőrzés…",
          "advancedSecurity": "Védett műveletek szabályzata",
          "readinessNotChecked": "Az eszköz ellenőrzéséhez mentsen és ellenőrizzen.",
          "saveFailed": "A Companion alkalmazás beállítását nem sikerült menteni.",
          "verifiedReady": "A beállítás mentve, és az eszköz kész.",
          "advanced": "Speciális értesítési és biztonsági beállítások",
          "verifiedAttention": "A beállítás mentve, de egy vagy több készenléti ellenőrzés figyelmet igényel.",
          "userRequired": "Személyes vagy Megosztott riasztófelület profilhoz válasszon hozzárendelt RUBISE-felhasználót.",
          "deliveryReadinessHelp": "Az ellenőrzés a kézbesítést és a kiválasztott használati profil követelményeit vizsgálja.",
          "readinessHelp": "Minden ellenőrzésnek sikeresnek kell lennie, mielőtt ez a személyes eszköz biztonságosan jóváhagyhat védett riasztási műveleteket.",
          "savedVerificationFailed": "A beállítás mentve, de a készenlétet nem sikerült ellenőrizni. Ellenőrizze a kapcsolatot, és próbálja újra az ellenőrzést.",
          "partialSave": "A Companion biztonság mentve, de az értesítési beállítások nem. A mentett biztonsági állapot frissítve lett; tekintse át a hibát, és mentsen újra.",
          "reviewStep": "Áttekintés",
          "previous": "Vissza",
          "next": "Tovább",
          "identityStep": "Azonosítás",
          "alertsStep": "Jelzések és biztonság",
          "progressLabel": "Eszközbeállítás előrehaladása",
          "staleConflict": "Ez a beállítás szerkesztés közben máshol megváltozott. A vázlata megmaradt. Mentés előtt tekintse át ezeket a mezőket: {{fields}}"
        },
        "status": {
          "ready": "Kész",
          "setupRequired": "Beállítás szükséges",
          "needsAttention": "Figyelmet igényel"
        },
        "summary": {
          "user": "Felhasználó: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Kézbesítés: {{status}}",
          "secureActions": "Biztonságos műveletek: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Alkalmazásregisztrációk",
          "description": "Kezelje azokat a RUBISE Alkalmazás-telepítéseket, amelyek csatlakoztak ehhez a Home Assistant példányhoz. A regisztrációs jogkör külön van az értesítési cél kézbesítésétől.",
          "status": {
            "pending": "Beállításra vár",
            "active": "Aktív",
            "signed_out": "Kijelentkeztetve",
            "disabled": "Letiltva",
            "revoked": "Visszavonva"
          },
          "select": "{{name}} kiválasztása",
          "reportedName": "Jelentett eszköznév: {{name}}",
          "platformVersion": "{{platform}} · alkalmazás {{version}}",
          "lastSeen": "Utoljára látva: {{time}}",
          "stableId": "Regisztrációs azonosító: {{id}}",
          "assignedUser": "Hozzárendelt felhasználó: {{user}}",
          "linkedTarget": "Értesítési cél: {{target}}",
          "notLinked": "Nincs társítva",
          "revokedAt": "Visszavonva: {{time}}",
          "manageTarget": "Cél kezelése",
          "rename": "Átnevezés",
          "enable": "Újra engedélyezés",
          "disable": "Letiltás",
          "revoke": "Visszavonás",
          "selected": "{{count}} függőben lévő regisztráció kiválasztva",
          "selected_one": "{{count}} függőben lévő regisztráció kiválasztva",
          "revokeSelected": "Kiválasztottak visszavonása",
          "empty": "Még egyetlen RUBISE Alkalmazás-regisztráció sem csatlakozott.",
          "revokedTitle": "Speciális · Regisztrációs előzmények",
          "revokedDescription": "A visszavont rekordok el vannak rejtve az elsődleges eszközlistából, és a beállított megőrzési idő után automatikusan törlődnek.",
          "noRevoked": "Egyetlen regisztráció sincs visszavonva.",
          "feedback": {
            "set_alias": "A regisztráció neve mentve.",
            "disable": "{{count}} regisztráció letiltva.",
            "disable_one": "{{count}} regisztráció letiltva.",
            "enable": "{{count}} regisztráció újra engedélyezve.",
            "enable_one": "{{count}} regisztráció újra engedélyezve.",
            "revoke": "{{count}} regisztráció visszavonva és leválasztva a RUBISE-ról.",
            "revoke_one": "{{count}} regisztráció visszavonva és leválasztva a RUBISE-ról.",
            "reject_takeover": "A fiókváltási kérés elutasítva.",
            "approve_takeover": "A fiókváltás jóváhagyva. Az eszköznek újra be kell fejeznie a beállítást.",
            "deny_role_request": "A szerepkörkérés elutasítva. A meglévő jóváhagyott szerepkör változatlan.",
            "approve_targetless_panel": "A Riasztópanel jóváhagyva. Az értesítések kézbesítése továbbra is nincs társítva.",
            "sos_button_on": "Az SOS-gomb bekapcsolva ezen a telefonon.",
            "sos_button_off": "Az SOS-gomb kikapcsolva ezen a telefonon."
          },
          "manageFailed": "Az alkalmazásregisztráció módosítását nem sikerült menteni.",
          "noTarget": "A RUBISE még nem tudott beállítási célt létrehozni ehhez az alkalmazásregisztrációhoz. Tartsa csatlakoztatva az alkalmazást, majd próbálja újra a Beállítás befejezése lehetőséget.",
          "renameTitle": "Alkalmazásregisztráció átnevezése",
          "selectTargetTitle": "Értesítési cél kiválasztása",
          "revokeTitle": "Visszavon {{count}} alkalmazásregisztrációt?",
          "revokeTitle_one": "Visszavon {{count}} alkalmazásregisztrációt?",
          "alias": "Rendszergazdai alias",
          "aliasHelp": "Ez a név csak a RUBISE-ban van tárolva, és az alkalmazás újracsatlakozásakor nem íródik felül. Hagyja üresen a jelentett eszköznév használatához.",
          "selectTargetHelp": "Válassza ki a(z) {{name}} Home Assistant értesítési célját.",
          "notificationTarget": "Értesítési cél",
          "revokeWarning": "A visszavonás végleges. A kiválasztott regisztrációk RUBISE-hozzáférése, regisztrált kulcsai, hozzárendelései és függőben lévő biztonságos jóváhagyásai eltávolításra kerülnek.",
          "haRegistrationRemains": "A RUBISE a telefon eszközét és érzékelőit is eltávolítja a Home Assistantból. A Home Assistant Companion eszközöket ez nem érinti.",
          "confirmRevoke": "Regisztráció visszavonása",
          "ready": "Kész",
          "setupRequired": "Beállítás szükséges",
          "offline": "Offline",
          "needsAttention": "Figyelmet igényel",
          "advancedDiagnostics": "Speciális diagnosztika",
          "saveRetention": "Megőrzési beállítások mentése",
          "haCleanup": "Home Assistant alkalmazáseszközök takarítása",
          "haCleanupHelp": "Eltávolítja azokat az eszközöket és érzékelőket, amelyeket a régi vagy lecserélt RUBISE-alkalmazás bejelentkezései a Home Assistantban hagytak. A Home Assistant Companion eszközökhöz soha nem nyúl.",
          "haCleanupConfirm": "Eltávolít {count} elavult RUBISE-alkalmazás eszközt a Home Assistantból? {names}",
          "haCleanupNone": "Nincs elavult RUBISE-alkalmazás eszköz a Home Assistantban.",
          "haCleanupDone": "{count} elavult RUBISE-alkalmazás eszköz eltávolítva a Home Assistantból.",
          "signedOut": "Kijelentkeztetve",
          "revocationReason": "Ok: {{reason}}",
          "rejectTakeover": "Kérés elutasítása",
          "historyPage": "{{page}}. oldal / {{pages}}",
          "notificationReady": "RUBISE-jelzések kész",
          "registrationHistory": "Regisztrációs előzmények",
          "notificationPaused": "RUBISE-jelzések szüneteltetve",
          "approveTakeover": "Fiókváltás jóváhagyása",
          "rejectTakeoverTitle": "Elutasítja ezt a fiókváltást?",
          "lastTrustedActivity": "Utolsó megbízható tevékenység: {{time}}",
          "approveTakeoverTitle": "Jóváhagyja ezt a fiókváltást?",
          "revokedRetention": "Visszavont rekord megőrzése (nap)",
          "inactiveExpiry": "Inaktív regisztráció lejárata (nap)",
          "rejectTakeoverWarning": "A kérelmező fiók semmilyen jogkört nem kap. A jelenlegi regisztráció és hozzárendelés változatlan marad.",
          "retentionConfirm": "{{count}} regisztráció már túllépte a(z) {{days}} nap inaktivitást, és azonnal visszavonásra kerül. Alkalmazza ezt a rövidebb lejáratot?",
          "retentionConfirm_one": "{{count}} regisztráció már túllépte a(z) {{days}} nap inaktivitást, és azonnal visszavonásra kerül. Alkalmazza ezt a rövidebb lejáratot?",
          "retentionHelp": "A függőben lévő, aktív és kijelentkeztetett eszközök 1–365 inaktív nap után visszavonásra kerülnek. A letiltott eszközök kivételek. A visszavont részletek 7–365 napig maradnak meg.",
          "approveTakeoverWarning": "A korábbi hozzárendelés és minden működési eszközkulcs eltávolításra kerül. Az új Home Assistant-fióknak be kell fejeznie a beállítást, mielőtt bármilyen RUBISE-jogkört kapna.",
          "orphanedTransport": "A lecserélt Home Assistant mobilalkalmazás-átvitelt nem sikerült automatikusan törölni. Nincs RUBISE-jogköre; távolítsa el a régi Home Assistant eszközbejegyzést karbantartás közben.",
          "takeoverPending": "Egy másik Home Assistant-felhasználótól érkező újracsatlakozást ez az eszköz ekkor ellenőrizte: {{time}}. Jogkör nem lett átruházva. Tekintse át a fiókot, és vonja vissza ezt a regisztrációt, ha a változás nem várt.",
          "denyRoleRequest": "Szerepkörkérés elutasítása",
          "effectiveRole": "Jóváhagyott szerepkör: {{role}}",
          "approveWithoutNotifications": "Jóváhagyás értesítések nélkül",
          "roleRequestPending": "Kért szerepkör: {{role}}. A riasztóvezérlők szünetelnek, amíg ezt a kérést az eszközbeállításban el nem döntik.",
          "denyRoleConfirm": "Elutasítja a(z) {{role}} szerepkör kérését? A jelenlegi jóváhagyott szerepkör és az eszközregisztráció megmarad.",
          "disabled": "Letiltva",
          "manageRegistration": "Regisztráció kezelése",
          "sosButton": {
            "title": "SOS-gomb",
            "confirm": "Ezen a telefonon SOS-gomb jelenik meg. A nyomva tartás vészhelyzetet vált ki. PIN nem szükséges.",
            "limit": "Ebben a kiadásban csak személyes telefonokhoz.",
            "hiddenUntilOn": "Amíg az SOS ki van kapcsolva, a gomb rejtve marad."
          },
          "notifyNameConflict": "Ez a RUBISE-regisztráció és egy másik alkalmazás ugyanazon a telefonon, általában a Home Assistant Companion, ugyanazt a Home Assistant notify nevet használja: {{service}}. Az azt használó automatizálások rossz alkalmazást érhetnek el. Vonja vissza ezt a regisztrációt, ha a RUBISE-alkalmazás már nincs telepítve, vagy nyissa meg a RUBISE-alkalmazást, hogy a saját nevén regisztráljon.",
          "replacedTargetOff": "Ez a telefon átvette az értesítéseket innen: {{name}}, amely továbbra sem kap jelzéseket.",
          "bringBackReplaced": "{{name}} visszahozása"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Az eszköz aktív",
            "help": "Állítsa vissza ezt az eszközt, ha eltávolították a RUBISE-ból."
          },
          "target_available": {
            "label": "A Home Assistant eléri az alkalmazást",
            "help": "Nyissa meg az alkalmazást, és ellenőrizze a Home Assistant értesítési regisztrációját és az engedélyeket."
          },
          "user_assigned": {
            "label": "RUBISE-felhasználó hozzá van rendelve",
            "help": "Válassza ki az eszköz tulajdonosát vagy használóját."
          },
          "personal_profile": {
            "label": "A Személyes profil ki van választva",
            "help": "A biztonságos eszközjóváhagyáshoz a Személyes profil szükséges."
          },
          "target_enabled": {
            "label": "A RUBISE-jelzések engedélyezve vannak",
            "help": "Kapcsolja be a RUBISE-jelzések fogadását ezen az eszközön, majd mentsen újra."
          },
          "secure_action_enabled": {
            "label": "A biztonságos eszközjóváhagyás engedélyezve van",
            "help": "Engedélyezze a biztonságos eszközjóváhagyást a védett riasztási műveletekhez."
          },
          "capability_supported": {
            "label": "A hitelesített műveletek támogatottak",
            "help": "Frissítse vagy regisztrálja újra a RUBISE-alkalmazást, hogy a Home Assistant a hitelesített műveletek támogatását jelentse."
          },
          "restore_reconciled": {
            "label": "A visszaállított biztonsági állapot egyeztetve van",
            "help": "Biztonsági mentés visszaállítása után tekintse át és mentse az eszköz hozzárendelését."
          },
          "user_access": {
            "label": "A hozzárendelt felhasználónak jelenleg van hozzáférése",
            "help": "Tekintse át a felhasználó hozzáférési ütemezését és jogosultságait."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Ajtó / kapu",
          "description": "Jelzi, hogy egy ajtó, kapu vagy hasonló érintkezőérzékelő nyitva vagy zárva van-e. Általában riasztást vált ki, amikor kinyílik."
        },
        "window": {
          "label": "Ablak",
          "description": "Jelzi, hogy egy ablak-érintkezőérzékelő nyitva vagy zárva van-e. Általában riasztást vált ki, amikor kinyílik."
        },
        "opening": {
          "label": "Nyílás",
          "description": "Jelzi, hogy egy ajtó, ablak, nyílás vagy hasonló nyílászáró nyitva vagy zárva van-e."
        },
        "motion": {
          "label": "Mozgás",
          "description": "Mozgást jelez. Általában riasztást vált ki, amikor a mozgás aktívvá válik."
        },
        "occupancy": {
          "label": "Jelenlét",
          "description": "Jelenlétet vagy foglaltságot jelez. Általában riasztást vált ki, amikor a jelenlét aktívvá válik."
        },
        "vibration": {
          "label": "Rezgés",
          "description": "Rázkódást, manipulálást, ütést vagy mozgást jelez egy védett tárgyon."
        },
        "smoke": {
          "label": "Füst",
          "description": "Füstérzékelést jelez. Általában biztonsági jelzésekhez és sürgős értesítésekhez használják."
        },
        "moisture": {
          "label": "Nedvesség / vízszivárgás",
          "description": "Víz- vagy nedvességérzékelést jelez. Általában biztonsági jelzésekhez vagy automatizálási reakciókhoz használják."
        },
        "gas": {
          "label": "Gáz",
          "description": "Veszélyes gáz érzékelését jelzi. Általában biztonsági jelzésekhez és sürgős értesítésekhez használják."
        },
        "carbonMonoxide": {
          "label": "Szén-monoxid",
          "description": "Szén-monoxid érzékelését jelzi. Általában biztonsági jelzésekhez és sürgős értesítésekhez használják."
        },
        "tamper": {
          "label": "Szabotázs",
          "description": "Jelzi, hogy egy érzékelőt vagy eszközt kinyitottak, elmozdítottak vagy manipuláltak."
        },
        "battery": {
          "label": "Akkumulátor",
          "description": "Alacsony akkumulátorszintet jelez. Általában karbantartási értesítésekhez hasznos, nem behatolási riasztás kiváltójaként."
        },
        "unknown": {
          "label": "Ismeretlen",
          "description": "Az entitás nem tesz közzé felismert eszközosztályt. Kézzel továbbra is hozzáadhatja, de ellenőrizze, melyik állapot számítson aktívnak."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lámpa",
          "description": "Be- és kikapcsolható, és támogathat fényerőt, színt vagy effekteket."
        },
        "switch": {
          "label": "Kapcsoló",
          "description": "Egyszerű be/ki eszköz, például szirénareié, dugalj vagy hálózati kapcsoló."
        },
        "button": {
          "label": "Gomb",
          "description": "Pillanatnyi művelet, például újraindítás, impulzus, teszt vagy kiváltás. A gombok nem maradnak be- vagy kikapcsolva."
        },
        "script": {
          "label": "Szkript",
          "description": "Home Assistant szkriptet futtat. Összetett riasztási reakciókhoz hasznos."
        },
        "scene": {
          "label": "Jelenet",
          "description": "Egy mentett Home Assistant jelenetet aktivál."
        },
        "siren": {
          "label": "Sziréna",
          "description": "Szirénaentitást vezérel, ha elérhető. Riasztás által kiváltott reakciókhoz hasznos."
        },
        "select": {
          "label": "Választó",
          "description": "Haladó vezérelhető entitás kiválasztható opciókkal. Csak akkor használja, ha érti az eszköz viselkedését."
        },
        "number": {
          "label": "Szám",
          "description": "Haladó vezérelhető entitás numerikus értékekkel. Csak akkor használja, ha érti az eszköz viselkedését."
        }
      },
      "badges": {
        "connected": "Csatlakoztatva",
        "available": "Elérhető",
        "unavailable": "Nem elérhető",
        "unknown": "Ismeretlen",
        "rubiseEntity": "RUBISE entitás",
        "sourceManaged": "Forrás által kezelt",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrált RF Bridge",
        "externalRfBridge": "Külső RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensorok"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Az integrált RF Bridge által közzétett binary sensorok. Csak akkor láthatók, ha az RF Bridge binary sensor közzététele engedélyezve van."
      },
      "sourceManaged": {
        "title": "Forrás által kezelt binary sensorok",
        "description": "Ezeket az entitásokat a RUBISE Home Alarm források, például az MQTT vagy az RF Bridge hozzák létre vagy kezelik. Alapértelmezés szerint el vannak rejtve itt, hogy elkerüljük a kettős kötéseket.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Külső RF Bridge",
          "haEntity": "HA-entitás",
          "rubiseInternal": "RUBISE",
          "unknown": "Ismeretlen"
        },
        "actions": {
          "manageMqtt": "Kezelés az MQTT-kezelőben",
          "manageRfBridge": "Kezelés az RF Bridge-ben",
          "manageSensors": "Kezelés az Érzékelőkben",
          "internalSource": "Belső forrás",
          "unknownSource": "Ismeretlen forrás"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Véglegesen törli ezt az eltávolított entitást a RUBISE-ból?",
        "homeAssistantUnchanged": "A mögöttes Home Assistant entitás vagy eszköz nem törlődik.",
        "purgedFeedback": "Az eltávolított entitás véglegesen törölve a RUBISE tárolójából. Újra felderíthető, ha még létezik a Home Assistantban.",
        "excludeWarning": "Eltávolítja ezt az entitást a RUBISE-ból? Az élő RUBISE-kapcsolatai leválasztásra kerülnek, és az Eltávolított eszközök között elérhető marad a visszaállításhoz.",
        "purgeWarning": "Ez törli a mentett kizárást, és nem vonható vissza. Ha az entitás még létezik a Home Assistantban, a felderítés újra felajánlhatja új jelöltként.",
        "excludedFeedback": "Az entitás eltávolítva a RUBISE-ból. {{count}} élő kapcsolat leválasztva.",
        "excludedFeedback_one": "Az entitás eltávolítva a RUBISE-ból. {{count}} élő kapcsolat leválasztva.",
        "restoredFeedback": "Az entitás visszakerült a felderítésbe. Tekintse át és engedélyezze újra, mielőtt riasztási útvonalakat válthatna ki."
      },
      "lifecycle": {
        "sosUse": "Az érzékelőt használó SOS-indítóforrások: {{count}}. Amíg az érzékelő el van távolítva, nem indíthatnak SOS-t, a végleges törlés pedig törli őket.",
        "recoveryUnavailable": "Az elem mentett beállításai hiányoznak, ezért nem állítható vissza. Válaszd a(z) „{{purge}}”, majd a(z) „{{suppressed}}” alatt a(z) „{{forget}}” lehetőséget, és add hozzá újra.",
        "views": {
          "active": "Aktív",
          "suppressed": "Elnyomva",
          "needs_attention": "Figyelmet igényel",
          "excluded": "Kizárva"
        },
        "types": {
          "action_target": "Riasztási művelet",
          "notification_target": "Értesítési cél",
          "alarm_sensor": "Riasztóérzékelő",
          "event_source": "Eseményforrás",
          "credential_reader": "Hitelesítőolvasó"
        },
        "actions": {
          "enable": "Engedélyezés",
          "disable": "Letiltás",
          "restore": "Visszaállítás",
          "forget": "Elfelejtés",
          "exclude": "Kizárás",
          "purge": "Végleges törlés"
        },
        "selectResource": "{{name}} kiválasztása",
        "selected": "{{count}} kiválasztva",
        "selected_one": "{{count}} kiválasztva",
        "viewsLabel": "Életciklus-nézetek",
        "title": "Életciklus-központ",
        "previewTitle": "Életciklus-módosítások áttekintése",
        "empty": "Egyetlen erőforrás sem felel meg ennek az életciklus-nézetnek.",
        "confirm": {
          "enable": "A futásidejű használat folytatódik. A változatlan függőségek csak akkor folytatódnak, ha minden szükséges erőforrás aktív és engedélyezett.",
          "disable": "A futásidejű használat szünetel, de a mentett függőségek csatolva maradnak.",
          "forget": "Az elnyomási sírkő véglegesen törlődik. A felderítés ismét felajánlhatja ezt az erőforrást.",
          "restore": "Az erőforrás letiltva áll vissza. A tőle függő szabályok felfüggesztve maradnak, amíg meg nem nyomja az Engedélyezés gombot. A változatlan biztonságos kapcsolatok most visszaállnak; a biztonsági jogkörhöz továbbra is kézi jóváhagyás kell.",
          "purge": "A konfiguráció és a helyreállítási adatok véglegesen törlődnek. Egy minimális sírkő marad, hogy a felderítés ne hozhassa létre újra az erőforrást.",
          "exclude": "Az erőforrás le lesz tiltva, leválasztva az éles használatról, és elnyomva a felderítésből. A biztonságos kapcsolatok megmaradnak az ütközésellenőrzött visszaállításhoz."
        },
        "previewDescription": "{{action}} áttekintése {{count}} erőforrásra. A teljes köteg sikerül, vagy egyetlen módosítás sem kerül mentésre.",
        "previewDescription_one": "{{action}} áttekintése {{count}} erőforrásra. A teljes köteg sikerül, vagy egyetlen módosítás sem kerül mentésre.",
        "description": "Kezelje egy helyen az általános RUBISE-erőforrásokat. Az ESPHome-kezelő és az RF Bridge erőforrásai a saját paneljükön maradnak.",
        "providers": {
          "manual": "Kézi",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion alkalmazás",
          "mobile_app": "Mobilalkalmazás",
          "ha_entity": "Home Assistant entitás",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant címke",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Állapot ismeretlen",
          "runtime": "Futás",
          "available": "Elérhető",
          "unavailable": "Nem elérhető"
        }
      },
      "dialogs": {
        "activeStates": "Aktív állapotok (vesszővel elválasztva)",
        "activeStatesHelp": "Alapértelmezett: on",
        "addAlarmInput": "Riasztóbemenet hozzáadása",
        "addCustomEvent": "Egyéni esemény hozzáadása",
        "addCustomTarget": "Egyéni cél hozzáadása",
        "addEvent": "Esemény hozzáadása",
        "addSensorSource": "Hozzáadás érzékelőforrásként",
        "addTarget": "Cél hozzáadása",
        "bind": "Kötés",
        "bindHeading": "Kötés — {{name}}",
        "createNewSensor": "Új érzékelő létrehozása",
        "customEventIntro": "Az egyéni események megjelennek a Receptek műveletszerkesztőjében, és a Home Assistant eseménybuszon keresztül váltódnak ki. Akkor használja őket, ha saját automatizálásokat szeretne indítani az eszközök közvetlen vezérlése helyett.",
        "customEventNameHelp": "Ember által olvasható címke, amely a Receptek műveletválasztójában jelenik meg",
        "customEventTypeHelp": "A kiváltandó Home Assistant eseménytípus-karakterlánc",
        "customEventTypes": "Egyéni típusok (vesszővel elválasztva, opcionális)",
        "customTargetEntityHelp": "Az eszköz teljes Home Assistant entitásazonosítója",
        "customTargetNameHelp": "Alapértelmezés szerint az entitás barátságos neve vagy entitásazonosítója",
        "displayNameHelp": "Alapértelmezés szerint a szolgáltatásnév olvasható változata",
        "displayNameOptional": "Megjelenített név (opcionális)",
        "displayNamePickerHelp": "Megjelenik az értesítési célválasztókban",
        "enableTargetNow": "Engedélyezés értesítési célként most",
        "entityFound": "Megtalálva: {{name}} — állapot: {{state}}",
        "entityFoundName": "Megtalálva: {{name}}",
        "entityId": "Entitásazonosító",
        "entityIdHelp": "A riasztóbemenet-kiváltóként használandó teljes Home Assistant entitásazonosító",
        "entityLabel": "Entitás",
        "entityNotFound": "Nem található a Home Assistantban — ennek ellenére mentésre kerül.",
        "eventType": "Eseménytípus",
        "eventTypeHelp": "A Home Assistant eseménytípusa, amelyet ez a cél értesítés fogadásakor kivált",
        "eventTypesFilter": "Eseménytípus-szűrő (opcionális — ha egyik sincs kiválasztva, minden esemény kiváltja)",
        "label": "Címke",
        "linkExistingSensor": "Társítás meglévő érzékelőhöz",
        "missingEventType": "hiányzó eseménytípus",
        "notifyEntityHelp": "Válasszon vagy adjon meg egy Home Assistant notify entitást. A Böngésző push célok HTML5 visszahívásokat használnak, ha elérhetők.",
        "notifyService": "Notify szolgáltatás",
        "notifyServiceHelp": "Használja a Home Assistant notify szolgáltatás nevét. A notify. előtag opcionális.",
        "outputModes": {
          "notificationMirror": "Minden egyező értesítés tükrözése",
          "routedTarget": "Irányított cél"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Egyéni mezők",
          "custom_payload": "Egyéni payload",
          "full_safe": "Teljes biztonságos",
          "standard": "Szokásos"
        },
        "payloadProfiles": {
          "basicMessage": "Alap üzenet",
          "customData": "Egyéni adat",
          "mobileApp": "Mobilalkalmazás-kompatibilitás",
          "titleMessage": "Cím + üzenet"
        },
        "selectSensor": "Érzékelő kiválasztása",
        "sensorIdExtHelp": "A _ext végződés kötelező az entitáshoz kötött érzékelőknél",
        "sensorIdPatternHelp": "Meg kell felelnie a [a-z0-9_]+ mintának; a _ext végződés ajánlott",
        "staticEventData": "Statikus eseményadat JSON",
        "staticEventDataHelp": "Opcionális objektum, amely a kiváltott Home Assistant eseménybe kerül. Példa: {\"route\":\"security\"}",
        "targetExists": "Ez a cél már létezik. A mentés frissíti a nevét és az engedélyezett állapotát.",
        "targetSensor": "Célérzékelő"
      },
      "errors": {
        "eventTypeFormat": "Az eseménytípus csak betűket, számokat és aláhúzásjeleket tartalmazhat",
        "alreadyRegistered": "Ez a cél már regisztrálva van",
        "bindingFailed": "Az érzékelőkötés sikertelen",
        "entityIdRequired": "Az entitásazonosító kötelező",
        "eventTypeRequired": "Az eseménytípus kötelező",
        "lifecycleFailed": "Az értesítési eszköz életciklus-módosítása sikertelen",
        "notifyEntityRequired": "A notify entitás kötelező",
        "notifyServiceRequired": "A notify szolgáltatás kötelező",
        "selectExistingSensor": "Válasszon egy meglévő érzékelőt",
        "sensorIdExists": "Az érzékelőazonosító már létezik",
        "sensorIdFormat": "Az érzékelőazonosítónak meg kell felelnie a [a-z0-9_]+ mintának",
        "sensorIdRequired": "Az érzékelőazonosító kötelező",
        "sensorNameRequired": "Az érzékelő neve kötelező",
        "sensorNotFound": "Az érzékelő nem található"
      }
    },
    "recipes": {
      "title": "Receptek",
      "alarmReactions": "Riasztási reakciók",
      "inputAdapters": "Bemeneti adapterek",
      "vacationSchedules": "Szabadságütemezések",
      "addAlarmAction": "Riasztási művelet hozzáadása",
      "editAlarmAction": "Riasztási művelet szerkesztése",
      "addSchedule": "Ütemezés hozzáadása",
      "editSchedule": "Ütemezés szerkesztése",
      "noAlarmActions": "Nincs beállított riasztási művelet.",
      "noSchedules": "Nincs beállított ütemezés.",
      "noActions": "Nincs művelet",
      "test": "Teszt",
      "testing": "Tesztelés...",
      "fired": "Kiváltva!",
      "vacation": {
        "title": "Szabadságütemezések",
        "haTime": "HA-idő",
        "schedulerStatus": "Ütemező",
        "schedulerActive": "aktív",
        "schedulerDisabled": "letiltva",
        "registeredSchedules": "regisztrált ütemezés",
        "invalidSchedulesWarning": "{{count}} érvénytelen ütemezés nincs regisztrálva.",
        "invalidSchedulesWarning_one": "{{count}} érvénytelen ütemezés nincs regisztrálva.",
        "addSchedule": "Szabadságütemezés hozzáadása",
        "editSchedule": "Ütemezés szerkesztése",
        "empty": {
          "title": "Még nincs szabadságütemezés.",
          "description": "Hozzon létre egy egyszerű ütemezést, amely bekapcsolja a lámpákat vagy kapcsolókat, amíg távol van."
        },
        "name": "Ütemezés neve",
        "enabled": "Engedélyezve",
        "manualOn": "Kézi bekapcsolás",
        "manualOnHelp": "Kézi szabadság mód ehhez az ütemezéshez. Nem tiltja le az ütemezett végrehajtást.",
        "days": "Napok",
        "everyDay": "Minden nap",
        "startTime": "Kezdési idő",
        "endTime": "Befejezési idő",
        "startAction": "Kezdési művelet",
        "endActionHelp": "A befejezési műveletek csak akkor futnak, ha az ütemezésnek van kifejezett befejezési művelete.",
        "test": "Teszt",
        "nextRun": "Következő",
        "nextRunNone": "Nincs következő futás",
        "lastRun": "Utolsó",
        "neverRun": "Még nem futott",
        "lastResult": "Utolsó eredmény",
        "errors": {
          "scheduleFailed": "Az ütemezés sikertelen."
        },
        "validation": {
          "nameRequired": "Az ütemezés neve kötelező",
          "daysRequired": "Válasszon legalább egy napot",
          "invalidTime": "Adjon meg érvényes időpontot",
          "actionRequired": "Válasszon műveletcélt és szolgáltatást"
        },
        "requireVacationMode": "Szabadság mód megkövetelése",
        "requireVacationModeHelp": "Ha engedélyezve van, ez az ütemezés csak akkor fut, amíg a riasztó élesítve van szabadság módban.",
        "status": {
          "disabled": "Letiltva",
          "invalid": "Érvénytelen",
          "no_action": "Nincs művelet",
          "scheduled": "Ütemezve",
          "completed": "Befejezve"
        },
        "scope": "Hatókör",
        "manualSimulation": {
          "label": "Kézi szabadságszimuláció",
          "description": "Azonnal bekapcsolja ezt az ütemezést kézi jelenlétszimulációhoz vagy teszteléshez. Az ütemezett kezdési és befejezési időpontok továbbra is normálisan működnek.",
          "badge": "Kézi szimuláció",
          "help": "Úgy futtatja ezt a szabadságütemezést, mintha éppen aktív lenne. Hasznos jelenlétszimulációhoz vagy teszteléshez. Az ütemezett kezdési és befejezési időpontok továbbra is normálisan működnek.",
          "on": "Kézi szimuláció bekapcsolva",
          "off": "Kézi szimuláció kikapcsolva"
        },
        "onlyVacationMode": {
          "label": "Csak Szabadság módban fusson",
          "description": "Ha engedélyezve van, ez az ütemezés csak akkor fut, amíg a riasztó élesítve van szabadság módban. Kapcsolja ki, ha azt szeretné, hogy ugyanaz a jelenlétrutin akkor is fusson, amikor a Szabadság mód nem aktív.",
          "badge": "Csak Szabadság mód"
        },
        "startActions": "Kezdési műveletek",
        "endActions": "Befejezési műveletek",
        "actionsHelp": "A kezdési műveletek a kezdési időpontban futnak. A befejezési műveletek csak akkor futnak, ha be van állítva befejezési időpont.",
        "endActionsHelp": "A befejezési műveletek a befejezési időpontban futnak. Hagyja üresen, hogy a RUBISE lehetőség szerint biztonságos fordított műveleteket származtasson.",
        "enabledHelp": "Lehetővé teszi, hogy ez a szabadságütemezés a megadott időpontban lefusson.",
        "enabledBadge": "Engedélyezve",
        "disabledBadge": "Letiltva",
        "controls": "Vezérlők",
        "scheduleControls": "Ütemezési vezérlők",
        "scopeAndControl": "Hatókör és vezérlés",
        "browserTime": "Böngészőidő",
        "timezoneMismatch": "Az időzónák eltérnek — az ütemezési időpontokat Home Assistant-idő szerint értelmezi a rendszer."
      },
      "manualOn": "Kézi BE",
      "fields": {
        "label": "Címke",
        "triggerWhenAlarmStateIs": "Akkor váltson ki, ha a riasztó állapota:",
        "offTime": "Kikapcsolási idő",
        "activeDays": "Aktív napok",
        "onlyVacationMode": "Csak Szabadság módban aktív",
        "manualOverrideActive": "Kézi felülbírálás aktív",
        "manualOverrideHelp": "Arra kényszeríti a bekapcsolási műveleteket, hogy a riasztó állapotától függetlenül azonnal lefussanak. Teszteléshez hasznos.",
        "onTimeActions": "Bekapcsolási idejű műveletek (a kikapcsolási idő automatikusan megfordítja a turn_on -> turn_off műveletet):",
        "triggerWhenSensorAlertFires": "Ha egy Érzékelőjelzés kiváltódik:"
      },
      "description": "A Receptek egyszerű műveleteket futtatnak, amikor a riasztó állapota megváltozik, vagy elérkezik egy ütemezés. Vezérelhetnek lámpákat, kapcsolókat, jeleneteket, szkripteket, vagy kompatibilitási eseményeket bocsáthatnak ki. A Receptek nem helyettesítik a Home Assistant automatizálásokat; gyakori, riasztásközpontú parancsikonokat nyújtanak.",
      "tabs": {
        "alarmReactions": "Riasztási reakciók",
        "actionSchedules": "Műveletütemezések",
        "vacationSchedules": "Szabadságütemezések",
        "alarmScheduler": "Riasztóütemező",
        "smartArmTriggers": "Okos élesítési eseményindítók",
        "tags": "Címkék"
      },
      "help": {
        "alarmReactions": "Műveleteket futtat, amikor a riasztó a kiválasztott állapotba lép, például riasztás, élesítve távol vagy hatástalanítva, vagy amikor egy kapcsolt Érzékelőjelzés-szabály kiváltódik.",
        "actionSchedules": "Rögzített időpontban futtat műveleteket. Az ütemezés opcionálisan egy riasztási módra korlátozható.",
        "vacationSchedules": "Jelenlétet imitáló műveleteket futtat, amíg távol van, vagy amíg a Szabadság mód aktív.",
        "alarmScheduler": "Rögzített időpontokban automatikusan élesíti a riasztót. Az ütemezett hatástalanítás opcionális, és óvatosan használandó.",
        "smartArmTriggers": "Lehetővé teszi, hogy a kiválasztott érzékelők élesítést kérjenek a szokásos riasztási csatornán keresztül. Az Okos élesítés csak élesíthet; soha nem hatástalanítja a riasztót."
      },
      "actions": {
        "title": "Műveletek",
        "add": "Művelet hozzáadása",
        "addReaction": "Reakció hozzáadása",
        "deviceAction": "Eszközművelet",
        "deviceActionHelp": "Vezéreljen egy ismert Home Assistant entitást, amelyet a RUBISE közvetlenül kezelni tud, például lámpát, kapcsolót, jelenetet, szkriptet vagy segédet.",
        "customEvent": "Egyéni esemény",
        "customEventHelp": "Az Egyéni esemény Home Assistant eseményt vált ki olyan automatizálásokkal vagy integrációkkal való kompatibilitáshoz, amelyeket a RUBISE nem közvetlenül vezérel.",
        "editorHelp": "Ha van, válasszon regisztrált célt. Kézi entitásazonosítót csak akkor használjon, ha a cél nincs a listán.",
        "eventType": "Eseménytípus",
        "eventData": "Esemény adatai (JSON)",
        "eventDataHelp": "Használjon érvényes JSON-t. Ha nincs szükség adatra, használja a {} értéket.",
        "customEvents": "Egyéni események",
        "noTargets": "Még nincs regisztrált cél. Nyissa meg az Eszközöket, és regisztráljon egy célt, vagy adja meg kézzel az entitásazonosítót.",
        "entityId": "Entitásazonosító",
        "state": "Állapot",
        "entityNotFound": "Az entitás nem található a Home Assistantban",
        "selectAction": "Művelet kiválasztása...",
        "service": "Szolgáltatás, például turn_on",
        "types": {
          "device": "Eszközművelet",
          "homeAssistantService": "Home Assistant szolgáltatás",
          "sceneScript": "Jelenet vagy szkript",
          "customEvent": "Egyéni esemény"
        },
        "helpers": {
          "device": "Vezéreljen egy ismert Home Assistant entitást, amelyet a RUBISE közvetlenül kezelni tud, például lámpát, kapcsolót, jelenetet, szkriptet vagy segédet.",
          "homeAssistantService": "Hívjon meg egy Home Assistant szolgáltatást, például light.turn_on, switch.turn_off vagy script.turn_on.",
          "sceneScript": "Jelenet aktiválása vagy szkript futtatása.",
          "customEvent": "Home Assistant esemény kiváltása más automatizálásokkal vagy integrációkkal való kompatibilitáshoz.",
          "eventData": "Az esemény adatainak érvényes JSON-nak kell lenniük. Ha nincs szükség adatra, használja a {} értéket.",
          "serviceData": "Opcionális Home Assistant szolgáltatásadat JSON-ként. Ha nincs szükség adatra, használja a {} értéket."
        },
        "editor": {
          "type": "Művelet típusa",
          "chooseRegisteredTarget": "Regisztrált cél kiválasztása",
          "manualEntityHelp": "Csak akkor használja, ha a cél nincs a listán.",
          "noTargets": "Nem található regisztrált cél. Adja meg kézzel a Home Assistant entitásazonosítóját.",
          "serviceName": "Szolgáltatás neve",
          "serviceData": "Szolgáltatásadat (JSON)",
          "addSuccessAction": "Siker esetén futó művelet hozzáadása",
          "addReactionAction": "Reakcióművelet hozzáadása",
          "addScheduledAction": "Ütemezett művelet hozzáadása",
          "addStartAction": "Kezdési művelet hozzáadása",
          "addEndAction": "Befejezési művelet hozzáadása",
          "target": "Cél",
          "manualEntityId": "Kézi entitásazonosító",
          "remove": "Művelet eltávolítása"
        },
        "validation": {
          "invalidJson": "Az esemény adatainak érvényes JSON-nak kell lenniük. Ha nincs szükség adatra, használja a {} értéket."
        },
        "compatibilityAcknowledge": "Tudomásul veszem, hogy ez a kompatibilitási művelet működtetheti a kiválasztott Home Assistant entitást.",
        "compatibilityWarning": "A haladó kézi szolgáltatáshívások megkerülik a regisztrált műveletszerkesztőt. A RUBISE végrehajtáskor továbbra is ellenőrzi a doménjüket, szolgáltatásukat, entitásukat és adataikat.",
        "devicesGroup": "Eszközök",
        "eventOptionPrefix": "[Esemény] {{name}}"
      },
      "dialogs": {
        "addReaction": "Riasztási reakció hozzáadása",
        "editReaction": "Riasztási reakció szerkesztése",
        "reactionSubtitle": "Home Assistant műveletet küld, amikor a kiválasztott riasztási állapotok fennállnak, vagy egy kapcsolt Érzékelőjelzés kiváltódik.",
        "triggerHelp": "Válassza ki, mely riasztási állapotok futtatják ezt a reakciót. Példa: a Riasztás állapot felkapcsolja a lámpákat, amikor a riasztó kiváltódik.",
        "actionScheduleSubtitle": "Rögzített időpontban futtat műveleteket. Az ütemezés opcionálisan egy riasztási módra korlátozható.",
        "vacationSubtitle": "Jelenlétet imitáló műveleteket futtat, amíg távol van, vagy amíg a Szabadság mód aktív.",
        "alarmScheduleSubtitle": "Riasztóélesítést vagy opcionálisan hatástalanítást kér a meglévő riasztási csatornán keresztül.",
        "overnightHelp": "Az éjszakába nyúló tartományok támogatottak. Például a 22:00–06:00 a kiválasztott napon kezdődik, és a következő reggelig tart.",
        "sensorAlertTriggerHelp": "Válassza ki azokat az Érzékelőjelzés-szabályokat, amelyek kiváltódáskor futtatják ezt a reakciót, akkor is, ha egyetlen telefon sem kapja meg a jelzést. Használhat riasztási állapotokat, Érzékelőjelzés-szabályokat, vagy mindkettőt.",
        "noSensorAlertRules": "Még nincs Érzékelőjelzés-szabály. Adjon hozzá egyet az Érzékelőjelzések lapon."
      },
      "validation": {
        "nameRequired": "A név kötelező",
        "daysRequired": "Válasszon legalább egy napot",
        "invalidTime": "Adjon meg érvényes időpontot",
        "invalidJson": "Az esemény adatainak érvényes JSON-nak kell lenniük. Ha nincs szükség adatra, használja a {} értéket.",
        "triggerRequired": "Válasszon legalább egy riasztási állapotot vagy Érzékelőjelzés-szabályt"
      },
      "modeFilters": {
        "always": "Mindig",
        "disarmed": "Csak hatástalanítva",
        "armedHome": "Csak élesítve otthon",
        "armedAway": "Csak élesítve távol",
        "armedNight": "Csak élesítve éjszaka",
        "armedVacation": "Csak élesítve szabadság",
        "armedCustomBypass": "Csak élesítve egyéni kihagyással"
      },
      "actionSchedules": {
        "add": "Műveletütemezés hozzáadása",
        "edit": "Műveletütemezés szerkesztése",
        "modeFilter": "Riasztási módkorlát",
        "empty": {
          "title": "Még nincs műveletütemezés.",
          "description": "Adjon hozzá egy ütemezést, hogy egyszerű Home Assistant műveleteket futtasson rögzített időpontban."
        },
        "startActions": "Kezdési műveletek",
        "endActions": "Befejezési műveletek",
        "regenerateEndActions": "Befejezési műveletek újragenerálása",
        "regenerateConfirm": "Lecseréli a jelenlegi befejezési műveleteket a kezdési műveletekből származtatott biztonságos ellentétekre?",
        "endActionsHelp": "A befejezési műveletek a befejezési időpontban, a megjelenített sorrendben futnak. A kezdési fázistól függetlenül tárolódnak."
      },
      "scheduler": {
        "add": "Riasztási ütemezés hozzáadása",
        "edit": "Riasztási ütemezés szerkesztése",
        "alarmAction": "Riasztási művelet",
        "time": "Idő",
        "timezone": "Időzóna",
        "allowDisarm": "Engedélyezze, hogy ez az ütemezés hatástalanítsa a riasztót",
        "allowDisarmHelp": "Az ütemezett hatástalanítás csökkentheti a biztonságot. Csak megbízható rutinokhoz engedélyezze.",
        "disarmWarning": "Az ütemezett hatástalanítás csökkentheti a biztonságot. Csak megbízható rutinokhoz használja.",
        "disarmBadge": "Ütemezett hatástalanítás",
        "successActions": "Siker utáni műveletek",
        "successActionsHelp": "Opcionális műveletek, amelyek csak az ütemezett riasztási művelet sikere után futnak.",
        "empty": {
          "title": "Még nincs riasztási ütemezés.",
          "description": "Adjon hozzá egy ütemezést a riasztó automatikus élesítéséhez."
        },
        "actions": {
          "armHome": "Élesítés otthon",
          "armAway": "Élesítés távol",
          "armNight": "Élesítés éjszaka",
          "armVacation": "Élesítés szabadság",
          "armCustomBypass": "Élesítés egyéni kihagyással",
          "disarm": "Hatástalanítás"
        },
        "pinPolicies": {
          "backend": "Riasztóbeállítások használata",
          "always": "Mindig PIN szükséges",
          "never": "Nincs PIN, csak ha a háttérrendszer engedi"
        },
        "validation": {
          "disarmRequiresConfirmation": "Ütemezett hatástalanítás mentése előtt kapcsolja be az ütemezett hatástalanítás megerősítését."
        },
        "approved": "Jóváhagyva",
        "approvalRequired": "Jóváhagyás szükséges",
        "reviewApprove": "Áttekintés és jóváhagyás",
        "approvalConfirm": "Jóváhagyja pontosan ezt az ütemezést? A művelet, az időzítés, az ismétlődés vagy a sikerműveletek későbbi módosítása visszavonja a jóváhagyást. Az idő automatikusan a Home Assistant szerint alakul.",
        "scopedApprovalHelp": "A módosítások mentése visszavon minden korábbi jóváhagyást. Egy rendszergazdának át kell tekintenie és jóvá kell hagynia pontosan ezt a művelet-, időzítés-, ismétlődés- és sikerművelet-meghatározást, mielőtt engedélyezhető lenne. Az ütemezés ideje automatikusan a Home Assistant szerint alakul."
      },
      "reactions": {
        "add": "Reakció hozzáadása",
        "edit": "Reakció szerkesztése",
        "sensorAlertBadge": "Érzékelőjelzés: {{name}}",
        "ruleRemoved": "A szabály eltávolítva"
      },
      "schedules": {
        "addActionSchedule": "Műveletütemezés hozzáadása",
        "addVacationSchedule": "Szabadságütemezés hozzáadása"
      },
      "smartArm": {
        "add": "Okos élesítési eseményindító hozzáadása",
        "enableFeature": "Okos élesítési eseményindítók engedélyezése",
        "globalStatus": "Okos élesítés",
        "enabled": "Engedélyezve",
        "disabled": "Letiltva",
        "invalid": "Érvénytelen",
        "rulesConfigured": "szabály beállítva",
        "conditions": "Feltételek",
        "cooldown": "{{seconds}} mp várakozási idő",
        "oncePerWindow": "Ütemezési ablakonként egyszer",
        "delay": "függő késleltetés",
        "lastResult": "Utolsó eredmény",
        "lastOk": "Készen áll az élesítésre",
        "test": "Teszt",
        "testWouldRun": "A teszt élesítést kérne",
        "testWouldNotRun": "A teszt nem futna le",
        "sourceUnknown": "Ismeretlen forrás",
        "safetyNote": "Az Okos élesítési eseményindítók csak a meglévő riasztási csatornán keresztül kérnek élesítést. Nem hatástalaníthatnak, nem kerülhetik meg a PIN-szabályokat, és nem változtathatják meg közvetlenül a riasztó állapotát.",
        "armOnlyWarning": "Az Okos élesítés csak élesít. Óraalapú hatástalanításhoz használja a Riasztóütemezőt, és a hatástalanítást ott tartsa opt-in alapon.",
        "empty": {
          "title": "Még nincs Okos élesítési eseményindító.",
          "description": "Adjon hozzá egy eseményindítót, hogy egy megbízható érzékelő élesítést kérhessen, ha teljesülnek a megfelelő feltételek."
        },
        "pending": {
          "title": "Okos élesítés függőben",
          "runsAt": "futás ekkor",
          "cancel": "Függő élesítés megszakítása"
        },
        "dialog": {
          "add": "Okos élesítési eseményindító hozzáadása",
          "edit": "Okos élesítési eseményindító szerkesztése",
          "subtitle": "Válasszon érzékelőt, eseményindítót, élesítési műveletet, ütemezést és védelmeket. Ez a funkció csak élesítést kér."
        },
        "templates": {
          "title": "Kezdősablonok",
          "leave_house": {
            "title": "Elhagyom a házat",
            "description": "Végső kijárat, kapu vagy külső ajtó használata Élesítés távol kérésére."
          },
          "bedtime": {
            "title": "Lefekvés",
            "description": "Folyosói vagy hálószobai érzékelő használata Élesítés éjszaka kérésére este."
          },
          "manual_sensor": {
            "title": "Egyéni érzékelő",
            "description": "Kezdjen egy egyszerű, érzékelőalapú élesítési kérésből."
          },
          "area_protection": {
            "title": "Területvédelem",
            "description": "Egy területérzékelő használata a kiválasztott mód élesítésének kérésére függő késleltetés után."
          }
        },
        "sections": {
          "source": "Forrás",
          "trigger": "Eseményindító",
          "action": "Élesítési kérés",
          "schedule": "Ütemezés",
          "conditions": "Védelmek"
        },
        "fields": {
          "name": "Az eseményindító neve",
          "enabledHelp": "A letiltott Okos élesítési eseményindítók mentve maradnak, de nem kérnek élesítést.",
          "manualEntity": "Kézi Home Assistant entitásazonosító",
          "durationSeconds": "Időtartam (másodperc)",
          "windowSeconds": "Záróablak (másodperc)",
          "delaySeconds": "Függő késleltetés (másodperc)",
          "pinPolicy": "PIN-szabályzat",
          "allowCancel": "Megszakítás engedélyezése a függő késleltetés alatt",
          "allowCancelHelp": "Ha az érzékelő a késleltetés alatt visszavált, a függő élesítés megszakad. Ez nem vonatkozik a(z) „Aktívvá válik” és „Kinyílik” eseményindítókra, mert a gombok és a mozgásérzékelők maguktól visszaállnak.",
          "from": "Ettől",
          "to": "Eddig",
          "timezone": "Időzóna",
          "blockTriggered": "Tiltás, amíg a riasztó kiváltott állapotban van",
          "blockTriggeredHelp": "Elkerüli új élesítési kérés indítását aktív riasztás közben.",
          "blockPending": "Tiltás, amíg a riasztó függőben van",
          "blockPendingHelp": "Elkerüli az Okos élesítési kérések halmozását a belépési vagy kilépési késleltetésre.",
          "blockSos": "Tiltás SOS / Kényszer alatt",
          "blockSosHelp": "A vészhelyzeti események megakadályozzák az automatikus élesítési kéréseket.",
          "cooldownSeconds": "Várakozási idő (másodperc)",
          "disarmBlockSeconds": "Várakozás hatástalanítás után (másodperc)",
          "disarmBlockHelp": "Az érzékelő nem élesíthet ilyen hamar hatástalanítás után, így a hazaérkezés nem élesíti újra a riasztót. A 0 kikapcsolja.",
          "oncePerWindow": "Ütemezési ablakonként egyszer",
          "oncePerWindowHelp": "Megakadályozza, hogy ugyanaz az eseményindító egyetlen ütemezett ablakban ismételten élesítsen."
        },
        "sources": {
          "choose": "Érzékelőforrás kiválasztása",
          "managed": "Kezelt érzékelők",
          "rfBridge": "RF Bridge érzékelők",
          "binarySensors": "Home Assistant binary sensorok",
          "sensor": "Kezelt érzékelő",
          "rf_bridge_sensor": "RF Bridge érzékelő",
          "ha_binary_sensor": "Home Assistant bináris érzékelő",
          "service": "Szolgáltatásforrás"
        },
        "sourceHelp": "Olyan megbízható érzékelőket használjon, amelyek szándékos jelenlétet vagy kilépési viselkedést jeleznek. Az Okos élesítés forrásai ne legyenek olyan érzékelők, amelyek gyakran ingadoznak vagy véletlenül kiváltódnak.",
        "triggers": {
          "becomesActive": "Aktívvá válik",
          "becomesInactive": "Inaktívvá válik",
          "opens": "Kinyílik",
          "closes": "Bezárul",
          "activeFor": "Aktív ennyi ideig",
          "inactiveFor": "Inaktív ennyi ideig",
          "opensThenCloses": "Kinyílik, majd bezárul"
        },
        "triggerHelp": "Válassza ki az érzékelőátmenetet, amelynek élesítést kell kérnie. Az időtartamos eseményindítók a feltételek kiértékelése előtt várnak.",
        "pinPolicies": {
          "useAlarmSettings": "Riasztóbeállítások használata",
          "neverRequirePin": "Nincs PIN, csak ha a háttérrendszer engedi",
          "requireConfirmation": "Megerősítés kérése"
        },
        "schedule": {
          "always": "Mindig aktív",
          "scheduled": "Ütemezett",
          "disabled": "Letiltva"
        },
        "scheduleHelp": {
          "always": "Ez az eseményindító bármikor kérhet élesítést.",
          "scheduled": "Ez az eseményindító csak a kiválasztott időablakban kér élesítést. Az éjszakába nyúló tartományok támogatottak.",
          "disabled": "Az eseményindító mentve van, de újraengedélyezéséig nem kér élesítést."
        },
        "validation": {
          "sourceRequired": "Válasszon forrásérzékelőt, vagy adjon meg egy Home Assistant binary sensor entitást."
        },
        "blockReasons": {
          "none": "Nincs blokkoló ok",
          "disabled": "Letiltva",
          "global_disabled": "Az Okos élesítés letiltva",
          "validation_failed": "Az ellenőrzés sikertelen",
          "schedule_disabled": "Az ütemezés letiltva",
          "outside_schedule": "Az ütemezésen kívül",
          "alarm_state_not_allowed": "A riasztó állapota nem engedélyezett",
          "alarm_triggered": "A riasztó kiváltott állapotban van",
          "alarm_pending": "A riasztó függőben van",
          "sos_active": "SOS / Kényszer aktív",
          "pending_exists": "Másik Okos élesítési kérés függőben van",
          "cooldown_active": "Várakozási idő aktív",
          "already_ran_this_window": "Ebben az ütemezési ablakban már lefutott",
          "clear_zone_active": "Egy szükséges nyugalmi zóna aktív",
          "clear_sensor_active": "Egy szükséges nyugalmi érzékelő aktív",
          "required_entity_inactive": "Egy szükséges entitás inaktív",
          "required_entity_active": "Egy olyan entitás aktív, amelynek inaktívnak kellene lennie",
          "no_motion_window": "A mozgásmentesség feltétele nem teljesül",
          "presence_home": "A jelenléti feltétel szerint valaki otthon van",
          "presence_away": "A jelenléti feltétel szerint mindenki távol van",
          "requires_confirmation": "Megerősítés szükséges",
          "pending_expired": "A késleltetés akkor járt le, amikor a Home Assistant nem futott",
          "confirmation_not_sent": "Egyetlen telefontól sem lehetett megerősítést kérni",
          "dependency_suspended": "Szüneteltetve: egy használt érzékelőt letiltottak vagy eltávolítottak",
          "no_matching_rule": "Nincs egyező szabály",
          "source_inactive": "A forrás inaktív",
          "rule_not_found": "A szabály nem található",
          "disarm_not_supported": "Az Okos élesítés nem tud hatástalanítani",
          "invalid_alarm_action": "Érvénytelen élesítési művelet",
          "source_required": "Forrás szükséges",
          "invalid_schedule": "Érvénytelen ütemezés",
          "days_required": "Válasszon legalább egy napot",
          "allowed": "Engedélyezve",
          "feature_disabled": "Az Okos élesítés letiltva",
          "rule_disabled": "A szabály letiltva",
          "schedule_inactive": "Az ütemezésen kívül",
          "pending_rule_exists": "Másik Okos élesítési kérés függőben van",
          "already_fired_this_window": "Ebben az ütemezési ablakban már lefutott",
          "zone_not_clear": "Egy szükséges nyugalmi zóna aktív",
          "sensor_not_clear": "Egy szükséges nyugalmi érzékelő aktív",
          "entity_condition_failed": "Az entitásfeltétel nem teljesül",
          "motion_recently_detected": "A közelmúltbeli mozgás feltétele nem teljesül",
          "manual_disarm_block": "Kézi hatástalanítás után blokkolva",
          "unknown_source": "Ismeretlen forrás",
          "trigger_not_matched": "Az eseményindító feltétele nem egyezik",
          "waiting_for_close": "Várakozás a zárási eseményre",
          "location_profile_disabled": "A Telefon távozása profil letiltva",
          "location_safety_ack_required": "Biztonsági tudomásulvétel szükséges",
          "location_entity_required": "Jelenlétentitás szükséges",
          "location_invalid_entity": "Érvénytelen jelenlétentitás",
          "location_state_unsafe": "A jelenlét állapota ismeretlen vagy nem elérhető",
          "location_not_home_before_departure": "Az entitás a távozás előtt nem volt Otthon",
          "location_not_away": "Az entitás nincs távol az Otthonról",
          "location_not_everyone_away": "Nem minden kiválasztott van távol",
          "location_stale": "A jelenléti frissítés túl régi",
          "location_condition_failed": "Egy ne élesíts feltétel aktív",
          "location_episode_active": "Egy távozási epizód már függőben van",
          "location_episode_completed": "Ez a távozási epizód már lefutott",
          "location_alarm_not_disarmed": "A riasztó nincs hatástalanítva",
          "household_home": "Valaki otthon van",
          "household_unavailable": "A háztartás jelenléte nem elérhető",
          "household_unknown": "Egy háztartástag tartózkodási helye ismeretlen",
          "user_absent": "A személy Távollévőként van megjelölve"
        }
      },
      "locationAware": {
        "title": "Élesítés telefon távozásakor",
        "description": "Opcionálisan élesíti a riasztót, amikor a kiválasztott Home Assistant jelenlétentitások elhagyják az Otthont. Kizárólag a Home Assistant Otthon zónáját használja.",
        "globalEnabled": "Élesítés telefon távozásakor engedélyezése",
        "add": "Telefonos élesítési profil hozzáadása",
        "minutes": "perc türelmi idő",
        "episode": "Epizód",
        "resetEpisode": "Epizód visszaállítása",
        "testWouldArm": "A teszt élesítést kérne",
        "testWouldNotArm": "A teszt nem élesítene",
        "testArmAccepted": "A tesztélesítés elfogadva",
        "testArmFailed": "A tesztélesítés sikertelen",
        "safetyNote": "Az élesítés telefon távozásakor opcionális és konzervatív. Soha nem hatástalanít, GPS-helyzeteket csak akkor tárol, ha ez be van kapcsolva, és élesítés kérése előtt ellenőrzi, hogy a riasztó még hatástalanítva van-e.",
        "armOnlyWarning": "Ez a funkció csak élesíthet. Soha nem hatástalanítja a riasztót, és soha nem kerüli meg a szokásos riasztási csatornát.",
        "policyHelp": "A Meghatározott személy egy kiválasztott személyt figyel. A Bármelyik kiválasztott az első kiválasztott entitást figyeli, amely elhagyja az Otthont. A Mindenki kiválasztott megvárja, amíg az összes kiválasztott entitás távol van.",
        "noPresenceEntities": "Nem található person vagy device_tracker entitás. Először hozzon létre egy Home Assistant személyt vagy eszközkövetőt.",
        "safetyAckText": "Engedélyezés előtt gondosan tekintse át. Az ismeretlen vagy nem elérhető helyállapotok biztonságosan elutasításra kerülnek, és az újraindítás után már távol lévő telefonok nem élesítenek, amíg vissza nem térnek Otthonra, majd újra el nem mennek.",
        "empty": {
          "title": "Még nincs telefontávozási profil.",
          "description": "Adjon hozzá egy profilt, hogy a kiválasztott telefon vagy személy Otthonról való távozása után élesítést kérjen."
        },
        "dialog": {
          "add": "Élesítés telefon távozásakor hozzáadása",
          "edit": "Élesítés telefon távozásakor szerkesztése",
          "subtitle": "Home Assistant person vagy device_tracker entitásokat használjon az élesítés kéréséhez távozás után. A RUBISE nem tárolja a helyértékeket."
        },
        "sections": {
          "departure": "Távozási eseményindító",
          "armRequest": "Élesítési kérés",
          "conditions": "Ne élesítsen, ha",
          "notificationRouting": "Értesítési útvonal"
        },
        "fields": {
          "name": "Profil neve",
          "enabledHelp": "A letiltott profilok mentve maradnak, de nem kérnek élesítést.",
          "triggerPolicy": "Eseményindítási szabályzat",
          "entities": "Jelenlétentitások",
          "primaryEntity": "Meghatározott személy",
          "graceMinutes": "Türelmi idő (perc)",
          "recentUpdateHours": "Közelmúltbeli frissítési ablak (óra)",
          "requireRecentUpdate": "Friss jelenléti frissítés megkövetelése",
          "requireRecentUpdateHelp": "Blokkolja az élesítést, ha a kiválasztott jelenlétentitások nem frissültek nemrég.",
          "requireConfirmedLocation": "Várakozás megerősített helyre az élesítés előtt",
          "requireConfirmedLocationHelp": "Kikapcsolva a RUBISE a visszaszámlálás végén élesít, még akkor is, ha ez a telefon nem tud friss helyet küldeni. Az otthoni jelentés ezt továbbra is megszakítja.",
          "manualDisarmSuppression": "Elfojtás kézi hatástalanítás után",
          "manualDisarmSuppressionHelp": "Miután ez a profil élesített, addig nem élesít újra, amíg a távozási entitás vissza nem tér Otthonra, majd újra el nem megy.",
          "safetyAcknowledged": "Tudomásul veszem, hogy ez élesítheti a riasztót, amikor a kiválasztott telefonok elhagyják az Otthont.",
          "graceRadiusEnabled": "Diagnosztikai térképi ráhagyás megjelenítése",
          "graceRadiusDistance": "Térképi megjelenítési ráhagyás",
          "graceRadiusUnit": "Egység",
          "graceRadiusHelp": "Csak vizuális segédlet. Az Otthon vagy Távol állapotot továbbra is a Home Assistant állapota dönti el; ez a ráhagyás soha nem engedélyez élesítést.",
          "behavior": "A távozási türelmi idő után",
          "targetArmMode": "Cél élesítési mód",
          "quickArmDevice": "Gyors élesítési értesítési eszköz",
          "chooseNotificationDevice": "Értesítési eszköz kiválasztása",
          "quickArmDeviceHelp": "A távozási kérés csak erre a beállított értesítési eszközre kerül elküldésre.",
          "quickArmAuthentication": "Gyors élesítés hitelesítése",
          "assignedUser": "Hozzárendelt RUBISE-felhasználó",
          "chooseUser": "Felhasználó kiválasztása",
          "assignedUserHelp": "A PIN nélküli Gyors élesítéshez szükséges, hogy a jogosultságok találgatás nélkül ellenőrizhetők legyenek.",
          "blockedResultRoute": "Értesítés, ha az élesítési kérés blokkolva lett",
          "primaryNotificationTarget": "Elsődleges értesítési cél",
          "notificationGroups": "Értesítési csoportok"
        },
        "policies": {
          "specificPerson": "A meghatározott személy távozik",
          "anySelected": "Bármelyik kiválasztott személy távozik",
          "everyoneSelected": "Minden kiválasztott távol van"
        },
        "conditions": {
          "help": "Ezek az opcionális biztosítékok különállnak a távozási eseményindítótól. Ha egy feltétel nem értékelhető ki, a profil nem élesít.",
          "add": "Feltétel hozzáadása",
          "entity": "Entitásazonosító",
          "operator": "Operátor",
          "value": "Érték",
          "operators": {
            "stateEquals": "Az állapot egyenlő",
            "stateNotEquals": "Az állapot nem egyenlő",
            "stateIn": "Az állapot valamelyike",
            "numericAbove": "A numerikus állapot nagyobb, mint",
            "numericBelow": "A numerikus állapot kisebb, mint",
            "isUnknown": "Ismeretlen",
            "isUnavailable": "Nem elérhető"
          }
        },
        "validation": {
          "entityRequired": "Válasszon legalább egy személyt vagy eszközkövetőt.",
          "primaryRequired": "Válassza ki a figyelendő meghatározott személyt.",
          "safetyAckRequired": "A profil engedélyezése előtt vegye tudomásul a biztonsági megjegyzést.",
          "quickArmDeviceRequired": "Válassza ki azt az értesítési eszközt, amely a Gyors élesítés kérést kapja.",
          "quickArmUserRequired": "Válassza ki a RUBISE-felhasználót a PIN nélküli Gyors élesítéshez.",
          "quickArmNoPinAckRequired": "Mentés előtt vegye tudomásul a PIN nélküli Gyors élesítés figyelmeztetését.",
          "notificationTargetRequired": "Válasszon legalább egy értesítési eszközt vagy csoportot ehhez a távozási profilhoz."
        },
        "setupAndTest": "Beállítás és teszt",
        "setupPrimary": "Élesítés telefon távozásakor beállítása",
        "onboardingAction": "Profil hozzáadása",
        "viewSetupSteps": "Beállítási lépések megtekintése",
        "status": {
          "noProfiles": "Ki – nincs profil",
          "paused": "Szüneteltetve",
          "monitoring": "{count} profil figyelése"
        },
        "master": {
          "title": "Automatizálás telefon távozásakor",
          "description": "Kikapcsolt állapotban minden telefontávozási profil szünetel. A kézi riasztóvezérlők és a mentett profilbeállítások változatlanok maradnak."
        },
        "readiness": {
          "ready": "Kész",
          "paused": "Szüneteltetve",
          "needs_home_zone": "Figyelmet igényel",
          "needs_presence_entity": "Figyelmet igényel",
          "entity_unavailable": "Figyelmet igényel",
          "presence_stale": "Figyelmet igényel",
          "coordinates_unavailable": "A térképjelölő nem elérhető",
          "invalid_profile": "Figyelmet igényel",
          "condition_error": "Blokkolva",
          "blocked": "Blokkolva",
          "waiting_for_departure": "Várakozás a távozásra",
          "grace_active": "Türelmi idő",
          "already_armed": "Kihagyva",
          "suppressed": "Elfojtva",
          "needs_notification_target": "Értesítési cél szükséges"
        },
        "readinessDescriptions": {
          "ready": "A profil rendelkezik a biztonságos távozási epizódhoz szükséges információkkal.",
          "feature_disabled": "Az automatizálás telefon távozásakor vagy az Okos élesítés szünetel.",
          "location_profile_disabled": "Ez a profil mentve van, de le van tiltva.",
          "needs_home_zone": "A Home Assistant Otthon zónájának helye vagy sugara nem elérhető.",
          "needs_presence_entity": "Válasszon érvényes person vagy device_tracker entitást.",
          "entity_unavailable": "A kiválasztott jelenlétentitás ismeretlen vagy nem elérhető.",
          "presence_stale": "A kiválasztott telefon vagy személy nem adott friss frissítést.",
          "coordinates_unavailable": "Ez a követő csak zónaállapotot oszt meg. Az élesítés távozáskor még működhet, de a jelölő nem jeleníthető meg.",
          "invalid_profile": "A profil beállításai hiányoznak vagy érvénytelenek.",
          "condition_error": "Egy ne élesíts feltételt nem sikerült kiértékelni.",
          "location_condition_failed": "Egy ne élesíts feltétel aktív.",
          "already_armed": "A riasztó nincs hatástalanítva, ezért automatikus élesítési kérés nem történik.",
          "waiting_for_departure": "A profil egy valódi Otthon–Távol átmenetre vár.",
          "already_away_no_episode": "A kiválasztott entitás már távol van. Térjen vissza Otthonra, majd menjen el újra, hogy új távozási epizód induljon.",
          "grace_active": "Távozást észleltünk, és a türelmi idő fut.",
          "suppressed": "A kézi hatástalanítás elleni védelem elfojt egy újabb automatikus élesítési kérést ehhez a távozáshoz.",
          "allowed": "A jelenlegi ellenőrzések sikeresek.",
          "location_not_away": "A kiválasztott entitás nincs távol az Otthonról.",
          "location_not_everyone_away": "Még nem mindenki van távol a kiválasztottak közül.",
          "location_stale": "A jelenléti adatok túl régiek.",
          "location_alarm_not_disarmed": "A riasztó nincs hatástalanítva.",
          "paused_alarm_not_disarmed": "A helyfrissítés szünetel, mert a riasztó nincs hatástalanítva. Az ellenőrzések a riasztó hatástalanításakor folytatódnak.",
          "location_grace_radius_unavailable": "A térképi ráhagyás előnézetéhez a kiválasztott követő élő koordinátái szükségesek.",
          "location_within_grace_radius": "A kiválasztott követő vizuálisan az Otthon zónán és a diagnosztikai térképi ráhagyáson belül van.",
          "quick_arm_device_required": "Válassza ki azt az értesítési eszközt, amely a Gyors élesítés kérést kapja.",
          "quick_arm_user_required": "Válassza ki a RUBISE-felhasználót, akit ez a PIN nélküli Gyors élesítési profil felhatalmaz.",
          "quick_arm_no_pin_ack_required": "A profil engedélyezése előtt vegye tudomásul a PIN nélküli Gyors élesítés figyelmeztetését.",
          "quick_arm_prompt_failed": "A RUBISE nem tudta elküldeni a Gyors élesítés kérést.",
          "monitor_only": "Ez a profil rögzíti a távozás eredményét, de nem élesít, és nem küld műveleti kérést.",
          "stale_departure_episode": "Ez a Gyors élesítési művelet már nem egyezik a jelenlegi távozási epizóddal.",
          "notification_target_required": "A profil engedélyezése előtt válasszon legalább egy értesítési eszközt vagy csoportot.",
          "notification_target_unavailable": "A beállított távozási értesítési célnak nincs engedélyezett eszköze.",
          "diagnostic_map_margin_only": "A megjelenítési ráhagyás csak vizuális. A Home Assistant Otthon/Távol állapota marad az irányadó.",
          "stale_home_verification_disabled": "Az elavult Otthon állapot ellenőrzése le van tiltva ennél a profilnál.",
          "fresh_home": "A kiválasztott telefon vagy személy Otthon van, és a frissítése még friss.",
          "stale_home": "A kiválasztott telefon vagy személy még mindig Otthon van, de nemrég nem frissített.",
          "no_companion_refresh_target": "Ehhez a profilhoz nincs beállítva kompatibilis Companion alkalmazás értesítési eszköz.",
          "multiple_companion_refresh_targets": "Egynél több kompatibilis Companion alkalmazás-célt találtunk. Válasszon egy értesítési célt.",
          "stale_home_no_refresh_target": "Az Otthon frissítés elavult, de a RUBISE-nak nincs kompatibilis Companion alkalmazás-eszköze, amelytől friss frissítést kérhetne.",
          "location_refresh_pending": "Egy helyfrissítési kérés már választ vár.",
          "location_refresh_cooldown": "Nemrég már kértek helyfrissítést. A RUBISE vár, mielőtt újra kérne.",
          "location_refresh_no_timely_response": "A Home Assistant elfogadta a frissítési parancsot, de a kellő időben adott válaszablakban nem észleltünk követőfrissítést.",
          "location_refresh_command_received_no_tracker_yet": "A telefon láthatóan megkapta a frissítési parancsot, de a Home Assistant még nem kapott friss követőfrissítést.",
          "location_refresh_phone_ack_no_tracker_update": "A telefon láthatóan megkapta a frissítési parancsot, de a Home Assistant nem kapott friss követőfrissítést a késői válaszablak lejárta előtt.",
          "location_refresh_no_phone_ack": "A RUBISE nem tudta megerősíteni, hogy a telefon megkapta a helyfrissítési parancsot, és friss követőfrissítést sem észleltünk.",
          "location_refresh_no_response": "A késői válaszablak lejárta előtt nem észleltünk friss Home Assistant helyfrissítést.",
          "location_refresh_no_response_final": "A késői válaszablak lejárta előtt nem észleltünk követőfrissítést.",
          "location_refresh_request_failed": "A Home Assistant elutasította a Companion helyfrissítési kérést.",
          "tracker_updated_after_refresh": "A Home Assistant a frissítési kérés után frissítette ezt a követőt.",
          "tracker_updated_still_home": "A követő a frissítési kérés után frissült, és még mindig Otthon van.",
          "tracker_updated_away": "A követő a frissítési kérés után frissült, és Távol van. Az élesítéshez továbbra is szükség van egy szokásos Otthon–Távol állapotváltozásra.",
          "tracker_updated_unavailable": "A követő a frissítési kérés után frissült, de ismeretlen vagy nem elérhető.",
          "home_update_not_stale": "A kiválasztott Otthon frissítés nem elég régi ahhoz, hogy elavult Otthon ellenőrzést kérjen.",
          "not_home": "A kiválasztott telefon vagy személy jelenleg nincs Otthon.",
          "companion_location_refresh_unavailable": "A Companion helyfrissítési adapter nem elérhető.",
          "last_update_trigger_push_notification": "A Companion alkalmazás push-értesítéses helyfrissítési eseményindítót jelzett.",
          "last_update_trigger_observed": "A Companion alkalmazás utolsó frissítési eseményindító-érzékelője megváltozott a frissítési kérés után.",
          "user_absent": "Szünetel, amíg ez a személy Távollévőként van megjelölve. A távollét végén magától folytatódik."
        },
        "map": {
          "title": "Otthon zóna előnézete",
          "currentHomeZone": "Jelenlegi Otthon zóna",
          "radius": "Sugár: {radius} m",
          "homeZoneNeedsAttention": "Az Otthon zóna figyelmet igényel. A RUBISE nem használhatja biztonságosan az élesítést telefon távozásakor, amíg a Home Assistantnak nincs érvényes Otthon helye és sugara.",
          "liveLocationNote": "Az élő helyek csak ebben a beállítási előnézetben láthatók, és a RUBISE nem tárolja őket.",
          "coordinatesUnavailable": "A koordináták nem elérhetők. Ez a követő jelenleg csak zónaállapotot ad meg.",
          "coordinatesUnavailableShort": "A térképjelölő nem elérhető: ez a követő csak zónaállapotot ad meg.",
          "lastUpdated": "Utoljára frissítve",
          "updatedSeconds": "Frissítve {seconds} mp-cel ezelőtt",
          "accuracy": "Pontosság +/- {meters} m",
          "diagnosticOnly": "A térkép csak diagnosztikai célú; az automatizáláshoz a Home Assistant entitásállapota marad az irányadó.",
          "markerAvailable": "Térképelőnézet elérhető",
          "noSelectedTrackers": "Még nincs kiválasztott követő."
        },
        "test": {
          "safeReadiness": "Biztonságos készenléti teszt futtatása",
          "simulateDeparture": "Távozás szimulálása",
          "noAlarmActionPerformed": "Riasztási művelet nem történt.",
          "wouldRequest": "A teszt élesítést kérne",
          "wouldNotRequest": "A teszt nem élesítene",
          "simulationComplete": "A szimuláció kész",
          "simulationWouldArm": "A RUBISE ezt kérné: {action}"
        },
        "setup": {
          "title": "Élesítés telefon távozásakor beállítása",
          "subtitle": "A RUBISE a Home Assistant Otthon zónáját és jelenlétentitásait használja. Nem használ külső térképszolgáltatót, és soha nem hatástalanít automatikusan.",
          "homeBoundary": "1. Az Otthon határa",
          "homeBoundaryIntro": "A RUBISE nem hoz létre saját térképhatárt. A Home Assistant Otthon zónájának középpontját és sugarát használja, majd figyeli a beállított személyt vagy telefont, hogy Otthon–Távol változást észleljen.",
          "openZoneSettings": "Home Assistant zónabeállítások megnyitása",
          "zoneSteps": {
            "openSettings": "Nyissa meg a Home Assistant Beállítások oldalát.",
            "openZones": "Nyissa meg a Területek, címkék és zónák részt.",
            "selectHome": "Válassza ki az Otthon zónát.",
            "adjust": "Szükség esetén szerkessze a térképpozíciót, a GPS-koordinátákat vagy a sugarat.",
            "save": "Mentsen, majd térjen vissza a RUBISE-ba, és frissítse ezt az ellenőrzőlistát."
          },
          "phoneTracking": "2. A telefon helykövetésének beállítása",
          "phoneTrackingIntro": "A megbízható távozásészleléshez a Home Assistantnak háttérben érkező helyfrissítéseket kell kapnia a telefontól.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Telepítse és jelentkezzen be a Home Assistant Companion alkalmazásba.",
          "iphoneAlways": "Az iOS Beállításokban engedélyezze a Helyhozzáférést: Mindig.",
          "iphonePrecise": "Tartsa bekapcsolva a Pontos helyet.",
          "androidTitle": "Android",
          "androidInstall": "Telepítse és jelentkezzen be a Home Assistant Companion alkalmazásba.",
          "androidAlways": "Engedélyezze a helyhozzáférést mindig, és tartsa bekapcsolva a helyszolgáltatásokat.",
          "androidBackground": "Kapcsolja be a Companion alkalmazásban a Háttérbeli helyet és a Zónaalapú követést.",
          "confirmTracker": "Győződjön meg róla, hogy a telefon megjelenik a Home Assistantban.",
          "mapPrivacy": "Az élesítés távozáskor használhatja az Otthon/Távol zónaállapotot. A pontos koordinátákra csak az élő beállítási térképjelölőhöz van szükség.",
          "personSetup": "3. Home Assistant személy létrehozása vagy ellenőrzése",
          "personIntro": "A Home Assistant személy akkor ajánlott, ha egy háztartástagnak egynél több követője van. A közvetlen telefontávozási működéshez kiválaszthat egy konkrét device_trackert is.",
          "openPeopleSettings": "Home Assistant Személyek beállításainak megnyitása",
          "personCaution": "Figyelem: ha egy személyhez álló követő is tartozik, például Wi-Fi vagy útválasztó-jelenlét, a Home Assistant hosszabb ideig tarthatja Otthon állapotban a személyt, mint a telefon GPS-követője.",
          "createProfile": "4. Mikor kérjen a RUBISE élesítést",
          "createProfileIntro": "Válassza ki a háztartása rutinjának megfelelő eseményindítási módot.",
          "specificExample": "A kiválasztott személy elhagyja az Otthont, a türelmi idő letelik, majd a RUBISE Élesítés távol kérést küld. A többi háztartástag ezt nem blokkolja, hacsak nem ad hozzá ne élesíts feltételként.",
          "anyExample": "Az első kiválasztott személy vagy telefon, amely elhagyja az Otthont, elindíthatja a profilt.",
          "everyoneExample": "A RUBISE megvárja, amíg minden kiválasztott távol van, mielőtt elindítaná a türelmi időt.",
          "anyWarning": "Bármelyik kiválasztott személy élesíthet, miközben valaki más még otthon van. Óvatosan használja.",
          "safetyBehavior": "5. Mi történik, miután egy telefon távozott",
          "lifecycle": "A telefon Otthon van -> a telefon elhagyja a Home Assistant Otthon zónáját -> a türelmi idő elindul -> a RUBISE ellenőrzi a biztonsági feltételeket -> a RUBISE egyszer kéri a szokásos élesítést.",
          "graceExplanation": "Türelmi idő: az élesítés előtt vár, hogy a zónán kívüli rövid kiruccanás vagy a gyors hazatérés ne élesítse a riasztót. Az opcionális elavult Otthon ellenőrzés egy kompatibilis Companion alkalmazásos telefontól egyetlen friss frissítést kérhet, de az élesítést csak valódi Otthon–Távol állapotváltozás indíthatja el.",
          "alreadyArmedProtection": "Már élesített állapot elleni védelem: a RUBISE csak akkor kér automatikus élesítést, ha a riasztó Hatástalanított állapotban van.",
          "manualDisarmProtection": "Kézi hatástalanítás elleni védelem: az automatikus távozáskori élesítés után a kézi hatástalanítás megakadályozza a következő kísérletet, amíg a személy vissza nem tér Otthonra, majd újra el nem megy.",
          "safeTest": "6. Tesztelés az éles élesítés engedélyezése előtt",
          "realWorldTest": "Ellenőrzött, valós teszt",
          "realSteps": {
            "enableAfterSafe": "A funkciót csak a biztonságos tesztek sikere után engedélyezze.",
            "shortGrace": "Állítson be rövid, ideiglenes türelmi időt, például 1 percet.",
            "disarmed": "Győződjön meg róla, hogy a riasztó hatástalanítva van, és szokásosan hatástalaníthatja.",
            "leave": "Hagyja el az Otthon zónát a kiválasztott telefonnal.",
            "confirm": "Várjon az Otthon zónán kívül, amíg a türelmi idő letelik, és ellenőrizze, hogy a RUBISE a kiválasztott élesítési módot kéri.",
            "disarm": "Térjen vissza, vagy használjon jogosult kézi hitelesítőt a hatástalanításhoz.",
            "noSecondArm": "Ellenőrizze, hogy nem történik második automatikus élesítési kérés, amíg a telefon távol marad."
          },
          "realCaution": "Ne végezzen valós távozási tesztet, ha valakit meglephet a riasztó élesítése.",
          "troubleshooting": "7. Gyakori problémák",
          "reliabilityRefresh": "Az opcionális elavult Otthon ellenőrzés egy kompatibilis Companion alkalmazásos telefontól egyetlen friss frissítést kérhet, ha az Otthonnál elakadtnak tűnik. A frissítési válasz soha nem élesíti magától a riasztót.",
          "androidPrecise": "Tartsa bekapcsolva a pontos helyet.",
          "androidSingleAccurate": "Kapcsolja be az Egyszeri pontos hely érzékelőt, és kerülje a túl szigorú pontossági követelményt.",
          "androidNotifications": "Engedélyezze az értesítéseket, hogy a néma helyfrissítési parancs elérje az alkalmazást.",
          "androidBattery": "Kapcsolja ki az akkumulátor-optimalizálást a Home Assistant alkalmazásnál, vagy állítsa Korlátlanra.",
          "androidBackgroundData": "Engedélyezze a háttérben történő mobiladat-használatot a Home Assistant alkalmazásnak.",
          "androidChecklist": "Android-ellenőrzőlista",
          "iosChecklist": "iPhone / iPad ellenőrzőlista",
          "iosBackgroundRefresh": "Tartsa bekapcsolva az Alkalmazás háttérfrissítését, ahol elérhető.",
          "iosNotifications": "Engedélyezze az értesítéseket a Home Assistant alkalmazásból.",
          "remoteAccess": "Győződjön meg róla, hogy a Home Assistant távoli elérése Wi-Fin kívül is működik.",
          "remoteAccessWarning": "Ha a frissítések Wi-Fin működnek, de Wi-Fin kívül nem, ellenőrizze a Companion alkalmazás külső URL-jét, a Home Assistant Cloudot vagy a távoli elérést, a mobiladat-engedélyt és a TLS/SSL-kapcsolatot.",
          "refreshTroubleshooting": "Miért nem működhet a frissítés",
          "refreshTroubleshootingIntro": "A RUBISE kérheti a Companion alkalmazást, hogy kérjen helyfrissítést. A telefon, az operációs rendszer, a hálózat és az alkalmazásengedélyek ezt mégis elutasíthatják, késleltethetik vagy kihagyhatják. A RUBISE csak akkor cselekszik, ha a Home Assistant friss követőállapotot kapott.",
          "refreshTarget": "Frissítési parancs célja",
          "refreshTargetUnavailable": "Ehhez a profilhoz jelenleg nincs feloldva kompatibilis Companion alkalmazás notify cél.",
          "refreshWatchedEntities": "Figyelt követőválasz",
          "refreshWatchedUnavailable": "Még nincs feloldva frissítésre képes követő.",
          "directServiceIntro": "Annak ellenőrzéséhez, hogy maga a Home Assistant Companion válaszol-e, futtassa ezt a Home Assistant Fejlesztői eszközök → Műveletek oldalán:",
          "directServiceAfter": "A futtatás után ellenőrizze, hogy az eszközkövető frissül-e, a Companion utolsó frissítési eseményindítója Push Notificationre változik-e, és a telefon eléri-e a Home Assistantot Wi-Fin kívül.",
          "directServiceNeedsProfile": "Hozzon létre vagy válasszon egy profilt, hogy pontos Home Assistant szolgáltatáshívás jöjjön létre a mobilcéljához."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "A telefon soha nem hagyja el az Otthont",
            "body": "Ellenőrizze a háttérbeli helyengedélyt, a Companion alkalmazás helykövetését, az Android Zónaalapú követését, az iPhone Mindig és Pontos hely beállításait, a kiválasztott entitást, valamint azt, hogy a Home Assistant kap-e frissítéseket, amíg a telefon távol van."
          },
          "markerMissing": {
            "title": "A telefonjelölő nem jelenik meg a térképen",
            "body": "A követő lehet, hogy csak zónaneveket küld pontos koordináták helyett. Az élesítés távozáskor továbbra is használhatja az Otthon/Távol állapotot."
          },
          "personStaysHome": {
            "title": "A személy Otthon marad, miután a telefon elment",
            "body": "A személy használhat álló követőt, például Wi-Fi-t, Bluetooth-t vagy útválasztó-jelenlétet. A telefonspecifikus távozási működéshez közvetlenül a telefon device_trackerét válassza ki."
          },
          "needsAttention": {
            "title": "A profil Figyelmet igényel állapotot mutat",
            "body": "Nyissa meg a profil állapotának részleteit. A RUBISE pontosan megmutatja a problémát, például hiányzó entitás, nem elérhető entitás, elavult frissítés, hiányzó Otthon zóna, érvénytelen feltétel vagy nem megfelelő riasztási állapot."
          },
          "didNotArm": {
            "title": "Nem élesített",
            "body": "Ellenőrizze, hogy a RUBISE indulása után történt valódi Otthon–Távol átmenet, a türelmi idő letelt, a riasztó Hatástalanítva volt, egyetlen ne élesíts feltétel sem egyezett, a helyadatok frissek voltak, és a kiválasztott mód átment a szokásos élesítési ellenőrzéseken."
          }
        },
        "liveMap": {
          "action": "Élő helyteszt",
          "actionShort": "Élő teszt",
          "openForProfile": "Az ehhez a profilhoz tartozó élő helyteszt megnyitása",
          "title": "Élő Otthon zóna teszt",
          "description": "Ellenőrizze az Élesítés telefon távozásakor által használt Home Assistant Otthon zónát és az élő eszközhelyeket.",
          "safetyNote": "Ez csak élő diagnosztikai nézet. Soha nem változtatja meg a riasztó állapotát, és a RUBISE nem tárol helyelőzményeket.",
          "trackedOnly": "Csak követett eszközök",
          "allLocationDevices": "Minden helymeghatározásra képes HA-eszköz",
          "deviceScope": "Eszközök köre",
          "homeZone": "Otthon zóna",
          "devices": "Eszközök és követési állapot",
          "available": "Elérhető",
          "unavailable": "Nem elérhető",
          "needsAttention": "Figyelmet igényel",
          "radius": "Sugár",
          "sourceHomeAssistant": "Forrás: Home Assistant",
          "centerConfigured": "Középpont beállítva",
          "coordinatesHidden": "A koordináták el vannak rejtve a RUBISE diagnosztikájában.",
          "homeZoneNeedsAttention": "A Home Assistant nem adott használható Otthon zónahelyet és sugarat.",
          "liveDiagnosticOnly": "Csak élő diagnosztika",
          "diagnosticOnly": "Csak vizuális diagnosztika. Az élesítéshez a távozáskor a Home Assistant entitásállapota marad az irányadó.",
          "coordinatesAvailable": "Koordináták elérhetők",
          "coordinatesUnavailable": "Koordináták nem elérhetők",
          "mapPreviewLimited": "A térképelőnézet korlátozott",
          "nativeRendererUnavailable": "A natív térképmegjelenítő nem elérhető",
          "fallbackDiagram": "Otthon zóna helyének ábrája",
          "retryRenderer": "Térképmegjelenítő újrapróbálása",
          "copySafeDiagnostics": "Biztonságos diagnosztika másolása",
          "copied": "Másolva",
          "refreshState": "Élő állapot frissítése",
          "profileSelector": "Tesztelt profil",
          "allProfiles": "Minden profil",
          "trackedByRubise": "A RUBISE követi",
          "trackedByProfile": "Követi: {profile}",
          "diagnosticsOnly": "Csak diagnosztika",
          "lastUpdated": "Utoljára frissítve",
          "updatedSeconds": "Frissítve {seconds} mp-cel ezelőtt",
          "updatedMinutes": "Frissítve {minutes} perccel ezelőtt",
          "updatedHours": "Frissítve {hours} órával ezelőtt",
          "updatedDays": "Frissítve {days} nappal ezelőtt",
          "unknownAge": "Az utolsó frissítés ismeretlen",
          "accuracy": "Pontosság +/- {meters} m",
          "notStored": "Az élő helyek csak ebben a beállítási előnézetben láthatók, és a RUBISE nem tárolja őket.",
          "noProfiles": "Még nincs beállított, engedélyezett telefontávozási profil.",
          "noEntities": "Ehhez a kijelöléshez nem látható helymeghatározásra képes entitás.",
          "noMarkerExplanation": "Az élesítés távozáskor továbbra is használhatja az Otthon/Távol állapotot, de élő jelölő nem érhető el.",
          "visualOnly": "Diagnosztikai ábra",
          "insideVisual": "Vizuálisan az Otthon zónán belül",
          "outsideVisual": "Vizuálisan az Otthon zónán kívül",
          "mapUnavailable": "A térképelőnézet nem elérhető. Az Élesítés telefon távozásakor működését ez nem érinti.",
          "diagnosticListAvailable": "Az élő diagnosztikai lista továbbra is elérhető, és riasztási művelet nem hajtódik végre.",
          "readinessResult": "Készenléti eredmény",
          "simulationResult": "Távozás szimulációja",
          "unnamedProfile": "Névtelen profil",
          "stale": "Elavult",
          "states": {
            "home": "Otthon",
            "not_home": "Távol",
            "away": "Távol",
            "unknown": "Ismeretlen",
            "unavailable": "Nem elérhető",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Előzménypillanatkép",
          "historicalDiagnosticSnapshot": "Előzményi diagnosztikai pillanatkép. A Home Assistant élő állapota marad az irányadó.",
          "takeoverPending": "Egy másik Home Assistant-felhasználótól érkező újracsatlakozást ez az eszköz ekkor ellenőrizte: {{time}}. Jogkör nem lett átruházva. Tekintse át a fiókot, és vonja vissza ezt a regisztrációt, ha a változás nem várt.",
          "orphanedTransport": "A lecserélt Home Assistant mobilalkalmazás-átvitelt nem sikerült automatikusan törölni. Nincs RUBISE-jogköre; távolítsa el a régi Home Assistant eszközbejegyzést karbantartás közben.",
          "denyRoleRequest": "Szerepkörkérés elutasítása",
          "roleRequestPending": "Kért szerepkör: {{role}}. A riasztóvezérlők szünetelnek, amíg ezt a kérést az eszközbeállításban el nem döntik.",
          "denyRoleConfirm": "Elutasítja a(z) {{role}} szerepkör kérését? A jelenlegi jóváhagyott szerepkör és az eszközregisztráció megmarad."
        },
        "graceRadiusSummary": "+ {distance} {unit} térképi ráhagyás",
        "units": {
          "meters": "Méter",
          "feet": "Láb",
          "metersShort": "m",
          "feetShort": "láb"
        },
        "behavior": {
          "autoArm": "Automatikus élesítés",
          "quickArmPrompt": "Gyorsélesítési értesítés küldése",
          "monitorOnly": "Csak figyelés",
          "help": "Válassza ki, mi történjen a távozási türelmi idő letelte és az összes biztonsági ellenőrzés sikere után."
        },
        "noNotificationDestination": "Még nincs beállított értesítési eszköz.",
        "quickArm": {
          "title": "Gyors élesítési értesítés",
          "description": "Automatikus élesítés helyett értesítési gombot küld a távozó személynek.",
          "requirePin": "PIN megkövetelése",
          "noPin": "PIN nem szükséges",
          "noPinWarning": "A PIN nélküli Gyors élesítés lehetővé teszi, hogy ez az eszköz PIN megadása nélkül kérje a kiválasztott élesítési módot. Csak megbízható személyes eszközön használja.",
          "noPinAck": "Tudomásul veszem, hogy ez a megbízható eszköz az aktuális távozási epizód során PIN nélkül kérheti ezt az élesítési módot."
        },
        "confirmation": {
          "title": "Élesítés megerősítése",
          "description": "Válassza ki, ki kapja meg az eredményt, miután egy távozáskori élesítési kérés sikeres vagy blokkolt.",
          "phoneArmingDevices": "Minden telefonos élesítésű telefon",
          "initiatorOnly": "Csak a távozó vagy kezdeményező eszköz",
          "initiatorPlusSelected": "A távozó vagy kezdeményező eszköz, valamint a kiválasztott címzettek",
          "selectedRecipients": "Csak a kiválasztott címzettek",
          "allEnabledDevices": "Minden engedélyezett értesítési eszköz"
        },
        "blockedRoute": {
          "off": "Ki",
          "initiatorOnly": "Csak a távozó vagy kezdeményező eszköz",
          "fallback": "Kiválasztott tartalék címzettek"
        },
        "notificationRouting": {
          "title": "Értesítési útvonal",
          "description": "Válassza ki, hová küldje a RUBISE a Gyors élesítési kéréseket és a távozáskori élesítés eredményeit ennél a profilnál.",
          "required": "Ennek a profilnak értesítési célra van szüksége, mielőtt engedélyezhető lenne.",
          "help": "Az Automatikus élesítés és a Gyors élesítés profilok mindig értesítik az érintett távozó eszközt vagy a kiválasztott útvonalat. A csak figyelő profilok maradhatnak csendben.",
          "enabledDevices": "engedélyezett eszköz"
        },
        "reliability": {
          "title": "Hely megbízhatósága",
          "description": "Opcionális ellenőrzések olyan telefonokhoz, amelyek az Otthonnál elakadtnak tűnnek, mert a Home Assistant nem kapott friss frissítést. Ezek az ellenőrzések soha nem élesítenek maguktól.",
          "summary": "elavulás-ellenőrzés {minutes} perc",
          "staleHomeVerification": "Elavult Otthon frissítések ellenőrzése",
          "staleHomeHelp": "Ha a kiválasztott telefon még Otthon van, de nem frissített nemrég, a RUBISE kérhet egy kompatibilis Companion alkalmazásos eszköztől egy friss helyfrissítést.",
          "maxHomeAgeMinutes": "Az Otthon frissítés maximális kora (perc)",
          "minRefreshIntervalMinutes": "Minimális frissítési időköz (perc)",
          "responseWindowSeconds": "Válaszablak (másodperc)",
          "lateWindowMinutes": "Késői válaszablak (perc)",
          "wifiHint": "Wi-Fi-szétkapcsolódás használata frissítési jelzésként",
          "wifiHintHelp": "Csak opcionális jelzés. A Wi-Fi állapotváltozása kérhet friss telefonfrissítést, de soha nem számít távozásnak.",
          "wifiStatusEntity": "Wi-Fi állapot entitás",
          "wifiHintNotice": "Használjon olyan binary sensort vagy segédet, amely a Wi-Fi-kapcsolat állapotát jelzi. Ez soha nem élesítési eseményindító.",
          "notifyOnStale": "Értesítés, ha az Otthon frissítés elavulttá válik",
          "notifyOnRefreshFailure": "Értesítés, ha egy frissítési kérés sikertelen",
          "notifyOnRecovery": "Értesítés, ha egy elavult követő helyreáll",
          "requestLocationUpdate": "Telefonhely-frissítés kérése",
          "testAction": "Megbízhatóság tesztelése",
          "testResult": "Megbízhatósági teszt",
          "refreshResult": "Helyfrissítési kérés",
          "refreshRequested": "Companion helyfrissítés kérve. Legfeljebb {seconds} mp-ig várunk időben érkező követőfrissítésre; a késői válaszokat ezután is összekapcsoljuk.",
          "diagnosticOnly": "A frissítés eredménye csak diagnosztikai célú. Az élesítéshez továbbra is szokásos Otthon–Távol állapotváltozás szükséges.",
          "fullTestAction": "Teljes Companion helyfrissítési teszt futtatása",
          "fullTestRunning": "A teljes frissítési teszt fut. Ez akár {seconds} mp-ig is várhat időben érkező követőválaszra.",
          "target": "Cél: {target}",
          "commandLabel": "Parancs: {command}",
          "stagePreflight": "Előzetes ellenőrzés",
          "stageNotify": "Notify szolgáltatáshívás",
          "stageReceipt": "Companion átvétel",
          "stageUpdateTrigger": "Utolsó frissítési eseményindító",
          "stageTracker": "Követőfrissítés",
          "stageResult": "Eredmény",
          "stagePassed": "Sikeres",
          "notifyAccepted": "A Home Assistant elfogadta ezen keresztül: {service}.",
          "receiptRequested": "Átvétel kérve. Az Értesítési előzmények megmutatják, hogy egy Companion átvételi esemény egyezett-e ezzel a paranccsal.",
          "receiptNotRequested": "Ennél a célnál az átvételt nem kérték.",
          "triggerEntitiesWatched": "{count} lehetséges utolsó frissítési eseményindító-érzékelő figyelve.",
          "triggerUnavailable": "Egyetlen Companion utolsó frissítési eseményindító-érzékelő sincs biztonságosan társítva ehhez a profilhoz.",
          "trackerTimely": "A követő az időablakon belül frissült {seconds} mp után.",
          "trackerLate": "A követő későn frissült, {seconds} mp után.",
          "noTimelyResponse": "{seconds} mp-en belül nem észleltünk követőfrissítést. A késői válaszokat továbbra is figyeljük.",
          "noResponse": "A(z) {minutes} perces késői válaszablak lejárta előtt nem észleltünk követőfrissítést.",
          "waitingForTracker": "Legfeljebb {seconds} mp-ig várunk időben érkező követőfrissítésre.",
          "watchedTrackers": "Figyelt követőválasz-entitások: {entities}"
        },
        "history": {
          "title": "Telefontávozási tevékenységelőzmények",
          "description": "Az Élesítés telefon távozásakor legutóbbi döntései, követőfrissítései, frissítési kérései, türelmi idői és élesítési eredményei. Ez a napló csak diagnosztikai célú, és soha nem vezérli az élesítést.",
          "unavailable": "A telefontávozási tevékenységelőzmények átmenetileg nem elérhetők.",
          "capacityWarning": "A régebbi telefontávozási tevékenységrekordokat a biztonsági korlát elérése miatt törölték.",
          "retention": "Megőrzés",
          "retentionHelp": "A rekordok a kiválasztott megőrzési idő után automatikusan törlődnek.",
          "days": "{count} nap",
          "coordinatePolicy": "Koordinátapillanatképek",
          "coordinatePolicyHelp": "Az alapértelmezés a nincs. A hozzávetőleges és pontos pillanatképek opcionális hibaelhárítási adatok, és soha nem jelennek meg tömeges előzményekben, értesítésekben vagy naplókban.",
          "detailedUpdates": "Részletes követőfrissítések rögzítése",
          "detailedUpdatesHelp": "Bekapcsolva az összefoglaló tevékenység mellett a jelentős követőfrissítési megfigyeléseket is megőrzi.",
          "coordinateScope": "Koordináta-rögzítés köre",
          "profileSection": "Tevékenységelőzmények",
          "profileSectionHelp": "Válassza ki, hogy ez a profil rögzítsen-e további követőfrissítéseket, vagy felülbírálja-e a globális koordinátapillanatkép-szabályzatot.",
          "profileDetailedUpdates": "Részletes frissítések rögzítése ennél a profilnál",
          "profileDetailedUpdatesHelp": "Akkor használja, ha egyetlen telefont vagy személyt diagnosztizál, anélkül, hogy minden profilnál bekapcsolná a részletes rögzítést.",
          "profileCoordinatePolicy": "Profil koordinátapillanatkép-szabályzata",
          "profileCoordinatePolicyHelp": "A Globális a rendszerszintű Telefontávozási tevékenységelőzmények beállítást használja.",
          "clearConfirm": "Törli a Telefontávozási tevékenységelőzményeket? A riasztási előzmények, az értesítési előzmények és a profilbeállítások nem érintettek.",
          "retry": "Újra",
          "downloadSnapshot": "Előzménypillanatkép letöltése",
          "downloadSnapshotFailed": "A Telefontávozási tevékenységelőzmények pillanatképét nem sikerült letölteni.",
          "downloadSnapshotPrivacy": "Ez a diagnosztikai pillanatkép csak a biztonságos tömeges előzménynézetet tartalmazza. A pontos koordináták, PIN-ek, címkék, hitelesítők, értesítési tokenek és nyers követő-adatcsomagok nincsenek benne.",
          "clear": "Tevékenységelőzmények törlése",
          "loadMore": "Továbbiak betöltése",
          "noRecords": "Egyetlen telefontávozási tevékenységrekord sem felel meg ennek a nézetnek.",
          "unknownProfile": "Ismeretlen profil",
          "noReason": "Nem rögzítettek további okot.",
          "coordinatesStored": "Koordinátapillanatkép tárolva",
          "coordinatesHidden": "Nincs koordinátapillanatkép",
          "coordinatesHiddenHelp": "A koordináták le vannak tiltva ennél a rekordnál, nem elérhetők a Home Assistantból, vagy a szabályzat elrejti őket.",
          "coordinateSnapshotVisible": "A koordinátapillanatkép csak ebben a részletnézetben látható, mert kifejezetten engedélyezték.",
          "ranges": {
            "1": "Utolsó 24 óra",
            "7": "Utolsó 7 nap",
            "30": "Utolsó 30 nap",
            "90": "Utolsó 90 nap"
          },
          "filters": {
            "timeRange": "Időtartomány",
            "profile": "Profil",
            "entity": "Személy vagy követő",
            "category": "Kategória",
            "outcome": "Eredmény",
            "detailLevel": "Részletesség",
            "coordinates": "Koordináták",
            "allProfiles": "Minden profil",
            "allEntities": "Minden személy és követő",
            "allCategories": "Minden kategória",
            "allOutcomes": "Minden eredmény",
            "allDetails": "Összefoglaló és részletes",
            "allCoordinates": "Minden koordinátaállapot",
            "withCoordinates": "Koordinátapillanatképpel",
            "withoutCoordinates": "Koordinátapillanatkép nélkül",
            "clear": "Szűrők törlése"
          },
          "summary": {
            "total": "{count} összesen",
            "success": "{count} sikeres",
            "failure": "{count} sikertelen",
            "blocked": "{count} blokkolt",
            "cancelled": "{count} megszakított",
            "with_coordinates": "{count} koordinátákkal"
          },
          "categories": {
            "tracker": "Követő",
            "refresh": "Helyfrissítés",
            "episode": "Távozási epizód",
            "grace": "Türelmi idő",
            "arm": "Élesítési kérés",
            "quick_arm": "Gyors élesítés",
            "profile": "Profil",
            "system": "Rendszer"
          },
          "outcomes": {
            "success": "Sikeres",
            "failure": "Sikertelen",
            "blocked": "Blokkolva",
            "skipped": "Kihagyva",
            "cancelled": "Megszakítva",
            "info": "Infó",
            "pending": "Függőben",
            "no_timely_response": "Nincs időben érkezett válasz",
            "no_response": "Nincs válasz"
          },
          "detailLevels": {
            "summary": "Összefoglaló",
            "detailed": "Részletes"
          },
          "coordinatePolicies": {
            "global": "Globális beállítás használata",
            "none": "Koordináták ne legyenek tárolva",
            "approximate": "Hozzávetőleges pillanatképek tárolása",
            "exact": "Pontos pillanatképek tárolása"
          },
          "coordinateScopes": {
            "significant": "Csak jelentős események",
            "detailed": "Összefoglaló és részletes frissítések"
          },
          "events": {
            "tracker_state_changed": "A követő állapota megváltozott",
            "tracker_update_observed": "Követőfrissítést észleltünk",
            "tracker_stale_detected": "A követő elavulttá vált",
            "tracker_recovered": "A követő helyreállt",
            "wifi_hint_detected": "Wi-Fi távozási jelzés észlelve",
            "wifi_hint_ignored": "Wi-Fi távozási jelzés figyelmen kívül hagyva",
            "location_refresh_planned": "Helyfrissítés tervezve",
            "location_refresh_preflight_blocked": "A helyfrissítés előzetes ellenőrzése blokkolva",
            "location_refresh_requested": "Helyfrissítés kérve",
            "location_refresh_accepted": "Helyfrissítés elfogadva",
            "location_refresh_failed": "A helyfrissítés sikertelen",
            "location_refresh_receipt_confirmed": "Helyfrissítés átvétele megerősítve",
            "location_refresh_command_accepted": "Helyfrissítési parancs elfogadva",
            "location_refresh_command_failed": "A helyfrissítési parancs sikertelen",
            "location_refresh_update_trigger_observed": "Helyfrissítési eseményindítót észleltünk",
            "location_refresh_tracker_response_timely": "Időben érkezett követőválaszt észleltünk",
            "location_refresh_tracker_response_late": "Késői követőválaszt észleltünk",
            "location_refresh_no_timely_response": "Nincs időben érkezett válasz",
            "location_refresh_command_received_no_tracker_yet": "Parancs megérkezett, várakozás a követőre",
            "location_refresh_phone_ack_no_tracker_update": "A telefon nyugtázta, de a követő nem frissült",
            "location_refresh_no_phone_ack": "Nincs telefonnyugta",
            "location_refresh_no_response_final": "Nincs válasz a késői ablak lejárta előtt",
            "location_refresh_paused_alarm_not_disarmed": "A helyfrissítés szünetel, mert a riasztó nincs hatástalanítva",
            "location_refresh_response_fresh": "Friss helyfrissítést észleltünk",
            "location_refresh_response_late": "Késői helyfrissítést észleltünk",
            "location_refresh_no_response": "Nincs válasz a helyfrissítésre",
            "departure_episode_started": "Távozási epizód elindult",
            "departure_grace_started": "A távozási türelmi idő elindult",
            "departure_grace_cancelled": "A távozási türelmi idő megszakítva",
            "departure_grace_completed": "A távozási türelmi idő letelt",
            "quick_arm_prompt_sent": "Gyors élesítési kérés elküldve",
            "quick_arm_action_used": "Gyors élesítési művelet felhasználva",
            "auto_arm_requested": "Automatikus élesítés kérve",
            "arm_request_accepted": "Élesítési kérés elfogadva",
            "arm_request_blocked": "Élesítési kérés blokkolva",
            "arm_request_failed": "Az élesítési kérés sikertelen",
            "arm_request_skipped_already_armed": "Az élesítési kérés kimaradt, mert a riasztó már élesítve volt",
            "profile_paused": "Profil szüneteltetve",
            "profile_resumed": "Profil folytatva",
            "profile_needs_attention": "A profil figyelmet igényel",
            "history_capacity_cleanup": "Előzmények kapacitás szerinti tisztítása"
          },
          "detailTitle": "Telefontávozási tevékenység részletei",
          "detail": {
            "event": "Esemény",
            "time": "Idő",
            "outcome": "Eredmény",
            "profile": "Profil",
            "entity": "Személy vagy követő",
            "state": "Állapotváltozás",
            "category": "Kategória",
            "detailLevel": "Részletesség",
            "reason": "Ok",
            "coordinates": "Koordinátapillanatkép",
            "safeSummaryParams": "Biztonságos összefoglaló adatok",
            "safeDiagnostics": "Biztonságos diagnosztika",
            "privacyNote": "Ez a részletnézet soha nem tárol PIN-eket, címkéket, hitelesítőket, értesítési tokeneket vagy nyers követő-adatcsomagokat. A koordinátapillanatképek csak kifejezett engedélyezés esetén jelennek meg."
          },
          "disabledNotice": "A Telefontávozási tevékenységelőzmények szünetelnek. Az Élesítés telefon távozásakor továbbra is normálisan működik, de új diagnosztikai tevékenységet nem rögzít.",
          "enabled": "Telefontávozási tevékenységelőzmények rögzítése",
          "enabledHelp": "Rövid diagnosztikai előzményt őriz a jelenlétváltozásokról, frissítési kérésekről, türelmi időkről és a távozáskori élesítés eredményeiről.",
          "longRetentionConfirm": "A hosszú megőrzés felfedheti a háztartás rutinjait, és gyorsan növelheti a tárhelyet. Folytatja ezzel a megőrzési idővel?",
          "exactCoordinatesConfirm": "A pontos helypillanatképek felfedhetik a háztartás utazási mintáit, és a törlésig helyben tárolódnak. Engedélyezi a pontos koordináták tárolását?",
          "viewOnMap": "Megtekintés az Otthon zóna tesztelő térképén",
          "open": "Tevékenységelőzmények megnyitása",
          "modalTitle": "Telefontávozási tevékenységelőzmények",
          "modalDescription": "Tekintse át a legutóbbi követőfrissítéseket, frissítési kéréseket, türelmi időket és a távozáskori élesítés eredményeit anélkül, hogy a teljes naplót a főoldalon be kellene tölteni.",
          "settings": "Előzménybeállítások",
          "advancedFilters": "Szűrők",
          "calendarView": "Naptárnézet",
          "monthPrevious": "Előző hónap",
          "monthNext": "Következő hónap",
          "calendarUnavailable": "A naptárnézet átmenetileg nem elérhető.",
          "coordinateMarker": "{count} hely",
          "selectedDay": "Kiválasztott nap: {day}",
          "noActivityForDay": "Erre a napra nem rögzítettek telefontávozási tevékenységet.",
          "lastActivity": "Utolsó tevékenység",
          "noRecentActivity": "Nincs friss tevékenység",
          "viewActivity": "Tevékenység megtekintése",
          "closeDetail": "Részletek bezárása",
          "weekdays": {
            "sun": "V",
            "mon": "H",
            "tue": "K",
            "wed": "Sze",
            "thu": "Cs",
            "fri": "P",
            "sat": "Szo"
          }
        },
        "warning": {
          "title": "A telefon helyzete késhet",
          "body": "Az Élesítés telefon távozásakor a Home Assistant jelenléti frissítéseitől függ. A telefonok az akkumulátor, a mobiladat, az operációs rendszer vagy a Companion alkalmazás korlátai miatt késleltethetik a háttérben történő GPS-frissítést. Mielőtt ráhagyatkozna, tesztelje ezt a funkciót a saját telefonján.",
          "learnMore": "Beállítási és tesztelési útmutató megnyitása",
          "dismissForever": "Végleges elrejtés",
          "dismissConfirmBody": "Elrejti az Élesítés telefon távozásakor megbízhatósági figyelmeztetését? A Rendszer > Felületbeállítások oldalon újra megjelenítheti."
        },
        "departureSystem": {
          "peerRefresh": "Friss tartózkodási hely kérése más telefonoktól, ha valaki elmegy",
          "peerRefreshHelp": "Az élesítés a türelmi idő után legfeljebb 60 másodpercet vár a válaszaikra. Azokat a telefonokat, amelyeken a helyfrissítés ki van kapcsolva, soha nem kérdezi meg.",
          "state": {
            "home": "Otthon",
            "away": "Távol",
            "unknown": "Ismeretlen",
            "absent": "Távollévő"
          },
          "unknownPhone": "egy telefon",
          "wifiModes": {
            "wifi_only": "Csak Wi-Fi",
            "wifi_or_location": "Wi-Fi vagy tartózkodási hely",
            "wifi_and_location": "Wi-Fi és tartózkodási hely (legbiztonságosabb)"
          },
          "householdTitle": "Háztartási ellenőrzés",
          "reportingZones": "Csak zónafrissítések",
          "createdOn": "Létrehozva ezen: {name}",
          "reportingOff": "Helyfrissítés kikapcsolva",
          "exempt": "Figyelmen kívül hagyja a háztartási ellenőrzést",
          "extraPeople": "Ezeket a személyeket is számolja:",
          "reportingInterval": "Frissítés {minutes} percenként",
          "homeNetworks": "{count} otthoni Wi-Fi-hálózat",
          "departureGrace": "Távozási tartomány: {meters} m",
          "wifiArming": "Otthoni Wi-Fi-s élesítés",
          "exemptLabel": "Élesítés akkor is, ha mások otthon vannak",
          "wifiGrace": "Az otthoni Wi-Fitől távol töltött percek",
          "unknownAsHome": "Az ismeretlen tartózkodási helyű tagok otthon lévőnek számítanak",
          "wifiOnlyAckRequired": "Mentés előtt erősítse meg a csak Wi-Fi figyelmeztetést.",
          "exemptAckRequired": "Mentés előtt erősítse meg a háztartási ellenőrzés figyelmeztetését.",
          "wifiOnlyAck": "Tudomásul veszem a csak Wi-Fi-alapú élesítés kockázatát",
          "exemptAck": "Tudomásul veszem, hogy ez a szabály élesítheti a riasztót, miközben emberek vannak bent",
          "unknownAsHomeWarning": "Ha be van kapcsolva, a kikapcsolt vagy offline telefon minden távozási szabályt blokkol.",
          "exemptHelp": "Kihagyja a háztartási ellenőrzést ennél a szabálynál. Csak Otthon vagy Éjszaka módhoz használja.",
          "householdOffWarning": "A háztartási ellenőrzés ki van kapcsolva: minden szabály önállóan élesít, akkor is, ha valaki más még otthon van.",
          "wifiArmingHelp": "A(z) {name} jelzi, amikor elhagyja az otthoni Wi-Fi-t. A RUBISE továbbra is maga dönt, és minden háztartási ellenőrzést alkalmaz.",
          "wifiOnlyWarning": "A Wi-Fi sok okból megszakadhat, például útválasztó-újraindítás vagy gyenge jel miatt. Csak Wi-Fi esetén a türelmi idő az egyetlen védelem.",
          "householdHelp": "A távozási szabályok nem élesítenek, amíg a RUBISE által követett bármely más személy otthon van. Mindenki számít, akit egy szabály figyel, valamint az itt bejelölt személyek."
        },
        "pausedAbsent": "Szüneteltetve: távol"
      },
      "operationalStates": {
        "active": "Kész",
        "suspended": "Felfüggesztve",
        "needs_attention": "Figyelmet igényel",
        "invalid": "Érvénytelen"
      },
      "issues": {
        "invalid_name": "A név érvénytelen",
        "invalid_alarm_action": "A riasztási művelet érvénytelen",
        "days_required": "Válasszon legalább egy hétköznapot",
        "action_target_removed": "Egy műveletcélt eltávolítottak",
        "invalid_time": "Az ütemezett időpont érvénytelen",
        "approval_schedule_changed": "Az ütemezés módosításai visszavonták a jóváhagyást",
        "recipe_changed_while_suspended": "A recept a felfüggesztés alatt megváltozott",
        "approval_required": "Rendszergazdai jóváhagyás szükséges",
        "approval_revoked": "A rendszergazdai jóváhagyást visszavonták",
        "action_target_purged": "Egy műveletcélt véglegesen töröltek",
        "invalid_timezone": "Az időzóna nem érvényes IANA-időzóna",
        "scheduled_disarm_not_allowed": "Az ütemezett hatástalanítás nincs kifejezetten engedélyezve",
        "legacy_pin_migration_review_required": "A régi tárolt PIN-jogkör eltávolítása után áttekintés szükséges",
        "action_required": "Adjon hozzá legalább egy műveletet",
        "invalid_start_time": "A kezdési időpont érvénytelen",
        "action_target_disabled": "Egy műveletcél le van tiltva",
        "invalid_mode_filter": "A riasztási módkorlát érvénytelen",
        "id_required": "A recept azonosítója hiányzik",
        "invalid_trigger_state": "Egy kiváltó állapot nem támogatott",
        "invalid_action": "A műveletdefiníció érvénytelen",
        "trigger_states_required": "Válasszon legalább egy riasztási állapotot vagy Érzékelőjelzés-szabályt",
        "invalid_json_payload": "A műveletadat nem érvényes JSON",
        "json_payload_must_be_object": "A műveletadatnak JSON-objektumnak kell lennie",
        "invalid_event_action": "Az egyéni eseményművelet érvénytelen",
        "invalid_service_action": "A Home Assistant szolgáltatásművelet érvénytelen",
        "too_many_actions": "A recept túl sok műveletet tartalmaz",
        "action_payload_too_large": "A műveletadat meghaladja a méretkorlátot",
        "no_end_action": "A befejezési időponthoz kifejezett befejezési művelet szükséges",
        "missing_event_type": "Az egyéni esemény neve hiányzik vagy érvénytelen",
        "manual_action_acknowledgement_required": "A kompatibilitási művelethez rendszergazdai tudomásulvétel szükséges",
        "invalid_days": "Érvénytelen napok",
        "invalid_delay_seconds": "Érvénytelen késleltetés",
        "invalid_cooldown_seconds": "Érvénytelen várakozási idő",
        "invalid_date_range": "Érvénytelen dátumtartomány",
        "invalid_time_window": "Érvénytelen időablak",
        "invalid_random_offset": "Érvénytelen véletlenszerű eltolás",
        "invalid_recurrence": "Érvénytelen ismétlési beállítás",
        "nobody_home_requires_arm": "A senki sincs otthon ellenőrzés csak élesítésre való",
        "invalid_sensor_alert_rule_ids": "Egy kapcsolt Érzékelőjelzés-szabály érvénytelen",
        "too_many_sensor_alert_rules": "Legfeljebb 16 Érzékelőjelzés-szabály kapcsolható"
      },
      "confirmDelete": "Törli: {{name}}? A futásidejű állapota is eltávolításra kerül.",
      "testUnnamedRecipe": "ez a recept",
      "testLiveConfirm": "Ez a(z) {{name}} élő tesztje, amely {{count}} valódi műveletet hajt végre. Működtethet csatlakoztatott berendezéseket, vagy megváltoztathatja a riasztó állapotát. Folytatja?",
      "testLiveConfirm_one": "Ez a(z) {{name}} élő tesztje, amely {{count}} valódi műveletet hajt végre. Működtethet csatlakoztatott berendezéseket, vagy megváltoztathatja a riasztó állapotát. Folytatja?",
      "time": {
        "automaticTimezone": "Automatikusan a Home Assistant idejét használja ({{timezone}}). Az időzóna és a 12/24 órás megjelenítés módosításai az ütemezés szerkesztése nélkül érvényesülnek."
      },
      "dateRange": {
        "from": "Ettől",
        "to": "Eddig",
        "label": "Korlátozás dátumokra",
        "badge": "{{start}} – {{end}}",
        "help": "Csak e dátumok között fut, majd kikapcsolja magát."
      },
      "results": {
        "skipped_by_user": "Kihagyva",
        "cooldown_active": "Várakozási idő",
        "household_home": "Valaki otthon volt",
        "householdHomeNamed": "{{name}} otthon volt",
        "outside_schedule": "A napjain vagy időpontjain kívül",
        "mode_filter_inactive": "A riasztási mód nem egyezett",
        "missed_while_offline": "Kimaradt, amíg a Home Assistant offline volt",
        "household_unavailable": "A háztartás jelenléte nem volt elérhető",
        "state_changed_during_delay": "A riasztó állapota megváltozott a késleltetés alatt",
        "household_unknown": "Egy háztartástag tartózkodási helye ismeretlen volt",
        "action_target_not_registered": "Az eszköz nincs hozzáadva az Eszközök → Riasztási műveletek között",
        "action_target_unavailable": "Az eszköz nem elérhető",
        "action_capability_changed": "Az eszköz már nem támogatja ezt a műveletet",
        "action_confirmation_required": "A műveletet a receptben meg kell erősíteni",
        "action_target_excluded": "Az eszközt eltávolították a Riasztási műveletek közül",
        "action_validation_failed": "A műveleti beállítások nem illenek az eszközhöz",
        "incomplete_action": "Egy művelet hiányos",
        "service_call_timeout": "A Home Assistant nem erősítette meg időben a műveletet"
      },
      "repeat": {
        "once": "Egyszer",
        "date": "Dátum",
        "label": "Ismétlés",
        "weekly": "Minden héten",
        "onceOn": "Egyszer ekkor: {{date}}",
        "dateRequired": "Válassza ki a futtatás dátumát.",
        "onceHelp": "Ezen a dátumon egyszer fut, majd kikapcsolja magát. Utána újra élesítheti."
      },
      "runOnce": {
        "rearm": "Újra bekapcsolás",
        "badge": "Egyszer fut",
        "label": "Egyszer fut, majd kikapcsol",
        "help": "A következő sikeres futása után kikapcsolja magát. Újra élesítse, ha ismét használni szeretné."
      },
      "skip": {
        "undo": "Kihagyás visszavonása",
        "skipNext": "Következő futás kihagyása",
        "skipping": "Kihagyva: {{date}}"
      },
      "nobodyHome": {
        "badge": "Senki sincs otthon",
        "label": "Csak ha senki sincs otthon",
        "help": "A Telefon távozása háztartását használja, vagy ha nincs, minden Home Assistant személyt. Ha bárki otthon van, vagy a jelenlét nem ellenőrizhető, semmi sem élesedik."
      },
      "randomOffset": {
        "badge": "Véletlenszerű ±{{minutes}} perc",
        "label": "Véletlenszerű eltolás (perc)",
        "help": "Minden kezdést és befejezést legfeljebb ennyi perccel tol el, naponta másképp, hogy a ház ne tűnjön automatizáltnak. A 0 kikapcsolja."
      },
      "reactionLimits": {
        "title": "Mikor reagáljon",
        "delay": "Késleltetés (másodperc)",
        "delayBadge": "{{seconds}} mp után",
        "cooldown": "Várakozási idő (perc)",
        "mode": "Csak ha élesítve ebben",
        "cooldownBadge": "Várakozási idő {{minutes}} perc",
        "window": "Csak ezek között az idők között",
        "windowHelp": "A tartomány átnyúlhat éjfélen.",
        "modeHelp": "Azt a módot ellenőrzi, amelyben a riasztót élesítették.",
        "delayHelp": "Késleltetéssel a műveletek csak akkor futnak, ha a riasztó a késleltetés végén is ugyanabban az állapotban van.",
        "sensorAlertNote": "Érzékelőjelzésnél a mód a riasztó jelenlegi módja, és a Csak hatástalanítva állapotban egyezik, amíg a riasztó hatástalanítva van. Késleltetés után a műveletek akkor futnak, ha a reakció még be van kapcsolva, és még a szabályhoz van kapcsolva."
      },
      "errors": {
        "invalid_recurrence": "Válasszon érvényes ismétlési beállítást.",
        "no_next_run": "Nincs közelgő futás, amelyet ki lehetne hagyni.",
        "date_range_in_past": "Ez a dátumtartomány már véget ért.",
        "invalid_delay_seconds": "A késleltetésnek 0 és 3600 másodperc között kell lennie.",
        "invalid_time_window": "Válasszon eltérő kezdési és befejezési időt.",
        "once_date_in_past": "Ez a dátum és időpont már elmúlt.",
        "invalid_cooldown_seconds": "A várakozási időnek 0 és 1440 perc között kell lennie.",
        "invalid_random_offset": "A véletlenszerű eltolásnak 0 és 60 perc között kell lennie.",
        "invalid_date_range": "Válasszon a befejezési dátummal egyező vagy annál korábbi kezdési dátumot.",
        "scheduler_unavailable": "Az ütemező még nem fut. Próbálja újra egy pillanat múlva.",
        "nobody_home_requires_arm": "A „Csak ha senki sincs otthon” beállítás csak élesítésre való.",
        "smart_arm_rule_revision_conflict": "Ezt a szabályt máshol módosították, például a RUBISE alkalmazásban. Töltse újra, és próbálja újra.",
        "tag_is_personal": "Ez valakinek a személyes címkéje, ezért nem futtathat műveleteket.",
        "tag_already_used": "A listában egy másik címke már ezt használja.",
        "tag_not_in_home_assistant": "A Home Assistantban már nincs meg ez a címke.",
        "alarm_step_not_allowed": "A riasztó teendőjét a Riasztó mezőben válassza ki, ne műveletként."
      },
      "tags": {
        "help": "A használathoz olvassa be a címkét egy telefonnal vagy riasztópanellel. A címke soha nem bizonyítja, ki olvasta be, ezért a hatástalanítást ugyanúgy ellenőrizzük, mint a Hatástalanítás gombnál.",
        "empty": "Még nincsenek címkék. Adjon hozzá egyet a bejárati ajtóhoz, az éjjeliszekrényhez vagy a garázshoz.",
        "add": "Új címke",
        "neverUsed": "Még nem használták",
        "lastUsed": "Utoljára használva: {{details}}",
        "alarmNone": "Maradjon változatlan",
        "alarmSwitch": "Élesítés, ha ki van kapcsolva; hatástalanítás, ha élesítve van",
        "alarmMode": "Élesítés ebben a módban",
        "actionsAfterAlarm": "Nem kötelező műveletek, amelyek azután futnak, hogy a riasztó elfogadta a kérést.",
        "homeAssistant": "Home Assistant-automatizálások indítása is",
        "homeAssistantHelp": "A Home Assistant kap egy ilyen nevű címkét az automatizálásaihoz.",
        "who": "Ki használhatja",
        "onPanel": "Riasztópanelen",
        "ask": "Kérdezze meg, ki az",
        "anyone": "Bárki",
        "onPanelHelp": "Az élesítéshez és a hatástalanításhoz mindig PIN-kód vagy személyes címke kell.",
        "anyoneWarning": "Bárki, aki a panelnél áll, futtathatja ezeket a műveleteket, és az egyik kinyit valamit vagy szkriptet futtat.",
        "people": "Csak ezek a személyek",
        "devices": "Csak ezeken az eszközökön",
        "noneIsAll": "Ha semmit sem választ ki, minden engedélyezett.",
        "when": "Mikor működik",
        "onlyBetween": "Csak ezen időpontok között",
        "ends": "Leállítás egy dátum után",
        "lastDay": "Utolsó nap",
        "pause": "Szünet két beolvasás között (másodperc)",
        "link": "A címke",
        "linkRubise": "RUBISE-matrica vagy nyomtatott kód",
        "linkScanned": "Egy matrica vagy kód, amely már megvolt",
        "linkHomeAssistant": "„{{name}}” Home Assistant-címke",
        "replace": "Elveszett címke cseréje",
        "replaceBody": "A régi matrica vagy nyomtatott kód a mentés után nem működik tovább. Utána írjon vagy nyomtasson egy újat.",
        "label": "Matrica és kód",
        "nothing": "Adjon hozzá egy műveletet, vagy válassza ki, mit tegyen a riasztó.",
        "start": {
          "title": "Kezdés ezzel",
          "good_night": "Jó éjszakát",
          "leaving": "Elmegyek otthonról",
          "home": "Itthon vagyok",
          "lights": "Világítás",
          "garage": "Garázs"
        },
        "nextScan": "A következő beolvasáskor",
        "nextScanHelp": "Adjon hozzá itt műveleteket, hogy a címke váltakozzon: az egyik beolvasás a fenti műveleteket futtatja, a következő ezeket.",
        "whenDisarming": "Hatástalanításkor",
        "whenDisarmingHelp": "Hagyja üresen, ha ugyanazokat a műveleteket kell futtatni, mint élesítéskor.",
        "notify": "Rendszergazdák értesítése, ha használják",
        "notifyHelp": "Riasztást kapnak a telefonjukra a címke nevével, valamint azzal, hogy ki és hol használta.",
        "readers": "Ezeken az olvasókon is",
        "readersHelp": "Ha a címke élesít, hatástalanít, kinyit valamit vagy megkérdezi, ki az, az illető rögtön utána a saját címkéjét vagy az ujját olvassa be az olvasón.",
        "labelHelp": "Nyomtassa ki ezt a kódot, és tegye oda, ahol használni fogja. Ha inkább NFC-matricát írna, nyissa meg a címkét az alkalmazásban az Eszközök > Címkék részben.",
        "personalNote": "A személyeket azonosító címkék a Hitelesítők kezelése oldalon vannak.",
        "openCredentialManager": "Hitelesítők kezelése megnyitása"
      }
    },
    "system": {
      "statistics": "Statisztika",
      "sensors": "Érzékelők",
      "zones": "Zónák",
      "alertRules": "Riasztási szabályok",
      "users": "Felhasználók",
      "uiSettings": "Felületbeállítások",
      "panelLanguage": "Panel nyelve",
      "panelLanguageHelp": "A RUBISE Home Alarm és a Riasztási előzmények paneleire vonatkozik. Az értesítési eszközök saját nyelvet használnak.",
      "ui": {
        "clockFormat": {
          "label": "Óraformátum",
          "description": "Szabályozza, hogyan jelennek meg az idők a RUBISE Home Alarm paneleken. Az ütemezések végrehajtása továbbra is Home Assistant helyi időt használ.",
          "options": {
            "auto": "Automatikus",
            "24h": "24 órás",
            "12h": "12 órás"
          }
        }
      },
      "historyAppearance": {
        "title": "Riasztási előzmények megjelenése",
        "description": "Válassza ki a natív Riasztási előzmények panel színtémáját. A világos és sötét mód a Riasztási előzményeken belül továbbra is dinamikusan vált.",
        "theme": {
          "label": "Riasztási előzmények témája",
          "description": "Csak a natív Riasztási előzmények panel színeit és vizuális effektjeit szabályozza.",
          "options": {
            "blue": "Kék / Alapértelmezett",
            "noir": "Noir",
            "red": "Piros",
            "gold": "Arany",
            "green": "Zöld",
            "pink": "Rózsaszín",
            "barebones": "Minimál"
          },
          "optionDescriptions": {
            "blue": "Az alapértelmezett RUBISE kék téma kék/indigó sötét és ciánkék világos színpalettával.",
            "noir": "Fekete és szürkeárnyalatos paletták minimális színezettel.",
            "red": "Borvörös sötét és skarlátvörös világos színpaletta.",
            "gold": "Mézarany sötét és aranysárga világos színpaletta.",
            "green": "Smaragd erdőzöld sötét és lime-zöld világos színpaletta.",
            "pink": "Málnarózsaszín sötét és eperrózsaszín világos színpaletta.",
            "barebones": "Gyors mód teljes világos/sötét paletta mellett csökkentett árnyékokkal, fényhatásokkal, elmosással, színátmenetekkel és animációkkal lassú böngészőkhöz vagy fali panelekhez."
          }
        },
        "themeUiElements": {
          "label": "Téma szerinti eseményszínek",
          "description": "Válassza ki, hogy az eseménykategória-vezérlők megtartsák az ismerős színeket, vagy igazodjanak a kiválasztott Előzmények témához.",
          "options": {
            "semantic": "Eseményszínek megtartása",
            "themed": "Igazodás a kiválasztott témához"
          },
          "optionDescriptions": {
            "semantic": "A riasztáskiváltás, a kiváltó érzékelő, az érzékelőesemény és az élesítés/hatástalanítás vezérlői megtartják ismerős kategóriaszíneiket.",
            "themed": "Az eseményvezérlők a kiválasztott témához igazodnak az egységesebb megjelenésért."
          }
        },
        "note": "Ez csak a Riasztási előzmények panelt módosítja. A fő konfigurációs panelt és a Home Assistant témát nem változtatja."
      },
      "hideDisabledArmModes": "Letiltott élesítési módok elrejtése",
      "hideDisabledArmModesHelp": "Csak az engedélyezett módok jelennek meg az áttekintő panelen",
      "sidebarPanels": "Oldalsáv panelei",
      "configurationPanel": "RUBISE Home Alarm konfigurációs panel",
      "configurationPanelHelp": "Kapcsolás: Beállítások > Eszközök és szolgáltatások > RUBISE Home Alarm > Konfigurálás",
      "alarmHistoryPanel": "Riasztási előzmények panel",
      "reloadIntegrationHelp": "A módosítások alkalmazásához töltse újra az integrációt",
      "reloadIntegration": "Integráció újratöltése",
      "reloadPanelVisibility": "Panel láthatóságának módosítása (frissíti az oldalt)",
      "integratedRfBridge": "Integrált RF Bridge",
      "integratedRfBridgeEnabled": "Integrált RF Bridge engedélyezve",
      "integratedRfBridgeEnabledHelp": "Bekapcsolja a belső párosítási, betöltési és RF-nyilvántartási futásidőt.",
      "consumeExternalRfBridgeEvents": "A külső RF-eseménybemenet megszűnt",
      "consumeExternalRfBridgeEventsHelp": "A RUBISE már nem fogad külsőleg kiváltott rf_bridge_* eseményeket.",
      "emitCompatRfBridgeEvents": "Külső kompatibilitási események kibocsátása",
      "emitCompatRfBridgeEventsHelp": "Az ellenőrzött integrált RF-tevékenységet dokumentált rf_bridge_* eseményekként teszi közzé automatizálásokhoz és más integrációkhoz.",
      "createRfBinarySensors": "RF binary sensor entitások létrehozása",
      "createRfBinarySensorsHelp": "Az integrált RF érzékelőket Home Assistant binary_sensor entitásként teszi közzé.",
      "pairingWindowSeconds": "Párosítási ablak (másodperc)",
      "pairingWindowSecondsHelp": "Mennyi ideig marad nyitva a tanulási ablak a türelmi idő előtt.",
      "pairingSafetyEnabled": "Párosítási biztonsági ablak engedélyezve",
      "pairingSafetyEnabledHelp": "Rövid késői csomó türelmi időt fogad el a fő párosítási ablak bezárulása után.",
      "pairingSafetySeconds": "Párosítási biztonsági ablak (másodperc)",
      "pairingSafetySecondsHelp": "A késői csomó türelmi idejének hossza a fő tanulási ablak után.",
      "maxStoredBursts": "Tárolt csomók legnagyobb száma",
      "maxStoredBurstsHelp": "Korlátozza a diagnosztikához és importkörnyezethez használt megőrzött csomópuffert.",
      "integratedRuntime": "Integrált futásidő",
      "standaloneCompatRuntime": "Megszűnt külső bemeneti futásidő",
      "pairedRfSensors": "Párosított RF érzékelők",
      "storedBursts": "Tárolt csomók",
      "externalPlatforms": {
        "title": "Külső platformok",
        "alarmEntity": "Riasztóentitás",
        "pinPolicy": "Külső platform PIN-szabályzata",
        "pinPolicyHelp": "Szabályozza, hogyan viselkednek a Home Assistant alarm_control_panel szolgáltatáshívásai a HomeKit, a Google Home és más külső platformok esetén.",
        "codeRequiredForArming": "Élesítéshez kód szükséges",
        "enabledModes": "Engedélyezett módok",
        "configureInHomeAssistant": "A HomeKitet és a Google Homeot a Home Assistantban állítsa be, ne itt.",
        "noPinWarning": "A PIN nélküli hatástalanítás engedélyezve van a külső platformok számára. Csak akkor használja, ha a Home Assistant példánya, a hangasszisztensek és a hálózat teljesen megbízhatók.",
        "policies": {
          "armWithoutPin": "Élesítés PIN nélkül, hatástalanítás PIN-nel",
          "alwaysRequirePin": "Mindig PIN szükséges",
          "noPinRequired": "Élesítés és hatástalanítás PIN nélkül engedélyezése"
        }
      },
      "systemInfo": "Rendszerinformáció",
      "haVersion": "Home Assistant verziója",
      "alarmState": "Riasztási állapot",
      "integration": "Integráció",
      "alwaysOn": "BE",
      "officialLanguages": "Hivatalos nyelvek",
      "funStyles": "Vicces stílusok",
      "selectedLanguage": "Kiválasztott nyelv: {{language}}",
      "description": "Leírás: {{description}}",
      "panelTabs": {
        "title": "Panellapok",
        "description": "Válassza ki, mely konfigurációs lapok jelenjenek meg a felső navigációban. Egy lap elrejtése nem tiltja le a funkciót, és nem törli a beállításait.",
        "alwaysVisible": "Mindig látható",
        "showAll": "Összes megjelenítése",
        "hideIntegrationManagers": "Integrációkezelők elrejtése",
        "errorCannotHideAll": "Legalább egy beállítható lapnak láthatónak kell maradnia.",
        "errorInvalidTabs": "Egy vagy több lapazonosító érvénytelen."
      },
      "smartCardSetup": {
        "title": "Okos RUBISE Home Alarm kártya",
        "description": "Állítsa be a modern RUBISE riasztókártyát a Home Assistant irányítópultján. Az alapértelmezett Home Assistant riasztóentitás a háttérben továbbra is működik.",
        "profile": {
          "expert": {
            "title": "Szakértő",
            "description": "Csak a kártyát regisztrálja. Akkor a legjobb, ha az irányítópultokat szívesen maga szerkeszti.",
            "action": "Szakértői beállítás alkalmazása"
          },
          "recommended": {
            "title": "Ajánlott",
            "description": "Hozzáadja a RUBISE kártyát az Áttekintéshez, és elrejti az alapértelmezett Home Assistant riasztókártyát, ahol ez támogatott.",
            "action": "Ajánlott beállítás alkalmazása"
          },
          "compatibility": {
            "title": "Kompatibilitás",
            "description": "Hozzáadja a RUBISE kártyát, de az alapértelmezett Home Assistant riasztókártyát is láthatóan hagyja.",
            "action": "Kompatibilitási beállítás alkalmazása"
          }
        },
        "resource": {
          "title": "Kártyaforrás",
          "register": "Okoskártya-forrás regisztrálása",
          "installed": "Telepítve",
          "missing": "Hiányzik",
          "needsReload": "Újratöltés szükséges",
          "manualRequired": "Kézi beállítás szükséges",
          "unknown": "Ismeretlen"
        },
        "dashboard": {
          "title": "Irányítópult-kártya",
          "add": "RUBISE okoskártya hozzáadása az Áttekintéshez",
          "remove": "A RUBISE által létrehozott kártya eltávolítása",
          "added": "Hozzáadva",
          "notAdded": "Nincs hozzáadva",
          "alreadyExists": "Már létezik",
          "manualRequired": "Kézi beállítás szükséges",
          "target": "Cél irányítópult",
          "unknown": "Ismeretlen"
        },
        "defaultCard": {
          "title": "Alapértelmezett Home Assistant riasztókártya",
          "hide": "Az alapértelmezett Home Assistant riasztókártya elrejtése",
          "show": "Az alapértelmezett Home Assistant riasztókártya megjelenítése",
          "visible": "Látható",
          "hidden": "Rejtett",
          "notSupported": "Nem támogatott",
          "manualRequired": "Kézi beállítás szükséges",
          "unknown": "Ismeretlen",
          "description": "A riasztóentitás, az automatizálások, a szolgáltatások és az előzmények tovább működnek, de az alapértelmezett kártyát elrejti az automatikus Áttekintés irányítópultokról, ahol ez támogatott."
        },
        "actions": {
          "check": "Beállítás ellenőrzése",
          "copyYaml": "Kézi kártya-YAML másolása",
          "copyResource": "Forrás URL-jének másolása",
          "copied": "Másolva",
          "openHelp": "Beállítási súgó megnyitása"
        },
        "manual": {
          "title": "Kézi beállítás",
          "description": "Használja ezeket az adatokat, ha a Home Assistant nem tudja biztonságosan automatikusan frissíteni az irányítópultot."
        },
        "result": {
          "applied": "Az okoskártya beállítása alkalmazva.",
          "expertApplied": "A szakértői okoskártya-beállítás alkalmazva.",
          "recommendedApplied": "Az ajánlott okoskártya-beállítás alkalmazva.",
          "compatibilityApplied": "A kompatibilitási okoskártya-beállítás alkalmazva.",
          "resourceRegistered": "Az okoskártya-forrás regisztrálva.",
          "cardAdded": "A RUBISE kártya hozzáadva az Áttekintéshez.",
          "cardRemoved": "A RUBISE által létrehozott kártya eltávolítva.",
          "defaultHidden": "Az alapértelmezett Home Assistant riasztókártya elrejtve.",
          "defaultShown": "Az alapértelmezett Home Assistant riasztókártya megjelenítve.",
          "noDuplicate": "Ezen az irányítópulton már létezik RUBISE Home Alarm kártya.",
          "notManaged": "Ezt a kártyát nem a RUBISE hozta létre, és nem távolítja el automatikusan.",
          "manualFallback": "Az automatikus beállítás nem volt lehetséges. A kártyát továbbra is hozzáadhatja kézzel.",
          "notSafe": "Ez az irányítópult nem módosítható biztonságosan, ezért automatikus módosítás nem történt.",
          "reloadRequired": "Regisztrálva",
          "copied": "Másolva",
          "copyFailed": "A másolás sikertelen.",
          "statusFailed": "A beállítás állapotát nem sikerült ellenőrizni.",
          "actionFailed": "Az okoskártya-beállítási művelet sikertelen.",
          "ok": "Kész.",
          "registered": "Az okoskártya-forrás regisztrálva.",
          "updated": "Az okoskártya-forrás frissítve.",
          "removed": "A RUBISE által létrehozott kártya eltávolítva.",
          "hidden": "Az alapértelmezett Home Assistant riasztókártya elrejtve.",
          "visible": "Az alapértelmezett Home Assistant riasztókártya megjelenítve.",
          "notFound": "Nem található RUBISE által létrehozott kártya.",
          "addFailed": "A RUBISE kártyát nem sikerült automatikusan hozzáadni.",
          "manualRequired": "Kézi beállítás szükséges.",
          "targetViewMissing": "A cél irányítópult nézete nem található.",
          "entityNotFound": "A riasztóentitás nem található az entitásnyilvántartásban.",
          "notManagedOrEdited": "A RUBISE által létrehozott kártyát szerkesztették, vagy nem lehetett ellenőrizni, ezért nem lett automatikusan eltávolítva.",
          "defaultNotHiddenCardMissing": "Az alapértelmezett kártya nem lett elrejtve, mert a RUBISE kártyát előbb nem lehetett ellenőrizni.",
          "invalidProfile": "Ismeretlen okoskártya-beállítási profil."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Riasztókártya",
          "description": "Szabja testre a RUBISE riasztókártyát és az irányítópult-beállítást a külön Riasztókártya lapon.",
          "open": "Riasztókártya megnyitása"
        }
      },
      "guidedSetup": {
        "title": "Irányított beállítás",
        "heading": "Irányított riasztóbeállítás futtatása",
        "description": "Bármikor áttekintheti az alapvető riasztóbeállítási ellenőrzőlistát: felhasználók, zónák, érzékelők, élesítési módok, értesítések, műveletcélok, előzmények és az Okos riasztókártya.",
        "run": "Irányított beállítás futtatása",
        "lastCompleted": "Utoljára befejezve: {{time}}",
        "never": "soha"
      },
      "warnings": {
        "title": "Figyelmeztetések",
        "phoneDepartureReliability": "Az Élesítés telefon távozásakor megbízhatósági figyelmeztetése",
        "phoneDepartureReliabilityHelp": "Megjeleníti újra a sárga beállítási figyelmeztetést, ha az Élesítés telefon távozásakor oldalon elrejtették.",
        "showPhoneDepartureReliabilityAgain": "Figyelmeztetés újra megjelenítése"
      },
      "storageHealth": {
        "status": "Állapot",
        "needsAttention": "Figyelmet igényel",
        "valid": "Érvényes",
        "schema": "Séma",
        "issues": "Problémák",
        "validate": "Ellenőrzés most",
        "notCommitted": "Nincs véglegesítve",
        "classification": "Besorolás",
        "lastMigration": "Utolsó régi híd",
        "committed": "Véglegesítve és ellenőrizve",
        "openRecovery": "Biztonsági mentés és helyreállítás megnyitása",
        "loadFailed": "A tároló állapota átmenetileg nem elérhető.",
        "description": "A RUBISE élő tárolójának csak olvasható ellenőrzése. Az ellenőrzés soha nem ír felül, nem állít vissza és nem migrál adatot.",
        "title": "Tároló állapota",
        "downloadDiagnostics": "Biztonságos diagnosztika letöltése",
        "recommended": "Ajánlott",
        "categories": {
          "access": "Tárolóhozzáférés",
          "integrity": "Tároló integritása",
          "schema": "Séma vagy migráció",
          "orphaned": "Árva vagy régi adatok",
          "general": "Tárolóellenőrzés"
        },
        "unknownIssue": "A RUBISE áttekintést igénylő tárolóállapotot talált.",
        "guidance": {
          "access": "Ellenőrizze a Home Assistant tárolóengedélyeit és a szabad lemezterületet, majd ellenőrizzen újra.",
          "orphaned": "Kivonás előtt tekintse át az elemet. Ne távolítson el élő tárolót pusztán a neve alapján.",
          "schema": "Készítsen biztonsági mentést, majd tekintse át a migrációs diagnosztikát, mielőtt módosítja vagy kivonja a tárolót.",
          "integrity": "Töltse le a biztonságos diagnosztikát, és állítson vissza egy ismert jó biztonsági mentést, ha az ellenőrzés továbbra is sikertelen.",
          "general": "Töltse le a biztonságos diagnosztikát, és a tárolóműveletek előtt tekintse át az ellenőrzés részleteit."
        },
        "retained": "Megőrizve",
        "notPresent": "Nincs jelen",
        "layout": "Tárolóelrendezés",
        "migrationRecovery": "Migráció előtti helyreállítás",
        "removeMigrationRecovery": "Migrációs helyreállítás eltávolítása",
        "removeRecoveryFailed": "A migrációs helyreállítási másolatot nem sikerült eltávolítani.",
        "removeRecoveryPrompt": "A megőrzött migráció előtti helyreállítási másolat véglegesen eltávolításához írja be: REMOVE MIGRATION RECOVERY.",
        "recoverAlarmState": "Riasztási állapot helyreállítása",
        "recoverAlarmStateHelp": "A riasztó élesítési átmenetben van. Ez folytatja az időzítőjét, vagy befejezi a lejárt átmenetet; a határidő előtt soha nem élesít.",
        "transitionRecoveryFailed": "A riasztási állapotot nem sikerült helyreállítani."
      },
      "navigation": {
        "interface": "Felület",
        "label": "Rendszerszakaszok",
        "activitySaving": "Tevékenység és mentés",
        "securityRecovery": "Biztonság és helyreállítás",
        "systemDiagnostics": "Rendszer és diagnosztika"
      },
      "help": {
        "title": "Rendszerbeállítási útmutató",
        "description": "A felületi vezérlők csak a megjelenítést változtatják. A mentési és platformvezérlők a háttérviselkedést érintik. A biztonság és helyreállítás a védett adminisztrációt, biztonsági mentéseket, tárolóellenőrzést és auditrekordokat tartalmazza. A diagnosztika beállítási és futásidejű információkat tartalmaz. Az RF Bridge beállításai most az RF Bridge lapon találhatók."
      },
      "subtitle": "Rendezze a felületi beállításokat, a tevékenységet és mentést, a biztonságot és helyreállítást, valamint a diagnosztikai eszközöket.",
      "sync": {
        "status": "Állapot",
        "copyDiagnostics": "Biztonságos diagnosztika másolása",
        "copied": "Másolva",
        "connection": "Kapcsolat",
        "states": {
          "synchronized": "Szinkronizálva",
          "reconciling": "Szinkronizálás folyamatban",
          "conflict": "Áttekintés szükséges",
          "stale": "Revízióellenőrzés szükséges",
          "error": "Szinkronizálási hiba",
          "offline": "Offline"
        },
        "notAvailable": "Nem érhető el",
        "reconcileNow": "Szinkronizálás most",
        "keepLocal": "Helyi szerkesztések megtartása",
        "lastChecked": "Utolsó revízióellenőrzés",
        "lastReconciled": "Utolsó egyeztetés",
        "title": "Panel-szinkronizálás",
        "revision": "Konfiguráció revíziója",
        "conflictTitle": "Külső módosításokat észleltünk",
        "discardLocal": "Helyi szerkesztések elvetése és szinkronizálás",
        "copyFailed": "A szinkronizálási diagnosztikát nem sikerült másolni.",
        "conflictDescription": "Ennek a panelnek mentetlen szerkesztései vannak. A helyi szerkesztések megtartása az újabb szerverkonfigurációra alapozza őket; az elvetés eltávolítja őket.",
        "description": "A konfigurációt és az élő riasztási állapotot naprakészen tartja a panel újratöltése és a helyi szerkesztések elvetése nélkül.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Hozzáférés a RUBISE alkalmazásból",
        "help": "Csak az aktív személyes telefonokon lévő RUBISE rendszergazdai profilok nyithatják meg a Konfigurációt és a Riasztási előzményeket.",
        "allowUsers": "A Felhasználó profilok megnyithatják a Konfigurációt",
        "usersHelp": "A rendszergazdák mindkét panelt megnyithatják. Az aktív személyes telefonokon a felhasználók megnyithatják a Konfigurációt. A vendégek soha nem kapnak hozzáférést.",
        "configLockRecommendation": "Ez teljes konfigurációs hozzáférést ad. A módosítások védelméhez a Konfigurációzár ajánlott. A vendégek soha nem kapnak hozzáférést.",
        "allowUsersHistory": "A Felhasználó profilok megnyithatják a Riasztási előzményeket",
        "historyUsersHelp": "A Riasztási előzmények engedélyezését igényli. A konfigurációs hozzáférés külön van. A vendégek nem férhetnek hozzá.",
        "options": {
          "all": "Közvetlen hozzáférés",
          "elevation": "Megerősítés szükséges",
          "disabled": "Nem engedélyezett"
        },
        "optionDescriptions": {
          "all": "Az engedélyezett profilok közvetlenül megnyithatják.",
          "elevation": "Erősítse meg a telefon feloldásával vagy rendszergazdai PIN-nel.",
          "disabled": "Nem engedélyezett"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Visszaállítás előtt",
          "manual": "Kézi pillanatkép",
          "recovery": "Helyreállítási pillanatkép",
          "pre_import": "Importálás előtt",
          "scheduled": "Ütemezett pillanatkép"
        }
      },
      "pushServices": {
        "title": "Push-szolgáltatások",
        "description": "Hogyan érik el a felhőalapú jelzések a telefonokat, ha a RUBISE nincs a Home Assistanthoz csatlakoztatva. Minden telefon a Beállítások > Speciális > Kézbesítési készenlét > Push-szolgáltatás alatt választ. A jelzések végpontok között titkosítottak, bármelyik szolgáltatás is szállítja őket.",
        "saved": "Mentve. A telefonok mostantól kiválaszthatják ennek az otthonnak a Firebase-projektjét.",
        "removed": "Eltávolítva. Az azt használó telefonok Csak helyi módra állnak vissza, amíg másik szolgáltatást nem választanak.",
        "updated": "Frissítve.",
        "service": {
          "rubiseCloud": "RUBISE felhő",
          "homeFirebase": "Ennek az otthonnak a Firebase-projektje",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Csak helyi"
        },
        "homeFirebase": {
          "title": "Ennek az otthonnak a Firebase-projektje",
          "description": "A Home Assistant a saját Firebase-projektjén keresztül küldi a jelzéseket, RUBISE-átjáró közbeiktatása nélkül. A Google továbbra is szállítja őket.",
          "project": "Projekt",
          "sender": "Küldő",
          "remove": "Eltávolítás",
          "keyWarning": "A szolgáltatásfiók-kulcs a projektje nevében küldhet értesítéseket. A Home Assistant privát módon őrzi, soha nem jeleníti meg újra, és nem teszi biztonsági mentésekbe.",
          "keyFile": "Szolgáltatásfiók-kulcs (JSON)",
          "clientFile": "google-services.json",
          "save": "Projekt használata"
        },
        "unifiedpush": {
          "title": "UnifiedPush engedélyezése",
          "description": "A telefonok használhatnak UnifiedPush-terjesztőt, például az ntfy-t, így egyetlen Google-szolgáltatás sem szállít jelzéseket. A címének https-t kell használnia."
        },
        "phones": {
          "title": "Telefonok",
          "unavailable": "nem érhető el ebben az otthonban"
        },
        "errors": {
          "projectMismatch": "A két fájl különböző Firebase-projektekhez tartozik.",
          "keyInvalid": "Ez nem Firebase szolgáltatásfiók-kulcsfájl.",
          "clientInvalid": "Ebben a google-services.json fájlban nincs Android-alkalmazás a eu.rubise.homealarm számára.",
          "keyRefused": "A Google elutasította ezt a kulcsot. Ellenőrizze, hogy még aktív-e, és küldhet-e a Firebase Cloud Messaging szolgáltatással.",
          "googleUnreachable": "A Google nem tudta ellenőrizni ezt a kulcsot, ezért semmi sem változott. Ellenőrizze a Home Assistant internetkapcsolatát, és próbálja újra.",
          "failed": "A push-szolgáltatásokat nem sikerült módosítani. Próbálja újra.",
          "filesRequired": "Válassza ki mindkét fájlt.",
          "fileTooLarge": "Ezek a fájlok soha nem nagyobbak 64 KB-nál.",
          "notJson": "Az egyik fájl nem érvényes JSON."
        }
      },
      "safetyDisclaimer": "Biztonsági közlemény",
      "disclaimerAccepted": "Elfogadva: {{date}} (verzió: {{version}})",
      "disclaimerNotAccepted": "Még nincs elfogadva — tekintsd át a Beállítások › Javítások részben"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrált RF érzékelők, párosítás és diagnosztika",
      "disabledNotice": "Az integrált RF Bridge le van tiltva. Itt továbbra is áttekintheti a nyilvántartási adatokat és a diagnosztikát, de a párosítási és élő betöltési műveletek blokkolva maradnak, amíg nem engedélyezi az RF Bridge beállításaiban.",
      "refreshed": "Az RF Bridge adatai frissítve.",
      "views": {
        "overview": "Áttekintés",
        "pairing": "Párosítás",
        "sensors": "Érzékelők",
        "importExport": "Importálás / exportálás",
        "diagnostics": "Diagnosztika",
        "help": "Súgó",
        "settings": "Beállítások"
      },
      "navSections": "RF Bridge szakaszok",
      "startPairing": "Párosítás indítása",
      "refreshSensors": "Érzékelők frissítése",
      "exportSensors": "Érzékelők exportálása",
      "downloadDiagnostics": "Diagnosztika letöltése",
      "openLiveView": "Élő nézet megnyitása",
      "notices": {
        "liveOpened": "Az élő érzékelőtevékenység megnyitva.",
        "liveEnabled": "Az élő érzékelőtevékenység engedélyezve.",
        "livePaused": "Az élő érzékelőtevékenység szüneteltetve.",
        "liveClosed": "Az élő érzékelőtevékenység bezárva.",
        "liveRefreshed": "Az élő érzékelőtevékenység frissítve.",
        "pairingStarted": "A párosítási ablak elindult{{suffix}}.",
        "manualCreated": "A kézi érzékelő létrejött: {{sensorId}}.",
        "metadataUpdated": "Az érzékelő metaadatai frissítve.",
        "resetDone": "A(z) {{name}} visszaállítva ebben a módban: {{mode}}.",
        "codesUpdated": "A kódok frissítve.",
        "codesUpdatedResetRecommended": "A kódok frissítve. Jelentős aláírásváltozásoknál tanulás-visszaállítás ajánlott.",
        "importFileLoaded": "Importfájl betöltve: {{name}}. Alkalmazás előtt ellenőrizze.",
        "invalidJson": "A kiválasztott fájl nem érvényes JSON.",
        "chooseImportFile": "Először válasszon importfájlt.",
        "importPreviewUpdated": "Az importelőnézet frissítve.",
        "importComplete": "Az importálás befejeződött. Hozzáadva: {{added}}, felülírva: {{replaced}}, kihagyva: {{skipped}}.",
        "noExistingSignatureMatch": "Nincs meglévő aláírásegyezés",
        "exactSignatureMatch": "A pontos aláírás már létezik{{suffix}}",
        "overlappingSignatureMatch": "Átfedő aláírás létezik{{suffix}}",
        "onSensor": " ezen: {{name}}",
        "anomalyUpdated": "A rendellenesség frissítve.",
        "anomaliesDismissed": "A rendellenességek elvetve.",
        "guidedPairingSaved": "Az irányított párosítás mentette: {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} eltávolítva az RF Bridge-ből. Később visszaállíthatja.",
        "resetLearningTitle": "Tanulás visszaállítása",
        "resetLearningAndOverrideTitle": "Tanulás visszaállítása és felülbírálás törlése",
        "resetLearningMessage": "Ez megtartja a tulajdonlást és a felhasználói típust, de törli a megtanult futásidejű állapotot.",
        "resetLearningAndOverrideMessage": "Ez megtartja a tulajdonlást, de törli a megtanult futásidejű állapotot és a felhasználói típus felülbírálását.",
        "deleteSensorTitle": "Érzékelő törlése",
        "deleteSensorMessage": "Törli: {{name}}? Ez eltávolítja a párosított érzékelőt és a megtanult modelljét.",
        "editCodesTitle": "Párosított kódok szerkesztése",
        "editCodesMessage": "A párosított kódok módosítása megszakíthatja a felismerést, érvénytelenítheti a megtanult viselkedést, és tanulás-visszaállítást igényelhet.",
        "editCodesAcknowledge": "Tudomásul veszem, hogy ez megszakíthatja a felismerést",
        "fullReplaceTitle": "Teljes felülírású importálás",
        "fullReplaceMessage": "Ez a jelenlegi érzékelőkészletet az importált érzékelőkre cseréli.",
        "replaceAll": "Összes felülírása",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Jelenlegi érzékelők: {{count}}",
        "currentSensors_one": "Jelenlegi érzékelők: {{count}}",
        "incomingSensors": "Beérkező érzékelők: {{count}}",
        "incomingSensors_one": "Beérkező érzékelők: {{count}}",
        "replaceConflictsTitle": "Ütköző érzékelők felülírása",
        "replaceConflictsMessage": "Ez felülírhat olyan meglévő érzékelőket, amelyek az importtal átfedő aláírásokon osztoznak.",
        "applyImport": "Importálás alkalmazása",
        "sensorId": "Érzékelőazonosító: {{id}}",
        "type": "Típus: {{type}}",
        "signature": "Aláírás: {{signature}}",
        "currentSignature": "Jelenlegi aláírás: {{signature}}",
        "typeToContinue": "A folytatáshoz írja be: {{value}}",
        "lifecycleDone": "Az RF érzékelő életciklus-művelete befejeződött: {{action}}.",
        "lifecycleForget": "Elfojtás elfelejtése",
        "lifecycleIrreversibleMessage": "Ez a művelet nem tudja automatikusan visszaállítani az előző RF-konfigurációt.",
        "lifecyclePreviewFailed": "Az RF Bridge életciklus-előnézete sikertelen",
        "lifecyclePurge": "Konfiguráció végleges törlése",
        "lifecycleRestore": "Letiltva visszaállítva",
        "lifecycleRestoreMessage": "A származtatott RUBISE-rekordok eseményindítási jogkör nélkül jönnek létre újra.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Rendszerösszefoglaló",
        "systemSummaryDescription": "Az RF Bridge jelenlegi állománya és felismerési lefedettsége.",
        "pairedSensors": "Párosított érzékelők",
        "manualOverrides": "Kézi felülbírálások",
        "sensorsWithWarnings": "Figyelmeztetéssel rendelkező érzékelők",
        "pairingStatus": "Párosítási állapot",
        "pairingStatusDescription": "Jelenlegi párosítási állapot és a legutóbbi eredmény.",
        "pairingIdle": "A párosítás tétlen",
        "recentActivitySnapshot": "Legutóbbi tevékenység pillanatképe",
        "recentActivityDescription": "A legutóbbi frissítésből legutóbb látott érzékelők.",
        "noRecentActivity": "Nincs legutóbbi tevékenység pillanatképe",
        "liveViewHint": "Az érzékelőtevékenység valós idejű figyeléséhez használja az Érzékelők > Élő nézetet.",
        "sensorHealth": "Érzékelők állapota / figyelmeztetések",
        "sensorHealthDescription": "Nyissa meg az áttekintést igénylő figyelmeztetéscsoportokat és érzékelőket.",
        "diagnosticsHint": "A haladó rendellenesség- és tanulási részletek a Diagnosztikában érhetők el.",
        "quickActions": {
          "title": "Gyorsműveletek",
          "description": "Gyakori RF Bridge karbantartási műveletek.",
          "pair": {
            "title": "Érzékelő párosítása",
            "description": "Nyissa meg a párosítási ablakot, és tanuljon meg egy új RF érzékelőt."
          },
          "sensors": {
            "title": "Érzékelők áttekintése",
            "description": "Keresse, vizsgálja és kezelje a párosított RF érzékelőket."
          },
          "importExport": {
            "title": "Mentés vagy visszaállítás",
            "description": "Exportálja a párosított RF érzékelőket, vagy ellenőrizzen egy importfájlt."
          },
          "diagnostics": {
            "title": "Diagnosztika",
            "description": "Tekintse át a figyelmeztetéseket, és töltse le az RF Bridge diagnosztikát."
          }
        },
        "quickActionsDescription": "Gyakori RF Bridge karbantartási műveletek.",
        "remaining": "{{seconds}} mp van hátra",
        "status": {
          "title": "RF Bridge állapota",
          "description": "Az RF Bridge jelenlegi állománya és felismerési lefedettsége."
        },
        "runtime": "Futásidő",
        "recentActivityCount": "Legutóbbi tevékenység",
        "warnings": {
          "title": "Figyelmeztetések"
        },
        "recentActivity": {
          "title": "Legutóbbi tevékenység pillanatképe",
          "description": "A legutóbbi frissítésből legutóbb látott érzékelők.",
          "emptyTitle": "Nincs legutóbbi tevékenység pillanatképe",
          "emptyDescription": "Az érzékelőtevékenység valós idejű figyeléséhez használja az Érzékelők > Élő nézetet."
        },
        "noWarnings": "Nincs RF Bridge érzékelőfigyelmeztetés.",
        "warningGroups": {
          "mappingPending": "Nyitva/zárva még nem ismert",
          "modeBlocked": "A mód blokkolja",
          "suppressed": "Elfojtva",
          "needsReview": "Áttekintést igényel",
          "noTriggerAnchor": "Nincs eseményindító-horgony",
          "anomaly": "Rendellenesség",
          "override": "Felülbírálás",
          "sliceEmpty": "Üres szelet",
          "codeEvidence": "Kódbizonyíték"
        }
      },
      "live": {
        "title": "Élő érzékelőtevékenység",
        "description": "Valós idejű érzékelőtalálatok, amíg ez a fiók nyitva van.",
        "emptyTitle": "Még nincs élő érzékelőtevékenység",
        "emptyDescription": "Váltson ki egy érzékelőt, amíg ez a fiók nyitva van, hogy itt megjelenjen a tevékenység."
      },
      "importExport": {
        "exportTitle": "Exportálás",
        "exportDescription": "Töltse le a jelenlegi párosított érzékelőket vagy egy diagnosztikai pillanatképet.",
        "exportSensors": "Érzékelők exportálása",
        "downloadDiagnostics": "Diagnosztika letöltése",
        "importTitle": "Importálás",
        "importDescription": "Válasszon egy érzékelő-JSON fájlt, és alkalmazás előtt ellenőrizze.",
        "chooseJson": "Érzékelő-JSON kiválasztása",
        "validateImport": "Importálás ellenőrzése",
        "previewTitle": "Előnézet / alkalmazás",
        "previewDescription": "Tekintse át a beérkező módosításokat, és válassza ki az alkalmazás módját.",
        "safe": "Biztonságos",
        "duplicates": "Duplikátumok",
        "conflicts": "Ütközések",
        "addSafe": "Biztonságos hozzáadás",
        "replaceConflicts": "Ütközések felülírása",
        "fullReplace": "Teljes felülírás",
        "fullReplaceWarning": "A teljes felülírás eltávolítja és lecseréli a meglévő érzékelőket.",
        "applyImport": "Importálás alkalmazása",
        "noPreviewTitle": "Még nincs importelőnézet",
        "noPreviewDescription": "Válasszon fájlt, és ellenőrizze az előnézethez.",
        "table": {
          "nameId": "Név / azonosító",
          "type": "Típus",
          "action": "Művelet",
          "reason": "Ok"
        },
        "backup": {
          "title": "Biztonsági mentés",
          "description": "Exportálja a párosított RF érzékelőket, vagy töltsön le diagnosztikai pillanatképet."
        },
        "restore": {
          "title": "Visszaállítás",
          "description": "Válasszon érzékelő-JSON fájlt, és a módosítások alkalmazása előtt ellenőrizze."
        },
        "noPreview": "Még nincs importelőnézet."
      },
      "diagnostics": {
        "emptyTitle": "Nincs betöltött diagnosztika",
        "emptyDescription": "A legfrissebb diagnosztikai pillanatkép betöltéséhez használja a frissítést vagy a letöltést.",
        "snapshotSummary": "Pillanatkép-összefoglaló",
        "snapshotDescription": "A Home Assistant környezet és az RF Bridge pillanatkép összesítései.",
        "generated": "Létrehozva",
        "haVersion": "HA verziója",
        "python": "Python",
        "timeZone": "Időzóna",
        "totalSensors": "Érzékelők összesen",
        "uniqueCodes": "Egyedi RF-kódok",
        "dominantCodes": {
          "title": "Domináns RF-kódok"
        },
        "sensorSummary": "Érzékelődiagnosztika összefoglalója",
        "sensorSummaryDescription": "Párosított érzékelők a jelenlegi figyelmeztetéscsoportokkal.",
        "anomalies": "Rendellenességek",
        "codeEvidence": "Kódbizonyíték",
        "sliceEmpty": "Üres szelet",
        "downloadTitle": "Letöltés / nyers diagnosztika",
        "downloadDescription": "Töltse le a pillanatképet, vagy vizsgálja meg a nyers diagnosztikai adatcsomagot.",
        "downloadJson": "Diagnosztika letöltése JSON-ként",
        "rawJson": "Nyers diagnosztikai JSON",
        "snapshot": {
          "title": "Pillanatkép-összefoglaló"
        },
        "warnings": {
          "title": "Érzékelőfigyelmeztetések"
        },
        "dominantCodesDescription": "A jelenlegi diagnosztikai pillanatképben leggyakrabban megfigyelt RF-kódok.",
        "noDominantCodes": "Ebben a pillanatképben nincs domináns RF-kód.",
        "showingTopCodes": "A legtöbbször előforduló RF-kódok megjelenítése.",
        "anomalyReview": {
          "title": "Rendellenességek áttekintése",
          "description": "Tekintse át azokat az RF-kódokat, amelyek párosított érzékelőkhöz tartozónak tűnnek, de nem megbízható eseményindító-kódok.",
          "empty": "Nincs megoldatlan RF-rendellenesség.",
          "unresolved": "Megoldatlan",
          "associated": "Társítva",
          "dismissed": "Elvetve",
          "doesNotTrigger": "Nem vált ki riasztást",
          "associateNonTriggering": "Társítás nem kiváltóként",
          "dismiss": "Elvetés",
          "restore": "Visszaállítás",
          "unassociate": "Társítás megszüntetése",
          "markAsBattery": "Megjelölés akkumulátorként",
          "markAsTamper": "Megjelölés szabotázsként",
          "autoEvidenceNote": "Az automatikus bizonyíték csak lehetséges kísérő- vagy állapotkódokat jelöl. A szabotázs- vagy állapotjelleget kézzel vagy kifejezett eszközbizonyítékkal kell megerősíteni. Az RF Bridge nem érzékeli az alacsony akkumulátorszintet.",
          "seenInLastActivations": "Az utolsó {{total}} elfogadott aktiválásból {{count}}-ben látva",
          "seenInLastActivations_one": "Az utolsó {{total}} elfogadott aktiválásból {{count}}-ben látva"
        }
      },
      "detail": {
        "selectTitle": "Válasszon érzékelőt",
        "selectDescription": "Válasszon egy érzékelőt a listából, hogy itt megvizsgálja.",
        "summary": "Összefoglaló",
        "summaryDescription": "Kezelje az érzékelő azonosságát és a felülbírálási metaadatokat.",
        "name": "Név",
        "nameHelp": "A panelen megjelenő név",
        "userTypeOverride": "Felhasználói típus felülbírálása",
        "userTypeOverrideHelp": "Opcionális kézi felülbírálás. Hagyja beállítatlanul a következtetett viselkedés megtartásához.",
        "useInferredType": "Következtetett típus használata",
        "sensorId": "Érzékelőazonosító",
        "effectiveType": "Tényleges típus",
        "userType": "Felhasználói típus",
        "inherited": "Örökölt",
        "inferredType": "Következtetett típus",
        "managedZone": "Kezelt zóna",
        "managedOrigin": "Kezelt eredet",
        "confidence": "Megbízhatóság",
        "created": "Létrehozva",
        "saveChanges": "Módosítások mentése",
        "resetChanges": "Módosítások visszaállítása",
        "alarmRouting": "Riasztási útvonal",
        "alarmRoutingDescription": "Hogyan értékeli jelenleg ezt az érzékelőt a riasztási csatorna.",
        "alarmState": "Riasztási állapot",
        "currentArmMode": "Jelenlegi élesítési mód",
        "triggerPathNow": "Jelenlegi eseményindítási útvonal",
        "blockReason": "Blokkolás oka",
        "noTriggerContext": "Nincs aktív eseményindítási környezet",
        "blocked": "Blokkolva",
        "notBlocked": "Nincs blokkolva",
        "recognition": "Felismerés",
        "recognitionDescription": "Jelenlegi eseményindítási jogkör és felismerési állapot.",
        "recognitionMode": "Felismerési mód",
        "triggerGate": "Eseményindítási kapu",
        "totalAttempts": "Összes kísérlet",
        "recognizedBursts": "Felismert csomók",
        "suppressionRatio": "Elfojtási arány",
        "lastSuppressedReason": "Utolsó elfojtás oka",
        "triggerCapableCodes": "Eseményindításra képes kódok",
        "triggerCapableHelp": "Az érzékelő kiváltására engedélyezett kódok",
        "associatedOnlyCodes": "Csak társított kódok",
        "associatedOnlyHelp": "Tulajdonolt kódok, amelyek nem kezdeti eseményindító-horgonyok",
        "stateLearning": "Állapottanulás",
        "stateLearningDescription": "Ajtóállapot-gyűjtők, jelentések és átmeneti bizonyítékok.",
        "stateKind": "Állapot jellege",
        "learningStatus": "Tanulási állapot",
        "semanticMapping": "Szemantikai leképezés",
        "mappingReady": "A leképezés kész",
        "mappingSource": "Leképezés forrása",
        "transitions": "Átmenetek",
        "longIdleResolutions": "Hosszú tétlenségi feloldások",
        "bucketA": "A jel",
        "bucketAHelp": "Jelenlegi A állapotgyűjtő",
        "bucketB": "B jel",
        "bucketBHelp": "Jelenlegi B állapotgyűjtő",
        "seedBucketA": "A gyűjtő kezdőértékei",
        "seedBucketAHelp": "Kezdeti A oldali párosítási kezdőértékek",
        "seedBucketB": "B gyűjtő kezdőértékei",
        "seedBucketBHelp": "Kezdeti B oldali párosítási kezdőértékek",
        "noStateTitle": "Nincs tartós állapotmodell",
        "noStateDescription": "Ez az érzékelő jelenleg nem tesz közzé tartós állapotmodellt.",
        "diagnosticsSummary": "Diagnosztikai összefoglaló",
        "diagnosticsSummaryDescription": "A mélyebb futásidejű jelek egyszerű összefoglalója. A teljes bontás a Diagnosztikában található.",
        "anomaliesDetected": "Észlelt rendellenességek",
        "recognitionSuppressions": "Felismerési elfojtások",
        "sliceEmptyCount": "Üres szeletek száma",
        "advancedDiagnostics": "Haladó diagnosztika",
        "availableInDiagnostics": "Elérhető a Diagnosztikában",
        "viewDiagnostics": "Diagnosztika megtekintése",
        "codes": "Kódok",
        "codesDescription": "Csak olvasható tulajdonlási és eseményindító-kódcsoportok.",
        "primarySignatureCodes": "Elsődleges / aláírási kódok",
        "primarySignatureHelp": "Elsődleges tulajdonlási horgonyok",
        "baseline": "Alapvonal",
        "baselineHelp": "Tulajdonolt alapvonali kódok",
        "triggerCapable": "Eseményindításra képes",
        "triggerCapableInitialHelp": "Kezdeti eseményindító-horgonyok",
        "secondaryAssociated": "Másodlagos / társított",
        "secondaryAssociatedHelp": "Tulajdonolt, nem kiváltó kódok",
        "editPairedCodes": "Párosított kódok szerkesztése",
        "actionsDescription": "Biztonságos, érzékeny és veszélyes karbantartási műveletek.",
        "safe": "Biztonságos",
        "sensitive": "Érzékeny",
        "dangerous": "Veszélyes",
        "saveNameType": "Név/típus mentése",
        "resetLearning": "Tanulás visszaállítása",
        "resetLearningAndOverride": "Tanulás visszaállítása és felülbírálás törlése",
        "deleteSensor": "Érzékelő törlése",
        "openClosedOverride": "Nyitott / zárt felülbírálás",
        "needsBothSides": "Először az ajtó A és B oldalára is szükség van",
        "mappingConfidence": "Megbízhatóság: {{confidence}} - {{reason}}",
        "unmapped": "nincs leképezve",
        "swap": "Csere",
        "automatic": "Automatikus",
        "lastSeen": "Utoljára látva",
        "primaryCodes": "Elsődleges kódok",
        "secondaryCodes": "Másodlagos kódok",
        "acceptedValues": "Elfogadott értékek"
      },
      "codeList": {
        "none": "Nincs",
        "codes": "Kódok",
        "copied": "{{title}} másolva"
      },
      "signature": {
        "title": "Párosított kódok szerkesztése",
        "warning": "Az aláírásváltozások megszakíthatják a felismerést, érvényteleníthetik a megtanult viselkedést, és utána tanulás-visszaállítást igényelhetnek.",
        "currentSignature": "Jelenlegi aláírás",
        "currentBaseline": "Jelenlegi alapvonal",
        "currentTriggerCodes": "Jelenlegi eseményindításra képes kódok",
        "proposedSignature": "Javasolt aláírás",
        "added": "Hozzáadva",
        "removed": "Eltávolítva",
        "validation": "Ellenőrzés",
        "valid": "Az aláírás érvényesnek tűnik",
        "invalid": "Az aláírás nem lehet üres",
        "likelyConflicts": "Valószínű ütközések",
        "exact": "pontos",
        "overlap": "átfedés",
        "acknowledge": "Tudomásul veszem, hogy ez megszakíthatja a felismerést",
        "typeUpdate": "A folytatáshoz írja be: UPDATE",
        "saveCodes": "Kódok mentése",
        "discardConfirm": "Elveti a mentetlen aláírásváltozásokat?"
      },
      "time": {
        "never": "Soha",
        "none": "Nincs",
        "noRecentActivity": "Nincs legutóbbi tevékenység",
        "justNow": "Éppen most",
        "secondsAgo": "{{count}} mp-cel ezelőtt",
        "secondsAgo_one": "{{count}} mp-cel ezelőtt",
        "minutesAgo": "{{count}} perccel ezelőtt",
        "minutesAgo_one": "{{count}} perccel ezelőtt",
        "hoursAgo": "{{count}} órával ezelőtt",
        "hoursAgo_one": "{{count}} órával ezelőtt"
      },
      "warnings": {
        "mappingPending": {
          "label": "Nyitva/zárva még nem ismert",
          "description": "Ezt az érzékelőt még át kell tekinteni, mielőtt a RUBISE teljesen besorolhatná az RF-tevékenységét.",
          "effect": "Az érzékelő felismerhető, de egyes viselkedésekben még nem lehet megbízni.",
          "recommendedAction": "Nyissa meg az Érzékelőket, és tekintse át az érzékelő leképezését."
        },
        "modeBlocked": {
          "label": "A mód blokkolja",
          "description": "Ennek az érzékelőnek olyan tevékenysége van, amelyet egy vagy több riasztási mód blokkol.",
          "effect": "A tevékenység figyelmen kívül maradhat azokban a módokban, amelyekben az érzékelő nem válthat ki riasztást.",
          "recommendedAction": "Tekintse át az érzékelő módbeállításait és zónahozzárendeléseit."
        },
        "suppressed": {
          "label": "Elfojtva",
          "description": "Ennek az érzékelőnek olyan tevékenysége van, amelyet jelenleg az RF Bridge biztonsági szabályai elfojtanak.",
          "effect": "Az elfojtott tevékenység nem lép elő megbízható eseményindítóvá.",
          "recommendedAction": "A viselkedés módosítása előtt nyissa meg a Diagnosztikát, és tekintse át a legutóbbi RF-tevékenységet."
        },
        "needsReview": {
          "label": "Áttekintést igényel",
          "description": "Ennek az érzékelőnek megtanult viselkedése vagy metaadata van, amelyet ellenőrizni kell.",
          "effect": "A RUBISE továbbra is működhet, de az érzékelő besorolása nem biztos, hogy optimális.",
          "recommendedAction": "Nyissa meg az Érzékelőket, és erősítse meg az érzékelő típusát, helyiségét és eseményindítási viselkedését."
        },
        "noTriggerAnchor": {
          "label": "Nincs eseményindító-horgony",
          "description": "A RUBISE nem azonosított megbízható, eseményindításra képes RF-kódot ehhez az érzékelőhöz.",
          "effect": "Az érzékelő nem biztos, hogy riasztást tud kiváltani, amíg meg nem tanulnak egy megbízható kódot.",
          "recommendedAction": "Váltsa ki normálisan az érzékelőt, vagy párosítsa újra, hogy a RUBISE megtanulhassa a helyes kódot."
        },
        "common": {
          "whatItMeans": "Mit jelent:",
          "effect": "Hatás:",
          "recommendedAction": "Teendő:"
        },
        "anomaly": {
          "label": "Rendellenesség",
          "description": "Ez az érzékelő olyan RF-kódokat bocsát ki, amelyek nem egyeznek a megtanult szokásos viselkedésével.",
          "effect": "Egyes kódok szabotázst, helyreállást, állapotot vagy eszközspecifikus jeleket jelenthetnek.",
          "recommendedAction": "Tekintse át a Diagnosztikát, és döntse el, hogy a többletkódok maradjanak-e csak társítottak, vagy ismételt bizonyíték után léptessék elő őket."
        },
        "override": {
          "label": "Felülbírálás",
          "description": "Ennek az érzékelőnek kézi beállításai vannak, amelyek felülbírálják a megtanult RF Bridge viselkedést.",
          "effect": "A kézi döntések elsőbbséget élveznek az automatikus tanulással szemben.",
          "recommendedAction": "Tekintse át az érzékelőt, ha a felülbírálásra már nincs szükség."
        },
        "sliceEmpty": {
          "label": "Üres szelet",
          "description": "A RUBISE nem tudott hasznos aktiválási szeletet származtatni a legutóbbi RF-tevékenységből.",
          "effect": "A tanulás és a diagnosztika kevesebb bizonyítékkal rendelkezhet ehhez az érzékelőhöz.",
          "recommendedAction": "Váltsa ki újra az érzékelőt, és ha a figyelmeztetés megmarad, tekintse át a Diagnosztikát."
        },
        "codeEvidence": {
          "label": "Kódbizonyíték",
          "description": "Ennek az érzékelőnek olyan RF-kódbizonyítéka van, amely még nem elég erős az automatikus előléptetéshez.",
          "effect": "A RUBISE óvatosan kezeli a kódot, amíg az ismételt tevékenység nem erősíti meg a szerepét.",
          "recommendedAction": "Használja normálisan az érzékelőt, és ellenőrizze, hogy a kód maradjon-e csak társított."
        }
      },
      "status": {
        "idle": "Tétlen",
        "success": "Sikeres",
        "failed": "Sikertelen",
        "duplicate": "Duplikátum",
        "latestOutcome": "Legutóbbi párosítási eredmény",
        "warning": "Figyelmeztetés",
        "review": "Áttekintést igényel",
        "confirm": "Megerősítés"
      },
      "warningFilters": {
        "override": "Felülbírálás",
        "mapping_pending": "Nyitva/zárva még nem ismert",
        "suppressed": "Elfojtva",
        "mode_blocked": "A mód blokkolja",
        "unresolved": "Megoldatlan",
        "no_trigger_anchor": "Nincs eseményindító-horgony",
        "anomaly": "Rendellenesség",
        "needs_review": "Áttekintést igényel",
        "slice_empty": "Üres szelet",
        "code_evidence": "Kódbizonyíték"
      },
      "sort": {
        "name": "Név",
        "activity": "Tevékenység",
        "type": "Típus",
        "created": "Létrehozva"
      },
      "sensors": {
        "description": "Párosított érzékelők keresése, szűrése és vizsgálata.",
        "searchPlaceholder": "Keresés névre, azonosítóra vagy kódokra",
        "type": "Típus",
        "warning": "Figyelmeztetés",
        "sort": "Rendezés",
        "liveViewOpen": "Élő nézet nyitva",
        "resetFilters": "Szűrők visszaállítása",
        "filtersActive": "Aktív szűrők",
        "clearFilters": "Szűrők törlése",
        "activeSearch": "Keresés: {{value}}",
        "activeType": "Típus: {{value}}",
        "activeWarning": "Figyelmeztetés: {{value}}",
        "noMatch": "Egyetlen érzékelő sem felel meg a jelenlegi szűrőknek",
        "noMatchDescription": "Próbálja törölni a keresési vagy figyelmeztetési szűrőket.",
        "backToSensors": "Vissza az érzékelőkhöz",
        "empty": {
          "title": "Még nincs párosított RF érzékelő",
          "description": "Indítsa el a párosítást, hogy megtanuljon egy új RF ajtó-, PIR-, távirányító- vagy ismeretlen érzékelőt."
        },
        "details": {
          "triggerCapableCodes": "Eseményindításra képes kódok",
          "triggerCapableDescription": "Az RF érzékelő aktiválására megbízhatónak tartott kódok.",
          "associatedCodes": "Társított, nem kiváltó kódok",
          "associatedDescription": "Az érzékelőhöz kapcsolódó kódok, például szabotázs-, felügyeleti, állapot- vagy ismeretlen másodlagos jelek. Ezek nem váltanak ki riasztást.",
          "unresolvedAnomalies": "Megoldatlan rendellenességek",
          "noAssociatedCodes": "Nincs társított, nem kiváltó kód.",
          "noUnresolvedAnomalies": "Nincs megoldatlan rendellenesség."
        },
        "lifecycleRemovedTitle": "Eltávolított RF-érzékelők",
        "lifecycleRemovedBody": "Az RF Bridge megőrzi ezeket a rekordokat, hogy biztonságosan visszaállíthatók legyenek. A visszaállított érzékelők letiltva maradnak.",
        "lifecycleSuppressedTitle": "Elnyomott RF-aláírások",
        "lifecycleSuppressedBody": "Felejts el egy elnyomott aláírást, hogy ugyanaz az RF-eszköz újra párosítható legyen."
      },
      "pairing": {
        "control": "Párosítás vezérlése",
        "controlDescription": "Indítson párosítási ablakot, és figyelje a jelenlegi állapotát.",
        "window": "Párosítási ablak",
        "windowHelp": "Az alapértelmezés {{defaultSeconds}} mp. Munkamenetenként {{minSeconds}} és {{maxSeconds}} mp közötti ablakot választhat.",
        "finalizing": "Lezárás – késői csomók fogadása {{seconds}} mp-ig",
        "active": "Párosítás aktív – {{remaining}} mp van hátra a(z) {{window}} mp-es ablakból",
        "notRunYet": "Még nem futott párosítás.",
        "manualAdd": "Érzékelő kézi hozzáadása",
        "manualAddDescription": "Csak haladó tartalékmegoldás érzékelő közvetlen hozzáadására ismert kódokból.",
        "optionalDisplayName": "Opcionális megjelenített név",
        "typeOverride": "Típus felülbírálása",
        "unknownUnset": "Ismeretlen / nincs beállítva",
        "signatureCodes": "Aláírási kódok",
        "signaturePlaceholder": "Soronként egy kód, vagy vesszővel elválasztva",
        "signatureHelp": "Csak a tulajdonolt aláírási kódokat adja meg. Az érzékelőazonosító automatikusan jön létre.",
        "result": "Párosítási eredmény",
        "resultDescription": "Legutóbbi párosítási eredmény és tulajdonolt kódcsoportok.",
        "diagnostics": "Párosítási diagnosztika",
        "diagnosticsDescription": "Nyertes kiválasztása és párosítási profil összefoglalója.",
        "summaryMode": "Mód",
        "summaryWinnerReject": "Nyertes / elutasítás",
        "summaryCoverage": "Lefedettség",
        "summaryMargin": "Különbség",
        "stateAnchorPrimaryCodes": "Állapothorgony elsődleges kódjai",
        "familyAuxiliaryCodes": "Családi segédkódok",
        "companionOnlyCodes": "Csak kísérő kódok",
        "rawPairingProfile": "Nyers párosítási profil",
        "lastCreated": "A legutóbbi párosítás létrehozta: {{sensor}}",
        "lastDuplicate": "A legutóbbi párosítás egy meglévő érzékelővel egyezett.",
        "lastFailed": "A legutóbbi párosítás sikertelen: {{reason}}",
        "pairedWithAuxiliary": "Segédkódokkal párosítva",
        "pairedAsDoorFamilySensor": "Ajtócsaládi érzékelőként párosítva",
        "pairedAsSimpleSensor": "Egyszerű érzékelőként párosítva",
        "matchedExistingSensor": "Egyezett a meglévő érzékelővel: {{sensor}}",
        "failedGeneric": "A párosítás sikertelen.",
        "openSensor": "Érzékelő megnyitása",
        "openExistingSensor": "Meglévő érzékelő megnyitása",
        "pairAnother": "Újabb párosítása",
        "openDiagnostics": "Diagnosztika megnyitása",
        "title": "RF érzékelő párosítása",
        "description": "Nyisson ideiglenes tanulási ablakot, és váltson ki egy RF érzékelőt.",
        "disabled": "A párosítás nem érhető el, amíg az RF Bridge le van tiltva.",
        "status": {
          "idle": "Tétlen",
          "listening": "Figyelés",
          "success": "Sikeres",
          "failed": "Sikertelen",
          "duplicate": "Duplikátum"
        },
        "profile": {
          "title": "Mit párosít?",
          "auto": {
            "label": "Automatikus / okos észlelés",
            "description": "A RUBISE elemzi az RF-tevékenységet, és automatikusan eldönti a legjobb érzékelőmodellt. Ez az alapértelmezés, és a legtöbb érzékelőnél jól működik."
          },
          "doorContact": {
            "label": "Ajtó- / érintkezőérzékelő",
            "description": "Nyitott/zárt érzékelőkhöz használja, például ajtókhoz, ablakokhoz, kapukhoz, fiókokhoz vagy érintkezőérzékelőkhöz. A RUBISE mindkét állapot bizonyítékát megköveteli, mielőtt megbízható ajtóérzékelőként menti."
          },
          "pirMotion": {
            "label": "PIR / mozgásérzékelő",
            "description": "Mozgásérzékelőkhöz használja. A RUBISE ismétlődő, mozgásszerű aktiválást vár tartós nyitott/zárt állapotok nélkül."
          },
          "remoteOther": {
            "label": "Távirányító / gomb / egyéb",
            "description": "Távirányítókhoz, pánikgombokhoz, ajtócsengőkhöz, egyszeri érzékelőkhöz vagy ismeretlen RF-eszközökhöz használja. A RUBISE nem kezeli ajtó-/érintkezőérzékelőként, hacsak később át nem tekinti."
          }
        },
        "instructions": {
          "auto": "A meglévő automatikus párosítási logikát használja. Akkor a legjobb, ha bizonytalan, vagy az érzékelő szokatlan RF-viselkedésű.",
          "doorContact": "Ajtó-/érintkezőérzékelőknél a párosítás során hajtson végre 3 teljes nyitási/zárási ciklust. Várjon 2–3 másodpercet az egyes mozdulatok között, hogy a RUBISE tisztán el tudja választani az állapotokat.\n\nPélda:\nNyit -> várj 2-3 mp -> Zár -> várj 2-3 mp -> Nyit -> várj 2-3 mp -> Zár -> várj 2-3 mp -> Nyit -> várj 2-3 mp -> Zár\n\nNe párosítson ajtóérzékelőt egyetlen mozdulattal. A RUBISE-nak mindkét állapotra szüksége van, hogy biztonságosan ajtó-/érintkezőérzékelőként használhassa.",
          "pirMotion": "A párosítás során többször váltsa ki a mozgásérzékelőt. Ha az érzékelőnek van várakozási ideje, a kiváltások között várjon néhány másodpercet.",
          "remoteOther": "Használja távirányítókhoz, gombokhoz, ajtócsengőkhöz, pánikgombokhoz vagy olyan RF-eszközökhöz, amelyek nem tartós nyitott/zárt állapotot jelentenek."
        },
        "lastNeedsReview": "A legutóbbi párosítás áttekintést igényel: {{reason}}",
        "confirm": {
          "title": "Új RF érzékelő található",
          "detectedType": "Észlelt típus",
          "expectedProfile": "Várt profil",
          "triggerCapableCodes": "Eseményindításra képes kódok",
          "nonTriggeringCodes": "Csak társított / nem kiváltó kódok",
          "stateMapping": "Nyitott/zárt állapot leképezése",
          "warnings": "Figyelmeztetések"
        },
        "review": {
          "title": "A párosítás áttekintést igényel"
        },
        "validation": {
          "autoMode": "Az automatikus mód megtartotta a meglévő párosítási viselkedést.",
          "guidedConfirmRequired": "Mentés előtt tekintse át az észlelt RF érzékelőt.",
          "doorTwoStateConfirmed": "Az ajtó-/érintkezőpárosítás mindkét állapothoz megbízható bizonyítékot talált.",
          "pirStatelessTriggerConfirmed": "A mozgásszerű párosítás megbízható eseményindító-bizonyítékot talált.",
          "remoteStatelessTriggerConfirmed": "A távirányító-/gombpárosítás megbízható eseményindító-bizonyítékot talált.",
          "doorMissingSecondState": "Az ajtópárosítás hiányos. A RUBISE csak egy megbízható ajtóállapotot észlelt, ezért nem mentette megbízható ajtó-/érintkezőérzékelőként.",
          "doorSemanticMappingAmbiguous": "Az ajtóállapot-leképezés kétértelmű. Erősítse meg a nyitott/zárt oldalakat, mielőtt megbízható ajtó-/érintkezőérzékelőként kezelné.",
          "doorSecondSideOnlyAnomaly": "A második ajtóoldal csak rendellenességként vagy nem kiváltó bizonyítékként jelent meg.",
          "doorNoTriggerAnchor": "Az ajtópárosítás nem talált eseményindításra képes horgonykódot.",
          "pirLooksTwoState": "Ez inkább ajtó-/érintkezőérzékelőnek tűnik, mint PIR mozgásérzékelőnek.",
          "pirNoReliableTrigger": "A PIR-párosítás nem talált megbízható eseményindító-kódot.",
          "remoteLooksTwoState": "Ez inkább ajtó-/érintkezőérzékelőnek tűnik, mint távirányító-/gombeszköznek.",
          "ownerConflict": "A párosítás olyan kódokat talált, amelyek egy másik érzékelő tulajdonának tűnnek.",
          "duplicateSensor": "A párosítás egy meglévő érzékelővel egyezett.",
          "notEnoughEvidence": "A párosítás nem gyűjtött elég megbízható RF-bizonyítékot."
        },
        "actions": {
          "tryAgain": "Párosítás újrapróbálása",
          "saveAsUnknown": "Mentés ismeretlen / állapot nélküli érzékelőként",
          "saveForReview": "Mentés csak áttekintésre",
          "confirmSave": "Mentés megerősítése",
          "saveAsPirAnyway": "Mentés mégis PIR-ként",
          "saveAsRemoteAnyway": "Mentés mégis távirányítóként/gombként"
        },
        "lastPendingConfirmation": "A legutóbbi párosítás megerősítésre kész: {{reason}}",
        "sharedCodesWarning": "Más érzékelő is használja: {{codes}}. Ezek a kódok soha nem váltják ki ezt az érzékelőt.",
        "openSettings": "RF-beállítások megnyitása",
        "signalsHeard": "Hallott jelek: {{count}}",
        "failure": {
          "noSignal": "A RUBISE nem hallott jelet. Ellenőrizze, hogy az RF-modul online van-e, vigye közelebb az érzékelőt, és próbálja újra.",
          "tooFew": "A RUBISE nem hallott elég tiszta jelet. Aktiválja az érzékelőt 3-4 alkalommal, néhány másodperces szünettel, és próbálja újra."
        },
        "doorNow": {
          "question": "Az ajtó most nyitva vagy zárva van?",
          "help": "Így a RUBISE tudja, melyik jel jelent nyitást, és az ajtó becsukása sosem tűnik majd nyitásnak.",
          "notSure": "Nem biztos",
          "savedOpen": "Mentve: az ajtó nyitva van.",
          "savedClosed": "Mentve: az ajtó zárva van."
        }
      },
      "actions": {
        "startPairing": "Párosítás indítása",
        "openSensors": "Érzékelők megnyitása",
        "openImportExport": "Importálás / exportálás megnyitása",
        "openDiagnostics": "Diagnosztika megnyitása",
        "openLiveView": "Élő nézet megnyitása",
        "openSystemSettings": "RF Bridge beállításainak megnyitása",
        "openDiagnosticsFiltered": "Diagnosztika megnyitása",
        "openSensorsFiltered": "Érzékelők megnyitása",
        "openSensor": "Érzékelő megnyitása",
        "dismissAllAnomalies": "Minden rendellenesség elvetése",
        "openSettings": "Beállítások megnyitása"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "RF Bridge binary sensorok közzététele",
          "description": "Home Assistant binary_sensor entitásokat hoz létre az integrált RF Bridge érzékelőkhöz. Kapcsolja ki, ha csak azt szeretné, hogy a RUBISE belsőleg kezelje az RF érzékelőket.",
          "warningDuplicateAvoidance": "Az RF Bridge érzékelők mindkét esetben az RF Bridge lapon kezelhetők. A közzététel kikapcsolásával elkerülheti a duplikált Home Assistant binary_sensor sorokat."
        },
        "title": "RF Bridge beállításai",
        "status": {
          "title": "Futásidő állapota",
          "description": "Csak olvasható állapot az integrált futásidőről, a Külső kompatibilitási események kibocsátásáról, a párosított érzékelőkről és a megőrzött csomókról."
        },
        "pairing": {
          "title": "Párosítás és megőrzés",
          "description": "A tanulási ablak, a késői csomó biztonsági időszaka és a diagnosztikai csomókapacitás finomhangolása."
        },
        "runtime": {
          "title": "Futásidő és külső integrációk",
          "description": "Az integrált bemenet, a Külső kompatibilitási események kibocsátása és az opcionális Home Assistant entitások vezérlése."
        },
        "description": "Az integrált RF-bemenet, a Külső kompatibilitási események kibocsátása, a párosítási ablakok és a megőrzött diagnosztikai kapacitás beállítása."
      },
      "disabled": {
        "title": "Az RF Bridge le van tiltva",
        "description": "A mentett RF érzékelők és a diagnosztika elérhetők maradnak. A párosításhoz és az élő betöltéshez engedélyezni kell az integrált RF Bridge futásidőt."
      },
      "codeKinds": {
        "batteryLow": "Alacsony akkumulátorszint",
        "tamper": "Szabotázs",
        "supervision": "Felügyelet",
        "status": "Állapotkód",
        "unknownSecondary": "Ismeretlen másodlagos kód",
        "other": "Egyéb kód",
        "associated": "Társított kód",
        "trigger": "Eseményindító kód",
        "unknownCompanion": "Ismeretlen kísérőkód",
        "possibleCompanion": "Lehetséges kísérőkód",
        "possibleStatusCompanion": "Lehetséges állapot- / kísérőkód",
        "possibleBatteryStatusCompanion": "Lehetséges akkumulátor-/állapotkísérő",
        "possibleTamperStatusCompanion": "Lehetséges szabotázs-/állapotkísérő"
      },
      "help": {
        "actions": {
          "openPairing": "Párosítás megnyitása",
          "openSensors": "Érzékelők megnyitása",
          "openDiagnostics": "Diagnosztika megnyitása",
          "openSystem": "Rendszerbeállítások megnyitása",
          "openImportExport": "Importálás / exportálás megnyitása"
        },
        "registry": {
          "services": "RF Bridge szolgáltatások",
          "sensorTypes": "Kezelt RF érzékelőtípusok",
          "warningCategories": "Diagnosztikai figyelmeztetési kategóriák",
          "compatibilityEvents": "Opcionális kompatibilitási események",
          "anomalyActions": "Elérhető rendellenesség-áttekintési műveletek",
          "pairingProfiles": "Ez a verzió által támogatott párosítási profilok"
        },
        "sections": {
          "setup": {
            "title": "Kezdeti beállítás",
            "points": {
              "1": "Csatlakoztassa és ellenőrizze a vevőt vagy az ESPHome hidat a Home Assistantban.",
              "2": "Engedélyezze az Integrált RF Bridge-et a Rendszerbeállításokban.",
              "3": "Döntse el, hogy az önálló kompatibilitási eseményeket fel kell-e dolgozni a migráció során.",
              "4": "Kerülje az ismétlődő irányadó csatornák futtatását, amelyek ugyanazt a keretet kétszer töltik be.",
              "5": "A párosítás megkezdése előtt nyissa meg a Diagnosztikát, és ellenőrizze, hogy a megfigyelések megérkeznek."
            },
            "summary": "Engedélyezzen egy irányadó futásidőt, és ellenőrizze a tiszta RF-vételt.",
            "intro": "Kezdje a hardveres vétellel, majd engedélyezze az integrált kezelőt, és csak ezután párosítson riasztóérzékelőket."
          },
          "pairing": {
            "title": "Párosítási útmutató",
            "points": {
              "1": "Ajtóérintkező: kezdje zárt állapotban, indítsa el az Ajtóérintkező párosítását, majd nyissa ki és csukja be többször.",
              "2": "PIR: hagyja megnyugodni, indítsa el a PIR mozgás párosítását, majd hozzon létre több, egymástól elkülönülő mozgásaktiválást.",
              "3": "Távirányító: indítsa el a Távirányító / Egyéb párosítását, és csak a kívánt gombot nyomja meg ismételten.",
              "4": "A megerősítés előtt tekintse át az elsődleges eseményindító-kódokat és a másodlagos/állapotbizonyítékot.",
              "5": "A duplikált aláírást elutasítja, mert egy RF-azonosság nem tartozhat biztonságosan két rekordhoz.",
              "6": "Ha a rögzítés zajos vagy kétértelmű, szakítsa meg és ismételje meg, ne erőltessen hozzárendelést."
            },
            "summary": "Rögzítsen tudatos, ismételt fizikai műveleteket egy korlátozott párosítási ablakon belül.",
            "intro": "Egyszerre egy eszközt párosítson, csendes RF-környezetben, és a megfelelő profilt használja."
          },
          "troubleshooting": {
            "title": "Hibaelhárítás",
            "summary": "Keresse meg a hibákat sorban a továbbítás, a tulajdonlás, a tanulás és a szabályzat ellenőrzésével.",
            "points": {
              "1": "Nincs tevékenység: ellenőrizze a vevő tápellátását, naplóit, frekvenciáját, protokolltámogatását, antennáját és a betöltési konfigurációt.",
              "2": "A párosítás nem talál semmit: menjen közelebb, növelje a tudatos ismétléseket, és csökkentse a közeli RF-forgalmat.",
              "3": "Duplikátum elutasítva: keresse meg a meglévő tulajdonost ahelyett, hogy második rekordot hozna létre.",
              "4": "Felismerve, de nincs riasztás: ellenőrizze az eseményindítási jogkört, az érzékelő engedélyezett állapotát, a zónát, a módot és az aktuális riasztási állapotot.",
              "5": "Téves nyitott/zárt állapot: ismételje meg a tiszta irányjelző tesztelést, és tekintse át a leképezési bizonyítékot.",
              "6": "Túl sok rendellenesség: kódok kézi minősítése előtt ellenőrizze a vevő zaját és a hardver elhelyezését."
            },
            "intro": "Kezdje a vevőnél, és haladjon végig a csatornán ahelyett, hogy egyszerre több beállítást módosítana."
          },
          "esphome": {
            "title": "ESPHome kapcsolat",
            "points": {
              "1": "Használja a dokumentált RUBISE RF betöltési szolgáltatást vagy a támogatott eseményhidat.",
              "2": "A titkokat az ESPHome/Home Assistant konfigurációjában tartsa, soha ne az RF-diagnosztikában vagy exportokban.",
              "3": "Flashelés előtt ellenőrizze a generált ESPHome YAML-t, és a riasztási zónák engedélyezése előtt tesztelje a vételt."
            },
            "summary": "Az ESPHome szállíthat RF-megfigyeléseket; a RUBISE marad a felismerési hatóság.",
            "intro": "Egy ESPHome vevő elérhetővé teheti a rögzített adatokat a Home Assistant és a RUBISE számára anélkül, hogy riasztási döntéseket birtokolna."
          },
          "what": {
            "title": "Mit csinál az RF Bridge",
            "summary": "Gyakori 433 MHz-es érzékelőket csatlakoztat a RUBISE kezelt riasztási csatornájához.",
            "points": {
              "1": "Használja kompatibilis ajtóérintkezőkhöz, PIR mozgásérzékelőkhöz, távirányítókhoz és hasonló egyirányú RF-eszközökhöz.",
              "2": "Az RF gyakran hitelesítés nélküli és egyirányú. Riasztóbemenetként kezelje, ne személyazonosság bizonyítékaként.",
              "3": "Az RF Bridge nem helyettesíti a felhasználókat, zónákat, módokat, az Érzékelőkezelőt vagy a riasztási állapotgépet."
            },
            "intro": "Az integrált RF Bridge rádiós megfigyeléseket fogad, csomókba csoportosítja őket, felismeri a párosított eszközöket, és normalizált érzékelőtevékenységet bocsát ki."
          },
          "sensorManagement": {
            "title": "RF érzékelők kezelése",
            "points": {
              "1": "A párosított RF érzékelőrekord a felismerési és tanulási metaadatokat tárolja.",
              "2": "Az Érzékelőkezelő rekordja szabályozza a nevet, a típust, az engedélyezett állapotot, a zónát és a riasztási viselkedést.",
              "3": "Az opcionális Home Assistant binary_sensor kényelmi vetület, nem az RF igazságforrása.",
              "4": "Az egyik réteg törlése vagy letiltása nem jelenti, hogy az összes többi réteg is eltávolításra került."
            },
            "summary": "Ismerje a különbséget a párosított RF-rekordok, a kezelt érzékelők és a HA-entitások között.",
            "intro": "Az RF Bridge nyilvántartása birtokolja a rádiós azonosságot; az Érzékelőkezelő birtokolja a riasztás felé néző konfigurációt."
          },
          "edgeCases": {
            "title": "Fontos szélső esetek",
            "points": {
              "1": "Egyetlen fizikai művelet gyakran sok duplikált keretet hoz létre; a csomók elfojtása várt.",
              "2": "Az akkumulátor- vagy felügyeleti keretek felhasználói művelet nélkül is érkezhetnek.",
              "3": "Egy elveszett zárási keret a következő megfigyelésig elavultan hagyhatja a vetített érintkezőállapotot.",
              "4": "Két, egymást átfedő azonosítójú eszközhöz nem szabad ütköző tulajdonlást rendelni.",
              "5": "A zavarás, az újrajátszás, az interferencia vagy a lemerült elem megakadályozhatja a megbízható vételt."
            },
            "intro": "Az egyszerű RF-eszközöknek valódi korlátaik vannak, amelyeket a konfiguráció nem tud teljesen megszüntetni.",
            "summary": "Számoljon duplikált keretekkel, akkumulátor-üzenetekkel, interferenciával és az egyirányú állapot bizonytalanságával."
          },
          "security": {
            "title": "Biztonság és adatvédelem",
            "points": {
              "1": "Ne használjon RF-távirányítót vagy érzékelőt az érzékeny hatástalanítási engedélyezés egyetlen azonosítási tényezőjeként.",
              "2": "Használjon PIN-t, címkét vagy más kezelt hitelesítőt a RUBISE szokásos engedélyezési csatornáján keresztül.",
              "3": "Soha ne tegyen közzé nyers RF-kódokat, hitelesítőket, PIN-eket vagy háztartási aláírásokat képernyőképeken vagy nyilvános naplókban.",
              "4": "Korlátozza a kompatibilitási események közzétételét, és védje a Home Assistant, MQTT, ESPHome és hálózati hozzáférést.",
              "5": "Tartson tesztelt biztonsági mentést, és új leképezések megbízása előtt tekintse át a szokatlan RF-tevékenységet."
            },
            "intro": "A legtöbb olcsó 433 MHz-es érzékelő nem nyújt erős hitelesítést vagy bizalmasságot.",
            "summary": "Kezelje az RF-et megfigyelhető, újrajátszható bemenetként, és tartsa az érzékeny bizonyítékot távol a rutin felülettől."
          },
          "frequency": {
            "title": "433 MHz-es kompatibilitás",
            "summary": "A frekvencia önmagában nem garantálja a protokollkompatibilitást.",
            "points": {
              "1": "Hardver vásárlása előtt győződjön meg az eszköz frekvenciájáról és a helyi rádiószabályozásról.",
              "2": "A titkosított, gördülőkódos, kétirányú vagy zárt rendszerű termékek nem biztos, hogy megtanulhatók.",
              "3": "A hatótávolság az antennáktól, falaktól, interferenciától, elemektől és a vevő elhelyezésétől függ."
            },
            "intro": "A vevőnek támogatnia kell a fizikai érzékelő által előállított modulációt és protokollt."
          },
          "zonesModes": {
            "title": "Zónák és élesített módok",
            "points": {
              "1": "A párosítás után rendelje a kezelt érzékelőt a kívánt zónához.",
              "2": "Tudatosan foglalja bele vagy zárja ki azt a zónát minden élesített módban.",
              "3": "Az élő tevékenység és egy ellenőrzött élesítési teszt segítségével ellenőrizze a teljes útvonalat."
            },
            "summary": "A felismerés az első; az aktuális riasztási szabályzat dönt a következményről.",
            "intro": "Egy érvényes RF-aktiválást a zóna- és módkonfiguráció szándékosan blokkolhat."
          },
          "architecture": {
            "title": "Hogyan jutnak el az adatok a RUBISE-hoz",
            "intro": "A RUBISE elválasztja a rádiós átvitelt a felismeréstől és a riasztási jogosultságtól.",
            "points": {
              "1": "A vevő rögzít egy keretet, és egy megbízható integráció továbbít egy normalizált megfigyelést.",
              "2": "Az RF Bridge az ismétlődő kereteket csomókba csoportosítja, és egy tulajdonolt párosított érzékelőhöz rendeli.",
              "3": "A felismert esemény az Érzékelőkezelőbe kerül, ahol a zóna- és módszabályzat érvényesül.",
              "4": "A nyers RF-keretek nem hívhatnak meg közvetlenül riasztási átmeneteket, és nem kerülhetik meg a kezelt érzékelőcsatornát."
            },
            "summary": "Vevő az ESPHome-hoz vagy integrációhoz, majd felismerés, Érzékelőkezelő és riasztási logika."
          },
          "testing": {
            "title": "Biztonságos tesztelési ellenőrzőlista",
            "points": {
              "1": "Tartsa hatástalanítva a riasztót, és győződjön meg róla, hogy a vevő látja a fizikai eszközt.",
              "2": "Párosítson egy eszközt, és ellenőrizze a nevét, típusát és az aláírás tulajdonlását.",
              "3": "Az élő tevékenységgel tesztelje az egyes kívánt állapotokat vagy mozgásaktiválásokat.",
              "4": "Győződjön meg róla, hogy a kísérő/állapotforgalom nincs eseményindításra képesként megjelölve.",
              "5": "Rendelje hozzá a megfelelő zónát, és ellenőrizze, hogy a kívánt élesített módban szerepel.",
              "6": "Hajtson végre ellenőrzött élesítési tesztet, kéznél tartva egy jogosult hatástalanítási módszert."
            },
            "intro": "Egyetlen sikeres rádiós rögzítés önmagában nem végpontok közötti riasztási teszt.",
            "summary": "Ellenőrizze a vételt, a felismerést, a szabályzatot és a riasztási viselkedést rétegenként."
          },
          "diagnostics": {
            "title": "Diagnosztika és figyelmeztetések",
            "points": {
              "1": "A „Nyitva/zárva még nem ismert” és az eseményindító-horgony hiánya hiányos tanulást jelez.",
              "2": "A mód által blokkolva azt jelenti, hogy a felismerés sikerült, de a riasztási szabályzat megakadályozta az eseményindítást.",
              "3": "Az elfojtott általában duplikált csomót vagy nem kiváltó kísérőforgalmat jelez.",
              "4": "Az áttekintést igénylő, a rendellenesség és a kódbizonyíték tudatos emberi értelmezést igényel.",
              "5": "Töltse le a diagnosztikát támogatáshoz, de a fájlt kezelje érzékeny háztartási metaadatként."
            },
            "summary": "Olvassa a bizonyítékokat, az elfojtást és a szabályzati blokkolókat anélkül, hogy a háztartás nyers jeleit felfedné.",
            "intro": "A diagnosztika elmagyarázza a felismerés minőségét, és hogy egy megfigyelésből miért lett vagy miért nem lett aktiválás."
          },
          "sensorBehavior": {
            "title": "Érzékelőviselkedés és tanulás",
            "points": {
              "1": "Az elsődleges kódok a tudatos párosítás során megtanult aktiválási bizonyítékot azonosítják.",
              "2": "A másodlagos kódok akkumulátort, szabotázst, felügyeletet, állapotot vagy ismeretlen kísérő forgalmat jelenthetnek.",
              "3": "A tanulás tiszta, ismételt, valós megfigyelésekkel javul.",
              "4": "A tanulást csak akkor állítsa vissza, ha a bizonyíték elavult, vagy tudatos hardvermódosítás ezt megköveteli."
            },
            "summary": "Az ismételt megfigyelések elválasztják az eseményindító-bizonyítékot az akkumulátor-, szabotázs- és felügyeleti forgalomtól.",
            "intro": "Sok RF érzékelő több kapcsolódó kódot is sugároz; nem minden tulajdonolt kódnak kell aktiválnia a riasztót."
          },
          "doorMapping": {
            "title": "Az ajtó nyitott és zárt leképezése",
            "summary": "Az ajtóállapothoz megbízható irányjelző bizonyíték kell.",
            "points": {
              "1": "Párosítás közben használjon tudatos nyitási és zárási ciklusokat, és kerülje más RF-eszközök mozgatását.",
              "2": "A „Nyitva/zárva még nem ismert” azt jelenti, hogy a RUBISE felismeri az érzékelőt, de nem tudja, melyik jel jelent nyitást.",
              "3": "Ne kényszerítsen állapotleképezést kézzel egyetlen megfigyelésből.",
              "4": "Az élő tevékenységben tesztelje mindkét átmenetet, mielőtt a nyitott/zárt előzményekre támaszkodna."
            },
            "intro": "Egy párosított érintkező felismerhető, mielőtt a RUBISE biztosan tudná, melyik megfigyelés jelent nyitottat vagy zártat."
          },
          "importExport": {
            "title": "Importálás, exportálás és helyreállítás",
            "summary": "A módosítások alkalmazása előtt ellenőrizze a nyilvántartás módosításait.",
            "points": {
              "1": "Jelentős RF-nyilvántartás-karbantartás előtt exportáljon.",
              "2": "Ellenőrizzen egy importot, és tekintse át a biztonságos, duplikált és ütköző aláírásokat.",
              "3": "A biztonságos hozzáadás a konzervatív alapértelmezés; az ütközések felülírása és a teljes felülírás tudatos áttekintést igényel.",
              "4": "Az importok nem helyettesítik a visszaállítás utáni ellenőrzött fizikai tesztet."
            },
            "intro": "Az exportok megőrzik a párosított érzékelők konfigurációját migrációhoz és helyreállításhoz; az importok ütközhetnek a jelenlegi tulajdonlással."
          },
          "binarySensors": {
            "title": "Opcionális Home Assistant binary sensorok",
            "points": {
              "1": "Ezek az entitások a kezelt RF állapotot tükrözik, és opcionálisak.",
              "2": "Kikapcsolásuk nem tiltja le a RUBISE belső RF-felismerését.",
              "3": "Ne táplálja vissza a vetített entitást a RUBISE-ba duplikált riasztási forrásként."
            },
            "intro": "A RUBISE Home Assistant binary_sensor entitásokat hozhat létre az integrált RF érzékelőkhöz.",
            "summary": "A felismert állapotokat teszi elérhetővé irányítópultokhoz és automatizálásokhoz, második riasztási útvonal létrehozása nélkül."
          },
          "triggerAuthority": {
            "title": "Tulajdonlás és eseményindítási jogkör",
            "points": {
              "1": "A párosítás bizonyítja, hogy a kódok egy RF érzékelőrekordhoz tartoznak.",
              "2": "Az eseményindításra képes kódok szűkebb részhalmazt alkotnak, amelyet aktiválási bizonyíték támaszt alá.",
              "3": "A nem kiváltó kísérőkódok frissíthetik a diagnosztikát aktiválás kibocsátása nélkül.",
              "4": "Az érzékelő engedélyezett állapota, a zóna belefoglalása, az élesítési mód, a kihagyások és a riasztási állapot továbbra is érvényesek."
            },
            "summary": "A felismert kód nem kap automatikusan engedélyt a riasztás kiváltására.",
            "intro": "A társítás nem ad eseményindítási jogkört. A RUBISE kifejezett, megtanult eseményindító-bizonyítékot és a szokásos riasztási szabályzatot követeli meg."
          },
          "compatibility": {
            "title": "Külső kompatibilitási események",
            "summary": "Az ellenőrzött integrált RF-tevékenységet teszi közzé automatizálásokhoz és más integrációkhoz.",
            "points": {
              "1": "A kibocsátást csak akkor engedélyezze, ha egy megbízható automatizálásnak vagy integrációnak szüksége van a nyilvános eseményszerződésre.",
              "2": "Az eseménynevek állandóak maradnak: rf_bridge_burst, rf_bridge_frame, sensor, battery és a párosítási eredmények.",
              "3": "Minden kibocsátott esemény integrált eredetű jelölőket és normalizált mezőket tartalmaz.",
              "4": "Az RF-értékeket és az érzékelőazonosítókat kezelje privát háztartási telemetriaként."
            },
            "intro": "A Külső kompatibilitási események opcionális, csak kimeneti események. A RUBISE soha nem kezeli a külsőleg kiváltott rf_bridge_* eseményeket RF-bemenetként."
          },
          "advanced": {
            "title": "Haladó mód és szolgáltatás-referencia",
            "points": {
              "1": "Használjon szolgáltatásokat ellenőrzött betöltéshez, párosításhoz, exportáláshoz/importáláshoz, indulási bejelentéshez és tanulás-visszaállításhoz.",
              "2": "A szolgáltatáshívások továbbra is ellenőrzik az adatcsomagokat, és átmennek az RF Bridge kezelőn.",
              "3": "Ne szerkessze kézzel az aláírásokat, hacsak nem rögzítette és ellenőrizte a fizikai viselkedést."
            },
            "summary": "Alacsony szintű eszközöket csak akkor használjon, ha a szokásos irányított munkafolyamat nem elegendő.",
            "intro": "A haladó mód felfedi a bizonyítékokat és a karbantartási vezérlőket; nem lazítja a riasztás biztonsági szabályait."
          },
          "anomalies": {
            "points": {
              "1": "Csak jól értett szabotázs-, felügyeleti vagy állapotbizonyítékot társítson.",
              "2": "Az elvetés elrejti az áttekintett rendellenességet; nem teszi a kódot eseményindításra képessé.",
              "3": "Szüntesse meg a kód társítását, ha későbbi bizonyíték azt mutatja, hogy nem tartozik az érzékelőhöz.",
              "4": "Bármely modellmódosítás után ismételje meg az ellenőrzött tesztelést."
            },
            "intro": "A rendellenességek olyan megfigyelések, amelyek még nem illeszkednek magabiztosan a megtanult modellhez.",
            "summary": "Minősítse vagy vesse el a bizonyítékot anélkül, hogy véletlenül riasztási eseményindítóvá léptetné elő.",
            "title": "Rendellenességek áttekintése"
          }
        },
        "backToOverview": "Vissza az áttekintéshez",
        "context": {
          "what": {
            "title": "Új az RF Bridge?",
            "description": "Párosítás előtt tekintse át az architektúrát, a kezdeti beállítást és a biztonsági határokat."
          },
          "openGuide": "Kapcsolódó útmutató megnyitása",
          "diagnostics": {
            "title": "Figyelmeztetések biztonságos műveletekké alakítása",
            "description": "Használja a bizonyítékokat és a rendellenességek áttekintését anélkül, hogy bizonytalan RF-kódokat léptetne elő."
          },
          "pairing": {
            "title": "Párosítás tudatos tesztsorozattal",
            "description": "Tekintse meg az érzékelőspecifikus párosítási lépéseket, az elvárt rögzítéseket és a duplikátumok kezelését."
          },
          "sensorManagement": {
            "title": "A tulajdonlás és az eseményindítási jogkör megértése",
            "description": "Ismerje meg, miben különböznek a párosított rekordok, a kezelt érzékelők, a zónák, a módok és az opcionális HA-entitások."
          },
          "importExport": {
            "title": "Biztonsági mentés veszélyes ütközések importálása nélkül",
            "description": "Tekintse át az ellenőrzést, az egyesítési stratégiákat, és hogy mit tartalmaz egy RF-export."
          },
          "settings": {
            "title": "Az integrált futásidő beállítása",
            "description": "Ebben a külön beállítási nézetben engedélyezheti az RF-feldolgozást, a kompatibilitási eseményeket, a Home Assistant entitásokat és a párosítási megőrzést."
          }
        },
        "safetyTitle": "Biztonsági határ",
        "snapshot": {
          "paired": "Párosított RF érzékelők",
          "binarySensors": "HA binary sensorok",
          "runtime": "Integrált futásidő",
          "compatEvents": "Régi eseménykibocsátás",
          "bursts": "Tárolt diagnosztikai csomók",
          "externalEvents": "Önálló eseménykompatibilitás"
        },
        "jumpLabel": "Ugrás az RF Bridge súgó szakaszához",
        "title": "RF Bridge beállítási és biztonsági útmutató",
        "snapshotTitle": "Jelenlegi telepítési pillanatkép",
        "snapshotUnavailable": "Az élő RF Bridge pillanatkép nem elérhető",
        "loadFailed": "A Súgó nézetet nem sikerült betölteni.",
        "snapshotUnavailableHelp": "Az útmutató továbbra is elérhető. A futásidejű metaadatokat nem sikerült betölteni, és az RF működése nem változott.",
        "snapshotDescription": "Adatvédelmi szempontból biztonságos számok és kapcsolók az aktuális RF Bridge nyilvántartásból. A nyers RF-kódok itt soha nem jelennek meg.",
        "failureIsolation": "Az RF Bridge párosítását, felismerését és riasztási működését ez nem érinti. Próbálja újra az útmutatót, vagy használja tovább a többi lapot.",
        "description": "Ismerje meg, hogyan jutnak el a 433 MHz-es eszközök a RUBISE-hoz, hogyan párosítson érzékelőket biztonságosan, hogyan értelmezze a diagnosztikát, és hogyan tesztelhet a riasztóvédelem gyengítése nélkül.",
        "safetySummary": "A nyers RF-keretek nem kerülhetik meg az RF Bridge párosítási és felismerési kezelőjét. A párosítás a tulajdonost azonosítja; a szokásos Érzékelőkezelő, zóna, mód és riasztási ellenőrzések továbbra is eldöntik, hogy egy esemény kiválthat-e riasztást.",
        "loading": "Az RF Bridge útmutató betöltése...",
        "eventsOutputOnly": "Ezek az események csak kimenők. A RUBISE nem reagál más rendszerek által kibocsátott rf_bridge_* eseményekre.",
        "eventField": "Mező",
        "eventFieldType": "Típus",
        "eventFieldRequired": "Kötelező"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Ezen RF-kódok egyike már egy másik érzékelőhöz tartozik, ezért nem lett mentve. Nyissa meg azt az érzékelőt, vagy párosítson újra."
      }
    },
    "esphome": {
      "title": "ESPHome-kezelő",
      "yamlBuilder": "YAML-készítő",
      "devices": "Kezelt eszközök",
      "managedDevices": "Kezelt ESPHome-eszközök",
      "discoveryResults": "Felderítési eredmények",
      "relay": "Relé",
      "stateChecker": "Állapotellenőrző",
      "alarmPanel": "Riasztópanel",
      "manager": {
        "intro": "Adjon hozzá már a Home Assistanthoz csatlakoztatott ESPHome-eszközöket, rendelje hozzájuk a RUBISE Home Alarm szerepkört, és vizsgálja meg a számukra generált szerepkörspecifikus szolgáltatásokat.",
        "discoveryHint": "A felderítés opt-in. Az észlelt eszközöket addig nem kezeli, amíg nem adja hozzá őket.",
        "discovering": "Felderítés...",
        "discover": "ESPHome felderítése",
        "reloadBridge": "Híd újratöltése",
        "addManually": "Hozzáadás kézzel",
        "noManagedDevices": "Még nincs kezelt ESPHome-eszköz. Használja a felderítést, vagy adjon hozzá eszközt kézzel.",
        "discoveryIntro": "Az ESPHome-eszközöket a Home Assistant eszköz-/entitásnyilvántartásaiból észleli. A szerepkör-következtetés óvatos; mentés előtt tekintse át vagy bírálja felül a szerepkört.",
        "noDiscoveryResults": "Nem található ESPHome-eszköz. Továbbra is hozzáadhat eszközt kézzel az ESPHome csomópont-/szolgáltatás-előtagjával.",
        "availableEntities": "Elérhető entitások",
        "alreadyManaged": "Már kezelt",
        "addDevice": "Kezelt ESPHome-eszköz hozzáadása",
        "editDevice": "Kezelt ESPHome-eszköz szerkesztése",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnosztika",
            "refresh": "Állapot frissítése",
            "openBuilder": "Firmware-készítő megnyitása",
            "openStage2": "2. szakasz firmware megnyitása",
            "reviewUnprotected": "Védetlen mód áttekintése"
          },
          "permission": {
            "enabled": "Engedélyezve",
            "disabled": "Letiltva",
            "unknown": "Nincs ellenőrizve"
          },
          "registration": {
            "ready": "Regisztrálva",
            "unknown": "Nincs ellenőrizve",
            "pending": "Regisztráció függőben"
          },
          "labels": {
            "readinessReason": "Készenlét",
            "actionRegistration": "Szükséges műveletek",
            "haPermission": "HA műveleti engedély",
            "lastManifest": "Utolsó firmware-jegyzék"
          },
          "stage": "{{stage}}. szakasz",
          "grow": {
            "ready": "Inicializálva",
            "unknown": "Nincs ellenőrizve",
            "failed": "Az inicializálás sikertelen"
          },
          "methods": {
            "unknown": "Nincs jelentve",
            "enhanced_github": "Fokozott GitHub",
            "native_two_flash": "Natív kétflash",
            "unprotected_native": "Védetlen natív",
            "enhanced_local_copy": "Fokozott helyi másolat"
          },
          "notObserved": "Nem észlelt",
          "readiness": {
            "unknown": "A készenlét ismeretlen"
          },
          "refreshing": "Ujjlenyomat-állapot frissítése…",
          "statusRefreshed": "Az ujjlenyomat-készenlét frissítve.",
          "title": "Ujjlenyomat-biztonság és készenlét",
          "openingBuilder": "A kapcsolt firmware-meghatározás megnyitása…",
          "statusRefreshFailed": "Az ujjlenyomat-készenlétet nem sikerült frissíteni.",
          "builderUnavailable": "Ehhez az olvasóhoz nincs kapcsolva pontos YAML-készítő meghatározás.",
          "help": "Az ESPHome-kezelő birtokolja a firmware-t és a fizikai modul biztonságát. A Hitelesítők kezelése birtokolja a felhasználói kötéseket és a regisztrációt."
        },
        "modern": {
          "notLinked": "Nincs kapcsolva",
          "relayTransport": {
            "healthy": "Egészséges",
            "disconnected": "Szétkapcsolva",
            "unknown": "Nincs észlelt próba",
            "transport_unconfirmed": "Az átvitel nincs megerősítve",
            "application_error": "A Home Alarm útvonal nem érhető el"
          },
          "groups": {
            "credential_reader": "Hitelesítőolvasók",
            "relay": "Relék",
            "alarm_panel": "Riasztópanelek",
            "other": "Egyéb eszközök",
            "state_checker": "Állapotellenőrzők"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Nem elérhető",
            "waiting": "Várakozik"
          },
          "actions": {
            "details": "Részletek",
            "copy": "Másolás",
            "testReader": "Olvasó tesztelése",
            "more": "További műveletek",
            "toggle": "{{name}} engedélyezése vagy letiltása"
          },
          "sections": {
            "removed": "Eltávolított eszközök",
            "suppressed": "Elfojtott felderítések"
          },
          "discovery": {
            "reachable": "Elérhető",
            "unknownRole": "Ismeretlen szerepkör",
            "prefixConflict": "Előtag-ütközés",
            "noLiveEntities": "Nincsenek élő entitások",
            "addressConflict": "HA-cím ütközése",
            "resolveFirst": "Először a HA-ban oldja fel",
            "cleanupCandidate": "HA-tisztítási jelölt",
            "identityChanged": "A csomópont azonossága megváltozott",
            "conflictHelp": "A RUBISE nem köti újra automatikusan. Először oldja fel az ütköző ESPHome-bejegyzést a Home Assistantban."
          },
          "drawer": {
            "overview": "Áttekintés",
            "diagnostics": "Diagnosztika",
            "entities": "Entitások",
            "services": "Szolgáltatások",
            "navigation": "Eszközrészletek"
          },
          "labels": {
            "role": "Szerepkör",
            "state": "Állapot",
            "origin": "Eredet",
            "availability": "Elérhetőség",
            "entities": "Entitások",
            "services": "Szolgáltatások",
            "node": "ESPHome csomópont",
            "lastEvent": "Utolsó esemény",
            "lastProbe": "Utolsó próba",
            "haDevice": "Home Assistant eszköz",
            "capabilities": "Képességek",
            "profile": "Szerepkörprofil",
            "probeResult": "Próba eredménye",
            "readerChannel": "Olvasócsatorna",
            "relayTransport": "Relé átvitele",
            "credentialClass": "Hitelesítőosztály",
            "inputs": "Hitelesítőbemenetek",
            "lastActivity": "Utolsó biztonságos tevékenység",
            "lastProbeSuccess": "Utolsó sikeres próba",
            "bootAnnouncement": "Indulási bejelentés",
            "transport": "Native API átvitel",
            "synchronization": "Állapot-szinkronizálás",
            "pendingReboot": "Függő újraindítás oka",
            "recoveryLevel": "Helyreállítási visszalépési szint"
          },
          "manual": "Kézi",
          "deviceCountOne": "1 eszköz",
          "deviceCount": "{{count}} eszköz",
          "deviceCount_one": "{{count}} eszköz",
          "unknownNode": "Ismeretlen csomópont",
          "outgoingServices": "Home Assistant az ESPHome felé",
          "navigation": "ESPHome-kezelő nézetek",
          "incomingServices": "ESPHome a Home Alarm felé",
          "health": {
            "online": "Csatlakoztatva a Home Assistanthoz.",
            "fingerprintReady": "Az ujjlenyomat-olvasó kész.",
            "disabled": "Az eszköz le van tiltva a RUBISE-ban.",
            "waiting": "Várakozás egy kapcsolt entitás állapotára.",
            "fingerprintAction": "Az ujjlenyomat-biztonság figyelmet igényel.",
            "firmwareAction": "Az ujjlenyomat-firmware figyelmet igényel.",
            "unavailable": "Jelenleg egyetlen kapcsolt entitás sem elérhető."
          },
          "subtitle": "{{count}} kezelt eszköz",
          "subtitle_one": "{{count}} kezelt eszköz",
          "copied": "A vágólapra másolva.",
          "sectionHelp": {
            "removed": "A felderítésből kizárva.",
            "discovered": "A Home Assistantban talált jelöltek.",
            "suppressed": "Az automatikus újrafelderítés blokkolva van."
          },
          "entitySummary": "{{count}} kapcsolt Home Assistant entitás",
          "entitySummary_one": "{{count}} kapcsolt Home Assistant entitás",
          "notObserved": "Az újraindítás óta nem észlelve",
          "noEntities": "Nincs kapcsolt Home Assistant entitás.",
          "serviceCount": "{{incoming}} bejövő · {{outgoing}} kimenő",
          "copyFailed": "A vágólapra másolás sikertelen.",
          "noOutgoingServices": "Ehhez a szerepkörhöz nincs kimenő szolgáltatás.",
          "noIncomingServices": "Ehhez a szerepkörhöz nincs bejövő szolgáltatás.",
          "noFingerprint": "Ez az olvasó nem hirdeti az ujjlenyomat-képességet.",
          "noReaderDiagnostics": "Ehhez az eszközszerepkörhöz nincs olvasóspecifikus diagnosztika.",
          "bootAnnouncement": {
            "pending": "Függőben",
            "received": "Fogadva"
          },
          "synchronization": {
            "pending": "Függőben",
            "ready": "Kész",
            "unavailable": "Nem elérhető",
            "unknown": "Nem észlelt"
          },
          "transportHealthySyncUnavailable": "Az átvitel egészséges, az állapot-szinkronizálás nem érhető el.",
          "form": {
            "role": "Szerepkör",
            "chooseRole": "Szerepkör kiválasztása",
            "deviceLabel": "Eszköz címkéje",
            "haDeviceId": "HA eszközazonosító",
            "noBuilderLink": "Nincs készítőkapcsolat",
            "bridgeBehavior": "Hídviselkedés",
            "credentialReader": "Hitelesítőolvasó",
            "entityIds": "Kapcsolt entitásazonosítók",
            "suggestedRole": "Javasolt szerepkör: {{role}}.",
            "node": "ESPHome csomópont- / szolgáltatás-előtag",
            "builderModule": "Kapcsolt YAML-készítő modul",
            "deviceLabelHelp": "Csak a Home Alarmban megjelenő barátságos név.",
            "roleRequired": "Mentés előtt válasszon kezelt eszközszerepkört.",
            "nodeHelp": "Szolgáltatásnevek, például node_alarm_state_update összeállítására használatos.",
            "roleHelp": "Szabályozza a generált bejövő és kimenő szolgáltatásprofilt.",
            "haDeviceIdHelp": "Opcionális nyilvántartási eszközazonosító. A felderítés automatikusan kitölti, ha elérhető.",
            "entityIdsHelp": "Opcionális, vesszővel elválasztott entitások, amelyeket környezetként és jövőbeli képességkövetkeztetéshez használ.",
            "builderModuleHelp": "Csak opcionális kapcsolat. A készítő YAML-ja és az élő eszközkezelés egymástól független marad.",
            "bridgeBehaviorHelp": "A bejövő ESPHome élesítési és hatástalanítási szolgáltatások a szokásos Home Assistant riasztási útvonalat használják a megadott kóddal vagy PIN-nel. Soha nem kerülik meg a PIN- vagy zárolásellenőrzést."
          },
          "purge": {
            "title": "{{name}} végleges törlése",
            "resetSecurity": "Modulbiztonság visszaállítása",
            "keepSecurityHelp": "E visszaállítás nélkül a modul zárolva marad. A RUBISE megőrzi a jelszavát, így a modul újra hozzáadható.",
            "deleteSlot": "Egy sablon-slot törlése",
            "deleteAll": "Minden ujjlenyomat-sablon törlése",
            "warning": "Véglegesen törli ezt az ESPHome-konfigurációt. Az ehhez a példányhoz tartozó ujjlenyomat-hitelesítők azonnal visszavonásra kerülnek. A hardvertisztítás most fut, ha lehetséges, és a pontos kivont eszközre függőben marad, ha az offline."
          },
          "confirm": {
            "restore": "Visszaállítja: {{name}}?",
            "rediscovery": "Engedélyezi a(z) {{name}} újrafelderítését?",
            "remove": "Eltávolítja a(z) {{name}} eszközt az ESPHome-kezelőből? A RUBISE-szolgáltatásai és a származtatott hitelesítői jogköre visszavonásra kerül, de az előzmények megmaradnak, és az eszköz letiltva visszaállítható."
          },
          "feedback": {
            "reloaded": "Az ESPHome híd újratöltve.",
            "purged": "A kezelt ESPHome-eszköz véglegesen törölve.",
            "enabled": "Az eszköz engedélyezve, a híd újratöltve.",
            "disabled": "Az eszköz letiltva, a híd újratöltve.",
            "rediscoveryAllowed": "Az automatikus újrafelderítés újra engedélyezett.",
            "saved": "A kezelt ESPHome-eszköz mentve, a híd újratöltve.",
            "discoveryFound": "A felderítés {{count}} ESPHome-eszköz jelöltet talált.",
            "discoveryFound_one": "A felderítés {{count}} ESPHome-eszköz jelöltet talált.",
            "excluded": "A kezelt ESPHome-eszköz kizárva, a híd újratöltve.",
            "restored": "A kezelt ESPHome-eszköz letiltott állapotban visszaállítva.",
            "operationFailed": "Az ESPHome-kezelő művelete nem fejeződött be. Újrapróbálás előtt frissítse az eszköz állapotát.",
            "partialFailure": "A konfiguráció mentve, de egy követő művelet még függőben van, vagy sikertelen volt. Tekintse át az eszköz állapotát, és próbálja újra."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA műveleti engedély",
            "expectedFirmware": "Várt firmware",
            "observedFirmware": "Megfigyelt firmware",
            "connection": "Feloldott kapcsolat",
            "connectionEvidence": "Kapcsolatbizonyíték",
            "lastIngressResult": "Utolsó bemeneti eredmény",
            "actionRegistered": "RF-művelet regisztrálva",
            "lastIngress": "Utolsó elfogadott RF-bemenet",
            "ingressCounts": "Bemenet fogadva / elfogadva / elutasítva"
          },
          "actions": {
            "regenerateV3": "Új firmware generálása",
            "openBuilder": "Relé firmware-készítő megnyitása"
          },
          "health": {
            "applicationError": "A Native API körút működik, de az integrált RF-útvonal nem érhető el.",
            "firmwareUpdateRequired": "Az eszköz firmware-e túl régi a RUBISE ezen verziójához, ezért semmi sem érkezik meg abból, amit küld."
          }
        }
      },
      "help": {
        "title": "Súgó",
        "required": "Kötelező",
        "optional": "Opcionális",
        "sensitive": "Érzékeny",
        "roles": {
          "alarm_panel": {
            "title": "Riasztópanel",
            "description": "Billentyűzet/kijelző eszköz, amely élő állapot- és szabályzatfrissítéseket kap, és a RUBISE szokásos biztonsági csatornáján keresztül élesítési, hatástalanítási, hitelesítői, párosítási és vészhelyzeti szándékokat kér."
          },
          "title": "Kezelt szerepkörök",
          "state_checker": {
            "title": "Állapotellenőrző",
            "description": "Kijelző vagy LED-es állapotjelző eszköz, amely riasztási állapot-, eseményindító-, érzékelő-, párosítási és SOS-frissítéseket kap. A Home Assistant marad az irányadó."
          },
          "relay": {
            "title": "RF-vevőhíd",
            "description": "Nyers vagy normalizált RF érzékelőtevékenységet fogad, és továbbítja a RUBISE-ba. Ez a szerepkör nem általános fizikai sziréna-, villogó- vagy kimeneti relévezérlő."
          }
        },
        "copyExample": "Példa másolása",
        "builder": {
          "title": "YAML-készítő",
          "description": "A YAML-készítő támogatott kiinduló konfigurációt és szolgáltatásszerződést hoz létre a kiválasztott kártyához, kijelzőhöz és RUBISE-szerepkörhöz.",
          "limit": "Nem az ESPHome Dashboard, fordító vagy flasher. Ellenőrizze a generált YAML-t az ESPHome-telepítésében, tartsa a titkokat az ESPHome-titkokban, fordítsa le, és tesztelje a valódi hardvert, mielőtt rá támaszkodna.",
          "supportedRoles": "Támogatott szerepkörök",
          "supportedBoards": "Támogatott kártyaelőbeállítások",
          "generatorVersion": "Generátorszerződés verziója",
          "guideline": "A generált YAML-t működő példaként kezelje, nem az egyetlen támogatott kialakításként. Az ESPHome-kezelő értéke a protokolljaiban van: szerepkörön alapuló szolgáltatások a natív API-n, felderítés szolgáltatásaláírás alapján, állapot- és szabályzat-szinkronizálás, kapcsolatellenőrzések és a RUBISE parancsbiztonsága. Az ugyanezeket a szolgáltatásokat megvalósító adaptált vagy kézzel írt YAML ugyanúgy támogatott."
        },
        "copySuccess": "A példa másolva.",
        "direction": {
          "deviceToRubise": "Eszköz a RUBISE felé",
          "rubiseToDevice": "RUBISE az eszköz felé"
        },
        "manager": {
          "title": "Kezelt eszközök",
          "description": "A Kezelt eszközök egy, a Home Assistantban már regisztrált ESPHome-csomópontot köt egy RUBISE-szerepkörhöz. A szerepkör szabályozza, hogy a RUBISE mely csomópont-hatókörű szolgáltatásokat regisztrálja és hívja.",
          "discovery": "A felderítés csak jelölteket javasol. Eszköz hozzáadása előtt tekintse át a csomópont-előtagot és a szerepkört; a szerepkör-következtetés szándékosan óvatos. Egyéni YAML-szolgáltatások módosítása után töltse újra a hidat."
        },
        "troubleshooting": {
          "title": "Hibaelhárítás",
          "item2": "Nincs állapotfrissítés: küldjön status_ping-et, győződjön meg róla, hogy az eszköz engedélyezett és online, majd vizsgálja meg az ESPHome és a Home Assistant naplóit.",
          "item3": "A parancs elutasítva: olvassa el a command_result-ot; ellenőrizze a riasztási állapotot, a mód elérhetőségét, a PIN-szabályzatot, a jogosultságokat és a zárolást.",
          "item1": "Hiányzó szolgáltatások: ellenőrizze a csomópont-előtagot, a szerepkört, a generált API-szolgáltatásokat, a híd újratöltését és a Home Assistant műveleti engedélyt.",
          "item4": "Az RF-tevékenység figyelmen kívül marad: ellenőrizze az RF-vevő szerepkört, és küldjön érvényes nyers kereteket vagy teljes normalizált érzékelőeseményt.",
          "item7": "Egy Súgó-példa elavult: használja az itt látható pontos futásidejű szolgáltatáslistát, és biztonságos diagnosztikával jelentse a sémaverziót.",
          "item6": "A generált YAML már nem érvényes: hasonlítsa össze az ESPHome-kiadás módosításait, és generáljon újra, majd futtassa újra az ESPHome ellenőrzést és fordítást.",
          "item5": "A kijelző vagy billentyűzet hibásan viselkedik: hasonlítsa össze a generált kártyát, kijelzőt, elforgatást, méreteket, lábakat és az érintő-/billentyűmátrix beállításait a valódi hardverrel."
        },
        "openBuilder": "YAML-készítő megnyitása",
        "availableRoles": "Elérhető szerepkörökhöz",
        "limitations": {
          "title": "Jelenlegi korlátozások",
          "item1": "Az ESPHome-kezelő nem fordít, nem flashel, nem frissít és nem állít helyre ESPHome-firmware-t.",
          "item3": "Az RF-vevő szerepkör nem nyújt általános fizikai riasztáskimeneti relészerződést.",
          "item2": "A szerepkör-felderítés és a hardverkövetkeztetés javaslat, nem bizonyíték a bekötésre vagy képességre.",
          "item4": "Az egyéni YAML és a harmadik féltől származó komponensek a rendszergazda felelőssége maradnak, és az ESPHome-kiadások között változhatnak.",
          "item5": "A szolgáltatás elfogadása megerősíti, hogy a RUBISE feldolgozott egy kérést; nem bizonyítja, hogy egy fizikai kijelző, búgó, olvasó vagy relé helyesen működött.",
          "item6": "A fingerprint_delete_all-t a generált Riasztópanel YAML deklarálhatja helyi kompatibilitási horogként, de a RUBISE jelenleg nem hívja meg a kezelt futásidejű szerződésen keresztül."
        },
        "testing": {
          "title": "Biztonságos tesztelési munkafolyamat",
          "step1": "Tartson működő helyreállítási utat, és készítsen biztonsági mentést az üzembe helyezett YAML-ról.",
          "step4": "Használja a status_ping-et, és a vezérlők tesztelése előtt vizsgálja meg a visszaadott állapotot.",
          "step2": "Flashelés előtt ellenőrizze és fordítsa le; a figyelmeztetések nem hardverbizonyítékok.",
          "step3": "Ellenőrizze a Wi-Fit, a native API-t, a titkosítást, az OTA-t és az időszinkronizálást.",
          "step5": "Egyszerre egy jogosult műveletet tesztelje, hatástalanított riasztónál és aktív esemény nélkül.",
          "step6": "Ellenőrizze a command_result-ot, az Előzményeket, a PIN-zárolás viselkedését, az újracsatlakozás viselkedését és a fizikai bemeneteket a tényleges eszközön."
        },
        "filterRole": "Szolgáltatások szűrése szerepkör szerint",
        "setup": {
          "title": "Teljes beállítási útmutató",
          "step1": "Telepítse az ESPHome-ot, és adja hozzá az ESPHome integrációt a Home Assistanthoz.",
          "step4": "Az eszköz flashelése előtt ellenőrizze és fordítsa le a YAML-t az ESPHome-telepítésében.",
          "step2": "Hozzon létre egy YAML-készítő modult, válassza ki a szerepkört és a támogatott hardvert, majd generálja a YAML-t.",
          "step3": "Tekintse át a helyettesítéseket, a lábakat, a kijelző bekötését, az API-titkosítást, az OTA-hitelesítést és a Wi-Fi-titkokat.",
          "step7": "Töltse újra az ESPHome hidat, és a Home Assistant Fejlesztői eszközeiben győződjön meg róla, hogy léteznek a várt csomópont-hatókörű szolgáltatások.",
          "step5": "Adja hozzá az eszközt a Home Assistanthoz, és engedélyezze az „Allow the device to perform Home Assistant actions” beállítást, amikor RUBISE-szolgáltatásokat hív.",
          "step6": "Nyissa meg a Kezelt eszközöket, derítse fel vagy adja hozzá a csomópontot, ellenőrizze a szolgáltatás-előtagját, és rendelje hozzá a megfelelő szerepkört.",
          "step8": "Először az állapot-szinkronizálást tesztelje, majd a parancsokat hatástalanított riasztóval és szokásos jogosult hitelesítővel."
        },
        "serviceReference": {
          "title": "Teljes szolgáltatás-referencia",
          "description": "A szolgáltatások az ESPHome-csomópontra vannak korlátozva. A <NODE>-ot cserélje a beállított szolgáltatás-előtagra. Az eszköz–RUBISE szolgáltatásokat a RUBISE regisztrálja; a RUBISE–eszköz szolgáltatásokat az eszköz YAML-jának kell deklarálnia."
        },
        "filterDirection": "Szolgáltatások szűrése irány szerint",
        "pinPolicies": "Külső platform PIN-szabályzatai",
        "copyError": "A példát nem sikerült másolni.",
        "custom": {
          "title": "A generált vagy egyéni YAML módosítása",
          "warning": "Az üzembe helyezett YAML cseréje előtt generáljon újra egy külön fájlba, és hasonlítsa össze a módosításokat. Minden ESPHome-verzió, kártya, keretrendszer, láb, komponens vagy szolgáltatássémák módosítása után ellenőrizze és fordítsa le újra.",
          "description": "Bátran adaptálja a generált YAML-t, vagy írjon sajátot más kártyákhoz, kijelzőkhöz, billentyűzetekhez, elrendezésekhez vagy további érzékelőkhöz. Tartsa összhangban a csomópont-előtagot, a szolgáltatáskulcsokat, a mezőneveket és a mezőtípusokat ezzel a futásidejű referenciával: a RUBISE erre támaszkodik. Átíráskor tartsa meg vagy valósítsa meg újra a generált helyreállítási és ujjlenyomat-védelmi logikát."
        },
        "noFields": "Ennek a szolgáltatásnak nincsenek adatcsomag-mezői.",
        "sync": {
          "title": "Állapot-, szabályzat- és eredmény-szinkronizálás",
          "authority": "Az élesítési és hatástalanítási kérések a szokásos RUBISE parancsútvonalra kerülnek. A PIN-jogosultságok, a zárolás, a mód elérhetősége, a riasztott állapot szabályai és a globális élesítésiállapot-védelem érvényesül, mielőtt az eszköz parancseredményt kapna.",
          "description": "Az eszköz állapotpingje arra kéri a RUBISE-t, hogy adja vissza az aktuális riasztási állapotot, és Riasztópaneleknél az aktuális parancs-/PIN-szabályzatot. Az Állapotellenőrző és a Riasztópanel frissítései háttérrendszeri pillanatképeket hordoznak, ahelyett, hogy második riasztási állapotgépet hoznának létre."
        },
        "contract": {
          "device_policy_sync": "Elküldi az aktuális PIN-követelményeket és a külső platform szabályzatát a Riasztópanelnek.",
          "state_sync": "Élő háttérrendszeri állapot-pillanatképet kér; a Riasztópanelek parancsszabályzat-szinkronizálást is kapnak.",
          "intent_pipeline": "A billentyűzet-, hitelesítői, párosítási, SOS- vagy kényszerszándékot a megfelelő RUBISE munkafolyamatba irányítja.",
          "sensor_pipeline": "Az érvényes nyers RF-kereteket vagy normalizált érzékelőtevékenységet a megfelelő RUBISE érzékelőcsatornán keresztül irányítja.",
          "device_feedback": "Visszaadja a háttérrendszer parancseredményét, hogy az eszköz elfogadott, elutasított, zárolt vagy hibás visszajelzést mutathasson.",
          "event_or_state_update": "Háttérrendszer által irányadó eseményt vagy állapot-pillanatképet küld az eszköznek. A kézbesítési hiba nem változtatja a riasztási állapotot.",
          "pairing_event": "Párosítási jelet tesz közzé a beállított RUBISE párosítási munkafolyamathoz; nem hoz létre közvetlenül riasztóérzékelőt.",
          "command_result": "Lefuttatja a szokásos RUBISE riasztási parancscsatornát, és támogatás esetén strukturált parancseredményt ad vissza a kezdeményező kezelt eszköznek."
        },
        "unavailable": "Az ESPHome súgó átmenetileg nem elérhető. A Kezelt eszközök és a YAML-készítő elérhetők maradnak.",
        "nativeApiNotice": "A RUBISE ESPHome-moduljai a Home Assistant natív ESPHome API-ját használják. Ezekhez a kezelt szolgáltatásszerződésekhez nem szükséges MQTT.",
        "description": "Állítsa be az ESPHome-eszközöket a RUBISE-hoz, értse meg az egyes kezelt szerepköröket, és használja a teljes native API szolgáltatás-referenciát.",
        "acceptedValues": "Elfogadott értékek"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Órajel / SCK",
          "reset": "Visszaállítás / RST",
          "clockHelp": "Kötelező RC522 SPI-órajel.",
          "mosiHelp": "A vezérlő kimenete az olvasó felé.",
          "misoHelp": "Az olvasó kimenete a vezérlő felé.",
          "resetHelp": "Opcionális. Az IRQ-t általában csatlakoztatatlanul hagyják.",
          "csHelp": "Az SDA jelzésű RC522 láb az SPI chip-kiválasztás, nem az I²C SDA.",
          "cs": "Chip-kiválasztás / SDA"
        },
        "spi": {
          "title": "RC522 SPI-busz",
          "useBoardDefaults": "Ajánlott SPI-lábak használata ehhez a kártyához",
          "custom": "Egyéni SPI-mód: az Órajelet, a MOSI-t és a MISO-t is ki kell választani.",
          "resolved": "A kiválasztott kártyából feloldva: Órajel {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Ennek az egyéni kártyának nincsenek ismert SPI-alapértelmezései. Kapcsolja ki a kártya alapértelmezéseit, és válassza ki mindhárom SPI-lábat."
        },
        "enable": "RC522 RFID/NFC olvasó engedélyezése",
        "powerWarning": "Az RC522-t csak 3,3 V-ról táplálja. Az 5 V-ra kötés károsíthatja az olvasót.",
        "description": "Az RC522-nek teljes SPI-buszra van szüksége. Az Órajel, a MOSI és a MISO alapértelmezés szerint a kiválasztott kártyaprofilból származik."
      },
      "gpioPlanner": {
        "addButton": "Fizikai gomb hozzáadása",
        "planning": "Tervezés…",
        "auto": "Automatikusan kiválasztva",
        "removeButton": "Gomb eltávolítása",
        "displayEnable": "Kijelző engedélyezése",
        "moveUp": "Gomb mozgatása felfelé",
        "hold3": "Nyomvatartás 3–5 másodpercig",
        "moveDown": "Gomb mozgatása lefelé",
        "risky": "Kockázatos lábak: {details}.",
        "custom": "Egyéni hozzárendelés",
        "hold5": "Nyomvatartás 5–10 másodpercig",
        "ledEnable": "Állapotjelző LED-ek engedélyezése",
        "press": "Megnyomás (3 másodperc alatt)",
        "hold10": "Nyomvatartás 10 másodpercig vagy tovább",
        "shared": "{source}; megosztott {bus} buszvonal.",
        "unverified": "Nem ellenőrzött kártyalábak: {details}.",
        "applied": "Ütközésmentes GPIO-terv alkalmazva.",
        "extendedTitle": "További GPIO-kat tartalmazó kártyát használok",
        "resolve": "Ütközések feloldása / ajánlások újraalkalmazása",
        "displayHelp": "Kapcsolja ki csak gombos, csak hitelesítős vagy kijelző nélküli panelekhez.",
        "ledHelp": "Kapcsolja ki, ha a panelen nincs különálló vagy RGB állapotjelző.",
        "insufficient": "A kiválasztott modulokhoz több GPIO kell; tekintse át a jelentett hozzárendeléseket.",
        "buttonLimit": "Legfeljebb nyolc gomb. Minden befejezett nyomvatartás elengedéskor pontosan egy időtartamhoz tartozó műveletet futtat.",
        "capacity": "Nem marad biztonságos GPIO ehhez: {roles}. Tiltson le egy modult, csökkentse a billentyűzet méretét, vagy állítson be lent nagyobb kártyát.",
        "extendedHelp": "Lehetővé teszi a kézi GPIO0–GPIO99 megadást a kiválasztott klasszikus ESP32 profilon kívül. Nem engedélyezi a duplikált, nem buszos bekötést és az ismerten elektromosan érvénytelen hozzárendeléseket."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Másolva",
          "copyYaml": "YAML másolása",
          "copyKey": "Kulcs másolása",
          "download": "Letöltés",
          "title": "Generált YAML",
          "downloadStageOne": "1. szakasz letöltése",
          "downloadStageTwo": "2. szakasz letöltése",
          "copyStageOne": "1. szakasz YAML másolása",
          "copyStageTwo": "2. szakasz YAML másolása",
          "stageOneTitle": "1. szakasz: a modul jelszavának cseréje",
          "savedApiKey": "Mentett API-titkosítási kulcs ehhez a YAML-hoz",
          "stageTwoTitle": "2. szakasz: újracsatlakozás az új jelszóval",
          "stageTwoLocked": "A 2. szakasz megjelenítéséhez és engedélyezéséhez erősítse meg az 1. szakasz befejezését.",
          "stageOneAck": "Sikeresen flasheltem az 1. szakaszt, és megőriztem a generált jelszót.",
          "savedApiKeyHelp": "Ez a kulcs ennél a készítőmodulnál van tárolva, és a YAML újragenerálásakor újra felhasználásra kerül.",
          "stageTwoHelp": "Ezt a fájlt flashelje másodikként. Ugyanazt a generált jelszót használja, és nem kísérel meg újabb cserét.",
          "stageOneHelp": "Ezt a fájlt flashelje először. Az aktuális vagy gyári jelszóval csatlakozik, és beírja az új generált jelszót."
        },
        "localTo": "ide:",
        "consider": "Fontolja meg:",
        "meta": {
          "noManualFiles": "Nincs kézi fájl",
          "oneFlash": "1 firmware-flash",
          "passwordBinding": "Jelszókötés",
          "twoFlashes": "2 firmware-flash",
          "stockEsphome": "Alap ESPHome komponens",
          "manualCopy": "Kézi komponensmásolás",
          "offlineCompile": "Offline a helyi másolat után",
          "noModuleIdentity": "Nincs modulazonosság-ellenőrzés",
          "firstCompileInternet": "Internet az első fordításhoz",
          "enhanced": "Jelszó- és címkötés"
        },
        "default": "Ajánlott alapértelmezés",
        "title": "Ujjlenyomat-modul biztonsága",
        "methods": {
          "native": {
            "title": "Natív ESPHome kétflash-védelem",
            "risk": "Mindkét flash szükséges. A generált jelszó elvesztése vagy a 2. szakasz kihagyása elérhetetlenné teheti a modult.",
            "body": "Alap ESPHome-ot használ. Az 1. szakasz módosítja a modul jelszavát; a 2. szakasz ugyanazzal a jelszóval csatlakozik újra, és eltávolítja a jelszómódosító utasítást."
          },
          "unprotected": {
            "title": "Védetlen natív kompatibilitási mód",
            "body": "Alap, slotalapú ujjlenyomat-működést használ egy flasheléssel és külső komponens nélkül.",
            "risk": "A sikeres kommunikáció nem azonosítja az eredeti fizikai modult. Egy kompatibilis, egyező regisztrált slotokkal rendelkező csere elfogadható."
          },
          "github": {
            "title": "Fokozott védelem rögzített GitHub-kiadásból",
            "risk": "Az első fordításhoz GitHub-hozzáférés kell. A kiadás rögzített, és csak akkor változik, ha tudatosan újabb verziót választ.",
            "body": "Illesszen be egy YAML-t, és egyszer flashelje. Az ESPHome letölti a RUBISE önálló ujjlenyomat-komponensét egy megváltoztathatatlan kiadásból. A csatlakozás után a RUBISE véletlenszerű modul-jelszót és -címet hoz létre és ellenőriz."
          },
          "local": {
            "title": "Fokozott védelem helyi komponensmásolatból",
            "risk": "A helyi másolatot teljesen kell tartania, és újabb komponensprotokoll választásakor kézzel kell frissítenie.",
            "body": "Ugyanazt a fokozott komponenst használja online fordítási függőség nélkül, miután kézzel bemásolta az öt komponensfájlt az ESPHome components mappájába."
          }
        },
        "localFiles": "A célmappának pontosan ezt kell tartalmaznia:",
        "localIntro": "Másolja a csak komponenst tartalmazó kiadást, vagy másolja",
        "nativeWarning": "Az 1. szakaszt a 2. előtt fejezze be. Mindkét generált fájl ugyanazt a jelszót használja. Tárolja biztonságosan; a RUBISE soha nem írja ki a diagnosztikában."
      },
      "builder": {
        "addModule": "Modul/eszköz hozzáadása",
        "addModuleHeading": "ESPHome modul hozzáadása",
        "cancel": "Mégse",
        "close": "Bezárás",
        "configureRc522": "RC522 beállítása",
        "copied": "Másolva!",
        "copySecrets": "A secrets.yaml másolása",
        "currentGenerator": "Jelenlegi generátor",
        "definitionValid": "A meghatározás érvényes",
        "definitionValidWarnings": "A meghatározás érvényes figyelmeztetésekkel",
        "delete": "Törlés",
        "deleteConfirm": "Törli: {{name}}?",
        "downloadSecrets": "A secrets.yaml letöltése",
        "duplicate": "Duplikálás",
        "edit": "Szerkesztés",
        "editModule": "ESPHome modul szerkesztése",
        "empty": "Még nincs hardvermodul. Adjon hozzá Relé, Állapotellenőrző, Riasztópanel vagy Hitelesítőolvasó modult az első ESPHome YAML előállításához.",
        "expandedHint": "A jelenlegi bekötési előnézet kinagyított nézete.",
        "generate": "Generálás",
        "generatedSecrets": "Generált secrets.yaml",
        "generatedSecretsHelp": "Ez a fájl a fő YAML által hivatkozott titoknevek egyszerű szöveges értékeit tartalmazza. Tegye ezeket a bejegyzéseket az ESPHome secrets.yaml fájljába, vagy egyesítse őket egy meglévő fájllal.",
        "intro": "Home Alarm hardver YAML-t készít a mentett modulmeghatározásokból. A Relé, Állapotellenőrző, Riasztópanel és Hitelesítőolvasó generálása ugyanazt a készítési folyamatot használja.",
        "moduleDeleted": "A modul törölve.",
        "moduleLabel": "Modul címkéje",
        "moduleLabelHelp": "A panelen megjelenő mentett készítőnév; ez adja az alapértelmezett barátságos nevet, slugot és titoknevet is.",
        "moduleType": "Modul típusa",
        "moduleTypeHelp": "Válassza ki a hardverszerepet. A Relé, Állapotellenőrző, Riasztópanel és Hitelesítőolvasó ugyanazt a készítési folyamatot használja, de csak a megfelelő vezérlőket tárja fel.",
        "needsConfiguration": "Beállítást igényel",
        "noYamlUntilValid": "Az ellenőrzés sikeréig nem jelenik meg YAML. Az ESPHome fordítása továbbra is a Home Assistanton kívül történik.",
        "notValidated": "Nincs ellenőrizve",
        "save": "Mentés",
        "saving": "Mentés…",
        "scaffold": "Vázlat",
        "scaffoldOnly": "Ennél a típusnál az 1. verzióban a YAML-generálás csak vázlat.",
        "toolbarHint": "Ez a készítő ellenőrzi a konfigurációt és a generált szerkezetet, de nem fordítja le az ESPHome-ot a Home Assistanton belül.",
        "validate": "Ellenőrzés",
        "validationBlocked": "A meghatározás ellenőrzése blokkolta a generálást.",
        "validationPassed": "A meghatározás ellenőrzése sikeres. Az ESPHome CLI ellenőrzése és a fordítás külön ellenőrzések.",
        "validationWarnings": "A meghatározás ellenőrzése figyelmeztetésekkel sikeres. Az ESPHome CLI ellenőrzése és a fordítás külön ellenőrzések.",
        "wiringPreview": "Bekötési előnézet",
        "zoomTip": "Tipp: a böngésző nagyítása vagy a csípéssel való nagyítás jól használható itt a sűrű vezetékvezetési részletek vizsgálatához.",
        "guidelineTitle": "A generált YAML kiindulópont",
        "guidelineNotice": "Generált állapotában működik, de tekintse útmutatónak, és igazítsa a saját hardveréhez és igényeihez. Az igazi érték az ESPHome-kezelő protokolljaiban van: megtalál minden ESPHome-eszközt, amely megtartja a csomópont-előtagot és a szerepköre szolgáltatásneveit és mezőit, szinkronban tartja a riasztóval, ellenőrzi a kapcsolatát, és a parancsait átengedi a RUBISE szokásos biztonsági ellenőrzésein. A Súgó felsorolja az összes szolgáltatást."
      },
      "ui": {
        "actionButtons": "Műveleti gombok",
        "activeBuzzer": "Aktív zümmögő",
        "activeBuzzerSounder": "Aktív zümmögő / piezo jelzőeszköz",
        "advanced": "Speciális",
        "advancedPathBoardsNotListed": "Speciális út a fent nem szereplő lapokhoz. Add meg a pontos ESPHome-lapazonosítót.",
        "alarmPanelWiringGuide": "Riasztópanel bekötési útmutatója",
        "alarmPanelWiringPreview": "Riasztópanel bekötésének előnézete",
        "allListedLevelsEmittedExactly": "Az összes felsorolt szintet pontosan úgy adja ki a rendszer, ahogy ki van választva. A NONE kikapcsolja a firmware naplókat; a DEBUG, VERBOSE és VERY_VERBOSE emellett bekapcsolja a soros UART-naplózást 115200 baudon.",
        "allowedControlledBenchSetupBut": "Ellenőrzött próbatelepítéshez engedélyezett, de határozottan nem ajánlott, mert bárki csatlakozhat a tartalék hozzáférési ponthoz a közelből, amíg az aktív.",
        "allowedControlledBenchSetupBut2": "Ellenőrzött próbatelepítéshez engedélyezett, de határozottan nem ajánlott.",
        "alwaysRequirePinLocally": "PIN megkövetelése mindig helyben",
        "anyInputCapableGpioChoose": "Tetszőleges, bemenetre képes GPIO a választásod szerint. Kösd ezt az ESP32-érintkezőt az ujjlenyomat-modul TX érintkezőjéhez.",
        "anyOutputCapableGpioChoose": "Tetszőleges, kimenetre képes GPIO a választásod szerint. Kösd ezt az ESP32-érintkezőt az ujjlenyomat-modul RX érintkezőjéhez.",
        "apiEncryptionKeyCopied": "API-titkosítási kulcs másolva.",
        "apiEncryptionKeyGeneratedSave": "API-titkosítási kulcs létrehozva. Mentsd a modult, hogy ebben a YAML-ban megmaradjon.",
        "apiEncryptionKeyValue": "API-titkosítási kulcs értéke",
        "apiSecretName": "API-titok neve",
        "arduinoDefaultAlarmPanelCredential": "Az Arduino az alapértelmezett a riasztópanel, a hitelesítő olvasó és az állapotellenőrző buildjeihez, de megváltoztathatod, ha másik keretrendszert kell kipróbálnod.",
        "armingRepeatInterval": "Ismétlési időköz élesítés közben",
        "assignManagedSensor": "kezelt érzékelő hozzárendelése",
        "backendStillValidatesEveryCommand": "A háttérrendszer továbbra is érvényesít minden parancsot; ez a beállítás csak azt szabályozza, mikor kér a fizikai panel helyi megerősítést.",
        "backlightGpio": "Háttérvilágítás GPIO-ja",
        "base64Hint": "Az ESPHome 32 véletlen bájtból előállított base64 értéket vár.",
        "beepDuringArmingCountdown": "Sípolás az élesítés visszaszámlálása alatt",
        "beepDuringTrigger": "Sípolás kioldáskor",
        "beepSensorEvents": "Sípolás érzékelőeseményekkor",
        "beepStateChanges": "Sípolás állapotváltozáskor",
        "bindEachLed": "Rendeld hozzá az egyes LED-kimeneteket egy kezelt RUBISE-érzékelőhöz. Ez leváltja a korábbi rögzített {{first}}, {{second}} stb. elnevezést.",
        "blueLed": "Kék LED",
        "boardIdHint": "Válaszd ki az ESPHome-lapazonosítót a keretrendszertől külön. A relé alapértelmezetten ESP-IDF-et használ; a riasztópanel, a hitelesítő olvasó és az állapotellenőrző Arduinót használ.",
        "boardPreset": "Lap előbeállítása",
        "boardSpiDefaults": "A lap alapértelmezett SPI-értékeinek használata",
        "builderGeneratesEsphomeMatrixKeypad": "A generátor az ESPHome matrix_keypad összetevőjét és a key_collectort hozza létre. Ha a 2 megnyomása 4-et ad, vagy az A *-ot ad, a sorok és oszlopok bekötése fel van cserélve.",
        "buzzerBeepDuration": "Zümmögő sípolásának időtartama",
        "buzzerSignalGpio": "Zümmögő jelének GPIO-ja",
        "buzzerVoltage": "Zümmögő feszültsége",
        "chooseHomeAlarmManagedSensor": "Válaszd ki azt a kezelt RUBISE-érzékelőt, amelynek ezt a LED-et fel kell kapcsolnia.",
        "clearGpios": "GPIO törlése",
        "clockFormat": "Óra formátuma",
        "colorTag": "Színcímke",
        "columnsFirst": "először az oszlopok",
        "columnsFirst2": "Először az oszlopok",
        "commandFeedbackWakeDuration": "Ébren tartás időtartama parancs után",
        "commonAnodeShownFourthLed": "A közös anód csak negyedik LED-érintkezőként jelenik meg. A tápellátás és a közös bekötés szándékosan nincs vezetve.",
        "commonCathodeShownFourthLed": "A közös katód csak negyedik LED-érintkezőként jelenik meg. A föld és a közös bekötés szándékosan nincs vezetve.",
        "compactDashboardLayoutEnabledLarger": "Nagyobb érzékelőcsoportokhoz a kompakt panelelrendezés aktív.",
        "connectPn532Sck": "Csatlakoztasd a PN532 SCK érintkezőjéhez.",
        "connectorOrder": "Csatlakozók sorrendje",
        "connectorOrderCurrently": "A csatlakozók jelenlegi sorrendje: {{order}}.",
        "connectorOrderPreviewNote": "Csatlakozók sorrendje: {{order}} · Az előnézet a generátor aktuális GPIO-választásait használja.",
        "connectorShort": "Csatlakozó: {{order}}",
        "controlsSmallClockShownGenerated": "A generált riasztópanel-kijelzőkön látható kis órát vezérli.",
        "copied": "Másolva!",
        "copy": "Másolás",
        "copyFailedSelectTextCopy": "A másolás nem sikerült. Jelöld ki a szöveget, és másold kézzel.",
        "credentialOutput": "Hitelesítők kimenete",
        "credentials": "Hitelesítők",
        "currentlyDisabled": "jelenleg letiltva",
        "customBoardHasNoKnown": "Ennek az egyéni lapnak nincsenek ismert alapértelmezett SPI-értékei. Válaszd ki mindhárom buszérintkezőt.",
        "customSpiStored": "Az egyéni SPI-buszérintkezők ennek a panelnek a definíciójában vannak tárolva.",
        "dedicatedPn532ChipSelectPin": "A PN532 saját chip select érintkezője.",
        "defaultBackendBehaviorRequiresPin": "Alapértelmezetten a háttérrendszer PIN-t kér a hatástalanításhoz, hacsak a RUBISE másként nincs beállítva.",
        "defaultOneBeepPerSecond": "Alapértelmezetten másodpercenként egy sípolás hallatszik, amíg a panel vár vagy élesít.",
        "defaultPathLowCurrentActive": "Alapértelmezett út a kis áramfelvételű aktív zümmögőkhöz, amelyeket közvetlenül meg lehet hajtani egy 3,3 V-os GPIO-ról.",
        "definitionValidationFoundIssues": "A definíció érvényesítése problémákat talált.",
        "definitionValidationPassed": "A definíció érvényesítése sikeres volt.",
        "deviceSlug": "Eszköz slug azonosítója",
        "disabled": "letiltva",
        "disabledBecauseSetupApOpen": "Letiltva, mert a beállítási hozzáférési pont nyitva van.",
        "discreteLedCount": "Egyedi LED-ek száma",
        "display": "Kijelző",
        "displayBacklight": "Kijelző háttérvilágítása",
        "displayDisabled": "Kijelző letiltva",
        "displayI2cAddress": "Kijelző I2C-címe",
        "displayPreset": "Kijelző előbeállítása",
        "displayReset": "Kijelző alaphelyzetbe állítása",
        "displayUpdateInterval": "Kijelző frissítési időköze",
        "displayedHomeAssistantUsedFallback": "Megjelenik a Home Assistantban, és a beállítási tartalék hozzáférési pont nevéhez használatos.",
        "displayedHomeAssistantUsedSetup": "Megjelenik a Home Assistantban, és a beállítási hozzáférési pont címkéjéhez használatos.",
        "eachLedSlotBindsOne": "Minden LED-hely egy kezelt érzékelőhöz van rendelve. Több LED is világíthat egyszerre.",
        "editMs": "Szerkesztés ms-ban",
        "editSeconds": "Szerkesztés másodpercben",
        "effectiveMatrixMapping": "Tényleges mátrixleképezés",
        "enableActiveBuzzerSounder": "Aktív zümmögő / piezo jelzőeszköz engedélyezése",
        "enableAs608GrowFingerprintReader": "AS608 / Grow ujjlenyomat-olvasó engedélyezése",
        "enableMatrixKeypad": "Mátrixbillentyűzet engedélyezése",
        "enablePhysicalActionButtons": "Fizikai műveleti gombok engedélyezése",
        "enablePn532NfcReaderSpi": "PN532 NFC-olvasó (SPI) engedélyezése",
        "enabledDefaultPanelSoundsAlive": "Alapértelmezetten engedélyezve, hogy a panel hallható legyen, amikor a riasztás kioldódik.",
        "enabledLedChannels": "Engedélyezett LED-csatornák",
        "enablesDetailedFingerprintComponentMessages": "Bekapcsolja az ujjlenyomat-összetevő részletes üzeneteit, ha a naplózási szint DEBUG vagy részletesebb. A kiválasztott naplózási szint továbbra is mérvadó, és a GPIO1/GPIO3 foglalt marad, ha az olvasó használja őket.",
        "encryptedApiKeyEsphome2026": "API-kulccsal titkosítva (ESPHome 2026.9 vagy újabb)",
        "esp32ControllerOutputPn532Mosi": "Az ESP32-vezérlő kimenete a PN532 MOSI-jához.",
        "espIdfDefaultRelayBuilds": "Az ESP-IDF az alapértelmezett a relé-buildekhez.",
        "espIdfDefaultsCanVery": "Az ESP-IDF alapértékei túl rövidek lehetnek egy határeset OLED-bekötéshez. Használj 10 ms-ot vagy 13 ms-ot, ha a kijelző NACK-kal válaszol, vagy időnként hibázik.",
        "esphomeApiEncryptionExpectsBase64": "Az ESPHome API-titkosítása pontosan 32 véletlen bájtból előállított base64 értéket igényel.",
        "esphomeDefault50khz": "ESPHome-alapértelmezés (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Csak akkor használd, ha az ESPHome Device Builder régebbi a 2026.9-nél, és nem ismeri az OTA-titkosítást. A jelszó hitelesíti a frissítéseket, de a firmware titkosítatlanul kerül elküldésre, és az ESPHome 2026.9+ figyelmeztet, hogy ez flash-t és RAM-ot pazarol. Az a készülék, amely már titkosított firmware-t futtat, ebben a módban egy 2026.9+ builderből történő telepítést (vagy USB-s flashelést) igényel, mielőtt egy régebbi builder frissíthetné.",
        "esphomeFrameworkDefault": "ESPHome- / keretrendszer-alapértelmezés",
        "esphomeManagerCompatibility": "ESPHome Manager-kompatibilitás",
        "esphomeNodeNameHaService": "ESPHome-csomópont neve. A HA-szolgáltatás előtagja kötőjelek helyett alsóvonást használ.",
        "esphomeNodeNameKeepLowercase": "ESPHome-csomópont neve. Kisbetűkkel és kötőjelekkel írd.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-csomópont neve. Használj kisbetűket, számokat és kötőjeleket.",
        "esphomeReportsDisplayCommunicationFailed": "Ha az ESPHome azt jelzi, hogy a kijelzővel való kommunikáció sikertelen volt, kezdd az alapértékkel vagy 50 kHz-cel, ellenőrizd a címet az I2C-letapogatás naplójában, majd ellenőrizd az SDA/SCL-bekötést és a felhúzóellenállásokat.",
        "esphomeSecretsYamlReferences": "ESPHome secrets.yaml hivatkozások használata",
        "expandPreview": "Előnézet kibontása",
        "expandTimingLedBehaviorControls": "Bontsd ki a LED-időzítés és -viselkedés vezérlőinek megtekintéséhez. Alapértelmezetten el vannak rejtve, hogy a leggyakoribb bekötés áttekinthető maradjon.",
        "expandedViewDisplayBusPer": "Kibontott nézet a kijelzőbuszhoz és az érzékelőnkénti LED-kimenetekhez.",
        "expandedViewEsp32RelayBoard": "Kibontott nézet az ESP32 relélaphoz és az RF-vevő bekötéséhez.",
        "expandedViewKeypadDisplayLeds": "Kibontott nézet a billentyűzethez, kijelzőhöz, LED-ekhez, zümmögőhöz és az opcionális modulok vezetéséhez.",
        "fingerprintReader": "Ujjlenyomat-olvasó",
        "fingerprintSensing": "Ujjlenyomat-érzékelés",
        "fingerprintStartupDiagnostics": "Ujjlenyomat indítási diagnosztika",
        "fingerprintUartBaudRate": "Ujjlenyomat-olvasó UART-baudrátája",
        "fingerprintWorkflow": "A(z) „{{action}}” ujjlenyomat-folyamat megnyílt. Telepítés előtt tekintsd át a generált firmware-t.",
        "fingerprintWorkflowStage": "A(z) „{{action}}” ujjlenyomat-folyamat megnyílt a(z) {{stage}} fázishoz. Tekintsd át, töltsd le és telepítsd a kiemelt firmware-fázist.",
        "firmwareUpdatesApiEncryptionKey": "A firmware-frissítések az API-titkosítási kulcsot használják, így az átvitel titkosított, és külön OTA-jelszóra nincs szükség. ESPHome Device Builder 2026.9 vagy újabb szükséges. Ha az eszköz még 2026.9-nél régebbi ESPHome-mal készített firmware-t futtat, a builder nem küld neki titkosított frissítést: telepíts egyszer régi módban egy 2026.9+ builderből, majd válts vissza a normál módra.",
        "firstKeypadWiresInterpretedColumns": "A billentyűzet első vezetékeit oszlopként olvassa a rendszer, a többit sorként.",
        "firstKeypadWiresInterpretedRows": "A billentyűzet első vezetékeit sorként olvassa a rendszer, a többit oszlopként.",
        "followRubiseBackendPolicy": "A RUBISE háttérrendszer-szabályzatának követése",
        "framework": "Keretrendszer",
        "friendlyDeviceName": "Eszköz megjelenített neve",
        "future": "jövőbeli",
        "generatedPanelServicesMatchAlarm": "A generált panelszolgáltatások az alarm_panel szerepnek felelnek meg: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, valamint a kimenő arm/disarm/keypad_intent hívások. A riasztópanelek a Home Assistant ESPHome API-szolgáltatásait használják, nem MQTT-t.",
        "generatedServicesMatchCredentialReader": "A generált szolgáltatások a credential_reader szerepnek felelnek meg: a kanonikus credential_scan bemenet, valamint a kapcsolódó olvasói visszajelzés-, regisztrációs, azonosítási és állapotszolgáltatások. Ez az eszköz soha nem tesz elérhetővé élesítési vagy hatástalanítási parancsokat, és soha nem engedélyezi helyben a hitelesítőket.",
        "generationBlockedValidation": "A generálást az érvényesítés letiltotta.",
        "genericSensorType": "általános",
        "gpio4RecommendedDefaultCommonEsp32": "A GPIO4 az ajánlott alapérték a gyakori ESP32 relé-buildekhez. A GPIO39 feletti érintkezők tervezési célból megjelennek, de az érvényesítés letiltja őket az ESP32-n.",
        "gpioAssignments": "GPIO-hozzárendelések",
        "gpioNumber": "GPIO-szám",
        "greenLed": "Zöld LED",
        "ground3v3OtherCommonReturn": "A földet, a 3V3-at és más közös visszavezetéseket szándékosan elhagytuk, hogy a vezetés olvasható maradjon.",
        "groundReturnShownPinoutRouted": "A föld/visszavezetés csak az érintkezőkiosztásban jelenik meg. A vezetett előnézet csak a jelutat rajzolja meg.",
        "howLongDisplayStaysAwake": "Mennyi ideig marad aktív a kijelző állapotváltozás vagy újracsatlakozás után.",
        "howLongEachSensorLed": "Mennyi ideig világít az egyes érzékelők LED-je aktivitás után.",
        "howLongPairingSuccessDuplicate": "Mennyi ideig maradnak látható a párosítás sikeres, duplikált vagy sikertelen üzenetei.",
        "howLongSensorActivityStays": "Mennyi ideig marad látható az érzékelő aktivitása a kijelzőn.",
        "howLongStartupScreenStays": "Mennyi ideig marad látható az indítási képernyő a bekapcsolás után.",
        "howLongStartupStatusLed": "Mennyi ideig marad aktív az indítási állapot és a LED-ek önteszt-je a bekapcsolás után.",
        "howManyPerSensorLeds": "Hány LED-et hajtson meg ez a panel érzékelőnként.",
        "i2cAddress": "I2C-cím",
        "i2cBusSpeed": "I2C-busz sebessége",
        "i2cDisplayHeader": "I2C-kijelző fejléce",
        "i2cTimeout": "I2C-időtúllépés",
        "inputFeedbackWakeDuration": "Ébren tartás időtartama bevitel után",
        "integratedHomeAlarmRfBridge": "Beépített RUBISE RF Bridge",
        "keep0DoNotWant": "Hagyd 0-n, ha a heartbeat-forgalom ne ébressze fel a panel kijelzőjét.",
        "keypad": "Billentyűzet",
        "keypadConnectorStatus": "A billentyűzet csatlakozósorrendje {{order}} értékre állítva. Tényleges sorok: {{rows}}. Tényleges oszlopok: {{columns}}.",
        "keypadDisabled": "Billentyűzet letiltva",
        "keypadRecommendedDefaults": "Ajánlott alapértékek: A = Élesítés otthon, B = Élesítés távol, C = Bevitel törlése, D = Hatástalanítás. A # gomb megerősítheti a hatástalanítást, a * gomb pedig törölheti a beírt PIN-t.",
        "keypadSize": "Billentyűzet mérete",
        "keypadTransposedHint": "Ha a gombok felcserélve tűnnek, módosítsd a fenti csatlakozósorrend-kapcsolót ahelyett, hogy minden érintkezőt kézzel átírnál.",
        "keypadWithSize": "{{size}} billentyűzet",
        "label": "Címke",
        "ledCommandDuration": "LED időtartama parancsnál",
        "ledCommandFeedback": "LED a parancs visszaigazolásakor",
        "ledDuringPairing": "LED párosítás közben",
        "ledHeartbeatDuration": "LED-heartbeat időtartama",
        "ledHoldDuration": "LED tartási ideje",
        "ledPairingResult": "LED a párosítás eredményénél",
        "ledSelfTestDuration": "LED-önteszt időtartama",
        "ledSensorEventDuration": "LED időtartama érzékelőeseménynél",
        "ledSensorEvents": "LED-ek érzékelőeseményeknél",
        "ledSlotCount": "LED-helyek száma",
        "ledStartupSelfTest": "LED-önteszt indításkor",
        "ledStateHeartbeat": "LED az állapot-heartbeatnél",
        "ledStateUpdates": "LED-ek állapotfrissítéseknél",
        "ledTriggeredAlarm": "LED kioldott riasztásnál",
        "ledType": "LED típusa",
        "leds": "LED-ek",
        "legacyOtaPasswordEsphomeDevice": "Régi OTA-jelszó (2026.9-nél régebbi ESPHome Device Builder)",
        "lengthEachOffBeepPulse": "Az egyes sípolások időtartama.",
        "loggerLevel": "Naplózási szint",
        "lowCurrent33vActive": "A kis áramfelvételű aktív 3,3 V-os zümmögőket gyakran közvetlenül meg lehet hajtani egy ESP32-GPIO-ról, de előbb ellenőrizd az áramfelvételt.",
        "lowerValuesMakeKeypadPresses": "Az alacsonyabb értékek miatt a gombnyomások hamarabb jelennek meg a képernyőn, több újrarajzolás árán.",
        "lowerValuesRedrawOledMore": "Az alacsonyabb értékek gyakrabban rajzolják újra az OLED-et, és hamarabb tükrözik a változásokat.",
        "managedSensor": "Kezelt érzékelő",
        "managedSensorLabelsComeHome": "A kezelt érzékelők címkéi a RUBISE-ból származnak. A táp és a föld ki van hagyva, hogy a jelút olvasható maradjon.",
        "managedSensorLedMap": "Kezelt érzékelők LED-térképe",
        "manualBoardId": "Kézi lapazonosító",
        "mapsOneGpioOutputOne": "Rendelj egy GPIO-kimenetet egy kezelt érzékelő aktivitásjelzőjéhez.",
        "matrixColumns": "Oszlopok: {{pins}}",
        "matrixRows": "Sorok: {{pins}}",
        "milliseconds": "Ezredmásodperc",
        "moduleDuplicated": "Modul megkettőzve.",
        "moduleSaved": "Modul mentve.",
        "mostGrowCompatibleReaders57600": "A legtöbb Grow-kompatibilis olvasó 57600-at használ. Csak akkor módosítsd, ha az olvasó dokumentációja más sebességet ad meg.",
        "mostSmallOleds0x3cTry": "A legtöbb kis OLED 0x3C-t használ; próbáld a 0x3D-t, ha a panel nem válaszol.",
        "mustLeast8CharactersUsed": "Használat esetén legalább 8 karakter hosszú legyen.",
        "n100khzStandardMode": "100 kHz – szabványos mód",
        "n10khzConservativeOledDefault": "10 kHz – óvatos érték OLED-hez",
        "n10khzTroubleshootingLongWires": "10 kHz – hibaelhárítás / hosszú vezetékek",
        "n10msRecommendedEspIdfOled": "10 ms – ajánlott OLED hibaelhárításához ESP-IDF-fel",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF maximum",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktív 3,3 V-os zümmögő",
        "n33vActiveBuzzerDirect": "Aktív 3,3 V-os zümmögő · közvetlen GPIO lehetséges kis áramnál",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "A 3x3-as billentyűzetek csak az 1–9 számjegyeket tudják gyűjteni. Adj hozzá műveleti gombokat az élesítési és hatástalanítási parancsokhoz.",
        "n433MhzRfReceiver": "433 MHz-es RF-vevő",
        "n50khzConservative": "50 kHz – óvatos",
        "n50khzModerate": "50 kHz – mérsékelt",
        "n50msArduinoStyleForgivingTimeout": "50 ms – megengedő, Arduino-stílusú időtúllépés",
        "n5vActiveBuzzer": "Aktív 5 V-os zümmögő",
        "n5vActiveBuzzerDriverTransistor": "Aktív 5 V-os zümmögő · meghajtó vagy tranzisztor szükséges",
        "n5vActiveBuzzersShouldDriven": "Az aktív 5 V-os zümmögőket tranzisztoron vagy meghajtófokozaton keresztül kell meghajtani, nem közvetlenül az ESP32 érintkezőjéről.",
        "noBoardSelected": "Nincs lap kiválasztva",
        "noManagedSensorsAvailableYet": "Még nincs elérhető kezelt érzékelő. Először add hozzá őket az Érzékelők/Eszközök területen, majd térj vissza ide, hogy LED-helyekhez rendeld őket.",
        "noOutgoingServices": "nincsenek kimenő szolgáltatások",
        "noTagGeneric": "Nincs címke / általános",
        "none": "nincs",
        "normalizedEsphome": "normalizálva az ESPHome-ban",
        "notUsed": "Nincs használatban",
        "offDefaultBecauseStateChanges": "Alapértelmezetten ki van kapcsolva, mert az állapotváltozások általában már láthatók a képernyőn.",
        "offDefaultKeepNormalActivity": "Alapértelmezetten ki van kapcsolva, hogy a szokásos tevékenység néma maradjon.",
        "oledDisplay": "OLED-kijelző",
        "oneTwoThreeChannelsDepending": "Használj egy, két vagy három csatornát attól függően, hogy valójában hány LED-színt kötöttél be.",
        "openSectionTuneDisplayWording": "Nyisd meg ezt a szakaszt a kijelzőszövegek módosításához indításkor, érzékelőeseményeknél, riasztási fedőrétegeken és párosítás közben.",
        "openSectionTuneTextPrinted": "Nyisd meg ezt a szakaszt a panel képernyőjén megjelenő szöveg módosításához. Az alábbi csoportok mindegyike a panelélmény egy-egy külön pillanatát vezérli.",
        "openSetupApWithoutPassword": "A beállítási hozzáférési pont megnyitása jelszó nélkül",
        "optionalBacklightControlTftPresets": "Opcionális háttérvilágítás-vezérlés a TFT-előbeállításokhoz.",
        "optionalConnectReaderPinExplicitly": "Opcionális. Csak az olvasó olyan érintkezőjéhez csatlakoztasd, amely kifejezetten WAKEUP, TOUCH vagy ujjérzékelés címkéjű; különben hagyd üresen.",
        "optionalModules": "Opcionális modulok",
        "optionalOledsRequiredSomeTft": "OLED-hez opcionális; egyes TFT-előbeállításokhoz kötelező.",
        "optionalResetLineDisplaysExpose": "Opcionális reset-vonal azoknak a kijelzőknek, amelyeknek van ilyen.",
        "optionalTftBacklightControl": "Opcionális TFT-háttérvilágítás-vezérlés.",
        "otaPasswordValue": "OTA-jelszó értéke",
        "otaSecretName": "OTA-titok neve",
        "otaUpdateSecurity": "OTA-frissítések biztonsága",
        "outputStaysConfiguredHoldTime": "Ez a kimenet a beállított tartási ideig aktív marad, amikor a társított érzékelő aktivitást jelez.",
        "pairingResultWakeDuration": "Ébren tartás időtartama a párosítás eredménye után",
        "pathDesignedActiveBuzzersBuilt": "Ez az út a beépített oszcillátoros aktív zümmögőkhöz készült. Az ESP32 csak be- és kikapcsolja a zümmögőt a riasztási sípolások előállításához.",
        "pinMaxLength": "A PIN maximális hossza",
        "pinPolicyArming": "PIN-szabályzat élesítéshez",
        "pinPolicyDisarming": "PIN-szabályzat hatástalanításhoz",
        "pinoutPreview13Discrete": "Érintkezőkiosztás előnézete 1–3 egyedi LED-hez",
        "pinsColumnsThenRows": "Az 1–{{count}}. érintkezőket oszlopként kezeli a rendszer, majd a {{start}}–{{end}}. érintkezőket sorként.",
        "pinsColumnsThenRows_one": "Az 1–{{count}}. érintkezőket oszlopként kezeli a rendszer, majd a {{start}}–{{end}}. érintkezőket sorként.",
        "pinsRowsThenColumns": "Az 1–{{count}}. érintkezőket sorként kezeli a rendszer, majd a {{start}}–{{end}}. érintkezőket oszlopként.",
        "pinsRowsThenColumns_one": "Az 1–{{count}}. érintkezőket sorként kezeli a rendszer, majd a {{start}}–{{end}}. érintkezőket oszlopként.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Föld",
        "pn532OutputEsp32ControllerInput": "PN532 kimenete az ESP32-vezérlő bemenetére.",
        "pn532SpiClock": "PN532 SPI-órajel",
        "pn532SpiWiring": "PN532 SPI-bekötés",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (ellenőrizd a lapodat)",
        "presetsLimitedVerifiedEsphomeDriver": "Az előbeállítások az ellenőrzött ESPHome meghajtó-/buszkombinációkra korlátozódnak, nem általános kereskedelmi nevekre.",
        "previewShowsCurrentDisplayBus": "Az előnézet a kijelzőbusz aktuális bekötését és a kezelt RUBISE-érzékelőkhöz rendelt LED-helyek térképét mutatja.",
        "previewShowsPhysicalReceiverWiring": "Az előnézet csak a vevő fizikai bekötését mutatja.",
        "quickVisualCheckBeforeSaving": "Gyors vizuális ellenőrzés mentés vagy flashelés előtt. Megmutatja az aktuális érintkezőtervet, a csatlakozók sorrendjét és az opcionális modulokat.",
        "rc522GndGround": "RC522 GND -> Föld",
        "rc522ResetNotConnected": "RC522 RESET -> Nincs csatlakoztatva",
        "rc522Vcc3v3": "RC522 VCC -> csak 3V3",
        "readsIso14443NfcTags": "ISO 14443-A NFC-címkéket olvas, és minden UID-t elküld a RUBISE hitelesítőkezelőjének.",
        "recommendedAlternativeRc522Rc522Pn532": "Ajánlott alternatíva az RC522 helyett. Az RC522 és a PN532 kölcsönösen kizárják egymást ugyanabban a paneldefinícióban.",
        "recommendedDefaultGpio4DataCommon": "Ajánlott alapérték: használd a GPIO4-et a DATA-hoz a gyakori ESP32 relé-buildeknél. Az előnézet a generátor aktuális választását követi.",
        "recommendedGpios": "Ajánlott GPIO-k használata",
        "recommendedGpiosMirrorKnownGood": "Az ajánlott GPIO-k a korábbi vezérlő bevált elrendezését tükrözik. Módosítsd őket, ha a bekötésed eltér.",
        "recommendedGpiosPreselectedWorkingBaseline": "Az ajánlott GPIO-k előre ki vannak választva egy működő kiindulópontért. Bármelyiket módosíthatod a bekötésedhez igazítva.",
        "recommendedHomeAssistantAllowsAction": "Ajánlott. Ha a Home Assistant PIN nélküli műveletet enged, küldés előtt kérj egy # lenyomást a véletlen aktiválás elkerüléséhez.",
        "redLed": "Piros LED",
        "relayConnectionCaption": "Az előnézet csak a vevő fizikai csatlakozását mutatja: DATA -> {{pin}}, valamint 3V3 és GND.",
        "relayManagerCompat": "A generált relé-impulzussorozatok a(z) {{burst}} útvonalon mennek, a csomópont a(z) {{ping}} üzenettel jelentkezik be, a relé pedig a(z) {{outgoing}} útvonalat teszi elérhetővé a kezelő által vezérelt szinkronizáláshoz. A relé aktuális szerepprofilja: bejövő {{incoming}}.",
        "relayV3SendsRawRf": "A relé nyers RF-impulzussorozatokat küld a beépített RF Bridge kezelt útján.",
        "relayV3WorkflowOpenedRegenerate": "Az eszköz fájlja meg van nyitva. Generáld újra, nézd át, és flasheld az eszközt.",
        "relayWiringGuide": "Relé bekötési útmutatója",
        "relayWiringPreview": "Relé bekötésének előnézete",
        "requireConfirmationPinFreeActions": "Megerősítés megkövetelése PIN nélküli műveletekhez",
        "resolvedSpiBus": "SPI-busz feloldva: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-impulzussorozat érkezett",
        "rfBurstTarget": "RF-impulzussorozat célja",
        "rfReceiverGpio": "RF-vevő GPIO-ja",
        "routingLegend": "Vezetés jelmagyarázata",
        "rowsFirst": "először a sorok",
        "rowsFirst2": "Először a sorok",
        "rubisePanelSetting": "A RUBISE-panel beállításának használata",
        "saveBeforeGenerating": "Mentsd a modult a YAML generálása előtt, hogy a felcserélt leképezés kerüljön exportálásra.",
        "savedModuleUsedOptionalSecrets": "Ezzel a modullal együtt mentődik, és az opcionális secrets.yaml-előnézetben használatos.",
        "savedModuleWrittenDirectlyMain": "Ezzel a modullal együtt mentődik, és közvetlenül a fő YAML-ba íródik.",
        "screenText": "Szöveg a képernyőn",
        "seconds": "Másodperc",
        "secretsModeExplainer": "A secrets.yaml mód tisztán tartja az eszköz fő YAML-ját, és az ESPHome secrets.yaml-jában tárolt nevekre hivatkozik. Az egyszerű mód a kulcsok és jelszavak tényleges értékeit közvetlenül a generált YAML-ba írja.",
        "secretsModeKeepsMainYaml": "A titokmód tisztán tartja a fő YAML-t, és megfelelő secrets.yaml-előnézetet tud generálni. Az egyszerű mód az érzékeny értékeket közvetlenül az eszköz YAML-jába írja.",
        "secretsYamlKeyFallbackProvisioning": "A secrets.yaml kulcsa a tartalék beállítási hozzáférési pont jelszavához. Az ESPHome-/WPA-jelszavaknak legalább 8 karakter hosszúnak kell lenniük.",
        "secretsYamlKeyUsedEsphome": "A secrets.yaml kulcsa, amelyet az ESPHome az API-titkosításhoz használ.",
        "secretsYamlKeyUsedLegacy": "A secrets.yaml kulcsa, amelyet a régi ESPHome OTA-jelszóhoz használ a rendszer.",
        "selectGpio": "GPIO kiválasztása",
        "selectManagedSensor": "Kezelt érzékelő kiválasztása",
        "sendWithoutPin": "Küldés PIN nélkül",
        "sensorEventRepeatInterval": "Érzékelőesemények ismétlési időköze",
        "sensorEventWakeDuration": "Ébren tartás időtartama érzékelőeseményenként",
        "sensorLeds": "Érzékelő-LED-ek",
        "sensorOfType": "{{type}} típusú érzékelő",
        "sensorWakeDuration": "Ébren tartás időtartama érzékelőnként",
        "sentUpstreamHomeAlarm": "elküldve a RUBISE-nak",
        "setHardwareSwitchesJumpersSpi": "Állítsd a hardverkapcsolókat/jumpereket SPI módba a bekapcsolás előtt",
        "setPn532BoardSwitchesJumpers": "Állítsd a PN532 lap kapcsolóit vagy jumpereit SPI módba a bekapcsolás előtt. Tartsd be az éppen az általad használt modulra nyomtatott feszültségkövetelményeket.",
        "setupApPasswordValue": "Beállítási hozzáférési pont jelszavának értéke",
        "setupApSecretName": "Beállítási hozzáférési pont titkának neve",
        "setupApSecurity": "Beállítási hozzáférési pont biztonsága",
        "shownHomeAssistantUsedSetup": "Megjelenik a Home Assistantban, és a beállítási hozzáférési pont nevéhez használatos.",
        "showsTimeAlarmStateMost": "Megmutatja az időt, a riasztás állapotát és egy kezelt érzékelő legutóbbi aktivitását.",
        "signalFlow": "Jelfolyam",
        "singleColumnLayoutShownSmaller": "Kisebb érzékelőcsoportoknál az egyoszlopos elrendezés látható.",
        "singleLedsShownStandardTwo": "Az egyedi LED-ek szabványos, kétérintkezős alkatrészként jelennek meg. A tápellátás és a közös visszavezetés csak az érintkezőkiosztásban látszik, és nincs vezetve.",
        "spiDisplayHeader": "SPI-kijelző fejléce",
        "startupMessageDuration": "Indítási üzenet időtartama",
        "startupScreenDuration": "Indítási képernyő időtartama",
        "stateChangeRepeatInterval": "Állapotváltozások ismétlési időköze",
        "stateCheckerCaption": "Az állapotellenőrző minden LED-helyet egy kezelt RUBISE-érzékelőhöz rendel, így az eszközön lévő panel az érzékelőkezelő tényleges azonosítóit tükrözi rögzített nevek helyett.",
        "stateCheckerReusesVerifiedDisplay": "Az állapotellenőrző újrahasznosítja a riasztópanel ellenőrzött kijelző-előbeállításainak listáját, de itt csak a kijelző- és kimeneti funkciók generálódnak.",
        "stateCheckerUsesManagedSensor": "Az állapotellenőrző a kezelt RUBISE-érzékelők azonosítóit használja. Rendeld hozzá az érzékelőket ebben a generátorban ahelyett, hogy a sensor_1, sensor_2 stb. értékeket rögzítenéd.",
        "stateCheckerWiringGuide": "Állapotellenőrző bekötési útmutatója",
        "stateCheckerWiringPreview": "Állapotellenőrző bekötésének előnézete",
        "stateHeartbeatWakeDuration": "Ébren tartás időtartama állapot-heartbeatenként",
        "stateUpdateWakeDuration": "Ébren tartás időtartama állapotfrissítésenként",
        "stateWakeDuration": "Ébren tartás időtartama állapotonként",
        "switchBetweenSecondsMillisecondsEditing": "Válts másodperc és ezredmásodperc között a kijelző- és LED-időzítések szerkesztésekor.",
        "taggedBlue": "Kékként címkézve",
        "taggedGreen": "Zöldként címkézve",
        "taggedRed": "Pirosként címkézve",
        "theseLabelsFeedStraightGenerated": "Ezek a címkék közvetlenül táplálják a generált kijelző-lambdát, így az exportálás után a YAML kézi szerkesztése nélkül módosíthatod a panelszövegeket.",
        "theseLabelsFeedStraightGenerated2": "Ezek a címkék közvetlenül táplálják az állapotellenőrző generált kijelző-lambdáját, így az exportálás után a YAML kézi szerkesztése nélkül testreszabhatod a panelszövegeket.",
        "timingEditorUnits": "Időzítésszerkesztő mértékegységei",
        "timingValuesStoredMillisecondsCan": "Az időzítések ezredmásodpercben tárolódnak. Itt másodpercben vagy nyers ezredmásodpercben szerkesztheted őket.",
        "timingsOptionalDisplayWordingState": "Opcionális időzítések és kijelzőszövegek az állapotellenőrző panelhez.",
        "transistorDriverStage5vActive": "Aktív 5 V-os zümmögőkhöz használj tranzisztort vagy meghajtófokozatot. A generátor ugyanazt a GPIO-logikát tartja meg, de a hardverútnak pufferelve kell lennie.",
        "triggerRepeatInterval": "Kioldás ismétlési időköze",
        "triggeredWakeDuration": "Ébren tartás időtartama kioldásonként",
        "uartLinesCrossEsp32Tx": "Az UART-vonalak keresztezik egymást: ESP32 TX → olvasó RX, és olvasó TX → ESP32 RX. Használj közös földet, és azt a feszültséget, amelyet az olvasó pontos modellje megkövetel.",
        "unassigned": "Nincs hozzárendelve",
        "upThreeSeparateSingleColor": "Legfeljebb három független, egyszínű LED-et használj. Ha pirosnak, zöldnek és kéknek címkézed őket, különálló RGB-jelzőként viselkednek.",
        "usedGenerateOptionalSecretsYaml": "Az opcionális secrets.yaml-előnézet generálásához használatos. Megadás esetén legalább 8 karakter hosszú legyen.",
        "usedGenerateOptionalSecretsYaml2": "Az opcionális secrets.yaml-előnézet generálásához használatos.",
        "usedOledDisplayBus": "Az OLED-kijelző buszához használatos.",
        "useful3x3KeypadsPanelsDedicated": "Hasznos 3x3-as billentyűzetekhez vagy dedikált Otthon/Távol/Hatástalanítás gombokkal rendelkező panelekhez.",
        "usesEsphomeFingerprintGrowOver": "Az ESPHome fingerprint_grow összetevőjét használja UART-on keresztül. A regisztrációt és a hitelesítést központilag a hitelesítőkezelő végzi.",
        "vcc3v3GndGroundIrq": "VCC: csak 3V3 · GND: Föld · IRQ: Nincs csatlakoztatva",
        "visualGuideDisplayBusSensor": "Vizuális útmutató a kijelzőbuszhoz és a generátorban jelenleg hozzárendelt érzékelő-LED-kimenetekhez.",
        "visualGuideEsp32RelayBoard": "Vizuális útmutató az ESP32 relélaphoz és az RF-vevő bekötéséhez.",
        "wakeDisplayShowState": "Kijelző felébresztése / állapot megjelenítése",
        "wiringBoardPins": "A lap lábai",
        "wiringBoardPinsHelp": "Számolja meg a lábakat a lap két szélén, és válassza ki itt ugyanazt a számot.",
        "wiringBuiltInScreen": "A lapra építve, nincs mit csatlakoztatni.",
        "wiringChoiceCaution": "{{net}}, maga az ESP32 is használja",
        "wiringChoiceSwap": "{{net}}, csere ezzel: {{pin}}",
        "wiringChoosePin": "Láb kiválasztása",
        "wiringClear": "Pipák törlése",
        "wiringFit": "Ablakhoz igazítás",
        "wiringFixAll": "Összes javítása",
        "wiringFixMove": "Áthelyezés ide: {{pins}}",
        "wiringFixScreen": "E lábak használata",
        "wiringFixUse": "Használat: {{pins}}",
        "wiringGenericBoard": "A RUBISE nem tudja, hol vannak ezen a lapon a lábak, ezért csak a használtakat sorolja fel. A lapra nyomtatott nevek a mérvadók.",
        "wiringIntro": "Egy vezetékre, lábra vagy alkatrészre mutatva követhető a kapcsolat. Az elkészült kapcsolatok kipipálhatók.",
        "wiringIssueBoot": "Az ESP32 induláskor ezeket a lábakat is ellenőrzi: {{pins}}. Ha a lap mindent csatlakoztatva nem indul el, helyezze át az egyiket másik lábra.",
        "wiringIssueBuiltIn": "A lap kijelzője rögzített lábakra van kötve, ezért a beállításoknak egyezniük kell: {{pins}}.",
        "wiringIssueConflict": "{{pin}} többször is használatban van: {{parts}}.",
        "wiringIssueConsole": "Az USB-kapcsolat ezeket a lábakat is használja: {{pins}}. Az USB-s feltöltés sikertelen lehet, amíg valami csatlakozik hozzájuk.",
        "wiringIssueFlash": "{{pin}} az ESP32 saját memóriájához tartozik, ezért nem használható.",
        "wiringIssueInputOnly": "{{pin}} csak jeleket tud olvasni, ezért nem vezérelheti ezt: {{parts}}.",
        "wiringIssueMissing": "{{pin}}: még nincs láb kiválasztva.",
        "wiringIssueNoPull": "{{pin}}: az ESP32-ben ehhez nincs belső fel- vagy lehúzó ellenállás, ezért kézzel kellene beépíteni egyet ehhez: {{parts}}.",
        "wiringIssueNotOnBoard": "{{pin}} nincs a lap lábai között.",
        "wiringIssueOctal": "A bővített memóriájú lapok (a modul neve R8 vagy R16 végű) erre ezeket a lábakat használják: {{pins}}. Ellenőrizze a sajátját, mielőtt bármit ide csatlakoztat.",
        "wiringMove": "{{pin}} jelenleg itt van: {{net}}. Az áthelyezéshez válasszon egy világító lábat. A zöld lábak szabadok. A narancssárgákat egy másik vezeték foglalja, amely ilyenkor helyet cserél, vagy második feladatuk van az ESP32-n.",
        "wiringMoveMissing": "{{pin}}: még nincs láb kiválasztva. Válasszon a világító lábak közül.",
        "wiringMoveNone": "Ezen a lapon nincs másik megfelelő láb ehhez: {{pin}}.",
        "wiringMoveTo": "Áthelyezés ide",
        "wiringNeedBaseResistor": "1 kΩ-os ellenállás a tranzisztorhoz",
        "wiringNeedBreadboard": "Próbapanel vagy forrasztható panel",
        "wiringNeedButton": "Nyomógomb",
        "wiringNeedBuzzer3": "Aktív zümmögő, 3,3 V",
        "wiringNeedBuzzer5": "Aktív zümmögő, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω-os ellenállás a LED-ekhez",
        "wiringNeedPullResistor": "10 kΩ-os ellenállás a belső ellenállás nélküli lábakhoz",
        "wiringNeedRgbAnode": "RGB LED, közös anódos",
        "wiringNeedRgbCathode": "RGB LED, közös katódos",
        "wiringNeedTransistor": "NPN tranzisztor, például BC547 vagy 2N2222",
        "wiringNeedUsb": "USB-kábel, amely nemcsak tápot, hanem adatot is továbbít",
        "wiringNeedWires": "Átkötő vezetékek, lehetőleg néhány tartalékkal",
        "wiringNeeds": "Szükséges alkatrészek",
        "wiringNoFreePin": "Ehhez nem maradt szabad láb. Kapcsoljon ki egy alkatrészt, vagy használjon több lábbal rendelkező lapot.",
        "wiringNotConnected": "Nincs csatlakoztatva",
        "wiringPinCount": "{{count}} láb",
        "wiringPlaceLeft": "A lap bal széle, {{hole}}. láb az antenna felőli végtől",
        "wiringPlaceLeftInner": "Bal oldal, belső sor, {{hole}}. láb az antenna felőli végtől",
        "wiringPlaceRight": "A lap jobb széle, {{hole}}. láb az antenna felőli végtől",
        "wiringPlaceRightInner": "Jobb oldal, belső sor, {{hole}}. láb az antenna felőli végtől",
        "wiringPreview": "Bekötés előnézete",
        "wiringPrint": "Nyomtatás",
        "wiringPrintCheck": "Ellenőrizendő, mielőtt bármit csatlakoztat",
        "wiringPrintPart": "Alkatrész",
        "wiringPrintPin": "Az alkatrész lába",
        "wiringPrintPlace": "Hol található",
        "wiringPrintProblems": "Oldja meg ezeket a problémákat, mielőtt bármit csatlakoztat",
        "wiringPrintTarget": "Ide csatlakozik",
        "wiringPrintWires": "Kapcsolatok",
        "wiringProgress": "{{done}} / {{total}} csatlakoztatva",
        "wiringRail": "{{net}} sín",
        "wiringRailHint": "A sín a próbapanel egy hosszú sora vagy egy kis sorkapocs. A lapról egyetlen vezeték táplálja, és minden {{net}} csatlakozást igénylő alkatrész erre kapcsolódik.",
        "wiringRails": "Tápsínek",
        "wiringResistor": "Színenként egy 220–330 Ω-os soros ellenállás",
        "wiringSave": "Kép mentése",
        "wiringStepBack": "Vissza",
        "wiringStepCount": "{{step}}. vezeték, összesen {{total}}",
        "wiringStepDone": "Kész, következő",
        "wiringStepPower": "A vezetékek csatlakoztatása közben a lap ne kapjon tápot.",
        "wiringStepSkip": "Kihagyás",
        "wiringSteps": "Bekötés lépésről lépésre",
        "wiringStepsFinished": "Minden csatlakoztatva",
        "wiringStepsFinishedHelp": "A lap bedugása előtt ellenőrizze még egyszer, hogy egyetlen 3V3 vagy 5V vezeték sem ér a GND-hez.",
        "wiringStepsLeave": "Minden megjelenítése",
        "wiringTick": "{{part}}: {{pin}} ide: {{target}}",
        "wiringTransistor": "NPN tranzisztor szükséges, például BC547 vagy 2N2222. A lábak sorrendje (C, B, E) típusonként eltér, ezért ellenőrizni kell.",
        "wiringUartCross": "TX és RX keresztezve a modul és a lap között",
        "wiringVoltageChoice": "Ellenőrizze a modult: van, amelyik 3,3 V-ot, és van, amelyik 5 V-ot igényel.",
        "wiringWhichBoard": "A lap típusa",
        "wiringWhichBoardHelp": "Ezzel az azonosítóval többféle kialakítású lap létezik. Válassza ki a sajátjához hasonlót.",
        "wiringZoomIn": "Nagyítás",
        "wiringZoomOut": "Kicsinyítés",
        "writePlainValuesYaml": "Egyszerű értékek írása a YAML-ba",
        "writtenDirectlyMainYaml": "Közvetlenül a fő YAML-ba íródik.",
        "writtenDirectlyMainYamlMust": "Közvetlenül a fő YAML-ba íródik. Legalább 8 karakter hosszú legyen.",
        "yamlCopied": "YAML másolva.",
        "yamlGenerated": "YAML generálva.",
        "messages": {
          "state_checker_startup": {
            "title": "Indítás és nyugalmi állapot",
            "description": "Megnyitja a kijelzőn megjelenő szöveget, amíg a kijelző indul, az időre vár, vagy le van választva a Home Assistantról.",
            "fields": {
              "startup_title": {
                "label": "Indítási cím",
                "help": "Felső fejléc indítás közben."
              },
              "startup_line1": {
                "label": "1. indítási sor",
                "help": "Fő indítási sor, amíg az ellenőrző online állapotba kerül."
              },
              "startup_line2": {
                "label": "2. indítási sor",
                "help": "Másodlagos indítási sor a fejléc alatt."
              },
              "no_time": {
                "label": "Hiányzó idő címkéje",
                "help": "Akkor jelenik meg, ha az ellenőrzőnek még nincs érvényes órája."
              },
              "ha_off": {
                "label": "HA offline címkéje",
                "help": "Akkor jelenik meg, ha a Wi-Fi működik, de a HA API-ja offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Érzékelő- és riasztási fedőrétegek",
            "description": "Megnyitja az aktuális érzékelőaktivitás, a tartalék érzékelőnév, valamint az élesítési és visszaszámlálási üzenetek címkéit.",
            "fields": {
              "sensor_title": {
                "label": "Érzékelőesemény címe",
                "help": "Addig jelenik meg, amíg egy LED- vagy érzékelőesemény-fedőréteg aktív."
              },
              "sensor_fallback": {
                "label": "Tartalék érzékelőnév",
                "help": "Akkor használatos, ha a Home Assistant nem ad meg érzékelőnevet."
              },
              "alarm_fallback": {
                "label": "Tartalék riasztáscímke",
                "help": "Tartalék szöveg arra az esetre, ha egy kioldott riasztásnak nincs érzékelőcímkéje."
              },
              "pending_title": {
                "label": "Élesítés címe",
                "help": "Addig jelenik meg, amíg a rendszer az éles állapotig számlál vissza."
              },
              "entry_title": {
                "label": "Belépési késleltetés címe",
                "help": "Addig jelenik meg, amíg a belépési késleltetés visszaszámlál, és a riasztó még hatástalanítható."
              },
              "pending_default_mode": {
                "label": "Tartalék mód élesítéskor",
                "help": "Akkor használatos, ha az éles mód szövege hiányzik."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Párosítási üzenetek",
            "description": "Megnyitja a párosítás közben, valamint a sikeres, duplikált vagy sikertelen eredményekhez használt címkéket.",
            "fields": {
              "pairing_title": {
                "label": "Párosítás címe",
                "help": "Fejléc, amely addig jelenik meg, amíg a párosítási mód aktív."
              },
              "pairing_result_title": {
                "label": "Párosítás eredményének címe",
                "help": "Fejléc, amely a párosítás befejezésekor jelenik meg."
              },
              "pairing_success": {
                "label": "Sikeres párosítás szövege",
                "help": "Fő szöveg, amely sikeres párosításkor jelenik meg."
              },
              "pairing_duplicate": {
                "label": "Duplikált párosítás szövege",
                "help": "Fő szöveg, amely akkor jelenik meg, ha az érzékelő már ismert."
              },
              "pairing_fail": {
                "label": "Sikertelen párosítás szövege",
                "help": "Fő szöveg, amely sikertelen párosításkor jelenik meg."
              }
            }
          },
          "startup_idle": {
            "title": "Indítás és nyugalmi állapot",
            "description": "Megnyitja a panelen megjelenő szöveget, amíg a panel indul, az időre vár, vagy tétlen, de még nincs teljesen csatlakoztatva.",
            "fields": {
              "startup_title": {
                "label": "Indítási cím",
                "help": "Felső fejléc az indítási képernyő alatt."
              },
              "startup_line1": {
                "label": "1. indítási sor",
                "help": "Első fő sor, amíg a panel online állapotba kerül."
              },
              "startup_line2": {
                "label": "2. indítási sor",
                "help": "Másodlagos sor az indítási üzenet alatt."
              },
              "no_time": {
                "label": "Hiányzó idő címkéje",
                "help": "Akkor jelenik meg, ha a panelnek még nincs érvényes órája."
              },
              "ha_off": {
                "label": "HA offline címkéje",
                "help": "Akkor jelenik meg, ha a panel kap áramot, de a Home Assistant nincs csatlakoztatva."
              }
            }
          },
          "arming_pin": {
            "title": "Élesítés és PIN-kérések",
            "description": "Megnyitja a visszaszámláláshoz, a PIN-bevitelre való készenléthez és a helyi billentyűzetfolyamathoz használt szöveget.",
            "fields": {
              "pending_title": {
                "label": "Élesítés címe",
                "help": "Fejléc, amely addig jelenik meg, amíg a rendszer egy éles módig számlál vissza."
              },
              "entry_title": {
                "label": "Belépési késleltetés címe",
                "help": "Addig jelenik meg, amíg a belépési késleltetés visszaszámlál, és a riasztó még hatástalanítható."
              },
              "pending_default_mode": {
                "label": "Tartalék mód élesítéskor",
                "help": "Tartalék módszöveg, amely akkor jelenik meg, ha az adott éles mód nem érhető el."
              },
              "pin_ready_title": {
                "label": "PIN kész címe",
                "help": "Fejléc, amely a számjegyek beírása után jelenik meg, amikor a panel műveletre vár."
              },
              "pin_ready_detail": {
                "label": "PIN kész részlete",
                "help": "Kisebb súgósor, amely a PIN kész fejléc alatt jelenik meg."
              },
              "action_selected_title": {
                "label": "Kiválasztott művelet címe",
                "help": "Kis fejléc, amely egy élesítési vagy hatástalanítási művelet kiválasztása után jelenik meg, amikor a panel a hitelesítésre vár."
              },
              "pin_confirm_detail": {
                "label": "Megerősítés részlete",
                "help": "Kisebb súgósor, amely egy művelet kiválasztása után jelenik meg, általában arra kérve a felhasználót, hogy írja be a PIN-t, és # lenyomásával erősítse meg."
              },
              "pinless_confirm_detail": {
                "label": "Megerősítés részlete PIN nélkül",
                "help": "Súgósor, amely akkor jelenik meg, amikor egy PIN nélküli művelet megerősítésre vár."
              },
              "cmd_pin_entry": {
                "label": "PIN-bevitel címkéje",
                "help": "Parancsfedőréteg szövege, amely a számjegyek beírása közben jelenik meg."
              },
              "cmd_pin_ready": {
                "label": "PIN kész címkéje",
                "help": "Parancsfedőréteg szövege, amely akkor használatos, ha a billentyűzetfolyamat jelzi, hogy a PIN kész."
              }
            }
          },
          "sensor_alarm": {
            "title": "Érzékelő- és riasztási fedőrétegek",
            "description": "Megnyitja a címkéket, amelyek akkor használatosak, amikor érzékelőaktivitás, tartalék riasztási állapot vagy általános parancsfedőrétegek jelennek meg a képernyőn.",
            "fields": {
              "sensor_title": {
                "label": "Érzékelőesemény címe",
                "help": "Fejléc az aktuális érzékelő- vagy eseményfedőréteg felett."
              },
              "sensor_fallback": {
                "label": "Tartalék érzékelőnév",
                "help": "Akkor használatos, ha a Home Assistantból nem érhető el érzékelőnév."
              },
              "alarm_fallback": {
                "label": "Tartalék riasztáscímke",
                "help": "Tartalék címke, amelyet akkor használ a rendszer, ha a panelnek általános riasztásnévre van szüksége."
              },
              "command_title": {
                "label": "Parancs címe",
                "help": "Fejléc az ideiglenes parancs- vagy műveletüzenetek felett."
              }
            }
          },
          "pairing": {
            "title": "Párosítási üzenetek",
            "description": "Megnyitja a párosítási mód közben, valamint a sikeres, duplikált vagy sikertelen eredményekhez használt szöveget.",
            "fields": {
              "pairing_title": {
                "label": "Párosítás címe",
                "help": "Fejléc, amely addig jelenik meg, amíg a párosítási mód aktív."
              },
              "pairing_result_title": {
                "label": "Párosítás eredményének címe",
                "help": "Fejléc, amely a párosítás eredményének megjelenítésekor látszik."
              },
              "pairing_success": {
                "label": "Sikeres párosítás szövege",
                "help": "Fő eredményszöveg sikeres párosításnál."
              },
              "pairing_duplicate": {
                "label": "Duplikált párosítás szövege",
                "help": "Fő eredményszöveg, amikor az érzékelő már ismert."
              },
              "pairing_fail": {
                "label": "Sikertelen párosítás szövege",
                "help": "Fő eredményszöveg, amikor a párosítás sikertelen."
              }
            }
          },
          "commands": {
            "title": "Parancs- és műveletcímkék",
            "description": "Megnyitja a helyi visszajelzés rövid címkéit, amikor a panel felébred, csatlakozik, elveszíti a Wi-Fit, műveleteket hajt végre, vagy RFID-/ujjlenyomat-eseményeket olvas.",
            "fields": {
              "cmd_panel_ready": {
                "label": "A panel készen áll",
                "help": "Akkor jelenik meg, amikor a panel elindult és készen áll."
              },
              "cmd_waiting_for_ha": {
                "label": "Várakozás a HA-ra",
                "help": "Akkor jelenik meg, amikor egy parancs a Home Assistantra vár, vagy amikor az API-kapcsolat nem érhető el."
              },
              "cmd_ha_connected": {
                "label": "HA csatlakoztatva",
                "help": "Akkor jelenik meg, amikor a HA API-kapcsolata helyreállt."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi megszakadt",
                "help": "Akkor jelenik meg, amikor a panel elveszíti a Wi-Fi-kapcsolatot."
              },
              "cmd_cleared": {
                "label": "Bevitel törölve",
                "help": "Azután jelenik meg, hogy a Bevitel törlése művelet törölte a beírt PIN-t."
              },
              "cmd_disarm_first": {
                "label": "Figyelem: előbb hatástalanítsd",
                "help": "Akkor jelenik meg, amikor élesítést kísérelnek meg, miközben a riasztás ki van oldva."
              },
              "cmd_arm_home": {
                "label": "Élesítés otthon",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel az Élesítés otthon módot kéri."
              },
              "cmd_arm_away": {
                "label": "Élesítés távol",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel az Élesítés távol módot kéri."
              },
              "cmd_arm_night": {
                "label": "Élesítés éjszaka",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel az Élesítés éjszaka módot kéri."
              },
              "cmd_arm_vacation": {
                "label": "Élesítés szabadság",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel az Élesítés szabadság módot kéri."
              },
              "cmd_arm_custom_bypass": {
                "label": "Egyéni kihagyás",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel az egyéni kihagyást kéri."
              },
              "cmd_disarm": {
                "label": "Hatástalanítás",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel a Hatástalanítást kéri."
              },
              "cmd_pairing": {
                "label": "Párosítási művelet",
                "help": "Műveletcímke, amely akkor jelenik meg, amikor a panel elindítja a párosítást."
              },
              "cmd_no_action": {
                "label": "Nincs művelet",
                "help": "Akkor jelenik meg, amikor egy billentyű vagy gomb szándékosan úgy van leképezve, hogy ne csináljon semmit."
              },
              "cmd_rfid_tag": {
                "label": "RFID-címke",
                "help": "Akkor jelenik meg, amikor egy RFID-/NFC-címkét beolvasnak."
              },
              "cmd_finger": {
                "label": "Ujj beolvasása",
                "help": "Akkor jelenik meg, amíg az ujjlenyomat-olvasó ujjra vár."
              },
              "cmd_finger_ok": {
                "label": "Ujj felismerve",
                "help": "Akkor jelenik meg, amikor az ujjlenyomat-olvasó sikeres egyezést jelez."
              },
              "cmd_finger_fail": {
                "label": "Ujj nem ismerhető fel",
                "help": "Akkor jelenik meg, amikor az ujjlenyomat-olvasó azt jelzi, hogy nincs egyezés."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-vevőhíd, amely pufferelt 433 MHz-es impulzussorozatokat továbbít a Home Assistantnak.",
          "state_checker": "ESP32 riasztási aktivitáspanel érzékelőnként egy LED-del és közös állapotkijelzővel.",
          "alarm_panel": "ESP32 riasztópanel billentyűzettel és kijelzővel, opcionális gombokkal, RC522-vel és ujjlenyomat-olvasóval.",
          "credential_reader": "Különálló ESP32 NFC-/ujjlenyomat-olvasó opcionális helyi állapot-visszajelzéssel."
        }
      }
    },
    "validation": {
      "required": "Kötelező",
      "invalid": "Érvénytelen"
    },
    "dialogs": {
      "confirmDelete": "Törlés megerősítése",
      "confirm": "Megerősítés"
    },
    "notifications": {
      "title": "Értesítések",
      "general": {
        "label": "Általános",
        "shortcuts": {
          "title": "Parancsikonok",
          "devices": {
            "title": "Eszközök",
            "description": "Tekintse át az értesítési eszközöket és a hangerő-felülbírálás viselkedését.",
            "action": "Eszközök megnyitása"
          },
          "groups": {
            "title": "Csoportok",
            "description": "Értesítési csoportok létrehozása és karbantartása.",
            "action": "Csoportok megnyitása"
          },
          "rules": {
            "title": "Szabályok",
            "description": "Válassza ki, ki kapja az egyes riasztási eseményeket.",
            "action": "Szabályok megnyitása"
          },
          "escalation": {
            "title": "Eszkaláció",
            "description": "További célok értesítése, ha a riasztási vagy SOS-esemény megoldatlan marad.",
            "action": "Eszkaláció megnyitása"
          },
          "reminder": {
            "title": "Emlékeztető",
            "description": "A még riasztott állapotra vonatkozó emlékeztető értesítések beállítása.",
            "action": "Emlékeztető megnyitása"
          },
          "messageEditor": {
            "title": "Üzenetszerkesztő",
            "description": "Az értesítések szövegének testreszabása nyelvenként és eseményenként.",
            "action": "Üzenetszerkesztő megnyitása"
          },
          "actionable": {
            "title": "Műveletet kínáló értesítések",
            "description": "Lehetővé teszi, hogy a megbízható mobilértesítések biztonságos riasztási és SOS-műveleteket kínáljanak.",
            "action": "Műveletet kínáló értesítések megnyitása"
          }
        }
      },
      "devices": {
        "label": "Eszközök",
        "defaultMode": "Alapértelmezett értesítési mód",
        "defaultModeHelp": "Minden olyan értesítéstípusnál használatos, amelynek nincs saját módja ezen az eszközön, beleértve a Riasztás kiváltva és a Még riasztott emlékeztető értesítést. A soha nem módosított súlyossági viselkedés ezt a módot követi, és soha nem hangosabb.",
        "severity": {
          "warning": "Figyelmeztetés",
          "info": "Infó",
          "critical": "Kritikus",
          "emergency": "Vészhelyzet"
        },
        "severityBehavior": {
          "title": "Súlyossági viselkedés",
          "description": "Válassza ki, hogy az egyes súlyosságok néma, rezgéses vagy hangos értesítést küldjenek.",
          "osWarning": "A telefonos operációs rendszerek továbbra is alkalmazhatják saját hang- és fókuszszabályaikat, hacsak a hangerő-felülbírálás nincs engedélyezve.",
          "resetDefaults": "Alapértelmezések visszaállítása"
        },
        "volumeOverride": {
          "title": "Hangerő-felülbírálás",
          "description": "Kritikus értesítési adatcsomagokat használ a kiválasztott súlyosságokhoz, ha a tényleges mód Hang.",
          "allow": "Hangerő-/eszközfelülbírálás engedélyezése",
          "severities": "Felülbírált súlyosságok",
          "profile": "Felülbírálási profil",
          "profileCritical": "Kritikus értesítés",
          "profileAndroidAlarmStream": "Android riasztási adatfolyam",
          "profileIosCritical": "iOS kritikus riasztás",
          "warning": "Csak olyan riasztási súlyosságoknál engedélyezze, amelyeknek át kell törniük a normál eszközhangerő-viselkedést.",
          "test": "Kritikus tesztértesítés küldése",
          "testSent": "A tesztértesítés elküldve.",
          "testFailed": "A tesztértesítés sikertelen.",
          "lastTest": "Utolsó teszt részletei",
          "effectiveMode": "Tényleges mód",
          "overrideActive": "A felülbírálás aktív",
          "service": "Szolgáltatás",
          "payloadPreview": "Adatcsomag-előnézet",
          "platformUnknownChooseProfile": "A platform nem észlelhető. A megbízható felülbírálási viselkedéshez válassza ki kézzel az Android riasztási adatfolyamot vagy az iOS kritikus riasztást."
        },
        "platform": {
          "title": "Platform",
          "detected": "Észlelt platform",
          "effective": "Tényleges platform",
          "source": "Forrás",
          "confidence": {
            "label": "Megbízhatóság",
            "high": "Magas",
            "medium": "Közepes",
            "low": "Alacsony",
            "unknown": "Ismeretlen"
          },
          "override": "Platform felülbírálása",
          "auto": "Automatikus észlelés",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Ismeretlen / óvatos",
          "help": "Az automatikus észlelés a Home Assistant mobilalkalmazás metaadatait használja, ha elérhetők. Ha az észlelés téves, válassza ki kézzel az Androidot vagy az iOS-t.",
          "detectedAndroidRecommendation": "Ajánlott felülbírálási profil: Android riasztási adatfolyam.",
          "detectedIosRecommendation": "Ajánlott felülbírálási profil: iOS kritikus riasztás.",
          "unknownWarning": "A platform nem észlelhető. A megbízható felülbírálási viselkedéshez válassza ki kézzel az Android riasztási adatfolyamot vagy az iOS kritikus riasztást.",
          "profileMismatchWarning": "A kiválasztott profil nem egyezik az észlelt platformmal. A RUBISE ettől függetlenül tiszteletben tartja a kifejezett profilját.",
          "sources": {
            "mobile_app_device_info": "Mobilalkalmazás eszközinformációi",
            "mobile_app_entities": "Mobilalkalmazás-entitások",
            "service_name": "Notify szolgáltatás neve",
            "device_id": "Eszközazonosító",
            "manual": "Kézi felülbírálás",
            "auto": "Automatikus észlelés",
            "unknown": "Ismeretlen"
          }
        },
        "defaultModeClarification": "Az értesítéstípushoz választott mód mindig elsőbbséget élvez. Egyébként a riasztási, belépési késleltetési, élesítési és emlékeztető értesítések ezt az alapértelmezett módot használják, bármilyen súlyosságot állít is be az élesített mód vagy az Üzenetszerkesztő. Az SOS és az Érzékelőjelzés-szabályok az alábbi súlyossági viselkedést használják.",
        "receipts": {
          "title": "Companion átvételkövetés",
          "description": "Támogatás esetén kérje a Home Assistant Companion alkalmazást, hogy erősítse meg, a telefon megkapta ezt az értesítést. Ez nem bizonyítja, hogy a felhasználó elolvasta.",
          "automatic": "Automatikus",
          "request": "Mindig kérje",
          "disabled": "Letiltva"
        },
        "setupMoved": {
          "open": "Értesítési eszközök megnyitása",
          "enabled": "{{count}} engedélyezve",
          "enabled_one": "{{count}} engedélyezve",
          "removed": "{{count}} eltávolítva",
          "removed_one": "{{count}} eltávolítva",
          "total": "{{count}} aktív cél",
          "total_one": "{{count}} aktív cél",
          "title": "Az értesítési eszközök beállítása áthelyeződött",
          "help": "A csoportok, eseményszabályok, eszkalációs szabályzatok, Üzenetszerkesztő sablonok és az értesítési előzmények az Értesítésekben maradnak.",
          "description": "Az eszközfelderítés, a kézbesítési beállítások, a tesztelés, a javítás, a Companion biztonság és az eltávolítás mostantól együtt, az Eszközökben kezelhető."
        },
        "lockScreenPrivacy": {
          "full": "Teljes tartalom megjelenítése",
          "title": "Zárolási képernyő adatvédelme",
          "hide_sensitive": "Érzékeny részletek elrejtése",
          "generic": "Általános riasztási jelzés megjelenítése",
          "hide_names": "Felhasználó- és érzékelőnevek elrejtése",
          "duress": "A kényszerértesítések mindig diszkrét általános jelzést használnak, és soha nem tesznek közzé műveleteket vagy médiát.",
          "companionNote": "A Companion alkalmazásban ez a szöveg az egész jelzést felváltja, nem csak a zárolási képernyő nézetét, és az elrejtett jelzéseknek nincsenek gombjai vagy képei. A RUBISE-ra átállt telefon Companion-másolata is a szigorúbb RUBISE-beállítást követi.",
          "description": "Válassza ki, mit fedhet fel a RUBISE alkalmazás a telefon feloldása előtt. A hiteles értesítési postaláda változatlan."
        },
        "alarmPresentation": {
          "title": "Riasztás kiváltásának jelzése",
          "description": "Hogyan jeleníti meg ez az eszköz a kiváltott riasztást vagy SOS-t. A kényszerjelzések mindig diszkrétek maradnak.",
          "defaultsPanel": "A riasztópanelek teljes képernyős jelzéssel és a riasztószirénával indulnak.",
          "defaultsPersonal": "A személyes telefonok normál értesítéssel indulnak.",
          "style": "Jelzés stílusa",
          "styles": {
            "notification": "Értesítés",
            "full_screen": "Teljes képernyő, a zárolási képernyő felett"
          },
          "sound": "Hang",
          "sounds": {
            "default": "Ugyanaz, mint az értesítési beállítások",
            "alarm": "Riasztósziréna",
            "notification": "Értesítési hang",
            "vibrate": "Csak rezgés",
            "silent": "Néma"
          },
          "persistent": "Megtartás a kezelésig",
          "repeatSound": "A hang ismétlése a megnyitásig",
          "reset": "Alapértelmezések használata"
        },
        "actionInput": {
          "title": "Riasztási gombok",
          "description": "Hogyan erősíti meg ez a telefon az értesítésből a Hatástalanítást, a Sziréna elnémítását és a Téves riasztást. A riasztó PIN-je elegendő, még a zárolási képernyőről is.",
          "noScreenLock": "Ennek a telefonnak nincs képernyőzárja, ezért addig a PIN-billentyűzet használatos, amíg nem állít be egyet.",
          "methods": {
            "device_unlock": "A telefon feloldása (PIN nélkül)",
            "pin_keypad": "PIN-billentyűzet felugró ablak",
            "pin_reply": "A PIN beírása az értesítésben"
          }
        },
        "receives": {
          "title": "Mit kap ez az eszköz",
          "description": "Az egyes telefonok tulajdonosa ezeket a RUBISE alkalmazásban módosíthatja. A biztonsági jelzések és az Ön által mindig bekapcsoltnak jelölt jelzések nem kapcsolhatók ki.",
          "loadFailed": "A lista nem tölthető be. Próbálja újra.",
          "skipOwnActions": "Saját műveletek kihagyása",
          "skipOwnActionsHelp": "Ne értesítse ezt az eszközt, ha ő maga élesítette vagy hatástalanította a riasztót. A riasztások, az SOS és a hibák mindig megérkeznek.",
          "reasons": {
            "groups": "Innen: {groups}",
            "direct": "A szabályban megnevezve",
            "sensorRules": "A szabályokból: {rules}",
            "safety": "Biztonsági okból mindig bekapcsolva",
            "admin": "Mindig bekapcsolva (Ön állította be)",
            "opt_in": "Nem a csoportjainak küldve; a tulajdonos bekapcsolhatja",
            "rule_off": "A szabályokban kikapcsolva",
            "admins_only": "Csak a rendszergazdák kapcsolhatják be",
            "not_offered": "Nem kínálják fel ennek az eszköznek"
          },
          "viaPerson": "mint {{name}}"
        },
        "phoneSettings": {
          "title": "Ez a telefon a saját értesítési beállításait alkalmazza",
          "upToDate": "Naprakész a Home Assistanttal",
          "waiting": "Várakozás arra, hogy a telefon szinkronizálja a legújabb módosításokat"
        }
      },
      "groupTab": "Csoportok",
      "rules": "Szabályok",
      "reminder": "Emlékeztető",
      "enableNotifications": "Értesítések engedélyezése",
      "enableNotificationsHelp": "Lehetővé teszi, hogy a RUBISE Home Alarm értesítéseket küldjön a beállított célokra.",
      "noTargets": "Nincs beállított értesítési cél.",
      "silent": "Néma",
      "vibrate": "Rezgés",
      "sound": "Hang",
      "sameAsNotificationMode": "Ugyanaz, mint az értesítési mód",
      "customEventMeta": "Egyéni esemény: {{event}}",
      "notificationLanguage": "Értesítési nyelv",
      "delivery": "Kézbesítés",
      "deliveryHelp": "Ez a cél mobilértesítések helyett egyéni eseményeket küld.",
      "notificationMode": "Értesítési mód",
      "notificationModeHelp": "Szabályozza, hogyan kap értesítéseket ez az eszköz.",
      "escalation": "Eszkaláció",
      "escalationHelp": "Az értesítések ismétlése, amíg a riasztó aktív marad.",
      "repeatInterval": "Ismétlési időköz (másodperc)",
      "maxRepeats": "Legfeljebb ismétlés",
      "maxRepeatsHelp": "0 = ismétlés, amíg a riasztó már nem aktív.",
      "escalationOverride": "Eszkalációs mód",
      "virtualAllHelp": "Virtuális csoport, amely minden engedélyezett értesítési eszközt tartalmaz.",
      "builtInGroupHelp": "A RUBISE Home Alarm által kezelt beépített csoport.",
      "customGroupHelp": "Egyéni értesítési célcsoport.",
      "noDevices": "Nincsenek eszközök.",
      "noEnabledDevices": "Nincsenek engedélyezett eszközök.",
      "customGroups": "Egyéni csoportok",
      "customGroupsHelp": "Hozzon létre újrahasználható értesítési csoportokat a szabályokhoz.",
      "addGroup": "Csoport hozzáadása",
      "editGroup": "Csoport szerkesztése",
      "addNotificationGroup": "Értesítési csoport hozzáadása",
      "groupName": "Csoport neve",
      "groupNameRequired": "A csoport neve kötelező.",
      "internalKey": "Belső kulcs",
      "builtInFixedKey": "Ez a beépített csoport rögzített kulcsot használ.",
      "members": "Tagok",
      "noTargetsConfigured": "Nincs beállított cél.",
      "nobody": "Senki",
      "ruleHelp": "Válassza ki, mely csoportok vagy eszközök kapják az egyes eseménytípusokat.",
      "disabled": "letiltva",
      "enabled": "engedélyezve",
      "notifyGroups": "Csoportok értesítése",
      "stillTriggeredReminder": "Még riasztott állapotra vonatkozó tevékenységemlékeztető",
      "stillTriggeredReminderHelp": "A várakozási idő után emlékeztetőt küld, amíg a riasztó kiváltott állapotban marad. A tevékenységhez kötött emlékeztetőknél tartsa megkövetelve az új érzékelőtevékenységet, vagy kapcsolja ki az időzítős emlékeztetőkhöz.",
      "requireNewSensorEvent": "Új érzékelőtevékenység megkövetelése",
      "requireNewSensorEventHelp": "Ha engedélyezve van, az emlékeztetők csak a várakozási idő utáni új érzékelőtevékenység után kerülnek elküldésre. Kapcsolja ki, ha időzítős emlékeztetőket szeretne küldeni, amíg a riasztó kiváltott állapotban marad.",
      "useWatchdogDelay": "Az eseményindítási időkorlát használata várakozási időként",
      "useWatchdogDelayHelp": "Az élesített mód eseményindítási időkorlátját használja a tevékenységemlékeztető várakozási idejeként.",
      "customDelay": "Tevékenységemlékeztető várakozási ideje (másodperc)",
      "eventTypes": {
        "alarm_triggered": "Riasztás kiváltva",
        "alarm_armed": "Riasztó élesítve",
        "alarm_disarmed": "Riasztó hatástalanítva",
        "failed_pin": "Sikertelen PIN",
        "locked_out": "Fiók zárolva",
        "sensor_anomaly": "Érzékelő-rendellenesség",
        "sos_triggered": "SOS / kényszer",
        "entry_delay_started": "Belépési késleltetés elindult",
        "alarm_still_triggered_reminder": "A riasztás még kiváltva (emlékeztető)",
        "sensor_offline": "Érzékelő offline",
        "sensor_battery_low": "Az érzékelő akkumulátora alacsony",
        "sensor_tamper": "Érzékelő szabotálva",
        "sensor_alert": "Érzékelőjelzések",
        "armed_with_open_sensors": "Élesítve nyitott érzékelőkkel"
      },
      "groups": {
        "builtin": {
          "all": "Minden eszköz",
          "securityAdmin": "Biztonsági rendszergazda"
        }
      },
      "notifyGroupsLabel": "Csoportok értesítése",
      "modes": {
        "silent": "Néma",
        "vibrate": "Rezgés",
        "sound": "Hang"
      },
      "messageEditor": {
        "title": "Üzenetszerkesztő",
        "description": "Testreszabhatja az értesítések címeit és üzeneteit. A sablonok globálisan nyelvenként vagy egy adott értesítési eszközre felülbírálhatók. Ha egy egyéni sablon érvénytelen, a RUBISE biztonságos alapértelmezésekre tér vissza, így az értesítések soha nem blokkolódnak.",
        "enableCustomTemplates": "Egyéni üzenetsablonok engedélyezése",
        "enableCustomTemplatesHelp": "Letiltva a RUBISE minden értesítéshez a beépített nyelvi alapértelmezéseket használja.",
        "language": {
          "label": "Nyelv",
          "devicesUsing": "{count} eszköz használja ezt az értesítési nyelvet.",
          "impact": "A módosítások {count} eszközt érintenek, hacsak nincs saját eszközfelülbírálásuk."
        },
        "eventType": {
          "label": "Esemény típusa",
          "defaultDescription": "Sablon ehhez az értesítési eseményhez."
        },
        "editor": "Sablon",
        "titleField": "Cím",
        "messageField": "Üzenet",
        "subtitleField": "Alcím",
        "imageField": "Értesítési kép",
        "imageHelp": "Opcionális Home Assistant útvonal, amely /api/ vagy /local/ kezdetű. A RUBISE egy képet közvetlenül tölt le a bejelentkezett fiókkal; az átirányításokat, a nem támogatott típusokat és a 2 MB-nál nagyobb fájlokat elutasítja.",
        "imagePreview": "Kép: {path}",
        "advancedActions": "Opcionális műveletcímkék",
        "primaryAction": "Elsődleges művelet címkéje",
        "secondaryAction": "Másodlagos művelet címkéje",
        "actionLabelsHelp": "A műveletcímkék a támogatott értesítési platformokhoz mentődnek. Hagyja üresen az alapértelmezések öröklődéséhez.",
        "placeholders": {
          "title": "Elérhető helyőrzők",
          "description": "Kattintson egy helyőrzőre a másoláshoz. Csak a felsorolt helyőrzők engedélyezettek; az ismeretlen vagy nem biztonságos helyőrzőket az ellenőrzés elutasítja. A címzett számára érthető szöveghez használjon lefordított címke helyőrzőket, például {mode_label}, {alarm_state_label} és {severity_label}.",
          "translatedLabels": "Lefordított címkék",
          "translatedLabelsHelp": "Használja ezeket a riasztási állapotokhoz, módokhoz, súlyossághoz, érzékelőtípusokhoz, forrásokhoz, műveletekhez, eredményekhez és okokhoz a kiválasztott értesítési nyelven.",
          "namesAndIds": "Nevek és azonosítók",
          "namesAndIdsHelp": "Az eseményből származó nevek és azonosítók, például az érzékelő, zóna, felhasználó, incidens, szabály vagy ütemezés adatai.",
          "timing": "Időzítés",
          "timingHelp": "Az olvasható idő-helyőrzők, például a {duration_text} és a {remaining_text} a kiválasztott értesítési nyelvre vannak honosítva.",
          "rawAdvanced": "Nyers haladó értékek",
          "rawAdvancedHelp": "A nyers helyőrzők hasznosak lehetnek diagnosztikához vagy külső automatizálásokhoz, de tárolt azonosítókat jeleníthetnek meg, például armed_home.",
          "other": "Egyéb helyőrzők",
          "otherHelp": "Az ezen értesítési esemény által támogatott további biztonságos értékek."
        },
        "preview": {
          "title": "Előnézet",
          "action": "Üzenet előnézete",
          "ok": "Az előnézet rendben",
          "invalid": "Érvénytelen sablon"
        },
        "defaultPreview": "Nyelvi alapértelmezés",
        "customPreview": "Egyéni előnézet",
        "resetEvent": "Esemény visszaállítása",
        "resetLanguage": "Nyelv visszaállítása",
        "resetAll": "Minden sablon visszaállítása",
        "sendTest": "Teszt küldése",
        "testTarget": "Tesztcél",
        "selectTarget": "Válasszon eszközt vagy csoportot",
        "testHelp": "Tesztértesítést küld mintaeseményadatokkal. Az irányítás és a súlyossági viselkedés változatlan marad.",
        "testSent": "A tesztértesítés elküldve.",
        "saved": "Az értesítési sablon mentve.",
        "futureReady": "Ez az eseménytípus elérhető a sablonokhoz, de a jelenlegi csatorna még nem biztos, hogy kibocsátja.",
        "emergencyWarning": "Az SOS-, Kényszer- és riasztáskiváltási üzenetek vészhelyzeti üzenetek. Tartsa őket világosnak és felismerhetőnek.",
        "fallback": {
          "custom": "Egyéni sablon használatban",
          "languageDefault": "Nyelvi alapértelmezés használatban",
          "englishDefault": "Angol alapértelmezés használatban",
          "hardcoded": "Vészhelyzeti tartalék használatban"
        },
        "validation": {
          "empty_required": "Ez a mező kötelező ennél a vészhelyzeti eseménynél",
          "unsupported_syntax": "Csak egyszerű {name} helyőrzők támogatottak. A zárójelek, szögletes zárójelek, a | és a ; nem engedélyezettek.",
          "invalid_media_path": "Használjon biztonságos Home Assistant /api/ vagy /local/ képútvonalat",
          "media_placeholders_not_supported": "A képútvonalak nem tartalmazhatnak helyőrzőket",
          "unknown_placeholder": "Ismeretlen helyőrző",
          "sensitive_placeholder": "Az érzékeny helyőrzők nem engedélyezettek",
          "too_long": "A szöveg túl hosszú",
          "missing_recommended_placeholder": "Ajánlott helyőrző hiányzik",
          "critical_terms_missing": "A vészhelyzeti sablonoknak egyértelműen meg kell említeniük a vészhelyzet típusát",
          "target_required": "Válasszon tesztcélt",
          "save_failed": "A mentés sikertelen",
          "preview_failed": "Az előnézet sikertelen",
          "test_failed": "A teszt sikertelen",
          "invalid": "Érvénytelen sablon",
          "errorTitle": "Sablonhiba",
          "raw_duration_seconds": "Ez nyers másodperceket használ. A természetesebb értesítéshez használja a {duration_text} vagy a {remaining_text} helyőrzőt.",
          "raw_enum_placeholder": "Ez a helyőrző belső értéket szúr be. A lefordított értesítési szöveghez használja a megfelelő *_label helyőrzőt."
        },
        "importExport": "Importálás / exportálás",
        "importExportHelp": "Csak az egyéni felülbírálásokat exportálja. Az importok ellenőrzésre kerülnek, mielőtt lecserélik a jelenlegi felülbírálásokat.",
        "exportTemplates": "Sablonok exportálása",
        "importTemplates": "Sablonok importálása",
        "importJson": "Sablon JSON",
        "importInvalidJson": "A sablonimportnak érvényes JSON-nak kell lennie.",
        "importFailed": "A sablonimport sikertelen.",
        "importSucceeded": "A sablonimport befejeződött.",
        "loadFailed": "Az értesítési sablonok betöltése sikertelen.",
        "updateFailed": "Az értesítési sablonok frissítése sikertelen.",
        "resetFailed": "Az értesítési sablonok visszaállítása sikertelen.",
        "exportFailed": "A sablonexport sikertelen.",
        "scope": {
          "label": "Szerkesztés köre",
          "language": "Nyelv",
          "device": "Eszköz"
        },
        "device": {
          "label": "Eszköz",
          "fallback": "Az eszköz nyelve: {language}. Tartalék: eszközfelülbírálás, majd nyelvi felülbírálás, majd nyelvi alapértelmezés, majd angol alapértelmezés.",
          "inheritsLanguage": "Ez az eszköz jelenleg örökli az egyéni {language} sablont, amíg nem ment eszközfelülbírálást."
        },
        "titleTemplate": {
          "label": "Címsablon"
        },
        "bodyTemplate": {
          "label": "Üzenetsablon"
        },
        "resetDevice": "Eszköz visszaállítása",
        "fallbackChain": "Eszközfelülbírálás -> nyelvi felülbírálás -> nyelvi alapértelmezés -> angol alapértelmezés -> vészhelyzeti tartalék",
        "statusHelp": "A kiválasztott sablon automatikusan követi a tartaléklánc sorrendjét. Az érvénytelen egyéni szöveget a kézbesítéskor figyelmen kívül hagyja.",
        "actions": {
          "save": "Felülbírálás mentése",
          "reset": "Visszaállítás az alapértelmezésre",
          "test": "Tesztértesítés küldése",
          "import": "Sablonok importálása",
          "export": "Sablonok exportálása",
          "saveLanguageOverride": "Nyelvi felülbírálás mentése",
          "saveDeviceOverride": "Eszközfelülbírálás mentése",
          "resetThisEvent": "Ezen esemény visszaállítása",
          "resetSelectedLanguage": "A kiválasztott nyelv visszaállítása",
          "resetSelectedDevice": "A kiválasztott eszköz visszaállítása",
          "resetAllCustomTemplates": "Minden egyéni sablon visszaállítása"
        },
        "status": {
          "usingDefault": "Alapértelmezés használatban",
          "languageOverride": "Egyéni nyelvi felülbírálás aktív",
          "deviceOverride": "Egyéni eszközfelülbírálás aktív",
          "deviceAndLanguageOverride": "Az eszközfelülbírálás aktív; nyelvi felülbírálás is létezik",
          "inheritsLanguageOverride": "Nyelvi felülbírálás öröklése",
          "invalidIgnored": "Az érvénytelen felülbírálás figyelmen kívül hagyva",
          "unsavedChanges": "Mentetlen módosítások",
          "languageOverrideActive": "Egyéni nyelvi felülbírálás aktív",
          "deviceOverrideActive": "Egyéni eszközfelülbírálás aktív",
          "languageOverrideAvailable": "Nyelvi felülbírálás elérhető"
        },
        "errors": {
          "unknownPlaceholder": "Ismeretlen helyőrző",
          "noDevices": "Még nincs beállított értesítési eszköz. Eszközspecifikus üzenetfelülbírálások létrehozása előtt adjon hozzá értesítési eszközt.",
          "saveFailed": "A mentés sikertelen",
          "previewFailed": "Az előnézet sikertelen"
        },
        "confirmReset": {
          "title": "Visszaállítja az értesítési sablont?",
          "body": "Visszaállítja ezt a felülbírálást az örökölt alapértelmezésre? A kézbesítés a tartaléklánccal folytatódik.",
          "allBody": "Visszaállítja az összes egyéni értesítési sablont? A beépített nyelvi alapértelmezések megmaradnak."
        },
        "mode": {
          "languageTemplates": "Nyelvi sablonok",
          "deviceTemplates": "Eszközsablonok"
        },
        "languageList": {
          "title": "Nyelvi sablonok",
          "deviceCount": "{count} eszköz",
          "customCount": "{count} egyéni sablon",
          "usingDefaults": "Alapértelmezések használatban"
        },
        "deviceList": {
          "title": "Eszközsablonok",
          "customCount": "{count} eszközfelülbírálás",
          "usingInherited": "Nyelvi/alapértelmezett sablonok használatban"
        },
        "inheritedPreview": "Örökölt tartalék",
        "devicePreview": "Eszköz egyéni előnézete",
        "resetOptions": "Visszaállítási lehetőségek",
        "resetOptionsHelp": "A visszaállítási műveletek csak az egyéni felülbírálásokat távolítják el. A beépített alapértelmezések és az auditbiztos tartalékviselkedés elérhető marad.",
        "fallbackOrder": {
          "title": "Tartalék sorrend",
          "view": "Tartalék sorrend megtekintése",
          "deviceOverride": "Eszközfelülbírálás",
          "languageOverride": "Nyelvi felülbírálás",
          "languageDefault": "Nyelvi alapértelmezés",
          "englishDefault": "Angol alapértelmezés",
          "emergencyFallback": "Vészhelyzeti tartalék"
        },
        "warnings": {
          "title": "Sablonfigyelmeztetés",
          "saveAnyway": "Mentés mégis",
          "ignoreForTemplate": "Figyelmen kívül hagyás ennél a sablonnál",
          "insertPlaceholder": "{placeholder} beszúrása",
          "missingPlaceholder": {
            "title": "Ajánlott helyőrző hiányzik: {placeholder}",
            "description": "Ez a helyőrző a RUBISE lefordított riasztási állapotát vagy eseményértékét szúrja be, például Riasztás, Élesítve otthon vagy Hatástalanítva. Segíthet a címzetteknek megérteni, mi okozta az értesítést, de elhagyhatja, ha az egyéni megfogalmazása világosabb."
          },
          "emergencyClarity": {
            "title": "Vészhelyzeti érthetőségi figyelmeztetés",
            "description": "Ez az értesítés SOS-, kényszer-, pánik- vagy vészhelyzeti helyzetekhez használatos. Tegye egyértelművé a vészhelyzet típusát a címzett számára. Használhatja a {incident_type}, {source}, {time} helyőrzőket, vagy saját, világos megfogalmazást ezen a nyelven."
          },
          "rawEnumPlaceholder": {
            "title": "A(z) {placeholder} a tárolt értéket mutatja, nem a lefordított szöveget",
            "description": "Ez a belső értéket szúrja be, például armed_home. Használja a(z) {replacement} helyőrzőt, ha a címzetteknek az értesítési nyelvükön kell látniuk a szöveget."
          }
        },
        "stateLabels": {
          "title": "Állapotcímkék",
          "description": "A {alarm_state_label}, {mode_label} és {severity_label} a RUBISE lefordított címkéit használja a kiválasztott értesítési nyelven. A nyers helyőrzők, például a {mode}, haladó vagy diagnosztikai sablonokhoz elérhetők maradnak.",
          "triggered": "Riasztás",
          "armedHome": "Élesítve otthon",
          "armedAway": "Élesítve távol",
          "disarmed": "Hatástalanítva",
          "pending": "Függőben",
          "sosTriggered": "SOS / Kényszer kiváltva",
          "sosCleared": "SOS / Kényszer lezárva"
        },
        "unsaved": {
          "title": "Mentetlen sablonmódosítások",
          "body": "Mentetlen sablonmódosításai vannak. Mentse, vesse el őket, vagy mégse a szerkesztés folytatásához.",
          "save": "Mentés",
          "discard": "Elvetés",
          "cancel": "Mégse"
        },
        "actionLabels": {
          "acknowledge": "Tudomásulvétel",
          "arm": "Élesítés",
          "arm_now": "Élesítés most",
          "clear": "Lezárás",
          "clear_with_pin": "Lezárás PIN-nel",
          "disarm": "Hatástalanítás",
          "disarm_with_pin": "Hatástalanítás PIN-nel",
          "false_alarm": "Téves riasztás",
          "false_alarm_with_pin": "Téves riasztás (PIN)",
          "open": "Megnyitás művelet",
          "open_rubise": "RUBISE megnyitása",
          "silence": "Elnémítás művelet",
          "silence_siren": "Sziréna elnémítása",
          "silence_siren_with_pin": "Sziréna elnémítása (PIN)"
        },
        "delivery": {
          "title": "Kézbesítési viselkedés",
          "description": "Válassza ki, hogyan kézbesítődjön ez az esemény. Ez a néma, rezgéses, hangos és hangerő-felülbírálási viselkedést szabályozza, nem az üzenet szövegét.",
          "resolved": "Feloldott kézbesítés: {behavior} innen: {source}.",
          "preview": "Kézbesítés: {behavior} innen: {source}.",
          "guideTitle": "Kézbesítési viselkedés útmutatója",
          "guide": "Az Esemény alapértelmezése megtartja a RUBISE ajánlott viselkedését a kiválasztott értesítéstípushoz. Az Eszköz alapértelmezése az egyes célok alapértelmezett Néma, Rezgés vagy Hang módját használja. A súlyossági opciók az adott eszköz súlyossági viselkedési táblázatát használják, és hangerő-felülbírálást is használhatnak, ha az eszköz engedi.",
          "options": {
            "inherit": "Az esemény alapértelmezésének használata",
            "device_default": "Az eszköz alapértelmezett módjának használata",
            "info": "Infó",
            "warning": "Figyelmeztetés",
            "critical": "Kritikus",
            "emergency": "Vészhelyzet",
            "rule_severity": "A szabály súlyosságának használata"
          },
          "optionDescriptions": {
            "inherit": "A RUBISE alapértelmezett kézbesítési viselkedését használja ennél az eseménytípusnál.",
            "device_default": "Az egyes célerőforrás-eszközök alapértelmezett értesítési módját használja. Ez a szokásos riasztási életciklus-útvonal.",
            "info": "Infóként kézbesít, az egyes eszközök Infó súlyossági viselkedésével.",
            "warning": "Figyelmeztetésként kézbesít, az egyes eszközök Figyelmeztetés súlyossági viselkedésével.",
            "critical": "Kritikusként kézbesít, az egyes eszközök Kritikus súlyossági viselkedésével.",
            "emergency": "Vészhelyzetként kézbesít, az egyes eszközök Vészhelyzet súlyossági viselkedésével.",
            "rule_severity": "Az Érzékelőjelzés-szabály vagy az eseménykörnyezet által hordozott súlyosságot használja."
          },
          "sources": {
            "runtime_override": "előnézeti felülbírálás",
            "device_override": "eszközfelülbírálás",
            "language_override": "nyelvi felülbírálás",
            "event_default": "az esemény alapértelmezése",
            "safe_fallback": "biztonságos tartalék"
          },
          "testResult": "Az utolsó teszt ezt használta: {behavior} innen: {source}. Tényleges mód: {mode}. Hangerő-felülbírálás: {override}.",
          "ruleSeverityUnavailable": "A szabály súlyossága csak azoknál az értesítéstípusoknál jelenik meg, amelyek szabály- vagy eseménysúlyosságot hordoznak, például az Érzékelőjelzéseknél.",
          "recommendations": {
            "general": "Használja az esemény alapértelmezését, hacsak az eseménynek nincs szüksége tudatos kézbesítési felülbírálásra.",
            "alarm": "Riasztási életciklus-eseményekhez ajánlott: Az eszköz alapértelmezett módjának használata, így a riasztással kapcsolatos értesítések az egyes eszközök alapértelmezett értesítési módját követik.",
            "sos": "SOS / Kényszer eseményekhez ajánlott: Vészhelyzet súlyosság, hacsak egy néma kényszer szabályzat szándékosan csendben nem tartja a kézbesítést.",
            "sensorAlert": "Érzékelőjelzésekhez ajánlott: A szabály súlyosságának használata, így az egyes jelzésszabályok döntik el, hogy az értesítés infó, figyelmeztetés, kritikus vagy vészhelyzeti."
          },
          "selected": "Kiválasztva: {behavior}",
          "useEventDefaultWithValue": "Az esemény alapértelmezésének használata · {behavior}",
          "useInheritedWithValue": "Örökölt viselkedés használata · {behavior} innen: {source}",
          "fromSource": "{behavior} innen: {source}",
          "effective": "Tényleges: {behavior}",
          "sourceLabel": "Forrás: {source}",
          "behavior": {
            "inherit": "Örökölt viselkedés",
            "device_default": "Az eszköz alapértelmezett módja",
            "info": "Infó",
            "warning": "Figyelmeztetés",
            "critical": "Kritikus",
            "emergency": "Vészhelyzet",
            "rule_severity": "A szabály súlyossága"
          },
          "source": {
            "runtime_override": "Előnézeti felülbírálás",
            "device_override": "Eszközfelülbírálás",
            "language_override": "Nyelvi felülbírálás",
            "event_default": "Az esemény alapértelmezése",
            "rule_severity": "Érzékelőjelzés-szabály",
            "safe_fallback": "Biztonságos tartalék",
            "invalid_fallback": "Érvénytelen tartalék",
            "languageOverrideNamed": "{language} nyelvi felülbírálás",
            "deviceOverrideNamed": "{device} eszközfelülbírálás"
          },
          "receipts": {
            "title": "Companion átvétel megerősítése",
            "description": "Kérje a Home Assistant Companion alkalmazást, hogy erősítse meg, az értesítés elérte a mobileszközt. A nem támogatott célok továbbra is csak Home Assistant által elfogadottként jelennek meg.",
            "inherit": "Az eszköz- és előzménybeállítások használata",
            "request": "Átvételi megerősítés kérése",
            "disabled": "Átvételek ne legyenek kérve"
          },
          "modeSeverityInheritance": "A Riasztás kiváltva és a Még riasztott emlékeztető esetén az Öröklés az incidens indulásakor rögzített élesített mód súlyosságát használja. Az Üzenetszerkesztő kifejezett választása elsőbbséget élvez; az Eszköz alapértelmezésének kifejezett választása megkerüli a mód súlyosságát."
        },
        "testFailed": "A tesztértesítést nem sikerült elküldeni.",
        "rubise": {
          "deviceDeliveryNote": "Ez a telefon a RUBISE alkalmazást használja. A cím, a szöveg és a gombcímkék úgy jelennek meg, ahogy beírod őket. A súlyosság csak a kritikus és a vészhelyzet között választ; a hang, a rezgés és a hangerő-felülbírálás csak a Companion alkalmazással rendelkező telefonokra vonatkozik.",
          "companionBehavior": "A kiválasztott viselkedést követi: hang, rezgés, értesítési csatorna és hangerő-felülbírálás, ahol az eszköz megengedi.",
          "appBehavior": "Megjeleníti a címedet, a szövegedet és a gombjaidat. A riasztási, SOS- és kényszerértesítések mindig a riasztási csatornát használják, a súlyosság a kritikus és a vészhelyzet között választ, a kényszer pedig néma marad. A telefon saját értesítési beállításai diszkrétebbé tehetik az értesítéseket.",
          "lengthHint": "Felhőn keresztüli küldésnél a RUBISE alkalmazással rendelkező telefonok legfeljebb 128 bájt címet és 512 bájt szöveget jelenítenek meg.",
          "actionLengthHint": "Felhőn keresztüli küldésnél a RUBISE alkalmazással rendelkező telefonok legfeljebb 40 karaktert jelenítenek meg gombcímkénként.",
          "titleCut": "Ez a cím hosszabb 128 bájtnál, és felhőn keresztüli küldéskor le lesz rövidítve.",
          "bodyCut": "Ez a szöveg hosszabb 512 bájtnál, és felhőn keresztüli küldéskor le lesz rövidítve.",
          "speechNote": "A felolvasott értesítések, amelyek nem mondhatnak neveket, csak akkor használják a szövegedet, ha az nem tartalmaz személy-, érzékelő- vagy zónahelyőrzőt. Egyébként az alapértelmezett megfogalmazást használják.",
          "lockScreenNote": "Ha egy telefon elrejti az értesítések részleteit a zárolási képernyőn, a RUBISE alkalmazás ott az általános szövegét jeleníti meg ezen üzenet helyett.",
          "previewTitle": "RUBISE alkalmazás előnézete: {{device}}",
          "previewSeverity": "Megjelenítve mint: {{severity}}",
          "severity": {
            "emergency": "Vészhelyzet (riasztási csatorna)",
            "critical": "Kritikus (riasztási csatorna)",
            "high": "Magas prioritás",
            "app_default": "Az alkalmazás alapértelmezése"
          }
        },
        "textFallback": "Saját szöveg nélkül ez az esemény a(z) „{{event}}” eseményhez írt szöveget használja."
      },
      "messageEvents": {
        "alarmTriggered": "Riasztás kiváltva",
        "alarmDisarmed": "Riasztó hatástalanítva",
        "alarmArmed": "Riasztó élesítve",
        "alarmArmedHome": "Élesítés otthon",
        "alarmArmedAway": "Élesítés távol",
        "alarmArmedNight": "Élesítés éjszaka",
        "alarmArmedVacation": "Élesítés szabadság",
        "alarmArmedCustomBypass": "Élesítés egyéni kihagyással",
        "alarmPending": "Riasztás függőben",
        "entryDelay": "Belépési késleltetés",
        "exitDelay": "Kilépési késleltetés",
        "invalidPin": "Érvénytelen PIN",
        "failedPin": "Sikertelen PIN",
        "pinLockout": "PIN-zárolás",
        "lockedOut": "Rendszerzárolás",
        "sensorAlert": "Érzékelőjelzés",
        "zoneAlert": "Zónajelzés",
        "sosIncidentCreated": "SOS-incidens létrehozva",
        "sosIncidentCleared": "SOS-incidens lezárva",
        "duressIncidentCreated": "Kényszerincidens létrehozva",
        "duressIncidentCleared": "Kényszerincidens lezárva",
        "sosTriggered": "SOS / Kényszer kiváltva",
        "reminderAlarmActive": "Emlékeztető: a riasztó még aktív",
        "alarmStillActive": "A riasztó még aktív",
        "reminderSensorOpen": "Emlékeztető: az érzékelő még nyitva",
        "sensorAnomaly": "Érzékelő-rendellenesség",
        "rfBridgeSensorEvent": "RF Bridge érzékelőesemény",
        "rfBridgeWarning": "RF Bridge figyelmeztetés",
        "esphomePanelCommandResult": "ESPHome panelparancs eredménye",
        "vacationScheduleRun": "Szabadságütemezés futása",
        "alarmSchedulerRun": "Riasztóütemező futása",
        "actionScheduleRun": "Műveletütemezés futása",
        "alarmEscalation": "Riasztási eszkaláció",
        "sosEscalation": "SOS-eszkaláció",
        "duressEscalation": "Kényszereszkaláció",
        "alarmTriggeredActionable": "Riasztás kiváltva műveletekkel",
        "sosIncidentCreatedActionable": "SOS-incidens létrehozva műveletekkel",
        "duressIncidentCreatedActionable": "Kényszerincidens létrehozva műveletekkel",
        "notificationActionResult": "Értesítési művelet eredménye",
        "alarmActionDisarmAccepted": "Riasztó hatástalanítása elfogadva",
        "alarmActionDisarmRejected": "Riasztó hatástalanítása elutasítva",
        "sosActionClearAccepted": "SOS lezárása elfogadva",
        "sosActionClearRejected": "SOS lezárása elutasítva",
        "sosActionAcknowledgeAccepted": "SOS tudomásulvétele elfogadva",
        "sosActionAcknowledgeRejected": "SOS tudomásulvétele elutasítva",
        "notificationActionExpired": "Az értesítési művelet lejárt",
        "notificationActionNoLongerApplies": "Az értesítési művelet már nem érvényes",
        "alarmStillTriggeredReminder": "Emlékeztető: a riasztás még kiváltva",
        "alarmStillTriggeredReminderActionable": "Emlékeztető: a riasztás még kiváltva, műveletekkel",
        "sosStillActiveReminder": "Emlékeztető: az SOS még aktív",
        "sosStillActiveReminderActionable": "Emlékeztető: az SOS még aktív, műveletekkel",
        "duressStillActiveReminder": "Emlékeztető: a kényszer még aktív",
        "duressStillActiveReminderActionable": "Emlékeztető: a kényszer még aktív, műveletekkel",
        "entryDelayStarted": "Belépési késleltetés elindult",
        "entryDelayStartedActionable": "Belépési késleltetés elindult műveletekkel",
        "entryDelayActionDisarmAccepted": "Belépési késleltetés hatástalanítása elfogadva",
        "entryDelayActionDisarmRejected": "Belépési késleltetés hatástalanítása elutasítva",
        "phoneDepartureQuickArmPrompt": "Gyors élesítési kérés telefon távozásakor",
        "smartArmConfirmation": "Okos élesítés megerősítése",
        "phoneDepartureArmSuccess": "Sikeres élesítés telefon távozásakor",
        "phoneDepartureArmBlocked": "Blokkolt élesítés telefon távozásakor",
        "phoneDepartureArmFailed": "Sikertelen élesítés telefon távozásakor",
        "phoneDepartureArmSkipped": "Kihagyott élesítés telefon távozásakor",
        "armRequestAlreadyArmed": "Élesítési kérés, már élesítve",
        "sensorTamper": "Érzékelőszabotázs",
        "sensorOffline": "Érzékelő offline",
        "sensorBatteryLow": "Az érzékelő akkumulátora alacsony",
        "alarmActionSilenceAccepted": "Sziréna elnémítása elfogadva",
        "alarmActionSilenceRejected": "Sziréna elnémítása elutasítva",
        "armedWithOpenSensors": "Élesítve nyitott érzékelőkkel",
        "userAbsenceStarted": "Távollét elkezdődött",
        "userAbsenceEnded": "Távollét véget ért",
        "tagUsed": "Címke használva"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Akkor küldi, amikor a riasztó kiváltott állapotba lép.",
        "alarm_disarmed": "Akkor küldi, amikor a riasztót hatástalanítják.",
        "alarm_armed": "Akkor küldi, amikor a riasztót élesítik.",
        "alarm_armed_home": "Akkor küldi, amikor az Otthon módot élesítik.",
        "alarm_armed_away": "Akkor küldi, amikor a Távol módot élesítik.",
        "alarm_armed_night": "Akkor küldi, amikor az Éjszaka módot élesítik.",
        "alarm_armed_vacation": "Akkor küldi, amikor a Szabadság módot élesítik.",
        "alarm_armed_custom_bypass": "Akkor küldi, amikor az Egyéni kihagyás módot élesítik.",
        "alarm_pending": "Belépési vagy kilépési késleltetés alatt küldi.",
        "entry_delay": "Akkor küldi, amikor a belépési késleltetés elindul.",
        "exit_delay": "Akkor küldi, amikor a kilépési késleltetés elindul.",
        "invalid_pin": "Akkor küldi, amikor érvénytelen PIN-t adnak meg.",
        "failed_pin": "Akkor küldi, amikor egy PIN-kísérlet sikertelen.",
        "pin_lockout": "Akkor küldi, amikor a PIN-zárolás aktív.",
        "locked_out": "Akkor küldi, amikor a rendszer zárolva van.",
        "sensor_alert": "Akkor küldi, amikor egy Érzékelőjelzés-szabály kiváltódik.",
        "zone_alert": "Akkor küldi, amikor egy Zónajelzés-szabály kiváltódik.",
        "sos_incident_created": "Akkor küldi, amikor SOS-vészhelyzeti incidens jön létre.",
        "sos_incident_cleared": "Akkor küldi, amikor egy SOS-incidenst lezárnak.",
        "duress_incident_created": "Akkor küldi, amikor kényszer-PIN-t vagy kényszerforrást használnak.",
        "duress_incident_cleared": "Akkor küldi, amikor egy kényszerincidenst lezárnak.",
        "sos_triggered": "Akkor küldi, amikor SOS vagy kényszer kiváltódik.",
        "reminder_alarm_active": "Akkor küldi, amikor a riasztó még aktív, és az emlékeztetők engedélyezve vannak.",
        "alarm_still_active": "Akkor küldi, amíg a riasztó aktív marad.",
        "reminder_sensor_open": "Akkor küldi, amikor egy figyelt érzékelő nyitva marad.",
        "sensor_anomaly": "Akkor küldi, amikor a RUBISE érzékelő-rendellenességet jelent.",
        "rf_bridge_sensor_event": "Az RF Bridge érzékelőtevékenységi értesítésekhez küldi.",
        "rf_bridge_warning": "Az RF Bridge figyelmeztetési értesítésekhez küldi.",
        "esphome_panel_command_result": "Akkor küldi, amikor egy ESPHome panelparancs eredményt jelent.",
        "vacation_schedule_run": "Akkor küldi, amikor egy szabadságütemezés lefut.",
        "alarm_scheduler_run": "Akkor küldi, amikor egy riasztási ütemezés lefut.",
        "action_schedule_run": "Akkor küldi, amikor egy műveletütemezés lefut.",
        "alarm_escalation": "Akkor küldi, amikor a riasztási eszkaláció kiváltódik, miután a riasztó kiváltott állapotban maradt.",
        "sos_escalation": "Akkor küldi, amikor az SOS-eszkaláció kiváltódik, miután egy incidens aktív maradt.",
        "duress_escalation": "Akkor küldi, amikor a kényszereszkaláció kiváltódik, miután egy kényszerincidens aktív maradt.",
        "alarm_triggered_actionable": "Akkor küldi, amikor a riasztó kiváltott állapotba lép, és a műveletgombok engedélyezve vannak.",
        "sos_incident_created_actionable": "Akkor küldi, amikor SOS-vészhelyzeti incidens jön létre, és a műveletgombok engedélyezve vannak.",
        "duress_incident_created_actionable": "Akkor küldi, amikor kényszerincidens jön létre, és a műveletgombok engedélyezve vannak.",
        "notification_action_result": "Egy értesítési művelet elfogadása vagy elutasítása után küldi.",
        "alarm_action_disarm_accepted": "A művelet végrehajtó eszközének küldi, amikor az értesítésből való hatástalanítás sikeres.",
        "alarm_action_disarm_rejected": "A művelet végrehajtó eszközének küldi, amikor az értesítésből való hatástalanítást elutasítják.",
        "sos_action_clear_accepted": "A művelet végrehajtó eszközének küldi, amikor az SOS lezárása sikeres.",
        "sos_action_clear_rejected": "A művelet végrehajtó eszközének küldi, amikor az SOS lezárását elutasítják.",
        "sos_action_acknowledge_accepted": "A művelet végrehajtó eszközének küldi, amikor az SOS tudomásulvétele sikeres.",
        "sos_action_acknowledge_rejected": "A művelet végrehajtó eszközének küldi, amikor az SOS tudomásulvételét elutasítják.",
        "notification_action_expired": "Akkor küldi, amikor egy PIN nélküli értesítési művelet lejárt.",
        "notification_action_no_longer_applies": "Akkor küldi, amikor egy értesítési művelet már nem egyezik a jelenlegi riasztási vagy incidensállapottal.",
        "alarm_still_triggered_reminder": "Akkor küldi, amikor a riasztó kiváltott állapotban marad, és az emlékeztető értesítések engedélyezve vannak.",
        "alarm_still_triggered_reminder_actionable": "Akkor küldi, amikor a riasztó kiváltott állapotban marad, és az emlékeztető értesítések műveletgombokat tartalmaznak.",
        "sos_still_active_reminder": "Akkor küldi, amikor egy SOS-incidens aktív marad, és az emlékeztető értesítések engedélyezve vannak.",
        "sos_still_active_reminder_actionable": "Akkor küldi, amikor egy SOS-incidens aktív marad, és az emlékeztető értesítések műveletgombokat tartalmaznak.",
        "duress_still_active_reminder": "Akkor küldi, amikor egy kényszerincidens aktív marad, és az emlékeztető értesítések engedélyezve vannak.",
        "duress_still_active_reminder_actionable": "Akkor küldi, amikor egy kényszerincidens aktív marad, és az emlékeztető értesítések műveletgombokat tartalmaznak.",
        "entry_delay_started": "Akkor küldi, amikor egy védett érzékelő belépési késleltetést indít, mielőtt a riasztás teljesen kiváltódna.",
        "entry_delay_started_actionable": "Akkor küldi, amikor a belépési késleltetés elindul, és a műveletgombok engedélyezve vannak.",
        "entry_delay_action_disarm_accepted": "A művelet végrehajtó eszközének küldi, amikor a belépési késleltetés hatástalanítása sikeres.",
        "entry_delay_action_disarm_rejected": "A művelet végrehajtó eszközének küldi, amikor a belépési késleltetés hatástalanítását elutasítják.",
        "phone_departure_quick_arm_prompt": "A beállított távozási eszközre küldi, amikor egy profil Gyors élesítési jóváhagyást kér.",
        "smart_arm_confirmation": "Az élesítésre jogosult telefonoknak küldi, amikor egy okos élesítési eseményindító megerősítést kér.",
        "phone_departure_arm_success": "Akkor küldi, amikor egy telefontávozási élesítési kérés sikeres.",
        "phone_departure_arm_blocked": "Akkor küldi, amikor egy telefontávozási élesítési kérés blokkolva van, például mert a riasztó már élesítve van.",
        "phone_departure_arm_failed": "Akkor küldi, amikor egy telefontávozási élesítési kérés nem felel meg a szokásos ellenőrzésnek.",
        "phone_departure_arm_skipped": "Akkor küldi, amikor egy telefontávozási profil szándékosan kihagyja az élesítést vagy a kérést.",
        "arm_request_already_armed": "Akkor küldi, amikor egy élesítési kérést elutasítanak, mert a riasztó már élesítve van.",
        "sensor_tamper": "Akkor küldi, amikor egy MQTT-érzékelő szabotázst jelent.",
        "sensor_battery_low": "Akkor küldi, amikor egy MQTT-érzékelő alacsony akkumulátorszintet jelent.",
        "sensor_offline": "Akkor küldi, amikor egy MQTT-érzékelő offline állapotot jelent, vagy a felügyeleti idejénél hosszabb ideig nem küld üzenetet.",
        "alarm_action_silence_accepted": "A művelet végrehajtó eszközének küldi, amikor a sziréna értesítésből való elnémítása sikeres.",
        "alarm_action_silence_rejected": "A művelet végrehajtó eszközének küldi, amikor a sziréna értesítésből való elnémítása sikertelen.",
        "armed_with_open_sensors": "Akkor küldi, amikor a riasztó élesedik, miközben egy ajtó, ablak vagy érintkező még nyitva van.",
        "user_absence_started": "A távollévő személy saját telefonjaira küldi, amikor a távolléte elkezdődik, vagy a befejezési ideje megváltozik. Az until-text helyőrző az „eddig” szót és a befejezési időt adja, vagy az „amíg valaki be nem fejezi a távollétét” szöveget.",
        "user_absence_ended": "A személy saját telefonjaira küldi, amikor a távolléte véget ér vagy lejár.",
        "tag_used": "A rendszergazdák kapják, ha valaki olyan címkét használ, amelynél ez be van kapcsolva."
      },
      "actionable": {
        "title": "Műveletet kínáló",
        "description": "Adjon hozzá opcionális mobilértesítési gombokat a riasztási és SOS/Kényszer eseményekhez. A meglévő értesítések változatlanok maradnak, amíg ez le van tiltva.",
        "defaultOff": "Alapértelmezés szerint letiltva. Csak megbízható mobilalkalmazás-eszközökhöz engedélyezze. A PIN-védett műveletek érvényesek maradnak, és koppintáskor a jelenlegi riasztási vagy SOS-állapottal szemben kerülnek ellenőrzésre.",
        "enable": "Műveletet kínáló értesítések engedélyezése",
        "enableHelp": "Lehetővé teszi, hogy a RUBISE biztonságos műveletgombokat csatoljon a kiválasztott mobilértesítésekhez.",
        "openUri": "RUBISE URI megnyitása",
        "openUriHelp": "A RUBISE megnyitása művelet által használt URI, például /lovelace vagy egy irányítópult-útvonal.",
        "openRubise": "RUBISE megnyitása művelet megjelenítése",
        "requireUnlock": "Eszköz feloldásának megkövetelése, ha támogatott",
        "expiration": "A művelet legnagyobb kora (másodperc)",
        "expirationHelp": "Használjon 0-t időkorlát nélkül, vagy 60 és 604800 másodperc közötti értéket. A gomb egyszer használható, és csak addig működik, amíg ugyanaz az incidens, riasztási állapot, eszközhozzárendelés és felhasználói jogosultság továbbra is érvényes.",
        "display": {
          "title": "Műveletet kínáló értesítések megjelenítése",
          "description": "Szabályozza, hogyan jelennek meg a műveletet kínáló riasztási és SOS-értesítések a mobileszközökön. A felváltó módok csak a látható értesítést érintik; nem vonják vissza a régebbi PIN-védett műveleteket.",
          "mode": "Műveletet kínáló értesítések megjelenítési módja",
          "compatibility": "Kompatibilitási mód",
          "compatibilityDescription": "Megtartja a jelenlegi értesítési viselkedést. A legjobb kompatibilitás, és a meglévő rendszerek alapértelmezése.",
          "replace_per_incident": "Cseréje incidensenként",
          "replace_per_incidentDescription": "Riasztási vagy SOS-incidensenként egy látható, műveletet kínáló értesítést használ. A belépési késleltetés, a kiváltás, az emlékeztető és az eszkalációs frissítések felváltják az előző incidensértesítést a támogatott mobilalkalmazásokon.",
          "clear_then_replace": "Törlés, majd csere",
          "clear_then_replaceDescription": "Törli az előző látható incidensértesítést, mielőtt elküldi a frissítettet. Csak akkor használja, ha az Incidensenkénti csere nem megbízható az Android-eszközén.",
          "warning": "Ez csak az értesítés megjelenítését érinti. A régebbi értesítések PIN-védett műveletei továbbra is érvényes PIN-t igényelnek, és a jelenlegi riasztási vagy SOS-állapottal szemben kerülnek kiértékelésre."
        },
        "alarm": {
          "title": "Riasztás kiváltva műveletek",
          "description": "Biztonságos műveleteket ad a riasztás kiváltva értesítésekhez. A Hatástalanítás mindig PIN-t kér, és a szokásos riasztási csatornán halad át.",
          "enable": "Riasztási műveletek engedélyezése",
          "enableHelp": "Műveletek csatolása a riasztás kiváltva értesítésekhez.",
          "disarmWithPin": "Hatástalanítás PIN-nel megjelenítése",
          "pinSafety": "Az értesítésből való hatástalanítás soha nem kerüli meg a PIN-ellenőrzést vagy a zárolást. A PIN-védett műveletek a régebbi értesítésekből is használhatók maradnak, de mindig a jelenlegi riasztási állapottal szemben futnak.",
          "reminderActions": "Műveletek megjelenítése a riasztási emlékeztetőkön",
          "silenceSiren": "Sziréna elnémítása (a riasztás kiváltva marad; minden RUBISE panel elcsendesedik, és az automatizálások eseményt kapnak)",
          "falseAlarm": "Téves riasztás megjelölése (hatástalanít, és az incidenst téves riasztásként rögzíti)"
        },
        "sos": {
          "title": "SOS / Kényszer műveletek",
          "description": "Tudomásulvétel, lezárás és megnyitás műveleteket ad az SOS/Kényszer értesítésekhez. A Lezárást a beállított szabályzat továbbra is védi.",
          "enable": "SOS / Kényszer műveletek engedélyezése",
          "enableHelp": "Műveletek csatolása az SOS/Kényszer incidensértesítésekhez.",
          "acknowledge": "Tudomásulvétel művelet megjelenítése",
          "acknowledgePolicy": "Tudomásulvételi szabályzat",
          "acknowledgePolicyHelp": "Válassza ki, hogy az értesítésből való tudomásulvételhez kell-e rendszergazdai PIN.",
          "clear": "Lezárás művelet megjelenítése",
          "clearPolicy": "Lezárási szabályzat",
          "clearPolicyHelp": "Válassza ki, hogyan zárhat le egy értesítés egy aktív incidenst.",
          "trustedDevices": "Megbízható lezáró eszközök",
          "trustedDevicesHelp": "Csak a kiválasztott mobileszközök zárhatnak le rendszergazdai PIN nélkül. Takarékosan használja.",
          "noMobileDevices": "Nincs beállított mobilalkalmazás-értesítési eszköz.",
          "safety": "A néma kényszer a normál felületeken nyugodt marad. A rendszergazdai PIN-es SOS-műveletek tartósak maradnak, és a jelenlegi incidensre vonatkoznak; a megbízható PIN nélküli műveletek az eredeti incidensükre korlátozottak maradnak.",
          "reminderActions": "Műveletek megjelenítése az SOS / Kényszer emlékeztetőkön"
        },
        "policies": {
          "no_pin": "Nincs PIN",
          "admin_pin": "Rendszergazdai PIN szükséges",
          "trusted_device_no_pin": "Megbízható eszköz, PIN nélkül",
          "disabled": "Letiltva"
        },
        "confirmations": {
          "title": "Műveleteredmény-megerősítések",
          "description": "Egy értesítési művelet feldolgozása után a RUBISE a lehető legjobb erőfeszítéssel megerősítést küldhet vissza az azt megnyomó eszköznek.",
          "enable": "Műveleteredmény-megerősítések engedélyezése",
          "enableHelp": "A megerősítéseket csak a művelet végrehajtó eszközének küldi, és soha nem tartalmazzák a beküldött PIN szövegét.",
          "accepted": "Elfogadott megerősítések küldése",
          "rejected": "Elutasított megerősítések küldése",
          "expired": "Lejárt vagy már nem érvényes megerősítések küldése",
          "silentDuressStyle": "A néma kényszer megerősítésének stílusa",
          "silentDuressStyleHelp": "Válassza ki, mennyi részletet küldjön, amikor egy néma kényszerművelet sikeres.",
          "bestEffort": "A megerősítés kézbesítése a lehető legjobb erőfeszítésű. Soha nem vonja vissza a befejezett műveletet, ha a megerősítő értesítés sikertelen.",
          "styles": {
            "none": "Nincs megerősítés",
            "generic": "Általános megerősítés",
            "full": "Teljes vészhelyzeti részletek"
          }
        },
        "entryDelay": {
          "title": "Belépési késleltetés műveletek",
          "description": "Biztonságos műveleteket ad a riasztás előtti belépési késleltetési figyelmeztetésekhez. Ezeket a riasztás teljes kiváltódása előtt küldi.",
          "enable": "Belépési késleltetés műveletek engedélyezése",
          "enableHelp": "Műveletek csatolása a belépési késleltetési figyelmeztető értesítésekhez.",
          "disarmWithPin": "Hatástalanítás PIN-nel megjelenítése",
          "pinSafety": "A belépési késleltetés hatástalanítása mindig PIN-t kér, és a szokásos riasztási csatornát használja. A régebbi PIN-műveletek csak akkor fogadhatók el, ha a jelenlegi állapot és a PIN-ellenőrzés megengedi."
        },
        "secureDevice": {
          "unassigned": "Hozzá nem rendelt",
          "profiles": {
            "personal": "Személyes",
            "notification_only": "Csak értesítések",
            "shared_alarm_interface": "Riasztópanel"
          },
          "policies": {
            "secure_device": "Biztonságos eszköz-jóváhagyás",
            "secure_device_with_pin_fallback": "Biztonságos eszköz, PIN-tartalékkal",
            "rubise_pin": "RUBISE PIN"
          },
          "notConfigured": "PIN vagy csak értesítés",
          "openCredentialManager": "Eszközhozzárendelések kezelése",
          "configured": "Biztonságos jóváhagyás beállítva",
          "title": "Védett műveletek engedélyezése",
          "globalPolicy": "Globális védettművelet-szabályzat",
          "policyHelp": {
            "rubise_pin": "Tartsa meg a meglévő beágyazott RUBISE PIN munkafolyamatot.",
            "secure_device": "Csak egyszer használható biztonságos jóváhagyási gombot kínál a kész, hozzárendelt személyes eszközöknek.",
            "secure_device_with_pin_fallback": "Előnyben részesíti a biztonságos eszköz-jóváhagyást; a meglévő PIN munkafolyamatot hozza létre, ha a képesség vagy a készenlét nem érhető el."
          },
          "sosUnchanged": "Az SOS tudomásulvétele és lezárása továbbra is a meglévő PIN vagy a kifejezetten megbízható eszköz szabályzatot használja.",
          "description": "Válassza ki a riasztási műveletek rendszerszintű alapértelmezését. Az eszközhozzárendelést, a használati profilt, a képességet és a műveletenkénti felülbírálásokat a Hitelesítők kezelése kezeli."
        }
      },
      "rulesPanel": {
        "title": "Értesítési szabályok",
        "description": "Válassza ki, ki kapja a riasztási, SOS-, érzékelő- és rendszerértesítési eseményeket. Állítson be ismétlődő emlékeztetőket a megoldatlan eseményekhez.",
        "eventRouting": "Eseményirányítás",
        "repeatPolicies": "Ismétlési / emlékeztető szabályzatok",
        "reminderPolicy": "Még riasztott állapotra vonatkozó emlékeztető szabályzat",
        "reminderPolicyDescription": "Követő értesítéseket küld, ha a riasztási vagy SOS-állapot még megoldatlan.",
        "remindersAreFollowUps": "Az emlékeztetők nem új riasztási események. Követő értesítések a megoldatlan riasztási vagy SOS-állapotokhoz.",
        "diagnostics": "Szabálydiagnosztika",
        "diagnosticsDescription": "Gyors számok a jelenlegi irányítási konfigurációról.",
        "routingCount": "{count} eseményútvonal",
        "enabledDevicesCount": "{count} engedélyezett eszköz",
        "followsRule": "A(z) „{rule}” szabályt követi, amíg nem módosítja.",
        "phoneChoices": "Az emberek telefonjain",
        "safetyLocked": "Biztonsági jelzés: mindig bekapcsolva. A telefon csak az összes jelzést állíthatja le.",
        "alwaysOn": "Mindig bekapcsolva (az emberek nem kapcsolhatják ki)",
        "whoCanTurnOn": "Ki kapcsolhatja még be",
        "optIn": {
          "anyone": "Bárki",
          "admins": "Csak rendszergazdák",
          "none": "Senki"
        },
        "ringThrough": "Jelzés a Néma és a Ne zavarjanak módon át is",
        "ringThroughHelp": "Átjut a telefon Néma és Ne zavarjanak beállításán. Minden RUBISE-telefon továbbra is a saját beállítását követi: a rezgés rezgés marad."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Még riasztott állapotra vonatkozó tevékenységemlékeztető",
          "description": "A várakozási idő után emlékeztetőt küld, amíg a riasztó kiváltott állapotban marad."
        },
        "activityGateDescription": "A tevékenységhez kötött mód a várakozási idő után új érzékelőtevékenységre vár. Az időzítős mód akkor küld, amikor a várakozási idő lejár, amíg a riasztó kiváltott állapotban marad. További célok értesítéséhez vagy automatizálások indításához használja az Eszkalációt.",
        "requireNewSensorEvent": "Új érzékelőtevékenység megkövetelése",
        "requireNewSensorEventDescription": "Ha engedélyezve van, az emlékeztetők csak a várakozási idő utáni új érzékelőtevékenység után kerülnek elküldésre. Kapcsolja ki, ha időzítős emlékeztetőket szeretne küldeni, amíg a riasztó kiváltott állapotban marad.",
        "useWatchdogDelay": "Az eseményindítási időkorlát használata várakozási időként",
        "useWatchdogDelayDescription": "Az élesített mód eseményindítási időkorlátját használja a tevékenységemlékeztető várakozási idejeként.",
        "customDelay": "Tevékenységemlékeztető várakozási ideje",
        "customDelayDescription": "Az új érzékelőtevékenységnek a riasztás kiváltása óta, vagy az előző tevékenységemlékeztető óta eltelt idő után kell bekövetkeznie.",
        "actionableReminder": "Műveletet kínáló emlékeztetők",
        "actionableReminderDescription": "Ha a műveletet kínáló értesítések engedélyezve vannak, az emlékeztetők támogatott műveleteket tartalmazhatnak. Maga az emlékeztető továbbra is ezen a lapon szabályozott.",
        "actionableReminderActive": "Az emlékeztető értesítések friss műveletgombokat tartalmaznak, ha támogatott mobileszközökre kerülnek elküldésre."
      },
      "individualDevices": "Egyedi eszközök",
      "history": {
        "title": "Előzmények",
        "heading": "Értesítési előzmények",
        "description": "A RUBISE Home Alarm legutóbbi értesítéskézbesítési kísérletei. A rekordok legfeljebb 7 napig maradnak meg, és automatikusan törlődnek.",
        "retention": "Megőrzés",
        "retentionDays": "{days} nap",
        "retentionHelp": "Az értesítési előzmények rövid távú kézbesítési hibaelhárítási előzmények, nem állandó eseménytárolás.",
        "storeMessagePreview": "Értesítésüzenet-előnézet tárolása az előzményekben",
        "storeMessagePreviewWarning": "Az üzenet-előnézetek riasztási és háztartási információkat tartalmazhatnak. Tartsa kikapcsolva, hacsak nincs szüksége kézbesítési hibaelhárításra.",
        "retry": "Újra",
        "clearHistory": "Értesítési előzmények törlése",
        "clearHistoryConfirm": "Törli az értesítési előzményeket? A Riasztási előzmények, az SOS-előzmények, az események és az értesítési beállítások nem érintettek.",
        "clearHistoryDone": "Az értesítési előzmények törölve.",
        "clearHistoryFailed": "Az értesítési előzmények törlése sikertelen.",
        "settingsSaved": "Az értesítési előzmények beállításai mentve.",
        "settingsFailed": "Az értesítési előzmények beállításainak mentése sikertelen.",
        "last24Hours": "Utolsó 24 óra",
        "last2Days": "Utolsó 2 nap",
        "last3Days": "Utolsó 3 nap",
        "last7Days": "Utolsó 7 nap",
        "customRange": "Egyéni tartomány",
        "timeRange": "Időtartomány",
        "destinationDevice": "Céleszköz",
        "destinationGroup": "Célcsoport",
        "result": "Eredmény",
        "categoryFilter": "Kategória",
        "allDevices": "Minden eszköz",
        "allGroups": "Minden csoport",
        "allResults": "Minden eredmény",
        "allCategories": "Minden kategória",
        "clearFilters": "Szűrők törlése",
        "loadMore": "Továbbiak betöltése",
        "noRecords": "Ebben az időtartományban nincs értesítési kísérlet. Küldjön tesztértesítést, vagy várja meg a következő RUBISE-eseményt.",
        "noMatches": "Egyetlen értesítés sem felel meg ezeknek a szűrőknek.",
        "historyUnavailable": "Az értesítési előzmények átmenetileg nem elérhetők. A RUBISE továbbra is normálisan küldhet értesítéseket.",
        "unknownDestination": "Ismeretlen cél",
        "viaGroup": "ezen keresztül: {group}",
        "viewDetails": "Megtekintés",
        "directDevice": "Közvetlen eszköz",
        "defaultSeverity": "Az eszköz alapértelmezése",
        "detailTitle": "Értesítés {status}",
        "messagePreview": "Üzenet-előnézet",
        "column": {
          "time": "Idő",
          "result": "Eredmény",
          "destination": "Cél",
          "reason": "Ok",
          "category": "Kategória",
          "delivery": "Kézbesítés",
          "details": "Részletek"
        },
        "status": {
          "accepted": "Elfogadva",
          "failed": "Sikertelen",
          "skipped": "Kihagyva",
          "pending": "Függőben",
          "interrupted": "Megszakadt"
        },
        "resultHelp": {
          "accepted": "A Home Assistant elfogadta az értesítési szolgáltatáskérést.",
          "failed": "A RUBISE nem tudta sikeresen beküldeni az értesítési kérést.",
          "skipped": "A RUBISE szándékosan nem küldte be ezt az értesítést.",
          "pending": "Az értesítési kérés még nem ért el végleges eredményt.",
          "interrupted": "A RUBISE újraindult vagy újratöltődött, mielőtt a végleges eredmény ismert lett volna."
        },
        "category": {
          "alarm_lifecycle": "Riasztási életciklus",
          "actionable_alarm": "Műveletet kínáló riasztás",
          "sos_duress": "SOS / Kényszer",
          "sensor_alerts": "Érzékelőjelzések",
          "temporary_access": "Ideiglenes hozzáférés",
          "phone_departure": "Élesítés telefon távozásakor",
          "system": "Rendszer",
          "test": "Teszt"
        },
        "detail": {
          "result": "Eredmény",
          "time": "Idő",
          "destination": "Cél",
          "originalRoute": "Eredeti útvonal",
          "category": "Kategória",
          "reason": "Ok",
          "severity": "Súlyosság",
          "deliveryBehavior": "Kézbesítési viselkedés",
          "language": "Nyelv",
          "actionable": "Műveletet kínáló",
          "availableActions": "Elérhető műveletek",
          "sourceEvent": "Forrásesemény",
          "failureReason": "Hiba oka",
          "messagePreview": "Üzenet-előnézet",
          "sendAttemptedAt": "Küldési kísérlet",
          "haAcceptedAt": "A Home Assistant elfogadta",
          "deviceDelivery": "Eszközkézbesítési megerősítés",
          "receipt": "Companion átvétel",
          "interaction": "Interakció",
          "deliveryResolutionSource": "Feloldva innen",
          "messageEditorScope": "Üzenetszerkesztő hatóköre",
          "effectiveNotificationMode": "Tényleges eszközmód",
          "alarmMode": "Élesített mód pillanatképe",
          "modeNotificationSeverity": "Mód értesítési súlyossága",
          "requestedDeliveryBehavior": "Kért kézbesítési viselkedés",
          "effectiveDeliveryBehavior": "Tényleges kézbesítési viselkedés",
          "authorizationMethod": "Engedélyezési mód",
          "assignedUser": "Hozzárendelt felhasználó",
          "authorizationResult": "Engedélyezés eredménye",
          "authorizationReason": "Engedélyezés oka"
        },
        "reason": {
          "alarmTriggered": "A riasztást kiváltotta: {sensor_name}",
          "entryDelay": "A belépési késleltetés elindult: {sensor_name}",
          "stillTriggeredActivity": "A riasztás {minutes} perce van kiváltva",
          "alarmEscalation": "Eszkaláció megoldatlan kiváltott riasztás miatt",
          "sos": "SOS / Kényszer incidens-értesítés",
          "sensorAlert": "Érzékelőjelzés-szabály: {rule_name}",
          "temporaryAccess": "Ideiglenes hozzáférési értesítés: {user_name}",
          "locationAutoArm": "Élesítés telefon távozásakor értesítés: {profile_name}",
          "test": "Tesztértesítés",
          "system": "Rendszerértesítés"
        },
        "sentAt": "Elküldve a Home Assistantnak: {time}",
        "acceptedAt": "A Home Assistant elfogadta: {time}",
        "notSent": "Nincs elküldve",
        "notAccepted": "Még nincs elfogadva",
        "deviceDelivery": {
          "not_available": "Ehhez a célhoz nem érhető el eszközkézbesítési átvétel. A Home Assistant elfogadta a kérést, de a RUBISE nem tudja bizonyítani, hogy a telefon megjelenítette.",
          "not_confirmed": "Az eszköz nem erősítette meg.",
          "confirmed": "Az eszköz megerősítette.",
          "failed": "Az eszközkézbesítés sikertelen."
        },
        "receiptThreshold": "Átvételi időkorlát (perc)",
        "receiptThresholdHelp": "Ennyi idő után a Companion átvétel nélküli, elfogadott mobilértesítés „nincs észlelt átvétel” állapotban jelenik meg. Megengedett tartomány: 5–60 perc.",
        "receiptUntil": "várakozás eddig: {time}",
        "receiptState": {
          "not_requested": "Átvétel nem kérve.",
          "awaiting_receipt": "Companion átvételre vár.",
          "receipt_confirmed": "A Companion átvétel megerősítve.",
          "receipt_confirmed_late": "A Companion átvétel az időkorlát után megerősítve.",
          "receipt_event_unmatched": "Companion átvételi esemény látható, de nem párosítható.",
          "no_receipt_observed": "Nincs észlelt Companion átvétel.",
          "unsupported": "Az átvételkövetés ennél a célnál nem támogatott."
        },
        "receiptMatch": {
          "device_alias": "egyező eszköz",
          "no_device_id": "egyezés eszközazonosító nélkül",
          "token_only": "egyezés átvételi token alapján",
          "fallback_correlation": "egyezés értesítési metaadatok alapján",
          "fallback_content": "egyezés értesítési tartalom alapján",
          "fallback_message": "egyezés értesítési üzenet alapján"
        },
        "receiptDiagnosticsTitle": "A legutóbbi Companion átvételi eseményt nem sikerült párosítani.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "A telefon átvételi eseményt bocsátott ki, de a RUBISE nem tudta egyetlen értesítési rekordhoz párosítani.",
          "unmatched_cleared_event": "A telefon törlési eseményt bocsátott ki, de a RUBISE nem tudta egyetlen értesítési rekordhoz párosítani.",
          "ambiguous_tokenless_receipt": "Az átvételi esemény nem tartalmazott kézbesítési tokent, és egynél több függő értesítéssel egyezett.",
          "receipt_not_requested": "Az esemény olyan értesítéssel egyezett, amely nem kért Companion átvételt."
        },
        "interactionState": {
          "none": "Értesítési művelet nem lett használva.",
          "action_used": "Értesítési művelet használva.",
          "notification_cleared": "Az értesítés törölve."
        },
        "deliveryBehavior": {
          "device_default": "Az eszköz alapértelmezése",
          "info": "Infó",
          "warning": "Figyelmeztetés",
          "critical": "Kritikus",
          "emergency": "Vészhelyzet",
          "rule_severity": "A szabály súlyossága"
        },
        "notificationMode": {
          "silent": "Néma",
          "vibrate": "Rezgés",
          "sound": "Hang"
        },
        "messageEditorScope": {
          "device": "Eszköz",
          "language": "Nyelv",
          "event": "Esemény"
        },
        "resolutionSource": {
          "device_default": "Értesítési eszköz alapértelmezése",
          "message_editor_rule_severity": "Üzenetszerkesztő szabálysúlyossága",
          "fallback_device_default": "Biztonságos eszközalapértelmezés-tartalék",
          "message_editor_event": "Üzenetszerkesztő eseményfelülbírálása",
          "message_editor_device": "Üzenetszerkesztő eszközfelülbírálása",
          "message_editor_language": "Üzenetszerkesztő nyelvi felülbírálása",
          "arm_mode": "Élesített mód incidens-pillanatképe",
          "message_editor_device_default": "Kifejezett Üzenetszerkesztő eszközalapértelmezés",
          "arm_mode_device_default": "Élesített mód eszközalapértelmezés-szabályzata"
        },
        "authorizationResults": {
          "accepted": "Elfogadva",
          "rejected": "Elutasítva"
        },
        "authorizationMethods": {
          "secure_device": "Biztonságos eszköz-jóváhagyás",
          "trusted_device": "Kifejezetten megbízható eszköz",
          "rubise_pin": "RUBISE PIN"
        }
      },
      "compatibility": {
        "targetType": "Cél típusa",
        "targetTypes": {
          "generic": "Értesítési cél",
          "mobileApp": "Mobilalkalmazás",
          "eventOutput": "Eseménykimenet",
          "notifyEntity": "Notify entitás",
          "html5Push": "Böngészős push (HTML5)",
          "legacyNotifyService": "Régi notify szolgáltatás"
        },
        "outputMode": "Kimeneti mód",
        "payloadPreset": "Adatcsomag-előbeállítás",
        "payloadProfile": "Adatcsomag-profil",
        "addEventOutput": "Eseménykimenet hozzáadása",
        "capabilityCount": "{{count}} képesség",
        "capabilityCount_one": "{{count}} képesség",
        "capabilitiesTitle": "Átviteli képességek",
        "addTarget": "Értesítési cél hozzáadása",
        "eventOutputSummary": "Adatvédelmi szempontból biztonságos Home Assistant eseményt vált ki {{mode}} módban, a(z) {{preset}} adatcsomag-előbeállítással.",
        "capabilitiesHelp": "A beállítások a célnak megfelelően ábrázolható funkciókra korlátozódnak. A nem támogatott mobil hang-, kritikus hangerő- és műveletvezérlők nem kerülnek alkalmazásra.",
        "eventOutputPrivacy": "Az Eseménykimenetek korlátozott, adatvédelmi szempontból biztonságos borítékot tesznek közzé. Soha nem tartalmaznak PIN-eket, műveleti tokeneket, hitelesítőket vagy nyers értesítésiszolgáltatás-konfigurációt."
      },
      "targets": {
        "status": {
          "ready": "Kész",
          "disabled": "Letiltva",
          "needs_attention": "Figyelmet igényel"
        },
        "rubiseApp": "RUBISE Alkalmazás",
        "assignedUser": "Hozzárendelve: {{user}}",
        "companionApp": "Companion alkalmazás"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant entitás",
          "manual": "Kézi",
          "keypad": "Billentyűzet",
          "card_gesture": "Kártyagesztus",
          "esphome_panel": "ESPHome panel",
          "pin": "PIN",
          "service": "Szolgáltatás",
          "test": "Teszt",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Okos riasztókártya",
          "esphome": "ESPHome",
          "manual_test": "Konfigurációs paneltesz"
        },
        "results": {
          "success": "Sikeres",
          "failure": "Hiba",
          "failed": "Sikertelen",
          "error": "Hiba",
          "accepted": "Elfogadva",
          "rejected": "Elutasítva",
          "expired": "Lejárt",
          "cancelled": "Megszakítva",
          "canceled": "Megszakítva",
          "no_longer_applies": "Már nem érvényes",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Érvénytelen PIN",
          "pin_required": "PIN szükséges",
          "code_required": "Kód szükséges",
          "locked_out": "Zárolva",
          "lockout": "Zárolva",
          "permission_denied": "Az engedély megtagadva",
          "not_allowed": "Nem engedélyezett",
          "already_disarmed": "Már hatástalanítva",
          "already_armed": "Már élesítve",
          "backend_error": "Háttérrendszeri hiba",
          "ha_unavailable": "A Home Assistant nem elérhető",
          "open_sensors": "Nyitott érzékelők",
          "location_fix_unconfirmed": "A tartózkodási helyet nem sikerült megerősíteni"
        },
        "incident_types": {
          "duress": "Kényszer",
          "emergency": "Vészhelyzet",
          "sos_incident": "SOS-incidens",
          "duress_incident": "Kényszerincidens",
          "alarm_notification": "Riasztási értesítés",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-híd",
      "description": "A RUBISE Home Alarm állapotát, eseményeit, parancsait és opcionális érzékelőeseményeit hidalja át a Home Assistant MQTT-n keresztül.",
      "general": {
        "enable": "MQTT-híd engedélyezése",
        "status": "MQTT állapota",
        "baseTopic": "Alap topic",
        "baseTopicHelp": "Alapértelmezett topic-előtagként használatos. A meglévő egyéni topicokat nem írja felül.",
        "qos": "QoS",
        "qosHelp": "MQTT szolgáltatásminőség: 0, 1 vagy 2."
      },
      "publishing": {
        "title": "Közzététel",
        "availability": "Elérhetőség közzététele",
        "availabilityTopic": "Elérhetőségi topic",
        "state": "Állapot közzététele",
        "stateTopic": "Állapot-topic",
        "status": "Részletes állapot közzététele",
        "statusTopic": "Állapotinformációs topic",
        "events": "Események közzététele",
        "eventTopic": "Esemény-topic",
        "sensorActivity": "Érzékelőtevékenység közzététele",
        "sensorActivityHelp": "Normalizált érzékelőtevékenységet csak engedélyezés esetén tesz közzé.",
        "retainState": "Állapot megtartása (retain)",
        "retainStateHelp": "Megtartja a legfrissebb egyszerű riasztási állapotot az új feliratkozóknak.",
        "retainStatus": "Állapotinformáció megtartása (retain)",
        "retainStatusHelp": "Megtartja a legfrissebb részletes állapot JSON-t az új feliratkozóknak.",
        "retainEvents": "Események megtartása (retain)"
      },
      "commands": {
        "title": "Parancsok",
        "enable": "Parancs-topic engedélyezése",
        "enableHelp": "Lehetővé teszi, hogy az MQTT payloadok élesítési/hatástalanítási/állapotműveleteket kérjenek a meglévő PIN-ellenőrzéssel.",
        "commandTopic": "Parancs-topic",
        "requireCode": "PIN megkövetelése a parancsokhoz",
        "requireCodeHelp": "Ajánlott. A PIN-eket soha nem naplózza és nem teszi közzé.",
        "allowArmWithoutCode": "Élesítés engedélyezése PIN nélkül",
        "allowArmWithoutCodeHelp": "Csak akkor érvényes, ha a PIN-követelmény le van tiltva.",
        "allowDisarmWithoutCode": "Hatástalanítás engedélyezése PIN nélkül",
        "allowDisarmWithoutCodeHelp": "Erősen ellenjavallt, hacsak a broker és a hálózat nem teljesen megbízható.",
        "publishResults": "Parancseredmények közzététele",
        "publishResultsHelp": "Az elfogadott/elutasított eredményeket a PIN-értékek felfedése nélkül teszi közzé.",
        "commandResultTopic": "Parancseredmény-topic",
        "allowedSources": "Engedélyezett források",
        "allowedSourcesHelp": "Vesszővel elválasztott forrásnevek. Hagyja üresen bármely forrás engedélyezéséhez."
      },
      "sensors": {
        "title": "MQTT-érzékelők",
        "enableGeneric": "Általános érzékelőesemény-topic engedélyezése",
        "enableGenericHelp": "Normalizált JSON érzékelőeseményeket fogad a beállított topicon.",
        "sensorEventTopic": "Érzékelőesemény-topic",
        "allowUnknown": "Ismeretlen érzékelők engedélyezése",
        "allowUnknownHelp": "Az ismeretlen MQTT-érzékelők csak akkor naplózhatnak tevékenységet, ha ez engedélyezve van, vagy az automatikus előléptetés be van kapcsolva.",
        "autoPromote": "Ismeretlen érzékelők automatikus előléptetése",
        "autoPromoteHelp": "Érzékelőkezelő-rekordokat hoz létre az új MQTT-érzékelőazonosítókhoz.",
        "ignoreRetained": "A megtartott (retained) érzékelőesemények figyelmen kívül hagyása",
        "ignoreRetainedHelp": "Ajánlott. A megtartott MQTT-érzékelőüzenetek általában nem váltanak ki riasztást.",
        "enableBindings": "MQTT-érzékelőkötések engedélyezése",
        "enableBindingsHelp": "Feliratkozik a kezelt érzékelők Érzékelőkezelő MQTT állapot-topic kötéseire."
      },
      "discovery": {
        "title": "Felderítés / Haladó",
        "enable": "MQTT-felderítés engedélyezése",
        "enableHelp": "Opcionális MQTT-felderítési konfigurációkat tesz közzé külső fogyasztóknak vagy másodlagos Home Assistant példányoknak.",
        "prefix": "Felderítési előtag",
        "publishAlarmPanel": "Riasztóvezérlő-panel felderítésének közzététele",
        "publishBinarySensors": "Ismert érzékelő-binary-sensor felderítés közzététele",
        "managedSensorSources": "Kezelt érzékelőforrások",
        "managedSensorSourcesHelp": "Az MQTT-felderítés a RUBISE Home Alarm kezelt érzékelőit teszi közzé, beleértve az RF Bridge, MQTT, ESPHome, HA-entitáshoz kötött és kézzel hozzáadott érzékelőket.",
        "sourceMqtt": "MQTT-érzékelők",
        "sourceRfBridge": "RF Bridge érzékelők",
        "sourceEsphome": "ESPHome-érzékelők",
        "sourceHaEntity": "HA-entitáshoz kötött érzékelők",
        "sourceManual": "Egyéni / kézi érzékelők",
        "warning": "Az MQTT-felderítés külső MQTT-fogyasztókhoz vagy másodlagos Home Assistant példányokhoz készült. Ugyanazon a Home Assistant példányon engedélyezve duplikált entitásokat hozhat létre.",
        "publishSensorActivity": "Érzékelőnkénti állapot-topicok közzététele",
        "publishSensorActivityHelp": "Az MQTT-felderítési binary sensoroknak ez kell az ON/OFF állapotfrissítések fogadásához.",
        "retainDiscovery": "Felderítési konfigurációk megtartása (retain)",
        "retainDiscoveryHelp": "Ajánlott, hogy a külső fogyasztók az újracsatlakozások között is megőrizzék a felderítési konfigurációjukat.",
        "alarmPanelUnavailable": "A riasztó felderítése nem érhető el, amíg a parancskezelés még biztonságos, PIN-tudatos viselkedést igényel. Csak akkor válik biztonságossá, ha az MQTT-parancsok engedélyezve vannak, és az élesítés és hatástalanítás is kifejezetten engedélyezett PIN nélkül.",
        "statusWarning": "Felderítési figyelmeztetés: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "A riasztópanel felderítése kimaradt ({{value}}).",
          "binary_sensor_state_topics_disabled": "Az érzékelőfelderítés be van kapcsolva, de az érzékelőnkénti állapot-topicok ki vannak kapcsolva, ezért a felderített érzékelők nem frissülnek.",
          "skipped_rf_bridge_duplicates": "Az RF Bridge érzékelők a duplikált entitások elkerülése végett kimaradtak: {{value}}.",
          "stale_discovery_clear_failed": "A régi felderítési konfigurációkat nem sikerült törölni.",
          "discovery_publish_failed": "A közzétételben sikertelen felderítési konfigurációk: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Tesztközzététel",
        "reload": "MQTT-híd újratöltése",
        "publishDiscovery": "Felderítés közzététele most",
        "clearDiscovery": "Felderítési konfigurációk törlése"
      },
      "warnings": {
        "security": "Az MQTT-parancsok vezérelhetik a riasztót. A parancs-topicokat csak megbízható brokeren és hálózaton engedélyezze.",
        "commands": "A hatástalanítási parancsokhoz PIN-t kell megkövetelniük. Soha ne tegyen közzé megtartott (retained) parancsüzeneteket.",
        "retainedEvents": "A megtartott (retained) események összezavarhatják a feliratkozókat. Hagyja kikapcsolva, hacsak nem tudja, hogy szüksége van rá."
      },
      "status": {
        "available": "elérhető",
        "unavailable": "Az MQTT nem elérhető",
        "disabled": "letiltva",
        "subscriptions": "{{count}} aktív feliratkozás",
        "subscriptions_one": "{{count}} aktív feliratkozás",
        "lastError": "Utolsó hiba: {{error}}"
      },
      "errors": {
        "reloadFailed": "Az MQTT-híd újratöltése sikertelen.",
        "testPublishFailed": "Az MQTT tesztközzététele sikertelen.",
        "discoveryPublishFailed": "Az MQTT-felderítés közzététele sikertelen.",
        "discoveryClearFailed": "Az MQTT-felderítés törlése sikertelen."
      },
      "tagReaders": {
        "help": "Az MQTT címkeolvasók a beállított MQTT topicokról fogadnak leolvasásokat. Az olvasó először egy felhasználót azonosít; minden riasztási művelet továbbra is a szokásos RUBISE riasztási csatornát használja.",
        "safety": "Az ismeretlen olvasókat és ismeretlen hitelesítőket figyelmen kívül hagyja. A megtartott (retained) MQTT-leolvasási üzeneteket elutasítja, és nem számítanak sikertelen PIN-kísérletnek.",
        "saved": "Az MQTT címkeolvasó mentve.",
        "deleted": "Az MQTT címkeolvasó törölve.",
        "saveFailed": "Az MQTT címkeolvasó mentése sikertelen.",
        "deleteFailed": "Az MQTT címkeolvasó törlése sikertelen.",
        "noTopic": "Nincs beállított topic",
        "lastScan": "Utolsó leolvasás: {{time}}",
        "name": "Olvasó neve",
        "topic": "MQTT-téma",
        "payloadFormat": "Payload formátuma",
        "payloadFormats": {
          "plain": "Egyszerű szöveg",
          "json": "JSON"
        },
        "jsonPath": "JSON-útvonal",
        "format": "Hitelesítő formátuma",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Külső UID"
        },
        "normalization": {
          "label": "UID-normalizálás",
          "raw": "Nyers",
          "upperHex": "Nagybetűs hex",
          "lower": "Kisbetűs szöveg",
          "stripSeparators": "Elválasztók eltávolítása",
          "help": "A leolvasott hitelesítői értékeket normalizálja az ismert aliasokkal való egyeztetés előtt."
        },
        "operationMode": "Olvasó módja",
        "modes": {
          "authenticatePending": "Függő művelet hitelesítése",
          "identityOnly": "Csak azonosítás",
          "directAction": "Közvetlen művelet"
        },
        "authenticationPolicy": "Hitelesítési szabályzat",
        "authPolicies": {
          "tagOnly": "Csak címke",
          "tagThenPin": "Címke, majd PIN"
        },
        "directAction": "Közvetlen művelet",
        "directActions": {
          "none": "Nincs közvetlen művelet",
          "armHome": "Élesítés otthon",
          "armAway": "Élesítés távol",
          "armNight": "Élesítés éjszaka",
          "disarm": "Hatástalanítás"
        },
        "cooldown": "Leolvasási várakozási idő (másodperc)",
        "empty": "Még nincs beállított MQTT címkeolvasó.",
        "add": "MQTT címkeolvasó hozzáadása",
        "subscriptionCount": "{{count}} címkeolvasó-feliratkozás",
        "subscriptionCount_one": "{{count}} címkeolvasó-feliratkozás",
        "defaultName": "MQTT címkeolvasó",
        "readerIdentity": "Olvasó azonossága",
        "scanFormat": "Bejövő leolvasási formátum",
        "authenticationBehavior": "Hitelesítési viselkedés",
        "safetyTiming": "Biztonság és időzítés",
        "nameHelp": "A RUBISE Home Alarmban megjelenő barátságos név.",
        "topicHelp": "Pontos topic, amelyre ez az olvasó a címkeleolvasásokat közzéteszi.",
        "payloadFormatHelp": "Válassza ki, hogy az olvasó egyszerű szövegként vagy JSON payloadon belül küldi-e a hitelesítőt. Az egyszerű szöveg a teljes payloadot használja hitelesítői értékként.",
        "jsonPathHelp": "A leolvasott címkét vagy UID-t tartalmazó JSON-mező.",
        "formatHelp": "Hogyan értelmezze a RUBISE az ettől az olvasótól kapott hitelesítői értéket.",
        "pendingActionHelp": "A sikeres leolvasás 30 másodpercre egy engedélyezett Okos riasztókártya-műveletet hitelesít. A kezelt panelek először műveletet is megjeleníthetnek, majd kérhetik a leolvasást.",
        "identityOnlyHelp": "A leolvasások azonosítanak egy ismert hitelesítőt, de nem változtatják meg a riasztási állapotot.",
        "directActionHelp": "A leolvasások a szokásos riasztási csatornán keresztül kérhetik a kiválasztott műveletet.",
        "authenticationPolicyHelp": "Válassza ki, hogy elég-e egy címke önmagában, vagy ez az olvasó PIN-t is megkövetel.",
        "modeReview": "Ezt az olvasót korábban itt erre állították: „{{chosen}}”, de továbbra is így működik: „{{current}}”. Melyiket szeretné?",
        "useMode": "Használat: {{mode}}",
        "trustLimit": "Az olvasó megbízhatósága túl alacsony ehhez a módhoz. A leolvasásokat a rendszer elutasítja, vagy csak azonosítja a személyt.",
        "directActionSelectHelp": "A kérendő művelet, amikor ez az olvasó Közvetlen művelet módban van.",
        "cooldownHelp": "Ennyi ideig figyelmen kívül hagyja ennek az olvasónak ugyanazon hitelesítőre vonatkozó ismételt leolvasásait.",
        "trust": {
          "trusted": "Megbízható",
          "untrusted": "Nem megbízható",
          "enrollmentOnly": "Csak regisztrációhoz"
        },
        "deleteReader": "Olvasó törlése"
      },
      "diagnostics": {
        "title": "MQTT-diagnosztika",
        "description": "Vizsgálja meg a híd állapotát, a feliratkozásokat, a kapott payload-bájtokat, a kötési döntéseket és az érzékelőcsatornát a riasztási állapot módosítása nélkül.",
        "bridgeHealth": "Híd állapota",
        "bridge": "MQTT-híd",
        "bridgeEnabled": "Híd engedélyezve",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Minden feliratkozás",
        "bindingSubscriptions": "Érzékelőkötési topicok",
        "tagSubscriptions": "Címkeolvasó-topicok",
        "commandSubscription": "Parancsfeliratkozás",
        "lastMessage": "Utolsó MQTT-üzenet",
        "activeBindings": "MQTT-érzékelőkötések",
        "topic": "Topic",
        "expectedActive": "Várt aktív/nyitott",
        "expectedInactive": "Várt inaktív/zárt",
        "lastResult": "Utolsó eredmény",
        "inspect": "Vizsgálat",
        "listenNext": "Közeli figyelése",
        "testPayload": "Tesztpayload",
        "openSensor": "Érzékelők megnyitása",
        "noBindings": "Nincs beállított MQTT-állapotkötés.",
        "liveInspector": "Élő üzenetvizsgáló",
        "listening": "Figyel",
        "notListening": "Nem figyel",
        "scope": "Figyelés köre",
        "scopeConfigured": "Beállított kötési forgalom",
        "scopeBinding": "A kiválasztott kötés és a közeli topicok",
        "scopeAllRubise": "Minden RUBISE alap-topic forgalom",
        "binding": "Érzékelőkötés",
        "duration": "Időtartam",
        "startListening": "Figyelés indítása",
        "stopListening": "Figyelés leállítása",
        "clear": "Diagnosztika törlése",
        "listeningUntil": "Az ideiglenes figyelő leáll ekkor: {{time}}.",
        "noEvents": "Ebben a diagnosztikai pufferben nem észleltek MQTT-üzenetet.",
        "dryRun": "Próbafuttatás",
        "simulateRetained": "Kiértékelés megtartott (retained) üzenetként",
        "evaluate": "Kiértékelés",
        "wouldAccept": "Ez a payload elfogadásra kerülne.",
        "wouldReject": "Ez a payload elutasításra kerülne.",
        "noPublishNoAlarm": "Ez a teszt nem tesz közzé MQTT-t, nem frissíti az érzékelőt, és nem érinti a riasztót.",
        "rawPayload": "Nyers payload",
        "escapedPayload": "Escape-elt payload",
        "hexPreview": "Hex bájtok",
        "payloadLength": "Payload hossza",
        "normalizedPayload": "Normalizált payload",
        "expectedValues": "Várt értékek",
        "mappingResult": "Leképezési eredmény",
        "generatedCommands": "Másolásra kész tesztparancsok",
        "windowsCmd": "Windows parancssor",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "A Windows parancssor nem távolítja el az egyszeres idézőjeleket. Használja a -m OPEN-t, ne a -m 'OPEN'-t, különben az aposztrófok az MQTT-payload részévé válnak.",
        "retained": "retained",
        "notRetained": "nem retained",
        "bindingMatched": "Egyező kötés: {{id}}",
        "noBindingMatched": "Egyetlen kötés sem egyezett ezzel a topickal",
        "closestTopic": "Legközelebbi beállított topic: {{topic}}",
        "sensitivePayloadHidden": "Érzékeny payload elrejtve",
        "loadFailed": "Az MQTT-diagnosztika betöltése sikertelen.",
        "listenFailed": "Az MQTT-diagnosztikai figyelő indítása sikertelen.",
        "stopFailed": "Az MQTT-diagnosztikai figyelő leállítása sikertelen.",
        "evaluateFailed": "Ennek az MQTT-payloadnak a kiértékelése sikertelen.",
        "clearFailed": "Az MQTT-diagnosztika törlése sikertelen.",
        "health": {
          "healthy": "Egészséges",
          "never_received": "Várakozás az első üzenetre",
          "repeated_unmapped_payloads": "A payloadok nincsenek leképezve",
          "subscription_missing": "Nincs feliratkozva",
          "binding_conflict": "Topic-ütközés",
          "sensor_disabled": "Az érzékelő letiltva",
          "binding_disabled": "A kötés letiltva"
        },
        "results": {
          "observed": "Észlelve",
          "accepted": "Elfogadva",
          "rejected": "Elutasítva",
          "passed": "Sikeres",
          "failed": "Sikertelen",
          "changed": "Módosult",
          "unchanged": "Változatlan",
          "submitted": "Beküldve",
          "presentation_only": "Csak megjelenítés",
          "not_reached": "Nem érte el",
          "not_run_dry_test": "Próbateszten nem futott",
          "absent": "Távollévő",
          "ignored": "Figyelmen kívül hagyva"
        },
        "reasons": {
          "invalid_payload": "A payloadot nem sikerült dekódolni vagy értelmezni.",
          "payload_not_mapped": "A normalizált érték egyik, ennek a kötésnek beállított értékével sem egyezik.",
          "sensor_id_mismatch": "A megosztott topic érzékelőazonosítója egy másik kötéshez tartozik.",
          "retained_message_ignored": "A megtartott (retained) üzenetek biztonsági szabályzata elutasította ezt az üzenetet.",
          "topic_not_matched": "A topic nem egyezik pontosan egy beállított kötéssel.",
          "internal_error": "Az érzékelőfeldolgozó csatorna biztonságosan meghibásodott.",
          "duplicate_state": "Az érzékelő megismételte a már jelentett állapotot.",
          "auto_clear": "Az érzékelő a törlési késleltetés után visszatért nyugalmi állapotba.",
          "retrigger_suppressed": "Ugyanazon esemény ismétlődése az ismétlési ablakon belül.",
          "retained_state_only": "Egy megtartott (retained) üzenet beállította a jelenlegi állapotot riasztás kiváltása nélkül.",
          "state_field_absent": "Az üzenetnek nincs állapotmezője (például csak akkumulátorfrissítés), ezért az érzékelő állapota változatlan."
        },
        "stages": {
          "message_received": "Üzenet érkezett",
          "binding_match": "A topic egyezett egy kötéssel",
          "binding_enabled": "A kötés engedélyezve",
          "payload_decode": "UTF-8 dekódolás",
          "retained_policy": "Megtartott (retained) üzenetek szabályzata",
          "payload_parse": "Payload értelmezése",
          "sensor_id_match": "Megosztott topic érzékelőazonosítója",
          "normalization": "Normalizálás",
          "payload_mapping": "Payload leképezése",
          "activity_coalescing": "Tevékenységelőzmények összevonása",
          "sensor_pipeline": "Kanonikus érzékelőcsatorna",
          "state_field": "Állapotmező",
          "payload_size": "Payload mérete"
        },
        "pipelineResult": "Érzékelőcsatorna",
        "submittedToPipeline": "Beküldve a szokásos riasztóérzékelő-csatornába",
        "notSubmittedToPipeline": "Nincs beküldve",
        "overviewHelp": "Vizsgálja meg az érzékelőkötési feliratkozásokat, a legutóbbi leképezési eredményeket és a biztonságos payload-diagnosztikát.",
        "openDiagnostics": "Diagnosztika megnyitása",
        "identicalRepeated": "{{count}} azonos elutasított üzenetet észleltünk; egyetlen korlátozott diagnosztikai rekordként jelenik meg.",
        "identicalRepeated_one": "{{count}} azonos elutasított üzenetet észleltünk; egyetlen korlátozott diagnosztikai rekordként jelenik meg.",
        "qos": "QoS",
        "scopeTopic": "Egy topic",
        "durationMinutes": "{{count}} perc",
        "durationMinutes_one": "{{count}} perc"
      }
    },
    "mqttManager": {
      "title": "MQTT-kezelő",
      "subtitle": "Állítsa be az opcionális MQTT-hidat az állapot-közzétételhez, a biztonságos parancsokhoz, az érzékelőesemények fogadásához, az érzékelőnkénti kötésekhez és a Felderítéshez.",
      "sections": {
        "overview": "Áttekintés",
        "publishing": "Közzététel",
        "commands": "Parancsok",
        "sensors": "Érzékelők",
        "discovery": "Felderítés",
        "advanced": "Haladó",
        "tagReaders": "Címkeolvasók",
        "help": "Súgó",
        "diagnostics": "Diagnosztika"
      },
      "fields": {
        "securityEvents": "Biztonsági események közzététele",
        "integrationEvents": "Integrációs események közzététele",
        "schema": "MQTT-séma",
        "topicSummary": "Topic-összefoglaló",
        "commandExample": "Parancspélda",
        "sensorEventExample": "Érzékelőesemény-példa"
      },
      "warnings": {
        "mqttUnavailable": "Az MQTT elérhetővé tételéhez állítsa be a Home Assistant MQTT-integrációját egy brokerrel, majd használja itt az MQTT-híd újratöltését.",
        "commandTopicEnabled": "Az MQTT-parancsok vezérelhetik a riasztót. Csak megbízható brokerrel és hálózaton használja.",
        "commandsWithoutPin": "A PIN nélküli parancsok kevésbé biztonságosak. Követeljen PIN-t, hacsak a forrás nem teljesen megbízható.",
        "disarmWithoutPin": "A PIN nélküli hatástalanítás nem biztonságos, hacsak a broker és a hálózat nem szigorúan megbízható.",
        "genericSensorEvents": "Az általános MQTT-érzékelőesemények a szokásos riasztóérzékelő-csatornába kerülnek.",
        "unknownSensors": "Az ismeretlen MQTT-érzékelők engedélyezettek. Gondosan tekintse át a forrásneveket és azonosítókat.",
        "autoPromoteSensors": "Az automatikus előléptetés kezelt érzékelőket hozhat létre új MQTT-azonosítókból.",
        "retainEvents": "A megtartott (retained) eseményüzenetek összezavarhatják a feliratkozókat, és általában letiltva kell maradniuk.",
        "discoveryEnabled": "Az MQTT-felderítés haladó funkció, és duplikált entitásokat hozhat létre ezen a Home Assistant példányon."
      },
      "actions": {
        "openMqttManager": "MQTT-kezelő megnyitása",
        "openSensors": "Érzékelőkötések beállítása az Érzékelőkben"
      },
      "status": {
        "bridge": "MQTT-híd",
        "baseTopic": "Alap topic",
        "stateTopic": "Állapot-topic",
        "commandTopic": "Parancs-topic",
        "genericSensorTopic": "Általános érzékelő-topic",
        "sensorBindings": "Érzékelőkötések",
        "discovery": "Felderítés",
        "reloaded": "Az MQTT-híd újratöltése kérve.",
        "testPublished": "Az MQTT tesztközzététele kérve.",
        "discoveryPublished": "Az MQTT-felderítés közzététele kérve.",
        "discoveryCleared": "Az MQTT-felderítés törlése kérve."
      },
      "help": {
        "commands": {
          "summary": "A RUBISE Home Alarm soha nem teszi közzé újra a PIN-értékeket. A parancs-payloadokat a meglévő riasztási logika ellenőrzi.",
          "title": "Parancsok és parancseredmények",
          "description": "Először iratkozzon fel az eredmény-topicra, majd tegyen közzé egy kérést. A támogatott parancsok: PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS és DISARM.",
          "choose": "Parancspélda",
          "code": "A RUBISE-felhasználó PIN-je idézett karakterláncként van tartva, hogy a vezető nullák megmaradjanak. A PING és a STATUS nem igényli.",
          "requestId": "A kliens által generált korrelációs érték, amely bekerül a parancseredménybe.",
          "source": "Állandó kliensnév, amelyet az audit-környezetben és az opcionális Engedélyezett források szűrésében használ.",
          "resultsTitle": "Az eredmény kezelése",
          "results": "Az accepted jelzi, hogy a RUBISE alkalmazta-e a kérést. Az elutasított eredmény biztonságos okot és az aktuális zárolási állapotot tartalmazza.",
          "enabled": "A parancsfeliratkozás jelenleg engedélyezve van.",
          "disabled": "A parancsfeliratkozás jelenleg le van tiltva. Tesztelés előtt engedélyezze a Parancsokban.",
          "denials": "Gyakori elutasítási okok: invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed és retained_message_ignored."
        },
        "sensors": "Az általános sensor_event normalizált JSON-t fogad. Az érzékelőnkénti MQTT-kötések az egyes kezelt érzékelőkön vannak beállítva az Érzékelők lapon.",
        "advanced": "Ezek az értékek MQTT-kliensekhez és diagnosztikához jelennek meg. Az adatértékek, módkulcsok, eseménynevek és topicnevek technikaiak maradnak.",
        "securityEvents": "Közzéteszi a riasztási/biztonsági életciklus-eseményeket, például a zárolást, az SOS-t és a parancs elutasítását, ha elérhetők.",
        "integrationEvents": "Közzéteszi a kiválasztott híd-/integrációs eseményeket, például az RF Bridge vagy az ESPHome tevékenységét, ha engedélyezve van.",
        "intro": "Ismerje meg, hogyan csatlakoztathat MQTT-klienseket a Home Assistant által használt brokerhez, hogyan értheti meg a RUBISE topicjait, és hogyan építhet biztonságos parancsokat, érzékelőeseményeket, kötéseket és címkeleolvasásokat.",
        "platform": "Példaformátum",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS shell",
          "raw": "Nyers payload vagy topic"
        },
        "bridgeAvailable": "Az MQTT elérhető · {{count}} aktív feliratkozás",
        "bridgeAvailable_one": "Az MQTT elérhető · {{count}} aktív feliratkozás",
        "bridgeUnavailable": "Az MQTT nem elérhető, vagy szétkapcsolt",
        "copy": "Másolás",
        "copied": "Másolva",
        "copyLabel": "{{label}} másolása",
        "copySuccess": "Az MQTT-példa másolva.",
        "copyFailed": "A böngésző nem tudta másolni ezt az MQTT-példát.",
        "broker": {
          "title": "Broker és kapcsolat beállítása",
          "description": "Az MQTT broker a Home Assistant, a RUBISE és az MQTT-kliensek által megosztott üzenetszerver. A RUBISE a Home Assistant MQTT-integrációját használja; nem csatlakozik közvetlenül a brokerhez, és nem tárol brokerhitelesítő adatokat.",
          "whereTitle": "Hol fut a broker",
          "whereBody": "Használja a Mosquitto Broker kiegészítőt Home Assistant OS-en, egy másik megbízható gépet a helyi hálózaton, vagy egy másik, a Home Assistanthoz már beállított brokert.",
          "addressTitle": "Melyik címet használja",
          "addressBody": "A 127.0.0.1 a mosquitto_pub-ot futtató gépet jelenti. Másik számítógépről használja a brokergép LAN-hosztnevét vagy IP-címét.",
          "integrationTitle": "Home Assistant-kapcsolat",
          "integrationBody": "Állítsa be a Beállítások → Eszközök és szolgáltatások → MQTT alatt a broker hosztját, portját, hitelesítését és TLS-beállításait. Az MQTT-kezelő azután válik elérhetővé, hogy a Home Assistant csatlakozott.",
          "securityTitle": "Portok és biztonság",
          "securityBody": "Az 1883-as port általában titkosítatlan MQTT-t, a 8883-as általában TLS-en keresztüli MQTT-t jelent, de használja a brokeren beállított értékeket. Tartsa a parancs-topicokat megbízható hálózaton.",
          "stepInstall": "Telepítse vagy azonosítsa az MQTT brokert, és hozzon létre hitelesítő adatokat a broker dokumentációja szerint.",
          "stepIntegration": "Csatlakoztassa a Home Assistant MQTT-integrációját ahhoz a brokerhez, és győződjön meg róla, hogy elérhető.",
          "stepEnable": "Engedélyezze a RUBISE MQTT-hidat, majd csak azokat a bejövő funkciókat engedélyezze, amelyeket használni szeretne.",
          "stepSubscribe": "Tesztkérés közzététele előtt iratkozzon fel egy állapot- vagy eredmény-topicra.",
          "authNote": "A hitelesített kliensekhez szükség lehet a -u <USERNAME> beállításra és a kliensük biztonságos jelszóbeállítására. TLS-beállításokat, például a --cafile-t csak akkor adjon hozzá, ha a broker megköveteli. A RUBISE soha nem tárolja ezeket a kliensargumentumokat."
        },
        "topics": {
          "title": "Topicok és üzenetirányok",
          "description": "A topic a közzétevők és feliratkozók által használt elnevezett csatorna. Ezek az értékek a jelenlegi RUBISE-konfigurációt követik.",
          "purpose": "Cél",
          "topic": "Jelenlegi topic",
          "direction": "Irány",
          "behavior": "Viselkedés",
          "availability": "Elérhetőség",
          "availabilityDescription": "Megtartott (retained) online/offline hídállapot.",
          "state": "Egyszerű állapot",
          "stateDescription": "Megtartott (retained), géppel olvasható riasztási állapot.",
          "status": "Részletes állapot",
          "statusDescription": "Megtartott (retained) JSON-állapot irányítópultokhoz és panelekhez.",
          "events": "Eseményfolyam",
          "eventsDescription": "Nem megtartott (non-retained) riasztási, biztonsági, integrációs és opcionális érzékelőesemények.",
          "commands": "Parancsok",
          "commandsDescription": "A RUBISE által fogadott és ellenőrzött, nem megtartott (non-retained) kérések.",
          "commandResults": "Parancseredmények",
          "commandResultsDescription": "Nem megtartott (non-retained) elfogadott vagy elutasított eredmény, amely a request_id alapján kapcsolódik.",
          "sensorEvents": "Általános érzékelőesemények",
          "sensorEventsDescription": "A RUBISE által fogadott, nem megtartott (non-retained) normalizált érzékelő-JSON.",
          "retainWarning": "Az elérhetőséget, az állapotot és az állapotinformációt akkor tartsa meg (retain), ha egy aktuális pillanatkép hasznos. A parancsokat, az általános érzékelőeseményeket és a címkeleolvasásokat soha ne tartsa meg."
        },
        "direction": {
          "inbound": "Kliens → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Általános érzékelőesemények",
          "description": "Használja a sensor_event-et, ha a közzétevő teljes normalizált érzékelőobjektumot tud küldeni, amely azonosítót, típust, eseményt és állapotot tartalmaz.",
          "enabled": "Az általános érzékelőesemény-fogadás jelenleg engedélyezve van.",
          "disabled": "Az általános érzékelőesemény-fogadás jelenleg le van tiltva. Tesztelés előtt engedélyezze az Érzékelőkben.",
          "distinction": "Az általános érzékelőesemények már normalizált RUBISE-eseményt írnak le. Az érzékelőnkénti kötések ehelyett egy eszköz meglévő egyszerű állapot-payloadját alakítják át ebbe a normalizált formába."
        },
        "bindings": {
          "title": "Érzékelőnkénti MQTT-kötések",
          "description": "Az MQTT-állapotkötések a kezelt érzékelőkön vannak beállítva az Érzékelők lapon. Egy meglévő eszköz-topicra iratkoznak fel, és a szöveges vagy JSON-állapotát RUBISE-érzékelőeseménnyé alakítják.",
          "openSensors": "Érzékelők megnyitása",
          "stepNew": "Új MQTT-érzékelőhöz nyissa meg az Érzékelők → MQTT-érzékelők → MQTT-érzékelő hozzáadása részt.",
          "stepExisting": "Meglévő kezelt érzékelőhöz szerkessze, és adjon hozzá MQTT állapot-topic kötést.",
          "stepConfigure": "Állítsa be a pontos topicot, a payload formátumát, a QoS-t, az elfogadott értékeket, a JSON-útvonalakat és a megtartott (retained) üzenetek szabályzatát.",
          "stepReload": "Mentse az érzékelőt, és töltse újra az MQTT-hidat, ha egy módosított feliratkozás még nem aktív.",
          "choose": "Beállított kötés",
          "topic": "Pontos topic",
          "format": "Formátum és QoS",
          "acceptedActive": "Nyitott / aktív értékek",
          "acceptedInactive": "Zárt / inaktív értékek",
          "paths": "JSON-útvonalak: állapot={{state}}, érzékelőazonosító={{id}}, kötelező azonosító={{match}}. Ezek egyszerű pontozott útvonalak, nem teljes JSONPath.",
          "mapping": "A szöveges payload-listák pontosak és kis- és nagybetűérzékenyek. Az érintkezőérzékelők a nyitott/zárt értékeket érintkezőállapotokra képezik le; a mozgásérzékelők és más érzékelők a beállított aktív/inaktív értékeket a kezelt érzékelő típusa szerint képezik le.",
          "observability": "Az elutasított kötési payloadok soha nem váltanak ki riasztást. A biztonságos okokat naplózza, és az MQTT_SENSOR_EVENT_REJECTED eseményt kibocsátja az eseményfolyamon, ha az eseményközzététel elérhető; a PIN-eket és hitelesítői titkokat nem tartalmazza.",
          "noBindings": "Nincs beállított MQTT-állapotkötés. Használja az Érzékelők megnyitását egy létrehozásához, majd térjen vissza ide az egyedi példákért.",
          "bridgeDisabled": "Az MQTT-híd le van tiltva.",
          "globalDisabled": "A globális MQTT-érzékelőkötések le vannak tiltva.",
          "sensorDisabled": "A kezelt érzékelő le van tiltva.",
          "bindingDisabled": "Ez a kötés le van tiltva.",
          "topicMissing": "Ennek a kötésnek nincs topicja.",
          "wildcardTopic": "Az érzékelőkötésekhez a helyettesítő karakteres topicok nem engedélyezettek.",
          "reservedTopic": "Ez a topic ütközik egy fenntartott RUBISE-topickal.",
          "ready": "Ez a kötés jogosult a feliratkozásra.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT címkeolvasók",
          "description": "A címkeolvasó egyetlen pontos topicra iratkozik fel, és hitelesítőt mutat be az egységes azonosítási rendszernek. Nem azonos a riasztási parancs-topickal.",
          "choose": "Beállított olvasó",
          "topic": "Pontos leolvasási topic",
          "payload": "Payload formátuma és JSON-útvonal",
          "mode": "Olvasó módja",
          "policy": "Hitelesítés és normalizálás",
          "noReaders": "Nincs beállított MQTT címkeolvasó. Adjon hozzá egyet a Címkeolvasók alatt egy egyedi példa létrehozásához.",
          "safety": "Az ismeretlen hitelesítők alapértelmezés szerint nem csinálnak semmit. A megtartott (retained) leolvasásokat elutasítja, az ismételt eseményazonosítók és a várakozási idők megakadályozzák a duplikátumokat, és minden riasztási művelet továbbra is a szokásos engedélyezési csatornát használja."
        },
        "examples": {
          "subscribeStatus": "Feliratkozás a részletes állapotra",
          "subscribeResults": "Feliratkozás a parancseredményekre",
          "publishCommand": "A kiválasztott parancs közzététele",
          "publishSensorEvent": "Általános érzékelőesemény közzététele",
          "publishBindingActive": "Nyitott vagy aktív kötési állapot közzététele",
          "publishBindingInactive": "Zárt vagy inaktív kötési állapot közzététele",
          "publishTagScan": "Címkeolvasó-leolvasás közzététele"
        },
        "rejections": {
          "reason": "Ok",
          "meaning": "Jelentés",
          "action": "Mit érdemes ellenőrizni",
          "effect": "Riasztásra gyakorolt hatás",
          "invalidPayload": "A JSON vagy payload értelmezése sikertelen volt.",
          "notMapped": "A megfigyelt állapot egyik beállított payload-listával sem egyezett.",
          "idMismatch": "Egy megosztott topicú JSON-üzenet másik érzékelőazonosítóhoz tartozik.",
          "retained": "A broker megtartottnak (retained) jelölte az üzenetet, és a biztonsági szabályzat elutasította.",
          "internal": "A normalizált érzékelőcsatorna nem volt elérhető, vagy a feldolgozás sikertelen volt.",
          "noSubscription": "Nincs feliratkozás",
          "noSubscriptionMeaning": "A RUBISE soha nem kapta meg az üzenetet, mert a híd, a globális kötés, az érzékelő, a kötés vagy a topic inaktív.",
          "checkJson": "Ellenőrizze a JSON-t és a beállított pontozott útvonalakat.",
          "checkLists": "Pontosan egyeztesse a betűzést és a kis- és nagybetűket az elfogadott értékekkel.",
          "checkId": "Ellenőrizze a json_sensor_id_path és a match_sensor_id beállítást.",
          "publishWithoutRetain": "Retain jelző nélkül tegye közzé.",
          "checkLogs": "Tekintse át a biztonságos Home Assistant naplókat és a híd elérhetőségét.",
          "reload": "Engedélyezze az összes kaput, használjon pontos, nem fenntartott topicot, és töltse újra a hidat.",
          "noTrigger": "Elutasítva; nincs riasztási kiváltás.",
          "intentionalIgnore": "Ennél a kötésnél figyelmen kívül hagyva.",
          "notReceived": "Egyetlen esemény sem jut el az érzékelőcsatornába."
        },
        "troubleshooting": {
          "title": "Hibaelhárítás és biztonság",
          "unavailable": "Az „MQTT unavailable” azt jelenti, hogy a Home Assistant nincs brokerhez csatlakoztatva, vagy az MQTT-integráció nincs betöltve.",
          "noResult": "Ha a parancsok nem adnak eredményt, először iratkozzon fel, ellenőrizze a pontos aktuális topicokat, engedélyezze a parancseredményeket, és győződjön meg róla, hogy a forrás engedélyezett.",
          "invalidPayload": "Éles használatra valódi JSON-t használjon. A PowerShell-felhasználók a ConvertTo-Json-t részesítsék előnyben, hogy elkerüljék az idézőjelek eltávolítását.",
          "retained": "A kliensek újracsatlakoztatása előtt távolítsa el a megtartott (retained) parancs-, érzékelő- vagy leolvasási üzeneteket a brokerről.",
          "reload": "A topicok, kötések, olvasók vagy a Felderítés beállításainak módosítása után töltse újra az MQTT-hidat, ha a feliratkozások nem frissülnek.",
          "privacy": "A RUBISE nem tartalmaz PIN-értékeket, nyers hitelesítőket vagy brokerjelszavakat a közzétett eredményekben vagy a szokásos diagnosztikában."
        }
      },
      "errors": {
        "actionFailed": "Az MQTT-művelet sikertelen."
      },
      "modern": {
        "attention": "Figyelmet igényel",
        "bridgeHealth": "Híd állapota",
        "editReader": "Olvasó szerkesztése",
        "section": "MQTT-kezelő szakasz",
        "subscriptions": "Feliratkozások",
        "inbound": "Bejövő funkciók",
        "security": "Biztonsági helyzet",
        "outbound": "Kimenő közzététel",
        "summary": "MQTT működési összefoglaló",
        "collapseReader": "Olvasóbeállítások összecsukása",
        "outboundHelp": "A RUBISE által közzétett állapot- és eseménycsatornák.",
        "noAttention": "Egyetlen MQTT-konfigurációs figyelmeztetés sem igényel figyelmet.",
        "attentionHelp": "Áttekintésre érdemes beállítások vagy futásidejű körülmények.",
        "securityHelp": "Nagy hatású védelmek és az opcionális felderítési viselkedés.",
        "schemaHelp": "Jelenlegi RUBISE MQTT-séma és beállított topic-nyilvántartás.",
        "bridgeHealthHelp": "A Home Assistant MQTT elérhetősége és a jelenlegi RUBISE-kapcsolat összefoglalója.",
        "advancedDescription": "Vizsgálja meg az aktív sémát, a topic-nyilvántartást és a biztonságos payload-példákat.",
        "tagReadersDescription": "Kezelje a megbízható MQTT hitelesítőolvasókat a hitelesítői értékek felfedése nélkül.",
        "sensorsDescription": "Fogadjon normalizált érzékelőeseményeket, és kezelje az érzékelőnkénti MQTT-állapotkötéseket.",
        "inboundHelp": "A RUBISE által elfogadott parancsok, érzékelőesemények, kötések és hitelesítőolvasók.",
        "discoveryDescription": "Tegyen közzé opcionális Home Assistant MQTT-felderítési entitásokat, és válassza ki a jogosult kezelt érzékelőforrásokat.",
        "publishingDescription": "Válassza ki, mely RUBISE állapot- és eseményfolyamok kerüljenek közzétételre, és hogyan kezelje a megtartott (retained) állapotot.",
        "overviewDescription": "Tekintse át egy pillantással a híd állapotát, a kimenő közzétételt, a bejövő vezérlőket és a biztonsági beállításokat.",
        "commandsDescription": "Vezérelje a riasztót egy megbízható MQTT parancs-topicon keresztül, a meglévő engedélyezési csatornával."
      },
      "sensorsTab": {
        "add": "MQTT-érzékelő hozzáadása",
        "turnOn": "Bekapcsolás",
        "listTitle": "MQTT-érzékelők",
        "online": "Online",
        "offline": "Offline",
        "silent": "Néma",
        "tamper": "Szabotázs",
        "healthSensors": "MQTT-érzékelők",
        "listen": "Figyelés",
        "lowBatteryCount": "Alacsony akkumulátorszint",
        "healthTitle": "Érzékelők állapota",
        "state": "Állapot: {{value}}",
        "edit": "Szerkesztés az Érzékelőkben",
        "battery": "Akkumulátor {{value}} %",
        "batteryLow": "Alacsony akkumulátorszint {{value}} %",
        "open": "MQTT-érzékelők megnyitása",
        "lastMessage": "Utolsó üzenet: {{value}}",
        "importZigbee2mqtt": "Importálás a Zigbee2MQTT-ből",
        "genericTitle": "Haladó: megosztott érzékelőesemény-topic",
        "empty": "Még nincs MQTT-érzékelő. Használja az MQTT-érzékelő hozzáadása gombot.",
        "healthHelp": "Az MQTT-érzékelők online állapota, akkumulátora és némasága.",
        "inputOff": "Az MQTT-érzékelőbemenet ki van kapcsolva, ezért az MQTT-érzékelőket figyelmen kívül hagyja.",
        "summary": "Érzékelők: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Figyelmet igényel: {{attention}}",
        "description": "Az MQTT-n keresztül jelentő érzékelők az állapotukkal. Itt vagy az Érzékelőkben adhat hozzá érzékelőket."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Élesítés távol",
          "arm_home": "Élesítés otthon",
          "arm_night": "Élesítés éjszaka",
          "arm_vacation": "Élesítés szabadság",
          "arm_custom_bypass": "Élesítés egyéni kihagyással",
          "disarm": "Hatástalanítás"
        },
        "compatible": "Kompatibilis",
        "title": "Parancsformátum",
        "strict": "Szigorú (RUBISE)",
        "shellExample": "Parancssori teszt",
        "haExample": "Home Assistant MQTT riasztópanel",
        "stateNames": "Állapotnevek az állapot-topicon",
        "help": "Válassza ki, mit fogad el a parancs-topic.",
        "payloadNames": "Parancsnevek (hagyja üresen a szabványos nevekhez)",
        "disarmNeedsCode": "Kompatibilis módban a hatástalanításhoz mindig kód kell.",
        "stateNamesHelp": "Hagyja üresen a Home Assistant állapotneveinek (armed_away, disarmed…) közzétételéhez. Csak akkor adjon meg nevet, ha a billentyűzete mást vár.",
        "strictHelp": "Minden élesítésnek vagy hatástalanításnak tartalmaznia kell kérésazonosítót és lejárati időt. Az ismételt vagy késői üzeneteket elutasítja. Használja saját automatizálásaihoz és RUBISE-eszközökhöz.",
        "compatibleHelp": "Elfogadja, amit a szabványos MQTT riasztóbillentyűzetek küldenek: egyszerű ARM_AWAY vagy DISARM, illetve JSON paranccsal és kóddal. Használja a Home Assistant MQTT riasztópanelhez, Alarmo-szerű billentyűzetekhez és fali táblagépekhez.",
        "compatibleRisk": "Bárki, aki közzé tud tenni erre a topicra, próbálkozhat parancsokkal. A hatástalanításhoz ebben a módban mindig kód kell, és a hibás kódok a PIN-zárolás felé számítanak. Védje a brokert felhasználónévvel és jelszóval."
      },
      "getStarted": {
        "fix": {
          "zones": "Zónák megnyitása",
          "haMqtt": "MQTT beállítása",
          "broker": "MQTT-beállítások megnyitása"
        },
        "status": {
          "broker": "A broker szétkapcsolva",
          "haMqtt": "A Home Assistant MQTT-integrációja nincs beállítva"
        },
        "steps": {
          "input": "Az MQTT-érzékelőbemenet be van kapcsolva",
          "haMqtt": "Home Assistant MQTT-integráció",
          "sensors": "Hozzáadott MQTT-érzékelők: {{count}}",
          "sensors_one": "Hozzáadott MQTT-érzékelők: {{count}}",
          "broker": "Csatlakoztatva az MQTT brokerhez",
          "zones": "Zónában lévő érzékelők: {{count}} / {{total}}",
          "zones_one": "Zónában lévő érzékelők: {{count}} / {{total}}"
        },
        "title": "Első lépések az MQTT-érzékelőkkel",
        "help": {
          "input": "Bekapcsolja az MQTT-hidat és az érzékelőnkénti kötéseket.",
          "sensors": "Az irányított beállítás figyel, amíg Ön kiváltja az egyes érzékelőket.",
          "haMqtt": "Adja hozzá az MQTT-integrációt a Beállítások → Eszközök és szolgáltatások alatt.",
          "broker": "Ellenőrizze, hogy a broker fut-e, és az MQTT-integráció be tud-e jelentkezni.",
          "zones": "A zóna nélküli érzékelő minden élesítési módban számít."
        },
        "description": "Néhány lépés az MQTT hiányától az otthonát védő érzékelőkig."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge belső",
      "externalRfBridge": "RF Bridge külső",
      "mqtt": "MQTT",
      "haEntity": "HA-entitás",
      "custom": "Egyéni",
      "unknown": "Ismeretlen",
      "unmanaged": "Nem kezelt",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Hatástalanítva",
        "arming": "Élesítés",
        "arming_home": "Élesítés otthon",
        "arming_away": "Élesítés távol",
        "armed_home": "Élesítve otthon",
        "armed_away": "Élesítve távol",
        "armed_night": "Élesítve éjszaka",
        "armed_vacation": "Élesítve szabadság",
        "armed_custom_bypass": "Élesítve egyéni kihagyással",
        "pending": "Belépési késleltetés",
        "triggered": "Riasztás",
        "unavailable": "Nem elérhető",
        "unknown": "Ismeretlen",
        "lockedOut": "Zárolva"
      },
      "actions": {
        "armHome": "Élesítés otthon",
        "armAway": "Élesítés távol",
        "armNight": "Élesítés éjszaka",
        "armVacation": "Élesítés szabadság",
        "armCustomBypass": "Egyéni élesítés",
        "disarm": "Hatástalanítás",
        "clear": "Törlés",
        "enter": "Enter",
        "backspace": "Visszatörlés",
        "history": "Előzmények",
        "guidedTest": "Vezetett riasztópróba futtatása"
      },
      "timers": {
        "exit_delay": "Kilépési késleltetés",
        "entry_delay": "Belépési késleltetés",
        "trigger_timeout": "Riasztási időkorlát",
        "lockout": "PIN-zárolás"
      },
      "messages": {
        "ready": "Kész",
        "readyToArm": "Készen áll az élesítésre",
        "sensorsActive": "{{count}} érzékelő aktív",
        "sensorsActive_one": "{{count}} érzékelő aktív",
        "noModesEnabled": "Nincs engedélyezett élesítési mód. Állítsa be a módokat a RUBISE Home Alarmban.",
        "enterPin": "Adja meg a PIN-kódot",
        "pinRequired": "PIN szükséges",
        "wrongPin": "Hibás PIN",
        "pinLocked": "PIN zárolva",
        "commandAccepted": "Parancs elfogadva",
        "commandUnavailable": "A parancs nem érhető el",
        "commandNotAllowed": "A parancs nem engedélyezett",
        "missingCode": "PIN szükséges",
        "invalidPayload": "Érvénytelen parancsadat (payload)",
        "triggeredBy": "Kiváltotta: {{sensor}}",
        "recentActivity": "Legutóbbi tevékenység",
        "activeSensors": "Aktív érzékelők",
        "lastAction": "Utolsó művelet",
        "sourceHealth": "Forrás állapota",
        "configError": "Állítson be egy alarm_control_panel entitást ehhez a kártyához.",
        "eventsUnavailable": "Az élő frissítések nem érhetők el; szükség lehet a lekérdezéses tartalékmódra.",
        "safetyGestureEnabled": "Biztonsági kézmozdulat engedélyezve"
      },
      "editor": {
        "layout": "Elrendezés",
        "autoProfile": "Automatikus profil",
        "updateMode": "Frissítési mód",
        "pinEntryMode": "PIN-megadás módja",
        "showRecentSensors": "Legutóbbi érzékelők megjelenítése",
        "showActiveSensors": "Aktív érzékelők megjelenítése",
        "showZones": "Zónák megjelenítése",
        "showSourceHealth": "Forrás állapotának megjelenítése",
        "sosEnabled": "Biztonsági kézmozdulat",
        "sosGesture": "Kézmozdulat",
        "sosHoldSeconds": "Nyomva tartás (mp)",
        "activityTimeFormat": {
          "label": "Tevékenység ideje",
          "elapsed": "Mennyi ideje",
          "clock": "Pontos idő",
          "both": "Mindkettő"
        },
        "moreViewMode": {
          "label": "További részletek nézete",
          "takeover": "Kártyaképernyő",
          "dialog": "Felugró ablak"
        },
        "iconUrl": {
          "label": "Egyéni ikon URL-je",
          "description": "Opcionális kép URL-je. Ha nem érhető el, a RUBISE embléma jelenik meg."
        },
        "hiddenAction": {
          "title": "Rejtett művelet",
          "enabled": "Rejtett művelet engedélyezése",
          "description": "Opcionális rejtett kézmozdulat vész-/SOS-műveletekhez látható SOS-gomb nélkül.",
          "gesture": "Kézmozdulat",
          "gestures": {
            "disabled": "Letiltva",
            "cornerTopLeft": "Bal felső sarok nyomva tartása",
            "cornerTopRight": "Jobb felső sarok nyomva tartása",
            "cornerBottomLeft": "Bal alsó sarok nyomva tartása",
            "cornerBottomRight": "Jobb alsó sarok nyomva tartása",
            "holdDisarm": "Hatástalanítás nyomva tartása",
            "holdPinButton": "Billentyűzetgomb nyomva tartása"
          },
          "holdSeconds": "Nyomva tartás időtartama",
          "pinButton": "Billentyűzetgomb",
          "confirm": "Megerősítés megkövetelése",
          "disarmWarning": "Ha a Hatástalanítás PIN-megerősítést nyit meg, tartalékként állítson be billentyűzetgombos kézmozdulatot."
        },
        "language": {
          "label": "Nyelv",
          "auto": "Automatikus",
          "description": "Az automatikus beállítás előbb a RUBISE panel nyelvét követi, ha elérhető, majd a Home Assistant nyelvét, tartalékként az angolt."
        }
      },
      "pin": {
        "code": "Kód",
        "enterCode": "Adja meg a kódot",
        "enterCodeForAction": "Adja meg a kódot: {{action}}"
      },
      "status": {
        "ready": "Kész",
        "readyToArm": "Készen áll az élesítésre",
        "protected": "Védett",
        "stateUnavailable": "Az állapot nem elérhető",
        "alarmTriggered": "Riasztás aktív",
        "triggeredBy": "Kiváltotta: {{sensor}}",
        "entryDelay": "Belépési késleltetés · {{time}}",
        "exitDelay": "Kilépési késleltetés · {{time}}",
        "lockedOutRemaining": "Zárolva · {{time}}",
        "activeSensors": "{{count}} aktív érzékelő",
        "activeSensors_one": "{{count}} aktív érzékelő",
        "lastSensor": "Utolsó érzékelő: {{sensor}}",
        "lastActivity": "Utolsó tevékenység: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktív érzékelők",
        "recentActivity": "Legutóbbi tevékenység"
      },
      "sensors": {
        "more": "+ {{count}} további",
        "more_one": "+ {{count}} további",
        "noneActive": "Nincs aktív érzékelő",
        "noRecentActivity": "Nincs legutóbbi tevékenység"
      },
      "more": {
        "showAll": "Mind megjelenítése",
        "back": "Vissza",
        "close": "Bezárás",
        "recentActivityTitle": "Legutóbbi tevékenység",
        "activeSensorsTitle": "Aktív érzékelők",
        "count": "{{count}} elem",
        "count_one": "{{count}} elem"
      },
      "hiddenAction": {
        "ready": "A művelet kész",
        "confirm": "Megerősítés",
        "cancel": "Mégse",
        "sent": "Művelet elküldve",
        "failed": "A művelet sikertelen",
        "prompt": "Erősítse meg a műveletet, vagy vonja vissza."
      },
      "sensorStates": {
        "open": "Nyitva",
        "closed": "Zárva",
        "detected": "Észlelve",
        "clear": "Nincs észlelés",
        "active": "Aktív",
        "inactive": "Inaktív",
        "wet": "Nedves",
        "dry": "Száraz",
        "on": "Be",
        "off": "Ki",
        "cleared": "Lezárva",
        "alarm": "Riasztó",
        "triggered": "Riasztás",
        "motion": "Mozgás",
        "no_motion": "Nincs mozgás",
        "normal": "Normál",
        "idle": "Tétlen",
        "activity": "Tevékenység"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Egyéni érzékelő"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Elfogadva",
        "armingHome": "Élesítés folyamatban (otthon)",
        "armingAway": "Élesítés folyamatban (távol)",
        "armingNight": "Élesítés folyamatban (éjszaka)",
        "armingVacation": "Élesítés folyamatban (szabadság)",
        "armingCustom": "Élesítés folyamatban (egyéni)",
        "disarmed": "Hatástalanítva",
        "sending": "Küldés...",
        "confirming": "Megerősítés...",
        "triggering": "Kiváltás...",
        "codeRequired": "Kód szükséges",
        "invalidCode": "Érvénytelen kód",
        "lockedOut": "Zárolva - {{time}}",
        "commandNotAllowed": "A parancs nem engedélyezett",
        "cannotArmOpenSensors": "Nem élesíthető - nyitott érzékelők",
        "alarmUnavailable": "A riasztó nem érhető el",
        "commandRejected": "Parancs elutasítva",
        "sosAcknowledged": "SOS tudomásul véve",
        "sosCleared": "SOS lezárva"
      },
      "settings": {
        "title": "Áttekintő kártya",
        "description": "Állítsa be az Áttekintés lapon megjelenő kompakt riasztókártyát.",
        "theme": {
          "label": "Kártya témája",
          "description": "Válassza ki az Áttekintés riasztókártya színstílusát.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Kék",
            "noir": "Noir",
            "red": "Piros",
            "gold": "Arany",
            "green": "Zöld",
            "pink": "Rózsaszín",
            "auto": "Automatikus"
          }
        },
        "matchThemeElements": {
          "label": "Kártyavezérlők igazítása a laphoz",
          "description": "A kiválasztott téma színét alkalmazza a műveletgombokra, a billentyűzet kiemeléseire, a tevékenységpaneleken, a szegélyekre és a fényre. A kritikus riasztási állapotok továbbra is figyelmeztető színeket használnak."
        },
        "themeGlow": {
          "label": "Téma fénye",
          "description": "Lágy fény és a téma színének árnyalata a kártyán. Kapcsolja ki az egyszerű kártyához.",
          "options": {
            "off": "Ki",
            "soft": "Lágy",
            "full": "Teljes"
          }
        },
        "showHeaderIcon": {
          "label": "Fejléc ikonjának megjelenítése",
          "description": "A RUBISE emblémát vagy saját képét mutatja a kártya címe mellett."
        },
        "activeSensorLimit": {
          "label": "Megjelenített aktív érzékelők",
          "description": "A 0 elrejti az aktív érzékelőket. Figyelő- vagy falipanel-elrendezésekhez használjon nagyobb értéket."
        },
        "recentActivityLimit": {
          "label": "Megjelenített legutóbbi tevékenység",
          "description": "A 0 elrejti a legutóbbi tevékenységet."
        },
        "keypadMode": {
          "label": "Billentyűzet viselkedése",
          "description": "A Mindig megjelenít opció falipaneleknél hasznos.",
          "options": {
            "auto": "Megjelenítés szükség esetén",
            "always": "Billentyűzet mindig látható",
            "hidden": "Billentyűzet elrejtése"
          }
        },
        "pinPromptArm": {
          "label": "PIN-kérés élesítéskor",
          "description": "Szabályozza, mikor kér PIN-kódot a kártya élesítés előtt. A háttérrendszer PIN-ellenőrzései továbbra is érvényesek."
        },
        "pinPromptDisarm": {
          "label": "PIN-kérés hatástalanításkor",
          "description": "Szabályozza, mikor kér PIN-kódot a kártya hatástalanítás előtt. A háttérrendszer PIN-ellenőrzései továbbra is érvényesek."
        },
        "pinPrompt": {
          "options": {
            "system": "A riasztó beállításainak használata",
            "always": "Mindig kérdezzen előbb",
            "onReject": "Csak szükség esetén kérdezzen"
          }
        },
        "fastFeedback": {
          "label": "Gyors vizuális visszajelzés",
          "description": "Azonnal frissíti a kártyát, amíg a Home Assistant megerősíti a riasztó állapotát."
        },
        "showSensorSource": {
          "label": "Érzékelő forrásának megjelenítése"
        },
        "showSensorDuration": {
          "label": "Érzékelő időtartamának megjelenítése"
        },
        "layout": {
          "label": "Kártya elrendezése",
          "description": "Válassza ki, mennyi információt mutasson az Áttekintés riasztókártya.",
          "options": {
            "auto": "Automatikus",
            "compact": "Kompakt",
            "standard": "Szokásos",
            "monitor": "Figyelő",
            "wallPanel": "Falipanel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN-megerősítő képernyő",
          "description": "Célzott PIN-megerősítő képernyőt jelenít meg a védett riasztási parancsok elküldése előtt."
        },
        "pinTakeoverTimeout": {
          "label": "PIN-megerősítés időkorlátja",
          "description": "Mennyi ideig marad nyitva a megerősítő képernyő, mielőtt automatikusan megszakad."
        },
        "keypadButtonSize": {
          "label": "Billentyűzetgombok mérete",
          "description": "Válassza ki az Áttekintés riasztókártya billentyűzetgombjainak méretét."
        },
        "keypadDensity": {
          "label": "Billentyűzet térköze",
          "description": "Válassza ki, milyen szorosan álljanak a billentyűzet gombjai."
        },
        "unavailableGrace": {
          "label": "Elérhetetlenségi türelmi idő",
          "description": "Az utolsó ismert kártyaállapotot ennyi másodpercig mutatja, miközben a Home Assistant újracsatlakozik. A 0 azonnal a nem elérhető állapotot jeleníti meg."
        },
        "sos": {
          "title": "SOS / Kényszer megjelenítése",
          "description": "Szabályozza, hogyan jeleníti meg az Okos riasztókártya az aktív vészhelyzeti eseményeket. A néma kényszer rejtve marad, hacsak kifejezetten nem engedélyezi.",
          "showSosIncidents": {
            "label": "SOS-események megjelenítése",
            "description": "A látható SOS- vagy hangos pánikeseményeket mutatja a kártyán."
          },
          "showDuressIncidents": {
            "label": "Kényszeresemények megjelenítése",
            "description": "A néma kényszereseményeket mutatja ezen a kártyán. Megosztott vagy nyilvános irányítópultokon hagyja kikapcsolva."
          },
          "showButton": {
            "label": "Látható SOS-gomb megjelenítése",
            "description": "Hozzáad egy nyomva tartással megerősíthető SOS-gombot. Alapértelmezés szerint ki van kapcsolva, hogy elkerülje a véletlen pánikműveleteket."
          },
          "holdSeconds": {
            "label": "SOS-gomb nyomva tartási ideje",
            "description": "Mennyi ideig kell nyomva tartani a látható SOS-gombot, mielőtt megjelenik a megerősítés."
          },
          "showAcknowledge": {
            "label": "Tudomásulvétel művelet megjelenítése",
            "description": "Lehetővé teszi, hogy a kártya tudomásul vegye az aktív eseményeket, ha a háttérrendszer szabályzata megengedi."
          },
          "showClear": {
            "label": "Lezárás művelet megjelenítése",
            "description": "Lehetővé teszi, hogy a kártya lezárja az aktív eseményeket, ha a háttérrendszer szabályzata megengedi."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN-megerősítő képernyő",
        "pinTakeoverTimeout": "PIN-megerősítés időkorlátja",
        "keypadButtonSize": "Billentyűzetgombok mérete",
        "keypadDensity": "Billentyűzet térköze",
        "advancedKeypad": "Billentyűzet beállításai",
        "keypadMode": "Billentyűzet viselkedése",
        "activeSensorLimit": "Megjelenített aktív érzékelők",
        "recentActivityLimit": "Megjelenített legutóbbi tevékenység"
      },
      "keypad": {
        "size": {
          "auto": "Automatikus",
          "small": "Kicsi",
          "medium": "Közepes",
          "large": "Nagy",
          "xl": "Extra nagy",
          "custom": "Egyéni"
        },
        "density": {
          "compact": "Kompakt",
          "balanced": "Kiegyensúlyozott",
          "comfortable": "Kényelmes"
        }
      },
      "takeover": {
        "title": "Parancs megerősítése",
        "prompt": "Adjon meg érvényes PIN-kódot a művelet megerősítéséhez: {{action}}.",
        "cancel": "Mégse",
        "ok": "OK",
        "timeout": "Megszakad: {{seconds}} mp",
        "accepted": "Parancs elfogadva",
        "cancelled": "PIN-megadás megszakítva",
        "expired": "A PIN-megadás időkorlátja lejárt",
        "invalidPin": "Érvénytelen PIN",
        "lockedOut": "Zárolva",
        "commandRejected": "Parancs elutasítva"
      },
      "layouts": {
        "monitorLabel": "Érzékelőfigyelő",
        "recentCount": "{{count}} friss",
        "recentCount_one": "{{count}} friss"
      },
      "pin": {
        "sosControlGeneric": "Művelet elérhető - adja meg a vezérlő PIN-kódot",
        "sosControlAcknowledge": "SOS aktív - a tudomásulvételhez adja meg az SOS vezérlő PIN-kódot",
        "sosControlClear": "SOS aktív - a lezáráshoz adja meg az SOS vezérlő PIN-kódot",
        "sosControlAcknowledgeThenClear": "SOS aktív - a tudomásulvételhez adja meg az SOS vezérlő PIN-kódot. A lezáráshoz adja meg újra."
      },
      "unavailable": {
        "stateUnavailable": "Az állapot nem elérhető",
        "reconnecting": "Újracsatlakozás...",
        "lastKnown": "Utolsó ismert",
        "reconnectingLastKnown": "Újracsatlakozás... az utolsó ismert állapot látható.",
        "commandNotSent": "A parancsot nem sikerült elküldeni. A Home Assistant újracsatlakozik."
      },
      "sos": {
        "title": "SOS-esemény aktív",
        "duressTitle": "Vészhelyzeti esemény aktív",
        "active": "Aktív",
        "acknowledged": "Tudomásul véve",
        "activeFor": "aktív: {{time}}",
        "source": "Forrás: {{source}}",
        "acknowledge": "Tudomásulvétel",
        "acknowledgeWithPin": "Tudomásulvétel PIN-nel",
        "clear": "Lezárás",
        "clearWithPin": "Lezárás PIN-nel",
        "acknowledgeCommand": "SOS-esemény tudomásulvétele",
        "clearCommand": "SOS-esemény lezárása",
        "noActiveIncident": "Nincs aktív SOS-esemény",
        "button": "SOS",
        "buttonAria": "Tartsa nyomva az SOS vészhelyzet indításához",
        "buttonHold": "Tartsa nyomva: {{seconds}} mp",
        "behaviors": {
          "silent_duress": "Néma kényszer",
          "silent_disarm": "Néma kényszer",
          "loud_panic": "Hangos pánik",
          "incident_only": "Csak esemény",
          "trigger_alarm": "Riasztás kiváltása",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Még nyitva",
        "consequenceBypass": "Ha a riasztó élesítésekor még nyitva vannak, kihagyva maradnak, amíg be nem záródnak.",
        "consequenceViolation": "Ha a riasztó élesítésekor még nyitva vannak, riasztást váltanak ki.",
        "armAnyway": "Élesítés mégis",
        "cancel": "Mégse",
        "cancelled": "Az élesítés megszakítva.",
        "armingWithOpen": "Élesítés. Még nyitva: {{sensors}}",
        "bypassed": "Kihagyva, amíg be nem záródik: {{sensors}}",
        "verificationFailed": "Az ajtók és ablakok állapotát nem sikerült ellenőrizni.",
        "unavailableSensor": "{{name}} (nem elérhető)"
      }
    },
    "alarmCard": {
      "title": "Riasztókártya",
      "description": "Regisztrálja a RUBISE kártyaerőforrást, másolja az irányítópult-sablonokat, és kezelje a minimálisan beállított kártyák tartalék alapértelmezéseit.",
      "sections": {
        "appearance": {
          "title": "Tartalék kártyamegjelenés",
          "description": "Szabályozza, hogyan jelenik meg a RUBISE egyéni riasztókártya az irányítópultokon."
        },
        "content": {
          "title": "Tartalék irányítópult-tartalom",
          "description": "Válassza ki, mennyi érzékelőinformáció jelenjen meg a kártyán."
        },
        "keypad": {
          "title": "Tartalék billentyűzet és PIN",
          "description": "Állítsa be, hogyan kéri és jeleníti meg a kártya a PIN-megadást."
        },
        "setup": {
          "title": "Okos kártya beállítása",
          "description": "Regisztrálja az egyéni kártyaerőforrást, és tekintse át a kézi beállítás útmutatóját."
        },
        "manual": {
          "title": "Kézi beállítás",
          "description": "Másolja ki az erőforrás-URL-t vagy a kártya YAML-ját, ha inkább saját maga állítja be a kártyát."
        }
      },
      "setupGuidance": {
        "title": "Beállítási útmutató",
        "description": "Regisztrálja az erőforrást, indítsa újra vagy töltse újra a Home Assistantot, majd adja hozzá és állítsa be az egyes RUBISE kártyákat az irányítópult kártyaszerkesztőjében.",
        "perCard": "Minden irányítópult-kártyának lehet saját elrendezése, mérete, témája, billentyűzet-viselkedése és érzékelőmegjelenítése.",
        "globalFallback": "A globális beállítások csak tartalék alapértelmezések. A kártyánkénti beállítások elsőbbséget élveznek."
      },
      "templates": {
        "title": "Kártyasablonok",
        "description": "Másoljon kiinduló YAML-konfigurációt különböző irányítópult-típusokhoz.",
        "standard": "Szokásos irányítópult-kártya",
        "mobile": "Kompakt mobilkártya",
        "wall": "Táblagép / falipanel kártya",
        "monitor": "Érzékelőfigyelő kártya",
        "compatibility": "Kompatibilitási kártya",
        "copy": "YAML másolása",
        "copied": "Másolva"
      },
      "everyday": {
        "description": "Alapértelmezések minden RUBISE kártyához. Egy kártya felülbírálhatja őket az irányítópult-szerkesztőben."
      },
      "globalFallback": {
        "title": "Globális tartalék alapértelmezések",
        "description": "Csak akkor használatos, ha egy RUBISE kártya nem határozza meg saját beállításait. Az eszközönkénti elrendezéshez az irányítópult-szerkesztőben állítsa be az egyes kártyákat.",
        "advanced": "Speciális tartalék alapértelmezések"
      },
      "smartSetup": {
        "title": "Okos RUBISE Home Alarm kártya",
        "description": "Regisztrálja a RUBISE egyéni kártyaerőforrást, majd indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a kártyát az irányítópulthoz.",
        "resource": {
          "title": "Kártyaerőforrás",
          "register": "Okos kártya erőforrásának regisztrálása",
          "check": "Erőforrás ellenőrzése",
          "installed": "Telepítve",
          "missing": "Hiányzik",
          "reloadRequired": "Regisztrálva",
          "manualRequired": "Kézi beállítás szükséges",
          "unknown": "Ismeretlen",
          "registered": "Regisztrálva",
          "refreshNotice": "Az erőforrás regisztrálva. Indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a RUBISE kártyát az irányítópult-szerkesztőben.",
          "reloadNotice": "Indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a RUBISE kártyát az irányítópult-szerkesztőben.",
          "refreshHelp": "Ha a kártya nem jelenik meg a kártyaválasztóban, indítsa újra vagy töltse újra a Home Assistantot, majd nyissa meg újra az irányítópult-szerkesztőt.",
          "refreshButton": "Home Assistant újratöltése",
          "refreshConfirm": "Újratölti most a Home Assistantot? A nem mentett irányítópult-módosítások elveszhetnek."
        },
        "suggestions": {
          "title": "Beállítási javaslatok",
          "expert": {
            "title": "Haladó",
            "description": "Regisztrálja a kártyaerőforrást, majd adja hozzá a kártyát kézzel bármelyik irányítópulthoz."
          },
          "recommended": {
            "title": "Ajánlott",
            "description": "Használja a RUBISE okos kártyát fő riasztókártyaként. Az erőforrás regisztrálása után adja hozzá kézzel az Áttekintéshez. Ha csak egy látható kártyát szeretne, az alapértelmezett Home Assistant riasztókártyát saját kezűleg eltávolíthatja vagy elrejtheti."
          },
          "compatibility": {
            "title": "Kompatibilitás",
            "description": "Használja mindkét kártyát. Hagyja láthatóan az alapértelmezett Home Assistant riasztókártyát, és adja hozzá mellé a RUBISE okos kártyát."
          }
        },
        "manual": {
          "title": "Kézi kártyabeállítás",
          "subtitle": "Erőforrás-URL és példa YAML a haladó/kézi beállításhoz.",
          "resourceUrl": "Erőforrás-URL",
          "resourceType": "Erőforrás típusa",
          "module": "JavaScript-modul",
          "cardYaml": "Kártya YAML",
          "copyResource": "Erőforrás-URL másolása",
          "copyYaml": "Kártya YAML másolása",
          "copied": "Másolva"
        }
      },
      "header": {
        "title": "Riasztókártya",
        "description": "Regisztrálja a RUBISE kártyaerőforrást, indítsa újra vagy töltse újra a Home Assistantot, majd adja hozzá és állítsa be az egyes RUBISE kártyákat az irányítópult kártyaszerkesztőjében.",
        "guidance": "Minden irányítópult-kártyának lehet saját elrendezése, mérete, témája, billentyűzet-viselkedése és érzékelőmegjelenítése. A kártyánkénti beállítások elsőbbséget élveznek."
      }
    },
    "severity": {
      "info": "Infó",
      "warning": "Figyelmeztetés",
      "critical": "Kritikus",
      "emergency": "Vészhelyzet"
    },
    "sos": {
      "title": "SOS / Kényszer",
      "description": "Állítsa be a néma kényszert, a pánikműveleteket, a csak vészhelyzeti forrásokat, az esemény-értesítéseket és a külső SOS-automatizálási eseményeket.",
      "status": {
        "disabled": "Letiltva",
        "ready": "Kész",
        "active": "Aktív esemény",
        "acknowledged": "Tudomásul véve"
      },
      "profiles": {
        "duress": "Kényszer",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Néma kényszer",
        "loudPanic": "Hangos pánik",
        "incidentOnly": "Csak esemény",
        "triggerAlarm": "Riasztás kiváltása",
        "silentDuressDescription": "Nyugodtan hagyja a szokásos riasztófelületeket, miközben rejtett vészhelyzeti eseményt hoz létre, és értesíti a megbízható célokat.",
        "loudPanicDescription": "Látható vészhelyzeti eseményt hoz létre, és vészhelyzeti értesítéseket küld. Szirénákkal vagy vészhelyzeti műveletekkel párosítható.",
        "incidentOnlyDescription": "SOS/Kényszer eseményt hoz létre és értesít róla anélkül, hogy a riasztó állapotát megváltoztatná.",
        "triggerAlarmDescription": "SOS/Kényszer eseményt hoz létre, és a szokásos riasztási csatornán keresztül riasztást vált ki.",
        "silent_duress": {
          "label": "Néma kényszer",
          "description": "Nyugodtan hagyja a szokásos riasztófelületeket, miközben rejtett vészhelyzeti eseményt hoz létre, és értesíti a megbízható célokat."
        },
        "loud_panic": {
          "label": "Hangos pánik",
          "description": "Látható vészhelyzeti eseményt hoz létre, és vészhelyzeti értesítéseket küld. Szirénákkal vagy vészhelyzeti műveletekkel párosítható."
        },
        "incident_only": {
          "label": "Csak esemény",
          "description": "SOS/Kényszer eseményt hoz létre és értesít róla anélkül, hogy a riasztó állapotát megváltoztatná."
        },
        "trigger_alarm": {
          "label": "Riasztás kiváltása",
          "description": "SOS/Kényszer eseményt hoz létre, és a szokásos riasztási csatornán keresztül riasztást vált ki."
        }
      },
      "behavior": {
        "title": "Viselkedés",
        "guideTitle": "Viselkedési útmutató"
      },
      "fields": {
        "clearAtPanelHelp": "A kényszer- vagy SOS-PIN eseményt indít, a fizikai panelen megadott normál PIN pedig véget vet neki, bármit is mond ez a beállítás.",
        "enabled": "SOS / Kényszer engedélyezése",
        "enabledHelp": "Lehetővé teszi, hogy a vészhelyzeti PIN-kódok, a beállított források, a kártyakézmozdulatok és a hardverpanelek SOS / Kényszer eseményeket hozzanak létre.",
        "defaultDuressBehavior": "Alapértelmezett Kényszer-viselkedés",
        "defaultDuressBehaviorHelp": "A néma kényszer nyugodtan hagyja a szokásos riasztófelületeket, miközben értesíti a megbízható célokat.",
        "defaultSosBehavior": "Alapértelmezett SOS-viselkedés",
        "defaultSosBehaviorHelp": "A hangos pánik kifejezett vészhelyzeti jelzésekre való, és beállítható úgy, hogy riasztást váltson ki.",
        "blockAudibleDuringDuress": "Az automatizálások maradjanak csendben kényszer alatt",
        "blockAudibleDuringDuressHelp": "Amíg kényszeresemény aktív, az automatizálások kihagyják a hanggal járó lépéseket, például a szirénákat, hangszórókat és beszélt üzeneteket. A lámpák, webhookok és értesítések továbbra is futnak. Ha ezt kikapcsolja, egy automatizálás megszólaltathat egy szirénát, és felfedheti, hogy valaki segítséget kért.",
        "unknownSoundTitle": "A RUBISE nem tudja megállapítani, hogy ezek a lépések hanggal járnak-e",
        "unknownSoundBody": "Ezek az automatizálási lépések kényszer alatt is futnak. Ha valamelyik szirénát vagy hangszórót vezérel, felfedheti, hogy valaki segítséget kért. Ellenőrizze mindegyiket, és távolítson el minden hanggal járó lépést.",
        "unknownSoundMore": "És még {{count}}.",
        "unknownSoundMore_one": "És még {{count}}.",
        "includeDuressDetailsInEvents": "Kényszerrészletek szerepeltetése az eseményekben",
        "includeDuressDetailsInEventsHelp": "Alapértelmezés szerint ki van kapcsolva, így a Home Assistant események, az MQTT és az ESPHome-csomópontok a kényszereseményt szokásos néma SOS-ként mutatják. Csak privát megfigyeléshez kapcsolja be: bármi, ami Home Assistant eseményekre vagy MQTT-re feliratkozott, láthatja, hogy kényszert használtak. Az „SOS lezárva” reakciók kényszeresemény esetén soha nem futnak le, ezzel a beállítással sem."
      },
      "incident": {
        "title": "Jelenlegi eseményállapot",
        "none": "Nincs aktív SOS-esemény.",
        "activeTitle": "Vészhelyzeti esemény aktív",
        "acknowledgedTitle": "Vészhelyzeti esemény tudomásul véve",
        "started": "Elindítva: {{time}}",
        "source": "Forrás: {{source}}",
        "clearHelp": "A lezárás leállítja az ismételt értesítéseket, és rögzíti, ki oldotta meg a vészhelyzetet.",
        "acknowledgedBy": "Tudomásul vette: {{actor}}, ekkor: {{time}}",
        "acknowledgeHelp": "A tudomásulvétel rögzíti, hogy egy rendszergazda látta az eseményt. Az esemény a lezárásig aktív marad.",
        "acknowledgeDialogHelp": "Az esemény tudomásulvételéhez adjon meg rendszergazdai PIN-t vagy engedélyezett SOS-eseményvezérlő PIN-t.",
        "acknowledgeAdminPinHelp": "Adjon meg rendszergazdai PIN-t vagy érvényes SOS-eseményvezérlő PIN-t, amely jogosult események tudomásulvételére.",
        "clearAdminPinHelp": "Adjon meg rendszergazdai PIN-t vagy érvényes SOS-eseményvezérlő PIN-t, amely jogosult események lezárására."
      },
      "pins": {
        "title": "PIN-beállítások",
        "duressTitle": "Kényszer-PIN",
        "duressDescription": "Akkor használja, ha valakit hatástalanításra kényszerítenek. A rendszer normálisan hatástalanítottnak tűnhet, miközben a megbízható kapcsolatok csendben értesülnek, és Kényszer-esemény kerül rögzítésre.",
        "sosTitle": "SOS PIN",
        "sosDescription": "Kifejezett pánik- vagy vészhelyzeti aktiváláshoz használja. A kiválasztott viselkedéstől függően hangos pánikot hozhat létre, riasztást válthat ki, vagy csak eseményként rögzített vészhelyzetet hozhat létre.",
        "defaultWarning": "Az alapértelmezett vészhelyzeti PIN-kódok könnyen kitalálhatók. Az SOS / Kényszer mód használata előtt módosítsa a Kényszer-PIN-t, az SOS PIN-t és az SOS-eseményvezérlő PIN-t, vagy tesztelés céljából jelölje be a „Tudomásul veszem” négyzetet az alapértelmezett PIN-kódok engedélyezéséhez.",
        "newDuressPin": "Új Kényszer-PIN",
        "newSosPin": "Új SOS PIN",
        "duressDefaultPin": "Alapértelmezett Kényszer-PIN: {{pin}}",
        "sosDefaultPin": "Alapértelmezett SOS PIN: {{pin}}",
        "defaultPinHelp": "A vészhelyzeti mód használata előtt módosítsa ezt a PIN-t. Az alapértelmezett vészhelyzeti PIN-kódokat az engedélyezés előtt módosítani vagy kifejezetten megerősíteni kell.",
        "confirmDefaultPin": "Tudomásul veszem, és engedélyezem az alapértelmezett vészhelyzeti PIN-kódokat",
        "incidentControlSection": "Eseményvezérlés",
        "incidentControlTitle": "SOS-eseményvezérlő PIN",
        "incidentControlDescription": "Opcionális PIN, amellyel a szokásos riasztóbillentyűzetről tudomásul vehető vagy lezárható egy aktív SOS/Kényszer esemény. Ez a PIN nem vált ki SOS-t. Csak aktív SOS/Kényszer esemény alatt működik.",
        "incidentControlDefaultPin": "Alapértelmezett SOS-eseményvezérlő PIN: {{pin}}",
        "incidentControlMode": "Amikor ezt a PIN-t megadják",
        "incidentControlModeHelp": "Válassza ki, mit tegyen ez a PIN aktív SOS/Kényszer esemény alatt.",
        "incidentControlModeHelpAcknowledgeThenClear": "Az első érvényes megadás tudomásul veszi az aktív eseményt, és szünetelteti az emlékeztetőket. A második érvényes megadás lezárja.",
        "incidentControlModes": {
          "disabled": "Ne tegyen semmit / Letiltva",
          "acknowledge": "Esemény tudomásulvétele",
          "clear": "Esemény lezárása",
          "acknowledgeThenClear": "Először tudomásulvétel, a második megadásra lezárás"
        },
        "newIncidentControlPin": "Új SOS-eseményvezérlő PIN",
        "adminPinDialogHelp": "A vészhelyzeti PIN módosításának engedélyezéséhez adjon meg egy meglévő rendszergazdai PIN-t.",
        "defaultPinChanged": "Az alapértelmezett PIN módosítva lett.",
        "offWarning": "Az SOS / Kényszer ki van kapcsolva, ezért ezek a PIN-kódok még nem csinálnak semmit."
      },
      "notifications": {
        "title": "Értesítések és eszkaláció",
        "severity": "Súlyosság",
        "severityHelp": "Szabályozza, hogyan kézbesíti a meglévő értesítési motor az SOS/Kényszer értesítéseket, beleértve az eszközönkénti hang-, rezgés- és hangerő-felülbírálási szabályokat.",
        "repeatUntil": "Értesítések ismétlése",
        "repeatUntilHelp": "Szabályozza, mikor szűnnek meg a vészhelyzeti emlékeztetők.",
        "repeatInterval": "Ismétlési időköz (másodperc)",
        "repeatIntervalHelp": "Legalább 30 másodperc. Az alapértelmezés 300 másodperc.",
        "groupsHelp": "Értesítési csoportok, amelyek megkapják az SOS / Kényszer eseményeket.",
        "devicesHelp": "Közvetlen értesítési eszközök, amelyek megkapják az SOS / Kényszer eseményeket.",
        "volumeOverrideTitle": "Hangerő-felülbírálás",
        "volumeOverrideHint": "A hangerő-felülbírálás eszközönként az Értesítések > Eszközök alatt szabályozható.",
        "openDevices": "Értesítési eszközök megnyitása",
        "peopleLabel": "Értesítendő személyek",
        "peopleHelp": "Minden személy értesítést kap az összes hozzá rendelt telefonon. Az a telefon, amelyen mindkét alkalmazás megvan, csak egyszer kap értesítést, a RUBISE alkalmazáson keresztül.",
        "personNoPhone": "Nincs telefon hozzárendelve. Rendelj hozzá egyet a Felhasználók résznél.",
        "noPeople": "Még nincs engedélyezett felhasználó. Adj hozzá személyeket a Felhasználók résznél.",
        "moreTargets": "További célok",
        "moreTargetsCount": "További célok ({{count}} kiválasztva)",
        "moreTargetsCount_one": "További célok ({{count}} kiválasztva)",
        "moreTargetsHelp": "Értesítési csoportok és egyedi telefonok azokhoz a telepítésekhez, amelyek nem személyekre épülnek.",
        "volumeOverrideCompanionHint": "Csak a Companion alkalmazással rendelkező telefonokra vonatkozik, és eszközönként állítható be az Értesítések > Eszközök részben. A RUBISE alkalmazással rendelkező telefonok az alkalmazásban beállított riasztási hangot használják."
      },
      "repeat": {
        "never": "Ne ismételje",
        "acknowledged": "Tudomásulvételig",
        "cleared": "Lezárásig"
      },
      "sources": {
        "title": "Vészhelyzeti források",
        "description": "A dedikált érzékelők és hardverbemenetek SOS / Kényszer eseményeket hozhatnak létre anélkül, hogy normál riasztóvezérlővé válnának.",
        "addTitle": "Vészhelyzeti forrás hozzáadása",
        "editTitle": "Vészhelyzeti forrás szerkesztése",
        "profile": "Profil",
        "behavior": "Viselkedés",
        "participation": "Részvétel a riasztásban",
        "emergencyOnly": "Csak vészhelyzeti forrás",
        "alsoAlarmSensor": "Riasztóérzékelő is",
        "emergencyOnlyHelp": "A csak vészhelyzeti források egy rejtett, nem kiváltó SOS-zónába kerülnek. A Riasztóérzékelő is lehetőséget csak akkor használja, ha ugyanennek a bemenetnek részt kell vennie a normál riasztási módokban is."
      },
      "actions": {
        "acknowledge": "Tudomásulvétel",
        "clearIncident": "Esemény lezárása",
        "setDuressPin": "Kényszer-PIN beállítása",
        "setSosPin": "SOS PIN beállítása",
        "addSource": "Forrás hozzáadása",
        "testDuress": "Kényszeresemény tesztelése",
        "testSos": "SOS-esemény tesztelése",
        "setIncidentControlPin": "SOS-vezérlő PIN beállítása"
      },
      "recent": {
        "title": "Legutóbbi események",
        "empty": "Nincs megjeleníthető legutóbbi esemény.",
        "description": "A legutóbbi SOS/Kényszer tevékenység gyors áttekintéshez. Az auditrekordok akkor is megmaradnak, ha ezt a listát törlik.",
        "displayWindow": "Legutóbbi események megjelenítési időablaka",
        "displayWindowHelp": "Szabályozza, mennyi ideig maradnak láthatók a lezárt események ebben a listában. Nem törli az auditrekordokat.",
        "displayWindow7": "7 nap",
        "displayWindow14": "14 nap",
        "displayWindow30": "30 nap",
        "displayWindowAll": "Mind",
        "clear": "Legutóbbi események törlése",
        "clearConfirmTitle": "Törli a legutóbbi eseményeket?",
        "clearConfirmBody": "Ez csak a lezárt eseményeket rejti el az SOS / Kényszer legutóbbi listájából. Az auditrekordok és a riasztási előzmények megmaradnak.",
        "emptyAfterClear": "A lezárt események továbbra is megmaradnak az auditelőzményekben."
      },
      "audit": {
        "sos_triggered": "Esemény létrehozva",
        "sos_cleared": "Esemény lezárva",
        "sos_acknowledged": "Esemény tudomásul véve",
        "sos_pin_changed": "SOS PIN módosítva",
        "duress_pin_changed": "Kényszer-PIN módosítva",
        "sos_clear_policy_changed": "Lezárási szabályzat módosítva",
        "ack_clear_pin_changed": "SOS-eseményvezérlő PIN módosítva",
        "sos_acknowledged_by_incident_control_pin": "Esemény tudomásul véve SOS-eseményvezérlő PIN-nel",
        "sos_cleared_by_incident_control_pin": "Esemény lezárva SOS-eseményvezérlő PIN-nel",
        "sos_incident_control_pin_rejected": "SOS-eseményvezérlő PIN elutasítva",
        "sos_notification_action_rejected": "SOS értesítési művelet elutasítva",
        "sos_audible_action_blocked": "Automatizálási lépés csendben tartva kényszer alatt"
      },
      "errors": {
        "pinMin6": "A vészhelyzeti PIN-nek legalább 6 számjegyből kell állnia",
        "pickSource": "Először válasszon kezelt vészhelyzeti forrást",
        "confirmDefaultDuressPin": "A Kényszer-PIN engedélyezése előtt módosítsa a Kényszer-PIN-t, vagy jelölje be a „Tudomásul veszem” négyzetet.",
        "confirmDefaultSosPin": "Az SOS PIN engedélyezése előtt módosítsa az SOS PIN-t, vagy jelölje be a „Tudomásul veszem” négyzetet.",
        "confirmDefaultIncidentControlPin": "Az SOS-eseményvezérlő PIN engedélyezése előtt módosítsa, vagy jelölje be a „Tudomásul veszem” négyzetet."
      },
      "haEvents": {
        "title": "Home Assistant események",
        "description": "Az SOS/Kényszer események Home Assistant eseményeket is kibocsátanak, hogy a haladó felhasználók a RUBISE Home Alarmon kívül is építhessenek automatizálásokat.",
        "expand": "Eseménynevek megjelenítése"
      },
      "incidents": {
        "duressCreated": "Kényszeresemény létrehozva",
        "sosCreated": "SOS-esemény létrehozva",
        "cleared": "SOS-esemény lezárva",
        "acknowledged": "SOS-esemény tudomásul véve",
        "event": "SOS / Kényszer esemény",
        "testIncident": "Tesztesemény",
        "sourceLine": "Forrás: {{source}}",
        "actorLine": "Forrás: {{source}} · Végrehajtotta: {{actor}}",
        "statusCreated": "Aktív",
        "statusAcknowledged": "Tudomásul véve",
        "statusCleared": "Lezárva",
        "acknowledgeAdminPinHelp": "Adjon meg rendszergazdai PIN-t vagy érvényes SOS-eseményvezérlő PIN-t, amely jogosult események tudomásulvételére.",
        "clearAdminPinHelp": "Adjon meg rendszergazdai PIN-t vagy érvényes SOS-eseményvezérlő PIN-t, amely jogosult események lezárására.",
        "statusHeldBack": "Csendben tartva"
      },
      "readiness": {
        "title": "Vészhelyzeti készenlét",
        "description": "Használja ezt az ellenőrzőlistát, mielőtt valós vészhelyzetben az SOS / Kényszerre támaszkodik. Ez csak útmutató; a háttérrendszer továbbra is minden biztonsági szabályt érvényesít.",
        "readyBadge": "Kész",
        "summaryReady": "Az SOS / Kényszer alapbeállításai késznek tűnnek.",
        "summaryWarnings": "{{count}} elemet érdemes átnézni, mielőtt erre támaszkodik.",
        "summaryWarnings_one": "{{count}} elemet érdemes átnézni, mielőtt erre támaszkodik.",
        "privacyTitle": "Néma kényszer adatvédelme",
        "privacyDesc": "A néma kényszer nyugodtan hagyja a szokásos riasztófelületeket. A rendszergazdai/konfigurációs felület a biztonság és az audit érdekében továbbra is megjelenítheti az eseményeket.",
        "systemEnabledTitle": "Az SOS / Kényszer engedélyezve van",
        "systemEnabledDesc": "A vészhelyzeti PIN-kódok, források, kézmozdulatok és panelszándékok eseményeket hozhatnak létre.",
        "systemDisabledTitle": "Az SOS / Kényszer le van tiltva",
        "systemDisabledDesc": "A vészhelyzeti jelzések nem hoznak létre SOS / Kényszer eseményeket, amíg a funkció nincs engedélyezve.",
        "duressReadyTitle": "A Kényszer-PIN kész",
        "duressReadyDesc": "A Kényszer-PIN engedélyezve van, és nem az alapértelmezett vészhelyzeti PIN-t használja.",
        "duressDefaultTitle": "A Kényszer-PIN még az alapértelmezett",
        "duressDefaultDesc": "Módosítsa a Kényszer-PIN-t, vagy kifejezetten erősítse meg az alapértelmezettet, mielőtt éles használatra engedélyezi.",
        "duressDisabledTitle": "A Kényszer-PIN le van tiltva",
        "duressDisabledDesc": "A PIN-nel történő kényszerített hatástalanítás ki van kapcsolva. Más vészhelyzeti források továbbra is használhatók, ha engedélyezve vannak.",
        "sosReadyTitle": "Az SOS PIN kész",
        "sosReadyDesc": "Az SOS PIN engedélyezve van, és nem az alapértelmezett vészhelyzeti PIN-t használja.",
        "sosDefaultTitle": "Az SOS PIN még az alapértelmezett",
        "sosDefaultDesc": "Módosítsa az SOS PIN-t, vagy kifejezetten erősítse meg az alapértelmezettet, mielőtt éles használatra engedélyezi.",
        "sosDisabledTitle": "Az SOS PIN le van tiltva",
        "sosDisabledDesc": "Az SOS PIN-nel történő kifejezett vészhelyzeti aktiválás ki van kapcsolva. Más vészhelyzeti források továbbra is használhatók, ha engedélyezve vannak.",
        "notificationsReadyTitle": "Az értesítések elérhetők",
        "notificationsReadyDesc": "Az SOS / Kényszer használhatja a meglévő értesítési motort és az eszközkézbesítési szabályokat.",
        "notificationsDisabledTitle": "Az értesítések le vannak tiltva",
        "notificationsDisabledDesc": "A vészhelyzeti események továbbra is rögzíthetők, de az értesítések esetleg senkit sem érnek el.",
        "targetsReadyTitle": "Értesítési célok kiválasztva",
        "targetsReadyDesc": "A beállított csoportok vagy eszközök megkapják az SOS / Kényszer értesítéseket.",
        "targetsMissingTitle": "Nincs SOS / Kényszer cél kiválasztva",
        "targetsMissingDesc": "Válasszon legalább egy értesítési csoportot vagy eszközt, hogy a megbízható kapcsolatok értesüljenek.",
        "testReadyTitle": "Nemrég küldtek tesztet",
        "testReadyDesc": "Az auditnaplóban szerepel egy konfigurációs panelről indított SOS / Kényszer teszt.",
        "testMissingTitle": "Nem található friss teszt",
        "testMissingDesc": "A célok és az eszközkézbesítési viselkedés beállítása után küldjön tesztet.",
        "repeatReadyTitle": "Ismétlődő emlékeztetők engedélyezve",
        "repeatReadyDesc": "Az aktív események a beállított leállítási feltételig ismétlődnek.",
        "repeatOffTitle": "Ismétlődő emlékeztetők kikapcsolva",
        "repeatOffDesc": "A vészhelyzeti értesítések egyszer kerülnek elküldésre, kivéve, ha más eseményművelet történik.",
        "clearProtectedTitle": "A lezáráshoz rendszergazdai PIN kell",
        "clearProtectedDesc": "Az aktív esemény lezárásához rendszergazdai megerősítés szükséges.",
        "clearUnprotectedTitle": "A lezáráshoz nem kell rendszergazdai PIN",
        "clearUnprotectedDesc": "Az események rendszergazdai PIN megadása nélkül is lezárhatók erről a panelről.",
        "sourcesReadyTitle": "Vészhelyzeti források beállítva",
        "sourcesReadyDesc": "Legalább egy dedikált érzékelő vagy hardverforrás eseményeket hozhat létre.",
        "sourcesMissingTitle": "Nincs beállított vészhelyzeti forrás",
        "sourcesMissingDesc": "Ez rendben van, ha csak vészhelyzeti PIN-kódokat vagy kártyakézmozdulatokat használ.",
        "warningBadgeOne": "1 elem",
        "warningBadgeMany": "{{count}} elem",
        "warningBadgeMany_one": "{{count}} elem",
        "summaryWarningOne": "1 elemet érdemes átnézni, mielőtt erre támaszkodik."
      },
      "testing": {
        "title": "Tesztelés és kézbesítési előnézet",
        "summary": "Tekintse meg, kik kapnak értesítést, és küldjön szándékos tesztesemény.",
        "description": "Használja ezt, mielőtt az SOS / Kényszerre támaszkodik. A tesztek auditbejegyzéseket hoznak létre, de konfigurációs paneltesztként vannak megjelölve.",
        "severity": "Súlyosság",
        "targets": "Értesítést kapnak",
        "repeat": "Ismétlési szabályzat",
        "lastTest": "Utolsó teszt",
        "noLastTest": "Még nem küldtek tesztesemény",
        "lastTestBadge": "Tesztelve",
        "noTestBadge": "Nincs tesztelve",
        "noTargets": "Nincs cél kiválasztva",
        "moreTargets": "+ {{count}} további",
        "moreTargets_one": "+ {{count}} további",
        "deliveryTitle": "Eszközkézbesítési viselkedés",
        "deliveryDesc": "Az SOS / Kényszer a meglévő értesítési motort használja, beleértve az eszközönkénti hang-, rezgés-, nyelvi és hangerő-felülbírálási beállításokat.",
        "confirm": "Ez valódi értesítéseket küld mindenkinek, aki SOS / Kényszer eseményeket kap, és teszteseményt hoz létre. Ha végzett, zárja le.",
        "send": "Teszt küldése"
      },
      "escalation": {
        "summary": "Az SOS / Kényszer eszkalációja az Értesítésekben állítható be. Csak akkor fut, ha egy esemény az eszkalációs késleltetés után is aktív marad.",
        "openSettings": "Eszkalációs beállítások megnyitása"
      },
      "acknowledgement": {
        "title": "Tudomásulvétel viselkedése",
        "description": "A tudomásulvétel megerősíti, hogy az eseményt látták. Önmagában nem zárja le a vészhelyzetet.",
        "stopReminders": "A tudomásulvétel leállítja az ismétlődő emlékeztetőket",
        "stopRemindersHelp": "Alapértelmezés szerint be van kapcsolva. Az esemény aktív marad, de az emlékeztető értesítések a tudomásulvétel után leállnak.",
        "stopEscalation": "A tudomásulvétel leállítja az eszkalációt",
        "stopEscalationHelp": "Alapértelmezés szerint ki van kapcsolva. Hagyja aktívnak az eszkalációt, hacsak a munkafolyamata nem tekinti a tudomásulvételt elégségesnek az eszkaláció leállításához.",
        "sendConfirmation": "Tudomásulvétel visszaigazolásának küldése",
        "sendConfirmationHelp": "Eredményvisszaigazolást küld vissza arra az eszközre, amely tudomásul vette az eseményt, ha a műveletes visszaigazolások engedélyezve vannak.",
        "requirePin": "PIN megkövetelése a tudomásulvételhez",
        "requirePinHelp": "Ha engedélyezve van, az erről a panelről történő tudomásulvételhez rendszergazdai PIN vagy engedélyezett SOS-eseményvezérlő PIN szükséges."
      },
      "recipients": {
        "title": "Kik értesülnek",
        "noOneElse": "Senki más nem értesülne. Adjon hozzá másik telefont vagy személyt.",
        "noOneElseHelp": "Így is mentheti. Az egyszemélyes otthon támaszkodhat szirénákra vagy automatizálásokra.",
        "affected": "Érinti: {{ways}}",
        "checking": "Annak ellenőrzése, kik értesülnének...",
        "unavailable": "Nem sikerült ellenőrizni, kik értesülnének.",
        "unavailableHelp": "Ez nem erősíti meg, hogy bárki értesülne.",
        "nobodyElse": "Senki más",
        "viaEscalation": "{{name}} (később, ha nincs lezárva)",
        "noWays": "Még nincs bekapcsolva az SOS elindításának módja.",
        "phoneWay": "SOS-gomb ezen: {{name}}",
        "pill": "Ellenőrizze, kik értesülnek",
        "personNoPhone": "{{name}} nevű személynek nincs olyan telefonja, amely riasztási értesítést tudna fogadni.",
        "personDisabled": "{{name}} le van tiltva, vagy már nem létezik."
      },
      "guide": {
        "howItEnds": "Az esemény lezárásához adjon meg normál PIN-t egy falipanelen vagy billentyűzeten, még akkor is, ha a riasztó már Hatástalanítva állapotot mutat.",
        "open": "Vezetett beállítás",
        "stepOf": "{{step}}. lépés / {{total}}: {{title}}",
        "stepStart": "Hogyan indul",
        "stepAction": "Mit csinál",
        "stepWho": "Kik értesülnek",
        "stepTest": "Biztonságos teszt",
        "testHelp": "Ez tesztértesítést küld ezekre a telefonokra. Nincs sziréna, nincs riasztás és nincs esemény.",
        "testSend": "Teszt küldése",
        "checkReceipts": "Visszaigazolások ellenőrzése",
        "sent": "Elküldve",
        "received": "Megérkezett",
        "unknown": "Nincs megerősítve",
        "failed": "Nem érkezett meg",
        "cooldown": "Várjon néhány másodpercet, majd próbálja újra.",
        "testFailed": "A tesztet nem sikerült elküldeni."
      }
    },
    "setupWizard": {
      "title": "Vezetett riasztóbeállítás",
      "description": "Állítsa be a felhasználókat, zónákat, módokat, értesítési célokat, a RUBISE Alkalmazás telefonjait, az SOS-t, az Eszközöket/kamerákat és az érzékelők térképét — a teljes lapok egy kattintásnyira vannak.",
      "loading": "A beállítás állapotának betöltése...",
      "exit": "Bezárás",
      "back": "Vissza",
      "next": "Tovább",
      "skip": "Kihagyás egyelőre",
      "finish": "Beállítás-áttekintés befejezése",
      "notCompleted": "A beállítási varázsló még nincs befejezve.",
      "lastCompleted": "Utoljára befejezve: {{time}}",
      "stepProgress": "{{current}}. lépés / {{total}}",
      "testResult": "{{status}} ekkor: {{time}}",
      "overviewPrompt": {
        "title": "Vezetett riasztóbeállítás befejezése",
        "description": "Egy rövid varázsló ellenőrzi a felhasználókat, zónákat, élesítési módokat, értesítéseket, a RUBISE Alkalmazás telefonjait, az SOS / Kényszert, az előzményeket, az Eszközöket/kamerákat, és azt, hogyan adhatók hozzá érzékelők.",
        "start": "Vezetett beállítás indítása",
        "dismiss": "Elvetés"
      },
      "status": {
        "ready": "Kész",
        "warning": "Áttekintést igényel",
        "missing": "Hiányzik",
        "optional": "Opcionális",
        "skipped": "Kihagyva"
      },
      "overall": {
        "ready": {
          "title": "A beállítás késznek tűnik",
          "description": "A kötelező riasztóbeállítási ellenőrzések sikeresek voltak. Az opcionális elemek később is finomíthatók."
        },
        "warning": {
          "title": "A beállítás használható, áttekintendő elemekkel",
          "description": "Egyetlen kötelező beállítási elem sem hiányzik, de egy vagy több területet tesztelni vagy áttekinteni kell, mielőtt a rendszerre támaszkodik."
        },
        "missing": {
          "title": "A beállításhoz még kötelező elemek szükségesek",
          "description": "Töltse ki a hiányzó elemeket, mielőtt a RUBISE Home Alarmra támaszkodik a védelemben."
        }
      },
      "steps": {
        "users": {
          "short": "Felhasználók",
          "title": "Felhasználók és PIN-kódok",
          "description": "Gondoskodjon róla, hogy legalább egy engedélyezett rendszergazda tudja kezelni és helyreállítani a riasztót.",
          "helper": "Hozzon létre egy rendszergazdai felhasználót PIN-nel vagy támogatott hitelesítővel. A PIN-értékeket ugyanazok a biztonságos felhasználói API-k írják, mint a Felhasználók lapon."
        },
        "zones": {
          "short": "Zónák",
          "title": "Riasztózónák",
          "description": "Hozza létre azokat a normál riasztási területeket, amelyekhez az érzékelők tartoznak.",
          "helper": "A zónákat valódi riasztási lefedettséghez használja. A csak jelző és a csak SOS területek elkülönülnek a normál riasztási kiváltástól."
        },
        "sensors": {
          "short": "Érzékelők",
          "title": "Érzékelők",
          "description": "Tekintse át a kezelt érzékelőket, és rendelje az engedélyezett érzékelőket normál riasztózónákhoz.",
          "helper": "Az érzékelőket a teljes Érzékelők lapon kell beállítani, hogy a párosítás, a kötések és az áttekintési sorok láthatók maradjanak."
        },
        "modes": {
          "short": "Módok",
          "title": "Élesítési módok",
          "description": "Győződjön meg róla, hogy az Élesítés otthon vagy az Élesítés távol legalább egy normál zónát véd.",
          "helper": "Tekintse át, mely zónák vesznek részt az egyes élesítési módokban. A varázsló csak a készenlétet ellenőrzi; nem élesíti a riasztót."
        },
        "notifications": {
          "short": "Célok",
          "title": "Értesítési célok",
          "description": "Állítson be legalább egy engedélyezett értesítési eszközt vagy csoportot (Home Assistant notify szolgáltatások, HTML5 vagy más célok).",
          "helper": "Használja ezt a lépést általános notify szolgáltatásokhoz és csoportokhoz. A RUBISE Alkalmazás telefonjait a következő lépésben, az Eszközöknél kell beállítani."
        },
        "notification_test": {
          "short": "Értesítési teszt",
          "title": "Értesítéskézbesítési teszt",
          "description": "Küldjön biztonságos beállítási tesztértesítést a kézbesítés működésének megerősítéséhez.",
          "helper": "Ez csak tesztüzenetet küld. Nem vált ki riasztást, SOS / Kényszert, Érzékelőjelzést vagy receptet."
        },
        "history_card": {
          "short": "Előzmények/kártya",
          "title": "Előzmények és Okos riasztókártya",
          "description": "Győződjön meg róla, hogy van egyértelmű napi vezérlőfelülete és módja az előzmények áttekintésére.",
          "helper": "Az Áttekintés egy állapot-irányítópult. Az Okos riasztókártya a vezérlőfelület, az Előzmények pedig a részletes eseménynapló."
        },
        "review": {
          "short": "Áttekintés",
          "title": "Készenléti áttekintés",
          "description": "Tekintse át a beállítás összegzését, és fejezze be a varázslót.",
          "helper": "A varázsló befejezése egy készenléti pillanatképet tárol a felülethez. Nem változtatja meg a riasztó állapotát vagy viselkedését."
        },
        "welcome": {
          "short": "Üdvözlet",
          "title": "Üdvözlet",
          "description": "Kezdje a lényeggel, a speciális konfiguráció pedig maradjon egy kattintásnyira.",
          "helper": "Használja ezt a varázslót az első beállításhoz. A részletes finomhangoláshoz bármikor megnyithatja a teljes lapokat."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Kényszer",
          "description": "Tekintse át a vészhelyzeti PIN-kódokat, a néma kényszert, a pánik viselkedését és az értesítési célokat.",
          "helper": "Az SOS / Kényszer opcionális, de a vészhelyzeti viselkedést átgondoltan kell beállítani, mielőtt bárki támaszkodik rá."
        },
        "mobile": {
          "short": "Telefonok",
          "title": "RUBISE Alkalmazás / mobiltelefonok",
          "description": "Regisztrálja a Companion telefonokat, hogy értesítési célokká váljanak, és később feloldhassák a biztonságos telefonos műveleteket.",
          "helper": "A telefonok az Eszközök → Értesítési eszközök alatt regisztrálódnak. Ez a lépés nem állítja be a felhős App Checket."
        },
        "devices": {
          "short": "Eszközök",
          "title": "Eszközök és kamerák",
          "description": "Használja az Eszközök központot telefonokhoz, kamerákhoz, riasztási műveletekhez, eseményforrásokhoz és életciklus-eszközökhöz.",
          "helper": "Az itt regisztrált kamerák kezelt Kameraérzékelőket hoznak létre, amelyeket később az Érzékelőkben vagy a Zónákban rendel hozzá."
        },
        "sensors_guide": {
          "short": "Érzékelők térképe",
          "title": "Hogyan kerülnek az érzékelők a RUBISE-ba",
          "description": "Az érzékelők az Érzékelők lapon találhatók. Az RF Bridge, az MQTT-kezelő, az ESPHome-kezelő és a Kamerák mind másképp táplálják ezt a nyilvántartást.",
          "helper": "Ez a lépés a térképet magyarázza. Nem párosít hardvert, és nem szerkeszt érzékelőrekordokat."
        }
      },
      "actions": {
        "openUsers": "Felhasználók megnyitása",
        "openZones": "Zónák megnyitása",
        "openSensors": "Érzékelők megnyitása",
        "openRfBridge": "RF Bridge megnyitása",
        "openModes": "Módok megnyitása",
        "openNotifications": "Értesítések megnyitása",
        "sendTestNotification": "Tesztértesítés küldése",
        "openRecipes": "Receptek megnyitása",
        "openAlarmCard": "Riasztókártya megnyitása",
        "openHistory": "Előzmények megnyitása",
        "openOverview": "Áttekintés megnyitása",
        "openDevices": "Eszközök megnyitása",
        "saveUser": "Felhasználó mentése",
        "updateUser": "Felhasználó frissítése",
        "saveZone": "Zóna mentése",
        "saveMode": "Mód mentése",
        "saveNotifyTarget": "Cél mentése",
        "saveNotificationGroup": "Csoport mentése",
        "saveHistoryCard": "Előzmény- és kártyabeállítások mentése",
        "openSos": "SOS / Kényszer megnyitása",
        "saveSos": "SOS / Kényszer alapok mentése",
        "openTab": "Lap megnyitása",
        "markReviewed": "Megjelölés áttekintettként",
        "openMqttManager": "MQTT-kezelő megnyitása",
        "openEsphomeManager": "ESPHome-kezelő megnyitása",
        "openMobileDevices": "Eszközök megnyitása (telefonok)",
        "openCameras": "Kamerák megnyitása",
        "openAlarmActions": "Riasztási műveletek megnyitása"
      },
      "fields": {
        "testTarget": "Cél tesztelése",
        "severity": "Súlyosság tesztelése",
        "userToEdit": "Szerkesztendő felhasználó",
        "createNewUser": "Új felhasználó létrehozása",
        "userName": "Felhasználónév",
        "role": "Szerepkör",
        "userEnabled": "Felhasználó engedélyezve",
        "pin": "PIN",
        "confirmPin": "PIN megerősítése",
        "adminPin": "Rendszergazdai PIN",
        "zoneToEdit": "Szerkesztendő zóna",
        "createNewZone": "Új zóna létrehozása",
        "zoneName": "Zóna neve",
        "zoneSensors": "Érzékelők ebben a zónában",
        "sensorToEdit": "Szerkesztendő érzékelő",
        "createNewSensor": "Új érzékelő létrehozása",
        "sensorSource": "Érzékelő forrása",
        "sensorId": "Érzékelőazonosító",
        "sensorIdHelper": "Használjon stabil, kisbetűs azonosítót, például entry_door.",
        "sensorName": "Érzékelő neve",
        "sensorType": "Érzékelő típusa",
        "zone": "Zóna",
        "noZone": "Még nincs zóna",
        "recommendedHaSensor": "Ajánlott Home Assistant érzékelő",
        "chooseHaSensor": "Home Assistant érzékelő kiválasztása",
        "entityId": "Entitásazonosító",
        "mqttTopic": "MQTT-topic",
        "mqttTopicHelper": "Használja az érzékelőnkénti topicot, amely ennek az érzékelőnek az állapotát közzéteszi.",
        "sensorEnabled": "Érzékelő engedélyezve",
        "armMode": "Élesítési mód",
        "modeLabel": "Mód címkéje",
        "triggerType": "Kiváltás típusa",
        "exitDelay": "Kilépési késleltetés",
        "entryDelay": "Belépési késleltetés",
        "modeEnabled": "Mód engedélyezve",
        "activeZones": "Aktív zónák",
        "notificationsEnabled": "Értesítések engedélyezve",
        "notifyService": "Notify szolgáltatás",
        "notifyServiceHelper": "Példa: notify.mobile_app_pixel_9",
        "notifyName": "Cél neve",
        "notificationLanguage": "Értesítések nyelve",
        "targetEnabled": "Cél engedélyezve",
        "groupName": "Csoport neve",
        "actionType": "Művelet típusa",
        "actionName": "Műveletcél neve",
        "actionEntityId": "Művelet entitásazonosítója",
        "eventType": "Eseménytípus",
        "eventDataJson": "Eseményadat JSON",
        "actionTarget": "Műveletcél",
        "testAction": "Művelet tesztelése",
        "historyPanel": "Előzmények panel engedélyezése",
        "cardResourceUrl": "Okos riasztókártya erőforrás-URL-je",
        "sosEnabled": "SOS / Kényszer engedélyezése",
        "defaultDuressBehavior": "Alapértelmezett Kényszer-viselkedés",
        "defaultSosBehavior": "Alapértelmezett SOS-viselkedés"
      },
      "empty": {
        "noNotificationTargets": "Nincs engedélyezett értesítési cél",
        "noneYet": "Még nincs",
        "noSensors": "Még nincs kezelt érzékelő",
        "noZones": "Még nincs normál zóna",
        "noActionTargets": "Még nincs műveletcél"
      },
      "errors": {
        "loadFailed": "A vezetett beállítás állapotának betöltése sikertelen.",
        "saveFailed": "A vezetett beállítás előrehaladásának mentése sikertelen.",
        "testFailed": "A beállítási teszt elküldése sikertelen.",
        "nameRequired": "A név kötelező.",
        "pinRequired": "A PIN kötelező.",
        "pinMismatch": "A PIN-értékek nem egyeznek.",
        "adminPinRequired": "A rendszergazdai PIN kötelező.",
        "userRequired": "Először válasszon felhasználót.",
        "zoneNameRequired": "A zóna neve kötelező.",
        "sensorIdRequired": "Az érzékelőazonosító kötelező.",
        "sensorIdFormat": "Az érzékelőazonosító betűket, számokat, aláhúzásokat és kötőjeleket tartalmazhat.",
        "sensorNameRequired": "Az érzékelő neve kötelező.",
        "entityRequired": "Az entitásazonosító kötelező.",
        "topicRequired": "Az MQTT-topic kötelező.",
        "notifyServiceRequired": "A notify szolgáltatás kötelező.",
        "groupNameRequired": "A csoport neve kötelező.",
        "eventTypeRequired": "Az eseménytípus kötelező.",
        "jsonRequired": "Az eseményadatnak érvényes JSON-nak kell lennie. Ha nincs szükség adatra, használja a {} értéket.",
        "actionTargetRequired": "Először válasszon műveletcélt."
      },
      "metrics": {
        "users": "Felhasználók",
        "admins": "Rendszergazdák",
        "admin_credentials": "Rendszergazdai hitelesítők",
        "normal_zones": "Normál zónák",
        "managed": "Kezelt",
        "enabled": "Engedélyezve",
        "assigned_enabled": "Hozzárendelt engedélyezett",
        "unassigned_enabled": "Hozzá nem rendelt engedélyezett",
        "rf_bridge_paired": "RF-párosított",
        "armed_home_sensors": "Élesítés otthon érzékelői",
        "armed_away_sensors": "Élesítés távol érzékelői",
        "notifications_enabled": "Értesítések engedélyezve",
        "enabled_devices": "Engedélyezett eszközök",
        "groups": "Csoportok",
        "unavailable": "Nem elérhető",
        "ok": "Eredmény",
        "target_type": "Cél típusa",
        "target_id": "Cél",
        "sent_devices": "Elküldve eszközöknek",
        "tested_at": "Tesztelve",
        "alarm_reactions": "Riasztási reakciók",
        "action_targets": "Műveletcélok",
        "last_test": "Utolsó teszt",
        "history_enabled": "Előzmények engedélyezve",
        "smart_card_ready": "Okos kártya kész",
        "skipped": "Kihagyva",
        "execution": "Végrehajtás",
        "message": "Üzenet",
        "enabled_modes": "Engedélyezett módok",
        "armed_home_zones": "Élesítés otthon zónái",
        "armed_away_zones": "Élesítés távol zónái",
        "sos_enabled": "SOS engedélyezve",
        "duress_pin_enabled": "Kényszer-PIN",
        "sos_pin_enabled": "SOS PIN",
        "companion_devices": "Companion telefonok",
        "pending_registrations": "Függőben lévő regisztrációk",
        "active_registrations": "Aktív regisztrációk",
        "managed_cameras": "Kezelt kamerák",
        "cameras": "Kamerák",
        "devices_reviewed": "Áttekintett eszközök",
        "enabled_managed": "Engedélyezett érzékelők"
      },
      "readiness": {
        "ready": "A jelenlegi konfiguráció megfelel ennek az ellenőrzésnek.",
        "warning": "Ez a terület használható, de át kell tekinteni vagy tesztelni kell.",
        "missing": "Ezt a kötelező területet be kell állítani, mielőtt a riasztóra támaszkodik.",
        "optional": "Ez a lépés opcionális a csak értesítéses vagy kézi beállításoknál.",
        "skipped": "Úgy döntött, hogy egyelőre kihagyja ezt a lépést."
      },
      "saved": "Mentve. A Vezetett beállítás frissítette a készenléti ellenőrzéseket.",
      "welcome": {
        "title": "A RUBISE Home Alarm beállítása a varázslóból való kilépés nélkül",
        "description": "Ez a segéd létrehozza a lényeges felhasználókat, zónákat, módokat, értesítési célokat, a RUBISE Alkalmazás telefonos útvonalát, az SOS / Kényszer áttekintést, az előzménybeállításokat, az Eszközök/kamerák útmutatóját és az érzékelők áttekintését, amelyeket a panel többi része használ.",
        "principle": "A varázsló ugyanabba a konfigurációba ír, mint a szokásos lapok. Csak a beállítás előrehaladását tárolja külön."
      },
      "lists": {
        "users": "Felhasználók",
        "zones": "Zónák",
        "sensors": "Érzékelők",
        "notificationTargets": "Értesítési célok",
        "actionTargets": "Műveletcélok",
        "credentials": "Hitelesítők újrakötési metaadatai",
        "companionTargets": "RUBISE Alkalmazás Companion célok",
        "cameras": "Kezelt kamerák"
      },
      "direct": {
        "users": {
          "title": "Felhasználó létrehozása vagy szerkesztése",
          "enabledHelp": "A letiltott felhasználók mentve maradnak, de nem működtethetik a riasztót.",
          "adminPinHelp": "Kötelező, ha a meglévő védett beállítások rendszergazdai megerősítést igényelnek.",
          "firstAdminHelp": "Még nincs RUBISE rendszergazda, ezért az első rendszergazdát meglévő rendszergazdai PIN nélkül is létrehozhatja. A rendszergazdai profilok minden beállítást módosíthatnak, és megnyithatják a konfigurációt az alkalmazásból. Mindennapi használathoz rendeljen Felhasználó profilt."
        },
        "zones": {
          "title": "Normál riasztózóna létrehozása vagy szerkesztése",
          "templates": {
            "entrance": "Bejárat",
            "garage": "Garázs",
            "interior": "Belső tér",
            "outdoor": "Kültér",
            "perimeter": "Külső kerület"
          }
        },
        "sensors": {
          "title": "Kezelt érzékelő létrehozása vagy szerkesztése",
          "enabledHelp": "A letiltott érzékelők mentve maradnak, de nem vesznek részt az élesítési módokban.",
          "rfHelp": "Az RF-párosítást az RF Bridge lap kezeli, hogy a párosítás részletei ne vesszenek el az áttekintés közben."
        },
        "modes": {
          "title": "Normál élesítési mód beállítása",
          "enabledHelp": "A letiltott módok mentve maradnak, de normál élesítési műveletként nem érhetők el.",
          "advancedTitle": "Mód lefedettsége",
          "advancedHelp": "Válassza ki, mely zónákat védi ez a mód. A belépési és kilépési késleltetés másodpercben értendő."
        },
        "notifications": {
          "explanation": "Hozzon létre egy engedélyezett értesítési célt vagy csoportot, hogy a riasztási események elérjék az embereket.",
          "enabledHelp": "Az értesítések kikapcsolása megtartja a célokat, de leállítja a normál kézbesítést.",
          "targetTitle": "Notify szolgáltatás vagy általános cél hozzáadása",
          "targetEnabledHelp": "A letiltott célok mentve maradnak, de a kézbesítés nem használja őket.",
          "groupTitle": "Értesítési csoport hozzáadása",
          "groupsExisting": "A meglévő csoportok az Értesítések > Csoportok alatt vannak felsorolva.",
          "groupsEmpty": "Még nincs beállított értesítési csoport."
        },
        "actions": {
          "title": "Biztonságos műveletcél hozzáadása",
          "entityHelp": "Használjon vezérelhető Home Assistant entitást, például light.hall, switch.siren, scene.night vagy script.alert."
        },
        "history": {
          "explanation": "Engedélyezze az Előzményeket, és gondoskodjon róla, hogy az Okos riasztókártya erőforrása elérhető legyen az irányítópultokhoz.",
          "historyHelp": "Az Előzmények a részletes eseménynaplót tárolják, amelyet áttekintéshez és hibaelhárításhoz használ.",
          "cardHelp": "Használja a telepített Okos riasztókártya erőforrás-URL-jét, hacsak a kártyát nem máshol tárolja."
        },
        "mobile": {
          "explanation": "A RUBISE Alkalmazás az Eszközök → Értesítési eszközök alatt regisztrál. Összekapcsolás után a telefon értesítési céllá válik, és a beállítási készenléti ellenőrzések után később feloldhatja a biztonságos telefonos műveleteket.",
          "statusTitle": "Telefonregisztráció állapota",
          "empty": "Még nincs összekapcsolt RUBISE Alkalmazás Companion értesítési cél.",
          "pendingHelp": "{{count}} függőben lévő regisztráció rendszergazdai beállításra vár az Eszközöknél.",
          "pendingHelp_one": "{{count}} függőben lévő regisztráció rendszergazdai beállításra vár az Eszközöknél.",
          "helper": "Szükség esetén engedélyezze a személyes telefon regisztrálását a felhasználónál, majd fejezze be a függőben lévő regisztrációt az Eszközök → Értesítési eszközök alatt."
        },
        "devices": {
          "explanation": "Az Eszközök a központ telefonokhoz, kamerákhoz, riasztási műveletekhez, eseményforrásokhoz és életciklus-eszközökhöz. A részletes regisztrálás ezen a lapon marad.",
          "hubTitle": "Eszközök központja",
          "hubBody": "Használja az Értesítési eszközöket a RUBISE Alkalmazás telefonjaihoz, a Kamerákat az észlelési forrásokhoz, a Riasztási műveleteket szirénákhoz/fényekhez/szkriptekhez, az Eseményforrásokat pedig egyéni bemenetekhez.",
          "camerasTitle": "Kamerák",
          "camerasBody": "Regisztráljon Home Assistant vagy ONVIF kamerákat, engedélyezze az észlelési csatornákat (például Személy), majd rendelje hozzá a létrejött Kameraérzékelőket az Érzékelőkben vagy a Zónákban.",
          "camerasEmpty": "Még nincs kezelt kamera."
        },
        "sensorsGuide": {
          "title": "Adja hozzá az érzékelőit",
          "description": "A riasztó csak a hozzáadott érzékelőkre reagál. Válassza ki, honnan származnak az önéi.",
          "pathsTitle": "Honnan jönnek az érzékelők",
          "assignReminder": "Miután az érzékelők léteznek, rendelje őket zónákhoz, és erősítse meg, hogy az Élesítés otthon / Élesítés távol lefedi ezeket a zónákat.",
          "paths": {
            "sensors": {
              "title": "Érzékelők lap",
              "body": "Adjon hozzá Home Assistant binary sensorokat és más entitásokat, tekintse át a nem kezelt jelölteket, és szerkessze a kezelt érzékelők részleteit."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Itt párosítsa az RF-érzékelőket. A párosított eszközök kezelt RF-érzékelőként jelennek meg az Érzékelők lapon."
            },
            "mqtt_manager": {
              "title": "MQTT-kezelő",
              "body": "Engedélyezze az MQTT-kötéseket és a felderítést. A kötött topicok kezelt MQTT-érzékelőkké válnak."
            },
            "esphome_manager": {
              "title": "ESPHome-kezelő",
              "body": "Billentyűzetek, panelek és hitelesítőolvasók készítése és kezelése. Ez az útvonal inkább hardver/vezérlés, mint ajtó-/ablakérzékelő."
            },
            "cameras": {
              "title": "Eszközök → Kamerák",
              "body": "A kamerák észlelési csatornái kezelt Kameraérzékelőket hoznak létre, amelyek hozzárendelés után kiválthatnak riasztást vagy jelzést."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Kézi/egyéni érzékelő",
        "mqtt": "MQTT állapottopic",
        "ha_entity": "Home Assistant bináris érzékelő"
      },
      "actionTypes": {
        "light": "Lámpa",
        "switch": "Kapcsoló",
        "siren": "Sziréna",
        "scene": "Jelenet",
        "script": "Szkript",
        "helper": "Segéd",
        "custom_event": "Egyéni esemény"
      },
      "testActions": {
        "turnOn": "Bekapcsolás",
        "turnOff": "Kikapcsolás",
        "toggle": "Váltás"
      },
      "sos": {
        "explanation": "Az SOS / Kényszer kizárólag vészhelyzeti jelzéseket kezel. A Kényszer rejtett, kényszerített hatástalanítási helyzetekre való; az SOS kifejezett pánik- vagy azonnali segítség munkafolyamatokra.",
        "enabledHelp": "Lehetővé teszi, hogy a vészhelyzeti PIN-kódok, a beállított források, a kártyakézmozdulatok és a hardverpanelek SOS / Kényszer eseményeket hozzanak létre.",
        "duressPinHelp": "Alapértelmezett Kényszer-PIN: {{pin}}. Akkor használja, ha valaki hatástalanításra kényszeríti; a megbízható kapcsolatok csendben értesíthetők.",
        "sosPinHelp": "Alapértelmezett SOS PIN: {{pin}}. Kifejezett vészhelyzeti aktiváláshoz, hangos pánikhoz, csak eseménynaplózáshoz vagy a riasztás kiváltásához használja, a viselkedéstől függően.",
        "defaultPinWarning": "Az alapértelmezett vészhelyzeti PIN-kódok könnyen kitalálhatók. Az SOS / Kényszer mód használata előtt módosítsa mindkét PIN-t, vagy tesztelés céljából kifejezetten engedélyezze az alapértelmezéseket.",
        "adminPinHelp": "Kötelező, mert az SOS / Kényszer beállításai biztonságérzékenyek.",
        "behaviorGuide": "Viselkedési útmutató",
        "targetsConfigured": "Az SOS / Kényszerhez {{groups}} értesítési csoport és {{devices}} közvetlen eszköz van kiválasztva.",
        "inheritsNotificationTargets": "Még nincs kiválasztva dedikált SOS / Kényszer cél. Továbbra is használhatja a meglévő értesítéskézbesítési beállításokat; {{count}} engedélyezett értesítési cél érhető el.",
        "inheritsNotificationTargets_one": "Még nincs kiválasztva dedikált SOS / Kényszer cél. Továbbra is használhatja a meglévő értesítéskézbesítési beállításokat; {{count}} engedélyezett értesítési cél érhető el.",
        "noNotificationTargets": "Még nincs beállítva engedélyezett értesítési cél. Az SOS / Kényszer jelzésekre való támaszkodás előtt adjon hozzá értesítési célt."
      },
      "review": {
        "coreTitle": "Alapbeállítás összegzése",
        "optionalTitle": "Opcionális speciális területek",
        "optionalDescription": "Ezek a lapok hasznosak, de nem szükségesek az első beállítás befejezéséhez. Akkor nyissa meg őket, ha a beállítása mélyebb finomhangolást igényel.",
        "tabGuideTitle": "Mit csinál az egyes lapok",
        "tabGuideDescription": "Ezzel a gyors térképpel megtudhatja, hová tartozik egy beállítás.",
        "status": {
          "configured": "Beállítva",
          "reviewed": "Áttekintve",
          "notReviewed": "Nincs áttekintve",
          "available": "Elérhető",
          "disabled": "Letiltva"
        },
        "optionalDetails": {
          "configured": "Ezen a területen van konfiguráció.",
          "notConfigured": "Még nincs beállítás; csak akkor tekintse át, ha szüksége van erre a funkcióra.",
          "available": "Későbbi beállításhoz elérhető.",
          "disabled": "A funkció le van tiltva vagy nem érhető el."
        },
        "tabs": {
          "overview": {
            "title": "Áttekintés",
            "description": "Állapot-irányítópult, készenléti összegzés, figyelmet igénylő elemek, legutóbbi tevékenység és parancsikonok."
          },
          "users": {
            "title": "Felhasználók",
            "description": "Személyek, rendszergazdai PIN-kódok, hitelesítők, PIN-zárolás és fiókhozzáférés."
          },
          "modes": {
            "title": "Módok",
            "description": "Élesítés otthon, Élesítés távol, Éjszaka, Szabadság, késleltetések és zónarészvétel."
          },
          "zones": {
            "title": "Zónák",
            "description": "Elnevezett riasztási területek, például bejárat, külső kerület, belső tér, garázs vagy kültér."
          },
          "sensors": {
            "title": "Érzékelők",
            "description": "Kezelt riasztóérzékelő-nyilvántartás. Itt HA-entitások adhatók hozzá; az RF, az MQTT, az ESPHome és a Kamerák mind ezt a listát táplálják."
          },
          "sensor_alerts": {
            "title": "Érzékelőjelzések",
            "description": "Csak jelző szabályok, amelyek a riasztó fő állapotának módosítása nélkül értesítenek."
          },
          "sos": {
            "title": "SOS / Kényszer",
            "description": "Néma kényszer, pánikviselkedés, vészhelyzeti PIN-kódok, források, események és tesztek."
          },
          "notifications": {
            "title": "Értesítések",
            "description": "Értesítési eszközök, csoportok, szabályok, eszkaláció, emlékeztetők és üzenetsablonok."
          },
          "recipes": {
            "title": "Receptek",
            "description": "Riasztási reakciók, ütemezett műveletek, szabadságütemezések és riasztóütemező parancsikonok."
          },
          "devices": {
            "title": "Eszközök",
            "description": "Értesítési eszközök (RUBISE Alkalmazás telefonjai), Kamerák, Riasztóérzékelők, Riasztási műveletek, Eseményforrások és életciklus-eszközök."
          },
          "mqtt_manager": {
            "title": "MQTT-kezelő",
            "description": "Opcionális MQTT-közzététel, parancsok, felderítés és MQTT-vezérelt érzékelők."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrált RF-párosítás, érzékelőfelismerés, áttekintési sorok, diagnosztika és import/export."
          },
          "esphome_manager": {
            "title": "ESPHome-kezelő",
            "description": "Generált ESPHome riasztópanelek, billentyűzet-szándékok, panelek és eszközállapot."
          },
          "alarm_card": {
            "title": "Riasztókártya",
            "description": "Az Okos riasztókártya beállítása, erőforrásai, irányítópult-viselkedése és vizuális kártyabeállításai."
          },
          "system": {
            "title": "Rendszer",
            "description": "Globális konfiguráció, biztonsági mentés/visszaállítás, auditnapló, vezetett beállítás és karbantartási eszközök."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Engedélyezve",
        "disabled": "Letiltva",
        "passwordSet": "Rendszergazdai PIN vagy konfigurációs jelszó",
        "adminPinOnly": "Csak rendszergazdai PIN"
      },
      "dialog": {
        "title": "Konfigurációmódosítás engedélyezése",
        "description": "A Konfigurációzár be van kapcsolva. Ennek az egy módosításnak az alkalmazásához adjon meg rendszergazdai PIN-t vagy a Konfigurációzár jelszavát.",
        "placeholder": "Rendszergazdai PIN vagy Konfigurációzár jelszava",
        "authorize": "Módosítás engedélyezése",
        "invalidSecret": "Ezt a rendszergazdai PIN-t vagy Konfigurációzár jelszót nem fogadtuk el.",
        "lockedOut": "A konfigurációmódosítások {{seconds}} másodpercre zárolva vannak a sikertelen kísérletek után."
      },
      "system": {
        "title": "Konfigurációzár",
        "heading": "Engedélyezés megkövetelése minden konfigurációmódosításhoz",
        "description": "Ha be van kapcsolva, a panel látható marad, de minden mentés, törlés, párosítás-jóváhagyás, importálás, visszaállítás vagy beállításmódosítás rendszergazdai PIN-t vagy Konfigurációzár jelszót igényel. Ez nem old fel munkamenetet.",
        "passwordStatus": "Engedélyezési mód",
        "lastAuthorized": "Utolsó engedélyezett módosítás",
        "lockoutUntil": "A konfigurációmódosítások a sikertelen engedélyezési kísérletek után eddig vannak zárolva: {{time}}.",
        "noAuthorizer": "Engedélyezés előtt hozzon létre egy engedélyezett rendszergazdai PIN-t, vagy állítson be Konfigurációzár jelszót.",
        "enable": "Konfigurációzár bekapcsolása",
        "disable": "Konfigurációzár kikapcsolása",
        "setPassword": "Konfigurációs jelszó beállítása",
        "changePassword": "Konfigurációs jelszó módosítása",
        "adminPin": "Rendszergazdai PIN",
        "password": "Konfigurációs jelszó",
        "confirmPassword": "Jelszó megerősítése",
        "editor": {
          "enable": "Adjon meg rendszergazdai PIN-t. A későbbi módosításokhoz Konfigurációzár jelszót is beállíthat.",
          "disable": "A Konfigurációzár kikapcsolásához adjon meg rendszergazdai PIN-t. Az opcionális konfigurációs jelszó önmagában nem kapcsolhatja ki.",
          "change_password": "Adjon meg rendszergazdai PIN-t, majd állítson be új Konfigurációzár jelszót. Hagyja üresen a jelszót, ha csak rendszergazdai PIN-t szeretne használni."
        },
        "errors": {
          "adminPinRequired": "Adjon meg rendszergazdai PIN-t.",
          "passwordMismatch": "A jelszó megerősítése nem egyezik."
        }
      },
      "lockNow": "Zárolás most",
      "applyMine": "Az enyém alkalmazása",
      "useCurrent": "A jelenlegi használata",
      "editHistory": "Legutóbbi módosítások",
      "editingUntil": "A szerkesztés ekkorig fel van oldva: {{time}}",
      "runtimeDegraded": "Mentve; a futásidejű alkalmazás sikertelen.",
      "auditPending": "A módosítás véglegesítve; a tevékenység rögzítése helyreállításra vár. Ne ismételje meg a műveletet.",
      "setupCodeUnavailable": "A visszaállítás már véglegesítve van. Beállítókódja nem jeleníthető meg újra; szükség esetén indítson új visszaállítást.",
      "saving": "Mentés..."
    },
    "backup": {
      "title": "Biztonsági mentés / visszaállítás",
      "heading": "Biztonsági mentés / visszaállítás segéd",
      "description": "Exportáljon biztonságos RUBISE Home Alarm biztonsági mentést, ellenőrizzen egy importált mentést, hasonlítsa össze ezzel a rendszerrel, és tudatosan állítsa vissza a kiválasztott szakaszokat.",
      "safety": {
        "title": "Biztonság",
        "summary": "A titkok alapértelmezés szerint ki vannak zárva. A visszaállításhoz Konfigurációzár engedélyezés szükséges, ha a Konfigurációzár be van kapcsolva.",
        "blocked": "Blokkolva: {{blockers}}.",
        "ready": "Kész: a riasztási és biztonsági folyamatok tétlenek."
      },
      "actions": {
        "createBackup": "Biztonsági mentés létrehozása",
        "importBackup": "Biztonsági mentés importálása / összehasonlítása",
        "download": "Biztonsági mentés letöltése",
        "validate": "Biztonsági mentés ellenőrzése",
        "compare": "Összehasonlítás a jelenlegi beállítással",
        "previewRestore": "Visszaállítás előnézete",
        "applyRestore": "Visszaállítás alkalmazása"
      },
      "export": {
        "scope": "Mentés köre",
        "customSectionsHelp": "Válassza ki pontosan, mely konfigurációs szakaszok legyenek benne.",
        "name": "Biztonsági mentés neve",
        "note": "Opcionális megjegyzés",
        "namePlaceholder": "Jelentős konfigurációváltoztatás előtt",
        "notePlaceholder": "Írja le, miért készült ez a biztonsági mentés"
      },
      "exportScope": {
        "full": "Teljes biztonsági mentés",
        "core": "Alapvető riasztóbeállítás",
        "rfBridge": "Csak RF Bridge",
        "notifications": "Értesítések",
        "recipes": "Receptek",
        "sosDuress": "SOS / Kényszer",
        "esphomeManager": "ESPHome-kezelő",
        "mqtt": "MQTT",
        "ui": "Panel és kártya felülete",
        "custom": "Egyéni szakaszok",
        "auditLog": "Konfigurációs auditnapló"
      },
      "exportScopeDescriptions": {
        "full": "Tartalmazza az összes támogatott konfigurációs szakaszt, az érzékeny titkok eltávolításával.",
        "core": "Felhasználók, hitelesítő-újrakötési metaadatok, zónák, módok és kezelt érzékelők.",
        "rfBridge": "Párosított RF érzékelők, párosítási metaadatok és RF Bridge beállítások.",
        "notifications": "Értesítési eszközök, csoportok, szabályok, Érzékelőjelzések és üzenetsablonok.",
        "recipes": "Riasztási reakciók, ütemezések, műveletcélok és Okos élesítési eseményindítók.",
        "sosDuress": "SOS / Kényszer beállítások és források.",
        "esphomeManager": "ESPHome-kezelő és builder konfiguráció.",
        "mqtt": "MQTT-híd konfigurációja titkok nélkül.",
        "ui": "Riasztókártya, előzménypanel, nyelv, óra és kompatibilitási felületbeállítások.",
        "custom": "Csak az alább kiválasztott szakaszok.",
        "auditLog": "Archivált konfigurációs auditbejegyzések. Ezek a szokásos biztonsági mentésekben nincsenek benne, kivéve ha kiválasztja őket."
      },
      "sections": {
        "users": "Felhasználók",
        "zones": "Zónák",
        "modes": "Módok",
        "sensors": "Érzékelők",
        "sensorAlerts": "Érzékelőjelzések",
        "notifications": "Értesítések",
        "notificationTemplates": "Értesítési sablonok",
        "recipes": "Receptek",
        "smartArmTriggers": "Okos élesítési eseményindítók",
        "sosDuress": "SOS / Kényszer",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-kezelő",
        "mqtt": "MQTT",
        "alarmCard": "Riasztókártya",
        "history": "Előzmények",
        "system": "Rendszer",
        "auditLog": "Konfigurációs auditnapló",
        "deviceCapabilities": "Eszközképességek",
        "mobileApp": "Mobilalkalmazás metaadatai (újraregisztráció szükséges)",
        "credentials": "Hitelesítő-újrakötési metaadatok",
        "guidedTest": "Irányított riasztási teszt futtatása",
        "escalation": "Eszkaláció",
        "resourceLifecycle": "Erőforrás-életciklus (eltávolított és visszaállított elemek)"
      },
      "options": {
        "includeHistory": "Tevékenység-/előzményrekordok belefoglalása",
        "includeSosIncidents": "SOS-esemény felületi rekordok belefoglalása",
        "includeRfEvidence": "RF Bridge bizonyítékok és párosítási áttekintések belefoglalása",
        "includeHashedCredentials": "Biztonságos, kivonatolt felhasználói PIN-hitelesítők belefoglalása",
        "hashedCredentialsWarning": "A kivonatolt felhasználói PIN-eket csak megbízható rendszerek közötti költöztetésnél vegye bele. A sima PIN-eket, Konfigurációzár jelszavakat, tokeneket és nyers hitelesítőket soha nem exportálja.",
        "secretSafety": "A hordozható mentések nem tartalmaznak PIN-kivonatokat, Konfigurációzár titkokat, hitelesítőkivonatokat, tokeneket, futásidejű állapotot, eseményeket és helyadatokat. A hitelesítő-metaadatok letiltva állnak vissza, és újra kell őket kötni.",
        "includeAuditLog": "Konfigurációs auditnapló belefoglalása",
        "includeRfDetail": "Hozzáadja a megőrzött párosítási áttekintéseket és RF csomókat.",
        "includeAuditDetail": "Hozzáadja az eltakart rendszergazdai konfigurációs audit szakaszt.",
        "includeSosDetail": "Hozzáadja a megőrzött eseményrekordokat a hordozható titokszűrés után.",
        "includeHistoryDetail": "Hozzáadja a megőrzött tevékenységet, riasztási eseményeket, értesítéskézbesítést és a koordináták nélküli távozási előzményeket."
      },
      "import": {
        "file": "Hordozható biztonsági mentési fájl",
        "fileHelp": "Válasszon egy RUBISE .rubisebackup archívumot. A jegyzéke, szakaszai, ellenőrző összegei és biztonsági korlátai az összehasonlítás előtt ellenőrzésre kerülnek.",
        "pasteJson": "Biztonsági mentés JSON beillesztése",
        "placeholder": "Illessze be ide a biztonsági mentés JSON-ját..."
      },
      "summary": {
        "valid": "A biztonsági mentési archívum érvényes",
        "invalid": "A biztonsági mentési archívum figyelmet igényel",
        "created": "Létrehozva: {{time}}",
        "warnings": "Figyelmeztetések",
        "errors": "Hibák",
        "counts": {
          "users": "Felhasználók",
          "zones": "Zónák",
          "managedSensors": "Kezelt érzékelők",
          "rfBridgeSensors": "RF Bridge érzékelők",
          "notificationDevices": "Értesítési eszközök",
          "notificationRules": "Értesítési szabályok",
          "notificationTemplates": "Értesítési sablonok",
          "recipes": "Receptek",
          "sosSources": "SOS-források",
          "esphomeDevices": "ESPHome-eszközök",
          "auditEntries": "Auditbejegyzések",
          "registeredActionTargets": "Regisztrált műveletcélok"
        }
      },
      "compare": {
        "ready": "A visszaállítási előnézet kész",
        "blocked": "A visszaállítási előnézet blokkoló ütközéseket talált",
        "description": "A visszaállítás alkalmazása előtt tekintse át a módosult szakaszokat.",
        "diff": "{{added}} hozzáadva · {{changed}} módosítva · {{removed}} eltávolítva",
        "status": {
          "missing": "Hiányzik",
          "unchanged": "Változatlan",
          "changed": "Módosítva",
          "added": "Hozzáadva"
        },
        "revisionBound": "Ez a visszaállítási terv a jelenlegi konfigurációhoz kötött, és 15 perc után lejár."
      },
      "restore": {
        "title": "Biztonsági mentés visszaállítása",
        "description": "Válassza ki a szakaszokat, tekintse meg a módosításokat, és az alkalmazás előtt írja be: RESTORE. A visszaállítás csak ezen kifejezett megerősítés után módosítja a konfigurációt.",
        "sectionsHelp": "Válassza ki a visszaállítandó szakaszokat. Hagyja bejelöletlenül a kockázatos szakaszokat, ha a mentésnek csak egy részére van szüksége.",
        "confirmationRequired": "A biztonsági mentés alkalmazása előtt írja be: RESTORE.",
        "mode": {
          "label": "Visszaállítási mód",
          "selective": "Kijelölt felülírása",
          "mergeSafe": "Biztonságos egyesítés",
          "fullReplace": "Teljes felülírás"
        },
        "modeDescriptions": {
          "selective": "Csak a kiválasztott szakaszokat írja felül a biztonsági mentésből.",
          "mergeSafe": "Hozzáadja a hiányzó kompatibilis elemeket, és blokkolja az ismert ütközéseket.",
          "fullReplace": "A kiválasztott szakaszokat pontosan úgy írja felül, ahogy a biztonsági mentésben tárolva vannak."
        },
        "confirm": {
          "label": "Megerősítés",
          "placeholder": "Írja be: RESTORE",
          "description": "Ez megakadályozza a véletlen visszaállításokat. A biztonsági mentési segéd közvetlenül nem változtatja meg az aktív riasztási viselkedést."
        }
      },
      "results": {
        "exportReady": "A biztonsági mentés letöltése kész.",
        "fileLoaded": "Betöltve: {{name}}.",
        "restoreComplete": "A visszaállítás {{count}} szakaszra befejeződött.",
        "restoreComplete_one": "A visszaállítás {{count}} szakaszra befejeződött.",
        "restoreCleanupWarning": "A visszaállítás befejeződött. Néhány követő tárolási művelet figyelmet igényel."
      },
      "errors": {
        "requestFailed": "A biztonsági mentési kérés sikertelen.",
        "exportMissingBackup": "Az exportválasz nem tartalmazott biztonsági mentést.",
        "fileReadFailed": "A kiválasztott biztonsági mentési fájl nem olvasható.",
        "backupJsonRequired": "Válasszon vagy illesszen be egy biztonsági mentés JSON-fájlt.",
        "invalidJson": "A biztonsági mentés JSON-ja érvénytelen.",
        "noRestoreSections": "Válasszon legalább egy visszaállítandó szakaszt.",
        "archiveRequired": "Először válasszon egy .rubisebackup fájlt.",
        "archiveTooLarge": "A kiválasztott biztonsági mentés meghaladja a 10 MB-os korlátot.",
        "previewRequired": "Az alkalmazás előtt tekintse meg újra a visszaállítás előnézetét."
      },
      "recovery": {
        "create": "Helyi pillanatkép létrehozása",
        "title": "Helyi helyreállítási pillanatképek",
        "restore": "Kiválasztott pillanatkép visszaállítása",
        "created": "A helyi helyreállítási pillanatkép létrejött.",
        "restored": "A helyi helyreállítási pillanatkép visszaállítva.",
        "empty": "Nincs elérhető helyi helyreállítási pillanatkép.",
        "createConfirmation": "Helyi helyreállítási pillanatkép készítéséhez írja be: CREATE.",
        "restoreConfirmation": "Válasszon pillanatképet, és a helyreállításához írja be: RESTORE.",
        "confirmation": "Új pillanatképhez írja be: CREATE, a kiválasztott pillanatképhez: RESTORE",
        "description": "Privát, pontosan ugyanahhoz a telepítéshez tartozó pillanatképek. Soha nem hagyják el a Home Assistantot, és nem tölthetők le."
      }
    },
    "auditLog": {
      "title": "Konfigurációs auditnapló",
      "heading": "Konfigurációmódosítások követése",
      "description": "Tekintse át, ki módosította a RUBISE Home Alarm beállításait, mikor, és mely mezők változtak. A titkok mindig el vannak takarva.",
      "open": "Auditnapló megnyitása",
      "close": "Auditnapló bezárása",
      "empty": "Egyetlen konfigurációs auditbejegyzés sem felel meg a jelenlegi szűrőknek.",
      "loaded": "{{count}} auditbejegyzés betöltve.",
      "loaded_one": "{{count}} auditbejegyzés betöltve.",
      "exported": "Az auditnapló exportálása kész.",
      "confirmPurge": "Törli a kiválasztott megőrzési időnél régebbi auditbejegyzéseket? Ez a művelet új auditbejegyzést hoz létre.",
      "purged": "{{count}} auditbejegyzés törölve.",
      "purged_one": "{{count}} auditbejegyzés törölve.",
      "filters": {
        "category": "Kategória",
        "actor": "Szereplő",
        "dateRange": "Dátumtartomány",
        "search": "Keresés"
      },
      "actions": {
        "refresh": "Frissítés",
        "export": "Exportálás",
        "exportJson": "Exportálás JSON-ként",
        "exportCsv": "Exportálás CSV-ként",
        "purge": "Régi bejegyzések törlése",
        "viewDetails": "Részletek megtekintése",
        "hideDetails": "Részletek elrejtése"
      },
      "settings": {
        "title": "Auditbeállítások",
        "enabled": "Az auditnapló engedélyezve",
        "retentionDays": "Megőrzési idő",
        "maxEntries": "Legfeljebb bejegyzés",
        "saved": "Az auditbeállítások mentve."
      },
      "retention": {
        "days": "{{days}} nap",
        "forever": "Örökre"
      },
      "categories": {
        "users": "Felhasználók",
        "modes": "Módok",
        "zones": "Zónák",
        "sensors": "Érzékelők",
        "sensorAlerts": "Érzékelőjelzések",
        "notifications": "Értesítések",
        "notificationTemplates": "Értesítési sablonok",
        "recipes": "Receptek",
        "smartArmTriggers": "Okos élesítési eseményindítók",
        "sosDuress": "SOS / Kényszer",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-kezelő",
        "mqtt": "MQTT",
        "alarmCard": "Riasztókártya",
        "system": "Rendszer",
        "configLock": "Konfigurációzár",
        "backupRestore": "Biztonsági mentés / visszaállítás",
        "guidedSetup": "Irányított beállítás",
        "history": "Előzmények",
        "auditLog": "Konfigurációs auditnapló",
        "deviceCapabilityRegistry": "Eszközképességek nyilvántartása",
        "guidedTest": "Irányított riasztási teszt futtatása"
      },
      "actor": {
        "system": "Rendszer"
      },
      "details": {
        "action": "Művelet",
        "method": "Mód",
        "noFieldChanges": "Ehhez a bejegyzéshez nem rögzítettek mezőszintű módosítást."
      },
      "sensitive": {
        "changed": "Módosítva",
        "set": "Beállítva",
        "notSet": "Nincs beállítva"
      },
      "summary": {
        "updated": "Konfiguráció frissítve",
        "created": "Konfiguráció létrehozva",
        "deleted": "Konfiguráció törölve",
        "enabled": "Konfiguráció engedélyezve",
        "disabled": "Konfiguráció letiltva",
        "restored": "Konfiguráció visszaállítva",
        "exported": "Konfiguráció exportálva"
      },
      "errors": {
        "loadFailed": "Az auditnapló betöltése sikertelen.",
        "exportFailed": "Az auditnapló exportálása sikertelen.",
        "purgeFailed": "Az auditnapló törlése sikertelen.",
        "settingsFailed": "Az auditbeállítások mentése sikertelen."
      }
    },
    "deviceCapabilities": {
      "title": "Eszközképességek nyilvántartása",
      "description": "Tekintse át a vezérelhető Home Assistant entitásokat, regisztrálja a megbízható műveletcélokat, és tesztelje a riasztási receptek által használt műveleteket.",
      "open": "Nyilvántartás megnyitása",
      "refresh": "Képességek frissítése",
      "system": {
        "heading": "Műveletcélok áttekintése",
        "summary": "{{registered}} regisztrált · {{available}} elérhető · {{untested}} teszteletlen · {{unavailable}} nem elérhető"
      },
      "summary": {
        "availableEntities": "Elérhető entitások",
        "registeredTargets": "Regisztrált célok",
        "untestedTargets": "Teszteletlen célok",
        "unavailableTargets": "Nem elérhető célok"
      },
      "sections": {
        "registered": "Regisztrált műveletcélok",
        "registeredDescription": "Megbízható célok, amelyeket a RUBISE felajánlhat a Receptekben, ütemezésekben és riasztási reakciószerkesztőkben.",
        "available": "Elérhető vezérelhető entitások",
        "availableDescription": "Ismert biztonságos műveletekkel rendelkező Home Assistant entitások. Az ismeretlen domének továbbra is használhatók kézi szolgáltatáshívásokkal.",
        "manual": "Kézi tartalékok",
        "manualDescription": "Regisztráljon kézzel egy Home Assistant entitást, vagy használjon továbbra is egyéni eseményeket és haladó szolgáltatáshívásokat."
      },
      "filters": {
        "search": "Keresés",
        "domain": "Domén",
        "area": "Terület",
        "availableOnly": "Csak elérhetők",
        "registeredOnly": "Csak regisztráltak"
      },
      "actions": {
        "registerTarget": "Cél regisztrálása",
        "editTarget": "Cél szerkesztése",
        "deleteTarget": "Cél törlése",
        "test": "Teszt",
        "refresh": "Frissítés"
      },
      "fields": {
        "entity": "Entitás",
        "friendlyName": "Barátságos név",
        "category": "Kategória",
        "preferredAction": "Előnyben részesített művelet",
        "defaultParameters": "Alapértelmezett paraméterek",
        "notes": "Megjegyzések",
        "lastTested": "Utoljára tesztelve"
      },
      "capabilities": {
        "turnOn": "Bekapcsolás",
        "turnOff": "Kikapcsolás",
        "toggle": "Átkapcsolás",
        "activate": "Aktiválás",
        "run": "Futtatás",
        "lock": "Zárás",
        "unlock": "Nyitás",
        "openCover": "Kinyitás",
        "closeCover": "Bezárás",
        "stopCover": "Leállítás",
        "press": "Megnyomás",
        "volumeSet": "Hangerő beállítása",
        "manualService": "Kézi szolgáltatáshívás"
      },
      "capabilityDescriptions": {
        "turn_on": "Bekapcsolja az entitást.",
        "turn_off": "Kikapcsolja az entitást.",
        "toggle": "Átkapcsolja az entitás állapotát.",
        "activate_scene": "Jelenetet aktivál.",
        "run_script": "Szkriptet futtat.",
        "lock": "Bezár egy zárentitást.",
        "unlock": "Kinyit egy zárentitást.",
        "open_cover": "Kinyit egy redőnyt/nyílászárót.",
        "close_cover": "Bezár egy redőnyt/nyílászárót.",
        "stop_cover": "Leállítja a redőny/nyílászáró mozgását.",
        "press_button": "Megnyom egy gombentitást.",
        "volume_set": "Beállítja a médialejátszó hangerejét.",
        "manual_service": "Haladó Home Assistant szolgáltatáshívást használ."
      },
      "parameters": {
        "brightness": "Fényerő",
        "brightnessPct": "Fényerő",
        "transition": "Átmenet",
        "duration": "Időtartam",
        "tone": "Hang",
        "volume": "Hangerő"
      },
      "status": {
        "available": "Elérhető",
        "unavailable": "Nem elérhető",
        "unknown": "Ismeretlen"
      },
      "warnings": {
        "entityUnavailable": "Az entitás nem elérhető",
        "entityMissing": "Az entitás hiányzik",
        "unsupportedAction": "Nem támogatott művelet",
        "unknownCapability": "Ismeretlen képesség",
        "untestedTarget": "Teszteletlen cél",
        "securitySensitiveAction": "Biztonságérzékeny művelet",
        "loudActionRequiresConfirmation": "Hangos művelet",
        "manualServiceUsed": "Kézi szolgáltatás"
      },
      "test": {
        "title": "Műveletcél tesztelése",
        "warningSiren": "Ez szirénát vagy hangos eszközt aktiválhat. Folytatja?",
        "warningUnlock": "A kinyitás biztonságérzékeny, és riasztási automatizálásokhoz nem ajánlott.",
        "confirmRisky": "Ez a művelet hangos vagy biztonságérzékeny lehet. Folytatja?",
        "testing": "Tesztelés...",
        "success": "A teszt sikeres",
        "failed": "A teszt sikertelen"
      }
    },
    "escalation": {
      "title": "Eszkaláció",
      "description": "Állítson be további értesítéseket arra az esetre, ha a riasztás vagy SOS-esemény megoldatlan marad. Az alapértelmezett célok továbbra is azonnal értesülnek; az eszkalációs célokat csak a késleltetés után keresi meg a rendszer.",
      "enabled": "Eszkaláció engedélyezése",
      "delayValue": "{{seconds}} mp késleltetés",
      "delay": {
        "label": "Eszkaláció ennyi idő után",
        "default": "Az alapértelmezés 600 másodperc (10 perc). A minimum 60 másodperc."
      },
      "targets": "Eszkalációs célok",
      "targetsHelp": "Válasszon további értesítési csoportokat vagy egyes eszközöket, amelyeket csak eszkaláció során keres meg a rendszer.",
      "targetCount": "{{count}} cél",
      "targetCount_one": "{{count}} cél",
      "groups": "Értesítési csoportok",
      "devices": "Egyes eszközök",
      "severity": "Súlyosság",
      "fireEvent": "Home Assistant esemény kiváltása",
      "eventName": "Esemény neve",
      "eventHelp": "A haladó automatizálások figyelhetik ezt a Home Assistant eseményt.",
      "stopWhenAcknowledged": "Leállítás tudomásulvételkor",
      "alarm": {
        "title": "Riasztási eszkaláció",
        "description": "Eszkaláció, ha a riasztás a késleltetés után is aktív marad.",
        "flowHelp": "A normál riasztási célok azonnal értesülnek. Az eszkalációs célok csak akkor értesülnek, ha a riasztás a késleltetés után is aktív marad."
      },
      "sos": {
        "title": "SOS / Kényszer eszkaláció",
        "description": "Eszkaláció, ha az SOS- vagy kényszeresemény a késleltetés után is aktív marad.",
        "flowHelp": "A normál SOS-célok azonnal értesülnek. Az eszkalációs célok csak akkor értesülnek, ha az esemény a késleltetés után is aktív."
      },
      "repeat": {
        "enabled": "Eszkaláció ismétlése",
        "interval": "Ismétlés ennyi időnként",
        "maxRepeats": "Legtöbb ismétlés",
        "maxRepeatsHelp": "A 0 azt jelenti, hogy az ismétlés a riasztás vagy esemény megoldásáig folytatódik."
      },
      "warning": {
        "title": "Az eszkalációt óvatosan használja",
        "body": "Az eszkaláció további személyeket értesíthet, vagy külső automatizálásokat indíthat, ha a riasztás vagy SOS-esemény megoldatlan marad. Tesztelje a munkafolyamatot, és gondoskodjon róla, hogy a címzettek értsék az üzenet jelentését.",
        "silentDuress": "A néma kényszer eszkalálása több címzett vagy automatizálás előtt felfedheti a vészhelyzeti állapotot. Csak megbízható célokra eszkaláljon.",
        "autoReset": "Ezek a módok a késleltetés lejárta előtt visszaállítják a riasztást, ezért az soha nem eszkalálódik: {modes}. Adjon meg rövidebb késleltetést, vagy kapcsolja ki ezeknél a módoknál ezt: „Automatikus visszaállítás az időkorlát után”."
      },
      "test": {
        "alarmNotification": "Riasztási eszkalációs értesítés tesztelése",
        "sosNotification": "SOS eszkalációs értesítés tesztelése",
        "event": "Teszt eszkalációs esemény kiváltása",
        "success": "Az eszkalációs teszt elküldve.",
        "failed": "Az eszkalációs teszt sikertelen."
      },
      "history": {
        "alarmScheduled": "Riasztási eszkaláció ütemezve",
        "alarmCancelled": "Riasztási eszkaláció megszakítva",
        "alarmSent": "Riasztási eszkaláció elküldve",
        "sosScheduled": "SOS-eszkaláció ütemezve",
        "sosCancelled": "SOS-eszkaláció megszakítva",
        "sosSent": "SOS-eszkaláció elküldve"
      },
      "events": {
        "alarmEscalated": "Riasztás eszkalálva",
        "sosEscalated": "SOS eszkalálva"
      },
      "errors": {
        "noTargets": "Válasszon eszkalációs célokat, vagy engedélyezze a Home Assistant eseményt.",
        "invalidDelay": "Az eszkalációs késleltetésnek legalább 60 másodpercnek kell lennie.",
        "targetMissing": "Egy vagy több eszkalációs cél már nem létezik."
      },
      "people": "Személyek"
    },
    "settingsSave": {
      "saved": "Mentve",
      "unsaved": "{{count}} nem mentett módosítás",
      "unsaved_one": "{{count}} nem mentett módosítás",
      "saving": "Mentés...",
      "discard": "Elvetés",
      "retry": "Újra",
      "failed": "A mentés sikertelen",
      "failedWithReason": "A mentés sikertelen: {{reason}}",
      "configLockRequired": "Feloldás szükséges",
      "conflict": "A beállítások máshol módosultak. Mentés előtt frissítsen és tekintse át őket.",
      "partialFailure": "Egyes beállításokat nem sikerült menteni.",
      "reloaded": "A beállítások mentve és frissítve.",
      "noPendingChanges": "Nincs függőben lévő módosítás",
      "discardConfirm": "Elveti a(z) {{count}} nem mentett módosítást?",
      "discardConfirm_one": "Elveti a(z) {{count}} nem mentett módosítást?",
      "leaveConfirm": "Egyes módosításokról még nem erősítették meg a mentést. Mégis elhagyja?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Tevékenység és előzmények",
        "description": "Az ismétlődő PIR- vagy mozgáscsomókat egyetlen olvasható tevékenységi munkamenetbe tömöríti az Áttekintésben, az Előzményekben és az Okos riasztókártyán. A nyers RF Bridge diagnosztika és a riasztási kiváltás értékelése változatlan marad.",
        "enabled": {
          "label": "Ismétlődő mozgástevékenység tömörítése",
          "description": "Ha engedélyezve van, ugyanannak az érzékelőnek az ismétlődő mozgáseseményei sok azonos sor helyett egyetlen rövid munkamenetként jelennek meg."
        },
        "viewMode": {
          "label": "Alapértelmezett tevékenységnézet",
          "description": "A csoportosított nézet olvashatóan tartja a szokásos előzményeket. A nyers nézet továbbra is elérhető a tevékenység-API-n keresztül a view=raw paraméterrel."
        }
      },
      "viewModes": {
        "grouped": "Csoportosított munkamenetek",
        "raw": "Nyers események"
      },
      "types": {
        "pir": "PIR-mozgás",
        "motion": "Mozgás",
        "door": "Ajtó",
        "contact": "Érintkező",
        "window": "Ablak",
        "generic": "Általános tevékenység"
      },
      "typeHelp": {
        "pir": "Alapértelmezés szerint engedélyezve a gyakori PIR-csomókhoz.",
        "motion": "Alapértelmezés szerint engedélyezve a mozgásjellegű eseményekhez.",
        "door": "Alapértelmezés szerint letiltva, hogy a nyitás/zárás előzmény pontos maradjon.",
        "contact": "Alapértelmezés szerint letiltva, hogy az érintkezőátmenetek pontosak maradjanak.",
        "window": "Alapértelmezés szerint letiltva, hogy az ablaknyitás/-zárás előzmény pontos maradjon.",
        "generic": "Alapértelmezés szerint letiltva ismeretlen vagy vegyes tevékenységhez."
      },
      "fields": {
        "gapSeconds": "Új munkamenet indítása ennyi idő után",
        "gapSecondsHelp": "Ha ugyanaz az érzékelő ennyi másodperc után újra jelent, új tevékenységsorként jelenik meg.",
        "maxSessionSeconds": "Legnagyobb csoportosított munkamenet",
        "maxSessionSecondsHelp": "A leghosszabb idő, amelyet egy tömörített munkamenet lefedhet, mielőtt a későbbi események új munkamenetet indítanak."
      },
      "sensor": {
        "title": "Tevékenységek összevonása",
        "description": "Csak ennél az érzékelőnél bírálja felül a tevékenységcsoportosítást. A riasztás kiváltása továbbra is azonnal az első eseményt használja.",
        "modes": {
          "default": "Rendszer-alapértelmezés használata",
          "enabled": "Mindig csoportosítsa ezt az érzékelőt",
          "disabled": "Soha ne csoportosítsa ezt az érzékelőt"
        }
      },
      "card": {
        "repeatCount": "{{count}} esemény",
        "repeatCount_one": "{{count}} esemény"
      },
      "history": {
        "session": "Tevékenységi munkamenet",
        "sessionSummary": "{{count}} nyers esemény {{seconds}} mp alatt",
        "sessionSummary_one": "{{count}} nyers esemény {{seconds}} mp alatt",
        "started": "Kezdete",
        "ended": "Vége"
      },
      "defaults": {
        "title": "Alapértelmezett csoportosítási szabályzat",
        "description": "Ezeket az időzítéseket minden olyan tevékenységtípus használja, amely az alapértelmezett szabályzatra van állítva."
      },
      "overrides": {
        "title": "Érzékelőtípus-szabályzatok",
        "description": "Válassza ki, mely tevékenységtípusok legyenek csoportosítva. Csak akkor nyisson meg egy sort, ha az adott típusnak egyéni időzítés kell.",
        "effectiveTiming": "{{gap}} mp szünet · {{max}} mp max."
      },
      "status": {
        "enabled": "Engedélyezve",
        "disabled": "Letiltva",
        "default": "Az alapértelmezést használja",
        "custom": "Egyéni időzítés"
      },
      "override": {
        "edit": "Szerkesztés",
        "close": "Bezárás",
        "done": "Kész",
        "reset": "Visszaállítás alapértelmezésre",
        "policy": "Szabályzat",
        "defaultDescription": "Ez a típus a globális alapértelmezést használja: {{gap}} mp az új munkamenet előtt és {{max}} mp a munkamenet maximális időtartama.",
        "disabledDescription": "Ez a tevékenységtípus pontos marad, és nincs csoportosítva.",
        "modes": {
          "default": "Alapértelmezés használata",
          "custom": "Egyéni",
          "disabled": "Letiltva"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Be",
        "off": "Ki",
        "action": "? Súgó",
        "open": {
          "sos": "SOS / Kényszer megnyitása",
          "mqtt_manager": "MQTT-kezelő megnyitása",
          "zones": "Zónák megnyitása",
          "modes": "Módok megnyitása",
          "system": "Rendszer megnyitása",
          "devices": "Eszközök megnyitása",
          "sensors": "Érzékelők megnyitása",
          "alarm_card": "Riasztókártya megnyitása",
          "esphome_manager": "ESPHome-kezelő megnyitása",
          "notifications": "Értesítések megnyitása"
        },
        "close": "Súgó bezárása",
        "contents": "Súgó tartalma",
        "related": "Kapcsolódó beállítások",
        "currentSnapshot": "Jelenlegi konfiguráció összefoglalója",
        "readOnly": "Ez az útmutató csak olvasható. Megnyitása nem küld el és nem késleltet konfigurációs szerkesztéseket."
      },
      "users": {
        "snapshot": {
          "total": "Felhasználók",
          "lockout": "PIN-zárolás",
          "enabled": "Engedélyezett felhasználók",
          "temporary": "Ideiglenes hozzáférési ütemezések"
        },
        "title": "Felhasználók súgója",
        "sections": {
          "troubleshooting": {
            "title": "Hibaelhárítás",
            "bullet1": "PIN elutasítva: ellenőrizze a helyes felhasználói PIN-t, az ideiglenes ablakot és a jelenlegi zárolási állapotot.",
            "bullet3": "Hiányzó ujjlenyomat vagy RFID: ellenőrizze, hogy a kezelt ESPHome-eszköz és a regisztrációs szolgáltatás elérhető.",
            "body": "Ha a hozzáférés megtagadva, ebben a sorrendben ellenőrizze a fiókot, ütemezést, szerepkört, hitelesítőt, olvasót és a zárolási állapotot.",
            "bullet5": "Váratlan hozzáférés: először tiltsa le a felhasználót, majd bármi újraengedélyezése előtt tekintse át az egyes hitelesítőket és a legutóbbi tevékenységet.",
            "bullet2": "Címke figyelmen kívül hagyva: ellenőrizze, hogy a regisztráció befejeződött, az alias engedélyezett, és a beállított olvasó nem megtartott (non-retained) leolvasást kapott.",
            "bullet4": "Azonosítás utáni megtagadott művelet: a hitelesítő működött, de a felhasználó szerepköre vagy engedélyezett műveleti szabályzata nem engedte a kért műveletet."
          },
          "testing": {
            "title": "Hozzáférés biztonságos tesztelése",
            "bullet1": "Győződjön meg róla, hogy a felhasználó engedélyezett, és az ideiglenes hozzáférés állapota Aktív vagy Korlátlan.",
            "bullet4": "Az érvényesítés után vonja vissza a tesztelési hitelesítőt, ha nem tartós használatra szánták.",
            "bullet2": "Élesítsen egy alacsony kockázatú tesztmódot, majd ellenőrizze, hogy a várt felhasználó hatástalaníthat-e, ha a szerepköre megengedi.",
            "bullet3": "Egyszerre egy hitelesítőt tesztelje, és a feloldott azonosságért vizsgálja meg a felhasználói tevékenységet vagy a diagnosztikát.",
            "warning": "Ne tesztelje a zárolási, kényszer- vagy SOS-viselkedést anélkül, hogy figyelmeztetné az egyéb embereket, akik vészhelyzeti értesítést kaphatnak.",
            "body": "Az új felhasználókat és hitelesítőket hatástalanított riasztónál tesztelje, miközben egy másik, rendszergazda által vezérelt hatástalanítási mód elérhető."
          },
          "roles": {
            "title": "Szerepkörök és jogosultságok",
            "bullet2": "Felhasználó: élesít és hatástalanít a jóváhagyott RUBISE vezérlési útvonalakon.",
            "body": "A Rendszergazda, Felhasználó és Vendég szerepkör szándékosan eltérő jogosultságú. A rendszergazdai profilok minden beállítást módosíthatnak, és az alkalmazásból megnyithatják a konfigurációt. Mindennapi használatra Felhasználó profilt rendeljen.",
            "warning": "Válassza a legkisebb jogosultságú szerepkört, amely még támogatja az illető szokásos rutinját.",
            "bullet1": "Rendszergazda: élesít, hatástalanít, PIN-eket módosít és védett időzítési beállításokat konfigurál.",
            "bullet3": "Vendég: csak élesíthet. A Vendég nem hatástalaníthat, kivéve ha a szerepkört vagy a megvalósítást egy későbbi kifejezett szabályzat megváltoztatja.",
            "example": "Példa: a háztartás tagja, aki a riasztót rendszeresen kezeli, Felhasználót használ. Egy rövid ideig tartózkodó látogató, aki csak az ingatlant zárja le, használhat Vendéget."
          },
          "examples": {
            "title": "Gyakori beállítási minták",
            "bullet3": "Rövid látogatás: Vendég szerepkör korlátozott ideiglenes hozzáférési ablakkal.",
            "body": "A hozzáférést emberek és felelősségek köré építse, ne eszközök köré.",
            "bullet1": "Elsődleges lakó: Felhasználó szerepkör, egyedi PIN és opcionális személyes címke vagy ujjlenyomat.",
            "bullet2": "Rendszerkarbantartó: Rendszergazda szerepkör erős PIN-nel, amelyet csak védett konfigurációhoz használnak.",
            "bullet4": "Elveszett címke: vonja vissza vagy törölje az aliast, majd regisztráljon pótlást a felhasználó PIN-jének módosítása nélkül.",
            "example": "Ha egy hitelesítő elveszett, csak azt a hitelesítőt távolítsa el, hacsak az illető minden hozzáférését nem kell megszüntetni."
          },
          "temporary": {
            "title": "Ideiglenes és lejáró hozzáférés",
            "bullet2": "Ideiglenes hozzáférés engedélyezésekor záró idő szükséges.",
            "bullet3": "Az opcionális kezdési, lejárat előtti és lejárati értesítések a normál értesítési irányítást használják.",
            "bullet1": "Az időket biztonságosan tárolja, és a beállított Home Assistant időzónával és a RUBISE óraformátumával jeleníti meg.",
            "example": "Példa: hozzon létre egy Vendéget, akinek a hozzáférése egy tervezett látogatás előtt kezdődik, és röviddel utána lejár. A hitelesítőt tesztelje, amíg az ablak aktív.",
            "body": "Az ideiglenes hozzáférés kezdő és záró időablakot ad a felhasználóhoz külön riasztómotor létrehozása nélkül. Az ablak előtt a hozzáférés ütemezett; közben a hitelesítők normálisan működnek; utána az engedélyezés megtagadva."
          },
          "overview": {
            "title": "A felhasználók és az engedélyezés működése",
            "bullet1": "Személyenként egy felhasználót használjon, hogy a tevékenység és a hozzáférési döntések érthetők maradjanak.",
            "bullet3": "A védett felhasználói beállítások módosítására a meglévő Konfigurációzár szabályzat vonatkozik.",
            "bullet2": "Használjon leíró neveket, de soha ne írjon PIN-t vagy nyers hitelesítő értéket névbe vagy címkébe.",
            "body2": "A felhasználó letiltása megtagadja az összes hozzá tartozó hitelesítőt. A hitelesítő soha nem ad több jogosultságot, mint amennyi a tulajdonosának van.",
            "body": "A RUBISE felhasználó egy személyt vagy hozzáférési azonosságot képvisel. A szerepkör határozza meg, mely riasztási műveletek engedélyezettek, míg az egyes PIN-ek, címkék, RFID-hitelesítők vagy ujjlenyomatok azt igazolják, melyik felhasználó kéri a műveletet."
          },
          "lockout": {
            "title": "PIN-zárolás és sikertelen kísérletek",
            "bullet3": "A hitelesítőolvasó általi elutasítás külön van tartva a PIN-hibák számlálásától.",
            "bullet1": "A sikeres PIN-hitelesítés visszaállítja a felhalmozott zárolási eszkalációs állapotot.",
            "bullet2": "Az üres vagy érvénytelen numerikus beállításokat elutasítja, ahelyett hogy csendben felváltaná a mentett értékeket.",
            "warning": "Ne tiltsa le a zárolást pusztán a tesztelés megkönnyítésére. Használjon dedikált tesztfelhasználót, és erősítse meg inkább a mentett PIN-t.",
            "body": "A PIN-zárolás lassítja az ismételt helytelen PIN-kísérleteket. A beállított hibaküszöb után a RUBISE a kezdeti időtartamra letiltja a PIN-hitelesítést; a későbbi zárolások az eszkalációs szorzóval hosszabbá válnak."
          },
          "credentials": {
            "title": "PIN-ek, címkék, RFID és ujjlenyomatok",
            "bullet2": "Az RFID- és ujjlenyomat-regisztráció a kiválasztott kezelt ESPHome-panelt használja, ha támogatott.",
            "warning": "Új hitelesítő elfogadása előtt erősítse meg a regisztrációs panelen látható olvasót és felhasználót.",
            "bullet1": "A címke regisztrálásához a várt olvasó és egyező ellenőrző leolvasások szükségesek a megerősítés előtt.",
            "bullet3": "Egy hitelesítő letiltása vagy visszavonása nem tiltja le automatikusan a felhasználót vagy a többi hitelesítőjét.",
            "bullet4": "Az ismeretlen olvasók, ismeretlen hitelesítők és az elutasított megtartott (retained) MQTT-leolvasások nem számítanak sikertelen PIN-kísérletnek.",
            "example": "Példa: egy felhasználónak lehet PIN-je a billentyűzethez és címkealiasa egy fali olvasóhoz. Mindkettő ugyanazokra a jogosultságokra és felhasználói tevékenységi azonosságra oldódik fel.",
            "body": "A PIN-t a RUBISE ellenőrzi, és mentés után soha nem jelenik meg. A címkéket és a hardveres hitelesítőket védett azonosságként vagy maszkolt aliasként tárolja, nem nyers értékként."
          }
        },
        "intro": "Ismerje meg a szerepköröket, PIN-eket, ideiglenes hozzáférést és a hitelesítőket, amelyek azonosítják az embereket a RUBISE Home Alarm számára.",
        "safetyNote": "A hitelesítők riasztási műveleteket engedélyeznek. Ha a hozzáférésnek meg kell szűnnie, azonnal tiltsa le a fiókot vagy a hitelesítőt; ne ossza meg a rendszergazdai PIN-eket."
      },
      "modes": {
        "title": "Módok súgója",
        "snapshot": {
          "zones": "Elnevezett zónák",
          "enabled": "Engedélyezett módok",
          "sensors": "Ismert érzékelők",
          "total": "Támogatott módok"
        },
        "sections": {
          "troubleshooting": {
            "title": "Hibaelhárítás",
            "bullet3": "Rossz késleltetés: a módszintű belépési késleltetés előtt vizsgálja meg a zónánkénti felülbírálást.",
            "bullet5": "Az új zóna váratlanul aktív: mentsen kifejezett zónabeállítást minden érintett módban.",
            "body": "Ha egy mód váratlanul viselkedik, hasonlítsa össze az érzékelő-, zóna-, kizárási és időzítési rétegeket.",
            "bullet4": "A riasztó váratlanul visszaállt: ellenőrizze, hogy az automatikus kiváltás-visszaállítás engedélyezett-e, és mi az időtúllépése.",
            "bullet1": "Hiányzó mód: ellenőrizze, hogy engedélyezett-e; a rejtett letiltott módokat a felületbeállítások is kizárhatják.",
            "bullet2": "Az érzékelő nem váltott ki: ellenőrizze, hogy engedélyezett, nem csak jelzős, nem kizárt, és aktív zónában van."
          },
          "testing": {
            "title": "Mód biztonságos tesztelése",
            "bullet4": "Hatástalanítson belépési késleltetés alatt, és erősítse meg, hogy nem követ Riasztás esemény.",
            "bullet1": "Győződjön meg róla, hogy a mód engedélyezett, és jegyezze fel a kilépési, belépési és zónánkénti késleltetéseit.",
            "warning": "Figyelmeztesse a háztartás tagjait, és tiltsa le a szirénaműveleteket, ha néma tesztre van szükség.",
            "body": "Használjon ellenőrzött bejárást, miközben az értesítések és egy ismert hatástalanító hitelesítő elérhető.",
            "bullet2": "Élesítse a módot, és ellenőrizze, hogy az Élesítés folyamatban visszaszámlálás véget ér, mielőtt a védett állapot megjelenik.",
            "bullet3": "Aktiváljon egy érzékelőt minden aktív zónából, és erősítse meg a várt Függőben vagy Riasztás viselkedést.",
            "bullet5": "Tekintse át a Riasztási előzményeket és az Értesítési előzményeket a külön belépési késleltetési és kiváltási életciklus-eseményekért."
          },
          "overview": {
            "title": "Mit szabályoz egy élesítési mód",
            "bullet1": "A letiltott módok konfigurálva maradnak, de nem kezdeményezhetnek új élesítési átmenetet.",
            "bullet3": "A már élesített riasztót hatástalanítani kell, mielőtt másik mód választható.",
            "bullet2": "A nulla kilépési késleltetés azonnal élesít; a pozitív késleltetés előbb az Élesítés folyamatban állapotba lép.",
            "body2": "A stabil technikai módkulcs nem változik, ha testre szabja a megjelenített címkét, így az automatizálások és a tárolt hivatkozások kompatibilisek maradnak.",
            "body": "Az élesítési mód mentett védelmi szabályzat. Szabályozza, hogy a mód elérhető-e, a megjelenített címkéjét, mely zónák vesznek részt, mely érzékelők vannak kizárva, és hogyan működik a kilépési, belépési és kiváltási időzítés."
          },
          "zones": {
            "title": "Zónák és érzékelőkizárások",
            "bullet4": "Egy érzékelő kizárása az adott módban felülbírálja az aktív zónáját.",
            "bullet3": "Egy zóna letiltása megakadályozza, hogy a tagérzékelői kiváltsák az adott módot.",
            "bullet2": "A Hozzá nem rendelt valódi szabályzatcsoport azoknak az érzékelőknek, amelyek nincsenek elnevezett zónában.",
            "bullet1": "Az olyan zónát, amely még nincs eltárolva egy régebbi módkonfigurációban, alapértelmezés szerint aktívnak tekinti.",
            "warning": "Zónák hozzáadása, áthelyezése, átnevezése vagy törlése után nyisson meg minden engedélyezett módot, és ellenőrizze a zónatagságot és a késleltetéseket.",
            "body": "A zónák tág védelmi csoportok. Az érzékelőkizárások szűk kivételek egy módon belül. A zónákat a normál szerkezethez, a kizárásokat csak tudatos érzékelőnkénti eltérésekhez használja."
          },
          "examples": {
            "title": "Módpéldák és szélső esetek",
            "bullet3": "Éjszaka: a kiválasztott földszinti mozgás kizárva, miközben a külső nyílások aktívak maradnak.",
            "bullet1": "Otthon: a bejárat és a kerület aktív, a beltéri mozgás inaktív, a bejárati ajtó késleltetett.",
            "bullet2": "Távol: a bejárat, kerület és beltér aktív, elegendő kilépési idővel a biztonságos távozáshoz.",
            "body": "Minden módot független ellenőrzőlistaként kezeljen, ne feltételezze, hogy az egyik mód örököl a másikból.",
            "bullet4": "Nyitott érzékelő élesítéskor: a normál élesítési ellenőrzés a jelenlegi szabályzat szerint blokkolhatja vagy jelezheti az állapotot.",
            "example": "Egy új zónába áthelyezett érzékelő aktívvá válhat olyan módokban, ahol annak a zónának még nincs mentett beállítása. Tekintse át a módot, ne a régi zónahozzárendelésre támaszkodjon."
          },
          "evaluation": {
            "title": "Az érzékelőesemények kiértékelése",
            "bullet2": "A mód kizárásai között felsorolt érzékelőt az adott módban figyelmen kívül hagyja.",
            "bullet1": "A kezelt érzékelőnek engedélyezettnek és riasztáskiváltásra jogosultnak kell lennie.",
            "bullet5": "Egy duplikált vagy későbbi esemény nem kerülheti meg a kanonikus riasztási állapotszabályokat.",
            "bullet3": "Az érzékelő elnevezett zónájának, vagy ha nincs, a Hozzá nem rendeltnek aktívnak kell lennie a módban.",
            "bullet4": "A zóna időzítési felülbírálása érvényesül; ellenkező esetben a mód kiváltási típusát és belépési késleltetését használja.",
            "body": "A RUBISE a kezelt érzékelőeseményt rögzített sorrendben értékeli ki, mielőtt belépési késleltetést vagy kiváltást indítana.",
            "example": "Példa: egy aktív Bejárat zónában lévő engedélyezett ajtóérzékelő 30 másodperces egyéni zónakésleltetéssel 30 másodpercig Függőben állapotot indít, akkor is, ha a mód alapértelmezése azonnali."
          },
          "settings": {
            "title": "Címkék, késleltetések és kiváltási viselkedés",
            "bullet1": "Az azonnali kiváltási viselkedés az érintett zónánál nem használ belépési figyelmeztetést.",
            "bullet3": "Kikapcsolt automatikus visszaállításnál a Riasztás állapot aktív marad, amíg jogosult hatástalanítás nem történik.",
            "bullet4": "A zónánkénti időzítés használhatja a mód alapértelmezését, kényszeríthet azonnali viselkedést, vagy megadhat egyéni késleltetést.",
            "bullet2": "A belépési késleltetés viselkedése Függőben állapottal indul, majd csak akkor vált ki, ha a riasztót időben nem hatástalanítják.",
            "warning": "A rövid belépési késleltetés csökkenti a reagálási időt. A hosszú késleltetés több időt hagy, mielőtt a riasztó teljesen kiváltódik.",
            "body": "A kilépési késleltetés azt szabályozza, mennyi ideig vár az élesítés. A belépési késleltetés a védett esemény kiváltássá válása előtti figyelmeztetési időszakot szabályozza. A kiváltási időtúllépés csak engedélyezett automatikus kiváltás-visszaállításnál érvényes."
          },
          "types": {
            "title": "Otthon, Távol, Éjszaka, Szabadság és Egyéni kihagyás",
            "bullet3": "Az Élesítés éjszaka a hálóterületekre és az éjszakai belépési viselkedésre szabható.",
            "warning": "A módnevek csak útmutatást adnak. Tekintse át az aktív zónákat, amelyek minden módkártyán láthatók.",
            "bullet4": "Az Élesítés szabadság szigorúbb vagy hosszabb időtartamú védelmet használhat üres ingatlanhoz.",
            "bullet1": "Az Élesítés otthon általában a bejáratokat és a kerületi érzékelőket védi, miközben az emberek bent maradnak.",
            "bullet5": "Az Élesítés egyéni kihagyással további kifejezett szabályzat, nem automatikus ideiglenes kivétel.",
            "bullet2": "Az Élesítés távol általában a beltéri mozgásérzékelőket is magában foglalja a bejáratok és kerületi érzékelők mellett.",
            "body": "A RUBISE öt stabil módot támogat: Élesítés otthon, Élesítés távol, Élesítés éjszaka, Élesítés szabadság és Élesítés egyéni kihagyással. A nevük a szándékolt használatot írja le, de a tényleges védelem a mentett zóna- és időzítési konfigurációból ered."
          }
        },
        "intro": "Ismerje meg, hogyan választ az egyes élesített módok zónákat, késleltetéseket és érzékelőkivételeket, mielőtt a riasztó kiváltódhat.",
        "safetyNote": "A módmódosítások a jövőbeli élesítési és kiváltási döntéseket érintik. A módosításokat hatástalanított rendszernél tesztelje, és mielőtt rájuk támaszkodna, ellenőrizze az összes védett bejáratot."
      },
      "zones": {
        "title": "Zónák súgója",
        "snapshot": {
          "named": "Elnevezett zónák",
          "empty": "Üres zónák",
          "assigned": "Hozzárendelt érzékelők",
          "unassigned": "Hozzá nem rendelt érzékelők"
        },
        "sections": {
          "overview": {
            "title": "Mit csinálnak a zónák",
            "bullet2": "Egy zóna üres lehet, amíg az eszközöket tervezik vagy cserélik.",
            "bullet3": "Az Érzékelőjelzések és a csak jelzős források különállnak a normál zónakiváltás-értékeléstől.",
            "body2": "A zónanevek embereknek szólnak; a RUBISE állandó belső zónakulcsot őriz, ha átnevez egy meglévő zónát.",
            "bullet1": "Használjon a védelmi viselkedéshez illő zónákat, például Bejárat, Kerület, Beltér, vagy egy emelet vagy terület.",
            "body": "A zóna kezelt riasztóérzékelőket csoportosít, hogy minden mód engedélyezhesse a csoportot, és egy időzítési szabályzatot alkalmazhasson. Egy érzékelő több elnevezett zónához is tartozhat."
          },
          "troubleshooting": {
            "title": "Hibaelhárítás",
            "bullet1": "Hiányzó érzékelő: a hozzárendelés előtt ellenőrizze, hogy létezik és engedélyezett az Érzékelőkben.",
            "bullet3": "A törölt zóna még befolyásol egy módösszefoglalót: nyissa meg és mentse a módot az elavult időzítési hivatkozások eltávolításához vagy cseréjéhez.",
            "bullet4": "Az érzékelő kivált, miközben védetlennek hitte: vizsgálja meg a célzónát vagy a Hozzá nem rendelt szabályzatot és a módkizárásokat.",
            "bullet2": "Az érzékelő több szabályzatban is megjelenik: tekintse át az összes normál zónatagságát és a jelenlegi mód aktív zónáit.",
            "body": "Ha egy érzékelő rossz szabályzatban jelenik meg, kezdje a kezelt érzékelőazonosítójával, tekintse át az összes normál zónát, amely tartalmazza, majd ellenőrizze, hogy ezek közül melyik aktív a módban.",
            "bullet5": "Egyformának tűnő nevek: a tagság módosítása előtt hasonlítsa össze a kezelt érzékelőazonosítókat az Érzékelőkben."
          },
          "unassigned": {
            "title": "Hozzá nem rendelt érzékelők",
            "bullet1": "Minden mód egymástól függetlenül védheti vagy figyelmen kívül hagyhatja a Hozzá nem rendeltet.",
            "bullet2": "Egy elnevezett zóna törlésekor a más zónához nem tartozó érzékelői automatikusan a Hozzá nem rendelt csoportba kerülnek.",
            "bullet3": "Az új érzékelők Hozzá nem rendelt állapotban maradnak, amíg tudatosan el nem helyezi őket egy elnevezett zónában.",
            "warning": "Ne feltételezze, hogy a hozzá nem rendelt érzékelőt figyelmen kívül hagyja. Az alapértelmezett módszabályzat védheti a Hozzá nem rendeltet.",
            "body": "A Hozzá nem rendelt a kezelt érzékelők számított csoportja, amelyek egyetlen elnevezett zónához sem tartoznak. Nem tárolt zóna, amelyet át lehetne nevezni vagy törölni."
          },
          "testing": {
            "title": "Zónamódosítások biztonságos tesztelése",
            "bullet1": "Bontsa ki az egyes zónákat, és győződjön meg róla, hogy a várt érzékelőket tartalmazzák.",
            "bullet3": "Nyisson meg minden engedélyezett módot, és erősítse meg az aktív zónákat és a zónánkénti késleltetéseket.",
            "bullet2": "Ellenőrizze a Hozzá nem rendelt listát a törlés vagy hiányos szerkesztés miatt áthelyezett érzékelők szempontjából.",
            "bullet4": "Élesítsen egy ellenőrzött tesztmódot, és aktiváljon egy jellemző érzékelőt minden módosított zónából.",
            "bullet5": "Erősítse meg a várt belépési késleltetést vagy azonnali kiváltást, majd hatástalanítson jogosult hitelesítővel.",
            "body": "A zónák szerkesztése után a normál élesítés előtt ellenőrizze az eredő szabályzatot a Zónák és a Módok oldalon is."
          },
          "membership": {
            "title": "Hozzáadás, átnevezés, áthelyezés és törlés",
            "bullet3": "A törlés eltávolítja az elnevezett zónát. A más zónához nem tartozó érzékelők Hozzá nem rendelt állapotba kerülnek.",
            "bullet1": "Az átnevezés megtartja a meglévő belső zónakulcsot és az érzékelőtagságot.",
            "bullet4": "A zóna törlése nem törli az érzékelőit vagy azok tevékenységi előzményeit.",
            "bullet2": "Egy érzékelő áthelyezése megváltoztatja, melyik zónaszabályzat és zónánkénti késleltetés vonatkozik a jövőbeli eseményekre.",
            "warning": "A jelenlegi törlés nem írja át automatikusan az összes mentett módkésleltetés-hivatkozást. A törlés után tekintse át és mentse az érintett módokat.",
            "body": "Zóna hozzáadásakor vagy szerkesztésekor azt adja meg, mely érzékelőket tartalmazza. A kiválasztott érzékelők a többi elnevezett zónájukban is megmaradnak."
          },
          "modeImpact": {
            "title": "Hogyan hatnak a zónamódosítások a módokra",
            "bullet3": "Az átnevezett zóna megtartja a szabályzatát, mert a belső kulcs változatlan.",
            "bullet2": "A kifejezett régebbi módbeállítás nélküli újonnan létrehozott zónát aktívnak tekinti.",
            "bullet4": "A törölt zóna eltűnik a Zónák felületről; a más zónához nem tartozó érzékelői a Hozzá nem rendelt szabályzatot követik.",
            "bullet1": "Az egy másik zónába áthelyezett érzékelő azonnal a célzóna módszabályzatát követi.",
            "example": "Példa: egy beltéri mozgásérzékelő Bejárat zónába helyezése belépési késleltetést adhat neki Távol módban, ha a Bejáratnak késleltetett felülbírálása van.",
            "body": "A módok az aktív zónák választását és az opcionális késleltetéseket állandó zónakulcs szerint tárolják. A tagság módosítása ezért a módkártya változtatása nélkül is megváltoztathatja a védelmet."
          },
          "behavior": {
            "title": "Mindig bekapcsolva és kétérzékelős megerősítés",
            "body": "Minden zónának két opcionális viselkedése van a zónapárbeszédpanel Zónaviselkedés részében.",
            "bullet1": "Mindig bekapcsolva (24 órás): a zóna érzékelői minden állapotban azonnal kiváltják a riasztót, beleértve a Hatástalanítva állapotot és a kilépési vagy belépési késleltetést is. Egyetlen mód, kivétel vagy nyitott érzékelő kihagyása sem némíthatja el őket.",
            "bullet2": "A Mindig bekapcsolvát használja gáz-, víz- vagy szabotázsérzékelőkhöz, amelyeknek meg kell szólaltatniuk a szirénát. Enélkül ezek az érzékelők hatástalanított riasztónál csak az Érzékelőjelzésüket küldik.",
            "bullet3": "Második érzékelőt igényel: egyetlen kiváltás nem vált ki riasztást. Ugyanazon zóna egy másik érzékelőjének is ki kell váltania az ablakon belül (10–600 másodperc). A meg nem erősített kiváltást csak az előzményekben rögzíti.",
            "bullet4": "A megerősítéshez legalább két érzékelő kell, és nem kombinálható a Mindig bekapcsolvával. Az az érzékelő, amely megerősítés nélküli zónában is szerepel, a saját magán továbbra is kivált.",
            "warning": "A Mindig bekapcsolva zóna éjjel-nappal megszólal, akkor is, ha otthon van, és a riasztó hatástalanított. A megerősítéses zónában egyetlen ajtóérintkező soha nem vált ki riasztást önmagában."
          },
          "examples": {
            "title": "Gyakorlati elrendezések és szélső esetek",
            "bullet1": "Bejárat: a normál érkezéshez használt ajtók, gyakran belépési késleltetéssel.",
            "bullet2": "Kerület: ablakok és külső nyílások, amelyek azonnal kiválthatnak.",
            "bullet3": "Beltér: mozgásérzékelők, amelyek általában aktívak Távol módban, és inaktívak Otthon módban.",
            "bullet4": "Hozzá nem rendelt: átmeneti gyűjtőhely, amelyet minden módban át kell tekinteni.",
            "body": "Sok, azonos szabályzatú helyiség helyett inkább kevés, viselkedésközpontú zónát használjon.",
            "example": "Ha egy ablaknak a Kerület többi részétől eltérő viselkedés kell, használjon módérzékelő-kizárást, vagy külön zónát, csak ha a különbség szándékos és karbantartott."
          }
        },
        "intro": "Szervezze a kezelt érzékelőket elnevezett védelmi csoportokba, és ismerje meg, hogyan hatnak a zónamódosítások az élesített módokra.",
        "safetyNote": "A zónák a riasztási döntéseket rendezik; nem helyettesítik az érzékelők engedélyezését, a módkizárásokat vagy a módonkénti időzítést.",
        "modeReviewWarning": "Fontos: bármilyen zónatagság-, átnevezési vagy törlési módosítás után tekintse át az összes engedélyezett módot. Az új vagy hozzá nem rendelt zóna szabályzata alapértelmezés szerint aktív lehet, és a törölt zónák időzítési hivatkozásai a mentett módadatokban maradhatnak, amíg a módot nem frissítik."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Infó",
          "warning": "Figyelmeztetés",
          "critical": "Kritikus",
          "emergency": "Vészhelyzet"
        },
        "snapshot": {
          "total": "Szabályok",
          "enabled": "Engedélyezett szabályok",
          "recent": "Legutóbbi jelzések",
          "disabled": "Letiltott szabályok",
          "scheduled": "Ütemezett szabályok",
          "severity": "Alapértelmezett súlyosság"
        },
        "related": {
          "rules": "Szabályok megnyitása",
          "zones": "Zónák megnyitása",
          "sensors": "Érzékelők megnyitása",
          "recent": "Legutóbbi jelzések megnyitása",
          "notifications": "Értesítések megnyitása",
          "messageEditor": "Üzenetszerkesztő megnyitása",
          "history": "Értesítési előzmények megnyitása",
          "settings": "Érzékelőjelzés-beállítások megnyitása"
        },
        "sections": {
          "tutorials": {
            "title": "12. Útmutatók",
            "bullet1": "Győződjön meg róla, hogy a Teszt megjelenik az Értesítési előzményekben.",
            "bullet3": "Ismételje meg a várakozási időn belül, és ellenőrizze, hogy második jelzés nem érkezik.",
            "bullet4": "Rövid ideiglenes ütemezési ablakkal ellenőrizze az ablakon belüli és kívüli viselkedést.",
            "bullet2": "Győződjön meg róla, hogy a valódi aktiválás az Értesítési előzményekben és a Legutóbbi jelzésekben is megjelenik.",
            "example": "Postaláda-érintkezőhöz válassza az érintkezőforrást, az Infó súlyosságot, a Mindig lehetőséget, egy személyes eszközt, és kapcsolja ki az értesítés törlését.",
            "body": "Kezdjen egyetlen alacsony kockázatú forrással és egy ismert eszközzel. Mentsen egy Mindig aktív Infó szabályt rövid várakozási idővel, használja a Tesztet, majd hatástalanított riasztónál hajtson végre egy valódi aktiválást."
          },
          "edgeCases": {
            "title": "14. Szélső esetek",
            "bullet1": "A letiltott vagy nem elérhető források nem állítanak elő jelzést, és nem változtatják a riasztási állapotot.",
            "bullet2": "A zónatagság módosításai futásidőben lépnek életbe; az üres vagy törölt zónák nem tudnak kiváltani.",
            "bullet3": "A törölt cél vagy üres csoport mellett nem maradhat engedélyezett célállomás, ezért küldést nem állít.",
            "warning": "Az élesített riasztó ugyanazt a forrást a normál módszabályzata szerint önállóan is feldolgozhatja.",
            "bullet4": "Az értesítési hiba soha nem változtatja a riasztási állapotot, és a többi feloldott eszközt továbbra is sorban megkísérli.",
            "bullet5": "A szabályokat, beállításokat, Legutóbbi jelzéseket és várakozási idő időbélyegeket az Érzékelőjelzések tárolója őrzi; a megőrzési tisztítás továbbra is érvényes.",
            "body": "A kezelt eseményeket tevékenységként értékeli ki; a kifejezett inaktív eseményeket és inaktív állapotokat figyelmen kívül hagyja. A Home Assistant binary sensorok csak az inaktív értékről a beállított aktív értékre történő valódi átmenetkor váltanak ki, aktív állapot alatt folyamatosan nem."
          },
          "events": {
            "title": "11. Home Assistant események",
            "warning": "Kerülje az olyan automatizálási hurkokat, amelyek ugyanazt a forrást ismételten módosítják. Adjon hozzá feltételeket és megfelelő várakozási időt.",
            "bullet2": "Haladó Home Assistant automatizálásokhoz készült. Ha magából a RUBISE-ból szeretne műveleteket futtatni, kösse a szabályt Riasztási reakcióhoz; az Érzékelőjelzések semmilyen más műveletet nem futtatnak.",
            "bullet1": "Az esemény megtisztított szabály-, forrás-, érzékelő-, zóna-, súlyossági, ütemezési és célmetaadatokat tartalmaz, ha rendelkezésre állnak.",
            "body": "Ha a globális eseménypublikálás és a szabály eseményopciója engedélyezett, a RUBISE a jogosult jelzés rögzítése után kiváltja a rubise_home_alarm_sensor_alert eseményt."
          },
          "uses": {
            "title": "13. Gyakori felhasználások",
            "bullet4": "Kapu: érintkező, Mindig, 30 másodperces várakozási idő.",
            "bullet3": "Gyógyszeres szekrény: érintkező, Mindig, gondozó eszköze, Figyelmeztetés.",
            "bullet1": "Hátsó fészer: mozgás, Mindig, tulajdonos eszköze, Figyelmeztetés, 5 perces várakozási idő.",
            "bullet2": "Különálló garázs: zóna, 22:00-07:00, biztonsági csoport, Figyelmeztetés, 2 perces várakozási idő.",
            "bullet5": "Fagyasztóajtó: sablon binary sensor, amely csak a kívánt nyitási időtartam után aktiválódik.",
            "body": "Olyan súlyosságot és várakozási időt válasszon, amely az ismétlődő tevékenység költségéhez igazodik, nem a helyiségnév fontosságához."
          },
          "recent": {
            "title": "9. Legutóbbi jelzések",
            "bullet1": "Nem Riasztási előzmények, nem Értesítési előzmények és nem tartós auditálási tár.",
            "bullet2": "A megőrzési napokat és a legnagyobb bejegyzésszámot a Beállítások szabályozzák, és automatikusan tisztítja őket.",
            "bullet3": "A Legutóbbi jelzések törlése csak ezt a csatornát távolítja el, a szabályokat, érzékelőket, várakozási idő időbélyegeket, Riasztási előzményeket és Értesítési előzményeket nem.",
            "body": "A Legutóbbi jelzések az Érzékelőjelzések valódi kiváltásainak rövid futásidejű csatornája, amelyek átmentek a forrásillesztésen, az ütemezésen, a várakozási időn és a célfeloldáson. Megjelenítheti a szabályt, forrást, zónát, súlyosságot, célállomás-összefoglalót és az időt."
          },
          "testing": {
            "title": "15. Biztonságos tesztelés",
            "bullet1": "Egy tesztelő eszközt és Infó vagy Figyelmeztetés súlyosságot használjon.",
            "bullet4": "Az átnyúló ütemezést a kezdete, éjfél és vége környékén tesztelje.",
            "bullet3": "Ismételje meg a várakozási időn belül és túl, hogy ellenőrizze az elnyomás határait.",
            "bullet2": "Hatástalanítva aktiválja a forrást, és győződjön meg róla, hogy a fő riasztó Hatástalanítva marad.",
            "bullet5": "Élesített kölcsönhatást csak a szirénák, eszkalációk, reakciók és egy megbízható hatástalanítási mód áttekintése után tesztelje.",
            "warning": "A Kritikus, Vészhelyzet vagy élesített riasztási viselkedés tesztelése előtt figyelmeztesse azokat, akik biztonsági értesítéseket kaphatnak.",
            "body": "Előbb az irányítást tesztelje, majd a valódi aktiválást, a várakozási időt, az ütemezést, és végül a riasztással való kölcsönhatást ellenőrzött környezetben."
          },
          "creating": {
            "title": "4. Szabály létrehozása",
            "bullet2": "Válasszon Infó, Figyelmeztetés, Kritikus vagy Vészhelyzet súlyosságot.",
            "bullet1": "Válasszon egy vagy több engedélyezett értesítési eszközt vagy csoportot.",
            "bullet3": "Válasszon Mindig, Ütemezett vagy Letiltott lehetőséget, és állítson be várakozási időt.",
            "bullet4": "Az opcionális vezérlők közé tartozik egy Home Assistant esemény és a csak jelzős elhelyezés, ha a forrástípus támogatja.",
            "bullet5": "Mentse, majd a Teszt használatával ellenőrizze az irányítást és az üzenet megjelenítését az érzékelőállapot-változás szimulálása nélkül.",
            "example": "Az olyan egyértelmű név, mint a Hátsó fészer tevékenység, könnyebben diagnosztizálható, mint egy eszközmodell vagy belső entitásazonosító.",
            "body": "Nyissa meg a Szabályokat, válassza a Jelzési szabály hozzáadását, adjon neki cél szerinti nevet, majd válassza a Kezelt érzékelő, Home Assistant binary sensor vagy Zóna lehetőséget, és jelölje ki a pontos forrásokat."
          },
          "troubleshooting": {
            "title": "16. Hibaelhárítás",
            "bullet4": "Rossz idő: ellenőrizze a Home Assistant időzónáját, a 12/24 órás beállítását és az átnyúló ablak kezdő napját.",
            "bullet5": "A zónaszabály leállt: ellenőrizze, hogy a zóna még létezik-e, és tartalmaz-e engedélyezett érzékelőket.",
            "bullet2": "Nincs Legutóbbi bejegyzés: az esemény az illesztésen, ütemezésen, várakozási időn vagy a célfeloldáson elbukott.",
            "bullet6": "Hiányzó HA-esemény: engedélyezze mind a globális Érzékelőjelzés-eseményeket, mind a szabály eseményopcióját.",
            "bullet1": "Van Legutóbbi bejegyzés, de nincs telefonos értesítés: vizsgálja meg az Értesítési előzményeket és az eszköz kézbesítési viselkedését.",
            "bullet3": "Túl sok jelzés: növelje a várakozási időt, szűkítse az ütemezést, vagy használjon időtartam-tudatos sablon binary sensort.",
            "body": "Ha a Teszt működik, de a valódi tevékenység nem, ebben a sorrendben ellenőrizze a globális engedélyezést, a szabályt, a forrásállapot-átmenetet, az ütemezést, a várakozási időt, a forrás engedélyezését, a jelenlegi zónatagságot és a cél elérhetőségét."
          },
          "alertOnly": {
            "title": "8. Csak jelzős érzékelők",
            "bullet3": "Az érzékelő áthelyezése megváltoztatja a normál mód- és zónaviselkedését.",
            "bullet1": "A csak jelzős érzékelőszervezési döntés, nem értesítési kapcsoló.",
            "warning": "A csak jelzős áthelyezés megerősítése előtt tekintse át a Módokat és a zónatagságot.",
            "bullet2": "Nem vonatkozik a Home Assistant binary sensor szabályokra, és közvetlenül a zónaszabályokra sem.",
            "body": "A támogatott kezelt érzékelő szabályok az érzékelőket a dedikált csak jelzős területre áthelyezhetik. Az érzékelő az Érzékelőjelzésekhez engedélyezett marad, de ezen a zónahozzárendelésen keresztül nem váltja ki a fő riasztót."
          },
          "targets": {
            "title": "5. Célok és súlyosság",
            "bullet1": "Az Infó rutintevékenységre alkalmas.",
            "bullet2": "A Figyelmeztetés figyelmet igénylő tevékenységre való.",
            "bullet3": "A Kritikus és a Vészhelyzet erősebb eszközviselkedést választhat, ezért tudatosan használja őket.",
            "bullet4": "Az Értesítési előzmények a tényleges eszközönkénti kézbesítési kísérleteket rögzítik; a Legutóbbi jelzések csak az Érzékelőjelzések kiváltási csatornája.",
            "warning": "A rutinszerű mozgás Kritikus vagy Vészhelyzet súlyosságon az adott eszközön beállított hang- vagy hangerő-felülbírálási viselkedést válthat ki.",
            "body": "A szabály a kiválasztott csoportokat és eszközöket a jelenleg engedélyezett értesítési eszközökre oldja fel. A csoportok a jelenlegi tagságukat használják. Ha nem oldódik fel engedélyezett célállomás, a RUBISE nem küld, és nem hoz létre sikeres Legutóbbi jelzések bejegyzést."
          },
          "overview": {
            "title": "1. Mit csinálnak az Érzékelőjelzések",
            "bullet1": "Nem élesítik és nem hatástalanítják a riasztót.",
            "bullet2": "Nem lépnek Belépési késleltetés vagy Riasztás állapotba.",
            "bullet3": "Nem aktiválnak szirénákat, riasztási reakciókat vagy Recepteket.",
            "bullet4": "Az értesítési eszközök kézbesítési beállításai és az Üzenetszerkesztő viselkedése továbbra is érvényes.",
            "body2": "Valódi küldési kísérlet után a RUBISE megtisztított Legutóbbi jelzések bejegyzést tárol, és opcionális Home Assistant eseményt indíthat.",
            "example": "Használja az Érzékelőjelzéseket egy fészerhez, kapuhoz, postaládához, szekrényhez, fagyasztóajtóhoz, műhelyhez, raktárhoz vagy más olyan tevékenységhez, amiről érdemes tudni, anélkül hogy behatolásként kezelné.",
            "body": "Az Érzékelőjelzések értesítik, ha kiválasztott bináris tevékenységforrások aktívvá válnak, még akkor is, ha a RUBISE Home Alarm hatástalanított. Az egyező szabály küldés előtt ellenőrzi az ütemezését, a forrásonkénti várakozási időt és az engedélyezett értesítési célokat."
          },
          "sources": {
            "title": "3. Források és szabálytípusok",
            "bullet2": "A zónaszabályok zónaazonosítókat tárolnak, és a jelenlegi tagságot futásidőben oldják fel.",
            "bullet3": "Egy érzékelő kiválasztott zónába vagy zónából való áthelyezése megváltoztatja, mit figyel a zónaszabálya.",
            "bullet4": "Az üres, törölt vagy érvénytelen zóna nem tud jelzést előállítani, és konfigurációs áttekintést igényel.",
            "bullet1": "A numerikus entitásokat nem figyeli közvetlenül; előbb hozzon létre Home Assistant threshold vagy sablon binary sensort.",
            "example": "A fagyasztó hőmérséklete egy határérték felett: numerikus érzékelő -> Home Assistant threshold binary sensor -> Érzékelőjelzés-szabály.",
            "body": "A Kezelt érzékelő szabályok a RUBISE által kezelt forrásokat figyelik, beleértve a támogatott RF Bridge, MQTT, ESPHome, Home Assistant és egyéni érzékelőket. A Home Assistant binary sensor szabályok a kiválasztott binary_sensor entitásokat figyelik. A Zóna szabályok a kiválasztott RUBISE-zónák jelenlegi tagjait figyelik."
          },
          "settings": {
            "title": "10. Érzékelőjelzés-beállítások",
            "bullet2": "Az alapértelmezések az új vagy hiányos szabályértékeket töltik ki; a fő riasztási módokat nem változtatják.",
            "bullet3": "Ezek a beállítások nem változtatják a belépési késleltetést, a kiváltási emlékeztetőket, a szirénákat és a riasztási értesítési szabályokat.",
            "bullet1": "A szabályspecifikus célok, súlyosság, várakozási idő, ütemezés és eseménybeállítások elsőbbséget élveznek, ahol tárolva vannak.",
            "body": "A Beállítások az Érzékelőjelzések alapértelmezéseit és a futásidejű csatorna korlátait tartalmazzák: alapértelmezett csoport, súlyosság, várakozási idő, automatikus Home Assistant idő, Home Assistant eseményszabályzat, valamint a Legutóbbi jelzések megőrzése és legnagyobb bejegyzésszáma."
          },
          "schedules": {
            "title": "6. Ütemezések és időablakok",
            "example": "Különálló garázs: hétköznap 22:00-06:00 és hétvégén 23:00-08:00.",
            "bullet1": "Több ablak is lefedheti a különböző hétköznapi és hétvégi időszakokat.",
            "bullet3": "A nyári időszámítás-váltásokat a Home Assistant által adott időzónaadatok követik.",
            "bullet2": "A Home Assistant jelenlegi időzónáját automatikusan használja; az érvénytelen platformidőzóna futásidőben biztonságosan UTC-re esik vissza.",
            "body2": "Az olyan átnyúló ablak, mint a hétfő 22:00-tól 06:00-ig, hétfő este kezdődik, és kedd reggelig tart. A kiválasztott nap a kezdő nap.",
            "body": "A Mindig bármikor engedélyezi a tevékenységet. Az Ütemezett csak a mentett ablakok egyikén belül engedélyezi. A Letiltott megtartja a szabályt, de soha nem engedi kiváltani."
          },
          "limits": {
            "title": "17. Korlátok és Home Assistant automatizálások",
            "bullet2": "Tetszőleges szolgáltatásokhoz, szkriptekhez, újrapróbálkozásokhoz, elágazáshoz vagy eszközvezérléshez használjon Home Assistant automatizálásokat.",
            "bullet3": "A behatolási állapothoz, belépési késleltetéshez, szirénákhoz, reakciókhoz, emlékeztetőkhöz és eszkalációhoz a fő riasztót használja.",
            "bullet1": "Numerikus értékekhez, időtartamokhoz vagy összetett feltételekhez használjon Home Assistant threshold vagy sablon binary sensort.",
            "bullet4": "Az Érzékelőjelzéseket tartsa tömör tevékenységfigyelemre, kiszámítható ütemezésekkel, várakozási időkkel, célokkal és súlyossággal.",
            "body": "Az Érzékelőjelzések szándékosan bináris tevékenységet figyelnek, és csak értesítési irányítást nyújtanak. Nem általános automatizálási motorok."
          },
          "cooldown": {
            "title": "7. Várakozási idő és ismétlődő tevékenység",
            "bullet4": "A Legutóbbi jelzések törlése nem állítja vissza a szabályok várakozási idő időbélyegeit.",
            "bullet1": "A várakozási időn belüli tevékenységet elveti, és nem sorba állítja későbbi kézbesítésre.",
            "bullet2": "Az aktiválás jogosult, ha az eltelt idő egyenlő a várakozási idővel vagy meghaladja azt.",
            "bullet3": "A várakozási idő időbélyegei a célállomások feloldása és az értesítési kísérletek befejeződése után frissülnek.",
            "example": "60 másodperces várakozási időnél a 12:00:20-kor történő tevékenységet elnyomja egy 12:00:00-kor küldött jelzés után; a 12:01:00-kor történő tevékenység jogosult lehet.",
            "body": "A várakozási időt szabályonként és kiváltó forrásonként ellenőrzi. Zónaszabályban az egyik érzékelő várakozási ideje automatikusan nem fojtja el ugyanazon zóna másik érzékelőjét."
          },
          "comparison": {
            "title": "2. Érzékelőjelzések a fő riasztóval szemben",
            "bullet1": "Ugyanaz a fizikai érzékelő mindkét rendszerben részt vehet.",
            "bullet2": "Az Érzékelőjelzés soha nem fojtja el a normál riasztáskiváltást, ha az érzékelő jogosult az élesített módban.",
            "bullet3": "Az érzékelő minden módhoz adása behatolásérzékeléssé teszi; a jelzési szabály hozzáadása csak a jogosult tevékenységet jelenti.",
            "warning": "Ha olyan érzékelőt tesztel, amely aktív riasztózónához is tartozik, számítson mindkét eredményre, és készüljön fel szirénákra, eszkalációkra és riasztási értesítésekre.",
            "body": "A fő riasztó az aktív zónákat a jelenlegi élesített mód szerint védi, és Belépési késleltetés vagy Riasztás állapotba léphet. Az Érzékelőjelzések független, csak értesítést adó szabályok saját forrásokkal, ütemezéssel, célokkal, súlyossággal és várakozási idővel."
          }
        },
        "title": "Érzékelőjelzések súgója",
        "openAria": "Érzékelőjelzések súgójának megnyitása",
        "intro": "Ismerje meg, hogyan működik a csak értesítést adó érzékelő- és zónafigyelés a fő riasztási állapot módosítása nélkül.",
        "safetyNote": "Az Érzékelőjelzések hatástalanított riasztónál is értesíthetnek, de soha nem élesítenek, nem hatástalanítanak, nem indítanak Belépési késleltetést, nem kapcsolnak be szirénát, és nem futtatnak riasztási reakciókat."
      },
      "sosDuress": {
        "title": "SOS / Kényszer súgó",
        "intro": "Ismerje meg a vészhelyzeti profilokat, PIN-eket, incidenseket, értesítéseket, az Okos riasztókártya vezérlőit, a hardverforrásokat és a biztonságos tesztelést.",
        "openAria": "SOS és Kényszer súgó megnyitása",
        "safetyNote": "Az SOS és a Kényszer megbízható embereket értesíthet, tartós vészhelyzeti incidenseket hozhat létre, vagy kiválthatja a normál riasztót. Mielőtt bárki számít rá, tekintse át minden viselkedést és kézbesítési célt.",
        "snapshot": {
          "enabled": "Vészhelyzeti munkafolyamat",
          "incident": "Jelenlegi incidens",
          "targets": "Közvetlen útvonalak",
          "sources": "Engedélyezett források",
          "repeat": "Ismétlési szabályzat",
          "escalation": "Eszkaláció"
        },
        "related": {
          "devices": "Értesítési eszközök megnyitása",
          "messageEditor": "Üzenetszerkesztő megnyitása",
          "history": "Értesítési előzmények megnyitása",
          "alarmCard": "Riasztókártya-beállítások megnyitása",
          "esphome": "ESPHome-kezelő megnyitása",
          "users": "Felhasználók és hitelesítők megnyitása",
          "system": "Rendszerbeállítások megnyitása",
          "alarmHistory": "Riasztási előzmények megnyitása"
        },
        "sections": {
          "overview": {
            "title": "1. Mi az SOS / Kényszer",
            "body": "Az SOS / Kényszer a RUBISE csak vészhelyzeti munkafolyamata. Külön, tartós incidenst hoz létre vészhelyzeti profillal, viselkedéssel, forrással, értesítési útvonallal és incidens-életciklussal.",
            "body2": "Függetlenül maradhat a normál riasztótól, vagy tudatosan beléphet a normál Riasztás útvonalra. A kiválasztott viselkedés dönti el, melyik hatás következik be.",
            "bullet1": "A Kényszer titkos, kényszerített hatástalanítási helyzetekre való.",
            "bullet2": "Az SOS kifejezett pánik- vagy azonnali segítség helyzetekre való.",
            "bullet3": "Az aktív incidens akkor is külön áttekinthető marad, ha a normál riasztó nyugodtnak tűnik, vagy később állapotot vált.",
            "example": "Egy dedikált pánikgomb látható SOS-incidenst hozhat létre, míg a Kényszer PIN titkos incidenst hozhat létre egy látszólag normál hatástalanítás közben."
          },
          "separation": {
            "title": "2. Miért különálló a riasztótól",
            "body": "A normál riasztási állapot arra felel, hogy az ingatlan Hatástalanítva, Élesítés folyamatban, Függőben, Élesítve vagy Riasztás állapotban van-e. A vészhelyzeti incidens arra felel, hogy valaki SOS-t vagy Kényszert jelentett-e, és hogy a segítők tudomásul vették vagy lezárták-e.",
            "bullet1": "A Csak esemény értesíthet és naplózhat a riasztási állapot módosítása nélkül.",
            "bullet2": "A Néma kényszer alkalmazhatja a titkos hatását, miközben az incidens aktív marad.",
            "bullet3": "A Riasztás kiváltása tudatosan vészhelyzeti incidenst és normál riasztáskiváltást is létrehoz.",
            "warning": "Ne tekintse a nyugodt vagy Hatástalanítva riasztófelületet annak bizonyítékának, hogy nincs Kényszer incidens."
          },
          "comparison": {
            "title": "3. Kényszer és SOS összehasonlítása",
            "body": "A profil az aktiválás jelentését fejezi ki. A Kényszer a diszkréciót, az SOS a látható vészhelyzeti reagálást helyezi előtérbe. Bármelyik profil párosítható kompatibilis viselkedéssel, de a párosításnak meg kell felelnie a valós felhasználási esetnek.",
            "bullet1": "Kényszer profil: kényszerített interakció, titkos jelentés, megbízható címzettek, alapértelmezetten diszkrét felület.",
            "bullet2": "SOS profil: kifejezett pánik, látható incidens, vészhelyzeti értesítések, opcionális riasztáskiváltás.",
            "bullet3": "A két profilhoz használjon különböző PIN-eket és egyértelműen felcímkézett hardverforrásokat.",
            "warning": "Ne állítson be olyan titkos Kényszer munkafolyamatot, amely látható jelzéseket sugároz, és ezzel valakit nagyobb veszélybe sodorhat."
          },
          "behaviors": {
            "title": "4. Viselkedésmódok",
            "body": "Minden aktiválás a négy, háttérrendszer által birtokolt viselkedésmód egyikét használja.",
            "bullet1": "Néma kényszer: titkos incidenst hoz létre, megbízható értesítéseket küld, és alkalmazza a beállított nyugodtnak tűnő hatást.",
            "bullet2": "Hangos pánik: látható vészhelyzeti incidenst hoz létre, és párosítható szirénákkal vagy vészhelyzeti műveletekkel.",
            "bullet3": "Csak esemény: incidenst hoz létre és értesít a normál riasztási állapot módosítása nélkül.",
            "bullet4": "Riasztás kiváltása: incidenst hoz létre, és belép a normál riasztáskiváltási csatornába, beleértve annak reakcióit és riasztási értesítéseit.",
            "warning": "A Riasztás kiváltása egyszerre eredményezhet SOS / Kényszer értesítéseket és szokásos Riasztás kiváltva értesítéseket. Tesztelje mindkét útvonalat."
          },
          "pins": {
            "title": "5. PIN-ek, alapértelmezések és zárolás",
            "body": "A Kényszer aktiválás, az SOS aktiválás és az incidensvezérlés külön PIN-beállításokat használ. A nyers PIN-értékeket ez az útmutató soha nem jeleníti meg, a konfigurációs API-k nem adják vissza, és az értesítések és események sem tartalmazzák.",
            "bullet1": "A gyárilag szállított Kényszer PIN 000000. Éles használat előtt módosítsa; a Kényszer PIN támogatása az alapértelmezett konfigurációban engedélyezve indul.",
            "bullet2": "A gyárilag szállított SOS PIN 111111. Az SOS PIN támogatása letiltva indul.",
            "bullet3": "A gyárilag szállított incidensvezérlő PIN 222222. Az incidensvezérlés letiltva indul, és nem tudja aktiválni az SOS-t.",
            "bullet4": "Az alapértelmezett vészhelyzeti PIN-ek megtartásához kifejezett tesztelési tudomásulvétel szükséges.",
            "bullet5": "A vészhelyzeti aktiválás a szabályzat szerint engedélyezhető a normál PIN-zárolás alatt is. Az incidensvezérlés zárolás alatti hozzáférése külön beállítás, és alapértelmezés szerint ki van kapcsolva.",
            "bullet6": "A konfigurációs módosításokra és a rendszergazda által védett lezárásra továbbra is a Konfigurációzár és a háttérrendszer engedélyezése vonatkozik.",
            "warning": "Soha ne használja újra a normál felhasználói PIN-t, Kényszer PIN-t, SOS PIN-t vagy incidensvezérlő PIN-t."
          },
          "lifecycle": {
            "title": "6. Incidens életciklusa",
            "body": "Az incidens az Aktív, Tudomásul véve és Lezárva állapotokon halad át. Ezek az állapotok függetlenek a normál riasztási állapottól.",
            "bullet1": "Aktív: a vészhelyzet megoldatlan, és az ismétlés vagy az eszkaláció folytatódhat.",
            "bullet2": "Tudomásul véve: egy jogosult személy rögzíti, hogy az incidenst látta; az incidens nincs megoldva.",
            "bullet3": "Lezárva: az incidens megoldódott, az ismétlő értesítések leállnak, és a megoldót biztonságosan rögzíti.",
            "bullet4": "Az aktív incidens közbeni ismételt aktiválás az aktív incidenst frissíti, ahelyett hogy független normál riasztási állapotot hozna létre.",
            "bullet5": "A legutóbbi incidensek listája áttekintő felület; a tartós bizonyítékok felülete az audit és a riasztási előzmények.",
            "warning": "A Tudomásul véve nem jelent biztonságot, és automatikusan nem jelenti a Lezárva állapotot."
          },
          "notifications": {
            "title": "7. Értesítések, ismétlések és eszkaláció",
            "body": "Az SOS / Kényszer a normál értesítési motort használja, beleértve az eszközönkénti nyelvet, a súlyossági viselkedést, a kézbesítési viselkedést, a közvetlen eszközöket, csoportokat, az Üzenetszerkesztő sablonjait és az Értesítési előzményeket.",
            "bullet1": "Az ismétlés letiltható, folytatódhat a tudomásulvételig, vagy a lezárásig.",
            "bullet2": "Az alapértelmezett ismétlési időköz öt perc; a futásidejű ellenőrzés legalább 30 másodpercet kényszerít ki.",
            "bullet3": "A tudomásulvétel leállítja az emlékeztetőket, ha ez a szabályzat engedélyezett. A lezárás mindig leállítja az aktív incidens ismétléseit.",
            "bullet4": "Az eszkaláció opcionális és alapértelmezés szerint le van tiltva. Csak addig fut, amíg az incidens a beállított késleltetés után is megoldatlan marad.",
            "bullet5": "A tudomásulvétel csak akkor állítja le az eszkalációt, ha az eszkalációs szabályzat ezt kifejezetten előírja; a lezárás leállítja.",
            "bullet6": "Az Értesítési előzmények az eszközönkénti kísérleteket Elfogadva, Sikertelen, Kihagyva, Függőben vagy Megszakadt állapotban rögzítik, anélkül, hogy emberi átvételt állítanának.",
            "warning": "Csak megbízható címzetteket válasszon. A vészhelyzeti üzenetek felfedhetik, hogy incidens vagy titkos Kényszer esemény történt."
          },
          "incidentControl": {
            "title": "8. Tudomásulvétel és lezárás",
            "body": "A panel és az Okos riasztókártya vezérlői háttérrendszeri engedélyezési jelzőket használnak. A szabályzattól függően a művelet lehet közvetlenül elérhető, megkövetelhet incidensvezérlő PIN-t vagy rendszergazdai PIN-t.",
            "bullet1": "A Tudomásulvétel rögzíti, hogy valaki látta az incidenst, és beállítástól függően leállíthatja az emlékeztetőket.",
            "bullet2": "A Lezárás megoldja az incidenst, leállítja az ismétlő értesítéseket, és rögzíti, ki oldotta meg.",
            "bullet3": "A lezáráshoz rendszergazda szükséges beállítás alapértelmezés szerint engedélyezett.",
            "bullet4": "Az opcionális incidensvezérlő PIN beállítható tudomásulvételhez, lezáráshoz vagy tudomásulvételhez, majd lezáráshoz.",
            "bullet5": "Az incidensvezérlő PIN megadása csak aktív SOS / Kényszer incidens alatt működik, és maga nem vált ki SOS-t.",
            "warning": "Ne zárjon le incidenst pusztán az értesítések elnémítására. Előbb győződjön meg róla, hogy a vészhelyzet megoldódott."
          },
          "sources": {
            "title": "9. Vészhelyzeti források",
            "body": "A dedikált forrásrekordok kezelt érzékelőt vagy hardverjelet azonosíthatnak Kényszerként vagy SOS-ként, és kiválaszthatják a viselkedését. A forrásokat támogatott RF Bridge, MQTT, Home Assistant, ESPHome vagy kezelt érzékelő útvonalak táplálhatják.",
            "bullet1": "A Csak vészhelyzeti kizárja a forrást a normál riasztási részvételből.",
            "bullet2": "A Riasztóérzékelő is lehetővé teszi, hogy a forrás a vészhelyzeti aktiváláson kívül a normál módértékelésre is jogosult maradjon.",
            "bullet3": "A letiltott, hiányzó, ismeretlen vagy érvénytelen források nem kapnak vészhelyzeti jogosultságot.",
            "bullet4": "A megtartott (retained) MQTT-leolvasást vagy ismeretlen hitelesítőt a saját biztonsági útvonala elutasítja, és nem válik vészhelyzeti PIN-kísérletté.",
            "warning": "Dedikált pánik- vagy titkos bemenetekhez használja a Csak vészhelyzeti lehetőséget, kivéve ha tudatosan normál behatolási viselkedés kell."
          },
          "smartCard": {
            "title": "10. Okos riasztókártya beállítása",
            "body": "A Riasztókártya beállításai szabályozzák az incidensek láthatóságát, az opcionális műveleteket, a látható SOS nyomva tartás gombot és a rejtett gesztusokat. Ezek megjelenítési és bemeneti vezérlők; a háttérrendszer továbbra is minden kérést ellenőriz.",
            "bullet1": "A látható SOS-incidensek alapértelmezés szerint be vannak kapcsolva; a diszkrét Kényszer incidensek alapértelmezés szerint rejtettek.",
            "bullet2": "A Tudomásulvétel és Lezárás vezérlők alapértelmezés szerint be vannak kapcsolva, de csak akkor jelennek meg, ha az incidens és a háttérrendszeri szabályzat engedi.",
            "bullet3": "A látható SOS gomb alapértelmezés szerint ki van kapcsolva. Engedélyezve megerősített nyomva tartást használ, alapértelmezetten három másodperccel.",
            "bullet4": "A rejtett vészhelyzeti műveletek alapértelmezés szerint ki vannak kapcsolva, és használhatják a bal felső, jobb felső, bal alsó vagy jobb alsó sarok nyomva tartását, a Hatástalanítás nyomva tartását, vagy egy kiválasztott PIN-gomb nyomva tartását.",
            "bullet5": "A rejtett nyomva tartások alapértelmezetten három másodpercesek, és megkövetelhetnek megerősítő lépést.",
            "bullet6": "A PIN-védett műveletet kínáló vezérlőkre későbbi használatkor is a jelenlegi incidensállapot és az engedélyezés vonatkozik.",
            "warning": "A rejtett gesztusok nem a homály általi biztonságot jelentik. Minden telefon- és táblagép-elrendezésen tesztelje a véletlen aktiválás kockázatát."
          },
          "hardware": {
            "title": "11. ESPHome és hardverpanelek",
            "body": "A kezelt ESPHome-panelek és más beállított integrációk a RUBISE normál vészhelyzeti csatornáján SOS / Kényszer szándékot küldhetnek. A panel szándékot ad; az azonosságot, engedélyezést, viselkedést, incidenslétrehozást és az értesítési irányítást a RUBISE birtokolja.",
            "bullet1": "Ne tegyen valódi PIN-eket, címkéket vagy hitelesítő titkokat a generált YAML-ba, MQTT-topicokba, naplókba vagy gombcímkékbe.",
            "bullet2": "Az SOS, Kényszer, tudomásulvétel és lezárás műveletekhez használjon különálló vezérlőket és tudatos nyomva tartást.",
            "bullet3": "Mielőtt a hardverre támaszkodna, ellenőrizze az offline, újracsatlakozási, duplikált lenyomási és nem elérhető szolgáltatás viselkedést.",
            "bullet4": "A hardveres sikerjelzőnek a háttérrendszer eredményét kell tükröznie, nem csupán egy helyi gombnyomást.",
            "example": "A fali pánikgomb SOS szándékot küld. A RUBISE létrehozza az incidenst, és a kezelt panelútvonalon visszaadja az elfogadott vagy elutasított eredményt."
          },
          "events": {
            "title": "12. Home Assistant események",
            "body": "A haladó automatizálások a megtisztított életciklus-eseményekre figyelhetnek anélkül, hogy PIN-eket vagy hitelesítő titkokat kapnának.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Az automatizálások nem feltételezhetik, hogy egy eseményt ember tekintett át. Adjon hozzá kifejezett feltételeket, kerülje a hurkokat, és őrizze meg a különbséget a Tudomásul véve és a Lezárva között."
          },
          "uses": {
            "title": "13. Ajánlott felhasználások",
            "body": "A vészhelyzeti profilokat csak olyan helyzetekre használja, ahol tartós incidens és tudatos válaszút értékes.",
            "bullet1": "Titkos kényszerített hatástalanítás jelentése egyedi Kényszer PIN-nel és megbízható, privát címzettekkel.",
            "bullet2": "Tudatos pánikgomb, amely látható SOS-incidenst hoz létre.",
            "bullet3": "Orvosi vagy segítségkérő gomb Csak esemény használatával, ha a normál riasztáskiváltás nem helyénvaló.",
            "bullet4": "Vészhelyzeti bemenet, amely a Riasztás kiváltásán keresztül szándékosan kapcsol szirénákat és a normál riasztót.",
            "bullet5": "Kezelt fali panel kifejezett tudomásulvételi és lezárási vezérlőkkel jogosult segítők számára."
          },
          "unsafeUses": {
            "title": "14. Kerülendő nem biztonságos felhasználások",
            "body": "A vészhelyzeti viselkedést nem szabad rutinszerű, zajos vagy félreérthető vezérlőkhöz csatolni.",
            "bullet1": "Ellenőrzött teszteléstől eltekintve ne használjon könnyen kitalálható alapértelmezett PIN-t.",
            "bullet2": "Ne küldjön titkos Kényszer értesítéseket nem megbízható, megosztott vagy feltűnően látható eszközökre.",
            "bullet3": "Ne használjon hétköznapi mozgásérzékelőket pánikbemenetként erős szűrés és egyértelmű indok nélkül.",
            "bullet4": "Ne hagyja, hogy egyetlen véletlen érintés vészhelyzetet hozzon létre; használjon tudatos nyomva tartást vagy védett hardvert.",
            "bullet5": "Ne feltételezze, hogy a tudomásulvétel megszünteti a veszélyt, vagy hogy az értesítés elfogadása bizonyítja, hogy valaki látta.",
            "bullet6": "Ne hozzon létre olyan Home Assistant automatizálásokat, amelyek ellenőrzött biztonsági folyamat nélkül automatikusan lezárják az incidenseket."
          },
          "setup": {
            "title": "15. Teljes beállítási útmutató",
            "body": "A vészhelyzeti munkafolyamatot az értesítések kézbesítésétől kifelé építse fel, majd rétegenként tesztelje, miközben mindenki, akit érint, tudja, hogy teszt.",
            "bullet1": "Adja hozzá és tesztelje a megbízható Értesítési eszközöket, csoportokat, nyelvet és kézbesítési viselkedést.",
            "bullet2": "Engedélyezze az SOS / Kényszert, és válasszon külön alapértelmezett viselkedést a Kényszerhez és az SOS-hez.",
            "bullet3": "Módosítsa az összes használni kívánt vészhelyzeti PIN-t; a nem használt PIN-típusokat hagyja letiltva.",
            "bullet4": "Válassza ki az ismétlési és eszkalációs leállítási szabályzatokat, és ellenőrizze a céljaikat.",
            "bullet5": "Tudatosan állítsa be az incidensvezérlési és rendszergazdai lezárási szabályzatot.",
            "bullet6": "Adjon hozzá dedikált vészhelyzeti forrásokat, és döntse el a Csak vészhelyzeti és a Riasztóérzékelő is között.",
            "bullet7": "Szükség esetén állítsa be az Okos riasztókártya láthatóságát, vezérlőit, nyomva tartásait és rejtett gesztusait.",
            "bullet8": "Titkok beágyazása nélkül állítsa be és érvényesítse az ESPHome- vagy hardverszándékokat.",
            "bullet9": "Küldjön kézbesítési teszteket, majd hozzon létre, vegyen tudomásul és zárjon le egy megjelölt tesztincidenst.",
            "bullet10": "A munkafolyamat késznek nyilvánítása előtt tekintse át az Értesítési előzményeket, a Riasztási előzményeket és a Konfigurációs auditnaplót.",
            "warning": "A tesztek előtt értesítsen minden címzettet. A Hangos pánik és a Riasztás kiváltása valódi háztartási reakciókat aktiválhat."
          },
          "testing": {
            "title": "16. Biztonságos tesztelési útmutató",
            "body": "Kezdje az értesítésekkel és a Csak esemény móddal, mielőtt látható pánikot vagy normál riasztáskiváltást tesztelne.",
            "bullet1": "Győződjön meg róla, hogy a riasztó Hatástalanítva van, és megbízható rendszergazdai hitelesítő elérhető.",
            "bullet2": "Használja a panel kézbesítési tesztjét, és az Értesítési előzményekben ellenőrizze az összes szándékolt eszközt.",
            "bullet3": "Hozzon létre Csak esemény tesztet, ellenőrizze az Aktív állapotot, vegye tudomásul, ellenőrizze a Tudomásul véve állapotot, majd zárja le.",
            "bullet4": "Tesztelje a tudomásulvételig és a lezárásig ismétlést rövid, biztonságos időközzel, majd állítsa vissza a szándékolt időközt.",
            "bullet5": "Egyszerre egy hardver- vagy kártyaforrást tesztelje, és ellenőrizze a profilját, viselkedését, forráscímkéjét és az incidens láthatóságát.",
            "bullet6": "Csak ezután tesztelje a Néma kényszert, a Hangos pánikot vagy a Riasztás kiváltását ellenőrzött szirénákkal és reakciókkal.",
            "warning": "Soha ne végezzen előre be nem jelentett Kényszer vagy pánik tesztet. A vészhelyzeti címzettek úgy reagálhatnak, mintha az incidens valódi lenne."
          },
          "edgeCases": {
            "title": "17. Szélső esetek",
            "body": "A vészhelyzeti kezelés konzervatív marad, ha a konfiguráció, azonosság, állapot vagy kézbesítés hiányos.",
            "bullet1": "A tudomásulvétel leállíthatja az emlékeztetőket, de az incidenst megoldatlanul hagyja.",
            "bullet2": "Az eszkaláció a tudomásulvétel után is folytatódhat, hacsak nincs engedélyezve a leállítás tudomásulvételkor opció.",
            "bullet3": "Az értesítési szolgáltatás hibája nem törli és nem zárja le az incidenst.",
            "bullet4": "A Riasztás kiváltása egyszerre hozhat létre vészhelyzeti és normál Riasztás kiváltva értesítési folyamot.",
            "bullet5": "A diszkrét Kényszer incidenseket a kártya elrejti, hacsak kifejezetten nincs engedélyezve, de a háttérrendszerben aktívak maradnak.",
            "bullet6": "A letiltott incidensvezérlő PIN nem tud tudomásul venni vagy lezárni a normál billentyűzetről.",
            "bullet7": "Az incidensvezérlés hozzáférését a normál zárolás alatt megtagadja, hacsak külön nincs engedélyezve.",
            "bullet8": "A legutóbbi felületi bejegyzések törlése nem törli az audit- vagy riasztási előzmény-bizonyítékokat.",
            "bullet9": "A duplikált vagy ismételt aktiválás az aktív vészhelyzeti környezetet frissíti, nem hatalmaz fel független műveleteket.",
            "bullet10": "A Konfigurációzár védi a beállításmódosításokat, de nem helyettesíti a futásidejű vészhelyzeti engedélyezést."
          },
          "troubleshooting": {
            "title": "18. Hibaelhárítás",
            "body": "Kövesse nyomon a munkafolyamatot sorrendben: globális engedélyezés, forrás vagy PIN, kiválasztott viselkedés, aktív incidens, célfeloldás, eszközönkénti kézbesítés és incidensvezérlési engedélyezés.",
            "bullet1": "Nincs incidens: ellenőrizze, hogy az SOS / Kényszer, a PIN vagy forrás, és a profilja engedélyezett-e.",
            "bullet2": "Van incidens, de nincs telefonos üzenet: vizsgálja meg a beállított célokat, az Értesítési eszközöket és az Értesítési előzményeket.",
            "bullet3": "A Kényszer nem látható a kártyán: a diszkrét incidensek alapértelmezés szerint rejtettek; biztonságosan tekintse át a kártya megjelenítési beállítását.",
            "bullet4": "A Tudomásulvétel vagy Lezárás hiányzik: vizsgálja meg a kártya láthatóságát és a háttérrendszer can_acknowledge és can_clear szabályzatát.",
            "bullet5": "Rendszergazdai PIN-t kér: a lezárás alapértelmezés szerint rendszergazda által védett.",
            "bullet6": "Az ismétlés a tudomásulvétel után is folytatódik: az ismétlés beállítható a lezárásig, vagy a leállítás tudomásulvételkor ki lehet kapcsolva.",
            "bullet7": "Hiányzó eszkalációs esemény: ellenőrizze, hogy az eszkaláció engedélyezett, a késleltetés letelt, az incidens megoldatlan maradt, és az eseménykibocsátás engedélyezett.",
            "bullet8": "A hardveres lenyomást elutasította: vizsgálja meg a kezelt panel eredményét és a háttérrendszer naplóit; ne bízzon egyedül egy helyi LED-ben."
          },
          "security": {
            "title": "19. Biztonsági és adatvédelmi határok",
            "body": "A RUBISE a vészhelyzeti engedélyezést és az incidensállapotot a háttérrendszerben tartja. Ez az útmutató és az élő összefoglalója csak olvasható, és soha nem jelenít meg beállított PIN-eket, nyers címkéket, hitelesítő aliasokat, műveleti tokeneket vagy értesítési hitelesítő adatokat.",
            "bullet1": "A PIN-eket védett háttérrendszeri útvonalakon ellenőrzi, és nem adja vissza a panelnek.",
            "bullet2": "Az értesítések és események megtisztított környezetet tartalmaznak, nem nyers hitelesítő adatokat.",
            "bullet3": "Az incidens- és auditrekordok a biztonságos szereplőket és forrásokat azonosítják, ahol elérhetők, titkok felfedése nélkül.",
            "bullet4": "A vészhelyzeti beállításokat, az élő incidensrészleteket és a kézbesítési célokat csak jogosult konfigurációs felhasználók érhetik el.",
            "bullet5": "A háztartáson kívüli megosztás előtt tekintse át a biztonsági mentés, diagnosztika, MQTT, ESPHome és automatizálás kimeneteit.",
            "warning": "Az SOS / Kényszer helyi biztonsági segédeszköz, nem felügyelt segélyszolgálat. Erősítse meg, hogyan lehet elérni a valódi segítséget az Ön tartózkodási helyén."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Módok megnyitása",
          "sensors": "Érzékelők megnyitása",
          "alarmHistory": "Riasztási előzmények megnyitása",
          "alarmScheduler": "Riasztóütemező megnyitása",
          "alarmReactions": "Riasztási reakciók megnyitása",
          "actionSchedules": "Műveletütemezések megnyitása",
          "smartArm": "Okos élesítési eseményindítók megnyitása",
          "vacationSchedules": "Szabadságütemezések megnyitása",
          "notificationHistory": "Értesítési előzmények megnyitása",
          "phoneDeparture": "Telefon távozása beállítás megnyitása",
          "tags": "Címkék megnyitása"
        },
        "title": "Receptek súgója",
        "snapshot": {
          "current": "Jelenlegi nézet",
          "reactions": "Engedélyezett reakciók",
          "alarmSchedules": "Engedélyezett riasztási ütemezések",
          "smartArm": "Engedélyezett Okos élesítési szabályok",
          "actionSchedules": "Engedélyezett műveletütemezések",
          "vacationSchedules": "Engedélyezett szabadságütemezések"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Szélső esetek",
            "bullet3": "Az újraindítások nem játsszák újra a kimaradt időzítési visszahívásokat.",
            "bullet1": "A törölt vagy nem elérhető entitások blokkolják vagy meghiúsítják a műveletüket, ahelyett hogy találgatna.",
            "bullet2": "Az átfedő ütemezések mindketten végrehajtódhatnak, hacsak a módkorlátaik vagy időpontjaik meg nem akadályozzák.",
            "bullet5": "A duplikált visszahívások ahol lehet, védettek, de a független receptek függetlenek maradnak.",
            "body": "A futásidejű ellenőrzések szándékosan konzervatívak, ha a konfiguráció vagy a Home Assistant állapota váratlanul változik.",
            "bullet4": "A globális élesítési védelem minden élesítési kérést elutasít, hacsak a jelenlegi riasztási állapot nem Hatástalanítva."
          },
          "overview": {
            "title": "1. Mit csinálnak a Receptek",
            "bullet3": "A Riasztási reakciók műveleteket futtatnak, ha a kiválasztott riasztási életciklus-állapotok bekövetkeznek.",
            "bullet1": "A Riasztóütemező a beállított időpontban élesítési vagy opcionális hatástalanítási műveletet kér.",
            "bullet4": "A Művelet- és Szabadságütemezések regisztrált Home Assistant műveleteket vagy biztonságos kompatibilitási eseményeket futtatnak.",
            "bullet2": "Az Okos élesítési eseményindítók élesítést kérnek, miután egy érzékelő- vagy jelenléti szabály átmegy a biztosítékain.",
            "body": "A Receptek gyakori, riasztásközpontú vezénylést nyújtanak anélkül, hogy minden rutinhoz külön Home Assistant automatizálás kellene."
          },
          "alarmScheduler": {
            "title": "5. Riasztóütemező",
            "warning": "A Riasztóütemező bejegyzésének tesztelése élesítheti vagy hatástalaníthatja a valódi riasztót.",
            "bullet2": "Az ütemezett hatástalanítás tudatosan opt-in, mert csökkenti a biztonságot.",
            "bullet3": "A normál módelérhetőség, érzékelőellenőrzések, engedélyezés és a jelenlegi állapotvédelmek továbbra is érvényesek.",
            "bullet1": "Minden bejegyzést a név, engedélyezett állapot, művelet, idő, hétköznapok, PIN-szabályzat, várakozási idő és az opcionális sikerműveletek határoznak meg.",
            "body": "A Riasztóütemező a normál riasztási csatornán Élesítés otthon, távol, éjszaka, szabadság, egyéni kihagyás, vagy kifejezetten engedélyezett Hatástalanítás kérést küld."
          },
          "alarmReactions": {
            "title": "8. Riasztási reakciók",
            "bullet2": "A műveletek sorrendben futnak a közös műveletvégrehajtón keresztül.",
            "bullet1": "A címke a rutint magyarázza; a kiválasztott állapotcímkék határozzák meg, mikor fut.",
            "warning": "Előzze meg a hurkokat, ha a reakció műveletei újabb kiválasztott életciklus-eseményt hozhatnak létre.",
            "bullet3": "A reakció közvetlenül nem módosítja a riasztási állapotot, hacsak a beállított művelete kifejezetten riasztási szolgáltatást nem hív.",
            "body": "A Riasztási reakciók akkor futtatják a műveletlistájukat, amikor a riasztó a kiválasztott életciklus-állapotok egyikébe lép, beleértve az élesített, hatástalanított, kiváltott, függőben lévő vagy beállított SOS-állapotokat."
          },
          "actionSchedules": {
            "title": "9. Műveletütemezések",
            "bullet2": "Az átnyúló záró műveletek a következő napon futnak.",
            "warning": "A Teszt a beállított műveleteket valódi Home Assistant célokon hajtja végre.",
            "bullet3": "Csak a beállított záró műveletek futnak; a RUBISE nem következtet arra, hogyan kell minden szolgáltatáshívást visszafordítani.",
            "bullet1": "A jogosultságot a név, engedélyezett állapot, hétköznapok, kezdési és befejezési idő és az opcionális riasztási módkorlát szabályozza.",
            "body": "A Műveletütemezések rögzített időpontban indító műveletlistát futtatnak, és egy időtartomány végén záró műveleteket is futtathatnak."
          },
          "troubleshooting": {
            "title": "17. Hibaelhárítás",
            "bullet5": "Duplikált művelet: keressen átfedő Recepteket és Home Assistant automatizálásokat.",
            "bullet1": "Nincs következő futás: ellenőrizze az engedélyezett állapotot, a hétköznapokat, az időt és az ütemező állapotát.",
            "bullet4": "Rossz helyi idő: ellenőrizze a Home Assistant időzónáját és a panel óramegjelenítési beállítását.",
            "bullet3": "A művelet sikertelen: ellenőrizze, hogy a cél még létezik-e, és a szolgáltatás- vagy eseményadat érvényes-e.",
            "bullet2": "Blokkolt élesítés: ellenőrizze a jelenlegi riasztási állapotot, a módelérhetőséget, a PIN-szabályzatot, az érzékelőket és a feltételeket.",
            "body": "Ha egy recept nem fut, ebben a sorrendben kövesse a mentett engedélyezést, ütemezést vagy eseményindítót, futásidejű biztosítékokat, célfeloldást és az utolsó eredményt."
          },
          "scheduleConcepts": {
            "title": "4. Ütemezési fogalmak",
            "bullet3": "A módkorlátokat végrehajtáskor ellenőrzi.",
            "bullet1": "Az engedélyezett állapotnak és a hétköznapi beállításoknak is meg kell engedniük a futást.",
            "warning": "A felügyelet nélküli ütemezésekre való támaszkodás előtt ellenőrizze a Home Assistant időzónáját.",
            "bullet4": "Az újraindítás vagy kiesés alatt kimaradt futásokat automatikusan nem játssza újra.",
            "bullet2": "Az átnyúló tartomány a kiválasztott napon kezdődik, és a következő reggelen ér véget.",
            "body": "Az ütemezések a Home Assistant helyi idejét használják. A tárolt idők 24 órás formában maradnak akkor is, ha a panel 12 órás órát jelenít meg."
          },
          "vacationSchedules": {
            "title": "10. Szabadságütemezések",
            "bullet3": "A kezdő és záró műveletek kifejezettek maradnak, az átnyúló ablakokban is.",
            "warning": "Ha az ideiglenes felülbírálásra már nincs szükség, kapcsolja ki vagy törölje a Kézi bekapcsolást.",
            "bullet2": "Megkövetelhető csak a Szabadság mód, ha a rutinnak más riasztási módokban nem szabad futnia.",
            "bullet1": "A Kézi bekapcsolás tudatos felülbírálás, és különáll a számított ütemezési ablaktól.",
            "body": "A Szabadságütemezések dátumszerű ismétlődő ablakokat nyújtanak azoknak a rutinoknak, amelyeknek csak kiválasztott napokon és időpontokban kell futniuk."
          },
          "examples": {
            "title": "13. Gyakorlati példák",
            "bullet1": "Élesítés távol minden hétköznap este Riasztóütemező bejegyzéssel.",
            "bullet2": "Élesítés távol kérése, miután egy stabil utolsó kilépési érzékelő bezáródik, az Okos élesítéssel.",
            "bullet4": "Világítási jelenet futtatása naplementéhez hasonló rögzített időpontokban Műveletütemezéssel.",
            "bullet3": "Kiválasztott lámpák bekapcsolása, amikor a riasztó Riasztás állapotba lép, Riasztási reakcióval.",
            "bullet5": "Szabadságütemezés használata lakottnak tűnő rutinokhoz, amíg a Szabadság mód aktív.",
            "body": "Kezdjen egyetlen szűk rutinnal, ellenőrizze, és csak utána adjon hozzá további feltételeket vagy címzetteket."
          },
          "statusResults": {
            "title": "12. Állapotok és eredmények",
            "bullet1": "A Letiltva azt jelenti, hogy a mentett szabály elérhető marad, de nem futhat.",
            "bullet2": "A Blokkolva vagy Kihagyva megmagyarázza, miért nem alkalmazott semmilyen kért műveletet.",
            "bullet4": "A kapcsolódó életciklus- és kézbesítési bizonyítékokért használja a Riasztási és az Értesítési előzményeket.",
            "bullet3": "A sikeres műveleti eredmény azt jelenti, hogy a beállított csatorna elfogadta a kérést; a cél végső állapotáért vizsgálja meg annak Home Assistant állapotát.",
            "body": "A Recept-sorok a mentett engedélyezést és a futásidejű tényeket mutatják, például a következő futást, utolsó futást, utolsó eredményt, függő késleltetést, kész, blokkolt, kihagyott vagy letiltott állapotot."
          },
          "safeTesting": {
            "title": "16. Biztonságos tesztelési munkafolyamat",
            "bullet2": "Ahol elérhető, használjon szimulált futású teszteket, és olvasson el minden blokkolót.",
            "bullet1": "A mezők és célok ellenőrzése közben tartsa a receptet letiltva.",
            "bullet4": "Ellenőrizze az átnyúló időzítést, az időzónát, a módkorlátokat és az újraindítási viselkedést.",
            "bullet5": "A végleges receptet csak akkor engedélyezze, ha az eredménye és az előzménye érthető.",
            "bullet3": "Valódi művelet tesztekhez ártalmatlan célt válasszon, és figyelje a Home Assistant állapotát és naplóit.",
            "body": "Az új rutinokat ellenőrzött időablakban, egyetlen megfigyelhető céllal tesztelje, mielőtt engedélyezné a felügyelet nélküli végrehajtást."
          },
          "actions": {
            "title": "3. Műveletek típusai és biztonság",
            "bullet1": "Részesítse előnyben a regisztrált célokat, mert a RUBISE ezeket egyértelműen ellenőrizheti és leírhatja.",
            "bullet2": "A kézi entitásazonosítók a fel nem sorolt célokhoz valók, és pontosan egyezniük kell a Home Assistanttal.",
            "warning": "A kézi művelet tesztje valódi eszközt kapcsolhat, szkriptet futtathat vagy valódi eseményt bocsáthat ki.",
            "bullet3": "Az egyéni eseményadatnak érvényes JSON-nak kell lennie, és nem tartalmazhat PIN-eket, tokeneket vagy hitelesítő adatokat.",
            "body": "A Recept-műveletek vezérelhetnek regisztrált Home Assistant célt, hívhatnak támogatott szolgáltatást, aktiválhatnak jelenetet vagy szkriptet, vagy kibocsáthatnak egyéni eseményt."
          },
          "phoneDeparture": {
            "title": "7. Telefon távozásának élesítése",
            "bullet3": "Az élő térkép csak diagnosztikai célú, és soha nem dönti el, hogy a riasztó élesíthető-e.",
            "bullet2": "Az értesítési irányításnak, frissességnek, az Otthon zóna készenlétének és a Ne élesítsen feltételeknek át kell menniük.",
            "warning": "A Companion helyfrissítés a lehető legjobb módon történik. Az elavult vagy nem elérhető jelenléti adat biztonságosan blokkol.",
            "body": "A Telefon távozása profilok a Home Assistant személy- vagy eszközkövető állapotát használják az Otthon és Távol átmenetek mérvadó forrásaként.",
            "bullet1": "A profilok figyelhetnek, Gyors élesítés felszólítást küldhetnek, vagy türelmi idő után automatikus élesítést kérhetnek.",
            "bullet4": "A Telefon távozása soha nem hatástalanít, és nem módosíthat már élesített, függőben lévő, élesítés alatti, kiváltott, ismeretlen vagy nem elérhető állapotú riasztót."
          },
          "haAutomations": {
            "title": "2. Receptek és Home Assistant automatizálások",
            "bullet1": "Használjon Recepteket, ha a látható mezők az egész rutint leírják.",
            "warning": "Kerülje ugyanazon rutin futtatását mindkét rendszerben, hacsak a duplikált végrehajtás nem szándékos.",
            "body": "A Receptek gyakori riasztási rutinok karbantartott parancsikonjai. Nem helyettesítik a Home Assistant automatizálásokat.",
            "bullet2": "Használjon Home Assistant automatizálásokat összetett elágazáshoz, sablonokhoz, numerikus küszöbökhöz, újrapróbálkozásokhoz, hosszú műveletláncokhoz vagy az itt nem szereplő integrációkhoz."
          },
          "tests": {
            "title": "11. Teszt és kézi futtatás viselkedése",
            "body": "A Teszt nem jelent ugyanazt a Receptek minden területén.",
            "bullet2": "A Riasztóütemező tesztelése a normál riasztási csatornát követi, és megváltoztathatja a riasztási állapotot.",
            "bullet3": "A Riasztási reakció, Műveletütemezés és Szabadságütemezés tesztjei valódi beállított műveleteket hajtanak végre.",
            "bullet1": "Az Okos élesítési szabály tesztelése és a Telefon távozása készenléti vagy szimulációs vizsgálata szimulált futás, és nem élesít.",
            "warning": "Tesztelés előtt azonosítsa az összes célt, és gondoskodjon róla, hogy a szirénák, zárak, ajtók, világítás és a háztartás tagjai fel legyenek készülve."
          },
          "limits": {
            "title": "18. Korlátok és haladó útmutatás",
            "bullet2": "Az állásidő alatt kimaradt ütemezéseket nem játsszák újra.",
            "bullet4": "A haladó logikát vigye át Home Assistant automatizálásokba, és minden rutinnak tartson egy világos tulajdonosát.",
            "body": "A Receptek a látható, kiszámítható rutinokat részesítik előnyben az általános célú automatizálási nyelvvel szemben.",
            "bullet1": "Nem nyújtanak tetszőleges sablonokat, hurkokat, elágazási gráfokat vagy garantált újrapróbálkozásokat.",
            "bullet3": "Nem következtetnek tulajdonlásra, nem fordítanak vissza műveleteket, és nem kerülik meg a riasztási engedélyezést és biztonsági ellenőrzéseket."
          },
          "connections": {
            "title": "14. Kapcsolatok a RUBISE többi részével",
            "bullet1": "A módcímkék és az elérhetőség a Módokból származnak.",
            "bullet2": "Az Okos élesítés forrásai a kezelt Érzékelőkből és azok jelenlegi állapotából származnak.",
            "bullet3": "A Telefon távozása eredményei és felszólításai a beállított értesítési eszközöket és csoportokat használják.",
            "bullet4": "A Riasztási előzmények az állapotátmeneteket, az Értesítési előzmények a küldési kísérleteket és átvételeket magyarázzák.",
            "body": "A Receptek a meglévő Módokat, Érzékelőket, Felhasználókat, Értesítéseket, műveleti célokat, előzményeket és a kanonikus riasztási csatornát használják újra."
          },
          "smartArm": {
            "bullet2": "Az Okos élesítés csak élesít, és soha nem hatástalanít.",
            "bullet1": "A sablonok kiindulópontok; tekintse át az összes generált mezőt.",
            "bullet3": "A függő késleltetés megszakad, ha a szabály már nem felel meg.",
            "warning": "Állandó, tudatos forrásokat használjon, ne olyan érzékelőket, amelyek gyakran billegnek vagy véletlenül aktiválódnak.",
            "bullet4": "A tesztértékelő szimulált futás, és jelzi, hogy a szabály élesítést kérne-e.",
            "body": "Az Okos élesítés egy beállított kezelt érzékelőt figyel, és egy élesítési módot kérhet, miután az eseményindítója, késleltetése, ütemezése, PIN-szabályzata, feltételei és várakozási ideje átment.",
            "title": "6. Okos élesítési eseményindítók"
          },
          "tags": {
            "title": "19. Címkék",
            "body": "A címke egy matrica vagy nyomtatott kód, amely élesít, hatástalanít vagy műveleteket futtat, amikor valaki beolvassa egy telefonnal vagy riasztópanellel.",
            "bullet1": "A címke soha nem bizonyítja, ki olvasta be. Az élesítéshez és a hatástalanításhoz továbbra is PIN-kód, személyes címke vagy az illető saját telefonja kell.",
            "bullet2": "Minden címkénél kiválaszthatja, hogy riasztópanelen bárki futtathatja-e a műveleteit, vagy a panel előbb megkérdezi, ki az.",
            "bullet3": "Ha a riasztó elutasítja a kérést, a címke többi művelete sem fut le.",
            "bullet4": "Az elveszett címkét itt cserélheti ki. A régi matrica vagy nyomtatott kód a mentés után nem működik tovább.",
            "warning": "Aki lát egy nyomtatott kódot, le is másolhatja. Záraknál, garázsajtóknál és kapuknál kérdezze meg a panel, ki az."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Riasztóütemező",
          "reactions": "Riasztási reakciók",
          "action_schedules": "Műveletütemezések",
          "vacation_schedules": "Szabadságütemezések",
          "smart_arm": "Okos élesítési eseményindítók",
          "tags": "Címkék"
        },
        "openAria": "Receptek súgójának megnyitása",
        "intro": "Ismerje meg a RUBISE riasztásközpontú ütemezéseit és műveleteit, válassza ki a megfelelő eszközt, és tesztelje a módosításokat meglepetések nélkül.",
        "safetyNote": "Egyes Recept-tesztek valódi műveleteket hajtanak végre, a Riasztóütemező tesztjei pedig megváltoztathatják a riasztási állapotot. A Teszt használata előtt olvassa el a tesztelési szakaszt."
      },
      "devices": {
        "related": {
          "mqtt": "MQTT-kezelő megnyitása",
          "rfBridge": "RF Bridge megnyitása",
          "sensors": "Érzékelők megnyitása",
          "recipes": "Receptek megnyitása",
          "esphome": "ESPHome-kezelő megnyitása",
          "alarmSensors": "Riasztóérzékelők megnyitása",
          "alarmActions": "Riasztási műveletek megnyitása",
          "eventSources": "Eseményforrások megnyitása",
          "sensorAlerts": "Érzékelőjelzések megnyitása",
          "notifications": "Értesítések megnyitása",
          "notificationDevices": "Értesítési eszközök megnyitása"
        },
        "title": "Eszközök súgója",
        "snapshotTabs": {
          "inputs": "Riasztóérzékelők",
          "outputs": "Riasztási műveletek",
          "events": "Eseményforrások",
          "mobile": "Értesítési eszközök"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Szélső esetek",
            "bullet3": "Duplikált forrás: egy fizikai érzékelő két kötése ismétlődő tevékenységet okozhat.",
            "bullet5": "Egyéni eseménysémaváltozás: frissítse a mezőleképezéseket, és a riasztási következmények engedélyezése előtt tesztelje újra.",
            "warning": "A Home Assistant entitás törlése nem távolítja el automatikusan a kezelt érzékelőjére vagy műveleti célpontjára vonatkozó összes RUBISE-hivatkozást.",
            "bullet4": "Visszaállított entitás: az újracsatlakoztatás előtt ellenőrizze a forrás tulajdonlását, hogy a belső tükröt ne tévessze külső forrásnak.",
            "bullet2": "Eltávolított eszköz: tiltsa le vagy törölje a kezelt RUBISE-rekordját, miután megerősítette, hogy semmilyen Recept, zóna vagy szabály nem hivatkozik rá.",
            "bullet1": "Átnevezett entitás: frissítse vagy hozza létre újra a kötést; a régi entitásazonosító nem válik automatikusan az újjá minden mentett rekordban.",
            "body": "Az entitásnyilvántartások és a fizikai integrációk idővel változnak. A RUBISE megőrzi a mentett konfigurációt, ezért az elavult hivatkozásokat tudatosan át kell tekinteni."
          },
          "alarmSensors": {
            "title": "4. Riasztóérzékelők",
            "bullet1": "Az Új érzékelő létrehozása új kezelt érzékelőazonosítót és megjelenített nevet ad az entitásnak.",
            "bullet3": "Az érzékelő típusát a fizikai viselkedés alapján válassza, ne csak az entitás neve szerint.",
            "bullet5": "A csatlakoztatás után ellenőrizze az Érzékelőkben az engedélyezett állapotot, a kötéseket és a forrás tulajdonlását.",
            "bullet4": "Használja a csak jelzőst, ha a tevékenységnek az Érzékelőjelzéseket kell támogatnia az élesített riasztás kiváltása nélkül.",
            "example": "A binary_sensor.front_door esetén hozzon létre Ajtó érzékelőt, rendelje a Bejárat zónához, és hatástalanítva tesztelje a zárt-nyitott átmeneteket.",
            "bullet2": "A Meglévő érzékelőhöz kötés az entitást egy olyan kezelt rekordhoz csatolja, amely már ugyanazt a fizikai forrást képviseli.",
            "warning": "Ne csatlakoztassa ugyanazt a fizikai érintkezőt több élő forráson keresztül, hacsak a duplikált eseményeket nem kezeli tudatosan.",
            "body": "Egy külső binary_sensor csatlakoztatása létrehoz vagy összekapcsol egy kezelt RUBISE-érzékelőt ha_entity_state kötéssel. A kötés a Home Assistant állapotváltozásait normalizált tevékenységgé alakítja a zónák, módok, előzmények és Érzékelőjelzések számára."
          },
          "alarmActions": {
            "title": "5. Riasztási műveletek",
            "bullet1": "A lámpák és kapcsolók általában támogatják a bekapcsolást, kikapcsolást és váltást.",
            "bullet4": "A nyitás és szirénaműveletek kockázatosként vannak megjelölve, és megerősítést igényelhetnek.",
            "bullet3": "A szirénák hangot, időtartamot és hangerőt tehetnek elérhetővé; aktiválásuk valódi, nagy hatású teszt.",
            "example": "Regisztráljon egy folyosói lámpát, majd egy Receptek-beli Riasztási reakcióval kapcsolja be csak akkor, ha a Riasztás állapot bekövetkezik.",
            "warning": "A Teszt művelet a valódi Home Assistant szolgáltatást hívhatja. Tesztelés előtt figyelmeztesse a lakókat, és válasszon ártalmatlan állapotot.",
            "bullet5": "A kézi szolgáltatás-tartalék haladó, nem biztos, hogy tesztelhető, és pontos domént, szolgáltatást és entitásazonosítót kell használnia.",
            "bullet2": "A szkriptek futnak, a jelenetek aktiválódnak, a gombok megnyomódnak, a zárak zárnak vagy nyitnak, a redőnyök pedig nyílnak, záródnak vagy megállnak, ha támogatott.",
            "body": "A Riasztási műveletek olyan célokat regisztrálnak, amelyeket a Receptek riasztási események vagy ütemezések után vezérelhetnek. A képességfelismerés minden célt a Home Assistant doménje és funkciójelzői által támogatott műveletekre korlátoz."
          },
          "eventSources": {
            "title": "6. Eseményforrások",
            "example": "Képezze le az event.doorbell entitást egy kezelt Csengő érzékelőre, és csak a nyomás eseménytípust fogadja el.",
            "bullet1": "Mindegyik forrást kösse meglévő kezelt érzékelőhöz, vagy hozzon létre egyértelműen elnevezett célérzékelőt.",
            "bullet4": "Az inaktív leképezések külön normalizált inaktív eseményt hozhatnak létre, ha a forrás ilyet ad.",
            "bullet3": "Buszeseményeknél a leképezett érzékelőazonosító kötelező; a hiányzó vagy ismeretlen célokat biztonságosan eldobja.",
            "bullet2": "Eseményentitásoknál válassza ki az elfogadott eseménytípusokat, ha csak egyes nyomások vagy gesztusok számítanak.",
            "warning": "Az esemény-payload elrendezések a forrásintegrációhoz tartoznak, és változhatnak. Az integráció frissítése után tesztelje.",
            "body2": "A kézi külső eseményforrás egyetlen pontos Home Assistant buszesemény-névre figyel, és a kiválasztott payload-mezőket az érzékelőazonosítóra, névre, típusra, állapotra és időbélyegre képezi le.",
            "body": "A Home Assistant eseményentitás egyszeri előfordulást képvisel, például gombnyomást vagy csengőeseményt. A RUBISE észleli az időbélyeg változását, és a normalizált érzékelőtevékenység létrehozása előtt opcionálisan szűrheti az event_type attribútumot."
          },
          "troubleshooting": {
            "title": "15. Hibaelhárítás",
            "bullet7": "Elavult nézet: vizsgálja meg a szinkronizálás állapotát, és oldjon fel minden látható nem mentett módosítást vagy ütközést.",
            "bullet3": "Inaktív bemenet: ellenőrizze, hogy az entitás állapotot vált-e, és a kezelt érzékelő és a kötés engedélyezett-e.",
            "bullet2": "Rossz forráscsoport: vizsgálja meg a kezelt érzékelő eredetét és kötését az Érzékelőkben vagy a forráskezelőjében.",
            "bullet5": "Figyelmen kívül hagyott esemény: ellenőrizze a pontos eseménynevet, az eseménytípus-szűrőt, az érzékelőazonosító-leképezést és a payload-mezőket.",
            "bullet4": "Nem elérhető művelet: vizsgálja meg a képességnyilvántartást, a funkciójelzőket, az entitás elérhetőségét és a pontos szolgáltatást.",
            "body": "Kövesse a láncot a tulajdonos integrációtól a Home Assistant állapoton, a RUBISE-felderítésen, a mentett kötésen és a szabályzaton át a végső műveletig.",
            "bullet1": "Hiányzó entitás: frissítsen, ellenőrizze, hogy létezik-e a Home Assistantban, és hogy a doménjét támogatja-e az érintett felderítési nézet.",
            "bullet6": "Hiányzó értesítés: tesztelje a végső eszközt az Értesítésekben, és az Értesítési előzményekben vizsgálja meg az Elfogadva, Sikertelen vagy Kihagyva eredményt."
          },
          "overview": {
            "title": "1. Mit csinál az Eszközök",
            "bullet2": "A Riasztási műveletek a vezérelhető Home Assistant entitásokat regisztrálják a Receptek számára.",
            "bullet1": "A Riasztóérzékelők a tevékenységbemeneteket a kezelt érzékelőcsatornához kötik.",
            "bullet3": "Az Eseményforrások az egyszeri Home Assistant eseményeket kezelt érzékelőtevékenységgé alakítják.",
            "bullet4": "Az Értesítési eszközök mobil notify szolgáltatásokat, kézi notify szolgáltatásokat vagy egyéni Home Assistant eseménycélokat regisztrálnak.",
            "example": "Egy ajtóérintkező itt felderíthető, Riasztóérzékelőként csatlakoztatható, zónához rendelhető, majd az engedélyezett élesítési módok kiértékelik.",
            "body": "Az Eszközök felderíti a Home Assistantban már meglévő kompatibilis entitásokat, és segít a RUBISE-hoz kötni őket. Nem helyettesíti a fizikai eszközt birtokló integrációt.",
            "body2": "A bevezetés után a riasztóérzékelő-rekordokat az Érzékelőkben, a műveleteket a Receptekben, az értesítési irányítást az Értesítésekben, a forrásspecifikus hardvert pedig az MQTT-kezelőben, az RF Bridge-ben vagy az ESPHome-kezelőben kezelje."
          },
          "notificationDevices": {
            "title": "7. Értesítési eszközök",
            "bullet3": "A Notify entitás célok egy felderített notify.* entitást hívnak a támogatott notify műveleti útvonalon. Hasznosak olyan integrációkhoz, amelyek önálló szolgáltatások helyett entitásokat tesznek közzé.",
            "bullet5": "Az Eseménykimenetek egy beállított Home Assistant eseményt indítanak korlátozott, verziózott borítékkal automatizálásokhoz és külső hidakhoz; nem push eszközök.",
            "warning": "Az, hogy a Home Assistant elfogad egy notify szolgáltatáshívást, nem bizonyítja, hogy egy telefon megjelenítette, vagy valaki elolvasta az üzenetet. Más céltípusoknál az elfogadás hasonlóan csak azt erősíti meg, hogy a Home Assistant elfogadta a szolgáltatás-, művelet- vagy eseménykérést.",
            "bullet1": "A Mobilalkalmazás-célok notify.mobile_app_* szolgáltatásokat használnak, és támogathatnak műveleteket, platformspecifikus kézbesítési viselkedést és Companion átvételi eseményeket.",
            "bullet4": "A régi notify szolgáltatás célok kompatibilitást őriznek a telepített notify szolgáltatásokkal, amelyek nem ábrázolhatók notify entitásként.",
            "bullet2": "A HTML5 böngészős push célok a Home Assistant HTML5 notify szolgáltatását használják. A böngésző és az engedélyek állapota befolyásolja a kézbesítést; a csak Companion átvételek és a mobilműveletek nem érhetők el.",
            "example": "Itt derítsen fel egy Companion telefont, HTML5 böngészős célt vagy notify entitást; állítsa be és tesztelje a célállomást, majd csak akkor nyissa meg az Értesítéseket, ha csoportokra, eseményútvonalakra, sablonokra vagy Előzményekre van szüksége.",
            "body": "Az Értesítési eszközök egyetlen közös RUBISE-modellel regisztrálnak kézbesítési célokat. A támogatott célok közé tartoznak a Companion alkalmazás Mobilalkalmazás szolgáltatásai, a HTML5 böngészős push, a notify entitások, a régi notify szolgáltatások és a Home Assistant Eseménykimenetek. A regisztráció nem ad hozzá automatikusan célt minden értesítési szabályhoz.",
            "bullet8": "Használja a cél Teszt munkafolyamatát, és a riasztási, SOS- vagy Érzékelőjelzés-irányításra támaszkodás előtt vizsgálja meg az átvitelt, a tényleges szabályzatot és az átvételi eredményt.",
            "bullet7": "Itt állítsa be az egyes célokat: az engedélyezés, nyelv, alapértelmezett és súlyossági viselkedés, hangerő-felülbírálás, átvételek, eszkaláció és platformdiagnosztika mind a kanonikus Értesítések konfigurációt használja.",
            "bullet6": "Az automatikus felderítés rögzíti a Home Assistant tulajdonosi metaadatait, és elkerüli az olyan célok csendes egyesítését, amelyeknek csak hasonló a nevük.",
            "body2": "Minden cél bejelenti a képességeit. A RUBISE következetesen kezeli az irányítást, nyelvet, sablonokat, csoportokat és az Előzményeket, miközben csak azokat a funkciókat engedélyezi, amelyeket a kiválasztott átvitel biztonságosan támogat.",
            "bullet12": "A csoportok, eseményirányítás, sablonok, eszkalációs szabályzat tulajdonlása és a kézbesítési előzmények az Értesítésekben maradnak. Ez az oldal a célrekordot szerkeszti, ezeket a tárolókat nem duplikálja.",
            "bullet10": "A HTML5 böngészős célok javítási, újraellenőrzési, integrációújratöltési, tesztelési és kifejezett csereútmutatást tartalmaznak. A szolgáltatás elfogadása nem bizonyíték arra, hogy a böngésző megjelenítette az értesítést.",
            "bullet9": "Személyes Companion eszközhöz rendeljen egy RUBISE-felhasználót, és tekintse át a biztonságos jóváhagyást, a PIN-tartalékot, az alapértelmezett védett műveleti szabályzatot, a műveletenkénti felülbírálásokat és a készenlétet. A megosztott vagy csak értesítési eszközök nem adhatják ki magukat felhasználónak.",
            "bullet11": "A RUBISE-ból eltávolítás visszafordítható, és elnyomja az újrafelderítést. A Visszaállítás letiltva adja vissza a célt; a visszanyert útvonalak áttekintése után engedélyezze tudatosan. A végleges törlés megtartja a RUBISE által dokumentált életciklus-elnyomási szabályokat."
          },
          "examples": {
            "title": "12. Gyakori beállítási példák",
            "bullet4": "Riasztófény: regisztráljon egy lámpát, és vegyen fel egy Riasztás reakciót a Receptekben.",
            "bullet1": "Ajtóérintkező: csatlakoztassa a binary_sensor.entry_door entitást, válassza az Ajtó típust, rendelje a Bejárat zónához, és állítson be belépési késleltetést.",
            "bullet5": "Csengőesemény: képezzen le egy eseményentitást kezelt forrásra, és használjon csak értesítési munkafolyamatot.",
            "body": "Kezdje egyetlen bemenettel és egy ártalmatlan kimenettel, ellenőrizze a teljes útvonalat, majd adjon hozzá további eszközöket.",
            "bullet2": "Mozgás: csatlakoztasson egy mozgás binary sensort, rendelje a Beltér zónához, és csak megfelelő módokban engedélyezze azt a zónát.",
            "example": "Tesztelje a forrást a Home Assistantban, csatlakoztassa az Eszközökben, ellenőrizze az Érzékelőkben, rendelje hozzá a szabályzatát, és végül futtasson ellenőrzött végponttól végpontig tartó tesztet.",
            "bullet3": "Szivárgásjelzés: csatlakoztasson egy nedvesség binary sensort, és használjon Érzékelőjelzéseket vagy csak jelzős viselkedést, ha soha nem szabad betörési riasztást kiváltania."
          },
          "discovery": {
            "title": "2. Felderítés és tulajdonlás",
            "bullet1": "Az MQTT által birtokolt érzékelőket az MQTT-kezelőben kell kezelni.",
            "bullet2": "Az integrált vagy külső RF Bridge érzékelőket az RF Bridge-ben kell kezelni.",
            "bullet3": "A Home Assistant entitáskötéseket és az egyéni kezelt rekordokat az Érzékelőkben kell kezelni.",
            "bullet4": "A RUBISE által létrehozott tükrök külön csoportban vannak, hogy ne kerüljenek másodszor is csatlakoztatásra.",
            "bullet5": "A felderítés nem veszi el a tulajdonlást az entitást létrehozó Home Assistant integrációtól.",
            "warning": "Ne kössön RUBISE-tükröt vissza a RUBISE-ba. Használja a sor mellett látható forráskezelési műveletet.",
            "example": "Az integrált RF Bridge binary sensor az Eszközökben csak tájékoztató jellegű, mert a párosított kezelt érzékelője már létezik az RF Bridge-ben és az Érzékelőkben.",
            "body": "A Frissítés az élő Home Assistant állapotokat és nyilvántartási metaadatokat olvassa. A RUBISE a kezelt forrásokat a mentett eredet- és kötésadatok alapján osztályozza, mielőtt a kisebb megbízhatóságú entitás-metaadatokat használná."
          },
          "safeTesting": {
            "title": "14. Biztonságos tesztelési ellenőrzőlista",
            "bullet1": "Először ellenőrizze a forrásentitás állapotát vagy eseményét a Home Assistantban.",
            "bullet4": "Értesítéseknél a csoportok tesztelése előtt egy tesztelő eszközre küldjön.",
            "bullet2": "Csatlakoztasson egy eszközt, és erősítse meg a kezelt rekordját és a forrás tulajdonlását.",
            "bullet6": "Utána tekintse át a Riasztási előzményeket, az Értesítési előzményeket és a forrásdiagnosztikát.",
            "bullet3": "Műveleteknél válasszon ártalmatlan célállapotot, és kerülje a nyitás, sziréna vagy romboló szkripteket.",
            "body": "Akkor tesztelje, ha a riasztó hatástalanított, az emberek tájékoztatva vannak, és ismert hatástalanítási mód elérhető.",
            "warning": "Az Eszközök Súgó párbeszédpanel csak olvasható, de máshol a Teszt vezérlők valódi szolgáltatáshívásokat hajthatnak végre.",
            "bullet5": "Riasztóbemeneteknél élesítsen egy ellenőrzött módot, próbálja ki a szándékolt késleltetést, és az eszkaláció előtt hatástalanítson."
          },
          "compatibility": {
            "title": "3. Kompatibilis Home Assistant entitások",
            "bullet2": "Az Eseményforrások event.* entitásokat használnak; a külső eseményforrások egy megnevezett Home Assistant busz-eseményre is figyelhetnek.",
            "bullet1": "A Home Assistant eszközosztálya megváltoztatja a jelentést és a megjelenítést, de nem bizonyítja, hogy az érzékelő biztonságos riasztási használatra.",
            "bullet3": "A nem elérhető és ismeretlen entitások diagnosztikához láthatók maradnak, de ne támaszkodjon rájuk, amíg a tulajdonos integrációjuk nem egészséges.",
            "example": "A numerikus hőmérséklet-érzékelő közvetlenül nem riasztóbemenet. Hozzon létre Home Assistantban Threshold segédet vagy sablon binary sensort, majd azt csatlakoztassa.",
            "body2": "Az automatikus műveletfelderítés a light, switch, button, select, number, script, scene és siren entitásokat listázza. A képességnyilvántartás ezen felül modellezheti a lock, cover, fan, input_boolean és media_player célokat, ha támogatott vagy kézi munkafolyamatokkal regisztrálják őket.",
            "body": "A riasztóbemenet-felderítés binary_sensor entitásokat fogad el. Felismeri az ajtó, nyílás, mozgás, ablak, garázsajtó, jelenlét, füst, nedvesség, rezgés, gáz, szén-monoxid, szabotázs, zár, hang, hiba, biztonság és akkumulátor eszközosztályokat, míg a többi binary sensor tudatos kézi áttekintésre elérhető marad."
          },
          "manualFallbacks": {
            "title": "8. Kézi hozzáadások és tartalékok",
            "bullet1": "A Kézi riasztóérzékelő hozzáadása pontos binary_sensor entitásazonosítót fogad el.",
            "bullet4": "A kézi eseményforrásokhoz pontos eseménynév és kifejezett mezőleképezések szükségesek.",
            "bullet2": "A kézi műveleti célokhoz pontos entitás- vagy szolgáltatásútvonal szükséges, és óvatosan kell tesztelni őket.",
            "bullet3": "A kézi notify szolgáltatások elhagyják a notify. előtagot, ha az űrlap így írja le a szolgáltatásazonosítót.",
            "warning": "Soha ne illesszen be hozzáférési tokent, jelszót, PIN-t, címkeértéket, webhook-titkot vagy broker-hitelesítőt nevekbe vagy eseményadatokba.",
            "bullet5": "A kézi bejegyzés továbbra is a tulajdonos Home Assistant integrációtól függ, és elérhetetlenné válhat, ha az entitást vagy szolgáltatást átnevezik.",
            "example": "Ha egy támogatott notify szolgáltatás telepítve van, de nem derült fel, adja hozzá a pontos notify szolgáltatást, és küldjön alacsony kockázatú tesztet az Értesítésekben.",
            "body": "A kézi hozzáadások olyan entitásokhoz vagy szolgáltatásokhoz valók, amelyeket a biztonságos felderítés nem tud osztályozni. Pontos azonosítókat igényelnek, és nem kerülik meg a normál ellenőrzést."
          },
          "statesTesting": {
            "title": "11. Állapotok, elérhetőség és tesztelés",
            "bullet2": "Erősítse meg, hogy az eseményentitások minden szándékolt nyomásra vagy gesztusra frissülnek.",
            "bullet4": "Erősítse meg, hogy az értesítési szolgáltatások engedélyezettek, és tesztelje az egyes végső feloldott eszközöket.",
            "bullet5": "Entitások átnevezése, integrációk újratöltése, firmware-frissítések vagy nyilvántartás-módosítások után ismételje meg a teszteket.",
            "bullet1": "A binary sensorok csatlakoztatása előtt erősítse meg a Home Assistant Fejlesztői eszközökben, hogy ki és be állapot között váltanak.",
            "bullet3": "Erősítse meg, hogy a műveleti célok a várt támogatott műveletet teszik elérhetővé, és tesztelés előtt vizsgálja meg a figyelmeztetéseket.",
            "example": "Az elérhetetlenként megjelenő ajtót a riasztási módok tesztelése előtt a tulajdonos integrációban kell megjavítani.",
            "body": "A Home Assistant entitásállapot élő működési adat. A RUBISE a regisztrálással nem tesz megbízhatóvá egy nem elérhető entitást."
          },
          "limits": {
            "title": "16. Korlátok és haladó Home Assistant útmutatás",
            "bullet1": "Ebben az Eszközök munkafolyamatban csak a binary_sensor entitások közvetlen riasztóbemenetek.",
            "bullet3": "Az egyéni eseményeknél és kézi szolgáltatás-tartalékoknál haladó Home Assistant ismeretek szükségesek.",
            "bullet4": "A nem támogatott adatokat a RUBISE előtt Home Assistant Threshold vagy Template segédekkel normalizálja.",
            "bullet5": "A forrásspecifikus konfigurációhoz és diagnosztikához használja az MQTT-kezelőt, az RF Bridge-et vagy az ESPHome-kezelőt.",
            "bullet2": "A felderítés domén alapú, és nem garantálja, hogy egy fizikai eszköz alkalmas biztonsági használatra.",
            "bullet6": "A RUBISE nem javítja a rádiós lefedettséget, a mobil push kézbesítést, az eszközök firmware-ét vagy a nem elérhető Home Assistant integrációkat.",
            "example": "Az összetett átalakításokat tartsa Home Assistant segédekben vagy automatizálásokban, majd egy kis, stabil binary sensor, esemény vagy szolgáltatási szerződést tegyen elérhetővé a RUBISE számára.",
            "body": "Az Eszközök szándékosan biztonságos bevezetést nyújt, nem általános entitásszerkesztőt vagy automatizálásépítőt. Az integrációkért, segédekért, sablonokért, entitásnyilvántartás-módosításokért és a szolgáltatások elérhetőségéért továbbra is a Home Assistant felel."
          },
          "unsupportedData": {
            "title": "10. Nem támogatott adatok kompatibilissé tétele",
            "bullet3": "Rendeljen megfelelő binary sensor eszközosztályt, hogy a Home Assistant értelmesen jelenítse meg a be és ki állapotot.",
            "bullet1": "Használjon Threshold segédet, ha egy numerikus érzékelőnek egy határérték felett vagy alatt kell aktívvá válnia.",
            "bullet2": "Használjon sablon binary sensort több entitást vagy nem szabványos állapotokat érintő feltételekhez.",
            "bullet4": "Használjon delay_on vagy delay_off beállítást a sablon binary sensorban, ha a forrászaj tudatos stabilizálást igényel.",
            "warning": "A RUBISE a kapott binary sensor állapotot használja. A rossz küszöb vagy sablon téves riasztást okozhat, vagy elrejthet egy valós állapotot.",
            "body": "A RUBISE riasztóbemenetei bináris tevékenységforrások. A numerikus, szöveges vagy összetett adatokat alakítsa értelmes Home Assistant binary sensorrá, mielőtt csatlakoztatja.",
            "example": "Jelenlegi Home Assistant YAML-minta: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Ha egyetlen numerikus küszöb elég, részesítse előnyben a Threshold segédet."
          },
          "customEvents": {
            "title": "9. Eseménykimenetek és kompatibilitási automatizálások",
            "bullet1": "Használjon állandó, kisbetűs eseménynevet, amely megfelel a projekt ellenőrzési szabályainak, és dokumentálja a tulajdonos figyelőt.",
            "bullet3": "A minimális kimenet elhagyja az opcionális részleteket azoknál az integrációknál, amelyeknek csak az irányítási és eredménykörnyezet kell; a normál kimenet a szokásos biztonságos hibaelhárítási mezőket adja.",
            "bullet4": "Az eseményfogyasztóknak a művelet előtt ellenőrizniük kell a séma verzióját és a mezőket, és figyelmen kívül kell hagyniuk a nem értett mezőket.",
            "example": "Hozzon létre Eseménykimenet-célt, figyelje az eseményét egy Home Assistant automatizálásban, ellenőrizze a boríték verzióját, és csak a célállomáshoz szükséges mezőket továbbítsa.",
            "warning": "Ne továbbítsa a teljes eseményborítékot nem megbízható rendszernek. Még a kitakart értesítési környezet is felfedhet háztartási, riasztási, incidens- vagy címzetti információt.",
            "bullet2": "A kanonikus boríték verziózott és korlátozott. Azonosítja az eseményt, kategóriát, célpillanatképet, megjelenített tartalmat, szabályzatot, biztonságos környezetet és időbélyeget, végrehajtható műveleti titkok felfedése nélkül.",
            "body": "Az Eseménykimenetek lehetővé teszik, hogy a RUBISE Home Assistant buszeseményt bocsásson ki automatizáláshoz vagy kompatibilitási hídhoz. Ugyanazt az értesítési irányítási modellt használják, de nem hívnak telefont, böngészőt vagy notify szolgáltatást.",
            "bullet5": "Tartsa a fogyasztókat idempotensen, mert az újraindítások, újrapróbálkozások vagy duplikált upstream események befolyásolhatják a külső munkafolyamatokat.",
            "body2": "Válasszon közvetlen módot a beállított eseménynévhez, vagy megosztott módot egy közös RUBISE-kimeneti eseményhez. A normál és minimális előbeállítások szabályozzák, mennyi biztonságos környezetet tartalmaz."
          }
        },
        "openAria": "Eszközök súgójának megnyitása",
        "snapshot": {
          "notifications": "Értesítési célok",
          "current": "Jelenlegi Eszközök nézet",
          "inputs": "Felderített binary sensorok",
          "events": "Felderített eseményentitások",
          "outputs": "Felderített műveleti entitások"
        },
        "intro": "Ismerje meg, hogyan deríti fel a RUBISE a Home Assistant entitásokat, és hogyan köti össze a riasztóérzékelőket, műveleti célokat, eseményforrásokat és értesítési célállomásokat.",
        "safetyNote": "Az Eszközök egy bevezető központ. Egy entitás csatlakoztatása módosítja a RUBISE konfigurációját, de ez a csak olvasható útmutató soha nem ment, tesztel vagy vezérel eszközt."
      },
      "sensors": {
        "related": {
          "rfBridge": "RF Bridge megnyitása",
          "sos": "SOS / Kényszer megnyitása",
          "zones": "Zónák megnyitása",
          "modes": "Módok megnyitása",
          "sensorAlerts": "Érzékelőjelzések megnyitása",
          "history": "Riasztási előzmények megnyitása",
          "mqttDiagnostics": "MQTT-diagnosztika megnyitása",
          "recipes": "Okos élesítési eseményindítók megnyitása",
          "mqtt": "MQTT-érzékelőbeállítások megnyitása",
          "devices": "Az Eszközök riasztóérzékelőinek megnyitása"
        },
        "title": "Érzékelők súgója",
        "sections": {
          "bestPractices": {
            "title": "Ajánlott eljárások",
            "body": "Részesítse előnyben a kifejezett azonosságot, az egyetlen igazságforrást és a konzervatív alapértelmezéseket.",
            "bullet2": "Kerülje a kompatibilitási tükrök visszatáplálását az eredeti csatornájukba.",
            "bullet4": "Az ismeretlen vagy nem elérhető forrásokat tartsa távol a védett módoktól az ellenőrzésükig.",
            "bullet5": "Egy érzékelő törlése előtt dokumentálja a zóna-, mód-, jelzés-, SOS- és recept-függőségeket.",
            "bullet1": "Használjon állandó azonosítókat és leíró neveket, amelyek a fizikai helyet és célt azonosítják.",
            "bullet3": "Utasítsa el a megtartott (retained) riasztási bemeneteket, és az MQTT- vagy eseményforrásokat megbízható hálózaton ellenőrizze."
          },
          "troubleshooting": {
            "title": "Hibaelhárítás",
            "body": "A hibákat kövesse a forrásátviteltől az azonosságon, leképezésen és szabályzaton át a végső riasztási eredményig.",
            "bullet6": "Váratlan duplikátumok: ellenőrizze a többszörös kötéseket, a kompatibilitási eseményátirányítást és a tükrözött entitásokat.",
            "bullet5": "RF-eltérés: tekintse át a párosított protokollt/kódot és az integrált és külső kompatibilitási ütközést.",
            "bullet4": "HA-entitás figyelmen kívül hagyva: ellenőrizze, hogy az entitás még létezik, elérhető, és beállított aktív állapotba lépett.",
            "bullet2": "Megjelenik a sor, de nincs riasztás: ellenőrizze az engedélyezett állapotot, a csak jelzős elhelyezést, a zónát, a jelenlegi módot, az eseményleképezést és a riasztási állapotot.",
            "bullet3": "MQTT figyelmen kívül hagyva: vizsgálja meg a feliratkozás készenlétét, a retain jelzőt, a pontos szöveges leképezést, a JSON-útvonalat, a megosztott érzékelőazonosítót és a diagnosztika okát.",
            "bullet1": "Nem jelenik meg sor: ellenőrizze, hogy a forráskezelő engedélyezett, feliratkozott vagy figyel, és a várt topicot, entitást, kódot vagy eseménytípust használja."
          },
          "sources": {
            "title": "Forrás tulajdonlása",
            "bullet3": "HA-entitás: a Home Assistant birtokolja a forrásentitást; a RUBISE kötésen keresztül figyeli az állapotát.",
            "bullet4": "Egyéni: a RUBISE vagy egy külső integráció birtokolja az eseménykézbesítést egy kézzel létrehozott azonosságnál.",
            "bullet5": "Nem kezelt: tevékenység létezik kanonikus kezelt rekord nélkül, és automatikusan nem megbízható.",
            "bullet1": "Integrált RF Bridge: az RF Bridge birtokolja a párosítást és a rádiós metaadatokat; az Érzékelőkezelő tükrözi a kezelt azonosságot.",
            "bullet6": "Külső eseménynormalizálás: egy leképezés egy kiválasztott Home Assistant eseményt kezelt érzékelőeseménnyé alakít.",
            "bullet2": "MQTT: az MQTT-kezelő birtokolja a feliratkozásokat és a payload-átvitelt; az Érzékelők kötése a payloadokat normalizált eseményekre képezi le.",
            "body": "A forráscímke megmondja, melyik alrendszer birtokolja a felderítést és az átvitelt. Az Érzékelőkezelő birtokolja a közös azonosságot és a riasztási szabályzatot."
          },
          "ha": {
            "title": "Home Assistant entitásérzékelők",
            "bullet3": "Válasszon olyan aktív állapotokat, amelyek megfelelnek az entitás valódi doménjének és eszközosztályának.",
            "bullet1": "Használja az Eszközök -> Riasztóérzékelők részt a támogatott binary_sensor entitások felderítéséhez és csatlakoztatásához.",
            "bullet4": "Ne kösse vissza a RUBISE által létrehozott kompatibilitási tükröt ugyanabba az érzékelőcsatornába.",
            "body": "A Home Assistant entitáskötések egy meglévő entitást figyelnek, és a beállított aktív állapotokat RUBISE-eseményekké alakítják.",
            "bullet2": "A forrásentitást továbbra is a Home Assistant birtokolja; ha ott törlik, a RUBISE-kötés javításig vagy eltávolításig nem elérhető marad."
          },
          "zonesModes": {
            "title": "Zónák és élesítési módok",
            "bullet2": "Az érzékelő áthelyezése megváltoztatja, mely zónaszintű módszabályok vonatkoznak rá.",
            "bullet3": "A módspecifikus érzékelőkivételek felülbírálhatják a tágabb zónaviselkedést.",
            "bullet1": "Az új érzékelők a Hozzá nem rendelt állapotban indulhatnak, amíg tudatosan el nem helyezi őket.",
            "body": "A zónák terület vagy cél szerint csoportosítják az érzékelőket. Az élesítési módok döntik el, mely zónák és érzékelőkivételek védettek.",
            "bullet4": "Egy ajtó-, kerület- vagy beltéri érzékelő zónájának módosítása után tekintse át a belépési késleltetés és az azonnali kiváltás szabályzatát."
          },
          "edgeCases": {
            "title": "Fontos szélső esetek",
            "bullet2": "A nem elérhető Home Assistant entitás nem tud friss átmenetet adni.",
            "bullet3": "Egy megtartott (retained) MQTT-üzenet megérkezhet, de szándékosan elutasításra kerül.",
            "bullet1": "A letiltott érzékelőnek lehetnek régi előzményei, de normálisan nem vesz részt a működésben.",
            "bullet5": "Egy azonosító törlése és újralétrehozása új érzékelőpéldányt jelent akkor is, ha a látható azonosító ugyanaz.",
            "body": "A forrás lehet egészséges, miközben a kötése vagy szabályzata megakadályozza a riasztási eredményt, és ennek a fordítottja is előfordulhat.",
            "bullet4": "Egy azonossághoz tartozó két kötés duplikált tevékenységet eredményezhet, hacsak a forrás nem ad állandó eseményazonosítókat vagy várakozási idő viselkedést."
          },
          "security": {
            "title": "Biztonság és adatvédelem",
            "bullet1": "Használjon hitelesített MQTT-t, korlátozott hálózati hozzáférést, pontos topicokat és nem megtartott (non-retained) biztonsági üzeneteket.",
            "bullet4": "A külső integrációkhoz használja a legkisebb jogosultság elvét, és a kompromittált forrást tiltsa le, mielőtt kivizsgálná.",
            "bullet2": "Az érzékelők szerkesztését, törlését, a külső eseményleképezéseket és a forrásbeállításokat védje a meglévő Konfigurációzár szabályzattal.",
            "bullet3": "A normál diagnosztika nem fedhet fel nyers payloadokat, hitelesítő adatokat, PIN-eket, címkéket, webhook-titkokat vagy koordinátákat.",
            "body": "Az érzékelőbemenetek biztonsági műveleteket indíthatnak, ezért az átviteleket és a konfigurációhoz való hozzáférést megbízható vezérlőfelületként kell kezelni.",
            "warning": "A megbízható átvitel nem teszi minden beérkező érzékelőazonosítót megbízhatóvá. Az azonosságot és a szabályzatot továbbra is tudatosan kell beállítani."
          },
          "useCases": {
            "title": "Gyakori beállítási minták",
            "body": "Minden fizikai forráshoz válasszon egy világos tulajdonosi útvonalat.",
            "bullet5": "Külső eseményintegráció: külső eseményleképezés egy állandó kezelt azonosítóra.",
            "bullet2": "Beltéri PIR: aktív/inaktív mozgásleképezés tevékenységcsoportosítással az olvasható előzményekért.",
            "bullet4": "Meglévő MQTT-eszköz: érzékelőnkénti pontos topickötés, kikapcsolt megtartott (retained) üzenetekkel.",
            "bullet1": "Ajtóérintkező: állapottartó nyitott/zárt leképezés, bejárati vagy kerületi zóna, opcionális belépési késleltetés.",
            "bullet3": "Füst- vagy vízérzékelő: kifejezett észlelt/nyugalmi leképezés, biztonságra fókuszáló jelzések és gondosan megválasztott riasztási részvétel."
          },
          "custom": {
            "title": "Egyéni kezelt érzékelők",
            "bullet3": "A külső integráció felelős a megbízható kézbesítésért és a duplikátumok kiszűréséért.",
            "bullet1": "A kötés nélküli egyéni érzékelő tétlen, amíg egy beinjektálás vagy integráció tevékenységet nem küld be.",
            "warning": "A kézi beinjektálás működési teszt, és kiválthatja a riasztót, ha a jelenlegi szabályzat engedi.",
            "bullet2": "Egy fizikai forrás élettartama alatt tartsa ugyanazt az érzékelőazonosítót, hogy a zónák, az előzmények és a szabályok következetesek maradjanak.",
            "body": "Az egyéni érzékelő állandó kezelt azonosság kézi teszteléshez vagy olyan külső integrációhoz, amely nem használ beépített forráskezelőt."
          },
          "overview": {
            "title": "Mit csinál az Érzékelőkezelő",
            "bullet3": "Az Előzmények tevékenysége önmagában nem teszi automatikusan megbízhatóvá vagy riasztásra képessé az ismeretlen forrást.",
            "bullet2": "Az RF Bridge, az MQTT, a Home Assistant entitások, az egyéni integrációk és a külső események mind egyetlen normalizált érzékelőcsatornába lépnek.",
            "bullet1": "A kezelt érzékelőnek állandó érzékelőazonosítója, megjelenített neve, típusa, engedélyezett állapota, forrás-metaadatai, kötései és szabályzati környezete van.",
            "body": "Az Érzékelőkezelő az érzékelők azonosságának és a riasztási szabályzatnak a kanonikus nyilvántartása. A forrásszakaszok ugyanazon kezelt rekordok nézetei, nem külön érzékelőadatbázisok."
          },
          "controls": {
            "title": "Mit változtatnak a vezérlők",
            "warning": "A Tevékenység beinjektálása a valódi érzékelőcsatornát használja. Csak tudatos teszthez használja.",
            "bullet2": "A Statisztikák visszaállítása a származtatott számlálókat törli, nem a kezelt érzékelőt vagy a konfigurációját.",
            "bullet4": "A Törlés forrástudatos, és megerősítés után eltávolítja a kezelt rekordot és a tulajdonolt hivatkozásokat.",
            "body": "A Szerkesztés az azonosság- és szabályzatmezőket módosítja. A kötésvezérlők azt változtatják, hogyan éri el a forrás az azonosságot.",
            "bullet3": "Az Előzmények törlése a rögzített tevékenységet távolítja el a karbantartási biztosítékok szerint, nem az érzékelő meghatározását.",
            "bullet1": "Az Engedélyezés vagy letiltás azt szabályozza, hogy az érzékelő részt vesz-e a normál feldolgozásban; nem törli az előzményeket."
          },
          "mqtt": {
            "title": "MQTT-érzékelők és kötések",
            "bullet4": "A megtartott (retained) biztonsági üzeneteket alapértelmezés szerint elutasítja, hogy megakadályozza az újrajátszást az újraindítás után.",
            "bullet3": "A megosztott topicok megkövetelhetnek egyező érzékelőazonosítót, hogy egy üzenet csak a szándékolt kötést érje el.",
            "warning": "Soha ne tegyen közzé parancsokat, hitelesítőket, címkeleolvasásokat vagy aktív riasztási érzékelőeseményeket az MQTT retain jelzővel.",
            "bullet1": "Az érzékelőnkénti kötés egyetlen pontos, nem fenntartott topicra iratkozik fel, és a beállított szöveges vagy JSON-értékeket képezi le.",
            "bullet2": "A szöveges leképezések alapértelmezés szerint pontosak és kis- és nagybetűérzékenyek. A JSON-útvonalak egyszerű, ponttal elválasztott tulajdonságútvonalak, nem teljes JSONPath-kifejezések.",
            "bullet5": "A hibás, leképezetlen, nem egyező, megtartott (retained) vagy feliratkozás nélküli payloadok nem váltanak ki riasztást; a biztonságos okért vizsgálja meg az MQTT-diagnosztikát.",
            "body": "Az MQTT szállíthat normalizált általános érzékelőeseményeket vagy egyszerű érzékelőnkénti állapot-payloadokat. Mindkét útvonal a szokásos kezelt érzékelőcsatornába lép."
          },
          "unmanaged": {
            "title": "Nem kezelt tevékenységforrások",
            "bullet2": "Csak a származásuk, típusuk és szándékolt zónájuk azonosítása után léptessen elő egy forrást.",
            "bullet1": "Áttekintésre és diagnosztikára láthatók, de automatikusan nem megbízhatók normál riasztóérzékelőként.",
            "bullet3": "Az automatikus előléptetési szabályzatokat megbízható átvitelekre és jól formált normalizált eseményekre kell korlátozni.",
            "body": "A nem kezelt sorok megjelentek a tevékenységben vagy a statisztikákban, de még nincs kanonikus kezelt érzékelőrekordjuk.",
            "warning": "Egy ismeretlen azonosító lehet zaj, elavult integráció vagy nem megbízható eseményforrás. Előléptetés előtt vizsgálja meg."
          },
          "externalEvents": {
            "title": "Külső eseménynormalizálás",
            "bullet3": "Az Előnézet ellenőrzi a leképezést riasztási esemény beküldése nélkül.",
            "bullet4": "Az ismeretlen érzékelők kezelése határozza meg, hogy az új azonosságot figyelmen kívül hagyja, áttekintésre jelöli, vagy előlépteti.",
            "warning": "Csak megbízható integrációk eseményeit normalizálja. Különben egy Home Assistant esemény riasztási bemenetté válhat.",
            "bullet2": "Egyetlen dedikált forráshoz használjon statikus érzékelőazonosítót, megbízható többérzékelős eseményfolyamhoz dinamikus útvonalat.",
            "body": "A külső eseményleképezés egy Home Assistant eseménytípusra figyel, és a mezőit normalizált RUBISE érzékelőeseménnyé alakítja.",
            "bullet1": "Állítsa be az eseménytípust, valamint az érzékelőazonosító és az esemény tulajdonságútvonalait; a név, típus, állapot és időbélyeg opcionális."
          },
          "testing": {
            "title": "Érzékelő biztonságos hozzáadása és tesztelése",
            "bullet4": "Minden éles riasztási teszt alatt legyen elérhető egy jogosult hatástalanítási mód.",
            "warning": "Az előnézeti eszközök nem módosítanak; a Tevékenység beinjektálása és a valódi forrásesemények igen.",
            "bullet1": "Előbb használja az RF-párosítást, az MQTT-diagnosztikát, a Home Assistant entitásállapotát vagy a forrásintegráció saját tesztjét.",
            "bullet2": "Erősítse meg a kezelt azonosítót, típust, engedélyezett állapotot, zónát, módrészvételt és a várt aktív/nyugalmi leképezést.",
            "bullet3": "Az első fizikai tevékenységi tesztet hatástalanított állapotban végezze, és ellenőrizze az előzményeket, mielőtt egy ellenőrzött élesített módot tesztelne.",
            "body": "Kezdje a forrás tulajdonosával, hozza létre vagy derítse fel az azonosságot, ellenőrizze a kötését, majd élesített teszt előtt erősítse meg a szabályzatot."
          },
          "pipeline": {
            "title": "A normalizált eseménycsatorna",
            "bullet4": "Egy normalizált esemény frissíthet állapotot és előzményt a riasztó kiváltása nélkül.",
            "bullet1": "A forrásátvitel fogad egy eseményt, majd egy kezelt érzékelőazonosságra oldja fel.",
            "bullet2": "Az érzékelő típusa és a leképezett esemény határozza meg az aktív, inaktív, nyitott, zárt, észlelt vagy nyugalmi viselkedést.",
            "bullet3": "Az engedélyezett állapot, a csak jelzős elhelyezés, a zónatagság, a módszabályzat, a belépési késleltetés és más biztosítékok döntik el az eredményt.",
            "body": "A RUBISE minden támogatott forrást normalizált érzékelőeseménnyé alakít, mielőtt alkalmazná az érzékelő-, zóna-, mód- és riasztási szabályokat."
          },
          "identity": {
            "title": "Érzékelőazonosság és állandó azonosítók",
            "bullet1": "A megjelenített név módosítása nem változtatja meg az érzékelőazonosítót.",
            "bullet3": "A valódi kezelt törlés eltávolítja a tulajdonolt hivatkozásokat, és felszabadítja az azonosítót a tudatos újrahasználatra.",
            "warning": "Ne kódoljon PIN-eket, címkéket, hitelesítőket, koordinátákat vagy más titkokat az érzékelőazonosítókba vagy nevekbe.",
            "bullet2": "Több kötés is táplálhatja ugyanazt a kezelt azonosságot, ha ugyanazt a fizikai érzékelőt képviselik.",
            "body": "Az érzékelőazonosító a RUBISE belső szerződése a kötések, zónák, módok, előzmények, jelzések, receptek és integrációk között."
          },
          "states": {
            "title": "Érzékelőtípusok, állapotok és események",
            "bullet1": "Az ajtó-, érintkező- és ablakforrások általában nyitott és zárt állapotra képeződnek le.",
            "bullet4": "Az ismeretlen típusokat óvatosan kezeli, amíg a jelentésüket be nem állítják.",
            "bullet3": "A füst, szén-monoxid, víz és rezgés kifejezett észlelt/nyugalmi vagy nedves/száraz leképezést használjon.",
            "bullet5": "A távirányító- és gombesemények kifejezett szabályzatot igényelnek, mielőtt riasztást, SOS-t vagy recept-műveleteket kérhetnének.",
            "bullet2": "A mozgás- és PIR-források általában aktív és inaktív állapotra képeződnek le; az ismételt tevékenység a megjelenítéshez csoportosítható az első riasztási esemény késleltetése nélkül.",
            "body": "Az érzékelő típusa adja az eseményeknek a jelentésüket. Az ajtók és érintkezők állapottartók; a mozgás-, rezgés-, füst-, víz- és távirányító-bemenetek eltérő aktív és nyugalmi szemantikát használhatnak."
          },
          "sosRecipes": {
            "title": "SOS, Receptek és távoli bemenetek",
            "bullet3": "A távirányító- és gombérzékelőkhöz egyetlen világos célt rendeljen, hogy elkerülje a duplikált műveleteket.",
            "body": "A vészhelyzeti források és az automatizálási eseményindítók kifejezett szabályzatot használnak a kezelt érzékelőazonosság felett.",
            "bullet1": "Az SOS / Kényszer források külön vannak beállítva, és lehetnek csak vészhelyzetiek, vagy részt vehetnek a riasztásban is.",
            "warning": "A vészhelyzeti és automatizálási bemeneteket csak azután tesztelje, hogy mindenkit figyelmeztetett, aki értesítést vagy hardveres műveletet kaphat.",
            "bullet2": "Az Okos élesítési eseményindítók kérhetnek élesítést a normál riasztási csatornán, de soha nem kerülik meg annak állapot- és engedélyezési szabályait."
          },
          "history": {
            "title": "Előzmények, statisztikák és hőtérkép",
            "bullet4": "A Riasztási előzmények a riasztási eredményeket rögzítik, nem minden átviteli szintű üzenetet.",
            "bullet3": "Az RF-diagnosztika és a forrásnaplók az átviteli környezetet a normál érzékelő-előzményektől külön őrizhetik meg.",
            "bullet2": "A statisztikák visszaállítása, a tevékenységelőzmények törlése, a hőtérkép tisztítása és a kezelt törlés különálló műveletek.",
            "bullet1": "A tevékenység csoportosítása csak a megjelenítést változtatja; az első normalizált esemény továbbra is azonnal eléri a riasztásértékelést.",
            "body": "Az érzékelő tevékenysége támogatja a legutóbbi tevékenységet, az érzékelő előzményeit, a statisztikákat, a hőtérkép-elemzést és a riasztási incidens környezetét."
          },
          "rf": {
            "title": "Integrált és külső RF érzékelők",
            "warning": "Élesítve egy RF-forrás tesztelése előtt erősítse meg a protokollt, a kódot, az érzékelő típusát és a zónát.",
            "bullet3": "A Külső kompatibilitási események csak kimenetiek, és soha nem fogadja vissza őket a RUBISE RF-megfigyelésként.",
            "bullet4": "Az integrált RF érzékelő törlése a tulajdonos kezelőn keresztül eltávolítja a párosított RF Bridge rekordját.",
            "bullet1": "A kezelt nevet vagy típust itt szerkessze; az integrált RF-metaadatok visszaszinkronizálódnak a párosított rekordba.",
            "bullet2": "Az opcionális Home Assistant RF binary sensorok kompatibilitási tükrök, nem második forrás, amelyet vissza kellene táplálni a RUBISE-ba.",
            "body": "Az integrált 433 MHz-es érzékelőket az RF Bridge-ben párosítsa és diagnosztizálja. A párosított rekord ugyanazzal az állandó érzékelőazonosítóval tükröződik az Érzékelőkezelőbe."
          },
          "alerts": {
            "title": "Érzékelőjelzések és csak jelzős érzékelők",
            "bullet2": "A csak jelzős tevékenység továbbra is megjelenhet az érzékelő előzményeiben és a diagnosztikában.",
            "bullet3": "Az ütemezések, várakozási idők, célok és a kézbesítési viselkedés az Érzékelőjelzés-szabályhoz tartoznak.",
            "warning": "Védett érzékelő csak jelzőssé tétele minden módban eltávolítja a riasztáskiváltásból.",
            "body": "Az Érzékelőjelzések a fő riasztási életciklustól függetlenül értesíthetnek az érzékelő tevékenységéről.",
            "bullet1": "A rejtett csak jelzős zóna az érzékelőt elérhetővé teszi az Érzékelőjelzések számára, miközben kizárja a normál riasztáskiváltásból."
          }
        },
        "snapshot": {
          "managed": "Kezelt érzékelők",
          "enabled": "Engedélyezett érzékelők",
          "alertOnly": "Csak jelzős érzékelők",
          "unassigned": "Hozzá nem rendelt érzékelők",
          "externalMappings": "Külső eseményleképezések",
          "unmanaged": "Nem kezelt tevékenységforrások"
        },
        "intro": "Ismerje meg az érzékelők azonosságát, a forrás tulajdonlását, a kötéseket, a riasztásban való részvételt, a tesztelést és a biztonságos eltávolítást a RUBISE Home Alarmban.",
        "safetyNote": "Az érzékelőmódosítások megváltoztathatják, mi váltja ki a riasztót. Mielőtt rá támaszkodna, tekintse át az érzékelő zónáját, engedélyezett állapotát, kötéseit és módrészvételét."
      },
      "cameras": {
        "snapshot": {
          "managed": "Kezelt kamerák",
          "alerts": "Jelzésre engedélyezett csatornák",
          "alarm": "Riasztásra engedélyezett csatornák"
        },
        "related": {
          "sensors": "Érzékelők megnyitása",
          "zones": "Zónák megnyitása",
          "modes": "Módok megnyitása",
          "alerts": "Érzékelőjelzések megnyitása",
          "cameras": "Kamerák megnyitása"
        },
        "sections": {
          "testing": {
            "title": "Tesztelés",
            "bullet1": "A teszt nem függeszti fel az éles riasztásfeldolgozást. Élesítve óvatosan tesztelje.",
            "bullet2": "Vizsgálja meg az utolsó észlelést, a forrás elérhetőségét, a sormélységet és az ONVIF újracsatlakozási állapotát.",
            "body": "Futtassa a passzív kameraészlelési tesztet, külön váltsa ki a Személyt és az általános Mozgást, és győződjön meg róla, hogy csak a beállított Személy érzékelő kerül a riasztási útvonalra."
          },
          "privacy": {
            "title": "Adatvédelem",
            "warning": "Ne tegyen jelszót tartalmazó adatfolyam-URL-eket kameranevekbe, topicokba vagy kézi forráscímkékbe.",
            "body": "A RUBISE tárolja a kamera azonosságát, az észlelés típusát, az időbélyeget és a riasztási környezetet. Nem rögzít videót, hangot, arcokat vagy beállítási pillanatképeket."
          },
          "onvif": {
            "title": "Közvetlen ONVIF",
            "bullet1": "Derítsen fel egy helyi eszközt, vagy adja meg a privát IP-címét és portját, tesztelje a hitelesítő adatokat, majd tekintse át a profilokat és topicokat.",
            "bullet3": "A hitelesítő adatokat a HA konfigurációs bejegyzése őrzi, nem a RUBISE kameranyilvántartása vagy a hordozható Érzékelők biztonsági mentése.",
            "bullet2": "A közvetlen topicok csak diagnosztikaként indulnak. Egy Személy csatorna előléptetése előtt figyelje meg a valódi topicot és a pontos logikai elemet.",
            "warning": "A sikertelen ONVIF-kapcsolat csak az adott közvetlen kamerát érinti; másik HA-telepítésre való visszaállítás után kösse újra a hitelesítő adatokat.",
            "body": "Használjon HA ONVIF entitásokat, ha a kamera már be van állítva a Home Assistantban. A közvetlen ONVIF olyan helyi kamerákhoz való, amelyeknek külön eseményútvonal kell."
          },
          "sources": {
            "title": "Kameraforrások",
            "bullet2": "Az RTSP, MJPEG, HLS, WebRTC és a pillanatképek médiaútvonalak, nem észlelési források.",
            "bullet1": "Használjon kézi kötést NVR-ekhez, sablonentitásokhoz és a kameraeszközön kívüli elemzésekhez. Ha egy csatornának másik zóna kell, válassza szét az Érzékelőkezelőben.",
            "body": "A Home Assistant kameraeszközei automatikusan közzéteszik az ugyanazon eszközhöz tartozó binary sensorokat és eseményentitásokat, beleértve a több ONVIF videóprofillal rendelkező eszközöket is."
          },
          "overview": {
            "title": "A kamera tulajdonlása",
            "body": "A kamera önálló média- és észlelési képességekkel rendelkező eszköz. A RUBISE az észlelési metaadatokat használja fel; a videót, kodekeket, adatfolyamokat és gyártói vezérlőket a Home Assistant és a kameraintegráció birtokolja."
          },
          "alerts": {
            "title": "Jelzések és állapot",
            "bullet1": "A Rendszerállapot figyelmeztet, ha egy engedélyezett, aktívan használt kameraészlelési forrás hiányzik vagy nem elérhető.",
            "body": "A Jelzés és a Riasztás kiváltása független csatornavezérlők. Az Érzékelőjelzés-szabályok célozhatnak pontos csatornákat egyetlen Kamera érzékelőn. Az offline média önmagában nem vonja vissza az egészséges észlelési entitást."
          },
          "media": {
            "title": "Média és vezérlők",
            "bullet2": "A gyártói vezérlőkhöz és adatfolyam-beállításokhoz használja a tulajdonos HA-integrációt.",
            "bullet1": "A csak videós forrás észlelési entitás nélkül nem válthat ki riasztást.",
            "body": "A Kamera megnyitása a Home Assistant kameranézetét használja. A Pillanatkép készítése egyszeri HA-proxykép kérése a beállításhoz, és nem menti el a RUBISE-ban."
          },
          "recovery": {
            "title": "Javítás és helyreállítás",
            "bullet2": "A hordozható Érzékelők biztonsági mentései tartalmazzák a kamera metaadatait és csatornáit, de a közvetlen ONVIF-jelszavakat nem.",
            "bullet1": "A letiltott kamerák megtartják a rekordjaikat, de nem dolgoznak fel eseményeket. A kizárt kamerák kimaradnak az aktív felderítésből.",
            "body": "Frissítse a képességeket az új HA-észlelési entitások hozzáadásához a meglévő leképezések cseréje nélkül. Kösse újra a meglévő csatornát az Érzékelőkezelő-azonosítójának megőrzéséhez."
          },
          "personOnly": {
            "title": "Csak személyre épülő riasztási beállítás",
            "warning": "Az új csatornákat passzívan figyeli; a jelzési és riasztási útvonalak kikapcsolva indulnak.",
            "bullet1": "Az általános Mozgást hagyja csak megfigyeltként, vagy engedélyezze az Érzékelőjelzéseket a riasztás kiváltásának engedélyezése nélkül.",
            "bullet2": "A csatorna neve utalhat Személy-észlelésre, de nem bizonyítja, hogy az események kézbesítésre kerülnek. Először ellenőrizzen egy élő átmenetet.",
            "body": "Regisztrálja a kamerát, engedélyezze a Riasztás kiváltása beállítást a megfigyelt Személy csatornán, majd rendelje a kezelt Kamera érzékelőjét egy bejárati zónához az Érzékelőkben vagy a Zónákban. Ott válassza ki az élesített módokban való részvételt."
          }
        },
        "title": "Kamerák súgója",
        "intro": "Kösse a kamerák észleléseit a RUBISE-hoz anélkül, hogy a videóátvitelt vagy elemzést a riasztóintegrációba helyezné.",
        "safetyNote": "A kameraészlelés módosításai befolyásolhatják a riasztási lefedettséget. Mielőtt rá támaszkodna, ellenőrizze a pontos Személy forrást és annak zónáját."
      }
    },
    "notificationDependencyHealth": {
      "action": "Eltávolított eszközök áttekintése",
      "notifications": "{{count}} értesítési útvonalat érintenek az eltávolított eszközök. Tekintse át a visszaállítást, vagy cserélje le az útvonalakat.",
      "notifications_one": "{{count}} értesítési útvonalat érintenek az eltávolított eszközök. Tekintse át a visszaállítást, vagy cserélje le az útvonalakat.",
      "recipes": "{{count}} Okos élesítési értesítési vagy Gyors élesítési függőséget érintenek az eltávolított eszközök.",
      "recipes_one": "{{count}} Okos élesítési értesítési vagy Gyors élesítési függőséget érintenek az eltávolított eszközök.",
      "sos": "{{count}} SOS-kézbesítési vagy megbízható eszköz függőséget érintenek az eltávolított eszközök. A biztonsági jogkör kézi újrajóváhagyást igényel.",
      "sos_one": "{{count}} SOS-kézbesítési vagy megbízható eszköz függőséget érintenek az eltávolított eszközök. A biztonsági jogkör kézi újrajóváhagyást igényel."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Helyreállítás előnézete",
        "package": "Titkosított csomag importálása",
        "export": "Titkosított csomag exportálása",
        "apply": "Egyező bejegyzések visszaállítása",
        "raw": "Nyers tároló és kulcs visszaállítása",
        "download": "Titkosított csomag letöltése"
      },
      "title": "Ujjlenyomat-tároló helyreállítása",
      "raw": {
        "vault": "Nyers ujjlenyomat-tároló fájlja",
        "key": "Nyers ujjlenyomat-tárolókulcs fájlja"
      },
      "package": {
        "file": "Titkosított helyreállítási csomag",
        "passphrase": "Helyreállítási csomag jelmondata",
        "newPassphrase": "Új helyreállítási csomag jelmondata"
      },
      "errors": {
        "fileRequired": "Válassza ki az összes szükséges helyreállítási fájlt.",
        "fileTooLarge": "Az ujjlenyomat-helyreállítási fájlok legfeljebb 4 MB-osak lehetnek."
      },
      "preview": "Egyező: {{matched}}, ütközés: {{conflicts}}, figyelmen kívül hagyva: {{ignored}}.",
      "exported": "A titkosított ujjlenyomat-helyreállítási csomag letöltve.",
      "acknowledgement": "Tudomásul veszem, hogy ez a művelet újrahasználható modul-hitelesítési anyagot kezel.",
      "description": "Az újrahasználható Grow-modul hitelesítési anyagot a szokásos hordozható biztonsági mentésektől külön állítja helyre.",
      "restored": "A hiányzó egyező tárolóbejegyzések visszaállítva. Minden érintett olvasónak most friss élő ellenőrzésre van szüksége.",
      "warning": "Ez az anyag védett ujjlenyomat-modulokat hatalmazhat fel. Az exportált csomagokat tárolja offline, és soha ne tegye őket diagnosztikába vagy szokásos biztonsági mentésbe."
    },
    "mqttWizard": {
      "title": "MQTT-érzékelő hozzáadása",
      "steps": {
        "confirm": "Megerősítés",
        "details": "Név",
        "done": "Kész",
        "listen": "Figyelés",
        "ecosystem": "Eszköztípus",
        "import": "Eszközök kiválasztása",
        "test": "Teszt",
        "protect": "Védelem"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Egy rtl_433 rádióvevő által fogadott érzékelők."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly ajtó-, ablak- és mozgásérzékelők, valamint Shelly bemenetek."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Ajtóhoz, ablakhoz vagy mozgásérzékelő-érintkezőhöz kötött Tasmota kapcsolók és bemenetek."
        },
        "generic": {
          "name": "Egyéb eszköz",
          "description": "Bármilyen más eszköz: adja meg a figyelendő topicot."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-érzékelők a Zigbee2MQTT-n keresztül. Mindet egyszerre is importálhatja."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Tasmotát futtató Sonoff RF Bridge által fogadott 433 MHz-es érzékelők."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "MQTT-re publikáló ESPHome binary sensorok."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "OpenMQTTGateway által fogadott 433 MHz-es érzékelők."
        }
      },
      "fields": {
        "device": "Eszköz",
        "topic": "Topic",
        "code": "Kód",
        "sensorType": "Érzékelő típusa",
        "name": "Név",
        "sensorId": "Érzékelőazonosító",
        "stateField": "Állapotmező",
        "health": "Állapotjelentés",
        "learnTopic": "Figyelendő topic",
        "baseTopicHelp": "Általában zigbee2mqtt.",
        "baseTopic": "Zigbee2MQTT alap topic",
        "sensorIdHelp": "Kisbetűk, számok és aláhúzásjelek.",
        "learnTopicHelp": "Például home/garage/#. A teljes brokerre vonatkozó helyettesítő karakter nem engedélyezett.",
        "protection": "Védelem",
        "advanced": "Haladó"
      },
      "actions": {
        "listen": "Figyelés indítása",
        "stop": "Leállítás",
        "back": "Vissza",
        "next": "Tovább",
        "add": "Érzékelő hozzáadása",
        "refresh": "Frissítés",
        "useSecondCode": "Használat",
        "finish": "Befejezés",
        "saving": "Mentés…",
        "addAnother": "Újabb hozzáadása",
        "listenAgain": "Újra figyelés",
        "importDevices": "Eszközök importálása",
        "importSelected": "{{count}} importálása",
        "importSelected_one": "{{count}} importálása",
        "swap": "A két érték felcserélése",
        "advanced": "Beállítás inkább kézzel",
        "turnOnInput": "MQTT-érzékelőbemenet bekapcsolása",
        "walkTest": "Teljes bejárásos teszt futtatása"
      },
      "values": {
        "open": "Nyitva",
        "closed": "Zárva",
        "detected": "Észlelve",
        "clear": "Nincs észlelés",
        "active": "Aktív",
        "inactive": "Inaktív",
        "wet": "Nedves",
        "dry": "Száraz"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "nincs",
        "tamper": "szabotázs",
        "signal": "jel",
        "battery": "akkumulátor"
      },
      "badges": {
        "likely": "Legvalószínűbb",
        "alreadyAdded": "Már hozzáadva",
        "bothStates": "Mindkét állapot látva",
        "messages": "{{count}} üzenet",
        "messages_one": "{{count}} üzenet"
      },
      "codeLabel": "Kód: {{code}}",
      "errors": {
        "nameRequired": "Adjon meg nevet.",
        "unknown_preset": "Ismeretlen eszköztípus.",
        "invalid_topic": "A topic érvénytelen.",
        "nothingSelected": "Válasszon legalább egy eszközt.",
        "topic_required": "Adja meg a figyelendő topicot.",
        "invalid_base_topic": "Az alap topic érvénytelen.",
        "sensor_id_exists": "Ilyen azonosítóval már létezik érzékelő.",
        "generic": "Az MQTT-érzékelőt nem sikerült beállítani.",
        "noActiveValue": "A kiváltott állapothoz nem rögzítettünk értéket.",
        "binding_overlap": "Egy másik érzékelő már használja ezt a topicot és értéket.",
        "idFormat": "Az érzékelőazonosítóhoz használjon kisbetűket, számokat és aláhúzásjeleket.",
        "topic_too_broad": "Ez a topic a teljes brokert figyelné. Használjon szűkebb topicot.",
        "mqtt_unavailable": "Az MQTT-híd nem fut. Először kapcsolja be az MQTT-hidat az MQTT-kezelőben.",
        "zigbee2mqtt_devices_unavailable": "A Zigbee2MQTT nem válaszolt. Ellenőrizze az alap topicot, és hogy fut-e a Zigbee2MQTT.",
        "mqtt_bridge_off": "Az MQTT-érzékelőbemenet ki van kapcsolva. Előbb kapcsolja be.",
        "unknown_zone": "Ez a zóna már nem létezik. Válasszon másikat.",
        "invalid_protection": "Válassza ki, hogyan védje az érzékelő az otthonát.",
        "ha_mqtt_not_set_up": "A Home Assistant MQTT-integrációja nincs beállítva. Először adja hozzá a Beállítások → Eszközök és szolgáltatások alatt.",
        "broker_disconnected": "A Home Assistant nincs csatlakoztatva az MQTT brokerhez. Ellenőrizze a brokert és az MQTT-integrációt."
      },
      "listenEnded": "A figyelés leállt",
      "confirmed": "Mindkét állapot megerősítve.",
      "waiting": "Várakozás az érzékelőre…",
      "done": "{{count}} érzékelő hozzáadva.",
      "done_one": "{{count}} érzékelő hozzáadva.",
      "listening": "Figyelés… még {{seconds}} mp",
      "autoClears": "{{seconds}} mp után magától visszaáll",
      "loadingDevices": "A Zigbee2MQTT eszközlistájának olvasása…",
      "noDevices": "Nem található támogatott Zigbee2MQTT-érzékelő.",
      "willTurnOnInput": "Az MQTT-érzékelőbemenet mentéskor bekapcsol.",
      "nothingHeard": "Semmit nem hallottunk. Ellenőrizze az eszköztípust, és figyeljen újra.",
      "triggerNow": {
        "openmqttgateway": "Most váltsa ki az érzékelőt: nyissa ki az ajtót, vagy nyomja meg a távirányító gombját.",
        "rtl_433": "Most váltsa ki az érzékelőt: nyissa ki az ajtót, vagy nyomja meg a távirányító gombját.",
        "generic": "Most váltsa ki az érzékelőt. Az üzenetet küldő eszközök alább jelennek meg.",
        "tasmota": "Most váltsa ki az érzékelőt: nyissa ki az ajtót vagy ablakot, vagy nyomja meg a gombot.",
        "esphome": "Most váltsa ki az érzékelőt: nyissa ki az ajtót vagy ablakot, vagy sétáljon el a mozgásérzékelő mellett.",
        "shelly": "Most váltsa ki az érzékelőt: nyissa ki az ajtót vagy ablakot, vagy sétáljon el a mozgásérzékelő mellett.",
        "zigbee2mqtt": "Most váltsa ki az érzékelőt: nyissa ki az ajtót vagy ablakot, sétáljon a mozgásérzékelő előtt, vagy nyomja meg a gombot.",
        "tasmota_rf": "Most váltsa ki az érzékelőt: nyissa ki az ajtót, vagy nyomja meg a távirányító gombját. Az RF érzékelők többször megismétlik a kódjukat; ez normális."
      },
      "unconfirmedNote": "Csak az egyik állapotot láttuk. Folytathatja, de előbb ellenőrizze az értékeket.",
      "inputOff": "Az MQTT-érzékelőbemenet ki van kapcsolva, ezért az MQTT-érzékelők még nem érhetik el a riasztót.",
      "doOpposite": "Most tegye az ellenkezőjét (zárja be az ajtót vagy ablakot), hogy a RUBISE mindkét állapotot megerősíthesse.",
      "ecosystemIntro": "Honnan küldi az érzékelő az MQTT-üzeneteit? A RUBISE kitölti helyette a topicot és az értékeket.",
      "importIntro": "Válassza ki a hozzáadandó érzékelőket. Mindegyiknél automatikusan beállítja az állapotmezőt, a nyitott/zárt értékeket, az elérhetőséget és az akkumulátort.",
      "secondCode": "Egy másik kód ({{code}}) érkezett közvetlenül ez után. Ha ez ajtóérzékelő külön nyitott és zárt kóddal, használja zárt kódként.",
      "readiness": {
        "blocked": {
          "input": "Az MQTT-érzékelőbemenet ki van kapcsolva, ezért az MQTT-érzékelők még nem érhetik el a riasztót.",
          "broker": "A Home Assistant jelenleg nem éri el az MQTT brokert.",
          "haMqtt": "A Home Assistant MQTT-integrációja még nincs beállítva, ezért a RUBISE nem hall egyetlen MQTT-eszközt sem."
        },
        "haMqtt": {
          "fix": "MQTT beállítása",
          "label": "Home Assistant MQTT-integráció",
          "help": "Adja hozzá az MQTT-integrációt (például a Mosquitto broker kiegészítővel) a Beállítások → Eszközök és szolgáltatások alatt."
        },
        "title": "Mielőtt elkezdi",
        "broker": {
          "fix": "MQTT-beállítások megnyitása",
          "label": "Csatlakoztatva az MQTT brokerhez",
          "help": "Ellenőrizze, hogy a broker fut-e, és az MQTT-integráció címe, felhasználóneve és jelszava helyes-e."
        },
        "input": {
          "label": "RUBISE MQTT-érzékelőbemenet",
          "help": "Bekapcsolja az MQTT-hidat és az érzékelőnkénti kötéseket."
        },
        "allReady": "Az MQTT csatlakoztatva van, és az érzékelőbemenet be van kapcsolva."
      },
      "test": {
        "waiting": "Várakozás az érzékelőre…",
        "message": "egy üzenet",
        "received": "Fogadva: {{state}}",
        "policyOff": "Élesítve figyelmen kívül hagyva: {{modes}}.",
        "policyInstant": "{{mode}}: a riasztó azonnal megszólal.",
        "trigger": {
          "moment": "Most váltsa ki egyszer. A RUBISE itt megmutatja, amikor meghallja.",
          "stateful": "Most nyissa ki és csukja be egyszer. A RUBISE itt megmutatja, amikor meghallja."
        },
        "policyNotify": "Bármikor értesíti ezt: {{group}}, és soha nem szólaltatja meg a riasztót.",
        "policyDelay": "{{mode}}: {{seconds}} mp van a hatástalanításra, mielőtt a riasztó megszólal.",
        "triggerMany": "Váltsa ki az egyes érzékelőket egyszer. Mindegyik pipát kap, amikor a RUBISE meghallja.",
        "sensorAlertsOn": "Az Érzékelőjelzések ki voltak kapcsolva, és most be vannak kapcsolva, így veszélyjelző értesítések küldhetők."
      },
      "protect": {
        "none": "Nincs zóna",
        "suggested": "Javasolt",
        "notify": "Értesítsen bármikor",
        "noAlarmType": "A gombok és távirányítók soha nem szólaltatják meg a riasztót; használja őket a Receptekben.",
        "noneHelp": "Nem ajánlott: az érzékelő minden élesítési módban számít, az adott mód saját belépési késleltetésével.",
        "noneWarning": "Zóna nélkül ez az érzékelő minden élesítési módban aktív: {{summary}}.",
        "noTargets": "Senki sincs még ebben: {{group}}, ezért az értesítések nem érnének el senkit. Adjon hozzá telefont az Értesítésekben.",
        "notifyHelp": "Soha nem szólaltatja meg a riasztót. Minden kiváltáskor értesítést küld ide: {{group}}, élesítve vagy sem.",
        "introHazard": "A füst-, szivárgás- és CO-érzékelők általában bármikor értesítik, ahelyett hogy a betörésriasztót szólaltatnák meg.",
        "intro": "Hogyan védje ez az érzékelő az otthonát? Az egyes választások alatti sor megmutatja, mit tesz az egyes élesítési módokban."
      }
    },
    "zonePolicy": {
      "off": "Ki",
      "instant": "Azonnali",
      "delay": "{{seconds}} mp a hatástalanításig",
      "unassignedWarning": "Nincs zóna: minden élesítési módban aktív, az adott mód saját késleltetésével. Válasszon zónát a Zónákban.",
      "autoZone": "A RUBISE a következő zónába tette ezt az érzékelőt, amikor először jelzett: {{sensor}} → {{zone}}.",
      "changeZone": "Zóna módosítása"
    }
  },
  "history": {
    "title": "Riasztási előzmények",
    "subtitle": "Eseménynapló · érzékelőtevékenység · újrajátszás",
    "panelFailed": "A Riasztási előzmények panel betöltése sikertelen",
    "loading": "Betöltés...",
    "failedToLoad": "A betöltés sikertelen",
    "failedToLoadData": "Az adatok betöltése sikertelen",
    "retry": "Újra",
    "refresh": "Frissítés",
    "csvLabel": "CSV",
    "exportCsv": "Exportálás CSV-ként",
    "print": "Nyomtatás",
    "choosePrint": "Válassza ki, mit nyomtasson",
    "theme": "Téma",
    "noDataTitle": "Még nincs adat",
    "noDataDetail": "Az események itt jelennek meg, ahogy a riasztórendszert használják.",
    "newActivity": "Új riasztási tevékenységet észleltünk",
    "dismiss": "Elvetés",
    "tabs": {
      "timeline": "Idővonal",
      "timelineShort": "Idő",
      "alarms": "Riasztások",
      "alarmsShort": "Riasz.",
      "sensors": "Érzékelők",
      "sensorsShort": "Érz.",
      "users": "Felhasználók",
      "usersShort": "Felh.",
      "heatmap": "Hőtérkép",
      "heatmapShort": "Hő",
      "maintenance": "Karbantartás",
      "maintenanceShort": "Karb."
    },
    "date": {
      "today": "Ma"
    },
    "common": {
      "unknown": "Ismeretlen",
      "unknownMode": "Ismeretlen mód",
      "unknownSensor": "Ismeretlen érzékelő",
      "unknownAction": "ismeretlen művelet",
      "eventSingular": "{{count}} esemény",
      "eventSingular_one": "{{count}} esemény",
      "eventPlural": "{{count}} esemény",
      "eventPlural_one": "{{count}} esemény",
      "triggerSingular": "{{count}} kiváltás",
      "triggerSingular_one": "{{count}} kiváltás",
      "triggerPlural": "{{count}} kiváltás",
      "triggerPlural_one": "{{count}} kiváltás",
      "itemSingular": "{{count}} egyező elem",
      "itemSingular_one": "{{count}} egyező elem",
      "itemPlural": "{{count}} egyező elem",
      "itemPlural_one": "{{count}} egyező elem",
      "itemForDaySingular": "{{count}} egyező elem erre a napra",
      "itemForDaySingular_one": "{{count}} egyező elem erre a napra",
      "itemForDayPlural": "{{count}} egyező elem erre a napra",
      "itemForDayPlural_one": "{{count}} egyező elem erre a napra",
      "noEvents": "Nincs esemény"
    },
    "themes": {
      "light": "Világos",
      "dark": "Sötét",
      "system": "Rendszer"
    },
    "themeFamilies": {
      "current": "Jelenlegi téma",
      "blue": "Kék / Alapértelmezett",
      "noir": "Noir",
      "red": "Piros",
      "gold": "Arany",
      "green": "Zöld",
      "pink": "Rózsaszín",
      "barebones": "Minimál"
    },
    "modes": {
      "disarmed": "Hatástalanítva",
      "armed_home": "Otthon",
      "armed_away": "Távol",
      "armed_night": "Éjszaka",
      "armed_vacation": "Szabadság",
      "armed_custom_bypass": "Egyéni kihagyás",
      "triggered": "Riasztás",
      "pending": "Függőben",
      "arming": "Élesítés folyamatban"
    },
    "contexts": {
      "instant": "Azonnali",
      "triggered": "Riasztás"
    },
    "results": {
      "success": "sikeres",
      "failure": "sikertelen",
      "blocked": "blokkolva",
      "warn": "figyelmeztetés",
      "cancelled": "megszakítva"
    },
    "actions": {
      "arm_home": "Élesítés otthon",
      "arm_away": "Élesítés távol",
      "arm_night": "Élesítés éjszaka",
      "arm_vacation": "Élesítés szabadság",
      "arm_custom_bypass": "Élesítés egyéni kihagyással",
      "disarm": "Hatástalanítás",
      "set_pin": "PIN beállítása",
      "set_delays": "Késleltetések beállítása",
      "failed_pin": "Sikertelen PIN",
      "locked_out": "Rendszerzárolás",
      "locked": "Elutasítva (a rendszer zárolva)",
      "command_pin_cancelled": "PIN-megadás megszakítva",
      "history_purge_recoverable": "Előzmények törölve",
      "history_cleanup": "Előzmények tisztítása",
      "history_restore": "Előzmények visszaállítva",
      "history_recovery_deleted": "Helyreállítási pillanatkép törölve",
      "history_settings_update": "Előzménybeállítások frissítve",
      "armed_with_open_sensors": "Élesítve nyitott érzékelőkkel",
      "entry_delay_started": "Belépési késleltetés elindult",
      "configuration_updated": "Konfiguráció frissítve",
      "configuration_auto_configured": "Érzékelő automatikusan beállítva",
      "configuration_created": "Konfigurációs elem létrehozva",
      "configuration_deleted": "Konfigurációs elem törölve",
      "tag_run": "Címke használva"
    },
    "timeline": {
      "filters": {
        "trigger": "Riasztás kiváltása",
        "trigger_event": "Kiváltó érzékelő",
        "sensor": "Érzékelőesemény",
        "user": "Élesítés / hatástalanítás",
        "system": "Rendszer"
      },
      "types": {
        "trigger": "Riasztás kiváltása",
        "trigger_event": "Kiváltó érzékelő",
        "sensor": "Érzékelőesemény",
        "user": "Felhasználói művelet",
        "system": "Rendszeresemény"
      },
      "openCalendar": "Naptár megnyitása",
      "calendar": "Naptár",
      "noMatchingEvents": "Egyetlen esemény sem felel meg a jelenlegi szűrőknek.",
      "replay": "Újrajátszás",
      "session": "Munkamenet",
      "details": {
        "mode": "Mód",
        "sensor": "Érzékelő",
        "events": "Események",
        "closed": "Zárva",
        "zone": "Zóna",
        "context": "Környezet",
        "id": "Azonosító",
        "type": "Típus",
        "event": "Esemény",
        "state": "Állapot",
        "time": "Idő",
        "user": "Felhasználó",
        "action": "Művelet",
        "result": "Eredmény",
        "details": "Részletek"
      }
    },
    "alarms": {
      "noTriggers": "Még nincs rögzített riasztáskiváltás.",
      "noSubEvents": "Nincs rögzített részesemény."
    },
    "sensors": {
      "noActivity": "Még nincs rögzített érzékelőtevékenység."
    },
    "users": {
      "noActivity": "Még nincs rögzített felhasználói tevékenység.",
      "correctPinLockout": "Helyes PIN – zárolás érvényesítve",
      "failedAttemptBefore": "{{count}} sikertelen kísérlet a helyes kód előtt",
      "failedAttemptBefore_one": "{{count}} sikertelen kísérlet a helyes kód előtt",
      "failedAttemptsBefore": "{{count}} sikertelen kísérlet a helyes kód előtt",
      "failedAttemptsBefore_one": "{{count}} sikertelen kísérlet a helyes kód előtt",
      "timestamp": "Időbélyeg",
      "userId": "Felhasználóazonosító",
      "details": "Részletek",
      "pinEntered": "Megadott PIN",
      "digits": "{{count}} számjegy",
      "digits_one": "{{count}} számjegy",
      "note": "Megjegyzés",
      "validPinRejected": "Érvényes PIN elutasítva – rendszerzárolás aktív",
      "unknown": "Ismeretlen",
      "pinFailures": "PIN-hibák",
      "episode": "{{number}}. epizód",
      "attemptSingular": "{{count}} kísérlet",
      "attemptSingular_one": "{{count}} kísérlet",
      "attemptPlural": "{{count}} kísérlet",
      "attemptPlural_one": "{{count}} kísérlet",
      "lockedDuration": "zárolva: {{duration}}",
      "noLockout": "nincs zárolás",
      "failedAttempts": "Sikertelen kísérletek",
      "systemLocked": "A rendszer zárolva",
      "duringLockout": "Zárolás alatt",
      "correctPin": "Helyes PIN",
      "accessRejected": "Hozzáférés elutasítva",
      "correctPinBadge": "HELYES PIN"
    },
    "heatmap": {
      "noData": "Nincs érzékelőadat a hőtérképhez.",
      "activeSensors": "Aktív érzékelők",
      "events": "Események",
      "anomalies": "Rendellenességek",
      "days": "{{count}} nap",
      "days_one": "{{count}} nap",
      "sensor": "Érzékelő",
      "eventSingular": "{{count}} esemény",
      "eventSingular_one": "{{count}} esemény",
      "eventPlural": "{{count}} esemény",
      "eventPlural_one": "{{count}} esemény",
      "noEvents": "nincs esemény",
      "anomaly": "Rendellenesség",
      "lastSeen": "Utoljára látva",
      "avgInterval": "Átlagos időköz",
      "samples": "Minták",
      "pattern": "Minta",
      "activeDays": "Aktív napok",
      "totalEvents": "Összes esemény",
      "stateBreakdown": "Állapotok szerinti bontás",
      "lessThanOneDay": "< 1 nap",
      "avgDays": "{{count}} nap",
      "avgDays_one": "{{count}} nap",
      "inRange": "{{count}} a tartományban",
      "inRange_one": "{{count}} a tartományban",
      "activeInRange": "Aktív a tartományban",
      "trackedAnalytics": "Követett elemzések",
      "hiddenRows": "Rejtett sorok",
      "showAllAnalytics": "Minden elemzési sor megjelenítése",
      "showAllAnalyticsHelp": "A követett elemzési sorokat is belefoglalja, akkor is, ha az érzékelőnek nem volt tevékenysége a kiválasztott tartományban.",
      "hide": "Elrejtés",
      "hideFromHeatmap": "Elrejtés a hőtérképről",
      "noActivityInRange": "Egyetlen érzékelőnek sem volt tevékenysége a kiválasztott {{days}} napos tartományban. A régebbi követett érzékelők áttekintéséhez használja a Minden elemzési sor megjelenítése lehetőséget.",
      "status": {
        "current": "Jelenlegi",
        "inactive": "Inaktív",
        "removed": "Eltávolítva",
        "history_only": "Csak előzmény",
        "analytics_only": "Csak elemzés",
        "hidden": "Rejtett"
      }
    },
    "calendar": {
      "previousMonth": "Előző hónap",
      "nextMonth": "Következő hónap",
      "close": "Bezárás",
      "latest": "Legutóbbi",
      "activeDaySingular": "{{count}} aktív nap ebben a hónapban",
      "activeDaySingular_one": "{{count}} aktív nap ebben a hónapban",
      "activeDayPlural": "{{count}} aktív nap ebben a hónapban",
      "activeDayPlural_one": "{{count}} aktív nap ebben a hónapban",
      "noActivityThisMonth": "Ebben a hónapban nincs tevékenység",
      "jumpHere": "{{date}} – ugrás ide",
      "weekdays": {
        "su": "V",
        "mo": "H",
        "tu": "K",
        "we": "Sze",
        "th": "Cs",
        "fr": "P",
        "sa": "Szo",
        "mon": "Hét",
        "tue": "Ked",
        "wed": "Sze",
        "thu": "Csü",
        "fri": "Pén",
        "sat": "Szo",
        "sun": "Vas"
      }
    },
    "replay": {
      "title": "Újrajátszás mód",
      "stop": "Leállítás",
      "noEvents": "Nincs újrajátszható esemény."
    },
    "printDialog": {
      "title": "{{title}} nyomtatása",
      "description": "A nyomtatási előnézet elkészítése előtt válassza ki a belefoglalandó napokat és elemtípusokat.",
      "allDays": "Minden nap",
      "latest7": "Legutóbbi 7 nap",
      "latest30": "Legutóbbi 30 nap",
      "clearDays": "Napok törlése",
      "allTypes": "Minden {{type}}",
      "clearTypes": "{{type}} törlése",
      "daysHelp": "Szűkítse az archívumot pontosan azokra a dátumokra, amelyeket tényleg papíron szeretne.",
      "typesHelp": "Csak azokat a sorkategóriákat tartsa meg, amelyek számítanak ehhez a jelentéshez.",
      "noFilters": "Ez a lap jelenleg nem kínál további nyomtatási szűrőket, ezért a teljes nézet kerül nyomtatásra.",
      "cancel": "Mégse",
      "print": "Nyomtatás",
      "defaultRecentNote": "Alapértelmezés szerint a legutóbbi 7 nap van kiválasztva, hogy a nyomtatási előnézet könnyű maradjon. Váltson minden napra, amikor a teljes archívumra van szüksége.",
      "allRowsSummary": "A jelenlegi lap összes sora",
      "allDaysSummary": "minden nap",
      "allTypesSummary": "minden elemtípus",
      "unableToPrepare": "A nyomtatási szűrők előkészítése sikertelen",
      "printFailed": "A nyomtatás sikertelen",
      "noDataForView": "Ehhez a nézethez nincs adat.",
      "documentTitle": "Riasztási előzmények – {{title}}",
      "eventLog": "RUBISE Home Alarm eseménynapló",
      "printed": "Nyomtatva: {{time}}",
      "rows": "Sorok: {{count}}",
      "rows_one": "Sorok: {{count}}",
      "footer": "A RUBISE Home Alarm Előzmények panelje generálta."
    },
    "printDatasets": {
      "timeline": "Idővonal",
      "alarms": "Riasztások",
      "sensors": "Érzékelők",
      "users": "Felhasználók",
      "heatmap": "Hőtérkép ({{days}} nap)",
      "days": "Napok",
      "itemTypes": "Elemtípusok",
      "timelineItemTypes": "Idővonal elemtípusai",
      "alarmItemTypes": "Riasztási elemtípusok",
      "sensorEventTypes": "Érzékelőesemény-típusok",
      "userActionTypes": "Felhasználói művelettípusok",
      "daysColumns": "Napok / oszlopok",
      "sensorStatus": "Érzékelők állapota",
      "triggerSummary": "Kiváltási összefoglaló",
      "anomalySensors": "Rendellenes érzékelők",
      "activeSensors": "Aktív érzékelők",
      "idleSensors": "Tétlen érzékelők",
      "statusAnomaly": "Rendellenesség",
      "statusActive": "Aktív",
      "statusIdle": "Tétlen"
    },
    "csv": {
      "ts": "Időbélyeg",
      "type": "Típus",
      "title": "Cím",
      "start": "Kezdés",
      "mode": "Mód",
      "initialSensor": "Kezdeti érzékelő",
      "eventTs": "Esemény időbélyege",
      "eventSensor": "Eseményérzékelő",
      "zone": "Zóna",
      "context": "Környezet",
      "day": "Nap",
      "sensorId": "Érzékelőazonosító",
      "sensorName": "Érzékelő neve",
      "sensorType": "Érzékelő típusa",
      "event": "Esemény",
      "state": "Állapot",
      "userId": "Felhasználóazonosító",
      "userName": "Felhasználó neve",
      "action": "Művelet",
      "result": "Eredmény",
      "details": "Részletek",
      "time": "Idő",
      "sensor": "Érzékelő",
      "id": "Azonosító",
      "total": "Összesen",
      "lastSeen": "Utoljára látva",
      "status": "Állapot"
    },
    "maintenance": {
      "title": "Előzmények karbantartása",
      "description": "Tisztítsa meg a régi tevékenységet, kezelje a megőrzést, és állítsa vissza a legutóbbi karbantartási módosításokat. Az Idővonal marad a fő előzménynézet.",
      "adminPin": "Rendszergazdai PIN",
      "retention": {
        "title": "Megőrzési szabályzat",
        "description": "Válassza ki, mennyi ideig őrizze meg a RUBISE a látható előzményeket és a helyreállítási pillanatképeket. A megőrzés 30 napnál vagy többnél van lezárva, kivéve hogy a biztonsági események a -1 értékkel örökre megőrizhetők.",
        "security": "Biztonsági események megőrzési napjai",
        "foreverHint": "Használja a -1-et a biztonsági események örökre való megőrzéséhez. Bármely más érték legalább 30 napra van beállítva.",
        "sensorActivity": "Érzékelőtevékenység megőrzési napjai",
        "heatmap": "Hőtérkép-elemzések megőrzési napjai",
        "recovery": "Visszaállítható törlés napjai",
        "minimumHelp": "Legalább 30 nap.",
        "recoveryHelp": "Legalább 30 nap. A helyreállítási pillanatképek ebből a megőrzési szabályzatból lejárnak, és itt nem törölhetők kézzel.",
        "flushInterval": "Előzmények mentése ennyi időnként (másodperc)",
        "flushIntervalHelp": "2–60 másodperc; alapértelmezés 10. Áramkimaradás esetén a nem mentett tájékoztató előzmények elveszhetnek. A biztonsági számlálók és átvételi elismervények azonnal mentődnek.",
        "mergeInterval": "Előzmények egyesítése ennyi időnként (perc)",
        "mergeIntervalHelp": "1–1440 perc; alapértelmezés 15. A naplómentések az egyesítések alatt is folytatódnak.",
        "rfLearningHelp": "Ezek az időközök az RF-tanulásra is vonatkoznak. Az előzmények megőrzése nem törli az RF-tanítási adatokat."
      },
      "counts": {
        "visibleEvents": "Látható események",
        "alarmTriggers": "Riasztáskiváltások",
        "sensorActivity": "Érzékelőtevékenység",
        "sensorProfiles": "Érzékelőprofilok",
        "visible_events": "Látható események",
        "activity_days": "Tevékenységnapok",
        "activity_events": "Tevékenységi események",
        "user_activity_days": "Felhasználói tevékenység napjai",
        "user_events": "Felhasználói események",
        "alarm_triggers": "Riasztáskiváltások",
        "alarm_trigger_events": "Kiváltási események",
        "sensor_stats": "Érzékelőprofilok",
        "activity_sessions": "Tevékenységi munkamenetek",
        "heatmap_analytics": "Hőtérkép-elemzések",
        "security_events": "Biztonsági események",
        "internalDiagnostics": "Belső diagnosztika"
      },
      "scopes": {
        "sensorActivity": "Érzékelőtevékenység",
        "sensorActivityHelp": "Eltávolítja a régi érzékelőtevékenységi sorokat az Idővonalról és az Érzékelőkből.",
        "heatmapAnalytics": "Hőtérkép-elemzések",
        "heatmapAnalyticsHelp": "Eltávolítja a régi érzékelőprofil-elemzéseket a Hőtérképről.",
        "securityEvents": "Biztonsági események",
        "securityEventsHelp": "Tartalmazza a riasztáskiváltásokat és a felhasználói/rendszergazdai auditsorokat. Csak tudatos karbantartáshoz használja."
      },
      "cleanup": {
        "title": "Tisztítási segéd",
        "description": "Tisztítás előtt tekintse meg az előnézetben a régi rekordokat. Mielőtt bármit eltávolítana, helyreállítási pillanatkép készül.",
        "olderThan": "Az ennyi napnál régebbi rekordok eltávolítása",
        "securityWarning": "A biztonsági előzmények auditérzékenyek. Csak akkor foglalja bele, ha szándékosan szeretné megtisztítani a régi riasztási és felhasználói rekordokat.",
        "confirmSecurity": "Tudomásul veszem, hogy ez a tisztítás biztonsági eseményeket is tartalmaz.",
        "olderThanHelp": "Legalább 14 nap. Először nézze meg az előnézetet, hogy pontosan lássa, mi lesz eltávolítva.",
        "fullWarning": "Ez a tisztítás eltávolítaná az összes jelenleg látható Előzményt. Csak akkor használja, ha tudatosan törléshez hasonló tisztítást szeretne.",
        "confirmFull": "Tudomásul veszem, hogy ez a tisztítás eltávolítja az összes jelenleg látható Előzményt."
      },
      "purge": {
        "title": "Visszaállítható törlés",
        "description": "Azonnal törli a látható Előzményeket, miközben a beállított helyreállítási ablakra helyreállítási pillanatképet tart.",
        "warning": "Ez azonnal elrejti a jelenlegi Előzmények panel adatait. Ideiglenesen helyreállítási pillanatkép marad, hogy visszaállíthassa erről a lapról.",
        "confirm": "Tudomásul veszem, hogy ez most törli a látható Előzményeket.",
        "confirmHelp": "A helyreállítási pillanatkép elérhető marad, amíg a megőrzési szabályzat le nem járatja.",
        "quotaTitle": "Havi törlési korlát",
        "quotaHelp": "Ebben a hónapban ({{month}}) {{remaining}} / {{limit}} visszaállítható törlés maradt.",
        "quotaBlocked": "A havi visszaállítható törlési korlát elérve. Az új törlési pillanatképek a következő hónapig blokkoltak."
      },
      "preview": {
        "title": "Előnézet",
        "cutoff": "{{total}} elemet érintene a(z) {{days}} napnál régebbi rekordok esetén.",
        "total": "{{total}} elemet érintene."
      },
      "recovery": {
        "title": "Helyreállítási pillanatképek",
        "description": "A pillanatképek a visszaállítható törlés vagy tisztítás előtt készülnek, és automatikusan lejárnak.",
        "snapshotTitle": "Pillanatkép: {{id}}",
        "created": "Létrehozva: {{time}}",
        "expires": "Lejár: {{time}}",
        "empty": "Nincs elérhető helyreállítási pillanatkép.",
        "additiveHelp": "A visszaállítás additív: a helyreállított sorokat egyesíti a jelenlegi Előzményekkel, az újabb bejegyzések cseréje nélkül.",
        "retentionManagedHelp": "A pillanatképeket csak a megőrzési szabályzat távolítja el, nem ez a karbantartási felület."
      },
      "actions": {
        "saveSettings": "Megőrzési beállítások mentése",
        "previewCleanup": "Tisztítás előnézete",
        "runCleanup": "Tisztítás futtatása",
        "previewPurge": "Törlés előnézete",
        "purgeVisible": "Látható előzmények törlése",
        "restoreMerge": "Visszaállítás egyesítéssel",
        "restoreReplace": "Visszaállítás felülírással",
        "deleteSnapshot": "Pillanatkép törlése",
        "restoreSnapshot": "Pillanatkép visszaállítása"
      },
      "messages": {
        "settingsSaved": "Az előzménybeállítások mentve.",
        "purgeComplete": "A látható előzmények törölve, a helyreállítás elérhető.",
        "cleanupComplete": "Az előzmények tisztítása befejeződött.",
        "restoreComplete": "A helyreállítási pillanatkép visszaállítva.",
        "snapshotDeleted": "A helyreállítási pillanatkép törölve.",
        "heatmapSensorUnhidden": "A hőtérkép sora visszaállítva."
      },
      "errors": {
        "noHass": "A Home Assistant API nem áll készen.",
        "loadFailed": "Az előzmények karbantartási adatainak betöltése sikertelen.",
        "saveFailed": "Az előzménybeállítások mentése sikertelen.",
        "previewFailed": "A karbantartási művelet előnézete sikertelen.",
        "purgeFailed": "A látható előzmények törlése sikertelen.",
        "cleanupFailed": "A tisztítás futtatása sikertelen.",
        "restoreFailed": "A helyreállítási pillanatkép visszaállítása sikertelen.",
        "deleteFailed": "A helyreállítási pillanatkép törlése sikertelen.",
        "heatmapDisplayFailed": "A hőtérkép megjelenítési beállításainak frissítése sikertelen."
      },
      "adminPinAction": "Rendszergazdai PIN a védett műveletekhez",
      "adminPinActionHelp": "Szükséges a beállítások mentéséhez, a tisztítás futtatásához, a látható előzmények törléséhez vagy a pillanatképek visszaállításához. Az előnézeti műveletekhez nem kell PIN.",
      "pinRequired": "Adjon meg rendszergazdai PIN-t a védett művelet futtatásához.",
      "heatmapDisplay": {
        "title": "Hőtérkép megjelenítése",
        "description": "Kezelje, mely elemzési sorok jelenjenek meg a Hőtérképen az előzmények vagy az érzékelőelemzések törlése nélkül.",
        "explanation": "A Hőtérkép most alapértelmezés szerint a kiválasztott tartományban tevékenységet mutató érzékelőket jeleníti meg. A rejtett sorok csak a megjelenítésből vannak elrejtve; a riasztási előzmények és a hőtérkép-elemzések elérhetők maradnak, amíg a megőrzési tisztítás el nem távolítja őket.",
        "analyticsRetentionHelp": "A Hőtérkép-elemzések megőrzését a fenti megőrzési szabályzat szabályozza, és független a 7/14/30 napos Hőtérkép-nézettartománytól.",
        "hiddenTitle": "Rejtett hőtérkép-sorok",
        "hiddenEmpty": "Nincs elrejtett hőtérkép-sor.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Megjelenítés"
      }
    },
    "appearancePreview": {
      "alarm": "Riasztás kiváltása",
      "sensor": "Érzékelőtevékenység",
      "user": "Felhasználói művelet",
      "title": "Megjelenés előnézete"
    },
    "eventColorModes": {
      "themed": "Igazodás a kiválasztott témához",
      "semantic": "Kategóriaszínek megtartása"
    },
    "appearance": "Megjelenés",
    "themeFamily": "Színtéma",
    "navigation": "Előzménynézet",
    "eventColors": "Eseményszínek",
    "search": "Keresés az előzményekben",
    "colorMode": "Világos és sötét mód",
    "appearanceDescriptions": {
      "semantic": "Külön riasztás-, érzékelő- és felhasználói színeket tart meg, hogy az eseménykategóriák azonnal felismerhetők maradjanak.",
      "themed": "A kiválasztott színtémát használja az eseménykiemelésekhez, miközben megőrzi a címkéket, ikonokat és az akadálymentes szöveget.",
      "family": "Módosítja a panelfelületeket, szegélyeket, kiemeléseket, diagramokat és a kiválasztott vezérlőket az események jelentésének változtatása nélkül."
    },
    "searchPlaceholder": "Névben, műveletben, érzékelőben, módban és eredményben keres"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Riasztás kiváltva",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Riasztó élesítve",
      "message": "Mód: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Riasztó élesítve",
      "message": "{{user_name}} élesítette a riasztót · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Riasztó hatástalanítva",
      "message": "A rendszer hatástalanítva"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Riasztó hatástalanítva",
      "message": "{{user_name}} hatástalanította a riasztót"
    },
    "failed_pin": {
      "title": "⚠️ Sikertelen PIN-kísérlet",
      "message": "Lehetséges illetéktelen hozzáférés"
    },
    "locked_out": {
      "title": "🔒 A rendszer zárolva",
      "message": "Túl sok kísérlet. Zárolva ennyi időre: {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Kényszer riasztás",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Az érzékelő néma",
      "message": "{{sensor}} {{days}} napja inaktív"
    },
    "sensor_alert": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor}} tevékenységet észlelt"
    },
    "sensor_alert_open": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor_name}} kinyílt"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor_name}} mozgást észlelt"
    },
    "sensor_alert_water": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor_name}} vizet észlelt"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor_name}} füstöt észlelt"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{{sensor_name}} gázt észlelt"
    },
    "sensor_alert_test": {
      "title": "🧪 Tesztjelzés",
      "message": "A(z) {{rule_name}} tesztje. A riasztás nem lett kiváltva."
    },
    "alarm_still_active": {
      "title": "🚨 A riasztó még aktív",
      "message": "A riasztó aktív ennyi ideje: {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Riasztási eszkaláció",
      "message": "A riasztó {{duration_text}} után is aktív."
    },
    "sos_escalation": {
      "title": "SOS-eszkaláció",
      "message": "Egy SOS / Kényszer incidens {{duration_text}} után is aktív."
    },
    "duress_escalation": {
      "title": "SOS-eszkaláció",
      "message": "Egy SOS / Kényszer incidens {{duration_text}} után is aktív."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Riasztás kiváltva",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS vészhelyzet aktív",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS vészhelyzet aktív",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Hatástalanítás elfogadva",
      "message": "A riasztót az értesítési műveletből hatástalanították."
    },
    "alarm_action_disarm_rejected": {
      "title": "Hatástalanítás elutasítva",
      "message": "A riasztót nem sikerült hatástalanítani az értesítési műveletből."
    },
    "sos_action_clear_accepted": {
      "title": "SOS lezárva",
      "message": "Az SOS-incidenst lezárták."
    },
    "sos_action_clear_rejected": {
      "title": "Az SOS lezárása elutasítva",
      "message": "Az SOS-incidenst nem sikerült lezárni."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS tudomásul véve",
      "message": "Az SOS-incidenst tudomásul vették. Zárja le, ha a vészhelyzet megoldódott."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Az SOS tudomásulvétele elutasítva",
      "message": "Az SOS-incidenst nem sikerült tudomásul venni."
    },
    "notification_action_expired": {
      "title": "A művelet lejárt",
      "message": "Ez a PIN nélküli értesítési művelet lejárt. A jelenlegi állapotért nyissa meg a RUBISE Home Alarmot."
    },
    "notification_action_no_longer_applies": {
      "title": "A művelet már nem érvényes",
      "message": "Ez az értesítési művelet már nem egyezik a jelenlegi riasztási vagy incidensállapottal."
    },
    "alarm_still_triggered_reminder": {
      "title": "A riasztás még kiváltva",
      "message": "A riasztás kiváltva ennyi ideje: {{duration_text}}. Legutóbbi érzékelő: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "A riasztás még kiváltva",
      "message": "A riasztás kiváltva ennyi ideje: {{duration_text}}. Legutóbbi érzékelő: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {{incident_id}} incidens aktív ennyi ideje: {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {{incident_id}} incidens aktív ennyi ideje: {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {{incident_id}} incidens aktív ennyi ideje: {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {{incident_id}} incidens aktív ennyi ideje: {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Belépési késleltetés elindult",
      "message": "{{sensor_name}} kinyílt, miközben a riasztó állapota: {{alarm_state_label}}. A riasztás megakadályozásához hatástalanítsa a következő időn belül: {{remaining_text}}."
    },
    "entry_delay_started_actionable": {
      "title": "Belépési késleltetés elindult",
      "message": "{{sensor_name}} kinyílt, miközben a riasztó állapota: {{alarm_state_label}}. A riasztás megakadályozásához hatástalanítsa a következő időn belül: {{remaining_text}}."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Belépési késleltetés hatástalanítva",
      "message": "A belépési késleltetési figyelmeztetést hatástalanították."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "A belépési késleltetés hatástalanítása elutasítva",
      "message": "A belépési késleltetési figyelmeztetést nem sikerült hatástalanítani az értesítési műveletből."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Gyors élesítés elérhető",
      "message": "{{departure_entity_name}} elhagyta az Otthont. Koppintson a riasztó élesítéséhez ebben a módban: {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Élesíti a riasztót?",
      "message": "{{rule_name}} a riasztó élesítését kéri ebben a módban: {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Riasztó élesítve: {{mode_label}}",
      "message": "A riasztót a telefon távozása élesítette ekkor: {{time}}, miután elhagyta az otthont: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Az élesítési kérés nem lett alkalmazva",
      "message": "A riasztó már élesítve van ebben a módban: {{current_mode}}. A mód módosításához hatástalanítsa, majd élesítse újra."
    },
    "phone_departure_arm_failed": {
      "title": "A távozáskori élesítés sikertelen",
      "message": "A(z) {{mode_label}} módot nem sikerült kérni a távozás után. Ok: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "A távozáskori élesítés kimaradt",
      "message": "A(z) {{profile_name}} nem kért élesítést. Ok: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Az élesítési kérés nem lett alkalmazva",
      "message": "A riasztó már élesítve van ebben a módban: {{current_mode}}. A mód módosításához hatástalanítsa, majd élesítse újra."
    },
    "sensor_battery_low": {
      "title": "🪫 Alacsony akkumulátorszint",
      "message": "{{sensor}} akkumulátora alacsony"
    },
    "sensor_offline": {
      "title": "📴 Az érzékelő offline",
      "message": "{{sensor}} nem jelent többé"
    },
    "sensor_tamper": {
      "title": "⚠️ Érzékelőszabotázs",
      "message": "{{sensor}} szabotázst jelent"
    },
    "alarm_action_silence_accepted": {
      "title": "Sziréna elnémítva",
      "message": "A szirénát elnémították. A riasztás továbbra is kiváltva van."
    },
    "alarm_action_silence_rejected": {
      "title": "A sziréna nincs elnémítva",
      "message": "A szirénát nem sikerült elnémítani az értesítési műveletből."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Élesítve nyitott érzékelőkkel",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kártya mérete",
        "description": "Méretezze az Áttekintés riasztókártyát irányítópultokhoz, táblagépekhez vagy falipanelekhez.",
        "custom": "Egyéni méret",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Kényszer megjelenítése",
        "description": "Szabályozza, hogyan jeleníti meg az Okos riasztókártya az aktív vészhelyzeti eseményeket. A néma kényszer rejtve marad, hacsak kifejezetten nem engedélyezi.",
        "showSosIncidents": {
          "label": "SOS-események megjelenítése",
          "description": "A látható SOS- vagy hangos pánikeseményeket mutatja a kártyán."
        },
        "showDuressIncidents": {
          "label": "Kényszeresemények megjelenítése",
          "description": "A néma kényszereseményeket mutatja ezen a kártyán. Megosztott vagy nyilvános irányítópultokon hagyja kikapcsolva."
        },
        "showButton": {
          "label": "Látható SOS-gomb megjelenítése",
          "description": "Hozzáad egy nyomva tartással megerősíthető SOS-gombot. Alapértelmezés szerint ki van kapcsolva, hogy elkerülje a véletlen pánikműveleteket."
        },
        "holdSeconds": {
          "label": "SOS-gomb nyomva tartási ideje",
          "description": "Mennyi ideig kell nyomva tartani a látható SOS-gombot, mielőtt megjelenik a megerősítés."
        },
        "showAcknowledge": {
          "label": "Tudomásulvétel művelet megjelenítése",
          "description": "Lehetővé teszi, hogy a kártya tudomásul vegye az aktív eseményeket, ha a háttérrendszer szabályzata megengedi."
        },
        "showClear": {
          "label": "Lezárás művelet megjelenítése",
          "description": "Lehetővé teszi, hogy a kártya lezárja az aktív eseményeket, ha a háttérrendszer szabályzata megengedi."
        }
      }
    },
    "editor": {
      "size": "Kártya mérete",
      "custom": "Egyéni",
      "customSize": "Egyéni méret",
      "theme": "Téma",
      "matchThemeElements": "Vezérlők igazítása a laphoz",
      "themeGlow": "Téma fénye",
      "everyday": "Mindennapi",
      "appearance": "Megjelenés",
      "changed": "Módosítva",
      "showHeaderIcon": "Fejléc ikonjának megjelenítése",
      "pinTakeoverEnabled": "PIN-megerősítő képernyő",
      "pinTakeoverTimeout": "PIN-megerősítés időkorlátja",
      "keypadButtonSize": "Billentyűzetgombok mérete",
      "keypadDensity": "Billentyűzet térköze",
      "advancedKeypad": "Billentyűzet beállításai",
      "keypadMode": "Billentyűzet viselkedése",
      "activeSensorLimit": "Megjelenített aktív érzékelők",
      "recentActivityLimit": "Megjelenített legutóbbi tevékenység",
      "general": "Általános",
      "entity": "Entitás",
      "name": "Név",
      "content": "Tartalom",
      "keypadPin": "Billentyűzet és PIN",
      "feedback": "Visszajelzés"
    },
    "keypad": {
      "size": {
        "auto": "Automatikus",
        "small": "Kicsi",
        "medium": "Közepes",
        "large": "Nagy",
        "xl": "Extra nagy",
        "custom": "Egyéni"
      },
      "density": {
        "compact": "Kompakt",
        "balanced": "Kiegyensúlyozott",
        "comfortable": "Kényelmes"
      }
    },
    "takeover": {
      "title": "Parancs megerősítése",
      "prompt": "Adjon meg érvényes PIN-kódot a művelet megerősítéséhez: {{action}}.",
      "cancel": "Mégse",
      "ok": "OK",
      "timeout": "Megszakad: {{seconds}} mp",
      "accepted": "Parancs elfogadva",
      "cancelled": "PIN-megadás megszakítva",
      "expired": "A PIN-megadás időkorlátja lejárt",
      "invalidPin": "Érvénytelen PIN",
      "lockedOut": "Zárolva",
      "commandRejected": "Parancs elutasítva"
    },
    "layouts": {
      "monitorLabel": "Érzékelőfigyelő",
      "recentCount": "{{count}} friss",
      "recentCount_one": "{{count}} friss"
    },
    "sos": {
      "title": "SOS-esemény aktív",
      "duressTitle": "Vészhelyzeti esemény aktív",
      "active": "Aktív",
      "acknowledged": "Tudomásul véve",
      "activeFor": "aktív: {{time}}",
      "source": "Forrás: {{source}}",
      "acknowledge": "Tudomásulvétel",
      "acknowledgeWithPin": "Tudomásulvétel PIN-nel",
      "clear": "Lezárás",
      "clearWithPin": "Lezárás PIN-nel",
      "acknowledgeCommand": "SOS-esemény tudomásulvétele",
      "clearCommand": "SOS-esemény lezárása",
      "noActiveIncident": "Nincs aktív SOS-esemény",
      "button": "SOS",
      "buttonAria": "Tartsa nyomva az SOS vészhelyzet indításához",
      "buttonHold": "Tartsa nyomva: {{seconds}} mp",
      "behaviors": {
        "silent_duress": "Néma kényszer",
        "silent_disarm": "Néma kényszer",
        "loud_panic": "Hangos pánik",
        "incident_only": "Csak esemény",
        "trigger_alarm": "Riasztás kiváltása",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Utolsó tevékenység:",
      "lastActivityShortLabel": "Utolsó:"
    },
    "more": {
      "showAll": "Mind megjelenítése",
      "back": "Vissza",
      "close": "Bezárás",
      "recentActivityTitle": "Legutóbbi tevékenység",
      "activeSensorsTitle": "Aktív érzékelők",
      "count": "{{count}} elem",
      "count_one": "{{count}} elem"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Tevékenység ideje",
        "elapsed": "Mennyi ideje",
        "clock": "Pontos idő",
        "both": "Mindkettő"
      },
      "moreViewMode": {
        "label": "További részletek nézete",
        "takeover": "Kártyaképernyő",
        "dialog": "Felugró ablak"
      },
      "iconUrl": {
        "label": "Egyéni ikon URL-je",
        "description": "Opcionális kép URL-je. Ha nem érhető el, a RUBISE embléma jelenik meg."
      },
      "hiddenAction": {
        "title": "Rejtett művelet",
        "enabled": "Rejtett művelet engedélyezése",
        "description": "Opcionális rejtett kézmozdulat vész-/SOS-műveletekhez látható SOS-gomb nélkül.",
        "gesture": "Kézmozdulat",
        "gestures": {
          "disabled": "Letiltva",
          "cornerTopLeft": "Bal felső sarok nyomva tartása",
          "cornerTopRight": "Jobb felső sarok nyomva tartása",
          "cornerBottomLeft": "Bal alsó sarok nyomva tartása",
          "cornerBottomRight": "Jobb alsó sarok nyomva tartása",
          "holdDisarm": "Hatástalanítás nyomva tartása",
          "holdPinButton": "Billentyűzetgomb nyomva tartása"
        },
        "holdSeconds": "Nyomva tartás időtartama",
        "pinButton": "Billentyűzetgomb",
        "confirm": "Megerősítés megkövetelése",
        "disarmWarning": "Ha a Hatástalanítás PIN-megerősítést nyit meg, tartalékként állítson be billentyűzetgombos kézmozdulatot."
      }
    },
    "hiddenAction": {
      "ready": "A művelet kész",
      "confirm": "Megerősítés",
      "cancel": "Mégse",
      "sent": "Művelet elküldve",
      "failed": "A művelet sikertelen",
      "prompt": "Erősítse meg a műveletet, vagy vonja vissza."
    },
    "credentialAuth": {
      "ready": "{{user}} hitelesítve",
      "nextAction": "A következő engedélyezett élesítési vagy hatástalanítási művelet ezt a hitelesítőt fogja használni."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Okos RUBISE Home Alarm kártya",
      "description": "Regisztrálja a RUBISE egyéni kártyaerőforrást, majd indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a kártyát az irányítópulthoz.",
      "resource": {
        "title": "Kártyaerőforrás",
        "register": "Okos kártya erőforrásának regisztrálása",
        "check": "Erőforrás ellenőrzése",
        "installed": "Telepítve",
        "missing": "Hiányzik",
        "reloadRequired": "Regisztrálva",
        "manualRequired": "Kézi beállítás szükséges",
        "unknown": "Ismeretlen",
        "registered": "Regisztrálva",
        "refreshNotice": "Az erőforrás regisztrálva. Indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a RUBISE kártyát az irányítópult-szerkesztőben.",
        "reloadNotice": "Indítsa újra vagy töltse újra a Home Assistantot, mielőtt hozzáadja a RUBISE kártyát az irányítópult-szerkesztőben.",
        "refreshHelp": "Ha a kártya nem jelenik meg a kártyaválasztóban, indítsa újra vagy töltse újra a Home Assistantot, majd nyissa meg újra az irányítópult-szerkesztőt.",
        "refreshButton": "Home Assistant újratöltése",
        "refreshConfirm": "Újratölti most a Home Assistantot? A nem mentett irányítópult-módosítások elveszhetnek."
      },
      "suggestions": {
        "title": "Beállítási javaslatok",
        "expert": {
          "title": "Haladó",
          "description": "Regisztrálja a kártyaerőforrást, majd adja hozzá a kártyát kézzel bármelyik irányítópulthoz."
        },
        "recommended": {
          "title": "Ajánlott",
          "description": "Használja a RUBISE okos kártyát fő riasztókártyaként. Az erőforrás regisztrálása után adja hozzá kézzel az Áttekintéshez. Ha csak egy látható kártyát szeretne, az alapértelmezett Home Assistant riasztókártyát saját kezűleg eltávolíthatja vagy elrejtheti."
        },
        "compatibility": {
          "title": "Kompatibilitás",
          "description": "Használja mindkét kártyát. Hagyja láthatóan az alapértelmezett Home Assistant riasztókártyát, és adja hozzá mellé a RUBISE okos kártyát."
        }
      },
      "manual": {
        "title": "Kézi kártyabeállítás",
        "subtitle": "Erőforrás-URL és példa YAML a haladó/kézi beállításhoz.",
        "resourceUrl": "Erőforrás-URL",
        "resourceType": "Erőforrás típusa",
        "module": "JavaScript-modul",
        "cardYaml": "Kártya YAML",
        "copyResource": "Erőforrás-URL másolása",
        "copyYaml": "Kártya YAML másolása",
        "copied": "Másolva"
      }
    },
    "header": {
      "title": "Riasztókártya",
      "description": "Regisztrálja a RUBISE kártyaerőforrást, indítsa újra vagy töltse újra a Home Assistantot, majd adja hozzá és állítsa be az egyes RUBISE kártyákat az irányítópult kártyaszerkesztőjében.",
      "guidance": "Minden irányítópult-kártyának lehet saját elrendezése, mérete, témája, billentyűzet-viselkedése és érzékelőmegjelenítése. A kártyánkénti beállítások elsőbbséget élveznek."
    }
  },
  "notificationsHelp": {
    "tab": "Súgó",
    "copy": "Másolás",
    "sections": {
      "rules": "Szabályok",
      "groups": "Csoportok",
      "general": "Általános",
      "devices": "Eszközök",
      "escalation": "Eszkaláció",
      "quickSetup": "Teljes beállítás",
      "editor": "Üzenetszerkesztő",
      "testing": "Tesztellenőrzőlista",
      "troubleshooting": "Hibaelhárítás",
      "history": "Értesítési előzmények",
      "security": "Adatvédelem és biztonság",
      "overview": "Hogyan működnek az értesítések",
      "actionable": "Műveletet kínáló értesítések",
      "reminders": "Még riasztott állapotra vonatkozó emlékeztetők",
      "transports": "Céltípusok és kompatibilitás"
    },
    "copied": "Másolva",
    "historyResults": {
      "failed": {
        "title": "Sikertelen",
        "description": "A RUBISE megkísérelte a kérést, de az sikertelen volt, vagy időtúllépés történt. A magyarázat megtisztított."
      },
      "skipped": {
        "title": "Kihagyva",
        "description": "A RUBISE szándékosan nem küldte be ezt a célt, mert le volt tiltva, üres volt, szűrt volt, duplikált volt vagy felváltották."
      },
      "pending": {
        "title": "Függőben",
        "description": "A kérés elindult, de még nincs végleges szolgáltatási eredménye."
      },
      "accepted": {
        "title": "Elfogadva",
        "description": "A Home Assistant befejezte a notify szolgáltatáshívást. Ez nem bizonyítja a telefonon való megjelenést vagy az emberi elolvasást."
      },
      "interrupted": {
        "title": "Megszakadt",
        "description": "A RUBISE újraindult vagy újratöltődött, mielőtt az eredmény ismert lett volna."
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant esemény",
      "openRubiseTitle": "RUBISE megnyitása",
      "placeholderTitle": "Helyőrzők",
      "groupsPurposeTitle": "Miért használjon csoportokat",
      "ruleSeverityTitle": "Az esemény súlyossága",
      "timerModeTitle": "Időzítős emlékeztető",
      "alarmEscalationTitle": "Riasztási eszkaláció",
      "severityTitle": "Súlyossági viselkedés",
      "escalationTargetsTitle": "További célok",
      "actionableOptionalTitle": "Tervezetten opcionális",
      "compatibilityTitle": "Kompatibilitási mód",
      "languageTemplatesTitle": "Nyelvi sablonok",
      "rulesPurposeTitle": "Eseményirányítási szabályok",
      "generalEnableTitle": "Értesítések engedélyezése",
      "groupResolutionTitle": "Eszközönkénti kibontás",
      "activityGatedTitle": "Új tevékenység megkövetelése",
      "replaceIncidentTitle": "Csere incidensenként",
      "deviceLanguageTitle": "Értesítési nyelv",
      "platformTitle": "Platformképességek",
      "sosActionsTitle": "SOS-incidens műveletek",
      "currentRegistryTitle": "Jelenlegi eseménynyilvántartás",
      "noPinActionsTitle": "PIN nélküli műveletek",
      "validationTitle": "Előnézet és ellenőrzés",
      "historyRetentionTitle": "Megőrzés és törlés",
      "generalShortcutsTitle": "Konfigurációs parancsikonok",
      "writingTitle": "Hasznos üzenetek írása",
      "emptyGroupTitle": "Üres vagy letiltott csoportok",
      "reminderRepeatTitle": "Ismétlés és legnagyobb szám",
      "defaultModeTitle": "Alapértelmezett értesítési mód",
      "deliveryOrderTitle": "A viselkedés feloldásának sorrendje",
      "deviceTemplatesTitle": "Eszközspecifikus sablonok",
      "sharedEngineTitle": "Egyetlen közös kézbesítési motor",
      "volumeOverrideTitle": "Hangerő- és eszközfelülbírálás",
      "reminderEscalationTitle": "Emlékeztető és eszkaláció",
      "sosEscalationTitle": "SOS- és kényszereszkaláció",
      "editorDeliveryTitle": "Kézbesítési viselkedés felülbírálása",
      "historyGroupsTitle": "Csoportok és feloldott eszközök",
      "historyDismissedTitle": "Fogadott és törölt események",
      "historyPrivacyTitle": "Üzenet-előnézet és adatvédelem",
      "earlyActivityTitle": "Tevékenység az időköz előtt",
      "disarmActionTitle": "Hatástalanítás és PIN-ellenőrzés",
      "receiptTitle": "Companion átvételi szabályzat",
      "ruleTemplateDifferenceTitle": "Irányítási szabályok és sablonok",
      "durableActionsTitle": "Tartós PIN-védett műveletek",
      "deliveryKeysTitle": "Elérhető kézbesítésiviselkedés-kulcsok",
      "ruleTargetsTitle": "Célok és duplikátumvédelem",
      "deviceIdentityTitle": "A cél azonossága és átvitele",
      "editorReceiptTitle": "Átvételi szabályzat felülbírálása",
      "groupHistoryTitle": "Előzmények a konfigurációs módosítások után",
      "receiptKeysTitle": "Elérhető átvételiszabályzat-kulcsok",
      "historyReceiptsTitle": "Szolgáltatás elfogadása és átvétel",
      "deviceLanguageBody": "Minden eszköz a panel nyelvétől függetlenül saját nyelvet kaphat.",
      "compatibilityBody": "Az életciklus-üzeneteket külön küldi azoknak az eszközöknek, amelyek korlátozottan támogatják a cserét.",
      "groupsPurposeBody": "A csoportok újrahasználható címzetthalmazokat adnak, például rendszergazdákat vagy vészhelyzeti kapcsolatokat.",
      "historyGroupsBody": "A csoportküldés feloldott eszközönként egy rekordot hoz létre, és megőrzi az eredeti útvonalat.",
      "escalationTargetsBody": "Az eszkalációs célokat a késleltetés után értesíti, és nem váltják fel a közvetlen eseménycélokat.",
      "openRubiseBody": "A RUBISE megnyitása a megfelelő panelre navigál. Önmagában nem változtatja meg a riasztási vagy incidensállapotot.",
      "activityGatedBody": "Az emlékeztető csak akkor kerül elküldésre, ha megfelelő új érzékelőtevékenység történt, miközben a riasztó kiváltott állapotban marad.",
      "ruleSeverityBody": "A súlyosság befolyásolja az eszköz viselkedését, hacsak nincs konkrétabb esemény- vagy Üzenetszerkesztő-felülbírálás.",
      "actionableOptionalBody": "Az értesítés maradhat tájékoztató. A műveleteket csak ott engedélyezze, ahol a távirányítás helyénvaló.",
      "templateFallbackDiagram": "eszközfelülbírálás\n  -> nyelvi eseményfelülbírálás\n  -> alap eseménysablon\n  -> biztonságos beépített tartalék",
      "escalationEventBody": "Egy opcionális esemény lehetővé teszi, hogy a haladó automatizálások reagáljanak. Használjon állandó nevet, és kerülje a titkokat a payloadokban.",
      "sosActionsBody": "Az SOS tudomásulvétele vagy lezárása műveletek az incidensvezérlési szabályzatot és a beállított engedélyezési útvonalat használják.",
      "clearReplaceBody": "Az újabb szakasz elküldése előtt törli az előző megjelenítést, a tartós műveletek vagy az előzmények érvénytelenítése nélkül.",
      "deviceTemplatesBody": "Az eszközfelülbírálás egyetlen végpontot specializálhat. Tartsa ritkán a felülbírálásokat, hogy a közös megfogalmazás karbantartható maradjon.",
      "ruleTemplateDifferenceBody": "A szabályok azt döntik el, ki kap egy eseményt. Az Üzenetszerkesztő azt, mit lát, és felülbírálhatja a kézbesítési viselkedést.",
      "rulesPurposeBody": "A szabályok döntik el, mely eszközök vagy csoportok kapják az egyes strukturált eseményeket. Nem a megjelenített üzenetcímekre illesztenek.",
      "disarmActionBody": "A PIN-védett Hatástalanítás a biztonságos RUBISE-folyamatot nyitja meg. A PIN-eket soha nem tárolja sablonokban vagy az Értesítési előzményekben.",
      "validationBody": "Minden nyelvet nézzen meg előnézetben, és tesztelje a kívánt eszközt, a hosszú neveket, a műveletcímkéket, a súlyosságot, a viselkedést és az átvételeket.",
      "historyRetentionBody": "A törlés csak az értesítéskézbesítési rekordokat távolítja el, a Riasztási előzményeket, az SOS-előzményeket, a konfigurációt és az incidenseket nem.",
      "noPinActionsBody": "A PIN nélküli műveletek kifejezett beállítást és korlátozott hatókört igényelnek; nem válhatnak újrahasználható állandó vezérlőkké.",
      "replaceIncidentBody": "A magasabb életciklus-szakasz vizuálisan felválthatja a korábbit. A Riasztás kiváltva értesítésnek újabbnak kell maradnia, mint a Belépési késleltetésnek.",
      "escalationSafety": "Az eszkaláció további személyeket értesíthet, vagy felfedheti az SOS-állapotot. Tesztelje a késleltetéseket, ismétlési korlátokat, címzetteket és figyelőket.",
      "historyDismissedBody": "A támogatott fogadott és törölt időbélyegek az eszközinterakció bizonyítékai. A törölt jelenthet elvetést vagy cserét.",
      "groupHistoryBody": "Az Előzmények a megőrzési ablakában biztonságos cél- és csoportnév-pillanatképeket tart, szolgáltatás-hitelesítő adatok megőrzése nélkül.",
      "placeholderBody": "Csak az eseményhez felsorolt helyőrzőket használja. Tesztelje a hiányzó opcionális környezetet, ahelyett hogy csendben összefüggéstelen adatot szúrna be.",
      "quickSetupIntro": "Kiszámítható első beállításhoz hajtsa végre ezeket a lépéseket sorrendben. Az eszkaláció vagy az eszközfelülbírálások hozzáadása előtt tesztelje az egyes rétegeket.",
      "alarmEscalationBody": "Állítsa be a késleltetést, súlyosságot, további célokat, opcionális eseményt, ismétlési időközt és legnagyobb ismétlésszámot a megoldatlan riasztásokhoz.",
      "sosEscalationBody": "Az SOS-eszkaláció független. A Néma kényszer felfedheti a vészhelyzeti állapotot, ezért válasszon megbízható célokat, és tesztelje a munkafolyamatot.",
      "editorDeliveryBody": "Az Öröklés megtartja a normál viselkedést. A kifejezett Néma, Rezgés vagy Hang felülbírálja az eseménysablont, és rögzítésre kerül az előzményekben.",
      "escalationIntro": "Az eszkaláció csak akkor fut, ha a riasztás vagy SOS-incidens a késleltetése után is megoldatlan. A közvetlen célokat előbb értesíti.",
      "testingIntro": "Az egyszerű kézbesítéstől az életciklus-viselkedésig teszteljen. Az alapvető teszt nem bizonyítja a riasztási irányítást, a felülbírálást, a műveleteket vagy az átvételeket.",
      "emptyGroupBody": "Az engedélyezett célpontok nélküli csoport nem tud kézbesíteni. A RUBISE biztonságos kihagyott eredményt rögzít, és nem talál ki tartalék címzettet.",
      "historyIntro": "Az Értesítési előzmények rövid megőrzésű működési nyilvántartás, amely megmagyarázza, miért választott a RUBISE egy célpontot, és mit tudott ellenőrizni.",
      "deviceIdentityBody": "Válassza ki a végpont pontos felderített célját vagy azonosítóját. A barátságos RUBISE-név csak címke; a kézbesítés a mentett céltípust és átviteli azonosítót használja.",
      "severityBody": "Az Infó, Figyelmeztetés, Kritikus és Vészhelyzet néma, rezgéses vagy hangos kézbesítésre oldódhat fel. A kifejezett Üzenetszerkesztő felülbírálások elsőbbséget élveznek.",
      "generalShortcutsBody": "Az Általános parancsikonokkal közvetlenül a kapcsolódó beállításokra léphet. A lapok váltása megőrzi az Értesítések által már tárolt vázlatértékeket.",
      "reminderRepeatBody": "Az ismétlési időzítés a későbbi emlékeztetőket szabályozza. A maximum korlátozza a küldéseket; a nulla a megoldásig folytatódhat, ahol a felület ezt a viselkedést közli.",
      "actionableIntro": "A műveletet kínáló értesítések parancsokat adnak, például Hatástalanítás vagy RUBISE megnyitása. A kérések továbbra is a RUBISE engedélyezésén és állapotellenőrzésein mennek át.",
      "timerModeBody": "Ha új tevékenység nem szükséges, a beállított időközönként emlékeztet. Az üzenet fókusza továbbra is az, mióta van kiváltva a riasztás.",
      "actionSecurityWarning": "A műveletet kínáló értesítéseket kezelje távirányítóként. Részesítse előnyben a PIN-védelmet, a megbízható eszközöket és a legkevésbé hatalmas műveletkészletet.",
      "languageTemplatesBody": "Egyszerre egy eseményt és nyelvet szerkesszen. Az eszköz nyelve választja ki a megjelenített katalógust, és a hiányzó egyéni szöveg a tartaléklánc szerint alakul.",
      "reminderEscalationBody": "Az emlékeztetők tájékoztatják a jelenlegi címzetteket. Az eszkaláció további címzetteket értesíthet, vagy automatizálási eseményt válthat ki újabb késleltetés után.",
      "writingBody": "Az életciklus-ténnyel kezdjen, majd a forrással és az időzítéssel. Az emlékeztetőknél a riasztás időtartama az elsődleges, az érzékelőtevékenység pedig kiegészítő környezet.",
      "historyReceiptsBody": "Az Elfogadva azt jelenti, hogy a Home Assistant befejezte a szolgáltatáshívást. A Companion által megerősítve azt jelenti, hogy korrelált alkalmazásesemény érkezett. Egyik sem bizonyítja az emberi elolvasást.",
      "platformBody": "Az Android és az iOS eltér a csatornák, a csere, az átvételek és a műveletek terén. A RUBISE a támogatott biztonságos mezőket alkalmazza, miközben az irányítást következetesen tartja.",
      "editorIntro": "Az Üzenetszerkesztő a regisztrált események címeit, törzseit, viselkedését, átvételi szabályzatát és műveleteit testre szabja az irányítási szabályok módosítása nélkül.",
      "earlyActivityBody": "Tevékenység az emlékeztető esedékessége előtt is megfigyelhető. A motor a beállított időzítési kapura vár, ahelyett hogy ellenőrizetlen duplikátumokat küldene.",
      "editorReceiptBody": "Az Öröklés az eszköz szabályzatát használja. Az Átvétel kérése korrelációs eseményeket kér a támogatott Companion alkalmazásoktól. A Nem kért elkerüli a várakozást.",
      "globalDisableWarning": "Az értesítések letiltása eltávolíthatja a távoli figyelmeztetési és vezérlési útvonalakat. Erre a beállításra való támaszkodás előtt egymástól függetlenül ellenőrizze a helyi szirénákat és paneleket.",
      "overrideWarning": "A hang- vagy hangerő-felülbírálás megkerülheti a telefon szokásos hangerő- vagy fókuszelvárásait. Tartsa fenn tudatos sürgős útvonalakra, és minden eszközt tesztelje.",
      "durableActionsBody": "Egy újabb értesítés vagy vizuális csere nem érvényteleníti a régebbi PIN-védett műveletet. A valós PIN és a jelenlegi állapot dönti el az eredményt.",
      "volumeOverrideBody": "A platformfelülbírálási adatcsomagok a kiválasztott súlyosságoknál megkerülhetik a szokásos telefonhang-viselkedést. A támogatás operációs rendszerenként és alkalmazásverziónként eltér.",
      "securityIntro": "Az értesítések felfedhetik a háztartás állapotát, és távirányítást adhatnak. Alkalmazza a legkisebb jogosultság elvét a címzettekre, műveletekre, előnézetekre és sürgős felülbírálásokra.",
      "historyPrivacyBody": "Az előnézet tárolása alapértelmezés szerint ki van kapcsolva. A PIN-eket, műveleti tokeneket, hitelesítőket, címkeazonosítókat, koordinátákat, szolgáltatási titkokat és nyers payloadokat soha nem szabad tárolni.",
      "deliveryOrderBody": "A RUBISE először a kifejezett Üzenetszerkesztő felülbírálást oldja fel, majd az esemény- és riasztásifolyam-szabályzatot, majd a súlyossági viselkedést, végül az eszköz alapértelmezését.",
      "remindersIntro": "A még riasztott állapotra vonatkozó emlékeztetők azt jelzik, hogy a riasztás még Riasztás állapotban van. Különállnak a kezdeti Riasztás kiváltva értesítéstől és a csak érzékelős jelzésektől.",
      "ruleTargetsBody": "Csak azokat a címzetteket válassza, akiknek szükségük van az eseményre. A közvetlen eszközök és csoportok ugyanarra a végpontra oldódhatnak fel; az irányítás eseményenként és célpontonként alkalmaz duplikátumvédelmet.",
      "groupResolutionBody": "Küldéskor a csoport engedélyezett eszközökre bomlik. Minden célpont saját nyelvet, viselkedést, szolgáltatáshívást és Előzményrekordot kap, miközben a csoportútvonal megmarad.",
      "defaultModeBody": "A riasztáskiváltási események és a konkrétabb viselkedés nélküli események az eszköz alapértelmezését használják. A súlyossági címkék a többi eseményt osztályozzák, és nem váltják fel a riasztási folyam alapértelmezését.",
      "currentRegistryBody": "A futó rendszer {{count}} regisztrált értesítésieseményt-meghatározást jelent. A műszaki azonosítók automatizáláshoz és hibaelhároláshoz jelennek meg; a normál üzenetek lefordított címkéket használnak.",
      "currentRegistryBody_one": "A futó rendszer {{count}} regisztrált értesítésieseményt-meghatározást jelent. A műszaki azonosítók automatizáláshoz és hibaelhároláshoz jelennek meg; a normál üzenetek lefordított címkéket használnak.",
      "receiptBody": "A Home Assistant általi elfogadás csak azt bizonyítja, hogy a notify hívás befejeződött. A támogatott Companion alkalmazások később fogadott vagy törölt eseményeket bocsáthatnak ki. Ezek alkalmazásjelek, nem bizonyítják, hogy valaki elolvasta az üzenetet.",
      "devicesIntro": "Az értesítési eszköz egy RUBISE-célpont, amelyet típusos Home Assistant átvitel támogat. A nyelvet, az alapértelmezett viselkedést, a súlyossági viselkedést, az átvételi szabályzatot, a platform-metaadatokat és a képességeket a barátságos címkétől függetlenül tárolja.",
      "entryTriggeredBoundary": "A belépési késleltetés csak kiváltás előtti figyelmeztetés. Ha a riasztó Riasztás állapotba lép, a RUBISE önállóan létrehozza és irányítja a Riasztás kiváltva értesítést. A Belépési késleltetés soha nem fojthatja el és nem helyettesítheti azt.",
      "generalEnableBody": "A globális kapcsoló a RUBISE értesítéseinek küldését szabályozza. Kikapcsolása szünetelteti a normál küldést, de nem változtatja meg a riasztási állapotot, az incidenseket, a szabályokat, az eszközrekordokat, sem a máshol létrehozott Home Assistant értesítéseket.",
      "overviewIntro": "A RUBISE strukturált eseményt hoz létre, feloldja a szabályokat és célokat, megjeleníti a megfelelő nyelvet és sablont, alkalmazza a kézbesítési viselkedést, megkéri a Home Assistantot az egyes notify szolgáltatások meghívására, és minden feloldott eszközre egy kézbesítési eredményt rögzít.",
      "pipelineDiagram": "RUBISE-esemény\n  -> eseménykonfiguráció és irányítási szabályok\n  -> csoport- és eszközfeloldás\n  -> nyelv és üzenetsablon\n  -> súlyosság és kézbesítési viselkedés\n  -> Home Assistant notify szolgáltatás\n  -> opcionális Companion átvétel\n  -> Értesítési előzmények",
      "sharedEngineBody": "A riasztási életciklus, az SOS, az Érzékelőjelzések, az emlékeztetők, az eszkaláció, az ideiglenes hozzáférés, a telefon távozása, a rendszerüzenetek és a tesztküldések ugyanazt az eszköz-, csoport-, viselkedés-, nyelv- és előzménymodellt használják. Az előzmények írási hibája soha nem blokkolhat riasztási vagy SOS-értesítést.",
      "clearReplaceTitle": "Törlés, majd csere",
      "mobileAppTransportTitle": "Mobilalkalmazás",
      "html5TransportTitle": "Böngészős push (HTML5)",
      "notifyEntityTransportTitle": "Notify entitás",
      "legacyTransportTitle": "Régi notify szolgáltatás",
      "eventOutputTransportTitle": "Eseménykimenet",
      "transportDiscoveryTitle": "Felderítés és tulajdonlás",
      "capabilityNegotiationTitle": "Képességtudatos kézbesítés",
      "transportReceiptTitle": "Az elfogadás és az átvétel korlátai",
      "legacyTransportBody": "Kifejezetten beállított notify szolgáltatást hív azoknál az integrációknál, amelyek nem tesznek közzé notify entitást. Ez megőrzi a kompatibilitást, de a szolgáltatásspecifikus beállításokat nem kezeli hordozható képességként.",
      "transportsIntro": "A RUBISE több Home Assistant értesítési átvitelt normalizál egyetlen irányítási modellé. A céltípus határozza meg, mely kézbesítési funkciók érhetők el; a nem támogatott funkciók kimaradnak, nem találgatja őket.",
      "mobileAppTransportBody": "Egy Companion alkalmazás-regisztráció tulajdonában lévő notify.mobile_app_* szolgáltatást hív. Ez a leggazdagabb céltípus, és támogathat műveletgombokat, Android- vagy iOS-kézbesítési beállításokat, cserélő viselkedést és Companion átvételi eseményeket.",
      "transportDiscoveryBody": "A felderítés a Home Assistant nyilvántartási és szolgáltatás-metaadatait használja, ahol elérhetők. A kétértelmű jelölteket kézzel tekintse át; a RUBISE nem rendelhet tulajdonlást homályos névegyeztetéssel, és nem irányíthat át csendben egy célt másik háztartási eszközre.",
      "notifyEntityTransportBody": "A Home Assistant támogatott notify műveletén keresztül egy felderített notify.* entitást hív. A képességek az entitás tulajdonos integrációjától függenek, ezért a RUBISE a hordozható cím- és üzenetborítékot küldi, hacsak gazdagabb támogatást nem deklarálnak.",
      "html5TransportBody": "A Home Assistant HTML5 pushát használja a regisztrált böngészőkhöz. A böngészőengedélyek, a háttérkorlátozások és az előfizetés állapota befolyásolják a kézbesítést. Ha egy regisztráció lejár, regisztrálja újra azt a böngészőt, töltse újra a HTML5 Push Notifications-t, ellenőrizzen újra, és cserélje le a mentett végpontot, amikor új jelenik meg. A RUBISE megőrzi az állandó célt és az útvonalait. A csak mobilos műveleteket, a platformcsatornákat és a Companion átvételi megerősítést nem feltételezi.",
      "capabilityNegotiationBody": "A műveleteket, átvételi kéréseket, hangfelülbírálásokat, platform-adatcsomagokat és csere-metaadatokat csak akkor alkalmazza, ha a cél támogatást deklarál. A nyelv, a sablonok, a csoportok, a szabályok és az Előzmények minden céltípusnál közösek maradnak.",
      "eventOutputTransportBody": "Home Assistant eseményt vált ki korlátozott, verziózott értesítési borítékkal. Automatizálásokhoz és kompatibilitási hidakhoz készült, nem az eszközre való kézbesítés bizonyítékaként. A közvetlen és megosztott eseménymódok, valamint a standard vagy minimális előbeállítások szabályozzák az irányítást és a részletességet.",
      "eventOutputPrivacyHelp": "Az Eseménykimenetek megjelenített értesítési és riasztási környezetet tehetnek elérhetővé az automatizálások számára. Lehetőség szerint használjon minimális kimenetet, ellenőrizze a sémaverziót, és csak a szükséges mezőket továbbítsa. A RUBISE soha nem tesz PIN-eket, műveleti tokeneket, hitelesítői titkokat vagy nyers helykoordinátákat a kanonikus borítékba.",
      "transportReceiptBody": "Az Elfogadva azt jelenti, hogy a Home Assistant befejezte a szolgáltatás- vagy műveletihívást. A támogatott Companion célok később megerősíthetik az alkalmazás általi átvételt, a támogatott HTML5 böngészők pedig fogadott, kattintott vagy bezárt visszahívásokat bocsáthatnak ki. Más notify entitásoknak, régi szolgáltatásoknak és Eseménykimeneteknek nincs hasonló eszközoldali átvétele, ezért az Előzmények nem nevezhetik őket kézbesítettnek vagy elolvasottnak."
    },
    "context": {
      "open": "{{section}} súgó megnyitása",
      "description": "Útmutatásra van szüksége ehhez a szakaszhoz? Nyissa meg a megfelelő témát az Értesítések elhagyása nélkül."
    },
    "tests": {
      "group": {
        "title": "Csoportkibontás",
        "description": "Győződjön meg róla, hogy minden feloldott eszközhöz egy előzményeredmény tartozik."
      },
      "severity": {
        "title": "Súlyossági viselkedés",
        "description": "Tesztelje az Infó, Figyelmeztetés, Kritikus és Vészhelyzet leképezéseket."
      },
      "editor": {
        "title": "Sablontartalék",
        "description": "Tesztelje a nyelveket, a hosszú címkéket, a hiányzó környezetet és a viselkedésfelülbírálásokat."
      },
      "actionable": {
        "title": "Műveletek engedélyezése",
        "description": "Tesztelje az érvényes és érvénytelen PIN-eket, az állapot általi elutasítást, a tartós régebbi műveleteket és az incidensvezérlést."
      },
      "basic": {
        "title": "Alapvető eszközkézbesítés",
        "description": "Küldjön egy szokásos tesztet minden beállított eszközre."
      },
      "reminder": {
        "title": "Még riasztott állapotra vonatkozó emlékeztető",
        "description": "Ellenőrizze az időzítést, a tevékenységhez kötést, a riasztásközpontú megfogalmazást és a leállási viselkedést."
      },
      "override": {
        "title": "Hang- és hangerő-felülbírálás",
        "description": "Ellenőrizze a sürgős eseményeket a valódi telefonon, annak fókusz- és hangerő-beállításaival."
      },
      "escalation": {
        "title": "Eszkalációs késleltetés és ismétlések",
        "description": "Ellenőrizze a további célokat, az esemény kiváltását, az időközt és a legnagyobb számot."
      },
      "lifecycle": {
        "title": "Belépési késleltetés → Riasztás kiváltva",
        "description": "Hagyja lejárni a belépési késleltetést, és ellenőrizze a külön Riasztás kiváltva értesítést és előzményrekordot."
      },
      "receipt": {
        "title": "Átvétel korrelációja",
        "description": "Ellenőrizze, hogy a támogatott fogadott vagy törölt események a megfelelő sorhoz illeszkednek; a hiányzó átvételek ismeretlenek maradnak."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Semmi nem lett elküldve",
        "description": "Ellenőrizze a globális kapcsolót, az eseményszabályt, az eszközt, a notify szolgáltatást, a csoporttagságot és a kihagyott előzményeket."
      },
      "actionRejected": {
        "title": "Egy művelet elutasítva",
        "description": "Ellenőrizze a PIN-engedélyezést, a zárolást, a jelenlegi állapotot, a jogosultságokat és a PIN nélküli hatókört."
      },
      "noSound": {
        "title": "A telefon néma maradt",
        "description": "Ellenőrizze a feloldott viselkedést, a súlyossági leképezést, a csatornát, a fókuszmódot, a hangerőt és a platformkorlátozásokat."
      },
      "olderAction": {
        "title": "Egy régebbi művelet még működik",
        "description": "Ez a tartós PIN-védett műveleteknél várt; a valós PIN és a jelenlegi állapot dönti el az eredményt."
      },
      "overrideMissing": {
        "title": "A hangerő-felülbírálás nem érvényesült",
        "description": "Ellenőrizze a kiválasztott súlyosságot, a tényleges Hang viselkedést, a platformtámogatást és az előzmények részleteit."
      },
      "editorOverride": {
        "title": "Az Üzenetszerkesztő viselkedése eltér",
        "description": "A kifejezett eseményfelülbírálás megelőzi az eszköz alapértelmezéseit. A normál feloldás visszaállításához válassza az Öröklést."
      },
      "partialGroup": {
        "title": "A csoportból csak egy rész kapta meg",
        "description": "Szűrjön csoportra, és hasonlítsa össze az egyes eszközöket letiltott, kihagyott, sikertelen vagy nem támogatott eredmények szempontjából."
      },
      "actionsMissing": {
        "title": "Az értesítési műveletek hiányoznak",
        "description": "Győződjön meg róla, hogy az esemény és az eszköz támogatja a műveleteket, és a küldés műveletet kínáló útvonalat használt."
      },
      "receiptMissing": {
        "title": "Nem jelent meg Companion átvétel",
        "description": "A támogatás változó. Győződjön meg róla, hogy az átvételt kérték, és vizsgálja meg a nem párosított diagnosztikát. A hiány ismeretlen, nem a hiba bizonyítéka."
      },
      "triggerMissing": {
        "title": "A Belépési késleltetés megérkezett, de a Riasztás kiváltva nem",
        "description": "Győződjön meg róla, hogy a riasztó elérte a Riasztás állapotot, és a Riasztás kiváltva engedélyezve és irányítva van. A Belépési késleltetés soha nem helyettesíti."
      },
      "acceptedNotReceived": {
        "title": "Az Előzmények szerint Elfogadva, de a telefon nem jelenítette meg",
        "description": "Az Elfogadva csak azt jelenti, hogy a Home Assistant elfogadta a hívást. Ellenőrizze a hálózatot, az alkalmazásregisztrációt, az operációs rendszer korlátozásait, a csatornákat és az engedélyeket."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Alapvető teszt küldése",
        "description": "Győződjön meg róla, hogy a Home Assistant elfogadja a szolgáltatáshívást, és a kívánt végpont megkapja."
      },
      "rules": {
        "title": "Eseményszabályok hozzárendelése",
        "description": "Válasszon címzetteket és súlyosságot a regisztrált eseményekhez."
      },
      "editor": {
        "title": "Az üzenetek testreszabása",
        "description": "Nézze meg az előnézetben a fordításokat, helyőrzőket, viselkedést, átvételi szabályzatot és műveleteket."
      },
      "reminders": {
        "title": "Emlékeztetők beállítása",
        "description": "Válassza ki a csak időzítős vagy tevékenységhez kötött módot, az ismétlési időzítést és a korlátokat."
      },
      "configureDevice": {
        "title": "Az egyes eszközök beállítása",
        "description": "Állítsa be a nyelvet, az alapértelmezett módot, a súlyossági viselkedést, az átvételi szabályzatot és a szükséges platformfelülbírálásokat."
      },
      "groups": {
        "title": "Címzetti csoportok létrehozása",
        "description": "Hozzon létre újrahasználható csoportokat, és ellenőrizze, hogy minden tag engedélyezve van-e."
      },
      "discover": {
        "title": "Eszközök felderítése vagy hozzáadása",
        "description": "Regisztrálja az összes kívánt notify szolgáltatást, és adjon nekik egyértelmű nevet."
      },
      "actionable": {
        "title": "A szükséges műveletek engedélyezése",
        "description": "Részesítse előnyben a PIN-védett műveleteket, és a sikert ugyanúgy tesztelje, mint az elutasítást."
      },
      "history": {
        "title": "Az Értesítési előzmények ellenőrzése",
        "description": "Ellenőrizze az eszközönkénti kísérleteket, útvonalakat, elfogadást, átvételeket, hibákat és kihagyásokat."
      },
      "enable": {
        "title": "Értesítéskézbesítés engedélyezése",
        "description": "Kapcsolja be az Értesítéseket, és győződjön meg róla, hogy a Home Assistant notify szolgáltatások elérhetők."
      },
      "escalation": {
        "description": "Válasszon késleltetett további célokat, opcionális eseményeket és korlátozott ismétléseket.",
        "title": "Az eszkaláció óvatos hozzáadása"
      }
    },
    "title": "Értesítések súgója",
    "tableOfContents": "Értesítési súgótémák",
    "copyAria": "Példa másolása a vágólapra",
    "unavailable": "Az értesítési súgó átmenetileg nem elérhető.",
    "deliveryUnaffected": "Az értesítések beállítása és kézbesítése elérhető marad.",
    "security": {
      "coordinates": "Az értesítések és az előzményeik nem tárolhatnak GPS-koordinátákat vagy követő-payloadokat.",
      "receipts": "A Companion átvételek korrelált alkalmazásesemény megerősítését jelentik, nem azt, hogy valaki elolvasta vagy megértette az üzenetet.",
      "tokens": "A műveletaláírások, webhook-URL-ek, szolgáltatás-hitelesítő adatok és nyers payloadok ki vannak zárva a felhasználók számára látható előzményekből és súgó-metaadatokból.",
      "sharedDevices": "Tekintse át a megosztott táblagépeket, csoportokat, eszkalációs célokat és előnézeteket, mert az üzenetek felfedhetnek háztartási és biztonsági információkat.",
      "pin": "A PIN-eket csak biztonságos riasztási vagy incidensfolyamatokban ellenőrzi a rendszer, és soha nem tartoznak sablonokba, előnézetekbe, előzményekbe vagy diagnosztikába."
    },
    "readOnly": "Ez az útmutató csak olvasható. Megnyitása nem ment beállításokat, nem veti el a vázlatokat, és nem küld értesítéseket.",
    "metadataUnavailable": "Az élő értesítési nyilvántartást nem sikerült betölteni. A beállítási útmutató elérhető marad, de a műszaki listák hiányosak lehetnek.",
    "introduction": "Állítsa be, tesztelje és hárítsa el a RUBISE értesítéseinek hibáit az irányítástól az eszközön való átvételig. Ez az útmutató a jelenlegi értesítési motort követi."
  },
  "credentialManager": {
    "title": "Hitelesítők kezelése",
    "tabs": {
      "credentials": "Hitelesítők",
      "help": "Súgó",
      "readers": "Olvasók"
    },
    "actions": {
      "activity": "Tevékenység",
      "test": "Teszt",
      "add": "Hitelesítő hozzáadása",
      "close": "Bezárás",
      "next": "Következő",
      "previous": "Előző",
      "addOverride": "Felülbírálás hozzáadása",
      "removeSource": "Forrás eltávolítása",
      "applyFilters": "Szűrők alkalmazása",
      "runSafeTest": "Biztonságos teszt futtatása",
      "enroll": "Hitelesítő regisztrálása",
      "forgetReader": "Elavult olvasó elfelejtése",
      "configureBehavior": "Az olvasó viselkedésének beállítása",
      "configureSource": "Forrás beállítása vagy eltávolítása",
      "removeOverride": "Felülbírálás eltávolítása",
      "clearAll": "Mind törlése",
      "cleanupNow": "Takarítás most",
      "deleteFiltered": "Szűrt elemek törlése",
      "enableReader": "Olvasó engedélyezése",
      "disableReader": "Olvasó letiltása",
      "restoreReader": "Olvasó visszaállítása",
      "configureDefault": "Alapértelmezés beállítása",
      "addTag": "Címke vagy ujjlenyomat hozzáadása"
    },
    "labels": {
      "active": "Aktív",
      "signed_out": "Kijelentkeztetve",
      "disabled": "Letiltva",
      "removed": "Eltávolítva",
      "unavailable": "Nem elérhető",
      "event": "Esemény",
      "result": "Eredmény",
      "allUsers": "Minden felhasználó",
      "allCredentials": "Minden hitelesítő",
      "allReaders": "Minden olvasó",
      "chooseCredential": "Hitelesítő kiválasztása",
      "chooseReader": "Olvasó kiválasztása",
      "unknownReader": "Ismeretlen olvasó",
      "reader": "Olvasó",
      "orphaned": "Árva",
      "replaced": "Lecserélve",
      "credential": "Hitelesítő",
      "unknownUser": "Ismeretlen felhasználó",
      "securityCapability": "Biztonsági képesség",
      "additionalVerification": "További ellenőrzés",
      "review": "Áttekintés",
      "user": "Felhasználó",
      "label": "Címke"
    },
    "behavior": {
      "identifyOnly": "Csak azonosítás",
      "directAction": "Közvetlen művelet",
      "singleAction": "Egyetlen művelet",
      "inheritReader": "Olvasó öröklése",
      "credentialOnly": "Csak hitelesítő",
      "credentialThenPin": "Hitelesítő, majd PIN",
      "stateAware": "Állapotfüggő Élesítés / Hatástalanítás",
      "authorizeNextAction": "Hitelesítés"
    },
    "readers": {
      "overrides": "Hitelesítő- és olvasófelülbírálások",
      "sources": {
        "homeAssistant": "Home Assistant címkék",
        "esphome": "ESPHome-olvasók",
        "mqtt": "MQTT-olvasók",
        "rfBridge": "RF Bridge olvasók",
        "external": "Külső olvasók",
        "companion": "Home Assistant / Companion olvasók"
      },
      "safeFallback": "Biztonságos rendszertartalék",
      "inactiveGroup": "Nem elérhető, eltávolított és árva",
      "safeFallbackHelp": "Csak akkor használatos, ha sem a hitelesítő-olvasó felülbírálás, sem az olvasó alapértelmezése nem választ viselkedést.",
      "overridesHelp": "Csak akkor használja, ha egy hitelesítőnek egy olvasón másként kell viselkednie. A páros felülbírálások erősebbek a hitelesítő alapértelmezésénél; az árva felülbírálások láthatók maradnak, de nem adhatnak jogkört.",
      "retiredHelp": "Ez az olvasó az audithoz és az árva szabályzatok láthatóságához megmarad. Nem tud azonosítani, engedélyezni, regisztrálni vagy műveleteket végrehajtani.",
      "pairHelp": "Ez a kivétel csak a fent megnevezett hitelesítőre és olvasóra vonatkozik. Távolítsa el, hogy visszatérjen a hitelesítő alapértelmezéséhez.",
      "openEsphomeManager": "ESPHome-kezelő megnyitása",
      "labels": {
        "growStatus": "Grow-modul",
        "desiredMethod": "Kívánt módszer",
        "expectedFirmware": "Várt firmware",
        "observedFirmware": "Megfigyelt firmware"
      },
      "readiness": {
        "ready": "Készen áll a regisztrálásra",
        "notReady": "Nem áll készen a regisztrálásra"
      },
      "chooseExactBinding": "Válasszon pontos olvasókötést",
      "availableUnlinked": "Elérhető / nem kapcsolt ESPHome-olvasók",
      "physicalManagedByEsphome": "Az ESPHome-kezelő által kezelt fizikai olvasó",
      "exactBindingRequired": "Az ujjlenyomat-regisztrálás indítása előtt válasszon egy jelenlegi olvasókötést ellenőrzött olvasóazonosítóval.",
      "availableUnlinkedHelp": "Tekintse át azokat a kezelt ESPHome-olvasókat, amelyek nincsenek kapcsolva jelenlegi olvasókötéshez, életciklus-javításra szorulnak, vagy offline állapotban vannak.",
      "physicalManagedByEsphomeHelp": "A firmware-t, a modulbiztonságot, a helyreállítást, a cserét és a hardverdiagnosztikát az ESPHome-kezelő szabályozza. A Hitelesítők kezelése csak a logikai kötéseket és a regisztrálást kezeli.",
      "templatePolicy": "Meglévő sablonok",
      "chooseAdoptUser": "Válassza ki az ujjlenyomat tulajdonosát",
      "templatePolicyAdoptConfirm": "Egyező sablon átvétele",
      "templatePolicyFresh": "Regisztrálás a következő üres tárhelyre",
      "templatePolicyErase": "Sablonok törlése és friss regisztrálás",
      "templatePolicyAdopt": "Meglévő sablonok megtartása és átvétele (élő egyezés)",
      "templatePolicyAdoptMatched": "Egyező tárhely: {{slot}}. Válassza ki a felhasználót és a címkét. A tárhelyszám önmagában nem rendel tulajdonost.",
      "templatePolicyHelp": "Élő egyezést csak azután vegyen át, hogy az egyező tárhely megjelent; a tárhelyszámok soha nem rendelnek tulajdonost. A törlés a modul minden sablonját törli, a már felhasználókhoz rendelt ujjlenyomatokat is.",
      "templateInventory": "Fizikai modulleltár: {{occupied}} foglalt a(z) {{capacity}} tárhelyből.",
      "policySummary": "Viselkedés: {{behavior}} · Ellenőrzés: {{verification}} · Max. jogkör: {{capability}}"
    },
    "test": {
      "ready": "Kész",
      "needsAttention": "Figyelmet igényel",
      "testing": "Tesztelés…",
      "title": "Címkék és ujjlenyomatok tesztelése",
      "help": "Ez a teszt a felismerési készenlétet és a tényleges szabályzatot oldja fel. Soha nem regisztrál hitelesítőt, és nem működteti a riasztót.",
      "scanHelp": "Olvass be egy címkét vagy ujjat, hogy lásd, felismeri-e a rendszer. A teszt alatt az ezen az olvasón történő beolvasások csak itt mutatnak eredményt. Nem vezérlik a riasztót. A többi olvasó a szokásos módon működik.",
      "start": "Teszt indítása",
      "stop": "Teszt leállítása",
      "waiting": "Várakozás beolvasásra. Hátralévő idő: {{time}}",
      "ended": "A teszt véget ért.",
      "endedArmed": "A teszt véget ért, mert a riasztó már nincs hatástalanítva. A beolvasások újra a megszokott módon működnek.",
      "withoutScan": "Ellenőrzés beolvasás nélkül",
      "recognized": "Felismerve",
      "notRecognized": "Nem ismerhető fel",
      "refused": "Felismerve, de elutasítva",
      "outcome": "Normál használatban: {{result}}",
      "failed": "A beolvasási tesztet nem sikerült elindítani vagy frissíteni.",
      "reasons": {
        "credentialDisabled": "Ez a hitelesítő le van tiltva.",
        "userDisabled": "Ennek a személynek a fiókja le van tiltva.",
        "access": "Ennek a személynek a hozzáférése most nem érvényes.",
        "credentialKind": "Ez az olvasó nem fogad el ilyen típusú hitelesítőt.",
        "role": "Ennek a személynek a szerepköre nem engedélyezett ezen az olvasón.",
        "credentialReader": "Ez a hitelesítő nem engedélyezett ezen az olvasón.",
        "reader": "Ez az olvasó le van tiltva, vagy nem eléggé megbízható.",
        "action": "Ez a művelet nem engedélyezett, vagy nincs beállítva.",
        "tagContent": "A címke tartalma megváltozott, vagy nem ellenőrizhető.",
        "fingerprintModule": "Az ujjlenyomatmodul nem tudta ellenőrizni ezt a beolvasást.",
        "tagReader": "Ez a címke nincs beállítva ehhez az olvasóhoz.",
        "tagLimits": "A címke most nem használható. Ellenőrizze a napjait, időpontjait és az utolsó napját a Receptekben."
      }
    },
    "help": {
      "policy": "Szabályzat",
      "troubleshooting": "Hibaelhárítás",
      "verify": "Ellenőrzés",
      "present": "Bemutatás",
      "security": "Biztonság",
      "ownership": "Tulajdonlás",
      "flow": "Hogyan működik",
      "applyPolicy": "Szabályzat alkalmazása",
      "flowTitle": "A hitelesítők útja",
      "topics": "A Hitelesítők kezelése súgótémái",
      "presentHelp": "Egy olvasó jelent egy hitelesítőaliast.",
      "verifyHelp": "A RUBISE feloldja a felhasználóját, és ellenőrzi a hozzáférést.",
      "applyPolicyHelp": "Felülbírálás, olvasó alapértelmezése, majd biztonságos tartalék.",
      "troubleshootingHelp": "A Teszt segítségével élesítés vagy hatástalanítás nélkül megerősítheti a felismerést és a tényleges szabályzatot. Az ESPHome és az MQTT átvitelét a saját paneljeiken állítsa be. Az eltávolított olvasók auditálás céljából láthatók maradnak, amíg kifejezetten el nem felejti őket."
    },
    "activity": {
      "loading": "Betöltés…",
      "title": "Hitelesítői tevékenység",
      "records": "{{count}} rekord · {{page}}. oldal / {{pages}}",
      "records_one": "{{count}} rekord · {{page}}. oldal / {{pages}}",
      "cleanupHelp": "A takarítási műveletekhez rendszergazdai PIN és Konfigurációzár-engedély szükséges. A Szűrt elemek törléséhez legalább egy aktív szűrő kell.",
      "entry": "Hitelesítői tevékenység",
      "actions": {
        "credential_authenticated": "Hitelesítő elfogadva",
        "credential_denied": "Hitelesítő elutasítva",
        "credential_identity_denied": "Hitelesítő elutasítva",
        "credential_identity_seen": "Hitelesítő felismerve",
        "credential_identity_missing": "Ismeretlen hitelesítő",
        "credential_identity_unknown_reader": "Leolvasás ismeretlen olvasóról",
        "credential_identity_created": "Hitelesítő létrehozva",
        "credential_identity_deleted": "Hitelesítő törölve",
        "credential_alias_added": "Alias hozzáadva",
        "credential_alias_deleted": "Alias törölve",
        "credential_alias_revoked": "Alias visszavonva",
        "credential_removed": "Hitelesítő eltávolítva",
        "credential_authorization_defaults_changed": "Az engedélyezési alapértelmezések módosultak",
        "credential_enrollment_started": "Regisztrálás elindítva",
        "credential_enrollment_scan_captured": "Regisztrálási leolvasás rögzítve",
        "credential_enrollment_verified": "Regisztrálás ellenőrizve",
        "credential_enrollment_completed": "Regisztrálás befejezve",
        "credential_enrollment_cancelled": "Regisztrálás megszakítva",
        "credential_enrollment_failed": "Regisztrálás sikertelen",
        "credential_enrollment_confirmation_failed": "A regisztrálás megerősítése sikertelen",
        "credential_enrollment_duplicate": "A hitelesítő már regisztrálva van",
        "credential_enrollment_mismatch": "A regisztrálási leolvasások nem egyeztek",
        "credential_enrollment_wrong_device": "Leolvasás rossz olvasóról",
        "credential_enrollment_inventory_rejected": "Olvasóleltár elutasítva",
        "credential_enrollment_event_ignored": "Regisztrálási esemény figyelmen kívül hagyva",
        "credential_enrollment_changed": "Regisztrálás módosítva",
        "credential_enrollment_update": "Regisztrálás frissítve",
        "credential_session_started": "Engedélyezés elindítva",
        "credential_session_consumed": "Engedély felhasználva",
        "credential_session_denied": "Engedélyezés elutasítva",
        "credential_session_expired": "Engedély lejárt",
        "credential_session_invalidated": "Engedély megszakítva",
        "credential_session_absent": "Nincs aktív engedély",
        "credential_issuance_prepared": "Hitelesítő kiadása előkészítve",
        "credential_issuance_cancelled": "Hitelesítő kiadása megszakítva",
        "credential_issued": "Hitelesítő kiadva",
        "fingerprint_backend_mapping_removed": "Ujjlenyomat-leképezés eltávolítva",
        "fingerprint_delete_requested": "Ujjlenyomat törlése kérve",
        "credential_scan_test_started": "Beolvasási teszt elindítva",
        "credential_scan_test_ended": "Beolvasási teszt befejezve",
        "tag_run": "Címke használva"
      },
      "results": {
        "success": "Sikeres",
        "failure": "Sikertelen",
        "denied": "Elutasítva",
        "accepted": "Elfogadva",
        "failed": "Sikertelen",
        "info": "Infó",
        "pending": "Függőben",
        "cancelled": "Megszakítva"
      }
    },
    "add": {
      "failed": "A hitelesítőt nem sikerült létrehozni.",
      "help": "Először hozza létre a logikai hitelesítőt. Inaktív marad, amíg regisztrál vagy társít egy olvasóaliast."
    },
    "discovery": {
      "notAdded": "Nincs hozzáadva",
      "added": "Hozzáadva",
      "add": "Hozzáadás letiltva",
      "deviceId": "Home Assistant eszközazonosító",
      "title": "Olvasók keresése",
      "scanning": "Olvasók keresése…",
      "scan": "Valószínű olvasók keresése",
      "showAll": "Minden HA-eszköz megjelenítése",
      "unknownIntegration": "Ismeretlen integráció",
      "manual": "Speciális: hozzáadás Home Assistant eszközazonosítóval",
      "help": "Keresse meg a tag_scanned eseményeket küldő Home Assistant-eszközöket és a kezelt ESPHome-olvasókat. Az új olvasók letiltva és Csak azonosítás módban indulnak. A Home Assistant olvasó biztonságosan megtanulható az első leolvasáskor is.",
      "working": "Folyamatban…",
      "actions": {
        "enable": "Olvasó engedélyezése",
        "restore": "Olvasó visszaállítása",
        "open": "Olvasó megnyitása",
        "diagnose": "Olvasó diagnosztizálása",
        "add_to_reader_bindings": "Hozzáadás az olvasókötésekhez",
        "forget_and_add": "Elnyomás elfelejtése és hozzáadás",
        "retire_and_add": "Elavult kötés kivezetése és hozzáadás"
      },
      "states": {
        "not_registered": "Nincs regisztrálva",
        "active_current": "Jelenlegi kötés",
        "offline": "Az olvasó offline",
        "stale_incarnation": "Elavult olvasópéldány",
        "suppressed": "Az újrafelderítés el van nyomva",
        "disabled_current": "A jelenlegi kötés le van tiltva",
        "excluded_current": "A jelenlegi kötés ki van zárva"
      },
      "actionFailed": "Az olvasó életciklus-műveletét nem sikerült befejezni.",
      "noEsphomeReaders": "Nem található elérhető vagy nem kapcsolt ESPHome hitelesítőolvasó."
    },
    "defaults": {
      "title": "Hitelesítők alapértelmezései",
      "help": "Válassza ki, mit tegyen az egyes hitelesítő rendszerint minden kompatibilis olvasón. A konkrét hitelesítő-olvasó felülbírálás továbbra is erősebb."
    },
    "scope": {
      "manualCompatibility": "Speciális: régi vagy külső vezérlőazonosítók",
      "selectedHelp": "Az engedélyt csak a bejelölt RUBISE- vagy Home Assistant-vezérlők használhatják fel.",
      "anyHelp": "Bármely támogatott interaktív RUBISE- vagy Home Assistant-riasztóvezérlő felhasználhatja. A háttérautomatizálások és a rendszergazdai műveletek továbbra is ki vannak zárva.",
      "linkedHelp": "Az engedélyt csak az ehhez az olvasóhoz fizikailag vagy logikailag kapcsolt vezérlők használhatják fel. A dedikált kezelt olvasó a RUBISE beépített interaktív riasztóvezérlőihez kapcsolódik; a kezelt riasztópanel önmagához. Más, nem kapcsolt olvasókhoz használja a Kiválasztott vezérlők lehetőséget."
    },
    "policy": {
      "inheritHelp": "A következő beállított szabályzat használata az elsőbbségi láncban.",
      "identifyHelp": "Rögzíti, ki mutatta be a hitelesítőt, de nem engedélyez és nem működtet riasztási műveletet.",
      "authenticateHelp": "Rövid, egyszer használatos engedélyt hoz létre a következő jogosult interaktív riasztási műveletre.",
      "directHelp": "Azonnal kéri a beállított riasztási műveletet, miután minden hozzáférési és olvasóellenőrzés sikeres."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Ez a firmware védett újraflashelési folyamatot használ. Nyissa meg a kapcsolt ESPHome Builder definíciót, hajtsa végre a jelzett flashelési lépést, majd térjen vissza ide, miután az olvasó újra csatlakozott.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Műveletek függőben",
        "component_failed": "Összetevő hibás",
        "firmware_manifest_unavailable": "A jegyzék hiányzik",
        "firmware_mismatch": "Firmware-eltérés",
        "native_stage2_required": "2. szakasz szükséges",
        "native_stage2_ready": "Natívan védett",
        "protected_verified": "Védett",
        "unprotected": "Nem védett",
        "provisioning": "Előkészítés",
        "provisioning_required": "Beállítás szükséges",
        "recovery_required": "Helyreállítás szükséges",
        "verification_unavailable": "Az ellenőrzés nem elérhető",
        "inventory_mismatch": "Leltáreltérés",
        "replacement_suspected": "Csere gyanítható",
        "disabling": "Letiltás",
        "revision_stale": "Helyreállítás újra",
        "preview_required": "Helyreállítás újranyitása",
        "service_rejected": "Művelet elutasítva"
      },
      "working": "Folyamatban…",
      "actions": {
        "verify": "Ellenőrzés most",
        "provision": "Olvasó beállítása",
        "replace": "Modul cseréje",
        "disable": "Védelem letiltása",
        "recover": "Helyreállítás",
        "refreshStatus": "Firmware állapotának frissítése",
        "setup_new": "A modul beállítása",
        "verifyCredentials": "Hitelesítő adatok ellenőrzése",
        "restore_credentials": "Hitelesítő adatok visszaállítása",
        "enterCredentials": "Adja meg a modul engedélyezési hitelesítő adatait",
        "useFactoryProfile": "Szabványos Grow gyári profil használata",
        "recoverExisting": "Meglévő modul helyreállítása",
        "reconnectExisting": "Meglévő modul újracsatlakoztatása",
        "delete_slot": "Tárhely törlése",
        "manageSlots": "Mentett tárhelyek kezelése",
        "reviewSlots": "Mentett ujjlenyomatok áttekintése",
        "setup_with_templates": "Beállítás és sablonok áttekintése",
        "reconnect_existing": "Regisztrált modul újracsatlakoztatása"
      },
      "dialogTitles": {
        "provision": "Ujjlenyomatmodul védelme",
        "verify": "Ujjlenyomatmodul ellenőrzése",
        "replace": "Ujjlenyomatmodul cseréje",
        "disable": "Ujjlenyomat-védelem letiltása",
        "recover": "Ujjlenyomat-olvasó beállítása vagy javítása",
        "setup_new": "Modul védelme és beállítása",
        "restore_credentials": "Ellenőrzött modul-hitelesítő adatok visszaállítása",
        "restore_credentials_input": "Adja meg a modul engedélyezési hitelesítő adatait",
        "slots": "Mentett ujjlenyomat-tárhelyek",
        "delete_slot": "Mentett ujjlenyomat-tárhely törlése",
        "setup_with_templates": "Beállítás és a mentett ujjlenyomatok áttekintése",
        "reconnect_existing": "Regisztrált ujjlenyomatmodul újracsatlakoztatása"
      },
      "title": "Ujjlenyomatmodul védelme",
      "failure": "A védelmi ellenőrzés sikertelen: {{reason}}",
      "states": {
        "offline": "Az ujjlenyomat-olvasó offline.",
        "action_registration_pending": "Az olvasó online, de a szükséges Home Assistant műveletek még regisztrálódnak. Várjon röviden, majd frissítse a firmware állapotát.",
        "component_failed": "Az ujjlenyomatmodul nem válaszolt UART-on. Kösse az ESP32 TX-et a modul RX-éhez, az ESP32 RX-et a modul TX-éhez, közös földdel és 57 600 baudon. Az UART-jelek 3,3 V logikát használnak, de ez nem feltétlenül a modul tápfeszültsége: a modul V+ lábát az adatlapja szerinti feszültségre kösse (az optikai 300 tárhelyes Grow modulokhoz jellemzően 5 V). Ne kösse a TX-et TX-hez.",
        "firmware_manifest_unavailable": "Az olvasó nem tett közzé kompatibilis firmware-jegyzéket.",
        "firmware_mismatch": "Az élő firmware nem egyezik a beállított ujjlenyomat-biztonsági módszerrel.",
        "native_stage2_required": "A natív védelem 1. szakasza telepítve van. A regisztrálás vagy hitelesítés előtt flashelje a 2. szakaszt.",
        "native_stage2_ready": "A natív kétflashes védelem 2. szakasza aktív.",
        "protected_verified": "Ez az olvasó az ellenőrzött fizikai ujjlenyomatmodulhoz van kötve.",
        "provisioning": "A modul biztonságának beállítása folyamatban van. Az ujjlenyomatos engedélyezés továbbra is blokkolva van.",
        "unprotected": "A modulkötés le van tiltva. Egy másik, egyező foglalt tárhelyekkel rendelkező modul is elfogadható.",
        "replacement_suspected": "A csatlakoztatott modul nem igazolta a várt azonosságot. Az ujjlenyomatos engedélyezés karanténban van.",
        "recovery_required": "A helyi védelmi titok nem érhető el, vagy egy megszakadt művelet rendszergazdai helyreállítást igényel. A Grow modulok érvényes jelenlegi jelszó nélkül szoftveresen nem állíthatók vissza; használja a dokumentált gyártói helyreállítást, vagy cserélje a modult, ha egyetlen tárolt jelölt sem hitelesít.",
        "inventory_mismatch": "A modul tárhelyleltára váratlanul megváltozott. Az ujjlenyomatos hozzáférés visszaállítása előtt tekintse át a modult.",
        "provisioning_required": "A védelem engedélyezve van, de a fizikai modult le kell védeni, mielőtt az ujjlenyomatok műveleteket engedélyezhetnek.",
        "verification_unavailable": "Az utolsó modulellenőrzést nem sikerült befejezni. Az ujjlenyomatok használata előtt használja a Helyreállítást.",
        "disabling": "A modul gyári biztonsági értékekre áll vissza. Az ujjlenyomatos engedélyezés blokkolva marad, amíg a módosítás tartósan nem mentődik.",
        "esphome_entry_unavailable": "Az olvasó ESPHome-integrációs bejegyzése nincs betöltve. Töltse újra, és győződjön meg róla, hogy a csomópont újra csatlakozik.",
        "firmware_update_required": "A telepített firmware nem tud igény szerinti ujjlenyomat-állapotkérésre válaszolni. Flasheljen rá újra egy aktuális RUBISE-definíciót.",
        "firmware_response_timeout": "A RUBISE friss firmware-jegyzéket kért, de az olvasó nem válaszolt időben. Ellenőrizze a HA műveleti engedélyét, a kapcsolatot és a generált állapotműveletet.",
        "ha_actions_disabled": "A Home Assistant blokkolja az ESPHome-eszköz által küldött műveleteket. Nyissa meg a Beállítások > Eszközök és szolgáltatások > ESPHome menüpontot, nyissa meg az eszköz konfigurációját, és engedélyezze az „Allow the device to perform Home Assistant actions” beállítást.",
        "ha_actions_unknown": "A RUBISE nem tudta ellenőrizni a Home Assistant műveleti engedélyét ehhez az ESPHome-eszközhöz. Győződjön meg róla, hogy az ESPHome-integrációs bejegyzése továbbra is birtokolja a kezelt eszközt, be van töltve, és engedélyezi a Home Assistant műveleteket.",
        "unknown": "Az ujjlenyomat-készenlét nincs megerősítve. Frissítse vagy diagnosztizálja az olvasót az ESPHome-kezelőben.",
        "preview_required": "Ez a megerősítés lejárt, vagy már nem egyezik az olvasóval. Indítsa újra a műveletet a jelenlegi olvasókártyáról.",
        "service_rejected": "A Home Assistant elutasította az ujjlenyomat-művelet payloadját. Töltse újra a RUBISE-t, és próbálja újra a Helyreállítást. Ha továbbra is fennáll, flasheljen újra az olvasó YAML-jával.",
        "revision_stale": "Az olvasó konfigurációja megváltozott a megerősítés megnyitása után. Tekintse át a jelenlegi állapotot, és indítsa újra a műveletet.",
        "verification_required": "A firmware csatlakozott, de a tárolt modulhitelesítőt ebben az indítási munkamenetben még nem hitelesítették. Használja a Helyreállítást."
      },
      "freshEnrollmentRequired": "Minden ujjlenyomatot újra kell regisztrálni a csere modulon. A meglévő tárhelyszámokban nem bízik meg a rendszer.",
      "previews": {
        "replace": "A RUBISE új modulkötési generációt hoz létre. Minden korábbi ujjlenyomat-hitelesítő felfüggesztésre kerül, és újraregisztrálást igényel.",
        "verify": "A RUBISE hitelesíti a jelenlegi modult, és összeveti kapacitását, biztonsági szintjét és teljes tárhelyleltárát a védett rekorddal.",
        "recover": "A RUBISE először a jelenlegi titkot, a tartósított részleges szakaszpárokat és a megszakadt műveletek által hátrahagyott, nem karanténba helyezett helyi helyreállítási bejegyzéseket próbálja ki. Ezek az ellenőrzések csak olvasási jellegűek; a modul NVM-je csak egy sikeres hitelesítés után változik. Az ujjlenyomatok a végső ellenőrzés sikeréig blokkolva maradnak.",
        "provision": "A RUBISE megőrzi a fizikailag jelen lévő sablonokat, privát modul-jelszót és -címet állít be, ellenőrzi a tárhelyleltárt, és a hitelesítő adatokat ehhez a modulhoz köti.",
        "disable": "A RUBISE hitelesíti a jelenlegi modult, visszaállítja a jelszavát és címét a gyári értékekre, majd engedélyezi a régi, csak tárhelyalapú egyeztetést. Ez csökkenti a csere elleni védelmet.",
        "restore_credentials_input": "Adjon meg ismert jelenlegi jelszót és címet. A RUBISE csak olvasási hitelesítést és leltárellenőrzést végez, mielőtt bármit mentésre ajánlana.",
        "setup_new": "Ez az üres modul ismert gyári profillal hitelesített. Erősítse meg, mielőtt a RUBISE új kötési generációt hoz létre, és véletlenszerű védelmi hitelesítő adatokat telepít.",
        "restore_credentials": "A beküldött engedélyezési csomag hitelesített a jelenlegi indítási munkamenetben. Erősítse meg a kitakart eredményt, mielőtt visszaállítja a titkosított tárolóbejegyzést vagy véd egy üres modult.",
        "delete_slot": "Törlés előtt tekintse át ezt a nem kötött fizikai sablont. A kötött hitelesítőket a Hitelesítők kezelésében kell eltávolítani.",
        "slots": "A RUBISE hitelesíti a védett modult, és beolvassa a teljes tárhelyleltárát. Ez nem módosítja a modult.",
        "setup_with_templates": "Ez az első alkalommal látott modul ismert gyári profillal hitelesített, és mentett ujjlenyomatokat tartalmaz. A RUBISE a sablonok törlése nélkül védi, majd megnyitja a mentett ujjlenyomatok áttekintését.",
        "reconnect_existing": "A gyárilag hitelesített modul leltára pontosan egyezik ezzel a regisztrált olvasóval. A RUBISE visszaállítja a meglévő védett csomagot, és megőrzi a kötését, generációját és hitelesítő-hozzárendeléseit."
      },
      "refreshingStatus": "A firmware állapotának frissítése…",
      "statusReady": "Az ujjlenyomat-olvasó firmware-e és a Grow-modul készen áll a regisztrálásra.",
      "credentials": {
        "address": "A modul jelenlegi címe",
        "password": "A modul jelenlegi jelszava",
        "addressHelp": "Pontosan nyolc hexadecimális számjegy. Szokásos gyári cím: FFFFFFFF.",
        "passwordHelp": "Pontosan nyolc hexadecimális számjegy. Egyszer ellenőrzésre kerül, és soha nem kerül vissza a böngészőbe."
      },
      "appearsFactoryDefault": "Gyári alapértelmezettnek tűnik",
      "inventoryCount": "Ellenőrzött sablonok száma: {{count}}",
      "inventoryCount_one": "Ellenőrzött sablonok száma: {{count}}",
      "detection": {
        "unsupported": "Ez a firmware nem tud védett modulbeállítást végrehajtani.",
        "factory_empty": "Gyári alapértelmezettnek és üresnek tűnik. Készen áll a védett beállításra.",
        "unreachable": "A modul nem válaszolt a korlátozott, csak olvasási észlelési próbákra.",
        "known_protected": "A meglévő tárolt engedélyezési csomag hitelesíti ezt a modult.",
        "ambiguous": "A modul következetlenül válaszolt. A biztonság módosítása előtt vizsgálja meg a diagnosztikát.",
        "credentials_required": "A modul kommunikál, de a RUBISE egyik ismert engedélyezési csomagja sem hitelesíti.",
        "factory_with_templates": "A gyári hitelesítő adatok hitelesítenek, de vannak sablonok. A beállítás cserére vagy átvételi áttekintésre várva le van tiltva.",
        "known_recoverable": "Ugyanennek a modulkötésnek egy tartósított engedélyezési csomagja hitelesíti. A helyreállítás megőrzi a sablonjait, tárhelyeit, generációját és hitelesítőkötéseit."
      },
      "credentialResults": {
        "restore_known_binding": "A hitelesítő adatok egyeznek az olvasó megbízható modulkötésével.",
        "setup_empty": "A hitelesítő adatok egy üres modult hitelesítenek. A RUBISE új, védett hitelesítő adatokra cseréli őket.",
        "inventory_review_required": "A hitelesítő adatok hitelesítenek, de a leltár nem örökölheti ezt a kötést. Használjon cserét vagy átvételi áttekintést."
      },
      "credentialsAcknowledgement": "Csak az élő hitelesítés és a leltárellenőrzés sikere után mentse ezeket a hitelesítő adatokat.",
      "credentialsRestored": "A modul engedélyezési hitelesítő adatai ellenőrizve és visszaállítva. A regisztrálás előtt frissítse a készenlétet.",
      "setupAcknowledgement": "Tudomásul veszem, hogy a modul ehhez a RUBISE-telepítéshez lesz zárolva, amíg a védelmet online le nem tiltják.",
      "freshEnrollmentAcknowledgement": "Tudomásul veszem, hogy a korábbi ujjlenyomat-kötések felfüggesztésre kerülnek, és minden ujjlenyomatot újra kell regisztrálni.",
      "setupWarnings": "A Grow hardver nem tudja bizonyítani, hogy valóban új. A RUBISE véglegesen megváltoztatja a modul jelszavát és címét, és az új hitelesítő adatok csak a titkosított helyi tárolóban fognak létezni. A gyári vagy alapértelmezett konfigurációk a védelem engedélyezése alatt nem használhatják. Ha másik vezérlőre helyezi át, tiltsa le a védelmet, amíg a modul online van. Ha a tároló és a modul hitelesítő adatai is elvesznek, gyártói helyreállítás vagy a modul cseréje válhat szükségessé. A beállítás nem regisztrál és nem töröl ujjlenyomat-sablonokat.",
      "slots": {
        "delete": "Törlés",
        "slot": "{{slot}}. tárhely",
        "empty": "{{count}} üres tárhely",
        "empty_one": "{{count}} üres tárhely",
        "identifyAssign": "Azonosítás és hozzárendelés",
        "bindingSummary": "{{bound}} kötött · {{unbound}} nem kötött",
        "unbound": "Nem kötött fizikai sablon",
        "summary": "{{occupied}} / {{capacity}} tárhely foglalt",
        "none": "A modulon nincs mentett ujjlenyomat-sablon.",
        "bound": "Kötve: {{name}}. Távolítsa el a Hitelesítők kezelésében.",
        "deleted": "A mentett ujjlenyomat-tárhely törölve, az ellenőrzött leltár frissítve.",
        "deleteWarning": "Törli a(z) {{slot}}. fizikai tárhelyen tárolt ujjlenyomat-sablont? Ez nem vonható vissza."
      },
      "uiStates": {
        "ready": "Kész",
        "checking": "Modul ellenőrzése",
        "reviewTemplates": "Mentett ujjlenyomatok áttekintése",
        "reconnecting": "Automatikus újracsatlakozás",
        "replacementRequired": "Cseretárgyú áttekintés szükséges",
        "reconnectRequired": "Újracsatlakozási megerősítés szükséges"
      },
      "reconciliation": {
        "ready": "A modul automatikusan ellenőrizve.",
        "recovered": "A megszakadt modulvédelem automatikusan helyreállt.",
        "factory_empty": "Ez a modul gyári alapértelmezettnek tűnik, és készen áll a beállításra.",
        "unreachable": "A modul nem válaszolt a korlátozott engedélyezési ellenőrzésekre.",
        "ambiguous": "A modul válaszolt, de az állapotát nem lehetett biztonságosan besorolni.",
        "disable_completed": "A megszakadt védelemletiltási művelet automatikusan befejeződött.",
        "inventory_mismatch": "A mentett ujjlenyomat-leltár nem egyezik ezzel a regisztrált modullal.",
        "credentials_required": "A modul kommunikál, de egyetlen ismert engedélyezési csomag sem hitelesít.",
        "factory_with_templates": "Ez a modul gyári alapértelmezettnek tűnik, és mentett ujjlenyomatokat tartalmaz, amelyeket át kell tekinteni.",
        "factory_reconnect_required": "A regisztrált modul gyári engedélyezést használ, és újracsatlakozási megerősítést igényel.",
        "known_protected": "A regisztrált RUBISE engedélyezési csomag hitelesített.",
        "unsupported": "A telepített firmware nem támogatja ezt az egyeztetési folyamatot.",
        "known_recoverable": "Egy mentett helyreállítási hitelesítő hitelesített. Az olvasó használata előtt erősítse meg a helyreállítást."
      }
    },
    "companion": {
      "unassigned": "Hozzá nem rendelt",
      "assignedUser": "Hozzárendelt RUBISE-felhasználó",
      "chooseUser": "Válasszon felhasználót",
      "status": {
        "ready": "Kész",
        "notReady": "Nem kész"
      },
      "actions": {
        "disarm": "Hatástalanítás",
        "arm_home": "Élesítés otthon",
        "arm_away": "Élesítés távol",
        "arm_night": "Élesítés éjszaka",
        "arm_vacation": "Élesítés szabadság",
        "arm_custom_bypass": "Élesítés egyéni kihagyással"
      },
      "profiles": {
        "personal": "Személyes",
        "notification_only": "Csak értesítések",
        "shared_alarm_interface": "Riasztópanel"
      },
      "capabilities": {
        "supported": "Támogatott",
        "unsupported": "Nem támogatott",
        "unknown": "A képesség ismeretlen"
      },
      "check": "Készenlét ellenőrzése",
      "reason": "Készenlét: {{reason}}",
      "unassign": "Eszköz hozzárendelésének törlése",
      "configure": "Biztonság beállítása",
      "usageProfile": "Eszközhasználati profil",
      "actionOverrides": "Műveletenkénti felülbírálások",
      "dialogTitle": "Biztonságos műveletek — {{name}}",
      "policies": {
        "inherit": "Globális szabályzat öröklése",
        "secure_device": "Biztonságos eszközjóváhagyás",
        "secure_device_with_pin_fallback": "Biztonságos eszköz, PIN-tartalékkal",
        "rubise_pin": "RUBISE PIN"
      },
      "secureApproval": "Biztonságos eszközjóváhagyás",
      "title": "Személyes Companion eszközök",
      "pinFallback": "RUBISE PIN-tartalék engedélyezése",
      "defaultPolicy": "Alapértelmezett védett műveleti szabályzat",
      "ready": "A biztonságos eszközjóváhagyás készen áll.",
      "userSummary": "{{count}} hozzárendelt Companion eszköz",
      "userSummary_one": "{{count}} hozzárendelt Companion eszköz",
      "saved": "A Companion eszköz biztonsági beállítása mentve.",
      "notReady": "A biztonságos eszközjóváhagyás nem áll készen: {{reason}}.",
      "profileHelp": {
        "notification_only": "Csak értesítéseket fogad, és nem hagyhat jóvá védett műveleteket.",
        "personal": "Egy hozzárendelt felhasználó által irányított eszköz. Jogosult a biztonságos eszközjóváhagyásra.",
        "shared_alarm_interface": "Megosztott riasztóvezérlő. Kaphat értesítéseket, de nem helyettesíthet egy felhasználót a biztonságos jóváhagyáshoz."
      },
      "empty": "Nincs regisztrált Companion alkalmazás-értesítési cél. Először derítsen fel egyet az Eszközöknél.",
      "sosUnchanged": "Az SOS tudomásulvétele és lezárása megtartja a meglévő RUBISE PIN- és megbízható eszköz szabályzatát; ez a beállítás nem bővíti az SOS jogkörét.",
      "securityWarning": "Csak olyan személyes eszközt rendeljen hozzá, amelyet ez a felhasználó irányít. A megosztott riasztótáblagépek és a csak értesítést fogadó eszközök nem hagyhatnak jóvá védett műveleteket.",
      "pinFallbackHelp": "A meglévő PIN-műveletet hozza létre, ha a biztonságos jóváhagyás nem ajánlható fel biztonságosan. A biztonsági eltérés vagy az újrajátszás a gomb megérintése után sosem lép vissza tartalékra.",
      "secureApprovalHelp": "Lehetővé teszi, hogy ez a személyes eszköz az eszközhitelesítés után jóváhagyjon egy jogosult értesítési műveletet. Az engedély egyszer használatos, rövid élettartamú, és ehhez az eszközhöz, felhasználóhoz, művelethez és eseményhez kötött.",
      "description": "Rendeljen megbízható Companion alkalmazás-értesítési célokat a RUBISE-felhasználókhoz, és válassza ki, hogyan hagyják jóvá a védett riasztási műveleteket. A Hitelesítők kezelése az igazság forrása ennél a biztonsági viszonynál."
    },
    "errors": {
      "haReaderAddFailed": "A Home Assistant olvasót nem sikerült hozzáadni.",
      "defaultsSaveFailed": "A hitelesítők alapértelmezéseit nem sikerült menteni.",
      "activityLoadFailed": "A hitelesítői tevékenységet nem sikerült betölteni.",
      "readerPolicySaveFailed": "A hitelesítőolvasó szabályzatát nem sikerült menteni.",
      "readerRestoreFailed": "A hitelesítőolvasót nem sikerült visszaállítani.",
      "enrollmentFailed": "A hitelesítők regisztrálását nem sikerült befejezni.",
      "bindingSaveFailed": "A hitelesítőolvasó kötését nem sikerült menteni.",
      "haDiscoveryFailed": "A Home Assistant olvasóinak felderítését nem sikerült befejezni.",
      "esphomeDiscoveryFailed": "Az ESPHome olvasóinak felderítését nem sikerült befejezni.",
      "policyTestFailed": "A hitelesítői szabályzat tesztjét nem sikerült befejezni.",
      "bindingRemoveFailed": "A hitelesítőolvasó kötését nem sikerült eltávolítani.",
      "activityCleanupFailed": "A hitelesítői tevékenység takarítását nem sikerült befejezni.",
      "fingerprintPreviewFailed": "Az ujjlenyomat-védelem előnézetét nem sikerült betölteni.",
      "enrollmentStatusFailed": "A hitelesítők regisztrálási állapotát nem sikerült frissíteni.",
      "fingerprintOperationFailed": "Az ujjlenyomat-védelmi műveletet nem sikerült befejezni.",
      "readerLifecycleFailed": "A hitelesítőolvasó életciklus-változtatását nem sikerült befejezni.",
      "alarm_not_disarmed": "A teszt indítása előtt hatástalanítsd a riasztót.",
      "test_busy": "Egy másik teszt vagy regisztrálás folyik. Próbáld újra, ha befejeződött."
    },
    "capability": {
      "untrusted": "Nem megbízható",
      "identity_only": "Csak azonosítás",
      "authentication": "Hitelesítés",
      "direct_action": "Közvetlen művelet"
    },
    "actionTags": {
      "title": "Műveleteket futtató címkék",
      "count_one": "{{count}} címke",
      "count": "{{count}} címke",
      "edit": "Szerkesztés a Receptekben",
      "purpose": "Mire való?",
      "person": "Megmutatja, ki az illető",
      "personHelp": "Címke, kártya vagy ujj, amely az adott személy nevében élesít és hatástalanít.",
      "actions": "Műveleteket futtat",
      "actionsHelp": "Matrica vagy kód, amely lekapcsolja a lámpákat, éjszakára élesít és így tovább. A Receptekben állíthatja be.",
      "homeAssistantTitle": "Home Assistant-címkék",
      "homeAssistantHelp": "Ezekhez a RUBISE-ban nincs beállítás. Lehet, hogy a Home Assistant már használja őket egy automatizálásban.",
      "giveActions": "Műveletek hozzárendelése",
      "makePersonal": "Legyen személyes",
      "open": "Címke megjelenítése",
      "loadFailed": "A Home Assistant címkéit nem sikerült betölteni.",
      "labelFailed": "A nyomtatható címkét nem sikerült megnyitni."
    }
  },
  "mqttReliability": {
    "queueDepth": "Sorban álló üzenetek",
    "overflow": "Eldobott üzenetek",
    "expired": "Lejárt parancsok",
    "duplicates": "Ismétlődő parancsok",
    "retainedState": "Mentett brokerállapot",
    "retainedPolicy": "Mentett brokerértékek",
    "ignore": "Mentett értékek figyelmen kívül hagyása",
    "cleanup": "Függőben lévő topic-takarítás",
    "state_only": "Csak a mentett állapot megjelenítése",
    "trigger": "Mentett értékek kiválthatnak műveleteket"
  },
  "cameras": {
    "previewOff": "Automatikus előnézet kikapcsolva",
    "genericMediaOnly": "Az Általános kamera videót közvetít, nem észlelési eseményeket. Az „idle” kameraállapot nem jelent mozgást vagy személyt. Adjon hozzá gyártói vagy ONVIF észlelési forrást, vagy válasszon lent egy meglévő HA-entitást.",
    "availableDetectionSources": "Home Assistant észlelési források",
    "chooseDetectionSource": "Válasszon észlelési forrást",
    "sameDevice": "Ugyanaz az eszköz",
    "sameDeviceSources": "nem leképezett forrás ezen a HA-eszközön",
    "noPublishedSources": "A Home Assistant nem tett közzé észlelési entitásokat. Egy kamerakép önmagában nem tud személyészlelést biztosítani.",
    "catalogSafety": "Az új források eleinte csak diagnosztikai célúak. Az riasztási használat engedélyezése előtt válasszon pontos személyforrást és riasztózónát.",
    "refreshPartial": "A módosítás lehet, hogy mentésre került, de a kamera állapotát nem sikerült frissíteni. Újrapróbálkozás előtt frissítse az oldalt.",
    "snapshotSourceFailed": "A Home Assistant nem tudott állóképet lekérni. Ellenőrizze a kamera Állókép URL-jét vagy streamforrását a Home Assistantban.",
    "snapshotNotSupported": "Ennek a kamerának nincs működő pillanatkép-forrása. Állítson be állókép-szolgáltatót a Home Assistantban, vagy használjon ONVIF-pillanatképeket.",
    "attention": "Figyelmet igényel",
    "available": "Elérhető",
    "unavailable": "Nem elérhető",
    "configure": "Beállítás",
    "save": "Mentés",
    "close": "Bezárás",
    "onvif": {
      "password": "Jelszó",
      "up": "Döntés felfelé",
      "zoom_in": "Nagyítás",
      "username": "Felhasználónév",
      "left": "Forgatás balra",
      "zoom_out": "Kicsinyítés",
      "right": "Forgatás jobbra",
      "down": "Döntés lefelé",
      "port": "ONVIF port",
      "add": "Kamera hozzáadása",
      "topics": "eseménytopic",
      "ptzAvailable": "PTZ elérhető",
      "profiles": "médiaprofil",
      "test": "Kapcsolat tesztelése",
      "select": "Ennek a kamerának a használata",
      "ptzUnavailable": "Nincs PTZ-képesség",
      "probeReady": "A kapcsolat ellenőrizve",
      "relink": "ONVIF kamera újrakötése",
      "discover": "Helyi kamerák felderítése",
      "title": "Közvetlen ONVIF kamera hozzáadása",
      "host": "A kamera helyi IP-címe",
      "name": "Megjelenített név (opcionális)",
      "ptzControls": "Kamera forgatása, döntése és nagyítása",
      "safeDefaults": "Az eseménytopicok eleinte csak diagnosztikai célúak. A regisztrálás után kifejezetten válasszon riasztóbemenetet.",
      "clockProblem": "A kamera órája rosszul jár vagy nem olvasható, ezért a RUBISE figyelmen kívül hagyja az érzékeléseit. Állítsa be a kamera dátumát és idejét, majd ellenőrizzen egy élő érzékelést.",
      "haTransportGuidance": "A Home Assistantban nyissa meg a Beállítások > Eszközök és szolgáltatások > ONVIF > Beállítás menüpontot. Tapo C200 esetén először az UDP RTSP-átvitelt próbálja; az UDP multicast egy tesztben a Person eseményeket is kézbesítette, a TCP/HTTP viszont nem. Az RTSP-átvitel a videót szabályozza, ezért riasztási használat előtt minden kameránál ellenőrizzen egy élő Person eseményt."
    },
    "enable": "Engedélyezés",
    "disable": "Letiltás",
    "exclude": "Kizárás",
    "restore": "Visszaállítás",
    "forget": "Elfelejtés",
    "reconcile": "Képességek frissítése",
    "lifecycle": {
      "managed": "Kezelt",
      "disabled": "Letiltva",
      "excluded": "Kizárva"
    },
    "zone": "Zóna",
    "destination": {
      "diagnostics": "Csak diagnosztika",
      "ignore": "Mellőzés",
      "alert_only": "Csak jelzés",
      "alarm_sensor": "Riasztóérzékelő"
    },
    "type": {
      "motion": "Mozgás",
      "occupancy": "Jelenlét",
      "sound": "Hang",
      "tamper": "Szabotázs",
      "custom": "Egyéni",
      "pet": "Háziállat",
      "person": "Személy",
      "vehicle": "Jármű",
      "package": "Csomag",
      "doorbell": "Csengő",
      "intrusion": "Behatolás",
      "crying": "Síró baba",
      "glass_break": "Üvegtörés",
      "scene_change": "Jelenetváltozás",
      "line_crossing": "Vonal átlépése",
      "health_problem": "Kameraprobléma"
    },
    "title": "Kamerák",
    "stopTest": "Teszt leállítása",
    "alertOnly": "Csak jelzés",
    "working": "Folyamatban...",
    "openCamera": "Kamera megnyitása",
    "name": "Kamera neve",
    "destinationLabel": "RUBISE-használat",
    "add": "Kamera kezelése",
    "takeSnapshot": "Pillanatkép készítése",
    "alarmSensors": "Kameraérzékelők",
    "lastDetection": "Utolsó észlelés",
    "detectionType": "Észlelés típusa",
    "managed": "Kezelt kamerák",
    "candidates": "Home Assistant kamerák",
    "test": "Észlelések tesztelése",
    "group": {
      "home_assistant": "Home Assistant kamerák",
      "onvif": "Közvetlen ONVIF kamerák",
      "manual": "Általános / kézi kamerák",
      "unavailable": "Nem elérhető / javítást igényel"
    },
    "discover": "Kamerák felderítése",
    "noMedia": "Nincs kameraentitás",
    "detectionSource": "Észlelési entitás",
    "snapshotLoading": "Pillanatkép betöltése",
    "addManual": "Kameraforrás hozzáadása",
    "sourceEventType": "Forrás eseménytípusa",
    "onvifTopic": "ONVIF eseménytopic",
    "keepZone": "Jelenlegi zóna megtartása",
    "detections": "Észlelési csatornák",
    "mapTopic": "Hozzáadás diagnosztikaként",
    "testObserved": "Megfigyelt észlelések",
    "addDetection": "Észlelési forrás hozzáadása",
    "unknownTopics": "Le nem képezett ONVIF topicok",
    "snapshotAlt": "Kamera beállítási pillanatképe",
    "saved": "A kamerabeállítások mentve.",
    "identity": "Stabil forrásazonosító",
    "empty": "Még nincs kezelt kamera.",
    "cameraEntity": "Home Assistant kameraentitás (opcionális)",
    "errors": {
      "onvif_ptz_busy": "Egy másik PTZ-mozgás folyamatban van.",
      "onvif_credentials_invalid": "Adja meg a kamera felhasználónevét és jelszavát.",
      "onvif_endpoint_invalid": "Adjon meg érvényes helyi ONVIF-hosztot és portot.",
      "onvif_connect_timeout": "Az ONVIF kamera nem válaszolt időben.",
      "onvif_ptz_failed": "A PTZ-parancs sikertelen volt. Az észlelést ez nem érinti.",
      "onvif_endpoint_already_managed": "Ezt az ONVIF végpontot a RUBISE már kezeli.",
      "sensor_binding_conflict": "Ez az entitás már egy másik kezelt érzékelőhöz van kötve.",
      "camera_zone_required": "Az észlelés riasztásra használata előtt válasszon zónát.",
      "camera_test_already_active": "Egy kameraészlelési teszt már fut. Először állítsa le.",
      "onvif_discovery_failed": "Az ONVIF-felderítés sikertelen; adja meg a kamera címét kézzel.",
      "camera_detection_entity_missing": "Az észlelési entitás jelenleg nem érhető el a Home Assistantban.",
      "onvif_probe_busy": "Túl sok kamerakapcsolat-teszt fut. Próbálja újra rövidesen.",
      "onvif_ptz_unsupported": "Ez a kameraprofil nem támogatja a biztonságos folyamatos PTZ-mozgatást.",
      "camera_detection_source_conflict": "Ez az észlelési forrás már egy másik kameracsatornához van rendelve.",
      "camera_save_failed": "A kamerakonfigurációt nem sikerült menteni. Nem történt módosítás.",
      "onvif_discovery_unavailable": "A helyi ONVIF-felderítés nem érhető el; adja meg a kamera címét kézzel.",
      "onvif_connect_failed": "Nem sikerült csatlakozni az ONVIF kamerához. Ellenőrizze a címét és a hitelesítő adatait.",
      "camera_event_type_required": "Adja meg a pontos forrás-eseménytípust, mielőtt ezt az eseményt jelzésre vagy riasztásra használja.",
      "onvif_already_in_home_assistant": "Ez az ONVIF kamera már be van állítva a Home Assistantban. Használja inkább a HA-entitásait.",
      "onvif_dependency_unavailable": "Az opcionális ONVIF-könyvtárat nem sikerült telepíteni. A Home Assistant kameraészleléseit ez nem érinti.",
      "onvif_ptz_stop_failed": "A PTZ leállítási parancs sikertelen volt. Ellenőrizze a kamera helyzetét; az eszközoldali időkorlátnak le kell állítania a mozgást."
    },
    "onvifItem": "ONVIF eseményelem (pontos bevitel, pl. ishuman)",
    "snapshotPrivacy": "Ezt a beállítási előnézetet a RUBISE nem tárolja.",
    "error": "A kameraműveletet nem sikerült befejezni.",
    "snapshotUnavailable": "A Home Assistant nem biztosít pillanatkép-proxyt ehhez a kamerához.",
    "forgetConfirm": "Elfelejti ezt a kamerát és a tárolt közvetlen ONVIF hitelesítő adatokat?",
    "snapshotFailed": "A pillanatkép-kérés sikertelen volt; a kameraészlelést ez nem érinti.",
    "noDetections": "Nincs beállított észlelési forrás. Adjon hozzá egy támogatott Home Assistant entitást.",
    "discoveryUnavailable": "A kamerák felderítése nem érhető el. A kezelt kameraészlelések aktívak maradnak.",
    "intro": "Használja a kamerák észleléseit riasztóérzékelőként és jelzésként. Az élő videót a Home Assistant kezeli.",
    "manualMediaNote": "A csak videós források nem biztosítanak észleléseket. Riasztási használathoz kössön binary sensort vagy eseményentitást.",
    "monitor": "Figyelés",
    "manage": "Kezelés",
    "previous": "Előző",
    "next": "Következő",
    "seconds": "másodperc",
    "off": "Ki",
    "detectedAt": "Észlelve",
    "capturedAt": "Rögzítve",
    "refreshPreview": "Állókép frissítése",
    "noPreview": "Még nincs előnézet",
    "captureFailed": "A rögzítés sikertelen",
    "eventStills": "Észlelési állóképek",
    "captureInterval": "Automatikus előnézet",
    "noEventStills": "Nincs észlelési állókép",
    "captureQueued": "Állókép készítése sorba állítva.",
    "eventStillAlt": "Kamera észlelési állóképe",
    "captureOnDetection": "Állókép készítése ennél az észlelésnél",
    "actionsMore": "További műveletek",
    "overview": "Áttekintés",
    "diagnostics": "Diagnosztika",
    "useForAlerts": "Érzékelőjelzések",
    "useForAlarm": "Riasztás kiváltása",
    "observedLive": "Élő tevékenység megfigyelve",
    "inferredType": "A típus a névből következtetve",
    "advertisedOnly": "Elérhető, még nem megfigyelt",
    "addOrRepairSource": "Észlelési forrás hozzáadása vagy javítása",
    "advancedSource": "Forrás részletei és kézi leképezés",
    "neverObserved": "Még nincs rögzített észlelési tevékenység",
    "motionWarning": "Az általános mozgást rovarok, háziállatok vagy a kamera érzékenysége is kiválthatja. A riasztásra való használat előtt ellenőrizze a valódi eseményeket.",
    "access": "Mobilhozzáférés",
    "mobileControls": "Mobil kameravezérlők",
    "mobileAccess": "Ki láthatja ezt a kamerát",
    "mobileAccessModes": {
      "admin_only": "Csak rendszergazdák",
      "all": "Minden mobilprofil",
      "restricted": "Csak a kiválasztott felhasználók"
    },
    "mobileAccessAllow": "Engedélyezett felhasználók",
    "mobileAccessMode": "Megtekintési szabályzat",
    "mobileAccessDeny": "Kizárt felhasználók",
    "addCatalogDetection": "Hozzáadás a katalógusból",
    "addManualDetection": "Hozzáadás kézzel"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Tároló: {used}; helyreállítás: {recovery}; szabad: {free}",
      "capacityForecast": "Napló növekedése: {daily}/nap; tartalék kitartása: {days} nap (visszanyerés nélkül)",
      "capacityWarning": "A tároló 7 napon belül elérheti a naplótartalékát.",
      "pendingMutations": "Függőben: {count}; becsült méret: {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Az exportálás belefér az importáló korlátaiba.",
      "importWarning": "Az exportálás az importáló korlátai közelében vagy azokon kívül van, vagy a kompatibilitás ismeretlen.",
      "importNearLimit": "Az exportálás belefér, de közel van az importáló méretkorlátjához.",
      "importIncompatible": "Az exportálás nem felel meg a jelenlegi importálási korlátoknak vagy sémának.",
      "importUnknown": "Az exportálás kompatibilitása ismeretlen, mert a HTTP-korlát nem elérhető."
    }
  }
};
