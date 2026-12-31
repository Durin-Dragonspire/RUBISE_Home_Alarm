export default {
  "meta": {
    "id": "ro",
    "label": "Romanian",
    "nativeLabel": "Română",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panoul RUBISE Home Alarm nu s-a putut încărca."
    },
    "tabs": {
      "overview": "Prezentare generală",
      "users": "Utilizatori",
      "modes": "Moduri",
      "zones": "Zone",
      "sensors": "Senzori",
      "rfBridge": "RF Bridge",
      "devices": "Dispozitive",
      "recipes": "Rețete",
      "esphomeManager": "ESPHome Manager",
      "notifications": "Notificări",
      "sensorAlerts": "Alerte senzori",
      "system": "Sistem",
      "mqttManager": "MQTT Manager",
      "help": {
        "overview": "Starea curentă a alarmei și rezumatul configurării.",
        "users": "PIN-uri, roluri și credențiale.",
        "modes": "Comportamentul modurilor de armare.",
        "zones": "Grupuri de senzori și zone.",
        "sensors": "Senzori de alarmă gestionați.",
        "sensorAlerts": "Reguli de alertă per senzor.",
        "notifications": "Dispozitive, grupuri și reguli de notificare.",
        "recipes": "Acțiuni declanșate de alarmă și programe.",
        "devices": "Descoperă entități Home Assistant.",
        "mqttManager": "Puntea MQTT și descoperirea.",
        "rfBridge": "Împerecherea și diagnosticarea senzorilor RF integrați.",
        "esphomeManager": "Dispozitive ESPHome și generatorul YAML.",
        "system": "Setări globale.",
        "alarmCard": "Personalizează cardul de alarmă din tabloul de bord și asistentul de configurare.",
        "sos": "Constrângere silențioasă, surse de panică și incidente de urgență."
      },
      "alarmCard": "Card de alarmă",
      "sos": "SOS / Constrângere"
    },
    "common": {
      "actions": "Acțiuni",
      "add": "Adaugă",
      "adding": "Se adaugă...",
      "advancedMode": "Mod avansat",
      "alarm": "Alarmă",
      "all": "Toate",
      "apply": "Aplică",
      "available": "disponibil",
      "bindings": "asocieri",
      "cancel": "Anulează",
      "close": "Închide",
      "change": "Schimbă",
      "clear": "Golește",
      "confirm": "Confirmă",
      "conflict": "Setările au fost modificate în altă parte. Reîmprospătează și verifică înainte de salvare.",
      "continue": "Continuă",
      "copy": "Copiază",
      "copied": "copiat",
      "delete": "Șterge",
      "disable": "Dezactivează",
      "diagnostics": "Diagnosticare",
      "disabled": "dezactivat",
      "duplicate": "Duplică",
      "edit": "Editează",
      "enable": "Activează",
      "enabled": "activat",
      "error": "Eroare",
      "export": "Exportă",
      "import": "Importă",
      "inactive": "Inactiv",
      "active": "Activ",
      "id": "ID",
      "language": "Limbă",
      "loading": "Se încarcă",
      "managed": "Gestionat",
      "no": "Nu",
      "never": "niciodată",
      "none": "Niciunul",
      "refresh": "Reîmprospătează",
      "reload": "Reîncarcă",
      "remove": "Elimină",
      "replace": "Înlocuiește",
      "retry": "Reîncearcă",
      "reset": "Resetează",
      "resetStats": "Resetează statisticile",
      "save": "Salvează",
      "saved": "Salvat",
      "saving": "Se salvează...",
      "search": "Caută",
      "settings": "Setări",
      "showAll": "Afișează toate ({{count}})",
      "showAll_one": "Afișează toate ({{count}})",
      "showAll_few": "Afișează toate ({{count}})",
      "showLess": "Afișează mai puține",
      "unavailable": "indisponibil",
      "unknown": "Necunoscut",
      "unsaved": "Nesalvat",
      "validate": "Validează",
      "yes": "Da",
      "states": {
        "disarmed": "Dezarmat",
        "armed_home": "Armat acasă",
        "armed_away": "Armat plecat",
        "armed_night": "Armat noapte",
        "armed_vacation": "Armat vacanță",
        "armed_custom_bypass": "Armat (ocolire personalizată)",
        "arming_home": "Se armează acasă",
        "arming_away": "Se armează plecat",
        "arming": "Se armează",
        "pending": "În așteptare",
        "triggered": "Declanșat",
        "sos_triggered": "SOS / Constrângere declanșat",
        "sos_cleared": "SOS / Constrângere rezolvat"
      },
      "print": "Tipărește",
      "deleteConfirm": "Ștergi {{name}}?",
      "help": "Ajutor",
      "enabledLabel": "Activat",
      "disabledLabel": "Dezactivat",
      "typeToConfirm": "Introdu fraza pentru confirmare",
      "ok": "OK",
      "hide": "Ascunde"
    },
    "errors": {
      "unexpected": "A apărut o eroare neașteptată",
      "loadConfig": "Configurația nu s-a putut încărca",
      "panelSectionFailed": "Secțiunea panoului nu s-a putut încărca",
      "saveFailed": "Salvarea a eșuat",
      "adminPinRequired": "PIN-ul de administrator este necesar pentru această modificare",
      "reloadFailed": "Reîncărcarea a eșuat",
      "actionFailed": "Acțiunea a eșuat",
      "sectionFailedToLoad": "Secțiunea panoului nu s-a putut încărca",
      "sectionFailedToRender": "Secțiunea panoului nu s-a putut afișa",
      "configReloadFailed": "Reîncărcarea configurației a eșuat",
      "retry": "Reîncearcă",
      "reloadPanel": "Reîncarcă panoul",
      "resumeRecovered": "Panoul s-a recuperat după reluarea browserului",
      "activeTabUnavailable": "Secțiunea activă nu mai este disponibilă",
      "adminPinTitle": "Confirmă cu PIN-ul de administrator",
      "admin_pin_required": "PIN-ul de administrator este necesar pentru această modificare",
      "transitionRecovered": {
        "title": "Tranziția alarmei a fost recuperată",
        "message": "Operațiunea anterioară de armare nu s-a finalizat, iar alarma a fost readusă la Dezarmat."
      },
      "adminPinNotEntered": "Nesalvat. Această modificare necesită un PIN de administrator.",
      "adminPinWrong": "Nesalvat. Acel PIN de administrator este greșit.",
      "door_side_unknown": "RUBISE nu a auzit clar ușa. Deschide-o sau închide-o o dată, apoi răspunde din nou.",
      "integrated_rf_bridge_disabled": "RF Bridge este oprit. Pornește-l din setările RF Bridge.",
      "notifications_disabled": "Notificările sunt oprite. Pornește-le în Notificări.",
      "notification_device_disabled": "Acest dispozitiv nu primește încă alerte RUBISE. Activează-l mai întâi.",
      "no_enabled_notification_targets": "Niciun dispozitiv nu este activat încă pentru notificări.",
      "pin_already_in_use": "Acest PIN este deja folosit. Alege altul.",
      "invalid_pin_format": "Un PIN are între 4 și 10 cifre."
    },
    "overview": {
      "currentState": "Stare curentă",
      "armDisarm": "Armare / Dezarmare",
      "dashboards": "Tablou de bord",
      "enterPin": "Introdu PIN-ul",
      "pinRequired": "PIN necesar",
      "submit": "Trimite",
      "cancelAction": "Anulează",
      "noActiveZones": "Nicio zonă activă",
      "sensorsOnline": "Senzori online",
      "zonesCovered": "Zone acoperite",
      "recentActivity": "Activitate recentă",
      "cards": {
        "notificationTargets": "Destinații de notificare",
        "sensorSummary": "Rezumatul senzorilor",
        "systemSetup": "Configurarea sistemului",
        "automationSummary": "Rezumatul automatizărilor",
        "companionTargets": "Destinații de notificare Companion",
        "cameras": "Camere gestionate"
      },
      "metrics": {
        "enabled": "Activate",
        "available": "Disponibile",
        "unavailable": "Indisponibile",
        "total": "Total",
        "managed": "Gestionate",
        "known": "Cunoscute",
        "alerts": "Alerte",
        "armModes": "Moduri de armare",
        "visibleZones": "Zone vizibile",
        "admins": "Administratori",
        "otherUsers": "Alți utilizatori",
        "alarmActions": "Acțiuni alarmă",
        "inputAdapters": "Adaptoare de intrare",
        "schedules": "Programe",
        "targets": "Destinații",
        "alertRules": "Reguli de alertă",
        "users": "Utilizatori",
        "reactions": "Reacții",
        "actionSchedules": "Programe de acțiuni",
        "vacationSchedules": "Programe de vacanță",
        "alarmSchedules": "Programe de alarmă",
        "paired": "Împerecheate",
        "warnings": "Avertismente",
        "bursts": "Rafale",
        "runtime": "Runtime",
        "devices": "Dispozitive",
        "panels": "Panouri"
      },
      "status": {
        "allTargetsReachable": "Toate destinațiile activate sunt accesibile",
        "noEnabledTargets": "Nicio destinație de notificare activată",
        "noActiveSensorAlerts": "Nicio alertă activă a senzorilor",
        "historyPanelEnabled": "Panoul Istoric este activat",
        "historyPanelDisabled": "Panoul Istoric este dezactivat",
        "noAutomationRecipes": "Nicio rețetă de automatizare configurată",
        "moreUnavailable": "încă {{count}} de indisponibile",
        "moreUnavailable_one": "încă {{count}} indisponibilă",
        "moreUnavailable_few": "încă {{count}} indisponibile",
        "armModesEnabled": "{{count}} de moduri de armare activate",
        "armModesEnabled_one": "{{count}} mod de armare activat",
        "armModesEnabled_few": "{{count}} moduri de armare activate",
        "usersGuests": "{{users}} utilizatori, {{guests}} invitați",
        "reactionsSchedules": "{{reactions}} reacții, {{schedules}} programe",
        "targetsCount": "{{count}} de destinații",
        "targetsCount_one": "{{count}} destinație",
        "targetsCount_few": "{{count}} destinații",
        "knownSensorsCount": "{{count}} de senzori cunoscuți",
        "knownSensorsCount_one": "{{count}} senzor cunoscut",
        "knownSensorsCount_few": "{{count}} senzori cunoscuți",
        "sensorAlertsCount": "{{count}} de alerte ale senzorilor",
        "sensorAlertsCount_one": "{{count}} alertă a senzorilor",
        "sensorAlertsCount_few": "{{count}} alerte ale senzorilor",
        "actionTargetsCount": "{{count}} de destinații de acțiune",
        "actionTargetsCount_one": "{{count}} destinație de acțiune",
        "actionTargetsCount_few": "{{count}} destinații de acțiune"
      },
      "hero": {
        "title": "Starea curentă a alarmei",
        "description": "Prezentarea generală este un tablou de bord pentru starea de funcționare și navigare. Pentru comenzile de armare/dezarmare folosește Smart Alarm Card.",
        "ready": "Pregătit",
        "protected": "Protejat",
        "pending": "Se armează sau așteaptă",
        "triggered": "Alarmă declanșată",
        "triggeredBy": "Declanșată de {{sensor}}",
        "exitDelay": "Întârziere la ieșire: {{seconds}} s",
        "entryDelay": "Întârziere la intrare: {{seconds}} s",
        "waiting": "Se așteaptă actualizarea",
        "lastActivity": "Ultima activitate: {{sensor}} · {{time}}",
        "noActivity": "Nicio activitate recentă a senzorilor"
      },
      "actions": {
        "openAlarmCard": "Deschide Cardul de alarmă",
        "openHistory": "Deschide Istoricul",
        "enableHistory": "Activează Istoricul",
        "openNotifications": "Deschide Notificările",
        "openSensors": "Deschide Senzorii",
        "openSensorAlerts": "Deschide Alertele senzorilor",
        "openSystem": "Deschide Sistemul",
        "openUsers": "Deschide Utilizatorii",
        "openRecipes": "Deschide Rețetele",
        "openRfBridge": "Deschide RF Bridge",
        "openEspHome": "Deschide ESPHome Manager"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Necesită atenție",
        "critical": "Critic",
        "neutral": "Stare"
      },
      "health": {
        "title": "Starea sistemului",
        "description": "Carduri compacte de stare pentru principalele subsisteme RUBISE Home Alarm.",
        "notifications": {
          "title": "Destinații de notificare",
          "ok": "Toate destinațiile activate sunt accesibile",
          "unavailable": "{{count}} de destinații indisponibile",
          "unavailable_one": "{{count}} destinație indisponibilă",
          "unavailable_few": "{{count}} destinații indisponibile",
          "disabled": "Notificările sunt dezactivate"
        },
        "sensors": {
          "title": "Rezumatul senzorilor",
          "ok": "Niciun senzor activ raportat",
          "active": "{{count}} de senzori activi",
          "active_one": "{{count}} senzor activ",
          "active_few": "{{count}} senzori activi"
        },
        "system": {
          "title": "Configurarea sistemului",
          "ok": "Configurarea de bază pare pregătită",
          "historyOff": "Panoul Istoric este dezactivat"
        },
        "automation": {
          "title": "Rezumatul automatizărilor",
          "summary": "{{reactions}} reacții · {{schedules}} programe",
          "invalid": "{{count}} de programe nevalide",
          "invalid_one": "{{count}} program nevalid",
          "invalid_few": "{{count}} programe nevalide"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Runtime activ",
          "enabled": "Activat, se așteaptă activitate",
          "disabled": "RF Bridge integrat este dezactivat"
        },
        "esphome": {
          "title": "ESPHome Manager",
          "summary": "{{count}} de dispozitive gestionate",
          "summary_one": "{{count}} dispozitiv gestionat",
          "summary_few": "{{count}} dispozitive gestionate",
          "empty": "Niciun dispozitiv gestionat"
        }
      },
      "attention": {
        "title": "Necesită atenție",
        "description": "Elemente cu acțiune posibilă, cu motiv și impact clare.",
        "notificationsDisabled": {
          "title": "Notificările sunt dezactivate",
          "description": "RUBISE este configurat să nu trimită notificări.",
          "reason": "Comutatorul global Notificări este oprit.",
          "impact": "Evenimentele de alarmă, SOS și Alertă senzor pot fi totuși înregistrate, dar nimeni nu va fi notificat prin destinațiile configurate."
        },
        "noNotificationTargets": {
          "title": "Nicio destinație de notificare configurată",
          "description": "Nu există nicio destinație pentru livrarea alertelor.",
          "reason": "Nu este configurată nicio aplicație mobilă, niciun serviciu notify și nicio destinație de tip eveniment personalizat.",
          "impact": "Chiar dacă notificările sunt activate, RUBISE nu are unde să trimită mesajele de alarmă sau de alertă a senzorilor."
        },
        "notificationUnavailable": {
          "title": "{{count}} de destinații de notificare indisponibile",
          "title_one": "{{count}} destinație de notificare indisponibilă",
          "title_few": "{{count}} destinații de notificare indisponibile",
          "description": "Una sau mai multe destinații de notificare activate nu pot fi contactate în prezent.",
          "reason": "{{count}} de destinații activate raportează că sunt indisponibile sau lipsește informația despre disponibilitate.",
          "reason_one": "{{count}} destinație activată raportează că este indisponibilă sau lipsește informația despre disponibilitate.",
          "reason_few": "{{count}} destinații activate raportează că sunt indisponibile sau lipsește informația despre disponibilitate.",
          "impact": "Notificările importante de alarmă sau de alertă a senzorilor pot să nu ajungă la toate dispozitivele sau serviciile vizate."
        },
        "noManagedSensors": {
          "title": "Niciun senzor de alarmă gestionat",
          "description": "Alarma nu are un inventar de senzori gestionați de evaluat.",
          "reason": "Nu este configurat niciun senzor gestionat de RUBISE.",
          "impact": "Zonele și modurile de alarmă nu pot proteja locuința până când nu sunt adăugați și atribuiți senzori."
        },
        "activeSensors": {
          "title": "{{count}} de senzori activi",
          "title_one": "{{count}} senzor activ",
          "title_few": "{{count}} senzori activi",
          "description": "Senzorii sunt activi cât timp starea alarmei îi face relevanți.",
          "reason": "Alarma este armată, se armează, este în așteptare sau declanșată, iar {{count}} de senzori sunt activi.",
          "reason_one": "Alarma este armată, se armează, este în așteptare sau declanșată, iar {{count}} senzor este activ.",
          "reason_few": "Alarma este armată, se armează, este în așteptare sau declanșată, iar {{count}} senzori sunt activi.",
          "impact": "Senzorii deschiși sau activi pot afecta pregătirea, întârzierea la intrare/ieșire sau contextul declanșării curente."
        },
        "sensorAlertsDisabled": {
          "title": "Alerte senzori configurate, dar dezactivate",
          "description": "Alertele silențioase de prezență sunt configurate, dar nu se vor declanșa.",
          "reason": "Există {{count}} de reguli de alertă a senzorilor, deși funcția Alerte senzori este dezactivată.",
          "reason_one": "Există {{count}} regulă de alertă a senzorilor, deși funcția Alerte senzori este dezactivată.",
          "reason_few": "Există {{count}} reguli de alertă a senzorilor, deși funcția Alerte senzori este dezactivată.",
          "impact": "Alarma principală nu se schimbă, dar aceste reguli doar de notificare nu vor notifica atunci când senzorii sau zonele corespunzătoare devin active."
        },
        "historyDisabled": {
          "title": "Panoul Istoric este dezactivat",
          "description": "Panoul nativ Istoric detaliat nu este înregistrat.",
          "reason": "Setarea panoului Istoric alarmă este oprită.",
          "impact": "Prezentarea generală poate arăta în continuare un scurt rezumat al activității recente, dar cronologiile detaliate, reluarea, hărțile termice și exporturile nu sunt disponibile din bara laterală."
        },
        "noAdmins": {
          "title": "Niciun utilizator administrator configurat",
          "description": "Niciun utilizator RUBISE nu are în prezent rolul de administrator.",
          "reason": "Lista Utilizatori nu conține niciun utilizator cu rol de administrator.",
          "impact": "Fluxurile de gestionare și recuperare pot deveni neclare, deoarece acțiunile rezervate administratorilor necesită un cont de administrator."
        },
        "invalidSchedules": {
          "title": "{{count}} de programe nevalide",
          "title_one": "{{count}} program nevalid",
          "title_few": "{{count}} programe nevalide",
          "description": "Unele programe din Rețete nu au putut fi înregistrate de planificator.",
          "reason": "{{count}} de programe au o configurație nevalidă a orei, zilei, acțiunii sau a siguranței.",
          "reason_one": "{{count}} program are o configurație nevalidă a orei, zilei, acțiunii sau a siguranței.",
          "reason_few": "{{count}} programe au o configurație nevalidă a orei, zilei, acțiunii sau a siguranței.",
          "impact": "Aceste programe nu vor rula până când configurația lor nu este corectată."
        },
        "noNextRun": {
          "title": "{{count}} de programe nu au o următoare rulare",
          "title_one": "{{count}} program nu are o următoare rulare",
          "title_few": "{{count}} programe nu au o următoare rulare",
          "description": "Unele programe activate nu sunt planificate să mai ruleze.",
          "reason": "{{count}} de programe sunt activate, dar nu au nicio oră de rulare viitoare.",
          "reason_one": "{{count}} program este activat, dar nu are nicio oră de rulare viitoare.",
          "reason_few": "{{count}} programe sunt activate, dar nu au nicio oră de rulare viitoare.",
          "impact": "Programul poate fi lăsat intenționat în afara domeniului sau poate avea nevoie de ajustarea zilelor, orei, acțiunilor ori a limitelor de mod."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge dezactivat, cu senzori împerecheați",
          "description": "Există senzori RF împerecheați, dar runtime-ul RF Bridge integrat este oprit.",
          "reason": "RF Bridge are senzori împerecheați stocați, deși preluarea RF integrată este dezactivată.",
          "impact": "Definițiile senzorilor RF stocați rămân, dar activitatea RF în timp real nu va fi procesată prin puntea integrată."
        },
        "rfWarnings": {
          "title": "{{count}} de avertismente RF Bridge",
          "title_one": "{{count}} avertisment RF Bridge",
          "title_few": "{{count}} avertismente RF Bridge",
          "description": "Diagnosticarea RF Bridge a găsit grupuri de avertismente care pot necesita verificare.",
          "reason": "{{count}} de grupuri de avertismente RF Bridge sunt raportate în prezent.",
          "reason_one": "{{count}} grup de avertismente RF Bridge este raportat în prezent.",
          "reason_few": "{{count}} grupuri de avertismente RF Bridge sunt raportate în prezent.",
          "impact": "Unii senzori RF pot avea probleme de mapare, recunoaștere, suprimare sau de capacitate de declanșare."
        },
        "esphomeWarnings": {
          "title": "{{count}} de avertismente ESPHome",
          "title_one": "{{count}} avertisment ESPHome",
          "title_few": "{{count}} avertismente ESPHome",
          "description": "ESPHome Manager a generat avertismente sau există avertismente la nivel de dispozitiv.",
          "reason": "{{count}} de avertismente ESPHome sunt raportate în prezent.",
          "reason_one": "{{count}} avertisment ESPHome este raportat în prezent.",
          "reason_few": "{{count}} avertismente ESPHome sunt raportate în prezent.",
          "impact": "Panourile generate sau modulele gestionate pot funcționa în continuare, dar configurația lor ar trebui verificată înainte de a te baza pe ele."
        },
        "labels": {
          "reason": "Motiv:",
          "impact": "De ce contează:"
        },
        "dismiss": "Ascunde",
        "dismissAria": "Ascunde {{title}}",
        "dismissedDescription": "Notificările curente sunt ascunse. Vor reapărea dacă se schimbă starea de funcționare asociată.",
        "showDismissed": "Arată elementele ascunse ({{count}})",
        "showDismissed_one": "Arată elementul ascuns ({{count}})",
        "showDismissed_few": "Arată elementele ascunse ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}” nu notifică pe nimeni",
          "description": "Această notificare este activată, dar niciunul dintre grupurile ei nu are un telefon sau o destinație activată.",
          "reason": "Fiecare grup din această regulă este gol, sau dispozitivele lui sunt dezactivate ori nu sunt atribuite unui administrator.",
          "impact": "Când se întâmplă asta, RUBISE o înregistrează, dar nimeni nu primește o notificare. Adaugă un dispozitiv în grup sau alege alt grup."
        }
      },
      "registry": {
        "description": "Starea operațională curentă, din verificări comune ale backendului. Sistemele opționale în stare bună rămân compacte.",
        "openConfiguration": "Verifică configurația",
        "healthySystems": "Sisteme în stare bună ({{count}})",
        "healthySystems_one": "Sisteme în stare bună ({{count}})",
        "healthySystems_few": "Sisteme în stare bună ({{count}})",
        "loading": "Se încarcă starea sistemului.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Necesită atenție",
          "critical": "Critic",
          "unknown": "Necunoscut",
          "disabled": "Dezactivat",
          "not_configured": "Neconfigurat"
        },
        "categories": {
          "core_protection": "Protecție de bază",
          "communications": "Comunicații",
          "automation": "Automatizare",
          "integrity": "Integritate și întreținere"
        },
        "providers": {
          "alarm_runtime": "Runtime alarmă",
          "protection_coverage": "Acoperirea protecției",
          "sensors": "Senzori",
          "credentials_access": "Credențiale și acces",
          "notifications": "Livrarea notificărilor",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Rețete și programe",
          "sensor_alerts": "Alerte senzori",
          "storage": "Starea stocării",
          "backup_recovery": "Copie de rezervă și recuperare",
          "sos_duress": "SOS / Constrângere",
          "capability_registry": "Acțiuni alarmă",
          "guided_test": "Test ghidat al alarmei",
          "phone_departure": "Plecarea telefonului",
          "history_retention": "Păstrarea istoricului",
          "configuration_sync": "Sincronizarea configurației",
          "cameras": "Camere"
        },
        "summary": {
          "sos": "Incident SOS activ: {{active}}",
          "phoneDeparture": "{{rules}} reguli Smart Arm; {{profiles}} profiluri de locație",
          "capabilities": "{{targets}} destinații înregistrate; {{unavailable}} indisponibile",
          "sync": "Revizia configurației {{revision}} este sincronizată",
          "history": "Păstrarea istoricului: {{days}} zile",
          "guidedTest": "Starea testului ghidat: {{status}}",
          "alarmRuntime": "Stare curentă: {{state}}",
          "protection": "{{modes}} moduri activate protejează {{sensors}} senzori",
          "sensors": "{{enabled}} activați; {{unavailable}} indisponibili",
          "notifications": "{{available}} din {{eligible}} destinații activate sunt accesibile",
          "mqtt": "{{subscriptions}} abonamente active",
          "rfBridge": "{{paired}} senzori împerecheați; runtime activ: {{runtime}}",
          "esphome": "{{enabled}} dispozitive activate; {{unavailable}} indisponibile; {{unknown}} în așteptarea stării în timp real",
          "recipes": "{{active}} automatizări active; {{invalid}} nevalide",
          "sensorAlerts": "{{rules}} reguli; {{suspended}} suspendate",
          "storage": "Scrierile în stocarea canonică sunt monitorizate",
          "backup": "{{snapshots}} instantanee de recuperare disponibile",
          "checkFailed": "Această verificare a stării nu a putut fi finalizată",
          "unknown": "Starea de funcționare este momentan necunoscută",
          "access": "{{users}} utilizatori; {{admins}} administratori",
          "cameras": "{{enabled}} detecții de cameră în uz; {{unavailable}} indisponibile",
          "sosClear": "Niciun incident SOS activ · destinații de livrare: {{targets}}",
          "sosActive": "Incident SOS activ · destinații de livrare: {{targets}}",
          "rfBridgeRunning": "Receptor în funcțiune · senzori împerecheați: {{paired}}",
          "rfBridgeStopped": "Receptor oprit · senzori împerecheați: {{paired}}"
        },
        "metrics": {
          "needs_review": "Necesită verificare",
          "active_incident": "Incident activ",
          "delivery_targets": "Destinații de livrare",
          "profiles": "Profiluri",
          "targets": "Destinații",
          "revision": "Revizie",
          "retention_days": "Zile de păstrare",
          "active_session": "Sesiune activă",
          "state": "Stare",
          "transition": "Tranziție",
          "enabled_modes": "Moduri activate",
          "protected_sensors": "Senzori protejați",
          "zones": "Zone",
          "enabled": "Activate",
          "unavailable": "Indisponibile",
          "active": "Active",
          "users": "Utilizatori",
          "admins": "Administratori",
          "reachable": "Accesibile",
          "needs_attention": "Necesită atenție",
          "unknown": "Necunoscute",
          "subscriptions": "Abonamente",
          "available": "Disponibile",
          "paired": "Împerecheate",
          "runtime": "Runtime",
          "warnings": "Avertismente",
          "invalid": "Nevalide",
          "rules": "Reguli",
          "suspended": "Suspendate",
          "write_failures": "Scrieri eșuate",
          "blocked": "Scrieri blocate",
          "recovery_snapshots": "Instantanee de recuperare",
          "history_pending": "Istoric în așteptarea salvării",
          "oldest_unsaved_seconds": "Cea mai veche modificare nesalvată",
          "unmerged_bytes": "Istoric încă nefuzionat",
          "merge_failures": "Fuziuni eșuate",
          "cleanup_backlog": "Curățare restantă",
          "rf_pending": "Învățare RF în așteptarea salvării",
          "rf_unmerged_bytes": "Învățare RF încă nefuzionată",
          "rf_commit_ms": "Ora ultimei salvări RF",
          "rf_cleanup_backlog": "Curățare RF restantă",
          "pending_mutation_estimated_bytes": "Dimensiunea modificărilor nesalvate",
          "pending_mutation_count": "Modificări nesalvate",
          "capacity_warning": "Spațiu pe disc redus",
          "capacity_available": "Verificarea discului funcționează",
          "recovery_archive_bytes": "Dimensiunea arhivei de recuperare"
        },
        "issues": {
          "guidedTest": {
            "title": "Ultimul test ghidat necesită verificare",
            "description": "{{count}} de elemente de test au eșuat sau necesită verificarea unui administrator.",
            "description_one": "{{count}} element de test a eșuat sau necesită verificarea unui administrator.",
            "description_few": "{{count}} elemente de test au eșuat sau necesită verificarea unui administrator.",
            "impact": "Protecția nu trebuie considerată complet verificată până când aceste elemente de test nu sunt rezolvate."
          },
          "alarmUnavailable": {
            "title": "Runtime-ul alarmei este indisponibil",
            "description": "Entitatea principală a alarmei nu este încărcată în prezent.",
            "impact": "Nu te poți baza pe starea alarmei și pe acțiunile de siguranță până când runtime-ul nu își revine."
          },
          "transition": {
            "title": "Tranziția alarmei necesită verificare",
            "description": "Diagnosticarea tranzițiilor raportează o stare watchdog inconsistentă sau eșuată.",
            "impact": "Este posibil ca o întârziere la intrare sau la ieșire să nu se încheie conform așteptărilor."
          },
          "noModes": {
            "title": "Niciun mod de alarmă nu este activat",
            "description": "Protecția nu poate fi armată, deoarece toate modurile de alarmă sunt dezactivate.",
            "impact": "Locuința nu are niciun mod de protecție armată utilizabil."
          },
          "sensorsUnavailable": {
            "title": "{{count}} de senzori activați sunt indisponibili",
            "title_one": "{{count}} senzor activat este indisponibil",
            "title_few": "{{count}} senzori activați sunt indisponibili",
            "description": "Senzorii de protecție configurați lipsesc sau sunt indisponibili în Home Assistant.",
            "impact": "Zonele afectate pot să nu raporteze activitatea de intruziune."
          },
          "notificationTarget": {
            "title": "O destinație de notificare necesită atenție",
            "description": "Destinația activată este indisponibilă în prezent ({{reason}}).",
            "impact": "Mesajele de alarmă sau SOS direcționate către această destinație pot să nu ajungă."
          },
          "mqtt": {
            "title": "MQTT este activat, dar indisponibil",
            "description": "Puntea MQTT nu poate folosi în prezent integrarea MQTT din Home Assistant.",
            "impact": "Intrările și ieșirile MQTT configurate pot înceta să se actualizeze."
          },
          "rfRuntime": {
            "title": "Runtime-ul RF Bridge este inactiv",
            "description": "RF Bridge integrat este activat, dar nu rulează niciun runtime.",
            "impact": "Activitatea senzorilor RF împerecheați poate să nu ajungă la alarmă."
          },
          "esphome": {
            "title": "{{name}} este indisponibil",
            "description": "RUBISE nu poate confirma că acest dispozitiv funcționează. Un dispozitiv funcțional contactează RUBISE cel puțin o dată pe minut, iar în ultima vreme nu a ajuns nimic. Home Assistant îl poate arăta în continuare ca disponibil.",
            "impact": "Este posibil ca acest panou sau modul să nu primească sau să nu trimită actualizări ale alarmei."
          },
          "sensorAlerts": {
            "title": "Regulile de alertă a senzorilor necesită reparare manuală",
            "description": "{{count}} de reguli și-au pierdut dependențele de notificare, care nu pot fi restaurate automat.",
            "description_one": "{{count}} regulă și-a pierdut dependențele de notificare, care nu pot fi restaurate automat.",
            "description_few": "{{count}} reguli și-au pierdut dependențele de notificare, care nu pot fi restaurate automat.",
            "impact": "Aceste reguli nu vor livra alerte până când destinațiile lor nu sunt verificate."
          },
          "sensorAlertsSuspended": {
            "title": "Regulile de alertă a senzorilor sunt suspendate temporar",
            "description": "{{count}} de reguli așteaptă dispozitive de notificare eliminate.",
            "description_one": "{{count}} regulă așteaptă dispozitive de notificare eliminate.",
            "description_few": "{{count}} reguli așteaptă dispozitive de notificare eliminate.",
            "impact": "Aceste reguli rămân în siguranță, dar nu pot livra până nu revine o rută eligibilă."
          },
          "storage": {
            "title": "Scrierile în stocarea canonică eșuează",
            "description": "RUBISE a detectat {{count}} de erori consecutive de scriere în stocare.",
            "description_one": "RUBISE a detectat {{count}} eroare de scriere în stocare.",
            "description_few": "RUBISE a detectat {{count}} erori consecutive de scriere în stocare.",
            "impact": "Modificările de configurație pot să nu supraviețuiască unei reporniri; verifică imediat starea stocării."
          },
          "backup": {
            "title": "Recuperarea din copia de rezervă a eșuat",
            "description": "Cel mai recent jurnal de restaurare raportează o recuperare sau o revenire eșuată.",
            "impact": "Integritatea configurației trebuie verificată înainte de o altă restaurare."
          },
          "checkFailed": {
            "title": "O verificare a stării sistemului a eșuat",
            "description": "Un subsistem nu și-a putut calcula starea curentă.",
            "impact": "Celelalte rezultate ale verificării rămân valabile, dar starea acestui subsistem este necunoscută."
          },
          "history": {
            "title": "Păstrarea istoricului este nevalidă",
            "description": "Istoricul alarmei este activat, dar perioada de păstrare nu este validă.",
            "impact": "Curățarea sau păstrarea istoricului nu poate funcționa previzibil până când setarea nu este corectată."
          },
          "sos": {
            "title": "SOS nu are nicio rută de notificare",
            "impact": "Mesajele de urgență nu pot fi livrate până când nu este restabilită o rută de notificare.",
            "description": "Un incident SOS sau de constrângere este activ, dar nicio destinație de notificare activată nu este eligibilă."
          },
          "capabilities": {
            "title": "Destinațiile Acțiunilor alarmă necesită verificare",
            "description": "{{count}} de destinații de acțiune activate sunt indisponibile în mod explicit.",
            "description_one": "{{count}} destinație de acțiune activată este indisponibilă în mod explicit.",
            "description_few": "{{count}} destinații de acțiune activate sunt indisponibile în mod explicit.",
            "impact": "Rețetele sau comenzile care folosesc aceste destinații pot să nu se finalizeze."
          },
          "phoneDeparture": {
            "title": "Profilurile Plecarea telefonului necesită verificare",
            "description": "{{count}} de profiluri Smart Arm sau de locație au dependențe nevalide.",
            "description_one": "{{count}} profil Smart Arm sau de locație are dependențe nevalide.",
            "description_few": "{{count}} profiluri Smart Arm sau de locație au dependențe nevalide.",
            "impact": "Armarea pe baza plecării poate să nu ruleze până când aceste profiluri nu sunt reparate."
          },
          "cameraDetection": {
            "title": "{{count}} de intrări de detecție ale camerelor sunt indisponibile",
            "title_one": "{{count}} intrare de detecție a camerei este indisponibilă",
            "title_few": "{{count}} intrări de detecție ale camerelor sunt indisponibile",
            "impact": "Canalele de alarmă sau de alertă ale camerelor afectate nu pot raporta detecții noi.",
            "description": "O entitate de detecție a camerei configurată lipsește sau este indisponibilă în Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Niciun senzor nu îți protejează casa",
            "description": "Ai senzori, dar niciun mod de armare activat nu îi folosește.",
            "impact": "Armarea nu va detecta nimic până când un mod nu supraveghează o zonă cu senzori."
          },
          "sensorAlertsNoPhone": {
            "description": "Reguli de alertă fără nimeni de anunțat: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} are nevoie de firmware nou",
            "description": "Firmware-ul acestui dispozitiv este prea vechi pentru această versiune RUBISE, așa că nimic din ce trimite nu ajunge. Deschide ESPHome Manager în panoul RUBISE, generează din nou fișierul dispozitivului și scrie-l pe dispozitiv.",
            "impact": "Până atunci, o tastatură sau un cititor nu poate arma sau dezarma, iar un releu nu transmite senzorii săi de 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Senzorii de 433 MHz pot arăta o stare veche",
            "description": "Niciun releu nu este confirmat ca funcțional, așa că RUBISE nu primește nimic de la senzorii tăi de 433 MHz ({{count}}). Fiecare continuă să arate ultima stare.",
            "impact": "O ușă deschisă poate apărea ca închisă, iar acești senzori nu pot declanșa alarma."
          }
        },
        "details": "Detalii ({{count}})",
        "details_one": "Detalii ({{count}})",
        "details_few": "Detalii ({{count}})",
        "noConfigured": "Niciun sistem configurat"
      },
      "activity": {
        "title": "Activitate recentă",
        "description": "O vedere ușoară a activității recente a senzorilor. Deschide Istoricul pentru jurnalul complet de evenimente.",
        "empty": "Nicio activitate recentă nu este disponibilă încă.",
        "unknownTime": "Oră necunoscută",
        "justNow": "chiar acum",
        "minutesAgo": "acum {{count}} de min",
        "minutesAgo_one": "acum {{count}} minut",
        "minutesAgo_few": "acum {{count}} min",
        "hoursAgo": "acum {{count}} de h",
        "hoursAgo_one": "acum {{count}} oră",
        "hoursAgo_few": "acum {{count}} h"
      },
      "quickActions": {
        "title": "Acțiuni rapide",
        "description": "Sari la zona potrivită de configurare sau gestionare.",
        "sensors": "Senzori",
        "sensorAlerts": "Alerte senzori",
        "notifications": "Notificări",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "recipes": "Rețete",
        "alarmCard": "Card de alarmă",
        "history": "Istoric",
        "guidedTest": "Rulează testul ghidat al alarmei"
      }
    },
    "users": {
      "title": "Utilizatori",
      "addUser": "Adaugă utilizator",
      "editUser": "Editează utilizatorul",
      "name": "Nume",
      "role": "Rol",
      "pin": "PIN",
      "adminPin": "PIN de administrator",
      "adminPinAddHelp": "Necesar pentru a autoriza adăugarea unui utilizator",
      "accountEnabled": "Cont activat",
      "noUsers": "Niciun utilizator configurat",
      "credentials": "Credențiale",
      "credentialEnrollment": "Înrolarea credențialelor",
      "pinLockout": "Blocarea PIN-ului",
      "sosDuressMode": "Modul SOS / Constrângere",
      "sosSources": "Surse SOS",
      "rfidTags": "Taguri RFID",
      "fingerprints": "Amprente",
      "roles": {
        "admin": "Administrator",
        "user": "Utilizator",
        "guest": "Invitat"
      },
      "errors": {
        "adminPinRequiredAdd": "PIN-ul de administrator este necesar pentru a adăuga utilizatori",
        "nameRequired": "Numele este obligatoriu",
        "pinRequired": "PIN-ul este obligatoriu",
        "pinMin4": "PIN-ul trebuie să aibă cel puțin 4 cifre",
        "addFailed": "Adăugarea utilizatorului a eșuat",
        "saveFailed": "Salvarea utilizatorului a eșuat",
        "currentAdminPinRequired": "PIN-ul curent de administrator este necesar",
        "newPinRequired": "PIN-ul nou este obligatoriu",
        "pinsDoNotMatch": "PIN-urile nu se potrivesc",
        "changePinFailed": "Schimbarea PIN-ului a eșuat",
        "adminPinRequiredRemove": "PIN-ul de administrator este necesar pentru a elimina utilizatori",
        "removeFailed": "Eliminarea utilizatorului a eșuat",
        "lockoutMaxFailures": "Numărul maxim de eșecuri trebuie să fie între 1 și 50",
        "lockoutInitial": "Durata inițială a blocării trebuie să fie între 1 și 86400 de secunde",
        "lockoutMultiplier": "Multiplicatorul trebuie să fie între 1 și 100",
        "confirmDefaultSosPin": "Confirmă PIN-ul SOS implicit înainte de a activa SOS",
        "adminPinRequired": "PIN-ul de administrator este necesar",
        "sosPinMin6": "PIN-ul SOS trebuie să aibă cel puțin 6 cifre",
        "pickManagedSensor": "Alege mai întâi un senzor gestionat",
        "managedSensorNotFound": "Senzorul gestionat nu a fost găsit",
        "selectManagedPanel": "Selectează un panou de alarmă gestionat",
        "credentialStartFailed": "Pornirea înrolării a eșuat",
        "credentialUpdateFailed": "Actualizarea credențialei a eșuat",
        "credentialRemoveFailed": "Eliminarea credențialei a eșuat",
        "credentialCancelFailed": "Anularea înrolării a eșuat",
        "fingerprint_slot_in_use": "O altă amprentă folosește acum acest slot. Șterge această amprentă și înrolează din nou degetul.",
        "enrollment_active": "O altă înrolare este încă în curs. Anuleaz-o mai întâi sau așteaptă să se termine."
      },
      "lockout": {
        "enable": "Activează blocarea",
        "enableHelp": "Blochează accesul după eșecuri repetate ale PIN-ului",
        "logFailedAttempts": "Înregistrează încercările eșuate",
        "logFailedAttemptsHelp": "Înregistrează fiecare PIN greșit în istoricul de activitate",
        "maxFailures": "Număr maxim de eșecuri înainte de blocare",
        "maxFailuresHelp": "PIN-uri greșite consecutive care declanșează prima blocare",
        "initialDuration": "Durata inițială a blocării",
        "initialDurationHelp": "Cât durează prima blocare",
        "escalationMultiplier": "Multiplicator de escaladare",
        "escalationMultiplierHelp": "Fiecare blocare ulterioară durează de atâtea ori mai mult",
        "units": {
          "failures": "eșecuri",
          "seconds": "secunde",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Sursele SOS ar trebui să fie intrări dedicate doar pentru urgențe. Când aici este folosit un senzor gestionat, acesta este mutat într-o zonă SOS ascunsă și exclus din toate modurile normale de alarmă.",
        "activeIncident": "Incident activ: {{type}} la {{time}}",
        "noActiveIncident": "Niciun incident SOS activ",
        "enable": "Activează modul SOS / Constrângere",
        "enableHelp": "Permite PIN-ului de constrângere și surselor configurate să creeze incidente SOS",
        "confirmDefaultPin": "Confirmă PIN-ul SOS implicit",
        "confirmDefaultPinHelp": "Necesar înainte de activare, cât timp un PIN de urgență folosește încă valoarea implicită.",
        "enablePin": "Activează PIN-ul SOS",
        "enablePinHelp": "Recunoaște PIN-ul SOS dedicat pentru acțiunile de armare și dezarmare",
        "allowDuringLockout": "Permite în timpul blocării",
        "allowDuringLockoutHelp": "Permite folosirea PIN-ului SOS și a PIN-ului de constrângere în timpul blocării PIN-ului. După 3 PIN-uri greșite, toate PIN-urile sunt blocate până la sfârșitul blocării.",
        "pinBehavior": "Comportamentul PIN-ului",
        "pinBehaviorHelp": "Dezarmarea silențioasă este destinată situațiilor de dezarmare forțată",
        "sourceBehavior": "Comportamentul sursei",
        "sourceBehaviorHelp": "SOS de sine stătător lasă starea alarmei neschimbată",
        "silentDisarm": "Dezarmare silențioasă",
        "standaloneSos": "SOS de sine stătător",
        "logIncidents": "Înregistrează incidentele SOS",
        "logIncidentsHelp": "Stochează intrările în jurnalul de audit SOS, accesibil doar administratorilor",
        "requireAdminClear": "Cere PIN de administrator pentru rezolvare",
        "requireAdminClearHelp": "Când este activată, rezolvarea unui incident necesită un PIN de administrator",
        "notifyGroupsHelp": "Destinații pentru regula de notificare sos_triggered",
        "notifyDevices": "Notifică dispozitivele",
        "notifyDevicesHelp": "Destinații directe de dispozitive pentru regula de notificare sos_triggered",
        "noEnabledDevices": "Niciun dispozitiv activat",
        "noSources": "Nicio sursă SOS configurată",
        "sourceMetaManaged": "Senzor gestionat {{id}} - {{summary}}",
        "sourceMetaLegacy": "sursă moștenită",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Schimbă PIN-ul SOS",
        "addSource": "Adaugă sursă",
        "changePinTitle": "Schimbă PIN-ul SOS",
        "newPin": "PIN SOS nou",
        "confirmPin": "Confirmă PIN-ul SOS",
        "pinMinHelp": "Minimum 6 cifre",
        "clearIncidentTitle": "Rezolvă incidentul SOS",
        "clearWarning": "Rezolvarea SOS confirmă incidentul activ.",
        "clearAdminDisabled": "Cerința PIN-ului de administrator este dezactivată pentru operațiunile de rezolvare.",
        "clearPolicyTitle": "Politica de rezolvare",
        "clearPolicyWarning": "Modificarea acestei setări necesită un PIN de administrator.",
        "addSourceTitle": "Adaugă sursă SOS",
        "editSourceTitle": "Editează sursa SOS",
        "sourceDialogWarning": "Sursele SOS trebuie mai întâi adăugate ca senzori gestionați în filele Senzori sau Dispozitive. Alege aici un senzor dedicat doar pentru urgențe; va fi scos din zonele normale și plasat în zona SOS ascunsă.",
        "sourceDialogHelp": "Senzorul selectat poate declanșa SOS din evenimente RF Bridge, asocieri de entități HA, surse de evenimente externe sau injectări manuale/personalizate de senzori, atât timp cât aceste intrări se rezolvă la acest senzor gestionat.",
        "pickManagedSensor": "Alege sursa senzorului gestionat...",
        "noManagedSensors": "Nu sunt disponibili senzori gestionați. Adaugă mai întâi intrarea de urgență în Senzori sau Dispozitive, apoi revino aici.",
        "supportedThrough": "Acceptat prin: {{summary}}",
        "movedToTab": "Comportamentul SOS și Constrângere se configurează acum în fila SOS / Constrângere. Credențialele utilizatorilor rămân aici; comportamentul de urgență, sursele și instrumentele pentru incidente se află în fluxul dedicat.",
        "openSosTab": "Deschide SOS / Constrângere"
      },
      "dialogs": {
        "changePinTitle": "Schimbă PIN-ul - {{name}}",
        "currentAdminPin": "PIN-ul curent de administrator",
        "newPin": "PIN nou",
        "confirmNewPin": "Confirmă PIN-ul nou",
        "removeUserTitle": "Elimină utilizatorul - {{name}}",
        "removeUserWarning": "Aceasta îl elimină definitiv pe {{name}} din sistem. Numele lui nu va mai apărea în viitoarele intrări din jurnalul de activitate. Pentru a păstra istoricul intact și a preveni accesul, folosește în schimb Editează -> dezactivează contul.",
        "removalAuthHelp": "Necesar pentru a autoriza eliminarea",
        "removeUser": "Elimină utilizatorul"
      },
      "credentialsPanel": {
        "help": "Credențialele hardware urmează permisiunile existente ale rolului acestui utilizator.",
        "addTag": "Adaugă tag",
        "addRfid": "Adaugă RFID",
        "addFingerprint": "Adaugă amprentă",
        "rfidTags": "Taguri RFID",
        "fingerprints": "Amprente",
        "tagIdentities": "Identități de tag",
        "noRfid": "Nicio credențială RFID atribuită.",
        "noFingerprints": "Nicio credențială de amprentă atribuită.",
        "noTagIdentities": "Nicio identitate de tag unificată atribuită.",
        "rfidTag": "Tag RFID",
        "fingerprint": "Amprentă",
        "tagIdentity": "Identitate de tag",
        "noTagAliases": "Fără aliasuri",
        "linkAlias": "Asociază alias",
        "revokeAlias": "Revocă aliasul",
        "deleteAlias": "Șterge aliasul",
        "revoked": "Revocat",
        "unverified": "Neverificat",
        "finger": "Deget {{id}}",
        "maskedUidUnavailable": "UID mascat indisponibil",
        "panel": "Panou {{id}}",
        "confidence": "Încredere {{value}}",
        "created": "Creată {{value}}",
        "lastUsed": "Ultima utilizare {{value}}",
        "noActiveEnrollment": "Nicio înrolare de credențiale activă.",
        "fingerprintEnrollmentActive": "Înrolarea amprentei este activă",
        "rfidEnrollmentActive": "Înrolarea RFID este activă",
        "tagEnrollmentActive": "Înrolarea tagului este activă",
        "enrollmentUser": "Utilizator: {{user}}",
        "enrollmentPanel": "Panou: {{panel}}",
        "enrollmentReader": "Cititor: {{reader}}",
        "enrollmentStarted": "Început: {{time}}",
        "enrollmentExpires": "Expiră: {{time}}",
        "fingerSlot": "Slot de deget: {{id}}",
        "tagScanProgress": "Scanări de tag capturate: {{count}} din 2. Scanează același tag a doua oară pentru a-l verifica.",
        "tagScanProgress_one": "Scanări de tag capturate: {{count}} din 2. Scanează același tag a doua oară pentru a-l verifica.",
        "tagScanProgress_few": "Scanări de tag capturate: {{count}} din 2. Scanează același tag a doua oară pentru a-l verifica.",
        "capturedAlias": "Alias capturat: {{value}}",
        "cancelEnrollment": "Anulează înrolarea",
        "addCredentialTitle": "Adaugă {{type}} - {{user}}",
        "addTagTitle": "Adaugă tag - {{user}}",
        "linkAliasTitle": "Asociază alias - {{name}}",
        "enrollHelp": "Pornește o fereastră de înrolare de 3 minute pe panoul de alarmă gestionat selectat. Următorul {{event}} se asociază cu acest utilizator.",
        "tagEnrollHelp": "Pornește o fereastră ghidată de înrolare a unui tag. Scanările din timpul înrolării sunt capturate doar pentru configurare și nu vor arma sau dezarma alarma. Scanează același tag de două ori, apoi confirmă.",
        "linkAliasHelp": "Aceasta asociază un alias nou, specific cititorului, cu identitatea de tag selectată. Identitatea și permisiunile existente rămân aceleași.",
        "fingerprintCompletion": "finalizarea înrolării amprentei",
        "rfidScan": "Scanare tag RFID",
        "selectPanel": "Selectează panoul de alarmă gestionat...",
        "defaultHaTagReader": "Cititorul de taguri implicit din Home Assistant",
        "labelOptional": "Etichetă (opțional)",
        "fingerprintLabelHelp": "Nume prietenos pentru această amprentă stocată",
        "rfidLabelHelp": "Nume prietenos pentru acest tag stocat",
        "tagIdentityLabelHelp": "Nume prietenos pentru această identitate de tag unificată",
        "startEnrollment": "Începe înrolarea",
        "startTagEnrollment": "Începe înrolarea tagului",
        "starting": "Se pornește...",
        "confirmTagTitle": "Confirmă înrolarea tagului",
        "confirmTagHelp": "Confirmă aliasul verificat al tagului {{value}}. ID-urile brute ale tagurilor nu sunt niciodată afișate sau stocate în acest panou.",
        "confirmTag": "Confirmă tagul",
        "confirming": "Se confirmă...",
        "confirmTagFailed": "Confirmarea înrolării tagului a eșuat.",
        "tagProtection": "Protecția tagului",
        "compositeProtected": "Protejat prin UID + NDEF",
        "compositeProtectedHelp": "Verificarea compusă strictă necesită același UID hardware și conținut NDEF complet, în ordine, pe un cititor PN532.",
        "uidOnlyLegacy": "Doar UID · mai slab",
        "uidOnlyLegacyHelp": "Această credențială veche verifică doar UID-ul hardware și poate fi clonată. Rescanează-o de două ori cu un cititor PN532 pentru a o actualiza.",
        "compositeEnrollmentHelp": "Acest cititor PN532 va salva o amprentă strictă UID + NDEF complet după două scanări care se potrivesc.",
        "uidOnlyEnrollmentWarning": "Acest cititor nu poate verifica NDEF. Înrolarea va fi doar cu UID și oferă o protecție mai slabă împotriva clonării.",
        "tagDetails": "Detalii sigure despre tag",
        "haUuidPresent": "UUID-ul tagului Home Assistant este prezent",
        "haUuidAbsent": "Fără UUID de tag Home Assistant",
        "uidStage": "UID hardware",
        "ndefStage": "Conținut NDEF",
        "haUuidStage": "UUID Home Assistant",
        "notRequired": "Nu este necesar",
        "revokeAliasTitle": "Revocă aliasul tagului",
        "revokeAliasHelp": "Revocarea {{value}} dezactivează acest alias, dar păstrează istoricul de audit și înregistrarea identității tagului.",
        "deleteAliasTitle": "Șterge aliasul tagului",
        "deleteAliasHelp": "Ștergerea {{value}} elimină acest alias din identitate. Folosește revocarea dacă vrei o înregistrare dezactivată, vizibilă.",
        "removeRfidTitle": "Elimină tagul RFID",
        "removeFingerprintTitle": "Elimină amprenta",
        "removeHelp": "Aceasta elimină {{name}}. Eliminarea amprentei șterge și slotul din cititorul fizic, înainte de eliminarea mapării din backend.",
        "removing": "Se elimină...",
        "cancelTitle": "Anulează înrolarea credențialei",
        "cancelHelp": "Anularea din aceeași sesiune de obicei nu necesită un PIN de administrator. Dacă backendul cere unul, introdu-l aici și încearcă din nou.",
        "adminPinOptional": "PIN de administrator (opțional)",
        "cancelling": "Se anulează...",
        "enrollmentErrors": {
          "wrong_reader": "Scanează de la cititorul selectat.",
          "wrong_source": "Scanează de la tipul de sursă selectat.",
          "reader_enrollment_disabled": "Înrolarea este dezactivată pentru acest cititor.",
          "credential_value_missing": "Scanarea nu a inclus o valoare de tag utilizabilă.",
          "enrollment_mismatch": "A doua scanare nu s-a potrivit cu prima. Scanează din nou același tag.",
          "ndef_unavailable": "Cititorul nu a putut citi mesajul NDEF cerut de această credențială.",
          "ndef_malformed": "Tagul a returnat conținut NDEF malformat.",
          "ndef_too_large": "Mesajul NDEF depășește limita de siguranță de 2 KiB.",
          "reader_cannot_verify_composite": "Cititorul selectat nu poate verifica o credențială compusă de tag. Folosește un cititor PN532 cu firmware RUBISE actual.",
          "ha_tag_uuid_invalid": "Mesajul NDEF conține un UUID de tag Home Assistant nevalid.",
          "device_failed": "Modulul de amprentă nu a putut finaliza înrolarea.",
          "fingerprint_slot_owned": "Această amprentă este deja înregistrată pentru un utilizator RUBISE. Nu s-a modificat nimic.",
          "storage_write_failed": "Modulul nu a putut salva șablonul amprentei. Verifică modulul și încearcă din nou.",
          "features_not_found": "Senzorul nu a putut extrage suficiente detalii ale amprentei. Repoziționează degetul și încearcă din nou.",
          "sensor_error": "Senzorul de amprentă a respins operațiunea de înrolare. Verifică conexiunea lui și încearcă din nou.",
          "image_too_messy": "Imaginea amprentei a fost prea neclară. Curăță senzorul, repoziționează degetul și încearcă din nou.",
          "invalid_slot": "Modulul a respins slotul de amprentă selectat. Reîmprospătează inventarul sloturilor salvate și încearcă din nou.",
          "scans_do_not_match": "Cele două scanări de amprentă nu s-au potrivit. Nu a fost înrolat nimic; încearcă din nou cu același deget și repoziționează-l între scanări.",
          "wrong_reader_named": "Scanarea a venit de la {{reader}}. Scanează la cititorul selectat sau anulează și alege {{reader}}.",
          "wrong_reader_disabled": "Scanarea a venit de la {{reader}}, care este dezactivat. Anulează, activează {{reader}} în „Asocieri cu cititoare”, apoi alege-l când reiei înrolarea.",
          "credential_used_by_action_tag": "Această etichetă rulează deja acțiuni, așa că nu poate fi o etichetă personală."
        },
        "tagVerified": "Tag verificat - 2 din 2 scanări care se potrivesc au fost capturate.",
        "waitingForConfirmation": "Se așteaptă confirmarea administratorului.",
        "confirmationExpiresIn": "Confirmarea expiră în: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN-ul de administrator nu a fost acceptat. Tagul verificat încă așteaptă confirmarea.",
          "config_lock_required": "Este necesară autorizarea Blocare configurație.",
          "enrollment_not_found": "Această sesiune de înrolare nu mai există. Pornește din nou înrolarea.",
          "enrollment_not_verified": "Scanează același tag de două ori înainte de confirmare.",
          "enrollment_expired": "Fereastra de scanare a tagului a expirat. Pornește din nou înrolarea.",
          "confirmation_expired": "Fereastra de confirmare a expirat. Pornește din nou înrolarea.",
          "credential_missing": "Credențiala verificată nu mai este disponibilă. Pornește din nou înrolarea.",
          "credential_already_assigned_same_user": "Acest tag este deja atribuit acestui utilizator.",
          "credential_already_assigned_other_user": "Acest tag este deja atribuit altui utilizator RUBISE. Elimină-l sau transferă-l înainte de a înrola din nou.",
          "user_not_found": "Utilizatorul selectat nu mai există.",
          "reader_not_found": "Cititorul de taguri selectat nu mai există.",
          "reader_disabled": "Cititorul de taguri selectat este dezactivat.",
          "storage_failed": "Credențiala nu a putut fi salvată. Tagul verificat rămâne disponibil; încearcă din nou.",
          "instance_reloaded": "Înrolarea a fost anulată deoarece RUBISE Home Alarm s-a reîncărcat. Pornește din nou înrolarea."
        },
        "fingerprintSavedAs": "Salvată ca {{label}}.",
        "enrollmentExpiresIn": "Înrolarea expiră în: {{time}}",
        "fingerprintSuccess": "Amprenta a fost înrolată cu succes.",
        "fingerprintFailed": "Înrolarea amprentei s-a încheiat: {{reason}}",
        "fingerprintProgress": "Captura de amprentă {{current}} din {{total}} a fost acceptată.",
        "fingerprintReposition": "Ridică degetul, repoziționează-l și scanează din nou.",
        "fingerprintReady": "Pune același deget pe senzor de {{total}} ori. După fiecare captură acceptată, ridică degetul și repoziționează-l.",
        "fingerprintFinalizing": "Ambele scanări au fost acceptate. Se verifică șablonul salvat și se finalizează asocierea lui protejată...",
        "tagReaderChoiceHelp": "Alege cititorul pe care vei scana tagul. După ce pornești înrolarea, scanează tagul de două ori.",
        "tagScanFirst": "Scanează tagul pe cititorul selectat.",
        "tagReviewHelp": "Verifică detaliile, apoi pornește înrolarea și scanează tagul de două ori pe acest cititor.",
        "tagEnrolled": "Tag înrolat",
        "rfidEnrolled": "Credențială RFID înrolată",
        "fingerprintEnrolled": "Amprentă înrolată",
        "enrollmentFailed": "Înrolarea nu s-a finalizat",
        "enrollmentEnded": "Înrolarea s-a încheiat: {{reason}}",
        "panelScannerGroup": "Scaner de pe panoul de alarmă",
        "panelScannerBusy": "{{panel}} (ocupat)",
        "panelScannerHelp": "Panoul afișează numele persoanei și înregistrează următorul cod QR, cod de bare sau tag NFC pe care îl citește. O singură scanare este suficientă.",
        "copyNote": "Codurile QR și codurile de bare tipărite pot fi copiate. Folosește-le acolo unde o copie reprezintă un risc acceptabil.",
        "panelScanTitle": "Scanează pe un panou de alarmă",
        "panelScanWaiting": "Se așteaptă o scanare pe {{panel}}.",
        "panelScanRegistered": "Înregistrat: {{value}}",
        "panelScanSameUser": "Această persoană are deja acest cod sau tag.",
        "panelScanOtherUser": "Acest cod sau tag aparține deja altcuiva. Nu s-a modificat nimic.",
        "panelScanExpired": "Nu s-a scanat nimic la timp.",
        "panelScanCancelled": "Cererea de scanare a fost anulată.",
        "panelScanAction": "Scanează pe panoul de alarmă",
        "panelScannerChoose": "Sau scanează cu o tabletă-panou de alarmă:",
        "panelScanHold": "{{panel}} cere acum o scanare pentru {{user}}. Ține codul QR, codul de bare sau tagul NFC în fața camerei sau a cititorului NFC.",
        "panelScanHelp": "Înregistrează un cod QR, un cod de bare sau un tag NFC cu camera sau cititorul NFC al unei tablete care rulează aplicația RUBISE ca Panou de alarmă. O singură scanare este suficientă. Administratorii o pot face și în aplicația RUBISE, la Instrumente → Etichete.",
        "panelScanNoPanels": "Încă nu este conectat niciun Panou de alarmă. Dă unei tablete rolul de Panou de alarmă în aplicația RUBISE pentru a scana cu ea aici."
      },
      "temporaryAccess": {
        "title": "Acces temporar",
        "addGuest": "Adaugă invitat temporar",
        "enable": "Activează accesul temporar",
        "help": "Limitează acest utilizator și toate credențialele lui la o fereastră de timp. Expirarea respinge accesul, dar nu dezactivează și nu șterge utilizatorul.",
        "starts": "Începe",
        "ends": "Se încheie",
        "timezone": "Fus orar",
        "quickDuration": "Durată rapidă",
        "sharedGuestWarning": "Conturile de invitat comune reduc acuratețea auditului, deoarece mai multe persoane pot folosi același PIN sau tag.",
        "quick2h": "2 ore",
        "quick4h": "4 ore",
        "quick1d": "1 zi",
        "quickWeekend": "Weekend",
        "quick1w": "1 săptămână",
        "credentialsFollow": "Credențialele acestui utilizator urmează aceeași fereastră de acces temporar.",
        "unlimited": "Acces nelimitat",
        "activeUntil": "Activ până la {{time}}",
        "startsAt": "Începe {{time}}",
        "expiredAt": "A expirat {{time}}",
        "status": {
          "unlimited": "Nelimitat",
          "active": "Temporar activ",
          "scheduled": "Programat",
          "expired": "Expirat",
          "disabled": "Dezactivat"
        },
        "errors": {
          "endRequired": "Alege o oră de încheiere pentru accesul temporar",
          "invalidRange": "Ora de încheiere a accesului temporar trebuie să fie după ora de început"
        },
        "filters": {
          "all": "Toți",
          "active": "Activi",
          "scheduled": "Programați",
          "expired": "Expirați",
          "disabled": "Dezactivați",
          "temporary": "Doar temporari"
        },
        "noFilterMatches": "Niciun utilizator nu corespunde acestui filtru"
      },
      "modern": {
        "summary": {
          "total": "Utilizatori",
          "active": "Activi",
          "expired": "Expirați",
          "scheduled": "Programați",
          "temporary": "Temporari",
          "disabled": "Dezactivați"
        },
        "status": {
          "active": "Activ",
          "expired": "Expirat",
          "scheduled": "Programat",
          "disabled": "Dezactivat"
        },
        "noPin": "Fără PIN",
        "setPin": "Setează PIN-ul",
        "temporary": "Temporar",
        "editUser": "Editează utilizatorul",
        "configured": "Configurat",
        "managePin": "Gestionează PIN-ul",
        "expandUser": "Extinde {{name}}",
        "changePin": "Schimbă PIN-ul",
        "filterLabel": "Filtrează utilizatorii",
        "search": "Caută utilizatori",
        "userEnabled": "Utilizator activat",
        "collapseUser": "Restrânge {{name}}",
        "accessWindow": "Fereastră de acces",
        "userId": "ID utilizator: {{id}}",
        "currentAccess": "Acces curent",
        "authentication": "Autentificare",
        "notConfigured": "Neconfigurat",
        "lockoutPolicy": "Politică de blocare",
        "pinConfigured": "PIN configurat",
        "securityStatus": "Stare de securitate",
        "credentialSummary": "{{count}} de credențiale",
        "credentialSummary_one": "{{count}} credențială",
        "credentialSummary_few": "{{count}} credențiale",
        "credentialAccess": "Acces cu credențiale",
        "summaryLabel": "Rezumatul accesului utilizatorilor",
        "accessPermissions": "Acces și permisiuni",
        "noCredentials": "Nicio credențială atribuită",
        "sharedLockoutPolicy": "Folosește politica de blocare a PIN-ului a sistemului",
        "removalImpact": "Credențiale afectate de eliminarea utilizatorului",
        "noMatches": "Niciun utilizator nu corespunde acestor filtre sau căutări.",
        "roleDescriptions": {
          "guest": "Acces limitat la alarmă, conform rolului configurat și ferestrei de acces.",
          "user": "Acces standard la controlul alarmei, conform permisiunilor rolului configurat.",
          "admin": "Acces complet la configurare și la controlul alarmei, în funcție de cerințele PIN și Blocare configurație. Profilurile de administrator pot modifica orice setare și pot deschide configurația din aplicație. Pentru utilizarea zilnică, atribuie un profil de Utilizator."
        },
        "roleChangeWarning": "Schimbarea rolului din {{from}} în {{to}} modifică ceea ce poate autoriza acest utilizator.",
        "pinInactiveHelp": "Acest PIN rămâne stocat, dar nu poate autoriza acțiuni cât timp utilizatorul este inactiv.",
        "securitySummary": "Accesul curent este {{status}}. {{count}} de credențiale hardware moștenesc rolul și fereastra de acces ale acestui utilizator.",
        "securitySummary_one": "Accesul curent este {{status}}. {{count}} credențială hardware moștenește rolul și fereastra de acces ale acestui utilizator.",
        "securitySummary_few": "Accesul curent este {{status}}. {{count}} credențiale hardware moștenesc rolul și fereastra de acces ale acestui utilizator.",
        "noCredentialsHelp": "Adaugă un tag, o credențială RFID sau o amprentă pentru a lăsa cititoarele de încredere compatibile să identifice acest utilizator.",
        "disableWarning": "Dezactivarea acestui utilizator împiedică imediat PIN-ul și credențialele lui să autorizeze acțiuni de alarmă.",
        "subtitle": "Gestionează permisiunile utilizatorilor, PIN-urile, accesul temporar și credențialele, precum taguri, RFID și amprente.",
        "pinSecurityHelp": "PIN-urile autorizează acțiunile de alarmă acceptate și rămân supuse blocării PIN-ului și stării de acces a acestui utilizator.",
        "adminManagementNote": "Profilurile de administrator pot modifica orice setare și pot deschide configurația din aplicație. Pentru utilizarea zilnică, atribuie un profil de Utilizator."
      },
      "credentialsManager": {
        "usersTab": "Utilizatori",
        "credentialsTab": "Credențiale",
        "summary": {
          "total": "Total",
          "enabled": "Active",
          "disabled": "Dezactivate",
          "fingerprint": "Amprente",
          "tag": "Taguri",
          "rfid": "RFID",
          "action_tag": "Etichete de acțiune"
        },
        "filterBySource": "Filtrează după sursă",
        "filters": {
          "fingerprint": "Amprente",
          "active": "Active",
          "signed_out": "Deconectate",
          "disabled": "Dezactivate",
          "expired": "Expirate",
          "needs_attention": "Necesită atenție",
          "all": "Toate credențialele",
          "tag": "Taguri",
          "rfid": "RFID",
          "action_tag": "Rulează acțiuni"
        },
        "types": {
          "fingerprint": "Amprentă",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Rulează acțiuni"
        },
        "status": {
          "active": "Activă",
          "signed_out": "Deconectată",
          "disabled": "Dezactivată",
          "revoked": "Revocată",
          "expired": "Expirată",
          "scheduled": "Programată",
          "needs_attention": "Necesită atenție",
          "confirmed": "Confirmată",
          "pending_cleanup": "Curățare în așteptare",
          "offline": "Cititor offline"
        },
        "continue": "Continuă",
        "created": "Creată",
        "confirmAction": "Confirmă",
        "owner": "Proprietar",
        "aliases": "Aliasuri",
        "allUsers": "Toți utilizatorii",
        "lastUsed": "Ultima utilizare",
        "allReaders": "Toate cititoarele",
        "allSources": "Toate sursele",
        "lastReader": "Ultimul cititor",
        "neverUsed": "Încă nefolosită",
        "chooseUser": "Alege un utilizator",
        "addCredential": "Adaugă credențială",
        "filterByUser": "Filtrează după utilizator",
        "readerBinding": "Asociere cu cititorul",
        "testCredential": "Testează pregătirea",
        "credentialType": "Tipul credențialei",
        "allowedActions": "Acțiuni permise",
        "readerBindings": "Asocieri cu cititoare",
        "filterByReader": "Filtrează după cititor",
        "effectiveStatus": "Stare efectivă",
        "actionTitles": {
          "enable": "Activează credențiala",
          "delete": "Șterge credențiala",
          "binding_enable": "Activează asocierea cu cititorul",
          "binding_disable": "Dezactivează asocierea cu cititorul",
          "disable": "Dezactivează credențiala",
          "policy": "Editează politica de autorizare"
        },
        "title": "Manager de credențiale",
        "manageUser": "Gestionează credențialele",
        "summaryLabel": "Rezumatul credențialelor",
        "search": "Caută credențiale",
        "userAccess": "Fereastra de acces a utilizatorului",
        "hardwareAuthority": "Proprietatea hardware",
        "identityDetails": "Identitate și acces",
        "attentionOnly": "Doar cele care necesită atenție",
        "fingerprintBinding": "{{reader}} · șablon {{slot}}",
        "navigationLabel": "Utilizatori și credențiale",
        "anyReader": "Orice cititor compatibil",
        "filterByTypeStatus": "Filtrează după tip sau stare",
        "activity": "Activitate recentă și test",
        "expandCredential": "Extinde detaliile credențialei",
        "collapseCredential": "Restrânge detaliile credențialei",
        "inheritRole": "Moștenește permisiunile rolului utilizatorului",
        "noActivity": "Nicio activitate recentă a credențialei.",
        "security": "Securitate și autoritate hardware",
        "testing": "Se verifică pregătirea credențialei...",
        "testFailed": "Testul de pregătire a credențialei a eșuat.",
        "empty": "Nicio credențială nu corespunde acestor filtre.",
        "actionHelp": {
          "binding_enable": "Activează această asociere hardware pentru {{name}}.",
          "disable": "Dezactivează {{name}} fără a-i șterge aliasurile sau asocierile hardware.",
          "delete": "Șterge definitiv {{name}}. Asocierile hardware trebuie eliminate mai întâi.",
          "binding_disable": "Dezactivează această asociere hardware fără a șterge șablonul dispozitivului.",
          "enable": "Activează {{name}} și permite-i să urmeze politica de acces curentă a proprietarului.",
          "policy": "Alege cum se comportă {{name}} după o scanare reușită. Această suprascriere are prioritate față de valoarea implicită a sistemului, cu excepția cazului în care o asociere specifică unui cititor o suprascrie."
        },
        "noAliases": "Niciun alias nu este asociat cu această identitate.",
        "noBindings": "Nicio asociere cu cititoare hardware.",
        "chooseUserError": "Alege utilizatorul căruia îi aparține această credențială.",
        "emptyHelp": "Șterge filtrele sau adaugă o credențială fără PIN.",
        "testNeedsAttention": "Nepregătită: {{status}}. Nu a fost efectuată nicio acțiune de alarmă.",
        "userSummary": "{{total}} în total · {{tag}} taguri · {{rfid}} RFID · {{fingerprint}} amprente",
        "testReady": "Pregătită. Acest test nu a armat, nu a dezarmat și nu a autentificat nicio acțiune.",
        "userSummaryHelp": "PIN-urile rămân separate. Tagurile, credențialele RFID și amprentele sunt gestionate central.",
        "subtitle": "Gestionează într-un singur loc identitățile fără PIN, aliasurile, asocierile cu cititoarele, accesul, înrolarea și activitatea recentă a credențialelor.",
        "hardwareAuthorityHelp": "RUBISE deține credențiala logică și politica de acces. Cititorul sau dispozitivul ESPHome deține în continuare șablonul fizic de amprentă/RFID.",
        "aliasBindingSummary": "Aliasuri: {{aliases}} · Asocieri cu cititoare: {{bindings}}",
        "authorization": {
          "behavior": "Comportament",
          "authenticationPolicy": "Politica de autentificare",
          "directAction": "Acțiune directă",
          "addBinding": "Adaugă asociere",
          "scope": "Domeniul permisiunii",
          "readerTrust": "Încrederea în cititor",
          "chooseReader": "Alege cititorul",
          "chooseCredential": "Alege credențiala",
          "directActionType": "Tipul acțiunii directe",
          "systemDefaults": "Valori implicite sigure ale sistemului",
          "editPolicy": "Politica de autorizare",
          "disarmedAction": "Acțiune cât timp alarma este dezarmată",
          "controlSurfaces": "Suprafețe de control permise",
          "window": "Fereastra de autorizare (secunde)",
          "readerOverrides": "Suprascrieri pentru credențiale și cititoare",
          "noOverrides": "Nicio suprascriere a cititorului specifică unei credențiale.",
          "systemDefaultsHelp": "Folosit doar când nici credențiala, nici asocierea cu cititorul nu aleg un comportament."
        },
        "help": {
          "precedenceTitle": "Prioritatea politicilor",
          "privacyTitle": "Confidențialitate și siguranță",
          "trustTitle": "Încrederea în cititor este un plafon",
          "title": "Ghidul de autorizare a credențialelor",
          "directActionTitle": "Acțiuni directe și sensibile la stare",
          "ownershipTitle": "Identitate și proprietate hardware",
          "nextActionTitle": "Autorizarea următoarei acțiuni, de unică folosință",
          "intro": "Managerul de credențiale este singurul loc în care RUBISE atribuie credențiale fără PIN și hotărăște ce poate face o prezentare reușită.",
          "trustBody": "Încrederea limitează autoritatea maximă pe care o poate exercita un cititor. Nu alege niciodată singură Doar identificare, Autorizează următoarea acțiune sau Acțiune directă.",
          "precedenceBody": "Mai întâi se aplică o suprascriere activată pentru credențială și cititor, apoi valoarea implicită a credențialei, apoi cea a sistemului. Câmpurile moștenite trec la nivelul următor.",
          "ownershipBody": "RUBISE deține identitatea logică, aliasurile, accesul și autorizarea. Paginile MQTT, ESPHome și Home Assistant dețin doar transportul cititorului sau configurația hardware fizică.",
          "directActionBody": "Acțiunea directă folosește imediat fluxul normal al alarmei. Modul sensibil la stare armează doar cât timp alarma este dezarmată și cere dezarmarea cât timp este în așteptare, declanșată sau armată. Dacă starea alarmei este necunoscută, nu face nicio acțiune.",
          "nextActionBody": "Autorizează următoarea acțiune creează o singură aprobare în memorie pentru suprafețele de control configurate și fereastra de timp. Prima încercare permisă care se potrivește o consumă. Este ștearsă la reîncărcare și nu este niciodată stocată în copiile de rezervă.",
          "privacyBody": "Datele publice conțin doar aliasuri mascate și activitate sigură. PIN-urile, UID-urile brute, șabloanele de amprentă, secretele și aprobările din timpul execuției nu sunt expuse niciodată aici. Toate acțiunile aplică în continuare accesul utilizatorului, permisiunile, starea alarmei și verificările senzorilor."
        },
        "enrollmentHelp": "Pornește o înrolare ghidată, prezintă credențiala la cititorul selectat și urmează numărătoarea inversă în timp real și pașii de confirmare.",
        "userGroupSummary": "{{count}} de credențiale · {{active}} active",
        "userGroupSummary_one": "{{count}} credențială · {{active}} activă",
        "userGroupSummary_few": "{{count}} credențiale · {{active}} active",
        "userGroupAttention": "{{count}} necesită atenție",
        "userGroupAttention_one": "{{count}} necesită atenție",
        "userGroupAttention_few": "{{count}} necesită atenție"
      },
      "profileAuth": {
        "setupRequired": "Configurare necesară",
        "configured": "Configurat",
        "allowed": "Permisă",
        "unlink": "Dezasociază",
        "password": "Parolă",
        "haUser": "Utilizator Home Assistant",
        "linkHaUser": "Asociază utilizator HA",
        "pinLogin": "Autentificare cu PIN",
        "resetPassword": "Resetează parola",
        "heading": "Autentificare în profil - {{name}}",
        "personalActivation": "Activarea telefonului personal",
        "setupCodeTitle": "Cod unic de configurare a parolei",
        "noLinks": "Niciun utilizator Home Assistant nu este asociat.",
        "adminApprovalRequired": "Este necesară aprobarea administratorului",
        "personalRegistration": "Permite înregistrarea telefonului personal",
        "setupCodeHelp": "Acest cod este afișat o singură dată și expiră în 15 minute.",
        "personalRegistrationHelp": "Utilizatorul poate activa telefoane personale noi. Telefoanele existente nu sunt revocate când aceasta este dezactivată.",
        "haLinkWarning": "Oricine se poate autentifica într-un cont Home Assistant comun poate accesa automat acest profil RUBISE de pe un dispozitiv personal aprobat.",
        "passwordRequired": "Necesită o parolă pentru aplicație. Administratorii nu se pot autentifica în aplicație cu PIN-ul alarmei; resetează parola pentru a le da un cod de configurare unic.",
        "open": "Autentificare în profil"
      },
      "absence": {
        "open": "Absent…",
        "manage": "Absență…",
        "badge": "Absent",
        "badgeUntil": "Absent până la {until}",
        "dialogTitle": "{name} este în absență",
        "explain": "Marchează pe cineva ca Absent cât timp lipsește, de exemplu într-o călătorie. Totul revine singur când absența se termină.",
        "effectAlerts": "Telefoanele lui nu primesc notificări de alarmă.",
        "effectDeparture": "Plecarea telefonului îl ignoră: propriile reguli de plecare sunt oprite și el nu blochează și nu întârzie niciodată armarea pentru ceilalți.",
        "effectSos": "Alertele SOS și de constrângere îl ajung în continuare dacă este destinatar SOS.",
        "effectApp": "Poate în continuare să deschidă aplicația, să vadă alarma și să-și folosească PIN-ul.",
        "untilDate": "Până la o dată și o oră",
        "until": "Absent până la",
        "untilTurnedOff": "Până când cineva o încheie",
        "pinHelp": "Este nevoie de un PIN de administrator pentru a începe, a modifica sau a încheia o absență.",
        "pinRequired": "Introdu un PIN de administrator.",
        "untilInvalid": "Alege o dată și o oră valide.",
        "untilPast": "Încheierea trebuie să fie în viitor.",
        "noAdminWarning": "Fiecare administrator ar fi absent, deci nimeni nu ar primi alerte de securitate, cum ar fi încercările eșuate de PIN.",
        "start": "Marchează ca absent",
        "update": "Salvează modificările",
        "end": "Încheie absența",
        "saveFailed": "Absența nu a putut fi salvată.",
        "badgeOnHold": "Absent · în așteptare",
        "householdOnHold": "Toți membrii gospodăriei ar fi atunci marcați ca Absent, așa că Absent este pus în așteptare: alertele de alarmă continuă să ajungă la toți, inclusiv la ei, până când se încheie absența unei persoane. Pentru o călătorie în care pleacă toți, armează în modul Plecat sau Vacanță.",
        "householdUncovered": "Toți membrii gospodăriei ar fi atunci marcați ca Absent, iar protecția gospodăriei este oprită, așa că nimeni nu ar fi anunțat dacă alarma se declanșează. Pentru o călătorie în care pleacă toți, armează în modul Plecat sau Vacanță.",
        "onHoldNow": "Toți membrii gospodăriei sunt marcați ca Absent, așa că Absent este în așteptare: alertele de alarmă ajung la toți până când se încheie absența unei persoane.",
        "householdUncoveredNow": "Toți membrii gospodăriei sunt marcați ca Absent, iar protecția gospodăriei este oprită: nimeni nu este anunțat dacă alarma se declanșează.",
        "safeguardTitle": "Membri absenți ai gospodăriei",
        "safeguardExplain": "Absent se setează doar manual. Protecția gospodăriei: dacă toți cei care au un telefon sau o destinație de notificare în RUBISE sunt marcați ca Absent, Absent este pus în așteptare, iar alertele de alarmă continuă să ajungă la toți. Modificarea necesită un PIN de administrator.",
        "safeguardOn": "Protecția gospodăriei activată",
        "safeguardOff": "Protecția gospodăriei dezactivată",
        "safeguardTurnOn": "Activează protecția gospodăriei",
        "safeguardTurnOff": "Dezactivează protecția gospodăriei",
        "safeguardOffWarning": "Cu protecția dezactivată, dacă marchezi pe toți ca Absent, nimeni nu este anunțat dacă alarma se declanșează."
      },
      "pinRule": "Un PIN are între 4 și 10 cifre.",
      "guestCannotDisarm": "Un invitat poate arma, dar nu poate dezarma. Alege Utilizator dacă trebuie să intre când alarma este pornită."
    },
    "modes": {
      "title": "Moduri",
      "labels": {
        "disarmed": "Dezarmat",
        "armed_home": "Armat acasă",
        "armed_away": "Armat plecat",
        "armed_night": "Armat noapte",
        "armed_vacation": "Armat vacanță",
        "armed_custom_bypass": "Ocolire personalizată",
        "triggered": "Declanșat",
        "pending": "În așteptare",
        "arming": "Se armează",
        "arming_home": "Se armează acasă",
        "arming_away": "Se armează plecat",
        "sos_triggered": "SOS / Constrângere declanșat",
        "sos_cleared": "SOS / Constrângere rezolvat"
      },
      "exitDelay": "Întârziere la ieșire",
      "entryDelay": "Întârziere la intrare",
      "triggerDelay": "Întârziere la declanșare",
      "enabled": "Mod activat",
      "fields": {
        "modeLabel": "Eticheta modului",
        "modeLabelDescription": "Nume personalizat opțional, afișat în panou și în Smart Alarm Card. Lasă gol pentru a folosi valoarea implicită tradusă pentru limba selectată.",
        "triggerType": "Tip de declanșare",
        "triggerTypeDescription": "Instant declanșează imediat. Întârzierea la intrare îți dă timp să dezarmezi înainte să sune alarma.",
        "exitDelaySeconds": "Întârziere la ieșire (secunde)",
        "exitDelayDescription": "Timpul de a pleca până când acest mod devine armat.",
        "entryDelaySeconds": "Timpul de dezarmare după declanșarea unei zone cu întârziere la intrare.",
        "triggerTimeoutSeconds": "Durata alarmei (secunde)",
        "triggerTimeoutDescription": "Cât timp poate rămâne alarma declanșată înainte de resetarea automată.",
        "autoResetAfterTimeout": "Resetare automată după expirare",
        "autoResetDescription": "Când este dezactivat, alarma rămâne declanșată până la dezarmare.",
        "activeZonesAndDelays": "Zone active",
        "excludedSensors": "Excepții de senzor",
        "excludedSensorsDescription": "Exclude senzori individuali doar din acest mod, atunci când selecția zonelor nu este suficientă.",
        "delay": "Întârziere",
        "delayMinusOne": "Întârzierea modului",
        "zoneDelayDescription": "Alege ce zone sunt protejate în acest mod.",
        "useTranslatedDefault": "Folosește valoarea implicită tradusă"
      },
      "triggerTypes": {
        "instant": "Instant",
        "entry": "Întârziere la intrare"
      },
      "delays": {
        "title": "Temporizare",
        "edit": "Setează timpul de ieșire, timpul de intrare și durata alarmei.",
        "exitDelay": "Întârziere la ieșire",
        "entryDelay": "Întârziere la intrare",
        "triggerTimeout": "Durata alarmei",
        "autoReset": "Resetare automată după expirare",
        "summary": "Ieșire: {exit}s · Intrare: {entry}s · Durata alarmei: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarma rămâne declanșată până la dezarmare.",
        "untilDisarmed": "Până la dezarmare"
      },
      "zoneDelays": {
        "title": "Întârzieri pe zone",
        "description": "Setează întârzieri la intrare diferite pentru zone individuale.",
        "edit": "Editează întârzierile zonelor",
        "useModeDefault": "Întârzierea modului",
        "instant": "Instant",
        "custom": "Întârziere personalizată",
        "customSeconds": "Secunde de întârziere personalizată",
        "inactive": "Neactivă",
        "summary": {
          "default": "Folosește întârzierea modului",
          "instant": "Instant",
          "custom": "Întârziere personalizată: {seconds}s"
        },
        "validation": {
          "invalid": "Introdu o întârziere personalizată în secunde."
        },
        "sharedSensorHelp": "Când un senzor aparține mai multor zone active, fiecare zonă care îl conține trebuie să-i dea aceeași întârziere efectivă. Aliniază aceste întârzieri de zonă înainte de a salva modul."
      },
      "summary": {
        "modes": "Moduri",
        "zonesUsed": "Zone folosite",
        "enabled": "Moduri activate",
        "customDelays": "Întârzieri personalizate",
        "exceptions": "Excepții de senzor",
        "label": "Rezumatul configurației modului"
      },
      "sections": {
        "protection": "Protecție",
        "timing": "Temporizare",
        "zoneDelays": "Întârzieri pe zone",
        "identity": "Identitatea modului",
        "exceptions": "Excepții de senzor",
        "impact": "Impactul configurației",
        "identityHelp": "Setează eticheta afișată și alege dacă activitatea senzorilor protejați declanșează imediat sau pornește o întârziere la intrare.",
        "impactHelp": "Aceste cifre descriu senzorii potențial protejați din configurația curentă. Disponibilitatea în timp real și condițiile de alarmă sunt evaluate când modul este folosit.",
        "notifications": "Notificări de alarmă",
        "notificationsHelp": "Alege gravitatea folosită când acest mod se declanșează și pentru memento-urile ulterioare cât timp alarma rămâne declanșată. Întârzierea la intrare și notificările fără legătură își păstrează propria politică."
      },
      "card": {
        "emptyZone": "Zonă goală",
        "sensorCount": "{{count}} de senzori",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzori",
        "exceptionCount": "{{count}} de excepții",
        "exceptionCount_one": "{{count}} excepție",
        "exceptionCount_few": "{{count}} excepții",
        "zoneCount": "{{count}} de zone active",
        "zoneCount_one": "{{count}} zonă activă",
        "zoneCount_few": "{{count}} zone active",
        "customDelayCount": "{{count}} de întârzieri personalizate",
        "customDelayCount_one": "{{count}} întârziere personalizată",
        "customDelayCount_few": "{{count}} întârzieri personalizate",
        "noProtectedZones": "Nicio zonă protejată",
        "activeExceptions": "Excepții în zone active",
        "includesUnassigned": "Include senzori neatribuiți",
        "potentiallyProtected": "Senzori potențial protejați",
        "noSensorsConfigured": "Nu există senzori disponibili pentru excepții specifice modului.",
        "redundantException": "Momentan nu este într-o zonă activă; păstrat pentru configurări viitoare",
        "alwaysOnSensor": "Într-o zonă Mereu activă; mereu activ",
        "activateZoneForDelay": "Activează o zonă în Protecție înainte de a seta o întârziere specifică zonei.",
        "noZonesConfigured": "Nu este configurată încă nicio zonă de protecție. Creează zone înainte de a te baza pe acest mod.",
        "noProtectedZonesHelp": "Acest mod nu are momentan zone de protecție active. Se poate arma, dar senzorii zonelor normale nu îl vor declanșa.",
        "unassignedWarning": "Senzorii neatribuiți sunt incluși. Senzorii noi sau neorganizați pot afecta acest mod până când sunt atribuiți unei zone normale."
      },
      "expand": "Extinde detaliile modului",
      "collapse": "Restrânge detaliile modului",
      "subtitle": "Compară și configurează cum protejează fiecare mod zonele, cum gestionează temporizarea și cum exclude senzori individuali.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Avertisment",
          "critical": "Critic",
          "emergency": "Urgență",
          "device_default": "Folosește valoarea implicită a dispozitivului de notificare"
        },
        "cardSummary": "Notificări: {{severity}}",
        "label": "Gravitatea notificărilor de alarmă",
        "help": {
          "info": "Folosește comportamentul Info configurat pentru fiecare destinație.",
          "warning": "Folosește comportamentul Avertisment configurat pentru fiecare destinație.",
          "device_default": "Fiecare destinație folosește propriul mod implicit de notificare, cu excepția cazului în care Editorul de mesaje îl suprascrie explicit.",
          "emergency": "Folosește comportamentul Urgență configurat pentru fiecare destinație. Poate folosi cel mai puternic tratament de livrare configurat.",
          "critical": "Folosește comportamentul Critic configurat pentru fiecare destinație. Verifică setările de sunet și de suprascriere a volumului înainte de a te baza pe el."
        },
        "description": "Se aplică notificărilor Alarm Triggered și Still-Triggered Reminder pentru incidentele pornite în acest mod. Comportamentul de livrare setat explicit în Editorul de mesaje are prioritate."
      },
      "sharedZones": "Comun tuturor zonelor",
      "openSensors": {
        "title": "Uși și ferestre deschise",
        "description": "Ce face RUBISE atunci când o ușă, o fereastră sau alt contact este deschis la armare. Senzorii de mișcare nu sunt verificați.",
        "promptLabel": "Când armezi din Smart Alarm Card",
        "prompt": {
          "confirm": "Cere confirmare",
          "confirmHelp": "Listează senzorii deschiși și armează doar după ce alegi Armează oricum.",
          "warn": "Armează, apoi avertizează",
          "warnHelp": "Armează imediat și arată ce senzori sunt deschiși."
        },
        "armedLabel": "Dacă un senzor este încă deschis când se armează alarma",
        "armed": {
          "bypass": "Ocolește-l până se închide",
          "bypassHelp": "Alarma se armează, trimite o notificare Armed with open sensors și ocolește acel senzor până se închide. Apoi protejează normal.",
          "violation": "Tratează-l ca pe o deschidere",
          "violationHelp": "Un senzor de intrare deschis pornește întârzierea la intrare, iar un senzor instant deschis declanșează alarma, ca și cum s-ar fi deschis chiar atunci."
        },
        "unattendedNote": "Programele, plecarea telefonului, MQTT, tagurile NFC și HomeKit sau Google nu pot întreba, așa că armează și avertizează. Widgeturile aplicației și butoanele din notificări armează și avertizează și ele.",
        "allowedTitle": "Deschis permis",
        "allowedDescription": "Contacte care pot rămâne deschise în acest mod, de exemplu ușa unui dormitor noaptea. Nu sunt raportate niciodată, iar cât timp sunt deschise rămân ocolite până se închid.",
        "notProtectedInMode": "neprotejat în acest mod",
        "noContacts": "Nu este configurat niciun senzor de ușă, de fereastră sau de contact."
      }
    },
    "zones": {
      "title": "Zone",
      "addZone": "Adaugă zonă",
      "editZone": "Editează zona",
      "noZones": "Nicio zonă configurată",
      "zoneName": "Numele zonei",
      "zoneNameRequired": "Numele zonei este obligatoriu",
      "options": {
        "title": "Comportamentul zonei"
      },
      "alwaysOn": {
        "label": "Mereu activă (24 de ore)",
        "help": "Senzorii din această zonă declanșează alarma imediat în orice stare, inclusiv Dezarmat și în timpul întârzierilor la ieșire sau la intrare. Niciun mod nu îi poate dezactiva. Folosește-o pentru senzori de gaz, apă sau sabotaj care trebuie să pornească sirena.",
        "warning": "Alarma, sirenele și Reacțiile de alarmă se vor declanșa zi și noapte, inclusiv când ești acasă și alarma este dezarmată. Adaugă doar senzori care trebuie să declanșeze mereu alarma.",
        "badge": "Mereu activă",
        "impact": "Instant în orice stare, inclusiv Dezarmat"
      },
      "confirmation": {
        "label": "Necesită un al doilea senzor",
        "help": "Un singur senzor nu declanșează alarma. Un alt senzor din această zonă trebuie să se activeze și el în fereastra de timp. Reduce alarmele false provocate de un senzor defect sau prea sensibil.",
        "notWithAlwaysOn": "Nu este disponibil pentru o zonă Mereu activă, care declanșează imediat.",
        "window": "Fereastră de confirmare",
        "note": "O singură activare izolată este doar înregistrată în istoric. Un singur contact de ușă din această zonă nu va declanșa alarma de unul singur.",
        "needsTwo": "Confirmarea cu doi senzori necesită cel puțin doi senzori în zonă.",
        "windowRange": "Fereastra de confirmare trebuie să fie între 10 și 600 de secunde.",
        "badge": "Al doilea senzor în {seconds} s"
      },
      "deleteZone": "Șterge zona",
      "sensorsInZone": "Senzori din această zonă",
      "noSensorsDiscovered": "Încă nu a fost descoperit niciun senzor",
      "assignedSensors": "Senzori atribuiți",
      "sensorCount": "{{count}} de senzori",
      "sensorCount_one": "{{count}} senzor",
      "sensorCount_few": "{{count}} senzori",
      "unassignedDescription": "{{count}} de senzori care nu sunt în nicio zonă",
      "unassignedDescription_one": "{{count}} senzor care nu este în nicio zonă",
      "unassignedDescription_few": "{{count}} senzori care nu sunt în nicio zonă",
      "builtin": {
        "entrance": "Intrare",
        "perimeter": "Perimetru",
        "interior": "Interior",
        "unassigned": "Neatribuit"
      },
      "summary": {
        "zones": "Zone",
        "empty": "Zone goale",
        "assigned": "Senzori atribuiți",
        "unassigned": "Senzori neatribuiți",
        "label": "Rezumatul configurației zonelor"
      },
      "instant": "Instant",
      "modeImpact": "Impact asupra modurilor",
      "entryDelay": "Întârziere la intrare",
      "deleteDialog": {
        "title": "Șterge zona",
        "confirm": "Șterge zona",
        "delays": "Referințe la întârzieri personalizate",
        "sensors": "Senzorii fără altă zonă devin neatribuiți",
        "modes": "Modurile activate folosesc această zonă",
        "question": "Ștergi {{zone}}? Verifică impactul înainte de a continua.",
        "result": "Senzorii în sine sunt păstrați. Un senzor devine neatribuit doar dacă nu mai aparține niciunei alte zone normale. Modurile de alarmă și setările de temporizare nu se modifică în rest."
      },
      "reviewModes": "Verifică modurile",
      "customDelay": "{{seconds}} s personalizat",
      "zoneIdentity": "Identitatea zonei",
      "manageSensors": "Gestionează senzorii",
      "assignSensors": "Atribuie senzori",
      "modeCount": "{{count}} de moduri active",
      "modeCount_one": "{{count}} mod activ",
      "modeCount_few": "{{count}} moduri active",
      "notUsedByModesShort": "Nefolosită de moduri",
      "noSensors": "Niciun senzor atribuit",
      "expand": "Extinde detaliile zonei",
      "entryDelayCount": "{{count}} de moduri cu întârziere la intrare",
      "entryDelayCount_one": "{{count}} mod cu întârziere la intrare",
      "entryDelayCount_few": "{{count}} moduri cu întârziere la intrare",
      "collapse": "Restrânge detaliile zonei",
      "emptyState": {
        "title": "Creează prima ta zonă de protecție",
        "body": "Zonele grupează senzorii în arii pe care le pot proteja modurile armate. Adaugă acum o zonă, apoi atribuie senzorii descoperiți."
      },
      "unassignedEmpty": "Toți senzorii descoperiți sunt atribuiți",
      "notUsedByModes": "Această zonă nu este folosită de niciun mod de armare activat.",
      "unassignedHelp": "Senzorii noi care nu sunt încă atribuiți vor apărea aici.",
      "emptyZoneHelp": "Atribuie senzori acum sau păstrează această zonă pregătită pentru dispozitive viitoare.",
      "modeImpactHelp": "O modificare a componenței zonei afectează fiecare mod activat care protejează această zonă.",
      "sensorPickerHelp": "Alege senzorii protejați de această zonă. Un senzor poate aparține mai multor zone normale.",
      "subtitle": "Organizează senzorii de alarmă în zone de protecție clare și verifică cum participă fiecare zonă la modurile armate.",
      "membershipWarning": "Modificarea componenței afectează {{count}} de moduri activate care folosesc această zonă. Verifică protecția lor după salvare.",
      "membershipWarning_one": "Modificarea componenței afectează {{count}} mod activat care folosește această zonă. Verifică protecția lui după salvare.",
      "membershipWarning_few": "Modificarea componenței afectează {{count}} moduri activate care folosesc această zonă. Verifică protecția lor după salvare.",
      "unassignedWarning": "Acești senzori nu au zonă, așa că contează în fiecare mod de armare. Alege o zonă pentru fiecare.",
      "overlapReview": {
        "back": "Înapoi",
        "memberships": "Zone: {{zones}}",
        "confirm": "Confirmă apartenența comună",
        "delayConflictTitle": "Aliniază întârzierile zonelor înainte de salvare",
        "title": "Confirmă apartenența comună a senzorilor",
        "modes": "Moduri potențial afectate: {{modes}}",
        "delayConflict": "{{sensor}} are întârzieri efective contradictorii în {{mode}}: {{zones}}.",
        "body": "Acești senzori aparțin deja altei zone normale. Verifică protecția comună înainte de salvare.",
        "warning": "Activarea oricărei zone care conține un senzor comun protejează acel senzor fizic. Un eveniment este evaluat o singură dată."
      },
      "alsoBelongsTo": "Aparține și zonei {{zones}}",
      "chooseZone": "Alege o zonă",
      "elsewhere": {
        "updated": "Această zonă tocmai a fost modificată în altă parte. Modificările apar acum și aici.",
        "conflict": "Și acest lucru a fost modificat în altă parte: {{changes}}. La salvare se păstrează versiunea ta.",
        "deleted": "Această zonă a fost ștearsă în altă parte. Închide această fereastră pentru a continua."
      },
      "alertOnlyMember": "Acum este doar alertă: te anunță, dar nu declanșează alarma. Bifează-l ca să îl muți în această zonă.",
      "zoneNameTaken": "Există deja o zonă numită „{{name}}”. Alegeți alt nume."
    },
    "sensorTypes": {
      "door": "Ușă",
      "contact": "Contact",
      "window": "Fereastră",
      "pir": "Mișcare (PIR)",
      "motion": "Mișcare",
      "rf": "Semnal RF",
      "remote": "Telecomandă / Buton",
      "vibration": "Vibrații",
      "smoke": "Fum",
      "co": "Monoxid de carbon",
      "water": "Apă",
      "unknown": "Necunoscut",
      "camera": "Cameră",
      "garage_door": "Ușă de garaj",
      "garage": "Ușă de garaj",
      "opening": "Deschidere",
      "laser": "Fascicul laser",
      "glass_break": "Spargere de geam",
      "tamper": "Sabotaj",
      "gas": "Gaz",
      "moisture": "Scurgere de apă",
      "leak": "Scurgere de apă",
      "occupancy": "Ocupare",
      "presence": "Prezență",
      "heat": "Căldură",
      "sound": "Sunet",
      "safety": "Siguranță"
    },
    "sensors": {
      "title": "Senzori",
      "managed": "Senzori gestionați",
      "unmanaged": "Senzori negestionați",
      "integratedRfBridge": "Senzori RF Bridge integrat",
      "externalRfBridge": "Senzori de compatibilitate RF Bridge extern",
      "external": "Senzori externi",
      "custom": "Senzori personalizați",
      "externalEventNormalization": "Normalizarea evenimentelor externe",
      "addSensor": "Adaugă senzor",
      "promoteToManaged": "Promovează la gestionat",
      "resetStats": "Resetează statisticile",
      "clearHistory": "Șterge istoricul",
      "inject": "Injectează",
      "reportStatistics": "Raportează statisticile",
      "noCustomSensors": "Încă nu există senzori personalizați. Adaugă unul mai jos sau vor apărea aici când sunt promovați.",
      "unmanagedDescription": "{{count}} de senzori au istoric de activitate, dar nicio înregistrare gestionată",
      "unmanagedDescription_one": "{{count}} senzor are istoric de activitate, dar nicio înregistrare gestionată",
      "unmanagedDescription_few": "{{count}} senzori au istoric de activitate, dar nicio înregistrare gestionată",
      "unmanagedHelp": "au istoric de activitate, dar nicio înregistrare gestionată",
      "unmanagedBadge": "Negestionat",
      "lastSeen": "Văzut ultima dată",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge extern (compat.)",
        "external": "Extern"
      },
      "fields": {
        "sensorId": "ID senzor",
        "sensorIdHelp": "Doar litere mici, cifre și liniuțe de subliniere",
        "sensorName": "Nume senzor",
        "displayName": "Nume afișat",
        "stateOverride": "Suprascriere stare (opțional)",
        "stateOverrideHelp": "ex. „open” - lasă gol pentru detectare automată",
        "alarmStateOverride": "Suprascriere stare alarmă (opțional)",
        "alarmStateOverrideHelp": "Lasă gol pentru a folosi starea curentă a alarmei",
        "removeFromZones": "Elimină din zone",
        "removeFromZonesHelp": "Elimină acest senzor din toate zonele de alarmă configurate.",
        "removeFromHeatmap": "Elimină din harta termică",
        "removeFromHeatmapHelp": "Ascunde acest senzor din Harta termică, păstrând istoricul normal de activitate.",
        "clearHistoryHelp": "Șterge definitiv istoricul de activitate și datele de hartă termică/statistici ale acestui senzor.",
        "eventType": "Tip eveniment",
        "maps": "Mapări",
        "label": "Etichetă",
        "haEventType": "Tip eveniment HA",
        "mqttPerSensorTopic": "Topic de stare per senzor",
        "mqttGenericSensorEvent": "Topic generic MQTT sensor_event",
        "mqttGenericSensorEventHelp": "Acest senzor ascultă prin topicul comun MQTT sensor_event. Payload-ul trebuie să includă ID-ul acestui senzor.",
        "activeOpenPayloads": "Payload-uri activ/deschis",
        "inactiveClosedPayloads": "Payload-uri inactiv/închis",
        "binarySensorEntityHelp": "În această versiune, doar entitățile binary_sensor sunt acceptate ca intrări de alarmă.",
        "sensorType": "Tip senzor"
      },
      "bindings": {
        "entityBindings": "Asocieri de entități",
        "noBindings": "Nicio asociere - senzorul primește doar evenimente RF",
        "addBinding": "Adaugă asociere",
        "addEntityBinding": "Adaugă asociere de entitate",
        "entityBinding": "Asociere de entitate",
        "rfBridgeEvent": "Eveniment RF Bridge",
        "manualOnly": "Doar manual",
        "entityId": "ID entitate",
        "activeStates": "Stări active (separate prin virgulă)",
        "activeStatesHelp": "Implicit: „on”",
        "kinds": {
          "ha_entity_state": "Asociere de entitate",
          "rf_bridge_event": "Eveniment RF Bridge",
          "manual": "Doar manual",
          "mqtt_state": "Topic de stare MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Topic de stare MQTT",
        "enableBinding": "Activează asocierea",
        "mqttHelp": "Asocierile MQTT transformă mesajele MQTT existente ale dispozitivelor în evenimente de senzor Home Alarm.",
        "topic": "Topic",
        "topicHelp": "Wildcard-urile nu sunt acceptate în v1.1.",
        "payloadFormatText": "Payload text",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignoră mesajele retained",
        "ignoreRetainedHelp": "Recomandat. Mesajele MQTT retained de obicei nu ar trebui să declanșeze alarme.",
        "retainedCanTriggerAlarm": "Mesajele retained pot declanșa alarma",
        "retainedCanTriggerAlarmHelp": "Activează asta doar dacă înțelegi riscul stărilor retained retransmise.",
        "openPayloads": "Payload-uri pentru deschis",
        "closedPayloads": "Payload-uri pentru închis",
        "activePayloads": "Payload-uri pentru activ",
        "inactivePayloads": "Payload-uri pentru inactiv",
        "wetPayloads": "Payload-uri pentru umed",
        "dryPayloads": "Payload-uri pentru uscat",
        "detectedPayloads": "Payload-uri pentru detectat",
        "clearPayloads": "Payload-uri pentru liber",
        "jsonSensorIdPath": "Calea JSON a ID-ului senzorului",
        "jsonSensorIdPathHelp": "Cale cu puncte folosită pentru topicuri comune, de exemplu payload.id",
        "jsonStatePath": "Calea JSON a stării",
        "jsonStatePathHelp": "Obligatorie în modul JSON, de exemplu state sau payload.state",
        "jsonEventPath": "Calea JSON a evenimentului",
        "jsonEventPathHelp": "Opțională. Suprascrie evenimentul derivat, când există.",
        "jsonNamePath": "Calea JSON a numelui",
        "jsonNamePathHelp": "Suprascriere opțională a numelui afișat, doar pentru istoric/jurnal.",
        "matchSensorId": "Potrivește ID-ul senzorului",
        "matchSensorIdHelp": "Recomandat pentru topicuri JSON comune, astfel încât un topic să poată alimenta mai mulți senzori gestionați.",
        "retainedWarning": "Nu permite mesajelor retained să declanșeze alarme decât dacă vrei explicit ca starea retained retransmisă să intre în fluxul alarmei.",
        "validation": {
          "entityIdRequired": "ID-ul entității este obligatoriu",
          "topicRequired": "Topicul este obligatoriu",
          "wildcardsNotSupported": "Wildcard-urile MQTT nu sunt încă acceptate aici",
          "invalidQos": "QoS trebuie să fie 0, 1 sau 2",
          "payloadMappingRequired": "Adaugă cel puțin o mapare de payload pentru modul text",
          "jsonStatePathRequired": "Calea JSON a stării este obligatorie",
          "payloadMappingOverlap": "Aceeași valoare normalizată nu poate însemna și activ, și inactiv: {{values}}",
          "invalidNumber": "Introdu un număr întreg de la 0 la {{max}}."
        },
        "editBinding": "Editează asocierea",
        "normalization": "Normalizarea payload-ului",
        "trimWhitespace": "Elimină spațiile din jur",
        "trimWhitespaceHelp": "Elimină spațiile, tab-urile și sfârșiturile de linie înainte de potrivire.",
        "normalizeLineEndings": "Normalizează sfârșiturile de linie",
        "normalizeLineEndingsHelp": "Tratează la fel sfârșiturile de linie Windows și Unix.",
        "caseSensitive": "Potrivire cu diferențiere majuscule/minuscule",
        "caseSensitiveHelp": "Când este activată, ON și on sunt payload-uri diferite.",
        "stripSurroundingQuotes": "Elimină ghilimelele din jur care se potrivesc",
        "stripSurroundingQuotesHelp": "Opțiune avansată de compatibilitate pentru dispozitivele care includ caractere de ghilimele literale.",
        "unknownPayloadPolicy": "Comportament pentru payload necunoscut",
        "rejectKeepState": "Respinge și păstrează starea curentă a senzorului",
        "removeKeepsSensor": "Eliminarea unei asocieri păstrează senzorul gestionat și rezervă ID-ul lui. Folosește Șterge senzorul pentru a elimina senzorul și a elibera ID-ul.",
        "autoClearSeconds": "Revenire la repaus după (secunde)",
        "burstAndHealth": "Repetări și supraveghere",
        "retriggerSeconds": "Fereastra de repetare (secunde)",
        "supervisionHours": "Raportează lipsa după (ore)",
        "presetHealth": "Configurate și de configurarea ghidată: {{fields}}.",
        "supervisionHoursHelp": "Marchează senzorul ca tăcut și notifică atunci când nu sosește nimic atât timp. 0 sau gol îl dezactivează.",
        "autoClearSecondsHelp": "Pentru senzorii care raportează doar când sunt declanșați: revin la repaus după acest timp. Ignorat când senzorul raportează singur valoarea de repaus.",
        "retriggerSecondsHelp": "Repetările aceluiași mesaj activ în această fereastră se numără ca un singur eveniment. Util pentru senzorii RF care își trimit codul de mai multe ori.",
        "entityMissing": "Home Assistant nu are nicio entitate numită {{entity}}. Verifică dacă este scrisă corect. Până când există, acest senzor nu protejează nimic."
      },
      "dialogs": {
        "injectEvent": "Injectează eveniment",
        "injectHelp": "Trimite manual un eveniment de senzor în fluxul alarmei, ca și cum senzorul s-ar fi declanșat.",
        "resetStatsHelp": "Aceasta readuce la zero datele de analiză pentru {{name}}. Istoricul de activitate rămâne intact și poate fi consultat.",
        "clearHistoryWarning": "Aceasta șterge definitiv toate intrările din jurnalul de activitate al acestui senzor, pentru toate datele. Nu poate fi anulat. Statisticile vor fi de asemenea readuse la zero.",
        "clearHistoryCannotUndo": "Aceasta șterge definitiv toate intrările din jurnalul de activitate al acestui senzor, pentru toate datele. Nu poate fi anulat.",
        "typeSensorNameToConfirm": "Scrie numele senzorului pentru confirmare",
        "deleteSensor": "Șterge senzorul",
        "deleteWarning": "Elimină înregistrarea gestionată pentru {{name}}. Istoricul de activitate este păstrat, cu excepția cazului în care îl ștergi explicit mai jos."
      },
      "actions": {
        "injecting": "Se injectează...",
        "clearAllHistory": "Șterge tot istoricul",
        "addMqttSensor": "Adaugă senzor MQTT",
        "addCustomSensor": "Adaugă senzor personalizat",
        "addHaEntitySensor": "Adaugă senzor entitate HA",
        "addFromDevices": "Adaugă din Dispozitive",
        "openRfBridge": "Deschide RF Bridge",
        "promoteToMqtt": "Promovează la MQTT",
        "promoteToCustom": "Promovează la personalizat",
        "promoteToHaEntity": "Promovează la entitate HA",
        "configureMqttBinding": "Configurează asocierea MQTT",
        "configureEntityBinding": "Configurează asocierea de entitate",
        "injectAccepted": "Evenimentul senzorului a fost acceptat pentru procesare."
      },
      "validation": {
        "sensorIdRequired": "ID-ul senzorului este obligatoriu",
        "sensorIdFormat": "ID-ul trebuie să conțină doar litere mici, cifre sau liniuțe de subliniere",
        "sensorNameRequired": "Numele senzorului este obligatoriu",
        "sensorIdExists": "Există deja un senzor cu acest ID",
        "injectFailed": "Injectarea a eșuat",
        "nameDoesNotMatch": "Numele nu se potrivește - scrie exact numele senzorului pentru confirmare",
        "nameDoesNotMatchClearHistory": "Numele nu se potrivește - scrie exact numele senzorului pentru a șterge istoricul",
        "labelRequired": "Eticheta este obligatorie",
        "eventTypeRequired": "Tipul evenimentului este obligatoriu",
        "sensorIdMappingRequired": "Maparea câmpului sensor_id este obligatorie - sistemul trebuie să identifice senzorul",
        "binarySensorRequired": "Folosește o entitate binary_sensor pentru intrările de alarmă"
      },
      "externalEventHelp": "Mapează tipurile de evenimente HA personalizate în fluxul alarmei, definind ce câmpuri ale evenimentului primit corespund pentru sensor_id, nume, tip și stare. Câmpurile nemapate folosesc valori de rezervă sigure.",
      "noExternalEventSources": "Nicio sursă de evenimente externe configurată.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifică senzorul",
          "sensorName": "Dacă este gol, se folosește ID-ul senzorului",
          "state": "De exemplu motion sau open; poate fi gol",
          "time": "Dacă este gol, se folosește ora curentă",
          "unused": "Se salvează cu evenimentul, dar nu este folosit de alarmă"
        },
        "add": "Adaugă sursă de evenimente externe",
        "edit": "Editează sursa de evenimente externe"
      },
      "sections": {
        "integratedRfBridge": "Senzori RF Bridge integrat",
        "integratedRfBridgeDesc": "Senzori deținuți de fluxul de împerechere și import al RF Bridge integrat.",
        "mqtt": "Senzori MQTT",
        "mqttDesc": "Senzori acționați de payload-uri generice MQTT sensor_event sau de asocieri ale topicurilor de stare MQTT per senzor.",
        "haEntity": "Senzori entități HA",
        "haEntityDesc": "Entități binary_sensor din Home Assistant asociate ca intrări de alarmă.",
        "custom": "Senzori personalizați",
        "customDesc": "Senzori manuali, de rezervă, de test sau de integrări externe, care nu aparțin unui manager de sursă dedicat.",
        "unmanaged": "Senzori negestionați",
        "unmanagedDesc": "Senzori cu istoric de activitate, dar fără înregistrare gestionată.",
        "externalNormalization": "Normalizarea evenimentelor externe",
        "externalNormalizationDesc": "Mapează tipurile de evenimente personalizate Home Assistant în fluxul alarmei, definind ce câmpuri ale evenimentului primit corespund ID-ului senzorului, numelui, tipului, stării și evenimentului."
      },
      "empty": {
        "noRfBridgeSensors": "Niciun senzor RF Bridge integrat. Împerechează sau importă senzori din fila RF Bridge.",
        "noMqttSensors": "Încă nu există senzori MQTT.",
        "noHaEntitySensors": "Niciun senzor entitate HA. Adaugă unul din Dispozitive -> Intrări de alarmă.",
        "noCustomSensors": "Încă nu există senzori personalizați."
      },
      "warnings": {
        "rfBridgeDisabled": "RF Bridge integrat este dezactivat. Senzorii RF existenți rămân disponibili pentru istoric, zone și setări, dar preluarea RF în timp real este dezactivată.",
        "mqttDisabled": "MQTT Bridge este dezactivat. Senzorii MQTT existenți sunt stocați, dar nu vor primi actualizări MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Sursa generică MQTT sensor_event",
        "entity": "Entitate",
        "rfBridgeBinding": "Asociere RF Bridge",
        "sourceHint": "Sursă",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "Entitate HA expusă",
        "internalOnly": "Doar intern"
      },
      "delete": {
        "title": "Șterge senzorul",
        "description": "Șterge definitiv {{name}} ({{id}}) și toate asocierile lui active.",
        "dependencies": "Configurația activă afectată",
        "bindingsRemoved": "{{count}} de asocieri vor fi eliminate.",
        "bindingsRemoved_one": "{{count}} asociere va fi eliminată.",
        "bindingsRemoved_few": "{{count}} asocieri vor fi eliminate.",
        "membershipsRemoved": "{{count}} de apartenențe la zone sau moduri vor fi eliminate.",
        "membershipsRemoved_one": "{{count}} apartenență la zonă sau mod va fi eliminată.",
        "membershipsRemoved_few": "{{count}} apartenențe la zone sau moduri vor fi eliminate.",
        "rulesDisabled": "{{count}} de reguli de alertă a senzorilor sau de rețete vor fi dezactivate.",
        "rulesDisabled_one": "{{count}} regulă de alertă a senzorilor sau de rețetă va fi dezactivată.",
        "rulesDisabled_few": "{{count}} reguli de alertă a senzorilor sau de rețete vor fi dezactivate.",
        "historyPreserved": "Activitatea istorică și analizele rămân lizibile.",
        "releaseId": "ID-ul senzorului {{id}} va deveni disponibil pentru reutilizare imediată.",
        "confirm": "Șterge senzorul",
        "success": "{{name}} a fost șters. ID-ul {{id}} este acum disponibil.",
        "failed": "Senzorul nu a putut fi șters.",
        "instanceMismatch": "Acest senzor s-a schimbat după deschiderea dialogului. Reîmprospătează înainte de a-l șterge.",
        "idNowAvailable": "ID-ul {{id}} este acum disponibil."
      },
      "help": {
        "openAria": "Deschide ajutorul pentru Senzori",
        "links": {
          "custom": "Cum funcționează senzorii personalizați",
          "ha": "Cum funcționează senzorii entități Home Assistant",
          "rf": "Cum funcționează proprietatea senzorilor RF",
          "mqtt": "Cum funcționează asocierile senzorilor MQTT",
          "unmanaged": "Verifică sursele de activitate negestionate",
          "externalEvents": "Cum funcționează normalizarea evenimentelor externe"
        },
        "panelDescription": "Gestionează identitatea senzorilor, asocierile cu sursa, participarea la alarmă și diagnosticarea pentru integrările RF, MQTT, Home Assistant și personalizate."
      },
      "modern": {
        "summary": {
          "disabled": "Dezactivați",
          "enabled": "Activați",
          "alertOnly": "Doar alertă",
          "label": "Rezumatul senzorilor",
          "attention": "Necesită atenție",
          "total": "Senzori gestionați",
          "unassigned": "Neatribuiți"
        },
        "status": {
          "disabled": "Dezactivați",
          "enabled": "Activați",
          "alert_only": "Doar alertă",
          "all": "Toate stările",
          "needs_attention": "Necesită atenție",
          "unassigned": "Neatribuiți"
        },
        "filters": {
          "all": "Toate",
          "unmanaged": "Negestionat",
          "event_mappings": "Mapări de evenimente",
          "source": "Filtrează după sursă",
          "status": "Filtrează după stare",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "custom": "Personalizat",
          "camera": "Cameră"
        },
        "details": {
          "zone": "Zonă",
          "origin": "Origine",
          "policy": "Politică",
          "bindings": "Asocieri",
          "currentState": "Stare curentă",
          "bindingHealth": "Starea asocierii",
          "activeModes": "Activ în moduri",
          "sourceBinding": "Sursă și asociere",
          "participation": "Participarea la alarmă",
          "zoneModes": "Impactul asupra zonelor și modurilor",
          "identity": "Identitate și participare",
          "normalPolicy": "Participare normală la alarmă"
        },
        "title": "Senzori",
        "actions": {
          "openRf": "Deschide RF Bridge",
          "openMqtt": "Deschide MQTT Manager",
          "openZones": "Deschide Zonele",
          "openModes": "Deschide Modurile",
          "addMapping": "Adaugă mapare",
          "openAlerts": "Deschide Alertele senzorilor",
          "more": "Mai multe acțiuni pentru senzor",
          "expand": "Extinde detaliile senzorului",
          "collapse": "Restrânge detaliile senzorului",
          "configure": "Configurează",
          "splitCameraChannel": "Separă senzorul",
          "channelSplit": "Detecția a fost mutată la propriul senzor. Atribuie-i zona în Zone."
        },
        "addSensor": "Adaugă senzor",
        "badges": {
          "alertOnly": "Doar alertă",
          "unassigned": "Neatribuit"
        },
        "groups": {
          "mqtt": {
            "title": "Senzori MQTT",
            "description": "Senzori acționați de evenimente MQTT generice sau de asocieri cu topicuri de stare."
          },
          "custom": {
            "title": "Senzori personalizați",
            "description": "Senzori manuali și de integrări externe, gestionați direct de RUBISE."
          },
          "unmanaged": {
            "title": "Senzori negestionați",
            "description": "Înregistrări de activitate care nu au încă o identitate de senzor gestionat."
          },
          "attention": "{{count}} necesită atenție",
          "attention_one": "{{count}} necesită atenție",
          "attention_few": "{{count}} necesită atenție",
          "integrated_rf_bridge": {
            "title": "Senzori RF Bridge integrat",
            "description": "Senzori împerecheați deținuți de RF Bridge integrat."
          },
          "event_mappings": {
            "title": "Normalizarea evenimentelor externe",
            "description": "Mapări care transformă evenimentele personalizate Home Assistant în activitate normalizată a senzorilor."
          },
          "ha_entity": {
            "description": "Entități Home Assistant asociate ca intrări de alarmă.",
            "title": "Senzori entități Home Assistant"
          },
          "count": "{{count}} de elemente",
          "count_one": "{{count}} element",
          "count_few": "{{count}} elemente",
          "camera": {
            "title": "Senzori cameră",
            "description": "Detecții ale camerelor gestionate prin fluxul central al senzorilor."
          }
        },
        "addFromHa": "Adaugă din Home Assistant",
        "pairRf": "Împerechează senzor RF",
        "search": "Caută senzori",
        "addMqtt": "Adaugă senzor MQTT",
        "health": {
          "healthy": "Asociere în stare bună",
          "available": "Entitate disponibilă",
          "sourceUnavailable": "Sursă indisponibilă",
          "manual": "Fără asociere automată",
          "missingBinding": "Asocierea necesară lipsește",
          "deviceIssue": "Dispozitivul necesită atenție"
        },
        "addCustom": "Adaugă senzor personalizat",
        "lastActivity": "Ultima activitate: {{value}}",
        "empty": {
          "noMatchesTitle": "Niciun senzor corespunzător",
          "noMappings": "Nicio mapare de evenimente externe nu corespunde filtrelor curente.",
          "noUnmanaged": "Nicio înregistrare de activitate negestionată nu corespunde filtrelor curente.",
          "noMatches": "Schimbă căutarea sau filtrele ori adaugă un senzor pentru această sursă."
        },
        "subtitle": "Gestionează identitatea senzorilor, asocierile cu sursa, participarea la alarmă, zonele, activitatea și diagnosticarea."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zone",
          "sensors": "Senzori",
          "phases": "Faze de test",
          "name": "Numele sesiunii",
          "duration": "Durata sesiunii",
          "namePlaceholder": "Test de instalare",
          "noMode": "Fără mod de referință",
          "session": "Configurarea sesiunii de test",
          "mode": "Mod de armare de referință",
          "acknowledge": "Înțeleg că acesta este un test umbră și că alarma reală rămâne dezarmată.",
          "readers": "Cititoare de credențiale",
          "notificationTarget": "Destinație de notificare",
          "credentials": "Credențiale și cititoare",
          "actionTargets": "Destinații de acțiune și sirenă",
          "outputs": "Notificări și ieșiri",
          "credentialsHelp": "Alege credențialele reale și cititoarele care pot fi folosite în timpul sesiunii umbră.",
          "outputsHelp": "Alege opțional destinațiile pentru notificări și ieșiri. Notificările folosesc fluxul normal de livrare. O ieșire selectată rulează doar după confirmare explicită și autorizare cu PIN de administrator.",
          "sessionType": "Tipul sesiunii",
          "presets": "Presetări de test rapid"
        },
        "metrics": {
          "passed": "Reușite",
          "attention": "Necesită atenție",
          "progress": "Progres",
          "credentials": "Credențiale observate",
          "total": "Selectați"
        },
        "actions": {
          "pause": "Pauză",
          "start": "Începe testul",
          "finish": "Încheie testul",
          "sessions": "Sesiuni de test",
          "run": "Rulează testul ghidat",
          "inaccessible": "Marchează ca inaccesibil",
          "needsReview": "Necesită verificare",
          "retest": "Retestează",
          "resume": "Reia",
          "adminPin": "PIN de administrator",
          "skip": "Omite",
          "sendNotification": "Trimite notificare de test",
          "testOutput": "Rulează testul țintit",
          "liveTitle": "Test live țintit al ieșirii",
          "rehearseDelays": "Rulează repetiția umbră a întârzierilor",
          "none": "Pentru această sesiune nu a fost selectată nicio destinație de acțiune sau de sirenă.",
          "confirmOutput": "Rulezi un test live țintit pentru {target}? Dispozitivul selectat se poate comuta, poate suna sau se poate mișca. Starea alarmei nu se va schimba.",
          "liveWarning": "Acest test opțional poate activa dispozitivul selectat. Necesită confirmare explicită și un PIN de administrator. Nu armează și nu dezarmează niciodată RUBISE."
        },
        "tabs": {
          "reports": "Rapoarte",
          "session": "Sesiune de test"
        },
        "phases": {
          "delays": "Verif. întârzieri",
          "review": "Verificare finală",
          "credentials": "Test de credențiale",
          "walk_test": "Test de parcurgere a senzorilor",
          "notifications": "Verificarea notificărilor",
          "actions": "Verificarea acțiunilor și ieșirilor"
        },
        "events": "Evenimente observate",
        "title": "Test ghidat al alarmei",
        "session": {
          "expires": "Sesiunea expiră {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Nu a putut fi accesat în siguranță în timpul acestei sesiuni.",
          "reviewed": "Verificat în modul umbră; poate fi totuși necesară o confirmare live controlată."
        },
        "waiting": "Se așteaptă activitate a senzorilor fizici...",
        "reports": {
          "empty": "Încă nu există rapoarte de test ghidat.",
          "json": "Descarcă JSON",
          "csv": "Descarcă CSV"
        },
        "shadow": {
          "title": "Test umbră: alarma reală rămâne dezarmată",
          "body": "Evenimentele senzorilor fizici și ale credențialelor selectate sunt observate fără a porni întârzierea la intrare, a declanșa alarma, a rula rețete sau a controla hardware."
        },
        "notReady": "Testul nu poate porni până când verificările de pregătire nu sunt trecute.",
        "errors": {
          "acknowledge": "Confirmă limitarea de siguranță a testului umbră înainte de a începe.",
          "popupBlocked": "Browserul a blocat fereastra de imprimare. Permite ferestrele pop-up pentru Home Assistant și încearcă din nou."
        },
        "phaseHelp": {
          "review": "Confirmă rezultatele, limitările și lucrările ulterioare înainte de a finaliza raportul.",
          "delays": "Verifică temporizarea de intrare și de ieșire a modului selectat, fără a porni o numărătoare inversă reală.",
          "actions": "Verifică sirenele, releele, MQTT, ESPHome și ieșirile rețetelor. Această sesiune umbră nu le activează.",
          "notifications": "Verifică rutarea și folosește testul de notificare controlat existent când este necesară verificarea livrării.",
          "credentials": "Prezintă credențialele aprobate la cititoarele lor normale. Scanarea este observată, dar nu rulează nicio acțiune de alarmă.",
          "walk_test": "Activează fiecare senzor fizic selectat. Contactele trebuie deschise și închise; senzorii de mișcare au nevoie de o singură activare."
        },
        "subtitle": "Verifică senzorii, credențialele, întârzierile, notificările și ieșirile într-o sesiune umbră controlată.",
        "status": {
          "passed": "Reușit",
          "needs_review": "Necesită verificare",
          "skipped": "Omis",
          "active": "Activ",
          "paused": "În pauză",
          "cancelled": "Anulat",
          "expired": "Expirat",
          "failed": "Eșuat",
          "unavailable": "Indisponibil",
          "denied": "Refuzat",
          "waiting": "În așteptare",
          "starting": "Se pornește",
          "recognized": "Recunoscut",
          "in_progress": "În curs",
          "inaccessible": "Inaccesibil",
          "completed": "Finalizat",
          "idle": "Nu rulează"
        },
        "event": {
          "pause": "Test în pauză",
          "start": "Test pornit",
          "resume": "Test reluat",
          "finish": "Test încheiat",
          "cancel": "Test anulat",
          "skip": "Senzor omis",
          "credential_observed": "Credențială observată",
          "phase_result": "Rezultatul fazei înregistrat",
          "retest_sensor": "Retestarea senzorului a început",
          "sensor_observed": "Senzor fizic observat",
          "needs_review": "Senzor marcat pentru verificare",
          "observation_ignored": "Observație nesigură ignorată",
          "inaccessible": "Senzor marcat ca inaccesibil",
          "out_of_scope_sensor_observed": "Senzor din afara domeniului observat în siguranță"
        },
        "unknownReader": "Cititor necunoscut",
        "confirm": {
          "finish": "Încheii acest test ghidat și creezi raportul?",
          "cancel": "Anulezi acest test ghidat? Observațiile deja colectate vor rămâne în raport.",
          "finishIncomplete": "{{count}} de senzori selectați sunt încă incompleți. Încheii testul și îi înregistrezi ca necesitând atenție?",
          "finishIncomplete_one": "{{count}} senzor selectat este încă incomplet. Încheii testul și îl înregistrezi ca necesitând atenție?",
          "finishIncomplete_few": "{{count}} senzori selectați sunt încă incompleți. Încheii testul și îi înregistrezi ca necesitând atenție?"
        },
        "credentials": {
          "waiting": "Prezintă o credențială reală la un cititor configurat. Recunoașterea este înregistrată, dar nu va rula nicio acțiune de alarmă."
        },
        "presets": {
          "credentials": "Credențiale și cititoare",
          "full_installation": "Instalație completă",
          "sensors": "Toți senzorii de alarmă",
          "notifications": "Doar notificări",
          "actions": "Doar sirene și acțiuni"
        },
        "sessionTypes": {
          "selected_sensors": "Senzori selectați",
          "selected_zones": "Zone selectate",
          "full_installation": "Instalație completă",
          "failed_items_retest": "Retestează elementele eșuate",
          "post_maintenance": "Verificare după întreținere"
        },
        "delays": {
          "exit": "Întârziere la ieșire",
          "entry": "Întârziere la intrare",
          "trigger": "Întârziere la declanșare",
          "mode": "Mod de referință",
          "noMode": "Selectează un mod de referință la crearea sesiunii pentru a repeta configurația lui de temporizare."
        },
        "readiness": {
          "warningTitle": "Avertisment de pregătire",
          "session_already_active": "O sesiune de test ghidat este deja activă.",
          "alarm_not_disarmed": "Dezarmează alarma înainte de a începe un test ghidat.",
          "system_restore_active": "Așteaptă încheierea operațiunii de restaurare a sistemului.",
          "rf_pairing_active": "Împerecherea RF este activă și poate afecta observațiile despre senzori.",
          "sos_incident_active": "Rezolvă incidentul SOS sau de constrângere activ înainte de test.",
          "alarm_transition_or_incident_active": "Așteaptă încheierea tranziției sau a incidentului alarmei active.",
          "credential_enrollment_active": "Înrolarea credențialelor este activă și poate afecta observațiile despre credențiale."
        },
        "notifications": {
          "none": "Pentru această sesiune nu a fost selectată nicio destinație de notificare."
        }
      },
      "mqttHealth": {
        "turnOn": "Pornește",
        "online": "Online",
        "offline": "Offline",
        "silent": "Tăcut",
        "tamper": "Sabotaj",
        "connection": "Conexiune",
        "unknown": "Necunoscut",
        "batteryLabel": "Baterie",
        "refresh": "Reîmprospătează",
        "signal": "Semnal",
        "lastMessage": "Ultimul mesaj",
        "state": "Stare: {{value}}",
        "title": "Dispozitiv MQTT",
        "recent": "Mesaje recente",
        "battery": "Baterie {{value}}%",
        "subscribed": "Ascultă topicul",
        "batteryLow": "Baterie slabă {{value}}%",
        "importZigbee2mqtt": "Importă din Zigbee2MQTT",
        "notReported": "Nu este raportat de dispozitiv",
        "listenFailed": "Nu s-a putut porni ascultarea.",
        "listen": "Ascultă următorul mesaj",
        "listening": "Se ascultă 2 minute. Declanșează senzorul acum.",
        "noRecent": "Niciun mesaj recent. Folosește Ascultă, apoi declanșează senzorul.",
        "inputOff": "Intrarea senzorilor MQTT este oprită. Senzorii MQTT sunt ignorați până când este pornită."
      }
    },
    "sensorAlerts": {
      "title": "Alerte senzori",
      "rules": "Reguli",
      "addRule": "Adaugă regulă",
      "enable": "Activează alertele senzorilor",
      "enableDescription": "Trimite notificări când senzori individuali se declanșează în afara unei alarme",
      "noRules": "Nicio regulă configurată. Adaugă o regulă pentru a primi alerte de la senzori individuali.",
      "addRuleDialog": "Adaugă regulă de alertă a senzorilor",
      "editRuleDialog": "Editează regula de alertă a senzorilor",
      "deleteRule": "Șterge regula",
      "monitoring": {
        "title": "Alerte pentru senzorii binari Home Assistant",
        "description": "Alertele senzorilor binari Home Assistant te notifică atunci când senzorii selectați detectează activitate, chiar și când alarma este dezarmată. Nu declanșează alarma și nu schimbă starea alarmei.",
        "notAlarm": "Alertele senzorilor binari Home Assistant sunt independente de armarea alarmei. Trimit notificări și evenimente, dar nu declanșează alarma."
      },
      "tabs": {
        "rules": "Reguli",
        "active": "Alerte recente",
        "settings": "Setări"
      },
      "actions": {
        "addRule": "Adaugă regulă de alertă",
        "addMonitoringAlert": "Adaugă alertă pentru senzor binar Home Assistant",
        "addRuleShort": "Adaugă regulă",
        "test": "Test",
        "edit": "Editează",
        "delete": "Șterge",
        "acknowledge": "Confirmă",
        "mute": "Dezactivează sunetul 1 oră",
        "muteUntilCleared": "Dezactivează sunetul până la revenire la repaus",
        "save": "Salvează",
        "cancel": "Anulează",
        "createAlert": "Creează alerta",
        "selectSensors": "Selectează senzorii",
        "selectZones": "Selectează zonele",
        "selectTargets": "Selectează destinațiile",
        "advancedSettings": "Setări avansate",
        "saveSelection": "Salvează selecția",
        "saveTargets": "Salvează destinațiile",
        "saveAdvanced": "Salvează setările avansate",
        "addSensorAlert": "Adaugă regulă de alertă",
        "refreshHelp": "Reîncarcă regulile Alertelor senzorilor și starea alertelor recente"
      },
      "dialog": {
        "addTitle": "Adaugă alertă de senzor",
        "editTitle": "Editează alerta de senzor",
        "subtitle": "Trimite o notificare când senzorii sau zonele selectate devin active. Aceasta nu va declanșa alarma.",
        "selectSensorsTitle": "Selectează senzorii",
        "selectTargetsTitle": "Selectează destinațiile de notificare",
        "advancedTitle": "Setări avansate",
        "selectMonitoringSensorsTitle": "Selectează senzorii de monitorizare"
      },
      "alertTypes": {
        "default": {
          "title": "Implicit - orice activitate a senzorului",
          "description": "Notifică atunci când senzorii selectați se schimbă sau devin activi."
        },
        "activity": {
          "title": "Activitate detectată",
          "description": "Pentru senzori de mișcare, ocupare, vibrații, prezență și sunet."
        },
        "opened": {
          "title": "Ușă/fereastră deschisă",
          "description": "Pentru uși, ferestre, porți, uși de garaj și senzori de cutie poștală."
        },
        "leftOpen": {
          "title": "Lăsat deschis",
          "description": "Notifică dacă o ușă, o fereastră, o poartă sau o ușă de garaj rămâne deschisă prea mult."
        },
        "safety": {
          "title": "Pericol detectat",
          "description": "Pentru senzori de scurgere de apă, fum, CO, gaz, căldură și siguranță."
        },
        "deviceHealth": {
          "title": "Dispozitivul necesită atenție",
          "description": "Pentru senzori cu baterie slabă, sabotaj, problemă, indisponibili sau neactualizați."
        },
        "unavailable": {
          "title": "Senzor indisponibil",
          "description": "Notifică dacă senzorii selectați rămân indisponibili."
        },
        "silent": {
          "title": "Senzor tăcut prea mult timp",
          "description": "Notifică dacă senzorii selectați nu au raportat prea mult timp."
        },
        "custom": {
          "title": "Alertă binară personalizată",
          "description": "Alege manual comportamentul de declanșare."
        }
      },
      "steps": {
        "template": "Alege șablonul"
      },
      "fields": {
        "ruleName": "Numele regulii",
        "sensors": "Senzori",
        "targets": "Destinații",
        "zones": "Zone",
        "eventTypes": "Tipuri de evenimente",
        "onlySpecificModes": "Doar în anumite moduri",
        "notifyGroups": "Notifică grupurile",
        "notifySpecificDevices": "Notifică anumite dispozitive",
        "cooldown": "Pauză între alerte",
        "cooldownSeconds": "Pauză între alerte (secunde)",
        "ruleEnabled": "Regulă activată",
        "sensor": "Senzor",
        "trigger": "Declanșator",
        "duration": "Durată (secunde)",
        "noActivityDuration": "Durată fără activitate (secunde)",
        "notificationGroups": "Grupuri de notificare",
        "repeat": "Repetă notificările",
        "repeatInterval": "Interval de repetare",
        "notifyOnClear": "Notifică la revenirea la repaus",
        "title": "Numele alertei",
        "message": "Mesaj personalizat",
        "messagePreview": "Previzualizarea mesajului",
        "fireEvents": "Declanșează evenimente Home Assistant",
        "defaultGroup": "Grupul de notificare implicit",
        "showAcknowledged": "Arată alertele confirmate",
        "severity": "Gravitate",
        "category": "Categorie",
        "alertType": "Tipul alertei",
        "searchSensors": "Caută senzori...",
        "notify": "Notifică",
        "summary": "Rezumat",
        "advancedOptions": "Opțiuni avansate",
        "notifyWhen": "Notifică atunci când",
        "waitBeforeNotifying": "Așteaptă înainte de notificare",
        "activeStates": "Stări active",
        "clearStates": "Stări de repaus",
        "alarmStateCondition": "Doar când alarma este",
        "groups": "Grupuri",
        "mobileDevices": "Dispozitive mobile",
        "customEventTargets": "Destinații de evenimente personalizate",
        "sendTo": "Trimite către",
        "off": "Oprit",
        "source": "Sursă",
        "schedule": "Program",
        "searchZones": "Caută zone",
        "devices": "Dispozitive",
        "modeFilter": "Filtrul modurilor",
        "searchMonitoringSensors": "Caută senzori de monitorizare",
        "unknownBinaryClass": "Clasă binară necunoscută"
      },
      "types": {
        "specificSensors": "Senzori specifici",
        "zone": "Zonă"
      },
      "eventTypes": {
        "any": "Orice eveniment",
        "motion": "Mișcare",
        "contact": "Contact (deschis/închis)",
        "signal": "Semnal pierdut",
        "vibration": "Vibrații",
        "smoke": "Fum",
        "co": "CO",
        "water": "Apă",
        "activity": "Activitate"
      },
      "categories": {
        "activity": "Activitate",
        "safety": "Siguranță",
        "maintenance": "Întreținere",
        "perimeter": "Perimetru",
        "deviceHealth": "Starea dispozitivului",
        "custom": "Personalizat"
      },
      "severity": {
        "info": "Info",
        "warning": "Avertisment",
        "critical": "Critic",
        "emergency": "Urgență"
      },
      "templates": {
        "activityDetected": {
          "title": "Activitate detectată",
          "description": "Folosește pentru activitate de mișcare, ocupare, vibrații, sunet sau prezență."
        },
        "opened": {
          "title": "Ușă/fereastră deschisă",
          "description": "Folosește pentru uși, ferestre, deschideri și uși de garaj."
        },
        "leftOpen": {
          "title": "Lăsat deschis",
          "description": "Notifică dacă o ușă, o fereastră sau o deschidere rămâne activă o vreme."
        },
        "waterLeak": {
          "title": "Scurgere de apă",
          "description": "Alertă critică pentru senzori de scurgere sau de umiditate."
        },
        "smokeFire": {
          "title": "Fum / incendiu",
          "description": "Alertă de urgență pentru senzori de fum sau de căldură."
        },
        "coGas": {
          "title": "CO / gaz",
          "description": "Alertă de urgență pentru senzori de monoxid de carbon sau de gaz."
        },
        "tamperDetected": {
          "title": "Sabotaj detectat",
          "description": "Alertă critică pentru senzori de sabotaj sau de problemă."
        },
        "batteryLow": {
          "title": "Baterie slabă",
          "description": "Alertă de întreținere pentru senzori de baterie sau de problemă."
        },
        "sensorUnavailable": {
          "title": "Senzor indisponibil",
          "description": "Avertizează dacă un senzor binar Home Assistant rămâne indisponibil."
        },
        "sensorSilent": {
          "title": "Senzor tăcut prea mult timp",
          "description": "Avertizează dacă un senzor gestionat sau un senzor binar nu a raportat prea mult timp."
        },
        "customBinary": {
          "title": "Alertă personalizată pentru senzor binar Home Assistant",
          "description": "Creează o alertă personalizată pentru senzori gestionați sau entități binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Senzorul devine activ",
        "staysActive": "Senzorul rămâne activ o vreme",
        "becomesInactive": "Senzorul devine inactiv",
        "anyChange": "Senzorul își schimbă starea",
        "unavailableFor": "Senzorul este indisponibil",
        "noActivityFor": "Senzorul nu a raportat o vreme"
      },
      "durations": {
        "immediately": "Imediat",
        "seconds30": "30 de secunde",
        "minute1": "1 minut",
        "minutes5": "5 minute",
        "minutes10": "10 minute",
        "minutes30": "30 de minute",
        "hour1": "1 oră",
        "hours24": "24 de ore",
        "custom": "Personalizat"
      },
      "summary": {
        "selectedSensor": "Senzor selectat",
        "selectedSensors": "Senzori selectați",
        "noSensorsSelected": "0 selectați",
        "noTargetsSelected": "Nicio destinație selectată",
        "oneSensor": "1 senzor",
        "sensorCount": "{{count}} de senzori",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzori",
        "targetCount": "{{count}} de destinații",
        "targetCount_one": "{{count}} destinație",
        "targetCount_few": "{{count}} destinații",
        "zoneCount": "{{count}} de zone",
        "zoneCount_one": "{{count}} zonă",
        "zoneCount_few": "{{count}} zone",
        "default": "{{sensor}} va notifica {{targets}} când este detectată activitate.",
        "activity": "{{sensor}} va notifica {{targets}} când este detectată activitate.",
        "opened": "{{sensor}} va notifica {{targets}} când se deschide.",
        "leftOpen": "{{sensor}} va notifica {{targets}} dacă rămâne deschis timp de {{duration}}.",
        "safety": "{{sensor}} va notifica {{targets}} când este detectată o condiție de pericol.",
        "deviceHealth": "{{sensor}} va notifica {{targets}} când dispozitivul necesită atenție.",
        "unavailable": "{{sensor}} va notifica {{targets}} dacă rămâne indisponibil.",
        "silent": "{{sensor}} va notifica {{targets}} dacă nu a raportat timp de {{duration}}.",
        "custom": "{{sensor}} va notifica {{targets}} folosind declanșatorul selectat.",
        "binarySensorWithSeverity": "{{sensors}} senzori binari -> {{targets}} destinații · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} senzori gestionați -> {{targets}} destinații · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zone -> {{targets}} destinații · {{severity}}"
      },
      "conditions": {
        "always": "Întotdeauna",
        "disarmedOnly": "Doar când este dezarmată",
        "armedOnly": "Doar când este armată",
        "selectedStates": "Stări de alarmă selectate"
      },
      "discovery": {
        "recommended": "Senzori Home Assistant recomandați",
        "rubiseManaged": "Senzori gestionați RUBISE",
        "sourceManaged": "Senzori RF Bridge / MQTT",
        "otherBinary": "Alți senzori binari Home Assistant",
        "usesDevicesDiscovery": "Descoperirea candidaților reutilizează modelul de date al vizualizării Dispozitive.",
        "custom": "Personalizat",
        "recommendedManaged": "Senzori gestionați recomandați",
        "recommendedBinary": "Senzori binari recomandați",
        "securityBinary": "Senzori binari de securitate",
        "deviceHealthBinary": "Senzori binari pentru starea dispozitivelor",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entitate HA"
      },
      "help": {
        "numericThresholds": "Pentru temperatură, umiditate, CO2 sau alte praguri numerice, creează mai întâi un senzor binary_sensor Home Assistant de tip prag sau șablon, apoi adaugă-l aici.",
        "binaryOnly": "În această etapă, destinațiile de tip entitate Home Assistant sunt limitate la binary_sensor, dar alertele senzorilor binari Home Assistant pot urmări direct și senzorii gestionați RUBISE.",
        "canAlsoTriggerAlarm": "Aceasta adaugă doar notificări. Dacă un senzor gestionat este folosit și în Zone, poate declanșa în continuare alarma când este armată.",
        "numericSensorsUnsupported": "Senzorii numerici nu sunt încă acceptați pentru alertele senzorilor binari Home Assistant.",
        "safetyBinarySensor": "Senzorii de siguranță ar trebui de obicei să folosească gravitatea critică sau de urgență.",
        "severityBehavior": "Gravitatea controlează comportamentul notificării folosit de destinațiile selectate.",
        "notificationOnly": "Alertele senzorilor trimit doar notificări și evenimente. Nu declanșează alarma.",
        "rulesIntro": "Alertele senzorilor notifică destinațiile selectate când senzorii sau zonele devin active. Funcționează chiar și când alarma este dezarmată și nu declanșează niciodată alarma.",
        "recentAlerts": "Declanșările recente ale Alertelor senzorilor apar aici. Nu adaugi manual alerte din această filă."
      },
      "sourceTypes": {
        "sensorRule": "Regulă pentru senzor",
        "zoneRule": "Regulă pentru zonă",
        "binaryRule": "Regulă pentru senzor binar",
        "managedSensors": "Senzori gestionați",
        "zones": "Zone",
        "homeAssistantBinarySensors": "Senzori binari Home Assistant"
      },
      "schedule": {
        "always": "Mereu activă",
        "scheduled": "Programată",
        "disabled": "Dezactivată",
        "from": "Activă de la",
        "to": "Activă până la",
        "timezone": "Ora programului",
        "scheduledRange": "Programată {{start}}-{{end}}",
        "overnightHelp": "Intervalele peste noapte sunt acceptate. De exemplu, 22:00 până la 06:00 începe în ziua selectată și continuă în dimineața următoare."
      },
      "zonePicker": {
        "title": "Selectează zonele",
        "subtitle": "Regulile de zonă acoperă automat senzorii atribuiți în prezent fiecărei zone selectate.",
        "sensorCount": "{{count}} de senzori",
        "sensorCount_one": "{{count}} senzor",
        "sensorCount_few": "{{count}} senzori",
        "emptyWarning": "Această zonă nu are senzori atribuiți.",
        "emptyBadge": "Zonă goală"
      },
      "preview": {
        "willNotify": "Va notifica:"
      },
      "empty": {
        "noSensors": "Niciun senzor descoperit",
        "noRulesTitle": "Încă nicio regulă de alertă a senzorilor",
        "noRulesBody": "Creează alerte pentru mișcare, uși, scurgeri, fum, baterie, sabotaj sau senzori indisponibili. Alertele senzorilor trimit notificări chiar și când alarma este dezarmată.",
        "noRules": "Nicio regulă de alertă pentru senzori binari Home Assistant configurată. Adaugă o regulă pentru a primi notificări de la senzorii selectați chiar și când alarma este dezarmată.",
        "noActiveAlerts": "Nicio alertă de senzor recentă.",
        "noRecentAlertsTitle": "Nicio alertă de senzor recentă.",
        "noRecentAlertsBody": "Când o regulă de alertă a senzorilor se declanșează, va apărea aici cu regula, senzorul, gravitatea, destinația și ora."
      },
      "status": {
        "active": "activă",
        "critical": "critică",
        "acknowledged": "confirmată"
      },
      "validation": {
        "ruleNameRequired": "Numele regulii este obligatoriu",
        "selectSensor": "Selectează cel puțin un senzor",
        "selectZone": "Selectează cel puțin o zonă",
        "selectEventType": "Selectează cel puțin un tip de eveniment",
        "selectTarget": "Selectează cel puțin o destinație de notificare",
        "invalidSchedule": "Corectează intervalul orar al programului.",
        "invalidCooldown": "Introdu o pauză între alerte de la 0 la 86400 de secunde."
      },
      "description": "Trimite notificări de la senzorii selectați chiar și când alarma este dezarmată.",
      "saved": "Alerta de senzor a fost salvată.",
      "alertSent": "Alerta de test a fost trimisă.",
      "confirmDelete": "Ștergi această regulă de alertă a senzorilor?",
      "sections": {
        "managed": "Senzori gestionați",
        "binary": "Senzori binari Home Assistant"
      },
      "sources": {
        "managed": "Senzori gestionați",
        "managedShort": "Gestionați",
        "binary": "Senzori binari Home Assistant",
        "binaryShort": "Binar HA",
        "zone": "Zone",
        "zoneShort": "Zonă"
      },
      "cooldowns": {
        "none": "Fără pauză"
      },
      "alertOnly": {
        "label": "Mod doar alertă",
        "badge": "Doar alertă",
        "help": "Mută senzorii gestionați selectați într-o zonă doar de alertă, care nu declanșează alarma. Pot trimite notificări de Alertă de senzor, dar din acea zonă nu vor declanșa alarma principală.",
        "zoneName": "Senzori doar de alertă",
        "unassignWhenUnchecked": "Când este debifat, RUBISE poate elimina senzorii gestionați selectați din zona doar de alertă și îi poate lăsa neatribuiți.",
        "confirmTitle": "Muți senzorii în modul doar alertă?",
        "confirmMessage": "Unii dintre senzorii selectați sunt atribuiți unor zone de alarmă. Mutarea lor în modul doar alertă îi elimină din acele zone.",
        "confirmMove": "Mută în modul doar alertă",
        "secondaryHelp": "Folosește aceasta pentru senzorii pe care vrei să-i monitorizezi fără a-i face declanșatori de alarmă."
      },
      "settings": {
        "description": "Aceste valori implicite sunt folosite când regulile noi de alertă a senzorilor nu specifică propriile destinații, gravitate sau pauză între alerte. Programele folosesc automat ora Home Assistant. Nu afectează alarma principală.",
        "defaultGroupHelp": "Folosit când o regulă nouă de alertă a senzorilor nu alege propria destinație de notificare.",
        "defaultSeverity": "Gravitate implicită",
        "defaultSeverityHelp": "Folosită de regulile noi sau nespecificate de alertă a senzorilor. Gravitatea controlează cum livrează alerta motorul de notificări existent.",
        "defaultCooldown": "Pauză implicită între alerte",
        "defaultCooldownHelp": "Cât timp trebuie să aștepte aceeași regulă și același senzor înainte de a putea notifica din nou.",
        "scheduleTimezoneHelp": "Folosit pentru ferestrele programate ale Alertelor senzorilor, inclusiv intervalele de peste noapte, precum 22:00–06:00.",
        "fireEventsHelp": "Emite și evenimentul rubise_home_alarm_sensor_alert când se declanșează o Alertă de senzor. Este doar pentru automatizările și jurnalizarea Home Assistant; nu declanșează alarma. Reacțiile de alarmă asociate unei reguli rulează indiferent dacă aceasta este activată."
      },
      "sourceDescriptions": {
        "managed": "Senzori RUBISE gestionați de sistemul de alarmă. Potriviți pentru uși, senzori de mișcare, senzori RF Bridge și alți senzori de alarmă configurați.",
        "zone": "Urmărește fiecare senzor gestionat atribuit zonelor selectate. Senzorii adăugați ulterior în zonă sunt incluși automat.",
        "binary": "Senzori de siguranță sau de prezență din Home Assistant, precum senzorii de fum, gaz, scurgere, ușă, mișcare, vibrații sau ocupare."
      },
      "selection": {
        "managedHelp": "Alege unul sau mai mulți senzori gestionați RUBISE de urmărit.",
        "zoneHelp": "Alege una sau mai multe zone. Regula urmărește senzorii atribuiți în prezent acelor zone.",
        "zonesHelp": "Alege una sau mai multe zone. Regula urmărește senzorii atribuiți în prezent acelor zone.",
        "binaryHelp": "Alege unul sau mai mulți senzori binari Home Assistant de urmărit.",
        "missingSaved": "Senzori salvați care necesită atenție",
        "missingSavedHelp": "Acest senzor salvat nu mai este prezent în catalogul curent de candidați. Debifează-l pentru a elimina referința."
      },
      "scheduleDescriptions": {
        "always": "Această regulă poate notifica oricând.",
        "scheduled": "Această regulă notifică doar în intervalele de timp selectate.",
        "disabled": "Regula este salvată, dar nu va notifica până când nu este reactivată."
      },
      "errors": {
        "invalid_source": "Alege ce ar trebui să urmărească această regulă.",
        "notification_target_required": "Alege o destinație de notificare.",
        "unknown_notification_groups": "Unul dintre grupurile de notificare selectate nu mai există.",
        "unknown_notification_devices": "Unul dintre dispozitivele de notificare selectate nu mai există.",
        "invalid_severity": "Alege o gravitate validă.",
        "invalid_sensor_alert_severity": "Alege o gravitate implicită validă.",
        "invalid_schedule_mode": "Alege un mod de program valid.",
        "invalid_schedule_window": "Corectează intervalul orar al programului.",
        "scheduled_windows_required": "Adaugă o fereastră de program sau alege Mereu activă.",
        "invalid_schedule_time": "Folosește ore valide de program în format HH:MM.",
        "invalid_schedule_day": "Alege zile valide de program.",
        "invalid_cooldown": "Introdu o pauză între alerte de la 0 la 86400 de secunde.",
        "zones_required": "Selectează cel puțin o zonă.",
        "sensors_required": "Selectează cel puțin un senzor.",
        "entities_required": "Selectează cel puțin un senzor binar Home Assistant.",
        "only_binary_sensor_supported": "Aici pot fi folosite doar entități binary_sensor din Home Assistant.",
        "unknown_managed_sensors": "Unul dintre senzorii gestionați selectați nu mai există.",
        "rule_not_found": "Această regulă de alertă a senzorilor nu a fost găsită.",
        "duplicate_rule_id": "Există deja o regulă de alertă a senzorilor cu acest ID.",
        "no_enabled_notification_targets": "Nicio destinație de notificare selectată nu este activată și pregătită în prezent.",
        "notification_delivery_failed": "Testul nu a putut fi livrat niciunei destinații de notificare selectate.",
        "unknown_notification_users": "Una dintre persoanele selectate nu mai există."
      },
      "badges": {
        "info": "Info",
        "warning": "Avertisment",
        "critical": "Critic",
        "emergency": "Urgență"
      },
      "recent": {
        "clear": "Șterge alertele recente",
        "clearConfirmTitle": "Ștergi alertele recente?",
        "clearConfirmBody": "Ștergi lista Alerte recente? Aceasta șterge doar lista Alertelor senzorilor. Nu șterge istoricul alarmei sau regulile de alertă.",
        "clearSuccess": "Alertele recente au fost șterse.",
        "retentionTitle": "Lista alertelor recente",
        "retentionDescription": "Alerte recente este o listă ușoară cu declanșările Alertelor senzorilor. Ajută la verificarea regulii care s-a declanșat recent.",
        "retentionDays": "Păstrează alertele recente timp de",
        "retentionDaysHelp": "Zile în care se păstrează intrările din lista Alertelor senzorilor. Interval permis: 1 până la 365.",
        "maxEntries": "Număr maxim de alerte recente",
        "maxEntriesHelp": "Numărul maxim de intrări din lista Alertelor senzorilor care se păstrează. Interval permis: 10 până la 1000.",
        "notAlarmHistory": "Această listă nu este istoricul alarmei sau jurnalul de audit.",
        "invalidSettings": "Introdu valori de păstrare a alertelor recente în intervalul permis.",
        "timeToday": "Astăzi, {{time}}",
        "timeYesterday": "Ieri, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Reguli activate",
          "needs_attention": "Necesită atenție / reparare manuală",
          "temporarily_suspended": "Suspendate temporar",
          "user_disabled": "Dezactivate de utilizator"
        },
        "badges": {
          "needsAttention": "Necesită atenție",
          "suspended": "Suspendate"
        },
        "openDevices": "Deschide Dispozitivele",
        "unknownDevice": "destinație eliminată sau dezactivată",
        "blockedBy": "Blocată de dependența de dispozitivul de notificare: {{devices}}",
        "descriptions": {
          "enabled": "Aceste reguli sunt destinate să ruleze și nu au nicio dependență blocantă de dispozitive eliminate.",
          "user_disabled": "Aceste reguli au fost dezactivate de un administrator și nu sunt activate niciodată automat.",
          "needs_attention": "Recuperarea nu mai este sigură sau posibilă. Verifică și salvează o destinație de înlocuire validă înainte de a activa regula.",
          "temporarily_suspended": "Aceste reguli sunt activate, dar acum nu pot trimite nimic. Fiecare arată ce așteaptă."
        },
        "noPhone": "Nimeni nu ar fi anunțat. Activează un telefon în Dispozitive sau editează regula și alege pe cine să anunțe."
      },
      "alertSentCount": "Alerta de test a fost acceptată de {{count}} de destinații.",
      "alertSentCount_one": "Alerta de test a fost acceptată de {{count}} destinație.",
      "alertSentCount_few": "Alerta de test a fost acceptată de {{count}} destinații.",
      "testPartial": "Alerta de test a fost acceptată de {{accepted}} destinații; {{failed}} destinații au eșuat.",
      "testOutcomeUnknown": "Cererea de notificare a expirat după trimitere și este posibil să fi fost totuși livrată.",
      "testNotSent": "Testul nu a fost trimis. Această regulă nu poate livra alerte acum. Verifică dacă regula și Alertele senzorilor sunt activate.",
      "testWouldNotFireNow": "Testul a fost trimis. O alertă reală nu s-ar declanșa acum din cauza programului sau a filtrului de moduri al acestei reguli.",
      "cameraChannels": "Canale de detecție pentru această alertă",
      "deviceRules": {
        "help": "Reguli create de dispozitivele gestionate, precum un panou de alarmă ESPHome. Editează-le aici sau pe dispozitiv.",
        "status": "Stare",
        "empty": "Încă nicio regulă de dispozitiv. Dispozitivele gestionate care își creează propriile reguli de alertă le listează aici."
      },
      "reactions": {
        "runs": "Rulează: {{reactions}}"
      }
    },
    "devices": {
      "title": "Dispozitive",
      "mobileDevices": "Dispozitive mobile",
      "manualAddedDevices": "Dispozitive adăugate manual",
      "customEventTargets": "Destinații de evenimente personalizate",
      "alarmInputs": "Intrări de alarmă - senzori binari",
      "alarmInputsTab": "Intrări de alarmă",
      "actionTargets": {
        "title": "Acțiuni alarmă",
        "description": "Conectează lumini, comutatoare, butoane, scripturi, scene, sirene și alte entități controlabile, pentru ca Rețetele să poată reacționa când se schimbă starea alarmei.",
        "sections": {
          "connected": "Dispozitive de acțiune conectate",
          "available": "Dispozitive de acțiune disponibile",
          "manual": "Dispozitiv de acțiune manual"
        },
        "actions": {
          "addAsActionDevice": "Adaugă ca dispozitiv de acțiune",
          "useInRecipes": "Folosește în Rețete",
          "addManualActionDevice": "Adaugă dispozitiv de acțiune manual"
        }
      },
      "rfBridgeBinarySensors": "Senzori binari RF-Bridge",
      "manualInput": "Intrare manuală",
      "registeredTargets": "Destinații înregistrate",
      "discoveredOutputEntities": "Entități de ieșire descoperite",
      "eventEntities": "Entități de eveniment",
      "managedDevices": "Dispozitive gestionate",
      "notes": {
        "mobileDevices": "Destinațiile Android și iPhone sunt descoperite din serviciile notify mobile_app din Home Assistant. Deschiderea Dispozitivelor sau a Notificărilor reîmprospătează această listă. Disponibilitatea are doar rol informativ.",
        "manualNotify": "Adaugă serviciile notify care nu sunt descoperite automat. Folosește numele serviciului așa cum apare în HA, de exemplu notify.mobile_app_phone sau mobile_app_phone.",
        "customEventTargets": "Destinațiile de evenimente personalizate pot fi selectate oriunde poate fi selectată o destinație de telefon, dar livrarea declanșează un eveniment Home Assistant în loc de o notificare push.",
        "rfBridgeBinarySensors": "Acești senzori sunt gestionați de RF Bridge și urmăriți automat. Folosește Asociază ca intrare pentru a adăuga o asociere de entitate pentru modificările de stare în timp real.",
        "manualInput": "Adaugă orice entitate HA ca intrare de alarmă - util pentru entitățile nedescoperite automat, senzorii virtuali sau integrările personalizate.",
        "registeredTargets": "Aceste destinații sunt disponibile în Acțiuni alarmă și Programe. Adaugă destinații personalizate pentru entitățile nedescoperite automat.",
        "discoveredOutputs": "Lumini, comutatoare și alte entități controlabile descoperite automat.",
        "eventEntities": "Entitățile de eveniment se declanșează la acțiuni fizice, precum apăsări de buton și sunete de sonerie. Starea lor este întotdeauna un marcaj temporal; orice schimbare de stare înseamnă că a avut loc un eveniment. Adaugă-le mai jos ca Sursă de senzor pentru a direcționa evenimentele în fluxul alarmei."
      },
      "empty": {
        "noMobileDevices": "Încă nu au fost descoperite dispozitive de notificare ale aplicației mobile.",
        "noManualDevices": "Nu a fost adăugat niciun dispozitiv de notificare manual.",
        "noCustomEventTargets": "Nu a fost adăugată nicio destinație de notificare prin eveniment personalizat.",
        "noBinarySensors": "Nu s-au găsit senzori binari compatibili.",
        "noRegisteredTargets": "Încă nu există destinații înregistrate. Înregistrează entități mai jos sau adaugă unele personalizate.",
        "noOutputEntities": "Nu s-au găsit entități de ieșire.",
        "noEventEntities": "Nu s-au găsit entități de eveniment prin descoperire.",
        "noConnectedEventSources": "Încă nu este conectată nicio sursă de evenimente. Adaugă una din lista de mai jos."
      },
      "actions": {
        "bindAsInput": "Asociază ca intrare",
        "scanning": "Se scanează...",
        "refreshMobileDevices": "Descoperă destinații de notificare",
        "manualNotifyDevice": "Dispozitiv notify manual",
        "customEventTarget": "Destinație de eveniment personalizat",
        "addAlarmInput": "Adaugă intrare de alarmă",
        "customTarget": "Destinație personalizată",
        "customEvent": "Eveniment personalizat",
        "registerAsTarget": "Înregistrează ca destinație",
        "addAsSensorSource": "Adaugă ca sursă de senzor",
        "addCustomEventEntity": "Adaugă entitate de eveniment personalizat"
      },
      "labels": {
        "customEvent": "Eveniment personalizat",
        "registered": "Înregistrat",
        "sensorSourceActive": "Sursa de senzor este activă"
      },
      "intro": {
        "title": "Conectează dispozitive",
        "body": "Conectează entități Home Assistant la RUBISE Home Alarm. Dispozitive te ajută să descoperi și să adaugi entități; gestionarea pe termen lung se face în Senzori, Rețete și Notificări."
      },
      "tabs": {
        "alarmSensors": "Senzori de alarmă",
        "alarmActions": "Acțiuni alarmă",
        "eventSources": "Surse de evenimente",
        "notificationDevices": "Dispozitive de notificare",
        "lifecycle": "Ciclu de viață"
      },
      "alarmSensors": {
        "title": "Senzori de alarmă",
        "description": "Conectează senzori binari Home Assistant, precum cei de ușă, fereastră, mișcare, fum și scurgere, pentru ca aceștia să poată declanșa alarma.",
        "recommendedDescription": "Senzorii binari externi Home Assistant recomandați sunt de obicei cei mai buni candidați pentru a fi adăugați ca senzori de alarmă.",
        "rubiseEntitiesDescription": "Acești senzori binari sunt creați de RUBISE Home Alarm pentru vizibilitate în Home Assistant. De obicei sunt deja conectați prin sistemul lor sursă și nu trebuie adăugați înapoi ca senzori de alarmă.",
        "sourceManagedDescription": "Aceste entități provin din surse MQTT sau RF Bridge pe care RUBISE Home Alarm le poate gestiona deja prin filele Senzori, MQTT Manager sau RF Bridge. Sunt ascunse aici implicit pentru a evita asocierile duplicate.",
        "otherDescription": "Alți senzori binari pot fi totuși utilizabili, dar clasa lor de dispozitiv nu este unul dintre tipurile obișnuite de senzori de alarmă. Verifică starea entității înainte de adăugare.",
        "manualDescription": "Adaugă orice binary_sensor Home Assistant ca intrare de alarmă, dacă nu a fost descoperit automat. Folosește ID-ul entității exact așa cum apare în Home Assistant.",
        "sections": {
          "connected": "Senzori de alarmă conectați",
          "recommended": "Senzori Home Assistant recomandați",
          "rubiseEntities": "Entități RUBISE Home Alarm",
          "sourceManaged": "Senzori binari gestionați de sursă",
          "mqttBinary": "Senzori binari MQTT",
          "rfBridgeBinary": "Senzori binari RF Bridge",
          "other": "Alți senzori binari",
          "manual": "Senzor de alarmă manual"
        },
        "empty": {
          "noConnected": "Încă nu există senzori de alarmă Home Assistant conectați.",
          "noRecommended": "Nu s-au găsit senzori binari externi recomandați.",
          "noOther": "Nu s-au găsit alți senzori binari."
        },
        "actions": {
          "addAsAlarmSensor": "Adaugă ca senzor de alarmă",
          "manageInSensors": "Gestionează în Senzori",
          "viewInSensors": "Vezi în Senzori",
          "alreadyRepresented": "Deja reprezentat",
          "addManualAlarmSensor": "Adaugă senzor de alarmă manual",
          "manageInMqttManager": "Gestionează în MQTT Manager",
          "manageInRfBridge": "Gestionează în RF Bridge"
        },
        "typesHelp": "Ce înseamnă aceste tipuri?"
      },
      "eventSources": {
        "title": "Surse de evenimente",
        "description": "Conectează entități de eveniment Home Assistant, precum butoane, sonerii, telecomenzi sau acțiuni unice, pentru ca evenimentele lor să poată fi convertite în activitate a senzorilor de alarmă.",
        "help": "Sursele de evenimente nu se comportă ca senzorii normali deschis/închis. Se declanșează când are loc un eveniment, apoi revin la așteptarea următorului eveniment.",
        "sections": {
          "connected": "Surse de evenimente conectate",
          "available": "Surse de evenimente disponibile",
          "manual": "Sursă de evenimente manuală"
        },
        "actions": {
          "addEventSource": "Adaugă sursă de evenimente",
          "manageNormalization": "Gestionează normalizarea",
          "addManualEventSource": "Adaugă sursă de evenimente manuală"
        },
        "lastLabel": "ultimul",
        "typesLabel": "tipuri"
      },
      "notificationDevices": {
        "title": "Dispozitive de notificare",
        "description": "Gestionează destinațiile Companion App, HTML5 browser push, entități notify, servicii vechi și ieșiri de evenimente.",
        "help": "Descoperă destinațiile de notificare din Home Assistant, apoi verifică-le și activează-le în RUBISE. Serviciile manuale și ieșirile de evenimente rămân disponibile pentru integrările care nu pot fi descoperite.",
        "sections": {
          "mobile": "Destinații de notificare descoperite",
          "manual": "Servicii de notificare manuale",
          "customEvents": "Destinații de notificare prin eveniment personalizat"
        },
        "actions": {
          "configureInNotifications": "Configurează în Notificări",
          "addManualNotifyService": "Adaugă serviciu notify manual",
          "addCustomEventTarget": "Adaugă destinație de eveniment personalizat",
          "removeFromRubise": "Elimină din RUBISE",
          "restore": "Restabilește",
          "deletePermanently": "Șterge definitiv",
          "completeSetup": "Finalizează configurarea",
          "manage": "Gestionează",
          "editEventTarget": "Editează evenimentul"
        },
        "lifecycle": {
          "removedTitle": "Dispozitive eliminate",
          "removedDescription": "Destinațiile excluse rămân salvate, pentru ca descoperirea să nu le poată adăuga din nou. Sunt dezactivate și detașate de fiecare rută RUBISE.",
          "empty": "Niciun dispozitiv de notificare eliminat.",
          "removedAt": "Eliminat: {{time}}",
          "stableId": "ID stabil: {{id}}",
          "notAvailable": "Indisponibil",
          "feedback": {
            "removed": "Dispozitivul a fost eliminat din RUBISE, iar {{count}} de referințe live au fost detașate. Rutele sigure au fost salvate pentru recuperare.",
            "removed_one": "Dispozitivul a fost eliminat din RUBISE, iar {{count}} referință live a fost detașată. Rutele sigure au fost salvate pentru recuperare.",
            "removed_few": "Dispozitivul a fost eliminat din RUBISE, iar {{count}} referințe live au fost detașate. Rutele sigure au fost salvate pentru recuperare.",
            "restored": "Dispozitivul a fost restabilit dezactivat. {{restored}} rute sigure au fost recuperate; {{conflicts}} conflicte și {{manual}} dependențe manuale necesită încă verificare.",
            "purged": "Configurația dispozitivului a fost ștearsă definitiv. Istoricul livrărilor rămâne disponibil. Regulile suspendate care depindeau de el necesită acum reparare manuală.",
            "restoredStillOff": "Dispozitivul este restabilit, dar încă oprit, așa că nu primește nimic deocamdată. Pornește-l când ești gata.",
            "turnOn": "Pornește"
          },
          "dialog": {
            "title": "Elimini dispozitivul de notificare din RUBISE?",
            "detach": "Destinația va fi dezactivată și detașată de la toate rutele de notificare RUBISE.",
            "discovery": "Descoperirea va ține minte excluderea și nu va adăuga din nou și nu va activa această destinație.",
            "homeAssistant": "Entitatea, dispozitivul, serviciul sau înregistrarea browserului HTML5 din Home Assistant nu va fi șters.",
            "restore": "Îl poți restabili mai târziu, dar va reveni dezactivat și fără rute."
          },
          "purgeDialog": {
            "title": "Ștergi definitiv acest dispozitiv eliminat?",
            "warning": "Aceasta șterge definitiv configurația dispozitivului RUBISE, preferințele salvate și suprascrierile de șabloane de mesaje specifice dispozitivului. Nu poate fi restabilit.",
            "history": "Istoricul existent al livrării notificărilor este păstrat.",
            "homeAssistant": "Entitatea, dispozitivul, serviciul sau înregistrarea browserului HTML5 din Home Assistant nu este șters.",
            "suppression": "Pentru destinațiile descoperite de Home Assistant, RUBISE păstrează doar un marcaj ascuns de suprimare, pentru ca descoperirea să nu poată recrea dispozitivul."
          },
          "preview": {
            "manual": "Reaprobare manuală sau stare revocată definitiv",
            "routeCount": "{{count}} de asocieri de rute sigure pot fi detașate sau restabilite automat.",
            "routeCount_one": "{{count}} asociere de rută sigură poate fi detașată sau restabilită automat.",
            "routeCount_few": "{{count}} asocieri de rute sigure pot fi detașate sau restabilite automat.",
            "sensorAlerts": "{{count}} de reguli de alertă a senzorilor se pot suspenda sau relua, în funcție de destinațiile activate utilizabile.",
            "sensorAlerts_one": "{{count}} regulă de alertă a senzorilor se poate suspenda sau relua, în funcție de destinațiile activate utilizabile.",
            "sensorAlerts_few": "{{count}} reguli de alertă a senzorilor se pot suspenda sau relua, în funcție de destinațiile activate utilizabile.",
            "conflicts": "{{count}} de rute nu pot fi restabilite automat deoarece proprietarul lor a fost editat sau șters.",
            "conflicts_one": "{{count}} rută nu poate fi restabilită automat deoarece proprietarul ei a fost editat sau șters.",
            "conflicts_few": "{{count}} rute nu pot fi restabilite automat deoarece proprietarul lor a fost editat sau șters.",
            "automatic": "Modificări de rute sigure pentru dependențe"
          },
          "restoreDialog": {
            "manual": "Autoritatea de încredere fără PIN, autoritatea Quick Arm și acțiunile de execuție revocate nu sunt niciodată restabilite automat.",
            "disabled": "Dispozitivul revine dezactivat. Rutele pot fi recuperate, dar livrarea nu se va relua până când un administrator nu activează dispozitivul.",
            "title": "Restabilești acest dispozitiv de notificare în RUBISE?"
          }
        },
        "html5": {
          "status": {
            "available": "Disponibil",
            "entityMissing": "Entitate lipsă",
            "disabled": "Dezactivat",
            "unknown": "Stare necunoscută",
            "subscriptionExpired": "Abonament expirat",
            "registrationRemoved": "Înregistrare eliminată",
            "replacementAvailable": "Înlocuire disponibilă",
            "temporarilyUnavailable": "Temporar indisponibil",
            "pendingReload": "Reîncărcare în curs"
          },
          "actions": {
            "sendTest": "Trimite testul",
            "repair": "Repară",
            "recheck": "Verifică din nou",
            "addTarget": "Adaugă destinația",
            "useReplacement": "Folosește înlocuirea",
            "reload": "Reîncarcă integrarea",
            "registrationReady": "Am înregistrat acest browser"
          },
          "repair": {
            "stepsTitle": "Pași de recuperare",
            "manualPath": "Cale manuală: {{path}}.",
            "chooseReplacement": "Alege o înlocuire",
            "title": "Repară destinația browser push",
            "endpoint": "Punct final HTML5 nou descoperit",
            "stepRegister": "Permite notificările și înregistrează din nou HTML5 browser push.",
            "stepOpen": "Deschide Home Assistant în browserul care ar trebui să primească notificările.",
            "stepRecheck": "Revino aici și selectează Verifică din nou. Dacă apare un nou punct final, înlocuiește mai jos punctul final salvat.",
            "preserveReferences": "Înlocuirea schimbă doar punctul final Home Assistant. ID-ul stabil al destinației RUBISE și toate referințele existente sunt păstrate."
          },
          "candidates": {
            "available": "Disponibile pentru adăugare",
            "title": "Înregistrări noi de browser",
            "description": "Aceste puncte finale HTML5 sunt vizibile în Home Assistant, dar nu sunt configurate în RUBISE. Verifică numele browserului înainte de a adăuga unul; RUBISE nu ghicește niciodată proprietarul după nume."
          },
          "lastFailure": "Ultima eroare de trimitere: {{time}}",
          "feedback": {
            "rechecked": "Starea de funcționare a fost verificată din nou.",
            "reloaded": "HTML5 Push Notifications a fost reîncărcat, iar starea de funcționare a fost verificată din nou.",
            "reloadUnavailable": "Reîncărcarea automată nu a fost disponibilă. Deschide {{path}}, reîncarcă-o, apoi verifică din nou.",
            "testAccepted": "Home Assistant a acceptat cererea de test. Aceasta nu dovedește că browserul a afișat-o.",
            "testConfirmed": "Browserul a confirmat primirea notificării de test.",
            "testUnconfirmed": "Furnizorul push al Home Assistant a acceptat testul, dar RUBISE nu a primit confirmarea browserului în 3 secunde. Verifică permisiunile de notificare ale browserului și ale sistemului de operare, datele site-ului și service worker-ul, precum și gestionarea HTTPS și WebSocket de către reverse proxy.",
            "registrationReady": "Înregistrarea browserului a fost notată. Reîncarcă HTML5 Push Notifications, apoi verifică din nou dacă există noul punct final.",
            "replaced": "Înlocuirea a fost salvată. Grupurile, regulile și șabloanele existente fac în continuare referire la aceeași destinație RUBISE."
          },
          "reason": {
            "available": "Home Assistant expune în prezent această destinație browser push.",
            "entityMissing": "Entitatea de notificare Home Assistant salvată nu este încărcată în prezent.",
            "registrationRemoved": "Înregistrarea anterioară a browserului nu mai este prezentă în Home Assistant.",
            "disabled": "Această entitate de notificare este dezactivată în registrul de entități Home Assistant.",
            "unknown": "RUBISE nu a putut determina starea curentă de funcționare a acestei destinații.",
            "pendingReload": "RUBISE a cerut Home Assistant să reîncarce HTML5 Push Notifications și așteaptă reconcilierea.",
            "temporarilyUnavailable": "Destinația salvată este temporar indisponibilă. Configurația și referințele ei sunt păstrate.",
            "replacementAvailable": "Este disponibilă o nouă înregistrare de browser neconfigurată. Verifică-o înainte de a înlocui punctul final salvat.",
            "subscriptionExpired": "Abonamentul browserului a respins o trimitere ca expirată. Înregistrează din nou browser push, apoi înlocuiește această destinație cu noul punct final."
          },
          "manualPath": "Setări > Dispozitive și servicii > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personal",
            "notification_only": "Doar notificări",
            "shared_alarm_interface": "Panou de alarmă"
          },
          "configured": "configurat",
          "notConfigured": "neconfigurat",
          "summary": "{{profile}} · acțiuni securizate: {{status}}",
          "configure": "Configurează în Managerul de credențiale"
        },
        "setup": {
          "assignedUser": "Utilizator RUBISE atribuit",
          "usageProfile": "Profilul de utilizare al dispozitivului",
          "pinFallback": "Permite alternativa PIN RUBISE",
          "testSeverity": "Gravitatea testului",
          "sendTest": "Trimite testul",
          "browserPush": "Browser push",
          "unassigned": "Neatribuit",
          "total": "Total destinații",
          "delivery": "Primește alerte RUBISE pe acest dispozitiv",
          "companionDevices": "Dispozitive Companion App",
          "testTitle": "Testează destinația de notificare",
          "otherServices": "Alte servicii de notificare",
          "companionSecurity": "Securitatea Companion personală",
          "secureApproval": "Permite aprobarea securizată a dispozitivului",
          "title": "Configurează destinația de notificare",
          "noBrowserPush": "Nu este configurată nicio destinație browser push.",
          "deliveryHelp": "Când este activat, RUBISE trimite mesaje de alarmă și de sistem acestui dispozitiv. Dezactivarea oprește alertele fără a-i șterge configurarea.",
          "securityHelp": "Aprobarea acțiunilor protejate este sensibilă din punct de vedere al securității și se salvează imediat prin Managerul de credențiale, cu verificări de administrator și Blocare configurație.",
          "effectiveMode": "Mod efectiv",
          "addTarget": "Adaugă destinația",
          "transport": "Transport",
          "useDeviceDefault": "Implicit dispozitiv",
          "readiness": "Pregătirea configurării",
          "overrideApplied": "Suprascrierea volumului aplicată",
          "receipt": "Starea confirmării de primire",
          "testConfirmed": "Destinația a confirmat primirea notificării de test.",
          "testAccepted": "Home Assistant a acceptat testul. Verifică destinația pentru a confirma că a fost afișat.",
          "testKind": "Tipul testului",
          "testActionable": "Butoane de acțiune",
          "testPlain": "Notificare simplă",
          "testPlainHelp": "Testează livrarea de bază, fără butoane de acțiune.",
          "testActionableHelp": "Trimite un buton inofensiv Deschide RUBISE. Nu armează, nu dezarmează, nu confirmă și nu rezolvă nimic.",
          "testUnconfirmed": "Home Assistant a finalizat cererea de trimitere, dar RUBISE nu a primit confirmarea dispozitivului. Verifică înregistrarea notificărilor Companion App, permisiunile și diagnosticarea push.",
          "essentials": "Esențiale",
          "appRegistration": "Înregistrarea aplicației",
          "appRegistrationHelp": "Alege înregistrarea RUBISE App în așteptare afișată pe telefonul pe care îl configurezi.",
          "selectAppRegistration": "Alege o înregistrare a aplicației",
          "appRegistrationRequired": "Alege înregistrarea RUBISE App în așteptare pentru această destinație de notificare.",
          "saveAndVerify": "Salvează și verifică",
          "appTitle": "Configurează RUBISE App",
          "savingAndVerifying": "Se salvează și se verifică…",
          "advancedSecurity": "Politica acțiunilor protejate",
          "readinessNotChecked": "Salvează și verifică pentru a testa acest dispozitiv.",
          "saveFailed": "Configurarea Companion App nu a putut fi salvată.",
          "verifiedReady": "Configurarea a fost salvată, iar acest dispozitiv este pregătit.",
          "advanced": "Setări avansate de notificare și securitate",
          "verifiedAttention": "Configurarea a fost salvată, dar una sau mai multe verificări de pregătire necesită atenție.",
          "userRequired": "Alege un utilizator RUBISE atribuit pentru profilurile Personal sau Interfață de alarmă comună.",
          "deliveryReadinessHelp": "Verificarea controlează livrarea și cerințele pentru profilul de utilizare selectat.",
          "readinessHelp": "Fiecare verificare trebuie să treacă înainte ca acest dispozitiv personal să poată aproba în siguranță acțiuni protejate ale alarmei.",
          "savedVerificationFailed": "Configurarea a fost salvată, dar pregătirea nu a putut fi verificată. Verifică conexiunea și încearcă din nou verificarea.",
          "partialSave": "Securitatea Companion a fost salvată, dar setările de notificare nu. Starea de securitate salvată a fost reîmprospătată; verifică eroarea și salvează din nou.",
          "reviewStep": "Verificare",
          "previous": "Înapoi",
          "next": "Următorul",
          "identityStep": "Identitate",
          "alertsStep": "Alerte și securitate",
          "progressLabel": "Progresul configurării dispozitivului",
          "staleConflict": "Această configurare s-a schimbat în altă parte cât timp o editai. Ciorna ta este păstrată. Verifică aceste câmpuri înainte de a salva din nou: {{fields}}"
        },
        "status": {
          "ready": "Pregătit",
          "setupRequired": "Configurare necesară",
          "needsAttention": "Necesită atenție"
        },
        "summary": {
          "user": "Utilizator: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Livrare: {{status}}",
          "secureActions": "Acțiuni securizate: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Înregistrări ale aplicației",
          "description": "Gestionează instalările RUBISE App care s-au conectat la această instanță Home Assistant. Autoritatea de înregistrare este separată de livrarea către destinația de notificare.",
          "status": {
            "pending": "Așteaptă configurarea",
            "active": "Active",
            "signed_out": "Deconectate",
            "disabled": "Dezactivate",
            "revoked": "Revocate"
          },
          "select": "Selectează {{name}}",
          "reportedName": "Numele raportat al dispozitivului: {{name}}",
          "platformVersion": "{{platform}} · aplicația {{version}}",
          "lastSeen": "Văzut ultima dată: {{time}}",
          "stableId": "ID înregistrare: {{id}}",
          "assignedUser": "Utilizator atribuit: {{user}}",
          "linkedTarget": "Destinație de notificare: {{target}}",
          "notLinked": "Neasociat",
          "revokedAt": "Revocat: {{time}}",
          "manageTarget": "Gestionează destinația",
          "rename": "Redenumește",
          "enable": "Reactivează",
          "disable": "Dezactivează",
          "revoke": "Revocă",
          "selected": "{{count}} de înregistrări în așteptare selectate",
          "selected_one": "{{count}} înregistrare în așteptare selectată",
          "selected_few": "{{count}} înregistrări în așteptare selectate",
          "revokeSelected": "Revocă selecția",
          "empty": "Încă nu s-a conectat nicio înregistrare RUBISE App.",
          "revokedTitle": "Avansat · Istoricul înregistrărilor",
          "revokedDescription": "Înregistrările revocate sunt ascunse din lista principală de dispozitive și sunt șterse automat după perioada de păstrare configurată.",
          "noRevoked": "Nicio înregistrare nu a fost revocată.",
          "feedback": {
            "set_alias": "Numele înregistrării a fost salvat.",
            "disable": "{{count}} de înregistrări dezactivate.",
            "disable_one": "{{count}} înregistrare dezactivată.",
            "disable_few": "{{count}} înregistrări dezactivate.",
            "enable": "{{count}} de înregistrări reactivate.",
            "enable_one": "{{count}} înregistrare reactivată.",
            "enable_few": "{{count}} înregistrări reactivate.",
            "revoke": "{{count}} de înregistrări revocate și disociate de RUBISE.",
            "revoke_one": "{{count}} înregistrare revocată și disociată de RUBISE.",
            "revoke_few": "{{count}} înregistrări revocate și disociate de RUBISE.",
            "reject_takeover": "Cererea de schimbare a contului a fost respinsă.",
            "approve_takeover": "Schimbarea contului a fost aprobată. Dispozitivul trebuie să finalizeze din nou configurarea.",
            "deny_role_request": "Cererea de rol a fost refuzată. Rolul aprobat existent rămâne neschimbat.",
            "approve_targetless_panel": "Panoul de alarmă a fost aprobat. Livrarea notificărilor rămâne neasociată.",
            "sos_button_on": "Butonul SOS a fost activat pentru acest telefon.",
            "sos_button_off": "Butonul SOS a fost dezactivat pentru acest telefon."
          },
          "manageFailed": "Modificarea înregistrării aplicației nu a putut fi salvată.",
          "noTarget": "RUBISE nu a putut încă crea o destinație de configurare pentru această înregistrare a aplicației. Ține aplicația conectată, apoi încearcă din nou Finalizează configurarea.",
          "renameTitle": "Redenumește înregistrarea aplicației",
          "selectTargetTitle": "Alege destinația de notificare",
          "revokeTitle": "Revoci {{count}} de înregistrări ale aplicației?",
          "revokeTitle_one": "Revoci {{count}} înregistrare a aplicației?",
          "revokeTitle_few": "Revoci {{count}} înregistrări ale aplicației?",
          "alias": "Alias de administrator",
          "aliasHelp": "Acest nume este stocat doar în RUBISE și nu este suprascris când aplicația se reconectează. Lasă-l gol pentru a folosi numele raportat al dispozitivului.",
          "selectTargetHelp": "Alege destinația de notificare Home Assistant pentru {{name}}.",
          "notificationTarget": "Destinație de notificare",
          "revokeWarning": "Revocarea este definitivă. Accesul RUBISE, cheile înregistrate, atribuirile și aprobările securizate în așteptare pentru înregistrările selectate vor fi eliminate.",
          "haRegistrationRemains": "RUBISE elimină din Home Assistant și dispozitivul acestui telefon, împreună cu senzorii lui. Dispozitivele Home Assistant Companion nu sunt afectate.",
          "confirmRevoke": "Revocă înregistrarea",
          "ready": "Pregătit",
          "setupRequired": "Configurare necesară",
          "offline": "Offline",
          "needsAttention": "Necesită atenție",
          "advancedDiagnostics": "Diagnosticare avansată",
          "saveRetention": "Salvează setările de păstrare",
          "haCleanup": "Curăță dispozitivele aplicației Home Assistant",
          "haCleanupHelp": "Elimină dispozitivele și senzorii pe care autentificările vechi sau înlocuite ale aplicației RUBISE le-au lăsat în Home Assistant. Dispozitivele Home Assistant Companion nu sunt atinse niciodată.",
          "haCleanupConfirm": "Elimini {count} dispozitive învechite ale aplicației RUBISE din Home Assistant? {names}",
          "haCleanupNone": "Niciun dispozitiv învechit al aplicației RUBISE în Home Assistant.",
          "haCleanupDone": "Au fost eliminate {count} dispozitive învechite ale aplicației RUBISE din Home Assistant.",
          "signedOut": "Deconectat",
          "revocationReason": "Motiv: {{reason}}",
          "rejectTakeover": "Respinge cererea",
          "historyPage": "Pagina {{page}} din {{pages}}",
          "notificationReady": "Alertele RUBISE sunt pregătite",
          "registrationHistory": "Istoricul înregistrărilor",
          "notificationPaused": "Alertele RUBISE sunt oprite",
          "approveTakeover": "Aprobă schimbarea contului",
          "rejectTakeoverTitle": "Respingi această schimbare de cont?",
          "lastTrustedActivity": "Ultima activitate de încredere: {{time}}",
          "approveTakeoverTitle": "Aprobi această schimbare de cont?",
          "revokedRetention": "Păstrarea înregistrărilor revocate (zile)",
          "inactiveExpiry": "Expirarea înregistrărilor inactive (zile)",
          "rejectTakeoverWarning": "Contul care a făcut cererea nu va primi nicio autoritate. Înregistrarea și atribuirea curente rămân neschimbate.",
          "retentionConfirm": "{{count}} de înregistrări au depășit deja {{days}} zile de inactivitate și vor fi revocate imediat. Aplici această expirare mai scurtă?",
          "retentionConfirm_one": "{{count}} înregistrare a depășit deja {{days}} zile de inactivitate și va fi revocată imediat. Aplici această expirare mai scurtă?",
          "retentionConfirm_few": "{{count}} înregistrări au depășit deja {{days}} zile de inactivitate și vor fi revocate imediat. Aplici această expirare mai scurtă?",
          "retentionHelp": "Dispozitivele în așteptare, active și deconectate sunt revocate după 1–365 de zile de inactivitate. Dispozitivele dezactivate sunt exceptate. Detaliile revocate sunt păstrate 7–365 de zile.",
          "approveTakeoverWarning": "Atribuirea anterioară și fiecare cheie operațională a dispozitivului vor fi eliminate. Noul cont Home Assistant trebuie să finalizeze configurarea înainte de a primi orice autoritate RUBISE.",
          "orphanedTransport": "Transportul mobile-app din Home Assistant înlocuit nu a putut fi șters automat. Nu are nicio autoritate RUBISE; elimină vechea intrare de dispozitiv Home Assistant în timpul întreținerii.",
          "takeoverPending": "O reconectare de la un alt utilizator Home Assistant a fost verificată de acest dispozitiv la {{time}}. Nu a fost transferată nicio autoritate. Verifică contul și revocă această înregistrare dacă schimbarea este așteptată.",
          "denyRoleRequest": "Refuză cererea de rol",
          "effectiveRole": "Rol aprobat: {{role}}",
          "approveWithoutNotifications": "Aprobă fără notificări",
          "roleRequestPending": "Rol cerut: {{role}}. Controalele alarmei sunt oprite până când această cerere este rezolvată în configurarea dispozitivului.",
          "denyRoleConfirm": "Refuzi cererea pentru {{role}}? Rolul aprobat curent și înregistrarea dispozitivului vor fi păstrate.",
          "disabled": "Dezactivat",
          "manageRegistration": "Gestionează înregistrarea",
          "sosButton": {
            "title": "Buton SOS",
            "confirm": "Acest telefon va afișa un buton SOS. Apăsarea lungă declanșează o urgență. Nu este necesar un PIN.",
            "limit": "Doar telefoane personale în această versiune.",
            "hiddenUntilOn": "Până când SOS este activat, butonul rămâne ascuns."
          },
          "notifyNameConflict": "Această înregistrare RUBISE și o altă aplicație de pe același telefon, de obicei Home Assistant Companion, folosesc același nume notify Home Assistant {{service}}. Automatizările care îl folosesc pot ajunge la aplicația greșită. Revocă această înregistrare dacă aplicația RUBISE nu mai este instalată sau deschide aplicația RUBISE pentru ca ea să se înregistreze sub propriul nume.",
          "replacedTargetOff": "Acest telefon a preluat notificările de la {{name}}, care încă nu primește nicio alertă.",
          "bringBackReplaced": "Readu {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Dispozitivul este activ",
            "help": "Restabilește acest dispozitiv dacă a fost eliminat din RUBISE."
          },
          "target_available": {
            "label": "Home Assistant poate ajunge la aplicație",
            "help": "Deschide aplicația și verifică înregistrarea ei pentru notificări Home Assistant și permisiunile."
          },
          "user_assigned": {
            "label": "Este atribuit un utilizator RUBISE",
            "help": "Alege persoana care deține sau folosește acest dispozitiv."
          },
          "personal_profile": {
            "label": "Profilul personal este selectat",
            "help": "Aprobarea securizată a dispozitivului necesită profilul Personal."
          },
          "target_enabled": {
            "label": "Alertele RUBISE sunt activate",
            "help": "Pornește Primește alerte RUBISE pe acest dispozitiv, apoi salvează din nou."
          },
          "secure_action_enabled": {
            "label": "Aprobarea securizată a dispozitivului este activată",
            "help": "Activează aprobarea securizată a dispozitivului pentru acțiunile protejate ale alarmei."
          },
          "capability_supported": {
            "label": "Acțiunile autentificate sunt acceptate",
            "help": "Actualizează sau reînregistrează aplicația RUBISE, pentru ca Home Assistant să raporteze suportul pentru acțiuni autentificate."
          },
          "restore_reconciled": {
            "label": "Starea de securitate restabilită este reconciliată",
            "help": "Verifică și salvează atribuirea dispozitivului după restabilirea unei copii de rezervă."
          },
          "user_access": {
            "label": "Utilizatorul atribuit are acces în prezent",
            "help": "Verifică programul de acces și permisiunile utilizatorului."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Ușă / poartă",
          "description": "Raportează dacă o ușă, o poartă sau un senzor de contact similar este deschis sau închis. De obicei declanșează alarma când se deschide."
        },
        "window": {
          "label": "Fereastră",
          "description": "Raportează dacă un senzor de contact al unei ferestre este deschis sau închis. De obicei declanșează alarma când se deschide."
        },
        "opening": {
          "label": "Deschidere",
          "description": "Raportează dacă o ușă, o fereastră, un chepeng sau o deschidere similară este deschisă sau închisă."
        },
        "motion": {
          "label": "Mișcare",
          "description": "Raportează mișcarea. De obicei declanșează alarma când mișcarea devine activă."
        },
        "occupancy": {
          "label": "Ocupare",
          "description": "Raportează prezența sau ocuparea. De obicei declanșează alarma când prezența devine activă."
        },
        "vibration": {
          "label": "Vibrații",
          "description": "Raportează scuturarea, manipularea, lovirea sau mișcarea unui obiect protejat."
        },
        "smoke": {
          "label": "Fum",
          "description": "Raportează detectarea fumului. De obicei folosit pentru alerte de siguranță și notificări urgente."
        },
        "moisture": {
          "label": "Umiditate / scurgere de apă",
          "description": "Raportează detectarea apei sau a umidității. De obicei folosit pentru alerte de siguranță sau reacții de automatizare."
        },
        "gas": {
          "label": "Gaz",
          "description": "Raportează detectarea gazului periculos. De obicei folosit pentru alerte de siguranță și notificări urgente."
        },
        "carbonMonoxide": {
          "label": "Monoxid de carbon",
          "description": "Raportează detectarea monoxidului de carbon. De obicei folosit pentru alerte de siguranță și notificări urgente."
        },
        "tamper": {
          "label": "Sabotaj",
          "description": "Raportează că un senzor sau un dispozitiv ar fi putut fi deschis, mutat sau manipulat."
        },
        "battery": {
          "label": "Baterie",
          "description": "Raportează o stare de baterie slabă. De obicei util pentru notificări de întreținere, nu ca declanșator de alarmă de intruziune."
        },
        "unknown": {
          "label": "Necunoscut",
          "description": "Entitatea nu expune o clasă de dispozitiv recunoscută. O poți totuși adăuga manual, dar verifică ce stare ar trebui să conteze ca activă."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lumină",
          "description": "Poate fi pornită/oprită și poate accepta luminozitate, culoare sau efecte."
        },
        "switch": {
          "label": "Comutator",
          "description": "Dispozitiv simplu pornit/oprit, precum un releu de sirenă, o priză sau un întrerupător de alimentare."
        },
        "button": {
          "label": "Buton",
          "description": "Acțiune momentană, precum repornire, puls, test sau declanșare. Butoanele nu rămân pornite sau oprite."
        },
        "script": {
          "label": "Script",
          "description": "Rulează un script Home Assistant. Util pentru reacții complexe de alarmă."
        },
        "scene": {
          "label": "Scenă",
          "description": "Activează o scenă Home Assistant salvată."
        },
        "siren": {
          "label": "Sirenă",
          "description": "Controlează o entitate de tip sirenă, dacă este disponibilă. Util pentru reacții declanșate de alarmă."
        },
        "select": {
          "label": "Selecție",
          "description": "Entitate controlabilă avansată, cu opțiuni selectabile. Folosește-o doar dacă înțelegi comportamentul dispozitivului."
        },
        "number": {
          "label": "Număr",
          "description": "Entitate controlabilă avansată, cu valori numerice. Folosește-o doar dacă înțelegi comportamentul dispozitivului."
        }
      },
      "badges": {
        "connected": "Conectat",
        "available": "Disponibil",
        "unavailable": "Indisponibil",
        "unknown": "Necunoscut",
        "rubiseEntity": "Entitate RUBISE",
        "sourceManaged": "Gestionat de sursă",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge integrat",
        "externalRfBridge": "RF Bridge extern",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Senzori binari RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Senzori binari expuși de RF Bridge integrat. Sunt afișați doar când expunerea senzorilor binari RF Bridge este activată."
      },
      "sourceManaged": {
        "title": "Senzori binari gestionați de sursă",
        "description": "Aceste entități sunt generate sau gestionate de sursele RUBISE Home Alarm, precum MQTT sau RF Bridge. Sunt ascunse aici implicit pentru a evita asocierile duplicate.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge extern",
          "haEntity": "Entitate HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Necunoscut"
        },
        "actions": {
          "manageMqtt": "Gestionează în MQTT Manager",
          "manageRfBridge": "Gestionează în RF Bridge",
          "manageSensors": "Gestionează în Senzori",
          "internalSource": "Sursă internă",
          "unknownSource": "Sursă necunoscută"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Ștergi definitiv această entitate eliminată din RUBISE?",
        "homeAssistantUnchanged": "Entitatea sau dispozitivul Home Assistant subiacent nu este șters.",
        "purgedFeedback": "Entitatea eliminată a fost ștearsă definitiv din stocarea RUBISE. Poate fi descoperită din nou dacă există încă în Home Assistant.",
        "excludeWarning": "Elimini această entitate din RUBISE? Legăturile ei live cu RUBISE vor fi detașate, iar ea va rămâne disponibilă în Dispozitive eliminate pentru restabilire.",
        "purgeWarning": "Aceasta șterge excluderea salvată și nu poate fi anulată. Dacă entitatea există încă în Home Assistant, descoperirea o poate oferi din nou ca un candidat nou.",
        "excludedFeedback": "Entitatea a fost eliminată din RUBISE. {{count}} de legături live au fost detașate.",
        "excludedFeedback_one": "Entitatea a fost eliminată din RUBISE. {{count}} legătură live a fost detașată.",
        "excludedFeedback_few": "Entitatea a fost eliminată din RUBISE. {{count}} legături live au fost detașate.",
        "restoredFeedback": "Entitatea a fost readusă în descoperire. Verifică-o și reactivează-o înainte să poată declanșa rutele de alarmă."
      },
      "lifecycle": {
        "sosUse": "Surse de declanșare SOS care folosesc acest senzor: {{count}}. Nu pot porni un SOS cât timp este eliminat, iar ștergerea definitivă le șterge.",
        "recoveryUnavailable": "Setările salvate ale acestui element lipsesc, deci nu poate fi restaurat. Alege „{{purge}}”, apoi „{{forget}}” la „{{suppressed}}” și adaugă-l din nou.",
        "views": {
          "active": "Active",
          "suppressed": "Suprimate",
          "needs_attention": "Necesită atenție",
          "excluded": "Excluse"
        },
        "types": {
          "action_target": "Acțiune alarmă",
          "notification_target": "Destinație de notificare",
          "alarm_sensor": "Senzor de alarmă",
          "event_source": "Sursă de evenimente",
          "credential_reader": "Cititor de credențiale"
        },
        "actions": {
          "enable": "Activează",
          "disable": "Dezactivează",
          "restore": "Restabilește",
          "forget": "Uită",
          "purge": "Șterge definitiv",
          "exclude": "Exclude"
        },
        "selectResource": "Selectează {{name}}",
        "selected": "{{count}} de selectate",
        "selected_one": "{{count}} selectată",
        "selected_few": "{{count}} selectate",
        "viewsLabel": "Vizualizări ale ciclului de viață",
        "title": "Centrul ciclului de viață",
        "previewTitle": "Verifică modificările ciclului de viață",
        "empty": "Nicio resursă nu corespunde acestei vizualizări a ciclului de viață.",
        "confirm": {
          "enable": "Utilizarea în execuție se reia. Dependențele nemodificate se reiau doar când fiecare resursă necesară este activă și activată.",
          "disable": "Utilizarea în execuție se oprește, dar dependențele salvate rămân atașate.",
          "forget": "Marcajul de suprimare este șters definitiv. Descoperirea poate oferi din nou această resursă.",
          "restore": "Resursa este restabilită dezactivată. Regulile care depind de ea rămân suspendate până când apeși Activează. Relațiile sigure nemodificate sunt restabilite acum; autoritatea de securitate necesită totuși aprobare manuală.",
          "purge": "Datele de configurare și de recuperare sunt eliminate definitiv. Rămâne un marcaj minimal de eliminare, pentru ca descoperirea să nu poată recrea resursa.",
          "exclude": "Resursa va fi dezactivată, detașată de utilizarea live și suprimată din descoperire. Relațiile sigure sunt păstrate pentru o restabilire verificată față de conflicte."
        },
        "previewDescription": "Verifică {{action}} pentru {{count}} de resurse. Întregul lot reușește sau nicio modificare nu este salvată.",
        "previewDescription_one": "Verifică {{action}} pentru {{count}} resursă. Întregul lot reușește sau nicio modificare nu este salvată.",
        "previewDescription_few": "Verifică {{action}} pentru {{count}} resurse. Întregul lot reușește sau nicio modificare nu este salvată.",
        "description": "Gestionează resursele generale RUBISE într-un singur loc. Resursele ESPHome Manager și RF Bridge rămân în panourile lor proprii.",
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplicația Companion",
          "mobile_app": "Aplicația mobilă",
          "ha_entity": "Entitate Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Cameră"
        },
        "availability": {
          "unknown": "Stare necunoscută",
          "runtime": "Runtime",
          "available": "Disponibil",
          "unavailable": "Indisponibil"
        }
      },
      "dialogs": {
        "activeStates": "Stări active (separate prin virgulă)",
        "activeStatesHelp": "Implicit: on",
        "addAlarmInput": "Adaugă intrare de alarmă",
        "addCustomEvent": "Adaugă eveniment personalizat",
        "addCustomTarget": "Adaugă destinație personalizată",
        "addEvent": "Adaugă evenimentul",
        "addSensorSource": "Adaugă ca sursă de senzor",
        "addTarget": "Adaugă destinația",
        "bind": "Asociază",
        "bindHeading": "Asociază — {{name}}",
        "createNewSensor": "Creează senzor nou",
        "customEventIntro": "Evenimentele personalizate apar în generatorul de acțiuni din Rețete și se declanșează prin magistrala de evenimente Home Assistant. Folosește-le când vrei să declanșezi propriile automatizări, în loc să controlezi direct dispozitivele.",
        "customEventNameHelp": "Etichetă lizibilă afișată în selectorul de acțiuni din Rețete",
        "customEventTypeHelp": "Șirul tipului de eveniment Home Assistant de declanșat",
        "customEventTypes": "Tipuri personalizate (separate prin virgulă, opțional)",
        "customTargetEntityHelp": "ID-ul complet al entității Home Assistant a dispozitivului",
        "customTargetNameHelp": "Implicit, numele prietenos al entității sau ID-ul entității",
        "displayNameHelp": "Implicit, o versiune lizibilă a numelui serviciului",
        "displayNameOptional": "Nume afișat (opțional)",
        "displayNamePickerHelp": "Afișat în selectoarele de destinații de notificare",
        "enableTargetNow": "Activează acum ca destinație de notificare",
        "entityFound": "Găsit: {{name}} — stare: {{state}}",
        "entityFoundName": "Găsit: {{name}}",
        "entityId": "ID entitate",
        "entityIdHelp": "ID-ul complet al entității Home Assistant de folosit ca declanșator de intrare de alarmă",
        "entityLabel": "Entitate",
        "entityNotFound": "Negăsit în Home Assistant — va fi totuși salvat.",
        "eventType": "Tip eveniment",
        "eventTypeHelp": "Tipul de eveniment Home Assistant declanșat când această destinație primește o notificare",
        "eventTypesFilter": "Filtru pentru tipurile de evenimente (opțional — dacă nu este selectat niciunul, toate evenimentele declanșează)",
        "label": "Etichetă",
        "linkExistingSensor": "Asociază cu un senzor existent",
        "missingEventType": "tip de eveniment lipsă",
        "notifyEntityHelp": "Selectează sau introdu o entitate notify Home Assistant. Destinațiile Browser Push folosesc apeluri inverse HTML5 când sunt disponibile.",
        "notifyService": "Serviciu notify",
        "notifyServiceHelp": "Folosește numele serviciului notify din Home Assistant. Prefixul notify. este opțional.",
        "outputModes": {
          "notificationMirror": "Reflectă fiecare notificare corespunzătoare",
          "routedTarget": "Destinație direcționată"
        },
        "payloadPresets": {
          "compact": "Compact",
          "custom_fields": "Câmpuri personalizate",
          "custom_payload": "Payload personalizat",
          "full_safe": "Complet sigur",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Mesaj simplu",
          "customData": "Date personalizate",
          "mobileApp": "Compatibilitate cu aplicația mobilă",
          "titleMessage": "Titlu + mesaj"
        },
        "selectSensor": "Selectează senzorul",
        "sensorIdExtHelp": "Trebuie să se termine cu _ext pentru senzorii asociați cu o entitate",
        "sensorIdPatternHelp": "Trebuie să respecte [a-z0-9_]+; se recomandă terminarea cu _ext",
        "staticEventData": "JSON cu datele statice ale evenimentului",
        "staticEventDataHelp": "Obiect opțional îmbinat în evenimentul Home Assistant declanșat. Exemplu: {\"route\":\"security\"}",
        "targetExists": "Această destinație există deja. Salvarea îi va actualiza numele și starea de activare.",
        "targetSensor": "Senzor țintă"
      },
      "errors": {
        "eventTypeFormat": "Tipul evenimentului poate conține doar litere, cifre și caractere de subliniere",
        "alreadyRegistered": "Această destinație este deja înregistrată",
        "bindingFailed": "Asocierea senzorului a eșuat",
        "entityIdRequired": "ID-ul entității este obligatoriu",
        "eventTypeRequired": "Tipul evenimentului este obligatoriu",
        "lifecycleFailed": "Modificarea ciclului de viață al dispozitivului de notificare a eșuat",
        "notifyEntityRequired": "Entitatea notify este obligatorie",
        "notifyServiceRequired": "Serviciul notify este obligatoriu",
        "selectExistingSensor": "Selectează un senzor existent",
        "sensorIdExists": "ID-ul senzorului există deja",
        "sensorIdFormat": "ID-ul senzorului trebuie să respecte [a-z0-9_]+",
        "sensorIdRequired": "ID-ul senzorului este obligatoriu",
        "sensorNameRequired": "Numele senzorului este obligatoriu",
        "sensorNotFound": "Senzorul nu a fost găsit"
      }
    },
    "recipes": {
      "title": "Rețete",
      "alarmReactions": "Reacții de alarmă",
      "inputAdapters": "Adaptoare de intrare",
      "vacationSchedules": "Programe de vacanță",
      "addAlarmAction": "Adaugă acțiune alarmă",
      "editAlarmAction": "Editează acțiunea alarmă",
      "addSchedule": "Adaugă program",
      "editSchedule": "Editează programul",
      "noAlarmActions": "Nicio acțiune alarmă configurată.",
      "noSchedules": "Niciun program configurat.",
      "noActions": "Nicio acțiune",
      "test": "Test",
      "testing": "Se testează...",
      "fired": "Declanșat!",
      "vacation": {
        "title": "Programe de vacanță",
        "haTime": "Ora HA",
        "schedulerStatus": "Planificator",
        "schedulerActive": "activ",
        "schedulerDisabled": "dezactivat",
        "registeredSchedules": "programe înregistrate",
        "invalidSchedulesWarning": "{{count}} de programe nevalide nu sunt înregistrate.",
        "invalidSchedulesWarning_one": "{{count}} program nevalid nu este înregistrat.",
        "invalidSchedulesWarning_few": "{{count}} programe nevalide nu sunt înregistrate.",
        "addSchedule": "Adaugă program de vacanță",
        "editSchedule": "Editează programul",
        "empty": {
          "title": "Încă nu există programe de vacanță.",
          "description": "Creează un program simplu care pornește luminile sau comutatoarele cât timp ești plecat."
        },
        "name": "Numele programului",
        "enabled": "Activat",
        "manualOn": "Pornire manuală",
        "manualOnHelp": "Mod manual de vacanță pentru acest program. Nu dezactivează execuția programată.",
        "days": "Zile",
        "everyDay": "În fiecare zi",
        "startTime": "Ora de început",
        "endTime": "Ora de sfârșit",
        "startAction": "Acțiune de început",
        "endActionHelp": "Acțiunile de sfârșit rulează doar când programul are o acțiune de sfârșit explicită.",
        "test": "Testează",
        "nextRun": "Următoarea",
        "nextRunNone": "Nicio rulare următoare",
        "lastRun": "Ultima",
        "neverRun": "Nu a rulat niciodată",
        "lastResult": "Ultimul rezultat",
        "errors": {
          "scheduleFailed": "Programul a eșuat."
        },
        "validation": {
          "nameRequired": "Numele programului este obligatoriu",
          "daysRequired": "Selectează cel puțin o zi",
          "invalidTime": "Introdu o oră validă",
          "actionRequired": "Alege o destinație și un serviciu pentru acțiune"
        },
        "requireVacationMode": "Cere modul Vacanță",
        "requireVacationModeHelp": "Când este activat, acest program rulează doar cât timp alarma este armată în modul Vacanță.",
        "status": {
          "disabled": "Dezactivat",
          "invalid": "Nevalid",
          "no_action": "Nicio acțiune",
          "scheduled": "Programat",
          "completed": "Finalizat"
        },
        "scope": "Domeniu",
        "manualSimulation": {
          "label": "Simulare manuală a vacanței",
          "description": "Pornește imediat acest program pentru simularea manuală a prezenței sau pentru testare. Orele programate de început și de sfârșit funcționează în continuare normal.",
          "badge": "Simulare manuală",
          "help": "Rulează acest program de vacanță ca și cum ar fi activ în prezent. Util pentru simularea prezenței sau pentru testare. Orele programate de început și de sfârșit funcționează în continuare normal.",
          "on": "Simulare manuală pornită",
          "off": "Simulare manuală oprită"
        },
        "onlyVacationMode": {
          "label": "Rulează doar în modul Vacanță",
          "description": "Când este activat, acest program rulează doar cât timp alarma este armată în modul Vacanță. Dezactivează-l dacă vrei ca aceeași rutină de prezență să ruleze și când modul Vacanță nu este activ.",
          "badge": "Doar modul Vacanță"
        },
        "startActions": "Acțiuni de început",
        "endActions": "Acțiuni de sfârșit",
        "actionsHelp": "Acțiunile de început rulează la ora de început. Acțiunile de sfârșit rulează doar când este configurată o oră de sfârșit.",
        "endActionsHelp": "Acțiunile de sfârșit rulează la ora de sfârșit. Lasă gol pentru ca RUBISE să deducă acțiuni inverse sigure, când este posibil.",
        "enabledHelp": "Permite acestui program de vacanță să ruleze la ora programată.",
        "enabledBadge": "Activat",
        "disabledBadge": "Dezactivat",
        "controls": "Controale",
        "scheduleControls": "Controalele programului",
        "scopeAndControl": "Domeniu și control",
        "browserTime": "Ora browserului",
        "timezoneMismatch": "Fusurile orare diferă — orele programelor sunt interpretate în ora Home Assistant."
      },
      "manualOn": "Pornire manuală",
      "fields": {
        "label": "Etichetă",
        "triggerWhenAlarmStateIs": "Declanșează când starea alarmei este:",
        "offTime": "Ora de oprire",
        "activeDays": "Zile active",
        "onlyVacationMode": "Activ doar în modul Vacanță",
        "manualOverrideActive": "Suprascriere manuală activă",
        "manualOverrideHelp": "Forțează executarea imediată a acțiunilor de pornire, indiferent de starea alarmei. Util pentru testare.",
        "onTimeActions": "Acțiuni la ora de pornire (ora de oprire inversează automat turn_on -> turn_off):",
        "triggerWhenSensorAlertFires": "Când se declanșează o alertă de senzor:"
      },
      "description": "Rețetele rulează acțiuni simple când alarma își schimbă starea sau când se ajunge la un program. Pot controla lumini, comutatoare, scene, scripturi sau pot emite evenimente de compatibilitate. Rețetele nu înlocuiesc automatizările Home Assistant; oferă scurtături comune, centrate pe alarmă.",
      "tabs": {
        "alarmReactions": "Reacții de alarmă",
        "actionSchedules": "Programe de acțiuni",
        "vacationSchedules": "Programe de vacanță",
        "alarmScheduler": "Planificator alarmă",
        "smartArmTriggers": "Declanșatori Smart Arm",
        "tags": "Etichete"
      },
      "help": {
        "alarmReactions": "Rulează acțiuni când alarma intră într-o stare selectată, precum declanșată, armată Plecat sau dezarmată, sau când se declanșează o regulă legată de Alertă de senzor.",
        "actionSchedules": "Rulează acțiuni la o oră fixă. Poți limita opțional programul la un singur mod de alarmă.",
        "vacationSchedules": "Rulează acțiuni de tip prezență cât timp ești plecat sau cât timp modul Vacanță este activ.",
        "alarmScheduler": "Armează automat alarma la ore fixe. Dezarmarea programată este opțională și ar trebui folosită cu grijă.",
        "smartArmTriggers": "Lasă senzorii selectați să ceară armarea prin fluxul normal al alarmei. Smart Arm poate doar arma; nu dezarmează niciodată alarma."
      },
      "actions": {
        "title": "Acțiuni",
        "add": "Adaugă acțiune",
        "addReaction": "Adaugă reacție",
        "deviceAction": "Acțiune de dispozitiv",
        "deviceActionHelp": "Controlează o entitate Home Assistant cunoscută, pe care RUBISE o poate gestiona direct, precum o lumină, un comutator, o scenă, un script sau un ajutor.",
        "customEvent": "Eveniment personalizat",
        "customEventHelp": "Evenimentul personalizat declanșează un eveniment Home Assistant, pentru compatibilitate cu automatizările sau integrările care nu sunt controlate direct de RUBISE.",
        "editorHelp": "Alege o destinație înregistrată, când este disponibilă. Folosește ID-ul entității manual doar când destinația nu este listată.",
        "eventType": "Tip eveniment",
        "eventData": "JSON cu datele evenimentului",
        "eventDataHelp": "Folosește JSON valid. Folosește {} dacă nu sunt necesare date.",
        "customEvents": "Evenimente personalizate",
        "noTargets": "Încă nu există destinații înregistrate. Deschide Dispozitive și înregistrează o destinație sau introdu manual un ID de entitate.",
        "entityId": "ID entitate",
        "state": "Stare",
        "entityNotFound": "Entitatea nu a fost găsită în Home Assistant",
        "selectAction": "Selectează acțiunea...",
        "service": "Serviciu, de exemplu turn_on",
        "types": {
          "device": "Acțiune de dispozitiv",
          "homeAssistantService": "Serviciu Home Assistant",
          "sceneScript": "Scenă sau script",
          "customEvent": "Eveniment personalizat"
        },
        "helpers": {
          "device": "Controlează o entitate Home Assistant cunoscută, pe care RUBISE o poate gestiona direct, precum o lumină, un comutator, o scenă, un script sau un ajutor.",
          "homeAssistantService": "Apelează un serviciu Home Assistant, precum light.turn_on, switch.turn_off sau script.turn_on.",
          "sceneScript": "Activează o scenă sau rulează un script.",
          "customEvent": "Declanșează un eveniment Home Assistant, pentru compatibilitate cu alte automatizări sau integrări.",
          "eventData": "Datele evenimentului trebuie să fie JSON valid. Folosește {} dacă nu sunt necesare date.",
          "serviceData": "Date opționale ale serviciului Home Assistant, ca JSON. Folosește {} dacă nu sunt necesare date."
        },
        "editor": {
          "type": "Tipul acțiunii",
          "chooseRegisteredTarget": "Alege destinația înregistrată",
          "manualEntityHelp": "Folosește aceasta doar când destinația nu este listată.",
          "noTargets": "Nu s-au găsit destinații înregistrate. Introdu manual un ID de entitate Home Assistant.",
          "serviceName": "Numele serviciului",
          "serviceData": "JSON cu datele serviciului",
          "addSuccessAction": "Adaugă acțiune la succes",
          "addReactionAction": "Adaugă acțiune de reacție",
          "addScheduledAction": "Adaugă acțiune programată",
          "addStartAction": "Adaugă acțiune de început",
          "addEndAction": "Adaugă acțiune de sfârșit",
          "target": "Destinație",
          "manualEntityId": "ID de entitate manual",
          "remove": "Elimină acțiunea"
        },
        "validation": {
          "invalidJson": "Datele evenimentului trebuie să fie JSON valid. Folosește {} dacă nu sunt necesare date."
        },
        "compatibilityAcknowledge": "Înțeleg că această acțiune de compatibilitate poate acționa entitatea Home Assistant selectată.",
        "compatibilityWarning": "Apelurile avansate manuale de servicii ocolesc editorul de acțiuni înregistrate. RUBISE le validează totuși domeniul, serviciul, entitatea și datele în momentul execuției.",
        "devicesGroup": "Dispozitive",
        "eventOptionPrefix": "[Eveniment] {{name}}"
      },
      "dialogs": {
        "addReaction": "Adaugă reacție de alarmă",
        "editReaction": "Editează reacția de alarmă",
        "reactionSubtitle": "Trimite o acțiune Home Assistant când apar stările de alarmă selectate sau când se declanșează o Alertă de senzor legată.",
        "triggerHelp": "Alege ce stări de alarmă vor rula această reacție. Exemplu: Declanșată aprinde luminile când se declanșează alarma.",
        "actionScheduleSubtitle": "Rulează acțiuni la o oră fixă. Poți limita opțional programul la un singur mod de alarmă.",
        "vacationSubtitle": "Rulează acțiuni de tip prezență cât timp ești plecat sau cât timp modul Vacanță este activ.",
        "alarmScheduleSubtitle": "Cere armarea sau, opțional, dezarmarea alarmei prin fluxul existent al alarmei.",
        "overnightHelp": "Intervalele peste noapte sunt acceptate. De exemplu, 22:00 până la 06:00 începe în ziua selectată și continuă în dimineața următoare.",
        "sensorAlertTriggerHelp": "Alege regulile de Alertă de senzor care rulează această reacție când se declanșează, chiar dacă niciun telefon nu primește alerta. Folosește stări de alarmă, reguli de Alertă de senzor sau ambele.",
        "noSensorAlertRules": "Încă nicio regulă de Alertă de senzor. Adaugă una în fila Alerte senzori."
      },
      "validation": {
        "nameRequired": "Numele este obligatoriu",
        "daysRequired": "Selectează cel puțin o zi",
        "invalidTime": "Introdu o oră validă",
        "invalidJson": "Datele evenimentului trebuie să fie JSON valid. Folosește {} dacă nu sunt necesare date.",
        "triggerRequired": "Selectează cel puțin o stare de alarmă sau o regulă de Alertă de senzor"
      },
      "modeFilters": {
        "always": "Întotdeauna",
        "disarmed": "Doar când este dezarmată",
        "armedHome": "Doar când este armată Acasă",
        "armedAway": "Doar când este armată Plecat",
        "armedNight": "Doar când este armată Noapte",
        "armedVacation": "Doar când este armată Vacanță",
        "armedCustomBypass": "Doar când este armată cu ocolire personalizată"
      },
      "actionSchedules": {
        "add": "Adaugă program de acțiuni",
        "edit": "Editează programul de acțiuni",
        "modeFilter": "Limita modului de alarmă",
        "empty": {
          "title": "Încă nu există programe de acțiuni.",
          "description": "Adaugă un program pentru a rula acțiuni simple Home Assistant la o oră fixă."
        },
        "startActions": "Acțiuni de început",
        "endActions": "Acțiuni de sfârșit",
        "regenerateEndActions": "Regenerează acțiunile de sfârșit",
        "regenerateConfirm": "Înlocuiești acțiunile de sfârșit curente cu inversele sigure derivate din acțiunile de început?",
        "endActionsHelp": "Acțiunile de sfârșit rulează la ora de încheiere, în ordinea afișată. Sunt stocate independent de faza de început."
      },
      "scheduler": {
        "add": "Adaugă program de alarmă",
        "edit": "Editează programul de alarmă",
        "alarmAction": "Acțiune alarmă",
        "time": "Oră",
        "timezone": "Fus orar",
        "allowDisarm": "Permite acestui program să dezarmeze alarma",
        "allowDisarmHelp": "Dezarmarea programată poate reduce securitatea. Activează-o doar pentru rutine de încredere.",
        "disarmWarning": "Dezarmarea programată poate reduce securitatea. Folosește-o doar pentru rutine de încredere.",
        "disarmBadge": "Dezarmare programată",
        "successActions": "Acțiuni după succes",
        "successActionsHelp": "Acțiuni opționale care rulează doar după ce acțiunea programată a alarmei reușește.",
        "empty": {
          "title": "Încă nu există programe de alarmă.",
          "description": "Adaugă un program pentru a arma alarma automat."
        },
        "actions": {
          "armHome": "Armare Acasă",
          "armAway": "Armare Plecat",
          "armNight": "Armare Noapte",
          "armVacation": "Armare Vacanță",
          "armCustomBypass": "Armare cu ocolire personalizată",
          "disarm": "Dezarmare"
        },
        "pinPolicies": {
          "backend": "Folosește setările alarmei",
          "always": "Cere întotdeauna PIN",
          "never": "Fără PIN, doar dacă backendul permite"
        },
        "validation": {
          "disarmRequiresConfirmation": "Activează confirmarea dezarmării programate înainte de a salva un program de dezarmare."
        },
        "approved": "Aprobat",
        "approvalRequired": "Este necesară aprobarea",
        "reviewApprove": "Verifică și aprobă",
        "approvalConfirm": "Aprobi exact acest program? Modificările ulterioare ale acțiunii, temporizării, repetării sau acțiunilor la succes vor revoca aprobarea. Ora urmează automat Home Assistant.",
        "scopedApprovalHelp": "Salvarea modificărilor revocă orice aprobare anterioară. Un administrator trebuie să verifice și să aprobe exact această definiție de acțiune, temporizare, repetare și acțiuni la succes, înainte ca programul să poată fi activat. Ora programului urmează automat Home Assistant."
      },
      "reactions": {
        "add": "Adaugă reacție",
        "edit": "Editează reacția",
        "sensorAlertBadge": "Alertă de senzor: {{name}}",
        "ruleRemoved": "Regulă eliminată"
      },
      "schedules": {
        "addActionSchedule": "Adaugă program de acțiuni",
        "addVacationSchedule": "Adaugă program de vacanță"
      },
      "smartArm": {
        "add": "Adaugă declanșator Smart Arm",
        "enableFeature": "Activează Declanșatorii Smart Arm",
        "globalStatus": "Smart Arm",
        "enabled": "Activat",
        "disabled": "Dezactivat",
        "invalid": "Nevalid",
        "rulesConfigured": "reguli configurate",
        "conditions": "Condiții",
        "cooldown": "pauză de {{seconds}} s",
        "oncePerWindow": "O dată pe fereastră de program",
        "delay": "întârziere în așteptare",
        "lastResult": "Ultimul rezultat",
        "lastOk": "Pregătit pentru armare",
        "test": "Test",
        "testWouldRun": "Testul ar cere armarea",
        "testWouldNotRun": "Testul nu ar rula",
        "sourceUnknown": "Sursă necunoscută",
        "safetyNote": "Declanșatorii Smart Arm doar cer armarea prin fluxul existent al alarmei. Nu pot dezarma, nu pot ocoli regulile PIN și nu pot schimba direct starea alarmei.",
        "armOnlyWarning": "Smart Arm doar armează. Folosește Planificatorul alarmei pentru dezarmare pe bază de oră și păstrează acolo dezarmarea ca opțiune activată explicit.",
        "empty": {
          "title": "Încă nu există declanșatori Smart Arm.",
          "description": "Adaugă un declanșator pentru a lăsa un senzor de încredere să ceară armarea când sunt îndeplinite condițiile potrivite."
        },
        "pending": {
          "title": "Smart Arm în așteptare",
          "runsAt": "rulează la",
          "cancel": "Anulează armarea în așteptare"
        },
        "dialog": {
          "add": "Adaugă declanșator Smart Arm",
          "edit": "Editează declanșatorul Smart Arm",
          "subtitle": "Alege un senzor, un declanșator, o acțiune de armare, un program și măsuri de siguranță. Această funcție doar cere armarea."
        },
        "templates": {
          "title": "Șabloane de pornire",
          "leave_house": {
            "title": "Plecarea de acasă",
            "description": "Folosește o ieșire finală, o poartă sau o ușă exterioară pentru a cere Armare Plecat."
          },
          "bedtime": {
            "title": "Ora de culcare",
            "description": "Folosește un senzor de hol sau de dormitor pentru a cere Armare Noapte seara."
          },
          "manual_sensor": {
            "title": "Senzor personalizat",
            "description": "Pornește de la o cerere simplă de armare bazată pe un senzor."
          },
          "area_protection": {
            "title": "Protecția unei zone",
            "description": "Folosește un senzor de zonă pentru a cere armarea unui mod ales, după o întârziere în așteptare."
          }
        },
        "sections": {
          "source": "Sursă",
          "trigger": "Declanșator",
          "action": "Cerere de armare",
          "schedule": "Program",
          "conditions": "Măsuri de siguranță"
        },
        "fields": {
          "name": "Numele declanșatorului",
          "enabledHelp": "Declanșatorii Smart Arm dezactivați rămân salvați, dar nu cer armarea.",
          "manualEntity": "ID de entitate Home Assistant manual",
          "durationSeconds": "Secunde de durată",
          "windowSeconds": "Secunde ale ferestrei de închidere",
          "delaySeconds": "Secunde de întârziere în așteptare",
          "pinPolicy": "Politica PIN",
          "allowCancel": "Permite anularea în timpul întârzierii în așteptare",
          "allowCancelHelp": "Dacă senzorul revine în timpul întârzierii, armarea în așteptare este anulată. Nu se aplică pentru „Devine activ” și „Se deschide”, deoarece butoanele și senzorii de mișcare revin singuri în repaus.",
          "from": "De la",
          "to": "Până la",
          "timezone": "Fus orar",
          "blockTriggered": "Blochează cât timp alarma este declanșată",
          "blockTriggeredHelp": "Evită pornirea unei noi cereri de armare în timpul unei alarme active.",
          "blockPending": "Blochează cât timp alarma este în așteptare",
          "blockPendingHelp": "Evită suprapunerea cererilor Smart Arm peste întârzierea la intrare sau la ieșire.",
          "blockSos": "Blochează în timpul SOS / Constrângere",
          "blockSosHelp": "Incidentele de urgență împiedică cererile automate de armare.",
          "cooldownSeconds": "Secunde de pauză",
          "disarmBlockSeconds": "Așteptare după dezarmare (secunde)",
          "disarmBlockHelp": "Senzorul nu poate arma atât de curând după o dezarmare, astfel încât sosirea acasă să nu armeze din nou alarma. 0 dezactivează așteptarea.",
          "oncePerWindow": "O dată pe fereastră de program",
          "oncePerWindowHelp": "Împiedică același declanșator să armeze în mod repetat în timpul unei ferestre de program."
        },
        "sources": {
          "choose": "Alege sursa senzorului",
          "managed": "Senzori gestionați",
          "rfBridge": "Senzori RF Bridge",
          "binarySensors": "Senzori binari Home Assistant",
          "sensor": "Senzor gestionat",
          "rf_bridge_sensor": "Senzor RF Bridge",
          "ha_binary_sensor": "Senzor binar Home Assistant",
          "service": "Sursă de serviciu"
        },
        "sourceHelp": "Folosește senzori de încredere, care reprezintă o prezență sau o ieșire intenționată. Sursele Smart Arm nu ar trebui să fie senzori care oscilează frecvent sau se declanșează accidental.",
        "triggers": {
          "becomesActive": "Devine activ",
          "becomesInactive": "Devine inactiv",
          "opens": "Se deschide",
          "closes": "Se închide",
          "activeFor": "Activ timp de",
          "inactiveFor": "Inactiv timp de",
          "opensThenCloses": "Se deschide, apoi se închide"
        },
        "triggerHelp": "Alege tranziția senzorului care ar trebui să ceară armarea. Declanșatorii cu durată așteaptă înainte de a evalua condițiile.",
        "pinPolicies": {
          "useAlarmSettings": "Folosește setările alarmei",
          "neverRequirePin": "Fără PIN, doar dacă backendul permite",
          "requireConfirmation": "Cere confirmare"
        },
        "schedule": {
          "always": "Mereu activ",
          "scheduled": "Programat",
          "disabled": "Dezactivat"
        },
        "scheduleHelp": {
          "always": "Acest declanșator poate cere armarea oricând.",
          "scheduled": "Acest declanșator cere armarea doar în intervalul orar selectat. Intervalele peste noapte sunt acceptate.",
          "disabled": "Declanșatorul este salvat, dar nu va cere armarea până când nu este reactivat."
        },
        "validation": {
          "sourceRequired": "Selectează un senzor sursă sau introdu o entitate de senzor binar Home Assistant."
        },
        "blockReasons": {
          "none": "Niciun motiv de blocare",
          "disabled": "Dezactivat",
          "global_disabled": "Smart Arm este dezactivat",
          "validation_failed": "Validarea a eșuat",
          "schedule_disabled": "Programul este dezactivat",
          "outside_schedule": "În afara programului",
          "alarm_state_not_allowed": "Starea alarmei nu este permisă",
          "alarm_triggered": "Alarma este declanșată",
          "alarm_pending": "Alarma este în așteptare",
          "sos_active": "SOS / Constrângere activ",
          "pending_exists": "O altă cerere Smart Arm este în așteptare",
          "cooldown_active": "Pauza este activă",
          "already_ran_this_window": "A rulat deja în această fereastră de program",
          "clear_zone_active": "O zonă care trebuie să fie în repaus este activă",
          "clear_sensor_active": "Un senzor care trebuie să fie în repaus este activ",
          "required_entity_inactive": "O entitate necesară este inactivă",
          "required_entity_active": "O entitate care trebuie să fie inactivă este activă",
          "no_motion_window": "Condiția de lipsă de mișcare nu este îndeplinită",
          "presence_home": "Condiția de prezență spune că cineva este acasă",
          "presence_away": "Condiția de prezență spune că toți sunt plecați",
          "requires_confirmation": "Este necesară confirmarea",
          "pending_expired": "Întârzierea s-a încheiat cât timp Home Assistant era oprit",
          "confirmation_not_sent": "Niciunui telefon nu i s-a putut cere confirmarea",
          "dependency_suspended": "În pauză: un senzor folosit a fost dezactivat sau eliminat",
          "no_matching_rule": "Nicio regulă corespunzătoare",
          "source_inactive": "Sursa este inactivă",
          "rule_not_found": "Regula nu a fost găsită",
          "disarm_not_supported": "Smart Arm nu poate dezarma",
          "invalid_alarm_action": "Acțiune de armare nevalidă",
          "source_required": "Sursa este necesară",
          "invalid_schedule": "Program nevalid",
          "days_required": "Selectează cel puțin o zi",
          "allowed": "Permis",
          "feature_disabled": "Smart Arm este dezactivat",
          "rule_disabled": "Regula este dezactivată",
          "schedule_inactive": "În afara programului",
          "pending_rule_exists": "O altă cerere Smart Arm este în așteptare",
          "already_fired_this_window": "A rulat deja în această fereastră de program",
          "zone_not_clear": "O zonă care trebuie să fie în repaus este activă",
          "sensor_not_clear": "Un senzor care trebuie să fie în repaus este activ",
          "entity_condition_failed": "Condiția entității nu este îndeplinită",
          "motion_recently_detected": "Condiția de mișcare recentă nu este îndeplinită",
          "manual_disarm_block": "Blocat după dezarmarea manuală",
          "unknown_source": "Sursă necunoscută",
          "trigger_not_matched": "Condiția declanșatorului nu s-a potrivit",
          "waiting_for_close": "Se așteaptă evenimentul de închidere",
          "location_profile_disabled": "Profilul de plecare a telefonului este dezactivat",
          "location_safety_ack_required": "Este necesară confirmarea de siguranță",
          "location_entity_required": "Entitatea de prezență este necesară",
          "location_invalid_entity": "Entitate de prezență nevalidă",
          "location_state_unsafe": "Starea de prezență este necunoscută sau indisponibilă",
          "location_not_home_before_departure": "Entitatea nu era Acasă înainte de plecare",
          "location_not_away": "Entitatea nu este plecată de Acasă",
          "location_not_everyone_away": "Nu toți cei selectați sunt plecați",
          "location_stale": "Actualizarea prezenței este prea veche",
          "location_condition_failed": "O condiție de nearmare este activă",
          "location_episode_active": "Un episod de plecare este deja în așteptare",
          "location_episode_completed": "Acest episod de plecare a rulat deja",
          "location_alarm_not_disarmed": "Alarma nu este dezarmată",
          "household_home": "Cineva este acasă",
          "household_unavailable": "Prezența în gospodărie este indisponibilă",
          "household_unknown": "Locația unui membru al gospodăriei este necunoscută",
          "user_absent": "Persoana este marcată ca Absent"
        }
      },
      "locationAware": {
        "title": "Armare la plecarea telefonului",
        "description": "Armează opțional alarma când entitățile de prezență Home Assistant selectate părăsesc Acasă. Aceasta folosește doar zona Acasă din Home Assistant.",
        "globalEnabled": "Activează armarea la plecarea telefonului",
        "add": "Adaugă profil de armare pentru telefon",
        "minutes": "min de grație",
        "episode": "Episod",
        "resetEpisode": "Resetează episodul",
        "testWouldArm": "Testul ar cere armarea",
        "testWouldNotArm": "Testul nu ar arma",
        "testArmAccepted": "Armarea de test a fost acceptată",
        "testArmFailed": "Armarea de test a eșuat",
        "safetyNote": "Armarea la plecarea telefonului este opțională și prudentă. Nu dezarmează niciodată, stochează locații GPS doar dacă această opțiune este activată și verifică dacă alarma este încă dezarmată înainte de a cere armarea.",
        "armOnlyWarning": "Această funcție poate doar arma. Nu dezarmează niciodată alarma și nu ocolește niciodată fluxul normal al alarmei.",
        "policyHelp": "Persoană specifică urmărește o singură persoană selectată. Oricare selectat urmărește prima entitate selectată care părăsește Acasă. Toți cei selectați așteaptă până când toate entitățile selectate sunt plecate.",
        "noPresenceEntities": "Nu s-au găsit entități person sau device_tracker. Creează mai întâi o persoană sau un tracker de dispozitiv Home Assistant.",
        "safetyAckText": "Verifică aceasta cu atenție înainte de activare. Stările de locație necunoscute sau indisponibile eșuează în siguranță, iar telefoanele deja plecate după o repornire nu armează până când nu revin Acasă și pleacă din nou.",
        "empty": {
          "title": "Încă nu există profiluri de plecare a telefonului.",
          "description": "Adaugă un profil pentru a cere armarea după ce un telefon sau o persoană selectată părăsește Acasă."
        },
        "dialog": {
          "add": "Adaugă armare la plecarea telefonului",
          "edit": "Editează armarea la plecarea telefonului",
          "subtitle": "Folosește entități person sau device_tracker din Home Assistant pentru a cere armarea după plecare. Valorile locației nu sunt stocate de RUBISE."
        },
        "sections": {
          "departure": "Declanșator de plecare",
          "armRequest": "Cerere de armare",
          "conditions": "Nu arma când",
          "notificationRouting": "Direcționarea notificărilor"
        },
        "fields": {
          "name": "Numele profilului",
          "enabledHelp": "Profilurile dezactivate rămân salvate, dar nu cer armarea.",
          "triggerPolicy": "Politica declanșatorului",
          "entities": "Entități de prezență",
          "primaryEntity": "Persoană specifică",
          "graceMinutes": "Minute de grație",
          "recentUpdateHours": "Ore ale ferestrei de actualizare recentă",
          "requireRecentUpdate": "Cere o actualizare recentă a prezenței",
          "requireRecentUpdateHelp": "Blochează armarea dacă entitățile de prezență selectate nu s-au actualizat recent.",
          "requireConfirmedLocation": "Așteaptă o locație confirmată înainte de armare",
          "requireConfirmedLocationHelp": "Când este dezactivat, RUBISE armează la încheierea numărătorii inverse, chiar dacă acest telefon nu poate trimite o locație proaspătă. O raportare de revenire acasă o anulează totuși.",
          "manualDisarmSuppression": "Suprimă după dezarmarea manuală",
          "manualDisarmSuppressionHelp": "După ce acest profil armează, nu va mai arma până când entitatea de plecare revine Acasă și pleacă din nou.",
          "safetyAcknowledged": "Înțeleg că aceasta poate arma alarma când telefoanele selectate părăsesc Acasă.",
          "graceRadiusEnabled": "Arată marja hărții de diagnosticare",
          "graceRadiusDistance": "Marja de afișare a hărții",
          "graceRadiusUnit": "Unitate",
          "graceRadiusHelp": "Doar ajutor vizual. Starea Home Assistant decide în continuare Acasă sau În deplasare; această marjă nu autorizează niciodată armarea.",
          "behavior": "După perioada de grație la plecare",
          "targetArmMode": "Modul de armare țintă",
          "quickArmDevice": "Dispozitivul de notificare pentru armare rapidă",
          "chooseNotificationDevice": "Alege dispozitivul de notificare",
          "quickArmDeviceHelp": "Solicitarea de plecare este trimisă doar acestui dispozitiv de notificare configurat.",
          "quickArmAuthentication": "Autentificarea armării rapide",
          "assignedUser": "Utilizator RUBISE atribuit",
          "chooseUser": "Alege utilizatorul",
          "assignedUserHelp": "Necesar pentru armarea rapidă fără PIN, pentru ca permisiunile să poată fi verificate fără a fi presupuse.",
          "blockedResultRoute": "Notifică atunci când cererea de armare este blocată",
          "primaryNotificationTarget": "Destinația principală de notificare",
          "notificationGroups": "Grupuri de notificare"
        },
        "policies": {
          "specificPerson": "Pleacă o persoană anume",
          "anySelected": "Pleacă oricare persoană selectată",
          "everyoneSelected": "Toate persoanele selectate sunt plecate"
        },
        "conditions": {
          "help": "Aceste măsuri de siguranță opționale sunt separate de declanșatorul de plecare. Dacă o condiție nu poate fi evaluată, profilul nu armează.",
          "add": "Adaugă condiție",
          "entity": "ID entitate",
          "operator": "Operator",
          "value": "Valoare",
          "operators": {
            "stateEquals": "Starea este egală cu",
            "stateNotEquals": "Starea nu este egală cu",
            "stateIn": "Starea este una dintre",
            "numericAbove": "Starea numerică este peste",
            "numericBelow": "Starea numerică este sub",
            "isUnknown": "Este necunoscută",
            "isUnavailable": "Este indisponibilă"
          }
        },
        "validation": {
          "entityRequired": "Selectează cel puțin o persoană sau un tracker de dispozitiv.",
          "primaryRequired": "Alege persoana specifică de urmărit.",
          "safetyAckRequired": "Confirmă nota de siguranță înainte de a activa acest profil.",
          "quickArmDeviceRequired": "Alege dispozitivul de notificare care ar trebui să primească solicitarea de armare rapidă.",
          "quickArmUserRequired": "Alege utilizatorul RUBISE pentru armarea rapidă fără PIN.",
          "quickArmNoPinAckRequired": "Confirmă avertismentul despre armarea rapidă fără PIN înainte de a salva.",
          "notificationTargetRequired": "Alege cel puțin un dispozitiv sau un grup de notificare pentru acest profil de plecare."
        },
        "setupAndTest": "Configurează și testează",
        "setupPrimary": "Configurează armarea la plecarea telefonului",
        "onboardingAction": "Adaugă profil",
        "viewSetupSteps": "Vezi pașii de configurare",
        "status": {
          "noProfiles": "Oprit - fără profiluri",
          "paused": "Întrerupt",
          "monitoring": "Se monitorizează {count} profiluri"
        },
        "master": {
          "title": "Automatizarea plecării telefonului",
          "description": "Când este oprită, toate profilurile de plecare a telefonului sunt întrerupte. Controalele manuale ale alarmei și setările salvate ale profilurilor nu se schimbă."
        },
        "readiness": {
          "ready": "Pregătit",
          "paused": "Întrerupt",
          "needs_home_zone": "Necesită atenție",
          "needs_presence_entity": "Necesită atenție",
          "entity_unavailable": "Necesită atenție",
          "presence_stale": "Necesită atenție",
          "coordinates_unavailable": "Marcajul de pe hartă este indisponibil",
          "invalid_profile": "Necesită atenție",
          "condition_error": "Blocat",
          "blocked": "Blocat",
          "waiting_for_departure": "Se așteaptă plecarea",
          "grace_active": "Perioadă de grație",
          "already_armed": "Omis",
          "suppressed": "Suprimat",
          "needs_notification_target": "Necesită o destinație de notificare"
        },
        "readinessDescriptions": {
          "ready": "Profilul are informațiile necesare pentru un episod de plecare sigur.",
          "feature_disabled": "Automatizarea plecării telefonului sau Smart Arm este întreruptă.",
          "location_profile_disabled": "Acest profil este salvat, dar dezactivat.",
          "needs_home_zone": "Locația sau raza zonei Acasă din Home Assistant sunt indisponibile.",
          "needs_presence_entity": "Alege o entitate person sau device_tracker validă.",
          "entity_unavailable": "Entitatea de prezență selectată este necunoscută sau indisponibilă.",
          "presence_stale": "Telefonul sau persoana selectată nu a furnizat o actualizare recentă.",
          "coordinates_unavailable": "Acest tracker partajează doar starea zonei. Armarea la plecare poate funcționa în continuare, dar marcajul nu poate fi afișat.",
          "invalid_profile": "Profilul are setări lipsă sau nevalide.",
          "condition_error": "O condiție de nearmare nu a putut fi evaluată.",
          "location_condition_failed": "O condiție de nearmare este activă.",
          "already_armed": "Alarma nu este dezarmată, deci nu se va face nicio cerere automată de armare.",
          "waiting_for_departure": "Profilul așteaptă o tranziție reală de la Acasă la În deplasare.",
          "already_away_no_episode": "Entitatea selectată este deja în deplasare. Revino Acasă, apoi pleacă din nou pentru a începe un nou episod de plecare.",
          "grace_active": "A fost detectată o plecare și perioada de grație se desfășoară.",
          "suppressed": "Protecția la dezarmarea manuală suprimă o altă cerere automată de armare pentru această plecare.",
          "allowed": "Verificările curente au trecut.",
          "location_not_away": "Entitatea selectată nu este plecată de Acasă.",
          "location_not_everyone_away": "Nu toți cei selectați sunt încă plecați.",
          "location_stale": "Datele de prezență sunt prea vechi.",
          "location_alarm_not_disarmed": "Alarma nu este dezarmată.",
          "paused_alarm_not_disarmed": "Reîmprospătarea locației este întreruptă deoarece alarma nu este dezarmată. Verificările se reiau când alarma este dezarmată.",
          "location_grace_radius_unavailable": "Previzualizarea marjei hărții necesită coordonate live pentru trackerul selectat.",
          "location_within_grace_radius": "Trackerul selectat este vizual în interiorul zonei Acasă plus marja hărții de diagnosticare.",
          "quick_arm_device_required": "Alege dispozitivul de notificare care ar trebui să primească solicitarea de armare rapidă.",
          "quick_arm_user_required": "Alege utilizatorul RUBISE autorizat de acest profil de armare rapidă fără PIN.",
          "quick_arm_no_pin_ack_required": "Confirmă avertismentul pentru armarea rapidă fără PIN înainte de a activa acest profil.",
          "quick_arm_prompt_failed": "RUBISE nu a putut trimite solicitarea de armare rapidă.",
          "monitor_only": "Acest profil înregistrează rezultatul plecării, dar nu armează și nu trimite o solicitare de acțiune.",
          "stale_departure_episode": "Această acțiune de armare rapidă nu se mai potrivește cu episodul de plecare curent.",
          "notification_target_required": "Alege cel puțin un dispozitiv sau un grup de notificare înainte de a activa acest profil.",
          "notification_target_unavailable": "Destinația de notificare a plecării configurată nu are dispozitive activate.",
          "diagnostic_map_margin_only": "Marja afișată este doar vizuală. Starea Acasă/În deplasare din Home Assistant rămâne decisivă.",
          "stale_home_verification_disabled": "Verificarea stării Acasă învechite este dezactivată pentru acest profil.",
          "fresh_home": "Telefonul sau persoana selectată este Acasă, iar actualizarea ei este încă proaspătă.",
          "stale_home": "Telefonul sau persoana selectată este încă Acasă, dar nu s-a actualizat recent.",
          "no_companion_refresh_target": "Pentru acest profil nu este configurat niciun dispozitiv de notificare Companion App compatibil.",
          "multiple_companion_refresh_targets": "A fost găsită mai mult de o destinație Companion App compatibilă. Alege o singură destinație de notificare.",
          "stale_home_no_refresh_target": "Actualizarea Acasă este învechită, dar RUBISE nu are niciun dispozitiv Companion App compatibil căruia să-i ceară o actualizare proaspătă.",
          "location_refresh_pending": "O cerere de reîmprospătare a locației așteaptă deja un răspuns.",
          "location_refresh_cooldown": "O reîmprospătare recentă a locației a fost deja cerută. RUBISE așteaptă înainte de a cere din nou.",
          "location_refresh_no_timely_response": "Home Assistant a acceptat comanda de reîmprospătare, dar nu a fost observată nicio actualizare a trackerului în fereastra de răspuns la timp.",
          "location_refresh_command_received_no_tracker_yet": "Telefonul pare să fi primit comanda de reîmprospătare, dar Home Assistant nu a primit încă o actualizare proaspătă a trackerului.",
          "location_refresh_phone_ack_no_tracker_update": "Telefonul pare să fi primit comanda de reîmprospătare, dar Home Assistant nu a primit o actualizare proaspătă a trackerului înainte să expire fereastra de răspuns întârziat.",
          "location_refresh_no_phone_ack": "RUBISE nu a putut confirma că telefonul a primit comanda de reîmprospătare a locației și nu a fost observată nicio actualizare proaspătă a trackerului.",
          "location_refresh_no_response": "Nu a fost observată nicio actualizare proaspătă a locației din Home Assistant înainte să expire fereastra de răspuns întârziat.",
          "location_refresh_no_response_final": "Nu a fost observată nicio actualizare a trackerului înainte să expire fereastra de răspuns întârziat.",
          "location_refresh_request_failed": "Home Assistant a respins cererea de reîmprospătare a locației Companion.",
          "tracker_updated_after_refresh": "Home Assistant a actualizat acest tracker după cererea de reîmprospătare.",
          "tracker_updated_still_home": "Trackerul s-a actualizat după cererea de reîmprospătare și este încă Acasă.",
          "tracker_updated_away": "Trackerul s-a actualizat după cererea de reîmprospătare și este în deplasare. Pentru armare rămâne necesară o schimbare normală de stare de la Acasă la În deplasare.",
          "tracker_updated_unavailable": "Trackerul s-a actualizat după cererea de reîmprospătare, dar este necunoscut sau indisponibil.",
          "home_update_not_stale": "Actualizarea Acasă selectată nu este suficient de veche pentru a cere verificarea stării Acasă învechite.",
          "not_home": "Telefonul sau persoana selectată nu este în prezent Acasă.",
          "companion_location_refresh_unavailable": "Adaptorul de reîmprospătare a locației Companion este indisponibil.",
          "last_update_trigger_push_notification": "Companion App a raportat un declanșator de actualizare a locației prin notificare push.",
          "last_update_trigger_observed": "Senzorul de ultim declanșator al Companion App s-a schimbat după cererea de reîmprospătare.",
          "user_absent": "Întrerupt cât timp această persoană este marcată ca Absent. Se reia singur când absența se încheie."
        },
        "map": {
          "title": "Previzualizarea zonei Acasă",
          "currentHomeZone": "Zona Acasă curentă",
          "radius": "Rază: {radius} m",
          "homeZoneNeedsAttention": "Zona Acasă necesită atenție. RUBISE nu poate folosi în siguranță armarea la plecarea telefonului până când Home Assistant nu are o locație și o rază Acasă valide.",
          "liveLocationNote": "Locațiile live sunt afișate doar în această previzualizare de configurare și nu sunt stocate de RUBISE.",
          "coordinatesUnavailable": "Coordonate indisponibile. Acest tracker furnizează în prezent doar starea zonei.",
          "coordinatesUnavailableShort": "Marcajul de pe hartă este indisponibil: acest tracker furnizează doar starea zonei.",
          "lastUpdated": "Ultima actualizare",
          "updatedSeconds": "Actualizat acum {seconds} s",
          "accuracy": "Precizie +/- {meters} m",
          "diagnosticOnly": "Harta este doar pentru diagnosticare; starea entității Home Assistant rămâne decisivă pentru automatizare.",
          "markerAvailable": "Previzualizarea hărții este disponibilă",
          "noSelectedTrackers": "Încă niciun tracker selectat."
        },
        "test": {
          "safeReadiness": "Rulează testul sigur de pregătire",
          "simulateDeparture": "Simulează plecarea",
          "noAlarmActionPerformed": "Nu a fost efectuată nicio acțiune de alarmă.",
          "wouldRequest": "Testul ar cere armarea",
          "wouldNotRequest": "Testul nu ar arma",
          "simulationComplete": "Simularea s-a încheiat",
          "simulationWouldArm": "RUBISE ar cere {action}"
        },
        "setup": {
          "title": "Configurează armarea la plecarea telefonului",
          "subtitle": "RUBISE folosește zona Acasă și entitățile de prezență din Home Assistant. Nu folosește un furnizor extern de hărți și nu dezarmează niciodată automat.",
          "homeBoundary": "1. Limita zonei tale Acasă",
          "homeBoundaryIntro": "RUBISE nu își creează propria limită pe hartă. Folosește centrul și raza zonei Acasă din Home Assistant, apoi urmărește persoana sau telefonul configurat pentru o schimbare de la Acasă la În deplasare.",
          "openZoneSettings": "Deschide setările zonelor Home Assistant",
          "zoneSteps": {
            "openSettings": "Deschide Setările Home Assistant.",
            "openZones": "Deschide Zone, etichete și spații.",
            "selectHome": "Selectează zona Acasă.",
            "adjust": "Editează poziția pe hartă, coordonatele GPS sau raza, dacă este nevoie.",
            "save": "Salvează, apoi revino în RUBISE și reîmprospătează această listă de verificare."
          },
          "phoneTracking": "2. Configurează urmărirea locației telefonului",
          "phoneTrackingIntro": "Pentru o detectare fiabilă a plecării, Home Assistant trebuie să primească de la telefon actualizări de locație în fundal.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Instalează și autentifică-te în aplicația Home Assistant Companion.",
          "iphoneAlways": "În Setările iOS, permite accesul la locație: Întotdeauna.",
          "iphonePrecise": "Păstrează activată Locația precisă.",
          "androidTitle": "Android",
          "androidInstall": "Instalează și autentifică-te în aplicația Home Assistant Companion.",
          "androidAlways": "Permite locația tot timpul și păstrează serviciile de localizare activate.",
          "androidBackground": "Activează Locația în fundal și Urmărirea pe bază de zone în aplicația Companion.",
          "confirmTracker": "Confirmă că telefonul apare în Home Assistant.",
          "mapPrivacy": "Armarea la plecare poate folosi starea zonei Acasă/În deplasare. Coordonatele exacte sunt necesare doar pentru marcajul live de pe harta de configurare.",
          "personSetup": "3. Creează sau verifică o Persoană Home Assistant",
          "personIntro": "O Persoană Home Assistant este recomandată când un membru al gospodăriei are mai mult de un tracker. Pentru un comportament de plecare direct al telefonului, poți selecta și un anumit device_tracker.",
          "openPeopleSettings": "Deschide setările Persoane din Home Assistant",
          "personCaution": "Atenție: dacă o Persoană include un tracker staționar, precum prezența prin Wi-Fi sau router, Home Assistant poate păstra acea Persoană Acasă mai mult decât ar face-o trackerul GPS al telefonului.",
          "createProfile": "4. Alege când ar trebui RUBISE să ceară armarea",
          "createProfileIntro": "Alege stilul de declanșare care se potrivește rutinei gospodăriei tale.",
          "specificExample": "Persoana selectată părăsește Acasă, perioada de grație se încheie, apoi RUBISE cere Armare Plecat. Ceilalți membri ai gospodăriei nu blochează aceasta, decât dacă sunt adăugați drept condiții de nearmare.",
          "anyExample": "Prima persoană sau primul telefon selectat care părăsește Acasă poate porni profilul.",
          "everyoneExample": "RUBISE așteaptă până când toți cei selectați sunt plecați înainte de a începe perioada de grație.",
          "anyWarning": "Oricare persoană selectată poate arma în timp ce altcineva este încă acasă. Folosește cu atenție.",
          "safetyBehavior": "5. Ce se întâmplă după ce un telefon pleacă",
          "lifecycle": "Telefonul este Acasă -> telefonul părăsește zona Acasă din Home Assistant -> începe perioada de grație -> RUBISE verifică condițiile de siguranță -> RUBISE cere o singură dată armarea normală.",
          "graceExplanation": "Perioada de grație: așteaptă înainte de armare, pentru ca o scurtă ieșire din zonă sau o revenire rapidă Acasă să nu armeze alarma. Verificarea opțională a stării Acasă învechite poate cere unui telefon Companion App compatibil o singură actualizare proaspătă, dar armarea poate porni doar de la o schimbare reală de stare de la Acasă la În deplasare.",
          "alreadyArmedProtection": "Protecția deja armată: RUBISE cere armarea automată doar cât timp alarma este Dezarmată.",
          "manualDisarmProtection": "Protecția la dezarmarea manuală: după armarea automată la plecare, o dezarmare manuală împiedică o nouă încercare până când persoana revine Acasă și pleacă din nou.",
          "safeTest": "6. Testează înainte de a activa armarea reală",
          "realWorldTest": "Test controlat în lumea reală",
          "realSteps": {
            "enableAfterSafe": "Activează funcția doar după ce testele sigure trec.",
            "shortGrace": "Setează o perioadă de grație scurtă, temporară, de exemplu 1 minut.",
            "disarmed": "Asigură-te că alarma este dezarmată și că o poți dezarma normal.",
            "leave": "Părăsește zona Acasă cu telefonul selectat.",
            "confirm": "Așteaptă în afara zonei Acasă până când perioada de grație se încheie și confirmă că RUBISE cere modul de armare selectat.",
            "disarm": "Revino sau folosește o credențială manuală autorizată pentru a dezarma.",
            "noSecondArm": "Confirmă că nu apare o a doua cerere automată de armare cât timp telefonul rămâne plecat."
          },
          "realCaution": "Nu rula un test real de plecare cât timp cineva ar putea fi surprins de armarea alarmei.",
          "troubleshooting": "7. Probleme frecvente",
          "reliabilityRefresh": "Verificarea opțională a stării Acasă învechite poate cere unui telefon Companion App compatibil o singură actualizare proaspătă, când pare blocat la Acasă. Un răspuns la reîmprospătare nu armează niciodată alarma de la sine.",
          "androidPrecise": "Păstrează activată locația precisă.",
          "androidSingleAccurate": "Activează senzorul Single Accurate Location și evită o cerință de precizie prea strictă.",
          "androidNotifications": "Permite notificările, pentru ca această comandă silențioasă de reîmprospătare a locației să poată ajunge la aplicație.",
          "androidBattery": "Dezactivează optimizarea bateriei pentru aplicația Home Assistant sau setează-o la nerestricționat.",
          "androidBackgroundData": "Permite datele mobile în fundal pentru aplicația Home Assistant.",
          "androidChecklist": "Listă de verificare Android",
          "iosChecklist": "Listă de verificare iPhone / iPad",
          "iosBackgroundRefresh": "Păstrează activată Reîmprospătarea aplicațiilor în fundal, unde este disponibilă.",
          "iosNotifications": "Permite notificările de la aplicația Home Assistant.",
          "remoteAccess": "Confirmă că accesul de la distanță la Home Assistant funcționează în afara Wi-Fi-ului.",
          "remoteAccessWarning": "Dacă actualizările funcționează pe Wi-Fi, dar nu în afara Wi-Fi-ului, verifică adresa URL externă a aplicației Companion, Home Assistant Cloud sau accesul de la distanță, permisiunea pentru datele mobile și conectivitatea TLS/SSL.",
          "refreshTroubleshooting": "De ce este posibil ca reîmprospătarea să nu funcționeze",
          "refreshTroubleshootingIntro": "RUBISE poate cere aplicației Companion să solicite o actualizare de locație. Telefonul, sistemul de operare, rețeaua și permisiunile aplicației pot totuși refuza, întârzia sau omite actualizarea. RUBISE acționează doar după ce Home Assistant primește o stare proaspătă a trackerului.",
          "refreshTarget": "Destinația comenzii de reîmprospătare",
          "refreshTargetUnavailable": "Pentru acest profil nu este rezolvată în prezent nicio destinație notify Companion App compatibilă.",
          "refreshWatchedEntities": "Răspunsul trackerului urmărit",
          "refreshWatchedUnavailable": "Nu a fost încă rezolvat niciun tracker capabil de reîmprospătare.",
          "directServiceIntro": "Pentru a verifica dacă Home Assistant Companion însuși răspunde, rulează aceasta din Home Assistant Instrumente pentru dezvoltatori -> Servicii:",
          "directServiceAfter": "După ce o rulezi, verifică dacă trackerul de dispozitiv se actualizează, dacă ultimul declanșator de actualizare Companion se schimbă în Push Notification și dacă telefonul poate ajunge la Home Assistant în afara Wi-Fi-ului.",
          "directServiceNeedsProfile": "Creează sau selectează un profil pentru a genera un apel exact de serviciu Home Assistant pentru destinația lui mobilă."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefonul nu părăsește niciodată Acasă",
            "body": "Verifică permisiunea de locație în fundal, urmărirea locației din aplicația Companion, Urmărirea pe bază de zone Android, Întotdeauna și Locația precisă pe iPhone, entitatea selectată și dacă Home Assistant primește actualizări cât timp telefonul este plecat."
          },
          "markerMissing": {
            "title": "Marcajul telefonului nu apare pe hartă",
            "body": "Este posibil ca trackerul să trimită doar nume de zone, nu coordonate exacte. Armarea la plecare poate folosi în continuare starea Acasă/În deplasare."
          },
          "personStaysHome": {
            "title": "Persoana rămâne Acasă după ce telefonul pleacă",
            "body": "Este posibil ca Persoana să folosească un tracker staționar, precum prezența prin Wi-Fi, Bluetooth sau router. Selectează direct device_tracker-ul telefonului pentru un comportament de plecare specific telefonului."
          },
          "needsAttention": {
            "title": "Profilul arată Necesită atenție",
            "body": "Deschide detaliile stării profilului. RUBISE ar trebui să arate problema exactă, precum entitate lipsă, entitate indisponibilă, actualizare învechită, zonă Acasă lipsă, condiție nevalidă sau stare de alarmă ineligibilă."
          },
          "didNotArm": {
            "title": "Nu a armat",
            "body": "Verifică dacă a avut loc o tranziție reală de la Acasă la În deplasare după pornirea RUBISE, dacă perioada de grație s-a încheiat, dacă alarma era Dezarmată, dacă nicio condiție de nearmare nu s-a potrivit, dacă datele de locație erau proaspete și dacă modul selectat a trecut verificările normale de armare."
          }
        },
        "liveMap": {
          "action": "Test live al locației",
          "actionShort": "Test live",
          "openForProfile": "Deschide testul live al locației pentru acest profil",
          "title": "Test live al zonei Acasă",
          "description": "Verifică zona Acasă din Home Assistant și locațiile live ale dispozitivelor folosite de armarea la plecarea telefonului.",
          "safetyNote": "Aceasta este doar o vizualizare live de diagnosticare. Nu schimbă niciodată starea alarmei, iar RUBISE nu stochează istoricul locațiilor.",
          "trackedOnly": "Doar dispozitivele urmărite",
          "allLocationDevices": "Toate dispozitivele HA capabile de locație",
          "deviceScope": "Domeniul dispozitivelor de locație",
          "homeZone": "Zona Acasă",
          "devices": "Dispozitive și starea urmăririi",
          "available": "Disponibil",
          "unavailable": "Indisponibil",
          "needsAttention": "Necesită atenție",
          "radius": "Rază",
          "sourceHomeAssistant": "Sursă: Home Assistant",
          "centerConfigured": "Centru configurat",
          "coordinatesHidden": "Coordonatele sunt ascunse în diagnosticarea RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant nu a furnizat o locație și o rază utilizabile pentru zona Acasă.",
          "liveDiagnosticOnly": "Doar diagnosticare live",
          "diagnosticOnly": "Doar diagnosticare vizuală. Starea entității Home Assistant rămâne decisivă pentru armarea la plecare.",
          "coordinatesAvailable": "Coordonate disponibile",
          "coordinatesUnavailable": "Coordonate indisponibile",
          "mapPreviewLimited": "Previzualizarea hărții este limitată",
          "nativeRendererUnavailable": "Randarea nativă a hărții este indisponibilă",
          "fallbackDiagram": "Diagrama locației zonei Acasă",
          "retryRenderer": "Reîncearcă randarea hărții",
          "copySafeDiagnostics": "Copiază diagnosticarea sigură",
          "copied": "Copiat",
          "refreshState": "Reîmprospătează starea live",
          "profileSelector": "Profil în testare",
          "allProfiles": "Toate profilurile",
          "trackedByRubise": "Urmărit de RUBISE",
          "trackedByProfile": "Urmărit de {profile}",
          "diagnosticsOnly": "Doar diagnosticare",
          "lastUpdated": "Ultima actualizare",
          "updatedSeconds": "Actualizat acum {seconds} s",
          "updatedMinutes": "Actualizat acum {minutes} min",
          "updatedHours": "Actualizat acum {hours} h",
          "updatedDays": "Actualizat acum {days} zile",
          "unknownAge": "Ultima actualizare este necunoscută",
          "accuracy": "Precizie +/- {meters} m",
          "notStored": "Locațiile live sunt afișate doar în această previzualizare de configurare și nu sunt stocate de RUBISE.",
          "noProfiles": "Încă nu este configurat niciun profil activat de plecare a telefonului.",
          "noEntities": "Nicio entitate capabilă de locație nu este vizibilă pentru această selecție.",
          "noMarkerExplanation": "Armarea la plecare poate folosi în continuare starea Acasă/În deplasare, dar nu este disponibil niciun marcaj live.",
          "visualOnly": "Diagramă de diagnosticare",
          "insideVisual": "Vizual în interiorul zonei Acasă",
          "outsideVisual": "Vizual în afara zonei Acasă",
          "mapUnavailable": "Previzualizarea hărții este indisponibilă. Armarea la plecarea telefonului nu este afectată.",
          "diagnosticListAvailable": "Lista live de diagnosticare este încă disponibilă și nu se va efectua nicio acțiune de alarmă.",
          "readinessResult": "Rezultatul pregătirii",
          "simulationResult": "Simularea plecării",
          "unnamedProfile": "Profil fără nume",
          "stale": "Învechit",
          "states": {
            "home": "Acasă",
            "not_home": "În deplasare",
            "away": "În deplasare",
            "unknown": "Necunoscut",
            "unavailable": "Indisponibil",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Instantaneu istoric",
          "historicalDiagnosticSnapshot": "Instantaneu istoric de diagnosticare. Starea live din Home Assistant rămâne decisivă.",
          "takeoverPending": "O reconectare de la un alt utilizator Home Assistant a fost verificată de acest dispozitiv la {{time}}. Nu a fost transferată nicio autoritate. Verifică contul și revocă această înregistrare dacă schimbarea este așteptată.",
          "orphanedTransport": "Transportul mobile-app din Home Assistant înlocuit nu a putut fi șters automat. Nu are nicio autoritate RUBISE; elimină vechea intrare de dispozitiv Home Assistant în timpul întreținerii.",
          "denyRoleRequest": "Refuză cererea de rol",
          "roleRequestPending": "Rol cerut: {{role}}. Controalele alarmei sunt oprite până când această cerere este rezolvată în configurarea dispozitivului.",
          "denyRoleConfirm": "Refuzi cererea pentru {{role}}? Rolul aprobat curent și înregistrarea dispozitivului vor fi păstrate."
        },
        "graceRadiusSummary": "+ {distance} {unit} margine pe hartă",
        "units": {
          "meters": "Metri",
          "feet": "Picioare",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Armează automat",
          "quickArmPrompt": "Trimite notificare de armare rapidă",
          "monitorOnly": "Doar monitorizare",
          "help": "Alege ce se întâmplă după încheierea perioadei de grație la plecare și trecerea tuturor verificărilor de siguranță."
        },
        "noNotificationDestination": "Încă nu este configurat niciun dispozitiv de notificare.",
        "quickArm": {
          "title": "Notificare de armare rapidă",
          "description": "Trimite persoanei care pleacă un buton de notificare, în loc de armarea automată.",
          "requirePin": "Cere PIN",
          "noPin": "Nu cere PIN",
          "noPinWarning": "Armarea rapidă fără PIN permite acestui dispozitiv să ceară modul de armare selectat fără a introduce un PIN. Folosește-o doar pe un dispozitiv personal de încredere.",
          "noPinAck": "Înțeleg că acest dispozitiv de încredere poate cere acest mod de armare fără PIN în timpul episodului curent de plecare."
        },
        "confirmation": {
          "title": "Confirmarea armării",
          "description": "Alege cine primește rezultatul după ce o cerere de armare la plecare reușește sau este blocată.",
          "phoneArmingDevices": "Toate telefoanele cu armare prin telefon",
          "initiatorOnly": "Doar dispozitivul de plecare sau cel inițiator",
          "initiatorPlusSelected": "Dispozitivul de plecare sau cel inițiator, plus destinatarii selectați",
          "selectedRecipients": "Doar destinatarii selectați",
          "allEnabledDevices": "Toate dispozitivele de notificare activate"
        },
        "blockedRoute": {
          "off": "Oprit",
          "initiatorOnly": "Doar dispozitivul de plecare sau cel inițiator",
          "fallback": "Destinatari de rezervă selectați"
        },
        "notificationRouting": {
          "title": "Direcționarea notificărilor",
          "description": "Alege unde trimite RUBISE solicitările de armare rapidă și rezultatele armării la plecare pentru acest profil.",
          "required": "Acest profil are nevoie de o destinație de notificare înainte de a putea fi activat.",
          "help": "Profilurile cu armare automată și armare rapidă notifică întotdeauna dispozitivul de plecare afectat sau ruta selectată. Profilurile doar de monitorizare pot rămâne silențioase.",
          "enabledDevices": "dispozitive activate"
        },
        "reliability": {
          "title": "Fiabilitatea locației",
          "description": "Verificări opționale pentru telefoanele care par blocate la Acasă pentru că Home Assistant nu a primit o actualizare recentă. Aceste verificări nu armează niciodată de la sine.",
          "summary": "verificare de învechire {minutes} min",
          "staleHomeVerification": "Verifică actualizările Acasă învechite",
          "staleHomeHelp": "Când telefonul selectat este încă Acasă, dar nu s-a actualizat recent, RUBISE poate cere unui dispozitiv Companion App compatibil o actualizare proaspătă a locației.",
          "maxHomeAgeMinutes": "Vârsta maximă a actualizării Acasă (minute)",
          "minRefreshIntervalMinutes": "Interval minim de reîmprospătare (minute)",
          "responseWindowSeconds": "Fereastra de răspuns (secunde)",
          "lateWindowMinutes": "Fereastra de răspuns întârziat (minute)",
          "wifiHint": "Folosește deconectarea de la Wi-Fi ca indiciu de reîmprospătare",
          "wifiHintHelp": "Doar un indiciu opțional. O schimbare a stării Wi-Fi poate cere o actualizare proaspătă a telefonului, dar nu contează niciodată ca plecare.",
          "wifiStatusEntity": "Entitatea de stare Wi-Fi",
          "wifiHintNotice": "Folosește un senzor binar sau un ajutor care reprezintă starea conexiunii Wi-Fi. Aceasta nu este niciodată un declanșator de armare.",
          "notifyOnStale": "Notifică atunci când actualizarea Acasă devine învechită",
          "notifyOnRefreshFailure": "Notifică atunci când o cerere de reîmprospătare eșuează",
          "notifyOnRecovery": "Notifică atunci când un tracker învechit își revine",
          "requestLocationUpdate": "Cere o actualizare a locației telefonului",
          "testAction": "Testează fiabilitatea",
          "testResult": "Test de fiabilitate",
          "refreshResult": "Cerere de reîmprospătare a locației",
          "refreshRequested": "Actualizarea locației Companion a fost cerută. Se așteaptă până la {seconds} s o actualizare la timp a trackerului; răspunsurile întârziate sunt corelate în continuare ulterior.",
          "diagnosticOnly": "Un rezultat al reîmprospătării este doar pentru diagnosticare. Armarea necesită în continuare o schimbare normală de stare de la Acasă la În deplasare.",
          "fullTestAction": "Rulează testul complet de reîmprospătare a locației Companion",
          "fullTestRunning": "Se rulează testul complet de reîmprospătare. Poate aștepta până la {seconds} s un răspuns la timp al trackerului.",
          "target": "Destinație: {target}",
          "commandLabel": "Comandă: {command}",
          "stagePreflight": "Verificare prealabilă",
          "stageNotify": "Apel de serviciu notify",
          "stageReceipt": "Confirmare de primire Companion",
          "stageUpdateTrigger": "Ultimul declanșator de actualizare",
          "stageTracker": "Actualizarea trackerului",
          "stageResult": "Rezultat",
          "stagePassed": "Reușit",
          "notifyAccepted": "Acceptat de Home Assistant prin {service}.",
          "receiptRequested": "Confirmarea de primire a fost cerută. Istoricul notificărilor va arăta dacă un eveniment de confirmare Companion s-a potrivit cu această comandă.",
          "receiptNotRequested": "Confirmarea de primire nu a fost cerută pentru această destinație.",
          "triggerEntitiesWatched": "{count} senzori posibili de ultim declanșator de actualizare sunt urmăriți.",
          "triggerUnavailable": "Niciun senzor de ultim declanșator de actualizare Companion nu este asociat în siguranță cu acest profil.",
          "trackerTimely": "Trackerul s-a actualizat în fereastra de timp, după {seconds} s.",
          "trackerLate": "Trackerul s-a actualizat cu întârziere, după {seconds} s.",
          "noTimelyResponse": "Nu a fost observată nicio actualizare a trackerului în {seconds} s. Răspunsurile întârziate sunt urmărite în continuare.",
          "noResponse": "Nu a fost observată nicio actualizare a trackerului înainte să expire fereastra de răspuns întârziat de {minutes} minute.",
          "waitingForTracker": "Se așteaptă până la {seconds} s o actualizare la timp a trackerului.",
          "watchedTrackers": "Entități de răspuns ale trackerului urmărit: {entities}"
        },
        "history": {
          "title": "Istoricul activității plecării telefonului",
          "description": "Decizii recente de armare la plecarea telefonului, actualizări ale trackerelor, cereri de reîmprospătare, perioade de grație și rezultate ale armării. Acest jurnal este doar pentru diagnosticare și nu controlează niciodată armarea.",
          "unavailable": "Istoricul activității plecării telefonului este temporar indisponibil.",
          "capacityWarning": "Înregistrările mai vechi ale activității plecării telefonului au fost curățate deoarece s-a atins plafonul de siguranță.",
          "retention": "Păstrare",
          "retentionHelp": "Înregistrările sunt curățate automat după perioada de păstrare selectată.",
          "days": "{count} zile",
          "coordinatePolicy": "Instantanee de coordonate",
          "coordinatePolicyHelp": "Implicit nu se păstrează niciunul. Instantaneele aproximative și exacte sunt date opționale de depanare și nu sunt afișate niciodată în istoricul în masă, în notificări sau în jurnale.",
          "detailedUpdates": "Înregistrează actualizările detaliate ale trackerelor",
          "detailedUpdatesHelp": "Când este activat, observațiile semnificative ale actualizărilor trackerului sunt păstrate pe lângă activitatea rezumată.",
          "coordinateScope": "Domeniul capturii de coordonate",
          "profileSection": "Istoricul activității",
          "profileSectionHelp": "Alege dacă acest profil înregistrează actualizări suplimentare ale trackerului sau suprascrie politica globală pentru instantaneele de coordonate.",
          "profileDetailedUpdates": "Înregistrează actualizări detaliate pentru acest profil",
          "profileDetailedUpdatesHelp": "Folosește aceasta când diagnostichezi un singur telefon sau o singură persoană, fără a activa captura detaliată pentru fiecare profil.",
          "profileCoordinatePolicy": "Politica instantaneelor de coordonate a profilului",
          "profileCoordinatePolicyHelp": "Global folosește setarea la nivel de sistem Istoricul activității plecării telefonului.",
          "clearConfirm": "Ștergi Istoricul activității plecării telefonului? Istoricul alarmei, istoricul notificărilor și setările profilurilor nu sunt afectate.",
          "retry": "Reîncearcă",
          "downloadSnapshot": "Descarcă instantaneul istoricului",
          "downloadSnapshotFailed": "Instantaneul Istoricului activității plecării telefonului nu a putut fi descărcat.",
          "downloadSnapshotPrivacy": "Acest instantaneu de diagnosticare conține doar vizualizarea sigură a istoricului în masă. Coordonatele exacte, PIN-urile, tagurile, credențialele, token-urile de notificare și payload-urile brute ale trackerelor nu sunt incluse.",
          "clear": "Șterge istoricul activității",
          "loadMore": "Încarcă mai multe",
          "noRecords": "Nicio înregistrare de activitate a plecării telefonului nu corespunde acestei vizualizări.",
          "unknownProfile": "Profil necunoscut",
          "noReason": "Nu a fost înregistrat niciun motiv suplimentar.",
          "coordinatesStored": "Instantaneu de coordonate stocat",
          "coordinatesHidden": "Fără instantaneu de coordonate",
          "coordinatesHiddenHelp": "Coordonatele sunt dezactivate pentru această înregistrare, indisponibile din Home Assistant sau ascunse de politică.",
          "coordinateSnapshotVisible": "Instantaneul de coordonate este vizibil doar în această vizualizare de detaliu, deoarece a fost activat explicit.",
          "ranges": {
            "1": "Ultimele 24 de ore",
            "7": "Ultimele 7 zile",
            "30": "Ultimele 30 de zile",
            "90": "Ultimele 90 de zile"
          },
          "filters": {
            "timeRange": "Interval de timp",
            "profile": "Profil",
            "entity": "Persoană sau tracker",
            "category": "Categorie",
            "outcome": "Rezultat",
            "detailLevel": "Detaliu",
            "coordinates": "Coordonate",
            "allProfiles": "Toate profilurile",
            "allEntities": "Toate persoanele și trackerele",
            "allCategories": "Toate categoriile",
            "allOutcomes": "Toate rezultatele",
            "allDetails": "Rezumat și detaliat",
            "allCoordinates": "Toate stările coordonatelor",
            "withCoordinates": "Cu instantaneu de coordonate",
            "withoutCoordinates": "Fără instantaneu de coordonate",
            "clear": "Șterge filtrele"
          },
          "summary": {
            "total": "{count} în total",
            "success": "{count} reușite",
            "failure": "{count} eșuate",
            "blocked": "{count} blocate",
            "cancelled": "{count} anulate",
            "with_coordinates": "{count} cu coordonate"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Reîmprospătarea locației",
            "episode": "Episod de plecare",
            "grace": "Perioadă de grație",
            "arm": "Cerere de armare",
            "quick_arm": "Armare rapidă",
            "profile": "Profil",
            "system": "Sistem"
          },
          "outcomes": {
            "success": "Succes",
            "failure": "Eșuat",
            "blocked": "Blocat",
            "skipped": "Omis",
            "cancelled": "Anulat",
            "info": "Info",
            "pending": "În așteptare",
            "no_timely_response": "Niciun răspuns la timp",
            "no_response": "Niciun răspuns"
          },
          "detailLevels": {
            "summary": "Rezumat",
            "detailed": "Detaliat"
          },
          "coordinatePolicies": {
            "global": "Folosește setarea globală",
            "none": "Nu stoca coordonatele",
            "approximate": "Stochează instantanee aproximative",
            "exact": "Stochează instantanee exacte"
          },
          "coordinateScopes": {
            "significant": "Doar evenimentele semnificative",
            "detailed": "Actualizări rezumate și detaliate"
          },
          "events": {
            "tracker_state_changed": "Starea trackerului s-a schimbat",
            "tracker_update_observed": "Actualizare a trackerului observată",
            "tracker_stale_detected": "Trackerul a devenit învechit",
            "tracker_recovered": "Trackerul și-a revenit",
            "wifi_hint_detected": "Indiciu de plecare prin Wi-Fi detectat",
            "wifi_hint_ignored": "Indiciu de plecare prin Wi-Fi ignorat",
            "location_refresh_planned": "Reîmprospătarea locației a fost planificată",
            "location_refresh_preflight_blocked": "Verificarea prealabilă a reîmprospătării locației a fost blocată",
            "location_refresh_requested": "Reîmprospătarea locației a fost cerută",
            "location_refresh_accepted": "Reîmprospătarea locației a fost acceptată",
            "location_refresh_failed": "Reîmprospătarea locației a eșuat",
            "location_refresh_receipt_confirmed": "Confirmarea de primire a reîmprospătării locației a fost confirmată",
            "location_refresh_command_accepted": "Comanda de reîmprospătare a locației a fost acceptată",
            "location_refresh_command_failed": "Comanda de reîmprospătare a locației a eșuat",
            "location_refresh_update_trigger_observed": "Declanșator de actualizare a locației observat",
            "location_refresh_tracker_response_timely": "Răspuns la timp al trackerului observat",
            "location_refresh_tracker_response_late": "Răspuns întârziat al trackerului observat",
            "location_refresh_no_timely_response": "Niciun răspuns la timp",
            "location_refresh_command_received_no_tracker_yet": "Comandă primită, se așteaptă trackerul",
            "location_refresh_phone_ack_no_tracker_update": "Telefonul a confirmat, dar trackerul nu s-a actualizat",
            "location_refresh_no_phone_ack": "Nicio confirmare din partea telefonului",
            "location_refresh_no_response_final": "Niciun răspuns înainte de expirarea ferestrei întârziate",
            "location_refresh_paused_alarm_not_disarmed": "Reîmprospătarea locației a fost întreruptă deoarece alarma nu este dezarmată",
            "location_refresh_response_fresh": "Actualizare proaspătă a locației observată",
            "location_refresh_response_late": "Actualizare întârziată a locației observată",
            "location_refresh_no_response": "Niciun răspuns la reîmprospătarea locației",
            "departure_episode_started": "Episodul de plecare a început",
            "departure_grace_started": "Perioada de grație la plecare a început",
            "departure_grace_cancelled": "Perioada de grație la plecare a fost anulată",
            "departure_grace_completed": "Perioada de grație la plecare s-a încheiat",
            "quick_arm_prompt_sent": "Solicitarea de armare rapidă a fost trimisă",
            "quick_arm_action_used": "Acțiunea de armare rapidă a fost folosită",
            "auto_arm_requested": "Armare automată cerută",
            "arm_request_accepted": "Cererea de armare a fost acceptată",
            "arm_request_blocked": "Cererea de armare a fost blocată",
            "arm_request_failed": "Cererea de armare a eșuat",
            "arm_request_skipped_already_armed": "Cererea de armare a fost omisă deoarece alarma era deja armată",
            "profile_paused": "Profil întrerupt",
            "profile_resumed": "Profil reluat",
            "profile_needs_attention": "Profilul necesită atenție",
            "history_capacity_cleanup": "Curățarea capacității istoricului"
          },
          "detailTitle": "Detaliile activității de plecare a telefonului",
          "detail": {
            "event": "Eveniment",
            "time": "Oră",
            "outcome": "Rezultat",
            "profile": "Profil",
            "entity": "Persoană sau tracker",
            "state": "Schimbarea stării",
            "category": "Categorie",
            "detailLevel": "Nivel de detaliu",
            "reason": "Motiv",
            "coordinates": "Instantaneu de coordonate",
            "safeSummaryParams": "Date rezumative sigure",
            "safeDiagnostics": "Diagnosticare sigură",
            "privacyNote": "Această vizualizare de detaliu nu stochează niciodată PIN-uri, taguri, credențiale, token-uri de notificare sau payload-uri brute ale trackerelor. Instantaneele de coordonate apar doar când sunt activate explicit."
          },
          "disabledNotice": "Istoricul activității plecării telefonului este întrerupt. Armarea la plecarea telefonului funcționează în continuare normal, dar activitatea nouă de diagnosticare nu este înregistrată.",
          "enabled": "Înregistrează Istoricul activității plecării telefonului",
          "enabledHelp": "Păstrează un istoric scurt de diagnosticare pentru schimbările de prezență, cererile de reîmprospătare, perioadele de grație și rezultatele armării la plecare.",
          "longRetentionConfirm": "O păstrare lungă poate dezvălui rutinele gospodăriei și poate crește rapid stocarea. Continui cu această perioadă de păstrare?",
          "exactCoordinatesConfirm": "Instantaneele exacte ale locației pot dezvălui tiparele de deplasare ale gospodăriei și sunt stocate local până la curățare. Activezi stocarea coordonatelor exacte?",
          "viewOnMap": "Vezi pe harta de test a zonei Acasă",
          "open": "Deschide istoricul activității",
          "modalTitle": "Istoricul activității plecării telefonului",
          "modalDescription": "Verifică actualizările recente ale trackerelor, cererile de reîmprospătare, perioadele de grație și rezultatele armării la plecare, fără a încărca jurnalul complet în pagina principală.",
          "settings": "Setările istoricului",
          "advancedFilters": "Filtre",
          "calendarView": "Vizualizare calendar",
          "monthPrevious": "Luna anterioară",
          "monthNext": "Luna următoare",
          "calendarUnavailable": "Vizualizarea calendarului este temporar indisponibilă.",
          "coordinateMarker": "{count} locație",
          "selectedDay": "Ziua selectată: {day}",
          "noActivityForDay": "Nicio activitate de plecare a telefonului nu a fost înregistrată pentru această zi.",
          "lastActivity": "Ultima activitate",
          "noRecentActivity": "Nicio activitate recentă",
          "viewActivity": "Vezi activitatea",
          "closeDetail": "Închide detaliile",
          "weekdays": {
            "sun": "Dum",
            "mon": "Lun",
            "tue": "Mar",
            "wed": "Mie",
            "thu": "Joi",
            "fri": "Vin",
            "sat": "Sâm"
          }
        },
        "warning": {
          "title": "Locația telefonului poate fi întârziată",
          "body": "Armarea la plecarea telefonului depinde de actualizările de prezență Home Assistant. Telefoanele pot întârzia actualizările GPS din fundal din cauza bateriei, a datelor mobile, a sistemului de operare sau a limitărilor Companion App. Testează această funcție cu propriul telefon înainte de a te baza pe ea.",
          "learnMore": "Deschide ghidul de configurare și testare",
          "dismissForever": "Nu mai afișa niciodată",
          "dismissConfirmBody": "Ascunzi acest avertisment despre fiabilitatea armării la plecarea telefonului? Îl poți afișa din nou din Sistem > Setări interfață."
        },
        "departureSystem": {
          "peerRefresh": "Cere o locație nouă de la celelalte telefoane când pleacă cineva",
          "peerRefreshHelp": "Armarea așteaptă până la 60 de secunde după perioada de grație răspunsurile lor. Telefoanele cu actualizările de locație dezactivate nu sunt întrebate niciodată.",
          "state": {
            "home": "Acasă",
            "away": "În deplasare",
            "unknown": "Necunoscut",
            "absent": "Absent"
          },
          "unknownPhone": "un telefon",
          "wifiModes": {
            "wifi_only": "Doar Wi-Fi",
            "wifi_or_location": "Wi-Fi sau locație",
            "wifi_and_location": "Wi-Fi și locație (cel mai sigur)"
          },
          "householdTitle": "Verificarea gospodăriei",
          "reportingZones": "Doar actualizări de zonă",
          "createdOn": "Creat pe {name}",
          "reportingOff": "Actualizările de locație sunt dezactivate",
          "exempt": "Ignoră verificarea gospodăriei",
          "extraPeople": "Numără și aceste persoane:",
          "reportingInterval": "Actualizări la fiecare {minutes} min",
          "homeNetworks": "{count} rețele Wi-Fi de acasă",
          "departureGrace": "Rază de plecare: {meters} m",
          "wifiArming": "Armare prin Wi-Fi de acasă",
          "exemptLabel": "Armează chiar dacă alții sunt acasă",
          "wifiGrace": "Minute în afara Wi-Fi-ului de acasă",
          "unknownAsHome": "Consideră acasă membrii cu locație necunoscută",
          "wifiOnlyAckRequired": "Confirmă avertismentul pentru doar Wi-Fi înainte de salvare.",
          "exemptAckRequired": "Confirmă avertismentul privind verificarea gospodăriei înainte de salvare.",
          "wifiOnlyAck": "Înțeleg riscul armării doar prin Wi-Fi",
          "exemptAck": "Înțeleg că această regulă poate arma alarma cu oameni în interior",
          "unknownAsHomeWarning": "Dacă aceasta este activată, un telefon oprit sau offline blochează fiecare regulă de plecare.",
          "exemptHelp": "Omite verificarea gospodăriei pentru această regulă. Folosește-o doar pentru modurile Acasă sau Noapte.",
          "householdOffWarning": "Verificarea gospodăriei este oprită: fiecare regulă armează singură, chiar dacă altcineva este încă acasă.",
          "wifiArmingHelp": "{name} raportează când părăsește rețeaua Wi-Fi de acasă. RUBISE decide în continuare și aplică fiecare verificare a gospodăriei.",
          "wifiOnlyWarning": "Wi-Fi-ul poate cădea din multe motive, precum repornirea routerului sau un semnal slab. Cu doar Wi-Fi, perioada de grație este singura protecție.",
          "householdHelp": "Regulile de plecare nu armează cât timp oricine altcineva urmărit de RUBISE este acasă. Contează toți cei urmăriți de o regulă, plus persoanele pe care le bifezi aici."
        },
        "pausedAbsent": "Întrerupt: absent"
      },
      "operationalStates": {
        "active": "Pregătită",
        "suspended": "Suspendată",
        "needs_attention": "Necesită atenție",
        "invalid": "Nevalidă"
      },
      "issues": {
        "invalid_name": "Numele este nevalid",
        "invalid_alarm_action": "Acțiunea de alarmă este nevalidă",
        "days_required": "Selectează cel puțin o zi a săptămânii",
        "action_target_removed": "O destinație de acțiune a fost eliminată",
        "invalid_time": "Ora programată este nevalidă",
        "approval_schedule_changed": "Modificările programului au revocat aprobarea",
        "recipe_changed_while_suspended": "Rețeta s-a schimbat cât timp a fost suspendată",
        "approval_required": "Este necesară aprobarea administratorului",
        "approval_revoked": "Aprobarea administratorului a fost revocată",
        "action_target_purged": "O destinație de acțiune a fost ștearsă definitiv",
        "invalid_timezone": "Fusul orar nu este un fus orar IANA valid",
        "scheduled_disarm_not_allowed": "Dezarmarea programată nu a fost permisă explicit",
        "legacy_pin_migration_review_required": "Este necesară verificarea după eliminarea autorității PIN stocate vechi",
        "action_required": "Adaugă cel puțin o acțiune",
        "invalid_start_time": "Ora de început este nevalidă",
        "action_target_disabled": "O destinație de acțiune este dezactivată",
        "invalid_mode_filter": "Limita modului de alarmă este nevalidă",
        "id_required": "Lipsește identificatorul rețetei",
        "invalid_trigger_state": "O stare de declanșare nu este acceptată",
        "invalid_action": "Definiția acțiunii este nevalidă",
        "trigger_states_required": "Selectează cel puțin o stare de alarmă sau o regulă de Alertă de senzor",
        "invalid_json_payload": "Datele acțiunii nu sunt JSON valid",
        "json_payload_must_be_object": "Datele acțiunii trebuie să fie un obiect JSON",
        "invalid_event_action": "Acțiunea de eveniment personalizat este nevalidă",
        "invalid_service_action": "Acțiunea de serviciu Home Assistant este nevalidă",
        "too_many_actions": "Rețeta conține prea multe acțiuni",
        "action_payload_too_large": "Datele acțiunii depășesc limita de dimensiune",
        "no_end_action": "O oră de încheiere necesită o acțiune explicită de încheiere",
        "missing_event_type": "Numele evenimentului personalizat lipsește sau este nevalid",
        "manual_action_acknowledgement_required": "O acțiune de compatibilitate necesită confirmarea administratorului",
        "invalid_days": "Zile nevalide",
        "invalid_delay_seconds": "Întârziere nevalidă",
        "invalid_cooldown_seconds": "Pauză între rulări nevalidă",
        "invalid_date_range": "Interval de date nevalid",
        "invalid_time_window": "Interval orar nevalid",
        "invalid_random_offset": "Decalaj aleatoriu nevalid",
        "invalid_recurrence": "Setare de repetare nevalidă",
        "nobody_home_requires_arm": "Verificarea „nimeni acasă” este doar pentru armare",
        "invalid_sensor_alert_rule_ids": "O regulă legată de Alertă de senzor este nevalidă",
        "too_many_sensor_alert_rules": "Poți lega cel mult 16 reguli de Alertă de senzor"
      },
      "confirmDelete": "Ștergi {{name}}? Starea ei de execuție va fi eliminată și ea.",
      "testUnnamedRecipe": "această rețetă",
      "testLiveConfirm": "Acesta este un test live al {{name}} și va executa {{count}} de acțiuni reale. Poate acționa echipamentele conectate sau schimba starea alarmei. Continui?",
      "testLiveConfirm_one": "Acesta este un test live al {{name}} și va executa {{count}} acțiune reală. Poate acționa echipamentele conectate sau schimba starea alarmei. Continui?",
      "testLiveConfirm_few": "Acesta este un test live al {{name}} și va executa {{count}} acțiuni reale. Poate acționa echipamentele conectate sau schimba starea alarmei. Continui?",
      "time": {
        "automaticTimezone": "Folosește automat ora Home Assistant ({{timezone}}). Modificările de fus orar și de afișare pe 12/24 de ore se aplică fără a edita acest program."
      },
      "dateRange": {
        "from": "De la",
        "to": "Până la",
        "label": "Limitează la date",
        "badge": "{{start}} – {{end}}",
        "help": "Rulează doar între aceste date, apoi se oprește singură."
      },
      "results": {
        "skipped_by_user": "Omis",
        "cooldown_active": "Pauză între rulări",
        "household_home": "Cineva era acasă",
        "householdHomeNamed": "{{name}} era acasă",
        "outside_schedule": "În afara zilelor sau orelor sale",
        "mode_filter_inactive": "Modul alarmei nu s-a potrivit",
        "missed_while_offline": "Ratat cât timp Home Assistant era offline",
        "household_unavailable": "Prezența în gospodărie nu era disponibilă",
        "state_changed_during_delay": "Starea alarmei s-a schimbat în timpul întârzierii",
        "household_unknown": "Locația unui membru al gospodăriei era necunoscută",
        "action_target_not_registered": "Dispozitivul nu este adăugat la Dispozitive → Acțiuni alarmă",
        "action_target_unavailable": "Dispozitivul este indisponibil",
        "action_capability_changed": "Dispozitivul nu mai acceptă această acțiune",
        "action_confirmation_required": "Acțiunea trebuie confirmată în rețetă",
        "action_target_excluded": "Dispozitivul a fost eliminat din Acțiuni alarmă",
        "action_validation_failed": "Setările acțiunii nu se potrivesc dispozitivului",
        "incomplete_action": "O acțiune este incompletă",
        "service_call_timeout": "Home Assistant nu a confirmat acțiunea la timp"
      },
      "repeat": {
        "once": "O singură dată",
        "date": "Data",
        "label": "Repetare",
        "weekly": "În fiecare săptămână",
        "onceOn": "O singură dată pe {{date}}",
        "dateRequired": "Alege data la care să ruleze.",
        "onceHelp": "Rulează o singură dată la această dată, apoi se oprește singură. O poți reactiva ulterior."
      },
      "runOnce": {
        "rearm": "Pornește din nou",
        "badge": "Rulează o dată",
        "label": "Rulează o dată, apoi se oprește",
        "help": "Se oprește singură după următoarea rulare reușită. Reactivează-o pentru a o folosi din nou."
      },
      "skip": {
        "undo": "Anulează omiterea",
        "skipNext": "Omite următoarea rulare",
        "skipping": "Se omite {{date}}"
      },
      "nobodyHome": {
        "badge": "Nimeni acasă",
        "label": "Doar când nu este nimeni acasă",
        "help": "Folosește gospodăria din Plecarea telefonului sau toate persoanele din Home Assistant, dacă nu există una. Dacă oricine este acasă sau prezența nu poate fi verificată, nu se armează nimic."
      },
      "randomOffset": {
        "badge": "Aleatoriu ±{{minutes}} min",
        "label": "Decalaj aleatoriu (minute)",
        "help": "Mută fiecare început și sfârșit cu până la atâtea minute, diferit în fiecare zi, pentru ca locuința să nu pară automatizată. 0 îl dezactivează."
      },
      "reactionLimits": {
        "title": "Când să reacționeze",
        "delay": "Întârziere (secunde)",
        "delayBadge": "După {{seconds}} s",
        "cooldown": "Pauză între rulări (minute)",
        "mode": "Doar când este armată ca",
        "cooldownBadge": "Pauză {{minutes}} min",
        "window": "Doar între aceste ore",
        "windowHelp": "Intervalul poate trece de miezul nopții.",
        "modeHelp": "Verifică modul în care a fost armată alarma.",
        "delayHelp": "Cu o întârziere, acțiunile rulează doar dacă alarma este încă în aceeași stare când se termină întârzierea.",
        "sensorAlertNote": "Pentru o Alertă de senzor, modul este modul curent al alarmei, iar Doar când este dezarmată se potrivește cât timp alarma este dezarmată. După o întârziere, acțiunile rulează dacă reacția este încă activată și încă legată de regulă."
      },
      "errors": {
        "invalid_recurrence": "Alege o setare de repetare validă.",
        "no_next_run": "Nu există nicio rulare viitoare de omis.",
        "date_range_in_past": "Acel interval de date s-a încheiat deja.",
        "invalid_delay_seconds": "Întârzierea trebuie să fie între 0 și 3600 de secunde.",
        "invalid_time_window": "Alege ore de început și de sfârșit diferite.",
        "once_date_in_past": "Acea dată și oră au trecut deja.",
        "invalid_cooldown_seconds": "Pauza între rulări trebuie să fie între 0 și 1440 de minute.",
        "invalid_random_offset": "Decalajul aleatoriu trebuie să fie între 0 și 60 de minute.",
        "invalid_date_range": "Alege o dată de început cel mult egală cu data de sfârșit.",
        "scheduler_unavailable": "Planificatorul nu rulează încă. Încearcă din nou peste un moment.",
        "nobody_home_requires_arm": "„Doar când nu este nimeni acasă” este doar pentru armare.",
        "smart_arm_rule_revision_conflict": "Această regulă a fost modificată în altă parte, de exemplu în aplicația RUBISE. Reîncarcă și încearcă din nou.",
        "tag_is_personal": "Aceasta este eticheta personală a cuiva, așa că nu poate rula acțiuni.",
        "tag_already_used": "O altă etichetă din această listă o folosește deja.",
        "tag_not_in_home_assistant": "Home Assistant nu mai are această etichetă.",
        "alarm_step_not_allowed": "Alegeți ce face alarma la Alarmă, nu ca acțiune."
      },
      "tags": {
        "help": "Scanați o etichetă cu un telefon sau un panou de alarmă pentru a o folosi. O etichetă nu dovedește niciodată cine a scanat-o, așa că dezarmarea este verificată ca la butonul Dezarmare.",
        "empty": "Nicio etichetă încă. Adăugați una pentru ușa de la intrare, noptieră sau garaj.",
        "add": "Etichetă nouă",
        "neverUsed": "Nefolosită încă",
        "lastUsed": "Folosită ultima dată: {{details}}",
        "alarmNone": "Lăsați-o așa cum este",
        "alarmSwitch": "Armare când este oprită, dezarmare când este pornită",
        "alarmMode": "Armare în acest mod",
        "actionsAfterAlarm": "Acțiuni opționale care rulează după ce alarma acceptă cererea.",
        "homeAssistant": "Pornește și automatizările Home Assistant",
        "homeAssistantHelp": "Home Assistant primește o etichetă cu acest nume pentru automatizările dvs.",
        "who": "Cine o poate folosi",
        "onPanel": "Pe un panou de alarmă",
        "ask": "Întreabă cine este",
        "anyone": "Oricine",
        "onPanelHelp": "Armarea și dezarmarea cer întotdeauna un PIN sau o etichetă personală.",
        "anyoneWarning": "Oricine se află la panou poate rula aceste acțiuni, iar una dintre ele deschide ceva sau rulează un script.",
        "people": "Doar aceste persoane",
        "devices": "Doar pe aceste dispozitive",
        "noneIsAll": "Nu alegeți nimic pentru a permite tot.",
        "when": "Când funcționează",
        "onlyBetween": "Doar între aceste ore",
        "ends": "Se oprește după o dată",
        "lastDay": "Ultima zi",
        "pause": "Pauză între scanări (secunde)",
        "link": "Eticheta",
        "linkRubise": "Autocolant sau cod tipărit RUBISE",
        "linkScanned": "Un autocolant sau un cod pe care îl aveați deja",
        "linkHomeAssistant": "Eticheta Home Assistant „{{name}}”",
        "replace": "Înlocuiți o etichetă pierdută",
        "replaceBody": "Autocolantul sau codul tipărit vechi nu mai funcționează după ce salvați. Scrieți sau tipăriți apoi unul nou.",
        "label": "Autocolant și cod",
        "nothing": "Adăugați o acțiune sau alegeți ce face alarma.",
        "start": {
          "title": "Începeți cu",
          "good_night": "Noapte bună",
          "leaving": "Plec de acasă",
          "home": "Sunt acasă",
          "lights": "Lumini",
          "garage": "Garaj"
        },
        "nextScan": "La următoarea scanare",
        "nextScanHelp": "Adăugați acțiuni aici pentru ca eticheta să alterneze: o scanare rulează acțiunile de mai sus, următoarea le rulează pe acestea.",
        "whenDisarming": "Când dezarmează",
        "whenDisarmingHelp": "Lăsați gol pentru a rula aceleași acțiuni ca la armare.",
        "notify": "Anunță administratorii când este folosită",
        "notifyHelp": "Primesc pe telefon o alertă cu numele etichetei, cine a folosit-o și unde.",
        "readers": "Și la aceste cititoare",
        "readersHelp": "Dacă eticheta armează, dezarmează, deschide ceva sau întreabă cine este, persoana își scanează imediat după aceea propria etichetă sau degetul la cititor.",
        "labelHelp": "Tipăriți acest cod și puneți-l acolo unde îl veți folosi. Dacă preferați să scrieți un autocolant NFC, deschideți eticheta în aplicație, la Instrumente > Etichete.",
        "personalNote": "Etichetele care arată cine este cineva se află în Managerul de credențiale.",
        "openCredentialManager": "Deschideți Managerul de credențiale"
      }
    },
    "system": {
      "statistics": "Statistici",
      "sensors": "Senzori",
      "zones": "Zone",
      "alertRules": "Reguli de alertă",
      "users": "Utilizatori",
      "uiSettings": "Setări interfață",
      "panelLanguage": "Limba panoului",
      "panelLanguageHelp": "Se aplică panourilor RUBISE Home Alarm și Istoric alarmă. Dispozitivele de notificare își păstrează propria limbă.",
      "ui": {
        "clockFormat": {
          "label": "Formatul ceasului",
          "description": "Controlează cum sunt afișate orele în panourile RUBISE Home Alarm. Executarea programelor folosește în continuare ora locală Home Assistant.",
          "options": {
            "auto": "Automat",
            "24h": "24 de ore",
            "12h": "12 ore"
          }
        }
      },
      "historyAppearance": {
        "title": "Aspectul Istoricului alarmei",
        "description": "Alege tema de culori folosită de panoul nativ Istoric alarmă. Modurile luminos și întunecat se schimbă în continuare dinamic în Istoric alarmă.",
        "theme": {
          "label": "Tema Istoricului alarmei",
          "description": "Controlează doar culorile și efectele vizuale ale panoului nativ Istoric alarmă.",
          "options": {
            "blue": "Albastru / Implicit",
            "noir": "Noir",
            "red": "Roșu",
            "gold": "Auriu",
            "green": "Verde",
            "pink": "Roz",
            "barebones": "Minimal"
          },
          "optionDescriptions": {
            "blue": "Tema albastră RUBISE implicită, cu o paletă întunecată albastru/indigo și o paletă luminoasă cyan.",
            "noir": "Palete în alb, negru și tonuri de gri, cu nuanță de culoare minimă.",
            "red": "Paletă întunecată roșu vin și paletă luminoasă roșu stacojiu.",
            "gold": "Paletă întunecată aurie ca mierea și paletă luminoasă galben auriu.",
            "green": "Paletă întunecată verde smarald, ca o pădure, și paletă luminoasă verde lime.",
            "pink": "Paletă întunecată roz zmeură și paletă luminoasă roz căpșună.",
            "barebones": "Mod rapid, cu palete complete luminoase/întunecate și umbre, străluciri, estompări, gradienți și animații reduse, pentru browsere lente sau panouri de perete."
          }
        },
        "themeUiElements": {
          "label": "Culorile evenimentelor din temă",
          "description": "Alege dacă butoanele categoriilor de evenimente păstrează culorile familiare sau se potrivesc cu tema Istoric selectată.",
          "options": {
            "semantic": "Păstrează culorile evenimentelor",
            "themed": "Potrivește cu tema selectată"
          },
          "optionDescriptions": {
            "semantic": "Declanșarea alarmei, senzorul declanșat, evenimentul de senzor și butoanele de armare/dezarmare își păstrează culorile familiare de categorie.",
            "themed": "Controalele evenimentelor se adaptează la tema selectată, pentru un aspect mai unitar."
          }
        },
        "note": "Aceasta modifică doar panoul Istoric alarmă. Nu schimbă panoul principal de configurare și nici tema Home Assistant."
      },
      "hideDisabledArmModes": "Ascunde modurile de armare dezactivate",
      "hideDisabledArmModesHelp": "Afișează în panoul de prezentare doar modurile activate",
      "sidebarPanels": "Panouri în bara laterală",
      "configurationPanel": "Panoul de configurare RUBISE Home Alarm",
      "configurationPanelHelp": "Comută din Setări > Dispozitive și servicii > RUBISE Home Alarm > Configurează",
      "alarmHistoryPanel": "Panoul Istoric alarmă",
      "reloadIntegrationHelp": "Reîncarcă integrarea pentru a aplica modificările",
      "reloadIntegration": "Reîncarcă integrarea",
      "reloadPanelVisibility": "Aplică modificările de vizibilitate ale panoului (reîmprospătează pagina)",
      "integratedRfBridge": "RF Bridge integrat",
      "integratedRfBridgeEnabled": "RF Bridge integrat activat",
      "integratedRfBridgeEnabledHelp": "Pornește mediul intern de împerechere, ingestie și registru RF.",
      "consumeExternalRfBridgeEvents": "Intrarea externă de evenimente RF a fost retrasă",
      "consumeExternalRfBridgeEventsHelp": "RUBISE nu mai consumă evenimentele rf_bridge_* declanșate extern.",
      "emitCompatRfBridgeEvents": "Emite evenimente de compatibilitate externă",
      "emitCompatRfBridgeEventsHelp": "Publică activitatea RF integrată validată sub forma evenimentelor documentate rf_bridge_*, pentru automatizări și alte integrări.",
      "createRfBinarySensors": "Creează entități binary sensor RF",
      "createRfBinarySensorsHelp": "Expune senzorii RF integrați ca entități binary_sensor în Home Assistant.",
      "pairingWindowSeconds": "Secunde ale ferestrei de împerechere",
      "pairingWindowSecondsHelp": "Cât timp rămâne deschisă fereastra de învățare, înainte de perioada de grație.",
      "pairingSafetyEnabled": "Fereastra de siguranță a împerecherii activată",
      "pairingSafetyEnabledHelp": "Acceptă o scurtă perioadă de grație pentru rafale târzii, după ce fereastra principală de împerechere se închide.",
      "pairingSafetySeconds": "Secunde ale ferestrei de siguranță a împerecherii",
      "pairingSafetySecondsHelp": "Durata perioadei de grație pentru rafale târzii, după fereastra principală de învățare.",
      "maxStoredBursts": "Număr maxim de rafale stocate",
      "maxStoredBurstsHelp": "Limitează bufferul de rafale păstrat, folosit pentru diagnosticare și contextul importului.",
      "integratedRuntime": "Mediu de rulare integrat",
      "standaloneCompatRuntime": "Mediu de rulare retras pentru intrarea externă",
      "pairedRfSensors": "Senzori RF împerecheați",
      "storedBursts": "Rafale stocate",
      "externalPlatforms": {
        "title": "Platforme externe",
        "alarmEntity": "Entitatea alarmei",
        "pinPolicy": "Politica PIN pentru platforme externe",
        "pinPolicyHelp": "Controlează cum se comportă apelurile de serviciu alarm_control_panel din Home Assistant pentru HomeKit, Google Home și alte platforme externe.",
        "codeRequiredForArming": "Cod necesar pentru armare",
        "enabledModes": "Moduri activate",
        "configureInHomeAssistant": "Configurează HomeKit și Google Home în Home Assistant, nu aici.",
        "noPinWarning": "Dezarmarea fără PIN este activată pentru platformele externe. Folosește-o doar dacă instanța ta Home Assistant, asistenții vocali și rețeaua sunt complet de încredere.",
        "policies": {
          "armWithoutPin": "Armare fără PIN, dezarmare cu PIN",
          "alwaysRequirePin": "Cere întotdeauna PIN",
          "noPinRequired": "Permite armarea și dezarmarea fără PIN"
        }
      },
      "systemInfo": "Informații sistem",
      "haVersion": "Versiunea Home Assistant",
      "alarmState": "Starea alarmei",
      "integration": "Integrare",
      "alwaysOn": "PORNIT",
      "officialLanguages": "Limbi oficiale",
      "funStyles": "Stiluri distractive",
      "selectedLanguage": "Limba selectată: {{language}}",
      "description": "Descriere: {{description}}",
      "panelTabs": {
        "title": "Filele panoului",
        "description": "Alege ce file de configurare apar în navigarea de sus. Ascunderea unei file nu dezactivează funcția respectivă și nu îi șterge setările.",
        "alwaysVisible": "Mereu vizibilă",
        "showAll": "Arată tot",
        "hideIntegrationManagers": "Ascunde managerii de integrare",
        "errorCannotHideAll": "Cel puțin o filă configurabilă trebuie să rămână vizibilă.",
        "errorInvalidTabs": "Unul sau mai multe ID-uri de file nu sunt valide."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Configurează cardul modern de alarmă RUBISE pe tabloul tău de bord Home Assistant. Entitatea de alarmă implicită din Home Assistant continuă să funcționeze în fundal.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Doar înregistrează cardul. Cel mai potrivit dacă preferi să-ți editezi singur tablourile de bord.",
            "action": "Aplică configurarea Expert"
          },
          "recommended": {
            "title": "Recomandat",
            "description": "Adaugă cardul RUBISE în Prezentare generală și ascunde cardul de alarmă implicit din Home Assistant, unde este posibil.",
            "action": "Aplică configurarea recomandată"
          },
          "compatibility": {
            "title": "Compatibilitate",
            "description": "Adaugă cardul RUBISE, dar păstrează vizibil și cardul de alarmă implicit din Home Assistant.",
            "action": "Aplică configurarea de compatibilitate"
          }
        },
        "resource": {
          "title": "Resursa cardului",
          "register": "Înregistrează resursa Smart Card",
          "installed": "Instalată",
          "missing": "Lipsă",
          "needsReload": "Este necesară reîncărcarea",
          "manualRequired": "Este necesară configurarea manuală",
          "unknown": "Necunoscută"
        },
        "dashboard": {
          "title": "Cardul din tabloul de bord",
          "add": "Adaugă RUBISE Smart Card în Prezentare generală",
          "remove": "Elimină cardul creat de RUBISE",
          "added": "Adăugat",
          "notAdded": "Neadăugat",
          "alreadyExists": "Există deja",
          "manualRequired": "Este necesară configurarea manuală",
          "target": "Tablou de bord țintă",
          "unknown": "Necunoscut"
        },
        "defaultCard": {
          "title": "Cardul de alarmă implicit din Home Assistant",
          "hide": "Ascunde cardul de alarmă implicit din Home Assistant",
          "show": "Arată cardul de alarmă implicit din Home Assistant",
          "visible": "Vizibil",
          "hidden": "Ascuns",
          "notSupported": "Neacceptat",
          "manualRequired": "Este necesară configurarea manuală",
          "unknown": "Necunoscut",
          "description": "Păstrează funcționale entitatea de alarmă, automatizările, serviciile și istoricul, dar ascunde cardul implicit din tablourile de bord automate Prezentare generală, unde este posibil."
        },
        "actions": {
          "check": "Verifică configurarea",
          "copyYaml": "Copiază YAML-ul manual al cardului",
          "copyResource": "Copiază adresa URL a resursei",
          "copied": "Copiat",
          "openHelp": "Deschide ajutorul de configurare"
        },
        "manual": {
          "title": "Configurare manuală",
          "description": "Folosește aceste detalii dacă Home Assistant nu poate actualiza tabloul de bord automat, în siguranță."
        },
        "result": {
          "applied": "Configurarea Smart Card a fost aplicată.",
          "expertApplied": "Configurarea Expert a Smart Card a fost aplicată.",
          "recommendedApplied": "Configurarea recomandată a Smart Card a fost aplicată.",
          "compatibilityApplied": "Configurarea de compatibilitate a Smart Card a fost aplicată.",
          "resourceRegistered": "Resursa Smart Card a fost înregistrată.",
          "cardAdded": "Cardul RUBISE a fost adăugat în Prezentare generală.",
          "cardRemoved": "Cardul creat de RUBISE a fost eliminat.",
          "defaultHidden": "Cardul de alarmă implicit din Home Assistant a fost ascuns.",
          "defaultShown": "Cardul de alarmă implicit din Home Assistant a fost afișat.",
          "noDuplicate": "Un card RUBISE Home Alarm există deja în acest tablou de bord.",
          "notManaged": "Acest card nu a fost creat de RUBISE și nu va fi eliminat automat.",
          "manualFallback": "Configurarea automată nu a fost posibilă. Poți totuși adăuga cardul manual.",
          "notSafe": "Acest tablou de bord nu a putut fi modificat în siguranță, așa că nu s-a făcut nicio modificare automată.",
          "reloadRequired": "Înregistrat",
          "copied": "Copiat",
          "copyFailed": "Copierea a eșuat.",
          "statusFailed": "Starea configurării nu a putut fi verificată.",
          "actionFailed": "Acțiunea de configurare Smart Card a eșuat.",
          "ok": "Gata.",
          "registered": "Resursa Smart Card a fost înregistrată.",
          "updated": "Resursa Smart Card a fost actualizată.",
          "removed": "Cardul creat de RUBISE a fost eliminat.",
          "hidden": "Cardul de alarmă implicit din Home Assistant a fost ascuns.",
          "visible": "Cardul de alarmă implicit din Home Assistant a fost afișat.",
          "notFound": "Nu a fost găsit niciun card creat de RUBISE.",
          "addFailed": "Cardul RUBISE nu a putut fi adăugat automat.",
          "manualRequired": "Este necesară configurarea manuală.",
          "targetViewMissing": "Vizualizarea țintă a tabloului de bord nu a fost găsită.",
          "entityNotFound": "Entitatea alarmei nu a fost găsită în registrul de entități.",
          "notManagedOrEdited": "Cardul creat de RUBISE a fost editat sau nu a putut fi verificat, așa că nu a fost eliminat automat.",
          "defaultNotHiddenCardMissing": "Cardul implicit nu a fost ascuns, deoarece cardul RUBISE nu a putut fi verificat mai întâi.",
          "invalidProfile": "Profil necunoscut de configurare Smart Card."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Card de alarmă",
          "description": "Personalizează cardul de alarmă RUBISE și configurarea tabloului de bord din fila dedicată Card de alarmă.",
          "open": "Deschide Cardul de alarmă"
        }
      },
      "guidedSetup": {
        "title": "Configurare ghidată",
        "heading": "Rulează configurarea ghidată a alarmei",
        "description": "Parcurge oricând lista de verificare a configurării de bază a alarmei: utilizatori, zone, senzori, moduri de armare, notificări, destinații de acțiune, istoric și Smart Alarm Card.",
        "run": "Rulează configurarea ghidată",
        "lastCompleted": "Ultima finalizare: {{time}}",
        "never": "niciodată"
      },
      "warnings": {
        "title": "Avertismente",
        "phoneDepartureReliability": "Avertisment despre fiabilitatea armării la plecarea telefonului",
        "phoneDepartureReliabilityHelp": "Afișează din nou avertismentul galben de configurare, dacă a fost ascuns din pagina Armare la plecarea telefonului.",
        "showPhoneDepartureReliabilityAgain": "Afișează din nou avertismentul"
      },
      "storageHealth": {
        "status": "Stare",
        "needsAttention": "Necesită atenție",
        "schema": "Schemă",
        "issues": "Probleme",
        "validate": "Validează acum",
        "notCommitted": "Neconfirmată",
        "title": "Starea stocării",
        "classification": "Clasificare",
        "lastMigration": "Ultima punte legacy",
        "committed": "Confirmată și verificată",
        "openRecovery": "Deschide copia de rezervă și recuperarea",
        "downloadDiagnostics": "Descarcă diagnosticarea sigură",
        "loadFailed": "Starea stocării este temporar indisponibilă.",
        "description": "Validare numai în citire a stocării live RUBISE. Validarea nu rescrie, nu resetează și nu migrează niciodată datele.",
        "valid": "Validă",
        "recommended": "Recomandat",
        "categories": {
          "access": "Accesul la stocare",
          "integrity": "Integritatea stocării",
          "general": "Validarea stocării",
          "schema": "Schemă sau migrare",
          "orphaned": "Date orfane sau legacy"
        },
        "unknownIssue": "RUBISE a găsit o condiție de stocare care necesită verificare.",
        "guidance": {
          "access": "Verifică permisiunile de stocare ale Home Assistant și spațiul liber pe disc, apoi validează din nou.",
          "orphaned": "Verifică elementul înainte de retragere. Nu elimina stocarea live doar pe baza numelui ei.",
          "schema": "Creează o copie de rezervă, apoi verifică diagnosticarea migrării înainte de a modifica sau retrage stocarea.",
          "integrity": "Descarcă diagnosticarea sigură și restaurează o copie de rezervă bună cunoscută dacă validarea continuă să eșueze.",
          "general": "Descarcă diagnosticarea sigură și verifică detaliile validării înainte de a modifica stocarea."
        },
        "retained": "Păstrată",
        "notPresent": "Absentă",
        "layout": "Structura stocării",
        "migrationRecovery": "Recuperare dinainte de migrare",
        "removeMigrationRecovery": "Elimină recuperarea de migrare",
        "removeRecoveryFailed": "Copia de recuperare a migrării nu a putut fi eliminată.",
        "removeRecoveryPrompt": "Tastează REMOVE MIGRATION RECOVERY pentru a elimina definitiv copia de recuperare păstrată dinainte de migrare.",
        "recoverAlarmState": "Recuperează starea alarmei",
        "recoverAlarmStateHelp": "Alarma este într-o tranziție de armare. Aceasta reia cronometrul ei sau finalizează o tranziție expirată; nu armează niciodată înainte de termen.",
        "transitionRecoveryFailed": "Starea alarmei nu a putut fi recuperată."
      },
      "navigation": {
        "interface": "Interfață",
        "label": "Secțiunile sistemului",
        "activitySaving": "Activitate și salvare",
        "securityRecovery": "Securitate și recuperare",
        "systemDiagnostics": "Sistem și diagnosticare"
      },
      "help": {
        "title": "Ghidul setărilor de sistem",
        "description": "Controalele interfeței schimbă doar prezentarea. Controalele de salvare și de platformă afectează comportamentul din fundal. Securitatea și recuperarea cuprind administrarea protejată, copiile de rezervă, validarea stocării și înregistrările de audit. Diagnosticarea cuprinde informații despre configurare și rulare. Setările RF Bridge se află acum în fila RF Bridge."
      },
      "subtitle": "Organizează preferințele interfeței, activitatea și salvarea, securitatea și recuperarea, plus instrumentele de diagnosticare.",
      "sync": {
        "status": "Stare",
        "copyDiagnostics": "Copiază diagnosticarea sigură",
        "copied": "Copiat",
        "connection": "Conexiune",
        "states": {
          "synchronized": "Sincronizat",
          "reconciling": "Se sincronizează",
          "conflict": "Este necesară verificarea manuală",
          "stale": "Este necesară verificarea reviziei",
          "error": "Eroare de sincronizare",
          "offline": "Offline"
        },
        "notAvailable": "Indisponibil",
        "reconcileNow": "Sincronizează acum",
        "keepLocal": "Păstrează editările locale",
        "lastChecked": "Ultima verificare a reviziei",
        "lastReconciled": "Ultima reconciliere",
        "title": "Sincronizarea panoului",
        "revision": "Revizia configurației",
        "conflictTitle": "Au fost detectate modificări externe",
        "discardLocal": "Renunță la editările locale și sincronizează",
        "copyFailed": "Diagnosticarea sincronizării nu a putut fi copiată.",
        "conflictDescription": "Acest panou are editări nesalvate. Păstrarea editărilor locale le reaplică peste configurația mai nouă de pe server; renunțarea le elimină.",
        "description": "Menține configurația și starea live a alarmei la zi, fără a reîncărca panoul și fără a elimina editările locale.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Acces din aplicația RUBISE",
        "help": "Doar profilurile de administrator RUBISE de pe telefoane personale active pot deschide Configurația și Istoricul alarmei.",
        "allowUsers": "Permite profilurilor de Utilizator să deschidă Configurația",
        "usersHelp": "Administratorii pot deschide ambele panouri. Utilizatorii de pe telefoane personale active pot deschide Configurația. Oaspeții nu primesc niciodată acces.",
        "configLockRecommendation": "Aceasta oferă acces complet la configurație. Se recomandă Blocarea configurației pentru a proteja modificările. Oaspeții nu primesc niciodată acces.",
        "allowUsersHistory": "Permite profilurilor de Utilizator să deschidă Istoricul alarmei",
        "historyUsersHelp": "Necesită ca Istoricul alarmei să fie activat. Accesul la Configurație este separat. Oaspeții nu au acces.",
        "options": {
          "all": "Acces direct",
          "elevation": "Este necesară confirmarea",
          "disabled": "Nepermis"
        },
        "optionDescriptions": {
          "all": "Profilurile permise pot deschide direct.",
          "elevation": "Confirmă cu deblocarea telefonului sau cu PIN-ul de administrator.",
          "disabled": "Nepermis"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Înainte de restaurare",
          "manual": "Instantaneu manual",
          "recovery": "Instantaneu de recuperare",
          "pre_import": "Înainte de import",
          "scheduled": "Instantaneu programat"
        }
      },
      "pushServices": {
        "title": "Servicii push",
        "description": "Cum ajung alertele din cloud pe telefoane când RUBISE nu este conectat la Home Assistant. Fiecare telefon alege din Setări > Avansate > Pregătirea livrării > Serviciu push. Alertele sunt criptate integral (end-to-end), indiferent de serviciul care le transportă.",
        "saved": "Salvat. Telefoanele pot alege acum proiectul Firebase al acestei locuințe.",
        "removed": "Eliminat. Telefoanele care îl foloseau revin la Doar local până aleg un alt serviciu.",
        "updated": "Actualizat.",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "Proiectul Firebase al acestei locuințe",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Doar local"
        },
        "homeFirebase": {
          "title": "Proiectul Firebase al acestei locuințe",
          "description": "Home Assistant trimite alertele prin propriul tău proiect Firebase, fără un gateway RUBISE între ele. Google le transportă în continuare.",
          "project": "Proiect",
          "sender": "Trimite ca",
          "remove": "Elimină",
          "keyWarning": "Cheia contului de serviciu poate trimite notificări în numele proiectului tău. Home Assistant o păstrează privată și nu o mai afișează niciodată și nu o include în copiile de rezervă.",
          "keyFile": "Cheia contului de serviciu (JSON)",
          "clientFile": "google-services.json",
          "save": "Folosește acest proiect"
        },
        "unifiedpush": {
          "title": "Permite UnifiedPush",
          "description": "Telefoanele pot folosi un distribuitor UnifiedPush, precum ntfy, astfel încât nicio platformă Google să nu transporte alertele. Adresa lui trebuie să folosească https."
        },
        "phones": {
          "title": "Telefoane",
          "unavailable": "indisponibil în această locuință"
        },
        "errors": {
          "projectMismatch": "Cele două fișiere aparțin unor proiecte Firebase diferite.",
          "keyInvalid": "Acesta nu este un fișier cu cheia unui cont de serviciu Firebase.",
          "clientInvalid": "Acel google-services.json nu are nicio aplicație Android pentru eu.rubise.homealarm.",
          "keyRefused": "Google a refuzat această cheie. Verifică dacă este încă activă și poate trimite prin Firebase Cloud Messaging.",
          "googleUnreachable": "Google nu a putut verifica această cheie, așa că nu s-a modificat nimic. Verifică conexiunea la internet a Home Assistant și încearcă din nou.",
          "failed": "Serviciile push nu au putut fi modificate. Încearcă din nou.",
          "filesRequired": "Alege ambele fișiere.",
          "fileTooLarge": "Aceste fișiere nu depășesc niciodată 64 KB.",
          "notJson": "Unul dintre fișiere nu este JSON valid."
        }
      },
      "safetyDisclaimer": "Notă de siguranță",
      "disclaimerAccepted": "Acceptată la {{date}} (versiunea {{version}})",
      "disclaimerNotAccepted": "Încă neacceptată — verifică-o în Setări › Reparări"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Senzori RF integrați, împerechere și diagnosticare",
      "disabledNotice": "RF Bridge integrat este dezactivat. Poți în continuare să verifici aici datele registrului și diagnosticarea, dar împerecherea și acțiunile de ingestie live rămân blocate până îl activezi în Setările RF Bridge.",
      "refreshed": "Datele RF Bridge au fost reîmprospătate.",
      "views": {
        "overview": "Prezentare generală",
        "pairing": "Împerechere",
        "sensors": "Senzori",
        "importExport": "Import / Export",
        "diagnostics": "Diagnosticare",
        "help": "Ajutor",
        "settings": "Setări"
      },
      "navSections": "Secțiunile RF Bridge",
      "startPairing": "Începe împerecherea",
      "refreshSensors": "Reîmprospătează senzorii",
      "exportSensors": "Exportă senzorii",
      "downloadDiagnostics": "Descarcă diagnosticarea",
      "openLiveView": "Deschide vizualizarea live",
      "notices": {
        "liveOpened": "Activitatea live a senzorilor a fost deschisă.",
        "liveEnabled": "Activitatea live a senzorilor a fost activată.",
        "livePaused": "Activitatea live a senzorilor a fost întreruptă.",
        "liveClosed": "Activitatea live a senzorilor a fost închisă.",
        "liveRefreshed": "Activitatea live a senzorilor a fost reîmprospătată.",
        "pairingStarted": "Fereastra de împerechere a început{{suffix}}.",
        "manualCreated": "Senzorul manual a fost creat ca {{sensorId}}.",
        "metadataUpdated": "Metadatele senzorului au fost actualizate.",
        "resetDone": "{{name}} a fost resetat în modul {{mode}}.",
        "codesUpdated": "Coduri actualizate.",
        "codesUpdatedResetRecommended": "Coduri actualizate. Se recomandă o resetare a învățării pentru modificări semnificative ale semnăturii.",
        "importFileLoaded": "Fișierul de import {{name}} a fost încărcat. Validează-l înainte de aplicare.",
        "invalidJson": "Fișierul selectat nu este JSON valid.",
        "chooseImportFile": "Alege mai întâi un fișier de import.",
        "importPreviewUpdated": "Previzualizarea importului a fost actualizată.",
        "importComplete": "Import finalizat. Adăugate: {{added}}, înlocuite: {{replaced}}, omise: {{skipped}}.",
        "noExistingSignatureMatch": "Nicio potrivire cu o semnătură existentă",
        "exactSignatureMatch": "Semnătura exactă există deja{{suffix}}",
        "overlappingSignatureMatch": "Există o semnătură suprapusă{{suffix}}",
        "onSensor": " la {{name}}",
        "anomalyUpdated": "Anomalie actualizată.",
        "anomaliesDismissed": "Anomaliile au fost respinse.",
        "guidedPairingSaved": "Împerecherea ghidată a salvat {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} a fost eliminat din RF Bridge. Îl puteți restaura mai târziu.",
        "resetLearningTitle": "Resetează învățarea",
        "resetLearningAndOverrideTitle": "Resetează învățarea și șterge suprascrierea",
        "resetLearningMessage": "Aceasta păstrează proprietatea și tipul utilizatorului, dar șterge starea învățată de rulare.",
        "resetLearningAndOverrideMessage": "Aceasta păstrează proprietatea, dar șterge starea învățată de rulare și suprascrierea tipului utilizatorului.",
        "deleteSensorTitle": "Șterge senzorul",
        "deleteSensorMessage": "Ștergi {{name}}? Aceasta elimină senzorul împerecheat și modelul lui învățat.",
        "editCodesTitle": "Editează codurile împerecheate",
        "editCodesMessage": "Schimbarea codurilor împerecheate poate strica recunoașterea, poate invalida comportamentul învățat și poate necesita o resetare a învățării.",
        "editCodesAcknowledge": "Înțeleg că aceasta poate strica recunoașterea",
        "fullReplaceTitle": "Import cu înlocuire completă",
        "fullReplaceMessage": "Aceasta va înlocui setul curent de senzori cu senzorii importați.",
        "replaceAll": "Înlocuiește tot",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Senzori curenți: {{count}}",
        "currentSensors_one": "Senzori curenți: {{count}}",
        "currentSensors_few": "Senzori curenți: {{count}}",
        "incomingSensors": "Senzori primiți: {{count}}",
        "incomingSensors_one": "Senzori primiți: {{count}}",
        "incomingSensors_few": "Senzori primiți: {{count}}",
        "replaceConflictsTitle": "Înlocuiește senzorii în conflict",
        "replaceConflictsMessage": "Aceasta poate suprascrie senzori existenți ale căror semnături se suprapun cu importul.",
        "applyImport": "Aplică importul",
        "sensorId": "ID senzor: {{id}}",
        "type": "Tip: {{type}}",
        "signature": "Semnătură: {{signature}}",
        "currentSignature": "Semnătura curentă: {{signature}}",
        "typeToContinue": "Tastează {{value}} pentru a continua",
        "lifecycleDone": "Acțiunea de ciclu de viață al senzorului RF a fost finalizată: {{action}}.",
        "lifecycleForget": "Uită suprimarea",
        "lifecycleIrreversibleMessage": "Această acțiune nu poate restaura automat configurația RF anterioară.",
        "lifecyclePreviewFailed": "Previzualizarea ciclului de viață RF Bridge a eșuat",
        "lifecyclePurge": "Șterge definitiv configurația",
        "lifecycleRestore": "Restaurează dezactivat",
        "lifecycleRestoreMessage": "Înregistrările RUBISE derivate vor fi recreate fără autoritate de declanșare.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Rezumatul sistemului",
        "systemSummaryDescription": "Inventarul curent RF Bridge și acoperirea recunoașterii.",
        "pairedSensors": "Senzori împerecheați",
        "manualOverrides": "Suprascrieri manuale",
        "sensorsWithWarnings": "Senzori cu avertismente",
        "pairingStatus": "Starea împerecherii",
        "pairingStatusDescription": "Starea curentă a împerecherii și cel mai recent rezultat.",
        "pairingIdle": "Împerechere inactivă",
        "recentActivitySnapshot": "Instantaneu al activității recente",
        "recentActivityDescription": "Cei mai recent văzuți senzori, de la ultima reîmprospătare.",
        "noRecentActivity": "Niciun instantaneu al activității recente",
        "liveViewHint": "Folosește Senzori > Vizualizare live pentru a monitoriza activitatea senzorilor în timp real.",
        "sensorHealth": "Sănătatea senzorilor / avertismente",
        "sensorHealthDescription": "Deschide grupurile de avertismente și senzorii care necesită verificare.",
        "diagnosticsHint": "Detaliile avansate despre anomalii și învățare sunt disponibile în Diagnosticare.",
        "quickActions": {
          "title": "Acțiuni rapide",
          "description": "Acțiuni uzuale de întreținere RF Bridge.",
          "pair": {
            "title": "Împerechează un senzor",
            "description": "Deschide fereastra de împerechere și învață un senzor RF nou."
          },
          "sensors": {
            "title": "Verifică senzorii",
            "description": "Caută, inspectează și gestionează senzorii RF împerecheați."
          },
          "importExport": {
            "title": "Copie de rezervă sau restaurare",
            "description": "Exportă senzorii RF împerecheați sau validează un fișier de import."
          },
          "diagnostics": {
            "title": "Diagnosticare",
            "description": "Verifică avertismentele și descarcă diagnosticarea RF Bridge."
          }
        },
        "quickActionsDescription": "Acțiuni uzuale de întreținere RF Bridge.",
        "remaining": "{{seconds}} s rămase",
        "status": {
          "title": "Starea RF Bridge",
          "description": "Inventarul curent RF Bridge și acoperirea recunoașterii."
        },
        "runtime": "Mediu de rulare",
        "recentActivityCount": "Activitate recentă",
        "warnings": {
          "title": "Avertismente"
        },
        "recentActivity": {
          "title": "Instantaneu al activității recente",
          "description": "Cei mai recent văzuți senzori, de la ultima reîmprospătare.",
          "emptyTitle": "Niciun instantaneu al activității recente",
          "emptyDescription": "Folosește Senzori > Vizualizare live pentru a monitoriza activitatea senzorilor în timp real."
        },
        "noWarnings": "Niciun avertisment pentru senzorii RF Bridge.",
        "warningGroups": {
          "mappingPending": "Deschis/închis încă necunoscut",
          "modeBlocked": "Blocat de mod",
          "suppressed": "Suprimat",
          "needsReview": "Necesită verificare",
          "noTriggerAnchor": "Fără ancoră de declanșare",
          "anomaly": "Anomalie",
          "override": "Suprascriere",
          "sliceEmpty": "Felie goală",
          "codeEvidence": "Dovezi de cod"
        }
      },
      "live": {
        "title": "Activitate live a senzorilor",
        "description": "Declanșările senzorilor în timp real, cât timp acest panou este deschis.",
        "emptyTitle": "Încă nu există activitate live a senzorilor",
        "emptyDescription": "Declanșează un senzor cât timp acest panou este deschis, ca să vezi activitatea apărând aici."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Descarcă senzorii împerecheați curenți sau un instantaneu de diagnosticare.",
        "exportSensors": "Exportă senzorii",
        "downloadDiagnostics": "Descarcă diagnosticarea",
        "importTitle": "Import",
        "importDescription": "Selectează un fișier JSON cu senzori și validează-l înainte de aplicare.",
        "chooseJson": "Alege JSON-ul cu senzori",
        "validateImport": "Validează importul",
        "previewTitle": "Previzualizare / aplicare",
        "previewDescription": "Verifică modificările primite și alege cum să le aplici.",
        "safe": "Sigure",
        "duplicates": "Duplicate",
        "conflicts": "Conflicte",
        "addSafe": "Adaugă cele sigure",
        "replaceConflicts": "Înlocuiește conflictele",
        "fullReplace": "Înlocuire completă",
        "fullReplaceWarning": "Înlocuirea completă elimină și înlocuiește senzorii existenți.",
        "applyImport": "Aplică importul",
        "noPreviewTitle": "Încă nu există previzualizare a importului",
        "noPreviewDescription": "Alege un fișier și validează-l pentru a previzualiza modificările.",
        "table": {
          "nameId": "Nume / ID",
          "type": "Tip",
          "action": "Acțiune",
          "reason": "Motiv"
        },
        "backup": {
          "title": "Copie de rezervă",
          "description": "Exportă senzorii RF împerecheați sau descarcă un instantaneu de diagnosticare."
        },
        "restore": {
          "title": "Restaurare",
          "description": "Alege un fișier JSON cu senzori și validează-l înainte de a aplica modificările."
        },
        "noPreview": "Încă nu există previzualizare a importului."
      },
      "diagnostics": {
        "emptyTitle": "Nicio diagnosticare încărcată",
        "emptyDescription": "Folosește reîmprospătarea sau descărcarea pentru a încărca cel mai recent instantaneu de diagnosticare.",
        "snapshotSummary": "Rezumatul instantaneului",
        "snapshotDescription": "Totaluri ale mediului Home Assistant și ale instantaneului RF Bridge.",
        "generated": "Generat",
        "haVersion": "Versiune HA",
        "python": "Python",
        "timeZone": "Fus orar",
        "totalSensors": "Total senzori",
        "uniqueCodes": "Coduri RF unice",
        "dominantCodes": {
          "title": "Coduri RF dominante"
        },
        "sensorSummary": "Rezumatul diagnosticării senzorilor",
        "sensorSummaryDescription": "Senzori împerecheați cu grupurile curente de avertismente.",
        "anomalies": "Anomalii",
        "codeEvidence": "Dovezi de cod",
        "sliceEmpty": "Felie goală",
        "downloadTitle": "Descărcare / diagnosticare brută",
        "downloadDescription": "Descarcă instantaneul sau inspectează payload-ul brut al diagnosticării.",
        "downloadJson": "Descarcă JSON-ul diagnosticării",
        "rawJson": "JSON brut al diagnosticării",
        "snapshot": {
          "title": "Rezumatul instantaneului"
        },
        "warnings": {
          "title": "Avertismentele senzorilor"
        },
        "dominantCodesDescription": "Cele mai frecvent observate coduri RF din instantaneul curent de diagnosticare.",
        "noDominantCodes": "Niciun cod RF dominant în acest instantaneu.",
        "showingTopCodes": "Se afișează codurile RF de top.",
        "anomalyReview": {
          "title": "Verificarea anomaliilor",
          "description": "Verifică codurile RF care par legate de senzorii împerecheați, dar nu sunt coduri de declanșare de încredere.",
          "empty": "Nicio anomalie RF nerezolvată.",
          "unresolved": "Nerezolvate",
          "associated": "Asociate",
          "dismissed": "Respinse",
          "doesNotTrigger": "Nu declanșează alarma",
          "associateNonTriggering": "Asociază ca fără declanșare",
          "dismiss": "Respinge",
          "restore": "Restaurează",
          "unassociate": "Anulează asocierea",
          "markAsBattery": "Marchează ca baterie",
          "markAsTamper": "Marchează ca sabotaj",
          "autoEvidenceNote": "Dovezile automate marchează doar posibile coduri însoțitoare sau de stare. Un tip de sabotaj sau de stare trebuie confirmat manual sau prin dovezi explicite ale dispozitivului. RF Bridge nu poate detecta bateria descărcată.",
          "seenInLastActivations": "Observat în {{count}} din ultimele {{total}} activări acceptate",
          "seenInLastActivations_one": "Observat în {{count}} din ultimele {{total}} activări acceptate",
          "seenInLastActivations_few": "Observat în {{count}} din ultimele {{total}} activări acceptate"
        }
      },
      "detail": {
        "selectTitle": "Selectează un senzor",
        "selectDescription": "Alege un senzor din listă pentru a-l inspecta aici.",
        "summary": "Rezumat",
        "summaryDescription": "Gestionează identitatea senzorului și metadatele suprascrierii.",
        "name": "Nume",
        "nameHelp": "Numele afișat în panou",
        "userTypeOverride": "Suprascrierea tipului utilizatorului",
        "userTypeOverrideHelp": "Suprascriere manuală opțională. Lasă nesetat pentru a păstra comportamentul dedus.",
        "useInferredType": "Folosește tipul dedus",
        "sensorId": "ID senzor",
        "effectiveType": "Tip efectiv",
        "userType": "Tipul utilizatorului",
        "inherited": "Moștenit",
        "inferredType": "Tip dedus",
        "managedZone": "Zonă gestionată",
        "managedOrigin": "Origine gestionată",
        "confidence": "Încredere",
        "created": "Creat",
        "saveChanges": "Salvează modificările",
        "resetChanges": "Resetează modificările",
        "alarmRouting": "Direcționarea alarmei",
        "alarmRoutingDescription": "Cum este evaluat în prezent acest senzor de fluxul alarmei.",
        "alarmState": "Starea alarmei",
        "currentArmMode": "Modul de armare curent",
        "triggerPathNow": "Calea de declanșare acum",
        "blockReason": "Motivul blocării",
        "noTriggerContext": "Niciun context activ de declanșare",
        "blocked": "Blocat",
        "notBlocked": "Neblocat",
        "recognition": "Recunoaștere",
        "recognitionDescription": "Autoritatea curentă de declanșare și sănătatea recunoașterii.",
        "recognitionMode": "Modul de recunoaștere",
        "triggerGate": "Poarta de declanșare",
        "totalAttempts": "Total încercări",
        "recognizedBursts": "Rafale recunoscute",
        "suppressionRatio": "Raportul de suprimare",
        "lastSuppressedReason": "Ultimul motiv de suprimare",
        "triggerCapableCodes": "Coduri capabile de declanșare",
        "triggerCapableHelp": "Coduri cărora li se permite să declanșeze acest senzor",
        "associatedOnlyCodes": "Coduri doar asociate",
        "associatedOnlyHelp": "Coduri deținute care nu sunt ancore inițiale de declanșare",
        "stateLearning": "Învățarea stării",
        "stateLearningDescription": "Compartimentele stării ușii, semantica și dovezile de tranziție.",
        "stateKind": "Tipul stării",
        "learningStatus": "Starea învățării",
        "semanticMapping": "Maparea semantică",
        "mappingReady": "Mapare pregătită",
        "mappingSource": "Sursa mapării",
        "transitions": "Tranziții",
        "longIdleResolutions": "Rezolvări după inactivitate lungă",
        "bucketA": "Semnal A",
        "bucketAHelp": "Compartimentul curent al stării A",
        "bucketB": "Semnal B",
        "bucketBHelp": "Compartimentul curent al stării B",
        "seedBucketA": "Valori inițiale compartiment A",
        "seedBucketAHelp": "Valori inițiale de împerechere pentru partea A",
        "seedBucketB": "Valori inițiale compartiment B",
        "seedBucketBHelp": "Valori inițiale de împerechere pentru partea B",
        "noStateTitle": "Niciun model persistent de stare",
        "noStateDescription": "Acest senzor nu expune în prezent un model persistent de stare.",
        "diagnosticsSummary": "Rezumatul diagnosticării",
        "diagnosticsSummaryDescription": "Un rezumat simplu al semnalelor de rulare mai profunde. Detaliile complete se află în Diagnosticare.",
        "anomaliesDetected": "Anomalii detectate",
        "recognitionSuppressions": "Suprimări ale recunoașterii",
        "sliceEmptyCount": "Număr de felii goale",
        "advancedDiagnostics": "Diagnosticare avansată",
        "availableInDiagnostics": "Disponibilă în Diagnosticare",
        "viewDiagnostics": "Vezi diagnosticarea",
        "codes": "Coduri",
        "codesDescription": "Grupuri de coduri de proprietate și de declanșare, doar în citire.",
        "primarySignatureCodes": "Coduri principale / de semnătură",
        "primarySignatureHelp": "Ancore principale de proprietate",
        "baseline": "Referință",
        "baselineHelp": "Coduri de referință deținute",
        "triggerCapable": "Capabile de declanșare",
        "triggerCapableInitialHelp": "Ancore inițiale de declanșare",
        "secondaryAssociated": "Secundare / asociate",
        "secondaryAssociatedHelp": "Coduri deținute care nu declanșează",
        "editPairedCodes": "Editează codurile împerecheate",
        "actionsDescription": "Operațiuni de întreținere sigure, sensibile și periculoase.",
        "safe": "Sigure",
        "sensitive": "Sensibile",
        "dangerous": "Periculoase",
        "saveNameType": "Salvează numele/tipul",
        "resetLearning": "Resetează învățarea",
        "resetLearningAndOverride": "Resetează învățarea și șterge suprascrierea",
        "deleteSensor": "Șterge senzorul",
        "openClosedOverride": "Suprascriere deschis / închis",
        "needsBothSides": "Necesită mai întâi ambele părți A și B ale ușii",
        "mappingConfidence": "Încredere {{confidence}} - {{reason}}",
        "unmapped": "nemapat",
        "swap": "Inversează",
        "automatic": "Automat",
        "lastSeen": "Văzut ultima dată",
        "primaryCodes": "Coduri principale",
        "secondaryCodes": "Coduri secundare",
        "acceptedValues": "Valori acceptate"
      },
      "codeList": {
        "none": "Niciunul",
        "codes": "Coduri",
        "copied": "{{title}} a fost copiat"
      },
      "signature": {
        "title": "Editează codurile împerecheate",
        "warning": "Modificările semnăturii pot strica recunoașterea, pot invalida comportamentul învățat și pot necesita apoi o resetare a învățării.",
        "currentSignature": "Semnătura curentă",
        "currentBaseline": "Referința curentă",
        "currentTriggerCodes": "Codurile curente capabile de declanșare",
        "proposedSignature": "Semnătura propusă",
        "added": "Adăugate",
        "removed": "Eliminate",
        "validation": "Validare",
        "valid": "Semnătura pare validă",
        "invalid": "Semnătura nu poate fi goală",
        "likelyConflicts": "Conflicte probabile",
        "exact": "exact",
        "overlap": "suprapunere",
        "acknowledge": "Înțeleg că aceasta poate strica recunoașterea",
        "typeUpdate": "Tastează UPDATE pentru a continua",
        "saveCodes": "Salvează codurile",
        "discardConfirm": "Renunți la modificările nesalvate ale semnăturii?"
      },
      "time": {
        "never": "Niciodată",
        "none": "Niciunul",
        "noRecentActivity": "Nicio activitate recentă",
        "justNow": "Chiar acum",
        "secondsAgo": "acum {{count}} s",
        "secondsAgo_one": "acum {{count}} s",
        "secondsAgo_few": "acum {{count}} s",
        "minutesAgo": "acum {{count}} min",
        "minutesAgo_one": "acum {{count}} min",
        "minutesAgo_few": "acum {{count}} min",
        "hoursAgo": "acum {{count}} h",
        "hoursAgo_one": "acum {{count}} h",
        "hoursAgo_few": "acum {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Deschis/închis încă necunoscut",
          "description": "Acest senzor mai necesită verificare înainte ca RUBISE să-i poată clasifica complet activitatea RF.",
          "effect": "Senzorul poate fi recunoscut, dar unele comportamente pot să nu fie încă de încredere.",
          "recommendedAction": "Deschide Senzorii și verifică maparea senzorului."
        },
        "modeBlocked": {
          "label": "Blocat de mod",
          "description": "Acest senzor are activitate blocată pentru unul sau mai multe moduri de alarmă.",
          "effect": "Activitatea poate fi ignorată în modurile în care senzorului nu i se permite să declanșeze.",
          "recommendedAction": "Verifică setările de mod ale senzorului și atribuirile de zonă."
        },
        "suppressed": {
          "label": "Suprimat",
          "description": "Acest senzor are activitate suprimată în prezent de regulile de siguranță RF Bridge.",
          "effect": "Activitatea suprimată nu va fi promovată ca declanșator de încredere.",
          "recommendedAction": "Deschide Diagnosticarea și verifică activitatea RF recentă înainte de a modifica comportamentul."
        },
        "needsReview": {
          "label": "Necesită verificare",
          "description": "Acest senzor are un comportament învățat sau metadate care ar trebui verificate.",
          "effect": "RUBISE poate continua să funcționeze, dar senzorul poate să nu fie clasificat optim.",
          "recommendedAction": "Deschide Senzorii și confirmă tipul, camera și comportamentul de declanșare ale senzorului."
        },
        "noTriggerAnchor": {
          "label": "Fără ancoră de declanșare",
          "description": "RUBISE nu a identificat un cod RF de încredere, capabil de declanșare, pentru acest senzor.",
          "effect": "Este posibil ca senzorul să nu poată declanșa alarma până când este învățat un cod fiabil.",
          "recommendedAction": "Declanșează senzorul normal sau împerechează-l din nou, pentru ca RUBISE să poată învăța codul corect."
        },
        "common": {
          "whatItMeans": "Ce înseamnă:",
          "effect": "Efect:",
          "recommendedAction": "Ce să faci:"
        },
        "anomaly": {
          "label": "Anomalie",
          "description": "Acest senzor emite coduri RF care nu se potrivesc cu comportamentul lui învățat normal.",
          "effect": "Unele coduri pot reprezenta sabotaj, restabilire, stare sau semnale specifice dispozitivului.",
          "recommendedAction": "Verifică Diagnosticarea și decide dacă codurile suplimentare ar trebui să rămână doar asociate sau să fie promovate după dovezi repetate."
        },
        "override": {
          "label": "Suprascriere",
          "description": "Acest senzor are setări manuale care suprascriu comportamentul învățat al RF Bridge.",
          "effect": "Alegerile manuale au prioritate față de învățarea automată.",
          "recommendedAction": "Verifică senzorul dacă suprascrierea nu mai este necesară."
        },
        "sliceEmpty": {
          "label": "Felie goală",
          "description": "RUBISE nu a putut deduce o felie utilă de activare din activitatea RF recentă.",
          "effect": "Învățarea și diagnosticarea pot avea mai puține dovezi pentru acest senzor.",
          "recommendedAction": "Declanșează din nou senzorul și verifică Diagnosticarea dacă avertismentul persistă."
        },
        "codeEvidence": {
          "label": "Dovezi de cod",
          "description": "Acest senzor are dovezi de cod RF care nu sunt încă suficient de puternice pentru o promovare automată.",
          "effect": "RUBISE va păstra codul în regim prudent până când activitatea repetată îi confirmă rolul.",
          "recommendedAction": "Folosește senzorul normal și verifică dacă codul ar trebui să rămână doar asociat."
        }
      },
      "status": {
        "idle": "Inactiv",
        "success": "Succes",
        "failed": "Eșuat",
        "duplicate": "Duplicat",
        "latestOutcome": "Ultimul rezultat al împerecherii",
        "warning": "Avertisment",
        "review": "Necesită verificare",
        "confirm": "Confirmă"
      },
      "warningFilters": {
        "override": "Suprascriere",
        "mapping_pending": "Deschis/închis încă necunoscut",
        "suppressed": "Suprimat",
        "mode_blocked": "Blocat de mod",
        "unresolved": "Nerezolvat",
        "no_trigger_anchor": "Fără ancoră de declanșare",
        "anomaly": "Anomalie",
        "needs_review": "Necesită verificare",
        "slice_empty": "Felie goală",
        "code_evidence": "Dovezi de cod"
      },
      "sort": {
        "name": "Nume",
        "activity": "Activitate",
        "type": "Tip",
        "created": "Creat"
      },
      "sensors": {
        "description": "Caută, filtrează și inspectează senzorii împerecheați.",
        "searchPlaceholder": "Caută după nume, id sau coduri",
        "type": "Tip",
        "warning": "Avertisment",
        "sort": "Sortare",
        "liveViewOpen": "Vizualizarea live este deschisă",
        "resetFilters": "Resetează filtrele",
        "filtersActive": "Filtre active",
        "clearFilters": "Șterge filtrele",
        "activeSearch": "Căutare: {{value}}",
        "activeType": "Tip: {{value}}",
        "activeWarning": "Avertisment: {{value}}",
        "noMatch": "Niciun senzor nu corespunde filtrelor curente",
        "noMatchDescription": "Încearcă să ștergi căutarea sau filtrele de avertisment.",
        "backToSensors": "Înapoi la senzori",
        "empty": {
          "title": "Încă nu există senzori RF împerecheați",
          "description": "Începe împerecherea pentru a învăța un nou senzor RF de ușă, PIR, telecomandă sau necunoscut."
        },
        "details": {
          "triggerCapableCodes": "Coduri capabile de declanșare",
          "triggerCapableDescription": "Coduri de încredere pentru a activa acest senzor RF.",
          "associatedCodes": "Coduri asociate care nu declanșează",
          "associatedDescription": "Coduri legate de acest senzor, precum sabotaj, supraveghere, stare sau semnale secundare necunoscute. Acestea nu declanșează alarma.",
          "unresolvedAnomalies": "Anomalii nerezolvate",
          "noAssociatedCodes": "Niciun cod asociat care să nu declanșeze.",
          "noUnresolvedAnomalies": "Nicio anomalie nerezolvată."
        },
        "lifecycleRemovedTitle": "Senzori RF eliminați",
        "lifecycleRemovedBody": "RF Bridge păstrează aceste înregistrări pentru a le putea restaura în siguranță. Senzorii restaurați rămân dezactivați.",
        "lifecycleSuppressedTitle": "Semnături RF suprimate",
        "lifecycleSuppressedBody": "Uită o semnătură suprimată pentru ca același dispozitiv RF să poată fi împerecheat din nou."
      },
      "pairing": {
        "control": "Controlul împerecherii",
        "controlDescription": "Pornește o fereastră de împerechere și monitorizează starea ei curentă.",
        "window": "Fereastra de împerechere",
        "windowHelp": "Implicit este {{defaultSeconds}} s. Poți alege o fereastră per sesiune între {{minSeconds}} s și {{maxSeconds}} s.",
        "finalizing": "Se finalizează - se acceptă rafale târzii timp de {{seconds}} s",
        "active": "Împerechere activă - au mai rămas {{remaining}} s dintr-o fereastră de {{window}} s",
        "notRunYet": "Încă nu a fost rulată nicio împerechere.",
        "manualAdd": "Adăugare manuală a senzorului",
        "manualAddDescription": "Alternativă doar avansată, pentru a adăuga un senzor direct din coduri cunoscute.",
        "optionalDisplayName": "Nume afișat (opțional)",
        "typeOverride": "Suprascrierea tipului",
        "unknownUnset": "Necunoscut / nesetat",
        "signatureCodes": "Coduri de semnătură",
        "signaturePlaceholder": "Un cod pe linie sau separate prin virgulă",
        "signatureHelp": "Adaugă doar codurile de semnătură deținute. ID-ul senzorului este generat automat.",
        "result": "Rezultatul împerecherii",
        "resultDescription": "Ultimul rezultat al împerecherii și grupurile de coduri deținute.",
        "diagnostics": "Diagnosticarea împerecherii",
        "diagnosticsDescription": "Selecția câștigătorului și rezumatul profilului de împerechere.",
        "summaryMode": "Mod",
        "summaryWinnerReject": "Câștigător / respins",
        "summaryCoverage": "Acoperire",
        "summaryMargin": "Marjă",
        "stateAnchorPrimaryCodes": "Coduri principale ancoră de stare",
        "familyAuxiliaryCodes": "Coduri auxiliare ale familiei",
        "companionOnlyCodes": "Coduri doar însoțitoare",
        "rawPairingProfile": "Profil brut de împerechere",
        "lastCreated": "Ultima împerechere a creat {{sensor}}",
        "lastDuplicate": "Ultima împerechere s-a potrivit cu un senzor existent.",
        "lastFailed": "Ultima împerechere a eșuat: {{reason}}",
        "pairedWithAuxiliary": "Împerecheat cu coduri auxiliare",
        "pairedAsDoorFamilySensor": "Împerecheat ca senzor din familia ușilor",
        "pairedAsSimpleSensor": "Împerecheat ca senzor simplu",
        "matchedExistingSensor": "S-a potrivit cu senzorul existent {{sensor}}",
        "failedGeneric": "Împerecherea a eșuat.",
        "openSensor": "Deschide senzorul",
        "openExistingSensor": "Deschide senzorul existent",
        "pairAnother": "Împerechează altul",
        "openDiagnostics": "Deschide diagnosticarea",
        "title": "Împerechează senzor RF",
        "description": "Deschide o fereastră temporară de învățare și declanșează un senzor RF.",
        "disabled": "Împerecherea este indisponibilă cât timp RF Bridge este dezactivat.",
        "status": {
          "idle": "Inactiv",
          "listening": "Ascultă",
          "success": "Succes",
          "failed": "Eșuat",
          "duplicate": "Duplicat"
        },
        "profile": {
          "title": "Ce împerechezi?",
          "auto": {
            "label": "Detectare automată / inteligentă",
            "description": "RUBISE analizează activitatea RF și decide automat cel mai bun model de senzor. Este implicit și funcționează bine pentru majoritatea senzorilor."
          },
          "doorContact": {
            "label": "Senzor de ușă / contact",
            "description": "Folosește pentru senzori deschis/închis, precum uși, ferestre, porți, sertare sau senzori de contact. RUBISE va cere dovezi pentru ambele stări înainte de a-l salva ca senzor de ușă de încredere."
          },
          "pirMotion": {
            "label": "Senzor PIR / de mișcare",
            "description": "Folosește pentru senzori de mișcare. RUBISE se așteaptă la activări repetate de tip mișcare, fără stări persistente deschis/închis."
          },
          "remoteOther": {
            "label": "Telecomandă / Buton / Altele",
            "description": "Folosește pentru telecomenzi, butoane de panică, sonerii, senzori cu acțiune unică sau dispozitive RF necunoscute. RUBISE va evita să-l trateze ca pe un senzor de ușă/contact, dacă nu îl verifici ulterior."
          }
        },
        "instructions": {
          "auto": "Folosește logica automată de împerechere existentă. Cea mai potrivită când nu ești sigur sau când senzorul are un comportament RF neobișnuit.",
          "doorContact": "Pentru senzorii de ușă/contact, parcurge 3 cicluri complete de deschidere/închidere în timpul împerecherii. Așteaptă 2–3 secunde între mișcări, pentru ca RUBISE să separe clar stările.\n\nExemplu:\nDeschide -> așteaptă 2-3 s -> Închide -> așteaptă 2-3 s -> Deschide -> așteaptă 2-3 s -> Închide -> așteaptă 2-3 s -> Deschide -> așteaptă 2-3 s -> Închide\n\nNu împerechea un senzor de ușă cu o singură mișcare. RUBISE are nevoie de ambele stări pentru a-l folosi în siguranță ca senzor de ușă/contact.",
          "pirMotion": "Declanșează senzorul de mișcare de mai multe ori în timpul împerecherii. Așteaptă câteva secunde între declanșări dacă senzorul are o pauză de reactivare.",
          "remoteOther": "Folosește pentru telecomenzi, butoane, sonerii, butoane de panică sau dispozitive RF care nu reprezintă o stare persistentă deschis/închis."
        },
        "lastNeedsReview": "Ultima împerechere necesită verificare: {{reason}}",
        "confirm": {
          "title": "A fost găsit un senzor RF nou",
          "detectedType": "Tip detectat",
          "expectedProfile": "Profil așteptat",
          "triggerCapableCodes": "Coduri capabile de declanșare",
          "nonTriggeringCodes": "Coduri doar asociate / care nu declanșează",
          "stateMapping": "Maparea stărilor deschis/închis",
          "warnings": "Avertismente"
        },
        "review": {
          "title": "Împerecherea necesită verificare"
        },
        "validation": {
          "autoMode": "Modul automat a păstrat comportamentul existent al împerecherii.",
          "guidedConfirmRequired": "Verifică senzorul RF detectat înainte de a-l salva.",
          "doorTwoStateConfirmed": "Împerecherea ușii/contactului a găsit dovezi de încredere pentru ambele stări.",
          "pirStatelessTriggerConfirmed": "Împerecherea de tip mișcare a găsit dovezi fiabile de declanșare.",
          "remoteStatelessTriggerConfirmed": "Împerecherea telecomenzii/butonului a găsit dovezi fiabile de declanșare.",
          "doorMissingSecondState": "Împerecherea ușii este incompletă. RUBISE a detectat o singură stare fiabilă a ușii, așa că nu l-a salvat ca senzor de ușă/contact de încredere.",
          "doorSemanticMappingAmbiguous": "Maparea stărilor ușii este ambiguă. Confirmă părțile deschis/închis înainte de a avea încredere în el ca senzor de ușă/contact.",
          "doorSecondSideOnlyAnomaly": "A doua parte a ușii a apărut doar ca anomalie sau ca dovadă care nu declanșează.",
          "doorNoTriggerAnchor": "Împerecherea ușii nu a găsit un cod ancoră capabil de declanșare.",
          "pirLooksTwoState": "Pare mai degrabă un senzor de ușă/contact decât un senzor de mișcare PIR.",
          "pirNoReliableTrigger": "Împerecherea PIR nu a găsit un cod de declanșare fiabil.",
          "remoteLooksTwoState": "Pare mai degrabă un senzor de ușă/contact decât o telecomandă/un buton.",
          "ownerConflict": "Împerecherea a găsit coduri care par să aparțină altui senzor.",
          "duplicateSensor": "Împerecherea s-a potrivit cu un senzor existent.",
          "notEnoughEvidence": "Împerecherea nu a colectat suficiente dovezi RF fiabile."
        },
        "actions": {
          "tryAgain": "Încearcă din nou împerecherea",
          "saveAsUnknown": "Salvează ca senzor necunoscut / fără stare",
          "saveForReview": "Salvează doar pentru verificare",
          "confirmSave": "Confirmă salvarea",
          "saveAsPirAnyway": "Salvează oricum ca PIR",
          "saveAsRemoteAnyway": "Salvează oricum ca telecomandă/buton"
        },
        "lastPendingConfirmation": "Ultima împerechere este pregătită pentru confirmare: {{reason}}",
        "sharedCodesWarning": "Folosite și de un alt senzor: {{codes}}. Aceste coduri nu declanșează niciodată acest senzor.",
        "openSettings": "Deschide setările RF",
        "signalsHeard": "Semnale auzite: {{count}}",
        "failure": {
          "noSignal": "RUBISE nu a auzit niciun semnal. Verifică dacă modulul RF este online, apropie senzorul și încearcă din nou.",
          "tooFew": "RUBISE nu a auzit destule semnale clare. Declanșează senzorul de 3 sau 4 ori, la câteva secunde distanță, și încearcă din nou."
        },
        "doorNow": {
          "question": "Ușa este deschisă sau închisă chiar acum?",
          "help": "Astfel RUBISE știe ce semnal înseamnă deschis, iar închiderea ușii nu va părea niciodată o deschidere.",
          "notSure": "Nu știu sigur",
          "savedOpen": "Salvat: ușa este deschisă.",
          "savedClosed": "Salvat: ușa este închisă."
        }
      },
      "actions": {
        "startPairing": "Începe împerecherea",
        "openSensors": "Deschide senzorii",
        "openImportExport": "Deschide import / export",
        "openDiagnostics": "Deschide diagnosticarea",
        "openLiveView": "Deschide vizualizarea live",
        "openSystemSettings": "Deschide setările RF Bridge",
        "openDiagnosticsFiltered": "Deschide Diagnosticarea",
        "openSensorsFiltered": "Deschide Senzorii",
        "openSensor": "Deschide senzorul",
        "dismissAllAnomalies": "Respinge toate anomaliile",
        "openSettings": "Deschide setările"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Expune senzorii binari RF Bridge",
          "description": "Creează entități binary_sensor Home Assistant pentru senzorii RF Bridge integrați. Dezactivează dacă vrei ca RUBISE să gestioneze senzorii RF doar intern.",
          "warningDuplicateAvoidance": "Senzorii RF Bridge rămân gestionați în fila RF Bridge, oricum. Dezactivează expunerea pentru a evita rândurile duplicat binary_sensor din Home Assistant."
        },
        "title": "Setări RF Bridge",
        "status": {
          "title": "Starea mediului de rulare",
          "description": "Stare doar în citire pentru mediul integrat, emiterea evenimentelor externe de compatibilitate, senzorii împerecheați și rafalele păstrate."
        },
        "pairing": {
          "title": "Împerechere și păstrare",
          "description": "Ajustează fereastra de învățare, perioada de siguranță pentru rafale târzii și capacitatea rafalelor de diagnosticare."
        },
        "runtime": {
          "title": "Mediu de rulare și integrări externe",
          "description": "Controlează intrarea integrată, emiterea evenimentelor externe de compatibilitate și entitățile Home Assistant opționale."
        },
        "description": "Configurează intrarea RF integrată, emiterea evenimentelor externe de compatibilitate, ferestrele de împerechere și capacitatea păstrată de diagnosticare."
      },
      "disabled": {
        "title": "RF Bridge este dezactivat",
        "description": "Senzorii RF salvați și diagnosticarea rămân disponibili. Împerecherea și ingestia live cer activarea mediului RF Bridge integrat."
      },
      "codeKinds": {
        "batteryLow": "Baterie descărcată",
        "tamper": "Sabotaj",
        "supervision": "Supraveghere",
        "status": "Cod de stare",
        "unknownSecondary": "Cod secundar necunoscut",
        "other": "Alt cod",
        "associated": "Cod asociat",
        "trigger": "Cod de declanșare",
        "unknownCompanion": "Cod însoțitor necunoscut",
        "possibleCompanion": "Posibil cod însoțitor",
        "possibleStatusCompanion": "Posibil cod de stare / însoțitor",
        "possibleBatteryStatusCompanion": "Posibil însoțitor de baterie/stare",
        "possibleTamperStatusCompanion": "Posibil însoțitor de sabotaj/stare"
      },
      "help": {
        "actions": {
          "openSensors": "Deschide Senzorii",
          "openDiagnostics": "Deschide Diagnosticarea",
          "openSystem": "Deschide setările Sistem",
          "openImportExport": "Deschide Import / Export",
          "openPairing": "Deschide Împerecherea"
        },
        "registry": {
          "services": "Serviciile RF Bridge",
          "sensorTypes": "Tipuri de senzori RF gestionați",
          "warningCategories": "Categorii de avertismente de diagnosticare",
          "compatibilityEvents": "Evenimente opționale de compatibilitate",
          "anomalyActions": "Acțiuni disponibile pentru verificarea anomaliilor",
          "pairingProfiles": "Profiluri de împerechere acceptate de această versiune"
        },
        "sections": {
          "setup": {
            "title": "Configurarea inițială",
            "points": {
              "1": "Conectează și validează receptorul sau puntea ESPHome în Home Assistant.",
              "2": "Activează RF Bridge integrat în setările Sistem.",
              "3": "Alege dacă evenimentele autonome de compatibilitate trebuie consumate în timpul migrării.",
              "4": "Evită rularea unor fluxuri autoritare duplicate care ingerează același cadru de două ori.",
              "5": "Deschide Diagnosticarea și confirmă că observațiile sosesc înainte de a începe împerecherea."
            },
            "summary": "Activează un singur mediu de rulare autoritar și verifică o recepție RF curată.",
            "intro": "Începe cu recepția hardware, apoi activează managerul integrat și abia după aceea împerechează senzorii de alarmă."
          },
          "pairing": {
            "title": "Ghid de împerechere",
            "points": {
              "1": "Contact de ușă: începe cu ușa închisă, pornește împerecherea Contact de ușă, apoi deschide și închide ușa de mai multe ori.",
              "2": "PIR: lasă-l să se stabilizeze, pornește împerecherea Mișcare PIR, apoi creează mai multe activări distincte de mișcare.",
              "3": "Telecomandă: pornește împerecherea Telecomandă / Altele și apasă doar butonul dorit, în mod repetat.",
              "4": "Verifică codurile principale de declanșare și dovezile secundare/de stare înainte de a confirma.",
              "5": "O semnătură duplicat este respinsă, deoarece o identitate RF nu poate aparține în siguranță a două înregistrări.",
              "6": "Dacă captura este zgomotoasă sau ambiguă, anulează și repetă, în loc să forțezi o asociere."
            },
            "summary": "Captează acțiuni fizice deliberate și repetate, într-o fereastră de împerechere limitată.",
            "intro": "Împerechează câte un dispozitiv pe rând, într-un mediu RF liniștit, și folosește profilul potrivit."
          },
          "anomalies": {
            "title": "Verificarea anomaliilor",
            "points": {
              "1": "Asociază doar dovezi de sabotaj, supraveghere sau stare pe care le înțelegi bine.",
              "2": "Respingerea ascunde o anomalie verificată; nu face codul capabil de declanșare.",
              "3": "Anulează asocierea unui cod când dovezi ulterioare arată că nu aparține senzorului.",
              "4": "Repetă testarea controlată după orice modificare a modelului."
            },
            "intro": "Anomaliile sunt observații care nu se potrivesc încă cu încredere în modelul învățat.",
            "summary": "Clasifică sau respinge dovezile fără a le promova accidental la declanșator de alarmă."
          },
          "troubleshooting": {
            "title": "Depanare",
            "summary": "Localizează defecțiunile verificând, în ordine, transportul, proprietatea, învățarea și politica.",
            "points": {
              "1": "Nicio activitate: verifică alimentarea receptorului, jurnalele, frecvența, suportul pentru protocol, antena și configurația de ingestie.",
              "2": "Împerecherea nu găsește nimic: apropie-te, crește numărul de repetări deliberate și redu traficul RF din apropiere.",
              "3": "Duplicat respins: găsește proprietarul existent, în loc să creezi o a doua înregistrare.",
              "4": "Recunoscut, dar fără alarmă: verifică autoritatea de declanșare, starea activată a senzorului, zona, modul și starea curentă a alarmei.",
              "5": "Stare deschis/închis greșită: repetă un test direcțional curat și verifică dovezile de mapare.",
              "6": "Prea multe anomalii: verifică zgomotul receptorului și amplasarea hardware-ului înainte de a clasifica manual codurile."
            },
            "intro": "Începe de la receptor și avansează prin flux, în loc să schimbi mai multe setări deodată."
          },
          "esphome": {
            "title": "Relația cu ESPHome",
            "points": {
              "1": "Folosește serviciul documentat de ingestie RF al RUBISE sau puntea de evenimente acceptată.",
              "2": "Păstrează secretele în configurația ESPHome/Home Assistant, niciodată în diagnosticarea sau exporturile RF.",
              "3": "Validează YAML-ul ESPHome generat înainte de flash și testează recepția înainte de a activa zonele de alarmă."
            },
            "summary": "ESPHome poate transporta observațiile RF; RUBISE rămâne autoritatea de recunoaștere.",
            "intro": "Un receptor ESPHome poate expune datele captate către Home Assistant și RUBISE, fără a deține deciziile alarmei."
          },
          "what": {
            "title": "Ce face RF Bridge",
            "summary": "Conectează senzori obișnuiți de 433 MHz la fluxul gestionat de alarmă al RUBISE.",
            "points": {
              "1": "Folosește-l pentru contacte de ușă compatibile, senzori de mișcare PIR, telecomenzi și dispozitive RF unidirecționale similare.",
              "2": "RF este adesea neautentificat și unidirecțional. Tratează-l ca pe o intrare de alarmă, nu ca pe o dovadă de identitate.",
              "3": "RF Bridge nu înlocuiește utilizatorii, zonele, modurile, Managerul de senzori sau mașina de stări a alarmei."
            },
            "intro": "RF Bridge integrat primește observații radio, grupează rafalele, recunoaște dispozitivele împerecheate și emite activitate normalizată a senzorilor."
          },
          "sensorManagement": {
            "title": "Gestionarea senzorilor RF",
            "points": {
              "1": "O înregistrare de senzor RF împerecheat stochează metadate de recunoaștere și de învățare.",
              "2": "O înregistrare din Managerul de senzori controlează numele, tipul, starea activată, zona și comportamentul alarmei.",
              "3": "Un binary_sensor Home Assistant opțional este o proiecție de comoditate, nu sursa de adevăr RF.",
              "4": "Ștergerea sau dezactivarea unui strat nu înseamnă că toate celelalte straturi au fost eliminate."
            },
            "summary": "Cunoaște diferența dintre înregistrările RF împerecheate, senzorii gestionați și entitățile HA.",
            "intro": "Registrul RF Bridge deține identitatea radio; Managerul de senzori deține configurația orientată spre alarmă."
          },
          "edgeCases": {
            "title": "Cazuri limită importante",
            "points": {
              "1": "O singură acțiune fizică creează de obicei multe cadre duplicat; suprimarea rafalelor este de așteptat.",
              "2": "Cadrele de baterie sau de supraveghere pot sosi fără nicio acțiune a utilizatorului.",
              "3": "Un cadru de închidere pierdut poate lăsa starea proiectată a contactului învechită până la următoarea observație.",
              "4": "Două dispozitive cu identificatori suprapuși nu trebuie să primească proprietăți în conflict.",
              "5": "Bruiajul, retransmisia, interferențele sau o baterie descărcată pot împiedica o recepție fiabilă."
            },
            "intro": "Dispozitivele RF simple au limitări reale pe care configurația nu le poate elimina complet.",
            "summary": "Pregătește-te pentru cadre duplicat, mesaje de baterie, interferențe și incertitudinea stării într-un sistem unidirecțional."
          },
          "security": {
            "title": "Securitate și confidențialitate",
            "points": {
              "1": "Nu folosi o telecomandă sau un senzor RF drept unic factor de identitate pentru o autorizare sensibilă de dezarmare.",
              "2": "Folosește PIN, tag sau alte credențiale gestionate prin fluxul normal de autorizare al RUBISE.",
              "3": "Nu publica niciodată coduri RF brute, credențiale, PIN-uri sau semnături ale locuinței în capturi de ecran sau în jurnale publice.",
              "4": "Limitează expunerea evenimentelor de compatibilitate și protejează Home Assistant, MQTT, ESPHome și accesul la rețea.",
              "5": "Păstrează o copie de rezervă testată și verifică activitatea RF neobișnuită înainte de a avea încredere în mapări noi."
            },
            "intro": "Majoritatea senzorilor ieftini de 433 MHz nu oferă autentificare sau confidențialitate puternice.",
            "summary": "Tratează RF ca pe o intrare observabilă și retransmisibilă și ține dovezile sensibile departe de interfața de rutină."
          },
          "frequency": {
            "title": "Compatibilitate 433 MHz",
            "summary": "Frecvența singură nu garantează compatibilitatea protocolului.",
            "points": {
              "1": "Confirmă frecvența dispozitivului și reglementările radio locale înainte de a cumpăra hardware.",
              "2": "Produsele criptate, cu cod rulant, bidirecționale sau proprietare pot să nu poată fi învățate.",
              "3": "Raza de acțiune depinde de antene, pereți, interferențe, baterii și amplasarea receptorului."
            },
            "intro": "Un receptor trebuie să accepte modulația și protocolul produse de senzorul fizic."
          },
          "zonesModes": {
            "title": "Zone și moduri armate",
            "points": {
              "1": "Atribuie senzorul gestionat zonei dorite după împerechere.",
              "2": "Include sau exclude în mod deliberat acea zonă în fiecare mod armat.",
              "3": "Folosește activitatea live și un test controlat de armare pentru a verifica traseul complet."
            },
            "summary": "Recunoașterea are loc prima; politica curentă a alarmei decide consecința.",
            "intro": "O activare RF validă poate fi blocată intenționat de configurația zonei și a modului."
          },
          "architecture": {
            "title": "Cum ajung datele la RUBISE",
            "intro": "RUBISE separă transportul radio de recunoaștere și de autorizarea alarmei.",
            "points": {
              "1": "Un receptor captează un cadru, iar o integrare de încredere transmite mai departe o observație normalizată.",
              "2": "RF Bridge grupează cadrele repetate în rafale și le potrivește cu un senzor împerecheat deținut.",
              "3": "Un eveniment recunoscut intră în Managerul de senzori, unde se aplică politica zonei și a modului.",
              "4": "Cadrele RF brute nu trebuie să apeleze direct tranzițiile alarmei și nici să ocolească fluxul senzorilor gestionați."
            },
            "summary": "De la receptor la ESPHome sau la integrare, apoi recunoaștere, Managerul de senzori și logica alarmei."
          },
          "testing": {
            "title": "Listă de verificare pentru testare sigură",
            "points": {
              "1": "Ține alarma dezarmată și confirmă că receptorul vede dispozitivul fizic.",
              "2": "Împerechează un dispozitiv și verifică numele, tipul și proprietatea semnăturii lui.",
              "3": "Folosește activitatea live pentru a testa fiecare stare sau activare de mișcare dorită.",
              "4": "Confirmă că traficul însoțitor/de stare nu este marcat ca fiind capabil de declanșare.",
              "5": "Atribuie zona corectă și verifică includerea în modul armat dorit.",
              "6": "Rulează un test controlat de armare, având pregătită o metodă autorizată de dezarmare."
            },
            "intro": "O captură radio reușită, singură, nu este un test de alarmă cap-coadă.",
            "summary": "Verifică recepția, recunoașterea, politica și comportamentul alarmei, câte un strat pe rând."
          },
          "diagnostics": {
            "title": "Diagnosticare și avertismente",
            "points": {
              "1": "„Deschis/închis încă necunoscut” și lipsa ancorei de declanșare indică o învățare incompletă.",
              "2": "Blocat de mod înseamnă că recunoașterea a reușit, dar politica alarmei a împiedicat o declanșare.",
              "3": "Suprimat indică de obicei o rafală duplicat sau trafic însoțitor care nu declanșează.",
              "4": "Necesită verificare, anomalie și dovezile codurilor cer o interpretare umană deliberată.",
              "5": "Descarcă diagnosticarea pentru asistență, dar tratează fișierul ca metadate sensibile ale locuinței."
            },
            "summary": "Citește dovezile, suprimările și blocajele de politică fără a expune semnalele brute ale locuinței.",
            "intro": "Diagnosticarea explică calitatea recunoașterii și motivul pentru care o observație a devenit sau nu o activare."
          },
          "sensorBehavior": {
            "title": "Comportamentul senzorului și învățarea",
            "points": {
              "1": "Codurile principale identifică dovezile de activare învățate în timpul împerecherii deliberate.",
              "2": "Codurile secundare pot reprezenta baterie, sabotaj, supraveghere, stare sau trafic însoțitor necunoscut.",
              "3": "Învățarea se îmbunătățește cu observații reale repetate și curate.",
              "4": "Resetează învățarea doar când dovezile sunt învechite sau când o schimbare deliberată de hardware o cere."
            },
            "summary": "Observațiile repetate separă dovezile de declanșare de traficul de baterie, sabotaj și supraveghere.",
            "intro": "Mulți senzori RF transmit mai multe coduri înrudite; nu orice cod deținut ar trebui să activeze alarma."
          },
          "doorMapping": {
            "title": "Maparea ușă deschisă și închisă",
            "summary": "Starea ușii are nevoie de dovezi direcționale de încredere.",
            "points": {
              "1": "Folosește cicluri deliberate de deschidere și închidere în timpul împerecherii și evită mutarea altor dispozitive RF.",
              "2": "„Deschis/închis încă necunoscut” înseamnă că RUBISE recunoaște senzorul, dar nu știe ce semnal înseamnă deschis.",
              "3": "Nu forța manual o mapare de stare dintr-o singură observație.",
              "4": "Testează ambele tranziții în activitatea live înainte de a te baza pe istoricul deschis/închis."
            },
            "intro": "Un contact împerecheat poate fi recunoscut înainte ca RUBISE să știe cu încredere ce observație înseamnă deschis sau închis."
          },
          "importExport": {
            "title": "Import, export și recuperare",
            "summary": "Validează modificările registrului înainte de a le aplica.",
            "points": {
              "1": "Exportă înainte de întreținerea semnificativă a registrului RF.",
              "2": "Validează un import și verifică semnăturile sigure, duplicate și conflictuale.",
              "3": "Add-safe este implicitul prudent; replace-conflicts și full-replace cer o verificare deliberată.",
              "4": "Importurile nu înlocuiesc un test fizic controlat după restaurare."
            },
            "intro": "Exporturile păstrează configurația senzorilor împerecheați pentru migrare și recuperare; importurile pot intra în conflict cu proprietatea curentă."
          },
          "binarySensors": {
            "title": "Senzori binari Home Assistant opționali",
            "points": {
              "1": "Aceste entități oglindesc starea RF gestionată și sunt opționale.",
              "2": "Dezactivarea lor nu dezactivează recunoașterea RF internă a RUBISE.",
              "3": "Nu readuce entitatea proiectată în RUBISE ca sursă duplicat de alarmă."
            },
            "intro": "RUBISE poate crea entități binary_sensor HA pentru senzorii RF integrați.",
            "summary": "Expune stările recunoscute pentru tablouri de bord și automatizări, fără a crea o a doua cale de alarmă."
          },
          "triggerAuthority": {
            "title": "Proprietate versus autoritate de declanșare",
            "points": {
              "1": "Împerecherea dovedește că unele coduri aparțin unei singure înregistrări de senzor RF.",
              "2": "Codurile capabile de declanșare sunt un subset mai restrâns, susținut de dovezi de activare.",
              "3": "Codurile însoțitoare care nu declanșează pot actualiza diagnosticarea fără a emite o activare.",
              "4": "Starea activată a senzorului, includerea în zonă, modul de armare, ocolirile și starea alarmei se aplică în continuare."
            },
            "summary": "Un cod recunoscut nu are automat voie să declanșeze.",
            "intro": "Asocierea nu acordă autoritate de declanșare. RUBISE cere dovezi explicite învățate de declanșare și politica normală a alarmei."
          },
          "compatibility": {
            "title": "Evenimente externe de compatibilitate",
            "summary": "Publică activitatea RF integrată validată pentru automatizări și alte integrări.",
            "points": {
              "1": "Activează emiterea doar când o automatizare sau o integrare de încredere are nevoie de contractul public de evenimente.",
              "2": "Numele evenimentelor rămân stabile: rf_bridge_burst, rf_bridge_frame, sensor, battery și rezultatele împerecherii.",
              "3": "Fiecare eveniment emis poartă marcaje de origine integrată și câmpuri normalizate.",
              "4": "Tratează valorile RF și identificatorii senzorilor ca telemetrie privată a locuinței."
            },
            "intro": "Evenimentele externe de compatibilitate sunt evenimente opționale, doar de ieșire. RUBISE nu tratează niciodată evenimentele rf_bridge_* declanșate extern ca intrare RF."
          },
          "advanced": {
            "title": "Mod avansat și referință de servicii",
            "points": {
              "1": "Folosește serviciile pentru ingestie controlată, împerechere, export/import, anunțul de pornire și resetarea învățării.",
              "2": "Apelurile de serviciu continuă să valideze payload-urile și trec prin managerul RF Bridge.",
              "3": "Evită editarea manuală a semnăturilor, dacă nu ai captat și verificat comportamentul fizic."
            },
            "summary": "Folosește instrumentele de nivel scăzut doar când fluxul ghidat obișnuit nu este suficient.",
            "intro": "Modul avansat dezvăluie controale de dovezi și de întreținere; nu relaxează regulile de siguranță ale alarmei."
          }
        },
        "backToOverview": "Înapoi la prezentare generală",
        "context": {
          "what": {
            "title": "Ești nou în RF Bridge?",
            "description": "Parcurge arhitectura, configurarea inițială și limitele de siguranță înainte de împerechere."
          },
          "openGuide": "Deschide ghidul asociat",
          "diagnostics": {
            "title": "Transformă avertismentele în acțiuni sigure",
            "description": "Folosește dovezile și verificarea anomaliilor fără a promova coduri RF nesigure."
          },
          "pairing": {
            "title": "Împerechează printr-o secvență deliberată de test",
            "description": "Vezi pașii de împerechere specifici fiecărui senzor, capturile așteptate și tratarea duplicatelor."
          },
          "sensorManagement": {
            "title": "Înțelege proprietatea și autoritatea de declanșare",
            "description": "Află cum diferă înregistrările împerecheate, senzorii gestionați, zonele, modurile și entitățile HA opționale."
          },
          "importExport": {
            "title": "Fă copii de rezervă fără a importa conflicte nesigure",
            "description": "Verifică validarea, strategiile de îmbinare și ce conține un export RF."
          },
          "settings": {
            "title": "Configurează mediul de rulare integrat",
            "description": "Activează procesarea RF, evenimentele de compatibilitate, entitățile Home Assistant și păstrarea împerecherilor din această vizualizare dedicată de setări."
          }
        },
        "safetyTitle": "Limita de securitate",
        "snapshot": {
          "paired": "Senzori RF împerecheați",
          "binarySensors": "Senzori binari HA",
          "runtime": "Mediu de rulare integrat",
          "bursts": "Rafale de diagnosticare stocate",
          "externalEvents": "Compatibilitate cu evenimentele autonome",
          "compatEvents": "Emiterea evenimentelor legacy"
        },
        "loading": "Se încarcă ghidul RF Bridge...",
        "jumpLabel": "Sari la secțiunea de ajutor RF Bridge",
        "title": "Ghid de configurare și siguranță RF Bridge",
        "snapshotTitle": "Instantaneul instalației curente",
        "loadFailed": "Vizualizarea Ajutor nu a putut fi încărcată.",
        "snapshotUnavailableHelp": "Ghidul rămâne disponibil. Metadatele de rulare nu au putut fi încărcate și nu a fost modificat niciun comportament RF.",
        "snapshotDescription": "Numărători și comutatoare sigure pentru confidențialitate din registrul RF Bridge curent. Codurile RF brute nu sunt afișate niciodată aici.",
        "failureIsolation": "Împerecherea, recunoașterea și funcționarea alarmei RF Bridge nu sunt afectate. Reîncearcă ghidul sau continuă să folosești celelalte file.",
        "description": "Află cum ajung dispozitivele de 433 MHz la RUBISE, cum împerechezi senzorii în siguranță, cum interpretezi diagnosticarea și cum testezi fără a slăbi protecțiile alarmei.",
        "safetySummary": "Cadrele RF brute nu trebuie să ocolească managerul de împerechere și recunoaștere al RF Bridge. Împerecherea identifică proprietarul; verificările obișnuite ale Managerului de senzori, ale zonei, ale modului și ale alarmei decid în continuare dacă un eveniment poate declanșa.",
        "snapshotUnavailable": "Instantaneul live RF Bridge este indisponibil",
        "eventsOutputOnly": "Aceste evenimente sunt doar de ieșire. RUBISE nu reacționează la evenimentele rf_bridge_* declanșate de alte sisteme.",
        "eventField": "Câmp",
        "eventFieldType": "Tip",
        "eventFieldRequired": "Obligatoriu"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Unul dintre aceste coduri RF aparține deja altui senzor, deci nu a fost salvat. Deschide acel senzor sau împerechează din nou."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "Constructor YAML",
      "devices": "Dispozitive gestionate",
      "managedDevices": "Dispozitive ESPHome gestionate",
      "discoveryResults": "Rezultatele descoperirii",
      "relay": "Releu",
      "stateChecker": "Verificator de stare",
      "alarmPanel": "Panou de alarmă",
      "manager": {
        "intro": "Adaugă dispozitive ESPHome deja conectate la Home Assistant, atribuie-le rolul RUBISE Home Alarm și inspectează serviciile specifice rolului, generate pentru ele.",
        "discoveryHint": "Descoperirea este opțională. Dispozitivele detectate nu sunt niciodată gestionate până nu le adaugi.",
        "discovering": "Se descoperă...",
        "discover": "Descoperă ESPHome",
        "reloadBridge": "Reîncarcă puntea",
        "addManually": "Adaugă manual",
        "noManagedDevices": "Încă nu există dispozitive ESPHome gestionate. Folosește descoperirea sau adaugă un dispozitiv manual.",
        "discoveryIntro": "Dispozitivele ESPHome sunt detectate din registrele de dispozitive/entități ale Home Assistant. Deducerea rolului este prudentă; verifică sau suprascrie rolul înainte de salvare.",
        "noDiscoveryResults": "Nu au fost găsite dispozitive ESPHome. Poți totuși adăuga un dispozitiv manual, folosind prefixul nodului/serviciului ESPHome.",
        "availableEntities": "Entități disponibile",
        "alreadyManaged": "Deja gestionat",
        "addDevice": "Adaugă dispozitiv ESPHome gestionat",
        "editDevice": "Editează dispozitivul ESPHome gestionat",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnosticare",
            "refresh": "Reîmprospătează starea",
            "openBuilder": "Deschide constructorul de firmware",
            "openStage2": "Deschide firmware-ul Etapei 2",
            "reviewUnprotected": "Verifică modul neprotejat"
          },
          "permission": {
            "enabled": "Activat",
            "disabled": "Dezactivat",
            "unknown": "Neverificat"
          },
          "registration": {
            "ready": "Înregistrat",
            "unknown": "Neverificat",
            "pending": "Înregistrare în așteptare"
          },
          "labels": {
            "readinessReason": "Pregătire",
            "actionRegistration": "Acțiuni necesare",
            "haPermission": "Permisiunea de acțiune HA",
            "lastManifest": "Ultimul manifest de firmware"
          },
          "stage": "etapa {{stage}}",
          "grow": {
            "ready": "Inițializat",
            "unknown": "Neverificat",
            "failed": "Inițializarea a eșuat"
          },
          "methods": {
            "unknown": "Neraportat",
            "enhanced_github": "Sporită GitHub",
            "native_two_flash": "Nativă, două flash-uri",
            "unprotected_native": "Nativă neprotejată",
            "enhanced_local_copy": "Sporită, copie locală"
          },
          "notObserved": "Neobservat",
          "readiness": {
            "unknown": "Pregătire necunoscută"
          },
          "refreshing": "Se reîmprospătează starea amprentelor…",
          "statusRefreshed": "Pregătirea amprentelor a fost reîmprospătată.",
          "title": "Securitatea și pregătirea amprentelor",
          "openingBuilder": "Se deschide definiția firmware legată…",
          "statusRefreshFailed": "Pregătirea amprentelor nu a putut fi reîmprospătată.",
          "builderUnavailable": "Nicio definiție exactă din Constructorul YAML nu este legată de acest cititor.",
          "help": "ESPHome Manager deține firmware-ul și securitatea fizică a modulului. Managerul de credențiale deține asocierile utilizatorilor și înrolarea."
        },
        "modern": {
          "notLinked": "Nelegat",
          "relayTransport": {
            "healthy": "Sănătos",
            "disconnected": "Deconectat",
            "unknown": "Nicio sondare observată",
            "transport_unconfirmed": "Transport neconfirmat",
            "application_error": "Ruta Home Alarm este indisponibilă"
          },
          "groups": {
            "credential_reader": "Cititoare de credențiale",
            "relay": "Relee",
            "alarm_panel": "Panouri de alarmă",
            "other": "Alte dispozitive",
            "state_checker": "Verificatoare de stare"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Indisponibil",
            "waiting": "Se așteaptă"
          },
          "actions": {
            "details": "Detalii",
            "copy": "Copiază",
            "testReader": "Testează cititorul",
            "more": "Mai multe acțiuni",
            "toggle": "Activează sau dezactivează {{name}}"
          },
          "sections": {
            "removed": "Dispozitive eliminate",
            "suppressed": "Descoperiri suprimate"
          },
          "discovery": {
            "reachable": "Accesibil",
            "unknownRole": "Rol necunoscut",
            "prefixConflict": "Conflict de prefix",
            "noLiveEntities": "Nicio entitate live",
            "addressConflict": "Conflict de adresă HA",
            "resolveFirst": "Rezolvă mai întâi în HA",
            "cleanupCandidate": "Candidat la curățare în HA",
            "identityChanged": "Identitatea nodului s-a schimbat",
            "conflictHelp": "RUBISE nu îl va reasocia automat. Rezolvă mai întâi intrarea ESPHome aflată în conflict din Home Assistant."
          },
          "drawer": {
            "overview": "Prezentare generală",
            "diagnostics": "Diagnosticare",
            "entities": "Entități",
            "services": "Servicii",
            "navigation": "Detaliile dispozitivului"
          },
          "labels": {
            "role": "Rol",
            "state": "Stare",
            "origin": "Origine",
            "availability": "Disponibilitate",
            "entities": "Entități",
            "services": "Servicii",
            "node": "Nod ESPHome",
            "lastEvent": "Ultimul eveniment",
            "lastProbe": "Ultima sondare",
            "haDevice": "Dispozitiv Home Assistant",
            "capabilities": "Capabilități",
            "profile": "Profilul rolului",
            "probeResult": "Rezultatul sondării",
            "readerChannel": "Canalul cititorului",
            "relayTransport": "Transportul releului",
            "credentialClass": "Clasa credențialei",
            "inputs": "Intrări de credențiale",
            "lastActivity": "Ultima activitate sigură",
            "lastProbeSuccess": "Ultima sondare reușită",
            "bootAnnouncement": "Anunțul de pornire",
            "transport": "Transportul Native API",
            "synchronization": "Sincronizarea stării",
            "pendingReboot": "Motivul repornirii în așteptare",
            "recoveryLevel": "Nivelul de reluare după eșec"
          },
          "manual": "Manual",
          "deviceCountOne": "1 dispozitiv",
          "deviceCount": "{{count}} de dispozitive",
          "deviceCount_one": "{{count}} dispozitiv",
          "deviceCount_few": "{{count}} dispozitive",
          "unknownNode": "Nod necunoscut",
          "outgoingServices": "Home Assistant către ESPHome",
          "navigation": "Vizualizările ESPHome Manager",
          "incomingServices": "ESPHome către Home Alarm",
          "health": {
            "online": "Conectat la Home Assistant.",
            "fingerprintReady": "Cititorul de amprente este pregătit.",
            "disabled": "Dispozitivul este dezactivat în RUBISE.",
            "waiting": "Se așteaptă starea unei entități legate.",
            "fingerprintAction": "Securitatea amprentelor necesită atenție.",
            "firmwareAction": "Firmware-ul pentru amprente necesită atenție.",
            "unavailable": "Nicio entitate legată nu este disponibilă în prezent."
          },
          "subtitle": "{{count}} de dispozitive gestionate",
          "subtitle_one": "{{count}} dispozitiv gestionat",
          "subtitle_few": "{{count}} dispozitive gestionate",
          "copied": "Copiat în clipboard.",
          "sectionHelp": {
            "removed": "Exclus din descoperire.",
            "discovered": "Candidați găsiți în Home Assistant.",
            "suppressed": "Redescoperirea automată este blocată."
          },
          "entitySummary": "{{count}} de entități Home Assistant legate",
          "entitySummary_one": "{{count}} entitate Home Assistant legată",
          "entitySummary_few": "{{count}} entități Home Assistant legate",
          "notObserved": "Neobservat de la repornire",
          "noEntities": "Nu este legată nicio entitate Home Assistant.",
          "serviceCount": "{{incoming}} de intrare · {{outgoing}} de ieșire",
          "copyFailed": "Nu s-a putut copia în clipboard.",
          "noOutgoingServices": "Niciun serviciu de ieșire pentru acest rol.",
          "noIncomingServices": "Niciun serviciu de intrare pentru acest rol.",
          "noFingerprint": "Acest cititor nu anunță capabilitatea de amprente.",
          "noReaderDiagnostics": "Nu sunt disponibile diagnosticări specifice cititorului pentru acest rol de dispozitiv.",
          "bootAnnouncement": {
            "pending": "În așteptare",
            "received": "Primit"
          },
          "synchronization": {
            "pending": "În așteptare",
            "ready": "Pregătit",
            "unavailable": "Indisponibil",
            "unknown": "Neobservat"
          },
          "transportHealthySyncUnavailable": "Transport sănătos, sincronizarea stării este indisponibilă.",
          "form": {
            "role": "Rol",
            "chooseRole": "Alege rolul",
            "deviceLabel": "Eticheta dispozitivului",
            "haDeviceId": "ID dispozitiv HA",
            "noBuilderLink": "Fără legătură cu constructorul",
            "bridgeBehavior": "Comportamentul punții",
            "credentialReader": "Cititor de credențiale",
            "entityIds": "ID-uri de entități legate",
            "suggestedRole": "Rol sugerat: {{role}}.",
            "node": "Prefixul nodului / serviciului ESPHome",
            "builderModule": "Modul constructor YAML legat",
            "deviceLabelHelp": "Nume prietenos afișat doar în Home Alarm.",
            "roleRequired": "Alege un rol de dispozitiv gestionat înainte de salvare.",
            "nodeHelp": "Folosit pentru a construi nume de servicii precum node_alarm_state_update.",
            "roleHelp": "Controlează profilul generat al serviciilor de intrare și de ieșire.",
            "haDeviceIdHelp": "ID opțional al dispozitivului din registru. Descoperirea îl completează automat când este disponibil.",
            "entityIdsHelp": "Entități opționale, separate prin virgulă, folosite pentru context și pentru deducerea viitoare a capabilităților.",
            "builderModuleHelp": "Doar relație opțională. YAML-ul din constructor și gestionarea live a dispozitivului rămân independente.",
            "bridgeBehaviorHelp": "Serviciile ESPHome de intrare pentru armare și dezarmare folosesc calea normală de alarmă din Home Assistant, cu codul sau PIN-ul furnizat. Nu ocolesc niciodată verificările de PIN sau de blocare."
          },
          "purge": {
            "title": "Elimină definitiv {{name}}",
            "resetSecurity": "Resetează securitatea modulului",
            "keepSecurityHelp": "Fără această resetare, modulul rămâne blocat. RUBISE îi păstrează parola, astfel încât modulul poate fi adăugat din nou.",
            "deleteSlot": "Șterge un singur slot de șablon",
            "deleteAll": "Șterge toate șabloanele de amprente",
            "warning": "Șterge definitiv această configurație ESPHome. Credențialele de amprente ale acestei încarnări sunt revocate imediat. Curățarea hardware rulează acum, când este posibil, și rămâne în așteptare pentru dispozitivul exact retras, dacă este offline."
          },
          "confirm": {
            "restore": "Restaurezi {{name}}?",
            "rediscovery": "Permiți redescoperirea lui {{name}}?",
            "remove": "Elimini {{name}} din ESPHome Manager? Serviciile lui RUBISE și autoritatea derivată a credențialelor vor fi revocate, dar istoricul este păstrat, iar dispozitivul poate fi restaurat dezactivat."
          },
          "feedback": {
            "reloaded": "Puntea ESPHome a fost reîncărcată.",
            "purged": "Dispozitivul ESPHome gestionat a fost eliminat definitiv.",
            "enabled": "Dispozitivul a fost activat, iar puntea a fost reîncărcată.",
            "disabled": "Dispozitivul a fost dezactivat, iar puntea a fost reîncărcată.",
            "rediscoveryAllowed": "Redescoperirea automată este din nou permisă.",
            "saved": "Dispozitivul ESPHome gestionat a fost salvat, iar puntea a fost reîncărcată.",
            "discoveryFound": "Descoperirea a găsit {{count}} de candidați de dispozitive ESPHome.",
            "discoveryFound_one": "Descoperirea a găsit {{count}} candidat de dispozitiv ESPHome.",
            "discoveryFound_few": "Descoperirea a găsit {{count}} candidați de dispozitive ESPHome.",
            "excluded": "Dispozitivul ESPHome gestionat a fost exclus, iar puntea a fost reîncărcată.",
            "restored": "Dispozitivul ESPHome gestionat a fost restaurat în starea dezactivat.",
            "operationFailed": "Operațiunea ESPHome Manager nu s-a finalizat. Reîmprospătează starea dispozitivului înainte de a reîncerca.",
            "partialFailure": "Configurația a fost salvată, dar o operațiune ulterioară este încă în așteptare sau a eșuat. Verifică starea dispozitivului și reîncearcă."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Permisiunea de acțiune HA",
            "expectedFirmware": "Firmware așteptat",
            "observedFirmware": "Firmware observat",
            "connection": "Conexiunea rezolvată",
            "connectionEvidence": "Dovezile conexiunii",
            "lastIngressResult": "Rezultatul ultimei intrări",
            "actionRegistered": "Acțiune RF înregistrată",
            "lastIngress": "Ultima intrare RF acceptată",
            "ingressCounts": "Intrări primite / acceptate / respinse"
          },
          "actions": {
            "regenerateV3": "Generează firmware nou",
            "openBuilder": "Deschide constructorul de firmware al releului"
          },
          "health": {
            "applicationError": "Ciclul complet prin Native API funcționează, dar ruta RF integrată este indisponibilă.",
            "firmwareUpdateRequired": "Firmware-ul acestui dispozitiv este prea vechi pentru această versiune RUBISE, așa că nimic din ce trimite nu ajunge."
          }
        }
      },
      "help": {
        "title": "Ajutor",
        "required": "Obligatoriu",
        "optional": "Opțional",
        "sensitive": "Sensibil",
        "roles": {
          "alarm_panel": {
            "title": "Panou de alarmă",
            "description": "Un dispozitiv cu tastatură/afișaj, care primește actualizări live de stare și de politică și cere intenții de armare, dezarmare, credențiale, împerechere și urgență prin fluxul normal de securitate al RUBISE."
          },
          "title": "Roluri gestionate",
          "state_checker": {
            "title": "Verificator de stare",
            "description": "Un dispozitiv cu afișaj sau LED de stare, care primește actualizări despre starea alarmei, declanșare, senzori, împerechere și SOS. Home Assistant rămâne autoritatea."
          },
          "relay": {
            "title": "Punte receptor RF",
            "description": "Primește activitate brută sau normalizată a senzorilor RF și o transmite în RUBISE. Acest rol nu este un controler generic fizic de sirenă, stroboscop sau releu de ieșire."
          }
        },
        "copyExample": "Copiază exemplul",
        "builder": {
          "title": "Constructor YAML",
          "description": "Constructorul YAML creează o configurație de pornire acceptată și un contract de servicii pentru o placă, un afișaj și un rol RUBISE selectate.",
          "limit": "Nu este ESPHome Dashboard, compilatorul sau programatorul de flash. Validează YAML-ul generat în instalarea ta ESPHome, păstrează secretele în secretele ESPHome, compilează-l și testează hardware-ul real înainte de a te baza pe el.",
          "supportedRoles": "Roluri acceptate",
          "supportedBoards": "Presetări de plăci acceptate",
          "generatorVersion": "Versiunea contractului generatorului",
          "guideline": "Tratează YAML-ul generat ca pe un exemplu funcțional, nu ca pe singurul design acceptat. Valoarea ESPHome Manager stă în protocoalele lui: servicii bazate pe roluri prin Native API, descoperire după semnătura serviciilor, sincronizarea stării și a politicilor, verificări ale conexiunii și securitatea comenzilor RUBISE. YAML-ul adaptat sau scris de mână care implementează aceleași servicii este acceptat în același mod."
        },
        "copySuccess": "Exemplul a fost copiat.",
        "direction": {
          "deviceToRubise": "Dispozitiv către RUBISE",
          "rubiseToDevice": "RUBISE către dispozitiv"
        },
        "manager": {
          "title": "Dispozitive gestionate",
          "description": "Dispozitive gestionate leagă un nod ESPHome deja înregistrat în Home Assistant de un rol RUBISE. Rolul controlează ce servicii cu domeniul nodului înregistrează și apelează RUBISE.",
          "discovery": "Descoperirea doar propune candidați. Verifică prefixul nodului și rolul înainte de a adăuga un dispozitiv; deducerea rolului este intenționat prudentă. Reîncarcă puntea după ce modifici serviciile YAML personalizate."
        },
        "troubleshooting": {
          "title": "Depanare",
          "item2": "Nicio actualizare de stare: trimite status_ping, confirmă că dispozitivul este activat și online, apoi inspectează jurnalele ESPHome și Home Assistant.",
          "item3": "Comandă respinsă: citește command_result; verifică starea alarmei, disponibilitatea modului, politica PIN, permisiunile și blocarea.",
          "item1": "Servicii lipsă: verifică prefixul nodului, rolul, serviciile API generate, reîncărcarea punții și permisiunea de acțiune Home Assistant.",
          "item4": "Activitate RF ignorată: confirmă rolul de receptor RF și trimite fie cadre brute valide, fie un eveniment complet normalizat de senzor.",
          "item7": "Un exemplu din Ajutor este învechit: folosește lista exactă a serviciilor de rulare afișată aici și raportează versiunea schemei împreună cu diagnosticarea sigură.",
          "item6": "YAML-ul generat nu se mai validează: compară modificările versiunii ESPHome și regenerează, apoi rulează din nou validarea și compilarea ESPHome.",
          "item5": "Afișajul sau tastatura se comportă incorect: compară placa generată, afișajul, rotația, dimensiunile, pinii și setările matricei tactile/de taste cu hardware-ul real."
        },
        "openBuilder": "Deschide Constructorul YAML",
        "availableRoles": "Disponibil pentru rolurile",
        "limitations": {
          "title": "Limitări curente",
          "item1": "ESPHome Manager nu compilează, nu face flash, nu actualizează și nu recuperează firmware-ul ESPHome.",
          "item3": "Rolul de receptor RF nu oferă un contract generic de releu fizic de ieșire pentru alarmă.",
          "item2": "Descoperirea rolurilor și deducerea hardware-ului sunt sugestii, nu dovezi ale cablajului sau ale capabilităților.",
          "item4": "YAML-ul personalizat și componentele terților rămân în responsabilitatea administratorului și se pot schimba între versiunile ESPHome.",
          "item5": "Acceptarea unui serviciu confirmă că RUBISE a procesat o cerere; nu dovedește că un afișaj, un buzzer, un cititor sau un releu fizic a acționat corect.",
          "item6": "fingerprint_delete_all poate fi declarat de YAML-ul generat al Panoului de alarmă ca punct local de compatibilitate, dar RUBISE nu îl apelează în prezent prin contractul de rulare gestionat."
        },
        "testing": {
          "title": "Flux sigur de testare",
          "step1": "Păstrează o cale de recuperare funcțională și fă o copie de rezervă a YAML-ului instalat.",
          "step4": "Folosește status_ping și inspectează starea returnată înainte de a testa controalele.",
          "step2": "Validează și compilează înainte de flash; avertismentele nu sunt dovadă hardware.",
          "step3": "Confirmă Wi-Fi, Native API, criptarea, OTA și sincronizarea orei.",
          "step5": "Testează câte o acțiune autorizată pe rând, cât timp alarma este dezarmată și niciun incident nu este activ.",
          "step6": "Verifică command_result, Istoricul, comportamentul de blocare PIN, comportamentul la reconectare și intrările fizice pe dispozitivul real."
        },
        "filterRole": "Filtrează serviciile după rol",
        "serviceReference": {
          "title": "Referința completă a serviciilor",
          "description": "Serviciile au domeniul nodului ESPHome. Înlocuiește <NODE> cu prefixul de serviciu configurat. Serviciile dispozitiv-către-RUBISE sunt înregistrate de RUBISE; serviciile RUBISE-către-dispozitiv trebuie declarate în YAML-ul dispozitivului."
        },
        "filterDirection": "Filtrează serviciile după direcție",
        "pinPolicies": "Politici PIN pentru platforme externe",
        "copyError": "Exemplul nu a putut fi copiat.",
        "custom": {
          "title": "Modificarea YAML-ului generat sau personalizat",
          "warning": "Regenerează într-un fișier separat și compară modificările înainte de a înlocui YAML-ul instalat. Revalidează și recompilează după fiecare schimbare de versiune ESPHome, placă, framework, pin, componentă sau schemă de serviciu.",
          "description": "Ești încurajat să adaptezi YAML-ul generat sau să scrii unul propriu, pentru alte plăci, afișaje, tastaturi, configurații sau senzori suplimentari. Păstrează prefixul nodului, cheile serviciilor, numele și tipurile câmpurilor aliniate cu această referință de rulare: pe ele se bazează RUBISE. Păstrează sau reimplementează logica generată de recuperare și de protecție a amprentelor când îl rescrii."
        },
        "noFields": "Acest serviciu nu are câmpuri de payload.",
        "sync": {
          "title": "Sincronizarea stării, a politicii și a rezultatului",
          "authority": "Cererile de armare și dezarmare intră în calea normală de comandă RUBISE. Permisiunile PIN, blocarea, disponibilitatea modurilor, regulile stării declanșate și protecția globală a stării de armare sunt aplicate înainte ca dispozitivul să primească un rezultat al comenzii.",
          "description": "Un ping de stare al dispozitivului cere RUBISE să returneze starea curentă a alarmei și, pentru Panourile de alarmă, politica curentă de comandă/PIN. Actualizările Verificatorului de stare și ale Panoului de alarmă transportă instantanee din backend, în loc să creeze o a doua mașină de stări a alarmei."
        },
        "setup": {
          "step1": "Instalează ESPHome și adaugă integrarea ESPHome în Home Assistant.",
          "step4": "Validează și compilează YAML-ul în instalarea ta ESPHome înainte de a face flash dispozitivului.",
          "step2": "Creează un modul în Constructorul YAML, alege rolul și hardware-ul acceptat, apoi generează YAML-ul.",
          "step3": "Verifică substituțiile, pinii, cablajul afișajului, criptarea API, autentificarea OTA și secretele Wi-Fi.",
          "step7": "Reîncarcă puntea ESPHome și confirmă că serviciile așteptate, cu domeniul nodului, există în Instrumentele pentru dezvoltatori din Home Assistant.",
          "step5": "Adaugă dispozitivul în Home Assistant și activează Permite dispozitivului să efectueze acțiuni Home Assistant, când apelează serviciile RUBISE.",
          "step6": "Deschide Dispozitive gestionate, descoperă sau adaugă nodul, verifică prefixul serviciului și atribuie rolul potrivit.",
          "step8": "Testează mai întâi sincronizarea stării, apoi testează comenzile cu alarma dezarmată și cu o credențială autorizată normală.",
          "title": "Tutorial complet de configurare"
        },
        "contract": {
          "device_policy_sync": "Trimite unui Panou de alarmă cerințele curente de PIN și politica platformelor externe.",
          "state_sync": "Cere un instantaneu live al stării din backend; Panourile de alarmă primesc și sincronizarea politicii de comandă.",
          "intent_pipeline": "Direcționează intenția de tastatură, credențială, împerechere, SOS sau constrângere în fluxul RUBISE corespunzător.",
          "sensor_pipeline": "Direcționează cadrele RF brute valide sau activitatea normalizată a senzorilor prin fluxul potrivit de senzori RUBISE.",
          "device_feedback": "Returnează rezultatul comenzii din backend, pentru ca dispozitivul să poată afișa feedback de acceptat, respins, blocat sau eroare.",
          "event_or_state_update": "Trimite dispozitivului un eveniment sau un instantaneu de stare, cu autoritate din backend. Eșecul livrării nu modifică starea alarmei.",
          "pairing_event": "Publică un semnal de împerechere pentru fluxul de împerechere RUBISE configurat; nu creează direct un senzor de alarmă.",
          "command_result": "Rulează fluxul normal de comenzi al alarmei RUBISE și returnează, când este posibil, un rezultat structurat al comenzii către dispozitivul gestionat de origine."
        },
        "unavailable": "Ajutorul ESPHome este temporar indisponibil. Dispozitivele gestionate și Constructorul YAML rămân disponibile.",
        "nativeApiNotice": "Modulele ESPHome RUBISE folosesc Native API ESPHome din Home Assistant. MQTT nu este necesar pentru aceste contracte de servicii gestionate.",
        "description": "Configurează dispozitive ESPHome pentru RUBISE, înțelege fiecare rol gestionat și folosește referința completă a serviciilor Native API.",
        "acceptedValues": "Valori acceptate"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Clock SPI RC522 obligatoriu.",
          "mosiHelp": "Ieșirea controllerului către cititor.",
          "misoHelp": "Ieșirea cititorului către controller.",
          "resetHelp": "Opțional. IRQ se lasă în mod normal neconectat.",
          "csHelp": "Pinul RC522 marcat SDA este chip select SPI, nu SDA I²C.",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "Magistrala SPI RC522",
          "useBoardDefaults": "Folosește pinii SPI recomandați pentru această placă",
          "custom": "Mod SPI personalizat: Clock, MOSI și MISO trebuie selectați toți.",
          "resolved": "Rezolvat din placa selectată: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Această placă personalizată nu are valori SPI implicite cunoscute. Dezactivează valorile implicite ale plăcii și alege toți cei trei pini SPI."
        },
        "enable": "Activează cititorul RFID/NFC RC522",
        "powerWarning": "Alimentează RC522 doar la 3,3 V. Conectarea lui la 5 V poate deteriora cititorul.",
        "description": "RC522 necesită o magistrală SPI completă. Clock, MOSI și MISO provin implicit din profilul plăcii selectate."
      },
      "gpioPlanner": {
        "resolve": "Rezolvă conflictele / Reaplică recomandările",
        "planning": "Se planifică…",
        "auto": "Selectat automat",
        "removeButton": "Elimină butonul",
        "displayEnable": "Activează afișajul",
        "moveUp": "Mută butonul în sus",
        "hold3": "Apăsare lungă 3–5 secunde",
        "moveDown": "Mută butonul în jos",
        "risky": "Pini riscanți: {details}.",
        "custom": "Atribuire personalizată",
        "hold5": "Apăsare lungă 5–10 secunde",
        "ledEnable": "Activează LED-urile de stare",
        "addButton": "Adaugă buton fizic",
        "press": "Apăsare (sub 3 secunde)",
        "hold10": "Apăsare lungă de 10 secunde sau mai mult",
        "shared": "{source}; linie de magistrală {bus} partajată.",
        "unverified": "Pini de placă neverificați: {details}.",
        "applied": "A fost aplicat un plan GPIO fără conflicte.",
        "extendedTitle": "Folosesc o placă cu GPIO suplimentari",
        "displayHelp": "Dezactivează pentru panouri doar cu butoane, doar cu credențiale sau fără afișaj.",
        "ledHelp": "Dezactivează când panoul nu are un indicator de stare discret sau RGB.",
        "insufficient": "Modulele selectate au nevoie de mai multe GPIO; verifică atribuirile raportate.",
        "buttonLimit": "Până la opt butoane. Fiecare apăsare lungă finalizată rulează exact o acțiune de durată, la eliberare.",
        "capacity": "Nu a rămas niciun GPIO sigur pentru {roles}. Dezactivează un modul, redu dimensiunea tastaturii sau configurează mai jos o placă mai mare.",
        "extendedHelp": "Permite introducerea manuală GPIO0–GPIO99 în afara profilului ESP32 clasic selectat. Nu permite cablarea duplicat non-bus și nici atribuiri cunoscute ca fiind invalide electric."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Copiat",
          "copyYaml": "Copiază YAML-ul",
          "copyKey": "Copiază cheia",
          "download": "Descarcă",
          "title": "YAML generat",
          "downloadStageOne": "Descarcă Etapa 1",
          "downloadStageTwo": "Descarcă Etapa 2",
          "copyStageOne": "Copiază YAML-ul Etapei 1",
          "copyStageTwo": "Copiază YAML-ul Etapei 2",
          "stageOneTitle": "Etapa 1: schimbă parola modulului",
          "savedApiKey": "Cheia de criptare API salvată pentru acest YAML",
          "stageTwoTitle": "Etapa 2: reconectează-te cu noua parolă",
          "stageTwoLocked": "Confirmă finalizarea Etapei 1 pentru a afișa și activa Etapa 2.",
          "stageOneAck": "Am făcut flash Etapei 1 cu succes și am păstrat parola generată la îndemână.",
          "savedApiKeyHelp": "Această cheie este stocată cu acest modul din constructor și este refolosită când acest YAML este regenerat.",
          "stageTwoHelp": "Fă flash acestui fișier al doilea. Folosește aceeași parolă generată și nu încearcă o altă schimbare.",
          "stageOneHelp": "Fă flash acestui fișier primul. Se conectează cu parola curentă sau de fabrică și scrie noua parolă generată."
        },
        "localTo": "la",
        "consider": "De luat în calcul:",
        "meta": {
          "noManualFiles": "Fără fișiere manuale",
          "oneFlash": "1 flash de firmware",
          "passwordBinding": "Legare prin parolă",
          "twoFlashes": "2 flash-uri de firmware",
          "stockEsphome": "Componenta ESPHome standard",
          "manualCopy": "Copiere manuală a componentei",
          "offlineCompile": "Offline după copia locală",
          "noModuleIdentity": "Fără verificarea identității modulului",
          "firstCompileInternet": "Internet pentru prima compilare",
          "enhanced": "Legare prin parolă și adresă"
        },
        "default": "Implicit recomandat",
        "title": "Securitatea modulului de amprente",
        "methods": {
          "native": {
            "title": "Protecție nativă ESPHome cu două flash-uri",
            "risk": "Ambele flash-uri sunt necesare. Pierderea parolei generate sau omiterea Etapei 2 poate lăsa modulul inaccesibil.",
            "body": "Folosește ESPHome standard. Etapa 1 schimbă parola modulului; Etapa 2 se reconectează cu aceeași parolă și elimină instrucțiunea de schimbare a parolei."
          },
          "unprotected": {
            "title": "Mod nativ de compatibilitate neprotejat",
            "body": "Folosește funcționarea standard a amprentelor, pe sloturi, cu un singur flash și fără componentă externă.",
            "risk": "Succesul comunicării nu identifică modulul fizic original. Un înlocuitor compatibil, cu sloturi înrolate care se potrivesc, poate fi acceptat."
          },
          "github": {
            "title": "Protecție sporită dintr-o versiune GitHub fixată",
            "risk": "Prima compilare are nevoie de acces la GitHub. Versiunea este fixată și se schimbă doar când selectezi deliberat una mai nouă.",
            "body": "Lipește un singur YAML și fă flash o dată. ESPHome descarcă componenta autonomă de amprente a RUBISE dintr-o versiune imuabilă. După conectare, RUBISE configurează și verifică o parolă aleatorie și adresa modulului."
          },
          "local": {
            "title": "Protecție sporită dintr-o copie locală a componentei",
            "risk": "Trebuie să păstrezi copia locală completă și să o actualizezi manual când selectezi un protocol mai nou al componentei.",
            "body": "Folosește aceeași componentă sporită, fără dependență de o compilare online, după ce copiezi manual cele cinci fișiere ale componentei în folderul components din ESPHome."
          }
        },
        "localFiles": "Destinația trebuie să conțină exact:",
        "localIntro": "Copiază versiunea doar cu componenta sau copiază",
        "nativeWarning": "Finalizează Etapa 1 înainte de Etapa 2. Ambele fișiere generate folosesc aceeași parolă. Păstrează-o în siguranță; RUBISE nu o afișează niciodată în diagnosticare."
      },
      "builder": {
        "addModule": "Adaugă modul/dispozitiv",
        "addModuleHeading": "Adaugă modul ESPHome",
        "cancel": "Anulează",
        "close": "Închide",
        "configureRc522": "Configurează RC522",
        "copied": "Copiat!",
        "copySecrets": "Copiază secrets.yaml",
        "currentGenerator": "Generatorul curent",
        "definitionValid": "Definiție validă",
        "definitionValidWarnings": "Definiție validă, cu avertismente",
        "delete": "Șterge",
        "deleteConfirm": "Ștergi {{name}}?",
        "downloadSecrets": "Descarcă secrets.yaml",
        "duplicate": "Duplică",
        "edit": "Editează",
        "editModule": "Editează modulul ESPHome",
        "empty": "Încă nu există module hardware. Adaugă un modul Releu, Verificator de stare, Panou de alarmă sau Cititor de credențiale pentru a genera primul YAML ESPHome.",
        "expandedHint": "Vizualizare extinsă a previzualizării curente a cablajului.",
        "generate": "Generează",
        "generatedSecrets": "secrets.yaml generat",
        "generatedSecretsHelp": "Acest fișier conține valorile în clar ale numelor de secrete la care face referire YAML-ul principal. Pune aceste intrări în secrets.yaml din ESPHome sau îmbină-le într-un fișier existent.",
        "intro": "Construiește YAML-ul hardware Home Alarm din definițiile salvate ale modulelor. Generarea pentru Releu, Verificator de stare, Panou de alarmă și Cititor de credențiale folosește acest flux comun al constructorului.",
        "moduleDeleted": "Modulul a fost șters.",
        "moduleLabel": "Eticheta modulului",
        "moduleLabelHelp": "Numele salvat al constructorului, afișat în acest panou; el stabilește și valorile implicite pentru numele prietenos, slug și numele secretelor.",
        "moduleType": "Tipul modulului",
        "moduleTypeHelp": "Alege rolul hardware. Releul, Verificatorul de stare, Panoul de alarmă și Cititorul de credențiale refolosesc același flux al constructorului, dar expun doar controalele potrivite.",
        "needsConfiguration": "Necesită configurare",
        "noYamlUntilValid": "Nu se afișează niciun YAML până când validarea nu trece. Compilarea ESPHome are loc în continuare în afara Home Assistant.",
        "notValidated": "Nevalidat",
        "save": "Salvează",
        "saving": "Se salvează…",
        "scaffold": "Schelet",
        "scaffoldOnly": "Generarea YAML este doar un schelet pentru acest tip în v1.",
        "toolbarHint": "Acest constructor validează configurația și structura generată, dar nu compilează ESPHome în interiorul Home Assistant.",
        "validate": "Validează",
        "validationBlocked": "Validarea definiției a blocat generarea.",
        "validationPassed": "Validarea definiției a trecut. Validarea și compilarea cu ESPHome CLI sunt verificări separate.",
        "validationWarnings": "Validarea definiției a trecut cu avertismente. Validarea și compilarea cu ESPHome CLI sunt verificări separate.",
        "wiringPreview": "Previzualizarea cablajului",
        "zoomTip": "Sfat: zoom-ul browserului sau ciupirea pentru zoom funcționează bine aici, pentru a inspecta detaliile traseelor strânse.",
        "guidelineTitle": "YAML-ul generat este un punct de pornire",
        "guidelineNotice": "Funcționează așa cum este generat, dar tratează-l ca pe un reper și adaptează-l la hardware-ul și nevoile tale. Valoarea reală se află în protocoalele ESPHome Manager: acesta găsește orice dispozitiv ESPHome care păstrează prefixul nodului și numele serviciilor și câmpurile rolului său, îl ține sincronizat cu alarma, îi verifică conexiunea și trece comenzile lui prin verificările normale de securitate ale RUBISE. Ajutorul listează fiecare serviciu."
      },
      "ui": {
        "actionButtons": "Butoane de acțiune",
        "activeBuzzer": "Buzzer activ",
        "activeBuzzerSounder": "Buzzer activ / semnalizare sonoră",
        "advanced": "Avansat",
        "advancedPathBoardsNotListed": "Cale avansată pentru plăcile care nu sunt listate mai sus. Introdu ID-ul exact al plăcii ESPHome.",
        "alarmPanelWiringGuide": "Ghid de cablare a panoului de alarmă",
        "alarmPanelWiringPreview": "Previzualizare cablare a panoului de alarmă",
        "allListedLevelsEmittedExactly": "Toate nivelurile listate sunt scrise exact așa cum sunt selectate. NONE dezactivează jurnalele firmware-ului; DEBUG, VERBOSE și VERY_VERBOSE activează în plus jurnalizarea serială UART la 115200 baud.",
        "allowedControlledBenchSetupBut": "Permis pentru un test controlat, dar nerecomandat cu tărie, deoarece oricine se află în rază se poate conecta la punctul de acces de rezervă cât timp este activ.",
        "allowedControlledBenchSetupBut2": "Permis pentru un test controlat, dar nerecomandat cu tărie.",
        "alwaysRequirePinLocally": "Cere întotdeauna PIN-ul local",
        "anyInputCapableGpioChoose": "Orice GPIO capabil de intrare, la alegerea ta. Conectează acest pin ESP32 la contactul TX al modulului de amprentă.",
        "anyOutputCapableGpioChoose": "Orice GPIO capabil de ieșire, la alegerea ta. Conectează acest pin ESP32 la contactul RX al modulului de amprentă.",
        "apiEncryptionKeyCopied": "Cheia de criptare API a fost copiată.",
        "apiEncryptionKeyGeneratedSave": "Cheia de criptare API a fost generată. Salvează modulul pentru ca ea să rămână în acest YAML.",
        "apiEncryptionKeyValue": "Valoarea cheii de criptare API",
        "apiSecretName": "Numele secretului API",
        "arduinoDefaultAlarmPanelCredential": "Arduino este implicit pentru build-urile de panou de alarmă, cititor de credențiale și verificare de stare, dar îl poți schimba dacă ai nevoie să încerci alt framework.",
        "armingRepeatInterval": "Interval de repetare la armare",
        "assignManagedSensor": "atribuie un senzor gestionat",
        "backendStillValidatesEveryCommand": "Backend-ul validează în continuare fiecare comandă; această alegere decide doar când panoul fizic cere confirmare local.",
        "backlightGpio": "GPIO iluminare de fundal",
        "base64Hint": "ESPHome așteaptă o valoare base64 generată din 32 de octeți aleatorii.",
        "beepDuringArmingCountdown": "Bip în timpul numărătorii inverse de armare",
        "beepDuringTrigger": "Bip la declanșarea alarmei",
        "beepSensorEvents": "Bip la evenimentele senzorilor",
        "beepStateChanges": "Bip la schimbările de stare",
        "bindEachLed": "Atribuie fiecare ieșire LED unui senzor RUBISE gestionat. Aceasta înlocuiește denumirea fixă anterioară {{first}}, {{second}} și așa mai departe.",
        "blueLed": "LED albastru",
        "boardIdHint": "Alege ID-ul plăcii ESPHome separat de framework. Releul folosește implicit ESP-IDF; panoul de alarmă, cititorul de credențiale și verificarea de stare folosesc Arduino.",
        "boardPreset": "Șablon de placă",
        "boardSpiDefaults": "Folosește valorile SPI implicite ale plăcii",
        "builderGeneratesEsphomeMatrixKeypad": "Generatorul construiește matrix_keypad din ESPHome și key_collector. Dacă apăsarea tastei 2 returnează 4, sau A returnează *, rândurile și coloanele sunt inversate.",
        "buzzerBeepDuration": "Durata bipului buzzerului",
        "buzzerSignalGpio": "GPIO semnal buzzer",
        "buzzerVoltage": "Tensiune buzzer",
        "chooseHomeAlarmManagedSensor": "Alege senzorul RUBISE gestionat care trebuie să aprindă acest LED.",
        "clearGpios": "Șterge GPIO",
        "clockFormat": "Format ceas",
        "colorTag": "Etichetă de culoare",
        "columnsFirst": "coloanele primele",
        "columnsFirst2": "Coloanele primele",
        "commandFeedbackWakeDuration": "Timp de veghe după comandă",
        "commonAnodeShownFourthLed": "Anodul comun este afișat doar ca al patrulea pin al LED-ului. Cablarea de alimentare și firul comun nu sunt desenate intenționat.",
        "commonCathodeShownFourthLed": "Catodul comun este afișat doar ca al patrulea pin al LED-ului. Cablarea de masă și firul comun nu sunt desenate intenționat.",
        "compactDashboardLayoutEnabledLarger": "Pentru grupuri mai mari de senzori este activă dispunerea compactă a panoului.",
        "connectPn532Sck": "Conectează la SCK al modulului PN532.",
        "connectorOrder": "Ordinea conectorului",
        "connectorOrderCurrently": "Ordinea curentă a conectorului este {{order}}.",
        "connectorOrderPreviewNote": "Ordinea conectorului: {{order}} · Previzualizarea folosește alegerile GPIO curente din generator.",
        "connectorShort": "Conector: {{order}}",
        "controlsSmallClockShownGenerated": "Controlează ceasul mic afișat pe ecranele panourilor de alarmă generate.",
        "copied": "Copiat!",
        "copy": "Copiază",
        "copyFailedSelectTextCopy": "Copierea a eșuat. Selectează textul și copiază-l manual.",
        "credentialOutput": "Ieșire credențiale",
        "credentials": "Credențiale",
        "currentlyDisabled": "dezactivat momentan",
        "customBoardHasNoKnown": "Această placă personalizată nu are valori SPI implicite cunoscute. Alege toți cei trei pini ai magistralei.",
        "customSpiStored": "Pinii magistralei SPI personalizate se salvează în definiția acestui panou.",
        "dedicatedPn532ChipSelectPin": "Pin dedicat de selecție a cipului (chip select) pentru PN532.",
        "defaultBackendBehaviorRequiresPin": "Backend-ul cere implicit un PIN pentru dezarmare, cu excepția cazului în care RUBISE este setat altfel.",
        "defaultOneBeepPerSecond": "Implicit se aude un bip pe secundă cât timp panoul așteaptă sau armează.",
        "defaultPathLowCurrentActive": "Calea implicită pentru buzzere active cu consum mic, care pot fi comandate direct dintr-un GPIO de 3,3 V.",
        "definitionValidationFoundIssues": "Validarea definiției a găsit probleme.",
        "definitionValidationPassed": "Validarea definiției a trecut.",
        "deviceSlug": "Nume scurt al dispozitivului",
        "disabled": "dezactivat",
        "disabledBecauseSetupApOpen": "Dezactivat deoarece punctul de acces pentru configurare este deschis.",
        "discreteLedCount": "Număr de LED-uri individuale",
        "display": "Ecran",
        "displayBacklight": "Iluminare de fundal a ecranului",
        "displayDisabled": "Ecran dezactivat",
        "displayI2cAddress": "Adresa I2C a ecranului",
        "displayPreset": "Șablon de ecran",
        "displayReset": "Resetare ecran",
        "displayUpdateInterval": "Interval de reîmprospătare a ecranului",
        "displayedHomeAssistantUsedFallback": "Se afișează în Home Assistant și se folosește pentru numele punctului de acces de rezervă pentru configurare.",
        "displayedHomeAssistantUsedSetup": "Se afișează în Home Assistant și se folosește pentru eticheta punctului de acces pentru configurare.",
        "eachLedSlotBindsOne": "Fiecare loc LED este atribuit unui senzor gestionat. Mai multe LED-uri pot lumina simultan.",
        "editMs": "Editează în ms",
        "editSeconds": "Editează în secunde",
        "effectiveMatrixMapping": "Maparea reală a matricei",
        "enableActiveBuzzerSounder": "Activează buzzerul activ / semnalizarea sonoră",
        "enableAs608GrowFingerprintReader": "Activează cititorul de amprente AS608 / Grow",
        "enableMatrixKeypad": "Activează tastatura matricială",
        "enablePhysicalActionButtons": "Activează butoanele fizice de acțiune",
        "enablePn532NfcReaderSpi": "Activează cititorul NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Activat implicit pentru ca panoul să poată fi auzit când alarma se declanșează.",
        "enabledLedChannels": "Canale LED activate",
        "enablesDetailedFingerprintComponentMessages": "Activează mesajele detaliate ale componentei de amprentă când nivelul de jurnal este DEBUG sau mai detaliat. Nivelul de jurnal selectat decide în continuare, iar GPIO1/GPIO3 rămân rezervate dacă cititorul le folosește.",
        "encryptedApiKeyEsphome2026": "Criptat cu cheia API (ESPHome 2026.9 sau mai nou)",
        "esp32ControllerOutputPn532Mosi": "Ieșirea controlerului ESP32 către MOSI al modulului PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF este implicit pentru build-urile de releu.",
        "espIdfDefaultsCanVery": "Valorile implicite ESP-IDF pot fi prea scurte pentru o cablare OLED la limită. Folosește 10 ms sau 13 ms când ecranul răspunde cu NACK sau raportează erori ocazional.",
        "esphomeApiEncryptionExpectsBase64": "Criptarea API ESPHome cere base64 generat din exact 32 de octeți aleatorii.",
        "esphomeDefault50khz": "Implicit ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Folosește doar dacă ESPHome Device Builder este mai vechi de 2026.9 și nu știe criptarea OTA. Parola autentifică actualizările, dar firmware-ul este trimis necriptat, iar ESPHome 2026.9+ avertizează că aceasta consumă memorie flash și RAM. Un dispozitiv care rulează deja firmware criptat are nevoie în acest mod de o instalare din builder 2026.9+ (sau de scriere prin USB) înainte ca un builder mai vechi să îl poată actualiza.",
        "esphomeFrameworkDefault": "Implicit ESPHome / framework",
        "esphomeManagerCompatibility": "Compatibilitate cu ESPHome Manager",
        "esphomeNodeNameHaService": "Numele nodului ESPHome. Prefixul serviciului HA folosește liniuțe de subliniere în loc de cratime.",
        "esphomeNodeNameKeepLowercase": "Numele nodului ESPHome. Scrie-l cu litere mici și cratime.",
        "esphomeNodeNameLowercaseLetters": "Numele nodului ESPHome. Folosește litere mici, cifre și cratime.",
        "esphomeReportsDisplayCommunicationFailed": "Dacă ESPHome raportează o comunicare eșuată cu ecranul, începe cu valoarea implicită sau cu 50 kHz, confirmă adresa în jurnalul de scanare I2C, apoi verifică cablarea SDA/SCL și rezistențele pull-up.",
        "esphomeSecretsYamlReferences": "Folosește referințele secrets.yaml din ESPHome",
        "expandPreview": "Extinde previzualizarea",
        "expandTimingLedBehaviorControls": "Extinde pentru controalele de temporizare și comportament ale LED-urilor. Sunt ascunse implicit pentru ca cablarea obișnuită să rămână ușor de urmărit.",
        "expandedViewDisplayBusPer": "Vedere extinsă a magistralei ecranului și a ieșirilor LED pe senzor.",
        "expandedViewEsp32RelayBoard": "Vedere extinsă a releului ESP32 și a cablării receptorului RF.",
        "expandedViewKeypadDisplayLeds": "Vedere extinsă a tastaturii, ecranului, LED-urilor, buzzerului și a traseelor modulelor opționale.",
        "fingerprintReader": "Cititor de amprente",
        "fingerprintSensing": "Detecție amprentă",
        "fingerprintStartupDiagnostics": "Diagnostic amprentă la pornire",
        "fingerprintUartBaudRate": "Viteza UART a cititorului de amprente (baud)",
        "fingerprintWorkflow": "S-a deschis fluxul de amprentă „{{action}}”. Verifică firmware-ul generat înainte de instalare.",
        "fingerprintWorkflowStage": "S-a deschis fluxul de amprentă „{{action}}” pentru etapa {{stage}}. Verifică, descarcă și instalează etapa de firmware evidențiată.",
        "firmwareUpdatesApiEncryptionKey": "Actualizările de firmware folosesc cheia de criptare API, deci transferul este criptat și nu este nevoie de o parolă OTA separată. Necesită ESPHome Device Builder 2026.9 sau mai nou. Dacă dispozitivul rulează încă firmware construit cu un ESPHome mai vechi de 2026.9, builderul nu îi va trimite o actualizare criptată: instalează o dată în modul vechi din builder 2026.9+, apoi revino la modul obișnuit.",
        "firstKeypadWiresInterpretedColumns": "Primele fire ale tastaturii se citesc ca coloane, restul ca rânduri.",
        "firstKeypadWiresInterpretedRows": "Primele fire ale tastaturii se citesc ca rânduri, restul ca coloane.",
        "followRubiseBackendPolicy": "Urmează politica backend-ului RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Numele afișat al dispozitivului",
        "future": "viitor",
        "generatedPanelServicesMatchAlarm": "Serviciile generate ale panoului corespund rolului alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update și apelurile de ieșire arm/disarm/keypad_intent. Panourile de alarmă folosesc serviciile API ESPHome din Home Assistant, nu MQTT.",
        "generatedServicesMatchCredentialReader": "Serviciile generate corespund rolului credential_reader: intrarea canonică credential_scan și serviciile asociate de feedback al cititorului, înrolare, identificare și stare. Acest dispozitiv nu publică niciodată comenzi de armare sau dezarmare și nu autorizează niciodată credențiale local.",
        "generationBlockedValidation": "Generare blocată de validare.",
        "genericSensorType": "general",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 este valoarea implicită recomandată pentru build-urile obișnuite de releu ESP32. Pinii peste GPIO39 sunt afișați pentru planificare, dar validarea îi blochează pentru ESP32.",
        "gpioAssignments": "Atribuiri GPIO",
        "gpioNumber": "Număr GPIO",
        "greenLed": "LED verde",
        "ground3v3OtherCommonReturn": "Masa, 3V3 și alte întoarceri comune sunt omise intenționat pentru ca cablarea să rămână lizibilă.",
        "groundReturnShownPinoutRouted": "Masa/întoarcerea sunt afișate doar în dispunerea pinilor. Previzualizarea cablării desenează doar calea semnalului.",
        "howLongDisplayStaysAwake": "Cât timp rămâne activ ecranul după o schimbare de stare sau o reconectare.",
        "howLongEachSensorLed": "Cât timp luminează LED-ul fiecărui senzor după activitate.",
        "howLongPairingSuccessDuplicate": "Cât timp rămân vizibile mesajele de împerechere reușită, duplicat sau eșuată.",
        "howLongSensorActivityStays": "Cât timp rămâne vizibilă activitatea senzorului pe ecran.",
        "howLongStartupScreenStays": "Cât timp rămâne vizibil ecranul de întâmpinare după pornire.",
        "howLongStartupStatusLed": "Cât timp rămân active starea de întâmpinare și autotestul LED-urilor după pornire.",
        "howManyPerSensorLeds": "Câte LED-uri pe senzor trebuie să controleze acest panou.",
        "i2cAddress": "Adresă I2C",
        "i2cBusSpeed": "Viteza magistralei I2C",
        "i2cDisplayHeader": "Antet ecran I2C",
        "i2cTimeout": "Timeout I2C",
        "inputFeedbackWakeDuration": "Timp de veghe după intrare",
        "integratedHomeAlarmRfBridge": "RF Bridge RUBISE integrat",
        "keep0DoNotWant": "Lasă 0 dacă traficul de heartbeat nu trebuie să trezească ecranul panoului.",
        "keypad": "Tastatură",
        "keypadConnectorStatus": "Ordinea conectorului tastaturii setată la {{order}}. Rânduri reale: {{rows}}. Coloane reale: {{columns}}.",
        "keypadDisabled": "Tastatură dezactivată",
        "keypadRecommendedDefaults": "Valori implicite recomandate: A = Armează (acasă), B = Armează (plecat), C = Șterge intrarea, D = Dezarmează. Tasta # poate confirma dezarmarea, iar tasta * poate șterge PIN-ul introdus.",
        "keypadSize": "Dimensiune tastatură",
        "keypadTransposedHint": "Dacă tastele par inversate, schimbă comutatorul de ordine a conectorului de mai sus în loc să rescrii manual fiecare pin.",
        "keypadWithSize": "Tastatură {{size}}",
        "label": "Etichetă",
        "ledCommandDuration": "Durata luminii LED la comandă",
        "ledCommandFeedback": "LED la confirmarea comenzii",
        "ledDuringPairing": "LED la împerechere",
        "ledHeartbeatDuration": "Durata luminii LED la heartbeat",
        "ledHoldDuration": "Timp de menținere a LED-ului",
        "ledPairingResult": "LED la rezultatul împerecherii",
        "ledSelfTestDuration": "Durata autotestului LED-urilor",
        "ledSensorEventDuration": "Durata luminii LED la eveniment de senzor",
        "ledSensorEvents": "LED la evenimentele senzorilor",
        "ledSlotCount": "Număr de locuri LED",
        "ledStartupSelfTest": "Autotest LED la pornire",
        "ledStateHeartbeat": "LED la heartbeat-ul de stare",
        "ledStateUpdates": "LED la actualizările de stare",
        "ledTriggeredAlarm": "LED la declanșarea alarmei",
        "ledType": "Tip LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Parolă OTA veche (ESPHome Device Builder mai vechi de 2026.9)",
        "lengthEachOffBeepPulse": "Durata fiecărui bip.",
        "loggerLevel": "Nivel de jurnal",
        "lowCurrent33vActive": "Buzzerele active de 3,3 V cu consum mic pot fi adesea comandate direct dintr-un GPIO ESP32, dar verifică mai întâi consumul de curent.",
        "lowerValuesMakeKeypadPresses": "Valorile mai mici fac ca apăsările de taste să apară mai repede pe ecran, cu prețul unor redesenări mai dese.",
        "lowerValuesRedrawOledMore": "Valorile mai mici redesenează OLED-ul mai des și reflectă mai repede schimbările.",
        "managedSensor": "Senzor gestionat",
        "managedSensorLabelsComeHome": "Etichetele senzorilor gestionați provin din RUBISE. Alimentarea și masa sunt omise pentru ca traseul semnalului să rămână lizibil.",
        "managedSensorLedMap": "Harta LED-urilor senzorilor gestionați",
        "manualBoardId": "ID manual al plăcii",
        "mapsOneGpioOutputOne": "Atribuie ieșirea GPIO indicatorului de activitate al senzorului gestionat.",
        "matrixColumns": "Coloane: {{pins}}",
        "matrixRows": "Rânduri: {{pins}}",
        "milliseconds": "Milisecunde",
        "moduleDuplicated": "Modul duplicat.",
        "moduleSaved": "Modul salvat.",
        "mostGrowCompatibleReaders57600": "Majoritatea cititoarelor compatibile Grow folosesc 57600. Schimbă doar dacă documentația cititorului indică altă viteză.",
        "mostSmallOleds0x3cTry": "Majoritatea OLED-urilor mici folosesc 0x3C; încearcă 0x3D dacă panoul nu răspunde.",
        "mustLeast8CharactersUsed": "Dacă se folosește, trebuie să aibă cel puțin 8 caractere.",
        "n100khzStandardMode": "100 kHz – mod standard",
        "n10khzConservativeOledDefault": "10 kHz – valoare prudentă pentru OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – depanare / fire lungi",
        "n10msRecommendedEspIdfOled": "10 ms – recomandat pentru depanarea OLED cu ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – maximul ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED-uri",
        "n33vActiveBuzzer": "Buzzer activ 3,3 V",
        "n33vActiveBuzzerDirect": "Buzzer activ 3,3 V · GPIO direct posibil la curent mic",
        "n3Leds": "3 LED-uri",
        "n3x3KeypadsCanCollectDigits": "Tastaturile 3x3 pot capta doar cifrele 1–9. Adaugă butoane de acțiune pentru comenzile de armare și dezarmare.",
        "n433MhzRfReceiver": "Receptor RF 433 MHz",
        "n50khzConservative": "50 kHz – prudent",
        "n50khzModerate": "50 kHz – mediu",
        "n50msArduinoStyleForgivingTimeout": "50 ms – timeout permisiv în stil Arduino",
        "n5vActiveBuzzer": "Buzzer activ 5 V",
        "n5vActiveBuzzerDriverTransistor": "Buzzer activ 5 V · necesită driver sau tranzistor",
        "n5vActiveBuzzersShouldDriven": "Buzzerele active de 5 V trebuie comandate printr-un tranzistor sau o treaptă de comandă, nu direct dintr-un pin ESP32.",
        "noBoardSelected": "Nicio placă selectată",
        "noManagedSensorsAvailableYet": "Încă nu sunt disponibili senzori gestionați. Adaugă-i mai întâi în zona Senzori/Dispozitive, apoi revino aici pentru a-i atribui locurilor LED.",
        "noOutgoingServices": "fără servicii de ieșire",
        "noTagGeneric": "Fără etichetă / general",
        "none": "niciunul",
        "normalizedEsphome": "normalizat în ESPHome",
        "notUsed": "Neutilizat",
        "offDefaultBecauseStateChanges": "Dezactivat implicit, deoarece schimbările de stare sunt de obicei deja vizibile pe ecran.",
        "offDefaultKeepNormalActivity": "Dezactivat implicit pentru ca activitatea obișnuită să rămână silențioasă.",
        "oledDisplay": "Ecran OLED",
        "oneTwoThreeChannelsDepending": "Folosește unul, două sau trei canale, în funcție de câte culori de LED ai conectat de fapt.",
        "openSectionTuneDisplayWording": "Deschide această secțiune pentru a edita textele ecranului la pornire, la evenimentele senzorilor, în suprapunerile de alarmă și la împerechere.",
        "openSectionTuneTextPrinted": "Deschide această secțiune pentru a edita textul afișat pe ecranul panoului. Fiecare grup de mai jos controlează un alt moment din funcționarea panoului.",
        "openSetupApWithoutPassword": "Deschide punctul de acces pentru configurare fără parolă",
        "optionalBacklightControlTftPresets": "Control opțional al iluminării de fundal pentru șabloanele TFT.",
        "optionalConnectReaderPinExplicitly": "Opțional. Conectează doar la pinul cititorului marcat explicit WAKEUP, TOUCH sau detecție deget; altfel lasă gol.",
        "optionalModules": "Module opționale",
        "optionalOledsRequiredSomeTft": "Opțional pentru OLED; necesar pentru unele șabloane TFT.",
        "optionalResetLineDisplaysExpose": "Linie opțională de resetare pentru ecranele care o au.",
        "optionalTftBacklightControl": "Control opțional al iluminării de fundal TFT.",
        "otaPasswordValue": "Valoarea parolei OTA",
        "otaSecretName": "Numele secretului OTA",
        "otaUpdateSecurity": "Securitatea actualizărilor OTA",
        "outputStaysConfiguredHoldTime": "Această ieșire rămâne activă pe durata de menținere setată când senzorul atribuit raportează activitate.",
        "pairingResultWakeDuration": "Timp de veghe după rezultatul împerecherii",
        "pathDesignedActiveBuzzersBuilt": "Această cale este pentru buzzere active cu oscilator integrat. ESP32 doar pornește și oprește buzzerul pentru a produce bipurile de alarmă.",
        "pinMaxLength": "Lungimea maximă a PIN-ului",
        "pinPolicyArming": "Politica PIN pentru armare",
        "pinPolicyDisarming": "Politica PIN pentru dezarmare",
        "pinoutPreview13Discrete": "Previzualizare dispunere pini pentru 1–3 LED-uri individuale",
        "pinsColumnsThenRows": "Pinii 1–{{count}} se citesc ca coloane, apoi pinii {{start}}–{{end}} ca rânduri.",
        "pinsColumnsThenRows_one": "Pinii 1–{{count}} se citesc ca coloane, apoi pinii {{start}}–{{end}} ca rânduri.",
        "pinsColumnsThenRows_few": "Pinii 1–{{count}} se citesc ca coloane, apoi pinii {{start}}–{{end}} ca rânduri.",
        "pinsRowsThenColumns": "Pinii 1–{{count}} se citesc ca rânduri, apoi pinii {{start}}–{{end}} ca coloane.",
        "pinsRowsThenColumns_one": "Pinii 1–{{count}} se citesc ca rânduri, apoi pinii {{start}}–{{end}} ca coloane.",
        "pinsRowsThenColumns_few": "Pinii 1–{{count}} se citesc ca rânduri, apoi pinii {{start}}–{{end}} ca coloane.",
        "pn532Cs": "CS al modulului PN532",
        "pn532GndGround": "GND al modulului PN532 -> Masă",
        "pn532OutputEsp32ControllerInput": "Ieșirea PN532 către intrarea controlerului ESP32.",
        "pn532SpiClock": "Ceasul SPI al modulului PN532",
        "pn532SpiWiring": "Cablarea SPI a modulului PN532",
        "pn532Vcc3v3VerifyBoard": "VCC al modulului PN532 -> 3V3 (verifică placa ta)",
        "presetsLimitedVerifiedEsphomeDriver": "Șabloanele sunt limitate la combinații validate de driver și magistrală ESPHome, nu la nume comerciale generice.",
        "previewShowsCurrentDisplayBus": "Previzualizarea arată cablarea curentă a magistralei ecranului și harta locurilor LED atribuite senzorilor RUBISE gestionați.",
        "previewShowsPhysicalReceiverWiring": "Previzualizarea arată doar cablarea fizică a receptorului.",
        "quickVisualCheckBeforeSaving": "Verificare vizuală rapidă înainte de salvare sau scriere. Arată planul curent al pinilor, ordinea conectorului și modulele opționale.",
        "rc522GndGround": "GND al modulului RC522 -> Masă",
        "rc522ResetNotConnected": "RESET al modulului RC522 -> Neconectat",
        "rc522Vcc3v3": "VCC al modulului RC522 -> doar 3V3",
        "readsIso14443NfcTags": "Citește tag-uri NFC ISO 14443-A și trimite fiecare UID managerului de credențiale RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternativă recomandată pentru RC522. RC522 și PN532 se exclud reciproc într-o singură definiție de panou.",
        "recommendedDefaultGpio4DataCommon": "Valoare implicită recomandată: folosește GPIO4 pentru DATA în build-urile obișnuite de releu ESP32. Previzualizarea urmărește alegerea curentă din generator.",
        "recommendedGpios": "Folosește GPIO-urile recomandate",
        "recommendedGpiosMirrorKnownGood": "GPIO-urile recomandate corespund dispunerii validate a controlerului anterior. Ajustează-le dacă cablarea ta este diferită.",
        "recommendedGpiosPreselectedWorkingBaseline": "GPIO-urile recomandate sunt preselectate ca bază funcțională. Schimbă-le pe oricare conform cablării tale.",
        "recommendedHomeAssistantAllowsAction": "Recomandat. Când Home Assistant permite o acțiune fără PIN, cere apăsarea tastei # înainte de trimitere, pentru a evita declanșările accidentale.",
        "redLed": "LED roșu",
        "relayConnectionCaption": "Previzualizarea arată doar conexiunea fizică a receptorului: DATA -> {{pin}}, plus 3V3 și GND.",
        "relayManagerCompat": "Rafalele generate ale releului sunt trimise prin {{burst}}, nodul se anunță prin {{ping}}, iar releul expune {{outgoing}} pentru sincronizarea condusă de manager. Profilul curent al rolului de releu: de intrare {{incoming}}.",
        "relayV3SendsRawRf": "Releul trimite rafale RF brute pe calea gestionată a RF Bridge integrat.",
        "relayV3WorkflowOpenedRegenerate": "Fișierul dispozitivului este deschis. Generează-l din nou, verifică-l și scrie-l tu pe dispozitiv.",
        "relayWiringGuide": "Ghid de cablare a releului",
        "relayWiringPreview": "Previzualizare cablare a releului",
        "requireConfirmationPinFreeActions": "Cere confirmare pentru acțiunile fără PIN",
        "resolvedSpiBus": "Magistrala SPI rezolvată: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Rafală RF primită",
        "rfBurstTarget": "Destinația rafalei RF",
        "rfReceiverGpio": "GPIO receptor RF",
        "routingLegend": "Legenda cablării",
        "rowsFirst": "rândurile primele",
        "rowsFirst2": "Rândurile primele",
        "rubisePanelSetting": "Folosește setarea panoului RUBISE",
        "saveBeforeGenerating": "Salvează modulul înainte de a genera YAML pentru a exporta maparea inversată.",
        "savedModuleUsedOptionalSecrets": "Se salvează cu acest modul și se folosește în previzualizarea opțională secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Se salvează cu acest modul și se scrie direct în YAML-ul principal.",
        "screenText": "Text pe ecran",
        "seconds": "Secunde",
        "secretsModeExplainer": "Modul secrets.yaml păstrează curat YAML-ul principal al dispozitivului și face referire la numele stocate în secrets.yaml din ESPHome. Modul simplu scrie valorile reale ale cheilor și parolelor direct în YAML-ul generat.",
        "secretsModeKeepsMainYaml": "Modul de secrete păstrează curat YAML-ul principal și poate genera o previzualizare secrets.yaml corespunzătoare. Modul simplu scrie valorile sensibile direct în YAML-ul dispozitivului.",
        "secretsYamlKeyFallbackProvisioning": "Cheia secrets.yaml pentru parola punctului de acces de rezervă pentru configurare. Parolele ESPHome/WPA trebuie să aibă cel puțin 8 caractere.",
        "secretsYamlKeyUsedEsphome": "Cheia secrets.yaml pe care ESPHome o folosește pentru criptarea API.",
        "secretsYamlKeyUsedLegacy": "Cheia secrets.yaml folosită pentru parola OTA veche din ESPHome.",
        "selectGpio": "Alege GPIO",
        "selectManagedSensor": "Alege senzorul gestionat",
        "sendWithoutPin": "Trimite fără PIN",
        "sensorEventRepeatInterval": "Interval de repetare a evenimentelor senzorilor",
        "sensorEventWakeDuration": "Timp de veghe pe eveniment de senzor",
        "sensorLeds": "LED-uri senzori",
        "sensorOfType": "Senzor de tip {{type}}",
        "sensorWakeDuration": "Timp de veghe pe senzor",
        "sentUpstreamHomeAlarm": "trimis către RUBISE",
        "setHardwareSwitchesJumpersSpi": "Comută comutatoarele/jumperii hardware în modul SPI înainte de a porni alimentarea",
        "setPn532BoardSwitchesJumpers": "Comută comutatoarele sau jumperii de pe placa PN532 în modul SPI înainte de a porni alimentarea. Respectă cerințele de tensiune tipărite pe modulul tău.",
        "setupApPasswordValue": "Valoarea parolei punctului de acces pentru configurare",
        "setupApSecretName": "Numele secretului punctului de acces pentru configurare",
        "setupApSecurity": "Securitatea punctului de acces pentru configurare",
        "shownHomeAssistantUsedSetup": "Se afișează în Home Assistant și se folosește pentru numele punctului de acces pentru configurare.",
        "showsTimeAlarmStateMost": "Arată ora, starea alarmei și ultima activitate a senzorului gestionat.",
        "signalFlow": "Fluxul semnalului",
        "singleColumnLayoutShownSmaller": "Pentru grupuri mai mici de senzori se afișează dispunerea pe o singură coloană.",
        "singleLedsShownStandardTwo": "LED-urile individuale sunt afișate ca piese standard cu doi pini. Alimentarea și întoarcerile comune apar doar în dispunerea pinilor și nu sunt desenate.",
        "spiDisplayHeader": "Antet ecran SPI",
        "startupMessageDuration": "Durata mesajului de întâmpinare",
        "startupScreenDuration": "Durata ecranului de întâmpinare",
        "stateChangeRepeatInterval": "Interval de repetare a schimbărilor de stare",
        "stateCheckerCaption": "Verificarea de stare atribuie fiecare loc LED unui senzor RUBISE gestionat, astfel încât panoul de pe dispozitiv să reflecte ID-urile reale ale managerului de senzori în loc de nume fixe.",
        "stateCheckerReusesVerifiedDisplay": "Verificarea de stare refolosește lista validată de șabloane de ecran ale panoului de alarmă, dar aici se generează doar funcțiile de ecran și de ieșire.",
        "stateCheckerUsesManagedSensor": "Verificarea de stare folosește ID-urile senzorilor gestionați RUBISE. Atribuie senzorii în acest generator în loc să scrii fix sensor_1, sensor_2 și așa mai departe.",
        "stateCheckerWiringGuide": "Ghid de cablare a verificării de stare",
        "stateCheckerWiringPreview": "Previzualizare cablare a verificării de stare",
        "stateHeartbeatWakeDuration": "Timp de veghe pe heartbeat de stare",
        "stateUpdateWakeDuration": "Timp de veghe pe actualizare de stare",
        "stateWakeDuration": "Timp de veghe pe stare",
        "switchBetweenSecondsMillisecondsEditing": "Comută între secunde și milisecunde când editezi temporizările ecranului și ale LED-urilor.",
        "taggedBlue": "Etichetat ca albastru",
        "taggedGreen": "Etichetat ca verde",
        "taggedRed": "Etichetat ca roșu",
        "theseLabelsFeedStraightGenerated": "Aceste etichete alimentează direct lambda generată a ecranului, astfel încât să poți schimba textele panoului după export fără a edita manual YAML.",
        "theseLabelsFeedStraightGenerated2": "Aceste etichete alimentează direct lambda generată a ecranului verificării de stare, astfel încât să poți personaliza textele panoului după export fără a edita manual YAML.",
        "timingEditorUnits": "Unitățile editorului de temporizare",
        "timingValuesStoredMillisecondsCan": "Temporizările se salvează în milisecunde. Le poți edita aici în secunde sau în milisecunde brute.",
        "timingsOptionalDisplayWordingState": "Temporizări și texte opționale de ecran pentru panoul de verificare a stării.",
        "transistorDriverStage5vActive": "Pentru buzzere active de 5 V folosește un tranzistor sau o treaptă de comandă. Generatorul păstrează aceeași logică GPIO, dar calea hardware trebuie să fie separată.",
        "triggerRepeatInterval": "Interval de repetare la declanșare",
        "triggeredWakeDuration": "Timp de veghe la declanșare",
        "uartLinesCrossEsp32Tx": "Firele UART se încrucișează: TX ESP32 → RX cititor și TX cititor → RX ESP32. Folosește o masă comună și tensiunea cerută de modelul exact al cititorului.",
        "unassigned": "Neatribuit",
        "upThreeSeparateSingleColor": "Folosește până la trei LED-uri independente monocrome. Când le etichetezi ca roșu, verde și albastru, se comportă ca un indicator RGB separat.",
        "usedGenerateOptionalSecretsYaml": "Se folosește pentru a genera previzualizarea opțională secrets.yaml. Dacă este completat, trebuie să aibă cel puțin 8 caractere.",
        "usedGenerateOptionalSecretsYaml2": "Se folosește pentru a genera previzualizarea opțională secrets.yaml.",
        "usedOledDisplayBus": "Se folosește pentru magistrala ecranului OLED.",
        "useful3x3KeypadsPanelsDedicated": "Util pentru tastaturi 3x3 sau panouri cu butoane dedicate Acasă/Plecat/Dezarmează.",
        "usesEsphomeFingerprintGrowOver": "Folosește fingerprint_grow din ESPHome prin UART. Înrolarea și verificarea sunt gestionate central de managerul de credențiale.",
        "vcc3v3GndGroundIrq": "VCC: doar 3V3 · GND: Masă · IRQ: Neconectat",
        "visualGuideDisplayBusSensor": "Ghid vizual al magistralei ecranului și al ieșirilor LED ale senzorilor atribuite acum în generator.",
        "visualGuideEsp32RelayBoard": "Ghid vizual al releului ESP32 și al cablării receptorului RF.",
        "wakeDisplayShowState": "Trezește ecranul / arată starea",
        "wiringBoardPins": "Pinii plăcii tale",
        "wiringBoardPinsHelp": "Numără pinii de pe ambele margini ale plăcii și alege aici același număr.",
        "wiringBuiltInScreen": "Integrat în placă, nimic de conectat.",
        "wiringChoiceCaution": "{{net}}, folosit și de ESP32 însuși",
        "wiringChoiceSwap": "{{net}}, schimbă cu {{pin}}",
        "wiringChoosePin": "Alege un pin",
        "wiringClear": "Șterge bifele",
        "wiringFit": "Potrivește în fereastră",
        "wiringFixAll": "Repară tot",
        "wiringFixMove": "Mută pe {{pins}}",
        "wiringFixScreen": "Folosește acești pini",
        "wiringFixUse": "Folosește {{pins}}",
        "wiringGenericBoard": "RUBISE nu știe unde se află pinii pe această placă, așa că îi afișează doar pe cei folosiți. Ghidează-te după numele imprimate pe placă.",
        "wiringIntro": "Indică un fir, un pin sau o piesă pentru a urmări conexiunea. Bifează fiecare conexiune pe măsură ce o faci.",
        "wiringIssueBoot": "ESP32 verifică la pornire și acești pini: {{pins}}. Dacă placa nu pornește cu totul conectat, mută unul dintre ei pe alt pin.",
        "wiringIssueBuiltIn": "Ecranul acestei plăci este legat la pini ficși, deci setările trebuie să corespundă: {{pins}}.",
        "wiringIssueConflict": "{{pin}} este folosit de mai multe ori: {{parts}}.",
        "wiringIssueConsole": "Conexiunea USB folosește și ea acești pini: {{pins}}. Încărcarea prin USB poate eșua cât timp este ceva conectat la ei.",
        "wiringIssueFlash": "{{pin}} aparține memoriei proprii a ESP32 și nu poate fi folosit.",
        "wiringIssueInputOnly": "{{pin}} poate doar să citească semnale, deci nu poate comanda {{parts}}.",
        "wiringIssueMissing": "{{pin}} nu are încă un pin.",
        "wiringIssueNoPull": "{{pin}} nu are rezistor de pull în interiorul ESP32, deci pentru {{parts}} ar trebui adăugat unul manual.",
        "wiringIssueNotOnBoard": "{{pin}} nu se află printre pinii acestei plăci.",
        "wiringIssueOctal": "Plăcile cu memorie suplimentară (numele modulului se termină în R8 sau R16) folosesc acești pini pentru ea: {{pins}}. Verific-o pe a ta înainte de a conecta ceva acolo.",
        "wiringMove": "{{pin}} este pe {{net}}. Alege un pin luminat pentru a-l muta. Pinii verzi sunt liberi. Cei portocalii sunt ocupați de alt fir, care atunci își schimbă locul, sau au un al doilea rol pe ESP32.",
        "wiringMoveMissing": "{{pin}} nu are încă un pin. Alege unul dintre pinii luminați.",
        "wiringMoveNone": "Niciun alt pin de pe această placă nu se potrivește pentru {{pin}}.",
        "wiringMoveTo": "Mută pe",
        "wiringNeedBaseResistor": "Rezistor de 1 kΩ, pentru tranzistor",
        "wiringNeedBreadboard": "Placă de test sau un cablaj pe care se poate lipi",
        "wiringNeedButton": "Buton",
        "wiringNeedBuzzer3": "Buzzer activ, 3,3 V",
        "wiringNeedBuzzer5": "Buzzer activ, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Rezistor de 220–330 Ω, pentru LED-uri",
        "wiringNeedPullResistor": "Rezistor de 10 kΩ, pentru pinii fără unul intern",
        "wiringNeedRgbAnode": "LED RGB, anod comun",
        "wiringNeedRgbCathode": "LED RGB, catod comun",
        "wiringNeedTransistor": "Tranzistor NPN, de exemplu BC547 sau 2N2222",
        "wiringNeedUsb": "Cablu USB care transmite și date, nu doar alimentare",
        "wiringNeedWires": "Fire de conexiune, de preferat câteva în plus",
        "wiringNeeds": "De ce ai nevoie",
        "wiringNoFreePin": "Nu mai există niciun pin liber pentru asta. Dezactivează o piesă sau folosește o placă cu mai mulți pini.",
        "wiringNotConnected": "Neconectat",
        "wiringPinCount": "Număr de pini: {{count}}",
        "wiringPlaceLeft": "Marginea stângă a plăcii, pinul {{hole}} dinspre antenă",
        "wiringPlaceLeftInner": "Partea stângă, rândul interior, pinul {{hole}} dinspre antenă",
        "wiringPlaceRight": "Marginea dreaptă a plăcii, pinul {{hole}} dinspre antenă",
        "wiringPlaceRightInner": "Partea dreaptă, rândul interior, pinul {{hole}} dinspre antenă",
        "wiringPreview": "Previzualizare cablare",
        "wiringPrint": "Tipărește",
        "wiringPrintCheck": "Verifică înainte de a conecta ceva",
        "wiringPrintPart": "Piesă",
        "wiringPrintPin": "Pinul piesei",
        "wiringPrintPlace": "Unde se află",
        "wiringPrintProblems": "Rezolvă aceste probleme înainte de a conecta ceva",
        "wiringPrintTarget": "Se conectează la",
        "wiringPrintWires": "Conexiuni",
        "wiringProgress": "{{done}} din {{total}} conectate",
        "wiringRail": "Linia {{net}}",
        "wiringRailHint": "O linie de alimentare este un rând lung al unei plăci de test sau un mic bloc de conexiuni. Un singur fir de la placă o alimentează, iar fiecare piesă care are nevoie de {{net}} se conectează la ea.",
        "wiringRails": "Linii de alimentare",
        "wiringResistor": "Rezistor 220–330 Ω în serie cu fiecare culoare",
        "wiringSave": "Salvează imaginea",
        "wiringStepBack": "Înapoi",
        "wiringStepCount": "Firul {{step}} din {{total}}",
        "wiringStepDone": "Gata, următorul",
        "wiringStepPower": "Ține placa deconectată de la alimentare cât timp conectezi firele.",
        "wiringStepSkip": "Sari peste",
        "wiringSteps": "Conectează pas cu pas",
        "wiringStepsFinished": "Totul este conectat",
        "wiringStepsFinishedHelp": "Înainte de a alimenta placa, verifică încă o dată că niciun fir de 3V3 sau 5V nu atinge GND.",
        "wiringStepsLeave": "Arată tot",
        "wiringTick": "{{part}}: {{pin}} la {{target}}",
        "wiringTransistor": "Folosește un tranzistor NPN, de exemplu BC547 sau 2N2222. Ordinea terminalelor (C, B, E) diferă de la un tip la altul, deci verific-o pe a ta.",
        "wiringUartCross": "TX și RX se încrucișează între modul și placă",
        "wiringVoltageChoice": "Verifică modulul: unele au nevoie de 3,3 V, altele de 5 V.",
        "wiringWhichBoard": "Placa ta",
        "wiringWhichBoardHelp": "Plăcile cu acest ID există în mai multe forme. Alege-o pe cea care seamănă cu a ta.",
        "wiringZoomIn": "Mărește",
        "wiringZoomOut": "Micșorează",
        "writePlainValuesYaml": "Scrie valorile simple în YAML",
        "writtenDirectlyMainYaml": "Se scrie direct în YAML-ul principal.",
        "writtenDirectlyMainYamlMust": "Se scrie direct în YAML-ul principal. Trebuie să aibă cel puțin 8 caractere.",
        "yamlCopied": "YAML copiat.",
        "yamlGenerated": "YAML generat.",
        "messages": {
          "state_checker_startup": {
            "title": "Pornire și repaus",
            "description": "Deschide textul afișat cât timp ecranul pornește, așteaptă ora sau este deconectat de la Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Titlu de întâmpinare",
                "help": "Antetul de sus afișat în timpul pornirii."
              },
              "startup_line1": {
                "label": "Rândul de întâmpinare 1",
                "help": "Rândul principal de întâmpinare cât timp verificarea se conectează."
              },
              "startup_line2": {
                "label": "Rândul de întâmpinare 2",
                "help": "Rândul secundar de întâmpinare sub antet."
              },
              "no_time": {
                "label": "Etichetă fără oră",
                "help": "Se afișează când verificarea nu are încă un ceas valid."
              },
              "ha_off": {
                "label": "Etichetă HA offline",
                "help": "Se afișează când Wi-Fi funcționează, dar API-ul HA este offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Suprapuneri de senzori și alarmă",
            "description": "Deschide etichetele pentru activitatea curentă a senzorilor, numele de rezervă al senzorului și mesajele de armare și numărătoare inversă.",
            "fields": {
              "sensor_title": {
                "label": "Titlul evenimentului de senzor",
                "help": "Se afișează cât timp suprapunerea LED sau a evenimentului de senzor este activă."
              },
              "sensor_fallback": {
                "label": "Numele de rezervă al senzorului",
                "help": "Se folosește când Home Assistant nu oferă numele senzorului."
              },
              "alarm_fallback": {
                "label": "Eticheta de rezervă a alarmei",
                "help": "Text de rezervă când o alarmă declanșată nu are etichetă de senzor."
              },
              "pending_title": {
                "label": "Titlu armare",
                "help": "Se afișează cât timp sistemul numără invers până la starea armată."
              },
              "entry_title": {
                "label": "Titlu întârziere la intrare",
                "help": "Se afișează cât timp se numără invers întârzierea la intrare și alarma mai poate fi dezarmată."
              },
              "pending_default_mode": {
                "label": "Mod de armare de rezervă",
                "help": "Se folosește când lipsește textul modului armat."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Mesaje de împerechere",
            "description": "Deschide etichetele folosite în timpul împerecherii și pentru rezultatele reușită, duplicat sau eșuată.",
            "fields": {
              "pairing_title": {
                "label": "Titlu împerechere",
                "help": "Antetul afișat cât timp modul de împerechere este activ."
              },
              "pairing_result_title": {
                "label": "Titlul rezultatului împerecherii",
                "help": "Antetul afișat după terminarea împerecherii."
              },
              "pairing_success": {
                "label": "Text de împerechere reușită",
                "help": "Textul principal afișat la o împerechere reușită."
              },
              "pairing_duplicate": {
                "label": "Text de împerechere duplicat",
                "help": "Textul principal afișat când senzorul este deja cunoscut."
              },
              "pairing_fail": {
                "label": "Text de împerechere eșuată",
                "help": "Textul principal afișat la o împerechere eșuată."
              }
            }
          },
          "startup_idle": {
            "title": "Pornire și repaus",
            "description": "Deschide textul afișat cât timp panoul pornește, așteaptă ora sau stă în repaus fără a fi încă complet conectat.",
            "fields": {
              "startup_title": {
                "label": "Titlu de întâmpinare",
                "help": "Antetul de sus afișat în timpul ecranului de întâmpinare."
              },
              "startup_line1": {
                "label": "Rândul de întâmpinare 1",
                "help": "Primul rând principal cât timp panoul se conectează."
              },
              "startup_line2": {
                "label": "Rândul de întâmpinare 2",
                "help": "Rândul secundar sub mesajul de întâmpinare."
              },
              "no_time": {
                "label": "Etichetă fără oră",
                "help": "Se afișează când panoul nu are încă un ceas valid."
              },
              "ha_off": {
                "label": "Etichetă HA offline",
                "help": "Se afișează când panoul este alimentat, dar Home Assistant nu este conectat."
              }
            }
          },
          "arming_pin": {
            "title": "Armare și solicitări de PIN",
            "description": "Deschide textul folosit pentru numărătoarea inversă, pregătirea introducerii PIN-ului și fluxul local al tastaturii.",
            "fields": {
              "pending_title": {
                "label": "Titlu armare",
                "help": "Antetul afișat cât timp sistemul numără invers până la modul armat."
              },
              "entry_title": {
                "label": "Titlu întârziere la intrare",
                "help": "Se afișează cât timp se numără invers întârzierea la intrare și alarma mai poate fi dezarmată."
              },
              "pending_default_mode": {
                "label": "Mod de armare de rezervă",
                "help": "Text de rezervă pentru mod, afișat când un anumit mod armat nu este disponibil."
              },
              "pin_ready_title": {
                "label": "Titlul „PIN pregătit”",
                "help": "Antetul afișat după introducerea cifrelor, cât timp panoul așteaptă o acțiune."
              },
              "pin_ready_detail": {
                "label": "Detaliul „PIN pregătit”",
                "help": "Rândul mai mic de indiciu afișat sub antetul „PIN pregătit”."
              },
              "action_selected_title": {
                "label": "Titlul acțiunii selectate",
                "help": "Antet mic afișat după alegerea unei acțiuni de armare sau dezarmare, cât timp panoul așteaptă confirmarea."
              },
              "pin_confirm_detail": {
                "label": "Detaliu de confirmare",
                "help": "Rândul mai mic de indiciu afișat după alegerea unei acțiuni, de obicei cerând utilizatorului să introducă PIN-ul și să confirme cu #."
              },
              "pinless_confirm_detail": {
                "label": "Detaliu de confirmare fără PIN",
                "help": "Rând de indiciu afișat cât timp o acțiune fără PIN așteaptă confirmarea."
              },
              "cmd_pin_entry": {
                "label": "Eticheta introducerii PIN-ului",
                "help": "Textul suprapunerii de comandă afișat cât se introduc cifrele."
              },
              "cmd_pin_ready": {
                "label": "Eticheta „PIN pregătit”",
                "help": "Textul suprapunerii de comandă folosit când fluxul tastaturii raportează că PIN-ul este pregătit."
              }
            }
          },
          "sensor_alarm": {
            "title": "Suprapuneri de senzori și alarmă",
            "description": "Deschide etichetele folosite când pe ecran apare activitate de senzor, starea de alarmă de rezervă sau suprapuneri generale de comandă.",
            "fields": {
              "sensor_title": {
                "label": "Titlul evenimentului de senzor",
                "help": "Antetul afișat deasupra suprapunerii curente de senzor sau eveniment."
              },
              "sensor_fallback": {
                "label": "Numele de rezervă al senzorului",
                "help": "Se folosește când numele senzorului nu este disponibil din Home Assistant."
              },
              "alarm_fallback": {
                "label": "Eticheta de rezervă a alarmei",
                "help": "Etichetă de rezervă folosită când panoul are nevoie de un nume general de alarmă."
              },
              "command_title": {
                "label": "Titlul comenzii",
                "help": "Antetul afișat deasupra mesajelor temporare de comandă sau acțiune."
              }
            }
          },
          "pairing": {
            "title": "Mesaje de împerechere",
            "description": "Deschide textul folosit în modul de împerechere și pentru rezultatele reușită, duplicat sau eșuată.",
            "fields": {
              "pairing_title": {
                "label": "Titlu împerechere",
                "help": "Antetul afișat cât timp modul de împerechere este activ."
              },
              "pairing_result_title": {
                "label": "Titlul rezultatului împerecherii",
                "help": "Antetul afișat la prezentarea rezultatului împerecherii."
              },
              "pairing_success": {
                "label": "Text de împerechere reușită",
                "help": "Textul principal al rezultatului la o împerechere reușită."
              },
              "pairing_duplicate": {
                "label": "Text de împerechere duplicat",
                "help": "Textul principal al rezultatului când senzorul este deja cunoscut."
              },
              "pairing_fail": {
                "label": "Text de împerechere eșuată",
                "help": "Textul principal al rezultatului când împerecherea eșuează."
              }
            }
          },
          "commands": {
            "title": "Etichete de comenzi și acțiuni",
            "description": "Deschide etichetele scurte de feedback local când panoul se trezește, se conectează, pierde Wi-Fi, execută acțiuni sau citește evenimente RFID/amprentă.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panou pregătit",
                "help": "Se afișează când panoul a pornit și este pregătit."
              },
              "cmd_waiting_for_ha": {
                "label": "Se așteaptă HA",
                "help": "Se afișează cât timp o comandă așteaptă Home Assistant sau când conexiunea API nu este disponibilă."
              },
              "cmd_ha_connected": {
                "label": "HA conectat",
                "help": "Se afișează când conexiunea la API-ul HA revine."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi pierdut",
                "help": "Se afișează când panoul pierde conexiunea Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Intrare ștearsă",
                "help": "Se afișează după ce acțiunea de ștergere a intrării a șters PIN-ul tastat."
              },
              "cmd_disarm_first": {
                "label": "Atenție: dezarmează mai întâi",
                "help": "Se afișează la o încercare de armare cât timp alarma este declanșată."
              },
              "cmd_arm_home": {
                "label": "Armează (acasă)",
                "help": "Eticheta acțiunii afișată când panoul cere „Armează (acasă)”."
              },
              "cmd_arm_away": {
                "label": "Armează (plecat)",
                "help": "Eticheta acțiunii afișată când panoul cere „Armează (plecat)”."
              },
              "cmd_arm_night": {
                "label": "Armează (noapte)",
                "help": "Eticheta acțiunii afișată când panoul cere „Armează (noapte)”."
              },
              "cmd_arm_vacation": {
                "label": "Armează (vacanță)",
                "help": "Eticheta acțiunii afișată când panoul cere „Armează (vacanță)”."
              },
              "cmd_arm_custom_bypass": {
                "label": "Ocolire personalizată",
                "help": "Eticheta acțiunii afișată când panoul cere ocolirea personalizată."
              },
              "cmd_disarm": {
                "label": "Dezarmează",
                "help": "Eticheta acțiunii afișată când panoul cere „Dezarmează”."
              },
              "cmd_pairing": {
                "label": "Acțiune de împerechere",
                "help": "Eticheta acțiunii afișată când panoul pornește împerecherea."
              },
              "cmd_no_action": {
                "label": "Nicio acțiune",
                "help": "Se afișează când o tastă sau un buton este mapat intenționat să nu facă nimic."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Se afișează când este citit un tag RFID/NFC."
              },
              "cmd_finger": {
                "label": "Scanează degetul",
                "help": "Se afișează cât timp cititorul de amprente așteaptă un deget."
              },
              "cmd_finger_ok": {
                "label": "Deget recunoscut",
                "help": "Se afișează când cititorul de amprente raportează o potrivire reușită."
              },
              "cmd_finger_fail": {
                "label": "Deget nerecunoscut",
                "help": "Se afișează când cititorul de amprente raportează că nu s-a găsit nicio potrivire."
              }
            }
          }
        },
        "types": {
          "relay": "Punte receptor RF pe ESP32 care transmite rafale de 433 MHz stocate în buffer către Home Assistant.",
          "state_checker": "Panou de activitate a alarmei pe ESP32, cu un LED pe senzor și un ecran de stare comun.",
          "alarm_panel": "Panou de alarmă pe ESP32 cu tastatură și ecran, cu butoane opționale, RC522 și cititor de amprente.",
          "credential_reader": "Cititor NFC/amprente de sine stătător pe ESP32, cu feedback local de stare opțional."
        }
      }
    },
    "validation": {
      "required": "Obligatoriu",
      "invalid": "Nevalid"
    },
    "dialogs": {
      "confirmDelete": "Confirmă ștergerea",
      "confirm": "Confirmă"
    },
    "notifications": {
      "title": "Notificări",
      "general": {
        "label": "General",
        "shortcuts": {
          "title": "Scurtături",
          "devices": {
            "title": "Dispozitive",
            "description": "Verifică dispozitivele de notificare și comportamentul de suprascriere a volumului.",
            "action": "Deschide dispozitivele"
          },
          "groups": {
            "title": "Grupuri",
            "description": "Creează și întreține grupuri de notificare.",
            "action": "Deschide grupurile"
          },
          "rules": {
            "title": "Reguli",
            "description": "Alege cine primește fiecare eveniment de alarmă.",
            "action": "Deschide regulile"
          },
          "escalation": {
            "title": "Escaladare",
            "description": "Contactează destinații suplimentare dacă un incident de alarmă sau SOS rămâne nerezolvat.",
            "action": "Deschide escaladarea"
          },
          "reminder": {
            "title": "Memento",
            "description": "Configurează notificările-memento pentru alarma încă declanșată.",
            "action": "Deschide mementoul"
          },
          "messageEditor": {
            "title": "Editor de mesaje",
            "description": "Personalizează textul notificărilor pe limbă și pe eveniment.",
            "action": "Deschide editorul de mesaje"
          },
          "actionable": {
            "title": "Notificări cu acțiuni",
            "description": "Permite notificărilor mobile de încredere să ofere acțiuni sigure de alarmă și SOS.",
            "action": "Deschide notificările cu acțiuni"
          }
        }
      },
      "devices": {
        "label": "Dispozitive",
        "defaultMode": "Modul implicit de notificare",
        "defaultModeHelp": "Folosit pentru fiecare tip de notificare care nu are propriul mod pe acest dispozitiv, inclusiv Alarmă declanșată și Memento pentru alarma încă declanșată. Un comportament de gravitate pe care nu l-ai schimbat urmează acest mod și nu este niciodată mai zgomotos.",
        "severity": {
          "warning": "Avertisment",
          "info": "Info",
          "critical": "Critic",
          "emergency": "Urgență"
        },
        "severityBehavior": {
          "title": "Comportament în funcție de gravitate",
          "description": "Alege dacă fiecare nivel de gravitate trimite notificări silențioase, cu vibrație sau cu sunet.",
          "osWarning": "Sistemele de operare ale telefoanelor pot aplica în continuare propriile reguli de sunet și de concentrare, dacă suprascrierea volumului nu este activată.",
          "resetDefaults": "Resetează valorile implicite"
        },
        "volumeOverride": {
          "title": "Suprascrierea volumului",
          "description": "Folosește payload-uri de notificare critice pentru nivelurile de gravitate selectate, când modul efectiv este Sunet.",
          "allow": "Permite suprascrierea volumului/dispozitivului",
          "severities": "Niveluri de gravitate suprascrise",
          "profile": "Profilul de suprascriere",
          "profileCritical": "Notificare critică",
          "profileAndroidAlarmStream": "Flux de alarmă Android",
          "profileIosCritical": "Alertă critică iOS",
          "warning": "Activează doar pentru nivelurile de gravitate ale alarmei care trebuie să treacă peste comportamentul normal al volumului dispozitivului.",
          "test": "Trimite o notificare critică de test",
          "testSent": "Notificarea de test a fost trimisă.",
          "testFailed": "Notificarea de test a eșuat.",
          "lastTest": "Detaliile ultimului test",
          "effectiveMode": "Modul efectiv",
          "overrideActive": "Suprascriere activă",
          "service": "Serviciu",
          "payloadPreview": "Previzualizarea payload-ului",
          "platformUnknownChooseProfile": "Platforma nu a fost detectată. Alege manual Flux de alarmă Android sau Alertă critică iOS pentru un comportament de suprascriere fiabil."
        },
        "platform": {
          "title": "Platformă",
          "detected": "Platforma detectată",
          "effective": "Platforma efectivă",
          "source": "Sursă",
          "confidence": {
            "label": "Încredere",
            "high": "Ridicată",
            "medium": "Medie",
            "low": "Scăzută",
            "unknown": "Necunoscută"
          },
          "override": "Suprascrierea platformei",
          "auto": "Detectare automată",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Necunoscută / prudentă",
          "help": "Detectarea automată folosește metadatele aplicației mobile Home Assistant, când sunt disponibile. Dacă detectarea este greșită, alege manual Android sau iOS.",
          "detectedAndroidRecommendation": "Profil de suprascriere recomandat: Flux de alarmă Android.",
          "detectedIosRecommendation": "Profil de suprascriere recomandat: Alertă critică iOS.",
          "unknownWarning": "Platforma nu a fost detectată. Alege manual Flux de alarmă Android sau Alertă critică iOS pentru un comportament de suprascriere fiabil.",
          "profileMismatchWarning": "Profilul selectat nu se potrivește cu platforma detectată. RUBISE va respecta în continuare profilul tău explicit.",
          "sources": {
            "mobile_app_device_info": "Informații dispozitiv aplicație mobilă",
            "mobile_app_entities": "Entități ale aplicației mobile",
            "service_name": "Numele serviciului notify",
            "device_id": "ID dispozitiv",
            "manual": "Suprascriere manuală",
            "auto": "Detectare automată",
            "unknown": "Necunoscut"
          }
        },
        "defaultModeClarification": "Un mod ales pentru un tip de notificare câștigă întotdeauna. Altfel, notificările de alarmă, întârziere la intrare, armare și memento folosesc acest mod implicit, indiferent de gravitatea setată de modul armat sau de Editorul de mesaje. Regulile SOS și Alertă senzor folosesc comportamentul de gravitate de mai jos.",
        "receipts": {
          "title": "Urmărirea confirmărilor de primire Companion",
          "description": "Când este acceptat, cere aplicației Home Assistant Companion să confirme că telefonul a primit această notificare. Aceasta nu dovedește că utilizatorul a citit-o.",
          "automatic": "Automat",
          "request": "Cere întotdeauna",
          "disabled": "Dezactivat"
        },
        "setupMoved": {
          "open": "Deschide Dispozitivele de notificare",
          "enabled": "{{count}} de activate",
          "enabled_one": "{{count}} activată",
          "enabled_few": "{{count}} activate",
          "removed": "{{count}} de eliminate",
          "removed_one": "{{count}} eliminată",
          "removed_few": "{{count}} eliminate",
          "total": "{{count}} de destinații active",
          "total_one": "{{count}} destinație activă",
          "total_few": "{{count}} destinații active",
          "title": "Configurarea dispozitivelor de notificare s-a mutat",
          "help": "Grupurile, regulile de evenimente, politicile de escaladare, șabloanele din Editorul de mesaje și istoricul notificărilor rămân în Notificări.",
          "description": "Descoperirea dispozitivelor, preferințele de livrare, testarea, repararea, securitatea Companion și eliminarea sunt acum gestionate împreună în Dispozitive."
        },
        "lockScreenPrivacy": {
          "full": "Arată tot conținutul",
          "title": "Confidențialitate pe ecranul de blocare",
          "hide_sensitive": "Ascunde detaliile sensibile",
          "generic": "Arată o alertă generică de alarmă",
          "hide_names": "Ascunde numele utilizatorilor și ale senzorilor",
          "duress": "Notificările de constrângere folosesc întotdeauna o alertă generică discretă și nu expun niciodată acțiuni sau conținut media.",
          "companionNote": "În aplicația Companion, acest text înlocuiește întreaga alertă, nu doar vizualizarea de pe ecranul de blocare, iar alertele ascunse nu au butoane sau imagini. O copie Companion a unui telefon trecut la RUBISE urmează și ea setarea mai strictă RUBISE.",
          "description": "Alege ce poate dezvălui aplicația RUBISE înainte ca telefonul să fie deblocat. Inboxul autoritar de notificări rămâne neschimbat."
        },
        "alarmPresentation": {
          "title": "Alertă de alarmă declanșată",
          "description": "Cum afișează acest dispozitiv o alarmă declanșată sau un SOS. Alertele de constrângere rămân întotdeauna discrete.",
          "defaultsPanel": "Panourile de alarmă pornesc cu o alertă pe tot ecranul și cu sirena alarmei.",
          "defaultsPersonal": "Telefoanele personale pornesc cu o notificare normală.",
          "style": "Stilul alertei",
          "styles": {
            "notification": "Notificare",
            "full_screen": "Pe tot ecranul, peste ecranul de blocare"
          },
          "sound": "Sunet",
          "sounds": {
            "default": "La fel ca setările notificărilor",
            "alarm": "Sirena alarmei",
            "notification": "Sunet de notificare",
            "vibrate": "Doar vibrație",
            "silent": "Silențios"
          },
          "persistent": "Păstrează până este tratată",
          "repeatSound": "Repetă sunetul până la deschidere",
          "reset": "Folosește valorile implicite"
        },
        "actionInput": {
          "title": "Butoanele alarmei",
          "description": "Cum confirmă acest telefon Dezarmează, Oprește sirena și Alarmă falsă dintr-o notificare. PIN-ul alarmei este suficient, chiar și de pe ecranul de blocare.",
          "noScreenLock": "Acest telefon nu are blocare de ecran, așa că se folosește tastatura PIN până setezi una.",
          "methods": {
            "device_unlock": "Deblochează acest telefon (fără PIN)",
            "pin_keypad": "Fereastră pop-up cu tastatură PIN",
            "pin_reply": "Tastează PIN-ul în notificare"
          }
        },
        "receives": {
          "title": "Ce primește acest dispozitiv",
          "description": "Proprietarul fiecărui telefon le poate schimba din aplicația RUBISE. Alertele de siguranță și alertele marcate de tine ca fiind mereu active nu pot fi dezactivate.",
          "loadFailed": "Lista nu a putut fi încărcată. Încearcă din nou.",
          "skipOwnActions": "Omite acțiunile proprii",
          "skipOwnActionsHelp": "Nu notifica acest dispozitiv când el însuși a armat sau a dezarmat alarma. Alarmele, SOS-ul și eșecurile ajung întotdeauna.",
          "reasons": {
            "groups": "Din {groups}",
            "direct": "Numit în regulă",
            "sensorRules": "Din regulile {rules}",
            "safety": "Mereu activ pentru siguranță",
            "admin": "Mereu activ (setat de tine)",
            "opt_in": "Nu este trimisă grupurilor lui; proprietarul o poate activa",
            "rule_off": "Dezactivată în reguli",
            "admins_only": "Doar administratorii o pot activa",
            "not_offered": "Nu este oferită acestui dispozitiv"
          },
          "viaPerson": "ca {{name}}"
        },
        "phoneSettings": {
          "title": "Acest telefon își aplică propriile setări de notificare",
          "upToDate": "La zi cu Home Assistant",
          "waiting": "Se așteaptă ca telefonul să sincronizeze ultimele modificări"
        }
      },
      "groupTab": "Grupuri",
      "rules": "Reguli",
      "reminder": "Memento",
      "enableNotifications": "Activează notificările",
      "enableNotificationsHelp": "Permite RUBISE Home Alarm să trimită notificări către destinațiile configurate.",
      "noTargets": "Nu este configurată nicio destinație de notificare.",
      "silent": "Silențios",
      "vibrate": "Vibrație",
      "sound": "Sunet",
      "sameAsNotificationMode": "La fel ca modul notificării",
      "customEventMeta": "Eveniment personalizat: {{event}}",
      "notificationLanguage": "Limba notificărilor",
      "delivery": "Livrare",
      "deliveryHelp": "Această destinație trimite evenimente personalizate, în loc de notificări mobile.",
      "notificationMode": "Modul de notificare",
      "notificationModeHelp": "Controlează cum primește acest dispozitiv notificările.",
      "escalation": "Escaladare",
      "escalationHelp": "Repetă notificările cât timp alarma rămâne activă.",
      "repeatInterval": "Interval de repetare (secunde)",
      "maxRepeats": "Număr maxim de repetări",
      "maxRepeatsHelp": "0 = repetă până când alarma nu mai este activă.",
      "escalationOverride": "Modul de escaladare",
      "virtualAllHelp": "Grup virtual care conține fiecare dispozitiv de notificare activat.",
      "builtInGroupHelp": "Grup încorporat, gestionat de RUBISE Home Alarm.",
      "customGroupHelp": "Grup personalizat de destinații de notificare.",
      "noDevices": "Niciun dispozitiv.",
      "noEnabledDevices": "Niciun dispozitiv activat.",
      "customGroups": "Grupuri personalizate",
      "customGroupsHelp": "Creează grupuri de notificare reutilizabile pentru reguli.",
      "addGroup": "Adaugă grup",
      "editGroup": "Editează grupul",
      "addNotificationGroup": "Adaugă grup de notificare",
      "groupName": "Numele grupului",
      "groupNameRequired": "Numele grupului este obligatoriu.",
      "internalKey": "Cheie internă",
      "builtInFixedKey": "Acest grup încorporat folosește o cheie fixă.",
      "members": "Membri",
      "noTargetsConfigured": "Nicio destinație configurată.",
      "nobody": "Nimeni",
      "ruleHelp": "Alege ce grupuri sau dispozitive primesc fiecare tip de eveniment.",
      "disabled": "dezactivat",
      "enabled": "activat",
      "notifyGroups": "Notifică grupurile",
      "stillTriggeredReminder": "Memento de activitate pentru alarma încă declanșată",
      "stillTriggeredReminderHelp": "După pauza între memento-uri, trimite un memento cât timp alarma rămâne declanșată. Păstrează cerută activitatea nouă a senzorilor pentru mementourile condiționate de activitate sau dezactivează-o pentru mementouri cu temporizator.",
      "requireNewSensorEvent": "Cere activitate nouă a senzorilor",
      "requireNewSensorEventHelp": "Când este activat, mementourile sunt trimise doar după ce apare o activitate nouă a senzorilor după pauză. Dezactivează pentru a trimite mementouri bazate pe temporizator, cât timp alarma rămâne declanșată.",
      "useWatchdogDelay": "Folosește timpul de expirare al declanșării ca pauză",
      "useWatchdogDelayHelp": "Folosește timpul de expirare al declanșării din modul armat drept pauză a mementoului de activitate.",
      "customDelay": "Pauza mementoului de activitate (secunde)",
      "eventTypes": {
        "alarm_triggered": "Alarmă declanșată",
        "alarm_armed": "Alarmă armată",
        "alarm_disarmed": "Alarmă dezarmată",
        "failed_pin": "PIN eșuat",
        "locked_out": "Cont blocat",
        "sensor_anomaly": "Anomalie de senzor",
        "sos_triggered": "SOS / constrângere",
        "entry_delay_started": "Întârzierea la intrare a început",
        "alarm_still_triggered_reminder": "Alarma este încă declanșată (memento)",
        "sensor_offline": "Senzor offline",
        "sensor_battery_low": "Baterie descărcată la senzor",
        "sensor_tamper": "Sabotaj la senzor",
        "sensor_alert": "Alerte senzori",
        "armed_with_open_sensors": "Armat cu senzori deschiși"
      },
      "groups": {
        "builtin": {
          "all": "Toate dispozitivele",
          "securityAdmin": "Administrator de securitate"
        }
      },
      "notifyGroupsLabel": "Notifică grupurile",
      "modes": {
        "silent": "Silențios",
        "vibrate": "Vibrație",
        "sound": "Sunet"
      },
      "messageEditor": {
        "title": "Editor de mesaje",
        "description": "Personalizează titlurile și mesajele notificărilor. Șabloanele pot fi suprascrise global, pe limbă, sau pentru un anumit dispozitiv de notificare. Dacă un șablon personalizat este nevalid, RUBISE revine la valorile implicite sigure, astfel încât notificările să nu fie niciodată blocate.",
        "enableCustomTemplates": "Activează șabloanele personalizate de mesaje",
        "enableCustomTemplatesHelp": "Când este dezactivat, RUBISE folosește valorile implicite încorporate ale limbii pentru fiecare notificare.",
        "language": {
          "label": "Limbă",
          "devicesUsing": "{count} dispozitiv(e) folosesc această limbă de notificare.",
          "impact": "Modificările de aici afectează {count} dispozitiv(e), dacă nu au propria suprascriere de dispozitiv."
        },
        "eventType": {
          "label": "Tipul evenimentului",
          "defaultDescription": "Șablonul pentru acest eveniment de notificare."
        },
        "editor": "Șablon",
        "titleField": "Titlu",
        "messageField": "Mesaj",
        "subtitleField": "Subtitlu",
        "imageField": "Imaginea notificării",
        "imageHelp": "Cale opțională Home Assistant care începe cu /api/ sau /local/. RUBISE descarcă o singură imagine direct, cu contul conectat; redirecționările, tipurile neacceptate și fișierele de peste 2 MB sunt respinse.",
        "imagePreview": "Imagine: {path}",
        "advancedActions": "Etichete opționale pentru acțiuni",
        "primaryAction": "Eticheta acțiunii principale",
        "secondaryAction": "Eticheta acțiunii secundare",
        "actionLabelsHelp": "Etichetele acțiunilor sunt salvate pentru platformele de notificare acceptate. Lasă gol pentru a moșteni valorile implicite.",
        "placeholders": {
          "title": "Substituenți disponibili",
          "description": "Apasă pe un substituent pentru a-l copia. Sunt permiși doar substituenții din listă; cei necunoscuți sau nesiguri sunt respinși la validare. Folosește substituenți de etichete traduse, precum {mode_label}, {alarm_state_label} și {severity_label}, pentru un text ușor de înțeles de destinatar.",
          "translatedLabels": "Etichete traduse",
          "translatedLabelsHelp": "Folosește-le pentru stările alarmei, moduri, gravitate, tipuri de senzori, surse, acțiuni, rezultate și motive, în limba de notificare selectată.",
          "namesAndIds": "Nume și ID-uri",
          "namesAndIdsHelp": "Nume și identificatori din eveniment, precum detalii despre senzor, zonă, utilizator, incident, regulă sau program.",
          "timing": "Moment",
          "timingHelp": "Substituenții de timp lizibili, precum {duration_text} și {remaining_text}, sunt localizați în limba de notificare selectată.",
          "rawAdvanced": "Valori brute avansate",
          "rawAdvancedHelp": "Substituenții bruți pot fi utili pentru diagnosticare sau automatizări externe, dar pot afișa ID-uri stocate, precum armed_home.",
          "other": "Alți substituenți",
          "otherHelp": "Valori sigure suplimentare, acceptate de acest eveniment de notificare."
        },
        "preview": {
          "title": "Previzualizare",
          "action": "Previzualizează mesajul",
          "ok": "Previzualizare OK",
          "invalid": "Șablon nevalid"
        },
        "defaultPreview": "Valoarea implicită a limbii",
        "customPreview": "Previzualizare personalizată",
        "resetEvent": "Resetează evenimentul",
        "resetLanguage": "Resetează limba",
        "resetAll": "Resetează toate șabloanele",
        "sendTest": "Trimite test",
        "testTarget": "Destinația testului",
        "selectTarget": "Alege un dispozitiv sau un grup",
        "testHelp": "Trimite o notificare de test cu date de eveniment de exemplu. Direcționarea și comportamentul de gravitate rămân neschimbate.",
        "testSent": "Notificarea de test a fost trimisă.",
        "saved": "Șablonul de notificare a fost salvat.",
        "futureReady": "Acest tip de eveniment este disponibil pentru șabloane, dar este posibil să nu fie încă emis de fluxul curent.",
        "emergencyWarning": "Mesajele SOS, de constrângere și de alarmă declanșată sunt mesaje de urgență. Păstrează-le clare și ușor de recunoscut.",
        "fallback": {
          "custom": "Se folosește un șablon personalizat",
          "languageDefault": "Se folosește valoarea implicită a limbii",
          "englishDefault": "Se folosește valoarea implicită în engleză",
          "hardcoded": "Se folosește alternativa de urgență"
        },
        "validation": {
          "empty_required": "Acest câmp este obligatoriu pentru acest eveniment de urgență",
          "unsupported_syntax": "Sunt acceptați doar substituenți simpli {name}. Parantezele, | și ; nu sunt permise.",
          "invalid_media_path": "Folosește o cale sigură de imagine Home Assistant /api/ sau /local/",
          "media_placeholders_not_supported": "Căile imaginilor nu pot conține substituenți",
          "unknown_placeholder": "Substituent necunoscut",
          "sensitive_placeholder": "Substituenții sensibili nu sunt permiși",
          "too_long": "Textul este prea lung",
          "missing_recommended_placeholder": "Lipsește un substituent recomandat",
          "critical_terms_missing": "Șabloanele de urgență trebuie să menționeze clar tipul urgenței",
          "target_required": "Alege o destinație de test",
          "save_failed": "Salvarea a eșuat",
          "preview_failed": "Previzualizarea a eșuat",
          "test_failed": "Testul a eșuat",
          "invalid": "Șablon nevalid",
          "errorTitle": "Eroare de șablon",
          "raw_duration_seconds": "Aceasta folosește secunde brute. Folosește {duration_text} sau {remaining_text} pentru o notificare mai naturală.",
          "raw_enum_placeholder": "Acest substituent inserează o valoare internă. Folosește substituentul *_label corespunzător pentru un text de notificare tradus."
        },
        "importExport": "Import / Export",
        "importExportHelp": "Exportă doar suprascrierile personalizate. Importurile sunt validate înainte de a le înlocui pe cele curente.",
        "exportTemplates": "Exportă șabloanele",
        "importTemplates": "Importă șabloanele",
        "importJson": "JSON-ul șabloanelor",
        "importInvalidJson": "Importul de șabloane trebuie să fie JSON valid.",
        "importFailed": "Importul șabloanelor a eșuat.",
        "importSucceeded": "Importul șabloanelor s-a finalizat.",
        "loadFailed": "Încărcarea șabloanelor de notificare a eșuat.",
        "updateFailed": "Actualizarea șabloanelor de notificare a eșuat.",
        "resetFailed": "Resetarea șabloanelor de notificare a eșuat.",
        "exportFailed": "Exportul șabloanelor a eșuat.",
        "scope": {
          "label": "Domeniul editării",
          "language": "Limbă",
          "device": "Dispozitiv"
        },
        "device": {
          "label": "Dispozitiv",
          "fallback": "Limba dispozitivului: {language}. Ordinea de rezervă: suprascrierea dispozitivului, apoi suprascrierea limbii, apoi valoarea implicită a limbii, apoi valoarea implicită în engleză.",
          "inheritsLanguage": "Acest dispozitiv moștenește în prezent șablonul personalizat {language}, până când salvezi o suprascriere de dispozitiv."
        },
        "titleTemplate": {
          "label": "Șablonul titlului"
        },
        "bodyTemplate": {
          "label": "Șablonul mesajului"
        },
        "resetDevice": "Resetează dispozitivul",
        "fallbackChain": "Suprascrierea dispozitivului -> suprascrierea limbii -> valoarea implicită a limbii -> valoarea implicită în engleză -> alternativa de urgență",
        "statusHelp": "Șablonul selectat urmează automat lanțul de alternative. Textul personalizat nevalid este ignorat la livrare.",
        "actions": {
          "save": "Salvează suprascrierea",
          "reset": "Resetează la valoarea implicită",
          "test": "Trimite o notificare de test",
          "import": "Importă șabloanele",
          "export": "Exportă șabloanele",
          "saveLanguageOverride": "Salvează suprascrierea limbii",
          "saveDeviceOverride": "Salvează suprascrierea dispozitivului",
          "resetThisEvent": "Resetează acest eveniment",
          "resetSelectedLanguage": "Resetează limba selectată",
          "resetSelectedDevice": "Resetează dispozitivul selectat",
          "resetAllCustomTemplates": "Resetează toate șabloanele personalizate"
        },
        "status": {
          "usingDefault": "Se folosește valoarea implicită",
          "languageOverride": "Suprascriere personalizată de limbă activă",
          "deviceOverride": "Suprascriere personalizată de dispozitiv activă",
          "deviceAndLanguageOverride": "Suprascriere de dispozitiv activă; există și o suprascriere de limbă",
          "inheritsLanguageOverride": "Se moștenește suprascrierea limbii",
          "invalidIgnored": "Suprascriere nevalidă ignorată",
          "unsavedChanges": "Modificări nesalvate",
          "languageOverrideActive": "Suprascriere personalizată de limbă activă",
          "deviceOverrideActive": "Suprascriere personalizată de dispozitiv activă",
          "languageOverrideAvailable": "Suprascriere de limbă disponibilă"
        },
        "errors": {
          "unknownPlaceholder": "Substituent necunoscut",
          "noDevices": "Încă nu este configurat niciun dispozitiv de notificare. Adaugă un dispozitiv de notificare înainte de a crea suprascrieri de mesaje specifice dispozitivelor.",
          "saveFailed": "Salvarea a eșuat",
          "previewFailed": "Previzualizarea a eșuat"
        },
        "confirmReset": {
          "title": "Resetezi șablonul de notificare?",
          "body": "Resetezi această suprascriere la valoarea moștenită? Livrarea va continua să folosească lanțul de alternative.",
          "allBody": "Resetezi toate șabloanele personalizate de notificare? Valorile implicite încorporate ale limbii sunt păstrate."
        },
        "mode": {
          "languageTemplates": "Șabloane pe limbă",
          "deviceTemplates": "Șabloane pe dispozitiv"
        },
        "languageList": {
          "title": "Șabloane pe limbă",
          "deviceCount": "{count} dispozitiv(e)",
          "customCount": "{count} șablon(oane) personalizat(e)",
          "usingDefaults": "Se folosesc valorile implicite"
        },
        "deviceList": {
          "title": "Șabloane pe dispozitiv",
          "customCount": "{count} suprascriere(i) de dispozitiv",
          "usingInherited": "Se folosesc șabloanele de limbă/implicite"
        },
        "inheritedPreview": "Alternativă moștenită",
        "devicePreview": "Previzualizare personalizată a dispozitivului",
        "resetOptions": "Opțiuni de resetare",
        "resetOptionsHelp": "Acțiunile de resetare elimină doar suprascrierile personalizate. Valorile implicite încorporate și comportamentul sigur de rezervă rămân disponibile.",
        "fallbackOrder": {
          "title": "Ordinea alternativelor",
          "view": "Vezi ordinea alternativelor",
          "deviceOverride": "Suprascrierea dispozitivului",
          "languageOverride": "Suprascrierea limbii",
          "languageDefault": "Valoarea implicită a limbii",
          "englishDefault": "Valoarea implicită în engleză",
          "emergencyFallback": "Alternativa de urgență"
        },
        "warnings": {
          "title": "Avertisment despre șablon",
          "saveAnyway": "Salvează oricum",
          "ignoreForTemplate": "Ignoră pentru acest șablon",
          "insertPlaceholder": "Inserează {placeholder}",
          "missingPlaceholder": {
            "title": "Lipsește un substituent recomandat: {placeholder}",
            "description": "Acest substituent inserează starea alarmei sau valoarea evenimentului, traduse de RUBISE, precum Declanșată, Armat Acasă sau Dezarmat. Îi poate ajuta pe destinatari să înțeleagă ce a cauzat notificarea, dar îl poți omite dacă formularea ta personalizată este mai clară."
          },
          "emergencyClarity": {
            "title": "Avertisment de claritate pentru urgență",
            "description": "Această notificare este folosită pentru situații de SOS, constrângere, panică sau urgență. Fă clar pentru destinatar tipul de urgență. Poți folosi {incident_type}, {source}, {time} sau propria formulare clară în această limbă."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} arată valoarea stocată, nu textul tradus",
            "description": "Aceasta inserează valoarea internă, precum armed_home. Folosește {replacement} când destinatarii trebuie să vadă textul în limba lor de notificare."
          }
        },
        "stateLabels": {
          "title": "Etichetele stărilor",
          "description": "{alarm_state_label}, {mode_label} și {severity_label} folosesc etichetele traduse ale RUBISE pentru limba de notificare selectată. Substituenții bruți, precum {mode}, rămân disponibili pentru șabloane avansate sau de diagnosticare.",
          "triggered": "Declanșată",
          "armedHome": "Armat Acasă",
          "armedAway": "Armat Plecat",
          "disarmed": "Dezarmat",
          "pending": "În așteptare",
          "sosTriggered": "SOS / Constrângere declanșat",
          "sosCleared": "SOS / Constrângere rezolvat"
        },
        "unsaved": {
          "title": "Modificări nesalvate ale șablonului",
          "body": "Ai modificări nesalvate ale șablonului. Salvează-le, renunță la ele sau anulează pentru a continua editarea.",
          "save": "Salvează",
          "discard": "Renunță",
          "cancel": "Anulează"
        },
        "actionLabels": {
          "acknowledge": "Confirmă",
          "arm": "Armează",
          "arm_now": "Armează acum",
          "clear": "Rezolvă",
          "clear_with_pin": "Rezolvă cu PIN",
          "disarm": "Dezarmează",
          "disarm_with_pin": "Dezarmează cu PIN",
          "false_alarm": "Alarmă falsă",
          "false_alarm_with_pin": "Alarmă falsă (PIN)",
          "open": "Acțiunea Deschide",
          "open_rubise": "Deschide RUBISE",
          "silence": "Acțiunea Oprește sirena",
          "silence_siren": "Oprește sirena",
          "silence_siren_with_pin": "Oprește sirena (PIN)"
        },
        "delivery": {
          "title": "Comportamentul de livrare",
          "description": "Alege cum este livrat acest eveniment. Aceasta controlează comportamentul silențios, cu vibrație, cu sunet și cel de suprascriere a volumului, nu textul mesajului.",
          "resolved": "Livrare rezolvată: {behavior} din {source}.",
          "preview": "Livrare: {behavior} din {source}.",
          "guideTitle": "Ghid despre comportamentul de livrare",
          "guide": "Valoarea implicită a evenimentului păstrează comportamentul recomandat de RUBISE pentru tipul de notificare selectat. Valoarea implicită a dispozitivului folosește modul implicit Silențios, Vibrație sau Sunet al fiecărui dispozitiv țintă. Opțiunile de gravitate folosesc tabelul de comportament pe gravitate al acelui dispozitiv și pot folosi suprascrierea volumului, dacă dispozitivul o permite.",
          "options": {
            "inherit": "Folosește valoarea implicită a evenimentului",
            "device_default": "Folosește modul implicit al dispozitivului",
            "info": "Info",
            "warning": "Avertisment",
            "critical": "Critic",
            "emergency": "Urgență",
            "rule_severity": "Folosește gravitatea regulii"
          },
          "optionDescriptions": {
            "inherit": "Folosește comportamentul implicit de livrare al RUBISE pentru acest tip de eveniment.",
            "device_default": "Folosește modul implicit de notificare al fiecărui dispozitiv țintă. Aceasta este calea normală a ciclului de viață al alarmei.",
            "info": "Livrează ca Info, folosind comportamentul de gravitate Info al fiecărui dispozitiv.",
            "warning": "Livrează ca Avertisment, folosind comportamentul de gravitate Avertisment al fiecărui dispozitiv.",
            "critical": "Livrează ca Critic, folosind comportamentul de gravitate Critic al fiecărui dispozitiv.",
            "emergency": "Livrează ca Urgență, folosind comportamentul de gravitate Urgență al fiecărui dispozitiv.",
            "rule_severity": "Folosește gravitatea purtată de regula Alertei de senzor sau de contextul evenimentului."
          },
          "sources": {
            "runtime_override": "suprascriere din previzualizare",
            "device_override": "suprascriere de dispozitiv",
            "language_override": "suprascriere de limbă",
            "event_default": "valoarea implicită a evenimentului",
            "safe_fallback": "alternativă sigură"
          },
          "testResult": "Ultimul test a folosit {behavior} din {source}. Mod efectiv: {mode}. Suprascrierea volumului: {override}.",
          "ruleSeverityUnavailable": "Gravitatea regulii este afișată doar pentru tipurile de notificare care au o gravitate de regulă sau de eveniment, precum Alerte senzori.",
          "recommendations": {
            "general": "Folosește valoarea implicită a evenimentului, dacă acest eveniment nu are nevoie de o suprascriere deliberată a livrării.",
            "alarm": "Recomandat pentru evenimentele ciclului de viață al alarmei: Folosește modul implicit al dispozitivului, astfel încât notificările legate de alarmă să urmeze modul implicit de notificare al fiecărui dispozitiv.",
            "sos": "Recomandat pentru evenimentele SOS / Constrângere: gravitatea Urgență, cu excepția cazului în care o politică de constrângere silențioasă păstrează intenționat livrarea discretă.",
            "sensorAlert": "Recomandat pentru Alerte senzori: Folosește gravitatea regulii, astfel încât fiecare regulă de alertă să decidă dacă notificarea este info, avertisment, critică sau de urgență."
          },
          "selected": "Selectat: {behavior}",
          "useEventDefaultWithValue": "Folosește valoarea implicită a evenimentului · {behavior}",
          "useInheritedWithValue": "Folosește comportamentul moștenit · {behavior} din {source}",
          "fromSource": "{behavior} din {source}",
          "effective": "Efectiv: {behavior}",
          "sourceLabel": "Sursă: {source}",
          "behavior": {
            "inherit": "Comportament moștenit",
            "device_default": "Modul implicit al dispozitivului",
            "info": "Info",
            "warning": "Avertisment",
            "critical": "Critic",
            "emergency": "Urgență",
            "rule_severity": "Gravitatea regulii"
          },
          "source": {
            "runtime_override": "Suprascriere din previzualizare",
            "device_override": "Suprascriere de dispozitiv",
            "language_override": "Suprascriere de limbă",
            "event_default": "Valoarea implicită a evenimentului",
            "rule_severity": "Regula Alertei de senzor",
            "safe_fallback": "Alternativă sigură",
            "invalid_fallback": "Alternativă nevalidă",
            "languageOverrideNamed": "Suprascriere de limbă {language}",
            "deviceOverrideNamed": "Suprascriere de dispozitiv {device}"
          },
          "receipts": {
            "title": "Confirmarea de primire Companion",
            "description": "Cere aplicației Home Assistant Companion să confirme că această notificare a ajuns pe dispozitivul mobil. Destinațiile neacceptate apar în continuare ca acceptate doar de Home Assistant.",
            "inherit": "Folosește setările dispozitivului și ale istoricului",
            "request": "Cere confirmarea de primire",
            "disabled": "Nu cere confirmări de primire"
          },
          "modeSeverityInheritance": "Pentru Alarmă declanșată și Memento pentru alarma încă declanșată, Moștenește folosește gravitatea modului armat, captată la începutul incidentului. O alegere explicită din Editorul de mesaje are prioritate; alegerea explicită a valorii implicite a dispozitivului ocolește gravitatea modului."
        },
        "testFailed": "Notificarea de test nu a putut fi trimisă.",
        "rubise": {
          "deviceDeliveryNote": "Acest telefon folosește aplicația RUBISE. Titlul, textul și etichetele butoanelor se afișează exact cum le scrii. Gravitatea alege doar între critic și urgență; sunetul, vibrația și suprascrierea volumului se aplică doar telefoanelor cu aplicația Companion.",
          "companionBehavior": "Urmează comportamentul ales: sunet, vibrație, canal de notificare și suprascriere a volumului acolo unde dispozitivul permite.",
          "appBehavior": "Afișează titlul, textul și butoanele tale. Notificările de alarmă, SOS și constrângere folosesc mereu canalul de alarmă, gravitatea alege între critic și urgență, iar constrângerea rămâne silențioasă. Setările personalizate de notificare ale telefonului pot face alertele mai discrete.",
          "lengthHint": "La trimiterea prin cloud, telefoanele cu aplicația RUBISE afișează până la 128 de octeți de titlu și 512 octeți de text.",
          "actionLengthHint": "La trimiterea prin cloud, telefoanele cu aplicația RUBISE afișează până la 40 de caractere pe eticheta unui buton.",
          "titleCut": "Acest titlu depășește 128 de octeți și va fi trunchiat la trimiterea prin cloud.",
          "bodyCut": "Acest text depășește 512 octeți și va fi trunchiat la trimiterea prin cloud.",
          "speechNote": "Alertele vocale care nu trebuie să rostească nume folosesc textul tău doar dacă nu conține substituenți pentru persoană, senzor sau zonă. Altfel folosesc formularea implicită.",
          "lockScreenNote": "Dacă telefonul ascunde detaliile notificărilor pe ecranul de blocare, aplicația RUBISE afișează acolo textul ei general în locul acestui mesaj.",
          "previewTitle": "Previzualizare aplicația RUBISE: {{device}}",
          "previewSeverity": "Se afișează ca: {{severity}}",
          "severity": {
            "emergency": "Urgență (canal de alarmă)",
            "critical": "Critic (canal de alarmă)",
            "high": "Prioritate ridicată",
            "app_default": "Implicit al aplicației"
          }
        },
        "textFallback": "Fără un text propriu, acest eveniment folosește textul dvs. pentru „{{event}}”."
      },
      "messageEvents": {
        "alarmTriggered": "Alarmă declanșată",
        "alarmDisarmed": "Alarmă dezarmată",
        "alarmArmed": "Alarmă armată",
        "alarmArmedHome": "Armare Acasă",
        "alarmArmedAway": "Armare Plecat",
        "alarmArmedNight": "Armare Noapte",
        "alarmArmedVacation": "Armare Vacanță",
        "alarmArmedCustomBypass": "Armare cu ocolire personalizată",
        "alarmPending": "Alarmă în așteptare",
        "entryDelay": "Întârziere la intrare",
        "exitDelay": "Întârziere la ieșire",
        "invalidPin": "PIN nevalid",
        "failedPin": "PIN eșuat",
        "pinLockout": "Blocare PIN",
        "lockedOut": "Blocarea sistemului",
        "sensorAlert": "Alertă de senzor",
        "zoneAlert": "Alertă de zonă",
        "sosIncidentCreated": "Incident SOS creat",
        "sosIncidentCleared": "Incident SOS rezolvat",
        "duressIncidentCreated": "Incident de constrângere creat",
        "duressIncidentCleared": "Incident de constrângere rezolvat",
        "sosTriggered": "SOS / Constrângere declanșat",
        "reminderAlarmActive": "Memento: alarma este încă activă",
        "alarmStillActive": "Alarma este încă activă",
        "reminderSensorOpen": "Memento: senzorul este încă deschis",
        "sensorAnomaly": "Anomalie de senzor",
        "rfBridgeSensorEvent": "Eveniment de senzor RF Bridge",
        "rfBridgeWarning": "Avertisment RF Bridge",
        "esphomePanelCommandResult": "Rezultatul unei comenzi de panou ESPHome",
        "vacationScheduleRun": "Rularea unui program de vacanță",
        "alarmSchedulerRun": "Rularea unui planificator de alarmă",
        "actionScheduleRun": "Rularea unui program de acțiuni",
        "alarmEscalation": "Escaladarea alarmei",
        "sosEscalation": "Escaladare SOS",
        "duressEscalation": "Escaladarea constrângerii",
        "alarmTriggeredActionable": "Alarmă declanșată cu acțiuni",
        "sosIncidentCreatedActionable": "Incident SOS creat, cu acțiuni",
        "duressIncidentCreatedActionable": "Incident de constrângere creat, cu acțiuni",
        "notificationActionResult": "Rezultatul unei acțiuni din notificare",
        "alarmActionDisarmAccepted": "Dezarmare alarmă acceptată",
        "alarmActionDisarmRejected": "Dezarmare alarmă respinsă",
        "sosActionClearAccepted": "Rezolvare SOS acceptată",
        "sosActionClearRejected": "Rezolvare SOS respinsă",
        "sosActionAcknowledgeAccepted": "Confirmare SOS acceptată",
        "sosActionAcknowledgeRejected": "Confirmare SOS respinsă",
        "notificationActionExpired": "Acțiunea din notificare a expirat",
        "notificationActionNoLongerApplies": "Acțiunea din notificare nu se mai aplică",
        "alarmStillTriggeredReminder": "Memento: alarma este încă declanșată",
        "alarmStillTriggeredReminderActionable": "Memento: alarma este încă declanșată, cu acțiuni",
        "sosStillActiveReminder": "Memento: SOS este încă activ",
        "sosStillActiveReminderActionable": "Memento: SOS este încă activ, cu acțiuni",
        "duressStillActiveReminder": "Memento: constrângerea este încă activă",
        "duressStillActiveReminderActionable": "Memento: constrângerea este încă activă, cu acțiuni",
        "entryDelayStarted": "Întârzierea la intrare a început",
        "entryDelayStartedActionable": "Întârzierea la intrare a început, cu acțiuni",
        "entryDelayActionDisarmAccepted": "Dezarmare în întârzierea la intrare acceptată",
        "entryDelayActionDisarmRejected": "Dezarmare în întârzierea la intrare respinsă",
        "phoneDepartureQuickArmPrompt": "Solicitare de armare rapidă la plecarea telefonului",
        "smartArmConfirmation": "Confirmare Smart Arm",
        "phoneDepartureArmSuccess": "Armare la plecarea telefonului reușită",
        "phoneDepartureArmBlocked": "Armare la plecarea telefonului blocată",
        "phoneDepartureArmFailed": "Armare la plecarea telefonului eșuată",
        "phoneDepartureArmSkipped": "Armare la plecarea telefonului omisă",
        "armRequestAlreadyArmed": "Cerere de armare, alarma este deja armată",
        "sensorTamper": "Sabotaj la senzor",
        "sensorOffline": "Senzor offline",
        "sensorBatteryLow": "Baterie descărcată la senzor",
        "alarmActionSilenceAccepted": "Oprirea sirenei acceptată",
        "alarmActionSilenceRejected": "Oprirea sirenei respinsă",
        "armedWithOpenSensors": "Armat cu senzori deschiși",
        "userAbsenceStarted": "Absența a început",
        "userAbsenceEnded": "Absența s-a încheiat",
        "tagUsed": "Etichetă folosită"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Trimisă când alarma intră în starea declanșată.",
        "alarm_disarmed": "Trimisă când alarma este dezarmată.",
        "alarm_armed": "Trimisă când alarma este armată.",
        "alarm_armed_home": "Trimisă când este armat modul Acasă.",
        "alarm_armed_away": "Trimisă când este armat modul Plecat.",
        "alarm_armed_night": "Trimisă când este armat modul Noapte.",
        "alarm_armed_vacation": "Trimisă când este armat modul Vacanță.",
        "alarm_armed_custom_bypass": "Trimisă când este armat modul Ocolire personalizată.",
        "alarm_pending": "Trimisă în timpul întârzierii la intrare sau la ieșire.",
        "entry_delay": "Trimisă când începe întârzierea la intrare.",
        "exit_delay": "Trimisă când începe întârzierea la ieșire.",
        "invalid_pin": "Trimisă când este introdus un PIN nevalid.",
        "failed_pin": "Trimisă când o încercare de PIN eșuează.",
        "pin_lockout": "Trimisă când blocarea PIN este activă.",
        "locked_out": "Trimisă când sistemul este blocat.",
        "sensor_alert": "Trimisă când se declanșează o regulă de Alertă de senzor.",
        "zone_alert": "Trimisă când se declanșează o regulă de Alertă de zonă.",
        "sos_incident_created": "Trimisă când este creat un incident de urgență SOS.",
        "sos_incident_cleared": "Trimisă când un incident SOS este rezolvat.",
        "duress_incident_created": "Trimisă când este folosit un PIN de constrângere sau o sursă de constrângere.",
        "duress_incident_cleared": "Trimisă când un incident de constrângere este rezolvat.",
        "sos_triggered": "Trimisă când se declanșează SOS sau constrângerea.",
        "reminder_alarm_active": "Trimisă când alarma este încă activă și mementourile sunt activate.",
        "alarm_still_active": "Trimisă cât timp alarma rămâne activă.",
        "reminder_sensor_open": "Trimisă când un senzor urmărit rămâne deschis.",
        "sensor_anomaly": "Trimisă când RUBISE raportează o anomalie de senzor.",
        "rf_bridge_sensor_event": "Trimisă pentru notificările de activitate a senzorilor RF Bridge.",
        "rf_bridge_warning": "Trimisă pentru notificările de avertisment RF Bridge.",
        "esphome_panel_command_result": "Trimisă când o comandă a unui panou ESPHome raportează un rezultat.",
        "vacation_schedule_run": "Trimisă când rulează un program de vacanță.",
        "alarm_scheduler_run": "Trimisă când rulează un program de alarmă.",
        "action_schedule_run": "Trimisă când rulează un program de acțiuni.",
        "alarm_escalation": "Trimisă când se declanșează escaladarea alarmei, după ce alarma rămâne declanșată.",
        "sos_escalation": "Trimisă când se declanșează escaladarea SOS, după ce un incident rămâne activ.",
        "duress_escalation": "Trimisă când se declanșează escaladarea constrângerii, după ce un incident de constrângere rămâne activ.",
        "alarm_triggered_actionable": "Trimisă când alarma intră în starea declanșată și butoanele de acțiune sunt activate.",
        "sos_incident_created_actionable": "Trimisă când este creat un incident de urgență SOS și butoanele de acțiune sunt activate.",
        "duress_incident_created_actionable": "Trimisă când este creat un incident de constrângere și butoanele de acțiune sunt activate.",
        "notification_action_result": "Trimisă după ce o acțiune din notificare este acceptată sau respinsă.",
        "alarm_action_disarm_accepted": "Trimisă dispozitivului care acționează, când dezarmarea din notificare reușește.",
        "alarm_action_disarm_rejected": "Trimisă dispozitivului care acționează, când dezarmarea din notificare este respinsă.",
        "sos_action_clear_accepted": "Trimisă dispozitivului care acționează, când rezolvarea SOS reușește.",
        "sos_action_clear_rejected": "Trimisă dispozitivului care acționează, când rezolvarea SOS este respinsă.",
        "sos_action_acknowledge_accepted": "Trimisă dispozitivului care acționează, când confirmarea SOS reușește.",
        "sos_action_acknowledge_rejected": "Trimisă dispozitivului care acționează, când confirmarea SOS este respinsă.",
        "notification_action_expired": "Trimisă când o acțiune din notificare fără PIN a expirat.",
        "notification_action_no_longer_applies": "Trimisă când o acțiune din notificare nu se mai potrivește cu starea curentă a alarmei sau a incidentului.",
        "alarm_still_triggered_reminder": "Trimisă când alarma rămâne declanșată și notificările-memento sunt activate.",
        "alarm_still_triggered_reminder_actionable": "Trimisă când alarma rămâne declanșată și notificările-memento includ butoane de acțiune.",
        "sos_still_active_reminder": "Trimisă când un incident SOS rămâne activ și notificările-memento sunt activate.",
        "sos_still_active_reminder_actionable": "Trimisă când un incident SOS rămâne activ și notificările-memento includ butoane de acțiune.",
        "duress_still_active_reminder": "Trimisă când un incident de constrângere rămâne activ și notificările-memento sunt activate.",
        "duress_still_active_reminder_actionable": "Trimisă când un incident de constrângere rămâne activ și notificările-memento includ butoane de acțiune.",
        "entry_delay_started": "Trimisă când un senzor protejat pornește întârzierea la intrare, înainte ca alarma să se declanșeze complet.",
        "entry_delay_started_actionable": "Trimisă când începe întârzierea la intrare și butoanele de acțiune sunt activate.",
        "entry_delay_action_disarm_accepted": "Trimisă dispozitivului care acționează, când dezarmarea în întârzierea la intrare reușește.",
        "entry_delay_action_disarm_rejected": "Trimisă dispozitivului care acționează, când dezarmarea în întârzierea la intrare este respinsă.",
        "phone_departure_quick_arm_prompt": "Trimisă dispozitivului de plecare configurat, când un profil cere aprobarea pentru armare rapidă.",
        "smart_arm_confirmation": "Trimisă telefoanelor care pot arma, când un declanșator Smart Arm cere confirmare.",
        "phone_departure_arm_success": "Trimisă când o cerere de armare la plecarea telefonului reușește.",
        "phone_departure_arm_blocked": "Trimisă când o cerere de armare la plecarea telefonului este blocată, de exemplu când alarma este deja armată.",
        "phone_departure_arm_failed": "Trimisă când o cerere de armare la plecarea telefonului eșuează la validarea normală.",
        "phone_departure_arm_skipped": "Trimisă când un profil de plecare a telefonului omite intenționat armarea sau solicitarea.",
        "arm_request_already_armed": "Trimisă când o cerere de armare este respinsă deoarece alarma este deja armată.",
        "sensor_tamper": "Trimisă când un senzor MQTT raportează sabotaj.",
        "sensor_battery_low": "Trimisă când un senzor MQTT raportează baterie descărcată.",
        "sensor_offline": "Trimisă când un senzor MQTT raportează offline sau nu mai trimite mesaje mai mult decât timpul lui de supraveghere.",
        "alarm_action_silence_accepted": "Trimisă dispozitivului care acționează, când oprirea sirenei dintr-o notificare reușește.",
        "alarm_action_silence_rejected": "Trimisă dispozitivului care acționează, când oprirea sirenei dintr-o notificare eșuează.",
        "armed_with_open_sensors": "Trimisă când alarma devine armată cât timp o ușă, o fereastră sau un contact este încă deschis.",
        "user_absence_started": "Trimisă telefoanelor proprii ale persoanei absente, când absența începe sau ora ei de încheiere se schimbă. Substituentul textului „până” citește „până la” plus ora de încheiere, sau „până când cineva încheie absența ta”.",
        "user_absence_ended": "Trimisă telefoanelor proprii ale persoanei, când absența se încheie sau expiră.",
        "tag_used": "Se trimite administratorilor când cineva folosește o etichetă setată să îi anunțe."
      },
      "actionable": {
        "title": "Cu acțiuni",
        "description": "Adaugă butoane opționale în notificările mobile pentru evenimentele de alarmă și SOS/Constrângere. Notificările existente rămân neschimbate cât timp aceasta este dezactivată.",
        "defaultOff": "Dezactivat implicit. Activează doar pentru dispozitive mobile de încredere. Acțiunile protejate prin PIN rămân valide și sunt verificate față de starea curentă a alarmei sau a SOS când sunt apăsate.",
        "enable": "Activează notificările cu acțiuni",
        "enableHelp": "Permite RUBISE să atașeze butoane de acțiune securizate la notificările mobile selectate.",
        "openUri": "Deschide URI RUBISE",
        "openUriHelp": "URI folosit de acțiunea Deschide RUBISE, de exemplu /lovelace sau o cale de tablou de bord.",
        "openRubise": "Arată acțiunea Deschide RUBISE",
        "requireUnlock": "Cere deblocarea dispozitivului, când este acceptat",
        "expiration": "Vârsta maximă a acțiunii (secunde)",
        "expirationHelp": "Folosește 0 pentru fără limită de timp, sau 60 până la 604800 de secunde. Butonul rămâne de unică folosință și funcționează doar cât timp se aplică în continuare același incident, aceeași stare a alarmei, aceeași atribuire a dispozitivului și aceeași permisiune a utilizatorului.",
        "display": {
          "title": "Afișarea notificărilor cu acțiuni",
          "description": "Controlează cum apar pe dispozitivele mobile notificările de alarmă și SOS cu acțiuni. Modurile de înlocuire afectează doar notificarea vizibilă; nu revocă acțiunile mai vechi protejate prin PIN.",
          "mode": "Modul de afișare a notificărilor cu acțiuni",
          "compatibility": "Mod de compatibilitate",
          "compatibilityDescription": "Păstrează comportamentul curent al notificărilor. Cea mai bună compatibilitate și valoarea implicită pentru sistemele existente.",
          "replace_per_incident": "Înlocuiește per incident",
          "replace_per_incidentDescription": "Folosește o singură notificare vizibilă cu acțiuni pentru fiecare incident de alarmă sau SOS. Actualizările de întârziere la intrare, declanșare, memento și escaladare înlocuiesc notificarea anterioară a incidentului, în aplicațiile mobile compatibile.",
          "clear_then_replace": "Șterge, apoi înlocuiește",
          "clear_then_replaceDescription": "Șterge notificarea vizibilă anterioară a incidentului înainte de a o trimite pe cea actualizată. Folosește doar dacă Înlocuiește per incident nu este fiabil pe dispozitivul tău Android.",
          "warning": "Aceasta afectează doar prezentarea notificărilor. Acțiunile protejate prin PIN din notificări mai vechi cer în continuare un PIN valid și sunt evaluate față de starea curentă a alarmei sau a SOS."
        },
        "alarm": {
          "title": "Acțiuni la alarmă declanșată",
          "description": "Adaugă acțiuni sigure notificărilor de alarmă declanșată. Dezarmarea cere întotdeauna un PIN și trece prin fluxul normal al alarmei.",
          "enable": "Activează acțiunile alarmei",
          "enableHelp": "Atașează acțiuni la notificările de alarmă declanșată.",
          "disarmWithPin": "Arată Dezarmează cu PIN",
          "pinSafety": "Dezarmarea dintr-o notificare nu ocolește niciodată validarea PIN sau blocarea. Acțiunile protejate prin PIN rămân utilizabile din notificări mai vechi, dar rulează întotdeauna față de starea curentă a alarmei.",
          "reminderActions": "Arată acțiuni la mementourile alarmei",
          "silenceSiren": "Oprește sirena (alarma rămâne declanșată; fiecare panou RUBISE devine silențios, iar automatizările primesc un eveniment)",
          "falseAlarm": "Marchează ca alarmă falsă (dezarmează și înregistrează incidentul ca alarmă falsă)"
        },
        "sos": {
          "title": "Acțiuni SOS / Constrângere",
          "description": "Adaugă acțiuni de confirmare, rezolvare și deschidere notificărilor SOS/Constrângere. Rezolvarea rămâne protejată de politica configurată.",
          "enable": "Activează acțiunile SOS / Constrângere",
          "enableHelp": "Atașează acțiuni la notificările de incident SOS/Constrângere.",
          "acknowledge": "Arată acțiunea Confirmă",
          "acknowledgePolicy": "Politica de confirmare",
          "acknowledgePolicyHelp": "Alege dacă confirmarea dintr-o notificare cere un PIN de administrator.",
          "clear": "Arată acțiunea Rezolvă",
          "clearPolicy": "Politica de rezolvare",
          "clearPolicyHelp": "Alege cum poate o notificare să rezolve un incident activ.",
          "trustedDevices": "Dispozitive de încredere pentru rezolvare",
          "trustedDevicesHelp": "Doar dispozitivele mobile selectate pot rezolva fără un PIN de administrator. Folosește cu cumpătare.",
          "noMobileDevices": "Nu este configurat niciun dispozitiv de notificare cu aplicație mobilă.",
          "safety": "Constrângerea silențioasă rămâne calmă pe suprafețele normale. Acțiunile SOS cu PIN de administrator rămân durabile și se aplică incidentului curent; acțiunile de încredere fără PIN rămân limitate la incidentul lor inițial.",
          "reminderActions": "Arată acțiuni la mementourile SOS / Constrângere"
        },
        "policies": {
          "no_pin": "Fără PIN",
          "admin_pin": "PIN de administrator necesar",
          "trusted_device_no_pin": "Dispozitiv de încredere, fără PIN",
          "disabled": "Dezactivat"
        },
        "confirmations": {
          "title": "Confirmări ale rezultatului acțiunilor",
          "description": "După ce o acțiune din notificare este procesată, RUBISE poate trimite o confirmare, în măsura posibilului, dispozitivului care a apăsat-o.",
          "enable": "Activează confirmările rezultatului acțiunilor",
          "enableHelp": "Confirmările sunt trimise doar dispozitivului care acționează și nu includ niciodată textul PIN-ului trimis.",
          "accepted": "Trimite confirmări de acceptare",
          "rejected": "Trimite confirmări de respingere",
          "expired": "Trimite confirmări de expirare sau de „nu se mai aplică”",
          "silentDuressStyle": "Stilul confirmării pentru constrângerea silențioasă",
          "silentDuressStyleHelp": "Alege cât detaliu să fie trimis când o acțiune de constrângere silențioasă reușește.",
          "bestEffort": "Livrarea confirmării se face în măsura posibilului. Nu anulează niciodată o acțiune finalizată, dacă notificarea de confirmare eșuează.",
          "styles": {
            "none": "Fără confirmare",
            "generic": "Confirmare generică",
            "full": "Detalii complete despre urgență"
          }
        },
        "entryDelay": {
          "title": "Acțiuni în întârzierea la intrare",
          "description": "Adaugă acțiuni sigure avertismentelor de întârziere la intrare, dinaintea alarmei. Acestea sunt trimise înainte ca alarma să se declanșeze complet.",
          "enable": "Activează acțiunile din întârzierea la intrare",
          "enableHelp": "Atașează acțiuni la notificările de avertizare a întârzierii la intrare.",
          "disarmWithPin": "Arată Dezarmează cu PIN",
          "pinSafety": "Dezarmarea în întârzierea la intrare cere întotdeauna un PIN și folosește fluxul normal al alarmei. Acțiunile mai vechi cu PIN sunt acceptate doar când starea curentă și validarea PIN le permit."
        },
        "secureDevice": {
          "unassigned": "Neatribuit",
          "profiles": {
            "personal": "Personal",
            "notification_only": "Doar notificare",
            "shared_alarm_interface": "Panou de alarmă"
          },
          "policies": {
            "secure_device": "Aprobare sigură a dispozitivului",
            "secure_device_with_pin_fallback": "Dispozitiv sigur, cu PIN ca alternativă",
            "rubise_pin": "PIN RUBISE"
          },
          "notConfigured": "PIN sau doar notificare",
          "openCredentialManager": "Gestionează atribuirile dispozitivelor",
          "configured": "Aprobare sigură configurată",
          "title": "Autorizarea acțiunilor protejate",
          "globalPolicy": "Politica globală a acțiunilor protejate",
          "policyHelp": {
            "rubise_pin": "Păstrează fluxul existent cu PIN RUBISE în linie.",
            "secure_device": "Oferă doar un buton de aprobare sigură, de unică folosință, dispozitivelor personale atribuite și pregătite.",
            "secure_device_with_pin_fallback": "Preferă aprobarea sigură a dispozitivului; generează fluxul existent cu PIN când capabilitatea sau pregătirea nu este disponibilă."
          },
          "sosUnchanged": "Confirmarea și rezolvarea SOS continuă să folosească politica existentă cu PIN sau cu dispozitiv de încredere explicit.",
          "description": "Alege valoarea implicită, la nivel de sistem, pentru acțiunile de alarmă. Atribuirea dispozitivului, profilul de utilizare, capabilitatea și suprascrierile per acțiune sunt gestionate în Managerul de credențiale."
        }
      },
      "rulesPanel": {
        "title": "Regulile notificărilor",
        "description": "Alege cine primește evenimentele de notificare de alarmă, SOS, senzori și sistem. Configurează mementouri repetate pentru evenimentele nerezolvate.",
        "eventRouting": "Direcționarea evenimentelor",
        "repeatPolicies": "Politici de repetare / memento",
        "reminderPolicy": "Politica de memento pentru alarma încă declanșată",
        "reminderPolicyDescription": "Trimite notificări ulterioare când o stare de alarmă sau de SOS este încă nerezolvată.",
        "remindersAreFollowUps": "Mementourile nu sunt evenimente noi de alarmă. Sunt notificări ulterioare pentru stări de alarmă sau de SOS nerezolvate.",
        "diagnostics": "Diagnosticarea regulilor",
        "diagnosticsDescription": "Numărători rapide pentru configurația curentă de direcționare.",
        "routingCount": "{count} rute de evenimente",
        "enabledDevicesCount": "{count} dispozitive activate",
        "followsRule": "Urmează „{rule}” până o schimbi.",
        "phoneChoices": "Pe telefoanele oamenilor",
        "safetyLocked": "Alertă de siguranță: mereu activă. Un telefon poate doar opri toate alertele.",
        "alwaysOn": "Mereu activă (oamenii nu o pot dezactiva)",
        "whoCanTurnOn": "Cine altcineva o poate activa",
        "optIn": {
          "anyone": "Oricine",
          "admins": "Doar administratorii",
          "none": "Nimeni"
        },
        "ringThrough": "Alertă și prin Silențios și Nu deranja",
        "ringThroughHelp": "Trece peste Silențios și Nu deranja ale telefonului. Fiecare telefon RUBISE își urmează în continuare propria setare: vibrația rămâne vibrație."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Memento de activitate pentru alarma încă declanșată",
          "description": "După pauza între memento-uri, trimite un memento cât timp alarma rămâne declanșată."
        },
        "activityGateDescription": "Modul condiționat de activitate așteaptă o activitate nouă a senzorilor după pauză. Modul cu temporizator trimite când pauza expiră, cât timp alarma rămâne declanșată. Folosește Escaladarea pentru a notifica destinații suplimentare sau a porni automatizări.",
        "requireNewSensorEvent": "Cere activitate nouă a senzorilor",
        "requireNewSensorEventDescription": "Când este activat, mementourile sunt trimise doar după ce apare o activitate nouă a senzorilor după pauză. Dezactivează pentru a trimite mementouri bazate pe temporizator, cât timp alarma rămâne declanșată.",
        "useWatchdogDelay": "Folosește timpul de expirare al declanșării ca pauză",
        "useWatchdogDelayDescription": "Folosește timpul de expirare al declanșării din modul armat drept pauză a mementoului de activitate.",
        "customDelay": "Pauza mementoului de activitate",
        "customDelayDescription": "O activitate nouă a senzorilor trebuie să apară după scurgerea acestui timp de la declanșarea alarmei sau de la mementoul de activitate anterior.",
        "actionableReminder": "Mementouri cu acțiuni",
        "actionableReminderDescription": "Când notificările cu acțiuni sunt activate, mementourile pot include acțiuni acceptate. Mementoul în sine rămâne controlat de această filă.",
        "actionableReminderActive": "Notificările-memento vor include butoane de acțiune actualizate, când sunt trimise către dispozitive mobile compatibile."
      },
      "individualDevices": "Dispozitive individuale",
      "history": {
        "title": "Istoric",
        "heading": "Istoricul notificărilor",
        "description": "Încercări recente de livrare a notificărilor de la RUBISE Home Alarm. Înregistrările sunt păstrate până la 7 zile și curățate automat.",
        "retention": "Păstrare",
        "retentionDays": "{days} zile",
        "retentionHelp": "Istoricul notificărilor este un istoric pe termen scurt pentru depanarea livrării, nu o stocare permanentă a incidentelor.",
        "storeMessagePreview": "Stochează în istoric previzualizarea mesajului notificării",
        "storeMessagePreviewWarning": "Previzualizările mesajelor pot conține informații despre alarmă și locuință. Păstrează dezactivat, dacă nu ai nevoie de depanarea livrării.",
        "retry": "Reîncearcă",
        "clearHistory": "Șterge istoricul notificărilor",
        "clearHistoryConfirm": "Ștergi istoricul notificărilor? Istoricul alarmei, istoricul SOS, incidentele și setările notificărilor nu sunt afectate.",
        "clearHistoryDone": "Istoricul notificărilor a fost șters.",
        "clearHistoryFailed": "Ștergerea istoricului notificărilor a eșuat.",
        "settingsSaved": "Setările istoricului notificărilor au fost salvate.",
        "settingsFailed": "Salvarea setărilor istoricului notificărilor a eșuat.",
        "last24Hours": "Ultimele 24 de ore",
        "last2Days": "Ultimele 2 zile",
        "last3Days": "Ultimele 3 zile",
        "last7Days": "Ultimele 7 zile",
        "customRange": "Interval personalizat",
        "timeRange": "Interval de timp",
        "destinationDevice": "Dispozitiv de destinație",
        "destinationGroup": "Grup de destinație",
        "result": "Rezultat",
        "categoryFilter": "Categorie",
        "allDevices": "Toate dispozitivele",
        "allGroups": "Toate grupurile",
        "allResults": "Toate rezultatele",
        "allCategories": "Toate categoriile",
        "clearFilters": "Șterge filtrele",
        "loadMore": "Încarcă mai multe",
        "noRecords": "Nicio încercare de notificare în acest interval de timp. Trimite o notificare de test sau așteaptă următorul eveniment RUBISE.",
        "noMatches": "Nicio notificare nu corespunde acestor filtre.",
        "historyUnavailable": "Istoricul notificărilor este temporar indisponibil. RUBISE poate trimite în continuare notificări normal.",
        "unknownDestination": "Destinație necunoscută",
        "viaGroup": "prin {group}",
        "viewDetails": "Vezi",
        "directDevice": "Dispozitiv direct",
        "defaultSeverity": "Implicit dispozitiv",
        "detailTitle": "Notificare {status}",
        "messagePreview": "Previzualizarea mesajului",
        "column": {
          "time": "Oră",
          "result": "Rezultat",
          "destination": "Destinație",
          "reason": "Motiv",
          "category": "Categorie",
          "delivery": "Livrare",
          "details": "Detalii"
        },
        "status": {
          "accepted": "Acceptată",
          "failed": "Eșuată",
          "skipped": "Omisă",
          "pending": "În așteptare",
          "interrupted": "Întreruptă"
        },
        "resultHelp": {
          "accepted": "Home Assistant a acceptat cererea către serviciul de notificare.",
          "failed": "RUBISE nu a putut trimite cu succes cererea de notificare.",
          "skipped": "RUBISE nu a trimis intenționat această notificare.",
          "pending": "Cererea de notificare nu a ajuns încă la un rezultat final.",
          "interrupted": "RUBISE a repornit sau s-a reîncărcat înainte ca rezultatul final să fie cunoscut."
        },
        "category": {
          "alarm_lifecycle": "Ciclul de viață al alarmei",
          "actionable_alarm": "Alarmă cu acțiuni",
          "sos_duress": "SOS / Constrângere",
          "sensor_alerts": "Alerte senzori",
          "temporary_access": "Acces temporar",
          "phone_departure": "Armare la plecarea telefonului",
          "system": "Sistem",
          "test": "Test"
        },
        "detail": {
          "result": "Rezultat",
          "time": "Oră",
          "destination": "Destinație",
          "originalRoute": "Ruta inițială",
          "category": "Categorie",
          "reason": "Motiv",
          "severity": "Gravitate",
          "deliveryBehavior": "Comportament de livrare",
          "language": "Limbă",
          "actionable": "Cu acțiuni",
          "availableActions": "Acțiuni disponibile",
          "sourceEvent": "Evenimentul sursă",
          "failureReason": "Motivul eșecului",
          "messagePreview": "Previzualizarea mesajului",
          "sendAttemptedAt": "Încercare de trimitere",
          "haAcceptedAt": "Acceptată de Home Assistant",
          "deviceDelivery": "Confirmarea livrării pe dispozitiv",
          "receipt": "Confirmare de primire Companion",
          "interaction": "Interacțiune",
          "messageEditorScope": "Domeniul Editorului de mesaje",
          "effectiveNotificationMode": "Modul efectiv al dispozitivului",
          "alarmMode": "Instantaneul modului armat",
          "modeNotificationSeverity": "Gravitatea notificării modului",
          "requestedDeliveryBehavior": "Comportamentul de livrare cerut",
          "effectiveDeliveryBehavior": "Comportamentul efectiv de livrare",
          "deliveryResolutionSource": "Rezolvat din",
          "authorizationMethod": "Metoda de autorizare",
          "assignedUser": "Utilizator atribuit",
          "authorizationResult": "Rezultatul autorizării",
          "authorizationReason": "Motivul autorizării"
        },
        "reason": {
          "alarmTriggered": "Alarmă declanșată de {sensor_name}",
          "entryDelay": "Întârzierea la intrare a început pentru {sensor_name}",
          "stillTriggeredActivity": "Alarma este declanșată de {minutes} minut(e)",
          "alarmEscalation": "Escaladarea alarmei declanșate nerezolvate",
          "sos": "Notificare de incident SOS / Constrângere",
          "sensorAlert": "Regula Alertei de senzor {rule_name}",
          "temporaryAccess": "Notificare de acces temporar pentru {user_name}",
          "locationAutoArm": "Notificare de armare la plecarea telefonului pentru {profile_name}",
          "test": "Notificare de test",
          "system": "Notificare de sistem"
        },
        "sentAt": "Trimisă către Home Assistant la {time}",
        "acceptedAt": "Acceptată de Home Assistant la {time}",
        "notSent": "Netrimisă",
        "notAccepted": "Încă neacceptată",
        "deviceDelivery": {
          "not_available": "Nu este disponibilă nicio confirmare de livrare pe dispozitiv pentru această destinație. Home Assistant a acceptat cererea, dar RUBISE nu poate dovedi că telefonul a afișat-o.",
          "not_confirmed": "Neconfirmată de dispozitiv.",
          "confirmed": "Confirmată de dispozitiv.",
          "failed": "Livrarea pe dispozitiv a eșuat."
        },
        "receiptThreshold": "Timp de așteptare pentru confirmare (minute)",
        "receiptThresholdHelp": "După acest timp, o notificare mobilă acceptată, fără confirmare de primire Companion, este afișată ca neobservată confirmarea. Interval permis: 5–60 de minute.",
        "receiptUntil": "se așteaptă până la {time}",
        "receiptState": {
          "not_requested": "Confirmarea de primire nu a fost cerută.",
          "awaiting_receipt": "Se așteaptă confirmarea de primire Companion.",
          "receipt_confirmed": "Confirmarea de primire Companion a fost confirmată.",
          "receipt_confirmed_late": "Confirmarea de primire Companion a fost confirmată după expirarea timpului.",
          "receipt_event_unmatched": "Evenimentul de confirmare Companion a fost văzut, dar nu a fost asociat.",
          "no_receipt_observed": "Nu a fost observată nicio confirmare de primire Companion.",
          "unsupported": "Urmărirea confirmărilor de primire nu este acceptată pentru această destinație."
        },
        "receiptMatch": {
          "device_alias": "dispozitiv potrivit",
          "no_device_id": "potrivit fără ID de dispozitiv",
          "token_only": "potrivit după token-ul de confirmare",
          "fallback_correlation": "potrivit după metadatele notificării",
          "fallback_content": "potrivit după conținutul notificării",
          "fallback_message": "potrivit după mesajul notificării"
        },
        "receiptDiagnosticsTitle": "Evenimentul recent de confirmare Companion nu a putut fi asociat.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefonul a emis un eveniment de confirmare, dar RUBISE nu a putut să-l asocieze cu o singură înregistrare de notificare.",
          "unmatched_cleared_event": "Telefonul a emis un eveniment de ștergere, dar RUBISE nu a putut să-l asocieze cu o singură înregistrare de notificare.",
          "ambiguous_tokenless_receipt": "Evenimentul de confirmare nu a inclus un token de livrare și s-a potrivit cu mai multe notificări în așteptare.",
          "receipt_not_requested": "Evenimentul s-a potrivit cu o notificare care nu cerea confirmare de primire Companion."
        },
        "interactionState": {
          "none": "Nicio acțiune de notificare folosită.",
          "action_used": "Acțiunea de notificare a fost folosită.",
          "notification_cleared": "Notificarea a fost ștearsă."
        },
        "deliveryBehavior": {
          "device_default": "Implicit dispozitiv",
          "info": "Info",
          "warning": "Avertisment",
          "critical": "Critic",
          "emergency": "Urgență",
          "rule_severity": "Gravitatea regulii"
        },
        "notificationMode": {
          "silent": "Silențios",
          "vibrate": "Vibrație",
          "sound": "Sunet"
        },
        "messageEditorScope": {
          "device": "Dispozitiv",
          "language": "Limbă",
          "event": "Eveniment"
        },
        "resolutionSource": {
          "device_default": "Implicit dispozitiv de notificare",
          "message_editor_rule_severity": "Gravitatea regulii din Editorul de mesaje",
          "message_editor_event": "Suprascrierea evenimentului din Editorul de mesaje",
          "message_editor_device": "Suprascrierea dispozitivului din Editorul de mesaje",
          "message_editor_language": "Suprascrierea limbii din Editorul de mesaje",
          "arm_mode": "Instantaneul incidentului din modul armat",
          "message_editor_device_default": "Valoarea implicită explicită a dispozitivului din Editorul de mesaje",
          "arm_mode_device_default": "Politica implicită de dispozitiv a modului armat",
          "fallback_device_default": "Alternativă sigură implicită de dispozitiv"
        },
        "authorizationResults": {
          "accepted": "Acceptată",
          "rejected": "Respinsă"
        },
        "authorizationMethods": {
          "secure_device": "Aprobare sigură a dispozitivului",
          "trusted_device": "Dispozitiv de încredere explicit",
          "rubise_pin": "PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Tipul destinației",
        "targetTypes": {
          "generic": "Destinație de notificare",
          "mobileApp": "Aplicație mobilă",
          "eventOutput": "Ieșire de evenimente",
          "html5Push": "Push în browser (HTML5)",
          "legacyNotifyService": "Serviciu notify legacy",
          "notifyEntity": "Entitate notify"
        },
        "outputMode": "Modul de ieșire",
        "payloadPreset": "Presetarea payload-ului",
        "payloadProfile": "Profilul payload-ului",
        "addEventOutput": "Adaugă ieșire de evenimente",
        "capabilityCount": "{{count}} de capabilități",
        "capabilityCount_one": "{{count}} capabilitate",
        "capabilityCount_few": "{{count}} capabilități",
        "capabilitiesTitle": "Capabilitățile transportului",
        "addTarget": "Adaugă destinație de notificare",
        "eventOutputSummary": "Declanșează un eveniment Home Assistant sigur pentru confidențialitate, în modul {{mode}}, folosind presetarea de payload {{preset}}.",
        "capabilitiesHelp": "Setările sunt limitate la funcțiile pe care această destinație le poate reprezenta. Controalele neacceptate de sunet mobil, volum critic și acțiuni nu sunt aplicate.",
        "eventOutputPrivacy": "Ieșirile de evenimente expun un plic limitat, sigur pentru confidențialitate. Nu includ niciodată PIN-uri, token-uri de acțiune, credențiale sau configurația brută a serviciului de notificare."
      },
      "targets": {
        "status": {
          "ready": "Pregătit",
          "disabled": "Dezactivat",
          "needs_attention": "Necesită atenție"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Atribuit lui {{user}}",
        "companionApp": "Aplicația Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entitate Home Assistant",
          "manual": "Manual",
          "keypad": "Tastatură",
          "card_gesture": "Gest pe card",
          "esphome_panel": "Panou ESPHome",
          "pin": "PIN",
          "service": "Serviciu",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart Alarm Card",
          "esphome": "ESPHome",
          "manual_test": "Test din panoul de configurare"
        },
        "results": {
          "success": "Succes",
          "failure": "Eșec",
          "failed": "Eșuat",
          "error": "Eroare",
          "accepted": "Acceptat",
          "rejected": "Respins",
          "expired": "Expirat",
          "cancelled": "Anulat",
          "canceled": "Anulat",
          "no_longer_applies": "Nu se mai aplică",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "PIN nevalid",
          "pin_required": "PIN necesar",
          "code_required": "Cod necesar",
          "locked_out": "Blocat",
          "lockout": "Blocat",
          "permission_denied": "Permisiune refuzată",
          "not_allowed": "Nepermis",
          "already_disarmed": "Deja dezarmată",
          "already_armed": "Deja armată",
          "backend_error": "Eroare de backend",
          "ha_unavailable": "Home Assistant indisponibil",
          "open_sensors": "Senzori deschiși",
          "location_fix_unconfirmed": "Locația nu a putut fi confirmată"
        },
        "incident_types": {
          "duress": "Constrângere",
          "emergency": "Urgență",
          "sos_incident": "Incident SOS",
          "duress_incident": "Incident de constrângere",
          "alarm_notification": "Notificare de alarmă",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Punte MQTT",
      "description": "Leagă starea, evenimentele, comenzile și evenimentele opționale ale senzorilor RUBISE Home Alarm prin MQTT din Home Assistant.",
      "general": {
        "enable": "Activează puntea MQTT",
        "status": "Starea MQTT",
        "baseTopic": "Topic de bază",
        "baseTopicHelp": "Folosit ca prefix implicit al topicurilor. Topicurile personalizate existente nu sunt suprascrise.",
        "qos": "QoS",
        "qosHelp": "Calitatea serviciului MQTT: 0, 1 sau 2."
      },
      "publishing": {
        "title": "Publicare",
        "availability": "Publică disponibilitatea",
        "availabilityTopic": "Topicul de disponibilitate",
        "state": "Publică starea",
        "stateTopic": "Topicul de stare",
        "status": "Publică starea detaliată",
        "statusTopic": "Topicul de stare detaliată",
        "events": "Publică evenimentele",
        "eventTopic": "Topicul evenimentelor",
        "sensorActivity": "Publică activitatea senzorilor",
        "sensorActivityHelp": "Publică activitatea normalizată a senzorilor doar când este activat.",
        "retainState": "Reține starea",
        "retainStateHelp": "Păstrează ultima stare simplă a alarmei pentru abonații noi.",
        "retainStatus": "Reține disponibilitatea",
        "retainStatusHelp": "Păstrează ultimul JSON de stare detaliată pentru abonații noi.",
        "retainEvents": "Reține evenimentele"
      },
      "commands": {
        "title": "Comenzi",
        "enable": "Activează topicul de comenzi",
        "enableHelp": "Permite payload-urilor MQTT să ceară acțiuni de armare/dezarmare/stare, prin validarea PIN existentă.",
        "commandTopic": "Topicul de comenzi",
        "requireCode": "Cere PIN pentru comenzi",
        "requireCodeHelp": "Recomandat. PIN-urile nu sunt niciodată înregistrate în jurnale și nici publicate.",
        "allowArmWithoutCode": "Permite armarea fără PIN",
        "allowArmWithoutCodeHelp": "Se aplică doar când cerința de PIN este dezactivată.",
        "allowDisarmWithoutCode": "Permite dezarmarea fără PIN",
        "allowDisarmWithoutCodeHelp": "Puternic descurajat, cu excepția cazului în care brokerul și rețeaua ta sunt complet de încredere.",
        "publishResults": "Publică rezultatele comenzilor",
        "publishResultsHelp": "Publică rezultatele acceptate/refuzate fără a expune valorile PIN.",
        "commandResultTopic": "Topicul rezultatelor comenzilor",
        "allowedSources": "Surse permise",
        "allowedSourcesHelp": "Nume de surse separate prin virgulă. Lasă gol pentru a permite orice sursă."
      },
      "sensors": {
        "title": "Senzori MQTT",
        "enableGeneric": "Activează topicul generic de evenimente ale senzorilor",
        "enableGenericHelp": "Acceptă evenimente JSON normalizate de senzor pe topicul configurat.",
        "sensorEventTopic": "Topicul evenimentelor senzorilor",
        "allowUnknown": "Permite senzori necunoscuți",
        "allowUnknownHelp": "Senzorii MQTT necunoscuți pot înregistra activitate doar când aceasta este activată sau când este activată promovarea automată.",
        "autoPromote": "Promovează automat senzorii necunoscuți",
        "autoPromoteHelp": "Creează înregistrări în Managerul de senzori pentru ID-uri noi de senzori MQTT.",
        "ignoreRetained": "Ignoră evenimentele retained ale senzorilor",
        "ignoreRetainedHelp": "Recomandat. Mesajele retained ale senzorilor MQTT de obicei nu ar trebui să declanșeze alarme.",
        "enableBindings": "Activează asocierile senzorilor MQTT",
        "enableBindingsHelp": "Abonează-te la asocierile topicurilor de stare MQTT din Managerul de senzori pentru senzorii gestionați."
      },
      "discovery": {
        "title": "Descoperire / Avansat",
        "enable": "Activează descoperirea MQTT",
        "enableHelp": "Publică configurații opționale de descoperire MQTT pentru consumatori externi sau instanțe secundare Home Assistant.",
        "prefix": "Prefixul descoperirii",
        "publishAlarmPanel": "Publică descoperirea panoului de control al alarmei",
        "publishBinarySensors": "Publică descoperirea binară a senzorilor cunoscuți",
        "managedSensorSources": "Surse de senzori gestionați",
        "managedSensorSourcesHelp": "Descoperirea MQTT expune senzorii gestionați ai RUBISE Home Alarm, inclusiv cei RF Bridge, MQTT, ESPHome, legați de entități HA și adăugați manual.",
        "sourceMqtt": "Senzori MQTT",
        "sourceRfBridge": "Senzori RF Bridge",
        "sourceEsphome": "Senzori ESPHome",
        "sourceHaEntity": "Senzori legați de entități HA",
        "sourceManual": "Senzori personalizați / manuali",
        "warning": "Descoperirea MQTT este destinată consumatorilor MQTT externi sau instanțelor secundare Home Assistant. Poate crea entități duplicat dacă este activată în aceeași instanță Home Assistant.",
        "publishSensorActivity": "Publică topicuri de stare pe senzor",
        "publishSensorActivityHelp": "Necesar pentru ca senzorii binari de descoperire MQTT să primească actualizări de stare ON/OFF.",
        "retainDiscovery": "Reține configurațiile de descoperire",
        "retainDiscoveryHelp": "Recomandat, pentru ca consumatorii externi să-și păstreze configurația de descoperire după reconectări.",
        "alarmPanelUnavailable": "Descoperirea alarmei este indisponibilă cât timp tratarea comenzilor cere încă un comportament sigur, care ține cont de PIN. Devine sigură doar când comenzile MQTT sunt activate și atât armarea, cât și dezarmarea sunt permise explicit fără PIN.",
        "statusWarning": "Avertisment de descoperire: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Descoperirea panoului de alarmă a fost omisă ({{value}}).",
          "binary_sensor_state_topics_disabled": "Descoperirea senzorilor este activată, dar topicurile de stare pe senzor sunt dezactivate, deci senzorii descoperiți nu se vor actualiza.",
          "skipped_rf_bridge_duplicates": "Senzorii RF Bridge au fost omiși pentru a evita entitățile duplicat: {{value}}.",
          "stale_discovery_clear_failed": "Configurațiile vechi de descoperire nu au putut fi șterse.",
          "discovery_publish_failed": "Configurații de descoperire a căror publicare a eșuat: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Publicare de test",
        "reload": "Reîncarcă puntea MQTT",
        "publishDiscovery": "Publică acum descoperirea",
        "clearDiscovery": "Șterge configurațiile de descoperire"
      },
      "warnings": {
        "security": "Comenzile MQTT pot controla alarma. Activează topicurile de comenzi doar pe un broker și o rețea de încredere.",
        "commands": "Comenzile de dezarmare ar trebui să ceară un PIN. Nu publica niciodată mesaje de comandă retained.",
        "retainedEvents": "Evenimentele retained îi pot deruta pe abonați. Lasă dezactivat, dacă nu știi că ai nevoie de ele."
      },
      "status": {
        "available": "disponibil",
        "unavailable": "MQTT indisponibil",
        "disabled": "dezactivat",
        "subscriptions": "{{count}} de abonamente active",
        "subscriptions_one": "{{count}} abonament activ",
        "subscriptions_few": "{{count}} abonamente active",
        "lastError": "Ultima eroare: {{error}}"
      },
      "errors": {
        "reloadFailed": "Reîncărcarea punții MQTT a eșuat.",
        "testPublishFailed": "Publicarea de test MQTT a eșuat.",
        "discoveryPublishFailed": "Publicarea descoperirii MQTT a eșuat.",
        "discoveryClearFailed": "Ștergerea descoperirii MQTT a eșuat."
      },
      "tagReaders": {
        "help": "Cititoarele de taguri MQTT acceptă scanări de pe topicuri MQTT configurate. Un cititor identifică mai întâi un utilizator; orice acțiune de alarmă folosește în continuare fluxul normal de alarmă RUBISE.",
        "safety": "Cititoarele necunoscute și credențialele necunoscute sunt ignorate. Mesajele de scanare MQTT retained sunt respinse și nu contează ca încercări eșuate de PIN.",
        "saved": "Cititorul de taguri MQTT a fost salvat.",
        "deleted": "Cititorul de taguri MQTT a fost șters.",
        "saveFailed": "Salvarea cititorului de taguri MQTT a eșuat.",
        "deleteFailed": "Ștergerea cititorului de taguri MQTT a eșuat.",
        "noTopic": "Niciun topic configurat",
        "lastScan": "Ultima scanare: {{time}}",
        "name": "Numele cititorului",
        "topic": "Topic MQTT",
        "payloadFormat": "Formatul payload-ului",
        "payloadFormats": {
          "plain": "Text simplu",
          "json": "JSON"
        },
        "jsonPath": "Calea JSON",
        "format": "Formatul credențialei",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "UID extern"
        },
        "normalization": {
          "label": "Normalizarea UID",
          "raw": "Brut",
          "upperHex": "Hex cu majuscule",
          "lower": "Text cu minuscule",
          "stripSeparators": "Elimină separatorii",
          "help": "Normalizează valorile credențialelor scanate înainte de potrivirea cu aliasurile cunoscute."
        },
        "operationMode": "Modul cititorului",
        "modes": {
          "authenticatePending": "Autentifică acțiunea în așteptare",
          "identityOnly": "Doar identifică",
          "directAction": "Acțiune directă"
        },
        "authenticationPolicy": "Politica de autentificare",
        "authPolicies": {
          "tagOnly": "Doar tag",
          "tagThenPin": "Tag, apoi PIN"
        },
        "directAction": "Acțiune directă",
        "directActions": {
          "none": "Fără acțiune directă",
          "armHome": "Armare Acasă",
          "armAway": "Armare Plecat",
          "armNight": "Armare Noapte",
          "disarm": "Dezarmează"
        },
        "cooldown": "Secunde de pauză între scanări",
        "empty": "Încă nu este configurat niciun cititor de taguri MQTT.",
        "add": "Adaugă cititor de taguri MQTT",
        "subscriptionCount": "{{count}} de abonamente de cititor de taguri",
        "subscriptionCount_one": "{{count}} abonament de cititor de taguri",
        "subscriptionCount_few": "{{count}} abonamente de cititor de taguri",
        "defaultName": "Cititor de taguri MQTT",
        "readerIdentity": "Identitatea cititorului",
        "scanFormat": "Formatul scanării primite",
        "authenticationBehavior": "Comportamentul de autentificare",
        "safetyTiming": "Siguranță și temporizare",
        "nameHelp": "Nume prietenos afișat în RUBISE Home Alarm.",
        "topicHelp": "Topicul exact pe care acest cititor publică scanările de taguri.",
        "payloadFormatHelp": "Alege dacă cititorul trimite credențiala ca text simplu sau într-un payload JSON. Textul simplu folosește întregul payload drept valoare a credențialei.",
        "jsonPathHelp": "Câmpul JSON care conține tagul sau UID-ul scanat.",
        "formatHelp": "Cum ar trebui RUBISE să interpreteze valoarea credențialei de la acest cititor.",
        "pendingActionHelp": "O scanare reușită autorizează o singură acțiune permisă a Smart Alarm Card, timp de 30 de secunde. Panourile gestionate pot, de asemenea, să prezinte mai întâi o acțiune și apoi să ceară scanarea.",
        "identityOnlyHelp": "Scanările identifică o credențială cunoscută, dar nu schimbă starea alarmei.",
        "directActionHelp": "Scanările pot cere acțiunea selectată prin fluxul normal al alarmei.",
        "authenticationPolicyHelp": "Alege dacă un tag singur este suficient sau dacă acest cititor cere și un PIN.",
        "modeReview": "Acest cititor a fost setat aici anterior la „{{chosen}}”, dar funcționează în continuare ca „{{current}}”. Pe care îl doriți?",
        "useMode": "Folosește: {{mode}}",
        "trustLimit": "Încrederea în cititor este prea mică pentru acest mod. Scanările sunt refuzate sau doar identifică persoana.",
        "directActionSelectHelp": "Acțiunea de cerut când acest cititor este în modul Acțiune directă.",
        "cooldownHelp": "Ignoră scanările repetate ale aceleiași credențiale de la acest cititor, pentru acest interval de timp.",
        "trust": {
          "trusted": "De încredere",
          "untrusted": "Fără încredere",
          "enrollmentOnly": "Doar înrolare"
        },
        "deleteReader": "Șterge cititorul"
      },
      "diagnostics": {
        "title": "Diagnosticare MQTT",
        "description": "Inspectează sănătatea punții, abonamentele, octeții payload-urilor primite, deciziile de asociere și fluxul senzorilor, fără a schimba starea alarmei.",
        "bridgeHealth": "Sănătatea punții",
        "bridge": "Puntea MQTT",
        "bridgeEnabled": "Punte activată",
        "haMqtt": "MQTT din Home Assistant",
        "subscriptions": "Toate abonamentele",
        "bindingSubscriptions": "Topicuri de asociere a senzorilor",
        "tagSubscriptions": "Topicuri ale cititoarelor de taguri",
        "commandSubscription": "Abonamentul pentru comenzi",
        "lastMessage": "Ultimul mesaj MQTT",
        "activeBindings": "Asocieri de senzori MQTT",
        "topic": "Topic",
        "expectedActive": "Așteptat activ/deschis",
        "expectedInactive": "Așteptat inactiv/închis",
        "lastResult": "Ultimul rezultat",
        "inspect": "Inspectează",
        "listenNext": "Ascultă în apropiere",
        "testPayload": "Testează payload-ul",
        "openSensor": "Deschide Senzorii",
        "noBindings": "Nu este configurată nicio asociere de stare MQTT.",
        "liveInspector": "Inspector live de mesaje",
        "listening": "Ascultă",
        "notListening": "Nu ascultă",
        "scope": "Domeniul ascultării",
        "scopeConfigured": "Traficul asocierilor configurate",
        "scopeBinding": "Asocierea selectată și topicurile din apropiere",
        "scopeAllRubise": "Tot traficul topicului de bază RUBISE",
        "binding": "Asocierea senzorului",
        "duration": "Durată",
        "startListening": "Începe ascultarea",
        "stopListening": "Oprește ascultarea",
        "clear": "Șterge diagnosticarea",
        "listeningUntil": "Ascultătorul temporar se oprește la {{time}}.",
        "noEvents": "Niciun mesaj MQTT nu a fost observat în acest buffer de diagnosticare.",
        "dryRun": "Rulare de probă",
        "simulateRetained": "Evaluează ca mesaj retained",
        "evaluate": "Evaluează",
        "wouldAccept": "Acest payload ar fi acceptat.",
        "wouldReject": "Acest payload ar fi respins.",
        "noPublishNoAlarm": "Acest test nu publică în MQTT, nu actualizează senzorul și nu afectează alarma.",
        "rawPayload": "Payload brut",
        "escapedPayload": "Payload cu escape",
        "hexPreview": "Octeți hex",
        "payloadLength": "Lungimea payload-ului",
        "normalizedPayload": "Payload normalizat",
        "expectedValues": "Valori așteptate",
        "mappingResult": "Rezultatul mapării",
        "generatedCommands": "Comenzi de test gata de copiat",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt nu elimină ghilimelele simple. Folosește -m OPEN, nu -m 'OPEN', altfel apostrofurile devin parte din payload-ul MQTT.",
        "retained": "retained",
        "notRetained": "nereținut",
        "bindingMatched": "S-a potrivit cu asocierea {{id}}",
        "noBindingMatched": "Nicio asociere nu s-a potrivit cu acest topic",
        "closestTopic": "Cel mai apropiat topic configurat: {{topic}}",
        "sensitivePayloadHidden": "Payload sensibil ascuns",
        "loadFailed": "Încărcarea diagnosticării MQTT a eșuat.",
        "listenFailed": "Pornirea ascultătorului de diagnosticare MQTT a eșuat.",
        "stopFailed": "Oprirea ascultătorului de diagnosticare MQTT a eșuat.",
        "evaluateFailed": "Evaluarea acestui payload MQTT a eșuat.",
        "clearFailed": "Ștergerea diagnosticării MQTT a eșuat.",
        "health": {
          "healthy": "Sănătos",
          "never_received": "Se așteaptă primul mesaj",
          "repeated_unmapped_payloads": "Payload-uri nemapate",
          "subscription_missing": "Neabonat",
          "binding_conflict": "Conflict de topic",
          "sensor_disabled": "Senzor dezactivat",
          "binding_disabled": "Asociere dezactivată"
        },
        "results": {
          "observed": "Observat",
          "accepted": "Acceptat",
          "rejected": "Respins",
          "passed": "Trecut",
          "failed": "Eșuat",
          "changed": "Modificat",
          "unchanged": "Nemodificat",
          "submitted": "Trimis",
          "presentation_only": "Doar prezentare",
          "not_reached": "Neatins",
          "not_run_dry_test": "Nerulat în testul de probă",
          "absent": "Absent",
          "ignored": "Ignorat"
        },
        "reasons": {
          "invalid_payload": "Payload-ul nu a putut fi decodat sau analizat.",
          "payload_not_mapped": "Valoarea normalizată nu se potrivește cu niciuna dintre valorile configurate ale acestei asocieri.",
          "sensor_id_mismatch": "ID-ul senzorului din topicul partajat aparține altei asocieri.",
          "retained_message_ignored": "Politica de siguranță pentru mesaje retained a respins acest mesaj.",
          "topic_not_matched": "Topicul nu se potrivește exact cu o asociere configurată.",
          "internal_error": "Fluxul de procesare a senzorului a eșuat în siguranță.",
          "duplicate_state": "Senzorul a repetat starea pe care o raportase deja.",
          "auto_clear": "Senzorul a revenit la repaus după întârzierea de revenire.",
          "retrigger_suppressed": "O repetare a aceluiași eveniment în fereastra de repetare.",
          "retained_state_only": "Un mesaj retained a setat starea curentă fără a declanșa.",
          "state_field_absent": "Mesajul nu are câmp de stare (de exemplu o actualizare doar de baterie), deci starea senzorului rămâne neschimbată."
        },
        "stages": {
          "message_received": "Mesaj primit",
          "binding_match": "Topicul s-a potrivit cu asocierea",
          "binding_enabled": "Asociere activată",
          "payload_decode": "Decodare UTF-8",
          "retained_policy": "Politica mesajelor retained",
          "payload_parse": "Analiza payload-ului",
          "sensor_id_match": "ID-ul senzorului din topicul partajat",
          "normalization": "Normalizare",
          "payload_mapping": "Maparea payload-ului",
          "activity_coalescing": "Comasarea istoricului de activitate",
          "sensor_pipeline": "Fluxul canonic al senzorilor",
          "state_field": "Câmpul de stare",
          "payload_size": "Dimensiunea payload-ului"
        },
        "pipelineResult": "Fluxul senzorului",
        "submittedToPipeline": "Trimis în fluxul normal al senzorilor de alarmă",
        "notSubmittedToPipeline": "Netrimis",
        "overviewHelp": "Inspectează abonamentele asocierilor de senzori, rezultatele recente ale mapării și diagnosticarea sigură a payload-urilor.",
        "openDiagnostics": "Deschide Diagnosticarea",
        "identicalRepeated": "{{count}} de mesaje identice respinse au fost observate; afișate ca o singură înregistrare de diagnosticare limitată.",
        "identicalRepeated_one": "{{count}} mesaj identic respins a fost observat; afișat ca o singură înregistrare de diagnosticare limitată.",
        "identicalRepeated_few": "{{count}} mesaje identice respinse au fost observate; afișate ca o singură înregistrare de diagnosticare limitată.",
        "qos": "QoS",
        "scopeTopic": "Un singur topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min",
        "durationMinutes_few": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Manager MQTT",
      "subtitle": "Configurează puntea MQTT opțională pentru publicarea stării, comenzi securizate, primirea evenimentelor senzorilor, asocieri pe senzor și Descoperire.",
      "sections": {
        "overview": "Prezentare generală",
        "publishing": "Publicare",
        "commands": "Comenzi",
        "sensors": "Senzori",
        "discovery": "Descoperire",
        "advanced": "Avansat",
        "tagReaders": "Cititoare de taguri",
        "help": "Ajutor",
        "diagnostics": "Diagnosticare"
      },
      "fields": {
        "securityEvents": "Publică evenimentele de securitate",
        "integrationEvents": "Publică evenimentele de integrare",
        "schema": "Schema MQTT",
        "topicSummary": "Rezumatul topicurilor",
        "commandExample": "Exemplu de comandă",
        "sensorEventExample": "Exemplu de eveniment de senzor"
      },
      "warnings": {
        "mqttUnavailable": "Pentru a face MQTT disponibil, configurează integrarea MQTT din Home Assistant cu un broker, apoi folosește aici Reîncarcă puntea MQTT.",
        "commandTopicEnabled": "Comenzile MQTT pot controla alarma. Folosește doar cu un broker și o rețea de încredere.",
        "commandsWithoutPin": "Comenzile fără PIN sunt mai puțin sigure. Cere PIN, cu excepția cazului în care sursa este complet de încredere.",
        "disarmWithoutPin": "Dezarmarea fără PIN nu este sigură, decât dacă brokerul și rețeaua ta sunt strict de încredere.",
        "genericSensorEvents": "Evenimentele generice ale senzorilor MQTT intră în fluxul normal al senzorilor de alarmă.",
        "unknownSensors": "Senzorii MQTT necunoscuți sunt permiși. Verifică atent numele și ID-urile surselor.",
        "autoPromoteSensors": "Promovarea automată poate crea senzori gestionați din ID-uri MQTT noi.",
        "retainEvents": "Mesajele de eveniment retained îi pot deruta pe abonați și ar trebui, în mod normal, să rămână dezactivate.",
        "discoveryEnabled": "Descoperirea MQTT este avansată și poate crea entități duplicat în această instanță Home Assistant."
      },
      "actions": {
        "openMqttManager": "Deschide Managerul MQTT",
        "openSensors": "Configurează asocierile senzorilor în Senzori"
      },
      "status": {
        "bridge": "Punte MQTT",
        "baseTopic": "Topic de bază",
        "stateTopic": "Topicul de stare",
        "commandTopic": "Topicul de comenzi",
        "genericSensorTopic": "Topicul generic al senzorilor",
        "sensorBindings": "Asocieri de senzori",
        "discovery": "Descoperire",
        "reloaded": "Reîncărcarea punții MQTT a fost cerută.",
        "testPublished": "Publicarea de test MQTT a fost cerută.",
        "discoveryPublished": "Publicarea descoperirii MQTT a fost cerută.",
        "discoveryCleared": "Ștergerea descoperirii MQTT a fost cerută."
      },
      "help": {
        "commands": {
          "summary": "Valorile PIN nu sunt publicate niciodată înapoi de RUBISE Home Alarm. Payload-urile comenzilor sunt validate de logica existentă a alarmei.",
          "title": "Comenzi și rezultatele comenzilor",
          "description": "Abonează-te mai întâi la topicul de rezultate, apoi publică o cerere. Comenzile acceptate sunt PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS și DISARM.",
          "choose": "Exemplu de comandă",
          "code": "PIN-ul utilizatorului RUBISE este păstrat ca șir între ghilimele, pentru a păstra zerourile de la început. PING și STATUS nu au nevoie de el.",
          "requestId": "Valoare de corelare generată de client, copiată în rezultatul comenzii.",
          "source": "Nume stabil al clientului, folosit în contextul de audit și în filtrul opțional Surse permise.",
          "resultsTitle": "Tratarea rezultatului",
          "results": "accepted arată dacă RUBISE a aplicat cererea. Un rezultat respins include un motiv sigur și starea curentă a blocării.",
          "enabled": "Abonamentul la comenzi este activat în prezent.",
          "disabled": "Abonamentul la comenzi este dezactivat în prezent. Activează-l în Comenzi înainte de testare.",
          "denials": "Motivele frecvente de refuz includ invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed și retained_message_ignored."
        },
        "sensors": "sensor_event generic acceptă JSON normalizat. Asocierile MQTT pe senzor sunt configurate pe fiecare senzor gestionat, în fila Senzori.",
        "advanced": "Aceste valori sunt afișate pentru clienții MQTT și pentru diagnosticare. Valorile datelor, cheile modurilor, numele evenimentelor și numele topicurilor rămân tehnice.",
        "securityEvents": "Publică evenimentele de alarmă/securitate din ciclul de viață, precum blocarea, SOS și refuzul comenzilor, când sunt disponibile.",
        "integrationEvents": "Publică evenimente selectate ale punții/integrării, precum activitatea RF Bridge sau ESPHome, când este activat.",
        "intro": "Află cum conectezi clienți MQTT la brokerul folosit de Home Assistant, înțelege topicurile RUBISE și construiește comenzi, evenimente de senzori, asocieri și scanări de taguri în siguranță.",
        "platform": "Format de exemplu",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Payload sau topic brut"
        },
        "bridgeAvailable": "MQTT disponibil · {{count}} abonament(e) active",
        "bridgeAvailable_one": "MQTT disponibil · {{count}} abonament activ",
        "bridgeAvailable_few": "MQTT disponibil · {{count}} abonamente active",
        "bridgeUnavailable": "MQTT este indisponibil sau deconectat",
        "copy": "Copiază",
        "copied": "Copiat",
        "copyLabel": "Copiază {{label}}",
        "copySuccess": "Exemplul MQTT a fost copiat.",
        "copyFailed": "Browserul nu a putut copia acest exemplu MQTT.",
        "broker": {
          "title": "Configurarea brokerului și a conexiunii",
          "description": "Un broker MQTT este serverul de mesaje partajat de Home Assistant, RUBISE și clienții MQTT. RUBISE folosește integrarea MQTT din Home Assistant; nu se conectează direct la broker și nu stochează credențialele brokerului.",
          "whereTitle": "Unde rulează brokerul",
          "whereBody": "Folosește add-on-ul Mosquitto Broker pe Home Assistant OS, un alt calculator de încredere din rețeaua locală sau un alt broker deja configurat pentru Home Assistant.",
          "addressTitle": "Ce adresă să folosești",
          "addressBody": "127.0.0.1 înseamnă calculatorul pe care rulează mosquitto_pub. De pe un alt calculator, folosește numele de gazdă LAN sau adresa IP a calculatorului brokerului.",
          "integrationTitle": "Conexiunea Home Assistant",
          "integrationBody": "Configurează Setări → Dispozitive și servicii → MQTT cu gazda brokerului, portul, autentificarea și setările TLS. Managerul MQTT devine disponibil după ce Home Assistant se conectează.",
          "securityTitle": "Porturi și securitate",
          "securityBody": "Portul 1883 înseamnă de obicei MQTT necriptat, iar 8883 înseamnă de obicei MQTT prin TLS, dar folosește valorile configurate pe brokerul tău. Păstrează topicurile de comenzi într-o rețea de încredere.",
          "stepInstall": "Instalează sau identifică brokerul MQTT și creează credențiale conform documentației brokerului.",
          "stepIntegration": "Conectează integrarea MQTT din Home Assistant la acel broker și confirmă că este disponibil.",
          "stepEnable": "Activează puntea MQTT RUBISE, apoi activează doar funcțiile de intrare pe care intenționezi să le folosești.",
          "stepSubscribe": "Abonează-te la un topic de stare sau de rezultate înainte de a publica o cerere de test.",
          "authNote": "Clienții autentificați pot avea nevoie de -u <USERNAME> și de opțiunea clientului lor pentru o parolă securizată. Adaugă opțiuni TLS, precum --cafile, doar când brokerul le cere. RUBISE nu stochează niciodată aceste argumente ale clientului."
        },
        "topics": {
          "title": "Topicuri și direcția mesajelor",
          "description": "Un topic este canalul denumit folosit de publicatori și abonați. Aceste valori urmează configurația curentă RUBISE.",
          "purpose": "Scop",
          "topic": "Topicul curent",
          "direction": "Direcție",
          "behavior": "Comportament",
          "availability": "Disponibilitate",
          "availabilityDescription": "Starea punții online/offline, retained.",
          "state": "Stare simplă",
          "stateDescription": "Starea alarmei, retained, în format citibil de mașină.",
          "status": "Stare detaliată",
          "statusDescription": "Stare JSON retained pentru tablouri de bord și panouri.",
          "events": "Flux de evenimente",
          "eventsDescription": "Evenimente de alarmă, securitate, integrare și, opțional, de senzori, non-retained.",
          "commands": "Comenzi",
          "commandsDescription": "Cereri non-retained primite și validate de RUBISE.",
          "commandResults": "Rezultatele comenzilor",
          "commandResultsDescription": "Rezultat acceptat sau refuzat, non-retained, corelat prin request_id.",
          "sensorEvents": "Evenimente generice de senzori",
          "sensorEventsDescription": "JSON normalizat de senzor, non-retained, primit de RUBISE.",
          "retainWarning": "Folosește retain pentru disponibilitate, stare și status, când un instantaneu curent este util. Nu folosi niciodată retain pentru comenzi, evenimente generice de senzori sau scanări de taguri."
        },
        "direction": {
          "inbound": "Client → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Evenimente generice de senzori",
          "description": "Folosește sensor_event când publicatorul poate trimite un obiect senzor normalizat complet, care conține un ID, un tip, un eveniment și o stare.",
          "enabled": "Primirea evenimentelor generice de senzori este activată în prezent.",
          "disabled": "Primirea evenimentelor generice de senzori este dezactivată în prezent. Activează-o în Senzori înainte de testare.",
          "distinction": "Evenimentele generice de senzori descriu deja un eveniment RUBISE normalizat. Asocierile pe senzor, în schimb, traduc payload-ul simplu de stare existent al unui dispozitiv în acea formă normalizată."
        },
        "bindings": {
          "title": "Asocieri MQTT pe senzor",
          "description": "Asocierile de stare MQTT sunt configurate pe senzorii gestionați, în fila Senzori. Ele se abonează la un topic existent al dispozitivului și traduc starea lui text sau JSON într-un eveniment de senzor RUBISE.",
          "openSensors": "Deschide Senzorii",
          "stepNew": "Pentru un senzor MQTT nou, deschide Senzori → Senzori MQTT → Adaugă senzor MQTT.",
          "stepExisting": "Pentru un senzor gestionat existent, editează-l și adaugă o asociere cu un topic de stare MQTT.",
          "stepConfigure": "Setează topicul exact, formatul payload-ului, QoS, valorile acceptate, căile JSON și politica pentru mesaje retained.",
          "stepReload": "Salvează senzorul și reîncarcă puntea MQTT când un abonament modificat nu este încă activ.",
          "choose": "Asociere configurată",
          "topic": "Topic exact",
          "format": "Format și QoS",
          "acceptedActive": "Valori deschis / activ",
          "acceptedInactive": "Valori închis / inactiv",
          "paths": "Căi JSON: state={{state}}, ID senzor={{id}}, ID necesar={{match}}. Acestea sunt căi simple cu puncte, nu JSONPath complet.",
          "mapping": "Listele de payload-uri text sunt exacte și sensibile la majuscule. Senzorii de contact mapează valorile deschis/închis la stări de contact; senzorii de mișcare și ceilalți mapează valorile active/inactive configurate, folosind tipul senzorului gestionat.",
          "observability": "Payload-urile respinse ale asocierilor nu declanșează niciodată alarma. Motivele sigure sunt înregistrate în jurnal, iar MQTT_SENSOR_EVENT_REJECTED este emis pe fluxul de evenimente când publicarea evenimentelor este disponibilă; PIN-urile și secretele credențialelor nu sunt incluse.",
          "noBindings": "Nu este configurată nicio asociere de stare MQTT. Folosește Deschide Senzorii pentru a crea una, apoi revino aici pentru exemple adaptate.",
          "bridgeDisabled": "Puntea MQTT este dezactivată.",
          "globalDisabled": "Asocierile globale ale senzorilor MQTT sunt dezactivate.",
          "sensorDisabled": "Senzorul gestionat este dezactivat.",
          "bindingDisabled": "Această asociere este dezactivată.",
          "topicMissing": "Această asociere nu are topic.",
          "wildcardTopic": "Topicurile cu wildcard nu sunt permise pentru asocierile de senzori.",
          "reservedTopic": "Acest topic intră în conflict cu un topic rezervat RUBISE.",
          "ready": "Această asociere este eligibilă pentru abonare.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Cititoare de taguri MQTT",
          "description": "Un cititor de taguri se abonează la un singur topic exact și prezintă o credențială sistemului unificat de identitate. Nu este același lucru cu topicul de comenzi al alarmei.",
          "choose": "Cititor configurat",
          "topic": "Topicul exact al scanării",
          "payload": "Formatul payload-ului și calea JSON",
          "mode": "Modul cititorului",
          "policy": "Autentificare și normalizare",
          "noReaders": "Nu este configurat niciun cititor de taguri MQTT. Adaugă unul în Cititoare de taguri pentru a genera un exemplu adaptat.",
          "safety": "Credențialele necunoscute nu fac nimic implicit. Scanările retained sunt respinse, ID-urile de evenimente repetate și pauzele previn duplicatele, iar orice acțiune de alarmă folosește în continuare fluxul normal de autorizare."
        },
        "examples": {
          "subscribeStatus": "Abonează-te la starea detaliată",
          "subscribeResults": "Abonează-te la rezultatele comenzilor",
          "publishCommand": "Publică comanda selectată",
          "publishSensorEvent": "Publică un eveniment generic de senzor",
          "publishBindingActive": "Publică starea deschis sau activ a asocierii",
          "publishBindingInactive": "Publică starea închis sau inactiv a asocierii",
          "publishTagScan": "Publică scanarea cititorului de taguri"
        },
        "rejections": {
          "reason": "Motiv",
          "meaning": "Semnificație",
          "action": "Ce să verifici",
          "effect": "Efect asupra alarmei",
          "invalidPayload": "Analiza JSON sau a payload-ului a eșuat.",
          "notMapped": "Starea observată nu s-a potrivit cu niciuna dintre listele de payload-uri configurate.",
          "idMismatch": "Un mesaj JSON de pe un topic partajat aparține unui alt ID de senzor.",
          "retained": "Brokerul a marcat mesajul ca retained, iar politica de siguranță l-a respins.",
          "internal": "Fluxul normalizat al senzorilor a fost indisponibil sau procesarea a eșuat.",
          "noSubscription": "Niciun abonament",
          "noSubscriptionMeaning": "RUBISE nu a primit niciodată mesajul, deoarece puntea, asocierea globală, senzorul, asocierea sau topicul este inactiv.",
          "checkJson": "Validează JSON-ul și căile cu puncte configurate.",
          "checkLists": "Potrivește exact ortografia și majusculele cu valorile acceptate.",
          "checkId": "Verifică json_sensor_id_path și match_sensor_id.",
          "publishWithoutRetain": "Publică fără indicatorul retain.",
          "checkLogs": "Verifică jurnalele sigure ale Home Assistant și disponibilitatea punții.",
          "reload": "Activează toate porțile, folosește un topic exact, nerezervat, și reîncarcă puntea.",
          "noTrigger": "Respins; fără declanșarea alarmei.",
          "intentionalIgnore": "Ignorat pentru această asociere.",
          "notReceived": "Niciun eveniment nu ajunge în fluxul senzorilor."
        },
        "troubleshooting": {
          "title": "Depanare și siguranță",
          "unavailable": "MQTT indisponibil înseamnă că Home Assistant nu este conectat la un broker sau că integrarea MQTT nu este încărcată.",
          "noResult": "Dacă comenzile nu produc niciun rezultat, abonează-te mai întâi, verifică topicurile curente exacte, activează rezultatele comenzilor și confirmă că sursa este permisă.",
          "invalidPayload": "Folosește JSON real în producție. Utilizatorii PowerShell ar trebui să prefere ConvertTo-Json, pentru a evita eliminarea ghilimelelor.",
          "retained": "Elimină de pe broker mesajele retained de comandă, de senzori sau de scanare, înainte de a reconecta clienții.",
          "reload": "Reîncarcă puntea MQTT după ce schimbi topicuri, asocieri, cititoare sau setările Descoperirii, când abonamentele nu se actualizează.",
          "privacy": "RUBISE nu include valori PIN, credențiale brute sau parole ale brokerului în rezultatele publicate sau în diagnosticarea normală."
        }
      },
      "errors": {
        "actionFailed": "Acțiunea MQTT a eșuat."
      },
      "modern": {
        "attention": "Necesită atenție",
        "bridgeHealth": "Sănătatea punții",
        "editReader": "Editează cititorul",
        "section": "Secțiunea Manager MQTT",
        "subscriptions": "Abonamente",
        "inbound": "Funcții de intrare",
        "security": "Postura de securitate",
        "outbound": "Publicare de ieșire",
        "summary": "Rezumat operațional MQTT",
        "collapseReader": "Restrânge setările cititorului",
        "outboundHelp": "Canalele de stare și de evenimente publicate de RUBISE.",
        "noAttention": "Nicio avertizare de configurare MQTT nu necesită atenție.",
        "attentionHelp": "Setări sau condiții de rulare care merită verificate.",
        "securityHelp": "Protecții cu impact mare și comportamentul opțional al descoperirii.",
        "schemaHelp": "Schema MQTT curentă a RUBISE și registrul topicurilor configurate.",
        "bridgeHealthHelp": "Disponibilitatea MQTT din Home Assistant și rezumatul conexiunii curente RUBISE.",
        "advancedDescription": "Inspectează schema activă, registrul topicurilor și exemple sigure de payload.",
        "tagReadersDescription": "Gestionează cititoarele de credențiale MQTT de încredere, fără a expune valorile credențialelor.",
        "sensorsDescription": "Primește evenimente normalizate de senzori și gestionează asocierile de stare MQTT pe senzor.",
        "inboundHelp": "Comenzi, evenimente de senzori, asocieri și cititoare de credențiale acceptate de RUBISE.",
        "discoveryDescription": "Publică entități opționale de Descoperire MQTT Home Assistant și alege sursele eligibile de senzori gestionați.",
        "publishingDescription": "Alege ce fluxuri de stare și de evenimente RUBISE sunt publicate și cum este tratată starea retained.",
        "overviewDescription": "Verifică dintr-o privire sănătatea punții, publicarea de ieșire, controalele de intrare și setările de siguranță.",
        "commandsDescription": "Controlează alarma printr-un topic de comenzi MQTT de încredere, folosind fluxul de autorizare existent."
      },
      "sensorsTab": {
        "add": "Adaugă senzor MQTT",
        "turnOn": "Pornește",
        "listTitle": "Senzori MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Tăcut",
        "tamper": "Sabotaj",
        "healthSensors": "Senzori MQTT",
        "listen": "Ascultă",
        "lowBatteryCount": "Baterie descărcată",
        "healthTitle": "Sănătatea senzorilor",
        "state": "Stare: {{value}}",
        "edit": "Editează în Senzori",
        "battery": "Baterie {{value}}%",
        "batteryLow": "Baterie descărcată {{value}}%",
        "open": "Deschide senzorii MQTT",
        "lastMessage": "Ultimul mesaj: {{value}}",
        "importZigbee2mqtt": "Importă din Zigbee2MQTT",
        "genericTitle": "Avansat: topicul partajat de evenimente ale senzorilor",
        "empty": "Încă nu există senzori MQTT. Folosește Adaugă senzor MQTT.",
        "healthHelp": "Starea online, bateria și tăcerea senzorilor MQTT.",
        "inputOff": "Intrarea senzorilor MQTT este oprită, deci senzorii MQTT sunt ignorați.",
        "summary": "Senzori: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Necesită atenție: {{attention}}",
        "description": "Senzorii care raportează prin MQTT, cu starea lor de sănătate. Adaugă senzori aici sau în Senzori."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Armare Plecat",
          "arm_home": "Armare Acasă",
          "arm_night": "Armare Noapte",
          "arm_vacation": "Armare Vacanță",
          "arm_custom_bypass": "Armare cu ocolire personalizată",
          "disarm": "Dezarmare"
        },
        "compatible": "Compatibil",
        "title": "Formatul comenzilor",
        "strict": "Strict (RUBISE)",
        "shellExample": "Test din linia de comandă",
        "haExample": "Panoul de alarmă MQTT din Home Assistant",
        "stateNames": "Numele stărilor de pe topicul de stare",
        "help": "Alege ce acceptă topicul de comenzi.",
        "payloadNames": "Numele comenzilor (lasă gol pentru numele standard)",
        "disarmNeedsCode": "În modul compatibil, dezarmarea cere întotdeauna un cod.",
        "stateNamesHelp": "Lasă gol pentru a publica numele de stare ale Home Assistant (armed_away, disarmed…). Setează un nume doar dacă tastatura ta așteaptă altul.",
        "strictHelp": "Fiecare armare sau dezarmare trebuie să includă un ID de cerere și un moment de expirare. Mesajele repetate sau întârziate sunt refuzate. Folosește pentru propriile automatizări și pentru dispozitivele RUBISE.",
        "compatibleHelp": "Acceptă ce trimit tastaturile standard de alarmă MQTT: ARM_AWAY sau DISARM simplu, sau JSON cu command și code. Folosește pentru panoul de alarmă MQTT din Home Assistant, tastaturile în stil Alarmo și tabletele de perete.",
        "compatibleRisk": "Oricine poate publica pe acest topic poate încerca comenzi. Dezarmarea cere întotdeauna un cod în acest mod, iar codurile greșite contează pentru blocarea PIN. Protejează-ți brokerul cu utilizator și parolă."
      },
      "getStarted": {
        "fix": {
          "zones": "Deschide Zonele",
          "haMqtt": "Configurează MQTT",
          "broker": "Deschide setările MQTT"
        },
        "status": {
          "broker": "Broker deconectat",
          "haMqtt": "Integrarea MQTT din Home Assistant nu este configurată"
        },
        "steps": {
          "input": "Intrarea senzorilor MQTT este pornită",
          "haMqtt": "Integrarea MQTT din Home Assistant",
          "sensors": "Senzori MQTT adăugați: {{count}}",
          "sensors_one": "Senzori MQTT adăugați: {{count}}",
          "sensors_few": "Senzori MQTT adăugați: {{count}}",
          "broker": "Conectat la brokerul MQTT",
          "zones": "Senzori într-o zonă: {{count}} din {{total}}",
          "zones_one": "Senzori într-o zonă: {{count}} din {{total}}",
          "zones_few": "Senzori într-o zonă: {{count}} din {{total}}"
        },
        "title": "Începe cu senzorii MQTT",
        "help": {
          "input": "Pornește puntea MQTT și asocierile pe senzor.",
          "sensors": "Configurarea ghidată ascultă cât timp declanșezi fiecare senzor.",
          "haMqtt": "Adaugă integrarea MQTT în Setări → Dispozitive și servicii.",
          "broker": "Verifică dacă brokerul rulează și dacă integrarea MQTT se poate autentifica.",
          "zones": "Un senzor fără zonă contează în fiecare mod de armare."
        },
        "description": "Câțiva pași de la lipsa MQTT la senzori care îți protejează locuința."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge extern",
      "mqtt": "MQTT",
      "haEntity": "Entitate HA",
      "custom": "Personalizat",
      "unknown": "Necunoscut",
      "unmanaged": "Negestionat",
      "camera": "Cameră"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Dezarmat",
        "arming": "Se armează",
        "arming_home": "Se armează acasă",
        "arming_away": "Se armează plecat",
        "armed_home": "Armat acasă",
        "armed_away": "Armat plecat",
        "armed_night": "Armat noapte",
        "armed_vacation": "Armat vacanță",
        "armed_custom_bypass": "Armat (ocolire personalizată)",
        "pending": "Întârziere la intrare",
        "triggered": "Declanșat",
        "unavailable": "Indisponibil",
        "unknown": "Necunoscut",
        "lockedOut": "Blocat"
      },
      "actions": {
        "armHome": "Armează acasă",
        "armAway": "Armează plecat",
        "armNight": "Armează noapte",
        "armVacation": "Armează vacanță",
        "armCustomBypass": "Armează personalizat",
        "disarm": "Dezarmează",
        "clear": "Golește",
        "enter": "Enter",
        "backspace": "Șterge caracter",
        "history": "Istoric",
        "guidedTest": "Rulează testul ghidat al alarmei"
      },
      "timers": {
        "exit_delay": "Întârziere la ieșire",
        "entry_delay": "Întârziere la intrare",
        "trigger_timeout": "Durata alarmei",
        "lockout": "Blocare PIN"
      },
      "messages": {
        "ready": "Pregătit",
        "readyToArm": "Pregătit pentru armare",
        "sensorsActive": "{{count}} de senzori activi",
        "sensorsActive_one": "{{count}} senzor activ",
        "sensorsActive_few": "{{count}} senzori activi",
        "noModesEnabled": "Niciun mod de armare activat. Configurează modurile în RUBISE Home Alarm.",
        "enterPin": "Introdu PIN-ul",
        "pinRequired": "PIN necesar",
        "wrongPin": "PIN greșit",
        "pinLocked": "PIN blocat",
        "commandAccepted": "Comandă acceptată",
        "commandUnavailable": "Comandă indisponibilă",
        "commandNotAllowed": "Comandă nepermisă",
        "missingCode": "PIN necesar",
        "invalidPayload": "Payload de comandă invalid",
        "triggeredBy": "Declanșat de {{sensor}}",
        "recentActivity": "Activitate recentă",
        "activeSensors": "Senzori activi",
        "lastAction": "Ultima acțiune",
        "sourceHealth": "Starea surselor",
        "configError": "Configurează o entitate alarm_control_panel pentru acest card.",
        "eventsUnavailable": "Actualizările live nu sunt disponibile; ar putea fi nevoie de interogare periodică (polling).",
        "safetyGestureEnabled": "Gest de siguranță activat"
      },
      "editor": {
        "layout": "Aspect",
        "autoProfile": "Profil automat",
        "updateMode": "Mod de actualizare",
        "pinEntryMode": "Mod de introducere PIN",
        "showRecentSensors": "Afișează senzorii recenți",
        "showActiveSensors": "Afișează senzorii activi",
        "showZones": "Afișează zonele",
        "showSourceHealth": "Afișează starea surselor",
        "sosEnabled": "Gest de siguranță",
        "sosGesture": "Gest",
        "sosHoldSeconds": "Secunde de apăsare",
        "activityTimeFormat": {
          "label": "Ora activității",
          "elapsed": "Cât timp în urmă",
          "clock": "Ora exactă",
          "both": "Ambele"
        },
        "moreViewMode": {
          "label": "Vizualizare detalii",
          "takeover": "Ecranul cardului",
          "dialog": "Fereastră pop-up"
        },
        "iconUrl": {
          "label": "URL pictogramă personalizată",
          "description": "URL de imagine opțional. Dacă nu este disponibil, se folosește emblema RUBISE."
        },
        "hiddenAction": {
          "title": "Acțiune ascunsă",
          "enabled": "Activează acțiunea ascunsă",
          "description": "Gest ascuns opțional pentru acțiuni de urgență/SOS, fără un buton SOS vizibil.",
          "gesture": "Gest",
          "gestures": {
            "disabled": "Dezactivat",
            "cornerTopLeft": "Ține apăsat colțul din stânga sus",
            "cornerTopRight": "Ține apăsat colțul din dreapta sus",
            "cornerBottomLeft": "Ține apăsat colțul din stânga jos",
            "cornerBottomRight": "Ține apăsat colțul din dreapta jos",
            "holdDisarm": "Ține apăsat Dezarmează",
            "holdPinButton": "Ține apăsat un buton al tastaturii"
          },
          "holdSeconds": "Durata apăsării",
          "pinButton": "Buton al tastaturii",
          "confirm": "Cere confirmare",
          "disarmWarning": "Dacă Dezarmează deschide confirmarea prin PIN, configurează ca rezervă un gest cu buton al tastaturii."
        },
        "language": {
          "label": "Limbă",
          "auto": "Auto",
          "description": "Auto urmează limba panoului RUBISE, când este disponibilă, apoi limba Home Assistant, cu engleza ca alternativă."
        }
      },
      "pin": {
        "code": "Cod",
        "enterCode": "Introdu codul",
        "enterCodeForAction": "Introdu codul: {{action}}"
      },
      "status": {
        "ready": "Pregătit",
        "readyToArm": "Pregătit pentru armare",
        "protected": "Protejat",
        "stateUnavailable": "Stare indisponibilă",
        "alarmTriggered": "Alarmă declanșată",
        "triggeredBy": "Declanșat de {{sensor}}",
        "entryDelay": "Întârziere la intrare · {{time}}",
        "exitDelay": "Întârziere la ieșire · {{time}}",
        "lockedOutRemaining": "Blocat · {{time}}",
        "activeSensors": "{{count}} de senzori activi",
        "activeSensors_one": "{{count}} senzor activ",
        "activeSensors_few": "{{count}} senzori activi",
        "lastSensor": "Ultimul senzor: {{sensor}}",
        "lastActivity": "Ultima activitate: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Senzori activi",
        "recentActivity": "Activitate recentă"
      },
      "sensors": {
        "more": "+ încă {{count}}",
        "more_one": "+ încă {{count}}",
        "more_few": "+ încă {{count}}",
        "noneActive": "Niciun senzor activ",
        "noRecentActivity": "Nicio activitate recentă"
      },
      "more": {
        "showAll": "Afișează toate",
        "back": "Înapoi",
        "close": "Închide",
        "recentActivityTitle": "Activitate recentă",
        "activeSensorsTitle": "Senzori activi",
        "count": "{{count}} de elemente",
        "count_one": "{{count}} element",
        "count_few": "{{count}} elemente"
      },
      "hiddenAction": {
        "ready": "Acțiune pregătită",
        "confirm": "Confirmă",
        "cancel": "Anulează",
        "sent": "Acțiune trimisă",
        "failed": "Acțiunea a eșuat",
        "prompt": "Confirmă această acțiune sau anulează-o."
      },
      "sensorStates": {
        "open": "Deschis",
        "closed": "Închis",
        "detected": "Detectat",
        "clear": "În repaus",
        "active": "Activ",
        "inactive": "Inactiv",
        "wet": "Umed",
        "dry": "Uscat",
        "on": "Pornit",
        "off": "Oprit",
        "cleared": "Revenit la repaus",
        "alarm": "Alarmă",
        "triggered": "Declanșat",
        "motion": "Mișcare",
        "no_motion": "Fără mișcare",
        "normal": "Normal",
        "idle": "Calm",
        "activity": "Activitate"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Senzor personalizat"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Acceptat",
        "armingHome": "Se armează acasă",
        "armingAway": "Se armează plecat",
        "armingNight": "Se armează noapte",
        "armingVacation": "Se armează vacanță",
        "armingCustom": "Se armează personalizat",
        "disarmed": "Dezarmat",
        "sending": "Se trimite...",
        "confirming": "Se confirmă...",
        "triggering": "Se declanșează...",
        "codeRequired": "Cod necesar",
        "invalidCode": "Cod invalid",
        "lockedOut": "Blocat - {{time}}",
        "commandNotAllowed": "Comandă nepermisă",
        "cannotArmOpenSensors": "Armare imposibilă - senzori deschiși",
        "alarmUnavailable": "Alarmă indisponibilă",
        "commandRejected": "Comandă respinsă",
        "sosAcknowledged": "SOS preluat",
        "sosCleared": "SOS rezolvat"
      },
      "settings": {
        "title": "Card Prezentare generală",
        "description": "Configurează cardul de alarmă compact afișat în fila Prezentare generală.",
        "theme": {
          "label": "Tema cardului",
          "description": "Alege stilul de culoare folosit de cardul de alarmă din Prezentare generală.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Albastru",
            "noir": "Noir",
            "red": "Roșu",
            "gold": "Auriu",
            "green": "Verde",
            "pink": "Roz",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Potrivește controalele cardului la temă",
          "description": "Aplică culoarea temei selectate butoanelor de acțiune, accentelor tastaturii, panourilor de activitate, chenarelor și strălucirii. Stările critice ale alarmei folosesc în continuare culorile de avertizare."
        },
        "themeGlow": {
          "label": "Strălucirea temei",
          "description": "Adaugă cardului o strălucire discretă și o nuanță a culorii temei. Dezactivează-o pentru un card simplu.",
          "options": {
            "off": "Oprită",
            "soft": "Discretă",
            "full": "Intensă"
          }
        },
        "showHeaderIcon": {
          "label": "Afișează pictograma din antet",
          "description": "Afișează emblema RUBISE sau propria imagine lângă titlul cardului."
        },
        "activeSensorLimit": {
          "label": "Senzori activi afișați",
          "description": "Setează 0 pentru a ascunde Senzorii activi. Folosește valori mai mari pentru aspecte de tip monitor sau panou de perete."
        },
        "recentActivityLimit": {
          "label": "Activitate recentă afișată",
          "description": "Setează 0 pentru a ascunde Activitatea recentă."
        },
        "keypadMode": {
          "label": "Comportamentul tastaturii",
          "description": "Afișarea permanentă este utilă pentru panourile de perete.",
          "options": {
            "auto": "Afișează când e nevoie",
            "always": "Afișează mereu tastatura",
            "hidden": "Ascunde tastatura"
          }
        },
        "pinPromptArm": {
          "label": "Solicitare PIN la armare",
          "description": "Controlează când cere cardul un PIN înainte de armare. Verificările PIN din backend se aplică în continuare."
        },
        "pinPromptDisarm": {
          "label": "Solicitare PIN la dezarmare",
          "description": "Controlează când cere cardul un PIN înainte de dezarmare. Verificările PIN din backend se aplică în continuare."
        },
        "pinPrompt": {
          "options": {
            "system": "Folosește setările alarmei",
            "always": "Cere mereu mai întâi",
            "onReject": "Cere doar dacă este necesar"
          }
        },
        "fastFeedback": {
          "label": "Feedback vizual rapid",
          "description": "Actualizează cardul imediat, în timp ce se așteaptă ca Home Assistant să confirme starea alarmei."
        },
        "showSensorSource": {
          "label": "Afișează sursa senzorului"
        },
        "showSensorDuration": {
          "label": "Afișează durata senzorului"
        },
        "layout": {
          "label": "Aspectul cardului",
          "description": "Alege câte informații afișează cardul de alarmă din Prezentare generală.",
          "options": {
            "auto": "Auto",
            "compact": "Compact",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Panou de perete"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Ecran de confirmare PIN",
          "description": "Afișează un ecran de confirmare PIN dedicat înainte de trimiterea comenzilor protejate ale alarmei."
        },
        "pinTakeoverTimeout": {
          "label": "Expirarea confirmării PIN",
          "description": "Cât timp rămâne deschis ecranul de confirmare înainte să se anuleze automat."
        },
        "keypadButtonSize": {
          "label": "Dimensiunea butoanelor tastaturii",
          "description": "Alege dimensiunea butoanelor tastaturii folosită de cardul de alarmă din Prezentare generală."
        },
        "keypadDensity": {
          "label": "Spațierea tastaturii",
          "description": "Alege cât de apropiate sunt butoanele tastaturii."
        },
        "unavailableGrace": {
          "label": "Perioadă de grație la indisponibilitate",
          "description": "Păstrează vizibilă ultima stare cunoscută a cardului atâtea secunde cât se reconectează Home Assistant. Setează 0 pentru a afișa imediat indisponibil."
        },
        "sos": {
          "title": "Afișare SOS / Constrângere",
          "description": "Controlează cum afișează Smart Alarm Card incidentele de urgență active. Constrângerea silențioasă rămâne ascunsă dacă nu este activată explicit.",
          "showSosIncidents": {
            "label": "Afișează incidentele SOS",
            "description": "Afișează pe card incidentele SOS vizibile sau cu panică sonoră."
          },
          "showDuressIncidents": {
            "label": "Afișează incidentele de constrângere",
            "description": "Afișează pe acest card incidentele de constrângere silențioasă. Lasă dezactivat pentru tablouri de bord comune sau publice."
          },
          "showButton": {
            "label": "Afișează butonul SOS vizibil",
            "description": "Adaugă un buton SOS cu confirmare prin apăsare lungă. Este dezactivat implicit pentru a evita acțiunile de panică accidentale."
          },
          "holdSeconds": {
            "label": "Durata apăsării butonului SOS",
            "description": "Cât timp trebuie ținut apăsat butonul SOS vizibil înainte să apară confirmarea."
          },
          "showAcknowledge": {
            "label": "Afișează acțiunea de preluare",
            "description": "Permite cardului să preia incidentele active atunci când politica backend o permite."
          },
          "showClear": {
            "label": "Afișează acțiunea de rezolvare",
            "description": "Permite cardului să rezolve incidentele active atunci când politica backend o permite."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Ecran de confirmare PIN",
        "pinTakeoverTimeout": "Expirarea confirmării PIN",
        "keypadButtonSize": "Dimensiunea butoanelor tastaturii",
        "keypadDensity": "Spațierea tastaturii",
        "advancedKeypad": "Opțiuni tastatură",
        "keypadMode": "Comportamentul tastaturii",
        "activeSensorLimit": "Senzori activi afișați",
        "recentActivityLimit": "Activitate recentă afișată"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Mică",
          "medium": "Medie",
          "large": "Mare",
          "xl": "Foarte mare",
          "custom": "Personalizată"
        },
        "density": {
          "compact": "Compact",
          "balanced": "Echilibrat",
          "comfortable": "Confortabil"
        }
      },
      "takeover": {
        "title": "Confirmă comanda",
        "prompt": "Introdu un PIN valid pentru a confirma {{action}}.",
        "cancel": "Anulează",
        "ok": "OK",
        "timeout": "Se anulează în {{seconds}}s",
        "accepted": "Comandă acceptată",
        "cancelled": "Introducerea PIN-ului a fost anulată",
        "expired": "Introducerea PIN-ului a expirat",
        "invalidPin": "PIN invalid",
        "lockedOut": "Blocat",
        "commandRejected": "Comandă respinsă"
      },
      "layouts": {
        "monitorLabel": "Monitor de senzori",
        "recentCount": "{{count}} de recente",
        "recentCount_one": "{{count}} recentă",
        "recentCount_few": "{{count}} recente"
      },
      "pin": {
        "sosControlGeneric": "Acțiune disponibilă - introdu PIN-ul de control",
        "sosControlAcknowledge": "SOS activ - introdu PIN-ul de control SOS pentru a prelua",
        "sosControlClear": "SOS activ - introdu PIN-ul de control SOS pentru a rezolva",
        "sosControlAcknowledgeThenClear": "SOS activ - introdu PIN-ul de control SOS pentru a prelua. Introdu-l din nou pentru a rezolva."
      },
      "unavailable": {
        "stateUnavailable": "Stare indisponibilă",
        "reconnecting": "Se reconectează...",
        "lastKnown": "Ultima cunoscută",
        "reconnectingLastKnown": "Se reconectează... se afișează ultima stare cunoscută.",
        "commandNotSent": "Comanda nu a putut fi trimisă. Home Assistant se reconectează."
      },
      "sos": {
        "title": "Incident SOS activ",
        "duressTitle": "Incident de urgență activ",
        "active": "Activ",
        "acknowledged": "Preluat",
        "activeFor": "activ de {{time}}",
        "source": "Sursă: {{source}}",
        "acknowledge": "Preia",
        "acknowledgeWithPin": "Preia cu PIN",
        "clear": "Rezolvă",
        "clearWithPin": "Rezolvă cu PIN",
        "acknowledgeCommand": "Preia incidentul SOS",
        "clearCommand": "Rezolvă incidentul SOS",
        "noActiveIncident": "Niciun incident SOS activ",
        "button": "SOS",
        "buttonAria": "Ține apăsat pentru a porni urgența SOS",
        "buttonHold": "Ține {{seconds}}s",
        "behaviors": {
          "silent_duress": "Constrângere silențioasă",
          "silent_disarm": "Constrângere silențioasă",
          "loud_panic": "Panică sonoră",
          "incident_only": "Doar incident",
          "trigger_alarm": "Declanșează alarma",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Încă deschise",
        "consequenceBypass": "Dacă sunt încă deschise când se armează alarma, sunt ocolite până se închid.",
        "consequenceViolation": "Dacă sunt încă deschise când se armează alarma, vor declanșa alarma.",
        "armAnyway": "Armează oricum",
        "cancel": "Anulează",
        "cancelled": "Armarea a fost anulată.",
        "armingWithOpen": "Se armează. Încă deschise: {{sensors}}",
        "bypassed": "Ocolite până la închidere: {{sensors}}",
        "verificationFailed": "Nu s-au putut verifica ușile și ferestrele.",
        "unavailableSensor": "{{name}} (indisponibil)"
      }
    },
    "alarmCard": {
      "title": "Card de alarmă",
      "description": "Înregistrează resursa cardului RUBISE, copiază șabloane pentru tabloul de bord și gestionează valorile implicite de rezervă pentru cardurile configurate minimal.",
      "sections": {
        "appearance": {
          "title": "Aspectul cardului (valori de rezervă)",
          "description": "Controlează cum apare cardul de alarmă personalizat RUBISE în tablourile de bord."
        },
        "content": {
          "title": "Conținutul tabloului de bord (valori de rezervă)",
          "description": "Alege câte informații despre senzori apar în card."
        },
        "keypad": {
          "title": "Tastatură și PIN (valori de rezervă)",
          "description": "Configurează cum cere și cum afișează cardul introducerea PIN-ului."
        },
        "setup": {
          "title": "Configurarea cardului smart",
          "description": "Înregistrează resursa cardului personalizat și consultă ghidul de configurare manuală."
        },
        "manual": {
          "title": "Configurare manuală",
          "description": "Copiază URL-ul resursei sau YAML-ul cardului dacă preferi să configurezi singur cardul."
        }
      },
      "setupGuidance": {
        "title": "Ghid de configurare",
        "description": "Înregistrează resursa, repornește sau reîncarcă Home Assistant, apoi adaugă și configurează fiecare card RUBISE din editorul de carduri al tabloului de bord.",
        "perCard": "Fiecare card din tabloul de bord poate avea propriul aspect, dimensiune, temă, comportament al tastaturii și afișare a senzorilor.",
        "globalFallback": "Setările globale sunt doar valori implicite de rezervă. Setările per card au prioritate."
      },
      "templates": {
        "title": "Șabloane de card",
        "description": "Copiază o configurație YAML de pornire pentru diferite tipuri de tablouri de bord.",
        "standard": "Card standard pentru tablou de bord",
        "mobile": "Card mobil compact",
        "wall": "Card pentru tabletă / panou de perete",
        "monitor": "Card monitor de senzori",
        "compatibility": "Card de compatibilitate",
        "copy": "Copiază YAML",
        "copied": "Copiat"
      },
      "everyday": {
        "description": "Valori implicite pentru fiecare card RUBISE. Un card le poate suprascrie în editorul său din tabloul de bord."
      },
      "globalFallback": {
        "title": "Valori implicite globale de rezervă",
        "description": "Folosite doar când un card RUBISE nu își definește propriile setări. Configurează fiecare card din editorul tabloului de bord pentru aspecte per dispozitiv.",
        "advanced": "Valori implicite de rezervă avansate"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Înregistrează resursa cardului personalizat RUBISE, apoi repornește sau reîncarcă Home Assistant înainte de a adăuga cardul în tabloul de bord.",
        "resource": {
          "title": "Resursa cardului",
          "register": "Înregistrează resursa Smart Card",
          "check": "Verifică resursa",
          "installed": "Instalată",
          "missing": "Lipsește",
          "reloadRequired": "Înregistrată",
          "manualRequired": "Configurare manuală necesară",
          "unknown": "Necunoscută",
          "registered": "Înregistrată",
          "refreshNotice": "Resursa a fost înregistrată. Repornește sau reîncarcă Home Assistant înainte de a adăuga cardul RUBISE în editorul tabloului de bord.",
          "reloadNotice": "Repornește sau reîncarcă Home Assistant înainte de a adăuga cardul RUBISE în editorul tabloului de bord.",
          "refreshHelp": "Dacă cardul nu apare în selectorul de carduri, repornește sau reîncarcă Home Assistant, apoi redeschide editorul tabloului de bord.",
          "refreshButton": "Reîncarcă Home Assistant",
          "refreshConfirm": "Reîncarci Home Assistant acum? Modificările nesalvate ale tabloului de bord se pot pierde."
        },
        "suggestions": {
          "title": "Sugestii de configurare",
          "expert": {
            "title": "Expert",
            "description": "Înregistrează resursa cardului, apoi adaugă manual cardul în orice tablou de bord."
          },
          "recommended": {
            "title": "Recomandat",
            "description": "Folosește cardul smart RUBISE ca principal card de alarmă. Adaugă-l manual în Prezentare generală după înregistrarea resursei. Poți elimina sau ascunde singur cardul de alarmă implicit din Home Assistant dacă vrei un singur card vizibil."
          },
          "compatibility": {
            "title": "Compatibilitate",
            "description": "Folosește ambele carduri. Păstrează vizibil cardul de alarmă implicit din Home Assistant și adaugă lângă el cardul smart RUBISE."
          }
        },
        "manual": {
          "title": "Configurare manuală a cardului",
          "subtitle": "URL-ul resursei și un exemplu YAML pentru configurare avansată/manuală.",
          "resourceUrl": "URL resursă",
          "resourceType": "Tip resursă",
          "module": "Modul JavaScript",
          "cardYaml": "YAML card",
          "copyResource": "Copiază URL-ul resursei",
          "copyYaml": "Copiază YAML-ul cardului",
          "copied": "Copiat"
        }
      },
      "header": {
        "title": "Card de alarmă",
        "description": "Înregistrează resursa cardului RUBISE, repornește sau reîncarcă Home Assistant, apoi adaugă și configurează fiecare card RUBISE din editorul de carduri al tabloului de bord.",
        "guidance": "Fiecare card din tabloul de bord poate avea propriul aspect, dimensiune, temă, comportament al tastaturii și afișare a senzorilor. Setările per card au prioritate."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Avertisment",
      "critical": "Critic",
      "emergency": "Urgență"
    },
    "sos": {
      "title": "SOS / Constrângere",
      "description": "Configurează constrângerea silențioasă, acțiunile de panică, sursele doar pentru urgențe, notificările de incident și evenimentele externe de automatizare SOS.",
      "status": {
        "disabled": "Dezactivat",
        "ready": "Pregătit",
        "active": "Incident activ",
        "acknowledged": "Confirmat"
      },
      "profiles": {
        "duress": "Constrângere",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Constrângere silențioasă",
        "loudPanic": "Panică sonoră",
        "incidentOnly": "Doar incident",
        "triggerAlarm": "Declanșează alarma",
        "silentDuressDescription": "Păstrează calmă suprafața normală a alarmei, creând în același timp un incident de urgență ascuns și notificând destinațiile de încredere.",
        "loudPanicDescription": "Creează un incident de urgență vizibil și trimite notificări de urgență. Poate fi asociată cu sirene sau cu acțiuni de urgență.",
        "incidentOnlyDescription": "Creează și notifică un incident SOS/Constrângere, fără a schimba starea alarmei.",
        "triggerAlarmDescription": "Creează un incident SOS/Constrângere și declanșează alarma prin fluxul normal al alarmei.",
        "silent_duress": {
          "label": "Constrângere silențioasă",
          "description": "Păstrează calmă suprafața normală a alarmei, creând în același timp un incident de urgență ascuns și notificând destinațiile de încredere."
        },
        "loud_panic": {
          "label": "Panică sonoră",
          "description": "Creează un incident de urgență vizibil și trimite notificări de urgență. Poate fi asociată cu sirene sau cu acțiuni de urgență."
        },
        "incident_only": {
          "label": "Doar incident",
          "description": "Creează și notifică un incident SOS/Constrângere, fără a schimba starea alarmei."
        },
        "trigger_alarm": {
          "label": "Declanșează alarma",
          "description": "Creează un incident SOS/Constrângere și declanșează alarma prin fluxul normal al alarmei."
        }
      },
      "behavior": {
        "title": "Comportament",
        "guideTitle": "Ghid de comportament"
      },
      "fields": {
        "clearAtPanelHelp": "Un PIN de constrângere sau SOS începe un incident, iar un PIN normal introdus la un panou fizic îl încheie, indiferent de această setare.",
        "enabled": "Activează SOS / Constrângere",
        "enabledHelp": "Permite PIN-urilor de urgență, surselor configurate, gesturilor de pe card și panourilor hardware să creeze incidente SOS / Constrângere.",
        "defaultDuressBehavior": "Comportament implicit pentru Constrângere",
        "defaultDuressBehaviorHelp": "Constrângerea silențioasă păstrează calmă suprafața normală a alarmei, notificând în același timp destinațiile de încredere.",
        "defaultSosBehavior": "Comportament implicit pentru SOS",
        "defaultSosBehaviorHelp": "Panica sonoră este pentru semnale explicite de urgență și poate fi configurată să declanșeze alarma.",
        "blockAudibleDuringDuress": "Păstrează automatizările silențioase în timpul constrângerii",
        "blockAudibleDuringDuressHelp": "Cât timp un incident de constrângere este activ, automatizările omit pașii care produc sunet, precum sirenele, difuzoarele și mesajele vorbite. Luminile, webhook-urile și notificările rulează în continuare. Dacă dezactivezi aceasta, o automatizare ar putea porni o sirenă și ar putea dezvălui că cineva a cerut ajutor.",
        "unknownSoundTitle": "RUBISE nu poate spune dacă acești pași produc sunet",
        "unknownSoundBody": "Acești pași de automatizare continuă să ruleze în timpul constrângerii. Dacă unul acționează o sirenă sau un difuzor, ar putea dezvălui că cineva a cerut ajutor. Verifică-i pe fiecare și elimină orice pas care produce sunet.",
        "unknownSoundMore": "Și încă {{count}}.",
        "unknownSoundMore_one": "Și încă {{count}}.",
        "unknownSoundMore_few": "Și încă {{count}}.",
        "includeDuressDetailsInEvents": "Include detaliile constrângerii în evenimente",
        "includeDuressDetailsInEventsHelp": "Dezactivat implicit, astfel încât evenimentele Home Assistant, MQTT și nodurile ESPHome arată un incident de constrângere ca pe un SOS silențios obișnuit. Activează aceasta doar pentru monitorizare privată: orice este abonat la evenimentele Home Assistant sau la MQTT ar putea vedea atunci că s-a folosit constrângerea. Reacțiile „SOS rezolvat” nu rulează niciodată pentru un incident de constrângere, nici cu aceasta activată."
      },
      "incident": {
        "title": "Starea incidentului curent",
        "none": "Niciun incident SOS activ.",
        "activeTitle": "Incident de urgență activ",
        "acknowledgedTitle": "Incident de urgență confirmat",
        "started": "Început {{time}}",
        "source": "Sursă: {{source}}",
        "clearHelp": "Rezolvarea oprește notificările repetate și înregistrează cine a încheiat situația de urgență.",
        "acknowledgedBy": "Confirmat de {{actor}} la {{time}}",
        "acknowledgeHelp": "Confirmarea înregistrează că un administrator a văzut incidentul. Incidentul rămâne activ până este rezolvat.",
        "acknowledgeDialogHelp": "Introdu un PIN de administrator sau un PIN activat de control al incidentelor SOS pentru a confirma acest incident.",
        "acknowledgeAdminPinHelp": "Introdu un PIN de administrator sau un PIN valid de control al incidentelor SOS, căruia i se permite să confirme incidente.",
        "clearAdminPinHelp": "Introdu un PIN de administrator sau un PIN valid de control al incidentelor SOS, căruia i se permite să rezolve incidente."
      },
      "pins": {
        "title": "Setări PIN",
        "duressTitle": "PIN de constrângere",
        "duressDescription": "Folosește-l când cineva este forțat să dezarmeze alarma. Sistemul poate părea că dezarmează normal, în timp ce contactele de încredere sunt notificate în tăcere și este înregistrat un incident de Constrângere.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Folosește-l pentru declanșarea explicită a panicii sau a urgenței. Poate crea o panică sonoră, poate declanșa alarma sau poate crea o urgență doar cu incident, în funcție de comportamentul selectat.",
        "defaultWarning": "PIN-urile de urgență implicite sunt ușor de ghicit. Schimbă PIN-ul de constrângere, PIN-ul SOS și PIN-ul de control al incidentelor SOS înainte de a te baza pe modul SOS / Constrângere sau bifează „Înțeleg” pentru a permite PIN-urile implicite pentru testare.",
        "newDuressPin": "PIN de constrângere nou",
        "newSosPin": "PIN SOS nou",
        "duressDefaultPin": "PIN-ul implicit de constrângere: {{pin}}",
        "sosDefaultPin": "PIN-ul implicit SOS: {{pin}}",
        "defaultPinHelp": "Schimbă acest PIN înainte de a te baza pe modul de urgență. PIN-urile de urgență implicite trebuie schimbate sau confirmate explicit înainte de activare.",
        "confirmDefaultPin": "Înțeleg și permit PIN-urile de urgență implicite",
        "incidentControlSection": "Controlul incidentelor",
        "incidentControlTitle": "PIN de control al incidentelor SOS",
        "incidentControlDescription": "PIN opțional folosit pentru a confirma sau a rezolva un incident SOS/Constrângere activ de la tastatura normală a alarmei. Acest PIN nu declanșează SOS. Funcționează doar cât timp un incident SOS/Constrângere este activ.",
        "incidentControlDefaultPin": "PIN-ul implicit de control al incidentelor SOS: {{pin}}",
        "incidentControlMode": "Când este introdus acest PIN",
        "incidentControlModeHelp": "Alege ce face acest PIN cât timp un incident SOS/Constrângere este activ.",
        "incidentControlModeHelpAcknowledgeThenClear": "Prima introducere validă confirmă incidentul activ și oprește mementourile. A doua introducere validă îl rezolvă.",
        "incidentControlModes": {
          "disabled": "Nu face nimic / Dezactivat",
          "acknowledge": "Confirmă incidentul",
          "clear": "Rezolvă incidentul",
          "acknowledgeThenClear": "Confirmă mai întâi, rezolvă la a doua introducere"
        },
        "newIncidentControlPin": "PIN nou de control al incidentelor SOS",
        "adminPinDialogHelp": "Introdu un PIN de administrator existent pentru a autoriza această schimbare a PIN-ului de urgență.",
        "defaultPinChanged": "PIN-ul implicit a fost schimbat.",
        "offWarning": "SOS / Constrângere este dezactivat, așa că aceste PIN-uri nu fac încă nimic."
      },
      "notifications": {
        "title": "Notificări și escaladare",
        "severity": "Gravitate",
        "severityHelp": "Controlează modul în care notificările SOS/Constrângere sunt livrate de motorul de notificări existent, inclusiv regulile per dispozitiv pentru sunet, vibrație și suprascrierea volumului.",
        "repeatUntil": "Repetă notificările",
        "repeatUntilHelp": "Controlează când se opresc mementourile de urgență.",
        "repeatInterval": "Interval de repetare (secunde)",
        "repeatIntervalHelp": "Minimum 30 de secunde. Valoarea implicită este 300 de secunde.",
        "groupsHelp": "Grupuri de notificare care primesc incidente SOS / Constrângere.",
        "devicesHelp": "Dispozitive de notificare directe care primesc incidente SOS / Constrângere.",
        "volumeOverrideTitle": "Suprascrierea volumului",
        "volumeOverrideHint": "Suprascrierea volumului se controlează per dispozitiv în Notificări > Dispozitive.",
        "openDevices": "Deschide dispozitivele de notificare",
        "peopleLabel": "Persoane de notificat",
        "peopleHelp": "Fiecare persoană este notificată pe toate telefoanele care i-au fost atribuite. Un telefon care are ambele aplicații este notificat o singură dată, prin aplicația RUBISE.",
        "personNoPhone": "Niciun telefon atribuit. Atribuie unul din secțiunea Utilizatori.",
        "noPeople": "Încă nu există utilizatori activați. Adaugă persoane din secțiunea Utilizatori.",
        "moreTargets": "Alte destinații",
        "moreTargetsCount": "Alte destinații (selectate: {{count}})",
        "moreTargetsCount_one": "Alte destinații (selectate: {{count}})",
        "moreTargetsCount_few": "Alte destinații (selectate: {{count}})",
        "moreTargetsHelp": "Grupuri de notificări și telefoane individuale pentru instalațiile care nu se bazează pe persoane.",
        "volumeOverrideCompanionHint": "Se aplică doar telefoanelor cu aplicația Companion și se setează pentru fiecare dispozitiv din Notificări > Dispozitive. Telefoanele cu aplicația RUBISE folosesc sunetul de alarmă setat în aplicație."
      },
      "repeat": {
        "never": "Nu repeta",
        "acknowledged": "Până la confirmare",
        "cleared": "Până la rezolvare"
      },
      "sources": {
        "title": "Surse de urgență",
        "description": "Senzorii dedicați și intrările hardware pot crea incidente SOS / Constrângere fără a deveni comenzi normale ale alarmei.",
        "addTitle": "Adaugă sursă de urgență",
        "editTitle": "Editează sursa de urgență",
        "profile": "Profil",
        "behavior": "Comportament",
        "participation": "Participarea la alarmă",
        "emergencyOnly": "Sursă doar pentru urgențe",
        "alsoAlarmSensor": "Și senzor de alarmă",
        "emergencyOnlyHelp": "Sursele doar pentru urgențe sunt mutate într-o zonă SOS ascunsă, care nu declanșează alarma. Folosește „Și senzor de alarmă” doar dacă aceeași intrare ar trebui să participe la modurile normale de alarmă."
      },
      "actions": {
        "acknowledge": "Confirmă",
        "clearIncident": "Rezolvă incidentul",
        "setDuressPin": "Setează PIN-ul de constrângere",
        "setSosPin": "Setează PIN-ul SOS",
        "addSource": "Adaugă sursă",
        "testDuress": "Testează incidentul de Constrângere",
        "testSos": "Testează incidentul SOS",
        "setIncidentControlPin": "Setează PIN-ul de control SOS"
      },
      "recent": {
        "title": "Incidente recente",
        "empty": "Niciun incident recent de afișat.",
        "description": "Activitatea SOS/Constrângere recentă, afișată pentru o verificare rapidă. Înregistrările de audit sunt păstrate chiar și când această listă este ștearsă.",
        "displayWindow": "Fereastra de afișare a incidentelor recente",
        "displayWindowHelp": "Controlează cât timp rămân vizibile în această listă incidentele rezolvate. Nu șterge înregistrările de audit.",
        "displayWindow7": "7 zile",
        "displayWindow14": "14 zile",
        "displayWindow30": "30 de zile",
        "displayWindowAll": "Toate",
        "clear": "Șterge incidentele recente",
        "clearConfirmTitle": "Ștergi incidentele recente?",
        "clearConfirmBody": "Aceasta doar ascunde incidentele rezolvate din lista recentă SOS / Constrângere. Înregistrările de audit și istoricul alarmei sunt păstrate.",
        "emptyAfterClear": "Incidentele rezolvate sunt în continuare păstrate în istoricul de audit."
      },
      "audit": {
        "sos_triggered": "Incident creat",
        "sos_cleared": "Incident rezolvat",
        "sos_acknowledged": "Incident confirmat",
        "sos_pin_changed": "PIN SOS schimbat",
        "duress_pin_changed": "PIN de constrângere schimbat",
        "sos_clear_policy_changed": "Politica de rezolvare a fost schimbată",
        "ack_clear_pin_changed": "PIN-ul de control al incidentelor SOS a fost schimbat",
        "sos_acknowledged_by_incident_control_pin": "Incident confirmat cu PIN-ul de control al incidentelor SOS",
        "sos_cleared_by_incident_control_pin": "Incident rezolvat cu PIN-ul de control al incidentelor SOS",
        "sos_incident_control_pin_rejected": "PIN-ul de control al incidentelor SOS a fost respins",
        "sos_notification_action_rejected": "Acțiunea din notificarea SOS a fost respinsă",
        "sos_audible_action_blocked": "Pas de automatizare păstrat silențios în timpul constrângerii"
      },
      "errors": {
        "pinMin6": "PIN-ul de urgență trebuie să aibă cel puțin 6 cifre",
        "pickSource": "Alege mai întâi o sursă de urgență gestionată",
        "confirmDefaultDuressPin": "Schimbă PIN-ul de constrângere sau bifează „Înțeleg” înainte de a activa PIN-ul de constrângere.",
        "confirmDefaultSosPin": "Schimbă PIN-ul SOS sau bifează „Înțeleg” înainte de a activa PIN-ul SOS.",
        "confirmDefaultIncidentControlPin": "Schimbă PIN-ul de control al incidentelor SOS sau bifează „Înțeleg” înainte de a-l activa."
      },
      "haEvents": {
        "title": "Evenimente Home Assistant",
        "description": "Incidentele SOS/Constrângere emit și evenimente Home Assistant, astfel încât utilizatorii avansați să poată crea automatizări în afara RUBISE Home Alarm.",
        "expand": "Arată numele evenimentelor"
      },
      "incidents": {
        "duressCreated": "Incident de constrângere creat",
        "sosCreated": "Incident SOS creat",
        "cleared": "Incident SOS rezolvat",
        "acknowledged": "Incident SOS confirmat",
        "event": "Eveniment SOS / Constrângere",
        "testIncident": "Incident de test",
        "sourceLine": "Sursă: {{source}}",
        "actorLine": "Sursă: {{source}} · De: {{actor}}",
        "statusCreated": "Activ",
        "statusAcknowledged": "Confirmat",
        "statusCleared": "Rezolvat",
        "acknowledgeAdminPinHelp": "Introdu un PIN de administrator sau un PIN valid de control al incidentelor SOS, căruia i se permite să confirme incidente.",
        "clearAdminPinHelp": "Introdu un PIN de administrator sau un PIN valid de control al incidentelor SOS, căruia i se permite să rezolve incidente.",
        "statusHeldBack": "Păstrat silențios"
      },
      "readiness": {
        "title": "Pregătirea pentru urgență",
        "description": "Folosește această listă de verificare înainte de a te baza pe SOS / Constrângere într-o urgență reală. Este doar un ghid; backendul aplică în continuare toate regulile de securitate.",
        "readyBadge": "Pregătit",
        "summaryReady": "Setările de bază SOS / Constrângere par pregătite.",
        "summaryWarnings": "{{count}} de elemente ar putea necesita verificare înainte de a te baza pe aceasta.",
        "summaryWarnings_one": "{{count}} element ar putea necesita verificare înainte de a te baza pe aceasta.",
        "summaryWarnings_few": "{{count}} elemente ar putea necesita verificare înainte de a te baza pe aceasta.",
        "privacyTitle": "Confidențialitatea constrângerii silențioase",
        "privacyDesc": "Constrângerea silențioasă păstrează calmă suprafața normală a alarmei. Interfața de administrare/configurare poate afișa în continuare incidentele pentru siguranță și verificare de audit.",
        "systemEnabledTitle": "SOS / Constrângere activat",
        "systemEnabledDesc": "PIN-urile de urgență, sursele, gesturile și intențiile panourilor pot crea incidente.",
        "systemDisabledTitle": "SOS / Constrângere dezactivat",
        "systemDisabledDesc": "Semnalele de urgență nu vor crea incidente SOS / Constrângere până când funcția nu este activată.",
        "duressReadyTitle": "PIN de constrângere pregătit",
        "duressReadyDesc": "PIN-ul de constrângere este activat și nu folosește PIN-ul de urgență implicit.",
        "duressDefaultTitle": "PIN-ul de constrângere este încă cel implicit",
        "duressDefaultDesc": "Schimbă PIN-ul de constrângere sau confirmă explicit valoarea implicită înainte de a activa aceasta pentru utilizare reală.",
        "duressDisabledTitle": "PIN de constrângere dezactivat",
        "duressDisabledDesc": "Constrângerea cu dezarmare forțată prin PIN este oprită. Alte surse de urgență pot fi folosite în continuare, dacă sunt activate.",
        "sosReadyTitle": "PIN SOS pregătit",
        "sosReadyDesc": "PIN-ul SOS este activat și nu folosește PIN-ul de urgență implicit.",
        "sosDefaultTitle": "PIN-ul SOS este încă cel implicit",
        "sosDefaultDesc": "Schimbă PIN-ul SOS sau confirmă explicit valoarea implicită înainte de a activa aceasta pentru utilizare reală.",
        "sosDisabledTitle": "PIN SOS dezactivat",
        "sosDisabledDesc": "Declanșarea explicită a urgenței prin PIN SOS este oprită. Alte surse de urgență pot fi folosite în continuare, dacă sunt activate.",
        "notificationsReadyTitle": "Notificări disponibile",
        "notificationsReadyDesc": "SOS / Constrângere poate folosi motorul de notificări existent și regulile de livrare pe dispozitiv.",
        "notificationsDisabledTitle": "Notificări dezactivate",
        "notificationsDisabledDesc": "Incidentele de urgență pot fi înregistrate în continuare, dar notificările ar putea să nu ajungă la nimeni.",
        "targetsReadyTitle": "Destinații de notificare selectate",
        "targetsReadyDesc": "Grupurile sau dispozitivele configurate vor primi notificări SOS / Constrângere.",
        "targetsMissingTitle": "Nicio destinație SOS / Constrângere selectată",
        "targetsMissingDesc": "Alege cel puțin un grup sau un dispozitiv de notificare, pentru ca persoanele de încredere să fie alertate.",
        "testReadyTitle": "Test trimis recent",
        "testReadyDesc": "Există în jurnalul de audit un test SOS / Constrângere din panoul de configurare.",
        "testMissingTitle": "Niciun test recent găsit",
        "testMissingDesc": "Trimite un incident de test după configurarea destinațiilor și a comportamentului de livrare pe dispozitiv.",
        "repeatReadyTitle": "Mementouri repetate activate",
        "repeatReadyDesc": "Incidentele active se vor repeta până la condiția de oprire configurată.",
        "repeatOffTitle": "Mementouri repetate dezactivate",
        "repeatOffDesc": "Notificările de urgență sunt trimise o singură dată, cu excepția cazului în care apare o altă acțiune asupra incidentului.",
        "clearProtectedTitle": "Rezolvarea necesită PIN de administrator",
        "clearProtectedDesc": "Rezolvarea unui incident activ necesită confirmarea administratorului.",
        "clearUnprotectedTitle": "Rezolvarea nu necesită PIN de administrator",
        "clearUnprotectedDesc": "Incidentele pot fi rezolvate din acest panou fără a introduce un PIN de administrator.",
        "sourcesReadyTitle": "Surse de urgență configurate",
        "sourcesReadyDesc": "Cel puțin un senzor dedicat sau o sursă hardware poate crea incidente.",
        "sourcesMissingTitle": "Nicio sursă de urgență configurată",
        "sourcesMissingDesc": "Este în regulă dacă folosești doar PIN-uri de urgență sau gesturi de pe card.",
        "warningBadgeOne": "1 element",
        "warningBadgeMany": "{{count}} de elemente",
        "warningBadgeMany_one": "{{count}} element",
        "warningBadgeMany_few": "{{count}} elemente",
        "summaryWarningOne": "1 element ar putea necesita verificare înainte de a te baza pe aceasta."
      },
      "testing": {
        "title": "Testare și previzualizarea livrării",
        "summary": "Previzualizează cine va fi notificat și trimite incidente de test deliberate.",
        "description": "Folosește aceasta înainte de a te baza pe SOS / Constrângere. Testele creează intrări de audit, dar sunt marcate ca teste din panoul de configurare.",
        "severity": "Gravitate",
        "targets": "Va notifica",
        "repeat": "Politica de repetare",
        "lastTest": "Ultimul test",
        "noLastTest": "Încă nu a fost trimis niciun incident de test",
        "lastTestBadge": "Testat",
        "noTestBadge": "Netestat",
        "noTargets": "Nicio destinație selectată",
        "moreTargets": "+ încă {{count}}",
        "moreTargets_one": "+ încă {{count}}",
        "moreTargets_few": "+ încă {{count}}",
        "deliveryTitle": "Comportamentul de livrare pe dispozitiv",
        "deliveryDesc": "SOS / Constrângere folosește motorul de notificări existent, inclusiv setările per dispozitiv pentru sunet, vibrație, limbă și suprascrierea volumului.",
        "confirm": "Aceasta trimite notificări reale tuturor celor care primesc incidente SOS / Constrângere și creează un incident de test. Rezolvă-l când ai terminat.",
        "send": "Trimite testul"
      },
      "escalation": {
        "summary": "Escaladarea SOS / Constrângere se configurează în Notificări. Rulează doar dacă un incident rămâne activ după întârzierea de escaladare.",
        "openSettings": "Deschide setările de escaladare"
      },
      "acknowledgement": {
        "title": "Comportamentul confirmării",
        "description": "Confirmarea arată că incidentul a fost văzut. Nu încheie singură situația de urgență.",
        "stopReminders": "Confirmarea oprește mementourile repetate",
        "stopRemindersHelp": "Activat implicit. Incidentul rămâne activ, dar notificările-memento se opresc după confirmare.",
        "stopEscalation": "Confirmarea oprește escaladarea",
        "stopEscalationHelp": "Dezactivat implicit. Lasă escaladarea activă, cu excepția cazului în care fluxul tău tratează confirmarea ca suficientă pentru a opri escaladarea.",
        "sendConfirmation": "Trimite confirmarea de confirmare",
        "sendConfirmationHelp": "Trimite un rezultat de confirmare înapoi la dispozitivul care a confirmat incidentul, când confirmările cu acțiuni sunt activate.",
        "requirePin": "Cere PIN pentru confirmare",
        "requirePinHelp": "Când este activat, confirmarea din acest panou necesită un PIN de administrator sau un PIN activat de control al incidentelor SOS."
      },
      "recipients": {
        "title": "Cine este anunțat",
        "noOneElse": "Nimeni altcineva nu ar fi anunțat. Adaugă un alt telefon sau o altă persoană.",
        "noOneElseHelp": "Poți salva oricum. O locuință cu o singură persoană se poate baza pe sirene sau pe automatizări.",
        "affected": "Afectează: {{ways}}",
        "checking": "Se verifică cine ar fi anunțat...",
        "unavailable": "Nu s-a putut verifica cine ar fi anunțat.",
        "unavailableHelp": "Aceasta nu confirmă că cineva ar fi anunțat.",
        "nobodyElse": "Nimeni altcineva",
        "viaEscalation": "{{name}} (mai târziu, dacă nu este rezolvat)",
        "noWays": "Încă nu este activată nicio modalitate de a porni SOS.",
        "phoneWay": "Buton SOS pe {{name}}",
        "pill": "Verifică cine este anunțat",
        "personNoPhone": "{{name}} nu are un telefon care să poată primi notificări de alarmă.",
        "personDisabled": "{{name}} este dezactivat sau nu mai există."
      },
      "guide": {
        "howItEnds": "Pentru a încheia un incident, introdu un PIN normal la un panou de perete sau la o tastatură, chiar dacă alarma arată deja Dezarmat.",
        "open": "Configurare ghidată",
        "stepOf": "Pasul {{step}} din {{total}}: {{title}}",
        "stepStart": "Cum începe",
        "stepAction": "Ce face",
        "stepWho": "Cine este anunțat",
        "stepTest": "Test sigur",
        "testHelp": "Aceasta trimite o notificare de test acestor telefoane. Fără sirenă, fără alarmă și fără incident.",
        "testSend": "Trimite testul",
        "checkReceipts": "Verifică confirmările de primire",
        "sent": "Trimis",
        "received": "Primit",
        "unknown": "Neconfirmat",
        "failed": "Neprimit",
        "cooldown": "Așteaptă câteva secunde, apoi încearcă din nou.",
        "testFailed": "Testul nu a putut fi trimis."
      }
    },
    "setupWizard": {
      "title": "Configurare ghidată a alarmei",
      "description": "Configurează utilizatorii, zonele, modurile, destinațiile de notificare, telefoanele cu aplicația RUBISE, SOS, Dispozitivele/camerele și o hartă a senzorilor — cu filele complete la o singură atingere distanță.",
      "loading": "Se încarcă starea configurării...",
      "exit": "Închide",
      "back": "Înapoi",
      "next": "Următorul",
      "skip": "Omite deocamdată",
      "finish": "Încheie verificarea configurării",
      "notCompleted": "Asistentul de configurare nu a fost încă finalizat.",
      "lastCompleted": "Ultima finalizare: {{time}}",
      "stepProgress": "Pasul {{current}} din {{total}}",
      "testResult": "{{status}} la {{time}}",
      "overviewPrompt": {
        "title": "Finalizează configurarea ghidată a alarmei",
        "description": "Un asistent scurt verifică utilizatorii, zonele, modurile de armare, notificările, telefoanele cu aplicația RUBISE, SOS / Constrângere, istoricul, Dispozitivele/camerele și modul în care sunt adăugați senzorii.",
        "start": "Începe configurarea ghidată",
        "dismiss": "Ascunde"
      },
      "status": {
        "ready": "Pregătit",
        "warning": "Necesită verificare",
        "missing": "Lipsește",
        "optional": "Opțional",
        "skipped": "Omis"
      },
      "overall": {
        "ready": {
          "title": "Configurarea pare pregătită",
          "description": "Verificările obligatorii ale configurării alarmei au trecut. Elementele opționale pot fi rafinate mai târziu."
        },
        "warning": {
          "title": "Configurarea este utilizabilă, cu elemente de verificat",
          "description": "Niciun element obligatoriu al configurării nu lipsește, dar una sau mai multe zone ar trebui testate sau verificate înainte de a te baza pe sistem."
        },
        "missing": {
          "title": "Configurarea mai are nevoie de elemente obligatorii",
          "description": "Completează elementele lipsă înainte de a te baza pe RUBISE Home Alarm pentru protecție."
        }
      },
      "steps": {
        "users": {
          "short": "Utilizatori",
          "title": "Utilizatori și PIN-uri",
          "description": "Asigură-te că cel puțin un administrator activat poate gestiona și recupera alarma.",
          "helper": "Creează un utilizator administrator cu un PIN sau o credențială acceptată. Valorile PIN sunt scrise prin aceleași API-uri sigure pentru utilizatori ca în fila Utilizatori."
        },
        "zones": {
          "short": "Zone",
          "title": "Zone de alarmă",
          "description": "Creează zonele normale de alarmă cărora le aparțin senzorii.",
          "helper": "Folosește zonele pentru o acoperire reală a alarmei. Zonele doar pentru alerte și doar pentru SOS rămân separate de declanșarea normală a alarmei."
        },
        "sensors": {
          "short": "Senzori",
          "title": "Senzori",
          "description": "Verifică senzorii gestionați și atribuie senzorii activați zonelor normale de alarmă.",
          "helper": "Senzorii se configurează în fila completă Senzori, astfel încât împerecherea, asocierile și cozile de verificare să rămână vizibile."
        },
        "modes": {
          "short": "Moduri",
          "title": "Moduri de armare",
          "description": "Confirmă că Armare Acasă sau Armare Plecat protejează cel puțin o zonă normală.",
          "helper": "Verifică ce zone participă la fiecare mod de armare. Asistentul verifică doar pregătirea; nu armează alarma."
        },
        "notifications": {
          "short": "Destinații",
          "title": "Destinații de notificare",
          "description": "Configurează cel puțin un dispozitiv sau un grup de notificare activat (servicii notify Home Assistant, HTML5 sau alte destinații).",
          "helper": "Folosește acest pas pentru serviciile notify generice și pentru grupuri. Telefoanele cu aplicația RUBISE se configurează la pasul următor, în Dispozitive."
        },
        "notification_test": {
          "short": "Test notificare",
          "title": "Test de livrare a notificărilor",
          "description": "Trimite o notificare de test sigură, pentru a confirma că livrarea funcționează.",
          "helper": "Aceasta trimite doar un mesaj de test. Nu declanșează alarma, SOS / Constrângere, Alertele senzorilor sau rețetele."
        },
        "history_card": {
          "short": "Istoric/card",
          "title": "Istoric și Smart Alarm Card",
          "description": "Confirmă că ai o suprafață clară de control zilnic și un mod de a verifica istoricul.",
          "helper": "Prezentarea generală este un tablou de bord de stare. Smart Alarm Card este suprafața de control, iar Istoricul este jurnalul detaliat de evenimente."
        },
        "review": {
          "short": "Verificare",
          "title": "Verificarea pregătirii",
          "description": "Verifică rezumatul configurării și încheie asistentul.",
          "helper": "Finalizarea asistentului stochează un instantaneu al pregătirii pentru interfață. Nu schimbă starea sau comportamentul alarmei."
        },
        "welcome": {
          "short": "Bun venit",
          "title": "Bun venit",
          "description": "Începe cu elementele esențiale și păstrează configurația avansată la o singură atingere distanță.",
          "helper": "Folosește acest asistent pentru configurarea inițială. Deschide filele complete oricând ai nevoie de reglaje detaliate."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Constrângere",
          "description": "Verifică PIN-urile de urgență, constrângerea silențioasă, comportamentul de panică și destinațiile de notificare.",
          "helper": "SOS / Constrângere este opțional, dar comportamentul de urgență ar trebui să fie gândit înainte ca cineva să se bazeze pe el."
        },
        "mobile": {
          "short": "Telefoane",
          "title": "Aplicația RUBISE / telefoane mobile",
          "description": "Înregistrează telefoanele companion pentru ca ele să devină destinații de notificare și să poată debloca ulterior acțiuni securizate pe telefon.",
          "helper": "Telefoanele se înrolează la Dispozitive → Dispozitive de notificare. Acest pas nu configurează App Check în cloud."
        },
        "devices": {
          "short": "Dispozitive",
          "title": "Dispozitive și camere",
          "description": "Folosește centrul Dispozitive pentru telefoane, camere, acțiuni de alarmă, surse de evenimente și instrumente de ciclu de viață.",
          "helper": "Camerele înrolate aici creează Senzori de cameră gestionați, pe care îi atribui ulterior în Senzori sau Zone."
        },
        "sensors_guide": {
          "short": "Harta senzorilor",
          "title": "Cum ajung senzorii în RUBISE",
          "description": "Senzorii se află în fila Senzori. RF Bridge, MQTT Manager, ESPHome Manager și Camerele alimentează fiecare în alt fel acel registru.",
          "helper": "Acest pas explică harta. Nu împerechează hardware și nu editează înregistrările senzorilor."
        }
      },
      "actions": {
        "openUsers": "Deschide Utilizatorii",
        "openZones": "Deschide Zonele",
        "openSensors": "Deschide Senzorii",
        "openRfBridge": "Deschide RF Bridge",
        "openModes": "Deschide Modurile",
        "openNotifications": "Deschide Notificările",
        "sendTestNotification": "Trimite notificare de test",
        "openRecipes": "Deschide Rețetele",
        "openAlarmCard": "Deschide Cardul de alarmă",
        "openHistory": "Deschide Istoricul",
        "openOverview": "Deschide Prezentarea generală",
        "openDevices": "Deschide Dispozitivele",
        "saveUser": "Salvează utilizatorul",
        "updateUser": "Actualizează utilizatorul",
        "saveZone": "Salvează zona",
        "saveMode": "Salvează modul",
        "saveNotifyTarget": "Salvează destinația",
        "saveNotificationGroup": "Salvează grupul",
        "saveHistoryCard": "Salvează setările de istoric și card",
        "openSos": "Deschide SOS / Constrângere",
        "saveSos": "Salvează noțiunile de bază SOS / Constrângere",
        "openTab": "Deschide fila",
        "markReviewed": "Marchează ca verificat",
        "openMqttManager": "Deschide MQTT Manager",
        "openEsphomeManager": "Deschide ESPHome Manager",
        "openMobileDevices": "Deschide Dispozitivele (telefoane)",
        "openCameras": "Deschide Camerele",
        "openAlarmActions": "Deschide Acțiunile alarmă"
      },
      "fields": {
        "testTarget": "Testează destinația",
        "severity": "Gravitatea testului",
        "userToEdit": "Utilizator de editat",
        "createNewUser": "Creează utilizator nou",
        "userName": "Numele utilizatorului",
        "role": "Rol",
        "userEnabled": "Utilizator activat",
        "pin": "PIN",
        "confirmPin": "Confirmă PIN-ul",
        "adminPin": "PIN de administrator",
        "zoneToEdit": "Zonă de editat",
        "createNewZone": "Creează zonă nouă",
        "zoneName": "Numele zonei",
        "zoneSensors": "Senzori din această zonă",
        "sensorToEdit": "Senzor de editat",
        "createNewSensor": "Creează senzor nou",
        "sensorSource": "Sursa senzorului",
        "sensorId": "ID senzor",
        "sensorIdHelper": "Folosește un ID stabil, cu litere mici, precum entry_door.",
        "sensorName": "Nume senzor",
        "sensorType": "Tip senzor",
        "zone": "Zonă",
        "noZone": "Încă nicio zonă",
        "recommendedHaSensor": "Senzor Home Assistant recomandat",
        "chooseHaSensor": "Alege senzorul Home Assistant",
        "entityId": "ID entitate",
        "mqttTopic": "Topic MQTT",
        "mqttTopicHelper": "Folosește topicul per senzor care publică starea acestui senzor.",
        "sensorEnabled": "Senzor activat",
        "armMode": "Mod de armare",
        "modeLabel": "Eticheta modului",
        "triggerType": "Tip de declanșare",
        "exitDelay": "Întârziere la ieșire",
        "entryDelay": "Întârziere la intrare",
        "modeEnabled": "Mod activat",
        "activeZones": "Zone active",
        "notificationsEnabled": "Notificări activate",
        "notifyService": "Serviciu notify",
        "notifyServiceHelper": "Exemplu: notify.mobile_app_pixel_9",
        "notifyName": "Numele destinației",
        "notificationLanguage": "Limba notificărilor",
        "targetEnabled": "Destinație activată",
        "groupName": "Numele grupului",
        "actionType": "Tip de acțiune",
        "actionName": "Numele destinației acțiunii",
        "actionEntityId": "ID-ul entității acțiunii",
        "eventType": "Tip eveniment",
        "eventDataJson": "JSON cu datele evenimentului",
        "actionTarget": "Destinația acțiunii",
        "testAction": "Testează acțiunea",
        "historyPanel": "Activează panoul Istoric",
        "cardResourceUrl": "Adresa URL a resursei Smart Alarm Card",
        "sosEnabled": "Activează SOS / Constrângere",
        "defaultDuressBehavior": "Comportament implicit pentru Constrângere",
        "defaultSosBehavior": "Comportament implicit pentru SOS"
      },
      "empty": {
        "noNotificationTargets": "Nicio destinație de notificare activată",
        "noneYet": "Încă niciuna",
        "noSensors": "Încă niciun senzor gestionat",
        "noZones": "Încă nicio zonă normală",
        "noActionTargets": "Încă nicio destinație de acțiune"
      },
      "errors": {
        "loadFailed": "Starea configurării ghidate nu s-a putut încărca.",
        "saveFailed": "Progresul configurării ghidate nu s-a putut salva.",
        "testFailed": "Testul de configurare nu s-a putut trimite.",
        "nameRequired": "Numele este obligatoriu.",
        "pinRequired": "PIN-ul este obligatoriu.",
        "pinMismatch": "Valorile PIN nu se potrivesc.",
        "adminPinRequired": "PIN-ul de administrator este obligatoriu.",
        "userRequired": "Alege mai întâi un utilizator.",
        "zoneNameRequired": "Numele zonei este obligatoriu.",
        "sensorIdRequired": "ID-ul senzorului este obligatoriu.",
        "sensorIdFormat": "ID-ul senzorului poate conține litere, cifre, liniuțe de subliniere și cratime.",
        "sensorNameRequired": "Numele senzorului este obligatoriu.",
        "entityRequired": "ID-ul entității este obligatoriu.",
        "topicRequired": "Topicul MQTT este obligatoriu.",
        "notifyServiceRequired": "Serviciul notify este obligatoriu.",
        "groupNameRequired": "Numele grupului este obligatoriu.",
        "eventTypeRequired": "Tipul evenimentului este obligatoriu.",
        "jsonRequired": "Datele evenimentului trebuie să fie JSON valid. Folosește {} dacă nu sunt necesare date.",
        "actionTargetRequired": "Alege mai întâi o destinație de acțiune."
      },
      "metrics": {
        "users": "Utilizatori",
        "admins": "Administratori",
        "admin_credentials": "Credențiale de administrator",
        "normal_zones": "Zone normale",
        "managed": "Gestionați",
        "enabled": "Activați",
        "assigned_enabled": "Atribuiți și activați",
        "unassigned_enabled": "Neatribuiți și activați",
        "rf_bridge_paired": "Împerecheați RF",
        "armed_home_sensors": "Senzori Armare Acasă",
        "armed_away_sensors": "Senzori Armare Plecat",
        "notifications_enabled": "Notificări activate",
        "enabled_devices": "Dispozitive activate",
        "groups": "Grupuri",
        "unavailable": "Indisponibil",
        "ok": "Rezultat",
        "target_type": "Tipul destinației",
        "target_id": "Destinație",
        "sent_devices": "Dispozitive la care s-a trimis",
        "tested_at": "Testat la",
        "alarm_reactions": "Reacții de alarmă",
        "action_targets": "Destinații de acțiune",
        "last_test": "Ultimul test",
        "history_enabled": "Istoric activat",
        "smart_card_ready": "Card inteligent pregătit",
        "skipped": "Omis",
        "execution": "Execuție",
        "message": "Mesaj",
        "enabled_modes": "Moduri activate",
        "armed_home_zones": "Zone Armare Acasă",
        "armed_away_zones": "Zone Armare Plecat",
        "sos_enabled": "SOS activat",
        "duress_pin_enabled": "PIN de constrângere",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Telefoane Companion",
        "pending_registrations": "Înregistrări în așteptare",
        "active_registrations": "Înregistrări active",
        "managed_cameras": "Camere gestionate",
        "cameras": "Camere",
        "devices_reviewed": "Dispozitive verificate",
        "enabled_managed": "Senzori activați"
      },
      "readiness": {
        "ready": "Configurația curentă trece această verificare.",
        "warning": "Această zonă este utilizabilă, dar ar trebui verificată sau testată.",
        "missing": "Această zonă obligatorie mai are nevoie de configurare înainte să te bazezi pe alarmă.",
        "optional": "Acest pas este opțional pentru configurațiile doar cu notificări sau manuale.",
        "skipped": "Ai ales să omiți deocamdată acest pas."
      },
      "saved": "Salvat. Configurarea ghidată a reîmprospătat verificările de pregătire.",
      "welcome": {
        "title": "Configurează RUBISE Home Alarm fără să părăsești asistentul",
        "description": "Acest asistent creează utilizatorii, zonele, modurile, destinațiile de notificare, calea telefonului cu aplicația RUBISE, verificarea SOS / Constrângere, setările de istoric, îndrumările pentru Dispozitive/camere și o orientare despre senzori, folosite de restul panoului.",
        "principle": "Asistentul scrie în aceeași configurație ca filele obișnuite. Stochează separat doar progresul configurării."
      },
      "lists": {
        "users": "Utilizatori",
        "zones": "Zone",
        "sensors": "Senzori",
        "notificationTargets": "Destinații de notificare",
        "actionTargets": "Destinații de acțiune",
        "credentials": "Metadate pentru reasocierea credențialelor",
        "companionTargets": "Destinații companion ale aplicației RUBISE",
        "cameras": "Camere gestionate"
      },
      "direct": {
        "users": {
          "title": "Creează sau editează un utilizator",
          "enabledHelp": "Utilizatorii dezactivați rămân salvați, dar nu pot opera alarma.",
          "adminPinHelp": "Necesar când setările protejate existente cer confirmarea administratorului.",
          "firstAdminHelp": "Nu există încă niciun administrator RUBISE, așa că poți crea primul administrator fără un PIN de administrator existent. Profilurile de administrator pot modifica orice setare și pot deschide configurația din aplicație. Pentru utilizarea zilnică, atribuie un profil de Utilizator."
        },
        "zones": {
          "title": "Creează sau editează o zonă normală de alarmă",
          "templates": {
            "entrance": "Intrare",
            "garage": "Garaj",
            "interior": "Interior",
            "outdoor": "Exterior",
            "perimeter": "Perimetru"
          }
        },
        "sensors": {
          "title": "Creează sau editează un senzor gestionat",
          "enabledHelp": "Senzorii dezactivați rămân salvați, dar nu participă la modurile de armare.",
          "rfHelp": "Împerecherea RF se face în fila RF Bridge, ca detaliile împerecherii să nu se piardă în timpul verificării."
        },
        "modes": {
          "title": "Configurează un mod normal de armare",
          "enabledHelp": "Modurile dezactivate rămân salvate, dar nu sunt disponibile ca acțiuni normale de armare.",
          "advancedTitle": "Acoperirea modului",
          "advancedHelp": "Selectează ce zone protejează acest mod. Întârzierile la intrare și la ieșire se exprimă în secunde."
        },
        "notifications": {
          "explanation": "Creează o destinație sau un grup de notificare activat, pentru ca evenimentele de alarmă să ajungă la oameni.",
          "enabledHelp": "Dezactivarea notificărilor păstrează destinațiile salvate, dar oprește livrarea normală.",
          "targetTitle": "Adaugă un serviciu notify sau o destinație generică",
          "targetEnabledHelp": "Destinațiile dezactivate rămân salvate, dar nu sunt folosite pentru livrare.",
          "groupTitle": "Adaugă un grup de notificare",
          "groupsExisting": "Grupurile existente sunt listate în Notificări > Grupuri.",
          "groupsEmpty": "Încă nu este configurat niciun grup de notificare."
        },
        "actions": {
          "title": "Adaugă o destinație de acțiune sigură",
          "entityHelp": "Folosește o entitate Home Assistant controlabilă, precum light.hall, switch.siren, scene.night sau script.alert."
        },
        "history": {
          "explanation": "Activează Istoricul și asigură-te că resursa Smart Alarm Card este disponibilă pentru tablourile de bord.",
          "historyHelp": "Istoricul stochează jurnalul detaliat de evenimente folosit pentru verificare și depanare.",
          "cardHelp": "Folosește adresa URL a resursei Smart Alarm Card instalate, cu excepția cazului în care găzduiești cardul în altă parte."
        },
        "mobile": {
          "explanation": "Aplicația RUBISE se înregistrează la Dispozitive → Dispozitive de notificare. După asociere, telefonul devine o destinație de notificare și poate debloca ulterior acțiuni securizate pe telefon, după verificările de pregătire a configurării.",
          "statusTitle": "Starea înregistrării telefonului",
          "empty": "Încă nu este asociată nicio destinație de notificare companion a aplicației RUBISE.",
          "pendingHelp": "{{count}} de înregistrări în așteptare așteaptă configurarea de către administrator în Dispozitive.",
          "pendingHelp_one": "{{count}} înregistrare în așteptare așteaptă configurarea de către administrator în Dispozitive.",
          "pendingHelp_few": "{{count}} înregistrări în așteptare așteaptă configurarea de către administrator în Dispozitive.",
          "helper": "Permite înregistrarea telefonului personal la utilizator, dacă este nevoie, apoi finalizează înregistrarea în așteptare la Dispozitive → Dispozitive de notificare."
        },
        "devices": {
          "explanation": "Dispozitive este centrul pentru telefoane, camere, acțiuni de alarmă, surse de evenimente și instrumente de ciclu de viață. Înrolarea amplă rămâne în acea filă.",
          "hubTitle": "Centrul Dispozitive",
          "hubBody": "Folosește Dispozitive de notificare pentru telefoanele cu aplicația RUBISE, Camere pentru sursele de detecție, Acțiuni alarmă pentru sirene/lumini/scripturi și Surse de evenimente pentru intrări personalizate.",
          "camerasTitle": "Camere",
          "camerasBody": "Înrolează camere Home Assistant sau ONVIF, activează canalele de detecție (de exemplu Persoană), apoi atribuie Senzorii de cameră rezultați în Senzori sau Zone.",
          "camerasEmpty": "Încă nu există camere gestionate."
        },
        "sensorsGuide": {
          "title": "Adaugă-ți senzorii",
          "description": "Alarma reacționează doar la senzorii pe care îi adaugi. Alege de unde provin ai tăi.",
          "pathsTitle": "De unde vin senzorii",
          "assignReminder": "După ce senzorii există, atribuie-i zonelor și confirmă că Armare Acasă / Armare Plecat acoperă acele zone.",
          "paths": {
            "sensors": {
              "title": "Fila Senzori",
              "body": "Adaugă senzori binari Home Assistant și alte entități, verifică candidații negestionați și editează detaliile senzorilor gestionați."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Împerechează senzori RF aici. Dispozitivele împerecheate apar ca senzori RF gestionați în fila Senzori."
            },
            "mqtt_manager": {
              "title": "MQTT Manager",
              "body": "Activează asocierile MQTT și descoperirea. Topicurile asociate devin senzori MQTT gestionați."
            },
            "esphome_manager": {
              "title": "ESPHome Manager",
              "body": "Construiește și gestionează tastaturi, panouri și cititoare de credențiale. Această cale ține mai degrabă de hardware și control decât de senzorii de ușă/fereastră."
            },
            "cameras": {
              "title": "Dispozitive → Camere",
              "body": "Canalele de detecție ale camerelor creează Senzori de cameră gestionați, care pot declanșa sau alerta când sunt atribuiți."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Senzor manual/personalizat",
        "mqtt": "Topic de stare MQTT",
        "ha_entity": "Senzor binar Home Assistant"
      },
      "actionTypes": {
        "light": "Lumină",
        "switch": "Comutator",
        "siren": "Sirenă",
        "scene": "Scenă",
        "script": "Script",
        "helper": "Ajutor",
        "custom_event": "Eveniment personalizat"
      },
      "testActions": {
        "turnOn": "Pornește",
        "turnOff": "Oprește",
        "toggle": "Comută"
      },
      "sos": {
        "explanation": "SOS / Constrângere gestionează semnale destinate exclusiv urgențelor. Constrângerea este pentru situații ascunse de dezarmare forțată; SOS este pentru fluxuri explicite de panică sau de cerere imediată de ajutor.",
        "enabledHelp": "Permite PIN-urilor de urgență, surselor configurate, gesturilor de pe card și panourilor hardware să creeze incidente SOS / Constrângere.",
        "duressPinHelp": "PIN-ul implicit de Constrângere: {{pin}}. Folosește-l când cineva te obligă să dezarmezi; contactele de încredere pot fi notificate în tăcere.",
        "sosPinHelp": "PIN-ul implicit SOS: {{pin}}. Folosește-l pentru declanșarea explicită a urgenței, panică sonoră, doar înregistrarea incidentului sau declanșarea alarmei, în funcție de comportament.",
        "defaultPinWarning": "PIN-urile de urgență implicite sunt ușor de ghicit. Schimbă ambele PIN-uri înainte de a te baza pe modul SOS / Constrângere sau permite explicit valorile implicite pentru testare.",
        "adminPinHelp": "Necesar deoarece setările SOS / Constrângere sunt sensibile din punct de vedere al securității.",
        "behaviorGuide": "Ghid de comportament",
        "targetsConfigured": "SOS / Constrângere are {{groups}} grupuri de notificare și {{devices}} dispozitive directe selectate.",
        "inheritsNotificationTargets": "Nu este selectată încă nicio destinație dedicată SOS / Constrângere. Poate folosi totuși setările de livrare a notificărilor existente; sunt disponibile {{count}} de destinații de notificare activate.",
        "inheritsNotificationTargets_one": "Nu este selectată încă nicio destinație dedicată SOS / Constrângere. Poate folosi totuși setările de livrare a notificărilor existente; este disponibilă {{count}} destinație de notificare activată.",
        "inheritsNotificationTargets_few": "Nu este selectată încă nicio destinație dedicată SOS / Constrângere. Poate folosi totuși setările de livrare a notificărilor existente; sunt disponibile {{count}} destinații de notificare activate.",
        "noNotificationTargets": "Încă nu este configurată nicio destinație de notificare activată. Adaugă o destinație de notificare înainte de a te baza pe alertele SOS / Constrângere."
      },
      "review": {
        "coreTitle": "Rezumatul configurării de bază",
        "optionalTitle": "Zone avansate opționale",
        "optionalDescription": "Aceste file sunt utile, dar nu sunt necesare pentru a încheia configurarea inițială. Deschide-le când configurația ta are nevoie de reglaje mai fine.",
        "tabGuideTitle": "Ce face fiecare filă",
        "tabGuideDescription": "Folosește această hartă rapidă când trebuie să știi cărei file îi aparține o setare.",
        "status": {
          "configured": "Configurat",
          "reviewed": "Verificat",
          "notReviewed": "Neverificat",
          "available": "Disponibil",
          "disabled": "Dezactivat"
        },
        "optionalDetails": {
          "configured": "Există configurație în această zonă.",
          "notConfigured": "Nu s-a găsit încă nicio configurare; verifică doar dacă ai nevoie de această funcție.",
          "available": "Disponibil pentru configurare ulterioară.",
          "disabled": "Funcția este dezactivată sau indisponibilă."
        },
        "tabs": {
          "overview": {
            "title": "Prezentare generală",
            "description": "Tablou de bord de stare, rezumatul pregătirii, elemente care necesită atenție, activitate recentă și scurtături."
          },
          "users": {
            "title": "Utilizatori",
            "description": "Persoane, PIN-uri de administrator, credențiale, blocarea PIN-ului și accesul la conturi."
          },
          "modes": {
            "title": "Moduri",
            "description": "Armare Acasă, Armare Plecat, Noapte, Vacanță, întârzieri și participarea zonelor."
          },
          "zones": {
            "title": "Zone",
            "description": "Zone de alarmă denumite, precum intrare, perimetru, interior, garaj sau exterior."
          },
          "sensors": {
            "title": "Senzori",
            "description": "Registrul senzorilor de alarmă gestionați. Entitățile HA pot fi adăugate aici; RF, MQTT, ESPHome și Camerele alimentează fiecare această listă."
          },
          "sensor_alerts": {
            "title": "Alerte senzori",
            "description": "Reguli doar de alertă, care notifică fără a schimba starea alarmei principale."
          },
          "sos": {
            "title": "SOS / Constrângere",
            "description": "Constrângere silențioasă, comportament de panică, PIN-uri de urgență, surse, incidente și teste."
          },
          "notifications": {
            "title": "Notificări",
            "description": "Dispozitive, grupuri, reguli, escaladare, mementouri și șabloane de mesaje pentru notificări."
          },
          "recipes": {
            "title": "Rețete",
            "description": "Reacții de alarmă, acțiuni programate, programe de vacanță și scurtături către planificatorul alarmei."
          },
          "devices": {
            "title": "Dispozitive",
            "description": "Dispozitive de notificare (telefoane cu aplicația RUBISE), Camere, Senzori de alarmă, Acțiuni alarmă, Surse de evenimente și instrumente de ciclu de viață."
          },
          "mqtt_manager": {
            "title": "MQTT Manager",
            "description": "Publicare MQTT opțională, comenzi, descoperire și senzori acționați prin MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Împerechere RF integrată, recunoașterea senzorilor, cozi de verificare, diagnosticare și import/export."
          },
          "esphome_manager": {
            "title": "ESPHome Manager",
            "description": "Panouri de alarmă ESPHome generate, intenții de tastatură, panouri și starea dispozitivelor."
          },
          "alarm_card": {
            "title": "Card de alarmă",
            "description": "Configurarea Smart Alarm Card, resurse, comportamentul în tabloul de bord și opțiuni vizuale ale cardului."
          },
          "system": {
            "title": "Sistem",
            "description": "Configurație globală, copie de rezervă/restaurare, jurnal de audit, configurare ghidată și instrumente de întreținere."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Activat",
        "disabled": "Dezactivat",
        "passwordSet": "PIN de administrator sau parolă de configurare",
        "adminPinOnly": "Doar PIN de administrator"
      },
      "dialog": {
        "title": "Autorizează modificarea configurației",
        "description": "Blocarea configurației este activată. Introdu un PIN de administrator sau parola Blocării configurației pentru a aplica această singură modificare.",
        "placeholder": "PIN de administrator sau parola Blocării configurației",
        "authorize": "Autorizează modificarea",
        "invalidSecret": "Acel PIN de administrator sau acea parolă a Blocării configurației nu a fost acceptată.",
        "lockedOut": "Modificările de configurație sunt blocate timp de {{seconds}} secunde după încercări eșuate."
      },
      "system": {
        "title": "Blocarea configurației",
        "heading": "Cere autorizare pentru fiecare modificare a configurației",
        "description": "Când este activat, panoul rămâne vizibil, dar fiecare salvare, ștergere, aprobare de împerechere, import, resetare sau modificare de configurare cere un PIN de administrator sau parola Blocării configurației. Aceasta nu deblochează o sesiune.",
        "passwordStatus": "Metoda de autorizare",
        "lastAuthorized": "Ultima modificare autorizată",
        "lockoutUntil": "Modificările de configurație sunt blocate până la {{time}} după încercări de autorizare eșuate.",
        "noAuthorizer": "Creează un PIN de administrator activat sau setează o parolă a Blocării configurației înainte de activare.",
        "enable": "Activează Blocarea configurației",
        "disable": "Dezactivează Blocarea configurației",
        "setPassword": "Setează parola de configurare",
        "changePassword": "Schimbă parola de configurare",
        "adminPin": "PIN de administrator",
        "password": "Parola de configurare",
        "confirmPassword": "Confirmă parola",
        "editor": {
          "enable": "Introdu un PIN de administrator. Poți seta și o parolă a Blocării configurației pentru modificările viitoare.",
          "disable": "Introdu un PIN de administrator pentru a dezactiva Blocarea configurației. Parola de configurare opțională singură nu o poate dezactiva.",
          "change_password": "Introdu un PIN de administrator, apoi setează o nouă parolă a Blocării configurației. Lasă parola goală pentru a folosi doar PIN-ul de administrator."
        },
        "errors": {
          "adminPinRequired": "Introdu un PIN de administrator.",
          "passwordMismatch": "Confirmarea parolei nu se potrivește."
        }
      },
      "lockNow": "Blochează acum",
      "applyMine": "Aplică versiunea mea",
      "useCurrent": "Folosește versiunea curentă",
      "editHistory": "Modificări recente",
      "editingUntil": "Editare deblocată până la {{time}}",
      "runtimeDegraded": "Salvat; aplicarea la rulare a eșuat.",
      "auditPending": "Modificarea a fost confirmată; înregistrarea activității așteaptă recuperarea. Nu repeta operațiunea.",
      "setupCodeUnavailable": "Resetarea este deja confirmată. Codul ei de configurare nu mai poate fi afișat; începe o nouă resetare dacă este nevoie.",
      "saving": "Se salvează..."
    },
    "backup": {
      "title": "Copie de rezervă / Restaurare",
      "heading": "Asistent de copie de rezervă / restaurare",
      "description": "Exportă o copie de rezervă sigură RUBISE Home Alarm, validează o copie importată, compară-o cu acest sistem și restaurează secțiuni selectate în mod deliberat.",
      "safety": {
        "title": "Siguranță",
        "summary": "Secretele sunt excluse implicit. Restaurarea cere autorizarea Blocării configurației când aceasta este activată.",
        "blocked": "Blocat: {{blockers}}.",
        "ready": "Pregătit: fluxurile de alarmă și de securitate sunt inactive."
      },
      "actions": {
        "createBackup": "Creează copia de rezervă",
        "importBackup": "Importă / compară copia de rezervă",
        "download": "Descarcă copia de rezervă",
        "validate": "Validează copia de rezervă",
        "compare": "Compară cu configurația curentă",
        "previewRestore": "Previzualizează restaurarea",
        "applyRestore": "Aplică restaurarea"
      },
      "export": {
        "scope": "Domeniul copiei de rezervă",
        "customSectionsHelp": "Alege exact ce secțiuni de configurație să fie incluse.",
        "name": "Numele copiei de rezervă",
        "note": "Notă opțională",
        "namePlaceholder": "Înainte de o modificare majoră a configurației",
        "notePlaceholder": "Descrie de ce a fost creată această copie de rezervă"
      },
      "exportScope": {
        "full": "Copie de rezervă completă",
        "core": "Configurația de bază a alarmei",
        "rfBridge": "Doar RF Bridge",
        "notifications": "Notificări",
        "recipes": "Rețete",
        "sosDuress": "SOS / Constrângere",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "ui": "Interfața panoului și a cardului",
        "custom": "Secțiuni personalizate",
        "auditLog": "Jurnalul de audit al configurației"
      },
      "exportScopeDescriptions": {
        "full": "Include toate secțiunile de configurație acceptate, cu secretele sensibile eliminate.",
        "core": "Utilizatori, metadate de reasociere a credențialelor, zone, moduri și senzori gestionați.",
        "rfBridge": "Senzori RF împerecheați, metadate de împerechere și setările RF Bridge.",
        "notifications": "Dispozitive de notificare, grupuri, reguli, Alerte senzori și șabloane de mesaje.",
        "recipes": "Reacții de alarmă, programe, destinații de acțiuni și declanșatoare Smart Arm.",
        "sosDuress": "Setările și sursele SOS / Constrângere.",
        "esphomeManager": "Configurația ESPHome Manager și a builderului.",
        "mqtt": "Configurația punții MQTT, fără secrete.",
        "ui": "Cardul de alarmă, panoul de istoric, limba, ceasul și setările de interfață pentru compatibilitate.",
        "custom": "Doar secțiunile selectate mai jos.",
        "auditLog": "Intrări de audit al configurației arhivate. Nu sunt incluse în copiile de rezervă obișnuite, decât dacă sunt selectate."
      },
      "sections": {
        "users": "Utilizatori",
        "zones": "Zone",
        "modes": "Moduri",
        "sensors": "Senzori",
        "sensorAlerts": "Alerte senzori",
        "notifications": "Notificări",
        "notificationTemplates": "Șabloane de notificare",
        "recipes": "Rețete",
        "smartArmTriggers": "Declanșatoare Smart Arm",
        "sosDuress": "SOS / Constrângere",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Card de alarmă",
        "history": "Istoric",
        "system": "Sistem",
        "auditLog": "Jurnalul de audit al configurației",
        "deviceCapabilities": "Capabilitățile dispozitivului",
        "mobileApp": "Metadate ale aplicației mobile (este necesară reînregistrarea)",
        "credentials": "Metadate de reasociere a credențialelor",
        "guidedTest": "Rulează testul ghidat al alarmei",
        "escalation": "Escaladare",
        "resourceLifecycle": "Ciclul de viață al resurselor (elemente eliminate și restaurate)"
      },
      "options": {
        "includeHistory": "Include înregistrările de activitate/istoric",
        "includeSosIncidents": "Include înregistrările de interfață ale incidentelor SOS",
        "includeRfEvidence": "Include dovezile RF Bridge și verificările de împerechere",
        "includeHashedCredentials": "Include credențialele PIN ale utilizatorilor, cu hash sigur",
        "hashedCredentialsWarning": "Include PIN-urile utilizatorilor cu hash doar când muți datele între sisteme în care ai încredere. PIN-urile în clar, parolele Blocării configurației, token-urile și credențialele brute nu sunt exportate niciodată.",
        "secretSafety": "Copiile de rezervă portabile exclud hash-urile PIN, secretele Blocării configurației, hash-urile credențialelor, token-urile, starea de rulare, incidentele și datele de locație. Metadatele credențialelor sunt restaurate dezactivate și trebuie reasociate.",
        "includeAuditLog": "Include Jurnalul de audit al configurației",
        "includeRfDetail": "Adaugă verificările de împerechere și rafalele RF păstrate.",
        "includeAuditDetail": "Adaugă secțiunea redactată a auditului configurației de administrator.",
        "includeSosDetail": "Adaugă înregistrările de incidente păstrate, după filtrarea portabilă a secretelor.",
        "includeHistoryDetail": "Adaugă activitatea păstrată, incidentele de alarmă, livrarea notificărilor și istoricul plecărilor, fără coordonate."
      },
      "import": {
        "file": "Fișier portabil de copie de rezervă",
        "fileHelp": "Alege o arhivă RUBISE .rubisebackup. Manifestul, secțiunile, sumele de control și limitele de siguranță ale acesteia sunt validate înainte de comparare.",
        "pasteJson": "Lipește JSON-ul copiei de rezervă",
        "placeholder": "Lipește aici JSON-ul copiei de rezervă..."
      },
      "summary": {
        "valid": "Arhiva copiei de rezervă este validă",
        "invalid": "Arhiva copiei de rezervă necesită atenție",
        "created": "Creată: {{time}}",
        "warnings": "Avertismente",
        "errors": "Erori",
        "counts": {
          "users": "Utilizatori",
          "zones": "Zone",
          "managedSensors": "Senzori gestionați",
          "rfBridgeSensors": "Senzori RF Bridge",
          "notificationDevices": "Dispozitive de notificare",
          "notificationRules": "Reguli de notificare",
          "notificationTemplates": "Șabloane de notificare",
          "recipes": "Rețete",
          "sosSources": "Surse SOS",
          "esphomeDevices": "Dispozitive ESPHome",
          "auditEntries": "Intrări de audit",
          "registeredActionTargets": "Destinații de acțiuni înregistrate"
        }
      },
      "compare": {
        "ready": "Previzualizarea restaurării este pregătită",
        "blocked": "Previzualizarea restaurării a găsit conflicte blocante",
        "description": "Verifică secțiunile modificate înainte de a aplica o restaurare.",
        "diff": "{{added}} adăugate · {{changed}} modificate · {{removed}} eliminate",
        "status": {
          "missing": "Lipsă",
          "unchanged": "Neschimbat",
          "changed": "Modificat",
          "added": "Adăugat"
        },
        "revisionBound": "Acest plan de restaurare este legat de configurația curentă și expiră după 15 minute."
      },
      "restore": {
        "title": "Restaurează copia de rezervă",
        "description": "Alege secțiunile, previzualizează modificările și tastează RESTORE înainte de aplicare. Restaurarea actualizează configurația doar după această confirmare explicită.",
        "sectionsHelp": "Selectează secțiunile de restaurat. Lasă nebifate secțiunile riscante dacă ai nevoie doar de o parte din copia de rezervă.",
        "confirmationRequired": "Tastează RESTORE înainte de a aplica această copie de rezervă.",
        "mode": {
          "label": "Mod de restaurare",
          "selective": "Înlocuire selectivă",
          "mergeSafe": "Îmbinare sigură",
          "fullReplace": "Înlocuire completă"
        },
        "modeDescriptions": {
          "selective": "Înlocuiește doar secțiunile selectate din copia de rezervă.",
          "mergeSafe": "Adaugă elementele compatibile lipsă și blochează conflictele cunoscute.",
          "fullReplace": "Înlocuiește secțiunile selectate exact așa cum sunt stocate în copia de rezervă."
        },
        "confirm": {
          "label": "Confirmare",
          "placeholder": "Tastează RESTORE",
          "description": "Aceasta previne restaurările accidentale. Comportamentul activ al alarmei nu este schimbat direct de asistentul de copii de rezervă."
        }
      },
      "results": {
        "exportReady": "Descărcarea copiei de rezervă este pregătită.",
        "fileLoaded": "{{name}} a fost încărcat.",
        "restoreComplete": "Restaurare finalizată pentru {{count}} de secțiuni.",
        "restoreComplete_one": "Restaurare finalizată pentru {{count}} secțiune.",
        "restoreComplete_few": "Restaurare finalizată pentru {{count}} secțiuni.",
        "restoreCleanupWarning": "Restaurare finalizată. Unele lucrări ulterioare de stocare necesită atenție."
      },
      "errors": {
        "requestFailed": "Cererea de copie de rezervă a eșuat.",
        "exportMissingBackup": "Răspunsul exportului nu a inclus o copie de rezervă.",
        "fileReadFailed": "Fișierul de copie de rezervă selectat nu a putut fi citit.",
        "backupJsonRequired": "Alege sau lipește un fișier JSON de copie de rezervă.",
        "invalidJson": "JSON-ul copiei de rezervă este nevalid.",
        "noRestoreSections": "Selectează cel puțin o secțiune de restaurat.",
        "archiveRequired": "Alege mai întâi un fișier .rubisebackup.",
        "archiveTooLarge": "Copia de rezervă selectată depășește limita de 10 MB.",
        "previewRequired": "Previzualizează din nou restaurarea înainte de a o aplica."
      },
      "recovery": {
        "create": "Creează instantaneu local",
        "title": "Instantanee locale de recuperare",
        "restore": "Restaurează instantaneul selectat",
        "created": "Instantaneul local de recuperare a fost creat.",
        "restored": "Instantaneul local de recuperare a fost restaurat.",
        "empty": "Nu există instantanee locale de recuperare disponibile.",
        "createConfirmation": "Tastează CREATE pentru a crea un instantaneu local de recuperare.",
        "restoreConfirmation": "Selectează un instantaneu și tastează RESTORE pentru a-l recupera.",
        "confirmation": "Tastează CREATE pentru un instantaneu nou sau RESTORE pentru instantaneul selectat",
        "description": "Instantanee private, exacte, ale aceleiași instalări. Nu părăsesc niciodată Home Assistant și nu pot fi descărcate."
      }
    },
    "auditLog": {
      "title": "Jurnalul de audit al configurației",
      "heading": "Urmărește modificările de configurație",
      "description": "Vezi cine a modificat setările RUBISE Home Alarm, când s-a întâmplat și ce câmpuri s-au schimbat. Secretele sunt întotdeauna redactate.",
      "open": "Deschide jurnalul de audit",
      "close": "Închide jurnalul de audit",
      "empty": "Nicio intrare de audit al configurației nu corespunde filtrelor curente.",
      "loaded": "Au fost încărcate {{count}} de intrări de audit.",
      "loaded_one": "A fost încărcată {{count}} intrare de audit.",
      "loaded_few": "Au fost încărcate {{count}} intrări de audit.",
      "exported": "Exportul jurnalului de audit este pregătit.",
      "confirmPurge": "Ștergi intrările de audit mai vechi decât perioada de păstrare selectată? Această acțiune creează o nouă intrare de audit.",
      "purged": "Au fost șterse {{count}} de intrări de audit.",
      "purged_one": "A fost ștearsă {{count}} intrare de audit.",
      "purged_few": "Au fost șterse {{count}} intrări de audit.",
      "filters": {
        "category": "Categorie",
        "actor": "Autor",
        "dateRange": "Interval de date",
        "search": "Căutare"
      },
      "actions": {
        "refresh": "Reîmprospătează",
        "export": "Exportă",
        "exportJson": "Exportă JSON",
        "exportCsv": "Exportă CSV",
        "purge": "Șterge intrările vechi",
        "viewDetails": "Vezi detaliile",
        "hideDetails": "Ascunde detaliile"
      },
      "settings": {
        "title": "Setări de audit",
        "enabled": "Jurnal de audit activat",
        "retentionDays": "Perioada de păstrare",
        "maxEntries": "Număr maxim de intrări",
        "saved": "Setările de audit au fost salvate."
      },
      "retention": {
        "days": "{{days}} zile",
        "forever": "Pentru totdeauna"
      },
      "categories": {
        "users": "Utilizatori",
        "modes": "Moduri",
        "zones": "Zone",
        "sensors": "Senzori",
        "sensorAlerts": "Alerte senzori",
        "notifications": "Notificări",
        "notificationTemplates": "Șabloane de notificare",
        "recipes": "Rețete",
        "smartArmTriggers": "Declanșatoare Smart Arm",
        "sosDuress": "SOS / Constrângere",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Card de alarmă",
        "system": "Sistem",
        "configLock": "Blocarea configurației",
        "backupRestore": "Copie de rezervă / Restaurare",
        "guidedSetup": "Configurare ghidată",
        "history": "Istoric",
        "auditLog": "Jurnalul de audit al configurației",
        "deviceCapabilityRegistry": "Registrul capabilităților dispozitivelor",
        "guidedTest": "Rulează testul ghidat al alarmei"
      },
      "actor": {
        "system": "Sistem"
      },
      "details": {
        "action": "Acțiune",
        "method": "Metodă",
        "noFieldChanges": "Pentru această intrare nu a fost înregistrată nicio modificare la nivel de câmp."
      },
      "sensitive": {
        "changed": "Modificat",
        "set": "Setat",
        "notSet": "Nesetat"
      },
      "summary": {
        "updated": "Configurație actualizată",
        "created": "Configurație creată",
        "deleted": "Configurație ștearsă",
        "enabled": "Configurație activată",
        "disabled": "Configurație dezactivată",
        "restored": "Configurație restaurată",
        "exported": "Configurație exportată"
      },
      "errors": {
        "loadFailed": "Încărcarea jurnalului de audit a eșuat.",
        "exportFailed": "Exportul jurnalului de audit a eșuat.",
        "purgeFailed": "Ștergerea din jurnalul de audit a eșuat.",
        "settingsFailed": "Salvarea setărilor de audit a eșuat."
      }
    },
    "deviceCapabilities": {
      "title": "Registrul capabilităților dispozitivelor",
      "description": "Vezi entitățile Home Assistant controlabile, înregistrează destinații de acțiune de încredere și testează acțiunile folosite de rețetele de alarmă.",
      "open": "Deschide registrul",
      "refresh": "Reîmprospătează capabilitățile",
      "system": {
        "heading": "Verifică destinațiile de acțiune",
        "summary": "{{registered}} înregistrate · {{available}} disponibile · {{untested}} netestate · {{unavailable}} indisponibile"
      },
      "summary": {
        "availableEntities": "Entități disponibile",
        "registeredTargets": "Destinații înregistrate",
        "untestedTargets": "Destinații netestate",
        "unavailableTargets": "Destinații indisponibile"
      },
      "sections": {
        "registered": "Destinații de acțiune înregistrate",
        "registeredDescription": "Destinații de încredere pe care RUBISE le poate oferi în Rețete, programe și editoarele de reacții de alarmă.",
        "available": "Entități controlabile disponibile",
        "availableDescription": "Entități Home Assistant cu acțiuni sigure cunoscute. Domeniile necunoscute pot fi folosite în continuare prin apeluri manuale de serviciu.",
        "manual": "Alternative manuale",
        "manualDescription": "Înregistrează manual o entitate Home Assistant sau continuă să folosești evenimente personalizate și apeluri avansate de serviciu."
      },
      "filters": {
        "search": "Căutare",
        "domain": "Domeniu",
        "area": "Zonă",
        "availableOnly": "Doar disponibile",
        "registeredOnly": "Doar înregistrate"
      },
      "actions": {
        "registerTarget": "Înregistrează destinația",
        "editTarget": "Editează destinația",
        "deleteTarget": "Șterge destinația",
        "test": "Testează",
        "refresh": "Reîmprospătează"
      },
      "fields": {
        "entity": "Entitate",
        "friendlyName": "Nume prietenos",
        "category": "Categorie",
        "preferredAction": "Acțiune preferată",
        "defaultParameters": "Parametri impliciți",
        "notes": "Note",
        "lastTested": "Ultima testare"
      },
      "capabilities": {
        "turnOn": "Pornește",
        "turnOff": "Oprește",
        "toggle": "Comută",
        "activate": "Activează",
        "run": "Rulează",
        "lock": "Blochează",
        "unlock": "Deblochează",
        "openCover": "Deschide",
        "closeCover": "Închide",
        "stopCover": "Oprește",
        "press": "Apasă",
        "volumeSet": "Setează volumul",
        "manualService": "Apel manual de serviciu"
      },
      "capabilityDescriptions": {
        "turn_on": "Pornește entitatea.",
        "turn_off": "Oprește entitatea.",
        "toggle": "Comută starea entității.",
        "activate_scene": "Activează o scenă.",
        "run_script": "Rulează un script.",
        "lock": "Blochează o entitate de tip încuietoare.",
        "unlock": "Deblochează o entitate de tip încuietoare.",
        "open_cover": "Deschide un acoperitor.",
        "close_cover": "Închide un acoperitor.",
        "stop_cover": "Oprește mișcarea acoperitorului.",
        "press_button": "Apasă o entitate de tip buton.",
        "volume_set": "Setează volumul playerului media.",
        "manual_service": "Folosește un apel avansat de serviciu Home Assistant."
      },
      "parameters": {
        "brightness": "Luminozitate",
        "brightnessPct": "Luminozitate",
        "transition": "Tranziție",
        "duration": "Durată",
        "tone": "Ton",
        "volume": "Volum"
      },
      "status": {
        "available": "Disponibil",
        "unavailable": "Indisponibil",
        "unknown": "Necunoscut"
      },
      "warnings": {
        "entityUnavailable": "Entitate indisponibilă",
        "entityMissing": "Entitate lipsă",
        "unsupportedAction": "Acțiune neacceptată",
        "unknownCapability": "Capabilitate necunoscută",
        "untestedTarget": "Destinație netestată",
        "securitySensitiveAction": "Acțiune sensibilă pentru securitate",
        "loudActionRequiresConfirmation": "Acțiune zgomotoasă",
        "manualServiceUsed": "Serviciu manual"
      },
      "test": {
        "title": "Testează destinația de acțiune",
        "warningSiren": "Aceasta poate activa o sirenă sau un dispozitiv zgomotos. Continui?",
        "warningUnlock": "Deblocarea este sensibilă pentru securitate și nu este recomandată pentru automatizările de alarmă.",
        "confirmRisky": "Această acțiune poate fi zgomotoasă sau sensibilă pentru securitate. Continui?",
        "testing": "Se testează...",
        "success": "Testul a reușit",
        "failed": "Testul a eșuat"
      }
    },
    "escalation": {
      "title": "Escaladare",
      "description": "Configurează notificări suplimentare dacă o alarmă sau un incident SOS rămâne nerezolvat. Destinațiile implicite sunt notificate imediat, ca înainte; destinațiile de escaladare sunt contactate doar după întârziere.",
      "enabled": "Activează escaladarea",
      "delayValue": "întârziere de {{seconds}} s",
      "delay": {
        "label": "Escaladează după",
        "default": "Implicit este 600 de secunde (10 minute). Minimul este 60 de secunde."
      },
      "targets": "Destinații de escaladare",
      "targetsHelp": "Alege grupuri de notificare suplimentare sau dispozitive individuale care vor fi contactate doar în timpul escaladării.",
      "targetCount": "{{count}} de destinații",
      "targetCount_one": "{{count}} destinație",
      "targetCount_few": "{{count}} destinații",
      "groups": "Grupuri de notificare",
      "devices": "Dispozitive individuale",
      "severity": "Gravitate",
      "fireEvent": "Declanșează un eveniment Home Assistant",
      "eventName": "Numele evenimentului",
      "eventHelp": "Automatizările avansate pot asculta acest eveniment Home Assistant.",
      "stopWhenAcknowledged": "Oprește la confirmare",
      "alarm": {
        "title": "Escaladarea alarmei",
        "description": "Escaladează dacă alarma rămâne declanșată după întârziere.",
        "flowHelp": "Destinațiile normale ale alarmei sunt notificate imediat. Destinațiile de escaladare sunt notificate doar dacă alarma rămâne activă după întârziere."
      },
      "sos": {
        "title": "Escaladarea SOS / Constrângere",
        "description": "Escaladează dacă un incident SOS sau de constrângere rămâne activ după întârziere.",
        "flowHelp": "Destinațiile SOS normale sunt notificate imediat. Destinațiile de escaladare sunt notificate doar dacă incidentul este încă activ după întârziere."
      },
      "repeat": {
        "enabled": "Repetă escaladarea",
        "interval": "Repetă la fiecare",
        "maxRepeats": "Număr maxim de repetări",
        "maxRepeatsHelp": "0 înseamnă că se repetă până când alarma sau incidentul este rezolvat."
      },
      "warning": {
        "title": "Folosește escaladarea cu grijă",
        "body": "Escaladarea poate notifica persoane suplimentare sau poate declanșa automatizări externe dacă o alarmă sau un incident SOS rămâne nerezolvat. Testează fluxul și asigură-te că destinatarii înțeleg ce înseamnă mesajul.",
        "silentDuress": "Escaladarea unei constrângeri silențioase poate dezvălui starea de urgență mai multor destinatari sau automatizări. Escaladează doar către destinații de încredere.",
        "autoReset": "Aceste moduri resetează alarma înainte de expirarea întârzierii, așa că nu se escaladează niciodată: {modes}. Folosește o întârziere mai scurtă sau dezactivează „Resetare automată după expirare” pentru aceste moduri."
      },
      "test": {
        "alarmNotification": "Testează notificarea de escaladare a alarmei",
        "sosNotification": "Testează notificarea de escaladare SOS",
        "event": "Declanșează un eveniment de test al escaladării",
        "success": "Testul de escaladare a fost trimis.",
        "failed": "Testul de escaladare a eșuat."
      },
      "history": {
        "alarmScheduled": "Escaladarea alarmei a fost programată",
        "alarmCancelled": "Escaladarea alarmei a fost anulată",
        "alarmSent": "Escaladarea alarmei a fost trimisă",
        "sosScheduled": "Escaladarea SOS a fost programată",
        "sosCancelled": "Escaladarea SOS a fost anulată",
        "sosSent": "Escaladarea SOS a fost trimisă"
      },
      "events": {
        "alarmEscalated": "Alarmă escaladată",
        "sosEscalated": "SOS escaladat"
      },
      "errors": {
        "noTargets": "Alege destinațiile de escaladare sau activează evenimentul Home Assistant.",
        "invalidDelay": "Întârzierea escaladării trebuie să fie de cel puțin 60 de secunde.",
        "targetMissing": "Una sau mai multe destinații de escaladare nu mai există."
      },
      "people": "Persoane"
    },
    "settingsSave": {
      "saved": "Salvat",
      "unsaved": "{{count}} de modificări nesalvate",
      "unsaved_one": "{{count}} modificare nesalvată",
      "unsaved_few": "{{count}} modificări nesalvate",
      "saving": "Se salvează...",
      "discard": "Renunță",
      "retry": "Reîncearcă",
      "failed": "Salvarea a eșuat",
      "failedWithReason": "Salvarea a eșuat: {{reason}}",
      "configLockRequired": "Deblocare necesară",
      "conflict": "Setările au fost modificate în altă parte. Reîmprospătează și verifică înainte de a salva.",
      "partialFailure": "Unele setări nu au putut fi salvate.",
      "reloaded": "Setările au fost salvate și reîmprospătate.",
      "noPendingChanges": "Nicio modificare în așteptare",
      "discardConfirm": "Renunți la {{count}} de modificări nesalvate?",
      "discardConfirm_one": "Renunți la {{count}} modificare nesalvată?",
      "discardConfirm_few": "Renunți la {{count}} modificări nesalvate?",
      "leaveConfirm": "Unele modificări nu sunt încă confirmate ca salvate. Pleci oricum?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Activitate și istoric",
        "description": "Comprimă rafalele repetate de PIR sau de mișcare într-o singură sesiune de activitate ușor de citit în Prezentare generală, Istoric și Smart Alarm Card. Diagnosticarea brută RF Bridge și evaluarea declanșării alarmei nu se schimbă.",
        "enabled": {
          "label": "Comprimă activitatea repetată de mișcare",
          "description": "Când este activată, evenimentele repetate de mișcare de la același senzor sunt afișate ca o singură sesiune scurtă, în loc de multe rânduri duplicate."
        },
        "viewMode": {
          "label": "Vizualizarea implicită a activității",
          "description": "Vizualizarea grupată păstrează istoricul normal ușor de citit. Vizualizarea brută este disponibilă în continuare prin API-ul de activitate cu view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sesiuni grupate",
        "raw": "Evenimente brute"
      },
      "types": {
        "pir": "Mișcare PIR",
        "motion": "Mișcare",
        "door": "Ușă",
        "contact": "Contact",
        "window": "Fereastră",
        "generic": "Activitate generică"
      },
      "typeHelp": {
        "pir": "Activată implicit pentru rafalele obișnuite de PIR.",
        "motion": "Activată implicit pentru evenimentele de tip mișcare.",
        "door": "Dezactivată implicit, pentru ca istoricul de deschidere/închidere să rămână exact.",
        "contact": "Dezactivată implicit, pentru ca tranzițiile contactelor să rămână exacte.",
        "window": "Dezactivată implicit, pentru ca istoricul de deschidere/închidere al ferestrelor să rămână exact.",
        "generic": "Dezactivată implicit pentru activitatea necunoscută sau mixtă."
      },
      "fields": {
        "gapSeconds": "Începe o sesiune nouă după",
        "gapSecondsHelp": "Dacă același senzor raportează din nou după atâtea secunde, afișează-l ca un rând nou de activitate.",
        "maxSessionSeconds": "Sesiunea grupată maximă",
        "maxSessionSecondsHelp": "Cea mai lungă perioadă pe care o poate acoperi o sesiune comprimată, înainte ca evenimentele următoare să înceapă o sesiune nouă."
      },
      "sensor": {
        "title": "Comprimarea activității",
        "description": "Suprascrie gruparea activității doar pentru acest senzor. Declanșarea alarmei folosește în continuare imediat primul eveniment.",
        "modes": {
          "default": "Implicit sistem",
          "enabled": "Grupează întotdeauna acest senzor",
          "disabled": "Nu grupa niciodată acest senzor"
        }
      },
      "card": {
        "repeatCount": "{{count}} de evenimente",
        "repeatCount_one": "{{count}} eveniment",
        "repeatCount_few": "{{count}} evenimente"
      },
      "history": {
        "session": "Sesiune de activitate",
        "sessionSummary": "{{count}} de evenimente brute în {{seconds}} s",
        "sessionSummary_one": "{{count}} eveniment brut în {{seconds}} s",
        "sessionSummary_few": "{{count}} evenimente brute în {{seconds}} s",
        "started": "Început",
        "ended": "Încheiat"
      },
      "defaults": {
        "title": "Politica implicită de grupare",
        "description": "Aceste intervale sunt folosite de fiecare tip de activitate setat să folosească politica implicită."
      },
      "overrides": {
        "title": "Politici pe tipuri de senzori",
        "description": "Alege ce tipuri de activitate sunt grupate. Deschide un rând doar când tipul respectiv are nevoie de o temporizare personalizată.",
        "effectiveTiming": "pauză {{gap}} s · max. {{max}} s"
      },
      "status": {
        "enabled": "Activată",
        "disabled": "Dezactivată",
        "default": "Implicit",
        "custom": "Temporizare personalizată"
      },
      "override": {
        "edit": "Editează",
        "close": "Închide",
        "done": "Gata",
        "reset": "Revino la valoarea implicită",
        "policy": "Politică",
        "defaultDescription": "Acest tip folosește valoarea implicită globală: {{gap}} s înainte de o sesiune nouă și {{max}} s durata maximă a sesiunii.",
        "disabledDescription": "Acest tip de activitate rămâne exact și nu este grupat.",
        "modes": {
          "default": "Implicit",
          "custom": "Personalizat",
          "disabled": "Dezactivat"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Pornit",
        "off": "Oprit",
        "action": "? Ajutor",
        "open": {
          "sos": "Deschide SOS / Constrângere",
          "mqtt_manager": "Deschide Managerul MQTT",
          "zones": "Deschide Zonele",
          "modes": "Deschide Modurile",
          "system": "Deschide Sistemul",
          "devices": "Deschide Dispozitivele",
          "sensors": "Deschide Senzorii",
          "alarm_card": "Deschide Cardul de alarmă",
          "esphome_manager": "Deschide ESPHome Manager",
          "notifications": "Deschide Notificările"
        },
        "contents": "Cuprinsul ajutorului",
        "related": "Setări asociate",
        "currentSnapshot": "Rezumatul configurației curente",
        "readOnly": "Acest ghid este doar pentru citire. Deschiderea lui nu trimite și nu întârzie modificările de configurație.",
        "close": "Închide ajutorul"
      },
      "users": {
        "snapshot": {
          "total": "Utilizatori",
          "lockout": "Blocare PIN",
          "enabled": "Utilizatori activați",
          "temporary": "Programe de acces temporar"
        },
        "title": "Ajutor pentru utilizatori",
        "sections": {
          "troubleshooting": {
            "title": "Depanare",
            "bullet1": "PIN respins: confirmă PIN-ul corect al utilizatorului, fereastra temporară și starea curentă a blocării.",
            "bullet3": "Amprentă sau RFID lipsă: confirmă că dispozitivul ESPHome gestionat și serviciul de înrolare sunt disponibile.",
            "body": "Când accesul este refuzat, verifică, în această ordine, contul, programul, rolul, credențiala, cititorul și starea blocării.",
            "bullet5": "Acces neașteptat: dezactivează mai întâi utilizatorul, apoi verifică fiecare credențială și activitatea recentă, înainte de a reactiva ceva.",
            "bullet2": "Tag ignorat: confirmă că înrolarea s-a finalizat, că aliasul este activat și că cititorul configurat a primit o scanare non-retained.",
            "bullet4": "Acțiune refuzată după identificare: credențiala a funcționat, dar rolul utilizatorului sau politica acțiunilor permise nu a permis acțiunea cerută."
          },
          "testing": {
            "title": "Testează accesul în siguranță",
            "bullet1": "Confirmă că utilizatorul este activat și că starea accesului temporar este Activ sau Nelimitat.",
            "bullet4": "Revocă credențiala de test după validare, dacă nu este destinată utilizării continue.",
            "bullet2": "Armează un mod de test cu risc redus, apoi verifică dacă utilizatorul așteptat poate dezarma, când rolul lui o permite.",
            "bullet3": "Testează câte o credențială pe rând și inspectează activitatea utilizatorului sau diagnosticarea pentru identitatea rezolvată.",
            "warning": "Nu testa comportamentul de blocare, de constrângere sau de SOS fără a avertiza celelalte persoane care pot primi notificări de urgență.",
            "body": "Testează utilizatorii și credențialele noi cât timp alarma este dezarmată și este disponibilă o altă metodă de dezarmare controlată de administrator."
          },
          "roles": {
            "title": "Roluri și permisiuni",
            "bullet2": "Utilizator: armează și dezarmează prin căile de control RUBISE aprobate.",
            "body": "Rolurile Administrator, Utilizator și Oaspete au intenționat autorități diferite. Profilurile de administrator pot schimba orice setare și pot deschide configurația din aplicație. Pentru uz zilnic, atribuie un profil de Utilizator.",
            "warning": "Alege cel mai puțin puternic rol care încă sprijină rutina obișnuită a persoanei.",
            "bullet1": "Administrator: armează, dezarmează, schimbă PIN-uri și configurează setările protejate de temporizare.",
            "bullet3": "Oaspete: doar armează. Un Oaspete nu poate dezarma, decât dacă rolul sau implementarea sunt schimbate printr-o viitoare politică explicită.",
            "example": "Exemplu: un membru al gospodăriei care folosește alarma în mod obișnuit are rolul Utilizator. Un vizitator pe termen scurt, care trebuie doar să securizeze proprietatea, poate folosi Oaspete."
          },
          "examples": {
            "title": "Tipare uzuale de configurare",
            "bullet3": "Vizită scurtă: rol Oaspete, cu o fereastră limitată de acces temporar.",
            "body": "Construiește accesul în jurul persoanelor și responsabilităților, nu în jurul dispozitivelor.",
            "bullet1": "Rezident principal: rol Utilizator, PIN unic și, opțional, un tag personal sau o amprentă.",
            "bullet2": "Responsabil de sistem: rol Administrator, cu un PIN puternic folosit doar pentru configurația protejată.",
            "bullet4": "Tag pierdut: revocă sau șterge acel alias, apoi înrolează un înlocuitor, fără a schimba PIN-ul utilizatorului.",
            "example": "Când o credențială este pierdută, elimină doar acea credențială, cu excepția cazului în care tot accesul persoanei trebuie să înceteze."
          },
          "temporary": {
            "title": "Acces temporar și cu expirare",
            "bullet2": "O oră de sfârșit este obligatorie când accesul temporar este activat.",
            "bullet3": "Notificările opționale de început, de pre-expirare și de expirare folosesc direcționarea normală a notificărilor.",
            "bullet1": "Orele sunt stocate în siguranță și afișate folosind fusul orar configurat în Home Assistant și formatul ceasului RUBISE.",
            "example": "Exemplu: creează un Oaspete al cărui acces începe înainte de o vizită planificată și expiră la scurt timp după ea. Testează credențiala cât timp fereastra este activă.",
            "body": "Accesul temporar adaugă unui utilizator o fereastră de început și de sfârșit, fără a crea un motor de alarmă separat. Înainte de fereastră, accesul este programat; în timpul ei, credențialele funcționează normal; după ea, autorizarea este refuzată."
          },
          "overview": {
            "title": "Cum funcționează utilizatorii și autorizarea",
            "bullet1": "Folosește câte un utilizator pentru fiecare persoană, pentru ca activitatea și deciziile de acces să rămână ușor de înțeles.",
            "bullet3": "Modificările setărilor protejate ale utilizatorilor urmează politica existentă Blocare configurație.",
            "bullet2": "Folosește nume descriptive, dar nu pune niciodată un PIN sau o valoare brută a unei credențiale într-un nume sau într-o etichetă.",
            "body2": "Dezactivarea unui utilizator refuză fiecare credențială asociată acelui utilizator. O credențială nu acordă niciodată mai multe permisiuni decât are proprietarul ei.",
            "body": "Un utilizator RUBISE reprezintă o persoană sau o identitate de acces. Rolul definește ce acțiuni de alarmă sunt permise, în timp ce fiecare PIN, tag, credențială RFID sau amprentă dovedește ce utilizator cere acțiunea."
          },
          "lockout": {
            "title": "Blocarea PIN și încercările eșuate",
            "bullet3": "Respingerea de către cititoarele de credențiale este ținută separat de contabilizarea eșecurilor de PIN.",
            "bullet1": "O autentificare reușită cu PIN resetează starea acumulată de escaladare a blocării.",
            "bullet2": "Setările numerice goale sau nevalide sunt respinse, în loc să înlocuiască în tăcere valorile salvate.",
            "warning": "Nu dezactiva blocarea doar ca să faci testarea mai ușoară. Folosește un utilizator de test dedicat și confirmă PIN-ul salvat.",
            "body": "Blocarea PIN încetinește încercările repetate cu PIN greșit. După pragul de eșecuri configurat, RUBISE blochează autentificarea cu PIN pe durata inițială; blocările ulterioare devin mai lungi, folosind multiplicatorul de escaladare."
          },
          "credentials": {
            "title": "PIN-uri, taguri, RFID și amprente",
            "bullet2": "Înrolarea RFID și a amprentelor folosește panoul ESPHome gestionat selectat, când este acceptat.",
            "warning": "Confirmă cititorul și utilizatorul afișați în panoul de înrolare înainte de a accepta o credențială nouă.",
            "bullet1": "Înrolarea unui tag cere cititorul așteptat și scanări de verificare potrivite, înainte de confirmare.",
            "bullet3": "Dezactivarea sau revocarea unei credențiale nu dezactivează automat utilizatorul sau celelalte credențiale ale lui.",
            "bullet4": "Cititoarele necunoscute, credențialele necunoscute și scanările MQTT retained respinse nu contează ca încercări eșuate de PIN.",
            "example": "Exemplu: un utilizator poate avea un PIN pentru tastatură și un alias de tag pentru un cititor de perete. Ambele se rezolvă la aceleași permisiuni și la aceeași identitate de activitate a utilizatorului.",
            "body": "Un PIN este verificat de RUBISE și nu este afișat niciodată după salvare. Tagurile și credențialele hardware sunt stocate ca identități protejate sau ca aliasuri mascate, nu ca valori brute expuse."
          }
        },
        "intro": "Înțelege rolurile, PIN-urile, accesul temporar și credențialele care identifică persoanele în fața RUBISE Home Alarm.",
        "safetyNote": "Credențialele autorizează acțiuni de alarmă. Dezactivează imediat un cont sau o credențială când accesul trebuie să înceteze; nu partaja PIN-urile de administrator."
      },
      "modes": {
        "title": "Ajutor pentru moduri",
        "snapshot": {
          "zones": "Zone cu nume",
          "enabled": "Moduri activate",
          "sensors": "Senzori cunoscuți",
          "total": "Moduri acceptate"
        },
        "sections": {
          "troubleshooting": {
            "title": "Depanare",
            "bullet3": "Întârziere greșită: inspectează suprascrierea pe zonă înaintea întârzierii la intrare a întregului mod.",
            "bullet5": "Zonă nouă activă neașteptat: salvează o setare explicită a zonei în fiecare mod afectat.",
            "body": "Când un mod se comportă neașteptat, compară straturile senzorului, zonei, excluderii și temporizării.",
            "bullet4": "Alarma s-a resetat neașteptat: verifică dacă resetarea automată a declanșării este activată și timpul ei de expirare.",
            "bullet1": "Mod lipsă: confirmă că este activat; modurile dezactivate ascunse pot fi excluse și de setările interfeței.",
            "bullet2": "Senzorul nu a declanșat: confirmă că senzorul este activat, nu este doar pentru alertă, nu este exclus și se află într-o zonă activă."
          },
          "testing": {
            "title": "Testează un mod în siguranță",
            "bullet4": "Dezarmează în timpul unei întârzieri la intrare și confirmă că nu urmează niciun eveniment Declanșat.",
            "bullet1": "Confirmă că modul este activat și notează întârzierile lui de ieșire, de intrare și pe zonă.",
            "warning": "Avertizează membrii gospodăriei și dezactivează acțiunile sirenei când este necesar un test silențios.",
            "body": "Folosește un parcurs controlat, cu notificările și o credențială cunoscută de dezarmare la îndemână.",
            "bullet2": "Armează modul și verifică dacă numărătoarea inversă Se armează se încheie înainte de a apărea starea protejată.",
            "bullet3": "Activează câte un senzor din fiecare zonă activă și confirmă comportamentul așteptat În așteptare sau Declanșat.",
            "bullet5": "Verifică Istoricul alarmei și Istoricul notificărilor pentru evenimente separate ale ciclului de viață al întârzierii la intrare și al declanșării."
          },
          "overview": {
            "title": "Ce controlează un mod de armare",
            "bullet1": "Modurile dezactivate rămân configurate, dar nu pot începe o nouă tranziție de armare.",
            "bullet3": "O alarmă deja armată trebuie dezarmată înainte de a putea fi selectat alt mod.",
            "bullet2": "O întârziere la ieșire de zero armează imediat; o întârziere pozitivă intră mai întâi în starea Se armează.",
            "body2": "Cheia tehnică stabilă a modului nu se schimbă când personalizezi eticheta afișată, deci automatizările și referințele stocate rămân compatibile.",
            "body": "Un mod de armare este o politică salvată de protecție. Controlează dacă modul este disponibil, eticheta lui afișată, ce zone participă, ce senzori sunt excluși și cum se comportă temporizarea de ieșire, de intrare și de declanșare."
          },
          "zones": {
            "title": "Zone și excluderi de senzori",
            "bullet4": "Excluderea unui senzor suprascrie zona lui activă pentru acel mod.",
            "bullet3": "Dezactivarea unei zone împiedică senzorii ei membri să declanșeze acel mod.",
            "bullet2": "Neatribuit este un grup de politică real, pentru senzorii care nu se află într-o zonă cu nume.",
            "bullet1": "O zonă încă nestocată într-o configurație mai veche de mod este tratată implicit ca activă.",
            "warning": "După adăugarea, mutarea, redenumirea sau ștergerea zonelor, deschide fiecare mod activat și verifică apartenența la zone și întârzierile.",
            "body": "Zonele sunt grupuri largi de protecție. Excluderile de senzori sunt excepții înguste în interiorul unui mod. Folosește zonele pentru structura normală și excluderile doar pentru diferențe deliberate pe senzor."
          },
          "examples": {
            "title": "Exemple de moduri și cazuri limită",
            "bullet3": "Noapte: mișcarea selectată de la parter exclusă, în timp ce deschiderile exterioare rămân active.",
            "bullet1": "Acasă: intrare și perimetru active, mișcarea din interior inactivă, ușa de intrare cu întârziere.",
            "bullet2": "Plecat: intrare, perimetru și interior active, cu suficient timp de ieșire pentru a pleca în siguranță.",
            "body": "Tratează fiecare mod ca pe o listă de verificare independentă, nu presupune că un mod îl moștenește pe altul.",
            "bullet4": "Senzor deschis la armare: validarea normală a armării poate bloca sau raporta situația, conform politicii curente.",
            "example": "Un senzor mutat într-o zonă nouă poate deveni activ în modurile în care acea zonă nu are încă o setare salvată. Verifică modul, în loc să te bazezi pe vechea atribuire de zonă."
          },
          "evaluation": {
            "title": "Cum sunt evaluate evenimentele senzorilor",
            "bullet2": "Un senzor listat în excluderile modului este ignorat pentru acel mod.",
            "bullet1": "Senzorul gestionat trebuie să fie activat și eligibil pentru declanșarea alarmei.",
            "bullet5": "Un eveniment duplicat sau ulterior nu poate ocoli regulile canonice ale stării alarmei.",
            "bullet3": "Zona cu nume a senzorului, sau Neatribuit când nu are una, trebuie să fie activă în modul.",
            "bullet4": "Se aplică suprascrierea de temporizare a zonei; altfel se folosesc tipul de declanșare al modului și întârzierea la intrare.",
            "body": "RUBISE evaluează un eveniment al unui senzor gestionat într-o ordine fixă, înainte de a începe o întârziere la intrare sau o declanșare.",
            "example": "Exemplu: un senzor de ușă activat, într-o zonă Intrare activă, cu o întârziere personalizată a zonei de 30 de secunde, începe În așteptare pentru 30 de secunde, chiar dacă valoarea implicită a modului este instant."
          },
          "settings": {
            "title": "Etichete, întârzieri și comportamentul declanșării",
            "bullet1": "Comportamentul de declanșare instant nu folosește avertizare la intrare pentru zona afectată.",
            "bullet3": "Cu resetarea automată oprită, Declanșat rămâne activ până la o dezarmare autorizată.",
            "bullet4": "Temporizarea pe zonă poate folosi valoarea implicită a modului, poate forța comportamentul instant sau poate defini o întârziere personalizată.",
            "bullet2": "Comportamentul cu întârziere la intrare începe cu În așteptare, apoi declanșează doar dacă alarma nu este dezarmată la timp.",
            "warning": "O întârziere scurtă la intrare reduce timpul de reacție. O întârziere lungă lasă mai mult timp înainte ca alarma să se declanșeze complet.",
            "body": "Întârzierea la ieșire controlează cât așteaptă armarea. Întârzierea la intrare controlează perioada de avertizare înainte ca un eveniment protejat să devină declanșare. Timpul de expirare al declanșării se aplică doar când resetarea automată a declanșării este activată."
          },
          "types": {
            "title": "Acasă, Plecat, Noapte, Vacanță și Ocolire personalizată",
            "bullet3": "Armare Noapte poate fi adaptată pentru zonele de dormit și pentru comportamentul de intrare pe timpul nopții.",
            "warning": "Numele modurilor sunt doar orientative. Verifică zonele active afișate în fiecare card de mod.",
            "bullet4": "Armare Vacanță poate folosi o protecție mai strictă sau de durată mai lungă pentru o proprietate goală.",
            "bullet1": "Armare Acasă protejează de obicei intrările și senzorii de perimetru, cât timp oamenii rămân înăuntru.",
            "bullet5": "Armare cu ocolire personalizată este o politică explicită suplimentară, nu o excepție temporară automată.",
            "bullet2": "Armare Plecat include de obicei și senzorii de mișcare din interior, pe lângă intrări și senzorii de perimetru.",
            "body": "RUBISE acceptă cinci moduri stabile: Armare Acasă, Armare Plecat, Armare Noapte, Armare Vacanță și Armare cu ocolire personalizată. Numele lor descriu utilizarea intenționată, dar protecția reală provine din configurația salvată a zonelor și a temporizării."
          }
        },
        "intro": "Află cum selectează fiecare mod armat zonele, întârzierile și excepțiile senzorilor, înainte ca alarma să se poată declanșa.",
        "safetyNote": "Modificările modurilor afectează deciziile viitoare de armare și declanșare. Testează modificările cât timp sistemul este dezarmat și verifică fiecare intrare protejată înainte de a te baza pe ele."
      },
      "zones": {
        "title": "Ajutor pentru Zone",
        "snapshot": {
          "named": "Zone cu nume",
          "empty": "Zone goale",
          "assigned": "Senzori atribuiți",
          "unassigned": "Senzori neatribuiți"
        },
        "sections": {
          "overview": {
            "title": "Ce fac zonele",
            "bullet2": "O zonă poate fi goală cât timp dispozitivele sunt planificate sau înlocuite.",
            "bullet3": "Alertele senzorilor și sursele doar pentru alertă sunt separate de evaluarea normală a declanșării zonelor.",
            "body2": "Numele zonelor sunt pentru oameni; RUBISE păstrează o cheie internă stabilă a zonei când redenumești o zonă existentă.",
            "bullet1": "Folosește zone care corespund comportamentului de protecție, precum Intrare, Perimetru, Interior sau un etaj ori o zonă a casei.",
            "body": "O zonă grupează senzori de alarmă gestionați, astfel încât fiecare mod să poată activa grupul și să aplice o singură politică de temporizare. Un senzor poate aparține mai multor zone cu nume."
          },
          "troubleshooting": {
            "title": "Depanare",
            "bullet1": "Senzor lipsă: confirmă că există și este activat în Senzori, înainte de a-l atribui.",
            "bullet5": "Nume care par duplicate: compară ID-urile senzorilor gestionați în Senzori, înainte de a schimba apartenența.",
            "bullet3": "Zona ștearsă încă afectează rezumatul unui mod: deschide și salvează modul, pentru a elimina sau înlocui referințele de temporizare învechite.",
            "bullet4": "Senzorul declanșează deși credeai că este neprotejat: inspectează politica zonei de destinație sau a Neatribuitului și excluderile modului.",
            "bullet2": "Senzorul apare în mai multe politici: verifică toate apartenențele lui la zonele normale și zonele active din modul curent.",
            "body": "Când un senzor apare într-o politică greșită, începe cu ID-ul lui de senzor gestionat, verifică fiecare zonă normală care îl conține, apoi verifică care dintre acele zone sunt active în mod."
          },
          "unassigned": {
            "title": "Senzori neatribuiți",
            "bullet1": "Fiecare mod poate proteja sau ignora independent Neatribuit.",
            "bullet2": "Când o zonă cu nume este ștearsă, senzorii ei fără altă zonă trec automat în Neatribuit.",
            "bullet3": "Senzorii noi rămân Neatribuiți până când îi plasezi deliberat într-o zonă cu nume.",
            "warning": "Nu presupune că un senzor neatribuit este ignorat. Politica implicită a modului poate proteja Neatribuit.",
            "body": "Neatribuit este grupul calculat al senzorilor gestionați care nu aparțin niciunei zone cu nume. Nu este o zonă stocată care poate fi redenumită sau ștearsă."
          },
          "testing": {
            "title": "Testează modificările zonelor în siguranță",
            "bullet1": "Extinde fiecare zonă și confirmă că are senzorii la care te aștepți.",
            "bullet3": "Deschide fiecare mod activat și confirmă zonele active și întârzierile pe zonă.",
            "bullet2": "Verifică lista Neatribuit pentru senzorii mutați de o ștergere sau de o editare incompletă.",
            "bullet4": "Armează un mod de test controlat și activează câte un senzor reprezentativ din fiecare zonă modificată.",
            "bullet5": "Confirmă întârzierea la intrare sau declanșarea instantanee așteptată, apoi dezarmează cu o credențială autorizată.",
            "body": "După editarea zonelor, verifică politica rezultată atât din pagina Zone, cât și din Moduri, înainte de a arma normal."
          },
          "membership": {
            "title": "Adaugă, redenumește, mută și șterge",
            "bullet3": "Ștergerea elimină zona cu nume. Senzorii fără altă zonă devin Neatribuiți.",
            "bullet1": "Redenumirea păstrează cheia internă existentă a zonei și apartenența senzorilor.",
            "bullet4": "Ștergerea unei zone nu șterge senzorii ei și nici istoricul lor de activitate.",
            "bullet2": "Mutarea unui senzor schimbă politica de zonă și întârzierea pe zonă care se aplică evenimentelor viitoare.",
            "warning": "Ștergerea actuală nu rescrie automat fiecare referință salvată la întârzierile modurilor. Verifică și salvează modurile afectate după ștergere.",
            "body": "Când adaugi sau editezi o zonă, stabilești ce senzori conține. Senzorii selectați rămân și în celelalte zone cu nume din care fac parte."
          },
          "modeImpact": {
            "title": "Cum afectează modificările zonelor modurile",
            "bullet3": "O zonă redenumită își păstrează politica, deoarece cheia internă nu s-a schimbat.",
            "bullet2": "O zonă nou creată, fără o setare explicită mai veche în mod, este tratată ca activă.",
            "bullet4": "O zonă ștearsă dispare din interfața Zone; senzorii ei fără altă zonă urmează politica Neatribuit.",
            "bullet1": "Un senzor mutat în altă zonă urmează imediat politica de mod a zonei de destinație.",
            "example": "Exemplu: mutarea unui senzor de mișcare din interior în Intrare îi poate aplica o întârziere la intrare în modul Plecat, dacă Intrare are o suprascriere cu întârziere.",
            "body": "Modurile stochează alegerile de zone active și întârzierile opționale după cheia stabilă a zonei. Schimbarea apartenenței poate deci schimba protecția fără a modifica însuși cardul modului."
          },
          "behavior": {
            "title": "Mereu activă și confirmare cu doi senzori",
            "body": "Fiecare zonă are două comportamente opționale, la Comportamentul zonei, în dialogul zonei.",
            "bullet1": "Mereu activă (24 de ore): senzorii zonei declanșează alarma imediat în orice stare, inclusiv Dezarmată și în timpul întârzierilor la ieșire sau la intrare. Niciun mod, nicio excepție și nicio ocolire a senzorilor deschiși nu le poate reduce la tăcere.",
            "bullet2": "Folosește Mereu activă pentru senzorii de gaz, apă sau sabotaj care trebuie să pornească sirena. Fără ea, acești senzori trimit doar Alerta senzorului cât timp alarma este dezarmată.",
            "bullet3": "Necesită un al doilea senzor: o singură activare nu declanșează. Un alt senzor din aceeași zonă trebuie să se activeze și el în interiorul ferestrei (10 până la 600 de secunde). O activare neconfirmată este doar înregistrată în istoric.",
            "bullet4": "Confirmarea necesită cel puțin doi senzori și nu poate fi combinată cu Mereu activă. Un senzor care se află și într-o zonă fără confirmare declanșează în continuare singur.",
            "warning": "O zonă Mereu activă sună zi și noapte, inclusiv când ești acasă și alarma este dezarmată. Un singur contact de ușă dintr-o zonă cu confirmare nu declanșează niciodată alarma singur."
          },
          "examples": {
            "title": "Configurări practice și cazuri limită",
            "bullet1": "Intrare: ușile folosite pentru sosirea normală, adesea cu o întârziere la intrare.",
            "bullet2": "Perimetru: ferestrele și deschiderile exterioare care pot declanșa instant.",
            "bullet3": "Interior: senzorii de mișcare, de obicei activi în modul Plecat și inactivi în modul Acasă.",
            "bullet4": "Neatribuit: zonă temporară de păstrare, care trebuie totuși verificată în fiecare mod.",
            "body": "Preferă un număr mic de zone axate pe comportament, în loc de multe camere cu politici identice.",
            "example": "Dacă o fereastră are nevoie de un comportament diferit față de restul Perimetrului, folosește o excludere de senzor în mod sau o zonă distinctă, doar când diferența este intenționată și întreținută."
          }
        },
        "intro": "Organizează senzorii gestionați în grupuri de protecție cu nume și înțelege cum afectează modificările zonelor modurile armate.",
        "safetyNote": "Zonele organizează deciziile alarmei; nu înlocuiesc activarea senzorilor, excluderile de moduri sau temporizarea pe mod.",
        "modeReviewWarning": "Important: după orice modificare a apartenenței la o zonă, redenumire sau ștergere, verifică fiecare mod activat. Politica unei zone noi sau neatribuite poate fi activă implicit, iar referințele de temporizare ale zonelor șterse pot rămâne în datele salvate ale modului până când modul este actualizat."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Avertisment",
          "emergency": "Urgență",
          "critical": "Critic"
        },
        "snapshot": {
          "total": "Reguli",
          "enabled": "Reguli activate",
          "recent": "Alerte recente",
          "disabled": "Reguli dezactivate",
          "scheduled": "Reguli programate",
          "severity": "Gravitatea implicită"
        },
        "related": {
          "rules": "Deschide Regulile",
          "zones": "Deschide Zonele",
          "sensors": "Deschide Senzorii",
          "recent": "Deschide Alertele recente",
          "notifications": "Deschide Notificările",
          "messageEditor": "Deschide Editorul de mesaje",
          "history": "Deschide Istoricul notificărilor",
          "settings": "Deschide setările Alertelor senzorilor"
        },
        "sections": {
          "tutorials": {
            "title": "12. Tutoriale",
            "bullet1": "Confirmă că Testul apare în Istoricul notificărilor.",
            "bullet3": "Repetă în interiorul pauzei și verifică dacă nu se trimite o a doua alertă.",
            "bullet4": "Folosește o fereastră de program scurtă, temporară, pentru a verifica comportamentul în interior și în exterior.",
            "bullet2": "Confirmă că activarea reală apare atât în Istoricul notificărilor, cât și în Alertele recente.",
            "example": "Pentru un contact de cutie poștală, alege sursa contact, gravitatea Info, Mereu, un dispozitiv personal și ștergerea notificării dezactivată.",
            "body": "Începe cu o singură sursă cu risc redus și un singur dispozitiv cunoscut. Salvează o regulă Info activă Mereu, cu o pauză scurtă, folosește Testează, apoi efectuează o singură activare reală cât timp alarma este dezarmată."
          },
          "edgeCases": {
            "title": "14. Cazuri limită",
            "bullet1": "Sursele dezactivate sau indisponibile nu produc o alertă și nu schimbă starea alarmei.",
            "bullet2": "Modificările apartenenței la zone au efect în timpul rulării; zonele goale sau șterse nu se pot declanșa.",
            "bullet3": "O destinație ștearsă sau un grup gol poate lăsa fără nicio destinație activată, deci nu se pretinde nicio trimitere.",
            "warning": "O alarmă armată poate procesa independent aceeași sursă prin politica ei normală de mod.",
            "bullet4": "Eșecul unei notificări nu schimbă niciodată starea alarmei, iar celelalte dispozitive rezolvate sunt încercate în continuare, pe rând.",
            "bullet5": "Regulile, setările, Alertele recente și marcajele de timp ale pauzei sunt persistate în stocarea Alertelor senzorilor; curățarea la păstrare se aplică în continuare.",
            "body": "Evenimentele gestionate sunt evaluate ca activitate; evenimentele inactive explicite și stările inactive sunt ignorate. Senzorii binari Home Assistant se declanșează doar la o tranziție reală de la o valoare inactivă la valoarea activă configurată, nu continuu cât timp sunt activi."
          },
          "events": {
            "title": "11. Evenimente Home Assistant",
            "warning": "Evită buclele de automatizare care schimbă repetat aceeași sursă. Adaugă condiții și o pauză potrivită.",
            "bullet2": "Este destinat automatizărilor avansate Home Assistant. Pentru a rula acțiuni din RUBISE însuși, leagă regula de o Reacție de alarmă; Alertele senzorilor nu rulează alte acțiuni.",
            "bullet1": "Evenimentul conține metadate sanitizate despre regulă, sursă, senzor, zonă, gravitate, program și destinație, când sunt disponibile.",
            "body": "Când publicarea globală a evenimentelor și opțiunea de eveniment a regulii sunt activate, RUBISE declanșează rubise_home_alarm_sensor_alert după ce înregistrează alerta eligibilă."
          },
          "uses": {
            "title": "13. Utilizări uzuale",
            "bullet4": "Poartă: contact, Mereu, pauză de 30 de secunde.",
            "bullet3": "Dulap cu medicamente: contact, Mereu, dispozitivul îngrijitorului, Avertisment.",
            "bullet1": "Șopron din spate: mișcare, Mereu, dispozitivul proprietarului, Avertisment, pauză de 5 minute.",
            "bullet2": "Garaj separat: zonă, 22:00-07:00, grupul de securitate, Avertisment, pauză de 2 minute.",
            "bullet5": "Ușa congelatorului: senzor binar Template care se activează doar după durata de deschidere dorită.",
            "body": "Alege o gravitate și o pauză care corespund costului activității repetate, nu importanței numelui camerei."
          },
          "recent": {
            "title": "9. Alerte recente",
            "bullet1": "Nu este Istoricul alarmei, Istoricul notificărilor sau stocare permanentă de audit.",
            "bullet2": "Zilele de păstrare și numărul maxim de intrări sunt controlate în Setări și curățate automat.",
            "bullet3": "Ștergerea Alertelor recente elimină doar acest flux, nu regulile, senzorii, marcajele de timp ale pauzei, Istoricul alarmei sau Istoricul notificărilor.",
            "body": "Alertele recente sunt un flux scurt, de rulare, al declanșărilor reale ale Alertelor senzorilor care au trecut de potrivirea sursei, program, pauză și rezolvarea destinațiilor. Poate afișa regula, sursa, zona, gravitatea, un rezumat al destinației și ora."
          },
          "testing": {
            "title": "15. Testare sigură",
            "bullet1": "Folosește un singur dispozitiv de test și gravitatea Info sau Avertisment.",
            "bullet4": "Testează un program peste noapte aproape de început, de miezul nopții și de sfârșit.",
            "bullet3": "Repetă în interiorul și dincolo de pauză, pentru a verifica limitele suprimării.",
            "bullet2": "Cât timp este dezarmat, activează sursa și confirmă că alarma principală rămâne Dezarmată.",
            "bullet5": "Testează o interacțiune armată doar după ce verifici sirenele, escaladările, reacțiile și o metodă fiabilă de dezarmare.",
            "warning": "Avertizează persoanele care pot primi notificări de securitate înainte de a testa comportamentul Critic, Urgență sau cel al alarmei armate.",
            "body": "Testează mai întâi direcționarea, apoi activarea reală, pauza, programul și, în final, interacțiunea cu alarma, într-un mediu controlat."
          },
          "creating": {
            "title": "4. Crearea unei reguli",
            "bullet2": "Alege gravitatea Info, Avertisment, Critic sau Urgență.",
            "bullet1": "Selectează unul sau mai multe dispozitive sau grupuri de notificare activate.",
            "bullet3": "Alege Mereu, Programat sau Dezactivat și configurează o pauză.",
            "bullet4": "Controalele opționale includ un eveniment Home Assistant și plasarea doar pentru alertă, unde tipul sursei o acceptă.",
            "bullet5": "Salvează, apoi folosește Testează pentru a verifica direcționarea și redarea mesajului, fără a simula o schimbare de stare a senzorului.",
            "example": "Un nume clar, precum Activitate șopron din spate, este mai ușor de diagnosticat decât un model de dispozitiv sau un ID intern de entitate.",
            "body": "Deschide Reguli, alege Adaugă regulă de alertă, dă-i un nume bazat pe scop, apoi selectează Senzor gestionat, Senzor binar Home Assistant sau Zonă și alege sursele exacte."
          },
          "troubleshooting": {
            "title": "16. Depanare",
            "bullet4": "Oră greșită: verifică fusul orar al Home Assistant, preferința lui pentru 12/24 de ore și ziua de început a intervalului peste noapte.",
            "bullet5": "Regula de zonă s-a oprit: confirmă că zona încă există și conține senzori activați.",
            "bullet2": "Nicio intrare recentă: evenimentul a eșuat la potrivire, program, pauză sau rezolvarea destinației.",
            "bullet6": "Evenimentul HA lipsește: activează atât evenimentele globale ale Alertelor senzorilor, cât și opțiunea de eveniment a regulii.",
            "bullet1": "Intrare recentă, dar nicio notificare pe telefon: inspectează Istoricul notificărilor și comportamentul de livrare al dispozitivului.",
            "bullet3": "Prea multe alerte: mărește pauza, restrânge programul sau folosește un senzor binar Template care ține cont de durată.",
            "body": "Dacă Testul funcționează, dar activitatea reală nu, verifică, în această ordine, activarea globală, regula, tranziția de stare a sursei, programul, pauza, activarea sursei, apartenența curentă la zonă și disponibilitatea destinației."
          },
          "alertOnly": {
            "title": "8. Senzori doar pentru alertă",
            "bullet3": "Mutarea unui senzor schimbă comportamentul lui normal de mod și de zonă.",
            "bullet1": "Doar pentru alertă este o alegere de organizare a senzorilor, nu un comutator de notificări.",
            "warning": "Verifică Modurile și apartenența la zone înainte de a confirma o mutare în doar pentru alertă.",
            "bullet2": "Nu se aplică regulilor pentru senzori binari Home Assistant și nici direct regulilor de zonă.",
            "body": "Regulile acceptate pentru senzori gestionați pot muta senzorii în zona dedicată doar pentru alertă. Senzorul rămâne activat pentru Alertele senzorilor, dar nu declanșează alarma principală prin acea atribuire de zonă."
          },
          "targets": {
            "title": "5. Destinații și gravitate",
            "bullet1": "Info este potrivit pentru activitatea de rutină.",
            "bullet2": "Avertisment este pentru activitatea care necesită atenție.",
            "bullet3": "Critic și Urgență pot selecta un comportament mai puternic al dispozitivului și ar trebui folosite deliberat.",
            "bullet4": "Istoricul notificărilor înregistrează încercările reale de livrare pe dispozitiv; Alertele recente sunt doar fluxul declanșărilor Alertelor senzorilor.",
            "warning": "Mișcarea de rutină, cu gravitate Critic sau Urgență, poate produce comportamentul de sunet sau de suprascriere a volumului configurat pentru acel dispozitiv.",
            "body": "O regulă rezolvă grupurile și dispozitivele selectate la dispozitivele de notificare activate în prezent. Grupurile folosesc apartenența lor curentă. Dacă nu se rezolvă nicio destinație activată, RUBISE nu trimite și nu creează o declanșare reușită în Alerte recente."
          },
          "overview": {
            "title": "1. Ce fac Alertele senzorilor",
            "bullet1": "Nu armează și nu dezarmează alarma.",
            "bullet2": "Nu intră în Întârzierea la intrare sau în Declanșat.",
            "bullet3": "Nu activează sirene, reacții de alarmă sau Rețete.",
            "bullet4": "Setările de livrare ale dispozitivului de notificare și comportamentul Editorului de mesaje se aplică în continuare.",
            "body2": "După ce se încearcă o trimitere reală, RUBISE stochează o intrare sanitizată în Alerte recente și poate declanșa un eveniment opțional Home Assistant.",
            "example": "Folosește Alertele senzorilor pentru un șopron, o poartă, o cutie poștală, un dulap, ușa unui congelator, un atelier, o debara sau altă activitate despre care merită să știi, fără a o trata drept o intruziune.",
            "body": "Alertele senzorilor te notifică atunci când sursele binare de activitate selectate devin active, chiar și cât timp RUBISE Home Alarm este dezarmat. O regulă potrivită își verifică programul, pauza pe sursă și destinațiile de notificare activate, înainte de a trimite."
          },
          "sources": {
            "title": "3. Surse și tipuri de reguli",
            "bullet2": "Regulile de zonă stochează ID-urile zonelor și rezolvă apartenența curentă în timpul rulării.",
            "bullet3": "Mutarea unui senzor în sau din afara unei zone selectate schimbă ce urmărește regula ei de zonă.",
            "bullet4": "O zonă goală, ștearsă sau nevalidă nu poate produce o alertă și cere o verificare a configurației.",
            "bullet1": "Entitățile numerice nu sunt urmărite direct; creează mai întâi un senzor binar Threshold sau Template în Home Assistant.",
            "example": "Temperatura congelatorului peste o limită: senzor numeric -> senzor binar Threshold Home Assistant -> regulă de Alertă de senzor.",
            "body": "Regulile pentru senzori gestionați urmăresc sursele gestionate de RUBISE, inclusiv senzorii acceptați RF Bridge, MQTT, ESPHome, Home Assistant și personalizați. Regulile pentru senzori binari Home Assistant urmăresc entitățile binary_sensor selectate. Regulile de zonă urmăresc membrii curenți ai zonelor RUBISE selectate."
          },
          "settings": {
            "title": "10. Setările Alertelor senzorilor",
            "bullet2": "Valorile implicite completează valorile noi sau incomplete ale regulilor; nu modifică modurile principale ale alarmei.",
            "bullet3": "Aceste setări nu schimbă întârzierea la intrare, mementourile de declanșare, sirenele sau regulile notificărilor de alarmă.",
            "bullet1": "Destinațiile, gravitatea, pauza, programul și setările de eveniment specifice regulii au prioritate, când sunt stocate.",
            "body": "Setările conțin valorile implicite ale Alertelor senzorilor și limitele fluxului de rulare: grupul implicit, gravitatea, pauza, ora automată Home Assistant, politica evenimentelor Home Assistant, plus păstrarea și numărul maxim de intrări pentru Alertele recente."
          },
          "schedules": {
            "title": "6. Programe și ferestre de timp",
            "example": "Garaj separat: zilele lucrătoare 22:00-06:00 și weekendul 23:00-08:00.",
            "bullet1": "Mai multe ferestre pot acoperi perioade diferite din zilele lucrătoare și din weekend.",
            "bullet3": "Trecerile la ora de vară și de iarnă urmează datele fusului orar furnizate de Home Assistant.",
            "bullet2": "Se folosește automat fusul orar curent al Home Assistant; un fus orar invalid al platformei revine în siguranță la UTC în timpul rulării.",
            "body2": "O fereastră peste noapte, precum luni 22:00 până la 06:00, începe luni seara și continuă marți dimineața. Ziua selectată este ziua de început.",
            "body": "Mereu permite activitatea oricând. Programat permite activitatea doar în interiorul uneia dintre ferestrele salvate. Dezactivat păstrează regula, dar nu o lasă niciodată să se declanșeze."
          },
          "limits": {
            "title": "17. Limite și automatizări Home Assistant",
            "bullet2": "Folosește automatizările Home Assistant pentru servicii arbitrare, scripturi, reîncercări, ramificări sau controlul dispozitivelor.",
            "bullet3": "Folosește alarma principală pentru starea de intruziune, întârzierea la intrare, sirene, reacții, mementouri și escaladare.",
            "bullet1": "Folosește un senzor binar Threshold sau Template din Home Assistant pentru valori numerice, durate sau condiții compuse.",
            "bullet4": "Păstrează Alertele senzorilor pentru o conștientizare concisă a activității, cu programe, pauze, destinații și gravitate previzibile.",
            "body": "Alertele senzorilor urmăresc intenționat activitate binară și oferă direcționare doar prin notificări. Nu sunt un motor general de automatizare."
          },
          "cooldown": {
            "title": "7. Pauza și activitatea repetată",
            "bullet4": "Ștergerea Alertelor recente nu resetează marcajele de timp ale pauzei regulilor.",
            "bullet1": "Activitatea din timpul pauzei este eliminată, nu pusă în coadă pentru livrare ulterioară.",
            "bullet2": "O activare este eligibilă când timpul scurs este egal sau mai mare decât pauza.",
            "bullet3": "Marcajele de timp ale pauzei se actualizează după ce destinațiile sunt rezolvate și încercările de notificare se încheie.",
            "example": "Cu o pauză de 60 de secunde, activitatea de la 12:00:20 este suprimată după o alertă de la 12:00:00; activitatea de la 12:01:00 poate fi eligibilă.",
            "body": "Pauza este verificată pe regulă și pe sursa declanșatoare. Într-o regulă de zonă, pauza unui senzor nu suprimă automat un alt senzor din aceeași zonă."
          },
          "comparison": {
            "title": "2. Alertele senzorilor versus alarma principală",
            "bullet1": "Același senzor fizic poate participa în ambele sisteme.",
            "bullet2": "O Alertă de senzor nu suprimă niciodată o declanșare normală a alarmei, când senzorul este eligibil în modul armat.",
            "bullet3": "Adăugarea unui senzor în fiecare mod îl transformă în detecție de intruziune; adăugarea unei reguli de alertă raportează doar activitatea eligibilă.",
            "warning": "Când testezi un senzor care aparține și unei zone active a alarmei, așteaptă-te la ambele rezultate și pregătește-te pentru sirene, escaladări și notificări de alarmă.",
            "body": "Alarma principală protejează zonele active conform modului armat curent și poate intra în Întârzierea la intrare sau în Declanșat. Alertele senzorilor sunt reguli independente, doar cu notificări, cu propriile surse, program, destinații, gravitate și pauză."
          }
        },
        "title": "Ajutor pentru Alertele senzorilor",
        "openAria": "Deschide ajutorul pentru Alertele senzorilor",
        "intro": "Află cum funcționează monitorizarea senzorilor și a zonelor doar prin notificări, fără a schimba starea principală a alarmei.",
        "safetyNote": "Alertele senzorilor pot notifica cât timp alarma este dezarmată, dar nu armează, nu dezarmează, nu pornesc Întârzierea la intrare, nu declanșează sirene și nu rulează reacții de alarmă."
      },
      "sosDuress": {
        "title": "Ajutor pentru SOS / Constrângere",
        "intro": "Înțelege profilurile de urgență, PIN-urile, incidentele, notificările, controalele Smart Alarm Card, sursele hardware și testarea sigură.",
        "openAria": "Deschide ajutorul pentru SOS și Constrângere",
        "safetyNote": "SOS și Constrângerea pot contacta persoane de încredere, pot crea incidente persistente de urgență sau pot declanșa alarma normală. Verifică fiecare comportament și fiecare destinație de livrare înainte ca cineva să se bazeze pe ele.",
        "snapshot": {
          "enabled": "Flux de urgență",
          "incident": "Incidentul curent",
          "targets": "Rute directe",
          "sources": "Surse activate",
          "repeat": "Politica de repetare",
          "escalation": "Escaladare"
        },
        "related": {
          "devices": "Deschide Dispozitivele de notificare",
          "messageEditor": "Deschide Editorul de mesaje",
          "history": "Deschide Istoricul notificărilor",
          "alarmCard": "Deschide setările Cardului de alarmă",
          "esphome": "Deschide ESPHome Manager",
          "users": "Deschide Utilizatorii și credențialele",
          "system": "Deschide setările Sistem",
          "alarmHistory": "Deschide Istoricul alarmei"
        },
        "sections": {
          "overview": {
            "title": "1. Ce este SOS / Constrângere",
            "body": "SOS / Constrângere este fluxul RUBISE doar pentru urgențe. Creează un incident separat și persistent, cu un profil de urgență, un comportament, o sursă, o rută de notificare și un ciclu de viață al incidentului.",
            "body2": "Poate rămâne independent de alarma normală sau poate intra deliberat pe calea normală Declanșat. Comportamentul selectat decide ce efect apare.",
            "bullet1": "Constrângerea este destinată situațiilor de dezarmare forțată, în ascuns.",
            "bullet2": "SOS este destinat situațiilor explicite de panică sau de ajutor imediat.",
            "bullet3": "Un incident activ rămâne verificabil separat, chiar și când alarma normală pare calmă sau își schimbă ulterior starea.",
            "example": "Un buton dedicat de panică poate crea un incident SOS vizibil, în timp ce un PIN de constrângere poate crea un incident în ascuns, în timpul unei dezarmări aparent normale."
          },
          "separation": {
            "title": "2. De ce este separat de alarmă",
            "body": "Starea normală a alarmei răspunde dacă proprietatea este Dezarmată, Se armează, În așteptare, Armată sau Declanșată. Un incident de urgență răspunde dacă cineva a raportat SOS sau Constrângere și dacă salvatorii l-au confirmat sau rezolvat.",
            "bullet1": "Doar incident poate notifica și audita fără a schimba starea alarmei.",
            "bullet2": "Constrângerea silențioasă își poate aplica efectul ascuns cât timp incidentul rămâne activ.",
            "bullet3": "Declanșează alarma creează deliberat atât un incident de urgență, cât și o declanșare normală a alarmei.",
            "warning": "Nu trata o suprafață de alarmă calmă sau Dezarmată ca dovadă că nu există un incident de constrângere."
          },
          "comparison": {
            "title": "3. Constrângere versus SOS",
            "body": "Profilul exprimă sensul activării. Constrângerea prioritizează discreția; SOS prioritizează răspunsul vizibil la urgență. Oricare profil poate fi asociat cu un comportament compatibil, dar asocierea ar trebui să corespundă cazului real de utilizare.",
            "bullet1": "Profil Constrângere: interacțiune forțată, raportare ascunsă, destinatari de încredere, interfață discretă implicit.",
            "bullet2": "Profil SOS: panică explicită, incident vizibil, notificări de urgență, declanșare opțională a alarmei.",
            "bullet3": "Folosește PIN-uri diferite și surse hardware etichetate clar pentru cele două profiluri.",
            "warning": "Nu configura un flux de Constrângere ascuns astfel încât să transmită indicatori vizibili care ar putea pune pe cineva într-un risc mai mare."
          },
          "behaviors": {
            "title": "4. Moduri de comportament",
            "body": "Fiecare activare folosește unul dintre cele patru moduri de comportament gestionate de backend.",
            "bullet1": "Constrângere silențioasă: creează un incident ascuns, trimite notificări către persoanele de încredere și aplică efectul configurat, cu aspect calm.",
            "bullet2": "Panică zgomotoasă: creează un incident de urgență vizibil și poate fi asociat cu sirene sau acțiuni de urgență.",
            "bullet3": "Doar incident: creează un incident și îl notifică, fără a schimba starea normală a alarmei.",
            "bullet4": "Declanșează alarma: creează un incident și intră în fluxul normal de declanșare a alarmei, inclusiv reacțiile și notificările ei.",
            "warning": "Declanșează alarma poate produce atât notificări SOS / Constrângere, cât și notificări obișnuite de Alarmă declanșată. Testează ambele rute."
          },
          "pins": {
            "title": "5. PIN-uri, valori implicite și blocare",
            "body": "Activarea Constrângerii, activarea SOS și controlul incidentelor folosesc setări de PIN separate. Valorile brute ale PIN-urilor nu sunt afișate niciodată de acest ghid, returnate de API-urile de configurare sau incluse în notificări și evenimente.",
            "bullet1": "PIN-ul de Constrângere livrat este 000000. Schimbă-l înainte de utilizarea reală; suportul pentru PIN-ul de Constrângere pornește activat în configurația implicită.",
            "bullet2": "PIN-ul SOS livrat este 111111. Suportul pentru PIN-ul SOS pornește dezactivat.",
            "bullet3": "PIN-ul livrat pentru controlul incidentelor este 222222. Controlul incidentelor pornește dezactivat și nu poate activa SOS.",
            "bullet4": "PIN-urile de urgență implicite cer o confirmare explicită a testării atunci când sunt păstrate.",
            "bullet5": "Activarea de urgență poate fi permisă, conform politicii, în timpul blocării normale a PIN-ului. Accesul pentru controlul incidentelor în timpul blocării este o setare separată și este dezactivată implicit.",
            "bullet6": "Modificările de configurație și ștergerea protejată de administrator urmează în continuare Blocarea configurației și autorizarea din backend.",
            "warning": "Nu reutiliza niciodată un PIN de utilizator obișnuit, de Constrângere, SOS sau de control al incidentelor."
          },
          "lifecycle": {
            "title": "6. Ciclul de viață al incidentului",
            "body": "Un incident trece prin stările Activ, Confirmat și Rezolvat. Aceste stări sunt independente de starea normală a alarmei.",
            "bullet1": "Activ: urgența rămâne nerezolvată, iar repetările sau escaladarea pot continua.",
            "bullet2": "Confirmat: o persoană autorizată înregistrează că a văzut incidentul; incidentul nu este rezolvat.",
            "bullet3": "Rezolvat: incidentul este rezolvat, notificările repetate se opresc, iar cel care l-a rezolvat este înregistrat în siguranță.",
            "bullet4": "Activarea repetată cât timp un incident este activ actualizează incidentul activ, în loc să creeze o stare normală de alarmă fără legătură.",
            "bullet5": "Lista incidentelor recente este o suprafață de verificare; auditul și istoricul alarmei rămân suprafețele durabile de dovezi.",
            "warning": "Confirmat nu înseamnă în siguranță și nu înseamnă automat Rezolvat."
          },
          "notifications": {
            "title": "7. Notificări, repetări și escaladare",
            "body": "SOS / Constrângere folosește motorul normal de notificări, inclusiv limba pe dispozitiv, comportamentul gravității, comportamentul de livrare, dispozitivele directe, grupurile, șabloanele din Editorul de mesaje și Istoricul notificărilor.",
            "bullet1": "Repetarea poate fi dezactivată, poate continua până la confirmare sau poate continua până la rezolvare.",
            "bullet2": "Intervalul implicit de repetare este de cinci minute; validarea la rulare impune un minim de 30 de secunde.",
            "bullet3": "Confirmarea oprește mementourile atunci când acea politică este activată. Rezolvarea oprește întotdeauna repetările incidentului activ.",
            "bullet4": "Escaladarea este opțională și dezactivată implicit. Rulează doar cât timp incidentul rămâne nerezolvat după întârzierea configurată.",
            "bullet5": "Confirmarea oprește escaladarea doar când politica de escaladare spune explicit acest lucru; rezolvarea o oprește.",
            "bullet6": "Istoricul notificărilor înregistrează încercările pe dispozitiv ca Acceptat, Eșuat, Omis, În așteptare sau Întrerupt, fără a pretinde că un om a primit mesajul.",
            "warning": "Alege doar destinatari de încredere. Mesajele de urgență pot dezvălui că a avut loc un incident sau un eveniment de Constrângere ascuns."
          },
          "incidentControl": {
            "title": "8. Confirmare și rezolvare",
            "body": "Controalele din panou și din Smart Alarm Card folosesc indicatori de autorizare din backend. În funcție de politică, o operațiune poate fi disponibilă direct, poate cere un PIN de control al incidentelor sau poate cere un PIN de administrator.",
            "bullet1": "Confirmarea înregistrează că cineva a văzut incidentul și poate opri mementourile, când este configurat.",
            "bullet2": "Rezolvarea închide incidentul, oprește notificările repetate și înregistrează cine l-a rezolvat.",
            "bullet3": "Cere administrator pentru rezolvare este activat implicit.",
            "bullet4": "PIN-ul opțional de control al incidentelor poate fi configurat pentru confirmare, rezolvare sau confirmare urmată de rezolvare.",
            "bullet5": "Introducerea PIN-ului de control al incidentelor funcționează doar cât timp un incident SOS / Constrângere este activ și nu declanșează ea însăși SOS.",
            "warning": "Nu rezolva un incident doar pentru a opri notificările. Confirmă mai întâi că urgența s-a încheiat."
          },
          "sources": {
            "title": "9. Surse de urgență",
            "body": "Înregistrările dedicate de sursă pot identifica un senzor gestionat sau un semnal hardware drept Constrângere sau SOS și pot selecta comportamentul lui. Sursele pot fi alimentate prin RF Bridge, MQTT, Home Assistant, ESPHome acceptate sau prin căile senzorilor gestionați.",
            "bullet1": "Doar urgență exclude sursa din participarea la alarma normală.",
            "bullet2": "Și senzor de alarmă lasă sursa eligibilă și pentru evaluarea normală a modurilor, pe lângă activarea de urgență.",
            "bullet3": "Sursele dezactivate, lipsă, necunoscute sau nevalide nu primesc autoritate de urgență.",
            "bullet4": "O scanare MQTT retained sau o credențială necunoscută este respinsă de propria ei cale de siguranță și nu devine o încercare de PIN de urgență.",
            "warning": "Folosește Doar urgență pentru intrări dedicate de panică sau ascunse, cu excepția cazului în care comportamentul normal de intruziune este necesar în mod intenționat."
          },
          "smartCard": {
            "title": "10. Configurarea Smart Alarm Card",
            "body": "Setările Cardului de alarmă controlează vizibilitatea incidentelor, acțiunile opționale, un buton SOS vizibil, cu apăsare lungă, și gesturile ascunse. Acestea sunt controale de prezentare și de intrare; backendul validează în continuare fiecare cerere.",
            "bullet1": "Incidentele SOS vizibile sunt activate implicit; incidentele de Constrângere discrete sunt ascunse implicit.",
            "bullet2": "Controalele Confirmă și Rezolvă sunt activate implicit, dar apar doar când incidentul și politica din backend le permit.",
            "bullet3": "Butonul SOS vizibil este dezactivat implicit. Când este activat, folosește o apăsare lungă confirmată, cu o valoare implicită de trei secunde.",
            "bullet4": "Acțiunile de urgență ascunse sunt dezactivate implicit și pot folosi o apăsare lungă în colțul stânga-sus, dreapta-sus, stânga-jos sau dreapta-jos, o apăsare lungă pe Dezarmează sau o apăsare lungă pe un buton PIN selectat.",
            "bullet5": "Apăsările lungi ascunse au implicit trei secunde și pot cere un pas de confirmare.",
            "bullet6": "Controalele acționabile protejate prin PIN rămân supuse stării curente a incidentului și autorizării, când sunt folosite ulterior.",
            "warning": "Gesturile ascunse nu înseamnă securitate prin obscuritate. Testează riscul de activare accidentală pe fiecare aspect de telefon și de tabletă."
          },
          "hardware": {
            "title": "11. ESPHome și panouri hardware",
            "body": "Panourile ESPHome gestionate și alte integrări configurate pot trimite o intenție SOS / Constrângere prin fluxul normal de urgență al RUBISE. Panoul furnizează o intenție; RUBISE deține identitatea, autorizarea, comportamentul, crearea incidentului și direcționarea notificărilor.",
            "bullet1": "Nu pune PIN-uri reale, taguri sau secrete de credențiale în YAML generat, topicuri MQTT, jurnale sau etichete de butoane.",
            "bullet2": "Folosește controale distincte și apăsări lungi deliberate pentru operațiunile SOS, Constrângere, confirmare și rezolvare.",
            "bullet3": "Confirmă comportamentul offline, la reconectare, la apăsare dublă și cu serviciul indisponibil, înainte de a te baza pe hardware.",
            "bullet4": "Un indicator hardware de succes trebuie să reflecte rezultatul din backend, nu doar o apăsare locală de buton.",
            "example": "Un buton de panică de perete trimite o intenție SOS. RUBISE creează incidentul și returnează rezultatul acceptat sau respins prin calea panoului gestionat."
          },
          "events": {
            "title": "12. Evenimente Home Assistant",
            "body": "Automatizările avansate pot asculta evenimente sanitizate ale ciclului de viață, fără a primi PIN-uri sau secrete de credențiale.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatizările nu trebuie să presupună că un eveniment a fost verificat de un om. Adaugă condiții explicite, evită buclele și păstrează distincția dintre Confirmat și Rezolvat."
          },
          "uses": {
            "title": "13. Utilizări recomandate",
            "body": "Folosește profilurile de urgență doar pentru situațiile în care un incident persistent și o cale deliberată de răspuns sunt valoroase.",
            "bullet1": "Raportarea ascunsă a dezarmării forțate, cu un PIN de Constrângere unic și destinatari privați de încredere.",
            "bullet2": "Un buton de panică deliberat, care creează un incident SOS vizibil.",
            "bullet3": "Un buton medical sau de asistență, cu Doar incident, atunci când declanșarea normală a alarmei nu este potrivită.",
            "bullet4": "O intrare de urgență care declanșează intenționat sirene și alarma normală prin Declanșează alarma.",
            "bullet5": "Un panou de perete gestionat, cu controale explicite de confirmare și rezolvare pentru salvatorii autorizați."
          },
          "unsafeUses": {
            "title": "14. Utilizări nesigure de evitat",
            "body": "Comportamentul de urgență nu ar trebui atașat unor controale de rutină, zgomotoase sau ambigue.",
            "bullet1": "Nu folosi un PIN implicit ușor de ghicit în afara testării controlate.",
            "bullet2": "Nu trimite notificări de Constrângere ascunse către dispozitive nesigure, partajate sau afișate la vedere.",
            "bullet3": "Nu folosi senzorii obișnuiți de mișcare drept intrări de panică, fără filtrare puternică și un motiv clar.",
            "bullet4": "Nu lăsa o singură atingere accidentală să creeze o urgență; folosește apăsări lungi deliberate sau hardware protejat.",
            "bullet5": "Nu presupune că confirmarea elimină pericolul sau că acceptarea notificării dovedește că o persoană a văzut-o.",
            "bullet6": "Nu crea automatizări Home Assistant care rezolvă automat incidentele, fără un proces de siguranță verificat."
          },
          "setup": {
            "title": "15. Tutorial complet de configurare",
            "body": "Construiește fluxul de urgență dinspre livrarea notificărilor spre interior, apoi testează fiecare strat, cât timp toți cei afectați știu că este un test.",
            "bullet1": "Adaugă și testează Dispozitivele de notificare de încredere, grupurile, limba și comportamentul de livrare.",
            "bullet2": "Activează SOS / Constrângere și alege comportamente implicite separate pentru Constrângere și SOS.",
            "bullet3": "Schimbă fiecare PIN de urgență pe care plănuiești să-l folosești; lasă dezactivate tipurile de PIN nefolosite.",
            "bullet4": "Alege politicile de oprire a repetării și a escaladării și verifică destinațiile lor.",
            "bullet5": "Configurează deliberat controlul incidentelor și politica de rezolvare de către administrator.",
            "bullet6": "Adaugă surse dedicate de urgență și decide între Doar urgență și Și senzor de alarmă.",
            "bullet7": "Configurează vizibilitatea Smart Alarm Card, controalele, apăsările lungi și gesturile ascunse, dacă este nevoie.",
            "bullet8": "Configurează și validează intențiile ESPHome sau hardware, fără a încorpora secrete.",
            "bullet9": "Trimite teste de livrare, apoi creează, confirmă și rezolvă un incident de test marcat.",
            "bullet10": "Verifică Istoricul notificărilor, Istoricul alarmei și Jurnalul de audit al configurației, înainte de a declara fluxul gata.",
            "warning": "Anunță fiecare destinatar înainte de teste. Panica zgomotoasă și Declanșează alarma pot activa reacții reale ale locuinței."
          },
          "testing": {
            "title": "16. Tutorial de testare sigură",
            "body": "Începe cu notificările și cu Doar incident, înainte de a testa panica vizibilă sau o declanșare normală a alarmei.",
            "bullet1": "Confirmă că alarma este Dezarmată și că ai la îndemână o credențială fiabilă de administrator.",
            "bullet2": "Folosește testul de livrare din panou și verifică fiecare dispozitiv vizat în Istoricul notificărilor.",
            "bullet3": "Creează un test Doar incident, verifică starea Activ, confirmă-l, verifică starea Confirmat, apoi rezolvă-l.",
            "bullet4": "Testează repetarea până la confirmare și repetarea până la rezolvare cu un interval scurt și sigur, apoi restabilește intervalul dorit.",
            "bullet5": "Testează o singură sursă hardware sau de card odată și verifică profilul, comportamentul, eticheta sursei și vizibilitatea incidentului.",
            "bullet6": "Abia apoi testează Constrângerea silențioasă, Panica zgomotoasă sau Declanșează alarma, cu sirenele și reacțiile sub control.",
            "warning": "Nu efectua niciodată un test de Constrângere sau de panică neanunțat. Destinatarii de urgență pot reacționa ca și cum incidentul ar fi real."
          },
          "edgeCases": {
            "title": "17. Cazuri limită",
            "body": "Gestionarea urgențelor rămâne conservatoare atunci când configurația, identitatea, starea sau livrarea sunt incomplete.",
            "bullet1": "Confirmarea poate opri mementourile, dar lasă incidentul nerezolvat.",
            "bullet2": "Escaladarea poate continua după confirmare, dacă opțiunea ei de oprire la confirmare nu este activată.",
            "bullet3": "Eșecul unui serviciu de notificare nu șterge și nu rezolvă incidentul.",
            "bullet4": "Declanșează alarma poate genera atât fluxul de notificări de urgență, cât și cel normal de Alarmă declanșată.",
            "bullet5": "Incidentele de Constrângere discrete sunt ascunse de card, dacă nu sunt activate explicit, dar rămân active în backend.",
            "bullet6": "Un PIN de control al incidentelor dezactivat nu poate confirma sau rezolva de la tastatura normală.",
            "bullet7": "Accesul pentru controlul incidentelor în timpul blocării normale este refuzat, dacă nu este activat separat.",
            "bullet8": "Ștergerea intrărilor recente din interfață nu șterge dovezile din audit sau din istoricul alarmei.",
            "bullet9": "Activarea dublă sau repetată actualizează contextul de urgență activ, în loc să autorizeze acțiuni fără legătură.",
            "bullet10": "Blocarea configurației protejează modificările setărilor, dar nu înlocuiește autorizarea de urgență la rulare."
          },
          "troubleshooting": {
            "title": "18. Depanare",
            "body": "Urmărește fluxul în ordine: activarea globală, sursa sau PIN-ul, comportamentul selectat, incidentul activ, rezolvarea destinațiilor, livrarea pe dispozitiv și autorizarea controlului incidentelor.",
            "bullet1": "Niciun incident: confirmă că SOS / Constrângere, PIN-ul sau sursa și profilul lor sunt activate.",
            "bullet2": "Incident, dar niciun mesaj pe telefon: inspectează destinațiile configurate, Dispozitivele de notificare și Istoricul notificărilor.",
            "bullet3": "Constrângerea nu apare pe card: incidentele discrete sunt ascunse implicit; verifică în siguranță setarea de afișare a cardului.",
            "bullet4": "Confirmă sau Rezolvă lipsește: inspectează vizibilitatea pe card, plus politica can_acknowledge și can_clear din backend.",
            "bullet5": "S-a cerut PIN-ul de administrator: rezolvarea este protejată implicit de administrator.",
            "bullet6": "Repetarea continuă după confirmare: repetarea poate fi configurată până la rezolvare sau oprirea la confirmare poate fi dezactivată.",
            "bullet7": "Evenimentul de escaladare lipsește: verifică dacă escaladarea este activată, dacă întârzierea a trecut, dacă incidentul a rămas nerezolvat și dacă emiterea evenimentelor este activată.",
            "bullet8": "Apăsare hardware respinsă: inspectează rezultatul panoului gestionat și jurnalele din backend; nu te baza doar pe un LED local."
          },
          "security": {
            "title": "19. Limite de securitate și confidențialitate",
            "body": "RUBISE păstrează autorizarea de urgență și starea incidentelor în backend. Acest ghid și rezumatul lui live sunt doar pentru citire și nu afișează niciodată PIN-urile configurate, tagurile brute, aliasurile credențialelor, token-urile de acțiune sau credențialele de notificare.",
            "bullet1": "PIN-urile sunt verificate prin căi protejate din backend și nu sunt returnate către panou.",
            "bullet2": "Notificările și evenimentele conțin context sanitizat, nu credențiale brute.",
            "bullet3": "Înregistrările de incident și de audit identifică actori și surse sigure, când sunt disponibile, fără a expune secrete.",
            "bullet4": "Doar utilizatorii de configurare autorizați ar trebui să acceseze setările de urgență, detaliile live ale incidentelor și destinațiile de livrare.",
            "bullet5": "Verifică rezultatele backup-ului, ale diagnosticării, MQTT, ESPHome și ale automatizărilor, înainte de a le partaja în afara gospodăriei.",
            "warning": "SOS / Constrângere este un ajutor local de siguranță, nu un serviciu de urgență monitorizat. Confirmă cum vei contacta ajutorul real în zona ta."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Deschide Modurile",
          "sensors": "Deschide Senzorii",
          "alarmHistory": "Deschide Istoricul alarmei",
          "alarmScheduler": "Deschide Planificatorul alarmei",
          "alarmReactions": "Deschide Reacțiile de alarmă",
          "actionSchedules": "Deschide Programele de acțiuni",
          "smartArm": "Deschide Declanșatorii Smart Arm",
          "vacationSchedules": "Deschide Programele de vacanță",
          "notificationHistory": "Deschide Istoricul notificărilor",
          "phoneDeparture": "Deschide configurarea Plecării telefonului",
          "tags": "Deschideți Etichete"
        },
        "title": "Ajutor pentru Rețete",
        "snapshot": {
          "current": "Vizualizarea curentă",
          "reactions": "Reacții activate",
          "alarmSchedules": "Programe de alarmă activate",
          "smartArm": "Reguli Smart Arm activate",
          "actionSchedules": "Programe de acțiuni activate",
          "vacationSchedules": "Programe de vacanță activate"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Cazuri limită",
            "bullet3": "Repornirile nu reiau apelurile temporale ratate.",
            "bullet1": "Entitățile șterse sau indisponibile blochează sau eșuează acțiunea, în loc să fie ghicite.",
            "bullet2": "Programele suprapuse pot rula ambele, dacă limitele lor de mod sau orele nu o împiedică.",
            "bullet5": "Apelurile duplicate sunt protejate acolo unde este posibil, dar rețetele independente rămân independente.",
            "body": "Verificările de rulare sunt intenționat conservatoare când configurația sau starea Home Assistant se schimbă neașteptat.",
            "bullet4": "Protecția globală la armare respinge orice cerere de armare, dacă starea curentă a alarmei nu este Dezarmată."
          },
          "overview": {
            "title": "1. Ce fac Rețetele",
            "bullet3": "Reacțiile de alarmă rulează acțiuni când apar stările selectate din ciclul de viață al alarmei.",
            "bullet1": "Planificatorul alarmei cere o acțiune de armare sau, opțional, de dezarmare la o oră configurată.",
            "bullet4": "Programele de acțiuni și de vacanță rulează acțiuni Home Assistant înregistrate sau evenimente sigure de compatibilitate.",
            "bullet2": "Declanșatorii Smart Arm cer armarea după ce un senzor sau o regulă de prezență trece de măsurile ei de siguranță.",
            "body": "Rețetele oferă o orchestrare uzuală axată pe alarmă, fără a cere o automatizare Home Assistant separată pentru fiecare rutină."
          },
          "alarmScheduler": {
            "title": "5. Planificator alarmă",
            "warning": "Testarea unei intrări din Planificatorul alarmei poate arma sau dezarma alarma reală.",
            "bullet2": "Dezarmarea programată este activată în mod deliberat, doar la cerere, deoarece reduce securitatea.",
            "bullet3": "Disponibilitatea normală a modurilor, verificările senzorilor, autorizarea și protecțiile stării curente se aplică în continuare.",
            "bullet1": "Numele, starea de activare, acțiunea, ora, zilele săptămânii, politica PIN, pauza și acțiunile opționale la succes definesc fiecare intrare.",
            "body": "Planificatorul alarmei trimite o cerere de Armare Acasă, Plecat, Noapte, Vacanță, Ocolire personalizată sau o Dezarmare permisă explicit, prin fluxul normal al alarmei."
          },
          "alarmReactions": {
            "title": "8. Reacții de alarmă",
            "bullet2": "Acțiunile rulează în ordine, prin executorul comun de acțiuni.",
            "bullet1": "Eticheta explică rutina; chip-urile de stare selectate definesc când rulează.",
            "warning": "Previne buclele când o acțiune a unei reacții poate produce un alt eveniment selectat din ciclul de viață.",
            "bullet3": "O reacție nu modifică direct starea alarmei, decât dacă acțiunea ei configurată apelează explicit un serviciu de alarmă.",
            "body": "Reacțiile de alarmă rulează lista lor de acțiuni când alarma intră într-una dintre stările selectate din ciclul de viață, inclusiv armată, dezarmată, declanșată, în așteptare sau stările SOS configurate."
          },
          "actionSchedules": {
            "title": "9. Programe de acțiuni",
            "bullet2": "Acțiunile de încheiere peste noapte rulează în ziua următoare.",
            "warning": "Testează execută acțiunile configurate asupra țintelor reale din Home Assistant.",
            "bullet3": "Rulează doar acțiunile de încheiere configurate; RUBISE nu deduce cum să inverseze fiecare apel de serviciu.",
            "bullet1": "Numele, starea de activare, zilele săptămânii, ora de început și de sfârșit și limita opțională de mod al alarmei controlează eligibilitatea.",
            "body": "Programele de acțiuni rulează o listă de acțiuni de pornire la o oră fixă și pot rula acțiuni de încheiere la sfârșitul unui interval de timp."
          },
          "troubleshooting": {
            "title": "17. Depanare",
            "bullet5": "Acțiune duplicată: caută Rețete și automatizări Home Assistant care se suprapun.",
            "bullet1": "Nicio rulare următoare: verifică starea de activare, zilele săptămânii, ora și starea planificatorului.",
            "bullet4": "Oră locală greșită: verifică fusul orar al Home Assistant și setarea de afișare a ceasului din panou.",
            "bullet3": "Acțiune eșuată: confirmă că ținta încă există și că datele serviciului sau ale evenimentului sunt valide.",
            "bullet2": "Armare blocată: verifică starea curentă a alarmei, disponibilitatea modului, politica PIN, senzorii și condițiile.",
            "body": "Când o rețetă nu rulează, urmărește, în această ordine, activarea ei salvată, programul sau declanșatorul, măsurile de siguranță de la rulare, rezolvarea țintei și ultimul rezultat."
          },
          "scheduleConcepts": {
            "title": "4. Concepte de program",
            "bullet3": "Limitele de mod sunt verificate în momentul execuției.",
            "bullet1": "Setările de activare și de zile ale săptămânii trebuie ambele să permită o rulare.",
            "warning": "Verifică fusul orar al Home Assistant înainte de a te baza pe programe nesupravegheate.",
            "bullet4": "Rulările ratate în timpul unei reporniri sau al unei pene nu sunt reluate automat.",
            "bullet2": "Un interval peste noapte începe în ziua selectată și se termină în dimineața următoare.",
            "body": "Programele folosesc ora locală din Home Assistant. Orele stocate rămân în format de 24 de ore, chiar și când panoul afișează un ceas de 12 ore."
          },
          "vacationSchedules": {
            "title": "10. Programe de vacanță",
            "bullet3": "Acțiunile de pornire și de încheiere rămân explicite, inclusiv în ferestrele peste noapte.",
            "warning": "Dezactivează sau șterge Pornirea manuală după ce o suprascriere temporară nu mai este necesară.",
            "bullet2": "Se poate cere doar modul Vacanță, când rutina nu trebuie să ruleze în alte moduri ale alarmei.",
            "bullet1": "Pornire manuală este o suprascriere deliberată și este separată de fereastra de program calculată.",
            "body": "Programele de vacanță oferă ferestre recurente, asemănătoare datelor, pentru rutine care trebuie să ruleze doar în zilele și la orele selectate."
          },
          "examples": {
            "title": "13. Exemple practice",
            "bullet1": "Armează Plecat în fiecare seară din zilele lucrătoare, cu o intrare în Planificatorul alarmei.",
            "bullet2": "Cere Armare Plecat după ce se închide un senzor stabil de ieșire finală, folosind Smart Arm.",
            "bullet4": "Rulează o scenă de iluminat la ore fixe, asemănătoare apusului, folosind un Program de acțiuni.",
            "bullet3": "Aprinde luminile selectate când alarma devine Declanșată, folosind o Reacție de alarmă.",
            "bullet5": "Folosește un Program de vacanță pentru rutine care dau impresia de locuință ocupată, cât timp modul Vacanță este activ.",
            "body": "Începe cu o singură rutină îngustă, verifică-o și abia apoi adaugă mai multe condiții sau destinatari."
          },
          "statusResults": {
            "title": "12. Stări și rezultate",
            "bullet1": "Dezactivat înseamnă că regula salvată rămâne disponibilă, dar nu poate rula.",
            "bullet2": "Blocat sau omis explică de ce nu s-a aplicat nicio acțiune cerută.",
            "bullet4": "Folosește Istoricul alarmei și al notificărilor pentru dovezi legate de ciclul de viață și de livrare.",
            "bullet3": "Un rezultat de succes al unei acțiuni înseamnă că fluxul configurat a acceptat cererea; inspectează starea țintei în Home Assistant pentru condiția ei finală.",
            "body": "Rândurile Rețetelor afișează activarea salvată și date de rulare precum următoarea rulare, ultima rulare, ultimul rezultat, întârzierea în așteptare, gata, blocat, omis sau dezactivat."
          },
          "safeTesting": {
            "title": "16. Flux de testare sigură",
            "bullet2": "Folosește testele de probă, unde sunt disponibile, și citește fiecare blocaj.",
            "bullet1": "Păstrează rețeta dezactivată cât timp verifici câmpurile și țintele.",
            "bullet4": "Verifică temporizarea peste noapte, fusul orar, limitele de mod și comportamentul la repornire.",
            "bullet5": "Activează rețeta finală doar după ce rezultatul și istoricul ei sunt de înțeles.",
            "bullet3": "Pentru testele cu acțiuni reale, alege o țintă inofensivă și urmărește starea și jurnalele Home Assistant.",
            "body": "Testează rutinele noi într-o fereastră controlată, cu o singură țintă observabilă, înainte de a activa execuția nesupravegheată."
          },
          "actions": {
            "title": "3. Tipuri de acțiuni și siguranță",
            "bullet1": "Preferă țintele înregistrate, deoarece RUBISE le poate valida și descrie clar.",
            "bullet2": "ID-urile manuale de entități sunt pentru țintele care nu sunt listate și trebuie să corespundă exact cu Home Assistant.",
            "warning": "Un test manual al unei acțiuni poate comuta un dispozitiv real, rula un script sau emite un eveniment real.",
            "bullet3": "Datele evenimentului personalizat trebuie să fie JSON valid și să nu conțină PIN-uri, token-uri sau credențiale.",
            "body": "Acțiunile Rețetelor pot controla o țintă Home Assistant înregistrată, pot apela un serviciu acceptat, pot activa o scenă sau un script ori pot emite un eveniment personalizat."
          },
          "phoneDeparture": {
            "title": "7. Armarea la plecarea telefonului",
            "bullet3": "Harta live este doar de diagnosticare și nu decide niciodată dacă alarma poate arma.",
            "bullet2": "Direcționarea notificărilor, prospețimea datelor, pregătirea zonei Acasă și condițiile Nu arma trebuie să fie îndeplinite.",
            "warning": "Reîmprospătarea locației din aplicația Companion se face în limita posibilităților. Datele de prezență vechi sau indisponibile blochează în siguranță.",
            "body": "Profilurile Plecării telefonului folosesc starea persoanei Home Assistant sau a device-tracker-ului drept autoritate pentru tranzițiile Acasă și Plecat.",
            "bullet1": "Profilurile pot monitoriza, trimite o solicitare de Armare rapidă sau cere armarea automată după o perioadă de grație.",
            "bullet4": "Plecarea telefonului nu dezarmează niciodată și nu poate schimba o alarmă care este deja armată, în așteptare, se armează, declanșată, necunoscută sau indisponibilă."
          },
          "haAutomations": {
            "title": "2. Rețete și automatizări Home Assistant",
            "bullet1": "Folosește Rețetele când câmpurile vizibile descriu întreaga rutină.",
            "warning": "Evită rularea aceleiași rutine în ambele sisteme, cu excepția cazului în care execuția dublă este intenționată.",
            "body": "Rețetele sunt scurtături întreținute pentru rutinele uzuale ale alarmei. Nu înlocuiesc automatizările Home Assistant.",
            "bullet2": "Folosește automatizările Home Assistant pentru ramificări complexe, șabloane, praguri numerice, reîncercări, lanțuri lungi de acțiuni sau integrări nereprezentate aici."
          },
          "tests": {
            "title": "11. Comportamentul testelor și al rulărilor manuale",
            "body": "Testează nu înseamnă același lucru în fiecare zonă a Rețetelor.",
            "bullet2": "Testarea Planificatorului alarmei urmează fluxul normal al alarmei și poate schimba starea alarmei.",
            "bullet3": "Testele pentru Reacții de alarmă, Programe de acțiuni și Programe de vacanță execută acțiuni reale configurate.",
            "bullet1": "Testarea regulilor Smart Arm și pregătirea sau simularea Plecării telefonului sunt rulări de probă și nu armează.",
            "warning": "Înainte de testare, identifică fiecare țintă și asigură-te că sirenele, încuietorile, ușile, iluminatul și membrii gospodăriei sunt pregătiți."
          },
          "limits": {
            "title": "18. Limite și îndrumări avansate",
            "bullet2": "Nu reiau programele ratate după o perioadă de nefuncționare.",
            "bullet4": "Mută logica avansată în automatizări Home Assistant și păstrează un singur responsabil clar pentru fiecare rutină.",
            "body": "Rețetele favorizează rutine vizibile și previzibile, în locul unui limbaj de automatizare cu scop general.",
            "bullet1": "Nu oferă șabloane arbitrare, bucle, grafuri de ramificare sau reîncercări garantate.",
            "bullet3": "Nu deduc proprietatea, nu inversează acțiuni și nu ocolesc autorizarea alarmei și verificările de siguranță."
          },
          "connections": {
            "title": "14. Legături cu restul RUBISE",
            "bullet1": "Etichetele și disponibilitatea modurilor provin din Moduri.",
            "bullet2": "Sursele Smart Arm provin din Senzorii gestionați și din starea lor curentă.",
            "bullet3": "Rezultatele și solicitările Plecării telefonului folosesc dispozitivele și grupurile de notificare configurate.",
            "bullet4": "Istoricul alarmei explică tranzițiile de stare; Istoricul notificărilor explică încercările de trimitere și confirmările de primire.",
            "body": "Rețetele refolosesc Modurile, Senzorii, Utilizatorii, Notificările, țintele de acțiuni, istoricul și fluxul canonic al alarmei existente."
          },
          "smartArm": {
            "bullet2": "Smart Arm doar armează și nu dezarmează niciodată.",
            "bullet1": "Șabloanele sunt puncte de plecare; verifică fiecare câmp generat.",
            "bullet3": "O întârziere în așteptare este anulată când regula nu se mai califică.",
            "warning": "Folosește surse stabile și intenționate, nu senzori care comută frecvent sau se activează accidental.",
            "bullet4": "Evaluatorul de test este o rulare de probă și raportează dacă regula ar cere armarea.",
            "body": "Smart Arm observă un senzor gestionat configurat și poate cere un singur mod de armare după ce trec declanșatorul, întârzierea, programul, politica PIN, condițiile și pauza lui.",
            "title": "6. Declanșatori Smart Arm"
          },
          "tags": {
            "title": "19. Etichete",
            "body": "O etichetă este un autocolant sau un cod tipărit care armează, dezarmează sau rulează acțiuni când cineva îl scanează cu un telefon sau un panou de alarmă.",
            "bullet1": "O etichetă nu dovedește niciodată cine a scanat-o. Pentru armare și dezarmare este nevoie în continuare de un PIN, de o etichetă personală sau de telefonul persoanei.",
            "bullet2": "Alegeți pentru fiecare etichetă dacă oricine îi poate rula acțiunile pe un panou de alarmă sau dacă panoul întreabă mai întâi cine este.",
            "bullet3": "Dacă alarma refuză cererea, nici celelalte acțiuni ale etichetei nu rulează.",
            "bullet4": "Dacă pierdeți o etichetă, înlocuiți-o aici. Autocolantul sau codul tipărit vechi nu mai funcționează după ce salvați.",
            "warning": "Oricine vede un cod tipărit îl poate copia. Pentru încuietori, uși de garaj și porți, lăsați panoul să întrebe cine este."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Planificator alarmă",
          "reactions": "Reacții de alarmă",
          "action_schedules": "Programe de acțiuni",
          "vacation_schedules": "Programe de vacanță",
          "smart_arm": "Declanșatori Smart Arm",
          "tags": "Etichete"
        },
        "openAria": "Deschide ajutorul pentru Rețete",
        "intro": "Înțelege programele și acțiunile RUBISE axate pe alarmă, alege instrumentul potrivit și testează modificările fără surprize.",
        "safetyNote": "Unele teste ale Rețetelor execută acțiuni reale, iar testele Planificatorului de alarmă pot schimba starea alarmei. Citește secțiunea despre teste înainte de a folosi Testează."
      },
      "devices": {
        "related": {
          "mqtt": "Deschide Managerul MQTT",
          "rfBridge": "Deschide RF Bridge",
          "sensors": "Deschide Senzorii",
          "recipes": "Deschide Rețetele",
          "esphome": "Deschide ESPHome Manager",
          "alarmSensors": "Deschide Senzorii de alarmă",
          "alarmActions": "Deschide Acțiunile de alarmă",
          "sensorAlerts": "Deschide Alertele senzorilor",
          "notifications": "Deschide Notificările",
          "notificationDevices": "Deschide Dispozitivele de notificare",
          "eventSources": "Deschide Sursele de evenimente"
        },
        "title": "Ajutor pentru dispozitive",
        "snapshotTabs": {
          "inputs": "Senzori de alarmă",
          "outputs": "Acțiuni de alarmă",
          "events": "Surse de evenimente",
          "mobile": "Dispozitive de notificare"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Cazuri limită",
            "bullet3": "Sursă duplicat: două asocieri pentru același senzor fizic pot crea activitate repetată.",
            "bullet5": "Schimbarea schemei unui eveniment personalizat: actualizează mapările câmpurilor și retestează înainte de a activa consecințe de alarmă.",
            "warning": "Ștergerea unei entități Home Assistant nu elimină automat fiecare referință RUBISE la senzorul ei gestionat sau la destinația ei de acțiune.",
            "bullet4": "Entitate restaurată: verifică proprietatea sursei înainte de reconectare, ca o oglindă internă să nu fie confundată cu o sursă externă.",
            "bullet2": "Dispozitiv eliminat: dezactivează sau șterge înregistrarea lui RUBISE gestionată, după ce confirmi că nicio Rețetă, zonă sau regulă nu îl mai referă.",
            "bullet1": "Entitate redenumită: actualizează sau recreează asocierea; vechiul ID de entitate nu devine automat cel nou în fiecare înregistrare salvată.",
            "body": "Registrele de entități și integrările fizice se schimbă în timp. RUBISE păstrează configurația salvată, deci referințele învechite cer o verificare deliberată."
          },
          "alarmSensors": {
            "title": "4. Senzori de alarmă",
            "bullet1": "Creează un senzor nou oferă entității un nou ID de senzor gestionat și un nume afișat.",
            "bullet3": "Alege tipul senzorului după comportamentul fizic, nu doar după numele entității.",
            "bullet5": "După conectare, verifică în Senzori starea activat, asocierile și proprietatea sursei.",
            "bullet4": "Folosește doar pentru alertă când activitatea trebuie să susțină Alertele senzorilor, fără a declanșa alarma armată.",
            "example": "Pentru binary_sensor.front_door, creează un senzor Ușă, atribuie-l zonei Intrare și testează tranzițiile de la închis la deschis cât timp este dezarmat.",
            "bullet2": "Leagă de un senzor existent atașează entitatea unei înregistrări gestionate care reprezintă deja aceeași sursă fizică.",
            "warning": "Nu conecta același contact fizic prin mai multe surse live, decât dacă evenimentele duplicat sunt tratate intenționat.",
            "body": "Conectarea unui binary_sensor extern creează sau leagă un senzor RUBISE gestionat, cu o asociere ha_entity_state. Asocierea convertește schimbările de stare din Home Assistant în activitate normalizată pentru zone, moduri, istoric și Alertele senzorilor."
          },
          "alarmActions": {
            "title": "5. Acțiuni de alarmă",
            "bullet1": "Luminile și comutatoarele acceptă de obicei pornire, oprire și comutare.",
            "bullet4": "Acțiunile de deblocare și de sirenă sunt marcate ca riscante și pot cere confirmare.",
            "bullet3": "Sirenele pot expune ton, durată și volum; activarea uneia este un test real, cu impact mare.",
            "example": "Înregistrează o lumină din hol, apoi folosește o Reacție de alarmă din Rețete pentru a o porni doar când apare Declanșată.",
            "warning": "Acțiunea Testează poate apela serviciul real Home Assistant. Avertizează ocupanții și alege o stare inofensivă înainte de testare.",
            "bullet5": "O alternativă prin serviciu manual este avansată, poate să nu fie testabilă și trebuie să folosească un domeniu, un serviciu și un ID de entitate exacte.",
            "bullet2": "Scripturile rulează, scenele se activează, butoanele se apasă, încuietorile se blochează sau se deblochează, iar acoperitoarele se deschid, se închid sau se opresc, când este acceptat.",
            "body": "Acțiunile de alarmă înregistrează destinații pe care Rețetele le pot controla după evenimente de alarmă sau programe. Detectarea capabilităților limitează fiecare destinație la acțiunile acceptate de domeniul ei Home Assistant și de indicatorii de funcții."
          },
          "eventSources": {
            "title": "6. Surse de evenimente",
            "example": "Mapează event.doorbell la un senzor gestionat Sonerie și acceptă doar tipul de eveniment press.",
            "bullet1": "Leagă fiecare sursă de un senzor gestionat existent sau creează un senzor țintă cu nume clar.",
            "bullet4": "Mapările pentru inactiv pot crea un eveniment normalizat inactiv separat, când sursa furnizează unul.",
            "bullet3": "Pentru evenimentele de pe magistrală, ID-ul senzorului mapat este obligatoriu; destinațiile lipsă sau necunoscute sunt ignorate în siguranță.",
            "bullet2": "Pentru entitățile de eveniment, selectează tipurile de eveniment acceptate când doar unele apăsări sau gesturi trebuie să conteze.",
            "warning": "Structurile payload-urilor de eveniment aparțin integrării sursă și se pot schimba. Testează după actualizarea acelei integrări.",
            "body2": "O sursă externă manuală de evenimente ascultă un singur nume exact de eveniment de pe magistrala Home Assistant și mapează câmpurile selectate ale payload-ului în ID senzor, nume, tip, stare și marcaj de timp.",
            "body": "O entitate de eveniment Home Assistant reprezintă o apariție unică, precum o apăsare de buton sau un eveniment de sonerie. RUBISE detectează schimbarea marcajului ei de timp și poate filtra opțional atributul event_type, înainte de a crea activitate normalizată a senzorilor."
          },
          "troubleshooting": {
            "title": "15. Depanare",
            "bullet7": "Vizualizare învechită: inspectează starea sincronizării și rezolvă orice modificare nesalvată sau conflict vizibil.",
            "bullet3": "Intrare inactivă: confirmă că entitatea își schimbă starea și că senzorul gestionat și asocierea sunt activate.",
            "bullet2": "Grup de sursă greșit: inspectează originea și asocierea senzorului gestionat în Senzori sau în managerul sursei lui.",
            "bullet5": "Eveniment ignorat: confirmă numele exact al evenimentului, filtrul de tip de eveniment, maparea ID-ului senzorului și câmpurile payload-ului.",
            "bullet4": "Acțiune indisponibilă: inspectează registrul de capabilități, indicatorii de funcții, disponibilitatea entității și serviciul exact.",
            "body": "Urmărește lanțul de la integrarea care deține entitatea la starea Home Assistant, descoperirea RUBISE, asocierea salvată, politică și acțiunea finală.",
            "bullet1": "Entitate lipsă: reîmprospătează, confirmă că există în Home Assistant și verifică dacă domeniul ei este acceptat de vizualizarea de descoperire relevantă.",
            "bullet6": "Notificare lipsă: testează dispozitivul final în Notificări și inspectează Istoricul notificărilor pentru Acceptat, Eșuat sau Omis."
          },
          "overview": {
            "title": "1. Ce face Dispozitive",
            "bullet2": "Acțiunile de alarmă înregistrează entități Home Assistant controlabile pentru Rețete.",
            "bullet1": "Senzorii de alarmă conectează intrările de activitate la fluxul senzorilor gestionați.",
            "bullet3": "Sursele de evenimente traduc evenimentele unice din Home Assistant în activitate gestionată a senzorilor.",
            "bullet4": "Dispozitivele de notificare înregistrează servicii notify mobile, servicii notify manuale sau destinații personalizate de evenimente Home Assistant.",
            "example": "Un contact de ușă poate fi descoperit aici, conectat ca Senzor de alarmă, atribuit unei zone și apoi evaluat de modurile de armare activate.",
            "body": "Dispozitive descoperă entitățile compatibile deja prezente în Home Assistant și te ajută să le conectezi la RUBISE. Nu înlocuiește integrarea care deține dispozitivul fizic.",
            "body2": "După configurarea inițială, gestionează înregistrările senzorilor de alarmă în Senzori, acțiunile în Rețete, direcționarea notificărilor în Notificări și hardware-ul specific sursei în Managerul MQTT, RF Bridge sau ESPHome Manager."
          },
          "notificationDevices": {
            "title": "7. Dispozitive de notificare",
            "bullet3": "Destinațiile entitate notify apelează o entitate notify.* descoperită prin calea acceptată a acțiunii notify. Sunt utile pentru integrările care expun entități în loc de servicii individuale.",
            "bullet5": "Ieșirile de evenimente declanșează un eveniment Home Assistant configurat, cu un plic limitat și versionat, pentru automatizări și punți externe; nu sunt dispozitive push.",
            "warning": "Faptul că Home Assistant acceptă un apel al serviciului notify nu dovedește că un telefon a afișat sau că o persoană a citit mesajul. Pentru alte tipuri de destinații, acceptarea confirmă la fel doar că Home Assistant a acceptat cererea de serviciu, de acțiune sau de eveniment.",
            "bullet1": "Destinațiile Mobile App folosesc servicii notify.mobile_app_* și pot accepta acțiuni, comportament de livrare pe platformă și evenimente de confirmare Companion.",
            "bullet4": "Destinațiile cu serviciu notify legacy păstrează compatibilitatea cu serviciile notify instalate care nu pot fi reprezentate ca entitate notify.",
            "bullet2": "Destinațiile de push în browser HTML5 folosesc serviciul notify HTML5 din Home Assistant. Starea browserului și a permisiunilor afectează livrarea; confirmările doar Companion și acțiunile mobile sunt indisponibile.",
            "example": "Descoperă aici un telefon Companion, o destinație browser HTML5 sau o entitate notify; configurează și testează destinația, apoi deschide Notificările doar când ai nevoie de grupuri, rute de evenimente, șabloane sau Istoric.",
            "body": "Dispozitivele de notificare înregistrează destinații de livrare folosind un singur model RUBISE partajat. Destinațiile acceptate includ serviciile Mobile App din Companion App, push în browser HTML5, entități notify, servicii notify legacy și Ieșiri de evenimente Home Assistant. Înregistrarea nu adaugă automat o destinație în fiecare regulă de notificare.",
            "bullet8": "Folosește fluxul Testează al destinației și inspectează transportul, politica efectivă și rezultatul confirmării, înainte de a te baza pe direcționarea alarmei, SOS sau a Alertelor senzorilor.",
            "bullet7": "Configurează fiecare destinație aici: activarea, limba, comportamentul implicit și pe gravitate, suprascrierea volumului, confirmările, escaladarea și diagnosticarea platformei folosesc toate configurația canonică din Notificări.",
            "bullet6": "Descoperirea automată înregistrează metadatele de proprietate din Home Assistant și evită îmbinarea tăcută a destinațiilor care doar întâmplător au nume asemănătoare.",
            "body2": "Fiecare destinație declară capabilități. RUBISE păstrează consecvente direcționarea, limba, șabloanele, grupurile și Istoricul, activând doar funcțiile pe care transportul selectat le poate accepta în siguranță.",
            "bullet12": "Grupurile, direcționarea evenimentelor, șabloanele, proprietatea politicii de escaladare și istoricul livrărilor rămân în Notificări. Această pagină editează înregistrarea destinației, fără a duplica acele stocări.",
            "bullet10": "Destinațiile browser HTML5 includ reparare, reverificare, reîncărcarea integrării, testare și îndrumări explicite de înlocuire. Acceptarea serviciului nu este dovada că browserul a afișat notificarea.",
            "bullet9": "Pentru un dispozitiv Companion personal, atribuie un singur utilizator RUBISE și verifică aprobarea sigură, PIN-ul ca alternativă, politica implicită a acțiunilor protejate, suprascrierile pe acțiune și pregătirea. Dispozitivele partajate sau doar pentru notificări nu pot reprezenta un utilizator.",
            "bullet11": "Eliminarea din RUBISE este reversibilă și suprimă redescoperirea. Restaurarea returnează destinația dezactivată; activează-o deliberat după ce verifici rutele recuperate. Ștergerea definitivă păstrează regulile de suprimare ale ciclului de viață documentate de RUBISE."
          },
          "examples": {
            "title": "12. Exemple uzuale de configurare",
            "bullet4": "Lumină de alarmă: înregistrează o lumină și adaugă o reacție Declanșată în Rețete.",
            "bullet1": "Contact de ușă: conectează binary_sensor.entry_door, alege Ușă, atribuie Intrare și configurează o întârziere la intrare.",
            "bullet5": "Eveniment de sonerie: mapează o entitate de eveniment la o sursă gestionată și folosește un flux doar cu notificări.",
            "body": "Începe cu o singură intrare și o singură ieșire inofensivă, verifică calea completă, apoi adaugă mai multe dispozitive.",
            "bullet2": "Mișcare: conectează un senzor binar de mișcare, atribuie Interior și activează acea zonă doar în modurile potrivite.",
            "example": "Testează sursa în Home Assistant, conectează-o în Dispozitive, verifică-o în Senzori, atribuie-i politica și, în final, rulează un test controlat cap-coadă.",
            "bullet3": "Avertizare scurgere: conectează un senzor binar de umiditate și folosește Alertele senzorilor sau comportamentul doar pentru alertă, când nu trebuie să declanșeze niciodată alarma de efracție."
          },
          "discovery": {
            "title": "2. Descoperire și proprietate",
            "bullet1": "Senzorii deținuți de MQTT sunt gestionați în Managerul MQTT.",
            "bullet2": "Senzorii RF Bridge integrați sau externi sunt gestionați în RF Bridge.",
            "bullet3": "Asocierile de entități Home Assistant și înregistrările gestionate personalizate sunt gestionate în Senzori.",
            "bullet4": "Oglinzile create de RUBISE sunt grupate separat, ca să nu fie conectate a doua oară.",
            "bullet5": "Descoperirea nu preia proprietatea de la integrarea Home Assistant care a creat o entitate.",
            "warning": "Nu asocia o oglindă RUBISE înapoi în RUBISE. Folosește acțiunea de gestionare a sursei afișată lângă rând.",
            "example": "Un senzor binar RF Bridge integrat este doar informativ în Dispozitive, deoarece senzorul lui gestionat împerecheat există deja în RF Bridge și în Senzori.",
            "body": "Reîmprospătarea citește stările live din Home Assistant și metadatele registrului. RUBISE clasifică sursele gestionate din datele salvate de origine și de asociere, înainte de a folosi metadatele entității, cu încredere mai mică."
          },
          "safeTesting": {
            "title": "14. Listă de verificare pentru testare sigură",
            "bullet1": "Verifică mai întâi starea sau evenimentul entității sursă în Home Assistant.",
            "bullet4": "Pentru notificări, trimite către un singur dispozitiv de test înainte de a testa grupurile.",
            "bullet2": "Conectează un singur dispozitiv și confirmă înregistrarea lui gestionată și proprietatea sursei.",
            "bullet6": "Verifică apoi Istoricul alarmei, Istoricul notificărilor și diagnosticarea sursei.",
            "bullet3": "Pentru acțiuni, alege o stare țintă inofensivă și evită deblocarea, sirena sau scripturile distructive.",
            "body": "Testează cât timp alarma este dezarmată, oamenii sunt informați și o metodă cunoscută de dezarmare este disponibilă.",
            "warning": "Dialogul Ajutor pentru Dispozitive este doar pentru citire, dar controalele Testează din alte locuri pot efectua apeluri reale de serviciu.",
            "bullet5": "Pentru intrările de alarmă, armează un mod controlat, parcurge întârzierea dorită și dezarmează înainte de a escalada."
          },
          "compatibility": {
            "title": "3. Entități Home Assistant compatibile",
            "bullet2": "Sursele de evenimente folosesc entități event.*; sursele externe de evenimente pot asculta și un eveniment numit de pe magistrala Home Assistant.",
            "bullet1": "Clasa de dispozitiv Home Assistant schimbă sensul și afișarea, dar nu dovedește că un senzor este sigur pentru folosirea în alarmă.",
            "bullet3": "Entitățile indisponibile și necunoscute rămân vizibile pentru diagnosticare, dar nu trebuie să te bazezi pe ele până când integrarea care le deține este sănătoasă.",
            "example": "Un senzor numeric de temperatură nu este direct o intrare de alarmă. Creează un helper Threshold sau un senzor binar template în Home Assistant, apoi conectează acel senzor binar.",
            "body2": "Descoperirea automată a acțiunilor listează entități light, switch, button, select, number, script, scene și siren. Registrul de capabilități poate modela suplimentar destinații lock, cover, fan, input_boolean și media_player, când sunt înregistrate prin fluxuri acceptate sau manuale.",
            "body": "Descoperirea intrărilor de alarmă acceptă entități binary_sensor. Recunoaște clasele de dispozitiv door, opening, motion, window, garage door, occupancy, smoke, moisture, vibration, gas, carbon monoxide, tamper, lock, sound, problem, safety și battery, în timp ce alți senzori binari rămân disponibili pentru verificare manuală deliberată."
          },
          "manualFallbacks": {
            "title": "8. Adăugări manuale și alternative",
            "bullet1": "Adaugă senzor de alarmă manual acceptă un ID exact de entitate binary_sensor.",
            "bullet4": "Sursele manuale de evenimente cer un nume exact de eveniment și mapări explicite ale câmpurilor.",
            "bullet2": "Destinațiile manuale de acțiune cer o entitate sau o cale de serviciu exactă și ar trebui testate prudent.",
            "bullet3": "Serviciile notify manuale omit prefixul notify. când formularul descrie astfel ID-ul serviciului.",
            "warning": "Nu lipi niciodată token-uri de acces, parole, PIN-uri, valori de taguri, secrete webhook sau credențiale ale brokerului în nume sau în datele evenimentelor.",
            "bullet5": "O intrare manuală rămâne dependentă de integrarea Home Assistant care o deține și poate deveni indisponibilă dacă acea entitate sau acel serviciu este redenumit.",
            "example": "Dacă un serviciu notify acceptat este instalat, dar nu este descoperit, adaugă serviciul lui notify exact și trimite un test cu risc redus în Notificări.",
            "body": "Adăugările manuale există pentru entități sau servicii pe care descoperirea sigură nu le poate clasifica. Cer identificatori exacți și nu ocolesc validarea normală."
          },
          "statesTesting": {
            "title": "11. Stări, disponibilitate și testare",
            "bullet2": "Confirmă că entitățile de eveniment se actualizează la fiecare apăsare sau gest dorit.",
            "bullet4": "Confirmă că serviciile de notificare sunt activate și testează fiecare dispozitiv final rezolvat.",
            "bullet5": "Repetă testele după redenumirea entităților, reîncărcarea integrărilor, actualizări de firmware sau modificări ale registrului.",
            "bullet1": "Confirmă că senzorii binari comută între oprit și pornit în Instrumentele pentru dezvoltatori din Home Assistant, înainte de a-i conecta.",
            "bullet3": "Confirmă că destinațiile de acțiune expun acțiunea acceptată așteptată și verifică avertismentele înainte de testare.",
            "example": "O ușă afișată ca indisponibilă ar trebui reparată în integrarea care o deține, înainte de testarea modurilor de alarmă.",
            "body": "Starea unei entități Home Assistant reprezintă date operaționale live. RUBISE nu face o entitate indisponibilă fiabilă doar prin înregistrarea ei."
          },
          "limits": {
            "title": "16. Limite și îndrumări avansate Home Assistant",
            "bullet1": "Doar entitățile binary_sensor sunt intrări directe de alarmă în acest flux Dispozitive.",
            "bullet3": "Evenimentele personalizate și alternativele prin servicii manuale cer cunoștințe avansate de Home Assistant.",
            "bullet4": "Folosește helperii Threshold sau Template din Home Assistant pentru a normaliza datele neacceptate înainte de RUBISE.",
            "bullet5": "Folosește Managerul MQTT, RF Bridge sau ESPHome Manager pentru configurația și diagnosticarea specifice sursei.",
            "bullet2": "Descoperirea se bazează pe domeniu și nu garantează că un dispozitiv fizic este potrivit pentru folosire în securitate.",
            "bullet6": "RUBISE nu repară acoperirea radio, livrarea push mobilă, firmware-ul dispozitivelor sau integrările Home Assistant indisponibile.",
            "example": "Păstrează transformările complexe în helperi sau automatizări Home Assistant, apoi expune către RUBISE un contract mic și stabil de senzor binar, eveniment sau serviciu.",
            "body": "Dispozitive oferă intenționat o configurare inițială sigură, nu un editor universal de entități sau un constructor de automatizări. Home Assistant rămâne responsabil pentru integrări, helpers, șabloane, modificările registrului de entități și disponibilitatea serviciilor."
          },
          "unsupportedData": {
            "title": "10. Cum faci compatibile datele neacceptate",
            "bullet3": "Atribuie o clasă de dispozitiv potrivită pentru senzorul binar, pentru ca Home Assistant să prezinte semnificativ pornit și oprit.",
            "bullet1": "Folosește un helper Threshold când un senzor numeric trebuie să devină activ peste sau sub o limită.",
            "bullet2": "Folosește un senzor binar Template pentru condiții care implică mai multe entități sau stări nestandard.",
            "bullet4": "Folosește delay_on sau delay_off într-un senzor binar template când zgomotul sursei are nevoie de o stabilizare intenționată.",
            "warning": "RUBISE folosește starea senzorului binar pe care o primește. Un prag sau un șablon greșit poate crea false alarme sau poate ascunde o condiție reală.",
            "body": "Intrările de alarmă RUBISE sunt surse binare de activitate. Convertește datele numerice, text sau compuse într-un senzor binar Home Assistant semnificativ, înainte de a-l conecta.",
            "example": "Tipar YAML curent din Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Preferă helperul Threshold când este suficient un singur prag numeric."
          },
          "customEvents": {
            "title": "9. Ieșiri de evenimente și automatizări de compatibilitate",
            "bullet1": "Folosește un nume de eveniment stabil, cu litere mici, care respectă regulile de validare ale proiectului, și documentează ascultătorul care îl deține.",
            "bullet3": "Ieșirea minimală omite detaliile opționale, pentru integrările care au nevoie doar de contextul de direcționare și de rezultat; ieșirea standard oferă câmpurile normale sigure de depanare.",
            "bullet4": "Consumatorii de evenimente trebuie să valideze versiunea schemei și câmpurile înainte de a acționa și ar trebui să ignore câmpurile pe care nu le înțeleg.",
            "example": "Creează o destinație Ieșire de evenimente, ascultă evenimentul ei într-o automatizare Home Assistant, validează versiunea plicului și transmite mai departe doar câmpurile cerute de destinație.",
            "warning": "Nu transmite plicul complet al evenimentului unui sistem fără încredere. Chiar și un context de notificare redactat poate dezvălui informații despre locuință, alarmă, incident sau destinatar.",
            "bullet2": "Plicul canonic este versionat și limitat. Identifică evenimentul, categoria, instantaneul destinației, conținutul redat, politica, contextul sigur și marcajul de timp, fără a expune secrete executabile ale acțiunilor.",
            "body": "Ieșirile de evenimente permit RUBISE să emită un eveniment pe magistrala Home Assistant, pentru o automatizare sau o punte de compatibilitate. Folosesc același model de direcționare a notificărilor, dar nu apelează un telefon, un browser sau un serviciu notify.",
            "bullet5": "Păstrează consumatorii idempotenți, deoarece repornirile, reîncercările sau evenimentele duplicat din amonte pot afecta fluxurile externe de lucru.",
            "body2": "Alege modul direct pentru numele de eveniment configurat sau modul partajat pentru un eveniment comun de ieșire RUBISE. Presetările standard și minimale controlează cât context sigur este inclus."
          }
        },
        "openAria": "Deschide ajutorul pentru Dispozitive",
        "snapshot": {
          "notifications": "Destinații de notificare",
          "current": "Vizualizarea curentă Dispozitive",
          "inputs": "Senzori binari descoperiți",
          "events": "Entități de eveniment descoperite",
          "outputs": "Entități de acțiune descoperite"
        },
        "intro": "Află cum descoperă RUBISE entitățile Home Assistant și cum conectează senzori de alarmă, destinații de acțiune, surse de evenimente și destinații de notificare.",
        "safetyNote": "Dispozitive este un hub de configurare inițială. Conectarea unei entități schimbă configurația RUBISE, dar acest ghid doar pentru citire nu salvează, nu testează și nu controlează niciodată un dispozitiv."
      },
      "sensors": {
        "related": {
          "rfBridge": "Deschide RF Bridge",
          "sos": "Deschide SOS / Constrângere",
          "zones": "Deschide Zonele",
          "modes": "Deschide Modurile",
          "sensorAlerts": "Deschide Alertele senzorilor",
          "history": "Deschide Istoricul alarmei",
          "mqttDiagnostics": "Deschide diagnosticarea MQTT",
          "recipes": "Deschide Declanșatoarele Smart Arm",
          "mqtt": "Deschide setările senzorilor MQTT",
          "devices": "Deschide senzorii de alarmă din Dispozitive"
        },
        "title": "Ajutor pentru senzori",
        "sections": {
          "bestPractices": {
            "title": "Bune practici",
            "body": "Preferă identitatea explicită, o singură sursă de adevăr și valori implicite prudente.",
            "bullet2": "Evită să readuci oglinzile de compatibilitate în fluxul lor de origine.",
            "bullet4": "Ține sursele necunoscute sau indisponibile în afara modurilor protejate, până când sunt verificate.",
            "bullet5": "Documentează dependențele de zonă, mod, alertă, SOS și rețetă înainte de a șterge un senzor.",
            "bullet1": "Folosește ID-uri stabile și nume descriptive, care identifică locația fizică și scopul.",
            "bullet3": "Respinge intrările de alarmă retained și validează sursele MQTT sau de evenimente într-o rețea de încredere."
          },
          "troubleshooting": {
            "title": "Depanare",
            "body": "Urmărește eșecurile de la transportul sursei la identitate, mapare, politică și rezultatul final al alarmei.",
            "bullet6": "Duplicate neașteptate: verifică asocierile multiple, redirecționarea evenimentelor de compatibilitate și entitățile oglindite.",
            "bullet5": "Nepotrivire RF: verifică protocolul/codul împerecheat și orice coliziune de compatibilitate între integrat și extern.",
            "bullet4": "Entitate HA ignorată: confirmă că entitatea încă există, este disponibilă și a intrat într-o stare activă configurată.",
            "bullet2": "Rândul apare, dar nu există alarmă: verifică starea activat, plasarea doar pentru alertă, zona, modul curent, maparea evenimentului și starea alarmei.",
            "bullet3": "MQTT ignorat: inspectează pregătirea abonamentului, indicatorul retain, maparea exactă a textului, calea JSON, ID-ul partajat al senzorului și motivul din diagnosticare.",
            "bullet1": "Nu apare niciun rând: confirmă că managerul sursei este activat, abonat sau în ascultare și că folosește topicul, entitatea, codul sau tipul de eveniment așteptat."
          },
          "sources": {
            "title": "Proprietatea sursei",
            "bullet3": "Entitate HA: Home Assistant deține entitatea sursă; RUBISE îi observă starea printr-o asociere.",
            "bullet4": "Personalizat: RUBISE sau o integrare externă deține livrarea evenimentelor pentru o identitate creată manual.",
            "bullet5": "Negestionat: există activitate fără o înregistrare gestionată canonică și nu este de încredere automat.",
            "bullet1": "RF Bridge integrat: RF Bridge deține împerecherea și metadatele radio; Managerul de senzori oglindește identitatea gestionată.",
            "bullet6": "Normalizarea evenimentelor externe: o mapare traduce un eveniment ales din Home Assistant într-un eveniment de senzor gestionat.",
            "bullet2": "MQTT: Managerul MQTT deține abonamentele și transportul payload-urilor; asocierea din Senzori mapează payload-urile la evenimente normalizate.",
            "body": "Eticheta sursei îți spune ce subsistem deține descoperirea și transportul. Managerul de senzori deține identitatea partajată și politica alarmei."
          },
          "ha": {
            "title": "Senzori de entități Home Assistant",
            "bullet3": "Alege stări active care se potrivesc cu domeniul real și cu clasa dispozitivului entității.",
            "bullet1": "Folosește Dispozitive -> Senzori de alarmă pentru a descoperi și conecta entitățile binary_sensor acceptate.",
            "bullet4": "Nu asocia o oglindă de compatibilitate creată de RUBISE înapoi în același flux de senzori.",
            "body": "Asocierile de entități Home Assistant observă o entitate existentă și traduc stările active configurate în evenimente RUBISE.",
            "bullet2": "Entitatea sursă rămâne deținută de Home Assistant; ștergerea ei acolo lasă asocierea RUBISE indisponibilă până la reparare sau eliminare."
          },
          "zonesModes": {
            "title": "Zone și moduri de armare",
            "bullet2": "Mutarea unui senzor schimbă regulile de mod la nivel de zonă care i se aplică.",
            "bullet3": "Excepțiile de senzor specifice modului pot suprascrie comportamentul mai general al zonei.",
            "bullet1": "Senzorii noi pot începe în Neatribuit, până când îi plasezi deliberat.",
            "body": "Zonele grupează senzorii după zonă sau scop. Modurile de armare decid ce zone și ce excepții de senzori sunt protejate.",
            "bullet4": "Verifică politica întârzierii la intrare și a declanșării instant după ce schimbi zona unui senzor de ușă, de perimetru sau de interior."
          },
          "edgeCases": {
            "title": "Cazuri limită importante",
            "bullet2": "O entitate Home Assistant indisponibilă nu poate furniza o tranziție proaspătă.",
            "bullet3": "Un mesaj MQTT retained poate fi primit, dar respins intenționat.",
            "bullet1": "Un senzor dezactivat poate avea în continuare istoric vechi, dar nu participă normal.",
            "bullet5": "Ștergerea și recrearea unui ID reprezintă o nouă instanță de senzor, chiar dacă ID-ul vizibil este refolosit.",
            "body": "O sursă poate fi sănătoasă, în timp ce asocierea sau politica ei împiedică un rezultat de alarmă, și invers.",
            "bullet4": "Două asocieri pentru aceeași identitate pot produce activitate duplicat, dacă sursa nu furnizează ID-uri stabile de evenimente sau un comportament de pauză."
          },
          "security": {
            "title": "Securitate și confidențialitate",
            "bullet1": "Folosește MQTT autentificat, acces de rețea limitat, topicuri exacte și mesaje de securitate non-retained.",
            "bullet4": "Folosește privilegiul minim pentru integrările externe și dezactivează o sursă compromisă înainte de a o investiga.",
            "bullet2": "Protejează editările senzorilor, ștergerea, mapările de evenimente externe și setările surselor cu politica existentă Blocare configurație.",
            "bullet3": "Diagnosticarea normală nu ar trebui să expună payload-uri brute, credențiale, PIN-uri, taguri, secrete webhook sau coordonate.",
            "body": "Intrările senzorilor pot iniția acțiuni de securitate, așa că transporturile și accesul la configurație trebuie tratate ca suprafețe de control de încredere.",
            "warning": "Un transport de încredere nu face ca orice ID de senzor primit să fie de încredere. Identitatea și politica trebuie configurate în continuare deliberat."
          },
          "useCases": {
            "title": "Tipare uzuale de configurare",
            "bullet2": "PIR de interior: mapare mișcare activ/inactiv, cu grupare a activității pentru un istoric lizibil.",
            "body": "Alege o singură cale clară de proprietate pentru fiecare sursă fizică.",
            "bullet5": "Integrare terță cu evenimente: mapare de eveniment extern într-un ID gestionat stabil.",
            "bullet4": "Dispozitiv MQTT existent: asociere pe senzor cu topic exact, cu mesajele retained dezactivate.",
            "bullet1": "Contact de ușă: mapare cu stare deschis/închis, zonă de intrare sau de perimetru, întârziere la intrare opțională.",
            "bullet3": "Senzor de fum sau de apă: mapare explicită detectat/liber, alerte centrate pe siguranță și participare la alarmă aleasă cu grijă."
          },
          "custom": {
            "title": "Senzori gestionați personalizați",
            "bullet3": "Integrarea externă rămâne responsabilă pentru livrarea fiabilă și deduplicare.",
            "bullet1": "Un senzor personalizat fără asociere este inert până când o injecție sau o integrare trimite activitate.",
            "warning": "Injectarea manuală este un test operațional și poate declanșa alarma, când politica curentă o permite.",
            "bullet2": "Păstrează același ID de senzor pe durata de viață a unei surse fizice, pentru ca zonele, istoricul și regulile să rămână coerente.",
            "body": "Un senzor personalizat este o identitate gestionată stabilă pentru testare manuală sau pentru o integrare externă care nu folosește un manager de surse încorporat."
          },
          "overview": {
            "title": "Ce face Managerul de senzori",
            "bullet3": "Doar istoricul activității nu face automat ca o sursă necunoscută să fie de încredere sau capabilă de alarmă.",
            "bullet2": "RF Bridge, MQTT, entitățile Home Assistant, integrările personalizate și evenimentele externe intră toate într-un singur flux normalizat de senzori.",
            "bullet1": "Un senzor gestionat are un ID de senzor stabil, un nume afișat, un tip, o stare activat, metadate ale sursei, asocieri și context de politică.",
            "body": "Managerul de senzori este registrul canonic pentru identitatea senzorilor și politica alarmei. Secțiunile surselor sunt vizualizări ale acelorași înregistrări gestionate, nu baze de date separate de senzori."
          },
          "controls": {
            "title": "Ce schimbă controalele",
            "warning": "Injectează activitate folosește fluxul real al senzorilor. Folosește-o doar pentru un test deliberat.",
            "bullet2": "Resetează statisticile șterge contoarele derivate, nu senzorul gestionat sau configurația lui.",
            "bullet4": "Ștergerea ține cont de sursă și elimină înregistrarea gestionată plus referințele deținute, după confirmare.",
            "body": "Editează schimbă câmpurile de identitate și de politică. Controalele asocierii schimbă modul în care o sursă ajunge la acea identitate.",
            "bullet3": "Șterge istoricul elimină activitatea înregistrată conform măsurilor de siguranță ale întreținerii, nu definiția senzorului.",
            "bullet1": "Activează sau dezactivează controlează dacă senzorul participă la procesarea normală; nu șterge istoricul."
          },
          "mqtt": {
            "title": "Senzori și asocieri MQTT",
            "bullet4": "Mesajele de securitate retained sunt respinse implicit, pentru a preveni retransmiterea după repornire.",
            "bullet3": "Topicurile partajate pot cere un ID de senzor potrivit, astfel încât un mesaj să ajungă doar la asocierea vizată.",
            "warning": "Nu publica niciodată comenzi, credențiale, scanări de taguri sau evenimente active ale senzorilor de alarmă cu indicatorul retain MQTT.",
            "bullet1": "O asociere pe senzor se abonează la un singur topic exact, nerezervat, și mapează valori text sau JSON configurate.",
            "bullet2": "Mapările text sunt exacte și sensibile la majuscule implicit. Căile JSON sunt căi simple de proprietăți separate prin punct, nu expresii JSONPath complete.",
            "bullet5": "Payload-urile malformate, nemapate, nepotrivite, retained sau fără abonament nu declanșează alarma; inspectează Diagnosticarea MQTT pentru motivul sigur.",
            "body": "MQTT poate livra evenimente generice normalizate de senzori sau payload-uri simple de stare pe senzor. Ambele rute intră în fluxul normal al senzorilor gestionați."
          },
          "unmanaged": {
            "title": "Surse de activitate negestionate",
            "bullet2": "Promovează o sursă doar după ce îi identifici originea, tipul și zona dorită.",
            "bullet1": "Sunt vizibile pentru verificare și diagnosticare, dar nu sunt de încredere automat ca senzori obișnuiți de alarmă.",
            "bullet3": "Politicile de promovare automată ar trebui limitate la transporturi de încredere și evenimente normalizate bine formate.",
            "body": "Rândurile negestionate au apărut în activitate sau în statistici, dar încă nu au o înregistrare canonică de senzor gestionat.",
            "warning": "Un ID necunoscut poate fi zgomot, o integrare învechită sau o sursă de evenimente fără încredere. Investighează-l înainte de promovare."
          },
          "externalEvents": {
            "title": "Normalizarea evenimentelor externe",
            "bullet3": "Previzualizarea validează maparea fără a trimite un eveniment de alarmă.",
            "bullet4": "Tratarea senzorilor necunoscuți stabilește dacă o identitate nouă este ignorată, verificată sau promovată.",
            "warning": "Normalizează doar evenimente de la integrări de încredere. Altfel, un eveniment Home Assistant poate deveni o intrare de alarmă.",
            "bullet2": "Folosește un ID de senzor static pentru o singură sursă dedicată sau o cale dinamică pentru un flux de evenimente de încredere cu mai mulți senzori.",
            "body": "O mapare de evenimente externe ascultă un singur tip de eveniment Home Assistant și îi convertește câmpurile într-un eveniment normalizat de senzor RUBISE.",
            "bullet1": "Configurează tipul de eveniment și căile proprietăților pentru ID-ul senzorului și pentru eveniment; numele, tipul, starea și marcajul de timp sunt opționale."
          },
          "testing": {
            "title": "Adaugă și testează un senzor în siguranță",
            "bullet4": "Păstrează o metodă autorizată de dezarmare disponibilă în timpul fiecărui test live al alarmei.",
            "warning": "Instrumentele de previzualizare nu modifică nimic; Injectează activitate și evenimentele reale ale sursei, da.",
            "bullet1": "Folosește mai întâi împerecherea RF, Diagnosticarea MQTT, starea entității Home Assistant sau propriul test al integrării sursei.",
            "bullet2": "Confirmă ID-ul gestionat, tipul, starea activat, zona, participarea la moduri și maparea așteptată activ/liber.",
            "bullet3": "Efectuează primul test fizic de activitate cu alarma dezarmată și verifică istoricul înainte de a testa un mod armat controlat.",
            "body": "Începe cu proprietarul sursei, creează sau descoperă identitatea, verifică asocierea, apoi confirmă politica înainte de un test cu alarma armată."
          },
          "pipeline": {
            "title": "Fluxul normalizat de evenimente",
            "bullet4": "Un eveniment normalizat poate actualiza starea și istoricul fără a declanșa alarma.",
            "bullet1": "Transportul sursei primește un eveniment, apoi îl rezolvă la o identitate de senzor gestionat.",
            "bullet2": "Tipul senzorului și evenimentul mapat determină comportamentul activ, inactiv, deschis, închis, detectat sau liber.",
            "bullet3": "Starea activat, plasarea doar pentru alertă, apartenența la zonă, politica modului, întârzierea la intrare și alte măsuri de siguranță decid rezultatul.",
            "body": "RUBISE traduce fiecare sursă acceptată într-un eveniment normalizat de senzor, înainte de a aplica regulile senzorilor, zonelor, modurilor și alarmei."
          },
          "identity": {
            "title": "Identitatea senzorului și ID-uri stabile",
            "bullet1": "Schimbarea unui nume afișat nu schimbă ID-ul senzorului.",
            "bullet3": "Ștergerea gestionată reală elimină referințele deținute și eliberează ID-ul pentru reutilizare deliberată.",
            "warning": "Nu codifica PIN-uri, taguri, credențiale, coordonate sau alte secrete în ID-urile sau numele senzorilor.",
            "bullet2": "Mai multe asocieri pot alimenta aceeași identitate gestionată, când reprezintă același senzor fizic.",
            "body": "ID-ul senzorului este contractul intern al RUBISE între asocieri, zone, moduri, istoric, alerte, rețete și integrări."
          },
          "states": {
            "title": "Tipuri de senzori, stări și evenimente",
            "bullet1": "Sursele de ușă, contact și fereastră se mapează de obicei la deschis și închis.",
            "bullet4": "Tipurile necunoscute sunt tratate prudent până când sensul lor este configurat.",
            "bullet3": "Fumul, monoxidul de carbon, apa și vibrația ar trebui să folosească mapări explicite detectat/liber sau ud/uscat.",
            "bullet5": "Evenimentele de telecomandă și de buton cer o politică explicită înainte de a putea cere acțiuni de alarmă, SOS sau rețete.",
            "bullet2": "Sursele de mișcare și PIR se mapează de obicei la activ și inactiv; activitatea repetată poate fi grupată pentru afișare, fără a întârzia primul eveniment de alarmă.",
            "body": "Tipul senzorului dă sens evenimentelor. Ușile și contactele au stare; mișcarea, vibrația, fumul, apa și intrările de telecomandă pot folosi semantici diferite de activ și liber."
          },
          "sosRecipes": {
            "title": "SOS, Rețete și intrări de la distanță",
            "bullet3": "Senzorilor de telecomandă și de buton ar trebui să li se atribuie un singur scop clar, pentru a evita acțiunile duplicate.",
            "body": "Sursele de urgență și declanșatoarele de automatizare folosesc politici explicite, peste identitatea senzorului gestionat.",
            "bullet1": "Sursele SOS / Constrângere sunt configurate separat și pot fi doar pentru urgențe sau pot participa și la alarmă.",
            "warning": "Testează intrările de urgență și de automatizare doar după ce ai avertizat fiecare persoană care poate primi notificări sau acțiuni hardware.",
            "bullet2": "Declanșatoarele Smart Arm pot cere armarea prin fluxul normal al alarmei; nu ocolesc niciodată regulile lui de stare și de autorizare."
          },
          "history": {
            "title": "Istoric, statistici și hartă termică",
            "bullet4": "Istoricul alarmei înregistrează rezultatele alarmei, nu fiecare mesaj de la nivelul transportului.",
            "bullet3": "Diagnosticarea RF și jurnalele surselor pot păstra contextul transportului separat de istoricul normal al senzorilor.",
            "bullet2": "Resetarea statisticilor, ștergerea istoricului de activitate, curățarea hărții termice și ștergerea gestionată sunt operațiuni distincte.",
            "bullet1": "Gruparea activității schimbă doar prezentarea; primul eveniment normalizat ajunge în continuare imediat la evaluarea alarmei.",
            "body": "Activitatea senzorilor susține activitatea recentă, istoricul senzorilor, statisticile, analizele hărții termice și contextul incidentelor de alarmă."
          },
          "rf": {
            "title": "Senzori RF integrați și externi",
            "warning": "Confirmă protocolul, codul, tipul senzorului și zona înainte de a testa o sursă RF cât timp este armat.",
            "bullet3": "Evenimentele externe de compatibilitate sunt doar de ieșire și nu sunt niciodată acceptate înapoi în RUBISE ca observații RF.",
            "bullet4": "Ștergerea unui senzor RF integrat elimină înregistrarea lui împerecheată din RF Bridge, prin managerul care o deține.",
            "bullet1": "Editează aici numele sau tipul gestionat; metadatele RF integrate sunt sincronizate înapoi în înregistrarea împerecheată.",
            "bullet2": "Senzorii binari RF opționali din Home Assistant sunt oglinzi de compatibilitate, nu o a doua sursă care ar trebui readusă în RUBISE.",
            "body": "Împerechează și diagnostichează senzorii integrați de 433 MHz în RF Bridge. Înregistrarea împerecheată este oglindită în Managerul de senzori, cu același ID stabil de senzor."
          },
          "alerts": {
            "title": "Alerte senzori și senzori doar pentru alertă",
            "bullet2": "Activitatea doar pentru alertă poate apărea în continuare în istoricul și diagnosticarea senzorilor.",
            "bullet3": "Programele, pauzele, destinațiile și comportamentul de livrare aparțin regulii Alertelor senzorilor.",
            "warning": "Mutarea unui senzor protejat în doar pentru alertă îl elimină din declanșarea alarmei în fiecare mod.",
            "body": "Alertele senzorilor pot notifica activitatea senzorilor independent de ciclul de viață principal al alarmei.",
            "bullet1": "Zona ascunsă doar pentru alertă păstrează un senzor disponibil pentru Alertele senzorilor, excluzându-l din declanșarea normală a alarmei."
          }
        },
        "snapshot": {
          "managed": "Senzori gestionați",
          "enabled": "Senzori activați",
          "alertOnly": "Senzori doar pentru alertă",
          "unassigned": "Senzori neatribuiți",
          "externalMappings": "Mapări de evenimente externe",
          "unmanaged": "Surse de activitate negestionate"
        },
        "intro": "Înțelege identitatea senzorilor, proprietatea surselor, asocierile, participarea la alarmă, testarea și eliminarea sigură în RUBISE Home Alarm.",
        "safetyNote": "Modificările senzorilor pot schimba ce declanșează alarma. Verifică zona senzorului, starea activat, asocierile și participarea la moduri înainte de a te baza pe el."
      },
      "cameras": {
        "snapshot": {
          "managed": "Camere gestionate",
          "alerts": "Canale cu alerte activate",
          "alarm": "Canale cu alarmă activată"
        },
        "related": {
          "sensors": "Deschide Senzorii",
          "zones": "Deschide Zonele",
          "modes": "Deschide Modurile",
          "alerts": "Deschide Alertele senzorilor",
          "cameras": "Deschide Camerele"
        },
        "sections": {
          "testing": {
            "title": "Testare",
            "bullet1": "Testul nu suprimă procesarea alarmei de producție. Testează cu grijă cât timp este armat.",
            "bullet2": "Inspectează ultima detecție, disponibilitatea sursei, adâncimea cozii și starea reconectării ONVIF.",
            "body": "Rulează testul pasiv de detecție al camerei, declanșează separat Persoană și Mișcare generică și confirmă că doar senzorul Persoană configurat intră în calea alarmei."
          },
          "privacy": {
            "title": "Confidențialitate",
            "warning": "Nu pune adrese URL de flux cu parole în numele camerelor, în topicuri sau în etichetele surselor manuale.",
            "body": "RUBISE stochează identitatea camerei, tipul detecției, marcajul de timp și contextul alarmei. Nu înregistrează video, audio, fețe sau instantanee de configurare."
          },
          "onvif": {
            "title": "ONVIF direct",
            "bullet1": "Descoperă un dispozitiv local sau introdu adresa lui IP privată și portul, testează credențialele, apoi verifică profilurile și topicurile.",
            "bullet3": "Credențialele sunt păstrate de intrarea de configurare HA, nu de registrul de camere RUBISE sau de copia de rezervă portabilă a Senzorilor.",
            "bullet2": "Topicurile directe pornesc doar ca diagnosticare. Observă topicul real și elementul boolean exact înainte de a promova un canal Persoană.",
            "warning": "O conexiune ONVIF eșuată afectează doar acea cameră directă; reasociază credențialele după restaurarea pe o altă instalare HA.",
            "body": "Folosește entitățile HA ONVIF când camera este deja configurată în Home Assistant. ONVIF direct este pentru camerele locale care au nevoie de o cale separată de evenimente."
          },
          "sources": {
            "title": "Sursele camerelor",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC și instantaneele sunt căi media, nu surse de detecție.",
            "bullet1": "Folosește asocierea manuală pentru NVR-uri, entități de tip șablon și analize din afara dispozitivului cameră. Separă un canal în Managerul de senzori când are nevoie de o altă zonă.",
            "body": "Dispozitivele cameră din Home Assistant expun automat senzorii binari și entitățile de eveniment ale aceluiași dispozitiv, inclusiv dispozitivele cu mai multe profiluri video ONVIF."
          },
          "overview": {
            "title": "Proprietatea camerei",
            "body": "O cameră este un dispozitiv cu capabilități independente de media și de detecție. RUBISE consumă metadatele detecției; Home Assistant și integrarea camerei dețin videoul, codecurile, fluxurile și controalele producătorului."
          },
          "alerts": {
            "title": "Alerte și sănătate",
            "bullet1": "Starea sistemului avertizează când o sursă de detecție a unei camere activate și folosite activ lipsește sau este indisponibilă.",
            "body": "Alerta și Declanșarea alarmei sunt controale independente ale canalului. Regulile Alertelor senzorilor pot viza canale exacte ale unui Senzor cameră. Media offline, singură, nu revocă o entitate de detecție sănătoasă."
          },
          "media": {
            "title": "Media și controale",
            "bullet2": "Folosește integrarea HA care o deține pentru controalele producătorului și setările fluxului.",
            "bullet1": "O sursă doar video nu poate declanșa o alarmă fără o entitate de detecție.",
            "body": "Deschide camera folosește vizualizarea camerei din Home Assistant. Fă instantaneu cere o imagine unică prin proxy-ul HA, pentru configurare, și nu o salvează în RUBISE."
          },
          "recovery": {
            "title": "Reparare și recuperare",
            "bullet2": "Copiile de rezervă portabile ale Senzorilor conțin metadatele și canalele camerelor, dar nu parolele ONVIF directe.",
            "bullet1": "Camerele dezactivate își păstrează înregistrările, dar nu procesează evenimente. Camerele excluse rămân în afara descoperirii active.",
            "body": "Reîmprospătează capabilitățile pentru a adăuga entități noi de detecție HA fără a înlocui mapările existente. Reasociază un canal existent pentru a păstra ID-ul lui din Managerul de senzori."
          },
          "personOnly": {
            "title": "Configurarea alarmei doar pe Persoană",
            "warning": "Canalele noi sunt observate pasiv; rutele de alertă și de alarmă pornesc dezactivate.",
            "bullet1": "Lasă Mișcarea generică doar observată sau activează Alertele senzorilor fără a activa declanșarea alarmei.",
            "bullet2": "Numele unui canal poate sugera detecția Persoană, dar nu dovedește că evenimentele sunt livrate. Verifică mai întâi o tranziție live.",
            "body": "Înrolează camera, activează Declanșarea alarmei pe canalul ei Persoană observat, apoi atribuie senzorul Cameră gestionat al acesteia unei zone de intrare, în Senzori sau Zone. Alege acolo participarea la modurile armate."
          }
        },
        "title": "Ajutor pentru camere",
        "intro": "Conectează detecțiile camerelor la RUBISE fără a muta transportul video sau analiza în integrarea de alarmă.",
        "safetyNote": "Modificările detecției camerelor pot afecta acoperirea alarmei. Verifică sursa exactă Persoană și zona ei înainte de a te baza pe ea."
      }
    },
    "notificationDependencyHealth": {
      "action": "Verifică dispozitivele eliminate",
      "notifications": "{{count}} de rute de notificare sunt afectate de dispozitivele eliminate. Verifică restaurarea sau înlocuiește rutele.",
      "notifications_one": "{{count}} rută de notificare este afectată de dispozitivele eliminate. Verifică restaurarea sau înlocuiește ruta.",
      "notifications_few": "{{count}} rute de notificare sunt afectate de dispozitivele eliminate. Verifică restaurarea sau înlocuiește rutele.",
      "recipes": "{{count}} de dependențe de notificare Smart Arm sau de armare rapidă sunt afectate de dispozitivele eliminate.",
      "recipes_one": "{{count}} dependență de notificare Smart Arm sau de armare rapidă este afectată de dispozitivele eliminate.",
      "recipes_few": "{{count}} dependențe de notificare Smart Arm sau de armare rapidă sunt afectate de dispozitivele eliminate.",
      "sos": "{{count}} de dependențe de livrare SOS sau de dispozitive de încredere sunt afectate de dispozitivele eliminate. Autoritatea de securitate cere o nouă aprobare manuală.",
      "sos_one": "{{count}} dependență de livrare SOS sau de dispozitiv de încredere este afectată de dispozitivele eliminate. Autoritatea de securitate cere o nouă aprobare manuală.",
      "sos_few": "{{count}} dependențe de livrare SOS sau de dispozitive de încredere sunt afectate de dispozitivele eliminate. Autoritatea de securitate cere o nouă aprobare manuală."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Previzualizează recuperarea",
        "package": "Importă pachetul criptat",
        "export": "Exportă pachetul criptat",
        "apply": "Restaurează intrările potrivite",
        "raw": "Restaurează seiful brut și cheia",
        "download": "Descarcă pachetul criptat"
      },
      "title": "Recuperarea seifului de amprente",
      "raw": {
        "vault": "Fișierul brut al seifului de amprente",
        "key": "Fișierul brut cu cheia seifului de amprente"
      },
      "package": {
        "file": "Pachet criptat de recuperare",
        "passphrase": "Fraza de acces a pachetului de recuperare",
        "newPassphrase": "Fraza de acces nouă a pachetului de recuperare"
      },
      "errors": {
        "fileRequired": "Alege toate fișierele de recuperare necesare.",
        "fileTooLarge": "Fișierele de recuperare a amprentelor trebuie să aibă cel mult 4 MB."
      },
      "preview": "Potrivite: {{matched}}, conflicte: {{conflicts}}, ignorate: {{ignored}}.",
      "exported": "Pachetul criptat de recuperare a amprentelor a fost descărcat.",
      "acknowledgement": "Înțeleg că această operațiune manipulează material reutilizabil de autorizare a modulului.",
      "description": "Recuperează separat materialul reutilizabil de autorizare al modulului Grow, în afara copiilor de rezervă portabile obișnuite.",
      "restored": "Intrările lipsă din seif au fost restaurate. Fiecare cititor afectat cere acum o nouă verificare live.",
      "warning": "Acest material poate autoriza modulele de amprente protejate. Păstrează pachetele exportate offline și nu le include niciodată în diagnosticări sau în copiile de rezervă obișnuite."
    },
    "mqttWizard": {
      "title": "Adaugă senzor MQTT",
      "steps": {
        "confirm": "Confirmă",
        "details": "Nume",
        "done": "Gata",
        "listen": "Ascultă",
        "ecosystem": "Tipul dispozitivului",
        "import": "Alege dispozitivele",
        "test": "Testează",
        "protect": "Protejează"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Senzori recepționați de un receptor radio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Senzori Shelly de ușă, fereastră și mișcare, plus intrări Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Comutatoare și intrări Tasmota conectate la un contact de ușă, fereastră sau mișcare."
        },
        "generic": {
          "name": "Alt dispozitiv",
          "description": "Orice alt dispozitiv: introdu topicul de ascultat."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Senzori Zigbee prin Zigbee2MQTT. Îi poți importa și pe toți odată."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Senzori de 433 MHz recepționați de un Sonoff RF Bridge cu Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Senzori binari ESPHome care publică în MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Senzori de 433 MHz recepționați de un OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Dispozitiv",
        "topic": "Topic",
        "code": "Cod",
        "sensorType": "Tipul senzorului",
        "name": "Nume",
        "sensorId": "ID senzor",
        "stateField": "Câmpul de stare",
        "health": "Raportarea sănătății",
        "learnTopic": "Topicul de ascultat",
        "baseTopicHelp": "De obicei zigbee2mqtt.",
        "baseTopic": "Topicul de bază Zigbee2MQTT",
        "sensorIdHelp": "Litere mici, cifre și liniuțe de subliniere.",
        "learnTopicHelp": "De exemplu home/garage/#. Un wildcard pentru întreg brokerul nu este permis.",
        "protection": "Protecție",
        "advanced": "Avansat"
      },
      "actions": {
        "listen": "Începe ascultarea",
        "stop": "Oprește",
        "back": "Înapoi",
        "next": "Înainte",
        "add": "Adaugă senzorul",
        "refresh": "Reîmprospătează",
        "useSecondCode": "Folosește-l",
        "finish": "Finalizează",
        "saving": "Se salvează…",
        "addAnother": "Adaugă altul",
        "listenAgain": "Ascultă din nou",
        "importDevices": "Importă dispozitive",
        "importSelected": "Importă {{count}}",
        "importSelected_one": "Importă {{count}}",
        "importSelected_few": "Importă {{count}}",
        "swap": "Inversează cele două valori",
        "advanced": "Configurează manual, în schimb",
        "turnOnInput": "Activează intrarea senzorilor MQTT",
        "walkTest": "Rulează un test complet de parcurs"
      },
      "values": {
        "open": "Deschis",
        "closed": "Închis",
        "detected": "Detectat",
        "clear": "Liber",
        "active": "Activ",
        "inactive": "Inactiv",
        "wet": "Umed",
        "dry": "Uscat"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "niciunul",
        "tamper": "sabotaj",
        "signal": "semnal",
        "battery": "baterie"
      },
      "badges": {
        "likely": "Cel mai probabil",
        "alreadyAdded": "Deja adăugat",
        "bothStates": "Ambele stări observate",
        "messages": "{{count}} de mesaje",
        "messages_one": "{{count}} mesaj",
        "messages_few": "{{count}} mesaje"
      },
      "codeLabel": "Cod {{code}}",
      "errors": {
        "nameRequired": "Introdu un nume.",
        "unknown_preset": "Tip de dispozitiv necunoscut.",
        "invalid_topic": "Topicul nu este valid.",
        "nothingSelected": "Alege cel puțin un dispozitiv.",
        "topic_required": "Introdu un topic de ascultat.",
        "invalid_base_topic": "Topicul de bază nu este valid.",
        "sensor_id_exists": "Există deja un senzor cu acest ID.",
        "generic": "Senzorul MQTT nu a putut fi configurat.",
        "noActiveValue": "Nu a fost captată nicio valoare pentru starea declanșată.",
        "binding_overlap": "Un alt senzor folosește deja acest topic și această valoare.",
        "idFormat": "Folosește litere mici, cifre și liniuțe de subliniere pentru ID-ul senzorului.",
        "topic_too_broad": "Acel topic ar asculta întregul broker. Folosește un topic mai restrâns.",
        "mqtt_unavailable": "Puntea MQTT nu rulează. Activează mai întâi puntea MQTT în Managerul MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT nu a răspuns. Verifică topicul de bază și dacă Zigbee2MQTT rulează.",
        "mqtt_bridge_off": "Intrarea senzorilor MQTT este oprită. Pornește-o mai întâi.",
        "unknown_zone": "Acea zonă nu mai există. Alege alta.",
        "invalid_protection": "Alege cum ar trebui senzorul să-ți protejeze locuința.",
        "ha_mqtt_not_set_up": "Integrarea MQTT din Home Assistant nu este configurată. Adaugă-o mai întâi în Setări → Dispozitive și servicii.",
        "broker_disconnected": "Home Assistant nu este conectat la brokerul MQTT. Verifică brokerul și integrarea MQTT."
      },
      "listenEnded": "Ascultarea s-a oprit",
      "confirmed": "Ambele stări au fost confirmate.",
      "waiting": "Se așteaptă senzorul…",
      "done": "{{count}} de senzori adăugați.",
      "done_one": "{{count}} senzor adăugat.",
      "done_few": "{{count}} senzori adăugați.",
      "listening": "Se ascultă… {{seconds}} s rămase",
      "autoClears": "Revine singur după {{seconds}} s",
      "loadingDevices": "Se citește lista de dispozitive Zigbee2MQTT…",
      "noDevices": "Nu au fost găsiți senzori Zigbee2MQTT acceptați.",
      "willTurnOnInput": "Intrarea senzorilor MQTT va fi activată când salvezi.",
      "nothingHeard": "Nu s-a auzit nimic. Verifică tipul dispozitivului și ascultă din nou.",
      "triggerNow": {
        "openmqttgateway": "Acum declanșează senzorul: deschide ușa sau apasă butonul telecomenzii.",
        "rtl_433": "Acum declanșează senzorul: deschide ușa sau apasă butonul telecomenzii.",
        "generic": "Acum declanșează senzorul. Dispozitivele care trimit un mesaj apar mai jos.",
        "tasmota": "Acum declanșează senzorul: deschide ușa sau fereastra, sau apasă butonul.",
        "esphome": "Acum declanșează senzorul: deschide ușa sau fereastra, sau treci pe lângă senzorul de mișcare.",
        "shelly": "Acum declanșează senzorul: deschide ușa sau fereastra, sau treci pe lângă senzorul de mișcare.",
        "zigbee2mqtt": "Acum declanșează senzorul: deschide ușa sau fereastra, treci prin fața senzorului de mișcare sau apasă butonul.",
        "tasmota_rf": "Acum declanșează senzorul: deschide ușa sau apasă butonul telecomenzii. Senzorii RF își repetă codul de mai multe ori; este normal."
      },
      "unconfirmedNote": "A fost observată o singură stare. Poți continua, dar verifică mai întâi valorile.",
      "inputOff": "Intrarea senzorilor MQTT este oprită, deci senzorii MQTT nu pot ajunge încă la alarmă.",
      "doOpposite": "Acum fă opusul (închide ușa sau fereastra), pentru ca RUBISE să poată confirma ambele stări.",
      "ecosystemIntro": "De unde își trimite senzorul mesajele MQTT? RUBISE completează topicul și valorile pentru tine.",
      "importIntro": "Alege senzorii de adăugat. Fiecare primește câmpul de stare, valorile deschis/închis, disponibilitatea și bateria configurate pentru tine.",
      "secondCode": "Un alt cod ({{code}}) a sosit imediat după acesta. Dacă este un senzor de ușă cu coduri separate pentru deschis și închis, folosește-l drept cod de închis.",
      "readiness": {
        "blocked": {
          "input": "Intrarea senzorilor MQTT este oprită, deci senzorii MQTT nu pot ajunge încă la alarmă.",
          "broker": "Home Assistant nu poate ajunge acum la brokerul tău MQTT.",
          "haMqtt": "Integrarea MQTT din Home Assistant nu este încă configurată, deci RUBISE nu poate auzi niciun dispozitiv MQTT."
        },
        "haMqtt": {
          "fix": "Configurează MQTT",
          "label": "Integrarea MQTT din Home Assistant",
          "help": "Adaugă integrarea MQTT (de exemplu cu add-on-ul broker Mosquitto) în Setări → Dispozitive și servicii."
        },
        "title": "Înainte de a începe",
        "broker": {
          "fix": "Deschide setările MQTT",
          "label": "Conectat la brokerul MQTT",
          "help": "Verifică dacă brokerul rulează și dacă adresa, utilizatorul și parola integrării MQTT sunt corecte."
        },
        "input": {
          "label": "Intrarea senzorilor MQTT RUBISE",
          "help": "Pornește puntea MQTT și asocierile pe senzor."
        },
        "allReady": "MQTT este conectat, iar intrarea senzorilor este activată."
      },
      "test": {
        "waiting": "Se așteaptă senzorul…",
        "message": "un mesaj",
        "received": "Primit: {{state}}",
        "policyOff": "Ignorat când este armat: {{modes}}.",
        "policyInstant": "{{mode}}: alarma sună imediat.",
        "trigger": {
          "moment": "Acum declanșează-l o dată. RUBISE arată aici când îl aude.",
          "stateful": "Acum deschide-l și închide-l o dată. RUBISE arată aici când îl aude."
        },
        "policyNotify": "Notifică {{group}} oricând și nu declanșează niciodată alarma.",
        "policyDelay": "{{mode}}: ai {{seconds}} s să dezarmezi înainte să sune alarma.",
        "triggerMany": "Declanșează fiecare senzor o dată. Fiecare primește o bifă când RUBISE îl aude.",
        "sensorAlertsOn": "Alertele senzorilor erau oprite și acum sunt pornite, deci pot fi trimise notificări de pericol."
      },
      "protect": {
        "none": "Fără zonă",
        "suggested": "Sugerat",
        "notify": "Notifică-mă oricând",
        "noAlarmType": "Butoanele și telecomenzile nu declanșează niciodată alarma; folosește-le în Rețete.",
        "noneHelp": "Nerecomandat: senzorul contează în fiecare mod de armare, cu întârzierea la intrare proprie fiecărui mod.",
        "noneWarning": "Fără o zonă, acest senzor este activ în fiecare mod de armare: {{summary}}.",
        "noTargets": "Încă nu este nimeni în {{group}}, deci notificările nu ar ajunge nicăieri. Adaugă un telefon în Notificări.",
        "notifyHelp": "Nu declanșează niciodată alarma. Trimite o notificare către {{group}} ori de câte ori se declanșează, armat sau nu.",
        "introHazard": "Senzorii de fum, scurgeri și CO te notifică de obicei oricând, în loc să declanșeze alarma de efracție.",
        "intro": "Cum ar trebui acest senzor să-ți protejeze locuința? Linia de sub fiecare alegere arată ce face în fiecare mod de armare."
      }
    },
    "zonePolicy": {
      "off": "Oprit",
      "instant": "Instant",
      "delay": "{{seconds}} s pentru dezarmare",
      "unassignedWarning": "Fără zonă: activ în fiecare mod de armare, cu întârzierea proprie fiecărui mod. Alege o zonă în Zone.",
      "autoZone": "RUBISE a pus {{sensor}} în zona {{zone}} când a transmis prima dată.",
      "changeZone": "Schimbă zona"
    }
  },
  "history": {
    "title": "Istoric alarmă",
    "subtitle": "Jurnal de evenimente · activitatea senzorilor · reluare",
    "panelFailed": "Panoul Istoric alarmă nu s-a putut încărca",
    "loading": "Se încarcă...",
    "failedToLoad": "Încărcarea a eșuat",
    "failedToLoadData": "Încărcarea datelor a eșuat",
    "retry": "Reîncearcă",
    "refresh": "Reîmprospătează",
    "csvLabel": "CSV",
    "exportCsv": "Exportă CSV",
    "print": "Tipărește",
    "choosePrint": "Alege ce să tipărești",
    "theme": "Temă",
    "noDataTitle": "Încă nu există date",
    "noDataDetail": "Evenimentele vor apărea aici pe măsură ce sistemul tău de alarmă este folosit.",
    "newActivity": "A fost detectată activitate nouă a alarmei",
    "dismiss": "Închide",
    "tabs": {
      "timeline": "Cronologie",
      "timelineShort": "Oră",
      "alarms": "Alarme",
      "alarmsShort": "Alrm",
      "sensors": "Senzori",
      "sensorsShort": "Senz",
      "users": "Utilizatori",
      "usersShort": "Util",
      "heatmap": "Hartă termică",
      "heatmapShort": "Hartă",
      "maintenance": "Întreținere",
      "maintenanceShort": "Între"
    },
    "date": {
      "today": "Astăzi"
    },
    "common": {
      "unknown": "Necunoscut",
      "unknownMode": "Mod necunoscut",
      "unknownSensor": "Senzor necunoscut",
      "unknownAction": "acțiune necunoscută",
      "eventSingular": "{{count}} de evenimente",
      "eventSingular_one": "{{count}} eveniment",
      "eventSingular_few": "{{count}} evenimente",
      "eventPlural": "{{count}} de evenimente",
      "eventPlural_one": "{{count}} eveniment",
      "eventPlural_few": "{{count}} evenimente",
      "triggerSingular": "{{count}} de declanșări",
      "triggerSingular_one": "{{count}} declanșare",
      "triggerSingular_few": "{{count}} declanșări",
      "triggerPlural": "{{count}} de declanșări",
      "triggerPlural_one": "{{count}} declanșare",
      "triggerPlural_few": "{{count}} declanșări",
      "itemSingular": "{{count}} de elemente potrivite",
      "itemSingular_one": "{{count}} element potrivit",
      "itemSingular_few": "{{count}} elemente potrivite",
      "itemPlural": "{{count}} de elemente potrivite",
      "itemPlural_one": "{{count}} element potrivit",
      "itemPlural_few": "{{count}} elemente potrivite",
      "itemForDaySingular": "{{count}} de elemente potrivite pentru această zi",
      "itemForDaySingular_one": "{{count}} element potrivit pentru această zi",
      "itemForDaySingular_few": "{{count}} elemente potrivite pentru această zi",
      "itemForDayPlural": "{{count}} de elemente potrivite pentru această zi",
      "itemForDayPlural_one": "{{count}} element potrivit pentru această zi",
      "itemForDayPlural_few": "{{count}} elemente potrivite pentru această zi",
      "noEvents": "Niciun eveniment"
    },
    "themes": {
      "light": "Luminos",
      "dark": "Întunecat",
      "system": "Sistem"
    },
    "themeFamilies": {
      "current": "Tema curentă",
      "blue": "Albastru / Implicit",
      "noir": "Noir",
      "red": "Roșu",
      "gold": "Auriu",
      "green": "Verde",
      "pink": "Roz",
      "barebones": "Minimal"
    },
    "modes": {
      "disarmed": "Dezarmat",
      "armed_home": "Acasă",
      "armed_away": "Plecat",
      "armed_night": "Noapte",
      "armed_vacation": "Vacanță",
      "armed_custom_bypass": "Ocolire personalizată",
      "triggered": "Declanșat",
      "pending": "În așteptare",
      "arming": "Se armează"
    },
    "contexts": {
      "instant": "Instant",
      "triggered": "Declanșat"
    },
    "results": {
      "success": "succes",
      "failure": "eșec",
      "blocked": "blocat",
      "warn": "avertisment",
      "cancelled": "anulat"
    },
    "actions": {
      "arm_home": "Armare Acasă",
      "arm_away": "Armare Plecat",
      "arm_night": "Armare Noapte",
      "arm_vacation": "Armare Vacanță",
      "arm_custom_bypass": "Armare cu ocolire personalizată",
      "disarm": "Dezarmare",
      "set_pin": "Setare PIN",
      "set_delays": "Setare întârzieri",
      "failed_pin": "PIN eșuat",
      "locked_out": "Blocarea sistemului",
      "locked": "Respins (sistem blocat)",
      "command_pin_cancelled": "Introducerea PIN-ului anulată",
      "history_purge_recoverable": "Istoric șters",
      "history_cleanup": "Curățarea istoricului",
      "history_restore": "Istoric restaurat",
      "history_recovery_deleted": "Instantaneu de recuperare șters",
      "history_settings_update": "Setările istoricului actualizate",
      "armed_with_open_sensors": "Armat cu senzori deschiși",
      "entry_delay_started": "Întârzierea la intrare a început",
      "configuration_updated": "Configurație actualizată",
      "configuration_auto_configured": "Senzor configurat automat",
      "configuration_created": "Element de configurație creat",
      "configuration_deleted": "Element de configurație șters",
      "tag_run": "Etichetă folosită"
    },
    "timeline": {
      "filters": {
        "trigger": "Declanșarea alarmei",
        "trigger_event": "Senzor declanșat",
        "sensor": "Eveniment de senzor",
        "user": "Armare / Dezarmare",
        "system": "Sistem"
      },
      "types": {
        "trigger": "Declanșarea alarmei",
        "trigger_event": "Senzor declanșat",
        "sensor": "Eveniment de senzor",
        "user": "Acțiunea utilizatorului",
        "system": "Eveniment de sistem"
      },
      "openCalendar": "Deschide calendarul",
      "calendar": "Calendar",
      "noMatchingEvents": "Niciun eveniment nu corespunde filtrelor curente.",
      "replay": "Reluare",
      "session": "Sesiune",
      "details": {
        "mode": "Mod",
        "sensor": "Senzor",
        "events": "Evenimente",
        "closed": "Închis",
        "zone": "Zonă",
        "context": "Context",
        "id": "ID",
        "type": "Tip",
        "event": "Eveniment",
        "state": "Stare",
        "time": "Oră",
        "user": "Utilizator",
        "action": "Acțiune",
        "result": "Rezultat",
        "details": "Detalii"
      }
    },
    "alarms": {
      "noTriggers": "Încă nu a fost înregistrată nicio declanșare a alarmei.",
      "noSubEvents": "Niciun sub-eveniment înregistrat."
    },
    "sensors": {
      "noActivity": "Încă nu a fost înregistrată nicio activitate a senzorilor."
    },
    "users": {
      "noActivity": "Încă nu a fost înregistrată nicio activitate a utilizatorilor.",
      "correctPinLockout": "PIN corect - blocare aplicată",
      "failedAttemptBefore": "{{count}} de încercări eșuate înainte de codul corect",
      "failedAttemptBefore_one": "{{count}} încercare eșuată înainte de codul corect",
      "failedAttemptBefore_few": "{{count}} încercări eșuate înainte de codul corect",
      "failedAttemptsBefore": "{{count}} de încercări eșuate înainte de codul corect",
      "failedAttemptsBefore_one": "{{count}} încercare eșuată înainte de codul corect",
      "failedAttemptsBefore_few": "{{count}} încercări eșuate înainte de codul corect",
      "timestamp": "Marcaj de timp",
      "userId": "ID utilizator",
      "details": "Detalii",
      "pinEntered": "PIN introdus",
      "digits": "{{count}} de cifre",
      "digits_one": "{{count}} cifră",
      "digits_few": "{{count}} cifre",
      "note": "Notă",
      "validPinRejected": "PIN valid respins - blocarea sistemului este activă",
      "unknown": "Necunoscut",
      "pinFailures": "Eșecuri de PIN",
      "episode": "episodul {{number}}",
      "attemptSingular": "{{count}} de încercări",
      "attemptSingular_one": "{{count}} încercare",
      "attemptSingular_few": "{{count}} încercări",
      "attemptPlural": "{{count}} de încercări",
      "attemptPlural_one": "{{count}} încercare",
      "attemptPlural_few": "{{count}} încercări",
      "lockedDuration": "blocat {{duration}}",
      "noLockout": "fără blocare",
      "failedAttempts": "Încercări eșuate",
      "systemLocked": "Sistem blocat",
      "duringLockout": "În timpul blocării",
      "correctPin": "PIN corect",
      "accessRejected": "Acces respins",
      "correctPinBadge": "PIN CORECT"
    },
    "heatmap": {
      "noData": "Nu există date de senzori disponibile pentru harta termică.",
      "activeSensors": "Senzori activi",
      "events": "Evenimente",
      "anomalies": "Anomalii",
      "days": "{{count}} de zile",
      "days_one": "{{count}} zi",
      "days_few": "{{count}} zile",
      "sensor": "Senzor",
      "eventSingular": "{{count}} de evenimente",
      "eventSingular_one": "{{count}} eveniment",
      "eventSingular_few": "{{count}} evenimente",
      "eventPlural": "{{count}} de evenimente",
      "eventPlural_one": "{{count}} eveniment",
      "eventPlural_few": "{{count}} evenimente",
      "noEvents": "niciun eveniment",
      "anomaly": "Anomalie",
      "lastSeen": "Văzut ultima dată",
      "avgInterval": "Interval mediu",
      "samples": "Eșantioane",
      "pattern": "Tipar",
      "activeDays": "Zile active",
      "totalEvents": "Total evenimente",
      "stateBreakdown": "Defalcarea stărilor",
      "lessThanOneDay": "< 1 zi",
      "avgDays": "{{count}} de zile",
      "avgDays_one": "{{count}} zi",
      "avgDays_few": "{{count}} zile",
      "inRange": "{{count}} în interval",
      "inRange_one": "{{count}} în interval",
      "inRange_few": "{{count}} în interval",
      "activeInRange": "Activi în interval",
      "trackedAnalytics": "Analize urmărite",
      "hiddenRows": "Rânduri ascunse",
      "showAllAnalytics": "Arată toate rândurile de analiză",
      "showAllAnalyticsHelp": "Include rândurile de analiză urmărite chiar dacă senzorul nu a avut activitate în intervalul selectat.",
      "hide": "Ascunde",
      "hideFromHeatmap": "Ascunde din harta termică",
      "noActivityInRange": "Niciun senzor nu a avut activitate în intervalul selectat de {{days}} zile. Folosește Arată toate rândurile de analiză pentru a verifica senzorii urmăriți mai vechi.",
      "status": {
        "current": "Curent",
        "inactive": "Inactiv",
        "removed": "Eliminat",
        "history_only": "Doar istoric",
        "analytics_only": "Doar analiză",
        "hidden": "Ascuns"
      }
    },
    "calendar": {
      "previousMonth": "Luna anterioară",
      "nextMonth": "Luna următoare",
      "close": "Închide",
      "latest": "Cele mai recente",
      "activeDaySingular": "{{count}} de zile active în această lună",
      "activeDaySingular_one": "{{count}} zi activă în această lună",
      "activeDaySingular_few": "{{count}} zile active în această lună",
      "activeDayPlural": "{{count}} de zile active în această lună",
      "activeDayPlural_one": "{{count}} zi activă în această lună",
      "activeDayPlural_few": "{{count}} zile active în această lună",
      "noActivityThisMonth": "Nicio activitate în această lună",
      "jumpHere": "{{date}} - sari aici",
      "weekdays": {
        "su": "Du",
        "mo": "Lu",
        "tu": "Ma",
        "we": "Mi",
        "th": "Jo",
        "fr": "Vi",
        "sa": "Sâ",
        "mon": "Lun",
        "tue": "Mar",
        "wed": "Mie",
        "thu": "Joi",
        "fri": "Vin",
        "sat": "Sâm",
        "sun": "Dum"
      }
    },
    "replay": {
      "title": "Mod reluare",
      "stop": "Oprește",
      "noEvents": "Niciun eveniment de reluat."
    },
    "printDialog": {
      "title": "Tipărește {{title}}",
      "description": "Alege zilele și tipurile de elemente de inclus înainte de generarea previzualizării de tipărire.",
      "allDays": "Toate zilele",
      "latest7": "Ultimele 7 zile",
      "latest30": "Ultimele 30 de zile",
      "clearDays": "Șterge zilele",
      "allTypes": "Toate {{type}}",
      "clearTypes": "Șterge {{type}}",
      "daysHelp": "Restrânge arhiva doar la datele pe care le vrei efectiv pe hârtie.",
      "typesHelp": "Păstrează doar categoriile de rânduri care contează pentru acest raport.",
      "noFilters": "Această filă nu oferă în prezent filtre suplimentare de tipărire, așa că se va tipări întreaga vizualizare.",
      "cancel": "Anulează",
      "print": "Tipărește",
      "defaultRecentNote": "Implicit se folosesc ultimele 7 zile, pentru ca previzualizarea de tipărire să rămână ușoară. Comută pe toate zilele oricând ai nevoie de arhiva completă.",
      "allRowsSummary": "Toate rândurile din fila curentă",
      "allDaysSummary": "toate zilele",
      "allTypesSummary": "toate tipurile de elemente",
      "unableToPrepare": "Filtrele de tipărire nu au putut fi pregătite",
      "printFailed": "Tipărirea a eșuat",
      "noDataForView": "Nu există date pentru această vizualizare.",
      "documentTitle": "Istoric alarmă - {{title}}",
      "eventLog": "Jurnalul de evenimente RUBISE Home Alarm",
      "printed": "Tipărit {{time}}",
      "rows": "Rânduri: {{count}}",
      "rows_one": "Rânduri: {{count}}",
      "rows_few": "Rânduri: {{count}}",
      "footer": "Generat de panoul Istoric RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Cronologie",
      "alarms": "Alarme",
      "sensors": "Senzori",
      "users": "Utilizatori",
      "heatmap": "Hartă termică ({{days}} zile)",
      "days": "Zile",
      "itemTypes": "Tipuri de elemente",
      "timelineItemTypes": "Tipuri de elemente din cronologie",
      "alarmItemTypes": "Tipuri de elemente de alarmă",
      "sensorEventTypes": "Tipuri de evenimente de senzor",
      "userActionTypes": "Tipuri de acțiuni ale utilizatorilor",
      "daysColumns": "Zile / coloane",
      "sensorStatus": "Starea senzorilor",
      "triggerSummary": "Rezumatul declanșărilor",
      "anomalySensors": "Senzori cu anomalii",
      "activeSensors": "Senzori activi",
      "idleSensors": "Senzori inactivi",
      "statusAnomaly": "Anomalie",
      "statusActive": "Activ",
      "statusIdle": "Inactiv"
    },
    "csv": {
      "ts": "Marcaj de timp",
      "type": "Tip",
      "title": "Titlu",
      "start": "Început",
      "mode": "Mod",
      "initialSensor": "Senzorul inițial",
      "eventTs": "Marcajul de timp al evenimentului",
      "eventSensor": "Senzorul evenimentului",
      "zone": "Zonă",
      "context": "Context",
      "day": "Zi",
      "sensorId": "ID senzor",
      "sensorName": "Numele senzorului",
      "sensorType": "Tipul senzorului",
      "event": "Eveniment",
      "state": "Stare",
      "userId": "ID utilizator",
      "userName": "Numele utilizatorului",
      "action": "Acțiune",
      "result": "Rezultat",
      "details": "Detalii",
      "time": "Oră",
      "sensor": "Senzor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Văzut ultima dată",
      "status": "Stare"
    },
    "maintenance": {
      "title": "Întreținerea istoricului",
      "description": "Curăță activitatea veche, gestionează păstrarea și recuperează modificările recente de întreținere. Cronologia rămâne vizualizarea principală a istoricului.",
      "adminPin": "PIN de administrator",
      "retention": {
        "title": "Politica de păstrare",
        "description": "Alege cât timp păstrează RUBISE istoricul vizibil și instantaneele de recuperare. Păstrarea este blocată la 30 de zile sau mai mult, cu excepția evenimentelor de securitate, care pot fi păstrate pentru totdeauna cu -1.",
        "security": "Zile de păstrare a evenimentelor de securitate",
        "foreverHint": "Folosește -1 pentru a păstra evenimentele de securitate pentru totdeauna. Orice altă valoare este menținută la 30 de zile sau mai mult.",
        "sensorActivity": "Zile de păstrare a activității senzorilor",
        "heatmap": "Zile de păstrare a analizelor hărții termice",
        "recovery": "Zile de ștergere recuperabilă",
        "minimumHelp": "Minimum 30 de zile.",
        "recoveryHelp": "Minimum 30 de zile. Instantaneele de recuperare expiră conform acestei politici de păstrare și nu sunt șterse manual de aici.",
        "flushInterval": "Salvează istoricul la fiecare (secunde)",
        "flushIntervalHelp": "2-60 de secunde; implicit 10. O pierdere de curent poate face să se piardă istoricul informativ nesalvat. Contoarele de securitate și confirmările sunt salvate imediat.",
        "mergeInterval": "Îmbină istoricul la fiecare (minute)",
        "mergeIntervalHelp": "1-1440 de minute; implicit 15. Salvările în jurnal continuă în timpul îmbinărilor.",
        "rfLearningHelp": "Aceste intervale se aplică și învățării RF. Păstrarea istoricului nu șterge datele de antrenament RF."
      },
      "counts": {
        "visibleEvents": "Evenimente vizibile",
        "alarmTriggers": "Declanșări ale alarmei",
        "sensorActivity": "Activitatea senzorilor",
        "sensorProfiles": "Profiluri de senzori",
        "visible_events": "Evenimente vizibile",
        "activity_days": "Zile de activitate",
        "activity_events": "Evenimente de activitate",
        "user_activity_days": "Zile de activitate a utilizatorilor",
        "user_events": "Evenimente ale utilizatorilor",
        "alarm_triggers": "Declanșări ale alarmei",
        "alarm_trigger_events": "Evenimente de declanșare",
        "sensor_stats": "Profiluri de senzori",
        "activity_sessions": "Sesiuni de activitate",
        "heatmap_analytics": "Analizele hărții termice",
        "security_events": "Evenimente de securitate",
        "internalDiagnostics": "Diagnosticare internă"
      },
      "scopes": {
        "sensorActivity": "Activitatea senzorilor",
        "sensorActivityHelp": "Elimină rândurile vechi de activitate a senzorilor din Cronologie și Senzori.",
        "heatmapAnalytics": "Analizele hărții termice",
        "heatmapAnalyticsHelp": "Elimină analizele vechi ale profilurilor senzorilor din Harta termică.",
        "securityEvents": "Evenimente de securitate",
        "securityEventsHelp": "Include declanșările alarmei și rândurile de audit ale utilizatorilor/administratorilor. Folosește doar pentru întreținere deliberată."
      },
      "cleanup": {
        "title": "Asistent de curățare",
        "description": "Previzualizează înregistrările vechi înainte de curățare. Un instantaneu de recuperare este creat înainte de a elimina ceva.",
        "olderThan": "Elimină înregistrările mai vechi de (zile)",
        "securityWarning": "Istoricul de securitate este sensibil din perspectiva auditului. Include-l doar când vrei intenționat să cureți înregistrările vechi ale alarmei și ale utilizatorilor.",
        "confirmSecurity": "Înțeleg că această curățare include evenimentele de securitate.",
        "olderThanHelp": "Minimum 14 zile. Previzualizează mai întâi pentru a confirma exact ce va fi eliminat.",
        "fullWarning": "Această curățare ar elimina tot Istoricul vizibil în prezent. Folosește doar când vrei deliberat o curățare asemănătoare cu o ștergere totală.",
        "confirmFull": "Înțeleg că această curățare va elimina tot Istoricul vizibil în prezent."
      },
      "purge": {
        "title": "Ștergere recuperabilă",
        "description": "Șterge imediat Istoricul vizibil, păstrând un instantaneu de recuperare pe durata ferestrei de recuperare configurate.",
        "warning": "Aceasta ascunde imediat datele curente ale panoului Istoric. Un instantaneu de recuperare este păstrat temporar, ca să-l poți restaura din această filă.",
        "confirm": "Înțeleg că aceasta va șterge acum Istoricul vizibil.",
        "confirmHelp": "Instantaneul de recuperare rămâne disponibil până când politica de păstrare îl expiră.",
        "quotaTitle": "Limita lunară de ștergeri",
        "quotaHelp": "Au rămas {{remaining}} din {{limit}} ștergeri recuperabile pentru {{month}}.",
        "quotaBlocked": "Limita lunară de ștergeri recuperabile a fost atinsă. Instantaneele noi de ștergere sunt blocate până luna viitoare."
      },
      "preview": {
        "title": "Previzualizare",
        "cutoff": "{{total}} element(e) ar fi afectate pentru înregistrările mai vechi de {{days}} zile.",
        "total": "{{total}} element(e) ar fi afectate."
      },
      "recovery": {
        "title": "Instantanee de recuperare",
        "description": "Instantaneele sunt create înainte de ștergerea recuperabilă sau de curățare și expiră automat.",
        "snapshotTitle": "Instantaneul {{id}}",
        "created": "Creat {{time}}",
        "expires": "Expiră {{time}}",
        "empty": "Nu sunt disponibile instantanee de recuperare.",
        "additiveHelp": "Restaurarea este aditivă: îmbină rândurile recuperate înapoi în Istoricul curent, fără a înlocui intrările mai noi.",
        "retentionManagedHelp": "Instantaneele sunt eliminate doar de politica de păstrare, nu din această interfață de întreținere."
      },
      "actions": {
        "saveSettings": "Salvează setările de păstrare",
        "previewCleanup": "Previzualizează curățarea",
        "runCleanup": "Rulează curățarea",
        "previewPurge": "Previzualizează ștergerea",
        "purgeVisible": "Șterge istoricul vizibil",
        "restoreMerge": "Restaurare prin îmbinare",
        "restoreReplace": "Restaurare prin înlocuire",
        "deleteSnapshot": "Șterge instantaneul",
        "restoreSnapshot": "Restaurează instantaneul"
      },
      "messages": {
        "settingsSaved": "Setările istoricului au fost salvate.",
        "purgeComplete": "Istoricul vizibil a fost șters, iar recuperarea este disponibilă.",
        "cleanupComplete": "Curățarea istoricului s-a finalizat.",
        "restoreComplete": "Instantaneul de recuperare a fost restaurat.",
        "snapshotDeleted": "Instantaneul de recuperare a fost șters.",
        "heatmapSensorUnhidden": "Rândul din harta termică a fost restaurat."
      },
      "errors": {
        "noHass": "API-ul Home Assistant nu este pregătit.",
        "loadFailed": "Încărcarea datelor de întreținere a istoricului a eșuat.",
        "saveFailed": "Salvarea setărilor istoricului a eșuat.",
        "previewFailed": "Previzualizarea acțiunii de întreținere a eșuat.",
        "purgeFailed": "Ștergerea istoricului vizibil a eșuat.",
        "cleanupFailed": "Rularea curățării a eșuat.",
        "restoreFailed": "Restaurarea instantaneului de recuperare a eșuat.",
        "deleteFailed": "Ștergerea instantaneului de recuperare a eșuat.",
        "heatmapDisplayFailed": "Actualizarea setărilor de afișare a hărții termice a eșuat."
      },
      "adminPinAction": "PIN de administrator pentru acțiuni protejate",
      "adminPinActionHelp": "Necesar pentru a salva setările, a rula curățarea, a șterge istoricul vizibil sau a restaura instantanee. Acțiunile de previzualizare nu au nevoie de PIN.",
      "pinRequired": "Introdu un PIN de administrator pentru a rula această acțiune protejată.",
      "heatmapDisplay": {
        "title": "Afișarea hărții termice",
        "description": "Gestionează ce rânduri de analiză apar în Harta termică, fără a șterge istoricul sau analizele senzorilor.",
        "explanation": "Harta termică afișează acum implicit senzorii cu activitate în intervalul selectat. Rândurile ascunse sunt ascunse doar din afișare; istoricul alarmei și analizele hărții termice rămân disponibile până când curățarea la păstrare le elimină.",
        "analyticsRetentionHelp": "Păstrarea analizelor hărții termice este controlată de politica de păstrare de mai sus și este independentă de intervalul de vizualizare de 7/14/30 de zile al Hărții termice.",
        "hiddenTitle": "Rânduri ascunse din harta termică",
        "hiddenEmpty": "Niciun rând din harta termică nu este ascuns.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Arată din nou"
      }
    },
    "appearancePreview": {
      "alarm": "Declanșarea alarmei",
      "sensor": "Activitatea senzorilor",
      "user": "Acțiunea utilizatorului",
      "title": "Previzualizarea aspectului"
    },
    "eventColorModes": {
      "themed": "Potrivește cu tema selectată",
      "semantic": "Păstrează culorile categoriilor"
    },
    "appearance": "Aspect",
    "themeFamily": "Tema de culori",
    "navigation": "Vizualizarea istoricului",
    "eventColors": "Culorile evenimentelor",
    "search": "Caută în istoric",
    "colorMode": "Mod luminos și întunecat",
    "appearanceDescriptions": {
      "semantic": "Păstrează culori distincte pentru alarmă, senzor și utilizator, astfel încât categoriile de evenimente să rămână imediat recognoscibile.",
      "themed": "Folosește tema de culori selectată pentru accentele evenimentelor, păstrând etichetele, pictogramele și textul accesibil.",
      "family": "Schimbă suprafețele panoului, marginile, accentele, graficele și controalele selectate, fără a schimba sensul evenimentelor."
    },
    "searchPlaceholder": "Caută după nume, acțiuni, senzori, moduri și rezultate"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarmă declanșată",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarmă armată",
      "message": "Mod: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarmă armată",
      "message": "{{user_name}} a armat alarma · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarmă dezarmată",
      "message": "Sistem dezarmat"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarmă dezarmată",
      "message": "{{user_name}} a dezarmat alarma"
    },
    "failed_pin": {
      "title": "⚠️ Încercare de PIN eșuată",
      "message": "Posibil acces neautorizat"
    },
    "locked_out": {
      "title": "🔒 Sistem blocat",
      "message": "Prea multe încercări. Blocat pentru {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Alertă SOS / Constrângere",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor tăcut",
      "message": "{{sensor}} inactiv de {{days}} zile"
    },
    "sensor_alert": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor}} a detectat activitate"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor_name}} a fost deschis"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor_name}} a detectat mișcare"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor_name}} a detectat apă"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor_name}} a detectat fum"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alertă de senzor",
      "message": "{{sensor_name}} a detectat gaz"
    },
    "sensor_alert_test": {
      "title": "🧪 Alertă de test",
      "message": "Test al regulii {{rule_name}}. Alarma nu a fost declanșată."
    },
    "alarm_still_active": {
      "title": "🚨 Alarma este încă activă",
      "message": "Alarma este activă de {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Escaladarea alarmei",
      "message": "Alarma este încă activă după {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Escaladare SOS",
      "message": "Un incident SOS / Constrângere este încă activ după {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Escaladare SOS",
      "message": "Un incident SOS / Constrângere este încă activ după {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarmă declanșată",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Urgență SOS activă",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Urgență SOS activă",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Dezarmare acceptată",
      "message": "Alarma a fost dezarmată din acțiunea notificării."
    },
    "alarm_action_disarm_rejected": {
      "title": "Dezarmare respinsă",
      "message": "Alarma nu a putut fi dezarmată din acțiunea notificării."
    },
    "sos_action_clear_accepted": {
      "title": "SOS rezolvat",
      "message": "Incidentul SOS a fost rezolvat."
    },
    "sos_action_clear_rejected": {
      "title": "Rezolvarea SOS a fost respinsă",
      "message": "Incidentul SOS nu a putut fi rezolvat."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS confirmat",
      "message": "Incidentul SOS a fost confirmat. Rezolvă-l când urgența s-a încheiat."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Confirmarea SOS a fost respinsă",
      "message": "Incidentul SOS nu a putut fi confirmat."
    },
    "notification_action_expired": {
      "title": "Acțiunea a expirat",
      "message": "Această acțiune de notificare fără PIN a expirat. Deschide RUBISE Home Alarm pentru starea curentă."
    },
    "notification_action_no_longer_applies": {
      "title": "Acțiunea nu se mai aplică",
      "message": "Această acțiune de notificare nu se mai potrivește cu starea curentă a alarmei sau a incidentului."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarma este încă declanșată",
      "message": "Alarma este declanșată de {{duration_text}}. Ultimul senzor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarma este încă declanșată",
      "message": "Alarma este declanșată de {{duration_text}}. Ultimul senzor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {{incident_id}} este activ de {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {{incident_id}} este activ de {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {{incident_id}} este activ de {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {{incident_id}} este activ de {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Întârzierea la intrare a început",
      "message": "{{sensor_name}} a fost deschis cât timp starea era {{alarm_state_label}}. Dezarmează în {{remaining_text}} pentru a preveni alarma."
    },
    "entry_delay_started_actionable": {
      "title": "Întârzierea la intrare a început",
      "message": "{{sensor_name}} a fost deschis cât timp starea era {{alarm_state_label}}. Dezarmează în {{remaining_text}} pentru a preveni alarma."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Întârzierea la intrare a fost dezarmată",
      "message": "Avertismentul întârzierii la intrare a fost dezarmat."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Dezarmarea în întârzierea la intrare a fost respinsă",
      "message": "Avertismentul întârzierii la intrare nu a putut fi dezarmat din acțiunea notificării."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armare rapidă disponibilă",
      "message": "{{departure_entity_name}} a plecat de Acasă. Atinge pentru a arma alarma în modul {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Armezi alarma?",
      "message": "{{rule_name}} cere armarea alarmei în modul {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarmă armată {{mode_label}}",
      "message": "Alarmă armată prin plecarea telefonului la {{time}}, după plecarea {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Cererea de armare nu a fost aplicată",
      "message": "Alarma este deja armată în modul {{current_mode}}. Dezarmează și rearmează pentru a schimba modul."
    },
    "phone_departure_arm_failed": {
      "title": "Armarea la plecare a eșuat",
      "message": "Modul {{mode_label}} nu a putut fi cerut după plecare. Motiv: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armarea la plecare a fost omisă",
      "message": "{{profile_name}} nu a cerut armarea. Motiv: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Cererea de armare nu a fost aplicată",
      "message": "Alarma este deja armată în modul {{current_mode}}. Dezarmează și rearmează pentru a schimba modul."
    },
    "sensor_battery_low": {
      "title": "🪫 Baterie descărcată",
      "message": "Bateria senzorului {{sensor}} este descărcată"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{{sensor}} a încetat să raporteze"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaj la senzor",
      "message": "{{sensor}} raportează sabotaj"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena a fost oprită",
      "message": "Sirena a fost oprită. Alarma este încă declanșată."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena nu a fost oprită",
      "message": "Sirena nu a putut fi oprită din acțiunea notificării."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armat cu senzori deschiși",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Dimensiunea cardului",
        "description": "Scalează cardul de alarmă din Prezentare generală pentru tablouri de bord, tablete sau panouri de perete.",
        "custom": "Personalizată",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Afișare SOS / Constrângere",
        "description": "Controlează cum afișează Smart Alarm Card incidentele de urgență active. Constrângerea silențioasă rămâne ascunsă dacă nu este activată explicit.",
        "showSosIncidents": {
          "label": "Afișează incidentele SOS",
          "description": "Afișează pe card incidentele SOS vizibile sau cu panică sonoră."
        },
        "showDuressIncidents": {
          "label": "Afișează incidentele de constrângere",
          "description": "Afișează pe acest card incidentele de constrângere silențioasă. Lasă dezactivat pentru tablouri de bord comune sau publice."
        },
        "showButton": {
          "label": "Afișează butonul SOS vizibil",
          "description": "Adaugă un buton SOS cu confirmare prin apăsare lungă. Este dezactivat implicit pentru a evita acțiunile de panică accidentale."
        },
        "holdSeconds": {
          "label": "Durata apăsării butonului SOS",
          "description": "Cât timp trebuie ținut apăsat butonul SOS vizibil înainte să apară confirmarea."
        },
        "showAcknowledge": {
          "label": "Afișează acțiunea de preluare",
          "description": "Permite cardului să preia incidentele active atunci când politica backend o permite."
        },
        "showClear": {
          "label": "Afișează acțiunea de rezolvare",
          "description": "Permite cardului să rezolve incidentele active atunci când politica backend o permite."
        }
      }
    },
    "editor": {
      "size": "Dimensiunea cardului",
      "custom": "Personalizată",
      "customSize": "Dimensiune personalizată",
      "theme": "Temă",
      "matchThemeElements": "Potrivește controalele la temă",
      "themeGlow": "Strălucirea temei",
      "everyday": "Zilnic",
      "appearance": "Aspect",
      "changed": "Modificat",
      "showHeaderIcon": "Afișează pictograma din antet",
      "pinTakeoverEnabled": "Ecran de confirmare PIN",
      "pinTakeoverTimeout": "Expirarea confirmării PIN",
      "keypadButtonSize": "Dimensiunea butoanelor tastaturii",
      "keypadDensity": "Spațierea tastaturii",
      "advancedKeypad": "Opțiuni tastatură",
      "keypadMode": "Comportamentul tastaturii",
      "activeSensorLimit": "Senzori activi afișați",
      "recentActivityLimit": "Activitate recentă afișată",
      "general": "General",
      "entity": "Entitate",
      "name": "Nume",
      "content": "Conținut",
      "keypadPin": "Tastatură și PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Mică",
        "medium": "Medie",
        "large": "Mare",
        "xl": "Foarte mare",
        "custom": "Personalizată"
      },
      "density": {
        "compact": "Compact",
        "balanced": "Echilibrat",
        "comfortable": "Confortabil"
      }
    },
    "takeover": {
      "title": "Confirmă comanda",
      "prompt": "Introdu un PIN valid pentru a confirma {{action}}.",
      "cancel": "Anulează",
      "ok": "OK",
      "timeout": "Se anulează în {{seconds}}s",
      "accepted": "Comandă acceptată",
      "cancelled": "Introducerea PIN-ului a fost anulată",
      "expired": "Introducerea PIN-ului a expirat",
      "invalidPin": "PIN invalid",
      "lockedOut": "Blocat",
      "commandRejected": "Comandă respinsă"
    },
    "layouts": {
      "monitorLabel": "Monitor de senzori",
      "recentCount": "{{count}} de recente",
      "recentCount_one": "{{count}} recentă",
      "recentCount_few": "{{count}} recente"
    },
    "sos": {
      "title": "Incident SOS activ",
      "duressTitle": "Incident de urgență activ",
      "active": "Activ",
      "acknowledged": "Preluat",
      "activeFor": "activ de {{time}}",
      "source": "Sursă: {{source}}",
      "acknowledge": "Preia",
      "acknowledgeWithPin": "Preia cu PIN",
      "clear": "Rezolvă",
      "clearWithPin": "Rezolvă cu PIN",
      "acknowledgeCommand": "Preia incidentul SOS",
      "clearCommand": "Rezolvă incidentul SOS",
      "noActiveIncident": "Niciun incident SOS activ",
      "button": "SOS",
      "buttonAria": "Ține apăsat pentru a porni urgența SOS",
      "buttonHold": "Ține {{seconds}}s",
      "behaviors": {
        "silent_duress": "Constrângere silențioasă",
        "silent_disarm": "Constrângere silențioasă",
        "loud_panic": "Panică sonoră",
        "incident_only": "Doar incident",
        "trigger_alarm": "Declanșează alarma",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Ultima activitate:",
      "lastActivityShortLabel": "Ultima:"
    },
    "more": {
      "showAll": "Afișează toate",
      "back": "Înapoi",
      "close": "Închide",
      "recentActivityTitle": "Activitate recentă",
      "activeSensorsTitle": "Senzori activi",
      "count": "{{count}} de elemente",
      "count_one": "{{count}} element",
      "count_few": "{{count}} elemente"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Ora activității",
        "elapsed": "Cât timp în urmă",
        "clock": "Ora exactă",
        "both": "Ambele"
      },
      "moreViewMode": {
        "label": "Vizualizare detalii",
        "takeover": "Ecranul cardului",
        "dialog": "Fereastră pop-up"
      },
      "iconUrl": {
        "label": "URL pictogramă personalizată",
        "description": "URL de imagine opțional. Dacă nu este disponibil, se folosește emblema RUBISE."
      },
      "hiddenAction": {
        "title": "Acțiune ascunsă",
        "enabled": "Activează acțiunea ascunsă",
        "description": "Gest ascuns opțional pentru acțiuni de urgență/SOS, fără un buton SOS vizibil.",
        "gesture": "Gest",
        "gestures": {
          "disabled": "Dezactivat",
          "cornerTopLeft": "Ține apăsat colțul din stânga sus",
          "cornerTopRight": "Ține apăsat colțul din dreapta sus",
          "cornerBottomLeft": "Ține apăsat colțul din stânga jos",
          "cornerBottomRight": "Ține apăsat colțul din dreapta jos",
          "holdDisarm": "Ține apăsat Dezarmează",
          "holdPinButton": "Ține apăsat un buton al tastaturii"
        },
        "holdSeconds": "Durata apăsării",
        "pinButton": "Buton al tastaturii",
        "confirm": "Cere confirmare",
        "disarmWarning": "Dacă Dezarmează deschide confirmarea prin PIN, configurează ca rezervă un gest cu buton al tastaturii."
      }
    },
    "hiddenAction": {
      "ready": "Acțiune pregătită",
      "confirm": "Confirmă",
      "cancel": "Anulează",
      "sent": "Acțiune trimisă",
      "failed": "Acțiunea a eșuat",
      "prompt": "Confirmă această acțiune sau anulează-o."
    },
    "credentialAuth": {
      "ready": "{{user}} autentificat",
      "nextAction": "Următoarea acțiune permisă de armare sau dezarmare va folosi acest credențial."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Înregistrează resursa cardului personalizat RUBISE, apoi repornește sau reîncarcă Home Assistant înainte de a adăuga cardul în tabloul de bord.",
      "resource": {
        "title": "Resursa cardului",
        "register": "Înregistrează resursa Smart Card",
        "check": "Verifică resursa",
        "installed": "Instalată",
        "missing": "Lipsește",
        "reloadRequired": "Înregistrată",
        "manualRequired": "Configurare manuală necesară",
        "unknown": "Necunoscută",
        "registered": "Înregistrată",
        "refreshNotice": "Resursa a fost înregistrată. Repornește sau reîncarcă Home Assistant înainte de a adăuga cardul RUBISE în editorul tabloului de bord.",
        "reloadNotice": "Repornește sau reîncarcă Home Assistant înainte de a adăuga cardul RUBISE în editorul tabloului de bord.",
        "refreshHelp": "Dacă cardul nu apare în selectorul de carduri, repornește sau reîncarcă Home Assistant, apoi redeschide editorul tabloului de bord.",
        "refreshButton": "Reîncarcă Home Assistant",
        "refreshConfirm": "Reîncarci Home Assistant acum? Modificările nesalvate ale tabloului de bord se pot pierde."
      },
      "suggestions": {
        "title": "Sugestii de configurare",
        "expert": {
          "title": "Expert",
          "description": "Înregistrează resursa cardului, apoi adaugă manual cardul în orice tablou de bord."
        },
        "recommended": {
          "title": "Recomandat",
          "description": "Folosește cardul smart RUBISE ca principal card de alarmă. Adaugă-l manual în Prezentare generală după înregistrarea resursei. Poți elimina sau ascunde singur cardul de alarmă implicit din Home Assistant dacă vrei un singur card vizibil."
        },
        "compatibility": {
          "title": "Compatibilitate",
          "description": "Folosește ambele carduri. Păstrează vizibil cardul de alarmă implicit din Home Assistant și adaugă lângă el cardul smart RUBISE."
        }
      },
      "manual": {
        "title": "Configurare manuală a cardului",
        "subtitle": "URL-ul resursei și un exemplu YAML pentru configurare avansată/manuală.",
        "resourceUrl": "URL resursă",
        "resourceType": "Tip resursă",
        "module": "Modul JavaScript",
        "cardYaml": "YAML card",
        "copyResource": "Copiază URL-ul resursei",
        "copyYaml": "Copiază YAML-ul cardului",
        "copied": "Copiat"
      }
    },
    "header": {
      "title": "Card de alarmă",
      "description": "Înregistrează resursa cardului RUBISE, repornește sau reîncarcă Home Assistant, apoi adaugă și configurează fiecare card RUBISE din editorul de carduri al tabloului de bord.",
      "guidance": "Fiecare card din tabloul de bord poate avea propriul aspect, dimensiune, temă, comportament al tastaturii și afișare a senzorilor. Setările per card au prioritate."
    }
  },
  "notificationsHelp": {
    "tab": "Ajutor",
    "copy": "Copiază",
    "sections": {
      "rules": "Reguli",
      "groups": "Grupuri",
      "general": "General",
      "devices": "Dispozitive",
      "escalation": "Escaladare",
      "editor": "Editor de mesaje",
      "testing": "Listă de verificare pentru testare",
      "troubleshooting": "Depanare",
      "history": "Istoricul notificărilor",
      "security": "Confidențialitate și securitate",
      "overview": "Cum funcționează notificările",
      "actionable": "Notificări cu acțiuni",
      "reminders": "Mementouri pentru alarma încă declanșată",
      "quickSetup": "Configurare completă",
      "transports": "Tipuri de destinații și compatibilitate"
    },
    "copied": "Copiat",
    "historyResults": {
      "failed": {
        "title": "Eșuat",
        "description": "RUBISE a încercat cererea, dar aceasta a eșuat sau a expirat. Explicația este sanitizată."
      },
      "skipped": {
        "title": "Omis",
        "description": "RUBISE nu a trimis intenționat această destinație, deoarece era dezactivată, goală, filtrată, deduplicată sau înlocuită."
      },
      "pending": {
        "title": "În așteptare",
        "description": "Cererea a început, dar nu are încă un rezultat final al serviciului."
      },
      "accepted": {
        "title": "Acceptat",
        "description": "Home Assistant a finalizat apelul serviciului notify. Aceasta nu dovedește afișarea pe telefon sau citirea de către o persoană."
      },
      "interrupted": {
        "title": "Întrerupt",
        "description": "RUBISE a repornit sau s-a reîncărcat înainte ca rezultatul să fie cunoscut."
      }
    },
    "content": {
      "escalationEventTitle": "Eveniment Home Assistant",
      "placeholderTitle": "Substituenți",
      "groupsPurposeTitle": "De ce să folosești grupuri",
      "ruleSeverityTitle": "Gravitatea evenimentului",
      "timerModeTitle": "Memento cu temporizator",
      "alarmEscalationTitle": "Escaladarea alarmei",
      "severityTitle": "Comportament în funcție de gravitate",
      "escalationTargetsTitle": "Destinații suplimentare",
      "actionableOptionalTitle": "Opțional prin concepție",
      "compatibilityTitle": "Mod de compatibilitate",
      "clearReplaceTitle": "Șterge, apoi înlocuiește",
      "languageTemplatesTitle": "Șabloane pe limbă",
      "rulesPurposeTitle": "Reguli de direcționare a evenimentelor",
      "generalEnableTitle": "Activează notificările",
      "groupResolutionTitle": "Extinderea pe dispozitive",
      "replaceIncidentTitle": "Înlocuiește per incident",
      "deviceLanguageTitle": "Limba notificărilor",
      "platformTitle": "Capabilitățile platformei",
      "sosActionsTitle": "Acțiuni pentru incidentul SOS",
      "currentRegistryTitle": "Registrul curent de evenimente",
      "noPinActionsTitle": "Acțiuni fără PIN",
      "validationTitle": "Previzualizare și validare",
      "historyRetentionTitle": "Păstrare și ștergere",
      "generalShortcutsTitle": "Scurtături de configurare",
      "writingTitle": "Scrierea unor mesaje utile",
      "emptyGroupTitle": "Grupuri goale sau dezactivate",
      "defaultModeTitle": "Modul implicit de notificare",
      "deliveryOrderTitle": "Ordinea de rezolvare a comportamentului",
      "deviceTemplatesTitle": "Șabloane specifice dispozitivului",
      "sharedEngineTitle": "Un singur motor de livrare partajat",
      "volumeOverrideTitle": "Suprascrierea volumului și a dispozitivului",
      "sosEscalationTitle": "Escaladarea SOS și a constrângerii",
      "editorDeliveryTitle": "Suprascrierea comportamentului de livrare",
      "historyGroupsTitle": "Grupuri și dispozitive rezolvate",
      "historyDismissedTitle": "Evenimente de primire și de ștergere",
      "historyPrivacyTitle": "Previzualizarea mesajului și confidențialitatea",
      "earlyActivityTitle": "Activitate înainte de interval",
      "disarmActionTitle": "Dezarmarea și verificarea PIN-ului",
      "receiptTitle": "Politica confirmărilor Companion",
      "ruleTemplateDifferenceTitle": "Reguli de direcționare versus șabloane",
      "durableActionsTitle": "Acțiuni durabile protejate prin PIN",
      "deliveryKeysTitle": "Chei disponibile pentru comportamentul de livrare",
      "ruleTargetsTitle": "Destinații și protecție împotriva duplicatelor",
      "deviceIdentityTitle": "Identitatea destinației și transportul",
      "editorReceiptTitle": "Suprascrierea politicii confirmărilor",
      "groupHistoryTitle": "Istoricul după modificările de configurație",
      "receiptKeysTitle": "Chei disponibile pentru politica confirmărilor de primire",
      "historyReceiptsTitle": "Acceptarea serviciului versus confirmarea de primire",
      "deviceLanguageBody": "Fiecare dispozitiv poate primi propria limbă, independent de limba panoului.",
      "compatibilityBody": "Trimite separat mesajele ciclului de viață, pentru dispozitivele cu suport limitat de înlocuire.",
      "groupsPurposeBody": "Grupurile oferă seturi reutilizabile de destinatari, precum administratori sau contacte de urgență.",
      "historyGroupsBody": "O trimitere către un grup creează o înregistrare pentru fiecare dispozitiv rezolvat și păstrează ruta inițială.",
      "escalationTargetsBody": "Destinațiile de escaladare sunt contactate după întârziere și nu înlocuiesc destinațiile imediate ale evenimentului.",
      "openRubiseBody": "Deschide RUBISE navighează la panoul relevant. Nu schimbă el însuși starea alarmei sau a incidentului.",
      "activityGatedBody": "Un memento este trimis doar după o activitate nouă și relevantă a senzorilor, cât timp alarma rămâne declanșată.",
      "ruleSeverityBody": "Gravitatea afectează comportamentul dispozitivului, dacă nu există o suprascriere mai specifică a evenimentului sau din Editorul de mesaje.",
      "actionableOptionalBody": "O notificare poate rămâne doar informativă. Activează acțiunile doar acolo unde controlul de la distanță este potrivit.",
      "templateFallbackDiagram": "suprascrierea dispozitivului\n  -> suprascrierea evenimentului pe limbă\n  -> șablonul de bază al evenimentului\n  -> alternativa sigură încorporată",
      "escalationEventBody": "Un eveniment opțional permite automatizărilor avansate să reacționeze. Folosește un nume stabil și evită secretele în payload-uri.",
      "sosActionsBody": "Acțiunile de confirmare sau rezolvare SOS folosesc politica de control al incidentelor și calea de autorizare configurată.",
      "clearReplaceBody": "Șterge afișarea anterioară înainte de a trimite etapa mai nouă, fără a invalida acțiunile durabile sau istoricul.",
      "deviceTemplatesBody": "O suprascriere de dispozitiv poate specializa un singur punct final. Păstrează suprascrierile rare, pentru ca formularea comună să rămână ușor de întreținut.",
      "ruleTemplateDifferenceBody": "Regulile răspund la întrebarea cine primește un eveniment. Editorul de mesaje răspunde la ce văd aceștia și poate suprascrie comportamentul de livrare.",
      "rulesPurposeBody": "Regulile decid ce dispozitive sau grupuri primesc fiecare eveniment structurat. Nu se potrivesc cu titlurile mesajelor redate.",
      "disarmActionBody": "Dezarmarea protejată prin PIN deschide fluxul securizat RUBISE. PIN-urile nu sunt niciodată stocate în șabloane sau în Istoricul notificărilor.",
      "validationBody": "Previzualizează fiecare limbă și testează dispozitivul vizat, numele lungi, etichetele acțiunilor, gravitatea, comportamentul și confirmările.",
      "historyRetentionBody": "Ștergerea elimină doar înregistrările de livrare a notificărilor, nu Istoricul alarmei, istoricul SOS, configurația sau incidentele.",
      "noPinActionsBody": "Acțiunile fără PIN cer configurare explicită și domeniu limitat; nu trebuie să devină controale permanente reutilizabile.",
      "replaceIncidentBody": "O etapă mai avansată a ciclului de viață poate înlocui vizual o etapă anterioară. Alarmă declanșată trebuie să rămână mai nouă decât Întârzierea la intrare.",
      "escalationSafety": "Escaladarea poate notifica persoane suplimentare sau poate dezvălui starea SOS. Testează întârzierile, limitele de repetare, destinatarii și ascultătorii.",
      "historyDismissedBody": "Marcajele de timp acceptate pentru primire și ștergere sunt dovezi ale interacțiunii cu dispozitivul. Ștearsă poate însemna închidere sau înlocuire.",
      "groupHistoryBody": "Istoricul păstrează instantanee sigure ale numelor destinațiilor și grupurilor pe durata ferestrei lui de păstrare, fără a reține credențialele serviciilor.",
      "placeholderBody": "Folosește doar substituenții listați pentru eveniment. Testează contextul opțional lipsă, în loc să inserezi în tăcere date fără legătură.",
      "quickSetupIntro": "Parcurge acești pași în ordine, pentru o primă configurare previzibilă. Testează fiecare strat înainte de a adăuga escaladare sau suprascrieri de dispozitiv.",
      "alarmEscalationBody": "Configurează întârzierea, gravitatea, destinațiile suplimentare, evenimentul opțional, intervalul de repetare și numărul maxim de repetări pentru alarmele nerezolvate.",
      "sosEscalationBody": "Escaladarea SOS este independentă. Constrângerea silențioasă poate dezvălui starea de urgență, așa că alege destinații de încredere și testează fluxul.",
      "editorDeliveryBody": "Moștenește păstrează comportamentul normal. Silențios, Vibrație sau Sunet explicit suprascriu acel șablon de eveniment și sunt înregistrate în istoric.",
      "escalationIntro": "Escaladarea rulează doar când o alarmă sau un incident SOS rămâne nerezolvat după întârzierea lui. Destinațiile imediate sunt notificate mai întâi.",
      "testingIntro": "Testează de la livrarea simplă până la comportamentul ciclului de viață. Un test de bază nu dovedește direcționarea alarmei, suprascrierile, acțiunile sau confirmările.",
      "emptyGroupBody": "Un grup fără destinații activate nu poate livra. RUBISE înregistrează un rezultat sigur de omitere și nu inventează un destinatar de rezervă.",
      "historyIntro": "Istoricul notificărilor este o înregistrare operațională cu păstrare scurtă, care explică de ce a ales RUBISE o destinație și ce a putut verifica.",
      "deviceIdentityBody": "Alege destinația exactă descoperită sau identificatorul punctului final. Un nume prietenos RUBISE este doar o etichetă; livrarea folosește tipul de destinație salvat și identificatorul transportului.",
      "severityBody": "Info, Avertisment, Critic și Urgență pot fi rezolvate ca silențios, vibrație sau sunet. Suprascrierile explicite din Editorul de mesaje au prioritate.",
      "generalShortcutsBody": "Folosește scurtăturile din General pentru a merge direct la setările asociate. Schimbarea filelor păstrează valorile din ciornă deja reținute de Notificări.",
      "reminderRepeatBody": "Temporizarea repetării controlează mementourile ulterioare. Un maxim limitează trimiterile; zero poate continua până la rezolvare, unde interfața precizează acest comportament.",
      "actionableIntro": "Notificările cu acțiuni adaugă comenzi precum Dezarmează sau Deschide RUBISE. Cererile trec în continuare prin autorizarea și verificările de stare ale RUBISE.",
      "timerModeBody": "Când activitatea nouă nu este necesară, amintește la intervalul configurat. Accentul mesajului rămâne pe cât timp a fost declanșată alarma.",
      "actionSecurityWarning": "Tratează notificările cu acțiuni ca pe niște telecomenzi. Preferă protecția prin PIN, dispozitivele de încredere și cel mai restrâns set de acțiuni necesar.",
      "languageTemplatesBody": "Editează câte un eveniment și o limbă pe rând. Limba dispozitivului selectează catalogul redat, iar textul personalizat lipsă urmează lanțul de alternative.",
      "reminderEscalationBody": "Mementourile țin informați destinatarii curenți. Escaladarea poate contacta destinatari suplimentari sau poate declanșa un eveniment de automatizare după o altă întârziere.",
      "writingBody": "Începe cu faptul din ciclul de viață, apoi sursa și momentul. Pentru mementouri, durata alarmei este primară, iar activitatea senzorilor este context de sprijin.",
      "historyReceiptsBody": "Acceptat înseamnă că Home Assistant a finalizat apelul serviciului. Confirmat de Companion înseamnă că a sosit un eveniment corelat al aplicației. Niciuna nu dovedește citirea de către o persoană.",
      "platformBody": "Android și iOS diferă prin canale, înlocuire, confirmări de primire și acțiuni. RUBISE aplică câmpurile sigure acceptate, păstrând direcționarea consecventă.",
      "editorIntro": "Editorul de mesaje personalizează titlurile, conținutul, comportamentul, politica confirmărilor și acțiunile evenimentelor înregistrate, fără a schimba regulile de direcționare.",
      "earlyActivityBody": "Activitatea poate fi observată înainte ca un memento să fie scadent. Motorul așteaptă poarta de temporizare configurată, în loc să trimită duplicate necontrolate.",
      "editorReceiptBody": "Moștenește folosește politica dispozitivului. Cere confirmare solicită evenimente de corelare de la aplicațiile Companion acceptate. Necerută evită așteptarea.",
      "globalDisableWarning": "Dezactivarea notificărilor poate elimina căile de avertizare și control de la distanță. Verifică independent sirenele și panourile locale înainte de a te baza pe această configurare.",
      "overrideWarning": "Suprascrierea sunetului sau a volumului poate ocoli așteptările obișnuite ale telefonului privind volumul sau modul de concentrare. Rezervă-o pentru căi urgente deliberate și testează fiecare dispozitiv.",
      "durableActionsBody": "O notificare mai nouă sau o înlocuire vizuală nu invalidează o acțiune mai veche protejată prin PIN. Un PIN valid și starea curentă decid rezultatul.",
      "volumeOverrideBody": "Payload-urile de suprascriere de platformă pot ocoli comportamentul obișnuit de sunet al telefonului pentru gravități selectate. Suportul diferă în funcție de sistemul de operare și de versiunea aplicației.",
      "securityIntro": "Notificările pot expune starea locuinței și pot oferi control de la distanță. Aplică principiul privilegiului minim pentru destinatari, acțiuni, previzualizări și suprascrieri urgente.",
      "historyPrivacyBody": "Stocarea previzualizărilor este dezactivată implicit. PIN-urile, token-urile de acțiune, credențialele, ID-urile tagurilor, coordonatele, secretele serviciilor și payload-urile brute nu trebuie stocate niciodată.",
      "deliveryOrderBody": "RUBISE rezolvă mai întâi o suprascriere explicită din Editorul de mesaje, apoi politica evenimentului și a fluxului de alarmă, apoi comportamentul pe gravitate și, în final, valoarea implicită a dispozitivului.",
      "remindersIntro": "Mementourile pentru alarma încă declanșată raportează că o alarmă rămâne Declanșată. Sunt separate de notificarea inițială Alarmă declanșată și de alertele doar de senzor.",
      "ruleTargetsBody": "Selectează doar destinatarii care au nevoie de eveniment. Dispozitivele directe și grupurile se pot rezolva la același punct final; direcționarea aplică protecție împotriva duplicatelor pe eveniment și pe destinație.",
      "groupResolutionBody": "La momentul trimiterii, un grup se extinde la dispozitivele activate. Fiecare destinație primește propria limbă, propriul comportament, propriul apel de serviciu și propria înregistrare în Istoric, păstrând ruta grupului.",
      "defaultModeBody": "Evenimentele de declanșare a alarmei și evenimentele fără un comportament mai specific folosesc valoarea implicită a dispozitivului. Etichetele de gravitate clasifică celelalte evenimente și nu înlocuiesc valoarea implicită a fluxului de alarmă.",
      "currentRegistryBody": "Sistemul în funcțiune raportează {{count}} de definiții de evenimente de notificare înregistrate. ID-urile tehnice sunt afișate pentru automatizare și depanare; mesajele normale folosesc etichete traduse.",
      "currentRegistryBody_one": "Sistemul în funcțiune raportează {{count}} definiție de eveniment de notificare înregistrată. ID-urile tehnice sunt afișate pentru automatizare și depanare; mesajele normale folosesc etichete traduse.",
      "currentRegistryBody_few": "Sistemul în funcțiune raportează {{count}} definiții de evenimente de notificare înregistrate. ID-urile tehnice sunt afișate pentru automatizare și depanare; mesajele normale folosesc etichete traduse.",
      "receiptBody": "Acceptarea de către Home Assistant dovedește doar că apelul notify s-a finalizat. Aplicațiile Companion acceptate pot emite ulterior evenimente de primire sau de ștergere. Acestea sunt semnale ale aplicației, nu dovada că o persoană a citit mesajul.",
      "devicesIntro": "Un dispozitiv de notificare este o destinație RUBISE susținută de un transport Home Assistant tipizat. Stochează limba, comportamentul implicit, comportamentul pe gravitate, politica confirmărilor, metadatele platformei și capabilitățile, independent de eticheta lui prietenoasă.",
      "entryTriggeredBoundary": "Întârzierea la intrare este doar un avertisment dinaintea declanșării. Dacă alarma trece în starea Declanșată, RUBISE creează și direcționează independent Alarmă declanșată. Întârzierea la intrare nu trebuie niciodată să o suprime sau să o înlocuiască.",
      "generalEnableBody": "Comutatorul global controlează trimiterea notificărilor RUBISE. Dezactivarea lui întrerupe trimiterile normale, dar nu schimbă starea alarmei, incidentele, regulile, înregistrările dispozitivelor sau notificările Home Assistant create în altă parte.",
      "overviewIntro": "RUBISE creează un eveniment structurat, rezolvă regulile și destinațiile, redă limba și șablonul corecte, aplică comportamentul de livrare, cere Home Assistant să apeleze fiecare serviciu notify și înregistrează câte un rezultat de livrare pentru fiecare dispozitiv rezolvat.",
      "pipelineDiagram": "Eveniment RUBISE\n  -> configurația evenimentului și regulile de direcționare\n  -> rezolvarea grupurilor și a dispozitivelor\n  -> limba și șablonul mesajului\n  -> gravitatea și comportamentul de livrare\n  -> serviciul notify din Home Assistant\n  -> confirmare de primire Companion (opțional)\n  -> Istoricul notificărilor",
      "sharedEngineBody": "Ciclul de viață al alarmei, SOS, Alerte senzori, mementourile, escaladarea, accesul temporar, plecarea telefonului, mesajele de sistem și trimiterile de test folosesc același model de dispozitiv, grup, comportament, limbă și istoric. O eroare la scrierea în istoric nu trebuie să blocheze niciodată o notificare de alarmă sau SOS.",
      "activityGatedTitle": "Cere activitate nouă",
      "reminderRepeatTitle": "Repetare și număr maxim",
      "reminderEscalationTitle": "Memento versus escaladare",
      "openRubiseTitle": "Deschide RUBISE",
      "mobileAppTransportTitle": "Aplicație mobilă",
      "html5TransportTitle": "Push în browser (HTML5)",
      "notifyEntityTransportTitle": "Entitate notify",
      "legacyTransportTitle": "Serviciu notify legacy",
      "eventOutputTransportTitle": "Ieșire de evenimente",
      "transportDiscoveryTitle": "Descoperire și proprietate",
      "capabilityNegotiationTitle": "Livrare conștientă de capabilități",
      "transportReceiptTitle": "Limitele acceptării și ale confirmării de primire",
      "legacyTransportBody": "Apelează un serviciu notify configurat explicit, pentru integrările care nu expun o entitate notify. Aceasta păstrează compatibilitatea, dar opțiunile specifice serviciului nu sunt tratate ca capabilități portabile.",
      "transportsIntro": "RUBISE normalizează mai multe transporturi de notificare Home Assistant într-un singur model de direcționare. Tipul destinației determină ce funcții de livrare sunt disponibile; funcțiile neacceptate sunt omise, nu ghicite.",
      "mobileAppTransportBody": "Apelează un serviciu notify.mobile_app_* deținut de o înregistrare Companion App. Este cel mai bogat tip de destinație și poate accepta butoane de acțiune, opțiuni de livrare Android sau iOS, comportament de înlocuire și evenimente de confirmare Companion.",
      "transportDiscoveryBody": "Descoperirea folosește registrul Home Assistant și metadatele serviciilor, unde sunt disponibile. Verifică manual candidații ambigui; RUBISE nu trebuie să atribuie proprietatea prin potrivire aproximativă a numelor și nici să redirecționeze silențios o destinație către alt dispozitiv din locuință.",
      "notifyEntityTransportBody": "Apelează o entitate notify.* descoperită, prin acțiunea notify acceptată de Home Assistant. Capabilitățile depind de integrarea care deține entitatea, deci RUBISE trimite plicul portabil cu titlu și mesaj, cu excepția cazului în care este declarat un suport mai bogat.",
      "html5TransportBody": "Folosește push HTML5 din Home Assistant pentru browserele înregistrate. Permisiunile browserului, restricțiile din fundal și sănătatea abonamentului afectează livrarea. Dacă o înregistrare expiră, înregistrează din nou acel browser, reîncarcă HTML5 Push Notifications, verifică din nou și înlocuiește endpoint-ul salvat când apare unul nou. RUBISE păstrează destinația stabilă și rutele ei. Acțiunile doar mobile, canalele de platformă și confirmarea Companion nu sunt presupuse.",
      "capabilityNegotiationBody": "Acțiunile, cererile de confirmare, suprascrierile de sunet, payload-urile de platformă și metadatele de înlocuire sunt aplicate doar când destinația declară suport. Limba, șabloanele, grupurile, regulile și Istoricul rămân comune pentru fiecare tip de destinație.",
      "eventOutputTransportBody": "Declanșează un eveniment Home Assistant cu un plic de notificare limitat și versionat. Este destinat automatizărilor și punților de compatibilitate, nu ca dovadă a livrării pe dispozitiv. Modurile de eveniment direct și partajat, plus presetările standard sau minimale, controlează direcționarea și nivelul de detaliu.",
      "eventOutputPrivacyHelp": "Ieșirile de evenimente pot expune automatizărilor notificarea redată și contextul alarmei. Folosește ieșirea minimală, când este posibil, validează versiunea schemei și transmite mai departe doar câmpurile necesare. RUBISE nu include niciodată PIN-uri, token-uri de acțiune, secrete ale credențialelor sau coordonate brute de locație în plicul canonic.",
      "transportReceiptBody": "Acceptat înseamnă că Home Assistant a finalizat apelul serviciului sau al acțiunii. Destinațiile Companion acceptate pot confirma ulterior primirea în aplicație, iar browserele HTML5 acceptate pot emite apeluri inverse de primire, de clic sau de închidere. Alte entități notify, serviciile legacy și Ieșirile de evenimente pot să nu aibă o confirmare comparabilă pe partea dispozitivului, deci Istoricul nu trebuie să le numească livrate sau citite."
    },
    "context": {
      "open": "Deschide ajutorul pentru {{section}}",
      "description": "Ai nevoie de îndrumare pentru această secțiune? Deschide subiectul potrivit fără a părăsi Notificările."
    },
    "tests": {
      "group": {
        "title": "Extinderea grupurilor",
        "description": "Confirmă un singur rezultat în istoric pentru fiecare dispozitiv rezolvat."
      },
      "severity": {
        "title": "Comportament pe gravitate",
        "description": "Testează maparea Info, Avertisment, Critic și Urgență."
      },
      "actionable": {
        "title": "Autorizarea acțiunilor",
        "description": "Testează PIN-uri valide și nevalide, respingerea în funcție de stare, acțiunile mai vechi durabile și controlul incidentelor."
      },
      "basic": {
        "title": "Livrare de bază pe dispozitiv",
        "description": "Trimite un test obișnuit către fiecare dispozitiv configurat."
      },
      "reminder": {
        "title": "Memento pentru alarma încă declanșată",
        "description": "Verifică temporizarea, condiționarea pe activitate, formularea centrată pe alarmă și comportamentul de oprire."
      },
      "override": {
        "title": "Suprascrierea sunetului și a volumului",
        "description": "Verifică evenimentele urgente pe telefonul real, cu setările lui de concentrare și volum."
      },
      "escalation": {
        "title": "Întârzierea escaladării și repetările",
        "description": "Verifică destinațiile suplimentare, declanșarea evenimentului, intervalul și numărul maxim."
      },
      "lifecycle": {
        "title": "De la întârzierea la intrare la alarmă declanșată",
        "description": "Lasă întârzierea la intrare să expire și verifică o notificare separată Alarmă declanșată și o înregistrare separată în istoric."
      },
      "receipt": {
        "title": "Corelarea confirmărilor",
        "description": "Verifică dacă evenimentele acceptate de primire sau de ștergere se potrivesc cu rândul corect; confirmările lipsă rămân necunoscute."
      },
      "editor": {
        "description": "Testează limbile, etichetele lungi, contextul lipsă și suprascrierile de comportament.",
        "title": "Alternativa șablonului"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nu s-a trimis nimic",
        "description": "Verifică comutatorul global, regula evenimentului, dispozitivul, serviciul notify, apartenența la grup și istoricul omisiunilor."
      },
      "actionRejected": {
        "title": "O acțiune a fost respinsă",
        "description": "Verifică autorizarea PIN, blocarea, starea curentă, permisiunile și domeniul fără PIN."
      },
      "noSound": {
        "title": "Telefonul a rămas silențios",
        "description": "Verifică comportamentul rezolvat, maparea gravității, canalul, modul de concentrare, volumul și restricțiile platformei."
      },
      "olderAction": {
        "title": "O acțiune mai veche încă funcționează",
        "description": "Este de așteptat pentru acțiunile durabile protejate prin PIN; un PIN valid și starea curentă decid rezultatul."
      },
      "overrideMissing": {
        "title": "Suprascrierea volumului nu s-a aplicat",
        "description": "Verifică gravitatea selectată, comportamentul efectiv Sunet, suportul platformei și detaliile din istoric."
      },
      "editorOverride": {
        "title": "Comportamentul Editorului de mesaje diferă",
        "description": "O suprascriere explicită a evenimentului are prioritate față de valorile implicite ale dispozitivului. Alege Moștenește pentru a restabili rezolvarea normală."
      },
      "partialGroup": {
        "title": "Doar o parte dintr-un grup l-a primit",
        "description": "Filtrează după grup și compară fiecare dispozitiv, căutând rezultate dezactivate, omise, eșuate sau neacceptate."
      },
      "actionsMissing": {
        "title": "Lipsesc acțiunile notificării",
        "description": "Confirmă că evenimentul și dispozitivul acceptă acțiuni și că trimiterea a folosit o cale cu acțiuni."
      },
      "receiptMissing": {
        "title": "Nu a apărut nicio confirmare Companion",
        "description": "Suportul variază. Confirmă că s-a cerut confirmarea de primire și inspectează diagnosticarea neasociată. Absența este necunoscută, nu dovadă de eșec."
      },
      "triggerMissing": {
        "title": "A sosit Întârzierea la intrare, dar nu și Alarmă declanșată",
        "description": "Confirmă că alarma a ajuns în starea Declanșată și că Alarmă declanșată este activată și direcționată. Întârzierea la intrare nu este niciodată un substitut."
      },
      "acceptedNotReceived": {
        "title": "Istoricul spune Acceptat, dar telefonul nu l-a afișat",
        "description": "Acceptat înseamnă doar că Home Assistant a acceptat apelul. Verifică rețeaua, înregistrarea aplicației, restricțiile sistemului de operare, canalele și permisiunile."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Trimite un test de bază",
        "description": "Confirmă că Home Assistant acceptă apelul serviciului și că punctul final dorit îl primește."
      },
      "rules": {
        "title": "Atribuie reguli de evenimente",
        "description": "Alege destinatarii și gravitatea pentru evenimentele înregistrate."
      },
      "editor": {
        "title": "Personalizează mesajele",
        "description": "Previzualizează traducerile, substituenții, comportamentul, politica confirmărilor și acțiunile."
      },
      "reminders": {
        "title": "Configurează mementourile",
        "description": "Alege doar temporizator sau condiționare pe activitate, temporizarea repetării și limitele."
      },
      "configureDevice": {
        "title": "Configurează fiecare dispozitiv",
        "description": "Setează limba, modul implicit, comportamentul pe gravitate, politica confirmărilor și suprascrierile de platformă necesare."
      },
      "groups": {
        "title": "Construiește grupuri de destinatari",
        "description": "Creează grupuri reutilizabile și verifică dacă fiecare membru este activat."
      },
      "discover": {
        "title": "Descoperă sau adaugă dispozitive",
        "description": "Înregistrează fiecare serviciu notify dorit și dă-i un nume clar."
      },
      "actionable": {
        "title": "Activează acțiunile necesare",
        "description": "Preferă acțiunile protejate prin PIN și testează atât respingerea, cât și succesul."
      },
      "escalation": {
        "title": "Adaugă escaladarea cu grijă",
        "description": "Selectează destinații suplimentare cu întârziere, evenimente opționale și repetări limitate."
      },
      "history": {
        "title": "Verifică Istoricul notificărilor",
        "description": "Verifică încercările pe dispozitiv, rutele, acceptarea, confirmările, eșecurile și omisiunile."
      },
      "enable": {
        "title": "Activează livrarea notificărilor",
        "description": "Pornește Notificările și confirmă că serviciile notify din Home Assistant sunt disponibile."
      }
    },
    "title": "Ajutor pentru notificări",
    "tableOfContents": "Subiectele ajutorului pentru notificări",
    "copyAria": "Copiază exemplul în clipboard",
    "unavailable": "Ajutorul pentru notificări este temporar indisponibil.",
    "deliveryUnaffected": "Configurarea și livrarea notificărilor rămân disponibile.",
    "security": {
      "coordinates": "Notificările și istoricul lor nu trebuie să stocheze coordonate GPS sau payload-uri ale trackerelor.",
      "receipts": "Confirmările Companion atestă un eveniment corelat al aplicației, nu faptul că o persoană a citit sau a înțeles un mesaj.",
      "tokens": "Semnăturile acțiunilor, adresele URL ale webhook-urilor, credențialele serviciilor și payload-urile brute sunt excluse din istoricul și din metadatele de ajutor vizibile utilizatorului.",
      "sharedDevices": "Verifică tabletele partajate, grupurile, destinațiile de escaladare și previzualizările, deoarece mesajele pot dezvălui informații despre locuință și securitate.",
      "pin": "PIN-urile sunt validate doar prin fluxuri securizate de alarmă sau de incident și nu își au locul niciodată în șabloane, previzualizări, istoric sau diagnosticare."
    },
    "readOnly": "Acest ghid este doar pentru citire. Deschiderea lui nu salvează setări, nu renunță la ciorne și nu trimite notificări.",
    "metadataUnavailable": "Registrul live al notificărilor nu a putut fi încărcat. Ghidul de configurare rămâne disponibil, dar listele tehnice pot fi incomplete.",
    "introduction": "Configurează, testează și depanează notificările RUBISE, de la direcționare până la primirea pe dispozitiv. Acest ghid urmează motorul curent de notificări."
  },
  "credentialManager": {
    "title": "Manager de credențiale",
    "tabs": {
      "credentials": "Credențiale",
      "help": "Ajutor",
      "readers": "Cititoare"
    },
    "actions": {
      "activity": "Activitate",
      "test": "Test",
      "add": "Adaugă credențială",
      "close": "Închide",
      "next": "Următor",
      "previous": "Anterior",
      "addOverride": "Adaugă suprascriere",
      "removeSource": "Elimină sursa",
      "applyFilters": "Aplică filtrele",
      "runSafeTest": "Rulează testul sigur",
      "removeOverride": "Elimină suprascrierea",
      "enroll": "Înrolează credențiala",
      "forgetReader": "Uită cititorul învechit",
      "configureBehavior": "Configurează comportamentul cititorului",
      "configureSource": "Configurează sau elimină sursa",
      "cleanupNow": "Curăță acum",
      "deleteFiltered": "Șterge cele filtrate",
      "clearAll": "Șterge tot",
      "enableReader": "Activează cititorul",
      "disableReader": "Dezactivează cititorul",
      "configureDefault": "Configurează valoarea implicită",
      "restoreReader": "Restabilește cititorul",
      "addTag": "Adăugați o etichetă sau o amprentă"
    },
    "labels": {
      "active": "Activ",
      "signed_out": "Deconectat",
      "disabled": "Dezactivat",
      "removed": "Eliminat",
      "unavailable": "Indisponibil",
      "event": "Eveniment",
      "result": "Rezultat",
      "allUsers": "Toți utilizatorii",
      "allCredentials": "Toate credențialele",
      "allReaders": "Toate cititoarele",
      "chooseCredential": "Alege credențiala",
      "chooseReader": "Alege cititorul",
      "unknownReader": "Cititor necunoscut",
      "reader": "Cititor",
      "orphaned": "Orfan",
      "replaced": "Înlocuit",
      "unknownUser": "Utilizator necunoscut",
      "securityCapability": "Capabilitate de securitate",
      "additionalVerification": "Verificare suplimentară",
      "credential": "Credențială",
      "review": "Verifică",
      "user": "Utilizator",
      "label": "Etichetă"
    },
    "behavior": {
      "identifyOnly": "Doar identificare",
      "directAction": "Acțiune directă",
      "credentialOnly": "Doar credențiala",
      "credentialThenPin": "Credențiala, apoi PIN-ul",
      "stateAware": "Armare / dezarmare în funcție de stare",
      "inheritReader": "Moștenește de la cititor",
      "authorizeNextAction": "Autentificare",
      "singleAction": "Acțiune unică"
    },
    "readers": {
      "overrides": "Suprascrieri pentru credențiale și cititoare",
      "sources": {
        "homeAssistant": "Taguri Home Assistant",
        "esphome": "Cititoare ESPHome",
        "mqtt": "Cititoare MQTT",
        "rfBridge": "Cititoare RF Bridge",
        "external": "Cititoare externe",
        "companion": "Cititoare Home Assistant / Companion"
      },
      "safeFallback": "Alternativă sigură a sistemului",
      "inactiveGroup": "Indisponibile, eliminate și orfane",
      "safeFallbackHelp": "Folosită doar când nici o suprascriere pentru perechea credențială-cititor, nici valoarea implicită a cititorului nu aleg un comportament.",
      "overridesHelp": "Folosește-le doar când o credențială ar trebui să se comporte diferit la un anumit cititor. Suprascrierile pentru o pereche au prioritate față de valoarea implicită a credențialei; suprascrierile orfane rămân vizibile, dar nu pot acorda autoritate.",
      "retiredHelp": "Acest cititor este păstrat pentru audit și pentru vizibilitatea politicilor orfane. Nu poate identifica, autoriza, înrola sau executa acțiuni.",
      "pairHelp": "Această excepție se aplică doar credențialei și cititorului numite mai sus. Elimină-o pentru a reveni la valoarea implicită a credențialei.",
      "openEsphomeManager": "Deschide ESPHome Manager",
      "labels": {
        "growStatus": "Modul Grow",
        "desiredMethod": "Metoda dorită",
        "expectedFirmware": "Firmware așteptat",
        "observedFirmware": "Firmware observat"
      },
      "readiness": {
        "ready": "Pregătit pentru înrolare",
        "notReady": "Nepregătit pentru înrolare"
      },
      "chooseExactBinding": "Alege o Asociere exactă cu un cititor",
      "availableUnlinked": "Cititoare ESPHome disponibile / nelegate",
      "physicalManagedByEsphome": "Cititor fizic gestionat de ESPHome Manager",
      "exactBindingRequired": "Selectează o Asociere curentă cu un cititor cu identitate verificată înainte de a începe înrolarea amprentei.",
      "availableUnlinkedHelp": "Verifică cititoarele ESPHome gestionate care nu sunt legate de o Asociere curentă cu un cititor, necesită reparații ale ciclului de viață sau sunt offline.",
      "physicalManagedByEsphomeHelp": "Firmware-ul, securitatea modulului, recuperarea, înlocuirea și diagnosticarea hardware se controlează în ESPHome Manager. Managerul de credențiale gestionează doar asocierile logice și înrolarea.",
      "templatePolicy": "Șabloane existente",
      "chooseAdoptUser": "Alege utilizatorul căruia îi aparține această amprentă",
      "templatePolicyAdoptConfirm": "Adoptă șablonul potrivit",
      "templatePolicyFresh": "Înrolează în următorul slot gol",
      "templatePolicyErase": "Șterge șabloanele și înrolează de la zero",
      "templatePolicyAdopt": "Păstrează și adoptă șabloanele existente (potrivire live)",
      "templatePolicyAdoptMatched": "Slot potrivit {{slot}}. Alege utilizatorul și eticheta. Numărul slotului singur nu atribuie proprietatea.",
      "templatePolicyHelp": "Adoptă o potrivire live doar după ce slotul potrivit este afișat; numerele de slot nu atribuie niciodată proprietatea. Ștergerea elimină fiecare șablon de pe modul, inclusiv amprentele deja atribuite utilizatorilor.",
      "templateInventory": "Inventarul modulului fizic: {{occupied}} ocupate din {{capacity}} sloturi.",
      "policySummary": "Comportament: {{behavior}} · Verificare: {{verification}} · Autoritate maximă: {{capability}}"
    },
    "test": {
      "ready": "Pregătit",
      "needsAttention": "Necesită atenție",
      "testing": "Se testează…",
      "title": "Testează tagurile și amprentele",
      "help": "Acest test stabilește pregătirea pentru recunoaștere și politica efectivă. Nu înrolează niciodată o credențială și nu acționează alarma.",
      "scanHelp": "Apropie un tag sau un deget pentru a vedea dacă este recunoscut. În timpul testului, scanările la acest cititor doar afișează aici un rezultat. Nu controlează alarma. Celelalte cititoare funcționează ca de obicei.",
      "start": "Începe testul",
      "stop": "Oprește testul",
      "waiting": "Se așteaptă o scanare. Timp rămas: {{time}}",
      "ended": "Testul s-a încheiat.",
      "endedArmed": "Testul s-a încheiat deoarece alarma nu mai este dezarmată. Scanările funcționează din nou normal.",
      "withoutScan": "Verifică fără scanare",
      "recognized": "Recunoscut",
      "notRecognized": "Nerecunoscut",
      "refused": "Recunoscut, dar refuzat",
      "outcome": "În utilizare normală: {{result}}",
      "failed": "Testul de scanare nu a putut fi pornit sau actualizat.",
      "reasons": {
        "credentialDisabled": "Această credențială este dezactivată.",
        "userDisabled": "Contul acestei persoane este dezactivat.",
        "access": "Accesul acestei persoane nu este valabil acum.",
        "credentialKind": "Acest cititor nu acceptă acest tip de credențială.",
        "role": "Rolul acestei persoane nu este permis la acest cititor.",
        "credentialReader": "Această credențială nu este permisă la acest cititor.",
        "reader": "Acest cititor este dezactivat sau nu are destulă încredere.",
        "action": "Această acțiune nu este permisă sau nu este configurată.",
        "tagContent": "Conținutul tagului s-a schimbat sau nu poate fi verificat.",
        "fingerprintModule": "Modulul de amprentă nu a putut verifica această scanare.",
        "tagReader": "Această etichetă nu este configurată pentru acest cititor.",
        "tagLimits": "Eticheta nu poate fi folosită acum. Verificați zilele, orele și ultima zi în Rețete."
      }
    },
    "help": {
      "policy": "Politică",
      "troubleshooting": "Depanare",
      "verify": "Verificare",
      "present": "Prezentare",
      "security": "Securitate",
      "ownership": "Proprietate",
      "flow": "Cum funcționează",
      "applyPolicy": "Aplică politica",
      "flowTitle": "Fluxul credențialei",
      "topics": "Subiecte de ajutor pentru Managerul de credențiale",
      "presentHelp": "Un cititor raportează un alias de credențială.",
      "verifyHelp": "RUBISE îi stabilește utilizatorul și verifică accesul.",
      "applyPolicyHelp": "Suprascriere, valoarea implicită a cititorului, apoi alternativa sigură.",
      "troubleshootingHelp": "Folosește Test pentru a confirma recunoașterea și politica efectivă fără a arma sau dezarma. Configurează transportul ESPHome și MQTT din panourile lor proprii. Cititoarele eliminate rămân vizibile pentru audit până când sunt uitate explicit."
    },
    "activity": {
      "loading": "Se încarcă…",
      "title": "Activitatea credențialelor",
      "records": "{{count}} de înregistrări · pagina {{page}} din {{pages}}",
      "records_one": "{{count}} înregistrare · pagina {{page}} din {{pages}}",
      "records_few": "{{count}} înregistrări · pagina {{page}} din {{pages}}",
      "cleanupHelp": "Acțiunile de curățare necesită un PIN de administrator și autorizare Blocare configurație. Șterge cele filtrate necesită cel puțin un filtru activ.",
      "entry": "Activitatea credențialelor",
      "actions": {
        "credential_authenticated": "Credențială acceptată",
        "credential_denied": "Credențială refuzată",
        "credential_identity_denied": "Credențială refuzată",
        "credential_identity_seen": "Credențială recunoscută",
        "credential_identity_missing": "Credențială necunoscută",
        "credential_identity_unknown_reader": "Scanare de la un cititor necunoscut",
        "credential_identity_created": "Credențială creată",
        "credential_identity_deleted": "Credențială ștearsă",
        "credential_alias_added": "Alias adăugat",
        "credential_alias_deleted": "Alias șters",
        "credential_alias_revoked": "Alias revocat",
        "credential_removed": "Credențială eliminată",
        "credential_authorization_defaults_changed": "Valorile implicite de autorizare au fost schimbate",
        "credential_enrollment_started": "Înrolare începută",
        "credential_enrollment_scan_captured": "Scanare de înrolare capturată",
        "credential_enrollment_verified": "Înrolare verificată",
        "credential_enrollment_completed": "Înrolare finalizată",
        "credential_enrollment_cancelled": "Înrolare anulată",
        "credential_enrollment_failed": "Înrolare eșuată",
        "credential_enrollment_confirmation_failed": "Confirmarea înrolării a eșuat",
        "credential_enrollment_duplicate": "Credențială deja înrolată",
        "credential_enrollment_mismatch": "Scanările de înrolare nu s-au potrivit",
        "credential_enrollment_wrong_device": "Scanare de la cititorul greșit",
        "credential_enrollment_inventory_rejected": "Inventarul cititorului a fost respins",
        "credential_enrollment_event_ignored": "Eveniment de înrolare ignorat",
        "credential_enrollment_changed": "Înrolare modificată",
        "credential_enrollment_update": "Înrolare actualizată",
        "credential_session_started": "Autorizare începută",
        "credential_session_consumed": "Autorizare folosită",
        "credential_session_denied": "Autorizare refuzată",
        "credential_session_expired": "Autorizare expirată",
        "credential_session_invalidated": "Autorizare anulată",
        "credential_session_absent": "Nicio autorizare activă",
        "credential_issuance_prepared": "Emiterea credențialei a fost pregătită",
        "credential_issuance_cancelled": "Emiterea credențialei a fost anulată",
        "credential_issued": "Credențială emisă",
        "fingerprint_backend_mapping_removed": "Maparea amprentei a fost eliminată",
        "fingerprint_delete_requested": "Ștergerea amprentei a fost cerută",
        "credential_scan_test_started": "Test de scanare început",
        "credential_scan_test_ended": "Test de scanare încheiat",
        "tag_run": "Etichetă folosită"
      },
      "results": {
        "success": "Succes",
        "failure": "Eșuat",
        "denied": "Refuzat",
        "accepted": "Acceptat",
        "failed": "Eșuat",
        "info": "Info",
        "pending": "În așteptare",
        "cancelled": "Anulat"
      }
    },
    "add": {
      "failed": "Credențiala nu a putut fi creată.",
      "help": "Creează mai întâi credențiala logică. Rămâne inactivă până când înrolezi sau asociezi un alias de cititor."
    },
    "discovery": {
      "notAdded": "Neadăugat",
      "added": "Adăugat",
      "add": "Adaugă dezactivat",
      "deviceId": "ID-ul dispozitivului Home Assistant",
      "title": "Găsește cititoare",
      "scanning": "Se caută cititoare…",
      "scan": "Găsește cititoare probabile",
      "showAll": "Arată toate dispozitivele HA",
      "unknownIntegration": "Integrare necunoscută",
      "manual": "Avansat: adaugă după ID-ul dispozitivului Home Assistant",
      "help": "Găsește dispozitivele Home Assistant care emit evenimente tag_scanned și cititoarele ESPHome gestionate. Cititoarele noi încep dezactivate și în modul Doar identificare. Un cititor Home Assistant poate fi învățat în siguranță și când sosește prima lui scanare.",
      "working": "Se lucrează…",
      "actions": {
        "enable": "Activează cititorul",
        "restore": "Restabilește cititorul",
        "open": "Deschide cititorul",
        "diagnose": "Diagnostichează cititorul",
        "add_to_reader_bindings": "Adaugă la Asocierile cu cititoare",
        "forget_and_add": "Uită suprimarea și adaugă",
        "retire_and_add": "Retrage asocierea învechită și adaugă"
      },
      "states": {
        "not_registered": "Neînregistrat",
        "active_current": "Asociere curentă",
        "offline": "Cititorul este offline",
        "stale_incarnation": "Încarnare învechită a cititorului",
        "suppressed": "Redescoperirea este suprimată",
        "disabled_current": "Asocierea curentă este dezactivată",
        "excluded_current": "Asocierea curentă este exclusă"
      },
      "actionFailed": "Acțiunea de ciclu de viață a cititorului nu a putut fi finalizată.",
      "noEsphomeReaders": "Nu au fost găsite cititoare de credențiale ESPHome disponibile sau nelegate."
    },
    "defaults": {
      "title": "Valori implicite pentru credențiale",
      "help": "Alege ce face în mod normal fiecare credențială pe orice cititor compatibil. O suprascriere specifică pentru o pereche credențială-cititor are în continuare prioritate."
    },
    "scope": {
      "manualCompatibility": "Avansat: ID-uri de control moștenite sau externe",
      "selectedHelp": "Doar controalele RUBISE sau Home Assistant bifate pot consuma autorizarea.",
      "anyHelp": "Orice control interactiv acceptat al alarmei din RUBISE sau Home Assistant o poate consuma. Automatizările în fundal și operațiunile administrative rămân excluse.",
      "linkedHelp": "Doar controalele legate fizic sau logic de acest cititor pot consuma autorizarea. Un cititor gestionat dedicat se leagă de controalele interactive integrate ale alarmei RUBISE; un panou de alarmă gestionat se leagă de el însuși. Pentru alte cititoare nelegate, folosește Controale selectate."
    },
    "policy": {
      "inheritHelp": "Folosește următoarea politică configurată din lanțul de prioritate.",
      "identifyHelp": "Înregistrează cine a prezentat credențiala, dar nu autoriza și nu acționa alarma.",
      "authenticateHelp": "Creează o autorizare scurtă, de unică folosință, pentru următoarea acțiune interactivă eligibilă asupra alarmei.",
      "directHelp": "Cere imediat acțiunea de alarmă configurată după ce toate verificările de acces și de cititor sunt trecute."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Acest firmware folosește un flux protejat de reflashare. Deschide definiția ESPHome Builder asociată, finalizează etapa de flash indicată, apoi revino aici după ce cititorul se reconectează.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Acțiuni în așteptare",
        "component_failed": "Componentă eșuată",
        "firmware_manifest_unavailable": "Manifest lipsă",
        "firmware_mismatch": "Firmware nepotrivit",
        "native_stage2_required": "Etapa 2 necesară",
        "native_stage2_ready": "Protejat nativ",
        "protected_verified": "Protejat",
        "unprotected": "Neprotejat",
        "provisioning": "Se configurează",
        "provisioning_required": "Configurare necesară",
        "recovery_required": "Recuperare necesară",
        "verification_unavailable": "Verificare indisponibilă",
        "inventory_mismatch": "Inventar nepotrivit",
        "replacement_suspected": "Înlocuire suspectată",
        "disabling": "Se dezactivează",
        "revision_stale": "Reîncearcă Recuperarea",
        "preview_required": "Redeschide Recuperarea",
        "service_rejected": "Acțiune respinsă"
      },
      "working": "Se lucrează…",
      "actions": {
        "verify": "Verifică acum",
        "provision": "Configurează cititorul",
        "replace": "Înlocuiește modulul",
        "disable": "Dezactivează protecția",
        "recover": "Recuperează",
        "refreshStatus": "Reîmprospătează starea firmware-ului",
        "setup_new": "Configurează acest modul",
        "verifyCredentials": "Verifică credențialele",
        "restore_credentials": "Restabilește credențialele",
        "enterCredentials": "Introdu credențialele de autorizare ale modulului",
        "useFactoryProfile": "Folosește profilul standard din fabrică Grow",
        "recoverExisting": "Recuperează modulul existent",
        "reconnectExisting": "Reconectează modulul existent",
        "delete_slot": "Șterge slotul",
        "manageSlots": "Gestionează sloturile salvate",
        "reviewSlots": "Verifică amprentele salvate",
        "setup_with_templates": "Configurează și verifică șabloanele",
        "reconnect_existing": "Reconectează modulul înregistrat"
      },
      "dialogTitles": {
        "provision": "Securizează modulul de amprentă",
        "verify": "Verifică modulul de amprentă",
        "replace": "Înlocuiește modulul de amprentă",
        "recover": "Configurează sau repară cititorul de amprentă",
        "disable": "Dezactivează protecția amprentei",
        "setup_new": "Protejează și configurează modulul",
        "restore_credentials": "Restabilește credențialele verificate ale modulului",
        "restore_credentials_input": "Introdu credențialele de autorizare ale modulului",
        "slots": "Sloturi de amprentă salvate",
        "delete_slot": "Șterge slotul de amprentă salvat",
        "setup_with_templates": "Configurează și verifică amprentele salvate",
        "reconnect_existing": "Reconectează modulul de amprentă înregistrat"
      },
      "title": "Protecția modulului de amprentă",
      "failure": "Verificarea protecției a eșuat: {{reason}}",
      "states": {
        "offline": "Cititorul de amprentă este offline.",
        "action_registration_pending": "Cititorul este online, dar acțiunile Home Assistant necesare se înregistrează încă. Așteaptă puțin, apoi reîmprospătează starea firmware-ului.",
        "component_failed": "Modulul de amprentă nu a răspuns prin UART. Conectează TX de la ESP32 la RX de la modul și RX de la ESP32 la TX de la modul, cu masă comună și 57.600 baud. Semnalele UART folosesc logică de 3,3 V, dar aceasta nu este neapărat tensiunea de alimentare a modulului: conectează V+ al modulului la tensiunea cerută de fișa tehnică (de obicei 5 V pentru modulele Grow optice cu 300 de sloturi). Nu conecta TX la TX.",
        "firmware_manifest_unavailable": "Cititorul nu a publicat un manifest de firmware compatibil.",
        "firmware_mismatch": "Firmware-ul live nu se potrivește cu metoda de securitate a amprentei configurată.",
        "native_stage2_required": "Etapa 1 a protecției native este instalată. Flashează etapa 2 înainte de înrolare sau autentificare.",
        "native_stage2_ready": "Etapa 2 a protecției native cu două flashări este activă.",
        "protected_verified": "Acest cititor este legat de modulul lui fizic de amprentă verificat.",
        "provisioning": "Securitatea modulului este în curs de configurare. Autorizarea cu amprentă rămâne blocată.",
        "unprotected": "Asocierea modulului este dezactivată. Poate fi acceptat un alt modul cu sloturi ocupate care se potrivesc.",
        "replacement_suspected": "Modulul conectat nu a dovedit identitatea așteptată. Autorizarea cu amprentă este pusă în carantină.",
        "recovery_required": "Secretul local de protecție este indisponibil sau o operațiune întreruptă necesită recuperare de către administrator. Modulele Grow nu pot fi resetate prin software fără o parolă curentă validă; folosește recuperarea documentată de producător sau înlocuiește modulul dacă niciun candidat din seif nu se autentifică.",
        "inventory_mismatch": "Inventarul sloturilor modulului s-a schimbat neașteptat. Verifică modulul înainte de a restabili accesul cu amprentă.",
        "provisioning_required": "Protecția este activată, dar modulul fizic trebuie securizat înainte ca amprentele să poată autoriza acțiuni.",
        "verification_unavailable": "Ultima verificare a modulului nu a putut fi finalizată. Folosește Recuperare înainte de a folosi amprentele.",
        "disabling": "Modulul este readus la valorile de securitate din fabrică. Autorizarea cu amprentă rămâne blocată până când modificarea este salvată durabil.",
        "esphome_entry_unavailable": "Intrarea integrării ESPHome a cititorului nu este încărcată. Reîncarcă-o și confirmă că nodul se reconectează.",
        "firmware_update_required": "Firmware-ul instalat nu poate răspunde la o cerere de stare a amprentei la cerere. Reflashează-l cu o definiție RUBISE actuală.",
        "firmware_response_timeout": "RUBISE a cerut un manifest de firmware nou, dar cititorul nu a răspuns la timp. Verifică permisiunea acțiunii HA, conectivitatea și acțiunea de stare generată.",
        "ha_actions_disabled": "Home Assistant blochează acțiunile trimise de acest dispozitiv ESPHome. Deschide Setări > Dispozitive și servicii > ESPHome, deschide configurația acestui dispozitiv și activează „Allow the device to perform Home Assistant actions”.",
        "ha_actions_unknown": "RUBISE nu a putut verifica permisiunea pentru acțiunile Home Assistant a acestui dispozitiv ESPHome. Confirmă că intrarea integrării lui ESPHome încă deține dispozitivul gestionat, este încărcată și permite acțiuni Home Assistant.",
        "unknown": "Pregătirea amprentei nu a fost confirmată. Reîmprospătează sau diagnostichează cititorul în ESPHome Manager.",
        "preview_required": "Această confirmare a expirat sau nu se mai potrivește cu cititorul. Pornește din nou acțiunea de pe cardul curent al cititorului.",
        "service_rejected": "Home Assistant a respins payload-ul acțiunii de amprentă. Reîncarcă RUBISE și încearcă din nou Recuperarea. Dacă persistă, reflashează YAML-ul cititorului.",
        "revision_stale": "Configurația cititorului s-a schimbat după deschiderea acestei confirmări. Verifică starea curentă și pornește din nou acțiunea.",
        "verification_required": "Firmware-ul este conectat, dar credențiala modulului din seif nu a fost autentificată în această sesiune de pornire. Folosește Recuperare."
      },
      "freshEnrollmentRequired": "Fiecare amprentă trebuie înrolată din nou pe modulul de înlocuire. Numerele de slot existente nu sunt de încredere.",
      "previews": {
        "replace": "RUBISE va crea o nouă generație de asociere a modulului. Toate credențialele de amprentă anterioare vor fi suspendate și vor necesita o nouă înrolare.",
        "verify": "RUBISE va autentifica modulul curent și îi va compara capacitatea, nivelul de securitate și inventarul complet de sloturi cu înregistrarea protejată.",
        "recover": "RUBISE va încerca mai întâi secretul curent, perechile persistente din etape parțiale și intrările locale de recuperare necarantinate lăsate de operațiuni întrerupte. Aceste verificări sunt doar pentru citire; NVM-ul modulului este modificat doar după ce una reușește. Amprentele rămân blocate până când verificarea finală reușește.",
        "provision": "RUBISE va păstra șabloanele existente prezente fizic, va seta o parolă și o adresă private ale modulului, va verifica inventarul sloturilor și va asocia credențialele cu acest modul.",
        "disable": "RUBISE va autentifica modulul curent, îi va reseta parola și adresa la valorile din fabrică și apoi va permite potrivirea veche, doar după slot. Aceasta reduce protecția la înlocuire.",
        "restore_credentials_input": "Introdu o parolă și o adresă curente cunoscute. RUBISE face o autentificare și o verificare a inventarului doar în citire, înainte de a oferi salvarea oricărui lucru.",
        "setup_new": "Acest modul gol s-a autentificat cu un profil din fabrică cunoscut. Confirmă înainte ca RUBISE să creeze o nouă generație de asociere și să instaleze credențiale de protecție aleatorii.",
        "restore_credentials": "Tuplul de autorizare trimis s-a autentificat în sesiunea de pornire curentă. Confirmă rezultatul redactat înainte de a restabili intrarea din seiful criptat sau de a proteja un modul gol.",
        "delete_slot": "Verifică acest șablon fizic neasociat înainte de a-l șterge. Credențialele asociate trebuie eliminate în Managerul de credențiale.",
        "slots": "RUBISE va autentifica modulul protejat și va citi inventarul complet al sloturilor. Aceasta nu modifică modulul.",
        "setup_with_templates": "Acest modul văzut pentru prima dată s-a autentificat cu un profil din fabrică cunoscut și conține amprente salvate. RUBISE îl va proteja fără a șterge șabloanele, apoi va deschide verificarea amprentelor salvate.",
        "reconnect_existing": "Inventarul modulului autentificat din fabrică se potrivește exact cu acest cititor înregistrat. RUBISE va restabili tuplul protejat existent și îi va păstra asocierea, generația și atribuirile de credențiale."
      },
      "refreshingStatus": "Se reîmprospătează starea firmware-ului…",
      "statusReady": "Firmware-ul cititorului de amprentă și modulul Grow sunt pregătite pentru înrolare.",
      "credentials": {
        "address": "Adresa curentă a modulului",
        "password": "Parola curentă a modulului",
        "addressHelp": "Exact opt cifre hexazecimale. Adresa standard din fabrică: FFFFFFFF.",
        "passwordHelp": "Exact opt cifre hexazecimale. Este verificată o singură dată și nu este niciodată returnată către browser."
      },
      "appearsFactoryDefault": "Pare setat din fabrică",
      "inventoryCount": "Număr de șabloane verificate: {{count}}",
      "inventoryCount_one": "Număr de șabloane verificate: {{count}}",
      "inventoryCount_few": "Număr de șabloane verificate: {{count}}",
      "detection": {
        "unsupported": "Acest firmware nu poate efectua configurarea protejată a modulului.",
        "factory_empty": "Pare setat din fabrică și gol. Pregătit pentru configurarea protejată.",
        "unreachable": "Modulul nu a răspuns la sondele de detecție limitate, doar pentru citire.",
        "known_protected": "Tuplul de autorizare existent din seif autentifică acest modul.",
        "ambiguous": "Modulul a răspuns inconsecvent. Inspectează diagnosticarea înainte de a schimba securitatea.",
        "credentials_required": "Modulul comunică, dar niciunul dintre tuplurile de autorizare cunoscute de RUBISE nu îl autentifică.",
        "factory_with_templates": "Credențialele din fabrică se autentifică, dar există șabloane. Configurarea este blocată până la verificarea înlocuirii sau adoptării.",
        "known_recoverable": "Un tuplu de autorizare persistent pentru aceeași asociere a modulului îl autentifică. Recuperarea păstrează șabloanele, sloturile, generația și asocierile credențialelor."
      },
      "credentialResults": {
        "restore_known_binding": "Credențialele se potrivesc cu asocierea de încredere a modulului acestui cititor.",
        "setup_empty": "Credențialele autentifică un modul gol. RUBISE le va înlocui cu credențiale noi, protejate.",
        "inventory_review_required": "Credențialele se autentifică, dar inventarul nu poate moșteni această asociere. Folosește înlocuirea sau verificarea adoptării."
      },
      "credentialsAcknowledgement": "Salvează aceste credențiale doar după ce autentificarea live și verificarea inventarului reușesc.",
      "credentialsRestored": "Credențialele de autorizare ale modulului au fost verificate și restabilite. Reîmprospătează pregătirea înainte de înrolare.",
      "setupAcknowledgement": "Înțeleg că modulul va fi blocat la această instalare RUBISE până când protecția este dezactivată online.",
      "freshEnrollmentAcknowledgement": "Înțeleg că asocierile anterioare cu amprente vor fi suspendate și că fiecare amprentă trebuie înrolată din nou.",
      "setupWarnings": "Hardware-ul Grow nu poate dovedi că este cu adevărat nou. RUBISE va schimba definitiv parola și adresa acestui modul, iar noile credențiale vor exista doar în seiful local criptat. Configurațiile standard sau din fabrică nu îl pot folosi cât timp protecția este activată. Dezactivează protecția cât timp modulul este online, înainte de a-l muta la alt controler. Pierderea atât a seifului, cât și a credențialelor modulului poate necesita recuperare de la producător sau înlocuirea modulului. Configurarea nu înrolează și nu șterge șabloane de amprentă.",
      "slots": {
        "delete": "Șterge",
        "slot": "Slot {{slot}}",
        "empty": "{{count}} de sloturi goale",
        "empty_one": "{{count}} slot gol",
        "empty_few": "{{count}} sloturi goale",
        "identifyAssign": "Identifică și atribuie",
        "bindingSummary": "{{bound}} asociate · {{unbound}} neasociate",
        "unbound": "Șablon fizic neasociat",
        "summary": "{{occupied}} din {{capacity}} sloturi ocupate",
        "none": "Modulul nu are șabloane de amprentă salvate.",
        "bound": "Asociat cu {{name}}. Elimină-l în Managerul de credențiale.",
        "deleted": "Slotul de amprentă salvat a fost șters, iar inventarul verificat a fost actualizat.",
        "deleteWarning": "Ștergi șablonul de amprentă stocat în slotul fizic {{slot}}? Aceasta nu poate fi anulată."
      },
      "uiStates": {
        "ready": "Pregătit",
        "checking": "Se verifică modulul",
        "reviewTemplates": "Verifică amprentele salvate",
        "reconnecting": "Se reconectează automat",
        "replacementRequired": "Este necesară verificarea înlocuirii",
        "reconnectRequired": "Este necesară confirmarea reconectării"
      },
      "reconciliation": {
        "ready": "Modulul a fost verificat automat.",
        "recovered": "Protecția întreruptă a modulului a fost recuperată automat.",
        "factory_empty": "Acest modul pare setat din fabrică și este pregătit pentru configurare.",
        "unreachable": "Modulul nu a răspuns la verificările limitate de autorizare.",
        "ambiguous": "Modulul a răspuns, dar starea lui nu a putut fi clasificată în siguranță.",
        "disable_completed": "Operațiunea întreruptă de dezactivare a protecției s-a finalizat automat.",
        "inventory_mismatch": "Inventarul amprentelor salvate nu se potrivește cu acest modul înregistrat.",
        "credentials_required": "Modulul comunică, dar niciun tuplu de autorizare cunoscut nu îl autentifică.",
        "factory_with_templates": "Acest modul pare setat din fabrică și conține amprente salvate care necesită verificare.",
        "factory_reconnect_required": "Modulul înregistrat folosește autorizarea din fabrică și necesită confirmarea reconectării.",
        "known_protected": "Tuplul de autorizare RUBISE înregistrat s-a autentificat.",
        "unsupported": "Firmware-ul instalat nu acceptă acest flux de reconciliere.",
        "known_recoverable": "O credențială de recuperare salvată s-a autentificat. Confirmă recuperarea înainte de a folosi acest cititor."
      }
    },
    "companion": {
      "unassigned": "Neatribuit",
      "assignedUser": "Utilizator RUBISE atribuit",
      "chooseUser": "Alege un utilizator",
      "status": {
        "ready": "Pregătit",
        "notReady": "Nepregătit"
      },
      "actions": {
        "disarm": "Dezarmare",
        "arm_home": "Armare Acasă",
        "arm_away": "Armare Plecat",
        "arm_night": "Armare Noapte",
        "arm_vacation": "Armare Vacanță",
        "arm_custom_bypass": "Armare cu ocolire personalizată"
      },
      "profiles": {
        "personal": "Personal",
        "notification_only": "Doar notificări",
        "shared_alarm_interface": "Panou de alarmă"
      },
      "capabilities": {
        "supported": "Acceptat",
        "unsupported": "Neacceptat",
        "unknown": "Capabilitate necunoscută"
      },
      "check": "Verifică pregătirea",
      "reason": "Pregătire: {{reason}}",
      "unassign": "Elimină atribuirea",
      "configure": "Configurează securitatea",
      "usageProfile": "Profilul de utilizare al dispozitivului",
      "actionOverrides": "Suprascrieri per acțiune",
      "dialogTitle": "Acțiuni securizate — {{name}}",
      "policies": {
        "inherit": "Moștenește politica globală",
        "secure_device": "Aprobarea securizată a dispozitivului",
        "secure_device_with_pin_fallback": "Dispozitiv securizat, cu PIN ca alternativă",
        "rubise_pin": "PIN RUBISE"
      },
      "secureApproval": "Aprobarea securizată a dispozitivului",
      "title": "Dispozitive Companion personale",
      "pinFallback": "Permite alternativa PIN RUBISE",
      "defaultPolicy": "Politica implicită pentru acțiunile protejate",
      "ready": "Aprobarea securizată a dispozitivului este pregătită.",
      "userSummary": "{{count}} de dispozitive Companion atribuite",
      "userSummary_one": "{{count}} dispozitiv Companion atribuit",
      "userSummary_few": "{{count}} dispozitive Companion atribuite",
      "saved": "Securitatea dispozitivului Companion a fost salvată.",
      "notReady": "Aprobarea securizată a dispozitivului nu este pregătită: {{reason}}.",
      "profileHelp": {
        "notification_only": "Primește doar notificări și nu poate aproba acțiuni protejate.",
        "personal": "Un dispozitiv controlat de un singur utilizator atribuit. Eligibil pentru aprobarea securizată a dispozitivului.",
        "shared_alarm_interface": "Un control de alarmă comun. Poate primi notificări, dar nu poate reprezenta un singur utilizator pentru aprobarea securizată."
      },
      "empty": "Nu este înregistrată nicio destinație de notificare Companion App. Descoperă una mai întâi din Dispozitive.",
      "sosUnchanged": "Confirmarea și rezolvarea SOS păstrează politicile existente de PIN RUBISE și de dispozitive de încredere; această setare nu extinde autoritatea SOS.",
      "securityWarning": "Atribuie doar un dispozitiv personal controlat de acest utilizator. Tabletele de alarmă comune și dispozitivele doar pentru notificări nu pot aproba acțiuni protejate.",
      "pinFallbackHelp": "Generează acțiunea PIN existentă când aprobarea securizată nu poate fi oferită în siguranță. O nepotrivire de securitate sau o retransmitere nu revine niciodată la PIN după ce butonul a fost apăsat.",
      "secureApprovalHelp": "Permite acestui dispozitiv personal să aprobe o acțiune eligibilă din notificare după autentificarea dispozitivului. Permisiunea este de unică folosință, de scurtă durată și legată de acest dispozitiv, utilizator, acțiune și incident.",
      "description": "Atribuie utilizatorilor RUBISE destinații de notificare Companion App de încredere și alege cum sunt aprobate acțiunile protejate ale alarmei. Managerul de credențiale este sursa de adevăr pentru această relație de securitate."
    },
    "errors": {
      "haReaderAddFailed": "Cititorul Home Assistant nu a putut fi adăugat.",
      "defaultsSaveFailed": "Valorile implicite ale credențialelor nu au putut fi salvate.",
      "activityLoadFailed": "Activitatea credențialelor nu a putut fi încărcată.",
      "readerPolicySaveFailed": "Politica cititorului de credențiale nu a putut fi salvată.",
      "readerRestoreFailed": "Cititorul de credențiale nu a putut fi restabilit.",
      "enrollmentFailed": "Înrolarea credențialei nu a putut fi finalizată.",
      "bindingSaveFailed": "Asocierea cititorului de credențiale nu a putut fi salvată.",
      "haDiscoveryFailed": "Descoperirea cititoarelor Home Assistant nu a putut fi finalizată.",
      "esphomeDiscoveryFailed": "Descoperirea cititoarelor ESPHome nu a putut fi finalizată.",
      "policyTestFailed": "Testul politicii credențialelor nu a putut fi finalizat.",
      "bindingRemoveFailed": "Asocierea cititorului de credențiale nu a putut fi eliminată.",
      "activityCleanupFailed": "Curățarea activității credențialelor nu a putut fi finalizată.",
      "fingerprintPreviewFailed": "Previzualizarea protecției amprentei nu a putut fi încărcată.",
      "enrollmentStatusFailed": "Starea înrolării credențialei nu a putut fi reîmprospătată.",
      "fingerprintOperationFailed": "Operațiunea de protecție a amprentei nu a putut fi finalizată.",
      "readerLifecycleFailed": "Schimbarea ciclului de viață al cititorului de credențiale nu a putut fi finalizată.",
      "alarm_not_disarmed": "Dezarmează alarma înainte de a începe un test.",
      "test_busy": "Un alt test sau o înrolare este în curs. Încearcă din nou după ce se termină."
    },
    "capability": {
      "untrusted": "Fără încredere",
      "identity_only": "Doar identificare",
      "authentication": "Autentificare",
      "direct_action": "Acțiune directă"
    },
    "actionTags": {
      "title": "Etichete care rulează acțiuni",
      "count_one": "{{count}} etichetă",
      "count_few": "{{count}} etichete",
      "count": "{{count}} de etichete",
      "edit": "Editați în Rețete",
      "purpose": "La ce folosește?",
      "person": "Arată cine este cineva",
      "personHelp": "O etichetă, un card sau un deget care armează și dezarmează în numele acelei persoane.",
      "actions": "Rulează acțiuni",
      "actionsHelp": "Un autocolant sau un cod care stinge luminile, armează modul Noapte și altele. Se configurează în Rețete.",
      "homeAssistantTitle": "Etichete Home Assistant",
      "homeAssistantHelp": "RUBISE nu are setări pentru acestea. Este posibil ca Home Assistant să le folosească deja într-o automatizare.",
      "giveActions": "Dați-i acțiuni",
      "makePersonal": "Faceți-o personală",
      "open": "Afișați această etichetă",
      "loadFailed": "Etichetele Home Assistant nu au putut fi încărcate.",
      "labelFailed": "Eticheta de tipărit nu a putut fi deschisă."
    }
  },
  "mqttReliability": {
    "queueDepth": "Mesaje în coadă",
    "overflow": "Mesaje eliminate",
    "expired": "Comenzi expirate",
    "duplicates": "Comenzi duplicate",
    "retainedState": "Stare salvată a brokerului",
    "retainedPolicy": "Citiri salvate ale brokerului",
    "ignore": "Ignoră citirile salvate",
    "cleanup": "Curățare de topicuri în așteptare",
    "state_only": "Afișează doar starea salvată",
    "trigger": "Permite citirilor salvate să declanșeze acțiuni"
  },
  "cameras": {
    "previewOff": "Previzualizare automată oprită",
    "genericMediaOnly": "Generic Camera publică video, nu evenimente de detecție. Starea camerei „idle” nu indică mișcare sau o persoană. Adaugă o sursă de detecție a producătorului sau ONVIF ori alege mai jos o entitate HA existentă.",
    "availableDetectionSources": "Surse de detecție Home Assistant",
    "chooseDetectionSource": "Alege o sursă de detecție",
    "sameDevice": "Același dispozitiv",
    "sameDeviceSources": "surse nemapate pe acest dispozitiv HA",
    "noPublishedSources": "Home Assistant nu a publicat nicio entitate de detecție. Un flux al camerei singur nu poate oferi detectarea persoanelor.",
    "catalogSafety": "Sursele noi încep doar ca diagnosticare. Alege o sursă exactă pentru persoane și o zonă de alarmă înainte de a le folosi pentru alarmă.",
    "refreshPartial": "Este posibil ca modificarea să fi fost salvată, dar starea camerei nu a putut fi reîmprospătată. Reîncarcă pagina înainte de a încerca din nou.",
    "snapshotSourceFailed": "Home Assistant nu a putut obține o imagine statică. Verifică adresa URL Still Image sau sursa de flux a camerei în Home Assistant.",
    "snapshotNotSupported": "Această cameră nu are o sursă funcțională de instantanee. Configurează un furnizor de imagini statice în Home Assistant sau folosește instantaneele ONVIF.",
    "attention": "Necesită atenție",
    "available": "Disponibile",
    "unavailable": "Indisponibile",
    "configure": "Configurează",
    "save": "Salvează",
    "close": "Închide",
    "onvif": {
      "password": "Parolă",
      "up": "Înclină în sus",
      "zoom_in": "Mărește",
      "username": "Nume de utilizator",
      "left": "Rotește la stânga",
      "zoom_out": "Micșorează",
      "right": "Rotește la dreapta",
      "down": "Înclină în jos",
      "port": "Portul ONVIF",
      "add": "Adaugă camera",
      "topics": "topicuri de evenimente",
      "ptzAvailable": "PTZ disponibil",
      "profiles": "profiluri media",
      "test": "Testează conexiunea",
      "select": "Folosește această cameră",
      "ptzUnavailable": "Fără capacitate PTZ",
      "probeReady": "Conexiune verificată",
      "relink": "Reasociază camera ONVIF",
      "discover": "Descoperă camere locale",
      "title": "Adaugă cameră ONVIF directă",
      "host": "Adresa IP locală a camerei",
      "name": "Nume afișat (opțional)",
      "ptzControls": "Rotire, înclinare și zoom ale camerei",
      "safeDefaults": "Topicurile de evenimente încep doar ca diagnosticare. Alege explicit o intrare de alarmă după înrolare.",
      "clockProblem": "Ceasul camerei este greșit sau nu poate fi citit, așa că RUBISE îi ignoră detecțiile. Setează data și ora camerei, apoi verifică o detecție în direct.",
      "haTransportGuidance": "În Home Assistant, deschide Setări > Dispozitive și servicii > ONVIF > Configurează. Pentru Tapo C200, încearcă mai întâi transportul RTSP UDP; UDP multicast a livrat evenimente Person într-un test, în timp ce TCP/HTTP nu. Transportul RTSP controlează videoul, așa că verifică un eveniment Person live pentru fiecare cameră înainte de a o folosi pentru alarmă."
    },
    "enable": "Activează",
    "disable": "Dezactivează",
    "exclude": "Exclude",
    "restore": "Restabilește",
    "forget": "Uită",
    "reconcile": "Reîmprospătează capabilitățile",
    "lifecycle": {
      "managed": "Gestionate",
      "disabled": "Dezactivate",
      "excluded": "Excluse"
    },
    "zone": "Zonă",
    "destination": {
      "diagnostics": "Doar diagnosticare",
      "ignore": "Ignoră",
      "alert_only": "Doar alertă",
      "alarm_sensor": "Senzor de alarmă"
    },
    "type": {
      "motion": "Mișcare",
      "occupancy": "Ocupare",
      "sound": "Sunet",
      "tamper": "Sabotaj",
      "custom": "Personalizat",
      "pet": "Animal de companie",
      "person": "Persoană",
      "vehicle": "Vehicul",
      "package": "Colet",
      "doorbell": "Sonerie de ușă",
      "intrusion": "Intruziune",
      "crying": "Plânsul unui bebeluș",
      "glass_break": "Spargere de geam",
      "scene_change": "Schimbarea scenei",
      "line_crossing": "Trecerea unei linii",
      "health_problem": "Problemă a camerei"
    },
    "title": "Camere",
    "stopTest": "Oprește testul",
    "alertOnly": "Doar alertă",
    "working": "Se lucrează...",
    "openCamera": "Deschide camera",
    "name": "Numele camerei",
    "destinationLabel": "Utilizare în RUBISE",
    "add": "Gestionează camera",
    "takeSnapshot": "Fă un instantaneu",
    "alarmSensors": "Senzori cameră",
    "lastDetection": "Ultima detecție",
    "detectionType": "Tipul detecției",
    "managed": "Camere gestionate",
    "candidates": "Camere Home Assistant",
    "test": "Testează detecțiile",
    "group": {
      "home_assistant": "Camere Home Assistant",
      "onvif": "Camere ONVIF directe",
      "manual": "Camere generice / manuale",
      "unavailable": "Indisponibile / necesită reparare"
    },
    "discover": "Descoperă camere",
    "noMedia": "Nicio entitate cameră",
    "detectionSource": "Entitate de detecție",
    "snapshotLoading": "Se încarcă instantaneul",
    "addManual": "Adaugă sursă de cameră",
    "sourceEventType": "Tipul evenimentului sursă",
    "onvifTopic": "Topic de eveniment ONVIF",
    "keepZone": "Păstrează zona curentă",
    "detections": "Canale de detecție",
    "mapTopic": "Adaugă ca diagnosticare",
    "testObserved": "Detecții observate",
    "addDetection": "Adaugă sursă de detecție",
    "unknownTopics": "Topicuri ONVIF nemapate",
    "snapshotAlt": "Instantaneu de configurare a camerei",
    "saved": "Setările camerei au fost salvate.",
    "identity": "Identitatea stabilă a sursei",
    "empty": "Încă nu există camere gestionate.",
    "cameraEntity": "Entitate cameră Home Assistant (opțional)",
    "errors": {
      "onvif_ptz_busy": "O altă mișcare PTZ este în desfășurare.",
      "onvif_credentials_invalid": "Introdu numele de utilizator și parola camerei.",
      "onvif_endpoint_invalid": "Introdu o gazdă și un port ONVIF locale valide.",
      "onvif_connect_timeout": "Camera ONVIF nu a răspuns la timp.",
      "onvif_ptz_failed": "Comanda PTZ a eșuat. Detecția nu este afectată.",
      "onvif_endpoint_already_managed": "Acest punct final ONVIF este deja gestionat de RUBISE.",
      "sensor_binding_conflict": "Această entitate este deja asociată cu alt senzor gestionat.",
      "camera_zone_required": "Alege o zonă înainte de a folosi această detecție pentru alarmă.",
      "camera_test_already_active": "Un test de detecție al camerei rulează deja. Oprește-l mai întâi.",
      "onvif_discovery_failed": "Descoperirea ONVIF a eșuat; introdu adresa camerei manual.",
      "camera_detection_entity_missing": "Entitatea de detecție nu este disponibilă în prezent în Home Assistant.",
      "onvif_probe_busy": "Rulează prea multe teste de conexiune cu camere. Încearcă din nou în scurt timp.",
      "onvif_ptz_unsupported": "Acest profil de cameră nu acceptă mișcarea PTZ continuă în siguranță.",
      "camera_detection_source_conflict": "Această sursă de detecție este deja atribuită altui canal al camerei.",
      "camera_save_failed": "Configurația camerei nu a putut fi salvată. Nu s-a aplicat nicio modificare.",
      "onvif_discovery_unavailable": "Descoperirea ONVIF locală este indisponibilă; introdu adresa camerei manual.",
      "onvif_connect_failed": "Nu m-am putut conecta la camera ONVIF. Verifică adresa și credențialele ei.",
      "camera_event_type_required": "Introdu tipul exact al evenimentului sursă înainte de a folosi acest eveniment pentru alerte sau alarme.",
      "onvif_already_in_home_assistant": "Această cameră ONVIF este deja configurată în Home Assistant. Folosește în schimb entitățile ei HA.",
      "onvif_dependency_unavailable": "Biblioteca ONVIF opțională nu a putut fi instalată. Detecțiile camerelor Home Assistant nu sunt afectate.",
      "onvif_ptz_stop_failed": "Comanda de oprire PTZ a eșuat. Verifică poziția camerei; timpul de expirare de pe dispozitiv ar trebui să oprească mișcarea."
    },
    "onvifItem": "Element de eveniment ONVIF (intrare exactă, ex. ishuman)",
    "snapshotPrivacy": "Această previzualizare de configurare nu este stocată de RUBISE.",
    "error": "Operațiunea camerei nu a putut fi finalizată.",
    "snapshotUnavailable": "Home Assistant nu oferă un proxy de instantanee pentru această cameră.",
    "forgetConfirm": "Uiți această cameră și toate credențialele ONVIF directe stocate?",
    "snapshotFailed": "Cererea de instantaneu a eșuat; detecția camerei nu este afectată.",
    "noDetections": "Nicio sursă de detecție configurată. Adaugă o entitate Home Assistant acceptată.",
    "discoveryUnavailable": "Descoperirea camerelor este indisponibilă. Detecțiile camerelor gestionate rămân active.",
    "intro": "Folosește detecțiile camerelor ca senzori de alarmă și ca alerte. Home Assistant se ocupă de videoul live.",
    "manualMediaNote": "Sursele doar video nu oferă detecții. Asociază un senzor binar sau o entitate de eveniment pentru a le folosi la alarmă.",
    "monitor": "Monitorizare",
    "manage": "Gestionare",
    "previous": "Anterior",
    "next": "Următor",
    "seconds": "secunde",
    "off": "Oprit",
    "detectedAt": "Detectat",
    "capturedAt": "Capturat",
    "refreshPreview": "Reîmprospătează imaginea",
    "noPreview": "Încă nu există previzualizare",
    "captureFailed": "Captura a eșuat",
    "eventStills": "Imagini statice ale detecțiilor",
    "captureInterval": "Previzualizare automată",
    "noEventStills": "Nicio imagine statică de detecție",
    "captureQueued": "Captura imaginii statice a fost pusă în coadă.",
    "eventStillAlt": "Imagine statică a detecției camerei",
    "captureOnDetection": "Capturează o imagine statică la această detecție",
    "actionsMore": "Mai multe acțiuni",
    "overview": "Prezentare generală",
    "diagnostics": "Diagnosticare",
    "useForAlerts": "Alerte senzori",
    "useForAlarm": "Declanșare alarmă",
    "observedLive": "Activitate live observată",
    "inferredType": "Tip dedus din nume",
    "advertisedOnly": "Disponibil, încă neobservat",
    "addOrRepairSource": "Adaugă sau repară o sursă de detecție",
    "advancedSource": "Detaliile sursei și maparea manuală",
    "neverObserved": "Nicio activitate de detecție înregistrată încă",
    "motionWarning": "Mișcarea generică poate fi declanșată de insecte, animale de companie sau de sensibilitatea camerei. Verifică evenimentele reale înainte de a o folosi pentru alarmă.",
    "access": "Acces mobil",
    "mobileControls": "Comenzi mobile ale camerei",
    "mobileAccess": "Cine poate vedea această cameră",
    "mobileAccessModes": {
      "admin_only": "Doar administratorii",
      "all": "Toate profilurile mobile",
      "restricted": "Doar utilizatorii selectați"
    },
    "mobileAccessAllow": "Utilizatori permiși",
    "mobileAccessMode": "Politică de vizualizare",
    "mobileAccessDeny": "Utilizatori excluși",
    "addCatalogDetection": "Adaugă din catalog",
    "addManualDetection": "Adaugă manual"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Stocare {used}; recuperare {recovery}; liber {free}",
      "capacityForecast": "Creșterea jurnalului {daily}/zi; autonomia rezervei {days} zile (fără recuperare de spațiu)",
      "capacityWarning": "Stocarea poate atinge rezerva jurnalului în decurs de 7 zile.",
      "pendingMutations": "În așteptare {count}; dimensiune estimată {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Exportul se încadrează în limitele importatorului.",
      "importWarning": "Exportul este aproape de sau în afara limitelor importatorului, sau compatibilitatea este necunoscută.",
      "importNearLimit": "Exportul se încadrează, dar este aproape de o limită de dimensiune a importatorului.",
      "importIncompatible": "Exportul nu respectă limitele sau schema curentă a importatorului.",
      "importUnknown": "Compatibilitatea exportului este necunoscută, deoarece limita HTTP nu este disponibilă."
    }
  }
};
