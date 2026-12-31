export default {
  "meta": {
    "id": "cs",
    "label": "Czech",
    "nativeLabel": "Čeština",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panel RUBISE Home Alarm se nepodařilo načíst."
    },
    "tabs": {
      "overview": "Přehled",
      "users": "Uživatelé",
      "modes": "Režimy",
      "zones": "Zóny",
      "sensors": "Senzory",
      "rfBridge": "RF Bridge",
      "devices": "Zařízení",
      "recipes": "Recepty",
      "esphomeManager": "Správce ESPHome",
      "notifications": "Oznámení",
      "sensorAlerts": "Upozornění senzorů",
      "system": "Systém",
      "mqttManager": "Správce MQTT",
      "help": {
        "overview": "Aktuální stav alarmu a souhrn nastavení.",
        "users": "PINy, role a přístupové údaje.",
        "modes": "Chování režimů zastřežení.",
        "zones": "Skupiny senzorů a oblasti.",
        "sensors": "Spravované senzory alarmu.",
        "sensorAlerts": "Pravidla upozornění pro jednotlivé senzory.",
        "notifications": "Zařízení, skupiny a pravidla oznámení.",
        "recipes": "Akce spouštěné alarmem a plány.",
        "devices": "Vyhledání entit Home Assistantu.",
        "mqttManager": "Most MQTT a zjišťování.",
        "rfBridge": "Párování a diagnostika integrovaných RF senzorů.",
        "esphomeManager": "Zařízení ESPHome a generátor YAML.",
        "system": "Globální nastavení.",
        "alarmCard": "Přizpůsobení karty alarmu na dashboardu a pomocník nastavení.",
        "sos": "Tichý nátlak, zdroje paniky a nouzové incidenty."
      },
      "alarmCard": "Karta alarmu",
      "sos": "SOS / nátlak"
    },
    "common": {
      "actions": "Akce",
      "add": "Přidat",
      "adding": "Přidávání…",
      "advancedMode": "Pokročilý režim",
      "alarm": "Alarm",
      "all": "Vše",
      "apply": "Použít",
      "available": "k dispozici",
      "bindings": "vazeb",
      "cancel": "Zrušit",
      "close": "Zavřít",
      "change": "Změnit",
      "clear": "Vymazat",
      "confirm": "Potvrdit",
      "conflict": "Nastavení byla změněna jinde. Před uložením je obnovte a zkontrolujte.",
      "continue": "Pokračovat",
      "copy": "Kopírovat",
      "copied": "zkopírováno",
      "delete": "Smazat",
      "disable": "Vypnout",
      "diagnostics": "Diagnostika",
      "disabled": "vypnuto",
      "duplicate": "Duplikovat",
      "edit": "Upravit",
      "enable": "Zapnout",
      "enabled": "zapnuto",
      "error": "Chyba",
      "export": "Exportovat",
      "import": "Importovat",
      "inactive": "Neaktivní",
      "active": "Aktivní",
      "id": "ID",
      "language": "Jazyk",
      "loading": "Načítání",
      "managed": "Spravováno",
      "no": "Ne",
      "never": "nikdy",
      "none": "Žádné",
      "refresh": "Obnovit",
      "reload": "Načíst znovu",
      "remove": "Odebrat",
      "replace": "Nahradit",
      "retry": "Zkusit znovu",
      "reset": "Resetovat",
      "resetStats": "Resetovat statistiky",
      "save": "Uložit",
      "saved": "Uloženo",
      "saving": "Ukládání…",
      "search": "Hledat",
      "settings": "Nastavení",
      "showAll": "Zobrazit vše ({{count}})",
      "showAll_one": "Zobrazit vše ({{count}})",
      "showAll_few": "Zobrazit vše ({{count}})",
      "showLess": "Zobrazit méně",
      "unavailable": "nedostupné",
      "unknown": "Neznámé",
      "unsaved": "Neuloženo",
      "validate": "Ověřit",
      "yes": "Ano",
      "states": {
        "disarmed": "Odstřeženo",
        "armed_home": "Zastřeženo doma",
        "armed_away": "Zastřeženo pryč",
        "armed_night": "Zastřeženo noc",
        "armed_vacation": "Zastřeženo dovolená",
        "armed_custom_bypass": "Zastřeženo s vlastním vyřazením",
        "arming_home": "Zastřežování doma",
        "arming_away": "Zastřežování pryč",
        "arming": "Zastřežování",
        "pending": "Čeká",
        "triggered": "Spuštěn alarm",
        "sos_triggered": "SOS / nátlak spuštěn",
        "sos_cleared": "SOS / nátlak ukončen"
      },
      "print": "Tisk",
      "deleteConfirm": "Smazat {{name}}?",
      "help": "Nápověda",
      "enabledLabel": "Zapnuto",
      "disabledLabel": "Vypnuto",
      "typeToConfirm": "Pro potvrzení zadejte frázi",
      "ok": "OK",
      "hide": "Skrýt"
    },
    "errors": {
      "unexpected": "Došlo k neočekávané chybě",
      "loadConfig": "Nastavení se nepodařilo načíst",
      "panelSectionFailed": "Část panelu se nepodařilo načíst",
      "saveFailed": "Uložení selhalo",
      "adminPinRequired": "Pro tuto změnu je vyžadován PIN správce",
      "reloadFailed": "Opětovné načtení selhalo",
      "actionFailed": "Akce selhala",
      "sectionFailedToLoad": "Část panelu se nepodařilo načíst",
      "sectionFailedToRender": "Část panelu se nepodařilo vykreslit",
      "configReloadFailed": "Opětovné načtení nastavení selhalo",
      "retry": "Zkusit znovu",
      "reloadPanel": "Znovu načíst panel",
      "resumeRecovered": "Panel byl po obnovení prohlížeče zotaven",
      "activeTabUnavailable": "Aktivní sekce již není dostupná",
      "adminPinTitle": "Potvrďte PINem správce",
      "admin_pin_required": "Pro tuto změnu je vyžadován PIN správce",
      "transitionRecovered": {
        "title": "Přechod alarmu byl zotaven",
        "message": "Předchozí zastřežování se nedokončilo a alarm byl vrácen do stavu Odstřeženo."
      },
      "adminPinNotEntered": "Neuloženo. Tato změna vyžaduje PIN správce.",
      "adminPinWrong": "Neuloženo. Tento PIN správce je nesprávný.",
      "door_side_unknown": "RUBISE dveře zřetelně nezachytil. Jednou je otevřete nebo zavřete a odpovězte znovu.",
      "integrated_rf_bridge_disabled": "RF Bridge je vypnutý. Zapněte ho v nastavení RF Bridge.",
      "notifications_disabled": "Oznámení jsou vypnutá. Zapněte je v části Oznámení.",
      "notification_device_disabled": "Toto zařízení zatím nepřijímá upozornění RUBISE. Nejdříve ho zapněte.",
      "no_enabled_notification_targets": "Oznámení zatím nemá zapnuté žádné zařízení.",
      "pin_already_in_use": "Tento PIN se už používá. Zvolte jiný.",
      "invalid_pin_format": "PIN má 4 až 10 číslic."
    },
    "overview": {
      "currentState": "Aktuální stav",
      "armDisarm": "Zastřežit / odstřežit",
      "dashboards": "Dashboard",
      "enterPin": "Zadejte PIN",
      "pinRequired": "Vyžadován PIN",
      "submit": "Odeslat",
      "cancelAction": "Zrušit",
      "noActiveZones": "Žádné aktivní zóny",
      "sensorsOnline": "Senzory online",
      "zonesCovered": "Pokryté zóny",
      "recentActivity": "Nedávná aktivita",
      "cards": {
        "notificationTargets": "Cíle oznámení",
        "sensorSummary": "Souhrn senzorů",
        "systemSetup": "Nastavení systému",
        "automationSummary": "Souhrn automatizací",
        "companionTargets": "Cíle oznámení Companion",
        "cameras": "Spravované kamery"
      },
      "metrics": {
        "enabled": "Zapnuto",
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "total": "Celkem",
        "managed": "Spravované",
        "known": "Známé",
        "alerts": "Upozornění",
        "armModes": "Režimy zastřežení",
        "visibleZones": "Viditelné zóny",
        "admins": "Správci",
        "otherUsers": "Ostatní uživatelé",
        "alarmActions": "Akce alarmu",
        "inputAdapters": "Vstupní adaptéry",
        "schedules": "Plány",
        "targets": "Cíle",
        "alertRules": "Pravidla upozornění",
        "users": "Uživatelé",
        "reactions": "Reakce",
        "actionSchedules": "Plány akcí",
        "vacationSchedules": "Plány dovolené",
        "alarmSchedules": "Plány alarmu",
        "paired": "Spárováno",
        "warnings": "Varování",
        "bursts": "Dávky",
        "runtime": "Provoz",
        "devices": "Zařízení",
        "panels": "Panely"
      },
      "status": {
        "allTargetsReachable": "Všechny zapnuté cíle jsou dosažitelné",
        "noEnabledTargets": "Žádné zapnuté cíle oznámení",
        "noActiveSensorAlerts": "Žádná aktivní upozornění senzorů",
        "historyPanelEnabled": "Panel Historie je zapnutý",
        "historyPanelDisabled": "Panel Historie je vypnutý",
        "noAutomationRecipes": "Žádné nastavené recepty automatizace",
        "moreUnavailable": "Dalších nedostupných: {{count}}",
        "moreUnavailable_one": "Další nedostupný: {{count}}",
        "moreUnavailable_few": "Další nedostupné: {{count}}",
        "armModesEnabled": "Zapnutých režimů zastřežení: {{count}}",
        "armModesEnabled_one": "Zapnutý režim zastřežení: {{count}}",
        "armModesEnabled_few": "Zapnuté režimy zastřežení: {{count}}",
        "usersGuests": "Uživatelé: {{users}}, hosté: {{guests}}",
        "reactionsSchedules": "Reakce: {{reactions}}, plány: {{schedules}}",
        "targetsCount": "Cílů: {{count}}",
        "targetsCount_one": "Cíl: {{count}}",
        "targetsCount_few": "Cíle: {{count}}",
        "knownSensorsCount": "Známých senzorů: {{count}}",
        "knownSensorsCount_one": "Známý senzor: {{count}}",
        "knownSensorsCount_few": "Známé senzory: {{count}}",
        "sensorAlertsCount": "Upozornění senzorů: {{count}}",
        "sensorAlertsCount_one": "Upozornění senzoru: {{count}}",
        "sensorAlertsCount_few": "Upozornění senzorů: {{count}}",
        "actionTargetsCount": "Cílů akcí: {{count}}",
        "actionTargetsCount_one": "Cíl akce: {{count}}",
        "actionTargetsCount_few": "Cíle akcí: {{count}}"
      },
      "hero": {
        "title": "Aktuální stav alarmu",
        "description": "Přehled je dashboard stavu a navigace. K zastřežení a odstřežení použijte Chytrou kartu alarmu.",
        "ready": "Připraveno",
        "protected": "Chráněno",
        "pending": "Zastřežování nebo čekání",
        "triggered": "Alarm spuštěn",
        "triggeredBy": "Spustil jej {{sensor}}",
        "exitDelay": "Zpoždění odchodu: {{seconds}} s",
        "entryDelay": "Zpoždění vstupu: {{seconds}} s",
        "waiting": "Čeká se na aktualizaci",
        "lastActivity": "Poslední aktivita: {{sensor}} · {{time}}",
        "noActivity": "Žádná nedávná aktivita senzorů"
      },
      "actions": {
        "openAlarmCard": "Otevřít Kartu alarmu",
        "openHistory": "Otevřít Historii",
        "enableHistory": "Zapnout Historii",
        "openNotifications": "Otevřít Oznámení",
        "openSensors": "Otevřít Senzory",
        "openSensorAlerts": "Otevřít Upozornění senzorů",
        "openSystem": "Otevřít Systém",
        "openUsers": "Otevřít Uživatele",
        "openRecipes": "Otevřít Recepty",
        "openRfBridge": "Otevřít RF Bridge",
        "openEspHome": "Otevřít Správce ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Informace",
        "warn": "Vyžaduje pozornost",
        "critical": "Kritické",
        "neutral": "Stav"
      },
      "health": {
        "title": "Stav systému",
        "description": "Kompaktní karty stavu hlavních podsystémů RUBISE Home Alarm.",
        "notifications": {
          "title": "Cíle oznámení",
          "ok": "Všechny zapnuté cíle jsou dosažitelné",
          "unavailable": "Nedostupných cílů: {{count}}",
          "unavailable_one": "Nedostupný cíl: {{count}}",
          "unavailable_few": "Nedostupné cíle: {{count}}",
          "disabled": "Oznámení jsou vypnuta"
        },
        "sensors": {
          "title": "Souhrn senzorů",
          "ok": "Nejsou hlášeny žádné aktivní senzory",
          "active": "Aktivních senzorů: {{count}}",
          "active_one": "Aktivní senzor: {{count}}",
          "active_few": "Aktivní senzory: {{count}}"
        },
        "system": {
          "title": "Nastavení systému",
          "ok": "Základní nastavení vypadá připraveně",
          "historyOff": "Panel Historie je vypnutý"
        },
        "automation": {
          "title": "Souhrn automatizací",
          "summary": "Reakce: {{reactions}} · plány: {{schedules}}",
          "invalid": "Neplatných plánů: {{count}}",
          "invalid_one": "Neplatný plán: {{count}}",
          "invalid_few": "Neplatné plány: {{count}}"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Provoz aktivní",
          "enabled": "Zapnuto, čeká na aktivitu",
          "disabled": "Integrovaný RF Bridge je vypnutý"
        },
        "esphome": {
          "title": "Správce ESPHome",
          "summary": "Spravovaných zařízení: {{count}}",
          "summary_one": "Spravované zařízení: {{count}}",
          "summary_few": "Spravovaná zařízení: {{count}}",
          "empty": "Žádná spravovaná zařízení"
        }
      },
      "attention": {
        "title": "Vyžaduje pozornost",
        "description": "Položky k řešení s jasným důvodem a dopadem.",
        "notificationsDisabled": {
          "title": "Oznámení jsou vypnuta",
          "description": "RUBISE je nastaven tak, aby neodesílal oznámení.",
          "reason": "Globální přepínač Oznámení je vypnutý.",
          "impact": "Události alarmu, SOS a Upozornění senzorů se mohou stále zaznamenávat, ale nikdo nebude upozorněn prostřednictvím nastavených cílů."
        },
        "noNotificationTargets": {
          "title": "Nejsou nastaveny žádné cíle oznámení",
          "description": "Pro odesílání upozornění není žádný cíl.",
          "reason": "Není nastavena žádná mobilní aplikace, služba notify ani cíl vlastní události.",
          "impact": "I když jsou oznámení zapnutá, RUBISE nemá kam odeslat zprávy o alarmu nebo upozornění senzorů."
        },
        "notificationUnavailable": {
          "title": "Nedostupných cílů oznámení: {{count}}",
          "title_one": "Nedostupný cíl oznámení: {{count}}",
          "title_few": "Nedostupné cíle oznámení: {{count}}",
          "description": "Jeden nebo více zapnutých cílů oznámení je momentálně nedosažitelných.",
          "reason": "Zapnutých cílů, které hlásí nedostupnost nebo chybějící informaci o dostupnosti: {{count}}.",
          "reason_one": "Zapnutý cíl, který hlásí nedostupnost nebo chybějící informaci o dostupnosti: {{count}}.",
          "reason_few": "Zapnuté cíle, které hlásí nedostupnost nebo chybějící informaci o dostupnosti: {{count}}.",
          "impact": "Důležitá oznámení o alarmu nebo upozornění senzorů nemusí dorazit na všechna zamýšlená zařízení nebo služby."
        },
        "noManagedSensors": {
          "title": "Žádné spravované senzory alarmu",
          "description": "Alarm nemá žádný spravovaný soupis senzorů k vyhodnocení.",
          "reason": "Nejsou nastaveny žádné senzory spravované RUBISE.",
          "impact": "Zóny a režimy alarmu nemohou chránit domov, dokud nejsou senzory přidány a přiřazeny."
        },
        "activeSensors": {
          "title": "Aktivních senzorů: {{count}}",
          "title_one": "Aktivní senzor: {{count}}",
          "title_few": "Aktivní senzory: {{count}}",
          "description": "Senzory jsou aktivní, když to stav alarmu činí důležitým.",
          "reason": "Alarm je zastřežen, zastřežuje se, čeká nebo je spuštěn a aktivních senzorů je {{count}}.",
          "reason_one": "Alarm je zastřežen, zastřežuje se, čeká nebo je spuštěn a aktivní senzor je {{count}}.",
          "reason_few": "Alarm je zastřežen, zastřežuje se, čeká nebo je spuštěn a aktivní senzory jsou {{count}}.",
          "impact": "Otevřené nebo aktivní senzory mohou ovlivnit připravenost, zpoždění vstupu a odchodu nebo aktuální kontext spuštění."
        },
        "sensorAlertsDisabled": {
          "title": "Upozornění senzorů jsou nastavena, ale vypnuta",
          "description": "Tichá upozornění na přítomnost jsou nastavena, ale nespustí se.",
          "reason": "Pravidel Upozornění senzorů: {{count}}, přitom je funkce Upozornění senzorů vypnutá.",
          "reason_one": "Pravidlo Upozornění senzorů: {{count}}, přitom je funkce Upozornění senzorů vypnutá.",
          "reason_few": "Pravidla Upozornění senzorů: {{count}}, přitom je funkce Upozornění senzorů vypnutá.",
          "impact": "Hlavní alarm se nemění, ale tato pravidla určená jen k oznamování neupozorní, když se odpovídající senzory nebo zóny aktivují."
        },
        "historyDisabled": {
          "title": "Panel Historie je vypnutý",
          "description": "Podrobný nativní panel Historie není zaregistrován.",
          "reason": "Nastavení panelu Historie alarmu je vypnuté.",
          "impact": "Přehled může stále zobrazit krátký souhrn nedávné aktivity, ale podrobné časové osy, přehrávání, teplotní mapy a exporty nejsou z postranního panelu dostupné."
        },
        "noAdmins": {
          "title": "Nejsou nastaveni žádní správci",
          "description": "Žádný uživatel RUBISE aktuálně nemá roli správce.",
          "reason": "V seznamu Uživatelé není žádný uživatel s rolí správce.",
          "impact": "Správa a obnova mohou být nejasné, protože akce vyhrazené správcům vyžadují účet správce."
        },
        "invalidSchedules": {
          "title": "Neplatných plánů: {{count}}",
          "title_one": "Neplatný plán: {{count}}",
          "title_few": "Neplatné plány: {{count}}",
          "description": "Některé plány Receptů se nepodařilo zaregistrovat v plánovači.",
          "reason": "Plány s neplatným časem, dnem, akcí nebo bezpečnostním nastavením: {{count}}.",
          "reason_one": "Plán s neplatným časem, dnem, akcí nebo bezpečnostním nastavením: {{count}}.",
          "reason_few": "Plány s neplatným časem, dnem, akcí nebo bezpečnostním nastavením: {{count}}.",
          "impact": "Tyto plány se nespustí, dokud nebude jejich nastavení opraveno."
        },
        "noNextRun": {
          "title": "Plánů bez dalšího spuštění: {{count}}",
          "title_one": "Plán bez dalšího spuštění: {{count}}",
          "title_few": "Plány bez dalšího spuštění: {{count}}",
          "description": "U některých zapnutých plánů se aktuálně nepředpokládá další spuštění.",
          "reason": "Zapnutých plánů bez budoucího času spuštění: {{count}}.",
          "reason_one": "Zapnutý plán bez budoucího času spuštění: {{count}}.",
          "reason_few": "Zapnuté plány bez budoucího času spuštění: {{count}}.",
          "impact": "Plán může být záměrně mimo rozsah, nebo může potřebovat upravit dny, čas, akce či omezení režimů."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge je vypnutý, ale existují spárované senzory",
          "description": "Spárované RF senzory existují, ale provoz integrovaného RF Bridge je vypnutý.",
          "reason": "RF Bridge má uložené spárované senzory, zatímco integrovaný příjem RF je vypnutý.",
          "impact": "Uložené definice RF senzorů zůstávají, ale živá RF aktivita se přes integrovaný bridge nezpracuje."
        },
        "rfWarnings": {
          "title": "Varování RF Bridge: {{count}}",
          "title_one": "Varování RF Bridge: {{count}}",
          "title_few": "Varování RF Bridge: {{count}}",
          "description": "Diagnostika RF Bridge našla skupiny varování, které mohou vyžadovat kontrolu.",
          "reason": "Aktuálně hlášené skupiny varování RF Bridge: {{count}}.",
          "reason_one": "Aktuálně hlášená skupina varování RF Bridge: {{count}}.",
          "reason_few": "Aktuálně hlášené skupiny varování RF Bridge: {{count}}.",
          "impact": "U některých RF senzorů mohou být problémy s mapováním, rozpoznáním, potlačením nebo schopností spustit alarm."
        },
        "esphomeWarnings": {
          "title": "Varování ESPHome: {{count}}",
          "title_one": "Varování ESPHome: {{count}}",
          "title_few": "Varování ESPHome: {{count}}",
          "description": "Správce ESPHome má varování z generování nebo na úrovni zařízení.",
          "reason": "Aktuálně hlášená varování ESPHome: {{count}}.",
          "reason_one": "Aktuálně hlášené varování ESPHome: {{count}}.",
          "reason_few": "Aktuálně hlášená varování ESPHome: {{count}}.",
          "impact": "Vygenerované panely nebo spravované moduly mohou stále fungovat, ale než se na ně spolehnete, měli byste zkontrolovat jejich nastavení."
        },
        "labels": {
          "reason": "Důvod:",
          "impact": "Proč na tom záleží:"
        },
        "dismiss": "Skrýt",
        "dismissAria": "Skrýt: {{title}}",
        "showDismissed": "Zobrazit skryté ({{count}})",
        "showDismissed_one": "Zobrazit skryté ({{count}})",
        "showDismissed_few": "Zobrazit skryté ({{count}})",
        "dismissedDescription": "Aktuální upozornění jsou skryta. Znovu se zobrazí, pokud se změní související stav.",
        "notificationRuleNoRecipients": {
          "title": "Pravidlo „{{rule}}“ nikoho neupozorní",
          "description": "Toto oznámení je zapnuté, ale žádná z jeho skupin nemá zapnutý telefon ani cíl.",
          "reason": "Každá skupina v tomto pravidle je prázdná nebo mají vypnutá zařízení či nejsou přiřazena správci.",
          "impact": "Když k tomu dojde, RUBISE to zaznamená, ale nikdo oznámení nedostane. Přidejte do skupiny zařízení nebo zvolte jinou skupinu."
        }
      },
      "registry": {
        "description": "Aktuální provozní stav ze sdílených kontrol backendu. Zdravé volitelné systémy zůstávají kompaktní.",
        "openConfiguration": "Zkontrolovat nastavení",
        "healthySystems": "Zdravé systémy ({{count}})",
        "healthySystems_one": "Zdravé systémy ({{count}})",
        "healthySystems_few": "Zdravé systémy ({{count}})",
        "loading": "Stav systému se načítá.",
        "states": {
          "healthy": "OK",
          "informational": "Informace",
          "degraded": "Vyžaduje pozornost",
          "critical": "Kritické",
          "unknown": "Neznámé",
          "disabled": "Vypnuto",
          "not_configured": "Nenastaveno"
        },
        "categories": {
          "core_protection": "Základní ochrana",
          "communications": "Komunikace",
          "automation": "Automatizace",
          "integrity": "Integrita a údržba"
        },
        "providers": {
          "alarm_runtime": "Provoz alarmu",
          "protection_coverage": "Pokrytí ochrany",
          "sensors": "Senzory",
          "credentials_access": "Přístupové údaje a přístup",
          "notifications": "Odesílání oznámení",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recepty a plány",
          "sensor_alerts": "Upozornění senzorů",
          "storage": "Stav úložiště",
          "backup_recovery": "Záloha a obnova",
          "sos_duress": "SOS / nátlak",
          "capability_registry": "Akce alarmu",
          "guided_test": "Řízený test alarmu",
          "phone_departure": "Odchod telefonu",
          "history_retention": "Uchovávání historie",
          "configuration_sync": "Synchronizace nastavení",
          "cameras": "Kamery"
        },
        "summary": {
          "sos": "Aktivní incident SOS: {{active}}",
          "phoneDeparture": "Pravidel Chytrého zastřežení: {{rules}}; profilů polohy: {{profiles}}",
          "capabilities": "Zaregistrované cíle: {{targets}}; nedostupné: {{unavailable}}",
          "sync": "Revize nastavení {{revision}} je synchronizována",
          "history": "Uchovávání historie: {{days}} dní",
          "guidedTest": "Stav řízeného testu: {{status}}",
          "alarmRuntime": "Aktuální stav: {{state}}",
          "protection": "Zapnuté režimy ({{modes}}) chrání senzory ({{sensors}})",
          "sensors": "Zapnuto: {{enabled}}; nedostupné: {{unavailable}}",
          "notifications": "Dosažitelných zapnutých cílů: {{available}} z {{eligible}}",
          "mqtt": "Aktivní odběry: {{subscriptions}}",
          "rfBridge": "Spárované senzory: {{paired}}; provoz aktivní: {{runtime}}",
          "esphome": "Zapnutá zařízení: {{enabled}}; nedostupná: {{unavailable}}; čekají na živý stav: {{unknown}}",
          "recipes": "Aktivní automatizace: {{active}}; neplatné: {{invalid}}",
          "sensorAlerts": "Pravidla: {{rules}}; pozastavená: {{suspended}}",
          "storage": "Zápisy do hlavního úložiště jsou sledovány",
          "backup": "Dostupné zálohy pro obnovu: {{snapshots}}",
          "checkFailed": "Tuto kontrolu stavu se nepodařilo dokončit",
          "unknown": "Stav je aktuálně neznámý",
          "access": "Uživatelů: {{users}}; správců: {{admins}}",
          "cameras": "Používané detekce kamer: {{enabled}}; nedostupné: {{unavailable}}",
          "sosClear": "Žádný aktivní incident SOS · cíle odesílání: {{targets}}",
          "sosActive": "Aktivní incident SOS · cíle odesílání: {{targets}}",
          "rfBridgeRunning": "Přijímač běží · spárované senzory: {{paired}}",
          "rfBridgeStopped": "Přijímač je zastaven · spárované senzory: {{paired}}"
        },
        "metrics": {
          "needs_review": "Vyžaduje kontrolu",
          "active_incident": "Aktivní incident",
          "delivery_targets": "Cíle odesílání",
          "profiles": "Profily",
          "targets": "Cíle",
          "revision": "Revize",
          "retention_days": "Dny uchovávání",
          "active_session": "Aktivní relace",
          "state": "Stav",
          "transition": "Přechod",
          "enabled_modes": "Zapnuté režimy",
          "protected_sensors": "Chráněné senzory",
          "zones": "Zóny",
          "enabled": "Zapnuto",
          "unavailable": "Nedostupné",
          "active": "Aktivní",
          "users": "Uživatelé",
          "admins": "Správci",
          "reachable": "Dosažitelné",
          "needs_attention": "Vyžadují pozornost",
          "unknown": "Neznámé",
          "subscriptions": "Odběry",
          "available": "Dostupné",
          "paired": "Spárováno",
          "runtime": "Provoz",
          "warnings": "Varování",
          "invalid": "Neplatné",
          "rules": "Pravidla",
          "suspended": "Pozastaveno",
          "write_failures": "Selhání zápisu",
          "blocked": "Zápisy blokovány",
          "recovery_snapshots": "Zálohy pro obnovu",
          "history_pending": "Historie čeká na uložení",
          "oldest_unsaved_seconds": "Nejstarší neuložená změna",
          "unmerged_bytes": "Historie dosud neslučená",
          "merge_failures": "Selhání slučování",
          "cleanup_backlog": "Nevyřízené čištění",
          "rf_pending": "Učení RF čeká na uložení",
          "rf_unmerged_bytes": "Učení RF dosud neslučeno",
          "rf_commit_ms": "Poslední doba uložení RF",
          "rf_cleanup_backlog": "Nevyřízené čištění RF",
          "pending_mutation_estimated_bytes": "Velikost neuložených změn",
          "pending_mutation_count": "Neuložené změny",
          "capacity_warning": "Málo místa na disku",
          "capacity_available": "Kontrola disku funguje",
          "recovery_archive_bytes": "Velikost archivu pro obnovu"
        },
        "issues": {
          "guidedTest": {
            "title": "Poslední řízený test vyžaduje kontrolu",
            "description": "Položek testu, které selhaly nebo vyžadují kontrolu správcem: {{count}}.",
            "description_one": "Položka testu, která selhala nebo vyžaduje kontrolu správcem: {{count}}.",
            "description_few": "Položky testu, které selhaly nebo vyžadují kontrolu správcem: {{count}}.",
            "impact": "Dokud nebudou tyto položky testu vyřešeny, nelze ochranu považovat za plně ověřenou."
          },
          "alarmUnavailable": {
            "title": "Provoz alarmu není dostupný",
            "description": "Hlavní entita alarmu momentálně není načtena.",
            "impact": "Dokud se provoz neobnoví, nelze se spolehnout na stav alarmu ani na bezpečnostní akce."
          },
          "transition": {
            "title": "Přechod alarmu vyžaduje kontrolu",
            "description": "Diagnostika přechodu hlásí nekonzistentní nebo chybný stav hlídacího mechanismu.",
            "impact": "Zpoždění vstupu nebo odchodu se nemusí dokončit podle očekávání."
          },
          "noModes": {
            "title": "Není zapnutý žádný režim alarmu",
            "description": "Ochranu nelze zastřežit, protože jsou všechny režimy alarmu vypnuté.",
            "impact": "Domov nemá žádný použitelný režim zastřežené ochrany."
          },
          "sensorsUnavailable": {
            "title": "Nedostupných zapnutých senzorů: {{count}}",
            "title_one": "Nedostupný zapnutý senzor: {{count}}",
            "title_few": "Nedostupné zapnuté senzory: {{count}}",
            "description": "Nastavené ochranné senzory v Home Assistantu chybí nebo jsou nedostupné.",
            "impact": "Dotčené oblasti nemusí hlásit aktivitu narušení."
          },
          "notificationTarget": {
            "title": "Cíl oznámení vyžaduje pozornost",
            "description": "Zapnutý cíl je momentálně nedostupný ({{reason}}).",
            "impact": "Zprávy o alarmu nebo SOS směrované na tento cíl nemusí dorazit."
          },
          "mqtt": {
            "title": "MQTT je zapnuto, ale nedostupné",
            "description": "Most MQTT momentálně nemůže použít integraci MQTT v Home Assistantu.",
            "impact": "Nastavené vstupy a výstupy MQTT se mohou přestat aktualizovat."
          },
          "rfRuntime": {
            "title": "Provoz RF Bridge není aktivní",
            "description": "Integrovaný RF Bridge je zapnutý, ale neběží žádný provoz.",
            "impact": "Aktivita spárovaných RF senzorů se nemusí dostat k alarmu."
          },
          "esphome": {
            "title": "{{name}} není dostupné",
            "description": "RUBISE nemůže potvrdit, že toto zařízení funguje. Funkční zařízení se ozve alespoň jednou za minutu a v poslední době nic nepřišlo. Home Assistant je přesto může ukazovat jako dostupné.",
            "impact": "Tento panel nebo modul nemusí přijímat ani odesílat aktualizace alarmu."
          },
          "sensorAlerts": {
            "title": "Pravidla Upozornění senzorů vyžadují ruční opravu",
            "description": "Pravidla, která ztratila závislosti oznámení, jež nelze obnovit automaticky: {{count}}.",
            "description_one": "Pravidlo, které ztratilo závislosti oznámení, jež nelze obnovit automaticky: {{count}}.",
            "description_few": "Pravidla, která ztratila závislosti oznámení, jež nelze obnovit automaticky: {{count}}.",
            "impact": "Tato pravidla nebudou odesílat upozornění, dokud nebudou zkontrolovány jejich cíle."
          },
          "sensorAlertsSuspended": {
            "title": "Pravidla Upozornění senzorů jsou dočasně pozastavena",
            "description": "Pravidla čekající na odebraná zařízení pro oznámení: {{count}}.",
            "description_one": "Pravidlo čekající na odebraná zařízení pro oznámení: {{count}}.",
            "description_few": "Pravidla čekající na odebraná zařízení pro oznámení: {{count}}.",
            "impact": "Tato pravidla zůstávají bezpečná, ale nemohou odesílat, dokud se nevrátí vhodná cesta."
          },
          "storage": {
            "title": "Zápisy do hlavního úložiště selhávají",
            "description": "RUBISE zjistil po sobě jdoucí selhání zápisu do úložiště: {{count}}.",
            "description_one": "RUBISE zjistil po sobě jdoucí selhání zápisu do úložiště: {{count}}.",
            "description_few": "RUBISE zjistil po sobě jdoucí selhání zápisu do úložiště: {{count}}.",
            "impact": "Změny nastavení nemusí přežít restart; okamžitě zkontrolujte stav úložiště."
          },
          "backup": {
            "title": "Obnova ze zálohy selhala",
            "description": "Poslední žurnál obnovy hlásí neúspěšnou obnovu nebo návrat zpět.",
            "impact": "Před další obnovou je nutné zkontrolovat integritu nastavení."
          },
          "checkFailed": {
            "title": "Kontrola stavu systému selhala",
            "description": "Jeden podsystém nedokázal zjistit svůj aktuální stav.",
            "impact": "Ostatní výsledky stavu zůstávají platné, ale stav tohoto podsystému je neznámý."
          },
          "history": {
            "title": "Uchovávání historie je neplatné",
            "description": "Historie alarmu je zapnutá, ale její doba uchovávání není platná.",
            "impact": "Dokud nebude nastavení opraveno, nemůže čištění ani uchovávání historie fungovat předvídatelně."
          },
          "sos": {
            "title": "SOS nemá cestu pro oznámení",
            "impact": "Nouzové zprávy nelze odeslat, dokud se cesta pro oznámení neobnoví.",
            "description": "Incident SOS nebo nátlaku je aktivní, ale žádný zapnutý cíl oznámení není vhodný."
          },
          "capabilities": {
            "title": "Cíle akcí alarmu vyžadují kontrolu",
            "description": "Zapnuté cíle akcí, které jsou výslovně nedostupné: {{count}}.",
            "description_one": "Zapnutý cíl akce, který je výslovně nedostupný: {{count}}.",
            "description_few": "Zapnuté cíle akcí, které jsou výslovně nedostupné: {{count}}.",
            "impact": "Recepty nebo ovládací prvky využívající tyto cíle se nemusí dokončit."
          },
          "phoneDeparture": {
            "title": "Profily Odchodu telefonu vyžadují kontrolu",
            "description": "Profily Chytrého zastřežení nebo polohy s neplatnými závislostmi: {{count}}.",
            "description_one": "Profil Chytrého zastřežení nebo polohy s neplatnými závislostmi: {{count}}.",
            "description_few": "Profily Chytrého zastřežení nebo polohy s neplatnými závislostmi: {{count}}.",
            "impact": "Zastřežení podle odchodu se nemusí spustit, dokud tyto profily nebudou opraveny."
          },
          "cameraDetection": {
            "title": "Nedostupných vstupů detekce kamer: {{count}}",
            "title_one": "Nedostupný vstup detekce kamer: {{count}}",
            "title_few": "Nedostupné vstupy detekce kamer: {{count}}",
            "impact": "Dotčené kanály alarmu nebo upozornění kamery nemohou hlásit nové detekce.",
            "description": "Nastavená entita detekce kamery v Home Assistantu chybí nebo je nedostupná."
          },
          "noProtectingSensors": {
            "title": "Žádný senzor nechrání váš domov",
            "description": "Máte senzory, ale žádný zapnutý režim zastřežení je nepoužívá.",
            "impact": "Zastřežení nic nezachytí, dokud některý režim nebude hlídat zónu se senzory."
          },
          "sensorAlertsNoPhone": {
            "description": "Pravidla upozornění, u kterých není komu dát vědět: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} potřebuje nový firmware",
            "description": "Firmware tohoto zařízení je pro tuto verzi RUBISE příliš starý, takže nic z toho, co odešle, nedorazí. V panelu RUBISE otevřete Správce ESPHome, znovu vygenerujte soubor zařízení a nahrajte jej.",
            "impact": "Do té doby klávesnice ani čtečka nemůže alarm zapnout ani vypnout a relé nepředává své senzory 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Senzory 433 MHz mohou ukazovat starý stav",
            "description": "U žádného relé není potvrzeno, že funguje, takže RUBISE od vašich senzorů 433 MHz ({{count}}) nic nedostává. Každý dál ukazuje svůj poslední stav.",
            "impact": "Otevřené dveře se mohou zobrazovat jako zavřené a tyto senzory nemohou spustit alarm."
          }
        },
        "details": "Podrobnosti ({{count}})",
        "details_one": "Podrobnosti ({{count}})",
        "details_few": "Podrobnosti ({{count}})",
        "noConfigured": "Žádné nastavené systémy"
      },
      "activity": {
        "title": "Nedávná aktivita",
        "description": "Odlehčený pohled na nedávnou aktivitu senzorů. Úplný protokol událostí otevřete v Historii.",
        "empty": "Zatím není k dispozici žádná nedávná aktivita.",
        "unknownTime": "Neznámý čas",
        "justNow": "právě teď",
        "minutesAgo": "před {{count}} min",
        "minutesAgo_one": "před {{count}} min",
        "minutesAgo_few": "před {{count}} min",
        "hoursAgo": "před {{count}} h",
        "hoursAgo_one": "před {{count}} h",
        "hoursAgo_few": "před {{count}} h"
      },
      "quickActions": {
        "title": "Rychlé akce",
        "description": "Přejděte do správné oblasti nastavení nebo správy.",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornění senzorů",
        "notifications": "Oznámení",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Správce ESPHome",
        "recipes": "Recepty",
        "alarmCard": "Karta alarmu",
        "history": "Historie",
        "guidedTest": "Spustit řízený test alarmu"
      }
    },
    "users": {
      "title": "Uživatelé",
      "addUser": "Přidat uživatele",
      "editUser": "Upravit uživatele",
      "name": "Jméno",
      "role": "Role",
      "pin": "PIN",
      "adminPin": "PIN správce",
      "adminPinAddHelp": "Vyžadováno k autorizaci přidání uživatele",
      "accountEnabled": "Účet zapnut",
      "noUsers": "Nejsou nastaveni žádní uživatelé",
      "credentials": "Přístupové údaje",
      "credentialEnrollment": "Registrace přístupových údajů",
      "pinLockout": "Zablokování PINu",
      "sosDuressMode": "Režim SOS / nátlak",
      "sosSources": "Zdroje SOS",
      "rfidTags": "Štítky RFID",
      "fingerprints": "Otisky prstů",
      "roles": {
        "admin": "Správce",
        "user": "Uživatel",
        "guest": "Host"
      },
      "errors": {
        "adminPinRequiredAdd": "K přidání uživatelů je vyžadován PIN správce",
        "nameRequired": "Jméno je povinné",
        "pinRequired": "PIN je povinný",
        "pinMin4": "PIN musí mít alespoň 4 číslice",
        "addFailed": "Uživatele se nepodařilo přidat",
        "saveFailed": "Uživatele se nepodařilo uložit",
        "currentAdminPinRequired": "Aktuální PIN správce je povinný",
        "newPinRequired": "Nový PIN je povinný",
        "pinsDoNotMatch": "PINy se neshodují",
        "changePinFailed": "PIN se nepodařilo změnit",
        "adminPinRequiredRemove": "K odebrání uživatelů je vyžadován PIN správce",
        "removeFailed": "Uživatele se nepodařilo odebrat",
        "lockoutMaxFailures": "Maximální počet selhání musí být mezi 1 a 50",
        "lockoutInitial": "Počáteční doba zablokování musí být mezi 1 a 86400 sekundami",
        "lockoutMultiplier": "Násobitel musí být mezi 1 a 100",
        "confirmDefaultSosPin": "Před zapnutím SOS potvrďte výchozí PIN SOS",
        "adminPinRequired": "PIN správce je povinný",
        "sosPinMin6": "PIN SOS musí mít alespoň 6 číslic",
        "pickManagedSensor": "Nejprve vyberte spravovaný senzor",
        "managedSensorNotFound": "Spravovaný senzor nebyl nalezen",
        "selectManagedPanel": "Vyberte spravovaný ovládací panel alarmu",
        "credentialStartFailed": "Registraci se nepodařilo spustit",
        "credentialUpdateFailed": "Přístupový údaj se nepodařilo aktualizovat",
        "credentialRemoveFailed": "Přístupový údaj se nepodařilo odebrat",
        "credentialCancelFailed": "Registraci se nepodařilo zrušit",
        "fingerprint_slot_in_use": "Tuto pozici teď používá jiný otisk prstu. Smažte tento otisk a zaregistrujte prst znovu.",
        "enrollment_active": "Ještě běží jiná registrace. Nejprve ji zrušte, nebo počkejte, až skončí."
      },
      "lockout": {
        "enable": "Zapnout zablokování",
        "enableHelp": "Zablokovat přístup po opakovaných chybných zadáních PINu",
        "logFailedAttempts": "Zaznamenávat neúspěšné pokusy",
        "logFailedAttemptsHelp": "Zapsat každý chybný PIN do historie aktivity",
        "maxFailures": "Maximální počet selhání před zablokováním",
        "maxFailuresHelp": "Po sobě jdoucí chybné PINy, které spustí první zablokování",
        "initialDuration": "Počáteční doba zablokování",
        "initialDurationHelp": "Jak dlouho trvá první zablokování",
        "escalationMultiplier": "Násobitel stupňování",
        "escalationMultiplierHelp": "Každé další zablokování trvá o tolik násobků déle",
        "units": {
          "failures": "selhání",
          "seconds": "sekund",
          "multiplier": "×"
        }
      },
      "sos": {
        "warning": "Zdroje SOS by měly být vyhrazené vstupy pouze pro nouzové situace. Pokud je zde použit spravovaný senzor, přesune se do skryté zóny SOS a vyřadí se ze všech běžných režimů alarmu.",
        "activeIncident": "Aktivní incident: {{type}} v {{time}}",
        "noActiveIncident": "Žádný aktivní incident SOS",
        "enable": "Zapnout režim SOS / nátlak",
        "enableHelp": "Umožní PINu nátlaku a nastaveným zdrojům vytvářet incidenty SOS",
        "confirmDefaultPin": "Potvrdit výchozí PIN SOS",
        "confirmDefaultPinHelp": "Vyžadováno před zapnutím, pokud nouzový PIN stále používá výchozí hodnotu.",
        "enablePin": "Zapnout PIN SOS",
        "enablePinHelp": "Rozpoznávat vyhrazený PIN SOS pro akce zastřežení a odstřežení",
        "allowDuringLockout": "Povolit během zablokování",
        "allowDuringLockoutHelp": "Umožní použít PIN SOS a PIN nátlaku i během zablokování PINu. Po 3 chybných PINech se zablokují všechny PINy, dokud zablokování neskončí.",
        "pinBehavior": "Chování PINu",
        "pinBehaviorHelp": "Tiché odstřežení je určeno pro situace vynuceného odstřežení",
        "sourceBehavior": "Chování zdroje",
        "sourceBehaviorHelp": "Samostatné SOS nechává stav alarmu beze změny",
        "silentDisarm": "Tiché odstřežení",
        "standaloneSos": "Samostatné SOS",
        "logIncidents": "Zaznamenávat incidenty SOS",
        "logIncidentsHelp": "Ukládat záznamy do auditního protokolu SOS dostupného jen správcům",
        "requireAdminClear": "Vyžadovat PIN správce k uzavření",
        "requireAdminClearHelp": "Pokud je zapnuto, uzavření incidentu vyžaduje PIN správce",
        "notifyGroupsHelp": "Cíle pro pravidlo oznámení sos_triggered",
        "notifyDevices": "Oznamovat zařízením",
        "notifyDevicesHelp": "Přímé cíle zařízení pro pravidlo oznámení sos_triggered",
        "noEnabledDevices": "Žádná zapnutá zařízení",
        "noSources": "Nejsou nastaveny žádné zdroje SOS",
        "sourceMetaManaged": "Spravovaný senzor {{id}} – {{summary}}",
        "sourceMetaLegacy": "starší zdroj",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "Změnit PIN SOS",
        "addSource": "Přidat zdroj",
        "changePinTitle": "Změnit PIN SOS",
        "newPin": "Nový PIN SOS",
        "confirmPin": "Potvrďte PIN SOS",
        "pinMinHelp": "Minimálně 6 číslic",
        "clearIncidentTitle": "Uzavřít incident SOS",
        "clearWarning": "Uzavřením SOS se aktivní incident potvrdí.",
        "clearAdminDisabled": "Požadavek na PIN správce je pro uzavírání vypnutý.",
        "clearPolicyTitle": "Pravidla uzavírání",
        "clearPolicyWarning": "Změna tohoto nastavení vyžaduje PIN správce.",
        "addSourceTitle": "Přidat zdroj SOS",
        "editSourceTitle": "Upravit zdroj SOS",
        "sourceDialogWarning": "Zdroje SOS je třeba nejprve přidat jako spravované senzory na záložkách Senzory nebo Zařízení. Zde vyberte vyhrazený senzor jen pro nouzové situace; bude odebrán z běžných zón a umístěn do skryté zóny SOS.",
        "sourceDialogHelp": "Vybraný senzor může spustit SOS z událostí RF Bridge, vazeb entit HA, externích zdrojů událostí nebo ručních či vlastních vložení senzorů, pokud se tyto vstupy převedou na tento spravovaný senzor.",
        "pickManagedSensor": "Vyberte zdroj spravovaného senzoru…",
        "noManagedSensors": "Nejsou k dispozici žádné spravované senzory. Nejprve přidejte nouzový vstup v části Senzory nebo Zařízení a poté se sem vraťte.",
        "supportedThrough": "Podporováno prostřednictvím: {{summary}}",
        "movedToTab": "Chování SOS a nátlaku se nyní nastavuje na záložce SOS / nátlak. Přístupové údaje uživatelů zůstávají zde; nouzové chování, zdroje a nástroje pro incidenty najdete ve vyhrazeném postupu.",
        "openSosTab": "Otevřít SOS / nátlak"
      },
      "dialogs": {
        "changePinTitle": "Změnit PIN – {{name}}",
        "currentAdminPin": "Aktuální PIN správce",
        "newPin": "Nový PIN",
        "confirmNewPin": "Potvrďte nový PIN",
        "removeUserTitle": "Odebrat uživatele – {{name}}",
        "removeUserWarning": "Tím se {{name}} trvale odebere ze systému. Jeho jméno se již nebude zobrazovat v budoucích záznamech protokolu aktivity. Chcete-li zachovat historii a zároveň zabránit přístupu, použijte místo toho Upravit → vypnout účet.",
        "removalAuthHelp": "Vyžadováno k autorizaci odebrání",
        "removeUser": "Odebrat uživatele"
      },
      "credentialsPanel": {
        "help": "Hardwarové přístupové údaje se řídí stávajícími oprávněními role tohoto uživatele.",
        "addTag": "Přidat štítek",
        "addRfid": "Přidat RFID",
        "addFingerprint": "Přidat otisk prstu",
        "rfidTags": "Štítky RFID",
        "fingerprints": "Otisky prstů",
        "tagIdentities": "Identity štítků",
        "noRfid": "Nejsou přiřazeny žádné údaje RFID.",
        "noFingerprints": "Nejsou přiřazeny žádné otisky prstů.",
        "noTagIdentities": "Nejsou přiřazeny žádné sjednocené identity štítků.",
        "rfidTag": "Štítek RFID",
        "fingerprint": "Otisk prstu",
        "tagIdentity": "Identita štítku",
        "noTagAliases": "Žádné aliasy",
        "linkAlias": "Propojit alias",
        "revokeAlias": "Zrušit alias",
        "deleteAlias": "Smazat alias",
        "revoked": "Zrušeno",
        "unverified": "Neověřeno",
        "finger": "Prst {{id}}",
        "maskedUidUnavailable": "Maskované UID není k dispozici",
        "panel": "Panel {{id}}",
        "confidence": "Spolehlivost {{value}}",
        "created": "Vytvořeno {{value}}",
        "lastUsed": "Naposledy použito {{value}}",
        "noActiveEnrollment": "Neprobíhá žádná registrace přístupového údaje.",
        "fingerprintEnrollmentActive": "Probíhá registrace otisku prstu",
        "rfidEnrollmentActive": "Probíhá registrace RFID",
        "tagEnrollmentActive": "Probíhá registrace štítku",
        "enrollmentUser": "Uživatel: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Čtečka: {{reader}}",
        "enrollmentStarted": "Zahájeno: {{time}}",
        "enrollmentExpires": "Vyprší: {{time}}",
        "fingerSlot": "Pozice prstu: {{id}}",
        "tagScanProgress": "Zachycená načtení štítku: {{count}} ze 2. Pro ověření načtěte stejný štítek podruhé.",
        "tagScanProgress_one": "Zachycená načtení štítku: {{count}} ze 2. Pro ověření načtěte stejný štítek podruhé.",
        "tagScanProgress_few": "Zachycená načtení štítku: {{count}} ze 2. Pro ověření načtěte stejný štítek podruhé.",
        "capturedAlias": "Zachycený alias: {{value}}",
        "cancelEnrollment": "Zrušit registraci",
        "addCredentialTitle": "Přidat {{type}} – {{user}}",
        "addTagTitle": "Přidat štítek – {{user}}",
        "linkAliasTitle": "Propojit alias – {{name}}",
        "enrollHelp": "Spustí 3minutové okno registrace na vybraném spravovaném panelu alarmu. Další {{event}} se naváže na tohoto uživatele.",
        "tagEnrollHelp": "Spustí okno řízené registrace štítku. Načtení během registrace se zachytí jen pro nastavení a nezastřeží ani neodstřeží alarm. Stejný štítek načtěte dvakrát a poté potvrďte.",
        "linkAliasHelp": "Tím se k vybrané identitě štítku připojí nový alias specifický pro čtečku. Stávající identita a oprávnění zůstanou stejné.",
        "fingerprintCompletion": "dokončení registrace otisku prstu",
        "rfidScan": "načtení štítku RFID",
        "selectPanel": "Vyberte spravovaný panel alarmu…",
        "defaultHaTagReader": "Výchozí čtečka štítků Home Assistantu",
        "labelOptional": "Popisek (volitelné)",
        "fingerprintLabelHelp": "Srozumitelný název pro tento uložený otisk prstu",
        "rfidLabelHelp": "Srozumitelný název pro tento uložený štítek",
        "tagIdentityLabelHelp": "Srozumitelný název pro tuto sjednocenou identitu štítku",
        "startEnrollment": "Zahájit registraci",
        "startTagEnrollment": "Zahájit registraci štítku",
        "starting": "Spouštění…",
        "confirmTagTitle": "Potvrdit registraci štítku",
        "confirmTagHelp": "Potvrďte ověřený alias štítku {{value}}. Nezpracovaná ID štítků se v tomto panelu nikdy nezobrazují ani neukládají.",
        "confirmTag": "Potvrdit štítek",
        "confirming": "Potvrzování…",
        "confirmTagFailed": "Registraci štítku se nepodařilo potvrdit.",
        "tagProtection": "Ochrana štítku",
        "compositeProtected": "Chráněno UID + NDEF",
        "compositeProtectedHelp": "Přísné složené ověření vyžaduje stejné hardwarové UID a úplný uspořádaný obsah NDEF na čtečce PN532.",
        "uidOnlyLegacy": "Pouze UID · slabší",
        "uidOnlyLegacyHelp": "Tento starší přístupový údaj ověřuje pouze hardwarové UID a lze jej naklonovat. Pro upgrade jej dvakrát znovu načtěte čtečkou PN532.",
        "compositeEnrollmentHelp": "Tato čtečka PN532 po dvou shodných načteních uloží přísný otisk UID + úplný NDEF.",
        "uidOnlyEnrollmentWarning": "Tato čtečka neumí ověřit NDEF. Registrace bude jen podle UID a poskytuje slabší ochranu proti klonování.",
        "tagDetails": "Bezpečné údaje o štítku",
        "haUuidPresent": "UUID štítku Home Assistantu je přítomno",
        "haUuidAbsent": "Žádné UUID štítku Home Assistantu",
        "uidStage": "Hardwarové UID",
        "ndefStage": "Obsah NDEF",
        "haUuidStage": "UUID Home Assistantu",
        "notRequired": "Nevyžadováno",
        "revokeAliasTitle": "Zrušit alias štítku",
        "revokeAliasHelp": "Zrušením {{value}} se tento alias vypne, ale zachová se auditní stopa a záznam identity štítku.",
        "deleteAliasTitle": "Smazat alias štítku",
        "deleteAliasHelp": "Smazáním {{value}} se tento alias z identity odebere. Pokud chcete viditelný vypnutý záznam, použijte zrušení.",
        "removeRfidTitle": "Odebrat štítek RFID",
        "removeFingerprintTitle": "Odebrat otisk prstu",
        "removeHelp": "Tím se odebere {{name}}. Odebrání otisku prstu také smaže pozici z fyzické čtečky, než se odebere mapování v backendu.",
        "removing": "Odebírání…",
        "cancelTitle": "Zrušit registraci přístupového údaje",
        "cancelHelp": "Zrušení ze stejné relace obvykle PIN správce nevyžaduje. Pokud jej backend vyžádá, zadejte jej zde a zkuste to znovu.",
        "adminPinOptional": "PIN správce (volitelné)",
        "cancelling": "Rušení…",
        "enrollmentErrors": {
          "wrong_reader": "Načtěte na vybrané čtečce.",
          "wrong_source": "Načtěte z vybraného typu zdroje.",
          "reader_enrollment_disabled": "Registrace je pro tuto čtečku vypnutá.",
          "credential_value_missing": "Načtení neobsahovalo použitelnou hodnotu štítku.",
          "enrollment_mismatch": "Druhé načtení se neshodovalo s prvním. Načtěte stejný štítek znovu.",
          "ndef_unavailable": "Čtečka nemohla přečíst zprávu NDEF požadovanou tímto přístupovým údajem.",
          "ndef_malformed": "Štítek vrátil poškozený obsah NDEF.",
          "ndef_too_large": "Zpráva NDEF překračuje bezpečnostní limit 2 KiB.",
          "reader_cannot_verify_composite": "Vybraná čtečka neumí ověřit složený přístupový údaj štítku. Použijte čtečku PN532 s aktuálním firmwarem RUBISE.",
          "ha_tag_uuid_invalid": "Zpráva NDEF obsahuje neplatné UUID štítku Home Assistantu.",
          "device_failed": "Modul otisku prstu nedokázal registraci dokončit.",
          "fingerprint_slot_owned": "Tento otisk prstu je již zaregistrován k uživateli RUBISE. Nic se nezměnilo.",
          "storage_write_failed": "Modul nedokázal uložit šablonu otisku prstu. Zkontrolujte modul a zkuste to znovu.",
          "features_not_found": "Senzor nedokázal z otisku získat dostatek detailů. Znovu umístěte prst a zkuste to znovu.",
          "sensor_error": "Senzor otisku prstu odmítl operaci registrace. Zkontrolujte jeho připojení a zkuste to znovu.",
          "image_too_messy": "Snímek otisku prstu byl příliš nejasný. Očistěte senzor, znovu umístěte prst a zkuste to znovu.",
          "invalid_slot": "Modul odmítl vybranou pozici otisku prstu. Obnovte soupis uložených pozic a zkuste to znovu.",
          "scans_do_not_match": "Dvě načtení otisku prstu se neshodovala. Nic nebylo zaregistrováno; zkuste to znovu se stejným prstem a mezi načteními jej znovu umístěte.",
          "wrong_reader_named": "Štítek načetla čtečka {{reader}}. Načtěte ho na vybrané čtečce, nebo registraci zrušte a zvolte {{reader}}.",
          "wrong_reader_disabled": "Štítek načetla čtečka {{reader}}, která je vypnutá. Zrušte registraci, zapněte {{reader}} v části Vazby na čtečky a při nové registraci ji vyberte.",
          "credential_used_by_action_tag": "Tento štítek už spouští akce, proto nemůže být osobní."
        },
        "tagVerified": "Štítek ověřen – zachyceno 2 ze 2 shodných načtení.",
        "waitingForConfirmation": "Čeká se na potvrzení správcem.",
        "confirmationExpiresIn": "Potvrzení vyprší za: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN správce nebyl přijat. Ověřený štítek stále čeká na potvrzení.",
          "config_lock_required": "Je vyžadována autorizace Zámkem konfigurace.",
          "enrollment_not_found": "Tato relace registrace již neexistuje. Zahajte registraci znovu.",
          "enrollment_not_verified": "Před potvrzením načtěte stejný štítek dvakrát.",
          "enrollment_expired": "Okno načtení štítku vypršelo. Zahajte registraci znovu.",
          "confirmation_expired": "Okno potvrzení vypršelo. Zahajte registraci znovu.",
          "credential_missing": "Ověřený přístupový údaj již není k dispozici. Zahajte registraci znovu.",
          "credential_already_assigned_same_user": "Tento štítek je tomuto uživateli již přiřazen.",
          "credential_already_assigned_other_user": "Tento štítek je již přiřazen jinému uživateli RUBISE. Před novou registrací jej odeberte nebo převeďte.",
          "user_not_found": "Vybraný uživatel již neexistuje.",
          "reader_not_found": "Vybraná čtečka štítků již neexistuje.",
          "reader_disabled": "Vybraná čtečka štítků je vypnutá.",
          "storage_failed": "Přístupový údaj se nepodařilo uložit. Ověřený štítek zůstává k dispozici; zkuste to znovu.",
          "instance_reloaded": "Registrace byla zrušena, protože se RUBISE Home Alarm znovu načetl. Zahajte registraci znovu."
        },
        "fingerprintSavedAs": "Uloženo jako {{label}}.",
        "enrollmentExpiresIn": "Registrace vyprší za: {{time}}",
        "fingerprintSuccess": "Otisk prstu byl úspěšně zaregistrován.",
        "fingerprintFailed": "Registrace otisku prstu skončila: {{reason}}",
        "fingerprintProgress": "Snímek otisku prstu {{current}} z {{total}} byl přijat.",
        "fingerprintReposition": "Zvedněte prst, znovu jej umístěte a snímek opakujte.",
        "fingerprintReady": "Přiložte stejný prst na senzor {{total}}×. Po každém přijatém snímku jej zvedněte a znovu umístěte.",
        "fingerprintFinalizing": "Oba snímky byly přijaty. Ověřuje se uložená šablona a potvrzuje její chráněná vazba…",
        "tagReaderChoiceHelp": "Vyberte čtečku, na které štítek načtete. Po zahájení registrace štítek načtěte dvakrát.",
        "tagScanFirst": "Načtěte štítek na vybrané čtečce.",
        "tagReviewHelp": "Zkontrolujte údaje, poté zahajte registraci a na této čtečce načtěte štítek dvakrát.",
        "tagEnrolled": "Štítek zaregistrován",
        "rfidEnrolled": "Údaj RFID zaregistrován",
        "fingerprintEnrolled": "Otisk prstu zaregistrován",
        "enrollmentFailed": "Registrace nebyla dokončena",
        "enrollmentEnded": "Registrace skončila: {{reason}}",
        "panelScannerGroup": "Skener panelu alarmu",
        "panelScannerBusy": "{{panel}} (zaneprázdněn)",
        "panelScannerHelp": "Panel zobrazí jméno osoby a zaregistruje další QR kód, čárový kód nebo štítek NFC, který přečte. Stačí jedno načtení.",
        "copyNote": "Vytištěné QR kódy a čárové kódy lze zkopírovat. Používejte je tam, kde je kopie přijatelným rizikem.",
        "panelScanTitle": "Načíst na panelu alarmu",
        "panelScanWaiting": "Čeká se na načtení na {{panel}}.",
        "panelScanRegistered": "Zaregistrováno: {{value}}",
        "panelScanSameUser": "Tato osoba již tento kód nebo štítek má.",
        "panelScanOtherUser": "Tento kód nebo štítek již patří někomu jinému. Nic se nezměnilo.",
        "panelScanExpired": "V časovém limitu nebylo nic načteno.",
        "panelScanCancelled": "Požadavek na načtení byl zrušen.",
        "panelScanAction": "Načíst na panelu alarmu",
        "panelScannerChoose": "Nebo načtěte tabletem panelu alarmu:",
        "panelScanHold": "{{panel}} nyní žádá o načtení pro uživatele {{user}}. Přidržte QR kód, čárový kód nebo štítek NFC u jeho kamery nebo čtečky NFC.",
        "panelScanHelp": "Zaregistrujte QR kód, čárový kód nebo štítek NFC pomocí kamery nebo čtečky NFC tabletu, na kterém běží aplikace RUBISE jako Panel alarmu. Stačí jedno načtení. Správci to mohou udělat také v aplikaci RUBISE, v části Nástroje → Štítky.",
        "panelScanNoPanels": "Zatím není připojen žádný Panel alarmu. Dejte tabletu v aplikaci RUBISE roli Panelu alarmu, abyste s ním mohli zde načítat."
      },
      "temporaryAccess": {
        "title": "Dočasný přístup",
        "addGuest": "Přidat dočasného hosta",
        "enable": "Zapnout dočasný přístup",
        "help": "Omezí tohoto uživatele a všechny jeho přístupové údaje na časové okno. Po vypršení je přístup odmítnut, ale uživatel se nevypne ani nesmaže.",
        "starts": "Začíná",
        "ends": "Končí",
        "timezone": "Časové pásmo",
        "quickDuration": "Rychlé trvání",
        "sharedGuestWarning": "Sdílené účty hostů snižují přesnost auditu, protože stejný PIN nebo štítek může používat více osob.",
        "quick2h": "2 hodiny",
        "quick4h": "4 hodiny",
        "quick1d": "1 den",
        "quickWeekend": "Víkend",
        "quick1w": "1 týden",
        "credentialsFollow": "Přístupové údaje tohoto uživatele se řídí stejným časovým oknem dočasného přístupu.",
        "unlimited": "Neomezený přístup",
        "activeUntil": "Aktivní do {{time}}",
        "startsAt": "Začíná {{time}}",
        "expiredAt": "Vypršelo {{time}}",
        "status": {
          "unlimited": "Neomezený",
          "active": "Dočasný aktivní",
          "scheduled": "Naplánováno",
          "expired": "Vypršelo",
          "disabled": "Vypnuto"
        },
        "errors": {
          "endRequired": "Zvolte čas ukončení dočasného přístupu",
          "invalidRange": "Čas ukončení dočasného přístupu musí být po času zahájení"
        },
        "filters": {
          "all": "Vše",
          "active": "Aktivní",
          "scheduled": "Naplánováno",
          "expired": "Vypršelo",
          "disabled": "Vypnuto",
          "temporary": "Pouze dočasní"
        },
        "noFilterMatches": "Tomuto filtru neodpovídá žádný uživatel"
      },
      "modern": {
        "summary": {
          "total": "Uživatelé",
          "active": "Aktivní",
          "expired": "Vypršelo",
          "disabled": "Vypnuto",
          "scheduled": "Naplánováno",
          "temporary": "Dočasné"
        },
        "status": {
          "active": "Aktivní",
          "expired": "Vypršelo",
          "disabled": "Vypnuto",
          "scheduled": "Naplánováno"
        },
        "noPin": "Bez PINu",
        "setPin": "Nastavit PIN",
        "temporary": "Dočasný",
        "configured": "Nastaveno",
        "expandUser": "Rozbalit: {{name}}",
        "changePin": "Změnit PIN",
        "filterLabel": "Filtrovat uživatele",
        "search": "Hledat uživatele",
        "userEnabled": "Uživatel zapnut",
        "collapseUser": "Sbalit: {{name}}",
        "accessWindow": "Časové okno přístupu",
        "userId": "ID uživatele: {{id}}",
        "currentAccess": "Aktuální přístup",
        "notConfigured": "Nenastaveno",
        "lockoutPolicy": "Pravidla zablokování",
        "pinConfigured": "PIN nastaven",
        "securityStatus": "Stav zabezpečení",
        "credentialSummary": "{{count}} přístupových údajů",
        "credentialSummary_one": "{{count}} přístupový údaj",
        "credentialSummary_few": "{{count}} přístupové údaje",
        "credentialAccess": "Přístup přes přístupové údaje",
        "summaryLabel": "Souhrn přístupu uživatelů",
        "accessPermissions": "Přístup a oprávnění",
        "noCredentials": "Nejsou přiřazeny žádné přístupové údaje",
        "sharedLockoutPolicy": "Používá systémová pravidla zablokování PINu",
        "removalImpact": "Přístupové údaje dotčené odebráním uživatele",
        "noMatches": "Těmto filtrům nebo hledání neodpovídá žádný uživatel.",
        "roleDescriptions": {
          "guest": "Omezený přístup k alarmu podle nastavené role a časového okna přístupu.",
          "user": "Standardní přístup k ovládání alarmu podle nastavených oprávnění role.",
          "admin": "Plný přístup k nastavení a ovládání alarmu, s ohledem na požadavky PINu a Zámku konfigurace. Profily správce mohou měnit všechna nastavení a otevřít konfiguraci z aplikace. Pro každodenní používání přiřaďte profil Uživatel."
        },
        "roleChangeWarning": "Změna role z {{from}} na {{to}} mění, co tento uživatel může autorizovat.",
        "pinInactiveHelp": "Tento PIN zůstává uložen, ale dokud je uživatel neaktivní, nemůže autorizovat akce.",
        "securitySummary": "Aktuální přístup: {{status}}. Hardwarové přístupové údaje ({{count}}) dědí roli a časové okno přístupu tohoto uživatele.",
        "securitySummary_one": "Aktuální přístup: {{status}}. Hardwarový přístupový údaj ({{count}}) dědí roli a časové okno přístupu tohoto uživatele.",
        "securitySummary_few": "Aktuální přístup: {{status}}. Hardwarové přístupové údaje ({{count}}) dědí roli a časové okno přístupu tohoto uživatele.",
        "noCredentialsHelp": "Přidejte štítek, údaj RFID nebo otisk prstu, aby kompatibilní důvěryhodné čtečky mohly tohoto uživatele identifikovat.",
        "disableWarning": "Vypnutím tohoto uživatele okamžitě přestane jeho PIN a přístupové údaje autorizovat akce alarmu.",
        "subtitle": "Spravujte oprávnění uživatelů, PINy, dočasný přístup a přístupové údaje, jako jsou štítky, RFID a otisky prstů.",
        "pinSecurityHelp": "PINy autorizují podporované akce alarmu a podléhají zablokování PINu a stavu přístupu tohoto uživatele.",
        "managePin": "Spravovat PIN",
        "editUser": "Upravit uživatele",
        "authentication": "Ověřování",
        "adminManagementNote": "Profily správce mohou měnit všechna nastavení a otevřít konfiguraci z aplikace. Pro každodenní používání přiřaďte profil Uživatel."
      },
      "credentialsManager": {
        "usersTab": "Uživatelé",
        "credentialsTab": "Přístupové údaje",
        "summary": {
          "total": "Celkem",
          "enabled": "Aktivní",
          "disabled": "Vypnuto",
          "fingerprint": "Otisky prstů",
          "tag": "Štítky",
          "rfid": "RFID",
          "action_tag": "Akční štítky"
        },
        "filterBySource": "Filtrovat podle zdroje",
        "filters": {
          "fingerprint": "Otisky prstů",
          "active": "Aktivní",
          "signed_out": "Odhlášené",
          "disabled": "Vypnuto",
          "expired": "Vypršelo",
          "needs_attention": "Vyžaduje pozornost",
          "all": "Všechny přístupové údaje",
          "tag": "Štítky",
          "rfid": "RFID",
          "action_tag": "Spouští akce"
        },
        "types": {
          "fingerprint": "Otisk prstu",
          "tag": "Štítek",
          "rfid": "RFID",
          "action_tag": "Spouští akce"
        },
        "status": {
          "active": "Aktivní",
          "signed_out": "Odhlášeno",
          "disabled": "Vypnuto",
          "revoked": "Zrušeno",
          "expired": "Vypršelo",
          "scheduled": "Naplánováno",
          "needs_attention": "Vyžaduje pozornost",
          "confirmed": "Potvrzeno",
          "offline": "Čtečka offline",
          "pending_cleanup": "Čeká na vyčištění"
        },
        "continue": "Pokračovat",
        "created": "Vytvořeno",
        "confirmAction": "Potvrdit",
        "owner": "Vlastník",
        "aliases": "Aliasy",
        "allUsers": "Všichni uživatelé",
        "lastUsed": "Naposledy použito",
        "allReaders": "Všechny čtečky",
        "allSources": "Všechny zdroje",
        "lastReader": "Poslední čtečka",
        "neverUsed": "Zatím nepoužito",
        "chooseUser": "Vyberte uživatele",
        "addCredential": "Přidat přístupový údaj",
        "filterByUser": "Filtrovat podle uživatele",
        "testCredential": "Otestovat připravenost",
        "credentialType": "Typ přístupového údaje",
        "allowedActions": "Povolené akce",
        "readerBindings": "Vazby na čtečky",
        "filterByReader": "Filtrovat podle čtečky",
        "effectiveStatus": "Efektivní stav",
        "actionTitles": {
          "enable": "Zapnout přístupový údaj",
          "delete": "Smazat přístupový údaj",
          "binding_enable": "Zapnout vazbu na čtečku",
          "binding_disable": "Vypnout vazbu na čtečku",
          "disable": "Vypnout přístupový údaj",
          "policy": "Upravit pravidla autorizace"
        },
        "title": "Správce přístupových údajů",
        "summaryLabel": "Souhrn přístupových údajů",
        "search": "Hledat přístupové údaje",
        "userAccess": "Časové okno přístupu uživatele",
        "hardwareAuthority": "Vlastnictví hardwaru",
        "identityDetails": "Identita a přístup",
        "attentionOnly": "Pouze vyžadující pozornost",
        "fingerprintBinding": "{{reader}} · šablona {{slot}}",
        "navigationLabel": "Uživatelé a přístupové údaje",
        "anyReader": "Libovolná kompatibilní čtečka",
        "filterByTypeStatus": "Filtrovat podle typu nebo stavu",
        "activity": "Nedávná aktivita a test",
        "expandCredential": "Rozbalit podrobnosti přístupového údaje",
        "inheritRole": "Dědí oprávnění role uživatele",
        "noActivity": "Žádná nedávná aktivita přístupových údajů.",
        "security": "Zabezpečení a vlastnictví hardwaru",
        "testing": "Kontrola připravenosti přístupového údaje…",
        "testFailed": "Test připravenosti přístupového údaje selhal.",
        "aliasBindingSummary": "Aliasy: {{aliases}} · Vazby na čtečky: {{bindings}}",
        "empty": "Těmto filtrům neodpovídají žádné přístupové údaje.",
        "actionHelp": {
          "binding_enable": "Zapnout tuto hardwarovou vazbu pro {{name}}.",
          "disable": "Vypnout {{name}} bez smazání jeho aliasů nebo hardwarových vazeb.",
          "delete": "Trvale smazat {{name}}. Hardwarové vazby je třeba nejprve odebrat.",
          "binding_disable": "Vypnout tuto hardwarovou vazbu bez smazání šablony zařízení.",
          "enable": "Zapnout {{name}} a nechat jej řídit se aktuálními pravidly přístupu vlastníka.",
          "policy": "Zvolte, jak se {{name}} chová po úspěšném načtení. Toto přepsání má přednost před výchozím nastavením systému, pokud jej nepřepíše vazba specifická pro čtečku."
        },
        "noAliases": "K této identitě nejsou připojeny žádné aliasy.",
        "noBindings": "Nejsou připojeny žádné vazby na hardwarové čtečky.",
        "chooseUserError": "Vyberte uživatele, kterému tento přístupový údaj patří.",
        "emptyHelp": "Zrušte filtry nebo přidejte přístupový údaj jiný než PIN.",
        "testNeedsAttention": "Nepřipraveno: {{status}}. Nebyla provedena žádná akce alarmu.",
        "userSummary": "Celkem {{total}} · štítků {{tag}} · RFID {{rfid}} · otisků prstů {{fingerprint}}",
        "testReady": "Připraveno. Tento test nezastřežil, neodstřežil ani neověřil žádnou akci.",
        "userSummaryHelp": "PINy zůstávají oddělené. Štítky, údaje RFID a otisky prstů se spravují centrálně.",
        "subtitle": "Spravujte na jednom místě identity bez PINu, aliasy, vazby na čtečky, přístup, registraci a nedávnou aktivitu přístupových údajů.",
        "hardwareAuthorityHelp": "RUBISE vlastní logický přístupový údaj a pravidla přístupu. Čtečka nebo zařízení ESPHome stále vlastní svou fyzickou šablonu otisku prstu / RFID.",
        "readerBinding": "Vazba na čtečku",
        "manageUser": "Spravovat přístupové údaje",
        "collapseCredential": "Sbalit podrobnosti přístupového údaje",
        "authorization": {
          "behavior": "Chování",
          "authenticationPolicy": "Pravidla ověřování",
          "directAction": "Přímá akce",
          "addBinding": "Přidat vazbu",
          "scope": "Rozsah oprávnění",
          "readerTrust": "Důvěra ke čtečce",
          "chooseReader": "Vyberte čtečku",
          "chooseCredential": "Vyberte přístupový údaj",
          "directActionType": "Typ přímé akce",
          "systemDefaults": "Bezpečné výchozí hodnoty systému",
          "editPolicy": "Pravidla autorizace",
          "disarmedAction": "Akce při odstřežení",
          "controlSurfaces": "Povolená ovládací rozhraní",
          "window": "Okno autorizace (sekundy)",
          "readerOverrides": "Přepsání pro přístupový údaj a čtečku",
          "noOverrides": "Žádná přepsání čteček specifická pro přístupový údaj.",
          "systemDefaultsHelp": "Použije se jen tehdy, když chování nezvolí ani přístupový údaj, ani vazba na čtečku."
        },
        "help": {
          "precedenceTitle": "Pořadí pravidel",
          "privacyTitle": "Soukromí a bezpečnost",
          "trustTitle": "Důvěra ke čtečce je strop",
          "title": "Průvodce autorizací přístupových údajů",
          "directActionTitle": "Přímé akce a akce podle stavu",
          "ownershipTitle": "Identita a vlastnictví hardwaru",
          "nextActionTitle": "Jednorázová autorizace další akce",
          "intro": "Správce přístupových údajů je jediné místo, kde RUBISE přiřazuje přístupové údaje jiné než PIN a rozhoduje, co smí úspěšné přiložení udělat.",
          "trustBody": "Důvěra omezuje maximální oprávnění, které čtečka smí uplatnit. Sama nikdy nevybírá Pouze identifikovat, Autorizovat další akci ani Přímou akci.",
          "precedenceBody": "Nejprve vyhrává zapnuté přepsání pro přístupový údaj a čtečku, poté výchozí hodnota přístupového údaje, nakonec výchozí hodnota systému. Zděděná pole pokračují na další úroveň.",
          "ownershipBody": "RUBISE vlastní logickou identitu, aliasy, přístup a autorizaci. Stránky MQTT, ESPHome a Home Assistantu vlastní pouze přenos čtečky nebo fyzické nastavení hardwaru.",
          "directActionBody": "Přímá akce okamžitě použije běžné zpracování alarmu. Režim podle stavu zastřeží jen při odstřežení a vyžádá odstřežení při čekání, spuštění nebo zastřežení. U neznámého stavu alarmu se neprovede žádná akce.",
          "nextActionBody": "Autorizovat další akci vytvoří jedno schválení v paměti pro nastavená ovládací rozhraní a časové okno. První odpovídající povolený pokus je spotřebuje. Při opětovném načtení se vymaže a nikdy se neukládá do záloh.",
          "privacyBody": "Veřejná data obsahují pouze maskované aliasy a bezpečnou aktivitu. PINy, nezpracovaná UID, šablony otisků prstů, tajné údaje a běhová schválení se zde nikdy nezobrazují. Všechny akce stále vynucují přístup uživatele, oprávnění, stav alarmu a kontroly senzorů."
        },
        "enrollmentHelp": "Spusťte řízenou registraci, přiložte přístupový údaj k vybrané čtečce a sledujte živý odpočet a kroky potvrzení.",
        "userGroupSummary": "Přístupových údajů: {{count}} · aktivních: {{active}}",
        "userGroupSummary_one": "Přístupový údaj: {{count}} · aktivních: {{active}}",
        "userGroupSummary_few": "Přístupové údaje: {{count}} · aktivních: {{active}}",
        "userGroupAttention": "Vyžadují pozornost: {{count}}",
        "userGroupAttention_one": "Vyžaduje pozornost: {{count}}",
        "userGroupAttention_few": "Vyžadují pozornost: {{count}}"
      },
      "profileAuth": {
        "setupRequired": "Nutné nastavení",
        "configured": "Nastaveno",
        "allowed": "Povoleno",
        "unlink": "Odpojit",
        "password": "Heslo",
        "haUser": "Uživatel Home Assistantu",
        "linkHaUser": "Propojit uživatele HA",
        "pinLogin": "Přihlášení PINem",
        "resetPassword": "Resetovat heslo",
        "heading": "Přihlášení profilu – {{name}}",
        "personalActivation": "Aktivace osobního telefonu",
        "setupCodeTitle": "Jednorázový kód pro nastavení hesla",
        "noLinks": "Nejsou propojeni žádní uživatelé Home Assistantu.",
        "adminApprovalRequired": "Vyžadován souhlas správce",
        "personalRegistration": "Povolit registraci osobních telefonů",
        "setupCodeHelp": "Tento kód se zobrazí jen jednou a platí 15 minut.",
        "personalRegistrationHelp": "Uživatel může aktivovat nové osobní telefony. Stávající telefony se při vypnutí nezruší.",
        "haLinkWarning": "Kdokoli, kdo se může přihlásit do sdíleného účtu Home Assistantu, má z schváleného osobního zařízení automaticky přístup k tomuto profilu RUBISE.",
        "passwordRequired": "Vyžaduje heslo aplikace. Správci se do aplikace nemohou přihlásit svým PINem alarmu; resetujte heslo, aby získali jednorázový kód pro nastavení.",
        "open": "Přihlášení profilu"
      },
      "absence": {
        "open": "Nepřítomnost…",
        "manage": "Nepřítomnost…",
        "badge": "Nepřítomnost",
        "badgeUntil": "Nepřítomnost do {until}",
        "dialogTitle": "{name} je pryč",
        "explain": "Označte někoho jako nepřítomného, dokud je pryč, například na cestách. Až nepřítomnost skončí, vše se samo vrátí do normálu.",
        "effectAlerts": "Jeho telefony nedostávají žádná oznámení o alarmu.",
        "effectDeparture": "Odchod telefonu s ním nepočítá: jeho vlastní pravidla odchodu se pozastaví a nikdy neblokují ani nezdržují zastřežení ostatních.",
        "effectSos": "Upozornění SOS a nátlaku k němu stále dorazí, pokud je příjemcem SOS.",
        "effectApp": "Stále může otevřít aplikaci, vidět alarm a používat svůj PIN.",
        "untilDate": "Do data a času",
        "until": "Nepřítomnost do",
        "untilTurnedOff": "Dokud ji někdo neukončí",
        "pinHelp": "K zahájení, změně nebo ukončení nepřítomnosti je potřeba PIN správce.",
        "pinRequired": "Zadejte PIN správce.",
        "untilInvalid": "Zvolte platné datum a čas.",
        "untilPast": "Konec musí být v budoucnosti.",
        "noAdminWarning": "Všichni správci by byli nepřítomní, takže by nikdo nedostával bezpečnostní upozornění, například na chybné pokusy o zadání PINu.",
        "start": "Označit jako nepřítomného",
        "update": "Uložit změny",
        "end": "Ukončit nepřítomnost",
        "saveFailed": "Nepřítomnost se nepodařilo uložit.",
        "badgeOnHold": "Nepřítomnost · pozastaveno",
        "householdOnHold": "Všichni v domácnosti by pak byli označeni jako nepřítomní, takže se nepřítomnost pozastaví: upozornění alarmu dále dostávají všichni, včetně nich, dokud nepřítomnost jedné osoby neskončí. Při cestě, na kterou odjíždějí všichni, zastřežte režim Pryč nebo Dovolená.",
        "householdUncovered": "Všichni v domácnosti by pak byli označeni jako nepřítomní a pojistka domácnosti je vypnutá, takže by nikdo nebyl informován, když se alarm spustí. Při cestě, na kterou odjíždějí všichni, zastřežte režim Pryč nebo Dovolená.",
        "onHoldNow": "Všichni v domácnosti jsou označeni jako nepřítomní, proto je nepřítomnost pozastavena: upozornění alarmu dostávají všichni, dokud nepřítomnost jedné osoby neskončí.",
        "householdUncoveredNow": "Všichni v domácnosti jsou označeni jako nepřítomní a pojistka domácnosti je vypnutá: nikdo není informován, když se alarm spustí.",
        "safeguardTitle": "Nepřítomní členové domácnosti",
        "safeguardExplain": "Nepřítomnost se nastavuje vždy jen ručně. Pojistka domácnosti: pokud jsou všichni, kdo mají v RUBISE telefon nebo cíl oznámení, označeni jako nepřítomní, nepřítomnost se pozastaví a upozornění alarmu dále dostávají všichni. Změna vyžaduje PIN správce.",
        "safeguardOn": "Pojistka domácnosti zapnuta",
        "safeguardOff": "Pojistka domácnosti vypnuta",
        "safeguardTurnOn": "Zapnout pojistku domácnosti",
        "safeguardTurnOff": "Vypnout pojistku domácnosti",
        "safeguardOffWarning": "Když je pojistka vypnutá, označení všech jako nepřítomných znamená, že nikdo nebude informován, když se alarm spustí."
      },
      "pinRule": "PIN má 4 až 10 číslic.",
      "guestCannotDisarm": "Host může zastřežit, ale ne odstřežit. Pokud má přicházet při zapnutém alarmu, zvolte roli Uživatel."
    },
    "modes": {
      "title": "Režimy",
      "labels": {
        "disarmed": "Odstřeženo",
        "armed_home": "Zastřeženo doma",
        "armed_away": "Zastřeženo pryč",
        "armed_night": "Zastřeženo noc",
        "armed_vacation": "Zastřeženo dovolená",
        "armed_custom_bypass": "Vlastní vyřazení",
        "triggered": "Spuštěn alarm",
        "pending": "Čeká",
        "arming": "Zastřežování",
        "arming_home": "Zastřežování doma",
        "arming_away": "Zastřežování pryč",
        "sos_triggered": "SOS / nátlak spuštěn",
        "sos_cleared": "SOS / nátlak ukončen"
      },
      "exitDelay": "Zpoždění odchodu",
      "entryDelay": "Zpoždění vstupu",
      "triggerDelay": "Zpoždění spuštění",
      "enabled": "Režim zapnut",
      "fields": {
        "modeLabel": "Název režimu",
        "modeLabelDescription": "Volitelný vlastní název zobrazený v panelu a na Chytré kartě alarmu. Pokud pole necháte prázdné, použije se přeložený výchozí název pro zvolený jazyk.",
        "triggerType": "Typ spuštění",
        "triggerTypeDescription": "Okamžitě spustí alarm hned. Zpoždění vstupu vám dá čas odstřežit, než alarm zazní.",
        "exitDelaySeconds": "Zpoždění odchodu (sekundy)",
        "exitDelayDescription": "Čas na odchod, než se tento režim zastřeží.",
        "entryDelaySeconds": "Čas na odstřežení po spuštění zóny se zpožděním vstupu.",
        "triggerTimeoutSeconds": "Doba spuštění alarmu (sekundy)",
        "triggerTimeoutDescription": "Jak dlouho může alarm zůstat spuštěný, než se sám resetuje.",
        "autoResetAfterTimeout": "Automatický reset po uplynutí doby",
        "autoResetDescription": "Když je vypnuto, alarm zůstane spuštěný, dokud jej neodstřežíte.",
        "activeZonesAndDelays": "Aktivní zóny",
        "excludedSensors": "Výjimky senzorů",
        "excludedSensorsDescription": "Vyřaďte jednotlivé senzory z tohoto režimu, jen když výběr zón nestačí.",
        "delay": "Zpoždění",
        "delayMinusOne": "Použít zpoždění režimu",
        "zoneDelayDescription": "Zvolte, které zóny jsou v tomto režimu chráněny.",
        "useTranslatedDefault": "Použít přeložený výchozí název"
      },
      "triggerTypes": {
        "instant": "Okamžitě",
        "entry": "Zpoždění vstupu"
      },
      "delays": {
        "title": "Časování",
        "edit": "Nastavte čas na odchod, čas na vstup a délku alarmu.",
        "exitDelay": "Zpoždění odchodu",
        "entryDelay": "Zpoždění vstupu",
        "triggerTimeout": "Doba spuštění alarmu",
        "autoReset": "Automatický reset po uplynutí doby",
        "summary": "Odchod: {exit} s · Vstup: {entry} s · Doba spuštění alarmu: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm zůstane spuštěný, dokud jej neodstřežíte.",
        "untilDisarmed": "Do odstřežení"
      },
      "zoneDelays": {
        "title": "Zpoždění zón",
        "description": "Nastavte různá zpoždění vstupu pro jednotlivé zóny.",
        "edit": "Upravit zpoždění zón",
        "useModeDefault": "Použít zpoždění režimu",
        "instant": "Okamžitě",
        "custom": "Vlastní zpoždění",
        "customSeconds": "Vlastní zpoždění v sekundách",
        "inactive": "Neaktivní",
        "summary": {
          "default": "Používá zpoždění režimu",
          "instant": "Okamžitě",
          "custom": "Vlastní zpoždění: {seconds} s"
        },
        "validation": {
          "invalid": "Zadejte vlastní zpoždění v sekundách."
        },
        "sharedSensorHelp": "Pokud senzor patří do více aktivních zón, musí mu každá z těchto zón dávat stejné efektivní zpoždění. Před uložením režimu zpoždění těchto zón sjednoťte."
      },
      "summary": {
        "modes": "Režimy",
        "zonesUsed": "Použité zóny",
        "enabled": "Zapnuté režimy",
        "customDelays": "Vlastní zpoždění",
        "exceptions": "Výjimky senzorů",
        "label": "Souhrn nastavení režimu"
      },
      "sections": {
        "timing": "Časování",
        "protection": "Ochrana",
        "zoneDelays": "Zpoždění zón",
        "identity": "Identita režimu",
        "exceptions": "Výjimky senzorů",
        "impact": "Dopad nastavení",
        "identityHelp": "Nastavte zobrazený název a zvolte, zda aktivita chráněných senzorů spustí alarm okamžitě, nebo zahájí zpoždění vstupu.",
        "impactHelp": "Tyto údaje popisují potenciálně chráněné senzory podle aktuálního nastavení. Aktuální dostupnost a stav alarmu se vyhodnotí při použití režimu.",
        "notifications": "Oznámení o alarmu",
        "notificationsHelp": "Zvolte závažnost použitou při spuštění tohoto režimu a u pozdějších připomínek, že alarm stále trvá. Zpoždění vstupu a nesouvisející oznámení mají svá vlastní pravidla."
      },
      "card": {
        "emptyZone": "Prázdná zóna",
        "sensorCount": "{{count}} senzorů",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "exceptionCount": "{{count}} výjimek",
        "exceptionCount_one": "{{count}} výjimka",
        "exceptionCount_few": "{{count}} výjimky",
        "zoneCount": "{{count}} aktivních zón",
        "zoneCount_one": "{{count}} aktivní zóna",
        "zoneCount_few": "{{count}} aktivní zóny",
        "customDelayCount": "{{count}} vlastních zpoždění",
        "customDelayCount_one": "{{count}} vlastní zpoždění",
        "customDelayCount_few": "{{count}} vlastní zpoždění",
        "noProtectedZones": "Žádné chráněné zóny",
        "activeExceptions": "Výjimky v aktivních zónách",
        "includesUnassigned": "Zahrnuje nepřiřazené senzory",
        "potentiallyProtected": "Potenciálně chráněné senzory",
        "noSensorsConfigured": "Pro výjimky specifické pro režim nejsou k dispozici žádné senzory.",
        "redundantException": "Aktuálně není v aktivní zóně; ponecháno pro budoucí nastavení",
        "alwaysOnSensor": "V zóně Vždy aktivní; vždy aktivní",
        "activateZoneForDelay": "Před nastavením zpoždění pro konkrétní zónu aktivujte zónu v části Ochrana.",
        "noZonesConfigured": "Zatím nejsou nastaveny žádné chráněné zóny. Než se na tento režim spolehnete, vytvořte zóny.",
        "noProtectedZonesHelp": "Tento režim aktuálně nemá žádné aktivní chráněné zóny. Zastřežit lze, ale běžné senzory zón jej nespustí.",
        "unassignedWarning": "Nepřiřazené senzory jsou zahrnuty. Nové nebo neorganizované senzory mohou tento režim ovlivnit, dokud nebudou přiřazeny do běžné zóny."
      },
      "expand": "Rozbalit podrobnosti režimu",
      "collapse": "Sbalit podrobnosti režimu",
      "subtitle": "Porovnejte a nastavte, jak každý režim zastřežení chrání zóny, řeší časování a vyřazuje jednotlivé senzory.",
      "notificationSeverity": {
        "options": {
          "info": "Informace",
          "warning": "Varování",
          "critical": "Kritická",
          "emergency": "Nouzová",
          "device_default": "Použít výchozí nastavení zařízení pro oznámení"
        },
        "cardSummary": "Oznámení: {{severity}}",
        "label": "Závažnost oznámení o alarmu",
        "help": {
          "info": "Používá nastavené chování Informace u každého cíle.",
          "warning": "Používá nastavené chování Varování u každého cíle.",
          "device_default": "Každý cíl používá svůj výchozí režim oznámení, pokud jej Editor zpráv výslovně nepřepíše.",
          "emergency": "Používá nastavené chování Nouzová u každého cíle. Může se použít nejsilnější nastavený způsob odeslání.",
          "critical": "Používá nastavené chování Kritická u každého cíle. Než se na ně spolehnete, zkontrolujte nastavení zvuku a vynucení hlasitosti."
        },
        "description": "Platí pro oznámení Alarm spuštěn a Připomínka trvajícího alarmu u incidentů zahájených v tomto režimu. Výslovně nastavené chování odesílání v Editoru zpráv má přednost."
      },
      "sharedZones": "Sdíleno napříč zónami",
      "openSensors": {
        "title": "Otevřené dveře a okna",
        "description": "Co RUBISE udělá, když je při zastřežování otevřený dveřní, okenní nebo jiný kontakt. Pohybové senzory se nekontrolují.",
        "promptLabel": "Když zastřežujete z Chytré karty alarmu",
        "prompt": {
          "confirm": "Požádat o potvrzení",
          "confirmHelp": "Zobrazí otevřené senzory a zastřeží až poté, co zvolíte Přesto zastřežit.",
          "warn": "Zastřežit a upozornit",
          "warnHelp": "Zastřeží okamžitě a ukáže, které senzory jsou otevřené."
        },
        "armedLabel": "Pokud je senzor při zastřežení alarmu stále otevřený",
        "armed": {
          "bypass": "Vyřadit ho, dokud se nezavře",
          "bypassHelp": "Alarm se zastřeží, odešle oznámení Zastřeženo s otevřenými senzory a tento senzor ignoruje, dokud se nezavře. Poté chrání normálně.",
          "violation": "Považovat to za otevření",
          "violationHelp": "Otevřený vstupní senzor zahájí zpoždění vstupu a otevřený okamžitý senzor spustí alarm, jako by se právě otevřel."
        },
        "unattendedNote": "Plány, odchod telefonu, MQTT, štítky NFC a HomeKit či Google se nemohou ptát, proto zastřeží a upozorní. Widgety aplikace a tlačítka v oznámeních také zastřeží a upozorní.",
        "allowedTitle": "Povoleno otevřené",
        "allowedDescription": "Kontakty, které smějí zůstat v tomto režimu otevřené, například dveře ložnice v noci. Nikdy se nehlásí a dokud jsou otevřené, zůstávají vyřazeny, než se zavřou.",
        "notProtectedInMode": "v tomto režimu nechráněno",
        "noContacts": "Nejsou nastaveny žádné dveřní, okenní ani kontaktní senzory."
      }
    },
    "zones": {
      "title": "Zóny",
      "addZone": "Přidat zónu",
      "editZone": "Upravit zónu",
      "noZones": "Nejsou nastaveny žádné zóny",
      "zoneName": "Název zóny",
      "zoneNameRequired": "Název zóny je povinný",
      "options": {
        "title": "Chování zóny"
      },
      "alwaysOn": {
        "label": "Vždy aktivní (24 hodin)",
        "help": "Senzory v této zóně spustí alarm okamžitě v každém stavu, včetně Odstřeženo a během zpoždění odchodu či vstupu. Žádný režim je nemůže vypnout. Použijte pro senzory plynu, vody nebo sabotáže, které musí spustit sirénu.",
        "warning": "Alarm, sirény a Reakce alarmu se spustí ve dne v noci, i když jste doma a alarm je odstřežen. Přidávejte jen senzory, které musí alarm spustit vždy.",
        "badge": "Vždy aktivní",
        "impact": "Okamžitě v každém stavu, včetně Odstřeženo"
      },
      "confirmation": {
        "label": "Vyžaduje druhý senzor",
        "help": "Jediný senzor alarm nespustí. V dané lhůtě musí zareagovat také jiný senzor v této zóně. Omezuje falešné poplachy způsobené jedním vadným nebo příliš citlivým senzorem.",
        "notWithAlwaysOn": "Není dostupné pro zónu Vždy aktivní, která spouští alarm okamžitě.",
        "window": "Lhůta pro potvrzení",
        "note": "Jedno samostatné sepnutí se pouze zaznamená do historie. Jediný dveřní kontakt v této zóně sám alarm nespustí.",
        "needsTwo": "Potvrzení dvěma senzory vyžaduje v zóně alespoň dva senzory.",
        "windowRange": "Lhůta pro potvrzení musí být 10 až 600 sekund.",
        "badge": "Druhý senzor do {seconds} s"
      },
      "deleteZone": "Smazat zónu",
      "sensorsInZone": "Senzory v této zóně",
      "noSensorsDiscovered": "Zatím nebyly zjištěny žádné senzory",
      "assignedSensors": "Přiřazené senzory",
      "sensorCount": "{{count}} senzorů",
      "sensorCount_one": "{{count}} senzor",
      "sensorCount_few": "{{count}} senzory",
      "unassignedDescription": "Senzorů mimo zóny: {{count}}",
      "unassignedDescription_one": "Senzor mimo zóny: {{count}}",
      "unassignedDescription_few": "Senzory mimo zóny: {{count}}",
      "builtin": {
        "entrance": "Vchod",
        "perimeter": "Obvod",
        "interior": "Vnitřek",
        "unassigned": "Nepřiřazeno"
      },
      "summary": {
        "zones": "Zóny",
        "empty": "Prázdné zóny",
        "assigned": "Přiřazené senzory",
        "unassigned": "Nepřiřazené senzory",
        "label": "Souhrn nastavení zón"
      },
      "instant": "Okamžitě",
      "modeImpact": "Dopad na režimy",
      "entryDelay": "Zpoždění vstupu",
      "deleteDialog": {
        "title": "Smazat zónu",
        "confirm": "Smazat zónu",
        "delays": "Odkazy na vlastní zpoždění",
        "sensors": "Senzory bez další zóny se stanou nepřiřazenými",
        "modes": "Zapnuté režimy používají tuto zónu",
        "question": "Smazat {{zone}}? Než budete pokračovat, zkontrolujte dopad.",
        "result": "Samotné senzory zůstanou zachovány. Senzor se stane nepřiřazeným, jen pokud nemá členství v žádné další běžné zóně. Režimy alarmu a nastavení časování se jinak nemění."
      },
      "reviewModes": "Zkontrolovat režimy",
      "customDelay": "vlastní {{seconds}} s",
      "zoneIdentity": "Identita zóny",
      "manageSensors": "Spravovat senzory",
      "assignSensors": "Přiřadit senzory",
      "modeCount": "{{count}} aktivních režimů",
      "modeCount_one": "{{count}} aktivní režim",
      "modeCount_few": "{{count}} aktivní režimy",
      "notUsedByModesShort": "Nepoužito režimy",
      "noSensors": "Nejsou přiřazeny žádné senzory",
      "expand": "Rozbalit podrobnosti zóny",
      "entryDelayCount": "{{count}} se zpožděním vstupu",
      "entryDelayCount_one": "{{count}} se zpožděním vstupu",
      "entryDelayCount_few": "{{count}} se zpožděním vstupu",
      "collapse": "Sbalit podrobnosti zóny",
      "emptyState": {
        "title": "Vytvořte svou první chráněnou zónu",
        "body": "Zóny seskupují senzory do oblastí, které mohou režimy zastřežení chránit. Přidejte nyní zónu a poté přiřaďte zjištěné senzory."
      },
      "unassignedEmpty": "Všechny zjištěné senzory jsou přiřazeny",
      "notUsedByModes": "Tuto zónu nepoužívá žádný zapnutý režim zastřežení.",
      "unassignedHelp": "Nové dosud nepřiřazené senzory se zobrazí zde.",
      "emptyZoneHelp": "Přiřaďte senzory hned, nebo nechte tuto zónu připravenou pro budoucí zařízení.",
      "modeImpactHelp": "Změna členství v zóně ovlivní každý zapnutý režim, který tuto zónu chrání.",
      "sensorPickerHelp": "Zvolte senzory chráněné touto zónou. Senzor může patřit do více než jedné běžné zóny.",
      "subtitle": "Uspořádejte senzory alarmu do přehledných chráněných oblastí a zkontrolujte, jak se každá zóna zapojuje do režimů zastřežení.",
      "membershipWarning": "Změna členství ovlivní zapnuté režimy, které tuto zónu používají: {{count}}. Po uložení zkontrolujte jejich ochranu.",
      "membershipWarning_one": "Změna členství ovlivní zapnutý režim, který tuto zónu používá: {{count}}. Po uložení zkontrolujte jeho ochranu.",
      "membershipWarning_few": "Změna členství ovlivní zapnuté režimy, které tuto zónu používají: {{count}}. Po uložení zkontrolujte jejich ochranu.",
      "unassignedWarning": "Tyto senzory nemají zónu, takže se počítají v každém režimu zastřežení. Vyberte zónu pro každý z nich.",
      "overlapReview": {
        "back": "Zpět",
        "memberships": "Zóny: {{zones}}",
        "confirm": "Potvrdit sdílené členství",
        "delayConflictTitle": "Před uložením sjednoťte zpoždění zón",
        "title": "Potvrďte sdílené členství senzorů",
        "modes": "Potenciálně ovlivněné režimy: {{modes}}",
        "delayConflict": "{{sensor}} má v režimu {{mode}} protichůdná efektivní zpoždění: {{zones}}.",
        "body": "Tyto senzory již patří do jiné běžné zóny. Před uložením zkontrolujte sdílenou ochranu.",
        "warning": "Aktivace jakékoli zóny obsahující sdílený senzor chrání tento fyzický senzor. Jedna událost se vyhodnotí pouze jednou."
      },
      "alsoBelongsTo": "Patří také do: {{zones}}",
      "chooseZone": "Vyberte zónu",
      "elsewhere": {
        "updated": "Tato zóna byla právě změněna jinde. Tyto změny se teď zobrazují i tady.",
        "conflict": "Toto bylo také změněno jinde: {{changes}}. Uložením zachováte svou verzi.",
        "deleted": "Tato zóna byla smazána jinde. Pokračujte zavřením tohoto okna."
      },
      "alertOnlyMember": "Teď jen upozornění: pošle oznámení, ale nespustí alarm. Zaškrtnutím ho přesunete do této zóny.",
      "zoneNameTaken": "Zóna s názvem „{{name}}“ už existuje. Zvolte jiný název."
    },
    "sensorTypes": {
      "door": "Dveře",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Pohyb (PIR)",
      "motion": "Pohyb",
      "rf": "Signál RF",
      "remote": "Dálkový ovladač / tlačítko",
      "vibration": "Vibrace",
      "smoke": "Kouř",
      "co": "Oxid uhelnatý",
      "water": "Voda",
      "unknown": "Neznámé",
      "camera": "Kamera",
      "garage_door": "Garážová vrata",
      "garage": "Garážová vrata",
      "opening": "Otvor",
      "laser": "Laserová závora",
      "glass_break": "Rozbití skla",
      "tamper": "Sabotáž",
      "gas": "Plyn",
      "moisture": "Únik vody",
      "leak": "Únik vody",
      "occupancy": "Přítomnost osob",
      "presence": "Přítomnost",
      "heat": "Teplo",
      "sound": "Zvuk",
      "safety": "Bezpečnost"
    },
    "sensors": {
      "title": "Senzory",
      "managed": "Spravované senzory",
      "unmanaged": "Nespravované senzory",
      "integratedRfBridge": "Senzory integrovaného RF Bridge",
      "externalRfBridge": "Kompatibilní senzory externího RF Bridge",
      "external": "Externí senzory",
      "custom": "Vlastní senzory",
      "externalEventNormalization": "Normalizace externích událostí",
      "addSensor": "Přidat senzor",
      "promoteToManaged": "Převést na spravovaný",
      "resetStats": "Resetovat statistiky",
      "clearHistory": "Vymazat historii",
      "inject": "Vložit",
      "reportStatistics": "Statistiky hlášení",
      "noCustomSensors": "Zatím žádné vlastní senzory – přidejte jeden níže, nebo se zde objeví po převedení.",
      "unmanagedDescription": "Mají historii aktivity, ale žádný spravovaný záznam: {{count}}",
      "unmanagedDescription_one": "Má historii aktivity, ale žádný spravovaný záznam: {{count}}",
      "unmanagedDescription_few": "Mají historii aktivity, ale žádný spravovaný záznam: {{count}}",
      "unmanagedHelp": "mají historii aktivity, ale žádný spravovaný záznam",
      "unmanagedBadge": "Nespravováno",
      "lastSeen": "Naposledy zaznamenáno",
      "origins": {
        "integratedRfBridge": "Interní RF Bridge",
        "externalRfBridge": "Externí RF Bridge (kompatibilita)",
        "external": "Externí"
      },
      "fields": {
        "sensorId": "ID senzoru",
        "sensorIdHelp": "Pouze malá písmena, číslice a podtržítka",
        "sensorName": "Název senzoru",
        "displayName": "Zobrazovaný název",
        "stateOverride": "Přepsání stavu (volitelné)",
        "stateOverrideHelp": "např. „open“ – nechte prázdné pro automatické zjištění",
        "alarmStateOverride": "Přepsání stavu alarmu (volitelné)",
        "alarmStateOverrideHelp": "Nechte prázdné pro použití aktuálního stavu alarmu",
        "removeFromZones": "Odebrat ze zón",
        "removeFromZonesHelp": "Odebere tento senzor ze všech nastavených zón alarmu.",
        "removeFromHeatmap": "Odebrat z teplotní mapy",
        "removeFromHeatmapHelp": "Skryje tento senzor v teplotní mapě, ale ponechá běžnou historii aktivity.",
        "clearHistoryHelp": "Trvale smaže historii aktivity tohoto senzoru a data teplotní mapy a statistik.",
        "eventType": "Typ události",
        "maps": "Mapuje",
        "label": "Popisek",
        "haEventType": "Typ události HA",
        "mqttPerSensorTopic": "Stavové téma pro jednotlivý senzor",
        "mqttGenericSensorEvent": "Obecné téma MQTT sensor_event",
        "mqttGenericSensorEventHelp": "Tento senzor naslouchá přes sdílené téma MQTT sensor_event. Data zprávy musí obsahovat ID tohoto senzoru.",
        "activeOpenPayloads": "Data pro aktivní / otevřeno",
        "inactiveClosedPayloads": "Data pro neaktivní / zavřeno",
        "binarySensorEntityHelp": "V této verzi jsou jako vstupy alarmu podporovány pouze entity binary_sensor.",
        "sensorType": "Typ senzoru"
      },
      "bindings": {
        "entityBindings": "Vazby entit",
        "noBindings": "Žádné vazby – senzor přijímá pouze události RF",
        "addBinding": "Přidat vazbu",
        "addEntityBinding": "Přidat vazbu entity",
        "entityBinding": "Vazba entity",
        "rfBridgeEvent": "Událost RF Bridge",
        "manualOnly": "Pouze ručně",
        "entityId": "ID entity",
        "activeStates": "Aktivní stavy (oddělené čárkami)",
        "activeStatesHelp": "Výchozí: „on“",
        "kinds": {
          "ha_entity_state": "Vazba entity",
          "rf_bridge_event": "Událost RF Bridge",
          "manual": "Pouze ručně",
          "mqtt_state": "Stavové téma MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Stavové téma MQTT",
        "enableBinding": "Zapnout vazbu",
        "mqttHelp": "Vazby MQTT převádějí existující zprávy zařízení MQTT na události senzorů Home Alarm.",
        "topic": "Téma",
        "topicHelp": "Zástupné znaky nejsou ve verzi 1.1 podporovány.",
        "payloadFormatText": "Textová data",
        "payloadFormatJson": "Data JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignorovat zachované zprávy",
        "ignoreRetainedHelp": "Doporučeno. Zachované zprávy MQTT by obvykle neměly spouštět alarm.",
        "retainedCanTriggerAlarm": "Zachované zprávy mohou spustit alarm",
        "retainedCanTriggerAlarmHelp": "Zapněte jen tehdy, pokud rozumíte riziku opětovného přehrání zachovaných stavů.",
        "openPayloads": "Data pro otevřeno",
        "closedPayloads": "Data pro zavřeno",
        "activePayloads": "Data pro aktivní",
        "inactivePayloads": "Data pro neaktivní",
        "wetPayloads": "Data pro mokro",
        "dryPayloads": "Data pro sucho",
        "detectedPayloads": "Data pro detekováno",
        "clearPayloads": "Data pro klid",
        "jsonSensorIdPath": "Cesta k ID senzoru v JSON",
        "jsonSensorIdPathHelp": "Tečková cesta používaná pro sdílená témata, například payload.id",
        "jsonStatePath": "Cesta ke stavu v JSON",
        "jsonStatePathHelp": "Vyžadováno v režimu JSON, například state nebo payload.state",
        "jsonEventPath": "Cesta k události v JSON",
        "jsonEventPathHelp": "Volitelné. Pokud je přítomna, přepíše odvozenou událost.",
        "jsonNamePath": "Cesta k názvu v JSON",
        "jsonNamePathHelp": "Volitelné přepsání zobrazovaného názvu pouze pro historii a protokolování.",
        "matchSensorId": "Shoda s ID senzoru",
        "matchSensorIdHelp": "Doporučeno pro sdílená témata JSON, aby jedno téma mohlo napájet více spravovaných senzorů.",
        "retainedWarning": "Nepovolujte, aby zachované zprávy spouštěly alarm, pokud výslovně nechcete, aby se znovu přehraný zachovaný stav dostal do zpracování alarmu.",
        "validation": {
          "entityIdRequired": "ID entity je povinné",
          "topicRequired": "Téma je povinné",
          "wildcardsNotSupported": "Zástupné znaky MQTT zde zatím nejsou podporovány",
          "invalidQos": "QoS musí být 0, 1 nebo 2",
          "payloadMappingRequired": "Pro textový režim přidejte alespoň jedno mapování dat",
          "jsonStatePathRequired": "Cesta ke stavu v JSON je povinná",
          "payloadMappingOverlap": "Stejná normalizovaná hodnota nemůže znamenat aktivní i neaktivní zároveň: {{values}}",
          "invalidNumber": "Zadejte celé číslo od 0 do {{max}}."
        },
        "editBinding": "Upravit vazbu",
        "normalization": "Normalizace dat",
        "trimWhitespace": "Oříznout okolní mezery",
        "trimWhitespaceHelp": "Před porovnáním odstraní mezery, tabulátory a konce řádků.",
        "normalizeLineEndings": "Normalizovat konce řádků",
        "normalizeLineEndingsHelp": "Zachází s konci řádků Windows a Unix jednotně.",
        "caseSensitive": "Rozlišovat velká a malá písmena",
        "caseSensitiveHelp": "Pokud je zapnuto, ON a on jsou různá data.",
        "stripSurroundingQuotes": "Odstranit odpovídající okolní uvozovky",
        "stripSurroundingQuotesHelp": "Pokročilá možnost kompatibility pro zařízení, která obsahují doslovné uvozovky.",
        "unknownPayloadPolicy": "Chování při neznámých datech",
        "rejectKeepState": "Odmítnout a ponechat aktuální stav senzoru",
        "removeKeepsSensor": "Odebráním vazby zůstane spravovaný senzor zachován a jeho ID zůstane rezervováno. Chcete-li senzor odstranit a uvolnit jeho ID, použijte Smazat senzor.",
        "autoClearSeconds": "Vrátit do klidu po (sekundách)",
        "burstAndHealth": "Opakování a dohled",
        "retriggerSeconds": "Okno opakování (sekundy)",
        "supervisionHours": "Nahlásit chybějící po (hodinách)",
        "presetHealth": "Nastaveno také průvodcem nastavením: {{fields}}.",
        "supervisionHoursHelp": "Označí senzor jako nemluvný a upozorní, když po tuto dobu nic nedorazí. 0 nebo prázdné hodnotu vypne.",
        "autoClearSecondsHelp": "Pro senzory, které hlásí jen při spuštění: po této době se vrátí do klidu. Ignoruje se, pokud senzor hlásí vlastní hodnotu klidu.",
        "retriggerSecondsHelp": "Opakování téže aktivní zprávy v tomto okně se počítají jako jedna událost. Užitečné pro RF senzory, které svůj kód posílají několikrát.",
        "entityMissing": "Home Assistant nemá entitu s názvem {{entity}}. Zkontrolujte, zda je zapsaná správně. Dokud nebude existovat, tento senzor nic nechrání."
      },
      "dialogs": {
        "injectEvent": "Vložit událost",
        "injectHelp": "Ručně vloží událost senzoru do zpracování alarmu, jako by se senzor spustil.",
        "resetStatsHelp": "Vynuluje analytická data pro {{name}}. Historie aktivity zůstane zachována a bude procházet.",
        "clearHistoryWarning": "Trvale smaže všechny záznamy protokolu aktivity tohoto senzoru napříč všemi daty. Tuto akci nelze vrátit zpět. Statistiky budou také vynulovány.",
        "clearHistoryCannotUndo": "Trvale smaže všechny záznamy protokolu aktivity tohoto senzoru napříč všemi daty. Tuto akci nelze vrátit zpět.",
        "typeSensorNameToConfirm": "Pro potvrzení zadejte název senzoru",
        "deleteSensor": "Smazat senzor",
        "deleteWarning": "Odstraní spravovaný záznam senzoru {{name}}. Historie aktivity se zachová, pokud ji níže výslovně nevymažete."
      },
      "actions": {
        "injecting": "Vkládání…",
        "clearAllHistory": "Vymazat celou historii",
        "addMqttSensor": "Přidat senzor MQTT",
        "addCustomSensor": "Přidat vlastní senzor",
        "addHaEntitySensor": "Přidat senzor z entity HA",
        "addFromDevices": "Přidat ze Zařízení",
        "openRfBridge": "Otevřít RF Bridge",
        "promoteToMqtt": "Převést na MQTT",
        "promoteToCustom": "Převést na vlastní",
        "promoteToHaEntity": "Převést na entitu HA",
        "configureMqttBinding": "Nastavit vazbu MQTT",
        "configureEntityBinding": "Nastavit vazbu entity",
        "injectAccepted": "Událost senzoru byla přijata ke zpracování."
      },
      "validation": {
        "sensorIdRequired": "ID senzoru je povinné",
        "sensorIdFormat": "ID musí obsahovat malá písmena, číslice nebo podtržítka",
        "sensorNameRequired": "Název senzoru je povinný",
        "sensorIdExists": "Senzor s tímto ID již existuje",
        "injectFailed": "Vložení selhalo",
        "nameDoesNotMatch": "Název nesouhlasí – pro potvrzení zadejte název senzoru přesně",
        "nameDoesNotMatchClearHistory": "Název nesouhlasí – pro vymazání historie zadejte název senzoru přesně",
        "labelRequired": "Popisek je povinný",
        "eventTypeRequired": "Typ události je povinný",
        "sensorIdMappingRequired": "Mapování pole sensor_id je povinné – systém musí senzor identifikovat",
        "binarySensorRequired": "Pro vstupy alarmu použijte entitu binary_sensor"
      },
      "externalEventHelp": "Namapujte typy vlastních událostí HA do zpracování alarmu tím, že určíte, která pole příchozí události odpovídají sensor_id, názvu, typu a stavu. Nenamapovaná pole používají bezpečné náhradní hodnoty.",
      "noExternalEventSources": "Nejsou nastaveny žádné zdroje externích událostí.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifikuje senzor",
          "sensorName": "Prázdné pole použije ID senzoru",
          "state": "Například motion nebo open; může být prázdné",
          "time": "Prázdné pole použije aktuální čas",
          "unused": "Uloží se s událostí, ale alarm to nepoužívá"
        },
        "add": "Přidat zdroj externích událostí",
        "edit": "Upravit zdroj externích událostí"
      },
      "sections": {
        "integratedRfBridge": "Senzory integrovaného RF Bridge",
        "integratedRfBridgeDesc": "Senzory spravované párováním a importem integrovaného RF Bridge.",
        "mqtt": "Senzory MQTT",
        "mqttDesc": "Senzory řízené obecnými datovými zprávami MQTT sensor_event nebo vazbami na stavová témata MQTT jednotlivých senzorů.",
        "haEntity": "Senzory z entit HA",
        "haEntityDesc": "Entity binary_sensor z Home Assistantu navázané jako vstupy alarmu.",
        "custom": "Vlastní senzory",
        "customDesc": "Ruční, zástupné, testovací nebo externí integrační senzory, které nepatří pod vyhrazeného správce zdroje.",
        "unmanaged": "Nespravované senzory",
        "unmanagedDesc": "Senzory s historií aktivity, ale bez spravovaného záznamu.",
        "externalNormalization": "Normalizace externích událostí",
        "externalNormalizationDesc": "Namapujte typy vlastních událostí Home Assistantu do zpracování alarmu tím, že určíte, která pole příchozí události odpovídají ID senzoru, názvu, typu, stavu a události."
      },
      "empty": {
        "noRfBridgeSensors": "Žádné senzory integrovaného RF Bridge. Spárujte nebo importujte senzory na záložce RF Bridge.",
        "noMqttSensors": "Zatím žádné senzory MQTT.",
        "noHaEntitySensors": "Žádné senzory z entit HA. Přidejte jeden v části Zařízení → Vstupy alarmu.",
        "noCustomSensors": "Zatím žádné vlastní senzory."
      },
      "warnings": {
        "rfBridgeDisabled": "Integrovaný RF Bridge je vypnutý. Stávající RF senzory zůstávají dostupné pro historii, zóny a nastavení, ale živý příjem RF je vypnutý.",
        "mqttDisabled": "Most MQTT je vypnutý. Stávající senzory MQTT jsou uloženy, ale nebudou přijímat aktualizace MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Obecný zdroj MQTT sensor_event",
        "entity": "Entita",
        "rfBridgeBinding": "Vazba RF Bridge",
        "sourceHint": "Zdroj",
        "format": "Formát"
      },
      "badges": {
        "haEntityExposed": "Entita HA zpřístupněna",
        "internalOnly": "Pouze interní"
      },
      "delete": {
        "title": "Smazat senzor",
        "description": "Trvale smaže {{name}} ({{id}}) a všechny jeho aktivní vazby.",
        "dependencies": "Dotčené aktivní nastavení",
        "bindingsRemoved": "Vazeb, které budou odebrány: {{count}}.",
        "bindingsRemoved_one": "Vazba, která bude odebrána: {{count}}.",
        "bindingsRemoved_few": "Vazby, které budou odebrány: {{count}}.",
        "membershipsRemoved": "Členství v zónách nebo režimech, která budou odebrána: {{count}}.",
        "membershipsRemoved_one": "Členství v zóně nebo režimu, které bude odebráno: {{count}}.",
        "membershipsRemoved_few": "Členství v zónách nebo režimech, která budou odebrána: {{count}}.",
        "rulesDisabled": "Pravidel Upozornění senzorů nebo receptů, která budou vypnuta: {{count}}.",
        "rulesDisabled_one": "Pravidlo Upozornění senzorů nebo receptu, které bude vypnuto: {{count}}.",
        "rulesDisabled_few": "Pravidla Upozornění senzorů nebo receptů, která budou vypnuta: {{count}}.",
        "historyPreserved": "Historická aktivita a analytika zůstanou čitelné.",
        "releaseId": "ID senzoru {{id}} bude ihned k dispozici pro opětovné použití.",
        "confirm": "Smazat senzor",
        "success": "{{name}} bylo smazáno. ID {{id}} je nyní k dispozici.",
        "failed": "Senzor se nepodařilo smazat.",
        "instanceMismatch": "Tento senzor se po otevření dialogu změnil. Před smazáním obnovte stránku.",
        "idNowAvailable": "ID {{id}} je nyní k dispozici."
      },
      "help": {
        "openAria": "Otevřít nápovědu k senzorům",
        "links": {
          "custom": "Jak fungují vlastní senzory",
          "ha": "Jak fungují senzory z entit Home Assistantu",
          "rf": "Jak funguje vlastnictví RF senzorů",
          "mqtt": "Jak fungují vazby senzorů MQTT",
          "unmanaged": "Zkontrolovat zdroje nespravované aktivity",
          "externalEvents": "Jak funguje normalizace externích událostí"
        },
        "panelDescription": "Spravujte identitu senzorů, vazby na zdroje, zapojení do alarmu a diagnostiku napříč RF, MQTT, Home Assistantem a vlastními integracemi."
      },
      "modern": {
        "filters": {
          "all": "Vše",
          "unmanaged": "Nespravované",
          "event_mappings": "Mapování událostí",
          "source": "Filtrovat podle zdroje",
          "status": "Filtrovat podle stavu",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "custom": "Vlastní",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zóna",
          "origin": "Původ",
          "policy": "Pravidlo",
          "bindings": "Vazby",
          "currentState": "Aktuální stav",
          "bindingHealth": "Stav vazby",
          "activeModes": "Aktivní v režimech",
          "sourceBinding": "Zdroj a vazba",
          "zoneModes": "Dopad na zóny a režimy",
          "identity": "Identita a zapojení",
          "normalPolicy": "Běžné zapojení do alarmu",
          "participation": "Zapojení do alarmu"
        },
        "title": "Senzory",
        "summary": {
          "disabled": "Vypnuto",
          "unassigned": "Nepřiřazeno",
          "label": "Souhrn senzorů",
          "attention": "Vyžadují pozornost",
          "total": "Spravované senzory",
          "enabled": "Zapnuto",
          "alertOnly": "Jen upozornění"
        },
        "status": {
          "disabled": "Vypnuto",
          "unassigned": "Nepřiřazeno",
          "all": "Všechny stavy",
          "needs_attention": "Vyžaduje pozornost",
          "enabled": "Zapnuto",
          "alert_only": "Jen upozornění"
        },
        "actions": {
          "configure": "Nastavit",
          "openRf": "Otevřít RF Bridge",
          "openMqtt": "Otevřít Správce MQTT",
          "openZones": "Otevřít Zóny",
          "openModes": "Otevřít Režimy",
          "addMapping": "Přidat mapování",
          "openAlerts": "Otevřít Upozornění senzorů",
          "more": "Další akce senzoru",
          "expand": "Rozbalit podrobnosti senzoru",
          "collapse": "Sbalit podrobnosti senzoru",
          "splitCameraChannel": "Oddělit senzor",
          "channelSplit": "Detekce byla přesunuta do vlastního senzoru. Jeho zónu přiřaďte v Zónách."
        },
        "addSensor": "Přidat senzor",
        "badges": {
          "unassigned": "Nepřiřazeno",
          "alertOnly": "Jen upozornění"
        },
        "groups": {
          "count": "{{count}} položek",
          "count_one": "{{count}} položka",
          "count_few": "{{count}} položky",
          "mqtt": {
            "title": "Senzory MQTT",
            "description": "Senzory řízené obecnými událostmi MQTT nebo vazbami na stavová témata."
          },
          "custom": {
            "title": "Vlastní senzory",
            "description": "Ruční senzory a senzory externích integrací spravované přímo RUBISE."
          },
          "unmanaged": {
            "title": "Nespravované senzory",
            "description": "Záznamy aktivity, které zatím nemají identitu spravovaného senzoru."
          },
          "attention": "Vyžadují pozornost: {{count}}",
          "attention_one": "Vyžaduje pozornost: {{count}}",
          "attention_few": "Vyžadují pozornost: {{count}}",
          "ha_entity": {
            "title": "Senzory z entit Home Assistantu",
            "description": "Entity Home Assistantu navázané jako vstupy alarmu."
          },
          "integrated_rf_bridge": {
            "title": "Senzory integrovaného RF Bridge",
            "description": "Spárované senzory spravované integrovaným RF Bridge."
          },
          "event_mappings": {
            "title": "Normalizace externích událostí",
            "description": "Mapování, která převádějí vlastní události Home Assistantu na normalizovanou aktivitu senzorů."
          },
          "camera": {
            "title": "Senzory kamer",
            "description": "Detekce kamer spravované prostřednictvím centrálního řetězce zpracování senzorů."
          }
        },
        "addFromHa": "Přidat z Home Assistantu",
        "pairRf": "Spárovat RF senzor",
        "search": "Hledat senzory",
        "addMqtt": "Přidat senzor MQTT",
        "health": {
          "healthy": "Vazba v pořádku",
          "sourceUnavailable": "Zdroj nedostupný",
          "manual": "Bez automatické vazby",
          "missingBinding": "Chybí požadovaná vazba",
          "available": "Entita dostupná",
          "deviceIssue": "Zařízení vyžaduje pozornost"
        },
        "addCustom": "Přidat vlastní senzor",
        "lastActivity": "Poslední aktivita: {{value}}",
        "empty": {
          "noMatchesTitle": "Žádné odpovídající senzory",
          "noMappings": "Aktuálním filtrům neodpovídají žádná mapování externích událostí.",
          "noUnmanaged": "Aktuálním filtrům neodpovídají žádné záznamy nespravované aktivity.",
          "noMatches": "Změňte hledání nebo filtry, nebo pro tento zdroj přidejte senzor."
        },
        "subtitle": "Spravujte identitu senzorů, vazby na zdroje, zapojení do alarmu, zóny, aktivitu a diagnostiku."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zóny",
          "sensors": "Senzory",
          "phases": "Fáze testu",
          "name": "Název relace",
          "duration": "Doba trvání relace",
          "namePlaceholder": "Test instalace",
          "noMode": "Žádný referenční režim",
          "session": "Nastavení testovací relace",
          "mode": "Referenční režim zastřežení",
          "acknowledge": "Chápu, že jde o stínový test a skutečný alarm zůstává odstřežen.",
          "readers": "Čtečky přístupových údajů",
          "notificationTarget": "Cíl oznámení",
          "credentials": "Přístupové údaje a čtečky",
          "actionTargets": "Cíle akcí a sirén",
          "outputs": "Oznámení a výstupy",
          "credentialsHelp": "Zvolte skutečné přístupové údaje a čtečky, které lze během stínové relace použít.",
          "outputsHelp": "Zvolte volitelné cíle oznámení a výstupů. Oznámení používají běžný způsob odesílání. Vybraný výstup se spustí až po výslovném potvrzení a autorizaci PINem správce.",
          "sessionType": "Typ relace",
          "presets": "Přednastavení rychlého testu"
        },
        "metrics": {
          "passed": "Úspěšné",
          "attention": "Vyžaduje pozornost",
          "total": "Vybráno",
          "progress": "Postup",
          "credentials": "Zaznamenané přístupové údaje"
        },
        "actions": {
          "resume": "Pokračovat",
          "start": "Spustit test",
          "finish": "Dokončit test",
          "sessions": "Testovací relace",
          "run": "Spustit řízený test",
          "inaccessible": "Označit jako nedostupné",
          "needsReview": "Vyžaduje kontrolu",
          "retest": "Otestovat znovu",
          "pause": "Pozastavit",
          "skip": "Přeskočit",
          "sendNotification": "Odeslat testovací oznámení",
          "testOutput": "Spustit zaměřený test",
          "adminPin": "PIN správce",
          "rehearseDelays": "Spustit stínovou zkoušku zpoždění",
          "liveTitle": "Zaměřený živý test výstupu",
          "none": "Pro tuto relaci nebyl vybrán žádný cíl akce ani sirény.",
          "confirmOutput": "Spustit zaměřený živý test cíle {target}? Vybrané zařízení se může přepnout, spustit zvuk nebo se pohnout. Stav alarmu se nezmění.",
          "liveWarning": "Tento volitelný test může aktivovat vybrané zařízení. Vyžaduje výslovné potvrzení a PIN správce. Nikdy nezastřeží ani neodstřeží RUBISE."
        },
        "tabs": {
          "reports": "Zprávy",
          "session": "Testovací relace"
        },
        "phases": {
          "delays": "Kontrola zpoždění",
          "review": "Závěrečná kontrola",
          "credentials": "Test přístupových údajů",
          "walk_test": "Obchůzkový test senzorů",
          "notifications": "Kontrola oznámení",
          "actions": "Kontrola akcí a výstupů"
        },
        "events": "Zaznamenané události",
        "title": "Řízený test alarmu",
        "session": {
          "expires": "Relace vyprší {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Během této relace nebylo možné bezpečně dosáhnout.",
          "reviewed": "Zkontrolováno ve stínovém režimu; může být stále vyžadováno řízené živé potvrzení."
        },
        "waiting": "Čeká se na aktivitu fyzického senzoru…",
        "reports": {
          "empty": "Zatím nejsou k dispozici žádné zprávy řízených testů.",
          "json": "Stáhnout JSON",
          "csv": "Stáhnout CSV"
        },
        "shadow": {
          "title": "Stínový test: skutečný alarm zůstává odstřežen",
          "body": "Vybrané události fyzických senzorů a přístupových údajů se pouze sledují, aniž by se spustilo zpoždění vstupu, spustil alarm, provedly recepty nebo ovládal hardware."
        },
        "notReady": "Test nelze spustit, dokud neprojdou kontroly připravenosti.",
        "errors": {
          "acknowledge": "Před spuštěním potvrďte bezpečnostní omezení stínového testu.",
          "popupBlocked": "Prohlížeč zablokoval okno tisku. Povolte vyskakovací okna pro Home Assistant a zkuste to znovu."
        },
        "phaseHelp": {
          "review": "Před dokončením zprávy potvrďte výsledky, omezení a navazující práci.",
          "delays": "Zkontrolujte časování vstupu a odchodu vybraného režimu bez spuštění živého odpočtu.",
          "actions": "Zkontrolujte výstupy sirén, relé, MQTT, ESPHome a receptů. Tato stínová relace je neaktivuje.",
          "notifications": "Zkontrolujte směrování a použijte stávající řízený test oznámení, když je třeba ověřit odeslání.",
          "credentials": "Přiložte schválené přístupové údaje k jejich běžným čtečkám. Načtení se sleduje, ale neprovede se žádná akce alarmu.",
          "walk_test": "Aktivujte každý vybraný fyzický senzor. Kontakty je třeba otevřít a zavřít; pohybové senzory vyžadují jednu aktivaci."
        },
        "subtitle": "Ověřte senzory, přístupové údaje, zpoždění, oznámení a výstupy v kontrolované stínové relaci.",
        "status": {
          "passed": "Úspěšné",
          "needs_review": "Vyžaduje kontrolu",
          "skipped": "Přeskočeno",
          "active": "Aktivní",
          "paused": "Pozastaveno",
          "cancelled": "Zrušeno",
          "expired": "Vypršelo",
          "failed": "Selhalo",
          "unavailable": "Nedostupné",
          "denied": "Odepřeno",
          "waiting": "Čeká",
          "starting": "Spouští se",
          "recognized": "Rozpoznáno",
          "in_progress": "Probíhá",
          "inaccessible": "Nedostupné",
          "completed": "Dokončeno",
          "idle": "Neběží"
        },
        "event": {
          "pause": "Test pozastaven",
          "start": "Test spuštěn",
          "resume": "Test obnoven",
          "finish": "Test dokončen",
          "cancel": "Test zrušen",
          "skip": "Senzor přeskočen",
          "phase_result": "Výsledek fáze zapsán",
          "retest_sensor": "Zahájen opakovaný test senzoru",
          "sensor_observed": "Zaznamenán fyzický senzor",
          "needs_review": "Senzor označen ke kontrole",
          "observation_ignored": "Nebezpečné pozorování ignorováno",
          "inaccessible": "Senzor označen jako nedostupný",
          "out_of_scope_sensor_observed": "Senzor mimo rozsah bezpečně zaznamenán",
          "credential_observed": "Zaznamenán přístupový údaj"
        },
        "unknownReader": "Neznámá čtečka",
        "confirm": {
          "finish": "Dokončit tento řízený test a vytvořit jeho zprávu?",
          "cancel": "Zrušit tento řízený test? Již shromážděná pozorování zůstanou v jeho zprávě.",
          "finishIncomplete": "Nedokončené vybrané senzory: {{count}}. Dokončit test a zapsat je jako vyžadující pozornost?",
          "finishIncomplete_one": "Nedokončený vybraný senzor: {{count}}. Dokončit test a zapsat jej jako vyžadující pozornost?",
          "finishIncomplete_few": "Nedokončené vybrané senzory: {{count}}. Dokončit test a zapsat je jako vyžadující pozornost?"
        },
        "credentials": {
          "waiting": "Přiložte skutečný přístupový údaj ke čtečce. Rozpoznání se zaznamená, ale neprovede se žádná akce alarmu."
        },
        "presets": {
          "credentials": "Přístupové údaje a čtečky",
          "full_installation": "Celá instalace",
          "sensors": "Všechny senzory alarmu",
          "notifications": "Pouze oznámení",
          "actions": "Pouze sirény a akce"
        },
        "sessionTypes": {
          "selected_sensors": "Vybrané senzory",
          "selected_zones": "Vybrané zóny",
          "full_installation": "Celá instalace",
          "failed_items_retest": "Opakovaný test neúspěšných položek",
          "post_maintenance": "Kontrola po údržbě"
        },
        "delays": {
          "exit": "Zpoždění odchodu",
          "entry": "Zpoždění vstupu",
          "trigger": "Zpoždění spuštění",
          "mode": "Referenční režim",
          "noMode": "Při vytváření relace vyberte referenční režim, abyste mohli vyzkoušet jeho nastavení časování."
        },
        "readiness": {
          "warningTitle": "Varování o připravenosti",
          "session_already_active": "Relace řízeného testu už je aktivní.",
          "alarm_not_disarmed": "Před spuštěním řízeného testu odstřežte alarm.",
          "system_restore_active": "Počkejte, až skončí operace obnovy systému.",
          "rf_pairing_active": "Probíhá párování RF, což může ovlivnit pozorování senzorů.",
          "sos_incident_active": "Před testováním vyřešte aktivní incident SOS nebo nátlaku.",
          "alarm_transition_or_incident_active": "Počkejte, až skončí probíhající přechod alarmu nebo incident.",
          "credential_enrollment_active": "Probíhá registrace přístupových údajů, což může ovlivnit pozorování přístupových údajů."
        },
        "notifications": {
          "none": "Pro tuto relaci nebyl vybrán žádný cíl oznámení."
        }
      },
      "mqttHealth": {
        "turnOn": "Zapnout",
        "online": "Online",
        "offline": "Offline",
        "silent": "Mlčí",
        "tamper": "Sabotáž",
        "connection": "Připojení",
        "unknown": "Neznámé",
        "batteryLabel": "Baterie",
        "refresh": "Obnovit",
        "signal": "Signál",
        "lastMessage": "Poslední zpráva",
        "state": "Stav: {{value}}",
        "title": "Zařízení MQTT",
        "recent": "Nedávné zprávy",
        "battery": "Baterie {{value}} %",
        "subscribed": "Naslouchá tématu",
        "batteryLow": "Slabá baterie {{value}} %",
        "importZigbee2mqtt": "Importovat ze Zigbee2MQTT",
        "notReported": "Zařízení nehlásí",
        "listenFailed": "Naslouchání se nepodařilo spustit.",
        "listen": "Naslouchat další zprávě",
        "listening": "Naslouchání po dobu 2 minut. Nyní senzor spusťte.",
        "noRecent": "Žádné nedávné zprávy. Použijte Naslouchat a poté senzor spusťte.",
        "inputOff": "Vstup senzorů MQTT je vypnutý. Senzory MQTT se ignorují, dokud jej nezapnete."
      }
    },
    "sensorAlerts": {
      "title": "Upozornění senzorů",
      "rules": "Pravidla",
      "addRule": "Přidat pravidlo",
      "enable": "Zapnout upozornění senzorů",
      "enableDescription": "Odesílat oznámení, když se jednotlivé senzory spustí mimo alarm",
      "noRules": "Nejsou nastavena žádná pravidla. Přidejte pravidlo, abyste dostávali upozornění od jednotlivých senzorů.",
      "addRuleDialog": "Přidat pravidlo Upozornění senzorů",
      "editRuleDialog": "Upravit pravidlo Upozornění senzorů",
      "deleteRule": "Smazat pravidlo",
      "monitoring": {
        "title": "Upozornění binárních senzorů Home Assistantu",
        "description": "Upozornění binárních senzorů Home Assistantu vás informují, když vybrané senzory zjistí aktivitu, i když je alarm odstřežen. Nespouštějí alarm ani nemění jeho stav.",
        "notAlarm": "Upozornění binárních senzorů Home Assistantu jsou nezávislá na zastřežení alarmu. Odesílají oznámení a události, ale alarm nespouštějí."
      },
      "tabs": {
        "rules": "Pravidla",
        "active": "Nedávná upozornění",
        "settings": "Nastavení"
      },
      "actions": {
        "addRule": "Přidat pravidlo upozornění",
        "addMonitoringAlert": "Přidat upozornění binárního senzoru Home Assistantu",
        "addRuleShort": "Přidat pravidlo",
        "test": "Test",
        "edit": "Upravit",
        "delete": "Smazat",
        "acknowledge": "Potvrdit",
        "mute": "Ztlumit na 1 hodinu",
        "muteUntilCleared": "Ztlumit do návratu do klidu",
        "save": "Uložit",
        "cancel": "Zrušit",
        "createAlert": "Vytvořit upozornění",
        "selectSensors": "Vybrat senzory",
        "selectZones": "Vybrat zóny",
        "selectTargets": "Vybrat cíle",
        "advancedSettings": "Pokročilá nastavení",
        "saveSelection": "Uložit výběr",
        "saveTargets": "Uložit cíle",
        "saveAdvanced": "Uložit pokročilá nastavení",
        "addSensorAlert": "Přidat pravidlo upozornění",
        "refreshHelp": "Znovu načíst pravidla Upozornění senzorů a stav nedávných upozornění"
      },
      "dialog": {
        "addTitle": "Přidat Upozornění senzoru",
        "editTitle": "Upravit Upozornění senzoru",
        "subtitle": "Odešle oznámení, když se vybrané senzory nebo zóny aktivují. Alarm se tím nespustí.",
        "selectSensorsTitle": "Vybrat senzory",
        "selectTargetsTitle": "Vybrat cíle oznámení",
        "advancedTitle": "Pokročilá nastavení",
        "selectMonitoringSensorsTitle": "Vybrat sledované senzory"
      },
      "alertTypes": {
        "default": {
          "title": "Výchozí – jakákoli aktivita senzoru",
          "description": "Oznámí, když se vybrané senzory změní nebo aktivují."
        },
        "activity": {
          "title": "Zjištěna aktivita",
          "description": "Pro senzory pohybu, přítomnosti osob, vibrací, přítomnosti a zvuku."
        },
        "opened": {
          "title": "Dveře/okno otevřeno",
          "description": "Pro dveře, okna, brány, garážová vrata a senzory poštovní schránky."
        },
        "leftOpen": {
          "title": "Ponecháno otevřené",
          "description": "Oznámí, pokud dveře, okno, brána nebo garážová vrata zůstanou otevřené příliš dlouho."
        },
        "safety": {
          "title": "Zjištěno ohrožení bezpečí",
          "description": "Pro senzory úniku vody, kouře, CO, plynu, tepla a bezpečnostní senzory."
        },
        "deviceHealth": {
          "title": "Zařízení vyžaduje pozornost",
          "description": "Pro senzory s vybitou baterií, sabotáží, problémem, nedostupné nebo nehlásící."
        },
        "unavailable": {
          "title": "Senzor nedostupný",
          "description": "Oznámí, pokud vybrané senzory zůstanou nedostupné."
        },
        "silent": {
          "title": "Senzor příliš dlouho mlčí",
          "description": "Oznámí, pokud vybrané senzory příliš dlouho nehlásily."
        },
        "custom": {
          "title": "Vlastní binární upozornění",
          "description": "Chování spuštění zvolte ručně."
        }
      },
      "steps": {
        "template": "Vybrat šablonu"
      },
      "fields": {
        "ruleName": "Název pravidla",
        "sensors": "Senzory",
        "targets": "Cíle",
        "zones": "Zóny",
        "eventTypes": "Typy událostí",
        "onlySpecificModes": "Jen ve vybraných režimech",
        "notifyGroups": "Oznamovat skupinám",
        "notifySpecificDevices": "Oznamovat konkrétním zařízením",
        "cooldown": "Prodleva mezi upozorněními",
        "cooldownSeconds": "Prodleva mezi upozorněními (sekundy)",
        "ruleEnabled": "Pravidlo zapnuto",
        "sensor": "Senzor",
        "trigger": "Spouštěč",
        "duration": "Doba trvání (sekundy)",
        "noActivityDuration": "Doba bez aktivity (sekundy)",
        "notificationGroups": "Skupiny oznámení",
        "repeat": "Opakovat oznámení",
        "repeatInterval": "Interval opakování",
        "notifyOnClear": "Oznámit při návratu do klidu",
        "title": "Název upozornění",
        "message": "Vlastní zpráva",
        "messagePreview": "Náhled zprávy",
        "fireEvents": "Vyvolávat události Home Assistantu",
        "defaultGroup": "Výchozí skupina oznámení",
        "showAcknowledged": "Zobrazit potvrzená upozornění",
        "severity": "Závažnost",
        "category": "Kategorie",
        "alertType": "Typ upozornění",
        "searchSensors": "Hledat senzory…",
        "notify": "Oznámit",
        "summary": "Souhrn",
        "advancedOptions": "Pokročilé možnosti",
        "notifyWhen": "Oznámit, když",
        "waitBeforeNotifying": "Počkat před oznámením",
        "activeStates": "Aktivní stavy",
        "clearStates": "Stavy klidu",
        "alarmStateCondition": "Jen když je alarm",
        "groups": "Skupiny",
        "mobileDevices": "Mobilní zařízení",
        "customEventTargets": "Cíle vlastní události",
        "sendTo": "Odeslat",
        "off": "Vypnuto",
        "source": "Zdroj",
        "schedule": "Plán",
        "searchZones": "Hledat zóny",
        "devices": "Zařízení",
        "modeFilter": "Filtr režimů",
        "searchMonitoringSensors": "Hledat sledované senzory",
        "unknownBinaryClass": "Neznámá binární třída"
      },
      "types": {
        "specificSensors": "Konkrétní senzory",
        "zone": "Zóna"
      },
      "eventTypes": {
        "any": "Jakákoli událost",
        "motion": "Pohyb",
        "contact": "Kontakt (otevření/zavření)",
        "signal": "Ztráta signálu",
        "vibration": "Vibrace",
        "smoke": "Kouř",
        "co": "CO",
        "water": "Voda",
        "activity": "Aktivita"
      },
      "categories": {
        "activity": "Aktivita",
        "safety": "Bezpečnost",
        "maintenance": "Údržba",
        "perimeter": "Obvod",
        "deviceHealth": "Stav zařízení",
        "custom": "Vlastní"
      },
      "severity": {
        "info": "Informace",
        "warning": "Varování",
        "critical": "Kritická",
        "emergency": "Nouzová"
      },
      "templates": {
        "activityDetected": {
          "title": "Zjištěna aktivita",
          "description": "Použijte pro aktivitu pohybu, přítomnosti osob, vibrací, zvuku nebo přítomnosti."
        },
        "opened": {
          "title": "Dveře/okno otevřeno",
          "description": "Použijte pro dveře, okna, otvory a garážová vrata."
        },
        "leftOpen": {
          "title": "Ponecháno otevřené",
          "description": "Oznámí, pokud dveře, okno nebo otvor zůstanou chvíli aktivní."
        },
        "waterLeak": {
          "title": "Únik vody",
          "description": "Kritické upozornění pro senzory úniku nebo vlhkosti."
        },
        "smokeFire": {
          "title": "Kouř / požár",
          "description": "Nouzové upozornění pro senzory kouře nebo tepla."
        },
        "coGas": {
          "title": "CO / plyn",
          "description": "Nouzové upozornění pro senzory oxidu uhelnatého nebo plynu."
        },
        "tamperDetected": {
          "title": "Zjištěna sabotáž",
          "description": "Kritické upozornění pro senzory sabotáže nebo problému."
        },
        "batteryLow": {
          "title": "Slabá baterie",
          "description": "Upozornění na údržbu pro senzory baterie nebo problému."
        },
        "sensorUnavailable": {
          "title": "Senzor nedostupný",
          "description": "Upozorní, pokud binární senzor Home Assistantu zůstane nedostupný."
        },
        "sensorSilent": {
          "title": "Senzor příliš dlouho mlčí",
          "description": "Upozorní, pokud spravovaný senzor nebo binární senzor příliš dlouho nehlásil."
        },
        "customBinary": {
          "title": "Vlastní upozornění binárního senzoru Home Assistantu",
          "description": "Vytvořte vlastní upozornění pro spravované senzory nebo entity binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Senzor se aktivuje",
        "staysActive": "Senzor zůstává aktivní po určitou dobu",
        "becomesInactive": "Senzor se stane neaktivním",
        "anyChange": "Senzor změní stav",
        "unavailableFor": "Senzor je nedostupný",
        "noActivityFor": "Senzor po určitou dobu nehlásil"
      },
      "durations": {
        "immediately": "Okamžitě",
        "seconds30": "30 sekund",
        "minute1": "1 minuta",
        "minutes5": "5 minut",
        "minutes10": "10 minut",
        "minutes30": "30 minut",
        "hour1": "1 hodina",
        "hours24": "24 hodin",
        "custom": "Vlastní"
      },
      "summary": {
        "selectedSensor": "Vybraný senzor",
        "selectedSensors": "Vybrané senzory",
        "noSensorsSelected": "0 vybráno",
        "noTargetsSelected": "Nejsou vybrány žádné cíle",
        "oneSensor": "1 senzor",
        "sensorCount": "{{count}} senzorů",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "targetCount": "{{count}} cílů",
        "targetCount_one": "{{count}} cíl",
        "targetCount_few": "{{count}} cíle",
        "zoneCount": "{{count}} zón",
        "zoneCount_one": "{{count}} zóna",
        "zoneCount_few": "{{count}} zóny",
        "default": "{{sensor}} oznámí {{targets}}, když zjistí aktivitu.",
        "activity": "{{sensor}} oznámí {{targets}}, když zjistí aktivitu.",
        "opened": "{{sensor}} oznámí {{targets}}, když se otevře.",
        "leftOpen": "{{sensor}} oznámí {{targets}}, pokud zůstane otevřený po dobu {{duration}}.",
        "safety": "{{sensor}} oznámí {{targets}}, když zjistí ohrožení bezpečí.",
        "deviceHealth": "{{sensor}} oznámí {{targets}}, když zařízení vyžaduje pozornost.",
        "unavailable": "{{sensor}} oznámí {{targets}}, pokud zůstane nedostupný.",
        "silent": "{{sensor}} oznámí {{targets}}, pokud nehlásil po dobu {{duration}}.",
        "custom": "{{sensor}} oznámí {{targets}} podle vybraného spouštěče.",
        "binarySensorWithSeverity": "Binárních senzorů: {{sensors}} → cílů: {{targets}} · {{severity}}",
        "managedSensorWithSeverity": "Spravovaných senzorů: {{sensors}} → cílů: {{targets}} · {{severity}}",
        "zoneWithSeverity": "Zón: {{sensors}} → cílů: {{targets}} · {{severity}}"
      },
      "conditions": {
        "always": "Vždy",
        "disarmedOnly": "Jen při odstřežení",
        "armedOnly": "Jen při zastřežení",
        "selectedStates": "Vybrané stavy alarmu"
      },
      "discovery": {
        "recommended": "Doporučené senzory Home Assistantu",
        "rubiseManaged": "Senzory spravované RUBISE",
        "sourceManaged": "Senzory RF Bridge / MQTT",
        "otherBinary": "Ostatní binární senzory Home Assistantu",
        "usesDevicesDiscovery": "Vyhledávání kandidátů znovu využívá datový model zobrazení Zařízení.",
        "custom": "Vlastní",
        "recommendedManaged": "Doporučené spravované senzory",
        "recommendedBinary": "Doporučené binární senzory",
        "securityBinary": "Bezpečnostní binární senzory",
        "deviceHealthBinary": "Binární senzory stavu zařízení",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entita HA"
      },
      "help": {
        "numericThresholds": "Pro teplotu, vlhkost, CO2 nebo jiné číselné prahové hodnoty nejprve vytvořte v Home Assistantu prahový nebo šablonový binary_sensor a poté jej přidejte zde.",
        "binaryOnly": "Cíle entit Home Assistantu jsou v této verzi omezeny na binary_sensor, ale upozornění binárních senzorů Home Assistantu mohou také přímo sledovat spravované senzory RUBISE.",
        "canAlsoTriggerAlarm": "Tím se přidají pouze oznámení. Pokud je spravovaný senzor použit také v Zónách, může stále spustit alarm, když je zastřežen.",
        "numericSensorsUnsupported": "Číselné senzory zatím nejsou pro upozornění binárních senzorů Home Assistantu podporovány.",
        "safetyBinarySensor": "Bezpečnostní senzory by obvykle měly používat kritickou nebo nouzovou závažnost.",
        "severityBehavior": "Závažnost určuje chování oznámení u vybraných cílů.",
        "notificationOnly": "Upozornění senzorů odesílají pouze oznámení a události. Alarm nespouštějí.",
        "rulesIntro": "Upozornění senzorů oznamují vybraným cílům, když se senzory nebo zóny aktivují. Fungují i při odstřeženém alarmu a nikdy alarm nespustí.",
        "recentAlerts": "Zde se zobrazují nedávná spuštění Upozornění senzorů. Z této záložky upozornění ručně nepřidáváte."
      },
      "sourceTypes": {
        "sensorRule": "Pravidlo senzoru",
        "zoneRule": "Pravidlo zóny",
        "binaryRule": "Pravidlo binárního senzoru",
        "managedSensors": "Spravované senzory",
        "zones": "Zóny",
        "homeAssistantBinarySensors": "Binární senzory Home Assistant"
      },
      "schedule": {
        "always": "Vždy aktivní",
        "scheduled": "Podle plánu",
        "disabled": "Vypnuto",
        "from": "Aktivní od",
        "to": "Aktivní do",
        "timezone": "Čas plánu",
        "scheduledRange": "Podle plánu {{start}}–{{end}}",
        "overnightHelp": "Rozsahy přes půlnoc jsou podporovány. Například 22:00 až 06:00 začíná ve vybraný den a pokračuje do následujícího rána."
      },
      "zonePicker": {
        "title": "Vyberte zóny",
        "subtitle": "Pravidla zón automaticky pokrývají senzory, které jsou právě přiřazeny k jednotlivým vybraným zónám.",
        "sensorCount": "{{count}} senzorů",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzory",
        "emptyWarning": "Této zóně nejsou přiřazeny žádné senzory.",
        "emptyBadge": "Prázdná zóna"
      },
      "preview": {
        "willNotify": "Upozorní:"
      },
      "empty": {
        "noSensors": "Nebyly zjištěny žádné senzory",
        "noRulesTitle": "Zatím žádná pravidla Upozornění senzorů",
        "noRulesBody": "Vytvořte upozornění na pohyb, dveře, úniky vody, kouř, baterii, sabotáž nebo nedostupné senzory. Upozornění senzorů odesílají oznámení i při odstřeženém alarmu.",
        "noRules": "Nejsou nastavena žádná pravidla upozornění pro binární senzory Home Assistant. Přidejte pravidlo, abyste dostávali oznámení z vybraných senzorů i při odstřeženém alarmu.",
        "noActiveAlerts": "Žádná nedávná Upozornění senzorů.",
        "noRecentAlertsTitle": "Žádná nedávná Upozornění senzorů.",
        "noRecentAlertsBody": "Když se pravidlo Upozornění senzorů spustí, objeví se zde s pravidlem, senzorem, závažností, cílem a časem."
      },
      "status": {
        "active": "aktivní",
        "critical": "kritické",
        "acknowledged": "potvrzeno"
      },
      "validation": {
        "ruleNameRequired": "Název pravidla je povinný",
        "selectSensor": "Vyberte alespoň jeden senzor",
        "selectZone": "Vyberte alespoň jednu zónu",
        "selectEventType": "Vyberte alespoň jeden typ události",
        "selectTarget": "Vyberte alespoň jeden cíl oznámení",
        "invalidSchedule": "Opravte časový rozsah plánu.",
        "invalidCooldown": "Zadejte prodlevu mezi upozorněními od 0 do 86400 sekund."
      },
      "description": "Odesílejte oznámení z vybraných senzorů i při odstřeženém alarmu.",
      "saved": "Upozornění senzoru uloženo.",
      "alertSent": "Zkušební upozornění odesláno.",
      "confirmDelete": "Smazat toto pravidlo upozornění senzoru?",
      "sections": {
        "managed": "Spravované senzory",
        "binary": "Binární senzory Home Assistant"
      },
      "sources": {
        "managed": "Spravované senzory",
        "managedShort": "Spravované",
        "binary": "Binární senzory Home Assistant",
        "binaryShort": "Binární HA",
        "zone": "Zóny",
        "zoneShort": "Zóna"
      },
      "cooldowns": {
        "none": "Bez prodlevy"
      },
      "alertOnly": {
        "label": "Režim jen upozornění",
        "badge": "Jen upozornění",
        "help": "Přesuňte vybrané spravované senzory do zóny jen pro upozornění, která nespouští alarm. Mohou odesílat oznámení Upozornění senzorů, ale z této zóny nespustí hlavní alarm.",
        "zoneName": "Senzory jen pro upozornění",
        "unassignWhenUnchecked": "Když není zaškrtnuto, RUBISE může vybrané spravované senzory ze zóny jen pro upozornění odebrat a ponechat je nepřiřazené.",
        "confirmTitle": "Přesunout senzory do režimu jen pro upozornění?",
        "confirmMessage": "Některé vybrané senzory jsou přiřazeny k zónám alarmu. Přesunutím do režimu jen pro upozornění budou z těchto zón odebrány.",
        "confirmMove": "Přesunout do režimu jen pro upozornění",
        "secondaryHelp": "Použijte to pro senzory, které chcete sledovat, aniž by spouštěly alarm."
      },
      "settings": {
        "description": "Tyto výchozí hodnoty se použijí, když nová pravidla Upozornění senzorů neurčují vlastní cíle, závažnost ani prodlevu. Plány automaticky používají čas Home Assistantu. Hlavní alarm neovlivňují.",
        "defaultGroupHelp": "Použije se, když nové pravidlo Upozornění senzorů nezvolí vlastní cíl oznámení.",
        "defaultSeverity": "Výchozí závažnost",
        "defaultSeverityHelp": "Používají nová nebo neurčená pravidla Upozornění senzorů. Závažnost určuje, jak stávající systém oznámení upozornění odešle.",
        "defaultCooldown": "Výchozí prodleva mezi upozorněními",
        "defaultCooldownHelp": "Jak dlouho musí totéž pravidlo a senzor počkat, než mohou znovu oznámit.",
        "scheduleTimezoneHelp": "Používá se pro plánovaná okna Upozornění senzorů, včetně nočních rozsahů, například 22:00 až 06:00.",
        "fireEventsHelp": "Při spuštění Upozornění senzorů také vyšle událost rubise_home_alarm_sensor_alert. Slouží pouze pro automatizace Home Assistantu a protokolování; alarm nespouští. Reakce alarmu navázané na pravidlo se spustí bez ohledu na to, zda je tato možnost zapnuta."
      },
      "sourceDescriptions": {
        "managed": "Senzory RUBISE spravované poplachovým systémem. Nejvhodnější pro dveře, pohybové senzory, senzory RF Bridge a další nastavené senzory alarmu.",
        "zone": "Sledujte všechny spravované senzory přiřazené k vybraným zónám. Senzory, které do zóny přidáte později, se zahrnou automaticky.",
        "binary": "Bezpečnostní senzory nebo senzory přítomnosti z Home Assistant, například senzory kouře, plynu, úniku vody, dveří, pohybu, vibrací nebo obsazenosti."
      },
      "selection": {
        "managedHelp": "Vyberte jeden nebo více spravovaných senzorů RUBISE, které se mají sledovat.",
        "zoneHelp": "Vyberte jednu nebo více zón. Pravidlo sleduje senzory, které jsou k těmto zónám právě přiřazeny.",
        "zonesHelp": "Vyberte jednu nebo více zón. Pravidlo sleduje senzory, které jsou k těmto zónám právě přiřazeny.",
        "binaryHelp": "Vyberte jeden nebo více binárních senzorů Home Assistant, které se mají sledovat.",
        "missingSaved": "Uložené senzory vyžadující pozornost",
        "missingSavedHelp": "Tento uložený senzor už není v aktuálním katalogu kandidátů. Zrušte jeho zaškrtnutí, aby se odkaz odebral."
      },
      "scheduleDescriptions": {
        "always": "Toto pravidlo může upozorňovat kdykoli.",
        "scheduled": "Toto pravidlo upozorňuje jen ve vybraných časových oknech.",
        "disabled": "Pravidlo je uloženo, ale neupozorní, dokud ho znovu nezapnete."
      },
      "errors": {
        "invalid_source": "Vyberte, co má toto pravidlo sledovat.",
        "notification_target_required": "Vyberte cíl oznámení.",
        "unknown_notification_groups": "Jedna z vybraných skupin oznámení již neexistuje.",
        "unknown_notification_devices": "Jedno z vybraných zařízení pro oznámení již neexistuje.",
        "invalid_severity": "Vyberte platnou závažnost.",
        "invalid_sensor_alert_severity": "Vyberte platnou výchozí závažnost.",
        "invalid_schedule_mode": "Vyberte platný režim plánu.",
        "invalid_schedule_window": "Opravte časový rozsah plánu.",
        "scheduled_windows_required": "Přidejte okno plánu nebo vyberte „Vždy aktivní“.",
        "invalid_schedule_time": "Použijte platné časy plánu ve tvaru HH:MM.",
        "invalid_schedule_day": "Vyberte platné dny plánu.",
        "invalid_cooldown": "Zadejte prodlevu mezi upozorněními od 0 do 86400 sekund.",
        "zones_required": "Vyberte alespoň jednu zónu.",
        "sensors_required": "Vyberte alespoň jeden senzor.",
        "entities_required": "Vyberte alespoň jeden binární senzor Home Assistant.",
        "only_binary_sensor_supported": "Zde lze použít pouze entity binary_sensor z Home Assistant.",
        "unknown_managed_sensors": "Jeden z vybraných spravovaných senzorů již neexistuje.",
        "rule_not_found": "Toto pravidlo Upozornění senzorů nebylo nalezeno.",
        "duplicate_rule_id": "Pravidlo Upozornění senzorů s tímto ID již existuje.",
        "no_enabled_notification_targets": "Žádný z vybraných cílů oznámení není právě zapnutý a připravený.",
        "notification_delivery_failed": "Test se nepodařilo odeslat žádnému z vybraných cílů oznámení.",
        "unknown_notification_users": "Jedna z vybraných osob již neexistuje."
      },
      "badges": {
        "info": "Informace",
        "warning": "Varování",
        "critical": "Kritická",
        "emergency": "Nouzová"
      },
      "recent": {
        "clear": "Vymazat nedávná upozornění",
        "clearConfirmTitle": "Vymazat nedávná upozornění?",
        "clearConfirmBody": "Vymazat seznam Nedávná upozornění? Tím se vymaže pouze seznam Upozornění senzorů. Historie alarmu ani pravidla upozornění se nesmažou.",
        "clearSuccess": "Nedávná upozornění byla vymazána.",
        "retentionTitle": "Seznam nedávných upozornění",
        "retentionDescription": "Nedávná upozornění jsou odlehčený seznam spuštění Upozornění senzorů. Pomáhá ověřit, které pravidlo se nedávno spustilo.",
        "retentionDays": "Uchovávat nedávná upozornění po dobu",
        "retentionDaysHelp": "Počet dní uchovávání záznamů seznamu Upozornění senzorů. Povolený rozsah: 1 až 365.",
        "maxEntries": "Maximum nedávných upozornění",
        "maxEntriesHelp": "Maximální počet záznamů v seznamu Upozornění senzorů, které se uchovají. Povolený rozsah: 10 až 1000.",
        "notAlarmHistory": "Tento seznam není historie alarmu ani auditní protokol.",
        "invalidSettings": "Zadejte hodnoty uchovávání nedávných upozornění v povoleném rozsahu.",
        "timeToday": "Dnes, {{time}}",
        "timeYesterday": "Včera, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Zapnutá pravidla",
          "user_disabled": "Vypnuto uživatelem",
          "needs_attention": "Vyžaduje pozornost / ruční opravu",
          "temporarily_suspended": "Dočasně pozastaveno"
        },
        "badges": {
          "needsAttention": "Vyžaduje pozornost",
          "suspended": "Pozastaveno"
        },
        "openDevices": "Otevřít Zařízení",
        "unknownDevice": "odebraný nebo vypnutý cíl",
        "blockedBy": "Blokováno závislostí na zařízení pro oznámení: {{devices}}",
        "descriptions": {
          "enabled": "Tato pravidla mají běžet a nebrání jim žádná závislost na odebraném zařízení.",
          "user_disabled": "Tato pravidla vypnul správce a nikdy se nezapnou automaticky.",
          "needs_attention": "Obnovení již není bezpečné nebo možné. Před zapnutím pravidla zkontrolujte a uložte platný náhradní cíl.",
          "temporarily_suspended": "Tato pravidla jsou zapnutá, ale teď nemohou nic odeslat. U každého je uvedeno, na co čeká."
        },
        "noPhone": "Nikdo by se to nedozvěděl. Zapněte telefon v části Zařízení, nebo upravte pravidlo a vyberte, komu dát vědět."
      },
      "alertSentCount": "Zkušební upozornění přijato, cílů: {{count}}.",
      "alertSentCount_one": "Zkušební upozornění přijato, cílů: {{count}}.",
      "alertSentCount_few": "Zkušební upozornění přijato, cílů: {{count}}.",
      "testPartial": "Zkušební upozornění přijato, cílů: {{accepted}}; neúspěšných cílů: {{failed}}.",
      "testOutcomeUnknown": "Požadavek na oznámení vypršel po odeslání a mohl být přesto doručen.",
      "testNotSent": "Test nebyl odeslán. Toto pravidlo teď nemůže odesílat upozornění. Zkontrolujte, zda jsou zapnuté pravidlo i Upozornění senzorů.",
      "testWouldNotFireNow": "Test odeslán. Skutečné upozornění by se teď nespustilo kvůli plánu nebo filtru režimu tohoto pravidla.",
      "cameraChannels": "Kanály detekce pro toto upozornění",
      "deviceRules": {
        "help": "Pravidla vytvořená spravovanými zařízeními, například ovládacím panelem alarmu s ESPHome. Upravit je můžete zde nebo na zařízení.",
        "status": "Stav",
        "empty": "Zatím žádná pravidla zařízení. Spravovaná zařízení, která si vytvářejí vlastní pravidla upozornění, je uvádějí zde."
      },
      "reactions": {
        "runs": "Spouští: {{reactions}}"
      }
    },
    "devices": {
      "title": "Zařízení",
      "mobileDevices": "Mobilní zařízení",
      "manualAddedDevices": "Ručně přidaná zařízení",
      "customEventTargets": "Vlastní cíle událostí",
      "alarmInputs": "Vstupy alarmu – binární senzory",
      "alarmInputsTab": "Vstupy alarmu",
      "actionTargets": {
        "title": "Akce alarmu",
        "description": "Připojte světla, spínače, tlačítka, skripty, scény, sirény a další ovladatelné entity, aby Recepty mohly reagovat na změnu stavu alarmu.",
        "sections": {
          "connected": "Připojená akční zařízení",
          "available": "Dostupná akční zařízení",
          "manual": "Ručně přidané akční zařízení"
        },
        "actions": {
          "addAsActionDevice": "Přidat jako akční zařízení",
          "useInRecipes": "Použít v Receptech",
          "addManualActionDevice": "Přidat akční zařízení ručně"
        }
      },
      "rfBridgeBinarySensors": "Binární senzory RF Bridge",
      "manualInput": "Ruční vstup",
      "registeredTargets": "Registrované cíle",
      "discoveredOutputEntities": "Zjištěné výstupní entity",
      "eventEntities": "Entity událostí",
      "managedDevices": "Spravovaná zařízení",
      "notes": {
        "mobileDevices": "Cíle pro Android a iPhone se zjišťují ze služeb notify mobile_app v Home Assistant. Otevřením Zařízení nebo Oznámení se tento seznam obnoví. Dostupnost je pouze informativní.",
        "manualNotify": "Přidejte služby notify, které se nezjistí automaticky. Použijte název služby tak, jak je uveden v HA, například notify.mobile_app_phone nebo mobile_app_phone.",
        "customEventTargets": "Vlastní cíle událostí lze vybrat všude, kde lze vybrat cíl telefonu, ale při odeslání se místo push oznámení vyvolá událost Home Assistant.",
        "rfBridgeBinarySensors": "Tyto senzory spravuje RF Bridge a jsou sledovány automaticky. Pomocí Svázat jako vstup přidáte vazbu entity pro změny stavu v reálném čase.",
        "manualInput": "Přidejte libovolnou entitu HA jako vstup alarmu – hodí se pro entity, které se nezjistí automaticky, virtuální senzory nebo vlastní integrace.",
        "registeredTargets": "Tyto cíle jsou dostupné v Akcích alarmu a Plánech. Pro entity, které se nezjistí automaticky, přidejte vlastní cíle.",
        "discoveredOutputs": "Automaticky zjištěná světla, spínače a další ovladatelné entity.",
        "eventEntities": "Entity událostí se spouštějí fyzickými akcemi, například stisknutím tlačítka nebo zazvoněním zvonku. Jejich stav je vždy časové razítko; jakákoli změna stavu znamená, že nastala událost. Přidejte je níže jako zdroj senzoru, aby se události dostaly do zpracování alarmu."
      },
      "empty": {
        "noMobileDevices": "Zatím nebyla zjištěna žádná zařízení s mobilní aplikací pro oznámení.",
        "noManualDevices": "Nebyla přidána žádná ruční zařízení pro oznámení.",
        "noCustomEventTargets": "Nebyly přidány žádné vlastní cíle oznámení událostí.",
        "noBinarySensors": "Nebyly nalezeny žádné kompatibilní binární senzory.",
        "noRegisteredTargets": "Zatím žádné registrované cíle. Zaregistrujte entity níže nebo přidejte vlastní.",
        "noOutputEntities": "Nebyly nalezeny žádné výstupní entity.",
        "noEventEntities": "Zjišťováním nebyly nalezeny žádné entity událostí.",
        "noConnectedEventSources": "Zatím nejsou připojeny žádné zdroje událostí. Přidejte jeden ze seznamu níže."
      },
      "actions": {
        "bindAsInput": "Svázat jako vstup",
        "scanning": "Prohledávání…",
        "refreshMobileDevices": "Zjistit cíle oznámení",
        "manualNotifyDevice": "Ruční zařízení notify",
        "customEventTarget": "Vlastní cíl událostí",
        "addAlarmInput": "Přidat vstup alarmu",
        "customTarget": "Vlastní cíl",
        "customEvent": "Vlastní událost",
        "registerAsTarget": "Zaregistrovat jako cíl",
        "addAsSensorSource": "Přidat jako zdroj senzoru",
        "addCustomEventEntity": "Přidat vlastní entitu událostí"
      },
      "labels": {
        "customEvent": "Vlastní událost",
        "registered": "Zaregistrováno",
        "sensorSourceActive": "Zdroj senzoru aktivní"
      },
      "intro": {
        "title": "Připojte zařízení",
        "body": "Připojte entity Home Assistant k RUBISE Home Alarm. Zařízení vám pomohou entity zjistit a přidat; dlouhodobá správa probíhá v částech Senzory, Recepty a Oznámení."
      },
      "tabs": {
        "alarmSensors": "Senzory alarmu",
        "alarmActions": "Akce alarmu",
        "eventSources": "Zdroje událostí",
        "notificationDevices": "Zařízení pro oznámení",
        "lifecycle": "Životní cyklus"
      },
      "alarmSensors": {
        "title": "Senzory alarmu",
        "description": "Připojte binární senzory Home Assistant, například senzory dveří, oken, pohybu, kouře a úniku vody, aby mohly spouštět alarm.",
        "recommendedDescription": "Doporučené externí binární senzory Home Assistant jsou obvykle nejlepšími kandidáty na senzory alarmu.",
        "rubiseEntitiesDescription": "Tyto binární senzory vytváří RUBISE Home Alarm kvůli viditelnosti v Home Assistant. Obvykle jsou už připojeny přes svůj zdrojový systém a není třeba je znovu přidávat jako senzory alarmu.",
        "sourceManagedDescription": "Tyto entity pocházejí ze zdrojů MQTT nebo RF Bridge, které už RUBISE Home Alarm umí spravovat na kartách Senzory, Správce MQTT nebo RF Bridge. Aby nevznikly duplicitní vazby, jsou zde ve výchozím stavu skryté.",
        "otherDescription": "Jiné binární senzory lze možná také použít, ale jejich třída zařízení není mezi běžnými typy senzorů alarmu. Před přidáním zkontrolujte stav entity.",
        "manualDescription": "Přidejte libovolný binary_sensor z Home Assistant jako vstup alarmu, pokud nebyl zjištěn automaticky. Použijte ID entity přesně tak, jak je uvedeno v Home Assistant.",
        "sections": {
          "connected": "Připojené senzory alarmu",
          "recommended": "Doporučené senzory Home Assistant",
          "rubiseEntities": "Entity RUBISE Home Alarm",
          "sourceManaged": "Binární senzory spravované zdrojem",
          "mqttBinary": "Binární senzory MQTT",
          "rfBridgeBinary": "Binární senzory RF Bridge",
          "other": "Jiné binární senzory",
          "manual": "Ručně přidaný senzor alarmu"
        },
        "empty": {
          "noConnected": "Zatím nejsou připojeny žádné senzory alarmu Home Assistant.",
          "noRecommended": "Nebyly nalezeny žádné doporučené externí binární senzory.",
          "noOther": "Nebyly nalezeny žádné další binární senzory."
        },
        "actions": {
          "addAsAlarmSensor": "Přidat jako senzor alarmu",
          "manageInSensors": "Spravovat v Senzorech",
          "viewInSensors": "Zobrazit v Senzorech",
          "alreadyRepresented": "Již zastoupeno",
          "addManualAlarmSensor": "Přidat senzor alarmu ručně",
          "manageInMqttManager": "Spravovat ve Správci MQTT",
          "manageInRfBridge": "Spravovat v RF Bridge"
        },
        "typesHelp": "Co tyto typy znamenají?"
      },
      "eventSources": {
        "title": "Zdroje událostí",
        "description": "Připojte entity událostí Home Assistant, například tlačítka, zvonky, dálkové ovladače nebo jednorázové akce, aby se jejich události mohly převést na aktivitu senzorů alarmu.",
        "help": "Zdroje událostí se nechovají jako běžné senzory otevřeno/zavřeno. Spustí se, když nastane událost, a poté čekají na další událost.",
        "sections": {
          "connected": "Připojené zdroje událostí",
          "available": "Dostupné zdroje událostí",
          "manual": "Ručně přidaný zdroj událostí"
        },
        "actions": {
          "addEventSource": "Přidat zdroj událostí",
          "manageNormalization": "Spravovat normalizaci",
          "addManualEventSource": "Přidat zdroj událostí ručně"
        },
        "lastLabel": "naposledy",
        "typesLabel": "typy"
      },
      "notificationDevices": {
        "title": "Zařízení pro oznámení",
        "description": "Spravujte cíle Companion App, push oznámení v prohlížeči HTML5, entit notify, starších služeb a výstupů událostí.",
        "help": "Zjistěte cíle oznámení z Home Assistant a poté je zkontrolujte a zapněte v RUBISE. Ruční služby a výstupy událostí zůstávají k dispozici pro integrace, které nelze zjistit.",
        "sections": {
          "mobile": "Zjištěné cíle oznámení",
          "manual": "Ruční služby oznámení",
          "customEvents": "Vlastní cíle oznámení událostí"
        },
        "actions": {
          "configureInNotifications": "Nastavit v Oznámeních",
          "addManualNotifyService": "Přidat ruční službu notify",
          "addCustomEventTarget": "Přidat vlastní cíl událostí",
          "removeFromRubise": "Odebrat z RUBISE",
          "restore": "Obnovit",
          "deletePermanently": "Trvale smazat",
          "completeSetup": "Dokončit nastavení",
          "manage": "Spravovat",
          "editEventTarget": "Upravit událost"
        },
        "lifecycle": {
          "removedTitle": "Odebraná zařízení",
          "removedDescription": "Vyloučené cíle zůstávají uloženy, aby je zjišťování nemohlo znovu přidat. Jsou vypnuté a odpojené od všech tras RUBISE.",
          "empty": "Žádná odebraná zařízení pro oznámení.",
          "removedAt": "Odebráno: {{time}}",
          "stableId": "Stabilní ID: {{id}}",
          "notAvailable": "Nedostupné",
          "feedback": {
            "removed": "Zařízení bylo odebráno z RUBISE; odpojených odkazů v provozu: {{count}}. Bezpečné trasy byly uloženy pro obnovení.",
            "removed_one": "Zařízení bylo odebráno z RUBISE; odpojen byl {{count}} odkaz v provozu. Bezpečné trasy byly uloženy pro obnovení.",
            "removed_few": "Zařízení bylo odebráno z RUBISE; odpojeny byly {{count}} odkazy v provozu. Bezpečné trasy byly uloženy pro obnovení.",
            "restored": "Zařízení bylo obnoveno vypnuté. Obnovených bezpečných tras: {{restored}}; konfliktů: {{conflicts}} a ručních závislostí: {{manual}} stále vyžaduje kontrolu.",
            "purged": "Konfigurace zařízení byla trvale smazána. Historie odesílání zůstává k dispozici. Pozastavená pravidla, která na něm závisela, nyní vyžadují ruční opravu.",
            "restoredStillOff": "Zařízení je obnoveno, ale stále vypnuté, takže zatím nic nepřijímá. Zapněte je, až budete připraveni.",
            "turnOn": "Zapnout"
          },
          "dialog": {
            "title": "Odebrat zařízení pro oznámení z RUBISE?",
            "detach": "Cíl bude vypnut a odpojen od všech tras oznámení RUBISE.",
            "discovery": "Zjišťování si vyloučení zapamatuje a tento cíl znovu nepřidá ani nezapne.",
            "homeAssistant": "Příslušná entita, zařízení, služba ani registrace push v prohlížeči HTML5 v Home Assistant se nesmaže.",
            "restore": "Později jej můžete obnovit, ale vrátí se vypnutý a bez tras."
          },
          "purgeDialog": {
            "title": "Trvale smazat toto odebrané zařízení?",
            "warning": "Tím se trvale smaže konfigurace zařízení v RUBISE, uložené předvolby a přepsání šablon zpráv specifická pro zařízení. Nelze je obnovit.",
            "history": "Stávající historie odesílání oznámení se zachová.",
            "homeAssistant": "Příslušná entita, zařízení, služba ani registrace push v prohlížeči HTML5 v Home Assistant se nesmaže.",
            "suppression": "U cílů zjištěných v Home Assistant si RUBISE ponechá pouze skrytou značku potlačení, aby zařízení nemohlo zjišťování znovu vytvořit."
          },
          "preview": {
            "automatic": "Změny tras bezpečné pro závislosti",
            "manual": "Ruční opětovné schválení nebo trvale zrušený stav",
            "routeCount": "Bezpečných vazeb tras, které lze automaticky odpojit nebo obnovit: {{count}}.",
            "routeCount_one": "{{count}} bezpečnou vazbu trasy lze automaticky odpojit nebo obnovit.",
            "routeCount_few": "{{count}} bezpečné vazby tras lze automaticky odpojit nebo obnovit.",
            "sensorAlerts": "Pravidel Upozornění senzorů, která se mohou pozastavit nebo obnovit podle použitelných zapnutých cílů: {{count}}.",
            "sensorAlerts_one": "{{count}} pravidlo Upozornění senzorů se může pozastavit nebo obnovit podle použitelných zapnutých cílů.",
            "sensorAlerts_few": "{{count}} pravidla Upozornění senzorů se mohou pozastavit nebo obnovit podle použitelných zapnutých cílů.",
            "conflicts": "Tras, které nelze automaticky obnovit, protože jejich vlastník byl upraven nebo smazán: {{count}}.",
            "conflicts_one": "{{count}} trasu nelze automaticky obnovit, protože její vlastník byl upraven nebo smazán.",
            "conflicts_few": "{{count}} trasy nelze automaticky obnovit, protože jejich vlastník byl upraven nebo smazán."
          },
          "restoreDialog": {
            "title": "Obnovit toto zařízení pro oznámení do RUBISE?",
            "manual": "Důvěryhodné oprávnění bez PIN, oprávnění rychlého zastřežení a zrušené provozní akce se nikdy neobnovují automaticky.",
            "disabled": "Zařízení se vrátí vypnuté. Trasy se mohou obnovit, ale odesílání se nevrátí, dokud správce zařízení nezapne."
          }
        },
        "html5": {
          "status": {
            "available": "Dostupné",
            "entityMissing": "Entita chybí",
            "disabled": "Vypnuto",
            "unknown": "Stav neznámý",
            "registrationRemoved": "Registrace odebrána",
            "replacementAvailable": "K dispozici je náhrada",
            "temporarilyUnavailable": "Dočasně nedostupné",
            "subscriptionExpired": "Předplatné vypršelo",
            "pendingReload": "Probíhá opětovné načtení"
          },
          "actions": {
            "sendTest": "Odeslat test",
            "repair": "Opravit",
            "addTarget": "Přidat cíl",
            "useReplacement": "Použít náhradu",
            "reload": "Znovu načíst integraci",
            "registrationReady": "Zaregistroval jsem tento prohlížeč",
            "recheck": "Zkontrolovat znovu"
          },
          "repair": {
            "stepsTitle": "Postup obnovy",
            "manualPath": "Ruční postup: {{path}}.",
            "chooseReplacement": "Vyberte náhradu",
            "title": "Oprava cíle push v prohlížeči",
            "endpoint": "Nově zjištěný koncový bod HTML5",
            "stepRegister": "Povolte oznámení a znovu zaregistrujte push v prohlížeči HTML5.",
            "stepOpen": "Otevřete Home Assistant v prohlížeči, který má oznámení přijímat.",
            "stepRecheck": "Vraťte se sem a vyberte Zkontrolovat znovu. Pokud se objeví nový koncový bod, nahraďte jím níže uložený koncový bod.",
            "preserveReferences": "Náhrada mění jen koncový bod Home Assistant. Stabilní ID cíle RUBISE a všechny stávající odkazy se zachovají."
          },
          "candidates": {
            "available": "K přidání",
            "title": "Nové registrace prohlížeče",
            "description": "Tyto koncové body HTML5 jsou v Home Assistant vidět, ale v RUBISE nejsou nastaveny. Před přidáním zkontrolujte název prohlížeče; RUBISE nikdy nehádá vlastnictví podle názvu."
          },
          "lastFailure": "Poslední selhání odeslání: {{time}}",
          "feedback": {
            "rechecked": "Provozní stav znovu zkontrolován.",
            "reloaded": "HTML5 Push Notifications znovu načteno a provozní stav znovu zkontrolován.",
            "reloadUnavailable": "Automatické opětovné načtení nebylo dostupné. Otevřete {{path}}, načtěte jej znovu a poté zkontrolujte znovu.",
            "testAccepted": "Home Assistant požadavek na test přijal. To neprokazuje, že jej prohlížeč zobrazil.",
            "testConfirmed": "Prohlížeč potvrdil přijetí zkušebního oznámení.",
            "testUnconfirmed": "Push služba Home Assistant test přijala, ale RUBISE do 3 sekund neobdrželo potvrzení z prohlížeče. Zkontrolujte oprávnění oznámení v prohlížeči a operačním systému, data webu a service worker a zpracování HTTPS a WebSocket na reverzní proxy.",
            "registrationReady": "Registrace prohlížeče zaznamenána. Znovu načtěte HTML5 Push Notifications a poté znovu zkontrolujte nový koncový bod.",
            "replaced": "Náhrada uložena. Stávající skupiny, pravidla a šablony stále odkazují na stejný cíl RUBISE."
          },
          "reason": {
            "available": "Home Assistant tento cíl push v prohlížeči aktuálně nabízí.",
            "entityMissing": "Uložená entita oznámení Home Assistant aktuálně není načtena.",
            "registrationRemoved": "Předchozí registrace prohlížeče již v Home Assistant neexistuje.",
            "disabled": "Tato entita oznámení je vypnutá v registru entit Home Assistant.",
            "unknown": "RUBISE nemohlo zjistit aktuální provozní stav tohoto cíle.",
            "pendingReload": "RUBISE požádalo Home Assistant o opětovné načtení HTML5 Push Notifications a čeká na sladění.",
            "temporarilyUnavailable": "Uložený cíl je dočasně nedostupný. Jeho konfigurace a odkazy jsou zachovány.",
            "replacementAvailable": "K dispozici je nová nenastavená registrace prohlížeče. Před nahrazením uloženého koncového bodu ji zkontrolujte.",
            "subscriptionExpired": "Předplatné prohlížeče odmítlo odeslání jako vypršelé. Znovu zaregistrujte push v prohlížeči a poté tento cíl nahraďte novým koncovým bodem."
          },
          "manualPath": "Nastavení > Zařízení a služby > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Osobní",
            "notification_only": "Jen oznámení",
            "shared_alarm_interface": "Panel alarmu"
          },
          "configured": "nastaveno",
          "notConfigured": "nenastaveno",
          "summary": "{{profile}} · zabezpečené akce: {{status}}",
          "configure": "Nastavit ve Správci přístupových údajů"
        },
        "setup": {
          "assignedUser": "Přiřazený uživatel RUBISE",
          "usageProfile": "Profil použití zařízení",
          "pinFallback": "Povolit záložní PIN RUBISE",
          "testSeverity": "Závažnost testu",
          "sendTest": "Odeslat test",
          "browserPush": "Push v prohlížeči",
          "unassigned": "Nepřiřazeno",
          "total": "Cílů celkem",
          "delivery": "Přijímat upozornění RUBISE na tomto zařízení",
          "companionDevices": "Zařízení Companion App",
          "testTitle": "Vyzkoušet cíl oznámení",
          "otherServices": "Další služby oznámení",
          "companionSecurity": "Zabezpečení osobního Companion",
          "secureApproval": "Povolit zabezpečené schválení zařízením",
          "title": "Nastavení cíle oznámení",
          "noBrowserPush": "Nejsou nastaveny žádné cíle push v prohlížeči.",
          "deliveryHelp": "Když je zapnuto, RUBISE na toto zařízení odesílá zprávy alarmu a systému. Vypnutím se upozornění pozastaví, aniž by se smazalo nastavení zařízení.",
          "securityHelp": "Schválení chráněných akcí je citlivé na zabezpečení a ukládá se okamžitě přes Správce přístupových údajů s kontrolou správce a Zámku konfigurace.",
          "effectiveMode": "Účinný režim",
          "addTarget": "Přidat cíl",
          "transport": "Přenos",
          "useDeviceDefault": "Použít výchozí hodnotu zařízení",
          "readiness": "Připravenost nastavení",
          "overrideApplied": "Použito vynucení hlasitosti",
          "receipt": "Stav potvrzení",
          "testConfirmed": "Cíl potvrdil přijetí zkušebního oznámení.",
          "testAccepted": "Home Assistant test přijal. Na cíli zkontrolujte, zda se zobrazil.",
          "testKind": "Typ testu",
          "testActionable": "Tlačítka akcí",
          "testPlain": "Prosté oznámení",
          "testPlainHelp": "Vyzkouší základní odesílání bez tlačítek akcí.",
          "testActionableHelp": "Odešle neškodné tlačítko Otevřít RUBISE. Nic nezastřeží, neodstřeží, nepotvrdí ani neuzavře.",
          "testUnconfirmed": "Home Assistant dokončil požadavek na odeslání, ale RUBISE od zařízení nezískalo potvrzení. Zkontrolujte registraci oznámení Companion App, oprávnění a diagnostiku push.",
          "essentials": "Základní údaje",
          "appRegistration": "Registrace aplikace",
          "appRegistrationHelp": "Vyberte čekající registraci RUBISE App zobrazenou na telefonu, který nastavujete.",
          "selectAppRegistration": "Vyberte registraci aplikace",
          "appRegistrationRequired": "Vyberte čekající registraci RUBISE App pro tento cíl oznámení.",
          "saveAndVerify": "Uložit a ověřit",
          "appTitle": "Nastavení RUBISE App",
          "savingAndVerifying": "Ukládání a ověřování…",
          "advancedSecurity": "Zásady chráněných akcí",
          "readinessNotChecked": "Uložte a ověřte, aby se zařízení zkontrolovalo.",
          "saveFailed": "Nastavení Companion App se nepodařilo uložit.",
          "verifiedReady": "Nastavení bylo uloženo a toto zařízení je připraveno.",
          "advanced": "Pokročilá nastavení oznámení a zabezpečení",
          "verifiedAttention": "Nastavení bylo uloženo, ale jedna nebo více kontrol připravenosti vyžaduje pozornost.",
          "userRequired": "Pro profily rozhraní alarmu Osobní nebo Sdílené vyberte přiřazeného uživatele RUBISE.",
          "deliveryReadinessHelp": "Ověření zkontroluje odesílání a požadavky vybraného profilu použití.",
          "readinessHelp": "Každá kontrola musí projít, než toto osobní zařízení může bezpečně schvalovat chráněné akce alarmu.",
          "savedVerificationFailed": "Nastavení bylo uloženo, ale připravenost se nepodařilo zkontrolovat. Zkontrolujte připojení a zkuste ověření znovu.",
          "partialSave": "Zabezpečení Companion bylo uloženo, ale nastavení oznámení ne. Uložený stav zabezpečení byl obnoven; zkontrolujte chybu a uložte znovu.",
          "reviewStep": "Kontrola",
          "previous": "Zpět",
          "next": "Další",
          "identityStep": "Identita",
          "alertsStep": "Upozornění a zabezpečení",
          "progressLabel": "Průběh nastavení zařízení",
          "staleConflict": "Toto nastavení se během úprav změnilo jinde. Váš koncept je zachován. Před dalším uložením zkontrolujte tato pole: {{fields}}"
        },
        "status": {
          "ready": "Připraveno",
          "setupRequired": "Nutné nastavení",
          "needsAttention": "Vyžaduje pozornost"
        },
        "summary": {
          "user": "Uživatel: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Odesílání: {{status}}",
          "secureActions": "Zabezpečené akce: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registrace aplikace",
          "description": "Spravujte instalace RUBISE App, které se připojily k této instanci Home Assistant. Oprávnění registrace je oddělené od odesílání na cíl oznámení.",
          "status": {
            "pending": "Čeká na nastavení",
            "active": "Aktivní",
            "signed_out": "Odhlášeno",
            "disabled": "Vypnuto",
            "revoked": "Zrušeno"
          },
          "select": "Vybrat {{name}}",
          "reportedName": "Nahlášený název zařízení: {{name}}",
          "platformVersion": "{{platform}} · aplikace {{version}}",
          "lastSeen": "Naposledy viděno: {{time}}",
          "stableId": "ID registrace: {{id}}",
          "assignedUser": "Přiřazený uživatel: {{user}}",
          "linkedTarget": "Cíl oznámení: {{target}}",
          "notLinked": "Nepropojeno",
          "revokedAt": "Zrušeno: {{time}}",
          "manageTarget": "Spravovat cíl",
          "rename": "Přejmenovat",
          "enable": "Znovu zapnout",
          "disable": "Vypnout",
          "revoke": "Zrušit registraci",
          "selected": "Vybráno čekajících registrací: {{count}}",
          "selected_one": "Vybrána {{count}} čekající registrace",
          "selected_few": "Vybrány {{count}} čekající registrace",
          "revokeSelected": "Zrušit vybrané",
          "empty": "Zatím se nepřipojila žádná registrace RUBISE App.",
          "revokedTitle": "Pokročilé · Historie registrací",
          "revokedDescription": "Zrušené záznamy jsou skryty v hlavním seznamu zařízení a po nastavené době uchování se automaticky trvale odstraní.",
          "noRevoked": "Žádná registrace nebyla zrušena.",
          "feedback": {
            "set_alias": "Název registrace uložen.",
            "disable": "Vypnuto registrací: {{count}}.",
            "disable_one": "Vypnuta {{count}} registrace.",
            "disable_few": "Vypnuty {{count}} registrace.",
            "enable": "Znovu zapnuto registrací: {{count}}.",
            "enable_one": "Znovu zapnuta {{count}} registrace.",
            "enable_few": "Znovu zapnuty {{count}} registrace.",
            "revoke": "Zrušeno a odpojeno od RUBISE registrací: {{count}}.",
            "revoke_one": "Zrušena a odpojena od RUBISE {{count}} registrace.",
            "revoke_few": "Zrušeny a odpojeny od RUBISE {{count}} registrace.",
            "reject_takeover": "Požadavek na změnu účtu odmítnut.",
            "approve_takeover": "Změna účtu schválena. Zařízení musí nastavení dokončit znovu.",
            "deny_role_request": "Požadavek na roli zamítnut. Stávající schválená role zůstává beze změny.",
            "approve_targetless_panel": "Panel alarmu schválen. Odesílání oznámení zůstává nepropojeno.",
            "sos_button_on": "Tlačítko SOS bylo pro tento telefon zapnuto.",
            "sos_button_off": "Tlačítko SOS bylo pro tento telefon vypnuto."
          },
          "manageFailed": "Změnu registrace aplikace se nepodařilo uložit.",
          "noTarget": "RUBISE zatím nemohlo pro tuto registraci aplikace vytvořit cíl nastavení. Ponechte aplikaci připojenou a zkuste Dokončit nastavení znovu.",
          "renameTitle": "Přejmenovat registraci aplikace",
          "selectTargetTitle": "Vyberte cíl oznámení",
          "revokeTitle": "Zrušit registrace aplikace (počet: {{count}})?",
          "revokeTitle_one": "Zrušit {{count}} registraci aplikace?",
          "revokeTitle_few": "Zrušit {{count}} registrace aplikace?",
          "alias": "Alias správce",
          "aliasHelp": "Tento název je uložen jen v RUBISE a při opětovném připojení aplikace se nepřepíše. Nechte prázdné, aby se použil nahlášený název zařízení.",
          "selectTargetHelp": "Vyberte cíl oznámení Home Assistant pro {{name}}.",
          "notificationTarget": "Cíl oznámení",
          "revokeWarning": "Zrušení je nevratné. Přístup k RUBISE, registrované klíče, přiřazení a čekající zabezpečená schválení vybraných registrací budou odebrány.",
          "haRegistrationRemains": "RUBISE také odebere z Home Assistant zařízení tohoto telefonu a jeho senzory. Zařízení Home Assistant Companion tím nejsou dotčena.",
          "confirmRevoke": "Zrušit registraci",
          "ready": "Připraveno",
          "setupRequired": "Nutné nastavení",
          "offline": "Offline",
          "needsAttention": "Vyžaduje pozornost",
          "advancedDiagnostics": "Pokročilá diagnostika",
          "saveRetention": "Uložit nastavení uchovávání",
          "haCleanup": "Vyčistit zařízení aplikace v Home Assistant",
          "haCleanupHelp": "Odstraní zařízení a senzory, které po starých nebo nahrazených přihlášeních aplikace RUBISE zůstaly v Home Assistant. Zařízení Home Assistant Companion se nikdy nedotkne.",
          "haCleanupConfirm": "Odebrat z Home Assistant zastaralá zařízení aplikace RUBISE (počet: {count})? {names}",
          "haCleanupNone": "V Home Assistant nejsou žádná zastaralá zařízení aplikace RUBISE.",
          "haCleanupDone": "Z Home Assistant byla odebrána zastaralá zařízení aplikace RUBISE (počet: {count}).",
          "signedOut": "Odhlášeno",
          "revocationReason": "Důvod: {{reason}}",
          "rejectTakeover": "Odmítnout požadavek",
          "historyPage": "Strana {{page}} z {{pages}}",
          "notificationReady": "Upozornění RUBISE připravena",
          "registrationHistory": "Historie registrací",
          "notificationPaused": "Upozornění RUBISE pozastavena",
          "approveTakeover": "Schválit změnu účtu",
          "rejectTakeoverTitle": "Odmítnout tuto změnu účtu?",
          "lastTrustedActivity": "Poslední důvěryhodná aktivita: {{time}}",
          "approveTakeoverTitle": "Schválit tuto změnu účtu?",
          "revokedRetention": "Uchování zrušených záznamů (dny)",
          "inactiveExpiry": "Vypršení neaktivní registrace (dny)",
          "rejectTakeoverWarning": "Žádající účet nezíská žádná oprávnění. Stávající registrace a přiřazení zůstanou beze změny.",
          "retentionConfirm": "Registrací, které již překročily {{days}} dní nečinnosti: {{count}}. Budou okamžitě zrušeny. Použít toto kratší vypršení?",
          "retentionConfirm_one": "{{count}} registrace již překročila {{days}} dní nečinnosti a bude okamžitě zrušena. Použít toto kratší vypršení?",
          "retentionConfirm_few": "{{count}} registrace již překročily {{days}} dní nečinnosti a budou okamžitě zrušeny. Použít toto kratší vypršení?",
          "retentionHelp": "Čekající, aktivní a odhlášená zařízení se po 1–365 dnech nečinnosti zruší. Vypnutá zařízení jsou vyjmuta. Podrobnosti o zrušených záznamech se uchovávají 7–365 dní.",
          "approveTakeoverWarning": "Dosavadní přiřazení a všechny provozní klíče zařízení budou odebrány. Nový účet Home Assistant musí dokončit nastavení, než získá jakékoli oprávnění v RUBISE.",
          "orphanedTransport": "Nahrazený přenos mobilní aplikace Home Assistant se nepodařilo automaticky smazat. Nemá žádná oprávnění v RUBISE; starý záznam zařízení v Home Assistant odstraňte při údržbě.",
          "takeoverPending": "Opětovné připojení jiného uživatele Home Assistant ověřilo toto zařízení dne {{time}}. Žádná oprávnění nebyla převedena. Zkontrolujte účet a pokud tato změna nebyla očekávána, tuto registraci zrušte.",
          "denyRoleRequest": "Zamítnout požadavek na roli",
          "effectiveRole": "Schválená role: {{role}}",
          "approveWithoutNotifications": "Schválit bez oznámení",
          "roleRequestPending": "Požadovaná role: {{role}}. Ovládání alarmu je pozastaveno, dokud se tento požadavek nevyřeší v nastavení zařízení.",
          "denyRoleConfirm": "Zamítnout požadavek na roli {{role}}? Stávající schválená role a registrace zařízení zůstanou zachovány.",
          "disabled": "Vypnuto",
          "manageRegistration": "Spravovat registraci",
          "sosButton": {
            "title": "Tlačítko SOS",
            "confirm": "Tento telefon zobrazí tlačítko SOS. Dlouhým stisknutím se vyvolá nouze. PIN se nevyžaduje.",
            "limit": "V této verzi jen osobní telefony.",
            "hiddenUntilOn": "Dokud SOS není zapnuto, zůstává tlačítko skryté."
          },
          "notifyNameConflict": "Tato registrace RUBISE a jiná aplikace na stejném telefonu, obvykle Home Assistant Companion, sdílejí název notify Home Assistant {{service}}. Automatizace, které jej používají, mohou zasáhnout špatnou aplikaci. Pokud aplikace RUBISE již není nainstalována, tuto registraci zrušte, nebo aplikaci RUBISE otevřete, aby se zaregistrovala pod vlastním názvem.",
          "replacedTargetOff": "Tento telefon převzal oznámení od {{name}}, které stále nedostává žádná upozornění.",
          "bringBackReplaced": "Vrátit {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Zařízení je aktivní",
            "help": "Pokud bylo toto zařízení odebráno z RUBISE, obnovte je."
          },
          "target_available": {
            "label": "Home Assistant se k aplikaci dostane",
            "help": "Otevřete aplikaci a zkontrolujte registraci oznámení Home Assistant a oprávnění."
          },
          "user_assigned": {
            "label": "Je přiřazen uživatel RUBISE",
            "help": "Vyberte osobu, které toto zařízení patří nebo která jej používá."
          },
          "personal_profile": {
            "label": "Je vybrán osobní profil",
            "help": "Zabezpečené schválení zařízením vyžaduje profil Osobní."
          },
          "target_enabled": {
            "label": "Upozornění RUBISE jsou zapnutá",
            "help": "Zapněte na tomto zařízení Přijímat upozornění RUBISE a poté uložte znovu."
          },
          "secure_action_enabled": {
            "label": "Zabezpečené schválení zařízením je zapnuto",
            "help": "Zapněte zabezpečené schválení zařízením pro chráněné akce alarmu."
          },
          "capability_supported": {
            "label": "Ověřené akce jsou podporovány",
            "help": "Aktualizujte nebo znovu zaregistrujte aplikaci RUBISE, aby Home Assistant hlásil podporu ověřených akcí."
          },
          "restore_reconciled": {
            "label": "Obnovený stav zabezpečení je sladěn",
            "help": "Po obnovení zálohy zkontrolujte a uložte přiřazení zařízení."
          },
          "user_access": {
            "label": "Přiřazený uživatel má aktuálně přístup",
            "help": "Zkontrolujte plán přístupu a oprávnění uživatele."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Dveře / brána",
          "description": "Hlásí, zda jsou dveře, brána nebo podobný kontaktní senzor otevřené, nebo zavřené. Obvykle spouští alarm, když se otevřou."
        },
        "window": {
          "label": "Okno",
          "description": "Hlásí, zda je kontaktní senzor okna otevřený, nebo zavřený. Obvykle spouští alarm, když se otevře."
        },
        "opening": {
          "label": "Otvor",
          "description": "Hlásí, zda jsou dveře, okno, poklop nebo podobný otvor otevřené, nebo zavřené."
        },
        "motion": {
          "label": "Pohyb",
          "description": "Hlásí pohyb. Obvykle spouští alarm, když se pohyb zaznamená."
        },
        "occupancy": {
          "label": "Obsazenost",
          "description": "Hlásí přítomnost nebo obsazenost. Obvykle spouští alarm, když je přítomnost zaznamenána."
        },
        "vibration": {
          "label": "Vibrace",
          "description": "Hlásí otřesy, manipulaci, náraz nebo pohyb chráněného předmětu."
        },
        "smoke": {
          "label": "Kouř",
          "description": "Hlásí zjištění kouře. Obvykle se používá pro bezpečnostní upozornění a naléhavá oznámení."
        },
        "moisture": {
          "label": "Vlhkost / únik vody",
          "description": "Hlásí zjištění vody nebo vlhkosti. Obvykle se používá pro bezpečnostní upozornění nebo reakce automatizací."
        },
        "gas": {
          "label": "Plyn",
          "description": "Hlásí zjištění nebezpečného plynu. Obvykle se používá pro bezpečnostní upozornění a naléhavá oznámení."
        },
        "carbonMonoxide": {
          "label": "Oxid uhelnatý",
          "description": "Hlásí zjištění oxidu uhelnatého. Obvykle se používá pro bezpečnostní upozornění a naléhavá oznámení."
        },
        "tamper": {
          "label": "Sabotáž",
          "description": "Hlásí, že senzor nebo zařízení mohly být otevřeny, přemístěny nebo s nimi bylo manipulováno."
        },
        "battery": {
          "label": "Baterie",
          "description": "Hlásí slabou baterii. Obvykle se hodí pro oznámení o údržbě, ne jako spouštěč poplachu při vloupání."
        },
        "unknown": {
          "label": "Neznámé",
          "description": "Entita neposkytuje rozpoznanou třídu zařízení. Můžete ji přesto přidat ručně, ale ověřte, který stav se má považovat za aktivní."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Světlo",
          "description": "Lze zapnout a vypnout a může podporovat jas, barvu nebo efekty."
        },
        "switch": {
          "label": "Spínač",
          "description": "Jednoduché zařízení zapnuto/vypnuto, například relé sirény, zásuvka nebo vypínač napájení."
        },
        "button": {
          "label": "Tlačítko",
          "description": "Okamžitá akce, například restart, impuls, test nebo spuštění. Tlačítka nezůstávají zapnutá ani vypnutá."
        },
        "script": {
          "label": "Skript",
          "description": "Spustí skript Home Assistant. Užitečné pro složité reakce alarmu."
        },
        "scene": {
          "label": "Scéna",
          "description": "Aktivuje uloženou scénu Home Assistant."
        },
        "siren": {
          "label": "Siréna",
          "description": "Ovládá entitu sirény, pokud je k dispozici. Užitečné pro reakce spouštěné alarmem."
        },
        "select": {
          "label": "Výběr",
          "description": "Pokročilá ovladatelná entita s volitelnými možnostmi. Používejte jen tehdy, když rozumíte chování zařízení."
        },
        "number": {
          "label": "Číslo",
          "description": "Pokročilá ovladatelná entita s číselnými hodnotami. Používejte jen tehdy, když rozumíte chování zařízení."
        }
      },
      "badges": {
        "connected": "Připojeno",
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "unknown": "Neznámé",
        "rubiseEntity": "Entita RUBISE",
        "sourceManaged": "Spravuje zdroj",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrovaný RF Bridge",
        "externalRfBridge": "Externí RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binární senzory RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binární senzory zpřístupněné integrovaným RF Bridge. Zobrazují se, jen když je zapnuto zpřístupnění binárních senzorů RF Bridge."
      },
      "sourceManaged": {
        "title": "Binární senzory spravované zdrojem",
        "description": "Tyto entity vytvářejí nebo spravují zdroje RUBISE Home Alarm, například MQTT nebo RF Bridge. Aby nevznikly duplicitní vazby, jsou zde ve výchozím stavu skryté.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Externí RF Bridge",
          "haEntity": "Entita HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Neznámé"
        },
        "actions": {
          "manageMqtt": "Spravovat ve Správci MQTT",
          "manageRfBridge": "Spravovat v RF Bridge",
          "manageSensors": "Spravovat v Senzorech",
          "internalSource": "Interní zdroj",
          "unknownSource": "Neznámý zdroj"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Trvale smazat tuto odebranou entitu z RUBISE?",
        "homeAssistantUnchanged": "Příslušná entita nebo zařízení v Home Assistant se nesmaže.",
        "purgedFeedback": "Odebraná entita byla trvale smazána z úložiště RUBISE. Pokud v Home Assistant stále existuje, může být znovu zjištěna.",
        "excludeWarning": "Odebrat tuto entitu z RUBISE? Její aktivní vazby v RUBISE budou odpojeny a zůstane k dispozici v Odebraných zařízeních pro obnovení.",
        "purgeWarning": "Tím se smaže uložené vyloučení a nelze to vrátit zpět. Pokud entita v Home Assistant stále existuje, zjišťování ji může nabídnout znovu jako nového kandidáta.",
        "excludedFeedback": "Entita byla odebrána z RUBISE. Odpojených aktivních vazeb: {{count}}.",
        "excludedFeedback_one": "Entita byla odebrána z RUBISE. Odpojena byla {{count}} aktivní vazba.",
        "excludedFeedback_few": "Entita byla odebrána z RUBISE. Odpojeny byly {{count}} aktivní vazby.",
        "restoredFeedback": "Entita byla vrácena do zjišťování. Než bude moci spouštět trasy alarmu, zkontrolujte ji a znovu ji zapněte."
      },
      "lifecycle": {
        "sosUse": "Zdroje spuštění SOS, které používají tento senzor: {{count}}. Dokud je odebraný, nemohou spustit SOS, a trvalé odstranění je smaže.",
        "recoveryUnavailable": "Uložená nastavení této položky chybí, proto ji nelze obnovit. Zvolte „{{purge}}“, poté „{{forget}}“ v části „{{suppressed}}“ a přidejte ji znovu.",
        "views": {
          "active": "Aktivní",
          "suppressed": "Potlačeno",
          "needs_attention": "Vyžaduje pozornost",
          "excluded": "Vyloučeno"
        },
        "types": {
          "action_target": "Akce alarmu",
          "notification_target": "Cíl oznámení",
          "alarm_sensor": "Senzor alarmu",
          "event_source": "Zdroj událostí",
          "credential_reader": "Čtečka přístupových údajů"
        },
        "actions": {
          "enable": "Zapnout",
          "disable": "Vypnout",
          "restore": "Obnovit",
          "purge": "Trvale odstranit",
          "forget": "Zapomenout",
          "exclude": "Vyloučit"
        },
        "selectResource": "Vybrat {{name}}",
        "selected": "Vybráno: {{count}}",
        "selected_one": "Vybráno: {{count}}",
        "selected_few": "Vybráno: {{count}}",
        "viewsLabel": "Zobrazení životního cyklu",
        "previewTitle": "Zkontrolujte změny životního cyklu",
        "empty": "Tomuto zobrazení životního cyklu neodpovídají žádné zdroje.",
        "confirm": {
          "enable": "Provoz se obnoví. Nezměněné závislosti se obnoví, jen když je každý požadovaný zdroj aktivní a zapnutý.",
          "disable": "Provoz se pozastaví, ale uložené závislosti zůstanou připojeny.",
          "forget": "Záznam o potlačení se trvale smaže. Zjišťování může tento zdroj nabídnout znovu.",
          "restore": "Zdroj se obnoví vypnutý. Pravidla, která na něm závisí, zůstanou pozastavena, dokud nestisknete Zapnout. Nezměněné bezpečné vazby se obnoví hned; oprávnění týkající se zabezpečení stále vyžaduje ruční schválení.",
          "purge": "Konfigurace a data pro obnovu se trvale odstraní. Zůstane minimální záznam o odstranění, aby zdroj nemohlo zjišťování znovu vytvořit.",
          "exclude": "Zdroj bude vypnut, odpojen od provozu a potlačen ve zjišťování. Bezpečné vazby se zachovají pro obnovení s kontrolou konfliktů."
        },
        "previewDescription": "Zkontrolujte akci {{action}} pro počet zdrojů: {{count}}. Celá dávka uspěje, nebo se neuloží žádná změna.",
        "previewDescription_one": "Zkontrolujte akci {{action}} pro počet zdrojů: {{count}}. Celá dávka uspěje, nebo se neuloží žádná změna.",
        "previewDescription_few": "Zkontrolujte akci {{action}} pro počet zdrojů: {{count}}. Celá dávka uspěje, nebo se neuloží žádná změna.",
        "description": "Spravujte obecné zdroje RUBISE na jednom místě. Zdroje ESPHome Manageru a RF Bridge zůstávají ve vlastních panelech.",
        "title": "Centrum životního cyklu",
        "providers": {
          "manual": "Ručně",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikace Companion",
          "mobile_app": "Mobilní aplikace",
          "ha_entity": "Entita Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Štítek Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Stav neznámý",
          "runtime": "Za provozu",
          "available": "Dostupné",
          "unavailable": "Nedostupné"
        }
      },
      "dialogs": {
        "activeStates": "Aktivní stavy (oddělené čárkami)",
        "activeStatesHelp": "Výchozí: on",
        "addAlarmInput": "Přidat vstup alarmu",
        "addCustomEvent": "Přidat vlastní událost",
        "addCustomTarget": "Přidat vlastní cíl",
        "addEvent": "Přidat událost",
        "addSensorSource": "Přidat jako zdroj senzoru",
        "addTarget": "Přidat cíl",
        "bind": "Svázat",
        "bindHeading": "Svázat – {{name}}",
        "createNewSensor": "Vytvořit nový senzor",
        "customEventIntro": "Vlastní události se objevují v tvůrci akcí v Receptech a vyvolávají se přes sběrnici událostí Home Assistant. Použijte je, když chcete spouštět vlastní automatizace místo přímého ovládání zařízení.",
        "customEventNameHelp": "Čitelný popisek zobrazený ve výběru akcí v Receptech",
        "customEventTypeHelp": "Řetězec typu události Home Assistant, která se má vyvolat",
        "customEventTypes": "Vlastní typy (oddělené čárkami, volitelné)",
        "customTargetEntityHelp": "Úplné ID entity zařízení v Home Assistant",
        "customTargetNameHelp": "Výchozí je popisný název entity nebo ID entity",
        "displayNameHelp": "Výchozí je čitelná podoba názvu služby",
        "displayNameOptional": "Zobrazovaný název (volitelné)",
        "displayNamePickerHelp": "Zobrazuje se ve výběrech cílů oznámení",
        "enableTargetNow": "Hned zapnout jako cíl oznámení",
        "entityFound": "Nalezeno: {{name}} – stav: {{state}}",
        "entityFoundName": "Nalezeno: {{name}}",
        "entityId": "ID entity",
        "entityIdHelp": "Úplné ID entity Home Assistant, která se použije jako spouštěč vstupu alarmu",
        "entityLabel": "Entita",
        "entityNotFound": "V Home Assistant nenalezeno – přesto se uloží.",
        "eventType": "Typ události",
        "eventTypeHelp": "Typ události Home Assistant, která se vyvolá, když tento cíl obdrží oznámení",
        "eventTypesFilter": "Filtr typů událostí (volitelné – pokud nevyberete žádný, spouští všechny události)",
        "label": "Popisek",
        "linkExistingSensor": "Propojit s existujícím senzorem",
        "missingEventType": "chybí typ události",
        "notifyEntityHelp": "Vyberte nebo zadejte entitu notify v Home Assistant. Cíle Browser Push používají zpětná volání HTML5, pokud jsou dostupná.",
        "notifyService": "Služba notify",
        "notifyServiceHelp": "Použijte název služby notify v Home Assistant. Předpona notify. je volitelná.",
        "outputModes": {
          "notificationMirror": "Zrcadlit každé odpovídající oznámení",
          "routedTarget": "Směrovaný cíl"
        },
        "payloadPresets": {
          "compact": "Kompaktní",
          "custom_fields": "Vlastní pole",
          "custom_payload": "Vlastní obsah",
          "full_safe": "Úplná bezpečná",
          "standard": "Standardní"
        },
        "payloadProfiles": {
          "basicMessage": "Základní zpráva",
          "customData": "Vlastní data",
          "mobileApp": "Kompatibilita s mobilní aplikací",
          "titleMessage": "Název + zpráva"
        },
        "selectSensor": "Vybrat senzor",
        "sensorIdExtHelp": "U senzorů vázaných na entitu musí končit na _ext",
        "sensorIdPatternHelp": "Musí odpovídat [a-z0-9_]+; doporučuje se zakončení _ext",
        "staticEventData": "Statická data události (JSON)",
        "staticEventDataHelp": "Volitelný objekt sloučený do vyvolané události Home Assistant. Příklad: {\"route\":\"security\"}",
        "targetExists": "Tento cíl již existuje. Uložením se aktualizuje jeho název a stav zapnutí.",
        "targetSensor": "Cílový senzor"
      },
      "errors": {
        "eventTypeFormat": "Typ události smí obsahovat jen písmena, číslice a podtržítka",
        "alreadyRegistered": "Tento cíl je už zaregistrovaný",
        "bindingFailed": "Svázání senzoru se nezdařilo",
        "entityIdRequired": "ID entity je povinné",
        "eventTypeRequired": "Typ události je povinný",
        "lifecycleFailed": "Změna životního cyklu zařízení pro oznámení se nezdařila",
        "notifyEntityRequired": "Entita notify je povinná",
        "notifyServiceRequired": "Služba notify je povinná",
        "selectExistingSensor": "Vyberte existující senzor",
        "sensorIdExists": "ID senzoru již existuje",
        "sensorIdFormat": "ID senzoru musí odpovídat [a-z0-9_]+",
        "sensorIdRequired": "ID senzoru je povinné",
        "sensorNameRequired": "Název senzoru je povinný",
        "sensorNotFound": "Senzor nenalezen"
      }
    },
    "recipes": {
      "title": "Recepty",
      "alarmReactions": "Reakce alarmu",
      "inputAdapters": "Vstupní adaptéry",
      "vacationSchedules": "Plány pro dovolenou",
      "addAlarmAction": "Přidat akci alarmu",
      "editAlarmAction": "Upravit akci alarmu",
      "addSchedule": "Přidat plán",
      "editSchedule": "Upravit plán",
      "noAlarmActions": "Nejsou nastaveny žádné akce alarmu.",
      "noSchedules": "Nejsou nastaveny žádné plány.",
      "noActions": "Žádné akce",
      "test": "Vyzkoušet",
      "testing": "Zkouší se…",
      "fired": "Spuštěno!",
      "vacation": {
        "title": "Plány pro dovolenou",
        "haTime": "Čas HA",
        "schedulerStatus": "Plánovač",
        "schedulerActive": "aktivní",
        "schedulerDisabled": "vypnutý",
        "registeredSchedules": "registrovaných plánů",
        "invalidSchedulesWarning": "Neplatných plánů, které nejsou registrovány: {{count}}.",
        "invalidSchedulesWarning_one": "{{count}} neplatný plán není registrován.",
        "invalidSchedulesWarning_few": "{{count}} neplatné plány nejsou registrovány.",
        "addSchedule": "Přidat plán pro dovolenou",
        "editSchedule": "Upravit plán",
        "empty": {
          "title": "Zatím žádné plány pro dovolenou.",
          "description": "Vytvořte jednoduchý plán, který zapne světla nebo spínače, když jste pryč."
        },
        "name": "Název plánu",
        "enabled": "Zapnuto",
        "manualOn": "Ručně zapnuto",
        "manualOnHelp": "Ruční režim dovolené pro tento plán. Nevypíná provádění podle plánu.",
        "days": "Dny",
        "everyDay": "Každý den",
        "startTime": "Čas zahájení",
        "endTime": "Čas ukončení",
        "startAction": "Akce na začátku",
        "endActionHelp": "Akce na konci se provedou, jen když má plán výslovnou akci na konci.",
        "test": "Vyzkoušet",
        "nextRun": "Další",
        "nextRunNone": "Žádné další spuštění",
        "lastRun": "Poslední",
        "neverRun": "Nikdy nespuštěno",
        "lastResult": "Poslední výsledek",
        "errors": {
          "scheduleFailed": "Plán selhal."
        },
        "validation": {
          "nameRequired": "Název plánu je povinný",
          "daysRequired": "Vyberte alespoň jeden den",
          "invalidTime": "Zadejte platný čas",
          "actionRequired": "Vyberte cíl akce a službu"
        },
        "requireVacationMode": "Vyžadovat režim Dovolená",
        "requireVacationModeHelp": "Když je zapnuto, tento plán běží, jen když je alarm zastřežen v režimu dovolená.",
        "status": {
          "disabled": "Vypnuto",
          "invalid": "Neplatné",
          "no_action": "Žádná akce",
          "scheduled": "Naplánováno",
          "completed": "Dokončeno"
        },
        "scope": "Rozsah",
        "manualSimulation": {
          "label": "Ruční simulace dovolené",
          "description": "Okamžitě zapne tento plán pro ruční simulaci přítomnosti nebo testování. Naplánované časy začátku a konce stále fungují normálně.",
          "badge": "Ruční simulace",
          "help": "Spustí tento plán pro dovolenou, jako by byl právě aktivní. Užitečné pro simulaci přítomnosti nebo testování. Naplánované časy začátku a konce stále fungují normálně.",
          "on": "Ruční simulace zapnuta",
          "off": "Ruční simulace vypnuta"
        },
        "onlyVacationMode": {
          "label": "Spouštět jen v režimu Dovolená",
          "description": "Když je zapnuto, tento plán běží, jen když je alarm zastřežen v režimu dovolená. Vypněte, pokud chcete, aby se stejná rutina simulující přítomnost spouštěla i bez aktivního režimu Dovolená.",
          "badge": "Jen v režimu Dovolená"
        },
        "startActions": "Akce na začátku",
        "endActions": "Akce na konci",
        "actionsHelp": "Akce na začátku se provedou v čase zahájení. Akce na konci se provedou, jen když je nastaven čas ukončení.",
        "endActionsHelp": "Akce na konci se provedou v čase ukončení. Nechte prázdné, aby RUBISE odvodilo bezpečné opačné akce, pokud je to možné.",
        "enabledHelp": "Umožní tomuto plánu pro dovolenou běžet v naplánovaný čas.",
        "enabledBadge": "Zapnuto",
        "disabledBadge": "Vypnuto",
        "controls": "Ovládání",
        "scheduleControls": "Ovládání plánu",
        "scopeAndControl": "Rozsah a ovládání",
        "browserTime": "Čas prohlížeče",
        "timezoneMismatch": "Časová pásma se liší – časy plánu se vykládají podle času Home Assistant."
      },
      "manualOn": "Ručně ZAP",
      "fields": {
        "label": "Popisek",
        "triggerWhenAlarmStateIs": "Spustit, když je stav alarmu:",
        "offTime": "Čas vypnutí",
        "activeDays": "Aktivní dny",
        "onlyVacationMode": "Aktivní jen v režimu Dovolená",
        "manualOverrideActive": "Ruční vynucení aktivní",
        "manualOverrideHelp": "Vynutí okamžité provedení akcí zapnutí bez ohledu na stav alarmu. Užitečné pro testování.",
        "onTimeActions": "Akce v čase zapnutí (čas vypnutí automaticky obrátí turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Když se spustí Upozornění senzoru:"
      },
      "description": "Recepty provádějí jednoduché akce, když alarm změní stav nebo nastane naplánovaný čas. Mohou ovládat světla, spínače, scény, skripty nebo vyvolávat události pro kompatibilitu. Recepty nenahrazují automatizace Home Assistant; nabízejí běžné zkratky zaměřené na alarm.",
      "tabs": {
        "alarmReactions": "Reakce alarmu",
        "actionSchedules": "Plány akcí",
        "vacationSchedules": "Plány pro dovolenou",
        "alarmScheduler": "Plánovač alarmu",
        "smartArmTriggers": "Chytré spouštěče zastřežení",
        "tags": "Štítky"
      },
      "help": {
        "alarmReactions": "Provádějte akce, když alarm přejde do vybraného stavu, například spuštěn, zastřeženo (pryč) nebo odstřeženo, nebo když se spustí propojené pravidlo Upozornění senzoru.",
        "actionSchedules": "Provádějte akce v pevný čas. Plán můžete volitelně omezit na jeden režim alarmu.",
        "vacationSchedules": "Provádějte akce simulující přítomnost, když jste pryč nebo když je aktivní režim Dovolená.",
        "alarmScheduler": "Automaticky zastřežujte alarm v pevné časy. Plánované odstřežení je volitelné a mělo by se používat opatrně.",
        "smartArmTriggers": "Nechte vybrané senzory požádat o zastřežení běžným postupem alarmu. Chytré zastřežení může jen zastřežit; alarm nikdy neodstřeží."
      },
      "actions": {
        "title": "Akce",
        "add": "Přidat akci",
        "addReaction": "Přidat reakci",
        "deviceAction": "Akce zařízení",
        "deviceActionHelp": "Ovládejte známou entitu Home Assistant, kterou RUBISE zvládne přímo, například světlo, spínač, scénu, skript nebo pomocníka.",
        "customEvent": "Vlastní událost",
        "customEventHelp": "Vlastní událost vyvolá událost Home Assistant pro kompatibilitu s automatizacemi nebo integracemi, které RUBISE přímo neovládá.",
        "editorHelp": "Pokud je k dispozici, vyberte registrovaný cíl. ID entity zadávejte ručně jen tehdy, když cíl není v seznamu.",
        "eventType": "Typ události",
        "eventData": "Data události (JSON)",
        "eventDataHelp": "Použijte platný JSON. Pokud nejsou data potřeba, zadejte {}.",
        "customEvents": "Vlastní události",
        "noTargets": "Zatím žádné registrované cíle. Otevřete Zařízení a zaregistrujte cíl, nebo zadejte ID entity ručně.",
        "entityId": "ID entity",
        "state": "Stav",
        "entityNotFound": "Entita nebyla v Home Assistant nalezena",
        "selectAction": "Vyberte akci…",
        "service": "Služba, například turn_on",
        "types": {
          "device": "Akce zařízení",
          "homeAssistantService": "Služba Home Assistant",
          "sceneScript": "Scéna nebo skript",
          "customEvent": "Vlastní událost"
        },
        "helpers": {
          "device": "Ovládejte známou entitu Home Assistant, kterou RUBISE zvládne přímo, například světlo, spínač, scénu, skript nebo pomocníka.",
          "homeAssistantService": "Zavolejte službu Home Assistant, například light.turn_on, switch.turn_off nebo script.turn_on.",
          "sceneScript": "Aktivujte scénu nebo spusťte skript.",
          "customEvent": "Vyvolejte událost Home Assistant pro kompatibilitu s jinými automatizacemi nebo integracemi.",
          "eventData": "Data události musí být platný JSON. Pokud nejsou data potřeba, zadejte {}.",
          "serviceData": "Volitelná data služby Home Assistant ve formátu JSON. Pokud nejsou data potřeba, zadejte {}."
        },
        "editor": {
          "type": "Typ akce",
          "chooseRegisteredTarget": "Vyberte registrovaný cíl",
          "manualEntityHelp": "Použijte jen tehdy, když cíl není v seznamu.",
          "noTargets": "Nebyly nalezeny žádné registrované cíle. Zadejte ID entity Home Assistant ručně.",
          "serviceName": "Název služby",
          "serviceData": "Data služby (JSON)",
          "addSuccessAction": "Přidat akci po úspěchu",
          "addReactionAction": "Přidat akci reakce",
          "addScheduledAction": "Přidat naplánovanou akci",
          "addStartAction": "Přidat akci na začátku",
          "addEndAction": "Přidat akci na konci",
          "target": "Cíl",
          "manualEntityId": "Ruční ID entity",
          "remove": "Odebrat akci"
        },
        "validation": {
          "invalidJson": "Data události musí být platný JSON. Pokud nejsou data potřeba, zadejte {}."
        },
        "compatibilityAcknowledge": "Rozumím, že tato akce pro kompatibilitu může ovládat vybranou entitu Home Assistant.",
        "compatibilityWarning": "Pokročilá ruční volání služeb obcházejí editor registrovaných akcí. RUBISE přesto při provedení ověří jejich doménu, službu, entitu a data.",
        "devicesGroup": "Zařízení",
        "eventOptionPrefix": "[Událost] {{name}}"
      },
      "dialogs": {
        "addReaction": "Přidat reakci alarmu",
        "editReaction": "Upravit reakci alarmu",
        "reactionSubtitle": "Odešlete akci Home Assistant, když nastanou vybrané stavy alarmu nebo se spustí propojené Upozornění senzoru.",
        "triggerHelp": "Vyberte, které stavy alarmu tuto reakci spustí. Příklad: Spuštěn rozsvítí světla, když se alarm spustí.",
        "actionScheduleSubtitle": "Provádějte akce v pevný čas. Plán můžete volitelně omezit na jeden režim alarmu.",
        "vacationSubtitle": "Provádějte akce simulující přítomnost, když jste pryč nebo když je aktivní režim Dovolená.",
        "alarmScheduleSubtitle": "Požádejte o zastřežení alarmu nebo volitelně o odstřežení stávajícím postupem alarmu.",
        "overnightHelp": "Rozsahy přes půlnoc jsou podporovány. Například 22:00 až 06:00 začíná ve vybraný den a pokračuje do následujícího rána.",
        "sensorAlertTriggerHelp": "Vyberte pravidla Upozornění senzorů, která tuto reakci spustí, když se aktivují, i když upozornění nepřijme žádný telefon. Použijte stavy alarmu, pravidla Upozornění senzorů, nebo obojí.",
        "noSensorAlertRules": "Zatím žádná pravidla Upozornění senzorů. Přidejte je na kartě Upozornění senzorů."
      },
      "validation": {
        "nameRequired": "Název je povinný",
        "daysRequired": "Vyberte alespoň jeden den",
        "invalidTime": "Zadejte platný čas",
        "invalidJson": "Data události musí být platný JSON. Pokud nejsou data potřeba, zadejte {}.",
        "triggerRequired": "Vyberte alespoň jeden stav alarmu nebo pravidlo Upozornění senzoru"
      },
      "modeFilters": {
        "always": "Vždy",
        "disarmed": "Jen když je odstřeženo",
        "armedHome": "Jen když je zastřeženo (doma)",
        "armedAway": "Jen když je zastřeženo (pryč)",
        "armedNight": "Jen když je zastřeženo (noc)",
        "armedVacation": "Jen když je zastřeženo (dovolená)",
        "armedCustomBypass": "Jen když je zastřeženo (vlastní vyřazení)"
      },
      "actionSchedules": {
        "add": "Přidat plán akcí",
        "edit": "Upravit plán akcí",
        "modeFilter": "Omezení podle režimu alarmu",
        "empty": {
          "title": "Zatím žádné plány akcí.",
          "description": "Přidejte plán, který v pevný čas provede jednoduché akce Home Assistant."
        },
        "startActions": "Akce na začátku",
        "endActions": "Akce na konci",
        "regenerateEndActions": "Znovu vytvořit akce na konci",
        "regenerateConfirm": "Nahradit stávající akce na konci bezpečnými opaky odvozenými z akcí na začátku?",
        "endActionsHelp": "Akce na konci se provedou v čase konce v zobrazeném pořadí. Ukládají se nezávisle na fázi začátku."
      },
      "scheduler": {
        "add": "Přidat plán alarmu",
        "edit": "Upravit plán alarmu",
        "alarmAction": "Akce alarmu",
        "time": "Čas",
        "timezone": "Časové pásmo",
        "allowDisarm": "Povolit tomuto plánu odstřežit alarm",
        "allowDisarmHelp": "Plánované odstřežení může snížit zabezpečení. Zapněte je jen pro důvěryhodné rutiny.",
        "disarmWarning": "Plánované odstřežení může snížit zabezpečení. Používejte je jen pro důvěryhodné rutiny.",
        "disarmBadge": "Plánované odstřežení",
        "successActions": "Akce po úspěchu",
        "successActionsHelp": "Volitelné akce, které se provedou, až když naplánovaná akce alarmu uspěje.",
        "empty": {
          "title": "Zatím žádné plány alarmu.",
          "description": "Přidejte plán, který alarm automaticky zastřeží."
        },
        "actions": {
          "armHome": "Zastřežit doma",
          "armAway": "Zastřežit pryč",
          "armNight": "Zastřežit noc",
          "armVacation": "Zastřežit dovolenou",
          "armCustomBypass": "Zastřežit vlastní vyřazení",
          "disarm": "Odstřežit"
        },
        "pinPolicies": {
          "backend": "Použít nastavení alarmu",
          "always": "Vždy vyžadovat PIN",
          "never": "Bez PIN, jen pokud to backend povolí"
        },
        "validation": {
          "disarmRequiresConfirmation": "Před uložením plánu odstřežení zapněte potvrzení plánovaného odstřežení."
        },
        "approved": "Schváleno",
        "approvalRequired": "Vyžaduje schválení",
        "reviewApprove": "Zkontrolovat a schválit",
        "approvalConfirm": "Schválit přesně tento plán? Pozdější změny jeho akce, načasování, opakování nebo akcí po úspěchu schválení zruší. Čas se automaticky řídí Home Assistant.",
        "scopedApprovalHelp": "Uložením změn se zruší jakékoli předchozí schválení. Správce musí přesně tuto akci, načasování, opakování a definici akcí po úspěchu zkontrolovat a schválit, než půjde plán zapnout. Čas plánu se automaticky řídí Home Assistant."
      },
      "reactions": {
        "add": "Přidat reakci",
        "edit": "Upravit reakci",
        "sensorAlertBadge": "Upozornění senzoru: {{name}}",
        "ruleRemoved": "Pravidlo odebráno"
      },
      "schedules": {
        "addActionSchedule": "Přidat plán akcí",
        "addVacationSchedule": "Přidat plán pro dovolenou"
      },
      "smartArm": {
        "add": "Přidat spouštěč chytrého zastřežení",
        "enableFeature": "Zapnout chytré spouštěče zastřežení",
        "globalStatus": "Chytré zastřežení",
        "enabled": "Zapnuto",
        "disabled": "Vypnuto",
        "invalid": "Neplatné",
        "rulesConfigured": "nastavených pravidel",
        "conditions": "Podmínky",
        "cooldown": "prodleva {{seconds}} s",
        "oncePerWindow": "Jednou za okno plánu",
        "delay": "zpoždění před zastřežením",
        "lastResult": "Poslední výsledek",
        "lastOk": "Připraveno k zastřežení",
        "test": "Vyzkoušet",
        "testWouldRun": "Test by požádal o zastřežení",
        "testWouldNotRun": "Test by se nespustil",
        "sourceUnknown": "Neznámý zdroj",
        "safetyNote": "Chytré spouštěče zastřežení pouze žádají o zastřežení stávajícím postupem alarmu. Nemohou odstřežit, obejít pravidla PIN ani přímo změnit stav alarmu.",
        "armOnlyWarning": "Chytré zastřežení umí jen zastřežit. Pro odstřežení podle hodin použijte Plánovač alarmu a odstřežení tam ponechte jako volitelné.",
        "empty": {
          "title": "Zatím žádné spouštěče chytrého zastřežení.",
          "description": "Přidejte spouštěč, aby důvěryhodný senzor mohl při splnění správných podmínek požádat o zastřežení."
        },
        "pending": {
          "title": "Chytré zastřežení čeká",
          "runsAt": "proběhne v",
          "cancel": "Zrušit čekající zastřežení"
        },
        "dialog": {
          "add": "Přidat spouštěč chytrého zastřežení",
          "edit": "Upravit spouštěč chytrého zastřežení",
          "subtitle": "Vyberte senzor, spouštěč, akci zastřežení, plán a pojistky. Tato funkce pouze žádá o zastřežení."
        },
        "templates": {
          "title": "Úvodní šablony",
          "leave_house": {
            "title": "Odchod z domu",
            "description": "Použijte poslední východ, bránu nebo venkovní dveře k žádosti o Zastřežit pryč."
          },
          "bedtime": {
            "title": "Večerka",
            "description": "Použijte senzor na chodbě nebo v ložnici k žádosti o Zastřežit noc večer."
          },
          "manual_sensor": {
            "title": "Vlastní senzor",
            "description": "Začněte jednoduchou žádostí o zastřežení založenou na senzoru."
          },
          "area_protection": {
            "title": "Ochrana oblasti",
            "description": "Použijte senzor oblasti k žádosti o zastřežení zvoleného režimu po zpoždění."
          }
        },
        "sections": {
          "source": "Zdroj",
          "trigger": "Spouštěč",
          "action": "Žádost o zastřežení",
          "schedule": "Plán",
          "conditions": "Pojistky"
        },
        "fields": {
          "name": "Název spouštěče",
          "enabledHelp": "Vypnuté spouštěče chytrého zastřežení zůstávají uložené, ale o zastřežení nežádají.",
          "manualEntity": "Ruční ID entity Home Assistant",
          "durationSeconds": "Doba v sekundách",
          "windowSeconds": "Okno zavření v sekundách",
          "delaySeconds": "Zpoždění před zastřežením v sekundách",
          "pinPolicy": "Zásada PIN",
          "allowCancel": "Povolit zrušení během zpoždění",
          "allowCancelHelp": "Pokud se senzor během prodlevy vrátí zpět, čekající zastřežení se zruší. Pro spouštěče „Stane se aktivním“ a „Otevře se“ to neplatí, protože tlačítka a pohybové senzory se vracejí do klidu samy.",
          "from": "Od",
          "to": "Do",
          "timezone": "Časové pásmo",
          "blockTriggered": "Blokovat, když je alarm spuštěn",
          "blockTriggeredHelp": "Zabrání zahájení nové žádosti o zastřežení během aktivního alarmu.",
          "blockPending": "Blokovat, když alarm čeká",
          "blockPendingHelp": "Zabrání hromadění žádostí chytrého zastřežení na zpoždění vstupu nebo odchodu.",
          "blockSos": "Blokovat při SOS / nátlaku",
          "blockSosHelp": "Nouzové incidenty brání automatickým žádostem o zastřežení.",
          "cooldownSeconds": "Prodleva v sekundách",
          "disarmBlockSeconds": "Čekání po odstřežení (sekundy)",
          "disarmBlockHelp": "Tak krátce po odstřežení senzor nemůže zastřežit, takže návrat domů alarm znovu nezastřeží. Hodnota 0 to vypne.",
          "oncePerWindow": "Jednou za okno plánu",
          "oncePerWindowHelp": "Zabrání tomu, aby stejný spouštěč zastřežoval opakovaně během jednoho okna plánu."
        },
        "sources": {
          "choose": "Vyberte zdroj senzoru",
          "managed": "Spravované senzory",
          "rfBridge": "Senzory RF Bridge",
          "binarySensors": "Binární senzory Home Assistant",
          "sensor": "Spravovaný senzor",
          "rf_bridge_sensor": "Senzor RF Bridge",
          "ha_binary_sensor": "Binární senzor Home Assistant",
          "service": "Zdroj služby"
        },
        "sourceHelp": "Používejte důvěryhodné senzory, které představují záměrnou přítomnost nebo odchod. Zdroji chytrého zastřežení by neměly být senzory, které často kolísají nebo se spouštějí omylem.",
        "triggers": {
          "becomesActive": "Stane se aktivním",
          "becomesInactive": "Stane se neaktivním",
          "opens": "Otevře se",
          "closes": "Zavře se",
          "activeFor": "Aktivní po dobu",
          "inactiveFor": "Neaktivní po dobu",
          "opensThenCloses": "Otevře se a poté zavře"
        },
        "triggerHelp": "Vyberte přechod senzoru, který má požádat o zastřežení. Spouštěče s dobou před vyhodnocením podmínek čekají.",
        "pinPolicies": {
          "useAlarmSettings": "Použít nastavení alarmu",
          "neverRequirePin": "Bez PIN, jen pokud to backend povolí",
          "requireConfirmation": "Vyžadovat potvrzení"
        },
        "schedule": {
          "always": "Vždy aktivní",
          "scheduled": "Podle plánu",
          "disabled": "Vypnuto"
        },
        "scheduleHelp": {
          "always": "Tento spouštěč může žádat o zastřežení kdykoli.",
          "scheduled": "Tento spouštěč žádá o zastřežení jen ve vybraném časovém okně. Rozsahy přes půlnoc jsou podporovány.",
          "disabled": "Spouštěč je uložen, ale nebude žádat o zastřežení, dokud ho znovu nezapnete."
        },
        "validation": {
          "sourceRequired": "Vyberte zdrojový senzor nebo zadejte entitu binárního senzoru Home Assistant."
        },
        "blockReasons": {
          "none": "Žádný důvod k blokování",
          "disabled": "Vypnuto",
          "global_disabled": "Chytré zastřežení vypnuto",
          "validation_failed": "Ověření selhalo",
          "schedule_disabled": "Plán vypnut",
          "outside_schedule": "Mimo plán",
          "alarm_state_not_allowed": "Stav alarmu není povolen",
          "alarm_triggered": "Alarm je spuštěn",
          "alarm_pending": "Alarm čeká",
          "sos_active": "SOS / nátlak aktivní",
          "pending_exists": "Čeká jiná žádost chytrého zastřežení",
          "cooldown_active": "Prodleva běží",
          "already_ran_this_window": "V tomto okně plánu již proběhlo",
          "clear_zone_active": "Je aktivní zóna, která musí být v klidu",
          "clear_sensor_active": "Je aktivní senzor, který musí být v klidu",
          "required_entity_inactive": "Požadovaná entita je neaktivní",
          "required_entity_active": "Entita, která musí být neaktivní, je aktivní",
          "no_motion_window": "Podmínka žádného pohybu není splněna",
          "presence_home": "Podmínka přítomnosti říká, že je někdo doma",
          "presence_away": "Podmínka přítomnosti říká, že jsou všichni pryč",
          "requires_confirmation": "Vyžadováno potvrzení",
          "pending_expired": "Prodleva skončila, když byl Home Assistant vypnutý",
          "confirmation_not_sent": "Žádný telefon nebylo možné požádat o potvrzení",
          "dependency_suspended": "Pozastaveno: používaný senzor byl zakázán nebo odebrán",
          "no_matching_rule": "Žádné odpovídající pravidlo",
          "source_inactive": "Zdroj je neaktivní",
          "rule_not_found": "Pravidlo nenalezeno",
          "disarm_not_supported": "Chytré zastřežení neumí odstřežit",
          "invalid_alarm_action": "Neplatná akce zastřežení",
          "source_required": "Vyžadován zdroj",
          "invalid_schedule": "Neplatný plán",
          "days_required": "Vyberte alespoň jeden den",
          "allowed": "Povoleno",
          "feature_disabled": "Chytré zastřežení vypnuto",
          "rule_disabled": "Pravidlo vypnuto",
          "schedule_inactive": "Mimo plán",
          "pending_rule_exists": "Čeká jiná žádost chytrého zastřežení",
          "already_fired_this_window": "V tomto okně plánu již proběhlo",
          "zone_not_clear": "Je aktivní zóna, která musí být v klidu",
          "sensor_not_clear": "Je aktivní senzor, který musí být v klidu",
          "entity_condition_failed": "Podmínka entity není splněna",
          "motion_recently_detected": "Podmínka nedávného pohybu není splněna",
          "manual_disarm_block": "Zablokováno po ručním odstřežení",
          "unknown_source": "Neznámý zdroj",
          "trigger_not_matched": "Podmínka spouštěče nesouhlasí",
          "waiting_for_close": "Čeká se na událost zavření",
          "location_profile_disabled": "Profil odchodu telefonu je vypnutý",
          "location_safety_ack_required": "Vyžadováno potvrzení bezpečnostního upozornění",
          "location_entity_required": "Vyžadována entita přítomnosti",
          "location_invalid_entity": "Neplatná entita přítomnosti",
          "location_state_unsafe": "Stav přítomnosti je neznámý nebo nedostupný",
          "location_not_home_before_departure": "Entita nebyla před odchodem doma",
          "location_not_away": "Entita není pryč z domova",
          "location_not_everyone_away": "Ne všichni vybraní jsou pryč",
          "location_stale": "Aktualizace přítomnosti je příliš stará",
          "location_condition_failed": "Je aktivní podmínka zákazu zastřežení",
          "location_episode_active": "Epizoda odchodu již čeká",
          "location_episode_completed": "Tato epizoda odchodu již proběhla",
          "location_alarm_not_disarmed": "Alarm není odstřežen",
          "household_home": "Někdo je doma",
          "household_unavailable": "Přítomnost domácnosti je nedostupná",
          "household_unknown": "Poloha člena domácnosti je neznámá",
          "user_absent": "Osoba je označena jako nepřítomná"
        }
      },
      "locationAware": {
        "title": "Zastřežení při odchodu telefonu",
        "description": "Volitelně zastřežte alarm, když vybrané entity přítomnosti Home Assistant opustí Domov. Používá se pouze zóna Domov v Home Assistant.",
        "globalEnabled": "Zapnout zastřežení při odchodu telefonu",
        "add": "Přidat profil zastřežení telefonem",
        "minutes": "min odkladu",
        "episode": "Epizoda",
        "resetEpisode": "Resetovat epizodu",
        "testWouldArm": "Test by požádal o zastřežení",
        "testWouldNotArm": "Test by nezastřežil",
        "testArmAccepted": "Zkušební zastřežení přijato",
        "testArmFailed": "Zkušební zastřežení selhalo",
        "safetyNote": "Zastřežení při odchodu telefonu je volitelné a opatrné. Nikdy neodstřeží, polohy GPS ukládá, jen když je to zapnuté, a před žádostí o zastřežení ověří, že je alarm stále odstřežen.",
        "armOnlyWarning": "Tato funkce umí jen zastřežit. Alarm nikdy neodstřeží a nikdy neobchází běžný postup alarmu.",
        "policyHelp": "„Konkrétní osoba“ sleduje jednu vybranou osobu. „Kdokoli z vybraných“ sleduje první vybranou entitu, která opustí Domov. „Všichni vybraní“ čeká, až budou pryč všechny vybrané entity.",
        "noPresenceEntities": "Nebyly nalezeny žádné entity person ani device_tracker. Nejprve vytvořte v Home Assistant osobu nebo sledování zařízení.",
        "safetyAckText": "Před zapnutím to pečlivě zvažte. Neznámé nebo nedostupné stavy polohy vedou k bezpečnému selhání a telefony, které jsou po restartu už pryč, nezastřeží, dokud se nevrátí Domů a znovu neodejdou.",
        "empty": {
          "title": "Zatím žádné profily odchodu telefonu.",
          "description": "Přidejte profil, který požádá o zastřežení po odchodu vybraného telefonu nebo osoby z Domova."
        },
        "dialog": {
          "add": "Přidat zastřežení při odchodu telefonu",
          "edit": "Upravit zastřežení při odchodu telefonu",
          "subtitle": "Použijte entity person nebo device_tracker z Home Assistant k žádosti o zastřežení po odchodu. RUBISE hodnoty polohy neukládá."
        },
        "sections": {
          "departure": "Spouštěč odchodu",
          "armRequest": "Žádost o zastřežení",
          "conditions": "Nezastřežovat, když",
          "notificationRouting": "Směrování oznámení"
        },
        "fields": {
          "name": "Název profilu",
          "enabledHelp": "Vypnuté profily zůstávají uložené, ale o zastřežení nežádají.",
          "triggerPolicy": "Zásada spouštění",
          "entities": "Entity přítomnosti",
          "primaryEntity": "Konkrétní osoba",
          "graceMinutes": "Minuty odkladu",
          "recentUpdateHours": "Hodiny okna nedávné aktualizace",
          "requireRecentUpdate": "Vyžadovat nedávnou aktualizaci přítomnosti",
          "requireRecentUpdateHelp": "Zablokuje zastřežení, pokud se vybrané entity přítomnosti v poslední době neaktualizovaly.",
          "requireConfirmedLocation": "Před zastřežením počkat na potvrzenou polohu",
          "requireConfirmedLocationHelp": "Když je vypnuto, RUBISE zastřeží po skončení odpočtu, i když tento telefon nemůže poslat novou polohu. Zpráva o příchodu domů zastřežení stále zruší.",
          "manualDisarmSuppression": "Potlačit po ručním odstřežení",
          "manualDisarmSuppressionHelp": "Poté, co tento profil zastřeží, nezastřeží znovu, dokud se entita odchodu nevrátí Domů a znovu neodejde.",
          "safetyAcknowledged": "Rozumím, že to může zastřežit alarm, když vybrané telefony opustí Domov.",
          "graceRadiusEnabled": "Zobrazit diagnostickou rezervu na mapě",
          "graceRadiusDistance": "Zobrazovaná rezerva na mapě",
          "graceRadiusUnit": "Jednotka",
          "graceRadiusHelp": "Jen vizuální pomůcka. O Doma nebo Pryč stále rozhoduje stav v Home Assistant; tato rezerva nikdy nepovoluje zastřežení.",
          "behavior": "Po odkladu odchodu",
          "targetArmMode": "Cílový režim zastřežení",
          "quickArmDevice": "Zařízení pro oznámení rychlého zastřežení",
          "chooseNotificationDevice": "Vyberte zařízení pro oznámení",
          "quickArmDeviceHelp": "Výzva k odchodu se odešle jen na toto nastavené zařízení pro oznámení.",
          "quickArmAuthentication": "Ověření rychlého zastřežení",
          "assignedUser": "Přiřazený uživatel RUBISE",
          "chooseUser": "Vyberte uživatele",
          "assignedUserHelp": "Vyžadováno pro rychlé zastřežení bez PIN, aby se oprávnění daly ověřit bez dohadů.",
          "blockedResultRoute": "Oznámit, když je žádost o zastřežení zablokována",
          "primaryNotificationTarget": "Hlavní cíl oznámení",
          "notificationGroups": "Skupiny oznámení"
        },
        "policies": {
          "specificPerson": "Odejde konkrétní osoba",
          "anySelected": "Odejde kterákoli vybraná osoba",
          "everyoneSelected": "Všichni vybraní jsou pryč"
        },
        "conditions": {
          "help": "Tyto volitelné pojistky jsou oddělené od spouštěče odchodu. Pokud nelze podmínku vyhodnotit, profil nezastřeží.",
          "add": "Přidat podmínku",
          "entity": "ID entity",
          "operator": "Operátor",
          "value": "Hodnota",
          "operators": {
            "stateEquals": "Stav se rovná",
            "stateNotEquals": "Stav se nerovná",
            "stateIn": "Stav je jeden z",
            "numericAbove": "Číselný stav je vyšší než",
            "numericBelow": "Číselný stav je nižší než",
            "isUnknown": "Je neznámý",
            "isUnavailable": "Je nedostupný"
          }
        },
        "validation": {
          "entityRequired": "Vyberte alespoň jednu osobu nebo sledovací zařízení.",
          "primaryRequired": "Vyberte konkrétní osobu, která se má sledovat.",
          "safetyAckRequired": "Před zapnutím tohoto profilu potvrďte bezpečnostní upozornění.",
          "quickArmDeviceRequired": "Vyberte zařízení pro oznámení, které má dostat výzvu k rychlému zastřežení.",
          "quickArmUserRequired": "Vyberte uživatele RUBISE pro rychlé zastřežení bez PIN.",
          "quickArmNoPinAckRequired": "Před uložením potvrďte upozornění k rychlému zastřežení bez PIN.",
          "notificationTargetRequired": "Pro tento profil odchodu vyberte alespoň jedno zařízení pro oznámení nebo skupinu."
        },
        "setupAndTest": "Nastavit a vyzkoušet",
        "setupPrimary": "Nastavit zastřežení při odchodu telefonu",
        "onboardingAction": "Přidat profil",
        "viewSetupSteps": "Zobrazit kroky nastavení",
        "status": {
          "noProfiles": "Vypnuto – žádné profily",
          "paused": "Pozastaveno",
          "monitoring": "Sleduje se profilů: {count}"
        },
        "master": {
          "title": "Automatizace odchodu telefonu",
          "description": "Když je vypnuta, všechny profily odchodu telefonu jsou pozastaveny. Ruční ovládání alarmu a uložená nastavení profilů zůstávají beze změny."
        },
        "readiness": {
          "ready": "Připraveno",
          "paused": "Pozastaveno",
          "needs_home_zone": "Vyžaduje pozornost",
          "needs_presence_entity": "Vyžaduje pozornost",
          "entity_unavailable": "Vyžaduje pozornost",
          "presence_stale": "Vyžaduje pozornost",
          "coordinates_unavailable": "Značka na mapě není k dispozici",
          "invalid_profile": "Vyžaduje pozornost",
          "condition_error": "Zablokováno",
          "blocked": "Zablokováno",
          "waiting_for_departure": "Čeká na odchod",
          "grace_active": "Odklad",
          "already_armed": "Přeskočeno",
          "suppressed": "Potlačeno",
          "needs_notification_target": "Vyžaduje cíl oznámení"
        },
        "readinessDescriptions": {
          "ready": "Profil má informace potřebné pro bezpečnou epizodu odchodu.",
          "feature_disabled": "Automatizace odchodu telefonu nebo chytré zastřežení je pozastaveno.",
          "location_profile_disabled": "Tento profil je uložen, ale vypnut.",
          "needs_home_zone": "Poloha nebo poloměr zóny Domov v Home Assistant není k dispozici.",
          "needs_presence_entity": "Vyberte platnou entitu person nebo device_tracker.",
          "entity_unavailable": "Vybraná entita přítomnosti je neznámá nebo nedostupná.",
          "presence_stale": "Vybraný telefon nebo osoba neposkytly nedávnou aktualizaci.",
          "coordinates_unavailable": "Tento tracker sdílí jen stav zóny. Zastřežení při odchodu může stále fungovat, ale značku nelze zobrazit.",
          "invalid_profile": "Profil má chybějící nebo neplatná nastavení.",
          "condition_error": "Podmínku zákazu zastřežení se nepodařilo vyhodnotit.",
          "location_condition_failed": "Je aktivní podmínka zákazu zastřežení.",
          "already_armed": "Alarm není odstřežen, proto nebude podána žádná automatická žádost o zastřežení.",
          "waiting_for_departure": "Profil čeká na skutečný přechod z Doma na Pryč.",
          "already_away_no_episode": "Vybraná entita je již pryč. Vraťte se Domů a poté znovu odejděte, aby začala nová epizoda odchodu.",
          "grace_active": "Byl zjištěn odchod a běží odklad.",
          "suppressed": "Ochrana po ručním odstřežení potlačuje další automatickou žádost o zastřežení pro tento odchod.",
          "allowed": "Aktuální kontroly prošly.",
          "location_not_away": "Vybraná entita není pryč z Domova.",
          "location_not_everyone_away": "Ještě nejsou pryč všichni vybraní.",
          "location_stale": "Údaje o přítomnosti jsou příliš staré.",
          "location_alarm_not_disarmed": "Alarm není odstřežen.",
          "paused_alarm_not_disarmed": "Obnovení polohy je pozastaveno, protože alarm není odstřežen. Kontroly se obnoví po odstřežení alarmu.",
          "location_grace_radius_unavailable": "Náhled rezervy na mapě potřebuje souřadnice naživo vybraného trackeru.",
          "location_within_grace_radius": "Vybraný tracker je vizuálně uvnitř zóny Domov včetně diagnostické rezervy na mapě.",
          "quick_arm_device_required": "Vyberte zařízení pro oznámení, které má dostat výzvu k rychlému zastřežení.",
          "quick_arm_user_required": "Vyberte uživatele RUBISE, kterého tento profil rychlého zastřežení bez PIN opravňuje.",
          "quick_arm_no_pin_ack_required": "Před zapnutím tohoto profilu potvrďte upozornění k rychlému zastřežení bez PIN.",
          "quick_arm_prompt_failed": "RUBISE nemohlo odeslat výzvu k rychlému zastřežení.",
          "monitor_only": "Tento profil zaznamená výsledek odchodu, ale nezastřeží ani neodešle výzvu k akci.",
          "stale_departure_episode": "Tato akce rychlého zastřežení již neodpovídá aktuální epizodě odchodu.",
          "notification_target_required": "Před zapnutím tohoto profilu vyberte alespoň jedno zařízení pro oznámení nebo skupinu.",
          "notification_target_unavailable": "Nastavený cíl oznámení o odchodu nemá žádná zapnutá zařízení.",
          "diagnostic_map_margin_only": "Zobrazená rezerva je jen vizuální. Rozhodující zůstává stav Doma/Pryč v Home Assistant.",
          "stale_home_verification_disabled": "Ověření zastaralého stavu Doma je pro tento profil vypnuto.",
          "fresh_home": "Vybraný telefon nebo osoba je Doma a jeho aktualizace je stále čerstvá.",
          "stale_home": "Vybraný telefon nebo osoba je stále Doma, ale dlouho se neaktualizoval.",
          "no_companion_refresh_target": "Pro tento profil není nastaveno žádné kompatibilní zařízení Companion App pro oznámení.",
          "multiple_companion_refresh_targets": "Bylo nalezeno více než jedno kompatibilní zařízení Companion App. Vyberte jeden cíl oznámení.",
          "stale_home_no_refresh_target": "Aktualizace stavu Doma je zastaralá, ale RUBISE nemá žádné kompatibilní zařízení Companion App, které by mohlo požádat o novou aktualizaci.",
          "location_refresh_pending": "Žádost o obnovení polohy již čeká na odpověď.",
          "location_refresh_cooldown": "Žádost o obnovení polohy již nedávno byla odeslána. RUBISE čeká, než se zeptá znovu.",
          "location_refresh_no_timely_response": "Home Assistant příkaz k obnovení přijal, ale v časovém okně pro včasnou odpověď nebyla zaznamenána žádná aktualizace trackeru.",
          "location_refresh_command_received_no_tracker_yet": "Telefon příkaz k obnovení zřejmě obdržel, ale Home Assistant zatím nedostal novou aktualizaci trackeru.",
          "location_refresh_phone_ack_no_tracker_update": "Telefon příkaz k obnovení zřejmě obdržel, ale Home Assistant nedostal novou aktualizaci trackeru, než vypršelo okno pro pozdní odpověď.",
          "location_refresh_no_phone_ack": "RUBISE nemohlo potvrdit, že telefon příkaz k obnovení polohy obdržel, a nebyla zaznamenána žádná nová aktualizace trackeru.",
          "location_refresh_no_response": "Před vypršením okna pro pozdní odpověď nebyla zaznamenána žádná nová aktualizace polohy v Home Assistant.",
          "location_refresh_no_response_final": "Před vypršením okna pro pozdní odpověď nebyla zaznamenána žádná aktualizace trackeru.",
          "location_refresh_request_failed": "Home Assistant žádost Companion o obnovení polohy odmítl.",
          "tracker_updated_after_refresh": "Home Assistant tento tracker po žádosti o obnovení aktualizoval.",
          "tracker_updated_still_home": "Tracker se po žádosti o obnovení aktualizoval a je stále Doma.",
          "tracker_updated_away": "Tracker se po žádosti o obnovení aktualizoval a je Pryč. Pro zastřežení stále platí, že musí nastat běžná změna stavu z Doma na Pryč.",
          "tracker_updated_unavailable": "Tracker se po žádosti o obnovení aktualizoval, ale je neznámý nebo nedostupný.",
          "home_update_not_stale": "Vybraná aktualizace stavu Doma není dost stará na to, aby se žádalo o ověření zastaralého stavu Doma.",
          "not_home": "Vybraný telefon nebo osoba teď není Doma.",
          "companion_location_refresh_unavailable": "Adaptér Companion pro obnovení polohy není k dispozici.",
          "last_update_trigger_push_notification": "Companion App ohlásila spouštěč aktualizace polohy push oznámením.",
          "last_update_trigger_observed": "Senzor posledního spouštěče aktualizace v Companion App se po žádosti o obnovení změnil.",
          "user_absent": "Pozastaveno, dokud je tato osoba označena jako nepřítomná. Po skončení nepřítomnosti se samo obnoví."
        },
        "map": {
          "title": "Náhled zóny Domov",
          "currentHomeZone": "Aktuální zóna Domov",
          "radius": "Poloměr: {radius} m",
          "homeZoneNeedsAttention": "Zóna Domov vyžaduje pozornost. RUBISE nemůže bezpečně používat zastřežení při odchodu telefonu, dokud Home Assistant nemá platnou polohu a poloměr zóny Domov.",
          "liveLocationNote": "Polohy naživo se zobrazují jen v tomto náhledu nastavení a RUBISE je neukládá.",
          "coordinatesUnavailable": "Souřadnice nejsou k dispozici. Tento tracker teď poskytuje jen stav zóny.",
          "coordinatesUnavailableShort": "Značka na mapě není k dispozici: tento tracker poskytuje jen stav zóny.",
          "lastUpdated": "Naposledy aktualizováno",
          "updatedSeconds": "Aktualizováno před {seconds} s",
          "accuracy": "Přesnost ± {meters} m",
          "diagnosticOnly": "Mapa je pouze diagnostická; pro automatizaci zůstává rozhodující stav entity v Home Assistant.",
          "markerAvailable": "Náhled mapy je k dispozici",
          "noSelectedTrackers": "Zatím nejsou vybrány žádné trackery."
        },
        "test": {
          "safeReadiness": "Spustit bezpečný test připravenosti",
          "simulateDeparture": "Simulovat odchod",
          "noAlarmActionPerformed": "Nebyla provedena žádná akce alarmu.",
          "wouldRequest": "Test by požádal o zastřežení",
          "wouldNotRequest": "Test by nezastřežil",
          "simulationComplete": "Simulace dokončena",
          "simulationWouldArm": "RUBISE by požádalo o: {action}"
        },
        "setup": {
          "title": "Nastavení zastřežení při odchodu telefonu",
          "subtitle": "RUBISE používá zónu Domov a entity přítomnosti z Home Assistant. Nepoužívá externího poskytovatele map a nikdy automaticky neodstřeží.",
          "homeBoundary": "1. Hranice vašeho domova",
          "homeBoundaryIntro": "RUBISE nevytváří vlastní hranici na mapě. Používá střed a poloměr zóny Domov z Home Assistant a sleduje, zda nastavená osoba nebo telefon přejde z Doma na Pryč.",
          "openZoneSettings": "Otevřít nastavení zón Home Assistant",
          "zoneSteps": {
            "openSettings": "Otevřete Nastavení Home Assistant.",
            "openZones": "Otevřete Oblasti, štítky a zóny.",
            "selectHome": "Vyberte zónu Domov.",
            "adjust": "V případě potřeby upravte polohu na mapě, souřadnice GPS nebo poloměr.",
            "save": "Uložte, vraťte se do RUBISE a obnovte tento kontrolní seznam."
          },
          "phoneTracking": "2. Nastavení sledování polohy telefonu",
          "phoneTrackingIntro": "Pro spolehlivé zjištění odchodu musí Home Assistant přijímat z telefonu aktualizace polohy na pozadí.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Nainstalujte aplikaci Home Assistant Companion a přihlaste se.",
          "iphoneAlways": "V Nastavení iOS povolte přístup k poloze: Vždy.",
          "iphonePrecise": "Ponechte zapnutou přesnou polohu.",
          "androidTitle": "Android",
          "androidInstall": "Nainstalujte aplikaci Home Assistant Companion a přihlaste se.",
          "androidAlways": "Povolte polohu po celou dobu a ponechte zapnuté služby určování polohy.",
          "androidBackground": "V aplikaci Companion zapněte polohu na pozadí a sledování podle zón.",
          "confirmTracker": "Ověřte, že se telefon objevuje v Home Assistant.",
          "mapPrivacy": "Zastřežení při odchodu může používat stav zóny Doma/Pryč. Přesné souřadnice jsou potřeba jen pro značku na mapě při nastavení naživo.",
          "personSetup": "3. Vytvoření nebo kontrola osoby v Home Assistant",
          "personIntro": "Osoba v Home Assistant se doporučuje, když má jeden člen domácnosti více trackerů. Pro přímé chování podle telefonu můžete vybrat i konkrétní device_tracker.",
          "openPeopleSettings": "Otevřít nastavení Osob v Home Assistant",
          "personCaution": "Pozor: pokud osoba zahrnuje stacionární tracker, například Wi-Fi nebo přítomnost na routeru, může Home Assistant tuto osobu držet na Doma déle než GPS tracker telefonu.",
          "createProfile": "4. Vyberte, kdy má RUBISE žádat o zastřežení",
          "createProfileIntro": "Vyberte styl spouštěče, který odpovídá rutině vaší domácnosti.",
          "specificExample": "Vybraná osoba opustí Domov, odklad skončí a RUBISE požádá o Zastřežit pryč. Ostatní členové domácnosti to neblokují, pokud nejsou přidáni jako podmínky zákazu zastřežení.",
          "anyExample": "Profil může spustit první vybraná osoba nebo telefon, který opustí Domov.",
          "everyoneExample": "RUBISE počká, až budou všichni vybraní pryč, a teprve pak zahájí odklad.",
          "anyWarning": "Zastřežit může kterákoli vybraná osoba, i když je ještě někdo doma. Používejte opatrně.",
          "safetyBehavior": "5. Co se stane po odchodu telefonu",
          "lifecycle": "Telefon je Doma -> telefon opustí zónu Domov v Home Assistant -> začne odklad -> RUBISE zkontroluje bezpečnostní podmínky -> RUBISE jednou požádá o běžné zastřežení.",
          "graceExplanation": "Odklad: před zastřežením počká, aby krátká cesta mimo zónu nebo rychlý návrat Domů alarm nezastřežily. Volitelné ověření zastaralého stavu Doma může požádat kompatibilní telefon s Companion App o jednu novou aktualizaci, ale zastřežení může spustit jen skutečná změna stavu z Doma na Pryč.",
          "alreadyArmedProtection": "Ochrana proti již zastřeženému stavu: RUBISE žádá o automatické zastřežení, jen když je alarm odstřežen.",
          "manualDisarmProtection": "Ochrana po ručním odstřežení: po automatickém zastřežení při odchodu ruční odstřežení brání dalšímu pokusu, dokud se osoba nevrátí Domů a znovu neodejde.",
          "safeTest": "6. Otestujte, než zapnete skutečné zastřežení",
          "realWorldTest": "Řízený test v reálném provozu",
          "realSteps": {
            "enableAfterSafe": "Funkci zapněte až po úspěšných bezpečných testech.",
            "shortGrace": "Nastavte krátký dočasný odklad, například 1 minutu.",
            "disarmed": "Ujistěte se, že je alarm odstřežen a že jej můžete běžně odstřežit.",
            "leave": "Opusťte zónu Domov s vybraným telefonem.",
            "confirm": "Počkejte mimo zónu Domov, až odklad skončí, a ověřte, že RUBISE požádá o vybraný režim zastřežení.",
            "disarm": "Vraťte se nebo alarm odstřežte oprávněným ručním přístupovým údajem.",
            "noSecondArm": "Ověřte, že se neodešle druhá automatická žádost o zastřežení, dokud je telefon stále pryč."
          },
          "realCaution": "Neprovádějte skutečný test odchodu, pokud by někoho mohlo zastřežení alarmu překvapit.",
          "troubleshooting": "7. Časté problémy",
          "reliabilityRefresh": "Volitelné ověření zastaralého stavu Doma může požádat kompatibilní telefon s Companion App o jednu novou aktualizaci, když se zdá, že uvízl na Doma. Odpověď na obnovení sama alarm nikdy nezastřeží.",
          "androidPrecise": "Ponechte zapnutou přesnou polohu.",
          "androidSingleAccurate": "Zapněte senzor Single Accurate Location a nenastavujte příliš přísný požadavek na přesnost.",
          "androidNotifications": "Povolte oznámení, aby tichý příkaz k obnovení polohy mohl dorazit do aplikace.",
          "androidBattery": "Vypněte optimalizaci baterie pro aplikaci Home Assistant nebo ji nastavte na bez omezení.",
          "androidBackgroundData": "Povolte mobilní data na pozadí pro aplikaci Home Assistant.",
          "androidChecklist": "Kontrolní seznam pro Android",
          "iosChecklist": "Kontrolní seznam pro iPhone / iPad",
          "iosBackgroundRefresh": "Ponechte zapnuté obnovování aplikací na pozadí, kde je k dispozici.",
          "iosNotifications": "Povolte oznámení z aplikace Home Assistant.",
          "remoteAccess": "Ověřte, že vzdálený přístup k Home Assistant funguje mimo Wi-Fi.",
          "remoteAccessWarning": "Pokud aktualizace fungují na Wi-Fi, ale mimo Wi-Fi ne, zkontrolujte externí URL v aplikaci Companion, Home Assistant Cloud nebo vzdálený přístup, oprávnění k mobilním datům a připojení TLS/SSL.",
          "refreshTroubleshooting": "Proč obnovení nemusí fungovat",
          "refreshTroubleshootingIntro": "RUBISE může požádat Companion App o aktualizaci polohy. Telefon, operační systém, síť a oprávnění aplikace ji přesto mohou odmítnout, zpozdit nebo přeskočit. RUBISE jedná až poté, co Home Assistant obdrží nový stav trackeru.",
          "refreshTarget": "Cíl příkazu k obnovení",
          "refreshTargetUnavailable": "Pro tento profil teď není určen žádný kompatibilní cíl notify Companion App.",
          "refreshWatchedEntities": "Sledovaná odpověď trackeru",
          "refreshWatchedUnavailable": "Zatím nebyl určen žádný tracker schopný obnovení.",
          "directServiceIntro": "Chcete-li ověřit, zda Home Assistant Companion odpovídá sám, spusťte toto z Nástrojů pro vývojáře Home Assistant -> Akce:",
          "directServiceAfter": "Po spuštění zkontrolujte, zda se aktualizuje device tracker, zda se spouštěč poslední aktualizace Companion změní na Push Notification a zda telefon dosáhne na Home Assistant mimo Wi-Fi.",
          "directServiceNeedsProfile": "Vytvořte nebo vyberte profil, aby se vygenerovalo přesné volání služby Home Assistant pro jeho mobilní cíl."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon nikdy neopustí Domov",
            "body": "Zkontrolujte oprávnění k poloze na pozadí, sledování polohy v aplikaci Companion, sledování podle zón v Androidu, přístup k poloze Vždy a přesnou polohu v iPhonu, vybranou entitu a zda Home Assistant dostává aktualizace, když je telefon pryč."
          },
          "markerMissing": {
            "title": "Značka telefonu se na mapě neobjevuje",
            "body": "Tracker může posílat jen názvy zón místo přesných souřadnic. Zastřežení při odchodu může stále používat stav Doma/Pryč."
          },
          "personStaysHome": {
            "title": "Osoba zůstává Doma, i když telefon odešel",
            "body": "Osoba může používat stacionární tracker, například Wi-Fi, Bluetooth nebo přítomnost na routeru. Pro chování podle konkrétního telefonu vyberte přímo device_tracker telefonu."
          },
          "needsAttention": {
            "title": "Profil ukazuje Vyžaduje pozornost",
            "body": "Otevřete podrobnosti stavu profilu. RUBISE by mělo ukázat přesný problém, například chybějící entitu, nedostupnou entitu, zastaralou aktualizaci, chybějící zónu Domov, neplatnou podmínku nebo stav alarmu, který nevyhovuje."
          },
          "didNotArm": {
            "title": "Nezastřežilo",
            "body": "Ověřte, že po spuštění RUBISE nastal skutečný přechod z Doma na Pryč, odklad skončil, alarm byl odstřežen, neodpovídala žádná podmínka zákazu zastřežení, data o poloze byla čerstvá a vybraný režim prošel běžnými kontrolami zastřežení."
          }
        },
        "liveMap": {
          "action": "Test polohy naživo",
          "actionShort": "Test naživo",
          "openForProfile": "Otevřít test polohy naživo pro tento profil",
          "title": "Test zóny Domov naživo",
          "description": "Ověřte zónu Domov v Home Assistant a polohy zařízení naživo, které používá zastřežení při odchodu telefonu.",
          "safetyNote": "Toto je pouze diagnostický pohled naživo. Nikdy nemění stav alarmu a RUBISE neukládá historii poloh.",
          "trackedOnly": "Jen sledovaná zařízení",
          "allLocationDevices": "Všechna zařízení HA s polohou",
          "deviceScope": "Rozsah zařízení s polohou",
          "homeZone": "Zóna Domov",
          "devices": "Zařízení a stav sledování",
          "available": "Dostupné",
          "unavailable": "Nedostupné",
          "needsAttention": "Vyžaduje pozornost",
          "radius": "Poloměr",
          "sourceHomeAssistant": "Zdroj: Home Assistant",
          "centerConfigured": "Střed nastaven",
          "coordinatesHidden": "Souřadnice jsou v diagnostice RUBISE skryté.",
          "homeZoneNeedsAttention": "Home Assistant neposkytl použitelnou polohu a poloměr zóny Domov.",
          "liveDiagnosticOnly": "Pouze diagnostika naživo",
          "diagnosticOnly": "Pouze vizuální diagnostika. Pro zastřežení při odchodu zůstává rozhodující stav entity v Home Assistant.",
          "coordinatesAvailable": "Souřadnice jsou k dispozici",
          "coordinatesUnavailable": "Souřadnice nejsou k dispozici",
          "mapPreviewLimited": "Náhled mapy je omezený",
          "nativeRendererUnavailable": "Nativní vykreslování mapy není k dispozici",
          "fallbackDiagram": "Schéma polohy zóny Domov",
          "retryRenderer": "Zkusit vykreslení mapy znovu",
          "copySafeDiagnostics": "Kopírovat bezpečnou diagnostiku",
          "copied": "Zkopírováno",
          "refreshState": "Obnovit stav naživo",
          "profileSelector": "Testovaný profil",
          "allProfiles": "Všechny profily",
          "trackedByRubise": "Sleduje RUBISE",
          "trackedByProfile": "Sleduje profil {profile}",
          "diagnosticsOnly": "Pouze diagnostika",
          "lastUpdated": "Naposledy aktualizováno",
          "updatedSeconds": "Aktualizováno před {seconds} s",
          "updatedMinutes": "Aktualizováno před {minutes} min",
          "updatedHours": "Aktualizováno před {hours} h",
          "updatedDays": "Aktualizováno před {days} dny",
          "unknownAge": "Poslední aktualizace neznámá",
          "accuracy": "Přesnost ± {meters} m",
          "notStored": "Polohy naživo se zobrazují jen v tomto náhledu nastavení a RUBISE je neukládá.",
          "noProfiles": "Zatím nejsou nastaveny žádné zapnuté profily odchodu telefonu.",
          "noEntities": "Pro tento výběr nejsou viditelné žádné entity s polohou.",
          "noMarkerExplanation": "Zastřežení při odchodu může stále používat stav Doma/Pryč, ale značka naživo není k dispozici.",
          "visualOnly": "Diagnostické schéma",
          "insideVisual": "Vizuálně uvnitř zóny Domov",
          "outsideVisual": "Vizuálně mimo zónu Domov",
          "mapUnavailable": "Náhled mapy není k dispozici. Zastřežení při odchodu telefonu tím není dotčeno.",
          "diagnosticListAvailable": "Diagnostický seznam naživo je stále k dispozici a nebude provedena žádná akce alarmu.",
          "readinessResult": "Výsledek připravenosti",
          "simulationResult": "Simulace odchodu",
          "unnamedProfile": "Nepojmenovaný profil",
          "stale": "Zastaralé",
          "states": {
            "home": "Doma",
            "not_home": "Pryč",
            "away": "Pryč",
            "unknown": "Neznámé",
            "unavailable": "Nedostupné",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historický snímek",
          "historicalDiagnosticSnapshot": "Historický diagnostický snímek. Rozhodující zůstává stav naživo v Home Assistant.",
          "takeoverPending": "Opětovné připojení jiného uživatele Home Assistant ověřilo toto zařízení dne {{time}}. Žádná oprávnění nebyla převedena. Zkontrolujte účet a pokud tato změna nebyla očekávána, tuto registraci zrušte.",
          "orphanedTransport": "Nahrazený přenos mobilní aplikace Home Assistant se nepodařilo automaticky smazat. Nemá žádná oprávnění v RUBISE; starý záznam zařízení v Home Assistant odstraňte při údržbě.",
          "denyRoleRequest": "Zamítnout požadavek na roli",
          "roleRequestPending": "Požadovaná role: {{role}}. Ovládání alarmu je pozastaveno, dokud se tento požadavek nevyřeší v nastavení zařízení.",
          "denyRoleConfirm": "Zamítnout požadavek na roli {{role}}? Stávající schválená role a registrace zařízení zůstanou zachovány."
        },
        "graceRadiusSummary": "+ {distance} {unit} rezerva na mapě",
        "units": {
          "meters": "Metry",
          "feet": "Stopy",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Zastřežit automaticky",
          "quickArmPrompt": "Poslat oznámení pro rychlé zastřežení",
          "monitorOnly": "Jen sledovat",
          "help": "Vyberte, co se stane po uplynutí odkladu odchodu a splnění všech bezpečnostních kontrol."
        },
        "noNotificationDestination": "Zatím nejsou nastavena žádná zařízení pro oznámení.",
        "quickArm": {
          "title": "Oznámení rychlého zastřežení",
          "description": "Odcházející osobě pošlete oznámení s tlačítkem místo automatického zastřežení.",
          "requirePin": "Vyžadovat PIN",
          "noPin": "Nevyžadovat PIN",
          "noPinWarning": "Rychlé zastřežení bez PIN umožňuje tomuto zařízení požádat o vybraný režim zastřežení bez zadání PIN. Používejte jen na důvěryhodném osobním zařízení.",
          "noPinAck": "Rozumím, že toto důvěryhodné zařízení může během aktuální epizody odchodu požádat o tento režim zastřežení bez PIN."
        },
        "confirmation": {
          "title": "Potvrzení zastřežení",
          "description": "Vyberte, kdo dostane výsledek poté, co žádost o zastřežení při odchodu uspěje nebo je zablokována.",
          "phoneArmingDevices": "Všechny telefony se zastřežením telefonem",
          "initiatorOnly": "Pouze zařízení odchodu nebo zařízení, které akci zahájilo",
          "initiatorPlusSelected": "Zařízení odchodu nebo zařízení, které akci zahájilo, plus vybraní příjemci",
          "selectedRecipients": "Pouze vybraní příjemci",
          "allEnabledDevices": "Všechna zapnutá zařízení pro oznámení"
        },
        "blockedRoute": {
          "off": "Vypnuto",
          "initiatorOnly": "Pouze zařízení odchodu nebo zařízení, které akci zahájilo",
          "fallback": "Vybraní záložní příjemci"
        },
        "notificationRouting": {
          "title": "Směrování oznámení",
          "description": "Vyberte, kam RUBISE posílá výzvy k rychlému zastřežení a výsledky zastřežení při odchodu pro tento profil.",
          "required": "Tento profil potřebuje cíl oznámení, než půjde zapnout.",
          "help": "Profily automatického a rychlého zastřežení vždy upozorní dotčené zařízení odchodu nebo vybranou trasu. Profily jen ke sledování mohou zůstat tiché.",
          "enabledDevices": "zapnutých zařízení"
        },
        "reliability": {
          "title": "Spolehlivost polohy",
          "description": "Volitelné kontroly pro telefony, které se zdají uvízlé na Doma, protože Home Assistant nedostal nedávnou aktualizaci. Tyto kontroly samy nikdy nezastřeží.",
          "summary": "kontrola zastaralosti {minutes} min",
          "staleHomeVerification": "Ověřovat zastaralé aktualizace Doma",
          "staleHomeHelp": "Když je vybraný telefon stále Doma, ale v poslední době se neaktualizoval, může RUBISE požádat jedno kompatibilní zařízení s Companion App o novou aktualizaci polohy.",
          "maxHomeAgeMinutes": "Maximální stáří aktualizace Doma (minuty)",
          "minRefreshIntervalMinutes": "Minimální interval obnovení (minuty)",
          "responseWindowSeconds": "Okno odpovědi (sekundy)",
          "lateWindowMinutes": "Okno pozdní odpovědi (minuty)",
          "wifiHint": "Použít odpojení od Wi-Fi jako nápovědu k obnovení",
          "wifiHintHelp": "Pouze volitelná nápověda. Změna stavu Wi-Fi může vyvolat žádost o novou aktualizaci telefonu, ale nikdy se nepočítá jako odchod.",
          "wifiStatusEntity": "Entita stavu Wi-Fi",
          "wifiHintNotice": "Použijte binární senzor nebo pomocníka, který představuje stav připojení k Wi-Fi. Nikdy to není spouštěč zastřežení.",
          "notifyOnStale": "Oznámit, když aktualizace Doma zastará",
          "notifyOnRefreshFailure": "Oznámit, když žádost o obnovení selže",
          "notifyOnRecovery": "Oznámit, když se zastaralý tracker obnoví",
          "requestLocationUpdate": "Vyžádat aktualizaci polohy telefonu",
          "testAction": "Otestovat spolehlivost",
          "testResult": "Test spolehlivosti",
          "refreshResult": "Žádost o obnovení polohy",
          "refreshRequested": "Aktualizace polohy Companion vyžádána. Čekání až {seconds} s na včasnou aktualizaci trackeru; pozdní odpovědi se potom stále přiřazují.",
          "diagnosticOnly": "Výsledek obnovení je pouze diagnostický. Zastřežení stále vyžaduje běžnou změnu stavu z Doma na Pryč.",
          "fullTestAction": "Spustit úplný test obnovení polohy Companion",
          "fullTestRunning": "Probíhá úplný test obnovení. Čekání na včasnou odpověď trackeru může trvat až {seconds} s.",
          "target": "Cíl: {target}",
          "commandLabel": "Příkaz: {command}",
          "stagePreflight": "Předběžná kontrola",
          "stageNotify": "Volání služby notify",
          "stageReceipt": "Potvrzení od Companion",
          "stageUpdateTrigger": "Spouštěč poslední aktualizace",
          "stageTracker": "Aktualizace trackeru",
          "stageResult": "Výsledek",
          "stagePassed": "Úspěšné",
          "notifyAccepted": "Přijato Home Assistant přes {service}.",
          "receiptRequested": "Potvrzení vyžádáno. Historie oznámení ukáže, zda událost potvrzení od Companion odpovídala tomuto příkazu.",
          "receiptNotRequested": "Potvrzení se pro tento cíl nevyžadovalo.",
          "triggerEntitiesWatched": "Sledovaných možných senzorů spouštěče poslední aktualizace: {count}.",
          "triggerUnavailable": "K tomuto profilu není bezpečně přiřazen žádný senzor spouštěče poslední aktualizace Companion.",
          "trackerTimely": "Tracker se aktualizoval v rámci včasného okna po {seconds} s.",
          "trackerLate": "Tracker se aktualizoval pozdě, po {seconds} s.",
          "noTimelyResponse": "Do {seconds} s nebyla zaznamenána žádná aktualizace trackeru. Pozdní odpovědi se stále sledují.",
          "noResponse": "Před vypršením {minutes}minutového okna pro pozdní odpověď nebyla zaznamenána žádná aktualizace trackeru.",
          "waitingForTracker": "Čekání až {seconds} s na včasnou aktualizaci trackeru.",
          "watchedTrackers": "Sledované entity odpovědi trackeru: {entities}"
        },
        "history": {
          "title": "Historie aktivity odchodu telefonu",
          "description": "Nedávná rozhodnutí o zastřežení při odchodu telefonu, aktualizace trackerů, žádosti o obnovení, odklady a výsledky zastřežení. Tento protokol je pouze diagnostický a nikdy neřídí zastřežení.",
          "unavailable": "Historie aktivity odchodu telefonu je dočasně nedostupná.",
          "capacityWarning": "Starší záznamy aktivity odchodu telefonu byly vyčištěny, protože bylo dosaženo bezpečnostního limitu.",
          "retention": "Uchovávání",
          "retentionHelp": "Záznamy se po zvolené době uchování automaticky vyčistí.",
          "days": "Počet dnů: {count}",
          "coordinatePolicy": "Snímky souřadnic",
          "coordinatePolicyHelp": "Výchozí je žádné. Přibližné a přesné snímky jsou volitelná data pro řešení potíží a nikdy se nezobrazují v hromadné historii, oznámeních ani protokolech.",
          "detailedUpdates": "Zaznamenávat podrobné aktualizace trackerů",
          "detailedUpdatesHelp": "Když je zapnuto, ukládají se kromě souhrnné aktivity i významná pozorování aktualizací trackerů.",
          "coordinateScope": "Rozsah zachycení souřadnic",
          "profileSection": "Historie aktivity",
          "profileSectionHelp": "Vyberte, zda tento profil zaznamenává další aktualizace trackerů nebo přepisuje globální zásadu snímků souřadnic.",
          "profileDetailedUpdates": "Zaznamenávat podrobné aktualizace pro tento profil",
          "profileDetailedUpdatesHelp": "Použijte při hledání potíží u jednoho telefonu nebo osoby, aniž byste zapínali podrobný záznam pro všechny profily.",
          "profileCoordinatePolicy": "Zásada snímků souřadnic profilu",
          "profileCoordinatePolicyHelp": "Globální používá celosystémové nastavení historie aktivity odchodu telefonu.",
          "clearConfirm": "Vymazat historii aktivity odchodu telefonu? Historie alarmu, historie oznámení a nastavení profilů zůstanou beze změny.",
          "retry": "Zkusit znovu",
          "downloadSnapshot": "Stáhnout snímek historie",
          "downloadSnapshotFailed": "Snímek historie aktivity odchodu telefonu se nepodařilo stáhnout.",
          "downloadSnapshotPrivacy": "Tento diagnostický snímek obsahuje pouze bezpečný hromadný pohled na historii. Přesné souřadnice, PIN, štítky, přístupové údaje, tokeny oznámení a surová data trackerů nejsou zahrnuty.",
          "clear": "Vymazat historii aktivity",
          "loadMore": "Načíst další",
          "noRecords": "Tomuto zobrazení neodpovídají žádné záznamy aktivity odchodu telefonu.",
          "unknownProfile": "Neznámý profil",
          "noReason": "Nebyl zaznamenán žádný další důvod.",
          "coordinatesStored": "Snímek souřadnic uložen",
          "coordinatesHidden": "Žádný snímek souřadnic",
          "coordinatesHiddenHelp": "Souřadnice jsou pro tento záznam vypnuté, Home Assistant je neposkytl nebo je skrývá zásada.",
          "coordinateSnapshotVisible": "Snímek souřadnic je viditelný jen v tomto zobrazení podrobností, protože byl výslovně zapnut.",
          "ranges": {
            "1": "Posledních 24 hodin",
            "7": "Posledních 7 dní",
            "30": "Posledních 30 dní",
            "90": "Posledních 90 dní"
          },
          "filters": {
            "timeRange": "Časové období",
            "profile": "Profil",
            "entity": "Osoba nebo tracker",
            "category": "Kategorie",
            "outcome": "Výsledek",
            "detailLevel": "Podrobnost",
            "coordinates": "Souřadnice",
            "allProfiles": "Všechny profily",
            "allEntities": "Všechny osoby a trackery",
            "allCategories": "Všechny kategorie",
            "allOutcomes": "Všechny výsledky",
            "allDetails": "Souhrnné i podrobné",
            "allCoordinates": "Všechny stavy souřadnic",
            "withCoordinates": "Se snímkem souřadnic",
            "withoutCoordinates": "Bez snímku souřadnic",
            "clear": "Vymazat filtry"
          },
          "summary": {
            "total": "Celkem: {count}",
            "success": "Úspěšných: {count}",
            "failure": "Neúspěšných: {count}",
            "blocked": "Zablokovaných: {count}",
            "cancelled": "Zrušených: {count}",
            "with_coordinates": "Se souřadnicemi: {count}"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Obnovení polohy",
            "episode": "Epizoda odchodu",
            "grace": "Odklad",
            "arm": "Žádost o zastřežení",
            "quick_arm": "Rychlé zastřežení",
            "profile": "Profil",
            "system": "Systém"
          },
          "outcomes": {
            "success": "Úspěch",
            "failure": "Selhalo",
            "blocked": "Zablokováno",
            "skipped": "Přeskočeno",
            "cancelled": "Zrušeno",
            "info": "Informace",
            "pending": "Čeká",
            "no_timely_response": "Bez včasné odpovědi",
            "no_response": "Bez odpovědi"
          },
          "detailLevels": {
            "summary": "Souhrn",
            "detailed": "Podrobně"
          },
          "coordinatePolicies": {
            "global": "Použít globální nastavení",
            "none": "Neukládat souřadnice",
            "approximate": "Ukládat přibližné snímky",
            "exact": "Ukládat přesné snímky"
          },
          "coordinateScopes": {
            "significant": "Jen významné události",
            "detailed": "Souhrnné i podrobné aktualizace"
          },
          "events": {
            "tracker_state_changed": "Stav trackeru se změnil",
            "tracker_update_observed": "Zaznamenána aktualizace trackeru",
            "tracker_stale_detected": "Tracker zastaral",
            "tracker_recovered": "Tracker se obnovil",
            "wifi_hint_detected": "Zjištěn náznak odchodu podle Wi-Fi",
            "wifi_hint_ignored": "Náznak odchodu podle Wi-Fi ignorován",
            "location_refresh_planned": "Obnovení polohy naplánováno",
            "location_refresh_preflight_blocked": "Obnovení polohy zablokováno před spuštěním",
            "location_refresh_requested": "Obnovení polohy vyžádáno",
            "location_refresh_accepted": "Obnovení polohy přijato",
            "location_refresh_failed": "Obnovení polohy selhalo",
            "location_refresh_receipt_confirmed": "Přijetí obnovení polohy potvrzeno",
            "location_refresh_command_accepted": "Příkaz k obnovení polohy přijat",
            "location_refresh_command_failed": "Příkaz k obnovení polohy selhal",
            "location_refresh_update_trigger_observed": "Zaznamenán spouštěč aktualizace polohy",
            "location_refresh_tracker_response_timely": "Zaznamenána včasná odpověď trackeru",
            "location_refresh_tracker_response_late": "Zaznamenána pozdní odpověď trackeru",
            "location_refresh_no_timely_response": "Bez včasné odpovědi",
            "location_refresh_command_received_no_tracker_yet": "Příkaz přijat, čeká se na tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefon potvrdil, ale tracker se neaktualizoval",
            "location_refresh_no_phone_ack": "Bez potvrzení telefonem",
            "location_refresh_no_response_final": "Bez odpovědi před vypršením pozdního okna",
            "location_refresh_paused_alarm_not_disarmed": "Obnovení polohy pozastaveno, protože alarm není odstřežen",
            "location_refresh_response_fresh": "Zaznamenána čerstvá aktualizace polohy",
            "location_refresh_response_late": "Zaznamenána pozdní aktualizace polohy",
            "location_refresh_no_response": "Bez odpovědi na obnovení polohy",
            "departure_episode_started": "Epizoda odchodu zahájena",
            "departure_grace_started": "Odklad odchodu zahájen",
            "departure_grace_cancelled": "Odklad odchodu zrušen",
            "departure_grace_completed": "Odklad odchodu skončil",
            "quick_arm_prompt_sent": "Výzva k rychlému zastřežení odeslána",
            "quick_arm_action_used": "Akce rychlého zastřežení použita",
            "auto_arm_requested": "Vyžádáno automatické zastřežení",
            "arm_request_accepted": "Žádost o zastřežení přijata",
            "arm_request_blocked": "Žádost o zastřežení zablokována",
            "arm_request_failed": "Žádost o zastřežení selhala",
            "arm_request_skipped_already_armed": "Žádost o zastřežení přeskočena, protože alarm už byl zastřežen",
            "profile_paused": "Profil pozastaven",
            "profile_resumed": "Profil obnoven",
            "profile_needs_attention": "Profil vyžaduje pozornost",
            "history_capacity_cleanup": "Vyčištění kapacity historie"
          },
          "detailTitle": "Podrobnosti aktivity odchodu telefonu",
          "detail": {
            "event": "Událost",
            "time": "Čas",
            "outcome": "Výsledek",
            "profile": "Profil",
            "entity": "Osoba nebo tracker",
            "state": "Změna stavu",
            "category": "Kategorie",
            "detailLevel": "Úroveň podrobností",
            "reason": "Důvod",
            "coordinates": "Snímek souřadnic",
            "safeSummaryParams": "Bezpečná data souhrnu",
            "safeDiagnostics": "Bezpečná diagnostika",
            "privacyNote": "Toto zobrazení podrobností nikdy neukládá PIN, štítky, přístupové údaje, tokeny oznámení ani surová data trackerů. Snímky souřadnic se zobrazí jen tehdy, když jsou výslovně zapnuty."
          },
          "disabledNotice": "Historie aktivity odchodu telefonu je pozastavena. Zastřežení při odchodu telefonu nadále funguje normálně, ale nová diagnostická aktivita se nezaznamenává.",
          "enabled": "Zaznamenávat historii aktivity odchodu telefonu",
          "enabledHelp": "Uchovává krátkou diagnostickou historii změn přítomnosti, žádostí o obnovení, odkladů a výsledků zastřežení při odchodu.",
          "longRetentionConfirm": "Dlouhé uchovávání může odhalit rutiny domácnosti a rychle zvětšit úložiště. Pokračovat s touto dobou uchování?",
          "exactCoordinatesConfirm": "Přesné snímky polohy mohou odhalit vzorce cestování domácnosti a do vyčištění se ukládají lokálně. Zapnout ukládání přesných souřadnic?",
          "viewOnMap": "Zobrazit na testovací mapě zóny Domov",
          "open": "Otevřít historii aktivity",
          "modalTitle": "Historie aktivity odchodu telefonu",
          "modalDescription": "Prohlédněte si nedávné aktualizace trackerů, žádosti o obnovení, odklady a výsledky zastřežení při odchodu, aniž by se na hlavní stránce načítal celý protokol.",
          "settings": "Nastavení historie",
          "advancedFilters": "Filtry",
          "calendarView": "Zobrazení kalendáře",
          "monthPrevious": "Předchozí měsíc",
          "monthNext": "Další měsíc",
          "calendarUnavailable": "Zobrazení kalendáře je dočasně nedostupné.",
          "coordinateMarker": "Poloh: {count}",
          "selectedDay": "Vybraný den: {day}",
          "noActivityForDay": "Pro tento den nebyla zaznamenána žádná aktivita odchodu telefonu.",
          "lastActivity": "Poslední aktivita",
          "noRecentActivity": "Žádná nedávná aktivita",
          "viewActivity": "Zobrazit aktivitu",
          "closeDetail": "Zavřít podrobnosti",
          "weekdays": {
            "sun": "Ne",
            "mon": "Po",
            "tue": "Út",
            "wed": "St",
            "thu": "Čt",
            "fri": "Pá",
            "sat": "So"
          }
        },
        "warning": {
          "title": "Poloha telefonu může být zpožděná",
          "body": "Zastřežení při odchodu telefonu závisí na aktualizacích přítomnosti v Home Assistant. Telefony mohou zpožďovat aktualizace GPS na pozadí kvůli baterii, mobilním datům, operačnímu systému nebo omezením Companion App. Než se na tuto funkci spolehnete, vyzkoušejte ji s vlastním telefonem.",
          "learnMore": "Otevřít průvodce nastavením a testováním",
          "dismissForever": "Navždy skrýt",
          "dismissConfirmBody": "Skrýt toto upozornění na spolehlivost zastřežení při odchodu telefonu? Znovu je můžete zobrazit v Systém > Nastavení rozhraní."
        },
        "departureSystem": {
          "peerRefresh": "Požádat ostatní telefony o aktuální polohu, když někdo odchází",
          "peerRefreshHelp": "Zastřežení čeká po uplynutí odkladu až 60 sekund na jejich odpovědi. Telefony s vypnutými aktualizacemi polohy se nikdy neptají.",
          "state": {
            "home": "Doma",
            "away": "Pryč",
            "unknown": "Neznámé",
            "absent": "Nepřítomen"
          },
          "unknownPhone": "telefon",
          "wifiModes": {
            "wifi_only": "Pouze Wi-Fi",
            "wifi_or_location": "Wi-Fi nebo poloha",
            "wifi_and_location": "Wi-Fi a poloha (nejbezpečnější)"
          },
          "householdTitle": "Kontrola domácnosti",
          "reportingZones": "Pouze aktualizace zón",
          "createdOn": "Vytvořeno na zařízení {name}",
          "reportingOff": "Aktualizace polohy vypnuty",
          "exempt": "Ignoruje kontrolu domácnosti",
          "extraPeople": "Počítat také tyto osoby:",
          "reportingInterval": "Aktualizace každých {minutes} min",
          "homeNetworks": "Domácích sítí Wi-Fi: {count}",
          "departureGrace": "Dosah odchodu: {meters} m",
          "wifiArming": "Zastřežení podle domácí Wi-Fi",
          "exemptLabel": "Zastřežit, i když jsou doma ostatní",
          "wifiGrace": "Minut mimo domácí Wi-Fi",
          "unknownAsHome": "Počítat členy s neznámou polohou jako doma",
          "wifiOnlyAckRequired": "Před uložením potvrďte upozornění k režimu Pouze Wi-Fi.",
          "exemptAckRequired": "Před uložením potvrďte upozornění ke kontrole domácnosti.",
          "wifiOnlyAck": "Rozumím riziku zastřežení pouze podle Wi-Fi",
          "exemptAck": "Rozumím, že toto pravidlo může zastřežit alarm, když jsou uvnitř lidé",
          "unknownAsHomeWarning": "Pokud je zapnuto, vypnutý nebo offline telefon zablokuje všechna pravidla odchodu.",
          "exemptHelp": "Pro toto pravidlo přeskočí kontrolu domácnosti. Používejte jen pro režimy Doma nebo Noc.",
          "householdOffWarning": "Kontrola domácnosti je vypnutá: každé pravidlo zastřeží samo, i když je ještě někdo doma.",
          "wifiArmingHelp": "{name} hlásí, když opustí vaši domácí Wi-Fi. RUBISE stále samo rozhoduje a uplatňuje všechny kontroly domácnosti.",
          "wifiOnlyWarning": "Wi-Fi může vypadnout z mnoha důvodů, například při restartu routeru nebo slabém signálu. Při režimu Pouze Wi-Fi je jedinou ochranou odklad.",
          "householdHelp": "Pravidla odchodu nezastřeží, dokud je doma kdokoli jiný sledovaný RUBISE. Počítají se všichni, které pravidlo sleduje, a lidé, které zde zaškrtnete."
        },
        "pausedAbsent": "Pozastaveno: nepřítomen"
      },
      "operationalStates": {
        "active": "Připraveno",
        "suspended": "Pozastaveno",
        "needs_attention": "Vyžaduje pozornost",
        "invalid": "Neplatné"
      },
      "issues": {
        "invalid_name": "Název je neplatný",
        "invalid_alarm_action": "Akce alarmu je neplatná",
        "days_required": "Vyberte alespoň jeden den v týdnu",
        "action_target_removed": "Cíl akce byl odebrán",
        "invalid_time": "Naplánovaný čas je neplatný",
        "approval_schedule_changed": "Změny plánu zrušily schválení",
        "recipe_changed_while_suspended": "Recept se změnil během pozastavení",
        "approval_required": "Je vyžadováno schválení správce",
        "approval_revoked": "Schválení správce bylo zrušeno",
        "action_target_purged": "Cíl akce byl trvale smazán",
        "invalid_timezone": "Časové pásmo není platné časové pásmo IANA",
        "scheduled_disarm_not_allowed": "Plánované odstřežení nebylo výslovně povoleno",
        "legacy_pin_migration_review_required": "Po odebrání starého uloženého oprávnění PIN je nutná kontrola",
        "action_required": "Přidejte alespoň jednu akci",
        "invalid_start_time": "Čas zahájení je neplatný",
        "action_target_disabled": "Cíl akce je vypnutý",
        "invalid_mode_filter": "Omezení režimu alarmu je neplatné",
        "id_required": "Chybí identifikátor receptu",
        "invalid_trigger_state": "Stav spouštěče není podporován",
        "invalid_action": "Definice akce je neplatná",
        "trigger_states_required": "Vyberte alespoň jeden stav alarmu nebo pravidlo Upozornění senzoru",
        "invalid_json_payload": "Data akce nejsou platný JSON",
        "json_payload_must_be_object": "Data akce musí být objekt JSON",
        "invalid_event_action": "Akce vlastní události je neplatná",
        "invalid_service_action": "Akce služby Home Assistant je neplatná",
        "too_many_actions": "Recept obsahuje příliš mnoho akcí",
        "action_payload_too_large": "Data akce překračují limit velikosti",
        "no_end_action": "Čas ukončení vyžaduje výslovnou akci ukončení",
        "missing_event_type": "Název vlastní události chybí nebo je neplatný",
        "manual_action_acknowledgement_required": "Akce pro kompatibilitu vyžaduje potvrzení správce",
        "invalid_days": "Neplatné dny",
        "invalid_delay_seconds": "Neplatné zpoždění",
        "invalid_cooldown_seconds": "Neplatná prodleva",
        "invalid_date_range": "Neplatné období",
        "invalid_time_window": "Neplatné časové okno",
        "invalid_random_offset": "Neplatný náhodný posun",
        "invalid_recurrence": "Neplatné nastavení opakování",
        "nobody_home_requires_arm": "Kontrola „nikdo doma“ je určena jen pro zastřežení",
        "invalid_sensor_alert_rule_ids": "Propojené pravidlo Upozornění senzoru je neplatné",
        "too_many_sensor_alert_rules": "Propojit lze nejvýše 16 pravidel Upozornění senzorů"
      },
      "confirmDelete": "Smazat {{name}}? Odstraní se i jeho provozní stav.",
      "testUnnamedRecipe": "tohoto receptu",
      "testLiveConfirm": "Toto je ostrý test {{name}} a provede počet skutečných akcí: {{count}}. Může ovládat připojená zařízení nebo změnit stav alarmu. Pokračovat?",
      "testLiveConfirm_one": "Toto je ostrý test {{name}} a provede {{count}} skutečnou akci. Může ovládat připojená zařízení nebo změnit stav alarmu. Pokračovat?",
      "testLiveConfirm_few": "Toto je ostrý test {{name}} a provede {{count}} skutečné akce. Může ovládat připojená zařízení nebo změnit stav alarmu. Pokračovat?",
      "time": {
        "automaticTimezone": "Automaticky používá čas Home Assistant ({{timezone}}). Změny časového pásma a 12/24hodinového zobrazení se projeví bez úpravy tohoto plánu."
      },
      "dateRange": {
        "from": "Od",
        "to": "Do",
        "label": "Omezit na data",
        "badge": "{{start}} – {{end}}",
        "help": "Spustí se jen mezi těmito daty a poté se samo vypne."
      },
      "results": {
        "skipped_by_user": "Přeskočeno",
        "cooldown_active": "Prodleva",
        "household_home": "Někdo byl doma",
        "householdHomeNamed": "Doma: {{name}}",
        "outside_schedule": "Mimo jeho dny nebo časy",
        "mode_filter_inactive": "Režim alarmu neodpovídal",
        "missed_while_offline": "Zmeškáno, když byl Home Assistant offline",
        "household_unavailable": "Přítomnost domácnosti byla nedostupná",
        "state_changed_during_delay": "Stav alarmu se během zpoždění změnil",
        "household_unknown": "Poloha člena domácnosti byla neznámá",
        "action_target_not_registered": "Zařízení není přidáno v Zařízení → Akce alarmu",
        "action_target_unavailable": "Zařízení je nedostupné",
        "action_capability_changed": "Zařízení tuto akci již nepodporuje",
        "action_confirmation_required": "Akci je nutné potvrdit v receptu",
        "action_target_excluded": "Zařízení bylo odebráno z Akcí alarmu",
        "action_validation_failed": "Nastavení akce se k zařízení nehodí",
        "incomplete_action": "Akce je neúplná",
        "service_call_timeout": "Home Assistant akci včas nepotvrdil"
      },
      "repeat": {
        "once": "Jednou",
        "date": "Datum",
        "label": "Opakování",
        "weekly": "Každý týden",
        "onceOn": "Jednou dne {{date}}",
        "dateRequired": "Vyberte datum spuštění.",
        "onceHelp": "Spustí se jednou v tento den a poté se samo vypne. Poté je můžete znovu zapnout."
      },
      "runOnce": {
        "rearm": "Znovu zapnout",
        "badge": "Spustí se jednou",
        "label": "Spustit jednou a poté vypnout",
        "help": "Po příštím úspěšném spuštění se samo vypne. Chcete-li je použít znovu, zapněte je."
      },
      "skip": {
        "undo": "Zrušit přeskočení",
        "skipNext": "Přeskočit další spuštění",
        "skipping": "Přeskakuje se {{date}}"
      },
      "nobodyHome": {
        "badge": "Nikdo doma",
        "label": "Jen když není nikdo doma",
        "help": "Použije domácnost z Odchodu telefonu, případně všechny osoby v Home Assistant, pokud žádná není. Pokud je někdo doma nebo nelze přítomnost ověřit, nic se nezastřeží."
      },
      "randomOffset": {
        "badge": "Náhodně ±{{minutes}} min",
        "label": "Náhodný posun (minuty)",
        "help": "Posune každý začátek a konec až o tolik minut, každý den jinak, aby dům nepůsobil automatizovaně. Hodnota 0 posun vypne."
      },
      "reactionLimits": {
        "title": "Kdy reagovat",
        "delay": "Zpoždění (sekundy)",
        "delayBadge": "Po {{seconds}} s",
        "cooldown": "Prodleva mezi spuštěními (minuty)",
        "mode": "Jen při zastřežení v režimu",
        "cooldownBadge": "Prodleva {{minutes}} min",
        "window": "Jen mezi těmito časy",
        "windowHelp": "Rozsah může přecházet přes půlnoc.",
        "modeHelp": "Kontroluje režim, ve kterém byl alarm zastřežen.",
        "delayHelp": "Při zpoždění se akce provedou, jen pokud je alarm po uplynutí zpoždění stále ve stejném stavu.",
        "sensorAlertNote": "U Upozornění senzoru je režim aktuální režim alarmu a „Jen když je odstřeženo“ platí, dokud je alarm odstřežen. Po zpoždění se akce provedou, pokud je reakce stále zapnutá a stále propojená s pravidlem."
      },
      "errors": {
        "invalid_recurrence": "Vyberte platné nastavení opakování.",
        "no_next_run": "Není žádné nadcházející spuštění, které by šlo přeskočit.",
        "date_range_in_past": "Toto období již skončilo.",
        "invalid_delay_seconds": "Zpoždění musí být 0 až 3600 sekund.",
        "invalid_time_window": "Vyberte různé časy začátku a konce.",
        "once_date_in_past": "Toto datum a čas již uplynuly.",
        "invalid_cooldown_seconds": "Prodleva musí být 0 až 1440 minut.",
        "invalid_random_offset": "Náhodný posun musí být 0 až 60 minut.",
        "invalid_date_range": "Vyberte počáteční datum, které je shodné s koncovým datem nebo před ním.",
        "scheduler_unavailable": "Plánovač zatím neběží. Zkuste to za chvíli znovu.",
        "nobody_home_requires_arm": "„Jen když není nikdo doma“ je určeno pouze pro zastřežení.",
        "smart_arm_rule_revision_conflict": "Toto pravidlo bylo změněno jinde, například v aplikaci RUBISE. Načtěte stránku znovu a zkuste to znovu.",
        "tag_is_personal": "Toto je něčí osobní štítek, proto nemůže spouštět akce.",
        "tag_already_used": "Už ho používá jiný štítek v tomto seznamu.",
        "tag_not_in_home_assistant": "Home Assistant už tento štítek nemá.",
        "alarm_step_not_allowed": "Co má alarm udělat, vyberte v části Alarm, ne jako akci."
      },
      "tags": {
        "help": "Štítek použijete tak, že ho naskenujete telefonem nebo panelem alarmu. Štítek nikdy neprokazuje, kdo ho naskenoval, proto se odstřežení ověřuje stejně jako u tlačítka Odstřežit.",
        "empty": "Zatím žádné štítky. Přidejte si jeden ke vchodovým dveřím, na noční stolek nebo do garáže.",
        "add": "Nový štítek",
        "neverUsed": "Zatím nepoužito",
        "lastUsed": "Naposledy použito: {{details}}",
        "alarmNone": "Nechat beze změny",
        "alarmSwitch": "Zastřežit, když je vypnutý; odstřežit, když je zapnutý",
        "alarmMode": "Zastřežit v tomto režimu",
        "actionsAfterAlarm": "Volitelné akce, které se spustí poté, co alarm přijme požadavek.",
        "homeAssistant": "Spustit i automatizace Home Assistantu",
        "homeAssistantHelp": "Home Assistant dostane štítek s tímto názvem pro vaše automatizace.",
        "who": "Kdo ho může použít",
        "onPanel": "Na panelu alarmu",
        "ask": "Zeptat se, kdo to je",
        "anyone": "Kdokoli",
        "onPanelHelp": "Zastřežení a odstřežení vždy vyžadují PIN nebo osobní štítek.",
        "anyoneWarning": "Tyto akce může spustit kdokoli, kdo stojí u panelu, a jedna z nich něco otevře nebo spustí skript.",
        "people": "Pouze tyto osoby",
        "devices": "Pouze na těchto zařízeních",
        "noneIsAll": "Pokud nic nevyberete, je povoleno vše.",
        "when": "Kdy funguje",
        "onlyBetween": "Pouze mezi těmito časy",
        "ends": "Ukončit po určitém datu",
        "lastDay": "Poslední den",
        "pause": "Pauza mezi skenováními (sekundy)",
        "link": "Štítek",
        "linkRubise": "Samolepka nebo vytištěný kód RUBISE",
        "linkScanned": "Samolepka nebo kód, který jste už měli",
        "linkHomeAssistant": "Štítek Home Assistantu „{{name}}“",
        "replace": "Nahradit ztracený štítek",
        "replaceBody": "Stará samolepka nebo vytištěný kód přestane po uložení fungovat. Potom zapište nebo vytiskněte nový.",
        "label": "Samolepka a kód",
        "nothing": "Přidejte akci nebo vyberte, co má alarm udělat.",
        "start": {
          "title": "Začít s",
          "good_night": "Dobrou noc",
          "leaving": "Odchod z domu",
          "home": "Jsem doma",
          "lights": "Světla",
          "garage": "Garáž"
        },
        "nextScan": "Při dalším skenu",
        "nextScanHelp": "Přidejte sem akce a štítek se bude střídat: jeden sken spustí akce výše, další sken tyto.",
        "whenDisarming": "Při odstřežení",
        "whenDisarmingHelp": "Nechte prázdné, pokud se mají spustit stejné akce jako při zastřežení.",
        "notify": "Dát vědět správcům, když se použije",
        "notifyHelp": "Na telefon jim přijde upozornění s názvem štítku, kdo ho použil a kde.",
        "readers": "Také na těchto čtečkách",
        "readersHelp": "Pokud štítek zastřeží, odstřeží, něco otevře nebo se ptá, kdo to je, daná osoba hned poté na čtečce naskenuje svůj vlastní štítek nebo prst.",
        "labelHelp": "Vytiskněte tento kód a umístěte ho tam, kde ho budete používat. Chcete-li raději zapsat NFC samolepku, otevřete štítek v aplikaci v části Nástroje > Štítky.",
        "personalNote": "Štítky, které ukazují, kdo to je, najdete ve Správci přístupových údajů.",
        "openCredentialManager": "Otevřít Správce přístupových údajů"
      }
    },
    "system": {
      "statistics": "Statistiky",
      "sensors": "Senzory",
      "zones": "Zóny",
      "alertRules": "Pravidla upozornění",
      "users": "Uživatelé",
      "uiSettings": "Nastavení rozhraní",
      "panelLanguage": "Jazyk panelu",
      "panelLanguageHelp": "Platí pro panely RUBISE Home Alarm a Historie alarmu. Zařízení pro oznámení si ponechávají vlastní jazyk.",
      "ui": {
        "clockFormat": {
          "label": "Formát hodin",
          "description": "Určuje, jak se v panelech RUBISE Home Alarm zobrazují časy. Provádění plánů stále používá místní čas Home Assistant.",
          "options": {
            "auto": "Automaticky",
            "24h": "24hodinový",
            "12h": "12hodinový"
          }
        }
      },
      "historyAppearance": {
        "title": "Vzhled Historie alarmu",
        "description": "Vyberte barevné téma nativního panelu Historie alarmu. Světlý a tmavý režim se v Historii alarmu stále přepínají dynamicky.",
        "theme": {
          "label": "Téma Historie alarmu",
          "description": "Určuje jen barvy a vizuální efekty nativního panelu Historie alarmu.",
          "options": {
            "blue": "Modré / výchozí",
            "noir": "Noir",
            "red": "Červené",
            "gold": "Zlaté",
            "green": "Zelené",
            "pink": "Růžové",
            "barebones": "Minimalistické"
          },
          "optionDescriptions": {
            "blue": "Výchozí modré téma RUBISE s modro-indigovou tmavou paletou a azurovou světlou paletou.",
            "noir": "Černé a šedé palety s minimálním barevným nádechem.",
            "red": "Tmavá paleta vínově červené a světlá paleta šarlatově červené.",
            "gold": "Tmavá paleta medově zlaté a světlá paleta zlatožluté.",
            "green": "Tmavá paleta smaragdově lesní zelené a světlá paleta limetkově zelené.",
            "pink": "Tmavá paleta malinově růžové a světlá paleta jahodově růžové.",
            "barebones": "Rychlý režim s plnými světlými i tmavými paletami a sníženými stíny, září, rozostřením, přechody a animacemi pro pomalé prohlížeče nebo nástěnné panely."
          }
        },
        "themeUiElements": {
          "label": "Barvy událostí podle tématu",
          "description": "Vyberte, zda ovládací prvky kategorií událostí zachovají známé barvy, nebo budou odpovídat vybranému tématu Historie.",
          "options": {
            "semantic": "Ponechat barvy událostí",
            "themed": "Podle vybraného tématu"
          },
          "optionDescriptions": {
            "semantic": "Spuštění alarmu, spuštěný senzor, událost senzoru a ovládací prvky zastřežení/odstřežení si ponechají své známé barvy kategorií.",
            "themed": "Ovládací prvky událostí se přizpůsobí vybranému tématu pro jednotnější vzhled."
          }
        },
        "note": "Mění pouze panel Historie alarmu. Nemění hlavní konfigurační panel ani téma Home Assistant."
      },
      "hideDisabledArmModes": "Skrýt vypnuté režimy zastřežení",
      "hideDisabledArmModesHelp": "Na panelu Přehled zobrazit jen zapnuté režimy",
      "sidebarPanels": "Panely v postranním panelu",
      "configurationPanel": "Konfigurační panel RUBISE Home Alarm",
      "configurationPanelHelp": "Přepnout přes Nastavení > Zařízení a služby > RUBISE Home Alarm > Konfigurovat",
      "alarmHistoryPanel": "Panel Historie alarmu",
      "reloadIntegrationHelp": "Pro použití změn znovu načtěte integraci",
      "reloadIntegration": "Znovu načíst integraci",
      "reloadPanelVisibility": "Použít změny viditelnosti panelů (obnoví stránku)",
      "integratedRfBridge": "Integrovaný RF Bridge",
      "integratedRfBridgeEnabled": "Integrovaný RF Bridge zapnut",
      "integratedRfBridgeEnabledHelp": "Zapne interní párování, příjem a běh registru RF.",
      "consumeExternalRfBridgeEvents": "Příjem externích událostí RF vyřazen",
      "consumeExternalRfBridgeEventsHelp": "RUBISE již nepřijímá externě vyvolané události rf_bridge_*.",
      "emitCompatRfBridgeEvents": "Vysílat externí události pro kompatibilitu",
      "emitCompatRfBridgeEventsHelp": "Publikujte ověřenou aktivitu integrovaného RF jako zdokumentované události rf_bridge_* pro automatizace a další integrace.",
      "createRfBinarySensors": "Vytvořit entity binárních senzorů RF",
      "createRfBinarySensorsHelp": "Zpřístupní integrované senzory RF jako entity binary_sensor v Home Assistant.",
      "pairingWindowSeconds": "Okno párování v sekundách",
      "pairingWindowSecondsHelp": "Jak dlouho zůstane okno učení otevřené před odkladem.",
      "pairingSafetyEnabled": "Bezpečnostní okno párování zapnuto",
      "pairingSafetyEnabledHelp": "Přijmout krátký odklad pro pozdní vysílání po zavření hlavního okna párování.",
      "pairingSafetySeconds": "Bezpečnostní okno párování v sekundách",
      "pairingSafetySecondsHelp": "Délka odkladu pro pozdní vysílání po hlavním okně učení.",
      "maxStoredBursts": "Maximum uložených vysílání",
      "maxStoredBurstsHelp": "Omezí uchovávanou vyrovnávací paměť vysílání používanou pro diagnostiku a kontext importu.",
      "integratedRuntime": "Integrovaný běh",
      "standaloneCompatRuntime": "Vyřazený běh externího příjmu",
      "pairedRfSensors": "Spárované senzory RF",
      "storedBursts": "Uložená vysílání",
      "externalPlatforms": {
        "title": "Externí platformy",
        "alarmEntity": "Entita alarmu",
        "pinPolicy": "Zásada PIN pro externí platformy",
        "pinPolicyHelp": "Určuje, jak se chovají volání služby alarm_control_panel Home Assistant pro HomeKit, Google Home a další externí platformy.",
        "codeRequiredForArming": "Kód vyžadován pro zastřežení",
        "enabledModes": "Zapnuté režimy",
        "configureInHomeAssistant": "HomeKit a Google Home nastavte v Home Assistant, ne zde.",
        "noPinWarning": "Odstřežení bez PIN je pro externí platformy zapnuto. Používejte to, jen pokud je vaše instance Home Assistant, hlasoví asistenti i síť zcela důvěryhodné.",
        "policies": {
          "armWithoutPin": "Zastřežení bez PIN, odstřežení s PIN",
          "alwaysRequirePin": "Vždy vyžadovat PIN",
          "noPinRequired": "Povolit zastřežení i odstřežení bez PIN"
        }
      },
      "systemInfo": "Informace o systému",
      "haVersion": "Verze Home Assistant",
      "alarmState": "Stav alarmu",
      "integration": "Integrace",
      "alwaysOn": "ZAP",
      "officialLanguages": "Oficiální jazyky",
      "funStyles": "Zábavné styly",
      "selectedLanguage": "Vybraný jazyk: {{language}}",
      "description": "Popis: {{description}}",
      "panelTabs": {
        "title": "Karty panelu",
        "description": "Vyberte, které konfigurační karty se zobrazí v horní navigaci. Skrytím karty se funkce nevypne ani se nesmažou její nastavení.",
        "alwaysVisible": "Vždy viditelné",
        "showAll": "Zobrazit vše",
        "hideIntegrationManagers": "Skrýt správce integrací",
        "errorCannotHideAll": "Alespoň jedna nastavitelná karta musí zůstat viditelná.",
        "errorInvalidTabs": "Jedno nebo více ID karet není platných."
      },
      "smartCardSetup": {
        "title": "Chytrá karta RUBISE Home Alarm",
        "description": "Nastavte moderní kartu alarmu RUBISE na dashboardu Home Assistant. Výchozí entita alarmu Home Assistant dál funguje na pozadí.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Zaregistruje jen kartu. Nejlepší, pokud dashboardy raději upravujete sami.",
            "action": "Použít nastavení Expert"
          },
          "recommended": {
            "title": "Doporučeno",
            "description": "Přidá kartu RUBISE do Přehledu a skryje výchozí kartu alarmu Home Assistant, kde je to podporováno.",
            "action": "Použít doporučené nastavení"
          },
          "compatibility": {
            "title": "Kompatibilita",
            "description": "Přidá kartu RUBISE, ale ponechá viditelnou i výchozí kartu alarmu Home Assistant.",
            "action": "Použít nastavení kompatibility"
          }
        },
        "resource": {
          "title": "Zdroj karty",
          "register": "Zaregistrovat zdroj Chytré karty",
          "installed": "Nainstalováno",
          "missing": "Chybí",
          "needsReload": "Nutné opětovné načtení",
          "manualRequired": "Nutné ruční nastavení",
          "unknown": "Neznámé"
        },
        "dashboard": {
          "title": "Karta na dashboardu",
          "add": "Přidat Chytrou kartu RUBISE do Přehledu",
          "remove": "Odebrat kartu vytvořenou RUBISE",
          "added": "Přidáno",
          "notAdded": "Nepřidáno",
          "alreadyExists": "Již existuje",
          "manualRequired": "Nutné ruční nastavení",
          "target": "Cílový dashboard",
          "unknown": "Neznámé"
        },
        "defaultCard": {
          "title": "Výchozí karta alarmu Home Assistant",
          "hide": "Skrýt výchozí kartu alarmu Home Assistant",
          "show": "Zobrazit výchozí kartu alarmu Home Assistant",
          "visible": "Viditelná",
          "hidden": "Skrytá",
          "notSupported": "Nepodporováno",
          "manualRequired": "Nutné ruční nastavení",
          "unknown": "Neznámé",
          "description": "Entita alarmu, automatizace, služby i historie dál fungují, ale výchozí karta se skryje z automatických dashboardů Přehled, kde je to podporováno."
        },
        "actions": {
          "check": "Zkontrolovat nastavení",
          "copyYaml": "Kopírovat YAML karty pro ruční nastavení",
          "copyResource": "Kopírovat URL zdroje",
          "copied": "Zkopírováno",
          "openHelp": "Otevřít nápovědu k nastavení"
        },
        "manual": {
          "title": "Ruční nastavení",
          "description": "Tyto údaje použijte, pokud Home Assistant nemůže dashboard automaticky bezpečně aktualizovat."
        },
        "result": {
          "applied": "Nastavení chytré karty použito.",
          "expertApplied": "Nastavení chytré karty Expert použito.",
          "recommendedApplied": "Doporučené nastavení chytré karty použito.",
          "compatibilityApplied": "Nastavení chytré karty pro kompatibilitu použito.",
          "resourceRegistered": "Zdroj chytré karty zaregistrován.",
          "cardAdded": "Karta RUBISE byla přidána do Přehledu.",
          "cardRemoved": "Karta vytvořená RUBISE byla odebrána.",
          "defaultHidden": "Výchozí karta alarmu Home Assistant skryta.",
          "defaultShown": "Výchozí karta alarmu Home Assistant zobrazena.",
          "noDuplicate": "Karta RUBISE Home Alarm už na tomto dashboardu existuje.",
          "notManaged": "Tuto kartu nevytvořilo RUBISE a automaticky se neodebere.",
          "manualFallback": "Automatické nastavení nebylo možné. Kartu můžete stále přidat ručně.",
          "notSafe": "Tento dashboard se nepodařilo bezpečně změnit, proto nebyly provedeny žádné automatické změny.",
          "reloadRequired": "Zaregistrováno",
          "copied": "Zkopírováno",
          "copyFailed": "Kopírování se nezdařilo.",
          "statusFailed": "Stav nastavení se nepodařilo zkontrolovat.",
          "actionFailed": "Akce nastavení chytré karty se nezdařila.",
          "ok": "Hotovo.",
          "registered": "Zdroj chytré karty zaregistrován.",
          "updated": "Zdroj chytré karty aktualizován.",
          "removed": "Karta vytvořená RUBISE byla odebrána.",
          "hidden": "Výchozí karta alarmu Home Assistant skryta.",
          "visible": "Výchozí karta alarmu Home Assistant zobrazena.",
          "notFound": "Nebyla nalezena žádná karta vytvořená RUBISE.",
          "addFailed": "Kartu RUBISE se nepodařilo přidat automaticky.",
          "manualRequired": "Nutné ruční nastavení.",
          "targetViewMissing": "Cílové zobrazení dashboardu nebylo nalezeno.",
          "entityNotFound": "Entita alarmu nebyla v registru entit nalezena.",
          "notManagedOrEdited": "Karta vytvořená RUBISE byla upravena nebo ji nebylo možné ověřit, proto nebyla automaticky odebrána.",
          "defaultNotHiddenCardMissing": "Výchozí karta nebyla skryta, protože se nejprve nepodařilo ověřit kartu RUBISE.",
          "invalidProfile": "Neznámý profil nastavení chytré karty."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Karta alarmu",
          "description": "Přizpůsobte kartu alarmu RUBISE a nastavení dashboardu na samostatné kartě Karta alarmu.",
          "open": "Otevřít Kartu alarmu"
        }
      },
      "guidedSetup": {
        "title": "Průvodce nastavením",
        "heading": "Spustit průvodce nastavením alarmu",
        "description": "Kdykoli zkontrolujte základní kontrolní seznam nastavení alarmu: uživatele, zóny, senzory, režimy zastřežení, oznámení, cíle akcí, historii a Chytrou kartu alarmu.",
        "run": "Spustit průvodce nastavením",
        "lastCompleted": "Naposledy dokončeno: {{time}}",
        "never": "nikdy"
      },
      "warnings": {
        "title": "Varování",
        "phoneDepartureReliability": "Upozornění na spolehlivost zastřežení při odchodu telefonu",
        "phoneDepartureReliabilityHelp": "Znovu zobrazí žlutou výstrahu při nastavení, pokud byla skryta na stránce zastřežení při odchodu telefonu.",
        "showPhoneDepartureReliabilityAgain": "Zobrazit upozornění znovu"
      },
      "storageHealth": {
        "status": "Stav",
        "needsAttention": "Vyžaduje pozornost",
        "schema": "Schéma",
        "issues": "Problémy",
        "validate": "Ověřit nyní",
        "notCommitted": "Nepotvrzeno",
        "classification": "Klasifikace",
        "lastMigration": "Poslední starší most",
        "committed": "Potvrzeno a ověřeno",
        "openRecovery": "Otevřít zálohu a obnovu",
        "downloadDiagnostics": "Stáhnout bezpečnou diagnostiku",
        "loadFailed": "Stav úložiště je dočasně nedostupný.",
        "description": "Ověření živého úložiště RUBISE pouze pro čtení. Ověření data nikdy nepřepisuje, neresetuje ani nemigruje.",
        "title": "Stav úložiště",
        "valid": "Platné",
        "recommended": "Doporučeno",
        "categories": {
          "access": "Přístup k úložišti",
          "integrity": "Integrita úložiště",
          "general": "Ověření úložiště",
          "schema": "Schéma nebo migrace",
          "orphaned": "Osiřelá nebo starší data"
        },
        "unknownIssue": "RUBISE našlo stav úložiště, který vyžaduje kontrolu.",
        "guidance": {
          "access": "Zkontrolujte oprávnění úložiště Home Assistant a volné místo na disku a poté ověřte znovu.",
          "orphaned": "Položku před vyřazením zkontrolujte. Neodebírejte živé úložiště jen podle jeho názvu.",
          "schema": "Vytvořte zálohu a před změnou nebo vyřazením úložiště zkontrolujte diagnostiku migrace.",
          "integrity": "Stáhněte bezpečnou diagnostiku a pokud ověření stále selhává, obnovte známou funkční zálohu.",
          "general": "Před změnami úložiště stáhněte bezpečnou diagnostiku a zkontrolujte podrobnosti ověření."
        },
        "retained": "Uchováno",
        "notPresent": "Není přítomno",
        "layout": "Rozvržení úložiště",
        "migrationRecovery": "Obnova před migrací",
        "removeMigrationRecovery": "Odebrat obnovu migrace",
        "removeRecoveryFailed": "Kopii pro obnovu migrace se nepodařilo odebrat.",
        "removeRecoveryPrompt": "Zadejte REMOVE MIGRATION RECOVERY pro trvalé odebrání uchované kopie pro obnovu před migrací.",
        "recoverAlarmState": "Obnovit stav alarmu",
        "recoverAlarmStateHelp": "Alarm je v přechodu zastřežení. Tímto se obnoví jeho časovač nebo dokončí vypršelý přechod; nikdy nezastřeží před uplynutím lhůty.",
        "transitionRecoveryFailed": "Stav alarmu se nepodařilo obnovit."
      },
      "navigation": {
        "interface": "Rozhraní",
        "label": "Části systému",
        "activitySaving": "Aktivita a ukládání",
        "securityRecovery": "Zabezpečení a obnova",
        "systemDiagnostics": "Systém a diagnostika"
      },
      "help": {
        "title": "Průvodce nastavením systému",
        "description": "Ovládací prvky rozhraní mění jen vzhled. Ovládací prvky ukládání a platformy ovlivňují chování na pozadí. Zabezpečení a obnova obsahuje chráněnou správu, zálohy, ověření úložiště a auditní záznamy. Diagnostika obsahuje informace o nastavení a běhu. Nastavení RF Bridge jsou nyní na kartě RF Bridge."
      },
      "subtitle": "Uspořádejte předvolby rozhraní, aktivitu a ukládání, zabezpečení a obnovu a diagnostické nástroje.",
      "sync": {
        "status": "Stav",
        "copyDiagnostics": "Kopírovat bezpečnou diagnostiku",
        "copied": "Zkopírováno",
        "connection": "Připojení",
        "states": {
          "synchronized": "Synchronizováno",
          "reconciling": "Synchronizuje se",
          "conflict": "Vyžaduje kontrolu",
          "stale": "Je nutná kontrola revize",
          "error": "Chyba synchronizace",
          "offline": "Offline"
        },
        "notAvailable": "Nedostupné",
        "reconcileNow": "Synchronizovat nyní",
        "keepLocal": "Ponechat místní úpravy",
        "lastChecked": "Poslední kontrola revize",
        "lastReconciled": "Poslední sladění",
        "title": "Synchronizace panelu",
        "revision": "Revize konfigurace",
        "conflictTitle": "Zjištěny externí změny",
        "discardLocal": "Zahodit místní úpravy a synchronizovat",
        "copyFailed": "Diagnostiku synchronizace se nepodařilo zkopírovat.",
        "conflictDescription": "Tento panel má neuložené úpravy. „Ponechat místní úpravy“ je přenese na novější konfiguraci ze serveru; „zahodit“ je odstraní.",
        "description": "Udržuje konfiguraci a živý stav alarmu aktuální bez opětovného načtení panelu a bez zahození místních úprav.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Přístup z aplikace RUBISE",
        "help": "Konfiguraci a Historii alarmu mohou otevřít jen profily správce RUBISE na aktivních osobních telefonech.",
        "allowUsers": "Povolit profilům Uživatel otevřít Konfiguraci",
        "usersHelp": "Správci mohou otevřít oba panely. Uživatelé na aktivních osobních telefonech mohou otevřít Konfiguraci. Hosté nikdy přístup nedostanou.",
        "configLockRecommendation": "Tím se uděluje plný přístup ke konfiguraci. K ochraně změn se doporučuje Zámek konfigurace. Hosté nikdy přístup nedostanou.",
        "allowUsersHistory": "Povolit profilům Uživatel otevřít Historii alarmu",
        "historyUsersHelp": "Vyžaduje zapnutou Historii alarmu. Přístup ke konfiguraci je oddělený. Hosté přístup nemají.",
        "options": {
          "all": "Přímý přístup",
          "elevation": "Vyžaduje potvrzení",
          "disabled": "Nepovoleno"
        },
        "optionDescriptions": {
          "all": "Povolené profily mohou otevřít přímo.",
          "elevation": "Potvrďte odemknutím telefonu nebo PIN správce.",
          "disabled": "Nepovoleno"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Před obnovením",
          "manual": "Ruční záloha",
          "recovery": "Záloha pro obnovu",
          "pre_import": "Před importem",
          "scheduled": "Plánovaná záloha"
        }
      },
      "pushServices": {
        "title": "Služby push",
        "description": "Jak se cloudová upozornění dostanou na telefony, když RUBISE není připojeno k Home Assistant. Každý telefon si vybírá v Nastavení > Pokročilé > Připravenost k doručování > Služba push. Upozornění jsou šifrována end-to-end bez ohledu na to, která služba je nese.",
        "saved": "Uloženo. Telefony si nyní mohou vybrat projekt Firebase této domácnosti.",
        "removed": "Odebráno. Telefony, které je používaly, přejdou na Jen místně, dokud si nevyberou jinou službu.",
        "updated": "Aktualizováno.",
        "service": {
          "rubiseCloud": "Cloud RUBISE",
          "homeFirebase": "Projekt Firebase této domácnosti",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Jen místně"
        },
        "homeFirebase": {
          "title": "Projekt Firebase této domácnosti",
          "description": "Home Assistant odesílá upozornění přes váš vlastní projekt Firebase, bez brány RUBISE mezi tím. Google je stále přenáší.",
          "project": "Projekt",
          "sender": "Odesílá jako",
          "remove": "Odebrat",
          "keyWarning": "Klíč servisního účtu může odesílat oznámení jako váš projekt. Home Assistant jej drží soukromě, nikdy jej znovu nezobrazí ani nezahrne do záloh.",
          "keyFile": "Klíč servisního účtu (JSON)",
          "clientFile": "google-services.json",
          "save": "Použít tento projekt"
        },
        "unifiedpush": {
          "title": "Povolit UnifiedPush",
          "description": "Telefony mohou používat distributora UnifiedPush, například ntfy, takže upozornění nepřenáší žádná služba Google. Jeho adresa musí používat https."
        },
        "phones": {
          "title": "Telefony",
          "unavailable": "v této domácnosti není k dispozici"
        },
        "errors": {
          "projectMismatch": "Tyto dva soubory patří k různým projektům Firebase.",
          "keyInvalid": "Toto není soubor klíče servisního účtu Firebase.",
          "clientInvalid": "Tento google-services.json neobsahuje aplikaci pro Android eu.rubise.homealarm.",
          "keyRefused": "Google tento klíč odmítl. Zkontrolujte, zda je stále aktivní a smí odesílat přes Firebase Cloud Messaging.",
          "googleUnreachable": "Google nemohl tento klíč ověřit, takže se nic nezměnilo. Zkontrolujte připojení Home Assistant k internetu a zkuste to znovu.",
          "failed": "Služby push se nepodařilo změnit. Zkuste to znovu.",
          "filesRequired": "Vyberte oba soubory.",
          "fileTooLarge": "Tyto soubory nejsou nikdy větší než 64 KB.",
          "notJson": "Jeden ze souborů není platný JSON."
        }
      },
      "safetyDisclaimer": "Bezpečnostní upozornění",
      "disclaimerAccepted": "Přijato {{date}} (verze {{version}})",
      "disclaimerNotAccepted": "Zatím nepřijato — zkontrolujte je v Nastavení › Opravy"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrované senzory RF, párování a diagnostika",
      "disabledNotice": "Integrovaný RF Bridge je vypnutý. Údaje registru a diagnostiku si zde můžete stále prohlížet, ale párování a akce živého příjmu zůstávají zablokovány, dokud jej nezapnete v Nastavení RF Bridge.",
      "refreshed": "Data RF Bridge obnovena.",
      "views": {
        "overview": "Přehled",
        "pairing": "Párování",
        "sensors": "Senzory",
        "importExport": "Import / export",
        "diagnostics": "Diagnostika",
        "help": "Nápověda",
        "settings": "Nastavení"
      },
      "navSections": "Části RF Bridge",
      "startPairing": "Zahájit párování",
      "refreshSensors": "Obnovit senzory",
      "exportSensors": "Exportovat senzory",
      "downloadDiagnostics": "Stáhnout diagnostiku",
      "openLiveView": "Otevřít živé zobrazení",
      "notices": {
        "liveOpened": "Aktivita senzorů naživo otevřena.",
        "liveEnabled": "Aktivita senzorů naživo zapnuta.",
        "livePaused": "Aktivita senzorů naživo pozastavena.",
        "liveClosed": "Aktivita senzorů naživo zavřena.",
        "liveRefreshed": "Aktivita senzorů naživo obnovena.",
        "pairingStarted": "Okno párování zahájeno{{suffix}}.",
        "manualCreated": "Ruční senzor vytvořen jako {{sensorId}}.",
        "metadataUpdated": "Metadata senzoru aktualizována.",
        "resetDone": "{{name}} bylo resetováno v režimu {{mode}}.",
        "codesUpdated": "Kódy aktualizovány.",
        "codesUpdatedResetRecommended": "Kódy aktualizovány. Při výrazných změnách podpisu se doporučuje reset učení.",
        "importFileLoaded": "Načten importní soubor {{name}}. Před použitím jej ověřte.",
        "invalidJson": "Vybraný soubor není platný JSON.",
        "chooseImportFile": "Nejprve vyberte importní soubor.",
        "importPreviewUpdated": "Náhled importu aktualizován.",
        "importComplete": "Import dokončen. Přidáno: {{added}}, nahrazeno: {{replaced}}, přeskočeno: {{skipped}}.",
        "noExistingSignatureMatch": "Žádná shoda se stávajícím podpisem",
        "exactSignatureMatch": "Přesný podpis již existuje{{suffix}}",
        "overlappingSignatureMatch": "Překrývající se podpis existuje{{suffix}}",
        "onSensor": " u {{name}}",
        "anomalyUpdated": "Anomálie aktualizována.",
        "anomaliesDismissed": "Anomálie zamítnuty.",
        "guidedPairingSaved": "Řízené párování uložilo {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} bylo odebráno z RF Bridge. Později to můžete obnovit.",
        "resetLearningTitle": "Resetovat učení",
        "resetLearningAndOverrideTitle": "Resetovat učení a zrušit přepsání",
        "resetLearningMessage": "Zachová vlastnictví a typ nastavený uživatelem, ale vymaže naučený provozní stav.",
        "resetLearningAndOverrideMessage": "Zachová vlastnictví, ale vymaže naučený provozní stav a přepsání typu uživatelem.",
        "deleteSensorTitle": "Smazat senzor",
        "deleteSensorMessage": "Smazat {{name}}? Tím se odebere spárovaný senzor a jeho naučený model.",
        "editCodesTitle": "Upravit spárované kódy",
        "editCodesMessage": "Změna spárovaných kódů může narušit rozpoznávání, zneplatnit naučené chování a může vyžadovat reset učení.",
        "editCodesAcknowledge": "Rozumím, že to může narušit rozpoznávání",
        "fullReplaceTitle": "Import s úplným nahrazením",
        "fullReplaceMessage": "Tím se aktuální sada senzorů nahradí importovanými senzory.",
        "replaceAll": "Nahradit vše",
        "replaceAllTyped": "NAHRADIT VŠE",
        "currentSensors": "Aktuální senzory: {{count}}",
        "currentSensors_one": "Aktuální senzory: {{count}}",
        "currentSensors_few": "Aktuální senzory: {{count}}",
        "incomingSensors": "Příchozí senzory: {{count}}",
        "incomingSensors_one": "Příchozí senzory: {{count}}",
        "incomingSensors_few": "Příchozí senzory: {{count}}",
        "replaceConflictsTitle": "Nahradit konfliktní senzory",
        "replaceConflictsMessage": "Tím se mohou přepsat stávající senzory, které sdílejí s importem překrývající se podpisy.",
        "applyImport": "Použít import",
        "sensorId": "ID senzoru: {{id}}",
        "type": "Typ: {{type}}",
        "signature": "Podpis: {{signature}}",
        "currentSignature": "Aktuální podpis: {{signature}}",
        "typeToContinue": "Pro pokračování zadejte {{value}}",
        "lifecycleDone": "Akce životního cyklu senzoru RF dokončena: {{action}}.",
        "lifecycleForget": "Zapomenout potlačení",
        "lifecycleIrreversibleMessage": "Tato akce nemůže automaticky obnovit předchozí konfiguraci RF.",
        "lifecyclePreviewFailed": "Náhled životního cyklu RF Bridge se nezdařil",
        "lifecyclePurge": "Trvale smazat konfiguraci",
        "lifecycleRestore": "Obnovit vypnuté",
        "lifecycleRestoreMessage": "Odvozené záznamy RUBISE se znovu vytvoří bez oprávnění ke spuštění.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Souhrn systému",
        "systemSummaryDescription": "Aktuální přehled RF Bridge a pokrytí rozpoznávání.",
        "pairedSensors": "Spárované senzory",
        "manualOverrides": "Ruční přepsání",
        "sensorsWithWarnings": "Senzory s varováním",
        "pairingStatus": "Stav párování",
        "pairingStatusDescription": "Aktuální stav párování a poslední výsledek.",
        "pairingIdle": "Párování nečinné",
        "recentActivitySnapshot": "Snímek nedávné aktivity",
        "recentActivityDescription": "Naposledy viděné senzory z poslední obnovy.",
        "noRecentActivity": "Žádný snímek nedávné aktivity",
        "liveViewHint": "Aktivitu senzorů v reálném čase sledujte v Senzory > Živé zobrazení.",
        "sensorHealth": "Stav senzorů / varování",
        "sensorHealthDescription": "Otevřít skupiny varování a senzory, které vyžadují kontrolu.",
        "diagnosticsHint": "Pokročilé podrobnosti o anomáliích a učení jsou v Diagnostice.",
        "quickActions": {
          "title": "Rychlé akce",
          "description": "Běžné akce údržby RF Bridge.",
          "pair": {
            "title": "Spárovat senzor",
            "description": "Otevřít okno párování a naučit nový senzor RF."
          },
          "sensors": {
            "title": "Zkontrolovat senzory",
            "description": "Vyhledávat, prohlížet a spravovat spárované senzory RF."
          },
          "importExport": {
            "title": "Záloha nebo obnovení",
            "description": "Exportovat spárované senzory RF nebo ověřit importní soubor."
          },
          "diagnostics": {
            "title": "Diagnostika",
            "description": "Zkontrolovat varování a stáhnout diagnostiku RF Bridge."
          }
        },
        "quickActionsDescription": "Běžné akce údržby RF Bridge.",
        "remaining": "zbývá {{seconds}} s",
        "status": {
          "title": "Stav RF Bridge",
          "description": "Aktuální přehled RF Bridge a pokrytí rozpoznávání."
        },
        "runtime": "Běh",
        "recentActivityCount": "Nedávná aktivita",
        "warnings": {
          "title": "Varování"
        },
        "recentActivity": {
          "title": "Snímek nedávné aktivity",
          "description": "Naposledy viděné senzory z poslední obnovy.",
          "emptyTitle": "Žádný snímek nedávné aktivity",
          "emptyDescription": "Aktivitu senzorů v reálném čase sledujte v Senzory > Živé zobrazení."
        },
        "noWarnings": "Žádná varování senzorů RF Bridge.",
        "warningGroups": {
          "mappingPending": "Otevřeno/zavřeno zatím není známo",
          "modeBlocked": "Zablokováno režimem",
          "suppressed": "Potlačeno",
          "needsReview": "Vyžaduje kontrolu",
          "noTriggerAnchor": "Chybí kotva spuštění",
          "anomaly": "Anomálie",
          "override": "Přepsání",
          "sliceEmpty": "Prázdný výřez",
          "codeEvidence": "Důkaz z kódů"
        }
      },
      "live": {
        "title": "Aktivita senzorů naživo",
        "description": "Zásahy senzorů v reálném čase, dokud je tento panel otevřený.",
        "emptyTitle": "Zatím žádná aktivita senzorů naživo",
        "emptyDescription": "Spusťte senzor, dokud je tento panel otevřený, a aktivita se zde objeví."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Stáhněte aktuální spárované senzory nebo snímek diagnostiky.",
        "exportSensors": "Exportovat senzory",
        "downloadDiagnostics": "Stáhnout diagnostiku",
        "importTitle": "Import",
        "importDescription": "Vyberte soubor JSON se senzory a před použitím jej ověřte.",
        "chooseJson": "Vybrat JSON se senzory",
        "validateImport": "Ověřit import",
        "previewTitle": "Náhled / použití",
        "previewDescription": "Zkontrolujte příchozí změny a vyberte, jak je použít.",
        "safe": "Bezpečné",
        "duplicates": "Duplicity",
        "conflicts": "Konflikty",
        "addSafe": "Přidat bezpečné",
        "replaceConflicts": "Nahradit konflikty",
        "fullReplace": "Úplné nahrazení",
        "fullReplaceWarning": "Úplné nahrazení odebere stávající senzory a nahradí je.",
        "applyImport": "Použít import",
        "noPreviewTitle": "Zatím žádný náhled importu",
        "noPreviewDescription": "Vyberte soubor a ověřte jej, aby se zobrazil náhled změn.",
        "table": {
          "nameId": "Název / ID",
          "type": "Typ",
          "action": "Akce",
          "reason": "Důvod"
        },
        "backup": {
          "title": "Záloha",
          "description": "Exportujte spárované senzory RF nebo stáhněte snímek diagnostiky."
        },
        "restore": {
          "title": "Obnovení",
          "description": "Vyberte soubor JSON se senzory a před použitím změn jej ověřte."
        },
        "noPreview": "Zatím žádný náhled importu."
      },
      "diagnostics": {
        "emptyTitle": "Není načtena žádná diagnostika",
        "emptyDescription": "Pomocí obnovení nebo stažení načtěte nejnovější snímek diagnostiky.",
        "snapshotSummary": "Souhrn snímku",
        "snapshotDescription": "Prostředí Home Assistant a součty snímku RF Bridge.",
        "generated": "Vygenerováno",
        "haVersion": "Verze HA",
        "python": "Python",
        "timeZone": "Časové pásmo",
        "totalSensors": "Senzorů celkem",
        "uniqueCodes": "Jedinečné kódy RF",
        "dominantCodes": {
          "title": "Převažující kódy RF"
        },
        "sensorSummary": "Souhrn diagnostiky senzorů",
        "sensorSummaryDescription": "Spárované senzory s aktuálními skupinami varování.",
        "anomalies": "Anomálie",
        "codeEvidence": "Důkaz z kódů",
        "sliceEmpty": "Prázdný výřez",
        "downloadTitle": "Stažení / surová diagnostika",
        "downloadDescription": "Stáhněte snímek nebo si prohlédněte surová data diagnostiky.",
        "downloadJson": "Stáhnout JSON diagnostiky",
        "rawJson": "Surový JSON diagnostiky",
        "snapshot": {
          "title": "Souhrn snímku"
        },
        "warnings": {
          "title": "Varování senzorů"
        },
        "dominantCodesDescription": "Nejčastěji pozorované kódy RF v aktuálním snímku diagnostiky.",
        "noDominantCodes": "V tomto snímku nejsou žádné převažující kódy RF.",
        "showingTopCodes": "Zobrazeny nejčastější kódy RF.",
        "anomalyReview": {
          "title": "Kontrola anomálií",
          "description": "Zkontrolujte kódy RF, které vypadají související se spárovanými senzory, ale nejsou důvěryhodnými kódy spuštění.",
          "empty": "Žádné nevyřešené anomálie RF.",
          "unresolved": "Nevyřešeno",
          "associated": "Přiřazeno",
          "dismissed": "Zamítnuto",
          "doesNotTrigger": "Nespouští alarm",
          "associateNonTriggering": "Přiřadit jako nespouštějící",
          "dismiss": "Zamítnout",
          "restore": "Obnovit",
          "unassociate": "Zrušit přiřazení",
          "markAsBattery": "Označit jako baterii",
          "markAsTamper": "Označit jako sabotáž",
          "autoEvidenceNote": "Automatický důkaz pouze označuje možné doprovodné nebo stavové kódy. Druh sabotáže nebo stavu je nutné potvrdit ručně nebo výslovným důkazem ze zařízení. RF Bridge nemůže zjistit slabou baterii.",
          "seenInLastActivations": "Viděno v {{count}} z posledních {{total}} přijatých aktivací",
          "seenInLastActivations_one": "Viděno v {{count}} z posledních {{total}} přijatých aktivací",
          "seenInLastActivations_few": "Viděno v {{count}} z posledních {{total}} přijatých aktivací"
        }
      },
      "detail": {
        "selectTitle": "Vyberte senzor",
        "selectDescription": "Vyberte senzor ze seznamu a zde si jej prohlédněte.",
        "summary": "Souhrn",
        "summaryDescription": "Spravujte identitu senzoru a metadata přepsání.",
        "name": "Název",
        "nameHelp": "Zobrazovaný název v panelu",
        "userTypeOverride": "Přepsání typu uživatelem",
        "userTypeOverrideHelp": "Volitelné ruční přepsání. Nechte nenastaveno, aby se zachovalo odvozené chování.",
        "useInferredType": "Použít odvozený typ",
        "sensorId": "ID senzoru",
        "effectiveType": "Účinný typ",
        "userType": "Typ (uživatel)",
        "inherited": "Zděděno",
        "inferredType": "Odvozený typ",
        "managedZone": "Spravovaná zóna",
        "managedOrigin": "Spravovaný původ",
        "confidence": "Spolehlivost",
        "created": "Vytvořeno",
        "saveChanges": "Uložit změny",
        "resetChanges": "Vrátit změny",
        "alarmRouting": "Směrování alarmu",
        "alarmRoutingDescription": "Jak je tento senzor aktuálně vyhodnocován postupem alarmu.",
        "alarmState": "Stav alarmu",
        "currentArmMode": "Aktuální režim zastřežení",
        "triggerPathNow": "Aktuální cesta spuštění",
        "blockReason": "Důvod blokace",
        "noTriggerContext": "Žádný aktivní kontext spuštění",
        "blocked": "Zablokováno",
        "notBlocked": "Neblokováno",
        "recognition": "Rozpoznávání",
        "recognitionDescription": "Aktuální oprávnění ke spuštění a stav rozpoznávání.",
        "recognitionMode": "Režim rozpoznávání",
        "triggerGate": "Brána spuštění",
        "totalAttempts": "Pokusů celkem",
        "recognizedBursts": "Rozpoznaná vysílání",
        "suppressionRatio": "Poměr potlačení",
        "lastSuppressedReason": "Poslední důvod potlačení",
        "triggerCapableCodes": "Kódy schopné spouštět",
        "triggerCapableHelp": "Kódy, které smějí tento senzor spouštět",
        "associatedOnlyCodes": "Jen přiřazené kódy",
        "associatedOnlyHelp": "Vlastněné kódy, které nejsou počátečními kotvami spuštění",
        "stateLearning": "Učení stavu",
        "stateLearningDescription": "Skupiny stavů dveří, významy a důkazy přechodů.",
        "stateKind": "Druh stavu",
        "learningStatus": "Stav učení",
        "semanticMapping": "Významové přiřazení",
        "mappingReady": "Přiřazení připraveno",
        "mappingSource": "Zdroj přiřazení",
        "transitions": "Přechody",
        "longIdleResolutions": "Řešení dlouhé nečinnosti",
        "bucketA": "Signál A",
        "bucketAHelp": "Aktuální skupina stavu A",
        "bucketB": "Signál B",
        "bucketBHelp": "Aktuální skupina stavu B",
        "seedBucketA": "Výchozí skupina A",
        "seedBucketAHelp": "Počáteční vzorky strany A při párování",
        "seedBucketB": "Výchozí skupina B",
        "seedBucketBHelp": "Počáteční vzorky strany B při párování",
        "noStateTitle": "Žádný trvalý model stavu",
        "noStateDescription": "Tento senzor aktuálně nezpřístupňuje trvalý model stavu.",
        "diagnosticsSummary": "Souhrn diagnostiky",
        "diagnosticsSummaryDescription": "Jednoduchý souhrn hlubších provozních signálů. Úplný rozpis je v Diagnostice.",
        "anomaliesDetected": "Zjištěné anomálie",
        "recognitionSuppressions": "Potlačení rozpoznávání",
        "sliceEmptyCount": "Počet prázdných výřezů",
        "advancedDiagnostics": "Pokročilá diagnostika",
        "availableInDiagnostics": "K dispozici v Diagnostice",
        "viewDiagnostics": "Zobrazit diagnostiku",
        "codes": "Kódy",
        "codesDescription": "Skupiny kódů vlastnictví a spuštění pouze pro čtení.",
        "primarySignatureCodes": "Primární kódy / podpis",
        "primarySignatureHelp": "Primární kotvy vlastnictví",
        "baseline": "Základ",
        "baselineHelp": "Vlastněné základní kódy",
        "triggerCapable": "Schopné spouštět",
        "triggerCapableInitialHelp": "Počáteční kotvy spuštění",
        "secondaryAssociated": "Sekundární / přiřazené",
        "secondaryAssociatedHelp": "Vlastněné kódy, které nespouštějí",
        "editPairedCodes": "Upravit spárované kódy",
        "actionsDescription": "Bezpečné, citlivé a nebezpečné úkony údržby.",
        "safe": "Bezpečné",
        "sensitive": "Citlivé",
        "dangerous": "Nebezpečné",
        "saveNameType": "Uložit název/typ",
        "resetLearning": "Resetovat učení",
        "resetLearningAndOverride": "Resetovat učení a zrušit přepsání",
        "deleteSensor": "Smazat senzor",
        "openClosedOverride": "Přepsání otevřeno / zavřeno",
        "needsBothSides": "Nejprve jsou potřeba obě strany dveří, A i B",
        "mappingConfidence": "Spolehlivost {{confidence}} – {{reason}}",
        "unmapped": "nepřiřazeno",
        "swap": "Prohodit",
        "automatic": "Automaticky",
        "lastSeen": "Naposledy viděno",
        "primaryCodes": "Primární kódy",
        "secondaryCodes": "Sekundární kódy",
        "acceptedValues": "Přijímané hodnoty"
      },
      "codeList": {
        "none": "Žádné",
        "codes": "Kódy",
        "copied": "Zkopírováno: {{title}}"
      },
      "signature": {
        "title": "Upravit spárované kódy",
        "warning": "Změny podpisu mohou narušit rozpoznávání, zneplatnit naučené chování a poté může být nutný reset učení.",
        "currentSignature": "Aktuální podpis",
        "currentBaseline": "Aktuální základ",
        "currentTriggerCodes": "Aktuální kódy schopné spouštět",
        "proposedSignature": "Navržený podpis",
        "added": "Přidáno",
        "removed": "Odebráno",
        "validation": "Ověření",
        "valid": "Podpis vypadá platně",
        "invalid": "Podpis nesmí být prázdný",
        "likelyConflicts": "Pravděpodobné konflikty",
        "exact": "přesný",
        "overlap": "překryv",
        "acknowledge": "Rozumím, že to může narušit rozpoznávání",
        "typeUpdate": "Pro pokračování zadejte UPDATE",
        "saveCodes": "Uložit kódy",
        "discardConfirm": "Zahodit neuložené změny podpisu?"
      },
      "time": {
        "never": "Nikdy",
        "none": "Žádné",
        "noRecentActivity": "Žádná nedávná aktivita",
        "justNow": "Právě teď",
        "secondsAgo": "před {{count}} s",
        "secondsAgo_one": "před {{count}} s",
        "secondsAgo_few": "před {{count}} s",
        "minutesAgo": "před {{count}} min",
        "minutesAgo_one": "před {{count}} min",
        "minutesAgo_few": "před {{count}} min",
        "hoursAgo": "před {{count}} h",
        "hoursAgo_one": "před {{count}} h",
        "hoursAgo_few": "před {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Otevřeno/zavřeno zatím není známo",
          "description": "Tento senzor ještě vyžaduje kontrolu, než RUBISE bude moci plně klasifikovat jeho aktivitu RF.",
          "effect": "Senzor může být rozpoznán, ale některému jeho chování se zatím nemusí důvěřovat.",
          "recommendedAction": "Otevřete Senzory a zkontrolujte přiřazení senzoru."
        },
        "modeBlocked": {
          "label": "Zablokováno režimem",
          "description": "Tento senzor má aktivitu, která je blokována pro jeden nebo více režimů alarmu.",
          "effect": "Aktivita může být ignorována v režimech, ve kterých senzor nesmí spouštět alarm.",
          "recommendedAction": "Zkontrolujte nastavení režimů senzoru a přiřazení zón."
        },
        "suppressed": {
          "label": "Potlačeno",
          "description": "Tento senzor má aktivitu, která je aktuálně potlačena bezpečnostními pravidly RF Bridge.",
          "effect": "Potlačená aktivita nebude povýšena na důvěryhodný spouštěč.",
          "recommendedAction": "Před změnou chování otevřete Diagnostiku a zkontrolujte nedávnou aktivitu RF."
        },
        "needsReview": {
          "label": "Vyžaduje kontrolu",
          "description": "Tento senzor má naučené chování nebo metadata, která by se měla zkontrolovat.",
          "effect": "RUBISE může dál fungovat, ale senzor nemusí být optimálně zařazen.",
          "recommendedAction": "Otevřete Senzory a potvrďte typ senzoru, místnost a chování spouštění."
        },
        "noTriggerAnchor": {
          "label": "Chybí kotva spuštění",
          "description": "RUBISE pro tento senzor neurčilo důvěryhodný kód RF schopný spouštět.",
          "effect": "Senzor možná nebude moci spustit alarm, dokud se nenaučí spolehlivý kód.",
          "recommendedAction": "Spusťte senzor běžným způsobem nebo jej spárujte znovu, aby se RUBISE mohlo naučit správný kód."
        },
        "common": {
          "whatItMeans": "Co to znamená:",
          "effect": "Dopad:",
          "recommendedAction": "Co dělat:"
        },
        "anomaly": {
          "label": "Anomálie",
          "description": "Tento senzor vysílá kódy RF, které neodpovídají jeho běžnému naučenému chování.",
          "effect": "Některé kódy mohou představovat sabotáž, obnovení, stav nebo signály specifické pro zařízení.",
          "recommendedAction": "Zkontrolujte Diagnostiku a rozhodněte, zda mají další kódy zůstat jen přiřazené, nebo být po opakovaných důkazech povýšeny."
        },
        "override": {
          "label": "Přepsání",
          "description": "Tento senzor má ruční nastavení, která přepisují naučené chování RF Bridge.",
          "effect": "Ruční volby mají přednost před automatickým učením.",
          "recommendedAction": "Pokud přepsání již není potřeba, senzor zkontrolujte."
        },
        "sliceEmpty": {
          "label": "Prázdný výřez",
          "description": "RUBISE nemohlo z nedávné aktivity RF odvodit užitečný výřez aktivace.",
          "effect": "Učení a diagnostika mohou mít pro tento senzor méně důkazů.",
          "recommendedAction": "Spusťte senzor znovu a pokud varování přetrvává, zkontrolujte Diagnostiku."
        },
        "codeEvidence": {
          "label": "Důkaz z kódů",
          "description": "Tento senzor má důkazy o kódech RF, které zatím nestačí k automatickému povýšení.",
          "effect": "RUBISE bude s kódem zacházet opatrně, dokud opakovaná aktivita nepotvrdí jeho roli.",
          "recommendedAction": "Senzor běžně používejte a posuďte, zda má kód zůstat jen přiřazený."
        }
      },
      "status": {
        "idle": "Nečinný",
        "success": "Úspěch",
        "failed": "Selhalo",
        "duplicate": "Duplicita",
        "latestOutcome": "Poslední výsledek párování",
        "warning": "Varování",
        "review": "Vyžaduje kontrolu",
        "confirm": "Potvrdit"
      },
      "warningFilters": {
        "override": "Přepsání",
        "mapping_pending": "Otevřeno/zavřeno zatím není známo",
        "suppressed": "Potlačeno",
        "mode_blocked": "Zablokováno režimem",
        "unresolved": "Nevyřešeno",
        "no_trigger_anchor": "Chybí kotva spuštění",
        "anomaly": "Anomálie",
        "needs_review": "Vyžaduje kontrolu",
        "slice_empty": "Prázdný výřez",
        "code_evidence": "Důkaz z kódů"
      },
      "sort": {
        "name": "Název",
        "activity": "Aktivita",
        "type": "Typ",
        "created": "Vytvořeno"
      },
      "sensors": {
        "description": "Vyhledávejte, filtrujte a prohlížejte spárované senzory.",
        "searchPlaceholder": "Hledat název, ID nebo kódy",
        "type": "Typ",
        "warning": "Varování",
        "sort": "Řazení",
        "liveViewOpen": "Živé zobrazení otevřeno",
        "resetFilters": "Obnovit filtry",
        "filtersActive": "Filtry aktivní",
        "clearFilters": "Vymazat filtry",
        "activeSearch": "Hledání: {{value}}",
        "activeType": "Typ: {{value}}",
        "activeWarning": "Varování: {{value}}",
        "noMatch": "Aktuálním filtrům neodpovídají žádné senzory",
        "noMatchDescription": "Zkuste vymazat hledání nebo filtry varování.",
        "backToSensors": "Zpět na senzory",
        "empty": {
          "title": "Zatím žádné spárované senzory RF",
          "description": "Zahajte párování a naučte nový senzor RF: dveře, PIR, dálkový ovladač nebo neznámý."
        },
        "details": {
          "triggerCapableCodes": "Kódy schopné spouštět",
          "triggerCapableDescription": "Kódy, kterým se důvěřuje při aktivaci tohoto senzoru RF.",
          "associatedCodes": "Přiřazené kódy, které nespouštějí",
          "associatedDescription": "Kódy související s tímto senzorem, například sabotáž, dohled, stav nebo neznámé sekundární signály. Alarm nespouštějí.",
          "unresolvedAnomalies": "Nevyřešené anomálie",
          "noAssociatedCodes": "Žádné přiřazené kódy, které nespouštějí.",
          "noUnresolvedAnomalies": "Žádné nevyřešené anomálie."
        },
        "lifecycleRemovedTitle": "Odebrané RF senzory",
        "lifecycleRemovedBody": "RF Bridge uchovává tyto záznamy, aby je bylo možné bezpečně obnovit. Obnovené senzory zůstanou zakázané.",
        "lifecycleSuppressedTitle": "Potlačené RF podpisy",
        "lifecycleSuppressedBody": "Zapomeňte potlačený podpis, aby bylo možné stejné RF zařízení znovu spárovat."
      },
      "pairing": {
        "control": "Ovládání párování",
        "controlDescription": "Zahajte okno párování a sledujte jeho aktuální stav.",
        "window": "Okno párování",
        "windowHelp": "Výchozí je {{defaultSeconds}} s. Pro jednu relaci můžete zvolit okno mezi {{minSeconds}} s a {{maxSeconds}} s.",
        "finalizing": "Dokončování – přijímání pozdních vysílání po dobu {{seconds}} s",
        "active": "Párování aktivní – zbývá {{remaining}} s z okna {{window}} s",
        "notRunYet": "Zatím nebylo spuštěno žádné párování.",
        "manualAdd": "Ruční přidání senzoru",
        "manualAddDescription": "Pouze pokročilá náhrada pro přidání senzoru přímo ze známých kódů.",
        "optionalDisplayName": "Volitelný zobrazovaný název",
        "typeOverride": "Přepsání typu",
        "unknownUnset": "Neznámé / nenastaveno",
        "signatureCodes": "Kódy podpisu",
        "signaturePlaceholder": "Jeden kód na řádek nebo oddělené čárkami",
        "signatureHelp": "Přidejte jen vlastněné kódy podpisu. ID senzoru se vytvoří automaticky.",
        "result": "Výsledek párování",
        "resultDescription": "Poslední výsledek párování a skupiny vlastněných kódů.",
        "diagnostics": "Diagnostika párování",
        "diagnosticsDescription": "Výběr vítěze a souhrn profilu párování.",
        "summaryMode": "Režim",
        "summaryWinnerReject": "Vítěz / zamítnutí",
        "summaryCoverage": "Pokrytí",
        "summaryMargin": "Rozdíl",
        "stateAnchorPrimaryCodes": "Primární kódy stavových kotev",
        "familyAuxiliaryCodes": "Pomocné kódy rodiny",
        "companionOnlyCodes": "Pouze doprovodné kódy",
        "rawPairingProfile": "Surový profil párování",
        "lastCreated": "Poslední párování vytvořilo {{sensor}}",
        "lastDuplicate": "Poslední párování odpovídalo stávajícímu senzoru.",
        "lastFailed": "Poslední párování selhalo: {{reason}}",
        "pairedWithAuxiliary": "Spárováno s pomocnými kódy",
        "pairedAsDoorFamilySensor": "Spárováno jako senzor rodiny dveří",
        "pairedAsSimpleSensor": "Spárováno jako jednoduchý senzor",
        "matchedExistingSensor": "Shoda se stávajícím senzorem {{sensor}}",
        "failedGeneric": "Párování selhalo.",
        "openSensor": "Otevřít senzor",
        "openExistingSensor": "Otevřít stávající senzor",
        "pairAnother": "Spárovat další",
        "openDiagnostics": "Otevřít diagnostiku",
        "title": "Spárovat senzor RF",
        "description": "Otevřete dočasné okno učení a spusťte jeden senzor RF.",
        "disabled": "Párování není k dispozici, dokud je RF Bridge vypnutý.",
        "status": {
          "idle": "Nečinný",
          "listening": "Naslouchá",
          "success": "Úspěch",
          "failed": "Selhalo",
          "duplicate": "Duplicita"
        },
        "profile": {
          "title": "Co párujete?",
          "auto": {
            "label": "Automaticky / chytré rozpoznání",
            "description": "RUBISE analyzuje aktivitu RF a samo určí nejvhodnější model senzoru. Toto je výchozí volba a u většiny senzorů funguje dobře."
          },
          "doorContact": {
            "label": "Dveřní / kontaktní senzor",
            "description": "Použijte pro senzory otevřeno/zavřeno, například dveře, okna, brány, šuplíky nebo kontaktní senzory. RUBISE před uložením jako důvěryhodného dveřního senzoru vyžaduje důkaz o obou stavech."
          },
          "pirMotion": {
            "label": "Pohybový senzor PIR",
            "description": "Použijte pro pohybové senzory. RUBISE očekává opakovanou aktivaci ve stylu pohybu bez trvalých stavů otevřeno/zavřeno."
          },
          "remoteOther": {
            "label": "Dálkový ovladač / tlačítko / jiné",
            "description": "Použijte pro dálkové ovladače, tlačítka paniky, zvonky, jednorázové senzory nebo neznámá zařízení RF. RUBISE to nebude brát jako dveřní/kontaktní senzor, pokud to později sami nezkontrolujete."
          }
        },
        "instructions": {
          "auto": "Použije stávající logiku automatického párování. Nejlepší, když si nejste jisti nebo když má senzor neobvyklé chování RF.",
          "doorContact": "U dveřních/kontaktních senzorů při párování proveďte 3 úplné cykly otevření/zavření. Mezi jednotlivými pohyby počkejte 2 až 3 sekundy, aby RUBISE mohlo stavy jasně oddělit.\n\nPříklad:\nOtevřít -> počkat 2–3 s -> Zavřít -> počkat 2–3 s -> Otevřít -> počkat 2–3 s -> Zavřít -> počkat 2–3 s -> Otevřít -> počkat 2–3 s -> Zavřít\n\nDveřní senzor nepárujte jen jedním pohybem. RUBISE potřebuje oba stavy, aby jej mohlo bezpečně používat jako dveřní/kontaktní senzor.",
          "pirMotion": "Během párování pohybový senzor několikrát spusťte. Pokud má senzor prodlevu, mezi spuštěními počkejte několik sekund.",
          "remoteOther": "Použijte pro dálkové ovladače, tlačítka, zvonky, tlačítka paniky nebo zařízení RF, která nepředstavují trvalý stav otevřeno/zavřeno."
        },
        "lastNeedsReview": "Poslední párování vyžaduje kontrolu: {{reason}}",
        "confirm": {
          "title": "Nalezen nový senzor RF",
          "detectedType": "Zjištěný typ",
          "expectedProfile": "Očekávaný profil",
          "triggerCapableCodes": "Kódy schopné spouštět",
          "nonTriggeringCodes": "Jen přiřazené kódy / kódy, které nespouštějí",
          "stateMapping": "Přiřazení stavu otevřeno/zavřeno",
          "warnings": "Varování"
        },
        "review": {
          "title": "Párování vyžaduje kontrolu"
        },
        "validation": {
          "autoMode": "Automatický režim zachoval stávající chování párování.",
          "guidedConfirmRequired": "Před uložením zkontrolujte zjištěný senzor RF.",
          "doorTwoStateConfirmed": "Párování dveří/kontaktu našlo důvěryhodné důkazy pro oba stavy.",
          "pirStatelessTriggerConfirmed": "Párování ve stylu pohybu našlo spolehlivý důkaz o spuštění.",
          "remoteStatelessTriggerConfirmed": "Párování dálkového ovladače/tlačítka našlo spolehlivý důkaz o spuštění.",
          "doorMissingSecondState": "Párování dveří je neúplné. RUBISE zjistilo jen jeden spolehlivý stav dveří, proto senzor neuložilo jako důvěryhodný dveřní/kontaktní senzor.",
          "doorSemanticMappingAmbiguous": "Přiřazení stavů dveří je nejednoznačné. Než tomuto dveřnímu/kontaktnímu senzoru začnete důvěřovat, potvrďte strany otevřeno/zavřeno.",
          "doorSecondSideOnlyAnomaly": "Druhá strana dveří se objevila jen jako anomálie nebo důkaz, který nespouští.",
          "doorNoTriggerAnchor": "Párování dveří nenašlo kód kotvy schopný spouštět.",
          "pirLooksTwoState": "Vypadá to spíše jako dveřní/kontaktní senzor než pohybový senzor PIR.",
          "pirNoReliableTrigger": "Párování PIR nenašlo spolehlivý kód spuštění.",
          "remoteLooksTwoState": "Vypadá to spíše jako dveřní/kontaktní senzor než dálkový ovladač/tlačítko.",
          "ownerConflict": "Párování našlo kódy, které zřejmě vlastní jiný senzor.",
          "duplicateSensor": "Párování odpovídalo stávajícímu senzoru.",
          "notEnoughEvidence": "Párování nezachytilo dostatek spolehlivých důkazů RF."
        },
        "actions": {
          "tryAgain": "Zkusit párování znovu",
          "saveAsUnknown": "Uložit jako neznámý senzor / senzor bez stavu",
          "saveForReview": "Uložit jen ke kontrole",
          "confirmSave": "Potvrdit uložení",
          "saveAsPirAnyway": "Přesto uložit jako PIR",
          "saveAsRemoteAnyway": "Přesto uložit jako dálkový ovladač/tlačítko"
        },
        "lastPendingConfirmation": "Poslední párování je připraveno k potvrzení: {{reason}}",
        "sharedCodesWarning": "Používá je také jiný senzor: {{codes}}. Tyto kódy tento senzor nikdy nespustí.",
        "openSettings": "Otevřít nastavení RF",
        "signalsHeard": "Zachycené signály: {{count}}",
        "failure": {
          "noSignal": "RUBISE nezachytil žádný signál. Zkontrolujte, zda je RF modul online, přesuňte senzor blíž a zkuste to znovu.",
          "tooFew": "RUBISE nezachytil dost zřetelných signálů. Aktivujte senzor 3krát nebo 4krát s odstupem několika sekund a zkuste to znovu."
        },
        "doorNow": {
          "question": "Jsou dveře právě teď otevřené, nebo zavřené?",
          "help": "RUBISE tak pozná, který signál znamená otevření, a zavření dveří nikdy nebude vypadat jako otevření.",
          "notSure": "Nevím jistě",
          "savedOpen": "Uloženo: dveře jsou otevřené.",
          "savedClosed": "Uloženo: dveře jsou zavřené."
        }
      },
      "actions": {
        "startPairing": "Zahájit párování",
        "openSensors": "Otevřít senzory",
        "openImportExport": "Otevřít import / export",
        "openDiagnostics": "Otevřít diagnostiku",
        "openLiveView": "Otevřít živé zobrazení",
        "openSystemSettings": "Otevřít nastavení RF Bridge",
        "openDiagnosticsFiltered": "Otevřít Diagnostiku",
        "openSensorsFiltered": "Otevřít Senzory",
        "openSensor": "Otevřít senzor",
        "dismissAllAnomalies": "Zamítnout všechny anomálie",
        "openSettings": "Otevřít nastavení"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Zpřístupnit binární senzory RF Bridge",
          "description": "Vytvoří entity binary_sensor v Home Assistant pro integrované senzory RF Bridge. Vypněte, pokud chcete, aby senzory RF spravovalo jen RUBISE interně.",
          "warningDuplicateAvoidance": "Senzory RF Bridge zůstávají spravovány na kartě RF Bridge tak či tak. Zpřístupnění vypněte, aby nevznikaly duplicitní řádky binary_sensor v Home Assistant."
        },
        "title": "Nastavení RF Bridge",
        "status": {
          "title": "Stav běhu",
          "description": "Stav pouze pro čtení: integrovaný běh, vysílání externích událostí pro kompatibilitu, spárované senzory a uchovaná vysílání."
        },
        "pairing": {
          "title": "Párování a uchovávání",
          "description": "Upravte okno učení, bezpečnostní dobu pro pozdní vysílání a kapacitu diagnostických vysílání."
        },
        "runtime": {
          "title": "Běh a externí integrace",
          "description": "Ovládejte integrovaný příjem, vysílání externích událostí pro kompatibilitu a volitelné entity Home Assistant."
        },
        "description": "Nastavte příjem integrovaného RF, vysílání externích událostí pro kompatibilitu, okna párování a kapacitu uchovávané diagnostiky."
      },
      "disabled": {
        "title": "RF Bridge je vypnutý",
        "description": "Uložené senzory RF a diagnostika zůstávají dostupné. Párování a živý příjem vyžadují zapnutí integrovaného běhu RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Slabá baterie",
        "tamper": "Sabotáž",
        "supervision": "Dohled",
        "status": "Stavový kód",
        "unknownSecondary": "Neznámý sekundární kód",
        "other": "Jiný kód",
        "associated": "Přiřazený kód",
        "trigger": "Kód spuštění",
        "unknownCompanion": "Neznámý doprovodný kód",
        "possibleCompanion": "Možný doprovodný kód",
        "possibleStatusCompanion": "Možný stavový / doprovodný kód",
        "possibleBatteryStatusCompanion": "Možný doprovodný kód baterie/stavu",
        "possibleTamperStatusCompanion": "Možný doprovodný kód sabotáže/stavu"
      },
      "help": {
        "actions": {
          "openPairing": "Otevřít Párování",
          "openSensors": "Otevřít Senzory",
          "openDiagnostics": "Otevřít Diagnostiku",
          "openSystem": "Otevřít Nastavení systému",
          "openImportExport": "Otevřít Import / export"
        },
        "registry": {
          "services": "Služby RF Bridge",
          "sensorTypes": "Spravované typy senzorů RF",
          "warningCategories": "Kategorie diagnostických varování",
          "compatibilityEvents": "Volitelné události pro kompatibilitu",
          "anomalyActions": "Dostupné akce kontroly anomálií",
          "pairingProfiles": "Profily párování podporované touto verzí"
        },
        "sections": {
          "setup": {
            "title": "Počáteční nastavení",
            "points": {
              "1": "Připojte a ověřte přijímač nebo most ESPHome v Home Assistant.",
              "2": "Zapněte Integrovaný RF Bridge v Nastavení systému.",
              "3": "Rozhodněte, zda se mají během migrace přijímat samostatné události pro kompatibilitu.",
              "4": "Nespouštějte duplicitní rozhodující postupy, které by přijímaly stejný snímek dvakrát.",
              "5": "Před zahájením párování otevřete Diagnostiku a ověřte, že pozorování přicházejí."
            },
            "summary": "Zapněte jeden rozhodující běh a ověřte čistý příjem RF.",
            "intro": "Začněte příjmem na hardwaru, poté zapněte integrovaného správce a teprve potom párujte senzory alarmu."
          },
          "pairing": {
            "title": "Průvodce párováním",
            "points": {
              "1": "Dveřní kontakt: začněte zavřený, spusťte párování dveřního kontaktu a poté jej několikrát otevřete a zavřete.",
              "2": "PIR: nechte jej ustálit, spusťte párování pohybového senzoru PIR a poté vyvolejte několik oddělených aktivací pohybu.",
              "3": "Dálkový ovladač: spusťte párování Dálkový ovladač / jiné a opakovaně stiskněte jen zamýšlené tlačítko.",
              "4": "Před potvrzením zkontrolujte primární spouštěcí kódy a sekundární/stavové důkazy.",
              "5": "Duplicitní podpis je odmítnut, protože jedna identita RF nemůže bezpečně patřit dvěma záznamům.",
              "6": "Pokud je zachycení zašuměné nebo nejednoznačné, zrušte a opakujte, místo abyste přiřazení vynucovali."
            },
            "summary": "Zachyťte záměrné, opakované fyzické akce v omezeném okně párování.",
            "intro": "Párujte po jednom zařízení v klidném prostředí RF a použijte odpovídající profil."
          },
          "anomalies": {
            "title": "Kontrola anomálií",
            "points": {
              "1": "Přiřazujte jen dobře pochopené důkazy o sabotáži, dohledu nebo stavu.",
              "2": "Zamítnutí skryje zkontrolovanou anomálii; neudělá z kódu kód schopný spouštět.",
              "3": "Přiřazení kódu zrušte, když pozdější důkazy ukážou, že k senzoru nepatří.",
              "4": "Po každé změně modelu zopakujte řízené testování."
            },
            "intro": "Anomálie jsou pozorování, která zatím spolehlivě nezapadají do naučeného modelu.",
            "summary": "Důkazy klasifikujte nebo zamítněte, aniž byste je omylem povýšili na spouštěč alarmu."
          },
          "troubleshooting": {
            "title": "Řešení potíží",
            "summary": "Závadu najděte postupnou kontrolou přenosu, vlastnictví, učení a zásad.",
            "points": {
              "1": "Žádná aktivita: ověřte napájení přijímače, protokoly, frekvenci, podporu protokolu, anténu a konfiguraci příjmu.",
              "2": "Párování nic nenachází: přibližte se, zvyšte počet záměrných opakování a omezte okolní provoz RF.",
              "3": "Duplicita odmítnuta: najděte stávajícího vlastníka místo vytváření druhého záznamu.",
              "4": "Rozpoznáno, ale bez alarmu: zkontrolujte oprávnění ke spuštění, stav zapnutí senzoru, zónu, režim a aktuální stav alarmu.",
              "5": "Špatný stav otevřeno/zavřeno: zopakujte čisté testování směru a zkontrolujte důkazy o přiřazení.",
              "6": "Příliš mnoho anomálií: než kódy ručně klasifikujete, zkontrolujte šum přijímače a umístění hardwaru."
            },
            "intro": "Začněte u přijímače a postupujte kupředu postupem, místo abyste měnili několik nastavení najednou."
          },
          "esphome": {
            "title": "Vztah k ESPHome",
            "points": {
              "1": "Použijte zdokumentovanou službu příjmu RF v RUBISE nebo podporovaný most událostí.",
              "2": "Tajné údaje držte v konfiguraci ESPHome/Home Assistant, nikdy v diagnostice ani exportech RF.",
              "3": "Vygenerované YAML ESPHome před nahráním ověřte a před zapnutím zón alarmu otestujte příjem."
            },
            "summary": "ESPHome může přenášet pozorování RF; rozpoznávání zůstává v pravomoci RUBISE.",
            "intro": "Přijímač ESPHome může zpřístupnit zachycená data Home Assistant a RUBISE, aniž by činil rozhodnutí o alarmu."
          },
          "what": {
            "title": "K čemu RF Bridge slouží",
            "summary": "Připojte běžné senzory na 433 MHz ke spravovanému postupu alarmu RUBISE.",
            "points": {
              "1": "Použijte jej pro kompatibilní dveřní kontakty, pohybové senzory PIR, dálkové ovladače a podobná jednosměrná zařízení RF.",
              "2": "RF je často bez ověření a jednosměrné. Berte jej jako vstup alarmu, ne jako důkaz identity.",
              "3": "RF Bridge nenahrazuje uživatele, zóny, režimy, Správce senzorů ani stavový automat alarmu."
            },
            "intro": "Integrovaný RF Bridge přijímá rádiová pozorování, seskupuje vysílání, rozpoznává spárovaná zařízení a vydává normalizovanou aktivitu senzorů."
          },
          "sensorManagement": {
            "title": "Správa senzorů RF",
            "points": {
              "1": "Záznam spárovaného senzoru RF ukládá metadata rozpoznávání a učení.",
              "2": "Záznam Správce senzorů řídí název, typ, stav zapnutí, zónu a chování alarmu.",
              "3": "Volitelný binary_sensor Home Assistant je pohodlná projekce, ne zdroj pravdy o RF.",
              "4": "Smazání nebo vypnutí jedné vrstvy neznamená, že byla odstraněna každá další vrstva."
            },
            "summary": "Znejte rozdíl mezi spárovanými záznamy RF, spravovanými senzory a entitami HA.",
            "intro": "Registr RF Bridge vlastní rádiovou identitu; Správce senzorů vlastní konfiguraci týkající se alarmu."
          },
          "edgeCases": {
            "title": "Důležité okrajové případy",
            "points": {
              "1": "Jedna fyzická akce obvykle vytvoří mnoho duplicitních snímků; potlačení vysílání se očekává.",
              "2": "Snímky o baterii nebo dohledu mohou přijít bez akce uživatele.",
              "3": "Ztracený snímek zavření může nechat promítnutý stav kontaktu zastaralý až do dalšího pozorování.",
              "4": "Dvěma zařízením s překrývajícími se identifikátory nelze přiřadit konfliktní vlastnictví.",
              "5": "Rušení, přehrání, interference nebo vybitá baterie mohou bránit spolehlivému příjmu."
            },
            "intro": "Jednoduchá zařízení RF mají skutečná omezení, která konfigurace úplně neodstraní.",
            "summary": "Počítejte s duplicitními snímky, zprávami o baterii, rušením a nejistotou stavu u jednosměrných zařízení."
          },
          "security": {
            "title": "Zabezpečení a soukromí",
            "points": {
              "1": "Dálkový ovladač ani senzor RF nepoužívejte jako jediný ověřovací faktor pro citlivé schválení odstřežení.",
              "2": "Používejte PIN, štítek nebo jiné spravované přístupové údaje běžným postupem schválení v RUBISE.",
              "3": "Nikdy nezveřejňujte surové kódy RF, přístupové údaje, PIN ani podpisy domácnosti na snímcích obrazovky nebo ve veřejných protokolech.",
              "4": "Omezte zpřístupnění událostí pro kompatibilitu a chraňte Home Assistant, MQTT, ESPHome a přístup k síti.",
              "5": "Mějte otestovanou zálohu a před důvěrou v nová přiřazení zkontrolujte neobvyklou aktivitu RF."
            },
            "intro": "Většina levných senzorů na 433 MHz neposkytuje silné ověření ani důvěrnost.",
            "summary": "Berte RF jako pozorovatelný a přehratelný vstup a citlivé důkazy držte mimo běžné rozhraní."
          },
          "frequency": {
            "title": "Kompatibilita 433 MHz",
            "summary": "Samotná frekvence nezaručuje kompatibilitu protokolu.",
            "points": {
              "1": "Před nákupem hardwaru ověřte frekvenci zařízení a místní rádiové předpisy.",
              "2": "Šifrované výrobky, výrobky s klouzavým kódem, obousměrné nebo proprietární výrobky se možná nepodaří naučit.",
              "3": "Dosah závisí na anténách, stěnách, rušení, bateriích a umístění přijímače."
            },
            "intro": "Přijímač musí podporovat modulaci a protokol, které fyzický senzor vysílá."
          },
          "zonesModes": {
            "title": "Zóny a režimy zastřežení",
            "points": {
              "1": "Po párování přiřaďte spravovaný senzor do zamýšlené zóny.",
              "2": "Záměrně zahrňte nebo vylučte tuto zónu v každém režimu zastřežení.",
              "3": "Celou cestu ověřte živou aktivitou a řízeným testem zastřežení."
            },
            "summary": "Rozpoznání proběhne první; důsledek určuje aktuální zásada alarmu.",
            "intro": "Platnou aktivaci RF může konfigurace zón a režimů záměrně zablokovat."
          },
          "architecture": {
            "title": "Jak se data dostanou do RUBISE",
            "intro": "RUBISE odděluje rádiový přenos od rozpoznávání a oprávnění alarmu.",
            "points": {
              "1": "Přijímač zachytí snímek a důvěryhodná integrace předá normalizované pozorování.",
              "2": "RF Bridge seskupuje opakované snímky do vysílání a přiřazuje je vlastněnému spárovanému senzoru.",
              "3": "Rozpoznaná událost vstoupí do Správce senzorů, kde se uplatní zásady zón a režimů.",
              "4": "Surové snímky RF nesmějí přímo vyvolávat přechody alarmu ani obcházet postup spravovaných senzorů."
            },
            "summary": "Přijímač do ESPHome nebo integrace, poté rozpoznávání, Správce senzorů a logika alarmu."
          },
          "testing": {
            "title": "Kontrolní seznam bezpečného testování",
            "points": {
              "1": "Ponechte alarm odstřežený a ověřte, že přijímač fyzické zařízení vidí.",
              "2": "Spárujte jedno zařízení a ověřte jeho název, typ a vlastnictví podpisu.",
              "3": "Pomocí živé aktivity vyzkoušejte každý zamýšlený stav nebo aktivaci pohybu.",
              "4": "Ověřte, že doprovodný/stavový provoz není označen jako schopný spouštět.",
              "5": "Přiřaďte správnou zónu a ověřte její zahrnutí do zamýšleného režimu zastřežení.",
              "6": "Proveďte řízený test zastřežení s připravenou oprávněnou metodou odstřežení."
            },
            "intro": "Samotné úspěšné zachycení rádiového signálu není kompletní test alarmu.",
            "summary": "Ověřujte příjem, rozpoznávání, zásady a chování alarmu po jedné vrstvě."
          },
          "diagnostics": {
            "title": "Diagnostika a varování",
            "points": {
              "1": "„Otevřeno/zavřeno zatím není známo“ a chybějící kotva spuštění značí neúplné učení.",
              "2": "Zablokováno režimem znamená, že rozpoznání uspělo, ale zásada alarmu zabránila spuštění.",
              "3": "Potlačeno obvykle značí duplicitní vysílání nebo doprovodný provoz, který nespouští.",
              "4": "Vyžaduje kontrolu, anomálie a důkazy z kódů vyžadují záměrný výklad člověkem.",
              "5": "Stáhněte diagnostiku pro podporu, ale se souborem zacházejte jako s citlivými metadaty domácnosti."
            },
            "summary": "Čtěte důkazy, potlačení a blokace zásad, aniž by se odhalovaly surové signály domácnosti.",
            "intro": "Diagnostika vysvětluje kvalitu rozpoznávání a proč se pozorování stalo či nestalo aktivací."
          },
          "sensorBehavior": {
            "title": "Chování senzoru a učení",
            "points": {
              "1": "Primární kódy určují důkaz o aktivaci naučený při záměrném párování.",
              "2": "Sekundární kódy mohou představovat baterii, sabotáž, dohled, stav nebo neznámý doprovodný provoz.",
              "3": "Učení se zlepšuje s čistými opakovanými pozorováními v reálném provozu.",
              "4": "Učení resetujte jen tehdy, když jsou důkazy zastaralé nebo si to vyžádá záměrná změna hardwaru."
            },
            "summary": "Opakovaná pozorování oddělují důkazy o spuštění od provozu baterie, sabotáže a dohledu.",
            "intro": "Mnoho senzorů RF vysílá několik souvisejících kódů; ne každý vlastněný kód má aktivovat alarm."
          },
          "doorMapping": {
            "title": "Přiřazení otevřeno a zavřeno u dveří",
            "summary": "Stav dveří potřebuje věrohodný důkaz o směru.",
            "points": {
              "1": "Při párování použijte záměrné cykly otevření a zavření a nehýbejte jinými zařízeními RF.",
              "2": "„Otevřeno/zavřeno zatím není známo“ znamená, že RUBISE senzor rozpozná, ale neví, který signál znamená otevření.",
              "3": "Stavové přiřazení ručně nevynucujte z jediného pozorování.",
              "4": "Než se spolehnete na historii otevřeno/zavřeno, vyzkoušejte oba přechody v živé aktivitě."
            },
            "intro": "Spárovaný kontakt lze rozpoznat dříve, než RUBISE spolehlivě ví, které pozorování znamená otevřeno nebo zavřeno."
          },
          "importExport": {
            "title": "Import, export a obnova",
            "summary": "Změny registru před použitím ověřte.",
            "points": {
              "1": "Před významnou údržbou registru RF exportujte.",
              "2": "Import ověřte a zkontrolujte bezpečné, duplicitní a konfliktní podpisy.",
              "3": "Přidání jen bezpečných položek je opatrná výchozí volba; nahrazení konfliktů a úplné nahrazení vyžadují promyšlenou kontrolu.",
              "4": "Importy nenahrazují řízený fyzický test po obnovení."
            },
            "intro": "Exporty uchovávají konfiguraci spárovaných senzorů pro migraci a obnovu; importy mohou být v rozporu se stávajícím vlastnictvím."
          },
          "binarySensors": {
            "title": "Volitelné binární senzory Home Assistant",
            "points": {
              "1": "Tyto entity zrcadlí stav spravovaných senzorů RF a jsou volitelné.",
              "2": "Jejich vypnutí nevypne interní rozpoznávání RF v RUBISE.",
              "3": "Promítnutou entitu nepřivádějte zpět do RUBISE jako duplicitní zdroj alarmu."
            },
            "intro": "RUBISE může pro integrované senzory RF vytvářet entity binary_sensor v HA.",
            "summary": "Zpřístupněte rozpoznané stavy pro dashboardy a automatizace, aniž by vznikla druhá cesta alarmu."
          },
          "triggerAuthority": {
            "title": "Vlastnictví a oprávnění ke spuštění",
            "points": {
              "1": "Párování dokazuje, že kódy patří k jednomu záznamu senzoru RF.",
              "2": "Kódy schopné spouštět jsou užší podmnožina podložená důkazem o aktivaci.",
              "3": "Doprovodné kódy, které nespouštějí, mohou aktualizovat diagnostiku, aniž by vyvolaly aktivaci.",
              "4": "Stav zapnutí senzoru, zahrnutí zóny, režim zastřežení, vyřazení a stav alarmu stále platí."
            },
            "summary": "Rozpoznaný kód automaticky nemá oprávnění spouštět.",
            "intro": "Přiřazení neuděluje oprávnění ke spuštění. RUBISE vyžaduje výslovný naučený důkaz o spuštění a běžnou zásadu alarmu."
          },
          "compatibility": {
            "title": "Externí události pro kompatibilitu",
            "summary": "Publikujte ověřenou aktivitu integrovaného RF pro automatizace a další integrace.",
            "points": {
              "1": "Vysílání zapněte jen tehdy, když důvěryhodná automatizace nebo integrace potřebuje veřejnou smlouvu událostí.",
              "2": "Názvy událostí zůstávají stabilní: rf_bridge_burst, rf_bridge_frame, senzor, baterie a výsledky párování.",
              "3": "Každá vyslaná událost nese značky integrovaného původu a normalizovaná pole.",
              "4": "Hodnoty RF a identifikátory senzorů berte jako soukromou telemetrii domácnosti."
            },
            "intro": "Externí události pro kompatibilitu jsou volitelné události jen pro výstup. RUBISE nikdy nepovažuje externě vyvolané události rf_bridge_* za příjem RF."
          },
          "advanced": {
            "title": "Pokročilý režim a přehled služeb",
            "points": {
              "1": "Služby použijte pro řízený příjem, párování, export/import, oznámení při spuštění a reset učení.",
              "2": "Volání služeb stále ověřují data a procházejí správcem RF Bridge.",
              "3": "Podpisy ručně neupravujte, pokud jste fyzické chování nezachytili a neověřili."
            },
            "summary": "Nízkoúrovňové nástroje používejte jen tehdy, když běžný řízený postup nestačí.",
            "intro": "Pokročilý režim odhaluje ovládací prvky pro důkazy a údržbu; neuvolňuje bezpečnostní pravidla alarmu."
          }
        },
        "backToOverview": "Zpět na přehled",
        "context": {
          "what": {
            "title": "S RF Bridge začínáte?",
            "description": "Před párováním si projděte architekturu, počáteční nastavení a bezpečnostní hranice."
          },
          "openGuide": "Otevřít související průvodce",
          "diagnostics": {
            "title": "Z varování dělejte bezpečné kroky",
            "description": "Používejte důkazy a kontrolu anomálií, aniž byste povyšovali nejisté kódy RF."
          },
          "pairing": {
            "title": "Párujte podle promyšleného testovacího postupu",
            "description": "Podívejte se na kroky párování pro jednotlivé senzory, očekávané zachycení a řešení duplicit."
          },
          "sensorManagement": {
            "title": "Pochopte vlastnictví a oprávnění ke spuštění",
            "description": "Zjistěte, v čem se liší spárované záznamy, spravované senzory, zóny, režimy a volitelné entity HA."
          },
          "importExport": {
            "title": "Zálohujte bez importu nebezpečných konfliktů",
            "description": "Projděte si ověření, strategie sloučení a obsah exportu RF."
          },
          "settings": {
            "title": "Nastavte integrovaný běh",
            "description": "Na tomto samostatném zobrazení nastavení zapněte zpracování RF, události pro kompatibilitu, entity Home Assistant a uchovávání párování."
          }
        },
        "safetyTitle": "Bezpečnostní hranice",
        "snapshot": {
          "paired": "Spárované senzory RF",
          "binarySensors": "Binární senzory HA",
          "runtime": "Integrovaný běh",
          "compatEvents": "Vysílání starších událostí",
          "bursts": "Uložená diagnostická vysílání",
          "externalEvents": "Kompatibilita samostatných událostí"
        },
        "jumpLabel": "Přejít na část nápovědy RF Bridge",
        "title": "Průvodce nastavením a bezpečností RF Bridge",
        "snapshotTitle": "Snímek aktuální instalace",
        "loadFailed": "Zobrazení Nápovědy se nepodařilo načíst.",
        "snapshotUnavailableHelp": "Průvodce zůstává dostupný. Provozní metadata se nepodařilo načíst a žádné chování RF nebylo změněno.",
        "snapshotDescription": "Počty a přepínače z aktuálního registru RF Bridge bezpečné z hlediska soukromí. Surové kódy RF se zde nikdy nezobrazují.",
        "failureIsolation": "Párování RF Bridge, rozpoznávání ani provoz alarmu tím nejsou dotčeny. Zkuste průvodce načíst znovu nebo pokračujte na jiných kartách.",
        "description": "Zjistěte, jak se zařízení na 433 MHz dostávají do RUBISE, jak bezpečně párovat senzory, jak číst diagnostiku a jak testovat bez oslabení ochrany alarmu.",
        "safetySummary": "Surové snímky RF nesmějí obejít správce párování a rozpoznávání RF Bridge. Párování určuje vlastnictví; běžné kontroly Správce senzorů, zón, režimů a alarmu stále rozhodují, zda událost může spustit alarm.",
        "loading": "Načítání průvodce RF Bridge…",
        "snapshotUnavailable": "Živý snímek RF Bridge není k dispozici",
        "eventsOutputOnly": "Tyto události jsou pouze odchozí. RUBISE nereaguje na události rf_bridge_* vyvolané jinými systémy.",
        "eventField": "Pole",
        "eventFieldType": "Typ",
        "eventFieldRequired": "Povinné"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Jeden z těchto kódů RF již patří jinému senzoru, proto nebyl uložen. Otevřete tento senzor, nebo spárujte znovu."
      }
    },
    "esphome": {
      "title": "Správce ESPHome",
      "yamlBuilder": "Generátor YAML",
      "devices": "Spravovaná zařízení",
      "managedDevices": "Spravovaná zařízení ESPHome",
      "discoveryResults": "Výsledky zjišťování",
      "relay": "Relé",
      "stateChecker": "Kontrola stavu",
      "alarmPanel": "Ovládací panel alarmu",
      "manager": {
        "intro": "Přidejte zařízení ESPHome, která jsou již připojena k Home Assistant, přiřaďte jim roli v RUBISE Home Alarm a prohlédněte si služby specifické pro roli, které se pro ně vytvářejí.",
        "discoveryHint": "Zjišťování je na výběr. Zjištěná zařízení se nikdy nespravují, dokud je nepřidáte.",
        "discovering": "Zjišťování…",
        "discover": "Zjistit ESPHome",
        "reloadBridge": "Znovu načíst most",
        "addManually": "Přidat ručně",
        "noManagedDevices": "Zatím žádná spravovaná zařízení ESPHome. Použijte zjišťování nebo přidejte zařízení ručně.",
        "discoveryIntro": "Zařízení ESPHome se zjišťují z registrů zařízení/entit Home Assistant. Odhad role je opatrný; před uložením roli zkontrolujte nebo přepište.",
        "noDiscoveryResults": "Nebyla nalezena žádná zařízení ESPHome. Zařízení můžete stále přidat ručně podle předpony uzlu/služby ESPHome.",
        "availableEntities": "Dostupné entity",
        "alreadyManaged": "Již spravováno",
        "addDevice": "Přidat spravované zařízení ESPHome",
        "editDevice": "Upravit spravované zařízení ESPHome",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostika",
            "refresh": "Obnovit stav",
            "openBuilder": "Otevřít generátor firmwaru",
            "openStage2": "Otevřít firmware fáze 2",
            "reviewUnprotected": "Zkontrolovat nechráněný režim"
          },
          "permission": {
            "enabled": "Zapnuto",
            "disabled": "Vypnuto",
            "unknown": "Neověřeno"
          },
          "registration": {
            "ready": "Zaregistrováno",
            "unknown": "Neověřeno",
            "pending": "Čeká registrace"
          },
          "labels": {
            "readinessReason": "Připravenost",
            "actionRegistration": "Požadované akce",
            "haPermission": "Oprávnění akcí HA",
            "lastManifest": "Poslední manifest firmwaru"
          },
          "stage": "fáze {{stage}}",
          "grow": {
            "ready": "Inicializováno",
            "unknown": "Neověřeno",
            "failed": "Inicializace selhala"
          },
          "methods": {
            "unknown": "Neoznámeno",
            "enhanced_github": "Rozšířené přes GitHub",
            "native_two_flash": "Nativní dvě nahrání",
            "unprotected_native": "Nechráněné nativní",
            "enhanced_local_copy": "Rozšířené z místní kopie"
          },
          "notObserved": "Nepozorováno",
          "readiness": {
            "unknown": "Připravenost neznámá"
          },
          "refreshing": "Obnovování stavu otisků prstů…",
          "statusRefreshed": "Připravenost otisků prstů obnovena.",
          "title": "Zabezpečení a připravenost otisků prstů",
          "openingBuilder": "Otevírá se propojená definice firmwaru…",
          "statusRefreshFailed": "Připravenost otisků prstů se nepodařilo obnovit.",
          "builderUnavailable": "K této čtečce není propojena žádná přesná definice generátoru YAML.",
          "help": "Správce ESPHome spravuje firmware a fyzické zabezpečení modulu. Správce přístupových údajů spravuje vazby uživatelů a registraci."
        },
        "modern": {
          "notLinked": "Nepropojeno",
          "relayTransport": {
            "healthy": "V pořádku",
            "disconnected": "Odpojeno",
            "unknown": "Nepozorována žádná zkouška",
            "transport_unconfirmed": "Přenos nepotvrzen",
            "application_error": "Trasa Home Alarm není k dispozici"
          },
          "groups": {
            "credential_reader": "Čtečky přístupových údajů",
            "relay": "Relé",
            "alarm_panel": "Ovládací panely alarmu",
            "other": "Další zařízení",
            "state_checker": "Kontroly stavu"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Nedostupné",
            "waiting": "Čeká se"
          },
          "actions": {
            "details": "Podrobnosti",
            "copy": "Kopírovat",
            "testReader": "Vyzkoušet čtečku",
            "more": "Další akce",
            "toggle": "Zapnout nebo vypnout {{name}}"
          },
          "sections": {
            "removed": "Odebraná zařízení",
            "suppressed": "Potlačená zjištění"
          },
          "discovery": {
            "reachable": "Dosažitelné",
            "unknownRole": "Role neznámá",
            "prefixConflict": "Konflikt předpony",
            "noLiveEntities": "Žádné živé entity",
            "addressConflict": "Konflikt adresy HA",
            "resolveFirst": "Nejprve vyřešte v HA",
            "cleanupCandidate": "Kandidát na vyčištění v HA",
            "identityChanged": "Identita uzlu se změnila",
            "conflictHelp": "RUBISE jej automaticky znovu nepropojí. Nejprve v Home Assistant vyřešte konfliktní záznam ESPHome."
          },
          "drawer": {
            "overview": "Přehled",
            "diagnostics": "Diagnostika",
            "entities": "Entity",
            "services": "Služby",
            "navigation": "Podrobnosti zařízení"
          },
          "labels": {
            "role": "Role",
            "state": "Stav",
            "origin": "Původ",
            "availability": "Dostupnost",
            "entities": "Entity",
            "services": "Služby",
            "node": "Uzel ESPHome",
            "lastEvent": "Poslední událost",
            "lastProbe": "Poslední zkouška",
            "haDevice": "Zařízení Home Assistant",
            "capabilities": "Schopnosti",
            "profile": "Profil role",
            "probeResult": "Výsledek zkoušky",
            "readerChannel": "Kanál čtečky",
            "relayTransport": "Přenos relé",
            "credentialClass": "Třída přístupového údaje",
            "inputs": "Vstupy přístupových údajů",
            "lastActivity": "Poslední bezpečná aktivita",
            "lastProbeSuccess": "Poslední úspěšná zkouška",
            "bootAnnouncement": "Oznámení při spuštění",
            "transport": "Přenos Native API",
            "synchronization": "Synchronizace stavu",
            "pendingReboot": "Důvod čekajícího restartu",
            "recoveryLevel": "Úroveň odkladu obnovy"
          },
          "manual": "Ručně",
          "deviceCountOne": "1 zařízení",
          "deviceCount": "Zařízení: {{count}}",
          "deviceCount_one": "{{count}} zařízení",
          "deviceCount_few": "{{count}} zařízení",
          "unknownNode": "Neznámý uzel",
          "outgoingServices": "Home Assistant do ESPHome",
          "navigation": "Zobrazení Správce ESPHome",
          "incomingServices": "ESPHome do Home Alarm",
          "health": {
            "online": "Připojeno k Home Assistant.",
            "fingerprintReady": "Čtečka otisků prstů je připravena.",
            "disabled": "Zařízení je v RUBISE vypnuté.",
            "waiting": "Čeká se na stav propojené entity.",
            "fingerprintAction": "Zabezpečení otisků prstů vyžaduje pozornost.",
            "firmwareAction": "Firmware otisků prstů vyžaduje pozornost.",
            "unavailable": "Aktuálně není dostupná žádná propojená entita."
          },
          "subtitle": "Spravovaných zařízení: {{count}}",
          "subtitle_one": "{{count}} spravované zařízení",
          "subtitle_few": "{{count}} spravovaná zařízení",
          "copied": "Zkopírováno do schránky.",
          "sectionHelp": {
            "removed": "Vyloučeno ze zjišťování.",
            "discovered": "Kandidáti nalezení v Home Assistant.",
            "suppressed": "Automatické opětovné zjišťování je zablokováno."
          },
          "entitySummary": "Propojených entit Home Assistant: {{count}}",
          "entitySummary_one": "{{count}} propojená entita Home Assistant",
          "entitySummary_few": "{{count}} propojené entity Home Assistant",
          "notObserved": "Od restartu nepozorováno",
          "noEntities": "Nejsou propojeny žádné entity Home Assistant.",
          "serviceCount": "Příchozích: {{incoming}} · odchozích: {{outgoing}}",
          "copyFailed": "Nepodařilo se zkopírovat do schránky.",
          "noOutgoingServices": "Pro tuto roli nejsou žádné odchozí služby.",
          "noIncomingServices": "Pro tuto roli nejsou žádné příchozí služby.",
          "noFingerprint": "Tato čtečka neoznamuje schopnost otisků prstů.",
          "noReaderDiagnostics": "Pro tuto roli zařízení nejsou k dispozici žádné diagnostické údaje čtečky.",
          "bootAnnouncement": {
            "pending": "Čeká",
            "received": "Přijato"
          },
          "synchronization": {
            "pending": "Čeká",
            "ready": "Připraveno",
            "unavailable": "Nedostupné",
            "unknown": "Nepozorováno"
          },
          "transportHealthySyncUnavailable": "Přenos je v pořádku, synchronizace stavu není dostupná.",
          "form": {
            "role": "Role",
            "chooseRole": "Vyberte roli",
            "deviceLabel": "Popisek zařízení",
            "haDeviceId": "ID zařízení HA",
            "noBuilderLink": "Bez propojení s generátorem",
            "bridgeBehavior": "Chování mostu",
            "credentialReader": "Čtečka přístupových údajů",
            "entityIds": "ID propojených entit",
            "suggestedRole": "Navrhovaná role: {{role}}.",
            "node": "Uzel ESPHome / předpona služby",
            "builderModule": "Propojený modul generátoru YAML",
            "deviceLabelHelp": "Popisný název zobrazený jen v Home Alarm.",
            "roleRequired": "Před uložením vyberte roli spravovaného zařízení.",
            "nodeHelp": "Používá se k sestavení názvů služeb, například node_alarm_state_update.",
            "roleHelp": "Určuje vytvářený profil příchozích a odchozích služeb.",
            "haDeviceIdHelp": "Volitelné ID zařízení z registru. Zjišťování je vyplní automaticky, pokud je k dispozici.",
            "entityIdsHelp": "Volitelné entity oddělené čárkami, používané pro kontext a budoucí odvozování schopností.",
            "builderModuleHelp": "Pouze volitelný vztah. YAML z generátoru a správa živého zařízení zůstávají nezávislé.",
            "bridgeBehaviorHelp": "Příchozí služby ESPHome pro zastřežení a odstřežení používají běžnou cestu alarmu Home Assistant se zadaným kódem nebo PIN. Nikdy neobcházejí kontrolu PIN ani zámek po chybách."
          },
          "purge": {
            "title": "Trvale odstranit {{name}}",
            "resetSecurity": "Resetovat zabezpečení modulu",
            "keepSecurityHelp": "Bez tohoto resetu zůstane modul uzamčený. RUBISE si ponechá jeho heslo, takže modul lze znovu přidat.",
            "deleteSlot": "Smazat jeden slot šablony",
            "deleteAll": "Smazat všechny šablony otisků prstů",
            "warning": "Trvale smazat tuto konfiguraci ESPHome. Přístupové údaje otisků prstů této inkarnace se okamžitě zruší. Úklid hardwaru proběhne hned, kdykoli je to možné, a u přesně vyřazeného zařízení zůstane čekat, pokud je offline."
          },
          "confirm": {
            "restore": "Obnovit {{name}}?",
            "rediscovery": "Povolit opětovné zjišťování {{name}}?",
            "remove": "Odebrat {{name}} ze Správce ESPHome? Jeho služby RUBISE a odvozená oprávnění přístupových údajů budou zrušeny, ale historie se zachová a zařízení lze obnovit vypnuté."
          },
          "feedback": {
            "reloaded": "Most ESPHome znovu načten.",
            "purged": "Spravované zařízení ESPHome trvale odstraněno.",
            "enabled": "Zařízení zapnuto a most znovu načten.",
            "disabled": "Zařízení vypnuto a most znovu načten.",
            "rediscoveryAllowed": "Automatické opětovné zjišťování je opět povoleno.",
            "saved": "Spravované zařízení ESPHome uloženo a most znovu načten.",
            "discoveryFound": "Zjišťování našlo kandidátů na zařízení ESPHome: {{count}}.",
            "discoveryFound_one": "Zjišťování našlo {{count}} kandidáta na zařízení ESPHome.",
            "discoveryFound_few": "Zjišťování našlo {{count}} kandidáty na zařízení ESPHome.",
            "excluded": "Spravované zařízení ESPHome vyloučeno a most znovu načten.",
            "restored": "Spravované zařízení ESPHome obnoveno ve vypnutém stavu.",
            "operationFailed": "Operace Správce ESPHome nebyla dokončena. Před dalším pokusem obnovte stav zařízení.",
            "partialFailure": "Konfigurace byla uložena, ale navazující operace stále čeká nebo selhala. Zkontrolujte stav zařízení a zkuste to znovu."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Oprávnění akcí HA",
            "expectedFirmware": "Očekávaný firmware",
            "observedFirmware": "Pozorovaný firmware",
            "connection": "Určené připojení",
            "connectionEvidence": "Důkaz o připojení",
            "lastIngressResult": "Poslední výsledek příjmu",
            "actionRegistered": "Akce RF zaregistrována",
            "lastIngress": "Poslední přijatý příjem RF",
            "ingressCounts": "Příjem přijatý / akceptovaný / odmítnutý"
          },
          "actions": {
            "regenerateV3": "Vygenerovat nový firmware",
            "openBuilder": "Otevřít generátor firmwaru relé"
          },
          "health": {
            "applicationError": "Okruh přes Native API funguje, ale integrovaná trasa RF není k dispozici.",
            "firmwareUpdateRequired": "Firmware tohoto zařízení je pro tuto verzi RUBISE příliš starý, takže nic z toho, co odešle, nedorazí."
          }
        }
      },
      "help": {
        "title": "Nápověda",
        "required": "Povinné",
        "optional": "Volitelné",
        "sensitive": "Citlivé",
        "roles": {
          "alarm_panel": {
            "title": "Ovládací panel alarmu",
            "description": "Zařízení s klávesnicí a displejem, které přijímá živé aktualizace stavu a zásad a žádá o zastřežení, odstřežení, přístupové údaje, párování a nouzové úkony běžným bezpečnostním postupem RUBISE."
          },
          "title": "Spravované role",
          "state_checker": {
            "title": "Kontrola stavu",
            "description": "Zařízení s displejem nebo stavovou LED, které přijímá aktualizace stavu alarmu, spuštění, senzorů, párování a SOS. Rozhodující zůstává Home Assistant."
          },
          "relay": {
            "title": "Most přijímače RF",
            "description": "Přijímá surovou nebo normalizovanou aktivitu senzorů RF a předává ji do RUBISE. Tato role není obecný ovladač fyzické sirény, majáku ani výstupního relé."
          }
        },
        "copyExample": "Kopírovat příklad",
        "builder": {
          "title": "Generátor YAML",
          "description": "Generátor YAML vytvoří podporovanou výchozí konfiguraci a smlouvu služeb pro vybranou desku, displej a roli v RUBISE.",
          "limit": "Není to ESPHome Dashboard, kompilátor ani nástroj pro nahrávání. Vygenerované YAML ověřte ve své instalaci ESPHome, tajné údaje držte v tajných údajích ESPHome, zkompilujte je a před použitím otestujte skutečný hardware.",
          "supportedRoles": "Podporované role",
          "supportedBoards": "Podporované předvolby desek",
          "generatorVersion": "Verze smlouvy generátoru",
          "guideline": "Vygenerované YAML berte jako funkční příklad, ne jako jediný podporovaný návrh. Hodnota Správce ESPHome je v jeho protokolech: služby podle rolí přes nativní API, zjišťování podle podpisu služeb, synchronizace stavu a zásad, kontroly připojení a zabezpečení příkazů RUBISE. Upravené nebo ručně napsané YAML, které implementuje stejné služby, je podporováno stejným způsobem."
        },
        "copySuccess": "Příklad zkopírován.",
        "direction": {
          "deviceToRubise": "Zařízení do RUBISE",
          "rubiseToDevice": "RUBISE do zařízení"
        },
        "manager": {
          "title": "Spravovaná zařízení",
          "description": "Spravovaná zařízení propojují uzel ESPHome již zaregistrovaný v Home Assistant s rolí v RUBISE. Role určuje, které služby vázané na uzel RUBISE registruje a volá.",
          "discovery": "Zjišťování pouze navrhuje kandidáty. Před přidáním zařízení zkontrolujte předponu uzlu a roli; odhad role je záměrně opatrný. Po změně vlastních služeb YAML znovu načtěte most."
        },
        "troubleshooting": {
          "title": "Řešení potíží",
          "item2": "Žádné aktualizace stavu: pošlete status_ping, ověřte, že je zařízení zapnuté a online, a poté zkontrolujte protokoly ESPHome a Home Assistant.",
          "item3": "Příkaz odmítnut: přečtěte command_result; zkontrolujte stav alarmu, dostupnost režimu, zásady PIN, oprávnění a zámek.",
          "item1": "Chybějící služby: ověřte předponu uzlu, roli, vygenerované služby API, opětovné načtení mostu a oprávnění akcí Home Assistant.",
          "item4": "Aktivita RF ignorována: ověřte roli přijímače RF a pošlete buď platné surové snímky, nebo úplnou normalizovanou událost senzoru.",
          "item7": "Příklad v Nápovědě je zastaralý: použijte přesný seznam služeb běhu uvedený zde a nahlaste verzi schématu s bezpečnou diagnostikou.",
          "item6": "Vygenerované YAML už neprojde ověřením: porovnejte změny ve vydáních ESPHome a vygenerujte znovu, poté znovu spusťte ověření a kompilaci ESPHome.",
          "item5": "Displej nebo klávesnice se chová nesprávně: porovnejte vygenerovanou desku, displej, otočení, rozměry, piny a nastavení matice dotyku/kláves se skutečným hardwarem."
        },
        "availableRoles": "Dostupné pro role",
        "limitations": {
          "title": "Současná omezení",
          "item1": "Správce ESPHome nekompiluje, nenahrává, neaktualizuje ani neobnovuje firmware ESPHome.",
          "item3": "Role přijímače RF neposkytuje obecnou smlouvu pro fyzické výstupní relé alarmu.",
          "item2": "Zjišťování rolí a odhad hardwaru jsou návrhy, ne důkaz zapojení nebo schopností.",
          "item4": "Vlastní YAML a komponenty třetích stran zůstávají v odpovědnosti správce a mohou se mezi vydáními ESPHome měnit.",
          "item5": "Přijetí služby potvrzuje, že RUBISE požadavek zpracovalo; neprokazuje, že fyzický displej, bzučák, čtečka nebo relé jednaly správně.",
          "item6": "fingerprint_delete_all může být ve vygenerovaném YAML Ovládacího panelu alarmu deklarováno jako místní háček pro kompatibilitu, ale RUBISE jej v rámci spravované smlouvy běhu aktuálně nevolá."
        },
        "testing": {
          "title": "Bezpečný postup testování",
          "step1": "Mějte funkční cestu pro obnovu a zálohujte nasazené YAML.",
          "step4": "Použijte status_ping a před testováním ovládání zkontrolujte vrácený stav.",
          "step2": "Před nahráním ověřte a zkompilujte; varování nejsou důkazem funkčnosti hardwaru.",
          "step3": "Ověřte Wi-Fi, nativní API, šifrování, OTA a synchronizaci času.",
          "step5": "Zkoušejte po jedné oprávněné akci, když je alarm odstřežen a není aktivní žádný incident.",
          "step6": "Na skutečném zařízení ověřte command_result, Historii, chování zámku PIN, chování po opětovném připojení a fyzické vstupy."
        },
        "filterRole": "Filtrovat služby podle role",
        "setup": {
          "title": "Úplný návod k nastavení",
          "step1": "Nainstalujte ESPHome a přidejte integraci ESPHome do Home Assistant.",
          "step4": "Před nahráním do zařízení YAML ověřte a zkompilujte ve své instalaci ESPHome.",
          "step2": "Vytvořte modul v Generátoru YAML, vyberte roli a podporovaný hardware a vygenerujte YAML.",
          "step3": "Zkontrolujte substituce, piny, zapojení displeje, šifrování API, ověření OTA a tajné údaje Wi-Fi.",
          "step7": "Znovu načtěte most ESPHome a v Nástrojích pro vývojáře Home Assistant ověřte, že existují očekávané služby vázané na uzel.",
          "step5": "Přidejte zařízení do Home Assistant a zapněte „Allow the device to perform Home Assistant actions“, když volá služby RUBISE.",
          "step6": "Otevřete Spravovaná zařízení, zjistěte nebo přidejte uzel, ověřte předponu jeho služeb a přiřaďte odpovídající roli.",
          "step8": "Nejprve otestujte synchronizaci stavu, poté příkazy při odstřeženém alarmu a s běžným oprávněným přístupovým údajem."
        },
        "serviceReference": {
          "title": "Úplný přehled služeb",
          "description": "Služby jsou vázané na uzel ESPHome. Nahraďte <NODE> nastavenou předponou služeb. Služby zařízení do RUBISE registruje RUBISE; služby RUBISE do zařízení musí být deklarovány v YAML zařízení."
        },
        "filterDirection": "Filtrovat služby podle směru",
        "pinPolicies": "Zásady PIN pro externí platformy",
        "copyError": "Příklad se nepodařilo zkopírovat.",
        "custom": {
          "title": "Úpravy vygenerovaného nebo vlastního YAML",
          "warning": "Před nahrazením nasazeného YAML vygenerujte nové do samostatného souboru a porovnejte změny. Po každé změně verze ESPHome, desky, frameworku, pinu, komponenty nebo schématu služeb znovu ověřte a zkompilujte.",
          "description": "Vygenerované YAML můžete přizpůsobit nebo napsat vlastní pro jiné desky, displeje, klávesnice, rozložení či další senzory. Předpona uzlu, klíče služeb, názvy a typy polí musí odpovídat tomuto přehledu běhu: na tom RUBISE staví. Při přepisování zachovejte nebo znovu implementujte vygenerovanou logiku obnovy a ochrany otisků prstů."
        },
        "noFields": "Tato služba nemá žádná pole dat.",
        "sync": {
          "title": "Synchronizace stavu, zásad a výsledků",
          "authority": "Žádosti o zastřežení a odstřežení vstupují do běžné cesty příkazů RUBISE. Oprávnění PIN, zámek, dostupnost režimů, pravidla spuštěného stavu a globální ochrana stavu zastřežení se uplatní dříve, než zařízení dostane výsledek příkazu.",
          "description": "Dotaz na stav zařízení žádá RUBISE o vrácení aktuálního stavu alarmu a u Ovládacích panelů alarmu i aktuální zásady příkazů/PIN. Aktualizace Kontroly stavu a Ovládacího panelu alarmu nesou snímky z backendu, nevytvářejí druhý stavový automat alarmu."
        },
        "contract": {
          "device_policy_sync": "Posílá Ovládacímu panelu alarmu aktuální požadavky na PIN a zásady externích platforem.",
          "state_sync": "Vyžádá živý snímek stavu z backendu; Ovládací panely alarmu také dostanou synchronizaci zásad příkazů.",
          "intent_pipeline": "Směruje záměr z klávesnice, přístupového údaje, párování, SOS nebo nátlaku do odpovídajícího postupu RUBISE.",
          "sensor_pipeline": "Směruje platné surové snímky RF nebo normalizovanou aktivitu senzorů příslušným postupem senzorů RUBISE.",
          "device_feedback": "Vrací výsledek příkazu z backendu, aby zařízení mohlo zobrazit zpětnou vazbu: přijato, odmítnuto, zamčeno nebo chyba.",
          "event_or_state_update": "Posílá zařízení událost nebo snímek stavu, jehož pravdivost zaručuje backend. Selhání odeslání stav alarmu nemění.",
          "pairing_event": "Publikuje signál párování pro nastavený postup párování RUBISE; přímo nevytváří senzor alarmu.",
          "command_result": "Spustí běžný postup příkazů alarmu RUBISE a vrátí strukturovaný výsledek příkazu původnímu spravovanému zařízení, pokud je to podporováno."
        },
        "unavailable": "Nápověda ESPHome je dočasně nedostupná. Spravovaná zařízení a Generátor YAML zůstávají dostupné.",
        "nativeApiNotice": "Moduly ESPHome RUBISE používají nativní API ESPHome v Home Assistant. Pro tyto spravované smlouvy služeb není MQTT potřeba.",
        "description": "Nastavte zařízení ESPHome pro RUBISE, seznamte se s každou spravovanou rolí a použijte úplný přehled služeb nativního API.",
        "acceptedValues": "Přijímané hodnoty",
        "openBuilder": "Otevřít Generátor YAML"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Hodiny / SCK",
          "clockHelp": "Povinné hodiny SPI čtečky RC522.",
          "mosiHelp": "Výstup řadiče do čtečky.",
          "misoHelp": "Výstup čtečky do řadiče.",
          "resetHelp": "Volitelné. IRQ se obvykle nechává nepřipojené.",
          "csHelp": "Pin RC522 označený SDA je výběr čipu SPI, ne SDA sběrnice I²C.",
          "cs": "Výběr čipu / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "Sběrnice SPI čtečky RC522",
          "useBoardDefaults": "Použít doporučené piny SPI pro tuto desku",
          "custom": "Vlastní režim SPI: hodiny, MOSI a MISO musí být všechny vybrány.",
          "resolved": "Určeno z vybrané desky: hodiny {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Tato vlastní deska nemá známé výchozí hodnoty SPI. Vypněte výchozí hodnoty desky a vyberte všechny tři piny SPI."
        },
        "enable": "Zapnout čtečku RFID/NFC RC522",
        "powerWarning": "RC522 napájejte pouze 3,3 V. Připojení na 5 V může čtečku poškodit.",
        "description": "RC522 vyžaduje úplnou sběrnici SPI. Hodiny, MOSI a MISO se ve výchozím stavu berou z vybraného profilu desky."
      },
      "gpioPlanner": {
        "planning": "Plánování…",
        "auto": "Vybráno automaticky",
        "removeButton": "Odebrat tlačítko",
        "displayEnable": "Zapnout displej",
        "moveUp": "Posunout tlačítko nahoru",
        "hold3": "Podržení 3–5 sekund",
        "moveDown": "Posunout tlačítko dolů",
        "risky": "Rizikové piny: {details}.",
        "custom": "Vlastní přiřazení",
        "hold5": "Podržení 5–10 sekund",
        "ledEnable": "Zapnout stavové LED",
        "addButton": "Přidat fyzické tlačítko",
        "press": "Stisknutí (do 3 sekund)",
        "hold10": "Podržení 10 sekund nebo déle",
        "shared": "{source}; sdílená linka sběrnice {bus}.",
        "unverified": "Neověřené piny desky: {details}.",
        "applied": "Byl použit plán GPIO bez konfliktů.",
        "extendedTitle": "Používám desku s dalšími GPIO",
        "resolve": "Vyřešit konflikty / znovu použít doporučení",
        "displayHelp": "Vypněte u panelů jen s tlačítky, jen s přístupovými údaji nebo bez displeje.",
        "ledHelp": "Vypněte, pokud panel nemá samostatnou ani RGB stavovou indikaci.",
        "insufficient": "Vybrané moduly potřebují více GPIO; zkontrolujte hlášená přiřazení.",
        "buttonLimit": "Nejvýše osm tlačítek. Každé dokončené podržení provede po uvolnění právě jednu akci podle doby.",
        "capacity": "Pro {roles} nezbývá žádné bezpečné GPIO. Vypněte modul, zmenšete klávesnici nebo níže nastavte větší desku.",
        "extendedHelp": "Povolí ruční zadání GPIO0–GPIO99 mimo vybraný profil klasického ESP32. Nepovoluje duplicitní zapojení mimo sběrnice ani známá elektricky neplatná přiřazení."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Zkopírováno",
          "copyYaml": "Kopírovat YAML",
          "copyKey": "Kopírovat klíč",
          "download": "Stáhnout",
          "title": "Vygenerované YAML",
          "downloadStageOne": "Stáhnout fázi 1",
          "downloadStageTwo": "Stáhnout fázi 2",
          "copyStageOne": "Kopírovat YAML fáze 1",
          "copyStageTwo": "Kopírovat YAML fáze 2",
          "stageOneTitle": "Fáze 1: změna hesla modulu",
          "savedApiKey": "Uložený šifrovací klíč API pro toto YAML",
          "stageTwoTitle": "Fáze 2: opětovné připojení s novým heslem",
          "stageTwoLocked": "Potvrďte dokončení fáze 1, aby se fáze 2 zobrazila a zpřístupnila.",
          "stageOneAck": "Úspěšně jsem nahrál(a) fázi 1 a vygenerované heslo mám k dispozici.",
          "savedApiKeyHelp": "Tento klíč je uložen s modulem v generátoru a použije se znovu při opětovném generování tohoto YAML.",
          "stageTwoHelp": "Nahrajte tento soubor jako druhý. Používá stejné vygenerované heslo a nepokouší se o další změnu.",
          "stageOneHelp": "Nahrajte nejprve tento soubor. Připojí se současným nebo továrním heslem a zapíše nové vygenerované heslo."
        },
        "localTo": "do",
        "consider": "Zvažte:",
        "meta": {
          "noManualFiles": "Žádné ruční soubory",
          "oneFlash": "1 nahrání firmwaru",
          "passwordBinding": "Vazba na heslo",
          "twoFlashes": "2 nahrání firmwaru",
          "stockEsphome": "Standardní komponenta ESPHome",
          "manualCopy": "Ruční kopie komponenty",
          "offlineCompile": "Offline po místní kopii",
          "noModuleIdentity": "Bez kontroly identity modulu",
          "firstCompileInternet": "Internet při první kompilaci",
          "enhanced": "Vazba na heslo a adresu"
        },
        "default": "Doporučená výchozí volba",
        "title": "Zabezpečení modulu otisků prstů",
        "methods": {
          "native": {
            "title": "Nativní ochrana ESPHome dvěma nahráními",
            "risk": "Jsou potřeba obě nahrání. Ztráta vygenerovaného hesla nebo vynechání fáze 2 může modul učinit nepřístupným.",
            "body": "Používá standardní ESPHome. Fáze 1 změní heslo modulu; fáze 2 se znovu připojí se stejným heslem a odstraní pokyn ke změně hesla."
          },
          "unprotected": {
            "title": "Nechráněný nativní režim kompatibility",
            "body": "Používá standardní provoz otisků prstů podle slotů s jedním nahráním a bez externí komponenty.",
            "risk": "Úspěšná komunikace neurčuje původní fyzický modul. Může být přijata kompatibilní náhrada s odpovídajícími zaregistrovanými sloty."
          },
          "github": {
            "title": "Rozšířená ochrana z připnuté verze na GitHubu",
            "risk": "První kompilace potřebuje přístup na GitHub. Verze je připnutá a změní se, jen když záměrně vyberete novější.",
            "body": "Vložte jedno YAML a nahrajte jednou. ESPHome stáhne samostatnou komponentu otisků prstů RUBISE z neměnné verze. Po připojení RUBISE nastaví a ověří náhodné heslo a adresu modulu."
          },
          "local": {
            "title": "Rozšířená ochrana z místní kopie komponenty",
            "risk": "Místní kopii musíte udržovat úplnou a při výběru novějšího protokolu komponenty ji aktualizovat ručně.",
            "body": "Používá stejnou rozšířenou komponentu bez závislosti na online kompilaci poté, co ručně zkopírujete pět souborů komponenty do složky components v ESPHome."
          }
        },
        "localFiles": "Cíl musí obsahovat přesně:",
        "localIntro": "Zkopírujte verzi jen s komponentou, nebo zkopírujte",
        "nativeWarning": "Dokončete fázi 1 před fází 2. Oba vygenerované soubory sdílejí jedno heslo. Uložte jej bezpečně; RUBISE jej nikdy nevypisuje do diagnostiky."
      },
      "builder": {
        "addModule": "Přidat modul/zařízení",
        "addModuleHeading": "Přidat modul ESPHome",
        "cancel": "Zrušit",
        "close": "Zavřít",
        "configureRc522": "Nastavit RC522",
        "copied": "Zkopírováno!",
        "copySecrets": "Kopírovat secrets.yaml",
        "currentGenerator": "Aktuální generátor",
        "definitionValid": "Definice platná",
        "definitionValidWarnings": "Definice platná s varováními",
        "delete": "Smazat",
        "deleteConfirm": "Smazat {{name}}?",
        "downloadSecrets": "Stáhnout secrets.yaml",
        "duplicate": "Duplikovat",
        "edit": "Upravit",
        "editModule": "Upravit modul ESPHome",
        "empty": "Zatím žádné hardwarové moduly. Přidejte modul Relé, Kontrola stavu, Ovládací panel alarmu nebo Čtečka přístupových údajů a vygenerujte první YAML ESPHome.",
        "expandedHint": "Zvětšené zobrazení aktuálního náhledu zapojení.",
        "generate": "Vygenerovat",
        "generatedSecrets": "Vygenerovaný secrets.yaml",
        "generatedSecretsHelp": "Tento soubor obsahuje prosté hodnoty pro názvy tajných údajů, na které odkazuje hlavní YAML. Tyto položky vložte do secrets.yaml v ESPHome nebo je sloučte do existujícího souboru.",
        "intro": "Vytvářejte YAML hardwaru Home Alarm z uložených definic modulů. Generování pro Relé, Kontrolu stavu, Ovládací panel alarmu a Čtečku přístupových údajů sdílí tento postup generátoru.",
        "moduleDeleted": "Modul smazán.",
        "moduleLabel": "Popisek modulu",
        "moduleLabelHelp": "Uložený název v generátoru zobrazený v tomto panelu; také předvyplňuje popisný název, slug a výchozí názvy tajných údajů.",
        "moduleType": "Typ modulu",
        "moduleTypeHelp": "Vyberte roli hardwaru. Relé, Kontrola stavu, Ovládací panel alarmu a Čtečka přístupových údajů používají stejný postup generátoru, ale zobrazují jen odpovídající ovládací prvky.",
        "needsConfiguration": "Vyžaduje nastavení",
        "noYamlUntilValid": "YAML se nezobrazí, dokud ověření neprojde. Kompilace ESPHome stále probíhá mimo Home Assistant.",
        "notValidated": "Neověřeno",
        "save": "Uložit",
        "saving": "Ukládání…",
        "scaffold": "Kostra",
        "scaffoldOnly": "Generování YAML je pro tento typ ve verzi 1 jen kostra.",
        "toolbarHint": "Tento generátor ověřuje konfiguraci a vygenerovanou strukturu, ale ESPHome uvnitř Home Assistant nekompiluje.",
        "validate": "Ověřit",
        "validationBlocked": "Ověření definice zablokovalo generování.",
        "validationPassed": "Ověření definice prošlo. Ověření v ESPHome CLI a kompilace jsou samostatné kontroly.",
        "validationWarnings": "Ověření definice prošlo s varováními. Ověření v ESPHome CLI a kompilace jsou samostatné kontroly.",
        "wiringPreview": "Náhled zapojení",
        "zoomTip": "Tip: přiblížení v prohlížeči nebo gestem se zde dobře hodí ke kontrole těsných detailů vedení.",
        "guidelineTitle": "Vygenerované YAML je výchozí bod",
        "guidelineNotice": "Funguje tak, jak je vygenerováno, ale berte je jako vodítko a přizpůsobte si je svému hardwaru a potřebám. Skutečná hodnota je v protokolech Správce ESPHome: najde každé zařízení ESPHome, které zachovává předponu uzlu a názvy služeb a polí své role, udržuje je v synchronizaci s alarmem, kontroluje jeho připojení a předává jeho příkazy běžnými bezpečnostními kontrolami RUBISE. Nápověda uvádí všechny služby."
      },
      "ui": {
        "actionButtons": "Akční tlačítka",
        "activeBuzzer": "Aktivní bzučák",
        "activeBuzzerSounder": "Aktivní bzučák / zvuková signalizace",
        "advanced": "Pokročilé",
        "advancedPathBoardsNotListed": "Pokročilá cesta pro desky, které nejsou uvedeny výše. Zadejte přesné ID desky ESPHome.",
        "alarmPanelWiringGuide": "Průvodce zapojením poplachového panelu",
        "alarmPanelWiringPreview": "Náhled zapojení poplachového panelu",
        "allListedLevelsEmittedExactly": "Všechny uvedené úrovně se vypisují přesně tak, jak jsou vybrány. NONE vypne protokoly firmwaru; DEBUG, VERBOSE a VERY_VERBOSE navíc zapnou sériové protokolování UART rychlostí 115200 baudů.",
        "allowedControlledBenchSetupBut": "Povoleno pro kontrolované zkušební nasazení, ale důrazně nedoporučeno, protože k záložnímu přístupovému bodu se může po dobu jeho aktivity připojit kdokoli v dosahu.",
        "allowedControlledBenchSetupBut2": "Povoleno pro kontrolované zkušební nasazení, ale důrazně nedoporučeno.",
        "alwaysRequirePinLocally": "Vždy vyžadovat PIN lokálně",
        "anyInputCapableGpioChoose": "Libovolný GPIO schopný vstupu podle vaší volby. Připojte tento pin ESP32 ke kontaktu TX modulu otisků prstů.",
        "anyOutputCapableGpioChoose": "Libovolný GPIO schopný výstupu podle vaší volby. Připojte tento pin ESP32 ke kontaktu RX modulu otisků prstů.",
        "apiEncryptionKeyCopied": "Šifrovací klíč API zkopírován.",
        "apiEncryptionKeyGeneratedSave": "Šifrovací klíč API vygenerován. Uložte modul, aby zůstal v tomto YAML.",
        "apiEncryptionKeyValue": "Hodnota šifrovacího klíče API",
        "apiSecretName": "Název tajemství API",
        "arduinoDefaultAlarmPanelCredential": "Arduino je výchozí pro sestavení poplachového panelu, čtečky přístupových údajů a kontroly stavu, ale můžete jej změnit, pokud potřebujete vyzkoušet jiný framework.",
        "armingRepeatInterval": "Interval opakování při zastřežování",
        "assignManagedSensor": "přiřadit spravovaný senzor",
        "backendStillValidatesEveryCommand": "Backend každý příkaz stále ověřuje; tato volba jen určuje, kdy fyzický panel žádá o potvrzení lokálně.",
        "backlightGpio": "GPIO podsvícení",
        "base64Hint": "ESPHome očekává hodnotu base64 vygenerovanou z 32 náhodných bajtů.",
        "beepDuringArmingCountdown": "Pípnutí během odpočtu zastřežení",
        "beepDuringTrigger": "Pípnutí při spuštění poplachu",
        "beepSensorEvents": "Pípnutí při událostech senzorů",
        "beepStateChanges": "Pípnutí při změnách stavu",
        "bindEachLed": "Přiřaďte každý výstup LED spravovanému senzoru RUBISE. Nahrazuje to dřívější pevné pojmenování {{first}}, {{second}} a podobně.",
        "blueLed": "Modrá LED",
        "boardIdHint": "ID desky ESPHome vyberte odděleně od frameworku. Relé ve výchozím nastavení používá ESP-IDF; poplachový panel, čtečka přístupových údajů a kontrola stavu používají Arduino.",
        "boardPreset": "Předvolba desky",
        "boardSpiDefaults": "Použít výchozí hodnoty SPI desky",
        "builderGeneratesEsphomeMatrixKeypad": "Generátor vytváří matrix_keypad z ESPHome a key_collector. Pokud stisk 2 vrací 4, nebo A vrací *, je zapojení řádků a sloupců prohozené.",
        "buzzerBeepDuration": "Délka pípnutí bzučáku",
        "buzzerSignalGpio": "GPIO signálu bzučáku",
        "buzzerVoltage": "Napětí bzučáku",
        "chooseHomeAlarmManagedSensor": "Vyberte spravovaný senzor RUBISE, který má tuto LED rozsvítit.",
        "clearGpios": "Vymazat GPIO",
        "clockFormat": "Formát hodin",
        "colorTag": "Barevný štítek",
        "columnsFirst": "nejdřív sloupce",
        "columnsFirst2": "Nejdřív sloupce",
        "commandFeedbackWakeDuration": "Doba bdělosti po příkazu",
        "commonAnodeShownFourthLed": "Společná anoda je zobrazena jen jako čtvrtý pin LED. Zapojení napájení a společné vedení se záměrně nevede.",
        "commonCathodeShownFourthLed": "Společná katoda je zobrazena jen jako čtvrtý pin LED. Zapojení země a společné vedení se záměrně nevede.",
        "compactDashboardLayoutEnabledLarger": "Pro větší skupiny senzorů je aktivní kompaktní rozvržení panelu.",
        "connectPn532Sck": "Připojte k SCK modulu PN532.",
        "connectorOrder": "Pořadí konektorů",
        "connectorOrderCurrently": "Aktuální pořadí konektorů je {{order}}.",
        "connectorOrderPreviewNote": "Pořadí konektorů: {{order}} · Náhled používá aktuální volby GPIO v generátoru.",
        "connectorShort": "Konektor: {{order}}",
        "controlsSmallClockShownGenerated": "Řídí malé hodiny zobrazené na displejích vygenerovaných poplachových panelů.",
        "copied": "Zkopírováno!",
        "copy": "Kopírovat",
        "copyFailedSelectTextCopy": "Kopírování se nezdařilo. Označte text a zkopírujte jej ručně.",
        "credentialOutput": "Výstup přístupových údajů",
        "credentials": "Přístupové údaje",
        "currentlyDisabled": "aktuálně zakázáno",
        "customBoardHasNoKnown": "Tato vlastní deska nemá známé výchozí hodnoty SPI. Vyberte všechny tři piny sběrnice.",
        "customSpiStored": "Piny vlastní sběrnice SPI jsou uloženy v definici tohoto panelu.",
        "dedicatedPn532ChipSelectPin": "Vyhrazený pin výběru čipu (chip select) pro PN532.",
        "defaultBackendBehaviorRequiresPin": "Backend ve výchozím nastavení vyžaduje PIN k odstřežení, pokud RUBISE není nastaven jinak.",
        "defaultOneBeepPerSecond": "Ve výchozím nastavení zazní jedno pípnutí za sekundu, zatímco panel čeká nebo zastřežuje.",
        "defaultPathLowCurrentActive": "Výchozí cesta pro nízkoodběrové aktivní bzučáky, které lze budit přímo z GPIO 3,3 V.",
        "definitionValidationFoundIssues": "Ověření definice našlo problémy.",
        "definitionValidationPassed": "Ověření definice proběhlo úspěšně.",
        "deviceSlug": "Zkrácený název zařízení",
        "disabled": "zakázáno",
        "disabledBecauseSetupApOpen": "Zakázáno, protože přístupový bod nastavení je otevřený.",
        "discreteLedCount": "Počet jednotlivých LED",
        "display": "Displej",
        "displayBacklight": "Podsvícení displeje",
        "displayDisabled": "Displej zakázán",
        "displayI2cAddress": "I2C adresa displeje",
        "displayPreset": "Předvolba displeje",
        "displayReset": "Reset displeje",
        "displayUpdateInterval": "Interval obnovení displeje",
        "displayedHomeAssistantUsedFallback": "Zobrazuje se v Home Assistantu a používá se pro název záložního přístupového bodu nastavení.",
        "displayedHomeAssistantUsedSetup": "Zobrazuje se v Home Assistantu a používá se pro štítek přístupového bodu nastavení.",
        "eachLedSlotBindsOne": "Každé místo LED je přiřazeno spravovanému senzoru. Více LED může svítit současně.",
        "editMs": "Upravit v ms",
        "editSeconds": "Upravit v sekundách",
        "effectiveMatrixMapping": "Skutečné mapování matice",
        "enableActiveBuzzerSounder": "Povolit aktivní bzučák / zvukovou signalizaci",
        "enableAs608GrowFingerprintReader": "Povolit čtečku otisků prstů AS608 / Grow",
        "enableMatrixKeypad": "Povolit maticovou klávesnici",
        "enablePhysicalActionButtons": "Povolit fyzická akční tlačítka",
        "enablePn532NfcReaderSpi": "Povolit NFC čtečku PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Ve výchozím nastavení povoleno, aby byl panel slyšet při spuštění poplachu.",
        "enabledLedChannels": "Povolené kanály LED",
        "enablesDetailedFingerprintComponentMessages": "Zapne podrobné zprávy komponenty otisků prstů, když je úroveň protokolu DEBUG nebo podrobnější. Vybraná úroveň protokolu stále rozhoduje a GPIO1/GPIO3 zůstávají rezervovány, pokud je čtečka používá.",
        "encryptedApiKeyEsphome2026": "Šifrováno klíčem API (ESPHome 2026.9 nebo novější)",
        "esp32ControllerOutputPn532Mosi": "Výstup řadiče ESP32 na MOSI modulu PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF je výchozí pro sestavení relé.",
        "espIdfDefaultsCanVery": "Výchozí hodnoty ESP-IDF mohou být příliš krátké pro hraniční zapojení OLED. Použijte 10 ms nebo 13 ms, když displej odpovídá NACK nebo občas hlásí chyby.",
        "esphomeApiEncryptionExpectsBase64": "Šifrování API ESPHome vyžaduje base64 vygenerované z přesně 32 náhodných bajtů.",
        "esphomeDefault50khz": "Výchozí hodnota ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Použijte jen tehdy, pokud je váš ESPHome Device Builder starší než 2026.9 a nezná šifrování OTA. Heslo ověřuje aktualizace, ale firmware se odesílá nešifrovaně a ESPHome 2026.9+ upozorňuje, že to plýtvá flash pamětí a RAM. Zařízení, které už používá šifrovaný firmware, v tomto režimu potřebuje instalaci ze sestavovače 2026.9+ (nebo nahrání přes USB), než je bude moci aktualizovat starší sestavovač.",
        "esphomeFrameworkDefault": "Výchozí hodnota ESPHome / frameworku",
        "esphomeManagerCompatibility": "Kompatibilita s ESPHome Manager",
        "esphomeNodeNameHaService": "Název uzlu ESPHome. Předpona služby HA používá podtržítka místo pomlček.",
        "esphomeNodeNameKeepLowercase": "Název uzlu ESPHome. Pište jej malými písmeny s pomlčkami.",
        "esphomeNodeNameLowercaseLetters": "Název uzlu ESPHome. Použijte malá písmena, číslice a pomlčky.",
        "esphomeReportsDisplayCommunicationFailed": "Pokud ESPHome hlásí selhání komunikace s displejem, začněte výchozí hodnotou nebo 50 kHz, potvrďte adresu v protokolu skenování I2C a poté zkontrolujte zapojení SDA/SCL a pull-up rezistory.",
        "esphomeSecretsYamlReferences": "Použít odkazy na secrets.yaml z ESPHome",
        "expandPreview": "Rozbalit náhled",
        "expandTimingLedBehaviorControls": "Rozbalte, abyste viděli ovládací prvky časování a chování LED. Ve výchozím stavu jsou skryté, aby nejběžnější zapojení zůstalo přehledné.",
        "expandedViewDisplayBusPer": "Rozbalený pohled na sběrnici displeje a výstupy LED podle senzorů.",
        "expandedViewEsp32RelayBoard": "Rozbalený pohled na desku relé ESP32 a zapojení RF přijímače.",
        "expandedViewKeypadDisplayLeds": "Rozbalený pohled na klávesnici, displej, LED, bzučák a vedení volitelných modulů.",
        "fingerprintReader": "Čtečka otisků prstů",
        "fingerprintSensing": "Detekce otisku prstu",
        "fingerprintStartupDiagnostics": "Diagnostika otisků prstů při spuštění",
        "fingerprintUartBaudRate": "Rychlost UART čtečky otisků prstů (baud)",
        "fingerprintWorkflow": "Otevřen průběh otisků prstů „{{action}}“. Před instalací zkontrolujte vygenerovaný firmware.",
        "fingerprintWorkflowStage": "Otevřen průběh otisků prstů „{{action}}“ pro fázi {{stage}}. Zkontrolujte, stáhněte a nainstalujte zvýrazněnou fázi firmwaru.",
        "firmwareUpdatesApiEncryptionKey": "Aktualizace firmwaru používají šifrovací klíč API, takže přenos je šifrovaný a samostatné heslo OTA není potřeba. Vyžaduje ESPHome Device Builder 2026.9 nebo novější. Pokud na zařízení stále běží firmware sestavený ESPHome starším než 2026.9, sestavovač mu šifrovanou aktualizaci nepošle: jednou nainstalujte ve starším režimu ze sestavovače 2026.9+ a poté se vraťte do běžného režimu.",
        "firstKeypadWiresInterpretedColumns": "První vodiče klávesnice se čtou jako sloupce, zbylé jako řádky.",
        "firstKeypadWiresInterpretedRows": "První vodiče klávesnice se čtou jako řádky, zbylé jako sloupce.",
        "followRubiseBackendPolicy": "Řídit se zásadami backendu RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Zobrazovaný název zařízení",
        "future": "budoucí",
        "generatedPanelServicesMatchAlarm": "Vygenerované služby panelu odpovídají roli alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update a odchozí volání arm/disarm/keypad_intent. Poplachové panely používají služby ESPHome API v Home Assistantu, ne MQTT.",
        "generatedServicesMatchCredentialReader": "Vygenerované služby odpovídají roli credential_reader: kanonickému vstupu credential_scan a souvisejícím službám zpětné vazby čtečky, registrace, identifikace a stavu. Toto zařízení nikdy nezpřístupňuje příkazy k zastřežení nebo odstřežení a nikdy lokálně neautorizuje přístupové údaje.",
        "generationBlockedValidation": "Generování zablokováno ověřením.",
        "genericSensorType": "obecné",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 je doporučená výchozí hodnota pro běžná sestavení relé ESP32. Piny nad GPIO39 se zobrazují pro plánování, ale ověření je pro ESP32 blokuje.",
        "gpioAssignments": "Přiřazení GPIO",
        "gpioNumber": "Číslo GPIO",
        "greenLed": "Zelená LED",
        "ground3v3OtherCommonReturn": "Země, 3V3 a další společné zpětné vodiče jsou záměrně vynechány, aby vedení zůstalo čitelné.",
        "groundReturnShownPinoutRouted": "Země/zpětný vodič je zobrazen jen v rozložení pinů. Náhled s vedením kreslí jen cestu signálu.",
        "howLongDisplayStaysAwake": "Jak dlouho zůstane displej aktivní po změně stavu nebo opětovném připojení.",
        "howLongEachSensorLed": "Jak dlouho svítí LED každého senzoru po aktivitě.",
        "howLongPairingSuccessDuplicate": "Jak dlouho zůstanou viditelné zprávy o úspěšném, duplicitním nebo neúspěšném párování.",
        "howLongSensorActivityStays": "Jak dlouho zůstane aktivita senzoru viditelná na displeji.",
        "howLongStartupScreenStays": "Jak dlouho zůstane úvodní obrazovka viditelná po zapnutí napájení.",
        "howLongStartupStatusLed": "Jak dlouho zůstanou úvodní stav a autotest LED aktivní po zapnutí napájení.",
        "howManyPerSensorLeds": "Kolik LED na senzor má tento panel ovládat.",
        "i2cAddress": "Adresa I2C",
        "i2cBusSpeed": "Rychlost sběrnice I2C",
        "i2cDisplayHeader": "Záhlaví displeje I2C",
        "i2cTimeout": "Časový limit I2C",
        "inputFeedbackWakeDuration": "Doba bdělosti po vstupu",
        "integratedHomeAlarmRfBridge": "Vestavěný RF Bridge RUBISE",
        "keep0DoNotWant": "Nechte 0, pokud provoz heartbeat nemá budit displej panelu.",
        "keypad": "Klávesnice",
        "keypadConnectorStatus": "Pořadí konektorů klávesnice nastaveno na {{order}}. Skutečné řádky: {{rows}}. Skutečné sloupce: {{columns}}.",
        "keypadDisabled": "Klávesnice zakázána",
        "keypadRecommendedDefaults": "Doporučené výchozí hodnoty: A = Zastřežit (doma), B = Zastřežit (pryč), C = Vymazat vstup, D = Odstřežit. Klávesa # může potvrdit odstřežení a klávesa * může vymazat zadaný PIN.",
        "keypadSize": "Velikost klávesnice",
        "keypadTransposedHint": "Pokud se klávesy zdají prohozené, změňte výše přepínač pořadí konektorů místo ručního přepisování každého pinu.",
        "keypadWithSize": "Klávesnice {{size}}",
        "label": "Štítek",
        "ledCommandDuration": "Doba svícení LED při příkazu",
        "ledCommandFeedback": "LED při potvrzení příkazu",
        "ledDuringPairing": "LED při párování",
        "ledHeartbeatDuration": "Doba svícení LED při heartbeat",
        "ledHoldDuration": "Doba přidržení LED",
        "ledPairingResult": "LED při výsledku párování",
        "ledSelfTestDuration": "Doba autotestu LED",
        "ledSensorEventDuration": "Doba svícení LED při události senzoru",
        "ledSensorEvents": "LED při událostech senzorů",
        "ledSlotCount": "Počet míst LED",
        "ledStartupSelfTest": "Autotest LED při spuštění",
        "ledStateHeartbeat": "LED při heartbeat stavu",
        "ledStateUpdates": "LED při aktualizacích stavu",
        "ledTriggeredAlarm": "LED při spuštěném poplachu",
        "ledType": "Typ LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Staré heslo OTA (ESPHome Device Builder starší než 2026.9)",
        "lengthEachOffBeepPulse": "Délka každého pípnutí.",
        "loggerLevel": "Úroveň protokolu",
        "lowCurrent33vActive": "Nízkoodběrové aktivní bzučáky 3,3 V lze často budit přímo z GPIO ESP32, ale nejprve zkontrolujte odběr proudu.",
        "lowerValuesMakeKeypadPresses": "Nižší hodnoty způsobí, že se stisky kláves objeví na obrazovce rychleji, za cenu častějšího překreslování.",
        "lowerValuesRedrawOledMore": "Nižší hodnoty překreslují OLED častěji a rychleji odrážejí změny.",
        "managedSensor": "Spravovaný senzor",
        "managedSensorLabelsComeHome": "Štítky spravovaných senzorů pocházejí z RUBISE. Napájení a země jsou vynechány, aby cesta signálu zůstala čitelná.",
        "managedSensorLedMap": "Mapa LED spravovaných senzorů",
        "manualBoardId": "Ruční ID desky",
        "mapsOneGpioOutputOne": "Přiřaďte výstup GPIO indikátoru aktivity spravovaného senzoru.",
        "matrixColumns": "Sloupce: {{pins}}",
        "matrixRows": "Řádky: {{pins}}",
        "milliseconds": "Milisekundy",
        "moduleDuplicated": "Modul zduplikován.",
        "moduleSaved": "Modul uložen.",
        "mostGrowCompatibleReaders57600": "Většina čteček kompatibilních s Grow používá 57600. Měňte to, jen pokud dokumentace čtečky uvádí jinou rychlost.",
        "mostSmallOleds0x3cTry": "Většina malých OLED používá 0x3C; zkuste 0x3D, pokud panel neodpovídá.",
        "mustLeast8CharactersUsed": "Pokud se používá, musí mít alespoň 8 znaků.",
        "n100khzStandardMode": "100 kHz – standardní režim",
        "n10khzConservativeOledDefault": "10 kHz – opatrná hodnota pro OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – řešení potíží / dlouhé vodiče",
        "n10msRecommendedEspIdfOled": "10 ms – doporučeno pro řešení potíží s OLED u ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – maximum ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktivní bzučák 3,3 V",
        "n33vActiveBuzzerDirect": "Aktivní bzučák 3,3 V · přímý GPIO možný při nízkém proudu",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Klávesnice 3x3 mohou zachytit jen číslice 1–9. Přidejte akční tlačítka pro příkazy zastřežení a odstřežení.",
        "n433MhzRfReceiver": "RF přijímač 433 MHz",
        "n50khzConservative": "50 kHz – opatrně",
        "n50khzModerate": "50 kHz – střední",
        "n50msArduinoStyleForgivingTimeout": "50 ms – shovívavý časový limit ve stylu Arduino",
        "n5vActiveBuzzer": "Aktivní bzučák 5 V",
        "n5vActiveBuzzerDriverTransistor": "Aktivní bzučák 5 V · nutný budič nebo tranzistor",
        "n5vActiveBuzzersShouldDriven": "Aktivní bzučáky 5 V je třeba budit přes tranzistor nebo budicí stupeň, ne přímo z pinu ESP32.",
        "noBoardSelected": "Není vybrána žádná deska",
        "noManagedSensorsAvailableYet": "Zatím nejsou k dispozici žádné spravované senzory. Nejprve je přidejte v oblasti Senzory/Zařízení a poté se vraťte sem, abyste je přiřadili místům LED.",
        "noOutgoingServices": "žádné odchozí služby",
        "noTagGeneric": "Bez štítku / obecné",
        "none": "žádné",
        "normalizedEsphome": "normalizováno v ESPHome",
        "notUsed": "Nepoužito",
        "offDefaultBecauseStateChanges": "Ve výchozím stavu vypnuto, protože změny stavu jsou obvykle již vidět na obrazovce.",
        "offDefaultKeepNormalActivity": "Ve výchozím stavu vypnuto, aby běžná aktivita zůstala tichá.",
        "oledDisplay": "Displej OLED",
        "oneTwoThreeChannelsDepending": "Použijte jeden, dva nebo tři kanály podle toho, kolik barev LED jste skutečně zapojili.",
        "openSectionTuneDisplayWording": "Otevřete tuto sekci pro úpravu textů displeje při spuštění, při událostech senzorů, v překryvech poplachu a při párování.",
        "openSectionTuneTextPrinted": "Otevřete tuto sekci pro úpravu textu zobrazeného na obrazovce panelu. Každá skupina níže řídí jiný okamžik práce panelu.",
        "openSetupApWithoutPassword": "Otevřít přístupový bod nastavení bez hesla",
        "optionalBacklightControlTftPresets": "Volitelné ovládání podsvícení pro předvolby TFT.",
        "optionalConnectReaderPinExplicitly": "Volitelné. Připojte jen k pinu čtečky výslovně označenému WAKEUP, TOUCH nebo detekce prstu; jinak nechte prázdné.",
        "optionalModules": "Volitelné moduly",
        "optionalOledsRequiredSomeTft": "Volitelné pro OLED; vyžadováno u některých předvoleb TFT.",
        "optionalResetLineDisplaysExpose": "Volitelná linka resetu pro displeje, které ji mají.",
        "optionalTftBacklightControl": "Volitelné ovládání podsvícení TFT.",
        "otaPasswordValue": "Hodnota hesla OTA",
        "otaSecretName": "Název tajemství OTA",
        "otaUpdateSecurity": "Zabezpečení aktualizací OTA",
        "outputStaysConfiguredHoldTime": "Tento výstup zůstane aktivní po nastavenou dobu přidržení, když přiřazený senzor hlásí aktivitu.",
        "pairingResultWakeDuration": "Doba bdělosti po výsledku párování",
        "pathDesignedActiveBuzzersBuilt": "Tato cesta je určena pro aktivní bzučáky s vestavěným oscilátorem. ESP32 bzučák pouze zapíná a vypíná, aby vytvořil poplachová pípnutí.",
        "pinMaxLength": "Maximální délka PIN",
        "pinPolicyArming": "Zásady PIN pro zastřežení",
        "pinPolicyDisarming": "Zásady PIN pro odstřežení",
        "pinoutPreview13Discrete": "Náhled rozložení pinů pro 1–3 jednotlivé LED",
        "pinsColumnsThenRows": "Piny 1–{{count}} se berou jako sloupce, poté piny {{start}}–{{end}} jako řádky.",
        "pinsColumnsThenRows_one": "Piny 1–{{count}} se berou jako sloupce, poté piny {{start}}–{{end}} jako řádky.",
        "pinsColumnsThenRows_few": "Piny 1–{{count}} se berou jako sloupce, poté piny {{start}}–{{end}} jako řádky.",
        "pinsRowsThenColumns": "Piny 1–{{count}} se berou jako řádky, poté piny {{start}}–{{end}} jako sloupce.",
        "pinsRowsThenColumns_one": "Piny 1–{{count}} se berou jako řádky, poté piny {{start}}–{{end}} jako sloupce.",
        "pinsRowsThenColumns_few": "Piny 1–{{count}} se berou jako řádky, poté piny {{start}}–{{end}} jako sloupce.",
        "pn532Cs": "CS modulu PN532",
        "pn532GndGround": "GND modulu PN532 -> Zem",
        "pn532OutputEsp32ControllerInput": "Výstup PN532 na vstup řadiče ESP32.",
        "pn532SpiClock": "Hodiny SPI modulu PN532",
        "pn532SpiWiring": "Zapojení SPI modulu PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modulu PN532 -> 3V3 (zkontrolujte svou desku)",
        "presetsLimitedVerifiedEsphomeDriver": "Předvolby jsou omezeny na ověřené kombinace ovladače a sběrnice ESPHome, ne na obecné obchodní názvy.",
        "previewShowsCurrentDisplayBus": "Náhled ukazuje aktuální zapojení sběrnice displeje a mapu míst LED přiřazených spravovaným senzorům RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Náhled ukazuje jen fyzické zapojení přijímače.",
        "quickVisualCheckBeforeSaving": "Rychlá vizuální kontrola před uložením nebo nahráním. Ukazuje aktuální plán pinů, pořadí konektorů a volitelné moduly.",
        "rc522GndGround": "GND modulu RC522 -> Zem",
        "rc522ResetNotConnected": "RESET modulu RC522 -> Nezapojeno",
        "rc522Vcc3v3": "VCC modulu RC522 -> pouze 3V3",
        "readsIso14443NfcTags": "Čte NFC štítky ISO 14443-A a každé UID odesílá správci přístupových údajů RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Doporučená alternativa k RC522. RC522 a PN532 se v jedné definici panelu vzájemně vylučují.",
        "recommendedDefaultGpio4DataCommon": "Doporučená výchozí hodnota: použijte GPIO4 pro DATA u běžných sestavení relé ESP32. Náhled sleduje aktuální volbu v generátoru.",
        "recommendedGpios": "Použít doporučené GPIO",
        "recommendedGpiosMirrorKnownGood": "Doporučená GPIO odpovídají osvědčenému rozložení předchozího řadiče. Upravte je, pokud je vaše zapojení jiné.",
        "recommendedGpiosPreselectedWorkingBaseline": "Doporučená GPIO jsou předvybrána jako funkční základ. Libovolné z nich změňte podle svého zapojení.",
        "recommendedHomeAssistantAllowsAction": "Doporučeno. Když Home Assistant povolí akci bez PIN, vyžadujte před odesláním stisk #, aby nedošlo k náhodnému spuštění.",
        "redLed": "Červená LED",
        "relayConnectionCaption": "Náhled ukazuje jen fyzické připojení přijímače: DATA -> {{pin}}, plus 3V3 a GND.",
        "relayManagerCompat": "Vygenerované dávky relé se odesílají přes {{burst}}, uzel se hlásí přes {{ping}} a relé zpřístupňuje {{outgoing}} pro synchronizaci řízenou správcem. Aktuální profil role relé: příchozí {{incoming}}.",
        "relayV3SendsRawRf": "Relé odesílá surové RF dávky spravovanou cestou vestavěného RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Soubor zařízení je otevřený. Vygenerujte jej znovu, zkontrolujte a sami nahrajte do zařízení.",
        "relayWiringGuide": "Průvodce zapojením relé",
        "relayWiringPreview": "Náhled zapojení relé",
        "requireConfirmationPinFreeActions": "Vyžadovat potvrzení u akcí bez PIN",
        "resolvedSpiBus": "Sběrnice SPI vyřešena: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Přijata RF dávka",
        "rfBurstTarget": "Cíl RF dávky",
        "rfReceiverGpio": "GPIO RF přijímače",
        "routingLegend": "Legenda vedení",
        "rowsFirst": "nejdřív řádky",
        "rowsFirst2": "Nejdřív řádky",
        "rubisePanelSetting": "Použít nastavení panelu RUBISE",
        "saveBeforeGenerating": "Před generováním YAML modul uložte, aby se exportovalo prohozené mapování.",
        "savedModuleUsedOptionalSecrets": "Ukládá se s tímto modulem a používá se v nepovinném náhledu secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Ukládá se s tímto modulem a zapisuje se přímo do hlavního YAML.",
        "screenText": "Text na obrazovce",
        "seconds": "Sekundy",
        "secretsModeExplainer": "Režim secrets.yaml udržuje hlavní YAML zařízení čistý a odkazuje na názvy uložené v secrets.yaml ESPHome. Prostý režim zapisuje skutečné hodnoty klíčů a hesel přímo do vygenerovaného YAML.",
        "secretsModeKeepsMainYaml": "Režim tajemství udržuje hlavní YAML čistý a může vygenerovat odpovídající náhled secrets.yaml. Prostý režim zapisuje citlivé hodnoty přímo do YAML zařízení.",
        "secretsYamlKeyFallbackProvisioning": "Klíč secrets.yaml pro heslo záložního přístupového bodu nastavení. Hesla ESPHome/WPA musí mít alespoň 8 znaků.",
        "secretsYamlKeyUsedEsphome": "Klíč secrets.yaml, který ESPHome používá pro šifrování API.",
        "secretsYamlKeyUsedLegacy": "Klíč secrets.yaml používaný pro staré heslo OTA ESPHome.",
        "selectGpio": "Vybrat GPIO",
        "selectManagedSensor": "Vybrat spravovaný senzor",
        "sendWithoutPin": "Odeslat bez PIN",
        "sensorEventRepeatInterval": "Interval opakování událostí senzorů",
        "sensorEventWakeDuration": "Doba bdělosti na událost senzoru",
        "sensorLeds": "LED senzorů",
        "sensorOfType": "Senzor typu {{type}}",
        "sensorWakeDuration": "Doba bdělosti na senzor",
        "sentUpstreamHomeAlarm": "odesláno do RUBISE",
        "setHardwareSwitchesJumpersSpi": "Před zapnutím napájení přepněte hardwarové přepínače/propojky do režimu SPI",
        "setPn532BoardSwitchesJumpers": "Před zapnutím napájení přepněte přepínače nebo propojky na desce PN532 do režimu SPI. Dodržte požadavky na napětí vytištěné na vašem konkrétním modulu.",
        "setupApPasswordValue": "Hodnota hesla přístupového bodu nastavení",
        "setupApSecretName": "Název tajemství přístupového bodu nastavení",
        "setupApSecurity": "Zabezpečení přístupového bodu nastavení",
        "shownHomeAssistantUsedSetup": "Zobrazuje se v Home Assistantu a používá se pro název přístupového bodu nastavení.",
        "showsTimeAlarmStateMost": "Zobrazuje čas, stav poplachu a poslední aktivitu spravovaného senzoru.",
        "signalFlow": "Tok signálu",
        "singleColumnLayoutShownSmaller": "Pro menší skupiny senzorů se zobrazuje jednosloupcové rozložení.",
        "singleLedsShownStandardTwo": "Jednotlivé LED jsou zobrazeny jako standardní dvoupinové součástky. Napájecí a společné zpětné vodiče jsou vidět jen v rozložení pinů a nevedou se.",
        "spiDisplayHeader": "Záhlaví displeje SPI",
        "startupMessageDuration": "Doba zobrazení úvodní zprávy",
        "startupScreenDuration": "Doba zobrazení úvodní obrazovky",
        "stateChangeRepeatInterval": "Interval opakování změn stavu",
        "stateCheckerCaption": "Kontrola stavu přiřazuje každé místo LED spravovanému senzoru RUBISE, takže panel na zařízení odráží skutečná ID správce senzorů místo pevných názvů.",
        "stateCheckerReusesVerifiedDisplay": "Kontrola stavu znovu používá seznam ověřených předvoleb displeje poplachového panelu, ale zde se generují jen funkce displeje a výstupů.",
        "stateCheckerUsesManagedSensor": "Kontrola stavu používá ID spravovaných senzorů RUBISE. Senzory přiřazujte v tomto generátoru místo pevného zapsání sensor_1, sensor_2 a podobně.",
        "stateCheckerWiringGuide": "Průvodce zapojením kontroly stavu",
        "stateCheckerWiringPreview": "Náhled zapojení kontroly stavu",
        "stateHeartbeatWakeDuration": "Doba bdělosti na heartbeat stavu",
        "stateUpdateWakeDuration": "Doba bdělosti na aktualizaci stavu",
        "stateWakeDuration": "Doba bdělosti na stav",
        "switchBetweenSecondsMillisecondsEditing": "Při úpravě časů displeje a LED přepínejte mezi sekundami a milisekundami.",
        "taggedBlue": "Označeno jako modrá",
        "taggedGreen": "Označeno jako zelená",
        "taggedRed": "Označeno jako červená",
        "theseLabelsFeedStraightGenerated": "Tyto štítky přímo napájejí vygenerovanou lambdu displeje, takže po exportu můžete texty panelu měnit bez ruční úpravy YAML.",
        "theseLabelsFeedStraightGenerated2": "Tyto štítky přímo napájejí vygenerovanou lambdu displeje kontroly stavu, takže po exportu můžete texty panelu přizpůsobit bez ruční úpravy YAML.",
        "timingEditorUnits": "Jednotky editoru časování",
        "timingValuesStoredMillisecondsCan": "Časy se ukládají v milisekundách. Zde je můžete upravovat v sekundách nebo v surových milisekundách.",
        "timingsOptionalDisplayWordingState": "Volitelné časy a texty displeje pro panel kontroly stavu.",
        "transistorDriverStage5vActive": "Pro aktivní bzučáky 5 V použijte tranzistor nebo budicí stupeň. Generátor zachovává stejnou logiku GPIO, ale hardwarová cesta musí být oddělená.",
        "triggerRepeatInterval": "Interval opakování při spuštění",
        "triggeredWakeDuration": "Doba bdělosti na spuštění",
        "uartLinesCrossEsp32Tx": "Vedení UART se kříží: TX ESP32 → RX čtečky a TX čtečky → RX ESP32. Použijte společnou zem a napětí, které požaduje přesný model čtečky.",
        "unassigned": "Nepřiřazeno",
        "upThreeSeparateSingleColor": "Použijte až tři nezávislé jednobarevné LED. Když je označíte jako červenou, zelenou a modrou, chovají se jako samostatný indikátor RGB.",
        "usedGenerateOptionalSecretsYaml": "Používá se pro vygenerování nepovinného náhledu secrets.yaml. Pokud je zadáno, musí mít alespoň 8 znaků.",
        "usedGenerateOptionalSecretsYaml2": "Používá se pro vygenerování nepovinného náhledu secrets.yaml.",
        "usedOledDisplayBus": "Používá se pro sběrnici displeje OLED.",
        "useful3x3KeypadsPanelsDedicated": "Užitečné pro klávesnice 3x3 nebo panely s vyhrazenými tlačítky Doma/Pryč/Odstřežit.",
        "usesEsphomeFingerprintGrowOver": "Používá fingerprint_grow z ESPHome přes UART. Registraci a ověřování centrálně zajišťuje správce přístupových údajů.",
        "vcc3v3GndGroundIrq": "VCC: pouze 3V3 · GND: Zem · IRQ: Nezapojeno",
        "visualGuideDisplayBusSensor": "Vizuální průvodce sběrnicí displeje a výstupy LED senzorů aktuálně přiřazenými v generátoru.",
        "visualGuideEsp32RelayBoard": "Vizuální průvodce deskou relé ESP32 a zapojením RF přijímače.",
        "wakeDisplayShowState": "Probudit displej / zobrazit stav",
        "wiringBoardPins": "Piny na vaší desce",
        "wiringBoardPinsHelp": "Spočítejte piny podél obou okrajů desky a vyberte zde stejný počet.",
        "wiringBuiltInScreen": "Vestavěno v desce, není co připojovat.",
        "wiringChoiceCaution": "{{net}}, používá ho i samotný ESP32",
        "wiringChoiceSwap": "{{net}}, prohodit s {{pin}}",
        "wiringChoosePin": "Vyberte pin",
        "wiringClear": "Zrušit odškrtnutí",
        "wiringFit": "Přizpůsobit oknu",
        "wiringFixAll": "Opravit vše",
        "wiringFixMove": "Přesunout na {{pins}}",
        "wiringFixScreen": "Použít tyto piny",
        "wiringFixUse": "Použít {{pins}}",
        "wiringGenericBoard": "RUBISE nezná rozmístění pinů na této desce, proto uvádí jen ty použité. Řiďte se názvy natištěnými na desce.",
        "wiringIntro": "Ukažte na vodič, pin nebo součástku a uvidíte, kam vede. Každé hotové spojení si odškrtněte.",
        "wiringIssueBoot": "ESP32 při startu kontroluje i tyto piny: {{pins}}. Pokud se deska se vším zapojeným nespustí, přesuňte jeden z nich na jiný pin.",
        "wiringIssueBuiltIn": "Displej na této desce je zapojen na pevné piny, nastavení jim proto musí odpovídat: {{pins}}.",
        "wiringIssueConflict": "{{pin}} je použit vícekrát: {{parts}}.",
        "wiringIssueConsole": "Připojení USB používá také tyto piny: {{pins}}. Nahrávání přes USB může selhat, dokud je k nim něco připojeno.",
        "wiringIssueFlash": "{{pin}} patří vlastní paměti ESP32 a nelze ho použít.",
        "wiringIssueInputOnly": "{{pin}} umí signály jen číst, takže nemůže ovládat {{parts}}.",
        "wiringIssueMissing": "{{pin}} zatím nemá pin.",
        "wiringIssueNoPull": "{{pin}} nemá uvnitř ESP32 žádný pull rezistor, takže pro {{parts}} by bylo nutné ho přidat ručně.",
        "wiringIssueNotOnBoard": "{{pin}} není mezi piny této desky.",
        "wiringIssueOctal": "Desky s přídavnou pamětí (název modulu končí na R8 nebo R16) pro ni používají tyto piny: {{pins}}. Než tam něco připojíte, zkontrolujte svou desku.",
        "wiringMove": "{{pin}} je na {{net}}. Chcete-li ho přesunout, vyberte rozsvícený pin. Zelené piny jsou volné. Oranžové obsadil jiný vodič, který si pak vymění místo, nebo mají na ESP32 druhou úlohu.",
        "wiringMoveMissing": "{{pin}} zatím nemá pin. Vyberte jeden z rozsvícených pinů.",
        "wiringMoveNone": "Žádný jiný pin na této desce se pro {{pin}} nehodí.",
        "wiringMoveTo": "Přesunout na",
        "wiringNeedBaseResistor": "Rezistor 1 kΩ, pro tranzistor",
        "wiringNeedBreadboard": "Nepájivé pole nebo deska k pájení",
        "wiringNeedButton": "Tlačítko",
        "wiringNeedBuzzer3": "Aktivní bzučák, 3,3 V",
        "wiringNeedBuzzer5": "Aktivní bzučák, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Rezistor 220–330 Ω, pro LED",
        "wiringNeedPullResistor": "Rezistor 10 kΩ, pro piny bez vnitřního rezistoru",
        "wiringNeedRgbAnode": "RGB LED, společná anoda",
        "wiringNeedRgbCathode": "RGB LED, společná katoda",
        "wiringNeedTransistor": "Tranzistor NPN, například BC547 nebo 2N2222",
        "wiringNeedUsb": "Kabel USB, který přenáší i data, nejen napájení",
        "wiringNeedWires": "Propojovací vodiče, raději o pár víc",
        "wiringNeeds": "Co budete potřebovat",
        "wiringNoFreePin": "Nezbývá na to žádný volný pin. Vypněte některou součástku nebo použijte desku s více piny.",
        "wiringNotConnected": "Nezapojeno",
        "wiringPinCount": "Počet pinů: {{count}}",
        "wiringPlaceLeft": "Levý okraj desky, pin {{hole}} od konce s anténou",
        "wiringPlaceLeftInner": "Levá strana, vnitřní řada, pin {{hole}} od konce s anténou",
        "wiringPlaceRight": "Pravý okraj desky, pin {{hole}} od konce s anténou",
        "wiringPlaceRightInner": "Pravá strana, vnitřní řada, pin {{hole}} od konce s anténou",
        "wiringPreview": "Náhled zapojení",
        "wiringPrint": "Tisk",
        "wiringPrintCheck": "Zkontrolujte, než cokoli připojíte",
        "wiringPrintPart": "Součástka",
        "wiringPrintPin": "Pin na součástce",
        "wiringPrintPlace": "Kde ho najdete",
        "wiringPrintProblems": "Vyřešte tyto problémy, než cokoli připojíte",
        "wiringPrintTarget": "Připojit k",
        "wiringPrintWires": "Spojení",
        "wiringProgress": "Zapojeno {{done}} z {{total}}",
        "wiringRail": "Lišta {{net}}",
        "wiringRailHint": "Lišta je jedna dlouhá řada nepájivého pole nebo malá svorkovnice. Napájí ji jeden vodič z desky a připojí se k ní každá součástka, která potřebuje {{net}}.",
        "wiringRails": "Napájecí lišty",
        "wiringResistor": "Rezistor 220–330 Ω v sérii s každou barvou",
        "wiringSave": "Uložit obrázek",
        "wiringStepBack": "Zpět",
        "wiringStepCount": "Vodič {{step}} z {{total}}",
        "wiringStepDone": "Hotovo, další",
        "wiringStepPower": "Při zapojování vodičů mějte desku odpojenou od napájení.",
        "wiringStepSkip": "Přeskočit",
        "wiringSteps": "Zapojit krok za krokem",
        "wiringStepsFinished": "Vše je zapojeno",
        "wiringStepsFinishedHelp": "Než desku zapojíte do napájení, ještě jednou zkontrolujte, že se žádný vodič 3V3 ani 5V nedotýká GND.",
        "wiringStepsLeave": "Zobrazit vše",
        "wiringTick": "{{part}}: {{pin}} na {{target}}",
        "wiringTransistor": "Použijte tranzistor NPN, například BC547 nebo 2N2222. Pořadí jeho vývodů (C, B, E) se podle typu liší, proto si ho ověřte.",
        "wiringUartCross": "TX a RX se mezi modulem a deskou kříží",
        "wiringVoltageChoice": "Zkontrolujte svůj modul: některé potřebují 3,3 V, jiné 5 V.",
        "wiringWhichBoard": "Vaše deska",
        "wiringWhichBoardHelp": "Desky s tímto ID existují ve více provedeních. Vyberte to, které vypadá jako vaše.",
        "wiringZoomIn": "Přiblížit",
        "wiringZoomOut": "Oddálit",
        "writePlainValuesYaml": "Zapsat prosté hodnoty do YAML",
        "writtenDirectlyMainYaml": "Zapisuje se přímo do hlavního YAML.",
        "writtenDirectlyMainYamlMust": "Zapisuje se přímo do hlavního YAML. Musí mít alespoň 8 znaků.",
        "yamlCopied": "YAML zkopírován.",
        "yamlGenerated": "YAML vygenerován.",
        "messages": {
          "state_checker_startup": {
            "title": "Spuštění a klid",
            "description": "Otevře text zobrazený, zatímco se displej spouští, čeká na čas nebo je odpojen od Home Assistantu.",
            "fields": {
              "startup_title": {
                "label": "Úvodní název",
                "help": "Horní záhlaví zobrazené během spuštění."
              },
              "startup_line1": {
                "label": "Úvodní řádek 1",
                "help": "Hlavní úvodní řádek, zatímco se kontrola připojuje."
              },
              "startup_line2": {
                "label": "Úvodní řádek 2",
                "help": "Vedlejší úvodní řádek pod záhlavím."
              },
              "no_time": {
                "label": "Štítek bez času",
                "help": "Zobrazí se, když kontrola ještě nemá platné hodiny."
              },
              "ha_off": {
                "label": "Štítek HA offline",
                "help": "Zobrazí se, když Wi-Fi funguje, ale API HA je offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Překryvy senzorů a poplachu",
            "description": "Otevře štítky pro aktuální aktivitu senzorů, záložní název senzoru a zprávy o zastřežení a odpočtu.",
            "fields": {
              "sensor_title": {
                "label": "Název události senzoru",
                "help": "Zobrazí se, dokud je aktivní překryv LED nebo události senzoru."
              },
              "sensor_fallback": {
                "label": "Záložní název senzoru",
                "help": "Používá se, když Home Assistant neposkytne název senzoru."
              },
              "alarm_fallback": {
                "label": "Záložní štítek poplachu",
                "help": "Záložní text, pokud spuštěný poplach nemá štítek senzoru."
              },
              "pending_title": {
                "label": "Název zastřežení",
                "help": "Zobrazí se, zatímco systém odpočítává do zastřeženého stavu."
              },
              "entry_title": {
                "label": "Název zpoždění vstupu",
                "help": "Zobrazí se, zatímco běží zpoždění vstupu a systém lze ještě odstřežit."
              },
              "pending_default_mode": {
                "label": "Záložní režim při zastřežení",
                "help": "Používá se, když chybí text zastřeženého režimu."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Zprávy párování",
            "description": "Otevře štítky používané během párování a pro výsledky úspěch, duplicita nebo selhání.",
            "fields": {
              "pairing_title": {
                "label": "Název párování",
                "help": "Záhlaví zobrazené, dokud je aktivní režim párování."
              },
              "pairing_result_title": {
                "label": "Název výsledku párování",
                "help": "Záhlaví zobrazené po dokončení párování."
              },
              "pairing_success": {
                "label": "Text úspěšného párování",
                "help": "Hlavní text zobrazený při úspěšném párování."
              },
              "pairing_duplicate": {
                "label": "Text duplicitního párování",
                "help": "Hlavní text zobrazený, když je senzor již znám."
              },
              "pairing_fail": {
                "label": "Text neúspěšného párování",
                "help": "Hlavní text zobrazený při neúspěšném párování."
              }
            }
          },
          "startup_idle": {
            "title": "Spuštění a klid",
            "description": "Otevře text zobrazený, zatímco se panel spouští, čeká na čas nebo je nečinný, aniž by byl ještě plně připojen.",
            "fields": {
              "startup_title": {
                "label": "Úvodní název",
                "help": "Horní záhlaví zobrazené během úvodní obrazovky."
              },
              "startup_line1": {
                "label": "Úvodní řádek 1",
                "help": "První hlavní řádek, zatímco se panel připojuje."
              },
              "startup_line2": {
                "label": "Úvodní řádek 2",
                "help": "Vedlejší řádek pod úvodní zprávou."
              },
              "no_time": {
                "label": "Štítek bez času",
                "help": "Zobrazí se, když panel ještě nemá platné hodiny."
              },
              "ha_off": {
                "label": "Štítek HA offline",
                "help": "Zobrazí se, když je panel napájen, ale Home Assistant není připojen."
              }
            }
          },
          "arming_pin": {
            "title": "Zastřežení a výzvy k PIN",
            "description": "Otevře text používaný pro odpočet, připravenost zadání PIN a místní tok klávesnice.",
            "fields": {
              "pending_title": {
                "label": "Název zastřežení",
                "help": "Záhlaví zobrazené, zatímco systém odpočítává do zastřeženého režimu."
              },
              "entry_title": {
                "label": "Název zpoždění vstupu",
                "help": "Zobrazí se, zatímco běží zpoždění vstupu a systém lze ještě odstřežit."
              },
              "pending_default_mode": {
                "label": "Záložní režim při zastřežení",
                "help": "Záložní text režimu zobrazený, když konkrétní zastřežený režim není dostupný."
              },
              "pin_ready_title": {
                "label": "Název „PIN připraven“",
                "help": "Záhlaví zobrazené po zadání číslic, když panel čeká na akci."
              },
              "pin_ready_detail": {
                "label": "Podrobnost „PIN připraven“",
                "help": "Menší řádek nápovědy zobrazený pod záhlavím „PIN připraven“."
              },
              "action_selected_title": {
                "label": "Název vybrané akce",
                "help": "Malé záhlaví zobrazené po výběru akce zastřežení nebo odstřežení, když panel čeká na ověření."
              },
              "pin_confirm_detail": {
                "label": "Podrobnost potvrzení",
                "help": "Menší řádek nápovědy zobrazený po výběru akce, obvykle s výzvou, aby uživatel zadal PIN a potvrdil #."
              },
              "pinless_confirm_detail": {
                "label": "Podrobnost potvrzení bez PIN",
                "help": "Řádek nápovědy zobrazený, když akce bez PIN čeká na potvrzení."
              },
              "cmd_pin_entry": {
                "label": "Štítek zadávání PIN",
                "help": "Text překryvu příkazu zobrazený při zadávání číslic."
              },
              "cmd_pin_ready": {
                "label": "Štítek „PIN připraven“",
                "help": "Text překryvu příkazu používaný, když tok klávesnice hlásí, že je PIN připraven."
              }
            }
          },
          "sensor_alarm": {
            "title": "Překryvy senzorů a poplachu",
            "description": "Otevře štítky používané, když se na obrazovce objeví aktivita senzorů, záložní stav poplachu nebo obecné překryvy příkazů.",
            "fields": {
              "sensor_title": {
                "label": "Název události senzoru",
                "help": "Záhlaví zobrazené nad aktuálním překryvem senzoru nebo události."
              },
              "sensor_fallback": {
                "label": "Záložní název senzoru",
                "help": "Používá se, když z Home Assistantu není dostupný název senzoru."
              },
              "alarm_fallback": {
                "label": "Záložní štítek poplachu",
                "help": "Záložní štítek používaný, když panel potřebuje obecný název poplachu."
              },
              "command_title": {
                "label": "Název příkazu",
                "help": "Záhlaví zobrazené nad dočasnými zprávami o příkazech nebo akcích."
              }
            }
          },
          "pairing": {
            "title": "Zprávy párování",
            "description": "Otevře text používaný během režimu párování a pro výsledky úspěch, duplicita nebo selhání.",
            "fields": {
              "pairing_title": {
                "label": "Název párování",
                "help": "Záhlaví zobrazené, dokud je aktivní režim párování."
              },
              "pairing_result_title": {
                "label": "Název výsledku párování",
                "help": "Záhlaví zobrazené při prezentaci výsledku párování."
              },
              "pairing_success": {
                "label": "Text úspěšného párování",
                "help": "Hlavní text výsledku při úspěšném párování."
              },
              "pairing_duplicate": {
                "label": "Text duplicitního párování",
                "help": "Hlavní text výsledku, když je senzor již znám."
              },
              "pairing_fail": {
                "label": "Text neúspěšného párování",
                "help": "Hlavní text výsledku, když párování selže."
              }
            }
          },
          "commands": {
            "title": "Štítky příkazů a akcí",
            "description": "Otevře krátké štítky místní zpětné vazby, když se panel probudí, připojí, ztratí Wi-Fi, provede akce nebo přečte události RFID/otisků prstů.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel připraven",
                "help": "Zobrazí se, když se panel spustil a je připraven."
              },
              "cmd_waiting_for_ha": {
                "label": "Čekání na HA",
                "help": "Zobrazí se, zatímco příkaz čeká na Home Assistant nebo když není dostupné připojení k API."
              },
              "cmd_ha_connected": {
                "label": "HA připojeno",
                "help": "Zobrazí se, když je obnoveno připojení k API HA."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi ztraceno",
                "help": "Zobrazí se, když panel ztratí připojení k Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Vstup vymazán",
                "help": "Zobrazí se poté, co akce vymazání vstupu smazala zadaný PIN."
              },
              "cmd_disarm_first": {
                "label": "Varování: nejdřív odstřežte",
                "help": "Zobrazí se při pokusu o zastřežení, zatímco je poplach spuštěn."
              },
              "cmd_arm_home": {
                "label": "Zastřežit (doma)",
                "help": "Štítek akce zobrazený, když panel žádá „Zastřežit (doma)“."
              },
              "cmd_arm_away": {
                "label": "Zastřežit (pryč)",
                "help": "Štítek akce zobrazený, když panel žádá „Zastřežit (pryč)“."
              },
              "cmd_arm_night": {
                "label": "Zastřežit (noc)",
                "help": "Štítek akce zobrazený, když panel žádá „Zastřežit (noc)“."
              },
              "cmd_arm_vacation": {
                "label": "Zastřežit (dovolená)",
                "help": "Štítek akce zobrazený, když panel žádá „Zastřežit (dovolená)“."
              },
              "cmd_arm_custom_bypass": {
                "label": "Vlastní vyřazení",
                "help": "Štítek akce zobrazený, když panel žádá vlastní vyřazení."
              },
              "cmd_disarm": {
                "label": "Odstřežit",
                "help": "Štítek akce zobrazený, když panel žádá „Odstřežit“."
              },
              "cmd_pairing": {
                "label": "Akce párování",
                "help": "Štítek akce zobrazený, když panel zahájí párování."
              },
              "cmd_no_action": {
                "label": "Žádná akce",
                "help": "Zobrazí se, když je klávesa nebo tlačítko záměrně namapováno tak, aby nedělalo nic."
              },
              "cmd_rfid_tag": {
                "label": "Štítek RFID",
                "help": "Zobrazí se, když je přečten štítek RFID/NFC."
              },
              "cmd_finger": {
                "label": "Snímání prstu",
                "help": "Zobrazí se, zatímco čtečka otisků prstů čeká na prst."
              },
              "cmd_finger_ok": {
                "label": "Prst rozpoznán",
                "help": "Zobrazí se, když čtečka otisků prstů hlásí úspěšnou shodu."
              },
              "cmd_finger_fail": {
                "label": "Prst nerozpoznán",
                "help": "Zobrazí se, když čtečka otisků prstů hlásí, že shoda nebyla nalezena."
              }
            }
          }
        },
        "types": {
          "relay": "Most RF přijímače na ESP32, který předává do Home Assistantu bufferované dávky 433 MHz.",
          "state_checker": "Panel aktivity poplachu na ESP32 s jednou LED na senzor a sdíleným displejem stavu.",
          "alarm_panel": "Poplachový panel na ESP32 s klávesnicí a displejem, s volitelnými tlačítky, RC522 a čtečkou otisků prstů.",
          "credential_reader": "Samostatná čtečka NFC/otisků prstů na ESP32 s volitelnou místní zpětnou vazbou o stavu."
        }
      }
    },
    "validation": {
      "required": "Povinné",
      "invalid": "Neplatné"
    },
    "dialogs": {
      "confirmDelete": "Potvrdit smazání",
      "confirm": "Potvrdit"
    },
    "notifications": {
      "title": "Oznámení",
      "general": {
        "label": "Obecné",
        "shortcuts": {
          "title": "Zkratky",
          "devices": {
            "title": "Zařízení",
            "description": "Zkontrolujte zařízení pro oznámení a chování vynucení hlasitosti.",
            "action": "Otevřít zařízení"
          },
          "groups": {
            "title": "Skupiny",
            "description": "Vytvářejte a udržujte skupiny oznámení.",
            "action": "Otevřít skupiny"
          },
          "rules": {
            "title": "Pravidla",
            "description": "Vyberte, kdo dostává jednotlivé události alarmu.",
            "action": "Otevřít pravidla"
          },
          "escalation": {
            "title": "Eskalace",
            "description": "Oslovte další cíle, pokud alarm nebo incident SOS zůstává nevyřešen.",
            "action": "Otevřít eskalaci"
          },
          "reminder": {
            "title": "Připomenutí",
            "description": "Nastavte připomínková oznámení při trvajícím spuštění.",
            "action": "Otevřít připomenutí"
          },
          "messageEditor": {
            "title": "Editor zpráv",
            "description": "Přizpůsobte text oznámení podle jazyka a události.",
            "action": "Otevřít editor zpráv"
          },
          "actionable": {
            "title": "Interaktivní oznámení",
            "description": "Umožněte důvěryhodným mobilním oznámením nabízet bezpečné akce alarmu a SOS.",
            "action": "Otevřít interaktivní oznámení"
          }
        }
      },
      "devices": {
        "label": "Zařízení",
        "defaultMode": "Výchozí režim oznámení",
        "defaultModeHelp": "Používá se pro každý typ oznámení, který na tomto zařízení nemá vlastní režim, včetně Alarm spuštěn a Připomenutí při trvajícím spuštění. Chování závažnosti, které jste nikdy nezměnili, se řídí tímto režimem a nikdy není hlasitější.",
        "severity": {
          "warning": "Varování",
          "info": "Informace",
          "critical": "Kritická",
          "emergency": "Nouzová"
        },
        "severityBehavior": {
          "title": "Chování podle závažnosti",
          "description": "Vyberte, zda každá závažnost odesílá tichá oznámení, s vibrací, nebo se zvukem.",
          "osWarning": "Operační systémy telefonů mohou stále uplatnit vlastní pravidla zvuku a soustředění, pokud není zapnuto vynucení hlasitosti.",
          "resetDefaults": "Obnovit výchozí"
        },
        "volumeOverride": {
          "title": "Vynucení hlasitosti",
          "description": "Pro vybrané závažnosti použít kritické obsahy oznámení, když je účinný režim Zvuk.",
          "allow": "Povolit vynucení hlasitosti/zařízení",
          "severities": "Závažnosti s vynucením",
          "profile": "Profil vynucení",
          "profileCritical": "Kritické oznámení",
          "profileAndroidAlarmStream": "Proud alarmu Androidu",
          "profileIosCritical": "Kritické upozornění iOS",
          "warning": "Zapněte jen pro závažnosti alarmu, které se mají prosadit přes běžné chování hlasitosti zařízení.",
          "test": "Odeslat zkušební kritické oznámení",
          "testSent": "Zkušební oznámení odesláno.",
          "testFailed": "Zkušební oznámení selhalo.",
          "lastTest": "Podrobnosti posledního testu",
          "effectiveMode": "Účinný režim",
          "overrideActive": "Vynucení aktivní",
          "service": "Služba",
          "payloadPreview": "Náhled obsahu",
          "platformUnknownChooseProfile": "Platforma nebyla zjištěna. Pro spolehlivé vynucení vyberte ručně Proud alarmu Androidu nebo Kritické upozornění iOS."
        },
        "platform": {
          "title": "Platforma",
          "detected": "Zjištěná platforma",
          "effective": "Účinná platforma",
          "source": "Zdroj",
          "confidence": {
            "label": "Spolehlivost",
            "high": "Vysoká",
            "medium": "Střední",
            "low": "Nízká",
            "unknown": "Neznámá"
          },
          "override": "Přepsání platformy",
          "auto": "Automatické zjištění",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Neznámá / opatrná",
          "help": "Automatické zjištění používá metadata mobilní aplikace Home Assistant, pokud jsou k dispozici. Pokud je zjištění špatné, vyberte ručně Android nebo iOS.",
          "detectedAndroidRecommendation": "Doporučený profil vynucení: Proud alarmu Androidu.",
          "detectedIosRecommendation": "Doporučený profil vynucení: Kritické upozornění iOS.",
          "unknownWarning": "Platforma nebyla zjištěna. Pro spolehlivé vynucení vyberte ručně Proud alarmu Androidu nebo Kritické upozornění iOS.",
          "profileMismatchWarning": "Vybraný profil neodpovídá zjištěné platformě. RUBISE váš výslovně zvolený profil přesto respektuje.",
          "sources": {
            "mobile_app_device_info": "Informace o zařízení z mobilní aplikace",
            "mobile_app_entities": "Entity mobilní aplikace",
            "service_name": "Název služby notify",
            "device_id": "ID zařízení",
            "manual": "Ruční přepsání",
            "auto": "Automatické zjištění",
            "unknown": "Neznámé"
          }
        },
        "defaultModeClarification": "Režim zvolený pro typ oznámení vždy vítězí. Jinak oznámení o alarmu, zpoždění vstupu, zastřežování a připomenutí používají tento výchozí režim bez ohledu na závažnost nastavenou režimem zastřežení nebo Editorem zpráv. Pravidla SOS a Upozornění senzorů používají chování závažnosti níže.",
        "receipts": {
          "title": "Sledování potvrzení od Companion",
          "description": "Pokud je to podporováno, požádejte aplikaci Home Assistant Companion o potvrzení, že telefon toto oznámení přijal. Neprokazuje to, že je uživatel přečetl.",
          "automatic": "Automaticky",
          "request": "Vždy vyžádat",
          "disabled": "Vypnuto"
        },
        "setupMoved": {
          "open": "Otevřít Zařízení pro oznámení",
          "enabled": "Zapnutých: {{count}}",
          "enabled_one": "{{count}} zapnutý",
          "enabled_few": "{{count}} zapnuté",
          "removed": "Odebraných: {{count}}",
          "removed_one": "{{count}} odebraný",
          "removed_few": "{{count}} odebrané",
          "total": "Aktivních cílů: {{count}}",
          "total_one": "{{count}} aktivní cíl",
          "total_few": "{{count}} aktivní cíle",
          "title": "Nastavení zařízení pro oznámení se přesunulo",
          "help": "Skupiny, pravidla událostí, zásady eskalace, šablony Editoru zpráv a historie oznámení zůstávají v Oznámeních.",
          "description": "Zjišťování zařízení, předvolby odesílání, testování, opravy, zabezpečení Companion a odebrání se nyní spravují společně v Zařízeních."
        },
        "lockScreenPrivacy": {
          "full": "Zobrazit celý obsah",
          "title": "Soukromí na zamčené obrazovce",
          "hide_sensitive": "Skrýt citlivé podrobnosti",
          "generic": "Zobrazit obecné upozornění na alarm",
          "hide_names": "Skrýt jména uživatelů a senzorů",
          "duress": "Oznámení o nátlaku vždy používají nenápadné obecné upozornění a nikdy nezobrazují akce ani média.",
          "companionNote": "V aplikaci Companion tento text nahrazuje celé upozornění, ne jen zobrazení na zamčené obrazovce, a skrytá upozornění nemají tlačítka ani obrázky. Kopie Companion telefonu, který přešel na RUBISE, se také řídí přísnějším nastavením RUBISE.",
          "description": "Vyberte, co smí aplikace RUBISE zobrazit před odemknutím telefonu. Rozhodující schránka oznámení zůstává beze změny."
        },
        "alarmPresentation": {
          "title": "Upozornění na spuštěný alarm",
          "description": "Jak toto zařízení zobrazí spuštěný alarm nebo SOS. Upozornění na nátlak zůstávají vždy nenápadná.",
          "defaultsPanel": "Ovládací panely alarmu začínají upozorněním na celou obrazovku a sirénou alarmu.",
          "defaultsPersonal": "Osobní telefony začínají běžným oznámením.",
          "style": "Styl upozornění",
          "styles": {
            "notification": "Oznámení",
            "full_screen": "Celá obrazovka, přes zamčenou obrazovku"
          },
          "sound": "Zvuk",
          "sounds": {
            "default": "Stejně jako v nastavení oznámení",
            "alarm": "Siréna alarmu",
            "notification": "Zvuk oznámení",
            "vibrate": "Jen vibrace",
            "silent": "Tiše"
          },
          "persistent": "Ponechat, dokud se nevyřídí",
          "repeatSound": "Opakovat zvuk, dokud se neotevře",
          "reset": "Použít výchozí"
        },
        "actionInput": {
          "title": "Tlačítka alarmu",
          "description": "Jak tento telefon potvrzuje z oznámení Odstřežit, Ztlumit sirénu a Falešný poplach. Stačí PIN alarmu, i ze zamčené obrazovky.",
          "noScreenLock": "Tento telefon nemá zámek obrazovky, proto se používá klávesnice PIN, dokud jej nenastavíte.",
          "methods": {
            "device_unlock": "Odemknout tento telefon (bez PIN)",
            "pin_keypad": "Vyskakovací klávesnice PIN",
            "pin_reply": "Zadat PIN v oznámení"
          }
        },
        "receives": {
          "title": "Co toto zařízení přijímá",
          "description": "Majitel každého telefonu to může změnit v aplikaci RUBISE. Bezpečnostní upozornění a upozornění, která označíte jako vždy zapnutá, nelze vypnout.",
          "loadFailed": "Tento seznam se nepodařilo načíst. Zkuste to znovu.",
          "skipOwnActions": "Přeskočit mé vlastní akce",
          "skipOwnActionsHelp": "Neoznamovat tomuto zařízení, když samo alarm zastřežilo nebo odstřežilo. Alarmy, SOS a selhání projdou vždy.",
          "reasons": {
            "groups": "Od: {groups}",
            "direct": "Uvedeno v pravidle",
            "sensorRules": "Z pravidel {rules}",
            "safety": "Vždy zapnuto kvůli bezpečnosti",
            "admin": "Vždy zapnuto (nastavili jste vy)",
            "opt_in": "Neodesílá se jeho skupinám; majitel to může zapnout",
            "rule_off": "Vypnuto v pravidlech",
            "admins_only": "Zapnout to mohou jen správci",
            "not_offered": "Tomuto zařízení nenabízeno"
          },
          "viaPerson": "jako {{name}}"
        },
        "phoneSettings": {
          "title": "Tento telefon používá vlastní nastavení oznámení",
          "upToDate": "Aktuální vůči Home Assistant",
          "waiting": "Čeká se, až telefon synchronizuje nejnovější změny"
        }
      },
      "groupTab": "Skupiny",
      "rules": "Pravidla",
      "reminder": "Připomenutí",
      "enableNotifications": "Zapnout oznámení",
      "enableNotificationsHelp": "Umožní RUBISE Home Alarm odesílat oznámení na nastavené cíle.",
      "noTargets": "Nejsou nastaveny žádné cíle oznámení.",
      "silent": "Tiše",
      "vibrate": "Vibrace",
      "sound": "Zvuk",
      "sameAsNotificationMode": "Stejně jako režim oznámení",
      "customEventMeta": "Vlastní událost: {{event}}",
      "notificationLanguage": "Jazyk oznámení",
      "delivery": "Odesílání",
      "deliveryHelp": "Tento cíl místo mobilních oznámení posílá vlastní události.",
      "notificationMode": "Režim oznámení",
      "notificationModeHelp": "Určuje, jak toto zařízení přijímá oznámení.",
      "escalation": "Eskalace",
      "escalationHelp": "Opakujte oznámení, dokud je alarm aktivní.",
      "repeatInterval": "Interval opakování (sekundy)",
      "maxRepeats": "Maximální počet opakování",
      "maxRepeatsHelp": "0 = opakovat, dokud alarm není neaktivní.",
      "escalationOverride": "Režim eskalace",
      "virtualAllHelp": "Virtuální skupina obsahující všechna zapnutá zařízení pro oznámení.",
      "builtInGroupHelp": "Vestavěná skupina spravovaná RUBISE Home Alarm.",
      "customGroupHelp": "Vlastní skupina cílů oznámení.",
      "noDevices": "Žádná zařízení.",
      "noEnabledDevices": "Žádná zapnutá zařízení.",
      "customGroups": "Vlastní skupiny",
      "customGroupsHelp": "Vytvořte opakovaně použitelné skupiny oznámení pro pravidla.",
      "addGroup": "Přidat skupinu",
      "editGroup": "Upravit skupinu",
      "addNotificationGroup": "Přidat skupinu oznámení",
      "groupName": "Název skupiny",
      "groupNameRequired": "Název skupiny je povinný.",
      "internalKey": "Interní klíč",
      "builtInFixedKey": "Tato vestavěná skupina používá pevný klíč.",
      "members": "Členové",
      "noTargetsConfigured": "Nejsou nastaveny žádné cíle.",
      "nobody": "Nikdo",
      "ruleHelp": "Vyberte, které skupiny nebo zařízení dostávají jednotlivé typy událostí.",
      "disabled": "vypnuto",
      "enabled": "zapnuto",
      "notifyGroups": "Oznámit skupinám",
      "stillTriggeredReminder": "Připomenutí aktivity při trvajícím spuštění",
      "stillTriggeredReminderHelp": "Po uplynutí prodlevy posílejte připomenutí, dokud je alarm stále spuštěn. U připomenutí podle aktivity ponechte požadavek na novou aktivitu senzoru, nebo jej pro připomenutí podle časovače vypněte.",
      "requireNewSensorEvent": "Vyžadovat novou aktivitu senzoru",
      "requireNewSensorEventHelp": "Když je zapnuto, připomenutí se posílají jen po nové aktivitě senzoru po uplynutí prodlevy. Vypněte, aby se při trvajícím spuštění alarmu posílala připomenutí podle časovače.",
      "useWatchdogDelay": "Použít dobu spuštění alarmu jako prodlevu",
      "useWatchdogDelayHelp": "Použije dobu spuštění alarmu v režimu zastřežení jako prodlevu připomenutí aktivity.",
      "customDelay": "Prodleva připomenutí aktivity (sekundy)",
      "eventTypes": {
        "alarm_triggered": "Alarm spuštěn",
        "alarm_armed": "Alarm zastřežen",
        "alarm_disarmed": "Alarm odstřežen",
        "failed_pin": "Chybný PIN",
        "locked_out": "Účet zamčen",
        "sensor_anomaly": "Anomálie senzoru",
        "sos_triggered": "SOS / nátlak",
        "entry_delay_started": "Zahájeno zpoždění vstupu",
        "alarm_still_triggered_reminder": "Alarm stále spuštěn (připomenutí)",
        "sensor_offline": "Senzor offline",
        "sensor_battery_low": "Slabá baterie senzoru",
        "sensor_tamper": "Sabotáž senzoru",
        "sensor_alert": "Upozornění senzorů",
        "armed_with_open_sensors": "Zastřeženo s otevřenými senzory"
      },
      "groups": {
        "builtin": {
          "all": "Všechna zařízení",
          "securityAdmin": "Správci zabezpečení"
        }
      },
      "notifyGroupsLabel": "Skupiny k upozornění",
      "modes": {
        "silent": "Tiše",
        "vibrate": "Vibrace",
        "sound": "Zvuk"
      },
      "messageEditor": {
        "title": "Editor zpráv",
        "description": "Přizpůsobte nadpisy a zprávy oznámení. Šablony lze přepsat globálně podle jazyka nebo pro konkrétní zařízení pro oznámení. Pokud je vlastní šablona neplatná, RUBISE se vrátí k bezpečným výchozím hodnotám, takže oznámení nejsou nikdy blokována.",
        "enableCustomTemplates": "Zapnout vlastní šablony zpráv",
        "enableCustomTemplatesHelp": "Když je vypnuto, RUBISE pro každé oznámení používá vestavěné výchozí hodnoty jazyka.",
        "language": {
          "label": "Jazyk",
          "devicesUsing": "Tento jazyk oznámení používá zařízení: {count}.",
          "impact": "Změny zde ovlivní zařízení: {count}, pokud nemají vlastní přepsání zařízení."
        },
        "eventType": {
          "label": "Typ události",
          "defaultDescription": "Šablona pro tuto událost oznámení."
        },
        "editor": "Šablona",
        "titleField": "Nadpis",
        "messageField": "Zpráva",
        "subtitleField": "Podnadpis",
        "imageField": "Obrázek oznámení",
        "imageHelp": "Volitelná cesta Home Assistant začínající /api/ nebo /local/. RUBISE stáhne jeden obrázek přímo pod přihlášeným účtem; přesměrování, nepodporované typy a soubory nad 2 MB se odmítnou.",
        "imagePreview": "Obrázek: {path}",
        "advancedActions": "Volitelné popisky akcí",
        "primaryAction": "Popisek hlavní akce",
        "secondaryAction": "Popisek vedlejší akce",
        "actionLabelsHelp": "Popisky akcí se ukládají pro podporované platformy oznámení. Nechte prázdné, aby se zdědily výchozí.",
        "placeholders": {
          "title": "Dostupné proměnné",
          "description": "Kliknutím na proměnnou ji zkopírujete. Povoleny jsou jen uvedené proměnné; neznámé nebo nebezpečné proměnné se při ověření odmítnou. Pro text srozumitelný příjemcům používejte proměnné s přeloženými popisky, například {mode_label}, {alarm_state_label} a {severity_label}.",
          "translatedLabels": "Přeložené popisky",
          "translatedLabelsHelp": "Použijte je pro stavy alarmu, režimy, závažnost, typy senzorů, zdroje, akce, výsledky a důvody ve vybraném jazyce oznámení.",
          "namesAndIds": "Názvy a ID",
          "namesAndIdsHelp": "Názvy a identifikátory z události, například podrobnosti o senzoru, zóně, uživateli, incidentu, pravidlu nebo plánu.",
          "timing": "Čas",
          "timingHelp": "Čitelné časové proměnné, například {duration_text} a {remaining_text}, se lokalizují do vybraného jazyka oznámení.",
          "rawAdvanced": "Surové pokročilé hodnoty",
          "rawAdvancedHelp": "Surové proměnné se mohou hodit pro diagnostiku nebo externí automatizace, ale mohou zobrazit uložená ID, například armed_home.",
          "other": "Další proměnné",
          "otherHelp": "Další bezpečné hodnoty podporované touto událostí oznámení."
        },
        "preview": {
          "title": "Náhled",
          "action": "Zobrazit náhled zprávy",
          "ok": "Náhled v pořádku",
          "invalid": "Neplatná šablona"
        },
        "defaultPreview": "Výchozí pro jazyk",
        "customPreview": "Vlastní náhled",
        "resetEvent": "Obnovit událost",
        "resetLanguage": "Obnovit jazyk",
        "resetAll": "Obnovit všechny šablony",
        "sendTest": "Odeslat test",
        "testTarget": "Cíl testu",
        "selectTarget": "Vyberte zařízení nebo skupinu",
        "testHelp": "Odešle zkušební oznámení s ukázkovými daty události. Směrování a chování závažnosti zůstávají beze změny.",
        "testSent": "Zkušební oznámení odesláno.",
        "saved": "Šablona oznámení uložena.",
        "futureReady": "Tento typ události je pro šablony dostupný, ale aktuální postup jej zatím nemusí vysílat.",
        "emergencyWarning": "Zprávy SOS, nátlaku a spuštěného alarmu jsou nouzové zprávy. Udržujte je jasné a snadno rozpoznatelné.",
        "fallback": {
          "custom": "Používá se vlastní šablona",
          "languageDefault": "Používá se výchozí pro jazyk",
          "englishDefault": "Používá se výchozí angličtina",
          "hardcoded": "Používá se nouzová náhrada"
        },
        "validation": {
          "empty_required": "Toto pole je u této nouzové události povinné",
          "unsupported_syntax": "Podporovány jsou jen jednoduché proměnné {name}. Závorky, hranaté závorky, | a ; nejsou povoleny.",
          "invalid_media_path": "Použijte bezpečnou cestu k obrázku Home Assistant /api/ nebo /local/",
          "media_placeholders_not_supported": "Cesty k obrázkům nemohou obsahovat proměnné",
          "unknown_placeholder": "Neznámá proměnná",
          "sensitive_placeholder": "Citlivé proměnné nejsou povoleny",
          "too_long": "Text je příliš dlouhý",
          "missing_recommended_placeholder": "Chybí doporučená proměnná",
          "critical_terms_missing": "Nouzové šablony musí jasně uvádět druh nouze",
          "target_required": "Vyberte cíl testu",
          "save_failed": "Uložení se nezdařilo",
          "preview_failed": "Náhled se nezdařil",
          "test_failed": "Test se nezdařil",
          "invalid": "Neplatná šablona",
          "errorTitle": "Chyba šablony",
          "raw_duration_seconds": "Používají se surové sekundy. Pro přirozenější oznámení použijte {duration_text} nebo {remaining_text}.",
          "raw_enum_placeholder": "Tato proměnná vkládá interní hodnotu. Pro přeložený text oznámení použijte odpovídající proměnnou *_label."
        },
        "importExport": "Import / export",
        "importExportHelp": "Exportují se jen vlastní přepsání. Importy se před nahrazením stávajících přepsání ověří.",
        "exportTemplates": "Exportovat šablony",
        "importTemplates": "Importovat šablony",
        "importJson": "JSON šablon",
        "importInvalidJson": "Import šablon musí být platný JSON.",
        "importFailed": "Import šablon se nezdařil.",
        "importSucceeded": "Import šablon dokončen.",
        "loadFailed": "Šablony oznámení se nepodařilo načíst.",
        "updateFailed": "Šablony oznámení se nepodařilo aktualizovat.",
        "resetFailed": "Šablony oznámení se nepodařilo obnovit.",
        "exportFailed": "Export šablon se nezdařil.",
        "scope": {
          "label": "Rozsah úprav",
          "language": "Jazyk",
          "device": "Zařízení"
        },
        "device": {
          "label": "Zařízení",
          "fallback": "Jazyk zařízení: {language}. Záložní pořadí: přepsání zařízení, pak přepsání jazyka, pak výchozí jazyk, pak výchozí angličtina.",
          "inheritsLanguage": "Toto zařízení aktuálně dědí vlastní šablonu {language}, dokud neuložíte přepsání zařízení."
        },
        "titleTemplate": {
          "label": "Šablona nadpisu"
        },
        "bodyTemplate": {
          "label": "Šablona zprávy"
        },
        "resetDevice": "Obnovit zařízení",
        "fallbackChain": "Přepsání zařízení -> přepsání jazyka -> výchozí pro jazyk -> výchozí angličtina -> nouzová náhrada",
        "statusHelp": "Vybraná šablona automaticky sleduje řetězec záložních možností. Neplatný vlastní text se při odesílání ignoruje.",
        "actions": {
          "save": "Uložit přepsání",
          "reset": "Obnovit výchozí",
          "test": "Odeslat zkušební oznámení",
          "import": "Importovat šablony",
          "export": "Exportovat šablony",
          "saveLanguageOverride": "Uložit přepsání jazyka",
          "saveDeviceOverride": "Uložit přepsání zařízení",
          "resetThisEvent": "Obnovit tuto událost",
          "resetSelectedLanguage": "Obnovit vybraný jazyk",
          "resetSelectedDevice": "Obnovit vybrané zařízení",
          "resetAllCustomTemplates": "Obnovit všechny vlastní šablony"
        },
        "status": {
          "usingDefault": "Používá se výchozí",
          "languageOverride": "Aktivní vlastní přepsání jazyka",
          "deviceOverride": "Aktivní vlastní přepsání zařízení",
          "deviceAndLanguageOverride": "Aktivní přepsání zařízení; existuje i přepsání jazyka",
          "inheritsLanguageOverride": "Dědí přepsání jazyka",
          "invalidIgnored": "Neplatné přepsání ignorováno",
          "unsavedChanges": "Neuložené změny",
          "languageOverrideActive": "Aktivní vlastní přepsání jazyka",
          "deviceOverrideActive": "Aktivní vlastní přepsání zařízení",
          "languageOverrideAvailable": "Přepsání jazyka je k dispozici"
        },
        "errors": {
          "unknownPlaceholder": "Neznámá proměnná",
          "noDevices": "Zatím nejsou nastavena žádná zařízení pro oznámení. Před vytvořením přepsání zpráv pro konkrétní zařízení přidejte zařízení pro oznámení.",
          "saveFailed": "Uložení se nezdařilo",
          "previewFailed": "Náhled se nezdařil"
        },
        "confirmReset": {
          "title": "Obnovit šablonu oznámení?",
          "body": "Obnovit toto přepsání na zděděnou výchozí hodnotu? Odesílání bude dál používat řetězec záložních možností.",
          "allBody": "Obnovit všechny vlastní šablony oznámení? Vestavěné výchozí hodnoty jazyků zůstanou zachovány."
        },
        "mode": {
          "languageTemplates": "Šablony jazyka",
          "deviceTemplates": "Šablony zařízení"
        },
        "languageList": {
          "title": "Šablony jazyka",
          "deviceCount": "Zařízení: {count}",
          "customCount": "Vlastních šablon: {count}",
          "usingDefaults": "Používají se výchozí"
        },
        "deviceList": {
          "title": "Šablony zařízení",
          "customCount": "Přepsání zařízení: {count}",
          "usingInherited": "Používají se šablony jazyka/výchozí"
        },
        "inheritedPreview": "Zděděná náhrada",
        "devicePreview": "Vlastní náhled zařízení",
        "resetOptions": "Možnosti obnovení",
        "resetOptionsHelp": "Akce obnovení odstraní jen vlastní přepsání. Vestavěné výchozí hodnoty a bezpečné záložní chování zůstávají k dispozici.",
        "fallbackOrder": {
          "title": "Pořadí záložních možností",
          "view": "Zobrazit pořadí záložních možností",
          "deviceOverride": "Přepsání zařízení",
          "languageOverride": "Přepsání jazyka",
          "languageDefault": "Výchozí pro jazyk",
          "englishDefault": "Výchozí angličtina",
          "emergencyFallback": "Nouzová náhrada"
        },
        "warnings": {
          "title": "Varování k šabloně",
          "saveAnyway": "Přesto uložit",
          "ignoreForTemplate": "Ignorovat pro tuto šablonu",
          "insertPlaceholder": "Vložit {placeholder}",
          "missingPlaceholder": {
            "title": "Chybí doporučená proměnná: {placeholder}",
            "description": "Tato proměnná vloží přeložený stav alarmu nebo hodnotu události z RUBISE, například Spuštěn, Zastřeženo (doma) nebo Odstřeženo. Může příjemcům pomoci pochopit, co oznámení způsobilo, ale můžete ji vynechat, pokud je vaše vlastní formulace srozumitelnější."
          },
          "emergencyClarity": {
            "title": "Upozornění na srozumitelnost nouzové zprávy",
            "description": "Toto oznámení se používá pro situace SOS, nátlaku, paniky nebo jiné nouze. Příjemci jasně sdělte druh nouze. Můžete použít {incident_type}, {source}, {time} nebo vlastní jasnou formulaci v tomto jazyce."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} zobrazuje uloženou hodnotu, ne přeložený text",
            "description": "Tím se vloží interní hodnota, například armed_home. Použijte {replacement}, když mají příjemci vidět text ve svém jazyce oznámení."
          }
        },
        "stateLabels": {
          "title": "Popisky stavů",
          "description": "{alarm_state_label}, {mode_label} a {severity_label} používají přeložené popisky RUBISE pro vybraný jazyk oznámení. Surové proměnné jako {mode} zůstávají k dispozici pro pokročilé nebo diagnostické šablony.",
          "triggered": "Spuštěn",
          "armedHome": "Zastřeženo (doma)",
          "armedAway": "Zastřeženo (pryč)",
          "disarmed": "Odstřeženo",
          "pending": "Čeká",
          "sosTriggered": "SOS / nátlak spuštěn",
          "sosCleared": "SOS / nátlak uzavřen"
        },
        "unsaved": {
          "title": "Neuložené změny šablony",
          "body": "Máte neuložené změny šablony. Uložte je, zahoďte je, nebo zrušte a pokračujte v úpravách.",
          "save": "Uložit",
          "discard": "Zahodit",
          "cancel": "Zrušit"
        },
        "actionLabels": {
          "acknowledge": "Potvrdit",
          "arm": "Zastřežit",
          "arm_now": "Zastřežit hned",
          "clear": "Uzavřít",
          "clear_with_pin": "Uzavřít PINem",
          "disarm": "Odstřežit",
          "disarm_with_pin": "Odstřežit PINem",
          "false_alarm": "Falešný poplach",
          "false_alarm_with_pin": "Falešný poplach (PIN)",
          "open": "Akce otevřít",
          "open_rubise": "Otevřít RUBISE",
          "silence": "Akce ztlumit",
          "silence_siren": "Ztlumit sirénu",
          "silence_siren_with_pin": "Ztlumit sirénu (PIN)"
        },
        "delivery": {
          "title": "Chování odesílání",
          "description": "Vyberte, jak se tato událost odesílá. Určuje tiché oznámení, vibrace, zvuk a vynucení hlasitosti, ne text zprávy.",
          "resolved": "Určené odesílání: {behavior} z: {source}.",
          "preview": "Odesílání: {behavior} z: {source}.",
          "guideTitle": "Průvodce chováním odesílání",
          "guide": "Výchozí události zachovává doporučené chování RUBISE pro vybraný typ oznámení. Výchozí zařízení používá výchozí režim Tiše, Vibrace nebo Zvuk každého cílového zařízení. Možnosti závažnosti používají tabulku chování podle závažnosti tohoto zařízení a mohou použít vynucení hlasitosti, pokud to zařízení povoluje.",
          "options": {
            "inherit": "Použít výchozí události",
            "device_default": "Použít výchozí režim zařízení",
            "info": "Informace",
            "warning": "Varování",
            "critical": "Kritická",
            "emergency": "Nouzová",
            "rule_severity": "Použít závažnost pravidla"
          },
          "optionDescriptions": {
            "inherit": "Použít výchozí chování odesílání RUBISE pro tento typ události.",
            "device_default": "Použít výchozí režim oznámení každého cílového zařízení. Toto je běžná cesta životního cyklu alarmu.",
            "info": "Odeslat jako Informace podle chování závažnosti Informace každého zařízení.",
            "warning": "Odeslat jako Varování podle chování závažnosti Varování každého zařízení.",
            "critical": "Odeslat jako Kritická podle chování závažnosti Kritická každého zařízení.",
            "emergency": "Odeslat jako Nouzová podle chování závažnosti Nouzová každého zařízení.",
            "rule_severity": "Použít závažnost, kterou nese pravidlo Upozornění senzoru nebo kontext události."
          },
          "sources": {
            "runtime_override": "přepsání náhledu",
            "device_override": "přepsání zařízení",
            "language_override": "přepsání jazyka",
            "event_default": "výchozí události",
            "safe_fallback": "bezpečná náhrada"
          },
          "testResult": "Poslední test použil {behavior} z: {source}. Účinný režim: {mode}. Vynucení hlasitosti: {override}.",
          "ruleSeverityUnavailable": "Závažnost pravidla se zobrazuje jen u typů oznámení, které nesou závažnost pravidla nebo události, například Upozornění senzorů.",
          "recommendations": {
            "general": "Používejte výchozí události, pokud tato událost nevyžaduje záměrné přepsání odesílání.",
            "alarm": "Doporučeno pro události životního cyklu alarmu: Použít výchozí režim zařízení, aby oznámení související s alarmem následovala výchozí režim oznámení každého zařízení.",
            "sos": "Doporučeno pro události SOS / nátlaku: závažnost Nouzová, pokud zásada tichého nátlaku záměrně neudržuje odesílání tiché.",
            "sensorAlert": "Doporučeno pro Upozornění senzorů: Použít závažnost pravidla, aby každé pravidlo upozornění rozhodlo, zda je oznámení informační, varování, kritické, nebo nouzové."
          },
          "selected": "Vybráno: {behavior}",
          "useEventDefaultWithValue": "Použít výchozí události · {behavior}",
          "useInheritedWithValue": "Použít zděděné chování · {behavior} z: {source}",
          "fromSource": "{behavior} z: {source}",
          "effective": "Účinné: {behavior}",
          "sourceLabel": "Zdroj: {source}",
          "behavior": {
            "inherit": "Zděděné chování",
            "device_default": "Výchozí režim zařízení",
            "info": "Informace",
            "warning": "Varování",
            "critical": "Kritická",
            "emergency": "Nouzová",
            "rule_severity": "Závažnost pravidla"
          },
          "source": {
            "runtime_override": "Přepsání náhledu",
            "device_override": "Přepsání zařízení",
            "language_override": "Přepsání jazyka",
            "event_default": "Výchozí události",
            "rule_severity": "Pravidlo Upozornění senzoru",
            "safe_fallback": "Bezpečná náhrada",
            "invalid_fallback": "Neplatná náhrada",
            "languageOverrideNamed": "Přepsání jazyka: {language}",
            "deviceOverrideNamed": "Přepsání zařízení: {device}"
          },
          "receipts": {
            "title": "Potvrzení doručení od Companion",
            "description": "Požádejte aplikaci Home Assistant Companion o potvrzení, že toto oznámení dorazilo na mobilní zařízení. U nepodporovaných cílů se stále zobrazí jen přijetí Home Assistant.",
            "inherit": "Použít nastavení zařízení a historie",
            "request": "Vyžádat potvrzení doručení",
            "disabled": "Nevyžadovat potvrzení doručení"
          },
          "modeSeverityInheritance": "U Alarm spuštěn a Připomenutí při trvajícím spuštění volba Zdědit používá závažnost režimu zastřežení zachycenou při zahájení incidentu. Výslovná volba v Editoru zpráv má přednost; výslovná volba Výchozí zařízení závažnost režimu obejde."
        },
        "testFailed": "Zkušební oznámení se nepodařilo odeslat.",
        "rubise": {
          "deviceDeliveryNote": "Tento telefon používá aplikaci RUBISE. Název, text a popisky tlačítek se zobrazí tak, jak je napíšete. Závažnost volí jen mezi kritickou a nouzovou; zvuk, vibrace a přepsání hlasitosti platí jen pro telefony s aplikací Companion.",
          "companionBehavior": "Řídí se zvoleným chováním: zvuk, vibrace, kanál oznámení a přepsání hlasitosti tam, kde to zařízení dovoluje.",
          "appBehavior": "Zobrazí váš název, text a tlačítka. Poplachová oznámení, SOS a nátlak vždy používají poplachový kanál, závažnost volí mezi kritickou a nouzovou a nátlak zůstane tichý. Vlastní nastavení oznámení telefonu mohou upozornění učinit nenápadnějšími.",
          "lengthHint": "Při odesílání přes cloud zobrazují telefony s aplikací RUBISE až 128 bajtů názvu a 512 bajtů textu.",
          "actionLengthHint": "Při odesílání přes cloud zobrazují telefony s aplikací RUBISE až 40 znaků na popisek tlačítka.",
          "titleCut": "Tento název je delší než 128 bajtů a při odeslání přes cloud bude zkrácen.",
          "bodyCut": "Tento text je delší než 512 bajtů a při odeslání přes cloud bude zkrácen.",
          "speechNote": "Hlasová upozornění, která nemají říkat jména, použijí váš text jen tehdy, pokud neobsahuje zástupné symboly osoby, senzoru nebo zóny. Jinak použijí výchozí znění.",
          "lockScreenNote": "Pokud telefon na zamčené obrazovce skrývá podrobnosti oznámení, aplikace RUBISE tam místo této zprávy zobrazí svůj obecný text.",
          "previewTitle": "Náhled aplikace RUBISE: {{device}}",
          "previewSeverity": "Zobrazí se jako: {{severity}}",
          "severity": {
            "emergency": "Nouzové (poplachový kanál)",
            "critical": "Kritické (poplachový kanál)",
            "high": "Vysoká priorita",
            "app_default": "Výchozí hodnota aplikace"
          }
        },
        "textFallback": "Pokud nemá vlastní text, použije tato událost váš text pro „{{event}}“."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm spuštěn",
        "alarmDisarmed": "Alarm odstřežen",
        "alarmArmed": "Alarm zastřežen",
        "alarmArmedHome": "Zastřežit doma",
        "alarmArmedAway": "Zastřežit pryč",
        "alarmArmedNight": "Zastřežit noc",
        "alarmArmedVacation": "Zastřežit dovolenou",
        "alarmArmedCustomBypass": "Zastřežit vlastní vyřazení",
        "alarmPending": "Alarm čeká",
        "entryDelay": "Zpoždění vstupu",
        "exitDelay": "Zpoždění odchodu",
        "invalidPin": "Neplatný PIN",
        "failedPin": "Chybný PIN",
        "pinLockout": "Zámek PIN",
        "lockedOut": "Zámek systému",
        "sensorAlert": "Upozornění senzoru",
        "zoneAlert": "Upozornění zóny",
        "sosIncidentCreated": "Incident SOS vytvořen",
        "sosIncidentCleared": "Incident SOS uzavřen",
        "duressIncidentCreated": "Incident nátlaku vytvořen",
        "duressIncidentCleared": "Incident nátlaku uzavřen",
        "sosTriggered": "SOS / nátlak spuštěn",
        "reminderAlarmActive": "Připomenutí, že alarm je stále aktivní",
        "alarmStillActive": "Alarm je stále aktivní",
        "reminderSensorOpen": "Připomenutí, že senzor je stále otevřený",
        "sensorAnomaly": "Anomálie senzoru",
        "rfBridgeSensorEvent": "Událost senzoru RF Bridge",
        "rfBridgeWarning": "Varování RF Bridge",
        "esphomePanelCommandResult": "Výsledek příkazu ovládacího panelu ESPHome",
        "vacationScheduleRun": "Spuštění plánu pro dovolenou",
        "alarmSchedulerRun": "Spuštění plánovače alarmu",
        "actionScheduleRun": "Spuštění plánu akcí",
        "alarmEscalation": "Eskalace alarmu",
        "sosEscalation": "Eskalace SOS",
        "duressEscalation": "Eskalace nátlaku",
        "alarmTriggeredActionable": "Alarm spuštěn s akcemi",
        "sosIncidentCreatedActionable": "Incident SOS vytvořen s akcemi",
        "duressIncidentCreatedActionable": "Incident nátlaku vytvořen s akcemi",
        "notificationActionResult": "Výsledek akce oznámení",
        "alarmActionDisarmAccepted": "Odstřežení alarmu přijato",
        "alarmActionDisarmRejected": "Odstřežení alarmu odmítnuto",
        "sosActionClearAccepted": "Uzavření SOS přijato",
        "sosActionClearRejected": "Uzavření SOS odmítnuto",
        "sosActionAcknowledgeAccepted": "Potvrzení SOS přijato",
        "sosActionAcknowledgeRejected": "Potvrzení SOS odmítnuto",
        "notificationActionExpired": "Akce oznámení vypršela",
        "notificationActionNoLongerApplies": "Akce oznámení už neplatí",
        "alarmStillTriggeredReminder": "Připomenutí, že alarm je stále spuštěn",
        "alarmStillTriggeredReminderActionable": "Připomenutí, že alarm je stále spuštěn, s akcemi",
        "sosStillActiveReminder": "Připomenutí, že SOS je stále aktivní",
        "sosStillActiveReminderActionable": "Připomenutí, že SOS je stále aktivní, s akcemi",
        "duressStillActiveReminder": "Připomenutí, že nátlak je stále aktivní",
        "duressStillActiveReminderActionable": "Připomenutí, že nátlak je stále aktivní, s akcemi",
        "entryDelayStarted": "Zahájeno zpoždění vstupu",
        "entryDelayStartedActionable": "Zahájeno zpoždění vstupu s akcemi",
        "entryDelayActionDisarmAccepted": "Odstřežení při zpoždění vstupu přijato",
        "entryDelayActionDisarmRejected": "Odstřežení při zpoždění vstupu odmítnuto",
        "phoneDepartureQuickArmPrompt": "Výzva k rychlému zastřežení při odchodu telefonu",
        "smartArmConfirmation": "Potvrzení chytrého zastřežení",
        "phoneDepartureArmSuccess": "Úspěšné zastřežení při odchodu telefonu",
        "phoneDepartureArmBlocked": "Zablokované zastřežení při odchodu telefonu",
        "phoneDepartureArmFailed": "Neúspěšné zastřežení při odchodu telefonu",
        "phoneDepartureArmSkipped": "Přeskočené zastřežení při odchodu telefonu",
        "armRequestAlreadyArmed": "Žádost o zastřežení, alarm už zastřežen",
        "sensorTamper": "Sabotáž senzoru",
        "sensorOffline": "Senzor offline",
        "sensorBatteryLow": "Slabá baterie senzoru",
        "alarmActionSilenceAccepted": "Ztlumení sirény přijato",
        "alarmActionSilenceRejected": "Ztlumení sirény odmítnuto",
        "armedWithOpenSensors": "Zastřeženo s otevřenými senzory",
        "userAbsenceStarted": "Nepřítomnost zahájena",
        "userAbsenceEnded": "Nepřítomnost skončila",
        "tagUsed": "Použitý štítek"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Odesílá se, když alarm přejde do spuštěného stavu.",
        "alarm_disarmed": "Odesílá se při odstřežení alarmu.",
        "alarm_armed": "Odesílá se při zastřežení alarmu.",
        "alarm_armed_home": "Odesílá se při zastřežení v režimu Doma.",
        "alarm_armed_away": "Odesílá se při zastřežení v režimu Pryč.",
        "alarm_armed_night": "Odesílá se při zastřežení v režimu Noc.",
        "alarm_armed_vacation": "Odesílá se při zastřežení v režimu Dovolená.",
        "alarm_armed_custom_bypass": "Odesílá se při zastřežení v režimu Vlastní vyřazení.",
        "alarm_pending": "Odesílá se během zpoždění vstupu nebo odchodu.",
        "entry_delay": "Odesílá se při zahájení zpoždění vstupu.",
        "exit_delay": "Odesílá se při zahájení zpoždění odchodu.",
        "invalid_pin": "Odesílá se při zadání neplatného PIN.",
        "failed_pin": "Odesílá se při neúspěšném pokusu o PIN.",
        "pin_lockout": "Odesílá se, když je aktivní zámek PIN.",
        "locked_out": "Odesílá se, když je systém zamčen.",
        "sensor_alert": "Odesílá se, když se spustí pravidlo Upozornění senzoru.",
        "zone_alert": "Odesílá se, když se spustí pravidlo Upozornění zóny.",
        "sos_incident_created": "Odesílá se při vytvoření nouzového incidentu SOS.",
        "sos_incident_cleared": "Odesílá se při uzavření incidentu SOS.",
        "duress_incident_created": "Odesílá se při použití PIN nátlaku nebo zdroje nátlaku.",
        "duress_incident_cleared": "Odesílá se při uzavření incidentu nátlaku.",
        "sos_triggered": "Odesílá se při spuštění SOS nebo nátlaku.",
        "reminder_alarm_active": "Odesílá se, když je alarm stále aktivní a jsou zapnutá připomenutí.",
        "alarm_still_active": "Odesílá se, dokud je alarm aktivní.",
        "reminder_sensor_open": "Odesílá se, když sledovaný senzor zůstává otevřený.",
        "sensor_anomaly": "Odesílá se, když RUBISE ohlásí anomálii senzoru.",
        "rf_bridge_sensor_event": "Odesílá se pro oznámení o aktivitě senzorů RF Bridge.",
        "rf_bridge_warning": "Odesílá se pro oznámení o varováních RF Bridge.",
        "esphome_panel_command_result": "Odesílá se, když příkaz ovládacího panelu ESPHome ohlásí výsledek.",
        "vacation_schedule_run": "Odesílá se při spuštění plánu pro dovolenou.",
        "alarm_scheduler_run": "Odesílá se při spuštění plánu alarmu.",
        "action_schedule_run": "Odesílá se při spuštění plánu akcí.",
        "alarm_escalation": "Odesílá se, když se spustí eskalace alarmu poté, co alarm zůstal spuštěn.",
        "sos_escalation": "Odesílá se, když se spustí eskalace SOS poté, co incident zůstal aktivní.",
        "duress_escalation": "Odesílá se, když se spustí eskalace nátlaku poté, co incident nátlaku zůstal aktivní.",
        "alarm_triggered_actionable": "Odesílá se, když alarm přejde do spuštěného stavu a jsou zapnutá tlačítka akcí.",
        "sos_incident_created_actionable": "Odesílá se při vytvoření nouzového incidentu SOS, když jsou zapnutá tlačítka akcí.",
        "duress_incident_created_actionable": "Odesílá se při vytvoření incidentu nátlaku, když jsou zapnutá tlačítka akcí.",
        "notification_action_result": "Odesílá se po přijetí nebo odmítnutí akce oznámení.",
        "alarm_action_disarm_accepted": "Odesílá se zařízení, které akci provedlo, když odstřežení z oznámení uspěje.",
        "alarm_action_disarm_rejected": "Odesílá se zařízení, které akci provedlo, když je odstřežení z oznámení odmítnuto.",
        "sos_action_clear_accepted": "Odesílá se zařízení, které akci provedlo, když uzavření SOS uspěje.",
        "sos_action_clear_rejected": "Odesílá se zařízení, které akci provedlo, když je uzavření SOS odmítnuto.",
        "sos_action_acknowledge_accepted": "Odesílá se zařízení, které akci provedlo, když potvrzení SOS uspěje.",
        "sos_action_acknowledge_rejected": "Odesílá se zařízení, které akci provedlo, když je potvrzení SOS odmítnuto.",
        "notification_action_expired": "Odesílá se, když akce oznámení bez PIN vypršela.",
        "notification_action_no_longer_applies": "Odesílá se, když akce oznámení už neodpovídá aktuálnímu stavu alarmu nebo incidentu.",
        "alarm_still_triggered_reminder": "Odesílá se, když alarm zůstává spuštěn a jsou zapnutá připomínková oznámení.",
        "alarm_still_triggered_reminder_actionable": "Odesílá se, když alarm zůstává spuštěn a připomínková oznámení obsahují tlačítka akcí.",
        "sos_still_active_reminder": "Odesílá se, když incident SOS zůstává aktivní a jsou zapnutá připomínková oznámení.",
        "sos_still_active_reminder_actionable": "Odesílá se, když incident SOS zůstává aktivní a připomínková oznámení obsahují tlačítka akcí.",
        "duress_still_active_reminder": "Odesílá se, když incident nátlaku zůstává aktivní a jsou zapnutá připomínková oznámení.",
        "duress_still_active_reminder_actionable": "Odesílá se, když incident nátlaku zůstává aktivní a připomínková oznámení obsahují tlačítka akcí.",
        "entry_delay_started": "Odesílá se, když chráněný senzor zahájí zpoždění vstupu dříve, než se alarm plně spustí.",
        "entry_delay_started_actionable": "Odesílá se při zahájení zpoždění vstupu, když jsou zapnutá tlačítka akcí.",
        "entry_delay_action_disarm_accepted": "Odesílá se zařízení, které akci provedlo, když odstřežení při zpoždění vstupu uspěje.",
        "entry_delay_action_disarm_rejected": "Odesílá se zařízení, které akci provedlo, když je odstřežení při zpoždění vstupu odmítnuto.",
        "phone_departure_quick_arm_prompt": "Odesílá se nastavenému zařízení odchodu, když profil žádá o schválení rychlého zastřežení.",
        "smart_arm_confirmation": "Odesílá se telefonům, které mohou zastřežit, když chytrý spouštěč zastřežení vyžaduje potvrzení.",
        "phone_departure_arm_success": "Odesílá se, když žádost o zastřežení při odchodu telefonu uspěje.",
        "phone_departure_arm_blocked": "Odesílá se, když je žádost o zastřežení při odchodu telefonu zablokována, například když je alarm již zastřežen.",
        "phone_departure_arm_failed": "Odesílá se, když žádost o zastřežení při odchodu telefonu neprojde běžným ověřením.",
        "phone_departure_arm_skipped": "Odesílá se, když profil odchodu telefonu záměrně přeskočí zastřežení nebo výzvu.",
        "arm_request_already_armed": "Odesílá se, když je žádost o zastřežení odmítnuta, protože alarm je již zastřežen.",
        "sensor_tamper": "Odesílá se, když senzor MQTT hlásí sabotáž.",
        "sensor_battery_low": "Odesílá se, když senzor MQTT hlásí slabou baterii.",
        "sensor_offline": "Odesílá se, když senzor MQTT hlásí offline nebo přestane posílat zprávy déle, než je jeho doba dohledu.",
        "alarm_action_silence_accepted": "Odesílá se zařízení, které akci provedlo, když ztlumení sirény z oznámení uspěje.",
        "alarm_action_silence_rejected": "Odesílá se zařízení, které akci provedlo, když ztlumení sirény z oznámení selže.",
        "armed_with_open_sensors": "Odesílá se, když se alarm zastřeží, zatímco jsou dveře, okno nebo kontakt stále otevřené.",
        "user_absence_started": "Odesílá se vlastním telefonům nepřítomné osoby, když její nepřítomnost začne nebo se změní čas konce. Proměnná s textem „do“ obsahuje „do“ a čas konce, nebo „dokud někdo vaši nepřítomnost neukončí“.",
        "user_absence_ended": "Odesílá se vlastním telefonům osoby, když její nepřítomnost skončí nebo vyprší.",
        "tag_used": "Odesílá se správcům, když někdo použije štítek, u kterého je to zapnuté."
      },
      "actionable": {
        "title": "Interaktivní",
        "description": "Přidejte volitelná tlačítka v mobilních oznámeních pro události alarmu a SOS/nátlaku. Dokud je vypnuto, stávající oznámení zůstávají beze změny.",
        "defaultOff": "Ve výchozím stavu vypnuto. Zapněte jen pro důvěryhodná zařízení s mobilní aplikací. Akce chráněné PIN zůstávají platné a při klepnutí se kontrolují vůči aktuálnímu stavu alarmu nebo SOS.",
        "enable": "Zapnout interaktivní oznámení",
        "enableHelp": "Umožní RUBISE přidávat zabezpečená tlačítka akcí k vybraným mobilním oznámením.",
        "openUri": "Otevřít URI RUBISE",
        "openUriHelp": "URI používané akcí Otevřít RUBISE, například /lovelace nebo cesta k dashboardu.",
        "openRubise": "Zobrazit akci Otevřít RUBISE",
        "requireUnlock": "Vyžadovat odemknutí zařízení, pokud je podporováno",
        "expiration": "Maximální stáří akce (sekundy)",
        "expirationHelp": "Zadejte 0 pro žádný časový limit, nebo 60 až 604800 sekund. Tlačítko zůstává jednorázové a funguje, jen dokud platí stejný incident, stav alarmu, přiřazení zařízení a oprávnění uživatele.",
        "display": {
          "title": "Zobrazení interaktivních oznámení",
          "description": "Určuje, jak se interaktivní oznámení alarmu a SOS zobrazují na mobilních zařízeních. Režimy nahrazování ovlivňují jen viditelné oznámení; neruší starší akce chráněné PIN.",
          "mode": "Režim zobrazení interaktivních oznámení",
          "compatibility": "Režim kompatibility",
          "compatibilityDescription": "Ponechá současné chování oznámení. Nejlepší kompatibilita a výchozí volba pro stávající systémy.",
          "replace_per_incident": "Nahradit podle incidentu",
          "replace_per_incidentDescription": "Použije jedno viditelné interaktivní oznámení na incident alarmu nebo SOS. Zpoždění vstupu, spuštění, připomenutí a eskalace nahrazují předchozí oznámení incidentu v podporovaných mobilních aplikacích.",
          "clear_then_replace": "Vymazat a nahradit",
          "clear_then_replaceDescription": "Před odesláním aktualizovaného oznámení vymaže předchozí viditelné oznámení incidentu. Použijte jen tehdy, když volba Nahradit podle incidentu na vašem zařízení Android není spolehlivá.",
          "warning": "Týká se to jen zobrazení oznámení. Akce chráněné PIN ze starších oznámení stále vyžadují platný PIN a vyhodnocují se podle aktuálního stavu alarmu nebo SOS."
        },
        "alarm": {
          "title": "Akce při spuštění alarmu",
          "description": "Přidá bezpečné akce k oznámením o spuštění alarmu. Odstřežení vždy vyžaduje PIN a prochází běžným postupem alarmu.",
          "enable": "Zapnout akce alarmu",
          "enableHelp": "Připojit akce k oznámením o spuštění alarmu.",
          "disarmWithPin": "Zobrazit Odstřežit PINem",
          "pinSafety": "Odstřežení z oznámení nikdy neobchází ověření PIN ani zámek. Akce chráněné PIN lze ze starších oznámení stále použít, ale vždy se provedou vůči aktuálnímu stavu alarmu.",
          "reminderActions": "Zobrazit akce u připomenutí alarmu",
          "silenceSiren": "Ztlumit sirénu (alarm zůstane spuštěn; všechny panely RUBISE ztichnou a automatizace dostanou událost)",
          "falseAlarm": "Označit jako falešný poplach (odstřeží a zaznamená incident jako falešný poplach)"
        },
        "sos": {
          "title": "Akce SOS / nátlaku",
          "description": "Přidá akce potvrzení, uzavření a otevření k oznámením SOS/nátlaku. Uzavření zůstává chráněno nastavenou zásadou.",
          "enable": "Zapnout akce SOS / nátlaku",
          "enableHelp": "Připojit akce k oznámením o incidentech SOS/nátlaku.",
          "acknowledge": "Zobrazit akci Potvrdit",
          "acknowledgePolicy": "Zásada potvrzení",
          "acknowledgePolicyHelp": "Vyberte, zda potvrzení z oznámení vyžaduje PIN správce.",
          "clear": "Zobrazit akci Uzavřít",
          "clearPolicy": "Zásada uzavření",
          "clearPolicyHelp": "Vyberte, jak smí oznámení uzavřít aktivní incident.",
          "trustedDevices": "Důvěryhodná zařízení pro uzavření",
          "trustedDevicesHelp": "Jen vybraná mobilní zařízení mohou uzavřít bez PIN správce. Používejte střídmě.",
          "noMobileDevices": "Nejsou nastavena žádná zařízení s mobilní aplikací pro oznámení.",
          "safety": "Tichý nátlak zůstává na běžných místech nenápadný. Akce SOS s PIN správce zůstávají trvalé a vztahují se na aktuální incident; důvěryhodné akce bez PIN zůstávají omezeny na svůj původní incident.",
          "reminderActions": "Zobrazit akce u připomenutí SOS / nátlaku"
        },
        "policies": {
          "no_pin": "Bez PINu",
          "admin_pin": "Vyžadován PIN správce",
          "trusted_device_no_pin": "Důvěryhodné zařízení, bez PINu",
          "disabled": "Vypnuto"
        },
        "confirmations": {
          "title": "Potvrzení výsledku akce",
          "description": "Po zpracování akce oznámení může RUBISE poslat zařízení, které na ni klepnulo, potvrzení podle možností.",
          "enable": "Zapnout potvrzení výsledku akce",
          "enableHelp": "Potvrzení se posílají jen zařízení, které akci provedlo, a nikdy neobsahují zadaný text PIN.",
          "accepted": "Posílat potvrzení o přijetí",
          "rejected": "Posílat potvrzení o odmítnutí",
          "expired": "Posílat potvrzení o vypršení nebo o tom, že akce už neplatí",
          "silentDuressStyle": "Styl potvrzení při tichém nátlaku",
          "silentDuressStyleHelp": "Zvolte, kolik podrobností se odešle po úspěšné tiché akci pod nátlakem.",
          "bestEffort": "Odeslání potvrzení probíhá s nejlepší snahou. Pokud se potvrzovací oznámení nepodaří odeslat, dokončená akce se nikdy nevrátí zpět.",
          "styles": {
            "none": "Bez potvrzení",
            "generic": "Obecné potvrzení",
            "full": "Plné nouzové podrobnosti"
          }
        },
        "entryDelay": {
          "title": "Akce při zpoždění vstupu",
          "description": "Přidá bezpečné akce k varováním o zpoždění vstupu před alarmem. Odesílají se dříve, než se alarm plně spustí.",
          "enable": "Zapnout akce při zpoždění vstupu",
          "enableHelp": "Připojit akce k varovným oznámením o zpoždění vstupu.",
          "disarmWithPin": "Zobrazit Odstřežit PINem",
          "pinSafety": "Odstřežení při zpoždění vstupu vždy vyžaduje PIN a používá běžný postup alarmu. Starší akce s PIN se přijmou, jen když to aktuální stav a ověření PIN dovolují."
        },
        "secureDevice": {
          "unassigned": "Nepřiřazeno",
          "profiles": {
            "personal": "Osobní",
            "notification_only": "Jen oznámení",
            "shared_alarm_interface": "Panel alarmu"
          },
          "notConfigured": "PIN nebo jen oznámení",
          "openCredentialManager": "Spravovat přiřazení zařízení",
          "title": "Schvalování chráněných akcí",
          "globalPolicy": "Globální zásada chráněných akcí",
          "policies": {
            "secure_device_with_pin_fallback": "Zabezpečené zařízení, s náhradním PIN",
            "rubise_pin": "PIN RUBISE",
            "secure_device": "Zabezpečené schválení zařízením"
          },
          "policyHelp": {
            "rubise_pin": "Ponechat stávající postup s PIN RUBISE přímo v oznámení.",
            "secure_device": "Nabídnout jen jednorázové tlačítko zabezpečeného schválení připraveným přiřazeným osobním zařízením.",
            "secure_device_with_pin_fallback": "Upřednostnit zabezpečené schválení zařízením; pokud schopnost nebo připravenost není dostupná, vytvořit stávající postup s PIN."
          },
          "sosUnchanged": "Potvrzení a uzavření SOS dál používají stávající zásadu PIN nebo výslovně důvěryhodného zařízení.",
          "description": "Vyberte celosystémovou výchozí volbu pro akce alarmu. Přiřazení zařízení, profil použití, schopnosti a vlastní nastavení akcí se spravují ve Správci přístupových údajů.",
          "configured": "Zabezpečené schválení nastaveno"
        }
      },
      "rulesPanel": {
        "title": "Pravidla oznámení",
        "description": "Vyberte, kdo dostává události oznámení alarmu, SOS, senzorů a systému. Nastavte opakovaná připomenutí nevyřešených událostí.",
        "eventRouting": "Směrování událostí",
        "repeatPolicies": "Zásady opakování / připomenutí",
        "reminderPolicy": "Zásady připomenutí při trvajícím spuštění",
        "reminderPolicyDescription": "Posílejte navazující oznámení, když je stav alarmu nebo SOS stále nevyřešen.",
        "remindersAreFollowUps": "Připomenutí nejsou nové události alarmu. Jsou to navazující oznámení o nevyřešených stavech alarmu nebo SOS.",
        "diagnostics": "Diagnostika pravidel",
        "diagnosticsDescription": "Rychlé počty pro aktuální konfiguraci směrování.",
        "routingCount": "Tras událostí: {count}",
        "enabledDevicesCount": "Zapnutých zařízení: {count}",
        "followsRule": "Řídí se pravidlem „{rule}“, dokud to nezměníte.",
        "phoneChoices": "Na telefonech lidí",
        "safetyLocked": "Bezpečnostní upozornění: vždy zapnuto. Telefon může zastavit jen všechna upozornění najednou.",
        "alwaysOn": "Vždy zapnuto (lidé to nemohou vypnout)",
        "whoCanTurnOn": "Kdo další to může zapnout",
        "optIn": {
          "anyone": "Kdokoli",
          "admins": "Jen správci",
          "none": "Nikdo"
        },
        "ringThrough": "Upozornit i přes Tichý režim a Nerušit",
        "ringThroughHelp": "Prosadí se přes Tichý režim a Nerušit telefonu. Každý telefon s RUBISE se přesto řídí vlastním nastavením: vibrace zůstane vibrací."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Připomenutí aktivity při trvajícím spuštění",
          "description": "Po uplynutí prodlevy posílejte připomenutí, dokud je alarm stále spuštěn."
        },
        "activityGateDescription": "Režim podle aktivity čeká po prodlevě na novou aktivitu senzoru. Režim časovače posílá po uplynutí prodlevy, dokud je alarm stále spuštěn. Pro oslovení dalších cílů nebo spuštění automatizací použijte Eskalaci.",
        "requireNewSensorEvent": "Vyžadovat novou aktivitu senzoru",
        "requireNewSensorEventDescription": "Když je zapnuto, připomenutí se posílají jen po nové aktivitě senzoru po uplynutí prodlevy. Vypněte, aby se při trvajícím spuštění alarmu posílala připomenutí podle časovače.",
        "useWatchdogDelay": "Použít dobu spuštění alarmu jako prodlevu",
        "useWatchdogDelayDescription": "Použije dobu spuštění alarmu v režimu zastřežení jako prodlevu připomenutí aktivity.",
        "customDelay": "Prodleva připomenutí aktivity",
        "customDelayDescription": "Nová aktivita senzoru musí nastat po uplynutí této doby od spuštění alarmu nebo od předchozího připomenutí aktivity.",
        "actionableReminder": "Interaktivní připomenutí",
        "actionableReminderDescription": "Když jsou zapnutá interaktivní oznámení, připomenutí mohou obsahovat podporované akce. Samotné připomenutí zůstává řízeno touto kartou.",
        "actionableReminderActive": "Připomínková oznámení budou při odeslání na podporovaná mobilní zařízení obsahovat nová tlačítka akcí."
      },
      "individualDevices": "Jednotlivá zařízení",
      "history": {
        "title": "Historie",
        "heading": "Historie oznámení",
        "description": "Nedávné pokusy o odeslání oznámení z RUBISE Home Alarm. Záznamy se uchovávají nejvýše 7 dní a automaticky se čistí.",
        "retention": "Uchovávání",
        "retentionDays": "Počet dnů: {days}",
        "retentionHelp": "Historie oznámení je krátkodobá historie pro řešení potíží s odesíláním, ne trvalé úložiště incidentů.",
        "storeMessagePreview": "Ukládat do historie náhled zprávy oznámení",
        "storeMessagePreviewWarning": "Náhledy zpráv mohou obsahovat informace o alarmu a domácnosti. Nechte vypnuto, pokud nepotřebujete řešit potíže s odesíláním.",
        "retry": "Zkusit znovu",
        "clearHistory": "Vymazat historii oznámení",
        "clearHistoryConfirm": "Vymazat historii oznámení? Historie alarmu, historie SOS, incidenty a nastavení oznámení zůstanou beze změny.",
        "clearHistoryDone": "Historie oznámení vymazána.",
        "clearHistoryFailed": "Historii oznámení se nepodařilo vymazat.",
        "settingsSaved": "Nastavení historie oznámení uloženo.",
        "settingsFailed": "Nastavení historie oznámení se nepodařilo uložit.",
        "last24Hours": "Posledních 24 hodin",
        "last2Days": "Poslední 2 dny",
        "last3Days": "Poslední 3 dny",
        "last7Days": "Posledních 7 dní",
        "customRange": "Vlastní rozsah",
        "timeRange": "Časové období",
        "destinationDevice": "Cílové zařízení",
        "destinationGroup": "Cílová skupina",
        "result": "Výsledek",
        "categoryFilter": "Kategorie",
        "allDevices": "Všechna zařízení",
        "allGroups": "Všechny skupiny",
        "allResults": "Všechny výsledky",
        "allCategories": "Všechny kategorie",
        "clearFilters": "Vymazat filtry",
        "loadMore": "Načíst další",
        "noRecords": "V tomto časovém období nejsou žádné pokusy o oznámení. Odešlete zkušební oznámení nebo počkejte na další událost RUBISE.",
        "noMatches": "Těmto filtrům neodpovídají žádná oznámení.",
        "historyUnavailable": "Historie oznámení je dočasně nedostupná. RUBISE může oznámení stále normálně odesílat.",
        "unknownDestination": "Neznámý cíl",
        "viaGroup": "přes {group}",
        "viewDetails": "Zobrazit",
        "directDevice": "Přímé zařízení",
        "defaultSeverity": "Výchozí zařízení",
        "detailTitle": "Oznámení: {status}",
        "messagePreview": "Náhled zprávy",
        "column": {
          "time": "Čas",
          "result": "Výsledek",
          "destination": "Cíl",
          "reason": "Důvod",
          "category": "Kategorie",
          "delivery": "Odesílání",
          "details": "Podrobnosti"
        },
        "status": {
          "accepted": "Přijato",
          "failed": "Selhalo",
          "skipped": "Přeskočeno",
          "pending": "Čeká",
          "interrupted": "Přerušeno"
        },
        "resultHelp": {
          "accepted": "Home Assistant přijal požadavek služby oznámení.",
          "failed": "RUBISE nemohlo požadavek na oznámení úspěšně odeslat.",
          "skipped": "RUBISE toto oznámení záměrně neodeslalo.",
          "pending": "Požadavek na oznámení zatím nedosáhl konečného výsledku.",
          "interrupted": "RUBISE se restartovalo nebo znovu načetlo dříve, než byl znám konečný výsledek."
        },
        "category": {
          "alarm_lifecycle": "Životní cyklus alarmu",
          "actionable_alarm": "Interaktivní alarm",
          "sos_duress": "SOS / nátlak",
          "sensor_alerts": "Upozornění senzorů",
          "temporary_access": "Dočasný přístup",
          "phone_departure": "Zastřežení při odchodu telefonu",
          "system": "Systém",
          "test": "Test"
        },
        "detail": {
          "result": "Výsledek",
          "time": "Čas",
          "destination": "Cíl",
          "originalRoute": "Původní trasa",
          "category": "Kategorie",
          "reason": "Důvod",
          "severity": "Závažnost",
          "deliveryBehavior": "Chování odesílání",
          "language": "Jazyk",
          "actionable": "Interaktivní",
          "availableActions": "Dostupné akce",
          "sourceEvent": "Zdrojová událost",
          "failureReason": "Důvod selhání",
          "messagePreview": "Náhled zprávy",
          "sendAttemptedAt": "Pokus o odeslání",
          "haAcceptedAt": "Home Assistant přijal",
          "deviceDelivery": "Potvrzení doručení zařízením",
          "receipt": "Potvrzení od Companion",
          "interaction": "Interakce",
          "deliveryResolutionSource": "Určeno z",
          "messageEditorScope": "Rozsah Editoru zpráv",
          "effectiveNotificationMode": "Účinný režim zařízení",
          "alarmMode": "Snímek režimu zastřežení",
          "modeNotificationSeverity": "Závažnost oznámení režimu",
          "requestedDeliveryBehavior": "Požadované chování odesílání",
          "effectiveDeliveryBehavior": "Účinné chování odesílání",
          "authorizationMethod": "Způsob schválení",
          "assignedUser": "Přiřazený uživatel",
          "authorizationResult": "Výsledek schválení",
          "authorizationReason": "Důvod schválení"
        },
        "reason": {
          "alarmTriggered": "Alarm spustil {sensor_name}",
          "entryDelay": "Zahájeno zpoždění vstupu pro {sensor_name}",
          "stillTriggeredActivity": "Alarm je spuštěn již {minutes} min",
          "alarmEscalation": "Eskalace alarmu kvůli nevyřešenému spuštěnému alarmu",
          "sos": "Oznámení o incidentu SOS / nátlaku",
          "sensorAlert": "Pravidlo Upozornění senzoru {rule_name}",
          "temporaryAccess": "Oznámení o dočasném přístupu pro {user_name}",
          "locationAutoArm": "Oznámení o zastřežení při odchodu telefonu pro {profile_name}",
          "test": "Zkušební oznámení",
          "system": "Systémové oznámení"
        },
        "sentAt": "Odesláno do Home Assistant v {time}",
        "acceptedAt": "Home Assistant přijal v {time}",
        "notSent": "Neodesláno",
        "notAccepted": "Zatím nepřijato",
        "deviceDelivery": {
          "not_available": "Pro tento cíl není k dispozici potvrzení o doručení na zařízení. Home Assistant požadavek přijal, ale RUBISE nemůže prokázat, že telefon oznámení zobrazil.",
          "not_confirmed": "Zařízení nepotvrdilo.",
          "confirmed": "Zařízení potvrdilo.",
          "failed": "Doručení na zařízení selhalo."
        },
        "receiptThreshold": "Časový limit potvrzení (minuty)",
        "receiptThresholdHelp": "Po této době se přijaté mobilní oznámení bez potvrzení od Companion zobrazí jako bez zaznamenaného potvrzení. Povolený rozsah: 5–60 minut.",
        "receiptUntil": "čeká se do {time}",
        "receiptState": {
          "not_requested": "Potvrzení nevyžádáno.",
          "awaiting_receipt": "Čeká se na potvrzení od Companion.",
          "receipt_confirmed": "Potvrzení od Companion přijato.",
          "receipt_confirmed_late": "Potvrzení od Companion přijato po vypršení limitu.",
          "receipt_event_unmatched": "Událost potvrzení od Companion byla zaznamenána, ale nepodařilo se ji přiřadit.",
          "no_receipt_observed": "Nebylo zaznamenáno žádné potvrzení od Companion.",
          "unsupported": "Sledování potvrzení pro tento cíl není podporováno."
        },
        "receiptMatch": {
          "device_alias": "přiřazeno podle zařízení",
          "no_device_id": "přiřazeno bez ID zařízení",
          "token_only": "přiřazeno podle tokenu potvrzení",
          "fallback_correlation": "přiřazeno podle metadat oznámení",
          "fallback_content": "přiřazeno podle obsahu oznámení",
          "fallback_message": "přiřazeno podle zprávy oznámení"
        },
        "receiptDiagnosticsTitle": "Nedávnou událost potvrzení od Companion se nepodařilo přiřadit.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefon vyslal událost potvrzení, ale RUBISE ji nedokázalo přiřadit k jednomu záznamu oznámení.",
          "unmatched_cleared_event": "Telefon vyslal událost zrušení oznámení, ale RUBISE ji nedokázalo přiřadit k jednomu záznamu oznámení.",
          "ambiguous_tokenless_receipt": "Událost potvrzení neobsahovala token doručení a odpovídala více než jednomu čekajícímu oznámení.",
          "receipt_not_requested": "Událost odpovídala oznámení, které nežádalo o potvrzení od Companion."
        },
        "interactionState": {
          "none": "Nebyla použita žádná akce oznámení.",
          "action_used": "Akce oznámení použita.",
          "notification_cleared": "Oznámení zrušeno."
        },
        "deliveryBehavior": {
          "device_default": "Výchozí zařízení",
          "info": "Informace",
          "warning": "Varování",
          "critical": "Kritická",
          "emergency": "Nouzová",
          "rule_severity": "Závažnost pravidla"
        },
        "notificationMode": {
          "silent": "Tiše",
          "vibrate": "Vibrace",
          "sound": "Zvuk"
        },
        "messageEditorScope": {
          "device": "Zařízení",
          "language": "Jazyk",
          "event": "Událost"
        },
        "resolutionSource": {
          "device_default": "Výchozí zařízení pro oznámení",
          "message_editor_rule_severity": "Závažnost pravidla v Editoru zpráv",
          "fallback_device_default": "Bezpečná náhrada výchozího režimu zařízení",
          "message_editor_event": "Přepsání události v Editoru zpráv",
          "message_editor_device": "Přepsání zařízení v Editoru zpráv",
          "message_editor_language": "Přepsání jazyka v Editoru zpráv",
          "arm_mode": "Snímek incidentu z režimu zastřežení",
          "message_editor_device_default": "Výslovný výchozí režim zařízení v Editoru zpráv",
          "arm_mode_device_default": "Zásada výchozího režimu zařízení v režimu zastřežení"
        },
        "authorizationResults": {
          "accepted": "Přijato",
          "rejected": "Odmítnuto"
        },
        "authorizationMethods": {
          "trusted_device": "Výslovně důvěryhodné zařízení",
          "rubise_pin": "PIN RUBISE",
          "secure_device": "Zabezpečené schválení zařízením"
        }
      },
      "compatibility": {
        "targetType": "Typ cíle",
        "targetTypes": {
          "generic": "Cíl oznámení",
          "mobileApp": "Mobilní aplikace",
          "eventOutput": "Výstup událostí",
          "html5Push": "Push v prohlížeči (HTML5)",
          "notifyEntity": "Entita notify",
          "legacyNotifyService": "Starší služba notify"
        },
        "outputMode": "Režim výstupu",
        "payloadPreset": "Předvolba obsahu",
        "payloadProfile": "Profil obsahu",
        "addEventOutput": "Přidat výstup událostí",
        "capabilityCount": "Schopností: {{count}}",
        "capabilityCount_one": "{{count}} schopnost",
        "capabilityCount_few": "{{count}} schopnosti",
        "capabilitiesTitle": "Schopnosti přenosu",
        "addTarget": "Přidat cíl oznámení",
        "eventOutputSummary": "Vyvolá událost Home Assistant bezpečnou z hlediska soukromí v režimu {{mode}} s předvolbou obsahu {{preset}}.",
        "capabilitiesHelp": "Nastavení jsou omezena na funkce, které tento cíl umí vyjádřit. Nepodporované ovládací prvky mobilního zvuku, kritické hlasitosti a akcí se nepoužijí.",
        "eventOutputPrivacy": "Výstupy událostí zpřístupňují omezenou obálku bezpečnou z hlediska soukromí. Nikdy neobsahují PIN, tokeny akcí, přístupové údaje ani surovou konfiguraci služby oznámení."
      },
      "targets": {
        "status": {
          "ready": "Připraveno",
          "disabled": "Vypnuto",
          "needs_attention": "Vyžaduje pozornost"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Přiřazeno: {{user}}",
        "companionApp": "Aplikace Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entita Home Assistantu",
          "manual": "Ručně",
          "keypad": "Klávesnice",
          "card_gesture": "Gesto karty",
          "esphome_panel": "Panel ESPHome",
          "pin": "PIN",
          "service": "Služba",
          "test": "Zkouška",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Chytrá karta alarmu",
          "esphome": "ESPHome",
          "manual_test": "Zkouška z konfiguračního panelu"
        },
        "results": {
          "success": "Úspěch",
          "failure": "Selhání",
          "failed": "Selhalo",
          "error": "Chyba",
          "accepted": "Přijato",
          "rejected": "Odmítnuto",
          "expired": "Vypršelo",
          "cancelled": "Zrušeno",
          "canceled": "Zrušeno",
          "no_longer_applies": "Již neplatí",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Neplatný PIN",
          "pin_required": "Vyžadován PIN",
          "code_required": "Vyžadován kód",
          "locked_out": "Zablokováno",
          "lockout": "Zablokováno",
          "permission_denied": "Oprávnění zamítnuto",
          "not_allowed": "Nepovoleno",
          "already_disarmed": "Již odstřeženo",
          "already_armed": "Již zastřeženo",
          "backend_error": "Chyba serveru",
          "ha_unavailable": "Home Assistant není dostupný",
          "open_sensors": "Otevřené senzory",
          "location_fix_unconfirmed": "Polohu se nepodařilo potvrdit"
        },
        "incident_types": {
          "duress": "Nátlak",
          "emergency": "Nouze",
          "sos_incident": "Incident SOS",
          "duress_incident": "Incident nátlaku",
          "alarm_notification": "Oznámení alarmu",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Most MQTT",
      "description": "Přenáší stav, události, příkazy a volitelně i události senzorů RUBISE Home Alarm přes MQTT v Home Assistantu.",
      "general": {
        "enable": "Zapnout most MQTT",
        "status": "Stav MQTT",
        "baseTopic": "Základní téma",
        "baseTopicHelp": "Používá se jako výchozí předpona témat. Stávající vlastní témata se nepřepisují.",
        "qos": "QoS",
        "qosHelp": "Kvalita služby MQTT: 0, 1 nebo 2."
      },
      "publishing": {
        "title": "Publikování",
        "availability": "Publikovat dostupnost",
        "availabilityTopic": "Téma dostupnosti",
        "state": "Publikovat stav",
        "stateTopic": "Téma stavu",
        "status": "Publikovat rozšířený stav",
        "statusTopic": "Téma rozšířeného stavu",
        "events": "Publikovat události",
        "eventTopic": "Téma událostí",
        "sensorActivity": "Publikovat aktivitu senzorů",
        "sensorActivityHelp": "Normalizovanou aktivitu senzorů publikuje jen tehdy, když je zapnuto.",
        "retainState": "Zachovat stav",
        "retainStateHelp": "Uchová poslední jednoduchý stav alarmu pro nové odběratele.",
        "retainStatus": "Zachovat rozšířený stav",
        "retainStatusHelp": "Uchová poslední rozšířený stav ve formátu JSON pro nové odběratele.",
        "retainEvents": "Zachovat události"
      },
      "commands": {
        "title": "Příkazy",
        "enable": "Zapnout téma příkazů",
        "enableHelp": "Umožní, aby datové zprávy MQTT žádaly o zastřežení, odstřežení nebo stav, a to přes stávající ověření PINu.",
        "commandTopic": "Téma příkazů",
        "requireCode": "Vyžadovat PIN u příkazů",
        "requireCodeHelp": "Doporučeno. PINy se nikdy nezaznamenávají do protokolu ani nepublikují.",
        "allowArmWithoutCode": "Povolit zastřežení bez PINu",
        "allowArmWithoutCodeHelp": "Platí jen tehdy, když je vyžadování PINu vypnuto.",
        "allowDisarmWithoutCode": "Povolit odstřežení bez PINu",
        "allowDisarmWithoutCodeHelp": "Důrazně nedoporučujeme, pokud svému brokeru a síti plně nedůvěřujete.",
        "publishResults": "Publikovat výsledky příkazů",
        "publishResultsHelp": "Publikuje výsledky přijato/zamítnuto, aniž by prozradil hodnoty PINů.",
        "commandResultTopic": "Téma výsledků příkazů",
        "allowedSources": "Povolené zdroje",
        "allowedSourcesHelp": "Názvy zdrojů oddělené čárkou. Ponecháte-li pole prázdné, povolí se jakýkoli zdroj."
      },
      "sensors": {
        "title": "Senzory MQTT",
        "enableGeneric": "Zapnout obecné téma událostí senzorů",
        "enableGenericHelp": "Přijímá normalizované události senzorů ve formátu JSON na nastaveném tématu.",
        "sensorEventTopic": "Téma událostí senzorů",
        "allowUnknown": "Povolit neznámé senzory",
        "allowUnknownHelp": "Neznámé senzory MQTT mohou zaznamenávat aktivitu jen tehdy, když je tato volba zapnutá nebo když je zapnuto automatické povýšení.",
        "autoPromote": "Automaticky povyšovat neznámé senzory",
        "autoPromoteHelp": "Vytvoří záznamy ve Správci senzorů pro nová ID senzorů MQTT.",
        "ignoreRetained": "Ignorovat zachované události senzorů",
        "ignoreRetainedHelp": "Doporučeno. Zachované zprávy senzorů MQTT by obvykle neměly spouštět alarm.",
        "enableBindings": "Zapnout vazby senzorů MQTT",
        "enableBindingsHelp": "Odebírá vazby témat stavu MQTT ze Správce senzorů u spravovaných senzorů."
      },
      "discovery": {
        "title": "Zjišťování / Pokročilé",
        "enable": "Zapnout zjišťování MQTT",
        "enableHelp": "Publikuje volitelné konfigurace zjišťování MQTT pro externí odběratele nebo další instance Home Assistantu.",
        "prefix": "Předpona zjišťování",
        "publishAlarmPanel": "Publikovat zjišťování ovládacího panelu alarmu",
        "publishBinarySensors": "Publikovat binární zjišťování známých senzorů",
        "managedSensorSources": "Zdroje spravovaných senzorů",
        "managedSensorSourcesHelp": "Zjišťování MQTT zpřístupňuje spravované senzory RUBISE Home Alarm, včetně senzorů z RF Bridge, MQTT, ESPHome, navázaných na entity HA a přidaných ručně.",
        "sourceMqtt": "Senzory MQTT",
        "sourceRfBridge": "Senzory RF Bridge",
        "sourceEsphome": "Senzory ESPHome",
        "sourceHaEntity": "Senzory navázané na entity HA",
        "sourceManual": "Vlastní / ruční senzory",
        "warning": "Zjišťování MQTT je určeno pro externí odběratele MQTT nebo další instance Home Assistantu. Pokud je zapnuto ve stejné instanci Home Assistantu, může vytvářet duplicitní entity.",
        "publishSensorActivity": "Publikovat témata stavu jednotlivých senzorů",
        "publishSensorActivityHelp": "Potřebné k tomu, aby binární senzory zjišťování MQTT dostávaly aktualizace stavu ON/OFF.",
        "retainDiscovery": "Zachovat konfigurace zjišťování",
        "retainDiscoveryHelp": "Doporučeno, aby si externí odběratelé zachovali konfiguraci zjišťování i po opětovném připojení.",
        "alarmPanelUnavailable": "Zjišťování alarmu není dostupné, dokud zpracování příkazů stále vyžaduje zabezpečené chování s ověřením PINu. Bezpečné se stane teprve tehdy, když jsou příkazy MQTT zapnuty a zastřežení i odstřežení jsou výslovně povoleny bez PINu.",
        "statusWarning": "Upozornění ke zjišťování: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Zjišťování ovládacího panelu alarmu bylo přeskočeno ({{value}}).",
          "binary_sensor_state_topics_disabled": "Zjišťování senzorů je zapnuto, ale témata stavu jednotlivých senzorů jsou vypnuta, takže se zjištěné senzory nebudou aktualizovat.",
          "skipped_rf_bridge_duplicates": "Senzory RF Bridge přeskočeny, aby nevznikly duplicitní entity: {{value}}.",
          "stale_discovery_clear_failed": "Staré konfigurace zjišťování se nepodařilo vymazat.",
          "discovery_publish_failed": "Konfigurace zjišťování, které se nepodařilo publikovat: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Zkušební publikování",
        "reload": "Znovu načíst most MQTT",
        "publishDiscovery": "Publikovat zjišťování nyní",
        "clearDiscovery": "Vymazat konfigurace zjišťování"
      },
      "warnings": {
        "security": "Příkazy MQTT mohou ovládat alarm. Témata příkazů zapněte jen na důvěryhodném brokeru a v důvěryhodné síti.",
        "commands": "Příkazy k odstřežení by měly vyžadovat PIN. Nikdy nepublikujte zachované příkazové zprávy.",
        "retainedEvents": "Zachované události mohou odběratele mást. Nechte vypnuto, pokud to nutně nepotřebujete."
      },
      "status": {
        "available": "dostupné",
        "unavailable": "MQTT není dostupné",
        "disabled": "vypnuto",
        "subscriptions": "Aktivních odběrů: {{count}}",
        "subscriptions_one": "Aktivní odběr: {{count}}",
        "subscriptions_few": "Aktivní odběry: {{count}}",
        "lastError": "Poslední chyba: {{error}}"
      },
      "errors": {
        "reloadFailed": "Opětovné načtení mostu MQTT selhalo.",
        "testPublishFailed": "Zkušební publikování MQTT selhalo.",
        "discoveryPublishFailed": "Publikování zjišťování MQTT selhalo.",
        "discoveryClearFailed": "Vymazání zjišťování MQTT selhalo."
      },
      "tagReaders": {
        "help": "Čtečky štítků MQTT přijímají načtení z nastavených témat MQTT. Čtečka nejprve určí uživatele; každá akce alarmu pak stejně prochází běžným řetězcem zpracování RUBISE.",
        "safety": "Neznámé čtečky a neznámé přístupové údaje se ignorují. Zachované zprávy o načtení MQTT se odmítají a nezapočítávají se mezi neúspěšné pokusy o zadání PINu.",
        "saved": "Čtečka štítků MQTT byla uložena.",
        "deleted": "Čtečka štítků MQTT byla smazána.",
        "saveFailed": "Čtečku štítků MQTT se nepodařilo uložit.",
        "deleteFailed": "Čtečku štítků MQTT se nepodařilo smazat.",
        "noTopic": "Téma není nastaveno",
        "lastScan": "Poslední načtení: {{time}}",
        "name": "Název čtečky",
        "topic": "Téma MQTT",
        "payloadFormat": "Formát datové zprávy",
        "payloadFormats": {
          "plain": "Prostý text",
          "json": "JSON"
        },
        "jsonPath": "Cesta JSON",
        "format": "Formát přístupového údaje",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "Externí UID"
        },
        "normalization": {
          "label": "Normalizace UID",
          "raw": "Beze změny",
          "upperHex": "Hex velkými",
          "lower": "Malá písmena",
          "stripSeparators": "Odstranit oddělovače",
          "help": "Před porovnáním se známými aliasy normalizuje načtené hodnoty přístupových údajů."
        },
        "operationMode": "Režim čtečky",
        "modes": {
          "authenticatePending": "Ověřit čekající akci",
          "identityOnly": "Pouze identifikovat",
          "directAction": "Přímá akce"
        },
        "authenticationPolicy": "Pravidlo ověřování",
        "authPolicies": {
          "tagOnly": "Pouze štítek",
          "tagThenPin": "Štítek, poté PIN"
        },
        "directAction": "Přímá akce",
        "directActions": {
          "none": "Žádná přímá akce",
          "armHome": "Zastřežit doma",
          "armAway": "Zastřežit pryč",
          "armNight": "Zastřežit noc",
          "disarm": "Odstřežit"
        },
        "cooldown": "Prodleva mezi načteními (sekundy)",
        "empty": "Zatím nejsou nastaveny žádné čtečky štítků MQTT.",
        "add": "Přidat čtečku štítků MQTT",
        "subscriptionCount": "Odběrů čteček štítků: {{count}}",
        "subscriptionCount_one": "Odběr čteček štítků: {{count}}",
        "subscriptionCount_few": "Odběry čteček štítků: {{count}}",
        "defaultName": "Čtečka štítků MQTT",
        "readerIdentity": "Identita čtečky",
        "scanFormat": "Formát příchozího načtení",
        "authenticationBehavior": "Chování ověřování",
        "safetyTiming": "Bezpečnost a časování",
        "nameHelp": "Popisný název zobrazený v RUBISE Home Alarm.",
        "topicHelp": "Přesné téma, do kterého tato čtečka publikuje načtené štítky.",
        "payloadFormatHelp": "Zvolte, zda čtečka posílá přístupový údaj jako prostý text, nebo uvnitř datové zprávy JSON. Při prostém textu se jako hodnota přístupového údaje použije celá datová zpráva.",
        "jsonPathHelp": "Pole JSON obsahující načtený štítek nebo UID.",
        "formatHelp": "Jak má RUBISE vykládat hodnotu přístupového údaje z této čtečky.",
        "pendingActionHelp": "Úspěšné načtení na 30 sekund povolí jednu dovolenou akci Chytré karty alarmu. Spravované panely mohou také nejprve nabídnout akci a teprve poté požádat o načtení.",
        "identityOnlyHelp": "Načtení určí známý přístupový údaj, ale stav alarmu nemění.",
        "directActionHelp": "Načtení může vyžádat zvolenou akci běžným řetězcem zpracování alarmu.",
        "authenticationPolicyHelp": "Zvolte, zda stačí samotný štítek, nebo zda tato čtečka vyžaduje také PIN.",
        "modeReview": "Tato čtečka zde byla dříve nastavena na „{{chosen}}“, ale stále funguje jako „{{current}}“. Co chcete použít?",
        "useMode": "Použít: {{mode}}",
        "trustLimit": "Důvěra ke čtečce je pro tento režim příliš nízká. Načtení se odmítnou nebo jen identifikují osobu.",
        "directActionSelectHelp": "Akce, která se vyžádá, když je tato čtečka v režimu Přímá akce.",
        "cooldownHelp": "Po tuto dobu se opakovaná načtení stejného přístupového údaje z této čtečky ignorují.",
        "trust": {
          "trusted": "Důvěryhodná",
          "untrusted": "Nedůvěryhodná",
          "enrollmentOnly": "Pouze registrace"
        },
        "deleteReader": "Smazat čtečku"
      },
      "diagnostics": {
        "title": "Diagnostika MQTT",
        "description": "Zkontrolujte stav mostu, odběry, přijaté bajty datových zpráv, rozhodnutí o vazbách a řetězec zpracování senzorů, aniž by se změnil stav alarmu.",
        "bridgeHealth": "Stav mostu",
        "bridge": "Most MQTT",
        "bridgeEnabled": "Most zapnut",
        "haMqtt": "MQTT v Home Assistantu",
        "subscriptions": "Všechny odběry",
        "bindingSubscriptions": "Témata vazeb senzorů",
        "tagSubscriptions": "Témata čteček štítků",
        "commandSubscription": "Odběr příkazů",
        "lastMessage": "Poslední zpráva MQTT",
        "activeBindings": "Vazby senzorů MQTT",
        "topic": "Téma",
        "expectedActive": "Očekáváno aktivní/otevřeno",
        "expectedInactive": "Očekáváno neaktivní/zavřeno",
        "lastResult": "Poslední výsledek",
        "inspect": "Zkontrolovat",
        "listenNext": "Naslouchat v okolí",
        "testPayload": "Zkušební datová zpráva",
        "openSensor": "Otevřít senzory",
        "noBindings": "Nejsou nastaveny žádné vazby stavu MQTT.",
        "liveInspector": "Živý prohlížeč zpráv",
        "listening": "Naslouchá se",
        "notListening": "Nenaslouchá se",
        "scope": "Rozsah naslouchání",
        "scopeConfigured": "Provoz nastavených vazeb",
        "scopeBinding": "Vybraná vazba a okolní témata",
        "scopeAllRubise": "Veškerý provoz základního tématu RUBISE",
        "binding": "Vazba senzoru",
        "duration": "Doba trvání",
        "startListening": "Začít naslouchat",
        "stopListening": "Přestat naslouchat",
        "clear": "Vymazat diagnostiku",
        "listeningUntil": "Dočasné naslouchání skončí v {{time}}.",
        "noEvents": "V této diagnostické vyrovnávací paměti nebyly zachyceny žádné zprávy MQTT.",
        "dryRun": "Nanečisto",
        "simulateRetained": "Vyhodnotit jako zachovanou zprávu",
        "evaluate": "Vyhodnotit",
        "wouldAccept": "Tato datová zpráva by byla přijata.",
        "wouldReject": "Tato datová zpráva by byla odmítnuta.",
        "noPublishNoAlarm": "Tato zkouška nic nepublikuje do MQTT, neaktualizuje senzor ani neovlivní alarm.",
        "rawPayload": "Surová data",
        "escapedPayload": "Data s escapováním",
        "hexPreview": "Bajty (hex)",
        "payloadLength": "Délka datové zprávy",
        "normalizedPayload": "Normalizovaná datová zpráva",
        "expectedValues": "Očekávané hodnoty",
        "mappingResult": "Výsledek mapování",
        "generatedCommands": "Zkušební příkazy připravené ke zkopírování",
        "windowsCmd": "Příkazový řádek Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Příkazový řádek Windows neodstraňuje jednoduché uvozovky. Použijte -m OPEN, ne -m 'OPEN', jinak se apostrofy stanou součástí datové zprávy MQTT.",
        "retained": "zachováno",
        "notRetained": "nezachováno",
        "bindingMatched": "Odpovídající vazba {{id}}",
        "noBindingMatched": "Tomuto tématu neodpovídá žádná vazba",
        "closestTopic": "Nejbližší nastavené téma: {{topic}}",
        "sensitivePayloadHidden": "Citlivá datová zpráva skryta",
        "loadFailed": "Diagnostiku MQTT se nepodařilo načíst.",
        "listenFailed": "Nepodařilo se spustit naslouchání diagnostiky MQTT.",
        "stopFailed": "Nepodařilo se zastavit naslouchání diagnostiky MQTT.",
        "evaluateFailed": "Tuto datovou zprávu MQTT se nepodařilo vyhodnotit.",
        "clearFailed": "Diagnostiku MQTT se nepodařilo vymazat.",
        "health": {
          "healthy": "V pořádku",
          "never_received": "Čeká se na první zprávu",
          "repeated_unmapped_payloads": "Datové zprávy bez mapování",
          "subscription_missing": "Neodebírá se",
          "binding_conflict": "Konflikt témat",
          "sensor_disabled": "Senzor vypnut",
          "binding_disabled": "Vazba vypnuta"
        },
        "results": {
          "observed": "Zachyceno",
          "accepted": "Přijato",
          "rejected": "Odmítnuto",
          "passed": "Splněno",
          "failed": "Selhalo",
          "changed": "Změněno",
          "unchanged": "Beze změny",
          "submitted": "Předáno",
          "presentation_only": "Pouze zobrazení",
          "not_reached": "Nedosaženo",
          "not_run_dry_test": "Při zkoušce nanečisto nespuštěno",
          "absent": "Chybí",
          "ignored": "Ignorováno"
        },
        "reasons": {
          "invalid_payload": "Datovou zprávu se nepodařilo dekódovat ani zpracovat.",
          "payload_not_mapped": "Normalizovaná hodnota neodpovídá žádné z nastavených hodnot této vazby.",
          "sensor_id_mismatch": "ID senzoru ve sdíleném tématu patří jiné vazbě.",
          "retained_message_ignored": "Bezpečnostní pravidlo pro zachované zprávy tuto zprávu odmítlo.",
          "topic_not_matched": "Téma přesně neodpovídá žádné nastavené vazbě.",
          "internal_error": "Řetězec zpracování senzorů bezpečně selhal.",
          "duplicate_state": "Senzor zopakoval stav, který už nahlásil.",
          "auto_clear": "Senzor se po prodlevě návratu do klidu vrátil do klidu.",
          "retrigger_suppressed": "Opakování téže události v okně opakování.",
          "retained_state_only": "Zachovaná zpráva nastavila aktuální stav bez spuštění.",
          "state_field_absent": "Zpráva neobsahuje pole stavu (například jde jen o aktualizaci baterie), takže stav senzoru zůstává beze změny."
        },
        "stages": {
          "message_received": "Zpráva přijata",
          "binding_match": "Téma odpovídá vazbě",
          "binding_enabled": "Vazba zapnuta",
          "payload_decode": "Dekódování UTF-8",
          "retained_policy": "Pravidlo pro zachované zprávy",
          "payload_parse": "Zpracování datové zprávy",
          "sensor_id_match": "ID senzoru ve sdíleném tématu",
          "normalization": "Normalizace",
          "payload_mapping": "Mapování datové zprávy",
          "activity_coalescing": "Slučování záznamů aktivity v historii",
          "sensor_pipeline": "Kanonický řetězec zpracování senzorů",
          "state_field": "Pole stavu",
          "payload_size": "Velikost datové zprávy"
        },
        "pipelineResult": "Řetězec zpracování senzorů",
        "submittedToPipeline": "Předáno běžnému řetězci zpracování senzorů alarmu",
        "notSubmittedToPipeline": "Nepředáno",
        "overviewHelp": "Zkontrolujte odběry vazeb senzorů, nedávné výsledky mapování a bezpečnou diagnostiku datových zpráv.",
        "openDiagnostics": "Otevřít diagnostiku",
        "identicalRepeated": "Počet stejných odmítnutých zpráv: {{count}}; zobrazeno jako jeden omezený diagnostický záznam.",
        "identicalRepeated_one": "Počet stejných odmítnutých zpráv: {{count}}; zobrazeno jako jeden omezený diagnostický záznam.",
        "identicalRepeated_few": "Počet stejných odmítnutých zpráv: {{count}}; zobrazeno jako jeden omezený diagnostický záznam.",
        "qos": "QoS",
        "scopeTopic": "Jedno téma",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_few": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Správce MQTT",
      "subtitle": "Nastavte volitelný most MQTT: publikování stavu, zabezpečené příkazy, příjem událostí senzorů, vazby jednotlivých senzorů a zjišťování.",
      "sections": {
        "overview": "Přehled",
        "publishing": "Publikování",
        "commands": "Příkazy",
        "sensors": "Senzory",
        "discovery": "Zjišťování",
        "advanced": "Pokročilé",
        "tagReaders": "Čtečky štítků",
        "help": "Nápověda",
        "diagnostics": "Diagnostika"
      },
      "fields": {
        "securityEvents": "Publikovat bezpečnostní události",
        "integrationEvents": "Publikovat události integrací",
        "schema": "Schéma MQTT",
        "topicSummary": "Souhrn témat",
        "commandExample": "Ukázka příkazu",
        "sensorEventExample": "Ukázka události senzoru"
      },
      "warnings": {
        "mqttUnavailable": "Aby bylo MQTT dostupné, nastavte integraci MQTT v Home Assistantu s brokerem a poté zde použijte Znovu načíst most MQTT.",
        "commandTopicEnabled": "Příkazy MQTT mohou ovládat alarm. Používejte je jen s důvěryhodným brokerem a sítí.",
        "commandsWithoutPin": "Příkazy bez PINu jsou méně bezpečné. Vyžadujte PIN, pokud zdroji plně nedůvěřujete.",
        "disarmWithoutPin": "Odstřežení bez PINu je nebezpečné, pokud broker a síť nejsou přísně důvěryhodné.",
        "genericSensorEvents": "Obecné události senzorů MQTT vstupují do běžného řetězce zpracování senzorů alarmu.",
        "unknownSensors": "Neznámé senzory MQTT jsou povoleny. Pečlivě zkontrolujte názvy zdrojů a ID.",
        "autoPromoteSensors": "Automatické povýšení může z nových ID MQTT vytvářet spravované senzory.",
        "retainEvents": "Zachované zprávy událostí mohou odběratele mást a obvykle by měly zůstat vypnuté.",
        "discoveryEnabled": "Zjišťování MQTT je pokročilá funkce a může v této instanci Home Assistantu vytvářet duplicitní entity."
      },
      "actions": {
        "openMqttManager": "Otevřít Správce MQTT",
        "openSensors": "Vazby senzorů nastavte v části Senzory"
      },
      "status": {
        "bridge": "Most MQTT",
        "baseTopic": "Základní téma",
        "stateTopic": "Téma stavu",
        "commandTopic": "Téma příkazů",
        "genericSensorTopic": "Obecné téma senzorů",
        "sensorBindings": "Vazby senzorů",
        "discovery": "Zjišťování",
        "reloaded": "Bylo požádáno o opětovné načtení mostu MQTT.",
        "testPublished": "Bylo požádáno o zkušební publikování MQTT.",
        "discoveryPublished": "Bylo požádáno o publikování zjišťování MQTT.",
        "discoveryCleared": "Bylo požádáno o vymazání zjišťování MQTT."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm nikdy neodesílá hodnoty PIN zpět. Obsah příkazů ověřuje stávající logika alarmu.",
          "title": "Příkazy a výsledky příkazů",
          "description": "Nejprve se přihlaste k odběru tématu s výsledky, poté odešlete požadavek. Podporované příkazy jsou PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS a DISARM.",
          "choose": "Příklad příkazu",
          "code": "PIN uživatele RUBISE zapsaný jako řetězec v uvozovkách, aby se zachovaly počáteční nuly. PING a STATUS jej nepotřebují.",
          "requestId": "Korelační hodnota vytvořená klientem, která se zkopíruje do výsledku příkazu.",
          "source": "Stálý název klienta používaný v auditním kontextu a při volitelném filtrování podle Povolených zdrojů.",
          "resultsTitle": "Zpracování výsledku",
          "results": "accepted uvádí, zda RUBISE požadavek provedl. Zamítnutý výsledek obsahuje bezpečný důvod a aktuální stav uzamčení.",
          "enabled": "Odběr příkazů je právě zapnutý.",
          "disabled": "Odběr příkazů je právě vypnutý. Před testováním jej zapněte v části Příkazy.",
          "denials": "Mezi běžné důvody zamítnutí patří invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed a retained_message_ignored."
        },
        "sensors": "Obecný sensor_event přijímá normalizovaný JSON. Vazby MQTT jednotlivých senzorů se nastavují u každého spravovaného senzoru na kartě Senzory.",
        "advanced": "Tyto hodnoty se zobrazují pro klienty MQTT a diagnostiku. Datové hodnoty, klíče režimů, názvy událostí a názvy témat zůstávají technické.",
        "securityEvents": "Je-li to možné, odesílat události životního cyklu alarmu a zabezpečení, například uzamčení, SOS a zamítnutí příkazu.",
        "integrationEvents": "Je-li to zapnuto, odesílat vybrané události mostu a integrací, například aktivitu RF Bridge nebo ESPHome.",
        "intro": "Zjistěte, jak připojit klienty MQTT k brokeru používanému Home Assistantem, porozumět tématům RUBISE a sestavit bezpečné příkazy, události senzorů, vazby a načtení štítků.",
        "platform": "Ukázkový formát",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Surová datová zpráva nebo téma"
        },
        "bridgeAvailable": "MQTT dostupné · aktivních odběrů: {{count}}",
        "bridgeAvailable_one": "MQTT dostupné · aktivních odběrů: {{count}}",
        "bridgeAvailable_few": "MQTT dostupné · aktivních odběrů: {{count}}",
        "bridgeUnavailable": "MQTT je nedostupné nebo odpojené",
        "copy": "Kopírovat",
        "copied": "Zkopírováno",
        "copyLabel": "Kopírovat: {{label}}",
        "copySuccess": "Ukázka MQTT byla zkopírována.",
        "copyFailed": "Prohlížeč tuto ukázku MQTT nemohl zkopírovat.",
        "broker": {
          "title": "Nastavení brokeru a připojení",
          "description": "Broker MQTT je server zpráv sdílený Home Assistantem, RUBISE a klienty MQTT. RUBISE používá integraci MQTT v Home Assistantu; k brokeru se nepřipojuje přímo a neukládá přihlašovací údaje brokeru.",
          "whereTitle": "Kde broker běží",
          "whereBody": "Použijte doplněk Mosquitto Broker v Home Assistant OS, jiný důvěryhodný počítač v místní síti nebo jiný broker, který je již v Home Assistantu nastaven.",
          "addressTitle": "Jakou adresu použít",
          "addressBody": "127.0.0.1 znamená počítač, na kterém běží mosquitto_pub. Z jiného počítače použijte název hostitele nebo IP adresu počítače s brokerem v místní síti.",
          "integrationTitle": "Připojení k Home Assistantu",
          "integrationBody": "V části Nastavení → Zařízení a služby → MQTT nastavte hostitele brokeru, port, ověřování a TLS. MQTT Manager bude dostupný poté, co se Home Assistant připojí.",
          "securityTitle": "Porty a zabezpečení",
          "securityBody": "Port 1883 obvykle znamená nešifrované MQTT a 8883 MQTT přes TLS, ale použijte hodnoty nastavené na vašem brokeru. Témata s příkazy ponechte v důvěryhodné síti.",
          "stepInstall": "Nainstalujte nebo určete broker MQTT a vytvořte přihlašovací údaje podle dokumentace brokeru.",
          "stepIntegration": "Připojte integraci MQTT v Home Assistantu k tomuto brokeru a ověřte, že je dostupná.",
          "stepEnable": "Zapněte most MQTT služby RUBISE a poté zapněte jen ty příchozí funkce, které chcete používat.",
          "stepSubscribe": "Před odesláním zkušebního požadavku se přihlaste k odběru tématu stavu nebo výsledku.",
          "authNote": "Ověřovaní klienti mohou potřebovat -u <USERNAME> a bezpečnou volbu hesla svého klienta. Možnosti TLS, například --cafile, přidejte jen tehdy, když to broker vyžaduje. RUBISE tyto argumenty klienta nikdy neukládá."
        },
        "topics": {
          "title": "Témata a směr zpráv",
          "description": "Téma je pojmenovaný kanál, který používají odesílatelé i odběratelé. Tyto hodnoty odpovídají aktuálnímu nastavení RUBISE.",
          "purpose": "Účel",
          "topic": "Aktuální téma",
          "direction": "Směr",
          "behavior": "Chování",
          "availability": "Dostupnost",
          "availabilityDescription": "Zachovaný stav online/offline mostu.",
          "state": "Jednoduchý stav",
          "stateDescription": "Zachovaný strojově čitelný stav alarmu.",
          "status": "Podrobný stav",
          "statusDescription": "Zachovaný stav ve formátu JSON pro dashboardy a panely.",
          "events": "Proud událostí",
          "eventsDescription": "Nezachované události alarmu, zabezpečení, integrace a volitelně senzorů.",
          "commands": "Příkazy",
          "commandsDescription": "Nezachované požadavky, které RUBISE přijímá a ověřuje.",
          "commandResults": "Výsledky příkazů",
          "commandResultsDescription": "Nezachovaný výsledek (přijato nebo zamítnuto) spárovaný podle request_id.",
          "sensorEvents": "Obecné události senzorů",
          "sensorEventsDescription": "Nezachovaný normalizovaný JSON senzoru přijatý službou RUBISE.",
          "retainWarning": "Dostupnost, stav a podrobný stav zachovejte, pokud je užitečný aktuální snímek. Příkazy, obecné události senzorů ani načtení štítků nikdy nezachovávejte."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Obecné události senzorů",
          "description": "Použijte sensor_event, když odesílatel může poslat úplný normalizovaný objekt senzoru obsahující ID, typ, událost a stav.",
          "enabled": "Příjem obecných událostí senzorů je právě zapnutý.",
          "disabled": "Příjem obecných událostí senzorů je právě vypnutý. Před testováním jej zapněte v části Senzory.",
          "distinction": "Obecné události senzorů již popisují normalizovanou událost RUBISE. Vazby jednotlivých senzorů naopak převádějí stávající jednoduchý stav zařízení do této normalizované podoby."
        },
        "bindings": {
          "title": "Vazby MQTT jednotlivých senzorů",
          "description": "Vazby stavu MQTT se nastavují u spravovaných senzorů na kartě Senzory. Přihlásí se k odběru existujícího tématu zařízení a převedou jeho textový nebo JSON stav na událost senzoru RUBISE.",
          "openSensors": "Otevřít Senzory",
          "stepNew": "U nového senzoru MQTT otevřete Senzory → Senzory MQTT → Přidat senzor MQTT.",
          "stepExisting": "U existujícího spravovaného senzoru jej upravte a přidejte vazbu na téma stavu MQTT.",
          "stepConfigure": "Nastavte přesné téma, formát obsahu, QoS, přijímané hodnoty, cesty JSON a pravidlo pro zachované zprávy.",
          "stepReload": "Uložte senzor a znovu načtěte most MQTT, pokud změněný odběr ještě není aktivní.",
          "choose": "Nastavená vazba",
          "topic": "Přesné téma",
          "format": "Formát a QoS",
          "acceptedActive": "Hodnoty otevřeno / aktivní",
          "acceptedInactive": "Hodnoty zavřeno / neaktivní",
          "paths": "Cesty JSON: stav={{state}}, ID senzoru={{id}}, požadované ID={{match}}. Jde o jednoduché cesty s tečkami, nikoli o úplný JSONPath.",
          "mapping": "Seznamy textových hodnot jsou přesné a rozlišují velikost písmen. Kontaktní senzory přiřazují hodnoty otevřeno/zavřeno ke stavům kontaktu; pohybové a další senzory přiřazují nastavené hodnoty aktivní/neaktivní podle typu spravovaného senzoru.",
          "observability": "Zamítnuté obsahy vazeb nikdy nespustí alarm. Bezpečné důvody se zapisují do protokolu a pokud je dostupné publikování událostí, do proudu událostí se odešle MQTT_SENSOR_EVENT_REJECTED; PINy a tajné přístupové údaje v něm nejsou.",
          "noBindings": "Nejsou nastaveny žádné vazby stavu MQTT. Vytvořte ji pomocí Otevřít Senzory a poté se sem vraťte pro příklady na míru.",
          "bridgeDisabled": "Most MQTT je vypnutý.",
          "globalDisabled": "Globální vazby senzorů MQTT jsou vypnuté.",
          "sensorDisabled": "Spravovaný senzor je vypnutý.",
          "bindingDisabled": "Tato vazba je vypnutá.",
          "topicMissing": "Tato vazba nemá téma.",
          "wildcardTopic": "Pro vazby senzorů nejsou zástupná témata povolena.",
          "reservedTopic": "Toto téma je v konfliktu s vyhrazeným tématem RUBISE.",
          "ready": "Tato vazba je způsobilá k odběru.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Čtečky štítků MQTT",
          "description": "Čtečka štítků se přihlásí k odběru jednoho přesného tématu a předá přístupový údaj sjednocenému systému identit. Není totéž co téma příkazů alarmu.",
          "choose": "Nastavená čtečka",
          "topic": "Přesné téma načtení",
          "payload": "Formát obsahu a cesta JSON",
          "mode": "Režim čtečky",
          "policy": "Ověřování a normalizace",
          "noReaders": "Nejsou nastaveny žádné čtečky štítků MQTT. Přidejte jednu v části Čtečky štítků a vytvořte příklad na míru.",
          "safety": "Neznámé přístupové údaje ve výchozím stavu nic nedělají. Zachovaná načtení jsou zamítnuta, opakovaná ID událostí a prodlevy brání duplicitám a každá akce alarmu stále prochází běžným řetězcem oprávnění."
        },
        "examples": {
          "subscribeStatus": "Odebírat podrobný stav",
          "subscribeResults": "Odebírat výsledky příkazů",
          "publishCommand": "Odeslat vybraný příkaz",
          "publishSensorEvent": "Odeslat obecnou událost senzoru",
          "publishBindingActive": "Odeslat stav vazby otevřeno nebo aktivní",
          "publishBindingInactive": "Odeslat stav vazby zavřeno nebo neaktivní",
          "publishTagScan": "Odeslat načtení čtečky štítků"
        },
        "rejections": {
          "reason": "Důvod",
          "meaning": "Význam",
          "action": "Co zkontrolovat",
          "effect": "Dopad na alarm",
          "invalidPayload": "Zpracování JSON nebo obsahu selhalo.",
          "notMapped": "Sledovaný stav neodpovídal žádnému z nastavených seznamů hodnot.",
          "idMismatch": "Zpráva JSON na sdíleném tématu patří jinému ID senzoru.",
          "retained": "Broker označil zprávu jako zachovanou a bezpečnostní pravidlo ji zamítlo.",
          "internal": "Normalizovaný řetězec zpracování senzorů nebyl dostupný nebo zpracování selhalo.",
          "noSubscription": "Žádný odběr",
          "noSubscriptionMeaning": "RUBISE zprávu nikdy nepřijal, protože most, globální vazba, senzor, vazba nebo téma není aktivní.",
          "checkJson": "Ověřte JSON a nastavené cesty s tečkami.",
          "checkLists": "Pravopis a velikost písmen přesně porovnejte s přijímanými hodnotami.",
          "checkId": "Zkontrolujte json_sensor_id_path a match_sensor_id.",
          "publishWithoutRetain": "Odesílejte bez příznaku zachování.",
          "checkLogs": "Prohlédněte si bezpečné protokoly Home Assistantu a dostupnost mostu.",
          "reload": "Zapněte všechny podmínky, použijte přesné nevyhrazené téma a znovu načtěte most.",
          "noTrigger": "Zamítnuto; alarm se nespustí.",
          "intentionalIgnore": "Pro tuto vazbu ignorováno.",
          "notReceived": "Do řetězce zpracování senzorů nedorazí žádná událost."
        },
        "troubleshooting": {
          "title": "Řešení potíží a bezpečnost",
          "unavailable": "Nedostupné MQTT znamená, že Home Assistant není připojen k brokeru nebo není načtena integrace MQTT.",
          "noResult": "Pokud příkazy nevracejí žádný výsledek, nejprve se přihlaste k odběru, ověřte přesná aktuální témata, zapněte výsledky příkazů a potvrďte, že zdroj je povolen.",
          "invalidPayload": "V ostrém provozu používejte skutečný JSON. Uživatelé PowerShellu by měli raději použít ConvertTo-Json, aby se zabránilo odstranění uvozovek.",
          "retained": "Než klienty znovu připojíte, odstraňte z brokeru zachované zprávy s příkazy, senzory nebo načtením.",
          "reload": "Pokud se odběry neaktualizují, znovu načtěte most MQTT po změně témat, vazeb, čteček nebo nastavení zjišťování.",
          "privacy": "RUBISE do odesílaných výsledků ani běžné diagnostiky nezahrnuje hodnoty PIN, surové přístupové údaje ani hesla brokeru."
        }
      },
      "errors": {
        "actionFailed": "Akce MQTT selhala."
      },
      "modern": {
        "subscriptions": "Odběry",
        "attention": "Vyžaduje pozornost",
        "bridgeHealth": "Stav mostu",
        "editReader": "Upravit čtečku",
        "section": "Sekce Správce MQTT",
        "inbound": "Příchozí funkce",
        "security": "Zabezpečení",
        "outbound": "Odchozí publikování",
        "summary": "Provozní souhrn MQTT",
        "collapseReader": "Sbalit nastavení čtečky",
        "outboundHelp": "Kanály stavu a událostí publikované RUBISE.",
        "noAttention": "Žádná upozornění na nastavení MQTT nevyžadují pozornost.",
        "attentionHelp": "Nastavení nebo provozní stavy, které stojí za kontrolu.",
        "securityHelp": "Ochrany s velkým dopadem a volitelné chování zjišťování.",
        "schemaHelp": "Aktuální schéma MQTT RUBISE a registr nastavených témat.",
        "bridgeHealthHelp": "Dostupnost MQTT v Home Assistantu a aktuální souhrn připojení RUBISE.",
        "advancedDescription": "Zkontrolujte aktivní schéma, registr témat a bezpečné ukázky datových zpráv.",
        "tagReadersDescription": "Spravujte důvěryhodné čtečky přístupových údajů MQTT, aniž by se prozrazovaly hodnoty přístupových údajů.",
        "sensorsDescription": "Přijímejte normalizované události senzorů a spravujte vazby stavu MQTT jednotlivých senzorů.",
        "inboundHelp": "Příkazy, události senzorů, vazby a čtečky přístupových údajů, které RUBISE přijímá.",
        "discoveryDescription": "Publikujte volitelné entity zjišťování MQTT Home Assistantu a vyberte způsobilé zdroje spravovaných senzorů.",
        "publishingDescription": "Zvolte, které proudy stavu a událostí RUBISE se publikují a jak se zachází se zachovaným stavem.",
        "overviewDescription": "Na první pohled zkontrolujte stav mostu, odchozí publikování, příchozí ovládání a bezpečnostní nastavení.",
        "commandsDescription": "Ovládejte alarm přes důvěryhodné téma příkazů MQTT pomocí stávajícího řetězce autorizace."
      },
      "sensorsTab": {
        "add": "Přidat senzor MQTT",
        "turnOn": "Zapnout",
        "listTitle": "Senzory MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Mlčí",
        "tamper": "Sabotáž",
        "healthSensors": "Senzory MQTT",
        "listen": "Naslouchat",
        "lowBatteryCount": "Slabá baterie",
        "healthTitle": "Stav senzorů",
        "state": "Stav: {{value}}",
        "edit": "Upravit v Senzorech",
        "battery": "Baterie {{value}} %",
        "batteryLow": "Slabá baterie {{value}} %",
        "open": "Otevřít senzory MQTT",
        "lastMessage": "Poslední zpráva: {{value}}",
        "importZigbee2mqtt": "Importovat ze Zigbee2MQTT",
        "genericTitle": "Pokročilé: sdílené téma událostí senzorů",
        "empty": "Zatím žádné senzory MQTT. Použijte Přidat senzor MQTT.",
        "healthHelp": "Stav online, baterie a mlčení senzorů MQTT.",
        "inputOff": "Vstup senzorů MQTT je vypnutý, takže se senzory MQTT ignorují.",
        "summary": "Senzory: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Vyžadují pozornost: {{attention}}",
        "description": "Senzory hlásící přes MQTT a jejich stav. Přidávejte je zde nebo v části Senzory."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Zastřežit pryč",
          "arm_home": "Zastřežit doma",
          "arm_night": "Zastřežit noc",
          "arm_vacation": "Zastřežit dovolenou",
          "arm_custom_bypass": "Zastřežit s vlastním vyřazením",
          "disarm": "Odstřežit"
        },
        "compatible": "Kompatibilní",
        "title": "Formát příkazů",
        "strict": "Přísný (RUBISE)",
        "shellExample": "Zkouška z příkazového řádku",
        "haExample": "Panel alarmu MQTT v Home Assistantu",
        "stateNames": "Názvy stavů v tématu stavu",
        "help": "Zvolte, co téma příkazů přijímá.",
        "payloadNames": "Názvy příkazů (pro standardní názvy ponechte prázdné)",
        "disarmNeedsCode": "V kompatibilním režimu odstřežení vždy vyžaduje kód.",
        "stateNamesHelp": "Ponecháte-li prázdné, publikují se názvy stavů Home Assistantu (armed_away, disarmed…). Název nastavte, jen když vaše klávesnice očekává jiný.",
        "strictHelp": "Každé zastřežení nebo odstřežení musí obsahovat ID požadavku a čas vypršení. Opakované nebo opožděné zprávy se odmítnou. Použijte pro vlastní automatizace a zařízení RUBISE.",
        "compatibleHelp": "Přijímá to, co posílají běžné klávesnice alarmu MQTT: prosté ARM_AWAY nebo DISARM, případně JSON s příkazem a kódem. Použijte pro panel alarmu MQTT v Home Assistantu, klávesnice ve stylu Alarma a nástěnné tablety.",
        "compatibleRisk": "Kdokoli, kdo může publikovat do tohoto tématu, může zkoušet příkazy. Odstřežení v tomto režimu vždy vyžaduje kód a chybné kódy se započítávají do zablokování PINu. Chraňte svého brokera uživatelským jménem a heslem."
      },
      "getStarted": {
        "fix": {
          "zones": "Otevřít Zóny",
          "haMqtt": "Nastavit MQTT",
          "broker": "Otevřít nastavení MQTT"
        },
        "status": {
          "broker": "Broker odpojen",
          "haMqtt": "Integrace MQTT v Home Assistantu není nastavena"
        },
        "steps": {
          "input": "Vstup senzorů MQTT zapnut",
          "haMqtt": "Integrace MQTT v Home Assistantu",
          "sensors": "Přidaných senzorů MQTT: {{count}}",
          "sensors_one": "Přidaných senzorů MQTT: {{count}}",
          "sensors_few": "Přidaných senzorů MQTT: {{count}}",
          "broker": "Připojeno k brokeru MQTT",
          "zones": "Senzorů v zóně: {{count}} z {{total}}",
          "zones_one": "Senzorů v zóně: {{count}} z {{total}}",
          "zones_few": "Senzorů v zóně: {{count}} z {{total}}"
        },
        "title": "Začněte se senzory MQTT",
        "help": {
          "input": "Zapne most MQTT a vazby jednotlivých senzorů.",
          "sensors": "Řízené nastavení naslouchá, zatímco jednotlivé senzory aktivujete.",
          "haMqtt": "Přidejte integraci MQTT v části Nastavení → Zařízení a služby.",
          "broker": "Zkontrolujte, zda broker běží a zda se integrace MQTT může přihlásit.",
          "zones": "Senzor bez zóny se počítá v každém režimu zastřežení."
        },
        "description": "Několik kroků od stavu bez MQTT k senzorům, které chrání váš domov."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "Interní RF Bridge",
      "externalRfBridge": "Externí RF Bridge",
      "mqtt": "MQTT",
      "haEntity": "Entita HA",
      "custom": "Vlastní",
      "unknown": "Neznámé",
      "unmanaged": "Nespravované",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Odstřeženo",
        "arming": "Zastřežování",
        "arming_home": "Zastřežování doma",
        "arming_away": "Zastřežování pryč",
        "armed_home": "Zastřeženo doma",
        "armed_away": "Zastřeženo pryč",
        "armed_night": "Zastřeženo noc",
        "armed_vacation": "Zastřeženo dovolená",
        "armed_custom_bypass": "Zastřeženo s vlastním vyřazením",
        "pending": "Zpoždění vstupu",
        "triggered": "Spuštěn alarm",
        "unavailable": "Nedostupné",
        "unknown": "Neznámé",
        "lockedOut": "Zablokováno"
      },
      "actions": {
        "armHome": "Zastřežit doma",
        "armAway": "Zastřežit pryč",
        "armNight": "Zastřežit noc",
        "armVacation": "Zastřežit dovolenou",
        "armCustomBypass": "Zastřežit vlastní",
        "disarm": "Odstřežit",
        "clear": "Vymazat",
        "enter": "Zadat",
        "backspace": "Smazat znak",
        "history": "Historie",
        "guidedTest": "Spustit řízený test alarmu"
      },
      "timers": {
        "exit_delay": "Zpoždění odchodu",
        "entry_delay": "Zpoždění vstupu",
        "trigger_timeout": "Doba spuštění alarmu",
        "lockout": "Zablokování PINu"
      },
      "messages": {
        "ready": "Připraveno",
        "readyToArm": "Připraveno k zastřežení",
        "sensorsActive": "{{count}} aktivních senzorů",
        "sensorsActive_one": "{{count}} aktivní senzor",
        "sensorsActive_few": "{{count}} aktivní senzory",
        "noModesEnabled": "Nejsou zapnuty žádné režimy zastřežení. Režimy nastavte v RUBISE Home Alarm.",
        "enterPin": "Zadejte PIN",
        "pinRequired": "Vyžadován PIN",
        "wrongPin": "Špatný PIN",
        "pinLocked": "PIN zablokován",
        "commandAccepted": "Příkaz přijat",
        "commandUnavailable": "Příkaz není dostupný",
        "commandNotAllowed": "Příkaz není povolen",
        "missingCode": "Vyžadován PIN",
        "invalidPayload": "Neplatná data příkazu",
        "triggeredBy": "Spustil jej {{sensor}}",
        "recentActivity": "Nedávná aktivita",
        "activeSensors": "Aktivní senzory",
        "lastAction": "Poslední akce",
        "sourceHealth": "Stav zdrojů",
        "configError": "Pro tuto kartu nastavte entitu alarm_control_panel.",
        "eventsUnavailable": "Aktualizace v reálném čase nejsou dostupné; může být nutné průběžné dotazování.",
        "safetyGestureEnabled": "Bezpečnostní gesto zapnuto"
      },
      "editor": {
        "layout": "Rozvržení",
        "autoProfile": "Automatický profil",
        "updateMode": "Režim aktualizace",
        "pinEntryMode": "Režim zadávání PINu",
        "showRecentSensors": "Zobrazit nedávné senzory",
        "showActiveSensors": "Zobrazit aktivní senzory",
        "showZones": "Zobrazit zóny",
        "showSourceHealth": "Zobrazit stav zdrojů",
        "sosEnabled": "Bezpečnostní gesto",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Sekundy podržení",
        "activityTimeFormat": {
          "label": "Čas aktivity",
          "elapsed": "Před jak dlouhou dobou",
          "clock": "Čas na hodinách",
          "both": "Obojí"
        },
        "moreViewMode": {
          "label": "Zobrazení dalších podrobností",
          "takeover": "Obrazovka karty",
          "dialog": "Vyskakovací okno"
        },
        "iconUrl": {
          "label": "Vlastní URL ikony",
          "description": "Volitelná URL obrázku. Pokud není dostupná, použije se znak RUBISE."
        },
        "hiddenAction": {
          "title": "Skrytá akce",
          "enabled": "Povolit skrytou akci",
          "description": "Volitelné skryté gesto pro nouzové akce / SOS bez zobrazení viditelného tlačítka SOS.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Vypnuto",
            "cornerTopLeft": "Podržet levý horní roh",
            "cornerTopRight": "Podržet pravý horní roh",
            "cornerBottomLeft": "Podržet levý dolní roh",
            "cornerBottomRight": "Podržet pravý dolní roh",
            "holdDisarm": "Podržet Odstřežit",
            "holdPinButton": "Podržet tlačítko klávesnice"
          },
          "holdSeconds": "Doba podržení",
          "pinButton": "Tlačítko klávesnice",
          "confirm": "Vyžadovat potvrzení",
          "disarmWarning": "Pokud Odstřežit otevře potvrzení PINem, nastavte jako zálohu gesto s tlačítkem klávesnice."
        },
        "language": {
          "label": "Jazyk",
          "auto": "Automaticky",
          "description": "Automaticky se řídí jazykem panelu RUBISE, pokud je k dispozici, poté jazykem Home Assistantu a jako záložní se použije angličtina."
        }
      },
      "pin": {
        "code": "Kód",
        "enterCode": "Zadejte kód",
        "enterCodeForAction": "Zadejte kód pro akci: {{action}}"
      },
      "status": {
        "ready": "Připraveno",
        "readyToArm": "Připraveno k zastřežení",
        "protected": "Chráněno",
        "stateUnavailable": "Stav nedostupný",
        "alarmTriggered": "Alarm spuštěn",
        "triggeredBy": "Spustil jej {{sensor}}",
        "entryDelay": "Zpoždění vstupu · {{time}}",
        "exitDelay": "Zpoždění odchodu · {{time}}",
        "lockedOutRemaining": "Zablokováno · {{time}}",
        "activeSensors": "{{count}} aktivních senzorů",
        "activeSensors_one": "{{count}} aktivní senzor",
        "activeSensors_few": "{{count}} aktivní senzory",
        "lastSensor": "Poslední senzor: {{sensor}}",
        "lastActivity": "Poslední aktivita: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktivní senzory",
        "recentActivity": "Nedávná aktivita"
      },
      "sensors": {
        "more": "+ {{count}} dalších",
        "more_one": "+ {{count}} další",
        "more_few": "+ {{count}} další",
        "noneActive": "Žádné aktivní senzory",
        "noRecentActivity": "Žádná nedávná aktivita"
      },
      "more": {
        "showAll": "Zobrazit vše",
        "back": "Zpět",
        "close": "Zavřít",
        "recentActivityTitle": "Nedávná aktivita",
        "activeSensorsTitle": "Aktivní senzory",
        "count": "{{count}} položek",
        "count_one": "{{count}} položka",
        "count_few": "{{count}} položky"
      },
      "hiddenAction": {
        "ready": "Akce připravena",
        "confirm": "Potvrdit",
        "cancel": "Zrušit",
        "sent": "Akce odeslána",
        "failed": "Akce selhala",
        "prompt": "Potvrďte tuto akci, nebo ji zrušte."
      },
      "sensorStates": {
        "open": "Otevřeno",
        "closed": "Zavřeno",
        "detected": "Detekováno",
        "clear": "Klid",
        "active": "Aktivní",
        "inactive": "Neaktivní",
        "wet": "Mokro",
        "dry": "Sucho",
        "on": "Zapnuto",
        "off": "Vypnuto",
        "cleared": "Vráceno do klidu",
        "alarm": "Alarm",
        "triggered": "Spuštěno",
        "motion": "Pohyb",
        "no_motion": "Bez pohybu",
        "normal": "Normální",
        "idle": "Nečinný",
        "activity": "Aktivita"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Vlastní senzor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Přijato",
        "armingHome": "Zastřežování doma",
        "armingAway": "Zastřežování pryč",
        "armingNight": "Zastřežování noc",
        "armingVacation": "Zastřežování dovolená",
        "armingCustom": "Zastřežování vlastní",
        "disarmed": "Odstřeženo",
        "sending": "Odesílání…",
        "confirming": "Potvrzování…",
        "triggering": "Spouštění…",
        "codeRequired": "Vyžadován kód",
        "invalidCode": "Neplatný kód",
        "lockedOut": "Zablokováno – {{time}}",
        "commandNotAllowed": "Příkaz není povolen",
        "cannotArmOpenSensors": "Nelze zastřežit – senzory jsou otevřené",
        "alarmUnavailable": "Alarm není dostupný",
        "commandRejected": "Příkaz odmítnut",
        "sosAcknowledged": "SOS potvrzeno",
        "sosCleared": "SOS uzavřeno"
      },
      "settings": {
        "title": "Karta Přehledu",
        "description": "Nastavte kompaktní kartu alarmu zobrazenou na záložce Přehled.",
        "theme": {
          "label": "Motiv karty",
          "description": "Zvolte barevný styl karty alarmu na Přehledu.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Modrá",
            "noir": "Noir",
            "red": "Červená",
            "gold": "Zlatá",
            "green": "Zelená",
            "pink": "Růžová",
            "auto": "Automaticky"
          }
        },
        "matchThemeElements": {
          "label": "Přizpůsobit ovládací prvky karty motivu",
          "description": "Použije zvolenou barvu motivu na tlačítka akcí, akcenty klávesnice, panely aktivity, okraje a záři. Kritické stavy alarmu stále používají výstražné barvy."
        },
        "themeGlow": {
          "label": "Záře motivu",
          "description": "Přidá kartě jemnou záři a nádech barvy motivu. Pro prostou kartu vypněte.",
          "options": {
            "off": "Vypnuto",
            "soft": "Jemná",
            "full": "Plná"
          }
        },
        "showHeaderIcon": {
          "label": "Zobrazit ikonu v záhlaví",
          "description": "Zobrazí znak RUBISE nebo váš vlastní obrázek vedle názvu karty."
        },
        "activeSensorLimit": {
          "label": "Zobrazené aktivní senzory",
          "description": "Nastavením na 0 skryjete Aktivní senzory. Pro rozvržení monitoru nebo nástěnného panelu použijte vyšší hodnoty."
        },
        "recentActivityLimit": {
          "label": "Zobrazená nedávná aktivita",
          "description": "Nastavením na 0 skryjete Nedávnou aktivitu."
        },
        "keypadMode": {
          "label": "Chování klávesnice",
          "description": "Možnost Vždy zobrazovat je užitečná pro nástěnné panely.",
          "options": {
            "auto": "Zobrazit při potřebě",
            "always": "Klávesnici vždy zobrazovat",
            "hidden": "Skrýt klávesnici"
          }
        },
        "pinPromptArm": {
          "label": "Dotaz na PIN při zastřežování",
          "description": "Určuje, kdy se karta před zastřežením zeptá na PIN. Kontrola PINu na straně backendu platí i nadále."
        },
        "pinPromptDisarm": {
          "label": "Dotaz na PIN při odstřežování",
          "description": "Určuje, kdy se karta před odstřežením zeptá na PIN. Kontrola PINu na straně backendu platí i nadále."
        },
        "pinPrompt": {
          "options": {
            "system": "Použít nastavení alarmu",
            "always": "Vždy se předem zeptat",
            "onReject": "Zeptat se jen v případě potřeby"
          }
        },
        "fastFeedback": {
          "label": "Rychlá vizuální odezva",
          "description": "Aktualizuje kartu okamžitě, zatímco se čeká na potvrzení stavu alarmu z Home Assistantu."
        },
        "showSensorSource": {
          "label": "Zobrazit zdroj senzoru"
        },
        "showSensorDuration": {
          "label": "Zobrazit dobu trvání senzoru"
        },
        "layout": {
          "label": "Rozvržení karty",
          "description": "Zvolte, kolik informací karta alarmu na Přehledu zobrazuje.",
          "options": {
            "auto": "Automaticky",
            "compact": "Kompaktní",
            "standard": "Standardní",
            "monitor": "Monitor",
            "wallPanel": "Nástěnný panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Obrazovka potvrzení PINem",
          "description": "Před odesláním chráněných příkazů alarmu zobrazí soustředěnou obrazovku pro potvrzení PINem."
        },
        "pinTakeoverTimeout": {
          "label": "Časový limit potvrzení PINem",
          "description": "Jak dlouho zůstane obrazovka potvrzení otevřená, než se automaticky zruší."
        },
        "keypadButtonSize": {
          "label": "Velikost tlačítek klávesnice",
          "description": "Zvolte velikost tlačítek klávesnice na kartě alarmu na Přehledu."
        },
        "keypadDensity": {
          "label": "Rozestupy klávesnice",
          "description": "Zvolte, jak těsně jsou klávesy rozmístěny."
        },
        "unavailableGrace": {
          "label": "Odklad zobrazení nedostupnosti",
          "description": "Při opětovném připojování Home Assistantu ponechá naposledy známý stav karty viditelný po tento počet sekund. Nastavením na 0 se nedostupnost zobrazí okamžitě."
        },
        "sos": {
          "title": "Zobrazení SOS / nátlaku",
          "description": "Určete, jak Chytrá karta alarmu zobrazuje aktivní nouzové incidenty. Tichý nátlak zůstává skrytý, pokud jej výslovně nezapnete.",
          "showSosIncidents": {
            "label": "Zobrazovat incidenty SOS",
            "description": "Zobrazí na kartě viditelné incidenty SOS nebo hlasité paniky."
          },
          "showDuressIncidents": {
            "label": "Zobrazovat incidenty nátlaku",
            "description": "Zobrazí na této kartě incidenty tichého nátlaku. U sdílených nebo veřejných dashboardů nechte vypnuto."
          },
          "showButton": {
            "label": "Zobrazit viditelné tlačítko SOS",
            "description": "Přidá tlačítko SOS, které je třeba pro potvrzení podržet. Ve výchozím stavu je vypnuto, aby nedošlo k náhodné panice."
          },
          "holdSeconds": {
            "label": "Doba podržení tlačítka SOS",
            "description": "Jak dlouho je nutné viditelné tlačítko SOS podržet, než se zobrazí potvrzení."
          },
          "showAcknowledge": {
            "label": "Zobrazit akci potvrzení",
            "description": "Povolí kartě potvrzovat aktivní incidenty, pokud to backend dovolí."
          },
          "showClear": {
            "label": "Zobrazit akci uzavření",
            "description": "Povolí kartě uzavírat aktivní incidenty, pokud to backend dovolí."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Obrazovka potvrzení PINem",
        "pinTakeoverTimeout": "Časový limit potvrzení PINem",
        "keypadButtonSize": "Velikost tlačítek klávesnice",
        "keypadDensity": "Rozestupy klávesnice",
        "advancedKeypad": "Možnosti klávesnice",
        "keypadMode": "Chování klávesnice",
        "activeSensorLimit": "Zobrazené aktivní senzory",
        "recentActivityLimit": "Zobrazená nedávná aktivita"
      },
      "keypad": {
        "size": {
          "auto": "Automaticky",
          "small": "Malá",
          "medium": "Střední",
          "large": "Velká",
          "xl": "Extra velká",
          "custom": "Vlastní"
        },
        "density": {
          "compact": "Kompaktní",
          "balanced": "Vyvážené",
          "comfortable": "Pohodlné"
        }
      },
      "takeover": {
        "title": "Potvrzení příkazu",
        "prompt": "Pro potvrzení akce {{action}} zadejte platný PIN.",
        "cancel": "Zrušit",
        "ok": "OK",
        "timeout": "Zrušení za {{seconds}} s",
        "accepted": "Příkaz přijat",
        "cancelled": "Zadání PINu zrušeno",
        "expired": "Čas na zadání PINu vypršel",
        "invalidPin": "Neplatný PIN",
        "lockedOut": "Zablokováno",
        "commandRejected": "Příkaz odmítnut"
      },
      "layouts": {
        "monitorLabel": "Monitor senzorů",
        "recentCount": "{{count}} nedávných",
        "recentCount_one": "{{count}} nedávný",
        "recentCount_few": "{{count}} nedávné"
      },
      "pin": {
        "sosControlGeneric": "Akce je dostupná – zadejte ovládací PIN",
        "sosControlAcknowledge": "SOS je aktivní – pro potvrzení zadejte PIN pro správu SOS",
        "sosControlClear": "SOS je aktivní – pro uzavření zadejte PIN pro správu SOS",
        "sosControlAcknowledgeThenClear": "SOS je aktivní – pro potvrzení zadejte PIN pro správu SOS. Dalším zadáním incident uzavřete."
      },
      "unavailable": {
        "stateUnavailable": "Stav nedostupný",
        "reconnecting": "Opětovné připojování…",
        "lastKnown": "Naposledy známé",
        "reconnectingLastKnown": "Opětovné připojování… zobrazuje se naposledy známý stav.",
        "commandNotSent": "Příkaz se nepodařilo odeslat. Home Assistant se znovu připojuje."
      },
      "sos": {
        "title": "Aktivní incident SOS",
        "duressTitle": "Aktivní nouzový incident",
        "active": "Aktivní",
        "acknowledged": "Potvrzeno",
        "activeFor": "aktivní {{time}}",
        "source": "Zdroj: {{source}}",
        "acknowledge": "Potvrdit",
        "acknowledgeWithPin": "Potvrdit PINem",
        "clear": "Uzavřít",
        "clearWithPin": "Uzavřít PINem",
        "acknowledgeCommand": "Potvrdit incident SOS",
        "clearCommand": "Uzavřít incident SOS",
        "noActiveIncident": "Žádný aktivní incident SOS",
        "button": "SOS",
        "buttonAria": "Podržením spustíte nouzový stav SOS",
        "buttonHold": "Podržte {{seconds}} s",
        "behaviors": {
          "silent_duress": "Tichý nátlak",
          "silent_disarm": "Tichý nátlak",
          "loud_panic": "Hlasitá panika",
          "incident_only": "Pouze incident",
          "trigger_alarm": "Spustit alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Stále otevřeno",
        "consequenceBypass": "Pokud budou při zastřežení alarmu stále otevřené, budou vyřazeny, dokud se nezavřou.",
        "consequenceViolation": "Pokud budou při zastřežení alarmu stále otevřené, spustí alarm.",
        "armAnyway": "Přesto zastřežit",
        "cancel": "Zrušit",
        "cancelled": "Zastřežování zrušeno.",
        "armingWithOpen": "Zastřežování. Stále otevřeno: {{sensors}}",
        "bypassed": "Vyřazeno do zavření: {{sensors}}",
        "verificationFailed": "Nepodařilo se ověřit dveře a okna.",
        "unavailableSensor": "{{name}} (nedostupné)"
      }
    },
    "alarmCard": {
      "title": "Karta alarmu",
      "description": "Zaregistrujte zdroj karty RUBISE, zkopírujte šablony dashboardu a spravujte záložní výchozí hodnoty pro minimálně nastavené karty.",
      "sections": {
        "appearance": {
          "title": "Vzhled záložní karty",
          "description": "Určete, jak se vlastní karta alarmu RUBISE zobrazuje na dashboardech."
        },
        "content": {
          "title": "Záložní obsah dashboardu",
          "description": "Zvolte, kolik informací o senzorech se na kartě zobrazí."
        },
        "keypad": {
          "title": "Záložní klávesnice a PIN",
          "description": "Nastavte, jak karta žádá o zadání PINu a jak jej zobrazuje."
        },
        "setup": {
          "title": "Nastavení chytré karty",
          "description": "Zaregistrujte zdroj vlastní karty a projděte si pokyny k ručnímu nastavení."
        },
        "manual": {
          "title": "Ruční nastavení",
          "description": "Pokud kartu chcete nastavit sami, zkopírujte URL zdroje nebo YAML karty."
        }
      },
      "setupGuidance": {
        "title": "Pokyny k nastavení",
        "description": "Zaregistrujte zdroj, restartujte nebo znovu načtěte Home Assistant a poté přidejte a nastavte každou kartu RUBISE v editoru karet dashboardu.",
        "perCard": "Každá karta na dashboardu může mít vlastní rozvržení, velikost, motiv, chování klávesnice a zobrazení senzorů.",
        "globalFallback": "Globální nastavení jsou pouze záložní výchozí hodnoty. Nastavení jednotlivých karet má přednost."
      },
      "templates": {
        "title": "Šablony karet",
        "description": "Zkopírujte výchozí konfiguraci YAML pro různé typy dashboardů.",
        "standard": "Standardní karta dashboardu",
        "mobile": "Kompaktní mobilní karta",
        "wall": "Karta pro tablet / nástěnný panel",
        "monitor": "Karta monitoru senzorů",
        "compatibility": "Karta pro kompatibilitu",
        "copy": "Kopírovat YAML",
        "copied": "Zkopírováno"
      },
      "everyday": {
        "description": "Výchozí hodnoty pro každou kartu RUBISE. Karta je může přepsat ve svém editoru na dashboardu."
      },
      "globalFallback": {
        "title": "Globální záložní výchozí hodnoty",
        "description": "Použijí se jen tehdy, když jednotlivá karta RUBISE nemá vlastní nastavení. Pro rozvržení podle zařízení nastavte každou kartu v editoru dashboardu.",
        "advanced": "Pokročilé záložní výchozí hodnoty"
      },
      "smartSetup": {
        "title": "Chytrá karta RUBISE Home Alarm",
        "description": "Zaregistrujte zdroj vlastní karty RUBISE a poté restartujte nebo znovu načtěte Home Assistant, než kartu přidáte na dashboard.",
        "resource": {
          "title": "Zdroj karty",
          "register": "Zaregistrovat zdroj chytré karty",
          "check": "Zkontrolovat zdroj",
          "installed": "Nainstalováno",
          "missing": "Chybí",
          "reloadRequired": "Zaregistrováno",
          "manualRequired": "Nutné ruční nastavení",
          "unknown": "Neznámé",
          "registered": "Zaregistrováno",
          "refreshNotice": "Zdroj byl zaregistrován. Než kartu RUBISE přidáte v editoru dashboardu, restartujte nebo znovu načtěte Home Assistant.",
          "reloadNotice": "Než kartu RUBISE přidáte v editoru dashboardu, restartujte nebo znovu načtěte Home Assistant.",
          "refreshHelp": "Pokud se karta ve výběru karet nezobrazí, restartujte nebo znovu načtěte Home Assistant a znovu otevřete editor dashboardu.",
          "refreshButton": "Znovu načíst Home Assistant",
          "refreshConfirm": "Znovu načíst Home Assistant hned? Neuložené úpravy dashboardu mohou být ztraceny."
        },
        "suggestions": {
          "title": "Návrhy nastavení",
          "expert": {
            "title": "Expert",
            "description": "Zaregistrujte zdroj karty a poté kartu přidejte ručně na libovolný dashboard."
          },
          "recommended": {
            "title": "Doporučeno",
            "description": "Použijte chytrou kartu RUBISE jako hlavní kartu alarmu. Po registraci zdroje ji přidejte ručně na Přehled. Pokud chcete mít viditelnou jen jednu kartu, můžete výchozí kartu alarmu Home Assistantu sami odebrat nebo skrýt."
          },
          "compatibility": {
            "title": "Kompatibilita",
            "description": "Použijte obě karty. Ponechte viditelnou výchozí kartu alarmu Home Assistantu a vedle ní přidejte chytrou kartu RUBISE."
          }
        },
        "manual": {
          "title": "Ruční nastavení karty",
          "subtitle": "URL zdroje a ukázkové YAML pro pokročilé / ruční nastavení.",
          "resourceUrl": "URL zdroje",
          "resourceType": "Typ zdroje",
          "module": "Modul JavaScriptu",
          "cardYaml": "YAML karty",
          "copyResource": "Kopírovat URL zdroje",
          "copyYaml": "Kopírovat YAML karty",
          "copied": "Zkopírováno"
        }
      },
      "header": {
        "title": "Karta alarmu",
        "description": "Zaregistrujte zdroj karty RUBISE, restartujte nebo znovu načtěte Home Assistant a poté přidejte a nastavte každou kartu RUBISE v editoru karet dashboardu.",
        "guidance": "Každá karta na dashboardu může mít vlastní rozvržení, velikost, motiv, chování klávesnice a zobrazení senzorů. Nastavení jednotlivých karet má přednost."
      }
    },
    "severity": {
      "info": "Informace",
      "warning": "Varování",
      "critical": "Kritická",
      "emergency": "Nouzová"
    },
    "sos": {
      "title": "SOS / nátlak",
      "description": "Nastavte tichý nátlak, akce při panice, zdroje jen pro nouzové situace, oznámení o incidentech a externí události automatizace SOS.",
      "status": {
        "disabled": "Vypnuto",
        "ready": "Připraveno",
        "active": "Aktivní incident",
        "acknowledged": "Potvrzeno"
      },
      "profiles": {
        "duress": "Nátlak",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Tichý nátlak",
        "loudPanic": "Hlasitá panika",
        "incidentOnly": "Pouze incident",
        "triggerAlarm": "Spustit alarm",
        "silentDuressDescription": "Udržuje běžná rozhraní alarmu klidná, zatímco vytvoří skrytý nouzový incident a upozorní důvěryhodné cíle.",
        "loudPanicDescription": "Vytvoří viditelný nouzový incident a odešle nouzová oznámení. Lze jej spojit se sirénami nebo nouzovými akcemi.",
        "incidentOnlyDescription": "Vytvoří incident SOS / nátlaku a odešle o něm oznámení, aniž by se změnil stav alarmu.",
        "triggerAlarmDescription": "Vytvoří incident SOS / nátlaku a spustí alarm běžným zpracováním alarmu.",
        "silent_duress": {
          "label": "Tichý nátlak",
          "description": "Udržuje běžná rozhraní alarmu klidná, zatímco vytvoří skrytý nouzový incident a upozorní důvěryhodné cíle."
        },
        "loud_panic": {
          "label": "Hlasitá panika",
          "description": "Vytvoří viditelný nouzový incident a odešle nouzová oznámení. Lze jej spojit se sirénami nebo nouzovými akcemi."
        },
        "incident_only": {
          "label": "Pouze incident",
          "description": "Vytvoří incident SOS / nátlaku a odešle o něm oznámení, aniž by se změnil stav alarmu."
        },
        "trigger_alarm": {
          "label": "Spustit alarm",
          "description": "Vytvoří incident SOS / nátlaku a spustí alarm běžným zpracováním alarmu."
        }
      },
      "behavior": {
        "title": "Chování",
        "guideTitle": "Přehled chování"
      },
      "fields": {
        "clearAtPanelHelp": "PIN nátlaku nebo SOS zahájí incident a běžný PIN zadaný na fyzickém panelu jej ukončí, bez ohledu na toto nastavení.",
        "enabled": "Zapnout SOS / nátlak",
        "enabledHelp": "Umožňuje nouzovým PINům, nastaveným zdrojům, gestům na kartě a hardwarovým panelům vytvářet incidenty SOS / nátlaku.",
        "defaultDuressBehavior": "Výchozí chování nátlaku",
        "defaultDuressBehaviorHelp": "Tichý nátlak udržuje běžná rozhraní alarmu klidná a zároveň upozorňuje důvěryhodné cíle.",
        "defaultSosBehavior": "Výchozí chování SOS",
        "defaultSosBehaviorHelp": "Hlasitá panika je určena pro výslovné nouzové signály a lze ji nastavit tak, aby spustila alarm.",
        "blockAudibleDuringDuress": "Udržet automatizace tiché při nátlaku",
        "blockAudibleDuringDuressHelp": "Dokud je aktivní incident nátlaku, automatizace přeskakují kroky, které vydávají zvuk, například sirény, reproduktory a mluvené zprávy. Světla, webhooky a oznámení se stále provádějí. Pokud to vypnete, automatizace by mohla spustit sirénu a prozradit, že někdo požádal o pomoc.",
        "unknownSoundTitle": "RUBISE nedokáže určit, zda tyto kroky vydávají zvuk",
        "unknownSoundBody": "Tyto kroky automatizace se při nátlaku nadále provádějí. Pokud některý ovládá sirénu nebo reproduktor, mohl by prozradit, že někdo požádal o pomoc. Zkontrolujte každý z nich a odeberte všechny kroky, které vydávají zvuk.",
        "unknownSoundMore": "A dalších: {{count}}.",
        "unknownSoundMore_one": "A další: {{count}}.",
        "unknownSoundMore_few": "A další: {{count}}.",
        "includeDuressDetailsInEvents": "Zahrnout podrobnosti o nátlaku do událostí",
        "includeDuressDetailsInEventsHelp": "Ve výchozím stavu vypnuto, takže události Home Assistantu, MQTT a uzly ESPHome zobrazují incident nátlaku jako běžné tiché SOS. Zapněte jen pro soukromé sledování: cokoli, co odebírá události Home Assistantu nebo MQTT, by pak mohlo vidět, že byl použit nátlak. Reakce „SOS ukončeno“ se u incidentu nátlaku nikdy nespustí, ani když je to zapnuto."
      },
      "incident": {
        "title": "Stav aktuálního incidentu",
        "none": "Žádný aktivní incident SOS.",
        "activeTitle": "Aktivní nouzový incident",
        "acknowledgedTitle": "Nouzový incident potvrzen",
        "started": "Zahájeno {{time}}",
        "source": "Zdroj: {{source}}",
        "clearHelp": "Uzavřením se zastaví opakovaná oznámení a zaznamená se, kdo nouzovou situaci vyřešil.",
        "acknowledgedBy": "Potvrdil {{actor}} v {{time}}",
        "acknowledgeHelp": "Potvrzení zaznamená, že správce incident viděl. Incident zůstává aktivní, dokud není uzavřen.",
        "acknowledgeDialogHelp": "Pro potvrzení tohoto incidentu zadejte PIN správce nebo zapnutý PIN pro správu incidentů SOS.",
        "acknowledgeAdminPinHelp": "Zadejte PIN správce nebo platný PIN pro správu incidentů SOS, který smí incidenty potvrzovat.",
        "clearAdminPinHelp": "Zadejte PIN správce nebo platný PIN pro správu incidentů SOS, který smí incidenty uzavírat."
      },
      "pins": {
        "title": "Nastavení PINů",
        "duressTitle": "PIN nátlaku",
        "duressDescription": "Použijte, když je někdo nucen odstřežit alarm. Systém může vypadat, že se běžně odstřežil, zatímco se tiše upozorní důvěryhodné kontakty a zaznamená se incident nátlaku.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Použijte pro výslovnou paniku nebo nouzovou aktivaci. Podle zvoleného chování může vytvořit hlasitou paniku, spustit alarm nebo vytvořit nouzi jen jako incident.",
        "defaultWarning": "Výchozí nouzové PINy se snadno uhodnou. Než se spolehnete na režim SOS / nátlak, změňte PIN nátlaku, PIN SOS a PIN pro správu incidentů SOS, nebo pro testování zaškrtněte „Rozumím“ a povolte výchozí PINy.",
        "newDuressPin": "Nový PIN nátlaku",
        "newSosPin": "Nový PIN SOS",
        "duressDefaultPin": "Výchozí PIN nátlaku: {{pin}}",
        "sosDefaultPin": "Výchozí PIN SOS: {{pin}}",
        "defaultPinHelp": "Než se spolehnete na nouzový režim, tento PIN změňte. Výchozí nouzové PINy je třeba před zapnutím změnit nebo výslovně potvrdit.",
        "confirmDefaultPin": "Rozumím a povoluji výchozí nouzové PINy",
        "incidentControlSection": "Správa incidentů",
        "incidentControlTitle": "PIN pro správu incidentů SOS",
        "incidentControlDescription": "Volitelný PIN používaný k potvrzení nebo uzavření aktivního incidentu SOS / nátlaku z běžné klávesnice alarmu. Tento PIN SOS nespouští. Funguje jen tehdy, když je aktivní incident SOS / nátlaku.",
        "incidentControlDefaultPin": "Výchozí PIN pro správu incidentů SOS: {{pin}}",
        "incidentControlMode": "Když je tento PIN zadán",
        "incidentControlModeHelp": "Zvolte, co tento PIN udělá, když je aktivní incident SOS / nátlaku.",
        "incidentControlModeHelpAcknowledgeThenClear": "První platné zadání potvrdí aktivní incident a pozastaví připomínky. Druhé platné zadání jej uzavře.",
        "incidentControlModes": {
          "disabled": "Nedělat nic / vypnuto",
          "acknowledge": "Potvrdit incident",
          "clear": "Uzavřít incident",
          "acknowledgeThenClear": "Nejprve potvrdit, uzavřít při druhém zadání"
        },
        "newIncidentControlPin": "Nový PIN pro správu incidentů SOS",
        "adminPinDialogHelp": "K autorizaci této změny nouzového PINu zadejte stávající PIN správce.",
        "defaultPinChanged": "Výchozí PIN byl změněn.",
        "offWarning": "Funkce SOS / nátlak je vypnutá, takže tyto PINy zatím nic nedělají."
      },
      "notifications": {
        "title": "Oznámení a eskalace",
        "severity": "Závažnost",
        "severityHelp": "Určuje, jak stávající systém oznámení odesílá oznámení SOS / nátlaku, včetně pravidel zvuku, vibrací a vynucení hlasitosti pro jednotlivá zařízení.",
        "repeatUntil": "Opakovat oznámení",
        "repeatUntilHelp": "Určuje, kdy se nouzové připomínky zastaví.",
        "repeatInterval": "Interval opakování (sekundy)",
        "repeatIntervalHelp": "Minimum je 30 sekund. Výchozí hodnota je 300 sekund.",
        "groupsHelp": "Skupiny oznámení, které dostávají incidenty SOS / nátlaku.",
        "devicesHelp": "Přímá zařízení pro oznámení, která dostávají incidenty SOS / nátlaku.",
        "volumeOverrideTitle": "Vynucení hlasitosti",
        "volumeOverrideHint": "Vynucení hlasitosti se nastavuje pro každé zařízení v Oznámení > Zařízení.",
        "openDevices": "Otevřít zařízení pro oznámení",
        "peopleLabel": "Osoby k upozornění",
        "peopleHelp": "Každá osoba je upozorněna na všech telefonech, které jí jsou přiřazeny. Telefon s oběma aplikacemi je upozorněn jen jednou, prostřednictvím aplikace RUBISE.",
        "personNoPhone": "Není přiřazen žádný telefon. Přiřaďte jej v sekci Uživatelé.",
        "noPeople": "Zatím nejsou povoleni žádní uživatelé. Přidejte osoby v sekci Uživatelé.",
        "moreTargets": "Další cíle",
        "moreTargetsCount": "Další cíle (vybráno: {{count}})",
        "moreTargetsCount_one": "Další cíle (vybráno: {{count}})",
        "moreTargetsCount_few": "Další cíle (vybráno: {{count}})",
        "moreTargetsHelp": "Skupiny oznámení a jednotlivé telefony pro instalace, které nejsou založeny na osobách.",
        "volumeOverrideCompanionHint": "Platí jen pro telefony s aplikací Companion a nastavuje se u každého zařízení v Oznámení > Zařízení. Telefony s aplikací RUBISE používají zvuk poplachu nastavený v aplikaci."
      },
      "repeat": {
        "never": "Neopakovat",
        "acknowledged": "Do potvrzení",
        "cleared": "Do uzavření"
      },
      "sources": {
        "title": "Nouzové zdroje",
        "description": "Vyhrazené senzory a hardwarové vstupy mohou vytvářet incidenty SOS / nátlaku, aniž by se staly běžnými ovládacími prvky alarmu.",
        "addTitle": "Přidat nouzový zdroj",
        "editTitle": "Upravit nouzový zdroj",
        "profile": "Profil",
        "behavior": "Chování",
        "participation": "Zapojení do alarmu",
        "emergencyOnly": "Zdroj jen pro nouzové situace",
        "alsoAlarmSensor": "Také senzor alarmu",
        "emergencyOnlyHelp": "Zdroje jen pro nouzové situace se přesouvají do skryté zóny SOS, která nespouští alarm. Možnost Také senzor alarmu použijte jen tehdy, pokud se má tentýž vstup zapojovat do běžných režimů alarmu."
      },
      "actions": {
        "acknowledge": "Potvrdit",
        "clearIncident": "Uzavřít incident",
        "setDuressPin": "Nastavit PIN nátlaku",
        "setSosPin": "Nastavit PIN SOS",
        "addSource": "Přidat zdroj",
        "testDuress": "Otestovat incident nátlaku",
        "testSos": "Otestovat incident SOS",
        "setIncidentControlPin": "Nastavit PIN pro správu SOS"
      },
      "recent": {
        "title": "Nedávné incidenty",
        "empty": "Žádné nedávné incidenty k zobrazení.",
        "description": "Nedávná aktivita SOS / nátlaku zobrazená pro rychlou kontrolu. Auditní záznamy se uchovávají, i když se tento seznam vymaže.",
        "displayWindow": "Doba zobrazení nedávných incidentů",
        "displayWindowHelp": "Určuje, jak dlouho zůstávají uzavřené incidenty v tomto seznamu viditelné. Auditní záznamy nemaže.",
        "displayWindow7": "7 dní",
        "displayWindow14": "14 dní",
        "displayWindow30": "30 dní",
        "displayWindowAll": "Vše",
        "clear": "Vymazat nedávné incidenty",
        "clearConfirmTitle": "Vymazat nedávné incidenty?",
        "clearConfirmBody": "Tím se pouze skryjí uzavřené incidenty v seznamu nedávných SOS / nátlaku. Auditní záznamy a historie alarmu se zachovají.",
        "emptyAfterClear": "Uzavřené incidenty jsou stále uchovány v auditní historii."
      },
      "audit": {
        "sos_triggered": "Incident vytvořen",
        "sos_cleared": "Incident uzavřen",
        "sos_acknowledged": "Incident potvrzen",
        "sos_pin_changed": "PIN SOS změněn",
        "duress_pin_changed": "PIN nátlaku změněn",
        "sos_clear_policy_changed": "Pravidla uzavírání změněna",
        "ack_clear_pin_changed": "PIN pro správu incidentů SOS změněn",
        "sos_acknowledged_by_incident_control_pin": "Incident potvrzen PINem pro správu incidentů SOS",
        "sos_cleared_by_incident_control_pin": "Incident uzavřen PINem pro správu incidentů SOS",
        "sos_incident_control_pin_rejected": "PIN pro správu incidentů SOS odmítnut",
        "sos_notification_action_rejected": "Akce oznámení SOS odmítnuta",
        "sos_audible_action_blocked": "Krok automatizace při nátlaku ponechán tichý"
      },
      "errors": {
        "pinMin6": "Nouzový PIN musí mít alespoň 6 číslic",
        "pickSource": "Nejprve vyberte spravovaný nouzový zdroj",
        "confirmDefaultDuressPin": "Před zapnutím PINu nátlaku změňte PIN nátlaku nebo zaškrtněte „Rozumím“.",
        "confirmDefaultSosPin": "Před zapnutím PINu SOS změňte PIN SOS nebo zaškrtněte „Rozumím“.",
        "confirmDefaultIncidentControlPin": "Před zapnutím PINu pro správu incidentů SOS jej změňte nebo zaškrtněte „Rozumím“."
      },
      "haEvents": {
        "title": "Události Home Assistantu",
        "description": "Incidenty SOS / nátlaku také vysílají události Home Assistantu, aby pokročilí uživatelé mohli vytvářet automatizace mimo RUBISE Home Alarm.",
        "expand": "Zobrazit názvy událostí"
      },
      "incidents": {
        "duressCreated": "Incident nátlaku vytvořen",
        "sosCreated": "Incident SOS vytvořen",
        "cleared": "Incident SOS uzavřen",
        "acknowledged": "Incident SOS potvrzen",
        "event": "Událost SOS / nátlaku",
        "testIncident": "Testovací incident",
        "sourceLine": "Zdroj: {{source}}",
        "actorLine": "Zdroj: {{source}} · Provedl: {{actor}}",
        "statusCreated": "Aktivní",
        "statusAcknowledged": "Potvrzeno",
        "statusCleared": "Uzavřeno",
        "acknowledgeAdminPinHelp": "Zadejte PIN správce nebo platný PIN pro správu incidentů SOS, který smí incidenty potvrzovat.",
        "clearAdminPinHelp": "Zadejte PIN správce nebo platný PIN pro správu incidentů SOS, který smí incidenty uzavírat.",
        "statusHeldBack": "Bez ohlášení"
      },
      "readiness": {
        "title": "Připravenost pro nouzi",
        "description": "Tento kontrolní seznam použijte, než se v reálné nouzi spolehnete na SOS / nátlak. Je to jen průvodce; backend stále vynucuje všechna bezpečnostní pravidla.",
        "readyBadge": "Připraveno",
        "summaryReady": "Základní nastavení SOS / nátlaku vypadá připravené.",
        "summaryWarnings": "Položek, které je vhodné před spolehnutím se na funkci zkontrolovat: {{count}}.",
        "summaryWarnings_one": "Položka, kterou je vhodné před spolehnutím se na funkci zkontrolovat: {{count}}.",
        "summaryWarnings_few": "Položky, které je vhodné před spolehnutím se na funkci zkontrolovat: {{count}}.",
        "privacyTitle": "Soukromí tichého nátlaku",
        "privacyDesc": "Tichý nátlak udržuje běžná rozhraní alarmu klidná. Rozhraní pro správu a nastavení může incidenty kvůli bezpečnosti a auditu stále zobrazovat.",
        "systemEnabledTitle": "SOS / nátlak zapnuto",
        "systemEnabledDesc": "Nouzové PINy, zdroje, gesta a záměry panelů mohou vytvářet incidenty.",
        "systemDisabledTitle": "SOS / nátlak vypnuto",
        "systemDisabledDesc": "Nouzové signály nevytvářejí incidenty SOS / nátlaku, dokud se funkce nezapne.",
        "duressReadyTitle": "PIN nátlaku připraven",
        "duressReadyDesc": "PIN nátlaku je zapnutý a nepoužívá výchozí nouzový PIN.",
        "duressDefaultTitle": "PIN nátlaku je stále výchozí",
        "duressDefaultDesc": "Před reálným použitím PIN nátlaku změňte nebo výslovně potvrďte výchozí hodnotu.",
        "duressDisabledTitle": "PIN nátlaku vypnut",
        "duressDisabledDesc": "Nátlak vynuceného odstřežení PINem je vypnutý. Ostatní nouzové zdroje lze stále použít, pokud jsou zapnuté.",
        "sosReadyTitle": "PIN SOS připraven",
        "sosReadyDesc": "PIN SOS je zapnutý a nepoužívá výchozí nouzový PIN.",
        "sosDefaultTitle": "PIN SOS je stále výchozí",
        "sosDefaultDesc": "Před reálným použitím PIN SOS změňte nebo výslovně potvrďte výchozí hodnotu.",
        "sosDisabledTitle": "PIN SOS vypnut",
        "sosDisabledDesc": "Výslovná nouzová aktivace PINem SOS je vypnutá. Ostatní nouzové zdroje lze stále použít, pokud jsou zapnuté.",
        "notificationsReadyTitle": "Oznámení jsou dostupná",
        "notificationsReadyDesc": "SOS / nátlak může používat stávající systém oznámení a pravidla odesílání pro zařízení.",
        "notificationsDisabledTitle": "Oznámení jsou vypnuta",
        "notificationsDisabledDesc": "Nouzové incidenty se mohou stále zaznamenávat, ale oznámení nemusí nikoho dojít.",
        "targetsReadyTitle": "Cíle oznámení vybrány",
        "targetsReadyDesc": "Nastavené skupiny nebo zařízení budou dostávat oznámení SOS / nátlaku.",
        "targetsMissingTitle": "Nejsou vybrány žádné cíle SOS / nátlaku",
        "targetsMissingDesc": "Vyberte alespoň jednu skupinu oznámení nebo zařízení, aby byly důvěryhodné kontakty upozorněny.",
        "testReadyTitle": "Nedávno odeslán test",
        "testReadyDesc": "V auditním protokolu existuje test SOS / nátlaku z panelu nastavení.",
        "testMissingTitle": "Nebyl nalezen žádný nedávný test",
        "testMissingDesc": "Po nastavení cílů a chování odesílání zařízením odešlete testovací incident.",
        "repeatReadyTitle": "Opakované připomínky zapnuty",
        "repeatReadyDesc": "Aktivní incidenty se budou opakovat do nastavené podmínky zastavení.",
        "repeatOffTitle": "Opakované připomínky vypnuty",
        "repeatOffDesc": "Nouzová oznámení se odešlou jednou, pokud nenastane jiná akce incidentu.",
        "clearProtectedTitle": "Uzavření vyžaduje PIN správce",
        "clearProtectedDesc": "Uzavření aktivního incidentu vyžaduje potvrzení správcem.",
        "clearUnprotectedTitle": "Uzavření nevyžaduje PIN správce",
        "clearUnprotectedDesc": "Incidenty lze z tohoto panelu uzavřít bez zadání PINu správce.",
        "sourcesReadyTitle": "Nouzové zdroje nastaveny",
        "sourcesReadyDesc": "Incidenty může vytvářet alespoň jeden vyhrazený senzor nebo hardwarový zdroj.",
        "sourcesMissingTitle": "Nejsou nastaveny žádné nouzové zdroje",
        "sourcesMissingDesc": "To je v pořádku, pokud používáte jen nouzové PINy nebo gesta na kartě.",
        "warningBadgeOne": "1 položka",
        "warningBadgeMany": "{{count}} položek",
        "warningBadgeMany_one": "{{count}} položka",
        "warningBadgeMany_few": "{{count}} položky",
        "summaryWarningOne": "1 položku je vhodné před spolehnutím se na funkci zkontrolovat."
      },
      "testing": {
        "title": "Testování a náhled odesílání",
        "summary": "Zobrazte náhled, koho se oznámení týká, a odešlete záměrné testovací incidenty.",
        "description": "Použijte před tím, než se spolehnete na SOS / nátlak. Testy vytvářejí auditní záznamy, ale jsou označeny jako testy z panelu nastavení.",
        "severity": "Závažnost",
        "targets": "Oznámí",
        "repeat": "Pravidla opakování",
        "lastTest": "Poslední test",
        "noLastTest": "Zatím nebyl odeslán žádný testovací incident",
        "lastTestBadge": "Otestováno",
        "noTestBadge": "Netestováno",
        "noTargets": "Nejsou vybrány žádné cíle",
        "moreTargets": "+ {{count}} dalších",
        "moreTargets_one": "+ {{count}} další",
        "moreTargets_few": "+ {{count}} další",
        "deliveryTitle": "Chování odesílání zařízením",
        "deliveryDesc": "SOS / nátlak používá stávající systém oznámení, včetně nastavení zvuku, vibrací, jazyka a vynucení hlasitosti pro jednotlivá zařízení.",
        "confirm": "Tím se odešlou skutečná oznámení všem, kdo dostávají incidenty SOS / nátlaku, a vytvoří se testovací incident. Až skončíte, uzavřete jej.",
        "send": "Odeslat test"
      },
      "escalation": {
        "summary": "Eskalace SOS / nátlaku se nastavuje v Oznámeních. Spustí se, jen pokud incident po zpoždění eskalace zůstane aktivní.",
        "openSettings": "Otevřít nastavení eskalace"
      },
      "acknowledgement": {
        "title": "Chování potvrzení",
        "description": "Potvrzení znamená, že incident byl viděn. Samo o sobě nouzovou situaci neuzavře.",
        "stopReminders": "Potvrzení zastaví opakované připomínky",
        "stopRemindersHelp": "Ve výchozím stavu zapnuto. Incident zůstává aktivní, ale po potvrzení se připomínky přestanou odesílat.",
        "stopEscalation": "Potvrzení zastaví eskalaci",
        "stopEscalationHelp": "Ve výchozím stavu vypnuto. Nechte eskalaci aktivní, pokud váš postup nepovažuje potvrzení za dostatečné k zastavení eskalace.",
        "sendConfirmation": "Odeslat potvrzení o potvrzení",
        "sendConfirmationHelp": "Když jsou zapnuta interaktivní potvrzení, odešle zařízení, které incident potvrdilo, zpětné potvrzení výsledku.",
        "requirePin": "Vyžadovat PIN k potvrzení",
        "requirePinHelp": "Když je zapnuto, potvrzení z tohoto panelu vyžaduje PIN správce nebo zapnutý PIN pro správu incidentů SOS."
      },
      "recipients": {
        "title": "Kdo bude informován",
        "noOneElse": "Nikdo další by nebyl informován. Přidejte další telefon nebo osobu.",
        "noOneElseHelp": "Přesto můžete uložit. Domácnost s jednou osobou se může spolehnout na sirény nebo automatizace.",
        "affected": "Týká se: {{ways}}",
        "checking": "Zjišťuje se, kdo by byl informován…",
        "unavailable": "Nepodařilo se zjistit, kdo by byl informován.",
        "unavailableHelp": "To nepotvrzuje, že by někdo byl informován.",
        "nobodyElse": "Nikdo další",
        "viaEscalation": "{{name}} (později, pokud není uzavřeno)",
        "noWays": "Zatím není zapnut žádný způsob spuštění SOS.",
        "phoneWay": "Tlačítko SOS na zařízení {{name}}",
        "pill": "Zkontrolovat, kdo je informován",
        "personNoPhone": "Uživatel {{name}} nemá telefon, který by mohl přijímat poplachová oznámení.",
        "personDisabled": "Uživatel {{name}} je zakázán nebo již neexistuje."
      },
      "guide": {
        "howItEnds": "Incident ukončíte zadáním běžného PINu na nástěnném panelu nebo klávesnici, i když alarm již zobrazuje Odstřeženo.",
        "open": "Průvodce nastavením",
        "stepOf": "Krok {{step}} z {{total}}: {{title}}",
        "stepStart": "Jak se spouští",
        "stepAction": "Co dělá",
        "stepWho": "Kdo je informován",
        "stepTest": "Bezpečný test",
        "testHelp": "Odešle testovací oznámení na tyto telefony. Žádná siréna, žádný alarm a žádný incident.",
        "testSend": "Odeslat test",
        "checkReceipts": "Zkontrolovat potvrzení doručení",
        "sent": "Odesláno",
        "received": "Doručeno",
        "unknown": "Nepotvrzeno",
        "failed": "Nedoručeno",
        "cooldown": "Několik sekund počkejte a zkuste to znovu.",
        "testFailed": "Test se nepodařilo odeslat."
      }
    },
    "setupWizard": {
      "title": "Průvodce nastavením alarmu",
      "description": "Nastavte uživatele, zóny, režimy, cíle oznámení, telefony s RUBISE App, SOS, Zařízení / kamery a mapu senzorů – s plnými záložkami na jedno kliknutí.",
      "loading": "Načítání stavu nastavení…",
      "exit": "Zavřít",
      "back": "Zpět",
      "next": "Další",
      "skip": "Zatím přeskočit",
      "finish": "Dokončit kontrolu nastavení",
      "notCompleted": "Průvodce nastavením zatím nebyl dokončen.",
      "lastCompleted": "Naposledy dokončeno: {{time}}",
      "stepProgress": "Krok {{current}} z {{total}}",
      "testResult": "{{status}} v {{time}}",
      "overviewPrompt": {
        "title": "Dokončete průvodce nastavením alarmu",
        "description": "Krátký průvodce zkontroluje uživatele, zóny, režimy zastřežení, oznámení, telefony s RUBISE App, SOS / nátlak, historii, Zařízení / kamery a způsob přidávání senzorů.",
        "start": "Spustit průvodce nastavením",
        "dismiss": "Skrýt"
      },
      "status": {
        "ready": "Připraveno",
        "warning": "Vyžaduje kontrolu",
        "missing": "Chybí",
        "optional": "Volitelné",
        "skipped": "Přeskočeno"
      },
      "overall": {
        "ready": {
          "title": "Nastavení vypadá připraveně",
          "description": "Povinné kontroly nastavení alarmu prošly. Volitelné položky lze doladit později."
        },
        "warning": {
          "title": "Nastavení je použitelné, ale jsou položky ke kontrole",
          "description": "Nechybí žádná povinná položka nastavení, ale jednu nebo více oblastí je před spolehnutím se na systém vhodné otestovat nebo zkontrolovat."
        },
        "missing": {
          "title": "Nastavení stále vyžaduje povinné položky",
          "description": "Než se na RUBISE Home Alarm spolehnete při ochraně, dokončete chybějící položky."
        }
      },
      "steps": {
        "users": {
          "short": "Uživatelé",
          "title": "Uživatelé a PINy",
          "description": "Ujistěte se, že alespoň jeden zapnutý správce může alarm spravovat a obnovit.",
          "helper": "Vytvořte uživatele správce s PINem nebo podporovaným přístupovým údajem. Hodnoty PINu se zapisují přes stejná zabezpečená API uživatelů jako na záložce Uživatelé."
        },
        "zones": {
          "short": "Zóny",
          "title": "Zóny alarmu",
          "description": "Vytvořte běžné oblasti alarmu, do kterých senzory patří.",
          "helper": "Zóny používejte pro skutečné pokrytí alarmu. Oblasti jen pro upozornění a jen pro SOS zůstávají oddělené od běžného spouštění alarmu."
        },
        "sensors": {
          "short": "Senzory",
          "title": "Senzory",
          "description": "Zkontrolujte spravované senzory a přiřaďte zapnuté senzory k běžným zónám alarmu.",
          "helper": "Senzory se nastavují na plné záložce Senzory, aby zůstalo vidět párování, vazby a fronty ke kontrole."
        },
        "modes": {
          "short": "Režimy",
          "title": "Režimy zastřežení",
          "description": "Ověřte, že Zastřežit doma nebo Zastřežit pryč chrání alespoň jednu běžnou zónu.",
          "helper": "Zkontrolujte, které zóny se zapojují do každého režimu zastřežení. Průvodce pouze kontroluje připravenost; alarm nezastřeží."
        },
        "notifications": {
          "short": "Cíle",
          "title": "Cíle oznámení",
          "description": "Nastavte alespoň jedno zapnuté zařízení nebo skupinu pro oznámení (služby notify Home Assistantu, HTML5 nebo jiné cíle).",
          "helper": "Tento krok použijte pro obecné služby notify a skupiny. Telefony s RUBISE App se nastavují v dalším kroku v části Zařízení."
        },
        "notification_test": {
          "short": "Test oznámení",
          "title": "Test odeslání oznámení",
          "description": "Odešlete bezpečné testovací oznámení a ověřte, že odesílání funguje.",
          "helper": "Odešle pouze testovací zprávu. Nespustí alarm, SOS / nátlak, Upozornění senzorů ani recepty."
        },
        "history_card": {
          "short": "Historie/karta",
          "title": "Historie a Chytrá karta alarmu",
          "description": "Ověřte, že máte přehledné každodenní ovládání a způsob, jak zkontrolovat historii.",
          "helper": "Přehled je dashboard stavu. Chytrá karta alarmu je ovládací prvek a Historie je podrobný protokol událostí."
        },
        "review": {
          "short": "Kontrola",
          "title": "Kontrola připravenosti",
          "description": "Zkontrolujte souhrn nastavení a dokončete průvodce.",
          "helper": "Dokončením průvodce se uloží snímek připravenosti pro rozhraní. Stav ani chování alarmu se nemění."
        },
        "welcome": {
          "short": "Úvod",
          "title": "Vítejte",
          "description": "Začněte základy a mějte pokročilé nastavení na jedno kliknutí.",
          "helper": "Tento průvodce použijte pro první nastavení. Pro podrobné doladění otevřete plné záložky, kdykoli to potřebujete."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / nátlak",
          "description": "Zkontrolujte nouzové PINy, tichý nátlak, chování při panice a cíle oznámení.",
          "helper": "SOS / nátlak je volitelné, ale nouzové chování by mělo být promyšlené, než se na něj někdo spolehne."
        },
        "mobile": {
          "short": "Telefony",
          "title": "RUBISE App / mobilní telefony",
          "description": "Zaregistrujte telefony Companion, aby se staly cíli oznámení a později mohly odemykat zabezpečené akce telefonu.",
          "helper": "Telefony se registrují v části Zařízení → Zařízení pro oznámení. Tento krok nenastavuje cloudový App Check."
        },
        "devices": {
          "short": "Zařízení",
          "title": "Zařízení a kamery",
          "description": "Využijte centrum Zařízení pro telefony, kamery, akce alarmu, zdroje událostí a nástroje životního cyklu.",
          "helper": "Zde zaregistrované kamery vytvářejí spravované Senzory kamer, které později přiřadíte v Senzorech nebo Zónách."
        },
        "sensors_guide": {
          "short": "Mapa senzorů",
          "title": "Jak senzory vstupují do RUBISE",
          "description": "Senzory žijí na záložce Senzory. RF Bridge, Správce MQTT, Správce ESPHome a Kamery do tohoto registru přispívají každý jinak.",
          "helper": "Tento krok vysvětluje mapu. Nepáruje hardware ani neupravuje záznamy senzorů."
        }
      },
      "actions": {
        "openUsers": "Otevřít Uživatele",
        "openZones": "Otevřít Zóny",
        "openSensors": "Otevřít Senzory",
        "openRfBridge": "Otevřít RF Bridge",
        "openModes": "Otevřít Režimy",
        "openNotifications": "Otevřít Oznámení",
        "sendTestNotification": "Odeslat testovací oznámení",
        "openRecipes": "Otevřít Recepty",
        "openAlarmCard": "Otevřít Kartu alarmu",
        "openHistory": "Otevřít Historii",
        "openOverview": "Otevřít Přehled",
        "openDevices": "Otevřít Zařízení",
        "saveUser": "Uložit uživatele",
        "updateUser": "Aktualizovat uživatele",
        "saveZone": "Uložit zónu",
        "saveMode": "Uložit režim",
        "saveNotifyTarget": "Uložit cíl",
        "saveNotificationGroup": "Uložit skupinu",
        "saveHistoryCard": "Uložit nastavení historie a karty",
        "openSos": "Otevřít SOS / nátlak",
        "saveSos": "Uložit základy SOS / nátlaku",
        "openTab": "Otevřít záložku",
        "markReviewed": "Označit jako zkontrolované",
        "openMqttManager": "Otevřít Správce MQTT",
        "openEsphomeManager": "Otevřít Správce ESPHome",
        "openMobileDevices": "Otevřít Zařízení (telefony)",
        "openCameras": "Otevřít Kamery",
        "openAlarmActions": "Otevřít Akce alarmu"
      },
      "fields": {
        "testTarget": "Cíl testu",
        "severity": "Závažnost testu",
        "userToEdit": "Uživatel k úpravě",
        "createNewUser": "Vytvořit nového uživatele",
        "userName": "Jméno uživatele",
        "role": "Role",
        "userEnabled": "Uživatel zapnut",
        "pin": "PIN",
        "confirmPin": "Potvrďte PIN",
        "adminPin": "PIN správce",
        "zoneToEdit": "Zóna k úpravě",
        "createNewZone": "Vytvořit novou zónu",
        "zoneName": "Název zóny",
        "zoneSensors": "Senzory v této zóně",
        "sensorToEdit": "Senzor k úpravě",
        "createNewSensor": "Vytvořit nový senzor",
        "sensorSource": "Zdroj senzoru",
        "sensorId": "ID senzoru",
        "sensorIdHelper": "Použijte stabilní ID z malých písmen, například entry_door.",
        "sensorName": "Název senzoru",
        "sensorType": "Typ senzoru",
        "zone": "Zóna",
        "noZone": "Zatím žádná zóna",
        "recommendedHaSensor": "Doporučený senzor Home Assistantu",
        "chooseHaSensor": "Vyberte senzor Home Assistantu",
        "entityId": "ID entity",
        "mqttTopic": "Téma MQTT",
        "mqttTopicHelper": "Použijte téma pro jednotlivý senzor, které publikuje stav tohoto senzoru.",
        "sensorEnabled": "Senzor zapnut",
        "armMode": "Režim zastřežení",
        "modeLabel": "Název režimu",
        "triggerType": "Typ spuštění",
        "exitDelay": "Zpoždění odchodu",
        "entryDelay": "Zpoždění vstupu",
        "modeEnabled": "Režim zapnut",
        "activeZones": "Aktivní zóny",
        "notificationsEnabled": "Oznámení zapnuta",
        "notifyService": "Služba notify",
        "notifyServiceHelper": "Příklad: notify.mobile_app_pixel_9",
        "notifyName": "Název cíle",
        "notificationLanguage": "Jazyk oznámení",
        "targetEnabled": "Cíl zapnut",
        "groupName": "Název skupiny",
        "actionType": "Typ akce",
        "actionName": "Název cíle akce",
        "actionEntityId": "ID entity akce",
        "eventType": "Typ události",
        "eventDataJson": "Data události JSON",
        "actionTarget": "Cíl akce",
        "testAction": "Otestovat akci",
        "historyPanel": "Zapnout panel Historie",
        "cardResourceUrl": "URL zdroje Chytré karty alarmu",
        "sosEnabled": "Zapnout SOS / nátlak",
        "defaultDuressBehavior": "Výchozí chování nátlaku",
        "defaultSosBehavior": "Výchozí chování SOS"
      },
      "empty": {
        "noNotificationTargets": "Žádné zapnuté cíle oznámení",
        "noneYet": "Zatím žádné",
        "noSensors": "Zatím žádné spravované senzory",
        "noZones": "Zatím žádné běžné zóny",
        "noActionTargets": "Zatím žádné cíle akcí"
      },
      "errors": {
        "loadFailed": "Stav průvodce nastavením se nepodařilo načíst.",
        "saveFailed": "Postup průvodce nastavením se nepodařilo uložit.",
        "testFailed": "Testovací zprávu se nepodařilo odeslat.",
        "nameRequired": "Jméno je povinné.",
        "pinRequired": "PIN je povinný.",
        "pinMismatch": "Hodnoty PINu se neshodují.",
        "adminPinRequired": "PIN správce je povinný.",
        "userRequired": "Nejprve vyberte uživatele.",
        "zoneNameRequired": "Název zóny je povinný.",
        "sensorIdRequired": "ID senzoru je povinné.",
        "sensorIdFormat": "ID senzoru může obsahovat písmena, číslice, podtržítka a pomlčky.",
        "sensorNameRequired": "Název senzoru je povinný.",
        "entityRequired": "ID entity je povinné.",
        "topicRequired": "Téma MQTT je povinné.",
        "notifyServiceRequired": "Služba notify je povinná.",
        "groupNameRequired": "Název skupiny je povinný.",
        "eventTypeRequired": "Typ události je povinný.",
        "jsonRequired": "Data události musí být platný JSON. Pokud nejsou data potřeba, použijte {}.",
        "actionTargetRequired": "Nejprve vyberte cíl akce."
      },
      "metrics": {
        "users": "Uživatelé",
        "admins": "Správci",
        "admin_credentials": "Přístupové údaje správců",
        "normal_zones": "Běžné zóny",
        "managed": "Spravované",
        "enabled": "Zapnuté",
        "assigned_enabled": "Přiřazené zapnuté",
        "unassigned_enabled": "Nepřiřazené zapnuté",
        "rf_bridge_paired": "Spárované RF",
        "armed_home_sensors": "Senzory režimu Doma",
        "armed_away_sensors": "Senzory režimu Pryč",
        "notifications_enabled": "Oznámení zapnuta",
        "enabled_devices": "Zapnutá zařízení",
        "groups": "Skupiny",
        "unavailable": "Nedostupné",
        "ok": "Výsledek",
        "target_type": "Typ cíle",
        "target_id": "Cíl",
        "sent_devices": "Odeslaná zařízení",
        "tested_at": "Testováno",
        "alarm_reactions": "Reakce alarmu",
        "action_targets": "Cíle akcí",
        "last_test": "Poslední test",
        "history_enabled": "Historie zapnuta",
        "smart_card_ready": "Chytrá karta připravena",
        "skipped": "Přeskočeno",
        "execution": "Provedení",
        "message": "Zpráva",
        "enabled_modes": "Zapnuté režimy",
        "armed_home_zones": "Zóny režimu Doma",
        "armed_away_zones": "Zóny režimu Pryč",
        "sos_enabled": "SOS zapnuto",
        "duress_pin_enabled": "PIN nátlaku",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Telefony Companion",
        "pending_registrations": "Čekající registrace",
        "active_registrations": "Aktivní registrace",
        "managed_cameras": "Spravované kamery",
        "cameras": "Kamery",
        "devices_reviewed": "Zkontrolovaná zařízení",
        "enabled_managed": "Zapnuté senzory"
      },
      "readiness": {
        "ready": "Aktuální nastavení tuto kontrolu splňuje.",
        "warning": "Tato oblast je použitelná, ale měla by se zkontrolovat nebo otestovat.",
        "missing": "Tato povinná oblast stále vyžaduje nastavení, než se na alarm spolehnete.",
        "optional": "Tento krok je volitelný pro nastavení jen s oznámeními nebo ruční.",
        "skipped": "Rozhodli jste se tento krok zatím přeskočit."
      },
      "saved": "Uloženo. Průvodce nastavením obnovil kontroly připravenosti.",
      "welcome": {
        "title": "Nastavte RUBISE Home Alarm, aniž byste opustili průvodce",
        "description": "Tento asistent vytvoří základní uživatele, zóny, režimy, cíle oznámení, cestu pro telefony s RUBISE App, kontrolu SOS / nátlaku, nastavení historie, pokyny pro Zařízení / kamery a orientaci v senzorech, které využívá zbytek panelu.",
        "principle": "Průvodce zapisuje do stejného nastavení jako běžné záložky. Odděleně ukládá jen postup nastavení."
      },
      "lists": {
        "users": "Uživatelé",
        "zones": "Zóny",
        "sensors": "Senzory",
        "notificationTargets": "Cíle oznámení",
        "actionTargets": "Cíle akcí",
        "credentials": "Metadata pro nové spárování přístupových údajů",
        "companionTargets": "Cíle Companion pro RUBISE App",
        "cameras": "Spravované kamery"
      },
      "direct": {
        "users": {
          "title": "Vytvořit nebo upravit uživatele",
          "enabledHelp": "Vypnutí uživatelé zůstávají uloženi, ale nemohou ovládat alarm.",
          "adminPinHelp": "Vyžadováno, když stávající chráněná nastavení vyžadují potvrzení správcem.",
          "firstAdminHelp": "Zatím neexistuje žádný správce RUBISE, takže prvního správce můžete vytvořit bez stávajícího PINu správce. Profily správce mohou měnit všechna nastavení a otevřít konfiguraci z aplikace. Pro každodenní používání přiřaďte profil Uživatel."
        },
        "zones": {
          "title": "Vytvořit nebo upravit běžnou zónu alarmu",
          "templates": {
            "entrance": "Vchod",
            "garage": "Garáž",
            "interior": "Vnitřek",
            "outdoor": "Venku",
            "perimeter": "Obvod"
          }
        },
        "sensors": {
          "title": "Vytvořit nebo upravit spravovaný senzor",
          "enabledHelp": "Vypnuté senzory zůstávají uloženy, ale nezapojují se do režimů zastřežení.",
          "rfHelp": "Párování RF se provádí na záložce RF Bridge, aby se podrobnosti párování při kontrole neztratily."
        },
        "modes": {
          "title": "Nastavit běžný režim zastřežení",
          "enabledHelp": "Vypnuté režimy zůstávají uloženy, ale nejsou dostupné jako běžné akce zastřežení.",
          "advancedTitle": "Pokrytí režimu",
          "advancedHelp": "Vyberte, které zóny tento režim chrání. Zpoždění vstupu a odchodu se zadávají v sekundách."
        },
        "notifications": {
          "explanation": "Vytvořte zapnutý cíl oznámení nebo skupinu, aby se události alarmu dostaly k lidem.",
          "enabledHelp": "Vypnutím oznámení zůstanou cíle uloženy, ale běžné odesílání se zastaví.",
          "targetTitle": "Přidat službu notify nebo obecný cíl",
          "targetEnabledHelp": "Vypnuté cíle zůstávají uloženy, ale nepoužívají se k odesílání.",
          "groupTitle": "Přidat skupinu oznámení",
          "groupsExisting": "Existující skupiny jsou uvedeny v Oznámení > Skupiny.",
          "groupsEmpty": "Zatím nejsou nastaveny žádné skupiny oznámení."
        },
        "actions": {
          "title": "Přidat bezpečný cíl akce",
          "entityHelp": "Použijte ovladatelnou entitu Home Assistantu, například light.hall, switch.siren, scene.night nebo script.alert."
        },
        "history": {
          "explanation": "Zapněte Historii a zajistěte, aby zdroj Chytré karty alarmu byl dostupný pro dashboardy.",
          "historyHelp": "Historie ukládá podrobný protokol událostí používaný ke kontrole a řešení potíží.",
          "cardHelp": "Použijte URL nainstalovaného zdroje Chytré karty alarmu, pokud kartu nehostujete jinde."
        },
        "mobile": {
          "explanation": "RUBISE App se registruje v části Zařízení → Zařízení pro oznámení. Po propojení se telefon stane cílem oznámení a po kontrolách připravenosti nastavení může později odemykat zabezpečené akce telefonu.",
          "statusTitle": "Stav registrace telefonů",
          "empty": "Zatím nejsou propojeny žádné cíle oznámení Companion pro RUBISE App.",
          "pendingHelp": "Čekající registrace čekající na nastavení správcem v části Zařízení: {{count}}.",
          "pendingHelp_one": "Čekající registrace čekající na nastavení správcem v části Zařízení: {{count}}.",
          "pendingHelp_few": "Čekající registrace čekající na nastavení správcem v části Zařízení: {{count}}.",
          "helper": "V případě potřeby u uživatele povolte registraci osobních telefonů a poté dokončete čekající registraci v části Zařízení → Zařízení pro oznámení."
        },
        "devices": {
          "explanation": "Zařízení je centrum pro telefony, kamery, akce alarmu, zdroje událostí a nástroje životního cyklu. Náročná registrace zůstává na této záložce.",
          "hubTitle": "Centrum Zařízení",
          "hubBody": "Zařízení pro oznámení použijte pro telefony s RUBISE App, Kamery pro zdroje detekce, Akce alarmu pro sirény / světla / skripty a Zdroje událostí pro vlastní vstup.",
          "camerasTitle": "Kamery",
          "camerasBody": "Zaregistrujte kamery Home Assistantu nebo ONVIF, zapněte kanály detekce (například Osoba) a výsledné Senzory kamer přiřaďte v Senzorech nebo Zónách.",
          "camerasEmpty": "Zatím žádné spravované kamery."
        },
        "sensorsGuide": {
          "title": "Přidejte senzory",
          "description": "Alarm reaguje jen na senzory, které přidáte. Vyberte, odkud ty vaše pocházejí.",
          "pathsTitle": "Odkud senzory pocházejí",
          "assignReminder": "Až senzory existují, přiřaďte je k zónám a ověřte, že Zastřežit doma / Zastřežit pryč tyto zóny pokrývá.",
          "paths": {
            "sensors": {
              "title": "Záložka Senzory",
              "body": "Přidejte binární senzory Home Assistantu a další entity, zkontrolujte nespravované kandidáty a upravte podrobnosti spravovaných senzorů."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Zde spárujte RF senzory. Spárovaná zařízení se objeví jako spravované RF senzory na záložce Senzory."
            },
            "mqtt_manager": {
              "title": "Správce MQTT",
              "body": "Zapněte vazby MQTT a zjišťování. Navázaná témata se stanou spravovanými senzory MQTT."
            },
            "esphome_manager": {
              "title": "Správce ESPHome",
              "body": "Sestavujte a spravujte klávesnice, panely a čtečky přístupových údajů. Tato cesta se týká spíše hardwaru a ovládání než dveřních či okenních senzorů."
            },
            "cameras": {
              "title": "Zařízení → Kamery",
              "body": "Kanály detekce kamer vytvářejí spravované Senzory kamer, které po přiřazení mohou spustit alarm nebo upozornit."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Ruční/vlastní senzor",
        "mqtt": "Stavové téma MQTT",
        "ha_entity": "Binární senzor Home Assistantu"
      },
      "actionTypes": {
        "light": "Světlo",
        "switch": "Spínač",
        "siren": "Siréna",
        "scene": "Scéna",
        "script": "Skript",
        "helper": "Pomocník",
        "custom_event": "Vlastní událost"
      },
      "testActions": {
        "turnOn": "Zapnout",
        "turnOff": "Vypnout",
        "toggle": "Přepnout"
      },
      "sos": {
        "explanation": "SOS / nátlak řeší signály jen pro nouzové situace. Nátlak je určen pro skryté situace vynuceného odstřežení; SOS pro výslovnou paniku nebo postupy „potřebuji pomoc hned“.",
        "enabledHelp": "Umožňuje nouzovým PINům, nastaveným zdrojům, gestům na kartě a hardwarovým panelům vytvářet incidenty SOS / nátlaku.",
        "duressPinHelp": "Výchozí PIN nátlaku: {{pin}}. Použijte, když vás někdo nutí odstřežit; důvěryhodné kontakty mohou být tiše upozorněny.",
        "sosPinHelp": "Výchozí PIN SOS: {{pin}}. Použijte pro výslovnou nouzovou aktivaci, hlasitou paniku, pouhé zaznamenání incidentu nebo spuštění alarmu podle nastaveného chování.",
        "defaultPinWarning": "Výchozí nouzové PINy se snadno uhodnou. Než se na režim SOS / nátlak spolehnete, změňte oba PINy nebo pro testování výslovně povolte výchozí hodnoty.",
        "adminPinHelp": "Vyžadováno, protože nastavení SOS / nátlaku jsou bezpečnostně citlivá.",
        "behaviorGuide": "Přehled chování",
        "targetsConfigured": "Pro SOS / nátlak jsou vybrány skupiny oznámení ({{groups}}) a přímá zařízení ({{devices}}).",
        "inheritsNotificationTargets": "Zatím nejsou vybrány žádné vyhrazené cíle SOS / nátlaku. Může stále používat stávající nastavení odesílání oznámení; dostupné zapnuté cíle oznámení: {{count}}.",
        "inheritsNotificationTargets_one": "Zatím nejsou vybrány žádné vyhrazené cíle SOS / nátlaku. Může stále používat stávající nastavení odesílání oznámení; dostupné zapnuté cíle oznámení: {{count}}.",
        "inheritsNotificationTargets_few": "Zatím nejsou vybrány žádné vyhrazené cíle SOS / nátlaku. Může stále používat stávající nastavení odesílání oznámení; dostupné zapnuté cíle oznámení: {{count}}.",
        "noNotificationTargets": "Zatím nejsou nastaveny žádné zapnuté cíle oznámení. Než se spolehnete na upozornění SOS / nátlaku, přidejte cíl oznámení."
      },
      "review": {
        "coreTitle": "Souhrn základního nastavení",
        "optionalTitle": "Volitelné pokročilé oblasti",
        "optionalDescription": "Tyto záložky jsou užitečné, ale k dokončení prvního nastavení nejsou nutné. Otevřete je, když vaše nastavení vyžaduje hlubší doladění.",
        "tabGuideTitle": "K čemu která záložka slouží",
        "tabGuideDescription": "Tuto rychlou mapu použijte, když potřebujete vědět, kam které nastavení patří.",
        "status": {
          "configured": "Nastaveno",
          "reviewed": "Zkontrolováno",
          "notReviewed": "Nezkontrolováno",
          "available": "Dostupné",
          "disabled": "Vypnuto"
        },
        "optionalDetails": {
          "configured": "V této oblasti existuje nastavení.",
          "notConfigured": "Zatím nebylo nalezeno žádné nastavení; kontrolujte jen tehdy, pokud tuto funkci potřebujete.",
          "available": "Dostupné pro pozdější nastavení.",
          "disabled": "Funkce je vypnutá nebo nedostupná."
        },
        "tabs": {
          "overview": {
            "title": "Přehled",
            "description": "Dashboard stavu, souhrn připravenosti, položky vyžadující pozornost, nedávná aktivita a zkratky."
          },
          "users": {
            "title": "Uživatelé",
            "description": "Lidé, PINy správců, přístupové údaje, zablokování PINu a přístup k účtům."
          },
          "modes": {
            "title": "Režimy",
            "description": "Zastřežit doma, Zastřežit pryč, Noc, Dovolená, zpoždění a zapojení zón."
          },
          "zones": {
            "title": "Zóny",
            "description": "Pojmenované oblasti alarmu, například vchod, obvod, vnitřek, garáž nebo venku."
          },
          "sensors": {
            "title": "Senzory",
            "description": "Registr spravovaných senzorů alarmu. Entity HA lze přidat zde; RF, MQTT, ESPHome a Kamery do tohoto seznamu přispívají každé zvlášť."
          },
          "sensor_alerts": {
            "title": "Upozornění senzorů",
            "description": "Pravidla jen pro upozornění, která oznamují bez změny hlavního stavu alarmu."
          },
          "sos": {
            "title": "SOS / nátlak",
            "description": "Tichý nátlak, chování při panice, nouzové PINy, zdroje, incidenty a testy."
          },
          "notifications": {
            "title": "Oznámení",
            "description": "Zařízení, skupiny, pravidla, eskalace, připomínky a šablony zpráv oznámení."
          },
          "recipes": {
            "title": "Recepty",
            "description": "Reakce alarmu, plánované akce, plány dovolené a zkratky plánovače alarmu."
          },
          "devices": {
            "title": "Zařízení",
            "description": "Zařízení pro oznámení (telefony s RUBISE App), Kamery, Senzory alarmu, Akce alarmu, Zdroje událostí a nástroje životního cyklu."
          },
          "mqtt_manager": {
            "title": "Správce MQTT",
            "description": "Volitelné publikování MQTT, příkazy, zjišťování a senzory řízené MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrované párování RF, rozpoznávání senzorů, fronty ke kontrole, diagnostika a import/export."
          },
          "esphome_manager": {
            "title": "Správce ESPHome",
            "description": "Vygenerované panely alarmu ESPHome, záměry klávesnice, panely a stav zařízení."
          },
          "alarm_card": {
            "title": "Karta alarmu",
            "description": "Nastavení Chytré karty alarmu, zdroje, chování na dashboardu a možnosti vzhledu karty."
          },
          "system": {
            "title": "Systém",
            "description": "Globální nastavení, záloha/obnova, auditní protokol, průvodce nastavením a nástroje údržby."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Zapnuto",
        "disabled": "Vypnuto",
        "passwordSet": "PIN správce nebo heslo konfigurace",
        "adminPinOnly": "Jen PIN správce"
      },
      "dialog": {
        "title": "Schválení změny konfigurace",
        "description": "Zámek konfigurace je zapnutý. Zadejte PIN správce nebo heslo Zámku konfigurace, aby se tato jedna změna provedla.",
        "placeholder": "PIN správce nebo heslo Zámku konfigurace",
        "authorize": "Schválit změnu",
        "invalidSecret": "Tento PIN správce nebo heslo Zámku konfigurace nebylo přijato.",
        "lockedOut": "Změny konfigurace jsou po neúspěšných pokusech zamčeny na {{seconds}} s."
      },
      "system": {
        "title": "Zámek konfigurace",
        "heading": "Vyžadovat schválení každé změny konfigurace",
        "description": "Když je zapnuto, panel zůstává viditelný, ale každé uložení, smazání, schválení spárování, import, reset nebo změna nastavení vyžaduje PIN správce nebo heslo Zámku konfigurace. Relace se tím neodemyká.",
        "passwordStatus": "Způsob schválení",
        "lastAuthorized": "Poslední schválená změna",
        "lockoutUntil": "Změny konfigurace jsou po neúspěšných pokusech o schválení zamčeny do {{time}}.",
        "noAuthorizer": "Před zapnutím vytvořte zapnutý PIN správce nebo nastavte heslo Zámku konfigurace.",
        "enable": "Zapnout Zámek konfigurace",
        "disable": "Vypnout Zámek konfigurace",
        "setPassword": "Nastavit heslo konfigurace",
        "changePassword": "Změnit heslo konfigurace",
        "adminPin": "PIN správce",
        "password": "Heslo konfigurace",
        "confirmPassword": "Potvrzení hesla",
        "editor": {
          "enable": "Zadejte PIN správce. Pro budoucí změny můžete nastavit i heslo Zámku konfigurace.",
          "disable": "Zadejte PIN správce, abyste vypnuli Zámek konfigurace. Samotné volitelné heslo konfigurace jej vypnout nemůže.",
          "change_password": "Zadejte PIN správce a poté nastavte nové heslo Zámku konfigurace. Nechte heslo prázdné, chcete-li použít jen PIN správce."
        },
        "errors": {
          "adminPinRequired": "Zadejte PIN správce.",
          "passwordMismatch": "Potvrzení hesla se neshoduje."
        }
      },
      "lockNow": "Zamknout nyní",
      "applyMine": "Použít mou verzi",
      "useCurrent": "Použít aktuální",
      "editHistory": "Nedávné změny",
      "editingUntil": "Úpravy odemčeny do {{time}}",
      "runtimeDegraded": "Uloženo; použití za běhu selhalo.",
      "auditPending": "Změna byla potvrzena; záznam aktivity čeká na obnovení. Operaci neopakujte.",
      "setupCodeUnavailable": "Reset je již potvrzen. Jeho kód pro nastavení nelze znovu zobrazit; v případě potřeby zahajte nový reset.",
      "saving": "Ukládání…"
    },
    "backup": {
      "title": "Záloha / obnovení",
      "heading": "Asistent zálohy / obnovení",
      "description": "Exportujte bezpečnou zálohu RUBISE Home Alarm, ověřte importovanou zálohu, porovnejte ji s tímto systémem a vybrané části záměrně obnovte.",
      "safety": {
        "title": "Bezpečnost",
        "summary": "Tajné údaje jsou ve výchozím stavu vyloučeny. Když je zapnutý Zámek konfigurace, obnovení vyžaduje jeho schválení.",
        "blocked": "Zablokováno: {{blockers}}.",
        "ready": "Připraveno: postupy alarmu a zabezpečení jsou nečinné."
      },
      "actions": {
        "createBackup": "Vytvořit zálohu",
        "importBackup": "Importovat / porovnat zálohu",
        "download": "Stáhnout zálohu",
        "validate": "Ověřit zálohu",
        "compare": "Porovnat s aktuálním nastavením",
        "previewRestore": "Náhled obnovení",
        "applyRestore": "Provést obnovení"
      },
      "export": {
        "scope": "Rozsah zálohy",
        "customSectionsHelp": "Vyberte přesně, které části konfigurace zahrnout.",
        "name": "Název zálohy",
        "note": "Volitelná poznámka",
        "namePlaceholder": "Před větší změnou konfigurace",
        "notePlaceholder": "Popište, proč byla tato záloha vytvořena"
      },
      "exportScope": {
        "full": "Úplná záloha",
        "core": "Základní nastavení alarmu",
        "rfBridge": "Pouze RF Bridge",
        "notifications": "Oznámení",
        "recipes": "Recepty",
        "sosDuress": "SOS / nátlak",
        "esphomeManager": "Správce ESPHome",
        "mqtt": "MQTT",
        "ui": "Panel a rozhraní karty",
        "custom": "Vlastní části",
        "auditLog": "Auditní protokol konfigurace"
      },
      "exportScopeDescriptions": {
        "full": "Zahrnuje všechny podporované části konfigurace s odstraněnými citlivými tajnými údaji.",
        "core": "Uživatelé, metadata pro nové spárování přístupových údajů, zóny, režimy a spravované senzory.",
        "rfBridge": "Spárované senzory RF, metadata párování a nastavení RF Bridge.",
        "notifications": "Zařízení pro oznámení, skupiny, pravidla, Upozornění senzorů a šablony zpráv.",
        "recipes": "Reakce alarmu, plány, cíle akcí a spouštěče chytrého zastřežení.",
        "sosDuress": "Nastavení a zdroje SOS / nátlaku.",
        "esphomeManager": "Konfigurace Správce ESPHome a generátoru.",
        "mqtt": "Konfigurace mostu MQTT bez tajných údajů.",
        "ui": "Nastavení karty alarmu, panelu historie, jazyka, hodin a kompatibilního rozhraní.",
        "custom": "Pouze níže vybrané části.",
        "auditLog": "Archivované záznamy auditu konfigurace. Do běžných záloh se nezahrnují, pokud je nevyberete."
      },
      "sections": {
        "users": "Uživatelé",
        "zones": "Zóny",
        "modes": "Režimy",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornění senzorů",
        "notifications": "Oznámení",
        "notificationTemplates": "Šablony oznámení",
        "recipes": "Recepty",
        "smartArmTriggers": "Spouštěče chytrého zastřežení",
        "sosDuress": "SOS / nátlak",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Správce ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "history": "Historie",
        "system": "Systém",
        "auditLog": "Auditní protokol konfigurace",
        "deviceCapabilities": "Schopnosti zařízení",
        "mobileApp": "Metadata mobilní aplikace (nutná nová registrace)",
        "credentials": "Metadata pro nové spárování přístupových údajů",
        "guidedTest": "Spustit řízený test alarmu",
        "escalation": "Eskalace",
        "resourceLifecycle": "Životní cyklus zdrojů (odebrané a obnovené položky)"
      },
      "options": {
        "includeHistory": "Zahrnout záznamy aktivity a historie",
        "includeSosIncidents": "Zahrnout záznamy incidentů SOS v rozhraní",
        "includeRfEvidence": "Zahrnout důkazy RF Bridge a kontroly párování",
        "includeHashedCredentials": "Zahrnout bezpečné hashované přístupové údaje PIN uživatelů",
        "hashedCredentialsWarning": "Hashované PIN uživatelů zahrňte jen při přesunu mezi systémy, kterým důvěřujete. Prosté PIN, hesla Zámku konfigurace, tokeny a surové přístupové údaje se nikdy neexportují.",
        "secretSafety": "Přenositelné zálohy vylučují hashe PIN, tajné údaje Zámku konfigurace, hashe přístupových údajů, tokeny, provozní stav, incidenty a data o poloze. Metadata přístupových údajů se obnoví vypnutá a je nutné je spárovat znovu.",
        "includeAuditLog": "Zahrnout auditní protokol konfigurace",
        "includeRfDetail": "Přidá uchované kontroly párování a vysílání RF.",
        "includeAuditDetail": "Přidá redigovanou část auditu konfigurace správce.",
        "includeSosDetail": "Přidá uchované záznamy incidentů po odfiltrování přenositelných tajných údajů.",
        "includeHistoryDetail": "Přidá uchovanou aktivitu, incidenty alarmu, odesílání oznámení a historii odchodů bez souřadnic."
      },
      "import": {
        "file": "Soubor přenositelné zálohy",
        "fileHelp": "Vyberte archiv RUBISE .rubisebackup. Jeho manifest, části, kontrolní součty a bezpečnostní limity se před porovnáním ověří.",
        "pasteJson": "Vložit JSON zálohy",
        "placeholder": "Sem vložte JSON zálohy…"
      },
      "summary": {
        "valid": "Archiv zálohy je platný",
        "invalid": "Archiv zálohy vyžaduje pozornost",
        "created": "Vytvořeno: {{time}}",
        "warnings": "Varování",
        "errors": "Chyby",
        "counts": {
          "users": "Uživatelé",
          "zones": "Zóny",
          "managedSensors": "Spravované senzory",
          "rfBridgeSensors": "Senzory RF Bridge",
          "notificationDevices": "Zařízení pro oznámení",
          "notificationRules": "Pravidla oznámení",
          "notificationTemplates": "Šablony oznámení",
          "recipes": "Recepty",
          "sosSources": "Zdroje SOS",
          "esphomeDevices": "Zařízení ESPHome",
          "auditEntries": "Auditní záznamy",
          "registeredActionTargets": "Registrované cíle akcí"
        }
      },
      "compare": {
        "ready": "Náhled obnovení je připraven",
        "blocked": "Náhled obnovení našel blokující konflikty",
        "description": "Před provedením obnovení zkontrolujte změněné části.",
        "diff": "Přidáno: {{added}} · změněno: {{changed}} · odebráno: {{removed}}",
        "status": {
          "missing": "Chybí",
          "unchanged": "Beze změny",
          "changed": "Změněno",
          "added": "Přidáno"
        },
        "revisionBound": "Tento plán obnovení je vázán na aktuální konfiguraci a po 15 minutách vyprší."
      },
      "restore": {
        "title": "Obnovit zálohu",
        "description": "Vyberte části, zobrazte náhled změn a před provedením zadejte RESTORE. Obnovení změní konfiguraci až po tomto výslovném potvrzení.",
        "sectionsHelp": "Vyberte části k obnovení. Pokud potřebujete jen část zálohy, rizikové části nechte nezaškrtnuté.",
        "confirmationRequired": "Před provedením této zálohy zadejte RESTORE.",
        "mode": {
          "label": "Režim obnovení",
          "selective": "Výběrové nahrazení",
          "mergeSafe": "Bezpečné sloučení",
          "fullReplace": "Úplné nahrazení"
        },
        "modeDescriptions": {
          "selective": "Nahradí pouze vybrané části ze zálohy.",
          "mergeSafe": "Přidá chybějící kompatibilní položky a zablokuje známé konflikty.",
          "fullReplace": "Nahradí vybrané části přesně tak, jak jsou uloženy v záloze."
        },
        "confirm": {
          "label": "Potvrzení",
          "placeholder": "Zadejte RESTORE",
          "description": "Tím se brání náhodnému obnovení. Asistent zálohy přímo nemění aktivní chování alarmu."
        }
      },
      "results": {
        "exportReady": "Stažení zálohy je připraveno.",
        "fileLoaded": "Načteno: {{name}}.",
        "restoreComplete": "Obnovení dokončeno, počet částí: {{count}}.",
        "restoreComplete_one": "Obnovení dokončeno, {{count}} část.",
        "restoreComplete_few": "Obnovení dokončeno, {{count}} části.",
        "restoreCleanupWarning": "Obnovení dokončeno. Některé navazující práce s úložištěm vyžadují pozornost."
      },
      "errors": {
        "requestFailed": "Požadavek na zálohu se nezdařil.",
        "exportMissingBackup": "Odpověď exportu neobsahovala zálohu.",
        "fileReadFailed": "Vybraný soubor zálohy se nepodařilo přečíst.",
        "backupJsonRequired": "Vyberte nebo vložte soubor JSON zálohy.",
        "invalidJson": "JSON zálohy je neplatný.",
        "noRestoreSections": "Vyberte alespoň jednu část k obnovení.",
        "archiveRequired": "Nejprve vyberte soubor .rubisebackup.",
        "archiveTooLarge": "Vybraná záloha překračuje limit 10 MB.",
        "previewRequired": "Před provedením obnovení zobrazte náhled znovu."
      },
      "recovery": {
        "create": "Vytvořit místní zálohu",
        "title": "Místní zálohy pro obnovu",
        "restore": "Obnovit vybranou zálohu",
        "created": "Místní záloha pro obnovu vytvořena.",
        "restored": "Místní záloha pro obnovu obnovena.",
        "empty": "Nejsou k dispozici žádné místní zálohy pro obnovu.",
        "createConfirmation": "Zadejte CREATE pro vytvoření místní zálohy pro obnovu.",
        "restoreConfirmation": "Vyberte zálohu a zadejte RESTORE, abyste ji obnovili.",
        "confirmation": "Zadejte CREATE pro novou zálohu, nebo RESTORE pro vybranou zálohu",
        "description": "Soukromé přesné zálohy téže instalace. Nikdy neopustí Home Assistant a nelze je stáhnout."
      }
    },
    "auditLog": {
      "title": "Auditní protokol konfigurace",
      "heading": "Sledování změn konfigurace",
      "description": "Zjistěte, kdo změnil nastavení RUBISE Home Alarm, kdy se to stalo a která pole se změnila. Tajné údaje jsou vždy skryty.",
      "open": "Otevřít auditní protokol",
      "close": "Zavřít auditní protokol",
      "empty": "Aktuálním filtrům neodpovídají žádné auditní záznamy konfigurace.",
      "loaded": "Načteno auditních záznamů: {{count}}.",
      "loaded_one": "Načten {{count}} auditní záznam.",
      "loaded_few": "Načteny {{count}} auditní záznamy.",
      "exported": "Export auditního protokolu je připraven.",
      "confirmPurge": "Vyčistit auditní záznamy starší než zvolená doba uchování? Tato akce vytvoří nový auditní záznam.",
      "purged": "Vyčištěno auditních záznamů: {{count}}.",
      "purged_one": "Vyčištěn {{count}} auditní záznam.",
      "purged_few": "Vyčištěny {{count}} auditní záznamy.",
      "filters": {
        "category": "Kategorie",
        "actor": "Původce",
        "dateRange": "Rozsah dat",
        "search": "Hledat"
      },
      "actions": {
        "refresh": "Obnovit",
        "export": "Exportovat",
        "exportJson": "Exportovat JSON",
        "exportCsv": "Exportovat CSV",
        "purge": "Vyčistit staré záznamy",
        "viewDetails": "Zobrazit podrobnosti",
        "hideDetails": "Skrýt podrobnosti"
      },
      "settings": {
        "title": "Nastavení auditu",
        "enabled": "Auditní protokol zapnut",
        "retentionDays": "Doba uchování",
        "maxEntries": "Maximální počet záznamů",
        "saved": "Nastavení auditu uloženo."
      },
      "retention": {
        "days": "{{days}} dní",
        "forever": "Navždy"
      },
      "categories": {
        "users": "Uživatelé",
        "modes": "Režimy",
        "zones": "Zóny",
        "sensors": "Senzory",
        "sensorAlerts": "Upozornění senzorů",
        "notifications": "Oznámení",
        "notificationTemplates": "Šablony oznámení",
        "recipes": "Recepty",
        "smartArmTriggers": "Spouštěče chytrého zastřežení",
        "sosDuress": "SOS / nátlak",
        "rfBridge": "RF Bridge",
        "esphome": "Správce ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Karta alarmu",
        "system": "Systém",
        "configLock": "Zámek konfigurace",
        "backupRestore": "Záloha / obnovení",
        "guidedSetup": "Průvodce nastavením",
        "history": "Historie",
        "auditLog": "Auditní protokol konfigurace",
        "deviceCapabilityRegistry": "Registr schopností zařízení",
        "guidedTest": "Spustit řízený test alarmu"
      },
      "actor": {
        "system": "Systém"
      },
      "details": {
        "action": "Akce",
        "method": "Metoda",
        "noFieldChanges": "Pro tento záznam nebyly zaznamenány žádné změny na úrovni polí."
      },
      "sensitive": {
        "changed": "Změněno",
        "set": "Nastaveno",
        "notSet": "Nenastaveno"
      },
      "summary": {
        "updated": "Konfigurace aktualizována",
        "created": "Konfigurace vytvořena",
        "deleted": "Konfigurace smazána",
        "enabled": "Konfigurace zapnuta",
        "disabled": "Konfigurace vypnuta",
        "restored": "Konfigurace obnovena",
        "exported": "Konfigurace exportována"
      },
      "errors": {
        "loadFailed": "Auditní protokol se nepodařilo načíst.",
        "exportFailed": "Auditní protokol se nepodařilo exportovat.",
        "purgeFailed": "Auditní protokol se nepodařilo vyčistit.",
        "settingsFailed": "Nastavení auditu se nepodařilo uložit."
      }
    },
    "deviceCapabilities": {
      "title": "Registr schopností zařízení",
      "description": "Zkontrolujte ovladatelné entity Home Assistant, zaregistrujte důvěryhodné cíle akcí a vyzkoušejte akce používané recepty alarmu.",
      "open": "Otevřít registr",
      "refresh": "Obnovit schopnosti",
      "system": {
        "heading": "Kontrola cílů akcí",
        "summary": "Registrováno: {{registered}} · dostupných: {{available}} · nevyzkoušených: {{untested}} · nedostupných: {{unavailable}}"
      },
      "summary": {
        "availableEntities": "Dostupné entity",
        "registeredTargets": "Registrované cíle",
        "untestedTargets": "Nevyzkoušené cíle",
        "unavailableTargets": "Nedostupné cíle"
      },
      "sections": {
        "registered": "Registrované cíle akcí",
        "registeredDescription": "Důvěryhodné cíle, které RUBISE může nabídnout v Receptech, plánech a editorech reakcí alarmu.",
        "available": "Dostupné ovladatelné entity",
        "availableDescription": "Entity Home Assistant se známými bezpečnými akcemi. Neznámé domény lze stále použít přes ruční volání služeb.",
        "manual": "Ruční náhrady",
        "manualDescription": "Zaregistrujte entitu Home Assistant ručně, nebo dál používejte vlastní události a pokročilá volání služeb."
      },
      "filters": {
        "search": "Hledat",
        "domain": "Doména",
        "area": "Oblast",
        "availableOnly": "Jen dostupné",
        "registeredOnly": "Jen registrované"
      },
      "actions": {
        "registerTarget": "Zaregistrovat cíl",
        "editTarget": "Upravit cíl",
        "deleteTarget": "Smazat cíl",
        "test": "Vyzkoušet",
        "refresh": "Obnovit"
      },
      "fields": {
        "entity": "Entita",
        "friendlyName": "Popisný název",
        "category": "Kategorie",
        "preferredAction": "Preferovaná akce",
        "defaultParameters": "Výchozí parametry",
        "notes": "Poznámky",
        "lastTested": "Naposledy vyzkoušeno"
      },
      "capabilities": {
        "turnOn": "Zapnout",
        "turnOff": "Vypnout",
        "toggle": "Přepnout",
        "activate": "Aktivovat",
        "run": "Spustit",
        "lock": "Zamknout",
        "unlock": "Odemknout",
        "openCover": "Otevřít",
        "closeCover": "Zavřít",
        "stopCover": "Zastavit",
        "press": "Stisknout",
        "volumeSet": "Nastavit hlasitost",
        "manualService": "Ruční volání služby"
      },
      "capabilityDescriptions": {
        "turn_on": "Zapne entitu.",
        "turn_off": "Vypne entitu.",
        "toggle": "Přepne stav entity.",
        "activate_scene": "Aktivuje scénu.",
        "run_script": "Spustí skript.",
        "lock": "Zamkne entitu zámku.",
        "unlock": "Odemkne entitu zámku.",
        "open_cover": "Otevře roletu nebo vrata.",
        "close_cover": "Zavře roletu nebo vrata.",
        "stop_cover": "Zastaví pohyb rolety nebo vrat.",
        "press_button": "Stiskne entitu tlačítka.",
        "volume_set": "Nastaví hlasitost přehrávače médií.",
        "manual_service": "Použije pokročilé volání služby Home Assistant."
      },
      "parameters": {
        "brightness": "Jas",
        "brightnessPct": "Jas",
        "transition": "Přechod",
        "duration": "Doba trvání",
        "tone": "Tón",
        "volume": "Hlasitost"
      },
      "status": {
        "available": "Dostupné",
        "unavailable": "Nedostupné",
        "unknown": "Neznámé"
      },
      "warnings": {
        "entityUnavailable": "Entita nedostupná",
        "entityMissing": "Entita chybí",
        "unsupportedAction": "Nepodporovaná akce",
        "unknownCapability": "Neznámá schopnost",
        "untestedTarget": "Nevyzkoušený cíl",
        "securitySensitiveAction": "Akce citlivá na zabezpečení",
        "loudActionRequiresConfirmation": "Hlasitá akce",
        "manualServiceUsed": "Ruční služba"
      },
      "test": {
        "title": "Vyzkoušet cíl akce",
        "warningSiren": "Může se aktivovat siréna nebo hlasité zařízení. Pokračovat?",
        "warningUnlock": "Odemykání je citlivé na zabezpečení a pro automatizace alarmu se nedoporučuje.",
        "confirmRisky": "Tato akce může být hlasitá nebo citlivá na zabezpečení. Pokračovat?",
        "testing": "Zkouší se…",
        "success": "Test uspěl",
        "failed": "Test selhal"
      }
    },
    "escalation": {
      "title": "Eskalace",
      "description": "Nastavte další oznámení, pokud alarm nebo incident SOS zůstane nevyřešen. Výchozí cíle jsou informovány okamžitě jako dříve; cíle eskalace se kontaktují až po zpoždění.",
      "enabled": "Zapnout eskalaci",
      "delayValue": "zpoždění {{seconds}} s",
      "delay": {
        "label": "Eskalovat po",
        "default": "Výchozí hodnota je 600 sekund (10 minut). Minimum je 60 sekund."
      },
      "targets": "Cíle eskalace",
      "targetsHelp": "Zvolte další skupiny oznámení nebo jednotlivá zařízení, která se mají kontaktovat pouze při eskalaci.",
      "targetCount": "{{count}} cílů",
      "targetCount_one": "{{count}} cíl",
      "targetCount_few": "{{count}} cíle",
      "groups": "Skupiny oznámení",
      "devices": "Jednotlivá zařízení",
      "severity": "Závažnost",
      "fireEvent": "Vyvolat událost Home Assistantu",
      "eventName": "Název události",
      "eventHelp": "Pokročilé automatizace mohou tuto událost Home Assistantu odebírat.",
      "stopWhenAcknowledged": "Zastavit po potvrzení",
      "alarm": {
        "title": "Eskalace alarmu",
        "description": "Eskalovat, pokud alarm po zpoždění zůstane spuštěný.",
        "flowHelp": "Běžné cíle alarmu jsou informovány okamžitě. Cíle eskalace jsou informovány jen tehdy, pokud alarm po zpoždění zůstane aktivní."
      },
      "sos": {
        "title": "Eskalace SOS / nátlaku",
        "description": "Eskalovat, pokud incident SOS nebo nátlaku po zpoždění zůstane aktivní.",
        "flowHelp": "Běžné cíle SOS jsou informovány okamžitě. Cíle eskalace jsou informovány jen tehdy, pokud je incident po zpoždění stále aktivní."
      },
      "repeat": {
        "enabled": "Opakovat eskalaci",
        "interval": "Opakovat každých",
        "maxRepeats": "Maximální počet opakování",
        "maxRepeatsHelp": "0 znamená opakovat, dokud se alarm nebo incident nevyřeší."
      },
      "warning": {
        "title": "Eskalaci používejte opatrně",
        "body": "Eskalace může upozornit další osoby nebo spustit externí automatizace, pokud alarm nebo incident SOS zůstane nevyřešen. Vyzkoušejte postup a ujistěte se, že příjemci rozumějí, co zpráva znamená.",
        "silentDuress": "Eskalace tichého nátlaku může prozradit nouzový stav dalším příjemcům nebo automatizacím. Eskalujte jen na důvěryhodné cíle.",
        "autoReset": "Tyto režimy resetují alarm dříve, než prodleva uplyne, takže k eskalaci nikdy nedojde: {modes}. Nastavte kratší prodlevu, nebo v těchto režimech vypněte „Automatický reset po uplynutí doby“."
      },
      "test": {
        "alarmNotification": "Otestovat oznámení o eskalaci alarmu",
        "sosNotification": "Otestovat oznámení o eskalaci SOS",
        "event": "Vyvolat testovací událost eskalace",
        "success": "Test eskalace odeslán.",
        "failed": "Test eskalace selhal."
      },
      "history": {
        "alarmScheduled": "Eskalace alarmu naplánována",
        "alarmCancelled": "Eskalace alarmu zrušena",
        "alarmSent": "Eskalace alarmu odeslána",
        "sosScheduled": "Eskalace SOS naplánována",
        "sosCancelled": "Eskalace SOS zrušena",
        "sosSent": "Eskalace SOS odeslána"
      },
      "events": {
        "alarmEscalated": "Alarm eskalován",
        "sosEscalated": "SOS eskalováno"
      },
      "errors": {
        "noTargets": "Zvolte cíle eskalace nebo zapněte událost Home Assistantu.",
        "invalidDelay": "Zpoždění eskalace musí být alespoň 60 sekund.",
        "targetMissing": "Jeden nebo více cílů eskalace již neexistuje."
      },
      "people": "Osoby"
    },
    "settingsSave": {
      "saved": "Uloženo",
      "unsaved": "Neuložených změn: {{count}}",
      "unsaved_one": "Neuložených změn: {{count}}",
      "unsaved_few": "Neuložených změn: {{count}}",
      "saving": "Ukládání…",
      "discard": "Zahodit",
      "retry": "Zkusit znovu",
      "failed": "Uložení selhalo",
      "failedWithReason": "Uložení selhalo: {{reason}}",
      "configLockRequired": "Nutné odemknout",
      "conflict": "Nastavení byla změněna jinde. Před uložením je obnovte a zkontrolujte.",
      "partialFailure": "Některá nastavení se nepodařilo uložit.",
      "reloaded": "Nastavení uložena a obnovena.",
      "noPendingChanges": "Žádné čekající změny",
      "discardConfirm": "Zahodit neuložené změny ({{count}})?",
      "discardConfirm_one": "Zahodit neuložené změny ({{count}})?",
      "discardConfirm_few": "Zahodit neuložené změny ({{count}})?",
      "leaveConfirm": "U některých změn zatím není potvrzeno uložení. Přesto odejít?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivita a historie",
        "description": "Sloučí opakované série PIR nebo pohybu do jedné čitelné relace aktivity v Přehledu, Historii a na Chytré kartě alarmu. Surová diagnostika RF Bridge a vyhodnocování spuštění alarmu zůstávají beze změny.",
        "enabled": {
          "label": "Slučovat opakovanou aktivitu pohybu",
          "description": "Když je zapnuto, opakované události pohybu ze stejného senzoru se zobrazí jako jedna krátká relace místo mnoha duplicitních řádků."
        },
        "viewMode": {
          "label": "Výchozí zobrazení aktivity",
          "description": "Seskupené zobrazení udržuje běžnou historii čitelnou. Surové zobrazení je stále dostupné přes API aktivity s view=raw."
        }
      },
      "viewModes": {
        "grouped": "Seskupené relace",
        "raw": "Surové události"
      },
      "types": {
        "pir": "Pohyb PIR",
        "motion": "Pohyb",
        "door": "Dveře",
        "contact": "Kontakt",
        "window": "Okno",
        "generic": "Obecná aktivita"
      },
      "typeHelp": {
        "pir": "Ve výchozím stavu zapnuto pro běžné série PIR.",
        "motion": "Ve výchozím stavu zapnuto pro události typu pohyb.",
        "door": "Ve výchozím stavu vypnuto, aby historie otevření a zavření zůstala přesná.",
        "contact": "Ve výchozím stavu vypnuto, aby přechody kontaktů zůstaly přesné.",
        "window": "Ve výchozím stavu vypnuto, aby historie otevření a zavření oken zůstala přesná.",
        "generic": "Ve výchozím stavu vypnuto pro neznámou nebo smíšenou aktivitu."
      },
      "fields": {
        "gapSeconds": "Zahájit novou relaci po",
        "gapSecondsHelp": "Pokud stejný senzor znovu hlásí po tomto počtu sekund, zobrazí se jako nový řádek aktivity.",
        "maxSessionSeconds": "Maximální seskupená relace",
        "maxSessionSecondsHelp": "Nejdelší doba, kterou může jedna sloučená relace pokrýt, než další události zahájí novou relaci."
      },
      "sensor": {
        "title": "Slučování aktivity",
        "description": "Přepíše seskupování aktivity jen pro tento senzor. Spuštění alarmu stále okamžitě využívá první událost.",
        "modes": {
          "default": "Použít výchozí systémové",
          "enabled": "Tento senzor vždy seskupovat",
          "disabled": "Tento senzor nikdy neseskupovat"
        }
      },
      "card": {
        "repeatCount": "{{count}} událostí",
        "repeatCount_one": "{{count}} událost",
        "repeatCount_few": "{{count}} události"
      },
      "history": {
        "session": "Relace aktivity",
        "sessionSummary": "Surových událostí: {{count}} během {{seconds}} s",
        "sessionSummary_one": "Surových událostí: {{count}} během {{seconds}} s",
        "sessionSummary_few": "Surových událostí: {{count}} během {{seconds}} s",
        "started": "Zahájeno",
        "ended": "Ukončeno"
      },
      "defaults": {
        "title": "Výchozí pravidlo seskupování",
        "description": "Tyto časy používá každý typ aktivity nastavený na výchozí pravidlo."
      },
      "overrides": {
        "title": "Pravidla podle typu senzoru",
        "description": "Zvolte, které typy aktivity se seskupují. Řádek otevřete jen tehdy, když daný typ potřebuje vlastní časování.",
        "effectiveTiming": "mezera {{gap}} s · max {{max}} s"
      },
      "status": {
        "enabled": "Zapnuto",
        "disabled": "Vypnuto",
        "default": "Používá výchozí",
        "custom": "Vlastní časování"
      },
      "override": {
        "edit": "Upravit",
        "close": "Zavřít",
        "done": "Hotovo",
        "reset": "Obnovit výchozí",
        "policy": "Pravidlo",
        "defaultDescription": "Tento typ používá globální výchozí hodnotu: {{gap}} s před novou relací a maximální délka relace {{max}} s.",
        "disabledDescription": "Tento typ aktivity zůstává přesný a neseskupuje se.",
        "modes": {
          "default": "Použít výchozí",
          "custom": "Vlastní",
          "disabled": "Vypnuto"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Zapnuto",
        "off": "Vypnuto",
        "action": "? Nápověda",
        "open": {
          "sos": "Otevřít SOS / Nátlak",
          "mqtt_manager": "Otevřít MQTT Manager",
          "zones": "Otevřít Zóny",
          "modes": "Otevřít Režimy",
          "system": "Otevřít Systém",
          "devices": "Otevřít Zařízení",
          "sensors": "Otevřít Senzory",
          "alarm_card": "Otevřít Kartu alarmu",
          "esphome_manager": "Otevřít ESPHome Manager",
          "notifications": "Otevřít Oznámení"
        },
        "close": "Zavřít nápovědu",
        "related": "Související nastavení",
        "currentSnapshot": "Souhrn aktuálního nastavení",
        "readOnly": "Tento průvodce je jen ke čtení. Jeho otevření neodesílá ani nezdržuje úpravy nastavení.",
        "contents": "Obsah nápovědy"
      },
      "users": {
        "snapshot": {
          "total": "Uživatelé",
          "lockout": "Uzamčení PIN",
          "enabled": "Zapnutí uživatelé",
          "temporary": "Plány dočasného přístupu"
        },
        "title": "Nápověda k uživatelům",
        "sections": {
          "troubleshooting": {
            "title": "Řešení potíží",
            "bullet1": "PIN zamítnut: ověřte správný PIN uživatele, okno dočasného přístupu a aktuální stav uzamčení.",
            "bullet3": "Chybí otisk prstu nebo RFID: ověřte, že spravované zařízení ESPHome a služba registrace jsou dostupné.",
            "body": "Když je přístup zamítnut, zkontrolujte v tomto pořadí účet, plán, roli, přístupový údaj, čtečku a stav uzamčení.",
            "bullet5": "Neočekávaný přístup: nejprve uživatele vypněte, poté před opětovným zapnutím čehokoli zkontrolujte každý přístupový údaj a nedávnou aktivitu.",
            "bullet2": "Štítek ignorován: ověřte, že registrace byla dokončena, alias je zapnutý a nastavená čtečka přijala nezachované načtení.",
            "bullet4": "Akce zamítnuta po identifikaci: přístupový údaj fungoval, ale role uživatele nebo pravidlo povolených akcí požadovanou akci nepovolilo."
          },
          "testing": {
            "title": "Bezpečné testování přístupu",
            "bullet1": "Ověřte, že je uživatel zapnutý a stav dočasného přístupu je Aktivní nebo Neomezený.",
            "bullet4": "Pokud testovací přístupový údaj nemá zůstat v používání, po ověření jej zrušte.",
            "bullet2": "Zastřežte málo rizikový testovací režim a poté ověřte, že očekávaný uživatel může odstřežit, pokud to jeho role dovoluje.",
            "bullet3": "Testujte vždy jeden přístupový údaj a zkontrolujte aktivitu uživatele nebo diagnostiku pro určenou identitu.",
            "warning": "Chování uzamčení, nátlaku ani SOS netestujte, aniž byste upozornili ostatní osoby, které mohou dostat nouzová oznámení.",
            "body": "Nové uživatele a přístupové údaje testujte při odstřeženém alarmu a když je dostupný jiný způsob odstřežení řízený správcem."
          },
          "roles": {
            "title": "Role a oprávnění",
            "bullet2": "Uživatel: zastřežuje a odstřežuje schválenými cestami ovládání RUBISE.",
            "body": "Role Správce, Uživatel a Host mají záměrně různá oprávnění. Profily správců mohou měnit každé nastavení a otevřít konfiguraci z aplikace. Pro běžné používání přiřaďte profil Uživatel.",
            "warning": "Zvolte nejméně výkonnou roli, která stále podporuje běžný denní režim osoby.",
            "bullet1": "Správce: zastřežuje, odstřežuje, mění PINy a nastavuje chráněné časování.",
            "bullet3": "Host: pouze zastřežuje. Host nemůže odstřežit, dokud roli nebo implementaci nezmění budoucí výslovné pravidlo.",
            "example": "Příklad: člen domácnosti, který alarm běžně ovládá, používá Uživatel. Krátkodobý návštěvník, který má jen zabezpečit objekt, může použít Host."
          },
          "examples": {
            "title": "Běžné vzory nastavení",
            "bullet3": "Krátká návštěva: role Host s omezeným oknem dočasného přístupu.",
            "body": "Přístup budujte kolem lidí a odpovědností, nikoli kolem zařízení.",
            "bullet1": "Hlavní obyvatel: role Uživatel, jedinečný PIN a volitelný osobní štítek nebo otisk prstu.",
            "bullet2": "Správce systému: role Správce se silným PIN používaným jen pro chráněnou konfiguraci.",
            "bullet4": "Ztracený štítek: zrušte nebo smažte tento alias a zaregistrujte náhradní, aniž byste měnili PIN uživatele.",
            "example": "Když se ztratí jeden přístupový údaj, odstraňte jen jej, pokud nemá skončit veškerý přístup dané osoby."
          },
          "temporary": {
            "title": "Dočasný a vypršející přístup",
            "bullet2": "Při zapnutí dočasného přístupu je nutný čas konce.",
            "bullet3": "Volitelná oznámení o začátku, blížícím se vypršení a vypršení používají běžné směrování oznámení.",
            "bullet1": "Časy se ukládají bezpečně a zobrazují se podle nastavené časové zóny Home Assistantu a formátu hodin RUBISE.",
            "example": "Příklad: vytvořte Hosta, jehož přístup začne před plánovanou návštěvou a krátce po ní vyprší. Přístupový údaj otestujte, když je okno aktivní.",
            "body": "Dočasný přístup přidá uživateli okno začátku a konce, aniž by vytvářel samostatný systém alarmu. Před oknem je přístup naplánován, během něj přístupové údaje fungují normálně, po něm je oprávnění zamítnuto."
          },
          "overview": {
            "title": "Jak fungují uživatelé a oprávnění",
            "bullet1": "Používejte jednoho uživatele na osobu, aby aktivita a rozhodnutí o přístupu zůstaly srozumitelné.",
            "bullet3": "Změny chráněných nastavení uživatelů se řídí stávajícím pravidlem Zámku konfigurace.",
            "bullet2": "Používejte popisné názvy, ale nikdy nevkládejte do názvu ani popisku PIN nebo surovou hodnotu přístupového údaje.",
            "body2": "Vypnutím uživatele se zamítnou všechny jeho přístupové údaje. Přístupový údaj nikdy nedává víc oprávnění, než má jeho vlastník.",
            "body": "Uživatel RUBISE představuje jednu osobu nebo přístupovou identitu. Role určuje, které akce alarmu jsou povoleny, zatímco každý PIN, štítek, přístupový údaj RFID nebo otisk prstu prokazuje, který uživatel o akci žádá."
          },
          "lockout": {
            "title": "Uzamčení PIN a chybné pokusy",
            "bullet3": "Zamítnutí čtečkou přístupových údajů se vede odděleně od počítání selhání PIN.",
            "bullet1": "Úspěšné ověření PIN vynuluje nashromážděný stav eskalace uzamčení.",
            "bullet2": "Prázdné nebo neplatné číselné hodnoty se zamítnou místo tichého nahrazení uložených hodnot.",
            "warning": "Nevypínejte uzamčení jen kvůli snazšímu testování. Použijte vyhrazeného testovacího uživatele a místo toho ověřte uložený PIN.",
            "body": "Uzamčení PIN zpomaluje opakované chybné pokusy o zadání PIN. Po dosažení nastaveného počtu selhání RUBISE zablokuje ověřování PIN na počáteční dobu; další uzamčení se podle násobitele eskalace prodlužují."
          },
          "credentials": {
            "title": "PINy, štítky, RFID a otisky prstů",
            "bullet2": "Registrace RFID a otisků prstů používá vybraný spravovaný panel ESPHome, pokud je podporován.",
            "warning": "Než přijmete nový přístupový údaj, ověřte čtečku a uživatele zobrazené v panelu registrace.",
            "bullet1": "Registrace štítku vyžaduje očekávanou čtečku a odpovídající ověřovací načtení před potvrzením.",
            "bullet3": "Vypnutí nebo zrušení jednoho přístupového údaje automaticky nevypne uživatele ani jeho další přístupové údaje.",
            "bullet4": "Neznámé čtečky, neznámé přístupové údaje a zamítnutá zachovaná načtení MQTT se nepočítají jako chybné pokusy o PIN.",
            "example": "Příklad: jeden uživatel může mít PIN pro klávesnici a alias štítku pro nástěnnou čtečku. Obojí vede ke stejným oprávněním a stejné identitě aktivity uživatele.",
            "body": "PIN ověřuje RUBISE a po uložení se nikdy nezobrazuje. Štítky a hardwarové přístupové údaje se ukládají jako chráněné identity nebo maskované aliasy, nikoli jako surové hodnoty."
          }
        },
        "intro": "Pochopte role, PINy, dočasný přístup a přístupové údaje, které identifikují osoby v RUBISE Home Alarm.",
        "safetyNote": "Přístupové údaje opravňují k akcím alarmu. Když má přístup skončit, okamžitě vypněte účet nebo přístupový údaj; nesdílejte PINy správců."
      },
      "modes": {
        "title": "Nápověda k režimům",
        "snapshot": {
          "zones": "Pojmenované zóny",
          "enabled": "Zapnuté režimy",
          "sensors": "Známé senzory",
          "total": "Podporované režimy"
        },
        "sections": {
          "troubleshooting": {
            "title": "Řešení potíží",
            "bullet3": "Nesprávné zpoždění: nejprve zkontrolujte přepsání pro jednotlivou zónu a až poté zpoždění vstupu platné pro celý režim.",
            "bullet5": "Nová zóna je neočekávaně aktivní: uložte výslovné nastavení zóny v každém dotčeném režimu.",
            "body": "Když se režim chová neočekávaně, porovnejte vrstvy senzoru, zóny, vyloučení a časování.",
            "bullet4": "Alarm se neočekávaně obnovil: zkontrolujte, zda je zapnuté automatické obnovení po spuštění, a jeho dobu.",
            "bullet1": "Chybějící režim: ověřte, že je zapnutý; skryté vypnuté režimy mohou být navíc vyloučeny nastavením rozhraní.",
            "bullet2": "Senzor nespustil alarm: ověřte, že je senzor zapnutý, není jen pro upozornění, není vyloučen a je v aktivní zóně."
          },
          "testing": {
            "title": "Bezpečné vyzkoušení režimu",
            "bullet4": "Odstřežte během zpoždění vstupu a ověřte, že nenásleduje žádná událost Spuštěn alarm.",
            "bullet1": "Ověřte, že je režim zapnutý, a poznamenejte si jeho zpoždění odchodu, vstupu a zpoždění jednotlivých zón.",
            "warning": "Upozorněte členy domácnosti a při požadované tiché zkoušce vypněte akce sirén.",
            "body": "Použijte řízený postup s dostupnými oznámeními a známým přístupovým údajem pro odstřežení.",
            "bullet2": "Zastřežte režim a ověřte, že odpočet Zastřežování skončí dříve, než se zobrazí chráněný stav.",
            "bullet3": "Aktivujte jeden senzor z každé aktivní zóny a ověřte očekávané chování Čeká nebo Spuštěn alarm.",
            "bullet5": "V Historii alarmu a Historii oznámení zkontrolujte samostatné události životního cyklu zpoždění vstupu a spuštění."
          },
          "overview": {
            "title": "Co řídí režim zastřežení",
            "bullet1": "Vypnuté režimy zůstávají nastavené, ale nemohou zahájit nové zastřežení.",
            "bullet3": "Už zastřežený alarm je třeba odstřežit, než lze zvolit jiný režim.",
            "bullet2": "Nulové zpoždění odchodu zastřeží okamžitě; kladné zpoždění nejprve přejde do stavu Zastřežování.",
            "body2": "Stabilní technický klíč režimu se při úpravě zobrazovaného názvu nemění, takže automatizace a uložené odkazy zůstávají kompatibilní.",
            "body": "Režim zastřežení je uložená ochranná politika. Řídí, zda je režim dostupný, jeho zobrazovaný název, které zóny se účastní, které senzory jsou vyloučeny a jak se chová časování odchodu, vstupu a spuštění."
          },
          "zones": {
            "title": "Zóny a vyloučení senzorů",
            "bullet4": "Vyloučení senzoru přepíše jeho aktivní zónu pro tento režim.",
            "bullet3": "Vypnutí zóny zabrání jejím senzorům spustit tento režim.",
            "bullet2": "Nepřiřazeno je skutečná skupina politiky pro senzory, které nejsou v pojmenované zóně.",
            "bullet1": "Zóna, která ještě není uložena ve starší konfiguraci režimu, se ve výchozím nastavení považuje za aktivní.",
            "warning": "Po přidání, přesunutí, přejmenování nebo smazání zón otevřete každý zapnutý režim a ověřte členství v zónách a zpoždění.",
            "body": "Zóny jsou široké ochranné skupiny. Vyloučení senzorů jsou úzké výjimky uvnitř jednoho režimu. Zóny používejte pro běžnou strukturu a vyloučení jen pro záměrné rozdíly u jednotlivých senzorů."
          },
          "examples": {
            "title": "Příklady režimů a okrajové případy",
            "bullet3": "Noc: vybrané senzory pohybu v přízemí vyloučeny, zatímco vnější otvory zůstávají aktivní.",
            "bullet1": "Doma: vstupy a obvod aktivní, pohyb uvnitř neaktivní, vstupní dveře se zpožděním.",
            "bullet2": "Pryč: vstupy, obvod i interiér aktivní, s dostatečným časem na bezpečný odchod.",
            "body": "Každý režim berte jako samostatný kontrolní seznam a nepředpokládejte, že jeden režim přebírá nastavení jiného.",
            "bullet4": "Otevřený senzor při zastřežení: běžná kontrola zastřežení může tento stav zablokovat nebo ohlásit podle aktuální politiky.",
            "example": "Senzor přesunutý do nové zóny se může stát aktivním v režimech, kde pro tuto zónu ještě není uloženo žádné nastavení. Zkontrolujte režim a nespoléhejte na původní přiřazení zóny."
          },
          "evaluation": {
            "title": "Jak se vyhodnocují události senzorů",
            "bullet2": "Senzor uvedený ve vyloučeních režimu je pro tento režim ignorován.",
            "bullet1": "Spravovaný senzor musí být zapnutý a způsobilý ke spuštění alarmu.",
            "bullet5": "Duplicitní nebo pozdější událost nemůže obejít kanonická pravidla stavu alarmu.",
            "bullet3": "Pojmenovaná zóna senzoru, nebo Nepřiřazeno, pokud ji nemá, musí být v režimu aktivní.",
            "bullet4": "Použije se přepsání časování zóny; jinak se použije typ spuštění režimu a zpoždění vstupu.",
            "body": "RUBISE vyhodnocuje událost spravovaného senzoru v pevném pořadí, než zahájí zpoždění vstupu nebo spuštění.",
            "example": "Příklad: zapnutý senzor dveří v aktivní zóně Vstup s vlastním zpožděním zóny 30 sekund přejde do stavu Čeká na 30 sekund, i když je výchozí hodnota režimu okamžitě."
          },
          "settings": {
            "title": "Názvy, zpoždění a chování spuštění",
            "bullet1": "Okamžité spuštění nepoužívá u dotčené zóny žádné varování při vstupu.",
            "bullet3": "Při vypnutém automatickém obnovení zůstává stav Spuštěn alarm aktivní až do oprávněného odstřežení.",
            "bullet4": "Časování pro jednotlivé zóny může použít výchozí hodnotu režimu, vynutit okamžité chování nebo určit vlastní zpoždění.",
            "bullet2": "Chování se zpožděním vstupu začíná stavem Čeká a spustí alarm, jen pokud není včas odstřežen.",
            "warning": "Krátké zpoždění vstupu zkracuje dobu na reakci. Dlouhé zpoždění ponechává více času, než se alarm plně spustí.",
            "body": "Zpoždění odchodu určuje, jak dlouho zastřežování čeká. Zpoždění vstupu určuje varovnou dobu, než se chráněná událost změní ve spuštění. Doba spuštění alarmu platí jen tehdy, když je zapnuté automatické obnovení po spuštění."
          },
          "types": {
            "title": "Doma, Pryč, Noc, Dovolená a Vlastní vyřazení",
            "bullet3": "Zastřežit noc lze přizpůsobit pro ložnice a noční chování při vstupu.",
            "warning": "Názvy režimů jsou jen orientační. Zkontrolujte aktivní zóny zobrazené na kartě každého režimu.",
            "bullet4": "Zastřežit dovolenou může používat přísnější nebo dlouhodobější ochranu prázdného objektu.",
            "bullet1": "Zastřežit doma obvykle chrání vstupy a obvodové senzory, zatímco lidé zůstávají uvnitř.",
            "bullet5": "Zastřežit s vlastním vyřazením je další výslovná politika, nikoli automatická dočasná výjimka.",
            "bullet2": "Zastřežit pryč obvykle zahrnuje kromě vstupů a obvodových senzorů také senzory pohybu uvnitř.",
            "body": "RUBISE podporuje pět stabilních režimů: Zastřežit doma, Zastřežit pryč, Zastřežit noc, Zastřežit dovolenou a Zastřežit s vlastním vyřazením. Jejich názvy popisují zamýšlené použití, ale skutečná ochrana vychází z vaší uložené konfigurace zón a časování."
          }
        },
        "intro": "Zjistěte, jak každý režim zastřežení vybírá zóny, zpoždění a výjimky senzorů dříve, než se může alarm spustit.",
        "safetyNote": "Změny režimů ovlivňují budoucí zastřežení a rozhodování o spuštění. Změny vyzkoušejte při odstřeženém systému a než se na ně spolehnete, ověřte každý chráněný vstup."
      },
      "zones": {
        "title": "Nápověda k Zónám",
        "snapshot": {
          "named": "Pojmenované zóny",
          "empty": "Prázdné zóny",
          "assigned": "Přiřazené senzory",
          "unassigned": "Nepřiřazené senzory"
        },
        "sections": {
          "overview": {
            "title": "K čemu zóny slouží",
            "bullet2": "Zóna může být prázdná, zatímco se zařízení plánují nebo vyměňují.",
            "bullet3": "Upozornění senzorů a zdroje jen pro upozornění jsou oddělené od běžného vyhodnocování spuštění zóny.",
            "body2": "Názvy zón jsou pro lidi; RUBISE při přejmenování existující zóny zachovává stabilní interní klíč zóny.",
            "bullet1": "Používejte zóny odpovídající chování ochrany, například Vstup, Obvod, Interiér nebo podlaží či oblast.",
            "body": "Zóna seskupuje spravované senzory alarmu, aby každý režim mohl skupinu zapnout a použít jednu politiku časování. Senzor může patřit do více pojmenovaných zón."
          },
          "troubleshooting": {
            "title": "Řešení potíží",
            "bullet1": "Chybějící senzor: před přiřazením ověřte, že existuje a je zapnutý v Senzorech.",
            "bullet5": "Zdánlivě duplicitní názvy: před změnou členství porovnejte ID spravovaných senzorů v Senzorech.",
            "bullet3": "Smazaná zóna stále ovlivňuje souhrn režimu: otevřete a uložte režim, aby se odstranily nebo nahradily zastaralé odkazy na časování.",
            "bullet4": "Senzor spouští alarm, ačkoli se považoval za nechráněný: zkontrolujte politiku cílové zóny nebo skupiny Nepřiřazeno a vyloučení v režimu.",
            "bullet2": "Senzor se objevuje ve více politikách: zkontrolujte všechna jeho členství v běžných zónách a aktivní zóny v aktuálním režimu.",
            "body": "Když se senzor řídí nesprávnou politikou, začněte jeho ID spravovaného senzoru, zkontrolujte každou běžnou zónu, která ho obsahuje, a poté ověřte, které z těchto zón jsou v režimu aktivní."
          },
          "unassigned": {
            "title": "Nepřiřazené senzory",
            "bullet1": "Každý režim může skupinu Nepřiřazeno chránit nebo ignorovat nezávisle.",
            "bullet2": "Po smazání pojmenované zóny se její senzory bez další zóny automaticky přesunou do Nepřiřazeno.",
            "bullet3": "Nové senzory zůstávají Nepřiřazeno, dokud je záměrně nezařadíte do pojmenované zóny.",
            "warning": "Nepředpokládejte, že nepřiřazený senzor je ignorován. Výchozí politika režimu může skupinu Nepřiřazeno chránit.",
            "body": "Nepřiřazeno je vypočtená skupina spravovaných senzorů, které nepatří do žádné pojmenované zóny. Není to uložená zóna, kterou lze přejmenovat nebo smazat."
          },
          "testing": {
            "title": "Bezpečné zkoušení změn zón",
            "bullet1": "Rozbalte každou zónu a ověřte, že obsahuje senzory, které v ní čekáte.",
            "bullet3": "Otevřete každý zapnutý režim a ověřte aktivní zóny a zpoždění jednotlivých zón.",
            "bullet2": "V seznamu Nepřiřazeno zkontrolujte senzory přesunuté smazáním nebo neúplnou úpravou.",
            "bullet4": "Zastřežte řízený zkušební režim a aktivujte jeden reprezentativní senzor v každé změněné zóně.",
            "bullet5": "Ověřte očekávané zpoždění vstupu nebo okamžité spuštění a poté odstřežte pomocí oprávněného přístupového údaje.",
            "body": "Po úpravě zón ověřte výslednou politiku na stránkách Zóny i Režimy, než začnete alarm běžně zastřežovat."
          },
          "membership": {
            "title": "Přidání, přejmenování, přesun a smazání",
            "bullet3": "Smazáním se odstraní pojmenovaná zóna. Senzory bez další zóny budou Nepřiřazeno.",
            "bullet1": "Přejmenování zachová stávající interní klíč zóny i členství senzorů.",
            "bullet4": "Smazání zóny nesmaže její senzory ani historii jejich aktivity.",
            "bullet2": "Přesunutím senzoru se mění, jaká politika zóny a zpoždění zóny se použijí na budoucí události.",
            "warning": "Současné smazání automaticky nepřepíše všechny uložené odkazy na zpoždění v režimech. Po smazání zkontrolujte a uložte dotčené režimy.",
            "body": "Přidáním nebo úpravou zóny určíte, které senzory obsahuje. Vybrané senzory zůstanou i v ostatních pojmenovaných zónách, do kterých patří."
          },
          "modeImpact": {
            "title": "Jak změny zón ovlivňují režimy",
            "bullet3": "Přejmenovaná zóna si zachová svou politiku, protože interní klíč se nezměnil.",
            "bullet2": "Nově vytvořená zóna bez výslovného nastavení ve starším režimu se považuje za aktivní.",
            "bullet4": "Smazaná zóna zmizí z rozhraní Zón; její senzory bez další zóny se řídí politikou Nepřiřazeno.",
            "bullet1": "Senzor přesunutý do jiné zóny se okamžitě řídí politikou režimu cílové zóny.",
            "example": "Příklad: přesunutím vnitřního senzoru pohybu do zóny Vstup může senzor v režimu Pryč získat zpoždění vstupu, pokud má Vstup přepsání se zpožděním.",
            "body": "Režimy ukládají volby aktivních zón a volitelná zpoždění podle stabilního klíče zóny. Změna členství proto může změnit ochranu, aniž by se změnila samotná karta režimu."
          },
          "behavior": {
            "title": "Vždy aktivní a potvrzení dvěma senzory",
            "body": "Každá zóna má dvě volitelná chování v části Chování zóny v dialogu zóny.",
            "bullet1": "Vždy aktivní (24 hodin): senzory zóny spustí alarm okamžitě v každém stavu, včetně Odstřeženo a během zpoždění odchodu nebo vstupu. Žádný režim, výjimka ani vyřazení otevřeného senzoru je nemůže umlčet.",
            "bullet2": "Vždy aktivní použijte pro senzory plynu, vody nebo sabotáže, které musí spustit sirénu. Bez toho tyto senzory při odstřeženém alarmu pouze odešlou své Upozornění senzoru.",
            "bullet3": "Vyžaduje druhý senzor: jediné sepnutí alarm nespustí. V časovém okně (10 až 600 sekund) musí sepnout i jiný senzor ve stejné zóně. Nepotvrzené sepnutí se pouze zaznamená do historie.",
            "bullet4": "Potvrzení vyžaduje alespoň dva senzory a nelze ho kombinovat s Vždy aktivní. Senzor, který je také v zóně bez potvrzení, stále spouští alarm sám.",
            "warning": "Zóna Vždy aktivní spustí alarm ve dne v noci, i když jste doma a alarm je odstřežen. Jediný dveřní kontakt v zóně s potvrzením alarm nikdy nespustí sám."
          },
          "examples": {
            "title": "Praktická rozložení a okrajové případy",
            "bullet1": "Vstup: dveře používané při běžném příchodu, často se zpožděním vstupu.",
            "bullet2": "Obvod: okna a vnější otvory, které mohou spustit alarm okamžitě.",
            "bullet3": "Interiér: senzory pohybu, které bývají aktivní v režimu Pryč a neaktivní v režimu Doma.",
            "bullet4": "Nepřiřazeno: dočasné místo, které je třeba přesto zkontrolovat v každém režimu.",
            "body": "Dávejte přednost malému počtu zón zaměřených na chování před mnoha místnostmi s totožnými politikami.",
            "example": "Pokud jedno okno potřebuje jiné chování než zbytek Obvodu, použijte vyloučení senzoru v režimu nebo samostatnou zónu, jen pokud je rozdíl záměrný a udržovaný."
          }
        },
        "intro": "Uspořádejte spravované senzory do pojmenovaných ochranných skupin a seznamte se s tím, jak změny zón ovlivňují režimy zastřežení.",
        "safetyNote": "Zóny uspořádávají rozhodování alarmu; nenahrazují zapnutí senzorů, vyloučení v režimech ani časování jednotlivých režimů.",
        "modeReviewWarning": "Důležité: po jakékoli změně členství v zóně, přejmenování nebo smazání zkontrolujte každý zapnutý režim. Politika nové nebo nepřiřazené zóny může být ve výchozím stavu aktivní a odkazy na časování smazaných zón mohou v uložených datech režimu zůstat, dokud režim neaktualizujete."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Informace",
          "warning": "Varování",
          "critical": "Kritická",
          "emergency": "Nouzová"
        },
        "snapshot": {
          "total": "Pravidla",
          "enabled": "Zapnutá pravidla",
          "recent": "Nedávná upozornění",
          "disabled": "Vypnutá pravidla",
          "scheduled": "Plánovaná pravidla",
          "severity": "Výchozí závažnost"
        },
        "related": {
          "rules": "Otevřít Pravidla",
          "zones": "Otevřít Zóny",
          "sensors": "Otevřít Senzory",
          "recent": "Otevřít Nedávná upozornění",
          "notifications": "Otevřít Oznámení",
          "settings": "Otevřít nastavení Upozornění senzorů",
          "messageEditor": "Otevřít Editor zpráv",
          "history": "Otevřít Historii oznámení"
        },
        "sections": {
          "tutorials": {
            "title": "12. Návody",
            "bullet1": "Ověřte, že se Zkouška objeví v Historii oznámení.",
            "bullet3": "Zopakujte aktivaci během prodlevy a ověřte, že se druhé upozornění neodešle.",
            "bullet4": "Použijte krátké dočasné okno plánu a ověřte chování uvnitř okna i mimo něj.",
            "bullet2": "Ověřte, že se skutečná aktivace objeví v Historii oznámení i v Nedávných upozorněních.",
            "example": "U kontaktu schránky zvolte zdroj kontaktu, závažnost Informace, Vždy, jedno osobní zařízení a vypnuté oznámení o návratu do normálu.",
            "body": "Začněte jedním málo rizikovým zdrojem a jedním známým zařízením. Uložte pravidlo Vždy aktivní se závažností Informace a krátkou prodlevou, použijte Vyzkoušet a poté proveďte jednu skutečnou aktivaci při odstřeženém alarmu."
          },
          "edgeCases": {
            "title": "14. Okrajové případy",
            "bullet1": "Vypnuté nebo nedostupné zdroje nevyvolají upozornění ani nezmění stav alarmu.",
            "bullet2": "Změny členství v zónách se projeví za běhu; prázdné nebo smazané zóny se nemohou spustit.",
            "bullet3": "Smazaný cíl nebo prázdná skupina může nechat bez zapnutého cíle, takže se neuvádí žádné odeslání.",
            "warning": "Zastřežený alarm může stejný zdroj nezávisle zpracovat podle běžné politiky režimu.",
            "bullet4": "Selhání oznámení nikdy nezmění stav alarmu a ostatní určená zařízení se i nadále zkouší postupně.",
            "bullet5": "Pravidla, nastavení, Nedávná upozornění a časová razítka prodlevy jsou uložena v úložišti Upozornění senzorů; čištění podle doby uchování se stále uplatňuje.",
            "body": "Spravované události se vyhodnocují jako aktivita; výslovné neaktivní události a neaktivní stavy se ignorují. Binární senzory Home Assistant se spouštějí jen při skutečném přechodu z neaktivní hodnoty na nastavenou aktivní hodnotu, nikoli průběžně, dokud jsou aktivní."
          },
          "events": {
            "title": "11. Události Home Assistant",
            "warning": "Vyhněte se smyčkám automatizací, které opakovaně mění stejný zdroj. Přidejte podmínky a vhodnou prodlevu.",
            "bullet2": "Je určena pro pokročilé automatizace Home Assistant. Chcete-li spouštět akce přímo z RUBISE, propojte pravidlo s Reakcí alarmu; Upozornění senzorů žádné jiné akce neprovádějí.",
            "bullet1": "Událost obsahuje očištěná metadata pravidla, zdroje, senzoru, zóny, závažnosti, plánu a cíle, pokud jsou k dispozici.",
            "body": "Když je zapnuté globální publikování událostí a volba události u pravidla, RUBISE po zaznamenání způsobilého upozornění spustí událost rubise_home_alarm_sensor_alert."
          },
          "uses": {
            "title": "13. Typická použití",
            "bullet4": "Brána: kontakt, Vždy, prodleva 30 sekund.",
            "bullet3": "Skříňka s léky: kontakt, Vždy, zařízení pečovatele, Varování.",
            "bullet1": "Zadní kůlna: pohyb, Vždy, zařízení majitele, Varování, prodleva 5 minut.",
            "bullet2": "Samostatná garáž: zóna, 22:00-07:00, skupina zabezpečení, Varování, prodleva 2 minuty.",
            "bullet5": "Dveře mrazáku: šablonový binární senzor, který se aktivuje až po požadované době otevření.",
            "body": "Zvolte závažnost a prodlevu podle ceny opakované aktivity, nikoli podle důležitosti názvu místnosti."
          },
          "recent": {
            "title": "9. Nedávná upozornění",
            "bullet1": "Není to Historie alarmu, Historie oznámení ani trvalé auditní úložiště.",
            "bullet2": "Počet dnů uchování a maximální počet záznamů se řídí v Nastavení a čistí se automaticky.",
            "bullet3": "Vymazat Nedávná upozornění odstraní jen tento seznam, nikoli pravidla, senzory, časová razítka prodlevy, Historii alarmu ani Historii oznámení.",
            "body": "Nedávná upozornění jsou krátký běhový seznam skutečných spuštění Upozornění senzorů, která prošla shodou zdroje, plánem, prodlevou a určením cílů. Může zobrazit pravidlo, zdroj, zónu, závažnost, souhrn cílů a čas."
          },
          "testing": {
            "title": "15. Bezpečné zkoušení",
            "bullet1": "Použijte jedno zkušební zařízení a závažnost Informace nebo Varování.",
            "bullet4": "Vyzkoušejte noční plán poblíž jeho začátku, půlnoci a konce.",
            "bullet3": "Zopakujte uvnitř prodlevy i po jejím uplynutí a ověřte hranice potlačení.",
            "bullet2": "Při odstřeženém alarmu aktivujte zdroj a ověřte, že hlavní alarm zůstává Odstřeženo.",
            "bullet5": "Součinnost se zastřeženým alarmem zkoušejte až po kontrole sirén, eskalací, reakcí a spolehlivého způsobu odstřežení.",
            "warning": "Před zkoušením chování Kritická, Nouzová nebo zastřeženého alarmu upozorněte lidi, kteří mohou dostat bezpečnostní oznámení.",
            "body": "Nejprve vyzkoušejte směrování, poté skutečnou aktivaci, prodlevu, plán a nakonec součinnost s alarmem v řízeném prostředí."
          },
          "creating": {
            "title": "4. Vytvoření pravidla",
            "bullet2": "Zvolte závažnost Informace, Varování, Kritická nebo Nouzová.",
            "bullet1": "Vyberte jedno nebo více zapnutých zařízení nebo skupin pro oznámení.",
            "bullet3": "Zvolte Vždy, Podle plánu nebo Vypnuto a nastavte prodlevu mezi upozorněními.",
            "bullet4": "Volitelné ovládací prvky zahrnují událost Home Assistant a umístění jen pro upozornění, pokud je typ zdroje podporuje.",
            "bullet5": "Uložte a poté pomocí Vyzkoušet ověřte směrování a vykreslení zprávy bez simulace změny stavu senzoru.",
            "example": "Jasný název, například Aktivita u zadní kůlny, se diagnostikuje snáze než model zařízení nebo interní ID entity.",
            "body": "Otevřete Pravidla, zvolte Přidat pravidlo upozornění, pojmenujte ho podle účelu, poté vyberte Spravovaný senzor, Binární senzor Home Assistant nebo Zónu a zvolte přesné zdroje."
          },
          "troubleshooting": {
            "title": "16. Řešení potíží",
            "bullet4": "Nesprávný čas: ověřte časové pásmo Home Assistant, jeho nastavení 12/24 hodin a den začátku nočního okna.",
            "bullet5": "Pravidlo zóny přestalo fungovat: ověřte, že zóna stále existuje a obsahuje zapnuté senzory.",
            "bullet2": "Žádný záznam v Nedávných: událost neprošla shodou, plánem, prodlevou nebo určením cílů.",
            "bullet6": "Chybí událost HA: zapněte globální události Upozornění senzorů i volbu události u pravidla.",
            "bullet1": "Záznam v Nedávných je, ale telefon oznámení nedostal: zkontrolujte Historii oznámení a chování odesílání zařízení.",
            "bullet3": "Příliš mnoho upozornění: prodlužte prodlevu, zúžte plán nebo použijte šablonový binární senzor s ohledem na dobu trvání.",
            "body": "Pokud Vyzkoušet funguje, ale skutečná aktivita ne, zkontrolujte v tomto pořadí globální zapnutí, pravidlo, přechod stavu zdroje, plán, prodlevu, zapnutí zdroje, aktuální členství v zóně a dostupnost cíle."
          },
          "alertOnly": {
            "title": "8. Senzory jen pro upozornění",
            "bullet3": "Přesunutím senzoru se změní jeho běžné chování v režimech a zónách.",
            "bullet1": "Režim jen upozornění je volba uspořádání senzorů, nikoli přepínač oznámení.",
            "warning": "Před potvrzením přesunu do režimu jen upozornění zkontrolujte Režimy a členství v zónách.",
            "bullet2": "Nevztahuje se na pravidla binárních senzorů Home Assistant ani přímo na pravidla zón.",
            "body": "Podporovaná pravidla spravovaných senzorů mohou přesunout senzory do vyhrazené oblasti jen pro upozornění. Senzor zůstává zapnutý pro Upozornění senzorů, ale prostřednictvím tohoto přiřazení k zóně nespouští hlavní alarm."
          },
          "targets": {
            "title": "5. Cíle a závažnost",
            "bullet1": "Informace se hodí pro běžnou aktivitu.",
            "bullet2": "Varování je pro aktivitu, která vyžaduje pozornost.",
            "bullet3": "Kritická a Nouzová mohou zvolit silnější chování zařízení a je třeba je používat záměrně.",
            "bullet4": "Historie oznámení zaznamenává skutečné pokusy o odeslání na jednotlivá zařízení; Nedávná upozornění jsou jen seznam spuštění Upozornění senzorů.",
            "warning": "Běžný pohyb se závažností Kritická nebo Nouzová může vyvolat zvuk nebo vynucení hlasitosti nastavené pro dané zařízení.",
            "body": "Pravidlo převede vybrané skupiny a zařízení na aktuálně zapnutá zařízení pro oznámení. Skupiny používají své aktuální členství. Pokud se nezíská žádný zapnutý cíl, RUBISE nic neodešle ani nevytvoří úspěšný záznam v Nedávných upozorněních."
          },
          "overview": {
            "title": "1. Co Upozornění senzorů dělají",
            "bullet1": "Alarm nezastřeží ani neodstřeží.",
            "bullet2": "Nepřecházejí do stavu Zpoždění vstupu ani Spuštěn alarm.",
            "bullet3": "Neaktivují sirény, reakce alarmu ani Recepty.",
            "bullet4": "Nastavení odeslání zařízení pro oznámení a chování Editoru zpráv platí i nadále.",
            "body2": "Po pokusu o skutečné odeslání RUBISE uloží očištěný záznam v Nedávných upozorněních a může spustit volitelnou událost Home Assistant.",
            "example": "Upozornění senzorů použijte pro kůlnu, bránu, schránku, skříňku, mrazák, dílnu, sklad nebo jinou aktivitu, o které chcete vědět, aniž by se považovala za vloupání.",
            "body": "Upozornění senzorů vás informují, když se vybrané binární zdroje aktivity stanou aktivními, i když je RUBISE Home Alarm odstřežen. Odpovídající pravidlo před odesláním zkontroluje svůj plán, prodlevu pro jednotlivé zdroje a zapnuté cíle oznámení."
          },
          "sources": {
            "title": "3. Zdroje a typy pravidel",
            "bullet2": "Pravidla zón ukládají ID zón a aktuální členství zjišťují za běhu.",
            "bullet3": "Přesunutím senzoru do vybrané zóny nebo z ní se změní, co jeho pravidlo zóny sleduje.",
            "bullet4": "Prázdná, smazaná nebo neplatná zóna nemůže vyvolat upozornění a vyžaduje kontrolu konfigurace.",
            "bullet1": "Číselné entity se přímo nesledují; nejprve vytvořte v Home Assistant prahový nebo šablonový binární senzor.",
            "example": "Teplota mrazáku nad limitem: číselný senzor -> prahový binární senzor Home Assistant -> pravidlo Upozornění senzoru.",
            "body": "Pravidla spravovaných senzorů sledují zdroje spravované RUBISE, včetně podporovaných senzorů RF Bridge, MQTT, ESPHome, Home Assistant a vlastních senzorů. Pravidla binárních senzorů Home Assistant sledují vybrané entity binary_sensor. Pravidla zón sledují aktuální členy vybraných zón RUBISE."
          },
          "settings": {
            "title": "10. Nastavení Upozornění senzorů",
            "bullet2": "Výchozí hodnoty doplňují nové nebo neúplné hodnoty pravidel; nemění hlavní režimy alarmu.",
            "bullet3": "Tato nastavení nemění zpoždění vstupu, připomínky spuštění, sirény ani pravidla oznámení alarmu.",
            "bullet1": "Cíle, závažnost, prodleva, plán a nastavení událostí specifické pro pravidlo mají přednost, pokud jsou uloženy.",
            "body": "Nastavení obsahuje výchozí hodnoty Upozornění senzorů a limity běhového seznamu: výchozí skupinu, závažnost, prodlevu, automatický čas Home Assistant, politiku událostí Home Assistant a uchování a maximální počet záznamů Nedávných upozornění."
          },
          "schedules": {
            "title": "6. Plány a časová okna",
            "example": "Samostatná garáž: pracovní dny 22:00-06:00 a víkendy 23:00-08:00.",
            "bullet1": "Více oken může pokrýt různá období pracovních dnů a víkendů.",
            "bullet3": "Změny letního času se řídí daty časového pásma poskytnutými Home Assistant.",
            "bullet2": "Automaticky se používá aktuální časové pásmo Home Assistant; neplatné časové pásmo platformy se za běhu bezpečně nahradí UTC.",
            "body2": "Noční okno, například pondělí 22:00 až 06:00, začíná v pondělí večer a pokračuje do úterního rána. Vybraný den je den začátku.",
            "body": "Vždy povoluje aktivitu kdykoli. Podle plánu povoluje aktivitu jen uvnitř jednoho z uložených oken. Vypnuto pravidlo zachová, ale nikdy ho nenechá spustit."
          },
          "limits": {
            "title": "17. Omezení a automatizace Home Assistant",
            "bullet2": "Pro libovolné služby, skripty, opakování, větvení nebo ovládání zařízení použijte automatizace Home Assistant.",
            "bullet3": "Pro stav vloupání, zpoždění vstupu, sirény, reakce, připomínky a eskalaci použijte hlavní alarm.",
            "bullet1": "Pro číselné hodnoty, doby trvání nebo složené podmínky použijte prahový nebo šablonový binární senzor Home Assistant.",
            "bullet4": "Upozornění senzorů ponechte pro stručný přehled o aktivitě s předvídatelnými plány, prodlevami, cíli a závažností.",
            "body": "Upozornění senzorů záměrně sledují binární aktivitu a nabízejí směrování jen pro oznámení. Nejsou obecným automatizačním nástrojem."
          },
          "cooldown": {
            "title": "7. Prodleva a opakovaná aktivita",
            "bullet4": "Vymazání Nedávných upozornění neresetuje časová razítka prodlevy pravidel.",
            "bullet1": "Aktivita během prodlevy se zahodí, nezařadí se do fronty k pozdějšímu odeslání.",
            "bullet2": "Aktivace je způsobilá, když uplynulý čas je roven prodlevě nebo je delší.",
            "bullet3": "Časová razítka prodlevy se aktualizují poté, co jsou cíle určeny a pokusy o oznámení dokončeny.",
            "example": "Při prodlevě 60 sekund je aktivita ve 12:00:20 po upozornění ve 12:00:00 potlačena; aktivita ve 12:01:00 může být způsobilá.",
            "body": "Prodleva se kontroluje pro každé pravidlo a každý spouštějící zdroj. U pravidla zóny prodleva jednoho senzoru automaticky nepotlačí jiný senzor ve stejné zóně."
          },
          "comparison": {
            "bullet1": "Stejný fyzický senzor se může účastnit obou systémů.",
            "bullet2": "Upozornění senzoru nikdy nepotlačí běžné spuštění alarmu, pokud je tento senzor v zastřeženém režimu způsobilý.",
            "bullet3": "Přidání senzoru do každého režimu z něj dělá detekci vloupání; přidání pravidla upozornění pouze hlásí způsobilou aktivitu.",
            "warning": "Při zkoušení senzoru, který patří také do aktivní zóny alarmu, očekávejte oba výsledky a počítejte se sirénami, eskalacemi a oznámeními alarmu.",
            "body": "Hlavní alarm chrání aktivní zóny podle aktuálního režimu zastřežení a může přejít do stavu Zpoždění vstupu nebo Spuštěn alarm. Upozornění senzorů jsou nezávislá pravidla jen pro oznámení s vlastními zdroji, plánem, cíli, závažností a prodlevou.",
            "title": "2. Upozornění senzorů oproti hlavnímu alarmu"
          }
        },
        "title": "Nápověda k Upozorněním senzorů",
        "openAria": "Otevřít nápovědu k Upozorněním senzorů",
        "intro": "Zjistěte, jak funguje sledování senzorů a zón jen pro oznámení, které nemění hlavní stav alarmu.",
        "safetyNote": "Upozornění senzorů mohou oznamovat i při odstřeženém alarmu, ale nikdy alarm nezastřeží ani neodstřeží, nezahájí Zpoždění vstupu, nespustí sirény ani neprovedou reakce alarmu."
      },
      "sosDuress": {
        "title": "Nápověda k SOS / Nátlaku",
        "intro": "Seznamte se s nouzovými profily, PIN, incidenty, oznámeními, ovládáním Chytré karty alarmu, hardwarovými zdroji a bezpečným zkoušením.",
        "openAria": "Otevřít nápovědu k SOS a Nátlaku",
        "safetyNote": "SOS a Nátlak mohou kontaktovat důvěryhodné osoby, vytvářet trvalé nouzové incidenty nebo spustit běžný alarm. Než se na ně někdo spolehne, zkontrolujte každé chování a každý cíl odeslání.",
        "snapshot": {
          "enabled": "Nouzový postup",
          "incident": "Aktuální incident",
          "targets": "Přímé trasy",
          "sources": "Zapnuté zdroje",
          "repeat": "Politika opakování",
          "escalation": "Eskalace"
        },
        "related": {
          "devices": "Otevřít Zařízení pro oznámení",
          "messageEditor": "Otevřít Editor zpráv",
          "history": "Otevřít Historii oznámení",
          "alarmCard": "Otevřít nastavení karty alarmu",
          "esphome": "Otevřít Správce ESPHome",
          "users": "Otevřít Uživatele a přístupové údaje",
          "system": "Otevřít Systémová nastavení",
          "alarmHistory": "Otevřít Historii alarmu"
        },
        "sections": {
          "overview": {
            "title": "1. Co je SOS / Nátlak",
            "body": "SOS / Nátlak je nouzový postup RUBISE určený jen pro mimořádné situace. Vytvoří samostatný trvalý incident s nouzovým profilem, chováním, zdrojem, trasou oznámení a životním cyklem incidentu.",
            "body2": "Může zůstat nezávislý na běžném alarmu, nebo záměrně vstoupit do běžné cesty spuštění alarmu. Který účinek nastane, určuje zvolené chování.",
            "bullet1": "Nátlak je určen pro skryté situace vynuceného odstřežení.",
            "bullet2": "SOS je určeno pro výslovné situace paniky nebo okamžité potřeby pomoci.",
            "bullet3": "Aktivní incident zůstává samostatně k prohlédnutí, i když se běžný alarm jeví klidný nebo později změní stav.",
            "example": "Vyhrazené tlačítko paniky může vytvořit viditelný incident SOS, zatímco PIN nátlaku může vytvořit skrytý incident při zdánlivě běžném odstřežení."
          },
          "separation": {
            "title": "2. Proč je oddělen od alarmu",
            "body": "Běžný stav alarmu odpovídá na otázku, zda je objekt Odstřeženo, Zastřežování, Čeká, Zastřeženo nebo Spuštěn alarm. Nouzový incident odpovídá na otázku, zda někdo nahlásil SOS nebo Nátlak a zda ho zasahující potvrdili nebo uzavřeli.",
            "bullet1": "Režim Pouze incident může oznamovat a auditovat, aniž by měnil stav alarmu.",
            "bullet2": "Tichý nátlak může uplatnit svůj skrytý účinek, dokud je incident aktivní.",
            "bullet3": "Spustit alarm záměrně vytvoří nouzový incident i běžné spuštění alarmu.",
            "warning": "Klidný nebo odstřežený vzhled alarmu nepovažujte za důkaz, že neexistuje žádný incident Nátlaku."
          },
          "comparison": {
            "title": "3. Nátlak a SOS",
            "body": "Profil vyjadřuje význam aktivace. Nátlak upřednostňuje nenápadnost; SOS upřednostňuje viditelnou nouzovou reakci. Oba profily lze spárovat s kompatibilním chováním, ale spojení by mělo odpovídat skutečnému případu použití.",
            "bullet1": "Profil Nátlak: vynucená interakce, skryté hlášení, důvěryhodní příjemci, ve výchozím stavu nenápadné rozhraní.",
            "bullet2": "Profil SOS: výslovná panika, viditelný incident, nouzová oznámení, volitelné spuštění alarmu.",
            "bullet3": "Pro oba profily používejte různé PIN a jasně označené hardwarové zdroje.",
            "warning": "Nenastavujte skrytý postup Nátlaku tak, aby vysílal viditelné signály, které by mohly někoho vystavit většímu riziku."
          },
          "behaviors": {
            "title": "4. Režimy chování",
            "body": "Každá aktivace používá jeden ze čtyř režimů chování řízených backendem.",
            "bullet1": "Tichý nátlak: vytvoří skrytý incident, odešle oznámení důvěryhodným osobám a uplatní nastavený účinek, který působí klidně.",
            "bullet2": "Hlasitá panika: vytvoří viditelný nouzový incident a lze ji spárovat se sirénami nebo nouzovými akcemi.",
            "bullet3": "Pouze incident: vytvoří incident a oznámí ho, aniž by změnil běžný stav alarmu.",
            "bullet4": "Spustit alarm: vytvoří incident a vstoupí do běžného řetězce spuštění alarmu, včetně jeho reakcí a oznámení alarmu.",
            "warning": "Spustit alarm může vyvolat jak oznámení SOS / Nátlak, tak běžná oznámení Alarm spuštěn. Vyzkoušejte obě trasy."
          },
          "pins": {
            "title": "5. PIN, výchozí hodnoty a uzamčení",
            "body": "Aktivace Nátlaku, aktivace SOS a správa incidentů používají samostatná nastavení PIN. Surové hodnoty PIN tato nápověda nikdy nezobrazuje, rozhraní API konfigurace je nevrací a nejsou součástí oznámení ani událostí.",
            "bullet1": "Dodávaný PIN nátlaku je 000000. Před skutečným použitím ho změňte; podpora PIN nátlaku je ve výchozí konfiguraci zapnutá.",
            "bullet2": "Dodávaný PIN SOS je 111111. Podpora PIN SOS je zpočátku vypnutá.",
            "bullet3": "Dodávaný PIN pro správu incidentů je 222222. Správa incidentů je zpočátku vypnutá a nemůže aktivovat SOS.",
            "bullet4": "Výchozí nouzové PIN vyžadují při ponechání výslovné potvrzení, že jde o zkoušku.",
            "bullet5": "Nouzová aktivace může být podle politiky povolena i během běžného uzamčení PIN. Přístup ke správě incidentů při uzamčení je samostatné nastavení a ve výchozím stavu je vypnutý.",
            "bullet6": "Změny konfigurace a mazání chráněné správcem se i nadále řídí Zámkem konfigurace a autorizací na backendu.",
            "warning": "Nikdy nepoužívejte znovu běžný PIN uživatele, PIN nátlaku, PIN SOS ani PIN pro správu incidentů."
          },
          "lifecycle": {
            "title": "6. Životní cyklus incidentu",
            "body": "Incident prochází stavy Aktivní, Potvrzeno a Uzavřeno. Tyto stavy jsou nezávislé na běžném stavu alarmu.",
            "bullet1": "Aktivní: nouze není vyřešena a opakování nebo eskalace mohou pokračovat.",
            "bullet2": "Potvrzeno: oprávněná osoba zaznamená, že incident viděla; incident není vyřešen.",
            "bullet3": "Uzavřeno: incident je vyřešen, opakovaná oznámení se zastaví a osoba, která ho vyřešila, je bezpečně zaznamenána.",
            "bullet4": "Opakovaná aktivace při aktivním incidentu aktualizuje aktivní incident a nevytváří nesouvisející běžný stav alarmu.",
            "bullet5": "Seznam nedávných incidentů slouží k prohlížení; trvalými důkazy zůstávají audit a historie alarmu.",
            "warning": "Potvrzeno neznamená bezpečno a automaticky neznamená Uzavřeno."
          },
          "notifications": {
            "title": "7. Oznámení, opakování a eskalace",
            "body": "SOS / Nátlak používá běžný systém oznámení, včetně jazyka jednotlivých zařízení, chování podle závažnosti, chování odesílání, přímých zařízení, skupin, šablon Editoru zpráv a Historie oznámení.",
            "bullet1": "Opakování lze vypnout, nechat pokračovat do potvrzení, nebo do uzavření.",
            "bullet2": "Výchozí interval opakování je pět minut; kontrola za běhu vynucuje minimum 30 sekund.",
            "bullet3": "Potvrzení zastaví připomínky, pokud je tato politika zapnutá. Uzavření vždy zastaví opakování aktivního incidentu.",
            "bullet4": "Eskalace je volitelná a ve výchozím stavu vypnutá. Běží jen tehdy, když incident zůstane po nastaveném zpoždění nevyřešen.",
            "bullet5": "Potvrzení zastaví eskalaci, jen když to politika eskalace výslovně určuje; uzavření ji zastaví.",
            "bullet6": "Historie oznámení zaznamenává pokusy pro jednotlivá zařízení jako Přijato, Selhalo, Přeskočeno, Čeká nebo Přerušeno, aniž by tvrdila, že zprávu někdo přečetl.",
            "warning": "Vybírejte jen důvěryhodné příjemce. Nouzové zprávy mohou prozradit, že došlo k incidentu nebo skryté události Nátlaku."
          },
          "incidentControl": {
            "title": "8. Potvrdit a uzavřít",
            "body": "Ovládací prvky panelu a Chytré karty alarmu používají příznaky autorizace z backendu. Podle politiky může být operace dostupná přímo, vyžadovat PIN pro správu incidentů nebo PIN správce.",
            "bullet1": "Potvrdit zaznamená, že někdo incident viděl, a při nastavení může zastavit připomínky.",
            "bullet2": "Uzavřít incident vyřeší, zastaví opakovaná oznámení a zaznamená, kdo ho vyřešil.",
            "bullet3": "Vyžadovat PIN správce k uzavření je ve výchozím stavu zapnuto.",
            "bullet4": "Volitelný PIN pro správu incidentů lze nastavit pro potvrzení, uzavření nebo potvrzení a následné uzavření.",
            "bullet5": "Zadání PIN pro správu incidentů funguje jen při aktivním incidentu SOS / Nátlak a samo SOS nespouští.",
            "warning": "Neuzavírejte incident jen proto, abyste umlčeli oznámení. Nejprve potvrďte, že nouze skončila."
          },
          "sources": {
            "title": "9. Nouzové zdroje",
            "body": "Vyhrazené záznamy zdrojů mohou označit spravovaný senzor nebo hardwarový signál jako Nátlak nebo SOS a vybrat jeho chování. Zdroje mohou být napájeny podporovanými cestami RF Bridge, MQTT, Home Assistant, ESPHome nebo spravovaného senzoru.",
            "bullet1": "Jen pro nouzové situace vyloučí zdroj z účasti v běžném alarmu.",
            "bullet2": "Také senzor alarmu nechá zdroj způsobilý nejen pro nouzovou aktivaci, ale i pro běžné vyhodnocení v režimech.",
            "bullet3": "Vypnuté, chybějící, neznámé nebo neplatné zdroje nezískají nouzovou pravomoc.",
            "bullet4": "Zachované skenování MQTT nebo neznámý přístupový údaj odmítne vlastní bezpečnostní cesta a nestane se pokusem o nouzový PIN.",
            "warning": "Pro vyhrazené vstupy paniky nebo skryté vstupy používejte Jen pro nouzové situace, pokud není záměrně vyžadováno běžné chování při vloupání."
          },
          "smartCard": {
            "title": "10. Nastavení Chytré karty alarmu",
            "body": "Nastavení karty alarmu řídí viditelnost incidentů, volitelné akce, viditelné tlačítko SOS s podržením a skrytá gesta. Jde o ovládací prvky zobrazení a vstupu; backend přesto ověřuje každý požadavek.",
            "bullet1": "Viditelné incidenty SOS jsou ve výchozím stavu zapnuté; nenápadné incidenty Nátlaku jsou ve výchozím stavu skryté.",
            "bullet2": "Ovládací prvky Potvrdit a Uzavřít jsou ve výchozím stavu zapnuté, ale zobrazí se jen tehdy, když to incident a politika backendu dovolují.",
            "bullet3": "Viditelné tlačítko SOS je ve výchozím stavu vypnuté. Po zapnutí používá potvrzené podržení s výchozí dobou tři sekundy.",
            "bullet4": "Skryté nouzové akce jsou ve výchozím stavu vypnuté a mohou používat podržení v rohu vlevo nahoře, vpravo nahoře, vlevo dole nebo vpravo dole, podržení Odstřežit nebo podržení vybraného tlačítka PIN.",
            "bullet5": "Skrytá podržení mají výchozí dobu tři sekundy a mohou vyžadovat krok potvrzení.",
            "bullet6": "Ovládací prvky chráněné PIN zůstávají při pozdějším použití podřízeny aktuálnímu stavu incidentu a autorizaci.",
            "warning": "Skrytá gesta nejsou bezpečnost utajením. Vyzkoušejte riziko náhodné aktivace na každém rozložení telefonu a tabletu."
          },
          "hardware": {
            "title": "11. ESPHome a hardwarové panely",
            "body": "Spravované panely ESPHome a další nastavené integrace mohou odeslat záměr SOS / Nátlak běžným nouzovým řetězcem RUBISE. Panel dodá záměr; RUBISE vlastní identitu, autorizaci, chování, vytvoření incidentu a směrování oznámení.",
            "bullet1": "Do vygenerovaného YAML, témat MQTT, protokolů ani popisků tlačítek nevkládejte skutečné PIN, štítky ani tajné přístupové údaje.",
            "bullet2": "Pro operace SOS, Nátlak, potvrzení a uzavření používejte odlišné ovládací prvky a záměrné podržení.",
            "bullet3": "Než se na hardware spolehnete, ověřte chování při odpojení, opětovném připojení, duplicitním stisku a nedostupné službě.",
            "bullet4": "Hardwarový ukazatel úspěchu musí odrážet výsledek z backendu, nikoli pouhý místní stisk tlačítka.",
            "example": "Nástěnné tlačítko paniky odešle záměr SOS. RUBISE vytvoří incident a vrátí přijatý nebo odmítnutý výsledek přes cestu spravovaného panelu."
          },
          "events": {
            "title": "12. Události Home Assistant",
            "body": "Pokročilé automatizace mohou naslouchat očištěným událostem životního cyklu, aniž by dostávaly PIN nebo tajné přístupové údaje.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatizace nesmějí předpokládat, že událost zkontroloval člověk. Přidejte výslovné podmínky, vyhněte se smyčkám a zachovejte rozdíl mezi Potvrzeno a Uzavřeno."
          },
          "uses": {
            "title": "13. Doporučená použití",
            "body": "Nouzové profily používejte jen v situacích, kde je cenný trvalý incident a záměrná cesta reakce.",
            "bullet1": "Skryté hlášení vynuceného odstřežení s jedinečným PIN nátlaku a důvěryhodnými soukromými příjemci.",
            "bullet2": "Záměrné tlačítko paniky, které vytvoří viditelný incident SOS.",
            "bullet3": "Tlačítko lékařské nebo asistenční pomoci s režimem Pouze incident, když by spuštění běžného alarmu bylo nevhodné.",
            "bullet4": "Nouzový vstup, který záměrně spustí sirény a běžný alarm pomocí režimu Spustit alarm.",
            "bullet5": "Spravovaný nástěnný panel s výslovnými ovládacími prvky potvrzení a uzavření pro oprávněné zasahující osoby."
          },
          "unsafeUses": {
            "title": "14. Nebezpečná použití, kterým se vyhnout",
            "body": "Nouzové chování by se nemělo vázat na běžné, hlučné nebo nejednoznačné ovládací prvky.",
            "bullet1": "Nepoužívejte snadno uhodnutelný výchozí PIN mimo řízené zkoušení.",
            "bullet2": "Neodesílejte skrytá oznámení Nátlaku na nedůvěryhodná, sdílená nebo nápadně zobrazovaná zařízení.",
            "bullet3": "Nepoužívejte běžné senzory pohybu jako vstupy paniky bez silného filtrování a jasného důvodu.",
            "bullet4": "Nedovolte, aby jediné náhodné klepnutí vytvořilo nouzi; používejte záměrná podržení nebo chráněný hardware.",
            "bullet5": "Nepředpokládejte, že potvrzení odstraní nebezpečí nebo že přijetí oznámení dokazuje, že ho někdo viděl.",
            "bullet6": "Nevytvářejte automatizace Home Assistant, které incidenty uzavírají automaticky bez ověřeného bezpečnostního postupu."
          },
          "setup": {
            "title": "15. Úplný návod k nastavení",
            "body": "Nouzový postup budujte od doručování oznámení směrem dovnitř a poté vyzkoušejte každou vrstvu, zatímco všichni dotčení vědí, že jde o zkoušku.",
            "bullet1": "Přidejte a vyzkoušejte důvěryhodná Zařízení pro oznámení, skupiny, jazyk a chování odesílání.",
            "bullet2": "Zapněte SOS / Nátlak a zvolte samostatná výchozí chování pro Nátlak a SOS.",
            "bullet3": "Změňte každý nouzový PIN, který hodláte používat; nepoužívané typy PIN nechte vypnuté.",
            "bullet4": "Zvolte politiky zastavení opakování a eskalace a ověřte jejich cíle.",
            "bullet5": "Záměrně nastavte správu incidentů a politiku uzavření správcem.",
            "bullet6": "Přidejte vyhrazené nouzové zdroje a rozhodněte mezi Jen pro nouzové situace a Také senzor alarmu.",
            "bullet7": "Podle potřeby nastavte viditelnost Chytré karty alarmu, ovládací prvky, podržení a skrytá gesta.",
            "bullet8": "Nastavte a ověřte záměry ESPHome nebo hardwaru, aniž byste vkládali tajné údaje.",
            "bullet9": "Odešlete zkoušky odeslání a poté vytvořte, potvrďte a uzavřete jeden označený zkušební incident.",
            "bullet10": "Než postup prohlásíte za připravený, zkontrolujte Historii oznámení, Historii alarmu a Auditní protokol konfigurace.",
            "warning": "Před zkouškami informujte všechny příjemce. Hlasitá panika a Spustit alarm mohou aktivovat skutečné reakce v domácnosti."
          },
          "testing": {
            "title": "16. Návod k bezpečnému zkoušení",
            "body": "Začněte oznámeními a režimem Pouze incident, teprve potom zkoušejte viditelnou paniku nebo běžné spuštění alarmu.",
            "bullet1": "Ověřte, že je alarm Odstřeženo a že máte k dispozici spolehlivý přístupový údaj správce.",
            "bullet2": "Použijte zkoušku odeslání na panelu a v Historii oznámení ověřte každé zamýšlené zařízení.",
            "bullet3": "Vytvořte zkoušku Pouze incident, ověřte stav Aktivní, potvrďte ho, ověřte stav Potvrzeno a poté ho uzavřete.",
            "bullet4": "Vyzkoušejte opakování do potvrzení i do uzavření s krátkým bezpečným intervalem a poté obnovte zamýšlený interval.",
            "bullet5": "Zkoušejte vždy jeden hardwarový zdroj nebo zdroj karty a ověřte jeho profil, chování, popisek zdroje a viditelnost incidentu.",
            "bullet6": "Až poté vyzkoušejte Tichý nátlak, Hlasitou paniku nebo Spustit alarm s řízenými sirénami a reakcemi.",
            "warning": "Nikdy neprovádějte neohlášenou zkoušku Nátlaku nebo paniky. Nouzoví příjemci mohou reagovat, jako by šlo o skutečný incident."
          },
          "edgeCases": {
            "title": "17. Okrajové případy",
            "body": "Nouzové zpracování zůstává opatrné, když je konfigurace, identita, stav nebo odeslání neúplné.",
            "bullet1": "Potvrzení může zastavit připomínky, ale incident zůstává nevyřešen.",
            "bullet2": "Eskalace může po potvrzení pokračovat, pokud není zapnuta volba zastavení při potvrzení.",
            "bullet3": "Selhání notifikační služby incident nevymaže ani neuzavře.",
            "bullet4": "Spustit alarm může vytvořit nouzová oznámení i běžná oznámení Alarm spuštěn.",
            "bullet5": "Nenápadné incidenty Nátlaku karta skrývá, pokud nejsou výslovně zapnuty, ale na backendu zůstávají aktivní.",
            "bullet6": "Vypnutý PIN pro správu incidentů nemůže potvrdit ani uzavřít z běžné klávesnice.",
            "bullet7": "Přístup ke správě incidentů při běžném uzamčení je odepřen, pokud není samostatně zapnut.",
            "bullet8": "Vymazání nedávných záznamů v rozhraní nesmaže důkazy z auditu ani z historie alarmu.",
            "bullet9": "Duplicitní nebo opakovaná aktivace aktualizuje aktivní nouzový kontext a neopravňuje nesouvisející akce.",
            "bullet10": "Zámek konfigurace chrání změny nastavení, ale nenahrazuje běhovou nouzovou autorizaci."
          },
          "troubleshooting": {
            "title": "18. Řešení potíží",
            "body": "Postup sledujte v tomto pořadí: globální zapnutí, zdroj nebo PIN, zvolené chování, aktivní incident, určení cílů, odeslání jednotlivým zařízením a autorizace správy incidentů.",
            "bullet1": "Žádný incident: ověřte, že jsou SOS / Nátlak, PIN nebo zdroj a jeho profil zapnuty.",
            "bullet2": "Incident, ale žádná zpráva na telefonu: zkontrolujte nastavené cíle, Zařízení pro oznámení a Historii oznámení.",
            "bullet3": "Nátlak není na kartě vidět: nenápadné incidenty jsou ve výchozím stavu skryté; bezpečně zkontrolujte nastavení zobrazení karty.",
            "bullet4": "Chybí Potvrdit nebo Uzavřít: zkontrolujte viditelnost karty a politiku can_acknowledge a can_clear na backendu.",
            "bullet5": "Žádost o PIN správce: uzavření je ve výchozím stavu chráněno správcem.",
            "bullet6": "Opakování pokračuje po potvrzení: opakování může být nastaveno do uzavření, nebo může být zastavení při potvrzení vypnuté.",
            "bullet7": "Chybí událost eskalace: ověřte, že je eskalace zapnutá, zpoždění uplynulo, incident zůstal nevyřešen a vysílání událostí je zapnuté.",
            "bullet8": "Stisk na hardwaru odmítnut: zkontrolujte výsledek spravovaného panelu a protokoly backendu; nespoléhejte jen na místní LED."
          },
          "security": {
            "title": "19. Hranice zabezpečení a soukromí",
            "body": "RUBISE drží nouzovou autorizaci a stav incidentů na backendu. Tato nápověda a její živý souhrn jsou jen pro čtení a nikdy nezobrazují nastavené PIN, surové štítky, aliasy přístupových údajů, tokeny akcí ani přihlašovací údaje oznámení.",
            "bullet1": "PIN se ověřují chráněnými cestami na backendu a nevracejí se do panelu.",
            "bullet2": "Oznámení a události obsahují očištěný kontext, nikoli surové přístupové údaje.",
            "bullet3": "Záznamy incidentů a auditu uvádějí bezpečné aktéry a zdroje, pokud jsou k dispozici, aniž by odhalily tajné údaje.",
            "bullet4": "K nouzovému nastavení, podrobnostem živých incidentů a cílům odeslání by měli mít přístup jen oprávnění uživatelé konfigurace.",
            "bullet5": "Před sdílením mimo domácnost zkontrolujte výstupy záloh, diagnostiky, MQTT, ESPHome a automatizací.",
            "warning": "SOS / Nátlak je místní bezpečnostní pomůcka, nikoli monitorovaná tísňová služba. Ověřte si, jak se ve vaší lokalitě skutečně přivolá pomoc."
          }
        }
      },
      "recipes": {
        "related": {
          "notificationHistory": "Otevřít Historii oznámení",
          "modes": "Otevřít Režimy",
          "sensors": "Otevřít Senzory",
          "alarmHistory": "Otevřít Historii alarmu",
          "alarmScheduler": "Otevřít Plánovač alarmu",
          "alarmReactions": "Otevřít Reakce alarmu",
          "actionSchedules": "Otevřít Plány akcí",
          "smartArm": "Otevřít Chytré spouštěče zastřežení",
          "vacationSchedules": "Otevřít Plány pro dovolenou",
          "phoneDeparture": "Otevřít nastavení Odchodu telefonu",
          "tags": "Otevřít Štítky"
        },
        "title": "Nápověda k Receptům",
        "snapshot": {
          "current": "Aktuální zobrazení",
          "reactions": "Zapnuté reakce",
          "alarmSchedules": "Zapnuté plány alarmu",
          "smartArm": "Zapnutá pravidla chytrého zastřežení",
          "actionSchedules": "Zapnuté plány akcí",
          "vacationSchedules": "Zapnuté plány pro dovolenou"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Okrajové případy",
            "bullet3": "Restarty nenahrazují zmeškané časové zpětné volání.",
            "bullet1": "Smazané nebo nedostupné entity jejich akci zablokují nebo způsobí její selhání, místo aby se hádalo.",
            "bullet2": "Překrývající se plány se mohou provést obě, pokud tomu nezabrání jejich omezení režimů nebo časy.",
            "bullet5": "Duplicitní zpětná volání jsou chráněna, kde je to možné, ale nezávislé recepty zůstávají nezávislé.",
            "body": "Kontroly za běhu jsou záměrně opatrné, když se konfigurace nebo stav Home Assistant neočekávaně změní.",
            "bullet4": "Globální pojistka zastřežení odmítne každý požadavek na zastřežení, pokud aktuální stav alarmu není Odstřeženo."
          },
          "overview": {
            "title": "1. K čemu slouží Recepty",
            "bullet3": "Reakce alarmu provádějí akce, když nastanou vybrané stavy životního cyklu alarmu.",
            "bullet1": "Plánovač alarmu požaduje zastřežení nebo volitelné odstřežení v nastavený čas.",
            "bullet4": "Plány akcí a Plány pro dovolenou spouštějí registrované akce Home Assistant nebo bezpečné kompatibilní události.",
            "bullet2": "Chytré spouštěče zastřežení požadují zastřežení poté, co senzor nebo pravidlo přítomnosti projde svými pojistkami.",
            "body": "Recepty poskytují běžnou orchestraci zaměřenou na alarm, aniž by pro každou rutinu bylo třeba samostatné automatizace Home Assistant."
          },
          "alarmScheduler": {
            "title": "5. Plánovač alarmu",
            "warning": "Zkouška záznamu Plánovače alarmu může zastřežit nebo odstřežit skutečný alarm.",
            "bullet2": "Plánované odstřežení je záměrně volitelné, protože snižuje bezpečnost.",
            "bullet3": "Běžná dostupnost režimu, kontroly senzorů, autorizace a pojistky aktuálního stavu se nadále uplatňují.",
            "bullet1": "Každý záznam určují název, stav zapnutí, akce, čas, dny v týdnu, politika PIN, prodleva a volitelné akce po úspěchu.",
            "body": "Plánovač alarmu odesílá běžným řetězcem alarmu požadavek na Zastřežit doma, pryč, noc, dovolenou, s vlastním vyřazením, nebo výslovně povolené Odstřežit."
          },
          "alarmReactions": {
            "title": "8. Reakce alarmu",
            "bullet2": "Akce se provádějí v pořadí prostřednictvím sdíleného prováděcího modulu akcí.",
            "bullet1": "Popisek vysvětluje rutinu; vybrané čipy stavů určují, kdy se spustí.",
            "warning": "Zabraňte smyčkám, když akce reakce může vyvolat další vybranou událost životního cyklu.",
            "bullet3": "Reakce přímo nemění stav alarmu, pokud její nastavená akce výslovně nevolá službu alarmu.",
            "body": "Reakce alarmu provedou svůj seznam akcí, když alarm vstoupí do jednoho z vybraných stavů životního cyklu, včetně zastřeženo, odstřeženo, spuštěn, čeká nebo nastavených stavů SOS."
          },
          "actionSchedules": {
            "title": "9. Plány akcí",
            "bullet2": "Noční koncové akce se provedou následující den.",
            "warning": "Vyzkoušet provede nastavené akce proti skutečným cílům Home Assistant.",
            "bullet3": "Provádějí se jen nastavené koncové akce; RUBISE nedovozuje, jak vrátit každé volání služby.",
            "bullet1": "Způsobilost řídí název, stav zapnutí, dny v týdnu, čas začátku a konce a volitelné omezení režimu alarmu.",
            "body": "Plány akcí provedou v pevný čas seznam počátečních akcí a na konci časového rozsahu mohou provést koncové akce."
          },
          "troubleshooting": {
            "title": "17. Řešení potíží",
            "bullet5": "Duplicitní akce: hledejte překrývající se Recepty a automatizace Home Assistant.",
            "bullet1": "Žádné další spuštění: zkontrolujte stav zapnutí, dny v týdnu, čas a stav plánovače.",
            "bullet4": "Nesprávný místní čas: zkontrolujte časové pásmo Home Assistant a nastavení zobrazení hodin panelu.",
            "bullet3": "Akce selhala: ověřte, že cíl stále existuje a že jsou data služby nebo události platná.",
            "bullet2": "Zablokované zastřežení: zkontrolujte aktuální stav alarmu, dostupnost režimu, politiku PIN, senzory a podmínky.",
            "body": "Když se recept nespustí, sledujte v tomto pořadí jeho uložené zapnutí, plán nebo spouštěč, běhové pojistky, určení cíle a poslední výsledek."
          },
          "scheduleConcepts": {
            "title": "4. Pojmy plánů",
            "bullet3": "Omezení režimů se kontrolují v okamžiku provedení.",
            "bullet1": "Spuštění musí povolit nastavení zapnutí i dnů v týdnu.",
            "warning": "Před spoléháním na plány bez dohledu zkontrolujte časové pásmo Home Assistant.",
            "bullet4": "Zmeškaná spuštění během restartu nebo výpadku se automaticky nenahrazují.",
            "bullet2": "Noční rozsah začíná ve vybraný den a končí následující ráno.",
            "body": "Plány používají místní čas Home Assistant. Uložené časy zůstávají ve 24hodinovém tvaru, i když panel zobrazuje 12hodinové hodiny."
          },
          "vacationSchedules": {
            "title": "10. Plány pro dovolenou",
            "bullet3": "Počáteční a koncové akce zůstávají výslovné, včetně nočních oken.",
            "warning": "Až dočasné přepsání nebude potřeba, vypněte nebo vymažte Ručně zapnuto.",
            "bullet2": "Lze vyžadovat jen režim Dovolená, když se rutina nesmí spouštět v jiných režimech alarmu.",
            "bullet1": "Ručně zapnuto je záměrné přepsání a je oddělené od vypočteného okna plánu.",
            "body": "Plány pro dovolenou nabízejí opakující se okna podobná datům pro rutiny, které se mají spouštět jen ve vybrané dny a časy."
          },
          "examples": {
            "title": "13. Praktické příklady",
            "bullet1": "Zastřežit pryč každý pracovní večer pomocí záznamu Plánovače alarmu.",
            "bullet2": "Požádat o Zastřežit pryč po zavření stabilního senzoru posledního východu pomocí Chytrého zastřežení.",
            "bullet4": "Spustit světelnou scénu v pevných časech podobných západu slunce pomocí Plánu akcí.",
            "bullet3": "Zapnout vybraná světla, když se alarm stane Spuštěn alarm, pomocí Reakce alarmu.",
            "bullet5": "Použít Plán pro dovolenou pro rutiny simulující obydlený dům, dokud je aktivní režim Dovolená.",
            "body": "Začněte jednou úzkou rutinou, ověřte ji a teprve potom přidávejte další podmínky nebo příjemce."
          },
          "statusResults": {
            "title": "12. Stavy a výsledky",
            "bullet1": "Vypnuto znamená, že uložené pravidlo zůstává k dispozici, ale nemůže se spustit.",
            "bullet2": "Zablokováno nebo přeskočeno vysvětluje, proč nebyla použita žádná požadovaná akce.",
            "bullet4": "Související důkazy o životním cyklu a odeslání najdete v Historii alarmu a Historii oznámení.",
            "bullet3": "Úspěšný výsledek akce znamená, že nastavený řetězec požadavek přijal; konečný stav zjistíte ve stavu cíle v Home Assistant.",
            "body": "Řádky receptů zobrazují uložené zapnutí a běhové údaje, například další spuštění, poslední spuštění, poslední výsledek, čekající zpoždění, připraveno, zablokováno, přeskočeno nebo vypnuto."
          },
          "safeTesting": {
            "title": "16. Postup bezpečného zkoušení",
            "bullet2": "Kde je to možné, používejte zkoušky nanečisto a přečtěte si každou překážku.",
            "bullet1": "Při kontrole polí a cílů ponechte recept vypnutý.",
            "bullet4": "Ověřte noční časování, časové pásmo, omezení režimů a chování po restartu.",
            "bullet5": "Konečný recept zapněte až poté, co je jeho výsledek a historie srozumitelná.",
            "bullet3": "Pro zkoušky se skutečnými akcemi zvolte neškodný cíl a sledujte stav a protokoly Home Assistant.",
            "body": "Nové rutiny zkoušejte v řízeném okně s jedním pozorovatelným cílem, než zapnete provádění bez dohledu."
          },
          "actions": {
            "title": "3. Typy akcí a bezpečnost",
            "bullet1": "Dávejte přednost registrovaným cílům, protože je RUBISE dokáže ověřit a jasně popsat.",
            "bullet2": "Ruční ID entit jsou pro cíle, které nejsou uvedeny, a musí přesně odpovídat Home Assistant.",
            "warning": "Zkouška ruční akce může přepnout skutečné zařízení, spustit skript nebo vyslat skutečnou událost.",
            "bullet3": "Data vlastní události musí být platný JSON a neměla by obsahovat PIN, tokeny ani přístupové údaje.",
            "body": "Akce receptů mohou ovládat registrovaný cíl Home Assistant, volat podporovanou službu, aktivovat scénu nebo skript, nebo vyslat vlastní událost."
          },
          "phoneDeparture": {
            "title": "7. Zastřežení při odchodu telefonu",
            "bullet3": "Živá mapa je jen diagnostická a nikdy nerozhoduje, zda se alarm smí zastřežit.",
            "bullet2": "Musí projít směrování oznámení, aktuálnost, připravenost zóny Doma a podmínky zákazu zastřežení.",
            "warning": "Obnovení polohy Companion je na základě nejlepší snahy. Zastaralá nebo nedostupná data o přítomnosti bezpečně zastřežení zablokují.",
            "body": "Profily Odchodu telefonu používají stav osoby nebo sledovače zařízení Home Assistant jako autoritu pro přechody Doma a Pryč.",
            "bullet1": "Profily mohou sledovat, poslat výzvu k Rychlému zastřežení, nebo po odkladu požádat o automatické zastřežení.",
            "bullet4": "Odchod telefonu nikdy neodstřeží a nemůže změnit alarm, který je už zastřežen, čeká, zastřežuje se, je spuštěn, nebo je ve stavu neznámý či nedostupný."
          },
          "haAutomations": {
            "title": "2. Recepty a automatizace Home Assistant",
            "bullet1": "Recepty použijte, když viditelná pole popisují celou rutinu.",
            "warning": "Nespouštějte stejnou rutinu v obou systémech, pokud není dvojí provedení záměrné.",
            "body": "Recepty jsou udržované zkratky pro běžné rutiny alarmu. Nenahrazují automatizace Home Assistant.",
            "bullet2": "Automatizace Home Assistant použijte pro složité větvení, šablony, číselné prahy, opakování, dlouhé řetězce akcí nebo integrace, které zde nejsou zastoupeny."
          },
          "tests": {
            "title": "11. Zkoušky a ruční spuštění",
            "body": "Vyzkoušet neznamená ve všech oblastech Receptů totéž.",
            "bullet2": "Zkoušení Plánovače alarmu se řídí běžným řetězcem alarmu a může změnit stav alarmu.",
            "bullet3": "Zkoušky Reakce alarmu, Plánu akcí a Plánu pro dovolenou provádějí skutečné nastavené akce.",
            "bullet1": "Zkoušení pravidel Chytrého zastřežení a ověření připravenosti nebo simulace Odchodu telefonu jsou nanečisto a nezastřeží.",
            "warning": "Před zkouškou určete všechny cíle a ujistěte se, že jsou připraveny sirény, zámky, dveře, osvětlení i členové domácnosti."
          },
          "limits": {
            "title": "18. Omezení a pokročilé pokyny",
            "bullet2": "Po výpadku nenahrazují zmeškané plány.",
            "bullet4": "Pokročilou logiku přesuňte do automatizací Home Assistant a pro každou rutinu ponechte jednoho jasného vlastníka.",
            "body": "Recepty upřednostňují viditelné, předvídatelné rutiny před univerzálním automatizačním jazykem.",
            "bullet1": "Nenabízejí libovolné šablony, smyčky, větvené grafy ani zaručená opakování.",
            "bullet3": "Nedovozují vlastnictví, nevracejí akce ani neobcházejí autorizaci a bezpečnostní kontroly alarmu."
          },
          "connections": {
            "title": "14. Propojení se zbytkem RUBISE",
            "bullet1": "Názvy a dostupnost režimů pocházejí z Režimů.",
            "bullet2": "Zdroje Chytrého zastřežení pocházejí ze spravovaných Senzorů a jejich aktuálního stavu.",
            "bullet3": "Výsledky a výzvy Odchodu telefonu používají nastavená zařízení a skupiny pro oznámení.",
            "bullet4": "Historie alarmu vysvětluje přechody stavů; Historie oznámení vysvětluje pokusy o odeslání a potvrzení.",
            "body": "Recepty znovu používají existující Režimy, Senzory, Uživatele, Oznámení, cíle akcí, historii a kanonický řetězec alarmu."
          },
          "smartArm": {
            "bullet2": "Chytré zastřežení pouze zastřeží a nikdy neodstřeží.",
            "bullet1": "Šablony jsou jen výchozí body; zkontrolujte každé vygenerované pole.",
            "bullet3": "Čekající zpoždění se zruší, když pravidlo přestane splňovat podmínky.",
            "warning": "Používejte stabilní záměrné zdroje, nikoli senzory, které se běžně chvějí nebo se aktivují náhodně.",
            "bullet4": "Zkušební vyhodnocení je nanečisto a oznamuje, zda by pravidlo požádalo o zastřežení.",
            "body": "Chytré zastřežení sleduje nastavený spravovaný senzor a může požádat o jeden režim zastřežení, když projdou jeho spouštěč, zpoždění, plán, politika PIN, podmínky a prodleva.",
            "title": "6. Chytré spouštěče zastřežení"
          },
          "tags": {
            "title": "19. Štítky",
            "body": "Štítek je samolepka nebo vytištěný kód, který zastřeží, odstřeží nebo spustí akce, když ho někdo naskenuje telefonem nebo panelem alarmu.",
            "bullet1": "Štítek nikdy neprokazuje, kdo ho naskenoval. K zastřežení a odstřežení je dál potřeba PIN, osobní štítek nebo vlastní telefon dané osoby.",
            "bullet2": "U každého štítku vyberte, zda jeho akce může na panelu alarmu spustit kdokoli, nebo zda se panel nejprve zeptá, kdo to je.",
            "bullet3": "Pokud alarm požadavek odmítne, nespustí se ani ostatní akce štítku.",
            "bullet4": "Ztracený štítek nahraďte tady. Stará samolepka nebo vytištěný kód přestane po uložení fungovat.",
            "warning": "Kdo vytištěný kód uvidí, může si ho zkopírovat. U zámků, garážových vrat a bran nechte panel zeptat se, kdo to je."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Plánovač alarmu",
          "reactions": "Reakce alarmu",
          "action_schedules": "Plány akcí",
          "vacation_schedules": "Plány pro dovolenou",
          "smart_arm": "Chytré spouštěče zastřežení",
          "tags": "Štítky"
        },
        "intro": "Seznamte se s plány a akcemi RUBISE zaměřenými na alarm, vyberte správný nástroj a zkoušejte změny bez překvapení.",
        "safetyNote": "Některé zkoušky Receptů provádějí skutečné akce a zkoušky Plánovače alarmu mohou změnit stav alarmu. Před použitím Vyzkoušet si přečtěte část o zkouškách.",
        "openAria": "Otevřít nápovědu k Receptům"
      },
      "devices": {
        "related": {
          "mqtt": "Otevřít Správce MQTT",
          "rfBridge": "Otevřít RF Bridge",
          "sensors": "Otevřít Senzory",
          "recipes": "Otevřít Recepty",
          "esphome": "Otevřít Správce ESPHome",
          "alarmSensors": "Otevřít Senzory alarmu",
          "alarmActions": "Otevřít Akce alarmu",
          "eventSources": "Otevřít Zdroje událostí",
          "sensorAlerts": "Otevřít Upozornění senzorů",
          "notifications": "Otevřít Oznámení",
          "notificationDevices": "Otevřít Zařízení pro oznámení"
        },
        "title": "Nápověda k zařízením",
        "snapshotTabs": {
          "inputs": "Senzory alarmu",
          "outputs": "Akce alarmu",
          "events": "Zdroje událostí",
          "mobile": "Zařízení pro oznámení"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Okrajové případy",
            "bullet3": "Duplicitní zdroj: dvě vazby pro jeden fyzický senzor mohou vyvolat opakovanou aktivitu.",
            "bullet5": "Změna schématu vlastní události: aktualizujte mapování polí a před zapnutím následků alarmu znovu vyzkoušejte.",
            "warning": "Smazání entity Home Assistant automaticky neodstraní všechny odkazy RUBISE na její spravovaný senzor nebo cíl akce.",
            "bullet4": "Obnovená entita: před opětovným připojením ověřte vlastnictví zdroje, aby se vnitřní zrcadlo nezaměnilo za externí zdroj.",
            "bullet2": "Odebrané zařízení: vypněte nebo smažte jeho spravovaný záznam RUBISE poté, co ověříte, že na něj už neodkazují žádné Recepty, zóny ani pravidla.",
            "bullet1": "Přejmenovaná entita: aktualizujte nebo znovu vytvořte vazbu; staré ID entity se ve všech uložených záznamech automaticky nezmění na nové.",
            "body": "Registry entit a fyzické integrace se časem mění. RUBISE zachovává uloženou konfiguraci, proto zastaralé odkazy vyžadují záměrnou kontrolu."
          },
          "alarmSensors": {
            "title": "4. Senzory alarmu",
            "bullet1": "Vytvořit nový senzor přidělí entitě nové ID spravovaného senzoru a zobrazovaný název.",
            "bullet3": "Typ senzoru vybírejte podle fyzického chování, nejen podle názvu entity.",
            "bullet5": "Po připojení ověřte v Senzorech stav zapnutí, vazby a vlastnictví zdroje.",
            "bullet4": "Použijte režim jen upozornění, když má aktivita podporovat Upozornění senzorů, aniž by spustila zastřežený alarm.",
            "example": "Pro binary_sensor.front_door vytvořte senzor Dveře, přiřaďte ho do zóny Vstup a při odstřeženém alarmu vyzkoušejte přechody ze zavřeno do otevřeno.",
            "bullet2": "Propojit s existujícím senzorem připojí entitu ke spravovanému záznamu, který už představuje stejný fyzický zdroj.",
            "warning": "Nepřipojujte stejný fyzický kontakt přes několik aktivních zdrojů, pokud nejsou duplicitní události záměrně ošetřeny.",
            "body": "Připojením externího binary_sensor se vytvoří nebo propojí spravovaný senzor RUBISE s vazbou ha_entity_state. Vazba převádí změny stavu Home Assistant na normalizovanou aktivitu pro zóny, režimy, historii a Upozornění senzorů."
          },
          "alarmActions": {
            "title": "5. Akce alarmu",
            "bullet1": "Světla a vypínače běžně podporují zapnutí, vypnutí a přepnutí.",
            "bullet4": "Akce odemknutí a sirény jsou označeny jako rizikové a mohou vyžadovat potvrzení.",
            "bullet3": "Sirény mohou nabízet tón, dobu trvání a hlasitost; jejich aktivace je skutečný test s velkým dopadem.",
            "example": "Zaregistrujte světlo na chodbě a poté v Receptech použijte Reakci alarmu, která ho zapne pouze při stavu Spuštěn alarm.",
            "warning": "Akce Vyzkoušet může zavolat skutečnou službu Home Assistant. Před zkouškou upozorněte přítomné osoby a zvolte neškodný stav.",
            "bullet5": "Ruční záložní volání služby je pokročilé, nemusí jít vyzkoušet a musí používat přesnou doménu, službu a ID entity.",
            "bullet2": "Skripty se spouštějí, scény aktivují, tlačítka stisknou, zámky zamknou nebo odemknou a rolety či kryty se otevřou, zavřou nebo zastaví, pokud to podporují.",
            "body": "Akce alarmu registrují cíle, které mohou Recepty ovládat po událostech alarmu nebo podle plánů. Zjišťování schopností omezuje každý cíl na akce podporované jeho doménou Home Assistant a příznaky funkcí."
          },
          "eventSources": {
            "title": "6. Zdroje událostí",
            "example": "Namapujte event.doorbell na spravovaný senzor Zvonek a přijímejte pouze typ události stisk.",
            "bullet1": "Každý zdroj propojte s existujícím spravovaným senzorem nebo vytvořte jasně pojmenovaný cílový senzor.",
            "bullet4": "Neaktivní mapování mohou vytvořit samostatnou normalizovanou neaktivní událost, pokud ji zdroj poskytuje.",
            "bullet3": "U událostí sběrnice je mapované ID senzoru povinné; chybějící nebo neznámé cíle jsou bezpečně zahozeny.",
            "bullet2": "U entit událostí vyberte přijímané typy událostí, pokud mají být započítány jen některé stisky nebo gesta.",
            "warning": "Rozložení dat události patří integraci zdroje a může se změnit. Po aktualizaci této integrace to vyzkoušejte.",
            "body2": "Ruční externí zdroj událostí naslouchá jednomu přesnému názvu události sběrnice Home Assistant a mapuje vybraná pole dat na ID senzoru, název, typ, stav a časové razítko.",
            "body": "Entita události Home Assistant představuje jednorázový výskyt, například stisk tlačítka nebo zvonění. RUBISE zjistí změnu jejího časového razítka a před vytvořením normalizované aktivity senzoru může volitelně filtrovat atribut event_type."
          },
          "troubleshooting": {
            "title": "15. Řešení potíží",
            "bullet7": "Zastaralé zobrazení: zkontrolujte stav synchronizace a vyřešte případnou viditelnou neuloženou změnu nebo konflikt.",
            "bullet3": "Neaktivní vstup: ověřte, že entita mění stav a že jsou spravovaný senzor i vazba zapnuté.",
            "bullet2": "Nesprávná skupina zdroje: zkontrolujte původ a vazbu spravovaného senzoru v Senzorech nebo v jeho správci zdroje.",
            "bullet5": "Ignorovaná událost: ověřte přesný název události, filtr typu události, mapování ID senzoru a pole dat.",
            "bullet4": "Nedostupná akce: zkontrolujte registr schopností, příznaky funkcí, dostupnost entity a přesnou službu.",
            "body": "Sledujte řetězec od integrace, které entita patří, přes stav Home Assistant, zjišťování RUBISE, uloženou vazbu a politiku až po výslednou akci.",
            "bullet1": "Chybějící entita: obnovte, ověřte, že existuje v Home Assistant, a zkontrolujte, zda její doménu podporuje příslušné zobrazení zjišťování.",
            "bullet6": "Chybějící oznámení: v Oznámeních vyzkoušejte výsledné zařízení a v Historii oznámení zkontrolujte stavy Přijato, Selhalo nebo Přeskočeno."
          },
          "overview": {
            "title": "1. K čemu slouží Zařízení",
            "bullet2": "Akce alarmu registrují ovladatelné entity Home Assistant pro Recepty.",
            "bullet1": "Senzory alarmu připojují vstupy aktivity ke spravovanému řetězci senzorů.",
            "bullet3": "Zdroje událostí převádějí jednorázové události Home Assistant na spravovanou aktivitu senzorů.",
            "bullet4": "Zařízení pro oznámení registrují mobilní notifikační služby, ruční notifikační služby nebo vlastní cíle událostí Home Assistant.",
            "example": "Dveřní kontakt lze zjistit zde, připojit jako senzor alarmu, přiřadit do zóny a poté ho vyhodnocují zapnuté režimy zastřežení.",
            "body": "Zařízení zjišťuje kompatibilní entity, které už v Home Assistant existují, a pomáhá je připojit k RUBISE. Nenahrazuje integraci, které fyzické zařízení patří.",
            "body2": "Po prvotním přidání spravujte záznamy senzorů alarmu v Senzorech, akce v Receptech, směrování oznámení v Oznámeních a hardware specifický pro zdroj ve Správci MQTT, RF Bridge nebo Správci ESPHome."
          },
          "notificationDevices": {
            "title": "7. Zařízení pro oznámení",
            "bullet3": "Cíle entit notify volají zjištěnou entitu notify.* podporovanou cestou akce notify. Hodí se pro integrace, které zpřístupňují entity místo jednotlivých služeb.",
            "bullet5": "Výstupy událostí spustí nastavenou událost Home Assistant s omezenou, verzovanou obálkou pro automatizace a externí mosty; nejsou to push zařízení.",
            "warning": "To, že Home Assistant přijme volání notifikační služby, neprokazuje, že telefon zprávu zobrazil nebo že ji někdo přečetl. U ostatních typů cílů přijetí rovněž potvrzuje jen to, že Home Assistant přijal požadavek na službu, akci nebo událost.",
            "bullet1": "Cíle mobilní aplikace používají služby notify.mobile_app_* a mohou podporovat akce, chování doručení specifické pro platformu a události potvrzení Companion.",
            "bullet4": "Cíle starších služeb notify zachovávají kompatibilitu s nainstalovanými službami notify, které nelze vyjádřit jako entitu notify.",
            "bullet2": "Cíle push v prohlížeči HTML5 používají notifikační službu HTML5 v Home Assistant. Odeslání ovlivňuje stav prohlížeče a oprávnění; potvrzení pouze pro Companion a mobilní akce nejsou dostupné.",
            "example": "Zde zjistěte telefon Companion, cíl prohlížeče HTML5 nebo entitu notify; nastavte a vyzkoušejte cíl a Oznámení otevřete, až když potřebujete skupiny, trasy událostí, šablony nebo Historii.",
            "body": "Zařízení pro oznámení registrují cíle odeslání pomocí jednoho sdíleného modelu RUBISE. Podporované cíle zahrnují služby mobilní aplikace Companion App, push v prohlížeči HTML5, entity notify, starší služby notify a Výstupy událostí Home Assistant. Registrace automaticky nepřidá cíl do každého pravidla oznámení.",
            "bullet8": "Použijte postup Vyzkoušet daného cíle a zkontrolujte jeho přenos, platnou politiku a výsledek potvrzení, než se začnete spoléhat na směrování alarmu, SOS nebo Upozornění senzorů.",
            "bullet7": "Každý cíl nastavte zde: zapnutí, jazyk, výchozí chování a chování podle závažnosti, vynucení hlasitosti, potvrzení, eskalace i diagnostika platformy používají kanonické nastavení Oznámení.",
            "bullet6": "Automatické zjišťování zaznamenává metadata vlastnictví Home Assistant a tiše neslučuje cíle, které mají jen náhodou podobné názvy.",
            "body2": "Každý cíl deklaruje své schopnosti. RUBISE udržuje směrování, jazyk, šablony, skupiny a Historii konzistentní a zapíná jen funkce, které zvolený přenos dokáže bezpečně podporovat.",
            "bullet12": "Skupiny, směrování událostí, šablony, správa politiky eskalace a historie odeslání zůstávají v Oznámeních. Tato stránka upravuje záznam cíle, aniž by tato úložiště duplikovala.",
            "bullet10": "Cíle prohlížeče HTML5 zahrnují opravu, opětovnou kontrolu, opětovné načtení integrace, zkoušku a pokyny k výslovné výměně. Přijetí služby není důkaz, že prohlížeč oznámení zobrazil.",
            "bullet9": "U osobního zařízení Companion přiřaďte jednoho uživatele RUBISE a zkontrolujte zabezpečené schválení, náhradní PIN, výchozí politiku chráněných akcí, vlastní nastavení akcí a připravenost. Sdílená zařízení nebo zařízení jen pro oznámení se nemohou vydávat za uživatele.",
            "bullet11": "Odebrání z RUBISE je vratné a potlačí opětovné zjištění. Obnovení vrátí cíl vypnutý; po kontrole obnovených tras ho zapněte záměrně. Trvalé smazání zachovává pravidla potlačení životního cyklu dokumentovaná RUBISE."
          },
          "examples": {
            "title": "12. Typické příklady nastavení",
            "bullet4": "Světlo alarmu: zaregistrujte světlo a v Receptech přidejte reakci na stav Spuštěn alarm.",
            "bullet1": "Dveřní kontakt: připojte binary_sensor.entry_door, zvolte Dveře, přiřaďte zónu Vstup a nastavte zpoždění vstupu.",
            "bullet5": "Událost zvonku: namapujte entitu události na spravovaný zdroj a použijte postup jen pro oznámení.",
            "body": "Začněte jedním vstupem a jedním neškodným výstupem, ověřte celou cestu a teprve potom přidávejte další zařízení.",
            "bullet2": "Pohyb: připojte binární senzor pohybu, přiřaďte zónu Interiér a zapněte tuto zónu jen ve vhodných režimech.",
            "example": "Zdroj vyzkoušejte v Home Assistant, připojte ho v Zařízeních, ověřte ho v Senzorech, přiřaďte jeho politiku a nakonec proveďte řízenou zkoušku od začátku do konce.",
            "bullet3": "Upozornění na únik: připojte binární senzor vlhkosti a použijte Upozornění senzorů nebo režim jen upozornění, pokud nikdy nemá spustit poplach při vloupání."
          },
          "discovery": {
            "title": "2. Zjišťování a vlastnictví",
            "bullet1": "Senzory spravované přes MQTT se spravují ve Správci MQTT.",
            "bullet2": "Integrované nebo externí senzory RF Bridge se spravují v RF Bridge.",
            "bullet3": "Vazby entit Home Assistant a vlastní spravované záznamy se spravují v Senzorech.",
            "bullet4": "Zrcadla vytvořená RUBISE jsou seskupena zvlášť, aby se nepřipojila podruhé.",
            "bullet5": "Zjišťování nepřebírá vlastnictví entity od integrace Home Assistant, která ji vytvořila.",
            "warning": "Nevažte zrcadlo RUBISE zpět do RUBISE. Použijte akci správy zdroje zobrazenou u řádku.",
            "example": "Integrovaný binární senzor RF Bridge je v Zařízeních pouze informativní, protože jeho spárovaný spravovaný senzor už existuje v RF Bridge a v Senzorech.",
            "body": "Obnovení načte aktuální stavy Home Assistant a metadata registru. RUBISE zařazuje spravované zdroje podle uloženého původu a vazeb dříve, než použije méně spolehlivá metadata entity."
          },
          "safeTesting": {
            "title": "14. Kontrolní seznam bezpečného zkoušení",
            "bullet1": "Nejprve ověřte stav nebo událost zdrojové entity v Home Assistant.",
            "bullet4": "U oznámení odešlete nejdřív na jedno zkušební zařízení a teprve potom zkoušejte skupiny.",
            "bullet2": "Připojte jedno zařízení a ověřte jeho spravovaný záznam a vlastnictví zdroje.",
            "bullet6": "Poté zkontrolujte Historii alarmu, Historii oznámení a diagnostiku zdroje.",
            "bullet3": "U akcí zvolte neškodný cílový stav a vyhněte se odemknutí, sirénám nebo destruktivním skriptům.",
            "body": "Zkoušejte, když je alarm odstřežen, lidé jsou informováni a je k dispozici známý způsob odstřežení.",
            "warning": "Dialog Nápovědy k Zařízením je jen pro čtení, ale ovládací prvky Vyzkoušet jinde mohou provádět skutečná volání služeb.",
            "bullet5": "U vstupů alarmu zastřežte řízený režim, vyzkoušejte zamýšlené zpoždění a odstřežte dříve, než dojde k eskalaci."
          },
          "compatibility": {
            "title": "3. Kompatibilní entity Home Assistant",
            "bullet2": "Zdroje událostí používají entity event.*; externí zdroje událostí mohou také naslouchat pojmenované události sběrnice Home Assistant.",
            "bullet1": "Třída zařízení Home Assistant mění význam a zobrazení, ale neprokazuje, že je senzor bezpečný pro použití v alarmu.",
            "bullet3": "Nedostupné a neznámé entity zůstávají viditelné pro diagnostiku, ale nespoléhejte na ně, dokud není jejich integrace v pořádku.",
            "example": "Číselný teplotní senzor není přímo vstup alarmu. Vytvořte v Home Assistant pomocníka Práh nebo šablonový binární senzor a připojte tento binární senzor.",
            "body2": "Automatické zjišťování akcí uvádí entity light, switch, button, select, number, script, scene a siren. Registr schopností může navíc modelovat cíle lock, cover, fan, input_boolean a media_player, pokud jsou zaregistrovány podporovaným nebo ručním postupem.",
            "body": "Zjišťování vstupů alarmu přijímá entity binary_sensor. Rozpoznává třídy zařízení dveře, otvor, pohyb, okno, garážová vrata, přítomnost, kouř, vlhkost, vibrace, plyn, oxid uhelnatý, sabotáž, zámek, zvuk, problém, bezpečnost a baterie, zatímco ostatní binární senzory zůstávají k dispozici pro záměrné ruční posouzení."
          },
          "manualFallbacks": {
            "title": "8. Ruční přidání a záložní řešení",
            "bullet1": "Přidat ruční senzor alarmu přijímá přesné ID entity binary_sensor.",
            "bullet4": "Ruční zdroje událostí vyžadují přesný název události a výslovná mapování polí.",
            "bullet2": "Ruční cíle akcí vyžadují přesnou cestu entity nebo služby a je třeba je zkoušet opatrně.",
            "bullet3": "Ruční notifikační služby vynechávají předponu notify., pokud tak formulář popisuje ID služby.",
            "warning": "Do názvů ani dat událostí nikdy nevkládejte přístupové tokeny, hesla, PIN, hodnoty štítků, tajné klíče webhooků ani přihlašovací údaje brokeru.",
            "bullet5": "Ruční záznam zůstává závislý na integraci Home Assistant, které patří, a může se stát nedostupným, pokud je daná entita nebo služba přejmenována.",
            "example": "Pokud je podporovaná notifikační služba nainstalována, ale nebyla zjištěna, přidejte její přesnou službu notify a v Oznámeních odešlete málo rizikovou zkušební zprávu.",
            "body": "Ruční přidání existuje pro entity nebo služby, které bezpečné zjišťování nedokáže zařadit. Vyžaduje přesné identifikátory a neobchází běžnou kontrolu platnosti."
          },
          "statesTesting": {
            "title": "11. Stavy, dostupnost a zkoušení",
            "bullet2": "Ověřte, že se entity událostí aktualizují při každém zamýšleném stisku nebo gestu.",
            "bullet4": "Ověřte, že jsou notifikační služby zapnuté, a vyzkoušejte každé výsledné zařízení.",
            "bullet5": "Zkoušky opakujte po přejmenování entit, opětovném načtení integrací, aktualizacích firmwaru nebo změnách registru.",
            "bullet1": "Před připojením ověřte ve Vývojářských nástrojích Home Assistant, že se binární senzory přepínají mezi vypnuto a zapnuto.",
            "bullet3": "Ověřte, že cíle akcí nabízejí očekávanou podporovanou akci, a před zkouškou zkontrolujte varování.",
            "example": "Dveře zobrazené jako nedostupné opravte v jejich integraci ještě před zkoušením režimů alarmu.",
            "body": "Stav entity Home Assistant jsou živá provozní data. RUBISE nezpůsobí, že nedostupná entita bude spolehlivá tím, že ji zaregistruje."
          },
          "limits": {
            "title": "16. Omezení a pokročilé pokyny k Home Assistant",
            "bullet1": "V tomto postupu Zařízení jsou přímými vstupy alarmu pouze entity binary_sensor.",
            "bullet3": "Vlastní události a ruční záložní volání služeb vyžadují pokročilé znalosti Home Assistant.",
            "bullet4": "Nepodporovaná data před použitím v RUBISE normalizujte pomocníky Práh nebo Šablona v Home Assistant.",
            "bullet5": "Pro konfiguraci a diagnostiku specifickou pro zdroj použijte Správce MQTT, RF Bridge nebo Správce ESPHome.",
            "bullet2": "Zjišťování je založené na doménách a nezaručuje, že je fyzické zařízení vhodné pro použití v zabezpečení.",
            "bullet6": "RUBISE neopravuje rádiové pokrytí, doručování mobilních push oznámení, firmware zařízení ani nedostupné integrace Home Assistant.",
            "example": "Složité transformace ponechte v pomocnících nebo automatizacích Home Assistant a RUBISE zpřístupněte jen malé, stabilní rozhraní tvořené binárním senzorem, událostí nebo službou.",
            "body": "Zařízení záměrně nabízí bezpečné přidávání, nikoli univerzální editor entit ani nástroj pro tvorbu automatizací. Za integrace, pomocníky, šablony, změny registru entit a dostupnost služeb odpovídá nadále Home Assistant."
          },
          "unsupportedData": {
            "title": "10. Zpřístupnění nepodporovaných dat",
            "bullet3": "Přiřaďte vhodnou třídu zařízení binárního senzoru, aby Home Assistant zobrazoval zapnuto a vypnuto smysluplně.",
            "bullet1": "Použijte pomocníka Práh, když se má číselný senzor stát aktivním nad limitem nebo pod ním.",
            "bullet2": "Použijte šablonový binární senzor pro podmínky zahrnující několik entit nebo nestandardní stavy.",
            "bullet4": "V šablonovém binárním senzoru použijte delay_on nebo delay_off, když je třeba šum zdroje záměrně stabilizovat.",
            "warning": "RUBISE používá stav binárního senzoru, který obdrží. Špatný práh nebo šablona může vyvolat falešné poplachy nebo skrýt skutečný stav.",
            "body": "Vstupy alarmu RUBISE jsou binární zdroje aktivity. Číselná, textová nebo složená data před připojením převeďte na smysluplný binární senzor Home Assistant.",
            "example": "Aktuální vzor YAML pro Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Pokud stačí jeden číselný práh, raději použijte pomocníka Práh."
          },
          "customEvents": {
            "title": "9. Výstupy událostí a kompatibilní automatizace",
            "bullet1": "Použijte stálý název události malými písmeny, který odpovídá pravidlům ověření projektu, a zdokumentujte posluchače, který ji vlastní.",
            "bullet3": "Minimální výstup vynechává volitelné podrobnosti pro integrace, které potřebují jen kontext směrování a výsledku; standardní výstup poskytuje běžná bezpečná pole pro řešení potíží.",
            "bullet4": "Příjemci událostí musí před jednáním ověřit verzi schématu a pole a měli by ignorovat pole, kterým nerozumějí.",
            "example": "Vytvořte cíl Výstup událostí, naslouchejte jeho události v automatizaci Home Assistant, ověřte verzi obálky a přeposílejte jen pole, která cíl potřebuje.",
            "warning": "Nepřeposílejte úplnou obálku události nedůvěryhodnému systému. I upravený kontext oznámení může prozradit informace o domácnosti, alarmu, incidentu nebo příjemci.",
            "bullet2": "Kanonická obálka je verzovaná a omezená. Určuje událost, kategorii, snímek cíle, vykreslený obsah, politiku, bezpečný kontext a časové razítko, aniž by odhalila tajné údaje spustitelných akcí.",
            "body": "Výstupy událostí umožňují RUBISE vyslat událost sběrnice Home Assistant pro automatizaci nebo kompatibilní most. Používají stejný model směrování oznámení, ale nevolají telefon, prohlížeč ani notifikační službu.",
            "bullet5": "Udržujte příjemce idempotentní, protože restarty, opakování nebo duplicitní události z nadřazeného zdroje mohou ovlivnit externí pracovní postupy.",
            "body2": "Zvolte přímý režim pro nastavený název události nebo sdílený režim pro společnou výstupní událost RUBISE. Standardní a minimální předvolby určují, kolik bezpečného kontextu je zahrnuto."
          }
        },
        "openAria": "Otevřít nápovědu k Zařízením",
        "snapshot": {
          "notifications": "Cíle oznámení",
          "current": "Aktuální zobrazení Zařízení",
          "inputs": "Zjištěné binární senzory",
          "events": "Zjištěné entity událostí",
          "outputs": "Zjištěné entity akcí"
        },
        "intro": "Zjistěte, jak RUBISE vyhledává entity Home Assistantu a propojuje alarmové senzory, cíle akcí, zdroje událostí a cíle oznámení.",
        "safetyNote": "Zařízení jsou centrum pro zprovoznění. Připojení entity mění nastavení RUBISE, ale tento průvodce jen pro čtení nikdy neukládá, netestuje ani neovládá zařízení."
      },
      "sensors": {
        "related": {
          "rfBridge": "Otevřít RF Bridge",
          "sos": "Otevřít SOS / Nátlak",
          "zones": "Otevřít Zóny",
          "modes": "Otevřít Režimy",
          "sensorAlerts": "Otevřít Upozornění senzorů",
          "history": "Otevřít Historii alarmu",
          "mqttDiagnostics": "Otevřít diagnostiku MQTT",
          "recipes": "Otevřít Spouštěče chytrého zastřežení",
          "mqtt": "Otevřít nastavení senzorů MQTT",
          "devices": "Otevřít poplachové senzory v Zařízeních"
        },
        "title": "Nápověda k senzorům",
        "sections": {
          "bestPractices": {
            "title": "Osvědčené postupy",
            "body": "Upřednostňujte výslovnou identitu, jediný zdroj pravdy a opatrné výchozí hodnoty.",
            "bullet2": "Nevracejte zrcadla kompatibility zpět do řetězce, ze kterého vznikla.",
            "bullet4": "Neznámé nebo nedostupné zdroje ponechte mimo chráněné režimy, dokud nejsou ověřeny.",
            "bullet5": "Před smazáním senzoru zdokumentujte závislosti zón, režimů, upozornění, SOS a receptů.",
            "bullet1": "Používejte stabilní ID a popisné názvy, které určují fyzické umístění a účel.",
            "bullet3": "Zamítejte zachované vstupy alarmu a zdroje MQTT či událostí ověřujte v důvěryhodné síti."
          },
          "troubleshooting": {
            "title": "Řešení potíží",
            "body": "Sledujte selhání od přenosu zdroje přes identitu, mapování a pravidla až po konečný výsledek alarmu.",
            "bullet6": "Neočekávané duplicity: zkontrolujte více vazeb, přeposílání kompatibilních událostí a zrcadlené entity.",
            "bullet5": "Neshoda RF: zkontrolujte spárovaný protokol/kód a případnou kolizi mezi integrovaným a externím kompatibilním zdrojem.",
            "bullet4": "Entita HA ignorována: ověřte, že entita stále existuje, je dostupná a přešla do nastaveného aktivního stavu.",
            "bullet2": "Řádek se zobrazil, ale alarm ne: zkontrolujte stav zapnutí, umístění jen pro upozornění, zónu, aktuální režim, mapování události a stav alarmu.",
            "bullet3": "MQTT ignorováno: zkontrolujte připravenost odběru, příznak zachování, přesné textové mapování, cestu JSON, sdílené ID senzoru a důvod v diagnostice.",
            "bullet1": "Nezobrazil se žádný řádek: ověřte, že je správce zdroje zapnutý, přihlášený k odběru nebo naslouchá a používá očekávané téma, entitu, kód nebo typ události."
          },
          "sources": {
            "title": "Vlastnictví zdroje",
            "bullet3": "Entita HA: zdrojovou entitu vlastní Home Assistant; RUBISE sleduje její stav prostřednictvím vazby.",
            "bullet4": "Vlastní: RUBISE nebo externí integrace vlastní doručování událostí pro ručně vytvořenou identitu.",
            "bullet5": "Nespravované: aktivita existuje bez kanonického spravovaného záznamu a automaticky se jí nedůvěřuje.",
            "bullet1": "Integrovaný RF Bridge: RF Bridge vlastní párování a rádiová metadata; Správce senzorů zrcadlí spravovanou identitu.",
            "bullet6": "Normalizace externích událostí: mapování převede vybranou událost Home Assistantu na spravovanou událost senzoru.",
            "bullet2": "MQTT: MQTT Manager vlastní odběry a přenos obsahu; vazba v Senzorech mapuje obsah na normalizované události.",
            "body": "Popisek zdroje říká, který podsystém vlastní zjišťování a přenos. Správce senzorů vlastní sdílenou identitu a pravidla alarmu."
          },
          "ha": {
            "title": "Senzory z entit Home Assistantu",
            "bullet3": "Zvolte aktivní stavy odpovídající skutečné doméně a třídě zařízení entity.",
            "bullet1": "Pomocí Zařízení -> Poplachové senzory vyhledejte a připojte podporované entity binary_sensor.",
            "bullet4": "Nevažte zrcadlo kompatibility vytvořené RUBISE zpět do téhož řetězce zpracování senzorů.",
            "body": "Vazby entit Home Assistantu sledují existující entitu a převádějí nastavené aktivní stavy na události RUBISE.",
            "bullet2": "Zdrojovou entitu stále vlastní Home Assistant; pokud ji tam smažete, vazba RUBISE zůstane nedostupná, dokud ji neopravíte nebo neodeberete."
          },
          "zonesModes": {
            "title": "Zóny a režimy zastřežení",
            "bullet2": "Přesunutím senzoru se změní, která pravidla režimů na úrovni zóny se na něj vztahují.",
            "bullet3": "Výjimky senzorů pro konkrétní režim mohou přepsat širší chování zóny.",
            "bullet1": "Nové senzory mohou začínat v Nepřiřazeno, dokud je záměrně nezařadíte.",
            "body": "Zóny seskupují senzory podle oblasti nebo účelu. Režimy zastřežení určují, které zóny a výjimky senzorů jsou chráněny.",
            "bullet4": "Po změně zóny dveřního, obvodového nebo vnitřního senzoru zkontrolujte pravidla zpoždění vstupu a okamžitého spuštění."
          },
          "edgeCases": {
            "title": "Důležité okrajové případy",
            "bullet2": "Nedostupná entita Home Assistantu nemůže poskytnout novou změnu stavu.",
            "bullet3": "Zachovaná zpráva MQTT může být přijata, ale záměrně zamítnuta.",
            "bullet1": "Vypnutý senzor může mít stále starou historii, ale běžně se neúčastní.",
            "bullet5": "Smazání a opětovné vytvoření ID představuje novou instanci senzoru, i když se viditelné ID znovu použije.",
            "body": "Zdroj může být v pořádku, zatímco jeho vazba nebo pravidla brání výsledku alarmu; může to platit i obráceně.",
            "bullet4": "Dvě vazby jedné identity mohou vytvořit duplicitní aktivitu, pokud zdroj neposkytuje stabilní ID událostí nebo chování prodlevy."
          },
          "security": {
            "title": "Zabezpečení a soukromí",
            "bullet1": "Používejte ověřované MQTT, omezený přístup k síti, přesná témata a nezachované bezpečnostní zprávy.",
            "bullet4": "U externích integrací uplatňujte nejnižší oprávnění a napadený zdroj před prošetřením vypněte.",
            "bullet2": "Úpravy senzorů, mazání, mapování externích událostí a nastavení zdrojů chraňte stávajícím pravidlem Zámku konfigurace.",
            "bullet3": "Běžná diagnostika by neměla odhalovat surový obsah, přihlašovací údaje, PINy, štítky, tajné údaje webhooků ani souřadnice.",
            "body": "Vstupy senzorů mohou spouštět bezpečnostní akce, proto je třeba přenosy a přístup k nastavení považovat za důvěryhodná ovládací rozhraní.",
            "warning": "Důvěryhodný přenos neznamená, že je důvěryhodné každé příchozí ID senzoru. Identitu a pravidla je stále nutné nastavit záměrně."
          },
          "useCases": {
            "title": "Běžné vzory nastavení",
            "body": "Pro každý fyzický zdroj zvolte jednu jasnou cestu vlastnictví.",
            "bullet5": "Integrace událostí třetí strany: mapování externí události na stabilní spravované ID.",
            "bullet2": "Vnitřní PIR: mapování pohybu aktivní/neaktivní se seskupením aktivity pro čitelnou historii.",
            "bullet4": "Existující zařízení MQTT: vazba jednotlivého senzoru na přesné téma se zakázanými zachovanými zprávami.",
            "bullet1": "Dveřní kontakt: stavové mapování otevřeno/zavřeno, zóna u vchodu nebo obvodová zóna, volitelné zpoždění vstupu.",
            "bullet3": "Senzor kouře nebo vody: výslovné mapování zjištěno / návrat do normálu, upozornění zaměřená na bezpečnost a pečlivě zvolená účast v alarmu."
          },
          "custom": {
            "title": "Vlastní spravované senzory",
            "bullet3": "Za spolehlivé doručování a deduplikaci odpovídá nadále externí integrace.",
            "bullet1": "Vlastní senzor bez vazby je nečinný, dokud aktivitu nevloží test nebo integrace.",
            "warning": "Ruční vložení je provozní test a může spustit alarm, pokud to aktuální pravidla dovolují.",
            "bullet2": "Pro jeden fyzický zdroj ponechte stejné ID senzoru po celou dobu jeho existence, aby zóny, historie a pravidla zůstaly konzistentní.",
            "body": "Vlastní senzor je stabilní spravovaná identita pro ruční testování nebo externí integraci, která nepoužívá vestavěného správce zdroje."
          },
          "overview": {
            "title": "Co dělá Správce senzorů",
            "bullet3": "Samotná historie aktivity automaticky neučiní neznámý zdroj důvěryhodným ani způsobilým spustit alarm.",
            "bullet2": "RF Bridge, MQTT, entity Home Assistantu, vlastní integrace i externí události vstupují do jednoho normalizovaného řetězce zpracování senzorů.",
            "bullet1": "Spravovaný senzor má stabilní ID senzoru, zobrazovaný název, typ, stav zapnutí, metadata zdroje, vazby a kontext pravidel.",
            "body": "Správce senzorů je kanonický registr identity senzorů a pravidel alarmu. Sekce zdrojů jsou jen pohledy na tytéž spravované záznamy, nikoli samostatné databáze senzorů."
          },
          "controls": {
            "title": "Co ovládací prvky mění",
            "warning": "Vložení aktivity používá skutečný řetězec zpracování senzorů. Použijte je jen pro záměrný test.",
            "bullet2": "Obnovení statistik vymaže odvozená počítadla, nikoli spravovaný senzor ani jeho nastavení.",
            "bullet4": "Smazání zohledňuje zdroj a po potvrzení odstraní spravovaný záznam i vlastněné odkazy.",
            "body": "Úpravy mění pole identity a pravidel. Ovládací prvky vazeb mění způsob, jakým zdroj k identitě dospívá.",
            "bullet3": "Vymazání historie odstraní zaznamenanou aktivitu podle pojistek údržby, nikoli definici senzoru.",
            "bullet1": "Zapnutí nebo vypnutí řídí, zda se senzor účastní běžného zpracování; historii nemaže."
          },
          "mqtt": {
            "title": "Senzory a vazby MQTT",
            "bullet4": "Zachované bezpečnostní zprávy se ve výchozím stavu zamítají, aby se zabránilo jejich přehrání po restartu.",
            "bullet3": "Sdílená témata mohou vyžadovat shodné ID senzoru, aby zpráva dorazila jen k zamýšlené vazbě.",
            "warning": "Příkazy, přihlašovací údaje, načtení štítků ani události aktivních alarmových senzorů nikdy neodesílejte s příznakem zachování MQTT.",
            "bullet1": "Vazba jednotlivého senzoru se přihlásí k odběru jednoho přesného nevyhrazeného tématu a mapuje nastavené textové nebo JSON hodnoty.",
            "bullet2": "Textová mapování jsou ve výchozím stavu přesná a rozlišují velikost písmen. Cesty JSON jsou jednoduché cesty vlastností oddělené tečkami, nikoli úplné výrazy JSONPath.",
            "bullet5": "Poškozený, nemapovaný, neodpovídající, zachovaný nebo neodebíraný obsah alarm nespustí; bezpečný důvod zjistíte v Diagnostice MQTT.",
            "body": "MQTT může doručovat normalizované obecné události senzorů nebo jednoduchý stav jednotlivých senzorů. Obě cesty vstupují do běžného řetězce zpracování spravovaných senzorů."
          },
          "unmanaged": {
            "title": "Nespravované zdroje aktivity",
            "bullet2": "Zdroj povyšte až po zjištění jeho původu, typu a zamýšlené zóny.",
            "bullet1": "Jsou viditelné pro kontrolu a diagnostiku, ale automaticky se jim nedůvěřuje jako běžným alarmovým senzorům.",
            "bullet3": "Pravidla automatického povýšení by se měla omezit na důvěryhodné přenosy a správně utvořené normalizované události.",
            "body": "Nespravované řádky se objevily v aktivitě nebo statistikách, ale zatím nemají kanonický spravovaný záznam senzoru.",
            "warning": "Neznámé ID může být šum, zastaralá integrace nebo nedůvěryhodný zdroj událostí. Před povýšením je prověřte."
          },
          "externalEvents": {
            "title": "Normalizace externích událostí",
            "bullet3": "Náhled ověří mapování, aniž by odeslal událost alarmu.",
            "bullet4": "Zacházení s neznámým senzorem určuje, zda se nová identita ignoruje, zkontroluje, nebo povýší.",
            "warning": "Normalizujte jen události z důvěryhodných integrací. Jinak se z události Home Assistantu může stát vstup alarmu.",
            "bullet2": "Pro jeden vyhrazený zdroj použijte statické ID senzoru, pro důvěryhodný proud událostí z více senzorů dynamickou cestu.",
            "body": "Mapování externí události naslouchá jednomu typu události Home Assistantu a převádí její pole na normalizovanou událost senzoru RUBISE.",
            "bullet1": "Nastavte typ události a cesty vlastností pro ID senzoru a událost; název, typ, stav a časové razítko jsou volitelné."
          },
          "testing": {
            "title": "Bezpečné přidání a otestování senzoru",
            "bullet4": "Během každého ostrého testu alarmu mějte k dispozici oprávněný způsob odstřežení.",
            "warning": "Nástroje náhledu nic nemění; Vložení aktivity a skutečné události zdrojů ano.",
            "bullet1": "Nejprve použijte párování RF, Diagnostiku MQTT, stav entity Home Assistantu nebo vlastní test zdrojové integrace.",
            "bullet2": "Potvrďte spravované ID, typ, stav zapnutí, zónu, účast v režimech a očekávané mapování aktivní / návrat do normálu.",
            "bullet3": "První test fyzické aktivity proveďte při odstřeženém systému a ověřte historii, než vyzkoušíte řízený zastřežený režim.",
            "body": "Začněte u vlastníka zdroje, vytvořte nebo vyhledejte identitu, ověřte její vazbu a před testem při zastřežení potvrďte pravidla."
          },
          "pipeline": {
            "title": "Normalizovaný řetězec zpracování událostí",
            "bullet4": "Normalizovaná událost může aktualizovat stav a historii, aniž by spustila alarm.",
            "bullet1": "Přenos zdroje přijme událost a převede ji na identitu spravovaného senzoru.",
            "bullet2": "Typ senzoru a přiřazená událost určují chování aktivní, neaktivní, otevřeno, zavřeno, zjištěno nebo návrat do normálu.",
            "bullet3": "O výsledku rozhodují stav zapnutí, umístění jen pro upozornění, příslušnost k zóně, pravidla režimu, zpoždění vstupu a další pojistky.",
            "body": "RUBISE převede každý podporovaný zdroj na normalizovanou událost senzoru a teprve poté uplatní pravidla senzoru, zóny, režimu a alarmu."
          },
          "identity": {
            "title": "Identita senzoru a stabilní ID",
            "bullet1": "Změna zobrazovaného názvu nemění ID senzoru.",
            "bullet3": "Skutečné spravované smazání odstraní vlastněné odkazy a uvolní ID pro záměrné opětovné použití.",
            "warning": "Nevkládejte do ID ani názvů senzorů PINy, štítky, přihlašovací údaje, souřadnice ani jiná tajemství.",
            "bullet2": "Stejnou spravovanou identitu může napájet několik vazeb, pokud představují tentýž fyzický senzor.",
            "body": "ID senzoru je vnitřní smlouva RUBISE napříč vazbami, zónami, režimy, historií, upozorněními, recepty i integracemi."
          },
          "states": {
            "title": "Typy senzorů, stavy a události",
            "bullet1": "Zdroje dveří, kontaktů a oken se obvykle mapují na otevřeno a zavřeno.",
            "bullet4": "S neznámými typy se zachází opatrně, dokud není nastaven jejich význam.",
            "bullet3": "Kouř, oxid uhelnatý, voda a vibrace by měly používat výslovné mapování zjištěno / návrat do normálu nebo mokro / sucho.",
            "bullet5": "Události dálkových ovladačů a tlačítek vyžadují výslovné pravidlo, než smějí vyžadovat akce alarmu, SOS nebo receptů.",
            "bullet2": "Zdroje pohybu a PIR se obvykle mapují na aktivní a neaktivní; opakovanou aktivitu lze pro zobrazení seskupit, aniž by se zdržela první událost alarmu.",
            "body": "Typ senzoru dává událostem význam. Dveře a kontakty mají stav; pohyb, vibrace, kouř, voda a vzdálené vstupy mohou používat jiný význam aktivního stavu a návratu do normálu."
          },
          "sosRecipes": {
            "title": "SOS, recepty a vzdálené vstupy",
            "bullet3": "Dálkovým ovladačům a tlačítkovým senzorům přiřaďte jeden jasný účel, aby se předešlo duplicitním akcím.",
            "body": "Nouzové zdroje a spouštěče automatizací používají výslovná pravidla nad spravovanou identitou senzoru.",
            "bullet1": "Zdroje SOS / Nátlak se nastavují samostatně a mohou být jen nouzové, nebo se mohou účastnit i alarmu.",
            "warning": "Nouzové vstupy a vstupy automatizací testujte až poté, co upozorníte každého, kdo může dostat oznámení nebo vyvolat akce hardwaru.",
            "bullet2": "Spouštěče chytrého zastřežení mohou požádat o zastřežení běžným řetězcem zpracování alarmu; nikdy neobcházejí jeho pravidla stavu a oprávnění."
          },
          "history": {
            "title": "Historie, statistiky a teplotní mapa",
            "bullet4": "Historie alarmu zaznamenává výsledky alarmu, nikoli každou zprávu na úrovni přenosu.",
            "bullet3": "Diagnostika RF a protokoly zdrojů mohou uchovávat kontext přenosu odděleně od běžné historie senzorů.",
            "bullet2": "Obnovení statistik, vymazání historie aktivity, vyčištění teplotní mapy a spravované smazání jsou odlišné operace.",
            "bullet1": "Seskupení aktivity mění jen zobrazení; první normalizovaná událost stále okamžitě dosáhne vyhodnocení alarmu.",
            "body": "Aktivita senzorů podporuje nedávnou aktivitu, historii senzorů, statistiky, analytiku teplotní mapy a kontext incidentů alarmu."
          },
          "rf": {
            "title": "Integrované a externí senzory RF",
            "warning": "Než zdroj RF otestujete při zastřeženém systému, ověřte protokol, kód, typ senzoru a zónu.",
            "bullet3": "Externí kompatibilní události jsou jen výstupní a nikdy se do RUBISE nepřijímají zpět jako pozorování RF.",
            "bullet4": "Smazání integrovaného senzoru RF odstraní jeho spárovaný záznam v RF Bridge prostřednictvím vlastnícího správce.",
            "bullet1": "Spravovaný název nebo typ upravte zde; metadata integrovaného RF se synchronizují zpět do spárovaného záznamu.",
            "bullet2": "Volitelné binární senzory RF v Home Assistantu jsou zrcadla kvůli kompatibilitě, nikoli druhý zdroj, který by se měl vracet do RUBISE.",
            "body": "Integrované senzory 433 MHz párujte a diagnostikujte v RF Bridge. Spárovaný záznam se zrcadlí do Správce senzorů se stejným stabilním ID senzoru."
          },
          "alerts": {
            "title": "Upozornění senzorů a senzory jen pro upozornění",
            "bullet2": "Aktivita jen pro upozornění se může stále zobrazit v historii senzorů a diagnostice.",
            "bullet3": "Plány, prodlevy mezi upozorněními, cíle a chování odesílání patří k pravidlu Upozornění senzorů.",
            "warning": "Přesunutí chráněného senzoru do zóny jen pro upozornění jej vyřadí ze spouštění alarmu ve všech režimech.",
            "body": "Upozornění senzorů mohou oznamovat aktivitu senzorů nezávisle na hlavním životním cyklu alarmu.",
            "bullet1": "Skrytá zóna jen pro upozornění ponechá senzor dostupný pro Upozornění senzorů, ale vyloučí jej z běžného spouštění alarmu."
          }
        },
        "snapshot": {
          "managed": "Spravované senzory",
          "enabled": "Zapnuté senzory",
          "alertOnly": "Senzory jen pro upozornění",
          "unassigned": "Nepřiřazené senzory",
          "externalMappings": "Mapování externích událostí",
          "unmanaged": "Nespravované zdroje aktivity"
        },
        "intro": "Pochopte identitu senzoru, vlastnictví zdroje, vazby, účast v alarmu, testování a bezpečné odebrání v RUBISE Home Alarm.",
        "safetyNote": "Změny senzorů mohou změnit, co spouští alarm. Než se na senzor spolehnete, zkontrolujte jeho zónu, stav zapnutí, vazby a účast v režimech."
      },
      "cameras": {
        "snapshot": {
          "managed": "Spravované kamery",
          "alerts": "Kanály s povolenými upozorněními",
          "alarm": "Kanály s povoleným alarmem"
        },
        "related": {
          "sensors": "Otevřít Senzory",
          "zones": "Otevřít Zóny",
          "modes": "Otevřít Režimy",
          "alerts": "Otevřít Upozornění senzorů",
          "cameras": "Otevřít Kamery"
        },
        "sections": {
          "testing": {
            "title": "Testování",
            "bullet1": "Test nepotlačuje ostré zpracování alarmu. Při zastřeženém systému testujte opatrně.",
            "bullet2": "Zkontrolujte poslední detekci, dostupnost zdroje, hloubku fronty a stav opětovného připojení ONVIF.",
            "body": "Spusťte pasivní test detekce z kamery, zvlášť vyvolejte Osobu a obecný Pohyb a ověřte, že do cesty alarmu vstoupí jen nastavený senzor Osoba."
          },
          "privacy": {
            "title": "Soukromí",
            "warning": "Nevkládejte adresy URL streamů s hesly do názvů kamer, témat ani popisků ručních zdrojů.",
            "body": "RUBISE ukládá identitu kamery, typ detekce, časové razítko a kontext alarmu. Nenahrává video, zvuk, obličeje ani snímky pořízené při nastavení."
          },
          "onvif": {
            "title": "Přímé ONVIF",
            "bullet1": "Vyhledejte místní zařízení nebo zadejte jeho soukromou IP adresu a port, otestujte přihlašovací údaje a poté zkontrolujte profily a témata.",
            "bullet3": "Přihlašovací údaje uchovává konfigurační záznam HA, nikoli registr kamer RUBISE ani přenosná záloha Senzorů.",
            "bullet2": "Přímá témata začínají jen jako diagnostika. Než kanál Osoba povýšíte, sledujte skutečné téma a přesnou booleovskou položku.",
            "warning": "Selhání připojení ONVIF ovlivní jen tuto přímou kameru; po obnovení do jiné instalace HA znovu spárujte přihlašovací údaje.",
            "body": "Pokud je kamera již nastavena v Home Assistantu, použijte entity HA ONVIF. Přímé ONVIF je určeno pro místní kamery, které potřebují samostatnou cestu událostí."
          },
          "sources": {
            "title": "Zdroje kamer",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC a snímky jsou cesty pro média, nikoli zdroje detekce.",
            "bullet1": "Ruční vazbu použijte pro NVR, šablonové entity a analytiku mimo zařízení kamery. Kanál oddělte ve Správci senzorů, pokud potřebuje jinou zónu.",
            "body": "Zařízení kamer v Home Assistantu automaticky zpřístupňují binární senzory a entity událostí téhož zařízení, včetně zařízení s několika video profily ONVIF."
          },
          "overview": {
            "title": "Vlastnictví kamery",
            "body": "Kamera je zařízení s nezávislými schopnostmi pro média a detekci. RUBISE využívá metadata detekce; video, kodeky, streamy a ovládání výrobce spravuje Home Assistant a integrace kamery."
          },
          "alerts": {
            "title": "Upozornění a stav",
            "bullet1": "Stav systému varuje, pokud chybí nebo není dostupný zapnutý, aktivně používaný zdroj detekce z kamery.",
            "body": "Upozornění a Spuštění alarmu jsou nezávislá nastavení kanálu. Pravidla Upozornění senzorů mohou cílit na přesné kanály jednoho Senzoru kamery. Samotné offline médium neodebírá platnost funkční entitě detekce."
          },
          "media": {
            "title": "Média a ovládání",
            "bullet2": "Pro ovládání výrobce a nastavení streamu použijte integraci HA, která kameru vlastní.",
            "bullet1": "Zdroj pouze s videem nemůže spustit alarm bez entity detekce.",
            "body": "Otevřít kameru použije zobrazení kamery Home Assistantu. Pořídit snímek vyžádá jednorázový obrázek přes proxy HA pro nastavení a v RUBISE jej neukládá."
          },
          "recovery": {
            "title": "Oprava a obnova",
            "bullet2": "Přenosné zálohy Senzorů obsahují metadata a kanály kamer, ale ne hesla přímého ONVIF.",
            "bullet1": "Vypnuté kamery si ponechají záznamy, ale nezpracovávají události. Vyloučené kamery zůstávají mimo aktivní zjišťování.",
            "body": "Obnovením schopností přidáte nové entity detekce HA, aniž byste nahradili stávající přiřazení. Znovu navažte stávající kanál, abyste zachovali jeho ID ve Správci senzorů."
          },
          "personOnly": {
            "title": "Nastavení alarmu jen pro osoby",
            "warning": "Nové kanály se sledují pasivně; trasy upozornění a alarmu jsou zpočátku vypnuté.",
            "bullet1": "Obecný Pohyb nechte jen sledovaný, nebo zapněte Upozornění senzorů bez zapnutí spouštění alarmu.",
            "bullet2": "Název kanálu může naznačovat detekci osob, ale nedokazuje, že se události doručují. Nejprve ověřte živý přechod.",
            "body": "Zaregistrujte kameru, zapněte Spuštění alarmu na jejím sledovaném kanálu Osoba a poté přiřaďte její spravovaný Senzor kamery do zóny u vchodu v části Senzory nebo Zóny. Tam také zvolte účast v zastřežených režimech."
          }
        },
        "title": "Nápověda ke kamerám",
        "intro": "Propojte detekce z kamer s RUBISE, aniž by se přenos videa nebo analýza přesouvaly do integrace alarmu.",
        "safetyNote": "Změny detekce z kamer mohou ovlivnit pokrytí alarmu. Než se na ni spolehnete, ověřte přesný zdroj Osoba a jeho zónu."
      }
    },
    "notificationDependencyHealth": {
      "action": "Zkontrolovat odebraná zařízení",
      "notifications": "{{count}} tras oznámení je ovlivněno odebranými zařízeními. Zkontrolujte obnovení nebo trasy nahraďte.",
      "notifications_one": "{{count}} trasa oznámení je ovlivněna odebranými zařízeními. Zkontrolujte obnovení nebo trasu nahraďte.",
      "notifications_few": "{{count}} trasy oznámení jsou ovlivněny odebranými zařízeními. Zkontrolujte obnovení nebo trasy nahraďte.",
      "recipes": "{{count}} závislostí oznámení chytrého zastřežení nebo rychlého zastřežení je ovlivněno odebranými zařízeními.",
      "recipes_one": "{{count}} závislost oznámení chytrého zastřežení nebo rychlého zastřežení je ovlivněna odebranými zařízeními.",
      "recipes_few": "{{count}} závislosti oznámení chytrého zastřežení nebo rychlého zastřežení jsou ovlivněny odebranými zařízeními.",
      "sos": "{{count}} závislostí odesílání SOS nebo důvěryhodných zařízení je ovlivněno odebranými zařízeními. Bezpečnostní oprávnění vyžaduje ruční opětovné schválení.",
      "sos_one": "{{count}} závislost odesílání SOS nebo důvěryhodného zařízení je ovlivněna odebranými zařízeními. Bezpečnostní oprávnění vyžaduje ruční opětovné schválení.",
      "sos_few": "{{count}} závislosti odesílání SOS nebo důvěryhodných zařízení jsou ovlivněny odebranými zařízeními. Bezpečnostní oprávnění vyžaduje ruční opětovné schválení."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Náhled obnovy",
        "package": "Importovat šifrovaný balíček",
        "export": "Exportovat šifrovaný balíček",
        "apply": "Obnovit odpovídající položky",
        "raw": "Obnovit surový trezor a klíč",
        "download": "Stáhnout šifrovaný balíček"
      },
      "title": "Obnova trezoru otisků prstů",
      "raw": {
        "vault": "Soubor surového trezoru otisků prstů",
        "key": "Soubor surového klíče trezoru otisků prstů"
      },
      "package": {
        "file": "Šifrovaný balíček pro obnovu",
        "passphrase": "Heslo balíčku pro obnovu",
        "newPassphrase": "Nové heslo balíčku pro obnovu"
      },
      "errors": {
        "fileRequired": "Vyberte všechny požadované soubory pro obnovu.",
        "fileTooLarge": "Soubory pro obnovu otisků prstů mohou mít nejvýše 4 MB."
      },
      "preview": "Shodných: {{matched}}, konfliktů: {{conflicts}}, ignorovaných: {{ignored}}.",
      "exported": "Šifrovaný balíček pro obnovu otisků prstů byl stažen.",
      "acknowledgement": "Rozumím, že tato operace pracuje s opakovaně použitelným materiálem pro autorizaci modulů.",
      "description": "Obnovte opakovaně použitelný materiál pro autorizaci modulů Grow odděleně od běžných přenositelných záloh.",
      "restored": "Chybějící odpovídající položky trezoru byly obnoveny. Každá dotčená čtečka nyní vyžaduje nové ověření naživo.",
      "warning": "Tento materiál může autorizovat chráněné moduly otisků prstů. Exportované balíčky uchovávejte offline a nikdy je nezahrnujte do diagnostiky ani běžných záloh."
    },
    "mqttWizard": {
      "title": "Přidat senzor MQTT",
      "steps": {
        "confirm": "Potvrzení",
        "details": "Název",
        "done": "Hotovo",
        "listen": "Naslouchání",
        "ecosystem": "Typ zařízení",
        "import": "Výběr zařízení",
        "test": "Zkouška",
        "protect": "Ochrana"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Senzory přijímané rádiovým přijímačem rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Dveřní, okenní a pohybové senzory Shelly a vstupy Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Spínače a vstupy Tasmota zapojené ke kontaktu dveří, okna nebo pohybu."
        },
        "generic": {
          "name": "Jiné zařízení",
          "description": "Jakékoli jiné zařízení: zadejte téma, které se má poslouchat."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Senzory Zigbee přes Zigbee2MQTT. Lze je také importovat všechny najednou."
        },
        "tasmota_rf": {
          "name": "Tasmota RF Bridge",
          "description": "Senzory 433 MHz přijímané zařízením Sonoff RF Bridge s firmwarem Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Binární senzory ESPHome publikující do MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Senzory 433 MHz přijímané zařízením OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Zařízení",
        "topic": "Téma",
        "code": "Kód",
        "sensorType": "Typ senzoru",
        "name": "Název",
        "sensorId": "ID senzoru",
        "stateField": "Pole stavu",
        "health": "Hlášení stavu",
        "learnTopic": "Téma k naslouchání",
        "baseTopicHelp": "Obvykle zigbee2mqtt.",
        "baseTopic": "Základní téma Zigbee2MQTT",
        "sensorIdHelp": "Malá písmena, číslice a podtržítka.",
        "learnTopicHelp": "Například home/garage/#. Zástupný znak pro celého brokera není povolen.",
        "protection": "Ochrana",
        "advanced": "Pokročilé"
      },
      "actions": {
        "listen": "Začít naslouchat",
        "stop": "Zastavit",
        "back": "Zpět",
        "next": "Další",
        "add": "Přidat senzor",
        "refresh": "Obnovit",
        "useSecondCode": "Použít",
        "finish": "Dokončit",
        "saving": "Ukládání…",
        "addAnother": "Přidat další",
        "listenAgain": "Naslouchat znovu",
        "importDevices": "Importovat zařízení",
        "importSelected": "Importovat: {{count}}",
        "importSelected_one": "Importovat: {{count}}",
        "importSelected_few": "Importovat: {{count}}",
        "swap": "Prohodit obě hodnoty",
        "advanced": "Nastavit místo toho ručně",
        "turnOnInput": "Zapnout vstup senzorů MQTT",
        "walkTest": "Spustit úplný obchůzkový test"
      },
      "values": {
        "open": "Otevřeno",
        "closed": "Zavřeno",
        "detected": "Zjištěno",
        "clear": "V klidu",
        "active": "Aktivní",
        "inactive": "Neaktivní",
        "wet": "Mokro",
        "dry": "Sucho"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "žádné",
        "tamper": "sabotáž",
        "signal": "signál",
        "battery": "baterie"
      },
      "badges": {
        "likely": "Nejpravděpodobnější",
        "alreadyAdded": "Již přidáno",
        "bothStates": "Zachyceny oba stavy",
        "messages": "Zpráv: {{count}}",
        "messages_one": "Zpráv: {{count}}",
        "messages_few": "Zpráv: {{count}}"
      },
      "codeLabel": "Kód {{code}}",
      "errors": {
        "nameRequired": "Zadejte název.",
        "unknown_preset": "Neznámý typ zařízení.",
        "invalid_topic": "Téma není platné.",
        "nothingSelected": "Vyberte alespoň jedno zařízení.",
        "topic_required": "Zadejte téma k naslouchání.",
        "invalid_base_topic": "Základní téma není platné.",
        "sensor_id_exists": "Senzor s tímto ID už existuje.",
        "generic": "Senzor MQTT se nepodařilo nastavit.",
        "noActiveValue": "Pro aktivovaný stav nebyla zachycena žádná hodnota.",
        "binding_overlap": "Toto téma a hodnotu už používá jiný senzor.",
        "idFormat": "V ID senzoru použijte malá písmena, číslice a podtržítka.",
        "topic_too_broad": "Toto téma by poslouchalo celého brokera. Použijte užší téma.",
        "mqtt_unavailable": "Most MQTT neběží. Nejprve zapněte most MQTT ve Správci MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT neodpovědělo. Zkontrolujte základní téma a zda Zigbee2MQTT běží.",
        "mqtt_bridge_off": "Vstup senzorů MQTT je vypnutý. Nejprve ho zapněte.",
        "unknown_zone": "Tato zóna už neexistuje. Vyberte jinou.",
        "invalid_protection": "Vyberte, jak má senzor chránit váš domov.",
        "ha_mqtt_not_set_up": "Integrace MQTT v Home Assistantu není nastavena. Nejprve ji přidejte v části Nastavení → Zařízení a služby.",
        "broker_disconnected": "Home Assistant není připojen k brokeru MQTT. Zkontrolujte brokera a integraci MQTT."
      },
      "listenEnded": "Naslouchání zastaveno",
      "confirmed": "Oba stavy potvrzeny.",
      "waiting": "Čeká se na senzor…",
      "done": "Přidáno senzorů: {{count}}.",
      "done_one": "Přidán senzor: {{count}}.",
      "done_few": "Přidány senzory: {{count}}.",
      "listening": "Naslouchání… zbývá {{seconds}} s",
      "autoClears": "Sám se vrátí do klidu za {{seconds}} s",
      "loadingDevices": "Načítá se seznam zařízení Zigbee2MQTT…",
      "noDevices": "Nebyly nalezeny žádné podporované senzory Zigbee2MQTT.",
      "willTurnOnInput": "Vstup senzorů MQTT se po uložení zapne.",
      "nothingHeard": "Nic se neozvalo. Zkontrolujte typ zařízení a naslouchejte znovu.",
      "triggerNow": {
        "openmqttgateway": "Teď senzor aktivujte: otevřete dveře nebo stiskněte tlačítko dálkového ovladače.",
        "rtl_433": "Teď senzor aktivujte: otevřete dveře nebo stiskněte tlačítko dálkového ovladače.",
        "generic": "Teď senzor aktivujte. Zařízení, která pošlou zprávu, se zobrazí níže.",
        "tasmota": "Teď senzor aktivujte: otevřete dveře nebo okno, nebo stiskněte tlačítko.",
        "esphome": "Teď senzor aktivujte: otevřete dveře nebo okno, nebo projděte kolem pohybového senzoru.",
        "shelly": "Teď senzor aktivujte: otevřete dveře nebo okno, nebo projděte kolem pohybového senzoru.",
        "zigbee2mqtt": "Teď senzor aktivujte: otevřete dveře nebo okno, projděte před pohybovým senzorem nebo stiskněte tlačítko.",
        "tasmota_rf": "Teď senzor aktivujte: otevřete dveře nebo stiskněte tlačítko dálkového ovladače. Senzory RF opakují svůj kód několikrát; to je normální."
      },
      "unconfirmedNote": "Byl zachycen jen jeden stav. Můžete pokračovat, ale nejprve zkontrolujte hodnoty.",
      "inputOff": "Vstup senzorů MQTT je vypnutý, takže senzory MQTT zatím nemohou ovlivnit alarm.",
      "doOpposite": "Teď udělejte opak (zavřete dveře nebo okno), aby RUBISE mohl potvrdit oba stavy.",
      "ecosystemIntro": "Odkud senzor posílá své zprávy MQTT? RUBISE za vás doplní téma a hodnoty.",
      "importIntro": "Vyberte senzory k přidání. U každého se za vás nastaví pole stavu, hodnoty otevřeno/zavřeno, dostupnost a baterie.",
      "secondCode": "Hned po tomto kódu přišel další kód ({{code}}). Pokud jde o dveřní senzor s oddělenými kódy pro otevření a zavření, použijte ho jako kód pro zavření.",
      "readiness": {
        "blocked": {
          "input": "Vstup senzorů MQTT je vypnutý, takže senzory MQTT zatím nemohou ovlivnit alarm.",
          "broker": "Home Assistant se právě teď nemůže spojit s vaším brokerem MQTT.",
          "haMqtt": "Integrace MQTT v Home Assistantu zatím není nastavena, takže RUBISE neslyší žádné zařízení MQTT."
        },
        "haMqtt": {
          "fix": "Nastavit MQTT",
          "label": "Integrace MQTT v Home Assistantu",
          "help": "Přidejte integraci MQTT (například s doplňkem brokeru Mosquitto) v části Nastavení → Zařízení a služby."
        },
        "title": "Než začnete",
        "broker": {
          "fix": "Otevřít nastavení MQTT",
          "label": "Připojeno k brokeru MQTT",
          "help": "Zkontrolujte, zda broker běží a zda jsou adresa, uživatelské jméno a heslo integrace MQTT správné."
        },
        "input": {
          "label": "Vstup senzorů MQTT v RUBISE",
          "help": "Zapne most MQTT a vazby jednotlivých senzorů."
        },
        "allReady": "MQTT je připojeno a vstup senzorů je zapnutý."
      },
      "test": {
        "waiting": "Čeká se na senzor…",
        "message": "zpráva",
        "received": "Přijato: {{state}}",
        "policyOff": "Při zastřežení ignorováno: {{modes}}.",
        "policyInstant": "{{mode}}: alarm se spustí okamžitě.",
        "trigger": {
          "moment": "Teď senzor jednou aktivujte. RUBISE zde ukáže, až ho zachytí.",
          "stateful": "Teď senzor jednou otevřete a zavřete. RUBISE zde ukáže, až ho zachytí."
        },
        "policyNotify": "Kdykoli upozorní skupinu {{group}} a nikdy nespustí alarm.",
        "policyDelay": "{{mode}}: na odstřežení máte {{seconds}} s, než se alarm spustí.",
        "triggerMany": "Každý senzor jednou aktivujte. U každého se objeví zatržítko, až ho RUBISE zachytí.",
        "sensorAlertsOn": "Upozornění senzorů byla vypnutá a nyní jsou zapnutá, takže lze odesílat oznámení o nebezpečích."
      },
      "protect": {
        "none": "Bez zóny",
        "suggested": "Doporučeno",
        "notify": "Upozorňovat kdykoli",
        "noAlarmType": "Tlačítka a dálkové ovladače nikdy nespouštějí alarm; použijte je v Receptech.",
        "noneHelp": "Nedoporučeno: senzor se počítá v každém režimu zastřežení, s vlastním zpožděním vstupu daného režimu.",
        "noneWarning": "Bez zóny je tento senzor aktivní v každém režimu zastřežení: {{summary}}.",
        "noTargets": "Ve skupině {{group}} zatím nikdo není, takže by oznámení nikam nedorazila. Přidejte telefon v části Oznámení.",
        "notifyHelp": "Nikdy nespustí alarm. Kdykoli se aktivuje, zastřežen či ne, pošle oznámení skupině {{group}}.",
        "introHazard": "Senzory kouře, úniku vody a CO vás obvykle upozorňují kdykoli, místo aby spouštěly poplach proti vloupání.",
        "intro": "Jak má tento senzor chránit váš domov? Řádek pod každou volbou ukazuje, co dělá v jednotlivých režimech zastřežení."
      }
    },
    "zonePolicy": {
      "off": "Vypnuto",
      "instant": "Okamžitě",
      "delay": "{{seconds}} s na odstřežení",
      "unassignedWarning": "Bez zóny: aktivní v každém režimu zastřežení, s vlastním zpožděním daného režimu. Vyberte zónu v části Zóny.",
      "autoZone": "RUBISE zařadil senzor {{sensor}} do zóny {{zone}}, když se poprvé ohlásil.",
      "changeZone": "Změnit zónu"
    }
  },
  "history": {
    "title": "Historie alarmu",
    "subtitle": "Protokol událostí · aktivita senzorů · přehrání",
    "panelFailed": "Panel Historie alarmu se nepodařilo načíst",
    "loading": "Načítání...",
    "failedToLoad": "Načtení se nezdařilo",
    "failedToLoadData": "Data se nepodařilo načíst",
    "retry": "Zkusit znovu",
    "refresh": "Obnovit",
    "csvLabel": "CSV",
    "exportCsv": "Exportovat CSV",
    "print": "Tisk",
    "choosePrint": "Vyberte, co vytisknout",
    "theme": "Téma",
    "noDataTitle": "Zatím žádná data",
    "noDataDetail": "Události se zde zobrazí, jakmile budete alarm používat.",
    "newActivity": "Zjištěna nová aktivita alarmu",
    "dismiss": "Skrýt",
    "tabs": {
      "timeline": "Časová osa",
      "timelineShort": "Čas",
      "alarms": "Alarmy",
      "alarmsShort": "Alarm",
      "sensors": "Senzory",
      "sensorsShort": "Senz.",
      "users": "Uživatelé",
      "usersShort": "Uživ.",
      "heatmap": "Teplotní mapa",
      "heatmapShort": "Mapa",
      "maintenance": "Údržba",
      "maintenanceShort": "Údrž."
    },
    "date": {
      "today": "Dnes"
    },
    "common": {
      "unknown": "Neznámé",
      "unknownMode": "Neznámý režim",
      "unknownSensor": "Neznámý senzor",
      "unknownAction": "neznámá akce",
      "eventSingular": "{{count}} událostí",
      "eventSingular_one": "{{count}} událost",
      "eventSingular_few": "{{count}} události",
      "eventPlural": "{{count}} událostí",
      "eventPlural_one": "{{count}} událost",
      "eventPlural_few": "{{count}} události",
      "triggerSingular": "{{count}} spuštění",
      "triggerSingular_one": "{{count}} spuštění",
      "triggerSingular_few": "{{count}} spuštění",
      "triggerPlural": "{{count}} spuštění",
      "triggerPlural_one": "{{count}} spuštění",
      "triggerPlural_few": "{{count}} spuštění",
      "itemSingular": "{{count}} odpovídajících položek",
      "itemSingular_one": "{{count}} odpovídající položka",
      "itemSingular_few": "{{count}} odpovídající položky",
      "itemPlural": "{{count}} odpovídajících položek",
      "itemPlural_one": "{{count}} odpovídající položka",
      "itemPlural_few": "{{count}} odpovídající položky",
      "itemForDaySingular": "{{count}} odpovídajících položek pro tento den",
      "itemForDaySingular_one": "{{count}} odpovídající položka pro tento den",
      "itemForDaySingular_few": "{{count}} odpovídající položky pro tento den",
      "itemForDayPlural": "{{count}} odpovídajících položek pro tento den",
      "itemForDayPlural_one": "{{count}} odpovídající položka pro tento den",
      "itemForDayPlural_few": "{{count}} odpovídající položky pro tento den",
      "noEvents": "Žádné události"
    },
    "themes": {
      "light": "Světlý",
      "dark": "Tmavý",
      "system": "Systém"
    },
    "themeFamilies": {
      "current": "Aktuální téma",
      "blue": "Modré / Výchozí",
      "noir": "Noir",
      "red": "Červené",
      "gold": "Zlaté",
      "green": "Zelené",
      "pink": "Růžové",
      "barebones": "Minimalistické"
    },
    "modes": {
      "disarmed": "Odstřeženo",
      "armed_home": "Doma",
      "armed_away": "Pryč",
      "armed_night": "Noc",
      "armed_vacation": "Dovolená",
      "armed_custom_bypass": "Vlastní vyřazení",
      "triggered": "Spuštěn alarm",
      "pending": "Čeká",
      "arming": "Zastřežování"
    },
    "contexts": {
      "instant": "Okamžitě",
      "triggered": "Spuštěn alarm"
    },
    "results": {
      "success": "úspěch",
      "failure": "selhání",
      "blocked": "zablokováno",
      "warn": "varování",
      "cancelled": "zrušeno"
    },
    "actions": {
      "arm_home": "Zastřežit doma",
      "arm_away": "Zastřežit pryč",
      "arm_night": "Zastřežit na noc",
      "arm_vacation": "Zastřežit na dovolenou",
      "arm_custom_bypass": "Zastřežit s vlastním vyřazením",
      "disarm": "Odstřežit",
      "set_pin": "Nastavit PIN",
      "set_delays": "Nastavit zpoždění",
      "failed_pin": "Chybný PIN",
      "locked_out": "Uzamčení systému",
      "locked": "Zamítnuto (systém uzamčen)",
      "command_pin_cancelled": "Zadání PIN zrušeno",
      "history_purge_recoverable": "Historie vymazána",
      "history_cleanup": "Vyčištění historie",
      "history_restore": "Historie obnovena",
      "history_recovery_deleted": "Záloha pro obnovu smazána",
      "history_settings_update": "Nastavení historie aktualizováno",
      "armed_with_open_sensors": "Zastřeženo s otevřenými senzory",
      "entry_delay_started": "Zpoždění vstupu zahájeno",
      "configuration_updated": "Konfigurace aktualizována",
      "configuration_auto_configured": "Senzor nastaven automaticky",
      "configuration_created": "Položka konfigurace vytvořena",
      "configuration_deleted": "Položka konfigurace smazána",
      "tag_run": "Použit štítek"
    },
    "timeline": {
      "filters": {
        "trigger": "Spuštění alarmu",
        "trigger_event": "Spuštěný senzor",
        "sensor": "Událost senzoru",
        "user": "Zastřežit / Odstřežit",
        "system": "Systém"
      },
      "types": {
        "trigger": "Spuštění alarmu",
        "trigger_event": "Spuštěný senzor",
        "sensor": "Událost senzoru",
        "user": "Akce uživatele",
        "system": "Událost systému"
      },
      "openCalendar": "Otevřít kalendář",
      "calendar": "Kalendář",
      "noMatchingEvents": "Aktuálním filtrům neodpovídají žádné události.",
      "replay": "Přehrát",
      "session": "Relace",
      "details": {
        "mode": "Režim",
        "sensor": "Senzor",
        "events": "Události",
        "closed": "Zavřeno",
        "zone": "Zóna",
        "context": "Kontext",
        "id": "ID",
        "type": "Typ",
        "event": "Událost",
        "state": "Stav",
        "time": "Čas",
        "user": "Uživatel",
        "action": "Akce",
        "result": "Výsledek",
        "details": "Podrobnosti"
      }
    },
    "alarms": {
      "noTriggers": "Zatím nejsou zaznamenána žádná spuštění alarmu.",
      "noSubEvents": "Nejsou zaznamenány žádné dílčí události."
    },
    "sensors": {
      "noActivity": "Zatím není zaznamenána žádná aktivita senzorů."
    },
    "users": {
      "noActivity": "Zatím není zaznamenána žádná aktivita uživatelů.",
      "correctPinLockout": "Správný PIN – uzamčení vynuceno",
      "failedAttemptBefore": "{{count}} neúspěšných pokusů před správným kódem",
      "failedAttemptBefore_one": "{{count}} neúspěšný pokus před správným kódem",
      "failedAttemptBefore_few": "{{count}} neúspěšné pokusy před správným kódem",
      "failedAttemptsBefore": "{{count}} neúspěšných pokusů před správným kódem",
      "failedAttemptsBefore_one": "{{count}} neúspěšný pokus před správným kódem",
      "failedAttemptsBefore_few": "{{count}} neúspěšné pokusy před správným kódem",
      "timestamp": "Časové razítko",
      "userId": "ID uživatele",
      "details": "Podrobnosti",
      "pinEntered": "Zadaný PIN",
      "digits": "{{count}} číslic",
      "digits_one": "{{count}} číslice",
      "digits_few": "{{count}} číslice",
      "note": "Poznámka",
      "validPinRejected": "Platný PIN zamítnut – uzamčení systému je aktivní",
      "unknown": "Neznámý",
      "pinFailures": "Chybné PINy",
      "episode": "epizoda {{number}}",
      "attemptSingular": "{{count}} pokusů",
      "attemptSingular_one": "{{count}} pokus",
      "attemptSingular_few": "{{count}} pokusy",
      "attemptPlural": "{{count}} pokusů",
      "attemptPlural_one": "{{count}} pokus",
      "attemptPlural_few": "{{count}} pokusy",
      "lockedDuration": "uzamčeno {{duration}}",
      "noLockout": "bez uzamčení",
      "failedAttempts": "Neúspěšné pokusy",
      "systemLocked": "Systém uzamčen",
      "duringLockout": "Během uzamčení",
      "correctPin": "Správný PIN",
      "accessRejected": "Přístup zamítnut",
      "correctPinBadge": "SPRÁVNÝ PIN"
    },
    "heatmap": {
      "noData": "Pro teplotní mapu nejsou k dispozici žádná data senzorů.",
      "activeSensors": "Aktivní senzory",
      "events": "Události",
      "anomalies": "Anomálie",
      "days": "{{count}} dní",
      "days_one": "{{count}} den",
      "days_few": "{{count}} dny",
      "sensor": "Senzor",
      "eventSingular": "{{count}} událostí",
      "eventSingular_one": "{{count}} událost",
      "eventSingular_few": "{{count}} události",
      "eventPlural": "{{count}} událostí",
      "eventPlural_one": "{{count}} událost",
      "eventPlural_few": "{{count}} události",
      "noEvents": "žádné události",
      "anomaly": "Anomálie",
      "lastSeen": "Naposledy zaznamenán",
      "avgInterval": "Prům. interval",
      "samples": "Vzorky",
      "pattern": "Vzorec",
      "activeDays": "Aktivní dny",
      "totalEvents": "Události celkem",
      "stateBreakdown": "Rozpis stavů",
      "lessThanOneDay": "< 1 den",
      "avgDays": "{{count}} dní",
      "avgDays_one": "{{count}} den",
      "avgDays_few": "{{count}} dny",
      "inRange": "{{count}} v rozsahu",
      "inRange_one": "{{count}} v rozsahu",
      "inRange_few": "{{count}} v rozsahu",
      "activeInRange": "Aktivní v rozsahu",
      "trackedAnalytics": "Sledovaná analytika",
      "hiddenRows": "Skryté řádky",
      "showAllAnalytics": "Zobrazit všechny řádky analytiky",
      "showAllAnalyticsHelp": "Zahrnout sledované řádky analytiky, i když senzor ve vybraném rozsahu neměl žádnou aktivitu.",
      "hide": "Skrýt",
      "hideFromHeatmap": "Skrýt z teplotní mapy",
      "noActivityInRange": "Ve vybraném rozsahu ({{days}} dní) neměly aktivitu žádné senzory. Starší sledované senzory zobrazíte pomocí Zobrazit všechny řádky analytiky.",
      "status": {
        "current": "Aktuální",
        "inactive": "Neaktivní",
        "removed": "Odebráno",
        "history_only": "Pouze historie",
        "analytics_only": "Pouze analytika",
        "hidden": "Skryto"
      }
    },
    "calendar": {
      "previousMonth": "Předchozí měsíc",
      "nextMonth": "Další měsíc",
      "close": "Zavřít",
      "latest": "Nejnovější",
      "activeDaySingular": "{{count}} aktivních dní tento měsíc",
      "activeDaySingular_one": "{{count}} aktivní den tento měsíc",
      "activeDaySingular_few": "{{count}} aktivní dny tento měsíc",
      "activeDayPlural": "{{count}} aktivních dní tento měsíc",
      "activeDayPlural_one": "{{count}} aktivní den tento měsíc",
      "activeDayPlural_few": "{{count}} aktivní dny tento měsíc",
      "noActivityThisMonth": "Tento měsíc žádná aktivita",
      "jumpHere": "{{date}} – přejít sem",
      "weekdays": {
        "su": "Ne",
        "mo": "Po",
        "tu": "Út",
        "we": "St",
        "th": "Čt",
        "fr": "Pá",
        "sa": "So",
        "mon": "Po",
        "tue": "Út",
        "wed": "St",
        "thu": "Čt",
        "fri": "Pá",
        "sat": "So",
        "sun": "Ne"
      }
    },
    "replay": {
      "title": "Režim přehrávání",
      "stop": "Zastavit",
      "noEvents": "Žádné události k přehrání."
    },
    "printDialog": {
      "title": "Tisk: {{title}}",
      "description": "Než se vytvoří náhled tisku, zvolte dny a typy položek, které zahrnout.",
      "allDays": "Všechny dny",
      "latest7": "Posledních 7 dní",
      "latest30": "Posledních 30 dní",
      "clearDays": "Zrušit výběr dnů",
      "allTypes": "Vše: {{type}}",
      "clearTypes": "Zrušit výběr: {{type}}",
      "daysHelp": "Omezte archiv jen na data, která opravdu chcete mít na papíře.",
      "typesHelp": "Ponechte jen kategorie řádků, které jsou pro tento přehled důležité.",
      "noFilters": "Tato karta aktuálně nenabízí žádné další filtry tisku, takže se vytiskne celé zobrazení.",
      "cancel": "Zrušit",
      "print": "Tisk",
      "defaultRecentNote": "Ve výchozím stavu je nastaveno posledních 7 dní, aby byl náhled tisku lehký. Až budete potřebovat celý archiv, přepněte na všechny dny.",
      "allRowsSummary": "Všechny řádky z aktuální karty",
      "allDaysSummary": "všechny dny",
      "allTypesSummary": "všechny typy položek",
      "unableToPrepare": "Filtry tisku se nepodařilo připravit",
      "printFailed": "Tisk se nezdařil",
      "noDataForView": "Pro toto zobrazení nejsou žádná data.",
      "documentTitle": "Historie alarmu – {{title}}",
      "eventLog": "Protokol událostí RUBISE Home Alarm",
      "printed": "Vytištěno {{time}}",
      "rows": "Počet řádků: {{count}}",
      "rows_one": "Počet řádků: {{count}}",
      "rows_few": "Počet řádků: {{count}}",
      "footer": "Vygenerováno panelem Historie služby RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Časová osa",
      "alarms": "Alarmy",
      "sensors": "Senzory",
      "users": "Uživatelé",
      "heatmap": "Teplotní mapa (dny: {{days}})",
      "days": "Dny",
      "itemTypes": "Typy položek",
      "timelineItemTypes": "Typy položek časové osy",
      "alarmItemTypes": "Typy položek alarmu",
      "sensorEventTypes": "Typy událostí senzorů",
      "userActionTypes": "Typy akcí uživatelů",
      "daysColumns": "Dny / sloupce",
      "sensorStatus": "Stav senzorů",
      "triggerSummary": "Souhrn spuštění",
      "anomalySensors": "Senzory s anomálií",
      "activeSensors": "Aktivní senzory",
      "idleSensors": "Nečinné senzory",
      "statusAnomaly": "Anomálie",
      "statusActive": "Aktivní",
      "statusIdle": "Nečinný"
    },
    "csv": {
      "ts": "Časové razítko",
      "type": "Typ",
      "title": "Název",
      "start": "Začátek",
      "mode": "Režim",
      "initialSensor": "Počáteční senzor",
      "eventTs": "Časové razítko události",
      "eventSensor": "Senzor události",
      "zone": "Zóna",
      "context": "Kontext",
      "day": "Den",
      "sensorId": "ID senzoru",
      "sensorName": "Název senzoru",
      "sensorType": "Typ senzoru",
      "event": "Událost",
      "state": "Stav",
      "userId": "ID uživatele",
      "userName": "Jméno uživatele",
      "action": "Akce",
      "result": "Výsledek",
      "details": "Podrobnosti",
      "time": "Čas",
      "sensor": "Senzor",
      "id": "ID",
      "total": "Celkem",
      "lastSeen": "Naposledy zaznamenán",
      "status": "Stav"
    },
    "maintenance": {
      "title": "Údržba historie",
      "description": "Vyčistěte starou aktivitu, spravujte uchovávání a obnovte nedávné změny provedené při údržbě. Hlavním zobrazením historie zůstává Časová osa.",
      "adminPin": "PIN správce",
      "retention": {
        "title": "Pravidlo uchovávání",
        "description": "Zvolte, jak dlouho RUBISE uchovává viditelnou historii a zálohy pro obnovu. Uchovávání je omezeno na 30 dní nebo více; jedinou výjimkou jsou bezpečnostní události, které lze uchovávat navždy hodnotou -1.",
        "security": "Dny uchovávání bezpečnostních událostí",
        "foreverHint": "Hodnota -1 uchovává bezpečnostní události navždy. Jakákoli jiná hodnota se udržuje na 30 dnech nebo více.",
        "sensorActivity": "Dny uchovávání aktivity senzorů",
        "heatmap": "Dny uchovávání analytiky teplotní mapy",
        "recovery": "Dny obnovitelného vymazání",
        "minimumHelp": "Minimálně 30 dní.",
        "recoveryHelp": "Minimálně 30 dní. Zálohy pro obnovu vypršují podle tohoto pravidla uchovávání a ručně se zde nemažou.",
        "flushInterval": "Ukládat historii každých (sekund)",
        "flushIntervalHelp": "2–60 sekund; výchozí 10. Při výpadku napájení se mohou ztratit neuložené informativní záznamy historie. Bezpečnostní čítače a potvrzení se ukládají okamžitě.",
        "mergeInterval": "Slučovat historii každých (minut)",
        "mergeIntervalHelp": "1–1440 minut; výchozí 15. Ukládání žurnálu během slučování pokračuje.",
        "rfLearningHelp": "Tyto intervaly platí i pro učení RF. Uchovávání historie neodstraňuje trénovací data RF."
      },
      "counts": {
        "visibleEvents": "Viditelné události",
        "alarmTriggers": "Spuštění alarmu",
        "sensorActivity": "Aktivita senzorů",
        "sensorProfiles": "Profily senzorů",
        "visible_events": "Viditelné události",
        "activity_days": "Dny s aktivitou",
        "activity_events": "Události aktivity",
        "user_activity_days": "Dny s aktivitou uživatelů",
        "user_events": "Události uživatelů",
        "alarm_triggers": "Spuštění alarmu",
        "alarm_trigger_events": "Události spuštění",
        "sensor_stats": "Profily senzorů",
        "activity_sessions": "Relace aktivity",
        "heatmap_analytics": "Analytika teplotní mapy",
        "security_events": "Bezpečnostní události",
        "internalDiagnostics": "Interní diagnostika"
      },
      "scopes": {
        "sensorActivity": "Aktivita senzorů",
        "sensorActivityHelp": "Odstraní staré řádky aktivity senzorů z Časové osy a Senzorů.",
        "heatmapAnalytics": "Analytika teplotní mapy",
        "heatmapAnalyticsHelp": "Odstraní starou analytiku profilů senzorů z teplotní mapy.",
        "securityEvents": "Bezpečnostní události",
        "securityEventsHelp": "Zahrnuje spuštění alarmu a auditní řádky uživatelů a správců. Používejte jen při záměrné údržbě."
      },
      "cleanup": {
        "title": "Asistent čištění",
        "description": "Před vyčištěním si zobrazte náhled starých záznamů. Před odstraněním čehokoli se vytvoří záloha pro obnovu.",
        "olderThan": "Odstranit záznamy starší než (dny)",
        "securityWarning": "Bezpečnostní historie je citlivá z hlediska auditu. Zahrňte ji jen tehdy, když záměrně chcete vyčistit staré záznamy alarmu a uživatelů.",
        "confirmSecurity": "Chápu, že toto vyčištění zahrnuje bezpečnostní události.",
        "olderThanHelp": "Minimálně 14 dní. Nejprve si zobrazte náhled, abyste přesně potvrdili, co bude odstraněno.",
        "fullWarning": "Toto vyčištění by odstranilo veškerou aktuálně viditelnou Historii. Použijte je jen tehdy, když záměrně chcete vyčištění podobné úplnému vymazání.",
        "confirmFull": "Chápu, že toto vyčištění odstraní veškerou aktuálně viditelnou Historii."
      },
      "purge": {
        "title": "Obnovitelné vymazání",
        "description": "Okamžitě vymaže viditelnou Historii a ponechá zálohu pro obnovu po nastavenou dobu obnovy.",
        "warning": "Tím se aktuální data panelu Historie ihned skryjí. Záloha pro obnovu se dočasně ponechá, abyste ji mohli obnovit z této karty.",
        "confirm": "Chápu, že tím se nyní vymaže viditelná Historie.",
        "confirmHelp": "Záloha pro obnovu zůstává dostupná, dokud nevyprší podle pravidla uchovávání.",
        "quotaTitle": "Měsíční limit vymazání",
        "quotaHelp": "Zbývá {{remaining}} z {{limit}} obnovitelných vymazání pro {{month}}.",
        "quotaBlocked": "Měsíční limit obnovitelných vymazání byl dosažen. Nové zálohy vymazání jsou do příštího měsíce zablokovány."
      },
      "preview": {
        "title": "Náhled",
        "cutoff": "U záznamů starších než {{days}} dní by bylo dotčeno položek: {{total}}.",
        "total": "Dotčeno by bylo položek: {{total}}."
      },
      "recovery": {
        "title": "Zálohy pro obnovu",
        "description": "Zálohy se vytvářejí před obnovitelným vymazáním nebo vyčištěním a automaticky vypršují.",
        "snapshotTitle": "Záloha {{id}}",
        "created": "Vytvořeno {{time}}",
        "expires": "Vyprší {{time}}",
        "empty": "Nejsou k dispozici žádné zálohy pro obnovu.",
        "additiveHelp": "Obnova je doplňující: sloučí obnovené řádky zpět do aktuální Historie, aniž by nahradila novější záznamy.",
        "retentionManagedHelp": "Zálohy se odstraňují jen podle pravidla uchovávání, ne z tohoto rozhraní údržby."
      },
      "actions": {
        "saveSettings": "Uložit nastavení uchovávání",
        "previewCleanup": "Náhled vyčištění",
        "runCleanup": "Provést vyčištění",
        "previewPurge": "Náhled vymazání",
        "purgeVisible": "Vymazat viditelnou historii",
        "restoreMerge": "Obnovit sloučením",
        "restoreReplace": "Obnovit nahrazením",
        "deleteSnapshot": "Smazat zálohu",
        "restoreSnapshot": "Obnovit zálohu"
      },
      "messages": {
        "settingsSaved": "Nastavení historie uložena.",
        "purgeComplete": "Viditelná historie byla vymazána a obnova je k dispozici.",
        "cleanupComplete": "Vyčištění historie dokončeno.",
        "restoreComplete": "Záloha pro obnovu obnovena.",
        "snapshotDeleted": "Záloha pro obnovu smazána.",
        "heatmapSensorUnhidden": "Řádek teplotní mapy obnoven."
      },
      "errors": {
        "noHass": "API Home Assistantu není připraveno.",
        "loadFailed": "Data údržby historie se nepodařilo načíst.",
        "saveFailed": "Nastavení historie se nepodařilo uložit.",
        "previewFailed": "Náhled akce údržby se nepodařilo zobrazit.",
        "purgeFailed": "Viditelnou historii se nepodařilo vymazat.",
        "cleanupFailed": "Vyčištění se nepodařilo provést.",
        "restoreFailed": "Zálohu pro obnovu se nepodařilo obnovit.",
        "deleteFailed": "Zálohu pro obnovu se nepodařilo smazat.",
        "heatmapDisplayFailed": "Nastavení zobrazení teplotní mapy se nepodařilo aktualizovat."
      },
      "adminPinAction": "PIN správce pro chráněné akce",
      "adminPinActionHelp": "Vyžadován pro uložení nastavení, spuštění vyčištění, vymazání viditelné historie nebo obnovu záloh. Akce náhledu PIN nepotřebují.",
      "pinRequired": "Pro provedení této chráněné akce zadejte PIN správce.",
      "heatmapDisplay": {
        "title": "Zobrazení teplotní mapy",
        "description": "Spravujte, které řádky analytiky se v teplotní mapě zobrazí, aniž by se mazala historie nebo analytika senzorů.",
        "explanation": "Teplotní mapa nyní ve výchozím stavu ukazuje senzory s aktivitou ve vybraném rozsahu. Skryté řádky jsou skryté jen v zobrazení; historie alarmu a analytika teplotní mapy zůstávají dostupné, dokud je nesmaže vyčištění podle uchovávání.",
        "analyticsRetentionHelp": "Uchovávání analytiky teplotní mapy řídí pravidlo uchovávání výše a je nezávislé na rozsahu zobrazení teplotní mapy 7/14/30 dní.",
        "hiddenTitle": "Skryté řádky teplotní mapy",
        "hiddenEmpty": "Žádné řádky teplotní mapy nejsou skryté.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Zobrazit"
      }
    },
    "appearancePreview": {
      "alarm": "Spuštění alarmu",
      "sensor": "Aktivita senzoru",
      "user": "Akce uživatele",
      "title": "Náhled vzhledu"
    },
    "eventColorModes": {
      "themed": "Podle vybraného tématu",
      "semantic": "Zachovat barvy kategorií"
    },
    "appearance": "Vzhled",
    "themeFamily": "Barevné téma",
    "navigation": "Zobrazení historie",
    "eventColors": "Barvy událostí",
    "search": "Hledat v historii",
    "colorMode": "Světlý a tmavý režim",
    "appearanceDescriptions": {
      "semantic": "Zachovává odlišné barvy pro alarm, senzory a uživatele, takže kategorie událostí jsou okamžitě rozpoznatelné.",
      "themed": "Pro zvýraznění událostí používá vybrané barevné téma a zachovává popisky, ikony a přístupný text.",
      "family": "Mění povrchy panelu, ohraničení, zvýraznění, grafy a vybrané ovládací prvky, aniž by se změnil význam událostí."
    },
    "searchPlaceholder": "Hledat jména, akce, senzory, režimy a výsledky"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm spuštěn",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm zastřežen",
      "message": "Režim: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm zastřežen",
      "message": "{{user_name}} zastřežil(a) alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm odstřežen",
      "message": "Systém odstřežen"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm odstřežen",
      "message": "{{user_name}} odstřežil(a) alarm"
    },
    "failed_pin": {
      "title": "⚠️ Chybný pokus o zadání PIN",
      "message": "Možný neoprávněný přístup"
    },
    "locked_out": {
      "title": "🔒 Systém uzamčen",
      "message": "Příliš mnoho pokusů. Uzamčeno na {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Upozornění SOS / Nátlak",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor mlčí",
      "message": "{{sensor}} je neaktivní, počet dnů: {{days}}"
    },
    "sensor_alert": {
      "title": "⚠️ Upozornění senzoru",
      "message": "{{sensor}} zaznamenal aktivitu"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {{sensor_name}} byl otevřen"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {{sensor_name}} zaznamenal pohyb"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {{sensor_name}} zaznamenal vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {{sensor_name}} zaznamenal kouř"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {{sensor_name}} zaznamenal plyn"
    },
    "sensor_alert_test": {
      "title": "🧪 Zkušební upozornění",
      "message": "Test pravidla {{rule_name}}. Alarm nebyl spuštěn."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stále aktivní",
      "message": "Alarm je aktivní již {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Eskalace alarmu",
      "message": "Alarm je stále aktivní po {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Eskalace SOS",
      "message": "Incident SOS / Nátlak je stále aktivní po {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Eskalace SOS",
      "message": "Incident SOS / Nátlak je stále aktivní po {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm spuštěn",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Aktivní nouze SOS",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Aktivní nouze SOS",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Odstřežení přijato",
      "message": "Alarm byl odstřežen akcí v oznámení."
    },
    "alarm_action_disarm_rejected": {
      "title": "Odstřežení zamítnuto",
      "message": "Alarm se akcí v oznámení nepodařilo odstřežit."
    },
    "sos_action_clear_accepted": {
      "title": "SOS uzavřeno",
      "message": "Incident SOS byl uzavřen."
    },
    "sos_action_clear_rejected": {
      "title": "Uzavření SOS zamítnuto",
      "message": "Incident SOS se nepodařilo uzavřít."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrzeno",
      "message": "Incident SOS byl potvrzen. Až bude nouze vyřešena, uzavřete jej."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrzení SOS zamítnuto",
      "message": "Incident SOS se nepodařilo potvrdit."
    },
    "notification_action_expired": {
      "title": "Akce vypršela",
      "message": "Platnost této akce v oznámení bez PIN vypršela. Aktuální stav zobrazíte v aplikaci RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Akce již neplatí",
      "message": "Tato akce v oznámení již neodpovídá aktuálnímu stavu alarmu nebo incidentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je stále spuštěn",
      "message": "Alarm je spuštěn již {{duration_text}}. Poslední senzor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je stále spuštěn",
      "message": "Alarm je spuštěn již {{duration_text}}. Poslední senzor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {{incident_id}} je aktivní již {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {{incident_id}} je aktivní již {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {{incident_id}} je aktivní již {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {{incident_id}} je aktivní již {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Zahájeno zpoždění vstupu",
      "message": "Senzor {{sensor_name}} byl otevřen při stavu {{alarm_state_label}}. Odstřežte do {{remaining_text}}, aby se alarm nespustil."
    },
    "entry_delay_started_actionable": {
      "title": "Zahájeno zpoždění vstupu",
      "message": "Senzor {{sensor_name}} byl otevřen při stavu {{alarm_state_label}}. Odstřežte do {{remaining_text}}, aby se alarm nespustil."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Zpoždění vstupu odstřeženo",
      "message": "Varování ze zpoždění vstupu bylo odstřeženo."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Odstřežení během zpoždění vstupu zamítnuto",
      "message": "Varování ze zpoždění vstupu se akcí v oznámení nepodařilo odstřežit."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Rychlé zastřežení k dispozici",
      "message": "{{departure_entity_name}} opustil(a) domov. Klepnutím zastřežíte alarm v režimu {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Zastřežit alarm?",
      "message": "{{rule_name}} žádá o zastřežení alarmu v režimu {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm zastřežen: {{mode_label}}",
      "message": "Alarm byl zastřežen odchodem telefonu v {{time}} poté, co odešli: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Požadavek na zastřežení nebyl použit",
      "message": "Alarm je již zastřežen v režimu {{current_mode}}. Chcete-li režim změnit, odstřežte a zastřežte znovu."
    },
    "phone_departure_arm_failed": {
      "title": "Zastřežení při odchodu selhalo",
      "message": "Po odchodu se nepodařilo vyžádat režim {{mode_label}}. Důvod: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Zastřežení při odchodu přeskočeno",
      "message": "Profil {{profile_name}} nepožádal o zastřežení. Důvod: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Požadavek na zastřežení nebyl použit",
      "message": "Alarm je již zastřežen v režimu {{current_mode}}. Chcete-li režim změnit, odstřežte a zastřežte znovu."
    },
    "sensor_battery_low": {
      "title": "🪫 Slabá baterie",
      "message": "Baterie senzoru {{sensor}} je slabá"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{{sensor}} přestal hlásit"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotáž senzoru",
      "message": "{{sensor}} hlásí sabotáž"
    },
    "alarm_action_silence_accepted": {
      "title": "Siréna ztlumena",
      "message": "Siréna byla ztlumena. Alarm je stále spuštěn."
    },
    "alarm_action_silence_rejected": {
      "title": "Siréna nebyla ztlumena",
      "message": "Sirénu se akcí v oznámení nepodařilo ztlumit."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Zastřeženo s otevřenými senzory",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Velikost karty",
        "description": "Změňte měřítko karty alarmu na Přehledu pro dashboardy, tablety nebo nástěnné panely.",
        "custom": "Vlastní velikost",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Zobrazení SOS / nátlaku",
        "description": "Určete, jak Chytrá karta alarmu zobrazuje aktivní nouzové incidenty. Tichý nátlak zůstává skrytý, pokud jej výslovně nezapnete.",
        "showSosIncidents": {
          "label": "Zobrazovat incidenty SOS",
          "description": "Zobrazí na kartě viditelné incidenty SOS nebo hlasité paniky."
        },
        "showDuressIncidents": {
          "label": "Zobrazovat incidenty nátlaku",
          "description": "Zobrazí na této kartě incidenty tichého nátlaku. U sdílených nebo veřejných dashboardů nechte vypnuto."
        },
        "showButton": {
          "label": "Zobrazit viditelné tlačítko SOS",
          "description": "Přidá tlačítko SOS, které je třeba pro potvrzení podržet. Ve výchozím stavu je vypnuto, aby nedošlo k náhodné panice."
        },
        "holdSeconds": {
          "label": "Doba podržení tlačítka SOS",
          "description": "Jak dlouho je nutné viditelné tlačítko SOS podržet, než se zobrazí potvrzení."
        },
        "showAcknowledge": {
          "label": "Zobrazit akci potvrzení",
          "description": "Povolí kartě potvrzovat aktivní incidenty, pokud to backend dovolí."
        },
        "showClear": {
          "label": "Zobrazit akci uzavření",
          "description": "Povolí kartě uzavírat aktivní incidenty, pokud to backend dovolí."
        }
      }
    },
    "editor": {
      "size": "Velikost karty",
      "custom": "Vlastní",
      "customSize": "Vlastní velikost",
      "theme": "Motiv",
      "matchThemeElements": "Přizpůsobit ovládací prvky motivu",
      "themeGlow": "Záře motivu",
      "everyday": "Každodenní",
      "appearance": "Vzhled",
      "changed": "Změněno",
      "showHeaderIcon": "Zobrazit ikonu v záhlaví",
      "pinTakeoverEnabled": "Obrazovka potvrzení PINem",
      "pinTakeoverTimeout": "Časový limit potvrzení PINem",
      "keypadButtonSize": "Velikost tlačítek klávesnice",
      "keypadDensity": "Rozestupy klávesnice",
      "advancedKeypad": "Možnosti klávesnice",
      "keypadMode": "Chování klávesnice",
      "activeSensorLimit": "Zobrazené aktivní senzory",
      "recentActivityLimit": "Zobrazená nedávná aktivita",
      "general": "Obecné",
      "entity": "Entita",
      "name": "Název",
      "content": "Obsah",
      "keypadPin": "Klávesnice a PIN",
      "feedback": "Zpětná vazba"
    },
    "keypad": {
      "size": {
        "auto": "Automaticky",
        "small": "Malá",
        "medium": "Střední",
        "large": "Velká",
        "xl": "Extra velká",
        "custom": "Vlastní"
      },
      "density": {
        "compact": "Kompaktní",
        "balanced": "Vyvážené",
        "comfortable": "Pohodlné"
      }
    },
    "takeover": {
      "title": "Potvrzení příkazu",
      "prompt": "Pro potvrzení akce {{action}} zadejte platný PIN.",
      "cancel": "Zrušit",
      "ok": "OK",
      "timeout": "Zrušení za {{seconds}} s",
      "accepted": "Příkaz přijat",
      "cancelled": "Zadání PINu zrušeno",
      "expired": "Čas na zadání PINu vypršel",
      "invalidPin": "Neplatný PIN",
      "lockedOut": "Zablokováno",
      "commandRejected": "Příkaz odmítnut"
    },
    "layouts": {
      "monitorLabel": "Monitor senzorů",
      "recentCount": "{{count}} nedávných",
      "recentCount_one": "{{count}} nedávný",
      "recentCount_few": "{{count}} nedávné"
    },
    "sos": {
      "title": "Aktivní incident SOS",
      "duressTitle": "Aktivní nouzový incident",
      "active": "Aktivní",
      "acknowledged": "Potvrzeno",
      "activeFor": "aktivní {{time}}",
      "source": "Zdroj: {{source}}",
      "acknowledge": "Potvrdit",
      "acknowledgeWithPin": "Potvrdit PINem",
      "clear": "Uzavřít",
      "clearWithPin": "Uzavřít PINem",
      "acknowledgeCommand": "Potvrdit incident SOS",
      "clearCommand": "Uzavřít incident SOS",
      "noActiveIncident": "Žádný aktivní incident SOS",
      "button": "SOS",
      "buttonAria": "Podržením spustíte nouzový stav SOS",
      "buttonHold": "Podržte {{seconds}} s",
      "behaviors": {
        "silent_duress": "Tichý nátlak",
        "silent_disarm": "Tichý nátlak",
        "loud_panic": "Hlasitá panika",
        "incident_only": "Pouze incident",
        "trigger_alarm": "Spustit alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Poslední aktivita:",
      "lastActivityShortLabel": "Naposledy:"
    },
    "more": {
      "showAll": "Zobrazit vše",
      "back": "Zpět",
      "close": "Zavřít",
      "recentActivityTitle": "Nedávná aktivita",
      "activeSensorsTitle": "Aktivní senzory",
      "count": "{{count}} položek",
      "count_one": "{{count}} položka",
      "count_few": "{{count}} položky"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Čas aktivity",
        "elapsed": "Před jak dlouhou dobou",
        "clock": "Čas na hodinách",
        "both": "Obojí"
      },
      "moreViewMode": {
        "label": "Zobrazení dalších podrobností",
        "takeover": "Obrazovka karty",
        "dialog": "Vyskakovací okno"
      },
      "iconUrl": {
        "label": "Vlastní URL ikony",
        "description": "Volitelná URL obrázku. Pokud není dostupná, použije se znak RUBISE."
      },
      "hiddenAction": {
        "title": "Skrytá akce",
        "enabled": "Povolit skrytou akci",
        "description": "Volitelné skryté gesto pro nouzové akce / SOS bez zobrazení viditelného tlačítka SOS.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Vypnuto",
          "cornerTopLeft": "Podržet levý horní roh",
          "cornerTopRight": "Podržet pravý horní roh",
          "cornerBottomLeft": "Podržet levý dolní roh",
          "cornerBottomRight": "Podržet pravý dolní roh",
          "holdDisarm": "Podržet Odstřežit",
          "holdPinButton": "Podržet tlačítko klávesnice"
        },
        "holdSeconds": "Doba podržení",
        "pinButton": "Tlačítko klávesnice",
        "confirm": "Vyžadovat potvrzení",
        "disarmWarning": "Pokud Odstřežit otevře potvrzení PINem, nastavte jako zálohu gesto s tlačítkem klávesnice."
      }
    },
    "hiddenAction": {
      "ready": "Akce připravena",
      "confirm": "Potvrdit",
      "cancel": "Zrušit",
      "sent": "Akce odeslána",
      "failed": "Akce selhala",
      "prompt": "Potvrďte tuto akci, nebo ji zrušte."
    },
    "credentialAuth": {
      "ready": "Uživatel {{user}} byl ověřen",
      "nextAction": "Další povolená akce zastřežení nebo odstřežení použije tento přístupový údaj."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Chytrá karta RUBISE Home Alarm",
      "description": "Zaregistrujte zdroj vlastní karty RUBISE a poté restartujte nebo znovu načtěte Home Assistant, než kartu přidáte na dashboard.",
      "resource": {
        "title": "Zdroj karty",
        "register": "Zaregistrovat zdroj chytré karty",
        "check": "Zkontrolovat zdroj",
        "installed": "Nainstalováno",
        "missing": "Chybí",
        "reloadRequired": "Zaregistrováno",
        "manualRequired": "Nutné ruční nastavení",
        "unknown": "Neznámé",
        "registered": "Zaregistrováno",
        "refreshNotice": "Zdroj byl zaregistrován. Než kartu RUBISE přidáte v editoru dashboardu, restartujte nebo znovu načtěte Home Assistant.",
        "reloadNotice": "Než kartu RUBISE přidáte v editoru dashboardu, restartujte nebo znovu načtěte Home Assistant.",
        "refreshHelp": "Pokud se karta ve výběru karet nezobrazí, restartujte nebo znovu načtěte Home Assistant a znovu otevřete editor dashboardu.",
        "refreshButton": "Znovu načíst Home Assistant",
        "refreshConfirm": "Znovu načíst Home Assistant hned? Neuložené úpravy dashboardu mohou být ztraceny."
      },
      "suggestions": {
        "title": "Návrhy nastavení",
        "expert": {
          "title": "Expert",
          "description": "Zaregistrujte zdroj karty a poté kartu přidejte ručně na libovolný dashboard."
        },
        "recommended": {
          "title": "Doporučeno",
          "description": "Použijte chytrou kartu RUBISE jako hlavní kartu alarmu. Po registraci zdroje ji přidejte ručně na Přehled. Pokud chcete mít viditelnou jen jednu kartu, můžete výchozí kartu alarmu Home Assistantu sami odebrat nebo skrýt."
        },
        "compatibility": {
          "title": "Kompatibilita",
          "description": "Použijte obě karty. Ponechte viditelnou výchozí kartu alarmu Home Assistantu a vedle ní přidejte chytrou kartu RUBISE."
        }
      },
      "manual": {
        "title": "Ruční nastavení karty",
        "subtitle": "URL zdroje a ukázkové YAML pro pokročilé / ruční nastavení.",
        "resourceUrl": "URL zdroje",
        "resourceType": "Typ zdroje",
        "module": "Modul JavaScriptu",
        "cardYaml": "YAML karty",
        "copyResource": "Kopírovat URL zdroje",
        "copyYaml": "Kopírovat YAML karty",
        "copied": "Zkopírováno"
      }
    },
    "header": {
      "title": "Karta alarmu",
      "description": "Zaregistrujte zdroj karty RUBISE, restartujte nebo znovu načtěte Home Assistant a poté přidejte a nastavte každou kartu RUBISE v editoru karet dashboardu.",
      "guidance": "Každá karta na dashboardu může mít vlastní rozvržení, velikost, motiv, chování klávesnice a zobrazení senzorů. Nastavení jednotlivých karet má přednost."
    }
  },
  "notificationsHelp": {
    "tab": "Nápověda",
    "copy": "Kopírovat",
    "sections": {
      "rules": "Pravidla",
      "groups": "Skupiny",
      "general": "Obecné",
      "devices": "Zařízení",
      "escalation": "Eskalace",
      "quickSetup": "Kompletní nastavení",
      "editor": "Editor zpráv",
      "testing": "Kontrolní seznam testu",
      "troubleshooting": "Řešení potíží",
      "history": "Historie oznámení",
      "security": "Soukromí a zabezpečení",
      "overview": "Jak oznámení fungují",
      "actionable": "Interaktivní oznámení",
      "reminders": "Připomínky stále spuštěného alarmu",
      "transports": "Typy cílů a kompatibilita"
    },
    "copied": "Zkopírováno",
    "historyResults": {
      "failed": {
        "title": "Selhalo",
        "description": "RUBISE požadavek zkusil odeslat, ale selhal nebo vypršel časový limit. Vysvětlení je očištěno."
      },
      "skipped": {
        "title": "Přeskočeno",
        "description": "RUBISE tento cíl záměrně neodeslal, protože byl vypnutý, prázdný, odfiltrovaný, deduplikovaný nebo nahrazený."
      },
      "pending": {
        "title": "Čeká",
        "description": "Požadavek byl zahájen, ale zatím nemá konečný výsledek služby."
      },
      "accepted": {
        "title": "Přijato",
        "description": "Home Assistant dokončil volání služby notify. To nedokazuje zobrazení na telefonu ani přečtení člověkem."
      },
      "interrupted": {
        "title": "Přerušeno",
        "description": "RUBISE se restartoval nebo znovu načetl dříve, než byl výsledek znám."
      }
    },
    "content": {
      "escalationEventTitle": "Událost Home Assistantu",
      "placeholderTitle": "Proměnné",
      "groupsPurposeTitle": "Proč používat skupiny",
      "ruleSeverityTitle": "Závažnost události",
      "timerModeTitle": "Připomínka podle časovače",
      "alarmEscalationTitle": "Eskalace alarmu",
      "severityTitle": "Chování podle závažnosti",
      "escalationTargetsTitle": "Další cíle",
      "actionableOptionalTitle": "Záměrně volitelné",
      "compatibilityTitle": "Režim kompatibility",
      "clearReplaceTitle": "Vymazat a poté nahradit",
      "languageTemplatesTitle": "Jazykové šablony",
      "rulesPurposeTitle": "Pravidla směrování událostí",
      "generalEnableTitle": "Zapnutí oznámení",
      "groupResolutionTitle": "Rozepsání na zařízení",
      "activityGatedTitle": "Vyžadovat novou aktivitu",
      "replaceIncidentTitle": "Nahrazení podle incidentu",
      "deviceLanguageTitle": "Jazyk oznámení",
      "platformTitle": "Schopnosti platforem",
      "sosActionsTitle": "Akce incidentů SOS",
      "currentRegistryTitle": "Aktuální registr událostí",
      "noPinActionsTitle": "Akce bez PIN",
      "validationTitle": "Náhled a ověření",
      "historyRetentionTitle": "Uchovávání a vymazání",
      "generalShortcutsTitle": "Zkratky nastavení",
      "writingTitle": "Psaní užitečných zpráv",
      "emptyGroupTitle": "Prázdné nebo vypnuté skupiny",
      "reminderRepeatTitle": "Opakování a nejvyšší počet",
      "deliveryOrderTitle": "Pořadí určení chování",
      "deviceTemplatesTitle": "Šablony pro konkrétní zařízení",
      "sharedEngineTitle": "Jeden společný systém odesílání",
      "volumeOverrideTitle": "Hlasitost a vynucení na zařízení",
      "reminderEscalationTitle": "Připomínka a eskalace",
      "sosEscalationTitle": "Eskalace SOS a nátlaku",
      "editorDeliveryTitle": "Přepsání chování odesílání",
      "historyGroupsTitle": "Skupiny a vyhodnocená zařízení",
      "historyDismissedTitle": "Události přijetí a zrušení",
      "historyPrivacyTitle": "Náhled zprávy a soukromí",
      "earlyActivityTitle": "Aktivita před uplynutím intervalu",
      "disarmActionTitle": "Odstřežení a ověření PIN",
      "receiptTitle": "Pravidla potvrzení doručení z Companion",
      "ruleTemplateDifferenceTitle": "Pravidla směrování a šablony",
      "durableActionsTitle": "Trvalé akce chráněné PIN",
      "deliveryKeysTitle": "Dostupné klíče chování odesílání",
      "ruleTargetsTitle": "Cíle a ochrana před duplicitami",
      "deviceIdentityTitle": "Identita a přenos cíle",
      "editorReceiptTitle": "Přepsání pravidel potvrzení doručení",
      "groupHistoryTitle": "Historie po změnách nastavení",
      "receiptKeysTitle": "Dostupné klíče pravidel potvrzení doručení",
      "historyReceiptsTitle": "Přijetí službou a potvrzení doručení",
      "deviceLanguageBody": "Každé zařízení může dostávat oznámení ve vlastním jazyce nezávisle na jazyce panelu.",
      "compatibilityBody": "U zařízení s omezenou podporou nahrazování odesílejte zprávy životního cyklu samostatně.",
      "groupsPurposeBody": "Skupiny poskytují opakovaně použitelné sady příjemců, například správce nebo nouzové kontakty.",
      "historyGroupsBody": "Odeslání skupině vytvoří jeden záznam pro každé vyhodnocené zařízení a zachová původní trasu.",
      "escalationTargetsBody": "Cíle eskalace jsou kontaktovány po prodlevě a nenahrazují okamžité cíle události.",
      "openRubiseBody": "Otevřít RUBISE přejde na příslušný panel. Samo o sobě nemění stav alarmu ani incidentu.",
      "activityGatedBody": "Připomínka se odešle až po nové relevantní aktivitě senzoru, zatímco alarm zůstává spuštěn.",
      "ruleSeverityBody": "Závažnost ovlivňuje chování zařízení, pokud neexistuje konkrétnější přepsání události nebo v Editoru zpráv.",
      "actionableOptionalBody": "Oznámení může zůstat jen informativní. Akce zapněte jen tam, kde je dálkové ovládání vhodné.",
      "templateFallbackDiagram": "přepsání pro zařízení\n  -> přepsání události pro jazyk\n  -> základní šablona události\n  -> bezpečná vestavěná záloha",
      "escalationEventBody": "Volitelná událost umožňuje reagovat pokročilým automatizacím. Použijte stálý název a nevkládejte do obsahu tajné údaje.",
      "sosActionsBody": "Akce potvrzení nebo uzavření SOS používají pravidlo správy incidentů a nastavenou cestu oprávnění.",
      "clearReplaceBody": "Před odesláním novější fáze vymažte předchozí zobrazení, aniž by se zrušila platnost trvalých akcí nebo historie.",
      "deviceTemplatesBody": "Přepsání pro zařízení může specializovat jeden koncový bod. Používejte je zřídka, aby společné formulace zůstaly udržovatelné.",
      "ruleTemplateDifferenceBody": "Pravidla určují, kdo událost dostane. Editor zpráv určuje, co uvidí, a může přepsat chování odesílání.",
      "rulesPurposeBody": "Pravidla určují, která zařízení nebo skupiny dostanou jednotlivé strukturované události. Neporovnávají vykreslené titulky zpráv.",
      "disarmActionBody": "Odstřežení chráněné PIN otevře zabezpečený postup RUBISE. PINy se nikdy neukládají do šablon ani do Historie oznámení.",
      "validationBody": "Zobrazte náhled každého jazyka a otestujte zamýšlené zařízení, dlouhé názvy, popisky akcí, závažnost, chování a potvrzení doručení.",
      "historyRetentionBody": "Vymazání odstraní jen záznamy o odesílání oznámení, nikoli Historii alarmu, historii SOS, nastavení ani incidenty.",
      "noPinActionsBody": "Akce bez PIN vyžadují výslovné nastavení a omezený rozsah; nesmí se stát opakovaně použitelným trvalým ovládáním.",
      "replaceIncidentBody": "Vyšší fáze životního cyklu může vizuálně nahradit dřívější fázi. Alarm spuštěn musí zůstat novější než Zpoždění vstupu.",
      "escalationSafety": "Eskalace může upozornit další osoby nebo prozradit stav SOS. Otestujte prodlevy, limity opakování, příjemce i posluchače.",
      "historyDismissedBody": "Podporované časové značky přijetí a zrušení jsou důkazem interakce se zařízením. Zrušení může znamenat odmítnutí nebo nahrazení.",
      "groupHistoryBody": "Historie po dobu uchovávání uchovává bezpečné snímky názvů cílů a skupin, aniž by uchovávala přihlašovací údaje služeb.",
      "placeholderBody": "Používejte jen proměnné uvedené u dané události. Chybějící volitelný kontext raději otestujte, než aby se tiše vkládala nesouvisející data.",
      "quickSetupIntro": "Pro předvídatelné první nastavení dokončete tyto kroky v uvedeném pořadí. Než přidáte eskalaci nebo vlastní nastavení zařízení, otestujte každou vrstvu.",
      "alarmEscalationBody": "Nastavte prodlevu, závažnost, další cíle, volitelnou událost, interval opakování a maximální počet opakování pro nevyřešené alarmy.",
      "sosEscalationBody": "Eskalace SOS je nezávislá. Tichý nátlak může prozradit stav nouze, proto zvolte důvěryhodné cíle a otestujte postup.",
      "editorDeliveryBody": "Zdědit zachová běžné chování. Výslovné Tiše, Vibrace nebo Zvuk přepíše šablonu události a zaznamená se do historie.",
      "escalationIntro": "Eskalace proběhne jen tehdy, když alarm nebo incident SOS zůstane po své prodlevě nevyřešen. Okamžité cíle jsou upozorněny jako první.",
      "testingIntro": "Testujte od jednoduchého odeslání až po chování životního cyklu. Základní test neprokazuje směrování alarmu, přepsání, akce ani potvrzení doručení.",
      "emptyGroupBody": "Skupina bez zapnutých cílů nemůže nic odeslat. RUBISE zaznamená bezpečný výsledek přeskočení a nevymýšlí záložního příjemce.",
      "historyIntro": "Historie oznámení je krátkodobý provozní záznam, který vysvětluje, proč RUBISE vybral určitý cíl a co dokázal ověřit.",
      "deviceIdentityBody": "Vyberte přesný zjištěný cíl nebo identifikátor koncového bodu. Popisný název v RUBISE je jen štítek; odesílání používá uložený typ cíle a identifikátor přenosu.",
      "severityBody": "Informace, Varování, Kritická a Nouzová se mohou převést na tiché, vibrace nebo zvuk. Výslovné přepsání v Editoru zpráv má přednost.",
      "generalShortcutsBody": "Pomocí zkratek v části Obecné přejdete přímo na související nastavení. Přepnutí karet zachová rozpracované hodnoty, které Oznámení již drží.",
      "reminderRepeatBody": "Časování opakování řídí další připomínky. Maximum omezuje počet odeslání; nula může pokračovat až do vyřešení, pokud to rozhraní uvádí.",
      "actionableIntro": "Interaktivní oznámení přidávají příkazy, například Odstřežit nebo Otevřít RUBISE. Požadavky stále procházejí oprávněním a kontrolami stavu v RUBISE.",
      "timerModeBody": "Pokud není nová aktivita vyžadována, připomínka se opakuje v nastaveném intervalu. Zpráva se stále zaměřuje na to, jak dlouho je alarm spuštěn.",
      "actionSecurityWarning": "Interaktivní oznámení berte jako dálkové ovládání. Upřednostněte ochranu PIN, důvěryhodná zařízení a nejméně výkonnou potřebnou sadu akcí.",
      "languageTemplatesBody": "Upravujte vždy jednu událost a jeden jazyk. Jazyk zařízení určí použitý katalog a chybějící vlastní text se řídí řetězcem záložních variant.",
      "reminderEscalationBody": "Připomínky udržují informované stávající příjemce. Eskalace může po další prodlevě kontaktovat další příjemce nebo vyvolat událost automatizace.",
      "writingBody": "Začněte faktem o životním cyklu, pak uveďte zdroj a načasování. U připomínek je hlavní doba trvání alarmu a aktivita senzorů je doplňující kontext.",
      "historyReceiptsBody": "Přijato znamená, že Home Assistant dokončil volání služby. Potvrzeno aplikací Companion znamená, že dorazila odpovídající událost z aplikace. Ani jedno nedokazuje, že zprávu člověk přečetl.",
      "platformBody": "Android a iOS se liší kanály, nahrazováním, potvrzením doručení a akcemi. RUBISE použije podporovaná bezpečná pole a zachová jednotné směrování.",
      "editorIntro": "Editor zpráv upravuje titulky, texty, chování, pravidla potvrzení doručení a akce registrovaných událostí, aniž by měnil pravidla směrování.",
      "earlyActivityBody": "Aktivita může být zaznamenána dříve, než je připomínka na řadě. Systém počká na nastavenou časovou podmínku a neodesílá nekontrolované duplicity.",
      "editorReceiptBody": "Zdědit použije pravidlo zařízení. Vyžádat potvrzení doručení požádá podporované aplikace Companion o korelační události. Nevyžádáno čekání vynechá.",
      "globalDisableWarning": "Vypnutí oznámení může odstranit vzdálené cesty pro varování a ovládání. Před spoléháním na toto nastavení nezávisle ověřte místní sirény a panely.",
      "overrideWarning": "Vynucení zvuku nebo hlasitosti může obejít obvyklá nastavení hlasitosti nebo režimu soustředění telefonu. Vyhraďte je pro záměrné naléhavé cesty a otestujte každé zařízení.",
      "durableActionsBody": "Novější oznámení nebo vizuální nahrazení neruší platnost staršího oznámení s akcí chráněnou PIN. O výsledku rozhoduje platný PIN a aktuální stav.",
      "volumeOverrideBody": "Obsah pro vynucení specifický pro platformu může u vybraných závažností obejít běžné chování zvuku telefonu. Podpora se liší podle operačního systému a verze aplikace.",
      "securityIntro": "Oznámení mohou prozradit stav domácnosti a umožnit dálkové ovládání. U příjemců, akcí, náhledů i naléhavých přepsání uplatněte princip nejnižších oprávnění.",
      "historyPrivacyBody": "Ukládání náhledů je ve výchozím stavu vypnuté. PINy, tokeny akcí, přístupové údaje, ID štítků, souřadnice, tajné údaje služeb a surový obsah se nikdy nesmí ukládat.",
      "deliveryOrderBody": "RUBISE nejprve použije výslovné přepsání v Editoru zpráv, poté pravidlo události a proudu alarmu, pak chování podle závažnosti a nakonec výchozí nastavení zařízení.",
      "remindersIntro": "Připomínky stále spuštěného alarmu hlásí, že alarm zůstává ve stavu Spuštěn alarm. Jsou oddělené od úvodního oznámení Alarm spuštěn i od upozornění pouze ze senzorů.",
      "ruleTargetsBody": "Vybírejte jen příjemce, kteří událost potřebují. Přímá zařízení a skupiny se mohou převést na stejný koncový bod; směrování uplatňuje ochranu před duplicitami pro každou událost a cíl.",
      "groupResolutionBody": "Při odesílání se skupina rozepíše na zapnutá zařízení. Každý cíl dostane vlastní jazyk, chování, volání služby a záznam v Historii a zároveň se zachová trasa skupiny.",
      "defaultModeBody": "Události spuštění alarmu a události bez konkrétnějšího chování používají výchozí nastavení zařízení. Popisky závažnosti třídí ostatní události a nenahrazují výchozí nastavení proudu alarmu.",
      "currentRegistryBody": "Běžící systém hlásí {{count}} registrovaných definic událostí oznámení. Technická ID se zobrazují pro automatizace a řešení potíží; běžné zprávy používají přeložené popisky.",
      "currentRegistryBody_one": "Běžící systém hlásí {{count}} registrovanou definici události oznámení. Technická ID se zobrazují pro automatizace a řešení potíží; běžné zprávy používají přeložené popisky.",
      "currentRegistryBody_few": "Běžící systém hlásí {{count}} registrované definice událostí oznámení. Technická ID se zobrazují pro automatizace a řešení potíží; běžné zprávy používají přeložené popisky.",
      "receiptBody": "Přijetí Home Assistantem dokazuje jen to, že volání notify bylo dokončeno. Podporované aplikace Companion mohou později vyslat události přijetí nebo zrušení. Jde o signály aplikace, nikoli důkaz, že zprávu osoba přečetla.",
      "devicesIntro": "Zařízení pro oznámení je cíl RUBISE podložený typovaným přenosem Home Assistantu. Ukládá jazyk, výchozí chování, chování podle závažnosti, pravidla potvrzení doručení, metadata platformy a schopnosti nezávisle na svém popisném názvu.",
      "entryTriggeredBoundary": "Zpoždění vstupu je pouze varování před spuštěním. Pokud alarm přejde do stavu Spuštěn alarm, RUBISE nezávisle vytvoří a odešle oznámení Alarm spuštěn. Zpoždění vstupu jej nesmí nikdy potlačit ani nahradit.",
      "generalEnableBody": "Globální přepínač řídí odesílání oznámení RUBISE. Jeho vypnutí pozastaví běžné odesílání, ale nemění stav alarmu, incidenty, pravidla, záznamy zařízení ani oznámení Home Assistantu vytvořená jinde.",
      "overviewIntro": "RUBISE vytvoří strukturovanou událost, vyhodnotí pravidla a cíle, použije správný jazyk a šablonu, uplatní chování odesílání, požádá Home Assistant o volání každé služby notify a zaznamená jeden výsledek odeslání pro každé vyhodnocené zařízení.",
      "pipelineDiagram": "událost RUBISE\n  -> konfigurace události a pravidla směrování\n  -> určení skupin a zařízení\n  -> jazyk a šablona zprávy\n  -> závažnost a chování doručení\n  -> služba notify v Home Assistantu\n  -> volitelné potvrzení z aplikace Companion\n  -> Historie oznámení",
      "sharedEngineBody": "Životní cyklus alarmu, SOS, Upozornění senzorů, připomínky, eskalace, dočasný přístup, odchod telefonu, systémové zprávy i zkušební odeslání využívají stejný model zařízení, skupin, chování, jazyka a historie. Selhání zápisu do historie nesmí nikdy zablokovat oznámení o alarmu nebo SOS.",
      "defaultModeTitle": "Výchozí režim oznámení",
      "openRubiseTitle": "Otevřít RUBISE",
      "mobileAppTransportTitle": "Mobilní aplikace",
      "html5TransportTitle": "Push v prohlížeči (HTML5)",
      "notifyEntityTransportTitle": "Entita notify",
      "legacyTransportTitle": "Starší služba notify",
      "eventOutputTransportTitle": "Výstup událostí",
      "transportDiscoveryTitle": "Zjišťování a vlastnictví",
      "transportReceiptTitle": "Meze přijetí a potvrzení doručení",
      "legacyTransportBody": "Volá výslovně nastavenou službu notify pro integrace, které entitu notify nenabízejí. Zachovává to kompatibilitu, ale možnosti specifické pro službu se nepovažují za přenosné schopnosti.",
      "transportsIntro": "RUBISE sjednocuje několik přenosů oznámení Home Assistantu do jednoho modelu směrování. Typ cíle určuje, které funkce odesílání jsou dostupné; nepodporované funkce se vynechají, nehádají se.",
      "capabilityNegotiationTitle": "Odesílání podle schopností",
      "mobileAppTransportBody": "Volá službu notify.mobile_app_* patřící registraci Companion App. Je to nejbohatší typ cíle a může podporovat interaktivní tlačítka, možnosti odesílání pro Android či iOS, nahrazování a události potvrzení doručení z Companion.",
      "transportDiscoveryBody": "Zjišťování využívá registr Home Assistantu a metadata služeb, kde jsou dostupná. Nejednoznačné kandidáty zkontrolujte ručně; RUBISE nesmí přiřazovat vlastnictví přibližnou shodou názvů ani tiše přesměrovat cíl na jiné zařízení domácnosti.",
      "notifyEntityTransportBody": "Volá zjištěnou entitu notify.* přes podporovanou akci notify Home Assistantu. Schopnosti závisí na integraci, která entitu vlastní, proto RUBISE odešle přenosnou obálku s titulkem a zprávou, pokud není deklarována bohatší podpora.",
      "html5TransportBody": "Používá HTML5 push Home Assistantu pro registrované prohlížeče. Odesílání ovlivňují oprávnění prohlížeče, omezení na pozadí a stav odběru. Pokud registrace vyprší, znovu zaregistrujte daný prohlížeč, znovu načtěte HTML5 Push Notifications, překontrolujte a po objevení nového uložený koncový bod nahraďte. RUBISE zachová stabilní cíl a jeho trasy. Akce jen pro mobily, kanály platforem a potvrzení doručení z Companion se nepředpokládají.",
      "capabilityNegotiationBody": "Akce, požadavky na potvrzení doručení, vynucení zvuku, obsah pro platformy a metadata nahrazování se použijí jen tehdy, když cíl deklaruje podporu. Jazyk, šablony, skupiny, pravidla a Historie zůstávají společné pro každý typ cíle.",
      "eventOutputTransportBody": "Vyvolá událost Home Assistantu s omezenou, verzovanou obálkou oznámení. Je určena pro automatizace a kompatibilní mosty, nikoli jako důkaz doručení na zařízení. Přímé a sdílené režimy událostí i standardní či minimální předvolby řídí směrování a míru podrobností.",
      "eventOutputPrivacyHelp": "Výstupy událostí mohou automatizacím zpřístupnit vykreslený kontext oznámení a alarmu. Pokud je to možné, používejte minimální výstup, ověřujte verzi schématu a předávejte jen nezbytná pole. RUBISE nikdy nezahrnuje PINy, tokeny akcí, tajné přístupové údaje ani surové souřadnice polohy do kanonické obálky.",
      "transportReceiptBody": "Přijato znamená, že Home Assistant dokončil volání služby nebo akce. Podporované cíle Companion mohou později potvrdit příjem aplikací a podporované prohlížeče HTML5 mohou vyslat zpětná volání o přijetí, kliknutí nebo zavření. Ostatní entity notify, starší služby a Výstupy událostí nemusí mít srovnatelné potvrzení na straně zařízení, proto je Historie nesmí označovat jako doručené nebo přečtené."
    },
    "context": {
      "open": "Otevřít nápovědu: {{section}}",
      "description": "Potřebujete poradit s touto sekcí? Otevřete příslušné téma, aniž byste opustili Oznámení."
    },
    "tests": {
      "group": {
        "title": "Rozepsání skupiny",
        "description": "Ověřte jeden výsledek v historii pro každé vyhodnocené zařízení."
      },
      "severity": {
        "title": "Chování podle závažnosti",
        "description": "Otestujte přiřazení pro Informace, Varování, Kritická a Nouzová."
      },
      "editor": {
        "title": "Záložní šablona",
        "description": "Otestujte jazyky, dlouhé popisky, chybějící kontext a přepsání chování."
      },
      "actionable": {
        "title": "Oprávnění akcí",
        "description": "Otestujte platné i neplatné PINy, zamítnutí podle stavu, trvalé starší akce a správu incidentů."
      },
      "basic": {
        "title": "Základní odeslání na zařízení",
        "description": "Odešlete jeden běžný test na každé nastavené zařízení."
      },
      "reminder": {
        "title": "Připomínka stále spuštěného alarmu",
        "description": "Ověřte časování, podmínku aktivity, formulaci zaměřenou na alarm a ukončení."
      },
      "override": {
        "title": "Vynucení zvuku a hlasitosti",
        "description": "Ověřte naléhavé události na skutečném telefonu s jeho nastavením soustředění a hlasitosti."
      },
      "escalation": {
        "title": "Prodleva eskalace a opakování",
        "description": "Ověřte další cíle, vyvolání události, interval a maximální počet."
      },
      "lifecycle": {
        "title": "Od Zpoždění vstupu k Alarmu spuštěn",
        "description": "Nechte zpoždění vstupu vypršet a ověřte samostatné oznámení Alarm spuštěn i záznam v historii."
      },
      "receipt": {
        "title": "Párování potvrzení doručení",
        "description": "Ověřte, že podporované události přijetí nebo zrušení odpovídají správnému řádku; chybějící potvrzení zůstávají neznámá."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nic se neodeslalo",
        "description": "Zkontrolujte globální přepínač, pravidlo události, zařízení, službu notify, členství ve skupině a přeskočené záznamy v historii."
      },
      "actionRejected": {
        "title": "Akce byla zamítnuta",
        "description": "Zkontrolujte oprávnění PIN, uzamčení, aktuální stav, oprávnění a rozsah akcí bez PIN."
      },
      "noSound": {
        "title": "Telefon zůstal tichý",
        "description": "Zkontrolujte vyhodnocené chování, přiřazení závažnosti, kanál, režim soustředění, hlasitost a omezení platformy."
      },
      "olderAction": {
        "title": "Starší akce stále funguje",
        "description": "U trvalých akcí chráněných PIN je to očekávané; o výsledku rozhoduje platný PIN a aktuální stav."
      },
      "overrideMissing": {
        "title": "Vynucení hlasitosti se neprojevilo",
        "description": "Ověřte vybranou závažnost, účinné chování Zvuk, podporu platformy a podrobnosti v historii."
      },
      "editorOverride": {
        "title": "Chování v Editoru zpráv se liší",
        "description": "Výslovné přepsání události má přednost před výchozími nastaveními zařízení. Volbou Zdědit obnovíte běžné vyhodnocení."
      },
      "partialGroup": {
        "title": "Oznámení dostala jen část skupiny",
        "description": "Filtrujte podle skupiny a porovnejte každé zařízení z hlediska vypnutých, přeskočených, selhaných nebo nepodporovaných výsledků."
      },
      "actionsMissing": {
        "title": "Chybí akce oznámení",
        "description": "Ověřte, že událost a zařízení akce podporují a že odeslání proběhlo interaktivní cestou."
      },
      "receiptMissing": {
        "title": "Nedorazilo žádné potvrzení z Companion",
        "description": "Podpora se liší. Ověřte, že potvrzení bylo vyžádáno, a prohlédněte nespárovanou diagnostiku. Absence znamená neznámo, nikoli důkaz selhání."
      },
      "triggerMissing": {
        "title": "Zpoždění vstupu dorazilo, ale Alarm spuštěn ne",
        "description": "Ověřte, že alarm dosáhl stavu Spuštěn alarm a že je oznámení Alarm spuštěn zapnuté a směrované. Zpoždění vstupu jej nikdy nenahrazuje."
      },
      "acceptedNotReceived": {
        "title": "Historie uvádí Přijato, ale telefon oznámení nezobrazil",
        "description": "Přijato znamená jen to, že Home Assistant volání přijal. Zkontrolujte síť, registraci aplikace, omezení systému, kanály a oprávnění."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Odeslat základní test",
        "description": "Ověřte, že Home Assistant volání služby přijme a zamýšlený koncový bod zprávu obdrží."
      },
      "rules": {
        "title": "Přiřadit pravidla událostí",
        "description": "Zvolte příjemce a závažnost registrovaných událostí."
      },
      "editor": {
        "title": "Upravit zprávy",
        "description": "Zobrazte náhled překladů, proměnných, chování, pravidel potvrzení doručení a akcí."
      },
      "reminders": {
        "title": "Nastavit připomínky",
        "description": "Zvolte jen časovač nebo podmínku aktivity, časování opakování a limity."
      },
      "configureDevice": {
        "title": "Nastavit každé zařízení",
        "description": "Nastavte jazyk, výchozí režim, chování podle závažnosti, pravidla potvrzení doručení a potřebná přepsání platformy."
      },
      "groups": {
        "title": "Vytvořit skupiny příjemců",
        "description": "Vytvořte opakovaně použitelné skupiny a ověřte, že je každý člen zapnutý."
      },
      "discover": {
        "title": "Zjistit nebo přidat zařízení",
        "description": "Zaregistrujte každou zamýšlenou službu notify a dejte jí srozumitelný název."
      },
      "actionable": {
        "title": "Zapnout potřebné akce",
        "description": "Upřednostněte akce chráněné PIN a otestujte jak zamítnutí, tak úspěch."
      },
      "escalation": {
        "title": "Eskalaci přidávejte opatrně",
        "description": "Vyberte další cíle po prodlevě, volitelné události a omezený počet opakování."
      },
      "enable": {
        "title": "Zapnout odesílání oznámení",
        "description": "Zapněte Oznámení a ověřte, že jsou dostupné služby notify Home Assistantu."
      },
      "history": {
        "description": "Zkontrolujte pokusy u jednotlivých zařízení, trasy, přijetí, potvrzení doručení, selhání a přeskočení.",
        "title": "Ověřit Historii oznámení"
      }
    },
    "title": "Nápověda k oznámením",
    "tableOfContents": "Témata nápovědy k oznámením",
    "copyAria": "Zkopírovat příklad do schránky",
    "unavailable": "Nápověda k oznámením je dočasně nedostupná.",
    "deliveryUnaffected": "Nastavení a odesílání oznámení zůstávají dostupné.",
    "security": {
      "coordinates": "Oznámení a jejich historie nesmí ukládat souřadnice GPS ani data sledovačů.",
      "receipts": "Potvrzení doručení z Companion potvrzují odpovídající událost z aplikace, nikoli to, že osoba zprávu přečetla nebo jí porozuměla.",
      "tokens": "Podpisy akcí, adresy URL webhooků, přihlašovací údaje služeb a surový obsah jsou vyloučeny z historie viditelné uživateli i z metadat nápovědy.",
      "sharedDevices": "Zkontrolujte sdílené tablety, skupiny, cíle eskalace a náhledy, protože zprávy mohou prozradit informace o domácnosti a zabezpečení.",
      "pin": "PINy se ověřují jen zabezpečenými postupy alarmu nebo incidentu a nikdy nepatří do šablon, náhledů, historie ani diagnostiky."
    },
    "readOnly": "Tento průvodce je jen ke čtení. Jeho otevření neukládá nastavení, nezahazuje koncepty ani neodesílá oznámení.",
    "metadataUnavailable": "Aktuální registr oznámení se nepodařilo načíst. Průvodce nastavením zůstává dostupný, ale technické seznamy mohou být neúplné.",
    "introduction": "Nastavte, otestujte a řešte potíže s oznámeními RUBISE od směrování až po přijetí zařízením. Tento průvodce odpovídá aktuálnímu systému oznámení."
  },
  "credentialManager": {
    "title": "Správce přístupových údajů",
    "tabs": {
      "credentials": "Přístupové údaje",
      "help": "Nápověda",
      "readers": "Čtečky"
    },
    "actions": {
      "activity": "Aktivita",
      "test": "Test",
      "add": "Přidat přístupový údaj",
      "close": "Zavřít",
      "next": "Další",
      "previous": "Předchozí",
      "addOverride": "Přidat přepsání",
      "removeSource": "Odebrat zdroj",
      "applyFilters": "Použít filtry",
      "runSafeTest": "Spustit bezpečný test",
      "removeOverride": "Odebrat přepsání",
      "enroll": "Zaregistrovat přístupový údaj",
      "forgetReader": "Zapomenout zastaralou čtečku",
      "configureBehavior": "Nastavit chování čtečky",
      "configureSource": "Nastavit nebo odebrat zdroj",
      "clearAll": "Vymazat vše",
      "cleanupNow": "Vyčistit nyní",
      "deleteFiltered": "Smazat filtrované",
      "enableReader": "Zapnout čtečku",
      "disableReader": "Vypnout čtečku",
      "restoreReader": "Obnovit čtečku",
      "configureDefault": "Nastavit výchozí",
      "addTag": "Přidat štítek nebo otisk prstu"
    },
    "labels": {
      "active": "Aktivní",
      "signed_out": "Odhlášeno",
      "disabled": "Vypnuto",
      "removed": "Odebráno",
      "unavailable": "Nedostupné",
      "event": "Událost",
      "result": "Výsledek",
      "allUsers": "Všichni uživatelé",
      "allCredentials": "Všechny přístupové údaje",
      "allReaders": "Všechny čtečky",
      "chooseCredential": "Vyberte přístupový údaj",
      "chooseReader": "Vyberte čtečku",
      "unknownReader": "Neznámá čtečka",
      "reader": "Čtečka",
      "orphaned": "Osiřelé",
      "replaced": "Nahrazeno",
      "credential": "Přístupový údaj",
      "unknownUser": "Neznámý uživatel",
      "securityCapability": "Bezpečnostní schopnost",
      "additionalVerification": "Dodatečné ověření",
      "review": "Zkontrolovat",
      "user": "Uživatel",
      "label": "Popisek"
    },
    "behavior": {
      "identifyOnly": "Pouze identifikovat",
      "directAction": "Přímá akce",
      "singleAction": "Jedna akce",
      "inheritReader": "Převzít od čtečky",
      "credentialOnly": "Pouze přístupový údaj",
      "authorizeNextAction": "Ověření",
      "credentialThenPin": "Přístupový údaj, poté PIN",
      "stateAware": "Zastřežit / odstřežit podle stavu"
    },
    "readers": {
      "overrides": "Přepsání pro přístupový údaj a čtečku",
      "sources": {
        "homeAssistant": "Štítky Home Assistantu",
        "esphome": "Čtečky ESPHome",
        "mqtt": "Čtečky MQTT",
        "rfBridge": "Čtečky RF Bridge",
        "external": "Externí čtečky",
        "companion": "Čtečky Home Assistant / Companion"
      },
      "safeFallback": "Bezpečná záložní hodnota systému",
      "inactiveGroup": "Nedostupné, odebrané a osiřelé",
      "safeFallbackHelp": "Použije se jen tehdy, když chování nezvolí ani přepsání pro přístupový údaj a čtečku, ani výchozí hodnota čtečky.",
      "overridesHelp": "Používejte jen tehdy, když se má jeden přístupový údaj na jedné čtečce chovat jinak. Přepsání pro dvojici má přednost před výchozí hodnotou přístupového údaje; osiřelá přepsání zůstávají viditelná, ale nemohou udělit oprávnění.",
      "retiredHelp": "Tato čtečka je ponechána kvůli auditu a viditelnosti osiřelých pravidel. Nemůže identifikovat, autorizovat, registrovat ani provádět akce.",
      "pairHelp": "Tato výjimka platí jen pro výše uvedený přístupový údaj a čtečku. Odebráním se vrátíte k výchozí hodnotě přístupového údaje.",
      "openEsphomeManager": "Otevřít Správce ESPHome",
      "labels": {
        "growStatus": "Modul Grow",
        "desiredMethod": "Požadovaná metoda",
        "expectedFirmware": "Očekávaný firmware",
        "observedFirmware": "Zjištěný firmware"
      },
      "readiness": {
        "ready": "Připraveno k registraci",
        "notReady": "Nepřipraveno k registraci"
      },
      "chooseExactBinding": "Vyberte přesnou Vazbu čtečky",
      "availableUnlinked": "Dostupné / nepropojené čtečky ESPHome",
      "physicalManagedByEsphome": "Fyzická čtečka spravovaná Správcem ESPHome",
      "exactBindingRequired": "Před zahájením registrace otisku prstu vyberte aktuální Vazbu čtečky s ověřenou identitou čtečky.",
      "availableUnlinkedHelp": "Zkontrolujte spravované čtečky ESPHome, které nejsou propojeny s aktuální Vazbou čtečky, vyžadují opravu životního cyklu nebo jsou offline.",
      "physicalManagedByEsphomeHelp": "Firmware, zabezpečení modulu, obnova, výměna a hardwarová diagnostika se ovládají ve Správci ESPHome. Správce přístupových údajů spravuje pouze logické vazby a registraci.",
      "templatePolicy": "Existující šablony",
      "chooseAdoptUser": "Vyberte uživatele, kterému tento otisk prstu patří",
      "templatePolicyAdoptConfirm": "Převzít odpovídající šablonu",
      "templatePolicyFresh": "Zaregistrovat do další prázdné pozice",
      "templatePolicyErase": "Smazat šablony a zaregistrovat znovu",
      "templatePolicyAdopt": "Ponechat a převzít existující šablony (živá shoda)",
      "templatePolicyAdoptMatched": "Odpovídající pozice {{slot}}. Vyberte uživatele a popisek. Samotné číslo pozice vlastnictví nepřiděluje.",
      "templatePolicyHelp": "Živou shodu převezměte až poté, co se zobrazí odpovídající pozice; čísla pozic nikdy nepřidělují vlastnictví. Smazání odstraní všechny šablony v modulu, včetně otisků prstů již přiřazených uživatelům.",
      "templateInventory": "Inventář fyzického modulu: obsazeno {{occupied}} z {{capacity}} pozic.",
      "policySummary": "Chování: {{behavior}} · Ověření: {{verification}} · Maximální oprávnění: {{capability}}"
    },
    "test": {
      "ready": "Připraveno",
      "needsAttention": "Vyžaduje pozornost",
      "testing": "Testování…",
      "title": "Otestovat štítky a otisky prstů",
      "help": "Tento test zjistí připravenost rozpoznávání a efektivní pravidla. Nikdy neregistruje přístupový údaj ani neovládá alarm.",
      "scanHelp": "Přiložte štítek nebo prst a zjistěte, zda bude rozpoznán. Během testu se načtení na této čtečce jen zobrazí tady jako výsledek. Neovládají alarm. Ostatní čtečky fungují jako obvykle.",
      "start": "Spustit test",
      "stop": "Zastavit test",
      "waiting": "Čeká se na načtení. Zbývající čas: {{time}}",
      "ended": "Test skončil.",
      "endedArmed": "Test skončil, protože alarm už není odstřežený. Načtení zase fungují normálně.",
      "withoutScan": "Zkontrolovat bez načtení",
      "recognized": "Rozpoznáno",
      "notRecognized": "Nerozpoznáno",
      "refused": "Rozpoznáno, ale odmítnuto",
      "outcome": "Při běžném použití: {{result}}",
      "failed": "Test načtení se nepodařilo spustit nebo aktualizovat.",
      "reasons": {
        "credentialDisabled": "Tento přístupový údaj je vypnutý.",
        "userDisabled": "Účet této osoby je vypnutý.",
        "access": "Přístup této osoby teď není platný.",
        "credentialKind": "Tato čtečka nepřijímá tento typ přístupového údaje.",
        "role": "Role této osoby není na této čtečce povolena.",
        "credentialReader": "Tento přístupový údaj není na této čtečce povolen.",
        "reader": "Tato čtečka je vypnutá nebo není dostatečně důvěryhodná.",
        "action": "Tato akce není povolena nebo není nastavena.",
        "tagContent": "Obsah štítku se změnil nebo ho nelze ověřit.",
        "fingerprintModule": "Modul otisků prstů nemohl toto načtení ověřit.",
        "tagReader": "Tento štítek není pro tuto čtečku nastavený.",
        "tagLimits": "Štítek teď nelze použít. Zkontrolujte jeho dny, časy a poslední den v Receptech."
      }
    },
    "help": {
      "policy": "Pravidla",
      "troubleshooting": "Řešení potíží",
      "present": "Přiložení",
      "security": "Zabezpečení",
      "ownership": "Vlastnictví",
      "flow": "Jak to funguje",
      "applyPolicy": "Použití pravidel",
      "presentHelp": "Čtečka nahlásí alias přístupového údaje.",
      "verifyHelp": "RUBISE určí jeho uživatele a zkontroluje přístup.",
      "applyPolicyHelp": "Přepsání, výchozí hodnota čtečky, poté bezpečná záložní hodnota.",
      "troubleshootingHelp": "Pomocí Test ověřte rozpoznání a efektivní pravidla bez zastřežení nebo odstřežení. Přenos ESPHome a MQTT nastavte v příslušných panelech. Odebrané čtečky zůstávají viditelné pro audit, dokud je výslovně nezapomenete.",
      "topics": "Témata nápovědy Správce přístupových údajů",
      "flowTitle": "Postup přístupového údaje",
      "verify": "Ověření"
    },
    "activity": {
      "loading": "Načítání…",
      "title": "Aktivita přístupových údajů",
      "records": "Záznamů: {{count}} · strana {{page}} z {{pages}}",
      "records_one": "Záznamů: {{count}} · strana {{page}} z {{pages}}",
      "records_few": "Záznamů: {{count}} · strana {{page}} z {{pages}}",
      "cleanupHelp": "Akce čištění vyžadují PIN správce a autorizaci Zámkem konfigurace. Smazat filtrované vyžaduje alespoň jeden aktivní filtr.",
      "entry": "Aktivita přístupových údajů",
      "actions": {
        "credential_authenticated": "Přístupový údaj přijat",
        "credential_denied": "Přístupový údaj odepřen",
        "credential_identity_denied": "Přístupový údaj odepřen",
        "credential_identity_seen": "Přístupový údaj rozpoznán",
        "credential_identity_missing": "Neznámý přístupový údaj",
        "credential_identity_unknown_reader": "Načtení z neznámé čtečky",
        "credential_identity_created": "Přístupový údaj vytvořen",
        "credential_identity_deleted": "Přístupový údaj smazán",
        "credential_alias_added": "Alias přidán",
        "credential_alias_deleted": "Alias smazán",
        "credential_alias_revoked": "Alias zrušen",
        "credential_removed": "Přístupový údaj odebrán",
        "credential_authorization_defaults_changed": "Výchozí hodnoty autorizace změněny",
        "credential_enrollment_started": "Registrace zahájena",
        "credential_enrollment_scan_captured": "Načtení při registraci zachyceno",
        "credential_enrollment_verified": "Registrace ověřena",
        "credential_enrollment_completed": "Registrace dokončena",
        "credential_enrollment_cancelled": "Registrace zrušena",
        "credential_enrollment_failed": "Registrace selhala",
        "credential_enrollment_confirmation_failed": "Potvrzení registrace selhalo",
        "credential_enrollment_duplicate": "Přístupový údaj je již zaregistrován",
        "credential_enrollment_mismatch": "Načtení při registraci se neshodovala",
        "credential_enrollment_wrong_device": "Načtení ze špatné čtečky",
        "credential_enrollment_inventory_rejected": "Inventář čtečky odmítnut",
        "credential_enrollment_event_ignored": "Událost registrace ignorována",
        "credential_enrollment_changed": "Registrace změněna",
        "credential_enrollment_update": "Registrace aktualizována",
        "credential_session_started": "Autorizace zahájena",
        "credential_session_consumed": "Autorizace použita",
        "credential_session_denied": "Autorizace odepřena",
        "credential_session_expired": "Autorizace vypršela",
        "credential_session_invalidated": "Autorizace zrušena",
        "credential_session_absent": "Žádná aktivní autorizace",
        "credential_issuance_prepared": "Vydání přístupového údaje připraveno",
        "credential_issuance_cancelled": "Vydání přístupového údaje zrušeno",
        "credential_issued": "Přístupový údaj vydán",
        "fingerprint_backend_mapping_removed": "Mapování otisku prstu odebráno",
        "fingerprint_delete_requested": "Vyžádáno smazání otisku prstu",
        "credential_scan_test_started": "Test načtení zahájen",
        "credential_scan_test_ended": "Test načtení ukončen",
        "tag_run": "Štítek použit"
      },
      "results": {
        "success": "Úspěch",
        "failure": "Selhalo",
        "denied": "Odepřeno",
        "accepted": "Přijato",
        "failed": "Selhalo",
        "info": "Informace",
        "pending": "Čeká",
        "cancelled": "Zrušeno"
      }
    },
    "add": {
      "failed": "Přístupový údaj se nepodařilo vytvořit.",
      "help": "Nejprve vytvořte logický přístupový údaj. Zůstane neaktivní, dokud nezaregistrujete nebo nepropojíte alias čtečky."
    },
    "discovery": {
      "notAdded": "Nepřidáno",
      "added": "Přidáno",
      "add": "Přidat vypnuté",
      "deviceId": "ID zařízení Home Assistantu",
      "title": "Najít čtečky",
      "scanning": "Vyhledávání čteček…",
      "scan": "Najít pravděpodobné čtečky",
      "showAll": "Zobrazit všechna zařízení HA",
      "unknownIntegration": "Neznámá integrace",
      "manual": "Pokročilé: přidat podle ID zařízení Home Assistantu",
      "help": "Najděte zařízení Home Assistantu, která vysílají události tag_scanned, a spravované čtečky ESPHome. Nové čtečky začínají vypnuté a v režimu Pouze identifikovat. Čtečku Home Assistantu lze také bezpečně naučit, když dorazí její první načtení.",
      "working": "Pracuje se…",
      "actions": {
        "enable": "Zapnout čtečku",
        "restore": "Obnovit čtečku",
        "open": "Otevřít čtečku",
        "diagnose": "Diagnostikovat čtečku",
        "add_to_reader_bindings": "Přidat do Vazeb čteček",
        "forget_and_add": "Zapomenout potlačení a přidat",
        "retire_and_add": "Ukončit zastaralou vazbu a přidat"
      },
      "states": {
        "not_registered": "Neregistrováno",
        "active_current": "Aktuální vazba",
        "offline": "Čtečka je offline",
        "stale_incarnation": "Zastaralá inkarnace čtečky",
        "suppressed": "Opětovné zjišťování je potlačeno",
        "disabled_current": "Aktuální vazba je vypnutá",
        "excluded_current": "Aktuální vazba je vyloučena"
      },
      "actionFailed": "Akci životního cyklu čtečky se nepodařilo dokončit.",
      "noEsphomeReaders": "Nebyly nalezeny žádné dostupné ani nepropojené čtečky přístupových údajů ESPHome."
    },
    "defaults": {
      "title": "Výchozí hodnoty přístupových údajů",
      "help": "Zvolte, co každý přístupový údaj běžně dělá na každé kompatibilní čtečce. Přepsání pro konkrétní přístupový údaj a čtečku má stále přednost."
    },
    "scope": {
      "manualCompatibility": "Pokročilé: starší nebo externí ID ovládacích prvků",
      "selectedHelp": "Autorizaci mohou využít jen zaškrtnuté ovládací prvky RUBISE nebo Home Assistantu.",
      "anyHelp": "Může ji využít jakýkoli podporovaný interaktivní ovládací prvek alarmu RUBISE nebo Home Assistantu. Automatizace na pozadí a správní operace zůstávají vyloučeny.",
      "linkedHelp": "Autorizaci mohou využít jen ovládací prvky fyzicky nebo logicky spojené s touto čtečkou. Vyhrazená spravovaná čtečka se propojuje s vestavěnými interaktivními ovládacími prvky alarmu RUBISE; spravovaný panel alarmu se propojuje sám se sebou. U ostatních nepropojených čteček použijte Vybrané ovládací prvky."
    },
    "policy": {
      "inheritHelp": "Použít další nastavená pravidla v řetězci priorit.",
      "identifyHelp": "Zaznamenat, kdo přístupový údaj přiložil, ale nic neautorizovat ani neovládat alarm.",
      "authenticateHelp": "Vytvořit krátkou jednorázovou autorizaci pro další vhodnou interaktivní akci alarmu.",
      "directHelp": "Po úspěšném splnění všech kontrol přístupu a čtečky okamžitě vyžádat nastavenou akci alarmu."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Tento firmware používá chráněný postup opětovného nahrání. Otevřete propojenou definici Generátoru ESPHome, dokončete uvedenou fázi nahrání a po opětovném připojení čtečky se sem vraťte.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Akce čekají",
        "component_failed": "Selhání komponenty",
        "firmware_manifest_unavailable": "Chybí manifest",
        "firmware_mismatch": "Neshoda firmwaru",
        "native_stage2_required": "Nutná fáze 2",
        "native_stage2_ready": "Nativně chráněno",
        "protected_verified": "Chráněno",
        "unprotected": "Nechráněno",
        "provisioning_required": "Nutné nastavení",
        "recovery_required": "Nutná obnova",
        "inventory_mismatch": "Neshoda inventáře",
        "replacement_suspected": "Podezření na výměnu",
        "provisioning": "Zřizování",
        "verification_unavailable": "Ověření nedostupné",
        "disabling": "Vypínání",
        "revision_stale": "Zkuste Zotavit znovu",
        "preview_required": "Otevřít Zotavit znovu",
        "service_rejected": "Akce odmítnuta"
      },
      "working": "Pracuje se…",
      "actions": {
        "provision": "Nastavit čtečku",
        "replace": "Vyměnit modul",
        "disable": "Vypnout ochranu",
        "verify": "Ověřit nyní",
        "recover": "Zotavit",
        "refreshStatus": "Obnovit stav firmwaru",
        "setup_new": "Nastavit tento modul",
        "verifyCredentials": "Ověřit přihlašovací údaje",
        "restore_credentials": "Obnovit přihlašovací údaje",
        "enterCredentials": "Zadat autorizační údaje modulu",
        "useFactoryProfile": "Použít standardní tovární profil Grow",
        "recoverExisting": "Zotavit existující modul",
        "reconnectExisting": "Znovu připojit existující modul",
        "delete_slot": "Smazat pozici",
        "manageSlots": "Spravovat uložené pozice",
        "reviewSlots": "Zkontrolovat uložené otisky prstů",
        "setup_with_templates": "Nastavit a zkontrolovat šablony",
        "reconnect_existing": "Znovu připojit registrovaný modul"
      },
      "dialogTitles": {
        "provision": "Zabezpečit modul otisků prstů",
        "verify": "Ověřit modul otisků prstů",
        "replace": "Vyměnit modul otisků prstů",
        "recover": "Nastavit nebo opravit čtečku otisků prstů",
        "disable": "Vypnout ochranu otisků prstů",
        "setup_new": "Chránit a nastavit modul",
        "restore_credentials": "Obnovit ověřené přihlašovací údaje modulu",
        "restore_credentials_input": "Zadat autorizační údaje modulu",
        "slots": "Uložené pozice otisků prstů",
        "delete_slot": "Smazat uloženou pozici otisku prstu",
        "setup_with_templates": "Nastavit a zkontrolovat uložené otisky prstů",
        "reconnect_existing": "Znovu připojit registrovaný modul otisků prstů"
      },
      "title": "Ochrana modulu otisků prstů",
      "failure": "Kontrola ochrany selhala: {{reason}}",
      "states": {
        "offline": "Čtečka otisků prstů je offline.",
        "action_registration_pending": "Čtečka je online, ale potřebné akce Home Assistantu se stále registrují. Chvíli počkejte a poté obnovte stav firmwaru.",
        "component_failed": "Modul otisků prstů neodpověděl přes UART. Připojte TX ESP32 k RX modulu a RX ESP32 k TX modulu, se společnou zemí a rychlostí 57 600 baudů. Signály UART používají logiku 3,3 V, což ale nemusí být napájecí napětí modulu: připojte V+ modulu na napětí požadované jeho datasheetem (u optických modulů Grow s 300 pozicemi obvykle 5 V). Nepřipojujte TX na TX.",
        "firmware_manifest_unavailable": "Čtečka nepublikovala kompatibilní manifest firmwaru.",
        "firmware_mismatch": "Živý firmware neodpovídá nastavené metodě zabezpečení otisků prstů.",
        "native_stage2_required": "Nativní ochrana, fáze 1, je nainstalována. Před registrací nebo ověřováním nahrajte fázi 2.",
        "native_stage2_ready": "Nativní dvouetapová ochrana, fáze 2, je aktivní.",
        "protected_verified": "Tato čtečka je vázána na svůj ověřený fyzický modul otisků prstů.",
        "provisioning": "Zabezpečení modulu se zřizuje. Autorizace otiskem prstu zůstává zablokována.",
        "unprotected": "Vazba modulu je vypnutá. Může být přijat jiný modul s odpovídajícími obsazenými pozicemi.",
        "replacement_suspected": "Připojený modul neprokázal očekávanou identitu. Autorizace otiskem prstu je v karanténě.",
        "recovery_required": "Místní tajný klíč ochrany není k dispozici nebo přerušená operace vyžaduje obnovu správcem. Moduly Grow nelze softwarově resetovat bez platného aktuálního hesla; pokud žádný kandidát z trezoru neověří, použijte zdokumentovanou obnovu u výrobce nebo modul vyměňte.",
        "inventory_mismatch": "Inventář pozic modulu se neočekávaně změnil. Před obnovením přístupu otiskem prstu modul zkontrolujte.",
        "provisioning_required": "Ochrana je zapnutá, ale fyzický modul je třeba zabezpečit, než budou moci otisky prstů autorizovat akce.",
        "verification_unavailable": "Poslední ověření modulu se nepodařilo dokončit. Před použitím otisků prstů použijte Zotavit.",
        "disabling": "Modul se vrací na tovární bezpečnostní hodnoty. Autorizace otiskem prstu zůstává zablokována, dokud se změna trvale neuloží.",
        "esphome_entry_unavailable": "Položka integrace ESPHome této čtečky není načtena. Načtěte ji znovu a ověřte, že se uzel znovu připojí.",
        "firmware_update_required": "Nainstalovaný firmware neumí odpovědět na požadavek stavu otisků prstů na vyžádání. Nahrajte znovu firmware s aktuální definicí RUBISE.",
        "firmware_response_timeout": "RUBISE vyžádal nový manifest firmwaru, ale čtečka včas neodpověděla. Zkontrolujte oprávnění akcí HA, připojení a vygenerovanou akci stavu.",
        "ha_actions_disabled": "Home Assistant blokuje akce odesílané tímto zařízením ESPHome. Otevřete Nastavení > Zařízení a služby > ESPHome, otevřete nastavení tohoto zařízení a zapněte ‚Povolit zařízení provádět akce Home Assistantu‘.",
        "ha_actions_unknown": "RUBISE nedokázal ověřit oprávnění k akcím Home Assistantu pro toto zařízení ESPHome. Ověřte, že jeho položka integrace ESPHome stále vlastní spravované zařízení, je načtena a povoluje akce Home Assistantu.",
        "unknown": "Připravenost otisků prstů nebyla potvrzena. Čtečku obnovte nebo diagnostikujte ve Správci ESPHome.",
        "preview_required": "Toto potvrzení vypršelo nebo již neodpovídá čtečce. Spusťte akci znovu z aktuální karty čtečky.",
        "service_rejected": "Home Assistant odmítl data akce otisku prstu. Znovu načtěte RUBISE a zkuste Zotavit znovu. Pokud problém přetrvává, nahrajte znovu YAML čtečky.",
        "revision_stale": "Nastavení čtečky se změnilo po otevření tohoto potvrzení. Zkontrolujte aktuální stav a akci spusťte znovu.",
        "verification_required": "Firmware je připojen, ale přihlašovací údaj modulu v trezoru nebyl v této relaci po spuštění ověřen. Použijte Zotavit."
      },
      "freshEnrollmentRequired": "Každý otisk prstu je třeba na náhradním modulu zaregistrovat znovu. Stávající čísla pozic nejsou důvěryhodná.",
      "previews": {
        "replace": "RUBISE vytvoří novou generaci vazby modulu. Všechny předchozí přístupové údaje otisků prstů budou pozastaveny a bude nutná nová registrace.",
        "verify": "RUBISE ověří aktuální modul a porovná jeho kapacitu, úroveň zabezpečení a úplný inventář pozic s chráněným záznamem.",
        "recover": "RUBISE nejprve vyzkouší aktuální tajný klíč, uložené dvojice z dílčích fází a nekarantenované místní záznamy obnovy zbylé po přerušených operacích. Tyto kontroly jsou jen pro čtení; NVM modulu se změní až poté, co jedna z nich uspěje. Otisky prstů zůstávají blokovány, dokud neproběhne závěrečné ověření.",
        "provision": "RUBISE zachová existující šablony fyzicky přítomné v modulu, nastaví soukromé heslo a adresu modulu, ověří inventář pozic a naváže přihlašovací údaje na tento modul.",
        "disable": "RUBISE ověří aktuální modul, vrátí jeho heslo a adresu na tovární hodnoty a poté povolí starší shodu jen podle pozice. Tím se snižuje ochrana proti výměně.",
        "restore_credentials_input": "Zadejte známé aktuální heslo a adresu. RUBISE provede ověření a kontrolu inventáře jen pro čtení, než nabídne cokoli uložit.",
        "setup_new": "Tento prázdný modul se ověřil známým továrním profilem. Potvrďte, než RUBISE vytvoří novou generaci vazby a nainstaluje náhodné ochranné přihlašovací údaje.",
        "restore_credentials": "Odeslaná autorizační dvojice se ověřila v aktuální relaci po spuštění. Než obnovíte šifrovaný záznam v trezoru nebo ochráníte prázdný modul, potvrďte upravený výsledek.",
        "delete_slot": "Než nenavázanou fyzickou šablonu smažete, zkontrolujte ji. Navázané přístupové údaje je třeba odebrat ve Správci přístupových údajů.",
        "slots": "RUBISE ověří chráněný modul a přečte jeho úplný inventář pozic. Modul se tím nemění.",
        "setup_with_templates": "Tento poprvé spatřený modul se ověřil známým továrním profilem a obsahuje uložené otisky prstů. RUBISE jej ochrání bez mazání šablon a poté otevře kontrolu uložených otisků prstů.",
        "reconnect_existing": "Inventář modulu ověřeného továrními údaji přesně odpovídá této registrované čtečce. RUBISE obnoví existující chráněnou dvojici a zachová její vazbu, generaci a přiřazení přístupových údajů."
      },
      "refreshingStatus": "Obnovování stavu firmwaru…",
      "statusReady": "Firmware čtečky otisků prstů a modul Grow jsou připraveny k registraci.",
      "credentials": {
        "address": "Aktuální adresa modulu",
        "password": "Aktuální heslo modulu",
        "addressHelp": "Přesně osm hexadecimálních číslic. Standardní tovární adresa: FFFFFFFF.",
        "passwordHelp": "Přesně osm hexadecimálních číslic. Ověří se jednou a nikdy se nevrací do prohlížeče."
      },
      "appearsFactoryDefault": "Vypadá jako z výroby",
      "inventoryCount": "Počet ověřených šablon: {{count}}",
      "inventoryCount_one": "Počet ověřených šablon: {{count}}",
      "inventoryCount_few": "Počet ověřených šablon: {{count}}",
      "detection": {
        "unsupported": "Tento firmware nemůže provést chráněné nastavení modulu.",
        "factory_empty": "Vypadá jako z výroby a prázdný. Připraveno k chráněnému nastavení.",
        "unreachable": "Modul neodpověděl na omezené detekční sondy jen pro čtení.",
        "known_protected": "Stávající trezorová autorizační dvojice tento modul ověřuje.",
        "ambiguous": "Modul odpověděl nekonzistentně. Před změnou zabezpečení zkontrolujte diagnostiku.",
        "credentials_required": "Modul komunikuje, ale žádná ze známých autorizačních dvojic RUBISE jej neověřuje.",
        "factory_with_templates": "Tovární přihlašovací údaje ověřují, ale šablony existují. Nastavení je zablokováno do kontroly výměny nebo převzetí.",
        "known_recoverable": "Uložená autorizační dvojice pro tutéž vazbu modulu jej ověřuje. Obnova zachová jeho šablony, pozice, generaci a vazby přístupových údajů."
      },
      "credentialResults": {
        "restore_known_binding": "Přihlašovací údaje odpovídají důvěryhodné vazbě modulu této čtečky.",
        "setup_empty": "Přihlašovací údaje ověřují prázdný modul. RUBISE je nahradí novými chráněnými přihlašovacími údaji.",
        "inventory_review_required": "Přihlašovací údaje ověřují, ale inventář nemůže zdědit tuto vazbu. Použijte kontrolu výměny nebo převzetí."
      },
      "credentialsAcknowledgement": "Tyto přihlašovací údaje uložte, až když proběhne živé ověření a kontrola inventáře.",
      "credentialsRestored": "Autorizační údaje modulu byly ověřeny a obnoveny. Před registrací obnovte stav připravenosti.",
      "setupAcknowledgement": "Rozumím, že modul bude uzamčen k této instalaci RUBISE, dokud se ochrana nevypne online.",
      "freshEnrollmentAcknowledgement": "Rozumím, že předchozí vazby otisků prstů budou pozastaveny a každý otisk prstu je třeba zaregistrovat znovu.",
      "setupWarnings": "Hardware Grow nedokáže prokázat, že je skutečně nový. RUBISE trvale změní heslo a adresu tohoto modulu a nové přihlašovací údaje budou existovat jen v šifrovaném místním trezoru. Standardní nebo výchozí tovární konfigurace jej při zapnuté ochraně nemohou používat. Než modul přesunete k jinému řadiči, vypněte ochranu, dokud je modul online. Ztráta trezoru i přihlašovacích údajů modulu může vyžadovat obnovu u výrobce nebo výměnu modulu. Nastavení neregistruje ani nemaže šablony otisků prstů.",
      "slots": {
        "delete": "Smazat",
        "slot": "Pozice {{slot}}",
        "empty": "Prázdných pozic: {{count}}",
        "empty_one": "Prázdných pozic: {{count}}",
        "empty_few": "Prázdných pozic: {{count}}",
        "identifyAssign": "Identifikovat a přiřadit",
        "bindingSummary": "Navázáno: {{bound}} · nenavázáno: {{unbound}}",
        "unbound": "Nenavázaná fyzická šablona",
        "summary": "Obsazeno pozic: {{occupied}} z {{capacity}}",
        "none": "Modul nemá žádné uložené šablony otisků prstů.",
        "bound": "Navázáno na: {{name}}. Odeberte ve Správci přístupových údajů.",
        "deleted": "Uložená pozice otisku prstu byla smazána a ověřený inventář aktualizován.",
        "deleteWarning": "Smazat šablonu otisku prstu uloženou ve fyzické pozici {{slot}}? Tuto akci nelze vrátit zpět."
      },
      "uiStates": {
        "ready": "Připraveno",
        "checking": "Kontrola modulu",
        "reviewTemplates": "Zkontrolovat uložené otisky prstů",
        "reconnecting": "Automatické opětovné připojování",
        "replacementRequired": "Vyžadována kontrola výměny",
        "reconnectRequired": "Vyžadováno potvrzení opětovného připojení"
      },
      "reconciliation": {
        "ready": "Modul byl automaticky ověřen.",
        "recovered": "Přerušená ochrana modulu byla automaticky obnovena.",
        "factory_empty": "Tento modul vypadá jako z výroby a je připraven k nastavení.",
        "unreachable": "Modul neodpověděl na omezené autorizační kontroly.",
        "ambiguous": "Modul odpověděl, ale jeho stav nelze bezpečně klasifikovat.",
        "disable_completed": "Přerušená operace vypnutí ochrany se automaticky dokončila.",
        "inventory_mismatch": "Uložený inventář otisků prstů neodpovídá tomuto registrovanému modulu.",
        "credentials_required": "Modul komunikuje, ale žádná známá autorizační dvojice neověřuje.",
        "factory_with_templates": "Tento modul vypadá jako z výroby a obsahuje uložené otisky prstů, které je třeba zkontrolovat.",
        "factory_reconnect_required": "Registrovaný modul používá tovární autorizaci a vyžaduje potvrzení opětovného připojení.",
        "known_protected": "Registrovaná autorizační dvojice RUBISE se ověřila.",
        "unsupported": "Nainstalovaný firmware tento postup sladění nepodporuje.",
        "known_recoverable": "Uložený obnovovací přihlašovací údaj se ověřil. Před použitím této čtečky potvrďte obnovu."
      }
    },
    "companion": {
      "unassigned": "Nepřiřazeno",
      "assignedUser": "Přiřazený uživatel RUBISE",
      "chooseUser": "Vyberte uživatele",
      "status": {
        "ready": "Připraveno",
        "notReady": "Nepřipraveno"
      },
      "actions": {
        "disarm": "Odstřežit",
        "arm_home": "Zastřežit doma",
        "arm_away": "Zastřežit pryč",
        "arm_night": "Zastřežit noc",
        "arm_vacation": "Zastřežit dovolenou",
        "arm_custom_bypass": "Zastřežit s vlastním vyřazením"
      },
      "profiles": {
        "personal": "Osobní",
        "notification_only": "Pouze oznámení",
        "shared_alarm_interface": "Panel alarmu"
      },
      "capabilities": {
        "supported": "Podporováno",
        "unsupported": "Nepodporováno",
        "unknown": "Schopnost neznámá"
      },
      "check": "Zkontrolovat připravenost",
      "reason": "Připravenost: {{reason}}",
      "unassign": "Zrušit přiřazení zařízení",
      "configure": "Nastavit zabezpečení",
      "usageProfile": "Profil použití zařízení",
      "actionOverrides": "Vlastní nastavení akcí",
      "dialogTitle": "Zabezpečené akce — {{name}}",
      "policies": {
        "inherit": "Převzít globální pravidlo",
        "secure_device_with_pin_fallback": "Zabezpečené zařízení, s PINem jako zálohou",
        "rubise_pin": "PIN RUBISE",
        "secure_device": "Zabezpečené schvalování zařízením"
      },
      "title": "Osobní zařízení Companion",
      "pinFallback": "Povolit záložní zadání PINu RUBISE",
      "ready": "Zabezpečené schvalování zařízením je připraveno.",
      "userSummary": "Přiřazených zařízení Companion: {{count}}",
      "userSummary_one": "Přiřazené zařízení Companion: {{count}}",
      "userSummary_few": "Přiřazená zařízení Companion: {{count}}",
      "saved": "Zabezpečení zařízení Companion bylo uloženo.",
      "notReady": "Zabezpečené schvalování zařízením není připraveno: {{reason}}.",
      "profileHelp": {
        "notification_only": "Přijímá pouze oznámení a nemůže schvalovat chráněné akce.",
        "personal": "Zařízení ovládané jedním přiřazeným uživatelem. Vhodné pro zabezpečené schvalování zařízením.",
        "shared_alarm_interface": "Sdílený ovladač alarmu. Může přijímat oznámení, ale nemůže vystupovat za jednoho uživatele při zabezpečeném schvalování."
      },
      "empty": "Nejsou zaregistrovány žádné cíle oznámení aplikace Companion. Nejprve nějaký vyhledejte v části Zařízení.",
      "sosUnchanged": "Potvrzení a uzavření SOS si ponechávají stávající pravidla PINu RUBISE a důvěryhodných zařízení; toto nastavení nerozšiřuje oprávnění SOS.",
      "securityWarning": "Přiřazujte jen osobní zařízení ovládané tímto uživatelem. Sdílené alarmové tablety a zařízení jen pro oznámení nemohou schvalovat chráněné akce.",
      "pinFallbackHelp": "Vygeneruje stávající akci s PINem, když nelze bezpečně nabídnout zabezpečené schválení. Po klepnutí na tlačítko se při neshodě zabezpečení nebo opakování nikdy nepřejde na záložní řešení.",
      "secureApprovalHelp": "Umožněte tomuto osobnímu zařízení schválit vhodnou akci z oznámení po ověření na zařízení. Oprávnění je jednorázové, krátkodobé a vázané na toto zařízení, uživatele, akci a incident.",
      "description": "Přiřaďte důvěryhodné cíle oznámení aplikace Companion uživatelům RUBISE a zvolte, jak se schvalují chráněné akce alarmu. Správce přístupových údajů je zdrojem pravdy pro tento bezpečnostní vztah.",
      "secureApproval": "Zabezpečené schvalování zařízením",
      "defaultPolicy": "Výchozí pravidlo chráněných akcí"
    },
    "errors": {
      "haReaderAddFailed": "Čtečku Home Assistantu se nepodařilo přidat.",
      "defaultsSaveFailed": "Výchozí hodnoty přístupových údajů se nepodařilo uložit.",
      "activityLoadFailed": "Aktivitu přístupových údajů se nepodařilo načíst.",
      "readerPolicySaveFailed": "Pravidla čtečky přístupových údajů se nepodařilo uložit.",
      "readerRestoreFailed": "Čtečku přístupových údajů se nepodařilo obnovit.",
      "enrollmentFailed": "Registraci přístupového údaje se nepodařilo dokončit.",
      "bindingSaveFailed": "Vazbu čtečky přístupových údajů se nepodařilo uložit.",
      "haDiscoveryFailed": "Vyhledání čteček Home Assistantu se nepodařilo dokončit.",
      "esphomeDiscoveryFailed": "Vyhledání čteček ESPHome se nepodařilo dokončit.",
      "policyTestFailed": "Test pravidel přístupových údajů se nepodařilo dokončit.",
      "bindingRemoveFailed": "Vazbu čtečky přístupových údajů se nepodařilo odebrat.",
      "activityCleanupFailed": "Vyčištění aktivity přístupových údajů se nepodařilo dokončit.",
      "fingerprintPreviewFailed": "Náhled ochrany otisků prstů se nepodařilo načíst.",
      "enrollmentStatusFailed": "Stav registrace přístupového údaje se nepodařilo obnovit.",
      "fingerprintOperationFailed": "Operaci ochrany otisků prstů se nepodařilo dokončit.",
      "readerLifecycleFailed": "Změnu životního cyklu čtečky přístupových údajů se nepodařilo dokončit.",
      "alarm_not_disarmed": "Než spustíte test, odstřežte alarm.",
      "test_busy": "Probíhá jiný test nebo registrace. Zkuste to znovu, až skončí."
    },
    "capability": {
      "untrusted": "Nedůvěryhodné",
      "identity_only": "Pouze identifikovat",
      "authentication": "Ověření",
      "direct_action": "Přímá akce"
    },
    "actionTags": {
      "title": "Štítky, které spouštějí akce",
      "count_one": "{{count}} štítek",
      "count_few": "{{count}} štítky",
      "count_many": "{{count}} štítku",
      "count": "{{count}} štítků",
      "edit": "Upravit v Receptech",
      "purpose": "K čemu slouží?",
      "person": "Ukázat, kdo to je",
      "personHelp": "Štítek, karta nebo prst, který zastřežuje a odstřežuje jménem této osoby.",
      "actions": "Spouštět akce",
      "actionsHelp": "Samolepka nebo kód, který zhasne světla, zastřeží na noc a další. Nastavíte ho v Receptech.",
      "homeAssistantTitle": "Štítky Home Assistantu",
      "homeAssistantHelp": "RUBISE pro ně nemá žádné nastavení. Home Assistant je už možná používá v automatizaci.",
      "giveActions": "Přiřadit akce",
      "makePersonal": "Změnit na osobní",
      "open": "Zobrazit tento štítek",
      "loadFailed": "Štítky Home Assistantu se nepodařilo načíst.",
      "labelFailed": "Štítek k tisku se nepodařilo otevřít."
    }
  },
  "mqttReliability": {
    "queueDepth": "Zprávy ve frontě",
    "overflow": "Zahozené zprávy",
    "expired": "Vypršelé příkazy",
    "duplicates": "Duplicitní příkazy",
    "retainedState": "Uložený stav brokeru",
    "retainedPolicy": "Uložená čtení z brokeru",
    "ignore": "Ignorovat uložená čtení",
    "cleanup": "Čekající čištění témat",
    "state_only": "Zobrazit pouze uložený stav",
    "trigger": "Povolit, aby uložená čtení spouštěla akce"
  },
  "cameras": {
    "previewOff": "Automatický náhled vypnut",
    "genericMediaOnly": "Obecná kamera publikuje video, ne události detekce. Stav kamery „idle“ neznamená pohyb ani osobu. Přidejte zdroj detekce výrobce nebo ONVIF, nebo níže zvolte existující entitu HA.",
    "availableDetectionSources": "Zdroje detekce Home Assistantu",
    "chooseDetectionSource": "Zvolte zdroj detekce",
    "sameDevice": "Stejné zařízení",
    "sameDeviceSources": "nenamapované zdroje na tomto zařízení HA",
    "noPublishedSources": "Home Assistant nepublikoval žádné entity detekce. Samotný obraz kamery nemůže poskytnout detekci osob.",
    "catalogSafety": "Nové zdroje začínají pouze jako diagnostika. Před zapnutím použití pro alarm zvolte přesný zdroj osob a zónu alarmu.",
    "refreshPartial": "Změna se možná uložila, ale stav kamery se nepodařilo obnovit. Před dalším pokusem obnovte stránku.",
    "snapshotSourceFailed": "Home Assistant nedokázal získat snímek. Zkontrolujte v Home Assistantu URL statického obrazu nebo zdroj streamu kamery.",
    "snapshotNotSupported": "Tato kamera nemá funkční zdroj snímků. Nastavte v Home Assistantu poskytovatele statických obrazů nebo použijte snímky ONVIF.",
    "attention": "Vyžadují pozornost",
    "available": "Dostupné",
    "unavailable": "Nedostupné",
    "configure": "Nastavit",
    "save": "Uložit",
    "close": "Zavřít",
    "onvif": {
      "password": "Heslo",
      "up": "Naklonit nahoru",
      "zoom_in": "Přiblížit",
      "username": "Uživatelské jméno",
      "left": "Otočit doleva",
      "zoom_out": "Oddálit",
      "right": "Otočit doprava",
      "down": "Naklonit dolů",
      "port": "Port ONVIF",
      "add": "Přidat kameru",
      "topics": "témat událostí",
      "ptzAvailable": "PTZ dostupné",
      "profiles": "mediálních profilů",
      "test": "Otestovat připojení",
      "select": "Použít tuto kameru",
      "ptzUnavailable": "Bez funkce PTZ",
      "probeReady": "Připojení ověřeno",
      "relink": "Znovu propojit kameru ONVIF",
      "discover": "Vyhledat místní kamery",
      "title": "Přidat přímou kameru ONVIF",
      "host": "Místní IP adresa kamery",
      "name": "Zobrazovaný název (volitelné)",
      "ptzControls": "Naklánění, otáčení a přiblížení kamery",
      "safeDefaults": "Témata událostí začínají pouze jako diagnostika. Po registraci výslovně zvolte vstup alarmu.",
      "clockProblem": "Hodiny kamery jdou špatně nebo je nelze přečíst, proto RUBISE její detekce ignoruje. Nastavte v kameře datum a čas a pak ověřte živou detekci.",
      "haTransportGuidance": "V Home Assistantu otevřete Nastavení > Zařízení a služby > ONVIF > Nastavit. U Tapo C200 nejprve zkuste přenos RTSP přes UDP; UDP multicast v jednom testu doručil také události Osoba, zatímco TCP/HTTP nikoli. Přenos RTSP řídí video, proto před použitím pro alarm ověřte živou událost Osoba u každé kamery."
    },
    "enable": "Zapnout",
    "disable": "Vypnout",
    "exclude": "Vyloučit",
    "restore": "Obnovit",
    "forget": "Zapomenout",
    "reconcile": "Obnovit schopnosti",
    "lifecycle": {
      "managed": "Spravováno",
      "disabled": "Vypnuto",
      "excluded": "Vyloučeno"
    },
    "zone": "Zóna",
    "destination": {
      "diagnostics": "Pouze diagnostika",
      "ignore": "Ignorovat",
      "alert_only": "Jen upozornění",
      "alarm_sensor": "Senzor alarmu"
    },
    "type": {
      "motion": "Pohyb",
      "occupancy": "Přítomnost",
      "sound": "Zvuk",
      "tamper": "Sabotáž",
      "custom": "Vlastní",
      "pet": "Zvíře",
      "person": "Osoba",
      "vehicle": "Vozidlo",
      "package": "Balík",
      "doorbell": "Zvonek",
      "intrusion": "Narušení",
      "crying": "Pláč dítěte",
      "glass_break": "Rozbití skla",
      "scene_change": "Změna scény",
      "line_crossing": "Překročení čáry",
      "health_problem": "Problém kamery"
    },
    "title": "Kamery",
    "stopTest": "Zastavit test",
    "alertOnly": "Jen upozornění",
    "working": "Pracuje se…",
    "openCamera": "Otevřít kameru",
    "name": "Název kamery",
    "destinationLabel": "Použití v RUBISE",
    "add": "Spravovat kameru",
    "takeSnapshot": "Pořídit snímek",
    "alarmSensors": "Senzory kamer",
    "lastDetection": "Poslední detekce",
    "detectionType": "Typ detekce",
    "managed": "Spravované kamery",
    "candidates": "Kamery Home Assistantu",
    "test": "Otestovat detekce",
    "group": {
      "home_assistant": "Kamery Home Assistantu",
      "onvif": "Přímé kamery ONVIF",
      "manual": "Obecné / ruční kamery",
      "unavailable": "Nedostupné / vyžadují opravu"
    },
    "discover": "Vyhledat kamery",
    "noMedia": "Žádná entita kamery",
    "detectionSource": "Entita detekce",
    "snapshotLoading": "Načítání snímku",
    "addManual": "Přidat zdroj kamery",
    "sourceEventType": "Typ události zdroje",
    "onvifTopic": "Téma události ONVIF",
    "keepZone": "Ponechat aktuální zónu",
    "detections": "Kanály detekce",
    "mapTopic": "Přidat jako diagnostiku",
    "testObserved": "Zaznamenané detekce",
    "addDetection": "Přidat zdroj detekce",
    "unknownTopics": "Nenamapovaná témata ONVIF",
    "snapshotAlt": "Snímek pro nastavení kamery",
    "saved": "Nastavení kamery uloženo.",
    "identity": "Stabilní identita zdroje",
    "empty": "Zatím nejsou spravovány žádné kamery.",
    "cameraEntity": "Entita kamery Home Assistantu (volitelné)",
    "errors": {
      "onvif_ptz_busy": "Probíhá jiný pohyb PTZ.",
      "onvif_credentials_invalid": "Zadejte uživatelské jméno a heslo kamery.",
      "onvif_endpoint_invalid": "Zadejte platného místního hostitele a port ONVIF.",
      "onvif_connect_timeout": "Kamera ONVIF neodpověděla včas.",
      "onvif_ptz_failed": "Příkaz PTZ selhal. Detekce tím není ovlivněna.",
      "onvif_endpoint_already_managed": "Tento koncový bod ONVIF již RUBISE spravuje.",
      "sensor_binding_conflict": "Tato entita je již navázána na jiný spravovaný senzor.",
      "camera_zone_required": "Před použitím této detekce pro alarm zvolte zónu.",
      "camera_test_already_active": "Test detekce kamery již běží. Nejprve jej zastavte.",
      "onvif_discovery_failed": "Vyhledávání ONVIF selhalo; zadejte adresu kamery ručně.",
      "camera_detection_entity_missing": "Entita detekce momentálně není v Home Assistantu dostupná.",
      "onvif_probe_busy": "Běží příliš mnoho testů připojení kamer. Zkuste to za chvíli znovu.",
      "onvif_ptz_unsupported": "Tento profil kamery nepodporuje bezpečný nepřetržitý pohyb PTZ.",
      "camera_detection_source_conflict": "Tento zdroj detekce je již přiřazen jinému kanálu kamery.",
      "camera_save_failed": "Nastavení kamery se nepodařilo uložit. Nebyly provedeny žádné změny.",
      "onvif_discovery_unavailable": "Místní vyhledávání ONVIF není dostupné; zadejte adresu kamery ručně.",
      "onvif_connect_failed": "Ke kameře ONVIF se nepodařilo připojit. Zkontrolujte její adresu a přihlašovací údaje.",
      "camera_event_type_required": "Před použitím této události pro upozornění nebo alarmy zadejte přesný typ události zdroje.",
      "onvif_already_in_home_assistant": "Tato kamera ONVIF je již nastavena v Home Assistantu. Použijte místo toho její entity HA.",
      "onvif_dependency_unavailable": "Volitelnou knihovnu ONVIF se nepodařilo nainstalovat. Detekce kamer Home Assistantu tím nejsou ovlivněny.",
      "onvif_ptz_stop_failed": "Příkaz k zastavení PTZ selhal. Zkontrolujte polohu kamery; časový limit na straně zařízení by měl pohyb zastavit."
    },
    "onvifItem": "Položka události ONVIF (přesný vstup, např. ishuman)",
    "snapshotPrivacy": "Tento náhled nastavení RUBISE neukládá.",
    "error": "Operaci kamery se nepodařilo dokončit.",
    "snapshotUnavailable": "Home Assistant pro tuto kameru neposkytuje proxy pro snímky.",
    "forgetConfirm": "Zapomenout tuto kameru a všechny uložené přímé přihlašovací údaje ONVIF?",
    "snapshotFailed": "Požadavek na snímek selhal; detekce kamery tím není ovlivněna.",
    "noDetections": "Nejsou nastaveny žádné zdroje detekce. Přidejte podporovanou entitu Home Assistantu.",
    "discoveryUnavailable": "Vyhledávání kamer není dostupné. Spravované detekce kamer zůstávají aktivní.",
    "intro": "Používejte detekce kamer jako senzory a upozornění alarmu. Živé video zajišťuje Home Assistant.",
    "manualMediaNote": "Zdroje pouze s videem neposkytují detekce. Pro použití v alarmu navažte binární senzor nebo entitu události.",
    "monitor": "Sledování",
    "manage": "Správa",
    "previous": "Předchozí",
    "next": "Další",
    "seconds": "sekund",
    "off": "Vypnuto",
    "detectedAt": "Detekováno",
    "capturedAt": "Pořízeno",
    "refreshPreview": "Obnovit snímek",
    "noPreview": "Zatím žádný náhled",
    "captureFailed": "Pořízení snímku selhalo",
    "eventStills": "Snímky detekcí",
    "captureInterval": "Automatický náhled",
    "noEventStills": "Žádné snímky detekcí",
    "captureQueued": "Pořízení snímku je ve frontě.",
    "eventStillAlt": "Snímek detekce kamery",
    "captureOnDetection": "Pořídit snímek při této detekci",
    "actionsMore": "Další akce",
    "overview": "Přehled",
    "diagnostics": "Diagnostika",
    "useForAlerts": "Upozornění senzorů",
    "useForAlarm": "Spuštění alarmu",
    "observedLive": "Pozorována živá aktivita",
    "inferredType": "Typ odvozen z názvu",
    "advertisedOnly": "Dostupné, zatím nepozorováno",
    "addOrRepairSource": "Přidat nebo opravit zdroj detekce",
    "advancedSource": "Podrobnosti zdroje a ruční mapování",
    "neverObserved": "Zatím nebyla zaznamenána žádná aktivita detekce",
    "motionWarning": "Obecný pohyb může spustit hmyz, zvířata nebo citlivost kamery. Před použitím pro alarm ověřte skutečné události.",
    "access": "Mobilní přístup",
    "mobileControls": "Mobilní ovládání kamery",
    "mobileAccess": "Kdo může tuto kameru zobrazit",
    "mobileAccessModes": {
      "admin_only": "Pouze správci",
      "all": "Všechny mobilní profily",
      "restricted": "Pouze vybraní uživatelé"
    },
    "mobileAccessAllow": "Povolení uživatelé",
    "mobileAccessMode": "Pravidlo zobrazení",
    "mobileAccessDeny": "Vyloučení uživatelé",
    "addCatalogDetection": "Přidat z katalogu",
    "addManualDetection": "Přidat ručně"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Úložiště {used}; obnova {recovery}; volno {free}",
      "capacityForecast": "Růst žurnálu {daily}/den; rezerva vystačí na {days} dní (bez uvolňování)",
      "capacityWarning": "Úložiště může během 7 dní dosáhnout rezervy žurnálu.",
      "pendingMutations": "Čeká {count}; odhadovaná velikost {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Export vyhovuje limitům importu.",
      "importWarning": "Export je blízko limitů importu nebo mimo ně, případně je kompatibilita neznámá.",
      "importNearLimit": "Export vyhovuje, ale je blízko limitu velikosti importu.",
      "importIncompatible": "Export nevyhovuje aktuálním limitům nebo schématu importu.",
      "importUnknown": "Kompatibilita exportu je neznámá, protože limit HTTP není dostupný."
    }
  }
};
