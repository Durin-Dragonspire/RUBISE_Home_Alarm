export default {
  "meta": {
    "id": "sl",
    "label": "Slovenian",
    "nativeLabel": "Slovenščina",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Plošče RUBISE Home Alarm ni bilo mogoče naložiti."
    },
    "tabs": {
      "overview": "Pregled",
      "users": "Uporabniki",
      "modes": "Načini",
      "zones": "Cone",
      "sensors": "Senzorji",
      "rfBridge": "RF Bridge",
      "devices": "Naprave",
      "recipes": "Recepti",
      "esphomeManager": "Upravitelj ESPHome",
      "notifications": "Obvestila",
      "sensorAlerts": "Opozorila senzorjev",
      "system": "Sistem",
      "mqttManager": "Upravitelj MQTT",
      "help": {
        "overview": "Trenutno stanje alarma in povzetek nastavitve.",
        "users": "PIN, vloge in poverilnice.",
        "modes": "Vedenje načinov vklopa.",
        "zones": "Skupine senzorjev in območja.",
        "sensors": "Upravljani alarmni senzorji.",
        "sensorAlerts": "Pravila opozoril po senzorjih.",
        "notifications": "Naprave za obvestila, skupine in pravila.",
        "recipes": "Dejanja ob sprožitvi alarma in urniki.",
        "devices": "Odkrijte entitete Home Assistant.",
        "mqttManager": "Most MQTT in odkrivanje.",
        "rfBridge": "Seznanjanje in diagnostika vgrajenih RF senzorjev.",
        "esphomeManager": "Naprave ESPHome in graditelj YAML.",
        "system": "Splošne nastavitve.",
        "alarmCard": "Prilagodite kartico alarma na nadzorni plošči in pomočnika za nastavitev.",
        "sos": "Tiha prisila, viri panike in nujni dogodki."
      },
      "alarmCard": "Kartica alarma",
      "sos": "SOS / Prisila"
    },
    "common": {
      "actions": "Dejanja",
      "add": "Dodaj",
      "adding": "Dodajanje ...",
      "advancedMode": "Napredni način",
      "alarm": "Alarm",
      "all": "Vse",
      "apply": "Uporabi",
      "available": "na voljo",
      "bindings": "povezave",
      "cancel": "Prekliči",
      "close": "Zapri",
      "change": "Spremeni",
      "clear": "Počisti",
      "confirm": "Potrdi",
      "conflict": "Nastavitve so bile spremenjene drugje. Osvežite in pregledajte, preden shranite.",
      "continue": "Nadaljuj",
      "copy": "Kopiraj",
      "copied": "kopirano",
      "delete": "Izbriši",
      "disable": "Onemogoči",
      "diagnostics": "Diagnostika",
      "disabled": "onemogočeno",
      "duplicate": "Podvoji",
      "edit": "Uredi",
      "enable": "Omogoči",
      "enabled": "omogočeno",
      "error": "Napaka",
      "export": "Izvozi",
      "import": "Uvozi",
      "inactive": "Neaktivno",
      "active": "Aktivno",
      "id": "ID",
      "language": "Jezik",
      "loading": "Nalaganje",
      "managed": "Upravljano",
      "no": "Ne",
      "never": "nikoli",
      "none": "Brez",
      "refresh": "Osveži",
      "reload": "Znova naloži",
      "remove": "Odstrani",
      "replace": "Zamenjaj",
      "retry": "Poskusi znova",
      "reset": "Ponastavi",
      "resetStats": "Ponastavi statistiko",
      "save": "Shrani",
      "saved": "Shranjeno",
      "saving": "Shranjevanje ...",
      "search": "Išči",
      "settings": "Nastavitve",
      "showAll": "Pokaži vse: {{count}}",
      "showAll_one": "Pokaži vse: {{count}}",
      "showAll_two": "Pokaži vse: {{count}}",
      "showAll_few": "Pokaži vse: {{count}}",
      "showLess": "Pokaži manj",
      "unavailable": "ni na voljo",
      "unknown": "Neznano",
      "unsaved": "Neshranjeno",
      "validate": "Preveri",
      "yes": "Da",
      "states": {
        "disarmed": "Izklopljeno",
        "armed_home": "Vklopljeno – doma",
        "armed_away": "Vklopljeno – odsoten",
        "armed_night": "Vklopljeno – ponoči",
        "armed_vacation": "Vklopljeno – dopust",
        "armed_custom_bypass": "Vklopljeno – prilagojena izključitev",
        "arming_home": "Vklapljanje – doma",
        "arming_away": "Vklapljanje – odsoten",
        "arming": "Vklapljanje",
        "pending": "Čaka",
        "triggered": "Alarm sprožen",
        "sos_triggered": "SOS / Prisila sprožena",
        "sos_cleared": "SOS / Prisila zaključena"
      },
      "print": "Natisni",
      "deleteConfirm": "Izbrišem {{name}}?",
      "help": "Pomoč",
      "enabledLabel": "Omogočeno",
      "disabledLabel": "Onemogočeno",
      "typeToConfirm": "Za potrditev vnesite besedno zvezo",
      "ok": "V redu",
      "hide": "Skrij"
    },
    "errors": {
      "unexpected": "Prišlo je do nepričakovane napake",
      "loadConfig": "Nastavitve ni bilo mogoče naložiti",
      "panelSectionFailed": "Razdelka plošče ni bilo mogoče naložiti",
      "saveFailed": "Shranjevanje ni uspelo",
      "adminPinRequired": "Za to spremembo je potreben PIN skrbnika",
      "reloadFailed": "Ponovno nalaganje ni uspelo",
      "actionFailed": "Dejanje ni uspelo",
      "sectionFailedToLoad": "Razdelka plošče ni bilo mogoče naložiti",
      "sectionFailedToRender": "Razdelka plošče ni bilo mogoče prikazati",
      "configReloadFailed": "Ponovno nalaganje nastavitve ni uspelo",
      "retry": "Poskusi znova",
      "reloadPanel": "Znova naloži ploščo",
      "resumeRecovered": "Plošča je okrevala po nadaljevanju brskalnika",
      "activeTabUnavailable": "Aktivni razdelek ni več na voljo",
      "adminPinTitle": "Potrdite s PIN skrbnika",
      "admin_pin_required": "Za to spremembo je potreben PIN skrbnika",
      "transitionRecovered": {
        "title": "Prehod alarma obnovljen",
        "message": "Prejšnja operacija vklopa se ni dokončala in alarm je bil vrnjen v stanje Izklopljeno."
      },
      "adminPinNotEntered": "Ni shranjeno. Za to spremembo je potreben skrbniški PIN.",
      "adminPinWrong": "Ni shranjeno. Ta skrbniški PIN je napačen.",
      "door_side_unknown": "RUBISE vrat ni jasno slišal. Enkrat jih odprite ali zaprite, nato odgovorite znova.",
      "integrated_rf_bridge_disabled": "RF Bridge je izklopljen. Vklopite ga v nastavitvah RF Bridge.",
      "notifications_disabled": "Obvestila so izklopljena. Vklopite jih v razdelku Obvestila.",
      "notification_device_disabled": "Ta naprava še ne prejema opozoril RUBISE. Najprej jo omogočite.",
      "no_enabled_notification_targets": "Za obvestila še ni omogočena nobena naprava.",
      "pin_already_in_use": "Ta PIN je že v uporabi. Izberite drugega.",
      "invalid_pin_format": "PIN ima od 4 do 10 števk."
    },
    "overview": {
      "currentState": "Trenutno stanje",
      "armDisarm": "Vklopi / Izklopi",
      "dashboards": "Nadzorna plošča",
      "enterPin": "Vnesite PIN",
      "pinRequired": "Potreben je PIN",
      "submit": "Pošlji",
      "cancelAction": "Prekliči",
      "noActiveZones": "Ni aktivnih con",
      "sensorsOnline": "Senzorji na spletu",
      "zonesCovered": "Pokrite cone",
      "recentActivity": "Nedavna dejavnost",
      "cards": {
        "notificationTargets": "Cilji obvestil",
        "sensorSummary": "Povzetek senzorjev",
        "systemSetup": "Nastavitev sistema",
        "automationSummary": "Povzetek avtomatizacij",
        "companionTargets": "Cilji obvestil Companion",
        "cameras": "Upravljane kamere"
      },
      "metrics": {
        "enabled": "Omogočeno",
        "available": "Na voljo",
        "unavailable": "Ni na voljo",
        "total": "Skupaj",
        "managed": "Upravljano",
        "known": "Znano",
        "alerts": "Opozorila",
        "armModes": "Načini vklopa",
        "visibleZones": "Vidne cone",
        "admins": "Skrbniki",
        "otherUsers": "Drugi uporabniki",
        "alarmActions": "Dejanja alarma",
        "inputAdapters": "Vhodni adapterji",
        "schedules": "Urniki",
        "targets": "Cilji",
        "alertRules": "Pravila opozoril",
        "users": "Uporabniki",
        "reactions": "Odzivi",
        "actionSchedules": "Urniki dejanj",
        "vacationSchedules": "Urniki dopusta",
        "alarmSchedules": "Urniki alarma",
        "paired": "Seznanjeno",
        "warnings": "Opozorila",
        "bursts": "Izbruhi",
        "runtime": "Izvajanje",
        "devices": "Naprave",
        "panels": "Plošče"
      },
      "status": {
        "allTargetsReachable": "Vsi omogočeni cilji so dosegljivi",
        "noEnabledTargets": "Ni omogočenih ciljev obvestil",
        "noActiveSensorAlerts": "Ni aktivnih opozoril senzorjev",
        "historyPanelEnabled": "Plošča zgodovine je omogočena",
        "historyPanelDisabled": "Plošča zgodovine je onemogočena",
        "noAutomationRecipes": "Ni nastavljenih avtomatizacijskih receptov",
        "moreUnavailable": "Še nedostopnih: {{count}}",
        "moreUnavailable_one": "Še nedostopen: {{count}}",
        "moreUnavailable_two": "Še nedostopna: {{count}}",
        "moreUnavailable_few": "Še nedostopni: {{count}}",
        "armModesEnabled": "Omogočenih načinov vklopa: {{count}}",
        "armModesEnabled_one": "Omogočen način vklopa: {{count}}",
        "armModesEnabled_two": "Omogočena načina vklopa: {{count}}",
        "armModesEnabled_few": "Omogočeni načini vklopa: {{count}}",
        "usersGuests": "Uporabnikov: {{users}}, gostov: {{guests}}",
        "reactionsSchedules": "Odzivov: {{reactions}}, urnikov: {{schedules}}",
        "targetsCount": "Ciljev: {{count}}",
        "targetsCount_one": "Cilj: {{count}}",
        "targetsCount_two": "Cilja: {{count}}",
        "targetsCount_few": "Cilji: {{count}}",
        "knownSensorsCount": "Znanih senzorjev: {{count}}",
        "knownSensorsCount_one": "Znan senzor: {{count}}",
        "knownSensorsCount_two": "Znana senzorja: {{count}}",
        "knownSensorsCount_few": "Znani senzorji: {{count}}",
        "sensorAlertsCount": "Opozoril senzorjev: {{count}}",
        "sensorAlertsCount_one": "Opozorilo senzorja: {{count}}",
        "sensorAlertsCount_two": "Opozorili senzorja: {{count}}",
        "sensorAlertsCount_few": "Opozorila senzorjev: {{count}}",
        "actionTargetsCount": "Ciljev dejanj: {{count}}",
        "actionTargetsCount_one": "Cilj dejanj: {{count}}",
        "actionTargetsCount_two": "Cilja dejanj: {{count}}",
        "actionTargetsCount_few": "Cilji dejanj: {{count}}"
      },
      "hero": {
        "title": "Trenutno stanje alarma",
        "description": "Pregled je nadzorna plošča za stanje in krmarjenje. Za vklop/izklop uporabite Pametno kartico alarma.",
        "ready": "Pripravljeno",
        "protected": "Zaščiteno",
        "pending": "Vklapljanje ali čakanje",
        "triggered": "Alarm sprožen",
        "triggeredBy": "Sprožil: {{sensor}}",
        "exitDelay": "Zakasnitev izhoda: {{seconds}} s",
        "entryDelay": "Zakasnitev vstopa: {{seconds}} s",
        "waiting": "Čakanje na posodobitev",
        "lastActivity": "Zadnja dejavnost: {{sensor}} · {{time}}",
        "noActivity": "Ni nedavne dejavnosti senzorjev"
      },
      "actions": {
        "openAlarmCard": "Odpri kartico alarma",
        "openHistory": "Odpri zgodovino",
        "enableHistory": "Omogoči zgodovino",
        "openNotifications": "Odpri obvestila",
        "openSensors": "Odpri senzorje",
        "openSensorAlerts": "Odpri opozorila senzorjev",
        "openSystem": "Odpri sistem",
        "openUsers": "Odpri uporabnike",
        "openRecipes": "Odpri recepte",
        "openRfBridge": "Odpri RF Bridge",
        "openEspHome": "Odpri upravitelja ESPHome"
      },
      "tones": {
        "ok": "V redu",
        "info": "Informacija",
        "warn": "Zahteva pozornost",
        "critical": "Kritično",
        "neutral": "Stanje"
      },
      "health": {
        "title": "Zdravje sistema",
        "description": "Kompaktne kartice stanja za glavne podsisteme RUBISE Home Alarm.",
        "notifications": {
          "title": "Cilji obvestil",
          "ok": "Vsi omogočeni cilji so dosegljivi",
          "unavailable": "Nedostopnih ciljev: {{count}}",
          "unavailable_one": "Nedostopen cilj: {{count}}",
          "unavailable_two": "Nedostopna cilja: {{count}}",
          "unavailable_few": "Nedostopni cilji: {{count}}",
          "disabled": "Obvestila so onemogočena"
        },
        "sensors": {
          "title": "Povzetek senzorjev",
          "ok": "Ni poročil o aktivnih senzorjih",
          "active": "Aktivnih senzorjev: {{count}}",
          "active_one": "Aktiven senzor: {{count}}",
          "active_two": "Aktivna senzorja: {{count}}",
          "active_few": "Aktivni senzorji: {{count}}"
        },
        "system": {
          "title": "Nastavitev sistema",
          "ok": "Osnovna nastavitev je videti pripravljena",
          "historyOff": "Plošča zgodovine je onemogočena"
        },
        "automation": {
          "title": "Povzetek avtomatizacij",
          "summary": "Odzivov: {{reactions}} · urnikov: {{schedules}}",
          "invalid": "Neveljavnih urnikov: {{count}}",
          "invalid_one": "Neveljaven urnik: {{count}}",
          "invalid_two": "Neveljavna urnika: {{count}}",
          "invalid_few": "Neveljavni urniki: {{count}}"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Izvajanje je aktivno",
          "enabled": "Omogočeno, čaka na dejavnost",
          "disabled": "Vgrajeni RF Bridge je onemogočen"
        },
        "esphome": {
          "title": "Upravitelj ESPHome",
          "summary": "Upravljanih naprav: {{count}}",
          "summary_one": "Upravljana naprava: {{count}}",
          "summary_two": "Upravljani napravi: {{count}}",
          "summary_few": "Upravljane naprave: {{count}}",
          "empty": "Ni upravljanih naprav"
        }
      },
      "attention": {
        "title": "Zahteva pozornost",
        "description": "Elementi z jasnim razlogom in vplivom, ki zahtevajo ukrepanje.",
        "notificationsDisabled": {
          "title": "Obvestila so onemogočena",
          "description": "RUBISE je nastavljen tako, da ne pošilja obvestil.",
          "reason": "Splošno stikalo Obvestila je izklopljeno.",
          "impact": "Dogodki alarma, SOS in opozoril senzorjev se morda še vedno beležijo, vendar nihče ne bo obveščen prek nastavljenih ciljev."
        },
        "noNotificationTargets": {
          "title": "Ni nastavljenih ciljev obvestil",
          "description": "Ni cilja za dostavo opozoril.",
          "reason": "Ni nastavljena nobena mobilna aplikacija, storitev notify ali cilj po meri za dogodek.",
          "impact": "Tudi če so obvestila omogočena, RUBISE nima kam poslati sporočil o alarmu ali opozoril senzorjev."
        },
        "notificationUnavailable": {
          "title": "Nedostopnih ciljev obvestil: {{count}}",
          "title_one": "Nedostopen cilj obvestil: {{count}}",
          "title_two": "Nedostopna cilja obvestil: {{count}}",
          "title_few": "Nedostopni cilji obvestil: {{count}}",
          "description": "Enega ali več omogočenih ciljev obvestil trenutno ni mogoče doseči.",
          "reason": "Omogočenih ciljev, ki poročajo, da niso na voljo ali nimajo podatka o razpoložljivosti: {{count}}",
          "reason_one": "Omogočen cilj, ki poroča, da ni na voljo ali nima podatka o razpoložljivosti: {{count}}",
          "reason_two": "Omogočena cilja, ki poročata, da nista na voljo ali nimata podatka o razpoložljivosti: {{count}}",
          "reason_few": "Omogočeni cilji, ki poročajo, da niso na voljo ali nimajo podatka o razpoložljivosti: {{count}}",
          "impact": "Pomembna obvestila o alarmu ali opozorila senzorjev morda ne bodo prispela do vseh predvidenih naprav ali storitev."
        },
        "noManagedSensors": {
          "title": "Ni upravljanih alarmnih senzorjev",
          "description": "Alarm nima upravljanega popisa senzorjev za vrednotenje.",
          "reason": "Nobeni senzorji, ki jih upravlja RUBISE, niso nastavljeni.",
          "impact": "Cone in načini alarma ne morejo ščititi doma, dokler senzorji niso dodani in dodeljeni."
        },
        "activeSensors": {
          "title": "Aktivnih senzorjev: {{count}}",
          "title_one": "Aktiven senzor: {{count}}",
          "title_two": "Aktivna senzorja: {{count}}",
          "title_few": "Aktivni senzorji: {{count}}",
          "description": "Senzorji so aktivni, dokler jih stanje alarma naredi pomembne.",
          "reason": "Alarm je vklopljen, se vklaplja, čaka ali je sprožen, aktivnih senzorjev pa je {{count}}.",
          "reason_one": "Alarm je vklopljen, se vklaplja, čaka ali je sprožen, aktiven senzor pa je {{count}}.",
          "reason_two": "Alarm je vklopljen, se vklaplja, čaka ali je sprožen, aktivna senzorja pa sta {{count}}.",
          "reason_few": "Alarm je vklopljen, se vklaplja, čaka ali je sprožen, aktivni senzorji pa so {{count}}.",
          "impact": "Odprti ali aktivni senzorji lahko vplivajo na pripravljenost, zakasnitev vstopa/izhoda ali trenutni kontekst sprožitve."
        },
        "sensorAlertsDisabled": {
          "title": "Opozorila senzorjev so nastavljena, vendar onemogočena",
          "description": "Tihi opozorili o prisotnosti sta nastavljeni, vendar se ne bosta sprožili.",
          "reason": "Pravil opozoril senzorjev, ko je funkcija Opozorila senzorjev onemogočena: {{count}}",
          "reason_one": "Pravilo opozoril senzorjev, ko je funkcija Opozorila senzorjev onemogočena: {{count}}",
          "reason_two": "Pravili opozoril senzorjev, ko je funkcija Opozorila senzorjev onemogočena: {{count}}",
          "reason_few": "Pravila opozoril senzorjev, ko je funkcija Opozorila senzorjev onemogočena: {{count}}",
          "impact": "Glavni alarm je nespremenjen, vendar ta pravila, ki samo obveščajo, ne bodo obvestila, ko se ujemajoči senzorji ali cone aktivirajo."
        },
        "historyDisabled": {
          "title": "Plošča zgodovine je onemogočena",
          "description": "Podrobna izvorna plošča Zgodovina ni registrirana.",
          "reason": "Nastavitev plošče Zgodovina alarma je izklopljena.",
          "impact": "Pregled lahko še vedno pokaže kratek povzetek nedavne dejavnosti, vendar podrobne časovnice, predvajanje, toplotni zemljevidi in izvozi niso na voljo iz stranske vrstice."
        },
        "noAdmins": {
          "title": "Noben skrbnik ni nastavljen",
          "description": "Noben uporabnik RUBISE trenutno nima vloge skrbnika.",
          "reason": "Seznam uporabnikov ne vsebuje nobenega uporabnika z vlogo skrbnika.",
          "impact": "Postopki upravljanja in obnovitve so lahko nejasni, ker dejanja, zaščitena s skrbnikom, zahtevajo račun skrbnika."
        },
        "invalidSchedules": {
          "title": "Neveljavnih urnikov: {{count}}",
          "title_one": "Neveljaven urnik: {{count}}",
          "title_two": "Neveljavna urnika: {{count}}",
          "title_few": "Neveljavni urniki: {{count}}",
          "description": "Nekaterih urnikov Receptov razporejevalnik ni mogel registrirati.",
          "reason": "Urnikov z neveljavnim časom, dnevom, dejanjem ali varnostno nastavitvijo: {{count}}",
          "reason_one": "Urnik z neveljavnim časom, dnevom, dejanjem ali varnostno nastavitvijo: {{count}}",
          "reason_two": "Urnika z neveljavnim časom, dnevom, dejanjem ali varnostno nastavitvijo: {{count}}",
          "reason_few": "Urniki z neveljavnim časom, dnevom, dejanjem ali varnostno nastavitvijo: {{count}}",
          "impact": "Ti urniki se ne bodo izvajali, dokler se njihova nastavitev ne popravi."
        },
        "noNextRun": {
          "title": "Urnikov brez naslednjega izvajanja: {{count}}",
          "title_one": "Urnik brez naslednjega izvajanja: {{count}}",
          "title_two": "Urnika brez naslednjega izvajanja: {{count}}",
          "title_few": "Urniki brez naslednjega izvajanja: {{count}}",
          "description": "Nekateri omogočeni urniki trenutno nimajo predvidenega naslednjega izvajanja.",
          "reason": "Omogočenih urnikov brez prihodnjega časa izvajanja: {{count}}",
          "reason_one": "Omogočen urnik brez prihodnjega časa izvajanja: {{count}}",
          "reason_two": "Omogočena urnika brez prihodnjega časa izvajanja: {{count}}",
          "reason_few": "Omogočeni urniki brez prihodnjega časa izvajanja: {{count}}",
          "impact": "Urnik je morda namerno zunaj obsega ali pa je treba prilagoditi njegove dneve, čas, dejanja ali omejitve načinov."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge je onemogočen s seznanjenimi senzorji",
          "description": "Seznanjeni RF senzorji obstajajo, vendar je izvajanje vgrajenega RF Bridge izklopljeno.",
          "reason": "RF Bridge ima shranjene seznanjene senzorje, medtem ko je vgrajeni sprejem RF onemogočen.",
          "impact": "Shranjene definicije RF senzorjev ostajajo, vendar se dejavnost RF v živo prek vgrajenega mostu ne bo obdelovala."
        },
        "rfWarnings": {
          "title": "Opozoril RF Bridge: {{count}}",
          "title_one": "Opozorilo RF Bridge: {{count}}",
          "title_two": "Opozorili RF Bridge: {{count}}",
          "title_few": "Opozorila RF Bridge: {{count}}",
          "description": "Diagnostika RF Bridge je našla skupine opozoril, ki jih je morda treba pregledati.",
          "reason": "Trenutno poročanih skupin opozoril RF Bridge: {{count}}",
          "reason_one": "Trenutno poročana skupina opozoril RF Bridge: {{count}}",
          "reason_two": "Trenutno poročani skupini opozoril RF Bridge: {{count}}",
          "reason_few": "Trenutno poročane skupine opozoril RF Bridge: {{count}}",
          "impact": "Pri nekaterih RF senzorjih so lahko težave s preslikavo, prepoznavanjem, zatiranjem ali možnostjo sprožitve."
        },
        "esphomeWarnings": {
          "title": "Opozoril ESPHome: {{count}}",
          "title_one": "Opozorilo ESPHome: {{count}}",
          "title_two": "Opozorili ESPHome: {{count}}",
          "title_few": "Opozorila ESPHome: {{count}}",
          "description": "Upravitelj ESPHome ima ustvarjena opozorila ali opozorila na ravni naprave.",
          "reason": "Trenutno poročanih opozoril ESPHome: {{count}}",
          "reason_one": "Trenutno poročano opozorilo ESPHome: {{count}}",
          "reason_two": "Trenutno poročani opozorili ESPHome: {{count}}",
          "reason_few": "Trenutno poročana opozorila ESPHome: {{count}}",
          "impact": "Ustvarjene plošče ali upravljani moduli morda še delujejo, vendar je treba njihovo nastavitev pregledati, preden se nanje zanesete."
        },
        "labels": {
          "reason": "Razlog:",
          "impact": "Zakaj je pomembno:"
        },
        "dismiss": "Opusti",
        "dismissAria": "Opusti: {{title}}",
        "showDismissed": "Pokaži opuščeno: {{count}}",
        "showDismissed_one": "Pokaži opuščeno: {{count}}",
        "showDismissed_two": "Pokaži opuščeno: {{count}}",
        "showDismissed_few": "Pokaži opuščeno: {{count}}",
        "dismissedDescription": "Trenutna obvestila so opuščena. Vrnila se bodo, če se spremeni povezano stanje zdravja.",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}“ nikogar ne obvesti",
          "description": "To obvestilo je vklopljeno, vendar nobena od njegovih skupin nima omogočenega telefona ali cilja.",
          "reason": "Vsaka skupina v tem pravilu je prazna ali pa so njene naprave onemogočene oziroma niso dodeljene skrbniku.",
          "impact": "Ko se to zgodi, RUBISE to zabeleži, vendar nihče ne prejme obvestila. Skupini dodajte napravo ali izberite drugo skupino."
        }
      },
      "registry": {
        "description": "Trenutno operativno zdravje iz skupnih preverjanj zaledja. Zdravi neobvezni sistemi ostanejo strnjeni.",
        "openConfiguration": "Preglej nastavitev",
        "healthySystems": "Zdravi sistemi: {{count}}",
        "healthySystems_one": "Zdravi sistemi: {{count}}",
        "healthySystems_two": "Zdravi sistemi: {{count}}",
        "healthySystems_few": "Zdravi sistemi: {{count}}",
        "loading": "Zdravje sistema se nalaga.",
        "states": {
          "healthy": "V redu",
          "informational": "Informacija",
          "degraded": "Zahteva pozornost",
          "critical": "Kritično",
          "unknown": "Neznano",
          "disabled": "Onemogočeno",
          "not_configured": "Ni nastavljeno"
        },
        "categories": {
          "core_protection": "Osnovna zaščita",
          "communications": "Komunikacije",
          "automation": "Avtomatizacija",
          "integrity": "Celovitost in vzdrževanje"
        },
        "providers": {
          "alarm_runtime": "Izvajanje alarma",
          "protection_coverage": "Pokritost zaščite",
          "sensors": "Senzorji",
          "credentials_access": "Poverilnice in dostop",
          "notifications": "Dostava obvestil",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recepti in urniki",
          "sensor_alerts": "Opozorila senzorjev",
          "storage": "Zdravje shrambe",
          "backup_recovery": "Varnostna kopija in obnovitev",
          "sos_duress": "SOS / Prisila",
          "capability_registry": "Dejanja alarma",
          "guided_test": "Vodeni preizkus alarma",
          "phone_departure": "Odhod telefona",
          "history_retention": "Hramba zgodovine",
          "configuration_sync": "Sinhronizacija nastavitve",
          "cameras": "Kamere"
        },
        "summary": {
          "sos": "Aktiven dogodek SOS: {{active}}",
          "phoneDeparture": "Pravil Pametnega vklopa: {{rules}}; profilov lokacije: {{profiles}}",
          "capabilities": "Registriranih ciljev: {{targets}}; nedostopnih: {{unavailable}}",
          "sync": "Revizija nastavitve {{revision}} je sinhronizirana",
          "history": "Hramba zgodovine: {{days}} dni",
          "guidedTest": "Stanje vodenega preizkusa: {{status}}",
          "alarmRuntime": "Trenutno stanje: {{state}}",
          "protection": "Omogočeni načini ({{modes}}) ščitijo senzorje ({{sensors}})",
          "sensors": "Omogočeno: {{enabled}}; nedostopno: {{unavailable}}",
          "notifications": "Dosegljivih omogočenih ciljev: {{available}} od {{eligible}}",
          "mqtt": "Aktivnih naročnin: {{subscriptions}}",
          "rfBridge": "Seznanjenih senzorjev: {{paired}}; izvajanje aktivno: {{runtime}}",
          "esphome": "Omogočenih naprav: {{enabled}}; nedostopnih: {{unavailable}}; čaka na stanje v živo: {{unknown}}",
          "recipes": "Aktivnih avtomatizacij: {{active}}; neveljavnih: {{invalid}}",
          "sensorAlerts": "Pravil: {{rules}}; začasno ustavljenih: {{suspended}}",
          "storage": "Zapisi v kanonično shrambo so nadzorovani",
          "backup": "Razpoložljivih posnetkov za obnovitev: {{snapshots}}",
          "checkFailed": "Tega preverjanja zdravja ni bilo mogoče dokončati",
          "unknown": "Zdravje je trenutno neznano",
          "access": "Uporabnikov: {{users}}; skrbnikov: {{admins}}",
          "cameras": "Uporabljenih zaznav kamer: {{enabled}}; nedostopnih: {{unavailable}}",
          "sosClear": "Ni aktivnega dogodka SOS · cilji dostave: {{targets}}",
          "sosActive": "Dogodek SOS je aktiven · cilji dostave: {{targets}}",
          "rfBridgeRunning": "Sprejemnik deluje · seznanjenih senzorjev: {{paired}}",
          "rfBridgeStopped": "Sprejemnik je ustavljen · seznanjenih senzorjev: {{paired}}"
        },
        "metrics": {
          "needs_review": "Potreben je pregled",
          "active_incident": "Aktiven dogodek",
          "delivery_targets": "Cilji dostave",
          "profiles": "Profili",
          "targets": "Cilji",
          "revision": "Revizija",
          "retention_days": "Dnevi hrambe",
          "active_session": "Aktivna seja",
          "state": "Stanje",
          "transition": "Prehod",
          "enabled_modes": "Omogočeni načini",
          "protected_sensors": "Zaščiteni senzorji",
          "zones": "Cone",
          "enabled": "Omogočeno",
          "unavailable": "Ni na voljo",
          "active": "Aktivno",
          "users": "Uporabniki",
          "admins": "Skrbniki",
          "reachable": "Dosegljivo",
          "needs_attention": "Zahtevajo pozornost",
          "unknown": "Neznano",
          "subscriptions": "Naročnine",
          "available": "Na voljo",
          "paired": "Seznanjeno",
          "runtime": "Izvajanje",
          "warnings": "Opozorila",
          "invalid": "Neveljavno",
          "rules": "Pravila",
          "suspended": "Začasno ustavljeno",
          "write_failures": "Neuspeli zapisi",
          "blocked": "Zapisi blokirani",
          "recovery_snapshots": "Posnetki za obnovitev",
          "history_pending": "Zgodovina čaka na shranitev",
          "oldest_unsaved_seconds": "Najstarejša neshranjena sprememba",
          "unmerged_bytes": "Zgodovina še ni združena",
          "merge_failures": "Neuspela združevanja",
          "cleanup_backlog": "Zaostanek čiščenja",
          "rf_pending": "RF učenje čaka na shranitev",
          "rf_unmerged_bytes": "RF učenje še ni združeno",
          "rf_commit_ms": "Čas zadnjega shranjevanja RF",
          "rf_cleanup_backlog": "Zaostanek čiščenja RF",
          "pending_mutation_estimated_bytes": "Velikost neshranjenih sprememb",
          "pending_mutation_count": "Neshranjene spremembe",
          "capacity_warning": "Malo prostora na disku",
          "capacity_available": "Preverjanje diska deluje",
          "recovery_archive_bytes": "Velikost arhiva za obnovitev"
        },
        "issues": {
          "guidedTest": {
            "title": "Zadnji vodeni preizkus zahteva pregled",
            "description": "Elementov preizkusa, ki niso uspeli ali zahtevajo pregled skrbnika: {{count}}.",
            "description_one": "Element preizkusa, ki ni uspel ali zahteva pregled skrbnika: {{count}}.",
            "description_two": "Elementa preizkusa, ki nista uspela ali zahtevata pregled skrbnika: {{count}}.",
            "description_few": "Elementi preizkusa, ki niso uspeli ali zahtevajo pregled skrbnika: {{count}}.",
            "impact": "Zaščite ne smete šteti za popolnoma preverjeno, dokler ti elementi preizkusa niso rešeni."
          },
          "alarmUnavailable": {
            "title": "Izvajanje alarma ni na voljo",
            "description": "Primarna entiteta alarma trenutno ni naložena.",
            "impact": "Na stanje alarma in varnostna dejanja se ni mogoče zanesti, dokler se izvajanje ne obnovi."
          },
          "transition": {
            "title": "Prehod alarma zahteva pregled",
            "description": "Diagnostika prehodov poroča o neskladnem ali neuspelem stanju nadzornika.",
            "impact": "Zakasnitev vstopa ali izhoda se morda ne bo zaključila po pričakovanjih."
          },
          "noModes": {
            "title": "Noben način alarma ni omogočen",
            "description": "Zaščite ni mogoče vklopiti, ker so vsi načini alarma onemogočeni.",
            "impact": "Dom nima uporabnega načina aktivne zaščite."
          },
          "sensorsUnavailable": {
            "title": "Nedostopnih omogočenih senzorjev: {{count}}",
            "title_one": "Nedostopen omogočen senzor: {{count}}",
            "title_two": "Nedostopna omogočena senzorja: {{count}}",
            "title_few": "Nedostopni omogočeni senzorji: {{count}}",
            "description": "Nastavljeni zaščitni senzorji v Home Assistant manjkajo ali niso na voljo.",
            "impact": "Prizadeta območja morda ne bodo poročala o dejavnosti vloma."
          },
          "notificationTarget": {
            "title": "Cilj obvestil zahteva pozornost",
            "description": "Omogočen cilj trenutno ni na voljo ({{reason}}).",
            "impact": "Sporočila o alarmu ali SOS, usmerjena na ta cilj, morda ne bodo prispela."
          },
          "mqtt": {
            "title": "MQTT je omogočen, vendar ni na voljo",
            "description": "Most MQTT trenutno ne more uporabljati integracije MQTT v Home Assistant.",
            "impact": "Nastavljeni vhodi in izhodi MQTT se morda ne bodo več posodabljali."
          },
          "rfRuntime": {
            "title": "Izvajanje RF Bridge ni aktivno",
            "description": "Vgrajeni RF Bridge je omogočen, vendar ni aktivnega izvajanja.",
            "impact": "Dejavnost seznanjenih RF senzorjev morda ne bo dosegla alarma."
          },
          "esphome": {
            "title": "{{name}} ni na voljo",
            "description": "RUBISE ne more potrditi, da ta naprava deluje. Delujoča naprava se oglasi vsaj enkrat na minuto, zadnje čase pa ni prispelo nič. Home Assistant jo lahko še vedno kaže kot dosegljivo.",
            "impact": "Ta plošča ali modul morda ne bo prejemal ali pošiljal posodobitev alarma."
          },
          "sensorAlerts": {
            "title": "Pravila opozoril senzorjev zahtevajo ročni popravek",
            "description": "Pravil, ki so izgubila odvisnosti obvestil, ki jih ni mogoče samodejno obnoviti: {{count}}.",
            "description_one": "Pravilo, ki je izgubilo odvisnosti obvestil, ki jih ni mogoče samodejno obnoviti: {{count}}.",
            "description_two": "Pravili, ki sta izgubili odvisnosti obvestil, ki jih ni mogoče samodejno obnoviti: {{count}}.",
            "description_few": "Pravila, ki so izgubila odvisnosti obvestil, ki jih ni mogoče samodejno obnoviti: {{count}}.",
            "impact": "Ta pravila ne bodo dostavljala opozoril, dokler se njihovi cilji ne pregledajo."
          },
          "sensorAlertsSuspended": {
            "title": "Pravila opozoril senzorjev so začasno ustavljena",
            "description": "Pravil, ki čakajo na odstranjene naprave za obvestila: {{count}}.",
            "description_one": "Pravilo, ki čaka na odstranjene naprave za obvestila: {{count}}.",
            "description_two": "Pravili, ki čakata na odstranjene naprave za obvestila: {{count}}.",
            "description_few": "Pravila, ki čakajo na odstranjene naprave za obvestila: {{count}}.",
            "impact": "Ta pravila ostajajo varna, vendar ne morejo dostavljati, dokler se ne vrne ustrezna pot."
          },
          "storage": {
            "title": "Zapisovanje v kanonično shrambo ne uspeva",
            "description": "RUBISE je zaznal zaporednih napak pri zapisu v shrambo: {{count}}.",
            "description_one": "RUBISE je zaznal zaporedno napako pri zapisu v shrambo: {{count}}.",
            "description_two": "RUBISE je zaznal zaporedni napaki pri zapisu v shrambo: {{count}}.",
            "description_few": "RUBISE je zaznal zaporedne napake pri zapisu v shrambo: {{count}}.",
            "impact": "Spremembe nastavitve morda ne bodo preživele ponovnega zagona; takoj preglejte zdravje shrambe."
          },
          "backup": {
            "title": "Obnovitev iz varnostne kopije ni uspela",
            "description": "Zadnji dnevnik obnovitve poroča o neuspeli obnovitvi ali povrnitvi.",
            "impact": "Pred novo obnovitvijo je treba pregledati celovitost nastavitve."
          },
          "checkFailed": {
            "title": "Preverjanje zdravja sistema ni uspelo",
            "description": "En podsistem ni mogel izračunati svojega trenutnega zdravja.",
            "impact": "Drugi rezultati zdravja ostajajo veljavni, vendar je stanje tega podsistema neznano."
          },
          "history": {
            "title": "Hramba zgodovine je neveljavna",
            "description": "Zgodovina alarma je omogočena, vendar je obdobje hrambe neveljavno.",
            "impact": "Čiščenje ali hramba zgodovine ne moreta delovati predvidljivo, dokler se nastavitev ne popravi."
          },
          "sos": {
            "title": "SOS nima poti obvestil",
            "impact": "Nujnih sporočil ni mogoče dostaviti, dokler se pot obvestil ne obnovi.",
            "description": "Dogodek SOS ali prisile je aktiven, vendar noben omogočen cilj obvestil ni primeren."
          },
          "capabilities": {
            "title": "Cilji dejanj alarma zahtevajo pregled",
            "description": "Omogočenih ciljev dejanj, ki so izrecno nedostopni: {{count}}",
            "description_one": "Omogočen cilj dejanj, ki je izrecno nedostopen: {{count}}",
            "description_two": "Omogočena cilja dejanj, ki sta izrecno nedostopna: {{count}}",
            "description_few": "Omogočeni cilji dejanj, ki so izrecno nedostopni: {{count}}",
            "impact": "Recepti ali kontrolniki, ki uporabljajo te cilje, se morda ne bodo dokončali."
          },
          "phoneDeparture": {
            "title": "Profili Odhoda telefona zahtevajo pregled",
            "description": "Profilov Pametnega vklopa ali lokacije z neveljavnimi odvisnostmi: {{count}}",
            "description_one": "Profil Pametnega vklopa ali lokacije z neveljavnimi odvisnostmi: {{count}}",
            "description_two": "Profila Pametnega vklopa ali lokacije z neveljavnimi odvisnostmi: {{count}}",
            "description_few": "Profili Pametnega vklopa ali lokacije z neveljavnimi odvisnostmi: {{count}}",
            "impact": "Vklop ob odhodu se morda ne bo izvedla, dokler se ti profili ne popravijo."
          },
          "cameraDetection": {
            "title": "Nedostopnih vhodov zaznave kamer: {{count}}",
            "title_one": "Nedostopen vhod zaznave kamer: {{count}}",
            "title_two": "Nedostopna vhoda zaznave kamer: {{count}}",
            "title_few": "Nedostopni vhodi zaznave kamer: {{count}}",
            "impact": "Prizadeti kanali alarma ali opozoril kamere ne morejo poročati o novih zaznavah.",
            "description": "Nastavljena entiteta zaznave kamere v Home Assistant manjka ali ni na voljo."
          },
          "noProtectingSensors": {
            "title": "Noben senzor ne varuje vašega doma",
            "description": "Senzorje imate, vendar jih ne uporablja noben omogočen način vklopa.",
            "impact": "Vklop ne bo zaznal ničesar, dokler kateri od načinov ne nadzira cone s senzorji."
          },
          "sensorAlertsNoPhone": {
            "description": "Pravila opozoril brez prejemnika: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} potrebuje novo strojno programsko opremo",
            "description": "Strojna programska oprema te naprave je prestara za to različico RUBISE, zato nič, kar pošlje, ne prispe. Na plošči RUBISE odprite Upravitelj ESPHome, znova ustvarite datoteko naprave in jo naložite.",
            "impact": "Do takrat tipkovnica ali čitalnik ne more vklopiti ali izklopiti alarma, rele pa ne posreduje svojih senzorjev 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Senzorji 433 MHz morda kažejo staro stanje",
            "description": "Za noben rele ni potrjeno, da deluje, zato RUBISE ne sliši vaših senzorjev 433 MHz ({{count}}). Vsak še naprej kaže svoje zadnje stanje.",
            "impact": "Odprta vrata so lahko prikazana kot zaprta, ti senzorji pa ne morejo sprožiti alarma."
          }
        },
        "details": "Podrobnosti: {{count}}",
        "details_one": "Podrobnosti: {{count}}",
        "details_two": "Podrobnosti: {{count}}",
        "details_few": "Podrobnosti: {{count}}",
        "noConfigured": "Ni nastavljenih sistemov"
      },
      "activity": {
        "title": "Nedavna dejavnost",
        "description": "Lahek pogled nedavne dejavnosti senzorjev. Za celoten dnevnik dogodkov odprite Zgodovino.",
        "empty": "Nedavne dejavnosti še ni na voljo.",
        "unknownTime": "Neznan čas",
        "justNow": "pravkar",
        "minutesAgo": "pred {{count}} min",
        "minutesAgo_one": "pred {{count}} min",
        "minutesAgo_two": "pred {{count}} min",
        "minutesAgo_few": "pred {{count}} min",
        "hoursAgo": "pred {{count}} h",
        "hoursAgo_one": "pred {{count}} h",
        "hoursAgo_two": "pred {{count}} h",
        "hoursAgo_few": "pred {{count}} h"
      },
      "quickActions": {
        "title": "Hitra dejanja",
        "description": "Preskočite na pravo območje nastavitve ali upravljanja.",
        "sensors": "Senzorji",
        "sensorAlerts": "Opozorila senzorjev",
        "notifications": "Obvestila",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Upravitelj ESPHome",
        "recipes": "Recepti",
        "alarmCard": "Kartica alarma",
        "history": "Zgodovina",
        "guidedTest": "Zaženi vodeni preizkus alarma"
      }
    },
    "users": {
      "title": "Uporabniki",
      "addUser": "Dodaj uporabnika",
      "editUser": "Uredi uporabnika",
      "name": "Ime",
      "role": "Vloga",
      "pin": "PIN",
      "adminPin": "PIN skrbnika",
      "adminPinAddHelp": "Potreben za odobritev dodajanja uporabnika",
      "accountEnabled": "Račun omogočen",
      "noUsers": "Ni nastavljenih uporabnikov",
      "credentials": "Poverilnice",
      "credentialEnrollment": "Vpis poverilnic",
      "pinLockout": "Zaklep PIN",
      "sosDuressMode": "Način SOS / Prisila",
      "sosSources": "Viri SOS",
      "rfidTags": "Značke RFID",
      "fingerprints": "Prstni odtisi",
      "roles": {
        "admin": "Skrbnik",
        "user": "Uporabnik",
        "guest": "Gost"
      },
      "errors": {
        "adminPinRequiredAdd": "Za dodajanje uporabnikov je potreben PIN skrbnika",
        "nameRequired": "Ime je obvezno",
        "pinRequired": "PIN je obvezen",
        "pinMin4": "PIN mora imeti vsaj 4 števke",
        "addFailed": "Uporabnika ni bilo mogoče dodati",
        "saveFailed": "Uporabnika ni bilo mogoče shraniti",
        "currentAdminPinRequired": "Potreben je trenutni PIN skrbnika",
        "newPinRequired": "Nov PIN je obvezen",
        "pinsDoNotMatch": "PIN-a se ne ujemata",
        "changePinFailed": "PIN-a ni bilo mogoče spremeniti",
        "adminPinRequiredRemove": "Za odstranjevanje uporabnikov je potreben PIN skrbnika",
        "removeFailed": "Uporabnika ni bilo mogoče odstraniti",
        "lockoutMaxFailures": "Največje število neuspehov mora biti med 1 in 50",
        "lockoutInitial": "Začetno trajanje zaklepa mora biti med 1 in 86400 sekund",
        "lockoutMultiplier": "Množitelj mora biti med 1 in 100",
        "confirmDefaultSosPin": "Pred omogočitvijo SOS potrdite privzeti PIN za SOS",
        "adminPinRequired": "PIN skrbnika je obvezen",
        "sosPinMin6": "PIN za SOS mora imeti vsaj 6 števk",
        "pickManagedSensor": "Najprej izberite upravljani senzor",
        "managedSensorNotFound": "Upravljani senzor ni bil najden",
        "selectManagedPanel": "Izberite upravljano alarmno ploščo",
        "credentialStartFailed": "Vpisa ni bilo mogoče začeti",
        "credentialUpdateFailed": "Poverilnice ni bilo mogoče posodobiti",
        "credentialRemoveFailed": "Poverilnice ni bilo mogoče odstraniti",
        "credentialCancelFailed": "Vpisa ni bilo mogoče preklicati",
        "fingerprint_slot_in_use": "To mesto zdaj uporablja drug prstni odtis. Izbrišite tega in znova vpišite prst.",
        "enrollment_active": "Drug vpis še poteka. Najprej ga prekličite ali počakajte, da se konča."
      },
      "lockout": {
        "enable": "Omogoči zaklep",
        "enableHelp": "Po ponavljajočih se neuspešnih vnosih PIN zakleni dostop",
        "logFailedAttempts": "Beleži neuspele poskuse",
        "logFailedAttemptsHelp": "Vsak neuspešen vnos PIN zabeleži v zgodovino dejavnosti",
        "maxFailures": "Največ neuspehov pred zaklepom",
        "maxFailuresHelp": "Zaporedni napačni PIN, ki sprožijo prvi zaklep",
        "initialDuration": "Začetno trajanje zaklepa",
        "initialDurationHelp": "Kako dolgo traja prvi zaklep",
        "escalationMultiplier": "Množitelj stopnjevanja",
        "escalationMultiplierHelp": "Vsak naslednji zaklep traja toliko krat dlje",
        "units": {
          "failures": "neuspehov",
          "seconds": "sekund",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Viri SOS naj bodo namenski vhodi samo za nujne primere. Ko se tukaj uporabi upravljani senzor, se premakne v skrito cono SOS in izključi iz vseh običajnih načinov alarma.",
        "activeIncident": "Aktiven dogodek: {{type}} ob {{time}}",
        "noActiveIncident": "Ni aktivnega dogodka SOS",
        "enable": "Omogoči način SOS / Prisila",
        "enableHelp": "Dovoli PIN za prisilo in nastavljenim virom ustvarjanje dogodkov SOS",
        "confirmDefaultPin": "Potrdi privzeti PIN za SOS",
        "confirmDefaultPinHelp": "Zahtevano pred omogočitvijo, dokler nujni PIN še uporablja privzeto vrednost.",
        "enablePin": "Omogoči PIN za SOS",
        "enablePinHelp": "Prepoznaj namenski PIN za SOS pri dejanjih vklopa in izklopa",
        "allowDuringLockout": "Dovoli med zaklepom",
        "allowDuringLockoutHelp": "Omogoči, da PIN za SOS in PIN za prisilo delujeta med zaklepom PIN. Po 3 napačnih PIN so vsi PIN blokirani do konca zaklepa.",
        "pinBehavior": "Vedenje PIN",
        "pinBehaviorHelp": "Tihi izklop je namenjen razmeram prisilnega izklopa",
        "sourceBehavior": "Vedenje vira",
        "sourceBehaviorHelp": "Samostojni SOS stanja alarma ne spremeni",
        "silentDisarm": "Tihi izklop",
        "standaloneSos": "Samostojni SOS",
        "logIncidents": "Beleži dogodke SOS",
        "logIncidentsHelp": "Vnose shrani v revizijski dnevnik SOS, ki je namenjen samo skrbnikom",
        "requireAdminClear": "Za zaključitev zahtevaj PIN skrbnika",
        "requireAdminClearHelp": "Ko je omogočeno, zaključitev dogodka zahteva PIN skrbnika",
        "notifyGroupsHelp": "Cilji za pravilo obvestil sos_triggered",
        "notifyDevices": "Obvesti naprave",
        "notifyDevicesHelp": "Neposredni cilji naprav za pravilo obvestil sos_triggered",
        "noEnabledDevices": "Ni omogočenih naprav",
        "noSources": "Ni nastavljenih virov SOS",
        "sourceMetaManaged": "Upravljani senzor {{id}} – {{summary}}",
        "sourceMetaLegacy": "podedovani vir",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "Spremeni PIN za SOS",
        "addSource": "Dodaj vir",
        "changePinTitle": "Spremeni PIN za SOS",
        "newPin": "Nov PIN za SOS",
        "confirmPin": "Potrdi PIN za SOS",
        "pinMinHelp": "Najmanj 6 števk",
        "clearIncidentTitle": "Zaključi dogodek SOS",
        "clearWarning": "Zaključitev SOS potrdi aktiven dogodek.",
        "clearAdminDisabled": "Zahteva po PIN skrbnika je za operacije zaključitve onemogočena.",
        "clearPolicyTitle": "Pravilnik zaključitve",
        "clearPolicyWarning": "Za spremembo te nastavitve je potreben PIN skrbnika.",
        "addSourceTitle": "Dodaj vir SOS",
        "editSourceTitle": "Uredi vir SOS",
        "sourceDialogWarning": "Viri SOS morajo biti najprej dodani kot upravljani senzorji na zavihkih Senzorji ali Naprave. Tukaj izberite namenski senzor samo za nujne primere; odstranjen bo iz običajnih con in postavljen v skrito cono SOS.",
        "sourceDialogHelp": "Izbrani senzor lahko sproži SOS iz dogodkov RF Bridge, povezav entitet HA, zunanjih virov dogodkov ali ročnih/po meri vnosov senzorjev, če se ti vhodi razrešijo na ta upravljani senzor.",
        "pickManagedSensor": "Izberite vir upravljanega senzorja ...",
        "noManagedSensors": "Noben upravljani senzor ni na voljo. Najprej dodajte nujni vhod v Senzorjih ali Napravah in se nato vrnite sem.",
        "supportedThrough": "Podprto prek: {{summary}}",
        "movedToTab": "Vedenje SOS in Prisile je zdaj nastavljeno na zavihku SOS / Prisila. Poverilnice uporabnikov ostanejo tukaj; nujno vedenje, viri in orodja za dogodke so v namenskem postopku.",
        "openSosTab": "Odpri SOS / Prisila"
      },
      "dialogs": {
        "changePinTitle": "Spremeni PIN – {{name}}",
        "currentAdminPin": "Trenutni PIN skrbnika",
        "newPin": "Nov PIN",
        "confirmNewPin": "Potrdi nov PIN",
        "removeUserTitle": "Odstrani uporabnika – {{name}}",
        "removeUserWarning": "S tem uporabnika {{name}} trajno odstranite iz sistema. Njegovo ime se ne bo več prikazovalo v prihodnjih vnosih dnevnika dejavnosti. Če želite ohraniti zgodovino in hkrati preprečiti dostop, raje uporabite Uredi → onemogočite račun.",
        "removalAuthHelp": "Potrebno za odobritev odstranitve",
        "removeUser": "Odstrani uporabnika"
      },
      "credentialsPanel": {
        "help": "Strojne poverilnice sledijo obstoječim dovoljenjem vloge tega uporabnika.",
        "addTag": "Dodaj značko",
        "addRfid": "Dodaj RFID",
        "addFingerprint": "Dodaj prstni odtis",
        "rfidTags": "Značke RFID",
        "fingerprints": "Prstni odtisi",
        "tagIdentities": "Identitete značk",
        "noRfid": "Nobena poverilnica RFID ni dodeljena.",
        "noFingerprints": "Nobena poverilnica prstnega odtisa ni dodeljena.",
        "noTagIdentities": "Nobena enotna identiteta značke ni dodeljena.",
        "rfidTag": "Značka RFID",
        "fingerprint": "Prstni odtis",
        "tagIdentity": "Identiteta značke",
        "noTagAliases": "Brez vzdevkov",
        "linkAlias": "Poveži vzdevek",
        "revokeAlias": "Prekliči vzdevek",
        "deleteAlias": "Izbriši vzdevek",
        "revoked": "Preklicano",
        "unverified": "Nepreverjeno",
        "finger": "Prst {{id}}",
        "maskedUidUnavailable": "Maskiran UID ni na voljo",
        "panel": "Plošča {{id}}",
        "confidence": "Zaupanje {{value}}",
        "created": "Ustvarjeno {{value}}",
        "lastUsed": "Nazadnje uporabljeno {{value}}",
        "noActiveEnrollment": "Ni aktivnega vpisa poverilnice.",
        "fingerprintEnrollmentActive": "Vpis prstnega odtisa je aktiven",
        "rfidEnrollmentActive": "Vpis RFID je aktiven",
        "tagEnrollmentActive": "Vpis značke je aktiven",
        "enrollmentUser": "Uporabnik: {{user}}",
        "enrollmentPanel": "Plošča: {{panel}}",
        "enrollmentReader": "Bralnik: {{reader}}",
        "enrollmentStarted": "Začeto: {{time}}",
        "enrollmentExpires": "Poteče: {{time}}",
        "fingerSlot": "Mesto prsta: {{id}}",
        "tagScanProgress": "Zajetih skenov značke: {{count}} od 2. Isto značko skenirajte še drugič za preverjanje.",
        "tagScanProgress_one": "Zajet sken značke: {{count}} od 2. Isto značko skenirajte še drugič za preverjanje.",
        "tagScanProgress_two": "Zajeta skena značke: {{count}} od 2. Isto značko skenirajte še drugič za preverjanje.",
        "tagScanProgress_few": "Zajeti skeni značke: {{count}} od 2. Isto značko skenirajte še drugič za preverjanje.",
        "capturedAlias": "Zajet vzdevek: {{value}}",
        "cancelEnrollment": "Prekliči vpis",
        "addCredentialTitle": "Dodaj {{type}} – {{user}}",
        "addTagTitle": "Dodaj značko – {{user}}",
        "linkAliasTitle": "Poveži vzdevek – {{name}}",
        "enrollHelp": "Začne 3-minutno okno vpisa na izbrani upravljani alarmni plošči. Naslednji {{event}} se veže na tega uporabnika.",
        "tagEnrollHelp": "Začne vodeno okno vpisa značke. Skeni med vpisom se zajamejo samo za nastavitev in ne bodo vklopili ali izklopili alarma. Isto značko skenirajte dvakrat in nato potrdite.",
        "linkAliasHelp": "S tem se nov vzdevek, specifičen za bralnik, poveže z izbrano identiteto značke. Obstoječa identiteta in dovoljenja ostanejo enaka.",
        "fingerprintCompletion": "dokončanje vpisa prstnega odtisa",
        "rfidScan": "Sken značke RFID",
        "selectPanel": "Izberite upravljano alarmno ploščo ...",
        "defaultHaTagReader": "Privzeti bralnik značk Home Assistant",
        "labelOptional": "Oznaka (neobvezno)",
        "fingerprintLabelHelp": "Prijazno ime za ta shranjeni prstni odtis",
        "rfidLabelHelp": "Prijazno ime za to shranjeno značko",
        "tagIdentityLabelHelp": "Prijazno ime za to enotno identiteto značke",
        "startEnrollment": "Začni vpis",
        "startTagEnrollment": "Začni vpis značke",
        "starting": "Začenjanje ...",
        "confirmTagTitle": "Potrdi vpis značke",
        "confirmTagHelp": "Potrdite preverjeni vzdevek značke {{value}}. Neobdelani ID-ji značk se na tej plošči nikoli ne prikažejo ali shranijo.",
        "confirmTag": "Potrdi značko",
        "confirming": "Potrjevanje ...",
        "confirmTagFailed": "Vpisa značke ni bilo mogoče potrditi.",
        "tagProtection": "Zaščita značke",
        "compositeProtected": "Zaščiteno z UID + NDEF",
        "compositeProtectedHelp": "Stroga sestavljena overitev zahteva isti strojni UID in popolno zaporedno vsebino NDEF na bralniku PN532.",
        "uidOnlyLegacy": "Samo UID · šibkejše",
        "uidOnlyLegacyHelp": "Ta podedovana poverilnica preverja samo strojni UID in jo je mogoče klonirati. Za nadgradnjo jo dvakrat znova skenirajte z bralnikom PN532.",
        "compositeEnrollmentHelp": "Ta bralnik PN532 bo po dveh ujemajočih se skenih shranil strogi prstni odtis UID + popolni NDEF.",
        "uidOnlyEnrollmentWarning": "Ta bralnik ne more preveriti NDEF. Vpis bo samo z UID in nudi šibkejšo zaščito pred kloniranjem.",
        "tagDetails": "Varni podatki o znački",
        "haUuidPresent": "UUID značke Home Assistant je prisoten",
        "haUuidAbsent": "Ni UUID značke Home Assistant",
        "uidStage": "Strojni UID",
        "ndefStage": "Vsebina NDEF",
        "haUuidStage": "UUID Home Assistant",
        "notRequired": "Ni zahtevano",
        "revokeAliasTitle": "Prekliči vzdevek značke",
        "revokeAliasHelp": "Preklic {{value}} onemogoči ta vzdevek, vendar ohrani revizijsko sled in zapis identitete značke.",
        "deleteAliasTitle": "Izbriši vzdevek značke",
        "deleteAliasHelp": "Brisanje {{value}} odstrani ta vzdevek iz identitete. Uporabite preklic, če želite viden onemogočen zapis.",
        "removeRfidTitle": "Odstrani značko RFID",
        "removeFingerprintTitle": "Odstrani prstni odtis",
        "removeHelp": "S tem se odstrani {{name}}. Odstranitev prstnega odtisa pred odstranitvijo preslikave v zaledju izbriše tudi mesto na fizičnem bralniku.",
        "removing": "Odstranjevanje ...",
        "cancelTitle": "Prekliči vpis poverilnice",
        "cancelHelp": "Preklic iz iste seje običajno ne zahteva PIN skrbnika. Če ga zaledje zahteva, ga vnesite tukaj in poskusite znova.",
        "adminPinOptional": "PIN skrbnika (neobvezno)",
        "cancelling": "Preklicevanje ...",
        "enrollmentErrors": {
          "wrong_reader": "Skenirajte z izbranim bralnikom.",
          "wrong_source": "Skenirajte z izbrano vrsto vira.",
          "reader_enrollment_disabled": "Vpis je za ta bralnik onemogočen.",
          "credential_value_missing": "Sken ni vseboval uporabne vrednosti značke.",
          "enrollment_mismatch": "Drugi sken se ni ujemal s prvim. Isto značko skenirajte znova.",
          "ndef_unavailable": "Bralnik ni mogel prebrati sporočila NDEF, ki ga zahteva ta poverilnica.",
          "ndef_malformed": "Značka je vrnila napačno oblikovano vsebino NDEF.",
          "ndef_too_large": "Sporočilo NDEF presega varnostno omejitev 2 KiB.",
          "reader_cannot_verify_composite": "Izbrani bralnik ne more preveriti sestavljene poverilnice značke. Uporabite bralnik PN532 s trenutno strojno programsko opremo RUBISE.",
          "ha_tag_uuid_invalid": "Sporočilo NDEF vsebuje neveljaven UUID značke Home Assistant.",
          "device_failed": "Modul prstnih odtisov ni mogel dokončati vpisa.",
          "fingerprint_slot_owned": "Ta prstni odtis je že registriran za uporabnika RUBISE. Nič se ni spremenilo.",
          "storage_write_failed": "Modul ni mogel shraniti predloge prstnega odtisa. Preverite modul in poskusite znova.",
          "features_not_found": "Senzor ni mogel izluščiti dovolj podrobnosti prstnega odtisa. Premaknite prst in poskusite znova.",
          "sensor_error": "Senzor prstnih odtisov je zavrnil operacijo vpisa. Preverite njegovo povezavo in poskusite znova.",
          "image_too_messy": "Slika prstnega odtisa je bila preveč nejasna. Očistite senzor, premaknite prst in poskusite znova.",
          "invalid_slot": "Modul je zavrnil izbrano mesto prstnega odtisa. Osvežite popis shranjenih mest in poskusite znova.",
          "scans_do_not_match": "Dva skena prstnega odtisa se nista ujemala. Nič ni bilo vpisano; poskusite znova z istim prstom in ga med skeni premaknite.",
          "wrong_reader_named": "Sken je prišel z bralnika {{reader}}. Skenirajte na izbranem bralniku ali prekličite in izberite {{reader}}.",
          "wrong_reader_disabled": "Sken je prišel z bralnika {{reader}}, ki je izklopljen. Prekličite, omogočite {{reader}} v razdelku »Povezave z bralniki« in ga izberite pri novem vpisu.",
          "credential_used_by_action_tag": "Ta oznaka že izvaja dejanja, zato ne more biti osebna oznaka."
        },
        "tagVerified": "Značka preverjena – zajeta sta 2 od 2 ujemajočih se skenov.",
        "waitingForConfirmation": "Čakanje na potrditev skrbnika.",
        "confirmationExpiresIn": "Potrditev poteče čez: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN skrbnika ni bil sprejet. Preverjena značka še čaka na potrditev.",
          "config_lock_required": "Potrebna je avtorizacija Zaklepa konfiguracije.",
          "enrollment_not_found": "Ta seja vpisa ne obstaja več. Znova začnite vpis.",
          "enrollment_not_verified": "Pred potrditvijo isto značko skenirajte dvakrat.",
          "enrollment_expired": "Okno za sken značke je poteklo. Znova začnite vpis.",
          "confirmation_expired": "Okno za potrditev je poteklo. Znova začnite vpis.",
          "credential_missing": "Preverjena poverilnica ni več na voljo. Znova začnite vpis.",
          "credential_already_assigned_same_user": "Ta značka je že dodeljena temu uporabniku.",
          "credential_already_assigned_other_user": "Ta značka je že dodeljena drugemu uporabniku RUBISE. Pred ponovnim vpisom jo odstranite ali prenesite.",
          "user_not_found": "Izbrani uporabnik ne obstaja več.",
          "reader_not_found": "Izbrani bralnik značk ne obstaja več.",
          "reader_disabled": "Izbrani bralnik značk je onemogočen.",
          "storage_failed": "Poverilnice ni bilo mogoče shraniti. Preverjena značka ostane na voljo; poskusite znova.",
          "instance_reloaded": "Vpis je bil preklican, ker se je RUBISE Home Alarm znova naložil. Znova začnite vpis."
        },
        "fingerprintSavedAs": "Shranjeno kot {{label}}.",
        "enrollmentExpiresIn": "Vpis poteče čez: {{time}}",
        "fingerprintSuccess": "Prstni odtis je uspešno vpisan.",
        "fingerprintFailed": "Vpis prstnega odtisa je končan: {{reason}}",
        "fingerprintProgress": "Zajem prstnega odtisa {{current}} od {{total}} je sprejet.",
        "fingerprintReposition": "Dvignite prst, ga premaknite in znova skenirajte.",
        "fingerprintReady": "Isti prst položite na senzor {{total}}-krat. Po vsakem sprejetem zajemu prst dvignite in ga premaknite.",
        "fingerprintFinalizing": "Oba skena sta sprejeta. Preverjanje shranjene predloge in potrjevanje njene zaščitene povezave ...",
        "tagReaderChoiceHelp": "Izberite bralnik, na katerem boste skenirali značko. Ko začnete vpis, značko skenirajte dvakrat.",
        "tagScanFirst": "Skenirajte značko na izbranem bralniku.",
        "tagReviewHelp": "Preverite podrobnosti, nato začnite vpis in na tem bralniku dvakrat skenirajte značko.",
        "tagEnrolled": "Značka vpisana",
        "rfidEnrolled": "Poverilnica RFID vpisana",
        "fingerprintEnrolled": "Prstni odtis vpisan",
        "enrollmentFailed": "Vpis ni bil dokončan",
        "enrollmentEnded": "Vpis je končan: {{reason}}",
        "panelScannerGroup": "Optični bralnik alarmne plošče",
        "panelScannerBusy": "{{panel}} (zaseden)",
        "panelScannerHelp": "Plošča pokaže ime osebe in registrira naslednjo kodo QR, črtno kodo ali značko NFC, ki jo prebere. Dovolj je en sken.",
        "copyNote": "Natisnjene kode QR in črtne kode je mogoče kopirati. Uporabite jih tam, kjer je kopiranje sprejemljivo tveganje.",
        "panelScanTitle": "Skeniraj na alarmni plošči",
        "panelScanWaiting": "Čakanje na sken na plošči {{panel}}.",
        "panelScanRegistered": "Registrirano: {{value}}",
        "panelScanSameUser": "Ta oseba to kodo ali značko že ima.",
        "panelScanOtherUser": "Ta koda ali značka že pripada nekomu drugemu. Nič ni bilo spremenjeno.",
        "panelScanExpired": "Pravočasno ni bilo skenirano nič.",
        "panelScanCancelled": "Zahteva za sken je bila preklicana.",
        "panelScanAction": "Skeniraj na alarmni plošči",
        "panelScannerChoose": "Ali skenirajte s tablico alarmne plošče:",
        "panelScanHold": "{{panel}} zdaj zahteva sken za uporabnika {{user}}. Kodo QR, črtno kodo ali značko NFC približajte njegovi kameri ali bralniku NFC.",
        "panelScanHelp": "Registrirajte kodo QR, črtno kodo ali značko NFC s kamero ali bralnikom NFC tablice, ki izvaja aplikacijo RUBISE kot alarmno ploščo. Dovolj je en sken. Skrbniki lahko to storijo tudi v aplikaciji RUBISE, pod Orodja → Oznake.",
        "panelScanNoPanels": "Nobena alarmna plošča še ni povezana. Tablici dodelite vlogo alarmne plošče v aplikaciji RUBISE, da jo lahko tukaj uporabite za skeniranje."
      },
      "temporaryAccess": {
        "title": "Začasni dostop",
        "addGuest": "Dodaj začasnega gosta",
        "enable": "Omogoči začasni dostop",
        "help": "Tega uporabnika in vse njegove poverilnice omejite na časovno okno. Ob izteku je dostop zavrnjen, vendar uporabnik ni onemogočen ali izbrisan.",
        "starts": "Začetek",
        "ends": "Konec",
        "timezone": "Časovni pas",
        "quickDuration": "Hitro trajanje",
        "sharedGuestWarning": "Skupni gostujoči računi zmanjšajo natančnost revizije, ker lahko isti PIN ali značko uporablja več ljudi.",
        "quick2h": "2 uri",
        "quick4h": "4 ure",
        "quick1d": "1 dan",
        "quickWeekend": "Vikend",
        "quick1w": "1 teden",
        "credentialsFollow": "Poverilnice tega uporabnika sledijo istemu oknu začasnega dostopa.",
        "unlimited": "Neomejen dostop",
        "activeUntil": "Aktivno do {{time}}",
        "startsAt": "Začne se {{time}}",
        "expiredAt": "Poteklo {{time}}",
        "status": {
          "unlimited": "Neomejeno",
          "active": "Začasno aktivno",
          "scheduled": "Načrtovano",
          "expired": "Preteklo",
          "disabled": "Onemogočeno"
        },
        "errors": {
          "endRequired": "Izberite čas konca začasnega dostopa",
          "invalidRange": "Čas konca začasnega dostopa mora biti po času začetka"
        },
        "filters": {
          "all": "Vsi",
          "active": "Aktivni",
          "scheduled": "Načrtovani",
          "expired": "Pretečeni",
          "disabled": "Onemogočeni",
          "temporary": "Samo začasni"
        },
        "noFilterMatches": "Nobenemu uporabniku ne ustreza ta filter"
      },
      "modern": {
        "summary": {
          "total": "Uporabniki",
          "active": "Aktivni",
          "expired": "Pretečeni",
          "disabled": "Onemogočeni",
          "scheduled": "Načrtovani",
          "temporary": "Začasni"
        },
        "status": {
          "active": "Aktivni",
          "expired": "Pretečeni",
          "disabled": "Onemogočeni",
          "scheduled": "Načrtovani"
        },
        "noPin": "Brez PIN",
        "setPin": "Nastavi PIN",
        "temporary": "Začasno",
        "editUser": "Uredi uporabnika",
        "configured": "Nastavljeno",
        "managePin": "Upravljaj PIN",
        "expandUser": "Razširi: {{name}}",
        "changePin": "Spremeni PIN",
        "filterLabel": "Filtriraj uporabnike",
        "search": "Išči uporabnike",
        "userEnabled": "Uporabnik omogočen",
        "collapseUser": "Strni: {{name}}",
        "accessWindow": "Okno dostopa",
        "userId": "ID uporabnika: {{id}}",
        "currentAccess": "Trenutni dostop",
        "notConfigured": "Ni nastavljeno",
        "lockoutPolicy": "Pravilnik zaklepa",
        "pinConfigured": "PIN nastavljen",
        "securityStatus": "Varnostno stanje",
        "credentialSummary": "Poverilnic: {{count}}",
        "credentialSummary_one": "Poverilnica: {{count}}",
        "credentialSummary_two": "Poverilnici: {{count}}",
        "credentialSummary_few": "Poverilnice: {{count}}",
        "credentialAccess": "Dostop s poverilnicami",
        "summaryLabel": "Povzetek dostopa uporabnikov",
        "accessPermissions": "Dostop in dovoljenja",
        "noCredentials": "Ni dodeljenih poverilnic",
        "sharedLockoutPolicy": "Uporablja sistemski pravilnik zaklepa PIN",
        "removalImpact": "Poverilnice, ki jih prizadene odstranitev uporabnika",
        "noMatches": "Nobenemu uporabniku ne ustrezajo ti filtri ali iskanje.",
        "roleDescriptions": {
          "guest": "Omejen dostop do alarma glede na nastavljeno vlogo in okno dostopa.",
          "user": "Standardni dostop do nadzora alarma glede na nastavljena dovoljenja vloge.",
          "admin": "Poln dostop do nastavitve in nadzora alarma, odvisno od zahtev PIN in Zaklepa konfiguracije. Profili skrbnika lahko spremenijo vsako nastavitev in odprejo nastavitev iz aplikacije. Za vsakodnevno uporabo dodelite profil Uporabnik."
        },
        "roleChangeWarning": "Sprememba vloge iz {{from}} v {{to}} spremeni, kaj lahko ta uporabnik odobri.",
        "pinInactiveHelp": "Ta PIN ostane shranjen, vendar ne more overiti dejanj, dokler je uporabnik neaktiven.",
        "securitySummary": "Trenutni dostop je {{status}}. Strojne poverilnice ({{count}}) podedujejo vlogo in okno dostopa tega uporabnika.",
        "securitySummary_one": "Trenutni dostop je {{status}}. Strojna poverilnica ({{count}}) podeduje vlogo in okno dostopa tega uporabnika.",
        "securitySummary_two": "Trenutni dostop je {{status}}. Strojni poverilnici ({{count}}) podedujeta vlogo in okno dostopa tega uporabnika.",
        "securitySummary_few": "Trenutni dostop je {{status}}. Strojne poverilnice ({{count}}) podedujejo vlogo in okno dostopa tega uporabnika.",
        "noCredentialsHelp": "Dodajte značko, poverilnico RFID ali prstni odtis, da lahko združljivi zaupanja vredni bralniki prepoznajo tega uporabnika.",
        "disableWarning": "Onemogočenje tega uporabnika takoj prepreči, da bi njegov PIN in poverilnice overjali dejanja alarma.",
        "subtitle": "Upravljajte dovoljenja uporabnikov, PIN, začasni dostop in poverilnice, kot so značke, RFID in prstni odtisi.",
        "pinSecurityHelp": "PIN overja podprta dejanja alarma in zanj veljata zaklep PIN ter stanje dostopa tega uporabnika.",
        "authentication": "Overjanje",
        "adminManagementNote": "Profili skrbnika lahko spremenijo vsako nastavitev in odprejo nastavitev iz aplikacije. Za vsakodnevno uporabo dodelite profil Uporabnik."
      },
      "credentialsManager": {
        "usersTab": "Uporabniki",
        "credentialsTab": "Poverilnice",
        "summary": {
          "total": "Skupaj",
          "enabled": "Aktivne",
          "disabled": "Onemogočene",
          "fingerprint": "Prstni odtisi",
          "tag": "Značke",
          "rfid": "RFID",
          "action_tag": "Oznake z dejanji"
        },
        "filterBySource": "Filtriraj po viru",
        "filters": {
          "fingerprint": "Prstni odtisi",
          "active": "Aktivne",
          "signed_out": "Odjavljene",
          "disabled": "Onemogočene",
          "expired": "Pretečene",
          "needs_attention": "Zahtevajo pozornost",
          "all": "Vse poverilnice",
          "tag": "Značke",
          "rfid": "RFID",
          "action_tag": "Izvaja dejanja"
        },
        "types": {
          "fingerprint": "Prstni odtis",
          "tag": "Značka",
          "rfid": "RFID",
          "action_tag": "Izvaja dejanja"
        },
        "status": {
          "active": "Aktivna",
          "signed_out": "Odjavljena",
          "disabled": "Onemogočena",
          "revoked": "Preklicana",
          "expired": "Pretečena",
          "scheduled": "Načrtovana",
          "needs_attention": "Zahteva pozornost",
          "confirmed": "Potrjeno",
          "pending_cleanup": "Čaka čiščenje",
          "offline": "Bralnik ni na spletu"
        },
        "continue": "Nadaljuj",
        "created": "Ustvarjeno",
        "confirmAction": "Potrdi",
        "owner": "Lastnik",
        "allUsers": "Vsi uporabniki",
        "lastUsed": "Nazadnje uporabljeno",
        "allReaders": "Vsi bralniki",
        "allSources": "Vsi viri",
        "lastReader": "Zadnji bralnik",
        "neverUsed": "Še ni uporabljeno",
        "chooseUser": "Izberite uporabnika",
        "addCredential": "Dodaj poverilnico",
        "filterByUser": "Filtriraj po uporabniku",
        "testCredential": "Preizkusi pripravljenost",
        "credentialType": "Vrsta poverilnice",
        "allowedActions": "Dovoljena dejanja",
        "filterByReader": "Filtriraj po bralniku",
        "effectiveStatus": "Dejansko stanje",
        "actionTitles": {
          "enable": "Omogoči poverilnico",
          "delete": "Izbriši poverilnico",
          "binding_enable": "Omogoči povezavo z bralnikom",
          "binding_disable": "Onemogoči povezavo z bralnikom",
          "disable": "Onemogoči poverilnico",
          "policy": "Uredi pravilnik avtorizacije"
        },
        "title": "Upravljanje poverilnic",
        "manageUser": "Upravljaj poverilnice",
        "summaryLabel": "Povzetek poverilnic",
        "search": "Išči poverilnice",
        "userAccess": "Okno dostopa uporabnika",
        "hardwareAuthority": "Lastništvo strojne opreme",
        "identityDetails": "Identiteta in dostop",
        "attentionOnly": "Samo tiste, ki zahtevajo pozornost",
        "fingerprintBinding": "{{reader}} · predloga {{slot}}",
        "navigationLabel": "Uporabniki in poverilnice",
        "anyReader": "Kateri koli združljivi bralnik",
        "filterByTypeStatus": "Filtriraj po vrsti ali stanju",
        "activity": "Nedavna dejavnost in preizkus",
        "expandCredential": "Razširi podrobnosti poverilnice",
        "collapseCredential": "Strni podrobnosti poverilnice",
        "inheritRole": "Podeduje dovoljenja vloge uporabnika",
        "noActivity": "Ni nedavne dejavnosti poverilnic.",
        "security": "Varnost in strojno pooblastilo",
        "testing": "Preverjanje pripravljenosti poverilnice ...",
        "testFailed": "Preizkus pripravljenosti poverilnice ni uspel.",
        "empty": "Nobena poverilnica ne ustreza tem filtrom.",
        "actionHelp": {
          "binding_enable": "Omogoči to strojno povezavo za {{name}}.",
          "disable": "Onemogoči {{name}}, ne da bi izbrisal njegove vzdevke ali strojne povezave.",
          "delete": "Trajno izbriši {{name}}. Strojne povezave je treba najprej odstraniti.",
          "binding_disable": "Onemogoči to strojno povezavo, ne da bi izbrisal predlogo naprave.",
          "enable": "Omogoči {{name}} in mu dovoli, da sledi trenutnemu pravilniku dostopa lastnika.",
          "policy": "Izberite, kako se {{name}} obnaša po uspešnem skeniranju. Ta preglasitev ima prednost pred sistemsko privzeto vrednostjo, razen če jo preglasi povezava, specifična za bralnik."
        },
        "noAliases": "S to identiteto ni povezan noben vzdevek.",
        "noBindings": "Ni povezanih strojnih povezav z bralniki.",
        "chooseUserError": "Izberite uporabnika, ki je lastnik te poverilnice.",
        "emptyHelp": "Počistite filtre ali dodajte poverilnico brez PIN.",
        "testNeedsAttention": "Ni pripravljeno: {{status}}. Nobeno dejanje alarma ni bilo izvedeno.",
        "userSummary": "Skupaj: {{total}} · značk: {{tag}} · RFID: {{rfid}} · prstnih odtisov: {{fingerprint}}",
        "testReady": "Pripravljeno. Ta preizkus ni vklopil, izklopil ali overil nobenega dejanja.",
        "userSummaryHelp": "PIN ostanejo ločeni. Značke, poverilnice RFID in prstni odtisi se upravljajo osrednje.",
        "subtitle": "Na enem mestu upravljajte identitete brez PIN, vzdevke, povezave z bralniki, dostop, vpis in nedavno dejavnost poverilnic.",
        "hardwareAuthorityHelp": "RUBISE je lastnik logične poverilnice in pravilnika dostopa. Bralnik ali naprava ESPHome pa je še vedno lastnik svoje fizične predloge prstnega odtisa/RFID.",
        "aliases": "Vzdevki",
        "readerBinding": "Povezava z bralnikom",
        "readerBindings": "Povezave z bralniki",
        "aliasBindingSummary": "Vzdevki: {{aliases}} · povezave z bralniki: {{bindings}}",
        "authorization": {
          "behavior": "Vedenje",
          "authenticationPolicy": "Pravilnik overjanja",
          "directAction": "Neposredno dejanje",
          "addBinding": "Dodaj povezavo",
          "scope": "Obseg odobritve",
          "readerTrust": "Zaupanje bralniku",
          "chooseReader": "Izberite bralnik",
          "chooseCredential": "Izberite poverilnico",
          "directActionType": "Vrsta neposrednega dejanja",
          "systemDefaults": "Varne sistemske privzete vrednosti",
          "editPolicy": "Pravilnik avtorizacije",
          "disarmedAction": "Dejanje ob izklopljenem alarmu",
          "controlSurfaces": "Dovoljene kontrolne površine",
          "window": "Okno avtorizacije (sekunde)",
          "readerOverrides": "Preglasitve poverilnic in bralnikov",
          "noOverrides": "Ni preglasitev bralnikov za posamezne poverilnice.",
          "systemDefaultsHelp": "Uporabljeno le, kadar vedenja ne izbere niti poverilnica niti povezava z bralnikom."
        },
        "help": {
          "precedenceTitle": "Prednost pravilnikov",
          "privacyTitle": "Zasebnost in varnost",
          "trustTitle": "Zaupanje bralniku je zgornja meja",
          "title": "Vodnik za avtorizacijo poverilnic",
          "directActionTitle": "Neposredna dejanja in dejanja glede na stanje",
          "ownershipTitle": "Identiteta in lastništvo strojne opreme",
          "nextActionTitle": "Enkratna odobritev naslednjega dejanja",
          "intro": "Upravljanje poverilnic je edino mesto, kjer RUBISE dodeljuje poverilnice brez PIN in odloča, kaj sme storiti uspešna predložitev.",
          "trustBody": "Zaupanje omejuje največjo pooblastilo, ki ga bralnik lahko izvaja. Samo po sebi nikoli ne izbere Samo identifikacija, Odobri naslednje dejanje ali Neposredno dejanje.",
          "precedenceBody": "Najprej zmaga omogočena preglasitev poverilnice in bralnika, nato privzeta vrednost poverilnice, nato sistemska privzeta vrednost. Podedovana polja se nadaljujejo na naslednjo raven.",
          "ownershipBody": "RUBISE je lastnik logične identitete, vzdevkov, dostopa in avtorizacije. Strani MQTT, ESPHome in Home Assistant so lastnice le transporta bralnika ali fizične nastavitve strojne opreme.",
          "directActionBody": "Neposredno dejanje takoj uporabi običajni postopek alarma. Način glede na stanje vklopi le, ko je alarm izklopljen, in zahteva izklop, ko čaka, je sprožen ali vklopljen. Pri neznanem stanju alarma se ne izvede nobeno dejanje.",
          "nextActionBody": "Odobri naslednje dejanje ustvari eno odobritev v pomnilniku za nastavljene kontrolne površine in časovno okno. Prvi ujemajoči se dovoljeni poskus jo porabi. Ob ponovnem nalaganju se počisti in se nikoli ne shrani v varnostne kopije.",
          "privacyBody": "Javni podatki vsebujejo samo maskirane vzdevke in varno dejavnost. PIN, neobdelani UID, predloge prstnih odtisov, skrivnosti in odobritve med izvajanjem tukaj niso nikoli razkriti. Vsa dejanja še vedno uveljavljajo dostop uporabnika, dovoljenja, stanje alarma in preverjanja senzorjev."
        },
        "enrollmentHelp": "Začnite vodeni vpis, predložite poverilnico izbranemu bralniku in sledite odštevanju v živo ter korakom potrditve.",
        "userGroupSummary": "Poverilnic: {{count}} · aktivnih: {{active}}",
        "userGroupSummary_one": "Poverilnica: {{count}} · aktivnih: {{active}}",
        "userGroupSummary_two": "Poverilnici: {{count}} · aktivnih: {{active}}",
        "userGroupSummary_few": "Poverilnice: {{count}} · aktivnih: {{active}}",
        "userGroupAttention": "Zahtevajo pozornost: {{count}}",
        "userGroupAttention_one": "Zahteva pozornost: {{count}}",
        "userGroupAttention_two": "Zahtevata pozornost: {{count}}",
        "userGroupAttention_few": "Zahtevajo pozornost: {{count}}"
      },
      "profileAuth": {
        "setupRequired": "Potrebna je nastavitev",
        "configured": "Nastavljeno",
        "allowed": "Dovoljeno",
        "unlink": "Prekini povezavo",
        "password": "Geslo",
        "haUser": "Uporabnik Home Assistant",
        "linkHaUser": "Poveži uporabnika HA",
        "pinLogin": "Prijava s PIN",
        "resetPassword": "Ponastavi geslo",
        "heading": "Prijava v profil – {{name}}",
        "personalActivation": "Aktivacija osebnega telefona",
        "setupCodeTitle": "Enkratna koda za nastavitev gesla",
        "noLinks": "Noben uporabnik Home Assistant ni povezan.",
        "adminApprovalRequired": "Potrebna je odobritev skrbnika",
        "personalRegistration": "Dovoli registracijo osebnega telefona",
        "setupCodeHelp": "Ta koda je prikazana enkrat in poteče čez 15 minut.",
        "personalRegistrationHelp": "Uporabnik lahko aktivira nove osebne telefone. Obstoječi telefoni se ob izklopu te možnosti ne prekličejo.",
        "haLinkWarning": "Vsak, ki se lahko prijavi v skupni račun Home Assistant, lahko samodejno dostopa do tega profila RUBISE iz odobrene osebne naprave.",
        "passwordRequired": "Potrebno je geslo za aplikacijo. Skrbniki se v aplikacijo ne morejo prijaviti z alarmnim PIN; ponastavite geslo, da jim dodelite enkratno kodo za nastavitev.",
        "open": "Prijava v profil"
      },
      "absence": {
        "open": "Odsoten …",
        "manage": "Odsotnost …",
        "badge": "Odsoten",
        "badgeUntil": "Odsoten do {until}",
        "dialogTitle": "{name} je odsoten",
        "explain": "Osebo označite kot Odsotno, medtem ko je odsotna, na primer na potovanju. Vse se samo vrne, ko se odsotnost konča.",
        "effectAlerts": "Njihovi telefoni ne prejemajo obvestil o alarmu.",
        "effectDeparture": "Odhod telefona jih prezre: njihova pravila odhoda so zaustavljena in nikoli ne blokirajo ali zakasnijo vklopa za druge.",
        "effectSos": "Opozorila SOS in prisile jih še vedno dosežejo, če so prejemniki SOS.",
        "effectApp": "Še vedno lahko odprejo aplikacijo, vidijo alarm in uporabljajo svoj PIN.",
        "untilDate": "Do datuma in ure",
        "until": "Odsoten do",
        "untilTurnedOff": "Dokler nekdo ne konča",
        "pinHelp": "Za začetek, spremembo ali konec odsotnosti je potreben PIN skrbnika.",
        "pinRequired": "Vnesite PIN skrbnika.",
        "untilInvalid": "Izberite veljaven datum in uro.",
        "untilPast": "Konec mora biti v prihodnosti.",
        "noAdminWarning": "Vsi skrbniki bi bili odsotni, zato nihče ne bi prejemal varnostnih opozoril, kot so neuspeli poskusi vnosa PIN.",
        "start": "Označi kot odsotnega",
        "update": "Shrani spremembe",
        "end": "Končaj odsotnost",
        "saveFailed": "Odsotnosti ni bilo mogoče shraniti.",
        "badgeOnHold": "Odsoten · v čakanju",
        "householdOnHold": "Vsi v gospodinjstvu bi bili označeni kot Odsotni, zato je Odsotnost v čakanju: opozorila alarma še naprej dosežejo vse, tudi njih, dokler se odsotnost ene osebe ne konča. Za potovanje, na katerega odidejo vsi, raje vklopite način Odsoten ali Dopust.",
        "householdUncovered": "Vsi v gospodinjstvu bi bili označeni kot Odsotni, zaščita gospodinjstva pa je izklopljena, zato nihče ne bi izvedel, če se alarm sproži. Za potovanje, na katerega odidejo vsi, raje vklopite način Odsoten ali Dopust.",
        "onHoldNow": "Vsi v gospodinjstvu so označeni kot Odsotni, zato je Odsotnost v čakanju: opozorila alarma dosežejo vse, dokler se odsotnost ene osebe ne konča.",
        "householdUncoveredNow": "Vsi v gospodinjstvu so označeni kot Odsotni, zaščita gospodinjstva pa je izklopljena: nihče ne izve, če se alarm sproži.",
        "safeguardTitle": "Odsotni člani gospodinjstva",
        "safeguardExplain": "Odsoten se nastavi vedno le ročno. Zaščita gospodinjstva: če so vsi s telefonom ali ciljem obvestil v RUBISE označeni kot Odsotni, je Odsotnost v čakanju in opozorila alarma še naprej dosežejo vse. Za spremembo je potreben PIN skrbnika.",
        "safeguardOn": "Zaščita gospodinjstva vklopljena",
        "safeguardOff": "Zaščita gospodinjstva izklopljena",
        "safeguardTurnOn": "Vklopi zaščito gospodinjstva",
        "safeguardTurnOff": "Izklopi zaščito gospodinjstva",
        "safeguardOffWarning": "Ko je zaščita izklopljena, označitev vseh kot Odsotnih pomeni, da nihče ne izve, če se alarm sproži."
      },
      "pinRule": "PIN ima od 4 do 10 števk.",
      "guestCannotDisarm": "Gost lahko vklopi alarm, ne more pa ga izklopiti. Izberite Uporabnik, če mora vstopati ob vklopljenem alarmu."
    },
    "modes": {
      "title": "Načini",
      "labels": {
        "disarmed": "Izklopljeno",
        "armed_home": "Vklopljeno – doma",
        "armed_away": "Vklopljeno – odsoten",
        "armed_night": "Vklopljeno – ponoči",
        "armed_vacation": "Vklopljeno – dopust",
        "armed_custom_bypass": "Prilagojena izključitev",
        "triggered": "Sprožen",
        "pending": "Čaka",
        "arming": "Vklapljanje",
        "arming_home": "Vklapljanje – doma",
        "arming_away": "Vklapljanje – odsoten",
        "sos_triggered": "SOS / Prisila sprožena",
        "sos_cleared": "SOS / Prisila zaključena"
      },
      "exitDelay": "Zakasnitev izhoda",
      "entryDelay": "Zakasnitev vstopa",
      "triggerDelay": "Zakasnitev sprožitve",
      "enabled": "Način omogočen",
      "fields": {
        "modeLabel": "Oznaka načina",
        "modeLabelDescription": "Neobvezno poljubno ime, prikazano na plošči in v Pametni kartici alarma. Pustite prazno za preveden privzeti naziv v izbranem jeziku.",
        "triggerType": "Vrsta sprožitve",
        "triggerTypeDescription": "Takoj sproži alarm brez odlašanja. Zakasnitev vstopa vam da čas za izklop, preden alarm zazvoni.",
        "exitDelaySeconds": "Zakasnitev izhoda (sekunde)",
        "exitDelayDescription": "Čas za odhod, preden ta način postane aktiven.",
        "entryDelaySeconds": "Čas za izklop po sprožitvi cone z zakasnitvijo vstopa.",
        "triggerTimeoutSeconds": "Čas trajanja alarma (sekunde)",
        "triggerTimeoutDescription": "Kako dolgo lahko alarm ostane sprožen pred samodejno ponastavitvijo.",
        "autoResetAfterTimeout": "Samodejna ponastavitev po izteku",
        "autoResetDescription": "Ko je izklopljeno, alarm ostane sprožen, dokler ga ne izklopite.",
        "activeZonesAndDelays": "Aktivne cone",
        "excludedSensors": "Izjeme senzorjev",
        "excludedSensorsDescription": "Posamezne senzorje izključite iz tega načina le, kadar izbira con ne zadošča.",
        "delay": "Zakasnitev",
        "delayMinusOne": "Uporabi zakasnitev načina",
        "zoneDelayDescription": "Izberite, katere cone so zaščitene v tem načinu.",
        "useTranslatedDefault": "Uporabi preveden privzeti naziv"
      },
      "triggerTypes": {
        "instant": "Takoj",
        "entry": "Zakasnitev vstopa"
      },
      "delays": {
        "title": "Čas",
        "edit": "Nastavite čas izhoda, čas vstopa in trajanje alarma.",
        "exitDelay": "Zakasnitev izhoda",
        "entryDelay": "Zakasnitev vstopa",
        "triggerTimeout": "Čas trajanja alarma",
        "autoReset": "Samodejna ponastavitev po izteku",
        "summary": "Izhod: {exit} s · Vstop: {entry} s · Čas trajanja alarma: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm ostane sprožen, dokler ga ne izklopite.",
        "untilDisarmed": "Do izklopa"
      },
      "zoneDelays": {
        "title": "Zakasnitve con",
        "description": "Nastavite različne zakasnitve vstopa za posamezne cone.",
        "edit": "Uredi zakasnitve con",
        "useModeDefault": "Uporabi zakasnitev načina",
        "instant": "Takoj",
        "custom": "Prilagojena zakasnitev",
        "customSeconds": "Prilagojena zakasnitev v sekundah",
        "inactive": "Ni aktivno",
        "summary": {
          "default": "Uporablja zakasnitev načina",
          "instant": "Takoj",
          "custom": "Prilagojena zakasnitev: {seconds} s"
        },
        "validation": {
          "invalid": "Vnesite prilagojeno zakasnitev v sekundah."
        },
        "sharedSensorHelp": "Kadar senzor pripada več aktivnim conam, mora vsaka cona zanj določiti enako dejansko zakasnitev. Pred shranjevanjem načina uskladite zakasnitve teh con."
      },
      "summary": {
        "modes": "Načini",
        "zonesUsed": "Uporabljene cone",
        "enabled": "Omogočeni načini",
        "customDelays": "Prilagojene zakasnitve",
        "exceptions": "Izjeme senzorjev",
        "label": "Povzetek nastavitve načina"
      },
      "sections": {
        "timing": "Čas",
        "protection": "Zaščita",
        "zoneDelays": "Zakasnitve con",
        "identity": "Identiteta načina",
        "exceptions": "Izjeme senzorjev",
        "impact": "Vpliv nastavitve",
        "identityHelp": "Nastavite prikazno oznako in izberite, ali aktivnost zaščitenih senzorjev sproži alarm takoj ali zažene zakasnitev vstopa.",
        "impactHelp": "Ti podatki opisujejo morebitno zaščitene senzorje glede na trenutno nastavitev. Dejanska razpoložljivost in stanje alarma se ovrednotita, ko se način uporabi.",
        "notifications": "Obvestila o alarmu",
        "notificationsHelp": "Izberite resnost, ki se uporabi, ko ta način sproži alarm, in za poznejše opomnike o še vedno sproženem alarmu. Zakasnitev vstopa in nepovezana obvestila obdržijo svoja pravila."
      },
      "card": {
        "emptyZone": "Prazna cona",
        "sensorCount": "Senzorjev: {{count}}",
        "sensorCount_one": "Senzor: {{count}}",
        "sensorCount_two": "Senzorja: {{count}}",
        "sensorCount_few": "Senzorji: {{count}}",
        "exceptionCount": "Izjem: {{count}}",
        "exceptionCount_one": "Izjema: {{count}}",
        "exceptionCount_two": "Izjemi: {{count}}",
        "exceptionCount_few": "Izjeme: {{count}}",
        "zoneCount": "Aktivnih con: {{count}}",
        "zoneCount_one": "Aktivna cona: {{count}}",
        "zoneCount_two": "Aktivni coni: {{count}}",
        "zoneCount_few": "Aktivne cone: {{count}}",
        "customDelayCount": "Prilagojenih zakasnitev: {{count}}",
        "customDelayCount_one": "Prilagojena zakasnitev: {{count}}",
        "customDelayCount_two": "Prilagojeni zakasnitvi: {{count}}",
        "customDelayCount_few": "Prilagojene zakasnitve: {{count}}",
        "noProtectedZones": "Brez zaščitenih con",
        "activeExceptions": "Izjeme v aktivnih conah",
        "includesUnassigned": "Vključuje nedodeljene senzorje",
        "potentiallyProtected": "Morebitno zaščiteni senzorji",
        "noSensorsConfigured": "Za izjeme posameznega načina ni na voljo nobenega senzorja.",
        "redundantException": "Trenutno ni v aktivni coni; ohranjeno za prihodnjo nastavitev",
        "alwaysOnSensor": "V coni Vedno vklopljeno; vedno aktivno",
        "activateZoneForDelay": "Pred nastavitvijo zakasnitve za posamezno cono aktivirajte cono v razdelku Zaščita.",
        "noZonesConfigured": "Zaščitene cone še niso nastavljene. Ustvarite cone, preden se zanesete na ta način.",
        "noProtectedZonesHelp": "Ta način trenutno nima aktivnih zaščitenih con. Lahko se vklopi, vendar ga običajni senzorji con ne bodo sprožili.",
        "unassignedWarning": "Nedodeljeni senzorji so vključeni. Novi ali neurejeni senzorji lahko vplivajo na ta način, dokler niso dodeljeni običajni coni."
      },
      "expand": "Razširi podrobnosti načina",
      "collapse": "Strni podrobnosti načina",
      "subtitle": "Primerjajte in nastavite, kako posamezni način vklopa ščiti cone, obravnava čas in izključuje posamezne senzorje.",
      "notificationSeverity": {
        "options": {
          "info": "Informacija",
          "warning": "Opozorilo",
          "critical": "Kritično",
          "emergency": "Nujno",
          "device_default": "Uporabi privzeto nastavitev naprave za obvestila"
        },
        "cardSummary": "Obvestila: {{severity}}",
        "label": "Resnost obvestil o alarmu",
        "help": {
          "info": "Uporablja nastavljeno vedenje za Informacijo pri vsaki ciljni napravi.",
          "warning": "Uporablja nastavljeno vedenje za Opozorilo pri vsaki ciljni napravi.",
          "device_default": "Vsaka ciljna naprava uporablja svoj privzeti način obveščanja, razen če ga Urejevalnik sporočil izrecno preglasi.",
          "emergency": "Uporablja nastavljeno vedenje za Nujno pri vsaki ciljni napravi. To lahko uporabi najmočnejšo nastavljeno obliko dostave.",
          "critical": "Uporablja nastavljeno vedenje za Kritično pri vsaki ciljni napravi. Pred zanašanjem nanj preverite nastavitve preglasitve zvoka in glasnosti."
        },
        "description": "Velja za obvestila Alarm sprožen in opomnike o še vedno sproženem alarmu za dogodke, ki so se začeli v tem načinu. Izrecno vedenje dostave v Urejevalniku sporočil ima prednost."
      },
      "sharedZones": "Skupno za vse cone",
      "openSensors": {
        "title": "Odprta vrata in okna",
        "description": "Kaj RUBISE stori, ko so med vklapljanjem odprta vrata, okno ali drug kontakt. Senzorji gibanja se ne preverjajo.",
        "promptLabel": "Ko vklopite iz Pametne kartice alarma",
        "prompt": {
          "confirm": "Vprašaj za potrditev",
          "confirmHelp": "Našteje odprte senzorje in vklopi šele, ko izberete Vseeno vklopi.",
          "warn": "Vklopi, nato opozori",
          "warnHelp": "Vklopi takoj in pokaže, kateri senzorji so odprti."
        },
        "armedLabel": "Če je senzor ob vklopu alarma še vedno odprt",
        "armed": {
          "bypass": "Izključi, dokler se ne zapre",
          "bypassHelp": "Alarm se vklopi, pošlje obvestilo Vklopljeno z odprtimi senzorji in ta senzor prezre, dokler se ne zapre. Nato ga ščiti kot običajno.",
          "violation": "Obravnavaj kot odprtje",
          "violationHelp": "Odprt vstopni senzor zažene zakasnitev vstopa, odprt takojšnji senzor pa sproži alarm, kot da bi se ravnokar odprl."
        },
        "unattendedNote": "Urniki, odhod telefona, MQTT, oznake NFC ter HomeKit ali Google ne morejo vprašati, zato vklopijo in opozorijo. Tudi pripomočki aplikacije in gumbi v obvestilih vklopijo in opozorijo.",
        "allowedTitle": "Dovoljeno odprto",
        "allowedDescription": "Kontakti, ki lahko v tem načinu ostanejo odprti, na primer vrata spalnice ponoči. Nikoli se ne sporočijo, dokler so odprti, pa ostanejo izključeni, dokler se ne zaprejo.",
        "notProtectedInMode": "v tem načinu ni zaščiteno",
        "noContacts": "Nobeni senzorji vrat, oken ali kontaktov niso nastavljeni."
      }
    },
    "zones": {
      "title": "Cone",
      "addZone": "Dodaj cono",
      "editZone": "Uredi cono",
      "noZones": "Nobena cona ni nastavljena",
      "zoneName": "Ime cone",
      "zoneNameRequired": "Ime cone je obvezno",
      "options": {
        "title": "Vedenje cone"
      },
      "alwaysOn": {
        "label": "Vedno vklopljeno (24 ur)",
        "help": "Senzorji v tej coni sprožijo alarm takoj v vsakem stanju, tudi ko je izklopljen in med zakasnitvami izhoda ali vstopa. Noben način jih ne more izklopiti. Uporabite za senzorje plina, vode ali sabotaže, ki morajo vklopiti sireno.",
        "warning": "Alarm, sirene in Odzivi alarma se bodo sprožili podnevi in ponoči, tudi ko ste doma in je alarm izklopljen. Dodajte le senzorje, ki morajo vedno sprožiti alarm.",
        "badge": "Vedno vklopljeno",
        "impact": "Takoj v vsakem stanju, tudi izklopljenem"
      },
      "confirmation": {
        "label": "Potrebuje drugi senzor",
        "help": "Posamezen senzor ne sproži alarma. V oknu se mora sprožiti tudi drug senzor v tej coni. Zmanjša lažne alarme zaradi enega okvarjenega ali preobčutljivega senzorja.",
        "notWithAlwaysOn": "Ni na voljo za cono Vedno vklopljeno, ki se sproži takoj.",
        "window": "Okno potrditve",
        "note": "Posamezna sprožitev se zabeleži le v zgodovini. Posamezen kontakt vrat v tej coni sam ne bo sprožil alarma.",
        "needsTwo": "Potrditev z dvema senzorjema zahteva vsaj dva senzorja v coni.",
        "windowRange": "Okno potrditve mora biti med 10 in 600 sekund.",
        "badge": "Drugi senzor v {seconds} s"
      },
      "deleteZone": "Izbriši cono",
      "sensorsInZone": "Senzorji v tej coni",
      "noSensorsDiscovered": "Še ni odkritih senzorjev",
      "assignedSensors": "Dodeljeni senzorji",
      "sensorCount": "Senzorjev: {{count}}",
      "sensorCount_one": "Senzor: {{count}}",
      "sensorCount_two": "Senzorja: {{count}}",
      "sensorCount_few": "Senzorji: {{count}}",
      "unassignedDescription": "Senzorjev, ki niso v nobeni coni: {{count}}",
      "unassignedDescription_one": "Senzor, ki ni v nobeni coni: {{count}}",
      "unassignedDescription_two": "Senzorja, ki nista v nobeni coni: {{count}}",
      "unassignedDescription_few": "Senzorji, ki niso v nobeni coni: {{count}}",
      "builtin": {
        "entrance": "Vhod",
        "perimeter": "Obod",
        "interior": "Notranjost",
        "unassigned": "Nedodeljeno"
      },
      "summary": {
        "zones": "Cone",
        "empty": "Prazne cone",
        "assigned": "Dodeljeni senzorji",
        "unassigned": "Nedodeljeni senzorji",
        "label": "Povzetek nastavitve con"
      },
      "instant": "Takoj",
      "modeImpact": "Vpliv na načine",
      "entryDelay": "Zakasnitev vstopa",
      "deleteDialog": {
        "title": "Izbriši cono",
        "confirm": "Izbriši cono",
        "delays": "Sklici na zakasnitve po meri",
        "sensors": "Senzorji brez druge cone postanejo nedodeljeni",
        "modes": "Omogočeni načini uporabljajo to cono",
        "question": "Izbrišem {{zone}}? Pred nadaljevanjem preglejte vpliv.",
        "result": "Senzorji sami se ohranijo. Senzor postane nedodeljen le, če nima članstva v nobeni drugi običajni coni. Načini alarma in nastavitve časa se drugače ne spremenijo."
      },
      "reviewModes": "Preglej načine",
      "customDelay": "{{seconds}} s po meri",
      "zoneIdentity": "Identiteta cone",
      "manageSensors": "Upravljaj senzorje",
      "assignSensors": "Dodeli senzorje",
      "modeCount": "Aktivnih načinov: {{count}}",
      "modeCount_one": "Aktiven način: {{count}}",
      "modeCount_two": "Aktivna načina: {{count}}",
      "modeCount_few": "Aktivni načini: {{count}}",
      "notUsedByModesShort": "Ne uporabljajo je načini",
      "noSensors": "Ni dodeljenih senzorjev",
      "expand": "Razširi podrobnosti cone",
      "entryDelayCount": "Z zakasnitvijo vstopa: {{count}}",
      "entryDelayCount_one": "Z zakasnitvijo vstopa: {{count}}",
      "entryDelayCount_two": "Z zakasnitvijo vstopa: {{count}}",
      "entryDelayCount_few": "Z zakasnitvijo vstopa: {{count}}",
      "collapse": "Strni podrobnosti cone",
      "emptyState": {
        "title": "Ustvarite svojo prvo cono zaščite",
        "body": "Cone razvrščajo senzorje v območja, ki jih lahko ščitijo načini vklopa. Dodajte cono in nato dodelite odkrite senzorje."
      },
      "unassignedEmpty": "Vsi odkriti senzorji so dodeljeni",
      "notUsedByModes": "Te cone ne uporablja noben omogočen način vklopa.",
      "unassignedHelp": "Novi senzorji, ki še niso dodeljeni, se bodo prikazali tukaj.",
      "emptyZoneHelp": "Senzorje dodelite zdaj ali pustite cono pripravljeno za prihodnje naprave.",
      "modeImpactHelp": "Sprememba članstva v coni vpliva na vsak omogočen način, ki ščiti to cono.",
      "sensorPickerHelp": "Izberite senzorje, ki jih ščiti ta cona. Senzor lahko pripada več kot eni običajni coni.",
      "subtitle": "Alarmne senzorje razporedite v jasna območja zaščite in preglejte, kako vsaka cona sodeluje v načinih vklopa.",
      "membershipWarning": "Sprememba članstva vpliva na omogočene načine, ki uporabljajo to cono: {{count}}. Po shranjevanju preglejte njihovo zaščito.",
      "membershipWarning_one": "Sprememba članstva vpliva na omogočen način, ki uporablja to cono: {{count}}. Po shranjevanju preglejte njegovo zaščito.",
      "membershipWarning_two": "Sprememba članstva vpliva na omogočena načina, ki uporabljata to cono: {{count}}. Po shranjevanju preglejte njuno zaščito.",
      "membershipWarning_few": "Sprememba članstva vpliva na omogočene načine, ki uporabljajo to cono: {{count}}. Po shranjevanju preglejte njihovo zaščito.",
      "unassignedWarning": "Ti senzorji nimajo cone, zato štejejo v vsakem načinu vklopa. Za vsakega izberite cono.",
      "overlapReview": {
        "back": "Nazaj",
        "memberships": "Cone: {{zones}}",
        "confirm": "Potrdi skupno članstvo",
        "delayConflictTitle": "Pred shranjevanjem uskladite zakasnitve con",
        "title": "Potrdite skupno članstvo senzorjev",
        "modes": "Morebitno prizadeti načini: {{modes}}",
        "delayConflict": "Senzor {{sensor}} ima v načinu {{mode}} nasprotujoče si dejanske zakasnitve v conah: {{zones}}.",
        "body": "Ti senzorji že pripadajo drugi običajni coni. Pred shranjevanjem preglejte skupno zaščito.",
        "warning": "Aktivacija katere koli cone s skupnim senzorjem ščiti ta fizični senzor. Posamezen dogodek se ovrednoti samo enkrat."
      },
      "alsoBelongsTo": "Pripada tudi: {{zones}}",
      "chooseZone": "Izberite cono",
      "elsewhere": {
        "updated": "Ta cona je bila pravkar spremenjena drugje. Spremembe so zdaj vidne tudi tukaj.",
        "conflict": "Tudi to je bilo spremenjeno drugje: {{changes}}. Ob shranjevanju ostane vaša različica.",
        "deleted": "Ta cona je bila izbrisana drugje. Za nadaljevanje zaprite to okno."
      },
      "alertOnlyMember": "Zdaj samo opozorila: obvesti vas, vendar ne sproži alarma. Označite ga, da ga premaknete v to cono.",
      "zoneNameTaken": "Cona z imenom »{{name}}« že obstaja. Izberite drugo ime."
    },
    "sensorTypes": {
      "door": "Vrata",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Gibanje (PIR)",
      "motion": "Gibanje",
      "rf": "RF signal",
      "remote": "Daljinec / Gumb",
      "vibration": "Vibracije",
      "smoke": "Dim",
      "co": "Ogljikov monoksid",
      "water": "Voda",
      "unknown": "Neznano",
      "camera": "Kamera",
      "garage_door": "Garažna vrata",
      "garage": "Garažna vrata",
      "opening": "Odprtina",
      "laser": "Laserski žarek",
      "glass_break": "Razbitje stekla",
      "tamper": "Sabotaža",
      "gas": "Plin",
      "moisture": "Uhajanje vode",
      "leak": "Uhajanje vode",
      "occupancy": "Zasedenost",
      "presence": "Prisotnost",
      "heat": "Toplota",
      "sound": "Zvok",
      "safety": "Varnost"
    },
    "sensors": {
      "title": "Senzorji",
      "managed": "Upravljani senzorji",
      "unmanaged": "Neupravljani senzorji",
      "integratedRfBridge": "Senzorji vgrajenega RF Bridge",
      "externalRfBridge": "Zunanji združljivostni senzorji RF Bridge",
      "external": "Zunanji senzorji",
      "custom": "Senzorji po meri",
      "externalEventNormalization": "Normalizacija zunanjih dogodkov",
      "addSensor": "Dodaj senzor",
      "promoteToManaged": "Povišaj v upravljanega",
      "resetStats": "Ponastavi statistiko",
      "clearHistory": "Počisti zgodovino",
      "inject": "Vnesi",
      "reportStatistics": "Statistika poročanja",
      "noCustomSensors": "Še ni senzorjev po meri – dodajte jih spodaj ali pa se prikažejo tukaj ob povišanju.",
      "unmanagedDescription": "Z zgodovino dejavnosti, vendar brez upravljanega zapisa: {{count}}",
      "unmanagedDescription_one": "Z zgodovino dejavnosti, vendar brez upravljanega zapisa: {{count}}",
      "unmanagedDescription_two": "Z zgodovino dejavnosti, vendar brez upravljanega zapisa: {{count}}",
      "unmanagedDescription_few": "Z zgodovino dejavnosti, vendar brez upravljanega zapisa: {{count}}",
      "unmanagedHelp": "imajo zgodovino dejavnosti, vendar nimajo upravljanega zapisa",
      "unmanagedBadge": "Neupravljano",
      "lastSeen": "Nazadnje videno",
      "origins": {
        "integratedRfBridge": "RF Bridge notranji",
        "externalRfBridge": "RF Bridge zunanji združljivostni",
        "external": "Zunanji"
      },
      "fields": {
        "sensorId": "ID senzorja",
        "sensorIdHelp": "Samo male črke, števke in podčrtaji",
        "sensorName": "Ime senzorja",
        "displayName": "Prikazno ime",
        "stateOverride": "Preglasitev stanja (neobvezno)",
        "stateOverrideHelp": "npr. „open“ – pustite prazno za samodejno zaznavo",
        "alarmStateOverride": "Preglasitev stanja alarma (neobvezno)",
        "alarmStateOverrideHelp": "Pustite prazno za uporabo trenutnega stanja alarma",
        "removeFromZones": "Odstrani iz con",
        "removeFromZonesHelp": "Odstrani ta senzor iz vseh nastavljenih alarmnih con.",
        "removeFromHeatmap": "Odstrani iz toplotnega zemljevida",
        "removeFromHeatmapHelp": "Skrij ta senzor iz toplotnega zemljevida, običajna zgodovina dejavnosti pa ostane.",
        "clearHistoryHelp": "Trajno izbriši zgodovino dejavnosti tega senzorja ter podatke toplotnega zemljevida/statistike.",
        "eventType": "Vrsta dogodka",
        "maps": "Preslikave",
        "label": "Oznaka",
        "haEventType": "Vrsta dogodka HA",
        "mqttPerSensorTopic": "Tema stanja za posamezen senzor",
        "mqttGenericSensorEvent": "Splošna tema sensor_event MQTT",
        "mqttGenericSensorEventHelp": "Ta senzor posluša prek skupne teme sensor_event MQTT. Payload mora vsebovati ID tega senzorja.",
        "activeOpenPayloads": "Aktivni/odprti payloadi",
        "inactiveClosedPayloads": "Neaktivni/zaprti payloadi",
        "binarySensorEntityHelp": "V tej različici so kot alarmni vhodi podprte le entitete binary_sensor.",
        "sensorType": "Vrsta senzorja"
      },
      "bindings": {
        "entityBindings": "Povezave entitet",
        "noBindings": "Ni povezav – senzor prejema samo dogodke RF",
        "addBinding": "Dodaj povezavo",
        "addEntityBinding": "Dodaj povezavo entitete",
        "entityBinding": "Povezava entitete",
        "rfBridgeEvent": "Dogodek RF Bridge",
        "manualOnly": "Samo ročno",
        "entityId": "ID entitete",
        "activeStates": "Aktivna stanja (ločena z vejicami)",
        "activeStatesHelp": "Privzeto: „on“",
        "kinds": {
          "ha_entity_state": "Povezava entitete",
          "rf_bridge_event": "Dogodek RF Bridge",
          "manual": "Samo ročno",
          "mqtt_state": "Tema stanja MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Tema stanja MQTT",
        "enableBinding": "Omogoči povezavo",
        "mqttHelp": "Povezave MQTT obstoječa sporočila naprav MQTT pretvorijo v dogodke senzorjev Home Alarm.",
        "topic": "Tema",
        "topicHelp": "Nadomestni znaki v različici v1.1 niso podprti.",
        "payloadFormatText": "Besedilni payload",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Prezri retained sporočila",
        "ignoreRetainedHelp": "Priporočeno. Retained sporočila MQTT običajno ne bi smela sprožiti alarma.",
        "retainedCanTriggerAlarm": "Retained sporočila lahko sprožijo alarm",
        "retainedCanTriggerAlarmHelp": "To omogočite le, če razumete tveganje ponovno predvajanih retained stanj.",
        "openPayloads": "Payloadi za odprto",
        "closedPayloads": "Payloadi za zaprto",
        "activePayloads": "Payloadi za aktivno",
        "inactivePayloads": "Payloadi za neaktivno",
        "wetPayloads": "Payloadi za mokro",
        "dryPayloads": "Payloadi za suho",
        "detectedPayloads": "Payloadi za zaznano",
        "clearPayloads": "Payloadi za mirno",
        "jsonSensorIdPath": "Pot JSON za ID senzorja",
        "jsonSensorIdPathHelp": "Pot s pikami, uporabljena za skupne teme, na primer payload.id",
        "jsonStatePath": "Pot JSON za stanje",
        "jsonStatePathHelp": "Obvezno v načinu JSON, na primer state ali payload.state",
        "jsonEventPath": "Pot JSON za dogodek",
        "jsonEventPathHelp": "Neobvezno. Če je prisotna, preglasi izpeljan dogodek.",
        "jsonNamePath": "Pot JSON za ime",
        "jsonNamePathHelp": "Neobvezna preglasitev prikaznega imena samo za zgodovino/beleženje.",
        "matchSensorId": "Ujemanje ID senzorja",
        "matchSensorIdHelp": "Priporočeno za skupne teme JSON, da lahko ena tema napaja več upravljanih senzorjev.",
        "retainedWarning": "Retained sporočilom ne dovolite sprožiti alarma, razen če izrecno želite, da ponovno predvajano retained stanje vstopi v postopek alarma.",
        "validation": {
          "entityIdRequired": "ID entitete je obvezen",
          "topicRequired": "Tema je obvezna",
          "wildcardsNotSupported": "Nadomestni znaki MQTT tukaj še niso podprti",
          "invalidQos": "QoS mora biti 0, 1 ali 2",
          "payloadMappingRequired": "Za besedilni način dodajte vsaj eno preslikavo payloada",
          "jsonStatePathRequired": "Pot JSON za stanje je obvezna",
          "payloadMappingOverlap": "Ista normalizirana vrednost ne more hkrati pomeniti aktivno in neaktivno: {{values}}",
          "invalidNumber": "Vnesite celo število od 0 do {{max}}."
        },
        "editBinding": "Uredi povezavo",
        "normalization": "Normalizacija payloada",
        "trimWhitespace": "Odreži okoliški presledek",
        "trimWhitespaceHelp": "Odstrani presledke, tabulatorje in konce vrstic pred ujemanjem.",
        "normalizeLineEndings": "Normaliziraj konce vrstic",
        "normalizeLineEndingsHelp": "Enako obravnava konce vrstic Windows in Unix.",
        "caseSensitive": "Ujemanje z razlikovanjem velikosti črk",
        "caseSensitiveHelp": "Ko je omogočeno, sta ON in on različna payloada.",
        "stripSurroundingQuotes": "Odstrani ujemajoče okoliške narekovaje",
        "stripSurroundingQuotesHelp": "Napredna možnost združljivosti za naprave, ki vključujejo dobesedne narekovaje.",
        "unknownPayloadPolicy": "Vedenje pri neznanem payloadu",
        "rejectKeepState": "Zavrni in ohrani trenutno stanje senzorja",
        "removeKeepsSensor": "Odstranitev povezave ohrani upravljani senzor in rezervira njegov ID. Uporabite Izbriši senzor, če želite senzor odstraniti in sprostiti ID.",
        "autoClearSeconds": "Pomiritev po (sekundah)",
        "burstAndHealth": "Ponovitve in nadzor",
        "retriggerSeconds": "Okno ponovitev (sekunde)",
        "supervisionHours": "Sporoči manjkanje po (urah)",
        "presetHealth": "Nastavi tudi vodena nastavitev: {{fields}}.",
        "supervisionHoursHelp": "Senzor označi kot tih in obvesti, če toliko časa ne prispe nič. 0 ali prazno to izklopi.",
        "autoClearSecondsHelp": "Za senzorje, ki poročajo le ob sprožitvi: po tem času se vrnejo v mirno stanje. Prezrto, če senzor sam poroča vrednost za mirno stanje.",
        "retriggerSecondsHelp": "Ponovitve istega aktivnega sporočila znotraj tega okna štejejo kot en dogodek. Uporabno za RF senzorje, ki kodo pošljejo večkrat.",
        "entityMissing": "Home Assistant nima entitete z imenom {{entity}}. Preverite, ali je pravilno zapisana. Dokler ne obstaja, ta senzor ne varuje ničesar."
      },
      "dialogs": {
        "injectEvent": "Vnesi dogodek",
        "injectHelp": "Ročno sproži dogodek senzorja v postopek alarma, kot da bi se senzor sprožil.",
        "resetStatsHelp": "S tem se podatki analitike za {{name}} ponastavijo na nič. Zgodovina dejavnosti ostane nedotaknjena in jo je mogoče brskati.",
        "clearHistoryWarning": "S tem trajno izbrišete vse vnose dnevnika dejavnosti tega senzorja za vse datume. Tega ni mogoče razveljaviti. Tudi statistika bo ponastavljena na nič.",
        "clearHistoryCannotUndo": "S tem trajno izbrišete vse vnose dnevnika dejavnosti tega senzorja za vse datume. Tega ni mogoče razveljaviti.",
        "typeSensorNameToConfirm": "Za potrditev vnesite ime senzorja",
        "deleteSensor": "Izbriši senzor",
        "deleteWarning": "Odstrani upravljani zapis za {{name}}. Zgodovina dejavnosti se ohrani, razen če jo spodaj izrecno počistite."
      },
      "actions": {
        "injecting": "Vnašanje ...",
        "clearAllHistory": "Počisti vso zgodovino",
        "addMqttSensor": "Dodaj senzor MQTT",
        "addCustomSensor": "Dodaj senzor po meri",
        "addHaEntitySensor": "Dodaj senzor entitete HA",
        "addFromDevices": "Dodaj iz Naprav",
        "openRfBridge": "Odpri RF Bridge",
        "promoteToMqtt": "Povišaj v MQTT",
        "promoteToCustom": "Povišaj v po meri",
        "promoteToHaEntity": "Povišaj v entiteto HA",
        "configureMqttBinding": "Nastavi povezavo MQTT",
        "configureEntityBinding": "Nastavi povezavo entitete",
        "injectAccepted": "Dogodek senzorja je sprejet v obdelavo."
      },
      "validation": {
        "sensorIdRequired": "ID senzorja je obvezen",
        "sensorIdFormat": "ID mora vsebovati samo male črke, števke ali podčrtaje",
        "sensorNameRequired": "Ime senzorja je obvezno",
        "sensorIdExists": "Senzor s tem ID že obstaja",
        "injectFailed": "Vnos ni uspel",
        "nameDoesNotMatch": "Ime se ne ujema – za potrditev natančno vnesite ime senzorja",
        "nameDoesNotMatchClearHistory": "Ime se ne ujema – za čiščenje zgodovine natančno vnesite ime senzorja",
        "labelRequired": "Oznaka je obvezna",
        "eventTypeRequired": "Vrsta dogodka je obvezna",
        "sensorIdMappingRequired": "Preslikava polja sensor_id je obvezna – sistem mora senzor prepoznati",
        "binarySensorRequired": "Za alarmne vhode uporabite entiteto binary_sensor"
      },
      "externalEventHelp": "Vrste dogodkov HA po meri preslikajte v postopek alarma tako, da določite, katera polja dohodnega dogodka ustrezajo sensor_id, imenu, vrsti in stanju. Nepreslikana polja uporabljajo varne nadomestne vrednosti.",
      "noExternalEventSources": "Ni nastavljenih zunanjih virov dogodkov.",
      "externalSources": {
        "notes": {
          "sensorId": "Določa senzor",
          "sensorName": "Prazno uporabi ID senzorja",
          "state": "Na primer motion ali open; lahko je prazno",
          "time": "Prazno uporabi trenutni čas",
          "unused": "Shrani se z dogodkom, vendar ga alarm ne uporablja"
        },
        "add": "Dodaj zunanji vir dogodkov",
        "edit": "Uredi zunanji vir dogodkov"
      },
      "sections": {
        "integratedRfBridge": "Senzorji vgrajenega RF Bridge",
        "integratedRfBridgeDesc": "Senzorji, ki jih upravlja vgrajeno seznanjanje in uvoz RF Bridge.",
        "mqtt": "Senzorji MQTT",
        "mqttDesc": "Senzorji, ki jih poganjajo splošni payloadi sensor_event MQTT ali povezave tem stanja MQTT za posamezne senzorje.",
        "haEntity": "Senzorji entitet HA",
        "haEntityDesc": "Entitete binary_sensor Home Assistant, vezane kot alarmni vhodi.",
        "custom": "Senzorji po meri",
        "customDesc": "Ročni, nadomestni, preizkusni ali senzorji zunanjih integracij, ki ne pripadajo posebnemu upravitelju virov.",
        "unmanaged": "Neupravljani senzorji",
        "unmanagedDesc": "Senzorji z zgodovino dejavnosti, vendar brez upravljanega zapisa.",
        "externalNormalization": "Normalizacija zunanjih dogodkov",
        "externalNormalizationDesc": "Vrste dogodkov Home Assistant po meri preslikajte v postopek alarma tako, da določite, katera polja dohodnega dogodka ustrezajo ID senzorja, imenu, vrsti, stanju in dogodku."
      },
      "empty": {
        "noRfBridgeSensors": "Ni senzorjev vgrajenega RF Bridge. Senzorje seznanite ali uvozite na zavihku RF Bridge.",
        "noMqttSensors": "Še ni senzorjev MQTT.",
        "noHaEntitySensors": "Ni senzorjev entitet HA. Dodajte jih v Naprave → Vhodi alarma.",
        "noCustomSensors": "Še ni senzorjev po meri."
      },
      "warnings": {
        "rfBridgeDisabled": "Vgrajeni RF Bridge je onemogočen. Obstoječi RF senzorji ostanejo na voljo za zgodovino, cone in nastavitve, vendar je sprejem RF v živo onemogočen.",
        "mqttDisabled": "Most MQTT je onemogočen. Obstoječi senzorji MQTT so shranjeni, vendar ne bodo prejemali posodobitev MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Splošni vir sensor_event MQTT",
        "entity": "Entiteta",
        "rfBridgeBinding": "Povezava RF Bridge",
        "sourceHint": "Vir",
        "format": "Oblika"
      },
      "badges": {
        "haEntityExposed": "Entiteta HA je izpostavljena",
        "internalOnly": "Samo notranje"
      },
      "delete": {
        "title": "Izbriši senzor",
        "description": "Trajno izbriši {{name}} ({{id}}) in vse njegove aktivne povezave.",
        "dependencies": "Prizadeta aktivna nastavitev",
        "bindingsRemoved": "Povezav, ki bodo odstranjene: {{count}}.",
        "bindingsRemoved_one": "Povezava, ki bo odstranjena: {{count}}.",
        "bindingsRemoved_two": "Povezavi, ki bosta odstranjeni: {{count}}.",
        "bindingsRemoved_few": "Povezave, ki bodo odstranjene: {{count}}.",
        "membershipsRemoved": "Članstev v conah ali načinih, ki bodo odstranjena: {{count}}.",
        "membershipsRemoved_one": "Članstvo v coni ali načinu, ki bo odstranjeno: {{count}}.",
        "membershipsRemoved_two": "Članstvi v conah ali načinih, ki bosta odstranjeni: {{count}}.",
        "membershipsRemoved_few": "Članstva v conah ali načinih, ki bodo odstranjena: {{count}}.",
        "rulesDisabled": "Pravil opozoril senzorjev ali receptov, ki bodo onemogočena: {{count}}.",
        "rulesDisabled_one": "Pravilo opozoril senzorjev ali receptov, ki bo onemogočeno: {{count}}.",
        "rulesDisabled_two": "Pravili opozoril senzorjev ali receptov, ki bosta onemogočeni: {{count}}.",
        "rulesDisabled_few": "Pravila opozoril senzorjev ali receptov, ki bodo onemogočena: {{count}}.",
        "historyPreserved": "Zgodovinska dejavnost in analitika ostaneta berljivi.",
        "releaseId": "ID senzorja {{id}} bo takoj na voljo za ponovno uporabo.",
        "confirm": "Izbriši senzor",
        "success": "{{name}} izbrisan. ID {{id}} je zdaj na voljo.",
        "failed": "Senzorja ni bilo mogoče izbrisati.",
        "instanceMismatch": "Ta senzor se je spremenil po odprtju pogovornega okna. Pred brisanjem osvežite.",
        "idNowAvailable": "ID {{id}} je zdaj na voljo."
      },
      "help": {
        "openAria": "Odpri pomoč za senzorje",
        "links": {
          "custom": "Kako delujejo senzorji po meri",
          "ha": "Kako delujejo senzorji entitet Home Assistant",
          "rf": "Kako deluje lastništvo RF senzorjev",
          "mqtt": "Kako delujejo povezave senzorjev MQTT",
          "unmanaged": "Pregled neupravljanih virov dejavnosti",
          "externalEvents": "Kako deluje normalizacija zunanjih dogodkov"
        },
        "panelDescription": "Upravljajte identiteto senzorjev, povezave virov, sodelovanje v alarmu in diagnostiko v integracijah RF, MQTT, Home Assistant in po meri."
      },
      "modern": {
        "filters": {
          "all": "Vse",
          "custom": "Po meri",
          "unmanaged": "Neupravljano",
          "event_mappings": "Preslikave dogodkov",
          "source": "Filtriraj po viru",
          "status": "Filtriraj po stanju",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Cona",
          "origin": "Izvor",
          "policy": "Pravilnik",
          "bindings": "Povezave",
          "currentState": "Trenutno stanje",
          "bindingHealth": "Zdravje povezave",
          "activeModes": "Aktiven v načinih",
          "sourceBinding": "Vir in povezava",
          "participation": "Sodelovanje v alarmu",
          "zoneModes": "Vpliv na cone in načine",
          "identity": "Identiteta in sodelovanje",
          "normalPolicy": "Običajno sodelovanje v alarmu"
        },
        "title": "Senzorji",
        "summary": {
          "enabled": "Omogočeno",
          "disabled": "Onemogočeno",
          "unassigned": "Nedodeljeno",
          "alertOnly": "Samo opozorila",
          "label": "Povzetek senzorjev",
          "attention": "Zahtevajo pozornost",
          "total": "Upravljani senzorji"
        },
        "status": {
          "enabled": "Omogočeno",
          "disabled": "Onemogočeno",
          "alert_only": "Samo opozorila",
          "unassigned": "Nedodeljeno",
          "all": "Vsa stanja",
          "needs_attention": "Zahteva pozornost"
        },
        "actions": {
          "configure": "Nastavi",
          "openRf": "Odpri RF Bridge",
          "openMqtt": "Odpri upravitelja MQTT",
          "openZones": "Odpri cone",
          "openModes": "Odpri načine",
          "addMapping": "Dodaj preslikavo",
          "openAlerts": "Odpri opozorila senzorjev",
          "more": "Več dejanj senzorja",
          "expand": "Razširi podrobnosti senzorja",
          "collapse": "Strni podrobnosti senzorja",
          "splitCameraChannel": "Ločen senzor",
          "channelSplit": "Zaznava je prestavljena na lasten senzor. Njegovo cono dodelite v Conah."
        },
        "addSensor": "Dodaj senzor",
        "badges": {
          "alertOnly": "Samo opozorila",
          "unassigned": "Nedodeljeno"
        },
        "groups": {
          "count": "Elementov: {{count}}",
          "count_one": "Element: {{count}}",
          "count_two": "Elementa: {{count}}",
          "count_few": "Elementi: {{count}}",
          "mqtt": {
            "title": "Senzorji MQTT",
            "description": "Senzorji, ki jih poganjajo splošni dogodki MQTT ali povezave tem stanja."
          },
          "custom": {
            "title": "Senzorji po meri",
            "description": "Ročni senzorji in senzorji zunanjih integracij, ki jih neposredno upravlja RUBISE."
          },
          "unmanaged": {
            "title": "Neupravljani senzorji",
            "description": "Zapisi dejavnosti, ki še nimajo identitete upravljanega senzorja."
          },
          "attention": "Zahtevajo pozornost: {{count}}",
          "attention_one": "Zahteva pozornost: {{count}}",
          "attention_two": "Zahtevata pozornost: {{count}}",
          "attention_few": "Zahtevajo pozornost: {{count}}",
          "ha_entity": {
            "title": "Senzorji entitet Home Assistant",
            "description": "Entitete Home Assistant, vezane kot alarmni vhodi."
          },
          "integrated_rf_bridge": {
            "title": "Senzorji vgrajenega RF Bridge",
            "description": "Seznanjeni senzorji, ki jih upravlja vgrajeni RF Bridge."
          },
          "event_mappings": {
            "title": "Normalizacija zunanjih dogodkov",
            "description": "Preslikave, ki dogodke po meri iz Home Assistant pretvorijo v normalizirano dejavnost senzorjev."
          },
          "camera": {
            "title": "Senzorji kamer",
            "description": "Zaznave kamer, upravljane prek osrednjega postopka senzorjev."
          }
        },
        "addFromHa": "Dodaj iz Home Assistant",
        "pairRf": "Seznani RF senzor",
        "search": "Išči senzorje",
        "addMqtt": "Dodaj senzor MQTT",
        "health": {
          "healthy": "Povezava je v redu",
          "available": "Entiteta je na voljo",
          "sourceUnavailable": "Vir ni na voljo",
          "manual": "Brez samodejne povezave",
          "missingBinding": "Zahtevana povezava manjka",
          "deviceIssue": "Naprava zahteva pozornost"
        },
        "addCustom": "Dodaj senzor po meri",
        "lastActivity": "Zadnja dejavnost: {{value}}",
        "empty": {
          "noMatchesTitle": "Ni ujemajočih se senzorjev",
          "noMappings": "Trenutnim filtrom ne ustreza nobena preslikava zunanjih dogodkov.",
          "noUnmanaged": "Trenutnim filtrom ne ustreza noben zapis neupravljane dejavnosti.",
          "noMatches": "Spremenite iskanje ali filtre ali dodajte senzor za ta vir."
        },
        "subtitle": "Upravljajte identiteto senzorjev, povezave virov, sodelovanje v alarmu, cone, dejavnost in diagnostiko."
      },
      "guidedTest": {
        "setup": {
          "zones": "Cone",
          "sensors": "Senzorji",
          "phases": "Faze preizkusa",
          "name": "Ime seje",
          "duration": "Trajanje seje",
          "namePlaceholder": "Preizkus namestitve",
          "noMode": "Brez referenčnega načina",
          "session": "Nastavitev preizkusne seje",
          "mode": "Referenčni način vklopa",
          "acknowledge": "Razumem, da gre za senčni preizkus in da pravi alarm ostane izklopljen.",
          "readers": "Bralniki poverilnic",
          "notificationTarget": "Cilj obvestil",
          "credentials": "Poverilnice in bralniki",
          "actionTargets": "Cilji dejanj in sirene",
          "outputs": "Obvestila in izhodi",
          "credentialsHelp": "Izberite prave poverilnice in bralnike, ki se smejo predložiti med senčno sejo.",
          "outputsHelp": "Izberite neobvezne cilje obvestil in izhodov. Obvestila uporabljajo običajni postopek dostave. Izbran izhod se izvede šele po izrecni potrditvi in overitvi s PIN skrbnika.",
          "sessionType": "Vrsta seje",
          "presets": "Hitre prednastavitve preizkusa"
        },
        "metrics": {
          "passed": "Uspešno",
          "attention": "Zahteva pozornost",
          "total": "Izbrano",
          "progress": "Napredek",
          "credentials": "Opažene poverilnice"
        },
        "actions": {
          "pause": "Premor",
          "resume": "Nadaljuj",
          "start": "Začni preizkus",
          "finish": "Dokončaj preizkus",
          "sessions": "Preizkusne seje",
          "run": "Zaženi vodeni preizkus",
          "inaccessible": "Označi kot nedostopno",
          "needsReview": "Zahteva pregled",
          "retest": "Ponovni preizkus",
          "skip": "Preskoči",
          "sendNotification": "Pošlji preizkusno obvestilo",
          "testOutput": "Zaženi osredotočen preizkus",
          "adminPin": "PIN skrbnika",
          "liveTitle": "Osredotočen preizkus izhoda v živo",
          "rehearseDelays": "Zaženi senčno vajo zakasnitev",
          "none": "Za to sejo ni bil izbran noben cilj dejanj ali sirene.",
          "confirmOutput": "Naj zaženem osredotočen preizkus v živo za {target}? Izbrana naprava se lahko vklopi, zazvoni ali premakne. Stanje alarma se ne bo spremenilo.",
          "liveWarning": "Ta neobvezni preizkus lahko vklopi izbrano napravo. Zahteva izrecno potrditev in PIN skrbnika. RUBISE nikoli ne vklopi ali izklopi."
        },
        "tabs": {
          "reports": "Poročila",
          "session": "Preizkusna seja"
        },
        "phases": {
          "delays": "Pregled zakasnitev",
          "review": "Končni pregled",
          "walk_test": "Preizkus s hojo po senzorjih",
          "notifications": "Pregled obvestil",
          "actions": "Pregled dejanj in izhodov",
          "credentials": "Preizkus poverilnic"
        },
        "events": "Opaženi dogodki",
        "title": "Vodeni preizkus alarma",
        "session": {
          "expires": "Seja poteče {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Med to sejo ni bilo mogoče varno doseči.",
          "reviewed": "Pregledano v senčnem načinu; morda je še vedno potrebna nadzorovana potrditev v živo."
        },
        "waiting": "Čakanje na dejavnost fizičnega senzorja ...",
        "reports": {
          "empty": "Poročil o vodenih preizkusih še ni na voljo.",
          "json": "Prenesi JSON",
          "csv": "Prenesi CSV"
        },
        "shadow": {
          "title": "Senčni preizkus: pravi alarm ostane izklopljen",
          "body": "Dogodki izbranih fizičnih senzorjev in poverilnic se opazujejo brez zagona zakasnitve vstopa, sprožitve alarma, izvajanja receptov ali krmiljenja strojne opreme."
        },
        "notReady": "Preizkusa ni mogoče začeti, dokler ne uspejo preverjanja pripravljenosti.",
        "errors": {
          "acknowledge": "Pred začetkom potrdite omejitev varnosti senčnega preizkusa.",
          "popupBlocked": "Brskalnik je blokiral okno za tiskanje. Dovolite pojavna okna za Home Assistant in poskusite znova."
        },
        "phaseHelp": {
          "review": "Pred dokončanjem poročila potrdite rezultate, omejitve in nadaljnje delo.",
          "delays": "Preglejte čas vstopa in izhoda izbranega načina brez zagona odštevanja v živo.",
          "actions": "Preglejte sirene, releje, MQTT, ESPHome in izhode receptov. Ta senčna seja jih ne aktivira.",
          "notifications": "Preglejte usmerjanje in po potrebi uporabite obstoječi nadzorovani preizkus obvestil za preverjanje dostave.",
          "credentials": "Predložite odobrene poverilnice prek njihovih običajnih bralnikov. Sken se opazuje, vendar se nobeno dejanje alarma ne izvede.",
          "walk_test": "Aktivirajte vsak izbrani fizični senzor. Kontakte odprite in zaprite; senzorji gibanja potrebujejo eno aktivacijo."
        },
        "subtitle": "V nadzorovani senčni seji preverite senzorje, poverilnice, zakasnitve, obvestila in izhode.",
        "status": {
          "passed": "Uspešno",
          "needs_review": "Zahteva pregled",
          "skipped": "Preskočeno",
          "active": "Aktivno",
          "paused": "V premoru",
          "cancelled": "Preklicano",
          "expired": "Poteklo",
          "failed": "Neuspešno",
          "unavailable": "Ni na voljo",
          "denied": "Zavrnjeno",
          "waiting": "Čaka",
          "starting": "Zagon",
          "completed": "Dokončano",
          "recognized": "Prepoznano",
          "in_progress": "V teku",
          "inaccessible": "Nedostopno",
          "idle": "Ne teče"
        },
        "event": {
          "pause": "Preizkus v premoru",
          "start": "Preizkus začet",
          "resume": "Preizkus nadaljevan",
          "finish": "Preizkus dokončan",
          "cancel": "Preizkus preklican",
          "skip": "Senzor preskočen",
          "credential_observed": "Opažena poverilnica",
          "phase_result": "Rezultat faze zabeležen",
          "retest_sensor": "Ponovni preizkus senzorja začet",
          "sensor_observed": "Opažen fizični senzor",
          "needs_review": "Senzor označen za pregled",
          "observation_ignored": "Nevarno opažanje prezrto",
          "inaccessible": "Senzor označen kot nedostopen",
          "out_of_scope_sensor_observed": "Varno opažen senzor zunaj obsega"
        },
        "unknownReader": "Neznan bralnik",
        "confirm": {
          "finish": "Naj dokončam ta vodeni preizkus in ustvarim poročilo?",
          "cancel": "Naj prekličem ta vodeni preizkus? Že zbrana opažanja ostanejo v njegovem poročilu.",
          "finishIncomplete": "Izbranih senzorjev, ki so še nepopolni: {{count}}. Naj dokončam preizkus in jih zabeležim kot take, ki zahtevajo pozornost?",
          "finishIncomplete_one": "Izbran senzor, ki je še nepopoln: {{count}}. Naj dokončam preizkus in ga zabeležim kot takega, ki zahteva pozornost?",
          "finishIncomplete_two": "Izbrana senzorja, ki sta še nepopolna: {{count}}. Naj dokončam preizkus in ju zabeležim kot taka, ki zahtevata pozornost?",
          "finishIncomplete_few": "Izbrani senzorji, ki so še nepopolni: {{count}}. Naj dokončam preizkus in jih zabeležim kot take, ki zahtevajo pozornost?"
        },
        "credentials": {
          "waiting": "Predložite pravo poverilnico pri nastavljenem bralniku. Prepoznava se zabeleži, vendar se nobeno dejanje alarma ne izvede."
        },
        "presets": {
          "credentials": "Poverilnice in bralniki",
          "full_installation": "Celotna namestitev",
          "sensors": "Vsi alarmni senzorji",
          "notifications": "Samo obvestila",
          "actions": "Samo sirene in dejanja"
        },
        "sessionTypes": {
          "selected_sensors": "Izbrani senzorji",
          "selected_zones": "Izbrane cone",
          "full_installation": "Celotna namestitev",
          "failed_items_retest": "Ponovni preizkus neuspešnih elementov",
          "post_maintenance": "Preverjanje po vzdrževanju"
        },
        "delays": {
          "exit": "Zakasnitev izhoda",
          "entry": "Zakasnitev vstopa",
          "trigger": "Zakasnitev sprožitve",
          "mode": "Referenčni način",
          "noMode": "Pri ustvarjanju seje izberite referenčni način, da preizkusite njegovo časovno nastavitev."
        },
        "readiness": {
          "warningTitle": "Opozorilo o pripravljenosti",
          "session_already_active": "Seja vodenega preizkusa je že aktivna.",
          "alarm_not_disarmed": "Pred začetkom vodenega preizkusa izklopite alarm.",
          "system_restore_active": "Počakajte, da se operacija obnovitve sistema konča.",
          "rf_pairing_active": "Seznanjanje RF je aktivno in lahko vpliva na opažanja senzorjev.",
          "sos_incident_active": "Pred preizkusom razrešite aktiven dogodek SOS ali prisile.",
          "alarm_transition_or_incident_active": "Počakajte, da se aktiven prehod alarma ali dogodek konča.",
          "credential_enrollment_active": "Vpis poverilnice je aktiven in lahko vpliva na opažanja poverilnic."
        },
        "notifications": {
          "none": "Za to sejo ni bil izbran noben cilj obvestil."
        }
      },
      "mqttHealth": {
        "turnOn": "Vklopi",
        "online": "Na spletu",
        "offline": "Brez povezave",
        "silent": "Tih",
        "tamper": "Sabotaža",
        "connection": "Povezava",
        "unknown": "Neznano",
        "batteryLabel": "Baterija",
        "refresh": "Osveži",
        "signal": "Signal",
        "lastMessage": "Zadnje sporočilo",
        "state": "Stanje: {{value}}",
        "title": "Naprava MQTT",
        "recent": "Nedavna sporočila",
        "battery": "Baterija {{value}} %",
        "subscribed": "Poslušanje teme",
        "batteryLow": "Šibka baterija {{value}} %",
        "importZigbee2mqtt": "Uvozi iz Zigbee2MQTT",
        "notReported": "Naprava tega ne poroča",
        "listenFailed": "Poslušanja ni bilo mogoče začeti.",
        "listen": "Poslušaj naslednje sporočilo",
        "listening": "Poslušanje 2 minuti. Zdaj sprožite senzor.",
        "noRecent": "Ni nedavnih sporočil. Uporabite Poslušaj in nato sprožite senzor.",
        "inputOff": "Vhod senzorjev MQTT je izklopljen. Senzorji MQTT so prezrti, dokler ni vklopljen."
      }
    },
    "sensorAlerts": {
      "title": "Opozorila senzorjev",
      "rules": "Pravila",
      "addRule": "Dodaj pravilo",
      "enable": "Omogoči opozorila senzorjev",
      "enableDescription": "Pošiljaj obvestila, ko se posamezni senzorji sprožijo zunaj alarma",
      "noRules": "Nobeno pravilo ni nastavljeno. Dodajte pravilo, da prejemate opozorila posameznih senzorjev.",
      "addRuleDialog": "Dodaj pravilo opozorila senzorja",
      "editRuleDialog": "Uredi pravilo opozorila senzorja",
      "deleteRule": "Izbriši pravilo",
      "monitoring": {
        "title": "Opozorila binarnih senzorjev Home Assistant",
        "description": "Opozorila binarnih senzorjev Home Assistant vas obvestijo, ko izbrani senzorji zaznajo dejavnost, tudi ko je alarm izklopljen. Ne sprožijo alarma in ne spremenijo stanja alarma.",
        "notAlarm": "Opozorila binarnih senzorjev Home Assistant so neodvisna od vklopa alarma. Pošiljajo obvestila in dogodke, vendar ne sprožijo alarma."
      },
      "tabs": {
        "rules": "Pravila",
        "active": "Nedavna opozorila",
        "settings": "Nastavitve"
      },
      "actions": {
        "addRule": "Dodaj pravilo opozorila",
        "addMonitoringAlert": "Dodaj opozorilo binarnega senzorja Home Assistant",
        "addRuleShort": "Dodaj pravilo",
        "test": "Preizkusi",
        "edit": "Uredi",
        "delete": "Izbriši",
        "acknowledge": "Potrdi",
        "mute": "Utišaj za 1 uro",
        "muteUntilCleared": "Utišaj do zaključitve",
        "save": "Shrani",
        "cancel": "Prekliči",
        "createAlert": "Ustvari opozorilo",
        "selectSensors": "Izberi senzorje",
        "selectZones": "Izberi cone",
        "selectTargets": "Izberi cilje",
        "advancedSettings": "Napredne nastavitve",
        "saveSelection": "Shrani izbiro",
        "saveTargets": "Shrani cilje",
        "saveAdvanced": "Shrani napredne nastavitve",
        "addSensorAlert": "Dodaj pravilo opozorila",
        "refreshHelp": "Znova naloži pravila opozoril senzorjev in stanje nedavnih opozoril"
      },
      "dialog": {
        "addTitle": "Dodaj opozorilo senzorja",
        "editTitle": "Uredi opozorilo senzorja",
        "subtitle": "Pošlji obvestilo, ko izbrani senzorji ali cone postanejo aktivni. To ne sproži alarma.",
        "selectSensorsTitle": "Izberite senzorje",
        "selectTargetsTitle": "Izberite cilje obvestil",
        "advancedTitle": "Napredne nastavitve",
        "selectMonitoringSensorsTitle": "Izberite nadzorovane senzorje"
      },
      "alertTypes": {
        "default": {
          "title": "Privzeto – kakršna koli dejavnost senzorja",
          "description": "Obvesti, ko se izbrani senzorji spremenijo ali postanejo aktivni."
        },
        "activity": {
          "title": "Zaznana dejavnost",
          "description": "Za senzorje gibanja, zasedenosti, vibracij, prisotnosti in zvoka."
        },
        "opened": {
          "title": "Vrata/okno odprto",
          "description": "Za vrata, okna, vrtna vrata, garažna vrata in senzorje poštnega nabiralnika."
        },
        "leftOpen": {
          "title": "Ostalo odprto",
          "description": "Obvesti, če vrata, okno, vrtna vrata ali garažna vrata predolgo ostanejo odprta."
        },
        "safety": {
          "title": "Zaznana varnostna težava",
          "description": "Za senzorje uhajanja vode, dima, CO, plina, toplote in varnosti."
        },
        "deviceHealth": {
          "title": "Naprava zahteva pozornost",
          "description": "Za senzorje s šibko baterijo, sabotažo, težavo, nedosegljive ali zastarele senzorje."
        },
        "unavailable": {
          "title": "Senzor ni na voljo",
          "description": "Obvesti, če izbrani senzorji ostanejo nedosegljivi."
        },
        "silent": {
          "title": "Senzor predolgo molči",
          "description": "Obvesti, če izbrani senzorji predolgo niso poročali."
        },
        "custom": {
          "title": "Binarno opozorilo po meri",
          "description": "Vedenje sprožitve izberite ročno."
        }
      },
      "steps": {
        "template": "Izberite predlogo"
      },
      "fields": {
        "ruleName": "Ime pravila",
        "sensors": "Senzorji",
        "targets": "Cilji",
        "zones": "Cone",
        "eventTypes": "Vrste dogodkov",
        "onlySpecificModes": "Samo v določenih načinih",
        "notifyGroups": "Obvesti skupine",
        "notifySpecificDevices": "Obvesti določene naprave",
        "cooldown": "Premor",
        "cooldownSeconds": "Premor (sekunde)",
        "ruleEnabled": "Pravilo omogočeno",
        "sensor": "Senzor",
        "trigger": "Sprožilec",
        "duration": "Trajanje (sekunde)",
        "noActivityDuration": "Trajanje brez dejavnosti (sekunde)",
        "notificationGroups": "Skupine obvestil",
        "repeat": "Ponavljaj obvestila",
        "repeatInterval": "Interval ponavljanja",
        "notifyOnClear": "Obvesti ob prenehanju",
        "title": "Ime opozorila",
        "message": "Sporočilo po meri",
        "messagePreview": "Predogled sporočila",
        "fireEvents": "Sproži dogodke Home Assistant",
        "defaultGroup": "Privzeta skupina obvestil",
        "showAcknowledged": "Pokaži potrjena opozorila",
        "severity": "Resnost",
        "category": "Kategorija",
        "alertType": "Vrsta opozorila",
        "searchSensors": "Išči senzorje ...",
        "notify": "Obvesti",
        "summary": "Povzetek",
        "advancedOptions": "Napredne možnosti",
        "notifyWhen": "Obvesti, ko",
        "waitBeforeNotifying": "Počakaj pred obveščanjem",
        "activeStates": "Aktivna stanja",
        "clearStates": "Stanja prenehanja",
        "alarmStateCondition": "Samo kadar je alarm",
        "groups": "Skupine",
        "mobileDevices": "Mobilne naprave",
        "customEventTargets": "Cilji dogodkov po meri",
        "sendTo": "Pošlji na",
        "off": "Izklopljeno",
        "source": "Vir",
        "schedule": "Urnik",
        "searchZones": "Išči cone",
        "devices": "Naprave",
        "modeFilter": "Filter načinov",
        "searchMonitoringSensors": "Išči nadzorovane senzorje",
        "unknownBinaryClass": "Neznan binarni razred"
      },
      "types": {
        "specificSensors": "Določeni senzorji",
        "zone": "Cona"
      },
      "eventTypes": {
        "any": "Kateri koli dogodek",
        "motion": "Gibanje",
        "contact": "Kontakt (odprto/zaprto)",
        "signal": "Signal izgubljen",
        "vibration": "Vibracije",
        "smoke": "Dim",
        "co": "CO",
        "water": "Voda",
        "activity": "Dejavnost"
      },
      "categories": {
        "activity": "Dejavnost",
        "safety": "Varnost",
        "maintenance": "Vzdrževanje",
        "perimeter": "Obod",
        "deviceHealth": "Zdravje naprave",
        "custom": "Po meri"
      },
      "severity": {
        "info": "Informacija",
        "warning": "Opozorilo",
        "critical": "Kritično",
        "emergency": "Nujno"
      },
      "templates": {
        "activityDetected": {
          "title": "Zaznana dejavnost",
          "description": "Uporabite za dejavnost gibanja, zasedenosti, vibracij, zvoka ali prisotnosti."
        },
        "opened": {
          "title": "Vrata/okno odprto",
          "description": "Uporabite za vrata, okna, odprtine in garažna vrata."
        },
        "leftOpen": {
          "title": "Ostalo odprto",
          "description": "Obvesti, če vrata, okno ali odprtina nekaj časa ostanejo aktivna."
        },
        "waterLeak": {
          "title": "Uhajanje vode",
          "description": "Kritično opozorilo za senzorje uhajanja ali vlage."
        },
        "smokeFire": {
          "title": "Dim / požar",
          "description": "Nujno opozorilo za senzorje dima ali toplote."
        },
        "coGas": {
          "title": "CO / plin",
          "description": "Nujno opozorilo za senzorje ogljikovega monoksida ali plina."
        },
        "tamperDetected": {
          "title": "Zaznana sabotaža",
          "description": "Kritično opozorilo za senzorje sabotaže ali težav."
        },
        "batteryLow": {
          "title": "Šibka baterija",
          "description": "Vzdrževalno opozorilo za senzorje baterije ali težav."
        },
        "sensorUnavailable": {
          "title": "Senzor ni na voljo",
          "description": "Opozori, če binarni senzor Home Assistant ostane nedosegljiv."
        },
        "sensorSilent": {
          "title": "Senzor predolgo molči",
          "description": "Opozori, če upravljani senzor ali binarni senzor predolgo ni poročal."
        },
        "customBinary": {
          "title": "Opozorilo binarnega senzorja Home Assistant po meri",
          "description": "Ustvarite opozorilo po meri za upravljane senzorje ali entitete binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Senzor postane aktiven",
        "staysActive": "Senzor nekaj časa ostane aktiven",
        "becomesInactive": "Senzor postane neaktiven",
        "anyChange": "Senzor spremeni stanje",
        "unavailableFor": "Senzor je nedosegljiv",
        "noActivityFor": "Senzor nekaj časa ni poročal"
      },
      "durations": {
        "immediately": "Takoj",
        "seconds30": "30 sekund",
        "minute1": "1 minuta",
        "minutes5": "5 minut",
        "minutes10": "10 minut",
        "minutes30": "30 minut",
        "hour1": "1 ura",
        "hours24": "24 ur",
        "custom": "Po meri"
      },
      "summary": {
        "selectedSensor": "Izbrani senzor",
        "selectedSensors": "Izbrani senzorji",
        "noSensorsSelected": "0 izbranih",
        "noTargetsSelected": "Ni izbranih ciljev",
        "oneSensor": "1 senzor",
        "sensorCount": "Senzorjev: {{count}}",
        "sensorCount_one": "Senzor: {{count}}",
        "sensorCount_two": "Senzorja: {{count}}",
        "sensorCount_few": "Senzorji: {{count}}",
        "targetCount": "Ciljev: {{count}}",
        "targetCount_one": "Cilj: {{count}}",
        "targetCount_two": "Cilja: {{count}}",
        "targetCount_few": "Cilji: {{count}}",
        "zoneCount": "Con: {{count}}",
        "zoneCount_one": "Cona: {{count}}",
        "zoneCount_two": "Coni: {{count}}",
        "zoneCount_few": "Cone: {{count}}",
        "default": "{{sensor}} bo obvestil {{targets}}, ko zazna dejavnost.",
        "activity": "{{sensor}} bo obvestil {{targets}}, ko zazna dejavnost.",
        "opened": "{{sensor}} bo obvestil {{targets}}, ko se odpre.",
        "leftOpen": "{{sensor}} bo obvestil {{targets}}, če ostane odprt {{duration}}.",
        "safety": "{{sensor}} bo obvestil {{targets}}, ko zazna varnostno težavo.",
        "deviceHealth": "{{sensor}} bo obvestil {{targets}}, ko naprava zahteva pozornost.",
        "unavailable": "{{sensor}} bo obvestil {{targets}}, če ostane nedosegljiv.",
        "silent": "{{sensor}} bo obvestil {{targets}}, če ni poročal {{duration}}.",
        "custom": "{{sensor}} bo obvestil {{targets}} z izbranim sprožilcem.",
        "binarySensorWithSeverity": "Binarnih senzorjev: {{sensors}} -> ciljev: {{targets}} · {{severity}}",
        "managedSensorWithSeverity": "Upravljanih senzorjev: {{sensors}} -> ciljev: {{targets}} · {{severity}}",
        "zoneWithSeverity": "Con: {{sensors}} -> ciljev: {{targets}} · {{severity}}"
      },
      "conditions": {
        "always": "Vedno",
        "disarmedOnly": "Samo ko je izklopljen",
        "armedOnly": "Samo ko je vklopljen",
        "selectedStates": "Izbrana stanja alarma"
      },
      "discovery": {
        "recommended": "Priporočeni senzorji Home Assistant",
        "rubiseManaged": "Upravljani senzorji RUBISE",
        "sourceManaged": "Senzorji RF Bridge / MQTT",
        "otherBinary": "Drugi binarni senzorji Home Assistant",
        "usesDevicesDiscovery": "Odkrivanje kandidatov znova uporablja podatkovni model pogleda Naprave.",
        "custom": "Po meri",
        "recommendedManaged": "Priporočeni upravljani senzorji",
        "recommendedBinary": "Priporočeni binarni senzorji",
        "securityBinary": "Varnostni binarni senzorji",
        "deviceHealthBinary": "Binarni senzorji zdravja naprav",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entiteta HA"
      },
      "help": {
        "numericThresholds": "Za temperaturo, vlažnost, CO2 ali druge številčne pragove najprej ustvarite prag Home Assistant ali predlogo binary_sensor in jo nato dodajte tukaj.",
        "binaryOnly": "Cilji entitet Home Assistant so v tej različici omejeni na binary_sensor, vendar opozorila binarnih senzorjev Home Assistant lahko neposredno spremljajo tudi upravljane senzorje RUBISE.",
        "canAlsoTriggerAlarm": "To doda samo obvestila. Če se upravljani senzor uporablja tudi v Conah, lahko ob vklopu še vedno sproži alarm.",
        "numericSensorsUnsupported": "Številčni senzorji za opozorila binarnih senzorjev Home Assistant še niso podprti.",
        "safetyBinarySensor": "Varnostni senzorji naj običajno uporabljajo kritično ali nujno resnost.",
        "severityBehavior": "Resnost nadzira vedenje obvestil, ki ga uporabljajo izbrani cilji.",
        "notificationOnly": "Opozorila senzorjev pošiljajo samo obvestila in dogodke. Ne sprožijo alarma.",
        "rulesIntro": "Opozorila senzorjev obvestijo izbrane cilje, ko senzorji ali cone postanejo aktivni. Delujejo tudi, ko je alarm izklopljen, in nikoli ne sprožijo alarma.",
        "recentAlerts": "Nedavni sprožitvi opozoril senzorjev se prikažeta tukaj. Opozoril s tega zavihka ne dodajate ročno."
      },
      "sourceTypes": {
        "sensorRule": "Pravilo senzorja",
        "zoneRule": "Pravilo cone",
        "binaryRule": "Pravilo binarnega senzorja",
        "managedSensors": "Upravljani senzorji",
        "zones": "Cone",
        "homeAssistantBinarySensors": "Binarni senzorji Home Assistant"
      },
      "schedule": {
        "always": "Vedno aktivno",
        "scheduled": "Načrtovano",
        "disabled": "Onemogočeno",
        "from": "Aktivno od",
        "to": "Aktivno do",
        "timezone": "Čas urnika",
        "scheduledRange": "Načrtovano {{start}}–{{end}}",
        "overnightHelp": "Nočna obdobja so podprta. Na primer od 22:00 do 06:00 se začne na izbrani dan in se nadaljuje v naslednje jutro."
      },
      "zonePicker": {
        "title": "Izberite cone",
        "subtitle": "Pravila con samodejno zajemajo senzorje, ki so trenutno dodeljeni vsaki izbrani coni.",
        "sensorCount": "Senzorjev: {{count}}",
        "sensorCount_one": "Senzor: {{count}}",
        "sensorCount_two": "Senzorja: {{count}}",
        "sensorCount_few": "Senzorji: {{count}}",
        "emptyWarning": "Tej coni ni dodeljen noben senzor.",
        "emptyBadge": "Prazna cona"
      },
      "preview": {
        "willNotify": "Obvestil bo:"
      },
      "empty": {
        "noSensors": "Odkritih ni nobenih senzorjev",
        "noRulesTitle": "Še ni pravil opozoril senzorjev",
        "noRulesBody": "Ustvarite opozorila za senzorje gibanja, vrat, uhajanja, dima, baterije, sabotaže ali nedosegljive senzorje. Opozorila senzorjev pošiljajo obvestila tudi, ko je alarm izklopljen.",
        "noRules": "Nobeno pravilo opozoril binarnih senzorjev Home Assistant ni nastavljeno. Dodajte pravilo, da prejemate obvestila izbranih senzorjev tudi, ko je alarm izklopljen.",
        "noActiveAlerts": "Ni nedavnih opozoril senzorjev.",
        "noRecentAlertsTitle": "Ni nedavnih opozoril senzorjev.",
        "noRecentAlertsBody": "Ko se pravilo opozorila senzorja sproži, se tukaj prikaže s pravilom, senzorjem, resnostjo, ciljem in časom."
      },
      "status": {
        "active": "aktivno",
        "critical": "kritično",
        "acknowledged": "potrjeno"
      },
      "validation": {
        "ruleNameRequired": "Ime pravila je obvezno",
        "selectSensor": "Izberite vsaj en senzor",
        "selectZone": "Izberite vsaj eno cono",
        "selectEventType": "Izberite vsaj eno vrsto dogodka",
        "selectTarget": "Izberite vsaj en cilj obvestil",
        "invalidSchedule": "Popravite časovni razpon urnika.",
        "invalidCooldown": "Vnesite premor od 0 do 86400 sekund."
      },
      "description": "Pošiljajte obvestila izbranih senzorjev tudi, ko je alarm izklopljen.",
      "saved": "Opozorilo senzorja shranjeno.",
      "alertSent": "Preizkusno opozorilo poslano.",
      "confirmDelete": "Naj izbrišem to pravilo opozorila senzorja?",
      "sections": {
        "managed": "Upravljani senzorji",
        "binary": "Binarni senzorji Home Assistant"
      },
      "sources": {
        "managed": "Upravljani senzorji",
        "managedShort": "Upravljano",
        "binary": "Binarni senzorji Home Assistant",
        "binaryShort": "Binarni HA",
        "zone": "Cone",
        "zoneShort": "Cona"
      },
      "cooldowns": {
        "none": "Brez premora"
      },
      "alertOnly": {
        "label": "Način samo z opozorili",
        "badge": "Samo opozorila",
        "help": "Izbrane upravljane senzorje premaknite v cono samo z opozorili, ki ne sproži alarma. Lahko pošiljajo obvestila opozoril senzorjev, vendar iz te cone ne bodo sprožili glavnega alarma.",
        "zoneName": "Senzorji samo z opozorili",
        "unassignWhenUnchecked": "Če ni označeno, lahko RUBISE odstrani izbrane upravljane senzorje iz cone samo z opozorili in jih pusti nedodeljene.",
        "confirmTitle": "Naj senzorje premaknem v cono samo z opozorili?",
        "confirmMessage": "Nekateri izbrani senzorji so dodeljeni conam alarma. Premik v cono samo z opozorili jih odstrani iz teh con.",
        "confirmMove": "Premakni v cono samo z opozorili",
        "secondaryHelp": "To uporabite za senzorje, ki jih želite spremljati, ne da bi sprožali alarm."
      },
      "settings": {
        "description": "Te privzete vrednosti se uporabijo, kadar nova pravila opozoril senzorjev ne določajo lastnih ciljev, resnosti ali premora. Urniki samodejno uporabljajo čas Home Assistant. Ne vplivajo na glavni alarm.",
        "defaultGroupHelp": "Uporabljeno, kadar novo pravilo opozorila senzorja ne izbere lastnega cilja obvestil.",
        "defaultSeverity": "Privzeta resnost",
        "defaultSeverityHelp": "Uporabljeno za nova ali nedoločena pravila opozoril senzorjev. Resnost nadzira, kako obstoječi mehanizem obvestil dostavi opozorilo.",
        "defaultCooldown": "Privzeti premor",
        "defaultCooldownHelp": "Kako dolgo mora isto pravilo in isti senzor počakati, preden lahko znova obvesti.",
        "scheduleTimezoneHelp": "Uporabljeno za načrtovana okna opozoril senzorjev, vključno z nočnimi obdobji, kot je od 22:00 do 06:00.",
        "fireEventsHelp": "Ob sprožitvi opozorila senzorja odda tudi dogodek rubise_home_alarm_sensor_alert. To je samo za avtomatizacije in beleženje v Home Assistant; ne sproži alarma. Odzivi alarma, povezani s pravilom, se izvedejo ne glede na to, ali je to vklopljeno."
      },
      "sourceDescriptions": {
        "managed": "Senzorji RUBISE, ki jih upravlja alarmni sistem. Najboljše za vrata, senzorje gibanja, senzorje RF Bridge in druge nastavljene alarmne senzorje.",
        "zone": "Spremljajte vsak upravljani senzor, dodeljen izbranim conam. Senzorji, ki so v cono dodani pozneje, so samodejno vključeni.",
        "binary": "Varnostni senzorji ali senzorji prisotnosti iz Home Assistant, kot so senzorji dima, plina, uhajanja, vrat, gibanja, vibracij ali zasedenosti."
      },
      "selection": {
        "managedHelp": "Izberite enega ali več upravljanih senzorjev RUBISE za spremljanje.",
        "zoneHelp": "Izberite eno ali več con. Pravilo spremlja senzorje, ki so trenutno dodeljeni tem conam.",
        "zonesHelp": "Izberite eno ali več con. Pravilo spremlja senzorje, ki so trenutno dodeljeni tem conam.",
        "binaryHelp": "Izberite enega ali več binarnih senzorjev Home Assistant za spremljanje.",
        "missingSaved": "Shranjeni senzorji, ki zahtevajo pozornost",
        "missingSavedHelp": "Ta shranjeni senzor ni več prisoten v trenutnem katalogu kandidatov. Odznačite ga, da odstranite sklic."
      },
      "scheduleDescriptions": {
        "always": "To pravilo lahko obvešča kadar koli.",
        "scheduled": "To pravilo obvešča samo v izbranih časovnih oknih.",
        "disabled": "Pravilo je shranjeno, vendar ne bo obveščalo, dokler ga znova ne omogočite."
      },
      "errors": {
        "invalid_source": "Izberite, kaj naj to pravilo spremlja.",
        "notification_target_required": "Izberite cilj obvestil.",
        "unknown_notification_groups": "Ena od izbranih skupin obvestil ne obstaja več.",
        "unknown_notification_devices": "Ena od izbranih naprav za obvestila ne obstaja več.",
        "invalid_severity": "Izberite veljavno resnost.",
        "invalid_sensor_alert_severity": "Izberite veljavno privzeto resnost.",
        "invalid_schedule_mode": "Izberite veljaven način urnika.",
        "invalid_schedule_window": "Popravite časovni razpon urnika.",
        "scheduled_windows_required": "Dodajte okno urnika ali izberite Vedno aktivno.",
        "invalid_schedule_time": "Uporabite veljavne čase urnika v obliki HH:MM.",
        "invalid_schedule_day": "Izberite veljavne dneve urnika.",
        "invalid_cooldown": "Vnesite premor od 0 do 86400 sekund.",
        "zones_required": "Izberite vsaj eno cono.",
        "sensors_required": "Izberite vsaj en senzor.",
        "entities_required": "Izberite vsaj en binarni senzor Home Assistant.",
        "only_binary_sensor_supported": "Tukaj je mogoče uporabiti samo entitete binary_sensor Home Assistant.",
        "unknown_managed_sensors": "Eden od izbranih upravljanih senzorjev ne obstaja več.",
        "rule_not_found": "Tega pravila opozorila senzorja ni bilo mogoče najti.",
        "duplicate_rule_id": "Pravilo opozorila senzorja s tem ID že obstaja.",
        "no_enabled_notification_targets": "Noben izbrani cilj obvestil trenutno ni omogočen in pripravljen.",
        "notification_delivery_failed": "Preizkusa ni bilo mogoče dostaviti nobenemu izbranemu cilju obvestil.",
        "unknown_notification_users": "Ena od izbranih oseb ne obstaja več."
      },
      "badges": {
        "info": "Informacija",
        "warning": "Opozorilo",
        "critical": "Kritično",
        "emergency": "Nujno"
      },
      "recent": {
        "clear": "Počisti nedavna opozorila",
        "clearConfirmTitle": "Naj počistim nedavna opozorila?",
        "clearConfirmBody": "Naj počistim vir Nedavna opozorila? To počisti samo vir opozoril senzorjev. Ne izbriše zgodovine alarma ali pravil opozoril.",
        "clearSuccess": "Nedavna opozorila počiščena.",
        "retentionTitle": "Vir nedavnih opozoril",
        "retentionDescription": "Nedavna opozorila so lahek vir sprožitev opozoril senzorjev. Pomaga preveriti, katero pravilo se je nedavno sprožilo.",
        "retentionDays": "Hrani nedavna opozorila",
        "retentionDaysHelp": "Število dni za hranjenje vnosov vira opozoril senzorjev. Dovoljeno območje: od 1 do 365.",
        "maxEntries": "Največ nedavnih opozoril",
        "maxEntriesHelp": "Največje število vnosov vira opozoril senzorjev za hranjenje. Dovoljeno območje: od 10 do 1000.",
        "notAlarmHistory": "Ta vir ni zgodovina alarma ali revizijski dnevnik.",
        "invalidSettings": "Vnesite vrednosti hrambe nedavnih opozoril znotraj dovoljenega območja.",
        "timeToday": "Danes, {{time}}",
        "timeYesterday": "Včeraj, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Omogočena pravila",
          "user_disabled": "Onemogočil uporabnik",
          "needs_attention": "Zahteva pozornost / ročno popravilo",
          "temporarily_suspended": "Začasno ustavljeno"
        },
        "badges": {
          "needsAttention": "Zahteva pozornost",
          "suspended": "Začasno ustavljeno"
        },
        "openDevices": "Odpri naprave",
        "unknownDevice": "odstranjen ali onemogočen cilj",
        "blockedBy": "Blokirano zaradi odvisnosti od naprave za obvestila: {{devices}}",
        "descriptions": {
          "enabled": "Ta pravila naj bi delovala in nimajo blokade zaradi odvisnosti od odstranjene naprave.",
          "user_disabled": "Ta pravila je onemogočil skrbnik in se nikoli ne omogočijo samodejno.",
          "needs_attention": "Obnovitev ni več varna ali mogoča. Pred omogočitvijo pravila preglejte in shranite veljaven nadomestni cilj.",
          "temporarily_suspended": "Ta pravila so vklopljena, vendar zdaj ne morejo ničesar poslati. Pri vsakem piše, na kaj čaka."
        },
        "noPhone": "Nihče ne bi bil obveščen. Vklopite telefon v razdelku Naprave ali uredite pravilo in izberite, koga obvestiti."
      },
      "alertSentCount": "Preizkusno opozorilo je sprejelo ciljev: {{count}}.",
      "alertSentCount_one": "Preizkusno opozorilo je sprejel cilj: {{count}}.",
      "alertSentCount_two": "Preizkusno opozorilo sta sprejela cilja: {{count}}.",
      "alertSentCount_few": "Preizkusno opozorilo so sprejeli cilji: {{count}}.",
      "testPartial": "Preizkusno opozorilo je sprejelo ciljev: {{accepted}}; ciljev z napako: {{failed}}.",
      "testOutcomeUnknown": "Zahteva za obvestilo je potekla po pošiljanju in je bila morda vseeno dostavljena.",
      "testNotSent": "Preizkus ni poslan. To pravilo trenutno ne more dostavljati opozoril. Preverite, ali sta pravilo in Opozorila senzorjev vklopljena.",
      "testWouldNotFireNow": "Preizkus poslan. Pravo opozorilo se zdaj zaradi urnika ali filtra načinov tega pravila ne bi sprožilo.",
      "cameraChannels": "Kanali zaznave za to opozorilo",
      "deviceRules": {
        "help": "Pravila, ki jih ustvarijo upravljane naprave, na primer alarmna plošča ESPHome. Uredite jih tukaj ali na napravi.",
        "status": "Stanje",
        "empty": "Še ni pravil naprav. Upravljane naprave, ki ustvarijo lastna pravila opozoril, jih navedejo tukaj."
      },
      "reactions": {
        "runs": "Izvede: {{reactions}}"
      }
    },
    "devices": {
      "title": "Naprave",
      "mobileDevices": "Mobilne naprave",
      "manualAddedDevices": "Ročno dodane naprave",
      "customEventTargets": "Cilji dogodkov po meri",
      "alarmInputs": "Alarmni vhodi – binarni senzorji",
      "alarmInputsTab": "Alarmni vhodi",
      "actionTargets": {
        "title": "Dejanja alarma",
        "description": "Povežite luči, stikala, gumbe, skripte, scene, sirene in druge nadzorljive entitete, da se lahko Recepti odzovejo ob spremembi stanja alarma.",
        "sections": {
          "connected": "Povezane naprave za dejanja",
          "available": "Razpoložljive naprave za dejanja",
          "manual": "Ročna naprava za dejanja"
        },
        "actions": {
          "addAsActionDevice": "Dodaj kot napravo za dejanja",
          "useInRecipes": "Uporabi v Receptih",
          "addManualActionDevice": "Dodaj ročno napravo za dejanja"
        }
      },
      "rfBridgeBinarySensors": "Binarni senzorji RF-Bridge",
      "manualInput": "Ročni vnos",
      "registeredTargets": "Registrirani cilji",
      "discoveredOutputEntities": "Odkrite izhodne entitete",
      "eventEntities": "Entitete dogodkov",
      "managedDevices": "Upravljane naprave",
      "notes": {
        "mobileDevices": "Cilji Android in iPhone se odkrijejo iz storitev notify mobile_app Home Assistant. Odprtje Naprav ali Obvestil osveži ta seznam. Razpoložljivost je zgolj informativna.",
        "manualNotify": "Dodajte storitve notify, ki niso samodejno odkrite. Uporabite ime storitve, kot je prikazano v HA, na primer notify.mobile_app_phone ali mobile_app_phone.",
        "customEventTargets": "Cilje dogodkov po meri je mogoče izbrati povsod, kjer je mogoče izbrati cilj telefona, vendar dostava sproži dogodek Home Assistant namesto potisnega obvestila.",
        "rfBridgeBinarySensors": "Te senzorje upravlja RF Bridge in se samodejno spremljajo. Z Poveži kot vhod dodajte povezavo entitete za spremembe stanja v realnem času.",
        "manualInput": "Dodajte katero koli entiteto HA kot alarmni vhod – uporabno za entitete, ki niso samodejno odkrite, navidezne senzorje ali integracije po meri.",
        "registeredTargets": "Ti cilji so na voljo v Dejanjih alarma in Urnikih. Dodajte cilje po meri za entitete, ki niso samodejno odkrite.",
        "discoveredOutputs": "Samodejno odkrite luči, stikala in druge nadzorljive entitete.",
        "eventEntities": "Entitete dogodkov se sprožijo ob fizičnih dejanjih, kot so pritiski gumbov in zvonjenje zvonca. Njihovo stanje je vedno časovni žig; vsaka sprememba stanja pomeni, da se je zgodil dogodek. Dodajte jih spodaj kot Vir senzorja, da dogodke usmerite v postopek alarma."
      },
      "empty": {
        "noMobileDevices": "Še ni odkritih naprav za obvestila mobilne aplikacije.",
        "noManualDevices": "Ni dodanih ročnih naprav za obvestila.",
        "noCustomEventTargets": "Ni dodanih ciljev obvestil z dogodki po meri.",
        "noBinarySensors": "Ni najdenih združljivih binarnih senzorjev.",
        "noRegisteredTargets": "Še ni registriranih ciljev. Spodaj registrirajte entitete ali dodajte lastne.",
        "noOutputEntities": "Ni najdenih izhodnih entitet.",
        "noEventEntities": "Z odkrivanjem ni najdenih entitet dogodkov.",
        "noConnectedEventSources": "Še ni povezanih virov dogodkov. Dodajte enega s spodnjega seznama."
      },
      "actions": {
        "bindAsInput": "Poveži kot vhod",
        "scanning": "Skeniranje ...",
        "refreshMobileDevices": "Odkrij cilje obvestil",
        "manualNotifyDevice": "Ročna naprava notify",
        "customEventTarget": "Cilj dogodka po meri",
        "addAlarmInput": "Dodaj alarmni vhod",
        "customTarget": "Cilj po meri",
        "customEvent": "Dogodek po meri",
        "registerAsTarget": "Registriraj kot cilj",
        "addAsSensorSource": "Dodaj kot vir senzorja",
        "addCustomEventEntity": "Dodaj entiteto dogodka po meri"
      },
      "labels": {
        "customEvent": "Dogodek po meri",
        "registered": "Registrirano",
        "sensorSourceActive": "Vir senzorja aktiven"
      },
      "intro": {
        "title": "Povežite naprave",
        "body": "Povežite entitete Home Assistant z RUBISE Home Alarm. Naprave vam pomagajo odkriti in dodati entitete; dolgoročno upravljanje poteka v Senzorjih, Receptih in Obvestilih."
      },
      "tabs": {
        "alarmSensors": "Alarmni senzorji",
        "alarmActions": "Dejanja alarma",
        "eventSources": "Viri dogodkov",
        "notificationDevices": "Naprave za obvestila",
        "lifecycle": "Življenjski cikel"
      },
      "alarmSensors": {
        "title": "Alarmni senzorji",
        "description": "Povežite binarne senzorje Home Assistant, kot so vrata, okna, senzorji gibanja, senzorji dima in senzorji uhajanja, da lahko sprožijo alarm.",
        "recommendedDescription": "Priporočeni zunanji binarni senzorji Home Assistant so običajno najboljši kandidati za dodajanje kot alarmni senzorji.",
        "rubiseEntitiesDescription": "Te binarne senzorje ustvari RUBISE Home Alarm za vidnost v Home Assistant. Običajno so že povezani prek izvornega sistema in jih ni treba dodajati nazaj kot alarmnih senzorjev.",
        "sourceManagedDescription": "Te entitete izvirajo iz virov MQTT ali RF Bridge, ki jih RUBISE Home Alarm že zna upravljati prek zavihkov Senzorji, Upravitelj MQTT ali RF Bridge. Privzeto so tukaj skrite, da se izognemo podvojenim povezavam.",
        "otherDescription": "Drugi binarni senzorji se morda še vedno dajo uporabiti, vendar njihov razred naprave ni ena od običajnih vrst alarmnih senzorjev. Pred dodajanjem preverite stanje entitete.",
        "manualDescription": "Kateri koli binary_sensor Home Assistant dodajte kot alarmni vhod, če ni bil odkrit samodejno. Uporabite ID entitete natanko tako, kot je prikazan v Home Assistant.",
        "sections": {
          "connected": "Povezani alarmni senzorji",
          "recommended": "Priporočeni senzorji Home Assistant",
          "rubiseEntities": "Entitete RUBISE Home Alarm",
          "sourceManaged": "Binarni senzorji, ki jih upravlja vir",
          "mqttBinary": "Binarni senzorji MQTT",
          "rfBridgeBinary": "Binarni senzorji RF Bridge",
          "other": "Drugi binarni senzorji",
          "manual": "Ročni alarmni senzor"
        },
        "empty": {
          "noConnected": "Še ni povezanih alarmnih senzorjev Home Assistant.",
          "noRecommended": "Ni najdenih priporočenih zunanjih binarnih senzorjev.",
          "noOther": "Ni najdenih drugih binarnih senzorjev."
        },
        "actions": {
          "addAsAlarmSensor": "Dodaj kot alarmni senzor",
          "manageInSensors": "Upravljaj v Senzorjih",
          "viewInSensors": "Poglej v Senzorjih",
          "alreadyRepresented": "Že predstavljeno",
          "addManualAlarmSensor": "Dodaj ročni alarmni senzor",
          "manageInMqttManager": "Upravljaj v Upravitelju MQTT",
          "manageInRfBridge": "Upravljaj v RF Bridge"
        },
        "typesHelp": "Kaj pomenijo te vrste?"
      },
      "eventSources": {
        "title": "Viri dogodkov",
        "description": "Povežite entitete dogodkov Home Assistant, kot so gumbi, zvonci, daljinci ali enkratna dejanja, da se njihovi dogodki lahko pretvorijo v dejavnost alarmnih senzorjev.",
        "help": "Viri dogodkov se ne obnašajo kot običajni senzorji odprto/zaprto. Sprožijo se, ko se zgodi dogodek, nato pa se vrnejo v čakanje na naslednji dogodek.",
        "sections": {
          "connected": "Povezani viri dogodkov",
          "available": "Razpoložljivi viri dogodkov",
          "manual": "Ročni vir dogodkov"
        },
        "actions": {
          "addEventSource": "Dodaj vir dogodkov",
          "manageNormalization": "Upravljaj normalizacijo",
          "addManualEventSource": "Dodaj ročni vir dogodkov"
        },
        "lastLabel": "zadnji",
        "typesLabel": "vrste"
      },
      "notificationDevices": {
        "title": "Naprave za obvestila",
        "description": "Upravljajte cilje aplikacije Companion, potisnih obvestil brskalnika HTML5, entitet notify, starejših storitev in izhodov dogodkov.",
        "help": "Odkrijte cilje obvestil iz Home Assistant, nato jih preglejte in omogočite v RUBISE. Ročne storitve in izhodi dogodkov ostanejo na voljo za integracije, ki jih ni mogoče odkriti.",
        "sections": {
          "mobile": "Odkriti cilji obvestil",
          "manual": "Ročne storitve obvestil",
          "customEvents": "Cilji obvestil z dogodki po meri"
        },
        "actions": {
          "configureInNotifications": "Nastavi v Obvestilih",
          "addManualNotifyService": "Dodaj ročno storitev notify",
          "addCustomEventTarget": "Dodaj cilj dogodka po meri",
          "removeFromRubise": "Odstrani iz RUBISE",
          "restore": "Obnovi",
          "deletePermanently": "Izbriši trajno",
          "completeSetup": "Dokončaj nastavitev",
          "manage": "Upravljaj",
          "editEventTarget": "Uredi dogodek"
        },
        "lifecycle": {
          "removedTitle": "Odstranjene naprave",
          "removedDescription": "Izključeni cilji ostanejo shranjeni, da jih odkrivanje ne more znova dodati. Onemogočeni so in odklopljeni od vseh poti RUBISE.",
          "empty": "Ni odstranjenih naprav za obvestila.",
          "removedAt": "Odstranjeno: {{time}}",
          "stableId": "Stabilni ID: {{id}}",
          "notAvailable": "Ni na voljo",
          "feedback": {
            "removed": "Naprava je odstranjena iz RUBISE. Odklopljenih živih sklicev: {{count}}. Varne poti so shranjene za obnovitev.",
            "removed_one": "Naprava je odstranjena iz RUBISE. Odklopljen živ sklic: {{count}}. Varne poti so shranjene za obnovitev.",
            "removed_two": "Naprava je odstranjena iz RUBISE. Odklopljena živa sklica: {{count}}. Varne poti so shranjene za obnovitev.",
            "removed_few": "Naprava je odstranjena iz RUBISE. Odklopljeni živi sklici: {{count}}. Varne poti so shranjene za obnovitev.",
            "restored": "Naprava je obnovljena kot onemogočena. Obnovljenih varnih poti: {{restored}}; navzkrižij: {{conflicts}} in ročnih odvisnosti: {{manual}} še zahteva pregled.",
            "purged": "Nastavitev naprave je trajno izbrisana. Zgodovina dostave ostane na voljo. Začasno ustavljena pravila, ki so bila odvisna od nje, zdaj zahtevajo ročno popravilo.",
            "restoredStillOff": "Naprava je obnovljena, vendar je še vedno izklopljena, zato zaenkrat ne prejema ničesar. Vklopite jo, ko boste pripravljeni.",
            "turnOn": "Vklopi"
          },
          "dialog": {
            "title": "Naj odstranim napravo za obvestila iz RUBISE?",
            "detach": "Cilj bo onemogočen in odklopljen od vseh poti obvestil RUBISE.",
            "discovery": "Odkrivanje si bo izključitev zapomnilo in tega cilja ne bo znova dodalo ali omogočilo.",
            "homeAssistant": "Osnovna entiteta, naprava, storitev ali registracija brskalnika HTML5 v Home Assistant ne bo izbrisana.",
            "restore": "Pozneje jo lahko obnovite, vendar se bo vrnila onemogočena in brez poti."
          },
          "purgeDialog": {
            "title": "Naj to odstranjeno napravo izbrišem trajno?",
            "warning": "To trajno izbriše nastavitev naprave RUBISE, shranjene nastavitve in preglasitve predlog sporočil za to napravo. Obnovitev ni mogoča.",
            "history": "Obstoječa zgodovina dostave obvestil je ohranjena.",
            "homeAssistant": "Osnovna entiteta, naprava, storitev ali registracija brskalnika HTML5 v Home Assistant ni izbrisana.",
            "suppression": "Za cilje, ki jih je odkril Home Assistant, RUBISE ohrani samo skrito oznako zatrtja, da odkrivanje ne more znova ustvariti naprave."
          },
          "restoreDialog": {
            "title": "Naj to napravo za obvestila obnovim v RUBISE?",
            "manual": "Zaupanja vredno pooblastilo brez PIN, pooblastilo Hitrega vklopa in preklicana dejanja med izvajanjem se nikoli ne obnovijo samodejno.",
            "disabled": "Naprava se vrne onemogočena. Poti se lahko obnovijo, vendar se dostava ne nadaljuje, dokler skrbnik naprave ne omogoči."
          },
          "preview": {
            "manual": "Ročna ponovna odobritev ali trajno preklicano stanje",
            "routeCount": "Varnih povezav poti, ki jih je mogoče samodejno odklopiti ali obnoviti: {{count}}.",
            "routeCount_one": "Varna povezava poti, ki jo je mogoče samodejno odklopiti ali obnoviti: {{count}}.",
            "routeCount_two": "Varni povezavi poti, ki ju je mogoče samodejno odklopiti ali obnoviti: {{count}}.",
            "routeCount_few": "Varne povezave poti, ki jih je mogoče samodejno odklopiti ali obnoviti: {{count}}.",
            "sensorAlerts": "Pravil opozoril senzorjev, ki se lahko ustavijo ali nadaljujejo glede na uporabne omogočene cilje: {{count}}.",
            "sensorAlerts_one": "Pravilo opozorila senzorja, ki se lahko ustavi ali nadaljuje glede na uporabne omogočene cilje: {{count}}.",
            "sensorAlerts_two": "Pravili opozoril senzorjev, ki se lahko ustavita ali nadaljujeta glede na uporabne omogočene cilje: {{count}}.",
            "sensorAlerts_few": "Pravila opozoril senzorjev, ki se lahko ustavijo ali nadaljujejo glede na uporabne omogočene cilje: {{count}}.",
            "conflicts": "Poti, ki jih ni mogoče samodejno obnoviti, ker je bil njihov lastnik urejen ali izbrisan: {{count}}.",
            "conflicts_one": "Pot, ki je ni mogoče samodejno obnoviti, ker je bil njen lastnik urejen ali izbrisan: {{count}}.",
            "conflicts_two": "Poti, ki ju ni mogoče samodejno obnoviti, ker je bil njun lastnik urejen ali izbrisan: {{count}}.",
            "conflicts_few": "Poti, ki jih ni mogoče samodejno obnoviti, ker je bil njihov lastnik urejen ali izbrisan: {{count}}.",
            "automatic": "Spremembe poti, varne glede odvisnosti"
          }
        },
        "html5": {
          "status": {
            "available": "Na voljo",
            "entityMissing": "Entiteta manjka",
            "disabled": "Onemogočeno",
            "unknown": "Stanje neznano",
            "subscriptionExpired": "Naročnina potekla",
            "registrationRemoved": "Registracija odstranjena",
            "replacementAvailable": "Na voljo je zamenjava",
            "temporarilyUnavailable": "Začasno ni na voljo",
            "pendingReload": "Ponovno nalaganje poteka"
          },
          "actions": {
            "sendTest": "Pošlji preizkus",
            "recheck": "Preveri znova",
            "addTarget": "Dodaj cilj",
            "useReplacement": "Uporabi zamenjavo",
            "reload": "Znova naloži integracijo",
            "registrationReady": "Ta brskalnik sem registriral",
            "repair": "Popravi"
          },
          "repair": {
            "stepsTitle": "Koraki za obnovitev",
            "manualPath": "Ročna pot: {{path}}.",
            "chooseReplacement": "Izberite zamenjavo",
            "endpoint": "Na novo odkrita končna točka HTML5",
            "stepRegister": "Dovolite obvestila in znova registrirajte potisna obvestila brskalnika HTML5.",
            "stepOpen": "Odprite Home Assistant v brskalniku, ki naj prejema obvestila.",
            "stepRecheck": "Vrnite se sem in izberite Preveri znova. Če se pojavi nova končna točka, spodaj zamenjajte shranjeno končno točko.",
            "preserveReferences": "Zamenjava spremeni samo končno točko Home Assistant. Stabilni ID cilja RUBISE in vsi obstoječi sklici ostanejo ohranjeni.",
            "title": "Popravi cilj potisnih obvestil brskalnika"
          },
          "candidates": {
            "available": "Na voljo za dodajanje",
            "title": "Nove registracije brskalnika",
            "description": "Te končne točke HTML5 so vidne v Home Assistant, vendar niso nastavljene v RUBISE. Pred dodajanjem preglejte ime brskalnika; RUBISE lastništva nikoli ne ugiba po imenu."
          },
          "lastFailure": "Zadnja napaka pošiljanja: {{time}}",
          "feedback": {
            "rechecked": "Stanje delovanja znova preverjeno.",
            "reloaded": "HTML5 Push Notifications ponovno naloženo in stanje delovanja znova preverjeno.",
            "reloadUnavailable": "Samodejno ponovno nalaganje ni bilo na voljo. Odprite {{path}}, ga znova naložite in nato znova preverite.",
            "testAccepted": "Home Assistant je zahtevo za preizkus sprejel. To ne dokazuje, da jo je brskalnik prikazal.",
            "testConfirmed": "Brskalnik je potrdil prejem preizkusnega obvestila.",
            "testUnconfirmed": "Ponudnik potisnih obvestil Home Assistant je preizkus sprejel, vendar RUBISE v 3 sekundah ni prejel potrditve brskalnika. Preverite dovoljenja za obvestila brskalnika in OS, podatke spletnega mesta in service worker ter obravnavo HTTPS in WebSocket na povratnem posredniku.",
            "registrationReady": "Registracija brskalnika zabeležena. Znova naložite HTML5 Push Notifications in nato znova preverite za novo končno točko.",
            "replaced": "Zamenjava shranjena. Obstoječe skupine, pravila in predloge še vedno sklicujejo na isti cilj RUBISE."
          },
          "reason": {
            "available": "Home Assistant trenutno izpostavlja ta cilj potisnih obvestil brskalnika.",
            "entityMissing": "Shranjena entiteta obvestil Home Assistant trenutno ni naložena.",
            "registrationRemoved": "Prejšnje registracije brskalnika v Home Assistant ni več.",
            "disabled": "Ta entiteta obvestil je onemogočena v registru entitet Home Assistant.",
            "unknown": "RUBISE ni mogel ugotoviti trenutnega stanja delovanja tega cilja.",
            "pendingReload": "RUBISE je Home Assistant zaprosil za ponovno nalaganje HTML5 Push Notifications in čaka na uskladitev.",
            "temporarilyUnavailable": "Shranjeni cilj je začasno nedosegljiv. Njegova nastavitev in sklici so ohranjeni.",
            "replacementAvailable": "Na voljo je nova nenastavljena registracija brskalnika. Preglejte jo, preden zamenjate shranjeno končno točko.",
            "subscriptionExpired": "Naročnina brskalnika je zavrnila pošiljanje kot potekla. Znova registrirajte potisna obvestila brskalnika in nato ta cilj zamenjajte z novo končno točko."
          },
          "manualPath": "Nastavitve > Naprave in storitve > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Osebna",
            "notification_only": "Samo obvestila",
            "shared_alarm_interface": "Alarmna plošča"
          },
          "configured": "nastavljeno",
          "notConfigured": "ni nastavljeno",
          "summary": "{{profile}} · varna dejanja: {{status}}",
          "configure": "Nastavi v Upravljanju poverilnic"
        },
        "setup": {
          "assignedUser": "Dodeljen uporabnik RUBISE",
          "usageProfile": "Profil uporabe naprave",
          "pinFallback": "Dovoli rezervni PIN RUBISE",
          "testSeverity": "Resnost preizkusa",
          "sendTest": "Pošlji preizkus",
          "browserPush": "Potisna obvestila brskalnika",
          "unassigned": "Ni dodeljeno",
          "total": "Skupaj ciljev",
          "delivery": "Prejemaj opozorila RUBISE na tej napravi",
          "companionDevices": "Naprave aplikacije Companion",
          "testTitle": "Preizkusi cilj obvestil",
          "otherServices": "Druge storitve obvestil",
          "companionSecurity": "Varnost osebne naprave Companion",
          "secureApproval": "Dovoli varno odobritev naprave",
          "title": "Nastavi cilj obvestil",
          "noBrowserPush": "Noben cilj potisnih obvestil brskalnika ni nastavljen.",
          "deliveryHelp": "Ko je omogočeno, RUBISE tej napravi pošilja sporočila alarma in sistema. Izklop zaustavi opozorila, ne da bi izbrisal nastavitev.",
          "securityHelp": "Odobritev zaščitenih dejanj je občutljiva za varnost in se takoj shrani prek Upravljanja poverilnic s preverjanjem skrbnika in Zaklepa konfiguracije.",
          "effectiveMode": "Dejanski način",
          "addTarget": "Dodaj cilj",
          "transport": "Transport",
          "useDeviceDefault": "Uporabi privzeto napravo",
          "readiness": "Pripravljenost nastavitve",
          "overrideApplied": "Preglasitev glasnosti uporabljena",
          "receipt": "Stanje potrdila o prejemu",
          "testConfirmed": "Cilj je potrdil prejem preizkusnega obvestila.",
          "testAccepted": "Home Assistant je preizkus sprejel. Preverite cilj, da potrdite, da je bil prikazan.",
          "testKind": "Vrsta preizkusa",
          "testActionable": "Gumbi dejanj",
          "testPlain": "Navadno obvestilo",
          "testPlainHelp": "Preizkusi osnovno dostavo brez gumbov dejanj.",
          "testActionableHelp": "Pošlje neškodljiv gumb Odpri RUBISE. Ničesar ne vklopi, ne izklopi, ne potrdi in ne zaključi.",
          "testUnconfirmed": "Home Assistant je dokončal zahtevo za pošiljanje, vendar RUBISE ni prejel potrditve naprave. Preverite registracijo obvestil aplikacije Companion, dovoljenja in diagnostiko potisnih obvestil.",
          "essentials": "Osnove",
          "appRegistration": "Registracija aplikacije",
          "appRegistrationHelp": "Izberite čakajočo registracijo aplikacije RUBISE, prikazano na telefonu, ki ga nastavljate.",
          "selectAppRegistration": "Izberite registracijo aplikacije",
          "appRegistrationRequired": "Izberite čakajočo registracijo aplikacije RUBISE za ta cilj obvestil.",
          "saveAndVerify": "Shrani in preveri",
          "appTitle": "Nastavi aplikacijo RUBISE",
          "savingAndVerifying": "Shranjevanje in preverjanje …",
          "advancedSecurity": "Pravilnik zaščitenih dejanj",
          "readinessNotChecked": "Shranite in preverite, da preizkusite to napravo.",
          "saveFailed": "Nastavitve aplikacije Companion ni bilo mogoče shraniti.",
          "verifiedReady": "Nastavitev je shranjena in ta naprava je pripravljena.",
          "advanced": "Napredne nastavitve obvestil in varnosti",
          "verifiedAttention": "Nastavitev je shranjena, vendar eno ali več preverjanj pripravljenosti zahteva pozornost.",
          "userRequired": "Izberite dodeljenega uporabnika RUBISE za profila osebne ali skupne alarmne plošče.",
          "deliveryReadinessHelp": "Preverjanje preveri dostavo in zahteve za izbrani profil uporabe.",
          "readinessHelp": "Vsako preverjanje mora uspeti, preden lahko ta osebna naprava varno odobri zaščitena dejanja alarma.",
          "savedVerificationFailed": "Nastavitev je shranjena, vendar pripravljenosti ni bilo mogoče preveriti. Preverite povezavo in znova poskusite preverjanje.",
          "partialSave": "Varnost naprave Companion je shranjena, nastavitve obvestil pa ne. Shranjeno varnostno stanje je osveženo; preglejte napako in znova shranite.",
          "reviewStep": "Pregled",
          "previous": "Nazaj",
          "next": "Naprej",
          "identityStep": "Identiteta",
          "alertsStep": "Opozorila in varnost",
          "progressLabel": "Napredek nastavitve naprave",
          "staleConflict": "Ta nastavitev se je med urejanjem spremenila drugje. Vaš osnutek je ohranjen. Pred ponovnim shranjevanjem preglejte ta polja: {{fields}}"
        },
        "status": {
          "ready": "Pripravljeno",
          "setupRequired": "Potrebna je nastavitev",
          "needsAttention": "Zahteva pozornost"
        },
        "summary": {
          "user": "Uporabnik: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Dostava: {{status}}",
          "secureActions": "Varna dejanja: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registracije aplikacije",
          "description": "Upravljajte namestitve aplikacije RUBISE, ki so se povezale s to instanco Home Assistant. Pooblastilo registracije je ločeno od dostave na cilj obvestil.",
          "status": {
            "pending": "Čaka na nastavitev",
            "active": "Aktivno",
            "signed_out": "Odjavljeno",
            "disabled": "Onemogočeno",
            "revoked": "Preklicano"
          },
          "select": "Izberi {{name}}",
          "reportedName": "Sporočeno ime naprave: {{name}}",
          "platformVersion": "{{platform}} · aplikacija {{version}}",
          "lastSeen": "Nazadnje viden: {{time}}",
          "stableId": "ID registracije: {{id}}",
          "assignedUser": "Dodeljen uporabnik: {{user}}",
          "linkedTarget": "Cilj obvestil: {{target}}",
          "notLinked": "Ni povezano",
          "revokedAt": "Preklicano: {{time}}",
          "manageTarget": "Upravljaj cilj",
          "rename": "Preimenuj",
          "enable": "Znova omogoči",
          "disable": "Onemogoči",
          "revoke": "Prekliči",
          "selected": "Izbranih čakajočih registracij: {{count}}",
          "selected_one": "Izbrana čakajoča registracija: {{count}}",
          "selected_two": "Izbrani čakajoči registraciji: {{count}}",
          "selected_few": "Izbrane čakajoče registracije: {{count}}",
          "revokeSelected": "Prekliči izbrane",
          "empty": "Še se ni povezala nobena registracija aplikacije RUBISE.",
          "revokedTitle": "Napredno · Zgodovina registracij",
          "revokedDescription": "Preklicani zapisi so skriti na glavnem seznamu naprav in se po nastavljenem obdobju hrambe samodejno izbrišejo.",
          "noRevoked": "Nobena registracija ni bila preklicana.",
          "feedback": {
            "set_alias": "Ime registracije shranjeno.",
            "disable": "Onemogočenih registracij: {{count}}.",
            "disable_one": "Onemogočena registracija: {{count}}.",
            "disable_two": "Onemogočeni registraciji: {{count}}.",
            "disable_few": "Onemogočene registracije: {{count}}.",
            "enable": "Znova omogočenih registracij: {{count}}.",
            "enable_one": "Znova omogočena registracija: {{count}}.",
            "enable_two": "Znova omogočeni registraciji: {{count}}.",
            "enable_few": "Znova omogočene registracije: {{count}}.",
            "revoke": "Preklicanih in od RUBISE odklopljenih registracij: {{count}}.",
            "revoke_one": "Preklicana in od RUBISE odklopljena registracija: {{count}}.",
            "revoke_two": "Preklicani in od RUBISE odklopljeni registraciji: {{count}}.",
            "revoke_few": "Preklicane in od RUBISE odklopljene registracije: {{count}}.",
            "reject_takeover": "Zahteva za spremembo računa zavrnjena.",
            "approve_takeover": "Sprememba računa odobrena. Naprava mora znova dokončati nastavitev.",
            "deny_role_request": "Zahteva za vlogo zavrnjena. Obstoječa odobrena vloga je nespremenjena.",
            "approve_targetless_panel": "Alarmna plošča odobrena. Dostava obvestil ostaja nepovezana.",
            "sos_button_on": "Gumb SOS je vklopljen za ta telefon.",
            "sos_button_off": "Gumb SOS je izklopljen za ta telefon."
          },
          "manageFailed": "Spremembe registracije aplikacije ni bilo mogoče shraniti.",
          "noTarget": "RUBISE za to registracijo aplikacije še ni mogel ustvariti cilja nastavitve. Pustite aplikacijo povezano in znova poskusite Dokončaj nastavitev.",
          "renameTitle": "Preimenuj registracijo aplikacije",
          "selectTargetTitle": "Izberite cilj obvestil",
          "revokeTitle": "Naj prekličem registracij aplikacije: {{count}}?",
          "revokeTitle_one": "Naj prekličem registracijo aplikacije: {{count}}?",
          "revokeTitle_two": "Naj prekličem registraciji aplikacije: {{count}}?",
          "revokeTitle_few": "Naj prekličem registracije aplikacije: {{count}}?",
          "alias": "Vzdevek skrbnika",
          "aliasHelp": "To ime je shranjeno samo v RUBISE in se ob ponovni povezavi aplikacije ne prepiše. Pustite prazno, da se uporabi sporočeno ime naprave.",
          "selectTargetHelp": "Izberite cilj obvestil Home Assistant za {{name}}.",
          "notificationTarget": "Cilj obvestil",
          "revokeWarning": "Preklic je dokončen. Dostop RUBISE, registrirani ključi, dodelitve in čakajoče varne odobritve za izbrane registracije bodo odstranjeni.",
          "haRegistrationRemains": "RUBISE iz Home Assistant odstrani tudi napravo tega telefona in njene senzorje. Naprave Home Assistant Companion niso prizadete.",
          "confirmRevoke": "Prekliči registracijo",
          "ready": "Pripravljeno",
          "setupRequired": "Potrebna je nastavitev",
          "offline": "Brez povezave",
          "needsAttention": "Zahteva pozornost",
          "advancedDiagnostics": "Napredna diagnostika",
          "saveRetention": "Shrani nastavitve hrambe",
          "haCleanup": "Počisti naprave aplikacije Home Assistant",
          "haCleanupHelp": "Odstrani naprave in senzorje, ki so jih stare ali zamenjane prijave aplikacije RUBISE pustile v Home Assistant. Naprave Home Assistant Companion se nikoli ne dotaknejo.",
          "haCleanupConfirm": "Naj odstranim zastarelih naprav aplikacije RUBISE iz Home Assistant: {count}? {names}",
          "haCleanupNone": "V Home Assistant ni zastarelih naprav aplikacije RUBISE.",
          "haCleanupDone": "Iz Home Assistant je odstranjenih zastarelih naprav aplikacije RUBISE: {count}.",
          "signedOut": "Odjavljeno",
          "revocationReason": "Razlog: {{reason}}",
          "rejectTakeover": "Zavrni zahtevo",
          "historyPage": "Stran {{page}} od {{pages}}",
          "notificationReady": "Opozorila RUBISE pripravljena",
          "registrationHistory": "Zgodovina registracij",
          "notificationPaused": "Opozorila RUBISE zaustavljena",
          "approveTakeover": "Odobri spremembo računa",
          "rejectTakeoverTitle": "Naj zavrnem to spremembo računa?",
          "lastTrustedActivity": "Zadnja zaupanja vredna dejavnost: {{time}}",
          "approveTakeoverTitle": "Naj odobrim to spremembo računa?",
          "revokedRetention": "Hramba preklicanih zapisov (dnevi)",
          "inactiveExpiry": "Potek neaktivne registracije (dnevi)",
          "rejectTakeoverWarning": "Zahtevajoči račun ne bo prejel nobenega pooblastila. Trenutna registracija in dodelitev ostaneta nespremenjeni.",
          "retentionConfirm": "Registracij, ki so že presegle {{days}} dni neaktivnosti in bodo takoj preklicane: {{count}}. Naj uporabim ta krajši potek?",
          "retentionConfirm_one": "Registracija, ki je že presegla {{days}} dni neaktivnosti in bo takoj preklicana: {{count}}. Naj uporabim ta krajši potek?",
          "retentionConfirm_two": "Registraciji, ki sta že presegli {{days}} dni neaktivnosti in bosta takoj preklicani: {{count}}. Naj uporabim ta krajši potek?",
          "retentionConfirm_few": "Registracije, ki so že presegle {{days}} dni neaktivnosti in bodo takoj preklicane: {{count}}. Naj uporabim ta krajši potek?",
          "retentionHelp": "Čakajoče, aktivne in odjavljene naprave se prekličejo po 1–365 dneh neaktivnosti. Onemogočene naprave so izvzete. Podrobnosti preklicanih zapisov se hranijo 7–365 dni.",
          "approveTakeoverWarning": "Prejšnja dodelitev in vsak operativni ključ naprave bosta odstranjena. Nov račun Home Assistant mora dokončati nastavitev, preden prejme kakršno koli pooblastilo RUBISE.",
          "orphanedTransport": "Zamenjanega transporta mobilne aplikacije Home Assistant ni bilo mogoče samodejno izbrisati. Nima pooblastil RUBISE; med vzdrževanjem odstranite stari vnos naprave Home Assistant.",
          "takeoverPending": "Ta naprava je dne {{time}} preverila ponovno povezavo drugega uporabnika Home Assistant. Pooblastilo ni bilo preneseno. Preglejte račun in prekličite to registracijo, če je sprememba pričakovana.",
          "denyRoleRequest": "Zavrni zahtevo za vlogo",
          "effectiveRole": "Odobrena vloga: {{role}}",
          "approveWithoutNotifications": "Odobri brez obvestil",
          "roleRequestPending": "Zahtevana vloga: {{role}}. Kontrolniki alarma so zaustavljeni, dokler ta zahteva ni rešena v nastavitvi naprave.",
          "denyRoleConfirm": "Naj zavrnem zahtevo za vlogo {{role}}? Trenutna odobrena vloga in registracija naprave bosta ohranjeni.",
          "disabled": "Onemogočeno",
          "manageRegistration": "Upravljaj registracijo",
          "sosButton": {
            "title": "Gumb SOS",
            "confirm": "Ta telefon bo prikazal gumb SOS. Dolg pritisk sproži nujni primer. PIN ni potreben.",
            "limit": "V tej izdaji samo za osebne telefone.",
            "hiddenUntilOn": "Dokler SOS ni vklopljen, gumb ostane skrit."
          },
          "notifyNameConflict": "Ta registracija RUBISE in druga aplikacija na istem telefonu, običajno Home Assistant Companion, si delita ime notify Home Assistant {{service}}. Avtomatizacije, ki ga uporabljajo, lahko dosežejo napačno aplikacijo. Prekličite to registracijo, če aplikacija RUBISE ni več nameščena, ali odprite aplikacijo RUBISE, da se registrira pod svojim imenom.",
          "replacedTargetOff": "Ta telefon je prevzel obvestila od {{name}}, ki še vedno ne prejema nobenih opozoril.",
          "bringBackReplaced": "Vrni {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Naprava je aktivna",
            "help": "Obnovite to napravo, če je bila odstranjena iz RUBISE."
          },
          "target_available": {
            "label": "Home Assistant lahko doseže aplikacijo",
            "help": "Odprite aplikacijo in preverite njeno registracijo obvestil Home Assistant ter dovoljenja."
          },
          "user_assigned": {
            "label": "Dodeljen je uporabnik RUBISE",
            "help": "Izberite osebo, ki je lastnik ali uporabnik te naprave."
          },
          "personal_profile": {
            "label": "Izbran je osebni profil",
            "help": "Varna odobritev naprave zahteva osebni profil."
          },
          "target_enabled": {
            "label": "Opozorila RUBISE so omogočena",
            "help": "Vklopite Prejemaj opozorila RUBISE na tej napravi in znova shranite."
          },
          "secure_action_enabled": {
            "label": "Varna odobritev naprave je omogočena",
            "help": "Omogočite varno odobritev naprave za zaščitena dejanja alarma."
          },
          "capability_supported": {
            "label": "Overjena dejanja so podprta",
            "help": "Posodobite ali znova registrirajte aplikacijo RUBISE, da Home Assistant sporoči podporo za overjena dejanja."
          },
          "restore_reconciled": {
            "label": "Obnovljeno varnostno stanje je usklajeno",
            "help": "Po obnovitvi varnostne kopije preglejte in shranite dodelitev naprave."
          },
          "user_access": {
            "label": "Dodeljeni uporabnik trenutno ima dostop",
            "help": "Preglejte urnik dostopa in dovoljenja uporabnika."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Vrata / vrtna vrata",
          "description": "Sporoča, ali so vrata, vrtna vrata ali podoben kontaktni senzor odprti ali zaprti. Običajno sproži alarm, ko se odpre."
        },
        "window": {
          "label": "Okno",
          "description": "Sporoča, ali je kontaktni senzor okna odprt ali zaprt. Običajno sproži alarm, ko se odpre."
        },
        "opening": {
          "label": "Odprtina",
          "description": "Sporoča, ali so vrata, okno, loputa ali podobna odprtina odprta ali zaprta."
        },
        "motion": {
          "label": "Gibanje",
          "description": "Sporoča gibanje. Običajno sproži alarm, ko gibanje postane aktivno."
        },
        "occupancy": {
          "label": "Zasedenost",
          "description": "Sporoča prisotnost ali zasedenost. Običajno sproži alarm, ko prisotnost postane aktivna."
        },
        "vibration": {
          "label": "Vibracije",
          "description": "Sporoča tresenje, posege, udarce ali premikanje zaščitenega predmeta."
        },
        "smoke": {
          "label": "Dim",
          "description": "Sporoča zaznavo dima. Običajno se uporablja za varnostna opozorila in nujna obvestila."
        },
        "moisture": {
          "label": "Vlaga / uhajanje vode",
          "description": "Sporoča zaznavo vode ali vlage. Običajno se uporablja za varnostna opozorila ali odzive avtomatizacij."
        },
        "gas": {
          "label": "Plin",
          "description": "Sporoča zaznavo nevarnega plina. Običajno se uporablja za varnostna opozorila in nujna obvestila."
        },
        "carbonMonoxide": {
          "label": "Ogljikov monoksid",
          "description": "Sporoča zaznavo ogljikovega monoksida. Običajno se uporablja za varnostna opozorila in nujna obvestila."
        },
        "tamper": {
          "label": "Sabotaža",
          "description": "Sporoča, da je bil senzor ali naprava morda odprt, premaknjen ali ponarejen."
        },
        "battery": {
          "label": "Baterija",
          "description": "Sporoča šibko baterijo. Običajno je uporabno za vzdrževalna obvestila, ne kot sprožilec alarma za vlom."
        },
        "unknown": {
          "label": "Neznano",
          "description": "Entiteta ne izpostavlja prepoznanega razreda naprave. Še vedno jo lahko dodate ročno, vendar preverite, katero stanje naj velja za aktivno."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Luč",
          "description": "Lahko se vklopi/izklopi in morda podpira svetlost, barvo ali učinke."
        },
        "switch": {
          "label": "Stikalo",
          "description": "Preprosta naprava vklop/izklop, kot je rele sirene, vtičnica ali stikalo za napajanje."
        },
        "button": {
          "label": "Gumb",
          "description": "Trenutno dejanje, kot so ponovni zagon, impulz, preizkus ali sprožitev. Gumbi ne ostanejo vklopljeni ali izklopljeni."
        },
        "script": {
          "label": "Skript",
          "description": "Zažene skript Home Assistant. Uporabno za zapletene odzive alarma."
        },
        "scene": {
          "label": "Scena",
          "description": "Aktivira shranjeno sceno Home Assistant."
        },
        "siren": {
          "label": "Sirena",
          "description": "Upravlja entiteto sirene, če je na voljo. Uporabno za odzive ob sprožitvi alarma."
        },
        "select": {
          "label": "Izbira",
          "description": "Napredna nadzorljiva entiteta z izbirnimi možnostmi. Uporabite samo, če razumete vedenje naprave."
        },
        "number": {
          "label": "Število",
          "description": "Napredna nadzorljiva entiteta s številčnimi vrednostmi. Uporabite samo, če razumete vedenje naprave."
        }
      },
      "badges": {
        "connected": "Povezano",
        "available": "Na voljo",
        "unavailable": "Ni na voljo",
        "unknown": "Neznano",
        "rubiseEntity": "Entiteta RUBISE",
        "sourceManaged": "Upravlja vir",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Vgrajeni RF Bridge",
        "externalRfBridge": "Zunanji RF Bridge",
        "autoDiscovered": "Samodejno"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binarni senzorji RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binarni senzorji, ki jih izpostavlja vgrajeni RF Bridge. Prikazani so samo, ko je izpostavitev binarnih senzorjev RF Bridge omogočena."
      },
      "sourceManaged": {
        "title": "Binarni senzorji, ki jih upravlja vir",
        "description": "Te entitete ustvarijo ali upravljajo viri RUBISE Home Alarm, kot sta MQTT ali RF Bridge. Privzeto so tukaj skrite, da se izognemo podvojenim povezavam.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Zunanji RF Bridge",
          "haEntity": "Entiteta HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Neznano"
        },
        "actions": {
          "manageMqtt": "Upravljaj v Upravitelju MQTT",
          "manageRfBridge": "Upravljaj v RF Bridge",
          "manageSensors": "Upravljaj v Senzorjih",
          "internalSource": "Notranji vir",
          "unknownSource": "Neznan vir"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Naj to odstranjeno entiteto trajno izbrišem iz RUBISE?",
        "homeAssistantUnchanged": "Osnovna entiteta ali naprava Home Assistant ni izbrisana.",
        "purgedFeedback": "Odstranjena entiteta je bila trajno izbrisana iz shrambe RUBISE. Lahko jo odkrijete znova, če v Home Assistant še obstaja.",
        "excludeWarning": "Naj to entiteto odstranim iz RUBISE? Njene žive povezave RUBISE bodo odklopljene in ostala bo na voljo v Odstranjenih napravah za obnovitev.",
        "purgeWarning": "To izbriše shranjeno izključitev in ni razveljavljivo. Če entiteta v Home Assistant še obstaja, jo lahko odkrivanje znova ponudi kot novega kandidata.",
        "excludedFeedback": "Entiteta je odstranjena iz RUBISE. Odklopljenih živih povezav: {{count}}.",
        "excludedFeedback_one": "Entiteta je odstranjena iz RUBISE. Odklopljena živa povezava: {{count}}.",
        "excludedFeedback_two": "Entiteta je odstranjena iz RUBISE. Odklopljeni živi povezavi: {{count}}.",
        "excludedFeedback_few": "Entiteta je odstranjena iz RUBISE. Odklopljene žive povezave: {{count}}.",
        "restoredFeedback": "Entiteta je bila vrnjena v odkrivanje. Preglejte jo in znova omogočite, preden lahko sproži poti alarma."
      },
      "lifecycle": {
        "sosUse": "Viri sprožitve SOS, ki uporabljajo ta senzor: {{count}}. Dokler je odstranjen, ne morejo sprožiti SOS, trajni izbris pa jih izbriše.",
        "recoveryUnavailable": "Shranjene nastavitve tega elementa manjkajo, zato ga ni mogoče obnoviti. Izberi »{{purge}}«, nato »{{forget}}« v razdelku »{{suppressed}}« in ga dodaj znova.",
        "views": {
          "active": "Aktivno",
          "suppressed": "Zatrto",
          "needs_attention": "Zahteva pozornost",
          "excluded": "Izključeno"
        },
        "types": {
          "action_target": "Dejanje alarma",
          "notification_target": "Cilj obvestil",
          "alarm_sensor": "Alarmni senzor",
          "event_source": "Vir dogodkov",
          "credential_reader": "Bralnik poverilnic"
        },
        "actions": {
          "enable": "Omogoči",
          "disable": "Onemogoči",
          "restore": "Obnovi",
          "purge": "Izbriši trajno",
          "forget": "Pozabi",
          "exclude": "Izključi"
        },
        "selectResource": "Izberi {{name}}",
        "selected": "Izbranih: {{count}}",
        "selected_one": "Izbran: {{count}}",
        "selected_two": "Izbrana: {{count}}",
        "selected_few": "Izbrani: {{count}}",
        "viewsLabel": "Pogledi življenjskega cikla",
        "title": "Središče življenjskega cikla",
        "previewTitle": "Preglej spremembe življenjskega cikla",
        "empty": "Noben vir se ne ujema s tem pogledom življenjskega cikla.",
        "confirm": {
          "enable": "Uporaba med izvajanjem se nadaljuje. Nespremenjene odvisnosti se nadaljujejo šele, ko je vsak zahtevani vir aktiven in omogočen.",
          "disable": "Uporaba med izvajanjem se zaustavi, vendar shranjene odvisnosti ostanejo povezane.",
          "forget": "Nagrobnik zatrtja je trajno izbrisan. Odkrivanje lahko ta vir ponudi znova.",
          "restore": "Vir je obnovljen onemogočen. Pravila, ki so odvisna od njega, ostanejo začasno ustavljena, dokler ne pritisnete Omogoči. Nespremenjena varna razmerja se obnovijo zdaj; varnostno pooblastilo še vedno zahteva ročno odobritev.",
          "purge": "Nastavitev in podatki za obnovitev so trajno odstranjeni. Ostane minimalen nagrobnik, da odkrivanje vira ne more znova ustvariti.",
          "exclude": "Vir bo onemogočen, odklopljen od žive uporabe in zatrt pri odkrivanju. Varna razmerja se ohranijo za obnovitev s preverjanjem navzkrižij."
        },
        "previewDescription": "Pregled dejanja {{action}} za {{count}} virov. Celotna serija uspe ali pa se nobena sprememba ne shrani.",
        "previewDescription_one": "Pregled dejanja {{action}} za {{count}} vir. Celotna serija uspe ali pa se nobena sprememba ne shrani.",
        "previewDescription_two": "Pregled dejanja {{action}} za {{count}} vira. Celotna serija uspe ali pa se nobena sprememba ne shrani.",
        "previewDescription_few": "Pregled dejanja {{action}} za {{count}} vire. Celotna serija uspe ali pa se nobena sprememba ne shrani.",
        "description": "Splošne vire RUBISE upravljajte na enem mestu. Viri Upravitelja ESPHome in RF Bridge ostanejo v svojih ploščah.",
        "providers": {
          "manual": "Ročno",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikacija Companion",
          "mobile_app": "Mobilna aplikacija",
          "ha_entity": "Entiteta Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Značka Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Stanje neznano",
          "runtime": "Izvajanje",
          "available": "Na voljo",
          "unavailable": "Ni na voljo"
        }
      },
      "dialogs": {
        "activeStates": "Aktivna stanja (ločena z vejicami)",
        "activeStatesHelp": "Privzeto: on",
        "addAlarmInput": "Dodaj alarmni vhod",
        "addCustomEvent": "Dodaj dogodek po meri",
        "addCustomTarget": "Dodaj cilj po meri",
        "addEvent": "Dodaj dogodek",
        "addSensorSource": "Dodaj kot vir senzorja",
        "addTarget": "Dodaj cilj",
        "bind": "Poveži",
        "bindHeading": "Poveži — {{name}}",
        "createNewSensor": "Ustvari nov senzor",
        "customEventIntro": "Dogodki po meri se prikažejo v graditelju dejanj Receptov in se sprožijo prek vodila dogodkov Home Assistant. Uporabite jih, kadar želite sprožiti lastne avtomatizacije namesto neposrednega upravljanja naprav.",
        "customEventNameHelp": "Berljiva oznaka, prikazana v izbirniku dejanj Receptov",
        "customEventTypeHelp": "Niz vrste dogodka Home Assistant, ki se sproži",
        "customEventTypes": "Vrste po meri (ločene z vejicami, neobvezno)",
        "customTargetEntityHelp": "Celoten ID entitete Home Assistant naprave",
        "customTargetNameHelp": "Privzeto prijazno ime entitete ali ID entitete",
        "displayNameHelp": "Privzeto berljiva različica imena storitve",
        "displayNameOptional": "Prikazno ime (neobvezno)",
        "displayNamePickerHelp": "Prikazano v izbirnikih ciljev obvestil",
        "enableTargetNow": "Zdaj omogoči kot cilj obvestil",
        "entityFound": "Najdeno: {{name}} — stanje: {{state}}",
        "entityFoundName": "Najdeno: {{name}}",
        "entityId": "ID entitete",
        "entityIdHelp": "Celoten ID entitete Home Assistant za uporabo kot sprožilec alarmnega vhoda",
        "entityLabel": "Entiteta",
        "entityNotFound": "Ni najdeno v Home Assistant — vseeno bo shranjeno.",
        "eventType": "Vrsta dogodka",
        "eventTypeHelp": "Vrsta dogodka Home Assistant, ki se sproži, ko ta cilj prejme obvestilo",
        "eventTypesFilter": "Filter vrst dogodkov (neobvezno – če ni izbrana nobena, sprožijo vsi dogodki)",
        "label": "Oznaka",
        "linkExistingSensor": "Poveži z obstoječim senzorjem",
        "missingEventType": "manjka vrsta dogodka",
        "notifyEntityHelp": "Izberite ali vnesite entiteto notify Home Assistant. Cilji Browser Push uporabljajo povratne klice HTML5, kadar so na voljo.",
        "notifyService": "Storitev notify",
        "notifyServiceHelp": "Uporabite ime storitve notify Home Assistant. Predpona notify. je neobvezna.",
        "outputModes": {
          "notificationMirror": "Zrcali vsako ujemajoče se obvestilo",
          "routedTarget": "Usmerjen cilj"
        },
        "payloadPresets": {
          "compact": "Kompaktno",
          "custom_fields": "Polja po meri",
          "custom_payload": "Vsebina po meri",
          "full_safe": "Polno varno",
          "standard": "Standardno"
        },
        "payloadProfiles": {
          "basicMessage": "Osnovno sporočilo",
          "customData": "Podatki po meri",
          "mobileApp": "Združljivost z mobilno aplikacijo",
          "titleMessage": "Naslov + sporočilo"
        },
        "selectSensor": "Izberi senzor",
        "sensorIdExtHelp": "Mora se končati z _ext za senzorje, vezane na entiteto",
        "sensorIdPatternHelp": "Mora ustrezati [a-z0-9_]+; priporočljiv je konec z _ext",
        "staticEventData": "Statični podatki dogodka JSON",
        "staticEventDataHelp": "Neobvezen objekt, ki se združi v sproženi dogodek Home Assistant. Primer: {\"route\":\"security\"}",
        "targetExists": "Ta cilj že obstaja. Shranjevanje bo posodobilo njegovo ime in stanje omogočenosti.",
        "targetSensor": "Ciljni senzor"
      },
      "errors": {
        "eventTypeFormat": "Vrsta dogodka lahko vsebuje samo črke, številke in podčrtaje",
        "alreadyRegistered": "Ta cilj je že registriran",
        "bindingFailed": "Povezava senzorja ni uspela",
        "entityIdRequired": "ID entitete je obvezen",
        "eventTypeRequired": "Vrsta dogodka je obvezna",
        "lifecycleFailed": "Sprememba življenjskega cikla naprave za obvestila ni uspela",
        "notifyEntityRequired": "Entiteta notify je obvezna",
        "notifyServiceRequired": "Storitev notify je obvezna",
        "selectExistingSensor": "Izberite obstoječi senzor",
        "sensorIdExists": "ID senzorja že obstaja",
        "sensorIdFormat": "ID senzorja mora ustrezati [a-z0-9_]+",
        "sensorIdRequired": "ID senzorja je obvezen",
        "sensorNameRequired": "Ime senzorja je obvezno",
        "sensorNotFound": "Senzor ni najden"
      }
    },
    "recipes": {
      "title": "Recepti",
      "alarmReactions": "Odzivi alarma",
      "inputAdapters": "Vhodni vmesniki",
      "vacationSchedules": "Urniki dopusta",
      "addAlarmAction": "Dodaj dejanje alarma",
      "editAlarmAction": "Uredi dejanje alarma",
      "addSchedule": "Dodaj urnik",
      "editSchedule": "Uredi urnik",
      "noAlarmActions": "Ni nastavljenih dejanj alarma.",
      "noSchedules": "Ni nastavljenih urnikov.",
      "noActions": "Ni dejanj",
      "test": "Preizkusi",
      "testing": "Preizkušanje ...",
      "fired": "Sproženo!",
      "vacation": {
        "title": "Urniki dopusta",
        "haTime": "Čas HA",
        "schedulerStatus": "Načrtovalnik",
        "schedulerActive": "aktiven",
        "schedulerDisabled": "onemogočen",
        "registeredSchedules": "registriranih urnikov",
        "invalidSchedulesWarning": "Neveljavnih urnikov, ki niso registrirani: {{count}}.",
        "invalidSchedulesWarning_one": "Neveljaven urnik, ki ni registriran: {{count}}.",
        "invalidSchedulesWarning_two": "Neveljavna urnika, ki nista registrirana: {{count}}.",
        "invalidSchedulesWarning_few": "Neveljavni urniki, ki niso registrirani: {{count}}.",
        "addSchedule": "Dodaj urnik dopusta",
        "editSchedule": "Uredi urnik",
        "empty": {
          "title": "Še ni urnikov dopusta.",
          "description": "Ustvarite preprost urnik, ki med vašo odsotnostjo vklopi luči ali stikala."
        },
        "name": "Ime urnika",
        "enabled": "Omogočeno",
        "manualOn": "Ročno vklopljeno",
        "manualOnHelp": "Ročni način dopusta za ta urnik. Ne onemogoči načrtovanega izvajanja.",
        "days": "Dnevi",
        "everyDay": "Vsak dan",
        "startTime": "Začetni čas",
        "endTime": "Končni čas",
        "startAction": "Začetno dejanje",
        "endActionHelp": "Končna dejanja se izvedejo samo, če ima urnik izrecno končno dejanje.",
        "test": "Preizkusi",
        "nextRun": "Naslednji",
        "nextRunNone": "Ni naslednjega zagona",
        "lastRun": "Zadnji",
        "neverRun": "Še nikoli zagnano",
        "lastResult": "Zadnji rezultat",
        "errors": {
          "scheduleFailed": "Urnik ni uspel."
        },
        "validation": {
          "nameRequired": "Ime urnika je obvezno",
          "daysRequired": "Izberite vsaj en dan",
          "invalidTime": "Vnesite veljaven čas",
          "actionRequired": "Izberite cilj dejanja in storitev"
        },
        "requireVacationMode": "Zahtevaj način Dopust",
        "requireVacationModeHelp": "Ko je omogočeno, se ta urnik izvaja samo, dokler je alarm vklopljen – dopust.",
        "status": {
          "disabled": "Onemogočeno",
          "invalid": "Neveljavno",
          "no_action": "Brez dejanja",
          "scheduled": "Načrtovano",
          "completed": "Končano"
        },
        "scope": "Obseg",
        "manualSimulation": {
          "label": "Ročna simulacija dopusta",
          "description": "Ta urnik takoj vklopi za ročno simulacijo prisotnosti ali preizkušanje. Načrtovani začetni in končni časi še vedno delujejo običajno.",
          "badge": "Ročna simulacija",
          "help": "Ta urnik dopusta izvede, kot da je trenutno aktiven. Uporabno za simulacijo prisotnosti ali preizkušanje. Načrtovani začetni in končni časi še vedno delujejo običajno.",
          "on": "Ročna simulacija vklopljena",
          "off": "Ročna simulacija izklopljena"
        },
        "onlyVacationMode": {
          "label": "Izvajaj samo v načinu Dopust",
          "description": "Ko je omogočeno, se ta urnik izvaja samo, dokler je alarm vklopljen – dopust. To izklopite, če želite, da se ista rutina prisotnosti izvaja tudi, ko način Dopust ni aktiven.",
          "badge": "Samo način Dopust"
        },
        "startActions": "Začetna dejanja",
        "endActions": "Končna dejanja",
        "actionsHelp": "Začetna dejanja se izvedejo ob začetnem času. Končna dejanja se izvedejo samo, če je nastavljen končni čas.",
        "endActionsHelp": "Končna dejanja se izvedejo ob končnem času. Pustite prazno, da RUBISE po možnosti sam izpelje varna obratna dejanja.",
        "enabledHelp": "Dovoli, da se ta urnik dopusta izvede ob načrtovanem času.",
        "enabledBadge": "Omogočeno",
        "disabledBadge": "Onemogočeno",
        "controls": "Kontrolniki",
        "scheduleControls": "Kontrolniki urnika",
        "scopeAndControl": "Obseg in nadzor",
        "browserTime": "Čas brskalnika",
        "timezoneMismatch": "Časovni pasovi se razlikujejo – časi urnika se razlagajo v času Home Assistant."
      },
      "manualOn": "Ročno VKLOPLJENO",
      "fields": {
        "label": "Oznaka",
        "triggerWhenAlarmStateIs": "Sproži, ko je stanje alarma:",
        "offTime": "Čas izklopa",
        "activeDays": "Aktivni dnevi",
        "onlyVacationMode": "Aktivno samo v načinu Dopust",
        "manualOverrideActive": "Ročna preglasitev aktivna",
        "manualOverrideHelp": "Prisili takojšnjo izvedbo dejanj vklopa ne glede na stanje alarma. Uporabno za preizkušanje.",
        "onTimeActions": "Dejanja ob času vklopa (čas izklopa samodejno obrne turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Ko se sproži opozorilo senzorja:"
      },
      "description": "Recepti izvajajo preprosta dejanja, ko alarm spremeni stanje ali ko je dosežen urnik. Lahko upravljajo luči, stikala, scene, skripte ali oddajajo dogodke za združljivost. Recepti ne nadomeščajo avtomatizacij Home Assistant; zagotavljajo pogoste bližnjice, osredotočene na alarm.",
      "tabs": {
        "alarmReactions": "Odzivi alarma",
        "actionSchedules": "Urniki dejanj",
        "vacationSchedules": "Urniki dopusta",
        "alarmScheduler": "Načrtovalnik alarma",
        "smartArmTriggers": "Sprožilci pametnega vklopa",
        "tags": "Oznake"
      },
      "help": {
        "alarmReactions": "Izvajajte dejanja, ko alarm preide v izbrano stanje, na primer sprožen, vklopljen – odsoten ali izklopljen, ali ko se sproži povezano pravilo opozorila senzorja.",
        "actionSchedules": "Izvajajte dejanja ob določenem času. Urnik lahko po želji omejite na en način alarma.",
        "vacationSchedules": "Izvajajte dejanja v slogu prisotnosti, medtem ko ste odsotni ali je aktiven način Dopust.",
        "alarmScheduler": "Samodejno vklopite alarm ob določenih časih. Načrtovani izklop je neobvezen in jo uporabljajte previdno.",
        "smartArmTriggers": "Izbrani senzorji lahko zahtevajo vklop prek običajnega postopka alarma. Pametni vklop lahko samo vklopi; alarma nikoli ne izklopi."
      },
      "actions": {
        "title": "Dejanja",
        "add": "Dodaj dejanje",
        "addReaction": "Dodaj odziv",
        "deviceAction": "Dejanje naprave",
        "deviceActionHelp": "Upravljajte znano entiteto Home Assistant, ki jo RUBISE zna neposredno obravnavati, na primer luč, stikalo, sceno, skript ali pomočnika.",
        "customEvent": "Dogodek po meri",
        "customEventHelp": "Dogodek po meri sproži dogodek Home Assistant za združljivost z avtomatizacijami ali integracijami, ki jih RUBISE ne upravlja neposredno.",
        "editorHelp": "Kadar je na voljo, izberite registriran cilj. Ročni ID entitete uporabite samo, če cilj ni na seznamu.",
        "eventType": "Vrsta dogodka",
        "eventData": "JSON podatkov dogodka",
        "eventDataHelp": "Uporabite veljaven JSON. Če podatki niso potrebni, uporabite {}.",
        "customEvents": "Dogodki po meri",
        "noTargets": "Še ni registriranih ciljev. Odprite Naprave in registrirajte cilj ali ročno vnesite ID entitete.",
        "entityId": "ID entitete",
        "state": "Stanje",
        "entityNotFound": "Entiteta ni najdena v Home Assistant",
        "selectAction": "Izberite dejanje ...",
        "service": "Storitev, na primer turn_on",
        "types": {
          "device": "Dejanje naprave",
          "homeAssistantService": "Storitev Home Assistant",
          "sceneScript": "Scena ali skript",
          "customEvent": "Dogodek po meri"
        },
        "helpers": {
          "device": "Upravljajte znano entiteto Home Assistant, ki jo RUBISE zna neposredno obravnavati, na primer luč, stikalo, sceno, skript ali pomočnika.",
          "homeAssistantService": "Pokličite storitev Home Assistant, kot so light.turn_on, switch.turn_off ali script.turn_on.",
          "sceneScript": "Aktivirajte sceno ali zaženite skript.",
          "customEvent": "Sprožite dogodek Home Assistant za združljivost z drugimi avtomatizacijami ali integracijami.",
          "eventData": "Podatki dogodka morajo biti veljaven JSON. Če podatki niso potrebni, uporabite {}.",
          "serviceData": "Neobvezni podatki storitve Home Assistant kot JSON. Če podatki niso potrebni, uporabite {}."
        },
        "editor": {
          "type": "Vrsta dejanja",
          "chooseRegisteredTarget": "Izberite registriran cilj",
          "manualEntityHelp": "To uporabite samo, če cilj ni na seznamu.",
          "noTargets": "Ni najdenih registriranih ciljev. Ročno vnesite ID entitete Home Assistant.",
          "serviceName": "Ime storitve",
          "serviceData": "JSON podatkov storitve",
          "addSuccessAction": "Dodaj dejanje ob uspehu",
          "addReactionAction": "Dodaj dejanje odziva",
          "addScheduledAction": "Dodaj načrtovano dejanje",
          "addStartAction": "Dodaj začetno dejanje",
          "addEndAction": "Dodaj končno dejanje",
          "target": "Cilj",
          "manualEntityId": "Ročni ID entitete",
          "remove": "Odstrani dejanje"
        },
        "validation": {
          "invalidJson": "Podatki dogodka morajo biti veljaven JSON. Če podatki niso potrebni, uporabite {}."
        },
        "compatibilityAcknowledge": "Razumem, da lahko to dejanje za združljivost upravlja izbrano entiteto Home Assistant.",
        "compatibilityWarning": "Napredni ročni klici storitev obidejo urejevalnik registriranih dejanj. RUBISE njihovo domeno, storitev, entiteto in podatke še vedno preveri ob izvedbi.",
        "devicesGroup": "Naprave",
        "eventOptionPrefix": "[Dogodek] {{name}}"
      },
      "dialogs": {
        "addReaction": "Dodaj odziv alarma",
        "editReaction": "Uredi odziv alarma",
        "reactionSubtitle": "Pošlji dejanje Home Assistant, ko nastopijo izbrana stanja alarma ali se sproži povezano opozorilo senzorja.",
        "triggerHelp": "Izberite, katera stanja alarma bodo zagnala ta odziv. Primer: Sprožen prižge luči, ko se alarm sproži.",
        "actionScheduleSubtitle": "Izvajajte dejanja ob določenem času. Urnik lahko po želji omejite na en način alarma.",
        "vacationSubtitle": "Izvajajte dejanja v slogu prisotnosti, medtem ko ste odsotni ali je aktiven način Dopust.",
        "alarmScheduleSubtitle": "Zahtevajte vklop ali neobvezni izklop alarma prek obstoječega postopka alarma.",
        "overnightHelp": "Nočna obdobja so podprta. Na primer od 22:00 do 06:00 se začne na izbrani dan in se nadaljuje v naslednje jutro.",
        "sensorAlertTriggerHelp": "Izberite pravila opozoril senzorjev, ki zaženejo ta odziv, ko se sprožijo, tudi če opozorila ne prejme noben telefon. Uporabite stanja alarma, pravila opozoril senzorjev ali oboje.",
        "noSensorAlertRules": "Še ni pravil opozoril senzorjev. Dodajte jih na zavihku Opozorila senzorjev."
      },
      "validation": {
        "nameRequired": "Ime je obvezno",
        "daysRequired": "Izberite vsaj en dan",
        "invalidTime": "Vnesite veljaven čas",
        "invalidJson": "Podatki dogodka morajo biti veljaven JSON. Če podatki niso potrebni, uporabite {}.",
        "triggerRequired": "Izberite vsaj eno stanje alarma ali pravilo opozorila senzorja"
      },
      "modeFilters": {
        "always": "Vedno",
        "disarmed": "Samo ko je izklopljen",
        "armedHome": "Samo ko je vklopljen – doma",
        "armedAway": "Samo ko je vklopljen – odsoten",
        "armedNight": "Samo ko je vklopljen – ponoči",
        "armedVacation": "Samo ko je vklopljen – dopust",
        "armedCustomBypass": "Samo ko je vklopljen – prilagojena izključitev"
      },
      "actionSchedules": {
        "add": "Dodaj urnik dejanj",
        "edit": "Uredi urnik dejanj",
        "modeFilter": "Omejitev načina alarma",
        "empty": {
          "title": "Še ni urnikov dejanj.",
          "description": "Dodajte urnik za izvajanje preprostih dejanj Home Assistant ob določenem času."
        },
        "startActions": "Začetna dejanja",
        "endActions": "Končna dejanja",
        "regenerateEndActions": "Znova ustvari končna dejanja",
        "regenerateConfirm": "Naj trenutna končna dejanja zamenjam z varnimi inverzi, izpeljanimi iz začetnih dejanj?",
        "endActionsHelp": "Končna dejanja se izvedejo ob končnem času v prikazanem vrstnem redu. Shranjena so neodvisno od začetne faze."
      },
      "scheduler": {
        "add": "Dodaj urnik alarma",
        "edit": "Uredi urnik alarma",
        "alarmAction": "Dejanje alarma",
        "time": "Čas",
        "timezone": "Časovni pas",
        "allowDisarm": "Dovoli temu urniku izklop alarma",
        "allowDisarmHelp": "Načrtovani izklop lahko zmanjša varnost. Omogočite jo samo za zaupanja vredne rutine.",
        "disarmWarning": "Načrtovani izklop lahko zmanjša varnost. Uporabite samo za zaupanja vredne rutine.",
        "disarmBadge": "Načrtovani izklop",
        "successActions": "Dejanja po uspehu",
        "successActionsHelp": "Neobvezna dejanja, ki se izvedejo šele po uspehu načrtovanega dejanja alarma.",
        "empty": {
          "title": "Še ni urnikov alarma.",
          "description": "Dodajte urnik za samodejni vklop alarma."
        },
        "actions": {
          "armHome": "Vklopi – doma",
          "armAway": "Vklopi – odsoten",
          "armNight": "Vklopi – ponoči",
          "armVacation": "Vklopi – dopust",
          "armCustomBypass": "Vklopi – prilagojena izključitev",
          "disarm": "Izklopi"
        },
        "pinPolicies": {
          "backend": "Uporabi nastavitve alarma",
          "always": "Vedno zahtevaj PIN",
          "never": "Brez PIN, samo če zaledje to dovoli"
        },
        "validation": {
          "disarmRequiresConfirmation": "Pred shranjevanjem urnika izklopa omogočite potrditev načrtovanega izklopa."
        },
        "approved": "Odobreno",
        "approvalRequired": "Potrebna je odobritev",
        "reviewApprove": "Pregled in odobritev",
        "approvalConfirm": "Naj odobrim natanko ta urnik? Poznejše spremembe njegovega dejanja, časa, ponavljanja ali dejanj ob uspehu bodo odobritev preklicale. Čas samodejno sledi Home Assistant.",
        "scopedApprovalHelp": "Shranjevanje sprememb prekliče vsako prejšnjo odobritev. Skrbnik mora pregledati in odobriti natanko to dejanje, čas, ponavljanje in definicijo dejanj ob uspehu, preden ga je mogoče omogočiti. Čas urnika samodejno sledi Home Assistant."
      },
      "reactions": {
        "add": "Dodaj odziv",
        "edit": "Uredi odziv",
        "sensorAlertBadge": "Opozorilo senzorja: {{name}}",
        "ruleRemoved": "Pravilo odstranjeno"
      },
      "schedules": {
        "addActionSchedule": "Dodaj urnik dejanj",
        "addVacationSchedule": "Dodaj urnik dopusta"
      },
      "smartArm": {
        "add": "Dodaj sprožilec pametnega vklopa",
        "enableFeature": "Omogoči sprožilce pametnega vklopa",
        "globalStatus": "Pametni vklop",
        "enabled": "Omogočeno",
        "disabled": "Onemogočeno",
        "invalid": "Neveljavno",
        "rulesConfigured": "nastavljenih pravil",
        "conditions": "Pogoji",
        "cooldown": "Premor {{seconds}} s",
        "oncePerWindow": "Enkrat na okno urnika",
        "delay": "zakasnitev v teku",
        "lastResult": "Zadnji rezultat",
        "lastOk": "Pripravljeno za vklop",
        "test": "Preizkusi",
        "testWouldRun": "Preizkus bi zahteval vklop",
        "testWouldNotRun": "Preizkus se ne bi izvedel",
        "sourceUnknown": "Neznan vir",
        "safetyNote": "Sprožilci pametnega vklopa zahtevajo vklop samo prek obstoječega postopka alarma. Ne morejo izklopiti, obiti pravil PIN ali neposredno spremeniti stanja alarma.",
        "armOnlyWarning": "Pametni vklop je samo za vklop. Za izklop po uri uporabite Načrtovalnik alarma in tam ohranite izklop kot izbirno možnost.",
        "empty": {
          "title": "Še ni sprožilcev pametnega vklopa.",
          "description": "Dodajte sprožilec, da zaupanja vreden senzor zahteva vklop, ko so izpolnjeni pravi pogoji."
        },
        "pending": {
          "title": "Pametni vklop čaka",
          "runsAt": "se izvede ob",
          "cancel": "Prekliči čakajoči vklop"
        },
        "dialog": {
          "add": "Dodaj sprožilec pametnega vklopa",
          "edit": "Uredi sprožilec pametnega vklopa",
          "subtitle": "Izberite senzor, sprožilec, dejanje vklopa, urnik in zaščitne ukrepe. Ta funkcija zahteva samo vklop."
        },
        "templates": {
          "title": "Začetne predloge",
          "leave_house": {
            "title": "Odhod od doma",
            "description": "Za zahtevo Vklopi – odsoten uporabite končni izhod, vrtna vrata ali zunanja vrata."
          },
          "bedtime": {
            "title": "Čas za spanje",
            "description": "Za zahtevo Vklopi – ponoči zvečer uporabite senzor na hodniku ali v spalnici."
          },
          "manual_sensor": {
            "title": "Senzor po meri",
            "description": "Začnite s preprosto zahtevo za vklop na podlagi senzorja."
          },
          "area_protection": {
            "title": "Zaščita območja",
            "description": "Uporabite senzor območja za zahtevo vklopa izbranega načina po zakasnitvi v teku."
          }
        },
        "sections": {
          "source": "Vir",
          "trigger": "Sprožilec",
          "action": "Zahteva za vklop",
          "schedule": "Urnik",
          "conditions": "Zaščitni ukrepi"
        },
        "fields": {
          "name": "Ime sprožilca",
          "enabledHelp": "Onemogočeni sprožilci pametnega vklopa ostanejo shranjeni, vendar ne zahtevajo vklopa.",
          "manualEntity": "Ročni ID entitete Home Assistant",
          "durationSeconds": "Trajanje v sekundah",
          "windowSeconds": "Sekunde okna zapiranja",
          "delaySeconds": "Sekunde zakasnitve v teku",
          "pinPolicy": "Pravilnik PIN",
          "allowCancel": "Dovoli preklic med zakasnitvijo v teku",
          "allowCancelHelp": "Če se senzor med zakasnitvijo vrne v prejšnje stanje, se čakajoči vklop prekliče. To ne velja za »Postane aktiven« in »Se odpre«, ker se gumbi in senzorji gibanja sami vrnejo v mirovanje.",
          "from": "Od",
          "to": "Do",
          "timezone": "Časovni pas",
          "blockTriggered": "Blokiraj, dokler je alarm sprožen",
          "blockTriggeredHelp": "Prepreči začetek nove zahteve za vklop med aktivnim alarmom.",
          "blockPending": "Blokiraj, dokler alarm čaka",
          "blockPendingHelp": "Prepreči kopičenje zahtev pametnega vklopa na vrh zakasnitve vstopa ali izhoda.",
          "blockSos": "Blokiraj med SOS / Prisilo",
          "blockSosHelp": "Nujni dogodki preprečijo samodejne zahteve za vklop.",
          "cooldownSeconds": "Sekunde premora",
          "disarmBlockSeconds": "Čakanje po izklopu (sekunde)",
          "disarmBlockHelp": "Senzor ne more vklopiti alarma tako kmalu po izklopu, zato ga prihod domov ne vklopi znova. 0 to izključi.",
          "oncePerWindow": "Enkrat na okno urnika",
          "oncePerWindowHelp": "Prepreči, da bi isti sprožilec med enim oknom urnika večkrat vklopil."
        },
        "sources": {
          "choose": "Izberite vir senzorja",
          "managed": "Upravljani senzorji",
          "rfBridge": "Senzorji RF Bridge",
          "binarySensors": "Binarni senzorji Home Assistant",
          "sensor": "Upravljani senzor",
          "rf_bridge_sensor": "Senzor RF Bridge",
          "ha_binary_sensor": "Binarni senzor Home Assistant",
          "service": "Vir storitve"
        },
        "sourceHelp": "Uporabite zaupanja vredne senzorje, ki predstavljajo namerno prisotnost ali odhod. Viri pametnega vklopa ne smejo biti senzorji, ki pogosto utripajo ali se sprožijo po nesreči.",
        "triggers": {
          "becomesActive": "Postane aktiven",
          "becomesInactive": "Postane neaktiven",
          "opens": "Se odpre",
          "closes": "Se zapre",
          "activeFor": "Aktiven za",
          "inactiveFor": "Neaktiven za",
          "opensThenCloses": "Se odpre, nato zapre"
        },
        "triggerHelp": "Izberite prehod senzorja, ki naj zahteva vklop. Sprožilci s trajanjem počakajo, preden ovrednotijo pogoje.",
        "pinPolicies": {
          "useAlarmSettings": "Uporabi nastavitve alarma",
          "neverRequirePin": "Brez PIN, samo če zaledje to dovoli",
          "requireConfirmation": "Zahtevaj potrditev"
        },
        "schedule": {
          "always": "Vedno aktivno",
          "scheduled": "Načrtovano",
          "disabled": "Onemogočeno"
        },
        "scheduleHelp": {
          "always": "Ta sprožilec lahko zahteva vklop kadar koli.",
          "scheduled": "Ta sprožilec zahteva vklop samo v izbranem časovnem oknu. Nočna obdobja so podprta.",
          "disabled": "Sprožilec je shranjen, vendar ne bo zahteval vklopa, dokler ga znova ne omogočite."
        },
        "validation": {
          "sourceRequired": "Izberite izvorni senzor ali vnesite entiteto binarnega senzorja Home Assistant."
        },
        "blockReasons": {
          "none": "Ni razloga za blokado",
          "disabled": "Onemogočeno",
          "global_disabled": "Pametni vklop onemogočen",
          "validation_failed": "Preverjanje ni uspelo",
          "schedule_disabled": "Urnik onemogočen",
          "outside_schedule": "Zunaj urnika",
          "alarm_state_not_allowed": "Stanje alarma ni dovoljeno",
          "alarm_triggered": "Alarm je sprožen",
          "alarm_pending": "Alarm čaka",
          "sos_active": "SOS / Prisila aktivna",
          "pending_exists": "Čaka druga zahteva pametnega vklopa",
          "cooldown_active": "Premor je aktiven",
          "already_ran_this_window": "Že izvedeno med tem oknom urnika",
          "clear_zone_active": "Zahtevana čista cona je aktivna",
          "clear_sensor_active": "Zahtevan čist senzor je aktiven",
          "required_entity_inactive": "Zahtevana entiteta je neaktivna",
          "required_entity_active": "Entiteta, ki mora biti neaktivna, je aktivna",
          "no_motion_window": "Pogoj brez gibanja ni izpolnjen",
          "presence_home": "Pogoj prisotnosti pravi, da je nekdo doma",
          "presence_away": "Pogoj prisotnosti pravi, da so vsi odsotni",
          "requires_confirmation": "Potrebna je potrditev",
          "pending_expired": "Zakasnitev se je končala, ko Home Assistant ni deloval",
          "confirmation_not_sent": "Nobenega telefona ni bilo mogoče prositi za potrditev",
          "dependency_suspended": "Začasno ustavljeno: uporabljeni senzor je bil onemogočen ali odstranjen",
          "no_matching_rule": "Ni ujemajočega pravila",
          "source_inactive": "Vir je neaktiven",
          "rule_not_found": "Pravilo ni najdeno",
          "disarm_not_supported": "Pametni vklop ne more izklopiti",
          "invalid_alarm_action": "Neveljavno dejanje vklopa",
          "source_required": "Vir je obvezen",
          "invalid_schedule": "Neveljaven urnik",
          "days_required": "Izberite vsaj en dan",
          "allowed": "Dovoljeno",
          "feature_disabled": "Pametni vklop onemogočen",
          "rule_disabled": "Pravilo onemogočeno",
          "schedule_inactive": "Zunaj urnika",
          "pending_rule_exists": "Čaka druga zahteva pametnega vklopa",
          "already_fired_this_window": "Že izvedeno med tem oknom urnika",
          "zone_not_clear": "Zahtevana čista cona je aktivna",
          "sensor_not_clear": "Zahtevan čist senzor je aktiven",
          "entity_condition_failed": "Pogoj entitete ni izpolnjen",
          "motion_recently_detected": "Pogoj nedavnega gibanja ni izpolnjen",
          "manual_disarm_block": "Blokirano po ročnem izklopu",
          "unknown_source": "Neznan vir",
          "trigger_not_matched": "Pogoj sprožilca ni ujet",
          "waiting_for_close": "Čakanje na dogodek zapiranja",
          "location_profile_disabled": "Profil odhoda telefona onemogočen",
          "location_safety_ack_required": "Potrebna je potrditev varnosti",
          "location_entity_required": "Potrebna je entiteta prisotnosti",
          "location_invalid_entity": "Neveljavna entiteta prisotnosti",
          "location_state_unsafe": "Stanje prisotnosti je neznano ali ni na voljo",
          "location_not_home_before_departure": "Entiteta pred odhodom ni bila doma",
          "location_not_away": "Entiteta ni stran od doma",
          "location_not_everyone_away": "Niso vsi izbrani odsotni",
          "location_stale": "Posodobitev prisotnosti je prestara",
          "location_condition_failed": "Pogoj ne-vklopi je aktiven",
          "location_episode_active": "Epizoda odhoda že čaka",
          "location_episode_completed": "Ta epizoda odhoda je že bila izvedena",
          "location_alarm_not_disarmed": "Alarm ni izklopljen",
          "household_home": "Nekdo je doma",
          "household_unavailable": "Prisotnost gospodinjstva ni na voljo",
          "household_unknown": "Lokacija člana gospodinjstva ni znana",
          "user_absent": "Oseba je označena kot odsotna"
        }
      },
      "locationAware": {
        "title": "Vklop ob odhodu telefona",
        "description": "Neobvezno vklopite alarm, ko izbrane entitete prisotnosti Home Assistant zapustijo Dom. To uporablja samo cono Dom v Home Assistant.",
        "globalEnabled": "Omogoči vklop ob odhodu telefona",
        "add": "Dodaj profil vklopa telefona",
        "minutes": "min odložnega časa",
        "episode": "Epizoda",
        "resetEpisode": "Ponastavi epizodo",
        "testWouldArm": "Preizkus bi zahteval vklop",
        "testWouldNotArm": "Preizkus ne bi vklopil",
        "testArmAccepted": "Preizkusni vklop sprejet",
        "testArmFailed": "Preizkusni vklop ni uspel",
        "safetyNote": "Vklop ob odhodu telefona je neobvezna in previdna. Nikoli ne izklopi, lokacije GPS shranjuje le, če je to omogočeno, in pred zahtevo za vklop preveri, ali je alarm še vedno izklopljen.",
        "armOnlyWarning": "Ta funkcija lahko samo vklopi. Nikoli ne izklopi alarma in nikoli ne obide običajnega postopka alarma.",
        "policyHelp": "Določena oseba spremlja eno izbrano osebo. Katera koli izbrana spremlja prvo izbrano entiteto, ki zapusti Dom. Vse izbrane počaka, da so vse izbrane entitete stran.",
        "noPresenceEntities": "Ni najdenih entitet person ali device_tracker. Najprej ustvarite osebo ali sledilnik naprave Home Assistant.",
        "safetyAckText": "To pazljivo preglejte, preden omogočite. Neznana ali nedostopna stanja lokacije se zaprejo varno, telefoni, ki so po ponovnem zagonu že stran, pa ne vklopijo, dokler se ne vrnejo Domov in znova odidejo.",
        "empty": {
          "title": "Še ni profilov odhoda telefona.",
          "description": "Dodajte profil, da zahtevate vklop, ko izbrani telefon ali oseba zapusti Dom."
        },
        "dialog": {
          "add": "Dodaj vklop ob odhodu telefona",
          "edit": "Uredi vklop ob odhodu telefona",
          "subtitle": "Za zahtevo vklopa po odhodu uporabite entitete person ali device_tracker Home Assistant. RUBISE vrednosti lokacije ne shranjuje."
        },
        "sections": {
          "departure": "Sprožilec odhoda",
          "armRequest": "Zahteva za vklop",
          "conditions": "Ne vklopi, ko",
          "notificationRouting": "Usmerjanje obvestil"
        },
        "fields": {
          "name": "Ime profila",
          "enabledHelp": "Onemogočeni profili ostanejo shranjeni, vendar ne zahtevajo vklopa.",
          "triggerPolicy": "Pravilnik sprožilca",
          "entities": "Entitete prisotnosti",
          "primaryEntity": "Določena oseba",
          "graceMinutes": "Minute odložnega časa",
          "recentUpdateHours": "Ure okna nedavne posodobitve",
          "requireRecentUpdate": "Zahtevaj nedavno posodobitev prisotnosti",
          "requireRecentUpdateHelp": "Blokira vklop, če se izbrane entitete prisotnosti pred kratkim niso posodobile.",
          "requireConfirmedLocation": "Pred vklopom počakaj na potrjeno lokacijo",
          "requireConfirmedLocationHelp": "Ko je izklopljeno, RUBISE vklopi ob koncu odštevanja, tudi če ta telefon ne more poslati sveže lokacije. Poročilo o prihodu domov ga še vedno prekliče.",
          "manualDisarmSuppression": "Zatri po ročnem izklopu",
          "manualDisarmSuppressionHelp": "Ko ta profil vklopi, ne bo vklopil znova, dokler se entiteta odhoda ne vrne Domov in znova odide.",
          "safetyAcknowledged": "Razumem, da lahko to vklopi alarm, ko izbrani telefoni zapustijo Dom.",
          "graceRadiusEnabled": "Pokaži diagnostično rezervo zemljevida",
          "graceRadiusDistance": "Rezerva prikaza zemljevida",
          "graceRadiusUnit": "Enota",
          "graceRadiusHelp": "Samo vizualna pomoč. O Doma ali Stran še vedno odloča stanje Home Assistant; ta rezerva nikoli ne pooblasti vklopa.",
          "behavior": "Po odložnem času odhoda",
          "targetArmMode": "Ciljni način vklopa",
          "quickArmDevice": "Naprava za obvestila Hitrega vklopa",
          "chooseNotificationDevice": "Izberite napravo za obvestila",
          "quickArmDeviceHelp": "Poziv za odhod se pošlje samo tej nastavljeni napravi za obvestila.",
          "quickArmAuthentication": "Overitev Hitrega vklopa",
          "assignedUser": "Dodeljen uporabnik RUBISE",
          "chooseUser": "Izberite uporabnika",
          "assignedUserHelp": "Zahtevano za Hitri vklop brez PIN, da je mogoče dovoljenja preveriti brez ugibanja.",
          "blockedResultRoute": "Obvesti, ko je zahteva za vklop blokirana",
          "primaryNotificationTarget": "Primarni cilj obvestil",
          "notificationGroups": "Skupine obvestil"
        },
        "policies": {
          "specificPerson": "Odide določena oseba",
          "anySelected": "Odide katera koli izbrana oseba",
          "everyoneSelected": "Vsi izbrani so stran"
        },
        "conditions": {
          "help": "Ti neobvezni zaščitni ukrepi so ločeni od sprožilca odhoda. Če pogoja ni mogoče ovrednotiti, profil ne vklopi.",
          "add": "Dodaj pogoj",
          "entity": "ID entitete",
          "operator": "Operator",
          "value": "Vrednost",
          "operators": {
            "stateEquals": "Stanje je enako",
            "stateNotEquals": "Stanje ni enako",
            "stateIn": "Stanje je eno od",
            "numericAbove": "Številčno stanje nad",
            "numericBelow": "Številčno stanje pod",
            "isUnknown": "Je neznano",
            "isUnavailable": "Ni na voljo"
          }
        },
        "validation": {
          "entityRequired": "Izberite vsaj eno osebo ali sledilnik naprave.",
          "primaryRequired": "Izberite določeno osebo za spremljanje.",
          "safetyAckRequired": "Pred omogočitvijo tega profila potrdite varnostno opombo.",
          "quickArmDeviceRequired": "Izberite napravo za obvestila, ki naj prejme poziv Hitrega vklopa.",
          "quickArmUserRequired": "Izberite uporabnika RUBISE za Hitri vklop brez PIN.",
          "quickArmNoPinAckRequired": "Pred shranjevanjem potrdite opozorilo Hitrega vklopa brez PIN.",
          "notificationTargetRequired": "Za ta profil odhoda izberite vsaj eno napravo ali skupino za obvestila."
        },
        "setupAndTest": "Nastavi in preizkusi",
        "setupPrimary": "Nastavi vklop ob odhodu telefona",
        "onboardingAction": "Dodaj profil",
        "viewSetupSteps": "Poglej korake nastavitve",
        "status": {
          "noProfiles": "Izklopljeno – ni profilov",
          "paused": "Zaustavljeno",
          "monitoring": "Spremljanih profilov: {count}"
        },
        "master": {
          "title": "Avtomatizacija odhoda telefona",
          "description": "Ko je izklopljeno, so vsi profili odhoda telefona zaustavljeni. Ročni kontrolniki alarma in shranjene nastavitve profilov so nespremenjeni."
        },
        "readiness": {
          "ready": "Pripravljeno",
          "paused": "Zaustavljeno",
          "needs_home_zone": "Zahteva pozornost",
          "needs_presence_entity": "Zahteva pozornost",
          "entity_unavailable": "Zahteva pozornost",
          "presence_stale": "Zahteva pozornost",
          "coordinates_unavailable": "Oznaka zemljevida ni na voljo",
          "invalid_profile": "Zahteva pozornost",
          "condition_error": "Blokirano",
          "blocked": "Blokirano",
          "waiting_for_departure": "Čakanje na odhod",
          "grace_active": "Odložni čas",
          "already_armed": "Preskočeno",
          "suppressed": "Zatrto",
          "needs_notification_target": "Potreben je cilj obvestil"
        },
        "readinessDescriptions": {
          "ready": "Profil ima podatke, potrebne za varno epizodo odhoda.",
          "feature_disabled": "Avtomatizacija odhoda telefona ali Pametni vklop je zaustavljen.",
          "location_profile_disabled": "Ta profil je shranjen, vendar onemogočen.",
          "needs_home_zone": "Lokacija ali polmer domače cone Home Assistant ni na voljo.",
          "needs_presence_entity": "Izberite veljavno entiteto person ali device_tracker.",
          "entity_unavailable": "Izbrana entiteta prisotnosti je neznana ali ni na voljo.",
          "presence_stale": "Izbrani telefon ali oseba ni poslala nedavne posodobitve.",
          "coordinates_unavailable": "Ta sledilnik deli samo stanje cone. Vklop ob odhodu morda še vedno deluje, vendar oznake ni mogoče prikazati.",
          "invalid_profile": "Profil ima manjkajoče ali neveljavne nastavitve.",
          "condition_error": "Pogoja Ne vklopi ni bilo mogoče ovrednotiti.",
          "location_condition_failed": "Pogoj Ne vklopi je aktiven.",
          "already_armed": "Alarm ni izklopljen, zato ne bo podana nobena samodejna zahteva za vklop.",
          "waiting_for_departure": "Profil čaka na pravi prehod iz Doma v Stran.",
          "already_away_no_episode": "Izbrana entiteta je že stran. Vrnite se Domov in znova odidite, da začnete novo epizodo odhoda.",
          "grace_active": "Odhod je zaznan in odložni čas teče.",
          "suppressed": "Zaščita ročnega izklopa zadržuje drugo samodejno zahtevo za vklop ob tem odhodu.",
          "allowed": "Trenutna preverjanja uspešna.",
          "location_not_away": "Izbrana entiteta ni stran od Doma.",
          "location_not_everyone_away": "Vsi izbrani še niso stran.",
          "location_stale": "Podatki o prisotnosti so prestari.",
          "location_alarm_not_disarmed": "Alarm ni izklopljen.",
          "paused_alarm_not_disarmed": "Osveževanje lokacije je zaustavljeno, ker alarm ni izklopljen. Preverjanja se nadaljujejo, ko je alarm izklopljen.",
          "location_grace_radius_unavailable": "Predogled rezerve zemljevida potrebuje koordinate izbranega sledilnika v živo.",
          "location_within_grace_radius": "Izbrani sledilnik je vizualno znotraj domače cone in diagnostične rezerve zemljevida.",
          "quick_arm_device_required": "Izberite napravo za obvestila, ki naj prejme poziv Hitrega vklopa.",
          "quick_arm_user_required": "Izberite uporabnika RUBISE, ki ga pooblašča ta profil Hitrega vklopa brez PIN.",
          "quick_arm_no_pin_ack_required": "Pred omogočitvijo tega profila potrdite opozorilo Hitrega vklopa brez PIN.",
          "quick_arm_prompt_failed": "RUBISE ni mogel poslati poziva Hitrega vklopa.",
          "monitor_only": "Ta profil zabeleži rezultat odhoda, vendar ne vklopi in ne pošlje poziva za dejanje.",
          "stale_departure_episode": "To dejanje Hitrega vklopa se ne ujema več s trenutno epizodo odhoda.",
          "notification_target_required": "Pred omogočitvijo tega profila izberite vsaj eno napravo ali skupino za obvestila.",
          "notification_target_unavailable": "Nastavljeni cilj obvestila o odhodu nima omogočenih naprav.",
          "diagnostic_map_margin_only": "Rezerva prikaza je samo vizualna. Stanje Doma/Stran v Home Assistant ostaja merodajno.",
          "stale_home_verification_disabled": "Preverjanje zastarelega stanja Doma je za ta profil onemogočeno.",
          "fresh_home": "Izbrani telefon ali oseba je Doma in njegova posodobitev je še sveža.",
          "stale_home": "Izbrani telefon ali oseba je še vedno Doma, vendar se pred kratkim ni posodobila.",
          "no_companion_refresh_target": "Za ta profil ni nastavljena združljiva naprava za obvestila aplikacije Companion.",
          "multiple_companion_refresh_targets": "Najden je bil več kot en združljiv cilj aplikacije Companion. Izberite en cilj obvestil.",
          "stale_home_no_refresh_target": "Posodobitev Doma je zastarela, vendar RUBISE nima združljive naprave aplikacije Companion, da bi zahteval svežo posodobitev.",
          "location_refresh_pending": "Zahteva za osvežitev lokacije že čaka na odgovor.",
          "location_refresh_cooldown": "Nedavna zahteva za osvežitev lokacije je bila že poslana. RUBISE počaka, preden vpraša znova.",
          "location_refresh_no_timely_response": "Home Assistant je ukaz za osvežitev sprejel, vendar med pravočasnim oknom odgovora ni bila opažena nobena posodobitev sledilnika.",
          "location_refresh_command_received_no_tracker_yet": "Videti je, da je telefon ukaz za osvežitev prejel, vendar Home Assistant še ni prejel sveže posodobitve sledilnika.",
          "location_refresh_phone_ack_no_tracker_update": "Videti je, da je telefon ukaz za osvežitev prejel, vendar Home Assistant pred iztekom poznega okna odgovora ni prejel sveže posodobitve sledilnika.",
          "location_refresh_no_phone_ack": "RUBISE ni mogel potrditi, da je telefon prejel ukaz za osvežitev lokacije, in opažena ni bila nobena sveža posodobitev sledilnika.",
          "location_refresh_no_response": "Pred iztekom poznega okna odgovora ni bila opažena nobena sveža posodobitev lokacije Home Assistant.",
          "location_refresh_no_response_final": "Pred iztekom poznega okna odgovora ni bila opažena nobena posodobitev sledilnika.",
          "location_refresh_request_failed": "Home Assistant je zahtevo za osvežitev lokacije Companion zavrnil.",
          "tracker_updated_after_refresh": "Home Assistant je po zahtevi za osvežitev posodobil ta sledilnik.",
          "tracker_updated_still_home": "Sledilnik se je po zahtevi za osvežitev posodobil in je še vedno Doma.",
          "tracker_updated_away": "Sledilnik se je po zahtevi za osvežitev posodobil in je Stran. Za vklop je še vedno potrebna običajna sprememba stanja iz Doma v Stran.",
          "tracker_updated_unavailable": "Sledilnik se je po zahtevi za osvežitev posodobil, vendar je neznan ali ni na voljo.",
          "home_update_not_stale": "Izbrana posodobitev Doma ni dovolj stara, da bi zahtevala preverjanje zastarelega stanja Doma.",
          "not_home": "Izbrani telefon ali oseba trenutno ni Doma.",
          "companion_location_refresh_unavailable": "Vmesnik za osvežitev lokacije Companion ni na voljo.",
          "last_update_trigger_push_notification": "Aplikacija Companion je sporočila sprožilec posodobitve lokacije s potisnim obvestilom.",
          "last_update_trigger_observed": "Senzor zadnjega sprožilca posodobitve aplikacije Companion se je po zahtevi za osvežitev spremenil.",
          "user_absent": "Zaustavljeno, medtem ko je ta oseba označena kot Odsotna. Nadaljuje se samo, ko se odsotnost konča."
        },
        "map": {
          "title": "Predogled domače cone",
          "currentHomeZone": "Trenutna domača cona",
          "radius": "Polmer: {radius} m",
          "homeZoneNeedsAttention": "Domača cona zahteva pozornost. RUBISE ne more varno uporabljati vklopa ob odhodu telefona, dokler Home Assistant nima veljavne lokacije in polmera Doma.",
          "liveLocationNote": "Lokacije v živo so prikazane samo v tem predogledu nastavitve in jih RUBISE ne shranjuje.",
          "coordinatesUnavailable": "Koordinate niso na voljo. Ta sledilnik trenutno posreduje samo stanje cone.",
          "coordinatesUnavailableShort": "Oznaka zemljevida ni na voljo: ta sledilnik posreduje samo stanje cone.",
          "lastUpdated": "Zadnja posodobitev",
          "updatedSeconds": "Posodobljeno pred {seconds} s",
          "accuracy": "Natančnost +/- {meters} m",
          "diagnosticOnly": "Zemljevid je samo diagnostičen; stanje entitete Home Assistant ostaja merodajno za avtomatizacijo.",
          "markerAvailable": "Predogled zemljevida na voljo",
          "noSelectedTrackers": "Še ni izbranih sledilnikov."
        },
        "test": {
          "safeReadiness": "Zaženi varen preizkus pripravljenosti",
          "simulateDeparture": "Simuliraj odhod",
          "noAlarmActionPerformed": "Nobeno dejanje alarma ni bilo izvedeno.",
          "wouldRequest": "Preizkus bi zahteval vklop",
          "wouldNotRequest": "Preizkus ne bi vklopil",
          "simulationComplete": "Simulacija končana",
          "simulationWouldArm": "RUBISE bi zahteval {action}"
        },
        "setup": {
          "title": "Nastavi vklop ob odhodu telefona",
          "subtitle": "RUBISE uporablja domačo cono in entitete prisotnosti Home Assistant. Ne uporablja zunanjega ponudnika zemljevidov in nikoli ne izklopi samodejno.",
          "homeBoundary": "1. Meja vašega Doma",
          "homeBoundaryIntro": "RUBISE ne ustvari lastne meje zemljevida. Uporabi središče in polmer domače cone Home Assistant, nato spremlja nastavljeno osebo ali telefon glede spremembe iz Doma v Stran.",
          "openZoneSettings": "Odpri nastavitve con Home Assistant",
          "zoneSteps": {
            "openSettings": "Odprite Nastavitve Home Assistant.",
            "openZones": "Odprite Območja, oznake in cone.",
            "selectHome": "Izberite domačo cono.",
            "adjust": "Po potrebi uredite položaj na zemljevidu, koordinate GPS ali polmer.",
            "save": "Shranite, nato se vrnite v RUBISE in osvežite ta kontrolni seznam."
          },
          "phoneTracking": "2. Nastavite sledenje lokacije telefona",
          "phoneTrackingIntro": "Za zanesljivo zaznavanje odhoda mora Home Assistant prejemati posodobitve lokacije v ozadju iz telefona.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Namestite aplikacijo Home Assistant Companion in se prijavite.",
          "iphoneAlways": "V nastavitvah iOS dovolite dostop do lokacije: Vedno.",
          "iphonePrecise": "Pustite omogočeno natančno lokacijo.",
          "androidTitle": "Android",
          "androidInstall": "Namestite aplikacijo Home Assistant Companion in se prijavite.",
          "androidAlways": "Dovolite lokacijo ves čas in pustite lokacijske storitve omogočene.",
          "androidBackground": "V aplikaciji Companion omogočite Lokacijo v ozadju in Sledenje na podlagi con.",
          "confirmTracker": "Potrdite, da se telefon prikaže v Home Assistant.",
          "mapPrivacy": "Vklop ob odhodu lahko uporablja stanje cone Doma/Stran. Natančne koordinate so potrebne samo za oznako na zemljevidu nastavitve v živo.",
          "personSetup": "3. Ustvarite ali preverite osebo Home Assistant",
          "personIntro": "Oseba Home Assistant je priporočena, kadar ima en član gospodinjstva več kot en sledilnik. Za neposredno vedenje odhoda telefona lahko izberete tudi določen device_tracker.",
          "openPeopleSettings": "Odpri nastavitve oseb Home Assistant",
          "personCaution": "Opozorilo: če oseba vključuje stacionarni sledilnik, kot sta Wi-Fi ali prisotnost usmerjevalnika, lahko Home Assistant to osebo drži Doma dlje kot sledilnik GPS telefona.",
          "createProfile": "4. Izberite, kdaj naj RUBISE zahteva vklop",
          "createProfileIntro": "Izberite slog sprožitve, ki ustreza rutini vašega gospodinjstva.",
          "specificExample": "Izbrana oseba zapusti Dom, odložni čas se izteče, nato RUBISE zahteva Vklopi – odsoten. Drugi člani gospodinjstva tega ne blokirajo, razen če so dodani kot pogoji Ne vklopi.",
          "anyExample": "Profil lahko začne prva izbrana oseba ali telefon, ki zapusti Dom.",
          "everyoneExample": "RUBISE počaka, da so vsi izbrani stran, preden začne odložni čas.",
          "anyWarning": "Katera koli izbrana oseba lahko vklopi, medtem ko je še kdo doma. Uporabljajte previdno.",
          "safetyBehavior": "5. Kaj se zgodi po odhodu telefona",
          "lifecycle": "Telefon je Doma -> telefon zapusti domačo cono Home Assistant -> odložni čas se začne -> RUBISE preveri varnostne pogoje -> RUBISE enkrat zahteva običajni vklop.",
          "graceExplanation": "Odložni čas: počaka pred vklopom, da kratek izlet iz cone ali hiter povratek Domov ne vklopi alarma. Neobvezno preverjanje zastarelega stanja Doma lahko združljiv telefon z aplikacijo Companion zaprosi za eno svežo posodobitev, vendar vklop lahko začne samo prava sprememba stanja iz Doma v Stran.",
          "alreadyArmedProtection": "Zaščita pred že vklopljenim: RUBISE samodejni vklop zahteva samo, medtem ko je alarm Izklopljeno.",
          "manualDisarmProtection": "Zaščita ročnega izklopa: po samodejnem vklopu ob odhodu ročni izklop prepreči nov poskus, dokler se oseba ne vrne Domov in znova odide.",
          "safeTest": "6. Preizkusite, preden omogočite pravi vklop",
          "realWorldTest": "Nadzorovan preizkus v resničnem svetu",
          "realSteps": {
            "enableAfterSafe": "Funkcijo omogočite šele, ko varni preizkusi uspejo.",
            "shortGrace": "Nastavite kratek začasen odložni čas, na primer 1 minuto.",
            "disarmed": "Poskrbite, da je alarm izklopljen in ga lahko običajno izklopite.",
            "leave": "Z izbranim telefonom zapustite domačo cono.",
            "confirm": "Počakajte zunaj domače cone, dokler se odložni čas ne izteče, in potrdite, da RUBISE zahteva izbrani način vklopa.",
            "disarm": "Vrnite se ali izklopite s pooblaščeno ročno poverilnico.",
            "noSecondArm": "Potrdite, da se druga samodejna zahteva za vklop ne pojavi, dokler telefon ostaja stran."
          },
          "realCaution": "Ne izvajajte pravega preizkusa odhoda, medtem ko bi lahko vklop alarma koga presenetila.",
          "troubleshooting": "7. Pogoste težave",
          "reliabilityRefresh": "Neobvezno preverjanje zastarelega stanja Doma lahko združljiv telefon z aplikacijo Companion zaprosi za eno svežo posodobitev, ko se zdi zataknjen na Doma. Odgovor na osvežitev alarma nikoli sam ne vklopi.",
          "androidPrecise": "Pustite omogočeno natančno lokacijo.",
          "androidSingleAccurate": "Omogočite senzor Single Accurate Location in se izogibajte preveč strogi zahtevi glede natančnosti.",
          "androidNotifications": "Dovolite obvestila, da lahko tihi ukaz za osvežitev lokacije doseže aplikacijo.",
          "androidBattery": "Onemogočite optimizacijo baterije za aplikacijo Home Assistant ali jo nastavite na neomejeno.",
          "androidBackgroundData": "Dovolite mobilne podatke v ozadju za aplikacijo Home Assistant.",
          "androidChecklist": "Kontrolni seznam za Android",
          "iosChecklist": "Kontrolni seznam za iPhone / iPad",
          "iosBackgroundRefresh": "Pustite omogočeno osveževanje aplikacij v ozadju, kjer je na voljo.",
          "iosNotifications": "Dovolite obvestila iz aplikacije Home Assistant.",
          "remoteAccess": "Potrdite, da oddaljeni dostop do Home Assistant deluje zunaj Wi-Fi.",
          "remoteAccessWarning": "Če posodobitve delujejo v Wi-Fi, a ne zunaj Wi-Fi, preverite zunanji URL aplikacije Companion, Home Assistant Cloud ali oddaljeni dostop, dovoljenje za mobilne podatke ter povezljivost TLS/SSL.",
          "refreshTroubleshooting": "Zakaj osvežitev morda ne deluje",
          "refreshTroubleshootingIntro": "RUBISE lahko aplikacijo Companion zaprosi za posodobitev lokacije. Telefon, operacijski sistem, omrežje in dovoljenja aplikacije lahko posodobitev še vedno zavrnejo, zakasnijo ali preskočijo. RUBISE ukrepa šele, ko Home Assistant prejme svežo stanje sledilnika.",
          "refreshTarget": "Cilj ukaza za osvežitev",
          "refreshTargetUnavailable": "Za ta profil trenutno ni razrešen noben združljiv cilj notify aplikacije Companion.",
          "refreshWatchedEntities": "Spremljan odgovor sledilnika",
          "refreshWatchedUnavailable": "Noben sledilnik z zmožnostjo osvežitve še ni razrešen.",
          "directServiceIntro": "Če želite preveriti, ali se Home Assistant Companion sam odziva, to zaženite v Home Assistant v Orodjih za razvijalce -> Storitve:",
          "directServiceAfter": "Po zagonu preverite, ali se sledilnik naprave posodobi, ali se sprožilec zadnje posodobitve Companion spremeni v Potisno obvestilo in ali telefon doseže Home Assistant zunaj Wi-Fi.",
          "directServiceNeedsProfile": "Ustvarite ali izberite profil, da ustvarite natančen klic storitve Home Assistant za njegov mobilni cilj."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon nikoli ne zapusti Doma",
            "body": "Preverite dovoljenje za lokacijo v ozadju, sledenje lokacije v aplikaciji Companion, Sledenje na podlagi con v Androidu, Vedno in Natančno lokacijo v iPhonu, izbrano entiteto in ali Home Assistant prejema posodobitve, medtem ko je telefon stran."
          },
          "markerMissing": {
            "title": "Oznaka telefona se ne prikaže na zemljevidu",
            "body": "Sledilnik morda pošilja samo imena con namesto natančnih koordinat. Vklop ob odhodu še vedno lahko uporablja stanje Doma/Stran."
          },
          "personStaysHome": {
            "title": "Oseba ostane Doma, ko telefon odide",
            "body": "Oseba morda uporablja stacionarni sledilnik, kot je Wi-Fi, Bluetooth ali prisotnost usmerjevalnika. Za vedenje odhoda, specifično za telefon, izberite neposredno device_tracker telefona."
          },
          "needsAttention": {
            "title": "Profil prikazuje Zahteva pozornost",
            "body": "Odprite podrobnosti stanja profila. RUBISE mora pokazati natančno težavo, na primer manjkajočo entiteto, nedosegljivo entiteto, zastarelo posodobitev, manjkajočo domačo cono, neveljaven pogoj ali stanje alarma, ki ni primerno."
          },
          "didNotArm": {
            "title": "Ni vklopil",
            "body": "Preverite, ali se je po zagonu RUBISE zgodil pravi prehod iz Doma v Stran, ali se je odložni čas iztekel, ali je bil alarm Izklopljeno, ali se je ujemal kakšen pogoj Ne vklopi, ali so bili podatki o lokaciji sveži in ali je izbrani način prestal običajna preverjanja vklopa."
          }
        },
        "liveMap": {
          "action": "Preizkus lokacije v živo",
          "actionShort": "Preizkus v živo",
          "openForProfile": "Odpri preizkus lokacije v živo za ta profil",
          "title": "Preizkus domače cone v živo",
          "description": "Preverite cono Dom v Home Assistant in lokacije naprav v živo, ki jih uporablja Vklop ob odhodu telefona.",
          "safetyNote": "To je samo diagnostični pogled v živo. Nikoli ne spremeni stanja alarma in RUBISE ne shranjuje zgodovine lokacij.",
          "trackedOnly": "Samo sledene naprave",
          "allLocationDevices": "Vse naprave HA z zmožnostjo lokacije",
          "deviceScope": "Obseg lokacijskih naprav",
          "homeZone": "Domača cona",
          "devices": "Naprave in stanje sledenja",
          "available": "Na voljo",
          "unavailable": "Ni na voljo",
          "needsAttention": "Zahteva pozornost",
          "radius": "Polmer",
          "sourceHomeAssistant": "Vir: Home Assistant",
          "centerConfigured": "Središče nastavljeno",
          "coordinatesHidden": "Koordinate so v diagnostiki RUBISE skrite.",
          "homeZoneNeedsAttention": "Home Assistant ni posredoval uporabne lokacije in polmera domače cone.",
          "liveDiagnosticOnly": "Samo diagnostika v živo",
          "diagnosticOnly": "Samo vizualna diagnostika. Stanje entitete Home Assistant ostaja merodajno za vklop ob odhodu.",
          "coordinatesAvailable": "Koordinate na voljo",
          "coordinatesUnavailable": "Koordinate niso na voljo",
          "mapPreviewLimited": "Predogled zemljevida omejen",
          "nativeRendererUnavailable": "Izvorni prikazovalnik zemljevida ni na voljo",
          "fallbackDiagram": "Diagram lokacije domače cone",
          "retryRenderer": "Znova poskusi prikazovalnik zemljevida",
          "copySafeDiagnostics": "Kopiraj varno diagnostiko",
          "copied": "Kopirano",
          "refreshState": "Osveži stanje v živo",
          "profileSelector": "Preizkušani profil",
          "allProfiles": "Vsi profili",
          "trackedByRubise": "Sledi RUBISE",
          "trackedByProfile": "Sledi {profile}",
          "diagnosticsOnly": "Samo diagnostika",
          "lastUpdated": "Zadnja posodobitev",
          "updatedSeconds": "Posodobljeno pred {seconds} s",
          "updatedMinutes": "Posodobljeno pred {minutes} min",
          "updatedHours": "Posodobljeno pred {hours} h",
          "updatedDays": "Posodobljeno pred {days} dnevi",
          "unknownAge": "Zadnja posodobitev neznana",
          "accuracy": "Natančnost +/- {meters} m",
          "notStored": "Lokacije v živo so prikazane samo v tem predogledu nastavitve in jih RUBISE ne shranjuje.",
          "noProfiles": "Še ni nastavljenih omogočenih profilov odhoda telefona.",
          "noEntities": "Za to izbiro ni vidnih entitet z zmožnostjo lokacije.",
          "noMarkerExplanation": "Vklop ob odhodu lahko še vedno uporablja stanje Doma/Stran, vendar oznaka v živo ni na voljo.",
          "visualOnly": "Diagnostični diagram",
          "insideVisual": "Vizualno znotraj domače cone",
          "outsideVisual": "Vizualno zunaj domače cone",
          "mapUnavailable": "Predogled zemljevida ni na voljo. Vklop ob odhodu telefona ostaja nespremenjena.",
          "diagnosticListAvailable": "Diagnostični seznam v živo je še vedno na voljo in nobeno dejanje alarma ne bo izvedeno.",
          "readinessResult": "Rezultat pripravljenosti",
          "simulationResult": "Simulacija odhoda",
          "unnamedProfile": "Neimenovan profil",
          "stale": "Zastarelo",
          "states": {
            "home": "Doma",
            "not_home": "Stran",
            "away": "Stran",
            "unknown": "Neznano",
            "unavailable": "Ni na voljo",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Zgodovinski posnetek",
          "historicalDiagnosticSnapshot": "Zgodovinski diagnostični posnetek. Stanje Home Assistant v živo ostaja merodajno.",
          "takeoverPending": "Ta naprava je dne {{time}} preverila ponovno povezavo drugega uporabnika Home Assistant. Pooblastilo ni bilo preneseno. Preglejte račun in prekličite to registracijo, če je sprememba pričakovana.",
          "orphanedTransport": "Zamenjanega transporta mobilne aplikacije Home Assistant ni bilo mogoče samodejno izbrisati. Nima pooblastil RUBISE; med vzdrževanjem odstranite stari vnos naprave Home Assistant.",
          "denyRoleRequest": "Zavrni zahtevo za vlogo",
          "roleRequestPending": "Zahtevana vloga: {{role}}. Kontrolniki alarma so zaustavljeni, dokler ta zahteva ni rešena v nastavitvi naprave.",
          "denyRoleConfirm": "Naj zavrnem zahtevo za vlogo {{role}}? Trenutna odobrena vloga in registracija naprave bosta ohranjeni."
        },
        "graceRadiusSummary": "+ {distance} {unit} rezerve zemljevida",
        "units": {
          "meters": "Metri",
          "feet": "Čevlji",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Samodejno vklopi",
          "quickArmPrompt": "Pošlji obvestilo hitrega vklopa",
          "monitorOnly": "Samo spremljanje",
          "help": "Izberite, kaj se zgodi po izteku odložnega časa odhoda in uspešnih vseh varnostnih preverjanjih."
        },
        "noNotificationDestination": "Še ni nastavljenih naprav za obvestila.",
        "quickArm": {
          "title": "Obvestilo Hitrega vklopa",
          "description": "Osebi, ki odhaja, pošljite gumb v obvestilu namesto samodejnega vklopa.",
          "requirePin": "Zahtevaj PIN",
          "noPin": "Ne zahtevaj PIN",
          "noPinWarning": "Hitri vklop brez PIN tej napravi omogoči zahtevo izbranega načina vklopa brez vnosa PIN. Uporabite samo na zaupanja vredni osebni napravi.",
          "noPinAck": "Razumem, da lahko ta zaupanja vredna naprava med trenutno epizodo odhoda zahteva ta način vklopa brez PIN."
        },
        "confirmation": {
          "title": "Potrditev vklopa",
          "description": "Izberite, kdo prejme rezultat, ko je zahteva za vklop ob odhodu uspešna ali blokirana.",
          "phoneArmingDevices": "Vsi telefoni z vklopom prek telefona",
          "initiatorOnly": "Samo naprava odhoda ali sprožitve",
          "initiatorPlusSelected": "Naprava odhoda ali sprožitve in izbrani prejemniki",
          "selectedRecipients": "Samo izbrani prejemniki",
          "allEnabledDevices": "Vse omogočene naprave za obvestila"
        },
        "blockedRoute": {
          "off": "Izklopljeno",
          "initiatorOnly": "Samo naprava odhoda ali sprožitve",
          "fallback": "Izbrani rezervni prejemniki"
        },
        "notificationRouting": {
          "title": "Usmerjanje obvestil",
          "description": "Izberite, kam RUBISE pošilja pozive Hitrega vklopa in izide vklopa ob odhodu za ta profil.",
          "required": "Ta profil potrebuje cilj obvestil, preden ga je mogoče omogočiti.",
          "help": "Profili Samodejni vklop in Hitri vklop vedno obvestijo prizadeto napravo odhoda ali izbrano pot. Profili samo za spremljanje lahko ostanejo tihi.",
          "enabledDevices": "omogočenih naprav"
        },
        "reliability": {
          "title": "Zanesljivost lokacije",
          "description": "Neobvezna preverjanja za telefone, ki se zdijo zataknjeni na Doma, ker Home Assistant ni prejel nedavne posodobitve. Ta preverjanja sama nikoli ne vklopijo.",
          "summary": "preverjanje zastarelosti {minutes} min",
          "staleHomeVerification": "Preveri zastarele posodobitve Doma",
          "staleHomeHelp": "Ko je izbrani telefon še vedno Doma, vendar se pred kratkim ni posodobil, lahko RUBISE eno združljivo napravo z aplikacijo Companion zaprosi za svežo posodobitev lokacije.",
          "maxHomeAgeMinutes": "Največja starost posodobitve Doma (minute)",
          "minRefreshIntervalMinutes": "Najmanjši interval osvežitve (minute)",
          "responseWindowSeconds": "Okno odgovora (sekunde)",
          "lateWindowMinutes": "Pozno okno odgovora (minute)",
          "wifiHint": "Uporabi prekinitev Wi-Fi kot namig za osvežitev",
          "wifiHintHelp": "Samo neobvezen namig. Sprememba stanja Wi-Fi lahko zahteva svežo posodobitev telefona, vendar nikoli ne šteje kot odhod.",
          "wifiStatusEntity": "Entiteta stanja Wi-Fi",
          "wifiHintNotice": "Uporabite binarni senzor ali pomočnika, ki predstavlja stanje povezave Wi-Fi. To nikoli ni sprožilec vklopa.",
          "notifyOnStale": "Obvesti, ko posodobitev Doma postane zastarela",
          "notifyOnRefreshFailure": "Obvesti, ko zahteva za osvežitev ne uspe",
          "notifyOnRecovery": "Obvesti, ko se zastarel sledilnik obnovi",
          "requestLocationUpdate": "Zahtevaj posodobitev lokacije telefona",
          "testAction": "Preizkusi zanesljivost",
          "testResult": "Preizkus zanesljivosti",
          "refreshResult": "Zahteva za osvežitev lokacije",
          "refreshRequested": "Posodobitev lokacije Companion zahtevana. Čakanje do {seconds} s na pravočasno posodobitev sledilnika; pozni odgovori se pozneje še vedno povežejo.",
          "diagnosticOnly": "Rezultat osvežitve je samo diagnostičen. Vklop še vedno zahteva običajno spremembo stanja iz Doma v Stran.",
          "fullTestAction": "Zaženi celoten preizkus osvežitve lokacije Companion",
          "fullTestRunning": "Zaganjanje celotnega preizkusa osvežitve. To lahko počaka do {seconds} s na pravočasen odgovor sledilnika.",
          "target": "Cilj: {target}",
          "commandLabel": "Ukaz: {command}",
          "stagePreflight": "Predpreverjanje",
          "stageNotify": "Klic storitve notify",
          "stageReceipt": "Potrdilo Companion",
          "stageUpdateTrigger": "Zadnji sprožilec posodobitve",
          "stageTracker": "Posodobitev sledilnika",
          "stageResult": "Rezultat",
          "stagePassed": "Uspešno",
          "notifyAccepted": "Home Assistant je sprejel prek {service}.",
          "receiptRequested": "Potrdilo o prejemu zahtevano. Zgodovina obvestil bo pokazala, ali se je dogodek potrdila Companion ujemal s tem ukazom.",
          "receiptNotRequested": "Potrdilo o prejemu za ta cilj ni bilo zahtevano.",
          "triggerEntitiesWatched": "Spremljanih možnih senzorjev zadnjega sprožilca posodobitve: {count}.",
          "triggerUnavailable": "Noben senzor zadnjega sprožilca posodobitve Companion ni varno povezan s tem profilom.",
          "trackerTimely": "Sledilnik se je posodobil znotraj pravočasnega okna po {seconds} s.",
          "trackerLate": "Sledilnik se je posodobil pozno po {seconds} s.",
          "noTimelyResponse": "V {seconds} s ni bila opažena nobena posodobitev sledilnika. Pozni odgovori se še vedno spremljajo.",
          "noResponse": "Pred iztekom {minutes}-minutnega poznega okna odgovora ni bila opažena nobena posodobitev sledilnika.",
          "waitingForTracker": "Čakanje do {seconds} s na pravočasno posodobitev sledilnika.",
          "watchedTrackers": "Spremljane entitete odgovora sledilnika: {entities}"
        },
        "history": {
          "title": "Zgodovina dejavnosti odhoda telefona",
          "description": "Nedavne odločitve vklopa ob odhodu telefona, posodobitve sledilnikov, zahteve za osvežitev, odložni časi in izidi vklopa. Ta dnevnik je samo diagnostičen in nikoli ne nadzira vklopa.",
          "unavailable": "Zgodovina dejavnosti odhoda telefona je začasno nedosegljiva.",
          "capacityWarning": "Starejši zapisi dejavnosti odhoda telefona so bili počiščeni, ker je bila dosežena varnostna omejitev.",
          "retention": "Hramba",
          "retentionHelp": "Zapisi se samodejno počistijo po izbranem obdobju hrambe.",
          "days": "Dni: {count}",
          "coordinatePolicy": "Posnetki koordinat",
          "coordinatePolicyHelp": "Privzeto jih ni. Približni in natančni posnetki so neobvezni podatki za odpravljanje težav in se nikoli ne prikažejo v skupni zgodovini, obvestilih ali dnevnikih.",
          "detailedUpdates": "Beleži podrobne posodobitve sledilnikov",
          "detailedUpdatesHelp": "Ko je omogočeno, se poleg povzetka dejavnosti hranijo tudi pomembna opažanja posodobitev sledilnikov.",
          "coordinateScope": "Obseg zajema koordinat",
          "profileSection": "Zgodovina dejavnosti",
          "profileSectionHelp": "Izberite, ali ta profil beleži dodatne posodobitve sledilnikov ali preglasi splošni pravilnik posnetkov koordinat.",
          "profileDetailedUpdates": "Beleži podrobne posodobitve za ta profil",
          "profileDetailedUpdatesHelp": "To uporabite pri diagnosticiranju enega telefona ali osebe, ne da bi omogočili podroben zajem za vsak profil.",
          "profileCoordinatePolicy": "Pravilnik posnetkov koordinat profila",
          "profileCoordinatePolicyHelp": "Splošno uporablja sistemsko nastavitev zgodovine dejavnosti odhoda telefona.",
          "clearConfirm": "Naj počistim zgodovino dejavnosti odhoda telefona? Zgodovina alarma, zgodovina obvestil in nastavitve profilov niso prizadete.",
          "retry": "Poskusi znova",
          "downloadSnapshot": "Prenesi posnetek zgodovine",
          "downloadSnapshotFailed": "Posnetka zgodovine dejavnosti odhoda telefona ni bilo mogoče prenesti.",
          "downloadSnapshotPrivacy": "Ta diagnostični posnetek vsebuje samo varen skupni pogled zgodovine. Natančne koordinate, PIN, značke, poverilnice, žetoni obvestil in neobdelane vsebine sledilnikov niso vključeni.",
          "clear": "Počisti zgodovino dejavnosti",
          "loadMore": "Naloži več",
          "noRecords": "Nobeni zapisi dejavnosti odhoda telefona se ne ujemajo s tem pogledom.",
          "unknownProfile": "Neznan profil",
          "noReason": "Noben dodaten razlog ni bil zabeležen.",
          "coordinatesStored": "Posnetek koordinat shranjen",
          "coordinatesHidden": "Brez posnetka koordinat",
          "coordinatesHiddenHelp": "Koordinate so za ta zapis onemogočene, niso na voljo iz Home Assistant ali so skrite zaradi pravilnika.",
          "coordinateSnapshotVisible": "Posnetek koordinat je viden samo v tem pogledu podrobnosti, ker je bil izrecno omogočen.",
          "ranges": {
            "1": "Zadnjih 24 ur",
            "7": "Zadnjih 7 dni",
            "30": "Zadnjih 30 dni",
            "90": "Zadnjih 90 dni"
          },
          "filters": {
            "timeRange": "Časovno obdobje",
            "profile": "Profil",
            "entity": "Oseba ali sledilnik",
            "category": "Kategorija",
            "outcome": "Izid",
            "detailLevel": "Podrobnost",
            "coordinates": "Koordinate",
            "allProfiles": "Vsi profili",
            "allEntities": "Vse osebe in sledilniki",
            "allCategories": "Vse kategorije",
            "allOutcomes": "Vsi izidi",
            "allDetails": "Povzetek in podrobnosti",
            "allCoordinates": "Vsa stanja koordinat",
            "withCoordinates": "S posnetkom koordinat",
            "withoutCoordinates": "Brez posnetka koordinat",
            "clear": "Počisti filtre"
          },
          "summary": {
            "total": "Skupaj: {count}",
            "success": "Uspešnih: {count}",
            "failure": "Neuspešnih: {count}",
            "blocked": "Blokiranih: {count}",
            "cancelled": "Preklicanih: {count}",
            "with_coordinates": "S koordinatami: {count}"
          },
          "categories": {
            "tracker": "Sledilnik",
            "refresh": "Osvežitev lokacije",
            "episode": "Epizoda odhoda",
            "grace": "Odložni čas",
            "arm": "Zahteva za vklop",
            "quick_arm": "Hitri vklop",
            "profile": "Profil",
            "system": "Sistem"
          },
          "outcomes": {
            "success": "Uspeh",
            "failure": "Neuspeh",
            "blocked": "Blokirano",
            "skipped": "Preskočeno",
            "cancelled": "Preklicano",
            "info": "Informacija",
            "pending": "Čaka",
            "no_timely_response": "Brez pravočasnega odgovora",
            "no_response": "Brez odgovora"
          },
          "detailLevels": {
            "summary": "Povzetek",
            "detailed": "Podrobno"
          },
          "coordinatePolicies": {
            "global": "Uporabi splošno nastavitev",
            "none": "Ne shranjuj koordinat",
            "approximate": "Shranjuj približne posnetke",
            "exact": "Shranjuj natančne posnetke"
          },
          "coordinateScopes": {
            "significant": "Samo pomembni dogodki",
            "detailed": "Povzetek in podrobne posodobitve"
          },
          "events": {
            "tracker_state_changed": "Stanje sledilnika spremenjeno",
            "tracker_update_observed": "Posodobitev sledilnika opažena",
            "tracker_stale_detected": "Sledilnik je postal zastarel",
            "tracker_recovered": "Sledilnik obnovljen",
            "wifi_hint_detected": "Zaznan namig odhoda prek Wi-Fi",
            "wifi_hint_ignored": "Namig odhoda prek Wi-Fi prezrt",
            "location_refresh_planned": "Osvežitev lokacije načrtovana",
            "location_refresh_preflight_blocked": "Predpreverjanje osvežitve lokacije blokirano",
            "location_refresh_requested": "Osvežitev lokacije zahtevana",
            "location_refresh_accepted": "Osvežitev lokacije sprejeta",
            "location_refresh_failed": "Osvežitev lokacije ni uspela",
            "location_refresh_receipt_confirmed": "Potrdilo o prejemu osvežitve lokacije potrjeno",
            "location_refresh_command_accepted": "Ukaz za osvežitev lokacije sprejet",
            "location_refresh_command_failed": "Ukaz za osvežitev lokacije ni uspel",
            "location_refresh_update_trigger_observed": "Sprožilec posodobitve lokacije opažen",
            "location_refresh_tracker_response_timely": "Pravočasen odgovor sledilnika opažen",
            "location_refresh_tracker_response_late": "Pozen odgovor sledilnika opažen",
            "location_refresh_no_timely_response": "Brez pravočasnega odgovora",
            "location_refresh_command_received_no_tracker_yet": "Ukaz prejet, čakanje na sledilnik",
            "location_refresh_phone_ack_no_tracker_update": "Telefon je potrdil, vendar se sledilnik ni posodobil",
            "location_refresh_no_phone_ack": "Brez potrditve telefona",
            "location_refresh_no_response_final": "Brez odgovora pred iztekom poznega okna",
            "location_refresh_paused_alarm_not_disarmed": "Osvežitev lokacije zaustavljena, ker alarm ni izklopljen",
            "location_refresh_response_fresh": "Sveža posodobitev lokacije opažena",
            "location_refresh_response_late": "Pozen odgovor lokacije opažen",
            "location_refresh_no_response": "Ni odgovora na osvežitev lokacije",
            "departure_episode_started": "Epizoda odhoda se je začela",
            "departure_grace_started": "Odložni čas odhoda se je začel",
            "departure_grace_cancelled": "Odložni čas odhoda preklican",
            "departure_grace_completed": "Odložni čas odhoda končan",
            "quick_arm_prompt_sent": "Poziv Hitrega vklopa poslan",
            "quick_arm_action_used": "Dejanje Hitrega vklopa uporabljeno",
            "auto_arm_requested": "Samodejni vklop zahtevan",
            "arm_request_accepted": "Zahteva za vklop sprejeta",
            "arm_request_blocked": "Zahteva za vklop blokirana",
            "arm_request_failed": "Zahteva za vklop ni uspela",
            "arm_request_skipped_already_armed": "Zahteva za vklop preskočena, ker je bil alarm že vklopljen",
            "profile_paused": "Profil zaustavljen",
            "profile_resumed": "Profil nadaljevan",
            "profile_needs_attention": "Profil zahteva pozornost",
            "history_capacity_cleanup": "Čiščenje zgodovine zaradi zmogljivosti"
          },
          "detailTitle": "Podrobnosti dejavnosti odhoda telefona",
          "detail": {
            "event": "Dogodek",
            "time": "Čas",
            "outcome": "Izid",
            "profile": "Profil",
            "entity": "Oseba ali sledilnik",
            "state": "Sprememba stanja",
            "category": "Kategorija",
            "detailLevel": "Raven podrobnosti",
            "reason": "Razlog",
            "coordinates": "Posnetek koordinat",
            "safeSummaryParams": "Varni podatki povzetka",
            "safeDiagnostics": "Varna diagnostika",
            "privacyNote": "Ta pogled podrobnosti nikoli ne shranjuje PIN, značk, poverilnic, žetonov obvestil ali neobdelanih vsebin sledilnikov. Posnetki koordinat se prikažejo samo, kadar so izrecno omogočeni."
          },
          "disabledNotice": "Zgodovina dejavnosti odhoda telefona je zaustavljena. Vklop ob odhodu telefona še vedno deluje običajno, vendar se nova diagnostična dejavnost ne beleži.",
          "enabled": "Beleži zgodovino dejavnosti odhoda telefona",
          "enabledHelp": "Hrani kratko diagnostično zgodovino sprememb prisotnosti, zahtev za osvežitev, odložnih časov in izidov vklopa ob odhodu.",
          "longRetentionConfirm": "Dolga hramba lahko razkrije rutine gospodinjstva in hitro poveča shrambo. Nadaljujem s tem obdobjem hrambe?",
          "exactCoordinatesConfirm": "Natančni posnetki lokacije lahko razkrijejo vzorce potovanj gospodinjstva in so lokalno shranjeni do čiščenja. Naj omogočim shranjevanje natančnih koordinat?",
          "viewOnMap": "Poglej na preizkusnem zemljevidu domače cone",
          "open": "Odpri zgodovino dejavnosti",
          "modalTitle": "Zgodovina dejavnosti odhoda telefona",
          "modalDescription": "Preglejte nedavne posodobitve sledilnikov, zahteve za osvežitev, odložne čase in izide vklopa ob odhodu, ne da bi na glavni strani nalagali celoten dnevnik.",
          "settings": "Nastavitve zgodovine",
          "advancedFilters": "Filtri",
          "calendarView": "Koledarski pogled",
          "monthPrevious": "Prejšnji mesec",
          "monthNext": "Naslednji mesec",
          "calendarUnavailable": "Koledarski pogled je začasno nedosegljiv.",
          "coordinateMarker": "Lokacij: {count}",
          "selectedDay": "Izbrani dan: {day}",
          "noActivityForDay": "Za ta dan ni bila zabeležena nobena dejavnost odhoda telefona.",
          "lastActivity": "Zadnja dejavnost",
          "noRecentActivity": "Ni nedavne dejavnosti",
          "viewActivity": "Poglej dejavnost",
          "closeDetail": "Zapri podrobnosti",
          "weekdays": {
            "sun": "Ned",
            "mon": "Pon",
            "tue": "Tor",
            "wed": "Sre",
            "thu": "Čet",
            "fri": "Pet",
            "sat": "Sob"
          }
        },
        "warning": {
          "title": "Lokacija telefona je lahko zakasnjena",
          "body": "Vklop ob odhodu telefona je odvisna od posodobitev prisotnosti Home Assistant. Telefoni lahko zakasnijo posodobitve GPS v ozadju zaradi baterije, mobilnih podatkov, operacijskega sistema ali omejitev aplikacije Companion. To funkcijo preizkusite z lastnim telefonom, preden se nanjo zanesete.",
          "learnMore": "Odpri vodnik za nastavitev in preizkušanje",
          "dismissForever": "Opusti za vedno",
          "dismissConfirmBody": "Naj skrijem to opozorilo o zanesljivosti vklopa ob odhodu telefona? Znova ga lahko prikažete v Sistem > Nastavitve vmesnika."
        },
        "departureSystem": {
          "peerRefresh": "Ob odhodu nekoga od drugih telefonov zahtevaj svežo lokacijo",
          "peerRefreshHelp": "Vklop po odložnem času počaka do 60 sekund na njihove odgovore. Telefonov z izklopljenimi posodobitvami lokacije se nikoli ne vpraša.",
          "state": {
            "home": "Doma",
            "away": "Stran",
            "unknown": "Neznano",
            "absent": "Odsoten"
          },
          "unknownPhone": "telefonu",
          "wifiModes": {
            "wifi_only": "Samo Wi-Fi",
            "wifi_or_location": "Wi-Fi ali lokacija",
            "wifi_and_location": "Wi-Fi in lokacija (najvarneje)"
          },
          "householdTitle": "Preverjanje gospodinjstva",
          "reportingZones": "Samo posodobitve con",
          "createdOn": "Ustvarjeno na {name}",
          "reportingOff": "Posodobitve lokacije izklopljene",
          "exempt": "Prezre preverjanje gospodinjstva",
          "extraPeople": "Štej tudi te osebe:",
          "reportingInterval": "Posodobitve vsakih {minutes} min",
          "homeNetworks": "Domačih omrežij Wi-Fi: {count}",
          "departureGrace": "Obseg odhoda: {meters} m",
          "wifiArming": "Vklop prek domačega Wi-Fi",
          "exemptLabel": "Vklopi, tudi če so drugi doma",
          "wifiGrace": "Minute stran od domačega Wi-Fi",
          "unknownAsHome": "Člane z neznano lokacijo štej kot doma",
          "wifiOnlyAckRequired": "Pred shranjevanjem potrdite opozorilo Samo Wi-Fi.",
          "exemptAckRequired": "Pred shranjevanjem potrdite opozorilo preverjanja gospodinjstva.",
          "wifiOnlyAck": "Razumem tveganje vklopa samo prek Wi-Fi",
          "exemptAck": "Razumem, da lahko to pravilo vklopi alarm, medtem ko so ljudje notri",
          "unknownAsHomeWarning": "Če je to vklopljeno, telefon, ki je izklopljen ali brez povezave, blokira vsako pravilo odhoda.",
          "exemptHelp": "Preskoči preverjanje gospodinjstva za to pravilo. Uporabite ga samo za načina Doma ali Noč.",
          "householdOffWarning": "Preverjanje gospodinjstva je izklopljeno: vsako pravilo vklopi samostojno, tudi če je še kdo doma.",
          "wifiArmingHelp": "{name} sporoči, ko zapusti vaš domači Wi-Fi. RUBISE še vedno odloča in uporabi vsa preverjanja gospodinjstva.",
          "wifiOnlyWarning": "Wi-Fi lahko izpade iz mnogih razlogov, na primer zaradi ponovnega zagona usmerjevalnika ali šibkega signala. Pri možnosti Samo Wi-Fi je odložni čas edina zaščita.",
          "householdHelp": "Pravila odhoda ne vklopijo, dokler je kdor koli drug, ki ga sledi RUBISE, doma. Šteje vsak, ki ga spremlja pravilo, poleg oseb, ki jih označite tukaj."
        },
        "pausedAbsent": "Zaustavljeno: odsoten"
      },
      "operationalStates": {
        "active": "Pripravljeno",
        "suspended": "Začasno ustavljeno",
        "needs_attention": "Zahteva pozornost",
        "invalid": "Neveljavno"
      },
      "issues": {
        "invalid_name": "Ime je neveljavno",
        "invalid_alarm_action": "Dejanje alarma je neveljavno",
        "days_required": "Izberite vsaj en dan v tednu",
        "action_target_removed": "Cilj dejanja je bil odstranjen",
        "invalid_time": "Načrtovani čas je neveljaven",
        "approval_schedule_changed": "Spremembe urnika so preklicale odobritev",
        "recipe_changed_while_suspended": "Recept se je spremenil, medtem ko je bil začasno ustavljen",
        "approval_required": "Zahtevana je odobritev skrbnika",
        "approval_revoked": "Odobritev skrbnika je bila preklicana",
        "action_target_purged": "Cilj dejanja je bil trajno izbrisan",
        "invalid_timezone": "Časovni pas ni veljaven časovni pas IANA",
        "scheduled_disarm_not_allowed": "Načrtovani izklop ni bil izrecno dovoljen",
        "legacy_pin_migration_review_required": "Po odstranitvi starejšega shranjenega pooblastila PIN je potreben pregled",
        "action_required": "Dodajte vsaj eno dejanje",
        "invalid_start_time": "Začetni čas je neveljaven",
        "action_target_disabled": "Cilj dejanja je onemogočen",
        "invalid_mode_filter": "Omejitev načina alarma je neveljavna",
        "id_required": "Identifikator recepta manjka",
        "invalid_trigger_state": "Stanje sprožilca ni podprto",
        "invalid_action": "Definicija dejanja je neveljavna",
        "trigger_states_required": "Izberite vsaj eno stanje alarma ali pravilo opozorila senzorja",
        "invalid_json_payload": "Podatki dejanja niso veljaven JSON",
        "json_payload_must_be_object": "Podatki dejanja morajo biti objekt JSON",
        "invalid_event_action": "Dejanje dogodka po meri je neveljavno",
        "invalid_service_action": "Dejanje storitve Home Assistant je neveljavno",
        "too_many_actions": "Recept vsebuje preveč dejanj",
        "action_payload_too_large": "Podatki dejanja presegajo omejitev velikosti",
        "no_end_action": "Končni čas zahteva izrecno končno dejanje",
        "missing_event_type": "Ime dogodka po meri manjka ali je neveljavno",
        "manual_action_acknowledgement_required": "Dejanje za združljivost zahteva potrditev skrbnika",
        "invalid_days": "Neveljavni dnevi",
        "invalid_delay_seconds": "Neveljavna zakasnitev",
        "invalid_cooldown_seconds": "Neveljaven premor",
        "invalid_date_range": "Neveljavno obdobje datumov",
        "invalid_time_window": "Neveljavno časovno okno",
        "invalid_random_offset": "Neveljaven naključni odmik",
        "invalid_recurrence": "Neveljavna nastavitev ponavljanja",
        "nobody_home_requires_arm": "Preverjanje „nikogar doma“ je samo za vklop",
        "invalid_sensor_alert_rule_ids": "Povezano pravilo opozorila senzorja je neveljavno",
        "too_many_sensor_alert_rules": "Povežete lahko do 16 pravil opozoril senzorjev"
      },
      "confirmDelete": "Naj izbrišem {{name}}? Odstranjeno bo tudi njegovo stanje izvajanja.",
      "testUnnamedRecipe": "ta recept",
      "testLiveConfirm": "To je preizkus {{name}} v živo in bo izvedel resničnih dejanj: {{count}}. Lahko upravlja povezano opremo ali spremeni stanje alarma. Nadaljujem?",
      "testLiveConfirm_one": "To je preizkus {{name}} v živo in bo izvedel resnično dejanje: {{count}}. Lahko upravlja povezano opremo ali spremeni stanje alarma. Nadaljujem?",
      "testLiveConfirm_two": "To je preizkus {{name}} v živo in bo izvedel resnični dejanji: {{count}}. Lahko upravlja povezano opremo ali spremeni stanje alarma. Nadaljujem?",
      "testLiveConfirm_few": "To je preizkus {{name}} v živo in bo izvedel resnična dejanja: {{count}}. Lahko upravlja povezano opremo ali spremeni stanje alarma. Nadaljujem?",
      "time": {
        "automaticTimezone": "Samodejno uporablja čas Home Assistant ({{timezone}}). Spremembe časovnega pasu in 12/24-urnega prikaza se uporabijo brez urejanja tega urnika."
      },
      "dateRange": {
        "from": "Od",
        "to": "Do",
        "label": "Omeji na datume",
        "badge": "{{start}} – {{end}}",
        "help": "Zažene se samo med tema datumoma, nato se sam izklopi."
      },
      "results": {
        "skipped_by_user": "Preskočeno",
        "cooldown_active": "Premor",
        "household_home": "Nekdo je bil doma",
        "householdHomeNamed": "{{name}} je bil doma",
        "outside_schedule": "Zunaj svojih dni ali časov",
        "mode_filter_inactive": "Način alarma se ni ujemal",
        "missed_while_offline": "Zamujeno, ko je bil Home Assistant brez povezave",
        "household_unavailable": "Prisotnost gospodinjstva ni bila na voljo",
        "state_changed_during_delay": "Stanje alarma se je med zakasnitvijo spremenilo",
        "household_unknown": "Lokacija člana gospodinjstva ni bila znana",
        "action_target_not_registered": "Naprava ni dodana v Napravah → Dejanja alarma",
        "action_target_unavailable": "Naprava ni na voljo",
        "action_capability_changed": "Naprava tega dejanja ne podpira več",
        "action_confirmation_required": "Dejanje je treba potrditi v receptu",
        "action_target_excluded": "Naprava je bila odstranjena iz Dejanj alarma",
        "action_validation_failed": "Nastavitve dejanja ne ustrezajo napravi",
        "incomplete_action": "Dejanje je nepopolno",
        "service_call_timeout": "Home Assistant dejanja ni pravočasno potrdil"
      },
      "repeat": {
        "once": "Enkrat",
        "date": "Datum",
        "label": "Ponavljaj",
        "weekly": "Vsak teden",
        "onceOn": "Enkrat dne {{date}}",
        "dateRequired": "Izberite datum izvedbe.",
        "onceHelp": "Zažene se enkrat na ta datum, nato se sam izklopi. Pozneje ga lahko znova vklopite."
      },
      "runOnce": {
        "rearm": "Znova vklopi",
        "badge": "Zažene se enkrat",
        "label": "Zaženi enkrat, nato izklopi",
        "help": "Po naslednjem uspešnem zagonu se sam izklopi. Znova ga vklopite, če ga želite uporabiti znova."
      },
      "skip": {
        "undo": "Razveljavi preskok",
        "skipNext": "Preskoči naslednji zagon",
        "skipping": "Preskok {{date}}"
      },
      "nobodyHome": {
        "badge": "Nikogar doma",
        "label": "Samo ko nikogar ni doma",
        "help": "Uporabi gospodinjstvo iz Odhoda telefona ali vsako osebo Home Assistant, če ga ni. Če je kdorkoli doma ali prisotnosti ni mogoče preveriti, se nič ne vklopi."
      },
      "randomOffset": {
        "badge": "Naključno ±{{minutes}} min",
        "label": "Naključni odmik (minute)",
        "help": "Vsak začetek in konec premakne za največ toliko minut, vsak dan drugače, da hiša ne deluje avtomatizirano. 0 ga izklopi."
      },
      "reactionLimits": {
        "title": "Kdaj se odzvati",
        "delay": "Zakasnitev (sekunde)",
        "delayBadge": "Po {{seconds}} s",
        "cooldown": "Premor (minute)",
        "mode": "Samo ko je vklopljen kot",
        "cooldownBadge": "Premor {{minutes}} min",
        "window": "Samo med tema časoma",
        "windowHelp": "Obdobje lahko prečka polnoč.",
        "modeHelp": "Preveri način, v katerem je bil alarm vklopljen.",
        "delayHelp": "Z zakasnitvijo se dejanja izvedejo samo, če je alarm ob koncu zakasnitve še vedno v istem stanju.",
        "sensorAlertNote": "Za opozorilo senzorja je način trenutni način alarma, Samo ko je izklopljen pa se ujema, dokler je alarm izklopljen. Po zakasnitvi se dejanja izvedejo, če je odziv še vedno vklopljen in še vedno povezan s pravilom."
      },
      "errors": {
        "invalid_recurrence": "Izberite veljavno nastavitev ponavljanja.",
        "no_next_run": "Ni prihodnjega zagona za preskok.",
        "date_range_in_past": "To obdobje datumov se je že končalo.",
        "invalid_delay_seconds": "Zakasnitev mora biti od 0 do 3600 sekund.",
        "invalid_time_window": "Izberite različna začetni in končni čas.",
        "once_date_in_past": "Ta datum in čas sta že minila.",
        "invalid_cooldown_seconds": "Premor mora biti od 0 do 1440 minut.",
        "invalid_random_offset": "Naključni odmik mora biti od 0 do 60 minut.",
        "invalid_date_range": "Izberite začetni datum, ki je na ali pred končnim datumom.",
        "scheduler_unavailable": "Načrtovalnik še ne teče. Poskusite znova čez trenutek.",
        "nobody_home_requires_arm": "„Samo ko nikogar ni doma“ je samo za vklop.",
        "smart_arm_rule_revision_conflict": "To pravilo je bilo spremenjeno drugje, na primer v aplikaciji RUBISE. Znova naložite in poskusite znova.",
        "tag_is_personal": "To je osebna oznaka nekoga, zato ne more izvajati dejanj.",
        "tag_already_used": "Uporablja jo že druga oznaka na tem seznamu.",
        "tag_not_in_home_assistant": "Home Assistant nima več te oznake.",
        "alarm_step_not_allowed": "Kaj naredi alarm, izberite pod Alarm, ne kot dejanje."
      },
      "tags": {
        "help": "Oznako uporabite tako, da jo skenirate s telefonom ali ploščo alarma. Oznaka nikoli ne dokazuje, kdo jo je skeniral, zato se izklop preveri enako kot pri gumbu Izklopi.",
        "empty": "Oznak še ni. Dodajte eno za vhodna vrata, nočno omarico ali garažo.",
        "add": "Nova oznaka",
        "neverUsed": "Še ni bila uporabljena",
        "lastUsed": "Nazadnje uporabljena: {{details}}",
        "alarmNone": "Pusti, kot je",
        "alarmSwitch": "Vklopi, ko je izklopljen; izklopi, ko je vklopljen",
        "alarmMode": "Vklopi v tem načinu",
        "actionsAfterAlarm": "Neobvezna dejanja, ki se izvedejo, ko alarm sprejme zahtevo.",
        "homeAssistant": "Zaženi tudi avtomatizacije Home Assistanta",
        "homeAssistantHelp": "Home Assistant dobi oznako s tem imenom za vaše avtomatizacije.",
        "who": "Kdo jo lahko uporablja",
        "onPanel": "Na plošči alarma",
        "ask": "Vprašaj, kdo je",
        "anyone": "Kdor koli",
        "onPanelHelp": "Za vklop in izklop je vedno potreben PIN ali osebna oznaka.",
        "anyoneWarning": "Kdor koli ob plošči lahko izvede ta dejanja, eno od njih pa nekaj odpre ali zažene skript.",
        "people": "Samo te osebe",
        "devices": "Samo v teh napravah",
        "noneIsAll": "Če ne izberete ničesar, je dovoljeno vse.",
        "when": "Kdaj deluje",
        "onlyBetween": "Samo med temi časi",
        "ends": "Ustavi po določenem datumu",
        "lastDay": "Zadnji dan",
        "pause": "Premor med skeniranji (sekunde)",
        "link": "Oznaka",
        "linkRubise": "Nalepka ali natisnjena koda RUBISE",
        "linkScanned": "Nalepka ali koda, ki ste jo že imeli",
        "linkHomeAssistant": "Oznaka Home Assistanta »{{name}}«",
        "replace": "Zamenjaj izgubljeno oznako",
        "replaceBody": "Stara nalepka ali natisnjena koda po shranjevanju ne deluje več. Nato zapišite ali natisnite novo.",
        "label": "Nalepka in koda",
        "nothing": "Dodajte dejanje ali izberite, kaj naredi alarm.",
        "start": {
          "title": "Začnite z",
          "good_night": "Lahko noč",
          "leaving": "Odhod od doma",
          "home": "Doma sem",
          "lights": "Luči",
          "garage": "Garaža"
        },
        "nextScan": "Ob naslednjem skeniranju",
        "nextScanHelp": "Tukaj dodajte dejanja, da se oznaka izmenjuje: eno skeniranje izvede zgornja dejanja, naslednje pa ta.",
        "whenDisarming": "Ko izklopi alarm",
        "whenDisarmingHelp": "Pustite prazno, da se izvedejo ista dejanja kot ob vklopu alarma.",
        "notify": "Obvesti skrbnike, ko se uporabi",
        "notifyHelp": "Na telefon dobijo opozorilo z imenom oznake, kdo jo je uporabil in kje.",
        "readers": "Tudi na teh bralnikih",
        "readersHelp": "Če oznaka vklopi ali izklopi alarm, nekaj odpre ali vpraša, kdo je, oseba takoj zatem na bralniku skenira svojo oznako ali prst.",
        "labelHelp": "Natisnite to kodo in jo namestite tja, kjer jo boste uporabljali. Če želite raje zapisati nalepko NFC, odprite oznako v aplikaciji v razdelku Orodja > Oznake.",
        "personalNote": "Oznake, ki pokažejo, kdo je nekdo, so v Upravljanju poverilnic.",
        "openCredentialManager": "Odpri Upravljanje poverilnic"
      }
    },
    "system": {
      "statistics": "Statistika",
      "sensors": "Senzorji",
      "zones": "Cone",
      "alertRules": "Pravila opozoril",
      "users": "Uporabniki",
      "uiSettings": "Nastavitve vmesnika",
      "panelLanguage": "Jezik plošče",
      "panelLanguageHelp": "Velja za plošči RUBISE Home Alarm in Zgodovina alarma. Naprave za obvestila ohranijo svoj jezik.",
      "ui": {
        "clockFormat": {
          "label": "Oblika ure",
          "description": "Nadzira, kako so časi prikazani v ploščah RUBISE Home Alarm. Izvajanje urnika še vedno uporablja lokalni čas Home Assistant.",
          "options": {
            "auto": "Samodejno",
            "24h": "24-urna",
            "12h": "12-urna"
          }
        }
      },
      "historyAppearance": {
        "title": "Videz Zgodovine alarma",
        "description": "Izberite barvno temo, ki jo uporablja izvorna plošča Zgodovina alarma. Svetli in temni način se v Zgodovini alarma še vedno preklapljata dinamično.",
        "theme": {
          "label": "Tema Zgodovine alarma",
          "description": "Nadzira samo barve in vizualne učinke izvorne plošče Zgodovina alarma.",
          "options": {
            "blue": "Modra / Privzeta",
            "noir": "Noir",
            "red": "Rdeča",
            "gold": "Zlata",
            "green": "Zelena",
            "pink": "Roza",
            "barebones": "Minimalna"
          },
          "optionDescriptions": {
            "blue": "Privzeta modra tema RUBISE s temno modro/indigo paleto in svetlo cian paleto.",
            "noir": "Črne in sivinske palete z minimalnim barvnim odtenkom.",
            "red": "Temna paleta vinsko rdeče in svetla paleta škrlatno rdeče.",
            "gold": "Temna paleta medeno zlate in svetla paleta zlato rumene.",
            "green": "Temna paleta smaragdnega gozda in svetla paleta limetno zelene.",
            "pink": "Temna paleta malinove rožnate in svetla paleta jagodno rožnate.",
            "barebones": "Hitri način s polnima svetlo/temno paleto ter zmanjšanimi sencami, sijajem, zameglitvijo, prelivi in animacijami za počasne brskalnike ali stenske plošče."
          }
        },
        "themeUiElements": {
          "label": "Barve dogodkov teme",
          "description": "Izberite, ali kontrolniki kategorij dogodkov ohranijo znane barve ali se ujemajo z izbrano temo Zgodovine.",
          "options": {
            "semantic": "Ohrani barve dogodkov",
            "themed": "Ujemaj z izbrano temo"
          },
          "optionDescriptions": {
            "semantic": "Sprožitev alarma, sprožen senzor, dogodek senzorja in kontrolniki vklopa/izklopa ohranijo svoje znane barve kategorij.",
            "themed": "Kontrolniki dogodkov se prilagodijo izbrani temi za bolj enoten videz."
          }
        },
        "note": "To spremeni samo ploščo Zgodovina alarma. Ne spremeni glavne konfiguracijske plošče ali teme Home Assistant."
      },
      "hideDisabledArmModes": "Skrij onemogočene načine vklopa",
      "hideDisabledArmModesHelp": "Na plošči Pregled prikaži samo omogočene načine",
      "sidebarPanels": "Plošče stranske vrstice",
      "configurationPanel": "Konfiguracijska plošča RUBISE Home Alarm",
      "configurationPanelHelp": "Preklopite prek Nastavitve > Naprave in storitve > RUBISE Home Alarm > Nastavi",
      "alarmHistoryPanel": "Plošča Zgodovina alarma",
      "reloadIntegrationHelp": "Znova naložite integracijo, da se spremembe uporabijo",
      "reloadIntegration": "Znova naloži integracijo",
      "reloadPanelVisibility": "Uporabi spremembe vidnosti plošč (osveži stran)",
      "integratedRfBridge": "Vgrajeni RF Bridge",
      "integratedRfBridgeEnabled": "Vgrajeni RF Bridge omogočen",
      "integratedRfBridgeEnabledHelp": "Vklopi notranje seznanjanje, sprejem in izvajanje registra RF.",
      "consumeExternalRfBridgeEvents": "Zunanji sprejem dogodkov RF upokojen",
      "consumeExternalRfBridgeEventsHelp": "RUBISE ne porablja več zunaj sproženih dogodkov rf_bridge_*.",
      "emitCompatRfBridgeEvents": "Oddajaj zunanje dogodke za združljivost",
      "emitCompatRfBridgeEventsHelp": "Objavi preverjeno dejavnost vgrajenega RF kot dokumentirane dogodke rf_bridge_* za avtomatizacije in druge integracije.",
      "createRfBinarySensors": "Ustvari entitete RF binarnih senzorjev",
      "createRfBinarySensorsHelp": "Izpostavi vgrajene RF senzorje kot entitete binary_sensor Home Assistant.",
      "pairingWindowSeconds": "Sekunde okna seznanjanja",
      "pairingWindowSecondsHelp": "Kako dolgo ostane okno učenja odprto pred odložnim časom.",
      "pairingSafetyEnabled": "Varnostno okno seznanjanja omogočeno",
      "pairingSafetyEnabledHelp": "Sprejmi kratek odložni čas poznih izbruhov po zaprtju glavnega okna seznanjanja.",
      "pairingSafetySeconds": "Sekunde varnostnega okna seznanjanja",
      "pairingSafetySecondsHelp": "Dolžina odložnega časa poznih izbruhov po glavnem oknu učenja.",
      "maxStoredBursts": "Največ shranjenih izbruhov",
      "maxStoredBurstsHelp": "Omeji hranjeni medpomnilnik izbruhov, ki se uporablja za diagnostiko in kontekst uvoza.",
      "integratedRuntime": "Vgrajeno izvajanje",
      "standaloneCompatRuntime": "Upokojeno izvajanje zunanjega sprejema",
      "pairedRfSensors": "Seznanjeni RF senzorji",
      "storedBursts": "Shranjeni izbruhi",
      "externalPlatforms": {
        "title": "Zunanje platforme",
        "alarmEntity": "Entiteta alarma",
        "pinPolicy": "Pravilnik PIN za zunanje platforme",
        "pinPolicyHelp": "Nadzira, kako se obnašajo klici storitev alarm_control_panel Home Assistant za HomeKit, Google Home in druge zunanje platforme.",
        "codeRequiredForArming": "Koda zahtevana za vklop",
        "enabledModes": "Omogočeni načini",
        "configureInHomeAssistant": "HomeKit in Google Home nastavite v Home Assistant, ne tukaj.",
        "noPinWarning": "Izklop brez PIN je omogočen za zunanje platforme. To uporabite samo, če so vaša instanca Home Assistant, glasovni pomočniki in omrežje popolnoma zaupanja vredni.",
        "policies": {
          "armWithoutPin": "Vklop brez PIN, izklop s PIN",
          "alwaysRequirePin": "Vedno zahtevaj PIN",
          "noPinRequired": "Dovoli vklop in izklop brez PIN"
        }
      },
      "systemInfo": "Informacije o sistemu",
      "haVersion": "Različica Home Assistant",
      "alarmState": "Stanje alarma",
      "integration": "Integracija",
      "alwaysOn": "VKLOPLJENO",
      "officialLanguages": "Uradni jeziki",
      "funStyles": "Zabavni slogi",
      "selectedLanguage": "Izbrani jezik: {{language}}",
      "description": "Opis: {{description}}",
      "panelTabs": {
        "title": "Zavihki plošče",
        "description": "Izberite, kateri zavihki nastavitve se prikažejo v zgornji navigaciji. Skrivanje zavihka ne onemogoči te funkcije in ne izbriše njenih nastavitev.",
        "alwaysVisible": "Vedno viden",
        "showAll": "Pokaži vse",
        "hideIntegrationManagers": "Skrij upravitelje integracij",
        "errorCannotHideAll": "Vsaj en nastavljiv zavihek mora ostati viden.",
        "errorInvalidTabs": "Eden ali več ID zavihkov ni veljavnih."
      },
      "smartCardSetup": {
        "title": "Pametna kartica RUBISE Home Alarm",
        "description": "Nastavite sodobno kartico alarma RUBISE na nadzorni plošči Home Assistant. Privzeta entiteta alarma Home Assistant še naprej deluje v ozadju.",
        "profile": {
          "expert": {
            "title": "Strokovno",
            "description": "Samo registrirajte kartico. Najboljše, če raje sami urejate nadzorne plošče.",
            "action": "Uporabi strokovno nastavitev"
          },
          "recommended": {
            "title": "Priporočeno",
            "description": "Dodajte kartico RUBISE v Pregled in skrijte privzeto kartico alarma Home Assistant, kjer je to podprto.",
            "action": "Uporabi priporočeno nastavitev"
          },
          "compatibility": {
            "title": "Združljivost",
            "description": "Dodajte kartico RUBISE, vendar naj bo privzeta kartica alarma Home Assistant še vedno vidna.",
            "action": "Uporabi nastavitev za združljivost"
          }
        },
        "resource": {
          "title": "Vir kartice",
          "register": "Registriraj vir Pametne kartice",
          "installed": "Nameščeno",
          "missing": "Manjka",
          "needsReload": "Potrebno je ponovno nalaganje",
          "manualRequired": "Potrebna je ročna nastavitev",
          "unknown": "Neznano"
        },
        "dashboard": {
          "title": "Kartica na nadzorni plošči",
          "add": "Dodaj Pametno kartico RUBISE v Pregled",
          "remove": "Odstrani kartico, ki jo je ustvaril RUBISE",
          "added": "Dodano",
          "notAdded": "Ni dodano",
          "alreadyExists": "Že obstaja",
          "manualRequired": "Potrebna je ročna nastavitev",
          "target": "Ciljna nadzorna plošča",
          "unknown": "Neznano"
        },
        "defaultCard": {
          "title": "Privzeta kartica alarma Home Assistant",
          "hide": "Skrij privzeto kartico alarma Home Assistant",
          "show": "Pokaži privzeto kartico alarma Home Assistant",
          "visible": "Vidno",
          "hidden": "Skrito",
          "notSupported": "Ni podprto",
          "manualRequired": "Potrebna je ročna nastavitev",
          "unknown": "Neznano",
          "description": "Ohrani entiteto alarma, avtomatizacije, storitve in zgodovino, vendar skrije privzeto kartico s samodejnih nadzornih plošč Pregled, kjer je to podprto."
        },
        "actions": {
          "check": "Preveri nastavitev",
          "copyYaml": "Kopiraj ročni YAML kartice",
          "copyResource": "Kopiraj URL vira",
          "copied": "Kopirano",
          "openHelp": "Odpri pomoč za nastavitev"
        },
        "manual": {
          "title": "Ročna nastavitev",
          "description": "Te podrobnosti uporabite, če Home Assistant ne more varno samodejno posodobiti nadzorne plošče."
        },
        "result": {
          "applied": "Nastavitev pametne kartice uporabljena.",
          "expertApplied": "Strokovna nastavitev pametne kartice uporabljena.",
          "recommendedApplied": "Priporočena nastavitev pametne kartice uporabljena.",
          "compatibilityApplied": "Nastavitev pametne kartice za združljivost uporabljena.",
          "resourceRegistered": "Vir pametne kartice registriran.",
          "cardAdded": "Kartica RUBISE dodana v Pregled.",
          "cardRemoved": "Kartica, ki jo je ustvaril RUBISE, odstranjena.",
          "defaultHidden": "Privzeta kartica alarma Home Assistant skrita.",
          "defaultShown": "Privzeta kartica alarma Home Assistant prikazana.",
          "noDuplicate": "Kartica RUBISE Home Alarm na tej nadzorni plošči že obstaja.",
          "notManaged": "To kartico ni ustvaril RUBISE in ne bo samodejno odstranjena.",
          "manualFallback": "Samodejna nastavitev ni bila mogoča. Kartico lahko še vedno dodate ročno.",
          "notSafe": "Te nadzorne plošče ni bilo mogoče varno spremeniti, zato niso bile narejene nobene samodejne spremembe.",
          "reloadRequired": "Registrirano",
          "copied": "Kopirano",
          "copyFailed": "Kopiranje ni uspelo.",
          "statusFailed": "Stanja nastavitve ni bilo mogoče preveriti.",
          "actionFailed": "Dejanje nastavitve pametne kartice ni uspelo.",
          "ok": "Končano.",
          "registered": "Vir pametne kartice registriran.",
          "updated": "Vir pametne kartice posodobljen.",
          "removed": "Kartica, ki jo je ustvaril RUBISE, odstranjena.",
          "hidden": "Privzeta kartica alarma Home Assistant skrita.",
          "visible": "Privzeta kartica alarma Home Assistant prikazana.",
          "notFound": "Kartica, ki jo je ustvaril RUBISE, ni bila najdena.",
          "addFailed": "Kartice RUBISE ni bilo mogoče dodati samodejno.",
          "manualRequired": "Potrebna je ročna nastavitev.",
          "targetViewMissing": "Ciljni pogled nadzorne plošče ni bil najden.",
          "entityNotFound": "Entiteta alarma ni bila najdena v registru entitet.",
          "notManagedOrEdited": "Kartica, ki jo je ustvaril RUBISE, je bila urejena ali je ni bilo mogoče preveriti, zato ni bila samodejno odstranjena.",
          "defaultNotHiddenCardMissing": "Privzeta kartica ni bila skrita, ker kartice RUBISE ni bilo mogoče najprej preveriti.",
          "invalidProfile": "Neznan profil nastavitve pametne kartice."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Kartica alarma",
          "description": "Kartico alarma RUBISE in nastavitev nadzorne plošče prilagodite na namenskem zavihku Kartica alarma.",
          "open": "Odpri kartico alarma"
        }
      },
      "guidedSetup": {
        "title": "Vodena nastavitev",
        "heading": "Zaženi vodeno nastavitev alarma",
        "description": "Kadar koli preglejte kontrolni seznam osnovne nastavitve alarma: uporabniki, cone, senzorji, načini vklopa, obvestila, cilji dejanj, zgodovina in Pametna kartica alarma.",
        "run": "Zaženi vodeno nastavitev",
        "lastCompleted": "Nazadnje dokončano: {{time}}",
        "never": "nikoli"
      },
      "warnings": {
        "title": "Opozorila",
        "phoneDepartureReliability": "Opozorilo o zanesljivosti vklopa ob odhodu telefona",
        "phoneDepartureReliabilityHelp": "Znova prikaži rumeno opozorilo nastavitve, če je bilo opuščeno na strani Vklop ob odhodu telefona.",
        "showPhoneDepartureReliabilityAgain": "Znova prikaži opozorilo"
      },
      "storageHealth": {
        "status": "Stanje",
        "needsAttention": "Zahteva pozornost",
        "schema": "Shema",
        "issues": "Težave",
        "validate": "Preveri zdaj",
        "notCommitted": "Ni potrjeno",
        "title": "Zdravje shrambe",
        "classification": "Razvrstitev",
        "lastMigration": "Zadnji starejši most",
        "committed": "Potrjeno in preverjeno",
        "openRecovery": "Odpri varnostno kopijo in obnovitev",
        "downloadDiagnostics": "Prenesi varno diagnostiko",
        "loadFailed": "Zdravje shrambe je začasno nedosegljivo.",
        "description": "Preverjanje žive shrambe RUBISE samo za branje. Preverjanje nikoli ne prepisuje, ponastavlja ali seli podatkov.",
        "valid": "Veljavno",
        "recommended": "Priporočeno",
        "categories": {
          "access": "Dostop do shrambe",
          "integrity": "Celovitost shrambe",
          "general": "Preverjanje shrambe",
          "schema": "Shema ali selitev",
          "orphaned": "Osirotel ali starejši podatki"
        },
        "unknownIssue": "RUBISE je našel stanje shrambe, ki ga je treba pregledati.",
        "guidance": {
          "access": "Preverite dovoljenja shrambe Home Assistant in prosti prostor na disku ter znova preverite.",
          "orphaned": "Pred opustitvijo preglejte element. Žive shrambe ne odstranjujte samo na podlagi imena.",
          "schema": "Ustvarite varnostno kopijo in nato preglejte diagnostiko selitve, preden shrambo spremenite ali opustite.",
          "integrity": "Prenesite varno diagnostiko in obnovite znano dobro varnostno kopijo, če preverjanje še naprej ne uspeva.",
          "general": "Pred spremembami shrambe prenesite varno diagnostiko in preglejte podrobnosti preverjanja."
        },
        "retained": "Ohranjeno",
        "notPresent": "Ni prisotno",
        "layout": "Postavitev shrambe",
        "migrationRecovery": "Obnovitev pred selitvijo",
        "removeMigrationRecovery": "Odstrani obnovitev pred selitvijo",
        "removeRecoveryFailed": "Kopije za obnovitev pred selitvijo ni bilo mogoče odstraniti.",
        "removeRecoveryPrompt": "Vnesite REMOVE MIGRATION RECOVERY, da trajno odstranite ohranjeno kopijo za obnovitev pred selitvijo.",
        "recoverAlarmState": "Obnovi stanje alarma",
        "recoverAlarmStateHelp": "Alarm je v prehodu vklopa. To nadaljuje njegov časovnik ali dokonča potekel prehod; nikoli ne vklopi pred rokom.",
        "transitionRecoveryFailed": "Stanja alarma ni bilo mogoče obnoviti."
      },
      "navigation": {
        "interface": "Vmesnik",
        "label": "Razdelki sistema",
        "activitySaving": "Dejavnost in shranjevanje",
        "securityRecovery": "Varnost in obnovitev",
        "systemDiagnostics": "Sistem in diagnostika"
      },
      "help": {
        "title": "Vodnik po nastavitvah sistema",
        "description": "Kontrolniki vmesnika spreminjajo samo videz. Kontrolniki shranjevanja in platforme vplivajo na delovanje v ozadju. Varnost in obnovitev vsebuje zaščiteno upravljanje, varnostne kopije, preverjanje shrambe in revizijske zapise. Diagnostika vsebuje informacije o nastavitvi in delovanju. Nastavitve RF Bridge so zdaj na zavihku RF Bridge."
      },
      "subtitle": "Uredite nastavitve vmesnika, dejavnost in shranjevanje, varnost in obnovitev ter diagnostična orodja.",
      "sync": {
        "status": "Stanje",
        "copyDiagnostics": "Kopiraj varno diagnostiko",
        "copied": "Kopirano",
        "connection": "Povezava",
        "states": {
          "synchronized": "Sinhronizirano",
          "reconciling": "Sinhroniziranje",
          "conflict": "Potreben je pregled",
          "stale": "Potrebno je preverjanje revizije",
          "error": "Napaka sinhronizacije",
          "offline": "Brez povezave"
        },
        "notAvailable": "Ni na voljo",
        "reconcileNow": "Sinhroniziraj zdaj",
        "keepLocal": "Obdrži lokalna urejanja",
        "lastChecked": "Zadnje preverjanje revizije",
        "lastReconciled": "Zadnja uskladitev",
        "title": "Sinhronizacija plošče",
        "revision": "Revizija nastavitve",
        "conflictTitle": "Zaznane zunanje spremembe",
        "discardLocal": "Zavrzi lokalna urejanja in sinhroniziraj",
        "copyFailed": "Diagnostike sinhronizacije ni bilo mogoče kopirati.",
        "conflictDescription": "Ta plošča ima neshranjena urejanja. Obdrži lokalna urejanja jih prenese na novejšo nastavitev strežnika; zavrzi jih odstrani.",
        "description": "Ohranja nastavitev in stanje alarma v živo ažurna, ne da bi ponovno naložila ploščo ali zavrgla lokalne urejanje.",
        "online": "Na spletu",
        "offline": "Brez povezave"
      },
      "appAccess": {
        "label": "Dostop iz aplikacije RUBISE",
        "help": "Konfiguracijo in Zgodovino alarma lahko odprejo samo profili skrbnika RUBISE na aktivnih osebnih telefonih.",
        "allowUsers": "Dovoli profilom Uporabnik odpiranje Konfiguracije",
        "usersHelp": "Skrbniki lahko odprejo obe plošči. Uporabniki na aktivnih osebnih telefonih lahko odprejo Konfiguracijo. Gostje nikoli nimajo dostopa.",
        "configLockRecommendation": "To podeli poln dostop do nastavitve. Za zaščito sprememb je priporočen Zaklep konfiguracije. Gostje nikoli nimajo dostopa.",
        "allowUsersHistory": "Dovoli profilom Uporabnik odpiranje Zgodovine alarma",
        "historyUsersHelp": "Zahteva omogočeno Zgodovino alarma. Dostop do Konfiguracije je ločen. Gostje nimajo dostopa.",
        "options": {
          "all": "Neposreden dostop",
          "elevation": "Potrebna je potrditev",
          "disabled": "Ni dovoljeno"
        },
        "optionDescriptions": {
          "all": "Dovoljeni profili lahko odprejo neposredno.",
          "elevation": "Potrdite z odklepom telefona ali PIN skrbnika.",
          "disabled": "Ni dovoljeno"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Pred obnovitvijo",
          "manual": "Ročni posnetek",
          "recovery": "Posnetek za obnovitev",
          "pre_import": "Pred uvozom",
          "scheduled": "Načrtovan posnetek"
        }
      },
      "pushServices": {
        "title": "Storitve potisnih obvestil",
        "description": "Kako oblačna opozorila dosežejo telefone, ko RUBISE ni povezan z Home Assistant. Vsak telefon izbere v Nastavitve > Napredno > Pripravljenost za dostavo > Storitev potisnih obvestil. Opozorila so šifrirana od konca do konca, ne glede na to, katera storitev jih prenaša.",
        "saved": "Shranjeno. Telefoni zdaj lahko izberejo projekt Firebase tega doma.",
        "removed": "Odstranjeno. Telefoni, ki ga uporabljajo, preidejo na Samo lokalno, dokler ne izberejo druge storitve.",
        "updated": "Posodobljeno.",
        "service": {
          "rubiseCloud": "Oblak RUBISE",
          "homeFirebase": "Projekt Firebase tega doma",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Samo lokalno"
        },
        "homeFirebase": {
          "title": "Projekt Firebase tega doma",
          "description": "Home Assistant pošilja opozorila prek vašega lastnega projekta Firebase, brez prehoda RUBISE vmes. Google jih še vedno prenaša.",
          "project": "Projekt",
          "sender": "Pošilja kot",
          "remove": "Odstrani",
          "keyWarning": "Ključ storitvenega računa lahko pošilja obvestila kot vaš projekt. Home Assistant ga hrani zasebno, ga nikoli več ne prikaže in ga ne vključi v varnostne kopije.",
          "keyFile": "Ključ storitvenega računa (JSON)",
          "clientFile": "google-services.json",
          "save": "Uporabi ta projekt"
        },
        "unifiedpush": {
          "title": "Dovoli UnifiedPush",
          "description": "Telefoni lahko uporabljajo distributerja UnifiedPush, kot je ntfy, tako da opozoril ne prenaša nobena storitev Google. Njegov naslov mora uporabljati https."
        },
        "phones": {
          "title": "Telefoni",
          "unavailable": "ni na voljo v tem domu"
        },
        "errors": {
          "projectMismatch": "Obe datoteki pripadata različnima projektoma Firebase.",
          "keyInvalid": "To ni datoteka ključa storitvenega računa Firebase.",
          "clientInvalid": "Ta google-services.json nima aplikacije Android za eu.rubise.homealarm.",
          "keyRefused": "Google je zavrnil ta ključ. Preverite, ali je še aktiven in sme pošiljati prek storitve Firebase Cloud Messaging.",
          "googleUnreachable": "Google tega ključa ni mogel preveriti, zato ni bilo nič spremenjeno. Preverite internetno povezavo Home Assistanta in poskusite znova.",
          "failed": "Storitev potisnih obvestil ni bilo mogoče spremeniti. Poskusite znova.",
          "filesRequired": "Izberite obe datoteki.",
          "fileTooLarge": "Te datoteke nikoli niso večje od 64 KB.",
          "notJson": "Ena od datotek ni veljaven JSON."
        }
      },
      "safetyDisclaimer": "Varnostno obvestilo",
      "disclaimerAccepted": "Sprejeto {{date}} (različica {{version}})",
      "disclaimerNotAccepted": "Še ni sprejeto — preglejte ga v Nastavitve › Popravila"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Vgrajeni RF senzorji, seznanjanje in diagnostika",
      "disabledNotice": "Vgrajeni RF Bridge je onemogočen. Tukaj lahko še vedno pregledujete podatke registra in diagnostiko, vendar dejanja seznanjanja in sprejema v živo ostanejo blokirana, dokler ga ne omogočite v Nastavitvah RF Bridge.",
      "refreshed": "Podatki RF Bridge osveženi.",
      "views": {
        "overview": "Pregled",
        "pairing": "Seznanjanje",
        "sensors": "Senzorji",
        "importExport": "Uvoz / izvoz",
        "diagnostics": "Diagnostika",
        "help": "Pomoč",
        "settings": "Nastavitve"
      },
      "navSections": "Razdelki RF Bridge",
      "startPairing": "Začni seznanjanje",
      "refreshSensors": "Osveži senzorje",
      "exportSensors": "Izvozi senzorje",
      "downloadDiagnostics": "Prenesi diagnostiko",
      "openLiveView": "Odpri pogled v živo",
      "notices": {
        "liveOpened": "Dejavnost senzorjev v živo odprta.",
        "liveEnabled": "Dejavnost senzorjev v živo omogočena.",
        "livePaused": "Dejavnost senzorjev v živo zaustavljena.",
        "liveClosed": "Dejavnost senzorjev v živo zaprta.",
        "liveRefreshed": "Dejavnost senzorjev v živo osvežena.",
        "pairingStarted": "Okno seznanjanja začeto{{suffix}}.",
        "manualCreated": "Ročni senzor ustvarjen kot {{sensorId}}.",
        "metadataUpdated": "Metapodatki senzorja posodobljeni.",
        "resetDone": "{{name}} je bil ponastavljen v načinu {{mode}}.",
        "codesUpdated": "Kode posodobljene.",
        "codesUpdatedResetRecommended": "Kode posodobljene. Pri pomembnih spremembah podpisa je priporočljiva ponastavitev učenja.",
        "importFileLoaded": "Naložena uvozna datoteka {{name}}. Pred uveljavitvijo jo preverite.",
        "invalidJson": "Izbrana datoteka ni veljaven JSON.",
        "chooseImportFile": "Najprej izberite uvozno datoteko.",
        "importPreviewUpdated": "Predogled uvoza posodobljen.",
        "importComplete": "Uvoz končan. Dodanih: {{added}}, zamenjanih: {{replaced}}, preskočenih: {{skipped}}.",
        "noExistingSignatureMatch": "Ni ujemanja z obstoječim podpisom",
        "exactSignatureMatch": "Natančen podpis že obstaja{{suffix}}",
        "overlappingSignatureMatch": "Prekrivajoč se podpis obstaja{{suffix}}",
        "onSensor": " na {{name}}",
        "anomalyUpdated": "Anomalija posodobljena.",
        "anomaliesDismissed": "Anomalije opuščene.",
        "guidedPairingSaved": "Vodeno seznanjanje je shranilo {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} je odstranjeno iz RF Bridge. Pozneje lahko to obnovite.",
        "resetLearningTitle": "Ponastavi učenje",
        "resetLearningAndOverrideTitle": "Ponastavi učenje in počisti preglasitev",
        "resetLearningMessage": "To ohrani lastništvo in vrsto uporabnika, vendar počisti naučeno stanje izvajanja.",
        "resetLearningAndOverrideMessage": "To ohrani lastništvo, vendar počisti naučeno stanje izvajanja in preglasitev vrste uporabnika.",
        "deleteSensorTitle": "Izbriši senzor",
        "deleteSensorMessage": "Naj izbrišem {{name}}? To odstrani seznanjeni senzor in njegov naučeni model.",
        "editCodesTitle": "Uredi seznanjene kode",
        "editCodesMessage": "Spreminjanje seznanjenih kod lahko pokvari prepoznavanje, razveljavi naučeno vedenje in morda zahteva ponastavitev učenja.",
        "editCodesAcknowledge": "Razumem, da to lahko pokvari prepoznavanje",
        "fullReplaceTitle": "Uvoz s popolno zamenjavo",
        "fullReplaceMessage": "To bo trenutni nabor senzorjev zamenjalo z uvoženimi senzorji.",
        "replaceAll": "Zamenjaj vse",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Trenutnih senzorjev: {{count}}",
        "currentSensors_one": "Trenutni senzor: {{count}}",
        "currentSensors_two": "Trenutna senzorja: {{count}}",
        "currentSensors_few": "Trenutni senzorji: {{count}}",
        "incomingSensors": "Prihajajočih senzorjev: {{count}}",
        "incomingSensors_one": "Prihajajoči senzor: {{count}}",
        "incomingSensors_two": "Prihajajoča senzorja: {{count}}",
        "incomingSensors_few": "Prihajajoči senzorji: {{count}}",
        "replaceConflictsTitle": "Zamenjaj konfliktne senzorje",
        "replaceConflictsMessage": "To lahko prepiše obstoječe senzorje, ki si z uvozom delijo prekrivajoče se podpise.",
        "applyImport": "Uveljavi uvoz",
        "sensorId": "ID senzorja: {{id}}",
        "type": "Vrsta: {{type}}",
        "signature": "Podpis: {{signature}}",
        "currentSignature": "Trenutni podpis: {{signature}}",
        "typeToContinue": "Za nadaljevanje vnesite {{value}}",
        "lifecycleDone": "Dejanje življenjskega cikla RF senzorja končano: {{action}}.",
        "lifecycleForget": "Pozabi zatrtje",
        "lifecycleIrreversibleMessage": "To dejanje ne more samodejno obnoviti prejšnje nastavitve RF.",
        "lifecyclePreviewFailed": "Predogled življenjskega cikla RF Bridge ni uspel",
        "lifecyclePurge": "Trajno izbriši nastavitev",
        "lifecycleRestore": "Obnovi onemogočeno",
        "lifecycleRestoreMessage": "Izpeljani zapisi RUBISE bodo znova ustvarjeni brez pooblastila za sprožitev.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Povzetek sistema",
        "systemSummaryDescription": "Trenutni popis RF Bridge in pokritost prepoznavanja.",
        "pairedSensors": "Seznanjeni senzorji",
        "manualOverrides": "Ročne preglasitve",
        "sensorsWithWarnings": "Senzorji z opozorili",
        "pairingStatus": "Stanje seznanjanja",
        "pairingStatusDescription": "Trenutno stanje seznanjanja in zadnji izid.",
        "pairingIdle": "Seznanjanje v mirovanju",
        "recentActivitySnapshot": "Posnetek nedavne dejavnosti",
        "recentActivityDescription": "Nazadnje videni senzorji iz zadnje osvežitve.",
        "noRecentActivity": "Ni posnetka nedavne dejavnosti",
        "liveViewHint": "Za spremljanje dejavnosti senzorjev v realnem času uporabite Senzorji > Pogled v živo.",
        "sensorHealth": "Zdravje senzorjev / opozorila",
        "sensorHealthDescription": "Odprite skupine opozoril in senzorje, ki jih je treba pregledati.",
        "diagnosticsHint": "Napredne podrobnosti anomalij in učenja so na voljo v Diagnostiki.",
        "quickActions": {
          "title": "Hitra dejanja",
          "description": "Običajna dejanja vzdrževanja RF Bridge.",
          "pair": {
            "title": "Seznani senzor",
            "description": "Odprite okno seznanjanja in naučite nov RF senzor."
          },
          "sensors": {
            "title": "Preglej senzorje",
            "description": "Iščite, preglejte in upravljajte seznanjene RF senzorje."
          },
          "importExport": {
            "title": "Varnostna kopija ali obnovitev",
            "description": "Izvozite seznanjene RF senzorje ali preverite uvozno datoteko."
          },
          "diagnostics": {
            "title": "Diagnostika",
            "description": "Preglejte opozorila in prenesite diagnostiko RF Bridge."
          }
        },
        "quickActionsDescription": "Običajna dejanja vzdrževanja RF Bridge.",
        "remaining": "Preostalo: {{seconds}} s",
        "status": {
          "title": "Stanje RF Bridge",
          "description": "Trenutni popis RF Bridge in pokritost prepoznavanja."
        },
        "runtime": "Izvajanje",
        "recentActivityCount": "Nedavna dejavnost",
        "warnings": {
          "title": "Opozorila"
        },
        "recentActivity": {
          "title": "Posnetek nedavne dejavnosti",
          "description": "Nazadnje videni senzorji iz zadnje osvežitve.",
          "emptyTitle": "Ni posnetka nedavne dejavnosti",
          "emptyDescription": "Za spremljanje dejavnosti senzorjev v realnem času uporabite Senzorji > Pogled v živo."
        },
        "noWarnings": "Ni opozoril senzorjev RF Bridge.",
        "warningGroups": {
          "mappingPending": "Odprto/zaprto še ni znano",
          "modeBlocked": "Blokirano zaradi načina",
          "suppressed": "Zatrto",
          "needsReview": "Zahteva pregled",
          "noTriggerAnchor": "Brez sidra sprožitve",
          "anomaly": "Anomalija",
          "override": "Preglasitev",
          "sliceEmpty": "Prazen izrez",
          "codeEvidence": "Dokazi o kodi"
        }
      },
      "live": {
        "title": "Dejavnost senzorjev v živo",
        "description": "Zadetki senzorjev v realnem času, medtem ko je ta predal odprt.",
        "emptyTitle": "Še ni dejavnosti senzorjev v živo",
        "emptyDescription": "Sprožite senzor, medtem ko je ta predal odprt, da se dejavnost prikaže tukaj."
      },
      "importExport": {
        "exportTitle": "Izvoz",
        "exportDescription": "Prenesite trenutne seznanjene senzorje ali posnetek diagnostike.",
        "exportSensors": "Izvozi senzorje",
        "downloadDiagnostics": "Prenesi diagnostiko",
        "importTitle": "Uvoz",
        "importDescription": "Izberite datoteko JSON senzorjev in jo pred uveljavitvijo preverite.",
        "chooseJson": "Izberi JSON senzorjev",
        "validateImport": "Preveri uvoz",
        "previewTitle": "Predogled / uveljavitev",
        "previewDescription": "Preglejte prihajajoče spremembe in izberite način uveljavitve.",
        "safe": "Varno",
        "duplicates": "Dvojniki",
        "conflicts": "Konflikti",
        "addSafe": "Dodaj varne",
        "replaceConflicts": "Zamenjaj konflikte",
        "fullReplace": "Popolna zamenjava",
        "fullReplaceWarning": "Popolna zamenjava odstrani in zamenja obstoječe senzorje.",
        "applyImport": "Uveljavi uvoz",
        "noPreviewTitle": "Še ni predogleda uvoza",
        "noPreviewDescription": "Izberite datoteko in jo preverite za predogled sprememb.",
        "table": {
          "nameId": "Ime / ID",
          "type": "Vrsta",
          "action": "Dejanje",
          "reason": "Razlog"
        },
        "backup": {
          "title": "Varnostna kopija",
          "description": "Izvozite seznanjene RF senzorje ali prenesite posnetek diagnostike."
        },
        "restore": {
          "title": "Obnovitev",
          "description": "Izberite datoteko JSON senzorjev in jo pred uveljavitvijo sprememb preverite."
        },
        "noPreview": "Še ni predogleda uvoza."
      },
      "diagnostics": {
        "emptyTitle": "Diagnostika ni naložena",
        "emptyDescription": "Za nalaganje najnovejšega posnetka diagnostike uporabite osvežitev ali prenos.",
        "snapshotSummary": "Povzetek posnetka",
        "snapshotDescription": "Skupni podatki okolja Home Assistant in posnetka RF Bridge.",
        "generated": "Ustvarjeno",
        "haVersion": "Različica HA",
        "python": "Python",
        "timeZone": "Časovni pas",
        "totalSensors": "Skupaj senzorjev",
        "uniqueCodes": "Edinstvene RF kode",
        "dominantCodes": {
          "title": "Prevladujoče RF kode"
        },
        "sensorSummary": "Povzetek diagnostike senzorjev",
        "sensorSummaryDescription": "Seznanjeni senzorji s trenutnimi skupinami opozoril.",
        "anomalies": "Anomalije",
        "codeEvidence": "Dokazi o kodi",
        "sliceEmpty": "Prazen izrez",
        "downloadTitle": "Prenos / neobdelana diagnostika",
        "downloadDescription": "Prenesite posnetek ali preglejte neobdelano vsebino diagnostike.",
        "downloadJson": "Prenesi diagnostiko JSON",
        "rawJson": "Neobdelana diagnostika JSON",
        "snapshot": {
          "title": "Povzetek posnetka"
        },
        "warnings": {
          "title": "Opozorila senzorjev"
        },
        "dominantCodesDescription": "Najpogosteje opažene RF kode v trenutnem posnetku diagnostike.",
        "noDominantCodes": "V tem posnetku ni prevladujočih RF kod.",
        "showingTopCodes": "Prikazane najpogostejše RF kode.",
        "anomalyReview": {
          "title": "Pregled anomalij",
          "description": "Preglejte RF kode, ki se zdijo povezane s seznanjenimi senzorji, vendar niso zaupanja vredne kode sprožitve.",
          "empty": "Ni nerešenih RF anomalij.",
          "unresolved": "Nerešeno",
          "associated": "Povezano",
          "dismissed": "Opuščeno",
          "doesNotTrigger": "Ne sproži alarma",
          "associateNonTriggering": "Poveži kot brez sprožitve",
          "dismiss": "Opusti",
          "restore": "Obnovi",
          "unassociate": "Odstrani povezavo",
          "markAsBattery": "Označi kot baterijo",
          "markAsTamper": "Označi kot sabotažo",
          "autoEvidenceNote": "Samodejni dokazi označijo samo možne spremljajoče ali statusne kode. Vrsto sabotaže ali stanja je treba potrditi ročno ali z izrecnimi dokazi naprave. RF Bridge ne more zaznati šibke baterije.",
          "seenInLastActivations": "Opaženo v {{count}} od zadnjih {{total}} sprejetih aktivacij",
          "seenInLastActivations_one": "Opaženo v {{count}} od zadnjih {{total}} sprejetih aktivacij",
          "seenInLastActivations_two": "Opaženo v {{count}} od zadnjih {{total}} sprejetih aktivacij",
          "seenInLastActivations_few": "Opaženo v {{count}} od zadnjih {{total}} sprejetih aktivacij"
        }
      },
      "detail": {
        "selectTitle": "Izberite senzor",
        "selectDescription": "Izberite senzor s seznama, da ga pregledate tukaj.",
        "summary": "Povzetek",
        "summaryDescription": "Upravljajte identiteto senzorja in metapodatke preglasitve.",
        "name": "Ime",
        "nameHelp": "Prikazno ime, prikazano na plošči",
        "userTypeOverride": "Preglasitev vrste uporabnika",
        "userTypeOverrideHelp": "Neobvezna ročna preglasitev. Pustite nenastavljeno, da ohranite izpeljano vedenje.",
        "useInferredType": "Uporabi izpeljano vrsto",
        "sensorId": "ID senzorja",
        "effectiveType": "Dejanska vrsta",
        "userType": "Vrsta uporabnika",
        "inherited": "Podedovano",
        "inferredType": "Izpeljana vrsta",
        "managedZone": "Upravljana cona",
        "managedOrigin": "Upravljani izvor",
        "confidence": "Zaupanje",
        "created": "Ustvarjeno",
        "saveChanges": "Shrani spremembe",
        "resetChanges": "Ponastavi spremembe",
        "alarmRouting": "Usmerjanje alarma",
        "alarmRoutingDescription": "Kako postopek alarma trenutno ovrednoti ta senzor.",
        "alarmState": "Stanje alarma",
        "currentArmMode": "Trenutni način vklopa",
        "triggerPathNow": "Trenutna pot sprožitve",
        "blockReason": "Razlog blokade",
        "noTriggerContext": "Ni aktivnega konteksta sprožitve",
        "blocked": "Blokirano",
        "notBlocked": "Ni blokirano",
        "recognition": "Prepoznavanje",
        "recognitionDescription": "Trenutno pooblastilo za sprožitev in zdravje prepoznavanja.",
        "recognitionMode": "Način prepoznavanja",
        "triggerGate": "Vrata sprožitve",
        "totalAttempts": "Skupaj poskusov",
        "recognizedBursts": "Prepoznani izbruhi",
        "suppressionRatio": "Razmerje zatrtja",
        "lastSuppressedReason": "Zadnji razlog zatrtja",
        "triggerCapableCodes": "Kode, ki lahko sprožijo",
        "triggerCapableHelp": "Kode, ki smejo sprožiti ta senzor",
        "associatedOnlyCodes": "Kode samo za povezavo",
        "associatedOnlyHelp": "Lastne kode, ki niso začetna sidra sprožitve",
        "stateLearning": "Učenje stanja",
        "stateLearningDescription": "Predali stanja vrat, semantika in dokazi prehodov.",
        "stateKind": "Vrsta stanja",
        "learningStatus": "Stanje učenja",
        "semanticMapping": "Semantična preslikava",
        "mappingReady": "Preslikava pripravljena",
        "mappingSource": "Vir preslikave",
        "transitions": "Prehodi",
        "longIdleResolutions": "Razrešitve dolgega mirovanja",
        "bucketA": "Signal A",
        "bucketAHelp": "Trenutni predal stanja A",
        "bucketB": "Signal B",
        "bucketBHelp": "Trenutni predal stanja B",
        "seedBucketA": "Seme predala A",
        "seedBucketAHelp": "Začetna semena seznanjanja strani A",
        "seedBucketB": "Seme predala B",
        "seedBucketBHelp": "Začetna semena seznanjanja strani B",
        "noStateTitle": "Ni trajnega modela stanja",
        "noStateDescription": "Ta senzor trenutno ne izpostavlja trajnega modela stanja.",
        "diagnosticsSummary": "Povzetek diagnostike",
        "diagnosticsSummaryDescription": "Preprost povzetek globljih signalov izvajanja. Polne razčlenitve so v Diagnostiki.",
        "anomaliesDetected": "Zaznane anomalije",
        "recognitionSuppressions": "Zatrtja prepoznavanja",
        "sliceEmptyCount": "Število praznih izrezov",
        "advancedDiagnostics": "Napredna diagnostika",
        "availableInDiagnostics": "Na voljo v Diagnostiki",
        "viewDiagnostics": "Poglej diagnostiko",
        "codes": "Kode",
        "codesDescription": "Skupine kod lastništva in sprožitve samo za branje.",
        "primarySignatureCodes": "Primarne kode / podpisi",
        "primarySignatureHelp": "Primarna sidra lastništva",
        "baseline": "Osnova",
        "baselineHelp": "Lastne osnovne kode",
        "triggerCapable": "Sposobno sprožitve",
        "triggerCapableInitialHelp": "Začetna sidra sprožitve",
        "secondaryAssociated": "Sekundarne / povezane",
        "secondaryAssociatedHelp": "Lastne kode brez sprožitve",
        "editPairedCodes": "Uredi seznanjene kode",
        "actionsDescription": "Varne, občutljive in nevarne operacije vzdrževanja.",
        "safe": "Varno",
        "sensitive": "Občutljivo",
        "dangerous": "Nevarno",
        "saveNameType": "Shrani ime/vrsto",
        "resetLearning": "Ponastavi učenje",
        "resetLearningAndOverride": "Ponastavi učenje in počisti preglasitev",
        "deleteSensor": "Izbriši senzor",
        "openClosedOverride": "Preglasitev odprto / zaprto",
        "needsBothSides": "Najprej potrebuje obe strani vrat A in B",
        "mappingConfidence": "Zaupanje {{confidence}} - {{reason}}",
        "unmapped": "nepreslikano",
        "swap": "Zamenjaj",
        "automatic": "Samodejno",
        "lastSeen": "Nazadnje viden",
        "primaryCodes": "Primarne kode",
        "secondaryCodes": "Sekundarne kode",
        "acceptedValues": "Sprejete vrednosti"
      },
      "codeList": {
        "none": "Brez",
        "codes": "Kode",
        "copied": "{{title}} kopirano"
      },
      "signature": {
        "title": "Uredi seznanjene kode",
        "warning": "Spremembe podpisa lahko pokvarijo prepoznavanje, razveljavijo naučeno vedenje in pozneje morda zahtevajo ponastavitev učenja.",
        "currentSignature": "Trenutni podpis",
        "currentBaseline": "Trenutna osnova",
        "currentTriggerCodes": "Trenutne kode, ki lahko sprožijo",
        "proposedSignature": "Predlagani podpis",
        "added": "Dodano",
        "removed": "Odstranjeno",
        "validation": "Preverjanje",
        "valid": "Podpis je videti veljaven",
        "invalid": "Podpis ne sme biti prazen",
        "likelyConflicts": "Verjetni konflikti",
        "exact": "natančno",
        "overlap": "prekrivanje",
        "acknowledge": "Razumem, da to lahko pokvari prepoznavanje",
        "typeUpdate": "Za nadaljevanje vnesite UPDATE",
        "saveCodes": "Shrani kode",
        "discardConfirm": "Naj zavržem neshranjene spremembe podpisa?"
      },
      "time": {
        "never": "Nikoli",
        "none": "Brez",
        "noRecentActivity": "Ni nedavne dejavnosti",
        "justNow": "Pravkar",
        "secondsAgo": "pred {{count}} s",
        "secondsAgo_one": "pred {{count}} s",
        "secondsAgo_two": "pred {{count}} s",
        "secondsAgo_few": "pred {{count}} s",
        "minutesAgo": "pred {{count}} min",
        "minutesAgo_one": "pred {{count}} min",
        "minutesAgo_two": "pred {{count}} min",
        "minutesAgo_few": "pred {{count}} min",
        "hoursAgo": "pred {{count}} h",
        "hoursAgo_one": "pred {{count}} h",
        "hoursAgo_two": "pred {{count}} h",
        "hoursAgo_few": "pred {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Odprto/zaprto še ni znano",
          "description": "Ta senzor še zahteva pregled, preden lahko RUBISE popolnoma razvrsti njegovo RF dejavnost.",
          "effect": "Senzor je morda prepoznan, vendar nekemu vedenju morda še ni mogoče zaupati.",
          "recommendedAction": "Odprite Senzorje in preglejte preslikavo senzorja."
        },
        "modeBlocked": {
          "label": "Blokirano zaradi načina",
          "description": "Ta senzor ima dejavnost, ki je blokirana za enega ali več načinov alarma.",
          "effect": "Dejavnost je lahko prezrta v načinih, v katerih senzor ne sme sprožiti.",
          "recommendedAction": "Preglejte nastavitve načinov senzorja in dodelitve con."
        },
        "suppressed": {
          "label": "Zatrto",
          "description": "Ta senzor ima dejavnost, ki jo trenutno zatirajo varnostna pravila RF Bridge.",
          "effect": "Zatrta dejavnost ne bo povišana v zaupanja vreden sprožilec.",
          "recommendedAction": "Pred spremembo vedenja odprite Diagnostiko in preglejte nedavno RF dejavnost."
        },
        "needsReview": {
          "label": "Zahteva pregled",
          "description": "Ta senzor ima naučeno vedenje ali metapodatke, ki jih je treba preveriti.",
          "effect": "RUBISE morda še naprej deluje, vendar senzor morda ni optimalno razvrščen.",
          "recommendedAction": "Odprite Senzorje in potrdite vrsto senzorja, sobo in vedenje sprožitve."
        },
        "noTriggerAnchor": {
          "label": "Brez sidra sprožitve",
          "description": "RUBISE za ta senzor ni prepoznal zaupanja vredne RF kode, ki lahko sproži.",
          "effect": "Senzor morda ne bo mogel sprožiti alarma, dokler se ne nauči zanesljive kode.",
          "recommendedAction": "Senzor običajno sprožite ali ga znova seznanite, da se RUBISE nauči pravilne kode."
        },
        "common": {
          "whatItMeans": "Kaj to pomeni:",
          "effect": "Učinek:",
          "recommendedAction": "Kaj storiti:"
        },
        "anomaly": {
          "label": "Anomalija",
          "description": "Ta senzor oddaja RF kode, ki se ne ujemajo z njegovim običajnim naučenim vedenjem.",
          "effect": "Nekatere kode lahko predstavljajo sabotažo, obnovitev, stanje ali signale, specifične za napravo.",
          "recommendedAction": "Preglejte Diagnostiko in presodite, ali naj dodatne kode ostanejo samo povezane ali se po ponavljajočih se dokazih povišajo."
        },
        "override": {
          "label": "Preglasitev",
          "description": "Ta senzor ima ročne nastavitve, ki preglasijo naučeno vedenje RF Bridge.",
          "effect": "Ročne izbire imajo prednost pred samodejnim učenjem.",
          "recommendedAction": "Če preglasitev ni več potrebna, preglejte senzor."
        },
        "sliceEmpty": {
          "label": "Prazen izrez",
          "description": "RUBISE iz nedavne RF dejavnosti ni mogel izpeljati uporabnega izreza aktivacije.",
          "effect": "Učenje in diagnostika imata za ta senzor morda manj dokazov.",
          "recommendedAction": "Senzor znova sprožite in, če opozorilo ostane, preglejte Diagnostiko."
        },
        "codeEvidence": {
          "label": "Dokazi o kodi",
          "description": "Ta senzor ima dokaze o RF kodi, ki še niso dovolj močni za samodejno povišanje.",
          "effect": "RUBISE bo kodo obravnaval previdno, dokler ponavljajoča se dejavnost ne potrdi njene vloge.",
          "recommendedAction": "Senzor uporabljajte običajno in presodite, ali naj koda ostane samo povezana."
        }
      },
      "status": {
        "idle": "V mirovanju",
        "success": "Uspeh",
        "failed": "Neuspešno",
        "duplicate": "Dvojnik",
        "latestOutcome": "Zadnji izid seznanjanja",
        "warning": "Opozorilo",
        "review": "Zahteva pregled",
        "confirm": "Potrdi"
      },
      "warningFilters": {
        "override": "Preglasitev",
        "mapping_pending": "Odprto/zaprto še ni znano",
        "suppressed": "Zatrto",
        "mode_blocked": "Blokirano zaradi načina",
        "unresolved": "Nerešeno",
        "no_trigger_anchor": "Brez sidra sprožitve",
        "anomaly": "Anomalija",
        "needs_review": "Zahteva pregled",
        "slice_empty": "Prazen izrez",
        "code_evidence": "Dokazi o kodi"
      },
      "sort": {
        "name": "Ime",
        "activity": "Dejavnost",
        "type": "Vrsta",
        "created": "Ustvarjeno"
      },
      "sensors": {
        "description": "Iščite, filtrirajte in preglejte seznanjene senzorje.",
        "searchPlaceholder": "Išči ime, ID ali kode",
        "type": "Vrsta",
        "warning": "Opozorilo",
        "sort": "Razvrsti",
        "liveViewOpen": "Pogled v živo odprt",
        "resetFilters": "Ponastavi filtre",
        "filtersActive": "Filtri aktivni",
        "clearFilters": "Počisti filtre",
        "activeSearch": "Iskanje: {{value}}",
        "activeType": "Vrsta: {{value}}",
        "activeWarning": "Opozorilo: {{value}}",
        "noMatch": "Noben senzor se ne ujema s trenutnimi filtri",
        "noMatchDescription": "Poskusite počistiti iskanje ali filtre opozoril.",
        "backToSensors": "Nazaj na senzorje",
        "empty": {
          "title": "Še ni seznanjenih RF senzorjev",
          "description": "Začnite seznanjanje, da naučite nov RF senzor vrat, PIR, daljinec ali neznan senzor."
        },
        "details": {
          "triggerCapableCodes": "Kode, ki lahko sprožijo",
          "triggerCapableDescription": "Kode, ki jim zaupamo za aktivacijo tega RF senzorja.",
          "associatedCodes": "Povezane kode brez sprožitve",
          "associatedDescription": "Kode, povezane s tem senzorjem, kot so sabotaža, nadzor, stanje ali neznani sekundarni signali. Te ne sprožijo alarma.",
          "unresolvedAnomalies": "Nerešene anomalije",
          "noAssociatedCodes": "Ni povezanih kod brez sprožitve.",
          "noUnresolvedAnomalies": "Ni nerešenih anomalij."
        },
        "lifecycleRemovedTitle": "Odstranjeni RF-senzorji",
        "lifecycleRemovedBody": "RF Bridge hrani te zapise, da jih je mogoče varno obnoviti. Obnovljeni senzorji ostanejo onemogočeni.",
        "lifecycleSuppressedTitle": "Zadušeni RF-podpisi",
        "lifecycleSuppressedBody": "Pozabite zadušen podpis, da je mogoče isto RF-napravo znova seznaniti."
      },
      "pairing": {
        "control": "Nadzor seznanjanja",
        "controlDescription": "Začnite okno seznanjanja in spremljajte njegovo trenutno stanje.",
        "window": "Okno seznanjanja",
        "windowHelp": "Privzeto je {{defaultSeconds}} s. Za posamezno sejo lahko izberete okno med {{minSeconds}} s in {{maxSeconds}} s.",
        "finalizing": "Zaključevanje – sprejemanje poznih izbruhov še {{seconds}} s",
        "active": "Seznanjanje aktivno – preostalo {{remaining}} s od okna {{window}} s",
        "notRunYet": "Seznanjanje še ni bilo izvedeno.",
        "manualAdd": "Ročno dodaj senzor",
        "manualAddDescription": "Samo napredna rezerva za dodajanje senzorja neposredno iz znanih kod.",
        "optionalDisplayName": "Neobvezno prikazno ime",
        "typeOverride": "Preglasitev vrste",
        "unknownUnset": "Neznano / nenastavljeno",
        "signatureCodes": "Kode podpisa",
        "signaturePlaceholder": "Ena koda na vrstico ali ločene z vejicami",
        "signatureHelp": "Dodajte samo lastne kode podpisa. ID senzorja se ustvari samodejno.",
        "result": "Rezultat seznanjanja",
        "resultDescription": "Zadnji izid seznanjanja in lastne skupine kod.",
        "diagnostics": "Diagnostika seznanjanja",
        "diagnosticsDescription": "Izbira zmagovalca in povzetek profila seznanjanja.",
        "summaryMode": "Način",
        "summaryWinnerReject": "Zmagovalec / zavrnjen",
        "summaryCoverage": "Pokritost",
        "summaryMargin": "Razlika",
        "stateAnchorPrimaryCodes": "Primarne kode sidra stanja",
        "familyAuxiliaryCodes": "Pomožne kode družine",
        "companionOnlyCodes": "Kode samo spremljajoče",
        "rawPairingProfile": "Neobdelan profil seznanjanja",
        "lastCreated": "Zadnje seznanjanje je ustvarilo {{sensor}}",
        "lastDuplicate": "Zadnje seznanjanje se je ujemalo z obstoječim senzorjem.",
        "lastFailed": "Zadnje seznanjanje ni uspelo: {{reason}}",
        "pairedWithAuxiliary": "Seznanjeno s pomožnimi kodami",
        "pairedAsDoorFamilySensor": "Seznanjeno kot senzor družine vrat",
        "pairedAsSimpleSensor": "Seznanjeno kot preprost senzor",
        "matchedExistingSensor": "Ujemalo se je z obstoječim senzorjem {{sensor}}",
        "failedGeneric": "Seznanjanje ni uspelo.",
        "openSensor": "Odpri senzor",
        "openExistingSensor": "Odpri obstoječi senzor",
        "pairAnother": "Seznani še enega",
        "openDiagnostics": "Odpri diagnostiko",
        "title": "Seznani RF senzor",
        "description": "Odprite začasno okno učenja in sprožite en RF senzor.",
        "disabled": "Seznanjanje ni na voljo, medtem ko je RF Bridge onemogočen.",
        "status": {
          "idle": "V mirovanju",
          "listening": "Poslušanje",
          "success": "Uspeh",
          "failed": "Neuspešno",
          "duplicate": "Dvojnik"
        },
        "profile": {
          "title": "Kaj seznanjate?",
          "auto": {
            "label": "Samodejno / pametno zaznavanje",
            "description": "RUBISE analizira RF dejavnost in samodejno odloči o najboljšem modelu senzorja. To je privzeto in dobro deluje pri večini senzorjev."
          },
          "doorContact": {
            "label": "Senzor vrat / kontakta",
            "description": "Uporabite za senzorje odprto/zaprto, kot so vrata, okna, vrtna vrata, predali ali kontaktni senzorji. RUBISE bo pred shranjevanjem kot zaupanja vrednega senzorja vrat zahteval dokaze o obeh stanjih."
          },
          "pirMotion": {
            "label": "Senzor gibanja PIR",
            "description": "Uporabite za senzorje gibanja. RUBISE pričakuje ponavljajoče se aktivacije v slogu gibanja brez trajnih stanj odprto/zaprto."
          },
          "remoteOther": {
            "label": "Daljinec / Gumb / Drugo",
            "description": "Uporabite za daljince, paniko gumbe, zvonce, enkratne senzorje ali neznane RF naprave. RUBISE tega ne bo obravnaval kot senzorja vrat/kontakta, razen če ga pozneje pregledate."
          }
        },
        "instructions": {
          "auto": "Uporabite obstoječo samodejno logiko seznanjanja. Najboljše, kadar niste prepričani ali ima senzor nenavadno RF vedenje.",
          "doorContact": "Pri senzorjih vrat/kontaktov med seznanjanjem dokončajte 3 polne cikle odpiranja/zapiranja. Med posameznimi premiki počakajte 2 do 3 sekunde, da RUBISE jasno loči stanja.\n\nPrimer:\nOdpri -> počakaj 2–3 s -> Zapri -> počakaj 2–3 s -> Odpri -> počakaj 2–3 s -> Zapri -> počakaj 2–3 s -> Odpri -> počakaj 2–3 s -> Zapri\n\nSenzorja vrat ne seznanjajte samo z enim premikom. RUBISE potrebuje obe stanji, da ga lahko varno uporablja kot senzor vrat/kontakta.",
          "pirMotion": "Med seznanjanjem večkrat sprožite senzor gibanja. Če ima senzor premor, med sprožitvami počakajte nekaj sekund.",
          "remoteOther": "To uporabite za daljince, gumbe, zvonce, paniko gumbe ali RF naprave, ki ne predstavljajo trajnega stanja odprto/zaprto."
        },
        "lastNeedsReview": "Zadnje seznanjanje zahteva pregled: {{reason}}",
        "confirm": {
          "title": "Najden nov RF senzor",
          "detectedType": "Zaznana vrsta",
          "expectedProfile": "Pričakovani profil",
          "triggerCapableCodes": "Kode, ki lahko sprožijo",
          "nonTriggeringCodes": "Kode samo povezane / brez sprožitve",
          "stateMapping": "Preslikava stanja odprto/zaprto",
          "warnings": "Opozorila"
        },
        "review": {
          "title": "Seznanjanje zahteva pregled"
        },
        "validation": {
          "autoMode": "Samodejni način je ohranil obstoječe vedenje seznanjanja.",
          "guidedConfirmRequired": "Pred shranjevanjem preglejte zaznani RF senzor.",
          "doorTwoStateConfirmed": "Seznanjanje vrat/kontakta je našlo zanesljive dokaze za obe stanji.",
          "pirStatelessTriggerConfirmed": "Seznanjanje v slogu gibanja je našlo zanesljive dokaze sprožitve.",
          "remoteStatelessTriggerConfirmed": "Seznanjanje daljinca/gumba je našlo zanesljive dokaze sprožitve.",
          "doorMissingSecondState": "Seznanjanje vrat nepopolno. RUBISE je zaznal samo eno zanesljivo stanje vrat, zato ni bil shranjen kot zaupanja vreden senzor vrat/kontakta.",
          "doorSemanticMappingAmbiguous": "Preslikava stanja vrat je dvoumna. Preden temu zaupate kot senzorju vrat/kontakta, potrdite strani odprto/zaprto.",
          "doorSecondSideOnlyAnomaly": "Druga stran vrat se je pojavila samo kot anomalija ali dokaz brez sprožitve.",
          "doorNoTriggerAnchor": "Seznanjanje vrat ni našlo kode sidra, ki lahko sproži.",
          "pirLooksTwoState": "To je videti bolj kot senzor vrat/kontakta kot senzor gibanja PIR.",
          "pirNoReliableTrigger": "Seznanjanje PIR ni našlo zanesljive kode sprožitve.",
          "remoteLooksTwoState": "To je videti bolj kot senzor vrat/kontakta kot naprava daljinca/gumba.",
          "ownerConflict": "Seznanjanje je našlo kode, ki so videti last drugega senzorja.",
          "duplicateSensor": "Seznanjanje se je ujemalo z obstoječim senzorjem.",
          "notEnoughEvidence": "Seznanjanje ni zbralo dovolj zanesljivih RF dokazov."
        },
        "actions": {
          "tryAgain": "Poskusi seznaniti znova",
          "saveAsUnknown": "Shrani kot neznan senzor brez stanja",
          "saveForReview": "Shrani samo za pregled",
          "confirmSave": "Potrdi shranjevanje",
          "saveAsPirAnyway": "Vseeno shrani kot PIR",
          "saveAsRemoteAnyway": "Vseeno shrani kot daljinec/gumb"
        },
        "lastPendingConfirmation": "Zadnje seznanjanje je pripravljeno za potrditev: {{reason}}",
        "sharedCodesWarning": "Uporablja jih tudi drug senzor: {{codes}}. Te kode ta senzor nikoli ne sprožijo.",
        "openSettings": "Odpri nastavitve RF",
        "signalsHeard": "Zaznani signali: {{count}}",
        "failure": {
          "noSignal": "RUBISE ni zaznal nobenega signala. Preverite, ali je modul RF povezan, približajte senzor in poskusite znova.",
          "tooFew": "RUBISE ni zaznal dovolj jasnih signalov. Senzor sprožite 3- ali 4-krat v razmiku nekaj sekund in poskusite znova."
        },
        "doorNow": {
          "question": "Ali so vrata trenutno odprta ali zaprta?",
          "help": "Tako RUBISE ve, kateri signal pomeni odprto, zato zapiranje vrat nikoli ne bo videti kot odpiranje.",
          "notSure": "Ne vem",
          "savedOpen": "Shranjeno: vrata so odprta.",
          "savedClosed": "Shranjeno: vrata so zaprta."
        }
      },
      "actions": {
        "startPairing": "Začni seznanjanje",
        "openSensors": "Odpri senzorje",
        "openImportExport": "Odpri uvoz / izvoz",
        "openDiagnostics": "Odpri diagnostiko",
        "openLiveView": "Odpri pogled v živo",
        "openSystemSettings": "Odpri nastavitve RF Bridge",
        "openDiagnosticsFiltered": "Odpri Diagnostiko",
        "openSensorsFiltered": "Odpri Senzorje",
        "openSensor": "Odpri senzor",
        "dismissAllAnomalies": "Opusti vse anomalije",
        "openSettings": "Odpri nastavitve"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Izpostavi binarne senzorje RF Bridge",
          "description": "Ustvari entitete binary_sensor Home Assistant za vgrajene senzorje RF Bridge. To izklopite, če želite, da RUBISE RF senzorje upravlja samo interno.",
          "warningDuplicateAvoidance": "Senzorji RF Bridge ostanejo upravljani na zavihku RF Bridge v vsakem primeru. Onemogočite izpostavitev, da se izognete podvojenim vrsticam binary_sensor v Home Assistant."
        },
        "title": "Nastavitve RF Bridge",
        "status": {
          "title": "Stanje izvajanja",
          "description": "Stanje samo za branje za vgrajeno izvajanje, oddajanje zunanjih dogodkov za združljivost, seznanjene senzorje in hranjene izbruhe."
        },
        "pairing": {
          "title": "Seznanjanje in hramba",
          "description": "Prilagodite okno učenja, varnostno obdobje poznih izbruhov in zmogljivost diagnostičnih izbruhov."
        },
        "runtime": {
          "title": "Izvajanje in zunanje integracije",
          "description": "Nadzirajte vgrajeni sprejem, oddajanje zunanjih dogodkov za združljivost in neobvezne entitete Home Assistant."
        },
        "description": "Nastavite vgrajeni RF sprejem, oddajanje zunanjih dogodkov za združljivost, okna seznanjanja in zmogljivost hranjenih diagnostičnih podatkov."
      },
      "disabled": {
        "title": "RF Bridge je onemogočen",
        "description": "Shranjeni RF senzorji in diagnostika ostanejo na voljo. Seznanjanje in sprejem v živo zahtevata omogočitev vgrajenega izvajanja RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Šibka baterija",
        "tamper": "Sabotaža",
        "supervision": "Nadzor",
        "status": "Statusna koda",
        "unknownSecondary": "Neznana sekundarna koda",
        "other": "Druga koda",
        "associated": "Povezana koda",
        "trigger": "Koda sprožitve",
        "unknownCompanion": "Neznana spremljajoča koda",
        "possibleCompanion": "Možna spremljajoča koda",
        "possibleStatusCompanion": "Možna statusna / spremljajoča koda",
        "possibleBatteryStatusCompanion": "Možna baterijska/statusna spremljava",
        "possibleTamperStatusCompanion": "Možna sabotažna/statusna spremljava"
      },
      "help": {
        "actions": {
          "openPairing": "Odpri seznanjanje",
          "openSensors": "Odpri senzorje",
          "openDiagnostics": "Odpri diagnostiko",
          "openSystem": "Odpri nastavitve sistema",
          "openImportExport": "Odpri uvoz / izvoz"
        },
        "registry": {
          "services": "Storitve RF Bridge",
          "sensorTypes": "Vrste upravljanih RF senzorjev",
          "warningCategories": "Kategorije diagnostičnih opozoril",
          "compatibilityEvents": "Neobvezni dogodki za združljivost",
          "anomalyActions": "Razpoložljiva dejanja pregleda anomalij",
          "pairingProfiles": "Profili seznanjanja, ki jih podpira ta različica"
        },
        "sections": {
          "setup": {
            "title": "Začetna nastavitev",
            "points": {
              "1": "Povežite in preverite sprejemnik ali most ESPHome v Home Assistant.",
              "2": "Omogočite Vgrajeni RF Bridge v nastavitvah Sistema.",
              "3": "Izberite, ali naj se samostojni dogodki za združljivost med selitvijo porabljajo.",
              "4": "Izogibajte se izvajanju podvojenih merodajnih postopkov, ki isti okvir sprejmeta dvakrat.",
              "5": "Pred začetkom seznanjanja odprite Diagnostiko in potrdite, da opažanja prihajajo."
            },
            "summary": "Omogočite eno merodajno izvajanje in preverite čist RF sprejem.",
            "intro": "Začnite s sprejemom na strojni opremi, nato omogočite vgrajenega upravitelja in šele nato seznanjajte alarmne senzorje."
          },
          "pairing": {
            "title": "Vodnik za seznanjanje",
            "points": {
              "1": "Kontakt vrat: začnite zaprt, zaženite seznanjanje Kontakta vrat, nato ga večkrat odprite in zaprite.",
              "2": "PIR: pustite ga, da se umiri, zaženite seznanjanje Gibanja PIR, nato ustvarite več ločenih aktivacij gibanja.",
              "3": "Daljinec: zaženite seznanjanje Daljinec / Drugo in večkrat pritisnite samo predvideni gumb.",
              "4": "Pred potrditvijo preglejte primarne kode sprožilca in sekundarne dokaze/stanje.",
              "5": "Podvojen podpis je zavrnjen, ker ena RF identiteta ne more varno pripadati dvema zapisoma.",
              "6": "Če je zajem šumen ali dvoumen, prekličite in ponovite, namesto da bi vsilili preslikavo."
            },
            "summary": "Zajemite namerna, ponavljajoča se fizična dejanja znotraj omejenega okna seznanjanja.",
            "intro": "Seznanjajte eno napravo naenkrat v mirnem RF okolju in uporabite ujemajoč profil."
          },
          "anomalies": {
            "title": "Pregled anomalij",
            "points": {
              "1": "Povežite samo dobro razumljene dokaze sabotaže, nadzora ali stanja.",
              "2": "Opustitev skrije pregledano anomalijo; kode ne naredi sposobne sprožitve.",
              "3": "Povezavo kode odstranite, ko poznejši dokazi pokažejo, da ne pripada senzorju.",
              "4": "Po vsaki spremembi modela ponovite nadzorovano preizkušanje."
            },
            "intro": "Anomalije so opažanja, ki se še ne ujemajo zanesljivo z naučenim modelom.",
            "summary": "Razvrstite ali opustite dokaze, ne da bi jih po nesreči povišali v sprožilec alarma."
          },
          "troubleshooting": {
            "title": "Odpravljanje težav",
            "summary": "Napake poiščite tako, da po vrsti preverite prenos, lastništvo, učenje in pravilnik.",
            "points": {
              "1": "Brez dejavnosti: preverite napajanje sprejemnika, dnevnike, frekvenco, podporo protokolu, anteno in nastavitev sprejema.",
              "2": "Seznanjanje ne najde ničesar: približajte se, povečajte število namernih ponovitev in zmanjšajte bližnji RF promet.",
              "3": "Dvojnik zavrnjen: poiščite obstoječega lastnika, namesto da bi ustvarili drugi zapis.",
              "4": "Prepoznano, a brez alarma: preglejte pooblastilo za sprožitev, stanje omogočenosti senzorja, cono, način in trenutno stanje alarma.",
              "5": "Napačno stanje odprto/zaprto: ponovite čisto smerno preizkušanje in preglejte dokaze preslikave.",
              "6": "Preveč anomalij: preden kode ročno razvrstite, preverite šum sprejemnika in postavitev strojne opreme."
            },
            "intro": "Začnite pri sprejemniku in napredujte skozi postopek, namesto da bi spremenili več nastavitev naenkrat."
          },
          "esphome": {
            "title": "Odnos z ESPHome",
            "points": {
              "1": "Uporabite dokumentirano storitev RF ingest RUBISE ali podprt most dogodkov.",
              "2": "Skrivnosti hranite v nastavitvi ESPHome/Home Assistant, nikoli v RF diagnostiki ali izvozih.",
              "3": "Ustvarjen YAML ESPHome preverite pred flashanjem in preizkusite sprejem, preden omogočite cone alarma."
            },
            "summary": "ESPHome lahko prenaša RF opažanja; RUBISE ostaja organ za prepoznavanje.",
            "intro": "Sprejemnik ESPHome lahko zajete podatke izpostavi Home Assistant in RUBISE, ne da bi sam sprejemal odločitve alarma."
          },
          "what": {
            "title": "Kaj počne RF Bridge",
            "summary": "Povežite običajne senzorje 433 MHz z upravljanim alarmnim postopkom RUBISE.",
            "points": {
              "1": "Uporabite ga za združljive kontakte vrat, senzorje gibanja PIR, daljince in podobne enosmerne RF naprave.",
              "2": "RF je pogosto neoverjen in enosmeren. Obravnavajte ga kot alarmni vhod, ne kot dokaz identitete.",
              "3": "RF Bridge ne nadomešča uporabnikov, con, načinov, Upravitelja senzorjev ali stroja stanj alarma."
            },
            "intro": "Vgrajeni RF Bridge sprejema radijska opažanja, združuje izbruhe, prepoznava seznanjene naprave in oddaja normalizirano dejavnost senzorjev."
          },
          "sensorManagement": {
            "title": "Upravljanje RF senzorjev",
            "points": {
              "1": "Zapis seznanjenega RF senzorja hrani metapodatke prepoznavanja in učenja.",
              "2": "Zapis Upravitelja senzorjev nadzira ime, vrsto, stanje omogočenosti, cono in vedenje alarma.",
              "3": "Neobvezni binary_sensor Home Assistant je priročna projekcija, ne vir resnice RF.",
              "4": "Brisanje ali onemogočenje ene plasti ne pomeni, da je bila odstranjena vsaka druga plast."
            },
            "summary": "Poznajte razliko med seznanjenimi RF zapisi, upravljanimi senzorji in entitetami HA.",
            "intro": "Register RF Bridge je lastnik radijske identitete; Upravitelj senzorjev je lastnik nastavitve, ki jo vidi alarm."
          },
          "edgeCases": {
            "title": "Pomembni robni primeri",
            "points": {
              "1": "Eno fizično dejanje običajno ustvari veliko podvojenih okvirjev; zatrtje izbruhov je pričakovano.",
              "2": "Okvirji baterije ali nadzora lahko prispejo brez uporabnikovega dejanja.",
              "3": "Izgubljen okvir zapiranja lahko pusti projicirano stanje kontakta zastarelo do naslednjega opažanja.",
              "4": "Dveh naprav s prekrivajočimi se identifikatorji ni dovoljeno dodeliti navzkrižnemu lastništvu.",
              "5": "Motenje, ponovno predvajanje, interferenca ali prazna baterija lahko preprečijo zanesljiv sprejem."
            },
            "intro": "Preproste RF naprave imajo resnične omejitve, ki jih nastavitev ne more povsem odpraviti.",
            "summary": "Načrtujte podvojene okvirje, sporočila baterije, motnje in negotovost enosmernega stanja."
          },
          "security": {
            "title": "Varnost in zasebnost",
            "points": {
              "1": "RF daljinca ali senzorja ne uporabljajte kot edini dejavnik identitete za občutljivo odobritev izklopa.",
              "2": "Uporabite PIN, značko ali druge upravljane poverilnice prek običajnega postopka odobritve RUBISE.",
              "3": "Neobdelanih RF kod, poverilnic, PIN ali podpisov gospodinjstva nikoli ne objavljajte v posnetkih zaslona ali javnih dnevnikih.",
              "4": "Omejite izpostavljenost dogodkov za združljivost in zaščitite Home Assistant, MQTT, ESPHome ter omrežni dostop.",
              "5": "Hranite preizkušeno varnostno kopijo in pred zaupanjem novim preslikavam preglejte nenavadno RF dejavnost."
            },
            "intro": "Večina poceni senzorjev 433 MHz ne zagotavlja močne overitve ali zaupnosti.",
            "summary": "RF obravnavajte kot opazljiv, ponovljiv vhod in občutljive dokaze hranite zunaj rutinskega vmesnika."
          },
          "frequency": {
            "title": "Združljivost 433 MHz",
            "summary": "Sama frekvenca ne zagotavlja združljivosti protokola.",
            "points": {
              "1": "Pred nakupom strojne opreme potrdite frekvenco naprave in lokalne radijske predpise.",
              "2": "Šifriranih izdelkov, izdelkov z rotirajočo kodo, dvosmernih ali lastniških morda ni mogoče naučiti.",
              "3": "Doseg je odvisen od anten, sten, motenj, baterij in postavitve sprejemnika."
            },
            "intro": "Sprejemnik mora podpirati modulacijo in protokol, ki ju ustvarja fizični senzor."
          },
          "zonesModes": {
            "title": "Cone in načini vklopa",
            "points": {
              "1": "Po seznanjanju upravljani senzor dodelite predvideni coni.",
              "2": "Namerno vključite ali izključite to cono v vsakem načinu vklopa.",
              "3": "Za preverjanje celotne poti uporabite dejavnost v živo in nadzorovan preizkus vklopa."
            },
            "summary": "Najprej poteka prepoznavanje; trenutni pravilnik alarma odloča o posledici.",
            "intro": "Veljavno RF aktivacijo lahko nastavitev cone in načina namerno blokira."
          },
          "architecture": {
            "title": "Kako podatki dosežejo RUBISE",
            "intro": "RUBISE ločuje radijski prenos od prepoznavanja in odobritve alarma.",
            "points": {
              "1": "Sprejemnik zajame okvir, zaupanja vredna integracija pa posreduje normalizirano opažanje.",
              "2": "RF Bridge združi ponavljajoče se okvirje v izbruhe in jih ujema z lastnim seznanjenim senzorjem.",
              "3": "Prepoznan dogodek vstopi v Upravitelja senzorjev, kjer se uporabi pravilnik cone in načina.",
              "4": "Neobdelani RF okvirji ne smejo neposredno klicati prehodov alarma ali obiti postopka upravljanih senzorjev."
            },
            "summary": "Sprejemnik v ESPHome ali integracijo, nato prepoznavanje, Upravitelj senzorjev in logika alarma."
          },
          "testing": {
            "title": "Kontrolni seznam za varno preizkušanje",
            "points": {
              "1": "Alarm naj ostane izklopljen in potrdite, da sprejemnik vidi fizično napravo.",
              "2": "Seznanite eno napravo in preverite njeno ime, vrsto in lastništvo podpisa.",
              "3": "Z dejavnostjo v živo preizkusite vsako predvideno stanje ali aktivacijo gibanja.",
              "4": "Potrdite, da spremljajoči/statusni promet ni označen kot sposoben sprožitve.",
              "5": "Dodelite pravilno cono in preverite vključitev v predvidenem načinu vklopa.",
              "6": "Izvedite nadzorovan preizkus vklopa s pripravljeno pooblaščeno metodo izklopa."
            },
            "intro": "Uspešen radijski zajem sam po sebi ni celovit preizkus alarma.",
            "summary": "Preverjajte sprejem, prepoznavanje, pravilnik in vedenje alarma plast za plastjo."
          },
          "diagnostics": {
            "title": "Diagnostika in opozorila",
            "points": {
              "1": "»Odprto/zaprto še ni znano« in brez sidra sprožitve nakazujeta nepopolno učenje.",
              "2": "Blokirano zaradi načina pomeni, da je prepoznavanje uspelo, vendar je pravilnik alarma preprečil sprožitev.",
              "3": "Zatrto običajno nakazuje podvojen izbruh ali spremljajoči promet brez sprožitve.",
              "4": "Zahteva pregled, anomalija in dokazi o kodi zahtevajo namerno človeško razlago.",
              "5": "Diagnostiko prenesite za podporo, vendar datoteko obravnavajte kot občutljive metapodatke gospodinjstva."
            },
            "summary": "Berite dokaze, zatrtje in blokade pravilnika, ne da bi razkrili neobdelane signale gospodinjstva.",
            "intro": "Diagnostika pojasnjuje kakovost prepoznavanja in zakaj je opažanje postalo ali ni postalo aktivacija."
          },
          "sensorBehavior": {
            "title": "Vedenje senzorja in učenje",
            "points": {
              "1": "Primarne kode določajo dokaze aktivacije, naučene med namernim seznanjanjem.",
              "2": "Sekundarne kode lahko predstavljajo baterijo, sabotažo, nadzor, stanje ali neznan spremljajoči promet.",
              "3": "Učenje se izboljša s čistimi ponavljajočimi se opažanji v resničnem svetu.",
              "4": "Učenje ponastavite samo, kadar so dokazi zastareli ali to zahteva namerna sprememba strojne opreme."
            },
            "summary": "Ponavljajoča se opažanja ločijo dokaze sprožitve od prometa baterije, sabotaže in nadzora.",
            "intro": "Mnogi RF senzorji oddajajo več sorodnih kod; ni nujno, da vsaka lastna koda aktivira alarm."
          },
          "doorMapping": {
            "title": "Preslikava odprtih in zaprtih vrat",
            "summary": "Stanje vrat potrebuje zanesljive smerne dokaze.",
            "points": {
              "1": "Med seznanjanjem uporabite namerne cikle odpiranja in zapiranja in se izogibajte premikanju drugih RF naprav.",
              "2": "»Odprto/zaprto še ni znano« pomeni, da RUBISE prepozna senzor, ne ve pa, kateri signal pomeni odprto.",
              "3": "Preslikave stanja ne vsiljujte ročno na podlagi enega samega opažanja.",
              "4": "Pred zanašanjem na zgodovino odprto/zaprto preizkusite oba prehoda v dejavnosti v živo."
            },
            "intro": "Seznanjen kontakt je lahko prepoznan, preden RUBISE zanesljivo ve, katero opažanje pomeni odprto ali zaprto."
          },
          "importExport": {
            "title": "Uvoz, izvoz in obnovitev",
            "summary": "Spremembe registra preverite, preden jih uveljavite.",
            "points": {
              "1": "Pred večjim vzdrževanjem registra RF izvozite.",
              "2": "Preverite uvoz in preglejte varne, podvojene in konfliktne podpise.",
              "3": "Dodajanje varnih je konservativna privzeta možnost; zamenjava konfliktov in popolna zamenjava zahtevata namenski pregled.",
              "4": "Uvozi ne nadomestijo nadzorovanega fizičnega preizkusa po obnovitvi."
            },
            "intro": "Izvozi ohranijo nastavitev seznanjenih senzorjev za selitev in obnovitev; uvozi so lahko v konfliktu s trenutnim lastništvom."
          },
          "binarySensors": {
            "title": "Neobvezni binarni senzorji Home Assistant",
            "points": {
              "1": "Te entitete zrcalijo upravljano stanje RF in so neobvezne.",
              "2": "Izklop ne onemogoči notranjega RF prepoznavanja RUBISE.",
              "3": "Projicirane entitete ne vračajte v RUBISE kot podvojen vir alarma."
            },
            "intro": "RUBISE lahko ustvari entitete binary_sensor HA za vgrajene RF senzorje.",
            "summary": "Prepoznana stanja izpostavite za nadzorne plošče in avtomatizacije, ne da bi ustvarili drugo pot alarma."
          },
          "triggerAuthority": {
            "title": "Lastništvo proti pooblastilu za sprožitev",
            "points": {
              "1": "Seznanjanje dokazuje, da kode pripadajo enemu zapisu RF senzorja.",
              "2": "Kode, ki lahko sprožijo, so ožja podmnožica, podprta z dokazi aktivacije.",
              "3": "Spremljajoče kode brez sprožitve lahko posodobijo diagnostiko, ne da bi oddale aktivacijo.",
              "4": "Stanje omogočenosti senzorja, vključitev cone, način vklopa, izključitve in stanje alarma še vedno veljajo."
            },
            "summary": "Prepoznana koda ni samodejno dovoljena za sprožitev.",
            "intro": "Povezava ne podeli pooblastila za sprožitev. RUBISE zahteva izrecne naučene dokaze sprožitve in običajni pravilnik alarma."
          },
          "compatibility": {
            "title": "Zunanji dogodki za združljivost",
            "summary": "Objavite preverjeno dejavnost vgrajenega RF za avtomatizacije in druge integracije.",
            "points": {
              "1": "Oddajanje omogočite le, kadar zaupanja vredna avtomatizacija ali integracija potrebuje javno pogodbo dogodkov.",
              "2": "Imena dogodkov ostanejo stabilna: rf_bridge_burst, rf_bridge_frame, sensor, battery in rezultati seznanjanja.",
              "3": "Vsak oddan dogodek nosi oznake vgrajenega izvora in normalizirana polja.",
              "4": "RF vrednosti in identifikatorje senzorjev obravnavajte kot zasebno telemetrijo gospodinjstva."
            },
            "intro": "Zunanji dogodki za združljivost so neobvezni dogodki samo za izhod. RUBISE zunaj sproženih dogodkov rf_bridge_* nikoli ne obravnava kot RF vhod."
          },
          "advanced": {
            "title": "Napredni način in referenca storitev",
            "points": {
              "1": "Storitve uporabljajte za nadzorovan sprejem, seznanjanje, izvoz/uvoz, napoved ob zagonu in ponastavitev učenja.",
              "2": "Klici storitev še vedno preverjajo vsebino in gredo skozi upravitelja RF Bridge.",
              "3": "Podpisov ne urejajte ročno, razen če ste fizično vedenje zajeli in preverili."
            },
            "summary": "Orodja nizke ravni uporabite le, kadar običajni vodeni potek dela ne zadošča.",
            "intro": "Napredni način razkrije dokaze in kontrolnike vzdrževanja; ne sprosti varnostnih pravil alarma."
          }
        },
        "backToOverview": "Nazaj na pregled",
        "context": {
          "what": {
            "title": "Ste novi pri RF Bridge?",
            "description": "Pred seznanjanjem preglejte arhitekturo, začetno nastavitev in varnostne meje."
          },
          "openGuide": "Odpri povezani vodnik",
          "diagnostics": {
            "title": "Spremenite opozorila v varna dejanja",
            "description": "Uporabite dokaze in pregled anomalij, ne da bi negotove RF kode povišali v sprožilce."
          },
          "pairing": {
            "title": "Seznanjajte z namernim preizkusnim zaporedjem",
            "description": "Oglejte si korake seznanjanja za posamezen senzor, pričakovane zajeme in obravnavo dvojnikov."
          },
          "sensorManagement": {
            "title": "Razumite lastništvo in pooblastilo za sprožitev",
            "description": "Spoznajte, kako se razlikujejo seznanjeni zapisi, upravljani senzorji, cone, načini in neobvezne entitete HA."
          },
          "importExport": {
            "title": "Varnostna kopija brez uvoza nevarnih konfliktov",
            "description": "Preglejte preverjanje, strategije združevanja in kaj vsebuje izvoz RF."
          },
          "settings": {
            "title": "Nastavite vgrajeno izvajanje",
            "description": "Omogočite obdelavo RF, dogodke za združljivost, entitete Home Assistant in hrambo seznanjanja v tem namenskem pogledu nastavitev."
          }
        },
        "safetyTitle": "Varnostna meja",
        "snapshot": {
          "paired": "Seznanjeni RF senzorji",
          "binarySensors": "Binarni senzorji HA",
          "runtime": "Vgrajeno izvajanje",
          "compatEvents": "Oddajanje starejših dogodkov",
          "bursts": "Shranjeni diagnostični izbruhi",
          "externalEvents": "Združljivost samostojnih dogodkov"
        },
        "loading": "Nalaganje vodnika RF Bridge ...",
        "jumpLabel": "Skoči na razdelek pomoči RF Bridge",
        "title": "Vodnik za nastavitev in varnost RF Bridge",
        "snapshotTitle": "Posnetek trenutne namestitve",
        "snapshotUnavailable": "Posnetek RF Bridge v živo ni na voljo",
        "loadFailed": "Pogleda Pomoč ni bilo mogoče naložiti.",
        "snapshotUnavailableHelp": "Vodnik ostaja na voljo. Metapodatkov izvajanja ni bilo mogoče naložiti in vedenje RF ni bilo spremenjeno.",
        "snapshotDescription": "Števila in stikala, varna za zasebnost, iz trenutnega registra RF Bridge. Neobdelane RF kode tukaj nikoli niso prikazane.",
        "failureIsolation": "Seznanjanje, prepoznavanje in delovanje alarma RF Bridge ostanejo nespremenjeni. Poskusite znova z vodnikom ali nadaljujte z uporabo drugih zavihkov.",
        "description": "Spoznajte, kako naprave 433 MHz dosežejo RUBISE, kako varno seznanjati senzorje, razlagati diagnostiko in preizkušati, ne da bi oslabili zaščito alarma.",
        "safetySummary": "Neobdelani RF okvirji ne smejo obiti upravitelja seznanjanja in prepoznavanja RF Bridge. Seznanjanje določi lastništvo; običajna preverjanja Upravitelja senzorjev, cone, načina in alarma še vedno odločajo, ali lahko dogodek sproži alarm.",
        "eventsOutputOnly": "Ti dogodki so samo odhodni. RUBISE se ne odziva na dogodke rf_bridge_*, ki jih sprožijo drugi sistemi.",
        "eventField": "Polje",
        "eventFieldType": "Vrsta",
        "eventFieldRequired": "Obvezno"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Ena od teh RF kod že pripada drugemu senzorju, zato ni bila shranjena. Odprite ta senzor ali znova seznanite."
      }
    },
    "esphome": {
      "title": "Upravitelj ESPHome",
      "yamlBuilder": "Graditelj YAML",
      "devices": "Upravljane naprave",
      "managedDevices": "Upravljane naprave ESPHome",
      "discoveryResults": "Rezultati odkrivanja",
      "relay": "Rele",
      "stateChecker": "Preverjalnik stanja",
      "alarmPanel": "Alarmna plošča",
      "manager": {
        "intro": "Dodajte naprave ESPHome, ki so že povezane s Home Assistant, jim dodelite vlogo RUBISE Home Alarm in preglejte storitve po vlogah, ustvarjene zanje.",
        "discoveryHint": "Odkrivanje je po izbiri. Zaznane naprave niso upravljane, dokler jih ne dodate.",
        "discovering": "Odkrivanje ...",
        "discover": "Odkrij ESPHome",
        "reloadBridge": "Znova naloži most",
        "addManually": "Dodaj ročno",
        "noManagedDevices": "Še ni upravljanih naprav ESPHome. Uporabite odkrivanje ali ročno dodajte napravo.",
        "discoveryIntro": "Naprave ESPHome so zaznane iz registrov naprav/entitet Home Assistant. Sklepanje o vlogi je konservativno; pred shranjevanjem vlogo preglejte ali preglasite.",
        "noDiscoveryResults": "Najdena ni nobena naprava ESPHome. Napravo lahko še vedno dodate ročno z njenim vozliščem ESPHome/predpono storitev.",
        "availableEntities": "Razpoložljive entitete",
        "alreadyManaged": "Že upravljano",
        "addDevice": "Dodaj upravljano napravo ESPHome",
        "editDevice": "Uredi upravljano napravo ESPHome",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostika",
            "refresh": "Osveži stanje",
            "openBuilder": "Odpri graditelja strojne programske opreme",
            "openStage2": "Odpri strojno programsko opremo 2. stopnje",
            "reviewUnprotected": "Preglej nezaščiten način"
          },
          "permission": {
            "enabled": "Omogočeno",
            "disabled": "Onemogočeno",
            "unknown": "Ni preverjeno"
          },
          "registration": {
            "ready": "Registrirano",
            "unknown": "Ni preverjeno",
            "pending": "Registracija čaka"
          },
          "labels": {
            "readinessReason": "Pripravljenost",
            "actionRegistration": "Zahtevana dejanja",
            "haPermission": "Dovoljenje za dejanja HA",
            "lastManifest": "Zadnji manifest strojne programske opreme"
          },
          "stage": "stopnja {{stage}}",
          "grow": {
            "ready": "Inicializirano",
            "unknown": "Ni preverjeno",
            "failed": "Inicializacija ni uspela"
          },
          "methods": {
            "unknown": "Ni sporočeno",
            "enhanced_github": "Izboljšano GitHub",
            "native_two_flash": "Izvorna z dvema flashanjema",
            "unprotected_native": "Nezaščiteno izvorno",
            "enhanced_local_copy": "Izboljšana lokalna kopija"
          },
          "notObserved": "Ni opaženo",
          "readiness": {
            "unknown": "Pripravljenost neznana"
          },
          "refreshing": "Osveževanje stanja prstnih odtisov …",
          "statusRefreshed": "Pripravljenost prstnih odtisov osvežena.",
          "title": "Varnost in pripravljenost prstnih odtisov",
          "openingBuilder": "Odpiranje povezane definicije strojne programske opreme …",
          "statusRefreshFailed": "Pripravljenosti prstnih odtisov ni bilo mogoče osvežiti.",
          "builderUnavailable": "S tem bralnikom ni povezana nobena natančna definicija Graditelja YAML.",
          "help": "Upravitelj ESPHome je lastnik strojne programske opreme in fizične varnosti modula. Upravljanje poverilnic je lastnik povezav uporabnikov in vpisa."
        },
        "modern": {
          "notLinked": "Ni povezano",
          "relayTransport": {
            "healthy": "Zdravo",
            "disconnected": "Prekinjeno",
            "unknown": "Sonda ni opažena",
            "transport_unconfirmed": "Transport nepotrjen",
            "application_error": "Pot Home Alarm ni na voljo"
          },
          "groups": {
            "credential_reader": "Bralniki poverilnic",
            "relay": "Releji",
            "alarm_panel": "Alarmne plošče",
            "other": "Druge naprave",
            "state_checker": "Preverjalniki stanja"
          },
          "availability": {
            "online": "Na spletu",
            "unavailable": "Ni na voljo",
            "waiting": "Čakanje"
          },
          "actions": {
            "details": "Podrobnosti",
            "copy": "Kopiraj",
            "testReader": "Preizkusi bralnik",
            "more": "Več dejanj",
            "toggle": "Omogoči ali onemogoči {{name}}"
          },
          "sections": {
            "removed": "Odstranjene naprave",
            "suppressed": "Zatrta odkritja"
          },
          "discovery": {
            "reachable": "Dosegljivo",
            "unknownRole": "Vloga neznana",
            "prefixConflict": "Konflikt predpone",
            "noLiveEntities": "Ni entitet v živo",
            "addressConflict": "Konflikt naslova HA",
            "resolveFirst": "Najprej razreši v HA",
            "cleanupCandidate": "Kandidat za čiščenje HA",
            "identityChanged": "Identiteta vozlišča spremenjena",
            "conflictHelp": "RUBISE ga ne bo samodejno ponovno povezal. Najprej razrešite konfliktni vnos ESPHome v Home Assistant."
          },
          "drawer": {
            "overview": "Pregled",
            "diagnostics": "Diagnostika",
            "entities": "Entitete",
            "services": "Storitve",
            "navigation": "Podrobnosti naprave"
          },
          "labels": {
            "role": "Vloga",
            "state": "Stanje",
            "origin": "Izvor",
            "availability": "Razpoložljivost",
            "entities": "Entitete",
            "services": "Storitve",
            "node": "Vozlišče ESPHome",
            "lastEvent": "Zadnji dogodek",
            "lastProbe": "Zadnja sonda",
            "haDevice": "Naprava Home Assistant",
            "capabilities": "Zmožnosti",
            "profile": "Profil vloge",
            "probeResult": "Rezultat sonde",
            "readerChannel": "Kanal bralnika",
            "relayTransport": "Transport releja",
            "credentialClass": "Razred poverilnice",
            "inputs": "Vhodi poverilnic",
            "lastActivity": "Zadnja varna dejavnost",
            "lastProbeSuccess": "Zadnja uspešna sonda",
            "bootAnnouncement": "Napoved ob zagonu",
            "transport": "Transport izvornega API",
            "synchronization": "Sinhronizacija stanja",
            "pendingReboot": "Razlog čakajočega ponovnega zagona",
            "recoveryLevel": "Raven umika obnovitve"
          },
          "manual": "Ročno",
          "deviceCountOne": "1 naprava",
          "deviceCount": "Naprav: {{count}}",
          "deviceCount_one": "Naprava: {{count}}",
          "deviceCount_two": "Napravi: {{count}}",
          "deviceCount_few": "Naprave: {{count}}",
          "unknownNode": "Neznano vozlišče",
          "outgoingServices": "Home Assistant v ESPHome",
          "navigation": "Pogledi Upravitelja ESPHome",
          "incomingServices": "ESPHome v Home Alarm",
          "health": {
            "online": "Povezano z Home Assistant.",
            "fingerprintReady": "Bralnik prstnih odtisov je pripravljen.",
            "disabled": "Naprava je v RUBISE onemogočena.",
            "waiting": "Čakanje na stanje povezane entitete.",
            "fingerprintAction": "Varnost prstnih odtisov zahteva pozornost.",
            "firmwareAction": "Strojna programska oprema prstnih odtisov zahteva pozornost.",
            "unavailable": "Nobena povezana entiteta trenutno ni na voljo."
          },
          "subtitle": "Upravljanih naprav: {{count}}",
          "subtitle_one": "Upravljana naprava: {{count}}",
          "subtitle_two": "Upravljani napravi: {{count}}",
          "subtitle_few": "Upravljane naprave: {{count}}",
          "copied": "Kopirano v odložišče.",
          "sectionHelp": {
            "removed": "Izključeno iz odkrivanja.",
            "discovered": "Kandidati, najdeni v Home Assistant.",
            "suppressed": "Samodejno ponovno odkrivanje je blokirano."
          },
          "entitySummary": "Povezanih entitet Home Assistant: {{count}}",
          "entitySummary_one": "Povezana entiteta Home Assistant: {{count}}",
          "entitySummary_two": "Povezani entiteti Home Assistant: {{count}}",
          "entitySummary_few": "Povezane entitete Home Assistant: {{count}}",
          "notObserved": "Ni opaženo od ponovnega zagona",
          "noEntities": "Nobena entiteta Home Assistant ni povezana.",
          "serviceCount": "Dohodnih: {{incoming}} · odhodnih: {{outgoing}}",
          "copyFailed": "Kopiranje v odložišče ni uspelo.",
          "noOutgoingServices": "Za to vlogo ni odhodnih storitev.",
          "noIncomingServices": "Za to vlogo ni dohodnih storitev.",
          "noFingerprint": "Ta bralnik ne oglašuje zmožnosti prstnih odtisov.",
          "noReaderDiagnostics": "Za to vlogo naprave ni diagnostike, specifične za bralnik.",
          "bootAnnouncement": {
            "pending": "Čaka",
            "received": "Prejeto"
          },
          "synchronization": {
            "pending": "Čaka",
            "ready": "Pripravljeno",
            "unavailable": "Ni na voljo",
            "unknown": "Ni opaženo"
          },
          "transportHealthySyncUnavailable": "Transport zdrav, sinhronizacija stanja ni na voljo.",
          "form": {
            "role": "Vloga",
            "chooseRole": "Izberite vlogo",
            "deviceLabel": "Oznaka naprave",
            "haDeviceId": "ID naprave HA",
            "noBuilderLink": "Brez povezave z graditeljem",
            "bridgeBehavior": "Vedenje mostu",
            "credentialReader": "Bralnik poverilnic",
            "entityIds": "ID-ji povezanih entitet",
            "suggestedRole": "Predlagana vloga: {{role}}.",
            "node": "Vozlišče ESPHome / predpona storitev",
            "builderModule": "Povezan modul graditelja YAML",
            "deviceLabelHelp": "Prijazno ime, prikazano samo v Home Alarm.",
            "roleRequired": "Pred shranjevanjem izberite vlogo upravljane naprave.",
            "nodeHelp": "Uporablja se za gradnjo imen storitev, kot je node_alarm_state_update.",
            "roleHelp": "Nadzira ustvarjeni profil dohodnih in odhodnih storitev.",
            "haDeviceIdHelp": "Neobvezen ID naprave v registru. Odkrivanje ga samodejno izpolni, kadar je na voljo.",
            "entityIdsHelp": "Neobvezne entitete, ločene z vejicami, ki se uporabljajo za kontekst in prihodnje sklepanje o zmožnostih.",
            "builderModuleHelp": "Samo neobvezno razmerje. YAML graditelja in upravljanje naprave v živo ostaneta neodvisna.",
            "bridgeBehaviorHelp": "Dohodne storitve vklopa in izklopa ESPHome uporabljajo običajno pot alarma Home Assistant s posredovano kodo ali PIN. Nikoli ne obidejo preverjanj PIN ali zaklepa."
          },
          "purge": {
            "title": "Izbriši trajno {{name}}",
            "resetSecurity": "Ponastavi varnost modula",
            "keepSecurityHelp": "Brez te ponastavitve modul ostane zaklenjen. RUBISE ohrani njegovo geslo, zato je modul mogoče znova dodati.",
            "deleteSlot": "Izbriši eno mesto predloge",
            "deleteAll": "Izbriši vse predloge prstnih odtisov",
            "warning": "Trajno izbrišite to nastavitev ESPHome. Poverilnice prstnih odtisov za to inkarnacijo se takoj prekličejo. Čiščenje strojne opreme se izvede zdaj, kadar je mogoče, in ostane v čakanju za natančno upokojeno napravo, ko je ta brez povezave."
          },
          "confirm": {
            "restore": "Naj obnovim {{name}}?",
            "rediscovery": "Naj dovolim ponovno odkrivanje {{name}}?",
            "remove": "Naj odstranim {{name}} iz Upravitelja ESPHome? Njegove storitve RUBISE in izpeljano pooblastilo poverilnic bodo preklicani, zgodovina pa se ohrani, napravo pa je mogoče obnoviti onemogočeno."
          },
          "feedback": {
            "reloaded": "Most ESPHome znova naložen.",
            "purged": "Upravljana naprava ESPHome trajno izbrisana.",
            "enabled": "Naprava omogočena in most znova naložen.",
            "disabled": "Naprava onemogočena in most znova naložen.",
            "rediscoveryAllowed": "Samodejno ponovno odkrivanje je spet dovoljeno.",
            "saved": "Upravljana naprava ESPHome shranjena in most znova naložen.",
            "discoveryFound": "Odkrivanje je našlo kandidatov za naprave ESPHome: {{count}}.",
            "discoveryFound_one": "Odkrivanje je našlo kandidata za napravo ESPHome: {{count}}.",
            "discoveryFound_two": "Odkrivanje je našlo kandidata za napravi ESPHome: {{count}}.",
            "discoveryFound_few": "Odkrivanje je našlo kandidate za naprave ESPHome: {{count}}.",
            "excluded": "Upravljana naprava ESPHome izključena in most znova naložen.",
            "restored": "Upravljana naprava ESPHome obnovljena v onemogočenem stanju.",
            "operationFailed": "Operacija Upravitelja ESPHome se ni dokončala. Pred ponovnim poskusom osvežite stanje naprave.",
            "partialFailure": "Nastavitev je shranjena, vendar nadaljnja operacija še čaka ali ni uspela. Preglejte stanje naprave in poskusite znova."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Dovoljenje za dejanja HA",
            "expectedFirmware": "Pričakovana strojna programska oprema",
            "observedFirmware": "Opažena strojna programska oprema",
            "connection": "Razrešena povezava",
            "connectionEvidence": "Dokazi o povezavi",
            "lastIngressResult": "Zadnji rezultat sprejema",
            "actionRegistered": "Dejanje RF registrirano",
            "lastIngress": "Zadnji sprejeti RF sprejem",
            "ingressCounts": "Sprejem prejet / sprejet / zavrnjen"
          },
          "actions": {
            "regenerateV3": "Ustvari novo strojno programsko opremo",
            "openBuilder": "Odpri graditelja strojne programske opreme releja"
          },
          "health": {
            "applicationError": "Krog izvornega API deluje, vendar vgrajena pot RF ni na voljo.",
            "firmwareUpdateRequired": "Strojna programska oprema te naprave je prestara za to različico RUBISE, zato nič, kar pošlje, ne prispe."
          }
        }
      },
      "help": {
        "title": "Pomoč",
        "required": "Obvezno",
        "optional": "Neobvezno",
        "sensitive": "Občutljivo",
        "roles": {
          "alarm_panel": {
            "title": "Alarmna plošča",
            "description": "Naprava s tipkovnico/zaslonom, ki prejema posodobitve stanja in pravilnikov v živo ter prek običajnega varnostnega postopka RUBISE zahteva namere vklopa, izklopa, poverilnic, seznanjanja in nujnih primerov."
          },
          "title": "Upravljane vloge",
          "state_checker": {
            "title": "Preverjalnik stanja",
            "description": "Zaslon ali naprava z indikatorji LED, ki prejema posodobitve stanja alarma, sprožitve, senzorjev, seznanjanja in SOS. Home Assistant ostaja merodajen."
          },
          "relay": {
            "title": "Most RF sprejemnika",
            "description": "Sprejema neobdelano ali normalizirano RF dejavnost senzorjev in jo posreduje v RUBISE. Ta vloga ni splošen krmilnik fizične sirene, strobo luči ali izhodnega releja."
          }
        },
        "copyExample": "Kopiraj primer",
        "builder": {
          "title": "Graditelj YAML",
          "description": "Graditelj YAML ustvari podprto začetno nastavitev in pogodbo storitev za izbrano ploščo, zaslon in vlogo RUBISE.",
          "limit": "Ni nadzorna plošča ESPHome, prevajalnik ali flasher. Ustvarjeni YAML preverite v svoji namestitvi ESPHome, skrivnosti hranite v skrivnostih ESPHome, ga prevedite in preizkusite resnično strojno opremo, preden se nanj zanesete.",
          "supportedRoles": "Podprte vloge",
          "supportedBoards": "Podprte prednastavitve plošč",
          "generatorVersion": "Različica pogodbe generatorja",
          "guideline": "Ustvarjeni YAML obravnavajte kot delujoč primer, ne kot edino podprto zasnovo. Vrednost Upravitelja ESPHome so njegovi protokoli: storitve po vlogah prek izvornega API, odkrivanje po podpisu storitev, sinhronizacija stanja in pravilnikov, preverjanje povezave ter varnost ukazov RUBISE. Prilagojen ali ročno napisan YAML, ki izvaja iste storitve, je podprt na enak način."
        },
        "copySuccess": "Primer kopiran.",
        "direction": {
          "deviceToRubise": "Naprava v RUBISE",
          "rubiseToDevice": "RUBISE v napravo"
        },
        "manager": {
          "title": "Upravljane naprave",
          "description": "Upravljane naprave povežejo vozlišče ESPHome, ki je že registrirano v Home Assistant, z vlogo RUBISE. Vloga določa, katere storitve na ravni vozlišča RUBISE registrira in kliče.",
          "discovery": "Odkrivanje samo predlaga kandidate. Pred dodajanjem naprave preglejte predpono vozlišča in vlogo; sklepanje o vlogi je namerno konservativno. Po spremembi storitev YAML po meri znova naložite most."
        },
        "troubleshooting": {
          "title": "Odpravljanje težav",
          "item2": "Ni posodobitev stanja: pošljite status_ping, potrdite, da je naprava omogočena in na spletu, nato preglejte dnevnike ESPHome in Home Assistant.",
          "item3": "Ukaz zavrnjen: preberite command_result; preverite stanje alarma, razpoložljivost načina, pravilnik PIN, dovoljenja in zaklep.",
          "item1": "Manjkajoče storitve: preverite predpono vozlišča, vlogo, ustvarjene storitve API, ponovno nalaganje mostu in dovoljenje za dejanja Home Assistant.",
          "item4": "RF dejavnost prezrta: potrdite vlogo RF sprejemnika in pošljite veljavne neobdelane okvirje ali popoln normaliziran dogodek senzorja.",
          "item7": "Primer Pomoči je zastarel: uporabite natančen seznam storitev izvajanja, prikazan tukaj, in sporočite različico sheme z varno diagnostiko.",
          "item6": "Ustvarjeni YAML se ne preverja več: primerjajte spremembe izdaje ESPHome in znova ustvarite, nato znova zaženite preverjanje in prevajanje ESPHome.",
          "item5": "Zaslon ali tipkovnica se obnaša napačno: primerjajte ustvarjeno ploščo, zaslon, rotacijo, dimenzije, pine in nastavitve matrike dotika/tipk z dejansko strojno opremo."
        },
        "openBuilder": "Odpri Graditelja YAML",
        "availableRoles": "Na voljo za vloge",
        "limitations": {
          "title": "Trenutne omejitve",
          "item1": "Upravitelj ESPHome ne prevaja, flasha, posodablja ali obnavlja strojne programske opreme ESPHome.",
          "item3": "Vloga RF sprejemnika ne zagotavlja splošne pogodbe fizičnega izhodnega releja alarma.",
          "item2": "Odkrivanje vlog in sklepanje o strojni opremi sta predlog, ne dokaz ožičenja ali zmožnosti.",
          "item4": "YAML po meri in komponente tretjih oseb ostanejo odgovornost skrbnika in se lahko spremenijo med izdajami ESPHome.",
          "item5": "Sprejem storitve potrjuje, da je RUBISE obdelal zahtevo; ne dokazuje, da je fizični zaslon, brenčalo, bralnik ali rele deloval pravilno.",
          "item6": "fingerprint_delete_all lahko ustvarjeni YAML Alarmne plošče razglasi kot lokalno kljuko za združljivost, vendar je RUBISE trenutno ne kliče prek upravljane pogodbe izvajanja."
        },
        "testing": {
          "title": "Potek varnega preizkušanja",
          "step1": "Ohranite delujočo pot za obnovitev in varnostno kopirajte nameščeni YAML.",
          "step4": "Pred preizkušanjem kontrolnikov uporabite status_ping in preglejte vrnjeno stanje.",
          "step2": "Pred flashanjem preverite in prevedite; opozorila niso dokaz za strojno opremo.",
          "step3": "Potrdite Wi-Fi, izvorni API, šifriranje, OTA in sinhronizacijo časa.",
          "step5": "Preizkusite eno pooblaščeno dejanje naenkrat, medtem ko je alarm izklopljen in noben dogodek ni aktiven.",
          "step6": "Na dejanski napravi preverite command_result, Zgodovino, vedenje zaklepa PIN, vedenje ponovne povezave in fizične vhode."
        },
        "filterRole": "Filtriraj storitve po vlogi",
        "setup": {
          "title": "Celoten vodnik za nastavitev",
          "step1": "Namestite ESPHome in dodajte integracijo ESPHome v Home Assistant.",
          "step4": "Pred flashanjem naprave YAML preverite in prevedite v svoji namestitvi ESPHome.",
          "step2": "Ustvarite modul Graditelja YAML, izberite vlogo in podprto strojno opremo ter ustvarite YAML.",
          "step3": "Preglejte substitucije, pine, ožičenje zaslona, šifriranje API, overitev OTA in skrivnosti Wi-Fi.",
          "step7": "Znova naložite most ESPHome in potrdite, da pričakovane storitve na ravni vozlišča obstajajo v Orodjih za razvijalce Home Assistant.",
          "step5": "Dodajte napravo v Home Assistant in omogočite „Allow the device to perform Home Assistant actions“, ko kliče storitve RUBISE.",
          "step6": "Odprite Upravljane naprave, odkrijte ali dodajte vozlišče, preverite predpono storitev in dodelite ustrezno vlogo.",
          "step8": "Najprej preizkusite sinhronizacijo stanja, nato preizkusite ukaze z izklopljenim alarmom in običajno pooblaščeno poverilnico."
        },
        "serviceReference": {
          "title": "Celotna referenca storitev",
          "description": "Storitve so omejene na vozlišče ESPHome. <NODE> zamenjajte z nastavljeno predpono storitev. Storitve naprava-v-RUBISE registrira RUBISE; storitve RUBISE-v-napravo mora deklarirati YAML naprave."
        },
        "filterDirection": "Filtriraj storitve po smeri",
        "pinPolicies": "Pravilniki PIN zunanjih platform",
        "copyError": "Primera ni bilo mogoče kopirati.",
        "custom": {
          "title": "Spreminjanje ustvarjenega ali lastnega YAML",
          "warning": "Znova ustvarite v ločeno datoteko in pred zamenjavo nameščenega YAML primerjajte spremembe. Po vsaki spremembi različice ESPHome, plošče, ogrodja, pina, komponente ali sheme storitev znova preverite in prevedite.",
          "description": "Spodbujamo vas, da ustvarjeni YAML prilagodite ali napišete svojega za druge plošče, zaslone, tipkovnice, postavitve ali dodatne senzorje. Predpona vozlišča, ključi storitev, imena polj in tipi polj naj ostanejo usklajeni s to referenco izvajanja: nanjo se zanaša RUBISE. Pri prepisovanju ohranite ali znova izvedite ustvarjeno logiko obnovitve in zaščite prstnih odtisov."
        },
        "noFields": "Ta storitev nima polj vsebine.",
        "sync": {
          "title": "Sinhronizacija stanja, pravilnikov in rezultatov",
          "authority": "Zahteve za vklop in izklop vstopijo v običajno pot ukazov RUBISE. Dovoljenja PIN, zaklep, razpoložljivost načinov, pravila sproženega stanja in splošna zaščita stanja vklopa se uveljavijo, preden naprava prejme rezultat ukaza.",
          "description": "Ping stanja naprave zahteva, da RUBISE vrne trenutno stanje alarma in za Alarmne plošče trenutni pravilnik ukazov/PIN. Posodobitve Preverjalnika stanja in Alarmne plošče nosijo posnetke zaledja, namesto da bi ustvarile drugi stroj stanj alarma."
        },
        "contract": {
          "device_policy_sync": "Pošlje trenutne zahteve PIN in pravilnik zunanjih platform Alarmni plošči.",
          "state_sync": "Zahteva posnetek stanja zaledja v živo; Alarmne plošče prejmejo tudi sinhronizacijo pravilnika ukazov.",
          "intent_pipeline": "Namero tipkovnice, poverilnice, seznanjanja, SOS ali prisile usmeri v ustrezen potek RUBISE.",
          "sensor_pipeline": "Veljavne neobdelane RF okvirje ali normalizirano dejavnost senzorjev usmeri skozi ustrezen postopek senzorjev RUBISE.",
          "device_feedback": "Vrne rezultat ukaza zaledja, da naprava lahko pokaže sprejeto, zavrnjeno, zaklenjeno ali napako.",
          "event_or_state_update": "Napravi pošlje dogodek ali posnetek stanja, merodajen v zaledju. Neuspešna dostava ne spremeni stanja alarma.",
          "pairing_event": "Objavi signal seznanjanja za nastavljeni potek seznanjanja RUBISE; ne ustvari neposredno alarmnega senzorja.",
          "command_result": "Zažene običajni postopek ukazov alarma RUBISE in, kadar je podprto, vrne strukturiran rezultat ukaza izvorni upravljani napravi."
        },
        "unavailable": "Pomoč ESPHome je začasno nedosegljiva. Upravljane naprave in Graditelj YAML ostaneta na voljo.",
        "nativeApiNotice": "Moduli ESPHome RUBISE uporabljajo izvorni API ESPHome Home Assistant. MQTT za te upravljane pogodbe storitev ni potreben.",
        "description": "Nastavite naprave ESPHome za RUBISE, razumite vsako upravljano vlogo in uporabite celotno referenco storitev izvornega API.",
        "acceptedValues": "Sprejete vrednosti"
      },
      "gpioPlanner": {
        "resolve": "Razreši konflikte / Znova uporabi priporočila",
        "planning": "Načrtovanje …",
        "applied": "Načrt GPIO brez konfliktov je bil uporabljen.",
        "insufficient": "Izbrani moduli potrebujejo več GPIO; preglejte sporočene dodelitve.",
        "capacity": "Za {roles} ne ostane noben varen GPIO. Onemogočite modul, zmanjšajte velikost tipkovnice ali spodaj nastavite večjo ploščo.",
        "risky": "Tvegani pini: {details}.",
        "unverified": "Nepreverjeni pini plošče: {details}.",
        "extendedTitle": "Uporabljam ploščo z dodatnimi GPIO",
        "extendedHelp": "Dovoli ročni vnos GPIO0–GPIO99 zunaj izbranega profila klasičnega ESP32. Ne dovoli podvojenega ožičenja zunaj vodila ali znano električno neveljavnih dodelitev.",
        "auto": "Samodejno izbrano",
        "custom": "Dodelitev po meri",
        "shared": "{source}; skupna linija vodila {bus}.",
        "displayEnable": "Omogoči zaslon",
        "displayHelp": "To onemogočite za plošče samo z gumbi, samo s poverilnicami ali brez zaslona.",
        "ledEnable": "Omogoči stanje LED",
        "ledHelp": "To onemogočite, kadar plošča nima ločenega ali RGB indikatorja stanja.",
        "addButton": "Dodaj fizični gumb",
        "buttonLimit": "Do osem gumbov. Vsak dokončan pritisk z zadrževanjem ob spustu izvede natanko eno dejanje glede na trajanje.",
        "press": "Pritisk (do 3 sekunde)",
        "hold3": "Zadrži 3–5 sekund",
        "hold5": "Zadrži 5–10 sekund",
        "hold10": "Zadrži 10 sekund ali dlje",
        "moveUp": "Premakni gumb navzgor",
        "moveDown": "Premakni gumb navzdol",
        "removeButton": "Odstrani gumb"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Takt / SCK",
          "reset": "Ponastavitev / RST",
          "clockHelp": "Zahtevan takt SPI RC522.",
          "mosiHelp": "Izhod krmilnika proti bralniku.",
          "misoHelp": "Izhod bralnika proti krmilniku.",
          "resetHelp": "Neobvezno. IRQ običajno ostane nepovezan.",
          "csHelp": "Pin RC522, označen s SDA, je izbira čipa SPI, ne SDA vodila I²C.",
          "cs": "Izbira čipa / SDA"
        },
        "spi": {
          "title": "Vodilo SPI RC522",
          "useBoardDefaults": "Uporabi priporočene pine SPI za to ploščo",
          "custom": "Način SPI po meri: Takt, MOSI in MISO morajo biti vsi izbrani.",
          "resolved": "Razrešeno iz izbrane plošče: Takt {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Ta plošča po meri nima znanih privzetih vrednosti SPI. Izklopite privzete vrednosti plošče in izberite vse tri pine SPI."
        },
        "enable": "Omogoči bralnik RFID/NFC RC522",
        "powerWarning": "RC522 napajajte samo s 3,3 V. Priklop na 5 V lahko poškoduje bralnik.",
        "description": "RC522 zahteva popolno vodilo SPI. Takt, MOSI in MISO so privzeto iz izbranega profila plošče."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopirano",
          "copyYaml": "Kopiraj YAML",
          "copyKey": "Kopiraj ključ",
          "download": "Prenesi",
          "title": "Ustvarjeni YAML",
          "downloadStageOne": "Prenesi 1. stopnjo",
          "downloadStageTwo": "Prenesi 2. stopnjo",
          "copyStageOne": "Kopiraj YAML 1. stopnje",
          "copyStageTwo": "Kopiraj YAML 2. stopnje",
          "stageOneTitle": "1. stopnja: zamenjava gesla modula",
          "savedApiKey": "Shranjen šifrirni ključ API za ta YAML",
          "stageTwoTitle": "2. stopnja: ponovna povezava z novim geslom",
          "stageTwoLocked": "Potrdite dokončanje 1. stopnje, da prikažete in omogočite 2. stopnjo.",
          "stageOneAck": "1. stopnjo sem uspešno flashal in ohranil ustvarjeno geslo na voljo.",
          "savedApiKeyHelp": "Ta ključ je shranjen s tem modulom graditelja in se ponovno uporabi, ko se ta YAML znova ustvari.",
          "stageTwoHelp": "To datoteko flashajte drugo. Uporablja isto ustvarjeno geslo in ne poskusi nove zamenjave.",
          "stageOneHelp": "To datoteko flashajte prvo. Poveže se s trenutnim ali tovarniškim geslom in zapiše novo ustvarjeno geslo."
        },
        "localTo": "v",
        "consider": "Upoštevajte:",
        "meta": {
          "noManualFiles": "Brez ročnih datotek",
          "oneFlash": "1 flashanje strojne programske opreme",
          "passwordBinding": "Povezava gesla",
          "twoFlashes": "2 flashanji strojne programske opreme",
          "stockEsphome": "Standardna komponenta ESPHome",
          "manualCopy": "Ročno kopiranje komponente",
          "offlineCompile": "Brez povezave po lokalni kopiji",
          "noModuleIdentity": "Brez preverjanja identitete modula",
          "firstCompileInternet": "Internet za prvo prevajanje",
          "enhanced": "Povezava gesla in naslova"
        },
        "default": "Priporočena privzeta možnost",
        "title": "Varnost modula prstnih odtisov",
        "methods": {
          "native": {
            "title": "Izvorna zaščita ESPHome z dvema flashanjema",
            "risk": "Obe flashanji sta obvezni. Izguba ustvarjenega gesla ali preskok 2. stopnje lahko pusti modul nedosegljiv.",
            "body": "Uporablja standardni ESPHome. 1. stopnja spremeni geslo modula; 2. stopnja se znova poveže z istim geslom in odstrani navodilo za spremembo gesla."
          },
          "unprotected": {
            "title": "Nezaščiten izvorni način združljivosti",
            "body": "Uporablja standardno delovanje prstnih odtisov po mestih z enim flashanjem in brez zunanje komponente.",
            "risk": "Uspešna komunikacija ne identificira izvirnega fizičnega modula. Lahko se sprejme združljiva zamenjava z ujemajočimi se vpisanimi mesti."
          },
          "github": {
            "title": "Izboljšana zaščita iz pripete izdaje GitHub",
            "risk": "Prvo prevajanje potrebuje dostop do GitHub. Izdaja je pripeta in se spremeni samo, ko namerno izberete novejšo različico.",
            "body": "Prilepite en YAML in flashajte enkrat. ESPHome iz nespremenljive izdaje prenese samostojno komponento prstnih odtisov RUBISE. Po povezavi RUBISE nastavi in preveri naključno geslo in naslov modula."
          },
          "local": {
            "title": "Izboljšana zaščita iz lokalne kopije komponente",
            "risk": "Lokalno kopijo morate ohranjati popolno in jo ročno posodobiti, ko izberete novejši protokol komponente.",
            "body": "Uporablja isto izboljšano komponento brez odvisnosti od spletnega prevajanja, ko ročno kopirate pet datotek komponente v mapo komponent ESPHome."
          }
        },
        "localFiles": "Cilj mora vsebovati natanko:",
        "localIntro": "Kopirajte izdajo samo s komponento ali kopirajte",
        "nativeWarning": "Pred 2. stopnjo dokončajte 1. stopnjo. Obe ustvarjeni datoteki si delita isto geslo. Hranite ga varno; RUBISE ga nikoli ne izpiše v diagnostiki."
      },
      "builder": {
        "addModule": "Dodaj modul/napravo",
        "addModuleHeading": "Dodaj modul ESPHome",
        "cancel": "Prekliči",
        "close": "Zapri",
        "configureRc522": "Nastavi RC522",
        "copied": "Kopirano!",
        "copySecrets": "Kopiraj secrets.yaml",
        "currentGenerator": "Trenutni generator",
        "definitionValid": "Definicija veljavna",
        "definitionValidWarnings": "Definicija veljavna z opozorili",
        "delete": "Izbriši",
        "deleteConfirm": "Naj izbrišem {{name}}?",
        "downloadSecrets": "Prenesi secrets.yaml",
        "duplicate": "Podvoji",
        "edit": "Uredi",
        "editModule": "Uredi modul ESPHome",
        "empty": "Še ni modulov strojne opreme. Dodajte modul Rele, Preverjalnik stanja, Alarmna plošča ali Bralnik poverilnic, da ustvarite prvi YAML ESPHome.",
        "expandedHint": "Razširjen pogled trenutnega predogleda ožičenja.",
        "generate": "Ustvari",
        "generatedSecrets": "Ustvarjen secrets.yaml",
        "generatedSecretsHelp": "Ta datoteka vsebuje navadne vrednosti za imena skrivnosti, na katera se sklicuje glavni YAML. Te vnose postavite v secrets.yaml ESPHome ali jih združite z obstoječo datoteko.",
        "intro": "Zgradite YAML strojne opreme Home Alarm iz shranjenih definicij modulov. Ustvarjanje za Rele, Preverjalnik stanja, Alarmno ploščo in Bralnik poverilnic si deli isti postopek graditelja.",
        "moduleDeleted": "Modul izbrisan.",
        "moduleLabel": "Oznaka modula",
        "moduleLabelHelp": "Shranjeno ime graditelja, prikazano na tej plošči; določa tudi privzeto prijazno ime, slug in imena skrivnosti.",
        "moduleType": "Vrsta modula",
        "moduleTypeHelp": "Izberite vlogo strojne opreme. Rele, Preverjalnik stanja, Alarmna plošča in Bralnik poverilnic uporabljajo isti postopek graditelja, vendar izpostavijo samo ustrezne kontrolnike.",
        "needsConfiguration": "Potrebna je nastavitev",
        "noYamlUntilValid": "YAML ni prikazan, dokler preverjanje ne uspe. Prevajanje ESPHome se še vedno izvaja zunaj Home Assistant.",
        "notValidated": "Ni preverjeno",
        "save": "Shrani",
        "saving": "Shranjevanje …",
        "scaffold": "Ogrodje",
        "scaffoldOnly": "Ustvarjanje YAML je za to vrsto v v1 samo ogrodje.",
        "toolbarHint": "Ta graditelj preveri nastavitev in ustvarjeno strukturo, vendar ESPHome ne prevaja znotraj Home Assistant.",
        "validate": "Preveri",
        "validationBlocked": "Preverjanje definicije je blokiralo ustvarjanje.",
        "validationPassed": "Preverjanje definicije uspešno. Preverjanje ESPHome CLI in prevajanje sta ločeni preverjanji.",
        "validationWarnings": "Preverjanje definicije uspešno z opozorili. Preverjanje ESPHome CLI in prevajanje sta ločeni preverjanji.",
        "wiringPreview": "Predogled ožičenja",
        "zoomTip": "Namig: povečava brskalnika ali povečava s prsti tukaj dobro deluje za pregled tesnih podrobnosti usmerjanja.",
        "guidelineTitle": "Ustvarjeni YAML je izhodišče",
        "guidelineNotice": "Deluje, kot je ustvarjen, vendar ga obravnavajte kot smernico in ga prilagodite lastni strojni opremi in potrebam. Prava vrednost je v protokolih Upravitelja ESPHome: najde vsako napravo ESPHome, ki ohrani predpono vozlišča ter imena storitev in polja svoje vloge, jo ohranja usklajeno z alarmom, preverja njeno povezavo in njene ukaze pošilja skozi običajna varnostna preverjanja RUBISE. Pomoč našteje vsako storitev."
      },
      "ui": {
        "actionButtons": "Gumbi za dejanja",
        "activeBuzzer": "Aktivni brenčač",
        "activeBuzzerSounder": "Aktivni brenčač / zvočni signalnik",
        "advanced": "Napredno",
        "advancedPathBoardsNotListed": "Napredna pot za plošče, ki niso navedene zgoraj. Vnesite natančen ID plošče ESPHome.",
        "alarmPanelWiringGuide": "Vodnik za ožičenje alarmne plošče",
        "alarmPanelWiringPreview": "Predogled ožičenja alarmne plošče",
        "allListedLevelsEmittedExactly": "Vse navedene ravni se oddajajo natanko tako, kot so izbrane. NONE izklopi dnevnike strojne programske opreme; DEBUG, VERBOSE in VERY_VERBOSE dodatno vklopijo serijsko beleženje UART pri 115200 baudih.",
        "allowedControlledBenchSetupBut": "Dovoljeno za nadzorovano preizkusno namestitev, a zelo odsvetovano, ker se lahko kdorkoli v bližini poveže na rezervno dostopno točko, dokler je aktivna.",
        "allowedControlledBenchSetupBut2": "Dovoljeno za nadzorovano preizkusno namestitev, a zelo odsvetovano.",
        "alwaysRequirePinLocally": "Vedno zahtevaj PIN lokalno",
        "anyInputCapableGpioChoose": "Poljuben GPIO z zmožnostjo vhoda po vaši izbiri. Ta pin ESP32 povežite s priključkom TX modula za prstne odtise.",
        "anyOutputCapableGpioChoose": "Poljuben GPIO z zmožnostjo izhoda po vaši izbiri. Ta pin ESP32 povežite s priključkom RX modula za prstne odtise.",
        "apiEncryptionKeyCopied": "Ključ za šifriranje API je kopiran.",
        "apiEncryptionKeyGeneratedSave": "Ključ za šifriranje API je ustvarjen. Shranite modul, da ga obdržite v tem YAML.",
        "apiEncryptionKeyValue": "Vrednost ključa za šifriranje API",
        "apiSecretName": "Ime skrivnosti API",
        "arduinoDefaultAlarmPanelCredential": "Arduino je privzet za gradnje alarmne plošče, bralnika poverilnic in preverjevalnika stanja, vendar ga lahko spremenite, če morate preizkusiti drugo ogrodje.",
        "armingRepeatInterval": "Interval ponavljanja med vklapljanjem",
        "assignManagedSensor": "dodeli upravljani senzor",
        "backendStillValidatesEveryCommand": "Zaledje še vedno preveri vsak ukaz; ta možnost samo določa, kdaj fizična plošča lokalno zahteva potrditev.",
        "backlightGpio": "GPIO osvetlitve ozadja",
        "base64Hint": "ESPHome pričakuje vrednost base64, ustvarjeno iz 32 naključnih bajtov.",
        "beepDuringArmingCountdown": "Pisk med odštevanjem pred vklopom",
        "beepDuringTrigger": "Pisk ob sprožitvi",
        "beepSensorEvents": "Pisk ob dogodkih senzorjev",
        "beepStateChanges": "Pisk ob spremembah stanja",
        "bindEachLed": "Vsak izhod LED dodelite upravljanemu senzorju RUBISE. To nadomešča prejšnje fiksno poimenovanje {{first}}, {{second}} in podobno.",
        "blueLed": "Modra LED",
        "boardIdHint": "ID plošče ESPHome izberite ločeno od ogrodja. Rele privzeto uporablja ESP-IDF; alarmna plošča, bralnik poverilnic in preverjevalnik stanja uporabljajo Arduino.",
        "boardPreset": "Prednastavitev plošče",
        "boardSpiDefaults": "Uporabi privzete vrednosti SPI plošče",
        "builderGeneratesEsphomeMatrixKeypad": "Generator ustvari matrix_keypad iz ESPHome in key_collector. Če pritisk na 2 da 4 ali A da *, sta ožičenji vrstic in stolpcev zamenjani.",
        "buzzerBeepDuration": "Trajanje piska brenčača",
        "buzzerSignalGpio": "GPIO signala brenčača",
        "buzzerVoltage": "Napetost brenčača",
        "chooseHomeAlarmManagedSensor": "Izberite upravljani senzor RUBISE, ki naj prižge to LED.",
        "clearGpios": "Počisti GPIO",
        "clockFormat": "Oblika ure",
        "colorTag": "Oznaka barve",
        "columnsFirst": "najprej stolpci",
        "columnsFirst2": "Najprej stolpci",
        "commandFeedbackWakeDuration": "Čas budnosti po ukazu",
        "commonAnodeShownFourthLed": "Skupna anoda je prikazana samo kot četrti pin LED. Ožičenje napajanja in skupno ožičenje se namenoma ne vodi.",
        "commonCathodeShownFourthLed": "Skupna katoda je prikazana samo kot četrti pin LED. Ožičenje ozemljitve in skupno ožičenje se namenoma ne vodi.",
        "compactDashboardLayoutEnabledLarger": "Za večje skupine senzorjev je aktivna kompaktna postavitev plošče.",
        "connectPn532Sck": "Povežite s SCK modula PN532.",
        "connectorOrder": "Vrstni red priključkov",
        "connectorOrderCurrently": "Trenutni vrstni red priključkov je {{order}}.",
        "connectorOrderPreviewNote": "Vrstni red priključkov: {{order}} · Predogled uporablja trenutne izbire GPIO v generatorju.",
        "connectorShort": "Priključek: {{order}}",
        "controlsSmallClockShownGenerated": "Nadzira majhno uro na zaslonih ustvarjenih alarmnih plošč.",
        "copied": "Kopirano!",
        "copy": "Kopiraj",
        "copyFailedSelectTextCopy": "Kopiranje ni uspelo. Izberite besedilo in ga kopirajte ročno.",
        "credentialOutput": "Izhod poverilnic",
        "credentials": "Poverilnice",
        "currentlyDisabled": "trenutno onemogočeno",
        "customBoardHasNoKnown": "Ta plošča po meri nima znanih privzetih vrednosti SPI. Izberite vse tri pine vodila.",
        "customSpiStored": "Pini vodila SPI po meri so shranjeni v definiciji te plošče.",
        "dedicatedPn532ChipSelectPin": "Namenski pin za izbiro čipa (chip select) za PN532.",
        "defaultBackendBehaviorRequiresPin": "Privzeto zaledje za izklop zahteva PIN, razen če je RUBISE konfiguriran drugače.",
        "defaultOneBeepPerSecond": "Privzeto se oglasi en pisk na sekundo, medtem ko plošča čaka ali se vklaplja.",
        "defaultPathLowCurrentActive": "Privzeta pot za nizkotokovne aktivne brenčače, ki jih je mogoče gnati neposredno iz GPIO 3,3 V.",
        "definitionValidationFoundIssues": "Preverjanje definicije je našlo težave.",
        "definitionValidationPassed": "Preverjanje definicije je uspelo.",
        "deviceSlug": "Skrajšano ime naprave",
        "disabled": "onemogočeno",
        "disabledBecauseSetupApOpen": "Onemogočeno, ker je dostopna točka za nastavitev odprta.",
        "discreteLedCount": "Število posameznih LED",
        "display": "Zaslon",
        "displayBacklight": "Osvetlitev ozadja zaslona",
        "displayDisabled": "Zaslon je onemogočen",
        "displayI2cAddress": "Naslov I2C zaslona",
        "displayPreset": "Prednastavitev zaslona",
        "displayReset": "Ponastavitev zaslona",
        "displayUpdateInterval": "Interval osveževanja zaslona",
        "displayedHomeAssistantUsedFallback": "Prikazano v Home Assistant in uporabljeno za ime rezervne dostopne točke za nastavitev.",
        "displayedHomeAssistantUsedSetup": "Prikazano v Home Assistant in uporabljeno za oznako dostopne točke za nastavitev.",
        "eachLedSlotBindsOne": "Vsako mesto LED je povezano z upravljanim senzorjem. Več LED lahko sveti hkrati.",
        "editMs": "Uredi v ms",
        "editSeconds": "Uredi v sekundah",
        "effectiveMatrixMapping": "Dejansko preslikavanje matrike",
        "enableActiveBuzzerSounder": "Omogoči aktivni brenčač / zvočni signalnik",
        "enableAs608GrowFingerprintReader": "Omogoči bralnik prstnih odtisov AS608 / Grow",
        "enableMatrixKeypad": "Omogoči matrično tipkovnico",
        "enablePhysicalActionButtons": "Omogoči fizične gumbe za dejanja",
        "enablePn532NfcReaderSpi": "Omogoči bralnik NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Privzeto omogočeno, da je ploščo slišati, ko se alarm sproži.",
        "enabledLedChannels": "Omogočeni kanali LED",
        "enablesDetailedFingerprintComponentMessages": "Vklopi podrobna sporočila komponente za prstne odtise, ko je raven dnevnika DEBUG ali podrobnejša. Izbrana raven dnevnika še vedno velja, GPIO1/GPIO3 pa ostaneta rezervirana, če ju uporablja bralnik.",
        "encryptedApiKeyEsphome2026": "Šifrirano s ključem API (ESPHome 2026.9 ali novejši)",
        "esp32ControllerOutputPn532Mosi": "Izhod krmilnika ESP32 na MOSI modula PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF je privzet za gradnje releja.",
        "espIdfDefaultsCanVery": "Privzete vrednosti ESP-IDF so lahko prekratke za mejno ožičenje OLED. Uporabite 10 ms ali 13 ms, ko zaslon odgovarja z NACK ali občasno javlja napake.",
        "esphomeApiEncryptionExpectsBase64": "Šifriranje API ESPHome zahteva base64, ustvarjen iz natanko 32 naključnih bajtov.",
        "esphomeDefault50khz": "Privzeto ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "To uporabite le, če je vaš ESPHome Device Builder starejši od 2026.9 in ne pozna šifriranja OTA. Geslo overja posodobitve, a se strojna programska oprema pošilja nešifrirana, ESPHome 2026.9+ pa opozarja, da to zapravlja flash in RAM. Naprava, na kateri že teče šifrirana strojna programska oprema, v tem načinu potrebuje namestitev iz graditelja 2026.9+ (ali nalaganje prek USB), preden jo lahko posodobi starejši graditelj.",
        "esphomeFrameworkDefault": "Privzeto ESPHome / ogrodja",
        "esphomeManagerCompatibility": "Združljivost z ESPHome Manager",
        "esphomeNodeNameHaService": "Ime vozlišča ESPHome. Predpona storitve HA uporablja podčrtaje namesto vezajev.",
        "esphomeNodeNameKeepLowercase": "Ime vozlišča ESPHome. Pišite ga z malimi črkami in vezaji.",
        "esphomeNodeNameLowercaseLetters": "Ime vozlišča ESPHome. Uporabite male črke, številke in vezaje.",
        "esphomeReportsDisplayCommunicationFailed": "Če ESPHome sporoči, da komunikacija z zaslonom ni uspela, začnite s privzeto vrednostjo ali 50 kHz, potrdite naslov v dnevniku skeniranja I2C, nato preverite ožičenje SDA/SCL in dvižne upore.",
        "esphomeSecretsYamlReferences": "Uporabi sklice na secrets.yaml iz ESPHome",
        "expandPreview": "Razširi predogled",
        "expandTimingLedBehaviorControls": "Razširite, da vidite nastavitve časovnosti in obnašanja LED. Privzeto so skrite, da najpogostejše ožičenje ostane pregledno.",
        "expandedViewDisplayBusPer": "Razširjen pogled vodila zaslona in izhodov LED po senzorjih.",
        "expandedViewEsp32RelayBoard": "Razširjen pogled releja ESP32 in ožičenja RF-sprejemnika.",
        "expandedViewKeypadDisplayLeds": "Razširjen pogled tipkovnice, zaslona, LED, brenčača in vodenja izbirnih modulov.",
        "fingerprintReader": "Bralnik prstnih odtisov",
        "fingerprintSensing": "Zaznavanje prstnega odtisa",
        "fingerprintStartupDiagnostics": "Diagnostika prstnih odtisov ob zagonu",
        "fingerprintUartBaudRate": "Hitrost UART bralnika prstnih odtisov (baud)",
        "fingerprintWorkflow": "Tok prstnih odtisov »{{action}}« je odprt. Pred namestitvijo preglejte ustvarjeno strojno programsko opremo.",
        "fingerprintWorkflowStage": "Tok prstnih odtisov »{{action}}« je odprt za fazo {{stage}}. Preglejte, prenesite in namestite poudarjeno fazo strojne programske opreme.",
        "firmwareUpdatesApiEncryptionKey": "Posodobitve strojne programske opreme uporabljajo ključ za šifriranje API, zato je prenos šifriran in ločeno geslo OTA ni potrebno. Zahteva ESPHome Device Builder 2026.9 ali novejši. Če na napravi še vedno teče strojna programska oprema, zgrajena z ESPHome, starejšim od 2026.9, graditelj ne pošlje šifrirane posodobitve: enkrat namestite v starem načinu iz graditelja 2026.9+, nato preklopite nazaj v običajni način.",
        "firstKeypadWiresInterpretedColumns": "Prve žice tipkovnice se berejo kot stolpci, ostale kot vrstice.",
        "firstKeypadWiresInterpretedRows": "Prve žice tipkovnice se berejo kot vrstice, ostale kot stolpci.",
        "followRubiseBackendPolicy": "Sledi pravilniku zaledja RUBISE",
        "framework": "Ogrodje",
        "friendlyDeviceName": "Prikazno ime naprave",
        "future": "prihodnje",
        "generatedPanelServicesMatchAlarm": "Ustvarjene storitve plošče ustrezajo vlogi alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update in odhodni klici arm/disarm/keypad_intent. Alarmne plošče uporabljajo storitve ESPHome API v Home Assistant, ne MQTT.",
        "generatedServicesMatchCredentialReader": "Ustvarjene storitve ustrezajo vlogi credential_reader: kanoničnemu vhodu credential_scan in povezanim storitvam povratne informacije bralnika, registracije, identifikacije in stanja. Ta naprava nikoli ne izpostavi ukazov za vklop ali izklop in nikoli lokalno ne odobri poverilnic.",
        "generationBlockedValidation": "Ustvarjanje je blokiralo preverjanje.",
        "genericSensorType": "splošno",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 je priporočena privzeta vrednost za pogoste gradnje releja ESP32. Pini nad GPIO39 so prikazani za načrtovanje, a jih preverjanje za ESP32 blokira.",
        "gpioAssignments": "Dodelitve GPIO",
        "gpioNumber": "Številka GPIO",
        "greenLed": "Zelena LED",
        "ground3v3OtherCommonReturn": "Ozemljitev, 3V3 in druge skupne povratne vode so namenoma izpuščeni, da vodenje ostane berljivo.",
        "groundReturnShownPinoutRouted": "Ozemljitev/povratni vod je prikazan samo v razporeditvi pinov. Predogled z vodenjem nariše samo pot signala.",
        "howLongDisplayStaysAwake": "Kako dolgo zaslon ostane aktiven po spremembi stanja ali ponovni povezavi.",
        "howLongEachSensorLed": "Kako dolgo LED vsakega senzorja sveti po aktivnosti.",
        "howLongPairingSuccessDuplicate": "Kako dolgo ostanejo vidna sporočila o uspešnem, podvojenem ali neuspelem seznanjanju.",
        "howLongSensorActivityStays": "Kako dolgo aktivnost senzorja ostane vidna na zaslonu.",
        "howLongStartupScreenStays": "Kako dolgo zagonski zaslon ostane viden po vklopu napajanja.",
        "howLongStartupStatusLed": "Kako dolgo zagonsko stanje in samopreizkus LED ostaneta aktivna po vklopu napajanja.",
        "howManyPerSensorLeds": "Koliko LED na senzor naj upravlja ta plošča.",
        "i2cAddress": "Naslov I2C",
        "i2cBusSpeed": "Hitrost vodila I2C",
        "i2cDisplayHeader": "Glava zaslona I2C",
        "i2cTimeout": "Časovna omejitev I2C",
        "inputFeedbackWakeDuration": "Čas budnosti po vnosu",
        "integratedHomeAlarmRfBridge": "Vgrajeni RF Bridge RUBISE",
        "keep0DoNotWant": "Pustite 0, če promet heartbeat ne sme prebuditi zaslona plošče.",
        "keypad": "Tipkovnica",
        "keypadConnectorStatus": "Vrstni red priključkov tipkovnice je nastavljen na {{order}}. Dejanske vrstice: {{rows}}. Dejanski stolpci: {{columns}}.",
        "keypadDisabled": "Tipkovnica je onemogočena",
        "keypadRecommendedDefaults": "Priporočene privzete vrednosti: A = Vklopi (doma), B = Vklopi (odsotnost), C = Počisti vnos, D = Izklopi. Tipka # lahko potrdi izklop, tipka * pa lahko počisti vtipkani PIN.",
        "keypadSize": "Velikost tipkovnice",
        "keypadTransposedHint": "Če se tipke zdijo zamenjane, spremenite zgornje stikalo za vrstni red priključkov, namesto da bi vsak pin ročno prepisali.",
        "keypadWithSize": "Tipkovnica {{size}}",
        "label": "Oznaka",
        "ledCommandDuration": "Trajanje LED ob ukazu",
        "ledCommandFeedback": "LED ob potrditvi ukaza",
        "ledDuringPairing": "LED med seznanjanjem",
        "ledHeartbeatDuration": "Trajanje LED ob heartbeat",
        "ledHoldDuration": "Čas zadržanja LED",
        "ledPairingResult": "LED ob rezultatu seznanjanja",
        "ledSelfTestDuration": "Trajanje samopreizkusa LED",
        "ledSensorEventDuration": "Trajanje LED ob dogodku senzorja",
        "ledSensorEvents": "LED ob dogodkih senzorjev",
        "ledSlotCount": "Število mest LED",
        "ledStartupSelfTest": "Samopreizkus LED ob zagonu",
        "ledStateHeartbeat": "LED ob heartbeat stanja",
        "ledStateUpdates": "LED ob posodobitvah stanja",
        "ledTriggeredAlarm": "LED ob sproženem alarmu",
        "ledType": "Vrsta LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Staro geslo OTA (ESPHome Device Builder, starejši od 2026.9)",
        "lengthEachOffBeepPulse": "Trajanje vsakega piska.",
        "loggerLevel": "Raven dnevnika",
        "lowCurrent33vActive": "Nizkotokovne aktivne brenčače 3,3 V je pogosto mogoče gnati neposredno iz GPIO ESP32, vendar najprej preverite porabo toka.",
        "lowerValuesMakeKeypadPresses": "Nižje vrednosti povzročijo, da se pritiski tipk hitreje prikažejo na zaslonu, na račun pogostejšega risanja.",
        "lowerValuesRedrawOledMore": "Nižje vrednosti OLED prerisujejo pogosteje in hitreje prikažejo spremembe.",
        "managedSensor": "Upravljani senzor",
        "managedSensorLabelsComeHome": "Oznake upravljanih senzorjev prihajajo iz RUBISE. Napajanje in ozemljitev sta izpuščena, da pot signala ostane berljiva.",
        "managedSensorLedMap": "Zemljevid LED upravljanih senzorjev",
        "manualBoardId": "Ročni ID plošče",
        "mapsOneGpioOutputOne": "Izhod GPIO povežite z indikatorjem aktivnosti upravljanega senzorja.",
        "matrixColumns": "Stolpci: {{pins}}",
        "matrixRows": "Vrstice: {{pins}}",
        "milliseconds": "Milisekunde",
        "moduleDuplicated": "Modul podvojen.",
        "moduleSaved": "Modul shranjen.",
        "mostGrowCompatibleReaders57600": "Večina bralnikov, združljivih z Grow, uporablja 57600. Spremenite le, če dokumentacija bralnika navaja drugo hitrost.",
        "mostSmallOleds0x3cTry": "Večina majhnih OLED uporablja 0x3C; poskusite 0x3D, če plošča ne odgovarja.",
        "mustLeast8CharactersUsed": "Če je uporabljeno, mora imeti vsaj 8 znakov.",
        "n100khzStandardMode": "100 kHz – standardni način",
        "n10khzConservativeOledDefault": "10 kHz – previdna vrednost za OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – odpravljanje težav / dolge žice",
        "n10msRecommendedEspIdfOled": "10 ms – priporočeno za odpravljanje težav z OLED pri ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – največ za ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktivni brenčač 3,3 V",
        "n33vActiveBuzzerDirect": "Aktivni brenčač 3,3 V · neposredni GPIO mogoč pri nizkem toku",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Tipkovnice 3x3 lahko zbirajo samo številke 1–9. Dodajte gumbe za dejanja za ukaza vklopa in izklopa.",
        "n433MhzRfReceiver": "RF-sprejemnik 433 MHz",
        "n50khzConservative": "50 kHz – previdno",
        "n50khzModerate": "50 kHz – zmerno",
        "n50msArduinoStyleForgivingTimeout": "50 ms – popustljiva časovna omejitev v slogu Arduino",
        "n5vActiveBuzzer": "Aktivni brenčač 5 V",
        "n5vActiveBuzzerDriverTransistor": "Aktivni brenčač 5 V · potreben gonilnik ali tranzistor",
        "n5vActiveBuzzersShouldDriven": "Aktivne brenčače 5 V je treba gnati prek tranzistorja ali gonilne stopnje, ne neposredno iz pina ESP32.",
        "noBoardSelected": "Plošča ni izbrana",
        "noManagedSensorsAvailableYet": "Upravljanih senzorjev še ni na voljo. Najprej jih dodajte v območju Senzorji/Naprave, nato se vrnite sem in jih dodelite mestom LED.",
        "noOutgoingServices": "ni odhodnih storitev",
        "noTagGeneric": "Brez značke / splošno",
        "none": "brez",
        "normalizedEsphome": "normalizirano v ESPHome",
        "notUsed": "Ni v uporabi",
        "offDefaultBecauseStateChanges": "Privzeto izklopljeno, ker so spremembe stanja običajno že vidne na zaslonu.",
        "offDefaultKeepNormalActivity": "Privzeto izklopljeno, da običajna dejavnost ostane tiha.",
        "oledDisplay": "Zaslon OLED",
        "oneTwoThreeChannelsDepending": "Uporabite en, dva ali tri kanale, odvisno od tega, koliko barv LED ste dejansko priključili.",
        "openSectionTuneDisplayWording": "Odprite ta razdelek za prilagoditev besedil zaslona ob zagonu, ob dogodkih senzorjev, v prekrivnih sporočilih alarma in med seznanjanjem.",
        "openSectionTuneTextPrinted": "Odprite ta razdelek za prilagoditev besedila na zaslonu plošče. Vsaka skupina spodaj nadzira drug trenutek delovanja plošče.",
        "openSetupApWithoutPassword": "Odpri dostopno točko za nastavitev brez gesla",
        "optionalBacklightControlTftPresets": "Izbirno upravljanje osvetlitve ozadja za prednastavitve TFT.",
        "optionalConnectReaderPinExplicitly": "Izbirno. Povežite samo s pinom bralnika, ki je izrecno označen kot WAKEUP, TOUCH ali zaznavanje prsta; sicer pustite prazno.",
        "optionalModules": "Izbirni moduli",
        "optionalOledsRequiredSomeTft": "Izbirno za OLED; potrebno pri nekaterih prednastavitvah TFT.",
        "optionalResetLineDisplaysExpose": "Izbirna linija za ponastavitev za zaslone, ki jo imajo.",
        "optionalTftBacklightControl": "Izbirno upravljanje osvetlitve ozadja TFT.",
        "otaPasswordValue": "Vrednost gesla OTA",
        "otaSecretName": "Ime skrivnosti OTA",
        "otaUpdateSecurity": "Varnost posodobitev OTA",
        "outputStaysConfiguredHoldTime": "Ta izhod ostane aktiven za nastavljeni čas zadržanja, ko povezani senzor sporoči aktivnost.",
        "pairingResultWakeDuration": "Čas budnosti po rezultatu seznanjanja",
        "pathDesignedActiveBuzzersBuilt": "Ta pot je namenjena aktivnim brenčačem z vgrajenim oscilatorjem. ESP32 brenčač samo vklaplja in izklaplja, da ustvari alarmne piske.",
        "pinMaxLength": "Največja dolžina PIN",
        "pinPolicyArming": "Pravilnik PIN za vklop",
        "pinPolicyDisarming": "Pravilnik PIN za izklop",
        "pinoutPreview13Discrete": "Predogled razporeditve pinov za 1–3 posamezne LED",
        "pinsColumnsThenRows": "Pini 1–{{count}} se obravnavajo kot stolpci, nato pini {{start}}–{{end}} kot vrstice.",
        "pinsColumnsThenRows_one": "Pini 1–{{count}} se obravnavajo kot stolpci, nato pini {{start}}–{{end}} kot vrstice.",
        "pinsColumnsThenRows_two": "Pini 1–{{count}} se obravnavajo kot stolpci, nato pini {{start}}–{{end}} kot vrstice.",
        "pinsColumnsThenRows_few": "Pini 1–{{count}} se obravnavajo kot stolpci, nato pini {{start}}–{{end}} kot vrstice.",
        "pinsRowsThenColumns": "Pini 1–{{count}} se obravnavajo kot vrstice, nato pini {{start}}–{{end}} kot stolpci.",
        "pinsRowsThenColumns_one": "Pini 1–{{count}} se obravnavajo kot vrstice, nato pini {{start}}–{{end}} kot stolpci.",
        "pinsRowsThenColumns_two": "Pini 1–{{count}} se obravnavajo kot vrstice, nato pini {{start}}–{{end}} kot stolpci.",
        "pinsRowsThenColumns_few": "Pini 1–{{count}} se obravnavajo kot vrstice, nato pini {{start}}–{{end}} kot stolpci.",
        "pn532Cs": "CS modula PN532",
        "pn532GndGround": "GND modula PN532 -> Ozemljitev",
        "pn532OutputEsp32ControllerInput": "Izhod PN532 na vhod krmilnika ESP32.",
        "pn532SpiClock": "Ura SPI modula PN532",
        "pn532SpiWiring": "Ožičenje SPI modula PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modula PN532 -> 3V3 (preverite svojo ploščo)",
        "presetsLimitedVerifiedEsphomeDriver": "Prednastavitve so omejene na preverjene kombinacije gonilnika in vodila ESPHome, ne na splošna tržna imena.",
        "previewShowsCurrentDisplayBus": "Predogled prikazuje trenutno ožičenje vodila zaslona in zemljevid mest LED, povezanih z upravljanimi senzorji RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Predogled prikazuje samo fizično ožičenje sprejemnika.",
        "quickVisualCheckBeforeSaving": "Hitri vizualni pregled pred shranjevanjem ali nalaganjem. Prikaže trenutni načrt pinov, vrstni red priključkov in izbirne module.",
        "rc522GndGround": "GND modula RC522 -> Ozemljitev",
        "rc522ResetNotConnected": "RESET modula RC522 -> Ni priključeno",
        "rc522Vcc3v3": "VCC modula RC522 -> samo 3V3",
        "readsIso14443NfcTags": "Bere značke NFC po ISO 14443-A in vsak UID pošlje upravljalniku poverilnic RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Priporočena alternativa za RC522. RC522 in PN532 se v isti definiciji plošče medsebojno izključujeta.",
        "recommendedDefaultGpio4DataCommon": "Priporočena privzeta vrednost: uporabite GPIO4 za DATA pri pogostih gradnjah releja ESP32. Predogled sledi trenutni izbiri v generatorju.",
        "recommendedGpios": "Uporabi priporočene GPIO",
        "recommendedGpiosMirrorKnownGood": "Priporočeni GPIO ponavljajo preizkušeno razporeditev prejšnjega krmilnika. Prilagodite jih, če je vaše ožičenje drugačno.",
        "recommendedGpiosPreselectedWorkingBaseline": "Priporočeni GPIO so vnaprej izbrani za delujočo osnovo. Katerega koli spremenite, da ustreza vašemu ožičenju.",
        "recommendedHomeAssistantAllowsAction": "Priporočeno. Ko Home Assistant dovoli dejanje brez PIN, pred pošiljanjem zahtevajte pritisk na #, da preprečite nenamerno sprožitev.",
        "redLed": "Rdeča LED",
        "relayConnectionCaption": "Predogled prikazuje samo fizično priključitev sprejemnika: DATA -> {{pin}}, poleg 3V3 in GND.",
        "relayManagerCompat": "Ustvarjeni izbruhi releja se pošiljajo prek {{burst}}, vozlišče se javi z {{ping}}, rele pa izpostavi {{outgoing}} za sinhronizacijo, ki jo vodi upravljalnik. Trenutni profil vloge releja: dohodni {{incoming}}.",
        "relayV3SendsRawRf": "Rele pošilja surove izbruhe RF po upravljani poti vgrajenega RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Datoteka naprave je odprta. Znova jo ustvarite, preglejte in sami naložite na napravo.",
        "relayWiringGuide": "Vodnik za ožičenje releja",
        "relayWiringPreview": "Predogled ožičenja releja",
        "requireConfirmationPinFreeActions": "Zahtevaj potrditev za dejanja brez PIN",
        "resolvedSpiBus": "Vodilo SPI razrešeno: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Prejet izbruh RF",
        "rfBurstTarget": "Cilj izbruha RF",
        "rfReceiverGpio": "GPIO RF-sprejemnika",
        "routingLegend": "Legenda vodenja",
        "rowsFirst": "najprej vrstice",
        "rowsFirst2": "Najprej vrstice",
        "rubisePanelSetting": "Uporabi nastavitev plošče RUBISE",
        "saveBeforeGenerating": "Shranite modul pred ustvarjanjem YAML, da se izvozi zamenjana preslikava.",
        "savedModuleUsedOptionalSecrets": "Shrani se s tem modulom in se uporabi v izbirnem predogledu secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Shrani se s tem modulom in se zapiše neposredno v glavni YAML.",
        "screenText": "Besedilo na zaslonu",
        "seconds": "Sekunde",
        "secretsModeExplainer": "Način secrets.yaml ohranja glavni YAML naprave čist in se sklicuje na imena, shranjena v secrets.yaml ESPHome. Preprosti način zapiše dejanske vrednosti ključev in gesel neposredno v ustvarjeni YAML.",
        "secretsModeKeepsMainYaml": "Način skrivnosti ohranja glavni YAML čist in lahko ustvari ustrezen predogled secrets.yaml. Preprosti način zapiše občutljive vrednosti neposredno v YAML naprave.",
        "secretsYamlKeyFallbackProvisioning": "Ključ secrets.yaml za geslo rezervne dostopne točke za nastavitev. Gesla ESPHome/WPA morajo imeti vsaj 8 znakov.",
        "secretsYamlKeyUsedEsphome": "Ključ secrets.yaml, ki ga ESPHome uporablja za šifriranje API.",
        "secretsYamlKeyUsedLegacy": "Ključ secrets.yaml, uporabljen za staro geslo OTA ESPHome.",
        "selectGpio": "Izberi GPIO",
        "selectManagedSensor": "Izberi upravljani senzor",
        "sendWithoutPin": "Pošlji brez PIN",
        "sensorEventRepeatInterval": "Interval ponavljanja dogodkov senzorjev",
        "sensorEventWakeDuration": "Čas budnosti na dogodek senzorja",
        "sensorLeds": "LED senzorjev",
        "sensorOfType": "Senzor vrste {{type}}",
        "sensorWakeDuration": "Čas budnosti na senzor",
        "sentUpstreamHomeAlarm": "poslano v RUBISE",
        "setHardwareSwitchesJumpersSpi": "Pred vklopom napajanja nastavite strojna stikala/mostičke na način SPI",
        "setPn532BoardSwitchesJumpers": "Pred vklopom napajanja nastavite stikala ali mostičke na plošči PN532 na način SPI. Upoštevajte zahteve glede napetosti, natisnjene na vašem modulu.",
        "setupApPasswordValue": "Vrednost gesla dostopne točke za nastavitev",
        "setupApSecretName": "Ime skrivnosti dostopne točke za nastavitev",
        "setupApSecurity": "Varnost dostopne točke za nastavitev",
        "shownHomeAssistantUsedSetup": "Prikazano v Home Assistant in uporabljeno za ime dostopne točke za nastavitev.",
        "showsTimeAlarmStateMost": "Prikaže uro, stanje alarma in zadnjo aktivnost upravljanega senzorja.",
        "signalFlow": "Pretok signala",
        "singleColumnLayoutShownSmaller": "Za manjše skupine senzorjev je prikazana enostolpčna razporeditev.",
        "singleLedsShownStandardTwo": "Posamezne LED so prikazane kot standardne dvopinske komponente. Napajalni in skupni povratni vodi so vidni samo v razporeditvi pinov in se ne vodijo.",
        "spiDisplayHeader": "Glava zaslona SPI",
        "startupMessageDuration": "Trajanje zagonskega sporočila",
        "startupScreenDuration": "Trajanje zagonskega zaslona",
        "stateChangeRepeatInterval": "Interval ponavljanja sprememb stanja",
        "stateCheckerCaption": "Preverjevalnik stanja poveže vsako mesto LED z upravljanim senzorjem RUBISE, zato plošča na napravi odraža dejanske ID-je upravljalnika senzorjev namesto fiksnih imen.",
        "stateCheckerReusesVerifiedDisplay": "Preverjevalnik stanja ponovno uporabi seznam preverjenih prednastavitev zaslona alarmne plošče, a tu se ustvarijo samo funkcije zaslona in izhodov.",
        "stateCheckerUsesManagedSensor": "Preverjevalnik stanja uporablja ID-je upravljanih senzorjev RUBISE. Senzorje dodelite v tem generatorju, namesto da bi trdo zapisali sensor_1, sensor_2 in podobno.",
        "stateCheckerWiringGuide": "Vodnik za ožičenje preverjevalnika stanja",
        "stateCheckerWiringPreview": "Predogled ožičenja preverjevalnika stanja",
        "stateHeartbeatWakeDuration": "Čas budnosti na heartbeat stanja",
        "stateUpdateWakeDuration": "Čas budnosti na posodobitev stanja",
        "stateWakeDuration": "Čas budnosti na stanje",
        "switchBetweenSecondsMillisecondsEditing": "Preklapljajte med sekundami in milisekundami pri urejanju časov zaslona in LED.",
        "taggedBlue": "Označeno kot modro",
        "taggedGreen": "Označeno kot zeleno",
        "taggedRed": "Označeno kot rdeče",
        "theseLabelsFeedStraightGenerated": "Te oznake neposredno napajajo ustvarjeno lambdo zaslona, tako da po izvozu besedila plošče lahko spremenite brez ročnega urejanja YAML.",
        "theseLabelsFeedStraightGenerated2": "Te oznake neposredno napajajo ustvarjeno lambdo zaslona preverjevalnika stanja, tako da po izvozu besedila plošče lahko prilagodite brez ročnega urejanja YAML.",
        "timingEditorUnits": "Enote urejevalnika časov",
        "timingValuesStoredMillisecondsCan": "Časi so shranjeni v milisekundah. Tu jih lahko urejate v sekundah ali v surovih milisekundah.",
        "timingsOptionalDisplayWordingState": "Izbirni časi in besedila zaslona za ploščo preverjevalnika stanja.",
        "transistorDriverStage5vActive": "Za aktivne brenčače 5 V uporabite tranzistor ali gonilno stopnjo. Generator ohrani isto logiko GPIO, vendar mora biti strojna pot medpomnjena.",
        "triggerRepeatInterval": "Interval ponavljanja ob sprožitvi",
        "triggeredWakeDuration": "Čas budnosti na sprožitev",
        "uartLinesCrossEsp32Tx": "Vodi UART se križajo: TX ESP32 → RX bralnika in TX bralnika → RX ESP32. Uporabite skupno ozemljitev in napetost, ki jo zahteva natančen model bralnika.",
        "unassigned": "Ni dodeljeno",
        "upThreeSeparateSingleColor": "Uporabite do tri neodvisne enobarvne LED. Če jih označite kot rdečo, zeleno in modro, se obnašajo kot ločen kazalnik RGB.",
        "usedGenerateOptionalSecretsYaml": "Uporabljeno za ustvarjanje izbirnega predogleda secrets.yaml. Če je podano, mora imeti vsaj 8 znakov.",
        "usedGenerateOptionalSecretsYaml2": "Uporabljeno za ustvarjanje izbirnega predogleda secrets.yaml.",
        "usedOledDisplayBus": "Uporabljeno za vodilo zaslona OLED.",
        "useful3x3KeypadsPanelsDedicated": "Uporabno za tipkovnice 3x3 ali plošče z namenskimi gumbi Doma/Odsotnost/Izklopi.",
        "usesEsphomeFingerprintGrowOver": "Uporablja fingerprint_grow iz ESPHome prek UART. Registracijo in overjanje osrednje opravlja upravljalnik poverilnic.",
        "vcc3v3GndGroundIrq": "VCC: samo 3V3 · GND: Ozemljitev · IRQ: Ni priključeno",
        "visualGuideDisplayBusSensor": "Vizualni vodnik po vodilu zaslona in izhodih LED senzorjev, ki so trenutno dodeljeni v generatorju.",
        "visualGuideEsp32RelayBoard": "Vizualni vodnik po plošči releja ESP32 in ožičenju RF-sprejemnika.",
        "wakeDisplayShowState": "Prebudi zaslon / prikaži stanje",
        "wiringBoardPins": "Pini na vaši plošči",
        "wiringBoardPinsHelp": "Preštejte pine ob obeh robovih plošče in tukaj izberite enako število.",
        "wiringBuiltInScreen": "Vgrajeno v ploščo, ničesar ni treba priključiti.",
        "wiringChoiceCaution": "{{net}}, uporablja ga tudi sam ESP32",
        "wiringChoiceSwap": "{{net}}, zamenjaj z {{pin}}",
        "wiringChoosePin": "Izberite pin",
        "wiringClear": "Počisti kljukice",
        "wiringFit": "Prilagodi oknu",
        "wiringFixAll": "Popravi vse",
        "wiringFixMove": "Premakni na {{pins}}",
        "wiringFixScreen": "Uporabi te pine",
        "wiringFixUse": "Uporabi {{pins}}",
        "wiringGenericBoard": "RUBISE ne ve, kje so pini na tej plošči, zato navaja samo uporabljene. Ravnajte se po oznakah, natisnjenih na plošči.",
        "wiringIntro": "Pokažite na žico, pin ali del, da sledite povezavi. Vsako povezavo odkljukajte, ko jo naredite.",
        "wiringIssueBoot": "ESP32 ob zagonu preveri tudi te pine: {{pins}}. Če se plošča z vsem priključenim ne zažene, enega od njih premaknite na drug pin.",
        "wiringIssueBuiltIn": "Zaslon na tej plošči je povezan na stalne pine, zato se morajo nastavitve ujemati: {{pins}}.",
        "wiringIssueConflict": "{{pin}} je uporabljen večkrat: {{parts}}.",
        "wiringIssueConsole": "Povezava USB uporablja tudi te pine: {{pins}}. Nalaganje prek USB lahko spodleti, dokler je nanje kaj priključeno.",
        "wiringIssueFlash": "{{pin}} pripada lastnemu pomnilniku ESP32 in ga ni mogoče uporabiti.",
        "wiringIssueInputOnly": "{{pin}} lahko signale samo bere, zato ne more krmiliti: {{parts}}.",
        "wiringIssueMissing": "{{pin}} še nima pina.",
        "wiringIssueNoPull": "{{pin}} znotraj ESP32 nima upora pull, zato bi ga bilo treba za {{parts}} dodati ročno.",
        "wiringIssueNotOnBoard": "{{pin}} ni med pini te plošče.",
        "wiringIssueOctal": "Plošče z dodatnim pomnilnikom (ime modula se konča z R8 ali R16) zanj uporabljajo te pine: {{pins}}. Preverite svojo, preden tja kaj priključite.",
        "wiringMove": "{{pin}} je na {{net}}. Če ga želite premakniti, izberite osvetljen pin. Zeleni pini so prosti. Oranžne zaseda druga žica, ki nato zamenja mesto, ali pa imajo na ESP32 drugo nalogo.",
        "wiringMoveMissing": "{{pin}} še nima pina. Izberite enega od osvetljenih pinov.",
        "wiringMoveNone": "Noben drug pin na tej plošči ni primeren za {{pin}}.",
        "wiringMoveTo": "Premakni na",
        "wiringNeedBaseResistor": "Upor 1 kΩ, za tranzistor",
        "wiringNeedBreadboard": "Preizkusna ploščica ali tiskano vezje za spajkanje",
        "wiringNeedButton": "Tipka",
        "wiringNeedBuzzer3": "Aktivni brenčač, 3,3 V",
        "wiringNeedBuzzer5": "Aktivni brenčač, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Upor 220–330 Ω, za LED",
        "wiringNeedPullResistor": "Upor 10 kΩ, za pine brez notranjega upora",
        "wiringNeedRgbAnode": "RGB LED, skupna anoda",
        "wiringNeedRgbCathode": "RGB LED, skupna katoda",
        "wiringNeedTransistor": "Tranzistor NPN, na primer BC547 ali 2N2222",
        "wiringNeedUsb": "Kabel USB, ki prenaša tudi podatke, ne samo napajanja",
        "wiringNeedWires": "Povezovalne žice, raje nekaj več",
        "wiringNeeds": "Kaj potrebujete",
        "wiringNoFreePin": "Za to ni več prostega pina. Izklopite kakšen del ali uporabite ploščo z več pini.",
        "wiringNotConnected": "Ni priključeno",
        "wiringPinCount": "Število pinov: {{count}}",
        "wiringPlaceLeft": "Levi rob plošče, pin {{hole}} od konca z anteno",
        "wiringPlaceLeftInner": "Leva stran, notranja vrsta, pin {{hole}} od konca z anteno",
        "wiringPlaceRight": "Desni rob plošče, pin {{hole}} od konca z anteno",
        "wiringPlaceRightInner": "Desna stran, notranja vrsta, pin {{hole}} od konca z anteno",
        "wiringPreview": "Predogled ožičenja",
        "wiringPrint": "Natisni",
        "wiringPrintCheck": "Preverite, preden kar koli priključite",
        "wiringPrintPart": "Del",
        "wiringPrintPin": "Pin na delu",
        "wiringPrintPlace": "Kje ga najdete",
        "wiringPrintProblems": "Odpravite te težave, preden kar koli priključite",
        "wiringPrintTarget": "Priključi na",
        "wiringPrintWires": "Povezave",
        "wiringProgress": "Povezano {{done}} od {{total}}",
        "wiringRail": "Vodilo {{net}}",
        "wiringRailHint": "Vodilo je ena dolga vrsta preizkusne ploščice ali majhna vrstna sponka. Napaja ga ena žica s plošče, nanj pa se priključi vsak del, ki potrebuje {{net}}.",
        "wiringRails": "Napajalna vodila",
        "wiringResistor": "Upor 220–330 Ω zaporedno z vsako barvo",
        "wiringSave": "Shrani sliko",
        "wiringStepBack": "Nazaj",
        "wiringStepCount": "Žica {{step}} od {{total}}",
        "wiringStepDone": "Končano, naprej",
        "wiringStepPower": "Med priključevanjem žic naj bo plošča izklopljena iz napajanja.",
        "wiringStepSkip": "Preskoči",
        "wiringSteps": "Poveži korak za korakom",
        "wiringStepsFinished": "Vse je povezano",
        "wiringStepsFinishedHelp": "Preden ploščo priklopite na napajanje, še enkrat preverite, da se nobena žica 3V3 ali 5V ne dotika GND.",
        "wiringStepsLeave": "Prikaži vse",
        "wiringTick": "{{part}}: {{pin}} na {{target}}",
        "wiringTransistor": "Uporabite tranzistor NPN, na primer BC547 ali 2N2222. Vrstni red nožic (C, B, E) se med tipi razlikuje, zato preverite svojega.",
        "wiringUartCross": "TX in RX se med modulom in ploščo križata",
        "wiringVoltageChoice": "Preverite svoj modul: nekateri potrebujejo 3,3 V, drugi 5 V.",
        "wiringWhichBoard": "Vaša plošča",
        "wiringWhichBoardHelp": "Plošče s tem ID-jem obstajajo v več oblikah. Izberite tisto, ki je videti kot vaša.",
        "wiringZoomIn": "Povečaj",
        "wiringZoomOut": "Pomanjšaj",
        "writePlainValuesYaml": "Zapiši preproste vrednosti v YAML",
        "writtenDirectlyMainYaml": "Zapisano neposredno v glavni YAML.",
        "writtenDirectlyMainYamlMust": "Zapisano neposredno v glavni YAML. Mora imeti vsaj 8 znakov.",
        "yamlCopied": "YAML kopiran.",
        "yamlGenerated": "YAML ustvarjen.",
        "messages": {
          "state_checker_startup": {
            "title": "Zagon in mirovanje",
            "description": "Odpre besedilo, ki je prikazano, medtem ko se zaslon zaganja, čaka na uro ali je odklopljen od Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Zagonski naslov",
                "help": "Zgornja glava, prikazana med zagonom."
              },
              "startup_line1": {
                "label": "Zagonska vrstica 1",
                "help": "Glavna zagonska vrstica, medtem ko preverjevalnik prehaja na splet."
              },
              "startup_line2": {
                "label": "Zagonska vrstica 2",
                "help": "Sekundarna zagonska vrstica pod glavo."
              },
              "no_time": {
                "label": "Oznaka brez časa",
                "help": "Prikazano, ko preverjevalnik še nima veljavne ure."
              },
              "ha_off": {
                "label": "Oznaka HA brez povezave",
                "help": "Prikazano, ko Wi-Fi deluje, a je API HA brez povezave."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Prekrivna sporočila senzorjev in alarma",
            "description": "Odpre oznake za trenutno aktivnost senzorjev, nadomestno ime senzorja ter sporočila o vklopu in odštevanju.",
            "fields": {
              "sensor_title": {
                "label": "Naslov dogodka senzorja",
                "help": "Prikazano, dokler je aktivno prekrivno sporočilo LED ali dogodka senzorja."
              },
              "sensor_fallback": {
                "label": "Nadomestno ime senzorja",
                "help": "Uporabljeno, ko Home Assistant ne poda imena senzorja."
              },
              "alarm_fallback": {
                "label": "Nadomestna oznaka alarma",
                "help": "Nadomestno besedilo, če sprožen alarm nima oznake senzorja."
              },
              "pending_title": {
                "label": "Naslov vklopa",
                "help": "Prikazano, medtem ko sistem odšteva do vklopljenega stanja."
              },
              "entry_title": {
                "label": "Naslov zakasnitve vstopa",
                "help": "Prikazano, medtem ko se odšteva zakasnitev vstopa in je alarm še mogoče izklopiti."
              },
              "pending_default_mode": {
                "label": "Nadomestni način ob vklopu",
                "help": "Uporabljeno, ko manjka besedilo vklopljenega načina."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Sporočila seznanjanja",
            "description": "Odpre oznake, uporabljene med seznanjanjem in za rezultate uspeh, podvojeno ali neuspeh.",
            "fields": {
              "pairing_title": {
                "label": "Naslov seznanjanja",
                "help": "Glava, prikazana, dokler je način seznanjanja aktiven."
              },
              "pairing_result_title": {
                "label": "Naslov rezultata seznanjanja",
                "help": "Glava, prikazana po koncu seznanjanja."
              },
              "pairing_success": {
                "label": "Besedilo uspešnega seznanjanja",
                "help": "Glavno besedilo, prikazano ob uspešnem seznanjanju."
              },
              "pairing_duplicate": {
                "label": "Besedilo podvojenega seznanjanja",
                "help": "Glavno besedilo, prikazano, ko je senzor že znan."
              },
              "pairing_fail": {
                "label": "Besedilo neuspešnega seznanjanja",
                "help": "Glavno besedilo, prikazano ob neuspešnem seznanjanju."
              }
            }
          },
          "startup_idle": {
            "title": "Zagon in mirovanje",
            "description": "Odpre besedilo, ki je prikazano, medtem ko se plošča zaganja, čaka na uro ali miruje, a še ni povsem povezana.",
            "fields": {
              "startup_title": {
                "label": "Zagonski naslov",
                "help": "Zgornja glava, prikazana med zagonskim zaslonom."
              },
              "startup_line1": {
                "label": "Zagonska vrstica 1",
                "help": "Prva glavna vrstica, medtem ko plošča prehaja na splet."
              },
              "startup_line2": {
                "label": "Zagonska vrstica 2",
                "help": "Sekundarna vrstica pod zagonskim sporočilom."
              },
              "no_time": {
                "label": "Oznaka brez časa",
                "help": "Prikazano, ko plošča še nima veljavne ure."
              },
              "ha_off": {
                "label": "Oznaka HA brez povezave",
                "help": "Prikazano, ko je plošča napajana, a Home Assistant ni povezan."
              }
            }
          },
          "arming_pin": {
            "title": "Vklop in pozivi za PIN",
            "description": "Odpre besedilo, uporabljeno za odštevanje, pripravljenost za vnos PIN in lokalni tok tipkovnice.",
            "fields": {
              "pending_title": {
                "label": "Naslov vklopa",
                "help": "Glava, prikazana, medtem ko sistem odšteva do vklopljenega načina."
              },
              "entry_title": {
                "label": "Naslov zakasnitve vstopa",
                "help": "Prikazano, medtem ko se odšteva zakasnitev vstopa in je alarm še mogoče izklopiti."
              },
              "pending_default_mode": {
                "label": "Nadomestni način ob vklopu",
                "help": "Besedilo nadomestnega načina, prikazano, ko določen vklopljen način ni na voljo."
              },
              "pin_ready_title": {
                "label": "Naslov »PIN pripravljen«",
                "help": "Glava, prikazana po vnosu številk, ko plošča čaka na dejanje."
              },
              "pin_ready_detail": {
                "label": "Podrobnost »PIN pripravljen«",
                "help": "Manjša vrstica pomoči, prikazana pod glavo »PIN pripravljen«."
              },
              "action_selected_title": {
                "label": "Naslov izbranega dejanja",
                "help": "Majhna glava, prikazana po izbiri dejanja vklopa ali izklopa, ko plošča čaka na overitev."
              },
              "pin_confirm_detail": {
                "label": "Podrobnost potrditve",
                "help": "Manjša vrstica pomoči, prikazana po izbiri dejanja, običajno s pozivom, naj uporabnik vnese PIN in potrdi z #."
              },
              "pinless_confirm_detail": {
                "label": "Podrobnost potrditve brez PIN",
                "help": "Vrstica pomoči, prikazana, ko dejanje brez PIN čaka na potrditev."
              },
              "cmd_pin_entry": {
                "label": "Oznaka vnosa PIN",
                "help": "Besedilo prekrivnega sporočila ukaza, prikazano med vnosom številk."
              },
              "cmd_pin_ready": {
                "label": "Oznaka »PIN pripravljen«",
                "help": "Besedilo prekrivnega sporočila ukaza, uporabljeno, ko tok tipkovnice sporoči, da je PIN pripravljen."
              }
            }
          },
          "sensor_alarm": {
            "title": "Prekrivna sporočila senzorjev in alarma",
            "description": "Odpre oznake, uporabljene, ko se na zaslonu pojavi aktivnost senzorjev, nadomestno stanje alarma ali splošna prekrivna sporočila ukazov.",
            "fields": {
              "sensor_title": {
                "label": "Naslov dogodka senzorja",
                "help": "Glava, prikazana nad trenutnim prekrivnim sporočilom senzorja ali dogodka."
              },
              "sensor_fallback": {
                "label": "Nadomestno ime senzorja",
                "help": "Uporabljeno, ko iz Home Assistant ni na voljo imena senzorja."
              },
              "alarm_fallback": {
                "label": "Nadomestna oznaka alarma",
                "help": "Nadomestna oznaka, uporabljena, ko plošča potrebuje splošno ime alarma."
              },
              "command_title": {
                "label": "Naslov ukaza",
                "help": "Glava, prikazana nad začasnimi sporočili ukazov ali dejanj."
              }
            }
          },
          "pairing": {
            "title": "Sporočila seznanjanja",
            "description": "Odpre besedilo, uporabljeno med načinom seznanjanja in za rezultate uspeh, podvojeno ali neuspeh.",
            "fields": {
              "pairing_title": {
                "label": "Naslov seznanjanja",
                "help": "Glava, prikazana, dokler je način seznanjanja aktiven."
              },
              "pairing_result_title": {
                "label": "Naslov rezultata seznanjanja",
                "help": "Glava, prikazana, ko je predstavljen rezultat seznanjanja."
              },
              "pairing_success": {
                "label": "Besedilo uspešnega seznanjanja",
                "help": "Glavno besedilo rezultata ob uspešnem seznanjanju."
              },
              "pairing_duplicate": {
                "label": "Besedilo podvojenega seznanjanja",
                "help": "Glavno besedilo rezultata, ko je senzor že znan."
              },
              "pairing_fail": {
                "label": "Besedilo neuspešnega seznanjanja",
                "help": "Glavno besedilo rezultata ob neuspešnem seznanjanju."
              }
            }
          },
          "commands": {
            "title": "Oznake ukazov in dejanj",
            "description": "Odpre kratke oznake lokalne povratne informacije, ko se plošča prebudi, poveže, izgubi Wi-Fi, izvede dejanja ali prebere dogodke RFID/prstnih odtisov.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Plošča je pripravljena",
                "help": "Prikazano, ko se je plošča zagnala in je pripravljena."
              },
              "cmd_waiting_for_ha": {
                "label": "Čakanje na HA",
                "help": "Prikazano, medtem ko ukaz čaka na Home Assistant ali ko povezava API ni na voljo."
              },
              "cmd_ha_connected": {
                "label": "HA povezan",
                "help": "Prikazano, ko je povezava z API HA ponovno vzpostavljena."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi izgubljen",
                "help": "Prikazano, ko plošča izgubi povezljivost Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Vnos počiščen",
                "help": "Prikazano, potem ko je dejanje čiščenja vnosa izbrisalo vtipkani PIN."
              },
              "cmd_disarm_first": {
                "label": "Opozorilo: najprej izklopite",
                "help": "Prikazano ob poskusu vklopa, medtem ko je alarm sprožen."
              },
              "cmd_arm_home": {
                "label": "Vklopi (doma)",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva »Vklopi (doma)«."
              },
              "cmd_arm_away": {
                "label": "Vklopi (odsotnost)",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva »Vklopi (odsotnost)«."
              },
              "cmd_arm_night": {
                "label": "Vklopi (noč)",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva »Vklopi (noč)«."
              },
              "cmd_arm_vacation": {
                "label": "Vklopi (dopust)",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva »Vklopi (dopust)«."
              },
              "cmd_arm_custom_bypass": {
                "label": "Prilagojena izključitev",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva prilagojeno izključitev."
              },
              "cmd_disarm": {
                "label": "Izklopi",
                "help": "Oznaka dejanja, prikazana, ko plošča zahteva »Izklopi«."
              },
              "cmd_pairing": {
                "label": "Dejanje seznanjanja",
                "help": "Oznaka dejanja, prikazana, ko plošča začne seznanjanje."
              },
              "cmd_no_action": {
                "label": "Brez dejanja",
                "help": "Prikazano, ko je tipka ali gumb namenoma preslikan tako, da ne naredi nič."
              },
              "cmd_rfid_tag": {
                "label": "Značka RFID",
                "help": "Prikazano, ko je prebrana značka RFID/NFC."
              },
              "cmd_finger": {
                "label": "Skeniranje prsta",
                "help": "Prikazano, medtem ko bralnik prstnih odtisov čaka na prst."
              },
              "cmd_finger_ok": {
                "label": "Prst prepoznan",
                "help": "Prikazano, ko bralnik prstnih odtisov sporoči uspešno ujemanje."
              },
              "cmd_finger_fail": {
                "label": "Prst ni prepoznan",
                "help": "Prikazano, ko bralnik prstnih odtisov sporoči, da ujemanja ni."
              }
            }
          }
        },
        "types": {
          "relay": "Most RF-sprejemnika na ESP32, ki Home Assistant posreduje medpomnjene izbruhe 433 MHz.",
          "state_checker": "Plošča dejavnosti alarma na ESP32 z eno LED na senzor in skupnim zaslonom stanja.",
          "alarm_panel": "Alarmna plošča na ESP32 s tipkovnico in zaslonom ter izbirnimi gumbi, RC522 in bralnikom prstnih odtisov.",
          "credential_reader": "Samostojni bralnik NFC/prstnih odtisov na ESP32 z izbirno lokalno povratno informacijo o stanju."
        }
      }
    },
    "validation": {
      "required": "Obvezno",
      "invalid": "Neveljavno"
    },
    "dialogs": {
      "confirmDelete": "Potrdi brisanje",
      "confirm": "Potrdi"
    },
    "notifications": {
      "title": "Obvestila",
      "general": {
        "label": "Splošno",
        "shortcuts": {
          "title": "Bližnjice",
          "devices": {
            "title": "Naprave",
            "description": "Preglejte naprave za obvestila in vedenje preglasitve glasnosti.",
            "action": "Odpri naprave"
          },
          "groups": {
            "title": "Skupine",
            "description": "Ustvarjajte in vzdržujte skupine obvestil.",
            "action": "Odpri skupine"
          },
          "rules": {
            "title": "Pravila",
            "description": "Izberite, kdo prejme vsak dogodek alarma.",
            "action": "Odpri pravila"
          },
          "escalation": {
            "title": "Stopnjevanje",
            "description": "Obvestite dodatne cilje, če alarm ali dogodek SOS ostane nerešen.",
            "action": "Odpri stopnjevanje"
          },
          "reminder": {
            "title": "Opomnik",
            "description": "Nastavite opomnike za še vedno sprožen alarm.",
            "action": "Odpri opomnik"
          },
          "messageEditor": {
            "title": "Urejevalnik sporočil",
            "description": "Prilagodite besedilo obvestil po jeziku in dogodku.",
            "action": "Odpri urejevalnik sporočil"
          },
          "actionable": {
            "title": "Obvestila z dejanji",
            "description": "Dovolite zaupanja vrednim mobilnim obvestilom, da ponudijo varna dejanja alarma in SOS.",
            "action": "Odpri obvestila z dejanji"
          }
        }
      },
      "devices": {
        "label": "Naprave",
        "defaultMode": "Privzeti način obvestil",
        "defaultModeHelp": "Uporabljen za vsako vrsto obvestila brez lastnega načina na tej napravi, vključno z Alarm sprožen in Opomnik o še vedno sprožen alarm. Vedenje resnosti, ki ga nikoli niste spremenili, sledi temu načinu in ni nikoli glasnejše.",
        "severity": {
          "warning": "Opozorilo",
          "info": "Informacija",
          "critical": "Kritično",
          "emergency": "Nujno"
        },
        "severityBehavior": {
          "title": "Vedenje resnosti",
          "description": "Izberite, ali vsaka resnost pošilja tiha obvestila, z vibriranjem ali z zvokom.",
          "osWarning": "Operacijski sistemi telefonov lahko še vedno uporabijo lastna pravila zvoka in fokusa, razen če je preglasitev glasnosti omogočena.",
          "resetDefaults": "Ponastavi na privzeto"
        },
        "volumeOverride": {
          "title": "Preglasitev glasnosti",
          "description": "Za izbrane resnosti uporabi kritične vsebine obvestil, kadar je dejanski način Zvok.",
          "allow": "Dovoli preglasitev glasnosti/naprave",
          "severities": "Resnosti preglasitve",
          "profile": "Profil preglasitve",
          "profileCritical": "Kritično obvestilo",
          "profileAndroidAlarmStream": "Tok alarma Android",
          "profileIosCritical": "Kritično opozorilo iOS",
          "warning": "To omogočite samo za resnosti alarma, ki naj prebijejo običajno vedenje glasnosti naprave.",
          "test": "Pošlji preizkusno kritično obvestilo",
          "testSent": "Preizkusno obvestilo poslano.",
          "testFailed": "Preizkusno obvestilo ni uspelo.",
          "lastTest": "Podrobnosti zadnjega preizkusa",
          "effectiveMode": "Dejanski način",
          "overrideActive": "Preglasitev aktivna",
          "service": "Storitev",
          "payloadPreview": "Predogled vsebine",
          "platformUnknownChooseProfile": "Platforma ni zaznana. Za zanesljivo vedenje preglasitve ročno izberite Tok alarma Android ali Kritično opozorilo iOS."
        },
        "platform": {
          "title": "Platforma",
          "detected": "Zaznana platforma",
          "effective": "Dejanska platforma",
          "source": "Vir",
          "confidence": {
            "label": "Zanesljivost",
            "high": "Visoka",
            "medium": "Srednja",
            "low": "Nizka",
            "unknown": "Neznano"
          },
          "override": "Preglasitev platforme",
          "auto": "Samodejno zaznavanje",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Neznano / konservativno",
          "help": "Samodejno zaznavanje uporablja metapodatke mobilne aplikacije Home Assistant, kadar so na voljo. Če je zaznavanje napačno, ročno izberite Android ali iOS.",
          "detectedAndroidRecommendation": "Priporočen profil preglasitve: Tok alarma Android.",
          "detectedIosRecommendation": "Priporočen profil preglasitve: Kritično opozorilo iOS.",
          "unknownWarning": "Platforma ni zaznana. Za zanesljivo vedenje preglasitve ročno izberite Tok alarma Android ali Kritično opozorilo iOS.",
          "profileMismatchWarning": "Izbrani profil se ne ujema z zaznano platformo. RUBISE bo kljub temu upošteval vaš izrecni profil.",
          "sources": {
            "mobile_app_device_info": "Informacije o napravi mobilne aplikacije",
            "mobile_app_entities": "Entitete mobilne aplikacije",
            "service_name": "Ime storitve notify",
            "device_id": "ID naprave",
            "manual": "Ročna preglasitev",
            "auto": "Samodejno zaznavanje",
            "unknown": "Neznano"
          }
        },
        "defaultModeClarification": "Način, izbran za vrsto obvestila, vedno zmaga. Sicer obvestila o alarmu, zakasnitvi vstopa, vklopu in opomniku uporabljajo ta privzeti način, ne glede na resnost, ki jo nastavi način vklopa ali Urejevalnik sporočil. Pravila SOS in opozoril senzorjev uporabljajo spodnje vedenje resnosti.",
        "receipts": {
          "title": "Sledenje potrdil o prejemu Companion",
          "description": "Kadar je podprto, aplikacijo Home Assistant Companion prosi, da potrdi, da je telefon prejel to obvestilo. To ne dokazuje, da ga je uporabnik prebral.",
          "automatic": "Samodejno",
          "request": "Vedno zahtevaj",
          "disabled": "Onemogočeno"
        },
        "setupMoved": {
          "open": "Odpri naprave za obvestila",
          "enabled": "Omogočenih: {{count}}",
          "enabled_one": "Omogočen: {{count}}",
          "enabled_two": "Omogočena: {{count}}",
          "enabled_few": "Omogočeni: {{count}}",
          "removed": "Odstranjenih: {{count}}",
          "removed_one": "Odstranjen: {{count}}",
          "removed_two": "Odstranjena: {{count}}",
          "removed_few": "Odstranjeni: {{count}}",
          "total": "Aktivnih ciljev: {{count}}",
          "total_one": "Aktiven cilj: {{count}}",
          "total_two": "Aktivna cilja: {{count}}",
          "total_few": "Aktivni cilji: {{count}}",
          "title": "Nastavitev naprav za obvestila se je preselila",
          "help": "Skupine, pravila dogodkov, pravilniki stopnjevanja, predloge Urejevalnika sporočil in zgodovina obvestil ostanejo v Obvestilih.",
          "description": "Odkrivanje naprav, nastavitve dostave, preizkušanje, popravilo, varnost naprave Companion in odstranjevanje se zdaj upravljajo skupaj v Napravah."
        },
        "lockScreenPrivacy": {
          "full": "Pokaži vso vsebino",
          "title": "Zasebnost zaklenjenega zaslona",
          "hide_sensitive": "Skrij občutljive podrobnosti",
          "generic": "Pokaži splošno opozorilo alarma",
          "hide_names": "Skrij imena uporabnikov in senzorjev",
          "duress": "Obvestila o prisili vedno uporabljajo diskretno splošno opozorilo in nikoli ne razkrijejo dejanj ali predstavnosti.",
          "companionNote": "V aplikaciji Companion to besedilo nadomesti celotno opozorilo, ne le pogleda zaklenjenega zaslona, skrita opozorila pa nimajo gumbov ali slik. Kopija Companion telefona, ki je prešel na RUBISE, prav tako sledi strožji nastavitvi RUBISE.",
          "description": "Izberite, kaj sme aplikacija RUBISE razkriti, preden je telefon odklenjen. Merodajni nabiralnik obvestil je nespremenjen."
        },
        "alarmPresentation": {
          "title": "Opozorilo o sprožitvi alarma",
          "description": "Kako ta naprava prikaže sprožen alarm ali SOS. Opozorila prisile ostanejo vedno diskretna.",
          "defaultsPanel": "Alarmne plošče začnejo s celozaslonskim opozorilom in sireno alarma.",
          "defaultsPersonal": "Osebni telefoni začnejo z navadnim obvestilom.",
          "style": "Slog opozorila",
          "styles": {
            "notification": "Obvestilo",
            "full_screen": "Celozaslonsko, čez zaklenjen zaslon"
          },
          "sound": "Zvok",
          "sounds": {
            "default": "Enako kot nastavitve obvestil",
            "alarm": "Sirena alarma",
            "notification": "Zvok obvestila",
            "vibrate": "Samo vibriranje",
            "silent": "Tiho"
          },
          "persistent": "Obdrži, dokler ni obravnavano",
          "repeatSound": "Ponavljaj zvok, dokler ni odprto",
          "reset": "Uporabi privzeto"
        },
        "actionInput": {
          "title": "Gumbi alarma",
          "description": "Kako ta telefon potrdi Izklopi, Utišaj sireno in Lažni alarm iz obvestila. PIN alarma zadošča, tudi z zaklenjenega zaslona.",
          "noScreenLock": "Ta telefon nima zaklepa zaslona, zato se uporablja tipkovnica PIN, dokler ga ne nastavite.",
          "methods": {
            "device_unlock": "Odkleni ta telefon (brez PIN)",
            "pin_keypad": "Pojavno okno tipkovnice PIN",
            "pin_reply": "Vnesite PIN v obvestilu"
          }
        },
        "receives": {
          "title": "Kaj ta naprava prejema",
          "description": "Lastnik vsakega telefona jih lahko spremeni v aplikaciji RUBISE. Varnostnih opozoril in opozoril, ki jih označite kot vedno vklopljena, ni mogoče izklopiti.",
          "loadFailed": "Tega seznama ni bilo mogoče naložiti. Poskusite znova.",
          "skipOwnActions": "Preskoči moja lastna dejanja",
          "skipOwnActionsHelp": "Ne obveščaj te naprave, ko je sama vklopila ali izklopila alarm. Alarmi, SOS in napake vedno pridejo skozi.",
          "reasons": {
            "groups": "Iz {groups}",
            "direct": "Imenovano v pravilu",
            "sensorRules": "Iz pravil {rules}",
            "safety": "Vedno vklopljeno zaradi varnosti",
            "admin": "Vedno vklopljeno (nastavili ste vi)",
            "opt_in": "Ni poslano v njene skupine; lastnik ga lahko vklopi",
            "rule_off": "Izklopljeno v pravilih",
            "admins_only": "To lahko vklopijo samo skrbniki",
            "not_offered": "Ni ponujeno tej napravi"
          },
          "viaPerson": "kot {{name}}"
        },
        "phoneSettings": {
          "title": "Ta telefon uporablja lastne nastavitve obvestil",
          "upToDate": "Usklajeno s Home Assistant",
          "waiting": "Čakanje, da telefon sinhronizira najnovejše spremembe"
        }
      },
      "groupTab": "Skupine",
      "rules": "Pravila",
      "reminder": "Opomnik",
      "enableNotifications": "Omogoči obvestila",
      "enableNotificationsHelp": "Dovoli, da RUBISE Home Alarm pošilja obvestila na nastavljene cilje.",
      "noTargets": "Noben cilj obvestil ni nastavljen.",
      "silent": "Tiho",
      "vibrate": "Vibriranje",
      "sound": "Zvok",
      "sameAsNotificationMode": "Enako kot način obvestil",
      "customEventMeta": "Dogodek po meri: {{event}}",
      "notificationLanguage": "Jezik obvestil",
      "delivery": "Dostava",
      "deliveryHelp": "Ta cilj namesto mobilnih obvestil pošilja dogodke po meri.",
      "notificationMode": "Način obvestil",
      "notificationModeHelp": "Nadzira, kako ta naprava prejema obvestila.",
      "escalation": "Stopnjevanje",
      "escalationHelp": "Ponavljaj obvestila, dokler alarm ostaja aktiven.",
      "repeatInterval": "Interval ponavljanja (sekunde)",
      "maxRepeats": "Največ ponovitev",
      "maxRepeatsHelp": "0 = ponavljaj, dokler alarm ni več aktiven.",
      "escalationOverride": "Način stopnjevanja",
      "virtualAllHelp": "Navidezna skupina, ki vsebuje vsako omogočeno napravo za obvestila.",
      "builtInGroupHelp": "Vgrajena skupina, ki jo upravlja RUBISE Home Alarm.",
      "customGroupHelp": "Skupina ciljev obvestil po meri.",
      "noDevices": "Ni naprav.",
      "noEnabledDevices": "Ni omogočenih naprav.",
      "customGroups": "Skupine po meri",
      "customGroupsHelp": "Ustvarite ponovno uporabne skupine obvestil za pravila.",
      "addGroup": "Dodaj skupino",
      "editGroup": "Uredi skupino",
      "addNotificationGroup": "Dodaj skupino obvestil",
      "groupName": "Ime skupine",
      "groupNameRequired": "Ime skupine je obvezno.",
      "internalKey": "Notranji ključ",
      "builtInFixedKey": "Ta vgrajena skupina uporablja fiksen ključ.",
      "members": "Člani",
      "noTargetsConfigured": "Ni nastavljenih ciljev.",
      "nobody": "Nihče",
      "ruleHelp": "Izberite, katere skupine ali naprave prejmejo posamezno vrsto dogodka.",
      "disabled": "onemogočeno",
      "enabled": "omogočeno",
      "notifyGroups": "Obvesti skupine",
      "stillTriggeredReminder": "Opomnik o dejavnosti še vedno sprožen alarm",
      "stillTriggeredReminderHelp": "Po premoru pošlje opomnik, dokler alarm ostane sprožen. Zahtevo po novi dejavnosti senzorja pustite vklopljeno za opomnike, vezane na dejavnost, ali jo izklopite za opomnike s časovnikom.",
      "requireNewSensorEvent": "Zahtevaj novo dejavnost senzorja",
      "requireNewSensorEventHelp": "Ko je omogočeno, se opomniki pošljejo šele po novi dejavnosti senzorja po premoru. To izklopite, da se opomniki na podlagi časovnika pošiljajo, medtem ko alarm ostane sprožen.",
      "useWatchdogDelay": "Uporabi časovno omejitev sprožitve kot premor",
      "useWatchdogDelayHelp": "Za premor opomnika o dejavnosti uporabite časovno omejitev sprožitve vklopljenega načina.",
      "customDelay": "Premor opomnika o dejavnosti (sekunde)",
      "eventTypes": {
        "alarm_triggered": "Alarm sprožen",
        "alarm_armed": "Alarm vklopljen",
        "alarm_disarmed": "Alarm izklopljen",
        "failed_pin": "Napačen PIN",
        "locked_out": "Račun zaklenjen",
        "sensor_anomaly": "Anomalija senzorja",
        "sos_triggered": "SOS / prisila",
        "entry_delay_started": "Zakasnitev vstopa začeta",
        "alarm_still_triggered_reminder": "Alarm je še vedno sprožen (opomnik)",
        "sensor_offline": "Senzor brez povezave",
        "sensor_battery_low": "Šibka baterija senzorja",
        "sensor_tamper": "Senzor sabotiran",
        "sensor_alert": "Opozorila senzorjev",
        "armed_with_open_sensors": "Vklopljeno z odprtimi senzorji"
      },
      "groups": {
        "builtin": {
          "all": "Vse naprave",
          "securityAdmin": "Varnostni skrbnik"
        }
      },
      "notifyGroupsLabel": "Obvesti skupine",
      "modes": {
        "silent": "Tiho",
        "vibrate": "Vibriranje",
        "sound": "Zvok"
      },
      "messageEditor": {
        "title": "Urejevalnik sporočil",
        "description": "Prilagodite naslove in sporočila obvestil. Predloge je mogoče preglasiti globalno po jeziku ali za določeno napravo za obvestila. Če je predloga po meri neveljavna, RUBISE preide na varne privzete vrednosti, tako da obvestila nikoli niso blokirana.",
        "enableCustomTemplates": "Omogoči predloge sporočil po meri",
        "enableCustomTemplatesHelp": "Ko je onemogočeno, RUBISE za vsako obvestilo uporablja vgrajene privzete vrednosti jezika.",
        "language": {
          "label": "Jezik",
          "devicesUsing": "Ta jezik obvestil uporablja naprav: {count}.",
          "impact": "Spremembe tukaj vplivajo na naprav: {count}, razen če imajo lastno preglasitev naprave."
        },
        "eventType": {
          "label": "Vrsta dogodka",
          "defaultDescription": "Predloga za ta dogodek obvestila."
        },
        "editor": "Predloga",
        "titleField": "Naslov",
        "messageField": "Sporočilo",
        "subtitleField": "Podnaslov",
        "imageField": "Slika obvestila",
        "imageHelp": "Neobvezna pot Home Assistant, ki se začne z /api/ ali /local/. RUBISE prenese eno sliko neposredno s prijavljenim računom; preusmeritve, nepodprte vrste in datoteke, večje od 2 MB, so zavrnjene.",
        "imagePreview": "Slika: {path}",
        "advancedActions": "Neobvezne oznake dejanj",
        "primaryAction": "Oznaka primarnega dejanja",
        "secondaryAction": "Oznaka sekundarnega dejanja",
        "actionLabelsHelp": "Oznake dejanj so shranjene za podprte platforme obvestil. Pustite prazno, da podedujete privzete.",
        "placeholders": {
          "title": "Razpoložljivi označevalci mest",
          "description": "Kliknite označevalec mesta, da ga kopirate. Dovoljeni so samo navedeni označevalci mest; neznani ali nevarni se med preverjanjem zavrnejo. Za besedilo, prijazno prejemniku, uporabite označevalce prevedenih oznak, kot so {mode_label}, {alarm_state_label} in {severity_label}.",
          "translatedLabels": "Prevedene oznake",
          "translatedLabelsHelp": "Uporabite jih za stanja alarma, načine, resnost, vrste senzorjev, vire, dejanja, rezultate in razloge v izbranem jeziku obvestil.",
          "namesAndIds": "Imena in ID-ji",
          "namesAndIdsHelp": "Imena in identifikatorji iz dogodka, kot so podrobnosti senzorja, cone, uporabnika, dogodka, pravila ali urnika.",
          "timing": "Čas",
          "timingHelp": "Berljivi označevalci časa, kot sta {duration_text} in {remaining_text}, so lokalizirani za izbrani jezik obvestil.",
          "rawAdvanced": "Neobdelane napredne vrednosti",
          "rawAdvancedHelp": "Neobdelani označevalci mest so lahko uporabni za diagnostiko ali zunanje avtomatizacije, vendar lahko prikažejo shranjene ID-je, kot je armed_home.",
          "other": "Drugi označevalci mest",
          "otherHelp": "Dodatne varne vrednosti, ki jih podpira ta dogodek obvestila."
        },
        "preview": {
          "title": "Predogled",
          "action": "Predogled sporočila",
          "ok": "Predogled v redu",
          "invalid": "Neveljavna predloga"
        },
        "defaultPreview": "Privzeto za jezik",
        "customPreview": "Predogled po meri",
        "resetEvent": "Ponastavi dogodek",
        "resetLanguage": "Ponastavi jezik",
        "resetAll": "Ponastavi vse predloge",
        "sendTest": "Pošlji preizkus",
        "testTarget": "Cilj preizkusa",
        "selectTarget": "Izberite napravo ali skupino",
        "testHelp": "Pošlje preizkusno obvestilo z vzorčnimi podatki dogodka. Usmerjanje in vedenje resnosti ostaneta nespremenjena.",
        "testSent": "Preizkusno obvestilo poslano.",
        "saved": "Predloga obvestila shranjena.",
        "futureReady": "Ta vrsta dogodka je na voljo za predloge, vendar je trenutni postopek morda še ne oddaja.",
        "emergencyWarning": "Sporočila SOS, Prisila in sprožen alarm so nujna sporočila. Naj bodo jasna in prepoznavna.",
        "fallback": {
          "custom": "Uporaba predloge po meri",
          "languageDefault": "Uporaba privzetega za jezik",
          "englishDefault": "Uporaba angleškega privzetega",
          "hardcoded": "Uporaba nujne rezerve"
        },
        "validation": {
          "empty_required": "To polje je obvezno za ta nujni dogodek",
          "unsupported_syntax": "Podprti so samo preprosti označevalci mest {name}. Oklepaji, zavite zagrade, | in ; niso dovoljeni.",
          "invalid_media_path": "Uporabite varno pot slike Home Assistant /api/ ali /local/",
          "media_placeholders_not_supported": "Poti slik ne smejo vsebovati označevalcev mest",
          "unknown_placeholder": "Neznan označevalec mesta",
          "sensitive_placeholder": "Občutljivi označevalci mest niso dovoljeni",
          "too_long": "Besedilo je predolgo",
          "missing_recommended_placeholder": "Priporočeni označevalec mesta manjka",
          "critical_terms_missing": "Nujne predloge morajo jasno omeniti vrsto nujnega primera",
          "target_required": "Izberite cilj preizkusa",
          "save_failed": "Shranjevanje ni uspelo",
          "preview_failed": "Predogled ni uspel",
          "test_failed": "Preizkus ni uspel",
          "invalid": "Neveljavna predloga",
          "errorTitle": "Napaka predloge",
          "raw_duration_seconds": "To uporablja neobdelane sekunde. Za bolj naravno obvestilo uporabite {duration_text} ali {remaining_text}.",
          "raw_enum_placeholder": "Ta označevalec mesta vstavi notranjo vrednost. Za prevedeno besedilo obvestila uporabite ustrezen označevalec mesta *_label."
        },
        "importExport": "Uvoz / izvoz",
        "importExportHelp": "Izvozi samo preglasitve po meri. Uvozi so pred zamenjavo trenutnih preglasitev preverjeni.",
        "exportTemplates": "Izvozi predloge",
        "importTemplates": "Uvozi predloge",
        "importJson": "JSON predloge",
        "importInvalidJson": "Uvoz predlog mora biti veljaven JSON.",
        "importFailed": "Uvoz predlog ni uspel.",
        "importSucceeded": "Uvoz predlog končan.",
        "loadFailed": "Predlog obvestil ni bilo mogoče naložiti.",
        "updateFailed": "Predlog obvestil ni bilo mogoče posodobiti.",
        "resetFailed": "Predlog obvestil ni bilo mogoče ponastaviti.",
        "exportFailed": "Izvoz predlog ni uspel.",
        "scope": {
          "label": "Obseg urejanja",
          "language": "Jezik",
          "device": "Naprava"
        },
        "device": {
          "label": "Naprava",
          "fallback": "Jezik naprave: {language}. Rezerva: preglasitev naprave, nato preglasitev jezika, nato privzeta vrednost jezika, nato angleška privzeta vrednost.",
          "inheritsLanguage": "Ta naprava trenutno podeduje predlogo po meri za {language}, dokler ne shranite preglasitve naprave."
        },
        "titleTemplate": {
          "label": "Predloga naslova"
        },
        "bodyTemplate": {
          "label": "Predloga sporočila"
        },
        "resetDevice": "Ponastavi napravo",
        "fallbackChain": "Preglasitev naprave -> preglasitev jezika -> privzeto za jezik -> angleško privzeto -> nujna rezerva",
        "statusHelp": "Izbrana predloga samodejno sledi verigi rezerv. Neveljavno besedilo po meri se ob dostavi prezre.",
        "actions": {
          "save": "Shrani preglasitev",
          "reset": "Ponastavi na privzeto",
          "test": "Pošlji preizkusno obvestilo",
          "import": "Uvozi predloge",
          "export": "Izvozi predloge",
          "saveLanguageOverride": "Shrani preglasitev jezika",
          "saveDeviceOverride": "Shrani preglasitev naprave",
          "resetThisEvent": "Ponastavi ta dogodek",
          "resetSelectedLanguage": "Ponastavi izbrani jezik",
          "resetSelectedDevice": "Ponastavi izbrano napravo",
          "resetAllCustomTemplates": "Ponastavi vse predloge po meri"
        },
        "status": {
          "usingDefault": "Uporaba privzetega",
          "languageOverride": "Preglasitev jezika po meri aktivna",
          "deviceOverride": "Preglasitev naprave po meri aktivna",
          "deviceAndLanguageOverride": "Preglasitev naprave aktivna; obstaja tudi preglasitev jezika",
          "inheritsLanguageOverride": "Podedovanje preglasitve jezika",
          "invalidIgnored": "Neveljavna preglasitev prezrta",
          "unsavedChanges": "Neshranjene spremembe",
          "languageOverrideActive": "Preglasitev jezika po meri aktivna",
          "deviceOverrideActive": "Preglasitev naprave po meri aktivna",
          "languageOverrideAvailable": "Preglasitev jezika na voljo"
        },
        "errors": {
          "unknownPlaceholder": "Neznan označevalec mesta",
          "noDevices": "Še ni nastavljenih naprav za obvestila. Pred ustvarjanjem preglasitev sporočil za posamezne naprave dodajte napravo za obvestila.",
          "saveFailed": "Shranjevanje ni uspelo",
          "previewFailed": "Predogled ni uspel"
        },
        "confirmReset": {
          "title": "Naj ponastavim predlogo obvestila?",
          "body": "Naj to preglasitev ponastavim na podedovano privzeto? Dostava se bo nadaljevala po verigi rezerv.",
          "allBody": "Naj ponastavim vse predloge obvestil po meri? Vgrajene privzete vrednosti jezika se ohranijo."
        },
        "mode": {
          "languageTemplates": "Predloge jezika",
          "deviceTemplates": "Predloge naprave"
        },
        "languageList": {
          "title": "Predloge jezika",
          "deviceCount": "Naprav: {count}",
          "customCount": "Predlog po meri: {count}",
          "usingDefaults": "Uporaba privzetih"
        },
        "deviceList": {
          "title": "Predloge naprave",
          "customCount": "Preglasitev naprave: {count}",
          "usingInherited": "Uporaba predlog jezika/privzetih"
        },
        "inheritedPreview": "Podedovana rezerva",
        "devicePreview": "Predogled po meri za napravo",
        "resetOptions": "Možnosti ponastavitve",
        "resetOptionsHelp": "Dejanja ponastavitve odstranijo samo preglasitve po meri. Vgrajene privzete vrednosti in revizijsko varno vedenje rezerve ostanejo na voljo.",
        "fallbackOrder": {
          "title": "Vrstni red rezerv",
          "view": "Poglej vrstni red rezerv",
          "deviceOverride": "Preglasitev naprave",
          "languageOverride": "Preglasitev jezika",
          "languageDefault": "Privzeto za jezik",
          "englishDefault": "Angleško privzeto",
          "emergencyFallback": "Nujna rezerva"
        },
        "warnings": {
          "title": "Opozorilo predloge",
          "saveAnyway": "Vseeno shrani",
          "ignoreForTemplate": "Prezri za to predlogo",
          "insertPlaceholder": "Vstavi {placeholder}",
          "missingPlaceholder": {
            "title": "Priporočeni označevalec mesta manjka: {placeholder}",
            "description": "Ta označevalec mesta vstavi prevedeno stanje alarma ali vrednost dogodka RUBISE, kot so Sprožen, Vklopljeno – doma ali Izklopljeno. Prejemnikom lahko pomaga razumeti, kaj je povzročilo obvestilo, vendar ga lahko izpustite, če je vaše besedilo po meri jasnejše."
          },
          "emergencyClarity": {
            "title": "Opozorilo o jasnosti nujnega primera",
            "description": "To obvestilo se uporablja za SOS, prisilo, paniko ali nujne primere. Prejemniku jasno povejte vrsto nujnega primera. Uporabite lahko {incident_type}, {source}, {time} ali lastno jasno besedilo v tem jeziku."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} prikaže shranjeno vrednost, ne prevedenega besedila",
            "description": "To vstavi notranjo vrednost, kot je armed_home. Uporabite {replacement}, kadar naj prejemniki vidijo besedilo v jeziku svojih obvestil."
          }
        },
        "stateLabels": {
          "title": "Oznake stanj",
          "description": "{alarm_state_label}, {mode_label} in {severity_label} uporabljajo prevedene oznake RUBISE za izbrani jezik obvestil. Neobdelani označevalci mest, kot je {mode}, ostanejo na voljo za napredne ali diagnostične predloge.",
          "triggered": "Sprožen",
          "armedHome": "Vklopljeno – doma",
          "armedAway": "Vklopljeno – odsoten",
          "disarmed": "Izklopljeno",
          "pending": "Čaka",
          "sosTriggered": "SOS / Prisila sprožena",
          "sosCleared": "SOS / Prisila zaključena"
        },
        "unsaved": {
          "title": "Neshranjene spremembe predloge",
          "body": "Imate neshranjene spremembe predloge. Shranite jih, jih zavrzite ali prekličite, da nadaljujete z urejanjem.",
          "save": "Shrani",
          "discard": "Zavrzi",
          "cancel": "Prekliči"
        },
        "actionLabels": {
          "acknowledge": "Potrdi",
          "arm": "Vklopi",
          "arm_now": "Vklopi zdaj",
          "clear": "Zaključi",
          "clear_with_pin": "Zaključi s PIN",
          "disarm": "Izklopi",
          "disarm_with_pin": "Izklopi s PIN",
          "false_alarm": "Lažni alarm",
          "false_alarm_with_pin": "Lažni alarm (PIN)",
          "open": "Dejanje odpiranja",
          "open_rubise": "Odpri RUBISE",
          "silence": "Dejanje utišanja",
          "silence_siren": "Utišaj sireno",
          "silence_siren_with_pin": "Utišaj sireno (PIN)"
        },
        "delivery": {
          "title": "Vedenje dostave",
          "description": "Izberite, kako je ta dogodek dostavljen. To nadzira tiho, vibriranje, zvok in preglasitev glasnosti, ne besedila sporočila.",
          "resolved": "Razrešena dostava: {behavior} iz {source}.",
          "preview": "Dostava: {behavior} iz {source}.",
          "guideTitle": "Vodnik po vedenju dostave",
          "guide": "Privzeto za dogodek ohrani priporočeno vedenje RUBISE za izbrano vrsto obvestila. Privzeto naprave uporablja privzeti način Tiho, Vibriranje ali Zvok vsake ciljne naprave. Možnosti resnosti uporabljajo tabelo vedenja resnosti te naprave in lahko uporabijo preglasitev glasnosti, če naprava to dovoli.",
          "options": {
            "inherit": "Uporabi privzeto za dogodek",
            "device_default": "Uporabi privzeti način naprave",
            "info": "Informacija",
            "warning": "Opozorilo",
            "critical": "Kritično",
            "emergency": "Nujno",
            "rule_severity": "Uporabi resnost pravila"
          },
          "optionDescriptions": {
            "inherit": "Uporabi privzeto vedenje dostave RUBISE za to vrsto dogodka.",
            "device_default": "Uporabi privzeti način obvestil vsake ciljne naprave. To je običajna pot življenjskega cikla alarma.",
            "info": "Dostavi kot Informacija z vedenjem resnosti Informacija vsake naprave.",
            "warning": "Dostavi kot Opozorilo z vedenjem resnosti Opozorilo vsake naprave.",
            "critical": "Dostavi kot Kritično z vedenjem resnosti Kritično vsake naprave.",
            "emergency": "Dostavi kot Nujno z vedenjem resnosti Nujno vsake naprave.",
            "rule_severity": "Uporabi resnost, ki jo nosi pravilo opozorila senzorja ali kontekst dogodka."
          },
          "sources": {
            "runtime_override": "preglasitev predogleda",
            "device_override": "preglasitev naprave",
            "language_override": "preglasitev jezika",
            "event_default": "privzeto za dogodek",
            "safe_fallback": "varna rezerva"
          },
          "testResult": "Zadnji preizkus je uporabil {behavior} iz {source}. Dejanski način: {mode}. Preglasitev glasnosti: {override}.",
          "ruleSeverityUnavailable": "Resnost pravila je prikazana samo za vrste obvestil, ki nosijo resnost pravila ali dogodka, kot so Opozorila senzorjev.",
          "recommendations": {
            "general": "Uporabite privzeto za dogodek, razen če ta dogodek potrebuje namerno preglasitev dostave.",
            "alarm": "Priporočeno za dogodke življenjskega cikla alarma: Uporabi privzeti način naprave, tako da obvestila, povezana z alarmom, sledijo privzetemu načinu obvestil vsake naprave.",
            "sos": "Priporočeno za dogodke SOS / Prisila: resnost Nujno, razen če pravilnik tihe prisile namerno ohranja dostavo tiho.",
            "sensorAlert": "Priporočeno za Opozorila senzorjev: Uporabi resnost pravila, tako da vsako pravilo opozorila odloči, ali je obvestilo informacija, opozorilo, kritično ali nujno."
          },
          "selected": "Izbrano: {behavior}",
          "useEventDefaultWithValue": "Uporabi privzeto za dogodek · {behavior}",
          "useInheritedWithValue": "Uporabi podedovano vedenje · {behavior} iz {source}",
          "fromSource": "{behavior} iz {source}",
          "effective": "Dejansko: {behavior}",
          "sourceLabel": "Vir: {source}",
          "behavior": {
            "inherit": "Podedovano vedenje",
            "device_default": "Privzeti način naprave",
            "info": "Informacija",
            "warning": "Opozorilo",
            "critical": "Kritično",
            "emergency": "Nujno",
            "rule_severity": "Resnost pravila"
          },
          "source": {
            "runtime_override": "Preglasitev predogleda",
            "device_override": "Preglasitev naprave",
            "language_override": "Preglasitev jezika",
            "event_default": "Privzeto za dogodek",
            "rule_severity": "Pravilo opozorila senzorja",
            "safe_fallback": "Varna rezerva",
            "invalid_fallback": "Neveljavna rezerva",
            "languageOverrideNamed": "Preglasitev jezika {language}",
            "deviceOverrideNamed": "Preglasitev naprave {device}"
          },
          "receipts": {
            "title": "Potrditev prejema Companion",
            "description": "Aplikacijo Home Assistant Companion prosi, da potrdi, da je to obvestilo doseglo mobilno napravo. Nepodprti cilji se še vedno prikažejo samo kot sprejeti v Home Assistant.",
            "inherit": "Uporabi nastavitve naprave in zgodovine",
            "request": "Zahtevaj potrditev prejema",
            "disabled": "Ne zahtevaj potrdil o prejemu"
          },
          "modeSeverityInheritance": "Za Alarm sprožen in Opomnik o še vedno sprožen alarm Podeduj uporabi resnost vklopljenega načina, zajeto ob začetku dogodka. Izrecna izbira v Urejevalniku sporočil ima prednost; izrecna izbira Privzeto naprave obide resnost načina."
        },
        "testFailed": "Preizkusnega obvestila ni bilo mogoče poslati.",
        "rubise": {
          "deviceDeliveryNote": "Ta telefon uporablja aplikacijo RUBISE. Naslov, besedilo in oznake gumbov so prikazani tako, kot jih napišete. Resnost izbira samo med kritično in izredno; zvok, vibriranje in preglasitev glasnosti veljajo samo za telefone z aplikacijo Companion.",
          "companionBehavior": "Sledi izbranemu obnašanju: zvok, vibriranje, kanal obvestil in preglasitev glasnosti, kjer naprava to dovoljuje.",
          "appBehavior": "Prikaže vaš naslov, besedilo in gumbe. Alarmna obvestila, obvestila SOS in obvestila o prisili vedno uporabljajo alarmni kanal, resnost izbira med kritično in izredno, prisila pa ostane tiha. Lastne nastavitve obvestil telefona lahko naredijo opozorila manj opazna.",
          "lengthHint": "Pri pošiljanju prek oblaka telefoni z aplikacijo RUBISE prikažejo do 128 bajtov naslova in 512 bajtov besedila.",
          "actionLengthHint": "Pri pošiljanju prek oblaka telefoni z aplikacijo RUBISE prikažejo do 40 znakov na oznako gumba.",
          "titleCut": "Ta naslov je daljši od 128 bajtov in bo pri pošiljanju prek oblaka skrajšan.",
          "bodyCut": "To besedilo je daljše od 512 bajtov in bo pri pošiljanju prek oblaka skrajšano.",
          "speechNote": "Izgovorjena opozorila, ki ne smejo izgovoriti imen, uporabijo vaše besedilo samo, če ne vsebuje označb mesta za osebo, senzor ali cono. Sicer uporabijo privzeto formulacijo.",
          "lockScreenNote": "Če telefon na zaklenjenem zaslonu skrije podrobnosti obvestil, aplikacija RUBISE tam namesto tega sporočila prikaže svoje splošno besedilo.",
          "previewTitle": "Predogled aplikacije RUBISE: {{device}}",
          "previewSeverity": "Prikazano kot: {{severity}}",
          "severity": {
            "emergency": "Izredno (alarmni kanal)",
            "critical": "Kritično (alarmni kanal)",
            "high": "Visoka prioriteta",
            "app_default": "Privzeto za aplikacijo"
          }
        },
        "textFallback": "Če nima lastnega besedila, ta dogodek uporabi vaše besedilo za »{{event}}«."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm sprožen",
        "alarmDisarmed": "Alarm izklopljen",
        "alarmArmed": "Alarm vklopljen",
        "alarmArmedHome": "Vklopi – doma",
        "alarmArmedAway": "Vklopi – odsoten",
        "alarmArmedNight": "Vklopi – ponoči",
        "alarmArmedVacation": "Vklopi – dopust",
        "alarmArmedCustomBypass": "Vklopi – prilagojena izključitev",
        "alarmPending": "Alarm čaka",
        "entryDelay": "Zakasnitev vstopa",
        "exitDelay": "Zakasnitev izhoda",
        "invalidPin": "Neveljaven PIN",
        "failedPin": "Napačen PIN",
        "pinLockout": "Zaklep PIN",
        "lockedOut": "Sistemski zaklep",
        "sensorAlert": "Opozorilo senzorja",
        "zoneAlert": "Opozorilo cone",
        "sosIncidentCreated": "Dogodek SOS ustvarjen",
        "sosIncidentCleared": "Dogodek SOS zaključen",
        "duressIncidentCreated": "Dogodek prisile ustvarjen",
        "duressIncidentCleared": "Dogodek prisile zaključen",
        "sosTriggered": "SOS / Prisila sprožena",
        "reminderAlarmActive": "Opomnik: alarm je še vedno aktiven",
        "alarmStillActive": "Alarm je še vedno aktiven",
        "reminderSensorOpen": "Opomnik: senzor je še vedno odprt",
        "sensorAnomaly": "Anomalija senzorja",
        "rfBridgeSensorEvent": "Dogodek senzorja RF Bridge",
        "rfBridgeWarning": "Opozorilo RF Bridge",
        "esphomePanelCommandResult": "Rezultat ukaza plošče ESPHome",
        "vacationScheduleRun": "Izvedba urnika dopusta",
        "alarmSchedulerRun": "Izvedba načrtovalnika alarma",
        "actionScheduleRun": "Izvedba urnika dejanj",
        "alarmEscalation": "Stopnjevanje alarma",
        "sosEscalation": "Stopnjevanje SOS",
        "duressEscalation": "Stopnjevanje prisile",
        "alarmTriggeredActionable": "Alarm sprožen z dejanji",
        "sosIncidentCreatedActionable": "Dogodek SOS ustvarjen z dejanji",
        "duressIncidentCreatedActionable": "Dogodek prisile ustvarjen z dejanji",
        "notificationActionResult": "Rezultat dejanja obvestila",
        "alarmActionDisarmAccepted": "Izklop alarma sprejet",
        "alarmActionDisarmRejected": "Izklop alarma zavrnjen",
        "sosActionClearAccepted": "Zaključitev SOS sprejeta",
        "sosActionClearRejected": "Zaključitev SOS zavrnjena",
        "sosActionAcknowledgeAccepted": "Potrditev SOS sprejeta",
        "sosActionAcknowledgeRejected": "Potrditev SOS zavrnjena",
        "notificationActionExpired": "Dejanje obvestila poteklo",
        "notificationActionNoLongerApplies": "Dejanje obvestila se ne uporablja več",
        "alarmStillTriggeredReminder": "Opomnik: alarm je še vedno sprožen",
        "alarmStillTriggeredReminderActionable": "Opomnik: alarm je še vedno sprožen, z dejanji",
        "sosStillActiveReminder": "Opomnik: SOS je še vedno aktiven",
        "sosStillActiveReminderActionable": "Opomnik: SOS je še vedno aktiven, z dejanji",
        "duressStillActiveReminder": "Opomnik: prisila je še vedno aktivna",
        "duressStillActiveReminderActionable": "Opomnik: prisila je še vedno aktivna, z dejanji",
        "entryDelayStarted": "Zakasnitev vstopa začeta",
        "entryDelayStartedActionable": "Zakasnitev vstopa začeta z dejanji",
        "entryDelayActionDisarmAccepted": "Izklop v zakasnitvi vstopa sprejet",
        "entryDelayActionDisarmRejected": "Izklop v zakasnitvi vstopa zavrnjen",
        "phoneDepartureQuickArmPrompt": "Poziv Hitrega vklopa ob odhodu telefona",
        "smartArmConfirmation": "Potrditev pametnega vklopa",
        "phoneDepartureArmSuccess": "Vklop ob odhodu telefona uspešna",
        "phoneDepartureArmBlocked": "Vklop ob odhodu telefona blokiran",
        "phoneDepartureArmFailed": "Vklop ob odhodu telefona ni uspel",
        "phoneDepartureArmSkipped": "Vklop ob odhodu telefona preskočen",
        "armRequestAlreadyArmed": "Zahteva za vklop: že vklopljeno",
        "sensorTamper": "Sabotaža senzorja",
        "sensorOffline": "Senzor brez povezave",
        "sensorBatteryLow": "Šibka baterija senzorja",
        "alarmActionSilenceAccepted": "Utišanje sirene sprejeto",
        "alarmActionSilenceRejected": "Utišanje sirene zavrnjeno",
        "armedWithOpenSensors": "Vklopljeno z odprtimi senzorji",
        "userAbsenceStarted": "Odsotnost začeta",
        "userAbsenceEnded": "Odsotnost končana",
        "tagUsed": "Uporabljena oznaka"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Pošlje se, ko alarm preide v sprožen stan.",
        "alarm_disarmed": "Pošlje se, ko je alarm izklopljen.",
        "alarm_armed": "Pošlje se, ko je alarm vklopljen.",
        "alarm_armed_home": "Pošlje se, ko je vklopljen način Doma.",
        "alarm_armed_away": "Pošlje se, ko je vklopljen način Odsoten.",
        "alarm_armed_night": "Pošlje se, ko je vklopljen način Noč.",
        "alarm_armed_vacation": "Pošlje se, ko je vklopljen način Dopust.",
        "alarm_armed_custom_bypass": "Pošlje se, ko je vklopljen način Prilagojena izključitev.",
        "alarm_pending": "Pošlje se med zakasnitvijo vstopa ali izhoda.",
        "entry_delay": "Pošlje se, ko se začne zakasnitev vstopa.",
        "exit_delay": "Pošlje se, ko se začne zakasnitev izhoda.",
        "invalid_pin": "Pošlje se, ko je vnesen neveljaven PIN.",
        "failed_pin": "Pošlje se, ko poskus PIN ne uspe.",
        "pin_lockout": "Pošlje se, ko je zaklep PIN aktiven.",
        "locked_out": "Pošlje se, ko je sistem zaklenjen.",
        "sensor_alert": "Pošlje se, ko se sproži pravilo opozorila senzorja.",
        "zone_alert": "Pošlje se, ko se sproži pravilo opozorila cone.",
        "sos_incident_created": "Pošlje se, ko je ustvarjen nujni dogodek SOS.",
        "sos_incident_cleared": "Pošlje se, ko je dogodek SOS zaključen.",
        "duress_incident_created": "Pošlje se, ko je uporabljen PIN za prisilo ali vir prisile.",
        "duress_incident_cleared": "Pošlje se, ko je dogodek prisile zaključen.",
        "sos_triggered": "Pošlje se, ko se sproži SOS ali prisila.",
        "reminder_alarm_active": "Pošlje se, ko je alarm še vedno aktiven in so opomniki omogočeni.",
        "alarm_still_active": "Pošlje se, medtem ko alarm ostaja aktiven.",
        "reminder_sensor_open": "Pošlje se, ko spremljani senzor ostane odprt.",
        "sensor_anomaly": "Pošlje se, ko RUBISE sporoči anomalijo senzorja.",
        "rf_bridge_sensor_event": "Pošlje se za obvestila o dejavnosti senzorjev RF Bridge.",
        "rf_bridge_warning": "Pošlje se za obvestila z opozorili RF Bridge.",
        "esphome_panel_command_result": "Pošlje se, ko ukaz plošče ESPHome sporoči rezultat.",
        "vacation_schedule_run": "Pošlje se, ko se izvede urnik dopusta.",
        "alarm_scheduler_run": "Pošlje se, ko se izvede urnik alarma.",
        "action_schedule_run": "Pošlje se, ko se izvede urnik dejanj.",
        "alarm_escalation": "Pošlje se, ko se sproži stopnjevanje alarma, potem ko alarm ostane sprožen.",
        "sos_escalation": "Pošlje se, ko se sproži stopnjevanje SOS, potem ko dogodek ostane aktiven.",
        "duress_escalation": "Pošlje se, ko se sproži stopnjevanje prisile, potem ko dogodek prisile ostane aktiven.",
        "alarm_triggered_actionable": "Pošlje se, ko alarm preide v sprožen stan in so omogočeni gumbi z dejanji.",
        "sos_incident_created_actionable": "Pošlje se, ko je ustvarjen nujni dogodek SOS in so omogočeni gumbi z dejanji.",
        "duress_incident_created_actionable": "Pošlje se, ko je ustvarjen dogodek prisile in so omogočeni gumbi z dejanji.",
        "notification_action_result": "Pošlje se, ko je dejanje obvestila sprejeto ali zavrnjeno.",
        "alarm_action_disarm_accepted": "Pošlje se napravi, ki je izvedla dejanje, ko je izklop iz obvestila uspešna.",
        "alarm_action_disarm_rejected": "Pošlje se napravi, ki je izvedla dejanje, ko je izklop iz obvestila zavrnjen.",
        "sos_action_clear_accepted": "Pošlje se napravi, ki je izvedla dejanje, ko je zaključitev SOS uspešna.",
        "sos_action_clear_rejected": "Pošlje se napravi, ki je izvedla dejanje, ko je zaključitev SOS zavrnjena.",
        "sos_action_acknowledge_accepted": "Pošlje se napravi, ki je izvedla dejanje, ko je potrditev SOS uspešna.",
        "sos_action_acknowledge_rejected": "Pošlje se napravi, ki je izvedla dejanje, ko je potrditev SOS zavrnjena.",
        "notification_action_expired": "Pošlje se, ko je poteklo dejanje obvestila brez PIN.",
        "notification_action_no_longer_applies": "Pošlje se, ko se dejanje obvestila ne ujema več s trenutnim stanjem alarma ali dogodka.",
        "alarm_still_triggered_reminder": "Pošlje se, ko alarm ostane sprožen in so obvestila opomnikov omogočena.",
        "alarm_still_triggered_reminder_actionable": "Pošlje se, ko alarm ostane sprožen in obvestila opomnikov vključujejo gumbe z dejanji.",
        "sos_still_active_reminder": "Pošlje se, ko dogodek SOS ostane aktiven in so obvestila opomnikov omogočena.",
        "sos_still_active_reminder_actionable": "Pošlje se, ko dogodek SOS ostane aktiven in obvestila opomnikov vključujejo gumbe z dejanji.",
        "duress_still_active_reminder": "Pošlje se, ko dogodek prisile ostane aktiven in so obvestila opomnikov omogočena.",
        "duress_still_active_reminder_actionable": "Pošlje se, ko dogodek prisile ostane aktiven in obvestila opomnikov vključujejo gumbe z dejanji.",
        "entry_delay_started": "Pošlje se, ko zaščiten senzor sproži zakasnitev vstopa, preden se alarm popolnoma sproži.",
        "entry_delay_started_actionable": "Pošlje se, ko se začne zakasnitev vstopa in so omogočeni gumbi z dejanji.",
        "entry_delay_action_disarm_accepted": "Pošlje se napravi, ki je izvedla dejanje, ko je izklop v zakasnitvi vstopa uspešna.",
        "entry_delay_action_disarm_rejected": "Pošlje se napravi, ki je izvedla dejanje, ko je izklop v zakasnitvi vstopa zavrnjen.",
        "phone_departure_quick_arm_prompt": "Pošlje se nastavljeni napravi odhoda, ko profil zahteva odobritev Hitrega vklopa.",
        "smart_arm_confirmation": "Pošlje se telefonom, ki lahko vklopijo alarm, ko sprožilec pametnega vklopa zahteva potrditev.",
        "phone_departure_arm_success": "Pošlje se, ko je zahteva za vklop ob odhodu telefona uspešna.",
        "phone_departure_arm_blocked": "Pošlje se, ko je zahteva za vklop ob odhodu telefona blokiran, na primer ko je alarm že vklopljen.",
        "phone_departure_arm_failed": "Pošlje se, ko zahteva za vklop ob odhodu telefona ne prestane običajnega preverjanja.",
        "phone_departure_arm_skipped": "Pošlje se, ko profil odhoda telefona namerno preskoči vklop ali poziv.",
        "arm_request_already_armed": "Pošlje se, ko je zahteva za vklop zavrnjena, ker je alarm že vklopljen.",
        "sensor_tamper": "Pošlje se, ko senzor MQTT sporoči sabotažo.",
        "sensor_battery_low": "Pošlje se, ko senzor MQTT sporoči šibko baterijo.",
        "sensor_offline": "Pošlje se, ko senzor MQTT sporoči, da je brez povezave, ali preneha pošiljati sporočila dlje od svojega časa nadzora.",
        "alarm_action_silence_accepted": "Pošlje se napravi, ki je izvedla dejanje, ko je utišanje sirene iz obvestila uspešno.",
        "alarm_action_silence_rejected": "Pošlje se napravi, ki je izvedla dejanje, ko utišanje sirene iz obvestila ne uspe.",
        "armed_with_open_sensors": "Pošlje se, ko se alarm vklopi, medtem ko so vrata, okno ali kontakt še odprti.",
        "user_absence_started": "Pošlje se lastnim telefonom odsotne osebe, ko se njena odsotnost začne ali se spremeni njen končni čas. Označevalec mesta besedila »do« prebere „do“ ter končni čas ali „do konca odsotnosti, ki jo prekine nekdo drug“.",
        "user_absence_ended": "Pošlje se lastnim telefonom osebe, ko se njena odsotnost konča ali poteče.",
        "tag_used": "Pošlje se skrbnikom, ko nekdo uporabi oznako, ki je nastavljena, da jih obvesti."
      },
      "actionable": {
        "title": "Z dejanji",
        "description": "Dodajte neobvezne gumbe mobilnih obvestil za dogodke alarma in SOS/Prisila. Obstoječa obvestila ostanejo nespremenjena, dokler je to onemogočeno.",
        "defaultOff": "Privzeto onemogočeno. To omogočite samo za zaupanja vredne naprave z mobilno aplikacijo. Dejanja, zaščitena s PIN, ostanejo veljavna in se ob dotiku preverijo glede na trenutno stanje alarma ali SOS.",
        "enable": "Omogoči obvestila z dejanji",
        "enableHelp": "Dovoli, da RUBISE izbranim mobilnim obvestilom pripne varne gumbe z dejanji.",
        "openUri": "Odpri URI RUBISE",
        "openUriHelp": "URI, ki ga uporablja dejanje Odpri RUBISE, na primer /lovelace ali pot nadzorne plošče.",
        "openRubise": "Pokaži dejanje Odpri RUBISE",
        "requireUnlock": "Zahtevaj odklep naprave, kadar je podprt",
        "expiration": "Največja starost dejanja (sekunde)",
        "expirationHelp": "Uporabite 0 za brez časovne omejitve ali od 60 do 604800 sekund. Gumb ostane enkraten in deluje samo, dokler še veljajo isti dogodek, stanje alarma, dodelitev naprave in dovoljenje uporabnika.",
        "display": {
          "title": "Prikaz obvestil z dejanji",
          "description": "Nadzira, kako se obvestila alarma in SOS z dejanji prikazujejo na mobilnih napravah. Načini zamenjave vplivajo samo na vidno obvestilo; ne prekličejo starejših dejanj, zaščitenih s PIN.",
          "mode": "Način prikaza obvestil z dejanji",
          "compatibility": "Način združljivosti",
          "compatibilityDescription": "Ohrani trenutno vedenje obvestil. Najboljša združljivost in privzeto za obstoječe sisteme.",
          "replace_per_incident": "Zamenjaj po dogodku",
          "replace_per_incidentDescription": "Uporabi eno vidno obvestilo z dejanji na dogodek alarma ali SOS. Posodobitve zakasnitve vstopa, sprožitve, opomnikov in stopnjevanja na podprtih mobilnih aplikacijah zamenjajo prejšnje obvestilo o dogodku.",
          "clear_then_replace": "Počisti, nato zamenjaj",
          "clear_then_replaceDescription": "Pred pošiljanjem posodobljenega počisti prejšnje vidno obvestilo o dogodku. Uporabite samo, če Zamenjaj po dogodku ne deluje zanesljivo na vaši napravi Android.",
          "warning": "To vpliva samo na prikaz obvestil. Dejanja, zaščitena s PIN, iz starejših obvestil še vedno zahtevajo veljaven PIN in se ovrednotijo glede na trenutno stanje alarma ali SOS."
        },
        "alarm": {
          "title": "Dejanja ob sprožitvi alarma",
          "description": "Doda varna dejanja obvestilom o sprožitvi alarma. Izklop vedno zahteva PIN in gre skozi običajen postopek alarma.",
          "enable": "Omogoči dejanja alarma",
          "enableHelp": "Obvestilom o sprožitvi alarma pripni dejanja.",
          "disarmWithPin": "Pokaži Izklopi s PIN",
          "pinSafety": "Izklop iz obvestila nikoli ne obide preverjanja PIN ali zaklepa. Dejanja, zaščitena s PIN, ostanejo uporabna iz starejših obvestil, vendar se vedno izvedejo glede na trenutno stanje alarma.",
          "reminderActions": "Pokaži dejanja na opomnikih alarma",
          "silenceSiren": "Utišaj sireno (alarm ostane sprožen; vsaka plošča RUBISE utihne in avtomatizacije prejmejo dogodek)",
          "falseAlarm": "Označi lažni alarm (izklopi in zabeleži dogodek kot lažni alarm)"
        },
        "sos": {
          "title": "Dejanja SOS / Prisila",
          "description": "Obvestilom SOS/Prisila doda dejanja potrditve, zaključitve in odpiranja. Zaključitev ostane zaščitena z nastavljenim pravilnikom.",
          "enable": "Omogoči dejanja SOS / Prisila",
          "enableHelp": "Obvestilom o dogodkih SOS/Prisila pripni dejanja.",
          "acknowledge": "Pokaži dejanje Potrdi",
          "acknowledgePolicy": "Pravilnik potrditve",
          "acknowledgePolicyHelp": "Izberite, ali potrditev iz obvestila zahteva PIN skrbnika.",
          "clear": "Pokaži dejanje Zaključi",
          "clearPolicy": "Pravilnik zaključitve",
          "clearPolicyHelp": "Izberite, kako sme obvestilo zaključiti aktiven dogodek.",
          "trustedDevices": "Zaupanja vredne naprave za zaključitev",
          "trustedDevicesHelp": "Samo izbrane mobilne naprave lahko zaključijo brez PIN skrbnika. To uporabljajte zmerno.",
          "noMobileDevices": "Nobena naprava za obvestila mobilne aplikacije ni nastavljena.",
          "safety": "Tiha prisila ostane mirna na običajnih površinah. Dejanja SOS s PIN skrbnika ostanejo trajna in veljajo za trenutni dogodek; zaupanja vredna dejanja brez PIN ostanejo omejena na prvotni dogodek.",
          "reminderActions": "Pokaži dejanja na opomnikih SOS / Prisila"
        },
        "policies": {
          "no_pin": "Brez PIN",
          "admin_pin": "Zahtevan PIN skrbnika",
          "trusted_device_no_pin": "Zaupanja vredna naprava, brez PIN",
          "disabled": "Onemogočeno"
        },
        "confirmations": {
          "title": "Potrditve rezultata dejanja",
          "description": "Ko je dejanje obvestila obdelano, lahko RUBISE napravi, ki se je dotaknila gumba, po najboljših močeh pošlje potrditev.",
          "enable": "Omogoči potrditve rezultata dejanja",
          "enableHelp": "Potrditve se pošljejo samo napravi, ki je izvedla dejanje, in nikoli ne vključujejo vnesenega besedila PIN.",
          "accepted": "Pošlji potrditve sprejetja",
          "rejected": "Pošlji potrditve zavrnitve",
          "expired": "Pošlji potrditve poteka ali neveljavnosti",
          "silentDuressStyle": "Slog potrditve tihe prisile",
          "silentDuressStyleHelp": "Izberite, koliko podrobnosti naj se pošlje, ko tiho dejanje prisile uspe.",
          "bestEffort": "Dostava potrditve je po najboljših močeh. Če obvestilo s potrditvijo ne uspe, nikoli ne razveljavi že opravljenega dejanja.",
          "styles": {
            "none": "Brez potrditve",
            "generic": "Splošna potrditev",
            "full": "Polne podrobnosti nujnega primera"
          }
        },
        "entryDelay": {
          "title": "Dejanja zakasnitve vstopa",
          "description": "Doda varna dejanja opozorilom zakasnitve vstopa pred alarmom. Ta se pošljejo, preden se alarm popolnoma sproži.",
          "enable": "Omogoči dejanja zakasnitve vstopa",
          "enableHelp": "Opozorilnim obvestilom zakasnitve vstopa pripni dejanja.",
          "disarmWithPin": "Pokaži Izklopi s PIN",
          "pinSafety": "Izklop v zakasnitvi vstopa vedno zahteva PIN in uporablja običajen postopek alarma. Starejša dejanja PIN so sprejeta samo, kadar to dovoljujeta trenutno stanje in preverjanje PIN."
        },
        "secureDevice": {
          "unassigned": "Nedodeljeno",
          "profiles": {
            "personal": "Osebna",
            "notification_only": "Samo obvestila",
            "shared_alarm_interface": "Alarmna plošča"
          },
          "policies": {
            "secure_device": "Varna odobritev naprave",
            "secure_device_with_pin_fallback": "Varna naprava z rezervnim PIN",
            "rubise_pin": "PIN RUBISE"
          },
          "notConfigured": "PIN ali samo obvestilo",
          "openCredentialManager": "Upravljaj dodelitve naprav",
          "configured": "Varna odobritev nastavljena",
          "title": "Odobritev zaščitenih dejanj",
          "globalPolicy": "Globalni pravilnik zaščitenih dejanj",
          "policyHelp": {
            "rubise_pin": "Ohrani obstoječi potek PIN RUBISE v vrstici.",
            "secure_device": "Pripravljenim dodeljenim osebnim napravam ponudi samo enkratni gumb za varno odobritev.",
            "secure_device_with_pin_fallback": "Prednostno uporabi varno odobritev naprave; ustvari obstoječi potek PIN, kadar zmožnost ali pripravljenost ni na voljo."
          },
          "sosUnchanged": "Potrditev in zaključitev SOS še naprej uporabljata obstoječi pravilnik PIN ali izrecno zaupanja vredne naprave.",
          "description": "Izberite sistemsko privzeto za dejanja alarma. Dodelitev naprave, profil uporabe, zmožnost in preglasitve po dejanjih se upravljajo v Upravljanju poverilnic."
        }
      },
      "rulesPanel": {
        "title": "Pravila obvestil",
        "description": "Izberite, kdo prejme dogodke obvestil o alarmu, SOS, senzorjih in sistemu. Nastavite ponavljajoče se opomnike za nerešene dogodke.",
        "eventRouting": "Usmerjanje dogodkov",
        "repeatPolicies": "Pravilniki ponavljanja / opomnikov",
        "reminderPolicy": "Pravilnik opomnikov o še vedno sprožen alarm",
        "reminderPolicyDescription": "Pošiljajte nadaljnja obvestila, ko je stanje alarma ali SOS še nerešeno.",
        "remindersAreFollowUps": "Opomniki niso novi dogodki alarma. So nadaljnja obvestila za nerešena stanja alarma ali SOS.",
        "diagnostics": "Diagnostika pravil",
        "diagnosticsDescription": "Hitra števila za trenutno nastavitev usmerjanja.",
        "routingCount": "Poti dogodkov: {count}",
        "enabledDevicesCount": "Omogočenih naprav: {count}",
        "followsRule": "Sledi pravilu „{rule}“, dokler ga ne spremenite.",
        "phoneChoices": "Na telefonih ljudi",
        "safetyLocked": "Varnostno opozorilo: vedno vklopljeno. Telefon lahko ustavi samo vsa opozorila.",
        "alwaysOn": "Vedno vklopljeno (ljudje ga ne morejo izklopiti)",
        "whoCanTurnOn": "Kdo ga še lahko vklopi",
        "optIn": {
          "anyone": "Kdor koli",
          "admins": "Samo skrbniki",
          "none": "Nihče"
        },
        "ringThrough": "Opozori prek Tiho in Ne moti",
        "ringThroughHelp": "Prebije Tiho in Ne moti telefona. Vsak telefon RUBISE še vedno sledi svoji nastavitvi: vibriranje ostane vibriranje."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Opomnik o dejavnosti še vedno sprožen alarm",
          "description": "Po premoru pošlje opomnik, dokler alarm ostane sprožen."
        },
        "activityGateDescription": "Način, vezan na dejavnost, po premoru počaka na novo dejavnost senzorja. Način s časovnikom pošlje, ko premor poteče, medtem ko alarm ostane sprožen. Za obveščanje dodatnih ciljev ali sprožanje avtomatizacij uporabite Stopnjevanje.",
        "requireNewSensorEvent": "Zahtevaj novo dejavnost senzorja",
        "requireNewSensorEventDescription": "Ko je omogočeno, se opomniki pošljejo šele po novi dejavnosti senzorja po premoru. To izklopite, da se opomniki na podlagi časovnika pošiljajo, medtem ko alarm ostane sprožen.",
        "useWatchdogDelay": "Uporabi časovno omejitev sprožitve kot premor",
        "useWatchdogDelayDescription": "Za premor opomnika o dejavnosti uporabite časovno omejitev sprožitve vklopljenega načina.",
        "customDelay": "Premor opomnika o dejavnosti",
        "customDelayDescription": "Nova dejavnost senzorja se mora zgoditi po poteku tega časa od sprožitve alarma ali od prejšnjega opomnika o dejavnosti.",
        "actionableReminder": "Opomniki z dejanji",
        "actionableReminderDescription": "Ko so obvestila z dejanji omogočena, lahko opomniki vključujejo podprta dejanja. Sam opomnik ostaja nadzorovan s tem zavihkom.",
        "actionableReminderActive": "Obvestila opomnikov bodo ob pošiljanju na podprte mobilne naprave vključevala sveže gumbe dejanj."
      },
      "individualDevices": "Posamezne naprave",
      "history": {
        "title": "Zgodovina",
        "heading": "Zgodovina obvestil",
        "description": "Nedavni poskusi dostave obvestil iz RUBISE Home Alarm. Zapisi se hranijo do 7 dni in se samodejno počistijo.",
        "retention": "Hramba",
        "retentionDays": "Dni: {days}",
        "retentionHelp": "Zgodovina obvestil je kratkoročna zgodovina za odpravljanje težav z dostavo, ne trajna shramba dogodkov.",
        "storeMessagePreview": "V zgodovini shranjuj predogled sporočil obvestil",
        "storeMessagePreviewWarning": "Predogledi sporočil lahko vsebujejo podatke o alarmu in gospodinjstvu. To naj ostane onemogočeno, razen če potrebujete odpravljanje težav z dostavo.",
        "retry": "Poskusi znova",
        "clearHistory": "Počisti zgodovino obvestil",
        "clearHistoryConfirm": "Naj počistim zgodovino obvestil? Zgodovina alarma, zgodovina SOS, dogodki in nastavitve obvestil niso prizadeti.",
        "clearHistoryDone": "Zgodovina obvestil počiščena.",
        "clearHistoryFailed": "Zgodovine obvestil ni bilo mogoče počistiti.",
        "settingsSaved": "Nastavitve zgodovine obvestil shranjene.",
        "settingsFailed": "Nastavitev zgodovine obvestil ni bilo mogoče shraniti.",
        "last24Hours": "Zadnjih 24 ur",
        "last2Days": "Zadnja 2 dneva",
        "last3Days": "Zadnji 3 dnevi",
        "last7Days": "Zadnjih 7 dni",
        "customRange": "Razpon po meri",
        "timeRange": "Časovno obdobje",
        "destinationDevice": "Ciljna naprava",
        "destinationGroup": "Ciljna skupina",
        "result": "Rezultat",
        "categoryFilter": "Kategorija",
        "allDevices": "Vse naprave",
        "allGroups": "Vse skupine",
        "allResults": "Vsi rezultati",
        "allCategories": "Vse kategorije",
        "clearFilters": "Počisti filtre",
        "loadMore": "Naloži več",
        "noRecords": "V tem časovnem obdobju ni poskusov obvestil. Pošljite preizkusno obvestilo ali počakajte na naslednji dogodek RUBISE.",
        "noMatches": "Nobena obvestila se ne ujemajo s temi filtri.",
        "historyUnavailable": "Zgodovina obvestil je začasno nedosegljiva. RUBISE lahko še vedno običajno pošilja obvestila.",
        "unknownDestination": "Neznan cilj",
        "viaGroup": "prek {group}",
        "viewDetails": "Poglej",
        "directDevice": "Neposredna naprava",
        "defaultSeverity": "Privzeto naprave",
        "detailTitle": "Obvestilo {status}",
        "messagePreview": "Predogled sporočila",
        "column": {
          "time": "Čas",
          "result": "Rezultat",
          "destination": "Cilj",
          "reason": "Razlog",
          "category": "Kategorija",
          "delivery": "Dostava",
          "details": "Podrobnosti"
        },
        "status": {
          "accepted": "Sprejeto",
          "failed": "Neuspešno",
          "skipped": "Preskočeno",
          "pending": "Čaka",
          "interrupted": "Prekinjeno"
        },
        "resultHelp": {
          "accepted": "Home Assistant je zahtevo storitve obvestil sprejel.",
          "failed": "RUBISE ni mogel uspešno oddati zahteve za obvestilo.",
          "skipped": "RUBISE tega obvestila namerno ni oddal.",
          "pending": "Zahteva za obvestilo še ni dosegla končnega izida.",
          "interrupted": "RUBISE se je znova zagnal ali znova naložil, preden je bil končni izid znan."
        },
        "category": {
          "alarm_lifecycle": "Življenjski cikel alarma",
          "actionable_alarm": "Alarm z dejanji",
          "sos_duress": "SOS / Prisila",
          "sensor_alerts": "Opozorila senzorjev",
          "temporary_access": "Začasni dostop",
          "phone_departure": "Vklop ob odhodu telefona",
          "system": "Sistem",
          "test": "Preizkus"
        },
        "detail": {
          "result": "Rezultat",
          "time": "Čas",
          "destination": "Cilj",
          "originalRoute": "Prvotna pot",
          "category": "Kategorija",
          "reason": "Razlog",
          "severity": "Resnost",
          "deliveryBehavior": "Vedenje dostave",
          "language": "Jezik",
          "actionable": "Z dejanji",
          "availableActions": "Razpoložljiva dejanja",
          "sourceEvent": "Izvorni dogodek",
          "failureReason": "Razlog neuspeha",
          "messagePreview": "Predogled sporočila",
          "sendAttemptedAt": "Poskus pošiljanja",
          "haAcceptedAt": "Home Assistant sprejel",
          "deviceDelivery": "Potrditev dostave na napravo",
          "receipt": "Potrdilo o prejemu Companion",
          "interaction": "Interakcija",
          "deliveryResolutionSource": "Razrešeno iz",
          "messageEditorScope": "Obseg Urejevalnika sporočil",
          "effectiveNotificationMode": "Dejanski način naprave",
          "alarmMode": "Posnetek vklopljenega načina",
          "modeNotificationSeverity": "Resnost obvestil načina",
          "requestedDeliveryBehavior": "Zahtevano vedenje dostave",
          "effectiveDeliveryBehavior": "Dejansko vedenje dostave",
          "authorizationMethod": "Način odobritve",
          "assignedUser": "Dodeljen uporabnik",
          "authorizationResult": "Rezultat odobritve",
          "authorizationReason": "Razlog odobritve"
        },
        "reason": {
          "alarmTriggered": "Alarm sprožil {sensor_name}",
          "entryDelay": "Zakasnitev vstopa se je začela za {sensor_name}",
          "stillTriggeredActivity": "Alarm je sprožen že {minutes} min",
          "alarmEscalation": "Stopnjevanje alarma za nerešen sprožen alarm",
          "sos": "Obvestilo o dogodku SOS / Prisila",
          "sensorAlert": "Pravilo opozorila senzorja {rule_name}",
          "temporaryAccess": "Obvestilo o začasnem dostopu za {user_name}",
          "locationAutoArm": "Obvestilo o vklopu ob odhodu telefona za {profile_name}",
          "test": "Preizkusno obvestilo",
          "system": "Sistemsko obvestilo"
        },
        "sentAt": "Poslano v Home Assistant ob {time}",
        "acceptedAt": "Home Assistant sprejel ob {time}",
        "notSent": "Ni poslano",
        "notAccepted": "Še ni sprejeto",
        "deviceDelivery": {
          "not_available": "Za ta cilj ni na voljo nobenega potrdila o dostavi na napravo. Home Assistant je zahtevo sprejel, vendar RUBISE ne more dokazati, da je telefon obvestilo prikazal.",
          "not_confirmed": "Ni potrjeno z naprave.",
          "confirmed": "Potrjeno z naprave.",
          "failed": "Dostava na napravo ni uspela."
        },
        "receiptThreshold": "Časovna omejitev potrdila o prejemu (minute)",
        "receiptThresholdHelp": "Po tem času je sprejeto mobilno obvestilo brez potrdila o prejemu Companion prikazano kot brez opaženega potrdila. Dovoljeno območje: 5–60 minut.",
        "receiptUntil": "čakanje do {time}",
        "receiptState": {
          "not_requested": "Potrdilo o prejemu ni zahtevano.",
          "awaiting_receipt": "Čakanje na potrdilo o prejemu Companion.",
          "receipt_confirmed": "Potrdilo o prejemu Companion potrjeno.",
          "receipt_confirmed_late": "Potrdilo o prejemu Companion potrjeno po časovni omejitvi.",
          "receipt_event_unmatched": "Dogodek potrdila o prejemu Companion viden, vendar ni ujemanja.",
          "no_receipt_observed": "Potrdilo o prejemu Companion ni opaženo.",
          "unsupported": "Sledenje potrdilom o prejemu za ta cilj ni podprto."
        },
        "receiptMatch": {
          "device_alias": "ujemajoča se naprava",
          "no_device_id": "ujemanje brez ID naprave",
          "token_only": "ujemanje po žetonu potrdila o prejemu",
          "fallback_correlation": "ujemanje po metapodatkih obvestila",
          "fallback_content": "ujemanje po vsebini obvestila",
          "fallback_message": "ujemanje po sporočilu obvestila"
        },
        "receiptDiagnosticsTitle": "Nedavnega dogodka potrdila o prejemu Companion ni bilo mogoče ujeti.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefon je oddal dogodek potrdila o prejemu, vendar ga RUBISE ni mogel ujeti z enim zapisom obvestila.",
          "unmatched_cleared_event": "Telefon je oddal dogodek počiščenja, vendar ga RUBISE ni mogel ujeti z enim zapisom obvestila.",
          "ambiguous_tokenless_receipt": "Dogodek potrdila o prejemu ni vseboval žetona dostave in se je ujemal z več kot enim čakajočim obvestilom.",
          "receipt_not_requested": "Dogodek se je ujemal z obvestilom, ki ni zahtevalo potrdila o prejemu Companion."
        },
        "interactionState": {
          "none": "Dejanje obvestila ni bilo uporabljeno.",
          "action_used": "Dejanje obvestila uporabljeno.",
          "notification_cleared": "Obvestilo počiščeno."
        },
        "deliveryBehavior": {
          "device_default": "Privzeto naprave",
          "info": "Informacija",
          "warning": "Opozorilo",
          "critical": "Kritično",
          "emergency": "Nujno",
          "rule_severity": "Resnost pravila"
        },
        "notificationMode": {
          "silent": "Tiho",
          "vibrate": "Vibriranje",
          "sound": "Zvok"
        },
        "messageEditorScope": {
          "device": "Naprava",
          "language": "Jezik",
          "event": "Dogodek"
        },
        "resolutionSource": {
          "device_default": "Privzeto naprave za obvestila",
          "message_editor_rule_severity": "Resnost pravila v Urejevalniku sporočil",
          "fallback_device_default": "Varna rezerva privzetega naprave",
          "message_editor_event": "Preglasitev dogodka v Urejevalniku sporočil",
          "message_editor_device": "Preglasitev naprave v Urejevalniku sporočil",
          "message_editor_language": "Preglasitev jezika v Urejevalniku sporočil",
          "arm_mode": "Posnetek dogodka vklopljenega načina",
          "message_editor_device_default": "Izrecno privzeto naprave v Urejevalniku sporočil",
          "arm_mode_device_default": "Pravilnik privzetega naprave vklopljenega načina"
        },
        "authorizationResults": {
          "accepted": "Sprejeto",
          "rejected": "Zavrnjeno"
        },
        "authorizationMethods": {
          "secure_device": "Varna odobritev naprave",
          "trusted_device": "Izrecno zaupanja vredna naprava",
          "rubise_pin": "PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Vrsta cilja",
        "targetTypes": {
          "generic": "Cilj obvestil",
          "mobileApp": "Mobilna aplikacija",
          "eventOutput": "Izhod dogodkov",
          "notifyEntity": "Entiteta notify",
          "html5Push": "Potisna obvestila brskalnika (HTML5)",
          "legacyNotifyService": "Starejša storitev notify"
        },
        "outputMode": "Način izhoda",
        "payloadPreset": "Prednastavitev vsebine",
        "payloadProfile": "Profil vsebine",
        "addEventOutput": "Dodaj izhod dogodkov",
        "capabilityCount": "Zmožnosti: {{count}}",
        "capabilityCount_one": "Zmožnost: {{count}}",
        "capabilityCount_two": "Zmožnosti: {{count}}",
        "capabilityCount_few": "Zmožnosti: {{count}}",
        "capabilitiesTitle": "Zmožnosti transporta",
        "addTarget": "Dodaj cilj obvestil",
        "eventOutputSummary": "Sproži Home Assistant dogodek, varen za zasebnost, v načinu {{mode}} s prednastavitvijo vsebine {{preset}}.",
        "capabilitiesHelp": "Nastavitve so omejene na funkcije, ki jih ta cilj lahko predstavi. Nepodprti kontrolniki mobilnega zvoka, kritične glasnosti in dejanj se ne uporabijo.",
        "eventOutputPrivacy": "Izhodi dogodkov izpostavijo omejeno ovojnico, varno za zasebnost. Nikoli ne vključujejo PIN, žetonov dejanj, poverilnic ali neobdelane nastavitve storitve obvestil."
      },
      "targets": {
        "status": {
          "ready": "Pripravljeno",
          "disabled": "Onemogočeno",
          "needs_attention": "Zahteva pozornost"
        },
        "rubiseApp": "Aplikacija RUBISE",
        "assignedUser": "Dodeljeno uporabniku {{user}}",
        "companionApp": "Aplikacija Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entiteta Home Assistant",
          "manual": "Ročno",
          "keypad": "Tipkovnica",
          "card_gesture": "Poteza na kartici",
          "esphome_panel": "Plošča ESPHome",
          "pin": "PIN",
          "service": "Storitev",
          "test": "Preizkus",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Pametna kartica alarma",
          "esphome": "ESPHome",
          "manual_test": "Preizkus konfiguracijske plošče"
        },
        "results": {
          "success": "Uspeh",
          "failure": "Neuspeh",
          "failed": "Ni uspelo",
          "error": "Napaka",
          "accepted": "Sprejeto",
          "rejected": "Zavrnjeno",
          "expired": "Poteklo",
          "cancelled": "Preklicano",
          "canceled": "Preklicano",
          "no_longer_applies": "Se ne uporablja več",
          "ok": "V redu"
        },
        "reasons": {
          "invalid_pin": "Neveljaven PIN",
          "pin_required": "Zahtevan PIN",
          "code_required": "Zahtevana koda",
          "locked_out": "Zaklenjeno",
          "lockout": "Zaklenjeno",
          "permission_denied": "Dovoljenje zavrnjeno",
          "not_allowed": "Ni dovoljeno",
          "already_disarmed": "Že izklopljeno",
          "already_armed": "Že vklopljeno",
          "backend_error": "Napaka zaledja",
          "ha_unavailable": "Home Assistant ni na voljo",
          "open_sensors": "Odprti senzorji",
          "location_fix_unconfirmed": "Lokacije ni bilo mogoče potrditi"
        },
        "incident_types": {
          "duress": "Prisila",
          "emergency": "Nujni primer",
          "sos_incident": "Dogodek SOS",
          "duress_incident": "Dogodek prisile",
          "alarm_notification": "Obvestilo alarma",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Most MQTT",
      "description": "Prek MQTT v Home Assistant povežite stanje RUBISE Home Alarm, dogodke, ukaze in neobvezne dogodke senzorjev.",
      "general": {
        "enable": "Omogoči most MQTT",
        "status": "Stanje MQTT",
        "baseTopic": "Osnovna tema",
        "baseTopicHelp": "Uporablja se kot privzeta predpona teme. Obstoječe teme po meri se ne prepišejo.",
        "qos": "QoS",
        "qosHelp": "Kakovost storitve MQTT: 0, 1 ali 2."
      },
      "publishing": {
        "title": "Objavljanje",
        "availability": "Objavi razpoložljivost",
        "availabilityTopic": "Tema razpoložljivosti",
        "state": "Objavi stanje",
        "stateTopic": "Tema stanja",
        "status": "Objavi razširjeni status",
        "statusTopic": "Tema statusa",
        "events": "Objavi dogodke",
        "eventTopic": "Tema dogodkov",
        "sensorActivity": "Objavi dejavnost senzorjev",
        "sensorActivityHelp": "Normalizirano dejavnost senzorjev objavi samo, ko je omogočeno.",
        "retainState": "Ohrani stanje",
        "retainStateHelp": "Za nove naročnike ohrani zadnje preprosto stanje alarma.",
        "retainStatus": "Ohrani status",
        "retainStatusHelp": "Za nove naročnike ohrani zadnji razširjeni status JSON.",
        "retainEvents": "Ohrani dogodke"
      },
      "commands": {
        "title": "Ukazi",
        "enable": "Omogoči temo ukazov",
        "enableHelp": "Omogoča, da vsebine MQTT zahtevajo dejanja vklopa/izklopa/stanja prek obstoječega preverjanja PIN.",
        "commandTopic": "Tema ukazov",
        "requireCode": "Zahtevaj PIN za ukaze",
        "requireCodeHelp": "Priporočeno. PIN-i se nikoli ne beležijo ali objavljajo.",
        "allowArmWithoutCode": "Dovoli vklop brez PIN",
        "allowArmWithoutCodeHelp": "Velja samo, ko je zahteva za PIN onemogočena.",
        "allowDisarmWithoutCode": "Dovoli izklop brez PIN",
        "allowDisarmWithoutCodeHelp": "Zelo odsvetovano, razen če sta vaš posrednik in omrežje popolnoma zaupanja vredna.",
        "publishResults": "Objavi rezultate ukazov",
        "publishResultsHelp": "Objavi rezultate sprejeto/zavrnjeno, ne da bi razkril vrednosti PIN.",
        "commandResultTopic": "Tema rezultatov ukazov",
        "allowedSources": "Dovoljeni viri",
        "allowedSourcesHelp": "Imena virov, ločena z vejicami. Pustite prazno, da dovolite kateri koli vir."
      },
      "sensors": {
        "title": "Senzorji MQTT",
        "enableGeneric": "Omogoči splošno temo dogodkov senzorjev",
        "enableGenericHelp": "Sprejema normalizirane dogodke senzorjev JSON na nastavljeni temi.",
        "sensorEventTopic": "Tema dogodkov senzorjev",
        "allowUnknown": "Dovoli neznane senzorje",
        "allowUnknownHelp": "Neznani senzorji MQTT lahko beležijo dejavnost samo, ko je to omogočeno ali je omogočeno samodejno povišanje.",
        "autoPromote": "Samodejno povišaj neznane senzorje",
        "autoPromoteHelp": "Ustvari zapise Upravitelja senzorjev za nove ID-je senzorjev MQTT.",
        "ignoreRetained": "Prezri ohranjene dogodke senzorjev",
        "ignoreRetainedHelp": "Priporočeno. Ohranjena sporočila senzorjev MQTT običajno ne bi smela sprožiti alarmov.",
        "enableBindings": "Omogoči povezave senzorjev MQTT",
        "enableBindingsHelp": "Naroči se na povezave tem stanja MQTT Upravitelja senzorjev za upravljane senzorje."
      },
      "discovery": {
        "title": "Odkrivanje / napredno",
        "enable": "Omogoči odkrivanje MQTT",
        "enableHelp": "Objavi neobvezne konfiguracije odkrivanja MQTT za zunanje porabnike ali sekundarne primerke Home Assistant.",
        "prefix": "Predpona odkrivanja",
        "publishAlarmPanel": "Objavi odkrivanje alarmne plošče",
        "publishBinarySensors": "Objavi odkrivanje znanih binarnih senzorjev",
        "managedSensorSources": "Viri upravljanih senzorjev",
        "managedSensorSourcesHelp": "Odkrivanje MQTT izpostavi upravljane senzorje RUBISE Home Alarm, vključno s senzorji RF Bridge, MQTT, ESPHome, vezanimi na entiteto HA in ročno dodanimi.",
        "sourceMqtt": "Senzorji MQTT",
        "sourceRfBridge": "Senzorji RF Bridge",
        "sourceEsphome": "Senzorji ESPHome",
        "sourceHaEntity": "Senzorji, vezani na entiteto HA",
        "sourceManual": "Senzorji po meri / ročni",
        "warning": "Odkrivanje MQTT je namenjeno zunanjim porabnikom MQTT ali sekundarnim primerkom Home Assistant. Če je omogočeno v istem primerku Home Assistant, lahko ustvari podvojene entitete.",
        "publishSensorActivity": "Objavi teme stanja posameznih senzorjev",
        "publishSensorActivityHelp": "Potrebno, da binarni senzorji odkrivanja MQTT prejemajo posodobitve stanja ON/OFF.",
        "retainDiscovery": "Ohrani konfiguracije odkrivanja",
        "retainDiscoveryHelp": "Priporočeno, da zunanji porabniki ohranijo konfiguracijo odkrivanja ob ponovnih povezavah.",
        "alarmPanelUnavailable": "Odkrivanje alarma ni na voljo, dokler obravnava ukazov še zahteva varno vedenje z upoštevanjem PIN. Varno postane šele, ko so ukazi MQTT omogočeni in sta vklop ter izklop izrecno dovoljeni brez PIN.",
        "statusWarning": "Opozorilo odkrivanja: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Odkrivanje alarmne plošče je bilo preskočeno ({{value}}).",
          "binary_sensor_state_topics_disabled": "Odkrivanje senzorjev je vklopljeno, teme stanja posameznih senzorjev pa so izklopljene, zato se odkriti senzorji ne bodo posodabljali.",
          "skipped_rf_bridge_duplicates": "Senzorji RF Bridge preskočeni, da se izognemo podvojenim entitetam: {{value}}.",
          "stale_discovery_clear_failed": "Starih konfiguracij odkrivanja ni bilo mogoče počistiti.",
          "discovery_publish_failed": "Konfiguracije odkrivanja, ki jih ni bilo mogoče objaviti: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Preizkusna objava",
        "reload": "Znova naloži most MQTT",
        "publishDiscovery": "Objavi odkrivanje zdaj",
        "clearDiscovery": "Počisti konfiguracije odkrivanja"
      },
      "warnings": {
        "security": "Ukazi MQTT lahko upravljajo alarm. Teme ukazov omogočite samo na zaupanja vrednem posredniku in omrežju.",
        "commands": "Ukazi za izklop bi morali zahtevati PIN. Nikoli ne objavljajte ohranjenih ukaznih sporočil.",
        "retainedEvents": "Ohranjeni dogodki lahko zmedejo naročnike. To pustite izklopljeno, razen če veste, da to potrebujete."
      },
      "status": {
        "available": "na voljo",
        "unavailable": "MQTT ni na voljo",
        "disabled": "onemogočeno",
        "subscriptions": "Aktivnih naročnin: {{count}}",
        "subscriptions_one": "Aktivna naročnina: {{count}}",
        "subscriptions_two": "Aktivni naročnini: {{count}}",
        "subscriptions_few": "Aktivne naročnine: {{count}}",
        "lastError": "Zadnja napaka: {{error}}"
      },
      "errors": {
        "reloadFailed": "Ponovno nalaganje mostu MQTT ni uspelo.",
        "testPublishFailed": "Preizkusna objava MQTT ni uspela.",
        "discoveryPublishFailed": "Objava odkrivanja MQTT ni uspela.",
        "discoveryClearFailed": "Čiščenje odkrivanja MQTT ni uspelo."
      },
      "tagReaders": {
        "help": "Bralniki značk MQTT sprejemajo branja z nastavljenih tem MQTT. Bralnik najprej določi uporabnika; vsako dejanje alarma še vedno poteka po običajnem postopku alarma RUBISE.",
        "safety": "Neznani bralniki in neznane poverilnice se prezrejo. Ohranjena sporočila branja MQTT so zavrnjena in se ne štejejo kot neuspeli poskusi PIN.",
        "saved": "Bralnik značk MQTT shranjen.",
        "deleted": "Bralnik značk MQTT izbrisan.",
        "saveFailed": "Bralnika značk MQTT ni bilo mogoče shraniti.",
        "deleteFailed": "Bralnika značk MQTT ni bilo mogoče izbrisati.",
        "noTopic": "Tema ni nastavljena",
        "lastScan": "Zadnje branje: {{time}}",
        "name": "Ime bralnika",
        "topic": "Tema MQTT",
        "payloadFormat": "Oblika vsebine",
        "payloadFormats": {
          "plain": "Navadno besedilo",
          "json": "JSON"
        },
        "jsonPath": "Pot JSON",
        "format": "Oblika poverilnice",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "Zunanji UID"
        },
        "normalization": {
          "label": "Normalizacija UID",
          "raw": "Neobdelano",
          "upperHex": "Šestnajstiško z velikimi črkami",
          "lower": "Besedilo z malimi črkami",
          "stripSeparators": "Odstrani ločila",
          "help": "Prebrane vrednosti poverilnic normaliziraj, preden se primerjajo z znanimi vzdevki."
        },
        "operationMode": "Način bralnika",
        "modes": {
          "authenticatePending": "Overi čakajoče dejanje",
          "identityOnly": "Samo identifikacija",
          "directAction": "Neposredno dejanje"
        },
        "authenticationPolicy": "Pravilnik overjanja",
        "authPolicies": {
          "tagOnly": "Samo značka",
          "tagThenPin": "Značka, nato PIN"
        },
        "directAction": "Neposredno dejanje",
        "directActions": {
          "none": "Brez neposrednega dejanja",
          "armHome": "Vklopi – doma",
          "armAway": "Vklopi – odsoten",
          "armNight": "Vklopi – ponoči",
          "disarm": "Izklopi"
        },
        "cooldown": "Sekunde premora branja",
        "empty": "Bralniki značk MQTT še niso nastavljeni.",
        "add": "Dodaj bralnik značk MQTT",
        "subscriptionCount": "Naročnin bralnika značk: {{count}}",
        "subscriptionCount_one": "Naročnina bralnika značk: {{count}}",
        "subscriptionCount_two": "Naročnini bralnika značk: {{count}}",
        "subscriptionCount_few": "Naročnine bralnika značk: {{count}}",
        "defaultName": "Bralnik značk MQTT",
        "readerIdentity": "Identiteta bralnika",
        "scanFormat": "Oblika dohodnega branja",
        "authenticationBehavior": "Vedenje overjanja",
        "safetyTiming": "Varnost in časovni potek",
        "nameHelp": "Prijazno ime, prikazano v RUBISE Home Alarm.",
        "topicHelp": "Natančna tema, na katero ta bralnik objavlja branja značk.",
        "payloadFormatHelp": "Izberite, ali bralnik poverilnico pošlje kot navadno besedilo ali znotraj vsebine JSON. Navadno besedilo uporabi celotno vsebino kot vrednost poverilnice.",
        "jsonPathHelp": "Polje JSON, ki vsebuje prebrano značko ali UID.",
        "formatHelp": "Kako naj RUBISE razlaga vrednost poverilnice iz tega bralnika.",
        "pendingActionHelp": "Uspešno branje odobri eno dovoljeno dejanje Pametne kartice alarma za 30 sekund. Upravljane plošče lahko tudi najprej predstavijo dejanje in nato zahtevajo branje.",
        "identityOnlyHelp": "Branja prepoznajo znano poverilnico, vendar ne spremenijo stanja alarma.",
        "directActionHelp": "Branja lahko zahtevajo izbrano dejanje prek običajnega postopka alarma.",
        "authenticationPolicyHelp": "Izberite, ali zadošča samo značka ali ta bralnik zahteva tudi PIN.",
        "modeReview": "Ta bralnik je bil tu prej nastavljen na »{{chosen}}«, vendar še vedno deluje kot »{{current}}«. Kaj želite uporabiti?",
        "useMode": "Uporabi: {{mode}}",
        "trustLimit": "Zaupanje bralniku je prenizko za ta način. Branja so zavrnjena ali samo identificirajo osebo.",
        "directActionSelectHelp": "Dejanje, ki ga zahteva ta bralnik v načinu Neposredno dejanje.",
        "cooldownHelp": "Za ta čas prezri ponovljena branja iste poverilnice s tega bralnika.",
        "trust": {
          "trusted": "Zaupanja vreden",
          "untrusted": "Nezaupanja vreden",
          "enrollmentOnly": "Samo vpis"
        },
        "deleteReader": "Izbriši bralnik"
      },
      "diagnostics": {
        "title": "Diagnostika MQTT",
        "description": "Preglejte zdravje mostu, naročnine, prejete bajte vsebine, odločitve povezav in cevovod senzorjev, ne da bi spremenili stanje alarma.",
        "bridgeHealth": "Zdravje mostu",
        "bridge": "Most MQTT",
        "bridgeEnabled": "Most omogočen",
        "haMqtt": "MQTT Home Assistant",
        "subscriptions": "Vse naročnine",
        "bindingSubscriptions": "Teme povezav senzorjev",
        "tagSubscriptions": "Teme bralnikov značk",
        "commandSubscription": "Naročnina na ukaze",
        "lastMessage": "Zadnje sporočilo MQTT",
        "activeBindings": "Povezave senzorjev MQTT",
        "topic": "Tema",
        "expectedActive": "Pričakovano aktivno/odprto",
        "expectedInactive": "Pričakovano neaktivno/zaprto",
        "lastResult": "Zadnji rezultat",
        "inspect": "Preglej",
        "listenNext": "Poslušaj v bližini",
        "testPayload": "Preizkusna vsebina",
        "openSensor": "Odpri senzorje",
        "noBindings": "Povezave stanj MQTT niso nastavljene.",
        "liveInspector": "Pregledovalnik sporočil v živo",
        "listening": "Poslušanje",
        "notListening": "Ne posluša",
        "scope": "Obseg poslušanja",
        "scopeConfigured": "Promet nastavljenih povezav",
        "scopeBinding": "Izbrana povezava in bližnje teme",
        "scopeAllRubise": "Ves promet osnovne teme RUBISE",
        "binding": "Povezava senzorja",
        "duration": "Trajanje",
        "startListening": "Začni poslušati",
        "stopListening": "Ustavi poslušanje",
        "clear": "Počisti diagnostiko",
        "listeningUntil": "Začasni poslušalec se ustavi ob {{time}}.",
        "noEvents": "V tem diagnostičnem medpomnilniku ni bilo opaženih sporočil MQTT.",
        "dryRun": "Poskusni zagon",
        "simulateRetained": "Ovrednoti kot ohranjeno sporočilo",
        "evaluate": "Ovrednoti",
        "wouldAccept": "Ta vsebina bi bila sprejeta.",
        "wouldReject": "Ta vsebina bi bila zavrnjena.",
        "noPublishNoAlarm": "Ta preizkus ne objavi MQTT, ne posodobi senzorja in ne vpliva na alarm.",
        "rawPayload": "Neobdelana vsebina",
        "escapedPayload": "Vsebina z ubežnimi znaki",
        "hexPreview": "Šestnajstiški bajti",
        "payloadLength": "Dolžina vsebine",
        "normalizedPayload": "Normalizirana vsebina",
        "expectedValues": "Pričakovane vrednosti",
        "mappingResult": "Rezultat preslikave",
        "generatedCommands": "Preizkusni ukazi, pripravljeni za kopiranje",
        "windowsCmd": "Ukazni poziv Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Ukazni poziv Windows ne odstrani enojnih narekovajev. Uporabite -m OPEN, ne -m 'OPEN', sicer apostrofi postanejo del vsebine MQTT.",
        "retained": "ohranjeno",
        "notRetained": "ni ohranjeno",
        "bindingMatched": "Ujeta povezava {{id}}",
        "noBindingMatched": "Nobena povezava se ni ujemala s to temo",
        "closestTopic": "Najbližja nastavljena tema: {{topic}}",
        "sensitivePayloadHidden": "Občutljiva vsebina skrita",
        "loadFailed": "Diagnostike MQTT ni bilo mogoče naložiti.",
        "listenFailed": "Poslušalca diagnostike MQTT ni bilo mogoče zagnati.",
        "stopFailed": "Poslušalca diagnostike MQTT ni bilo mogoče ustaviti.",
        "evaluateFailed": "Te vsebine MQTT ni bilo mogoče ovrednotiti.",
        "clearFailed": "Diagnostike MQTT ni bilo mogoče počistiti.",
        "health": {
          "healthy": "Zdravo",
          "never_received": "Čakanje na prvo sporočilo",
          "repeated_unmapped_payloads": "Vsebine niso preslikane",
          "subscription_missing": "Ni naročeno",
          "binding_conflict": "Navzkrižje tem",
          "sensor_disabled": "Senzor onemogočen",
          "binding_disabled": "Povezava onemogočena"
        },
        "results": {
          "observed": "Opaženo",
          "accepted": "Sprejeto",
          "rejected": "Zavrnjeno",
          "passed": "Uspešno",
          "failed": "Ni uspelo",
          "changed": "Spremenjeno",
          "unchanged": "Nespremenjeno",
          "submitted": "Posredovano",
          "presentation_only": "Samo prikaz",
          "not_reached": "Ni doseženo",
          "not_run_dry_test": "Ni izvedeno v poskusnem preizkusu",
          "absent": "Odsoten",
          "ignored": "Prezrto"
        },
        "reasons": {
          "invalid_payload": "Vsebine ni bilo mogoče dekodirati ali razčleniti.",
          "payload_not_mapped": "Normalizirana vrednost se ne ujema z nobeno od nastavljenih vrednosti te povezave.",
          "sensor_id_mismatch": "ID senzorja v skupni temi pripada drugi povezavi.",
          "retained_message_ignored": "Varnostni pravilnik ohranjenih sporočil je to sporočilo zavrnil.",
          "topic_not_matched": "Tema se natančno ne ujema z nobeno nastavljeno povezavo.",
          "internal_error": "Cevovod obdelave senzorjev je varno odpovedal.",
          "duplicate_state": "Senzor je ponovil stanje, ki ga je že sporočil.",
          "auto_clear": "Senzor se je po zakasnitvi sprostitve vrnil v mirno stanje.",
          "retrigger_suppressed": "Ponovitev istega dogodka znotraj okna ponovitve.",
          "retained_state_only": "Ohranjeno sporočilo je nastavilo trenutno stanje brez sprožitve.",
          "state_field_absent": "Sporočilo nima polja stanja (na primer posodobitev samo baterije), zato se stanje senzorja ne spremeni."
        },
        "stages": {
          "message_received": "Sporočilo prejeto",
          "binding_match": "Tema se ujema s povezavo",
          "binding_enabled": "Povezava omogočena",
          "payload_decode": "Dekodiranje UTF-8",
          "retained_policy": "Pravilnik ohranjenih sporočil",
          "payload_parse": "Razčlenitev vsebine",
          "sensor_id_match": "ID senzorja v skupni temi",
          "normalization": "Normalizacija",
          "payload_mapping": "Preslikava vsebine",
          "activity_coalescing": "Združevanje zgodovine dejavnosti",
          "sensor_pipeline": "Kanonični cevovod senzorjev",
          "state_field": "Polje stanja",
          "payload_size": "Velikost vsebine"
        },
        "pipelineResult": "Cevovod senzorjev",
        "submittedToPipeline": "Posredovano običajnemu cevovodu senzorjev alarma",
        "notSubmittedToPipeline": "Ni posredovano",
        "overviewHelp": "Preglejte naročnine povezav senzorjev, nedavne rezultate preslikave in varno diagnostiko vsebine.",
        "openDiagnostics": "Odpri diagnostiko",
        "identicalRepeated": "Opaženih enakih zavrnjenih sporočil: {{count}}; prikazano kot en omejen diagnostični zapis.",
        "identicalRepeated_one": "Opaženo enako zavrnjeno sporočilo: {{count}}; prikazano kot en omejen diagnostični zapis.",
        "identicalRepeated_two": "Opažena enaka zavrnjena sporočila: {{count}}; prikazano kot en omejen diagnostični zapis.",
        "identicalRepeated_few": "Opažena enaka zavrnjena sporočila: {{count}}; prikazano kot en omejen diagnostični zapis.",
        "qos": "QoS",
        "scopeTopic": "Ena tema",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_two": "{{count}} min",
        "durationMinutes_few": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Upravitelj MQTT",
      "subtitle": "Nastavite neobvezni most MQTT za objavljanje stanja, varne ukaze, sprejem dogodkov senzorjev, povezave posameznih senzorjev in odkrivanje.",
      "sections": {
        "overview": "Pregled",
        "publishing": "Objavljanje",
        "commands": "Ukazi",
        "sensors": "Senzorji",
        "discovery": "Odkrivanje",
        "advanced": "Napredno",
        "tagReaders": "Bralniki značk",
        "help": "Pomoč",
        "diagnostics": "Diagnostika"
      },
      "fields": {
        "securityEvents": "Objavi varnostne dogodke",
        "integrationEvents": "Objavi dogodke integracije",
        "schema": "Shema MQTT",
        "topicSummary": "Povzetek tem",
        "commandExample": "Primer ukaza",
        "sensorEventExample": "Primer dogodka senzorja"
      },
      "warnings": {
        "mqttUnavailable": "Da bi MQTT postal na voljo, nastavite integracijo MQTT v Home Assistant s posrednikom, nato tukaj uporabite Znova naloži most MQTT.",
        "commandTopicEnabled": "Ukazi MQTT lahko upravljajo alarm. To uporabljajte samo z zaupanja vrednim posrednikom in omrežjem.",
        "commandsWithoutPin": "Ukazi brez PIN so manj varni. Zahtevajte PIN, razen če je vir popolnoma zaupanja vreden.",
        "disarmWithoutPin": "Izklop brez PIN ni varna, razen če sta vaš posrednik in omrežje strogo zaupanja vredna.",
        "genericSensorEvents": "Splošni dogodki senzorjev MQTT vstopijo v običajni cevovod senzorjev alarma.",
        "unknownSensors": "Neznani senzorji MQTT so dovoljeni. Previdno preglejte imena virov in ID-je.",
        "autoPromoteSensors": "Samodejno povišanje lahko ustvari upravljane senzorje iz novih ID-jev MQTT.",
        "retainEvents": "Ohranjena sporočila dogodkov lahko zmedejo naročnike in naj bodo običajno onemogočena.",
        "discoveryEnabled": "Odkrivanje MQTT je napredno in lahko v tem primerku Home Assistant ustvari podvojene entitete."
      },
      "actions": {
        "openMqttManager": "Odpri Upravitelja MQTT",
        "openSensors": "Povezave senzorjev nastavite v Senzorjih"
      },
      "status": {
        "bridge": "Most MQTT",
        "baseTopic": "Osnovna tema",
        "stateTopic": "Tema stanja",
        "commandTopic": "Tema ukazov",
        "genericSensorTopic": "Splošna tema senzorjev",
        "sensorBindings": "Povezave senzorjev",
        "discovery": "Odkrivanje",
        "reloaded": "Zahtevano je ponovno nalaganje mostu MQTT.",
        "testPublished": "Zahtevana je preizkusna objava MQTT.",
        "discoveryPublished": "Zahtevana je objava odkrivanja MQTT.",
        "discoveryCleared": "Zahtevano je čiščenje odkrivanja MQTT."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm vrednosti PIN nikoli ne objavi nazaj. Vsebine ukazov preveri obstoječa logika alarma.",
          "title": "Ukazi in rezultati ukazov",
          "description": "Najprej se naročite na temo rezultatov, nato objavite zahtevo. Podprti ukazi so PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS in DISARM.",
          "choose": "Primer ukaza",
          "code": "PIN uporabnika RUBISE je ohranjen kot niz v narekovajih, da se ohranijo vodilne ničle. PING in STATUS ga ne potrebujeta.",
          "requestId": "Korelacijska vrednost, ki jo ustvari odjemalec in se prekopira v rezultat ukaza.",
          "source": "Stabilno ime odjemalca, uporabljeno v kontekstu revizije in neobveznem filtru Dovoljeni viri.",
          "resultsTitle": "Obravnava rezultatov",
          "results": "accepted sporoča, ali je RUBISE zahtevo uporabil. Zavrnjen rezultat vsebuje varen razlog in trenutno stanje zaklepa.",
          "enabled": "Naročnina na ukaze je trenutno omogočena.",
          "disabled": "Naročnina na ukaze je trenutno onemogočena. Pred preizkušanjem jo omogočite v Ukazih.",
          "denials": "Pogosti razlogi za zavrnitev so invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed in retained_message_ignored."
        },
        "sensors": "Splošni sensor_event sprejema normaliziran JSON. Povezave MQTT posameznih senzorjev se nastavijo na vsakem upravljanem senzorju v zavihku Senzorji.",
        "advanced": "Te vrednosti so prikazane za odjemalce MQTT in diagnostiko. Vrednosti podatkov, ključi načinov, imena dogodkov in imena tem ostanejo tehnični.",
        "securityEvents": "Objavi dogodke življenjskega cikla alarma/varnosti, kot so zaklep, SOS in zavrnitev ukaza, kadar so na voljo.",
        "integrationEvents": "Objavi izbrane dogodke mostu/integracij, kot je dejavnost RF Bridge ali ESPHome, kadar je omogočeno.",
        "intro": "Spoznajte, kako povezati odjemalce MQTT s posrednikom, ki ga uporablja Home Assistant, razumite teme RUBISE in zgradite varne ukaze, dogodke senzorjev, povezave in branja značk.",
        "platform": "Primer oblike",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Lupina Linux / macOS",
          "raw": "Neobdelana vsebina ali tema"
        },
        "bridgeAvailable": "MQTT na voljo · aktivnih naročnin: {{count}}",
        "bridgeAvailable_one": "MQTT na voljo · aktivna naročnina: {{count}}",
        "bridgeAvailable_two": "MQTT na voljo · aktivni naročnini: {{count}}",
        "bridgeAvailable_few": "MQTT na voljo · aktivne naročnine: {{count}}",
        "bridgeUnavailable": "MQTT ni na voljo ali je prekinjen",
        "copy": "Kopiraj",
        "copied": "Kopirano",
        "copyLabel": "Kopiraj {{label}}",
        "copySuccess": "Primer MQTT kopiran.",
        "copyFailed": "Brskalnik tega primera MQTT ni mogel kopirati.",
        "broker": {
          "title": "Nastavitev posrednika in povezave",
          "description": "Posrednik MQTT je strežnik sporočil, ki si ga delijo Home Assistant, RUBISE in odjemalci MQTT. RUBISE uporablja integracijo MQTT v Home Assistant; se ne povezuje neposredno s posrednikom in ne hrani poverilnic posrednika.",
          "whereTitle": "Kje deluje posrednik",
          "whereBody": "Uporabite dodatek posrednika Mosquitto v Home Assistant OS, drug zaupanja vreden računalnik v lokalnem omrežju ali drugega posrednika, ki je že nastavljen za Home Assistant.",
          "addressTitle": "Kateri naslov uporabiti",
          "addressBody": "127.0.0.1 pomeni računalnik, na katerem teče mosquitto_pub. Z drugega računalnika uporabite ime gostitelja ali naslov IP posrednika v lokalnem omrežju.",
          "integrationTitle": "Povezava Home Assistant",
          "integrationBody": "V Nastavitve → Naprave in storitve → MQTT nastavite gostitelja posrednika, vrata, overjanje in nastavitve TLS. Upravitelj MQTT postane na voljo, ko se Home Assistant poveže.",
          "securityTitle": "Vrata in varnost",
          "securityBody": "Vrata 1883 običajno pomenijo nešifriran MQTT, 8883 pa običajno MQTT prek TLS, vendar uporabite vrednosti, nastavljene na vašem posredniku. Teme ukazov ohranite v zaupanja vrednem omrežju.",
          "stepInstall": "Namestite ali določite posrednika MQTT in ustvarite poverilnice po dokumentaciji posrednika.",
          "stepIntegration": "Povežite integracijo MQTT v Home Assistant s tem posrednikom in potrdite, da je na voljo.",
          "stepEnable": "Omogočite most MQTT RUBISE, nato omogočite samo dohodne funkcije, ki jih nameravate uporabljati.",
          "stepSubscribe": "Pred objavo preizkusne zahteve se naročite na temo statusa ali rezultata.",
          "authNote": "Overjeni odjemalci bodo morda potrebovali -u <USERNAME> in varno možnost gesla svojega odjemalca. Možnosti TLS, kot je --cafile, dodajte samo, če jih posrednik zahteva. RUBISE teh argumentov odjemalca nikoli ne hrani."
        },
        "topics": {
          "title": "Teme in smer sporočil",
          "description": "Tema je poimenovan kanal, ki ga uporabljajo objavitelji in naročniki. Te vrednosti sledijo trenutni nastavitvi RUBISE.",
          "purpose": "Namen",
          "topic": "Trenutna tema",
          "direction": "Smer",
          "behavior": "Vedenje",
          "availability": "Razpoložljivost",
          "availabilityDescription": "Ohranjeno stanje mostu na voljo/brez povezave.",
          "state": "Preprosto stanje",
          "stateDescription": "Ohranjeno strojno berljivo stanje alarma.",
          "status": "Razširjeni status",
          "statusDescription": "Ohranjeni status JSON za nadzorne plošče in plošče.",
          "events": "Tok dogodkov",
          "eventsDescription": "Neohranjeni dogodki alarma, varnosti, integracij in neobvezni dogodki senzorjev.",
          "commands": "Ukazi",
          "commandsDescription": "Neohranjene zahteve, ki jih RUBISE prejme in preveri.",
          "commandResults": "Rezultati ukazov",
          "commandResultsDescription": "Neohranjen rezultat sprejeto ali zavrnjeno, povezan z request_id.",
          "sensorEvents": "Splošni dogodki senzorjev",
          "sensorEventsDescription": "Neohranjeni normalizirani JSON senzorjev, ki ga prejme RUBISE.",
          "retainWarning": "Razpoložljivost, stanje in status ohranite, ko je koristen trenutni posnetek. Ukazov, splošnih dogodkov senzorjev ali branj značk nikoli ne ohranjajte."
        },
        "direction": {
          "inbound": "Odjemalec → RUBISE",
          "outbound": "RUBISE → posrednik"
        },
        "genericSensors": {
          "title": "Splošni dogodki senzorjev",
          "description": "Uporabite sensor_event, kadar lahko objavitelj pošlje popoln normaliziran objekt senzorja z ID, vrsto, dogodkom in stanjem.",
          "enabled": "Sprejem splošnih dogodkov senzorjev je trenutno omogočen.",
          "disabled": "Sprejem splošnih dogodkov senzorjev je trenutno onemogočen. Pred preizkušanjem ga omogočite v Senzorjih.",
          "distinction": "Splošni dogodki senzorjev že opisujejo normaliziran dogodek RUBISE. Povezave posameznih senzorjev pa obstoječo preprosto vsebino stanja naprave pretvorijo v to normalizirano obliko."
        },
        "bindings": {
          "title": "Povezave MQTT posameznih senzorjev",
          "description": "Povezave stanj MQTT se nastavijo na upravljanih senzorjih v zavihku Senzorji. Naročijo se na obstoječo temo naprave in njeno besedilno ali JSON stanje pretvorijo v dogodek senzorja RUBISE.",
          "openSensors": "Odpri senzorje",
          "stepNew": "Za nov senzor MQTT odprite Senzorji → Senzorji MQTT → Dodaj senzor MQTT.",
          "stepExisting": "Obstoječi upravljani senzor uredite in dodajte povezavo teme stanja MQTT.",
          "stepConfigure": "Nastavite natančno temo, obliko vsebine, QoS, sprejete vrednosti, poti JSON in pravilnik ohranjenih sporočil.",
          "stepReload": "Shranite senzor in znova naložite most MQTT, kadar spremenjena naročnina še ni aktivna.",
          "choose": "Nastavljena povezava",
          "topic": "Natančna tema",
          "format": "Oblika in QoS",
          "acceptedActive": "Vrednosti odprto / aktivno",
          "acceptedInactive": "Vrednosti zaprto / neaktivno",
          "paths": "Poti JSON: stanje={{state}}, ID senzorja={{id}}, zahtevani ID={{match}}. To so preproste poti s pikami, ne polni JSONPath.",
          "mapping": "Seznami besedilnih vsebin so natančni in razlikujejo velike in male črke. Kontaktni senzorji preslikajo vrednosti odprto/zaprto v kontaktna stanja; senzorji gibanja in drugi preslikajo nastavljene vrednosti aktivno/neaktivno glede na vrsto upravljanega senzorja.",
          "observability": "Zavrnjene vsebine povezav nikoli ne sprožijo alarma. Varni razlogi se beležijo, MQTT_SENSOR_EVENT_REJECTED pa se odda v tok dogodkov, kadar je objavljanje dogodkov na voljo; PIN-i in skrivnosti poverilnic niso vključeni.",
          "noBindings": "Povezave stanj MQTT niso nastavljene. Uporabite Odpri senzorje, da ustvarite eno, nato se vrnite sem po prilagojene primere.",
          "bridgeDisabled": "Most MQTT je onemogočen.",
          "globalDisabled": "Globalne povezave senzorjev MQTT so onemogočene.",
          "sensorDisabled": "Upravljani senzor je onemogočen.",
          "bindingDisabled": "Ta povezava je onemogočena.",
          "topicMissing": "Ta povezava nima teme.",
          "wildcardTopic": "Teme z nadomestnimi znaki za povezave senzorjev niso dovoljene.",
          "reservedTopic": "Ta tema je v navzkrižju z rezervirano temo RUBISE.",
          "ready": "Ta povezava je primerna za naročnino.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Bralniki značk MQTT",
          "description": "Bralnik značk se naroči na eno natančno temo in poverilnico predstavi enotnemu sistemu identitet. Ni isto kot tema ukazov alarma.",
          "choose": "Nastavljen bralnik",
          "topic": "Natančna tema branja",
          "payload": "Oblika vsebine in pot JSON",
          "mode": "Način bralnika",
          "policy": "Overjanje in normalizacija",
          "noReaders": "Bralniki značk MQTT niso nastavljeni. Dodajte enega v Bralniki značk, da ustvarite prilagojen primer.",
          "safety": "Neznane poverilnice privzeto ne naredijo ničesar. Ohranjena branja so zavrnjena, ponovljeni ID-ji dogodkov in premori preprečujejo podvajanje, vsako dejanje alarma pa še vedno uporablja običajen postopek odobritve."
        },
        "examples": {
          "subscribeStatus": "Naroči se na razširjeni status",
          "subscribeResults": "Naroči se na rezultate ukazov",
          "publishCommand": "Objavi izbrani ukaz",
          "publishSensorEvent": "Objavi splošni dogodek senzorja",
          "publishBindingActive": "Objavi stanje povezave odprto ali aktivno",
          "publishBindingInactive": "Objavi stanje povezave zaprto ali neaktivno",
          "publishTagScan": "Objavi branje bralnika značk"
        },
        "rejections": {
          "reason": "Razlog",
          "meaning": "Pomen",
          "action": "Kaj preveriti",
          "effect": "Učinek na alarm",
          "invalidPayload": "Razčlenitev JSON ali vsebine ni uspela.",
          "notMapped": "Opaženo stanje se ni ujemalo z nobenim od nastavljenih seznamov vsebin.",
          "idMismatch": "Sporočilo JSON v skupni temi pripada drugemu ID senzorja.",
          "retained": "Posrednik je sporočilo označil kot ohranjeno in varnostni pravilnik ga je zavrnil.",
          "internal": "Normaliziran cevovod senzorjev ni bil na voljo ali obdelava ni uspela.",
          "noSubscription": "Brez naročnine",
          "noSubscriptionMeaning": "RUBISE sporočila ni nikoli prejel, ker most, globalna povezava, senzor, povezava ali tema ni aktivna.",
          "checkJson": "Preverite JSON in nastavljene poti s pikami.",
          "checkLists": "Natančno uskladite črkovanje in velike/male črke s sprejetimi vrednostmi.",
          "checkId": "Preverite json_sensor_id_path in match_sensor_id.",
          "publishWithoutRetain": "Objavite brez zastavice retain.",
          "checkLogs": "Preglejte varne dnevnike Home Assistant in razpoložljivost mostu.",
          "reload": "Omogočite vsa vrata, uporabite natančno nerezervirano temo in znova naložite most.",
          "noTrigger": "Zavrnjeno; brez sprožitve alarma.",
          "intentionalIgnore": "Prezrto za to povezavo.",
          "notReceived": "Noben dogodek ne doseže cevovoda senzorjev."
        },
        "troubleshooting": {
          "title": "Odpravljanje težav in varnost",
          "unavailable": "MQTT ni na voljo pomeni, da Home Assistant ni povezan s posrednikom ali integracija MQTT ni naložena.",
          "noResult": "Če ukazi ne dajo rezultata, se najprej naročite, preverite natančne trenutne teme, omogočite rezultate ukazov in potrdite, da je vir dovoljen.",
          "invalidPayload": "Za produkcijo uporabljajte pravi JSON. Uporabniki PowerShell naj raje uporabijo ConvertTo-Json, da se izognejo odstranjevanju narekovajev.",
          "retained": "Pred ponovno povezavo odjemalcev odstranite ohranjena sporočila ukazov, senzorjev ali branj s posrednika.",
          "reload": "Ko se naročnine ne posodobijo, po spremembi tem, povezav, bralnikov ali nastavitev odkrivanja znova naložite most MQTT.",
          "privacy": "RUBISE v objavljenih rezultatih ali običajni diagnostiki ne vključuje vrednosti PIN, neobdelanih poverilnic ali gesel posrednika."
        }
      },
      "errors": {
        "actionFailed": "Dejanje MQTT ni uspelo."
      },
      "modern": {
        "editReader": "Uredi bralnik",
        "attention": "Zahteva pozornost",
        "bridgeHealth": "Zdravje mostu",
        "section": "Razdelek Upravitelja MQTT",
        "subscriptions": "Naročnine",
        "inbound": "Dohodne funkcije",
        "security": "Varnostna drža",
        "outbound": "Odhodno objavljanje",
        "summary": "Operativni povzetek MQTT",
        "collapseReader": "Strni nastavitve bralnika",
        "outboundHelp": "Kanali stanja in dogodkov, ki jih objavlja RUBISE.",
        "noAttention": "Nobeno opozorilo konfiguracije MQTT ne zahteva pozornosti.",
        "attentionHelp": "Nastavitve ali pogoji izvajanja, ki jih je vredno pregledati.",
        "securityHelp": "Zaščite z velikim vplivom in neobvezno vedenje odkrivanja.",
        "schemaHelp": "Trenutna shema MQTT RUBISE in register nastavljenih tem.",
        "bridgeHealthHelp": "Razpoložljivost MQTT Home Assistant in povzetek trenutne povezave RUBISE.",
        "advancedDescription": "Preglejte aktivno shemo, register tem in varne primere vsebine.",
        "tagReadersDescription": "Upravljajte zaupanja vredne bralnike poverilnic MQTT, ne da bi razkrili vrednosti poverilnic.",
        "sensorsDescription": "Sprejemajte normalizirane dogodke senzorjev in upravljajte povezave stanj MQTT posameznih senzorjev.",
        "inboundHelp": "Ukazi, dogodki senzorjev, povezave in bralniki poverilnic, ki jih RUBISE sprejema.",
        "discoveryDescription": "Objavite neobvezne entitete odkrivanja MQTT za Home Assistant in izberite ustrezne vire upravljanih senzorjev.",
        "publishingDescription": "Izberite, kateri tokovi stanja in dogodkov RUBISE se objavljajo in kako se obravnava ohranjeno stanje.",
        "overviewDescription": "Na hitro preglejte zdravje mostu, odhodno objavljanje, dohodne kontrole in varnostne nastavitve.",
        "commandsDescription": "Upravljajte alarm prek zaupanja vredne teme ukazov MQTT z obstoječim postopkom odobritve."
      },
      "sensorsTab": {
        "add": "Dodaj senzor MQTT",
        "turnOn": "Vklopi",
        "listTitle": "Senzorji MQTT",
        "online": "Na voljo",
        "offline": "Brez povezave",
        "silent": "Tiho",
        "tamper": "Sabotaža",
        "healthSensors": "Senzorji MQTT",
        "listen": "Poslušaj",
        "lowBatteryCount": "Šibka baterija",
        "healthTitle": "Zdravje senzorjev",
        "state": "Stanje: {{value}}",
        "edit": "Uredi v Senzorjih",
        "battery": "Baterija {{value}} %",
        "batteryLow": "Šibka baterija {{value}} %",
        "open": "Odpri senzorje MQTT",
        "lastMessage": "Zadnje sporočilo: {{value}}",
        "importZigbee2mqtt": "Uvozi iz Zigbee2MQTT",
        "genericTitle": "Napredno: skupna tema dogodkov senzorjev",
        "empty": "Senzorjev MQTT še ni. Uporabite Dodaj senzor MQTT.",
        "healthHelp": "Stanje povezave, baterija in tišina senzorjev MQTT.",
        "inputOff": "Vhod senzorjev MQTT je izklopljen, zato so senzorji MQTT prezrti.",
        "summary": "Senzorji: {{sensors}} · Na voljo: {{online}} · Brez povezave: {{offline}} · Zahtevajo pozornost: {{attention}}",
        "description": "Senzorji, ki poročajo prek MQTT, z njihovim zdravjem. Senzorje dodajte tukaj ali v Senzorjih."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Vklopi – odsoten",
          "arm_home": "Vklopi – doma",
          "arm_night": "Vklopi – ponoči",
          "arm_vacation": "Vklopi – dopust",
          "arm_custom_bypass": "Vklopi – prilagojena izključitev",
          "disarm": "Izklopi"
        },
        "compatible": "Združljivo",
        "title": "Oblika ukazov",
        "strict": "Strogo (RUBISE)",
        "shellExample": "Preizkus iz ukazne vrstice",
        "haExample": "Alarmna plošča MQTT Home Assistant",
        "stateNames": "Imena stanj v temi stanja",
        "help": "Izberite, kaj tema ukazov sprejema.",
        "payloadNames": "Imena ukazov (za standardna imena pustite prazno)",
        "disarmNeedsCode": "V združljivem načinu izklop vedno zahteva kodo.",
        "stateNamesHelp": "Pustite prazno, da se objavijo imena stanj Home Assistant (armed_away, disarmed …). Ime nastavite samo, če vaša tipkovnica pričakuje drugo.",
        "strictHelp": "Vsak vklop ali izklop mora vsebovati ID zahteve in čas poteka. Ponovljena ali zamujena sporočila so zavrnjena. To uporabite za lastne avtomatizacije in naprave RUBISE.",
        "compatibleHelp": "Sprejema, kar pošiljajo standardne tipkovnice alarma MQTT: navaden ARM_AWAY ali DISARM ali JSON z ukazom in kodo. To uporabite za alarmno ploščo MQTT Home Assistant, tipkovnice v slogu Alarmo in stenske tablice.",
        "compatibleRisk": "Vsak, ki lahko objavlja v to temo, lahko poskusi ukaze. Izklop v tem načinu vedno zahteva kodo, napačne kode pa se štejejo v zaklep PIN. Posrednika zaščitite z uporabniškim imenom in geslom."
      },
      "getStarted": {
        "fix": {
          "zones": "Odpri cone",
          "haMqtt": "Nastavi MQTT",
          "broker": "Odpri nastavitve MQTT"
        },
        "status": {
          "broker": "Posrednik prekinjen",
          "haMqtt": "Integracija MQTT v Home Assistant ni nastavljena"
        },
        "steps": {
          "input": "Vhod senzorjev MQTT vklopljen",
          "haMqtt": "Integracija MQTT v Home Assistant",
          "sensors": "Dodanih senzorjev MQTT: {{count}}",
          "sensors_one": "Dodan senzor MQTT: {{count}}",
          "sensors_two": "Dodana senzorja MQTT: {{count}}",
          "sensors_few": "Dodani senzorji MQTT: {{count}}",
          "broker": "Povezano s posrednikom MQTT",
          "zones": "Senzorji v coni: {{count}} od {{total}}",
          "zones_one": "Senzorji v coni: {{count}} od {{total}}",
          "zones_two": "Senzorji v coni: {{count}} od {{total}}",
          "zones_few": "Senzorji v coni: {{count}} od {{total}}"
        },
        "title": "Začnite s senzorji MQTT",
        "help": {
          "input": "Vklopi most MQTT in povezave posameznih senzorjev.",
          "sensors": "Vodena nastavitev posluša, medtem ko sprožite vsak senzor.",
          "haMqtt": "Dodajte integracijo MQTT v Nastavitve → Naprave in storitve.",
          "broker": "Preverite, ali posrednik deluje in ali se integracija MQTT lahko prijavi.",
          "zones": "Senzor brez cone šteje v vsakem načinu vklopa."
        },
        "description": "Nekaj korakov od brez MQTT do senzorjev, ki ščitijo vaš dom."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge notranji",
      "externalRfBridge": "RF Bridge zunanji",
      "mqtt": "MQTT",
      "haEntity": "Entiteta HA",
      "custom": "Po meri",
      "unknown": "Neznano",
      "unmanaged": "Neupravljano",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Izklopljeno",
        "arming": "Vklapljanje",
        "arming_home": "Vklapljanje – doma",
        "arming_away": "Vklapljanje – odsoten",
        "armed_home": "Vklopljeno – doma",
        "armed_away": "Vklopljeno – odsoten",
        "armed_night": "Vklopljeno – ponoči",
        "armed_vacation": "Vklopljeno – dopust",
        "armed_custom_bypass": "Vklopljeno – prilagojena izključitev",
        "pending": "Zakasnitev vstopa",
        "triggered": "Alarm sprožen",
        "unavailable": "Ni na voljo",
        "unknown": "Neznano",
        "lockedOut": "Zaklenjeno"
      },
      "actions": {
        "armHome": "Vklopi – doma",
        "armAway": "Vklopi – odsoten",
        "armNight": "Vklopi – ponoči",
        "armVacation": "Vklopi – dopust",
        "armCustomBypass": "Vklopi – po meri",
        "disarm": "Izklopi",
        "clear": "Počisti",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "Zgodovina",
        "guidedTest": "Zaženi vodeni preizkus alarma"
      },
      "timers": {
        "exit_delay": "Zakasnitev izhoda",
        "entry_delay": "Zakasnitev vstopa",
        "trigger_timeout": "Čas trajanja alarma",
        "lockout": "Zaklep PIN"
      },
      "messages": {
        "ready": "Pripravljeno",
        "readyToArm": "Pripravljeno za vklop",
        "sensorsActive": "Aktivnih senzorjev: {{count}}",
        "sensorsActive_one": "Aktiven senzor: {{count}}",
        "sensorsActive_two": "Aktivna senzorja: {{count}}",
        "sensorsActive_few": "Aktivni senzorji: {{count}}",
        "noModesEnabled": "Noben način vklopa ni omogočen. Načine nastavite v RUBISE Home Alarm.",
        "enterPin": "Vnesite PIN",
        "pinRequired": "Potreben je PIN",
        "wrongPin": "Napačen PIN",
        "pinLocked": "PIN zaklenjen",
        "commandAccepted": "Ukaz sprejet",
        "commandUnavailable": "Ukaz ni na voljo",
        "commandNotAllowed": "Ukaz ni dovoljen",
        "missingCode": "Potreben je PIN",
        "invalidPayload": "Neveljavna vsebina ukaza",
        "triggeredBy": "Sprožil: {{sensor}}",
        "recentActivity": "Nedavna dejavnost",
        "activeSensors": "Aktivni senzorji",
        "lastAction": "Zadnje dejanje",
        "sourceHealth": "Stanje virov",
        "configError": "Za to kartico nastavite entiteto alarm_control_panel.",
        "eventsUnavailable": "Posodobitve v živo niso na voljo; morda bo potrebno vsiljeno poizvedovanje.",
        "safetyGestureEnabled": "Varnostna kretnja omogočena"
      },
      "editor": {
        "layout": "Postavitev",
        "autoProfile": "Samodejni profil",
        "updateMode": "Način posodabljanja",
        "pinEntryMode": "Način vnosa PIN",
        "showRecentSensors": "Pokaži nedavne senzorje",
        "showActiveSensors": "Pokaži aktivne senzorje",
        "showZones": "Pokaži cone",
        "showSourceHealth": "Pokaži stanje virov",
        "sosEnabled": "Varnostna kretnja",
        "sosGesture": "Kretnja",
        "sosHoldSeconds": "Sekunde držanja",
        "activityTimeFormat": {
          "label": "Čas dejavnosti",
          "elapsed": "Pred kolikšnim časom",
          "clock": "Ura",
          "both": "Oboje"
        },
        "moreViewMode": {
          "label": "Pogled več podrobnosti",
          "takeover": "Zaslon kartice",
          "dialog": "Pojavno okno"
        },
        "iconUrl": {
          "label": "URL poljubne ikone",
          "description": "Neobvezen URL slike. Če ni na voljo, se uporabi znak RUBISE."
        },
        "hiddenAction": {
          "title": "Skrito dejanje",
          "enabled": "Omogoči skrito dejanje",
          "description": "Neobvezna skrita kretnja za nujna dejanja/SOS brez vidnega gumba SOS.",
          "gesture": "Kretnja",
          "gestures": {
            "disabled": "Onemogočeno",
            "cornerTopLeft": "Dolg pritisk na zgornji levi kot",
            "cornerTopRight": "Dolg pritisk na zgornji desni kot",
            "cornerBottomLeft": "Dolg pritisk na spodnji levi kot",
            "cornerBottomRight": "Dolg pritisk na spodnji desni kot",
            "holdDisarm": "Dolg pritisk na Izklopi",
            "holdPinButton": "Dolg pritisk na tipko tipkovnice"
          },
          "holdSeconds": "Trajanje pritiska",
          "pinButton": "Tipka tipkovnice",
          "confirm": "Zahtevaj potrditev",
          "disarmWarning": "Če Izklopi odpre potrditev s PIN, kot rezervo nastavite kretnjo s tipko tipkovnice."
        },
        "language": {
          "label": "Jezik",
          "auto": "Samodejno",
          "description": "Samodejno sledi jeziku plošče RUBISE, če je na voljo, nato jeziku Home Assistant, z angleščino kot rezervo."
        }
      },
      "pin": {
        "code": "Koda",
        "enterCode": "Vnesite kodo",
        "enterCodeForAction": "Vnesite kodo za dejanje: {{action}}"
      },
      "status": {
        "ready": "Pripravljeno",
        "readyToArm": "Pripravljeno za vklop",
        "protected": "Zaščiteno",
        "stateUnavailable": "Stanje ni na voljo",
        "alarmTriggered": "Alarm sprožen",
        "triggeredBy": "Sprožil: {{sensor}}",
        "entryDelay": "Zakasnitev vstopa · {{time}}",
        "exitDelay": "Zakasnitev izhoda · {{time}}",
        "lockedOutRemaining": "Zaklenjeno · {{time}}",
        "activeSensors": "Aktivnih senzorjev: {{count}}",
        "activeSensors_one": "Aktiven senzor: {{count}}",
        "activeSensors_two": "Aktivna senzorja: {{count}}",
        "activeSensors_few": "Aktivni senzorji: {{count}}",
        "lastSensor": "Zadnji senzor: {{sensor}}",
        "lastActivity": "Zadnja dejavnost: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktivni senzorji",
        "recentActivity": "Nedavna dejavnost"
      },
      "sensors": {
        "more": "+ še {{count}}",
        "more_one": "+ še {{count}}",
        "more_two": "+ še {{count}}",
        "more_few": "+ še {{count}}",
        "noneActive": "Ni aktivnih senzorjev",
        "noRecentActivity": "Ni nedavne dejavnosti"
      },
      "more": {
        "showAll": "Pokaži vse",
        "back": "Nazaj",
        "close": "Zapri",
        "recentActivityTitle": "Nedavna dejavnost",
        "activeSensorsTitle": "Aktivni senzorji",
        "count": "Elementov: {{count}}",
        "count_one": "Element: {{count}}",
        "count_two": "Elementa: {{count}}",
        "count_few": "Elementi: {{count}}"
      },
      "hiddenAction": {
        "ready": "Dejanje pripravljeno",
        "confirm": "Potrdi",
        "cancel": "Prekliči",
        "sent": "Dejanje poslano",
        "failed": "Dejanje ni uspelo",
        "prompt": "Potrdite to dejanje ali prekličite."
      },
      "sensorStates": {
        "open": "Odprto",
        "closed": "Zaprto",
        "detected": "Zaznano",
        "clear": "Mirno",
        "active": "Aktivno",
        "inactive": "Neaktivno",
        "wet": "Mokro",
        "dry": "Suho",
        "on": "Vklopljeno",
        "off": "Izklopljeno",
        "cleared": "Pomirjeno",
        "alarm": "Alarm",
        "triggered": "Sprožen",
        "motion": "Gibanje",
        "no_motion": "Brez gibanja",
        "normal": "Običajno",
        "idle": "Mirovanje",
        "activity": "Dejavnost"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Senzor po meri"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Sprejeto",
        "armingHome": "Vklapljanje – doma",
        "armingAway": "Vklapljanje – odsoten",
        "armingNight": "Vklapljanje – ponoči",
        "armingVacation": "Vklapljanje – dopust",
        "armingCustom": "Vklapljanje – po meri",
        "disarmed": "Izklopljeno",
        "sending": "Pošiljanje ...",
        "confirming": "Potrjevanje ...",
        "triggering": "Sprožanje ...",
        "codeRequired": "Potrebna je koda",
        "invalidCode": "Neveljavna koda",
        "lockedOut": "Zaklenjeno – {{time}}",
        "commandNotAllowed": "Ukaz ni dovoljen",
        "cannotArmOpenSensors": "Vklop ni mogoč – senzorji so odprti",
        "alarmUnavailable": "Alarm ni na voljo",
        "commandRejected": "Ukaz zavrnjen",
        "sosAcknowledged": "SOS potrjen",
        "sosCleared": "SOS zaključen"
      },
      "settings": {
        "title": "Kartica Pregleda",
        "description": "Nastavite kompaktno kartico alarma, prikazano na zavihku Pregled.",
        "theme": {
          "label": "Tema kartice",
          "description": "Izberite barvni slog kartice alarma v Pregledu.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Modra",
            "noir": "Noir",
            "red": "Rdeča",
            "gold": "Zlata",
            "green": "Zelena",
            "pink": "Roza",
            "auto": "Samodejno"
          }
        },
        "matchThemeElements": {
          "label": "Prilagodi kontrolnike kartice temi",
          "description": "Izbrano barvo teme uporabi za gumbe dejanj, poudarke tipkovnice, plošče dejavnosti, obrobe in sij. Kritična stanja alarma še vedno uporabljajo opozorilne barve."
        },
        "themeGlow": {
          "label": "Sij teme",
          "description": "Kartici doda mehek sij in odtenek barve teme. Za navadno kartico izklopite.",
          "options": {
            "off": "Izklopljeno",
            "soft": "Mehko",
            "full": "Polno"
          }
        },
        "showHeaderIcon": {
          "label": "Pokaži ikono glave",
          "description": "Ob naslovu kartice pokaži znak RUBISE ali lastno sliko."
        },
        "activeSensorLimit": {
          "label": "Prikazani aktivni senzorji",
          "description": "Nastavite na 0, da skrijete Aktivne senzorje. Za postavitve nadzora ali stenske plošče uporabite višje vrednosti."
        },
        "recentActivityLimit": {
          "label": "Prikazana nedavna dejavnost",
          "description": "Nastavite na 0, da skrijete Nedavno dejavnost."
        },
        "keypadMode": {
          "label": "Vedenje tipkovnice",
          "description": "Vedno pokaži je uporabno za stenske plošče.",
          "options": {
            "auto": "Pokaži, ko je potrebna",
            "always": "Vedno pokaži tipkovnico",
            "hidden": "Skrij tipkovnico"
          }
        },
        "pinPromptArm": {
          "label": "Poziv za PIN pri vklopu",
          "description": "Določa, kdaj kartica zahteva PIN pred vklopom. Preverjanja PIN v zaledju še vedno veljajo."
        },
        "pinPromptDisarm": {
          "label": "Poziv za PIN pri izklopu",
          "description": "Določa, kdaj kartica zahteva PIN pred izklopom. Preverjanja PIN v zaledju še vedno veljajo."
        },
        "pinPrompt": {
          "options": {
            "system": "Uporabi nastavitve alarma",
            "always": "Vedno vprašaj najprej",
            "onReject": "Vprašaj le, če je zahtevano"
          }
        },
        "fastFeedback": {
          "label": "Hitra vizualna povratna informacija",
          "description": "Kartico posodobi takoj, medtem ko čaka na potrditev stanja alarma od Home Assistant."
        },
        "showSensorSource": {
          "label": "Pokaži vir senzorja"
        },
        "showSensorDuration": {
          "label": "Pokaži trajanje senzorja"
        },
        "layout": {
          "label": "Postavitev kartice",
          "description": "Izberite, koliko podatkov prikaže kartica alarma v Pregledu.",
          "options": {
            "auto": "Samodejno",
            "compact": "Zgoščeno",
            "standard": "Standardno",
            "monitor": "Nadzor",
            "wallPanel": "Stenska plošča"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Zaslon za potrditev PIN",
          "description": "Pred pošiljanjem zaščitenih ukazov alarma pokaži osredotočen zaslon za potrditev PIN."
        },
        "pinTakeoverTimeout": {
          "label": "Časovna omejitev potrditve PIN",
          "description": "Kako dolgo zaslon za potrditev ostane odprt, preden se samodejno prekliče."
        },
        "keypadButtonSize": {
          "label": "Velikost tipk tipkovnice",
          "description": "Izberite velikost tipk tipkovnice na kartici alarma v Pregledu."
        },
        "keypadDensity": {
          "label": "Razmik tipkovnice",
          "description": "Izberite, kako tesno so razporejene tipke."
        },
        "unavailableGrace": {
          "label": "Odložni čas ob nedostopnosti",
          "description": "Zadnje znano stanje kartice naj ostane vidno toliko sekund, medtem ko se Home Assistant ponovno povezuje. Nastavite na 0, da se nedostopnost prikaže takoj."
        },
        "sos": {
          "title": "Prikaz SOS / Prisila",
          "description": "Določite, kako Pametna kartica alarma prikazuje aktivne nujne dogodke. Tiha prisila ostane skrita, razen če jo izrecno omogočite.",
          "showSosIncidents": {
            "label": "Pokaži dogodke SOS",
            "description": "Na kartici pokaži vidne dogodke SOS ali glasne panike."
          },
          "showDuressIncidents": {
            "label": "Pokaži dogodke prisile",
            "description": "Na tej kartici pokaži dogodke tihe prisile. Za skupne ali javne nadzorne plošče pustite izklopljeno."
          },
          "showButton": {
            "label": "Pokaži vidni gumb SOS",
            "description": "Doda gumb SOS, ki ga je treba držati za potrditev. Privzeto je onemogočen, da se prepreči nenamerno paniko."
          },
          "holdSeconds": {
            "label": "Čas držanja gumba SOS",
            "description": "Kako dolgo je treba držati vidni gumb SOS, preden se prikaže potrditev."
          },
          "showAcknowledge": {
            "label": "Pokaži dejanje potrditve",
            "description": "Kartici dovoli potrditev aktivnih dogodkov, kadar to dovoljuje pravilnik zaledja."
          },
          "showClear": {
            "label": "Pokaži dejanje zaključitve",
            "description": "Kartici dovoli zaključitev aktivnih dogodkov, kadar to dovoljuje pravilnik zaledja."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Zaslon za potrditev PIN",
        "pinTakeoverTimeout": "Časovna omejitev potrditve PIN",
        "keypadButtonSize": "Velikost tipk tipkovnice",
        "keypadDensity": "Razmik tipkovnice",
        "advancedKeypad": "Možnosti tipkovnice",
        "keypadMode": "Vedenje tipkovnice",
        "activeSensorLimit": "Prikazani aktivni senzorji",
        "recentActivityLimit": "Prikazana nedavna dejavnost"
      },
      "keypad": {
        "size": {
          "auto": "Samodejno",
          "small": "Majhna",
          "medium": "Srednja",
          "large": "Velika",
          "xl": "Zelo velika",
          "custom": "Po meri"
        },
        "density": {
          "compact": "Zgoščeno",
          "balanced": "Uravnoteženo",
          "comfortable": "Udobno"
        }
      },
      "takeover": {
        "title": "Potrdi ukaz",
        "prompt": "Za potrditev dejanja {{action}} vnesite veljaven PIN.",
        "cancel": "Prekliči",
        "ok": "V redu",
        "timeout": "Preklic čez {{seconds}} s",
        "accepted": "Ukaz sprejet",
        "cancelled": "Vnos PIN preklican",
        "expired": "Vnos PIN je potekel",
        "invalidPin": "Neveljaven PIN",
        "lockedOut": "Zaklenjeno",
        "commandRejected": "Ukaz zavrnjen"
      },
      "layouts": {
        "monitorLabel": "Nadzor senzorjev",
        "recentCount": "Nedavnih: {{count}}",
        "recentCount_one": "Nedaven: {{count}}",
        "recentCount_two": "Nedavna: {{count}}",
        "recentCount_few": "Nedavni: {{count}}"
      },
      "pin": {
        "sosControlGeneric": "Dejanje na voljo – vnesite kontrolni PIN",
        "sosControlAcknowledge": "SOS je aktiven – za potrditev vnesite kontrolni PIN za SOS",
        "sosControlClear": "SOS je aktiven – za zaključitev vnesite kontrolni PIN za SOS",
        "sosControlAcknowledgeThenClear": "SOS je aktiven – za potrditev vnesite kontrolni PIN za SOS. Za zaključitev vnesite znova."
      },
      "unavailable": {
        "stateUnavailable": "Stanje ni na voljo",
        "reconnecting": "Ponovno povezovanje ...",
        "lastKnown": "Zadnje znano",
        "reconnectingLastKnown": "Ponovno povezovanje ... prikazano je zadnje znano stanje.",
        "commandNotSent": "Ukaza ni bilo mogoče poslati. Home Assistant se ponovno povezuje."
      },
      "sos": {
        "title": "Dogodek SOS je aktiven",
        "duressTitle": "Nujni dogodek je aktiven",
        "active": "Aktivno",
        "acknowledged": "Potrjeno",
        "activeFor": "aktivno že {{time}}",
        "source": "Vir: {{source}}",
        "acknowledge": "Potrdi",
        "acknowledgeWithPin": "Potrdi s PIN",
        "clear": "Zaključi",
        "clearWithPin": "Zaključi s PIN",
        "acknowledgeCommand": "Potrdi dogodek SOS",
        "clearCommand": "Zaključi dogodek SOS",
        "noActiveIncident": "Ni aktivnega dogodka SOS",
        "button": "SOS",
        "buttonAria": "Držite za začetek nujnega primera SOS",
        "buttonHold": "Držite {{seconds}} s",
        "behaviors": {
          "silent_duress": "Tiha prisila",
          "silent_disarm": "Tiha prisila",
          "loud_panic": "Glasna panika",
          "incident_only": "Samo dogodek",
          "trigger_alarm": "Sproži alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Še vedno odprto",
        "consequenceBypass": "Če so ob vklopu alarma še odprti, so izključeni, dokler se ne zaprejo.",
        "consequenceViolation": "Če so ob vklopu alarma še odprti, bodo sprožili alarm.",
        "armAnyway": "Vseeno vklopi",
        "cancel": "Prekliči",
        "cancelled": "Vklapljanje preklicano.",
        "armingWithOpen": "Vklapljanje. Še vedno odprto: {{sensors}}",
        "bypassed": "Izključeno do zaprtja: {{sensors}}",
        "verificationFailed": "Vrat in oken ni bilo mogoče preveriti.",
        "unavailableSensor": "{{name}} (ni na voljo)"
      }
    },
    "alarmCard": {
      "title": "Kartica alarma",
      "description": "Registrirajte vir kartice RUBISE, kopirajte predloge za nadzorno ploščo in upravljajte rezervne privzete vrednosti za minimalno nastavljene kartice.",
      "sections": {
        "appearance": {
          "title": "Videz rezervne kartice",
          "description": "Določite, kako se kartica alarma RUBISE po meri prikazuje na nadzornih ploščah."
        },
        "content": {
          "title": "Vsebina rezervne nadzorne plošče",
          "description": "Izberite, koliko podatkov o senzorjih se prikaže na kartici."
        },
        "keypad": {
          "title": "Rezervna tipkovnica in PIN",
          "description": "Nastavite, kako kartica zahteva in prikazuje vnos PIN."
        },
        "setup": {
          "title": "Nastavitev pametne kartice",
          "description": "Registrirajte vir kartice po meri in preglejte navodila za ročno nastavitev."
        },
        "manual": {
          "title": "Ročna nastavitev",
          "description": "Kopirajte URL vira ali YAML kartice, če kartico raje nastavite sami."
        }
      },
      "setupGuidance": {
        "title": "Navodila za nastavitev",
        "description": "Registrirajte vir, znova zaženite ali znova naložite Home Assistant, nato dodajte in nastavite vsako kartico RUBISE v urejevalniku kartic nadzorne plošče.",
        "perCard": "Vsaka kartica na nadzorni plošči ima lahko svojo postavitev, velikost, temo, vedenje tipkovnice in prikaz senzorjev.",
        "globalFallback": "Splošne nastavitve so le rezervne privzete vrednosti. Nastavitve posamezne kartice imajo prednost."
      },
      "templates": {
        "title": "Predloge kartic",
        "description": "Kopirajte izhodiščno nastavitev YAML za različne vrste nadzornih plošč.",
        "standard": "Standardna kartica nadzorne plošče",
        "mobile": "Kompaktna mobilna kartica",
        "wall": "Kartica za tablico / stensko ploščo",
        "monitor": "Kartica za nadzor senzorjev",
        "compatibility": "Kartica za združljivost",
        "copy": "Kopiraj YAML",
        "copied": "Kopirano"
      },
      "everyday": {
        "description": "Privzete vrednosti za vsako kartico RUBISE. Kartica jih lahko preglasi v urejevalniku nadzorne plošče."
      },
      "globalFallback": {
        "title": "Splošne rezervne privzete vrednosti",
        "description": "Uporabljene le, kadar posamezna kartica RUBISE nima svojih nastavitev. Za postavitve po napravah nastavite vsako kartico v urejevalniku nadzorne plošče.",
        "advanced": "Napredne rezervne privzete vrednosti"
      },
      "smartSetup": {
        "title": "Pametna kartica RUBISE Home Alarm",
        "description": "Registrirajte vir kartice RUBISE po meri, nato znova zaženite ali znova naložite Home Assistant, preden kartico dodate na nadzorno ploščo.",
        "resource": {
          "title": "Vir kartice",
          "register": "Registriraj vir pametne kartice",
          "check": "Preveri vir",
          "installed": "Nameščeno",
          "missing": "Manjka",
          "reloadRequired": "Registrirano",
          "manualRequired": "Potrebna je ročna nastavitev",
          "unknown": "Neznano",
          "registered": "Registrirano",
          "refreshNotice": "Vir je registriran. Pred dodajanjem kartice RUBISE v urejevalniku nadzorne plošče znova zaženite ali znova naložite Home Assistant.",
          "reloadNotice": "Pred dodajanjem kartice RUBISE v urejevalniku nadzorne plošče znova zaženite ali znova naložite Home Assistant.",
          "refreshHelp": "Če se kartica ne prikaže v izbirniku kartic, znova zaženite ali znova naložite Home Assistant in nato znova odprite urejevalnik nadzorne plošče.",
          "refreshButton": "Znova naloži Home Assistant",
          "refreshConfirm": "Naj zdaj znova naložim Home Assistant? Neshranjene spremembe nadzorne plošče se lahko izgubijo."
        },
        "suggestions": {
          "title": "Predlogi za nastavitev",
          "expert": {
            "title": "Strokovnjak",
            "description": "Registrirajte vir kartice in nato kartico ročno dodajte na katero koli nadzorno ploščo."
          },
          "recommended": {
            "title": "Priporočeno",
            "description": "Pametno kartico RUBISE uporabite kot glavno kartico alarma. Po registraciji vira jo ročno dodajte v Pregled. Privzeto kartico alarma Home Assistant lahko sami odstranite ali skrijete, če želite le eno vidno kartico."
          },
          "compatibility": {
            "title": "Združljivost",
            "description": "Uporabite obe kartici. Privzeto kartico alarma Home Assistant pustite vidno in poleg nje dodajte pametno kartico RUBISE."
          }
        },
        "manual": {
          "title": "Ročna nastavitev kartice",
          "subtitle": "URL vira in primer YAML za napredno/ročno nastavitev.",
          "resourceUrl": "URL vira",
          "resourceType": "Vrsta vira",
          "module": "Modul JavaScript",
          "cardYaml": "YAML kartice",
          "copyResource": "Kopiraj URL vira",
          "copyYaml": "Kopiraj YAML kartice",
          "copied": "Kopirano"
        }
      },
      "header": {
        "title": "Kartica alarma",
        "description": "Registrirajte vir kartice RUBISE, znova zaženite ali znova naložite Home Assistant, nato dodajte in nastavite vsako kartico RUBISE v urejevalniku kartic nadzorne plošče.",
        "guidance": "Vsaka kartica na nadzorni plošči ima lahko svojo postavitev, velikost, temo, vedenje tipkovnice in prikaz senzorjev. Nastavitve posamezne kartice imajo prednost."
      }
    },
    "severity": {
      "info": "Informacija",
      "warning": "Opozorilo",
      "critical": "Kritično",
      "emergency": "Nujno"
    },
    "sos": {
      "title": "SOS / Prisila",
      "description": "Nastavite tiho prisilo, dejanja ob paniki, vire samo za nujne primere, obvestila o dogodkih in zunanje avtomatizacijske dogodke SOS.",
      "status": {
        "disabled": "Onemogočeno",
        "ready": "Pripravljeno",
        "active": "Aktiven dogodek",
        "acknowledged": "Potrjeno"
      },
      "profiles": {
        "duress": "Prisila",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Tiha prisila",
        "loudPanic": "Glasna panika",
        "incidentOnly": "Samo dogodek",
        "triggerAlarm": "Sproži alarm",
        "silentDuressDescription": "Običajne površine alarma ostanejo mirne, medtem ko se ustvari skrit nujni dogodek in obvestijo zaupanja vredni cilji.",
        "loudPanicDescription": "Ustvari viden nujni dogodek in pošlje nujna obvestila. Lahko se združi s sirenami ali nujnimi dejanji.",
        "incidentOnlyDescription": "Ustvari dogodek SOS/Prisila in obvesti, ne da bi spremenil stanje alarma.",
        "triggerAlarmDescription": "Ustvari dogodek SOS/Prisila in sproži alarm prek običajnega postopka alarma.",
        "silent_duress": {
          "label": "Tiha prisila",
          "description": "Običajne površine alarma ostanejo mirne, medtem ko se ustvari skrit nujni dogodek in obvestijo zaupanja vredni cilji."
        },
        "loud_panic": {
          "label": "Glasna panika",
          "description": "Ustvari viden nujni dogodek in pošlje nujna obvestila. Lahko se združi s sirenami ali nujnimi dejanji."
        },
        "incident_only": {
          "label": "Samo dogodek",
          "description": "Ustvari dogodek SOS/Prisila in obvesti, ne da bi spremenil stanje alarma."
        },
        "trigger_alarm": {
          "label": "Sproži alarm",
          "description": "Ustvari dogodek SOS/Prisila in sproži alarm prek običajnega postopka alarma."
        }
      },
      "behavior": {
        "title": "Vedenje",
        "guideTitle": "Vodnik po vedenju"
      },
      "fields": {
        "clearAtPanelHelp": "PIN za prisilo ali SOS začne dogodek, običajni PIN, vnesen na fizični plošči, pa ga konča, ne glede na to nastavitev.",
        "enabled": "Omogoči SOS / Prisilo",
        "enabledHelp": "Omogoči nujnim PIN, nastavljenim virom, kretnjam na kartici in strojnim ploščam ustvarjanje dogodkov SOS / Prisila.",
        "defaultDuressBehavior": "Privzeto vedenje Prisile",
        "defaultDuressBehaviorHelp": "Tiha prisila ohranja običajne površine alarma mirne, medtem ko obvesti zaupanja vredne cilje.",
        "defaultSosBehavior": "Privzeto vedenje SOS",
        "defaultSosBehaviorHelp": "Glasna panika je za izrecne nujne signale in jo je mogoče nastaviti tako, da sproži alarm.",
        "blockAudibleDuringDuress": "Med prisilo ohrani avtomatizacije tihe",
        "blockAudibleDuringDuressHelp": "Medtem ko je dogodek prisile aktiven, avtomatizacije preskočijo korake, ki povzročajo zvok, kot so sirene, zvočniki in govorjena sporočila. Luči, webhooki in obvestila se še vedno izvajajo. Če to izklopite, bi lahko avtomatizacija sprožila sireno in razkrila, da je nekdo prosil za pomoč.",
        "unknownSoundTitle": "RUBISE ne more ugotoviti, ali ti koraki povzročajo zvok",
        "unknownSoundBody": "Ti koraki avtomatizacije se med prisilo še vedno izvajajo. Če kateri upravlja sireno ali zvočnik, bi lahko razkril, da je nekdo prosil za pomoč. Preverite vsakega in odstranite vsak korak, ki povzroča zvok.",
        "unknownSoundMore": "In še {{count}}.",
        "unknownSoundMore_one": "In še {{count}}.",
        "unknownSoundMore_two": "In še {{count}}.",
        "unknownSoundMore_few": "In še {{count}}.",
        "includeDuressDetailsInEvents": "V dogodke vključi podrobnosti prisile",
        "includeDuressDetailsInEventsHelp": "Privzeto izklopljeno, zato dogodki Home Assistant, MQTT in vozlišča ESPHome prikažejo dogodek prisile kot običajen tihi SOS. To vklopite samo za zasebno spremljanje: karkoli, kar je naročeno na dogodke Home Assistant ali MQTT, bi lahko videlo, da je bila uporabljena prisila. Odzivi „SOS preklican“ se za dogodek prisile nikoli ne izvedejo, tudi ko je to vklopljeno."
      },
      "incident": {
        "title": "Stanje trenutnega dogodka",
        "none": "Ni aktivnega dogodka SOS.",
        "activeTitle": "Nujni dogodek je aktiven",
        "acknowledgedTitle": "Nujni dogodek je potrjen",
        "started": "Začetek: {{time}}",
        "source": "Vir: {{source}}",
        "clearHelp": "Zaključitev ustavi ponavljajoča se obvestila in zabeleži, kdo je nujni primer rešil.",
        "acknowledgedBy": "Potrdil: {{actor}} ob {{time}}",
        "acknowledgeHelp": "Potrditev zabeleži, da je skrbnik dogodek videl. Dogodek ostane aktiven, dokler ni zaključen.",
        "acknowledgeDialogHelp": "Za potrditev tega dogodka vnesite PIN skrbnika ali omogočen PIN za nadzor dogodkov SOS.",
        "acknowledgeAdminPinHelp": "Vnesite PIN skrbnika ali veljaven PIN za nadzor dogodkov SOS, ki sme potrjevati dogodke.",
        "clearAdminPinHelp": "Vnesite PIN skrbnika ali veljaven PIN za nadzor dogodkov SOS, ki sme zaključevati dogodke."
      },
      "pins": {
        "title": "Nastavitve PIN",
        "duressTitle": "PIN za prisilo",
        "duressDescription": "To uporabite, kadar je nekdo prisiljen izklopiti alarm. Sistem se lahko navidezno izklopi običajno, medtem ko so zaupanja vredni stiki tiho obveščeni in je zabeležen dogodek Prisila.",
        "sosTitle": "PIN za SOS",
        "sosDescription": "To uporabite za izrecno paniko ali nujno aktivacijo. Glede na izbrano vedenje lahko ustvari glasno paniko, sproži alarm ali ustvari nujni primer samo z dogodkom.",
        "defaultWarning": "Privzete nujne PIN je lahko uganiti. Pred zanašanjem na način SOS / Prisila spremenite PIN za prisilo, PIN za SOS in PIN za nadzor dogodkov SOS ali označite „Razumem“, da za preizkušanje dovolite privzete PIN.",
        "newDuressPin": "Nov PIN za prisilo",
        "newSosPin": "Nov PIN za SOS",
        "duressDefaultPin": "Privzeti PIN za prisilo: {{pin}}",
        "sosDefaultPin": "Privzeti PIN za SOS: {{pin}}",
        "defaultPinHelp": "Ta PIN spremenite, preden se zanesete na nujni način. Privzete nujne PIN je treba spremeniti ali izrecno potrditi, preden omogočite.",
        "confirmDefaultPin": "Razumem in dovolim privzete nujne PIN",
        "incidentControlSection": "Nadzor dogodka",
        "incidentControlTitle": "PIN za nadzor dogodkov SOS",
        "incidentControlDescription": "Neobvezen PIN za potrditev ali zaključitev aktivnega dogodka SOS/Prisila na običajni tipkovnici alarma. Ta PIN ne sproži SOS. Deluje samo, medtem ko je dogodek SOS/Prisila aktiven.",
        "incidentControlDefaultPin": "Privzeti PIN za nadzor dogodkov SOS: {{pin}}",
        "incidentControlMode": "Ko je ta PIN vnesen",
        "incidentControlModeHelp": "Izberite, kaj ta PIN stori, medtem ko je dogodek SOS/Prisila aktiven.",
        "incidentControlModeHelpAcknowledgeThenClear": "Prvi veljaven vnos potrdi aktivni dogodek in zaustavi opomnike. Drugi veljaven vnos ga zaključi.",
        "incidentControlModes": {
          "disabled": "Ne stori ničesar / Onemogočeno",
          "acknowledge": "Potrdi dogodek",
          "clear": "Zaključi dogodek",
          "acknowledgeThenClear": "Najprej potrdi, ob drugem vnosu zaključi"
        },
        "newIncidentControlPin": "Nov PIN za nadzor dogodkov SOS",
        "adminPinDialogHelp": "Za odobritev te spremembe nujnega PIN vnesite obstoječi PIN skrbnika.",
        "defaultPinChanged": "Privzeti PIN je spremenjen.",
        "offWarning": "SOS / Prisila je izklopljena, zato ti PIN-i še ne naredijo ničesar."
      },
      "notifications": {
        "title": "Obvestila in stopnjevanje",
        "severity": "Resnost",
        "severityHelp": "Nadzira, kako obstoječi mehanizem obvestil dostavlja obvestila SOS/Prisila, vključno s pravili za zvok, vibriranje in preglasitev glasnosti po napravah.",
        "repeatUntil": "Ponavljaj obvestila",
        "repeatUntilHelp": "Nadzira, kdaj se nujni opomniki ustavijo.",
        "repeatInterval": "Interval ponavljanja (sekunde)",
        "repeatIntervalHelp": "Najmanj 30 sekund. Privzeto je 300 sekund.",
        "groupsHelp": "Skupine obvestil, ki prejemajo dogodke SOS / Prisila.",
        "devicesHelp": "Neposredne naprave za obvestila, ki prejemajo dogodke SOS / Prisila.",
        "volumeOverrideTitle": "Preglasitev glasnosti",
        "volumeOverrideHint": "Preglasitev glasnosti se nadzira po napravah v Obvestila > Naprave.",
        "openDevices": "Odpri naprave za obvestila",
        "peopleLabel": "Osebe, ki jih je treba obvestiti",
        "peopleHelp": "Vsaka oseba je obveščena na vseh telefonih, ki so ji dodeljeni. Telefon z obema aplikacijama je obveščen samo enkrat, prek aplikacije RUBISE.",
        "personNoPhone": "Noben telefon ni dodeljen. Dodelite ga v razdelku Uporabniki.",
        "noPeople": "Še ni omogočenih uporabnikov. Dodajte osebe v razdelku Uporabniki.",
        "moreTargets": "Drugi cilji",
        "moreTargetsCount": "Drugi cilji (izbrano: {{count}})",
        "moreTargetsCount_one": "Drugi cilji (izbrano: {{count}})",
        "moreTargetsCount_two": "Drugi cilji (izbrano: {{count}})",
        "moreTargetsCount_few": "Drugi cilji (izbrano: {{count}})",
        "moreTargetsHelp": "Skupine obvestil in posamezni telefoni za namestitve, ki ne temeljijo na osebah.",
        "volumeOverrideCompanionHint": "Velja samo za telefone z aplikacijo Companion in se nastavi za vsako napravo v Obvestila > Naprave. Telefoni z aplikacijo RUBISE uporabljajo alarmni zvok, nastavljen v aplikaciji."
      },
      "repeat": {
        "never": "Ne ponavljaj",
        "acknowledged": "Do potrditve",
        "cleared": "Do zaključitve"
      },
      "sources": {
        "title": "Nujni viri",
        "description": "Namenski senzorji in strojni vhodi lahko ustvarijo dogodke SOS / Prisila, ne da bi postali običajni kontrolniki alarma.",
        "addTitle": "Dodaj nujni vir",
        "editTitle": "Uredi nujni vir",
        "profile": "Profil",
        "behavior": "Vedenje",
        "participation": "Sodelovanje v alarmu",
        "emergencyOnly": "Vir samo za nujne primere",
        "alsoAlarmSensor": "Tudi alarmni senzor",
        "emergencyOnlyHelp": "Viri samo za nujne primere se premaknejo v skrito cono SOS, ki ne sproži alarma. Možnost „tudi alarmni senzor“ uporabite le, če naj ta isti vhod sodeluje v običajnih načinih alarma."
      },
      "actions": {
        "acknowledge": "Potrdi",
        "clearIncident": "Zaključi dogodek",
        "setDuressPin": "Nastavi PIN za prisilo",
        "setSosPin": "Nastavi PIN za SOS",
        "addSource": "Dodaj vir",
        "testDuress": "Preizkusi dogodek Prisila",
        "testSos": "Preizkusi dogodek SOS",
        "setIncidentControlPin": "Nastavi PIN za nadzor SOS"
      },
      "recent": {
        "title": "Nedavni dogodki",
        "empty": "Ni nedavnih dogodkov za prikaz.",
        "description": "Nedavna dejavnost SOS/Prisila za hiter pregled. Revizijski zapisi se ohranijo, tudi ko se ta seznam počisti.",
        "displayWindow": "Okno prikaza nedavnih dogodkov",
        "displayWindowHelp": "Nadzira, kako dolgo zaključeni dogodki ostanejo vidni na tem seznamu. Revizijskih zapisov ne izbriše.",
        "displayWindow7": "7 dni",
        "displayWindow14": "14 dni",
        "displayWindow30": "30 dni",
        "displayWindowAll": "Vse",
        "clear": "Počisti nedavne dogodke",
        "clearConfirmTitle": "Naj počistim nedavne dogodke?",
        "clearConfirmBody": "To samo skrije zaključene dogodke s seznama nedavnih dogodkov SOS / Prisila. Revizijski zapisi in zgodovina alarma se ohranijo.",
        "emptyAfterClear": "Zaključeni dogodki se še vedno hranijo v revizijski zgodovini."
      },
      "audit": {
        "sos_triggered": "Dogodek ustvarjen",
        "sos_cleared": "Dogodek zaključen",
        "sos_acknowledged": "Dogodek potrjen",
        "sos_pin_changed": "PIN za SOS spremenjen",
        "duress_pin_changed": "PIN za prisilo spremenjen",
        "sos_clear_policy_changed": "Pravilnik zaključevanja spremenjen",
        "ack_clear_pin_changed": "PIN za nadzor dogodkov SOS spremenjen",
        "sos_acknowledged_by_incident_control_pin": "Dogodek potrjen s PIN za nadzor dogodkov SOS",
        "sos_cleared_by_incident_control_pin": "Dogodek zaključen s PIN za nadzor dogodkov SOS",
        "sos_incident_control_pin_rejected": "PIN za nadzor dogodkov SOS zavrnjen",
        "sos_notification_action_rejected": "Dejanje obvestila SOS zavrnjeno",
        "sos_audible_action_blocked": "Korak avtomatizacije ohranjen tiho med prisilo"
      },
      "errors": {
        "pinMin6": "Nujni PIN mora imeti vsaj 6 števk",
        "pickSource": "Najprej izberite upravljani nujni vir",
        "confirmDefaultDuressPin": "Spremenite PIN za prisilo ali označite „Razumem“, preden omogočite PIN za prisilo.",
        "confirmDefaultSosPin": "Spremenite PIN za SOS ali označite „Razumem“, preden omogočite PIN za SOS.",
        "confirmDefaultIncidentControlPin": "Spremenite PIN za nadzor dogodkov SOS ali označite „Razumem“, preden ga omogočite."
      },
      "haEvents": {
        "title": "Dogodki Home Assistant",
        "description": "Dogodki SOS/Prisila oddajajo tudi dogodke Home Assistant, da lahko napredni uporabniki gradijo avtomatizacije zunaj RUBISE Home Alarm.",
        "expand": "Pokaži imena dogodkov"
      },
      "incidents": {
        "duressCreated": "Dogodek prisile ustvarjen",
        "sosCreated": "Dogodek SOS ustvarjen",
        "cleared": "Dogodek SOS zaključen",
        "acknowledged": "Dogodek SOS potrjen",
        "event": "Dogodek SOS / Prisila",
        "testIncident": "Preizkusni dogodek",
        "sourceLine": "Vir: {{source}}",
        "actorLine": "Vir: {{source}} · Izvedel: {{actor}}",
        "statusCreated": "Aktivno",
        "statusAcknowledged": "Potrjeno",
        "statusCleared": "Zaključeno",
        "acknowledgeAdminPinHelp": "Vnesite PIN skrbnika ali veljaven PIN za nadzor dogodkov SOS, ki sme potrjevati dogodke.",
        "clearAdminPinHelp": "Vnesite PIN skrbnika ali veljaven PIN za nadzor dogodkov SOS, ki sme zaključevati dogodke.",
        "statusHeldBack": "Ohranjeno tiho"
      },
      "readiness": {
        "title": "Nujna pripravljenost",
        "description": "Ta kontrolni seznam uporabite, preden se v resničnem nujnem primeru zanesete na SOS / Prisilo. To je le vodnik; zaledje še vedno uveljavlja vsa varnostna pravila.",
        "readyBadge": "Pripravljeno",
        "summaryReady": "Osnovne nastavitve SOS / Prisile so videti pripravljene.",
        "summaryWarnings": "Elementov, ki jih bo morda treba pregledati, preden se zanesete na to: {{count}}.",
        "summaryWarnings_one": "Element, ki ga bo morda treba pregledati, preden se zanesete na to: {{count}}.",
        "summaryWarnings_two": "Elementa, ki ju bo morda treba pregledati, preden se zanesete na to: {{count}}.",
        "summaryWarnings_few": "Elementi, ki jih bo morda treba pregledati, preden se zanesete na to: {{count}}.",
        "privacyTitle": "Zasebnost tihe prisile",
        "privacyDesc": "Tiha prisila ohranja običajne površine alarma mirne. Skrbniški/konfiguracijski vmesnik lahko zaradi varnosti in revizije še vedno prikaže dogodke.",
        "systemEnabledTitle": "SOS / Prisila omogočena",
        "systemEnabledDesc": "Nujni PIN, viri, kretnje in namere plošč lahko ustvarijo dogodke.",
        "systemDisabledTitle": "SOS / Prisila onemogočena",
        "systemDisabledDesc": "Nujni signali ne bodo ustvarili dogodkov SOS / Prisila, dokler funkcija ni omogočena.",
        "duressReadyTitle": "PIN za prisilo pripravljen",
        "duressReadyDesc": "PIN za prisilo je omogočen in ne uporablja privzetega nujnega PIN.",
        "duressDefaultTitle": "PIN za prisilo je še vedno privzet",
        "duressDefaultDesc": "Spremenite PIN za prisilo ali izrecno potrdite privzetega, preden to omogočite za resnično uporabo.",
        "duressDisabledTitle": "PIN za prisilo onemogočen",
        "duressDisabledDesc": "Prisilni izklop s PIN je izklopljen. Drugi nujni viri se lahko še vedno uporabljajo, če so omogočeni.",
        "sosReadyTitle": "PIN za SOS pripravljen",
        "sosReadyDesc": "PIN za SOS je omogočen in ne uporablja privzetega nujnega PIN.",
        "sosDefaultTitle": "PIN za SOS je še vedno privzet",
        "sosDefaultDesc": "Spremenite PIN za SOS ali izrecno potrdite privzetega, preden to omogočite za resnično uporabo.",
        "sosDisabledTitle": "PIN za SOS onemogočen",
        "sosDisabledDesc": "Izrecna nujna aktivacija s PIN za SOS je izklopljena. Drugi nujni viri se lahko še vedno uporabljajo, če so omogočeni.",
        "notificationsReadyTitle": "Obvestila na voljo",
        "notificationsReadyDesc": "SOS / Prisila lahko uporablja obstoječi mehanizem obvestil in pravila dostave po napravah.",
        "notificationsDisabledTitle": "Obvestila onemogočena",
        "notificationsDisabledDesc": "Nujni dogodki se lahko še vedno beležijo, vendar obvestila morda ne bodo nikogar dosegla.",
        "targetsReadyTitle": "Cilji obvestil izbrani",
        "targetsReadyDesc": "Nastavljene skupine ali naprave bodo prejemale obvestila SOS / Prisila.",
        "targetsMissingTitle": "Ni izbranih ciljev SOS / Prisile",
        "targetsMissingDesc": "Izberite vsaj eno skupino ali napravo za obvestila, da so zaupanja vredni stiki opozorjeni.",
        "testReadyTitle": "Nedavno poslan preizkus",
        "testReadyDesc": "V revizijskem dnevniku obstaja preizkus SOS / Prisile iz konfiguracijske plošče.",
        "testMissingTitle": "Nedavnega preizkusa ni",
        "testMissingDesc": "Po nastavitvi ciljev in vedenja dostave na napravah pošljite preizkusni dogodek.",
        "repeatReadyTitle": "Ponavljajoči se opomniki omogočeni",
        "repeatReadyDesc": "Aktivni dogodki se bodo ponavljali do nastavljenega pogoja za ustavitev.",
        "repeatOffTitle": "Ponavljajoči se opomniki izklopljeni",
        "repeatOffDesc": "Nujna obvestila se pošljejo enkrat, razen če se zgodi drugo dejanje dogodka.",
        "clearProtectedTitle": "Zaključitev zahteva PIN skrbnika",
        "clearProtectedDesc": "Zaključitev aktivnega dogodka zahteva potrditev skrbnika.",
        "clearUnprotectedTitle": "Zaključitev ne zahteva PIN skrbnika",
        "clearUnprotectedDesc": "Dogodke je mogoče zaključiti s te plošče brez vnosa PIN skrbnika.",
        "sourcesReadyTitle": "Nujni viri nastavljeni",
        "sourcesReadyDesc": "Vsaj en namenski senzor ali strojni vir lahko ustvari dogodke.",
        "sourcesMissingTitle": "Nujni viri niso nastavljeni",
        "sourcesMissingDesc": "To je v redu, če uporabljate samo nujne PIN ali kretnje na kartici.",
        "warningBadgeOne": "1 element",
        "warningBadgeMany": "Elementov: {{count}}",
        "warningBadgeMany_one": "Element: {{count}}",
        "warningBadgeMany_two": "Elementa: {{count}}",
        "warningBadgeMany_few": "Elementi: {{count}}",
        "summaryWarningOne": "1 element bo morda treba pregledati, preden se zanesete na to."
      },
      "testing": {
        "title": "Preizkušanje in predogled dostave",
        "summary": "Predogled, kdo bo obveščen, in pošiljanje namernih preizkusnih dogodkov.",
        "description": "To uporabite, preden se zanesete na SOS / Prisilo. Preizkusi ustvarijo revizijske vnose, vendar so označeni kot preizkusi iz konfiguracijske plošče.",
        "severity": "Resnost",
        "targets": "Obvestil bo",
        "repeat": "Pravilnik ponavljanja",
        "lastTest": "Zadnji preizkus",
        "noLastTest": "Preizkusni dogodek še ni poslan",
        "lastTestBadge": "Preizkušeno",
        "noTestBadge": "Ni preizkušeno",
        "noTargets": "Ni izbranih ciljev",
        "moreTargets": "+ še {{count}}",
        "moreTargets_one": "+ še {{count}}",
        "moreTargets_two": "+ še {{count}}",
        "moreTargets_few": "+ še {{count}}",
        "deliveryTitle": "Vedenje dostave na napravah",
        "deliveryDesc": "SOS / Prisila uporablja obstoječi mehanizem obvestil, vključno z nastavitvami zvoka, vibriranja, jezika in preglasitve glasnosti po napravah.",
        "confirm": "To pošlje resnična obvestila vsem, ki prejemajo dogodke SOS / Prisila, in ustvari preizkusni dogodek. Ko končate, ga zaključite.",
        "send": "Pošlji preizkus"
      },
      "escalation": {
        "summary": "Stopnjevanje SOS / Prisile se nastavi v Obvestilih. Izvede se samo, če dogodek po zakasnitvi stopnjevanja ostane aktiven.",
        "openSettings": "Odpri nastavitve stopnjevanja"
      },
      "acknowledgement": {
        "title": "Vedenje potrjevanja",
        "description": "Potrditev potrdi, da je bil dogodek viden. Sama po sebi nujnega primera ne zaključi.",
        "stopReminders": "Potrditev ustavi ponavljajoče se opomnike",
        "stopRemindersHelp": "Privzeto vklopljeno. Dogodek ostane aktiven, vendar se opomniki po potrditvi ustavijo.",
        "stopEscalation": "Potrditev ustavi stopnjevanje",
        "stopEscalationHelp": "Privzeto izklopljeno. Stopnjevanje pustite aktivno, razen če vaš potek dela potrditev šteje za dovolj za ustavitev stopnjevanja.",
        "sendConfirmation": "Pošlji potrditev potrditve",
        "sendConfirmationHelp": "Napravi, ki je dogodek potrdila, pošlje potrditev rezultata, ko so omogočene potrditve z dejanji.",
        "requirePin": "Za potrditev zahtevaj PIN",
        "requirePinHelp": "Ko je omogočeno, potrditev s te plošče zahteva PIN skrbnika ali omogočen PIN za nadzor dogodkov SOS."
      },
      "recipients": {
        "title": "Kdo bo obveščen",
        "noOneElse": "Nihče drug ne bi bil obveščen. Dodajte še en telefon ali osebo.",
        "noOneElseHelp": "Še vedno lahko shranite. Gospodinjstvo z eno osebo se lahko zanese na sirene ali avtomatizacije.",
        "affected": "Vpliva na: {{ways}}",
        "checking": "Preverjanje, kdo bi bil obveščen ...",
        "unavailable": "Ni bilo mogoče preveriti, kdo bi bil obveščen.",
        "unavailableHelp": "To ne potrjuje, da bi bil kdo obveščen.",
        "nobodyElse": "Nihče drug",
        "viaEscalation": "{{name}} (pozneje, če ni zaključeno)",
        "noWays": "Noben način za začetek SOS še ni vklopljen.",
        "phoneWay": "Gumb SOS na {{name}}",
        "pill": "Preveri, kdo je obveščen",
        "personNoPhone": "Uporabnik {{name}} nima telefona, ki bi lahko prejemal alarmna obvestila.",
        "personDisabled": "Uporabnik {{name}} je onemogočen ali ne obstaja več."
      },
      "guide": {
        "howItEnds": "Za zaključek dogodka vnesite običajni PIN na stenski plošči ali tipkovnici, tudi če alarm že kaže Izklopljeno.",
        "open": "Vodena nastavitev",
        "stepOf": "Korak {{step}} od {{total}}: {{title}}",
        "stepStart": "Kako se začne",
        "stepAction": "Kaj stori",
        "stepWho": "Kdo je obveščen",
        "stepTest": "Varen preizkus",
        "testHelp": "To pošlje preizkusno obvestilo na te telefone. Brez sirene, brez alarma in brez dogodka.",
        "testSend": "Pošlji preizkus",
        "checkReceipts": "Preveri potrditve",
        "sent": "Poslano",
        "received": "Prejeto",
        "unknown": "Ni potrjeno",
        "failed": "Ni prejeto",
        "cooldown": "Počakajte nekaj sekund in poskusite znova.",
        "testFailed": "Preizkusa ni bilo mogoče poslati."
      }
    },
    "setupWizard": {
      "title": "Vodena nastavitev alarma",
      "description": "Nastavite uporabnike, cone, načine, cilje obvestil, telefone z aplikacijo RUBISE, SOS, Naprave/kamere in zemljevid senzorjev – s polnimi zavihki en klik stran.",
      "loading": "Nalaganje stanja nastavitve ...",
      "exit": "Zapri",
      "back": "Nazaj",
      "next": "Naprej",
      "skip": "Preskoči zaenkrat",
      "finish": "Dokončaj pregled nastavitve",
      "notCompleted": "Čarovnik za nastavitev še ni dokončan.",
      "lastCompleted": "Nazadnje dokončano: {{time}}",
      "stepProgress": "Korak {{current}} od {{total}}",
      "testResult": "{{status}} ob {{time}}",
      "overviewPrompt": {
        "title": "Dokončajte vodeno nastavitev alarma",
        "description": "Kratek čarovnik preveri uporabnike, cone, načine vklopa, obvestila, telefone z aplikacijo RUBISE, SOS / Prisilo, zgodovino, Naprave/kamere in kako se dodajajo senzorji.",
        "start": "Začni vodeno nastavitev",
        "dismiss": "Opusti"
      },
      "status": {
        "ready": "Pripravljeno",
        "warning": "Zahteva pregled",
        "missing": "Manjka",
        "optional": "Neobvezno",
        "skipped": "Preskočeno"
      },
      "overall": {
        "ready": {
          "title": "Nastavitev je videti pripravljena",
          "description": "Obvezna preverjanja nastavitve alarma so uspešna. Neobvezne elemente lahko izpopolnite pozneje."
        },
        "warning": {
          "title": "Nastavitev je uporabna z elementi za pregled",
          "description": "Noben obvezen element nastavitve ne manjka, vendar je treba eno ali več območij preizkusiti ali pregledati, preden se zanesete na sistem."
        },
        "missing": {
          "title": "Nastavitev še vedno potrebuje obvezne elemente",
          "description": "Preden se zanesete na RUBISE Home Alarm za zaščito, dokončajte manjkajoče elemente."
        }
      },
      "steps": {
        "users": {
          "short": "Uporabniki",
          "title": "Uporabniki in PIN",
          "description": "Poskrbite, da vsaj en omogočen skrbnik lahko upravlja in obnavlja alarm.",
          "helper": "Ustvarite skrbnika s PIN ali podprto poverilnico. Vrednosti PIN se zapišejo prek istih varnih API-jev za uporabnike kot na zavihku Uporabniki."
        },
        "zones": {
          "short": "Cone",
          "title": "Cone alarma",
          "description": "Ustvarite običajna območja alarma, ki jim pripadajo senzorji.",
          "helper": "Cone uporabite za dejansko pokritost alarma. Območja samo z opozorili in samo za SOS ostanejo ločena od običajnega sprožanja alarma."
        },
        "sensors": {
          "short": "Senzorji",
          "title": "Senzorji",
          "description": "Preglejte upravljane senzorje in omogočene senzorje dodelite običajnim conam alarma.",
          "helper": "Senzorji se nastavljajo na polnem zavihku Senzorji, da seznanjanje, povezave in vrste za pregled ostanejo vidni."
        },
        "modes": {
          "short": "Načini",
          "title": "Načini vklopa",
          "description": "Potrdite, da Vklopi – doma ali Vklopi – odsoten ščiti vsaj eno običajno cono.",
          "helper": "Preglejte, katere cone sodelujejo v posameznem načinu vklopa. Čarovnik le preveri pripravljenost; alarma ne vklopi."
        },
        "notifications": {
          "short": "Cilji",
          "title": "Cilji obvestil",
          "description": "Nastavite vsaj eno omogočeno napravo ali skupino za obvestila (storitve notify Home Assistant, HTML5 ali drugi cilji).",
          "helper": "Ta korak uporabite za splošne storitve notify in skupine. Telefoni z aplikacijo RUBISE se nastavijo v naslednjem koraku v Napravah."
        },
        "notification_test": {
          "short": "Preizkus obvestil",
          "title": "Preizkus dostave obvestil",
          "description": "Pošljite varno preizkusno obvestilo nastavitve, da potrdite delovanje dostave.",
          "helper": "To pošlje samo preizkusno sporočilo. Ne sproži alarma, SOS / Prisile, Opozoril senzorjev ali receptov."
        },
        "history_card": {
          "short": "Zgodovina/kartica",
          "title": "Zgodovina in Pametna kartica alarma",
          "description": "Potrdite, da imate jasno vsakodnevno kontrolno površino in način za pregled zgodovine.",
          "helper": "Pregled je nadzorna plošča zdravja. Pametna kartica alarma je kontrolna površina, Zgodovina pa podroben dnevnik dogodkov."
        },
        "review": {
          "short": "Pregled",
          "title": "Pregled pripravljenosti",
          "description": "Preglejte povzetek nastavitve in dokončajte čarovnika.",
          "helper": "Dokončanje čarovnika shrani posnetek pripravljenosti za uporabniški vmesnik. Ne spremeni stanja ali vedenja alarma."
        },
        "welcome": {
          "short": "Dobrodošli",
          "title": "Dobrodošli",
          "description": "Začnite z bistvenim, napredna nastavitev pa je en klik stran.",
          "helper": "Ta čarovnik uporabite za prvo nastavitev. Polne zavihke odprite, kadar potrebujete podrobno prilagajanje."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Prisila",
          "description": "Preglejte nujne PIN, tiho prisilo, vedenje ob paniki in cilje obvestil.",
          "helper": "SOS / Prisila je neobvezna, vendar mora biti nujno vedenje premišljeno, preden se kdo nanj zanese."
        },
        "mobile": {
          "short": "Telefoni",
          "title": "Aplikacija RUBISE / mobilni telefoni",
          "description": "Registrirajte telefone Companion, da postanejo cilji obvestil in lahko pozneje odklenejo varna dejanja na telefonu.",
          "helper": "Telefoni se vpišejo v Napravah → Naprave za obvestila. Ta korak ne nastavlja oblačnega App Check."
        },
        "devices": {
          "short": "Naprave",
          "title": "Naprave in kamere",
          "description": "Središče Naprave uporabite za telefone, kamere, dejanja alarma, vire dogodkov in orodja za življenjski cikel.",
          "helper": "Tukaj vpisane kamere ustvarijo upravljane senzorje kamer, ki jih pozneje dodelite v Senzorjih ali Conah."
        },
        "sensors_guide": {
          "short": "Zemljevid senzorjev",
          "title": "Kako senzorji vstopijo v RUBISE",
          "description": "Senzorji živijo na zavihku Senzorji. RF Bridge, Upravitelj MQTT, Upravitelj ESPHome in Kamere vsak na svoj način napajajo ta register.",
          "helper": "Ta korak pojasnjuje zemljevid. Ne seznanja strojne opreme in ne ureja zapisov senzorjev."
        }
      },
      "actions": {
        "openUsers": "Odpri uporabnike",
        "openZones": "Odpri cone",
        "openSensors": "Odpri senzorje",
        "openRfBridge": "Odpri RF Bridge",
        "openModes": "Odpri načine",
        "openNotifications": "Odpri obvestila",
        "sendTestNotification": "Pošlji preizkusno obvestilo",
        "openRecipes": "Odpri recepte",
        "openAlarmCard": "Odpri kartico alarma",
        "openHistory": "Odpri zgodovino",
        "openOverview": "Odpri pregled",
        "openDevices": "Odpri naprave",
        "saveUser": "Shrani uporabnika",
        "updateUser": "Posodobi uporabnika",
        "saveZone": "Shrani cono",
        "saveMode": "Shrani način",
        "saveNotifyTarget": "Shrani cilj",
        "saveNotificationGroup": "Shrani skupino",
        "saveHistoryCard": "Shrani nastavitve zgodovine in kartice",
        "openSos": "Odpri SOS / Prisilo",
        "saveSos": "Shrani osnove SOS / Prisile",
        "openTab": "Odpri zavihek",
        "markReviewed": "Označi kot pregledano",
        "openMqttManager": "Odpri upravitelja MQTT",
        "openEsphomeManager": "Odpri upravitelja ESPHome",
        "openMobileDevices": "Odpri naprave (telefoni)",
        "openCameras": "Odpri kamere",
        "openAlarmActions": "Odpri dejanja alarma"
      },
      "fields": {
        "testTarget": "Preizkusi cilj",
        "severity": "Preizkusi resnost",
        "userToEdit": "Uporabnik za urejanje",
        "createNewUser": "Ustvari novega uporabnika",
        "userName": "Ime uporabnika",
        "role": "Vloga",
        "userEnabled": "Uporabnik omogočen",
        "pin": "PIN",
        "confirmPin": "Potrdi PIN",
        "adminPin": "PIN skrbnika",
        "zoneToEdit": "Cona za urejanje",
        "createNewZone": "Ustvari novo cono",
        "zoneName": "Ime cone",
        "zoneSensors": "Senzorji v tej coni",
        "sensorToEdit": "Senzor za urejanje",
        "createNewSensor": "Ustvari nov senzor",
        "sensorSource": "Vir senzorja",
        "sensorId": "ID senzorja",
        "sensorIdHelper": "Uporabite stabilen ID z malimi črkami, na primer entry_door.",
        "sensorName": "Ime senzorja",
        "sensorType": "Vrsta senzorja",
        "zone": "Cona",
        "noZone": "Še brez cone",
        "recommendedHaSensor": "Priporočeni senzor Home Assistant",
        "chooseHaSensor": "Izberite senzor Home Assistant",
        "entityId": "ID entitete",
        "mqttTopic": "Tema MQTT",
        "mqttTopicHelper": "Uporabite temo posameznega senzorja, ki objavlja stanje tega senzorja.",
        "sensorEnabled": "Senzor omogočen",
        "armMode": "Način vklopa",
        "modeLabel": "Oznaka načina",
        "triggerType": "Vrsta sprožitve",
        "exitDelay": "Zakasnitev izhoda",
        "entryDelay": "Zakasnitev vstopa",
        "modeEnabled": "Način omogočen",
        "activeZones": "Aktivne cone",
        "notificationsEnabled": "Obvestila omogočena",
        "notifyService": "Storitev notify",
        "notifyServiceHelper": "Primer: notify.mobile_app_pixel_9",
        "notifyName": "Ime cilja",
        "notificationLanguage": "Jezik obvestil",
        "targetEnabled": "Cilj omogočen",
        "groupName": "Ime skupine",
        "actionType": "Vrsta dejanja",
        "actionName": "Ime cilja dejanja",
        "actionEntityId": "ID entitete dejanja",
        "eventType": "Vrsta dogodka",
        "eventDataJson": "JSON podatkov dogodka",
        "actionTarget": "Cilj dejanja",
        "testAction": "Preizkusi dejanje",
        "historyPanel": "Omogoči ploščo Zgodovina",
        "cardResourceUrl": "URL vira Pametne kartice alarma",
        "sosEnabled": "Omogoči SOS / Prisilo",
        "defaultDuressBehavior": "Privzeto vedenje Prisile",
        "defaultSosBehavior": "Privzeto vedenje SOS"
      },
      "empty": {
        "noNotificationTargets": "Ni omogočenih ciljev obvestil",
        "noneYet": "Še nič",
        "noSensors": "Še ni upravljanih senzorjev",
        "noZones": "Še ni običajnih con",
        "noActionTargets": "Še ni ciljev dejanj"
      },
      "errors": {
        "loadFailed": "Stanja vodene nastavitve ni bilo mogoče naložiti.",
        "saveFailed": "Napredka vodene nastavitve ni bilo mogoče shraniti.",
        "testFailed": "Preizkusa nastavitve ni bilo mogoče poslati.",
        "nameRequired": "Ime je obvezno.",
        "pinRequired": "PIN je obvezen.",
        "pinMismatch": "Vrednosti PIN se ne ujemata.",
        "adminPinRequired": "PIN skrbnika je obvezen.",
        "userRequired": "Najprej izberite uporabnika.",
        "zoneNameRequired": "Ime cone je obvezno.",
        "sensorIdRequired": "ID senzorja je obvezen.",
        "sensorIdFormat": "ID senzorja lahko vsebuje črke, števke, podčrtaje in vezaje.",
        "sensorNameRequired": "Ime senzorja je obvezno.",
        "entityRequired": "ID entitete je obvezen.",
        "topicRequired": "Tema MQTT je obvezna.",
        "notifyServiceRequired": "Storitev notify je obvezna.",
        "groupNameRequired": "Ime skupine je obvezno.",
        "eventTypeRequired": "Vrsta dogodka je obvezna.",
        "jsonRequired": "Podatki dogodka morajo biti veljaven JSON. Če podatki niso potrebni, uporabite {}.",
        "actionTargetRequired": "Najprej izberite cilj dejanja."
      },
      "metrics": {
        "users": "Uporabniki",
        "admins": "Skrbniki",
        "admin_credentials": "Poverilnice skrbnikov",
        "normal_zones": "Običajne cone",
        "managed": "Upravljano",
        "enabled": "Omogočeno",
        "assigned_enabled": "Dodeljeni omogočeni",
        "unassigned_enabled": "Nedodeljeni omogočeni",
        "rf_bridge_paired": "Seznanjeni RF",
        "armed_home_sensors": "Senzorji za Vklopi – doma",
        "armed_away_sensors": "Senzorji za Vklopi – odsoten",
        "notifications_enabled": "Obvestila omogočena",
        "enabled_devices": "Omogočene naprave",
        "groups": "Skupine",
        "unavailable": "Ni na voljo",
        "ok": "Rezultat",
        "target_type": "Vrsta cilja",
        "target_id": "Cilj",
        "sent_devices": "Poslano napravam",
        "tested_at": "Preizkušeno ob",
        "alarm_reactions": "Odzivi alarma",
        "action_targets": "Cilji dejanj",
        "last_test": "Zadnji preizkus",
        "history_enabled": "Zgodovina omogočena",
        "smart_card_ready": "Pametna kartica pripravljena",
        "skipped": "Preskočeno",
        "execution": "Izvedba",
        "message": "Sporočilo",
        "enabled_modes": "Omogočeni načini",
        "armed_home_zones": "Cone za Vklopi – doma",
        "armed_away_zones": "Cone za Vklopi – odsoten",
        "sos_enabled": "SOS omogočen",
        "duress_pin_enabled": "PIN za Prisilo",
        "sos_pin_enabled": "PIN za SOS",
        "companion_devices": "Telefoni Companion",
        "pending_registrations": "Čakajoče registracije",
        "active_registrations": "Aktivne registracije",
        "managed_cameras": "Upravljane kamere",
        "cameras": "Kamere",
        "devices_reviewed": "Pregledane naprave",
        "enabled_managed": "Omogočeni senzorji"
      },
      "readiness": {
        "ready": "Trenutna nastavitev to preverjanje opravi.",
        "warning": "To območje je uporabno, vendar ga je treba pregledati ali preizkusiti.",
        "missing": "Za to obvezno območje je treba še opraviti nastavitev, preden se zanesete na alarm.",
        "optional": "Ta korak je neobvezen za nastavitve samo z obvestili ali ročne nastavitve.",
        "skipped": "Ta korak ste za zdaj preskočili."
      },
      "saved": "Shranjeno. Vodena nastavitev je osvežila preverjanja pripravljenosti.",
      "welcome": {
        "title": "Nastavite RUBISE Home Alarm, ne da bi zapustili čarovnika",
        "description": "Ta pomočnik ustvari bistvene uporabnike, cone, načine, cilje obvestil, pot za telefone z aplikacijo RUBISE, pregled SOS / Prisile, nastavitve zgodovine, napotke za Naprave/kamere in orientacijo senzorjev, ki jih uporablja preostanek plošče.",
        "principle": "Čarovnik zapisuje v isto nastavitev kot običajni zavihki. Ločeno shranjuje samo napredek nastavitve."
      },
      "lists": {
        "users": "Uporabniki",
        "zones": "Cone",
        "sensors": "Senzorji",
        "notificationTargets": "Cilji obvestil",
        "actionTargets": "Cilji dejanj",
        "credentials": "Metapodatki ponovne povezave poverilnic",
        "companionTargets": "Cilji Companion aplikacije RUBISE",
        "cameras": "Upravljane kamere"
      },
      "direct": {
        "users": {
          "title": "Ustvari ali uredi uporabnika",
          "enabledHelp": "Onemogočeni uporabniki ostanejo shranjeni, vendar ne morejo upravljati alarma.",
          "adminPinHelp": "Zahtevano, kadar obstoječe zaščitene nastavitve zahtevajo potrditev skrbnika.",
          "firstAdminHelp": "Noben skrbnik RUBISE še ne obstaja, zato lahko ustvarite prvega skrbnika brez obstoječega PIN skrbnika. Profili skrbnika lahko spremenijo vsako nastavitev in odprejo nastavitev iz aplikacije. Za vsakodnevno uporabo dodelite profil Uporabnik."
        },
        "zones": {
          "title": "Ustvari ali uredi običajno cono alarma",
          "templates": {
            "entrance": "Vhod",
            "garage": "Garaža",
            "interior": "Notranjost",
            "outdoor": "Zunaj",
            "perimeter": "Obod"
          }
        },
        "sensors": {
          "title": "Ustvari ali uredi upravljani senzor",
          "enabledHelp": "Onemogočeni senzorji ostanejo shranjeni, vendar ne sodelujejo v načinih vklopa.",
          "rfHelp": "Seznanjanje RF poteka na zavihku RF Bridge, da se podrobnosti seznanjanja med pregledom ne izgubijo."
        },
        "modes": {
          "title": "Nastavi običajni način vklopa",
          "enabledHelp": "Onemogočeni načini ostanejo shranjeni, vendar niso na voljo kot običajna dejanja vklopa.",
          "advancedTitle": "Pokritost načina",
          "advancedHelp": "Izberite, katere cone ta način ščiti. Zakasnitve vstopa in izhoda so v sekundah."
        },
        "notifications": {
          "explanation": "Ustvarite omogočen cilj ali skupino za obvestila, da lahko dogodki alarma dosežejo ljudi.",
          "enabledHelp": "Izklop obvestil ohrani shranjene cilje, vendar ustavi običajno dostavo.",
          "targetTitle": "Dodaj storitev notify ali splošen cilj",
          "targetEnabledHelp": "Onemogočeni cilji ostanejo shranjeni, vendar se ne uporabljajo za dostavo.",
          "groupTitle": "Dodaj skupino obvestil",
          "groupsExisting": "Obstoječe skupine so navedene v Obvestila > Skupine.",
          "groupsEmpty": "Nobena skupina obvestil še ni nastavljena."
        },
        "actions": {
          "title": "Dodaj varen cilj dejanja",
          "entityHelp": "Uporabite nadzorljivo entiteto Home Assistant, kot so light.hall, switch.siren, scene.night ali script.alert."
        },
        "history": {
          "explanation": "Omogočite Zgodovino in poskrbite, da je vir Pametne kartice alarma na voljo za nadzorne plošče.",
          "historyHelp": "Zgodovina shranjuje podroben dnevnik dogodkov za pregled in odpravljanje težav.",
          "cardHelp": "Uporabite URL nameščenega vira Pametne kartice alarma, razen če kartico gostite drugje."
        },
        "mobile": {
          "explanation": "Aplikacija RUBISE se registrira v Napravah → Naprave za obvestila. Ko je povezan, telefon postane cilj obvestil in lahko po preverjanjih pripravljenosti nastavitve pozneje odklene varna dejanja na telefonu.",
          "statusTitle": "Stanje registracije telefonov",
          "empty": "Noben cilj obvestil Companion aplikacije RUBISE še ni povezan.",
          "pendingHelp": "Čakajočih registracij, ki čakajo na nastavitev skrbnika v Napravah: {{count}}.",
          "pendingHelp_one": "Čakajoča registracija, ki čaka na nastavitev skrbnika v Napravah: {{count}}.",
          "pendingHelp_two": "Čakajoči registraciji, ki čakata na nastavitev skrbnika v Napravah: {{count}}.",
          "pendingHelp_few": "Čakajoče registracije, ki čakajo na nastavitev skrbnika v Napravah: {{count}}.",
          "helper": "Po potrebi uporabniku dovolite registracijo osebnega telefona in nato dokončajte čakajočo registracijo v Napravah → Naprave za obvestila."
        },
        "devices": {
          "explanation": "Naprave so središče za telefone, kamere, dejanja alarma, vire dogodkov in orodja za življenjski cikel. Zahtevnejši vpis ostane na tem zavihku.",
          "hubTitle": "Središče naprav",
          "hubBody": "Naprave za obvestila uporabite za telefone z aplikacijo RUBISE, Kamere za vire zaznave, Dejanja alarma za sirene/luči/skripte in Vire dogodkov za lasten vhod.",
          "camerasTitle": "Kamere",
          "camerasBody": "Vpišite kamere Home Assistant ali ONVIF, omogočite kanale zaznave (na primer Oseba) in nato dodelite nastale senzorje kamer v Senzorjih ali Conah.",
          "camerasEmpty": "Še ni upravljanih kamer."
        },
        "sensorsGuide": {
          "title": "Dodajte svoje senzorje",
          "description": "Alarm se odziva samo na senzorje, ki jih dodate. Izberite, od kod prihajajo vaši.",
          "pathsTitle": "Od kod prihajajo senzorji",
          "assignReminder": "Ko senzorji obstajajo, jih dodelite conam in potrdite, da Vklopi – doma / Vklopi – odsoten pokriva te cone.",
          "paths": {
            "sensors": {
              "title": "Zavihek Senzorji",
              "body": "Dodajte binarne senzorje Home Assistant in druge entitete, preglejte neupravljane kandidate in urejajte podrobnosti upravljanih senzorjev."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Tukaj seznanite RF senzorje. Seznanjene naprave se prikažejo kot upravljani RF senzorji na zavihku Senzorji."
            },
            "mqtt_manager": {
              "title": "Upravitelj MQTT",
              "body": "Omogočite povezave MQTT in odkrivanje. Vezane teme postanejo upravljani senzorji MQTT."
            },
            "esphome_manager": {
              "title": "Upravitelj ESPHome",
              "body": "Gradite in upravljajte tipkovnice, plošče in bralnike poverilnic. Ta pot je bolj strojna oprema/nadzor kot senzorji vrat/oken."
            },
            "cameras": {
              "title": "Naprave → Kamere",
              "body": "Kanali zaznave kamer ustvarijo upravljane senzorje kamer, ki ob dodelitvi lahko sprožijo alarm ali opozorilo."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Ročni/lasten senzor",
        "mqtt": "Tema stanja MQTT",
        "ha_entity": "Binarni senzor Home Assistant"
      },
      "actionTypes": {
        "light": "Luč",
        "switch": "Stikalo",
        "siren": "Sirena",
        "scene": "Scena",
        "script": "Skript",
        "helper": "Pomočnik",
        "custom_event": "Lasten dogodek"
      },
      "testActions": {
        "turnOn": "Vklopi",
        "turnOff": "Izklopi",
        "toggle": "Preklopi"
      },
      "sos": {
        "explanation": "SOS / Prisila obravnava signale samo za nujne primere. Prisila je za prikrite razmere prisilnega izklopa; SOS je za izrecne postopke panike ali takojšnje pomoči.",
        "enabledHelp": "Omogoča nujnim PIN, nastavljenim virom, kretnjam na kartici in strojnim ploščam ustvarjanje dogodkov SOS / Prisila.",
        "duressPinHelp": "Privzeti PIN za Prisilo: {{pin}}. Uporabite, kadar vas nekdo prisili k izklopu; zaupanja vredne stike je mogoče obvestiti tiho.",
        "sosPinHelp": "Privzeti PIN za SOS: {{pin}}. Uporabite za izrecno nujno aktivacijo, glasno paniko, beleženje samo dogodka ali sprožitev alarma, odvisno od vedenja.",
        "defaultPinWarning": "Privzeti nujni PIN je lahko uganiti. Pred zanašanjem na način SOS / Prisila spremenite oba PIN ali izrecno dovolite privzete vrednosti za preizkušanje.",
        "adminPinHelp": "Zahtevano, ker so nastavitve SOS / Prisile občutljive za varnost.",
        "behaviorGuide": "Vodnik po vedenju",
        "targetsConfigured": "SOS / Prisila ima izbranih skupin obvestil: {{groups}} in neposrednih naprav: {{devices}}.",
        "inheritsNotificationTargets": "Namenski cilji SOS / Prisile še niso izbrani. Še vedno lahko uporablja obstoječe nastavitve dostave obvestil; na voljo je omogočenih ciljev obvestil: {{count}}.",
        "inheritsNotificationTargets_one": "Namenski cilji SOS / Prisile še niso izbrani. Še vedno lahko uporablja obstoječe nastavitve dostave obvestil; na voljo je omogočen cilj obvestil: {{count}}.",
        "inheritsNotificationTargets_two": "Namenski cilji SOS / Prisile še niso izbrani. Še vedno lahko uporablja obstoječe nastavitve dostave obvestil; na voljo sta omogočena cilja obvestil: {{count}}.",
        "inheritsNotificationTargets_few": "Namenski cilji SOS / Prisile še niso izbrani. Še vedno lahko uporablja obstoječe nastavitve dostave obvestil; na voljo so omogočeni cilji obvestil: {{count}}.",
        "noNotificationTargets": "Noben omogočen cilj obvestil še ni nastavljen. Pred zanašanjem na opozorila SOS / Prisile dodajte cilj obvestil."
      },
      "review": {
        "coreTitle": "Povzetek osnovne nastavitve",
        "optionalTitle": "Neobvezna napredna območja",
        "optionalDescription": "Ti zavihki so uporabni, vendar niso potrebni za dokončanje prve nastavitve. Odprite jih, kadar vaša nastavitev potrebuje podrobnejše prilagajanje.",
        "tabGuideTitle": "Kaj počne posamezen zavihek",
        "tabGuideDescription": "Ta hitri zemljevid uporabite, kadar morate vedeti, kam spada določena nastavitev.",
        "status": {
          "configured": "Nastavljeno",
          "reviewed": "Pregledano",
          "notReviewed": "Ni pregledano",
          "available": "Na voljo",
          "disabled": "Onemogočeno"
        },
        "optionalDetails": {
          "configured": "Na tem območju nastavitev obstaja.",
          "notConfigured": "Nastavitev še ni najdena; pregled samo, če to funkcijo potrebujete.",
          "available": "Na voljo za poznejšo nastavitev.",
          "disabled": "Funkcija je onemogočena ali ni na voljo."
        },
        "tabs": {
          "overview": {
            "title": "Pregled",
            "description": "Nadzorna plošča zdravja, povzetek pripravljenosti, elementi za pozornost, nedavna dejavnost in bližnjice."
          },
          "users": {
            "title": "Uporabniki",
            "description": "Ljudje, PIN skrbnikov, poverilnice, zaklep PIN in dostop do računov."
          },
          "modes": {
            "title": "Načini",
            "description": "Vklopi – doma, Vklopi – odsoten, Noč, Dopust, zakasnitve in sodelovanje con."
          },
          "zones": {
            "title": "Cone",
            "description": "Poimenovana območja alarma, kot so vhod, obod, notranjost, garaža ali zunanjost."
          },
          "sensors": {
            "title": "Senzorji",
            "description": "Register upravljanih alarmnih senzorjev. Tukaj je mogoče dodati entitete HA; RF, MQTT, ESPHome in Kamere vsak napaja ta seznam."
          },
          "sensor_alerts": {
            "title": "Opozorila senzorjev",
            "description": "Pravila samo za opozorila, ki obvestijo brez spremembe glavnega stanja alarma."
          },
          "sos": {
            "title": "SOS / Prisila",
            "description": "Tiha prisila, vedenje ob paniki, nujni PIN, viri, dogodki in preizkusi."
          },
          "notifications": {
            "title": "Obvestila",
            "description": "Naprave za obvestila, skupine, pravila, stopnjevanje, opomniki in predloge sporočil."
          },
          "recipes": {
            "title": "Recepti",
            "description": "Odzivi alarma, načrtovana dejanja, urniki dopusta in bližnjice načrtovalnika alarma."
          },
          "devices": {
            "title": "Naprave",
            "description": "Naprave za obvestila (telefoni z aplikacijo RUBISE), Kamere, Alarmni senzorji, Dejanja alarma, Viri dogodkov in orodja za življenjski cikel."
          },
          "mqtt_manager": {
            "title": "Upravitelj MQTT",
            "description": "Neobvezno objavljanje MQTT, ukazi, odkrivanje in senzorji, ki jih poganja MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Vgrajeno seznanjanje RF, prepoznavanje senzorjev, vrste za pregled, diagnostika ter uvoz/izvoz."
          },
          "esphome_manager": {
            "title": "Upravitelj ESPHome",
            "description": "Ustvarjene alarmne plošče ESPHome, namere tipkovnic, plošče in stanje naprav."
          },
          "alarm_card": {
            "title": "Kartica alarma",
            "description": "Nastavitev Pametne kartice alarma, viri, vedenje nadzorne plošče in vizualne možnosti kartice."
          },
          "system": {
            "title": "Sistem",
            "description": "Splošna nastavitev, varnostna kopija/obnovitev, revizijski dnevnik, vodena nastavitev in orodja za vzdrževanje."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Omogočeno",
        "disabled": "Onemogočeno",
        "passwordSet": "PIN skrbnika ali geslo konfiguracije",
        "adminPinOnly": "Samo PIN skrbnika"
      },
      "dialog": {
        "title": "Odobri spremembo nastavitve",
        "description": "Zaklep konfiguracije je omogočen. Za to eno spremembo vnesite PIN skrbnika ali geslo Zaklepa konfiguracije.",
        "placeholder": "PIN skrbnika ali geslo Zaklepa konfiguracije",
        "authorize": "Odobri spremembo",
        "invalidSecret": "Ta PIN skrbnika ali geslo Zaklepa konfiguracije ni bilo sprejeto.",
        "lockedOut": "Spremembe nastavitve so po neuspelih poskusih zaklenjene za {{seconds}} s."
      },
      "system": {
        "title": "Zaklep konfiguracije",
        "heading": "Zahtevaj odobritev za vsako spremembo nastavitve",
        "description": "Ko je omogočeno, plošča ostane vidna, vendar vsako shranjevanje, brisanje, odobritev seznanjanja, uvoz, ponastavitev ali sprememba nastavitve zahteva PIN skrbnika ali geslo Zaklepa konfiguracije. To ne odklene seje.",
        "passwordStatus": "Način overitve",
        "lastAuthorized": "Zadnja odobrena sprememba",
        "lockoutUntil": "Spremembe nastavitve so po neuspelih poskusih odobritve zaklenjene do {{time}}.",
        "noAuthorizer": "Pred omogočitvijo ustvarite omogočen PIN skrbnika ali nastavite geslo Zaklepa konfiguracije.",
        "enable": "Omogoči Zaklep konfiguracije",
        "disable": "Onemogoči Zaklep konfiguracije",
        "setPassword": "Nastavi geslo konfiguracije",
        "changePassword": "Spremeni geslo konfiguracije",
        "adminPin": "PIN skrbnika",
        "password": "Geslo konfiguracije",
        "confirmPassword": "Potrdi geslo",
        "editor": {
          "enable": "Vnesite PIN skrbnika. Za prihodnje spremembe lahko nastavite tudi geslo Zaklepa konfiguracije.",
          "disable": "Za onemogočitev Zaklepa konfiguracije vnesite PIN skrbnika. Samo neobvezno geslo konfiguracije ga ne more onemogočiti.",
          "change_password": "Vnesite PIN skrbnika in nato nastavite novo geslo Zaklepa konfiguracije. Geslo pustite prazno, če želite uporabljati samo PIN skrbnika."
        },
        "errors": {
          "adminPinRequired": "Vnesite PIN skrbnika.",
          "passwordMismatch": "Potrditev gesla se ne ujema."
        }
      },
      "lockNow": "Zakleni zdaj",
      "applyMine": "Uporabi mojo",
      "useCurrent": "Uporabi trenutno",
      "editHistory": "Nedavne spremembe",
      "editingUntil": "Urejanje odklenjeno do {{time}}",
      "runtimeDegraded": "Shranjeno; uporaba med izvajanjem ni uspela.",
      "auditPending": "Sprememba potrjena; beleženje dejavnosti čaka na obnovitev. Operacije ne ponavljajte.",
      "setupCodeUnavailable": "Ponastavitev je že potrjena. Njene kode za nastavitev ni mogoče več prikazati; po potrebi začnite novo ponastavitev.",
      "saving": "Shranjevanje ..."
    },
    "backup": {
      "title": "Varnostna kopija / obnovitev",
      "heading": "Pomočnik za varnostno kopijo / obnovitev",
      "description": "Izvozite varno varnostno kopijo RUBISE Home Alarm, preverite uvoženo varnostno kopijo, jo primerjajte s tem sistemom in premišljeno obnovite izbrane razdelke.",
      "safety": {
        "title": "Varnost",
        "summary": "Skrivnosti so privzeto izključene. Obnovitev zahteva odobritev Zaklepa konfiguracije, kadar je ta omogočen.",
        "blocked": "Blokirano: {{blockers}}.",
        "ready": "Pripravljeno: postopki alarma in varnosti mirujejo."
      },
      "actions": {
        "createBackup": "Ustvari varnostno kopijo",
        "importBackup": "Uvozi / primerjaj varnostno kopijo",
        "download": "Prenesi varnostno kopijo",
        "validate": "Preveri varnostno kopijo",
        "compare": "Primerjaj s trenutno nastavitvijo",
        "previewRestore": "Predogled obnovitve",
        "applyRestore": "Uveljavi obnovitev"
      },
      "export": {
        "scope": "Obseg varnostne kopije",
        "customSectionsHelp": "Izberite natanko, katere razdelke nastavitve vključiti.",
        "name": "Ime varnostne kopije",
        "note": "Neobvezna opomba",
        "namePlaceholder": "Pred večjo spremembo nastavitve",
        "notePlaceholder": "Opišite, zakaj je bila ta varnostna kopija ustvarjena"
      },
      "exportScope": {
        "full": "Popolna varnostna kopija",
        "core": "Osnovna nastavitev alarma",
        "rfBridge": "Samo RF Bridge",
        "notifications": "Obvestila",
        "recipes": "Recepti",
        "sosDuress": "SOS / Prisila",
        "esphomeManager": "Upravitelj ESPHome",
        "mqtt": "MQTT",
        "ui": "Plošča in kartica – vmesnik",
        "custom": "Razdelki po meri",
        "auditLog": "Revizijski dnevnik nastavitve"
      },
      "exportScopeDescriptions": {
        "full": "Vključuje vse podprte razdelke nastavitve z odstranjenimi občutljivimi skrivnostmi.",
        "core": "Uporabniki, metapodatki za ponovno povezavo poverilnic, cone, načini in upravljani senzorji.",
        "rfBridge": "Seznanjeni RF senzorji, metapodatki seznanjanja in nastavitve RF Bridge.",
        "notifications": "Naprave za obvestila, skupine, pravila, Opozorila senzorjev in predloge sporočil.",
        "recipes": "Odzivi alarma, urniki, cilji dejanj in sprožilci pametnega vklopa.",
        "sosDuress": "Nastavitve in viri SOS / Prisile.",
        "esphomeManager": "Nastavitev Upravitelja ESPHome in graditelja.",
        "mqtt": "Nastavitev mostu MQTT brez skrivnosti.",
        "ui": "Kartica alarma, plošča zgodovine, jezik, ura in nastavitve vmesnika za združljivost.",
        "custom": "Samo spodaj izbrani razdelki.",
        "auditLog": "Arhivirani vnosi revizije nastavitve. Ni vključeno v običajne varnostne kopije, razen če je izbrano."
      },
      "sections": {
        "users": "Uporabniki",
        "zones": "Cone",
        "modes": "Načini",
        "sensors": "Senzorji",
        "sensorAlerts": "Opozorila senzorjev",
        "notifications": "Obvestila",
        "notificationTemplates": "Predloge obvestil",
        "recipes": "Recepti",
        "smartArmTriggers": "Sprožilci pametnega vklopa",
        "sosDuress": "SOS / Prisila",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Upravitelj ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Kartica alarma",
        "history": "Zgodovina",
        "system": "Sistem",
        "auditLog": "Revizijski dnevnik nastavitve",
        "deviceCapabilities": "Zmožnosti naprav",
        "mobileApp": "Metapodatki mobilne aplikacije (potreben je ponovni vpis)",
        "credentials": "Metapodatki za ponovno povezavo poverilnic",
        "guidedTest": "Zaženi vodeni preizkus alarma",
        "escalation": "Stopnjevanje",
        "resourceLifecycle": "Življenjski cikel virov (odstranjeni in obnovljeni elementi)"
      },
      "options": {
        "includeHistory": "Vključi zapise dejavnosti/zgodovine",
        "includeSosIncidents": "Vključi zapise vmesnika dogodkov SOS",
        "includeRfEvidence": "Vključi dokaze RF Bridge in preglede seznanjanja",
        "includeHashedCredentials": "Vključi varne zgoščene poverilnice PIN uporabnikov",
        "hashedCredentialsWarning": "Zgoščene PIN uporabnikov vključite samo pri selitvi med sistemi, ki jim zaupate. Navadni PIN, gesla Zaklepa konfiguracije, žetoni in surove poverilnice se nikoli ne izvozijo.",
        "secretSafety": "Prenosljive varnostne kopije izključujejo zgoščene PIN, skrivnosti Zaklepa konfiguracije, zgoščene poverilnice, žetone, stanje med izvajanjem, dogodke in podatke o lokaciji. Metapodatki poverilnic se obnovijo onemogočeni in jih je treba znova povezati.",
        "includeAuditLog": "Vključi revizijski dnevnik nastavitve",
        "includeRfDetail": "Doda hranjene preglede seznanjanja in RF izbruhe.",
        "includeAuditDetail": "Doda redigiran razdelek revizije nastavitve skrbnika.",
        "includeSosDetail": "Doda hranjene zapise dogodkov po filtriranju prenosljivih skrivnosti.",
        "includeHistoryDetail": "Doda hranjeno dejavnost, dogodke alarma, dostavo obvestil in zgodovino odhodov brez koordinat."
      },
      "import": {
        "file": "Datoteka prenosljive varnostne kopije",
        "fileHelp": "Izberite arhiv RUBISE .rubisebackup. Pred primerjavo se preverijo njegov manifest, razdelki, kontrolne vsote in varnostne omejitve.",
        "pasteJson": "Prilepi JSON varnostne kopije",
        "placeholder": "Sem prilepite JSON varnostne kopije ..."
      },
      "summary": {
        "valid": "Arhiv varnostne kopije je veljaven",
        "invalid": "Arhiv varnostne kopije zahteva pozornost",
        "created": "Ustvarjeno: {{time}}",
        "warnings": "Opozorila",
        "errors": "Napake",
        "counts": {
          "users": "Uporabniki",
          "zones": "Cone",
          "managedSensors": "Upravljani senzorji",
          "rfBridgeSensors": "Senzorji RF Bridge",
          "notificationDevices": "Naprave za obvestila",
          "notificationRules": "Pravila obvestil",
          "notificationTemplates": "Predloge obvestil",
          "recipes": "Recepti",
          "sosSources": "Viri SOS",
          "esphomeDevices": "Naprave ESPHome",
          "auditEntries": "Vnosi revizije",
          "registeredActionTargets": "Registrirani cilji dejanj"
        }
      },
      "compare": {
        "ready": "Predogled obnovitve pripravljen",
        "blocked": "Predogled obnovitve je našel blokirajoče konflikte",
        "description": "Pred uveljavitvijo obnovitve preglejte spremenjene razdelke.",
        "diff": "Dodanih: {{added}} · spremenjenih: {{changed}} · odstranjenih: {{removed}}",
        "status": {
          "missing": "Manjka",
          "unchanged": "Nespremenjeno",
          "changed": "Spremenjeno",
          "added": "Dodano"
        },
        "revisionBound": "Ta načrt obnovitve je vezan na trenutno nastavitev in poteče po 15 minutah."
      },
      "restore": {
        "title": "Obnovi varnostno kopijo",
        "description": "Izberite razdelke, preglejte spremembe in pred uveljavitvijo vnesite RESTORE. Obnovitev posodobi nastavitev šele po tej izrecni potrditvi.",
        "sectionsHelp": "Izberite razdelke za obnovitev. Tvegane razdelke pustite neoznačene, če potrebujete le del varnostne kopije.",
        "confirmationRequired": "Pred uveljavitvijo te varnostne kopije vnesite RESTORE.",
        "mode": {
          "label": "Način obnovitve",
          "selective": "Selektivna zamenjava",
          "mergeSafe": "Varna združitev",
          "fullReplace": "Popolna zamenjava"
        },
        "modeDescriptions": {
          "selective": "Zamenjaj samo izbrane razdelke iz varnostne kopije.",
          "mergeSafe": "Dodaj manjkajoče združljive elemente in blokiraj znane konflikte.",
          "fullReplace": "Zamenjaj izbrane razdelke natanko tako, kot so shranjeni v varnostni kopiji."
        },
        "confirm": {
          "label": "Potrditev",
          "placeholder": "Vnesite RESTORE",
          "description": "To preprečuje nenamerne obnovitve. Pomočnik za varnostno kopijo neposredno ne spreminja delovanja aktivnega alarma."
        }
      },
      "results": {
        "exportReady": "Prenos varnostne kopije je pripravljen.",
        "fileLoaded": "Naloženo: {{name}}.",
        "restoreComplete": "Obnovitev dokončana za razdelkov: {{count}}.",
        "restoreComplete_one": "Obnovitev dokončana za razdelek: {{count}}.",
        "restoreComplete_two": "Obnovitev dokončana za razdelka: {{count}}.",
        "restoreComplete_few": "Obnovitev dokončana za razdelke: {{count}}.",
        "restoreCleanupWarning": "Obnovitev dokončana. Nekatero nadaljnje delo s shrambo zahteva pozornost."
      },
      "errors": {
        "requestFailed": "Zahteva za varnostno kopijo ni uspela.",
        "exportMissingBackup": "Odziv izvoza ni vseboval varnostne kopije.",
        "fileReadFailed": "Izbrane datoteke varnostne kopije ni bilo mogoče prebrati.",
        "backupJsonRequired": "Izberite ali prilepite datoteko JSON varnostne kopije.",
        "invalidJson": "JSON varnostne kopije je neveljaven.",
        "noRestoreSections": "Izberite vsaj en razdelek za obnovitev.",
        "archiveRequired": "Najprej izberite datoteko .rubisebackup.",
        "archiveTooLarge": "Izbrana varnostna kopija presega omejitev 10 MB.",
        "previewRequired": "Pred uveljavitvijo znova predogledajte obnovitev."
      },
      "recovery": {
        "create": "Ustvari lokalni posnetek",
        "title": "Lokalni posnetki za obnovitev",
        "restore": "Obnovi izbrani posnetek",
        "created": "Lokalni posnetek za obnovitev ustvarjen.",
        "restored": "Lokalni posnetek za obnovitev obnovljen.",
        "empty": "Lokalni posnetki za obnovitev niso na voljo.",
        "createConfirmation": "Vnesite CREATE za izdelavo lokalnega posnetka za obnovitev.",
        "restoreConfirmation": "Izberite posnetek in vnesite RESTORE za njegovo obnovitev.",
        "confirmation": "Vnesite CREATE za nov posnetek ali RESTORE za izbrani posnetek",
        "description": "Zasebni, natančni posnetki iste namestitve. Nikoli ne zapustijo Home Assistant in jih ni mogoče prenesti."
      }
    },
    "auditLog": {
      "title": "Revizijski dnevnik nastavitve",
      "heading": "Spremljajte spremembe nastavitve",
      "description": "Preglejte, kdo je spremenil nastavitve RUBISE Home Alarm, kdaj se je to zgodilo in katera polja so se spremenila. Skrivnosti so vedno redigirane.",
      "open": "Odpri revizijski dnevnik",
      "close": "Zapri revizijski dnevnik",
      "empty": "Nobeni vnosi revizije nastavitve se ne ujemajo s trenutnimi filtri.",
      "loaded": "Naloženih vnosov revizije: {{count}}.",
      "loaded_one": "Naložen vnos revizije: {{count}}.",
      "loaded_two": "Naložena vnosa revizije: {{count}}.",
      "loaded_few": "Naloženi vnosi revizije: {{count}}.",
      "exported": "Izvoz revizijskega dnevnika je pripravljen.",
      "confirmPurge": "Naj počistim vnose revizije, starejše od izbranega obdobja hrambe? To dejanje ustvari nov vnos revizije.",
      "purged": "Počiščenih vnosov revizije: {{count}}.",
      "purged_one": "Počiščen vnos revizije: {{count}}.",
      "purged_two": "Počiščena vnosa revizije: {{count}}.",
      "purged_few": "Počiščeni vnosi revizije: {{count}}.",
      "filters": {
        "category": "Kategorija",
        "actor": "Izvajalec",
        "dateRange": "Časovno obdobje",
        "search": "Išči"
      },
      "actions": {
        "refresh": "Osveži",
        "export": "Izvozi",
        "exportJson": "Izvozi JSON",
        "exportCsv": "Izvozi CSV",
        "purge": "Počisti stare vnose",
        "viewDetails": "Poglej podrobnosti",
        "hideDetails": "Skrij podrobnosti"
      },
      "settings": {
        "title": "Nastavitve revizije",
        "enabled": "Revizijski dnevnik omogočen",
        "retentionDays": "Obdobje hrambe",
        "maxEntries": "Največ vnosov",
        "saved": "Nastavitve revizije shranjene."
      },
      "retention": {
        "days": "{{days}} dni",
        "forever": "Za vedno"
      },
      "categories": {
        "users": "Uporabniki",
        "modes": "Načini",
        "zones": "Cone",
        "sensors": "Senzorji",
        "sensorAlerts": "Opozorila senzorjev",
        "notifications": "Obvestila",
        "notificationTemplates": "Predloge obvestil",
        "recipes": "Recepti",
        "smartArmTriggers": "Sprožilci pametnega vklopa",
        "sosDuress": "SOS / Prisila",
        "rfBridge": "RF Bridge",
        "esphome": "Upravitelj ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Kartica alarma",
        "system": "Sistem",
        "configLock": "Zaklep konfiguracije",
        "backupRestore": "Varnostna kopija / obnovitev",
        "guidedSetup": "Vodena nastavitev",
        "history": "Zgodovina",
        "auditLog": "Revizijski dnevnik nastavitve",
        "deviceCapabilityRegistry": "Register zmožnosti naprav",
        "guidedTest": "Zaženi vodeni preizkus alarma"
      },
      "actor": {
        "system": "Sistem"
      },
      "details": {
        "action": "Dejanje",
        "method": "Metoda",
        "noFieldChanges": "Za ta vnos niso bile zabeležene spremembe na ravni polj."
      },
      "sensitive": {
        "changed": "Spremenjeno",
        "set": "Nastavljeno",
        "notSet": "Ni nastavljeno"
      },
      "summary": {
        "updated": "Nastavitev posodobljena",
        "created": "Nastavitev ustvarjena",
        "deleted": "Nastavitev izbrisana",
        "enabled": "Nastavitev omogočena",
        "disabled": "Nastavitev onemogočena",
        "restored": "Nastavitev obnovljena",
        "exported": "Nastavitev izvožena"
      },
      "errors": {
        "loadFailed": "Revizijskega dnevnika ni bilo mogoče naložiti.",
        "exportFailed": "Revizijskega dnevnika ni bilo mogoče izvoziti.",
        "purgeFailed": "Revizijskega dnevnika ni bilo mogoče počistiti.",
        "settingsFailed": "Nastavitev revizije ni bilo mogoče shraniti."
      }
    },
    "deviceCapabilities": {
      "title": "Register zmožnosti naprav",
      "description": "Preglejte nadzorljive entitete Home Assistant, registrirajte zaupanja vredne cilje dejanj in preizkusite dejanja, ki jih uporabljajo recepti alarma.",
      "open": "Odpri register",
      "refresh": "Osveži zmožnosti",
      "system": {
        "heading": "Pregled ciljev dejanj",
        "summary": "Registriranih: {{registered}} · na voljo: {{available}} · nepreizkušenih: {{untested}} · nedosegljivih: {{unavailable}}"
      },
      "summary": {
        "availableEntities": "Razpoložljive entitete",
        "registeredTargets": "Registrirani cilji",
        "untestedTargets": "Nepreizkušeni cilji",
        "unavailableTargets": "Nedosegljivi cilji"
      },
      "sections": {
        "registered": "Registrirani cilji dejanj",
        "registeredDescription": "Zaupanja vredni cilji, ki jih RUBISE lahko ponudi v Receptih, urnikih in urejevalnikih odzivov alarma.",
        "available": "Razpoložljive nadzorljive entitete",
        "availableDescription": "Entitete Home Assistant z znanimi varnimi dejanji. Neznane domene je še vedno mogoče uporabiti prek ročnih klicev storitev.",
        "manual": "Ročne rezerve",
        "manualDescription": "Entiteto Home Assistant registrirajte ročno ali še naprej uporabljajte dogodke po meri in napredne klice storitev."
      },
      "filters": {
        "search": "Išči",
        "domain": "Domena",
        "area": "Območje",
        "availableOnly": "Samo na voljo",
        "registeredOnly": "Samo registrirani"
      },
      "actions": {
        "registerTarget": "Registriraj cilj",
        "editTarget": "Uredi cilj",
        "deleteTarget": "Izbriši cilj",
        "test": "Preizkusi",
        "refresh": "Osveži"
      },
      "fields": {
        "entity": "Entiteta",
        "friendlyName": "Prijazno ime",
        "category": "Kategorija",
        "preferredAction": "Prednostno dejanje",
        "defaultParameters": "Privzeti parametri",
        "notes": "Opombe",
        "lastTested": "Nazadnje preizkušeno"
      },
      "capabilities": {
        "turnOn": "Vklopi",
        "turnOff": "Izklopi",
        "toggle": "Preklopi",
        "activate": "Aktiviraj",
        "run": "Zaženi",
        "lock": "Zakleni",
        "unlock": "Odkleni",
        "openCover": "Odpri",
        "closeCover": "Zapri",
        "stopCover": "Ustavi",
        "press": "Pritisni",
        "volumeSet": "Nastavi glasnost",
        "manualService": "Ročni klic storitve"
      },
      "capabilityDescriptions": {
        "turn_on": "Vklopi entiteto.",
        "turn_off": "Izklopi entiteto.",
        "toggle": "Preklopi stanje entitete.",
        "activate_scene": "Aktiviraj sceno.",
        "run_script": "Zaženi skript.",
        "lock": "Zakleni entiteto ključavnice.",
        "unlock": "Odkleni entiteto ključavnice.",
        "open_cover": "Odpri pokrov.",
        "close_cover": "Zapri pokrov.",
        "stop_cover": "Ustavi premikanje pokrova.",
        "press_button": "Pritisni entiteto gumba.",
        "volume_set": "Nastavi glasnost predvajalnika.",
        "manual_service": "Uporabi napreden klic storitve Home Assistant."
      },
      "parameters": {
        "brightness": "Svetlost",
        "brightnessPct": "Svetlost",
        "transition": "Prehod",
        "duration": "Trajanje",
        "tone": "Ton",
        "volume": "Glasnost"
      },
      "status": {
        "available": "Na voljo",
        "unavailable": "Ni na voljo",
        "unknown": "Neznano"
      },
      "warnings": {
        "entityUnavailable": "Entiteta ni na voljo",
        "entityMissing": "Entiteta manjka",
        "unsupportedAction": "Nepodprto dejanje",
        "unknownCapability": "Neznana zmožnost",
        "untestedTarget": "Nepreizkušen cilj",
        "securitySensitiveAction": "Dejanje, občutljivo za varnost",
        "loudActionRequiresConfirmation": "Glasno dejanje",
        "manualServiceUsed": "Ročna storitev"
      },
      "test": {
        "title": "Preizkusi cilj dejanja",
        "warningSiren": "To lahko aktivira sireno ali glasno napravo. Nadaljujem?",
        "warningUnlock": "Odklepanje je občutljivo za varnost in ni priporočljivo za avtomatizacije alarma.",
        "confirmRisky": "To dejanje je lahko glasno ali občutljivo za varnost. Nadaljujem?",
        "testing": "Preizkušanje ...",
        "success": "Preizkus uspešen",
        "failed": "Preizkus ni uspel"
      }
    },
    "escalation": {
      "title": "Stopnjevanje",
      "description": "Nastavite dodatna obvestila, če alarm ali dogodek SOS ostane nerešen. Privzeti cilji so obveščeni takoj kot doslej; cilji stopnjevanja so obveščeni šele po zakasnitvi.",
      "enabled": "Omogoči stopnjevanje",
      "delayValue": "Zakasnitev {{seconds}} s",
      "delay": {
        "label": "Stopnjuj po",
        "default": "Privzeto je 600 sekund (10 minut). Najmanj je 60 sekund."
      },
      "targets": "Cilji stopnjevanja",
      "targetsHelp": "Izberite dodatne skupine obvestil ali posamezne naprave, ki bodo obveščene samo med stopnjevanjem.",
      "targetCount": "Ciljev: {{count}}",
      "targetCount_one": "Cilj: {{count}}",
      "targetCount_two": "Cilja: {{count}}",
      "targetCount_few": "Cilji: {{count}}",
      "groups": "Skupine obvestil",
      "devices": "Posamezne naprave",
      "severity": "Resnost",
      "fireEvent": "Sproži dogodek Home Assistant",
      "eventName": "Ime dogodka",
      "eventHelp": "Napredne avtomatizacije lahko poslušajo ta dogodek Home Assistant.",
      "stopWhenAcknowledged": "Ustavi ob potrditvi",
      "alarm": {
        "title": "Stopnjevanje alarma",
        "description": "Stopnjuj, če alarm po zakasnitvi ostane sprožen.",
        "flowHelp": "Običajni cilji alarma so obveščeni takoj. Cilji stopnjevanja so obveščeni samo, če alarm po zakasnitvi ostane aktiven."
      },
      "sos": {
        "title": "Stopnjevanje SOS / Prisile",
        "description": "Stopnjuj, če dogodek SOS ali prisile po zakasnitvi ostane aktiven.",
        "flowHelp": "Običajni cilji SOS so obveščeni takoj. Cilji stopnjevanja so obveščeni samo, če je dogodek po zakasnitvi še vedno aktiven."
      },
      "repeat": {
        "enabled": "Ponavljaj stopnjevanje",
        "interval": "Ponavljaj vsakih",
        "maxRepeats": "Največ ponovitev",
        "maxRepeatsHelp": "0 pomeni ponavljanje, dokler alarm ali dogodek ni rešen."
      },
      "warning": {
        "title": "Stopnjevanje uporabljajte previdno",
        "body": "Stopnjevanje lahko obvesti dodatne osebe ali sproži zunanje avtomatizacije, če alarm ali dogodek SOS ostane nerešen. Preizkusite potek dela in poskrbite, da prejemniki razumejo, kaj sporočilo pomeni.",
        "silentDuress": "Stopnjevanje tihe prisile lahko več prejemnikom ali avtomatizacijam razkrije nujno stanje. Stopnjujte samo na zaupanja vredne cilje.",
        "autoReset": "Ti načini ponastavijo alarm pred iztekom zamika, zato se nikoli ne stopnjuje: {modes}. Uporabite krajši zamik ali za te načine izklopite »Samodejna ponastavitev po izteku«."
      },
      "test": {
        "alarmNotification": "Preizkusi obvestilo o stopnjevanju alarma",
        "sosNotification": "Preizkusi obvestilo o stopnjevanju SOS",
        "event": "Sproži preizkusni dogodek stopnjevanja",
        "success": "Preizkus stopnjevanja poslan.",
        "failed": "Preizkus stopnjevanja ni uspel."
      },
      "history": {
        "alarmScheduled": "Stopnjevanje alarma načrtovano",
        "alarmCancelled": "Stopnjevanje alarma preklicano",
        "alarmSent": "Stopnjevanje alarma poslano",
        "sosScheduled": "Stopnjevanje SOS načrtovano",
        "sosCancelled": "Stopnjevanje SOS preklicano",
        "sosSent": "Stopnjevanje SOS poslano"
      },
      "events": {
        "alarmEscalated": "Alarm stopnjevan",
        "sosEscalated": "SOS stopnjevan"
      },
      "errors": {
        "noTargets": "Izberite cilje stopnjevanja ali omogočite dogodek Home Assistant.",
        "invalidDelay": "Zakasnitev stopnjevanja mora biti vsaj 60 sekund.",
        "targetMissing": "Eden ali več ciljev stopnjevanja ne obstaja več."
      },
      "people": "Osebe"
    },
    "settingsSave": {
      "saved": "Shranjeno",
      "unsaved": "Neshranjenih sprememb: {{count}}",
      "unsaved_one": "Neshranjena sprememba: {{count}}",
      "unsaved_two": "Neshranjeni spremembi: {{count}}",
      "unsaved_few": "Neshranjene spremembe: {{count}}",
      "saving": "Shranjevanje ...",
      "discard": "Zavrzi",
      "retry": "Poskusi znova",
      "failed": "Shranjevanje ni uspelo",
      "failedWithReason": "Shranjevanje ni uspelo: {{reason}}",
      "configLockRequired": "Potreben je odklep",
      "conflict": "Nastavitve so bile spremenjene drugje. Osvežite in pregledajte, preden shranite.",
      "partialFailure": "Nekaterih nastavitev ni bilo mogoče shraniti.",
      "reloaded": "Nastavitve shranjene in osvežene.",
      "noPendingChanges": "Ni čakajočih sprememb",
      "discardConfirm": "Naj zavržem neshranjenih sprememb: {{count}}?",
      "discardConfirm_one": "Naj zavržem neshranjeno spremembo: {{count}}?",
      "discardConfirm_two": "Naj zavržem neshranjeni spremembi: {{count}}?",
      "discardConfirm_few": "Naj zavržem neshranjene spremembe: {{count}}?",
      "leaveConfirm": "Nekaterih sprememb še niste potrdili kot shranjenih. Vseeno zapustim?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Dejavnost in zgodovina",
        "description": "Ponavljajoče se izbruhe PIR ali gibanja strnite v eno berljivo sejo dejavnosti v Pregledu, Zgodovini in Pametni kartici alarma. Neobdelana diagnostika RF Bridge in vrednotenje sprožitve alarma ostaneta nespremenjena.",
        "enabled": {
          "label": "Strni ponavljajočo se dejavnost gibanja",
          "description": "Ko je omogočeno, se ponavljajoči se dogodki gibanja istega senzorja prikažejo kot ena kratka seja namesto številnih podvojenih vrstic."
        },
        "viewMode": {
          "label": "Privzeti pogled dejavnosti",
          "description": "Združeni pogled ohranja običajno zgodovino berljivo. Neobdelani pogled je še vedno na voljo prek API-ja dejavnosti z view=raw."
        }
      },
      "viewModes": {
        "grouped": "Združene seje",
        "raw": "Neobdelani dogodki"
      },
      "types": {
        "pir": "Gibanje PIR",
        "motion": "Gibanje",
        "door": "Vrata",
        "contact": "Kontakt",
        "window": "Okno",
        "generic": "Splošna dejavnost"
      },
      "typeHelp": {
        "pir": "Privzeto omogočeno za običajne izbruhe PIR.",
        "motion": "Privzeto omogočeno za dogodke v slogu gibanja.",
        "door": "Privzeto onemogočeno, da zgodovina odprtja/zaprtja ostane natančna.",
        "contact": "Privzeto onemogočeno, da prehodi kontaktov ostanejo natančni.",
        "window": "Privzeto onemogočeno, da zgodovina odprtja/zaprtja oken ostane natančna.",
        "generic": "Privzeto onemogočeno za neznano ali mešano dejavnost."
      },
      "fields": {
        "gapSeconds": "Začni novo sejo po",
        "gapSecondsHelp": "Če isti senzor poroča znova po toliko sekundah, se prikaže kot nova vrstica dejavnosti.",
        "maxSessionSeconds": "Največja združena seja",
        "maxSessionSecondsHelp": "Najdaljši čas, ki ga lahko pokrije ena strnjena seja, preden poznejši dogodki začnejo novo sejo."
      },
      "sensor": {
        "title": "Združevanje dejavnosti",
        "description": "Preglasite združevanje dejavnosti samo za ta senzor. Sprožitev alarma še vedno takoj uporabi prvi dogodek.",
        "modes": {
          "default": "Uporabi sistemsko privzeto",
          "enabled": "Ta senzor vedno združuj",
          "disabled": "Tega senzorja nikoli ne združuj"
        }
      },
      "card": {
        "repeatCount": "Dogodkov: {{count}}",
        "repeatCount_one": "Dogodek: {{count}}",
        "repeatCount_two": "Dogodka: {{count}}",
        "repeatCount_few": "Dogodki: {{count}}"
      },
      "history": {
        "session": "Seja dejavnosti",
        "sessionSummary": "Neobdelanih dogodkov: {{count}} v {{seconds}} s",
        "sessionSummary_one": "Neobdelan dogodek: {{count}} v {{seconds}} s",
        "sessionSummary_two": "Neobdelana dogodka: {{count}} v {{seconds}} s",
        "sessionSummary_few": "Neobdelani dogodki: {{count}} v {{seconds}} s",
        "started": "Začeto",
        "ended": "Končano"
      },
      "defaults": {
        "title": "Privzeti pravilnik združevanja",
        "description": "Ti časi se uporabljajo za vsako vrsto dejavnosti, ki uporablja privzeti pravilnik."
      },
      "overrides": {
        "title": "Pravilniki po vrstah senzorjev",
        "description": "Izberite, katere vrste dejavnosti se združujejo. Vrstico odprite le, kadar ta vrsta potrebuje poseben čas.",
        "effectiveTiming": "razmik {{gap}} s · največ {{max}} s"
      },
      "status": {
        "enabled": "Omogočeno",
        "disabled": "Onemogočeno",
        "default": "Uporablja privzeto",
        "custom": "Poseben čas"
      },
      "override": {
        "edit": "Uredi",
        "close": "Zapri",
        "done": "Končano",
        "reset": "Ponastavi na privzeto",
        "policy": "Pravilnik",
        "defaultDescription": "Ta vrsta uporablja splošno privzeto vrednost: {{gap}} s pred novo sejo in največ {{max}} s trajanja seje.",
        "disabledDescription": "Ta vrsta dejavnosti ostane natančna in se ne združuje.",
        "modes": {
          "default": "Uporabi privzeto",
          "custom": "Po meri",
          "disabled": "Onemogočeno"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Vklopljeno",
        "off": "Izklopljeno",
        "action": "? Pomoč",
        "open": {
          "sos": "Odpri SOS / Prisila",
          "mqtt_manager": "Odpri Upravitelja MQTT",
          "zones": "Odpri Cone",
          "modes": "Odpri Načine",
          "system": "Odpri Sistem",
          "devices": "Odpri Naprave",
          "sensors": "Odpri Senzorje",
          "alarm_card": "Odpri Kartico alarma",
          "esphome_manager": "Odpri Upravitelja ESPHome",
          "notifications": "Odpri Obvestila"
        },
        "close": "Zapri pomoč",
        "contents": "Vsebina pomoči",
        "related": "Sorodne nastavitve",
        "currentSnapshot": "Povzetek trenutne konfiguracije",
        "readOnly": "Ta vodnik je samo za branje. Njegovo odpiranje ne pošlje in ne zakasni sprememb konfiguracije."
      },
      "users": {
        "snapshot": {
          "total": "Uporabniki",
          "lockout": "Zaklep PIN",
          "enabled": "Omogočeni uporabniki",
          "temporary": "Urniki začasnega dostopa"
        },
        "title": "Pomoč za uporabnike",
        "sections": {
          "troubleshooting": {
            "title": "Odpravljanje težav",
            "bullet1": "PIN zavrnjen: potrdite pravilen PIN uporabnika, okno začasnega dostopa in trenutno stanje zaklepa.",
            "bullet3": "Prstni odtis ali RFID manjka: potrdite, da sta upravljana naprava ESPHome in storitev vpisa na voljo.",
            "body": "Ko je dostop zavrnjen, preverite račun, urnik, vlogo, poverilnico, bralnik in stanje zaklepa v tem vrstnem redu.",
            "bullet5": "Nepričakovan dostop: najprej onemogočite uporabnika, nato pred ponovnim omogočanjem česar koli preglejte vsako poverilnico in nedavno dejavnost.",
            "bullet2": "Značka prezrta: potrdite, da je vpis končan, da je vzdevek omogočen in da je nastavljeni bralnik prejel neohranjeno branje.",
            "bullet4": "Dejanje zavrnjeno po identifikaciji: poverilnica je delovala, vendar vloga uporabnika ali pravilnik dovoljenih dejanj zahtevanega dejanja ni dovolil."
          },
          "testing": {
            "title": "Varno preizkusite dostop",
            "bullet1": "Potrdite, da je uporabnik omogočen in da je stanje začasnega dostopa Aktivno ali Neomejeno.",
            "bullet4": "Preizkusno poverilnico po preverjanju prekličite, če ni namenjena stalni uporabi.",
            "bullet2": "Vklopite nizkotvegani preizkusni način, nato preverite, da lahko pričakovani uporabnik izklopi, kadar to dovoljuje njegova vloga.",
            "bullet3": "Preizkusite eno poverilnico naenkrat in v dejavnosti uporabnikov ali diagnostiki preglejte razrešeno identiteto.",
            "warning": "Zaklepa, prisile ali SOS ne preizkušajte, ne da bi opozorili druge osebe, ki lahko prejmejo nujna obvestila.",
            "body": "Nove uporabnike in poverilnice preizkušajte, ko je alarm izklopljen in je na voljo drug način izklopa, ki ga nadzira skrbnik."
          },
          "roles": {
            "title": "Vloge in dovoljenja",
            "bullet2": "Uporabnik: vklopi in izklopi prek odobrenih poti upravljanja RUBISE.",
            "body": "Vloge Skrbnik, Uporabnik in Gost imajo namerno različna pooblastila. Skrbniški profili lahko spremenijo vsako nastavitev in iz aplikacije odprejo konfiguracijo. Za vsakdanjo uporabo dodelite profil Uporabnik.",
            "warning": "Izberite najmanj zmogljivo vlogo, ki še podpira običajno rutino osebe.",
            "bullet1": "Skrbnik: vklopi, izklopi, spreminja PIN-e in nastavlja zaščitene nastavitve časovnih zakasnitev.",
            "bullet3": "Gost: samo vklop. Gost ne more izklopiti, razen če vloge ali izvedbe ne spremeni prihodnji izrecni pravilnik.",
            "example": "Primer: član gospodinjstva, ki običajno upravlja alarm, uporablja Uporabnik. Kratkotrajni obiskovalec, ki naj le zaklene objekt, lahko uporablja Gost."
          },
          "examples": {
            "title": "Pogosti vzorci nastavitve",
            "bullet3": "Kratek obisk: vloga Gost z omejenim oknom začasnega dostopa.",
            "body": "Dostop gradite okoli ljudi in odgovornosti, ne okoli naprav.",
            "bullet1": "Glavni stanovalec: vloga Uporabnik, edinstven PIN ter neobvezna osebna značka ali prstni odtis.",
            "bullet2": "Vzdrževalec sistema: vloga Skrbnik z močnim PIN, ki se uporablja samo za zaščiteno konfiguracijo.",
            "bullet4": "Izgubljena značka: prekličite ali izbrišite ta vzdevek, nato vpišite nadomestno, ne da bi spremenili PIN uporabnika.",
            "example": "Ko je izgubljena ena poverilnica, odstranite samo to poverilnico, razen če naj ves dostop osebe preneha."
          },
          "temporary": {
            "title": "Začasni in potekajoči dostop",
            "bullet2": "Ko je začasni dostop omogočen, je končni čas obvezen.",
            "bullet3": "Neobvezna obvestila ob začetku, pred potekom in ob izteku uporabljajo običajno usmerjanje obvestil.",
            "bullet1": "Časi se shranijo varno in prikažejo z nastavljenim časovnim pasom Home Assistant in obliko ure RUBISE.",
            "example": "Primer: ustvarite Gosta, čigar dostop se začne pred načrtovanim obiskom in poteče kmalu po njem. Poverilnico preizkusite, medtem ko je okno aktivno.",
            "body": "Začasni dostop uporabniku doda okno začetka in konca, ne da bi ustvaril ločen mehanizem alarma. Pred oknom je dostop načrtovan; med njim poverilnice delujejo običajno; po njem je odobritev zavrnjena."
          },
          "overview": {
            "title": "Kako delujeta uporabniki in odobritev",
            "bullet1": "Uporabite enega uporabnika na osebo, da dejavnost in odločitve o dostopu ostanejo razumljive.",
            "bullet3": "Spremembe zaščitenih nastavitev uporabnikov sledijo obstoječemu pravilniku Zaklepa konfiguracije.",
            "bullet2": "Uporabljajte opisna imena, vendar nikoli ne vstavljajte PIN ali neobdelane vrednosti poverilnice v ime ali oznako.",
            "body2": "Onemogočenje uporabnika zavrne vsako poverilnico, povezano s tem uporabnikom. Poverilnica nikoli ne podeli več dovoljenj, kot jih ima njen lastnik.",
            "body": "Uporabnik RUBISE predstavlja eno osebo ali identiteto dostopa. Vloga določa, katera dejanja alarma so dovoljena, vsak PIN, značka, poverilnica RFID ali prstni odtis pa dokazuje, kateri uporabnik zahteva dejanje."
          },
          "lockout": {
            "title": "Zaklep PIN in neuspeli poskusi",
            "bullet3": "Zavrnitev bralnika poverilnic se vodi ločeno od štetja neuspehov PIN.",
            "bullet1": "Uspešno overjanje s PIN ponastavi nabrano stanje stopnjevanja zaklepa.",
            "bullet2": "Prazne ali neveljavne številske nastavitve so zavrnjene in ne tiho nadomestijo shranjenih vrednosti.",
            "warning": "Zaklepa ne onemogočajte samo zato, da bi olajšali preizkušanje. Raje uporabite namenskega preizkusnega uporabnika in potrdite shranjeni PIN.",
            "body": "Zaklep PIN upočasni ponavljajoče se napačne poskuse PIN. Po nastavljenem pragu neuspehov RUBISE za začetno trajanje blokira overjanje s PIN; poznejši zaklepi postanejo daljši z množiteljem stopnjevanja."
          },
          "credentials": {
            "title": "PIN-i, značke, RFID in prstni odtisi",
            "bullet2": "Vpis RFID in prstnih odtisov uporablja izbrano upravljano ploščo ESPHome, kadar je to podprto.",
            "warning": "Pred sprejetjem nove poverilnice potrdite bralnik in uporabnika, prikazana na plošči za vpis.",
            "bullet1": "Vpis značke zahteva pričakovani bralnik in ujemajoča se preverjevalna branja pred potrditvijo.",
            "bullet3": "Onemogočenje ali preklic ene poverilnice ne onemogoči samodejno uporabnika ali njegovih drugih poverilnic.",
            "bullet4": "Neznani bralniki, neznane poverilnice in zavrnjena ohranjena branja MQTT se ne štejejo kot neuspeli poskusi PIN.",
            "example": "Primer: en uporabnik ima lahko PIN za tipkovnico in vzdevek značke za stenski bralnik. Oba se razrešita na ista dovoljenja in isto identiteto dejavnosti uporabnika.",
            "body": "PIN preveri RUBISE in se po shranitvi nikoli ne prikaže. Značke in strojne poverilnice se hranijo kot zaščitene identitete ali prikrite vzdevke, ne kot razkrite neobdelane vrednosti."
          }
        },
        "intro": "Razumite vloge, PIN-e, začasni dostop in poverilnice, ki RUBISE Home Alarm identificirajo osebe.",
        "safetyNote": "Poverilnice odobrijo dejanja alarma. Račun ali poverilnico takoj onemogočite, ko naj dostop preneha; PIN-ov skrbnika ne delite."
      },
      "modes": {
        "title": "Pomoč za načine",
        "snapshot": {
          "zones": "Poimenovane cone",
          "enabled": "Omogočeni načini",
          "sensors": "Znani senzorji",
          "total": "Podprti načini"
        },
        "sections": {
          "troubleshooting": {
            "title": "Odpravljanje težav",
            "bullet3": "Napačna zakasnitev: pred zakasnitvijo vstopa za celoten način preglejte preglasitev po conah.",
            "bullet5": "Nova cona je nepričakovano aktivna: v vsakem prizadetem načinu shranite izrecno nastavitev cone.",
            "body": "Ko se način obnaša nepričakovano, primerjajte plasti senzorja, cone, izjeme in časov.",
            "bullet4": "Alarm se je nepričakovano ponastavil: preverite, ali je omogočena samodejna ponastavitev sprožitve, in njeno časovno omejitev.",
            "bullet1": "Način manjka: potrdite, da je omogočen; skrite onemogočene načine lahko izključijo tudi nastavitve vmesnika.",
            "bullet2": "Senzor ni sprožil: potrdite, da je senzor omogočen, ni samo za opozorila, ni izključen in je v aktivni coni."
          },
          "testing": {
            "title": "Varno preizkusite način",
            "bullet4": "Izklopite med zakasnitvijo vstopa in potrdite, da ne sledi noben dogodek Sprožen.",
            "bullet1": "Potrdite, da je način omogočen, in si zapišite njegove zakasnitve izhoda, vstopa in po conah.",
            "warning": "Opozorite člane gospodinjstva in onemogočite dejanja sirene, kadar je potreben tihi preizkus.",
            "body": "Uporabite nadzorovan sprehod z razpoložljivimi obvestili in znano poverilnico za izklop.",
            "bullet2": "Vklopite način in preverite, da odštevanje Vklapljanje preneha, preden se pojavi zaščiteno stanje.",
            "bullet3": "Aktivirajte po en senzor iz vsake aktivne cone in potrdite pričakovano vedenje Čaka ali Sprožen.",
            "bullet5": "Preglejte Zgodovino alarma in Zgodovino obvestil za ločena dogodka življenjskega cikla zakasnitve vstopa in sprožitve."
          },
          "overview": {
            "title": "Kaj nadzira način vklopa",
            "bullet1": "Onemogočeni načini ostanejo nastavljeni, vendar ne morejo začeti novega prehoda vklopa.",
            "bullet3": "Že vklopljen alarm je treba izklopiti, preden lahko izberete drug način.",
            "bullet2": "Ničelna zakasnitev izhoda vklopi takoj; pozitivna zakasnitev najprej vstopi v stanje Vklapljanje.",
            "body2": "Stabilni tehnični ključ načina se ne spremeni, ko prilagodite prikazno oznako, zato avtomatizacije in shranjene reference ostanejo združljive.",
            "body": "Način vklopa je shranjen pravilnik zaščite. Nadzira, ali je način na voljo, njegovo prikazno oznako, katere cone sodelujejo, kateri senzorji so izključeni in kako se obnašajo časi izhoda, vstopa in sprožitve."
          },
          "zones": {
            "title": "Cone in izjeme senzorjev",
            "bullet4": "Izključitev senzorja preglasi njegovo aktivno cono za ta način.",
            "bullet3": "Onemogočenje cone prepreči, da bi njeni člani sprožili ta način.",
            "bullet2": "Nedodeljeno je prava skupina pravilnika za senzorje, ki niso v poimenovani coni.",
            "bullet1": "Cona, ki še ni shranjena v starejši konfiguraciji načina, se privzeto obravnava kot aktivna.",
            "warning": "Po dodajanju, premikanju, preimenovanju ali brisanju con odprite vsak omogočen način in preverite članstvo v coni in zakasnitve.",
            "body": "Cone so široke skupine zaščite. Izjeme senzorjev so ozke izjeme znotraj enega načina. Cone uporabljajte za običajno strukturo, izjeme pa samo za namerne razlike po senzorjih."
          },
          "examples": {
            "title": "Primeri načinov in robni primeri",
            "bullet3": "Noč: izbrano gibanje v pritličju izključeno, zunanje odprtine ostanejo aktivne.",
            "bullet1": "Doma: vhod in obod aktivna, notranje gibanje neaktivno, vstopna vrata z zakasnitvijo.",
            "bullet2": "Odsoten: vhod, obod in notranjost aktivni, z dovolj časa za izhod, da varno odidete.",
            "body": "Vsak način obravnavajte kot neodvisen kontrolni seznam, namesto da bi domnevali, da en način podeduje drugega.",
            "bullet4": "Odprt senzor ob vklopu: običajno preverjanje vklopa lahko stanje blokira ali sporoči glede na trenutni pravilnik.",
            "example": "Senzor, premaknjen v novo cono, lahko postane aktiven v načinih, kjer ta cona še nima shranjene nastavitve. Preglejte način, namesto da bi se zanašali na staro dodelitev cone."
          },
          "evaluation": {
            "title": "Kako se vrednotijo dogodki senzorjev",
            "bullet2": "Senzor, naveden med izjemami načina, je za ta način prezrt.",
            "bullet1": "Upravljani senzor mora biti omogočen in primeren za sprožitev alarma.",
            "bullet5": "Podvojen ali poznejši dogodek ne more obiti kanoničnih pravil stanja alarma.",
            "bullet3": "Poimenovana cona senzorja, ali Nedodeljeno, če je nima, mora biti v načinu aktivna.",
            "bullet4": "Uporabi se preglasitev časa cone; sicer se uporabita vrsta sprožitve načina in zakasnitev vstopa.",
            "body": "RUBISE dogodek upravljanega senzorja vrednoti v stalnem vrstnem redu, preden začne zakasnitev vstopa ali sprožitev.",
            "example": "Primer: omogočen senzor vrat v aktivni coni Vhod s 30-sekundno zakasnitvijo cone po meri začne Čaka za 30 sekund, tudi če je privzeta vrednost načina takojšnja."
          },
          "settings": {
            "title": "Oznake, zakasnitve in vedenje sprožitve",
            "bullet1": "Vedenje takojšnje sprožitve ne uporablja opozorila ob vstopu za prizadeto cono.",
            "bullet3": "Ob izklopljeni samodejni ponastavitvi Sprožen ostane aktiven do pooblaščenega izklopa.",
            "bullet4": "Časovni potek posamezne cone lahko uporablja privzeto vrednost načina, vsili takojšnje vedenje ali določi zakasnitev po meri.",
            "bullet2": "Vedenje zakasnitve vstopa se začne s stanjem Čaka in sproži samo, če alarm ni pravočasno izklopljen.",
            "warning": "Kratka zakasnitev vstopa skrajša odzivni čas. Dolga zakasnitev pusti več časa, preden se alarm popolnoma sproži.",
            "body": "Zakasnitev izhoda nadzira, kako dolgo vklop čaka. Zakasnitev vstopa nadzira opozorilno obdobje, preden zaščiten dogodek postane sprožitev. Časovna omejitev sprožitve velja samo, ko je omogočena samodejna ponastavitev sprožitve."
          },
          "types": {
            "title": "Doma, Odsoten, Noč, Dopust in Prilagojena izključitev",
            "bullet3": "Vklopi – ponoči je mogoče prilagoditi za spalne prostore in nočno vedenje vstopa.",
            "warning": "Imena načinov so samo vodilo. Preglejte aktivne cone, prikazane na vsaki kartici načina.",
            "bullet4": "Vklopi – dopust lahko uporablja strožjo ali dolgotrajnejšo zaščito za prazno posest.",
            "bullet1": "Vklopi – doma običajno ščiti vhode in senzorje oboda, medtem ko ljudje ostanejo notri.",
            "bullet5": "Vklopi – prilagojena izključitev je dodaten izrecen pravilnik, ne samodejna začasna izjema.",
            "bullet2": "Vklopi – odsoten običajno poleg vhodov in senzorjev oboda vključuje tudi notranje senzorje gibanja.",
            "body": "RUBISE podpira pet stabilnih načinov: Vklopi – doma, Vklopi – odsoten, Vklopi – ponoči, Vklopi – dopust in Vklopi – prilagojena izključitev. Njihova imena opisujejo predvideno uporabo, dejanska zaščita pa izhaja iz vaše shranjene konfiguracije con in časov."
          }
        },
        "intro": "Spoznajte, kako vsak način vklopa izbere cone, zakasnitve in izjeme senzorjev, preden se alarm lahko sproži.",
        "safetyNote": "Spremembe načinov vplivajo na prihodnje odločitve o vklopu in sprožitvi. Spremembe preizkusite, ko je sistem izklopljen, in pred zanašanjem preverite vsak zaščiten vhod."
      },
      "zones": {
        "title": "Pomoč za Cone",
        "snapshot": {
          "named": "Poimenovane cone",
          "empty": "Prazne cone",
          "assigned": "Dodeljeni senzorji",
          "unassigned": "Nedodeljeni senzorji"
        },
        "sections": {
          "overview": {
            "title": "Kaj počnejo cone",
            "bullet2": "Cona je lahko prazna, medtem ko se naprave načrtujejo ali zamenjujejo.",
            "bullet3": "Opozorila senzorjev in viri samo za opozorila so ločeni od običajnega vrednotenja sprožitve con.",
            "body2": "Imena con so za ljudi; RUBISE ob preimenovanju obstoječe cone ohrani stabilen notranji ključ cone.",
            "bullet1": "Uporabljajte cone, ki ustrezajo vedenju zaščite, kot so Vhod, Obod, Notranjost ali nadstropje ali območje.",
            "body": "Cona združuje upravljane alarmne senzorje, da lahko vsak način omogoči skupino in uporabi en pravilnik časov. Senzor lahko pripada več poimenovanim conam."
          },
          "troubleshooting": {
            "title": "Odpravljanje težav",
            "bullet1": "Senzor manjka: pred dodelitvijo potrdite, da obstaja in je omogočen v Senzorjih.",
            "bullet5": "Podobno videča imena: pred spremembo članstva primerjajte ID-je upravljanih senzorjev v Senzorjih.",
            "bullet3": "Izbrisana cona še vedno vpliva na povzetek načina: odprite in shranite način, da odstranite ali zamenjate zastarele reference časov.",
            "bullet4": "Senzor sproži, čeprav se zdi nezaščiten: preglejte pravilnik ciljne cone ali Nedodeljeno in izjeme načina.",
            "bullet2": "Senzor se pojavi v več pravilnikih: preglejte vsa njegova običajna članstva v conah in aktivne cone v trenutnem načinu.",
            "body": "Ko se senzor pojavi v napačnem pravilniku, začnite z njegovim ID upravljanega senzorja, preglejte vsako običajno cono, ki ga vsebuje, nato preverite, katere od teh con so v načinu aktivne."
          },
          "unassigned": {
            "title": "Nedodeljeni senzorji",
            "bullet1": "Vsak način lahko neodvisno ščiti ali prezre Nedodeljeno.",
            "bullet2": "Ko poimenovano cono izbrišete, se njeni senzorji brez druge cone samodejno premaknejo v Nedodeljeno.",
            "bullet3": "Novi senzorji ostanejo Nedodeljeni, dokler jih namerno ne umestite v poimenovano cono.",
            "warning": "Ne predpostavljajte, da je nedodeljeni senzor prezrt. Privzeti pravilnik načina lahko ščiti Nedodeljeno.",
            "body": "Nedodeljeno je izračunana skupina upravljanih senzorjev, ki ne spadajo v nobeno poimenovano cono. To ni shranjena cona, ki bi jo bilo mogoče preimenovati ali izbrisati."
          },
          "testing": {
            "title": "Varno preizkusite spremembe con",
            "bullet1": "Razširite vsako cono in potrdite, da vsebuje pričakovane senzorje.",
            "bullet3": "Odprite vsak omogočen način in potrdite aktivne cone in zakasnitve po conah.",
            "bullet2": "Na seznamu Nedodeljeno preverite senzorje, ki jih je premaknilo brisanje ali nepopolno urejanje.",
            "bullet4": "Vklopite nadzorovan preizkusni način in vklopite po en reprezentativen senzor za vsako spremenjeno cono.",
            "bullet5": "Potrdite pričakovano zakasnitev vstopa ali takojšnjo sprožitev, nato izklopite s pooblaščeno poverilnico.",
            "body": "Po urejanju con preverite nastali pravilnik na straneh Cone in Načini, preden običajno vklopite."
          },
          "membership": {
            "title": "Dodajanje, preimenovanje, premikanje in brisanje",
            "bullet3": "Brisanje odstrani poimenovano cono. Senzorji brez druge cone postanejo Nedodeljeni.",
            "bullet1": "Preimenovanje ohrani obstoječi notranji ključ cone in članstvo senzorjev.",
            "bullet4": "Brisanje cone ne izbriše njenih senzorjev ali zgodovine njihove dejavnosti.",
            "bullet2": "Premik senzorja spremeni, kateri pravilnik cone in zakasnitev po coni veljata za prihodnje dogodke.",
            "warning": "Trenutno brisanje samodejno ne prepiše vsake shranjene reference zakasnitve načina. Po brisanju preglejte in shranite prizadete načine.",
            "body": "Z dodajanjem ali urejanjem cone določite, katere senzorje vsebuje. Izbrani senzorji ostanejo tudi v drugih poimenovanih conah, ki jim pripadajo."
          },
          "modeImpact": {
            "title": "Kako spremembe con vplivajo na načine",
            "bullet3": "Preimenovana cona ohrani svoj pravilnik, ker se notranji ključ ne spremeni.",
            "bullet2": "Novo ustvarjena cona brez izrecne starejše nastavitve načina se obravnava kot aktivna.",
            "bullet4": "Izbrisana cona izgine iz vmesnika Cone; njeni senzorji brez druge cone sledijo pravilniku Nedodeljeno.",
            "bullet1": "Senzor, premaknjen v drugo cono, takoj sledi pravilniku načina ciljne cone.",
            "example": "Primer: premik notranjega senzorja gibanja v Vhod mu lahko v načinu Odsoten da zakasnitev vstopa, če ima Vhod preglasitev z zakasnitvijo.",
            "body": "Načini shranjujejo izbire aktivnih con in neobvezne zakasnitve po stabilnem ključu cone. Sprememba članstva lahko zato spremeni zaščito, ne da bi se spremenila sama kartica načina."
          },
          "behavior": {
            "title": "Vedno vklopljeno in potrditev z dvema senzorjema",
            "body": "Vsaka cona ima dve neobvezni vedenji pod Vedenje cone v pogovornem oknu cone.",
            "bullet1": "Vedno vklopljeno (24 ur): senzorji cone takoj sprožijo alarm v vsakem stanju, tudi Izklopljeno in med zakasnitvijo izhoda ali vstopa. Noben način, izjema ali izključitev odprtega senzorja jih ne more utišati.",
            "bullet2": "Vedno vklopljeno uporabite za senzorje plina, vode ali sabotaže, ki morajo oglasiti sireno. Brez tega ti senzorji pošljejo samo svoje Opozorilo senzorja, medtem ko je alarm izklopljen.",
            "bullet3": "Potrebuje drugi senzor: en sam sprožitveni dogodek ne sproži. V oknu (10 do 600 sekund) se mora sprožiti tudi drug senzor v isti coni. Nepotrjena sprožitev je samo zabeležena v zgodovini.",
            "bullet4": "Potrditev potrebuje vsaj dva senzorja in je ni mogoče združiti z Vedno vklopljeno. Senzor, ki je tudi v coni brez potrditve, še vedno sproži sam.",
            "warning": "Cona Vedno vklopljeno se oglasi podnevi in ponoči, tudi ko ste doma in je alarm izklopljen. En sam kontakt vrat v coni s potrditvijo alarma nikoli ne sproži sam."
          },
          "examples": {
            "title": "Praktične postavitve in robni primeri",
            "bullet1": "Vhod: vrata, ki se uporabljajo za običajen prihod, pogosto z zakasnitvijo vstopa.",
            "bullet2": "Obod: okna in zunanje odprtine, ki se lahko sprožijo takoj.",
            "bullet3": "Notranjost: senzorji gibanja, običajno aktivni v načinu Odsoten in neaktivni v načinu Doma.",
            "bullet4": "Nedodeljeno: začasno območje, ki ga je treba še vedno pregledati v vsakem načinu.",
            "body": "Raje uporabite majhno število con, osredotočenih na vedenje, kot veliko sob z enakimi pravilniki.",
            "example": "Če eno okno potrebuje drugačno vedenje od preostalega Oboda, uporabite izjemo senzorja načina ali ločeno cono samo, kadar je razlika namerna in vzdrževana."
          }
        },
        "intro": "Organizirajte upravljane senzorje v poimenovane skupine zaščite in razumite, kako spremembe con vplivajo na vklopljene načine.",
        "safetyNote": "Cone organizirajo odločitve alarma; ne nadomeščajo omogočitve senzorjev, izjem načinov ali časov po načinih.",
        "modeReviewWarning": "Pomembno: po vsaki spremembi članstva v coni, preimenovanju ali brisanju preglejte vsak omogočen način. Pravilnik nove ali nedodeljene cone je lahko privzeto aktiven, reference časov izbrisane cone pa lahko ostanejo v shranjenih podatkih načina, dokler se način ne posodobi."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Informacija",
          "warning": "Opozorilo",
          "critical": "Kritično",
          "emergency": "Nujno"
        },
        "snapshot": {
          "total": "Pravila",
          "enabled": "Omogočena pravila",
          "recent": "Nedavna opozorila",
          "disabled": "Onemogočena pravila",
          "scheduled": "Pravila z urnikom",
          "severity": "Privzeta resnost"
        },
        "related": {
          "rules": "Odpri Pravila",
          "zones": "Odpri Cone",
          "sensors": "Odpri Senzorje",
          "recent": "Odpri Nedavna opozorila",
          "notifications": "Odpri Obvestila",
          "messageEditor": "Odpri Urejevalnik sporočil",
          "history": "Odpri Zgodovino obvestil",
          "settings": "Odpri nastavitve Opozoril senzorjev"
        },
        "sections": {
          "tutorials": {
            "title": "12. Vodniki",
            "bullet1": "Potrdite, da se Preizkus pojavi v Zgodovini obvestil.",
            "bullet3": "Ponovite znotraj premora in preverite, da se ne pošlje drugo opozorilo.",
            "bullet4": "S kratkim začasnim urnikom preverite vedenje znotraj in zunaj okna.",
            "bullet2": "Potrdite, da se prava aktivacija pojavi v Zgodovini obvestil in Nedavnih opozorilih.",
            "example": "Za kontakt nabiralnika izberite vir kontakta, resnost Informacija, Vedno, eno osebno napravo in izklopljeno čiščenje obvestila.",
            "body": "Začnite z enim nizkotveganim virom in eno znano napravo. Shranite pravilo Informacija, vedno aktivno, s kratkim premorom, uporabite Preizkus, nato izvedite en pravi vklop, ko je alarm izklopljen."
          },
          "edgeCases": {
            "title": "14. Robni primeri",
            "bullet1": "Onemogočeni ali nedostopni viri ne ustvarijo opozorila in ne spremenijo stanja alarma.",
            "bullet2": "Spremembe članstva v coni začnejo veljati med izvajanjem; prazne ali izbrisane cone se ne morejo sprožiti.",
            "bullet3": "Izbrisan cilj ali prazna skupina lahko ne pusti nobenega omogočenega cilja, zato se pošiljanje ne uveljavlja.",
            "warning": "Vklopljen alarm lahko isti vir neodvisno obdela po svojem običajnem pravilniku načina.",
            "bullet4": "Neuspeh obvestila nikoli ne spremeni stanja alarma, druge razrešene naprave pa se še vedno poskusijo po vrsti.",
            "bullet5": "Pravila, nastavitve, Nedavna opozorila in časovni žigi premora so trajno shranjeni v shrambi Opozoril senzorjev; čiščenje hrambe še vedno velja.",
            "body": "Upravljani dogodki se vrednotijo kot dejavnost; izrecni neaktivni dogodki in neaktivna stanja so prezrta. Binarni senzorji Home Assistant se sprožijo samo ob pravem prehodu iz neaktivne vrednosti v nastavljeno aktivno vrednost, ne neprekinjeno, medtem ko so aktivni."
          },
          "events": {
            "title": "11. Dogodki Home Assistant",
            "warning": "Izogibajte se zankam avtomatizacij, ki isti vir spreminjajo ponavljajoče. Dodajte pogoje in ustrezen premor.",
            "bullet2": "Namenjen je naprednim avtomatizacijam Home Assistant. Za izvajanje dejanj iz samega RUBISE pravilo povežite z Odzivom alarma; Opozorila senzorjev ne izvajajo nobenih drugih dejanj.",
            "bullet1": "Dogodek vsebuje počiščene metapodatke pravila, vira, senzorja, cone, resnosti, urnika in cilja, kjer so na voljo.",
            "body": "Ko sta omogočena globalno objavljanje dogodkov in možnost dogodka pravila, RUBISE po zabeležbi primernega opozorila sproži rubise_home_alarm_sensor_alert."
          },
          "uses": {
            "title": "13. Pogosta uporaba",
            "bullet4": "Vrata na ograji: kontakt, Vedno, 30-sekundni premor.",
            "bullet3": "Omarica z zdravili: kontakt, Vedno, naprava skrbnika, Opozorilo.",
            "bullet1": "Zadnja lopa: gibanje, Vedno, lastnikova naprava, Opozorilo, 5-minutni premor.",
            "bullet2": "Ločena garaža: cona, 22:00–07:00, varnostna skupina, Opozorilo, 2-minutni premor.",
            "bullet5": "Vrata zamrzovalnika: binarni senzor Template, ki se aktivira šele po želenem trajanju odprtosti.",
            "body": "Izberite resnost in premor, ki ustrezata ceni ponavljajoče se dejavnosti, ne pomembnosti imena sobe."
          },
          "recent": {
            "title": "9. Nedavna opozorila",
            "bullet1": "To ni Zgodovina alarma, Zgodovina obvestil ali trajna revizijska shramba.",
            "bullet2": "Dni hrambe in največje število vnosov nadzirajo Nastavitve in se samodejno počistijo.",
            "bullet3": "Počisti Nedavna opozorila odstrani samo ta vir, ne pravil, senzorjev, časovnih žigov premora, Zgodovine alarma ali Zgodovine obvestil.",
            "body": "Nedavna opozorila so kratek vir pravih sprožitev Opozoril senzorjev, ki so prestale ujemanje vira, urnik, premor in razrešitev ciljev. Lahko prikaže pravilo, vir, cono, resnost, povzetek cilja in čas."
          },
          "testing": {
            "title": "15. Varno preizkušanje",
            "bullet1": "Uporabite eno preizkusno napravo in resnost Informacija ali Opozorilo.",
            "bullet4": "Nočni urnik preizkusite blizu začetka, polnoči in konca.",
            "bullet3": "Ponovite znotraj premora in po njem, da preverite meje zatiranja.",
            "bullet2": "Ko je alarm izklopljen, vklopite vir in potrdite, da glavni alarm ostane Izklopljeno.",
            "bullet5": "Interakcijo z vklopljenim alarmom preizkusite šele po pregledu siren, stopnjevanja, odzivov in zanesljivega načina izklopa.",
            "warning": "Pred preizkusom Kritično, Nujno ali vedenja vklopljenega alarma opozorite ljudi, ki lahko prejmejo varnostna obvestila.",
            "body": "Najprej preizkusite usmerjanje, nato pravo aktivacijo, premor, urnik in nazadnje interakcijo z alarmom v nadzorovanem okolju."
          },
          "creating": {
            "title": "4. Ustvarjanje pravila",
            "bullet2": "Izberite resnost Informacija, Opozorilo, Kritično ali Nujno.",
            "bullet1": "Izberite eno ali več omogočenih naprav za obvestila ali skupin.",
            "bullet3": "Izberite Vedno, Po urniku ali Onemogočeno in nastavite premor.",
            "bullet4": "Neobvezni kontrolniki vključujejo dogodek Home Assistant in umestitev samo za opozorila, kjer jo vrsta vira podpira.",
            "bullet5": "Shranite, nato s Preizkusom preverite usmerjanje in upodobitev sporočila, ne da bi simulirali spremembo stanja senzorja.",
            "example": "Jasno ime, kot je Dejavnost v zadnji lopi, je lažje diagnosticirati kot model naprave ali notranji ID entitete.",
            "body": "Odprite Pravila, izberite Dodaj pravilo opozorila, dajte mu ime glede na namen, nato izberite Upravljani senzor, Binarni senzor Home Assistant ali Cona in določite natančne vire."
          },
          "troubleshooting": {
            "title": "16. Odpravljanje težav",
            "bullet4": "Napačen čas: preverite časovni pas Home Assistant, njegovo nastavitev 12/24-urnega zapisa in začetni dan nočnega urnika.",
            "bullet5": "Pravilo cone se je ustavilo: potrdite, da cona še obstaja in vsebuje omogočene senzorje.",
            "bullet2": "Brez nedavnega vnosa: dogodek ni prestal ujemanja, urnika, premora ali razrešitve ciljev.",
            "bullet6": "Dogodek HA manjka: omogočite globalne dogodke Opozoril senzorjev in možnost dogodka pravila.",
            "bullet1": "Nedavni vnos, a brez obvestila na telefonu: preglejte Zgodovino obvestil in vedenje dostave naprave.",
            "bullet3": "Preveč opozoril: podaljšajte premor, zožite urnik ali uporabite binarni senzor Template, ki upošteva trajanje.",
            "body": "Če Preizkus deluje, prava dejavnost pa ne, preverite po tem vrstnem redu: globalno omogočitev, pravilo, prehod stanja vira, urnik, premor, omogočitev vira, trenutno članstvo v coni in razpoložljivost cilja."
          },
          "alertOnly": {
            "title": "8. Senzorji samo za opozorila",
            "bullet3": "Premik senzorja spremeni njegovo običajno vedenje načinov in cone.",
            "bullet1": "Samo za opozorila je izbira organizacije senzorja, ne stikalo obvestil.",
            "warning": "Pred potrditvijo premika v samo za opozorila preglejte Načine in članstvo v conah.",
            "bullet2": "Ne velja za pravila binarnih senzorjev Home Assistant ali neposredno za pravila con.",
            "body": "Podprta pravila upravljanih senzorjev lahko senzorje premaknejo v namensko območje samo za opozorila. Senzor ostane omogočen za Opozorila senzorjev, vendar prek te dodelitve cone ne sproži glavnega alarma."
          },
          "targets": {
            "title": "5. Cilji in resnost",
            "bullet1": "Informacija je primerna za rutinsko dejavnost.",
            "bullet2": "Opozorilo je za dejavnost, ki zahteva pozornost.",
            "bullet3": "Kritično in Nujno lahko izbereta močnejše vedenje naprave in ju uporabljajte premišljeno.",
            "bullet4": "Zgodovina obvestil beleži dejanske poskuse dostave po napravah; Nedavna opozorila so samo vir sprožitev Opozoril senzorjev.",
            "warning": "Rutinsko gibanje z resnostjo Kritično ali Nujno lahko sproži zvok ali preglasitev glasnosti, nastavljeno za to napravo.",
            "body": "Pravilo izbrane skupine in naprave razreši v trenutno omogočene naprave za obvestila. Skupine uporabljajo svoje trenutno članstvo. Če se noben omogočen cilj ne razreši, RUBISE ne pošlje in ne ustvari uspešnega sprožitve Nedavnih opozoril."
          },
          "overview": {
            "title": "1. Kaj počnejo Opozorila senzorjev",
            "bullet1": "Alarma ne vklopijo ali izklopijo.",
            "bullet2": "Ne vstopijo v Zakasnitev vstopa ali Sprožen.",
            "bullet3": "Ne aktivirajo sirene, odzivov alarma ali Receptov.",
            "bullet4": "Nastavitve dostave naprave za obvestila in vedenje Urejevalnika sporočil še vedno veljajo.",
            "body2": "Po poskusu pravega pošiljanja RUBISE shrani počiščen vnos Nedavna opozorila in lahko sproži neobvezen dogodek Home Assistant.",
            "example": "Opozorila senzorjev uporabite za lopo, vrata, nabiralnik, omaro, vrata zamrzovalnika, delavnico, shrambo ali drugo dejavnost, ki jo je vredno poznati, ne da bi jo obravnavali kot vlom.",
            "body": "Opozorila senzorjev vas obvestijo, ko izbrani binarni viri dejavnosti postanejo aktivni, tudi ko je RUBISE Home Alarm izklopljen. Ujemajoče se pravilo pred pošiljanjem preveri svoj urnik, premor za posamezen vir in omogočene cilje obvestil."
          },
          "sources": {
            "title": "3. Viri in vrste pravil",
            "bullet2": "Pravila con shranjujejo ID-je con in članstvo razrešijo med izvajanjem.",
            "bullet3": "Premik senzorja v izbrano cono ali iz nje spremeni, kaj spremlja njeno pravilo cone.",
            "bullet4": "Prazna, izbrisana ali neveljavna cona ne more ustvariti opozorila in zahteva pregled konfiguracije.",
            "bullet1": "Številske entitete se ne spremljajo neposredno; najprej ustvarite binarni senzor Threshold ali Template v Home Assistant.",
            "example": "Temperatura zamrzovalnika nad mejo: številski senzor -> binarni senzor Threshold v Home Assistant -> pravilo Opozorila senzorja.",
            "body": "Pravila upravljanih senzorjev spremljajo vire, ki jih upravlja RUBISE, vključno s podprtimi senzorji RF Bridge, MQTT, ESPHome, Home Assistant in po meri. Pravila binarnih senzorjev Home Assistant spremljajo izbrane entitete binary_sensor. Pravila con spremljajo trenutne člane izbranih con RUBISE."
          },
          "settings": {
            "title": "10. Nastavitve Opozoril senzorjev",
            "bullet2": "Privzete vrednosti zapolnijo nove ali nepopolne vrednosti pravil; ne spreminjajo glavnih načinov alarma.",
            "bullet3": "Te nastavitve ne spremenijo zakasnitve vstopa, opomnikov sprožitve, siren ali pravil obvestil alarma.",
            "bullet1": "Cilji, resnost, premor, urnik in nastavitve dogodkov posameznega pravila imajo prednost, kjer so shranjeni.",
            "body": "Nastavitve vsebujejo privzete vrednosti Opozoril senzorjev in omejitve vira med izvajanjem: privzeto skupino, resnost, premor, samodejni čas Home Assistant, pravilnik dogodkov Home Assistant ter hrambo in največje število vnosov Nedavnih opozoril."
          },
          "schedules": {
            "title": "6. Urniki in časovna okna",
            "example": "Ločena garaža: delavniki 22:00–06:00 in konci tedna 23:00–08:00.",
            "bullet1": "Več oken lahko pokrije različna obdobja med tednom in ob koncih tedna.",
            "bullet3": "Spremembe poletnega časa sledijo podatkom o časovnem pasu, ki jih zagotavlja Home Assistant.",
            "bullet2": "Samodejno se uporablja trenutni časovni pas Home Assistant; neveljaven časovni pas platforme med izvajanjem varno preide na UTC.",
            "body2": "Nočno okno, kot je ponedeljek od 22:00 do 06:00, se začne v ponedeljek zvečer in se nadaljuje v torek zjutraj. Izbrani dan je začetni dan.",
            "body": "Vedno dovoli dejavnost kadar koli. Po urniku dovoli dejavnost samo znotraj enega od shranjenih oken. Onemogočeno pravilo ohrani, vendar mu nikoli ne dovoli sprožitve."
          },
          "limits": {
            "title": "17. Omejitve in avtomatizacije Home Assistant",
            "bullet2": "Za poljubne storitve, skripte, ponovne poskuse, razvejanje ali upravljanje naprav uporabite avtomatizacije Home Assistant.",
            "bullet3": "Za stanje vloma, zakasnitev vstopa, sirene, odzive, opomnike in stopnjevanje uporabite glavni alarm.",
            "bullet1": "Za številske vrednosti, trajanja ali sestavljene pogoje uporabite binarni senzor Threshold ali Template v Home Assistant.",
            "bullet4": "Opozorila senzorjev ohranite za jedrnato zavedanje dejavnosti s predvidljivimi urniki, premori, cilji in resnostjo.",
            "body": "Opozorila senzorjev namenoma spremljajo binarno dejavnost in zagotavljajo usmerjanje samo z obvestili. Niso splošen mehanizem avtomatizacij."
          },
          "cooldown": {
            "title": "7. Premor in ponavljajoča se dejavnost",
            "bullet4": "Čiščenje Nedavnih opozoril ne ponastavi časovnih žigov premora pravil.",
            "bullet1": "Dejavnost znotraj premora je zavržena, ne pa v čakalni vrsti za poznejšo dostavo.",
            "bullet2": "Aktivacija je primerna, kadar je pretekli čas enak premoru ali daljši od njega.",
            "bullet3": "Časovni žigi premora se posodobijo, ko so cilji razrešeni in poskusi obvestil dokončani.",
            "example": "S 60-sekundnim premorom je dejavnost ob 12:00:20 po opozorilu ob 12:00:00 zatrta; dejavnost ob 12:01:00 je lahko primerna.",
            "body": "Premor se preverja po pravilu in po sprožilnem viru. V pravilu cone premor enega senzorja samodejno ne zatre drugega senzorja v isti coni."
          },
          "comparison": {
            "title": "2. Opozorila senzorjev proti glavnemu alarmu",
            "bullet1": "Isti fizični senzor lahko sodeluje v obeh sistemih.",
            "bullet2": "Opozorilo senzorja nikoli ne zatre običajne sprožitve alarma, kadar je senzor v vklopljenem načinu primeren.",
            "bullet3": "Dodajanje senzorja v vsak način naredi zaznavanje vloma; dodajanje pravila opozorila samo sporoča primerno dejavnost.",
            "warning": "Pri preizkušanju senzorja, ki je tudi v aktivni coni alarma, pričakujte oba izida in računajte na sirene, stopnjevanje in obvestila alarma.",
            "body": "Glavni alarm ščiti aktivne cone glede na trenutni vklopljen način in lahko preide v Zakasnitev vstopa ali Sprožen. Opozorila senzorjev so neodvisna pravila samo z obvestili z lastnimi viri, urnikom, cilji, resnostjo in premorom."
          }
        },
        "title": "Pomoč za Opozorila senzorjev",
        "openAria": "Odpri pomoč za Opozorila senzorjev",
        "intro": "Spoznajte, kako deluje spremljanje senzorjev in con samo z obvestili, ne da bi spremenili glavno stanje alarma.",
        "safetyNote": "Opozorila senzorjev lahko obvestijo, medtem ko je alarm izklopljen, vendar nikoli ne vklopijo, ne izklopijo, ne začnejo Zakasnitve vstopa, ne sprožijo sirene in ne izvajajo odzivov alarma."
      },
      "sosDuress": {
        "title": "Pomoč za SOS / Prisila",
        "intro": "Razumite profile nujnih primerov, PIN-e, dogodke, obvestila, kontrolnike Pametne kartice alarma, strojne vire in varno preizkušanje.",
        "openAria": "Odpri pomoč za SOS in Prisilo",
        "safetyNote": "SOS in Prisila lahko stopita v stik z zaupanja vrednimi osebami, ustvarita trajne nujne dogodke ali sprožita običajni alarm. Pred zanašanjem pregledajte vsako vedenje in vsak cilj dostave.",
        "snapshot": {
          "enabled": "Potek za nujne primere",
          "incident": "Trenutni dogodek",
          "targets": "Neposredne poti",
          "sources": "Omogočeni viri",
          "repeat": "Pravilnik ponavljanja",
          "escalation": "Stopnjevanje"
        },
        "related": {
          "devices": "Odpri Naprave za obvestila",
          "messageEditor": "Odpri Urejevalnik sporočil",
          "history": "Odpri Zgodovino obvestil",
          "alarmCard": "Odpri nastavitve Kartice alarma",
          "esphome": "Odpri Upravitelja ESPHome",
          "users": "Odpri Uporabnike in poverilnice",
          "system": "Odpri nastavitve Sistema",
          "alarmHistory": "Odpri Zgodovino alarma"
        },
        "sections": {
          "overview": {
            "title": "1. Kaj je SOS / Prisila",
            "body": "SOS / Prisila je potek RUBISE samo za nujne primere. Ustvari ločen, trajen dogodek s profilom nujnega primera, vedenjem, virom, potjo obvestil in življenjskim ciklom dogodka.",
            "body2": "Lahko ostane neodvisen od običajnega alarma ali namerno vstopi v običajno pot Sprožen. Izbrano vedenje določa, kateri učinek nastopi.",
            "bullet1": "Prisila je namenjena prikritim primerom prisilnega izklopa.",
            "bullet2": "SOS je namenjen izrecni panici ali situacijam, ko je pomoč potrebna takoj.",
            "bullet3": "Aktiven dogodek ostane ločeno pregledljiv, tudi ko se običajni alarm zdi miren ali pozneje spremeni stanje.",
            "example": "Namenski gumb za paniko lahko ustvari viden dogodek SOS, PIN za prisilo pa lahko ustvari prikrit dogodek med navidezno običajnim izklopom."
          },
          "separation": {
            "title": "2. Zakaj je ločen od alarma",
            "body": "Običajno stanje alarma odgovori, ali je objekt Izklopljeno, Vklapljanje, Čaka, Vklopljeno ali Sprožen. Nujni dogodek odgovori, ali je nekdo sporočil SOS ali Prisilo in ali so ga posredovalci potrdili ali zaključili.",
            "bullet1": "Samo dogodek lahko obvesti in beleži, ne da bi spremenil stanje alarma.",
            "bullet2": "Tiha prisila lahko uporabi svoj prikriti učinek, medtem ko dogodek ostaja aktiven.",
            "bullet3": "Sproži alarm namerno ustvari tako nujni dogodek kot običajno sprožitev alarma.",
            "warning": "Mirne ali Izklopljene površine alarma ne obravnavajte kot dokaz, da dogodka Prisila ni."
          },
          "comparison": {
            "title": "3. Prisila proti SOS",
            "body": "Profil izraža pomen aktivacije. Prisila daje prednost diskretnosti; SOS daje prednost vidnemu odzivu na nujni primer. Vsak profil je mogoče združiti z združljivim vedenjem, vendar mora združitev ustrezati resničnemu primeru uporabe.",
            "bullet1": "Profil Prisila: prisilna interakcija, prikrito poročanje, zaupanja vredni prejemniki, privzeto diskreten vmesnik.",
            "bullet2": "Profil SOS: izrecna panika, viden dogodek, nujna obvestila, neobvezna sprožitev alarma.",
            "bullet3": "Za oba profila uporabite različne PIN-e in jasno označene strojne vire.",
            "warning": "Prikritega poteka Prisile ne nastavljajte tako, da oddaja vidne kazalnike, ki bi lahko nekoga postavili v večje tveganje."
          },
          "behaviors": {
            "title": "4. Načini vedenja",
            "body": "Vsaka aktivacija uporablja enega od štirih načinov vedenja, ki jih ima v lasti zaledje.",
            "bullet1": "Tiha prisila: ustvari prikrit dogodek, pošlje zaupanja vredna obvestila in uporabi nastavljen navidezno miren učinek.",
            "bullet2": "Glasna panika: ustvari viden nujni dogodek in ga je mogoče združiti s sirenami ali nujnimi dejanji.",
            "bullet3": "Samo dogodek: ustvari in sporoči dogodek, ne da bi spremenil običajno stanje alarma.",
            "bullet4": "Sproži alarm: ustvari dogodek in vstopi v običajni cevovod sprožitve alarma, vključno z njegovimi odzivi in obvestili alarma.",
            "warning": "Sproži alarm lahko ustvari obvestila SOS / Prisila in običajna obvestila Alarm sprožen. Preizkusite obe poti."
          },
          "pins": {
            "title": "5. PIN-i, privzete vrednosti in zaklep",
            "body": "Aktivacija Prisile, aktivacija SOS in nadzor dogodka uporabljajo ločene nastavitve PIN. Neobdelane vrednosti PIN ta vodnik nikoli ne prikaže, API-ji konfiguracije jih ne vrnejo in niso vključene v obvestila in dogodke.",
            "bullet1": "Dobavljeni PIN za Prisilo je 000000. Pred pravo uporabo ga spremenite; podpora PIN za Prisilo je v privzeti konfiguraciji omogočena.",
            "bullet2": "Dobavljeni PIN za SOS je 111111. Podpora PIN za SOS je privzeto onemogočena.",
            "bullet3": "Dobavljeni PIN za nadzor dogodka je 222222. Nadzor dogodka je privzeto onemogočen in ne more aktivirati SOS.",
            "bullet4": "Privzeti nujni PIN-i zahtevajo izrecno potrditev preizkušanja, ko so ohranjeni.",
            "bullet5": "Aktivacija v nujnem primeru je lahko po pravilniku dovoljena med običajnim zaklepom PIN. Dostop nadzora dogodka med zaklepom je ločena nastavitev in je privzeto izklopljen.",
            "bullet6": "Spremembe konfiguracije in zaključitev, zaščitena s skrbnikom, še vedno sledijo Zaklepu konfiguracije in odobritvi zaledja.",
            "warning": "Nikoli ne uporabite ponovno običajnega PIN uporabnika, PIN za Prisilo, PIN za SOS ali PIN za nadzor dogodka."
          },
          "lifecycle": {
            "title": "6. Življenjski cikel dogodka",
            "body": "Dogodek prehaja skozi stanja Aktiven, Potrjen in Zaključen. Ta stanja so neodvisna od običajnega stanja alarma.",
            "bullet1": "Aktiven: nujni primer ostaja nerešen in ponavljanje ali stopnjevanje se lahko nadaljuje.",
            "bullet2": "Potrjen: pooblaščena oseba zabeleži, da je bil dogodek viden; dogodek ni rešen.",
            "bullet3": "Zaključen: dogodek je rešen, ponavljajoča se obvestila se ustavijo, razreševalec pa je varno zabeležen.",
            "bullet4": "Ponovljena aktivacija med aktivnim dogodkom posodobi aktivni dogodek, namesto da bi ustvarila nepovezano običajno stanje alarma.",
            "bullet5": "Seznam nedavnih dogodkov je površina za pregled; revizija in zgodovina alarma ostajata trajni površini dokazov.",
            "warning": "Potrjen ne pomeni varno in samodejno ne pomeni Zaključen."
          },
          "notifications": {
            "title": "7. Obvestila, ponovitve in stopnjevanje",
            "body": "SOS / Prisila uporablja običajni mehanizem obvestil, vključno z jezikom po napravah, vedenjem resnosti, vedenjem dostave, neposrednimi napravami, skupinami, predlogami Urejevalnika sporočil in Zgodovino obvestil.",
            "bullet1": "Ponavljanje je lahko onemogočeno, se nadaljuje do potrditve ali se nadaljuje do zaključitve.",
            "bullet2": "Privzeti interval ponavljanja je pet minut; preverjanje med izvajanjem zahteva najmanj 30 sekund.",
            "bullet3": "Potrditev ustavi opomnike, ko je ta pravilnik omogočen. Zaključitev vedno ustavi ponavljanja aktivnega dogodka.",
            "bullet4": "Stopnjevanje je neobvezno in privzeto onemogočeno. Izvede se samo, dokler dogodek po nastavljeni zakasnitvi ostaja nerešen.",
            "bullet5": "Potrditev ustavi stopnjevanje samo, kadar pravilnik stopnjevanja to izrecno določa; zaključitev ga ustavi.",
            "bullet6": "Zgodovina obvestil beleži poskuse po napravah kot Sprejeto, Ni uspelo, Preskočeno, Čaka ali Prekinjeno, ne da bi trdila, da je človek sporočilo prejel.",
            "warning": "Izberite samo zaupanja vredne prejemnike. Nujna sporočila lahko razkrijejo, da se je zgodil dogodek ali prikrit dogodek Prisila."
          },
          "incidentControl": {
            "title": "8. Potrditev in zaključitev",
            "body": "Kontrolniki plošče in Pametne kartice alarma uporabljajo zastavice odobritve zaledja. Glede na pravilnik je operacija lahko na voljo neposredno, zahteva PIN za nadzor dogodka ali PIN skrbnika.",
            "bullet1": "Potrditev zabeleži, da je nekdo videl dogodek, in lahko ustavi opomnike, če je tako nastavljeno.",
            "bullet2": "Zaključitev razreši dogodek, ustavi ponavljajoča se obvestila in zabeleži, kdo ga je razrešil.",
            "bullet3": "Zahtevaj skrbnika za zaključitev je privzeto omogočeno.",
            "bullet4": "Neobvezni PIN za nadzor dogodka je mogoče nastaviti za potrditev, zaključitev ali potrditev in nato zaključitev.",
            "bullet5": "Vnos PIN za nadzor dogodka deluje samo, dokler je dogodek SOS / Prisila aktiven, in sam ne sproži SOS.",
            "warning": "Dogodka ne zaključite samo zato, da utišate obvestila. Najprej potrdite, da je nujni primer rešen."
          },
          "sources": {
            "title": "9. Viri nujnih primerov",
            "body": "Namenski zapisi virov lahko upravljan senzor ali strojni signal določijo kot Prisilo ali SOS in izberejo njegovo vedenje. Vire lahko napajajo podprte poti RF Bridge, MQTT, Home Assistant, ESPHome ali upravljanih senzorjev.",
            "bullet1": "Samo za nujne primere izključi vir iz običajnega sodelovanja v alarmu.",
            "bullet2": "Tudi alarmni senzor omogoča, da vir ostane primeren za običajno vrednotenje načinov in za aktivacijo v nujnem primeru.",
            "bullet3": "Onemogočeni, manjkajoči, neznani ali neveljavni viri ne pridobijo nujne pristojnosti.",
            "bullet4": "Ohranjeno branje MQTT ali neznana poverilnica je zavrnjena po lastni varnostni poti in ne postane poskus nujnega PIN.",
            "warning": "Za namenske vhode panike ali prikrite vhode uporabite Samo za nujne primere, razen če je običajno vedenje vloma namerno potrebno."
          },
          "smartCard": {
            "title": "10. Nastavitev Pametne kartice alarma",
            "body": "Nastavitve Kartice alarma nadzirajo vidnost dogodkov, neobvezna dejanja, viden gumb SOS z držanjem in skrite kretnje. To so kontrolniki prikaza in vnosa; zaledje še vedno preveri vsako zahtevo.",
            "bullet1": "Vidni dogodki SOS so privzeto vklopljeni; diskretni dogodki Prisila so privzeto skriti.",
            "bullet2": "Kontrolnika Potrdi in Zaključi sta privzeto vklopljena, vendar se prikažeta samo, kadar dogodek in pravilnik zaledja to dovoljujeta.",
            "bullet3": "Viden gumb SOS je privzeto izklopljen. Ko je omogočen, uporablja potrjeno držanje s privzetimi tremi sekundami.",
            "bullet4": "Skrita dejanja v nujnem primeru so privzeto izklopljena in lahko uporabljajo držanje kota zgoraj levo, zgoraj desno, spodaj levo ali spodaj desno, držanje Izklopi ali držanje izbranega gumba PIN.",
            "bullet5": "Skrita držanja so privzeto tri sekunde in lahko zahtevajo korak potrditve.",
            "bullet6": "Kontrolniki z dejanji, zaščiteni s PIN, ostanejo ob poznejši uporabi odvisni od trenutnega stanja dogodka in odobritve.",
            "warning": "Skrite kretnje niso varnost z nejasnostjo. Tveganje nenamerne aktivacije preizkusite na vsaki postavitvi telefona in tablice."
          },
          "hardware": {
            "title": "11. ESPHome in strojne plošče",
            "body": "Upravljane plošče ESPHome in druge nastavljene integracije lahko prek običajnega cevovoda za nujne primere RUBISE oddajo namero SOS / Prisila. Plošča zagotovi namero; RUBISE ima v lasti identiteto, odobritev, vedenje, ustvarjanje dogodka in usmerjanje obvestil.",
            "bullet1": "V ustvarjen YAML, teme MQTT, dnevnike ali oznake gumbov ne vstavljajte pravih PIN-ov, značk ali skrivnosti poverilnic.",
            "bullet2": "Za operacije SOS, Prisila, potrditev in zaključitev uporabite ločene kontrolnike in premišljeno držanje.",
            "bullet3": "Pred zanašanjem na strojno opremo potrdite vedenje brez povezave, ponovne povezave, dvojnega pritiska in nedostopne storitve.",
            "bullet4": "Strojni kazalnik uspeha mora odražati rezultat zaledja, ne le lokalnega pritiska gumba.",
            "example": "Stenski gumb za paniko odda namero SOS. RUBISE ustvari dogodek in vrne sprejet ali zavrnjen rezultat prek poti upravljane plošče."
          },
          "events": {
            "title": "12. Dogodki Home Assistant",
            "body": "Napredne avtomatizacije lahko poslušajo počiščene dogodke življenjskega cikla, ne da bi prejele PIN-e ali skrivnosti poverilnic.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Avtomatizacije ne smejo predpostavljati, da je dogodek pregledal človek. Dodajte izrecne pogoje, se izogibajte zankam in ohranite razliko med Potrjen in Zaključen."
          },
          "uses": {
            "title": "13. Priporočena uporaba",
            "body": "Profile nujnih primerov uporabljajte samo v primerih, kjer sta trajen dogodek in premišljena pot odziva dragocena.",
            "bullet1": "Prikrito poročanje o prisilnem izklopu z edinstvenim PIN za Prisilo in zaupanja vrednimi zasebnimi prejemniki.",
            "bullet2": "Premišljen gumb za paniko, ki ustvari viden dogodek SOS.",
            "bullet3": "Gumb za medicinsko pomoč ali asistenco z Samo dogodek, kadar običajna sprožitev alarma ni primerna.",
            "bullet4": "Nujni vhod, ki namerno sproži sirene in običajni alarm prek Sproži alarm.",
            "bullet5": "Upravljana stenska plošča z izrecnimi kontrolniki potrditve in zaključitve za pooblaščene posredovalce."
          },
          "unsafeUses": {
            "title": "14. Nevarne uporabe, ki se jim je treba izogniti",
            "body": "Vedenja za nujne primere ne pripenjajte na rutinske, hrupne ali dvoumne kontrolnike.",
            "bullet1": "Izven nadzorovanega preizkušanja ne uporabljajte lahko ugibanega privzetega PIN.",
            "bullet2": "Prikritih obvestil Prisila ne pošiljajte nezaupanja vrednim, skupnim ali vidno izpostavljenim napravam.",
            "bullet3": "Navadnih senzorjev gibanja ne uporabljajte kot vhodov panike brez močnega filtriranja in jasnega razloga.",
            "bullet4": "Ne dovolite, da en sam nenamerni dotik ustvari nujni primer; uporabite premišljena držanja ali zaščiteno strojno opremo.",
            "bullet5": "Ne predpostavljajte, da potrditev odpravi nevarnost ali da sprejem obvestila dokazuje, da ga je oseba videla.",
            "bullet6": "Ne ustvarjajte avtomatizacij Home Assistant, ki dogodke zaključujejo samodejno brez preverjenega varnostnega postopka."
          },
          "setup": {
            "title": "15. Vodnik za popolno nastavitev",
            "body": "Potek za nujne primere gradite od dostave obvestil navznoter, nato preizkusite vsako plast, medtem ko vsi prizadeti vedo, da gre za preizkus.",
            "bullet1": "Dodajte in preizkusite zaupanja vredne Naprave za obvestila, skupine, jezik in vedenje dostave.",
            "bullet2": "Omogočite SOS / Prisila in izberite ločeni privzeti vedenji za Prisilo in SOS.",
            "bullet3": "Spremenite vsak nujni PIN, ki ga nameravate uporabljati; neuporabljene vrste PIN pustite onemogočene.",
            "bullet4": "Izberite pravilnika ustavitve ponavljanja in stopnjevanja ter preverite njune cilje.",
            "bullet5": "Namerno nastavite pravilnik nadzora dogodka in zaključitve skrbnika.",
            "bullet6": "Dodajte namenske vire nujnih primerov in se odločite med Samo za nujne primere in Tudi alarmni senzor.",
            "bullet7": "Po potrebi nastavite vidnost, kontrolnike, držanja in skrite kretnje Pametne kartice alarma.",
            "bullet8": "Nastavite in preverite namere ESPHome ali strojne opreme, ne da bi vgrajevali skrivnosti.",
            "bullet9": "Pošljite preizkuse dostave, nato ustvarite, potrdite in zaključite en označen preizkusni dogodek.",
            "bullet10": "Preden potek razglasite za pripravljen, preglejte Zgodovino obvestil, Zgodovino alarma in Revizijski dnevnik konfiguracije.",
            "warning": "Pred preizkusi obvestite vsakega prejemnika. Glasna panika in Sproži alarm lahko aktivirata prave odzive gospodinjstva."
          },
          "testing": {
            "title": "16. Vodnik za varno preizkušanje",
            "body": "Začnite z obvestili in Samo dogodek, preden preizkusite vidno paniko ali običajno sprožitev alarma.",
            "bullet1": "Potrdite, da je alarm Izklopljeno in da je na voljo zanesljiva poverilnica skrbnika.",
            "bullet2": "Uporabite preizkus dostave plošče in v Zgodovini obvestil preverite vsako predvideno napravo.",
            "bullet3": "Ustvarite preizkus Samo dogodek, preverite Aktiven, ga potrdite, preverite Potrjen, nato ga zaključite.",
            "bullet4": "Ponavljanje do potrditve in ponavljanje do zaključitve preizkusite s kratkim varnim intervalom, nato obnovite predvideni interval.",
            "bullet5": "Preizkusite en strojni vir ali vir kartice naenkrat ter preverite njegov profil, vedenje, oznako vira in vidnost dogodka.",
            "bullet6": "Šele nato preizkusite Tiho prisilo, Glasno paniko ali Sproži alarm z nadzorovanimi sirenami in odzivi.",
            "warning": "Nikoli ne izvajajte nenapovedanega preizkusa Prisile ali panike. Prejemniki nujnih sporočil se lahko odzovejo, kot da je dogodek resničen."
          },
          "edgeCases": {
            "title": "17. Robni primeri",
            "body": "Obravnava nujnih primerov ostaja previdna, kadar so konfiguracija, identiteta, stanje ali dostava nepopolni.",
            "bullet1": "Potrditev lahko ustavi opomnike, vendar dogodek ostane nerešen.",
            "bullet2": "Stopnjevanje se lahko nadaljuje po potrditvi, razen če je omogočena možnost ustavitve ob potrditvi.",
            "bullet3": "Neuspeh storitve obvestil dogodka ne izbriše ali zaključi.",
            "bullet4": "Sproži alarm lahko ustvari tokova obvestil za nujni primer in običajni Alarm sprožen.",
            "bullet5": "Diskretni dogodki Prisila so na kartici skriti, razen če so izrecno omogočeni, vendar v zaledju ostanejo aktivni.",
            "bullet6": "Onemogočen PIN za nadzor dogodka ne more potrditi ali zaključiti z običajne tipkovnice.",
            "bullet7": "Dostop nadzora dogodka med običajnim zaklepom je zavrnjen, razen če je ločeno omogočen.",
            "bullet8": "Čiščenje nedavnih vnosov vmesnika ne izbriše dokazov revizije ali zgodovine alarma.",
            "bullet9": "Podvojena ali ponovljena aktivacija posodobi aktivni kontekst nujnega primera, ne odobri nepovezanih dejanj.",
            "bullet10": "Zaklep konfiguracije ščiti spremembe nastavitev, vendar ne nadomešča odobritve nujnega primera med izvajanjem."
          },
          "troubleshooting": {
            "title": "18. Odpravljanje težav",
            "body": "Potek sledite po vrsti: globalna omogočitev, vir ali PIN, izbrano vedenje, aktiven dogodek, razrešitev ciljev, dostava po napravah in odobritev nadzora dogodka.",
            "bullet1": "Brez dogodka: potrdite, da so SOS / Prisila, PIN ali vir in njegov profil omogočeni.",
            "bullet2": "Dogodek, a brez sporočila na telefonu: preglejte nastavljene cilje, Naprave za obvestila in Zgodovino obvestil.",
            "bullet3": "Prisila ni vidna na kartici: diskretni dogodki so privzeto skriti; varno preglejte nastavitev prikaza kartice.",
            "bullet4": "Potrditev ali zaključitev manjka: preglejte vidnost kartice ter pravilnik zaledja can_acknowledge in can_clear.",
            "bullet5": "Zahtevan PIN skrbnika: zaključitev je privzeto zaščitena s skrbnikom.",
            "bullet6": "Ponavljanje se nadaljuje po potrditvi: ponavljanje je morda nastavljeno do zaključitve ali pa je ustavitev ob potrditvi izklopljena.",
            "bullet7": "Dogodek stopnjevanja manjka: preverite, da je stopnjevanje omogočeno, zakasnitev pretekla, dogodek ostal nerešen in oddajanje dogodkov omogočeno.",
            "bullet8": "Pritisk na strojni opremi zavrnjen: preglejte rezultat upravljane plošče in dnevnike zaledja; ne zaupajte samo lokalni LED."
          },
          "security": {
            "title": "19. Meje varnosti in zasebnosti",
            "body": "RUBISE odobritev nujnih primerov in stanje dogodkov hrani v zaledju. Ta vodnik in njegov povzetek v živo sta samo za branje in nikoli ne prikažeta nastavljenih PIN-ov, neobdelanih značk, vzdevkov poverilnic, žetonov dejanj ali poverilnic obvestil.",
            "bullet1": "PIN-i se preverjajo prek zaščitenih poti zaledja in se plošči ne vrnejo.",
            "bullet2": "Obvestila in dogodki vsebujejo počiščen kontekst, ne neobdelanih poverilnic.",
            "bullet3": "Zapisi dogodkov in revizije, kjer je to mogoče, identificirajo varne akterje in vire, ne da bi razkrili skrivnosti.",
            "bullet4": "Do nujnih nastavitev, podrobnosti dogodkov v živo in ciljev dostave naj dostopajo samo pooblaščeni uporabniki konfiguracije.",
            "bullet5": "Preden varnostne kopije, diagnostiko, izhode MQTT, ESPHome in avtomatizacij delite zunaj gospodinjstva, jih preglejte.",
            "warning": "SOS / Prisila je lokalna varnostna pomoč, ne nadzorovana služba nujne pomoči. Potrdite, kako bo na vaši lokaciji poklicana prava pomoč."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Odpri Načine",
          "sensors": "Odpri Senzorje",
          "alarmHistory": "Odpri Zgodovino alarma",
          "alarmScheduler": "Odpri Načrtovalnik alarma",
          "alarmReactions": "Odpri Odzive alarma",
          "actionSchedules": "Odpri Urnike dejanj",
          "smartArm": "Odpri Sprožilce pametnega vklopa",
          "vacationSchedules": "Odpri Urnike dopusta",
          "notificationHistory": "Odpri Zgodovino obvestil",
          "phoneDeparture": "Odpri nastavitev Odhoda telefona",
          "tags": "Odpri Oznake"
        },
        "title": "Pomoč za Recepte",
        "snapshot": {
          "current": "Trenutni pogled",
          "reactions": "Omogočeni odzivi",
          "alarmSchedules": "Omogočeni urniki alarma",
          "smartArm": "Omogočena pravila pametnega vklopa",
          "actionSchedules": "Omogočeni urniki dejanj",
          "vacationSchedules": "Omogočeni urniki dopusta"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Robni primeri",
            "bullet3": "Ponovni zagoni ne ponovijo zamujenih časovnih povratnih klicev.",
            "bullet1": "Izbrisane ali nedostopne entitete blokirajo ali odpovedo svoje dejanje, namesto da bi se ugibalo.",
            "bullet2": "Prekrivajoči se urniki se lahko izvedejo oba, razen če to preprečita njuni omejitvi načina ali časa.",
            "bullet5": "Podvojeni povratni klici so zaščiteni, kjer je mogoče, vendar neodvisni recepti ostanejo neodvisni.",
            "body": "Preverjanja med izvajanjem so namerno previdna, kadar se konfiguracija ali stanje Home Assistant nepričakovano spremeni.",
            "bullet4": "Globalna zaščita vklopa zavrne vsako zahtevo za vklop, razen če je trenutno stanje alarma Izklopljeno."
          },
          "overview": {
            "title": "1. Kaj počnejo Recepti",
            "bullet3": "Odzivi alarma izvedejo dejanja, ko nastopijo izbrana stanja življenjskega cikla alarma.",
            "bullet1": "Načrtovalnik alarma ob nastavljenem času zahteva dejanje vklopa ali neobveznega izklopa.",
            "bullet4": "Urniki dejanj in dopusta izvajajo registrirana dejanja Home Assistant ali varne dogodke združljivosti.",
            "bullet2": "Sprožilci pametnega vklopa zahtevajo vklop, ko pravilo senzorja ali prisotnosti prestane svoje zaščite.",
            "body": "Recepti zagotavljajo običajno orkestracijo, osredotočeno na alarm, ne da bi za vsako rutino zahtevali ločeno avtomatizacijo Home Assistant."
          },
          "alarmScheduler": {
            "title": "5. Načrtovalnik alarma",
            "warning": "Preizkus vnosa Načrtovalnika alarma lahko vklopi ali izklopi pravi alarm.",
            "bullet2": "Načrtovani izklop je namerno izbirna, ker zmanjšuje varnost.",
            "bullet3": "Običajna razpoložljivost načina, preverjanje senzorjev, odobritev in zaščite trenutnega stanja še vedno veljajo.",
            "bullet1": "Vsak vnos določajo ime, omogočeno stanje, dejanje, čas, dnevi v tednu, pravilnik PIN, premor in neobvezna dejanja ob uspehu.",
            "body": "Načrtovalnik alarma prek običajnega postopka alarma pošlje zahtevo Vklopi – doma, odsoten, ponoči, dopust, prilagojena izključitev ali izrecno dovoljeno Izklopi."
          },
          "alarmReactions": {
            "title": "8. Odzivi alarma",
            "bullet2": "Dejanja se izvajajo po vrsti prek skupnega izvajalca dejanj.",
            "bullet1": "Oznaka pojasnjuje rutino; izbrani čipi stanj določajo, kdaj se izvede.",
            "warning": "Preprečite zanke, kadar lahko dejanje odziva ustvari drug izbran dogodek življenjskega cikla.",
            "bullet3": "Odziv ne spremeni neposredno stanja alarma, razen če nastavljeno dejanje izrecno pokliče storitev alarma.",
            "body": "Odzivi alarma izvedejo svoj seznam dejanj, ko alarm vstopi v eno od izbranih stanj življenjskega cikla, vključno z vklopljenim, izklopljenim, sproženim, čakajočim ali nastavljenimi stanji SOS."
          },
          "actionSchedules": {
            "title": "9. Urniki dejanj",
            "bullet2": "Nočna končna dejanja se izvedejo naslednji dan.",
            "warning": "Preizkus izvede nastavljena dejanja na pravih ciljih Home Assistant.",
            "bullet3": "Izvedejo se samo nastavljena končna dejanja; RUBISE ne sklepa, kako razveljaviti vsak klic storitve.",
            "bullet1": "Ime, omogočeno stanje, dnevi v tednu, začetni in končni čas ter neobvezna omejitev načina alarma nadzirajo primernost.",
            "body": "Urniki dejanj ob fiksnem času izvedejo začetni seznam dejanj in lahko ob koncu časovnega razpona izvedejo končna dejanja."
          },
          "troubleshooting": {
            "title": "17. Odpravljanje težav",
            "bullet5": "Podvojeno dejanje: poiščite prekrivajoče se Recepte in avtomatizacije Home Assistant.",
            "bullet1": "Brez naslednje izvedbe: preverite omogočeno stanje, dneve v tednu, čas in stanje načrtovalnika.",
            "bullet4": "Napačen lokalni čas: preverite časovni pas Home Assistant in nastavitev prikaza ure plošče.",
            "bullet3": "Dejanje ni uspelo: potrdite, da cilj še obstaja in da so podatki storitve ali dogodka veljavni.",
            "bullet2": "Blokiran vklop: preverite trenutno stanje alarma, razpoložljivost načina, pravilnik PIN, senzorje in pogoje.",
            "body": "Ko se recept ne izvede, po tem vrstnem redu sledite njegovi shranjeni omogočitvi, urniku ali sprožilcu, zaščitam med izvajanjem, razrešitvi cilja in zadnjemu rezultatu."
          },
          "scheduleConcepts": {
            "title": "4. Koncepti urnikov",
            "bullet3": "Omejitve načinov se preverijo ob izvedbi.",
            "bullet1": "Nastavitvi omogočeno in dnevi v tednu morata oba dovoljevati izvedbo.",
            "warning": "Pred zanašanjem na urnike brez nadzora preverite časovni pas Home Assistant.",
            "bullet4": "Zamujene izvedbe med ponovnim zagonom ali izpadom se ne ponovijo samodejno.",
            "bullet2": "Nočni razpon se začne na izbrani dan in konča naslednje jutro.",
            "body": "Urniki uporabljajo lokalni čas Home Assistant. Shranjeni časi ostanejo v 24-urni obliki, tudi ko plošča prikazuje 12-urno uro."
          },
          "smartArm": {
            "title": "6. Sprožilci pametnega vklopa",
            "bullet2": "Pametni vklop je samo za vklop in nikoli ne izklopi.",
            "bullet1": "Predloge so izhodišča; preglejte vsako ustvarjeno polje.",
            "bullet3": "Čakajoča zakasnitev je preklicana, ko pravilo ni več ustrezno.",
            "warning": "Uporabljajte stabilne, namerne vire, ne senzorjev, ki pogosto nihajo ali se sprožijo nenamerno.",
            "bullet4": "Preizkusni ocenjevalec je poskusni zagon in sporoča, ali bi pravilo zahtevalo vklop.",
            "body": "Pametni vklop opazuje nastavljen upravljan senzor in lahko zahteva en način vklopa, ko prestanejo njegov sprožilec, zakasnitev, urnik, pravilnik PIN, pogoji in premor."
          },
          "vacationSchedules": {
            "title": "10. Urniki dopusta",
            "bullet3": "Začetna in končna dejanja ostanejo izrecna, tudi čez nočna okna.",
            "warning": "Ročni vklop onemogočite ali počistite, ko začasna preglasitev ni več potrebna.",
            "bullet2": "Zahteva se lahko samo način Dopust, kadar se rutina ne sme izvajati v drugih načinih alarma.",
            "bullet1": "Ročni vklop je namerna preglasitev in je ločen od izračunanega okna urnika.",
            "body": "Urniki dopusta zagotavljajo ponavljajoča se okna, podobna datumom, za rutine, ki naj se izvajajo samo ob izbranih dnevih in urah."
          },
          "examples": {
            "title": "13. Praktični primeri",
            "bullet1": "Vklopi – odsoten vsak delovnik zvečer z vnosom Načrtovalnika alarma.",
            "bullet2": "Zahtevaj Vklopi – odsoten, ko se stabilen senzor končnega izhoda zapre, s Pametnim vklopom.",
            "bullet4": "Z Urnikom dejanj ob fiksnih časih, podobnih sončnemu zahodu, zaženite prizor osvetlitve.",
            "bullet3": "Ko alarm postane Sprožen, z Odzivom alarma vklopite izbrane luči.",
            "bullet5": "Urnik dopusta uporabite za rutine videza naseljenosti, medtem ko je način Dopust aktiven.",
            "body": "Začnite z eno ozko rutino, jo preverite in šele nato dodajte več pogojev ali prejemnikov."
          },
          "statusResults": {
            "title": "12. Stanja in rezultati",
            "bullet1": "Onemogočeno pomeni, da shranjeno pravilo ostane na voljo, vendar se ne more izvesti.",
            "bullet2": "Blokirano ali preskočeno pojasni, zakaj zahtevano dejanje ni bilo uporabljeno.",
            "bullet4": "Za sorodne dokaze življenjskega cikla in dostave uporabite Zgodovino alarma in obvestil.",
            "bullet3": "Uspešen rezultat dejanja pomeni, da je nastavljeni cevovod zahtevo sprejel; končno stanje preverite v stanju cilja v Home Assistant.",
            "body": "Vrstice Receptov prikazujejo shranjeno omogočitev in dejstva izvajanja, kot so naslednja izvedba, zadnja izvedba, zadnji rezultat, čakajoča zakasnitev, pripravljeno, blokirano, preskočeno ali onemogočeno."
          },
          "safeTesting": {
            "title": "16. Potek varnega preizkušanja",
            "bullet2": "Kjer so na voljo, uporabite poskusne zagone in preberite vsako oviro.",
            "bullet1": "Recept pustite onemogočen, medtem ko preverjate polja in cilje.",
            "bullet4": "Preverite nočni čas, časovni pas, omejitve načinov in vedenje ob ponovnem zagonu.",
            "bullet5": "Končni recept omogočite šele, ko sta njegov rezultat in zgodovina razumljiva.",
            "bullet3": "Pri preizkusih pravih dejanj izberite neškodljiv cilj in spremljajte stanje in dnevnike Home Assistant.",
            "body": "Nove rutine preizkusite v nadzorovanem oknu z enim opazljivim ciljem, preden omogočite izvajanje brez nadzora."
          },
          "actions": {
            "title": "3. Vrste dejanj in varnost",
            "bullet1": "Dajte prednost registriranim ciljem, ker jih RUBISE lahko preveri in jasno opiše.",
            "bullet2": "Ročni ID-ji entitet so za cilje, ki niso navedeni, in se morajo natančno ujemati s Home Assistant.",
            "warning": "Preizkus ročnega dejanja lahko preklopi pravo napravo, zažene skripto ali odda pravi dogodek.",
            "bullet3": "Podatki dogodka po meri morajo biti veljaven JSON in ne smejo vsebovati PIN-ov, žetonov ali poverilnic.",
            "body": "Dejanja Receptov lahko upravljajo registriran cilj Home Assistant, pokličejo podprto storitev, aktivirajo prizor ali skripto ali oddajo dogodek po meri."
          },
          "phoneDeparture": {
            "title": "7. Vklop ob odhodu telefona",
            "bullet3": "Zemljevid v živo je samo diagnostičen in nikoli ne odloča, ali se alarm sme vklopiti.",
            "bullet2": "Usmerjanje obvestil, svežina, pripravljenost cone Doma in pogoji Ne vklopi morajo biti izpolnjeni.",
            "warning": "Osvežitev lokacije Companion je po najboljših močeh. Zastareli ali nedostopni podatki o prisotnosti varno blokirajo.",
            "body": "Profili Odhoda telefona uporabljajo stanje osebe ali sledilnika naprave Home Assistant kot avtoriteto za prehode Doma in Stran.",
            "bullet1": "Profili lahko spremljajo, pošljejo poziv Hitrega vklopa ali po odložnem času zahtevajo samodejni vklop.",
            "bullet4": "Odhod telefona nikoli ne izklopi in ne more spremeniti alarma, ki je že vklopljen, čaka, se vklaplja, je sprožen, neznan ali nedostopen."
          },
          "haAutomations": {
            "title": "2. Recepti in avtomatizacije Home Assistant",
            "bullet1": "Recepte uporabite, kadar vidna polja opisujejo celotno rutino.",
            "warning": "Iste rutine ne izvajajte v obeh sistemih, razen če je podvojeno izvajanje namerno.",
            "body": "Recepti so vzdrževane bližnjice za običajne rutine alarma. Ne nadomeščajo avtomatizacij Home Assistant.",
            "bullet2": "Avtomatizacije Home Assistant uporabite za zapleteno razvejanje, predloge, številske pragove, ponovne poskuse, dolge verige dejanj ali integracije, ki tu niso predstavljene."
          },
          "tests": {
            "title": "11. Vedenje preizkusa in ročne izvedbe",
            "body": "Preizkus ne pomeni istega na vseh področjih Receptov.",
            "bullet2": "Preizkušanje Načrtovalnika alarma sledi običajnemu postopku alarma in lahko spremeni stanje alarma.",
            "bullet3": "Preizkusi Odziva alarma, Urnika dejanj in Urnika dopusta izvedejo prava nastavljena dejanja.",
            "bullet1": "Preizkušanje pravil Pametnega vklopa ter pripravljenost ali simulacija Odhoda telefona so poskusni zagoni in ne vklopijo.",
            "warning": "Pred preizkusom določite vsak cilj in poskrbite, da so sirene, ključavnice, vrata, razsvetljava in člani gospodinjstva pripravljeni."
          },
          "limits": {
            "title": "18. Omejitve in napredna navodila",
            "bullet2": "Zamujenih urnikov po izpadu ne ponovijo.",
            "bullet4": "Napredno logiko prenesite v avtomatizacije Home Assistant in za vsako rutino ohranite enega jasnega lastnika.",
            "body": "Recepti dajejo prednost vidnim, predvidljivim rutinam pred splošnim jezikom avtomatizacije.",
            "bullet1": "Ne nudijo poljubnih predlog, zank, grafov razvejanja ali zajamčenih ponovnih poskusov.",
            "bullet3": "Ne sklepajo o lastništvu, ne razveljavljajo dejanj in ne obidejo odobritve alarma ter varnostnih preverjanj."
          },
          "connections": {
            "title": "14. Povezave z ostalim RUBISE",
            "bullet1": "Oznake načinov in razpoložljivost izhajajo iz Načinov.",
            "bullet2": "Viri Pametnega vklopa izhajajo iz upravljanih Senzorjev in njihovega trenutnega stanja.",
            "bullet3": "Izidi in pozivi Odhoda telefona uporabljajo nastavljene naprave in skupine za obvestila.",
            "bullet4": "Zgodovina alarma pojasnjuje prehode stanj; Zgodovina obvestil pojasnjuje poskuse pošiljanja in potrdila o prejemu.",
            "body": "Recepti ponovno uporabljajo obstoječe Načine, Senzorje, Uporabnike, Obvestila, cilje dejanj, zgodovino in kanonični postopek alarma."
          },
          "tags": {
            "title": "19. Oznake",
            "body": "Oznaka je nalepka ali natisnjena koda, ki vklopi ali izklopi alarm ali izvede dejanja, ko jo nekdo skenira s telefonom ali ploščo alarma.",
            "bullet1": "Oznaka nikoli ne dokazuje, kdo jo je skeniral. Za vklop in izklop je še vedno potreben PIN, osebna oznaka ali telefon te osebe.",
            "bullet2": "Za vsako oznako izberite, ali lahko na plošči alarma njena dejanja izvede kdor koli ali pa plošča najprej vpraša, kdo je.",
            "bullet3": "Če alarm zahtevo zavrne, se tudi druga dejanja oznake ne izvedejo.",
            "bullet4": "Izgubljeno oznako zamenjajte tukaj. Stara nalepka ali natisnjena koda po shranjevanju ne deluje več.",
            "warning": "Kdor vidi natisnjeno kodo, jo lahko kopira. Pri ključavnicah, garažnih in dvoriščnih vratih naj plošča vpraša, kdo je."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Načrtovalnik alarma",
          "reactions": "Odzivi alarma",
          "action_schedules": "Urniki dejanj",
          "smart_arm": "Sprožilci pametnega vklopa",
          "vacation_schedules": "Urniki dopusta",
          "tags": "Oznake"
        },
        "openAria": "Odpri pomoč za Recepte",
        "intro": "Razumite urnike in dejanja RUBISE, osredotočene na alarm, izberite pravo orodje in preizkušajte spremembe brez presenečenj.",
        "safetyNote": "Nekateri preizkusi Receptov izvedejo prava dejanja, preizkusi Načrtovalnika alarma pa lahko spremenijo stanje alarma. Pred uporabo Preizkusa preberite razdelek o preizkušanju."
      },
      "devices": {
        "related": {
          "mqtt": "Odpri Upravitelja MQTT",
          "rfBridge": "Odpri RF Bridge",
          "sensors": "Odpri Senzorje",
          "recipes": "Odpri Recepte",
          "esphome": "Odpri Upravitelja ESPHome",
          "alarmSensors": "Odpri Alarmne senzorje",
          "alarmActions": "Odpri Dejanja alarma",
          "eventSources": "Odpri Vire dogodkov",
          "sensorAlerts": "Odpri Opozorila senzorjev",
          "notifications": "Odpri Obvestila",
          "notificationDevices": "Odpri Naprave za obvestila"
        },
        "title": "Pomoč za naprave",
        "snapshotTabs": {
          "inputs": "Alarmni senzorji",
          "outputs": "Dejanja alarma",
          "events": "Viri dogodkov",
          "mobile": "Naprave za obvestila"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Robni primeri",
            "bullet3": "Podvojen vir: dve povezavi za en fizični senzor lahko ustvarita ponavljajočo se dejavnost.",
            "bullet5": "Sprememba sheme dogodka po meri: posodobite preslikave polj in znova preizkusite, preden omogočite posledice za alarm.",
            "warning": "Brisanje entitete Home Assistant samodejno ne odstrani vseh referenc RUBISE na njen upravljani senzor ali cilj dejanja.",
            "bullet4": "Obnovljena entiteta: pred ponovno povezavo preverite lastništvo vira, da notranjega zrcala ne zamenjate za zunanji vir.",
            "bullet2": "Odstranjena naprava: onemogočite ali izbrišite njen upravljani zapis RUBISE, ko potrdite, da je ne uporablja noben Recept, cona ali pravilo.",
            "bullet1": "Preimenovana entiteta: posodobite ali ponovno ustvarite povezavo; stari ID entitete se ne spremeni samodejno v novega v vsakem shranjenem zapisu.",
            "body": "Registri entitet in fizične integracije se sčasoma spreminjajo. RUBISE ohrani shranjeno konfiguracijo, zato zastarele reference zahtevajo namenski pregled."
          },
          "alarmSensors": {
            "title": "4. Alarmni senzorji",
            "bullet1": "Ustvari nov senzor entiteti dodeli nov upravljani ID senzorja in prikazno ime.",
            "bullet3": "Vrsto senzorja izberite glede na fizično vedenje, ne samo glede na ime entitete.",
            "bullet5": "Po povezavi v Senzorjih preverite omogočeno stanje, povezave in lastništvo vira.",
            "bullet4": "Uporabite samo opozorila, kadar naj dejavnost podpira Opozorila senzorjev, ne da bi sprožila vklopljen alarm.",
            "example": "Za binary_sensor.front_door ustvarite senzor Vrata, ga dodelite coni Vhod in preizkusite prehode iz zaprto v odprto, ko je alarm izklopljen.",
            "bullet2": "Poveži z obstoječim senzorjem entiteto priloži upravljanemu zapisu, ki že predstavlja isti fizični vir.",
            "warning": "Istega fizičnega kontakta ne povezujte prek več virov v živo, razen če so podvojeni dogodki namerno obravnavani.",
            "body": "Povezava zunanjega binary_sensor ustvari ali poveže upravljani senzor RUBISE s povezavo ha_entity_state. Povezava spremembe stanja Home Assistant pretvori v normalizirano dejavnost za cone, načine, zgodovino in Opozorila senzorjev."
          },
          "alarmActions": {
            "title": "5. Dejanja alarma",
            "bullet1": "Luči in stikala običajno podpirajo vklop, izklop in preklop.",
            "bullet4": "Dejanja odklepanja in sirene so označena kot tvegana in lahko zahtevajo potrditev.",
            "bullet3": "Sirene lahko izpostavijo ton, trajanje in glasnost; aktivacija sirene je resničen preizkus z velikim vplivom.",
            "example": "Registrirajte luč v hodniku, nato v Receptih uporabite Odziv alarma, ki jo vklopi samo ob stanju Sprožen.",
            "warning": "Dejanje Preizkus lahko pokliče pravo storitev Home Assistant. Opozorite stanovalce in pred preizkusom izberite neškodljivo stanje.",
            "bullet5": "Ročna rezerva storitve je napredna, je morda ni mogoče preizkusiti in mora uporabljati natančno domeno, storitev in ID entitete.",
            "bullet2": "Skripte se zaženejo, prizori aktivirajo, gumbi pritisnejo, ključavnice zaklenejo ali odklenejo, rolete pa odprejo, zaprejo ali ustavijo, kadar je to podprto.",
            "body": "Dejanja alarma registrirajo cilje, ki jih lahko Recepti upravljajo po dogodkih alarma ali urnikih. Zaznavanje zmožnosti omeji vsak cilj na dejanja, ki jih podpirata njegova domena Home Assistant in zastavice funkcij."
          },
          "eventSources": {
            "title": "6. Viri dogodkov",
            "example": "Preslikajte event.doorbell v upravljani senzor Zvonec in sprejmite samo vrsto dogodka pritisk.",
            "bullet1": "Vsak vir povežite z obstoječim upravljanim senzorjem ali ustvarite jasno poimenovan ciljni senzor.",
            "bullet4": "Neaktivne preslikave lahko ustvarijo ločen normaliziran neaktiven dogodek, kadar ga vir zagotovi.",
            "bullet3": "Pri dogodkih vodila je preslikani ID senzorja obvezen; manjkajoči ali neznani cilji so varno zavrženi.",
            "bullet2": "Pri entitetah dogodkov izberite sprejete vrste dogodkov, kadar naj štejejo samo nekateri pritiski ali kretnje.",
            "warning": "Postavitve vsebin dogodkov pripadajo izvorni integraciji in se lahko spremenijo. Po posodobitvi te integracije preizkusite.",
            "body2": "Ročni zunanji vir dogodkov posluša eno natančno ime dogodka vodila Home Assistant in izbrana polja vsebine preslika v ID senzorja, ime, vrsto, stanje in časovni žig.",
            "body": "Entiteta dogodka Home Assistant predstavlja enkratno pojavitev, kot je pritisk gumba ali dogodek zvonca. RUBISE zazna spremembo njenega časovnega žiga in lahko pred ustvarjanjem normalizirane dejavnosti senzorja neobvezno filtrira atribut event_type."
          },
          "troubleshooting": {
            "title": "15. Odpravljanje težav",
            "bullet7": "Zastarel pogled: preglejte stanje sinhronizacije in razrešite vidno neshranjeno spremembo ali navzkrižje.",
            "bullet3": "Vhod neaktiven: potrdite, da entiteta spreminja stanje ter da sta upravljani senzor in povezava omogočena.",
            "bullet2": "Napačna skupina virov: preglejte izvor in povezavo upravljanega senzorja v Senzorjih ali upravitelju njegovega vira.",
            "bullet5": "Dogodek prezrt: potrdite natančno ime dogodka, filter vrste dogodka, preslikavo ID senzorja in polja vsebine.",
            "bullet4": "Dejanje ni na voljo: preglejte register zmožnosti, zastavice funkcij, razpoložljivost entitete in natančno storitev.",
            "body": "Sledite verigi od integracije, ki ima v lasti vir, prek stanja Home Assistant, odkrivanja RUBISE, shranjene povezave in pravilnika do končnega dejanja.",
            "bullet1": "Entiteta manjka: osvežite, potrdite, da obstaja v Home Assistant, in preverite, ali njeno domeno podpira ustrezen pogled odkrivanja.",
            "bullet6": "Obvestilo manjka: preizkusite končno napravo v Obvestilih in v Zgodovini obvestil poiščite Sprejeto, Ni uspelo ali Preskočeno."
          },
          "overview": {
            "title": "1. Kaj počnejo Naprave",
            "bullet2": "Dejanja alarma registrirajo nadzorljive entitete Home Assistant za Recepte.",
            "bullet1": "Alarmni senzorji povezujejo vhode dejavnosti z upravljanim cevovodom senzorjev.",
            "bullet3": "Viri dogodkov enkratne dogodke Home Assistant pretvorijo v upravljano dejavnost senzorjev.",
            "bullet4": "Naprave za obvestila registrirajo mobilne storitve notify, ročne storitve notify ali cilje dogodkov Home Assistant po meri.",
            "example": "Kontakt vrat se lahko tu odkrije, poveže kot Alarmni senzor, dodeli coni in nato ovrednoti z omogočenimi načini vklopa.",
            "body": "Naprave odkrijejo združljive entitete, ki so že v Home Assistant, in pomagajo pri njihovi povezavi z RUBISE. Ne nadomestijo integracije, ki ima fizično napravo v lasti.",
            "body2": "Po vključitvi upravljajte zapise alarmnih senzorjev v Senzorjih, dejanja v Receptih, usmerjanje obvestil v Obvestilih in strojno opremo posameznega vira v Upravitelju MQTT, RF Bridge ali Upravitelju ESPHome."
          },
          "notificationDevices": {
            "title": "7. Naprave za obvestila",
            "bullet3": "Cilji entitet notify pokličejo odkrito entiteto notify.* prek podprte poti dejanja notify. Uporabni so za integracije, ki izpostavljajo entitete namesto posameznih storitev.",
            "bullet5": "Izhodi dogodkov sprožijo nastavljen dogodek Home Assistant z omejeno, različicirano ovojnico za avtomatizacije in zunanje mostove; niso potisne naprave.",
            "warning": "Home Assistant, ki sprejme klic storitve notify, ne dokazuje, da je telefon prikazal ali oseba prebrala sporočilo. Pri drugih vrstah ciljev sprejem prav tako potrjuje le, da je Home Assistant sprejel zahtevo storitve, dejanja ali dogodka.",
            "bullet1": "Cilji Mobile App uporabljajo storitve notify.mobile_app_* in lahko podpirajo dejanja, vedenje dostave platforme in dogodke potrdil Companion.",
            "bullet4": "Cilji starejših storitev notify ohranjajo združljivost z nameščenimi storitvami notify, ki jih ni mogoče predstaviti kot entiteto notify.",
            "bullet2": "Cilji potisnih obvestil brskalnika HTML5 uporabljajo storitev notify HTML5 Home Assistant. Na dostavo vplivata stanje brskalnika in dovoljenj; potrdila samo za Companion in mobilna dejanja niso na voljo.",
            "example": "Tu odkrijte telefon Companion, cilj brskalnika HTML5 ali entiteto notify; cilj nastavite in preizkusite, nato odprite Obvestila samo, ko potrebujete skupine, poti dogodkov, predloge ali Zgodovino.",
            "body": "Naprave za obvestila registrirajo cilje dostave z enim skupnim modelom RUBISE. Podprti cilji vključujejo storitve Mobile App aplikacije Companion, potisna obvestila brskalnika HTML5, entitete notify, starejše storitve notify in izhode dogodkov Home Assistant. Registracija cilja samodejno ne doda v vsako pravilo obvestil.",
            "bullet8": "Preden se zanesete na usmerjanje alarma, SOS ali Opozoril senzorjev, uporabite potek Preizkus cilja ter preglejte njegov transport, veljavni pravilnik in rezultat potrdila.",
            "bullet7": "Vsak cilj nastavite tukaj: omogočitev, jezik, privzeto vedenje in vedenje resnosti, preglasitev glasnosti, potrdila, stopnjevanje in diagnostika platforme uporabljajo kanonično konfiguracijo Obvestil.",
            "bullet6": "Samodejno odkrivanje zabeleži metapodatke lastništva Home Assistant in se izogiba tihemu združevanju ciljev, ki imajo le podobna imena.",
            "body2": "Vsak cilj deklarira zmožnosti. RUBISE ohranja usmerjanje, jezik, predloge, skupine in Zgodovino skladne, hkrati pa omogoči samo funkcije, ki jih izbrani transport lahko varno podpira.",
            "bullet12": "Skupine, usmerjanje dogodkov, predloge, lastništvo pravilnika stopnjevanja in zgodovina dostave ostanejo v Obvestilih. Ta stran ureja zapis cilja, ne da bi podvajala te shrambe.",
            "bullet10": "Cilji brskalnika HTML5 vključujejo popravilo, ponovni pregled, ponovno nalaganje integracije, preizkus in izrecna navodila za zamenjavo. Sprejem storitve ni dokaz, da je brskalnik obvestilo prikazal.",
            "bullet9": "Za osebno napravo Companion dodelite enega uporabnika RUBISE ter preglejte varno odobritev, rezervni PIN, privzeti pravilnik zaščitenih dejanj, preglasitve po dejanjih in pripravljenost. Skupne naprave ali naprave samo za obvestila ne morejo prevzeti identitete uporabnika.",
            "bullet11": "Odstrani iz RUBISE je obrnljivo in zatre ponovno odkrivanje. Obnovitev vrne cilj onemogočen; omogočite ga namerno po pregledu obnovljenih poti. Trajni izbris ohrani pravila zatrtja življenjskega cikla, ki jih dokumentira RUBISE."
          },
          "examples": {
            "title": "12. Pogosti primeri nastavitve",
            "bullet4": "Alarmna luč: registrirajte luč in v Receptih dodajte odziv na Sprožen.",
            "bullet1": "Kontakt vrat: povežite binary_sensor.entry_door, izberite Vrata, dodelite Vhod in nastavite zakasnitev vstopa.",
            "bullet5": "Dogodek zvonca: preslikajte entiteto dogodka v upravljani vir in uporabite potek samo z obvestili.",
            "body": "Začnite z enim vhodom in enim neškodljivim izhodom, preverite celotno pot, nato dodajte več naprav.",
            "bullet2": "Gibanje: povežite binarni senzor gibanja, dodelite Notranjost in to cono omogočite samo v primernih načinih.",
            "example": "Vir preizkusite v Home Assistant, povežite ga v Napravah, preverite v Senzorjih, dodelite njegov pravilnik in nazadnje izvedite nadzorovan preizkus od konca do konca.",
            "bullet3": "Opozorilo na puščanje: povežite binarni senzor vlage in uporabite Opozorila senzorjev ali vedenje samo za opozorila, kadar naj nikoli ne sproži alarma proti vlomu."
          },
          "discovery": {
            "title": "2. Odkrivanje in lastništvo",
            "bullet1": "Senzorji v lasti MQTT se upravljajo v Upravitelju MQTT.",
            "bullet2": "Integrirani ali zunanji senzorji RF Bridge se upravljajo v RF Bridge.",
            "bullet3": "Povezave entitet Home Assistant in upravljani zapisi po meri se upravljajo v Senzorjih.",
            "bullet4": "Zrcala, ki jih ustvari RUBISE, so združena ločeno, da se ne povežejo drugič.",
            "bullet5": "Odkrivanje ne odvzame lastništva integraciji Home Assistant, ki je entiteto ustvarila.",
            "warning": "Zrcala RUBISE ne vežite nazaj v RUBISE. Uporabite dejanje upravljanja vira, prikazano ob vrstici.",
            "example": "Integriran binarni senzor RF Bridge je v Napravah samo informativen, ker njegov seznanjeni upravljani senzor že obstaja v RF Bridge in Senzorjih.",
            "body": "Osveži prebere stanja Home Assistant v živo in metapodatke registra. RUBISE upravljane vire razvrsti iz shranjenih podatkov o izvoru in povezavi, preden uporabi metapodatke entitet z manjšo zanesljivostjo."
          },
          "safeTesting": {
            "title": "14. Kontrolni seznam varnega preizkušanja",
            "bullet1": "Najprej v Home Assistant preverite stanje ali dogodek izvorne entitete.",
            "bullet4": "Pri obvestilih pošljite eni preizkusni napravi, preden preizkusite skupine.",
            "bullet2": "Povežite eno napravo in potrdite njen upravljani zapis ter lastništvo vira.",
            "bullet6": "Nato preglejte Zgodovino alarma, Zgodovino obvestil in diagnostiko virov.",
            "bullet3": "Pri dejanjih izberite neškodljivo ciljno stanje in se izogibajte odklepanju, sireni ali destruktivnim skriptam.",
            "body": "Preizkušajte, ko je alarm izklopljen, so ljudje obveščeni in je na voljo znan način izklopa.",
            "warning": "Pogovorno okno Pomoč za naprave je samo za branje, vendar lahko kontrolniki Preizkus drugje izvedejo prave klice storitev.",
            "bullet5": "Pri alarmnih vhodih vklopite nadzorovan način, izvedite predvideno zakasnitev in izklopite, preden stopnjujete."
          },
          "compatibility": {
            "title": "3. Združljive entitete Home Assistant",
            "bullet2": "Viri dogodkov uporabljajo entitete event.*; zunanji viri dogodkov lahko poslušajo tudi poimenovan dogodek vodila Home Assistant.",
            "bullet1": "Razred naprave Home Assistant spremeni pomen in prikaz, vendar ne dokazuje, da je senzor varen za uporabo v alarmu.",
            "bullet3": "Nedostopne in neznane entitete ostanejo vidne za diagnostiko, vendar se nanje ne zanašajte, dokler integracija, ki jih ima v lasti, ni zdrava.",
            "example": "Številski senzor temperature ni neposreden alarmni vhod. V Home Assistant ustvarite pomočnika Threshold ali predlogo binarnega senzorja, nato povežite ta binarni senzor.",
            "body2": "Samodejno odkrivanje dejanj navede entitete light, switch, button, select, number, script, scene in siren. Register zmožnosti lahko dodatno modelira cilje lock, cover, fan, input_boolean in media_player, kadar so registrirani s podprtimi ali ročnimi postopki.",
            "body": "Odkrivanje alarmnih vhodov sprejema entitete binary_sensor. Prepozna razrede naprav door, opening, motion, window, garage door, occupancy, smoke, moisture, vibration, gas, carbon monoxide, tamper, lock, sound, problem, safety in battery, drugi binarni senzorji pa ostanejo na voljo za namerni ročni pregled."
          },
          "manualFallbacks": {
            "title": "8. Ročni dodatki in rezerve",
            "bullet1": "Dodaj ročni alarmni senzor sprejme natančen ID entitete binary_sensor.",
            "bullet4": "Ročni viri dogodkov zahtevajo natančno ime dogodka in izrecne preslikave polj.",
            "bullet2": "Ročni cilji dejanj zahtevajo natančno pot entitete ali storitve in jih je treba preizkusiti previdno.",
            "bullet3": "Ročne storitve notify izpustijo predpono notify., kadar obrazec tako opisuje ID storitve.",
            "warning": "V imena ali podatke dogodkov nikoli ne lepite dostopnih žetonov, gesel, PIN-ov, vrednosti značk, skrivnosti spletnih kljukic ali poverilnic posrednika.",
            "bullet5": "Ročni vnos ostaja odvisen od integracije Home Assistant, ki ga ima v lasti, in lahko postane nedostopen, če je entiteta ali storitev preimenovana.",
            "example": "Če je podprta storitev notify nameščena, a ni odkrita, dodajte njeno natančno storitev notify in v Obvestilih pošljite nizkotvegan preizkus.",
            "body": "Ročni dodatki obstajajo za entitete ali storitve, ki jih varno odkrivanje ne more razvrstiti. Zahtevajo natančne identifikatorje in ne obidejo običajnega preverjanja."
          },
          "statesTesting": {
            "title": "11. Stanja, razpoložljivost in preizkušanje",
            "bullet2": "Potrdite, da se entitete dogodkov posodobijo ob vsakem predvidenem pritisku ali kretnji.",
            "bullet4": "Potrdite, da so storitve obvestil omogočene, in preizkusite vsako končno razrešeno napravo.",
            "bullet5": "Preizkuse ponovite po preimenovanju entitet, ponovnem nalaganju integracij, posodobitvah vdelane programske opreme ali spremembah registra.",
            "bullet1": "Pred povezavo v Orodjih za razvijalce Home Assistant potrdite, da binarni senzorji preklapljajo med off in on.",
            "bullet3": "Potrdite, da cilji dejanj izpostavljajo pričakovano podprto dejanje, in pred preizkusom preglejte opozorila.",
            "example": "Vrata, prikazana kot nedostopna, popravite v integraciji, ki jih ima v lasti, preden preizkusite načine alarma.",
            "body": "Stanje entitete Home Assistant je operativni podatek v živo. RUBISE z registracijo nedostopne entitete ne naredi zanesljive."
          },
          "limits": {
            "title": "16. Omejitve in napredna navodila za Home Assistant",
            "bullet1": "V tem poteku Naprav so neposredni alarmni vhodi samo entitete binary_sensor.",
            "bullet3": "Rezerve dogodkov po meri in ročnih storitev zahtevajo napredno znanje Home Assistant.",
            "bullet4": "Za normalizacijo nepodprtih podatkov pred RUBISE uporabite pomočnika Threshold ali Template v Home Assistant.",
            "bullet5": "Za nastavitev in diagnostiko posameznega vira uporabite Upravitelja MQTT, RF Bridge ali Upravitelja ESPHome.",
            "bullet2": "Odkrivanje temelji na domeni in ne zagotavlja, da je fizična naprava primerna za varnostno uporabo.",
            "bullet6": "RUBISE ne popravlja radijske pokritosti, dostave mobilnih potisnih obvestil, vdelane programske opreme naprav ali nedostopnih integracij Home Assistant.",
            "example": "Zapletene pretvorbe ohranite v pomočnikih ali avtomatizacijah Home Assistant, nato RUBISE izpostavite majhno, stabilno pogodbo binarnega senzorja, dogodka ali storitve.",
            "body": "Naprave namenoma zagotavljajo varno vključevanje, ne univerzalnega urejevalnika entitet ali graditelja avtomatizacij. Za integracije, pomočnike, predloge, spremembe registra entitet in razpoložljivost storitev ostaja odgovoren Home Assistant."
          },
          "unsupportedData": {
            "title": "10. Naredite nepodprte podatke združljive",
            "bullet3": "Dodelite ustrezen razred naprave binarnega senzorja, da Home Assistant smiselno prikaže on in off.",
            "bullet1": "Uporabite pomočnika Threshold, kadar naj številski senzor postane aktiven nad ali pod mejo.",
            "bullet2": "Uporabite binarni senzor Template za pogoje, ki vključujejo več entitet ali nestandardna stanja.",
            "bullet4": "V binarnem senzorju Template uporabite delay_on ali delay_off, kadar je treba šum vira namerno stabilizirati.",
            "warning": "RUBISE uporablja stanje binarnega senzorja, ki ga prejme. Slab prag ali predloga lahko ustvari lažne alarme ali skrije resnično stanje.",
            "body": "Alarmni vhodi RUBISE so binarni viri dejavnosti. Številske, besedilne ali sestavljene podatke pred povezavo pretvorite v smiseln binarni senzor Home Assistant.",
            "example": "Trenutni vzorec YAML za Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Kadar zadošča en številski prag, raje uporabite pomočnika Threshold."
          },
          "customEvents": {
            "title": "9. Izhodi dogodkov in avtomatizacije združljivosti",
            "bullet1": "Uporabite stabilno ime dogodka z malimi črkami, ki ustreza pravilom preverjanja projekta, in dokumentirajte poslušalca, ki ga ima v lasti.",
            "bullet3": "Minimalni izhod izpusti neobvezne podrobnosti za integracije, ki potrebujejo samo kontekst usmerjanja in rezultata; standardni izhod zagotavlja običajna varna polja za odpravljanje težav.",
            "bullet4": "Porabniki dogodkov morajo pred ukrepanjem preveriti različico sheme in polja ter prezreti polja, ki jih ne razumejo.",
            "example": "Ustvarite cilj Izhod dogodkov, poslušajte njegov dogodek v avtomatizaciji Home Assistant, preverite različico ovojnice in posredujte samo polja, ki jih zahteva cilj.",
            "warning": "Celotne ovojnice dogodka ne posredujte nezaupanja vrednemu sistemu. Tudi redigiran kontekst obvestila lahko razkrije informacije o gospodinjstvu, alarmu, dogodku ali prejemniku.",
            "bullet2": "Kanonična ovojnica je različicirana in omejena. Identificira dogodek, kategorijo, posnetek cilja, upodobljeno vsebino, pravilnik, varen kontekst in časovni žig, ne da bi razkrila skrivnosti izvršljivih dejanj.",
            "body": "Izhodi dogodkov omogočajo, da RUBISE odda dogodek vodila Home Assistant za avtomatizacijo ali most združljivosti. Uporabljajo isti model usmerjanja obvestil, vendar ne pokličejo telefona, brskalnika ali storitve notify.",
            "bullet5": "Porabnike ohranite idempotentne, ker lahko ponovni zagoni, ponovni poskusi ali podvojeni dogodki od zgoraj vplivajo na zunanje poteke dela.",
            "body2": "Izberite neposredni način za nastavljeno ime dogodka ali skupni način za skupni izhodni dogodek RUBISE. Standardne in minimalne prednastavitve nadzirajo, koliko varnega konteksta je vključenega."
          }
        },
        "openAria": "Odpri pomoč za Naprave",
        "snapshot": {
          "notifications": "Cilji obvestil",
          "current": "Trenutni pogled Naprav",
          "inputs": "Odkriti binarni senzorji",
          "events": "Odkrite entitete dogodkov",
          "outputs": "Odkrite entitete dejanj"
        },
        "intro": "Spoznajte, kako RUBISE odkriva entitete Home Assistant in povezuje alarmne senzorje, cilje dejanj, vire dogodkov in cilje obvestil.",
        "safetyNote": "Naprave so vstopno vozlišče. Povezava entitete spremeni konfiguracijo RUBISE, vendar ta vodnik samo za branje nikoli ne shrani, preizkusi ali upravlja naprave."
      },
      "sensors": {
        "related": {
          "rfBridge": "Odpri RF Bridge",
          "sos": "Odpri SOS / Prisila",
          "zones": "Odpri Cone",
          "modes": "Odpri Načine",
          "sensorAlerts": "Odpri Opozorila senzorjev",
          "history": "Odpri Zgodovino alarma",
          "mqttDiagnostics": "Odpri diagnostiko MQTT",
          "recipes": "Odpri Sprožilce pametnega vklopa",
          "mqtt": "Odpri nastavitve senzorjev MQTT",
          "devices": "Odpri alarmne senzorje v Napravah"
        },
        "title": "Pomoč za senzorje",
        "sections": {
          "bestPractices": {
            "title": "Najboljše prakse",
            "body": "Dajte prednost izrecni identiteti, enemu viru resnice in previdnim privzetim vrednostim.",
            "bullet2": "Zrcal združljivosti ne vračajte v cevovod, iz katerega izvirajo.",
            "bullet4": "Neznane ali nedostopne vire ohranite zunaj zaščitenih načinov, dokler niso preverjeni.",
            "bullet5": "Pred brisanjem senzorja dokumentirajte odvisnosti od con, načinov, opozoril, SOS in receptov.",
            "bullet1": "Uporabljajte stabilne ID-je in opisna imena, ki določajo fizično lokacijo in namen.",
            "bullet3": "Zavračajte ohranjene vhode alarma in preverjajte vire MQTT ali dogodkov v zaupanja vrednem omrežju."
          },
          "troubleshooting": {
            "title": "Odpravljanje težav",
            "body": "Napake sledite od transporta vira do identitete, preslikave, pravilnika in končnega izida alarma.",
            "bullet6": "Nepričakovani dvojniki: preverite več povezav, posredovanje dogodkov združljivosti in zrcaljene entitete.",
            "bullet5": "Neujemanje RF: preglejte seznanjen protokol/kodo in morebitno trčenje med integriranim in zunanjim virom združljivosti.",
            "bullet4": "Entiteta HA prezrta: potrdite, da entiteta še obstaja, je na voljo in je vstopila v nastavljeno aktivno stanje.",
            "bullet2": "Vrstica se prikaže, alarma pa ni: preverite omogočeno stanje, umestitev samo za opozorila, cono, trenutni način, preslikavo dogodka in stanje alarma.",
            "bullet3": "MQTT prezrt: preglejte pripravljenost naročnine, zastavico retain, natančno besedilno preslikavo, pot JSON, skupni ID senzorja in razlog diagnostike.",
            "bullet1": "Vrstica se ne prikaže: potrdite, da je upravitelj vira omogočen, naročen ali posluša ter uporablja pričakovano temo, entiteto, kodo ali vrsto dogodka."
          },
          "sources": {
            "title": "Lastništvo vira",
            "bullet3": "Entiteta HA: Home Assistant ima v lasti izvorno entiteto; RUBISE opazuje njeno stanje prek povezave.",
            "bullet4": "Po meri: RUBISE ali zunanja integracija ima v lasti dostavo dogodkov za ročno ustvarjeno identiteto.",
            "bullet5": "Neupravljano: dejavnost obstaja brez kanoničnega upravljanega zapisa in ni samodejno zaupanja vredna.",
            "bullet1": "Integrirani RF Bridge: RF Bridge ima v lasti seznanjanje in radijske metapodatke; Upravitelj senzorjev zrcali upravljano identiteto.",
            "bullet6": "Normalizacija zunanjih dogodkov: preslikava izbran dogodek Home Assistant pretvori v upravljan dogodek senzorja.",
            "bullet2": "MQTT: Upravitelj MQTT ima v lasti naročnine in transport vsebin; povezava Senzorjev preslika vsebine v normalizirane dogodke.",
            "body": "Oznaka vira pove, kateri podsistem ima v lasti odkrivanje in transport. Upravitelj senzorjev ima v lasti skupno identiteto in pravilnik alarma."
          },
          "ha": {
            "title": "Senzorji entitet Home Assistant",
            "bullet3": "Izberite aktivna stanja, ki ustrezajo pravi domeni in razredu naprave entitete.",
            "bullet1": "Za odkrivanje in povezovanje podprtih entitet binary_sensor uporabite Naprave -> Alarmni senzorji.",
            "bullet4": "Zrcala združljivosti, ki ga je ustvaril RUBISE, ne vežite nazaj v isti cevovod senzorjev.",
            "body": "Povezave entitet Home Assistant opazujejo obstoječo entiteto in nastavljena aktivna stanja pretvorijo v dogodke RUBISE.",
            "bullet2": "Izvorna entiteta ostaja v lasti Home Assistant; če jo tam izbrišete, je povezava RUBISE nedostopna, dokler ni popravljena ali odstranjena."
          },
          "zonesModes": {
            "title": "Cone in načini vklopa",
            "bullet2": "Premik senzorja spremeni, katera pravila načinov na ravni cone zanj veljajo.",
            "bullet3": "Izjeme senzorjev za posamezen način lahko preglasijo širše vedenje cone.",
            "bullet1": "Novi senzorji se lahko začnejo kot Nedodeljeni, dokler jih namerno ne umestite.",
            "body": "Cone združujejo senzorje po območju ali namenu. Načini vklopa določajo, katere cone in izjeme senzorjev so zaščitene.",
            "bullet4": "Po spremembi cone vrat, oboda ali notranjega senzorja preglejte pravilnik zakasnitve vstopa in takojšnje sprožitve."
          },
          "edgeCases": {
            "title": "Pomembni robni primeri",
            "bullet2": "Nedostopna entiteta Home Assistant ne more zagotoviti svežega prehoda.",
            "bullet3": "Ohranjeno sporočilo MQTT je lahko prejeto, a namerno zavrnjeno.",
            "bullet1": "Onemogočen senzor ima morda še staro zgodovino, vendar običajno ne sodeluje.",
            "bullet5": "Brisanje in ponovno ustvarjanje ID pomeni nov primerek senzorja, tudi če je viden ID ponovno uporabljen.",
            "body": "Vir je lahko zdrav, njegova povezava ali pravilnik pa preprečuje izid alarma; velja lahko tudi obratno.",
            "bullet4": "Dve povezavi za eno identiteto lahko ustvarita podvojeno dejavnost, razen če vir zagotavlja stabilne ID-je dogodkov ali vedenje premora."
          },
          "security": {
            "title": "Varnost in zasebnost",
            "bullet1": "Uporabljajte overjen MQTT, omejen dostop do omrežja, natančne teme in neohranjena varnostna sporočila.",
            "bullet4": "Za zunanje integracije uporabite načelo najmanjših pravic in ogrožen vir onemogočite, preden ga raziščete.",
            "bullet2": "Urejanje senzorjev, brisanje, preslikave zunanjih dogodkov in nastavitve virov zaščitite z obstoječim pravilnikom Zaklepa konfiguracije.",
            "bullet3": "Običajna diagnostika naj ne razkriva neobdelanih vsebin, poverilnic, PIN-ov, značk, skrivnosti spletnih kljukic ali koordinat.",
            "body": "Vhodi senzorjev lahko sprožijo varnostna dejanja, zato je treba transporte in dostop do konfiguracije obravnavati kot zaupanja vredne nadzorne površine.",
            "warning": "Zaupanja vreden transport ne naredi vsakega dohodnega ID senzorja zaupanja vrednega. Identiteta in pravilnik morata biti še vedno nastavljena namerno."
          },
          "useCases": {
            "title": "Pogosti vzorci nastavitve",
            "body": "Za vsak fizični vir izberite eno jasno pot lastništva.",
            "bullet5": "Integracija dogodkov tretje osebe: preslikava zunanjih dogodkov v stabilen upravljani ID.",
            "bullet2": "Notranji PIR: preslikava gibanja aktivno/neaktivno z združevanjem dejavnosti za berljivo zgodovino.",
            "bullet4": "Obstoječa naprava MQTT: povezava posameznega senzorja z natančno temo in onemogočenimi ohranjenimi sporočili.",
            "bullet1": "Kontakt vrat: stanjska preslikava odprto/zaprto, cona vhoda ali oboda, neobvezna zakasnitev vstopa.",
            "bullet3": "Senzor dima ali vode: izrecna preslikava zaznano/mirno, opozorila z varnostnim poudarkom in skrbno izbrano sodelovanje v alarmu."
          },
          "custom": {
            "title": "Upravljani senzorji po meri",
            "bullet3": "Zunanja integracija ostaja odgovorna za zanesljivo dostavo in odstranjevanje dvojnikov.",
            "bullet1": "Senzor po meri brez povezave je neaktiven, dokler vbrizgavanje ali integracija ne odda dejavnosti.",
            "warning": "Ročno vbrizgavanje je operativni preizkus in lahko sproži alarm, kadar to dovoljuje trenutni pravilnik.",
            "bullet2": "Isti ID senzorja ohranite skozi življenjsko dobo enega fizičnega vira, da cone, zgodovina in pravila ostanejo skladni.",
            "body": "Senzor po meri je stabilna upravljana identiteta za ročno preizkušanje ali zunanjo integracijo, ki ne uporablja vgrajenega upravitelja virov."
          },
          "overview": {
            "title": "Kaj počne Upravitelj senzorjev",
            "bullet3": "Sama zgodovina dejavnosti neznanega vira ne naredi samodejno zaupanja vrednega ali zmožnega alarma.",
            "bullet2": "RF Bridge, MQTT, entitete Home Assistant, integracije po meri in zunanji dogodki vstopajo v en normaliziran cevovod senzorjev.",
            "bullet1": "Upravljani senzor ima stabilen ID senzorja, prikazno ime, vrsto, omogočeno stanje, metapodatke vira, povezave in kontekst pravilnika.",
            "body": "Upravitelj senzorjev je kanonični register identitete senzorjev in pravilnika alarma. Razdelki virov so pogledi na iste upravljane zapise, ne ločene zbirke senzorjev."
          },
          "controls": {
            "title": "Kaj kontrolniki spremenijo",
            "warning": "Vbrizgaj dejavnost uporabi pravi cevovod senzorjev. Uporabite ga samo za premišljen preizkus.",
            "bullet2": "Ponastavi statistiko počisti izpeljane števce, ne upravljanega senzorja ali njegove konfiguracije.",
            "bullet4": "Izbriši upošteva vir in po potrditvi odstrani upravljani zapis ter lastne reference.",
            "body": "Uredi spremeni polja identitete in pravilnika. Kontrolniki povezav spremenijo, kako vir doseže to identiteto.",
            "bullet3": "Počisti zgodovino odstrani zabeleženo dejavnost po vzdrževalnih zaščitah, ne definicije senzorja.",
            "bullet1": "Omogoči ali onemogoči nadzira, ali senzor sodeluje v običajni obdelavi; zgodovine ne izbriše."
          },
          "mqtt": {
            "title": "Senzorji MQTT in povezave",
            "bullet4": "Ohranjena varnostna sporočila so privzeto zavrnjena, da se prepreči ponovitev po ponovnem zagonu.",
            "bullet3": "Skupne teme lahko zahtevajo ujemajoč se ID senzorja, da eno sporočilo doseže samo predvideno povezavo.",
            "warning": "Ukazov, poverilnic, branj značk ali dogodkov aktivnih alarmnih senzorjev nikoli ne objavljajte z zastavico retain MQTT.",
            "bullet1": "Povezava posameznega senzorja se naroči na eno natančno nerezervirano temo in preslika nastavljene besedilne ali JSON vrednosti.",
            "bullet2": "Besedilne preslikave so privzeto natančne in razlikujejo velike in male črke. Poti JSON so preproste poti lastnosti, ločene s pikami, ne polni izrazi JSONPath.",
            "bullet5": "Napačno oblikovane, nepreslikane, neujemajoče, ohranjene ali nenaročene vsebine ne sprožijo alarma; za varen razlog preglejte Diagnostiko MQTT.",
            "body": "MQTT lahko dostavlja normalizirane splošne dogodke senzorjev ali preproste vsebine stanja posameznih senzorjev. Obe poti vstopata v običajni cevovod upravljanih senzorjev."
          },
          "unmanaged": {
            "title": "Neupravljani viri dejavnosti",
            "bullet2": "Vir povišajte šele, ko določite njegov izvor, vrsto in predvideno cono.",
            "bullet1": "Vidne so za pregled in diagnostiko, vendar niso samodejno zaupanja vredne kot običajni alarmni senzorji.",
            "bullet3": "Pravilniki samodejnega povišanja naj bodo omejeni na zaupanja vredne transporte in dobro oblikovane normalizirane dogodke.",
            "body": "Neupravljane vrstice so se pojavile v dejavnosti ali statistiki, vendar še nimajo kanoničnega upravljanega zapisa senzorja.",
            "warning": "Neznan ID je lahko šum, zastarela integracija ali nezaupanja vreden vir dogodkov. Pred povišanjem ga raziščite."
          },
          "externalEvents": {
            "title": "Normalizacija zunanjih dogodkov",
            "bullet3": "Predogled preveri preslikavo, ne da bi oddal dogodek alarma.",
            "bullet4": "Obravnava neznanih senzorjev določa, ali se nova identiteta prezre, pregleda ali poviša.",
            "warning": "Normalizirajte samo dogodke zaupanja vrednih integracij. Dogodek Home Assistant lahko sicer postane vhod alarma.",
            "bullet2": "Za en namenski vir uporabite statičen ID senzorja, za zaupanja vreden tok dogodkov več senzorjev pa dinamično pot.",
            "body": "Preslikava zunanjega dogodka posluša eno vrsto dogodka Home Assistant in njena polja pretvori v normaliziran dogodek senzorja RUBISE.",
            "bullet1": "Nastavite vrsto dogodka in poti lastnosti za ID senzorja in dogodek; ime, vrsta, stanje in časovni žig so neobvezni."
          },
          "pipeline": {
            "title": "Normaliziran cevovod dogodkov",
            "bullet4": "Normaliziran dogodek lahko posodobi stanje in zgodovino, ne da bi sprožil alarm.",
            "bullet1": "Transport vira prejme dogodek, nato ga razreši v identiteto upravljanega senzorja.",
            "bullet2": "Vrsta senzorja in preslikani dogodek določita vedenje aktivno, neaktivno, odprto, zaprto, zaznano ali mirno.",
            "bullet3": "Izid določijo omogočeno stanje, umestitev samo za opozorila, članstvo v coni, pravilnik načina, zakasnitev vstopa in druge zaščite.",
            "body": "RUBISE vsak podprt vir pretvori v normaliziran dogodek senzorja, preden uporabi pravila senzorja, cone, načina in alarma."
          },
          "identity": {
            "title": "Identiteta senzorja in stabilni ID-ji",
            "bullet1": "Sprememba prikaznega imena ne spremeni ID-ja senzorja.",
            "bullet3": "Pravi upravljani izbris odstrani lastne reference in sprosti ID za namerno ponovno uporabo.",
            "warning": "V ID-je ali imena senzorjev ne kodirajte PIN-ov, značk, poverilnic, koordinat ali drugih skrivnosti.",
            "bullet2": "Več povezav lahko napaja isto upravljano identiteto, kadar predstavljajo isti fizični senzor.",
            "body": "ID senzorja je notranja pogodba RUBISE med povezavami, conami, načini, zgodovino, opozorili, recepti in integracijami."
          },
          "states": {
            "title": "Vrste senzorjev, stanja in dogodki",
            "bullet1": "Viri vrat, kontaktov in oken se običajno preslikajo v odprto in zaprto.",
            "bullet4": "Neznane vrste se obravnavajo previdno, dokler njihov pomen ni nastavljen.",
            "bullet3": "Dim, ogljikov monoksid, voda in vibracije naj uporabljajo izrecne preslikave zaznano/mirno ali mokro/suho.",
            "bullet5": "Dogodki daljincev in gumbov zahtevajo izrecen pravilnik, preden smejo zahtevati dejanja alarma, SOS ali receptov.",
            "bullet2": "Viri gibanja in PIR se običajno preslikajo v aktivno in neaktivno; ponovljena dejavnost se lahko za prikaz združi, ne da bi zakasnila prvi dogodek alarma.",
            "body": "Vrsta senzorja daje dogodkom pomen. Vrata in kontakti so stanjski; gibanje, vibracije, dim, voda in oddaljeni vhodi lahko uporabljajo drugačno semantiko aktivno in mirno."
          },
          "sosRecipes": {
            "title": "SOS, Recepti in oddaljeni vhodi",
            "bullet3": "Senzorjem daljincev in gumbov dodelite en jasen namen, da se izognete podvojenim dejanjem.",
            "body": "Viri nujnih primerov in sprožilci avtomatizacij uporabljajo izrecne pravilnike povrh identitete upravljanega senzorja.",
            "bullet1": "Viri SOS / Prisila so nastavljeni ločeno in so lahko samo za nujne primere ali pa sodelujejo tudi v alarmu.",
            "warning": "Nujne vhode in vhode avtomatizacij preizkušajte šele, ko opozorite vse osebe, ki lahko prejmejo obvestila ali dejanja na strojni opremi.",
            "bullet2": "Sprožilci pametnega vklopa lahko zahtevajo vklop prek običajnega postopka alarma; njegovih pravil stanja in odobritve nikoli ne obidejo."
          },
          "history": {
            "title": "Zgodovina, statistika in toplotni zemljevid",
            "bullet4": "Zgodovina alarma beleži izide alarma, ne vsakega sporočila na ravni transporta.",
            "bullet3": "Diagnostika RF in dnevniki virov lahko hranijo kontekst transporta ločeno od običajne zgodovine senzorjev.",
            "bullet2": "Ponastavitev statistike, čiščenje zgodovine dejavnosti, čiščenje toplotnega zemljevida in upravljani izbris so ločene operacije.",
            "bullet1": "Združevanje dejavnosti spremeni samo prikaz; prvi normaliziran dogodek še vedno takoj doseže vrednotenje alarma.",
            "body": "Dejavnost senzorjev podpira nedavno dejavnost, zgodovino senzorjev, statistiko, analitiko toplotnega zemljevida in kontekst dogodka alarma."
          },
          "rf": {
            "title": "Integrirani in zunanji senzorji RF",
            "warning": "Pred preizkušanjem vira RF, ko je alarm vklopljen, potrdite protokol, kodo, vrsto senzorja in cono.",
            "bullet3": "Zunanji dogodki združljivosti so samo izhodni in se nikoli ne sprejemajo nazaj v RUBISE kot opazovanja RF.",
            "bullet4": "Brisanje integriranega senzorja RF odstrani njegov seznanjeni zapis RF Bridge prek upravitelja, ki ga ima v lasti.",
            "bullet1": "Upravljano ime ali vrsto uredite tukaj; integrirani metapodatki RF se sinhronizirajo nazaj v seznanjeni zapis.",
            "bullet2": "Neobvezni binarni senzorji RF v Home Assistant so zrcala združljivosti, ne drugi vir, ki bi ga bilo treba vračati v RUBISE.",
            "body": "Integrirane senzorje 433 MHz seznanite in diagnosticirajte v RF Bridge. Seznanjeni zapis se zrcali v Upravitelja senzorjev z istim stabilnim ID senzorja."
          },
          "alerts": {
            "title": "Opozorila senzorjev in senzorji samo za opozorila",
            "bullet2": "Dejavnost samo za opozorila se lahko še vedno pojavi v zgodovini senzorja in diagnostiki.",
            "bullet3": "Urniki, premori, cilji in vedenje dostave sodijo k pravilu Opozoril senzorjev.",
            "warning": "Premik zaščitenega senzorja v samo opozorila ga odstrani iz sprožanja alarma v vseh načinih.",
            "body": "Opozorila senzorjev lahko obvestijo o dejavnosti senzorja neodvisno od glavnega življenjskega cikla alarma.",
            "bullet1": "Skrita cona samo za opozorila ohrani senzor na voljo Opozorilom senzorjev, hkrati pa ga izključi iz običajnega sprožanja alarma."
          },
          "testing": {
            "title": "Varno dodajte in preizkusite senzor",
            "bullet4": "Med vsakim preizkusom alarma v živo imejte na voljo pooblaščen način izklopa.",
            "warning": "Orodja predogleda ne spreminjajo; Vbrizgaj dejavnost in pravi dogodki virov pa jih spreminjajo.",
            "bullet1": "Najprej uporabite seznanjanje RF, Diagnostiko MQTT, stanje entitete Home Assistant ali lasten preizkus izvorne integracije.",
            "bullet2": "Potrdite upravljani ID, vrsto, omogočeno stanje, cono, sodelovanje v načinih in pričakovano preslikavo aktivno/mirno.",
            "bullet3": "Prvi preizkus fizične dejavnosti izvedite, ko je alarm izklopljen, in preverite zgodovino, preden preizkusite nadzorovan vklopljen način.",
            "body": "Začnite z lastnikom vira, ustvarite ali odkrijte identiteto, preverite njeno povezavo, nato pred preizkusom v vklopljenem stanju potrdite pravilnik."
          }
        },
        "snapshot": {
          "managed": "Upravljani senzorji",
          "enabled": "Omogočeni senzorji",
          "alertOnly": "Senzorji samo za opozorila",
          "unassigned": "Nedodeljeni senzorji",
          "externalMappings": "Preslikave zunanjih dogodkov",
          "unmanaged": "Neupravljani viri dejavnosti"
        },
        "intro": "Razumite identiteto senzorja, lastništvo vira, povezave, sodelovanje v alarmu, preizkušanje in varno odstranitev v RUBISE Home Alarm.",
        "safetyNote": "Spremembe senzorjev lahko spremenijo, kaj sproži alarm. Pred zanašanjem na senzor preglejte njegovo cono, omogočeno stanje, povezave in sodelovanje v načinih."
      },
      "cameras": {
        "snapshot": {
          "managed": "Upravljane kamere",
          "alerts": "Kanali z omogočenimi opozorili",
          "alarm": "Kanali z omogočenim alarmom"
        },
        "related": {
          "sensors": "Odpri Senzorje",
          "zones": "Odpri Cone",
          "modes": "Odpri Načine",
          "alerts": "Odpri Opozorila senzorjev",
          "cameras": "Odpri Kamere"
        },
        "sections": {
          "testing": {
            "title": "Preizkušanje",
            "bullet1": "Preizkus ne zadrži produkcijske obdelave alarma. Preizkušajte previdno, ko je alarm vklopljen.",
            "bullet2": "Preglejte zadnjo zaznavo, razpoložljivost vira, globino čakalne vrste in stanje ponovne povezave ONVIF.",
            "body": "Zaženite pasivni preizkus zaznavanja kamere, ločeno sprožite Osebo in splošno Gibanje ter potrdite, da v pot alarma vstopi samo nastavljeni senzor Oseba."
          },
          "privacy": {
            "title": "Zasebnost",
            "warning": "URL-jev tokov z gesli ne vstavljajte v imena kamer, teme ali oznake ročnih virov.",
            "body": "RUBISE hrani identiteto kamere, vrsto zaznave, časovni žig in kontekst alarma. Ne snema videa, zvoka, obrazov ali posnetkov za nastavitev."
          },
          "onvif": {
            "title": "Neposredni ONVIF",
            "bullet1": "Odkrijte lokalno napravo ali vnesite njen zasebni naslov IP in vrata, preizkusite poverilnice, nato preglejte profile in teme.",
            "bullet3": "Poverilnice hrani vnos konfiguracije HA, ne register kamer RUBISE ali prenosljiva varnostna kopija Senzorjev.",
            "bullet2": "Neposredne teme se začnejo samo kot diagnostika. Pred povišanjem kanala Oseba opazujte pravo temo in natančen logični element.",
            "warning": "Neuspela povezava ONVIF vpliva samo na to neposredno kamero; po obnovitvi v drugo namestitev HA ponovno povežite poverilnice.",
            "body": "Uporabite entitete HA ONVIF, kadar je kamera že nastavljena v Home Assistant. Neposredni ONVIF je za lokalne kamere, ki potrebujejo ločeno pot dogodkov."
          },
          "sources": {
            "title": "Viri kamer",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC in posnetki so medijske poti, ne viri zaznavanja.",
            "bullet1": "Ročno vezavo uporabite za NVR-je, predloge entitet in analitiko zunaj naprave kamere. Kanal ločite v Upravitelju senzorjev, kadar potrebuje drugo cono.",
            "body": "Naprave kamer Home Assistant samodejno izpostavijo binarne senzorje in entitete dogodkov iste naprave, vključno z napravami z več video profili ONVIF."
          },
          "overview": {
            "title": "Lastništvo kamere",
            "body": "Kamera je naprava z neodvisnimi zmožnostmi medijev in zaznavanja. RUBISE porablja metapodatke zaznav; Home Assistant in integracija kamere imata v lasti video, kodeke, tokove in kontrolnike proizvajalca."
          },
          "alerts": {
            "title": "Opozorila in zdravje",
            "bullet1": "Zdravje sistema opozori, ko omogočen, aktivno uporabljen vir zaznavanja kamere manjka ali ni na voljo.",
            "body": "Opozorilo in Sprožitev alarma sta neodvisna kontrolnika kanala. Pravila Opozoril senzorjev lahko ciljajo natančne kanale na enem Senzorju kamere. Medij brez povezave sam ne prekliče zdrave entitete zaznavanja."
          },
          "media": {
            "title": "Mediji in kontrolniki",
            "bullet2": "Za kontrolnike proizvajalca in nastavitve tokov uporabite integracijo HA, ki ima kamero v lasti.",
            "bullet1": "Vir samo z videom brez entitete zaznavanja ne more sprožiti alarma.",
            "body": "Odpri kamero uporabi pogled kamere Home Assistant. Zajem posnetka zahteva enkratno sliko prek posrednika HA za nastavitev in je ne shrani v RUBISE."
          },
          "recovery": {
            "title": "Popravilo in obnovitev",
            "bullet2": "Prenosljive varnostne kopije Senzorjev vsebujejo metapodatke kamer in kanale, ne pa gesel neposrednega ONVIF.",
            "bullet1": "Onemogočene kamere ohranijo svoje zapise, vendar ne obdelujejo dogodkov. Izključene kamere ostanejo zunaj aktivnega odkrivanja.",
            "body": "Osvežite zmožnosti, da dodate nove entitete zaznavanja HA, ne da bi zamenjali obstoječe preslikave. Obstoječi kanal znova vežite, da ohranite njegov ID v Upravitelju senzorjev."
          },
          "personOnly": {
            "title": "Nastavitev alarma samo za osebe",
            "warning": "Novi kanali se opazujejo pasivno; poti opozoril in alarma so privzeto izklopljene.",
            "bullet1": "Splošno Gibanje pustite samo opazovano ali omogočite Opozorila senzorjev, ne da bi omogočili sprožitev alarma.",
            "bullet2": "Ime kanala lahko nakazuje zaznavo osebe, vendar ne dokazuje, da se dogodki dostavljajo. Najprej preverite prehod v živo.",
            "body": "Vpišite kamero, omogočite Sprožitev alarma na njenem opazovanem kanalu Oseba, nato njen upravljani Senzor kamere dodelite coni vhoda v Senzorjih ali Conah. Tam izberite sodelovanje v vklopljenih načinih."
          }
        },
        "title": "Pomoč za kamere",
        "intro": "Zaznave kamer povežite z RUBISE, ne da bi prenos videa ali analizo prenesli v integracijo alarma.",
        "safetyNote": "Spremembe zaznav kamer lahko vplivajo na pokritost alarma. Pred zanašanjem na natančen vir Oseba in njegovo cono ju preverite."
      }
    },
    "notificationDependencyHealth": {
      "action": "Preglej odstranjene naprave",
      "notifications": "Odstranjene naprave vplivajo na poti obvestil: {{count}}. Preglejte obnovitev ali zamenjajte poti.",
      "notifications_one": "Odstranjene naprave vplivajo na pot obvestil: {{count}}. Preglejte obnovitev ali zamenjajte pot.",
      "notifications_two": "Odstranjene naprave vplivajo na poti obvestil: {{count}}. Preglejte obnovitev ali zamenjajte poti.",
      "notifications_few": "Odstranjene naprave vplivajo na poti obvestil: {{count}}. Preglejte obnovitev ali zamenjajte poti.",
      "recipes": "Zaradi odstranjenih naprav je prizadetih odvisnosti obvestil Pametnega vklopa ali Hitrega vklopa: {{count}}.",
      "recipes_one": "Zaradi odstranjenih naprav je prizadeta odvisnost obvestil Pametnega vklopa ali Hitrega vklopa: {{count}}.",
      "recipes_two": "Zaradi odstranjenih naprav sta prizadeti odvisnosti obvestil Pametnega vklopa ali Hitrega vklopa: {{count}}.",
      "recipes_few": "Zaradi odstranjenih naprav so prizadete odvisnosti obvestil Pametnega vklopa ali Hitrega vklopa: {{count}}.",
      "sos": "Zaradi odstranjenih naprav je prizadetih odvisnosti dostave SOS ali zaupanja vrednih naprav: {{count}}. Varnostno pooblastilo zahteva ročno ponovno odobritev.",
      "sos_one": "Zaradi odstranjenih naprav je prizadeta odvisnost dostave SOS ali zaupanja vredne naprave: {{count}}. Varnostno pooblastilo zahteva ročno ponovno odobritev.",
      "sos_two": "Zaradi odstranjenih naprav sta prizadeti odvisnosti dostave SOS ali zaupanja vrednih naprav: {{count}}. Varnostno pooblastilo zahteva ročno ponovno odobritev.",
      "sos_few": "Zaradi odstranjenih naprav so prizadete odvisnosti dostave SOS ali zaupanja vrednih naprav: {{count}}. Varnostno pooblastilo zahteva ročno ponovno odobritev."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Predogled obnovitve",
        "package": "Uvozi šifriran paket",
        "export": "Izvozi šifriran paket",
        "apply": "Obnovi ujemajoče vnose",
        "raw": "Obnovi neobdelan trezor in ključ",
        "download": "Prenesi šifriran paket"
      },
      "title": "Obnovitev trezorja prstnih odtisov",
      "raw": {
        "vault": "Datoteka neobdelanega trezorja prstnih odtisov",
        "key": "Datoteka ključa neobdelanega trezorja prstnih odtisov"
      },
      "package": {
        "file": "Šifriran paket za obnovitev",
        "passphrase": "Geslo paketa za obnovitev",
        "newPassphrase": "Novo geslo paketa za obnovitev"
      },
      "errors": {
        "fileRequired": "Izberite vsako zahtevano datoteko za obnovitev.",
        "fileTooLarge": "Datoteke za obnovitev prstnih odtisov smejo biti velike največ 4 MB."
      },
      "preview": "Ujemanj: {{matched}}, konfliktov: {{conflicts}}, prezrtih: {{ignored}}.",
      "exported": "Šifriran paket za obnovitev prstnih odtisov prenesen.",
      "acknowledgement": "Razumem, da ta operacija obravnava ponovno uporabno avtorizacijsko gradivo modula.",
      "description": "Obnovite ponovno uporabno avtorizacijsko gradivo modula Grow ločeno od običajnih prenosljivih varnostnih kopij.",
      "restored": "Manjkajoči ujemajoči vnosi trezorja obnovljeni. Vsak prizadeti bralnik zdaj zahteva novo preverjanje v živo.",
      "warning": "To gradivo lahko pooblasti zaščitene module prstnih odtisov. Izvožene pakete hranite brez povezave in jih nikoli ne vključite v diagnostiko ali običajne varnostne kopije."
    },
    "mqttWizard": {
      "title": "Dodaj senzor MQTT",
      "steps": {
        "confirm": "Potrdi",
        "details": "Ime",
        "done": "Končano",
        "listen": "Poslušaj",
        "ecosystem": "Vrsta naprave",
        "import": "Izberi naprave",
        "test": "Preizkus",
        "protect": "Zaščita"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Senzorji, ki jih sprejema radijski sprejemnik rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Senzorji vrat, oken in gibanja Shelly ter vhodi Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Stikala in vhodi Tasmota, povezani z vrati, oknom ali stikom gibanja."
        },
        "generic": {
          "name": "Druga naprava",
          "description": "Katera koli druga naprava: vnesite temo za poslušanje."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Senzorji Zigbee prek Zigbee2MQTT. Vse lahko uvozite tudi naenkrat."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Senzorji 433 MHz, ki jih sprejema Sonoff RF Bridge s Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Binarni senzorji ESPHome, ki objavljajo v MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Senzorji 433 MHz, ki jih sprejema OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Naprava",
        "topic": "Tema",
        "code": "Koda",
        "sensorType": "Vrsta senzorja",
        "name": "Ime",
        "sensorId": "ID senzorja",
        "stateField": "Polje stanja",
        "health": "Poročanje o zdravju",
        "learnTopic": "Tema za poslušanje",
        "baseTopicHelp": "Običajno zigbee2mqtt.",
        "baseTopic": "Osnovna tema Zigbee2MQTT",
        "sensorIdHelp": "Male črke, številke in podčrtaji.",
        "learnTopicHelp": "Na primer home/garage/#. Nadomestni znak za celotnega posrednika ni dovoljen.",
        "protection": "Zaščita",
        "advanced": "Napredno"
      },
      "actions": {
        "listen": "Začni poslušati",
        "stop": "Ustavi",
        "back": "Nazaj",
        "next": "Naprej",
        "add": "Dodaj senzor",
        "refresh": "Osveži",
        "useSecondCode": "Uporabi",
        "finish": "Dokončaj",
        "saving": "Shranjevanje …",
        "addAnother": "Dodaj še enega",
        "listenAgain": "Poslušaj znova",
        "importDevices": "Uvozi naprave",
        "importSelected": "Uvozi {{count}}",
        "importSelected_one": "Uvozi {{count}}",
        "importSelected_two": "Uvozi {{count}}",
        "importSelected_few": "Uvozi {{count}}",
        "swap": "Zamenjaj obe vrednosti",
        "advanced": "Raje nastavi ročno",
        "turnOnInput": "Vklopi vhod senzorjev MQTT",
        "walkTest": "Izvedi poln preizkus hoje"
      },
      "values": {
        "open": "Odprto",
        "closed": "Zaprto",
        "detected": "Zaznano",
        "clear": "Mirno",
        "active": "Aktivno",
        "inactive": "Neaktivno",
        "wet": "Mokro",
        "dry": "Suho"
      },
      "healthParts": {
        "availability": "na voljo/brez povezave",
        "none": "brez",
        "tamper": "sabotaža",
        "signal": "signal",
        "battery": "baterija"
      },
      "badges": {
        "likely": "Najverjetneje",
        "alreadyAdded": "Že dodano",
        "bothStates": "Videni obe stanji",
        "messages": "Sporočil: {{count}}",
        "messages_one": "Sporočilo: {{count}}",
        "messages_two": "Sporočili: {{count}}",
        "messages_few": "Sporočila: {{count}}"
      },
      "codeLabel": "Koda {{code}}",
      "errors": {
        "nameRequired": "Vnesite ime.",
        "unknown_preset": "Neznana vrsta naprave.",
        "invalid_topic": "Tema ni veljavna.",
        "nothingSelected": "Izberite vsaj eno napravo.",
        "topic_required": "Vnesite temo za poslušanje.",
        "invalid_base_topic": "Osnovna tema ni veljavna.",
        "sensor_id_exists": "Senzor s tem ID že obstaja.",
        "generic": "Senzorja MQTT ni bilo mogoče nastaviti.",
        "noActiveValue": "Za sproženo stanje ni bila zajeta nobena vrednost.",
        "binding_overlap": "Drug senzor že uporablja to temo in vrednost.",
        "idFormat": "Za ID senzorja uporabite male črke, številke in podčrtaje.",
        "topic_too_broad": "Ta tema bi poslušala celotnega posrednika. Uporabite ožjo temo.",
        "mqtt_unavailable": "Most MQTT ne deluje. Najprej vklopite most MQTT v Upravitelju MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT se ni odzval. Preverite osnovno temo in ali Zigbee2MQTT deluje.",
        "mqtt_bridge_off": "Vhod senzorjev MQTT je izklopljen. Najprej ga vklopite.",
        "unknown_zone": "Ta cona ne obstaja več. Izberite drugo.",
        "invalid_protection": "Izberite, kako naj senzor ščiti vaš dom.",
        "ha_mqtt_not_set_up": "Integracija MQTT v Home Assistant ni nastavljena. Najprej jo dodajte v Nastavitve → Naprave in storitve.",
        "broker_disconnected": "Home Assistant ni povezan s posrednikom MQTT. Preverite posrednika in integracijo MQTT."
      },
      "listenEnded": "Poslušanje ustavljeno",
      "confirmed": "Obe stanji potrjeni.",
      "waiting": "Čakanje na senzor …",
      "done": "Dodanih senzorjev: {{count}}.",
      "done_one": "Dodan senzor: {{count}}.",
      "done_two": "Dodana senzorja: {{count}}.",
      "done_few": "Dodani senzorji: {{count}}.",
      "listening": "Poslušanje … še {{seconds}} s",
      "autoClears": "Se samo sprosti po {{seconds}} s",
      "loadingDevices": "Branje seznama naprav Zigbee2MQTT …",
      "noDevices": "Podprtih senzorjev Zigbee2MQTT ni bilo najti.",
      "willTurnOnInput": "Vhod senzorjev MQTT bo vklopljen, ko shranite.",
      "nothingHeard": "Nič ni bilo slišati. Preverite vrsto naprave in poslušajte znova.",
      "triggerNow": {
        "openmqttgateway": "Zdaj sprožite senzor: odprite vrata ali pritisnite gumb na daljincu.",
        "rtl_433": "Zdaj sprožite senzor: odprite vrata ali pritisnite gumb na daljincu.",
        "generic": "Zdaj sprožite senzor. Naprave, ki pošljejo sporočilo, se prikažejo spodaj.",
        "tasmota": "Zdaj sprožite senzor: odprite vrata ali okno ali pritisnite gumb.",
        "esphome": "Zdaj sprožite senzor: odprite vrata ali okno ali pojdite mimo senzorja gibanja.",
        "shelly": "Zdaj sprožite senzor: odprite vrata ali okno ali pojdite mimo senzorja gibanja.",
        "zigbee2mqtt": "Zdaj sprožite senzor: odprite vrata ali okno, pojdite pred senzor gibanja ali pritisnite gumb.",
        "tasmota_rf": "Zdaj sprožite senzor: odprite vrata ali pritisnite gumb na daljincu. Senzorji RF svojo kodo večkrat ponovijo; to je običajno."
      },
      "unconfirmedNote": "Videno je bilo samo eno stanje. Lahko nadaljujete, vendar najprej preverite vrednosti.",
      "inputOff": "Vhod senzorjev MQTT je izklopljen, zato senzorji MQTT alarma še ne morejo doseči.",
      "doOpposite": "Zdaj naredite nasprotno (zaprite vrata ali okno), da lahko RUBISE potrdi obe stanji.",
      "ecosystemIntro": "Od kod senzor pošilja svoja sporočila MQTT? RUBISE namesto vas izpolni temo in vrednosti.",
      "importIntro": "Izberite senzorje za dodajanje. Vsakemu se samodejno nastavijo polje stanja, vrednosti odprto/zaprto, razpoložljivost in baterija.",
      "secondCode": "Takoj za to je prispela druga koda ({{code}}). Če je to senzor vrat z ločenima kodama za odprto in zaprto, jo uporabite kot kodo za zaprto.",
      "readiness": {
        "blocked": {
          "input": "Vhod senzorjev MQTT je izklopljen, zato senzorji MQTT alarma še ne morejo doseči.",
          "broker": "Home Assistant trenutno ne more doseči vašega posrednika MQTT.",
          "haMqtt": "Integracija MQTT v Home Assistant še ni nastavljena, zato RUBISE ne more slišati nobene naprave MQTT."
        },
        "haMqtt": {
          "fix": "Nastavi MQTT",
          "label": "Integracija MQTT v Home Assistant",
          "help": "Dodajte integracijo MQTT (na primer z dodatkom posrednika Mosquitto) v Nastavitve → Naprave in storitve."
        },
        "title": "Preden začnete",
        "broker": {
          "fix": "Odpri nastavitve MQTT",
          "label": "Povezano s posrednikom MQTT",
          "help": "Preverite, ali posrednik deluje in ali so naslov, uporabniško ime in geslo integracije MQTT pravilni."
        },
        "input": {
          "label": "Vhod senzorjev MQTT RUBISE",
          "help": "Vklopi most MQTT in povezave posameznih senzorjev."
        },
        "allReady": "MQTT je povezan in vhod senzorjev je vklopljen."
      },
      "test": {
        "waiting": "Čakanje na senzor …",
        "message": "sporočilo",
        "received": "Prejeto: {{state}}",
        "policyOff": "Prezrto, ko je vklopljeno: {{modes}}.",
        "policyInstant": "{{mode}}: alarm se oglasi takoj.",
        "trigger": {
          "moment": "Zdaj ga enkrat sprožite. RUBISE tukaj pokaže, ko ga sliši.",
          "stateful": "Zdaj ga enkrat odprite in zaprite. RUBISE tukaj pokaže, ko ga sliši."
        },
        "policyNotify": "Obvešča skupino {{group}} kadar koli in nikoli ne oglasi alarma.",
        "policyDelay": "{{mode}}: imate {{seconds}} s za izklop, preden se alarm oglasi.",
        "triggerMany": "Vsak senzor enkrat sprožite. Vsak dobi kljukico, ko ga RUBISE sliši.",
        "sensorAlertsOn": "Opozorila senzorjev so bila izklopljena in so zdaj vklopljena, da se lahko pošljejo obvestila o nevarnostih."
      },
      "protect": {
        "none": "Brez cone",
        "suggested": "Predlagano",
        "notify": "Obvesti me kadar koli",
        "noAlarmType": "Gumbi in daljinci nikoli ne oglasijo alarma; uporabite jih v Receptih.",
        "noneHelp": "Ni priporočeno: senzor šteje v vsakem načinu vklopa, z lastno zakasnitvijo vstopa posameznega načina.",
        "noneWarning": "Brez cone je ta senzor aktiven v vsakem načinu vklopa: {{summary}}.",
        "noTargets": "V skupini {{group}} še ni nikogar, zato obvestila ne bi šla nikamor. Dodajte telefon v Obvestilih.",
        "notifyHelp": "Nikoli ne oglasi alarma. Ob vsaki sprožitvi, vklopljeno ali ne, pošlje obvestilo skupini {{group}}.",
        "introHazard": "Senzorji dima, puščanja in CO vas običajno obvestijo kadar koli, namesto da bi oglasili alarm proti vlomu.",
        "intro": "Kako naj ta senzor ščiti vaš dom? Vrstica pod vsako izbiro prikazuje, kaj naredi v posameznem načinu vklopa."
      }
    },
    "zonePolicy": {
      "off": "Izklopljeno",
      "instant": "Takoj",
      "delay": "{{seconds}} s do izklopa",
      "unassignedWarning": "Brez cone: aktiven v vsakem načinu vklopa, z lastno zakasnitvijo posameznega načina. Izberite cono v Conah.",
      "autoZone": "RUBISE je senzor {{sensor}} dal v cono {{zone}}, ko se je prvič javil.",
      "changeZone": "Spremeni cono"
    }
  },
  "history": {
    "title": "Zgodovina alarma",
    "subtitle": "Dnevnik dogodkov · dejavnost senzorjev · ponovitev",
    "panelFailed": "Plošče Zgodovina alarma ni bilo mogoče naložiti",
    "loading": "Nalaganje …",
    "failedToLoad": "Nalaganje ni uspelo",
    "failedToLoadData": "Podatkov ni bilo mogoče naložiti",
    "retry": "Poskusi znova",
    "refresh": "Osveži",
    "csvLabel": "CSV",
    "exportCsv": "Izvozi CSV",
    "print": "Natisni",
    "choosePrint": "Izberite, kaj natisniti",
    "theme": "Tema",
    "noDataTitle": "Še ni podatkov",
    "noDataDetail": "Dogodki se bodo tu prikazali, ko boste uporabljali alarmni sistem.",
    "newActivity": "Zaznana nova dejavnost alarma",
    "dismiss": "Opusti",
    "tabs": {
      "timeline": "Časovnica",
      "timelineShort": "Čas",
      "alarms": "Alarmi",
      "alarmsShort": "Alar",
      "sensors": "Senzorji",
      "sensorsShort": "Senz",
      "users": "Uporabniki",
      "usersShort": "Upor",
      "heatmap": "Toplotni zemljevid",
      "heatmapShort": "Topl",
      "maintenance": "Vzdrževanje",
      "maintenanceShort": "Vzdr"
    },
    "date": {
      "today": "Danes"
    },
    "common": {
      "unknown": "Neznano",
      "unknownMode": "Neznan način",
      "unknownSensor": "Neznan senzor",
      "unknownAction": "neznano dejanje",
      "eventSingular": "{{count}} dogodkov",
      "eventSingular_one": "{{count}} dogodek",
      "eventSingular_two": "{{count}} dogodka",
      "eventSingular_few": "{{count}} dogodki",
      "eventPlural": "{{count}} dogodkov",
      "eventPlural_one": "{{count}} dogodek",
      "eventPlural_two": "{{count}} dogodka",
      "eventPlural_few": "{{count}} dogodki",
      "triggerSingular": "{{count}} sprožitev",
      "triggerSingular_one": "{{count}} sprožitev",
      "triggerSingular_two": "{{count}} sprožitvi",
      "triggerSingular_few": "{{count}} sprožitve",
      "triggerPlural": "{{count}} sprožitev",
      "triggerPlural_one": "{{count}} sprožitev",
      "triggerPlural_two": "{{count}} sprožitvi",
      "triggerPlural_few": "{{count}} sprožitve",
      "itemSingular": "{{count}} ujemajočih se elementov",
      "itemSingular_one": "{{count}} ujemajoč se element",
      "itemSingular_two": "{{count}} ujemajoča se elementa",
      "itemSingular_few": "{{count}} ujemajoči se elementi",
      "itemPlural": "{{count}} ujemajočih se elementov",
      "itemPlural_one": "{{count}} ujemajoč se element",
      "itemPlural_two": "{{count}} ujemajoča se elementa",
      "itemPlural_few": "{{count}} ujemajoči se elementi",
      "itemForDaySingular": "{{count}} ujemajočih se elementov za ta dan",
      "itemForDaySingular_one": "{{count}} ujemajoč se element za ta dan",
      "itemForDaySingular_two": "{{count}} ujemajoča se elementa za ta dan",
      "itemForDaySingular_few": "{{count}} ujemajoči se elementi za ta dan",
      "itemForDayPlural": "{{count}} ujemajočih se elementov za ta dan",
      "itemForDayPlural_one": "{{count}} ujemajoč se element za ta dan",
      "itemForDayPlural_two": "{{count}} ujemajoča se elementa za ta dan",
      "itemForDayPlural_few": "{{count}} ujemajoči se elementi za ta dan",
      "noEvents": "Ni dogodkov"
    },
    "themes": {
      "light": "Svetla",
      "dark": "Temna",
      "system": "Sistem"
    },
    "themeFamilies": {
      "current": "Trenutna tema",
      "blue": "Modra / privzeta",
      "noir": "Noir",
      "red": "Rdeča",
      "gold": "Zlata",
      "green": "Zelena",
      "pink": "Roza",
      "barebones": "Minimalna"
    },
    "modes": {
      "disarmed": "Izklopljeno",
      "armed_home": "Doma",
      "armed_away": "Odsoten",
      "armed_night": "Noč",
      "armed_vacation": "Dopust",
      "armed_custom_bypass": "Prilagojena izključitev",
      "triggered": "Sprožen",
      "pending": "Čaka",
      "arming": "Vklapljanje"
    },
    "contexts": {
      "instant": "Takoj",
      "triggered": "Sprožen"
    },
    "results": {
      "success": "uspeh",
      "failure": "neuspeh",
      "blocked": "blokirano",
      "warn": "opozorilo",
      "cancelled": "preklicano"
    },
    "actions": {
      "arm_home": "Vklopi – doma",
      "arm_away": "Vklopi – odsoten",
      "arm_night": "Vklopi – ponoči",
      "arm_vacation": "Vklopi – dopust",
      "arm_custom_bypass": "Vklopi – prilagojena izključitev",
      "disarm": "Izklopi",
      "set_pin": "Nastavi PIN",
      "set_delays": "Nastavi zakasnitve",
      "failed_pin": "Napačen PIN",
      "locked_out": "Sistemski zaklep",
      "locked": "Zavrnjeno (sistem zaklenjen)",
      "command_pin_cancelled": "Vnos PIN preklican",
      "history_purge_recoverable": "Zgodovina izbrisana",
      "history_cleanup": "Čiščenje zgodovine",
      "history_restore": "Zgodovina obnovljena",
      "history_recovery_deleted": "Posnetek za obnovitev izbrisan",
      "history_settings_update": "Nastavitve zgodovine posodobljene",
      "armed_with_open_sensors": "Vklopljeno z odprtimi senzorji",
      "entry_delay_started": "Zakasnitev vstopa začeta",
      "configuration_updated": "Konfiguracija posodobljena",
      "configuration_auto_configured": "Senzor samodejno nastavljen",
      "configuration_created": "Konfiguracijski element ustvarjen",
      "configuration_deleted": "Konfiguracijski element izbrisan",
      "tag_run": "Uporabljena oznaka"
    },
    "timeline": {
      "filters": {
        "trigger": "Sprožitev alarma",
        "trigger_event": "Sprožen senzor",
        "sensor": "Dogodek senzorja",
        "user": "Vklop / izklop",
        "system": "Sistem"
      },
      "types": {
        "trigger": "Sprožitev alarma",
        "trigger_event": "Sprožen senzor",
        "sensor": "Dogodek senzorja",
        "user": "Dejanje uporabnika",
        "system": "Sistemski dogodek"
      },
      "openCalendar": "Odpri koledar",
      "calendar": "Koledar",
      "noMatchingEvents": "Nobeden dogodek se ne ujema s trenutnimi filtri.",
      "replay": "Ponovitev",
      "session": "Seja",
      "details": {
        "mode": "Način",
        "sensor": "Senzor",
        "events": "Dogodki",
        "closed": "Zaprto",
        "zone": "Cona",
        "context": "Kontekst",
        "id": "ID",
        "type": "Vrsta",
        "event": "Dogodek",
        "state": "Stanje",
        "time": "Čas",
        "user": "Uporabnik",
        "action": "Dejanje",
        "result": "Rezultat",
        "details": "Podrobnosti"
      }
    },
    "alarms": {
      "noTriggers": "Sprožitev alarma še ni zabeležena.",
      "noSubEvents": "Podrejenih dogodkov ni zabeleženih."
    },
    "sensors": {
      "noActivity": "Dejavnost senzorjev še ni zabeležena."
    },
    "users": {
      "noActivity": "Dejavnost uporabnikov še ni zabeležena.",
      "correctPinLockout": "Pravilen PIN – zaklep uveljavljen",
      "failedAttemptBefore": "{{count}} neuspešnih poskusov pred pravilno kodo",
      "failedAttemptBefore_one": "{{count}} neuspešen poskus pred pravilno kodo",
      "failedAttemptBefore_two": "{{count}} neuspešna poskusa pred pravilno kodo",
      "failedAttemptBefore_few": "{{count}} neuspešni poskusi pred pravilno kodo",
      "failedAttemptsBefore": "{{count}} neuspešnih poskusov pred pravilno kodo",
      "failedAttemptsBefore_one": "{{count}} neuspešen poskus pred pravilno kodo",
      "failedAttemptsBefore_two": "{{count}} neuspešna poskusa pred pravilno kodo",
      "failedAttemptsBefore_few": "{{count}} neuspešni poskusi pred pravilno kodo",
      "timestamp": "Časovni žig",
      "userId": "ID uporabnika",
      "details": "Podrobnosti",
      "pinEntered": "Vnesen PIN",
      "digits": "{{count}} števk",
      "digits_one": "{{count}} števka",
      "digits_two": "{{count}} števki",
      "digits_few": "{{count}} števke",
      "note": "Opomba",
      "validPinRejected": "Veljaven PIN zavrnjen – zaklep sistema aktiven",
      "unknown": "Neznano",
      "pinFailures": "Napačni PIN-i",
      "episode": "obdobje {{number}}",
      "attemptSingular": "{{count}} poskusov",
      "attemptSingular_one": "{{count}} poskus",
      "attemptSingular_two": "{{count}} poskusa",
      "attemptSingular_few": "{{count}} poskusi",
      "attemptPlural": "{{count}} poskusov",
      "attemptPlural_one": "{{count}} poskus",
      "attemptPlural_two": "{{count}} poskusa",
      "attemptPlural_few": "{{count}} poskusi",
      "lockedDuration": "zaklenjeno {{duration}}",
      "noLockout": "brez zaklepa",
      "failedAttempts": "Neuspeli poskusi",
      "systemLocked": "Sistem zaklenjen",
      "duringLockout": "Med zaklepom",
      "correctPin": "Pravilen PIN",
      "accessRejected": "Dostop zavrnjen",
      "correctPinBadge": "PRAVILEN PIN"
    },
    "heatmap": {
      "noData": "Za toplotni zemljevid ni podatkov o senzorjih.",
      "activeSensors": "Aktivni senzorji",
      "events": "Dogodki",
      "anomalies": "Anomalije",
      "days": "{{count}} dni",
      "days_one": "{{count}} dan",
      "days_two": "{{count}} dneva",
      "days_few": "{{count}} dnevi",
      "sensor": "Senzor",
      "eventSingular": "{{count}} dogodkov",
      "eventSingular_one": "{{count}} dogodek",
      "eventSingular_two": "{{count}} dogodka",
      "eventSingular_few": "{{count}} dogodki",
      "eventPlural": "{{count}} dogodkov",
      "eventPlural_one": "{{count}} dogodek",
      "eventPlural_two": "{{count}} dogodka",
      "eventPlural_few": "{{count}} dogodki",
      "noEvents": "ni dogodkov",
      "anomaly": "Anomalija",
      "lastSeen": "Nazadnje videno",
      "avgInterval": "Povpr. interval",
      "samples": "Vzorci",
      "pattern": "Vzorec",
      "activeDays": "Aktivni dnevi",
      "totalEvents": "Skupaj dogodkov",
      "stateBreakdown": "Razčlenitev stanj",
      "lessThanOneDay": "< 1 dan",
      "avgDays": "{{count}} dni",
      "avgDays_one": "{{count}} dan",
      "avgDays_two": "{{count}} dneva",
      "avgDays_few": "{{count}} dnevi",
      "inRange": "{{count}} v obsegu",
      "inRange_one": "{{count}} v obsegu",
      "inRange_two": "{{count}} v obsegu",
      "inRange_few": "{{count}} v obsegu",
      "activeInRange": "Aktivni v obsegu",
      "trackedAnalytics": "Sledena analitika",
      "hiddenRows": "Skrite vrstice",
      "showAllAnalytics": "Pokaži vse vrstice analitike",
      "showAllAnalyticsHelp": "Vključi sledene vrstice analitike, tudi če senzor v izbranem obsegu ni imel dejavnosti.",
      "hide": "Skrij",
      "hideFromHeatmap": "Skrij iz toplotnega zemljevida",
      "noActivityInRange": "Noben senzor ni imel dejavnosti v izbranem obsegu {{days}} dni. Uporabite Pokaži vse vrstice analitike za pregled starejših sledenih senzorjev.",
      "status": {
        "current": "Trenutno",
        "inactive": "Neaktivno",
        "removed": "Odstranjeno",
        "history_only": "Samo zgodovina",
        "analytics_only": "Samo analitika",
        "hidden": "Skrito"
      }
    },
    "calendar": {
      "previousMonth": "Prejšnji mesec",
      "nextMonth": "Naslednji mesec",
      "close": "Zapri",
      "latest": "Najnovejše",
      "activeDaySingular": "{{count}} aktivnih dni ta mesec",
      "activeDaySingular_one": "{{count}} aktiven dan ta mesec",
      "activeDaySingular_two": "{{count}} aktivna dneva ta mesec",
      "activeDaySingular_few": "{{count}} aktivni dnevi ta mesec",
      "activeDayPlural": "{{count}} aktivnih dni ta mesec",
      "activeDayPlural_one": "{{count}} aktiven dan ta mesec",
      "activeDayPlural_two": "{{count}} aktivna dneva ta mesec",
      "activeDayPlural_few": "{{count}} aktivni dnevi ta mesec",
      "noActivityThisMonth": "Ta mesec brez dejavnosti",
      "jumpHere": "{{date}} – skoči sem",
      "weekdays": {
        "su": "Ne",
        "mo": "Po",
        "tu": "To",
        "we": "Sr",
        "th": "Če",
        "fr": "Pe",
        "sa": "So",
        "mon": "Pon",
        "tue": "Tor",
        "wed": "Sre",
        "thu": "Čet",
        "fri": "Pet",
        "sat": "Sob",
        "sun": "Ned"
      }
    },
    "replay": {
      "title": "Način ponovitve",
      "stop": "Ustavi",
      "noEvents": "Ni dogodkov za ponovitev."
    },
    "printDialog": {
      "title": "Natisni {{title}}",
      "description": "Pred pripravo predogleda tiskanja izberite dneve in vrste elementov, ki naj bodo vključeni.",
      "allDays": "Vsi dnevi",
      "latest7": "Zadnjih 7 dni",
      "latest30": "Zadnjih 30 dni",
      "clearDays": "Počisti dneve",
      "allTypes": "Vse: {{type}}",
      "clearTypes": "Počisti: {{type}}",
      "daysHelp": "Arhiv skrajšajte samo na datume, ki jih res želite na papirju.",
      "typesHelp": "Ohranite samo kategorije vrstic, ki so pomembne za to poročilo.",
      "noFilters": "Ta zavihek trenutno ne izpostavlja dodatnih filtrov tiskanja, zato bo natisnjen celoten pogled.",
      "cancel": "Prekliči",
      "print": "Natisni",
      "defaultRecentNote": "Privzeto zadnjih 7 dni, da predogled tiskanja ostane lahek. Preklopite na vse dni, kadar potrebujete celoten arhiv.",
      "allRowsSummary": "Vse vrstice trenutnega zavihka",
      "allDaysSummary": "vsi dnevi",
      "allTypesSummary": "vse vrste elementov",
      "unableToPrepare": "Filtrov tiskanja ni bilo mogoče pripraviti",
      "printFailed": "Tiskanje ni uspelo",
      "noDataForView": "Za ta pogled ni podatkov.",
      "documentTitle": "Zgodovina alarma – {{title}}",
      "eventLog": "Dnevnik dogodkov RUBISE Home Alarm",
      "printed": "Natisnjeno {{time}}",
      "rows": "Vrstic: {{count}}",
      "rows_one": "Vrstica: {{count}}",
      "rows_two": "Vrstici: {{count}}",
      "rows_few": "Vrstice: {{count}}",
      "footer": "Ustvarila plošča Zgodovina RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Časovnica",
      "alarms": "Alarmi",
      "sensors": "Senzorji",
      "users": "Uporabniki",
      "heatmap": "Toplotni zemljevid ({{days}} dni)",
      "days": "Dnevi",
      "itemTypes": "Vrste elementov",
      "timelineItemTypes": "Vrste elementov časovnice",
      "alarmItemTypes": "Vrste elementov alarma",
      "sensorEventTypes": "Vrste dogodkov senzorjev",
      "userActionTypes": "Vrste dejanj uporabnikov",
      "daysColumns": "Dnevi / stolpci",
      "sensorStatus": "Stanje senzorja",
      "triggerSummary": "Povzetek sprožitev",
      "anomalySensors": "Senzorji z anomalijo",
      "activeSensors": "Aktivni senzorji",
      "idleSensors": "Nedejavni senzorji",
      "statusAnomaly": "Anomalija",
      "statusActive": "Aktiven",
      "statusIdle": "Nedejaven"
    },
    "csv": {
      "ts": "Časovni žig",
      "type": "Vrsta",
      "title": "Naslov",
      "start": "Začetek",
      "mode": "Način",
      "initialSensor": "Začetni senzor",
      "eventTs": "Časovni žig dogodka",
      "eventSensor": "Senzor dogodka",
      "zone": "Cona",
      "context": "Kontekst",
      "day": "Dan",
      "sensorId": "ID senzorja",
      "sensorName": "Ime senzorja",
      "sensorType": "Vrsta senzorja",
      "event": "Dogodek",
      "state": "Stanje",
      "userId": "ID uporabnika",
      "userName": "Ime uporabnika",
      "action": "Dejanje",
      "result": "Rezultat",
      "details": "Podrobnosti",
      "time": "Čas",
      "sensor": "Senzor",
      "id": "ID",
      "total": "Skupaj",
      "lastSeen": "Nazadnje videno",
      "status": "Status"
    },
    "maintenance": {
      "title": "Vzdrževanje zgodovine",
      "description": "Počistite stare dejavnosti, upravljajte hrambo in obnovite nedavne spremembe vzdrževanja. Časovnica ostaja glavni pogled zgodovine.",
      "adminPin": "PIN skrbnika",
      "retention": {
        "title": "Pravilnik hrambe",
        "description": "Izberite, kako dolgo RUBISE hrani vidno zgodovino in posnetke za obnovitev. Hramba je zaklenjena na 30 dni ali več, razen varnostnih dogodkov, ki jih je mogoče hraniti za vedno z -1.",
        "security": "Dnevi hrambe varnostnih dogodkov",
        "foreverHint": "Uporabite -1, da varnostne dogodke hranite za vedno. Vsaka druga vrednost se ohrani na 30 dni ali več.",
        "sensorActivity": "Dnevi hrambe dejavnosti senzorjev",
        "heatmap": "Dnevi hrambe analitike toplotnega zemljevida",
        "recovery": "Dnevi obnovljivega izbrisa",
        "minimumHelp": "Najmanj 30 dni.",
        "recoveryHelp": "Najmanj 30 dni. Posnetki za obnovitev potečejo po tem pravilniku hrambe in se tu ne brišejo ročno.",
        "flushInterval": "Shrani zgodovino vsakih (sekund)",
        "flushIntervalHelp": "2–60 sekund; privzeto 10. Ob izpadu napajanja se lahko izgubi neshranjena informativna zgodovina. Varnostni števci in potrdila se shranijo takoj.",
        "mergeInterval": "Združi zgodovino vsakih (minut)",
        "mergeIntervalHelp": "1–1440 minut; privzeto 15. Shranjevanje dnevnika se med združevanjem nadaljuje.",
        "rfLearningHelp": "Ti intervali veljajo tudi za učenje RF. Hramba zgodovine ne izbriše podatkov učenja RF."
      },
      "counts": {
        "visibleEvents": "Vidni dogodki",
        "alarmTriggers": "Sprožitve alarma",
        "sensorActivity": "Dejavnost senzorjev",
        "sensorProfiles": "Profili senzorjev",
        "visible_events": "Vidni dogodki",
        "activity_days": "Dnevi dejavnosti",
        "activity_events": "Dogodki dejavnosti",
        "user_activity_days": "Dnevi dejavnosti uporabnikov",
        "user_events": "Dogodki uporabnikov",
        "alarm_triggers": "Sprožitve alarma",
        "alarm_trigger_events": "Dogodki sprožitev",
        "sensor_stats": "Profili senzorjev",
        "activity_sessions": "Seje dejavnosti",
        "heatmap_analytics": "Analitika toplotnega zemljevida",
        "security_events": "Varnostni dogodki",
        "internalDiagnostics": "Notranja diagnostika"
      },
      "scopes": {
        "sensorActivity": "Dejavnost senzorjev",
        "sensorActivityHelp": "Odstrani stare vrstice dejavnosti senzorjev iz Časovnice in Senzorjev.",
        "heatmapAnalytics": "Analitika toplotnega zemljevida",
        "heatmapAnalyticsHelp": "Odstrani staro analitiko profilov senzorjev iz toplotnega zemljevida.",
        "securityEvents": "Varnostni dogodki",
        "securityEventsHelp": "Vključuje sprožitve alarma in revizijske vrstice uporabnikov/skrbnikov. Uporabite samo za premišljeno vzdrževanje."
      },
      "cleanup": {
        "title": "Pomočnik za čiščenje",
        "description": "Pred čiščenjem si oglejte predogled starih zapisov. Pred odstranitvijo česar koli se ustvari posnetek za obnovitev.",
        "olderThan": "Odstrani zapise, starejše od (dni)",
        "securityWarning": "Varnostna zgodovina je občutljiva za revizijo. Vključite jo samo, kadar namerno želite počistiti stare zapise alarma in uporabnikov.",
        "confirmSecurity": "Razumem, da to čiščenje vključuje varnostne dogodke.",
        "olderThanHelp": "Najmanj 14 dni. Najprej si oglejte predogled, da potrdite, kaj natančno bo odstranjeno.",
        "fullWarning": "To čiščenje bi odstranilo vso trenutno vidno zgodovino. Uporabite samo, kadar namerno želite čiščenje, podobno izbrisu.",
        "confirmFull": "Razumem, da bo to čiščenje odstranilo vso trenutno vidno zgodovino."
      },
      "purge": {
        "title": "Obnovljiv izbris",
        "description": "Takoj počisti vidno zgodovino, posnetek za obnovitev pa ohrani za nastavljeno obdobje obnovitve.",
        "warning": "To takoj skrije trenutne podatke plošče Zgodovina. Posnetek za obnovitev se začasno ohrani, da ga lahko obnovite iz tega zavihka.",
        "confirm": "Razumem, da bo to zdaj počistilo vidno zgodovino.",
        "confirmHelp": "Posnetek za obnovitev ostane na voljo, dokler ga ne izteče pravilnik hrambe.",
        "quotaTitle": "Mesečna omejitev izbrisov",
        "quotaHelp": "Preostalo obnovljivih izbrisov za {{month}}: {{remaining}} od {{limit}}.",
        "quotaBlocked": "Mesečna omejitev obnovljivih izbrisov je dosežena. Novi posnetki izbrisov so blokirani do naslednjega meseca."
      },
      "preview": {
        "title": "Predogled",
        "cutoff": "Vplivalo bi na elementov: {{total}} za zapise, starejše od {{days}} dni.",
        "total": "Vplivalo bi na elementov: {{total}}."
      },
      "recovery": {
        "title": "Posnetki za obnovitev",
        "description": "Posnetki se ustvarijo pred obnovljivim izbrisom ali čiščenjem in samodejno potečejo.",
        "snapshotTitle": "Posnetek {{id}}",
        "created": "Ustvarjeno {{time}}",
        "expires": "Poteče {{time}}",
        "empty": "Posnetki za obnovitev niso na voljo.",
        "additiveHelp": "Obnovitev je dodajalna: obnovljene vrstice združi nazaj v trenutno zgodovino, ne da bi zamenjala novejše vnose.",
        "retentionManagedHelp": "Posnetke odstrani samo pravilnik hrambe, ne ta vmesnik za vzdrževanje."
      },
      "actions": {
        "saveSettings": "Shrani nastavitve hrambe",
        "previewCleanup": "Predogled čiščenja",
        "runCleanup": "Izvedi čiščenje",
        "previewPurge": "Predogled izbrisa",
        "purgeVisible": "Izbriši vidno zgodovino",
        "restoreMerge": "Obnovi z združitvijo",
        "restoreReplace": "Obnovi z zamenjavo",
        "deleteSnapshot": "Izbriši posnetek",
        "restoreSnapshot": "Obnovi posnetek"
      },
      "messages": {
        "settingsSaved": "Nastavitve zgodovine shranjene.",
        "purgeComplete": "Vidna zgodovina je bila izbrisana in obnovitev je na voljo.",
        "cleanupComplete": "Čiščenje zgodovine končano.",
        "restoreComplete": "Posnetek za obnovitev obnovljen.",
        "snapshotDeleted": "Posnetek za obnovitev izbrisan.",
        "heatmapSensorUnhidden": "Vrstica toplotnega zemljevida obnovljena."
      },
      "errors": {
        "noHass": "API Home Assistant ni pripravljen.",
        "loadFailed": "Podatkov o vzdrževanju zgodovine ni bilo mogoče naložiti.",
        "saveFailed": "Nastavitev zgodovine ni bilo mogoče shraniti.",
        "previewFailed": "Predogleda dejanja vzdrževanja ni bilo mogoče pripraviti.",
        "purgeFailed": "Vidne zgodovine ni bilo mogoče izbrisati.",
        "cleanupFailed": "Čiščenja ni bilo mogoče izvesti.",
        "restoreFailed": "Posnetka za obnovitev ni bilo mogoče obnoviti.",
        "deleteFailed": "Posnetka za obnovitev ni bilo mogoče izbrisati.",
        "heatmapDisplayFailed": "Nastavitev prikaza toplotnega zemljevida ni bilo mogoče posodobiti."
      },
      "adminPinAction": "PIN skrbnika za zaščitena dejanja",
      "adminPinActionHelp": "Zahtevan za shranjevanje nastavitev, izvedbo čiščenja, izbris vidne zgodovine ali obnovitev posnetkov. Dejanja predogleda PIN ne potrebujejo.",
      "pinRequired": "Za izvedbo tega zaščitenega dejanja vnesite PIN skrbnika.",
      "heatmapDisplay": {
        "title": "Prikaz toplotnega zemljevida",
        "description": "Upravljajte, katere vrstice analitike se prikažejo na toplotnem zemljevidu, ne da bi izbrisali zgodovino ali analitiko senzorjev.",
        "explanation": "Toplotni zemljevid zdaj privzeto prikazuje senzorje z dejavnostjo v izbranem obsegu. Skrite vrstice so skrite samo v prikazu; zgodovina alarma in analitika toplotnega zemljevida ostaneta na voljo, dokler ju ne odstrani čiščenje hrambe.",
        "analyticsRetentionHelp": "Hrambo analitike toplotnega zemljevida nadzira zgornji pravilnik hrambe in je neodvisna od obsega pogleda toplotnega zemljevida 7/14/30 dni.",
        "hiddenTitle": "Skrite vrstice toplotnega zemljevida",
        "hiddenEmpty": "Nobena vrstica toplotnega zemljevida ni skrita.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Pokaži"
      }
    },
    "appearancePreview": {
      "alarm": "Sprožitev alarma",
      "sensor": "Dejavnost senzorja",
      "user": "Dejanje uporabnika",
      "title": "Predogled videza"
    },
    "eventColorModes": {
      "themed": "Ujemaj z izbrano temo",
      "semantic": "Ohrani barve kategorij"
    },
    "appearance": "Videz",
    "themeFamily": "Barvna tema",
    "navigation": "Pogled zgodovine",
    "eventColors": "Barve dogodkov",
    "search": "Išči po zgodovini",
    "colorMode": "Svetli in temni način",
    "appearanceDescriptions": {
      "semantic": "Ohrani ločene barve alarma, senzorjev in uporabnikov, da so kategorije dogodkov takoj prepoznavne.",
      "themed": "Za poudarke dogodkov uporabi izbrano barvno temo, oznake, ikone in dostopno besedilo pa ohrani.",
      "family": "Spremeni površine plošče, obrobe, poudarke, grafikone in izbrane kontrolnike, ne da bi spremenil pomen dogodkov."
    },
    "searchPlaceholder": "Išči po imenih, dejanjih, senzorjih, načinih in rezultatih"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm sprožen",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm vklopljen",
      "message": "Način: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm vklopljen",
      "message": "Alarm je vklopljen: {{user_name}} · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm izklopljen",
      "message": "Sistem izklopljen"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm izklopljen",
      "message": "Alarm je izklopljen: {{user_name}}"
    },
    "failed_pin": {
      "title": "⚠️ Napačen poskus PIN",
      "message": "Možen nepooblaščen dostop"
    },
    "locked_out": {
      "title": "🔒 Sistem zaklenjen",
      "message": "Preveč poskusov. Zaklenjeno za {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Opozorilo SOS / Prisila",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor je tiho",
      "message": "{{sensor}} je neaktiven že {{days}} dni"
    },
    "sensor_alert": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor}} je zaznal dejavnost"
    },
    "sensor_alert_open": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor_name}} je bil odprt"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor_name}} je zaznal gibanje"
    },
    "sensor_alert_water": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor_name}} je zaznal vodo"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor_name}} je zaznal dim"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{{sensor_name}} je zaznal plin"
    },
    "sensor_alert_test": {
      "title": "🧪 Preizkusno opozorilo",
      "message": "Preizkus pravila {{rule_name}}. Alarm ni bil sprožen."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm je še vedno aktiven",
      "message": "Alarm je aktiven že {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Stopnjevanje alarma",
      "message": "Alarm je še vedno aktiven po {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Stopnjevanje SOS",
      "message": "Dogodek SOS / Prisila je še vedno aktiven po {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Stopnjevanje SOS",
      "message": "Dogodek SOS / Prisila je še vedno aktiven po {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm sprožen",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Nujni primer SOS aktiven",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Nujni primer SOS aktiven",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Izklop sprejet",
      "message": "Alarm je bil izklopljen z dejanjem v obvestilu."
    },
    "alarm_action_disarm_rejected": {
      "title": "Izklop zavrnjen",
      "message": "Alarma ni bilo mogoče izklopiti z dejanjem v obvestilu."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zaključen",
      "message": "Dogodek SOS je bil zaključen."
    },
    "sos_action_clear_rejected": {
      "title": "Zaključitev SOS zavrnjena",
      "message": "Dogodka SOS ni bilo mogoče zaključiti."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potrjen",
      "message": "Dogodek SOS je bil potrjen. Zaključite ga, ko je nujni primer rešen."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potrditev SOS zavrnjena",
      "message": "Dogodka SOS ni bilo mogoče potrditi."
    },
    "notification_action_expired": {
      "title": "Dejanje poteklo",
      "message": "To dejanje obvestila brez PIN je poteklo. Za trenutno stanje odprite RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Dejanje se ne uporablja več",
      "message": "To dejanje obvestila se ne ujema več s trenutnim stanjem alarma ali dogodka."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je še vedno sprožen",
      "message": "Alarm je sprožen že {{duration_text}}. Zadnji senzor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je še vedno sprožen",
      "message": "Alarm je sprožen že {{duration_text}}. Zadnji senzor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {{incident_id}} je aktiven že {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {{incident_id}} je aktiven že {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {{incident_id}} je aktiven že {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {{incident_id}} je aktiven že {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Zakasnitev vstopa začeta",
      "message": "{{sensor_name}} je bil odprt, stanje alarma: {{alarm_state_label}}. Izklopite v roku {{remaining_text}}, da preprečite alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Zakasnitev vstopa začeta",
      "message": "{{sensor_name}} je bil odprt, stanje alarma: {{alarm_state_label}}. Izklopite v roku {{remaining_text}}, da preprečite alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Izklopljeno med zakasnitvijo vstopa",
      "message": "Alarm je bil izklopljen med zakasnitvijo vstopa."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Izklop v zakasnitvi vstopa zavrnjen",
      "message": "Alarma med zakasnitvijo vstopa ni bilo mogoče izklopiti z dejanjem v obvestilu."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hitri vklop na voljo",
      "message": "{{departure_entity_name}} ni več doma. Tapnite za vklop alarma v načinu {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Vklopim alarm?",
      "message": "{{rule_name}} prosi za vklop alarma v načinu {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm vklopljen: {{mode_label}}",
      "message": "Alarm je bil ob {{time}} vklopljen zaradi odhoda telefona; odšli so: {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Zahteva za vklop ni bila uporabljena",
      "message": "Alarm je že vklopljen v načinu {{current_mode}}. Za zamenjavo načina ga izklopite in znova vklopite."
    },
    "phone_departure_arm_failed": {
      "title": "Vklop ob odhodu ni uspel",
      "message": "Po odhodu ni bilo mogoče zahtevati načina {{mode_label}}. Razlog: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Vklop ob odhodu preskočen",
      "message": "Profil {{profile_name}} ni zahteval vklopa. Razlog: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Zahteva za vklop ni bila uporabljena",
      "message": "Alarm je že vklopljen v načinu {{current_mode}}. Za zamenjavo načina ga izklopite in znova vklopite."
    },
    "sensor_battery_low": {
      "title": "🪫 Šibka baterija",
      "message": "Baterija senzorja {{sensor}} je šibka"
    },
    "sensor_offline": {
      "title": "📴 Senzor brez povezave",
      "message": "{{sensor}} je prenehal poročati"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaža senzorja",
      "message": "{{sensor}} poroča o sabotaži"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena utišana",
      "message": "Sirena je bila utišana. Alarm je še vedno sprožen."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena ni utišana",
      "message": "Sirene ni bilo mogoče utišati z dejanjem v obvestilu."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Vklopljeno z odprtimi senzorji",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Velikost kartice",
        "description": "Prilagodite velikost kartice alarma v Pregledu za nadzorne plošče, tablice ali stenske plošče.",
        "custom": "Velikost po meri",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Prikaz SOS / Prisila",
        "description": "Določite, kako Pametna kartica alarma prikazuje aktivne nujne dogodke. Tiha prisila ostane skrita, razen če jo izrecno omogočite.",
        "showSosIncidents": {
          "label": "Pokaži dogodke SOS",
          "description": "Na kartici pokaži vidne dogodke SOS ali glasne panike."
        },
        "showDuressIncidents": {
          "label": "Pokaži dogodke prisile",
          "description": "Na tej kartici pokaži dogodke tihe prisile. Za skupne ali javne nadzorne plošče pustite izklopljeno."
        },
        "showButton": {
          "label": "Pokaži vidni gumb SOS",
          "description": "Doda gumb SOS, ki ga je treba držati za potrditev. Privzeto je onemogočen, da se prepreči nenamerno paniko."
        },
        "holdSeconds": {
          "label": "Čas držanja gumba SOS",
          "description": "Kako dolgo je treba držati vidni gumb SOS, preden se prikaže potrditev."
        },
        "showAcknowledge": {
          "label": "Pokaži dejanje potrditve",
          "description": "Kartici dovoli potrditev aktivnih dogodkov, kadar to dovoljuje pravilnik zaledja."
        },
        "showClear": {
          "label": "Pokaži dejanje zaključitve",
          "description": "Kartici dovoli zaključitev aktivnih dogodkov, kadar to dovoljuje pravilnik zaledja."
        }
      }
    },
    "editor": {
      "size": "Velikost kartice",
      "custom": "Po meri",
      "customSize": "Velikost po meri",
      "theme": "Tema",
      "matchThemeElements": "Prilagodi kontrolnike temi",
      "themeGlow": "Sij teme",
      "everyday": "Vsakdanje",
      "appearance": "Videz",
      "changed": "Spremenjeno",
      "showHeaderIcon": "Pokaži ikono glave",
      "pinTakeoverEnabled": "Zaslon za potrditev PIN",
      "pinTakeoverTimeout": "Časovna omejitev potrditve PIN",
      "keypadButtonSize": "Velikost tipk tipkovnice",
      "keypadDensity": "Razmik tipkovnice",
      "advancedKeypad": "Možnosti tipkovnice",
      "keypadMode": "Vedenje tipkovnice",
      "activeSensorLimit": "Prikazani aktivni senzorji",
      "recentActivityLimit": "Prikazana nedavna dejavnost",
      "general": "Splošno",
      "entity": "Entiteta",
      "name": "Ime",
      "content": "Vsebina",
      "keypadPin": "Tipkovnica in PIN",
      "feedback": "Povratna informacija"
    },
    "keypad": {
      "size": {
        "auto": "Samodejno",
        "small": "Majhna",
        "medium": "Srednja",
        "large": "Velika",
        "xl": "Zelo velika",
        "custom": "Po meri"
      },
      "density": {
        "compact": "Zgoščeno",
        "balanced": "Uravnoteženo",
        "comfortable": "Udobno"
      }
    },
    "takeover": {
      "title": "Potrdi ukaz",
      "prompt": "Za potrditev dejanja {{action}} vnesite veljaven PIN.",
      "cancel": "Prekliči",
      "ok": "V redu",
      "timeout": "Preklic čez {{seconds}} s",
      "accepted": "Ukaz sprejet",
      "cancelled": "Vnos PIN preklican",
      "expired": "Vnos PIN je potekel",
      "invalidPin": "Neveljaven PIN",
      "lockedOut": "Zaklenjeno",
      "commandRejected": "Ukaz zavrnjen"
    },
    "layouts": {
      "monitorLabel": "Nadzor senzorjev",
      "recentCount": "Nedavnih: {{count}}",
      "recentCount_one": "Nedaven: {{count}}",
      "recentCount_two": "Nedavna: {{count}}",
      "recentCount_few": "Nedavni: {{count}}"
    },
    "sos": {
      "title": "Dogodek SOS je aktiven",
      "duressTitle": "Nujni dogodek je aktiven",
      "active": "Aktivno",
      "acknowledged": "Potrjeno",
      "activeFor": "aktivno že {{time}}",
      "source": "Vir: {{source}}",
      "acknowledge": "Potrdi",
      "acknowledgeWithPin": "Potrdi s PIN",
      "clear": "Zaključi",
      "clearWithPin": "Zaključi s PIN",
      "acknowledgeCommand": "Potrdi dogodek SOS",
      "clearCommand": "Zaključi dogodek SOS",
      "noActiveIncident": "Ni aktivnega dogodka SOS",
      "button": "SOS",
      "buttonAria": "Držite za začetek nujnega primera SOS",
      "buttonHold": "Držite {{seconds}} s",
      "behaviors": {
        "silent_duress": "Tiha prisila",
        "silent_disarm": "Tiha prisila",
        "loud_panic": "Glasna panika",
        "incident_only": "Samo dogodek",
        "trigger_alarm": "Sproži alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Zadnja dejavnost:",
      "lastActivityShortLabel": "Zadnje:"
    },
    "more": {
      "showAll": "Pokaži vse",
      "back": "Nazaj",
      "close": "Zapri",
      "recentActivityTitle": "Nedavna dejavnost",
      "activeSensorsTitle": "Aktivni senzorji",
      "count": "Elementov: {{count}}",
      "count_one": "Element: {{count}}",
      "count_two": "Elementa: {{count}}",
      "count_few": "Elementi: {{count}}"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Čas dejavnosti",
        "elapsed": "Pred kolikšnim časom",
        "clock": "Ura",
        "both": "Oboje"
      },
      "moreViewMode": {
        "label": "Pogled več podrobnosti",
        "takeover": "Zaslon kartice",
        "dialog": "Pojavno okno"
      },
      "iconUrl": {
        "label": "URL poljubne ikone",
        "description": "Neobvezen URL slike. Če ni na voljo, se uporabi znak RUBISE."
      },
      "hiddenAction": {
        "title": "Skrito dejanje",
        "enabled": "Omogoči skrito dejanje",
        "description": "Neobvezna skrita kretnja za nujna dejanja/SOS brez vidnega gumba SOS.",
        "gesture": "Kretnja",
        "gestures": {
          "disabled": "Onemogočeno",
          "cornerTopLeft": "Dolg pritisk na zgornji levi kot",
          "cornerTopRight": "Dolg pritisk na zgornji desni kot",
          "cornerBottomLeft": "Dolg pritisk na spodnji levi kot",
          "cornerBottomRight": "Dolg pritisk na spodnji desni kot",
          "holdDisarm": "Dolg pritisk na Izklopi",
          "holdPinButton": "Dolg pritisk na tipko tipkovnice"
        },
        "holdSeconds": "Trajanje pritiska",
        "pinButton": "Tipka tipkovnice",
        "confirm": "Zahtevaj potrditev",
        "disarmWarning": "Če Izklopi odpre potrditev s PIN, kot rezervo nastavite kretnjo s tipko tipkovnice."
      }
    },
    "hiddenAction": {
      "ready": "Dejanje pripravljeno",
      "confirm": "Potrdi",
      "cancel": "Prekliči",
      "sent": "Dejanje poslano",
      "failed": "Dejanje ni uspelo",
      "prompt": "Potrdite to dejanje ali prekličite."
    },
    "credentialAuth": {
      "ready": "{{user}} je overjen",
      "nextAction": "Naslednje dovoljeno dejanje vklopa ali izklopa bo uporabilo to poverilnico."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Pametna kartica RUBISE Home Alarm",
      "description": "Registrirajte vir kartice RUBISE po meri, nato znova zaženite ali znova naložite Home Assistant, preden kartico dodate na nadzorno ploščo.",
      "resource": {
        "title": "Vir kartice",
        "register": "Registriraj vir pametne kartice",
        "check": "Preveri vir",
        "installed": "Nameščeno",
        "missing": "Manjka",
        "reloadRequired": "Registrirano",
        "manualRequired": "Potrebna je ročna nastavitev",
        "unknown": "Neznano",
        "registered": "Registrirano",
        "refreshNotice": "Vir je registriran. Pred dodajanjem kartice RUBISE v urejevalniku nadzorne plošče znova zaženite ali znova naložite Home Assistant.",
        "reloadNotice": "Pred dodajanjem kartice RUBISE v urejevalniku nadzorne plošče znova zaženite ali znova naložite Home Assistant.",
        "refreshHelp": "Če se kartica ne prikaže v izbirniku kartic, znova zaženite ali znova naložite Home Assistant in nato znova odprite urejevalnik nadzorne plošče.",
        "refreshButton": "Znova naloži Home Assistant",
        "refreshConfirm": "Naj zdaj znova naložim Home Assistant? Neshranjene spremembe nadzorne plošče se lahko izgubijo."
      },
      "suggestions": {
        "title": "Predlogi za nastavitev",
        "expert": {
          "title": "Strokovnjak",
          "description": "Registrirajte vir kartice in nato kartico ročno dodajte na katero koli nadzorno ploščo."
        },
        "recommended": {
          "title": "Priporočeno",
          "description": "Pametno kartico RUBISE uporabite kot glavno kartico alarma. Po registraciji vira jo ročno dodajte v Pregled. Privzeto kartico alarma Home Assistant lahko sami odstranite ali skrijete, če želite le eno vidno kartico."
        },
        "compatibility": {
          "title": "Združljivost",
          "description": "Uporabite obe kartici. Privzeto kartico alarma Home Assistant pustite vidno in poleg nje dodajte pametno kartico RUBISE."
        }
      },
      "manual": {
        "title": "Ročna nastavitev kartice",
        "subtitle": "URL vira in primer YAML za napredno/ročno nastavitev.",
        "resourceUrl": "URL vira",
        "resourceType": "Vrsta vira",
        "module": "Modul JavaScript",
        "cardYaml": "YAML kartice",
        "copyResource": "Kopiraj URL vira",
        "copyYaml": "Kopiraj YAML kartice",
        "copied": "Kopirano"
      }
    },
    "header": {
      "title": "Kartica alarma",
      "description": "Registrirajte vir kartice RUBISE, znova zaženite ali znova naložite Home Assistant, nato dodajte in nastavite vsako kartico RUBISE v urejevalniku kartic nadzorne plošče.",
      "guidance": "Vsaka kartica na nadzorni plošči ima lahko svojo postavitev, velikost, temo, vedenje tipkovnice in prikaz senzorjev. Nastavitve posamezne kartice imajo prednost."
    }
  },
  "notificationsHelp": {
    "tab": "Pomoč",
    "copy": "Kopiraj",
    "sections": {
      "rules": "Pravila",
      "groups": "Skupine",
      "general": "Splošno",
      "devices": "Naprave",
      "escalation": "Stopnjevanje",
      "quickSetup": "Celotna nastavitev",
      "editor": "Urejevalnik sporočil",
      "testing": "Kontrolni seznam preizkusa",
      "troubleshooting": "Odpravljanje težav",
      "history": "Zgodovina obvestil",
      "security": "Zasebnost in varnost",
      "overview": "Kako delujejo obvestila",
      "actionable": "Obvestila z dejanji",
      "reminders": "Opomniki o še vedno sprožen alarm",
      "transports": "Vrste ciljev in združljivost"
    },
    "copied": "Kopirano",
    "historyResults": {
      "failed": {
        "title": "Ni uspelo",
        "description": "RUBISE je poskusil zahtevo, vendar ni uspela ali je potekla. Pojasnilo je počiščeno."
      },
      "skipped": {
        "title": "Preskočeno",
        "description": "RUBISE tega cilja namerno ni oddal, ker je bil onemogočen, prazen, filtriran, odstranjen kot dvojnik ali nadomeščen."
      },
      "pending": {
        "title": "Čaka",
        "description": "Zahteva se je začela, vendar še nima končnega izida storitve."
      },
      "accepted": {
        "title": "Sprejeto",
        "description": "Home Assistant je dokončal klic storitve notify. To ne dokazuje prikaza na telefonu ali branja človeka."
      },
      "interrupted": {
        "title": "Prekinjeno",
        "description": "RUBISE se je znova zagnal ali znova naložil, preden je bil izid znan."
      }
    },
    "content": {
      "escalationEventTitle": "Dogodek Home Assistant",
      "placeholderTitle": "Označevalci mest",
      "groupsPurposeTitle": "Zakaj uporabljati skupine",
      "ruleSeverityTitle": "Resnost dogodka",
      "timerModeTitle": "Opomnik s časovnikom",
      "alarmEscalationTitle": "Stopnjevanje alarma",
      "severityTitle": "Vedenje resnosti",
      "escalationTargetsTitle": "Dodatni cilji",
      "actionableOptionalTitle": "Neobvezno po zasnovi",
      "compatibilityTitle": "Način združljivosti",
      "languageTemplatesTitle": "Predloge po jezikih",
      "rulesPurposeTitle": "Pravila usmerjanja dogodkov",
      "generalEnableTitle": "Omogoči obvestila",
      "groupResolutionTitle": "Razširitev po napravah",
      "activityGatedTitle": "Zahtevaj novo dejavnost",
      "replaceIncidentTitle": "Zamenjaj po dogodku",
      "deviceLanguageTitle": "Jezik obvestil",
      "platformTitle": "Zmožnosti platforme",
      "sosActionsTitle": "Dejanja dogodka SOS",
      "currentRegistryTitle": "Trenutni register dogodkov",
      "noPinActionsTitle": "Dejanja brez PIN",
      "validationTitle": "Predogled in preverjanje",
      "historyRetentionTitle": "Hramba in čiščenje",
      "generalShortcutsTitle": "Bližnjice konfiguracije",
      "writingTitle": "Pisanje uporabnih sporočil",
      "emptyGroupTitle": "Prazne ali onemogočene skupine",
      "reminderRepeatTitle": "Ponavljanje in največ ponovitev",
      "defaultModeTitle": "Privzeti način obvestil",
      "deliveryOrderTitle": "Vrstni red razreševanja vedenja",
      "deviceTemplatesTitle": "Predloge za posamezne naprave",
      "sharedEngineTitle": "En skupen mehanizem dostave",
      "volumeOverrideTitle": "Glasnost in preglasitev naprave",
      "reminderEscalationTitle": "Opomnik proti stopnjevanju",
      "sosEscalationTitle": "Stopnjevanje SOS in prisile",
      "editorDeliveryTitle": "Preglasitev vedenja dostave",
      "historyGroupsTitle": "Skupine in razrešene naprave",
      "historyDismissedTitle": "Dogodka prejeto in počiščeno",
      "historyPrivacyTitle": "Predogled sporočil in zasebnost",
      "earlyActivityTitle": "Dejavnost pred intervalom",
      "disarmActionTitle": "Izklop in preverjanje PIN",
      "receiptTitle": "Pravilnik potrdil o prejemu Companion",
      "ruleTemplateDifferenceTitle": "Pravila usmerjanja proti predlogam",
      "durableActionsTitle": "Trajna dejanja, zaščitena s PIN",
      "deliveryKeysTitle": "Razpoložljivi ključi vedenja dostave",
      "ruleTargetsTitle": "Cilji in zaščita pred podvajanjem",
      "deviceIdentityTitle": "Identiteta cilja in transport",
      "editorReceiptTitle": "Preglasitev pravilnika o potrdilih",
      "groupHistoryTitle": "Zgodovina po spremembah konfiguracije",
      "receiptKeysTitle": "Razpoložljivi ključi pravilnika o potrdilih o prejemu",
      "historyReceiptsTitle": "Sprejem storitve proti potrdilu o prejemu",
      "deviceLanguageBody": "Vsaka naprava lahko prejema svoj jezik, neodvisno od jezika plošče.",
      "compatibilityBody": "Sporočila življenjskega cikla pošiljajte ločeno za naprave z omejeno podporo zamenjave.",
      "groupsPurposeBody": "Skupine zagotavljajo ponovno uporabne nabore prejemnikov, kot so skrbniki ali nujni stiki.",
      "historyGroupsBody": "Pošiljanje skupini ustvari en zapis na razrešeno napravo in ohrani prvotno pot.",
      "escalationTargetsBody": "Cilji stopnjevanja so obveščeni po zakasnitvi in ne nadomestijo takojšnjih ciljev dogodka.",
      "openRubiseBody": "Odpri RUBISE se pomakne na ustrezno ploščo. Sam ne spremeni stanja alarma ali dogodka.",
      "activityGatedBody": "Opomnik se pošlje šele po ustrezni novi dejavnosti senzorja, medtem ko alarm ostaja sprožen.",
      "ruleSeverityBody": "Resnost vpliva na vedenje naprave, razen če obstaja natančnejša preglasitev dogodka ali Urejevalnika sporočil.",
      "actionableOptionalBody": "Obvestilo lahko ostane zgolj informativno. Dejanja omogočite samo tam, kjer je oddaljeno upravljanje primerno.",
      "templateFallbackDiagram": "preglasitev naprave\n  -> preglasitev dogodka za jezik\n  -> osnovna predloga dogodka\n  -> varna vgrajena rezerva",
      "escalationEventBody": "Neobvezen dogodek napredni avtomatizaciji omogoči odziv. Uporabite stabilno ime in se izogibajte skrivnostim v vsebinah.",
      "sosActionsBody": "Dejanja potrditve ali zaključitve SOS uporabljajo pravilnik nadzora dogodka in nastavljeno pot odobritve.",
      "clearReplaceBody": "Pred pošiljanjem novejše stopnje počisti prejšnji prikaz, ne da bi razveljavil trajna dejanja ali zgodovino.",
      "deviceTemplatesBody": "Preglasitev naprave lahko specializira eno končno točko. Preglasitve naj bodo redke, da skupno besedilo ostane vzdrževano.",
      "ruleTemplateDifferenceBody": "Pravila odgovorijo, kdo dogodek prejme. Urejevalnik sporočil odgovori, kaj vidijo, in lahko preglasi vedenje dostave.",
      "rulesPurposeBody": "Pravila določajo, katere naprave ali skupine prejmejo posamezen strukturiran dogodek. Ne ujemajo se z upodobljenimi naslovi sporočil.",
      "disarmActionBody": "Izklop, zaščiten s PIN, odpre varen potek RUBISE. PIN-i se nikoli ne hranijo v predlogah ali Zgodovini obvestil.",
      "validationBody": "Predogled si oglejte za vsak jezik in preizkusite predvideno napravo, dolga imena, oznake dejanj, resnost, vedenje in potrdila.",
      "historyRetentionBody": "Čiščenje odstrani samo zapise dostave obvestil, ne pa Zgodovine alarma, zgodovine SOS, konfiguracije ali dogodkov.",
      "noPinActionsBody": "Dejanja brez PIN zahtevajo izrecno nastavitev in omejen obseg; ne smejo postati ponovno uporabni stalni kontrolniki.",
      "replaceIncidentBody": "Višja stopnja življenjskega cikla lahko vizualno zamenja prejšnjo stopnjo. Alarm sprožen mora ostati novejši od Zakasnitve vstopa.",
      "escalationSafety": "Stopnjevanje lahko obvesti dodatne osebe ali razkrije stanje SOS. Preizkusite zakasnitve, omejitve ponavljanja, prejemnike in poslušalce.",
      "historyDismissedBody": "Podprti časovni žigi prejeto in počiščeno so dokaz interakcije z napravo. Počiščeno lahko pomeni opustitev ali zamenjavo.",
      "groupHistoryBody": "Zgodovina v obdobju hrambe hrani varne posnetke imen ciljev in skupin, ne da bi hranila poverilnice storitev.",
      "placeholderBody": "Uporabite samo označevalce mest, navedene za dogodek. Preizkusite manjkajoč neobvezen kontekst, namesto da bi tiho vstavili nepovezane podatke.",
      "quickSetupIntro": "Te korake izvedite po vrstnem redu za predvidljivo prvo nastavitev. Pred dodajanjem stopnjevanja ali preglasitev naprav preizkusite vsako plast.",
      "alarmEscalationBody": "Nastavite zakasnitev, resnost, dodatne cilje, neobvezen dogodek, interval ponavljanja in največje število ponovitev za nerešene alarme.",
      "sosEscalationBody": "Stopnjevanje SOS je neodvisno. Tiha prisila lahko razkrije stanje nujnega primera, zato izberite zaupanja vredne cilje in preizkusite potek.",
      "editorDeliveryBody": "Podeduj ohrani običajno vedenje. Izrecno Tiho, Vibriranje ali Zvok preglasi predlogo dogodka in se zabeleži v zgodovini.",
      "escalationIntro": "Stopnjevanje se izvede samo, če alarm ali dogodek SOS po svoji zakasnitvi ostane nerešen. Takojšnji cilji so obveščeni prvi.",
      "testingIntro": "Preizkušajte od preproste dostave do vedenja življenjskega cikla. Osnovni preizkus ne dokazuje usmerjanja alarma, preglasitev, dejanj ali potrdil.",
      "emptyGroupBody": "Skupina brez omogočenih ciljev ne more dostavljati. RUBISE zabeleži varen rezultat preskočeno in ne izmisli nadomestnega prejemnika.",
      "historyIntro": "Zgodovina obvestil je kratkoročni operativni zapis, ki pojasnjuje, zakaj je RUBISE izbral cilj in kaj je lahko preveril.",
      "deviceIdentityBody": "Izberite natančen odkrit cilj ali identifikator končne točke. Prijazno ime RUBISE je samo oznaka; dostava uporablja shranjeno vrsto cilja in identifikator transporta.",
      "severityBody": "Informacija, Opozorilo, Kritično in Nujno se lahko razrešijo v tiho, vibriranje ali zvok. Izrecne preglasitve Urejevalnika sporočil imajo prednost.",
      "generalShortcutsBody": "Z bližnjicami v Splošno preskočite neposredno na sorodne nastavitve. Preklapljanje med zavihki ohrani osnutke vrednosti, ki jih Obvestila že hranijo.",
      "reminderRepeatBody": "Časovni razmik ponavljanja nadzira poznejše opomnike. Omejitev omeji pošiljanja; nič lahko traja do razrešitve, kjer vmesnik to vedenje navede.",
      "actionableIntro": "Obvestila z dejanji dodajo ukaze, kot sta Izklopi ali Odpri RUBISE. Zahteve še vedno gredo skozi odobritev RUBISE in preverjanje stanja.",
      "timerModeBody": "Ko nova dejavnost ni zahtevana, opominja v nastavljenem intervalu. Poudarek sporočila ostane na tem, kako dolgo je alarm sprožen.",
      "actionSecurityWarning": "Obvestila z dejanji obravnavajte kot daljince. Dajte prednost zaščiti s PIN, zaupanja vrednim napravam in najmanj zmogljivemu potrebnemu naboru dejanj.",
      "languageTemplatesBody": "Urejajte en dogodek in jezik naenkrat. Jezik naprave izbere upodobljeni katalog, manjkajoče besedilo po meri pa sledi verigi rezerv.",
      "reminderEscalationBody": "Opomniki obveščajo trenutne prejemnike. Stopnjevanje lahko po nadaljnji zakasnitvi stopi v stik z dodatnimi prejemniki ali sproži dogodek avtomatizacije.",
      "writingBody": "Začnite z dejstvom o življenjskem ciklu, nato vir in čas. Pri opomnikih je trajanje alarma glavno, dejavnost senzorjev pa podporni kontekst.",
      "historyReceiptsBody": "Sprejeto pomeni, da je Home Assistant dokončal klic storitve. Potrjeno prek Companion pomeni, da je prispel korelacijski dogodek aplikacije. Nobeno ne dokazuje, da je človek sporočilo prebral.",
      "platformBody": "Android in iOS se razlikujeta po kanalih, zamenjavi, potrdilih in dejanjih. RUBISE uporablja podprta varna polja, hkrati pa usmerjanje ohranja dosledno.",
      "editorIntro": "Urejevalnik sporočil prilagodi naslove, telesa, vedenje, pravilnik o potrdilih in dejanja registriranih dogodkov, ne da bi spremenil pravila usmerjanja.",
      "earlyActivityBody": "Dejavnost je lahko opažena, preden je opomnik na vrsti. Mehanizem počaka na nastavljena časovna vrata in ne pošilja nenadzorovanih dvojnikov.",
      "editorReceiptBody": "Podeduj uporabi pravilnik naprave. Zahtevaj potrdilo od podprtih aplikacij Companion zahteva korelacijske dogodke. Ni zahtevano se izogne čakanju.",
      "globalDisableWarning": "Onemogočenje obvestil lahko odstrani oddaljene poti opozarjanja in nadzora. Pred zanašanjem na to nastavitev samostojno preverite lokalne sirene in plošče.",
      "overrideWarning": "Preglasitev zvoka ali glasnosti lahko obide običajna pričakovanja glede glasnosti ali fokusa telefona. Pridržite jo za premišljene nujne poti in preizkusite vsako napravo.",
      "durableActionsBody": "Novejše obvestilo ali vizualna zamenjava ne razveljavi starejšega dejanja, zaščitenega s PIN. Rezultat določita veljaven PIN in trenutno stanje.",
      "volumeOverrideBody": "Vsebine preglasitve platforme lahko za izbrano resnost obidejo običajno zvočno vedenje telefona. Podpora se razlikuje glede na operacijski sistem in različico aplikacije.",
      "securityIntro": "Obvestila lahko razkrijejo stanje gospodinjstva in omogočajo oddaljeno upravljanje. Za prejemnike, dejanja, predoglede in nujne preglasitve uporabite načelo najmanjših pravic.",
      "historyPrivacyBody": "Shranjevanje predogleda je privzeto izklopljeno. PIN-ov, žetonov dejanj, poverilnic, ID-jev značk, koordinat, skrivnosti storitev in neobdelanih vsebin ne smete nikoli shraniti.",
      "deliveryOrderBody": "RUBISE najprej razreši izrecno preglasitev Urejevalnika sporočil, nato pravilnik dogodka in toka alarma, nato vedenje resnosti in nazadnje privzeto vrednost naprave.",
      "remindersIntro": "Opomniki o še vedno sprožen alarm poročajo, da alarm ostaja sprožen. So ločeni od začetnega obvestila Alarm sprožen in opozoril samo senzorjev.",
      "ruleTargetsBody": "Izberite samo prejemnike, ki dogodek potrebujejo. Neposredne naprave in skupine se lahko razrešijo na isto končno točko; usmerjanje uporablja zaščito pred podvajanjem na dogodek in cilj.",
      "groupResolutionBody": "Ob pošiljanju se skupina razširi na omogočene naprave. Vsak cilj prejme svoj jezik, vedenje, klic storitve in zapis zgodovine, pri tem pa se ohrani pot skupine.",
      "defaultModeBody": "Dogodki sprožitve alarma in dogodki brez natančnejšega vedenja uporabljajo privzeto vrednost naprave. Oznake resnosti razvrščajo druge dogodke in ne nadomestijo privzete vrednosti toka alarma.",
      "currentRegistryBody": "Delujoči sistem poroča o {{count}} registriranih definicijah dogodkov obvestil. Tehnični ID-ji so prikazani za avtomatizacijo in odpravljanje težav; običajna sporočila uporabljajo prevedene oznake.",
      "currentRegistryBody_one": "Delujoči sistem poroča o {{count}} registrirani definiciji dogodka obvestil. Tehnični ID-ji so prikazani za avtomatizacijo in odpravljanje težav; običajna sporočila uporabljajo prevedene oznake.",
      "currentRegistryBody_two": "Delujoči sistem poroča o {{count}} registriranih definicijah dogodkov obvestil. Tehnični ID-ji so prikazani za avtomatizacijo in odpravljanje težav; običajna sporočila uporabljajo prevedene oznake.",
      "currentRegistryBody_few": "Delujoči sistem poroča o {{count}} registriranih definicijah dogodkov obvestil. Tehnični ID-ji so prikazani za avtomatizacijo in odpravljanje težav; običajna sporočila uporabljajo prevedene oznake.",
      "receiptBody": "Sprejem v Home Assistant dokazuje samo, da je klic notify končan. Podprte aplikacije Companion lahko pozneje oddajo dogodka prejeto ali počiščeno. To so signali aplikacije, ne dokaz, da je oseba sporočilo prebrala.",
      "devicesIntro": "Naprava za obvestila je cilj RUBISE, ki ga podpira tipiziran transport Home Assistant. Jezik, privzeto vedenje, vedenje resnosti, pravilnik o potrdilih, metapodatke platforme in zmožnosti hrani neodvisno od svoje prijazne oznake.",
      "entryTriggeredBoundary": "Zakasnitev vstopa je samo opozorilo pred sprožitvijo. Če alarm preide v stanje Sprožen, RUBISE neodvisno ustvari in usmeri Alarm sprožen. Zakasnitev vstopa ga nikoli ne sme zadušiti ali nadomestiti.",
      "generalEnableBody": "Globalno stikalo nadzira pošiljanje obvestil RUBISE. Če ga izklopite, se običajna pošiljanja ustavijo, vendar se ne spremenijo stanje alarma, dogodki, pravila, zapisi naprav ali obvestila Home Assistant, ustvarjena drugje.",
      "overviewIntro": "RUBISE ustvari strukturiran dogodek, razreši pravila in cilje, prikaže pravilen jezik in predlogo, uporabi vedenje dostave, prosi Home Assistant, naj pokliče vsako storitev notify, in zabeleži en rezultat dostave na razrešeno napravo.",
      "pipelineDiagram": "Dogodek RUBISE\n  -> konfiguracija dogodka in pravila usmerjanja\n  -> razreševanje skupin in naprav\n  -> jezik in predloga sporočila\n  -> resnost in vedenje dostave\n  -> storitev notify Home Assistant\n  -> neobvezno potrdilo o prejemu Companion\n  -> Zgodovina obvestil",
      "sharedEngineBody": "Življenjski cikel alarma, SOS, Opozorila senzorjev, opomniki, stopnjevanje, začasni dostop, odhod telefona, sistemska sporočila in preizkusna pošiljanja uporabljajo isti model naprave, skupine, vedenja, jezika in zgodovine. Neuspeh zapisa v zgodovino nikoli ne sme blokirati obvestila o alarmu ali SOS.",
      "openRubiseTitle": "Odpri RUBISE",
      "clearReplaceTitle": "Počisti, nato zamenjaj",
      "mobileAppTransportTitle": "Mobilna aplikacija",
      "html5TransportTitle": "Potisna obvestila brskalnika (HTML5)",
      "notifyEntityTransportTitle": "Entiteta notify",
      "legacyTransportTitle": "Starejša storitev notify",
      "eventOutputTransportTitle": "Izhod dogodkov",
      "transportDiscoveryTitle": "Odkrivanje in lastništvo",
      "transportReceiptTitle": "Omejitve sprejema in potrdil",
      "legacyTransportBody": "Pokliče izrecno nastavljeno storitev notify za integracije, ki ne izpostavljajo entitete notify. To ohrani združljivost, vendar možnosti, specifične za storitev, ne veljajo za prenosljive zmožnosti.",
      "transportsIntro": "RUBISE več transportov obvestil Home Assistant normalizira v en model usmerjanja. Vrsta cilja določa, katere funkcije dostave so na voljo; nepodprte funkcije so izpuščene in ne ugibane.",
      "capabilityNegotiationTitle": "Dostava, ki upošteva zmožnosti",
      "mobileAppTransportBody": "Pokliče storitev notify.mobile_app_*, ki jo ima registracija aplikacije Companion. To je najbogatejša vrsta cilja in lahko podpira gumbe z dejanji, možnosti dostave za Android ali iOS, vedenje zamenjave in dogodke potrdil Companion.",
      "transportDiscoveryBody": "Odkrivanje uporablja register Home Assistant in metapodatke storitev, kjer so na voljo. Dvoumne kandidate preglejte ročno; RUBISE ne sme dodeljevati lastništva z mehkim ujemanjem imen ali tiho preusmeriti cilja na drugo napravo v gospodinjstvu.",
      "notifyEntityTransportBody": "Pokliče odkrito entiteto notify.* prek podprtega dejanja notify Home Assistant. Zmožnosti so odvisne od integracije, ki entiteto upravlja, zato RUBISE pošlje prenosljivo ovojnico naslova in sporočila, razen če je deklarirana bogatejša podpora.",
      "html5TransportBody": "Uporablja potisna obvestila HTML5 Home Assistant za registrirane brskalnike. Na dostavo vplivajo dovoljenja brskalnika, omejitve v ozadju in zdravje naročnine. Če registracija poteče, brskalnik znova registrirajte, znova naložite HTML5 Push Notifications, znova preverite in shranjeno končno točko zamenjajte, ko se pojavi nova. RUBISE ohrani stabilen cilj in njegove poti. Dejanja samo za mobilne naprave, kanali platforme in potrditev prejema Companion se ne predpostavljajo.",
      "capabilityNegotiationBody": "Dejanja, zahteve za potrdila, preglasitve zvoka, vsebine platforme in metapodatki zamenjave se uporabijo samo, če cilj deklarira podporo. Jezik, predloge, skupine, pravila in Zgodovina ostanejo skupni vsem vrstam ciljev.",
      "eventOutputTransportBody": "Sproži dogodek Home Assistant z omejeno, različicirano ovojnico obvestila. Namenjen je avtomatizacijam in mostovom združljivosti, ne kot dokaz dostave na napravo. Neposredni in skupni načini dogodkov ter standardne ali minimalne prednastavitve nadzirajo usmerjanje in podrobnost.",
      "eventOutputPrivacyHelp": "Izhodi dogodkov lahko avtomatizacijam izpostavijo upodobljeno obvestilo in kontekst alarma. Kjer je mogoče, uporabite minimalen izhod, preverite različico sheme in posredujte samo zahtevana polja. RUBISE v kanonično ovojnico nikoli ne vključi PIN-ov, žetonov dejanj, skrivnosti poverilnic ali neobdelanih koordinat lokacije.",
      "transportReceiptBody": "Sprejeto pomeni, da je Home Assistant dokončal klic storitve ali dejanja. Podprti cilji Companion lahko pozneje potrdijo prejem v aplikaciji, podprti brskalniki HTML5 pa lahko oddajo povratne klice prejeto, kliknjeno ali zaprto. Druge entitete notify, starejše storitve in izhodi dogodkov morda nimajo primerljivega potrdila na strani naprave, zato Zgodovina ne sme trditi, da so bili dostavljeni ali prebrani."
    },
    "context": {
      "open": "Odpri pomoč: {{section}}",
      "description": "Potrebujete navodila za ta razdelek? Odprite ustrezno temo, ne da bi zapustili Obvestila."
    },
    "tests": {
      "group": {
        "title": "Razširitev skupine",
        "description": "Potrdite en rezultat v zgodovini za vsako razrešeno napravo."
      },
      "severity": {
        "title": "Vedenje resnosti",
        "description": "Preizkusite preslikave Informacija, Opozorilo, Kritično in Nujno."
      },
      "editor": {
        "title": "Rezerva predlog",
        "description": "Preizkusite jezike, dolge oznake, manjkajoč kontekst in preglasitve vedenja."
      },
      "actionable": {
        "title": "Odobritev dejanj",
        "description": "Preizkusite veljavne in neveljavne PIN-e, zavrnitev zaradi stanja, trajna starejša dejanja in nadzor dogodka."
      },
      "basic": {
        "title": "Osnovna dostava na napravo",
        "description": "Pošljite en navaden preizkus na vsako nastavljeno napravo."
      },
      "reminder": {
        "title": "Opomnik o še vedno sprožen alarm",
        "description": "Preverite čas, vezavo na dejavnost, besedilo s poudarkom na alarmu in vedenje ustavitve."
      },
      "override": {
        "title": "Preglasitev zvoka in glasnosti",
        "description": "Nujne dogodke preverite na pravem telefonu z njegovimi nastavitvami fokusa in glasnosti."
      },
      "escalation": {
        "title": "Zakasnitev stopnjevanja in ponovitve",
        "description": "Preverite dodatne cilje, sprožitev dogodka, interval in največje število."
      },
      "lifecycle": {
        "title": "Zakasnitev vstopa do Alarm sprožen",
        "description": "Pustite, da zakasnitev vstopa poteče, in preverite ločeno obvestilo Alarm sprožen ter zapis v zgodovini."
      },
      "receipt": {
        "title": "Korelacija potrdil o prejemu",
        "description": "Preverite, da podprti dogodki prejeto ali počiščeno ustrezajo pravi vrstici; manjkajoča potrdila ostanejo neznana."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nič ni bilo poslano",
        "description": "Preverite globalno stikalo, pravilo dogodka, napravo, storitev notify, članstvo v skupini in preskočeno zgodovino."
      },
      "actionRejected": {
        "title": "Dejanje je bilo zavrnjeno",
        "description": "Preverite odobritev PIN, zaklep, trenutno stanje, dovoljenja in obseg brez PIN."
      },
      "noSound": {
        "title": "Telefon je ostal tih",
        "description": "Preverite razrešeno vedenje, preslikavo resnosti, kanal, način fokusa, glasnost in omejitve platforme."
      },
      "olderAction": {
        "title": "Starejše dejanje še vedno deluje",
        "description": "To je pričakovano pri trajnih dejanjih, zaščitenih s PIN; rezultat določita veljaven PIN in trenutno stanje."
      },
      "overrideMissing": {
        "title": "Preglasitev glasnosti ni bila uporabljena",
        "description": "Preverite izbrano resnost, dejansko vedenje Zvok, podporo platforme in podrobnosti zgodovine."
      },
      "editorOverride": {
        "title": "Vedenje Urejevalnika sporočil se razlikuje",
        "description": "Izrecna preglasitev dogodka ima prednost pred privzetimi vrednostmi naprave. Izberite Podeduj, da obnovite običajno razreševanje."
      },
      "partialGroup": {
        "title": "Prejel ga je samo del skupine",
        "description": "Filtrirajte po skupini in primerjajte vsako napravo glede onemogočenih, preskočenih, neuspelih ali nepodprtih rezultatov."
      },
      "actionsMissing": {
        "title": "Dejanja obvestil manjkajo",
        "description": "Potrdite, da dogodek in naprava podpirata dejanja ter da je pošiljanje uporabilo pot z dejanji."
      },
      "receiptMissing": {
        "title": "Potrdilo o prejemu Companion se ni pojavilo",
        "description": "Podpora je različna. Potrdite, da je bilo potrdilo zahtevano, in preglejte neujemajočo diagnostiko. Odsotnost je neznana, ne dokaz neuspeha."
      },
      "triggerMissing": {
        "title": "Zakasnitev vstopa je prišla, Alarm sprožen pa ne",
        "description": "Potrdite, da je alarm dosegel stanje Sprožen ter da je Alarm sprožen omogočen in usmerjen. Zakasnitev vstopa ni nikoli nadomestilo."
      },
      "acceptedNotReceived": {
        "title": "Zgodovina pravi Sprejeto, a telefon obvestila ni prikazal",
        "description": "Sprejeto pomeni samo, da je Home Assistant klic sprejel. Preverite omrežje, registracijo aplikacije, omejitve OS, kanale in dovoljenja."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Pošlji osnovni preizkus",
        "description": "Potrdite, da Home Assistant sprejme klic storitve in da ga predvidena končna točka prejme."
      },
      "rules": {
        "title": "Dodeli pravila dogodkov",
        "description": "Izberite prejemnike in resnost za registrirane dogodke."
      },
      "editor": {
        "title": "Prilagodi sporočila",
        "description": "Predoglejte prevode, označevalce mest, vedenje, pravilnik o potrdilih in dejanja."
      },
      "reminders": {
        "title": "Nastavi opomnike",
        "description": "Izberite samo časovnik ali vezavo na dejavnost, časovni razmik ponavljanja in omejitve."
      },
      "configureDevice": {
        "title": "Nastavi vsako napravo",
        "description": "Nastavite jezik, privzeti način, vedenje resnosti, pravilnik o potrdilih in potrebne preglasitve platforme."
      },
      "groups": {
        "title": "Zgradi skupine prejemnikov",
        "description": "Ustvarite ponovno uporabne skupine in preverite, da je vsak član omogočen."
      },
      "discover": {
        "title": "Odkrij ali dodaj naprave",
        "description": "Registrirajte vsako predvideno storitev notify in ji dajte jasno ime."
      },
      "actionable": {
        "title": "Omogoči zahtevana dejanja",
        "description": "Dajte prednost dejanjem, zaščitenim s PIN, in preizkusite zavrnitev ter uspeh."
      },
      "escalation": {
        "title": "Previdno dodaj stopnjevanje",
        "description": "Izberite odložene dodatne cilje, neobvezne dogodke in omejena ponavljanja."
      },
      "history": {
        "title": "Preveri Zgodovino obvestil",
        "description": "Preverite poskuse po napravah, poti, sprejem, potrdila, neuspehe in preskoke."
      },
      "enable": {
        "title": "Omogoči dostavo obvestil",
        "description": "Vklopite Obvestila in potrdite, da so storitve notify Home Assistant na voljo."
      }
    },
    "title": "Pomoč za obvestila",
    "tableOfContents": "Teme pomoči za obvestila",
    "copyAria": "Kopiraj primer v odložišče",
    "unavailable": "Pomoč za obvestila je začasno nedostopna.",
    "deliveryUnaffected": "Nastavitev in dostava obvestil ostajata na voljo.",
    "security": {
      "coordinates": "Obvestila in njihova zgodovina ne smejo hraniti koordinat GPS ali vsebin sledilnikov.",
      "receipts": "Potrdila o prejemu Companion potrjujejo korelacijski dogodek aplikacije, ne pa da je oseba sporočilo prebrala ali razumela.",
      "tokens": "Podpisi dejanj, URL-ji spletnih kljukic, poverilnice storitev in neobdelane vsebine so izključeni iz uporabniku vidne zgodovine in metapodatkov pomoči.",
      "sharedDevices": "Preglejte skupne tablice, skupine, cilje stopnjevanja in predoglede, ker lahko sporočila razkrijejo podatke o gospodinjstvu in varnosti.",
      "pin": "PIN-i se preverjajo samo prek varnih postopkov alarma ali dogodka in ne sodijo v predloge, predoglede, zgodovino ali diagnostiko."
    },
    "readOnly": "Ta vodnik je samo za branje. Njegovo odpiranje ne shrani nastavitev, ne zavrže osnutkov in ne pošlje obvestil.",
    "metadataUnavailable": "Registra obvestil v živo ni bilo mogoče naložiti. Vodnik za nastavitev ostaja na voljo, vendar so tehnični seznami lahko nepopolni.",
    "introduction": "Nastavite, preizkusite in odpravljajte težave z obvestili RUBISE, od usmerjanja do prejema na napravi. Ta vodnik sledi trenutnemu mehanizmu obvestil."
  },
  "credentialManager": {
    "title": "Upravljanje poverilnic",
    "tabs": {
      "credentials": "Poverilnice",
      "help": "Pomoč",
      "readers": "Bralniki"
    },
    "actions": {
      "activity": "Dejavnost",
      "test": "Preizkus",
      "add": "Dodaj poverilnico",
      "close": "Zapri",
      "next": "Naslednja",
      "previous": "Prejšnja",
      "addOverride": "Dodaj preglasitev",
      "removeSource": "Odstrani vir",
      "applyFilters": "Uporabi filtre",
      "runSafeTest": "Zaženi varen preizkus",
      "removeOverride": "Odstrani preglasitev",
      "enroll": "Vpiši poverilnico",
      "forgetReader": "Pozabi zastarel bralnik",
      "configureBehavior": "Nastavi vedenje bralnika",
      "configureSource": "Nastavi ali odstrani vir",
      "clearAll": "Počisti vse",
      "cleanupNow": "Počisti zdaj",
      "deleteFiltered": "Izbriši filtrirano",
      "enableReader": "Omogoči bralnik",
      "disableReader": "Onemogoči bralnik",
      "restoreReader": "Obnovi bralnik",
      "configureDefault": "Nastavi privzeto",
      "addTag": "Dodaj oznako ali prstni odtis"
    },
    "labels": {
      "active": "Aktivna",
      "signed_out": "Odjavljena",
      "disabled": "Onemogočena",
      "removed": "Odstranjena",
      "unavailable": "Ni na voljo",
      "event": "Dogodek",
      "result": "Rezultat",
      "allUsers": "Vsi uporabniki",
      "allCredentials": "Vse poverilnice",
      "allReaders": "Vsi bralniki",
      "chooseCredential": "Izberite poverilnico",
      "chooseReader": "Izberite bralnik",
      "unknownReader": "Neznan bralnik",
      "orphaned": "Osirotela",
      "replaced": "Zamenjana",
      "unknownUser": "Neznan uporabnik",
      "securityCapability": "Varnostna zmožnost",
      "additionalVerification": "Dodatno preverjanje",
      "credential": "Poverilnica",
      "reader": "Bralnik",
      "review": "Pregled",
      "user": "Uporabnik",
      "label": "Oznaka"
    },
    "behavior": {
      "identifyOnly": "Samo identifikacija",
      "directAction": "Neposredno dejanje",
      "singleAction": "Posamezno dejanje",
      "inheritReader": "Podeduj od bralnika",
      "credentialOnly": "Samo poverilnica",
      "authorizeNextAction": "Overitev",
      "credentialThenPin": "Poverilnica, nato PIN",
      "stateAware": "Vklopi / izklopi glede na stanje"
    },
    "readers": {
      "overrides": "Preglasitve poverilnic in bralnikov",
      "sources": {
        "homeAssistant": "Značke Home Assistant",
        "esphome": "Bralniki ESPHome",
        "mqtt": "Bralniki MQTT",
        "rfBridge": "Bralniki RF Bridge",
        "external": "Zunanji bralniki",
        "companion": "Bralniki Home Assistant / Companion"
      },
      "safeFallback": "Varna sistemska rezerva",
      "inactiveGroup": "Ni na voljo, odstranjeno in osirotelo",
      "safeFallbackHelp": "Uporabljeno le, kadar vedenja ne izbere niti preglasitev poverilnice in bralnika niti privzeta vrednost bralnika.",
      "overridesHelp": "Uporabite le, kadar naj se ena poverilnica na enem bralniku obnaša drugače. Preglasitve parov imajo prednost pred privzeto vrednostjo poverilnice; osirotele preglasitve ostanejo vidne, vendar ne morejo podeliti pooblastila.",
      "retiredHelp": "Ta bralnik je ohranjen za revizijo in vidnost osirotelih pravilnikov. Ne more identificirati, overiti, vpisovati ali izvajati dejanj.",
      "pairHelp": "Ta izjema velja samo za zgoraj navedeno poverilnico in bralnik. Odstranite jo, da se vrnete na privzeto vrednost poverilnice.",
      "openEsphomeManager": "Odpri upravitelja ESPHome",
      "labels": {
        "growStatus": "Modul Grow",
        "desiredMethod": "Želena metoda",
        "expectedFirmware": "Pričakovana strojna programska oprema",
        "observedFirmware": "Opažena strojna programska oprema"
      },
      "readiness": {
        "ready": "Pripravljeno za vpis",
        "notReady": "Ni pripravljeno za vpis"
      },
      "chooseExactBinding": "Izberite natančno povezavo bralnika",
      "availableUnlinked": "Razpoložljivi / nepovezani bralniki ESPHome",
      "physicalManagedByEsphome": "Fizični bralnik, ki ga upravlja Upravitelj ESPHome",
      "exactBindingRequired": "Pred začetkom vpisa prstnega odtisa izberite trenutno povezavo bralnika s preverjeno identiteto bralnika.",
      "availableUnlinkedHelp": "Preglejte upravljane bralnike ESPHome, ki niso povezani s trenutno povezavo bralnika, potrebujejo popravilo življenjskega cikla ali niso na spletu.",
      "physicalManagedByEsphomeHelp": "Strojno programsko opremo, varnost modula, obnovitev, zamenjavo in strojno diagnostiko nadzoruje Upravitelj ESPHome. Upravljanje poverilnic upravlja samo logične povezave in vpis.",
      "templatePolicy": "Obstoječe predloge",
      "chooseAdoptUser": "Izberite uporabnika, ki je lastnik tega prstnega odtisa",
      "templatePolicyAdoptConfirm": "Prevzemi ujemajočo se predlogo",
      "templatePolicyFresh": "Vpiši v naslednje prazno mesto",
      "templatePolicyErase": "Izbriši predloge in vpiši na novo",
      "templatePolicyAdopt": "Ohrani in prevzemi obstoječe predloge (ujemanje v živo)",
      "templatePolicyAdoptMatched": "Ujemajoče se mesto {{slot}}. Izberite uporabnika in oznako. Samo številka mesta ne dodeli lastništva.",
      "templatePolicyHelp": "Ujemanje v živo prevzemite šele, ko je prikazano ujemajoče se mesto; številke mest nikoli ne dodelijo lastništva. Brisanje izbriše vse predloge na modulu, tudi prstne odtise, ki so že dodeljeni uporabnikom.",
      "templateInventory": "Popis fizičnega modula: zasedenih mest {{occupied}} od {{capacity}}.",
      "policySummary": "Vedenje: {{behavior}} · Preverjanje: {{verification}} · Največje pooblastilo: {{capability}}"
    },
    "test": {
      "ready": "Pripravljeno",
      "needsAttention": "Zahteva pozornost",
      "testing": "Preizkušanje …",
      "title": "Preizkusi značke in prstne odtise",
      "help": "Ta preizkus razreši pripravljenost za prepoznavo in dejanski pravilnik. Nikoli ne vpiše poverilnice in ne upravlja alarma.",
      "scanHelp": "Približajte značko ali prst in preverite, ali je prepoznan. Med preizkusom branja na tem bralniku tukaj samo pokažejo rezultat. Alarma ne upravljajo. Drugi bralniki delujejo kot običajno.",
      "start": "Začni preizkus",
      "stop": "Ustavi preizkus",
      "waiting": "Čakanje na branje. Preostali čas: {{time}}",
      "ended": "Preizkus je končan.",
      "endedArmed": "Preizkus se je končal, ker alarm ni več izklopljen. Branja spet delujejo kot običajno.",
      "withoutScan": "Preveri brez branja",
      "recognized": "Prepoznano",
      "notRecognized": "Ni prepoznano",
      "refused": "Prepoznano, vendar zavrnjeno",
      "outcome": "Pri običajni uporabi: {{result}}",
      "failed": "Preizkusa branja ni bilo mogoče začeti ali posodobiti.",
      "reasons": {
        "credentialDisabled": "Ta poverilnica je onemogočena.",
        "userDisabled": "Račun te osebe je onemogočen.",
        "access": "Dostop te osebe trenutno ni veljaven.",
        "credentialKind": "Ta bralnik ne sprejema te vrste poverilnice.",
        "role": "Vloga te osebe na tem bralniku ni dovoljena.",
        "credentialReader": "Ta poverilnica na tem bralniku ni dovoljena.",
        "reader": "Ta bralnik je onemogočen ali ni dovolj zaupanja vreden.",
        "action": "To dejanje ni dovoljeno ali ni nastavljeno.",
        "tagContent": "Vsebina značke se je spremenila ali je ni mogoče preveriti.",
        "fingerprintModule": "Modul za prstne odtise ni mogel potrditi tega branja.",
        "tagReader": "Ta oznaka ni nastavljena za ta bralnik.",
        "tagLimits": "Oznake trenutno ni mogoče uporabiti. Preverite njene dni, ure in zadnji dan v Receptih."
      }
    },
    "help": {
      "policy": "Pravilnik",
      "troubleshooting": "Odpravljanje težav",
      "present": "Predloži",
      "security": "Varnost",
      "ownership": "Lastništvo",
      "flow": "Kako deluje",
      "applyPolicy": "Uporabi pravilnik",
      "topics": "Teme pomoči za Upravljanje poverilnic",
      "presentHelp": "Bralnik sporoči vzdevek poverilnice.",
      "verifyHelp": "RUBISE razreši uporabnika in preveri dostop.",
      "applyPolicyHelp": "Preglasitev, privzeta vrednost bralnika, nato varna rezerva.",
      "troubleshootingHelp": "S Preizkusom potrdite prepoznavo in dejanski pravilnik brez vklopa ali izklopa. Transport ESPHome in MQTT nastavite v njunih izvirnih ploščah. Odstranjeni bralniki ostanejo vidni za revizijo, dokler jih izrecno ne pozabite.",
      "flowTitle": "Potek poverilnice",
      "verify": "Preveri"
    },
    "activity": {
      "loading": "Nalaganje …",
      "title": "Dejavnost poverilnic",
      "records": "Zapisov: {{count}} · stran {{page}} od {{pages}}",
      "records_one": "Zapis: {{count}} · stran {{page}} od {{pages}}",
      "records_two": "Zapisa: {{count}} · stran {{page}} od {{pages}}",
      "records_few": "Zapisi: {{count}} · stran {{page}} od {{pages}}",
      "cleanupHelp": "Dejanja čiščenja zahtevajo PIN skrbnika in avtorizacijo Zaklepa konfiguracije. Brisanje filtriranega zahteva vsaj en aktiven filter.",
      "entry": "Dejavnost poverilnice",
      "actions": {
        "credential_authenticated": "Poverilnica sprejeta",
        "credential_denied": "Poverilnica zavrnjena",
        "credential_identity_denied": "Poverilnica zavrnjena",
        "credential_identity_seen": "Poverilnica prepoznana",
        "credential_identity_missing": "Neznana poverilnica",
        "credential_identity_unknown_reader": "Sken z neznanega bralnika",
        "credential_identity_created": "Poverilnica ustvarjena",
        "credential_identity_deleted": "Poverilnica izbrisana",
        "credential_alias_added": "Vzdevek dodan",
        "credential_alias_deleted": "Vzdevek izbrisan",
        "credential_alias_revoked": "Vzdevek preklican",
        "credential_removed": "Poverilnica odstranjena",
        "credential_authorization_defaults_changed": "Privzete vrednosti avtorizacije spremenjene",
        "credential_enrollment_started": "Vpis začet",
        "credential_enrollment_scan_captured": "Sken vpisa zajet",
        "credential_enrollment_verified": "Vpis preverjen",
        "credential_enrollment_completed": "Vpis dokončan",
        "credential_enrollment_cancelled": "Vpis preklican",
        "credential_enrollment_failed": "Vpis ni uspel",
        "credential_enrollment_confirmation_failed": "Potrditev vpisa ni uspela",
        "credential_enrollment_duplicate": "Poverilnica je že vpisana",
        "credential_enrollment_mismatch": "Skeni vpisa se niso ujemali",
        "credential_enrollment_wrong_device": "Sken z napačnega bralnika",
        "credential_enrollment_inventory_rejected": "Popis bralnika zavrnjen",
        "credential_enrollment_event_ignored": "Dogodek vpisa prezrt",
        "credential_enrollment_changed": "Vpis spremenjen",
        "credential_enrollment_update": "Vpis posodobljen",
        "credential_session_started": "Avtorizacija začeta",
        "credential_session_consumed": "Avtorizacija uporabljena",
        "credential_session_denied": "Avtorizacija zavrnjena",
        "credential_session_expired": "Avtorizacija potekla",
        "credential_session_invalidated": "Avtorizacija preklicana",
        "credential_session_absent": "Ni aktivne avtorizacije",
        "credential_issuance_prepared": "Izdaja poverilnice pripravljena",
        "credential_issuance_cancelled": "Izdaja poverilnice preklicana",
        "credential_issued": "Poverilnica izdana",
        "fingerprint_backend_mapping_removed": "Preslikava prstnega odtisa odstranjena",
        "fingerprint_delete_requested": "Zahtevano brisanje prstnega odtisa",
        "credential_scan_test_started": "Preizkus branja začet",
        "credential_scan_test_ended": "Preizkus branja končan",
        "tag_run": "Oznaka uporabljena"
      },
      "results": {
        "success": "Uspeh",
        "failure": "Neuspeh",
        "denied": "Zavrnjeno",
        "accepted": "Sprejeto",
        "failed": "Neuspešno",
        "info": "Informacija",
        "pending": "Čaka",
        "cancelled": "Preklicano"
      }
    },
    "add": {
      "failed": "Poverilnice ni bilo mogoče ustvariti.",
      "help": "Najprej ustvarite logično poverilnico. Ostane neaktivna, dokler ne vpišete ali povežete vzdevka bralnika."
    },
    "discovery": {
      "notAdded": "Ni dodano",
      "added": "Dodano",
      "add": "Dodaj onemogočeno",
      "deviceId": "ID naprave Home Assistant",
      "title": "Poišči bralnike",
      "scanning": "Iskanje bralnikov …",
      "scan": "Poišči verjetne bralnike",
      "showAll": "Pokaži vse naprave HA",
      "unknownIntegration": "Neznana integracija",
      "manual": "Napredno: dodaj prek ID naprave Home Assistant",
      "help": "Poiščite naprave Home Assistant, ki oddajajo dogodke tag_scanned, in upravljane bralnike ESPHome. Novi bralniki se začnejo onemogočeni in samo z identifikacijo. Bralnik Home Assistant se lahko varno nauči tudi ob prihodu prvega skena.",
      "working": "Delovanje …",
      "actions": {
        "enable": "Omogoči bralnik",
        "restore": "Obnovi bralnik",
        "open": "Odpri bralnik",
        "diagnose": "Diagnosticiraj bralnik",
        "add_to_reader_bindings": "Dodaj v povezave bralnikov",
        "forget_and_add": "Pozabi zatrtje in dodaj",
        "retire_and_add": "Upokoji zastarelo povezavo in dodaj"
      },
      "states": {
        "not_registered": "Ni registriran",
        "active_current": "Trenutna povezava",
        "offline": "Bralnik ni na spletu",
        "stale_incarnation": "Zastarela inkarnacija bralnika",
        "suppressed": "Ponovno odkrivanje je zatrto",
        "disabled_current": "Trenutna povezava je onemogočena",
        "excluded_current": "Trenutna povezava je izključena"
      },
      "actionFailed": "Dejanja življenjskega cikla bralnika ni bilo mogoče dokončati.",
      "noEsphomeReaders": "Ni bilo najdenih razpoložljivih ali nepovezanih bralnikov poverilnic ESPHome."
    },
    "scope": {
      "manualCompatibility": "Napredno: podedovani ali zunanji ID kontrolnikov",
      "selectedHelp": "Odobritev lahko porabijo samo označeni kontrolniki RUBISE ali Home Assistant.",
      "anyHelp": "Porabi jo lahko kateri koli podprt interaktivni kontrolnik alarma RUBISE ali Home Assistant. Avtomatizacije v ozadju in skrbniške operacije ostanejo izključene.",
      "linkedHelp": "Odobritev lahko porabijo samo kontrolniki, ki so fizično ali logično povezani s tem bralnikom. Namenski upravljani bralnik se poveže z vgrajenimi interaktivnimi kontrolniki alarma RUBISE; upravljana alarmna plošča se poveže sama s seboj. Za druge nepovezane bralnike uporabite Izbrani kontrolniki."
    },
    "policy": {
      "inheritHelp": "Uporabi naslednji nastavljeni pravilnik v verigi prednosti.",
      "identifyHelp": "Zabeleži, kdo je predložil poverilnico, vendar ne overi in ne upravlja alarma.",
      "authenticateHelp": "Ustvari kratko, enkratno odobritev za naslednje primerno interaktivno dejanje alarma.",
      "directHelp": "Takoj zahtevaj nastavljeno dejanje alarma, ko uspejo vsa preverjanja dostopa in bralnika."
    },
    "defaults": {
      "title": "Privzete vrednosti poverilnic",
      "help": "Izberite, kaj poverilnica običajno stori na vsakem združljivem bralniku. Posebna preglasitev poverilnice in bralnika še vedno zmaga."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Ta strojna programska oprema uporablja zaščiten postopek ponovnega zapisa. Odprite povezano definicijo ESPHome Builder, dokončajte navedeno stopnjo zapisa in se vrnite sem, ko se bralnik znova poveže.",
      "shortStates": {
        "offline": "Ni na spletu",
        "action_registration_pending": "Dejanja čakajo",
        "component_failed": "Komponenta ni uspela",
        "firmware_manifest_unavailable": "Manifest manjka",
        "firmware_mismatch": "Neujemanje strojne programske opreme",
        "native_stage2_required": "Potrebna stopnja 2",
        "native_stage2_ready": "Izvorno zaščiteno",
        "protected_verified": "Zaščiteno",
        "unprotected": "Nezaščiteno",
        "provisioning_required": "Potrebna nastavitev",
        "recovery_required": "Potrebna obnovitev",
        "inventory_mismatch": "Neujemanje popisa",
        "replacement_suspected": "Sum zamenjave",
        "provisioning": "Pripravljanje",
        "verification_unavailable": "Preverjanje ni na voljo",
        "disabling": "Onemogočanje",
        "revision_stale": "Znova poskusi Obnovi",
        "preview_required": "Znova odpri Obnovi",
        "service_rejected": "Dejanje zavrnjeno"
      },
      "working": "Delovanje …",
      "actions": {
        "verify": "Preveri zdaj",
        "provision": "Nastavi bralnik",
        "replace": "Zamenjaj modul",
        "disable": "Onemogoči zaščito",
        "recover": "Obnovi",
        "refreshStatus": "Osveži stanje strojne programske opreme",
        "setup_new": "Nastavi ta modul",
        "verifyCredentials": "Preveri poverilnice",
        "restore_credentials": "Obnovi poverilnice",
        "enterCredentials": "Vnesite poverilnice za avtorizacijo modula",
        "useFactoryProfile": "Uporabi standardni tovarniški profil Grow",
        "recoverExisting": "Obnovi obstoječi modul",
        "reconnectExisting": "Ponovno poveži obstoječi modul",
        "delete_slot": "Izbriši mesto",
        "manageSlots": "Upravljaj shranjena mesta",
        "reviewSlots": "Preglej shranjene prstne odtise",
        "setup_with_templates": "Nastavi in preglej predloge",
        "reconnect_existing": "Ponovno poveži registrirani modul"
      },
      "dialogTitles": {
        "provision": "Zavaruj modul prstnih odtisov",
        "verify": "Preveri modul prstnih odtisov",
        "replace": "Zamenjaj modul prstnih odtisov",
        "recover": "Nastavi ali popravi bralnik prstnih odtisov",
        "disable": "Onemogoči zaščito prstnih odtisov",
        "setup_new": "Zaščiti in nastavi modul",
        "restore_credentials": "Obnovi preverjene poverilnice modula",
        "restore_credentials_input": "Vnesite poverilnice za avtorizacijo modula",
        "slots": "Shranjena mesta prstnih odtisov",
        "delete_slot": "Izbriši shranjeno mesto prstnega odtisa",
        "setup_with_templates": "Nastavi in preglej shranjene prstne odtise",
        "reconnect_existing": "Ponovno poveži registrirani modul prstnih odtisov"
      },
      "title": "Zaščita modula za prstne odtise",
      "failure": "Preverjanje zaščite ni uspelo: {{reason}}",
      "states": {
        "offline": "Bralnik prstnih odtisov ni na spletu.",
        "action_registration_pending": "Bralnik je na spletu, vendar se zahtevana dejanja Home Assistant še registrirajo. Počakajte trenutek in osvežite stanje strojne programske opreme.",
        "component_failed": "Modul prstnih odtisov ni odgovoril prek UART. Povežite ESP32 TX z RX modula in ESP32 RX s TX modula, s skupno maso in 57.600 baudov. Signali UART uporabljajo logiko 3,3 V, vendar to ni nujno napajalna napetost modula: V+ modula povežite z napetostjo, ki jo zahteva podatkovni list (običajno 5 V za optične module Grow s 300 mesti). TX ne povezujte s TX.",
        "firmware_manifest_unavailable": "Bralnik ni objavil združljivega manifesta strojne programske opreme.",
        "firmware_mismatch": "Strojna programska oprema v živo se ne ujema z nastavljeno varnostno metodo prstnih odtisov.",
        "native_stage2_required": "Izvorna zaščita, stopnja 1, je nameščena. Pred vpisom ali overitvijo zapišite stopnjo 2.",
        "native_stage2_ready": "Izvorna zaščita z dvema zapisoma, stopnja 2, je aktivna.",
        "protected_verified": "Ta bralnik je vezan na svoj preverjeni fizični modul prstnih odtisov.",
        "provisioning": "Varnost modula se pripravlja. Avtorizacija s prstnim odtisom ostaja blokirana.",
        "unprotected": "Povezava modula je onemogočena. Sprejme se lahko drug modul z ujemajočimi se zasedenimi mesti.",
        "replacement_suspected": "Povezani modul ni dokazal pričakovane identitete. Avtorizacija s prstnim odtisom je v karanteni.",
        "recovery_required": "Lokalna skrivnost zaščite ni na voljo ali prekinjena operacija zahteva obnovitev skrbnika. Modulov Grow ni mogoče ponastaviti prek programske opreme brez veljavnega trenutnega gesla; uporabite dokumentirano obnovitev pri proizvajalcu ali zamenjajte modul, če nobena trezorska kandidatna poverilnica ne overi.",
        "inventory_mismatch": "Popis mest modula se je nepričakovano spremenil. Pred obnovitvijo dostopa s prstnimi odtisi preglejte modul.",
        "provisioning_required": "Zaščita je omogočena, vendar je treba fizični modul zavarovati, preden lahko prstni odtisi odobrijo dejanja.",
        "verification_unavailable": "Zadnje preverjanje modula ni bilo dokončano. Pred uporabo prstnih odtisov uporabite Obnovi.",
        "disabling": "Modul se ponastavlja na tovarniške varnostne vrednosti. Avtorizacija s prstnim odtisom ostaja blokirana, dokler se sprememba trajno ne shrani.",
        "esphome_entry_unavailable": "Vnos integracije ESPHome tega bralnika ni naložen. Znova ga naložite in preverite, ali se vozlišče znova poveže.",
        "firmware_update_required": "Nameščena strojna programska oprema ne more odgovoriti na zahtevo za stanje prstnih odtisov na zahtevo. Znova jo zapišite s trenutno definicijo RUBISE.",
        "firmware_response_timeout": "RUBISE je zahteval svež manifest strojne programske opreme, vendar bralnik ni odgovoril pravočasno. Preverite dovoljenje za dejanja HA, povezljivost in ustvarjeno dejanje stanja.",
        "ha_actions_disabled": "Home Assistant blokira dejanja, ki jih pošilja ta naprava ESPHome. Odprite Nastavitve > Naprave in storitve > ESPHome, odprite nastavitev te naprave in omogočite „Allow the device to perform Home Assistant actions“.",
        "ha_actions_unknown": "RUBISE ni mogel preveriti dovoljenja za dejanja Home Assistant za to napravo ESPHome. Preverite, ali vnos integracije ESPHome še vedno poseduje upravljano napravo, je naložen in dovoljuje dejanja Home Assistant.",
        "unknown": "Pripravljenost prstnih odtisov ni potrjena. Osvežite ali diagnosticirajte bralnik v Upravitelju ESPHome.",
        "preview_required": "Ta potrditev je potekla ali se ne ujema več z bralnikom. Znova začnite dejanje s trenutne kartice bralnika.",
        "service_rejected": "Home Assistant je zavrnil payload dejanja prstnih odtisov. Znova naložite RUBISE in znova poskusite Obnovi. Če težava ostane, znova zapišite YAML bralnika.",
        "revision_stale": "Nastavitev bralnika se je spremenila po odprtju te potrditve. Preglejte trenutno stanje in znova začnite dejanje.",
        "verification_required": "Strojna programska oprema je povezana, vendar trezorska poverilnica modula v tej seji zagona ni bila overjena. Uporabite Obnovi."
      },
      "freshEnrollmentRequired": "Vsak prstni odtis je treba na zamenjalnem modulu vpisati znova. Obstoječim številkam mest ni mogoče zaupati.",
      "previews": {
        "replace": "RUBISE bo ustvaril novo generacijo povezave modula. Vse prejšnje poverilnice prstnih odtisov bodo začasno ustavljene in zahtevale nov vpis.",
        "verify": "RUBISE bo overil trenutni modul ter primerjal njegovo zmogljivost, raven varnosti in popoln popis mest z zaščitenim zapisom.",
        "recover": "RUBISE bo najprej poskusil trenutno skrivnost, trajne delne pare stopenj in nekarantenirane lokalne vnose za obnovitev, ki so ostali po prekinjenih operacijah. Ta preverjanja so samo za branje; NVM modula se spremeni šele, ko eden od njih overi. Prstni odtisi ostanejo blokirani, dokler končno preverjanje ne uspe.",
        "provision": "RUBISE bo ohranil obstoječe predloge, ki so fizično prisotne, nastavil zasebno geslo in naslov modula, preveril popis mest in poverilnice vezal na ta modul.",
        "disable": "RUBISE bo overil trenutni modul, njegovo geslo in naslov ponastavil na tovarniško privzeto ter nato dovolil podedovano ujemanje samo po mestih. To zmanjša zaščito pred zamenjavo.",
        "restore_credentials_input": "Vnesite znano trenutno geslo in naslov. RUBISE opravi samo overitev in preverjanje popisa, pri katerih se nič ne spremeni, preden ponudi shranjevanje česar koli.",
        "setup_new": "Ta prazni modul se je overil z znanim tovarniškim profilom. Potrdite, preden RUBISE ustvari novo generacijo povezave in namesti naključne zaščitne poverilnice.",
        "restore_credentials": "Predložena avtorizacijska četverica se je overila v trenutni seji zagona. Pred obnovitvijo šifriranega vnosa trezorja ali zaščito praznega modula potrdite redigiran rezultat.",
        "delete_slot": "Pred brisanjem preglejte to nevezano fizično predlogo. Vezane poverilnice je treba odstraniti v Upravljanju poverilnic.",
        "slots": "RUBISE bo overil zaščiteni modul in prebral njegov popoln popis mest. S tem se modul ne spremeni.",
        "setup_with_templates": "Ta prvič viden modul se je overil z znanim tovarniškim profilom in vsebuje shranjene prstne odtise. RUBISE ga bo zaščitil brez brisanja predlog in nato odprl pregled shranjenih prstnih odtisov.",
        "reconnect_existing": "Popis modula, overjenega s tovarniškimi poverilnicami, se natančno ujema s tem registriranim bralnikom. RUBISE bo obnovil obstoječo zaščiteno četverico in ohranil njeno povezavo, generacijo in dodelitve poverilnic."
      },
      "refreshingStatus": "Osveževanje stanja strojne programske opreme …",
      "statusReady": "Strojna programska oprema bralnika prstnih odtisov in modul Grow sta pripravljena za vpis.",
      "credentials": {
        "address": "Trenutni naslov modula",
        "password": "Trenutno geslo modula",
        "addressHelp": "Natanko osem šestnajstiških števk. Standardni tovarniški naslov: FFFFFFFF.",
        "passwordHelp": "Natanko osem šestnajstiških števk. Preveri se enkrat in se nikoli ne vrne brskalniku."
      },
      "appearsFactoryDefault": "Videti je privzeto tovarniško",
      "inventoryCount": "Število preverjenih predlog: {{count}}",
      "inventoryCount_one": "Število preverjenih predlog: {{count}}",
      "inventoryCount_two": "Število preverjenih predlog: {{count}}",
      "inventoryCount_few": "Število preverjenih predlog: {{count}}",
      "detection": {
        "unsupported": "Ta strojna programska oprema ne more izvesti zaščitene nastavitve modula.",
        "factory_empty": "Videti je privzeto tovarniško in prazno. Pripravljeno za zaščiteno nastavitev.",
        "unreachable": "Modul ni odgovoril na omejene sonde za zaznavanje samo za branje.",
        "known_protected": "Obstoječa trezorska avtorizacijska četverica ta modul overi.",
        "ambiguous": "Modul je odgovoril nedosledno. Pred spremembo varnosti preglejte diagnostiko.",
        "credentials_required": "Modul komunicira, vendar ga nobena od znanih avtorizacijskih četveric RUBISE ne overi.",
        "factory_with_templates": "Tovarniške poverilnice se overijo, vendar predloge obstajajo. Nastavitev je blokirana do pregleda zamenjave ali prevzema.",
        "known_recoverable": "Trajna avtorizacijska četverica za isto povezavo modula ga overi. Obnovitev ohrani njegove predloge, mesta, generacijo in povezave poverilnic."
      },
      "credentialResults": {
        "restore_known_binding": "Poverilnice se ujemajo z zaupanja vredno povezavo modula tega bralnika.",
        "setup_empty": "Poverilnice overijo prazen modul. RUBISE jih bo zamenjal z novimi zaščitenimi poverilnicami.",
        "inventory_review_required": "Poverilnice se overijo, vendar popis ne more podedovati te povezave. Uporabite pregled zamenjave ali prevzema."
      },
      "credentialsAcknowledgement": "Te poverilnice shranite šele po uspešni overitvi v živo in preverjenem popisu.",
      "credentialsRestored": "Poverilnice za avtorizacijo modula so bile preverjene in obnovljene. Pred vpisom osvežite pripravljenost.",
      "setupAcknowledgement": "Razumem, da bo modul zaklenjen na to namestitev RUBISE, dokler se zaščita ne onemogoči na spletu.",
      "freshEnrollmentAcknowledgement": "Razumem, da bodo prejšnje povezave prstnih odtisov začasno ustavljene in da je treba vsak prstni odtis vpisati znova.",
      "setupWarnings": "Strojna oprema Grow ne more dokazati, da je zares nova. RUBISE bo trajno spremenil geslo in naslov tega modula, nove poverilnice pa bodo obstajale samo v šifriranem lokalnem trezorju. Tovarniške ali privzete konfiguracije ga ne morejo uporabljati, dokler je zaščita omogočena. Pred prestavitvijo na drug krmilnik zaščito onemogočite, medtem ko je modul na spletu. Izguba trezorja in poverilnic modula lahko zahteva obnovitev pri proizvajalcu ali zamenjavo modula. Nastavitev ne vpisuje in ne briše predlog prstnih odtisov.",
      "slots": {
        "delete": "Izbriši",
        "slot": "Mesto {{slot}}",
        "empty": "Praznih mest: {{count}}",
        "empty_one": "Prazno mesto: {{count}}",
        "empty_two": "Prazni mesti: {{count}}",
        "empty_few": "Prazna mesta: {{count}}",
        "identifyAssign": "Prepoznaj in dodeli",
        "bindingSummary": "Vezanih: {{bound}} · nevezanih: {{unbound}}",
        "unbound": "Nevezana fizična predloga",
        "summary": "Zasedenih mest: {{occupied}} od {{capacity}}",
        "none": "Modul nima shranjenih predlog prstnih odtisov.",
        "bound": "Vezano na {{name}}. Odstranite ga v Upravljanju poverilnic.",
        "deleted": "Shranjeno mesto prstnega odtisa je izbrisano, preverjen popis pa posodobljen.",
        "deleteWarning": "Naj izbrišem predlogo prstnega odtisa, shranjeno na fizičnem mestu {{slot}}? Tega ni mogoče razveljaviti."
      },
      "uiStates": {
        "ready": "Pripravljeno",
        "checking": "Preverjanje modula",
        "reviewTemplates": "Preglej shranjene prstne odtise",
        "reconnecting": "Samodejno ponovno povezovanje",
        "replacementRequired": "Potreben je pregled zamenjave",
        "reconnectRequired": "Potrebna je potrditev ponovne povezave"
      },
      "reconciliation": {
        "ready": "Modul je bil samodejno preverjen.",
        "recovered": "Prekinjena zaščita modula je bila samodejno obnovljena.",
        "factory_empty": "Ta modul je videti privzeto tovarniški in je pripravljen za nastavitev.",
        "unreachable": "Modul ni odgovoril na omejena preverjanja avtorizacije.",
        "ambiguous": "Modul je odgovoril, vendar njegovega stanja ni bilo mogoče varno razvrstiti.",
        "disable_completed": "Prekinjena operacija onemogočanja zaščite se je samodejno dokončala.",
        "inventory_mismatch": "Shranjeni popis prstnih odtisov se ne ujema s tem registriranim modulom.",
        "credentials_required": "Modul komunicira, vendar ga nobena znana avtorizacijska četverica ne overi.",
        "factory_with_templates": "Ta modul je videti privzeto tovarniški in vsebuje shranjene prstne odtise, ki zahtevajo pregled.",
        "factory_reconnect_required": "Registrirani modul uporablja tovarniško avtorizacijo in zahteva potrditev ponovne povezave.",
        "known_protected": "Registrirana avtorizacijska četverica RUBISE se je overila.",
        "unsupported": "Nameščena strojna programska oprema ne podpira tega postopka usklajevanja.",
        "known_recoverable": "Shranjena poverilnica za obnovitev se je overila. Pred uporabo tega bralnika potrdite obnovitev."
      }
    },
    "companion": {
      "unassigned": "Nedodeljeno",
      "assignedUser": "Dodeljen uporabnik RUBISE",
      "chooseUser": "Izberite uporabnika",
      "status": {
        "ready": "Pripravljeno",
        "notReady": "Ni pripravljeno"
      },
      "actions": {
        "disarm": "Izklopi",
        "arm_home": "Vklopi – doma",
        "arm_away": "Vklopi – odsoten",
        "arm_night": "Vklopi – ponoči",
        "arm_vacation": "Vklopi – dopust",
        "arm_custom_bypass": "Vklopi – prilagojena izključitev"
      },
      "profiles": {
        "personal": "Osebna",
        "notification_only": "Samo obvestila",
        "shared_alarm_interface": "Alarmna plošča"
      },
      "capabilities": {
        "supported": "Podprto",
        "unsupported": "Ni podprto",
        "unknown": "Zmožnost neznana"
      },
      "check": "Preveri pripravljenost",
      "reason": "Pripravljenost: {{reason}}",
      "unassign": "Odstrani dodelitev naprave",
      "configure": "Nastavi varnost",
      "usageProfile": "Profil uporabe naprave",
      "actionOverrides": "Preglasitve po dejanjih",
      "dialogTitle": "Varna dejanja — {{name}}",
      "policies": {
        "inherit": "Podeduj globalni pravilnik",
        "secure_device": "Varna odobritev naprave",
        "secure_device_with_pin_fallback": "Varna naprava z rezervnim PIN",
        "rubise_pin": "PIN RUBISE"
      },
      "secureApproval": "Varna odobritev naprave",
      "title": "Osebne naprave Companion",
      "pinFallback": "Dovoli rezervni PIN RUBISE",
      "defaultPolicy": "Privzeti pravilnik zaščitenih dejanj",
      "ready": "Varna odobritev naprave je pripravljena.",
      "userSummary": "Dodeljenih naprav Companion: {{count}}",
      "userSummary_one": "Dodeljena naprava Companion: {{count}}",
      "userSummary_two": "Dodeljeni napravi Companion: {{count}}",
      "userSummary_few": "Dodeljene naprave Companion: {{count}}",
      "saved": "Varnost naprave Companion je shranjena.",
      "notReady": "Varna odobritev naprave ni pripravljena: {{reason}}.",
      "profileHelp": {
        "notification_only": "Prejema samo obvestila in ne more odobriti zaščitenih dejanj.",
        "personal": "Naprava, ki jo nadzoruje en dodeljen uporabnik. Primerna za varno odobritev naprave.",
        "shared_alarm_interface": "Skupen alarmni kontrolnik. Lahko prejema obvestila, vendar ne more nastopati kot en uporabnik pri varni odobritvi."
      },
      "empty": "Registriran ni noben cilj obvestil aplikacije Companion. Najprej ga odkrijte v Napravah.",
      "sosUnchanged": "Potrditev in zaključitev SOS ohranita obstoječa pravilnika PIN RUBISE in zaupanja vrednih naprav; ta nastavitev ne razširja pooblastila SOS.",
      "securityWarning": "Dodelite samo osebno napravo, ki jo nadzoruje ta uporabnik. Skupne alarmne tablice in naprave samo za obvestila ne morejo odobriti zaščitenih dejanj.",
      "pinFallbackHelp": "Ustvari obstoječe dejanje s PIN, kadar varne odobritve ni mogoče varno ponuditi. Neujemanje varnosti ali ponovitev po dotiku gumba nikoli ne preide na rezervno možnost.",
      "secureApprovalHelp": "Tej osebni napravi dovolite, da po overitvi naprave odobri primerno dejanje obvestila. Odobritev je enkratna, kratkotrajna in vezana na to napravo, uporabnika, dejanje in dogodek.",
      "description": "Zaupanja vredne ciljne naprave za obvestila aplikacije Companion dodelite uporabnikom RUBISE in izberite, kako se odobrijo zaščitena dejanja alarma. Upravljanje poverilnic je vir resnice za to varnostno razmerje."
    },
    "errors": {
      "haReaderAddFailed": "Bralnika Home Assistant ni bilo mogoče dodati.",
      "defaultsSaveFailed": "Privzetih vrednosti poverilnic ni bilo mogoče shraniti.",
      "activityLoadFailed": "Dejavnosti poverilnic ni bilo mogoče naložiti.",
      "readerPolicySaveFailed": "Pravilnika bralnika poverilnic ni bilo mogoče shraniti.",
      "readerRestoreFailed": "Bralnika poverilnic ni bilo mogoče obnoviti.",
      "enrollmentFailed": "Vpisa poverilnice ni bilo mogoče dokončati.",
      "bindingSaveFailed": "Povezave bralnika poverilnic ni bilo mogoče shraniti.",
      "haDiscoveryFailed": "Odkrivanja bralnikov Home Assistant ni bilo mogoče dokončati.",
      "esphomeDiscoveryFailed": "Odkrivanja bralnikov ESPHome ni bilo mogoče dokončati.",
      "policyTestFailed": "Preizkusa pravilnika poverilnic ni bilo mogoče dokončati.",
      "bindingRemoveFailed": "Povezave bralnika poverilnic ni bilo mogoče odstraniti.",
      "activityCleanupFailed": "Čiščenja dejavnosti poverilnic ni bilo mogoče dokončati.",
      "fingerprintPreviewFailed": "Predogleda zaščite prstnih odtisov ni bilo mogoče naložiti.",
      "enrollmentStatusFailed": "Stanja vpisa poverilnice ni bilo mogoče osvežiti.",
      "fingerprintOperationFailed": "Operacije zaščite prstnih odtisov ni bilo mogoče dokončati.",
      "readerLifecycleFailed": "Spremembe življenjskega cikla bralnika poverilnic ni bilo mogoče dokončati.",
      "alarm_not_disarmed": "Pred začetkom preizkusa izklopite alarm.",
      "test_busy": "Poteka drug preizkus ali vpis. Poskusite znova, ko se konča."
    },
    "capability": {
      "untrusted": "Nezaupanja vredno",
      "identity_only": "Samo identifikacija",
      "authentication": "Overitev",
      "direct_action": "Neposredno dejanje"
    },
    "actionTags": {
      "title": "Oznake, ki izvajajo dejanja",
      "count_one": "{{count}} oznaka",
      "count_two": "{{count}} oznaki",
      "count_few": "{{count}} oznake",
      "count": "{{count}} oznak",
      "edit": "Uredi v Receptih",
      "purpose": "Čemu je namenjena?",
      "person": "Pokaže, kdo je nekdo",
      "personHelp": "Oznaka, kartica ali prst, ki vklopi in izklopi alarm v imenu te osebe.",
      "actions": "Izvaja dejanja",
      "actionsHelp": "Nalepka ali koda, ki ugasne luči, vklopi nočni način in še več. Nastavite jo v Receptih.",
      "homeAssistantTitle": "Oznake Home Assistanta",
      "homeAssistantHelp": "RUBISE zanje nima nastavitev. Home Assistant jih morda že uporablja v avtomatizaciji.",
      "giveActions": "Dodeli ji dejanja",
      "makePersonal": "Naj bo osebna",
      "open": "Pokaži to oznako",
      "loadFailed": "Oznak Home Assistanta ni bilo mogoče naložiti.",
      "labelFailed": "Nalepke ni bilo mogoče odpreti."
    }
  },
  "mqttReliability": {
    "queueDepth": "Sporočila v čakalni vrsti",
    "overflow": "Zavržena sporočila",
    "expired": "Pretečeni ukazi",
    "duplicates": "Podvojeni ukazi",
    "retainedState": "Shranjeno stanje brokerja",
    "retainedPolicy": "Shranjeni odčitki brokerja",
    "ignore": "Prezri shranjene odčitke",
    "cleanup": "Čakajoče čiščenje tem",
    "state_only": "Pokaži samo shranjeno stanje",
    "trigger": "Dovoli, da shranjeni odčitki sprožijo dejanja"
  },
  "cameras": {
    "previewOff": "Samodejni predogled izklopljen",
    "genericMediaOnly": "Splošna kamera objavlja video, ne dogodkov zaznave. Stanje kamere „idle“ ne pomeni gibanja ali osebe. Dodajte vir zaznave proizvajalca ali ONVIF ali spodaj izberite obstoječo entiteto HA.",
    "availableDetectionSources": "Viri zaznave Home Assistant",
    "chooseDetectionSource": "Izberite vir zaznave",
    "sameDevice": "Ista naprava",
    "sameDeviceSources": "nepreslikani viri na tej napravi HA",
    "noPublishedSources": "Home Assistant ni objavil nobenih entitet zaznave. Samo video kamere ne more zagotoviti zaznave osebe.",
    "catalogSafety": "Novi viri se začnejo samo kot diagnostika. Pred uporabo za alarm izberite natančen vir osebe in cono alarma.",
    "refreshPartial": "Sprememba je bila morda shranjena, vendar stanja kamere ni bilo mogoče osvežiti. Pred ponovnim poskusom osvežite stran.",
    "snapshotSourceFailed": "Home Assistant ni mogel pridobiti slike. Preverite URL mirujoče slike ali vir toka kamere v Home Assistant.",
    "snapshotNotSupported": "Ta kamera nima delujočega vira posnetka. Nastavite ponudnika mirujočih slik v Home Assistant ali uporabite posnetke ONVIF.",
    "attention": "Zahtevajo pozornost",
    "available": "Na voljo",
    "unavailable": "Ni na voljo",
    "configure": "Nastavi",
    "save": "Shrani",
    "close": "Zapri",
    "onvif": {
      "password": "Geslo",
      "up": "Nagni navzgor",
      "zoom_in": "Povečaj",
      "username": "Uporabniško ime",
      "left": "Zasukaj levo",
      "zoom_out": "Pomanjšaj",
      "right": "Zasukaj desno",
      "down": "Nagni navzdol",
      "port": "Vrata ONVIF",
      "add": "Dodaj kamero",
      "topics": "tem dogodkov",
      "ptzAvailable": "PTZ je na voljo",
      "profiles": "medijskih profilov",
      "test": "Preizkusi povezavo",
      "select": "Uporabi to kamero",
      "ptzUnavailable": "Brez zmožnosti PTZ",
      "probeReady": "Povezava preverjena",
      "relink": "Ponovno poveži kamero ONVIF",
      "discover": "Odkrij lokalne kamere",
      "title": "Dodaj neposredno kamero ONVIF",
      "host": "Naslov IP lokalne kamere",
      "name": "Prikazno ime (neobvezno)",
      "ptzControls": "Nagib, nagib navzgor in povečava kamere",
      "safeDefaults": "Teme dogodkov se začnejo samo kot diagnostika. Alarmni vhod izrecno izberite po vpisu.",
      "clockProblem": "Ura kamere je napačna ali je ni mogoče prebrati, zato RUBISE prezre njene zaznave. Nastavite datum in uro kamere, nato preverite zaznavo v živo.",
      "haTransportGuidance": "V Home Assistant odprite Nastavitve > Naprave in storitve > ONVIF > Nastavi. Za Tapo C200 najprej poskusite transport RTSP UDP; UDP multicast je v enem preizkusu prav tako dostavil dogodke Oseba, TCP/HTTP pa ne. Transport RTSP nadzira video, zato pred uporabo za alarm preverite dogodek Oseba v živo za vsako kamero."
    },
    "enable": "Omogoči",
    "disable": "Onemogoči",
    "exclude": "Izključi",
    "restore": "Obnovi",
    "forget": "Pozabi",
    "reconcile": "Osveži zmožnosti",
    "lifecycle": {
      "managed": "Upravljano",
      "disabled": "Onemogočeno",
      "excluded": "Izključeno"
    },
    "zone": "Cona",
    "destination": {
      "diagnostics": "Samo diagnostika",
      "ignore": "Prezri",
      "alert_only": "Samo opozorila",
      "alarm_sensor": "Alarmni senzor"
    },
    "type": {
      "motion": "Gibanje",
      "occupancy": "Prisotnost",
      "sound": "Zvok",
      "tamper": "Sabotaža",
      "custom": "Po meri",
      "pet": "Hišni ljubljenček",
      "person": "Oseba",
      "vehicle": "Vozilo",
      "package": "Paket",
      "doorbell": "Zvonec",
      "intrusion": "Vdor",
      "crying": "Jok dojenčka",
      "glass_break": "Razbitje stekla",
      "scene_change": "Sprememba prizora",
      "line_crossing": "Prečkanje črte",
      "health_problem": "Težava s kamero"
    },
    "title": "Kamere",
    "stopTest": "Ustavi preizkus",
    "alertOnly": "Samo opozorila",
    "working": "Delovanje ...",
    "openCamera": "Odpri kamero",
    "name": "Ime kamere",
    "destinationLabel": "Uporaba v RUBISE",
    "add": "Upravljaj kamero",
    "takeSnapshot": "Naredi posnetek",
    "alarmSensors": "Senzorji kamer",
    "lastDetection": "Zadnja zaznava",
    "detectionType": "Vrsta zaznave",
    "managed": "Upravljane kamere",
    "candidates": "Kamere Home Assistant",
    "test": "Preizkusi zaznave",
    "group": {
      "home_assistant": "Kamere Home Assistant",
      "onvif": "Neposredne kamere ONVIF",
      "manual": "Splošne / ročne kamere",
      "unavailable": "Ni na voljo / Potreben popravek"
    },
    "discover": "Odkrij kamere",
    "noMedia": "Ni entitete kamere",
    "detectionSource": "Entiteta zaznave",
    "snapshotLoading": "Nalaganje posnetka",
    "addManual": "Dodaj vir kamere",
    "sourceEventType": "Vrsta dogodka vira",
    "onvifTopic": "Tema dogodkov ONVIF",
    "keepZone": "Ohrani trenutno cono",
    "detections": "Kanali zaznave",
    "mapTopic": "Dodaj kot diagnostiko",
    "testObserved": "Opažene zaznave",
    "addDetection": "Dodaj vir zaznave",
    "unknownTopics": "Nepreslikane teme ONVIF",
    "snapshotAlt": "Posnetek za nastavitev kamere",
    "saved": "Nastavitve kamere so shranjene.",
    "identity": "Stabilna identiteta vira",
    "empty": "Še ni upravljanih kamer.",
    "cameraEntity": "Entiteta kamere Home Assistant (neobvezno)",
    "errors": {
      "onvif_ptz_busy": "Drugo gibanje PTZ je v teku.",
      "onvif_credentials_invalid": "Vnesite uporabniško ime in geslo kamere.",
      "onvif_endpoint_invalid": "Vnesite veljaven lokalni gostitelj in vrata ONVIF.",
      "onvif_connect_timeout": "Kamera ONVIF se ni odzvala pravočasno.",
      "onvif_ptz_failed": "Ukaz PTZ ni uspel. Zaznava ni prizadeta.",
      "onvif_endpoint_already_managed": "Ta končna točka ONVIF je že upravljana v RUBISE.",
      "sensor_binding_conflict": "Ta entiteta je že vezana na drug upravljani senzor.",
      "camera_zone_required": "Pred uporabo te zaznave za alarm izberite cono.",
      "camera_test_already_active": "Preizkus zaznave kamere že teče. Najprej ga ustavite.",
      "onvif_discovery_failed": "Odkrivanje ONVIF ni uspelo; naslov kamere vnesite ročno.",
      "camera_detection_entity_missing": "Entiteta zaznave trenutno ni na voljo v Home Assistant.",
      "onvif_probe_busy": "Teče preveč preizkusov povezave s kamerami. Poskusite znova čez kratek čas.",
      "onvif_ptz_unsupported": "Ta profil kamere ne podpira varnega neprekinjenega gibanja PTZ.",
      "camera_detection_source_conflict": "Ta vir zaznave je že dodeljen drugemu kanalu kamere.",
      "camera_save_failed": "Nastavitve kamere ni bilo mogoče shraniti. Nobena sprememba ni bila uporabljena.",
      "onvif_discovery_unavailable": "Lokalno odkrivanje ONVIF ni na voljo; naslov kamere vnesite ročno.",
      "onvif_connect_failed": "Povezava s kamero ONVIF ni uspela. Preverite njen naslov in poverilnice.",
      "camera_event_type_required": "Pred uporabo tega dogodka za opozorila ali alarme vnesite natančno vrsto dogodka vira.",
      "onvif_already_in_home_assistant": "Ta kamera ONVIF je že nastavljena v Home Assistant. Namesto tega uporabite njene entitete HA.",
      "onvif_dependency_unavailable": "Neobvezne knjižnice ONVIF ni bilo mogoče namestiti. Zaznave kamer Home Assistant niso prizadete.",
      "onvif_ptz_stop_failed": "Ukaz za ustavitev PTZ ni uspel. Preverite položaj kamere; časovna omejitev na napravi bi morala ustaviti gibanje."
    },
    "onvifItem": "Element dogodka ONVIF (natančen vnos, npr. ishuman)",
    "snapshotPrivacy": "RUBISE tega predogleda za nastavitev ne shranjuje.",
    "error": "Operacije kamere ni bilo mogoče dokončati.",
    "snapshotUnavailable": "Home Assistant za to kamero ne ponuja posrednika za posnetke.",
    "forgetConfirm": "Naj pozabim to kamero in vse shranjene neposredne poverilnice ONVIF?",
    "snapshotFailed": "Zahteva za posnetek ni uspela; zaznava kamere ni prizadeta.",
    "noDetections": "Nobeni viri zaznave niso nastavljeni. Dodajte podprto entiteto Home Assistant.",
    "discoveryUnavailable": "Odkrivanje kamer ni na voljo. Upravljane zaznave kamer ostajajo aktivne.",
    "intro": "Zaznave kamer uporabite kot alarmne senzorje in opozorila. Video v živo obravnava Home Assistant.",
    "manualMediaNote": "Viri samo z videom ne zagotavljajo zaznav. Za uporabo v alarmu povežite binarni senzor ali entiteto dogodka.",
    "monitor": "Nadzor",
    "manage": "Upravljanje",
    "previous": "Prejšnja",
    "next": "Naslednja",
    "seconds": "sekund",
    "off": "Izklopljeno",
    "detectedAt": "Zaznano",
    "capturedAt": "Zajeto",
    "refreshPreview": "Osveži sliko",
    "noPreview": "Predogleda še ni",
    "captureFailed": "Zajem ni uspel",
    "eventStills": "Slike zaznav",
    "captureInterval": "Samodejni predogled",
    "noEventStills": "Ni slik zaznav",
    "captureQueued": "Zajem slike je v čakalni vrsti.",
    "eventStillAlt": "Slika zaznave kamere",
    "captureOnDetection": "Ob tej zaznavi zajemi sliko",
    "actionsMore": "Več dejanj",
    "overview": "Pregled",
    "diagnostics": "Diagnostika",
    "useForAlerts": "Opozorila senzorjev",
    "useForAlarm": "Sprožitev alarma",
    "observedLive": "Dejavnost opažena v živo",
    "inferredType": "Vrsta izpeljana iz imena",
    "advertisedOnly": "Na voljo, še ni opaženo",
    "addOrRepairSource": "Dodaj ali popravi vir zaznave",
    "advancedSource": "Podrobnosti vira in ročna preslikava",
    "neverObserved": "Dejavnost zaznave še ni zabeležena",
    "motionWarning": "Splošno gibanje lahko sprožijo žuželke, hišni ljubljenčki ali občutljivost kamere. Pred uporabo za alarm preverite prave dogodke.",
    "access": "Mobilni dostop",
    "mobileControls": "Mobilni kontrolniki kamere",
    "mobileAccess": "Kdo lahko vidi to kamero",
    "mobileAccessModes": {
      "admin_only": "Samo skrbniki",
      "all": "Vsi mobilni profili",
      "restricted": "Samo izbrani uporabniki"
    },
    "mobileAccessAllow": "Dovoljeni uporabniki",
    "mobileAccessMode": "Pravilnik ogleda",
    "mobileAccessDeny": "Izključeni uporabniki",
    "addCatalogDetection": "Dodaj iz kataloga",
    "addManualDetection": "Dodaj ročno"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Shramba {used}; obnovitev {recovery}; prosto {free}",
      "capacityForecast": "Rast dnevnika {daily}/dan; rezerva za še {days} dni (brez povrnitve)",
      "capacityWarning": "Shramba lahko v 7 dneh doseže rezervo dnevnika.",
      "pendingMutations": "Čaka {count}; ocenjena velikost {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Izvoz ustreza omejitvam uvoznika.",
      "importWarning": "Izvoz je blizu omejitev uvoznika ali jih presega, ali pa združljivost ni znana.",
      "importNearLimit": "Izvoz ustreza, vendar je blizu omejitve velikosti uvoznika.",
      "importIncompatible": "Izvoz ne ustreza trenutnim omejitvam ali shemi uvoznika.",
      "importUnknown": "Združljivost izvoza ni znana, ker omejitev HTTP ni na voljo."
    }
  }
};
