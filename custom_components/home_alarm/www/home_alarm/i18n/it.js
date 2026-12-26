export default {
  "meta": {
    "id": "it",
    "label": "Italian",
    "nativeLabel": "Italiano",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Impossibile caricare il pannello di RUBISE Home Alarm."
    },
    "tabs": {
      "overview": "Riepilogo",
      "users": "Utenti",
      "modes": "Modalità",
      "zones": "Zone",
      "sensors": "Sensori",
      "rfBridge": "RF Bridge",
      "devices": "Dispositivi",
      "recipes": "Ricette",
      "esphomeManager": "Gestione ESPHome",
      "notifications": "Notifiche",
      "sensorAlerts": "Avvisi dei sensori",
      "system": "Sistema",
      "mqttManager": "Gestione MQTT",
      "help": {
        "overview": "Stato attuale dell'allarme e riepilogo della configurazione.",
        "users": "PIN, ruoli e credenziali.",
        "modes": "Comportamento delle modalità di inserimento.",
        "zones": "Gruppi di sensori e aree.",
        "sensors": "Sensori di allarme gestiti.",
        "sensorAlerts": "Regole di avviso per singolo sensore.",
        "notifications": "Dispositivi, gruppi e regole di notifica.",
        "recipes": "Azioni e pianificazioni avviate dall'allarme.",
        "devices": "Rileva le entità di Home Assistant.",
        "mqttManager": "Bridge MQTT e rilevamento.",
        "rfBridge": "Abbinamento e diagnostica dei sensori RF integrati.",
        "esphomeManager": "Dispositivi ESPHome e generatore YAML.",
        "system": "Impostazioni globali.",
        "alarmCard": "Personalizza la scheda allarme della dashboard e l'assistente di configurazione.",
        "sos": "Coercizione silenziosa, sorgenti di panico e incidenti di emergenza."
      },
      "alarmCard": "Scheda allarme",
      "sos": "SOS / Coercizione"
    },
    "common": {
      "actions": "Azioni",
      "add": "Aggiungi",
      "adding": "Aggiunta in corso...",
      "advancedMode": "Modalità avanzata",
      "alarm": "Allarme",
      "all": "Tutti",
      "apply": "Applica",
      "available": "disponibile",
      "bindings": "associazione/i",
      "cancel": "Annulla",
      "close": "Chiudi",
      "change": "Cambia",
      "clear": "Cancella",
      "confirm": "Conferma",
      "conflict": "Le impostazioni sono state modificate altrove. Aggiorna e controlla prima di salvare.",
      "continue": "Continua",
      "copy": "Copia",
      "copied": "copiato",
      "delete": "Elimina",
      "disable": "Disattiva",
      "diagnostics": "Diagnostica",
      "disabled": "disattivato",
      "duplicate": "Duplica",
      "edit": "Modifica",
      "enable": "Attiva",
      "enabled": "attivato",
      "error": "Errore",
      "export": "Esporta",
      "import": "Importa",
      "inactive": "Inattivo",
      "active": "Attivo",
      "id": "ID",
      "language": "Lingua",
      "loading": "Caricamento",
      "managed": "Gestito",
      "no": "No",
      "never": "mai",
      "none": "Nessuno",
      "refresh": "Aggiorna",
      "reload": "Ricarica",
      "remove": "Rimuovi",
      "replace": "Sostituisci",
      "retry": "Riprova",
      "reset": "Reimposta",
      "resetStats": "Azzera statistiche",
      "save": "Salva",
      "saved": "Salvato",
      "saving": "Salvataggio...",
      "search": "Cerca",
      "settings": "Impostazioni",
      "showAll": "Mostra tutti ({{count}})",
      "showAll_one": "Mostra tutto ({{count}})",
      "showLess": "Mostra meno",
      "unavailable": "non disponibile",
      "unknown": "Sconosciuto",
      "unsaved": "Non salvato",
      "validate": "Convalida",
      "yes": "Sì",
      "states": {
        "disarmed": "Disinserito",
        "armed_home": "Inserito (casa)",
        "armed_away": "Inserito (fuori casa)",
        "armed_night": "Inserito (notte)",
        "armed_vacation": "Inserito (vacanza)",
        "armed_custom_bypass": "Inserito (bypass personalizzato)",
        "arming_home": "Inserimento in corso (casa)",
        "arming_away": "Inserimento in corso (fuori casa)",
        "arming": "Inserimento",
        "pending": "In attesa",
        "triggered": "In allarme",
        "sos_triggered": "Allarme SOS / Coercizione",
        "sos_cleared": "SOS / Coercizione terminato"
      },
      "print": "Stampa",
      "deleteConfirm": "Eliminare {{name}}?",
      "help": "Guida",
      "enabledLabel": "Attivato",
      "disabledLabel": "Disattivato",
      "typeToConfirm": "Digita la frase per confermare"
    },
    "errors": {
      "unexpected": "Si è verificato un errore imprevisto",
      "loadConfig": "Impossibile caricare la configurazione",
      "panelSectionFailed": "Impossibile caricare la sezione del pannello",
      "saveFailed": "Salvataggio non riuscito",
      "adminPinRequired": "Per questa modifica serve il PIN amministratore",
      "reloadFailed": "Ricaricamento non riuscito",
      "actionFailed": "Azione non riuscita",
      "sectionFailedToLoad": "Impossibile caricare la sezione del pannello",
      "sectionFailedToRender": "Impossibile visualizzare la sezione del pannello",
      "configReloadFailed": "Ricaricamento della configurazione non riuscito",
      "retry": "Riprova",
      "reloadPanel": "Ricarica il pannello",
      "resumeRecovered": "Pannello ripristinato dopo la ripresa del browser",
      "activeTabUnavailable": "La sezione attiva non è più disponibile",
      "adminPinTitle": "Conferma con il PIN amministratore",
      "admin_pin_required": "Per questa modifica serve il PIN amministratore",
      "transitionRecovered": {
        "title": "Transizione dell'allarme ripristinata",
        "message": "L'operazione di inserimento precedente non è stata completata e l'allarme è tornato a Disinserito."
      }
    },
    "overview": {
      "currentState": "Stato attuale",
      "armDisarm": "Inserisci / Disinserisci",
      "dashboards": "Dashboard",
      "enterPin": "Inserisci il PIN",
      "pinRequired": "PIN richiesto",
      "submit": "Invia",
      "cancelAction": "Annulla",
      "noActiveZones": "Nessuna zona attiva",
      "sensorsOnline": "Sensori online",
      "zonesCovered": "Zone coperte",
      "recentActivity": "Attività recente",
      "cards": {
        "notificationTargets": "Destinazioni delle notifiche",
        "sensorSummary": "Riepilogo dei sensori",
        "systemSetup": "Configurazione del sistema",
        "automationSummary": "Riepilogo delle automazioni",
        "companionTargets": "Destinazioni di notifica Companion",
        "cameras": "Telecamere gestite"
      },
      "metrics": {
        "enabled": "Attivati",
        "available": "Disponibili",
        "unavailable": "Non disponibili",
        "total": "Totale",
        "managed": "Gestiti",
        "known": "Noti",
        "alerts": "Avvisi",
        "armModes": "Modalità di inserimento",
        "visibleZones": "Zone visibili",
        "admins": "Amministratori",
        "otherUsers": "Altri utenti",
        "alarmActions": "Azioni dell'allarme",
        "inputAdapters": "Adattatori di ingresso",
        "schedules": "Pianificazioni",
        "targets": "Destinazioni",
        "alertRules": "Regole di avviso",
        "users": "Utenti",
        "reactions": "Reazioni",
        "actionSchedules": "Pianificazioni delle azioni",
        "vacationSchedules": "Pianificazioni vacanza",
        "alarmSchedules": "Pianificazioni dell'allarme",
        "paired": "Abbinati",
        "warnings": "Avvisi",
        "bursts": "Raffiche",
        "runtime": "Esecuzione",
        "devices": "Dispositivi",
        "panels": "Pannelli"
      },
      "status": {
        "allTargetsReachable": "Tutte le destinazioni attive sono raggiungibili",
        "noEnabledTargets": "Nessuna destinazione di notifica attiva",
        "noActiveSensorAlerts": "Nessun avviso dei sensori attivo",
        "historyPanelEnabled": "Pannello Cronologia attivato",
        "historyPanelDisabled": "Pannello Cronologia disattivato",
        "noAutomationRecipes": "Nessuna ricetta di automazione configurata",
        "moreUnavailable": "{{count}} altre non disponibili",
        "moreUnavailable_one": "{{count}} altra non disponibile",
        "armModesEnabled": "{{count}} modalità di inserimento attive",
        "armModesEnabled_one": "{{count}} modalità di inserimento attiva",
        "usersGuests": "{{users}} utenti, {{guests}} ospiti",
        "reactionsSchedules": "{{reactions}} reazioni, {{schedules}} pianificazioni",
        "targetsCount": "{{count}} destinazioni",
        "targetsCount_one": "{{count}} destinazione",
        "knownSensorsCount": "{{count}} sensori noti",
        "knownSensorsCount_one": "{{count}} sensore noto",
        "sensorAlertsCount": "{{count}} avvisi dei sensori",
        "sensorAlertsCount_one": "{{count}} avviso dei sensori",
        "actionTargetsCount": "{{count}} destinazioni di azione",
        "actionTargetsCount_one": "{{count}} destinazione di azione"
      },
      "hero": {
        "title": "Stato attuale dell'allarme",
        "description": "Il Riepilogo è una dashboard di stato e navigazione. Usa la Smart Alarm Card per i comandi di inserimento e disinserimento.",
        "ready": "Pronto",
        "protected": "Protetto",
        "pending": "Inserimento o attesa",
        "triggered": "Allarme scattato",
        "triggeredBy": "Fatto scattare da {{sensor}}",
        "exitDelay": "Ritardo di uscita: {{seconds}} s",
        "entryDelay": "Ritardo di ingresso: {{seconds}} s",
        "waiting": "In attesa di aggiornamento",
        "lastActivity": "Ultima attività: {{sensor}} · {{time}}",
        "noActivity": "Nessuna attività recente dei sensori"
      },
      "actions": {
        "openAlarmCard": "Apri la scheda allarme",
        "openHistory": "Apri la cronologia",
        "enableHistory": "Attiva la cronologia",
        "openNotifications": "Apri le notifiche",
        "openSensors": "Apri i sensori",
        "openSensorAlerts": "Apri gli avvisi dei sensori",
        "openSystem": "Apri il sistema",
        "openUsers": "Apri gli utenti",
        "openRecipes": "Apri le ricette",
        "openRfBridge": "Apri RF Bridge",
        "openEspHome": "Apri la gestione ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Richiede attenzione",
        "critical": "Critico",
        "neutral": "Stato"
      },
      "health": {
        "title": "Stato di salute del sistema",
        "description": "Schede di stato compatte per i principali sottosistemi di RUBISE Home Alarm.",
        "notifications": {
          "title": "Destinazioni delle notifiche",
          "ok": "Tutte le destinazioni attive sono raggiungibili",
          "unavailable": "{{count}} destinazioni non disponibili",
          "unavailable_one": "{{count}} destinazione non disponibile",
          "disabled": "Notifiche disattivate"
        },
        "sensors": {
          "title": "Riepilogo dei sensori",
          "ok": "Nessun sensore attivo segnalato",
          "active": "{{count}} sensori attivi",
          "active_one": "{{count}} sensore attivo"
        },
        "system": {
          "title": "Configurazione del sistema",
          "ok": "La configurazione di base sembra pronta",
          "historyOff": "Pannello Cronologia disattivato"
        },
        "automation": {
          "title": "Riepilogo delle automazioni",
          "summary": "{{reactions}} reazioni · {{schedules}} pianificazioni",
          "invalid": "{{count}} pianificazioni non valide",
          "invalid_one": "{{count}} pianificazione non valida"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Esecuzione attiva",
          "enabled": "Attivato, in attesa di attività",
          "disabled": "RF Bridge integrato disattivato"
        },
        "esphome": {
          "title": "Gestione ESPHome",
          "summary": "{{count}} dispositivi gestiti",
          "summary_one": "{{count}} dispositivo gestito",
          "empty": "Nessun dispositivo gestito"
        }
      },
      "attention": {
        "title": "Richiede attenzione",
        "description": "Elementi su cui agire, con motivo e impatto chiari.",
        "notificationsDisabled": {
          "title": "Le notifiche sono disattivate",
          "description": "RUBISE è configurato per non inviare notifiche.",
          "reason": "L'interruttore globale Notifiche è disattivato.",
          "impact": "Gli eventi di allarme, SOS e avviso dei sensori possono comunque essere registrati, ma nessuno verrà avvisato tramite le destinazioni configurate."
        },
        "noNotificationTargets": {
          "title": "Nessuna destinazione di notifica configurata",
          "description": "Non c'è nessuna destinazione per l'invio degli avvisi.",
          "reason": "Non è configurata nessuna app mobile, nessun servizio notify e nessuna destinazione con evento personalizzato.",
          "impact": "Anche se le notifiche sono attive, RUBISE non ha dove inviare i messaggi di allarme o di avviso dei sensori."
        },
        "notificationUnavailable": {
          "title": "{{count}} destinazioni di notifica non disponibili",
          "title_one": "{{count}} destinazione di notifica non disponibile",
          "description": "Una o più destinazioni di notifica attive al momento non sono raggiungibili.",
          "reason": "{{count}} destinazioni attive risultano non disponibili o senza informazioni sulla disponibilità.",
          "reason_one": "{{count}} destinazione attiva risulta non disponibile o senza informazioni sulla disponibilità.",
          "impact": "Le notifiche importanti di allarme o di avviso dei sensori potrebbero non raggiungere tutti i dispositivi o servizi previsti."
        },
        "noManagedSensors": {
          "title": "Nessun sensore di allarme gestito",
          "description": "L'allarme non ha un inventario di sensori gestiti da valutare.",
          "reason": "Non è configurato nessun sensore gestito da RUBISE.",
          "impact": "Le zone e le modalità di allarme non possono proteggere la casa finché non vengono aggiunti e assegnati dei sensori."
        },
        "activeSensors": {
          "title": "{{count}} sensori attivi",
          "title_one": "{{count}} sensore attivo",
          "description": "I sensori sono attivi quando lo stato dell'allarme li rende rilevanti.",
          "reason": "L'allarme è inserito, in inserimento, in attesa o in corso e {{count}} sensori sono attivi.",
          "reason_one": "L'allarme è inserito, in inserimento, in attesa o in corso e {{count}} sensore è attivo.",
          "impact": "Sensori aperti o attivi possono influire sulla prontezza, sul ritardo di ingresso/uscita o sul contesto dell'attivazione in corso."
        },
        "sensorAlertsDisabled": {
          "title": "Avvisi dei sensori configurati ma disattivati",
          "description": "Gli avvisi di presenza silenziosi sono configurati ma non scatteranno.",
          "reason": "Esistono {{count}} regole di avviso dei sensori mentre la funzione Avvisi dei sensori è disattivata.",
          "reason_one": "Esiste {{count}} regola di avviso dei sensori mentre la funzione Avvisi dei sensori è disattivata.",
          "impact": "L'allarme principale non cambia, ma queste regole di sola notifica non avviseranno quando i sensori o le zone corrispondenti diventano attivi."
        },
        "historyDisabled": {
          "title": "Pannello Cronologia disattivato",
          "description": "Il pannello Cronologia nativo dettagliato non è registrato.",
          "reason": "L'impostazione del pannello Cronologia dell'allarme è disattivata.",
          "impact": "Il Riepilogo può comunque mostrare un breve riepilogo dell'attività recente, ma cronologie dettagliate, riproduzione, mappe di calore ed esportazioni non sono disponibili dalla barra laterale."
        },
        "noAdmins": {
          "title": "Nessun utente amministratore configurato",
          "description": "Al momento nessun utente RUBISE ha il ruolo di amministratore.",
          "reason": "L'elenco Utenti non contiene utenti con ruolo di amministratore.",
          "impact": "I flussi di gestione e ripristino possono diventare poco chiari, perché le azioni riservate agli amministratori richiedono un account amministratore."
        },
        "invalidSchedules": {
          "title": "{{count}} pianificazioni non valide",
          "title_one": "{{count}} pianificazione non valida",
          "description": "Alcune pianificazioni delle Ricette non sono state registrate dall'utilità di pianificazione.",
          "reason": "{{count}} pianificazioni hanno un orario, un giorno, un'azione o una configurazione di sicurezza non validi.",
          "reason_one": "{{count}} pianificazione ha un orario, un giorno, un'azione o una configurazione di sicurezza non validi.",
          "impact": "Queste pianificazioni non verranno eseguite finché la configurazione non viene corretta."
        },
        "noNextRun": {
          "title": "{{count}} pianificazioni senza prossima esecuzione",
          "title_one": "{{count}} pianificazione senza prossima esecuzione",
          "description": "Alcune pianificazioni attive al momento non risultano destinate a essere eseguite di nuovo.",
          "reason": "{{count}} pianificazioni sono attive ma non hanno un orario di esecuzione futuro.",
          "reason_one": "{{count}} pianificazione è attiva ma non ha un orario di esecuzione futuro.",
          "impact": "La pianificazione potrebbe essere fuori ambito di proposito, oppure potrebbe richiedere una modifica di giorni, orario, azioni o limiti di modalità."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge disattivato con sensori abbinati",
          "description": "Esistono sensori RF abbinati, ma l'esecuzione dell'RF Bridge integrato è disattivata.",
          "reason": "L'RF Bridge ha sensori abbinati memorizzati mentre la ricezione RF integrata è disattivata.",
          "impact": "Le definizioni dei sensori RF memorizzati restano, ma l'attività RF in tempo reale non verrà elaborata dal bridge integrato."
        },
        "rfWarnings": {
          "title": "{{count}} avvisi di RF Bridge",
          "title_one": "{{count}} avviso di RF Bridge",
          "description": "La diagnostica di RF Bridge ha trovato gruppi di avvisi che potrebbero richiedere un controllo.",
          "reason": "Al momento sono segnalati {{count}} gruppi di avvisi di RF Bridge.",
          "reason_one": "Al momento è segnalato {{count}} gruppo di avvisi di RF Bridge.",
          "impact": "Alcuni sensori RF potrebbero avere problemi di mappatura, riconoscimento, filtraggio o capacità di attivare l'allarme."
        },
        "esphomeWarnings": {
          "title": "{{count}} avvisi di ESPHome",
          "title_one": "{{count}} avviso di ESPHome",
          "description": "La gestione ESPHome ha generato avvisi, oppure ci sono avvisi a livello di dispositivo.",
          "reason": "Al momento sono segnalati {{count}} avvisi di ESPHome.",
          "reason_one": "Al momento è segnalato {{count}} avviso di ESPHome.",
          "impact": "I pannelli generati o i moduli gestiti potrebbero comunque funzionare, ma la loro configurazione va controllata prima di fare affidamento su di essi."
        },
        "labels": {
          "reason": "Motivo:",
          "impact": "Perché è importante:"
        },
        "dismiss": "Ignora",
        "dismissedDescription": "Gli avvisi attuali sono ignorati. Tornano a comparire se cambia lo stato di salute collegato.",
        "dismissAria": "Ignora {{title}}",
        "showDismissed": "Mostra quelli ignorati ({{count}})",
        "showDismissed_one": "Mostra quello ignorato ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "“{{rule}}” non avvisa nessuno",
          "description": "Questa notifica è attiva, ma nessuno dei suoi gruppi ha un telefono o una destinazione attivi.",
          "reason": "Ogni gruppo di questa regola è vuoto, oppure i suoi dispositivi sono disattivati o non assegnati a un amministratore.",
          "impact": "Quando succede, RUBISE lo registra ma nessuno riceve una notifica. Aggiungi un dispositivo al gruppo o scegli un altro gruppo."
        }
      },
      "registry": {
        "description": "Stato operativo attuale in base ai controlli condivisi del backend. I sistemi opzionali in buono stato restano compatti.",
        "openConfiguration": "Controlla la configurazione",
        "healthySystems": "Sistemi in buono stato ({{count}})",
        "healthySystems_one": "Sistema in buono stato ({{count}})",
        "loading": "Caricamento dello stato di salute del sistema.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Richiede attenzione",
          "critical": "Critico",
          "unknown": "Sconosciuto",
          "disabled": "Disattivato",
          "not_configured": "Non configurato"
        },
        "categories": {
          "core_protection": "Protezione di base",
          "communications": "Comunicazioni",
          "automation": "Automazione",
          "integrity": "Integrità e manutenzione"
        },
        "providers": {
          "alarm_runtime": "Esecuzione dell'allarme",
          "protection_coverage": "Copertura della protezione",
          "sensors": "Sensori",
          "credentials_access": "Credenziali e accessi",
          "notifications": "Invio delle notifiche",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Ricette e pianificazioni",
          "sensor_alerts": "Avvisi dei sensori",
          "storage": "Stato dell'archiviazione",
          "backup_recovery": "Backup e ripristino",
          "sos_duress": "SOS / Coercizione",
          "capability_registry": "Azioni dell'allarme",
          "guided_test": "Test guidato dell'allarme",
          "phone_departure": "Uscita del telefono",
          "history_retention": "Conservazione della cronologia",
          "configuration_sync": "Sincronizzazione della configurazione",
          "cameras": "Telecamere"
        },
        "summary": {
          "sos": "Incidenti SOS attivi: {{active}}",
          "phoneDeparture": "{{rules}} regole di Smart Arm; {{profiles}} profili di posizione",
          "capabilities": "{{targets}} destinazioni registrate; {{unavailable}} non disponibili",
          "sync": "La revisione {{revision}} della configurazione è sincronizzata",
          "history": "Conservazione della cronologia: {{days}} giorni",
          "guidedTest": "Stato del test guidato: {{status}}",
          "alarmRuntime": "Stato attuale: {{state}}",
          "protection": "{{modes}} modalità attive proteggono {{sensors}} sensori",
          "sensors": "{{enabled}} attivi; {{unavailable}} non disponibili",
          "notifications": "{{available}} di {{eligible}} destinazioni attive sono raggiungibili",
          "mqtt": "{{subscriptions}} sottoscrizioni attive",
          "rfBridge": "{{paired}} sensori abbinati; esecuzione attiva: {{runtime}}",
          "esphome": "{{enabled}} dispositivi attivi; {{unavailable}} non disponibili; {{unknown}} in attesa dello stato in tempo reale",
          "recipes": "{{active}} automazioni attive; {{invalid}} non valide",
          "sensorAlerts": "{{rules}} regole; {{suspended}} sospese",
          "storage": "Le scritture nell'archivio canonico sono monitorate",
          "backup": "{{snapshots}} snapshot di ripristino disponibili",
          "checkFailed": "Questo controllo dello stato di salute non è stato completato",
          "unknown": "Lo stato di salute al momento è sconosciuto",
          "access": "{{users}} utenti; {{admins}} amministratori",
          "cameras": "{{enabled}} rilevamenti delle telecamere in uso; {{unavailable}} non disponibili",
          "sosClear": "Nessun incidente SOS attivo · destinazioni di invio: {{targets}}",
          "sosActive": "Incidente SOS attivo · destinazioni di invio: {{targets}}",
          "rfBridgeRunning": "Ricevitore in funzione · sensori abbinati: {{paired}}",
          "rfBridgeStopped": "Ricevitore fermo · sensori abbinati: {{paired}}"
        },
        "metrics": {
          "needs_review": "Da controllare",
          "active_incident": "Incidente attivo",
          "delivery_targets": "Destinazioni di invio",
          "profiles": "Profili",
          "targets": "Destinazioni",
          "revision": "Revisione",
          "retention_days": "Giorni di conservazione",
          "active_session": "Sessione attiva",
          "state": "Stato",
          "transition": "Transizione",
          "enabled_modes": "Modalità attive",
          "protected_sensors": "Sensori protetti",
          "zones": "Zone",
          "enabled": "Attivati",
          "unavailable": "Non disponibili",
          "active": "Attivi",
          "users": "Utenti",
          "admins": "Amministratori",
          "reachable": "Raggiungibili",
          "needs_attention": "Richiedono attenzione",
          "unknown": "Sconosciuto",
          "subscriptions": "Sottoscrizioni",
          "available": "Disponibili",
          "paired": "Abbinati",
          "runtime": "Esecuzione",
          "warnings": "Avvisi",
          "invalid": "Non validi",
          "rules": "Regole",
          "suspended": "Sospese",
          "write_failures": "Scritture non riuscite",
          "blocked": "Scritture bloccate",
          "recovery_snapshots": "Snapshot di ripristino",
          "history_pending": "Cronologia in attesa di salvataggio",
          "oldest_unsaved_seconds": "Modifica non salvata più vecchia",
          "unmerged_bytes": "Cronologia non ancora unita",
          "merge_failures": "Unioni non riuscite",
          "cleanup_backlog": "Pulizia arretrata",
          "rf_pending": "Apprendimento RF in attesa di salvataggio",
          "rf_unmerged_bytes": "Apprendimento RF non ancora unito",
          "rf_commit_ms": "Ultimo salvataggio RF",
          "rf_cleanup_backlog": "Pulizia RF arretrata",
          "pending_mutation_estimated_bytes": "Dimensione delle modifiche non salvate",
          "pending_mutation_count": "Modifiche non salvate",
          "capacity_warning": "Poco spazio su disco",
          "capacity_available": "Controllo del disco attivo",
          "recovery_archive_bytes": "Dimensione dell'archivio di ripristino"
        },
        "issues": {
          "guidedTest": {
            "title": "L'ultimo test guidato richiede una verifica",
            "description": "{{count}} voci del test non sono riuscite o richiedono la verifica di un amministratore.",
            "description_one": "{{count}} voce del test non è riuscita o richiede la verifica di un amministratore.",
            "impact": "La protezione non va considerata del tutto verificata finché queste voci del test non sono risolte."
          },
          "alarmUnavailable": {
            "title": "L'esecuzione dell'allarme non è disponibile",
            "description": "L'entità principale dell'allarme al momento non è caricata.",
            "impact": "Non si può fare affidamento sullo stato dell'allarme e sulle azioni di sicurezza finché l'esecuzione non si ripristina."
          },
          "transition": {
            "title": "La transizione dell'allarme richiede una verifica",
            "description": "La diagnostica delle transizioni segnala uno stato incoerente o in errore del watchdog.",
            "impact": "Un ritardo di ingresso o di uscita potrebbe non completarsi come previsto."
          },
          "noModes": {
            "title": "Nessuna modalità di allarme è attiva",
            "description": "Non è possibile inserire la protezione perché ogni modalità di allarme è disattivata.",
            "impact": "La casa non ha nessuna modalità di protezione inserita utilizzabile."
          },
          "sensorsUnavailable": {
            "title": "{{count}} sensori attivi non sono disponibili",
            "title_one": "{{count}} sensore attivo non è disponibile",
            "description": "Sensori di protezione configurati mancanti o non disponibili in Home Assistant.",
            "impact": "Le aree interessate potrebbero non segnalare le intrusioni."
          },
          "notificationTarget": {
            "title": "Una destinazione di notifica richiede attenzione",
            "description": "La destinazione attiva al momento non è disponibile ({{reason}}).",
            "impact": "I messaggi di allarme o SOS inoltrati a questa destinazione potrebbero non arrivare."
          },
          "mqtt": {
            "title": "MQTT è attivo ma non disponibile",
            "description": "Il bridge MQTT al momento non può usare l'integrazione MQTT di Home Assistant.",
            "impact": "Gli ingressi e le uscite MQTT configurati potrebbero smettere di aggiornarsi."
          },
          "rfRuntime": {
            "title": "L'esecuzione di RF Bridge non è attiva",
            "description": "L'RF Bridge integrato è attivato ma non c'è nessuna esecuzione attiva.",
            "impact": "L'attività dei sensori RF abbinati potrebbe non raggiungere l'allarme."
          },
          "esphome": {
            "title": "{{name}} non è disponibile",
            "description": "Al momento RUBISE non riesce a confermare il trasporto ESPHome di questo dispositivo. Il firmware attuale usa la sua sonda periodica di stato di salute; lo stato dell'entità è solo un'alternativa di compatibilità per il firmware più vecchio.",
            "impact": "Questo pannello o modulo potrebbe non ricevere o inviare aggiornamenti dell'allarme."
          },
          "sensorAlerts": {
            "title": "Le regole di avviso dei sensori richiedono una riparazione manuale",
            "description": "{{count}} regole hanno perso dipendenze di notifica che non possono essere ripristinate automaticamente.",
            "description_one": "{{count}} regola ha perso dipendenze di notifica che non possono essere ripristinate automaticamente.",
            "impact": "Queste regole non invieranno avvisi finché le loro destinazioni non saranno controllate."
          },
          "sensorAlertsSuspended": {
            "title": "Le regole di avviso dei sensori sono sospese temporaneamente",
            "description": "{{count}} regole sono in attesa di dispositivi di notifica rimossi.",
            "description_one": "{{count}} regola è in attesa di dispositivi di notifica rimossi.",
            "impact": "Queste regole restano al sicuro ma non possono inviare finché non torna disponibile un percorso idoneo."
          },
          "storage": {
            "title": "Le scritture nell'archivio canonico stanno fallendo",
            "description": "RUBISE ha rilevato {{count}} errori di scrittura consecutivi nell'archivio.",
            "description_one": "RUBISE ha rilevato {{count}} errore di scrittura consecutivo nell'archivio.",
            "impact": "Le modifiche alla configurazione potrebbero non sopravvivere a un riavvio; controlla subito lo stato dell'archiviazione."
          },
          "backup": {
            "title": "Ripristino del backup non riuscito",
            "description": "L'ultimo registro di ripristino segnala un ripristino o un rollback non riuscito.",
            "impact": "L'integrità della configurazione va verificata prima di un altro ripristino."
          },
          "checkFailed": {
            "title": "Un controllo dello stato di salute del sistema non è riuscito",
            "description": "Un sottosistema non è riuscito a calcolare il proprio stato di salute attuale.",
            "impact": "Gli altri risultati restano validi, ma lo stato di questo sottosistema è sconosciuto."
          },
          "history": {
            "title": "La conservazione della cronologia non è valida",
            "description": "La Cronologia dell'allarme è attiva, ma il suo periodo di conservazione non è valido.",
            "impact": "La pulizia o la conservazione della cronologia non può funzionare in modo prevedibile finché l'impostazione non viene corretta."
          },
          "sos": {
            "title": "SOS senza percorso di notifica",
            "impact": "I messaggi di emergenza non possono essere inviati finché non viene ripristinato un percorso di notifica.",
            "description": "Un incidente SOS o di coercizione è attivo, ma nessuna destinazione di notifica attiva è idonea."
          },
          "capabilities": {
            "title": "Le destinazioni delle azioni dell'allarme richiedono una verifica",
            "description": "{{count}} destinazioni di azione attive sono esplicitamente non disponibili.",
            "description_one": "{{count}} destinazione di azione attiva è esplicitamente non disponibile.",
            "impact": "Le ricette o i comandi che usano queste destinazioni potrebbero non completarsi."
          },
          "phoneDeparture": {
            "title": "I profili di uscita del telefono richiedono una verifica",
            "description": "{{count}} profili di Smart Arm o di posizione hanno dipendenze non valide.",
            "description_one": "{{count}} profilo di Smart Arm o di posizione ha dipendenze non valide.",
            "impact": "L'inserimento basato sull'uscita potrebbe non avvenire finché questi profili non vengono riparati."
          },
          "cameraDetection": {
            "title": "{{count}} ingressi di rilevamento delle telecamere non sono disponibili",
            "title_one": "{{count}} ingresso di rilevamento della telecamera non è disponibile",
            "impact": "I canali di allarme o avviso delle telecamere interessati non possono segnalare nuovi rilevamenti.",
            "description": "Un'entità di rilevamento di una telecamera configurata manca o non è disponibile in Home Assistant."
          }
        },
        "details": "Dettagli ({{count}})",
        "details_one": "Dettaglio ({{count}})",
        "noConfigured": "Nessun sistema configurato"
      },
      "activity": {
        "title": "Attività recente",
        "description": "Una vista essenziale dell'attività recente dei sensori. Apri la Cronologia per il registro completo degli eventi.",
        "empty": "Non è ancora disponibile nessuna attività recente.",
        "unknownTime": "Ora sconosciuta",
        "justNow": "proprio ora",
        "minutesAgo": "{{count}} min fa",
        "minutesAgo_one": "{{count}} min fa",
        "hoursAgo": "{{count}} h fa",
        "hoursAgo_one": "{{count}} h fa"
      },
      "quickActions": {
        "title": "Azioni rapide",
        "description": "Vai all'area giusta di configurazione o gestione.",
        "sensors": "Sensori",
        "sensorAlerts": "Avvisi dei sensori",
        "notifications": "Notifiche",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestione ESPHome",
        "recipes": "Ricette",
        "alarmCard": "Scheda allarme",
        "history": "Cronologia",
        "guidedTest": "Esegui il test guidato dell'allarme"
      }
    },
    "users": {
      "title": "Utenti",
      "addUser": "Aggiungi utente",
      "editUser": "Modifica utente",
      "name": "Nome",
      "role": "Ruolo",
      "pin": "PIN",
      "adminPin": "PIN amministratore",
      "adminPinAddHelp": "Necessario per autorizzare l'aggiunta di un utente",
      "accountEnabled": "Account attivo",
      "noUsers": "Nessun utente configurato",
      "credentials": "Credenziali",
      "credentialEnrollment": "Registrazione delle credenziali",
      "pinLockout": "Blocco del PIN",
      "sosDuressMode": "Modalità SOS / Coercizione",
      "sosSources": "Sorgenti SOS",
      "rfidTags": "Tag RFID",
      "fingerprints": "Impronte digitali",
      "roles": {
        "admin": "Amministratore",
        "user": "Utente",
        "guest": "Ospite"
      },
      "errors": {
        "adminPinRequiredAdd": "Serve il PIN amministratore per aggiungere utenti",
        "nameRequired": "Il nome è obbligatorio",
        "pinRequired": "Il PIN è obbligatorio",
        "pinMin4": "Il PIN deve avere almeno 4 cifre",
        "addFailed": "Impossibile aggiungere l'utente",
        "saveFailed": "Impossibile salvare l'utente",
        "currentAdminPinRequired": "Serve il PIN amministratore attuale",
        "newPinRequired": "Serve il nuovo PIN",
        "pinsDoNotMatch": "I PIN non coincidono",
        "changePinFailed": "Impossibile cambiare il PIN",
        "adminPinRequiredRemove": "Serve il PIN amministratore per rimuovere utenti",
        "removeFailed": "Impossibile rimuovere l'utente",
        "lockoutMaxFailures": "Il numero massimo di errori deve essere compreso tra 1 e 50",
        "lockoutInitial": "La durata iniziale del blocco deve essere compresa tra 1 e 86400 secondi",
        "lockoutMultiplier": "Il moltiplicatore deve essere compreso tra 1 e 100",
        "confirmDefaultSosPin": "Conferma il PIN SOS predefinito prima di attivare SOS",
        "adminPinRequired": "Serve il PIN amministratore",
        "sosPinMin6": "Il PIN SOS deve avere almeno 6 cifre",
        "pickManagedSensor": "Scegli prima un sensore gestito",
        "managedSensorNotFound": "Sensore gestito non trovato",
        "selectManagedPanel": "Seleziona un pannello di allarme gestito",
        "credentialStartFailed": "Impossibile avviare la registrazione",
        "credentialUpdateFailed": "Impossibile aggiornare la credenziale",
        "credentialRemoveFailed": "Impossibile rimuovere la credenziale",
        "credentialCancelFailed": "Impossibile annullare la registrazione",
        "fingerprint_slot_in_use": "Un'altra impronta digitale usa ora questa posizione. Elimina questa e registra di nuovo il dito."
      },
      "lockout": {
        "enable": "Attiva il blocco",
        "enableHelp": "Blocca l'accesso dopo ripetuti errori del PIN",
        "logFailedAttempts": "Registra i tentativi non riusciti",
        "logFailedAttemptsHelp": "Registra ogni PIN errato nella cronologia delle attività",
        "maxFailures": "Errori massimi prima del blocco",
        "maxFailuresHelp": "PIN errati consecutivi che fanno scattare il primo blocco",
        "initialDuration": "Durata iniziale del blocco",
        "initialDurationHelp": "Quanto dura il primo blocco",
        "escalationMultiplier": "Moltiplicatore di escalation",
        "escalationMultiplierHelp": "Ogni blocco successivo dura questo numero di volte in più",
        "units": {
          "failures": "errori",
          "seconds": "secondi",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Le sorgenti SOS dovrebbero essere ingressi dedicati solo alle emergenze. Quando qui viene usato un sensore gestito, viene spostato in una zona SOS nascosta ed escluso da tutte le normali modalità di allarme.",
        "activeIncident": "Incidente attivo: {{type}} alle {{time}}",
        "noActiveIncident": "Nessun incidente SOS attivo",
        "enable": "Attiva la modalità SOS / Coercizione",
        "enableHelp": "Consente al PIN di coercizione e alle sorgenti configurate di creare incidenti SOS",
        "confirmDefaultPin": "Conferma il PIN SOS predefinito",
        "confirmDefaultPinHelp": "Necessario prima dell'attivazione finché un PIN di emergenza usa ancora il valore predefinito.",
        "enablePin": "Attiva il PIN SOS",
        "enablePinHelp": "Riconosce il PIN SOS dedicato per le azioni di inserimento e disinserimento",
        "allowDuringLockout": "Consenti durante il blocco",
        "allowDuringLockoutHelp": "Permette di usare il PIN SOS e il PIN di coercizione durante il blocco del PIN. Dopo 3 PIN errati, tutti i PIN sono bloccati fino alla fine del blocco.",
        "pinBehavior": "Comportamento del PIN",
        "pinBehaviorHelp": "Il disinserimento silenzioso è pensato per le situazioni di disinserimento forzato",
        "sourceBehavior": "Comportamento della sorgente",
        "sourceBehaviorHelp": "L'SOS autonomo lascia invariato lo stato dell'allarme",
        "silentDisarm": "Disinserimento silenzioso",
        "standaloneSos": "SOS autonomo",
        "logIncidents": "Registra gli incidenti SOS",
        "logIncidentsHelp": "Memorizza le voci nel registro di controllo SOS riservato agli amministratori",
        "requireAdminClear": "Richiedi il PIN amministratore per chiudere",
        "requireAdminClearHelp": "Se attivo, la chiusura di un incidente richiede un PIN amministratore",
        "notifyGroupsHelp": "Destinazioni per la regola di notifica sos_triggered",
        "notifyDevices": "Dispositivi da avvisare",
        "notifyDevicesHelp": "Destinazioni dirette di dispositivi per la regola di notifica sos_triggered",
        "noEnabledDevices": "Nessun dispositivo attivo",
        "noSources": "Nessuna sorgente SOS configurata",
        "sourceMetaManaged": "Sensore gestito {{id}} - {{summary}}",
        "sourceMetaLegacy": "sorgente legacy",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Cambia il PIN SOS",
        "addSource": "Aggiungi sorgente",
        "changePinTitle": "Cambia il PIN SOS",
        "newPin": "Nuovo PIN SOS",
        "confirmPin": "Conferma il PIN SOS",
        "pinMinHelp": "Minimo 6 cifre",
        "clearIncidentTitle": "Chiudi l'incidente SOS",
        "clearWarning": "La chiusura dell'SOS prende in carico l'incidente attivo.",
        "clearAdminDisabled": "Il requisito del PIN amministratore è disattivato per le operazioni di chiusura.",
        "clearPolicyTitle": "Regola di chiusura",
        "clearPolicyWarning": "La modifica di questa impostazione richiede un PIN amministratore.",
        "addSourceTitle": "Aggiungi sorgente SOS",
        "editSourceTitle": "Modifica sorgente SOS",
        "sourceDialogWarning": "Le sorgenti SOS vanno prima aggiunte come sensori gestiti nelle sezioni Sensori o Dispositivi. Scegli qui un sensore dedicato solo alle emergenze; verrà rimosso dalle zone normali e collocato nella zona SOS nascosta.",
        "sourceDialogHelp": "Il sensore selezionato può attivare l'SOS da eventi RF Bridge, associazioni di entità HA, sorgenti di eventi esterni o iniezioni manuali/di sensori personalizzati, purché questi ingressi corrispondano a questo sensore gestito.",
        "pickManagedSensor": "Scegli la sorgente del sensore gestito...",
        "noManagedSensors": "Nessun sensore gestito disponibile. Aggiungi prima l'ingresso di emergenza in Sensori o Dispositivi, poi torna qui.",
        "supportedThrough": "Supportato tramite: {{summary}}",
        "movedToTab": "Il comportamento di SOS e coercizione ora si configura nella sezione SOS / Coercizione. Le credenziali degli utenti restano qui; comportamento di emergenza, sorgenti e strumenti per gli incidenti si trovano nel flusso dedicato.",
        "openSosTab": "Apri SOS / Coercizione"
      },
      "dialogs": {
        "changePinTitle": "Cambia il PIN - {{name}}",
        "currentAdminPin": "PIN amministratore attuale",
        "newPin": "Nuovo PIN",
        "confirmNewPin": "Conferma il nuovo PIN",
        "removeUserTitle": "Rimuovi utente - {{name}}",
        "removeUserWarning": "Questo rimuove definitivamente {{name}} dal sistema. Il suo nome non comparirà più nelle future voci del registro attività. Per mantenere intatta la cronologia e al tempo stesso impedire l'accesso, usa invece Modifica -> disattiva l'account.",
        "removalAuthHelp": "Necessario per autorizzare la rimozione",
        "removeUser": "Rimuovi utente"
      },
      "credentialsPanel": {
        "help": "Le credenziali hardware seguono i permessi del ruolo già assegnato a questo utente.",
        "addTag": "Aggiungi tag",
        "addRfid": "Aggiungi RFID",
        "addFingerprint": "Aggiungi impronta digitale",
        "rfidTags": "Tag RFID",
        "fingerprints": "Impronte digitali",
        "tagIdentities": "Identità dei tag",
        "noRfid": "Nessuna credenziale RFID assegnata.",
        "noFingerprints": "Nessuna credenziale di impronta digitale assegnata.",
        "noTagIdentities": "Nessuna identità tag unificata assegnata.",
        "rfidTag": "Tag RFID",
        "fingerprint": "Impronta digitale",
        "tagIdentity": "Identità del tag",
        "noTagAliases": "Nessun alias",
        "linkAlias": "Collega alias",
        "revokeAlias": "Revoca alias",
        "deleteAlias": "Elimina alias",
        "revoked": "Revocato",
        "unverified": "Non verificato",
        "finger": "Dito {{id}}",
        "maskedUidUnavailable": "UID mascherato non disponibile",
        "panel": "Pannello {{id}}",
        "confidence": "Affidabilità {{value}}",
        "created": "Creata {{value}}",
        "lastUsed": "Ultimo utilizzo {{value}}",
        "noActiveEnrollment": "Nessuna registrazione di credenziali in corso.",
        "fingerprintEnrollmentActive": "Registrazione dell'impronta digitale in corso",
        "rfidEnrollmentActive": "Registrazione RFID in corso",
        "tagEnrollmentActive": "Registrazione del tag in corso",
        "enrollmentUser": "Utente: {{user}}",
        "enrollmentPanel": "Pannello: {{panel}}",
        "enrollmentReader": "Lettore: {{reader}}",
        "enrollmentStarted": "Avviata: {{time}}",
        "enrollmentExpires": "Scade: {{time}}",
        "fingerSlot": "Posizione del dito: {{id}}",
        "tagScanProgress": "Scansioni del tag acquisite: {{count}} su 2. Scansiona una seconda volta lo stesso tag per verificarlo.",
        "tagScanProgress_one": "Scansione del tag acquisita: {{count}} su 2. Scansiona una seconda volta lo stesso tag per verificarlo.",
        "capturedAlias": "Alias acquisito: {{value}}",
        "cancelEnrollment": "Annulla la registrazione",
        "addCredentialTitle": "Aggiungi {{type}} - {{user}}",
        "addTagTitle": "Aggiungi tag - {{user}}",
        "linkAliasTitle": "Collega alias - {{name}}",
        "enrollHelp": "Avvia una finestra di registrazione di 3 minuti sul pannello di allarme gestito selezionato. Il prossimo evento ({{event}}) viene associato a questo utente.",
        "tagEnrollHelp": "Avvia una finestra guidata di registrazione del tag. Le scansioni durante la registrazione vengono acquisite solo per la configurazione e non inseriranno né disinseriranno l'allarme. Scansiona lo stesso tag due volte, poi conferma.",
        "linkAliasHelp": "Collega un nuovo alias specifico del lettore all'identità del tag selezionata. L'identità esistente e i permessi restano invariati.",
        "fingerprintCompletion": "completamento della registrazione dell'impronta digitale",
        "rfidScan": "scansione del tag RFID",
        "selectPanel": "Seleziona il pannello di allarme gestito...",
        "defaultHaTagReader": "Lettore di tag predefinito di Home Assistant",
        "labelOptional": "Etichetta (facoltativa)",
        "fingerprintLabelHelp": "Nome descrittivo per questa impronta digitale salvata",
        "rfidLabelHelp": "Nome descrittivo per questo tag salvato",
        "tagIdentityLabelHelp": "Nome descrittivo per questa identità di tag unificata",
        "startEnrollment": "Avvia la registrazione",
        "startTagEnrollment": "Avvia la registrazione del tag",
        "starting": "Avvio in corso...",
        "confirmTagTitle": "Conferma la registrazione del tag",
        "confirmTagHelp": "Conferma l'alias del tag verificato {{value}}. Gli ID grezzi dei tag non vengono mai mostrati né salvati in questo pannello.",
        "confirmTag": "Conferma il tag",
        "confirming": "Conferma in corso...",
        "confirmTagFailed": "Impossibile confermare la registrazione del tag.",
        "tagProtection": "Protezione del tag",
        "compositeProtected": "Protetto con UID + NDEF",
        "compositeProtectedHelp": "La verifica composita rigorosa richiede lo stesso UID hardware e il contenuto NDEF completo e ordinato su un lettore PN532.",
        "uidOnlyLegacy": "Solo UID · più debole",
        "uidOnlyLegacyHelp": "Questa credenziale legacy verifica solo l'UID hardware e può essere clonata. Scansionala due volte con un lettore PN532 per aggiornarla.",
        "compositeEnrollmentHelp": "Questo lettore PN532 salverà un'impronta rigorosa UID + NDEF completo dopo due scansioni corrispondenti.",
        "uidOnlyEnrollmentWarning": "Questo lettore non può verificare l'NDEF. La registrazione sarà solo con UID e offre una protezione più debole contro la clonazione.",
        "tagDetails": "Dettagli sicuri del tag",
        "haUuidPresent": "UUID del tag di Home Assistant presente",
        "haUuidAbsent": "Nessun UUID del tag di Home Assistant",
        "uidStage": "UID hardware",
        "ndefStage": "Contenuto NDEF",
        "haUuidStage": "UUID di Home Assistant",
        "notRequired": "Non richiesto",
        "revokeAliasTitle": "Revoca l'alias del tag",
        "revokeAliasHelp": "La revoca di {{value}} disattiva questo alias ma mantiene la traccia di controllo e il registro dell'identità del tag.",
        "deleteAliasTitle": "Elimina l'alias del tag",
        "deleteAliasHelp": "L'eliminazione di {{value}} rimuove questo alias dall'identità. Usa la revoca se vuoi un registro disattivato visibile.",
        "removeRfidTitle": "Rimuovi il tag RFID",
        "removeFingerprintTitle": "Rimuovi l'impronta digitale",
        "removeHelp": "Questo rimuove {{name}}. La rimozione di un'impronta digitale elimina anche la posizione dal lettore fisico prima che venga rimossa la mappatura nel backend.",
        "removing": "Rimozione in corso...",
        "cancelTitle": "Annulla la registrazione delle credenziali",
        "cancelHelp": "L'annullamento dalla stessa sessione di solito non richiede un PIN amministratore. Se il backend ne chiede uno, inseriscilo qui e riprova.",
        "adminPinOptional": "PIN amministratore (facoltativo)",
        "cancelling": "Annullamento in corso...",
        "enrollmentErrors": {
          "wrong_reader": "Scansiona dal lettore selezionato.",
          "wrong_source": "Scansiona dal tipo di sorgente selezionato.",
          "reader_enrollment_disabled": "La registrazione è disattivata per questo lettore.",
          "credential_value_missing": "La scansione non includeva un valore del tag utilizzabile.",
          "enrollment_mismatch": "La seconda scansione non corrisponde alla prima. Scansiona di nuovo lo stesso tag.",
          "ndef_unavailable": "Il lettore non ha potuto leggere il messaggio NDEF richiesto da questa credenziale.",
          "ndef_malformed": "Il tag ha restituito un contenuto NDEF non valido.",
          "ndef_too_large": "Il messaggio NDEF supera il limite di sicurezza di 2 KiB.",
          "reader_cannot_verify_composite": "Il lettore selezionato non può verificare una credenziale tag composita. Usa un lettore PN532 con il firmware RUBISE aggiornato.",
          "ha_tag_uuid_invalid": "Il messaggio NDEF contiene un UUID del tag di Home Assistant non valido.",
          "device_failed": "Il modulo dell'impronta digitale non ha potuto completare la registrazione.",
          "fingerprint_slot_owned": "Questa impronta digitale è già registrata per un utente RUBISE. Non è stato modificato nulla.",
          "storage_write_failed": "Il modulo non ha potuto salvare il modello dell'impronta. Controlla il modulo e riprova.",
          "features_not_found": "Il sensore non ha potuto estrarre abbastanza dettagli dell'impronta. Riposiziona il dito e riprova.",
          "sensor_error": "Il sensore dell'impronta digitale ha rifiutato l'operazione di registrazione. Controlla la sua connessione e riprova.",
          "image_too_messy": "L'immagine dell'impronta digitale era troppo poco nitida. Pulisci il sensore, riposiziona il dito e riprova.",
          "invalid_slot": "Il modulo ha rifiutato la posizione dell'impronta selezionata. Aggiorna l'elenco delle posizioni salvate e riprova.",
          "scans_do_not_match": "Le due scansioni dell'impronta digitale non corrispondono. Non è stato registrato nulla; riprova con lo stesso dito e riposizionalo tra una scansione e l'altra."
        },
        "tagVerified": "Tag verificato - 2 scansioni corrispondenti su 2 acquisite.",
        "waitingForConfirmation": "In attesa della conferma dell'amministratore.",
        "confirmationExpiresIn": "La conferma scade tra: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Il PIN amministratore non è stato accettato. Il tag verificato è ancora in attesa di conferma.",
          "config_lock_required": "È richiesta l'autorizzazione del Blocco della configurazione.",
          "enrollment_not_found": "Questa sessione di registrazione non esiste più. Avvia di nuovo la registrazione.",
          "enrollment_not_verified": "Scansiona lo stesso tag due volte prima di confermare.",
          "enrollment_expired": "La finestra di scansione del tag è scaduta. Avvia di nuovo la registrazione.",
          "confirmation_expired": "La finestra di conferma è scaduta. Avvia di nuovo la registrazione.",
          "credential_missing": "La credenziale verificata non è più disponibile. Avvia di nuovo la registrazione.",
          "credential_already_assigned_same_user": "Questo tag è già assegnato a questo utente.",
          "credential_already_assigned_other_user": "Questo tag è già assegnato a un altro utente RUBISE. Rimuovilo o trasferiscilo prima di registrarlo di nuovo.",
          "user_not_found": "L'utente selezionato non esiste più.",
          "reader_not_found": "Il lettore di tag selezionato non esiste più.",
          "reader_disabled": "Il lettore di tag selezionato è disattivato.",
          "storage_failed": "Impossibile salvare la credenziale. Il tag verificato resta disponibile; riprova.",
          "instance_reloaded": "La registrazione è stata annullata perché RUBISE Home Alarm è stato ricaricato. Avvia di nuovo la registrazione."
        },
        "fingerprintSavedAs": "Salvata come {{label}}.",
        "enrollmentExpiresIn": "La registrazione scade tra: {{time}}",
        "fingerprintSuccess": "Impronta digitale registrata correttamente.",
        "fingerprintFailed": "Registrazione dell'impronta digitale terminata: {{reason}}",
        "fingerprintProgress": "Acquisizione dell'impronta {{current}} di {{total}} accettata.",
        "fingerprintReposition": "Solleva il dito, riposizionalo e scansiona di nuovo.",
        "fingerprintReady": "Appoggia lo stesso dito sul sensore per {{total}} volte. Dopo ogni acquisizione accettata, sollevalo e riposizionalo.",
        "fingerprintFinalizing": "Entrambe le scansioni sono state accettate. Verifica del modello salvato e registrazione della sua associazione protetta in corso...",
        "tagReaderChoiceHelp": "Scegli il lettore su cui scansionerai il tag. Dopo aver avviato la registrazione, scansiona il tag due volte.",
        "tagScanFirst": "Scansiona il tag sul lettore selezionato.",
        "tagReviewHelp": "Controlla i dettagli, poi avvia la registrazione e scansiona il tag due volte su questo lettore.",
        "tagEnrolled": "Tag registrato",
        "rfidEnrolled": "Credenziale RFID registrata",
        "fingerprintEnrolled": "Impronta digitale registrata",
        "enrollmentFailed": "La registrazione non è stata completata",
        "enrollmentEnded": "Registrazione terminata: {{reason}}",
        "panelScannerGroup": "Scanner del pannello di allarme",
        "panelScannerBusy": "{{panel}} (occupato)",
        "panelScannerHelp": "Il pannello mostra il nome della persona e registra il prossimo codice QR, codice a barre o tag NFC che legge. Basta una sola scansione.",
        "copyNote": "I codici QR e i codici a barre stampati possono essere copiati. Usali dove il rischio di una copia è accettabile.",
        "panelScanTitle": "Scansiona su un pannello di allarme",
        "panelScanWaiting": "In attesa di una scansione su {{panel}}.",
        "panelScanRegistered": "Registrato: {{value}}",
        "panelScanSameUser": "Questa persona ha già questo codice o tag.",
        "panelScanOtherUser": "Questo codice o tag appartiene già a qualcun altro. Non è stato modificato nulla.",
        "panelScanExpired": "Non è stato scansionato nulla in tempo.",
        "panelScanCancelled": "La richiesta di scansione è stata annullata.",
        "panelScanAction": "Scansiona sul pannello di allarme",
        "panelScannerChoose": "Oppure scansiona con un tablet pannello di allarme:",
        "panelScanHold": "{{panel}} ora chiede di scansionare per {{user}}. Avvicina il codice QR, il codice a barre o il tag NFC alla sua fotocamera o al suo lettore NFC.",
        "panelScanHelp": "Registra un codice QR, un codice a barre o un tag NFC con la fotocamera o il lettore NFC di un tablet che esegue l'app RUBISE come pannello di allarme. Basta una sola scansione. Gli amministratori possono farlo anche nell'app RUBISE stessa: “Registra codici e tag”, sul pannello sotto “Lettori di credenziali”, oppure sul telefono sotto “Strumenti”.",
        "panelScanNoPanels": "Nessun pannello di allarme è ancora connesso. Assegna il ruolo di pannello di allarme a un tablet nell'app RUBISE per scansionare da qui con esso."
      },
      "temporaryAccess": {
        "title": "Accesso temporaneo",
        "addGuest": "Aggiungi ospite temporaneo",
        "enable": "Attiva l'accesso temporaneo",
        "help": "Limita questo utente e tutte le sue credenziali a un periodo di tempo. Alla scadenza l'accesso viene rifiutato, ma l'utente non viene disattivato né eliminato.",
        "starts": "Inizio",
        "ends": "Fine",
        "timezone": "Fuso orario",
        "quickDuration": "Durata rapida",
        "sharedGuestWarning": "Gli account ospite condivisi riducono l'accuratezza del registro di controllo, perché più persone possono usare lo stesso PIN o tag.",
        "quick2h": "2 ore",
        "quick4h": "4 ore",
        "quick1d": "1 giorno",
        "quickWeekend": "Fine settimana",
        "quick1w": "1 settimana",
        "credentialsFollow": "Le credenziali di questo utente seguono lo stesso periodo di accesso temporaneo.",
        "unlimited": "Accesso illimitato",
        "activeUntil": "Attivo fino a {{time}}",
        "startsAt": "Inizia {{time}}",
        "expiredAt": "Scaduto {{time}}",
        "status": {
          "unlimited": "Illimitato",
          "active": "Temporaneo attivo",
          "scheduled": "Pianificato",
          "expired": "Scaduto",
          "disabled": "Disattivato"
        },
        "errors": {
          "endRequired": "Scegli un'ora di fine per l'accesso temporaneo",
          "invalidRange": "L'ora di fine dell'accesso temporaneo deve essere successiva all'ora di inizio"
        },
        "filters": {
          "all": "Tutti",
          "active": "Attivi",
          "scheduled": "Pianificati",
          "expired": "Scaduti",
          "disabled": "Disattivati",
          "temporary": "Solo temporanei"
        },
        "noFilterMatches": "Nessun utente corrisponde a questo filtro"
      },
      "modern": {
        "summary": {
          "total": "Utenti",
          "active": "Attivi",
          "expired": "Scaduti",
          "disabled": "Disattivati",
          "scheduled": "Pianificati",
          "temporary": "Temporanei"
        },
        "status": {
          "active": "Attivo",
          "expired": "Scaduto",
          "disabled": "Disattivato",
          "scheduled": "Pianificato"
        },
        "temporary": "Temporaneo",
        "configured": "Configurato",
        "managePin": "Gestisci il PIN",
        "expandUser": "Espandi {{name}}",
        "changePin": "Cambia il PIN",
        "filterLabel": "Filtra gli utenti",
        "search": "Cerca utenti",
        "userEnabled": "Utente attivo",
        "collapseUser": "Comprimi {{name}}",
        "accessWindow": "Periodo di accesso",
        "userId": "ID utente: {{id}}",
        "currentAccess": "Accesso attuale",
        "authentication": "Autenticazione",
        "notConfigured": "Non configurato",
        "lockoutPolicy": "Regola di blocco",
        "pinConfigured": "PIN configurato",
        "securityStatus": "Stato di sicurezza",
        "credentialSummary": "{{count}} credenziali",
        "credentialSummary_one": "{{count}} credenziale",
        "credentialAccess": "Accesso con credenziali",
        "summaryLabel": "Riepilogo degli accessi degli utenti",
        "accessPermissions": "Accesso e permessi",
        "noCredentials": "Nessuna credenziale assegnata",
        "sharedLockoutPolicy": "Usa la regola di blocco del PIN del sistema",
        "removalImpact": "Credenziali interessate dalla rimozione dell'utente",
        "noMatches": "Nessun utente corrisponde a questi filtri o a questa ricerca.",
        "roleDescriptions": {
          "guest": "Accesso limitato all'allarme in base al ruolo configurato e al periodo di accesso.",
          "user": "Accesso standard al controllo dell'allarme in base ai permessi del ruolo configurati.",
          "admin": "Accesso completo alla configurazione e al controllo dell'allarme, soggetto ai requisiti del PIN e del Blocco della configurazione. I profili amministratore possono modificare ogni impostazione e aprire la configurazione dall'app. Per l'uso quotidiano, assegna un profilo Utente."
        },
        "roleChangeWarning": "Cambiare il ruolo da {{from}} a {{to}} modifica ciò che questo utente può autorizzare.",
        "pinInactiveHelp": "Questo PIN resta memorizzato ma non può autorizzare azioni finché l'utente è inattivo.",
        "securitySummary": "L'accesso attuale è {{status}}. {{count}} credenziali hardware ereditano il ruolo e il periodo di accesso di questo utente.",
        "securitySummary_one": "L'accesso attuale è {{status}}. {{count}} credenziale hardware eredita il ruolo e il periodo di accesso di questo utente.",
        "noCredentialsHelp": "Aggiungi un tag, una credenziale RFID o un'impronta digitale per permettere ai lettori attendibili compatibili di identificare questo utente.",
        "disableWarning": "Disattivare questo utente impedisce subito al suo PIN e alle sue credenziali di autorizzare azioni dell'allarme.",
        "subtitle": "Gestisci permessi degli utenti, PIN, accessi temporanei e credenziali come tag, RFID e impronte digitali.",
        "pinSecurityHelp": "I PIN autorizzano le azioni dell'allarme supportate e restano soggetti al blocco del PIN e allo stato di accesso di questo utente.",
        "noPin": "Nessun PIN",
        "editUser": "Modifica utente",
        "setPin": "Imposta il PIN",
        "adminManagementNote": "I profili amministratore possono modificare ogni impostazione e aprire la configurazione dall'app. Per l'uso quotidiano, assegna un profilo Utente."
      },
      "credentialsManager": {
        "usersTab": "Utenti",
        "credentialsTab": "Credenziali",
        "summary": {
          "total": "Totale",
          "enabled": "Attive",
          "disabled": "Disattivate",
          "fingerprint": "Impronte digitali",
          "rfid": "RFID",
          "tag": "Tag"
        },
        "filterBySource": "Filtra per sorgente",
        "filters": {
          "fingerprint": "Impronte digitali",
          "active": "Attive",
          "signed_out": "Disconnesse",
          "disabled": "Disattivate",
          "expired": "Scadute",
          "needs_attention": "Richiedono attenzione",
          "all": "Tutte le credenziali",
          "rfid": "RFID",
          "tag": "Tag"
        },
        "types": {
          "fingerprint": "Impronta digitale",
          "tag": "Tag",
          "rfid": "RFID"
        },
        "status": {
          "active": "Attiva",
          "signed_out": "Disconnessa",
          "disabled": "Disattivata",
          "revoked": "Revocata",
          "expired": "Scaduta",
          "scheduled": "Pianificata",
          "needs_attention": "Richiede attenzione",
          "confirmed": "Confermata",
          "pending_cleanup": "Pulizia in sospeso",
          "offline": "Lettore offline"
        },
        "continue": "Continua",
        "created": "Creata",
        "confirmAction": "Conferma",
        "owner": "Proprietario",
        "allUsers": "Tutti gli utenti",
        "lastUsed": "Ultimo utilizzo",
        "allReaders": "Tutti i lettori",
        "allSources": "Tutte le sorgenti",
        "lastReader": "Ultimo lettore",
        "neverUsed": "Mai usata",
        "chooseUser": "Scegli un utente",
        "addCredential": "Aggiungi credenziale",
        "filterByUser": "Filtra per utente",
        "readerBinding": "Associazione al lettore",
        "testCredential": "Verifica la prontezza",
        "credentialType": "Tipo di credenziale",
        "allowedActions": "Azioni consentite",
        "readerBindings": "Associazioni ai lettori",
        "effectiveStatus": "Stato effettivo",
        "actionTitles": {
          "enable": "Attiva la credenziale",
          "binding_enable": "Attiva l'associazione al lettore",
          "binding_disable": "Disattiva l'associazione al lettore",
          "delete": "Elimina la credenziale",
          "disable": "Disattiva la credenziale",
          "policy": "Modifica la regola di autorizzazione"
        },
        "manageUser": "Gestisci le credenziali",
        "summaryLabel": "Riepilogo delle credenziali",
        "search": "Cerca credenziali",
        "userAccess": "Periodo di accesso dell'utente",
        "hardwareAuthority": "Proprietà dell'hardware",
        "identityDetails": "Identità e accesso",
        "attentionOnly": "Solo quelle che richiedono attenzione",
        "fingerprintBinding": "{{reader}} · modello {{slot}}",
        "navigationLabel": "Utenti e credenziali",
        "anyReader": "Qualsiasi lettore compatibile",
        "filterByTypeStatus": "Filtra per tipo o stato",
        "activity": "Attività recente e test",
        "expandCredential": "Espandi i dettagli della credenziale",
        "collapseCredential": "Comprimi i dettagli della credenziale",
        "inheritRole": "Eredita i permessi del ruolo dell'utente",
        "noActivity": "Nessuna attività recente delle credenziali.",
        "security": "Sicurezza e proprietà dell'hardware",
        "testing": "Verifica della prontezza della credenziale in corso...",
        "testFailed": "Test di prontezza della credenziale non riuscito.",
        "empty": "Nessuna credenziale corrisponde a questi filtri.",
        "actionHelp": {
          "binding_enable": "Attiva questa associazione hardware per {{name}}.",
          "disable": "Disattiva {{name}} senza eliminare i suoi alias o le associazioni hardware.",
          "delete": "Elimina definitivamente {{name}}. Le associazioni hardware vanno rimosse prima.",
          "binding_disable": "Disattiva questa associazione hardware senza eliminare il modello del dispositivo.",
          "enable": "Attiva {{name}} e consenti che segua la regola di accesso attuale del proprietario.",
          "policy": "Scegli come si comporta {{name}} dopo una lettura riuscita. Questa personalizzazione ha la precedenza sull'impostazione predefinita del sistema, a meno che non la sostituisca un'associazione specifica di un lettore."
        },
        "noAliases": "Nessun alias collegato a questa identità.",
        "noBindings": "Nessuna associazione a lettori hardware collegata.",
        "chooseUserError": "Scegli l'utente a cui appartiene questa credenziale.",
        "emptyHelp": "Azzera i filtri o aggiungi una credenziale senza PIN.",
        "testNeedsAttention": "Non pronta: {{status}}. Non è stata eseguita nessuna azione dell'allarme.",
        "userSummary": "{{total}} in totale · {{tag}} tag · {{rfid}} RFID · {{fingerprint}} impronte digitali",
        "testReady": "Pronta. Questo test non ha inserito, disinserito né autenticato alcuna azione.",
        "userSummaryHelp": "I PIN restano separati. Tag, credenziali RFID e impronte digitali sono gestiti in modo centralizzato.",
        "subtitle": "Gestisci in un unico posto identità senza PIN, alias, associazioni ai lettori, accessi, registrazione e attività recente delle credenziali.",
        "hardwareAuthorityHelp": "RUBISE gestisce la credenziale logica e la regola di accesso. Il lettore o il dispositivo ESPHome continua a gestire il proprio modello fisico di impronta digitale/RFID.",
        "aliases": "Alias",
        "filterByReader": "Filtra per lettore",
        "title": "Gestione credenziali",
        "aliasBindingSummary": "Alias: {{aliases}} · Associazioni ai lettori: {{bindings}}",
        "authorization": {
          "behavior": "Comportamento",
          "authenticationPolicy": "Regola di autenticazione",
          "directAction": "Azione diretta",
          "addBinding": "Aggiungi associazione",
          "scope": "Ambito dell'autorizzazione",
          "readerTrust": "Affidabilità del lettore",
          "chooseReader": "Scegli il lettore",
          "chooseCredential": "Scegli la credenziale",
          "directActionType": "Tipo di azione diretta",
          "systemDefaults": "Impostazioni predefinite sicure del sistema",
          "editPolicy": "Regola di autorizzazione",
          "disarmedAction": "Azione a sistema disinserito",
          "controlSurfaces": "Superfici di controllo consentite",
          "window": "Finestra di autorizzazione (secondi)",
          "readerOverrides": "Personalizzazioni per credenziale e lettore",
          "noOverrides": "Nessuna personalizzazione del lettore specifica per credenziale.",
          "systemDefaultsHelp": "Usate solo quando né una credenziale né un'associazione a un lettore selezionano un comportamento."
        },
        "help": {
          "precedenceTitle": "Precedenza delle regole",
          "privacyTitle": "Privacy e sicurezza",
          "trustTitle": "L'affidabilità del lettore è un limite massimo",
          "title": "Guida all'autorizzazione delle credenziali",
          "directActionTitle": "Azioni dirette e sensibili allo stato",
          "ownershipTitle": "Identità e proprietà dell'hardware",
          "nextActionTitle": "Autorizzazione monouso per la prossima azione",
          "intro": "La Gestione credenziali è l'unico posto in cui RUBISE assegna le credenziali senza PIN e decide cosa può fare una presentazione riuscita.",
          "trustBody": "L'affidabilità limita l'autorità massima che un lettore può esercitare. Non sceglie mai da sola Solo identificazione, Autorizza la prossima azione o Azione diretta.",
          "precedenceBody": "Prevale per prima una personalizzazione attiva di credenziale e lettore, poi l'impostazione predefinita della credenziale, poi quella del sistema. I campi ereditati passano al livello successivo.",
          "ownershipBody": "RUBISE gestisce identità logica, alias, accesso e autorizzazione. Le pagine di MQTT, ESPHome e Home Assistant gestiscono solo il trasporto del lettore o la configurazione dell'hardware fisico.",
          "directActionBody": "Azione diretta usa subito il normale flusso dell'allarme. La modalità sensibile allo stato inserisce solo quando l'allarme è disinserito e richiede il disinserimento quando è in attesa, in allarme o inserito. Con uno stato dell'allarme sconosciuto non esegue nessuna azione.",
          "nextActionBody": "Autorizza la prossima azione crea un'approvazione in memoria per le superfici di controllo configurate e per la finestra di tempo. Il primo tentativo consentito che corrisponde la consuma. Viene cancellata al ricaricamento e non viene mai salvata nei backup.",
          "privacyBody": "I dati pubblici contengono solo alias mascherati e attività sicure. PIN, UID grezzi, modelli di impronte digitali, segreti e approvazioni in esecuzione non vengono mai mostrati qui. Tutte le azioni continuano a verificare accesso dell'utente, permessi, stato dell'allarme e controlli dei sensori."
        },
        "enrollmentHelp": "Avvia una registrazione guidata, presenta la credenziale al lettore selezionato e segui il conto alla rovescia in tempo reale e i passaggi di conferma.",
        "userGroupSummary": "{{count}} credenziali · {{active}} attive",
        "userGroupSummary_one": "{{count}} credenziale · {{active}} attiva",
        "userGroupAttention": "{{count}} richiedono attenzione",
        "userGroupAttention_one": "{{count}} richiede attenzione"
      },
      "profileAuth": {
        "setupRequired": "Configurazione necessaria",
        "configured": "Configurato",
        "allowed": "Consentita",
        "unlink": "Scollega",
        "password": "Password",
        "haUser": "Utente di Home Assistant",
        "linkHaUser": "Collega utente HA",
        "pinLogin": "Accesso con PIN",
        "resetPassword": "Reimposta la password",
        "heading": "Accesso al profilo - {{name}}",
        "personalActivation": "Attivazione del telefono personale",
        "setupCodeTitle": "Codice monouso per la configurazione della password",
        "noLinks": "Nessun utente di Home Assistant collegato.",
        "adminApprovalRequired": "Richiede l'approvazione dell'amministratore",
        "personalRegistration": "Consenti la registrazione del telefono personale",
        "setupCodeHelp": "Questo codice viene mostrato una sola volta e scade dopo 15 minuti.",
        "personalRegistrationHelp": "L'utente può attivare nuovi telefoni personali. I telefoni esistenti non vengono revocati se questa opzione viene disattivata.",
        "haLinkWarning": "Chiunque possa accedere a un account Home Assistant condiviso può accedere automaticamente a questo profilo RUBISE da un dispositivo personale approvato.",
        "passwordRequired": "Serve una password per l'app. Gli amministratori non possono accedere all'app con il PIN dell'allarme; reimposta la password per dare loro un codice di configurazione monouso.",
        "open": "Accesso al profilo"
      },
      "absence": {
        "open": "Assente…",
        "manage": "Assenza…",
        "badge": "Assente",
        "badgeUntil": "Assente fino al {until}",
        "dialogTitle": "{name} è fuori",
        "explain": "Segna una persona come Assente mentre è fuori, per esempio in viaggio. Tutto torna da solo quando l'assenza finisce.",
        "effectAlerts": "I suoi telefoni non ricevono notifiche di allarme.",
        "effectDeparture": "L'uscita del telefono lo ignora: le sue regole di uscita sono in pausa e non bloccano né ritardano mai l'inserimento per gli altri.",
        "effectSos": "Gli avvisi SOS e di coercizione lo raggiungono comunque se è destinatario SOS.",
        "effectApp": "Può comunque aprire l'app, vedere l'allarme e usare il suo PIN.",
        "untilDate": "Fino a una data e un'ora",
        "until": "Assente fino al",
        "untilTurnedOff": "Finché qualcuno non la termina",
        "pinHelp": "Serve un PIN amministratore per avviare, modificare o terminare un'assenza.",
        "pinRequired": "Inserisci un PIN amministratore.",
        "untilInvalid": "Scegli una data e un'ora valide.",
        "untilPast": "La fine deve essere nel futuro.",
        "noAdminWarning": "Tutti gli amministratori risulterebbero assenti, quindi nessuno riceverebbe gli avvisi di sicurezza, come i tentativi di PIN non riusciti.",
        "start": "Segna come assente",
        "update": "Salva le modifiche",
        "end": "Termina l'assenza",
        "saveFailed": "Impossibile salvare l'assenza.",
        "badgeOnHold": "Assente · in sospeso",
        "householdOnHold": "Tutti i membri del nucleo familiare risulterebbero Assenti, quindi lo stato Assente viene sospeso: gli avvisi di allarme continuano a raggiungere tutti, compresi loro, finché non termina l'assenza di una persona. Per un viaggio in cui partono tutti, inserisci invece la modalità Fuori casa o Vacanza.",
        "householdUncovered": "Tutti i membri del nucleo familiare risulterebbero Assenti e la protezione del nucleo familiare è disattivata, quindi nessuno verrebbe avvisato se l'allarme scatta. Per un viaggio in cui partono tutti, inserisci invece la modalità Fuori casa o Vacanza.",
        "onHoldNow": "Tutti i membri del nucleo familiare sono segnati come Assenti, quindi lo stato Assente è sospeso: gli avvisi di allarme raggiungono tutti finché non termina l'assenza di una persona.",
        "householdUncoveredNow": "Tutti i membri del nucleo familiare sono segnati come Assenti e la protezione del nucleo familiare è disattivata: nessuno viene avvisato se l'allarme scatta.",
        "safeguardTitle": "Membri del nucleo familiare assenti",
        "safeguardExplain": "Lo stato Assente viene impostato sempre e solo a mano. Protezione del nucleo familiare: se tutti quelli che hanno un telefono o una destinazione di notifica in RUBISE sono segnati come Assenti, lo stato Assente viene sospeso e gli avvisi di allarme continuano a raggiungere tutti. Per modificarla serve un PIN amministratore.",
        "safeguardOn": "Protezione del nucleo familiare attiva",
        "safeguardOff": "Protezione del nucleo familiare disattivata",
        "safeguardTurnOn": "Attiva la protezione del nucleo familiare",
        "safeguardTurnOff": "Disattiva la protezione del nucleo familiare",
        "safeguardOffWarning": "Con la protezione disattivata, segnare tutti come Assenti significa che nessuno viene avvisato se l'allarme scatta."
      }
    },
    "modes": {
      "title": "Modalità",
      "labels": {
        "disarmed": "Disinserito",
        "armed_home": "Inserito (casa)",
        "armed_away": "Inserito (fuori casa)",
        "armed_night": "Inserito (notte)",
        "armed_vacation": "Inserito (vacanza)",
        "armed_custom_bypass": "Bypass personalizzato",
        "triggered": "In allarme",
        "pending": "In attesa",
        "arming": "Inserimento",
        "arming_home": "Inserimento in corso (casa)",
        "arming_away": "Inserimento in corso (fuori casa)",
        "sos_triggered": "Allarme SOS / Coercizione",
        "sos_cleared": "SOS / Coercizione terminato"
      },
      "exitDelay": "Ritardo di uscita",
      "entryDelay": "Ritardo di ingresso",
      "triggerDelay": "Ritardo di attivazione",
      "enabled": "Modalità attiva",
      "fields": {
        "modeLabel": "Nome della modalità",
        "modeLabelDescription": "Nome personalizzato facoltativo mostrato nel pannello e nella Smart Alarm Card. Lascia vuoto per usare il nome predefinito tradotto nella lingua selezionata.",
        "triggerType": "Tipo di attivazione",
        "triggerTypeDescription": "Immediato attiva subito l'allarme. Il ritardo di ingresso ti dà il tempo di disinserire prima che l'allarme suoni.",
        "exitDelaySeconds": "Ritardo di uscita (secondi)",
        "exitDelayDescription": "Tempo per uscire prima che questa modalità risulti inserita.",
        "entryDelaySeconds": "Tempo per disinserire dopo che è scattata una zona con ritardo di ingresso.",
        "triggerTimeoutSeconds": "Durata dell'allarme (secondi)",
        "triggerTimeoutDescription": "Per quanto tempo l'allarme può restare in corso prima del ripristino automatico.",
        "autoResetAfterTimeout": "Ripristino automatico dopo la durata",
        "autoResetDescription": "Se disattivato, l'allarme resta in corso fino al disinserimento.",
        "activeZonesAndDelays": "Zone attive",
        "excludedSensors": "Eccezioni dei sensori",
        "excludedSensorsDescription": "Escludi singoli sensori solo da questa modalità, quando la selezione delle zone non basta.",
        "delay": "Ritardo",
        "delayMinusOne": "Ritardo modalità",
        "zoneDelayDescription": "Scegli quali zone sono protette in questa modalità.",
        "useTranslatedDefault": "Usa il nome predefinito tradotto"
      },
      "triggerTypes": {
        "instant": "Immediato",
        "entry": "Ritardo di ingresso"
      },
      "delays": {
        "title": "Tempi",
        "edit": "Imposta il tempo di uscita, il tempo di ingresso e la durata dell'allarme.",
        "exitDelay": "Ritardo di uscita",
        "entryDelay": "Ritardo di ingresso",
        "triggerTimeout": "Durata dell'allarme",
        "autoReset": "Ripristino automatico dopo la durata",
        "summary": "Uscita: {exit} s · Ingresso: {entry} s · Durata dell'allarme: {timeout}",
        "stayTriggeredUntilDisarmed": "L'allarme resta in corso fino al disinserimento.",
        "untilDisarmed": "Fino al disinserimento"
      },
      "zoneDelays": {
        "title": "Ritardi delle zone",
        "description": "Imposta ritardi di ingresso diversi per le singole zone.",
        "edit": "Modifica i ritardi delle zone",
        "useModeDefault": "Ritardo modalità",
        "instant": "Immediato",
        "custom": "Ritardo personalizzato",
        "customSeconds": "Secondi del ritardo personalizzato",
        "inactive": "Non attiva",
        "summary": {
          "default": "Usa il ritardo modalità",
          "instant": "Immediato",
          "custom": "Ritardo personalizzato: {seconds} s"
        },
        "validation": {
          "invalid": "Inserisci un ritardo personalizzato in secondi."
        },
        "sharedSensorHelp": "Quando un sensore appartiene a più zone attive, ogni zona che lo contiene deve assegnargli lo stesso ritardo effettivo. Allinea i ritardi di queste zone prima di salvare la modalità."
      },
      "summary": {
        "modes": "Modalità",
        "zonesUsed": "Zone usate",
        "enabled": "Modalità attive",
        "customDelays": "Ritardi personalizzati",
        "exceptions": "Eccezioni dei sensori",
        "label": "Riepilogo della configurazione delle modalità"
      },
      "sections": {
        "protection": "Protezione",
        "timing": "Tempi",
        "zoneDelays": "Ritardi delle zone",
        "identity": "Identità della modalità",
        "exceptions": "Eccezioni dei sensori",
        "impact": "Impatto della configurazione",
        "identityHelp": "Imposta il nome visualizzato e scegli se l'attività di un sensore protetto attiva subito l'allarme o avvia un ritardo di ingresso.",
        "impactHelp": "Questi valori descrivono i sensori potenzialmente protetti in base alla configurazione attuale. Disponibilità in tempo reale e condizioni di allarme vengono valutate quando la modalità viene usata.",
        "notifications": "Notifiche di allarme",
        "notificationsHelp": "Scegli la gravità usata quando questa modalità attiva l'allarme e per i successivi promemoria di allarme ancora in corso. Il ritardo di ingresso e le notifiche non correlate mantengono la propria regola."
      },
      "card": {
        "emptyZone": "Zona vuota",
        "sensorCount": "{{count}} sensori",
        "sensorCount_one": "{{count}} sensore",
        "exceptionCount": "{{count}} eccezioni",
        "exceptionCount_one": "{{count}} eccezione",
        "zoneCount": "{{count}} zone attive",
        "zoneCount_one": "{{count}} zona attiva",
        "customDelayCount": "{{count}} ritardi personalizzati",
        "customDelayCount_one": "{{count}} ritardo personalizzato",
        "noProtectedZones": "Nessuna zona protetta",
        "activeExceptions": "Eccezioni nelle zone attive",
        "includesUnassigned": "Include i sensori non assegnati",
        "potentiallyProtected": "Sensori potenzialmente protetti",
        "noSensorsConfigured": "Nessun sensore disponibile per le eccezioni specifiche della modalità.",
        "redundantException": "Al momento non è in una zona attiva; conservato per la configurazione futura",
        "alwaysOnSensor": "In una zona Sempre attiva; sempre attivo",
        "activateZoneForDelay": "Attiva una zona in Protezione prima di impostare un ritardo specifico per la zona.",
        "noZonesConfigured": "Non è ancora configurata nessuna zona di protezione. Crea delle zone prima di affidarti a questa modalità.",
        "noProtectedZonesHelp": "Al momento questa modalità non ha zone di protezione attive. Può essere inserita, ma i normali sensori di zona non la attiveranno.",
        "unassignedWarning": "I sensori non assegnati sono inclusi. I sensori nuovi o non organizzati possono influire su questa modalità finché non vengono assegnati a una zona normale."
      },
      "expand": "Espandi i dettagli della modalità",
      "collapse": "Comprimi i dettagli della modalità",
      "subtitle": "Confronta e configura come ogni modalità di inserimento protegge le zone, gestisce i tempi ed esclude singoli sensori.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Avviso",
          "critical": "Critico",
          "emergency": "Emergenza",
          "device_default": "Usa l'impostazione predefinita del dispositivo di notifica"
        },
        "cardSummary": "Notifiche: {{severity}}",
        "label": "Gravità delle notifiche di allarme",
        "help": {
          "info": "Usa il comportamento Info configurato per ogni destinazione.",
          "warning": "Usa il comportamento Avviso configurato per ogni destinazione.",
          "device_default": "Ogni destinazione usa la propria modalità di notifica predefinita, a meno che l'Editor dei messaggi non la sostituisca esplicitamente.",
          "emergency": "Usa il comportamento Emergenza configurato per ogni destinazione. Può usare il trattamento di invio più forte configurato.",
          "critical": "Usa il comportamento Critico configurato per ogni destinazione. Controlla le impostazioni di suono e di volume forzato prima di farci affidamento."
        },
        "description": "Si applica alle notifiche Allarme scattato e ai promemoria di allarme ancora in corso per gli incidenti avviati in questa modalità. Il comportamento di invio impostato esplicitamente nell'Editor dei messaggi ha la precedenza."
      },
      "sharedZones": "Condivisa tra le zone",
      "openSensors": {
        "title": "Porte e finestre aperte",
        "description": "Cosa fa RUBISE quando una porta, una finestra o un altro contatto è aperto durante l'inserimento. I sensori di movimento non vengono controllati.",
        "promptLabel": "Quando inserisci dalla Smart Alarm Card",
        "prompt": {
          "confirm": "Chiedi conferma",
          "confirmHelp": "Elenca i sensori aperti e inserisce solo dopo che scegli Inserisci comunque.",
          "warn": "Inserisci, poi avvisa",
          "warnHelp": "Inserisce subito e mostra quali sensori sono aperti."
        },
        "armedLabel": "Se un sensore è ancora aperto quando l'allarme si inserisce",
        "armed": {
          "bypass": "Escludilo finché non si chiude",
          "bypassHelp": "L'allarme si inserisce, invia una notifica Inserito con sensori aperti e ignora quel sensore finché non si chiude. Poi protegge normalmente.",
          "violation": "Trattalo come un'apertura",
          "violationHelp": "Un sensore di ingresso aperto avvia il ritardo di ingresso e un sensore immediato aperto attiva l'allarme, come se si fosse appena aperto."
        },
        "unattendedNote": "Pianificazioni, uscita del telefono, MQTT, tag NFC e HomeKit o Google non possono chiedere conferma, quindi inseriscono e avvisano. Anche i widget dell'app e i pulsanti delle notifiche inseriscono e avvisano.",
        "allowedTitle": "Apertura consentita",
        "allowedDescription": "Contatti che possono restare aperti in questa modalità, come la porta di una camera da letto di notte. Non vengono mai segnalati e, finché sono aperti, restano esclusi fino alla chiusura.",
        "notProtectedInMode": "non protetto in questa modalità",
        "noContacts": "Non è configurato nessun sensore di porta, finestra o contatto."
      }
    },
    "zones": {
      "title": "Zone",
      "addZone": "Aggiungi zona",
      "editZone": "Modifica zona",
      "noZones": "Nessuna zona configurata",
      "zoneName": "Nome della zona",
      "zoneNameRequired": "Il nome della zona è obbligatorio",
      "options": {
        "title": "Comportamento della zona"
      },
      "alwaysOn": {
        "label": "Sempre attiva (24 ore)",
        "help": "I sensori di questa zona attivano subito l'allarme in ogni stato, compreso Disinserito e durante i ritardi di uscita o di ingresso. Nessuna modalità può escluderli. Usala per sensori di gas, acqua o manomissione che devono far suonare la sirena.",
        "warning": "L'allarme, le sirene e le Reazioni dell'allarme scatteranno giorno e notte, anche quando sei in casa e l'allarme è disinserito. Aggiungi solo sensori che devono sempre far scattare l'allarme.",
        "badge": "Sempre attiva",
        "impact": "Immediato in ogni stato, compreso Disinserito"
      },
      "confirmation": {
        "label": "Richiede un secondo sensore",
        "help": "Un singolo sensore non attiva l'allarme. Un altro sensore di questa zona deve scattare a sua volta entro l'intervallo. Riduce i falsi allarmi dovuti a un sensore difettoso o troppo sensibile.",
        "notWithAlwaysOn": "Non disponibile per una zona Sempre attiva, che attiva l'allarme subito.",
        "window": "Intervallo di conferma",
        "note": "Un solo scatto viene registrato soltanto nella cronologia. Un singolo contatto porta di questa zona non attiverà l'allarme da solo.",
        "needsTwo": "La conferma con due sensori richiede almeno due sensori nella zona.",
        "windowRange": "L'intervallo di conferma deve essere compreso tra 10 e 600 secondi.",
        "badge": "Secondo sensore entro {seconds} s"
      },
      "deleteZone": "Elimina zona",
      "sensorsInZone": "Sensori in questa zona",
      "noSensorsDiscovered": "Nessun sensore rilevato finora",
      "assignedSensors": "Sensori assegnati",
      "sensorCount": "{{count}} sensori",
      "sensorCount_one": "{{count}} sensore",
      "unassignedDescription": "{{count}} sensori non appartengono a nessuna zona",
      "unassignedDescription_one": "{{count}} sensore non appartiene a nessuna zona",
      "builtin": {
        "entrance": "Ingresso",
        "perimeter": "Perimetro",
        "interior": "Interni",
        "unassigned": "Non assegnati"
      },
      "summary": {
        "zones": "Zone",
        "empty": "Zone vuote",
        "assigned": "Sensori assegnati",
        "unassigned": "Sensori non assegnati",
        "label": "Riepilogo della configurazione delle zone"
      },
      "instant": "Immediato",
      "modeImpact": "Impatto sulle modalità",
      "entryDelay": "Ritardo di ingresso",
      "deleteDialog": {
        "title": "Elimina zona",
        "confirm": "Elimina zona",
        "delays": "Riferimenti a ritardi personalizzati",
        "sensors": "I sensori senza altra zona diventano non assegnati",
        "modes": "Le modalità attive usano questa zona",
        "question": "Eliminare {{zone}}? Controlla l'impatto prima di continuare.",
        "result": "I sensori in sé vengono mantenuti. Un sensore diventa non assegnato solo se non appartiene a nessun'altra zona normale. Le modalità di allarme e le impostazioni dei tempi non cambiano in altro modo."
      },
      "reviewModes": "Controlla le modalità",
      "customDelay": "{{seconds}} s personalizzato",
      "zoneIdentity": "Identità della zona",
      "manageSensors": "Gestisci i sensori",
      "assignSensors": "Assegna i sensori",
      "modeCount": "{{count}} modalità attive",
      "modeCount_one": "{{count}} modalità attiva",
      "notUsedByModesShort": "Non usata dalle modalità",
      "noSensors": "Nessun sensore assegnato",
      "expand": "Espandi i dettagli della zona",
      "entryDelayCount": "{{count}} con ritardo di ingresso",
      "entryDelayCount_one": "{{count}} con ritardo di ingresso",
      "collapse": "Comprimi i dettagli della zona",
      "emptyState": {
        "title": "Crea la tua prima zona di protezione",
        "body": "Le zone raggruppano i sensori in aree che le modalità di inserimento possono proteggere. Aggiungi subito una zona, poi assegna i sensori rilevati."
      },
      "unassignedEmpty": "Tutti i sensori rilevati sono assegnati",
      "notUsedByModes": "Questa zona non è usata da nessuna modalità di inserimento attiva.",
      "unassignedHelp": "I nuovi sensori non ancora assegnati compariranno qui.",
      "emptyZoneHelp": "Assegna subito i sensori oppure tieni questa zona pronta per dispositivi futuri.",
      "modeImpactHelp": "Una modifica dell'appartenenza alla zona influisce su ogni modalità attiva che protegge questa zona.",
      "sensorPickerHelp": "Scegli i sensori protetti da questa zona. Un sensore può appartenere a più di una zona normale.",
      "subtitle": "Organizza i sensori dell'allarme in aree di protezione chiare e controlla come ogni zona partecipa alle modalità di inserimento.",
      "membershipWarning": "La modifica dell'appartenenza influisce su {{count}} modalità attive che usano questa zona. Controlla la loro protezione dopo il salvataggio.",
      "membershipWarning_one": "La modifica dell'appartenenza influisce su {{count}} modalità attiva che usa questa zona. Controlla la sua protezione dopo il salvataggio.",
      "unassignedWarning": "Questi sensori non sono protetti tramite una zona normale. Assegnali prima di fare affidamento su una modalità di inserimento.",
      "overlapReview": {
        "back": "Indietro",
        "memberships": "Zone: {{zones}}",
        "confirm": "Conferma l'appartenenza condivisa",
        "delayConflictTitle": "Allinea i ritardi delle zone prima di salvare",
        "title": "Conferma l'appartenenza condivisa dei sensori",
        "modes": "Modalità potenzialmente interessate: {{modes}}",
        "delayConflict": "{{sensor}} ha ritardi effettivi in conflitto in {{mode}}: {{zones}}.",
        "body": "Questi sensori appartengono già a un'altra zona normale. Controlla la protezione condivisa prima di salvare.",
        "warning": "Attivare una qualsiasi zona che contiene un sensore condiviso protegge quel sensore fisico. Ogni evento viene valutato una sola volta."
      },
      "alsoBelongsTo": "Appartiene anche a {{zones}}"
    },
    "sensorTypes": {
      "door": "Porta",
      "contact": "Contatto",
      "window": "Finestra",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Segnale RF",
      "remote": "Telecomando / Pulsante",
      "vibration": "Vibrazione",
      "smoke": "Fumo",
      "co": "Monossido di carbonio",
      "water": "Acqua",
      "unknown": "Sconosciuto",
      "camera": "Telecamera",
      "garage_door": "Porta del garage",
      "garage": "Porta del garage",
      "opening": "Apertura",
      "laser": "Barriera laser",
      "glass_break": "Rottura vetri",
      "tamper": "Manomissione",
      "gas": "Gas",
      "moisture": "Perdita d'acqua",
      "leak": "Perdita d'acqua",
      "occupancy": "Occupazione",
      "presence": "Presenza",
      "heat": "Calore",
      "sound": "Suono",
      "safety": "Sicurezza"
    },
    "sensors": {
      "title": "Sensori",
      "managed": "Sensori gestiti",
      "unmanaged": "Sensori non gestiti",
      "integratedRfBridge": "Sensori RF Bridge integrato",
      "externalRfBridge": "Sensori di compatibilità RF Bridge esterno",
      "external": "Sensori esterni",
      "custom": "Sensori personalizzati",
      "externalEventNormalization": "Normalizzazione degli eventi esterni",
      "addSensor": "Aggiungi sensore",
      "promoteToManaged": "Promuovi a gestito",
      "resetStats": "Azzera statistiche",
      "clearHistory": "Cancella cronologia",
      "inject": "Inietta",
      "reportStatistics": "Statistiche del rapporto",
      "noCustomSensors": "Ancora nessun sensore personalizzato: aggiungine uno qui sotto, oppure compariranno qui quando verranno promossi.",
      "unmanagedDescription": "{{count}} hanno una cronologia di attività ma nessun registro gestito",
      "unmanagedDescription_one": "{{count}} ha una cronologia di attività ma nessun registro gestito",
      "unmanagedHelp": "hanno una cronologia di attività ma nessun registro gestito",
      "unmanagedBadge": "Non gestito",
      "lastSeen": "Ultima rilevazione",
      "origins": {
        "integratedRfBridge": "RF Bridge interno",
        "externalRfBridge": "RF Bridge esterno (compatibilità)",
        "external": "Esterno"
      },
      "fields": {
        "sensorId": "ID del sensore",
        "sensorIdHelp": "Solo lettere minuscole, cifre e trattini bassi",
        "sensorName": "Nome del sensore",
        "displayName": "Nome visualizzato",
        "stateOverride": "Stato forzato (facoltativo)",
        "stateOverrideHelp": "es. “open” - lascia vuoto per il rilevamento automatico",
        "alarmStateOverride": "Stato dell'allarme forzato (facoltativo)",
        "alarmStateOverrideHelp": "Lascia vuoto per usare lo stato attuale dell'allarme",
        "removeFromZones": "Rimuovi dalle zone",
        "removeFromZonesHelp": "Rimuovi questo sensore da tutte le zone di allarme configurate.",
        "removeFromHeatmap": "Rimuovi dalla mappa di calore",
        "removeFromHeatmapHelp": "Nasconde questo sensore dalla mappa di calore mantenendo la normale cronologia delle attività.",
        "clearHistoryHelp": "Elimina definitivamente la cronologia delle attività e i dati della mappa di calore/statistiche di questo sensore.",
        "eventType": "Tipo di evento",
        "maps": "Mappa",
        "label": "Etichetta",
        "haEventType": "Tipo di evento HA",
        "mqttPerSensorTopic": "Topic di stato per singolo sensore",
        "mqttGenericSensorEvent": "Topic MQTT generico sensor_event",
        "mqttGenericSensorEventHelp": "Questo sensore ascolta tramite il topic MQTT sensor_event condiviso. Il payload deve includere l'ID di questo sensore.",
        "activeOpenPayloads": "Payload attivo/aperto",
        "inactiveClosedPayloads": "Payload inattivo/chiuso",
        "binarySensorEntityHelp": "In questa versione, come ingressi dell'allarme sono supportate solo entità binary_sensor.",
        "sensorType": "Tipo di sensore"
      },
      "bindings": {
        "entityBindings": "Associazioni delle entità",
        "noBindings": "Nessuna associazione: il sensore riceve solo eventi RF",
        "addBinding": "Aggiungi associazione",
        "addEntityBinding": "Aggiungi associazione di entità",
        "entityBinding": "Associazione di entità",
        "rfBridgeEvent": "Evento RF Bridge",
        "manualOnly": "Solo manuale",
        "entityId": "ID entità",
        "activeStates": "Stati attivi (separati da virgole)",
        "activeStatesHelp": "Predefinito: “on”",
        "kinds": {
          "ha_entity_state": "Associazione di entità",
          "rf_bridge_event": "Evento RF Bridge",
          "manual": "Solo manuale",
          "mqtt_state": "Topic di stato MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Topic di stato MQTT",
        "enableBinding": "Attiva l'associazione",
        "mqttHelp": "Le associazioni MQTT convertono i messaggi MQTT esistenti dei dispositivi in eventi dei sensori di Home Alarm.",
        "topic": "Topic",
        "topicHelp": "I caratteri jolly non sono supportati nella v1.1.",
        "payloadFormatText": "Payload di testo",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignora i messaggi retained",
        "ignoreRetainedHelp": "Consigliato. I messaggi MQTT retained di solito non dovrebbero attivare gli allarmi.",
        "retainedCanTriggerAlarm": "I messaggi retained possono attivare l'allarme",
        "retainedCanTriggerAlarmHelp": "Attiva solo se capisci il rischio di stati retained riproposti.",
        "openPayloads": "Payload di apertura",
        "closedPayloads": "Payload di chiusura",
        "activePayloads": "Payload di attività",
        "inactivePayloads": "Payload di inattività",
        "wetPayloads": "Payload di bagnato",
        "dryPayloads": "Payload di asciutto",
        "detectedPayloads": "Payload di rilevamento",
        "clearPayloads": "Payload di riposo",
        "jsonSensorIdPath": "Percorso JSON dell'ID del sensore",
        "jsonSensorIdPathHelp": "Percorso con punti usato per i topic condivisi, ad esempio payload.id",
        "jsonStatePath": "Percorso JSON dello stato",
        "jsonStatePathHelp": "Obbligatorio in modalità JSON, ad esempio state o payload.state",
        "jsonEventPath": "Percorso JSON dell'evento",
        "jsonEventPathHelp": "Facoltativo. Se presente, sostituisce l'evento derivato.",
        "jsonNamePath": "Percorso JSON del nome",
        "jsonNamePathHelp": "Nome visualizzato facoltativo, solo per cronologia e registri.",
        "matchSensorId": "Corrispondenza con l'ID del sensore",
        "matchSensorIdHelp": "Consigliato per i topic JSON condivisi, così un topic può alimentare più sensori gestiti.",
        "retainedWarning": "Non consentire ai messaggi retained di attivare gli allarmi, a meno che tu non voglia esplicitamente che uno stato retained riproposto entri nel flusso dell'allarme.",
        "validation": {
          "entityIdRequired": "L'ID entità è obbligatorio",
          "topicRequired": "Il topic è obbligatorio",
          "wildcardsNotSupported": "I caratteri jolly MQTT non sono ancora supportati qui",
          "invalidQos": "QoS deve essere 0, 1 o 2",
          "payloadMappingRequired": "Aggiungi almeno una mappatura di payload per la modalità testo",
          "jsonStatePathRequired": "Il percorso JSON dello stato è obbligatorio",
          "payloadMappingOverlap": "Lo stesso valore normalizzato non può significare sia attivo sia inattivo: {{values}}",
          "invalidNumber": "Inserisci un numero intero da 0 a {{max}}."
        },
        "editBinding": "Modifica associazione",
        "normalization": "Normalizzazione del payload",
        "trimWhitespace": "Rimuovi gli spazi ai bordi",
        "trimWhitespaceHelp": "Rimuove spazi, tabulazioni e fine riga prima del confronto.",
        "normalizeLineEndings": "Normalizza i fine riga",
        "normalizeLineEndingsHelp": "Tratta in modo uniforme i fine riga di Windows e Unix.",
        "caseSensitive": "Confronto con distinzione tra maiuscole e minuscole",
        "caseSensitiveHelp": "Se attivo, ON e on sono payload diversi.",
        "stripSurroundingQuotes": "Rimuovi le virgolette corrispondenti ai bordi",
        "stripSurroundingQuotesHelp": "Opzione avanzata di compatibilità per i dispositivi che includono virgolette letterali.",
        "unknownPayloadPolicy": "Comportamento con payload sconosciuto",
        "rejectKeepState": "Rifiuta e mantieni lo stato attuale del sensore",
        "removeKeepsSensor": "La rimozione di un'associazione mantiene il sensore gestito e riserva il suo ID. Usa Elimina sensore per rimuovere il sensore e liberare il suo ID.",
        "autoClearSeconds": "Torna a riposo dopo (secondi)",
        "burstAndHealth": "Ripetizioni e supervisione",
        "retriggerSeconds": "Finestra di ripetizione (secondi)",
        "supervisionHours": "Segnala come mancante dopo (ore)",
        "presetHealth": "Impostato anche dalla configurazione guidata: {{fields}}.",
        "supervisionHoursHelp": "Segna il sensore come silenzioso e avvisa quando non arriva nulla per questo periodo. 0 o vuoto lo disattiva.",
        "autoClearSecondsHelp": "Per i sensori che segnalano solo quando scattano: torna a riposo dopo questo tempo. Ignorato quando il sensore segnala da sé il valore di riposo.",
        "retriggerSecondsHelp": "Le ripetizioni dello stesso messaggio attivo entro questa finestra contano come un solo evento. Utile per i sensori RF che inviano il codice più volte."
      },
      "dialogs": {
        "injectEvent": "Inietta evento",
        "injectHelp": "Invia manualmente un evento del sensore nel flusso dell'allarme come se il sensore fosse scattato.",
        "resetStatsHelp": "Azzera i dati statistici di {{name}}. La cronologia delle attività resta intatta e consultabile.",
        "clearHistoryWarning": "Elimina definitivamente tutte le voci del registro attività di questo sensore per tutte le date. L'operazione non può essere annullata. Anche le statistiche verranno azzerate.",
        "clearHistoryCannotUndo": "Elimina definitivamente tutte le voci del registro attività di questo sensore per tutte le date. L'operazione non può essere annullata.",
        "typeSensorNameToConfirm": "Digita il nome del sensore per confermare",
        "deleteSensor": "Elimina sensore",
        "deleteWarning": "Rimuove il registro gestito di {{name}}. La cronologia delle attività viene conservata, a meno che tu non la cancelli esplicitamente qui sotto."
      },
      "actions": {
        "injecting": "Iniezione in corso...",
        "clearAllHistory": "Cancella tutta la cronologia",
        "addMqttSensor": "Aggiungi sensore MQTT",
        "addCustomSensor": "Aggiungi sensore personalizzato",
        "addHaEntitySensor": "Aggiungi sensore da entità HA",
        "addFromDevices": "Aggiungi da Dispositivi",
        "openRfBridge": "Apri RF Bridge",
        "promoteToMqtt": "Promuovi a MQTT",
        "promoteToCustom": "Promuovi a personalizzato",
        "promoteToHaEntity": "Promuovi a entità HA",
        "configureMqttBinding": "Configura l'associazione MQTT",
        "configureEntityBinding": "Configura l'associazione di entità",
        "injectAccepted": "Evento del sensore accettato per l'elaborazione."
      },
      "validation": {
        "sensorIdRequired": "L'ID del sensore è obbligatorio",
        "sensorIdFormat": "L'ID deve contenere solo lettere minuscole, cifre o trattini bassi",
        "sensorNameRequired": "Il nome del sensore è obbligatorio",
        "sensorIdExists": "Esiste già un sensore con questo ID",
        "injectFailed": "Iniezione non riuscita",
        "nameDoesNotMatch": "Il nome non corrisponde: digita esattamente il nome del sensore per confermare",
        "nameDoesNotMatchClearHistory": "Il nome non corrisponde: digita esattamente il nome del sensore per cancellare la cronologia",
        "labelRequired": "L'etichetta è obbligatoria",
        "eventTypeRequired": "Il tipo di evento è obbligatorio",
        "sensorIdMappingRequired": "La mappatura del campo sensor_id è obbligatoria: il sistema deve identificare il sensore",
        "binarySensorRequired": "Usa un'entità binary_sensor per gli ingressi dell'allarme"
      },
      "externalEventHelp": "Mappa i tipi di evento HA personalizzati nel flusso dell'allarme definendo quali campi dell'evento in arrivo corrispondono a sensor_id, nome, tipo e stato. I campi non mappati usano alternative sicure.",
      "noExternalEventSources": "Nessuna sorgente di eventi esterni configurata.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifica il sensore",
          "sensorName": "Se vuoto, usa l'ID del sensore",
          "state": "Per esempio motion oppure open; può essere vuoto",
          "time": "Se vuoto, usa l'ora attuale",
          "unused": "Salvato con l'evento, ma non usato dall'allarme"
        },
        "add": "Aggiungi sorgente di eventi esterni",
        "edit": "Modifica sorgente di eventi esterni"
      },
      "sections": {
        "integratedRfBridge": "Sensori RF Bridge integrato",
        "integratedRfBridgeDesc": "Sensori gestiti dal flusso di abbinamento e importazione dell'RF Bridge integrato.",
        "mqtt": "Sensori MQTT",
        "mqttDesc": "Sensori pilotati dai payload generici sensor_event di MQTT o dalle associazioni a topic di stato MQTT per singolo sensore.",
        "haEntity": "Sensori da entità HA",
        "haEntityDesc": "Entità binary_sensor di Home Assistant associate come ingressi dell'allarme.",
        "custom": "Sensori personalizzati",
        "customDesc": "Sensori manuali, segnaposto, di prova o di integrazioni esterne che non appartengono a un gestore di sorgente dedicato.",
        "unmanaged": "Sensori non gestiti",
        "unmanagedDesc": "Sensori con cronologia di attività ma senza registro gestito.",
        "externalNormalization": "Normalizzazione degli eventi esterni",
        "externalNormalizationDesc": "Mappa i tipi di evento personalizzati di Home Assistant nel flusso dell'allarme definendo quali campi dell'evento in arrivo corrispondono a ID, nome, tipo, stato ed evento del sensore."
      },
      "empty": {
        "noRfBridgeSensors": "Nessun sensore RF Bridge integrato. Abbina o importa i sensori dalla sezione RF Bridge.",
        "noMqttSensors": "Ancora nessun sensore MQTT.",
        "noHaEntitySensors": "Nessun sensore da entità HA. Aggiungine uno da Dispositivi -> Ingressi dell'allarme.",
        "noCustomSensors": "Ancora nessun sensore personalizzato."
      },
      "warnings": {
        "rfBridgeDisabled": "L'RF Bridge integrato è disattivato. I sensori RF esistenti restano disponibili per cronologia, zone e impostazioni, ma la ricezione RF in tempo reale è disattivata.",
        "mqttDisabled": "Il bridge MQTT è disattivato. I sensori MQTT esistenti sono memorizzati ma non riceveranno aggiornamenti MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Sorgente generica MQTT sensor_event",
        "entity": "Entità",
        "rfBridgeBinding": "Associazione RF Bridge",
        "sourceHint": "Sorgente",
        "format": "Formato"
      },
      "badges": {
        "haEntityExposed": "Entità HA esposta",
        "internalOnly": "Solo interno"
      },
      "delete": {
        "title": "Elimina sensore",
        "description": "Elimina definitivamente {{name}} ({{id}}) e tutte le sue associazioni attive.",
        "dependencies": "Configurazione attiva interessata",
        "bindingsRemoved": "Verranno rimosse {{count}} associazioni.",
        "bindingsRemoved_one": "Verrà rimossa {{count}} associazione.",
        "membershipsRemoved": "Verranno rimosse {{count}} appartenenze a zone o modalità.",
        "membershipsRemoved_one": "Verrà rimossa {{count}} appartenenza a zone o modalità.",
        "rulesDisabled": "Verranno disattivate {{count}} regole di avviso dei sensori o di ricette.",
        "rulesDisabled_one": "Verrà disattivata {{count}} regola di avviso dei sensori o di ricette.",
        "historyPreserved": "L'attività storica e le statistiche restano leggibili.",
        "releaseId": "L'ID sensore {{id}} sarà subito disponibile per essere riutilizzato.",
        "confirm": "Elimina sensore",
        "success": "{{name}} eliminato. L'ID {{id}} è ora disponibile.",
        "failed": "Impossibile eliminare il sensore.",
        "instanceMismatch": "Questo sensore è cambiato dopo l'apertura della finestra. Aggiorna prima di eliminarlo.",
        "idNowAvailable": "L'ID {{id}} è ora disponibile."
      },
      "help": {
        "openAria": "Apri la guida dei sensori",
        "links": {
          "custom": "Come funzionano i sensori personalizzati",
          "ha": "Come funzionano i sensori da entità di Home Assistant",
          "rf": "Come funziona la proprietà dei sensori RF",
          "mqtt": "Come funzionano le associazioni dei sensori MQTT",
          "unmanaged": "Controlla le sorgenti di attività non gestite",
          "externalEvents": "Come funziona la normalizzazione degli eventi esterni"
        },
        "panelDescription": "Gestisci identità dei sensori, associazioni alla sorgente, partecipazione all'allarme e diagnostica per RF, MQTT, Home Assistant e integrazioni personalizzate."
      },
      "modern": {
        "actions": {
          "openMqtt": "Apri la gestione MQTT",
          "openModes": "Apri le modalità",
          "openZones": "Apri le zone",
          "openAlerts": "Apri gli avvisi dei sensori",
          "more": "Altre azioni del sensore",
          "expand": "Espandi i dettagli del sensore",
          "collapse": "Comprimi i dettagli del sensore",
          "openRf": "Apri RF Bridge",
          "configure": "Configura",
          "addMapping": "Aggiungi mappatura",
          "splitCameraChannel": "Separa il sensore",
          "channelSplit": "Rilevamento spostato nel proprio sensore. Assegna la sua zona in Zone."
        },
        "filters": {
          "all": "Tutti",
          "custom": "Personalizzati",
          "unmanaged": "Non gestiti",
          "source": "Filtra per sorgente",
          "status": "Filtra per stato",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "event_mappings": "Mappature degli eventi",
          "camera": "Telecamera"
        },
        "details": {
          "zone": "Zona",
          "origin": "Origine",
          "policy": "Regola",
          "bindings": "Associazioni",
          "currentState": "Stato attuale",
          "bindingHealth": "Stato dell'associazione",
          "activeModes": "Attivo nelle modalità",
          "sourceBinding": "Sorgente e associazione",
          "zoneModes": "Impatto su zona e modalità",
          "identity": "Identità e partecipazione",
          "normalPolicy": "Partecipazione normale all'allarme",
          "participation": "Partecipazione all'allarme"
        },
        "title": "Sensori",
        "summary": {
          "enabled": "Attivati",
          "disabled": "Disattivati",
          "unassigned": "Non assegnati",
          "alertOnly": "Solo avviso",
          "label": "Riepilogo dei sensori",
          "attention": "Richiedono attenzione",
          "total": "Sensori gestiti"
        },
        "status": {
          "enabled": "Attivati",
          "disabled": "Disattivati",
          "alert_only": "Solo avviso",
          "unassigned": "Non assegnati",
          "all": "Tutti gli stati",
          "needs_attention": "Richiedono attenzione"
        },
        "badges": {
          "alertOnly": "Solo avviso",
          "unassigned": "Non assegnato"
        },
        "groups": {
          "mqtt": {
            "title": "Sensori MQTT",
            "description": "Sensori pilotati da eventi MQTT generici o da associazioni a topic di stato."
          },
          "custom": {
            "title": "Sensori personalizzati",
            "description": "Sensori manuali e di integrazioni esterne gestiti direttamente da RUBISE."
          },
          "unmanaged": {
            "title": "Sensori non gestiti",
            "description": "Registri di attività che non hanno ancora un'identità di sensore gestito."
          },
          "attention": "{{count}} richiedono attenzione",
          "attention_one": "{{count}} richiede attenzione",
          "integrated_rf_bridge": {
            "title": "Sensori RF Bridge integrato",
            "description": "Sensori abbinati di proprietà dell'RF Bridge integrato."
          },
          "event_mappings": {
            "title": "Normalizzazione degli eventi esterni",
            "description": "Mappature che traducono gli eventi personalizzati di Home Assistant in attività normalizzata dei sensori."
          },
          "ha_entity": {
            "description": "Entità di Home Assistant associate come ingressi dell'allarme.",
            "title": "Sensori da entità di Home Assistant"
          },
          "count": "{{count}} elementi",
          "count_one": "{{count}} elemento",
          "camera": {
            "title": "Sensori delle telecamere",
            "description": "Rilevamenti delle telecamere gestiti tramite il flusso centrale dei sensori."
          }
        },
        "addFromHa": "Aggiungi da Home Assistant",
        "search": "Cerca sensori",
        "addMqtt": "Aggiungi sensore MQTT",
        "health": {
          "healthy": "Associazione in buono stato",
          "available": "Entità disponibile",
          "manual": "Nessuna associazione automatica",
          "missingBinding": "Manca l'associazione richiesta",
          "sourceUnavailable": "Sorgente non disponibile",
          "deviceIssue": "Il dispositivo richiede attenzione"
        },
        "lastActivity": "Ultima attività: {{value}}",
        "empty": {
          "noMatchesTitle": "Nessun sensore corrispondente",
          "noMappings": "Nessuna mappatura di eventi esterni corrisponde ai filtri attuali.",
          "noUnmanaged": "Nessun registro di attività non gestita corrisponde ai filtri attuali.",
          "noMatches": "Cambia la ricerca o i filtri, oppure aggiungi un sensore per questa sorgente."
        },
        "subtitle": "Gestisci identità dei sensori, associazioni alla sorgente, partecipazione all'allarme, zone, attività e diagnostica.",
        "addSensor": "Aggiungi sensore",
        "pairRf": "Abbina sensore RF",
        "addCustom": "Aggiungi sensore personalizzato"
      },
      "guidedTest": {
        "setup": {
          "zones": "Zone",
          "sensors": "Sensori",
          "phases": "Fasi del test",
          "name": "Nome della sessione",
          "duration": "Durata della sessione",
          "namePlaceholder": "Test dell'impianto",
          "noMode": "Nessuna modalità di riferimento",
          "session": "Configurazione della sessione di test",
          "mode": "Modalità di inserimento di riferimento",
          "acknowledge": "Capisco che questo è un test ombra e che l'allarme reale resta disinserito.",
          "readers": "Lettori di credenziali",
          "notificationTarget": "Destinazione della notifica",
          "credentials": "Credenziali e lettori",
          "actionTargets": "Destinazioni di azioni e sirene",
          "outputs": "Notifiche e uscite",
          "credentialsHelp": "Scegli le credenziali reali e i lettori che possono essere presentati durante la sessione ombra.",
          "outputsHelp": "Scegli le destinazioni facoltative di notifica e di uscita. Le notifiche usano il normale flusso di invio. Un'uscita selezionata viene eseguita solo dopo conferma esplicita e autorizzazione con il PIN dell'amministratore.",
          "sessionType": "Tipo di sessione",
          "presets": "Preset di test rapido"
        },
        "metrics": {
          "passed": "Superati",
          "attention": "Richiedono attenzione",
          "total": "Selezionati",
          "progress": "Avanzamento",
          "credentials": "Credenziali osservate"
        },
        "actions": {
          "pause": "Pausa",
          "resume": "Riprendi",
          "start": "Avvia il test",
          "finish": "Termina il test",
          "sessions": "Sessioni di test",
          "run": "Esegui il test guidato",
          "inaccessible": "Segna come non raggiungibile",
          "needsReview": "Da controllare",
          "retest": "Ripeti il test",
          "skip": "Salta",
          "rehearseDelays": "Esegui la prova ombra dei ritardi",
          "sendNotification": "Invia una notifica di prova",
          "testOutput": "Esegui il test mirato",
          "adminPin": "PIN dell'amministratore",
          "liveTitle": "Test mirato dal vivo di un'uscita",
          "none": "Per questa sessione non è stata selezionata nessuna destinazione di azioni o sirene.",
          "confirmOutput": "Eseguire un test mirato dal vivo su {target}? Il dispositivo selezionato potrebbe commutare, suonare o muoversi. Lo stato dell'allarme non cambierà.",
          "liveWarning": "Questo test facoltativo può attivare il dispositivo selezionato. Richiede conferma esplicita e il PIN dell'amministratore. Non inserisce né disinserisce mai RUBISE."
        },
        "tabs": {
          "reports": "Rapporti",
          "session": "Sessione di test"
        },
        "phases": {
          "delays": "Verifica dei ritardi",
          "review": "Verifica finale",
          "credentials": "Test delle credenziali",
          "walk_test": "Test di passaggio sui sensori",
          "notifications": "Verifica delle notifiche",
          "actions": "Verifica di azioni e uscite"
        },
        "events": "Eventi osservati",
        "title": "Test guidato dell'allarme",
        "session": {
          "expires": "La sessione scade {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Non è stato possibile raggiungerlo in sicurezza durante questa sessione.",
          "reviewed": "Verificato in modalità ombra; potrebbe essere ancora necessaria una conferma dal vivo controllata."
        },
        "waiting": "In attesa dell'attività dei sensori fisici...",
        "reports": {
          "empty": "Non è ancora disponibile nessun rapporto di test guidato.",
          "json": "Scarica JSON",
          "csv": "Scarica CSV"
        },
        "shadow": {
          "title": "Test ombra: l'allarme reale resta disinserito",
          "body": "Gli eventi dei sensori fisici e delle credenziali selezionati vengono osservati senza avviare il ritardo di ingresso, attivare l'allarme, eseguire ricette o controllare l'hardware."
        },
        "notReady": "Il test non può iniziare finché i controlli di prontezza non sono superati.",
        "errors": {
          "acknowledge": "Conferma la limitazione di sicurezza del test ombra prima di iniziare.",
          "popupBlocked": "Il browser ha bloccato la finestra di stampa. Consenti i popup per Home Assistant e riprova."
        },
        "phaseHelp": {
          "review": "Conferma risultati, limitazioni e attività successive prima di completare il rapporto.",
          "delays": "Controlla i tempi di ingresso e di uscita della modalità selezionata senza avviare un conto alla rovescia reale.",
          "actions": "Controlla le uscite di sirene, relè, MQTT, ESPHome e ricette. Questa sessione ombra non le attiva.",
          "notifications": "Controlla l'instradamento e usa il test di notifica controllato esistente quando serve verificare l'invio.",
          "credentials": "Presenta le credenziali approvate ai rispettivi lettori normali. La lettura viene osservata ma non viene eseguita alcuna azione dell'allarme.",
          "walk_test": "Attiva ogni sensore fisico selezionato. I contatti vanno aperti e chiusi; i sensori di movimento richiedono una sola attivazione."
        },
        "subtitle": "Verifica sensori, credenziali, ritardi, notifiche e uscite in una sessione ombra controllata.",
        "status": {
          "passed": "Superato",
          "needs_review": "Da controllare",
          "skipped": "Saltato",
          "active": "Attiva",
          "paused": "In pausa",
          "cancelled": "Annullata",
          "expired": "Scaduta",
          "failed": "Non riuscita",
          "unavailable": "Non disponibile",
          "denied": "Rifiutata",
          "waiting": "In attesa",
          "starting": "Avvio in corso",
          "completed": "Completata",
          "recognized": "Riconosciuta",
          "in_progress": "In corso",
          "inaccessible": "Non raggiungibile",
          "idle": "Non in esecuzione"
        },
        "event": {
          "pause": "Test in pausa",
          "start": "Test avviato",
          "resume": "Test ripreso",
          "finish": "Test terminato",
          "cancel": "Test annullato",
          "skip": "Sensore saltato",
          "credential_observed": "Credenziale osservata",
          "phase_result": "Risultato della fase registrato",
          "retest_sensor": "Nuovo test del sensore avviato",
          "sensor_observed": "Sensore fisico osservato",
          "needs_review": "Sensore segnato da controllare",
          "observation_ignored": "Osservazione non sicura ignorata",
          "inaccessible": "Sensore segnato come non raggiungibile",
          "out_of_scope_sensor_observed": "Sensore fuori ambito osservato in sicurezza"
        },
        "unknownReader": "Lettore sconosciuto",
        "confirm": {
          "finish": "Terminare questo test guidato e creare il relativo rapporto?",
          "cancel": "Annullare questo test guidato? Le osservazioni già raccolte resteranno nel suo rapporto.",
          "finishIncomplete": "{{count}} sensori selezionati sono ancora incompleti. Terminare il test e registrarli come da controllare?",
          "finishIncomplete_one": "{{count}} sensore selezionato è ancora incompleto. Terminare il test e registrarlo come da controllare?"
        },
        "credentials": {
          "waiting": "Presenta una credenziale reale a un lettore configurato. Il riconoscimento viene registrato, ma non verrà eseguita alcuna azione dell'allarme."
        },
        "presets": {
          "credentials": "Credenziali e lettori",
          "full_installation": "Impianto completo",
          "sensors": "Tutti i sensori dell'allarme",
          "notifications": "Solo notifiche",
          "actions": "Solo sirene e azioni"
        },
        "sessionTypes": {
          "selected_sensors": "Sensori selezionati",
          "selected_zones": "Zone selezionate",
          "full_installation": "Impianto completo",
          "failed_items_retest": "Ripeti le voci non riuscite",
          "post_maintenance": "Verifica dopo la manutenzione"
        },
        "delays": {
          "exit": "Ritardo di uscita",
          "entry": "Ritardo di ingresso",
          "trigger": "Ritardo di attivazione",
          "mode": "Modalità di riferimento",
          "noMode": "Seleziona una modalità di riferimento quando crei la sessione per provare la sua configurazione dei tempi."
        },
        "readiness": {
          "warningTitle": "Avviso di prontezza",
          "session_already_active": "Una sessione di test guidato è già attiva.",
          "alarm_not_disarmed": "Disinserisci l'allarme prima di avviare un test guidato.",
          "system_restore_active": "Attendi che l'operazione di ripristino del sistema termini.",
          "rf_pairing_active": "L'abbinamento RF è attivo e può influire sulle osservazioni dei sensori.",
          "sos_incident_active": "Risolvi l'incidente SOS o di coercizione in corso prima di fare il test.",
          "alarm_transition_or_incident_active": "Attendi che la transizione o l'incidente di allarme in corso termini.",
          "credential_enrollment_active": "La registrazione delle credenziali è attiva e può influire sulle osservazioni delle credenziali."
        },
        "notifications": {
          "none": "Per questa sessione non è stata selezionata nessuna destinazione di notifica."
        }
      },
      "mqttHealth": {
        "turnOn": "Attiva",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silenzioso",
        "tamper": "Manomissione",
        "connection": "Connessione",
        "unknown": "Sconosciuto",
        "batteryLabel": "Batteria",
        "refresh": "Aggiorna",
        "signal": "Segnale",
        "lastMessage": "Ultimo messaggio",
        "state": "Stato: {{value}}",
        "title": "Dispositivo MQTT",
        "recent": "Messaggi recenti",
        "battery": "Batteria {{value}}%",
        "subscribed": "In ascolto sul topic",
        "batteryLow": "Batteria scarica {{value}}%",
        "importZigbee2mqtt": "Importa da Zigbee2MQTT",
        "notReported": "Non segnalato dal dispositivo",
        "listenFailed": "Impossibile avviare l'ascolto.",
        "listen": "Ascolta il prossimo messaggio",
        "listening": "In ascolto per 2 minuti. Attiva ora il sensore.",
        "noRecent": "Nessun messaggio recente. Usa “Ascolta il prossimo messaggio”, poi attiva il sensore.",
        "inputOff": "L'ingresso dei sensori MQTT è disattivato. I sensori MQTT vengono ignorati finché non lo attivi."
      }
    },
    "sensorAlerts": {
      "title": "Avvisi dei sensori",
      "rules": "Regole",
      "addRule": "Aggiungi regola",
      "enable": "Attiva gli avvisi dei sensori",
      "enableDescription": "Invia notifiche quando singoli sensori si attivano fuori da un allarme",
      "noRules": "Nessuna regola configurata. Aggiungi una regola per ricevere avvisi dai singoli sensori.",
      "addRuleDialog": "Aggiungi regola di avviso del sensore",
      "editRuleDialog": "Modifica regola di avviso del sensore",
      "deleteRule": "Elimina regola",
      "monitoring": {
        "title": "Avvisi dei sensori binari di Home Assistant",
        "description": "Gli avvisi dei sensori binari di Home Assistant ti notificano quando i sensori selezionati rilevano attività, anche con l'allarme disinserito. Non attivano l'allarme e non ne cambiano lo stato.",
        "notAlarm": "Gli avvisi dei sensori binari di Home Assistant sono indipendenti dall'inserimento dell'allarme. Inviano notifiche ed eventi, ma non attivano l'allarme."
      },
      "tabs": {
        "rules": "Regole",
        "active": "Avvisi recenti",
        "settings": "Impostazioni"
      },
      "actions": {
        "addRule": "Aggiungi regola di avviso",
        "addMonitoringAlert": "Aggiungi avviso per sensore binario di Home Assistant",
        "addRuleShort": "Aggiungi regola",
        "test": "Prova",
        "edit": "Modifica",
        "delete": "Elimina",
        "acknowledge": "Prendi in carico",
        "mute": "Silenzia per 1 ora",
        "muteUntilCleared": "Silenzia fino al ritorno a riposo",
        "save": "Salva",
        "cancel": "Annulla",
        "createAlert": "Crea avviso",
        "selectSensors": "Seleziona sensori",
        "selectZones": "Seleziona zone",
        "selectTargets": "Seleziona destinazioni",
        "advancedSettings": "Impostazioni avanzate",
        "saveSelection": "Salva la selezione",
        "saveTargets": "Salva le destinazioni",
        "saveAdvanced": "Salva le impostazioni avanzate",
        "addSensorAlert": "Aggiungi regola di avviso",
        "refreshHelp": "Ricarica le regole degli avvisi dei sensori e lo stato degli avvisi recenti"
      },
      "dialog": {
        "addTitle": "Aggiungi avviso del sensore",
        "editTitle": "Modifica avviso del sensore",
        "subtitle": "Invia una notifica quando i sensori o le zone selezionati si attivano. Questo non attiva l'allarme.",
        "selectSensorsTitle": "Seleziona sensori",
        "selectTargetsTitle": "Seleziona le destinazioni di notifica",
        "advancedTitle": "Impostazioni avanzate",
        "selectMonitoringSensorsTitle": "Seleziona i sensori da monitorare"
      },
      "alertTypes": {
        "default": {
          "title": "Predefinito: qualsiasi attività del sensore",
          "description": "Notifica quando i sensori selezionati cambiano o si attivano."
        },
        "activity": {
          "title": "Attività rilevata",
          "description": "Per sensori di movimento, occupazione, vibrazione, presenza e suono."
        },
        "opened": {
          "title": "Porta/finestra aperta",
          "description": "Per sensori di porte, finestre, cancelli, porte del garage e cassetta della posta."
        },
        "leftOpen": {
          "title": "Lasciato aperto",
          "description": "Notifica se una porta, una finestra, un cancello o una porta del garage resta aperto troppo a lungo."
        },
        "safety": {
          "title": "Rilevato un pericolo",
          "description": "Per sensori di perdite d'acqua, fumo, CO, gas, calore e sicurezza."
        },
        "deviceHealth": {
          "title": "Il dispositivo richiede attenzione",
          "description": "Per sensori con batteria scarica, manomissione, problema, non disponibili o che non rispondono da tempo."
        },
        "unavailable": {
          "title": "Sensore non disponibile",
          "description": "Notifica se i sensori selezionati restano non disponibili."
        },
        "silent": {
          "title": "Sensore silenzioso da troppo tempo",
          "description": "Notifica se i sensori selezionati non inviano dati da troppo tempo."
        },
        "custom": {
          "title": "Avviso binario personalizzato",
          "description": "Scegli manualmente il comportamento di attivazione."
        }
      },
      "steps": {
        "template": "Scegli il modello"
      },
      "fields": {
        "ruleName": "Nome della regola",
        "sensors": "Sensori",
        "targets": "Destinazioni",
        "zones": "Zone",
        "eventTypes": "Tipi di evento",
        "onlySpecificModes": "Solo in modalità specifiche",
        "notifyGroups": "Gruppi da avvisare",
        "notifySpecificDevices": "Avvisa dispositivi specifici",
        "cooldown": "Pausa tra gli avvisi",
        "cooldownSeconds": "Pausa tra gli avvisi (secondi)",
        "ruleEnabled": "Regola attiva",
        "sensor": "Sensore",
        "trigger": "Attivazione",
        "duration": "Durata (secondi)",
        "noActivityDuration": "Durata senza attività (secondi)",
        "notificationGroups": "Gruppi di notifica",
        "repeat": "Ripeti le notifiche",
        "repeatInterval": "Intervallo di ripetizione",
        "notifyOnClear": "Notifica al ritorno a riposo",
        "title": "Nome dell'avviso",
        "message": "Messaggio personalizzato",
        "messagePreview": "Anteprima del messaggio",
        "fireEvents": "Genera eventi di Home Assistant",
        "defaultGroup": "Gruppo di notifica predefinito",
        "showAcknowledged": "Mostra gli avvisi presi in carico",
        "severity": "Gravità",
        "category": "Categoria",
        "alertType": "Tipo di avviso",
        "searchSensors": "Cerca sensori...",
        "notify": "Notifica",
        "summary": "Riepilogo",
        "advancedOptions": "Opzioni avanzate",
        "notifyWhen": "Notifica quando",
        "waitBeforeNotifying": "Attendi prima di notificare",
        "activeStates": "Stati attivi",
        "clearStates": "Stati a riposo",
        "alarmStateCondition": "Solo quando l'allarme è",
        "groups": "Gruppi",
        "mobileDevices": "Dispositivi mobili",
        "customEventTargets": "Destinazioni degli eventi personalizzati",
        "sendTo": "Invia a",
        "off": "Disattivato",
        "source": "Origine",
        "schedule": "Pianificazione",
        "searchZones": "Cerca zone",
        "devices": "Dispositivi",
        "modeFilter": "Filtro per modalità",
        "searchMonitoringSensors": "Cerca sensori da monitorare",
        "unknownBinaryClass": "Classe binaria sconosciuta"
      },
      "types": {
        "specificSensors": "Sensori specifici",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Qualsiasi evento",
        "motion": "Movimento",
        "contact": "Contatto (apertura/chiusura)",
        "signal": "Segnale perso",
        "vibration": "Vibrazione",
        "smoke": "Fumo",
        "co": "CO",
        "water": "Acqua",
        "activity": "Attività"
      },
      "categories": {
        "activity": "Attività",
        "safety": "Sicurezza",
        "maintenance": "Manutenzione",
        "perimeter": "Perimetro",
        "deviceHealth": "Stato dei dispositivi",
        "custom": "Personalizzata"
      },
      "severity": {
        "info": "Info",
        "warning": "Avviso",
        "critical": "Critico",
        "emergency": "Emergenza"
      },
      "templates": {
        "activityDetected": {
          "title": "Attività rilevata",
          "description": "Da usare per attività di movimento, occupazione, vibrazione, suono o presenza."
        },
        "opened": {
          "title": "Porta/finestra aperta",
          "description": "Da usare per porte, finestre, aperture e porte del garage."
        },
        "leftOpen": {
          "title": "Lasciato aperto",
          "description": "Notifica se una porta, una finestra o un'apertura resta attiva per un po'."
        },
        "waterLeak": {
          "title": "Perdita d'acqua",
          "description": "Avviso critico per sensori di perdita o di umidità."
        },
        "smokeFire": {
          "title": "Fumo / incendio",
          "description": "Avviso di emergenza per sensori di fumo o di calore."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Avviso di emergenza per sensori di monossido di carbonio o di gas."
        },
        "tamperDetected": {
          "title": "Manomissione rilevata",
          "description": "Avviso critico per sensori di manomissione o di problema."
        },
        "batteryLow": {
          "title": "Batteria scarica",
          "description": "Avviso di manutenzione per sensori di batteria o di problema."
        },
        "sensorUnavailable": {
          "title": "Sensore non disponibile",
          "description": "Avvisa se un sensore binario di Home Assistant resta non disponibile."
        },
        "sensorSilent": {
          "title": "Sensore silenzioso da troppo tempo",
          "description": "Avvisa se un sensore gestito o un sensore binario non invia dati da troppo tempo."
        },
        "customBinary": {
          "title": "Avviso personalizzato per sensore binario di Home Assistant",
          "description": "Crea un avviso personalizzato per sensori gestiti o entità binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Il sensore si attiva",
        "staysActive": "Il sensore resta attivo per un po'",
        "becomesInactive": "Il sensore si disattiva",
        "anyChange": "Il sensore cambia stato",
        "unavailableFor": "Il sensore non è disponibile",
        "noActivityFor": "Il sensore non invia dati da un po'"
      },
      "durations": {
        "immediately": "Subito",
        "seconds30": "30 secondi",
        "minute1": "1 minuto",
        "minutes5": "5 minuti",
        "minutes10": "10 minuti",
        "minutes30": "30 minuti",
        "hour1": "1 ora",
        "hours24": "24 ore",
        "custom": "Personalizzata"
      },
      "summary": {
        "selectedSensor": "Sensore selezionato",
        "selectedSensors": "Sensori selezionati",
        "noSensorsSelected": "0 selezionati",
        "noTargetsSelected": "Nessuna destinazione selezionata",
        "oneSensor": "1 sensore",
        "sensorCount": "{{count}} sensori",
        "sensorCount_one": "{{count}} sensore",
        "targetCount": "{{count}} destinazioni",
        "targetCount_one": "{{count}} destinazione",
        "zoneCount": "{{count}} zone",
        "zoneCount_one": "{{count}} zona",
        "default": "{{sensor}} invierà una notifica a {{targets}} quando viene rilevata attività.",
        "activity": "{{sensor}} invierà una notifica a {{targets}} quando viene rilevata attività.",
        "opened": "{{sensor}} invierà una notifica a {{targets}} quando si apre.",
        "leftOpen": "{{sensor}} invierà una notifica a {{targets}} se resta aperto per {{duration}}.",
        "safety": "{{sensor}} invierà una notifica a {{targets}} quando viene rilevata una situazione di pericolo.",
        "deviceHealth": "{{sensor}} invierà una notifica a {{targets}} quando il dispositivo richiede attenzione.",
        "unavailable": "{{sensor}} invierà una notifica a {{targets}} se resta non disponibile.",
        "silent": "{{sensor}} invierà una notifica a {{targets}} se non invia dati per {{duration}}.",
        "custom": "{{sensor}} invierà una notifica a {{targets}} usando l'attivazione selezionata.",
        "binarySensorWithSeverity": "{{sensors}} sensori binari -> {{targets}} destinazioni · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} sensori gestiti -> {{targets}} destinazioni · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zone -> {{targets}} destinazioni · {{severity}}"
      },
      "conditions": {
        "always": "Sempre",
        "disarmedOnly": "Solo con allarme disinserito",
        "armedOnly": "Solo con allarme inserito",
        "selectedStates": "Stati dell'allarme selezionati"
      },
      "discovery": {
        "recommended": "Sensori consigliati di Home Assistant",
        "rubiseManaged": "Sensori gestiti da RUBISE",
        "sourceManaged": "Sensori RF Bridge / MQTT",
        "otherBinary": "Altri sensori binari di Home Assistant",
        "usesDevicesDiscovery": "Il rilevamento dei candidati riutilizza il modello di dati della vista Dispositivi.",
        "custom": "Personalizzato",
        "recommendedManaged": "Sensori gestiti consigliati",
        "recommendedBinary": "Sensori binari consigliati",
        "securityBinary": "Sensori binari di sicurezza",
        "deviceHealthBinary": "Sensori binari di stato dei dispositivi",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entità HA"
      },
      "help": {
        "numericThresholds": "Per temperatura, umidità, CO2 o altre soglie numeriche, crea prima in Home Assistant un binary_sensor a soglia o basato su template, poi aggiungilo qui.",
        "binaryOnly": "In questa versione le destinazioni di entità di Home Assistant sono limitate a binary_sensor, ma gli avvisi dei sensori binari di Home Assistant possono anche monitorare direttamente i sensori gestiti da RUBISE.",
        "canAlsoTriggerAlarm": "Questo aggiunge solo notifiche. Se un sensore gestito è usato anche nelle Zone, può comunque attivare l'allarme quando è inserito.",
        "numericSensorsUnsupported": "I sensori numerici non sono ancora supportati per gli avvisi dei sensori binari di Home Assistant.",
        "safetyBinarySensor": "Per i sensori di sicurezza conviene in genere usare la gravità Critico o Emergenza.",
        "severityBehavior": "La gravità determina il comportamento delle notifiche per le destinazioni selezionate.",
        "notificationOnly": "Gli avvisi dei sensori inviano solo notifiche ed eventi. Non attivano l'allarme.",
        "rulesIntro": "Gli avvisi dei sensori notificano le destinazioni selezionate quando sensori o zone si attivano. Funzionano anche con l'allarme disinserito e non attivano mai l'allarme.",
        "recentAlerts": "Qui compaiono le recenti attivazioni degli avvisi dei sensori. Da questa scheda non si aggiungono avvisi manualmente."
      },
      "sourceTypes": {
        "sensorRule": "Regola del sensore",
        "zoneRule": "Regola della zona",
        "binaryRule": "Regola del sensore binario",
        "managedSensors": "Sensori gestiti",
        "zones": "Zone",
        "homeAssistantBinarySensors": "Sensori binari di Home Assistant"
      },
      "schedule": {
        "always": "Sempre attiva",
        "scheduled": "Pianificata",
        "disabled": "Disattivata",
        "from": "Attiva dalle",
        "to": "Attiva fino alle",
        "timezone": "Ora di pianificazione",
        "scheduledRange": "Pianificata {{start}}-{{end}}",
        "overnightHelp": "Sono supportate le fasce notturne. Ad esempio, dalle 22:00 alle 06:00 inizia nel giorno selezionato e continua fino alla mattina successiva."
      },
      "zonePicker": {
        "title": "Seleziona zone",
        "subtitle": "Le regole di zona coprono automaticamente i sensori attualmente assegnati a ogni zona selezionata.",
        "sensorCount": "{{count}} sensori",
        "sensorCount_one": "{{count}} sensore",
        "emptyWarning": "A questa zona non è assegnato alcun sensore.",
        "emptyBadge": "Zona vuota"
      },
      "preview": {
        "willNotify": "Invierà una notifica a:"
      },
      "empty": {
        "noSensors": "Nessun sensore rilevato",
        "noRulesTitle": "Ancora nessuna regola degli avvisi dei sensori",
        "noRulesBody": "Crea avvisi per movimento, porte, perdite, fumo, batteria, manomissione o sensori non disponibili. Gli avvisi dei sensori inviano notifiche anche con l'allarme disinserito.",
        "noRules": "Nessuna regola di avviso dei sensori binari di Home Assistant configurata. Aggiungi una regola per ricevere notifiche dai sensori selezionati anche con l'allarme disinserito.",
        "noActiveAlerts": "Nessun avviso dei sensori recente.",
        "noRecentAlertsTitle": "Nessun avviso dei sensori recente.",
        "noRecentAlertsBody": "Quando una regola degli avvisi dei sensori scatta, compare qui con regola, sensore, gravità, destinazione e ora."
      },
      "status": {
        "active": "attivo",
        "critical": "critico",
        "acknowledged": "preso in carico"
      },
      "validation": {
        "ruleNameRequired": "Il nome della regola è obbligatorio",
        "selectSensor": "Seleziona almeno un sensore",
        "selectZone": "Seleziona almeno una zona",
        "selectEventType": "Seleziona almeno un tipo di evento",
        "selectTarget": "Seleziona almeno una destinazione di notifica",
        "invalidSchedule": "Correggi la fascia oraria della pianificazione.",
        "invalidCooldown": "Inserisci una pausa tra gli avvisi da 0 a 86400 secondi."
      },
      "description": "Invia notifiche dai sensori selezionati anche con l'allarme disinserito.",
      "saved": "Avviso del sensore salvato.",
      "alertSent": "Avviso di prova inviato.",
      "confirmDelete": "Eliminare questa regola di avviso del sensore?",
      "sections": {
        "managed": "Sensori gestiti",
        "binary": "Sensori binari di Home Assistant"
      },
      "sources": {
        "managed": "Sensori gestiti",
        "managedShort": "Gestiti",
        "binary": "Sensori binari di Home Assistant",
        "binaryShort": "Binari HA",
        "zone": "Zone",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Nessuna pausa"
      },
      "alertOnly": {
        "label": "Modalità solo avviso",
        "badge": "Solo avviso",
        "help": "Sposta i sensori gestiti selezionati in una zona di solo avviso che non attiva l'allarme. Possono inviare notifiche degli avvisi dei sensori ma da quella zona non attiveranno l'allarme principale.",
        "zoneName": "Sensori di solo avviso",
        "unassignWhenUnchecked": "Se la casella è deselezionata, RUBISE può rimuovere i sensori gestiti selezionati dalla zona di solo avviso e lasciarli non assegnati.",
        "confirmTitle": "Spostare i sensori in solo avviso?",
        "confirmMessage": "Alcuni sensori selezionati sono assegnati a zone dell'allarme. Spostandoli in solo avviso vengono rimossi da quelle zone.",
        "confirmMove": "Sposta in solo avviso",
        "secondaryHelp": "Usalo per i sensori che vuoi monitorare senza che attivino l'allarme."
      },
      "settings": {
        "description": "Questi valori predefiniti si usano quando le nuove regole degli avvisi dei sensori non specificano destinazioni, gravità o pausa propri. Le pianificazioni usano automaticamente l'ora di Home Assistant. Non influiscono sull'allarme principale.",
        "defaultGroupHelp": "Usato quando una nuova regola di avviso del sensore non sceglie una propria destinazione di notifica.",
        "defaultSeverity": "Gravità predefinita",
        "defaultSeverityHelp": "Usata dalle regole di avviso del sensore nuove o non specificate. La gravità determina come il motore di notifica esistente invia l'avviso.",
        "defaultCooldown": "Pausa predefinita tra gli avvisi",
        "defaultCooldownHelp": "Per quanto tempo la stessa regola e lo stesso sensore devono attendere prima di poter notificare di nuovo.",
        "scheduleTimezoneHelp": "Usato per le fasce orarie pianificate degli avvisi dei sensori, comprese quelle notturne come dalle 22:00 alle 06:00.",
        "fireEventsHelp": "Emette anche l'evento rubise_home_alarm_sensor_alert quando scatta un avviso del sensore. Serve solo per le automazioni e i log di Home Assistant; non attiva l'allarme. Le Reazioni dell'allarme collegate a una regola vengono eseguite indipendentemente da questa opzione."
      },
      "sourceDescriptions": {
        "managed": "Sensori RUBISE gestiti dal sistema di allarme. Ideale per porte, sensori di movimento, sensori RF Bridge e altri sensori di allarme configurati.",
        "zone": "Controlla ogni sensore gestito assegnato alle zone selezionate. I sensori aggiunti in seguito alla zona sono inclusi automaticamente.",
        "binary": "Sensori di sicurezza o di presenza di Home Assistant, come quelli di fumo, gas, perdite, porte, movimento, vibrazione o occupazione."
      },
      "selection": {
        "managedHelp": "Scegli uno o più sensori gestiti da RUBISE da controllare.",
        "zoneHelp": "Scegli una o più zone. La regola controlla i sensori attualmente assegnati a quelle zone.",
        "zonesHelp": "Scegli una o più zone. La regola controlla i sensori attualmente assegnati a quelle zone.",
        "binaryHelp": "Scegli uno o più sensori binari di Home Assistant da controllare.",
        "missingSaved": "Sensori salvati che richiedono attenzione",
        "missingSavedHelp": "Questo sensore salvato non è più presente nel catalogo attuale dei candidati. Deseleziona la casella per rimuovere il riferimento."
      },
      "scheduleDescriptions": {
        "always": "Questa regola può notificare in qualsiasi momento.",
        "scheduled": "Questa regola notifica solo nelle fasce orarie selezionate.",
        "disabled": "La regola è salvata ma non invierà notifiche finché non verrà riattivata."
      },
      "errors": {
        "invalid_source": "Scegli cosa deve controllare questa regola.",
        "notification_target_required": "Scegli una destinazione di notifica.",
        "unknown_notification_groups": "Uno dei gruppi di notifica selezionati non esiste più.",
        "unknown_notification_devices": "Uno dei dispositivi di notifica selezionati non esiste più.",
        "invalid_severity": "Scegli una gravità valida.",
        "invalid_sensor_alert_severity": "Scegli una gravità predefinita valida.",
        "invalid_schedule_mode": "Scegli una modalità di pianificazione valida.",
        "invalid_schedule_window": "Correggi la fascia oraria della pianificazione.",
        "scheduled_windows_required": "Aggiungi una fascia oraria della pianificazione oppure scegli Sempre attiva.",
        "invalid_schedule_time": "Usa orari di pianificazione validi nel formato HH:MM.",
        "invalid_schedule_day": "Scegli giorni di pianificazione validi.",
        "invalid_cooldown": "Inserisci una pausa tra gli avvisi da 0 a 86400 secondi.",
        "zones_required": "Seleziona almeno una zona.",
        "sensors_required": "Seleziona almeno un sensore.",
        "entities_required": "Seleziona almeno un sensore binario di Home Assistant.",
        "only_binary_sensor_supported": "Qui si possono usare solo entità binary_sensor di Home Assistant.",
        "unknown_managed_sensors": "Uno dei sensori gestiti selezionati non esiste più.",
        "rule_not_found": "Questa regola degli avvisi dei sensori non è stata trovata.",
        "duplicate_rule_id": "Esiste già una regola degli avvisi dei sensori con questo ID.",
        "no_enabled_notification_targets": "Nessuna destinazione di notifica selezionata è attualmente attiva e pronta.",
        "notification_delivery_failed": "Non è stato possibile inviare la prova a nessuna destinazione di notifica selezionata.",
        "unknown_notification_users": "Una delle persone selezionate non esiste più."
      },
      "badges": {
        "info": "Info",
        "warning": "Avviso",
        "critical": "Critico",
        "emergency": "Emergenza"
      },
      "recent": {
        "clear": "Svuota gli avvisi recenti",
        "clearConfirmTitle": "Svuotare gli avvisi recenti?",
        "clearConfirmBody": "Svuotare il feed degli avvisi recenti? Così si svuota solo il feed degli avvisi dei sensori. La cronologia dell'allarme e le regole degli avvisi non vengono eliminate.",
        "clearSuccess": "Avvisi recenti svuotati.",
        "retentionTitle": "Feed degli avvisi recenti",
        "retentionDescription": "Gli avvisi recenti sono un feed leggero delle attivazioni degli avvisi dei sensori. Aiuta a verificare quale regola è scattata di recente.",
        "retentionDays": "Conserva gli avvisi recenti per",
        "retentionDaysHelp": "Giorni di conservazione delle voci del feed degli avvisi dei sensori. Intervallo consentito: da 1 a 365.",
        "maxEntries": "Numero massimo di avvisi recenti",
        "maxEntriesHelp": "Numero massimo di voci del feed degli avvisi dei sensori da conservare. Intervallo consentito: da 10 a 1000.",
        "notAlarmHistory": "Questo feed non è la cronologia dell'allarme né il registro di controllo.",
        "invalidSettings": "Inserisci per gli avvisi recenti valori di conservazione compresi nell'intervallo consentito.",
        "timeToday": "Oggi, {{time}}",
        "timeYesterday": "Ieri, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Regole attive",
          "user_disabled": "Disattivate dall'utente",
          "needs_attention": "Richiedono attenzione / riparazione manuale",
          "temporarily_suspended": "Sospese temporaneamente per dispositivi rimossi"
        },
        "badges": {
          "needsAttention": "Richiede attenzione",
          "suspended": "Sospesa"
        },
        "openDevices": "Apri Dispositivi",
        "unknownDevice": "destinazione rimossa o disattivata",
        "blockedBy": "Bloccata dalla dipendenza da un dispositivo di notifica: {{devices}}",
        "descriptions": {
          "enabled": "Queste regole sono destinate a funzionare e non hanno blocchi dovuti a dispositivi rimossi.",
          "user_disabled": "Queste regole sono state disattivate da un amministratore e non vengono mai riattivate automaticamente.",
          "needs_attention": "Il recupero non è più sicuro o possibile. Controlla e salva una destinazione sostitutiva valida prima di attivare la regola.",
          "temporarily_suspended": "Queste regole, che dovrebbero essere attive, al momento non riescono a individuare una destinazione di notifica attiva. Ripristina e attiva un dispositivo rimosso, oppure modifica le destinazioni."
        }
      },
      "alertSentCount": "Avviso di prova accettato da {{count}} destinazioni.",
      "alertSentCount_one": "Avviso di prova accettato da {{count}} destinazione.",
      "testPartial": "Avviso di prova accettato da {{accepted}} destinazioni; {{failed}} non riuscite.",
      "testOutcomeUnknown": "La richiesta di notifica è scaduta dopo l'invio e potrebbe comunque essere stata recapitata.",
      "testNotSent": "Prova non inviata. In questo momento la regola non può inviare avvisi. Controlla che la regola e gli avvisi dei sensori siano attivi.",
      "testWouldNotFireNow": "Prova inviata. In questo momento un avviso reale non scatterebbe, a causa della pianificazione o del filtro per modalità di questa regola.",
      "cameraChannels": "Canali di rilevamento per questo avviso",
      "deviceRules": {
        "help": "Regole create da dispositivi gestiti, come un pannello di allarme ESPHome. Modificale qui o sul dispositivo.",
        "status": "Stato",
        "empty": "Ancora nessuna regola dei dispositivi. I dispositivi gestiti che creano regole di avviso proprie le elencano qui."
      },
      "reactions": {
        "runs": "Esegue: {{reactions}}"
      }
    },
    "devices": {
      "title": "Dispositivi",
      "mobileDevices": "Dispositivi mobili",
      "manualAddedDevices": "Dispositivi aggiunti manualmente",
      "customEventTargets": "Destinazioni di eventi personalizzati",
      "alarmInputs": "Ingressi di allarme - sensori binari",
      "alarmInputsTab": "Ingressi di allarme",
      "actionTargets": {
        "title": "Azioni di allarme",
        "description": "Collega luci, interruttori, pulsanti, script, scene, sirene e altre entità controllabili, così le Ricette possono reagire quando cambia lo stato dell'allarme.",
        "sections": {
          "connected": "Dispositivi di azione collegati",
          "available": "Dispositivi di azione disponibili",
          "manual": "Dispositivo di azione manuale"
        },
        "actions": {
          "addAsActionDevice": "Aggiungi come dispositivo di azione",
          "useInRecipes": "Usa nelle Ricette",
          "addManualActionDevice": "Aggiungi un dispositivo di azione manuale"
        }
      },
      "rfBridgeBinarySensors": "Sensori binari RF-Bridge",
      "manualInput": "Ingresso manuale",
      "registeredTargets": "Destinazioni registrate",
      "discoveredOutputEntities": "Entità di uscita rilevate",
      "eventEntities": "Entità evento",
      "managedDevices": "Dispositivi gestiti",
      "notes": {
        "mobileDevices": "Le destinazioni Android e iPhone vengono rilevate dai servizi notify mobile_app di Home Assistant. L'apertura di Dispositivi o di Notifiche aggiorna questo elenco. La disponibilità è solo indicativa.",
        "manualNotify": "Aggiungi servizi notify che non vengono rilevati automaticamente. Usa il nome del servizio come appare in HA, ad esempio notify.mobile_app_phone o mobile_app_phone.",
        "customEventTargets": "Le destinazioni di eventi personalizzati si possono selezionare ovunque si possa selezionare un telefono, ma l'invio genera un evento di Home Assistant invece di una notifica push.",
        "rfBridgeBinarySensors": "Questi sensori sono gestiti dall'RF Bridge e tracciati automaticamente. Usa Collega come ingresso per aggiungere un collegamento all'entità e ricevere i cambi di stato in tempo reale.",
        "manualInput": "Aggiungi qualsiasi entità HA come ingresso di allarme: utile per entità non rilevate automaticamente, sensori virtuali o integrazioni personalizzate.",
        "registeredTargets": "Queste destinazioni sono disponibili in Azioni di allarme e Pianificazioni. Aggiungi destinazioni personalizzate per le entità non rilevate automaticamente.",
        "discoveredOutputs": "Luci, interruttori e altre entità controllabili rilevati automaticamente.",
        "eventEntities": "Le entità evento scattano con azioni fisiche come la pressione di un pulsante o il suono di un campanello. Il loro stato è sempre un'ora e data; qualsiasi cambio di stato significa che è avvenuto un evento. Aggiungile come sorgente del sensore qui sotto per instradare gli eventi nella pipeline dell'allarme."
      },
      "empty": {
        "noMobileDevices": "Nessun dispositivo di notifica dell'app mobile rilevato finora.",
        "noManualDevices": "Nessun dispositivo di notifica manuale aggiunto.",
        "noCustomEventTargets": "Nessuna destinazione di notifica a eventi personalizzati aggiunta.",
        "noBinarySensors": "Nessun sensore binario compatibile trovato.",
        "noRegisteredTargets": "Ancora nessuna destinazione registrata. Registra le entità qui sotto oppure aggiungine di personalizzate.",
        "noOutputEntities": "Nessuna entità di uscita trovata.",
        "noEventEntities": "Nessuna entità evento trovata con il rilevamento.",
        "noConnectedEventSources": "Ancora nessuna sorgente di eventi collegata. Aggiungine una dall'elenco qui sotto."
      },
      "actions": {
        "bindAsInput": "Collega come ingresso",
        "scanning": "Scansione in corso...",
        "refreshMobileDevices": "Rileva le destinazioni di notifica",
        "manualNotifyDevice": "Dispositivo notify manuale",
        "customEventTarget": "Destinazione di eventi personalizzati",
        "addAlarmInput": "Aggiungi ingresso di allarme",
        "customTarget": "Destinazione personalizzata",
        "customEvent": "Evento personalizzato",
        "registerAsTarget": "Registra come destinazione",
        "addAsSensorSource": "Aggiungi come sorgente del sensore",
        "addCustomEventEntity": "Aggiungi entità evento personalizzata"
      },
      "labels": {
        "customEvent": "Evento personalizzato",
        "registered": "Registrata",
        "sensorSourceActive": "Sorgente del sensore attiva"
      },
      "intro": {
        "title": "Collega dispositivi",
        "body": "Collega le entità di Home Assistant a RUBISE Home Alarm. Dispositivi ti aiuta a rilevare e aggiungere entità; la gestione a lungo termine si fa in Sensori, Ricette e Notifiche."
      },
      "tabs": {
        "alarmSensors": "Sensori di allarme",
        "alarmActions": "Azioni di allarme",
        "eventSources": "Sorgenti di eventi",
        "notificationDevices": "Dispositivi di notifica",
        "lifecycle": "Ciclo di vita"
      },
      "alarmSensors": {
        "title": "Sensori di allarme",
        "description": "Collega i sensori binari di Home Assistant, come quelli di porte, finestre, movimento, fumo e perdite, in modo che possano attivare l'allarme.",
        "recommendedDescription": "I sensori binari esterni di Home Assistant consigliati sono di solito i candidati migliori da aggiungere come sensori di allarme.",
        "rubiseEntitiesDescription": "Questi sensori binari sono creati da RUBISE Home Alarm per essere visibili in Home Assistant. Di solito sono già collegati tramite il sistema di origine e non vanno aggiunti di nuovo come sensori di allarme.",
        "sourceManagedDescription": "Queste entità provengono da sorgenti MQTT o RF Bridge che RUBISE Home Alarm può già gestire dalle schede Sensori, Gestione MQTT o RF Bridge. Qui sono nascoste per impostazione predefinita, per evitare collegamenti duplicati.",
        "otherDescription": "Gli altri sensori binari potrebbero comunque essere utilizzabili, ma la loro classe di dispositivo non è tra i tipi comuni di sensori di allarme. Controlla lo stato dell'entità prima di aggiungerli.",
        "manualDescription": "Aggiungi come ingresso di allarme qualsiasi binary_sensor di Home Assistant che non è stato rilevato automaticamente. Usa l'ID entità esattamente come appare in Home Assistant.",
        "sections": {
          "connected": "Sensori di allarme collegati",
          "recommended": "Sensori consigliati di Home Assistant",
          "rubiseEntities": "Entità di RUBISE Home Alarm",
          "sourceManaged": "Sensori binari gestiti dalla sorgente",
          "mqttBinary": "Sensori binari MQTT",
          "rfBridgeBinary": "Sensori binari RF Bridge",
          "other": "Altri sensori binari",
          "manual": "Sensore di allarme manuale"
        },
        "empty": {
          "noConnected": "Ancora nessun sensore di allarme di Home Assistant collegato.",
          "noRecommended": "Nessun sensore binario esterno consigliato trovato.",
          "noOther": "Nessun altro sensore binario trovato."
        },
        "actions": {
          "addAsAlarmSensor": "Aggiungi come sensore di allarme",
          "manageInSensors": "Gestisci in Sensori",
          "viewInSensors": "Vedi in Sensori",
          "alreadyRepresented": "Già presente",
          "addManualAlarmSensor": "Aggiungi sensore di allarme manuale",
          "manageInMqttManager": "Gestisci in Gestione MQTT",
          "manageInRfBridge": "Gestisci in RF Bridge"
        }
      },
      "eventSources": {
        "title": "Sorgenti di eventi",
        "description": "Collega le entità evento di Home Assistant, come pulsanti, campanelli, telecomandi o azioni singole, in modo che i loro eventi possano essere convertiti in attività dei sensori di allarme.",
        "help": "Le sorgenti di eventi non si comportano come i normali sensori aperto/chiuso. Scattano quando avviene un evento, poi tornano in attesa del successivo.",
        "sections": {
          "connected": "Sorgenti di eventi collegate",
          "available": "Sorgenti di eventi disponibili",
          "manual": "Sorgente di eventi manuale"
        },
        "actions": {
          "addEventSource": "Aggiungi sorgente di eventi",
          "manageNormalization": "Gestisci la normalizzazione",
          "addManualEventSource": "Aggiungi sorgente di eventi manuale"
        },
        "lastLabel": "ultimo",
        "typesLabel": "tipi"
      },
      "notificationDevices": {
        "title": "Dispositivi di notifica",
        "description": "Gestisci le destinazioni App Companion, notifiche push del browser HTML5, entità notify, servizi legacy e uscite di eventi.",
        "help": "Rileva le destinazioni di notifica da Home Assistant, poi controllale e abilitale in RUBISE. I servizi manuali e le uscite di eventi restano disponibili per le integrazioni che non si possono rilevare.",
        "sections": {
          "mobile": "Destinazioni di notifica rilevate",
          "manual": "Servizi di notifica manuali",
          "customEvents": "Destinazioni di notifica a eventi personalizzati"
        },
        "actions": {
          "configureInNotifications": "Configura in Notifiche",
          "addManualNotifyService": "Aggiungi servizio notify manuale",
          "addCustomEventTarget": "Aggiungi destinazione di evento personalizzato",
          "removeFromRubise": "Rimuovi da RUBISE",
          "restore": "Ripristina",
          "deletePermanently": "Elimina definitivamente",
          "completeSetup": "Completa la configurazione",
          "manage": "Gestisci",
          "editEventTarget": "Modifica evento"
        },
        "lifecycle": {
          "removedTitle": "Dispositivi rimossi",
          "removedDescription": "Le destinazioni escluse restano salvate, così il rilevamento non può aggiungerle di nuovo. Sono disattivate e scollegate da ogni percorso di RUBISE.",
          "empty": "Nessun dispositivo di notifica rimosso.",
          "removedAt": "Rimosso: {{time}}",
          "stableId": "ID stabile: {{id}}",
          "notAvailable": "Non disponibile",
          "feedback": {
            "removed": "Dispositivo rimosso da RUBISE e {{count}} riferimenti attivi scollegati. I percorsi sicuri sono stati salvati per il recupero.",
            "removed_one": "Dispositivo rimosso da RUBISE e {{count}} riferimento attivo scollegato. I percorsi sicuri sono stati salvati per il recupero.",
            "restored": "Dispositivo ripristinato disattivato. {{restored}} percorsi sicuri sono stati recuperati; {{conflicts}} conflitti e {{manual}} dipendenze manuali richiedono ancora un controllo.",
            "purged": "La configurazione del dispositivo è stata eliminata definitivamente. La cronologia degli invii resta disponibile. Le regole sospese che ne dipendevano ora richiedono una riparazione manuale.",
            "restoredStillOff": "Il dispositivo è stato ripristinato ma è ancora spento, quindi per ora non riceve nulla. Accendilo quando sei pronto.",
            "turnOn": "Accendi"
          },
          "dialog": {
            "title": "Rimuovere il dispositivo di notifica da RUBISE?",
            "detach": "La destinazione verrà disattivata e scollegata da tutti i percorsi di notifica di RUBISE.",
            "discovery": "Il rilevamento ricorderà l'esclusione e non aggiungerà né attiverà di nuovo questa destinazione.",
            "homeAssistant": "L'entità, il dispositivo, il servizio o la registrazione del browser HTML5 di Home Assistant sottostanti non verranno eliminati.",
            "restore": "Potrai ripristinarla in seguito, ma tornerà disattivata e senza percorsi."
          },
          "purgeDialog": {
            "title": "Eliminare definitivamente questo dispositivo rimosso?",
            "warning": "Vengono eliminati in modo permanente la configurazione del dispositivo in RUBISE, le preferenze salvate e le personalizzazioni dei modelli di messaggio specifiche del dispositivo. Non si possono ripristinare.",
            "history": "La cronologia degli invii di notifica esistente viene conservata.",
            "homeAssistant": "L'entità, il dispositivo, il servizio o la registrazione del browser HTML5 di Home Assistant sottostanti non vengono eliminati.",
            "suppression": "Per le destinazioni rilevate da Home Assistant, RUBISE conserva solo un indicatore di soppressione nascosto, così il rilevamento non può ricreare il dispositivo."
          },
          "preview": {
            "automatic": "Modifiche ai percorsi sicure per le dipendenze",
            "manual": "Nuova approvazione manuale o stato revocato in modo permanente",
            "routeCount": "{{count}} collegamenti di percorso sicuri possono essere scollegati o ripristinati automaticamente.",
            "routeCount_one": "{{count}} collegamento di percorso sicuro può essere scollegato o ripristinato automaticamente.",
            "sensorAlerts": "{{count}} regole degli avvisi dei sensori potrebbero sospendersi o riprendere, in base alle destinazioni attive utilizzabili.",
            "sensorAlerts_one": "{{count}} regola degli avvisi dei sensori potrebbe sospendersi o riprendere, in base alle destinazioni attive utilizzabili.",
            "conflicts": "{{count}} percorsi non possono essere ripristinati automaticamente perché il loro proprietario è stato modificato o eliminato.",
            "conflicts_one": "{{count}} percorso non può essere ripristinato automaticamente perché il suo proprietario è stato modificato o eliminato."
          },
          "restoreDialog": {
            "title": "Ripristinare questo dispositivo di notifica in RUBISE?",
            "manual": "L'autorità attendibile senza PIN, l'autorità di inserimento rapido e le azioni di runtime revocate non vengono mai ripristinate automaticamente.",
            "disabled": "Il dispositivo torna disattivato. I percorsi possono essere recuperati, ma l'invio non riprende finché un amministratore non attiva il dispositivo."
          }
        },
        "html5": {
          "status": {
            "available": "Disponibile",
            "entityMissing": "Entità mancante",
            "disabled": "Disattivata",
            "unknown": "Stato sconosciuto",
            "subscriptionExpired": "Sottoscrizione scaduta",
            "replacementAvailable": "Sostituzione disponibile",
            "temporarilyUnavailable": "Temporaneamente non disponibile",
            "registrationRemoved": "Registrazione rimossa",
            "pendingReload": "Ricaricamento in corso"
          },
          "actions": {
            "sendTest": "Invia prova",
            "recheck": "Ricontrolla",
            "addTarget": "Aggiungi destinazione",
            "useReplacement": "Usa la sostituzione",
            "reload": "Ricarica l'integrazione",
            "registrationReady": "Ho registrato questo browser",
            "repair": "Ripara"
          },
          "repair": {
            "stepsTitle": "Passaggi di recupero",
            "manualPath": "Percorso manuale: {{path}}.",
            "chooseReplacement": "Scegli una sostituzione",
            "title": "Ripara la destinazione push del browser",
            "endpoint": "Endpoint HTML5 appena rilevato",
            "stepRegister": "Consenti le notifiche e registra di nuovo il push del browser HTML5.",
            "stepOpen": "Apri Home Assistant nel browser che deve ricevere le notifiche.",
            "stepRecheck": "Torna qui e seleziona Ricontrolla. Se compare un nuovo endpoint, sostituisci qui sotto l'endpoint salvato.",
            "preserveReferences": "La sostituzione cambia solo l'endpoint di Home Assistant. L'ID stabile della destinazione RUBISE e tutti i riferimenti esistenti vengono mantenuti."
          },
          "candidates": {
            "available": "Disponibili da aggiungere",
            "title": "Nuove registrazioni del browser",
            "description": "Questi endpoint HTML5 sono visibili in Home Assistant ma non sono configurati in RUBISE. Controlla il nome del browser prima di aggiungerne uno; RUBISE non deduce mai il proprietario dal nome."
          },
          "lastFailure": "Ultimo errore di invio: {{time}}",
          "feedback": {
            "rechecked": "Stato di esecuzione ricontrollato.",
            "reloaded": "HTML5 Push Notifications ricaricato e stato di esecuzione ricontrollato.",
            "reloadUnavailable": "Il ricaricamento automatico non era disponibile. Apri {{path}}, ricaricalo, poi ricontrolla.",
            "testAccepted": "Home Assistant ha accettato la richiesta di prova. Questo non dimostra che il browser l'abbia mostrata.",
            "testConfirmed": "Il browser ha confermato la ricezione della notifica di prova.",
            "testUnconfirmed": "Il provider push di Home Assistant ha accettato la prova, ma RUBISE non ha ricevuto la conferma del browser entro 3 secondi. Controlla i permessi di notifica del browser e del sistema operativo, i dati del sito e il service worker, e la gestione di HTTPS e WebSocket del reverse proxy.",
            "registrationReady": "Registrazione del browser annotata. Ricarica HTML5 Push Notifications, poi ricontrolla per trovare il nuovo endpoint.",
            "replaced": "Sostituzione salvata. I gruppi, le regole e i modelli esistenti fanno ancora riferimento alla stessa destinazione RUBISE."
          },
          "reason": {
            "available": "Home Assistant espone attualmente questa destinazione push del browser.",
            "entityMissing": "L'entità di notifica di Home Assistant salvata non è al momento caricata.",
            "registrationRemoved": "La registrazione precedente del browser non è più presente in Home Assistant.",
            "disabled": "Questa entità di notifica è disattivata nel registro delle entità di Home Assistant.",
            "unknown": "RUBISE non è riuscito a determinare lo stato di salute attuale di questa destinazione.",
            "pendingReload": "RUBISE ha chiesto a Home Assistant di ricaricare HTML5 Push Notifications e attende la riconciliazione.",
            "temporarilyUnavailable": "La destinazione salvata è temporaneamente non disponibile. La sua configurazione e i suoi riferimenti sono conservati.",
            "replacementAvailable": "È disponibile una nuova registrazione del browser non configurata. Controllala prima di sostituire l'endpoint salvato.",
            "subscriptionExpired": "La sottoscrizione del browser ha rifiutato un invio perché scaduta. Registra di nuovo il push del browser, poi sostituisci questa destinazione con il nuovo endpoint."
          },
          "manualPath": "Impostazioni > Dispositivi e servizi > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personale",
            "notification_only": "Solo notifiche",
            "shared_alarm_interface": "Pannello di allarme"
          },
          "configured": "configurate",
          "notConfigured": "non configurate",
          "summary": "{{profile}} · azioni protette: {{status}}",
          "configure": "Configura in Gestione credenziali"
        },
        "setup": {
          "assignedUser": "Utente RUBISE assegnato",
          "usageProfile": "Profilo di utilizzo del dispositivo",
          "pinFallback": "Consenti il ripiego sul PIN RUBISE",
          "testSeverity": "Gravità della prova",
          "sendTest": "Invia prova",
          "browserPush": "Push del browser",
          "unassigned": "Non assegnato",
          "total": "Destinazioni totali",
          "delivery": "Ricevi gli avvisi RUBISE su questo dispositivo",
          "companionDevices": "Dispositivi App Companion",
          "testTitle": "Prova la destinazione di notifica",
          "otherServices": "Altri servizi di notifica",
          "companionSecurity": "Sicurezza del Companion personale",
          "secureApproval": "Consenti l'approvazione sicura del dispositivo",
          "title": "Configura la destinazione di notifica",
          "noBrowserPush": "Nessuna destinazione push del browser configurata.",
          "deliveryHelp": "Se attivo, RUBISE invia a questo dispositivo i messaggi dell'allarme e del sistema. Disattivandolo si mettono in pausa gli avvisi senza eliminare la configurazione.",
          "securityHelp": "L'approvazione delle azioni protette è sensibile per la sicurezza e viene salvata subito tramite Gestione credenziali, con i controlli di amministratore e del Blocco della configurazione.",
          "effectiveMode": "Modalità effettiva",
          "addTarget": "Aggiungi destinazione",
          "transport": "Trasporto",
          "useDeviceDefault": "Predefinito del dispositivo",
          "readiness": "Idoneità della configurazione",
          "overrideApplied": "Volume forzato applicato",
          "receipt": "Stato di ricezione",
          "testConfirmed": "La destinazione ha confermato la ricezione della notifica di prova.",
          "testAccepted": "Home Assistant ha accettato la prova. Controlla la destinazione per verificare che sia stata mostrata.",
          "testKind": "Tipo di prova",
          "testActionable": "Pulsanti di azione",
          "testPlain": "Notifica semplice",
          "testPlainHelp": "Prova l'invio di base senza pulsanti di azione.",
          "testActionableHelp": "Invia un innocuo pulsante Apri RUBISE. Non inserisce, non disinserisce, non prende in carico e non chiude nulla.",
          "testUnconfirmed": "Home Assistant ha completato la richiesta di invio, ma RUBISE non ha ricevuto la conferma dal dispositivo. Controlla la registrazione delle notifiche dell'App Companion, i permessi e la diagnostica push.",
          "essentials": "Elementi essenziali",
          "appRegistration": "Registrazione dell'app",
          "appRegistrationHelp": "Scegli la registrazione in attesa della RUBISE App mostrata sul telefono che stai configurando.",
          "selectAppRegistration": "Scegli una registrazione dell'app",
          "appRegistrationRequired": "Scegli la registrazione in attesa della RUBISE App per questa destinazione di notifica.",
          "saveAndVerify": "Salva e verifica",
          "appTitle": "Configura la RUBISE App",
          "savingAndVerifying": "Salvataggio e verifica in corso…",
          "advancedSecurity": "Criterio delle azioni protette",
          "readinessNotChecked": "Salva e verifica per controllare questo dispositivo.",
          "saveFailed": "Non è stato possibile salvare la configurazione dell'App Companion.",
          "verifiedReady": "La configurazione è stata salvata e questo dispositivo è pronto.",
          "advanced": "Impostazioni avanzate di notifica e sicurezza",
          "verifiedAttention": "La configurazione è stata salvata, ma uno o più controlli di idoneità richiedono attenzione.",
          "userRequired": "Scegli un utente RUBISE assegnato per i profili di interfaccia dell'allarme Personale o Condiviso.",
          "deliveryReadinessHelp": "La verifica controlla l'invio e i requisiti del profilo di utilizzo selezionato.",
          "readinessHelp": "Ogni controllo deve riuscire prima che questo dispositivo personale possa approvare in sicurezza le azioni protette dell'allarme.",
          "savedVerificationFailed": "La configurazione è stata salvata, ma non è stato possibile controllare l'idoneità. Controlla la connessione e riprova la verifica.",
          "partialSave": "La sicurezza del Companion è stata salvata, ma le impostazioni di notifica no. Lo stato di sicurezza salvato è stato aggiornato; controlla l'errore e salva di nuovo.",
          "reviewStep": "Riepilogo",
          "previous": "Indietro",
          "next": "Avanti",
          "identityStep": "Identità",
          "alertsStep": "Avvisi e sicurezza",
          "progressLabel": "Avanzamento configurazione",
          "staleConflict": "Questa configurazione è cambiata altrove mentre la modificavi. La tua bozza è stata conservata. Controlla questi campi prima di salvare di nuovo: {{fields}}"
        },
        "status": {
          "ready": "Pronto",
          "setupRequired": "Configurazione necessaria",
          "needsAttention": "Richiede attenzione"
        },
        "summary": {
          "user": "Utente: {{user}}",
          "profile": "Profilo: {{profile}}",
          "delivery": "Invio: {{status}}",
          "secureActions": "Azioni protette: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registrazioni dell'app",
          "description": "Gestisci le installazioni della RUBISE App che si sono collegate a questa istanza di Home Assistant. L'autorità della registrazione è separata dall'invio alle destinazioni di notifica.",
          "status": {
            "pending": "In attesa di configurazione",
            "active": "Attiva",
            "signed_out": "Disconnessa",
            "disabled": "Disattivata",
            "revoked": "Revocata"
          },
          "select": "Seleziona {{name}}",
          "reportedName": "Nome del dispositivo segnalato: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Ultimo accesso: {{time}}",
          "stableId": "ID registrazione: {{id}}",
          "assignedUser": "Utente assegnato: {{user}}",
          "linkedTarget": "Destinazione di notifica: {{target}}",
          "notLinked": "Non collegata",
          "revokedAt": "Revocata: {{time}}",
          "manageTarget": "Gestisci destinazione",
          "rename": "Rinomina",
          "enable": "Riattiva",
          "disable": "Disattiva",
          "revoke": "Revoca",
          "selected": "{{count}} registrazioni in attesa selezionate",
          "selected_one": "{{count}} registrazione in attesa selezionata",
          "revokeSelected": "Revoca la selezione",
          "empty": "Nessuna registrazione della RUBISE App si è ancora collegata.",
          "revokedTitle": "Avanzate · Cronologia delle registrazioni",
          "revokedDescription": "I record revocati sono nascosti dall'elenco principale dei dispositivi e vengono eliminati automaticamente dopo il periodo di conservazione impostato.",
          "noRevoked": "Nessuna registrazione è stata revocata.",
          "feedback": {
            "set_alias": "Nome della registrazione salvato.",
            "disable": "{{count}} registrazioni disattivate.",
            "disable_one": "{{count}} registrazione disattivata.",
            "enable": "{{count}} registrazioni riattivate.",
            "enable_one": "{{count}} registrazione riattivata.",
            "revoke": "{{count}} registrazioni revocate e scollegate da RUBISE.",
            "revoke_one": "{{count}} registrazione revocata e scollegata da RUBISE.",
            "reject_takeover": "Richiesta di modifica dell'account rifiutata.",
            "approve_takeover": "Modifica dell'account approvata. Il dispositivo deve completare di nuovo la configurazione.",
            "deny_role_request": "Richiesta di ruolo rifiutata. Il ruolo approvato esistente resta invariato.",
            "approve_targetless_panel": "Pannello di allarme approvato. L'invio delle notifiche resta non collegato.",
            "sos_button_on": "Pulsante SOS attivato per questo telefono.",
            "sos_button_off": "Pulsante SOS disattivato per questo telefono."
          },
          "manageFailed": "Non è stato possibile salvare la modifica della registrazione dell'app.",
          "noTarget": "RUBISE non ha ancora potuto creare una destinazione di configurazione per questa registrazione dell'app. Tieni l'app collegata, poi riprova a toccare Completa la configurazione.",
          "renameTitle": "Rinomina la registrazione dell'app",
          "selectTargetTitle": "Scegli la destinazione di notifica",
          "revokeTitle": "Revocare {{count}} registrazioni dell'app?",
          "revokeTitle_one": "Revocare {{count}} registrazione dell'app?",
          "alias": "Alias dell'amministratore",
          "aliasHelp": "Questo nome è memorizzato solo in RUBISE e non viene sovrascritto quando l'app si ricollega. Lascia vuoto per usare il nome segnalato dal dispositivo.",
          "selectTargetHelp": "Scegli la destinazione di notifica di Home Assistant per {{name}}.",
          "notificationTarget": "Destinazione di notifica",
          "revokeWarning": "La revoca è definitiva. L'accesso a RUBISE, le chiavi registrate, le assegnazioni e le approvazioni sicure in sospeso delle registrazioni selezionate verranno rimossi.",
          "haRegistrationRemains": "RUBISE rimuove da Home Assistant anche il dispositivo di questo telefono e i suoi sensori. I dispositivi Home Assistant Companion non sono interessati.",
          "confirmRevoke": "Revoca la registrazione",
          "ready": "Pronto",
          "setupRequired": "Configurazione necessaria",
          "offline": "Offline",
          "needsAttention": "Richiede attenzione",
          "advancedDiagnostics": "Diagnostica avanzata",
          "saveRetention": "Salva le impostazioni di conservazione",
          "haCleanup": "Pulisci i dispositivi app in Home Assistant",
          "haCleanupHelp": "Rimuove i dispositivi e i sensori che accessi vecchi o sostituiti della RUBISE App hanno lasciato in Home Assistant. I dispositivi Home Assistant Companion non vengono mai toccati.",
          "haCleanupConfirm": "Rimuovere da Home Assistant {count} dispositivi della RUBISE App obsoleti? {names}",
          "haCleanupNone": "Nessun dispositivo della RUBISE App obsoleto in Home Assistant.",
          "haCleanupDone": "Rimossi da Home Assistant {count} dispositivi della RUBISE App obsoleti.",
          "signedOut": "Disconnessa",
          "revocationReason": "Motivo: {{reason}}",
          "rejectTakeover": "Rifiuta la richiesta",
          "historyPage": "Pagina {{page}} di {{pages}}",
          "notificationReady": "Avvisi RUBISE pronti",
          "registrationHistory": "Cronologia delle registrazioni",
          "notificationPaused": "Avvisi RUBISE in pausa",
          "approveTakeover": "Approva la modifica dell'account",
          "rejectTakeoverTitle": "Rifiutare questa modifica dell'account?",
          "lastTrustedActivity": "Ultima attività attendibile: {{time}}",
          "approveTakeoverTitle": "Approvare questa modifica dell'account?",
          "revokedRetention": "Conservazione dei record revocati (giorni)",
          "inactiveExpiry": "Scadenza delle registrazioni inattive (giorni)",
          "rejectTakeoverWarning": "L'account richiedente non riceverà alcuna autorità. La registrazione e l'assegnazione attuali restano invariate.",
          "retentionConfirm": "{{count}} registrazioni hanno già superato {{days}} giorni di inattività e verranno revocate subito. Applicare questa scadenza più breve?",
          "retentionConfirm_one": "{{count}} registrazione ha già superato {{days}} giorni di inattività e verrà revocata subito. Applicare questa scadenza più breve?",
          "retentionHelp": "I dispositivi in attesa, attivi e disconnessi vengono revocati dopo 1–365 giorni di inattività. I dispositivi disattivati sono esclusi. I dettagli revocati vengono conservati per 7–365 giorni.",
          "approveTakeoverWarning": "L'assegnazione precedente e ogni chiave operativa del dispositivo verranno rimosse. Il nuovo account di Home Assistant deve completare la configurazione prima di ricevere qualsiasi autorità in RUBISE.",
          "orphanedTransport": "Non è stato possibile eliminare automaticamente il vecchio trasporto mobile_app di Home Assistant, ora sostituito. Non ha alcuna autorità in RUBISE; durante la manutenzione rimuovi la vecchia voce di dispositivo di Home Assistant.",
          "takeoverPending": "Il {{time}} questo dispositivo ha verificato una riconnessione da parte di un altro utente di Home Assistant. Nessuna autorità è stata trasferita. Controlla l'account e revoca questa registrazione se la modifica non era prevista.",
          "denyRoleRequest": "Rifiuta la richiesta di ruolo",
          "effectiveRole": "Ruolo approvato: {{role}}",
          "approveWithoutNotifications": "Approva senza notifiche",
          "roleRequestPending": "Ruolo richiesto: {{role}}. I comandi dell'allarme restano sospesi finché questa richiesta non viene risolta nella configurazione del dispositivo.",
          "denyRoleConfirm": "Rifiutare la richiesta per {{role}}? Il ruolo approvato attuale e la registrazione del dispositivo verranno mantenuti.",
          "disabled": "Disattivata",
          "manageRegistration": "Gestisci registrazione",
          "sosButton": {
            "title": "Pulsante SOS",
            "confirm": "Questo telefono mostrerà un pulsante SOS. Tenendolo premuto si lancia un'emergenza. Non serve il PIN.",
            "limit": "In questa versione solo per i telefoni personali.",
            "hiddenUntilOn": "Finché il SOS non è attivato, il pulsante resta nascosto."
          },
          "notifyNameConflict": "Questa registrazione RUBISE e un'altra app sullo stesso telefono, di solito Home Assistant Companion, condividono il nome notify di Home Assistant {{service}}. Le automazioni che lo usano potrebbero raggiungere l'app sbagliata. Revoca questa registrazione se la RUBISE App non è più installata, oppure apri la RUBISE App perché si registri con un nome proprio.",
          "replacedTargetOff": "Questo telefono aveva preso il posto di {{name}} per le notifiche, che continua a non ricevere alcun avviso.",
          "bringBackReplaced": "Ripristina {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Il dispositivo è attivo",
            "help": "Ripristina questo dispositivo se è stato rimosso da RUBISE."
          },
          "target_available": {
            "label": "Home Assistant può raggiungere l'app",
            "help": "Apri l'app e controlla la registrazione delle notifiche di Home Assistant e i permessi."
          },
          "user_assigned": {
            "label": "È assegnato un utente RUBISE",
            "help": "Scegli la persona che possiede o usa questo dispositivo."
          },
          "personal_profile": {
            "label": "È selezionato il profilo Personale",
            "help": "L'approvazione sicura del dispositivo richiede il profilo Personale."
          },
          "target_enabled": {
            "label": "Gli avvisi RUBISE sono abilitati",
            "help": "Attiva Ricevi gli avvisi RUBISE su questo dispositivo, poi salva di nuovo."
          },
          "secure_action_enabled": {
            "label": "L'approvazione sicura del dispositivo è attiva",
            "help": "Attiva l'approvazione sicura del dispositivo per le azioni protette dell'allarme."
          },
          "capability_supported": {
            "label": "Le azioni autenticate sono supportate",
            "help": "Aggiorna o registra di nuovo la RUBISE App, così Home Assistant segnala il supporto alle azioni autenticate."
          },
          "restore_reconciled": {
            "label": "Lo stato di sicurezza ripristinato è riconciliato",
            "help": "Controlla e salva l'assegnazione del dispositivo dopo aver ripristinato un backup."
          },
          "user_access": {
            "label": "L'utente assegnato ha attualmente accesso",
            "help": "Controlla la pianificazione degli accessi e i permessi dell'utente."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Porta / cancello",
          "description": "Segnala se una porta, un cancello o un sensore di contatto simile è aperto o chiuso. Di solito attiva l'allarme quando si apre."
        },
        "window": {
          "label": "Finestra",
          "description": "Segnala se il sensore di contatto di una finestra è aperto o chiuso. Di solito attiva l'allarme quando si apre."
        },
        "opening": {
          "label": "Apertura",
          "description": "Segnala se una porta, una finestra, un lucernario o un'apertura simile è aperta o chiusa."
        },
        "motion": {
          "label": "Movimento",
          "description": "Segnala un movimento. Di solito attiva l'allarme quando il movimento diventa attivo."
        },
        "occupancy": {
          "label": "Occupazione",
          "description": "Segnala presenza o occupazione. Di solito attiva l'allarme quando la presenza diventa attiva."
        },
        "vibration": {
          "label": "Vibrazione",
          "description": "Segnala scosse, manomissioni, urti o movimenti su un oggetto protetto."
        },
        "smoke": {
          "label": "Fumo",
          "description": "Segnala il rilevamento di fumo. Di solito usato per avvisi di sicurezza e notifiche urgenti."
        },
        "moisture": {
          "label": "Umidità / perdita d'acqua",
          "description": "Segnala il rilevamento di acqua o umidità. Di solito usato per avvisi di sicurezza o reazioni di automazione."
        },
        "gas": {
          "label": "Gas",
          "description": "Segnala il rilevamento di gas pericolosi. Di solito usato per avvisi di sicurezza e notifiche urgenti."
        },
        "carbonMonoxide": {
          "label": "Monossido di carbonio",
          "description": "Segnala il rilevamento di monossido di carbonio. Di solito usato per avvisi di sicurezza e notifiche urgenti."
        },
        "tamper": {
          "label": "Manomissione",
          "description": "Segnala che un sensore o un dispositivo potrebbe essere stato aperto, spostato o manomesso."
        },
        "battery": {
          "label": "Batteria",
          "description": "Segnala una batteria scarica. Di solito utile per le notifiche di manutenzione, non come attivatore di un allarme di intrusione."
        },
        "unknown": {
          "label": "Sconosciuta",
          "description": "L'entità non espone una classe di dispositivo riconosciuta. Puoi comunque aggiungerla manualmente, ma verifica quale stato deve essere considerato attivo."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Luce",
          "description": "Si può accendere e spegnere e può supportare luminosità, colore o effetti."
        },
        "switch": {
          "label": "Interruttore",
          "description": "Semplice dispositivo acceso/spento, come il relè di una sirena, una presa o un interruttore di alimentazione."
        },
        "button": {
          "label": "Pulsante",
          "description": "Azione momentanea come riavvio, impulso, prova o attivazione. I pulsanti non restano accesi o spenti."
        },
        "script": {
          "label": "Script",
          "description": "Esegue uno script di Home Assistant. Utile per reazioni complesse dell'allarme."
        },
        "scene": {
          "label": "Scena",
          "description": "Attiva una scena salvata di Home Assistant."
        },
        "siren": {
          "label": "Sirena",
          "description": "Controlla un'entità sirena, se disponibile. Utile per le reazioni avviate quando scatta l'allarme."
        },
        "select": {
          "label": "Selezione",
          "description": "Entità controllabile avanzata con opzioni selezionabili. Usala solo se conosci il comportamento del dispositivo."
        },
        "number": {
          "label": "Numero",
          "description": "Entità controllabile avanzata con valori numerici. Usala solo se conosci il comportamento del dispositivo."
        }
      },
      "badges": {
        "connected": "Collegato",
        "available": "Disponibile",
        "unavailable": "Non disponibile",
        "unknown": "Sconosciuto",
        "rubiseEntity": "Entità RUBISE",
        "sourceManaged": "Gestito dalla sorgente",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge integrato",
        "externalRfBridge": "RF Bridge esterno",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Sensori binari RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Sensori binari esposti dall'RF Bridge integrato. Vengono mostrati solo se l'esposizione dei sensori binari RF Bridge è attivata."
      },
      "sourceManaged": {
        "title": "Sensori binari gestiti dalla sorgente",
        "description": "Queste entità sono generate o gestite da sorgenti di RUBISE Home Alarm come MQTT o RF Bridge. Qui sono nascoste per impostazione predefinita, per evitare collegamenti duplicati.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge esterno",
          "haEntity": "Entità HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Sconosciuto"
        },
        "actions": {
          "manageMqtt": "Gestisci in Gestione MQTT",
          "manageRfBridge": "Gestisci in RF Bridge",
          "manageSensors": "Gestisci in Sensori",
          "internalSource": "Sorgente interna",
          "unknownSource": "Sorgente sconosciuta"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Eliminare definitivamente da RUBISE questa entità rimossa?",
        "homeAssistantUnchanged": "L'entità o il dispositivo di Home Assistant sottostante non viene eliminato.",
        "purgedFeedback": "L'entità rimossa è stata eliminata definitivamente dall'archivio di RUBISE. Potrebbe essere rilevata di nuovo se esiste ancora in Home Assistant.",
        "excludeWarning": "Rimuovere questa entità da RUBISE? I suoi collegamenti attivi in RUBISE verranno scollegati e resterà disponibile in Dispositivi rimossi per il ripristino.",
        "purgeWarning": "Questa azione elimina l'esclusione salvata e non si può annullare. Se l'entità esiste ancora in Home Assistant, il rilevamento potrebbe riproporla come nuova candidata.",
        "excludedFeedback": "L'entità è stata rimossa da RUBISE. {{count}} collegamenti attivi sono stati scollegati.",
        "excludedFeedback_one": "L'entità è stata rimossa da RUBISE. {{count}} collegamento attivo è stato scollegato.",
        "restoredFeedback": "L'entità è stata ripristinata nel rilevamento. Controllala e riattivala prima che possa attivare i percorsi dell'allarme."
      },
      "lifecycle": {
        "sosUse": "Sorgenti di attivazione SOS che usano questo sensore: {{count}}. Non possono avviare un SOS mentre è rimosso, e la rimozione definitiva le elimina.",
        "recoveryUnavailable": "Le impostazioni salvate di questo elemento mancano, quindi non può essere ripristinato. Scegli “{{purge}}”, poi “{{forget}}” in “{{suppressed}}” e aggiungilo di nuovo.",
        "views": {
          "active": "Attivi",
          "suppressed": "Soppressi",
          "needs_attention": "Richiedono attenzione",
          "excluded": "Esclusi"
        },
        "types": {
          "action_target": "Azione di allarme",
          "notification_target": "Destinazione di notifica",
          "alarm_sensor": "Sensore di allarme",
          "event_source": "Sorgente di eventi",
          "credential_reader": "Lettore di credenziali"
        },
        "actions": {
          "enable": "Attiva",
          "disable": "Disattiva",
          "restore": "Ripristina",
          "forget": "Dimentica",
          "exclude": "Escludi",
          "purge": "Rimuovi"
        },
        "selectResource": "Seleziona {{name}}",
        "selected": "{{count}} selezionati",
        "selected_one": "{{count}} selezionato",
        "viewsLabel": "Viste del ciclo di vita",
        "title": "Centro del ciclo di vita",
        "previewTitle": "Controlla le modifiche al ciclo di vita",
        "empty": "Nessuna risorsa corrisponde a questa vista del ciclo di vita.",
        "confirm": {
          "enable": "L'uso in esecuzione riprende. Le dipendenze invariate riprendono solo quando ogni risorsa richiesta è attiva e abilitata.",
          "disable": "L'uso in esecuzione si interrompe, ma le dipendenze salvate restano collegate.",
          "forget": "La traccia di soppressione viene eliminata in modo permanente. Il rilevamento potrebbe riproporre questa risorsa.",
          "restore": "La risorsa viene ripristinata disattivata. Le regole che ne dipendono restano sospese finché non premi Attiva. Le relazioni sicure invariate vengono ripristinate subito; l'autorizzazione di sicurezza richiede comunque l'approvazione manuale.",
          "purge": "La configurazione e i dati di recupero vengono rimossi in modo permanente. Resta una traccia minima, così il rilevamento non può ricreare la risorsa.",
          "exclude": "La risorsa verrà disattivata, scollegata dall'uso in tempo reale e soppressa dal rilevamento. Le relazioni sicure vengono conservate per un ripristino con controllo dei conflitti."
        },
        "previewDescription": "Controlla l'azione {{action}} per {{count}} risorse. Il gruppo di modifiche riesce per intero oppure non viene salvata alcuna modifica.",
        "previewDescription_one": "Controlla l'azione {{action}} per {{count}} risorsa. Il gruppo di modifiche riesce per intero oppure non viene salvata alcuna modifica.",
        "description": "Gestisci in un unico posto le risorse RUBISE generali. Le risorse di Gestione ESPHome e di RF Bridge restano nei rispettivi pannelli.",
        "providers": {
          "manual": "Manuale",
          "home_assistant": "Home Assistant",
          "companion_app": "App Companion",
          "mobile_app": "App mobile",
          "ha_entity": "Entità di Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag di Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Telecamera"
        },
        "availability": {
          "unknown": "Stato sconosciuto",
          "runtime": "In esecuzione",
          "available": "Disponibile",
          "unavailable": "Non disponibile"
        }
      },
      "dialogs": {
        "activeStates": "Stati attivi (separati da virgola)",
        "activeStatesHelp": "Predefinito: on",
        "addAlarmInput": "Aggiungi ingresso di allarme",
        "addCustomEvent": "Aggiungi evento personalizzato",
        "addCustomTarget": "Aggiungi destinazione",
        "addEvent": "Aggiungi evento",
        "addSensorSource": "Aggiungi come sorgente del sensore",
        "addTarget": "Aggiungi destinazione",
        "bind": "Collega",
        "bindHeading": "Collega — {{name}}",
        "createNewSensor": "Crea nuovo sensore",
        "customEventIntro": "Gli eventi personalizzati compaiono nel generatore di azioni delle Ricette e vengono generati sul bus eventi di Home Assistant. Usali quando vuoi attivare le tue automazioni invece di controllare direttamente i dispositivi.",
        "customEventNameHelp": "Etichetta leggibile mostrata nel selettore delle azioni delle Ricette",
        "customEventTypeHelp": "La stringa del tipo di evento di Home Assistant da generare",
        "customEventTypes": "Tipi personalizzati (separati da virgola, facoltativo)",
        "customTargetEntityHelp": "L'ID completo dell'entità di Home Assistant del dispositivo",
        "customTargetNameHelp": "Per impostazione predefinita è il nome descrittivo dell'entità o il suo ID",
        "displayNameHelp": "Per impostazione predefinita è una versione leggibile del nome del servizio",
        "displayNameOptional": "Nome visualizzato (facoltativo)",
        "displayNamePickerHelp": "Mostrato nei selettori delle destinazioni di notifica",
        "enableTargetNow": "Attiva subito come destinazione di notifica",
        "entityFound": "Trovata: {{name}} — stato: {{state}}",
        "entityFoundName": "Trovata: {{name}}",
        "entityId": "ID entità",
        "entityIdHelp": "ID completo dell'entità di Home Assistant da usare come attivatore di un ingresso di allarme",
        "entityLabel": "Entità",
        "entityNotFound": "Non trovata in Home Assistant — verrà comunque salvata.",
        "eventType": "Tipo di evento",
        "eventTypeHelp": "Il tipo di evento di Home Assistant da generare quando questa destinazione riceve una notifica",
        "eventTypesFilter": "Filtro dei tipi di evento (facoltativo: se non ne selezioni nessuno, li attivano tutti)",
        "label": "Etichetta",
        "linkExistingSensor": "Collega a un sensore esistente",
        "missingEventType": "tipo di evento mancante",
        "notifyEntityHelp": "Seleziona o inserisci un'entità notify di Home Assistant. Le destinazioni Browser Push usano i callback HTML5 quando disponibili.",
        "notifyService": "Servizio notify",
        "notifyServiceHelp": "Usa il nome del servizio notify di Home Assistant. Il prefisso notify. è facoltativo.",
        "outputModes": {
          "notificationMirror": "Replica ogni notifica corrispondente",
          "routedTarget": "Instradata"
        },
        "payloadPresets": {
          "compact": "Compatto",
          "custom_fields": "Campi personalizzati",
          "custom_payload": "Payload personalizzato",
          "full_safe": "Completo e sicuro",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Messaggio semplice",
          "customData": "Dati personalizzati",
          "mobileApp": "Compatibilità App mobile",
          "titleMessage": "Titolo + messaggio"
        },
        "selectSensor": "Seleziona sensore",
        "sensorIdExtHelp": "Deve terminare con _ext per i sensori collegati a un'entità",
        "sensorIdPatternHelp": "Deve corrispondere a [a-z0-9_]+; si consiglia di terminare con _ext",
        "staticEventData": "JSON dei dati statici dell'evento",
        "staticEventDataHelp": "Oggetto facoltativo unito all'evento di Home Assistant generato. Esempio: {\"route\":\"security\"}",
        "targetExists": "Questa destinazione esiste già. Salvando verranno aggiornati il nome e lo stato di attivazione.",
        "targetSensor": "Sensore di destinazione"
      },
      "errors": {
        "eventTypeFormat": "Il tipo di evento può contenere solo lettere, numeri e trattini bassi",
        "alreadyRegistered": "Questa destinazione è già registrata",
        "bindingFailed": "Collegamento del sensore non riuscito",
        "entityIdRequired": "L'ID entità è obbligatorio",
        "eventTypeRequired": "Il tipo di evento è obbligatorio",
        "lifecycleFailed": "Modifica del ciclo di vita del dispositivo di notifica non riuscita",
        "notifyEntityRequired": "L'entità notify è obbligatoria",
        "notifyServiceRequired": "Il servizio notify è obbligatorio",
        "selectExistingSensor": "Seleziona un sensore esistente",
        "sensorIdExists": "L'ID del sensore esiste già",
        "sensorIdFormat": "L'ID del sensore deve corrispondere a [a-z0-9_]+",
        "sensorIdRequired": "L'ID del sensore è obbligatorio",
        "sensorNameRequired": "Il nome del sensore è obbligatorio",
        "sensorNotFound": "Sensore non trovato"
      }
    },
    "recipes": {
      "title": "Ricette",
      "alarmReactions": "Reazioni dell'allarme",
      "inputAdapters": "Adattatori di ingresso",
      "vacationSchedules": "Pianificazioni vacanza",
      "addAlarmAction": "Aggiungi azione di allarme",
      "editAlarmAction": "Modifica azione di allarme",
      "addSchedule": "Aggiungi pianificazione",
      "editSchedule": "Modifica pianificazione",
      "noAlarmActions": "Nessuna azione di allarme configurata.",
      "noSchedules": "Nessuna pianificazione configurata.",
      "noActions": "Nessuna azione",
      "test": "Prova",
      "testing": "Prova in corso...",
      "fired": "Eseguita!",
      "vacation": {
        "title": "Pianificazioni vacanza",
        "haTime": "Ora di HA",
        "schedulerStatus": "Pianificatore",
        "schedulerActive": "attivo",
        "schedulerDisabled": "disattivato",
        "registeredSchedules": "pianificazioni registrate",
        "invalidSchedulesWarning": "{{count}} pianificazioni non valide non sono registrate.",
        "invalidSchedulesWarning_one": "{{count}} pianificazione non valida non è registrata.",
        "addSchedule": "Aggiungi pianificazione vacanza",
        "editSchedule": "Modifica pianificazione",
        "empty": {
          "title": "Ancora nessuna pianificazione vacanza.",
          "description": "Crea una semplice pianificazione per accendere luci o interruttori mentre sei fuori casa."
        },
        "name": "Nome della pianificazione",
        "enabled": "Attiva",
        "manualOn": "Attivazione manuale",
        "manualOnHelp": "Modalità vacanza manuale per questa pianificazione. Non disattiva l'esecuzione pianificata.",
        "days": "Giorni",
        "everyDay": "Ogni giorno",
        "startTime": "Ora di inizio",
        "endTime": "Ora di fine",
        "startAction": "Azione di inizio",
        "endActionHelp": "Le azioni di fine vengono eseguite solo se la pianificazione ha un'azione di fine esplicita.",
        "test": "Prova",
        "nextRun": "Prossima",
        "nextRunNone": "Nessuna prossima esecuzione",
        "lastRun": "Ultima",
        "neverRun": "Mai eseguita",
        "lastResult": "Ultimo risultato",
        "errors": {
          "scheduleFailed": "Pianificazione non riuscita."
        },
        "validation": {
          "nameRequired": "Il nome della pianificazione è obbligatorio",
          "daysRequired": "Seleziona almeno un giorno",
          "invalidTime": "Inserisci un orario valido",
          "actionRequired": "Scegli una destinazione di azione e un servizio"
        },
        "requireVacationMode": "Richiedi la modalità Vacanza",
        "requireVacationModeHelp": "Se attivo, questa pianificazione viene eseguita solo mentre l'allarme è inserito (vacanza).",
        "status": {
          "disabled": "Disattivata",
          "invalid": "Non valida",
          "no_action": "Nessuna azione",
          "scheduled": "Pianificata",
          "completed": "Completata"
        },
        "scope": "Ambito",
        "manualSimulation": {
          "label": "Simulazione manuale della vacanza",
          "description": "Attiva subito questa pianificazione per la simulazione manuale della presenza o per una prova. Gli orari pianificati di inizio e fine continuano a funzionare normalmente.",
          "badge": "Simulazione manuale",
          "help": "Esegue questa pianificazione vacanza come se fosse attualmente attiva. Utile per simulare la presenza o per fare prove. Gli orari pianificati di inizio e fine continuano a funzionare normalmente.",
          "on": "Simulazione manuale attiva",
          "off": "Simulazione manuale disattivata"
        },
        "onlyVacationMode": {
          "label": "Esegui solo in modalità Vacanza",
          "description": "Se attivo, questa pianificazione viene eseguita solo mentre l'allarme è inserito (vacanza). Disattivalo se vuoi che la stessa routine di presenza venga eseguita anche quando la modalità Vacanza non è attiva.",
          "badge": "Solo modalità Vacanza"
        },
        "startActions": "Azioni di inizio",
        "endActions": "Azioni di fine",
        "actionsHelp": "Le azioni di inizio vengono eseguite all'ora di inizio. Le azioni di fine vengono eseguite solo se è configurata un'ora di fine.",
        "endActionsHelp": "Le azioni di fine vengono eseguite all'ora di fine. Lascia vuoto per far ricavare a RUBISE azioni inverse sicure, quando possibile.",
        "enabledHelp": "Consente a questa pianificazione vacanza di essere eseguita all'orario previsto.",
        "enabledBadge": "Attiva",
        "disabledBadge": "Disattivata",
        "controls": "Controlli",
        "scheduleControls": "Controlli della pianificazione",
        "scopeAndControl": "Ambito e controllo",
        "browserTime": "Ora del browser",
        "timezoneMismatch": "I fusi orari sono diversi — gli orari delle pianificazioni sono interpretati secondo l'ora di Home Assistant."
      },
      "manualOn": "Attivazione MANUALE",
      "fields": {
        "label": "Etichetta",
        "triggerWhenAlarmStateIs": "Attiva quando lo stato dell'allarme è:",
        "offTime": "Ora di spegnimento",
        "activeDays": "Giorni attivi",
        "onlyVacationMode": "Attiva solo in modalità Vacanza",
        "manualOverrideActive": "Forzatura manuale attiva",
        "manualOverrideHelp": "Forza l'esecuzione immediata delle azioni di accensione, indipendentemente dallo stato dell'allarme. Utile per le prove.",
        "onTimeActions": "Azioni all'ora di accensione (all'ora di spegnimento turn_on -> turn_off si inverte automaticamente):",
        "triggerWhenSensorAlertFires": "Quando scatta un avviso del sensore:"
      },
      "description": "Le Ricette eseguono azioni semplici quando l'allarme cambia stato o quando si raggiunge una pianificazione. Possono controllare luci, interruttori, scene, script o emettere eventi di compatibilità. Le Ricette non sostituiscono le automazioni di Home Assistant; offrono scorciatoie comuni dedicate all'allarme.",
      "tabs": {
        "alarmReactions": "Reazioni dell'allarme",
        "actionSchedules": "Pianificazioni delle azioni",
        "vacationSchedules": "Pianificazioni vacanza",
        "alarmScheduler": "Pianificatore dell'allarme",
        "smartArmTriggers": "Trigger Smart Arm"
      },
      "help": {
        "alarmReactions": "Esegui azioni quando l'allarme entra in uno stato selezionato, come in allarme, inserito fuori casa o disinserito, oppure quando scatta una regola di avviso del sensore collegata.",
        "actionSchedules": "Esegui azioni a un orario fisso. Se vuoi, puoi limitare la pianificazione a una sola modalità dell'allarme.",
        "vacationSchedules": "Esegui azioni che simulano la presenza mentre sei fuori casa o mentre la modalità Vacanza è attiva.",
        "alarmScheduler": "Inserisce automaticamente l'allarme a orari fissi. Il disinserimento pianificato è facoltativo e va usato con cautela.",
        "smartArmTriggers": "Lascia che i sensori selezionati richiedano l'inserimento attraverso la normale pipeline dell'allarme. Smart Arm può solo inserire; non disinserisce mai l'allarme."
      },
      "actions": {
        "title": "Azioni",
        "add": "Aggiungi azione",
        "addReaction": "Aggiungi reazione",
        "deviceAction": "Azione sul dispositivo",
        "deviceActionHelp": "Controlla un'entità nota di Home Assistant che RUBISE può gestire direttamente, come una luce, un interruttore, una scena, uno script o un aiutante.",
        "customEvent": "Evento personalizzato",
        "customEventHelp": "L'evento personalizzato genera un evento di Home Assistant per compatibilità con automazioni o integrazioni che RUBISE non controlla direttamente.",
        "editorHelp": "Scegli una destinazione registrata, se disponibile. Usa l'ID entità manuale solo se la destinazione non è nell'elenco.",
        "eventType": "Tipo di evento",
        "eventData": "JSON dei dati dell'evento",
        "eventDataHelp": "Usa JSON valido. Usa {} se non servono dati.",
        "customEvents": "Eventi personalizzati",
        "noTargets": "Ancora nessuna destinazione registrata. Apri Dispositivi e registra una destinazione, oppure inserisci manualmente un ID entità.",
        "entityId": "ID entità",
        "state": "Stato",
        "entityNotFound": "Entità non trovata in Home Assistant",
        "selectAction": "Seleziona un'azione...",
        "service": "Servizio, ad esempio turn_on",
        "types": {
          "device": "Azione sul dispositivo",
          "homeAssistantService": "Servizio di Home Assistant",
          "sceneScript": "Scena o script",
          "customEvent": "Evento personalizzato"
        },
        "helpers": {
          "device": "Controlla un'entità nota di Home Assistant che RUBISE può gestire direttamente, come una luce, un interruttore, una scena, uno script o un aiutante.",
          "homeAssistantService": "Chiama un servizio di Home Assistant come light.turn_on, switch.turn_off o script.turn_on.",
          "sceneScript": "Attiva una scena o esegui uno script.",
          "customEvent": "Genera un evento di Home Assistant per compatibilità con altre automazioni o integrazioni.",
          "eventData": "I dati dell'evento devono essere JSON valido. Usa {} se non servono dati.",
          "serviceData": "Dati facoltativi del servizio di Home Assistant in formato JSON. Usa {} se non servono dati."
        },
        "editor": {
          "type": "Tipo di azione",
          "chooseRegisteredTarget": "Scegli la destinazione registrata",
          "manualEntityHelp": "Usalo solo se la destinazione non è nell'elenco.",
          "noTargets": "Nessuna destinazione registrata trovata. Inserisci manualmente un ID entità di Home Assistant.",
          "serviceName": "Nome del servizio",
          "serviceData": "JSON dei dati del servizio",
          "addSuccessAction": "Aggiungi azione in caso di successo",
          "addReactionAction": "Aggiungi azione di reazione",
          "addScheduledAction": "Aggiungi azione pianificata",
          "addStartAction": "Aggiungi azione di inizio",
          "addEndAction": "Aggiungi azione di fine",
          "target": "Destinazione",
          "manualEntityId": "ID entità manuale",
          "remove": "Rimuovi azione"
        },
        "validation": {
          "invalidJson": "I dati dell'evento devono essere JSON valido. Usa {} se non servono dati."
        },
        "compatibilityAcknowledge": "Ho capito che questa azione di compatibilità può far funzionare l'entità di Home Assistant selezionata.",
        "compatibilityWarning": "Le chiamate manuali avanzate ai servizi aggirano l'editor delle azioni registrate. RUBISE ne convalida comunque dominio, servizio, entità e dati al momento dell'esecuzione.",
        "devicesGroup": "Dispositivi",
        "eventOptionPrefix": "[Evento] {{name}}"
      },
      "dialogs": {
        "addReaction": "Aggiungi reazione dell'allarme",
        "editReaction": "Modifica reazione dell'allarme",
        "reactionSubtitle": "Invia un'azione di Home Assistant quando si verificano gli stati dell'allarme selezionati o scatta un avviso del sensore collegato.",
        "triggerHelp": "Scegli quali stati dell'allarme eseguiranno questa reazione. Esempio: In allarme accende le luci quando scatta l'allarme.",
        "actionScheduleSubtitle": "Esegui azioni a un orario fisso. Se vuoi, puoi limitare la pianificazione a una sola modalità dell'allarme.",
        "vacationSubtitle": "Esegui azioni che simulano la presenza mentre sei fuori casa o mentre la modalità Vacanza è attiva.",
        "alarmScheduleSubtitle": "Richiedi l'inserimento o, facoltativamente, il disinserimento dell'allarme tramite la pipeline esistente dell'allarme.",
        "overnightHelp": "Sono supportate le fasce notturne. Ad esempio, dalle 22:00 alle 06:00 inizia nel giorno selezionato e continua fino alla mattina successiva.",
        "sensorAlertTriggerHelp": "Scegli le regole degli avvisi dei sensori che eseguono questa reazione quando scattano, anche se nessun telefono riceve l'avviso. Usa stati dell'allarme, regole degli avvisi dei sensori, o entrambi.",
        "noSensorAlertRules": "Ancora nessuna regola degli avvisi dei sensori. Aggiungine una nella scheda Avvisi dei sensori."
      },
      "validation": {
        "nameRequired": "Il nome è obbligatorio",
        "daysRequired": "Seleziona almeno un giorno",
        "invalidTime": "Inserisci un orario valido",
        "invalidJson": "I dati dell'evento devono essere JSON valido. Usa {} se non servono dati.",
        "triggerRequired": "Seleziona almeno uno stato dell'allarme o una regola di avviso del sensore"
      },
      "modeFilters": {
        "always": "Sempre",
        "disarmed": "Solo con allarme disinserito",
        "armedHome": "Solo se inserito (casa)",
        "armedAway": "Solo se inserito (fuori casa)",
        "armedNight": "Solo se inserito (notte)",
        "armedVacation": "Solo se inserito (vacanza)",
        "armedCustomBypass": "Solo se inserito (bypass personalizzato)"
      },
      "actionSchedules": {
        "add": "Aggiungi pianificazione di azioni",
        "edit": "Modifica pianificazione di azioni",
        "modeFilter": "Limite per modalità dell'allarme",
        "empty": {
          "title": "Ancora nessuna pianificazione di azioni.",
          "description": "Aggiungi una pianificazione per eseguire semplici azioni di Home Assistant a un orario fisso."
        },
        "startActions": "Azioni di inizio",
        "endActions": "Azioni di fine",
        "regenerateEndActions": "Rigenera le azioni di fine",
        "regenerateConfirm": "Sostituire le azioni di fine attuali con inverse sicure derivate dalle azioni di inizio?",
        "endActionsHelp": "Le azioni di fine vengono eseguite all'orario di fine, nell'ordine mostrato. Sono memorizzate separatamente dalla fase di inizio."
      },
      "scheduler": {
        "add": "Aggiungi pianificazione dell'allarme",
        "edit": "Modifica pianificazione dell'allarme",
        "alarmAction": "Azione di allarme",
        "time": "Ora",
        "timezone": "Fuso orario",
        "allowDisarm": "Consenti a questa pianificazione di disinserire l'allarme",
        "allowDisarmHelp": "Il disinserimento pianificato può ridurre la sicurezza. Attivalo solo per routine fidate.",
        "disarmWarning": "Il disinserimento pianificato può ridurre la sicurezza. Usalo solo per routine fidate.",
        "disarmBadge": "Disinserimento pianificato",
        "successActions": "Azioni dopo il successo",
        "successActionsHelp": "Azioni facoltative da eseguire solo dopo che l'azione di allarme pianificata è riuscita.",
        "empty": {
          "title": "Ancora nessuna pianificazione dell'allarme.",
          "description": "Aggiungi una pianificazione per inserire l'allarme automaticamente."
        },
        "actions": {
          "armHome": "Inserisci (casa)",
          "armAway": "Inserisci (fuori casa)",
          "armNight": "Inserisci (notte)",
          "armVacation": "Inserisci (vacanza)",
          "armCustomBypass": "Inserisci (bypass personalizzato)",
          "disarm": "Disinserisci"
        },
        "pinPolicies": {
          "backend": "Usa le impostazioni dell'allarme",
          "always": "Richiedi sempre il PIN",
          "never": "Senza PIN, solo se il backend lo consente"
        },
        "validation": {
          "disarmRequiresConfirmation": "Attiva la conferma del disinserimento pianificato prima di salvare una pianificazione di disinserimento."
        },
        "approved": "Approvata",
        "approvalRequired": "Approvazione necessaria",
        "reviewApprove": "Controlla e approva",
        "approvalConfirm": "Approvare questa esatta pianificazione? Le modifiche successive a azione, orario, ripetizione o azioni in caso di successo revocheranno l'approvazione. L'ora segue automaticamente Home Assistant.",
        "scopedApprovalHelp": "Salvando le modifiche si revoca ogni approvazione precedente. Un amministratore deve controllare e approvare questa esatta definizione di azione, orario, ripetizione e azioni in caso di successo prima che possa essere attivata. L'ora della pianificazione segue automaticamente Home Assistant."
      },
      "reactions": {
        "add": "Aggiungi reazione",
        "edit": "Modifica reazione",
        "sensorAlertBadge": "Avviso del sensore: {{name}}",
        "ruleRemoved": "Regola rimossa"
      },
      "schedules": {
        "addActionSchedule": "Aggiungi pianificazione di azioni",
        "addVacationSchedule": "Aggiungi pianificazione vacanza"
      },
      "smartArm": {
        "add": "Aggiungi trigger Smart Arm",
        "enableFeature": "Attiva i trigger Smart Arm",
        "globalStatus": "Smart Arm",
        "enabled": "Attivo",
        "disabled": "Disattivato",
        "invalid": "Non valido",
        "rulesConfigured": "regole configurate",
        "conditions": "Condizioni",
        "cooldown": "Pausa di {{seconds}} s",
        "oncePerWindow": "Una volta per fascia di pianificazione",
        "delay": "ritardo in attesa",
        "lastResult": "Ultimo risultato",
        "lastOk": "Pronto per l'inserimento",
        "test": "Prova",
        "testWouldRun": "La prova richiederebbe l'inserimento",
        "testWouldNotRun": "La prova non verrebbe eseguita",
        "sourceUnknown": "Sorgente sconosciuta",
        "safetyNote": "I trigger Smart Arm richiedono soltanto l'inserimento tramite la pipeline esistente dell'allarme. Non possono disinserire, aggirare le regole del PIN né cambiare direttamente lo stato dell'allarme.",
        "armOnlyWarning": "Smart Arm serve solo per inserire. Per il disinserimento a orario usa il Pianificatore dell'allarme, dove il disinserimento resta da attivare esplicitamente.",
        "empty": {
          "title": "Ancora nessun trigger Smart Arm.",
          "description": "Aggiungi un trigger per consentire a un sensore fidato di richiedere l'inserimento quando si verificano le condizioni giuste."
        },
        "pending": {
          "title": "Smart Arm in attesa",
          "runsAt": "si esegue alle",
          "cancel": "Annulla l'inserimento in attesa"
        },
        "dialog": {
          "add": "Aggiungi trigger Smart Arm",
          "edit": "Modifica trigger Smart Arm",
          "subtitle": "Scegli un sensore, un trigger, un'azione di inserimento, una pianificazione e le protezioni. Questa funzione richiede soltanto l'inserimento."
        },
        "templates": {
          "title": "Modelli iniziali",
          "leave_house": {
            "title": "Uscita di casa",
            "description": "Usa una porta d'uscita finale, un cancello o una porta esterna per richiedere Inserisci (fuori casa)."
          },
          "bedtime": {
            "title": "Ora di dormire",
            "description": "Usa un sensore del corridoio o della camera per richiedere Inserisci (notte) durante la sera."
          },
          "manual_sensor": {
            "title": "Sensore personalizzato",
            "description": "Parti da una semplice richiesta di inserimento basata su un sensore."
          },
          "area_protection": {
            "title": "Protezione di un'area",
            "description": "Usa un sensore di un'area per richiedere l'inserimento in una modalità scelta dopo un ritardo in attesa."
          }
        },
        "sections": {
          "source": "Sorgente",
          "trigger": "Attivazione",
          "action": "Richiesta di inserimento",
          "schedule": "Pianificazione",
          "conditions": "Protezioni"
        },
        "fields": {
          "name": "Nome del trigger",
          "enabledHelp": "I trigger Smart Arm disattivati restano salvati ma non richiedono l'inserimento.",
          "manualEntity": "ID entità di Home Assistant manuale",
          "durationSeconds": "Durata in secondi",
          "windowSeconds": "Secondi della finestra di chiusura",
          "delaySeconds": "Secondi di ritardo in attesa",
          "pinPolicy": "Criterio del PIN",
          "allowCancel": "Consenti l'annullamento durante il ritardo in attesa",
          "allowCancelHelp": "Se il sensore torna indietro durante il ritardo, l'inserimento in attesa viene annullato. Non vale per «Si attiva» e «Si apre», perché pulsanti e sensori di movimento tornano a riposo da soli.",
          "from": "Dalle",
          "to": "Alle",
          "timezone": "Fuso orario",
          "blockTriggered": "Blocca mentre l'allarme è in corso",
          "blockTriggeredHelp": "Evita di avviare una nuova richiesta di inserimento durante un allarme attivo.",
          "blockPending": "Blocca mentre l'allarme è in attesa",
          "blockPendingHelp": "Evita di sovrapporre le richieste Smart Arm a un ritardo di ingresso o di uscita.",
          "blockSos": "Blocca durante SOS / Coercizione",
          "blockSosHelp": "Gli incidenti di emergenza impediscono le richieste automatiche di inserimento.",
          "cooldownSeconds": "Secondi di pausa",
          "disarmBlockSeconds": "Attesa dopo un disinserimento (secondi)",
          "disarmBlockHelp": "Il sensore non può inserire l'allarme così presto dopo un disinserimento, così rientrare a casa non lo inserisce di nuovo. 0 disattiva l'attesa.",
          "oncePerWindow": "Una volta per fascia di pianificazione",
          "oncePerWindowHelp": "Impedisce che lo stesso trigger inserisca più volte durante una stessa fascia pianificata."
        },
        "sources": {
          "choose": "Scegli la sorgente del sensore",
          "managed": "Sensori gestiti",
          "rfBridge": "Sensori RF Bridge",
          "binarySensors": "Sensori binari di Home Assistant",
          "sensor": "Sensore gestito",
          "rf_bridge_sensor": "Sensore RF Bridge",
          "ha_binary_sensor": "Sensore binario di Home Assistant",
          "service": "Sorgente di servizio"
        },
        "sourceHelp": "Usa sensori fidati che rappresentano una presenza o un'uscita volontaria. Le sorgenti Smart Arm non dovrebbero essere sensori che spesso oscillano o scattano per errore.",
        "triggers": {
          "becomesActive": "Si attiva",
          "becomesInactive": "Si disattiva",
          "opens": "Si apre",
          "closes": "Si chiude",
          "activeFor": "Attivo per",
          "inactiveFor": "Inattivo per",
          "opensThenCloses": "Si apre e poi si chiude"
        },
        "triggerHelp": "Scegli la transizione del sensore che deve richiedere l'inserimento. I trigger a durata attendono prima di valutare le condizioni.",
        "pinPolicies": {
          "useAlarmSettings": "Usa le impostazioni dell'allarme",
          "neverRequirePin": "Senza PIN, solo se il backend lo consente",
          "requireConfirmation": "Richiedi conferma"
        },
        "schedule": {
          "always": "Sempre attiva",
          "scheduled": "Pianificata",
          "disabled": "Disattivata"
        },
        "scheduleHelp": {
          "always": "Questo trigger può richiedere l'inserimento in qualsiasi momento.",
          "scheduled": "Questo trigger richiede l'inserimento solo nella fascia oraria selezionata. Sono supportate le fasce notturne.",
          "disabled": "Il trigger è salvato ma non richiederà l'inserimento finché non verrà riattivato."
        },
        "validation": {
          "sourceRequired": "Seleziona un sensore di origine oppure inserisci un'entità sensore binario di Home Assistant."
        },
        "blockReasons": {
          "none": "Nessun motivo di blocco",
          "disabled": "Disattivato",
          "global_disabled": "Smart Arm disattivato",
          "validation_failed": "Convalida non riuscita",
          "schedule_disabled": "Pianificazione disattivata",
          "outside_schedule": "Fuori dalla pianificazione",
          "alarm_state_not_allowed": "Stato dell'allarme non consentito",
          "alarm_triggered": "L'allarme è in corso",
          "alarm_pending": "L'allarme è in attesa",
          "sos_active": "SOS / Coercizione attivo",
          "pending_exists": "È in attesa un'altra richiesta Smart Arm",
          "cooldown_active": "Pausa attiva",
          "already_ran_this_window": "Già eseguita durante questa fascia di pianificazione",
          "clear_zone_active": "Una zona che deve essere a riposo è attiva",
          "clear_sensor_active": "Un sensore che deve essere a riposo è attivo",
          "required_entity_inactive": "Un'entità richiesta è inattiva",
          "required_entity_active": "Un'entità che deve essere inattiva è attiva",
          "no_motion_window": "Condizione di assenza di movimento non soddisfatta",
          "presence_home": "La condizione di presenza indica che qualcuno è in casa",
          "presence_away": "La condizione di presenza indica che sono tutti fuori casa",
          "requires_confirmation": "Conferma necessaria",
          "pending_expired": "Il ritardo è terminato mentre Home Assistant era spento",
          "confirmation_not_sent": "Non è stato possibile chiedere conferma a nessun telefono",
          "dependency_suspended": "In pausa: un sensore utilizzato è stato disattivato o rimosso",
          "no_matching_rule": "Nessuna regola corrispondente",
          "source_inactive": "La sorgente è inattiva",
          "rule_not_found": "Regola non trovata",
          "disarm_not_supported": "Smart Arm non può disinserire",
          "invalid_alarm_action": "Azione di inserimento non valida",
          "source_required": "Sorgente necessaria",
          "invalid_schedule": "Pianificazione non valida",
          "days_required": "Seleziona almeno un giorno",
          "allowed": "Consentito",
          "feature_disabled": "Smart Arm disattivato",
          "rule_disabled": "Regola disattivata",
          "schedule_inactive": "Fuori dalla pianificazione",
          "pending_rule_exists": "È in attesa un'altra richiesta Smart Arm",
          "already_fired_this_window": "Già eseguita durante questa fascia di pianificazione",
          "zone_not_clear": "Una zona che deve essere a riposo è attiva",
          "sensor_not_clear": "Un sensore che deve essere a riposo è attivo",
          "entity_condition_failed": "Condizione dell'entità non soddisfatta",
          "motion_recently_detected": "Condizione di movimento recente non soddisfatta",
          "manual_disarm_block": "Bloccato dopo un disinserimento manuale",
          "unknown_source": "Sorgente sconosciuta",
          "trigger_not_matched": "Condizione di attivazione non corrispondente",
          "waiting_for_close": "In attesa dell'evento di chiusura",
          "location_profile_disabled": "Profilo di uscita del telefono disattivato",
          "location_safety_ack_required": "Conferma di sicurezza necessaria",
          "location_entity_required": "Entità di presenza necessaria",
          "location_invalid_entity": "Entità di presenza non valida",
          "location_state_unsafe": "Lo stato di presenza è sconosciuto o non disponibile",
          "location_not_home_before_departure": "L'entità non era In casa prima dell'uscita",
          "location_not_away": "L'entità non è fuori casa",
          "location_not_everyone_away": "Non tutte le persone selezionate sono fuori casa",
          "location_stale": "L'aggiornamento della presenza è troppo vecchio",
          "location_condition_failed": "È attiva una condizione di non inserimento",
          "location_episode_active": "È già in attesa un episodio di uscita",
          "location_episode_completed": "Questo episodio di uscita è già stato eseguito",
          "location_alarm_not_disarmed": "L'allarme non è disinserito",
          "household_home": "Qualcuno è in casa",
          "household_unavailable": "La presenza del nucleo familiare non è disponibile",
          "household_unknown": "La posizione di un membro del nucleo familiare è sconosciuta",
          "user_absent": "La persona è segnata come Assente"
        }
      },
      "locationAware": {
        "title": "Inserimento all'uscita del telefono",
        "description": "Inserisce facoltativamente l'allarme quando le entità di presenza di Home Assistant selezionate lasciano la zona Casa. Usa solo la zona Casa di Home Assistant.",
        "globalEnabled": "Attiva l'inserimento all'uscita del telefono",
        "add": "Aggiungi profilo di inserimento del telefono",
        "minutes": "min di tolleranza",
        "episode": "Episodio",
        "resetEpisode": "Reimposta l'episodio",
        "testWouldArm": "La prova richiederebbe l'inserimento",
        "testWouldNotArm": "La prova non inserirebbe l'allarme",
        "testArmAccepted": "Inserimento di prova accettato",
        "testArmFailed": "Inserimento di prova non riuscito",
        "safetyNote": "L'inserimento all'uscita del telefono è facoltativo e prudente. Non disinserisce mai, memorizza le posizioni GPS solo se questa opzione è attiva e controlla che l'allarme sia ancora disinserito prima di richiedere l'inserimento.",
        "armOnlyWarning": "Questa funzione può solo inserire. Non disinserisce mai l'allarme e non aggira mai la normale pipeline dell'allarme.",
        "policyHelp": "Persona specifica controlla una sola persona selezionata. Una qualsiasi delle selezionate controlla la prima entità selezionata che lascia Casa. Tutte le selezionate attende che tutte le entità selezionate siano fuori casa.",
        "noPresenceEntities": "Non sono state trovate entità person o device_tracker. Crea prima una persona o un device tracker in Home Assistant.",
        "safetyAckText": "Controlla con attenzione prima di attivare. Gli stati di posizione sconosciuti o non disponibili bloccano l'inserimento, e i telefoni già fuori casa dopo un riavvio non inseriscono l'allarme finché non tornano In casa e poi escono di nuovo.",
        "empty": {
          "title": "Ancora nessun profilo di uscita del telefono.",
          "description": "Aggiungi un profilo per richiedere l'inserimento dopo che un telefono o una persona selezionati lasciano Casa."
        },
        "dialog": {
          "add": "Aggiungi inserimento all'uscita del telefono",
          "edit": "Modifica inserimento all'uscita del telefono",
          "subtitle": "Usa le entità person o device_tracker di Home Assistant per richiedere l'inserimento dopo l'uscita. I valori di posizione non vengono conservati da RUBISE."
        },
        "sections": {
          "departure": "Attivazione all'uscita",
          "armRequest": "Richiesta di inserimento",
          "conditions": "Non inserire quando",
          "notificationRouting": "Instradamento delle notifiche"
        },
        "fields": {
          "name": "Nome del profilo",
          "enabledHelp": "I profili disattivati restano salvati ma non richiedono l'inserimento.",
          "triggerPolicy": "Criterio di attivazione",
          "entities": "Entità di presenza",
          "primaryEntity": "Persona specifica",
          "graceMinutes": "Minuti del periodo di tolleranza",
          "recentUpdateHours": "Ore della finestra di aggiornamento recente",
          "requireRecentUpdate": "Richiedi un aggiornamento recente della presenza",
          "requireRecentUpdateHelp": "Blocca l'inserimento se le entità di presenza selezionate non sono state aggiornate di recente.",
          "requireConfirmedLocation": "Attendi una posizione confermata prima di inserire",
          "requireConfirmedLocationHelp": "Se è disattivato, RUBISE inserisce l'allarme alla fine del conto alla rovescia, anche se questo telefono non riesce a inviare una posizione recente. Un rientro a casa lo annulla comunque.",
          "manualDisarmSuppression": "Sopprimi dopo un disinserimento manuale",
          "manualDisarmSuppressionHelp": "Dopo che questo profilo ha inserito l'allarme, non lo inserirà di nuovo finché l'entità di uscita non torna In casa ed esce di nuovo.",
          "safetyAcknowledged": "Ho capito che questo può inserire l'allarme quando i telefoni selezionati lasciano Casa.",
          "graceRadiusEnabled": "Mostra il margine diagnostico sulla mappa",
          "graceRadiusDistance": "Margine mostrato sulla mappa",
          "graceRadiusUnit": "Unità",
          "graceRadiusHelp": "Solo ausilio visivo. A decidere In casa o Fuori casa è sempre lo stato di Home Assistant; questo margine non autorizza mai l'inserimento.",
          "behavior": "Dopo il periodo di tolleranza dell'uscita",
          "targetArmMode": "Modalità di inserimento di destinazione",
          "quickArmDevice": "Dispositivo per la notifica di inserimento rapido",
          "chooseNotificationDevice": "Scegli il dispositivo di notifica",
          "quickArmDeviceHelp": "La richiesta di uscita viene inviata solo a questo dispositivo di notifica configurato.",
          "quickArmAuthentication": "Autenticazione dell'inserimento rapido",
          "assignedUser": "Utente RUBISE assegnato",
          "chooseUser": "Scegli l'utente",
          "assignedUserHelp": "Necessario per l'inserimento rapido senza PIN, così i permessi possono essere verificati senza supposizioni.",
          "blockedResultRoute": "Notifica quando la richiesta di inserimento è bloccata",
          "primaryNotificationTarget": "Destinazione di notifica principale",
          "notificationGroups": "Gruppi di notifica"
        },
        "policies": {
          "specificPerson": "Esce una persona specifica",
          "anySelected": "Esce una qualsiasi persona selezionata",
          "everyoneSelected": "Tutte le persone selezionate sono fuori casa"
        },
        "conditions": {
          "help": "Queste protezioni facoltative sono separate dall'attivazione all'uscita. Se una condizione non può essere valutata, il profilo non inserisce l'allarme.",
          "add": "Aggiungi condizione",
          "entity": "ID entità",
          "operator": "Operatore",
          "value": "Valore",
          "operators": {
            "stateEquals": "Lo stato è uguale a",
            "stateNotEquals": "Lo stato non è uguale a",
            "stateIn": "Lo stato è uno di",
            "numericAbove": "Stato numerico superiore a",
            "numericBelow": "Stato numerico inferiore a",
            "isUnknown": "È sconosciuto",
            "isUnavailable": "Non è disponibile"
          }
        },
        "validation": {
          "entityRequired": "Seleziona almeno una persona o un device tracker.",
          "primaryRequired": "Scegli la persona specifica da controllare.",
          "safetyAckRequired": "Conferma l'avviso di sicurezza prima di attivare questo profilo.",
          "quickArmDeviceRequired": "Scegli il dispositivo di notifica che deve ricevere la richiesta di inserimento rapido.",
          "quickArmUserRequired": "Scegli l'utente RUBISE per l'inserimento rapido senza PIN.",
          "quickArmNoPinAckRequired": "Conferma l'avviso sull'inserimento rapido senza PIN prima di salvare.",
          "notificationTargetRequired": "Scegli almeno un dispositivo o gruppo di notifica per questo profilo di uscita."
        },
        "setupAndTest": "Configura e prova",
        "setupPrimary": "Configura l'inserimento all'uscita del telefono",
        "onboardingAction": "Aggiungi profilo",
        "viewSetupSteps": "Vedi i passaggi di configurazione",
        "status": {
          "noProfiles": "Disattivato: nessun profilo",
          "paused": "In pausa",
          "monitoring": "Monitoraggio di {count} profili"
        },
        "master": {
          "title": "Automazione dell'uscita del telefono",
          "description": "Se è disattivata, tutti i profili di uscita del telefono sono in pausa. I comandi manuali dell'allarme e le impostazioni dei profili salvate non cambiano."
        },
        "readiness": {
          "ready": "Pronto",
          "paused": "In pausa",
          "needs_home_zone": "Richiede attenzione",
          "needs_presence_entity": "Richiede attenzione",
          "entity_unavailable": "Richiede attenzione",
          "presence_stale": "Richiede attenzione",
          "coordinates_unavailable": "Indicatore sulla mappa non disponibile",
          "invalid_profile": "Richiede attenzione",
          "condition_error": "Bloccato",
          "blocked": "Bloccato",
          "waiting_for_departure": "In attesa dell'uscita",
          "grace_active": "Periodo di tolleranza",
          "already_armed": "Saltato",
          "suppressed": "Soppresso",
          "needs_notification_target": "Serve una destinazione di notifica"
        },
        "readinessDescriptions": {
          "ready": "Il profilo ha le informazioni necessarie per un episodio di uscita sicuro.",
          "feature_disabled": "L'automazione dell'uscita del telefono o Smart Arm è in pausa.",
          "location_profile_disabled": "Questo profilo è salvato ma disattivato.",
          "needs_home_zone": "La posizione o il raggio della zona Casa di Home Assistant non è disponibile.",
          "needs_presence_entity": "Scegli un'entità person o device_tracker valida.",
          "entity_unavailable": "L'entità di presenza selezionata è sconosciuta o non disponibile.",
          "presence_stale": "Il telefono o la persona selezionati non hanno fornito un aggiornamento recente.",
          "coordinates_unavailable": "Questo tracker condivide solo lo stato della zona. L'inserimento all'uscita può comunque funzionare, ma l'indicatore non può essere mostrato.",
          "invalid_profile": "Il profilo ha impostazioni mancanti o non valide.",
          "condition_error": "Non è stato possibile valutare una condizione di non inserimento.",
          "location_condition_failed": "Una condizione di non inserimento è attiva.",
          "already_armed": "L'allarme non è disinserito, quindi non verrà fatta alcuna richiesta di inserimento automatico.",
          "waiting_for_departure": "Il profilo attende una vera transizione da In casa a Fuori casa.",
          "already_away_no_episode": "L'entità selezionata è già fuori casa. Torna In casa e poi esci di nuovo per avviare un nuovo episodio di uscita.",
          "grace_active": "È stata rilevata un'uscita e il periodo di tolleranza è in corso.",
          "suppressed": "La protezione del disinserimento manuale sta sopprimendo un'ulteriore richiesta di inserimento automatico per questa uscita.",
          "allowed": "I controlli attuali sono superati.",
          "location_not_away": "L'entità selezionata non è fuori casa.",
          "location_not_everyone_away": "Non tutte le persone selezionate sono ancora fuori casa.",
          "location_stale": "I dati di presenza sono troppo vecchi.",
          "location_alarm_not_disarmed": "L'allarme non è disinserito.",
          "paused_alarm_not_disarmed": "L'aggiornamento della posizione è in pausa perché l'allarme non è disinserito. I controlli riprendono quando l'allarme viene disinserito.",
          "location_grace_radius_unavailable": "L'anteprima del margine sulla mappa richiede le coordinate in tempo reale del tracker selezionato.",
          "location_within_grace_radius": "Il tracker selezionato è visivamente dentro la zona Casa più il margine diagnostico della mappa.",
          "quick_arm_device_required": "Scegli il dispositivo di notifica che deve ricevere la richiesta di inserimento rapido.",
          "quick_arm_user_required": "Scegli l'utente RUBISE autorizzato da questo profilo di inserimento rapido senza PIN.",
          "quick_arm_no_pin_ack_required": "Conferma l'avviso sull'inserimento rapido senza PIN prima di attivare questo profilo.",
          "quick_arm_prompt_failed": "RUBISE non ha potuto inviare la richiesta di inserimento rapido.",
          "monitor_only": "Questo profilo registra l'esito dell'uscita ma non inserisce l'allarme né invia una richiesta di azione.",
          "stale_departure_episode": "Questa azione di inserimento rapido non corrisponde più all'episodio di uscita attuale.",
          "notification_target_required": "Scegli almeno un dispositivo o gruppo di notifica prima di attivare questo profilo.",
          "notification_target_unavailable": "La destinazione di notifica configurata per l'uscita non ha dispositivi attivi.",
          "diagnostic_map_margin_only": "Il margine mostrato è solo visivo. Lo stato In casa/Fuori casa di Home Assistant resta quello di riferimento.",
          "stale_home_verification_disabled": "La verifica di In casa non aggiornato è disattivata per questo profilo.",
          "fresh_home": "Il telefono o la persona selezionati sono In casa e il loro aggiornamento è ancora recente.",
          "stale_home": "Il telefono o la persona selezionati sono ancora In casa ma non si aggiornano da un po'.",
          "no_companion_refresh_target": "Per questo profilo non è configurato alcun dispositivo di notifica App Companion compatibile.",
          "multiple_companion_refresh_targets": "È stata trovata più di una destinazione App Companion compatibile. Scegli una sola destinazione di notifica.",
          "stale_home_no_refresh_target": "L'aggiornamento di In casa non è recente, ma RUBISE non ha alcun dispositivo App Companion compatibile a cui chiedere un aggiornamento.",
          "location_refresh_pending": "Una richiesta di aggiornamento della posizione è già in attesa di risposta.",
          "location_refresh_cooldown": "Una richiesta di aggiornamento della posizione è stata fatta da poco. RUBISE attende prima di chiedere di nuovo.",
          "location_refresh_no_timely_response": "Home Assistant ha accettato il comando di aggiornamento, ma non è stato osservato alcun aggiornamento del tracker nella finestra di risposta tempestiva.",
          "location_refresh_command_received_no_tracker_yet": "Il telefono sembra aver ricevuto il comando di aggiornamento, ma Home Assistant non ha ancora ricevuto un aggiornamento recente del tracker.",
          "location_refresh_phone_ack_no_tracker_update": "Il telefono sembra aver ricevuto il comando di aggiornamento, ma Home Assistant non ha ricevuto un aggiornamento recente del tracker prima che scadesse la finestra di risposta tardiva.",
          "location_refresh_no_phone_ack": "RUBISE non ha potuto confermare che il telefono abbia ricevuto il comando di aggiornamento della posizione, e non è stato osservato alcun aggiornamento recente del tracker.",
          "location_refresh_no_response": "Non è stato osservato alcun aggiornamento recente della posizione in Home Assistant prima che scadesse la finestra di risposta tardiva.",
          "location_refresh_no_response_final": "Non è stato osservato alcun aggiornamento del tracker prima che scadesse la finestra di risposta tardiva.",
          "location_refresh_request_failed": "Home Assistant ha rifiutato la richiesta di aggiornamento della posizione di Companion.",
          "tracker_updated_after_refresh": "Home Assistant ha aggiornato questo tracker dopo la richiesta di aggiornamento.",
          "tracker_updated_still_home": "Il tracker si è aggiornato dopo la richiesta di aggiornamento ed è ancora In casa.",
          "tracker_updated_away": "Il tracker si è aggiornato dopo la richiesta di aggiornamento ed è Fuori casa. Per l'inserimento serve comunque un normale passaggio da In casa a Fuori casa.",
          "tracker_updated_unavailable": "Il tracker si è aggiornato dopo la richiesta di aggiornamento ma è sconosciuto o non disponibile.",
          "home_update_not_stale": "L'aggiornamento di In casa selezionato non è abbastanza vecchio per richiedere la verifica di In casa non aggiornato.",
          "not_home": "Il telefono o la persona selezionati non sono attualmente In casa.",
          "companion_location_refresh_unavailable": "L'adattatore di aggiornamento della posizione di Companion non è disponibile.",
          "last_update_trigger_push_notification": "L'App Companion ha segnalato un'attivazione dell'aggiornamento della posizione tramite notifica push.",
          "last_update_trigger_observed": "Il sensore di ultima attivazione dell'aggiornamento dell'App Companion è cambiato dopo la richiesta di aggiornamento.",
          "user_absent": "In pausa mentre questa persona è segnata come Assente. Riprende da sola quando l'assenza termina."
        },
        "map": {
          "title": "Anteprima della zona Casa",
          "currentHomeZone": "Zona Casa attuale",
          "radius": "Raggio: {radius} m",
          "homeZoneNeedsAttention": "La zona Casa richiede attenzione. RUBISE non può usare in sicurezza l'inserimento all'uscita del telefono finché Home Assistant non ha una posizione e un raggio validi per Casa.",
          "liveLocationNote": "Le posizioni in tempo reale sono mostrate solo in questa anteprima di configurazione e RUBISE non le conserva.",
          "coordinatesUnavailable": "Coordinate non disponibili. Questo tracker fornisce attualmente solo lo stato della zona.",
          "coordinatesUnavailableShort": "Indicatore sulla mappa non disponibile: questo tracker fornisce solo lo stato della zona.",
          "lastUpdated": "Ultimo aggiornamento",
          "updatedSeconds": "Aggiornato {seconds} s fa",
          "accuracy": "Precisione +/- {meters} m",
          "diagnosticOnly": "La mappa è solo diagnostica; lo stato delle entità di Home Assistant resta quello di riferimento per l'automazione.",
          "markerAvailable": "Anteprima della mappa disponibile",
          "noSelectedTrackers": "Nessun tracker selezionato finora."
        },
        "test": {
          "safeReadiness": "Esegui la prova sicura di idoneità",
          "simulateDeparture": "Simula l'uscita",
          "noAlarmActionPerformed": "Non è stata eseguita alcuna azione sull'allarme.",
          "wouldRequest": "La prova richiederebbe l'inserimento",
          "wouldNotRequest": "La prova non inserirebbe l'allarme",
          "simulationComplete": "Simulazione completata",
          "simulationWouldArm": "RUBISE richiederebbe {action}"
        },
        "setup": {
          "title": "Configura l'inserimento all'uscita del telefono",
          "subtitle": "RUBISE usa la zona Casa e le entità di presenza di Home Assistant. Non usa un provider di mappe esterno e non disinserisce mai automaticamente.",
          "homeBoundary": "1. Il confine di Casa",
          "homeBoundaryIntro": "RUBISE non crea un proprio confine sulla mappa. Usa il centro e il raggio della zona Casa di Home Assistant, poi controlla la persona o il telefono configurato per rilevare il passaggio da In casa a Fuori casa.",
          "openZoneSettings": "Apri le impostazioni delle zone di Home Assistant",
          "zoneSteps": {
            "openSettings": "Apri Impostazioni di Home Assistant.",
            "openZones": "Apri Aree, etichette e zone.",
            "selectHome": "Seleziona la zona Casa.",
            "adjust": "Se serve, modifica la posizione sulla mappa, le coordinate GPS o il raggio.",
            "save": "Salva, poi torna a RUBISE e aggiorna questa lista di controllo."
          },
          "phoneTracking": "2. Configura il rilevamento della posizione del telefono",
          "phoneTrackingIntro": "Per rilevare l'uscita in modo affidabile, Home Assistant deve ricevere dal telefono aggiornamenti di posizione in background.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installa l'App Companion di Home Assistant e accedi.",
          "iphoneAlways": "Nelle Impostazioni di iOS, consenti l'accesso alla posizione: Sempre.",
          "iphonePrecise": "Mantieni attiva la posizione precisa.",
          "androidTitle": "Android",
          "androidInstall": "Installa l'App Companion di Home Assistant e accedi.",
          "androidAlways": "Consenti la posizione sempre e mantieni attivi i servizi di localizzazione.",
          "androidBackground": "Attiva Posizione in background e Rilevamento basato sulle zone nell'App Companion.",
          "confirmTracker": "Verifica che il telefono compaia in Home Assistant.",
          "mapPrivacy": "L'inserimento all'uscita può usare lo stato della zona In casa/Fuori casa. Le coordinate esatte servono solo per l'indicatore in tempo reale sulla mappa di configurazione.",
          "personSetup": "3. Crea o controlla una Persona di Home Assistant",
          "personIntro": "Si consiglia una Persona di Home Assistant quando un membro del nucleo familiare ha più di un tracker. Per un comportamento di uscita legato direttamente al telefono, puoi anche selezionare uno specifico device_tracker.",
          "openPeopleSettings": "Apri le impostazioni Persone di Home Assistant",
          "personCaution": "Attenzione: se una Persona include un tracker fisso, come la presenza Wi-Fi o del router, Home Assistant può mantenere quella Persona In casa più a lungo del tracker GPS del telefono.",
          "createProfile": "4. Scegli quando RUBISE deve richiedere l'inserimento",
          "createProfileIntro": "Scegli lo stile di attivazione adatto alla routine del tuo nucleo familiare.",
          "specificExample": "La persona selezionata esce da Casa, il periodo di tolleranza termina, poi RUBISE richiede Inserisci (fuori casa). Gli altri membri del nucleo familiare non lo bloccano, a meno che non vengano aggiunti come condizioni di non inserimento.",
          "anyExample": "La prima persona o il primo telefono selezionato che lascia Casa può avviare il profilo.",
          "everyoneExample": "RUBISE attende che tutti i selezionati siano fuori casa prima di avviare il periodo di tolleranza.",
          "anyWarning": "Qualsiasi persona selezionata può inserire l'allarme mentre qualcun altro è ancora in casa. Usalo con attenzione.",
          "safetyBehavior": "5. Cosa succede dopo che un telefono esce",
          "lifecycle": "Il telefono è In casa -> esce dalla zona Casa di Home Assistant -> inizia il periodo di tolleranza -> RUBISE controlla le condizioni di sicurezza -> RUBISE richiede una sola volta il normale inserimento.",
          "graceExplanation": "Periodo di tolleranza: attende prima di inserire, così una breve uscita dalla zona o un rapido ritorno a casa non inserisce l'allarme. La verifica facoltativa di In casa non aggiornato può chiedere a un telefono con App Companion compatibile un aggiornamento recente, ma solo un vero passaggio da In casa a Fuori casa può avviare l'inserimento.",
          "alreadyArmedProtection": "Protezione dall'allarme già inserito: RUBISE richiede l'inserimento automatico solo mentre l'allarme è Disinserito.",
          "manualDisarmProtection": "Protezione dal disinserimento manuale: dopo un inserimento automatico all'uscita, un disinserimento manuale impedisce un altro tentativo finché la persona non torna In casa ed esce di nuovo.",
          "safeTest": "6. Prova prima di attivare l'inserimento reale",
          "realWorldTest": "Prova reale controllata",
          "realSteps": {
            "enableAfterSafe": "Attiva la funzione solo dopo che le prove sicure sono riuscite.",
            "shortGrace": "Imposta un breve periodo di tolleranza temporaneo, ad esempio 1 minuto.",
            "disarmed": "Assicurati che l'allarme sia disinserito e che tu possa disinserirlo normalmente.",
            "leave": "Esci dalla zona Casa con il telefono selezionato.",
            "confirm": "Resta fuori dalla zona Casa finché il periodo di tolleranza termina e verifica che RUBISE richieda la modalità di inserimento selezionata.",
            "disarm": "Rientra oppure usa una credenziale manuale autorizzata per disinserire.",
            "noSecondArm": "Verifica che non avvenga una seconda richiesta di inserimento automatico mentre il telefono resta fuori casa."
          },
          "realCaution": "Non eseguire una prova reale di uscita se qualcuno potrebbe essere sorpreso dall'inserimento dell'allarme.",
          "troubleshooting": "7. Problemi comuni",
          "reliabilityRefresh": "La verifica facoltativa di In casa non aggiornato può chiedere a un telefono con App Companion compatibile un aggiornamento recente quando sembra bloccato su In casa. La risposta a un aggiornamento non inserisce mai l'allarme da sola.",
          "androidPrecise": "Mantieni attiva la posizione precisa.",
          "androidSingleAccurate": "Attiva il sensore Single Accurate Location ed evita un requisito di precisione troppo rigido.",
          "androidNotifications": "Consenti le notifiche, così il comando silenzioso di aggiornamento della posizione può raggiungere l'app.",
          "androidBattery": "Disattiva l'ottimizzazione della batteria per l'app di Home Assistant oppure impostala su senza restrizioni.",
          "androidBackgroundData": "Consenti i dati mobili in background per l'app di Home Assistant.",
          "androidChecklist": "Lista di controllo per Android",
          "iosChecklist": "Lista di controllo per iPhone / iPad",
          "iosBackgroundRefresh": "Mantieni attivo l'Aggiornamento app in background, dove disponibile.",
          "iosNotifications": "Consenti le notifiche dell'app di Home Assistant.",
          "remoteAccess": "Verifica che l'accesso remoto a Home Assistant funzioni anche fuori dal Wi-Fi.",
          "remoteAccessWarning": "Se gli aggiornamenti funzionano con il Wi-Fi ma non fuori dal Wi-Fi, controlla l'URL esterno dell'App Companion, Home Assistant Cloud o l'accesso remoto, il permesso per i dati mobili e la connettività TLS/SSL.",
          "refreshTroubleshooting": "Perché l'aggiornamento potrebbe non funzionare",
          "refreshTroubleshootingIntro": "RUBISE può chiedere all'App Companion di richiedere un aggiornamento della posizione. Il telefono, il sistema operativo, la rete e i permessi dell'app possono comunque rifiutare, ritardare o saltare l'aggiornamento. RUBISE agisce solo dopo che Home Assistant riceve uno stato recente del tracker.",
          "refreshTarget": "Destinazione del comando di aggiornamento",
          "refreshTargetUnavailable": "Al momento non è stata individuata per questo profilo alcuna destinazione notify App Companion compatibile.",
          "refreshWatchedEntities": "Risposta del tracker monitorata",
          "refreshWatchedUnavailable": "Non è ancora stato individuato alcun tracker in grado di aggiornarsi.",
          "directServiceIntro": "Per verificare se Home Assistant Companion risponde, esegui questo da Strumenti per sviluppatori -> Azioni di Home Assistant:",
          "directServiceAfter": "Dopo l'esecuzione, controlla se il device tracker si aggiorna, se l'ultima attivazione dell'aggiornamento di Companion passa a Push Notification e se il telefono raggiunge Home Assistant fuori dal Wi-Fi.",
          "directServiceNeedsProfile": "Crea o seleziona un profilo per generare l'esatta chiamata al servizio di Home Assistant per la sua destinazione mobile."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Il telefono non risulta mai fuori da Casa",
            "body": "Controlla il permesso di posizione in background, il rilevamento della posizione dell'App Companion, il Rilevamento basato sulle zone di Android, la posizione Sempre e Precisa di iPhone, l'entità selezionata e se Home Assistant riceve aggiornamenti mentre il telefono è fuori casa."
          },
          "markerMissing": {
            "title": "L'indicatore del telefono non compare sulla mappa",
            "body": "Il tracker potrebbe inviare solo i nomi delle zone invece delle coordinate esatte. L'inserimento all'uscita può comunque usare lo stato In casa/Fuori casa."
          },
          "personStaysHome": {
            "title": "La persona resta In casa dopo l'uscita del telefono",
            "body": "La Persona potrebbe usare un tracker fisso, come la presenza Wi-Fi, Bluetooth o del router. Seleziona direttamente il device_tracker del telefono per un comportamento di uscita specifico del telefono."
          },
          "needsAttention": {
            "title": "Il profilo mostra Richiede attenzione",
            "body": "Apri i dettagli dello stato del profilo. RUBISE dovrebbe mostrare il problema esatto, ad esempio entità mancante, entità non disponibile, aggiornamento non recente, zona Casa mancante, condizione non valida o stato dell'allarme non idoneo."
          },
          "didNotArm": {
            "title": "Non ha inserito l'allarme",
            "body": "Verifica che dopo l'avvio di RUBISE sia avvenuto un vero passaggio da In casa a Fuori casa, che il periodo di tolleranza sia terminato, che l'allarme fosse Disinserito, che nessuna condizione di non inserimento fosse soddisfatta, che i dati di posizione fossero recenti e che la modalità selezionata abbia superato i normali controlli di inserimento."
          }
        },
        "liveMap": {
          "action": "Prova della posizione in tempo reale",
          "actionShort": "Prova in tempo reale",
          "openForProfile": "Apri la prova della posizione in tempo reale per questo profilo",
          "title": "Prova in tempo reale della zona Casa",
          "description": "Verifica la zona Casa di Home Assistant e le posizioni in tempo reale dei dispositivi usate dall'inserimento all'uscita del telefono.",
          "safetyNote": "Questa è solo una vista diagnostica in tempo reale. Non cambia mai lo stato dell'allarme e RUBISE non conserva la cronologia delle posizioni.",
          "trackedOnly": "Solo dispositivi monitorati",
          "allLocationDevices": "Tutti i dispositivi HA con posizione",
          "deviceScope": "Ambito dei dispositivi di posizione",
          "homeZone": "Zona Casa",
          "devices": "Dispositivi e stato del monitoraggio",
          "available": "Disponibile",
          "unavailable": "Non disponibile",
          "needsAttention": "Richiede attenzione",
          "radius": "Raggio",
          "sourceHomeAssistant": "Origine: Home Assistant",
          "centerConfigured": "Centro configurato",
          "coordinatesHidden": "Le coordinate sono nascoste nella diagnostica di RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant non ha fornito una posizione e un raggio utilizzabili per la zona Casa.",
          "liveDiagnosticOnly": "Solo diagnostica in tempo reale",
          "diagnosticOnly": "Solo diagnostica visiva. Lo stato delle entità di Home Assistant resta quello di riferimento per l'inserimento all'uscita.",
          "coordinatesAvailable": "Coordinate disponibili",
          "coordinatesUnavailable": "Coordinate non disponibili",
          "mapPreviewLimited": "Anteprima della mappa limitata",
          "nativeRendererUnavailable": "Rendering nativo della mappa non disponibile",
          "fallbackDiagram": "Schema della posizione della zona Casa",
          "retryRenderer": "Riprova il rendering della mappa",
          "copySafeDiagnostics": "Copia la diagnostica sicura",
          "copied": "Copiato",
          "refreshState": "Aggiorna lo stato in tempo reale",
          "profileSelector": "Profilo in prova",
          "allProfiles": "Tutti i profili",
          "trackedByRubise": "Monitorato da RUBISE",
          "trackedByProfile": "Monitorato da {profile}",
          "diagnosticsOnly": "Solo diagnostica",
          "lastUpdated": "Ultimo aggiornamento",
          "updatedSeconds": "Aggiornato {seconds} s fa",
          "updatedMinutes": "Aggiornato {minutes} min fa",
          "updatedHours": "Aggiornato {hours} h fa",
          "updatedDays": "Aggiornato {days} giorni fa",
          "unknownAge": "Ultimo aggiornamento sconosciuto",
          "accuracy": "Precisione +/- {meters} m",
          "notStored": "Le posizioni in tempo reale sono mostrate solo in questa anteprima di configurazione e RUBISE non le conserva.",
          "noProfiles": "Nessun profilo di uscita del telefono attivo è ancora configurato.",
          "noEntities": "Nessuna entità con posizione è visibile per questa selezione.",
          "noMarkerExplanation": "L'inserimento all'uscita può comunque usare lo stato In casa/Fuori casa, ma non è disponibile alcun indicatore in tempo reale.",
          "visualOnly": "Schema diagnostico",
          "insideVisual": "Visivamente dentro la zona Casa",
          "outsideVisual": "Visivamente fuori dalla zona Casa",
          "mapUnavailable": "Anteprima della mappa non disponibile. L'inserimento all'uscita del telefono non ne risente.",
          "diagnosticListAvailable": "L'elenco diagnostico in tempo reale è ancora disponibile e non verrà eseguita alcuna azione sull'allarme.",
          "readinessResult": "Esito della verifica di idoneità",
          "simulationResult": "Simulazione di uscita",
          "unnamedProfile": "Profilo senza nome",
          "stale": "Non aggiornato",
          "states": {
            "home": "In casa",
            "not_home": "Fuori casa",
            "away": "Fuori casa",
            "unknown": "Sconosciuto",
            "unavailable": "Non disponibile",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Istantanea storica",
          "historicalDiagnosticSnapshot": "Istantanea diagnostica storica. Lo stato in tempo reale di Home Assistant resta quello di riferimento.",
          "takeoverPending": "Il {{time}} questo dispositivo ha verificato una riconnessione da parte di un altro utente di Home Assistant. Nessuna autorità è stata trasferita. Controlla l'account e revoca questa registrazione se la modifica non era prevista.",
          "orphanedTransport": "Non è stato possibile eliminare automaticamente il vecchio trasporto mobile_app di Home Assistant, ora sostituito. Non ha alcuna autorità in RUBISE; durante la manutenzione rimuovi la vecchia voce di dispositivo di Home Assistant.",
          "denyRoleRequest": "Rifiuta la richiesta di ruolo",
          "roleRequestPending": "Ruolo richiesto: {{role}}. I comandi dell'allarme restano sospesi finché questa richiesta non viene risolta nella configurazione del dispositivo.",
          "denyRoleConfirm": "Rifiutare la richiesta per {{role}}? Il ruolo approvato attuale e la registrazione del dispositivo verranno mantenuti."
        },
        "graceRadiusSummary": "+ {distance} {unit} di margine sulla mappa",
        "units": {
          "meters": "Metri",
          "feet": "Piedi",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Inserisci automaticamente",
          "quickArmPrompt": "Invia notifica di inserimento rapido",
          "monitorOnly": "Solo monitoraggio",
          "help": "Scegli cosa succede quando termina il periodo di tolleranza dell'uscita e tutti i controlli di sicurezza sono superati."
        },
        "noNotificationDestination": "Nessun dispositivo di notifica è ancora configurato.",
        "quickArm": {
          "title": "Notifica di inserimento rapido",
          "description": "Invia alla persona che esce un pulsante di notifica invece di inserire automaticamente.",
          "requirePin": "Richiedi il PIN",
          "noPin": "Non richiedere il PIN",
          "noPinWarning": "L'inserimento rapido senza PIN consente a questo dispositivo di richiedere la modalità di inserimento selezionata senza digitare un PIN. Usalo solo su un dispositivo personale fidato.",
          "noPinAck": "Ho capito che questo dispositivo fidato può richiedere questa modalità di inserimento senza PIN durante l'episodio di uscita in corso."
        },
        "confirmation": {
          "title": "Conferma dell'inserimento",
          "description": "Scegli chi riceve il risultato dopo che una richiesta di inserimento all'uscita riesce o viene bloccata.",
          "phoneArmingDevices": "Tutti i telefoni con inserimento da telefono",
          "initiatorOnly": "Solo il dispositivo di uscita o che ha avviato l'azione",
          "initiatorPlusSelected": "Dispositivo di uscita o che ha avviato l'azione, più i destinatari selezionati",
          "selectedRecipients": "Solo i destinatari selezionati",
          "allEnabledDevices": "Tutti i dispositivi di notifica attivi"
        },
        "blockedRoute": {
          "off": "Disattivato",
          "initiatorOnly": "Solo il dispositivo di uscita o che ha avviato l'azione",
          "fallback": "Destinatari di riserva selezionati"
        },
        "notificationRouting": {
          "title": "Instradamento delle notifiche",
          "description": "Scegli dove RUBISE invia, per questo profilo, le richieste di inserimento rapido e gli esiti dell'inserimento all'uscita.",
          "required": "Questo profilo richiede una destinazione di notifica prima di poter essere attivato.",
          "help": "I profili con inserimento automatico e con inserimento rapido avvisano sempre il dispositivo di uscita interessato o il percorso selezionato. I profili di solo monitoraggio possono restare silenziosi.",
          "enabledDevices": "dispositivi attivi"
        },
        "reliability": {
          "title": "Affidabilità della posizione",
          "description": "Controlli facoltativi per i telefoni che sembrano bloccati su In casa perché Home Assistant non ha ricevuto un aggiornamento recente. Questi controlli non inseriscono mai l'allarme da soli.",
          "summary": "controllo dopo {minutes} min",
          "staleHomeVerification": "Verifica gli aggiornamenti di In casa non recenti",
          "staleHomeHelp": "Quando il telefono selezionato è ancora In casa ma non si aggiorna da un po', RUBISE può chiedere a un dispositivo con App Companion compatibile un aggiornamento recente della posizione.",
          "maxHomeAgeMinutes": "Età massima dell'aggiornamento In casa (minuti)",
          "minRefreshIntervalMinutes": "Intervallo minimo tra gli aggiornamenti (minuti)",
          "responseWindowSeconds": "Finestra di risposta (secondi)",
          "lateWindowMinutes": "Finestra di risposta tardiva (minuti)",
          "wifiHint": "Usa la disconnessione dal Wi-Fi come indizio per l'aggiornamento",
          "wifiHintHelp": "Solo un indizio facoltativo. Un cambio dello stato del Wi-Fi può richiedere un aggiornamento recente del telefono, ma non conta mai come uscita.",
          "wifiStatusEntity": "Entità dello stato del Wi-Fi",
          "wifiHintNotice": "Usa un sensore binario o un aiutante che rappresenti lo stato della connessione Wi-Fi. Non è mai un attivatore dell'inserimento.",
          "notifyOnStale": "Notifica quando l'aggiornamento di In casa non è più recente",
          "notifyOnRefreshFailure": "Notifica quando una richiesta di aggiornamento non riesce",
          "notifyOnRecovery": "Notifica quando un tracker non aggiornato si riprende",
          "requestLocationUpdate": "Richiedi l'aggiornamento della posizione del telefono",
          "testAction": "Prova l'affidabilità",
          "testResult": "Prova di affidabilità",
          "refreshResult": "Richiesta di aggiornamento della posizione",
          "refreshRequested": "Aggiornamento della posizione di Companion richiesto. Attesa fino a {seconds} s per un aggiornamento tempestivo del tracker; le risposte tardive vengono comunque associate in seguito.",
          "diagnosticOnly": "Il risultato di un aggiornamento è solo diagnostico. L'inserimento richiede comunque un normale passaggio da In casa a Fuori casa.",
          "fullTestAction": "Esegui la prova completa dell'aggiornamento della posizione di Companion",
          "fullTestRunning": "Prova completa dell'aggiornamento in corso. Può attendere fino a {seconds} s una risposta tempestiva del tracker.",
          "target": "Destinazione: {target}",
          "commandLabel": "Comando: {command}",
          "stagePreflight": "Controllo preliminare",
          "stageNotify": "Chiamata al servizio notify",
          "stageReceipt": "Ricezione di Companion",
          "stageUpdateTrigger": "Ultima attivazione dell'aggiornamento",
          "stageTracker": "Aggiornamento del tracker",
          "stageResult": "Risultato",
          "stagePassed": "Superato",
          "notifyAccepted": "Accettato da Home Assistant tramite {service}.",
          "receiptRequested": "Conferma di ricezione richiesta. La Cronologia delle notifiche mostrerà se un evento di ricezione di Companion corrispondeva a questo comando.",
          "receiptNotRequested": "Per questa destinazione non è stata richiesta la conferma di ricezione.",
          "triggerEntitiesWatched": "{count} possibili sensori di ultima attivazione dell'aggiornamento monitorati.",
          "triggerUnavailable": "Nessun sensore di ultima attivazione dell'aggiornamento di Companion è associato in modo sicuro a questo profilo.",
          "trackerTimely": "Il tracker si è aggiornato entro la finestra tempestiva dopo {seconds} s.",
          "trackerLate": "Il tracker si è aggiornato in ritardo, dopo {seconds} s.",
          "noTimelyResponse": "Nessun aggiornamento del tracker osservato entro {seconds} s. Le risposte tardive sono ancora monitorate.",
          "noResponse": "Nessun aggiornamento del tracker osservato prima che scadesse la finestra di risposta tardiva di {minutes} minuti.",
          "waitingForTracker": "In attesa fino a {seconds} s di un aggiornamento tempestivo del tracker.",
          "watchedTrackers": "Entità di risposta del tracker monitorate: {entities}"
        },
        "history": {
          "title": "Cronologia delle attività di uscita del telefono",
          "description": "Decisioni recenti dell'inserimento all'uscita del telefono, aggiornamenti dei tracker, richieste di aggiornamento, periodi di tolleranza ed esiti degli inserimenti. Questo registro è solo diagnostico e non controlla mai l'inserimento.",
          "unavailable": "La cronologia delle attività di uscita del telefono è temporaneamente non disponibile.",
          "capacityWarning": "I record meno recenti delle attività di uscita del telefono sono stati eliminati perché è stato raggiunto il limite di sicurezza.",
          "retention": "Conservazione",
          "retentionHelp": "I record vengono eliminati automaticamente dopo il periodo di conservazione selezionato.",
          "days": "{count} giorni",
          "coordinatePolicy": "Istantanee delle coordinate",
          "coordinatePolicyHelp": "Il valore predefinito è nessuna. Le istantanee approssimate ed esatte sono dati facoltativi per la risoluzione dei problemi e non vengono mai mostrate nella cronologia complessiva, nelle notifiche o nei log.",
          "detailedUpdates": "Registra gli aggiornamenti dettagliati dei tracker",
          "detailedUpdatesHelp": "Se attivo, oltre all'attività riepilogativa vengono conservate le osservazioni significative degli aggiornamenti dei tracker.",
          "coordinateScope": "Ambito di acquisizione delle coordinate",
          "profileSection": "Cronologia delle attività",
          "profileSectionHelp": "Scegli se questo profilo registra aggiornamenti aggiuntivi dei tracker o sostituisce il criterio globale delle istantanee delle coordinate.",
          "profileDetailedUpdates": "Registra gli aggiornamenti dettagliati per questo profilo",
          "profileDetailedUpdatesHelp": "Usalo quando analizzi un solo telefono o una sola persona, senza attivare l'acquisizione dettagliata per tutti i profili.",
          "profileCoordinatePolicy": "Criterio delle istantanee delle coordinate del profilo",
          "profileCoordinatePolicyHelp": "Globale usa l'impostazione della cronologia delle attività di uscita del telefono valida per tutto il sistema.",
          "clearConfirm": "Svuotare la cronologia delle attività di uscita del telefono? La cronologia dell'allarme, la cronologia delle notifiche e le impostazioni dei profili non vengono toccate.",
          "retry": "Riprova",
          "downloadSnapshot": "Scarica l'istantanea della cronologia",
          "downloadSnapshotFailed": "Non è stato possibile scaricare l'istantanea della cronologia delle attività di uscita del telefono.",
          "downloadSnapshotPrivacy": "Questa istantanea diagnostica contiene solo la vista complessiva sicura della cronologia. Non include coordinate esatte, PIN, tag, credenziali, token di notifica né payload grezzi dei tracker.",
          "clear": "Svuota la cronologia delle attività",
          "loadMore": "Carica altro",
          "noRecords": "Nessun record di attività di uscita del telefono corrisponde a questa vista.",
          "unknownProfile": "Profilo sconosciuto",
          "noReason": "Non è stato registrato alcun motivo aggiuntivo.",
          "coordinatesStored": "Istantanea delle coordinate conservata",
          "coordinatesHidden": "Nessuna istantanea delle coordinate",
          "coordinatesHiddenHelp": "Le coordinate sono disattivate per questo record, non sono disponibili da Home Assistant oppure sono nascoste dalle impostazioni.",
          "coordinateSnapshotVisible": "L'istantanea delle coordinate è visibile solo in questa vista di dettaglio perché è stata attivata esplicitamente.",
          "ranges": {
            "1": "Ultime 24 ore",
            "7": "Ultimi 7 giorni",
            "30": "Ultimi 30 giorni",
            "90": "Ultimi 90 giorni"
          },
          "filters": {
            "timeRange": "Intervallo di tempo",
            "profile": "Profilo",
            "entity": "Persona o tracker",
            "category": "Categoria",
            "outcome": "Esito",
            "detailLevel": "Dettaglio",
            "coordinates": "Coordinate",
            "allProfiles": "Tutti i profili",
            "allEntities": "Tutte le persone e i tracker",
            "allCategories": "Tutte le categorie",
            "allOutcomes": "Tutti gli esiti",
            "allDetails": "Riepilogo e dettagli",
            "allCoordinates": "Tutti gli stati delle coordinate",
            "withCoordinates": "Con istantanea delle coordinate",
            "withoutCoordinates": "Senza istantanea delle coordinate",
            "clear": "Azzera i filtri"
          },
          "summary": {
            "total": "{count} in totale",
            "success": "{count} riusciti",
            "failure": "{count} non riusciti",
            "blocked": "{count} bloccati",
            "cancelled": "{count} annullati",
            "with_coordinates": "{count} con coordinate"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Aggiornamento della posizione",
            "episode": "Episodio di uscita",
            "grace": "Periodo di tolleranza",
            "arm": "Richiesta di inserimento",
            "quick_arm": "Inserimento rapido",
            "profile": "Profilo",
            "system": "Sistema"
          },
          "outcomes": {
            "success": "Riuscito",
            "failure": "Non riuscito",
            "blocked": "Bloccato",
            "skipped": "Saltato",
            "cancelled": "Annullato",
            "info": "Info",
            "pending": "In attesa",
            "no_timely_response": "Nessuna risposta tempestiva",
            "no_response": "Nessuna risposta"
          },
          "detailLevels": {
            "summary": "Riepilogo",
            "detailed": "Dettagliato"
          },
          "coordinatePolicies": {
            "global": "Usa l'impostazione globale",
            "none": "Non memorizzare le coordinate",
            "approximate": "Memorizza istantanee approssimate",
            "exact": "Memorizza istantanee esatte"
          },
          "coordinateScopes": {
            "significant": "Solo eventi significativi",
            "detailed": "Aggiornamenti riepilogativi e dettagliati"
          },
          "events": {
            "tracker_state_changed": "Stato del tracker cambiato",
            "tracker_update_observed": "Aggiornamento del tracker osservato",
            "tracker_stale_detected": "Il tracker non si aggiorna da troppo tempo",
            "tracker_recovered": "Il tracker è tornato aggiornato",
            "wifi_hint_detected": "Rilevato indizio di uscita dal Wi-Fi",
            "wifi_hint_ignored": "Indizio di uscita dal Wi-Fi ignorato",
            "location_refresh_planned": "Aggiornamento della posizione pianificato",
            "location_refresh_preflight_blocked": "Aggiornamento della posizione bloccato dal controllo preliminare",
            "location_refresh_requested": "Aggiornamento della posizione richiesto",
            "location_refresh_accepted": "Aggiornamento della posizione accettato",
            "location_refresh_failed": "Aggiornamento della posizione non riuscito",
            "location_refresh_receipt_confirmed": "Ricezione dell'aggiornamento della posizione confermata",
            "location_refresh_command_accepted": "Comando di aggiornamento della posizione accettato",
            "location_refresh_command_failed": "Comando di aggiornamento della posizione non riuscito",
            "location_refresh_update_trigger_observed": "Osservata l'attivazione dell'aggiornamento della posizione",
            "location_refresh_tracker_response_timely": "Osservata risposta tempestiva del tracker",
            "location_refresh_tracker_response_late": "Osservata risposta tardiva del tracker",
            "location_refresh_no_timely_response": "Nessuna risposta tempestiva",
            "location_refresh_command_received_no_tracker_yet": "Comando ricevuto, in attesa del tracker",
            "location_refresh_phone_ack_no_tracker_update": "Il telefono ha confermato ma il tracker non si è aggiornato",
            "location_refresh_no_phone_ack": "Nessuna conferma dal telefono",
            "location_refresh_no_response_final": "Nessuna risposta prima della scadenza della finestra tardiva",
            "location_refresh_paused_alarm_not_disarmed": "Aggiornamento della posizione in pausa perché l'allarme non è disinserito",
            "location_refresh_response_fresh": "Osservato un aggiornamento recente della posizione",
            "location_refresh_response_late": "Osservato un aggiornamento tardivo della posizione",
            "location_refresh_no_response": "Nessuna risposta all'aggiornamento della posizione",
            "departure_episode_started": "Episodio di uscita avviato",
            "departure_grace_started": "Periodo di tolleranza dell'uscita avviato",
            "departure_grace_cancelled": "Periodo di tolleranza dell'uscita annullato",
            "departure_grace_completed": "Periodo di tolleranza dell'uscita completato",
            "quick_arm_prompt_sent": "Richiesta di inserimento rapido inviata",
            "quick_arm_action_used": "Azione di inserimento rapido usata",
            "auto_arm_requested": "Inserimento automatico richiesto",
            "arm_request_accepted": "Richiesta di inserimento accettata",
            "arm_request_blocked": "Richiesta di inserimento bloccata",
            "arm_request_failed": "Richiesta di inserimento non riuscita",
            "arm_request_skipped_already_armed": "Richiesta di inserimento saltata perché l'allarme era già inserito",
            "profile_paused": "Profilo in pausa",
            "profile_resumed": "Profilo ripreso",
            "profile_needs_attention": "Il profilo richiede attenzione",
            "history_capacity_cleanup": "Pulizia per capacità della cronologia"
          },
          "detailTitle": "Dettagli dell'attività di uscita del telefono",
          "detail": {
            "event": "Evento",
            "time": "Ora",
            "outcome": "Esito",
            "profile": "Profilo",
            "entity": "Persona o tracker",
            "state": "Cambio di stato",
            "category": "Categoria",
            "detailLevel": "Livello di dettaglio",
            "reason": "Motivo",
            "coordinates": "Istantanea delle coordinate",
            "safeSummaryParams": "Dati riepilogativi sicuri",
            "safeDiagnostics": "Diagnostica sicura",
            "privacyNote": "Questa vista di dettaglio non memorizza mai PIN, tag, credenziali, token di notifica né payload grezzi dei tracker. Le istantanee delle coordinate compaiono solo se attivate esplicitamente."
          },
          "disabledNotice": "La cronologia delle attività di uscita del telefono è in pausa. L'inserimento all'uscita del telefono funziona normalmente, ma le nuove attività diagnostiche non vengono registrate.",
          "enabled": "Registra la cronologia delle attività di uscita del telefono",
          "enabledHelp": "Conserva una breve cronologia diagnostica di cambi di presenza, richieste di aggiornamento, periodi di tolleranza ed esiti dell'inserimento all'uscita.",
          "longRetentionConfirm": "Una conservazione lunga può rivelare le routine del nucleo familiare e far crescere rapidamente l'archivio. Continuare con questo periodo di conservazione?",
          "exactCoordinatesConfirm": "Le istantanee della posizione esatta possono rivelare gli spostamenti del nucleo familiare e sono conservate in locale fino alla pulizia. Attivare la memorizzazione delle coordinate esatte?",
          "viewOnMap": "Vedi sulla mappa di prova della zona Casa",
          "open": "Apri la cronologia delle attività",
          "modalTitle": "Cronologia delle attività di uscita del telefono",
          "modalDescription": "Controlla gli aggiornamenti recenti dei tracker, le richieste di aggiornamento, i periodi di tolleranza e gli esiti dell'inserimento all'uscita senza caricare l'intero registro nella pagina principale.",
          "settings": "Impostazioni della cronologia",
          "advancedFilters": "Filtri",
          "calendarView": "Vista calendario",
          "monthPrevious": "Mese precedente",
          "monthNext": "Mese successivo",
          "calendarUnavailable": "La vista calendario è temporaneamente non disponibile.",
          "coordinateMarker": "{count} posizione",
          "selectedDay": "Giorno selezionato: {day}",
          "noActivityForDay": "Per questo giorno non è stata registrata alcuna attività di uscita del telefono.",
          "lastActivity": "Ultima attività",
          "noRecentActivity": "Nessuna attività recente",
          "viewActivity": "Vedi l'attività",
          "closeDetail": "Chiudi il dettaglio",
          "weekdays": {
            "sun": "Dom",
            "mon": "Lun",
            "tue": "Mar",
            "wed": "Mer",
            "thu": "Gio",
            "fri": "Ven",
            "sat": "Sab"
          }
        },
        "warning": {
          "title": "La posizione del telefono può arrivare in ritardo",
          "body": "L'inserimento all'uscita del telefono dipende dagli aggiornamenti di presenza di Home Assistant. I telefoni possono ritardare gli aggiornamenti GPS in background a causa di batteria, dati mobili, sistema operativo o limiti dell'App Companion. Prova questa funzione con il tuo telefono prima di farci affidamento.",
          "learnMore": "Apri la guida di configurazione e prova",
          "dismissForever": "Non mostrare più",
          "dismissConfirmBody": "Nascondere questo avviso sull'affidabilità dell'inserimento all'uscita del telefono? Puoi mostrarlo di nuovo da Sistema > Impostazioni dell'interfaccia."
        },
        "departureSystem": {
          "peerRefresh": "Chiedi agli altri telefoni una posizione aggiornata quando qualcuno esce",
          "peerRefreshHelp": "L'inserimento attende fino a 60 secondi dopo il periodo di tolleranza le loro risposte. I telefoni con gli aggiornamenti di posizione disattivati non vengono mai interpellati.",
          "state": {
            "home": "In casa",
            "away": "Fuori casa",
            "unknown": "Sconosciuto",
            "absent": "Assente"
          },
          "unknownPhone": "un telefono",
          "wifiModes": {
            "wifi_only": "Solo Wi-Fi",
            "wifi_or_location": "Wi-Fi o posizione",
            "wifi_and_location": "Wi-Fi e posizione (più sicuro)"
          },
          "householdTitle": "Controllo del nucleo familiare",
          "reportingZones": "Solo aggiornamenti di zona",
          "createdOn": "Creato su {name}",
          "reportingOff": "Aggiornamenti di posizione disattivati",
          "exempt": "Ignora il controllo del nucleo familiare",
          "extraPeople": "Conta anche queste persone:",
          "reportingInterval": "Aggiornamenti ogni {minutes} min",
          "homeNetworks": "{count} reti Wi-Fi di casa",
          "departureGrace": "Raggio di uscita: {meters} m",
          "wifiArming": "Inserimento con il Wi-Fi di casa",
          "exemptLabel": "Inserisci anche se ci sono altri in casa",
          "wifiGrace": "Minuti fuori dal Wi-Fi di casa",
          "unknownAsHome": "Considera in casa i membri con posizione sconosciuta",
          "wifiOnlyAckRequired": "Conferma l'avviso su Solo Wi-Fi prima di salvare.",
          "exemptAckRequired": "Conferma l'avviso sul controllo del nucleo familiare prima di salvare.",
          "wifiOnlyAck": "Ho capito il rischio di inserire l'allarme basandosi solo sul Wi-Fi",
          "exemptAck": "Ho capito che questa regola può inserire l'allarme con persone all'interno",
          "unknownAsHomeWarning": "Se è attivo, un telefono spento o offline blocca ogni regola di uscita.",
          "exemptHelp": "Salta il controllo del nucleo familiare per questa regola. Usalo solo per le modalità Casa o Notte.",
          "householdOffWarning": "Il controllo del nucleo familiare è disattivato: ogni regola inserisce l'allarme per conto proprio, anche se qualcun altro è ancora in casa.",
          "wifiArmingHelp": "{name} segnala quando esce dal Wi-Fi di casa. RUBISE decide e applica comunque ogni controllo del nucleo familiare.",
          "wifiOnlyWarning": "Il Wi-Fi può cadere per molti motivi, ad esempio il riavvio del router o un segnale debole. Con Solo Wi-Fi, il periodo di tolleranza è l'unica protezione.",
          "householdHelp": "Le regole di uscita non inseriscono l'allarme finché un'altra persona monitorata da RUBISE è in casa. Contano tutte le persone controllate da una regola, più quelle che selezioni qui."
        },
        "pausedAbsent": "In pausa: assente"
      },
      "operationalStates": {
        "active": "Pronta",
        "suspended": "Sospesa",
        "needs_attention": "Richiede attenzione",
        "invalid": "Non valida"
      },
      "issues": {
        "invalid_name": "Il nome non è valido",
        "invalid_alarm_action": "L'azione di allarme non è valida",
        "days_required": "Seleziona almeno un giorno della settimana",
        "action_target_removed": "Una destinazione di azione è stata rimossa",
        "invalid_time": "L'orario pianificato non è valido",
        "approval_schedule_changed": "Le modifiche alla pianificazione hanno revocato l'approvazione",
        "recipe_changed_while_suspended": "La ricetta è cambiata mentre era sospesa",
        "approval_required": "Serve l'approvazione di un amministratore",
        "approval_revoked": "L'approvazione dell'amministratore è stata revocata",
        "action_target_purged": "Una destinazione di azione è stata eliminata definitivamente",
        "invalid_timezone": "Il fuso orario non è un fuso orario IANA valido",
        "scheduled_disarm_not_allowed": "Il disinserimento pianificato non è stato consentito esplicitamente",
        "legacy_pin_migration_review_required": "Serve una verifica dopo la rimozione dell'autorità del PIN memorizzato (legacy)",
        "action_required": "Aggiungi almeno un'azione",
        "invalid_start_time": "L'orario di inizio non è valido",
        "action_target_disabled": "Una destinazione di azione è disattivata",
        "invalid_mode_filter": "Il limite della modalità dell'allarme non è valido",
        "id_required": "Manca l'identificatore della ricetta",
        "invalid_trigger_state": "Uno stato di attivazione non è supportato",
        "invalid_action": "La definizione dell'azione non è valida",
        "trigger_states_required": "Seleziona almeno uno stato dell'allarme o una regola di avviso del sensore",
        "invalid_json_payload": "I dati dell'azione non sono JSON valido",
        "json_payload_must_be_object": "I dati dell'azione devono essere un oggetto JSON",
        "invalid_event_action": "L'azione di evento personalizzato non è valida",
        "invalid_service_action": "L'azione del servizio di Home Assistant non è valida",
        "too_many_actions": "La ricetta contiene troppe azioni",
        "action_payload_too_large": "I dati dell'azione superano il limite di dimensione",
        "no_end_action": "Un orario di fine richiede un'azione di fine esplicita",
        "missing_event_type": "Il nome dell'evento personalizzato manca o non è valido",
        "manual_action_acknowledgement_required": "Un'azione di compatibilità richiede la conferma di un amministratore",
        "invalid_days": "Giorni non validi",
        "invalid_delay_seconds": "Ritardo non valido",
        "invalid_cooldown_seconds": "Pausa non valida",
        "invalid_date_range": "Intervallo di date non valido",
        "invalid_time_window": "Fascia oraria non valida",
        "invalid_random_offset": "Scostamento casuale non valido",
        "invalid_recurrence": "Impostazione di ripetizione non valida",
        "nobody_home_requires_arm": "Il controllo “nessuno in casa” vale solo per l'inserimento",
        "invalid_sensor_alert_rule_ids": "Una regola di avviso del sensore collegata non è valida",
        "too_many_sensor_alert_rules": "Collega al massimo 16 regole di avviso del sensore"
      },
      "confirmDelete": "Eliminare {{name}}? Verrà rimosso anche il suo stato di esecuzione.",
      "testUnnamedRecipe": "questa ricetta",
      "testLiveConfirm": "Questa è una prova reale di {{name}} ed eseguirà {{count}} azioni reali. Potrebbe far funzionare le apparecchiature collegate o cambiare lo stato dell'allarme. Continuare?",
      "testLiveConfirm_one": "Questa è una prova reale di {{name}} ed eseguirà {{count}} azione reale. Potrebbe far funzionare le apparecchiature collegate o cambiare lo stato dell'allarme. Continuare?",
      "time": {
        "automaticTimezone": "Usa automaticamente l'ora di Home Assistant ({{timezone}}). Le modifiche al fuso orario e al formato a 12/24 ore si applicano senza modificare questa pianificazione."
      },
      "dateRange": {
        "from": "Dal",
        "to": "Al",
        "label": "Limita alle date",
        "badge": "{{start}} – {{end}}",
        "help": "Viene eseguita solo tra queste date, poi si disattiva da sola."
      },
      "results": {
        "skipped_by_user": "Saltata",
        "cooldown_active": "Pausa",
        "household_home": "Qualcuno era in casa",
        "householdHomeNamed": "{{name}} era in casa",
        "outside_schedule": "Fuori dai giorni o dagli orari previsti",
        "mode_filter_inactive": "La modalità dell'allarme non corrispondeva",
        "missed_while_offline": "Persa mentre Home Assistant era offline",
        "household_unavailable": "La presenza del nucleo familiare non era disponibile",
        "state_changed_during_delay": "Lo stato dell'allarme è cambiato durante il ritardo",
        "household_unknown": "La posizione di un membro del nucleo familiare era sconosciuta",
        "action_target_not_registered": "Il dispositivo non è stato aggiunto in Dispositivi → Azioni di allarme",
        "action_target_unavailable": "Il dispositivo non è disponibile",
        "action_capability_changed": "Il dispositivo non supporta più questa azione",
        "action_confirmation_required": "L'azione deve essere confermata nella ricetta",
        "action_target_excluded": "Il dispositivo è stato rimosso da Azioni di allarme",
        "action_validation_failed": "Le impostazioni dell'azione non sono adatte al dispositivo",
        "incomplete_action": "Un'azione è incompleta",
        "service_call_timeout": "Home Assistant non ha confermato l'azione in tempo"
      },
      "repeat": {
        "once": "Una volta",
        "date": "Data",
        "label": "Ripeti",
        "weekly": "Ogni settimana",
        "onceOn": "Una volta il {{date}}",
        "dateRequired": "Scegli la data di esecuzione.",
        "onceHelp": "Viene eseguita una sola volta in questa data, poi si disattiva da sola. In seguito puoi riattivarla."
      },
      "runOnce": {
        "rearm": "Riattiva",
        "badge": "Una sola esecuzione",
        "label": "Esegui una volta, poi disattiva",
        "help": "Si disattiva da sola dopo la prossima esecuzione riuscita. Riattivala per usarla di nuovo."
      },
      "skip": {
        "undo": "Annulla il salto",
        "skipNext": "Salta la prossima esecuzione",
        "skipping": "Salta il {{date}}"
      },
      "nobodyHome": {
        "badge": "Nessuno in casa",
        "label": "Solo quando non c'è nessuno in casa",
        "help": "Usa il nucleo familiare di Uscita del telefono, oppure tutte le persone di Home Assistant se non ce n'è uno. Se qualcuno è in casa, o se la presenza non può essere verificata, non viene inserito nulla."
      },
      "randomOffset": {
        "badge": "Casuale ±{{minutes}} min",
        "label": "Scostamento casuale (minuti)",
        "help": "Sposta ogni inizio e ogni fine fino a questo numero di minuti, in modo diverso ogni giorno, perché la casa non sembri automatizzata. 0 lo disattiva."
      },
      "reactionLimits": {
        "title": "Quando reagire",
        "delay": "Ritardo (secondi)",
        "delayBadge": "Dopo {{seconds}} s",
        "cooldown": "Pausa (minuti)",
        "mode": "Solo se inserito come",
        "cooldownBadge": "Pausa {{minutes}} min",
        "window": "Solo tra questi orari",
        "windowHelp": "La fascia può attraversare la mezzanotte.",
        "modeHelp": "Controlla la modalità in cui è stato inserito l'allarme.",
        "delayHelp": "Con un ritardo, le azioni vengono eseguite solo se alla fine del ritardo l'allarme è ancora nello stesso stato.",
        "sensorAlertNote": "Per un avviso del sensore, la modalità è quella attuale dell'allarme, e Solo con allarme disinserito vale mentre l'allarme è disinserito. Dopo un ritardo, le azioni vengono eseguite se la reazione è ancora attiva e ancora collegata alla regola."
      },
      "errors": {
        "invalid_recurrence": "Scegli un'impostazione di ripetizione valida.",
        "no_next_run": "Non c'è nessuna prossima esecuzione da saltare.",
        "date_range_in_past": "Quell'intervallo di date è già terminato.",
        "invalid_delay_seconds": "Il ritardo deve essere compreso tra 0 e 3600 secondi.",
        "invalid_time_window": "Scegli orari di inizio e di fine diversi.",
        "once_date_in_past": "Quella data e quell'ora sono già passate.",
        "invalid_cooldown_seconds": "La pausa deve essere compresa tra 0 e 1440 minuti.",
        "invalid_random_offset": "Lo scostamento casuale deve essere compreso tra 0 e 60 minuti.",
        "invalid_date_range": "Scegli una data di inizio uguale o precedente a quella di fine.",
        "scheduler_unavailable": "Il pianificatore non è ancora in esecuzione. Riprova tra un momento.",
        "nobody_home_requires_arm": "“Solo quando non c'è nessuno in casa” vale solo per l'inserimento.",
        "smart_arm_rule_revision_conflict": "Questa regola è stata modificata altrove, ad esempio nella RUBISE App. Ricarica e riprova."
      }
    },
    "system": {
      "statistics": "Statistiche",
      "sensors": "Sensori",
      "zones": "Zone",
      "alertRules": "Regole degli avvisi",
      "users": "Utenti",
      "uiSettings": "Impostazioni UI",
      "panelLanguage": "Lingua del pannello",
      "panelLanguageHelp": "Si applica ai pannelli RUBISE Home Alarm e Cronologia dell'allarme. I dispositivi di notifica mantengono la propria lingua.",
      "ui": {
        "clockFormat": {
          "label": "Formato dell'ora",
          "description": "Controlla come vengono mostrati gli orari nei pannelli di RUBISE Home Alarm. L'esecuzione delle pianificazioni usa comunque l'ora locale di Home Assistant.",
          "options": {
            "auto": "Automatico",
            "24h": "24 ore",
            "12h": "12 ore"
          }
        }
      },
      "historyAppearance": {
        "title": "Aspetto della Cronologia dell'allarme",
        "description": "Scegli il tema di colori usato dal pannello nativo Cronologia dell'allarme. La modalità chiara e quella scura continuano a cambiare dinamicamente all'interno della Cronologia dell'allarme.",
        "theme": {
          "label": "Tema della Cronologia dell'allarme",
          "description": "Controlla solo i colori e gli effetti visivi del pannello nativo Cronologia dell'allarme.",
          "options": {
            "blue": "Blu / Predefinito",
            "noir": "Noir",
            "red": "Rosso",
            "gold": "Oro",
            "green": "Verde",
            "pink": "Rosa",
            "barebones": "Essenziale"
          },
          "optionDescriptions": {
            "blue": "Tema blu predefinito di RUBISE, con tavolozza scura blu/indaco e tavolozza chiara ciano.",
            "noir": "Tavolozze nere e in scala di grigi con una tinta minima.",
            "red": "Tavolozza scura rosso vino e tavolozza chiara rosso scarlatto.",
            "gold": "Tavolozza scura oro miele e tavolozza chiara giallo dorato.",
            "green": "Tavolozza scura verde smeraldo e tavolozza chiara verde lime.",
            "pink": "Tavolozza scura rosa lampone e tavolozza chiara rosa fragola.",
            "barebones": "Modalità veloce con tavolozze chiare e scure complete e con ombre, bagliori, sfocature, gradienti e animazioni ridotti, per browser lenti o pannelli a muro."
          }
        },
        "themeUiElements": {
          "label": "Colori degli eventi del tema",
          "description": "Scegli se i controlli delle categorie di eventi mantengono colori familiari o si adattano al tema Cronologia selezionato.",
          "options": {
            "semantic": "Mantieni i colori degli eventi",
            "themed": "Adatta al tema selezionato"
          },
          "optionDescriptions": {
            "semantic": "I controlli di allarme scattato, sensore scattato, evento del sensore e inserimento/disinserimento mantengono i loro colori di categoria familiari.",
            "themed": "I controlli degli eventi si adattano al tema selezionato per un aspetto più uniforme."
          }
        },
        "note": "Questo cambia solo il pannello Cronologia dell'allarme. Non cambia il pannello di configurazione principale né il tema di Home Assistant."
      },
      "hideDisabledArmModes": "Nascondi le modalità di inserimento disattivate",
      "hideDisabledArmModesHelp": "Mostra solo le modalità attive nel pannello Riepilogo",
      "sidebarPanels": "Pannelli nella barra laterale",
      "configurationPanel": "Pannello di configurazione di RUBISE Home Alarm",
      "configurationPanelHelp": "Attiva o disattiva da Impostazioni > Dispositivi e servizi > RUBISE Home Alarm > Configura",
      "alarmHistoryPanel": "Pannello Cronologia dell'allarme",
      "reloadIntegrationHelp": "Ricarica l'integrazione per applicare le modifiche",
      "reloadIntegration": "Ricarica l'integrazione",
      "reloadPanelVisibility": "Applica le modifiche alla visibilità dei pannelli (aggiorna la pagina)",
      "integratedRfBridge": "RF Bridge integrato",
      "integratedRfBridgeEnabled": "RF Bridge integrato attivo",
      "integratedRfBridgeEnabledHelp": "Attiva l'abbinamento interno, l'acquisizione e il runtime del registro RF.",
      "consumeExternalRfBridgeEvents": "Ingresso di eventi RF esterni ritirato",
      "consumeExternalRfBridgeEventsHelp": "RUBISE non consuma più gli eventi rf_bridge_* generati dall'esterno.",
      "emitCompatRfBridgeEvents": "Emetti eventi di compatibilità esterni",
      "emitCompatRfBridgeEventsHelp": "Pubblica l'attività RF integrata convalidata come eventi rf_bridge_* documentati, per automazioni e altre integrazioni.",
      "createRfBinarySensors": "Crea entità sensore binario RF",
      "createRfBinarySensorsHelp": "Espone i sensori RF integrati come entità binary_sensor di Home Assistant.",
      "pairingWindowSeconds": "Secondi della finestra di abbinamento",
      "pairingWindowSecondsHelp": "Per quanto tempo la finestra di apprendimento resta aperta prima del periodo di tolleranza.",
      "pairingSafetyEnabled": "Finestra di sicurezza dell'abbinamento attiva",
      "pairingSafetyEnabledHelp": "Accetta un breve periodo di tolleranza per burst tardivi dopo la chiusura della finestra principale di abbinamento.",
      "pairingSafetySeconds": "Secondi della finestra di sicurezza dell'abbinamento",
      "pairingSafetySecondsHelp": "Durata del periodo di tolleranza per burst tardivi dopo la finestra principale di apprendimento.",
      "maxStoredBursts": "Numero massimo di burst conservati",
      "maxStoredBurstsHelp": "Limita il buffer di burst conservati usato per la diagnostica e il contesto di importazione.",
      "integratedRuntime": "Runtime integrato",
      "standaloneCompatRuntime": "Runtime di ingresso esterno ritirato",
      "pairedRfSensors": "Sensori RF abbinati",
      "storedBursts": "Burst conservati",
      "externalPlatforms": {
        "title": "Piattaforme esterne",
        "alarmEntity": "Entità dell'allarme",
        "pinPolicy": "Criterio del PIN per le piattaforme esterne",
        "pinPolicyHelp": "Controlla il comportamento delle chiamate al servizio alarm_control_panel di Home Assistant per HomeKit, Google Home e altre piattaforme esterne.",
        "codeRequiredForArming": "Codice richiesto per l'inserimento",
        "enabledModes": "Modalità attive",
        "configureInHomeAssistant": "Configura HomeKit e Google Home in Home Assistant, non qui.",
        "noPinWarning": "Il disinserimento senza PIN è attivo per le piattaforme esterne. Usalo solo se la tua istanza di Home Assistant, gli assistenti vocali e la rete sono completamente fidati.",
        "policies": {
          "armWithoutPin": "Inserimento senza PIN, disinserimento con PIN",
          "alwaysRequirePin": "Richiedi sempre il PIN",
          "noPinRequired": "Consenti inserimento e disinserimento senza PIN"
        }
      },
      "systemInfo": "Informazioni di sistema",
      "haVersion": "Versione di Home Assistant",
      "alarmState": "Stato dell'allarme",
      "integration": "Integrazione",
      "alwaysOn": "ATTIVO",
      "officialLanguages": "Lingue ufficiali",
      "funStyles": "Stili divertenti",
      "selectedLanguage": "Lingua selezionata: {{language}}",
      "description": "Descrizione: {{description}}",
      "panelTabs": {
        "title": "Schede del pannello",
        "description": "Scegli quali schede di configurazione compaiono nella navigazione in alto. Nascondere una scheda non disattiva la funzione né elimina le sue impostazioni.",
        "alwaysVisible": "Sempre visibile",
        "showAll": "Mostra tutte",
        "hideIntegrationManagers": "Nascondi i gestori delle integrazioni",
        "errorCannotHideAll": "Almeno una scheda configurabile deve restare visibile.",
        "errorInvalidTabs": "Uno o più ID di scheda non sono validi."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Configura la moderna scheda allarme di RUBISE nella tua dashboard di Home Assistant. L'entità allarme predefinita di Home Assistant continua a funzionare in background.",
        "profile": {
          "expert": {
            "title": "Esperto",
            "description": "Registra solo la scheda. Ideale se preferisci modificare le dashboard da solo.",
            "action": "Applica la configurazione per esperti"
          },
          "recommended": {
            "title": "Consigliata",
            "description": "Aggiungi la scheda RUBISE a Panoramica e nascondi la scheda allarme predefinita di Home Assistant dove supportato.",
            "action": "Applica la configurazione consigliata"
          },
          "compatibility": {
            "title": "Compatibilità",
            "description": "Aggiungi la scheda RUBISE ma mantieni visibile anche la scheda allarme predefinita di Home Assistant.",
            "action": "Applica la configurazione di compatibilità"
          }
        },
        "resource": {
          "title": "Risorsa della scheda",
          "register": "Registra la risorsa della Smart Card",
          "installed": "Installata",
          "missing": "Mancante",
          "needsReload": "Ricaricamento necessario",
          "manualRequired": "Configurazione manuale necessaria",
          "unknown": "Sconosciuto"
        },
        "dashboard": {
          "title": "Scheda nella dashboard",
          "add": "Aggiungi la Smart Card RUBISE a Panoramica",
          "remove": "Rimuovi la scheda creata da RUBISE",
          "added": "Aggiunta",
          "notAdded": "Non aggiunta",
          "alreadyExists": "Esiste già",
          "manualRequired": "Configurazione manuale necessaria",
          "target": "Dashboard di destinazione",
          "unknown": "Sconosciuto"
        },
        "defaultCard": {
          "title": "Scheda allarme predefinita di Home Assistant",
          "hide": "Nascondi la scheda allarme predefinita di Home Assistant",
          "show": "Mostra la scheda allarme predefinita di Home Assistant",
          "visible": "Visibile",
          "hidden": "Nascosta",
          "notSupported": "Non supportata",
          "manualRequired": "Configurazione manuale necessaria",
          "unknown": "Sconosciuto",
          "description": "Mantiene funzionanti l'entità allarme, le automazioni, i servizi e la cronologia, ma nasconde la scheda predefinita dalle dashboard Panoramica automatiche dove supportato."
        },
        "actions": {
          "check": "Controlla la configurazione",
          "copyYaml": "Copia lo YAML manuale della scheda",
          "copyResource": "Copia l'URL della risorsa",
          "copied": "Copiato",
          "openHelp": "Apri la guida alla configurazione"
        },
        "manual": {
          "title": "Configurazione manuale",
          "description": "Usa questi dettagli se Home Assistant non può aggiornare automaticamente la dashboard in modo sicuro."
        },
        "result": {
          "applied": "Configurazione della Smart Card applicata.",
          "expertApplied": "Configurazione della Smart Card per esperti applicata.",
          "recommendedApplied": "Configurazione consigliata della Smart Card applicata.",
          "compatibilityApplied": "Configurazione di compatibilità della Smart Card applicata.",
          "resourceRegistered": "Risorsa della Smart Card registrata.",
          "cardAdded": "Scheda RUBISE aggiunta a Panoramica.",
          "cardRemoved": "Scheda creata da RUBISE rimossa.",
          "defaultHidden": "Scheda allarme predefinita di Home Assistant nascosta.",
          "defaultShown": "Scheda allarme predefinita di Home Assistant mostrata.",
          "noDuplicate": "Su questa dashboard esiste già una scheda RUBISE Home Alarm.",
          "notManaged": "Questa scheda non è stata creata da RUBISE e non verrà rimossa automaticamente.",
          "manualFallback": "La configurazione automatica non è stata possibile. Puoi comunque aggiungere la scheda manualmente.",
          "notSafe": "Non è stato possibile modificare questa dashboard in modo sicuro, quindi non è stata fatta alcuna modifica automatica.",
          "reloadRequired": "Registrata",
          "copied": "Copiato",
          "copyFailed": "Copia non riuscita.",
          "statusFailed": "Non è stato possibile controllare lo stato della configurazione.",
          "actionFailed": "Azione di configurazione della Smart Card non riuscita.",
          "ok": "Fatto.",
          "registered": "Risorsa della Smart Card registrata.",
          "updated": "Risorsa della Smart Card aggiornata.",
          "removed": "Scheda creata da RUBISE rimossa.",
          "hidden": "Scheda allarme predefinita di Home Assistant nascosta.",
          "visible": "Scheda allarme predefinita di Home Assistant mostrata.",
          "notFound": "Nessuna scheda creata da RUBISE trovata.",
          "addFailed": "Non è stato possibile aggiungere automaticamente la scheda RUBISE.",
          "manualRequired": "Configurazione manuale necessaria.",
          "targetViewMissing": "La vista della dashboard di destinazione non è stata trovata.",
          "entityNotFound": "L'entità allarme non è stata trovata nel registro delle entità.",
          "notManagedOrEdited": "La scheda creata da RUBISE è stata modificata o non è stato possibile verificarla, quindi non è stata rimossa automaticamente.",
          "defaultNotHiddenCardMissing": "La scheda predefinita non è stata nascosta perché prima non è stato possibile verificare la scheda RUBISE.",
          "invalidProfile": "Profilo di configurazione della Smart Card sconosciuto."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm Card",
          "description": "Personalizza la scheda allarme RUBISE e la configurazione della dashboard dalla scheda dedicata Alarm Card.",
          "open": "Apri Alarm Card"
        }
      },
      "guidedSetup": {
        "title": "Configurazione guidata",
        "heading": "Esegui la configurazione guidata dell'allarme",
        "description": "Controlla in qualsiasi momento la lista di configurazione di base dell'allarme: utenti, zone, sensori, modalità di inserimento, notifiche, destinazioni di azione, cronologia e Smart Alarm Card.",
        "run": "Avvia la configurazione guidata",
        "lastCompleted": "Ultimo completamento: {{time}}",
        "never": "mai"
      },
      "warnings": {
        "title": "Avvisi",
        "phoneDepartureReliability": "Avviso sull'affidabilità dell'inserimento all'uscita del telefono",
        "phoneDepartureReliabilityHelp": "Mostra di nuovo l'avviso giallo di configurazione se è stato nascosto dalla pagina dell'inserimento all'uscita del telefono.",
        "showPhoneDepartureReliabilityAgain": "Mostra di nuovo l'avviso"
      },
      "storageHealth": {
        "status": "Stato",
        "needsAttention": "Richiede attenzione",
        "schema": "Schema",
        "issues": "Problemi",
        "validate": "Convalida ora",
        "notCommitted": "Non confermato",
        "classification": "Classificazione",
        "lastMigration": "Ultimo ponte legacy",
        "committed": "Confermato e verificato",
        "openRecovery": "Apri backup e ripristino",
        "downloadDiagnostics": "Scarica la diagnostica sicura",
        "loadFailed": "Lo stato dell'archiviazione è temporaneamente non disponibile.",
        "description": "Convalida in sola lettura dell'archiviazione attiva di RUBISE. La convalida non riscrive, reimposta né migra mai i dati.",
        "title": "Stato dell'archiviazione",
        "valid": "Valido",
        "recommended": "Consigliato",
        "categories": {
          "access": "Accesso all'archiviazione",
          "integrity": "Integrità dell'archiviazione",
          "general": "Convalida dell'archiviazione",
          "schema": "Schema o migrazione",
          "orphaned": "Dati orfani o legacy"
        },
        "unknownIssue": "RUBISE ha trovato una condizione dell'archiviazione da controllare.",
        "guidance": {
          "access": "Controlla i permessi di archiviazione di Home Assistant e lo spazio libero su disco, poi convalida di nuovo.",
          "orphaned": "Controlla l'elemento prima di ritirarlo. Non rimuovere l'archiviazione attiva basandoti solo sul nome.",
          "schema": "Crea un backup, poi controlla la diagnostica della migrazione prima di modificare o ritirare l'archiviazione.",
          "integrity": "Scarica la diagnostica sicura e ripristina un backup valido noto se la convalida continua a non riuscire.",
          "general": "Scarica la diagnostica sicura e controlla i dettagli della convalida prima di modificare l'archiviazione."
        },
        "retained": "Conservato",
        "notPresent": "Non presente",
        "layout": "Struttura dell'archiviazione",
        "migrationRecovery": "Recupero pre-migrazione",
        "removeMigrationRecovery": "Rimuovi il recupero della migrazione",
        "removeRecoveryFailed": "Non è stato possibile rimuovere la copia di recupero della migrazione.",
        "removeRecoveryPrompt": "Digita REMOVE MIGRATION RECOVERY per rimuovere definitivamente la copia di recupero pre-migrazione conservata.",
        "recoverAlarmState": "Recupera lo stato dell'allarme",
        "recoverAlarmStateHelp": "L'allarme è in una transizione di inserimento. Questo riprende il suo timer o completa una transizione scaduta; non inserisce mai prima della scadenza.",
        "transitionRecoveryFailed": "Non è stato possibile recuperare lo stato dell'allarme."
      },
      "navigation": {
        "interface": "Interfaccia",
        "label": "Sezioni del sistema",
        "activitySaving": "Attività e salvataggio",
        "securityRecovery": "Sicurezza e ripristino",
        "systemDiagnostics": "Sistema e diagnostica"
      },
      "help": {
        "title": "Guida alle impostazioni di sistema",
        "description": "I controlli dell'interfaccia cambiano solo la presentazione. I controlli di salvataggio e della piattaforma influiscono sul comportamento in background. Sicurezza e ripristino contiene l'amministrazione protetta, i backup, la convalida dell'archiviazione e i registri di controllo. Diagnostica contiene le informazioni di configurazione e di esecuzione. Le impostazioni di RF Bridge ora si trovano nella scheda RF Bridge."
      },
      "subtitle": "Organizza le preferenze dell'interfaccia, l'attività e il salvataggio, la sicurezza e il ripristino, e gli strumenti di diagnostica.",
      "sync": {
        "status": "Stato",
        "copyDiagnostics": "Copia la diagnostica sicura",
        "copied": "Copiato",
        "connection": "Connessione",
        "states": {
          "synchronized": "Sincronizzato",
          "reconciling": "Sincronizzazione in corso",
          "conflict": "Verifica necessaria",
          "stale": "Controllo della revisione necessario",
          "error": "Errore di sincronizzazione",
          "offline": "Offline"
        },
        "notAvailable": "Non disponibile",
        "reconcileNow": "Sincronizza ora",
        "keepLocal": "Mantieni le modifiche locali",
        "lastChecked": "Ultimo controllo della revisione",
        "lastReconciled": "Ultima riconciliazione",
        "title": "Sincronizzazione del pannello",
        "revision": "Revisione della configurazione",
        "conflictTitle": "Rilevate modifiche esterne",
        "discardLocal": "Scarta le modifiche locali e sincronizza",
        "copyFailed": "Non è stato possibile copiare la diagnostica di sincronizzazione.",
        "conflictDescription": "Questo pannello ha modifiche non salvate. Mantieni le modifiche locali le riapplica sulla configurazione più recente del server; Scarta le rimuove.",
        "description": "Mantiene aggiornati la configurazione e lo stato in tempo reale dell'allarme senza ricaricare il pannello né scartare le modifiche locali.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Accesso dalla RUBISE App",
        "help": "Solo i profili amministratore RUBISE sui telefoni personali attivi possono aprire Configurazione e Cronologia dell'allarme.",
        "allowUsers": "Consenti ai profili Utente di aprire Configurazione",
        "usersHelp": "Gli amministratori possono aprire entrambi i pannelli. Gli utenti sui telefoni personali attivi possono aprire Configurazione. Gli ospiti non hanno mai accesso.",
        "configLockRecommendation": "Questo concede l'accesso completo alla configurazione. Si consiglia il Blocco della configurazione per proteggere le modifiche. Gli ospiti non hanno mai accesso.",
        "allowUsersHistory": "Consenti ai profili Utente di aprire la Cronologia dell'allarme",
        "historyUsersHelp": "Richiede che la Cronologia dell'allarme sia attiva. L'accesso a Configurazione è separato. Gli ospiti non possono accedere.",
        "options": {
          "all": "Accesso diretto",
          "elevation": "Conferma richiesta",
          "disabled": "Non consentito"
        },
        "optionDescriptions": {
          "all": "I profili consentiti possono aprire direttamente.",
          "elevation": "Conferma con lo sblocco del telefono o con il PIN amministratore.",
          "disabled": "Non consentito"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Prima del ripristino",
          "manual": "Snapshot manuale",
          "recovery": "Snapshot di ripristino",
          "pre_import": "Prima dell'importazione",
          "scheduled": "Snapshot pianificato"
        }
      },
      "pushServices": {
        "title": "Servizi push",
        "description": "Come gli avvisi cloud raggiungono i telefoni quando RUBISE non è collegato a Home Assistant. Ogni telefono sceglie in Impostazioni > Invio. Gli avvisi sono cifrati end-to-end, qualunque sia il servizio che li trasporta.",
        "saved": "Salvato. Ora i telefoni possono scegliere il progetto Firebase di questa casa.",
        "removed": "Rimosso. I telefoni che lo usano passano a Solo locale finché non scelgono un altro servizio.",
        "updated": "Aggiornato.",
        "service": {
          "rubiseCloud": "Cloud RUBISE",
          "homeFirebase": "Progetto Firebase di questa casa",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Solo locale"
        },
        "homeFirebase": {
          "title": "Progetto Firebase di questa casa",
          "description": "Home Assistant invia gli avvisi tramite il tuo progetto Firebase, senza alcun gateway RUBISE nel mezzo. Google li trasporta comunque.",
          "project": "Progetto",
          "sender": "Invia come",
          "remove": "Rimuovi",
          "keyWarning": "La chiave dell'account di servizio può inviare notifiche a nome del tuo progetto. Home Assistant la mantiene privata, non la mostra più e non la include nei backup.",
          "keyFile": "Chiave dell'account di servizio (JSON)",
          "clientFile": "google-services.json",
          "save": "Usa questo progetto"
        },
        "unifiedpush": {
          "title": "Consenti UnifiedPush",
          "description": "I telefoni possono usare un distributore UnifiedPush come ntfy, così nessun servizio Google trasporta gli avvisi. Il suo indirizzo deve usare https."
        },
        "phones": {
          "title": "Telefoni",
          "unavailable": "non disponibile in questa casa"
        },
        "errors": {
          "projectMismatch": "I due file appartengono a progetti Firebase diversi.",
          "keyInvalid": "Non è un file di chiave di account di servizio Firebase.",
          "clientInvalid": "Questo google-services.json non contiene alcuna app Android per eu.rubise.homealarm.",
          "failed": "Non è stato possibile modificare i servizi push. Riprova.",
          "filesRequired": "Scegli entrambi i file.",
          "fileTooLarge": "Questi file non superano mai i 64 KB.",
          "notJson": "Uno dei file non è un JSON valido."
        }
      },
      "safetyDisclaimer": "Avviso di sicurezza",
      "disclaimerAccepted": "Accettato il {{date}} (versione {{version}})",
      "disclaimerNotAccepted": "Non ancora accettato — rivedilo in Impostazioni › Riparazioni"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Sensori RF integrati, abbinamento e diagnostica",
      "disabledNotice": "RF Bridge integrato è disattivato. Qui puoi comunque controllare i dati del registro e la diagnostica, ma le azioni di abbinamento e di acquisizione in tempo reale restano bloccate finché non lo attivi in Impostazioni di RF Bridge.",
      "refreshed": "Dati di RF Bridge aggiornati.",
      "views": {
        "overview": "Riepilogo",
        "pairing": "Abbinamento",
        "sensors": "Sensori",
        "importExport": "Importa / Esporta",
        "diagnostics": "Diagnostica",
        "help": "Guida",
        "settings": "Impostazioni"
      },
      "navSections": "Sezioni di RF Bridge",
      "startPairing": "Avvia l'abbinamento",
      "refreshSensors": "Aggiorna i sensori",
      "exportSensors": "Esporta i sensori",
      "downloadDiagnostics": "Scarica la diagnostica",
      "openLiveView": "Apri la vista in tempo reale",
      "notices": {
        "liveOpened": "Attività dei sensori in tempo reale aperta.",
        "liveEnabled": "Attività dei sensori in tempo reale attivata.",
        "livePaused": "Attività dei sensori in tempo reale in pausa.",
        "liveClosed": "Attività dei sensori in tempo reale chiusa.",
        "liveRefreshed": "Attività dei sensori in tempo reale aggiornata.",
        "pairingStarted": "Finestra di abbinamento avviata{{suffix}}.",
        "manualCreated": "Sensore manuale creato come {{sensorId}}.",
        "metadataUpdated": "Metadati del sensore aggiornati.",
        "resetDone": "{{name}} è stato reimpostato in modalità {{mode}}.",
        "codesUpdated": "Codici aggiornati.",
        "codesUpdatedResetRecommended": "Codici aggiornati. Dopo modifiche significative della firma si consiglia di reimpostare l'apprendimento.",
        "importFileLoaded": "File di importazione {{name}} caricato. Convalidalo prima di applicarlo.",
        "invalidJson": "Il file selezionato non è un JSON valido.",
        "chooseImportFile": "Scegli prima un file di importazione.",
        "importPreviewUpdated": "Anteprima dell'importazione aggiornata.",
        "importComplete": "Importazione completata. Aggiunti: {{added}}, sostituiti: {{replaced}}, saltati: {{skipped}}.",
        "noExistingSignatureMatch": "Nessuna firma esistente corrispondente",
        "exactSignatureMatch": "Esiste già una firma identica{{suffix}}",
        "overlappingSignatureMatch": "Esiste una firma sovrapposta{{suffix}}",
        "onSensor": " su {{name}}",
        "anomalyUpdated": "Anomalia aggiornata.",
        "anomaliesDismissed": "Anomalie ignorate.",
        "guidedPairingSaved": "L'abbinamento guidato ha salvato {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} è stato rimosso da RF Bridge. Puoi ripristinarlo in seguito.",
        "resetLearningTitle": "Reimposta l'apprendimento",
        "resetLearningAndOverrideTitle": "Reimposta l'apprendimento e cancella il tipo personalizzato",
        "resetLearningMessage": "Questo mantiene la proprietà e il tipo utente, ma cancella lo stato appreso in esecuzione.",
        "resetLearningAndOverrideMessage": "Questo mantiene la proprietà ma cancella lo stato appreso in esecuzione e il tipo utente personalizzato.",
        "deleteSensorTitle": "Elimina il sensore",
        "deleteSensorMessage": "Eliminare {{name}}? Questo rimuove il sensore abbinato e il suo modello appreso.",
        "editCodesTitle": "Modifica i codici abbinati",
        "editCodesMessage": "Modificare i codici abbinati può compromettere il riconoscimento, invalidare il comportamento appreso e richiedere una reimpostazione dell'apprendimento.",
        "editCodesAcknowledge": "Ho capito che questo può compromettere il riconoscimento",
        "fullReplaceTitle": "Importazione con sostituzione completa",
        "fullReplaceMessage": "Questo sostituirà l'insieme attuale dei sensori con i sensori importati.",
        "replaceAll": "Sostituisci tutto",
        "replaceAllTyped": "SOSTITUISCI TUTTO",
        "currentSensors": "Sensori attuali: {{count}}",
        "currentSensors_one": "Sensori attuali: {{count}}",
        "incomingSensors": "Sensori in arrivo: {{count}}",
        "incomingSensors_one": "Sensori in arrivo: {{count}}",
        "replaceConflictsTitle": "Sostituisci i sensori in conflitto",
        "replaceConflictsMessage": "Questo può sovrascrivere i sensori esistenti con firme sovrapposte a quelle dell'importazione.",
        "applyImport": "Applica l'importazione",
        "sensorId": "ID sensore: {{id}}",
        "type": "Tipo: {{type}}",
        "signature": "Firma: {{signature}}",
        "currentSignature": "Firma attuale: {{signature}}",
        "typeToContinue": "Digita {{value}} per continuare",
        "lifecycleDone": "Azione sul ciclo di vita del sensore RF completata: {{action}}.",
        "lifecycleForget": "Dimentica la soppressione",
        "lifecycleIrreversibleMessage": "Questa azione non può ripristinare automaticamente la configurazione RF precedente.",
        "lifecyclePreviewFailed": "Anteprima del ciclo di vita di RF Bridge non riuscita",
        "lifecyclePurge": "Elimina definitivamente la configurazione",
        "lifecycleRestore": "Ripristina disattivato",
        "lifecycleRestoreMessage": "I record RUBISE derivati verranno ricreati senza autorità di attivazione.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Riepilogo del sistema",
        "systemSummaryDescription": "Inventario attuale di RF Bridge e copertura del riconoscimento.",
        "pairedSensors": "Sensori abbinati",
        "manualOverrides": "Personalizzazioni manuali",
        "sensorsWithWarnings": "Sensori con avvisi",
        "pairingStatus": "Stato dell'abbinamento",
        "pairingStatusDescription": "Stato attuale dell'abbinamento e ultimo esito.",
        "pairingIdle": "Abbinamento inattivo",
        "recentActivitySnapshot": "Istantanea delle attività recenti",
        "recentActivityDescription": "Sensori visti più di recente, dall'ultimo aggiornamento.",
        "noRecentActivity": "Nessuna istantanea delle attività recenti",
        "liveViewHint": "Usa Sensori > Vista in tempo reale per monitorare l'attività dei sensori in tempo reale.",
        "sensorHealth": "Stato dei sensori / avvisi",
        "sensorHealthDescription": "Gruppi di avvisi aperti e sensori da controllare.",
        "diagnosticsHint": "I dettagli avanzati su anomalie e apprendimento sono disponibili in Diagnostica.",
        "quickActions": {
          "title": "Azioni rapide",
          "description": "Azioni comuni di manutenzione di RF Bridge.",
          "pair": {
            "title": "Abbina un sensore",
            "description": "Apri la finestra di abbinamento e fai apprendere un nuovo sensore RF."
          },
          "sensors": {
            "title": "Controlla i sensori",
            "description": "Cerca, ispeziona e gestisci i sensori RF abbinati."
          },
          "importExport": {
            "title": "Backup o ripristino",
            "description": "Esporta i sensori RF abbinati o convalida un file di importazione."
          },
          "diagnostics": {
            "title": "Diagnostica",
            "description": "Controlla gli avvisi e scarica la diagnostica di RF Bridge."
          }
        },
        "quickActionsDescription": "Azioni comuni di manutenzione di RF Bridge.",
        "remaining": "{{seconds}} s rimanenti",
        "status": {
          "title": "Stato di RF Bridge",
          "description": "Inventario attuale di RF Bridge e copertura del riconoscimento."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Attività recente",
        "warnings": {
          "title": "Avvisi"
        },
        "recentActivity": {
          "title": "Istantanea delle attività recenti",
          "description": "Sensori visti più di recente, dall'ultimo aggiornamento.",
          "emptyTitle": "Nessuna istantanea delle attività recenti",
          "emptyDescription": "Usa Sensori > Vista in tempo reale per monitorare l'attività dei sensori in tempo reale."
        },
        "noWarnings": "Nessun avviso sui sensori di RF Bridge.",
        "warningGroups": {
          "mappingPending": "Associazione in sospeso",
          "modeBlocked": "Bloccato dalla modalità",
          "suppressed": "Filtrato",
          "needsReview": "Richiede verifica",
          "noTriggerAnchor": "Nessuna ancora di attivazione",
          "anomaly": "Anomalia",
          "override": "Personalizzazione",
          "sliceEmpty": "Slice vuoto",
          "codeEvidence": "Prove sul codice"
        }
      },
      "live": {
        "title": "Attività dei sensori in tempo reale",
        "description": "Attivazioni dei sensori in tempo reale finché questo pannello è aperto.",
        "emptyTitle": "Ancora nessuna attività dei sensori in tempo reale",
        "emptyDescription": "Attiva un sensore mentre questo pannello è aperto per vedere comparire qui l'attività."
      },
      "importExport": {
        "exportTitle": "Esporta",
        "exportDescription": "Scarica i sensori abbinati attuali o un'istantanea della diagnostica.",
        "exportSensors": "Esporta i sensori",
        "downloadDiagnostics": "Scarica la diagnostica",
        "importTitle": "Importa",
        "importDescription": "Seleziona un file JSON dei sensori e convalidalo prima di applicarlo.",
        "chooseJson": "Scegli il JSON dei sensori",
        "validateImport": "Convalida l'importazione",
        "previewTitle": "Anteprima / applicazione",
        "previewDescription": "Controlla le modifiche in arrivo e scegli come applicarle.",
        "safe": "Sicuri",
        "duplicates": "Duplicati",
        "conflicts": "Conflitti",
        "addSafe": "Aggiungi in sicurezza",
        "replaceConflicts": "Sostituisci i conflitti",
        "fullReplace": "Sostituisci tutto",
        "fullReplaceWarning": "La sostituzione completa rimuove e sostituisce i sensori esistenti.",
        "applyImport": "Applica l'importazione",
        "noPreviewTitle": "Ancora nessuna anteprima dell'importazione",
        "noPreviewDescription": "Scegli un file e convalidalo per vedere l'anteprima delle modifiche.",
        "table": {
          "nameId": "Nome / ID",
          "type": "Tipo",
          "action": "Azione",
          "reason": "Motivo"
        },
        "backup": {
          "title": "Backup",
          "description": "Esporta i sensori RF abbinati o scarica un'istantanea della diagnostica."
        },
        "restore": {
          "title": "Ripristino",
          "description": "Scegli un file JSON dei sensori e convalidalo prima di applicare le modifiche."
        },
        "noPreview": "Ancora nessuna anteprima dell'importazione."
      },
      "diagnostics": {
        "emptyTitle": "Nessuna diagnostica caricata",
        "emptyDescription": "Usa l'aggiornamento o il download per caricare l'ultima istantanea della diagnostica.",
        "snapshotSummary": "Riepilogo dell'istantanea",
        "snapshotDescription": "Ambiente di Home Assistant e totali dell'istantanea di RF Bridge.",
        "generated": "Generata",
        "haVersion": "Versione di HA",
        "python": "Python",
        "timeZone": "Fuso orario",
        "totalSensors": "Sensori totali",
        "uniqueCodes": "Codici RF univoci",
        "dominantCodes": {
          "title": "Codici RF dominanti"
        },
        "sensorSummary": "Riepilogo diagnostico dei sensori",
        "sensorSummaryDescription": "Sensori abbinati con i gruppi di avvisi attuali.",
        "anomalies": "Anomalie",
        "codeEvidence": "Prove sul codice",
        "sliceEmpty": "Slice vuoto",
        "downloadTitle": "Download / diagnostica grezza",
        "downloadDescription": "Scarica l'istantanea o ispeziona il payload grezzo della diagnostica.",
        "downloadJson": "Scarica il JSON della diagnostica",
        "rawJson": "JSON grezzo della diagnostica",
        "snapshot": {
          "title": "Riepilogo dell'istantanea"
        },
        "warnings": {
          "title": "Avvisi sui sensori"
        },
        "dominantCodesDescription": "I codici RF osservati più di frequente nell'istantanea attuale della diagnostica.",
        "noDominantCodes": "Nessun codice RF dominante in questa istantanea.",
        "showingTopCodes": "Sono mostrati i codici RF principali.",
        "anomalyReview": {
          "title": "Verifica delle anomalie",
          "description": "Controlla i codici RF che sembrano collegati ai sensori abbinati ma non sono codici di attivazione fidati.",
          "empty": "Nessuna anomalia RF irrisolta.",
          "unresolved": "Irrisolte",
          "associated": "Associate",
          "dismissed": "Ignorate",
          "doesNotTrigger": "Non attiva l'allarme",
          "associateNonTriggering": "Associa come non attivante",
          "dismiss": "Ignora",
          "restore": "Ripristina",
          "unassociate": "Dissocia",
          "markAsBattery": "Segna come batteria",
          "markAsTamper": "Segna come manomissione",
          "autoEvidenceNote": "Le prove automatiche segnalano solo possibili codici di accompagnamento o di stato. Un tipo di manomissione o di stato deve essere confermato manualmente o con una prova esplicita del dispositivo. RF Bridge non può rilevare la batteria scarica.",
          "seenInLastActivations": "Visto in {{count}} delle ultime {{total}} attivazioni accettate",
          "seenInLastActivations_one": "Visto in {{count}} delle ultime {{total}} attivazioni accettate"
        }
      },
      "detail": {
        "selectTitle": "Seleziona un sensore",
        "selectDescription": "Scegli un sensore dall'elenco per ispezionarlo qui.",
        "summary": "Riepilogo",
        "summaryDescription": "Gestisci l'identità del sensore e i metadati personalizzati.",
        "name": "Nome",
        "nameHelp": "Nome mostrato nel pannello",
        "userTypeOverride": "Tipo utente personalizzato",
        "userTypeOverrideHelp": "Personalizzazione manuale facoltativa. Lascia vuoto per mantenere il comportamento dedotto.",
        "useInferredType": "Usa il tipo dedotto",
        "sensorId": "ID sensore",
        "effectiveType": "Tipo effettivo",
        "userType": "Tipo utente",
        "inherited": "Ereditato",
        "inferredType": "Tipo dedotto",
        "managedZone": "Zona gestita",
        "managedOrigin": "Origine gestita",
        "confidence": "Affidabilità",
        "created": "Creato",
        "saveChanges": "Salva le modifiche",
        "resetChanges": "Annulla le modifiche",
        "alarmRouting": "Instradamento dell'allarme",
        "alarmRoutingDescription": "Come questo sensore viene attualmente valutato dalla pipeline dell'allarme.",
        "alarmState": "Stato dell'allarme",
        "currentArmMode": "Modalità di inserimento attuale",
        "triggerPathNow": "Percorso di attivazione ora",
        "blockReason": "Motivo del blocco",
        "noTriggerContext": "Nessun contesto di attivazione attivo",
        "blocked": "Bloccato",
        "notBlocked": "Non bloccato",
        "recognition": "Riconoscimento",
        "recognitionDescription": "Autorità di attivazione attuale e stato di salute del riconoscimento.",
        "recognitionMode": "Modalità di riconoscimento",
        "triggerGate": "Soglia di attivazione",
        "totalAttempts": "Tentativi totali",
        "recognizedBursts": "Burst riconosciuti",
        "suppressionRatio": "Rapporto di soppressione",
        "lastSuppressedReason": "Ultimo motivo di soppressione",
        "triggerCapableCodes": "Codici in grado di attivare",
        "triggerCapableHelp": "Codici autorizzati ad attivare questo sensore",
        "associatedOnlyCodes": "Codici solo associati",
        "associatedOnlyHelp": "Codici posseduti che non sono ancore di attivazione iniziali",
        "stateLearning": "Apprendimento dello stato",
        "stateLearningDescription": "Gruppi di stato della porta, semantica e prove di transizione.",
        "stateKind": "Tipo di stato",
        "learningStatus": "Stato dell'apprendimento",
        "semanticMapping": "Associazione semantica",
        "mappingReady": "Associazione pronta",
        "mappingSource": "Origine dell'associazione",
        "transitions": "Transizioni",
        "longIdleResolutions": "Risoluzioni di lunga inattività",
        "bucketA": "Gruppo A",
        "bucketAHelp": "Gruppo di stato attuale A",
        "bucketB": "Gruppo B",
        "bucketBHelp": "Gruppo di stato attuale B",
        "seedBucketA": "Gruppo seme A",
        "seedBucketAHelp": "Semi iniziali di abbinamento del lato A",
        "seedBucketB": "Gruppo seme B",
        "seedBucketBHelp": "Semi iniziali di abbinamento del lato B",
        "noStateTitle": "Nessun modello di stato persistente",
        "noStateDescription": "Questo sensore al momento non espone un modello di stato persistente.",
        "diagnosticsSummary": "Riepilogo diagnostico",
        "diagnosticsSummaryDescription": "Un semplice riepilogo dei segnali di esecuzione più profondi. Le analisi complete sono in Diagnostica.",
        "anomaliesDetected": "Anomalie rilevate",
        "recognitionSuppressions": "Soppressioni del riconoscimento",
        "sliceEmptyCount": "Conteggio slice vuoti",
        "advancedDiagnostics": "Diagnostica avanzata",
        "availableInDiagnostics": "Disponibile in Diagnostica",
        "viewDiagnostics": "Vedi la diagnostica",
        "codes": "Codici",
        "codesDescription": "Gruppi di codici di proprietà e di attivazione, in sola lettura.",
        "primarySignatureCodes": "Codici primari / di firma",
        "primarySignatureHelp": "Ancore primarie di proprietà",
        "baseline": "Riferimento",
        "baselineHelp": "Codici di riferimento posseduti",
        "triggerCapable": "In grado di attivare",
        "triggerCapableInitialHelp": "Ancore di attivazione iniziali",
        "secondaryAssociated": "Secondari / associati",
        "secondaryAssociatedHelp": "Codici posseduti che non attivano",
        "editPairedCodes": "Modifica i codici abbinati",
        "actionsDescription": "Operazioni di manutenzione sicure, sensibili e pericolose.",
        "safe": "Sicure",
        "sensitive": "Sensibili",
        "dangerous": "Pericolose",
        "saveNameType": "Salva nome/tipo",
        "resetLearning": "Reimposta l'apprendimento",
        "resetLearningAndOverride": "Reimposta l'apprendimento e cancella il tipo personalizzato",
        "deleteSensor": "Elimina il sensore",
        "openClosedOverride": "Aperto / chiuso personalizzato",
        "needsBothSides": "Servono prima entrambi i lati A e B della porta",
        "mappingConfidence": "Affidabilità {{confidence}} - {{reason}}",
        "unmapped": "non associato",
        "swap": "Inverti",
        "automatic": "Automatico",
        "lastSeen": "Ultimo rilevamento",
        "primaryCodes": "Codici primari",
        "secondaryCodes": "Codici secondari",
        "acceptedValues": "Valori accettati"
      },
      "codeList": {
        "none": "Nessuno",
        "codes": "Codici",
        "copied": "{{title}} copiato"
      },
      "signature": {
        "title": "Modifica i codici abbinati",
        "warning": "Le modifiche alla firma possono compromettere il riconoscimento, invalidare il comportamento appreso e richiedere in seguito una reimpostazione dell'apprendimento.",
        "currentSignature": "Firma attuale",
        "currentBaseline": "Riferimento attuale",
        "currentTriggerCodes": "Codici attuali in grado di attivare",
        "proposedSignature": "Firma proposta",
        "added": "Aggiunti",
        "removed": "Rimossi",
        "validation": "Convalida",
        "valid": "La firma sembra valida",
        "invalid": "La firma non può essere vuota",
        "likelyConflicts": "Conflitti probabili",
        "exact": "identica",
        "overlap": "sovrapposta",
        "acknowledge": "Ho capito che questo può compromettere il riconoscimento",
        "typeUpdate": "Digita UPDATE per continuare",
        "saveCodes": "Salva i codici",
        "discardConfirm": "Scartare le modifiche non salvate alla firma?"
      },
      "time": {
        "never": "Mai",
        "none": "Nessuno",
        "noRecentActivity": "Nessuna attività recente",
        "justNow": "Proprio ora",
        "secondsAgo": "{{count}} s fa",
        "secondsAgo_one": "{{count}} s fa",
        "minutesAgo": "{{count}} min fa",
        "minutesAgo_one": "{{count}} min fa",
        "hoursAgo": "{{count}} h fa",
        "hoursAgo_one": "{{count}} h fa"
      },
      "warnings": {
        "mappingPending": {
          "label": "Associazione in sospeso",
          "description": "Questo sensore richiede ancora una verifica prima che RUBISE possa classificare completamente la sua attività RF.",
          "effect": "Il sensore può essere riconosciuto, ma alcuni comportamenti potrebbero non essere ancora affidabili.",
          "recommendedAction": "Apri Sensori e controlla l'associazione del sensore."
        },
        "modeBlocked": {
          "label": "Bloccato dalla modalità",
          "description": "Questo sensore ha un'attività bloccata per una o più modalità dell'allarme.",
          "effect": "L'attività può essere ignorata nelle modalità in cui il sensore non può attivare l'allarme.",
          "recommendedAction": "Controlla le impostazioni di modalità del sensore e le assegnazioni alle zone."
        },
        "suppressed": {
          "label": "Filtrato",
          "description": "Questo sensore ha un'attività attualmente filtrata dalle regole di sicurezza di RF Bridge.",
          "effect": "L'attività filtrata non verrà promossa a attivatore fidato.",
          "recommendedAction": "Apri Diagnostica e controlla l'attività RF recente prima di cambiare il comportamento."
        },
        "needsReview": {
          "label": "Richiede verifica",
          "description": "Questo sensore ha un comportamento appreso o metadati da controllare.",
          "effect": "RUBISE può continuare a funzionare, ma il sensore potrebbe non essere classificato in modo ottimale.",
          "recommendedAction": "Apri Sensori e conferma tipo, stanza e comportamento di attivazione del sensore."
        },
        "noTriggerAnchor": {
          "label": "Nessuna ancora di attivazione",
          "description": "RUBISE non ha individuato per questo sensore un codice RF fidato in grado di attivare.",
          "effect": "Il sensore potrebbe non riuscire ad attivare l'allarme finché non viene appreso un codice affidabile.",
          "recommendedAction": "Attiva il sensore normalmente oppure abbinalo di nuovo, così RUBISE può apprendere il codice corretto."
        },
        "common": {
          "whatItMeans": "Cosa significa:",
          "effect": "Effetto:",
          "recommendedAction": "Cosa fare:"
        },
        "anomaly": {
          "label": "Anomalia",
          "description": "Questo sensore emette codici RF che non corrispondono al suo normale comportamento appreso.",
          "effect": "Alcuni codici potrebbero rappresentare manomissione, ripristino, stato o segnali specifici del dispositivo.",
          "recommendedAction": "Controlla Diagnostica e decidi se i codici aggiuntivi devono restare solo associati o essere promossi dopo prove ripetute."
        },
        "override": {
          "label": "Personalizzazione",
          "description": "Questo sensore ha impostazioni manuali che hanno la precedenza sul comportamento appreso da RF Bridge.",
          "effect": "Le scelte manuali hanno la priorità sull'apprendimento automatico.",
          "recommendedAction": "Controlla il sensore se la personalizzazione non serve più."
        },
        "sliceEmpty": {
          "label": "Slice vuoto",
          "description": "RUBISE non è riuscito a ricavare dall'attività RF recente una porzione di attivazione utile.",
          "effect": "L'apprendimento e la diagnostica potrebbero avere meno prove per questo sensore.",
          "recommendedAction": "Attiva di nuovo il sensore e controlla Diagnostica se l'avviso resta."
        },
        "codeEvidence": {
          "label": "Prove sul codice",
          "description": "Questo sensore ha prove su un codice RF non ancora abbastanza solide per una promozione automatica.",
          "effect": "RUBISE tratterà il codice con cautela finché un'attività ripetuta non ne confermerà il ruolo.",
          "recommendedAction": "Usa il sensore normalmente e valuta se il codice debba restare solo associato."
        }
      },
      "status": {
        "idle": "Inattivo",
        "success": "Riuscito",
        "failed": "Non riuscito",
        "duplicate": "Duplicato",
        "latestOutcome": "Ultimo esito dell'abbinamento",
        "warning": "Avviso",
        "review": "Richiede verifica",
        "confirm": "Conferma"
      },
      "warningFilters": {
        "override": "Personalizzazione",
        "mapping_pending": "Associazione in sospeso",
        "suppressed": "Filtrato",
        "mode_blocked": "Bloccato dalla modalità",
        "unresolved": "Irrisolta",
        "no_trigger_anchor": "Nessuna ancora di attivazione",
        "anomaly": "Anomalia",
        "needs_review": "Richiede verifica",
        "slice_empty": "Slice vuoto",
        "code_evidence": "Prove sul codice"
      },
      "sort": {
        "name": "Nome",
        "activity": "Attività",
        "type": "Tipo",
        "created": "Creato"
      },
      "sensors": {
        "description": "Cerca, filtra e ispeziona i sensori abbinati.",
        "searchPlaceholder": "Cerca nome, ID o codici",
        "type": "Tipo",
        "warning": "Avviso",
        "sort": "Ordina",
        "liveViewOpen": "Vista in tempo reale aperta",
        "resetFilters": "Azzera i filtri",
        "filtersActive": "Filtri attivi",
        "clearFilters": "Rimuovi i filtri",
        "activeSearch": "Ricerca: {{value}}",
        "activeType": "Tipo: {{value}}",
        "activeWarning": "Avviso: {{value}}",
        "noMatch": "Nessun sensore corrisponde ai filtri attuali",
        "noMatchDescription": "Prova a rimuovere i filtri di ricerca o di avviso.",
        "backToSensors": "Torna ai sensori",
        "empty": {
          "title": "Ancora nessun sensore RF abbinato",
          "description": "Avvia l'abbinamento per far apprendere un nuovo sensore RF di porta, PIR, telecomando o sconosciuto."
        },
        "details": {
          "triggerCapableCodes": "Codici in grado di attivare",
          "triggerCapableDescription": "Codici fidati per attivare questo sensore RF.",
          "associatedCodes": "Codici associati che non attivano",
          "associatedDescription": "Codici collegati a questo sensore, come manomissione, supervisione, stato o segnali secondari sconosciuti. Non attivano l'allarme.",
          "unresolvedAnomalies": "Anomalie irrisolte",
          "noAssociatedCodes": "Nessun codice associato che non attiva.",
          "noUnresolvedAnomalies": "Nessuna anomalia irrisolta."
        },
        "lifecycleRemovedTitle": "Sensori RF rimossi",
        "lifecycleRemovedBody": "RF Bridge conserva questi record per poterli ripristinare in sicurezza. I sensori ripristinati restano disabilitati.",
        "lifecycleSuppressedTitle": "Firme RF soppresse",
        "lifecycleSuppressedBody": "Dimentica una firma soppressa per consentire di associare di nuovo lo stesso dispositivo RF."
      },
      "pairing": {
        "control": "Controllo dell'abbinamento",
        "controlDescription": "Avvia una finestra di abbinamento e controlla il suo stato attuale.",
        "window": "Finestra di abbinamento",
        "windowHelp": "Il valore predefinito è {{defaultSeconds}} s. Puoi scegliere per ogni sessione una finestra tra {{minSeconds}} s e {{maxSeconds}} s.",
        "finalizing": "Finalizzazione in corso: accettazione dei burst tardivi per {{seconds}} s",
        "active": "Abbinamento attivo: {{remaining}} s rimanenti di una finestra di {{window}} s",
        "notRunYet": "Non è ancora stato eseguito alcun abbinamento.",
        "manualAdd": "Aggiungi un sensore manualmente",
        "manualAddDescription": "Alternativa solo avanzata per aggiungere un sensore direttamente da codici noti.",
        "optionalDisplayName": "Nome visualizzato (facoltativo)",
        "typeOverride": "Tipo personalizzato",
        "unknownUnset": "Sconosciuto / non impostato",
        "signatureCodes": "Codici della firma",
        "signaturePlaceholder": "Un codice per riga, oppure separati da virgola",
        "signatureHelp": "Aggiungi solo i codici di firma posseduti. L'ID del sensore viene generato automaticamente.",
        "result": "Risultato dell'abbinamento",
        "resultDescription": "Ultimo esito dell'abbinamento e gruppi di codici posseduti.",
        "diagnostics": "Diagnostica dell'abbinamento",
        "diagnosticsDescription": "Selezione del vincitore e riepilogo del profilo di abbinamento.",
        "summaryMode": "Modalità",
        "summaryWinnerReject": "Vincitore / scartato",
        "summaryCoverage": "Copertura",
        "summaryMargin": "Margine",
        "stateAnchorPrimaryCodes": "Codici primari di ancoraggio dello stato",
        "familyAuxiliaryCodes": "Codici ausiliari della famiglia",
        "companionOnlyCodes": "Codici solo di accompagnamento",
        "rawPairingProfile": "Profilo di abbinamento grezzo",
        "lastCreated": "L'ultimo abbinamento ha creato {{sensor}}",
        "lastDuplicate": "L'ultimo abbinamento corrispondeva a un sensore esistente.",
        "lastFailed": "L'ultimo abbinamento non è riuscito: {{reason}}",
        "pairedWithAuxiliary": "Abbinato con codici ausiliari",
        "pairedAsDoorFamilySensor": "Abbinato come sensore della famiglia porta",
        "pairedAsSimpleSensor": "Abbinato come sensore semplice",
        "matchedExistingSensor": "Corrisponde al sensore esistente {{sensor}}",
        "failedGeneric": "Abbinamento non riuscito.",
        "openSensor": "Apri il sensore",
        "openExistingSensor": "Apri il sensore esistente",
        "pairAnother": "Abbina un altro",
        "openDiagnostics": "Apri la diagnostica",
        "title": "Abbina un sensore RF",
        "description": "Apri una finestra di apprendimento temporanea e attiva un sensore RF.",
        "disabled": "Abbinamento non disponibile mentre RF Bridge è disattivato.",
        "status": {
          "idle": "Inattivo",
          "listening": "In ascolto",
          "success": "Riuscito",
          "failed": "Non riuscito",
          "duplicate": "Duplicato"
        },
        "profile": {
          "title": "Cosa stai abbinando?",
          "auto": {
            "label": "Rilevamento automatico / intelligente",
            "description": "RUBISE analizza l'attività RF e decide automaticamente il modello di sensore migliore. È l'impostazione predefinita e funziona bene per la maggior parte dei sensori."
          },
          "doorContact": {
            "label": "Sensore di porta / contatto",
            "description": "Da usare per sensori aperto/chiuso come porte, finestre, cancelli, cassetti o sensori di contatto. RUBISE richiederà la prova di entrambi gli stati prima di salvarlo come sensore di porta fidato."
          },
          "pirMotion": {
            "label": "Sensore PIR / di movimento",
            "description": "Da usare per i sensori di movimento. RUBISE si aspetta attivazioni ripetute di tipo movimento, senza stati persistenti aperto/chiuso."
          },
          "remoteOther": {
            "label": "Telecomando / Pulsante / Altro",
            "description": "Da usare per telecomandi, pulsanti antipanico, campanelli, sensori a impulso singolo o dispositivi RF sconosciuti. RUBISE eviterà di considerarlo un sensore di porta/contatto, a meno che tu non lo riveda in seguito."
          }
        },
        "instructions": {
          "auto": "Usa la logica di abbinamento automatico esistente. Ideale se non sei sicuro o se il sensore ha un comportamento RF insolito.",
          "doorContact": "Per i sensori di porta/contatto, completa 3 cicli completi di apertura/chiusura durante l'abbinamento. Attendi da 2 a 3 secondi tra un movimento e l'altro, così RUBISE può separare chiaramente gli stati.\n\nEsempio:\nApri -> attendi 2-3 s -> Chiudi -> attendi 2-3 s -> Apri -> attendi 2-3 s -> Chiudi -> attendi 2-3 s -> Apri -> attendi 2-3 s -> Chiudi\n\nNon abbinare un sensore di porta con un solo movimento. RUBISE ha bisogno di entrambi gli stati per usarlo in sicurezza come sensore di porta/contatto.",
          "pirMotion": "Attiva il sensore di movimento più volte durante l'abbinamento. Se il sensore ha una pausa, attendi qualche secondo tra un'attivazione e l'altra.",
          "remoteOther": "Da usare per telecomandi, pulsanti, campanelli, pulsanti antipanico o dispositivi RF che non rappresentano uno stato persistente aperto/chiuso."
        },
        "lastNeedsReview": "L'ultimo abbinamento richiede verifica: {{reason}}",
        "confirm": {
          "title": "Trovato un nuovo sensore RF",
          "detectedType": "Tipo rilevato",
          "expectedProfile": "Profilo previsto",
          "triggerCapableCodes": "Codici in grado di attivare",
          "nonTriggeringCodes": "Codici solo associati / che non attivano",
          "stateMapping": "Associazione dello stato aperto/chiuso",
          "warnings": "Avvisi"
        },
        "review": {
          "title": "L'abbinamento richiede verifica"
        },
        "validation": {
          "autoMode": "La modalità automatica ha mantenuto il comportamento di abbinamento esistente.",
          "guidedConfirmRequired": "Controlla il sensore RF rilevato prima di salvarlo.",
          "doorTwoStateConfirmed": "L'abbinamento di porta/contatto ha trovato prove affidabili per entrambi gli stati.",
          "pirStatelessTriggerConfirmed": "L'abbinamento di tipo movimento ha trovato prove di attivazione affidabili.",
          "remoteStatelessTriggerConfirmed": "L'abbinamento di telecomando/pulsante ha trovato prove di attivazione affidabili.",
          "doorMissingSecondState": "Abbinamento della porta incompleto. RUBISE ha rilevato un solo stato affidabile della porta, quindi non l'ha salvato come sensore di porta/contatto fidato.",
          "doorSemanticMappingAmbiguous": "L'associazione dello stato della porta è ambigua. Conferma i lati aperto/chiuso prima di considerarlo un sensore di porta/contatto fidato.",
          "doorSecondSideOnlyAnomaly": "Il secondo lato della porta è comparso solo come anomalia o prova che non attiva.",
          "doorNoTriggerAnchor": "L'abbinamento della porta non ha trovato un codice di ancoraggio in grado di attivare.",
          "pirLooksTwoState": "Sembra più un sensore di porta/contatto che un sensore di movimento PIR.",
          "pirNoReliableTrigger": "L'abbinamento PIR non ha trovato un codice di attivazione affidabile.",
          "remoteLooksTwoState": "Sembra più un sensore di porta/contatto che un telecomando/pulsante.",
          "ownerConflict": "L'abbinamento ha trovato codici che sembrano appartenere a un altro sensore.",
          "duplicateSensor": "L'abbinamento corrispondeva a un sensore esistente.",
          "notEnoughEvidence": "L'abbinamento non ha raccolto prove RF affidabili sufficienti."
        },
        "actions": {
          "tryAgain": "Riprova l'abbinamento",
          "saveAsUnknown": "Salva come sensore sconosciuto / senza stato",
          "saveForReview": "Salva solo per la verifica",
          "confirmSave": "Conferma il salvataggio",
          "saveAsPirAnyway": "Salva comunque come PIR",
          "saveAsRemoteAnyway": "Salva comunque come telecomando/pulsante"
        },
        "lastPendingConfirmation": "L'ultimo abbinamento è pronto per la conferma: {{reason}}",
        "sharedCodesWarning": "Usati anche da un altro sensore: {{codes}}. Questi codici non attivano mai questo sensore."
      },
      "actions": {
        "startPairing": "Avvia l'abbinamento",
        "openSensors": "Apri i sensori",
        "openImportExport": "Apri importazione / esportazione",
        "openDiagnostics": "Apri la diagnostica",
        "openLiveView": "Apri la vista in tempo reale",
        "openSystemSettings": "Apri le impostazioni di RF Bridge",
        "openDiagnosticsFiltered": "Apri Diagnostica",
        "openSensorsFiltered": "Apri Sensori",
        "openSensor": "Apri il sensore",
        "dismissAllAnomalies": "Ignora tutte le anomalie",
        "openSettings": "Apri le impostazioni"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Esponi i sensori binari di RF Bridge",
          "description": "Crea entità binary_sensor di Home Assistant per i sensori RF Bridge integrati. Disattiva se vuoi che RUBISE gestisca i sensori RF solo internamente.",
          "warningDuplicateAvoidance": "I sensori RF Bridge restano comunque gestiti nella scheda RF Bridge. Disattiva l'esposizione per evitare righe duplicate di binary_sensor in Home Assistant."
        },
        "title": "Impostazioni di RF Bridge",
        "status": {
          "title": "Stato del runtime",
          "description": "Stato in sola lettura di runtime integrato, emissione degli eventi di compatibilità esterni, sensori abbinati e burst conservati."
        },
        "pairing": {
          "title": "Abbinamento e conservazione",
          "description": "Regola la finestra di apprendimento, il periodo di sicurezza per i burst tardivi e la capacità dei burst diagnostici."
        },
        "runtime": {
          "title": "Runtime e integrazioni esterne",
          "description": "Controlla l'acquisizione integrata, l'emissione degli eventi di compatibilità esterni e le entità facoltative di Home Assistant."
        },
        "description": "Configura l'acquisizione RF integrata, l'emissione degli eventi di compatibilità esterni, le finestre di abbinamento e la capacità diagnostica conservata."
      },
      "disabled": {
        "title": "RF Bridge è disattivato",
        "description": "I sensori RF e la diagnostica salvati restano disponibili. L'abbinamento e l'acquisizione in tempo reale richiedono l'attivazione del runtime RF Bridge integrato."
      },
      "codeKinds": {
        "batteryLow": "Batteria scarica",
        "tamper": "Manomissione",
        "supervision": "Supervisione",
        "status": "Codice di stato",
        "unknownSecondary": "Codice secondario sconosciuto",
        "other": "Altro codice",
        "associated": "Codice associato",
        "trigger": "Codice di attivazione",
        "unknownCompanion": "Codice di accompagnamento sconosciuto",
        "possibleCompanion": "Possibile codice di accompagnamento",
        "possibleStatusCompanion": "Possibile codice di stato / accompagnamento",
        "possibleBatteryStatusCompanion": "Possibile accompagnamento di batteria/stato",
        "possibleTamperStatusCompanion": "Possibile accompagnamento di manomissione/stato"
      },
      "help": {
        "actions": {
          "openSensors": "Apri Sensori",
          "openSystem": "Apri le impostazioni di Sistema",
          "openPairing": "Apri Abbinamento",
          "openDiagnostics": "Apri Diagnostica",
          "openImportExport": "Apri Importa / Esporta"
        },
        "registry": {
          "services": "Servizi di RF Bridge",
          "sensorTypes": "Tipi di sensori RF gestiti",
          "warningCategories": "Categorie di avvisi diagnostici",
          "compatibilityEvents": "Eventi di compatibilità facoltativi",
          "anomalyActions": "Azioni di verifica delle anomalie disponibili",
          "pairingProfiles": "Profili di abbinamento supportati da questa versione"
        },
        "sections": {
          "setup": {
            "title": "Configurazione iniziale",
            "points": {
              "1": "Collega e convalida il ricevitore o il bridge ESPHome in Home Assistant.",
              "2": "Attiva RF Bridge integrato nelle impostazioni di Sistema.",
              "3": "Scegli se gli eventi di compatibilità autonomi devono essere consumati durante la migrazione.",
              "4": "Evita di far funzionare pipeline di riferimento duplicate che acquisiscono due volte lo stesso frame.",
              "5": "Apri Diagnostica e verifica che le osservazioni arrivino prima di iniziare l'abbinamento."
            },
            "summary": "Attiva un solo runtime di riferimento e verifica una ricezione RF pulita.",
            "intro": "Parti dalla ricezione hardware, poi attiva il gestore integrato e solo dopo abbina i sensori dell'allarme."
          },
          "pairing": {
            "title": "Guida all'abbinamento",
            "points": {
              "1": "Contatto porta: parti da chiuso, avvia l'abbinamento Contatto porta, poi aprilo e chiudilo più volte.",
              "2": "PIR: lascialo stabilizzare, avvia l'abbinamento Movimento PIR, poi genera diverse attivazioni di movimento distanziate.",
              "3": "Telecomando: avvia l'abbinamento Telecomando / Altro e premi ripetutamente solo il pulsante desiderato.",
              "4": "Controlla i codici di attivazione primari e le prove secondarie/di stato prima di confermare.",
              "5": "Una firma duplicata viene rifiutata perché un'identità RF non può appartenere in sicurezza a due record.",
              "6": "Se l'acquisizione è disturbata o ambigua, annulla e ripeti invece di forzare un'associazione."
            },
            "summary": "Cattura azioni fisiche deliberate e ripetute all'interno di una finestra di abbinamento limitata.",
            "intro": "Abbina un dispositivo alla volta in un ambiente RF tranquillo e usa il profilo corrispondente."
          },
          "anomalies": {
            "title": "Verifica delle anomalie",
            "points": {
              "1": "Associa solo prove di manomissione, supervisione o stato ben comprese.",
              "2": "Ignorare nasconde un'anomalia già verificata; non rende il codice in grado di attivare.",
              "3": "Dissocia un codice quando prove successive mostrano che non appartiene al sensore.",
              "4": "Ripeti le prove controllate dopo ogni modifica del modello."
            },
            "intro": "Le anomalie sono osservazioni che non rientrano ancora con sicurezza nel modello appreso.",
            "summary": "Classifica o ignora le prove senza promuoverle per errore ad attivatori dell'allarme."
          },
          "troubleshooting": {
            "title": "Risoluzione dei problemi",
            "summary": "Individua i guasti controllando in ordine trasporto, proprietà, apprendimento e criteri.",
            "points": {
              "1": "Nessuna attività: verifica alimentazione del ricevitore, log, frequenza, supporto del protocollo, antenna e configurazione dell'acquisizione.",
              "2": "L'abbinamento non trova nulla: avvicinati, aumenta le ripetizioni deliberate e riduci il traffico RF vicino.",
              "3": "Duplicato rifiutato: individua il proprietario esistente invece di creare un secondo record.",
              "4": "Riconosciuto ma nessun allarme: controlla autorità di attivazione, stato di attivazione del sensore, zona, modalità e stato attuale dell'allarme.",
              "5": "Stato aperto/chiuso errato: ripeti prove direzionali pulite e controlla le prove di associazione.",
              "6": "Troppe anomalie: controlla il rumore del ricevitore e la posizione dell'hardware prima di classificare manualmente i codici."
            },
            "intro": "Parti dal ricevitore e avanza lungo la pipeline invece di cambiare più impostazioni insieme."
          },
          "esphome": {
            "title": "Rapporto con ESPHome",
            "points": {
              "1": "Usa il servizio documentato di acquisizione RF di RUBISE oppure il bridge di eventi supportato.",
              "2": "Tieni i segreti nella configurazione di ESPHome/Home Assistant, mai nella diagnostica o nelle esportazioni RF.",
              "3": "Convalida lo YAML ESPHome generato prima di caricarlo e prova la ricezione prima di attivare le zone dell'allarme."
            },
            "summary": "ESPHome può trasportare le osservazioni RF; RUBISE resta l'autorità di riconoscimento.",
            "intro": "Un ricevitore ESPHome può esporre i dati catturati a Home Assistant e a RUBISE senza occuparsi delle decisioni sull'allarme."
          },
          "what": {
            "title": "Cosa fa RF Bridge",
            "summary": "Collega i comuni sensori a 433 MHz alla pipeline gestita dell'allarme di RUBISE.",
            "points": {
              "1": "Usalo per contatti porta, sensori di movimento PIR, telecomandi e simili dispositivi RF unidirezionali compatibili.",
              "2": "L'RF spesso non è autenticato ed è unidirezionale. Consideralo un ingresso dell'allarme, non una prova di identità.",
              "3": "RF Bridge non sostituisce utenti, zone, modalità, Gestione sensori né la macchina a stati dell'allarme."
            },
            "intro": "RF Bridge integrato riceve le osservazioni radio, raggruppa i burst, riconosce i dispositivi abbinati ed emette un'attività dei sensori normalizzata."
          },
          "sensorManagement": {
            "title": "Gestione dei sensori RF",
            "points": {
              "1": "Un record di sensore RF abbinato conserva i metadati di riconoscimento e di apprendimento.",
              "2": "Un record di Gestione sensori controlla nome, tipo, stato di attivazione, zona e comportamento dell'allarme.",
              "3": "Un binary_sensor facoltativo di Home Assistant è una proiezione di comodità, non la fonte di verità dell'RF.",
              "4": "Eliminare o disattivare un livello non significa che tutti gli altri livelli siano stati rimossi."
            },
            "summary": "Distingui tra record RF abbinati, sensori gestiti ed entità HA.",
            "intro": "Il registro di RF Bridge possiede l'identità radio; Gestione sensori possiede la configurazione rivolta all'allarme."
          },
          "edgeCases": {
            "title": "Casi limite importanti",
            "points": {
              "1": "Una singola azione fisica di solito genera molti frame duplicati; la soppressione dei burst è prevista.",
              "2": "I frame di batteria o di supervisione possono arrivare senza alcuna azione dell'utente.",
              "3": "Un frame di chiusura perso può lasciare non aggiornato lo stato proiettato del contatto fino alla prossima osservazione.",
              "4": "Due dispositivi con identificatori sovrapposti non devono avere proprietà in conflitto.",
              "5": "Disturbi intenzionali, replay, interferenze o una batteria scarica possono impedire una ricezione affidabile."
            },
            "intro": "I semplici dispositivi RF hanno limiti reali che la configurazione non può eliminare del tutto.",
            "summary": "Tieni conto di frame duplicati, messaggi di batteria, interferenze e incertezza sullo stato nei collegamenti unidirezionali."
          },
          "security": {
            "title": "Sicurezza e privacy",
            "points": {
              "1": "Non usare un telecomando o un sensore RF come unico fattore di identità per un'autorizzazione sensibile al disinserimento.",
              "2": "Usa PIN, tag o altre credenziali gestite tramite la normale pipeline di autorizzazione di RUBISE.",
              "3": "Non pubblicare mai codici RF grezzi, credenziali, PIN o firme della casa in schermate o log pubblici.",
              "4": "Limita l'esposizione degli eventi di compatibilità e proteggi Home Assistant, MQTT, ESPHome e l'accesso alla rete.",
              "5": "Conserva un backup provato e controlla l'attività RF insolita prima di fidarti di nuove associazioni."
            },
            "intro": "La maggior parte dei sensori a 433 MHz economici non offre autenticazione né riservatezza robuste.",
            "summary": "Tratta l'RF come un ingresso osservabile e riproducibile e tieni le prove sensibili fuori dall'interfaccia ordinaria."
          },
          "frequency": {
            "title": "Compatibilità a 433 MHz",
            "summary": "La sola frequenza non garantisce la compatibilità del protocollo.",
            "points": {
              "1": "Prima di acquistare l'hardware, verifica la frequenza del dispositivo e le normative radio locali.",
              "2": "I prodotti cifrati, a codice variabile, bidirezionali o proprietari potrebbero non essere apprendibili.",
              "3": "La portata dipende da antenne, pareti, interferenze, batterie e posizione del ricevitore."
            },
            "intro": "Un ricevitore deve supportare la modulazione e il protocollo prodotti dal sensore fisico."
          },
          "zonesModes": {
            "title": "Zone e modalità inserite",
            "points": {
              "1": "Dopo l'abbinamento, assegna il sensore gestito alla zona desiderata.",
              "2": "Includi o escludi deliberatamente quella zona in ogni modalità di inserimento.",
              "3": "Usa l'attività in tempo reale e una prova di inserimento controllata per verificare l'intero percorso."
            },
            "summary": "Prima avviene il riconoscimento; il criterio attuale dell'allarme decide la conseguenza.",
            "intro": "Un'attivazione RF valida può essere bloccata intenzionalmente dalla configurazione di zona e modalità."
          },
          "architecture": {
            "title": "Come i dati raggiungono RUBISE",
            "intro": "RUBISE separa il trasporto radio dal riconoscimento e dall'autorizzazione dell'allarme.",
            "points": {
              "1": "Un ricevitore cattura un frame e un'integrazione fidata inoltra un'osservazione normalizzata.",
              "2": "RF Bridge raggruppa i frame ripetuti in burst e li associa a un sensore abbinato di cui è proprietario.",
              "3": "Un evento riconosciuto entra in Gestione sensori, dove vengono applicati i criteri di zona e di modalità.",
              "4": "I frame RF grezzi non devono richiamare direttamente le transizioni dell'allarme né aggirare la pipeline dei sensori gestiti."
            },
            "summary": "Dal ricevitore a ESPHome o all'integrazione, poi riconoscimento, Gestione sensori e logica dell'allarme."
          },
          "testing": {
            "title": "Lista di controllo per le prove sicure",
            "points": {
              "1": "Mantieni l'allarme disinserito e verifica che il ricevitore veda il dispositivo fisico.",
              "2": "Abbina un dispositivo e verifica nome, tipo e proprietà della firma.",
              "3": "Usa l'attività in tempo reale per provare ogni stato o attivazione di movimento previsti.",
              "4": "Verifica che il traffico di accompagnamento/di stato non sia contrassegnato come in grado di attivare.",
              "5": "Assegna la zona corretta e verifica l'inclusione nella modalità di inserimento prevista.",
              "6": "Esegui una prova di inserimento controllata con un metodo di disinserimento autorizzato a portata di mano."
            },
            "intro": "Una sola acquisizione radio riuscita non è una prova completa dell'allarme.",
            "summary": "Verifica ricezione, riconoscimento, criteri e comportamento dell'allarme, un livello alla volta."
          },
          "diagnostics": {
            "title": "Diagnostica e avvisi",
            "points": {
              "1": "Associazione in sospeso e nessuna ancora di attivazione indicano un apprendimento incompleto.",
              "2": "Bloccato dalla modalità significa che il riconoscimento è riuscito ma il criterio dell'allarme ha impedito l'attivazione.",
              "3": "Filtrato di solito indica un burst duplicato o traffico di accompagnamento che non attiva.",
              "4": "Richiede verifica, anomalia e prove sui codici richiedono un'interpretazione umana deliberata.",
              "5": "Scarica la diagnostica per l'assistenza, ma tratta il file come metadati sensibili della casa."
            },
            "summary": "Leggi prove, soppressioni e blocchi dei criteri senza esporre i segnali grezzi della casa.",
            "intro": "La diagnostica spiega la qualità del riconoscimento e perché un'osservazione è diventata o no un'attivazione."
          },
          "sensorBehavior": {
            "title": "Comportamento dei sensori e apprendimento",
            "points": {
              "1": "I codici primari identificano le prove di attivazione apprese durante un abbinamento deliberato.",
              "2": "I codici secondari possono rappresentare batteria, manomissione, supervisione, stato o altro traffico di accompagnamento sconosciuto.",
              "3": "L'apprendimento migliora con osservazioni reali ripetute e pulite.",
              "4": "Reimposta l'apprendimento solo quando le prove sono obsolete o una modifica deliberata dell'hardware lo richiede."
            },
            "summary": "Le osservazioni ripetute distinguono le prove di attivazione dal traffico di batteria, manomissione e supervisione.",
            "intro": "Molti sensori RF trasmettono diversi codici correlati; non tutti i codici posseduti devono attivare l'allarme."
          },
          "doorMapping": {
            "title": "Associazione di porta aperta e chiusa",
            "summary": "Lo stato della porta richiede prove direzionali affidabili.",
            "points": {
              "1": "Usa cicli deliberati di apertura e chiusura durante l'abbinamento ed evita di spostare altri dispositivi RF.",
              "2": "Associazione in sospeso significa che la proprietà esiste ma il significato direzionale è ancora incerto.",
              "3": "Non forzare manualmente un'associazione di stato partendo da una sola osservazione.",
              "4": "Prova entrambe le transizioni nell'attività in tempo reale prima di fare affidamento sulla cronologia aperto/chiuso."
            },
            "intro": "Un contatto abbinato può essere riconosciuto prima che RUBISE sappia con certezza quale osservazione significhi aperto o chiuso."
          },
          "importExport": {
            "title": "Importazione, esportazione e ripristino",
            "summary": "Convalida le modifiche al registro prima di applicarle.",
            "points": {
              "1": "Esporta prima di una manutenzione importante del registro RF.",
              "2": "Convalida un'importazione e controlla le firme sicure, duplicate e in conflitto.",
              "3": "Aggiungi in sicurezza è l'impostazione predefinita prudente; sostituisci i conflitti e sostituisci tutto richiedono una verifica deliberata.",
              "4": "Le importazioni non sostituiscono una prova fisica controllata dopo il ripristino."
            },
            "intro": "Le esportazioni conservano la configurazione dei sensori abbinati per migrazione e ripristino; le importazioni possono entrare in conflitto con la proprietà attuale."
          },
          "binarySensors": {
            "title": "Sensori binari di Home Assistant facoltativi",
            "points": {
              "1": "Queste entità riflettono lo stato RF gestito e sono facoltative.",
              "2": "Disattivarle non disattiva il riconoscimento RF interno di RUBISE.",
              "3": "Non reinviare l'entità proiettata a RUBISE come sorgente di allarme duplicata."
            },
            "intro": "RUBISE può creare entità binary_sensor di HA per i sensori RF integrati.",
            "summary": "Espone gli stati riconosciuti per dashboard e automazioni senza creare un secondo percorso dell'allarme."
          },
          "triggerAuthority": {
            "title": "Proprietà e autorità di attivazione",
            "points": {
              "1": "L'abbinamento dimostra che i codici appartengono a un solo record di sensore RF.",
              "2": "I codici in grado di attivare sono un sottoinsieme più ristretto, supportato da prove di attivazione.",
              "3": "I codici di accompagnamento che non attivano possono aggiornare la diagnostica senza emettere un'attivazione.",
              "4": "Continuano ad applicarsi lo stato di attivazione del sensore, l'inclusione nella zona, la modalità di inserimento, le esclusioni e lo stato dell'allarme."
            },
            "summary": "Un codice riconosciuto non è automaticamente autorizzato ad attivare l'allarme.",
            "intro": "L'associazione non conferisce autorità di attivazione. RUBISE richiede prove di attivazione apprese in modo esplicito e il normale criterio dell'allarme."
          },
          "compatibility": {
            "title": "Eventi di compatibilità esterni",
            "summary": "Pubblica l'attività RF integrata convalidata per automazioni e altre integrazioni.",
            "points": {
              "1": "Attiva l'emissione solo quando un'automazione o un'integrazione fidata ha bisogno del contratto pubblico degli eventi.",
              "2": "I nomi degli eventi restano stabili: rf_bridge_burst, rf_bridge_frame, sensore, batteria e risultati dell'abbinamento.",
              "3": "Ogni evento emesso porta marcatori di origine integrata e campi normalizzati.",
              "4": "Tratta i valori RF e gli identificatori dei sensori come telemetria privata della casa."
            },
            "intro": "Gli eventi di compatibilità esterni sono eventi facoltativi, solo in uscita. RUBISE non tratta mai gli eventi rf_bridge_* generati dall'esterno come ingresso RF."
          },
          "advanced": {
            "title": "Modalità avanzata e riferimento dei servizi",
            "points": {
              "1": "Usa i servizi per acquisizione controllata, abbinamento, esportazione/importazione, annuncio all'avvio e reimpostazione dell'apprendimento.",
              "2": "Le chiamate ai servizi convalidano comunque i payload e passano dal gestore di RF Bridge.",
              "3": "Evita di modificare manualmente le firme, a meno che tu non abbia acquisito e verificato il comportamento fisico."
            },
            "summary": "Usa gli strumenti di basso livello solo quando il normale flusso guidato non basta.",
            "intro": "La modalità avanzata mostra prove e controlli di manutenzione; non allenta le regole di sicurezza dell'allarme."
          }
        },
        "backToOverview": "Torna al riepilogo",
        "context": {
          "what": {
            "title": "Sei alle prime armi con RF Bridge?",
            "description": "Controlla l'architettura, la configurazione iniziale e i confini di sicurezza prima di abbinare."
          },
          "diagnostics": {
            "title": "Trasforma gli avvisi in azioni sicure",
            "description": "Usa le prove e la verifica delle anomalie senza promuovere codici RF incerti."
          },
          "pairing": {
            "title": "Abbina con una sequenza di prova deliberata",
            "description": "Vedi i passaggi di abbinamento specifici per ogni sensore, le acquisizioni attese e la gestione dei duplicati."
          },
          "sensorManagement": {
            "title": "Capisci proprietà e autorità di attivazione",
            "description": "Scopri come differiscono i record abbinati, i sensori gestiti, le zone, le modalità e le entità HA facoltative."
          },
          "importExport": {
            "title": "Esegui il backup senza importare conflitti non sicuri",
            "description": "Controlla la convalida, le strategie di unione e il contenuto di un'esportazione RF."
          },
          "openGuide": "Apri la guida correlata",
          "settings": {
            "title": "Configura il runtime integrato",
            "description": "Attiva l'elaborazione RF, gli eventi di compatibilità, le entità di Home Assistant e la conservazione dell'abbinamento da questa vista di impostazioni dedicata."
          }
        },
        "safetyTitle": "Confine di sicurezza",
        "snapshot": {
          "paired": "Sensori RF abbinati",
          "binarySensors": "Sensori binari HA",
          "runtime": "Runtime integrato",
          "externalEvents": "Compatibilità con eventi autonomi",
          "bursts": "Burst diagnostici conservati",
          "compatEvents": "Emissione di eventi legacy"
        },
        "loading": "Caricamento della guida di RF Bridge...",
        "jumpLabel": "Vai alla sezione della guida di RF Bridge",
        "title": "Guida alla configurazione e alla sicurezza di RF Bridge",
        "snapshotTitle": "Istantanea dell'installazione attuale",
        "snapshotUnavailable": "Istantanea in tempo reale di RF Bridge non disponibile",
        "loadFailed": "Non è stato possibile caricare la vista Guida.",
        "snapshotUnavailableHelp": "La guida resta disponibile. Non è stato possibile caricare i metadati di esecuzione e nessun comportamento RF è stato modificato.",
        "snapshotDescription": "Conteggi e interruttori, senza dati privati, tratti dal registro attuale di RF Bridge. I codici RF grezzi non vengono mai mostrati qui.",
        "failureIsolation": "L'abbinamento, il riconoscimento e il funzionamento dell'allarme di RF Bridge non ne risentono. Riprova a caricare la guida o continua a usare le altre schede.",
        "description": "Scopri come i dispositivi a 433 MHz raggiungono RUBISE, come abbinare i sensori in sicurezza, come interpretare la diagnostica e come fare prove senza indebolire le protezioni dell'allarme.",
        "safetySummary": "I frame RF grezzi non devono aggirare il gestore di abbinamento e riconoscimento di RF Bridge. L'abbinamento identifica la proprietà; i normali controlli di Gestione sensori, zona, modalità e allarme decidono comunque se un evento può attivare l'allarme.",
        "eventsOutputOnly": "Questi eventi sono solo in uscita. RUBISE non agisce sugli eventi rf_bridge_* generati da altri sistemi.",
        "eventField": "Campo",
        "eventFieldType": "Tipo",
        "eventFieldRequired": "Obbligatorio"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Uno di questi codici RF appartiene già a un altro sensore, quindi non è stato salvato. Apri quel sensore oppure abbina di nuovo."
      }
    },
    "esphome": {
      "title": "Gestione ESPHome",
      "yamlBuilder": "Generatore YAML",
      "devices": "Dispositivi gestiti",
      "managedDevices": "Dispositivi ESPHome gestiti",
      "discoveryResults": "Risultati del rilevamento",
      "relay": "Relè",
      "stateChecker": "Controllo di stato",
      "alarmPanel": "Pannello di allarme",
      "manager": {
        "intro": "Aggiungi i dispositivi ESPHome già collegati a Home Assistant, assegna loro il ruolo in RUBISE Home Alarm e ispeziona i servizi specifici del ruolo generati per loro.",
        "discoveryHint": "Il rilevamento è a consenso. I dispositivi rilevati non vengono mai gestiti finché non li aggiungi.",
        "discovering": "Rilevamento in corso...",
        "discover": "Rileva ESPHome",
        "reloadBridge": "Ricarica il bridge",
        "addManually": "Aggiungi manualmente",
        "noManagedDevices": "Ancora nessun dispositivo ESPHome gestito. Usa il rilevamento o aggiungi un dispositivo manualmente.",
        "discoveryIntro": "I dispositivi ESPHome vengono rilevati dai registri dei dispositivi e delle entità di Home Assistant. La deduzione del ruolo è prudente; controlla o personalizza il ruolo prima di salvare.",
        "noDiscoveryResults": "Nessun dispositivo ESPHome trovato. Puoi comunque aggiungere un dispositivo manualmente con il suo prefisso di nodo/servizio ESPHome.",
        "availableEntities": "Entità disponibili",
        "alreadyManaged": "Già gestito",
        "addDevice": "Aggiungi un dispositivo ESPHome gestito",
        "editDevice": "Modifica il dispositivo ESPHome gestito",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostica",
            "refresh": "Aggiorna lo stato",
            "openBuilder": "Apri il generatore del firmware",
            "openStage2": "Apri il firmware della fase 2",
            "reviewUnprotected": "Controlla la modalità non protetta"
          },
          "permission": {
            "enabled": "Attivato",
            "disabled": "Disattivato",
            "unknown": "Non verificato"
          },
          "registration": {
            "ready": "Registrate",
            "unknown": "Non verificato",
            "pending": "Registrazione in sospeso"
          },
          "labels": {
            "readinessReason": "Idoneità",
            "actionRegistration": "Azioni richieste",
            "haPermission": "Permesso di azione HA",
            "lastManifest": "Ultimo manifesto del firmware"
          },
          "stage": "fase {{stage}}",
          "grow": {
            "ready": "Inizializzato",
            "unknown": "Non verificato",
            "failed": "Inizializzazione non riuscita"
          },
          "methods": {
            "unknown": "Non segnalato",
            "enhanced_github": "Avanzata da GitHub",
            "native_two_flash": "Nativa in due caricamenti",
            "unprotected_native": "Nativa non protetta",
            "enhanced_local_copy": "Avanzata da copia locale"
          },
          "notObserved": "Non osservato",
          "readiness": {
            "unknown": "Idoneità sconosciuta"
          },
          "refreshing": "Aggiornamento dello stato delle impronte digitali…",
          "statusRefreshed": "Idoneità delle impronte digitali aggiornata.",
          "title": "Sicurezza e idoneità delle impronte digitali",
          "openingBuilder": "Apertura della definizione del firmware collegata…",
          "statusRefreshFailed": "Non è stato possibile aggiornare l'idoneità delle impronte digitali.",
          "builderUnavailable": "Nessuna definizione esatta del Generatore YAML è collegata a questo lettore.",
          "help": "Gestione ESPHome si occupa del firmware e della sicurezza fisica del modulo. Gestione credenziali si occupa dei collegamenti agli utenti e dell'iscrizione."
        },
        "modern": {
          "notLinked": "Non collegato",
          "relayTransport": {
            "healthy": "Integro",
            "disconnected": "Disconnesso",
            "unknown": "Nessuna verifica osservata",
            "transport_unconfirmed": "Trasporto non confermato",
            "application_error": "Percorso di Home Alarm non disponibile"
          },
          "groups": {
            "credential_reader": "Lettori di credenziali",
            "relay": "Relè",
            "alarm_panel": "Pannelli di allarme",
            "other": "Altri dispositivi",
            "state_checker": "Controlli di stato"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Non disponibile",
            "waiting": "In attesa"
          },
          "actions": {
            "details": "Dettagli",
            "copy": "Copia",
            "testReader": "Prova il lettore",
            "more": "Altre azioni",
            "toggle": "Attiva o disattiva {{name}}"
          },
          "sections": {
            "removed": "Dispositivi rimossi",
            "suppressed": "Rilevamenti soppressi"
          },
          "discovery": {
            "reachable": "Raggiungibile",
            "unknownRole": "Ruolo sconosciuto",
            "prefixConflict": "Conflitto di prefisso",
            "noLiveEntities": "Nessuna entità attiva",
            "addressConflict": "Conflitto di indirizzo HA",
            "resolveFirst": "Risolvi prima in HA",
            "cleanupCandidate": "Candidato alla pulizia in HA",
            "identityChanged": "Identità del nodo cambiata",
            "conflictHelp": "RUBISE non lo ricollegherà automaticamente. Risolvi prima in Home Assistant la voce ESPHome in conflitto."
          },
          "drawer": {
            "overview": "Riepilogo",
            "diagnostics": "Diagnostica",
            "entities": "Entità",
            "services": "Servizi",
            "navigation": "Dettagli del dispositivo"
          },
          "labels": {
            "role": "Ruolo",
            "state": "Stato",
            "origin": "Origine",
            "availability": "Disponibilità",
            "entities": "Entità",
            "services": "Servizi",
            "node": "Nodo ESPHome",
            "lastEvent": "Ultimo evento",
            "lastProbe": "Ultima verifica",
            "haDevice": "Dispositivo di Home Assistant",
            "capabilities": "Capacità",
            "profile": "Profilo del ruolo",
            "probeResult": "Esito della verifica",
            "readerChannel": "Canale del lettore",
            "relayTransport": "Trasporto del relè",
            "credentialClass": "Classe di credenziale",
            "inputs": "Ingressi di credenziali",
            "lastActivity": "Ultima attività sicura",
            "lastProbeSuccess": "Ultima verifica riuscita",
            "bootAnnouncement": "Annuncio all'avvio",
            "transport": "Trasporto dell'API nativa",
            "synchronization": "Sincronizzazione dello stato",
            "pendingReboot": "Motivo del riavvio in sospeso",
            "recoveryLevel": "Livello di backoff del recupero"
          },
          "manual": "Manuale",
          "deviceCountOne": "1 dispositivo",
          "deviceCount": "{{count}} dispositivi",
          "deviceCount_one": "{{count}} dispositivo",
          "unknownNode": "Nodo sconosciuto",
          "outgoingServices": "Da Home Assistant a ESPHome",
          "navigation": "Viste di Gestione ESPHome",
          "incomingServices": "Da ESPHome a Home Alarm",
          "health": {
            "online": "Connesso a Home Assistant.",
            "fingerprintReady": "Il lettore di impronte digitali è pronto.",
            "disabled": "Il dispositivo è disattivato in RUBISE.",
            "waiting": "In attesa dello stato di un'entità collegata.",
            "fingerprintAction": "La sicurezza delle impronte digitali richiede attenzione.",
            "firmwareAction": "Il firmware delle impronte digitali richiede attenzione.",
            "unavailable": "Nessuna entità collegata è attualmente disponibile."
          },
          "subtitle": "{{count}} dispositivi gestiti",
          "subtitle_one": "{{count}} dispositivo gestito",
          "copied": "Copiato negli appunti.",
          "sectionHelp": {
            "removed": "Esclusi dal rilevamento.",
            "discovered": "Candidati trovati in Home Assistant.",
            "suppressed": "Il rilevamento automatico è bloccato."
          },
          "entitySummary": "{{count}} entità di Home Assistant collegate",
          "entitySummary_one": "{{count}} entità di Home Assistant collegata",
          "notObserved": "Non osservato dal riavvio",
          "noEntities": "Nessuna entità di Home Assistant collegata.",
          "serviceCount": "{{incoming}} in ingresso · {{outgoing}} in uscita",
          "copyFailed": "Non è stato possibile copiare negli appunti.",
          "noOutgoingServices": "Nessun servizio in uscita per questo ruolo.",
          "noIncomingServices": "Nessun servizio in ingresso per questo ruolo.",
          "noFingerprint": "Questo lettore non dichiara la capacità di leggere impronte digitali.",
          "noReaderDiagnostics": "Nessuna diagnostica specifica del lettore è disponibile per il ruolo di questo dispositivo.",
          "bootAnnouncement": {
            "pending": "In attesa",
            "received": "Ricevuto"
          },
          "synchronization": {
            "pending": "In attesa",
            "ready": "Pronto",
            "unavailable": "Non disponibile",
            "unknown": "Non osservato"
          },
          "transportHealthySyncUnavailable": "Trasporto integro, sincronizzazione dello stato non disponibile.",
          "form": {
            "role": "Ruolo",
            "chooseRole": "Scegli il ruolo",
            "deviceLabel": "Etichetta del dispositivo",
            "haDeviceId": "ID dispositivo HA",
            "noBuilderLink": "Nessun collegamento al generatore",
            "bridgeBehavior": "Comportamento del bridge",
            "credentialReader": "Lettore di credenziali",
            "entityIds": "ID delle entità collegate",
            "suggestedRole": "Ruolo suggerito: {{role}}.",
            "node": "Nodo ESPHome / prefisso del servizio",
            "builderModule": "Modulo del generatore YAML collegato",
            "deviceLabelHelp": "Nome descrittivo mostrato solo in Home Alarm.",
            "roleRequired": "Scegli il ruolo del dispositivo gestito prima di salvare.",
            "nodeHelp": "Usato per costruire nomi di servizi come node_alarm_state_update.",
            "roleHelp": "Controlla il profilo dei servizi in ingresso e in uscita generati.",
            "haDeviceIdHelp": "ID del dispositivo nel registro, facoltativo. Il rilevamento lo compila automaticamente quando disponibile.",
            "entityIdsHelp": "Entità facoltative separate da virgola usate come contesto e per future deduzioni di capacità.",
            "builderModuleHelp": "Solo una relazione facoltativa. Lo YAML del generatore e la gestione del dispositivo reale restano indipendenti.",
            "bridgeBehaviorHelp": "I servizi ESPHome in ingresso di inserimento e disinserimento usano il normale percorso dell'allarme di Home Assistant con il codice o PIN fornito. Non aggirano mai i controlli del PIN né del blocco."
          },
          "purge": {
            "title": "Elimina definitivamente {{name}}",
            "resetSecurity": "Reimposta la sicurezza del modulo",
            "keepSecurityHelp": "Senza questa reimpostazione il modulo resta bloccato. RUBISE ne conserva la password, così il modulo può essere aggiunto di nuovo.",
            "deleteSlot": "Elimina un solo slot di modello",
            "deleteAll": "Elimina tutti i modelli di impronte digitali",
            "warning": "Elimina definitivamente questa configurazione ESPHome. Le credenziali delle impronte digitali di questa incarnazione vengono revocate subito. La pulizia dell'hardware viene eseguita ora, quando possibile, e resta in sospeso per l'esatto dispositivo ritirato se è offline."
          },
          "confirm": {
            "restore": "Ripristinare {{name}}?",
            "rediscovery": "Consentire il rilevamento di {{name}}?",
            "remove": "Rimuovere {{name}} da Gestione ESPHome? I suoi servizi RUBISE e l'autorità delle credenziali derivata verranno revocati, ma la cronologia viene conservata e il dispositivo potrà essere ripristinato disattivato."
          },
          "feedback": {
            "reloaded": "Bridge ESPHome ricaricato.",
            "purged": "Dispositivo ESPHome gestito eliminato definitivamente.",
            "enabled": "Dispositivo attivato e bridge ricaricato.",
            "disabled": "Dispositivo disattivato e bridge ricaricato.",
            "rediscoveryAllowed": "Il rilevamento automatico è di nuovo consentito.",
            "saved": "Dispositivo ESPHome gestito salvato e bridge ricaricato.",
            "discoveryFound": "Il rilevamento ha trovato {{count}} dispositivi ESPHome candidati.",
            "discoveryFound_one": "Il rilevamento ha trovato {{count}} dispositivo ESPHome candidato.",
            "excluded": "Dispositivo ESPHome gestito escluso e bridge ricaricato.",
            "restored": "Dispositivo ESPHome gestito ripristinato in stato disattivato.",
            "operationFailed": "L'operazione di Gestione ESPHome non è stata completata. Aggiorna lo stato del dispositivo prima di riprovare.",
            "partialFailure": "La configurazione è stata salvata, ma un'operazione successiva è ancora in sospeso o non è riuscita. Controlla lo stato del dispositivo e riprova."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Permesso di azione HA",
            "expectedFirmware": "Firmware previsto",
            "observedFirmware": "Firmware osservato",
            "connection": "Connessione risolta",
            "connectionEvidence": "Prove della connessione",
            "lastIngressResult": "Esito dell'ultimo ingresso",
            "actionRegistered": "Azione RF registrata",
            "lastIngress": "Ultimo ingresso RF accettato",
            "ingressCounts": "Ingressi ricevuti / accettati / rifiutati"
          },
          "actions": {
            "regenerateV3": "Rigenera e carica la v3",
            "openBuilder": "Apri il generatore del firmware del relè"
          },
          "health": {
            "applicationError": "Il giro di andata e ritorno dell'API nativa funziona, ma il percorso RF integrato non è disponibile.",
            "firmwareUpdateRequired": "Il firmware del relè è incompatibile o il suo artefatto salvato non è aggiornato. Rigenera e carica la v3."
          }
        }
      },
      "help": {
        "title": "Guida",
        "required": "Obbligatorio",
        "optional": "Facoltativo",
        "sensitive": "Sensibile",
        "roles": {
          "alarm_panel": {
            "title": "Pannello di allarme",
            "description": "Un dispositivo con tastierino/display che riceve aggiornamenti in tempo reale su stato e criteri e richiede intenti di inserimento, disinserimento, credenziali, abbinamento ed emergenza tramite la normale pipeline di sicurezza di RUBISE."
          },
          "title": "Ruoli gestiti",
          "state_checker": {
            "title": "Controllo di stato",
            "description": "Un dispositivo di stato con display o LED che riceve aggiornamenti su stato dell'allarme, attivazione, sensori, abbinamento e SOS. Home Assistant resta l'autorità."
          },
          "relay": {
            "title": "Bridge ricevitore RF",
            "description": "Riceve l'attività grezza o normalizzata dei sensori RF e la inoltra a RUBISE. Questo ruolo non è un controllore generico di sirena fisica, stroboscopio o relè di uscita."
          }
        },
        "copyExample": "Copia l'esempio",
        "builder": {
          "title": "Generatore YAML",
          "description": "Il Generatore YAML crea una configurazione di partenza e un contratto di servizio supportati per una scheda, un display e un ruolo RUBISE selezionati.",
          "limit": "Non è la Dashboard di ESPHome, né il compilatore né lo strumento di caricamento. Convalida lo YAML generato nella tua installazione ESPHome, tieni i segreti nei segreti di ESPHome, compilalo e prova l'hardware reale prima di farci affidamento.",
          "supportedRoles": "Ruoli supportati",
          "supportedBoards": "Preset di schede supportati",
          "generatorVersion": "Versione del contratto del generatore",
          "guideline": "Considera lo YAML generato un esempio funzionante, non l'unico progetto supportato. Il valore di Gestione ESPHome sta nei suoi protocolli: servizi basati sui ruoli tramite l'API nativa, rilevamento tramite la firma dei servizi, sincronizzazione di stato e criteri, controlli di connessione e la sicurezza dei comandi di RUBISE. Anche lo YAML adattato o scritto a mano che implementa gli stessi servizi è supportato allo stesso modo."
        },
        "copySuccess": "Esempio copiato.",
        "direction": {
          "deviceToRubise": "Dal dispositivo a RUBISE",
          "rubiseToDevice": "Da RUBISE al dispositivo"
        },
        "manager": {
          "title": "Dispositivi gestiti",
          "description": "Dispositivi gestiti collega un nodo ESPHome già registrato in Home Assistant a un ruolo RUBISE. Il ruolo controlla quali servizi del nodo RUBISE registra e chiama.",
          "discovery": "Il rilevamento propone solo dei candidati. Controlla il prefisso del nodo e il ruolo prima di aggiungere un dispositivo; la deduzione del ruolo è volutamente prudente. Ricarica il bridge dopo aver cambiato i servizi YAML personalizzati."
        },
        "troubleshooting": {
          "title": "Risoluzione dei problemi",
          "item2": "Nessun aggiornamento di stato: invia status_ping, verifica che il dispositivo sia attivo e online, poi controlla i log di ESPHome e di Home Assistant.",
          "item3": "Comando rifiutato: leggi command_result; controlla stato dell'allarme, disponibilità della modalità, criterio del PIN, permessi e blocco.",
          "item1": "Servizi mancanti: verifica il prefisso del nodo, il ruolo, i servizi API generati, il ricaricamento del bridge e il permesso di azione di Home Assistant.",
          "item4": "Attività RF ignorata: verifica il ruolo di ricevitore RF e invia frame grezzi validi oppure un evento di sensore normalizzato completo.",
          "item7": "Un esempio della Guida è obsoleto: usa l'elenco esatto dei servizi di runtime mostrato qui e segnala la versione dello schema con la diagnostica sicura.",
          "item6": "Lo YAML generato non si convalida più: confronta le modifiche della release di ESPHome e rigenera, poi esegui di nuovo la convalida e la compilazione di ESPHome.",
          "item5": "Il display o il tastierino si comporta in modo scorretto: confronta scheda, display, rotazione, dimensioni, pin e impostazioni della matrice touch/tasti generati con l'hardware reale."
        },
        "availableRoles": "Disponibile per i ruoli",
        "limitations": {
          "title": "Limitazioni attuali",
          "item1": "Gestione ESPHome non compila, non carica, non aggiorna né recupera il firmware ESPHome.",
          "item3": "Il ruolo di ricevitore RF non fornisce un contratto generico per relè di uscita dell'allarme fisico.",
          "item2": "Il rilevamento dei ruoli e la deduzione dell'hardware sono suggerimenti, non una prova di cablaggio o di capacità.",
          "item4": "Lo YAML personalizzato e i componenti di terze parti restano responsabilità dell'amministratore e possono cambiare tra le release di ESPHome.",
          "item5": "L'accettazione di un servizio conferma che RUBISE ha elaborato una richiesta; non dimostra che un display, un cicalino, un lettore o un relè fisico abbiano agito correttamente.",
          "item6": "fingerprint_delete_all può essere dichiarato dallo YAML generato del Pannello di allarme come aggancio locale di compatibilità, ma RUBISE attualmente non lo chiama tramite il contratto di runtime gestito."
        },
        "filterRole": "Filtra i servizi per ruolo",
        "setup": {
          "title": "Tutorial di configurazione completa",
          "step1": "Installa ESPHome e aggiungi l'integrazione ESPHome a Home Assistant.",
          "step4": "Convalida e compila lo YAML nella tua installazione ESPHome prima di caricarlo sul dispositivo.",
          "step2": "Crea un modulo del Generatore YAML, scegli il ruolo e l'hardware supportato, poi genera lo YAML.",
          "step3": "Controlla sostituzioni, pin, cablaggio del display, cifratura dell'API, autenticazione OTA e segreti Wi-Fi.",
          "step7": "Ricarica il bridge ESPHome e verifica che i servizi del nodo previsti esistano negli Strumenti per sviluppatori di Home Assistant.",
          "step5": "Aggiungi il dispositivo a Home Assistant e attiva Consenti al dispositivo di eseguire azioni di Home Assistant quando chiama i servizi RUBISE.",
          "step6": "Apri Dispositivi gestiti, rileva o aggiungi il nodo, verifica il prefisso del servizio e assegna il ruolo corrispondente.",
          "step8": "Prova prima la sincronizzazione dello stato, poi prova i comandi con l'allarme disinserito e una normale credenziale autorizzata."
        },
        "serviceReference": {
          "title": "Riferimento completo dei servizi",
          "description": "I servizi hanno come ambito il nodo ESPHome. Sostituisci <NODE> con il prefisso di servizio configurato. I servizi dal dispositivo a RUBISE sono registrati da RUBISE; i servizi da RUBISE al dispositivo devono essere dichiarati nello YAML del dispositivo."
        },
        "filterDirection": "Filtra i servizi per direzione",
        "pinPolicies": "Criteri del PIN per le piattaforme esterne",
        "copyError": "Non è stato possibile copiare l'esempio.",
        "custom": {
          "title": "Modificare lo YAML generato o personalizzato",
          "warning": "Rigenera in un file separato e confronta le modifiche prima di sostituire lo YAML già in uso. Convalida e compila di nuovo dopo ogni cambio di versione di ESPHome, scheda, framework, pin, componente o schema dei servizi.",
          "description": "Sei incoraggiato ad adattare lo YAML generato, o a scriverne uno tuo, per altre schede, display, tastierini, layout o sensori aggiuntivi. Mantieni allineati il prefisso del nodo, le chiavi dei servizi, i nomi e i tipi dei campi con questo riferimento di runtime: è su questo che si basa RUBISE. Quando lo riscrivi, mantieni o reimplementa la logica di recupero e di protezione delle impronte digitali generata."
        },
        "noFields": "Questo servizio non ha campi nel payload.",
        "sync": {
          "title": "Sincronizzazione di stato, criteri e risultati",
          "authority": "Le richieste di inserimento e disinserimento entrano nel normale percorso dei comandi di RUBISE. Permessi del PIN, blocco, disponibilità delle modalità, regole dello stato In allarme e protezione globale dello stato di inserimento vengono applicati prima che il dispositivo riceva il risultato del comando.",
          "description": "Un ping di stato del dispositivo chiede a RUBISE di restituire lo stato attuale dell'allarme e, per i Pannelli di allarme, l'attuale criterio di comando/PIN. Gli aggiornamenti di Controllo di stato e Pannello di allarme portano istantanee del backend invece di creare una seconda macchina a stati dell'allarme."
        },
        "testing": {
          "step1": "Tieni un percorso di recupero funzionante e fai un backup dello YAML in uso.",
          "step4": "Usa status_ping e controlla lo stato restituito prima di provare i comandi.",
          "step2": "Convalida e compila prima di caricare il firmware; gli avvisi non sono una prova sull'hardware.",
          "step3": "Verifica Wi-Fi, API nativa, cifratura, OTA e sincronizzazione dell'ora.",
          "step5": "Prova un'azione autorizzata alla volta, con l'allarme disinserito e nessun incidente attivo.",
          "step6": "Verifica command_result, Cronologia, il comportamento del blocco del PIN, il comportamento alla riconnessione e gli ingressi fisici sul dispositivo reale.",
          "title": "Procedura di prova sicura"
        },
        "contract": {
          "device_policy_sync": "Invia a un Pannello di allarme i requisiti attuali del PIN e il criterio per le piattaforme esterne.",
          "state_sync": "Richiede un'istantanea in tempo reale dello stato del backend; i Pannelli di allarme ricevono anche la sincronizzazione dei criteri dei comandi.",
          "intent_pipeline": "Instrada l'intento del tastierino, di una credenziale, dell'abbinamento, del SOS o della coercizione nel flusso RUBISE corrispondente.",
          "sensor_pipeline": "Instrada frame RF grezzi validi o attività dei sensori normalizzata nella pipeline dei sensori di RUBISE appropriata.",
          "device_feedback": "Restituisce il risultato del comando dal backend, così il dispositivo può mostrare un riscontro di accettato, rifiutato, bloccato o errore.",
          "event_or_state_update": "Invia al dispositivo un evento o un'istantanea di stato definiti dal backend. Un errore di invio non altera lo stato dell'allarme.",
          "pairing_event": "Pubblica un segnale di abbinamento per il flusso di abbinamento di RUBISE configurato; non crea direttamente un sensore d'allarme.",
          "command_result": "Esegue la normale pipeline dei comandi dell'allarme di RUBISE e, quando supportato, restituisce un risultato strutturato del comando al dispositivo gestito di origine."
        },
        "unavailable": "La Guida di ESPHome è temporaneamente non disponibile. Dispositivi gestiti e Generatore YAML restano disponibili.",
        "nativeApiNotice": "I moduli ESPHome di RUBISE usano l'API ESPHome nativa di Home Assistant. MQTT non è necessario per questi contratti di servizio gestiti.",
        "description": "Configura i dispositivi ESPHome per RUBISE, scopri ogni ruolo gestito e usa il riferimento completo dei servizi dell'API nativa.",
        "acceptedValues": "Valori accettati",
        "openBuilder": "Apri il Generatore YAML"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Clock SPI richiesto dall'RC522.",
          "mosiHelp": "Uscita del controller verso il lettore.",
          "misoHelp": "Uscita del lettore verso il controller.",
          "resetHelp": "Facoltativo. L'IRQ di solito si lascia scollegato.",
          "csHelp": "Il pin dell'RC522 contrassegnato SDA è il chip select SPI, non l'SDA I²C.",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "Bus SPI dell'RC522",
          "useBoardDefaults": "Usa i pin SPI consigliati per questa scheda",
          "custom": "Modalità SPI personalizzata: Clock, MOSI e MISO devono essere tutti selezionati.",
          "resolved": "Ricavato dalla scheda selezionata: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Questa scheda personalizzata non ha impostazioni SPI predefinite note. Disattiva le impostazioni predefinite della scheda e scegli tutti e tre i pin SPI."
        },
        "enable": "Attiva il lettore RFID/NFC RC522",
        "powerWarning": "Alimenta l'RC522 solo a 3,3 V. Collegarlo a 5 V può danneggiare il lettore.",
        "description": "L'RC522 richiede un bus SPI completo. Clock, MOSI e MISO provengono per impostazione predefinita dal profilo della scheda selezionata."
      },
      "gpioPlanner": {
        "planning": "Pianificazione in corso…",
        "auto": "Selezione automatica",
        "removeButton": "Rimuovi il pulsante",
        "displayEnable": "Attiva il display",
        "moveUp": "Sposta il pulsante in alto",
        "hold3": "Tieni premuto 3–5 secondi",
        "moveDown": "Sposta il pulsante in basso",
        "risky": "Pin rischiosi: {details}.",
        "custom": "Assegnazione personalizzata",
        "hold5": "Tieni premuto 5–10 secondi",
        "ledEnable": "Attiva i LED di stato",
        "addButton": "Aggiungi un pulsante fisico",
        "press": "Pressione (meno di 3 secondi)",
        "hold10": "Tieni premuto 10 secondi o più",
        "shared": "{source}; linea condivisa del bus {bus}.",
        "unverified": "Pin della scheda non verificati: {details}.",
        "applied": "È stato applicato un piano GPIO senza conflitti.",
        "extendedTitle": "Sto usando una scheda con GPIO aggiuntivi",
        "resolve": "Risolvi i conflitti / Riapplica i consigli",
        "displayHelp": "Disattiva per pannelli con soli pulsanti, solo credenziali o senza display.",
        "ledHelp": "Disattiva quando il pannello non ha indicatori di stato singoli o RGB.",
        "insufficient": "I moduli selezionati richiedono più GPIO; controlla le assegnazioni segnalate.",
        "buttonLimit": "Fino a otto pulsanti. Ogni pressione prolungata completata esegue esattamente un'azione di durata al rilascio.",
        "capacity": "Non resta alcun GPIO sicuro per {roles}. Disattiva un modulo, riduci le dimensioni del tastierino o configura qui sotto una scheda più grande.",
        "extendedHelp": "Consente l'inserimento manuale di GPIO0–GPIO99 fuori dal profilo ESP32 classico selezionato. Non consente cablaggi duplicati fuori dai bus né assegnazioni note come elettricamente non valide."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Copiato",
          "copyYaml": "Copia lo YAML",
          "copyKey": "Copia la chiave",
          "download": "Scarica",
          "title": "YAML generato",
          "downloadStageOne": "Scarica la fase 1",
          "downloadStageTwo": "Scarica la fase 2",
          "copyStageOne": "Copia lo YAML della fase 1",
          "copyStageTwo": "Copia lo YAML della fase 2",
          "stageOneTitle": "Fase 1: cambia la password del modulo",
          "savedApiKey": "Chiave di cifratura API salvata per questo YAML",
          "stageTwoTitle": "Fase 2: riconnettiti con la nuova password",
          "stageTwoLocked": "Conferma il completamento della fase 1 per mostrare e attivare la fase 2.",
          "stageOneAck": "Ho caricato correttamente la fase 1 e ho conservato la password generata.",
          "savedApiKeyHelp": "Questa chiave è memorizzata con questo modulo del generatore e riutilizzata quando questo YAML viene rigenerato.",
          "stageTwoHelp": "Carica questo file per secondo. Usa la stessa password generata e non tenta un altro cambio.",
          "stageOneHelp": "Carica per primo questo file. Si connette con la password attuale o di fabbrica e scrive la nuova password generata."
        },
        "localTo": "in",
        "consider": "Da valutare:",
        "meta": {
          "noManualFiles": "Nessun file manuale",
          "oneFlash": "1 caricamento del firmware",
          "passwordBinding": "Associazione della password",
          "twoFlashes": "2 caricamenti del firmware",
          "stockEsphome": "Componente ESPHome standard",
          "manualCopy": "Copia manuale del componente",
          "offlineCompile": "Offline dopo la copia locale",
          "noModuleIdentity": "Nessun controllo dell'identità del modulo",
          "firstCompileInternet": "Internet per la prima compilazione",
          "enhanced": "Associazione di password e indirizzo"
        },
        "default": "Impostazione predefinita consigliata",
        "title": "Sicurezza del modulo per impronte digitali",
        "methods": {
          "native": {
            "title": "Protezione nativa di ESPHome in due caricamenti",
            "risk": "Entrambi i caricamenti sono necessari. Perdere la password generata o saltare la fase 2 può lasciare il modulo inaccessibile.",
            "body": "Usa ESPHome standard. La fase 1 cambia la password del modulo; la fase 2 si ricollega con la stessa password e rimuove l'istruzione di cambio password."
          },
          "unprotected": {
            "title": "Modalità di compatibilità nativa non protetta",
            "body": "Usa il normale funzionamento delle impronte digitali basato sugli slot, con un solo caricamento e nessun componente esterno.",
            "risk": "Il successo della comunicazione non identifica il modulo fisico originale. Una sostituzione compatibile con gli stessi slot registrati potrebbe essere accettata."
          },
          "github": {
            "title": "Protezione avanzata da una release GitHub fissata",
            "risk": "La prima compilazione richiede l'accesso a GitHub. La release è fissata e cambia solo quando scegli deliberatamente una versione più recente.",
            "body": "Incolla un solo YAML e carica il firmware una volta. ESPHome scarica da una release immutabile il componente autonomo per impronte digitali di RUBISE. Dopo la connessione, RUBISE imposta e verifica una password e un indirizzo casuali del modulo."
          },
          "local": {
            "title": "Protezione avanzata da una copia locale del componente",
            "risk": "Devi mantenere completa la copia locale e aggiornarla manualmente quando scegli un protocollo del componente più recente.",
            "body": "Usa lo stesso componente avanzato senza dipendere da una compilazione online, dopo aver copiato manualmente i cinque file del componente nella cartella components di ESPHome."
          }
        },
        "localFiles": "La destinazione deve contenere esattamente:",
        "localIntro": "Copia la release con il solo componente, oppure copia",
        "nativeWarning": "Completa la fase 1 prima della fase 2. Entrambi i file generati condividono una sola password. Conservala al sicuro; RUBISE non la mostra mai nella diagnostica."
      },
      "builder": {
        "addModule": "Aggiungi modulo/dispositivo",
        "addModuleHeading": "Aggiungi un modulo ESPHome",
        "cancel": "Annulla",
        "close": "Chiudi",
        "configureRc522": "Configura RC522",
        "copied": "Copiato!",
        "copySecrets": "Copia secrets.yaml",
        "currentGenerator": "Generatore attuale",
        "definitionValid": "Definizione valida",
        "definitionValidWarnings": "Definizione valida con avvisi",
        "delete": "Elimina",
        "deleteConfirm": "Eliminare {{name}}?",
        "downloadSecrets": "Scarica secrets.yaml",
        "duplicate": "Duplica",
        "edit": "Modifica",
        "editModule": "Modifica il modulo ESPHome",
        "empty": "Ancora nessun modulo hardware. Aggiungi un modulo Relè, Controllo di stato, Pannello di allarme o Lettore di credenziali per generare il primo YAML ESPHome.",
        "expandedHint": "Vista ampliata dell'anteprima attuale del cablaggio.",
        "generate": "Genera",
        "generatedSecrets": "secrets.yaml generato",
        "generatedSecretsHelp": "Questo file contiene i valori in chiaro dei nomi dei segreti a cui rimanda lo YAML principale. Inserisci queste voci nel secrets.yaml di ESPHome oppure uniscile a un file esistente.",
        "intro": "Genera lo YAML dell'hardware di Home Alarm a partire dalle definizioni dei moduli salvate. La generazione per Relè, Controllo di stato, Pannello di allarme e Lettore di credenziali condivide questo flusso del generatore.",
        "moduleDeleted": "Modulo eliminato.",
        "moduleLabel": "Etichetta del modulo",
        "moduleLabelHelp": "Nome del generatore salvato mostrato in questo pannello; imposta anche i valori predefiniti di nome descrittivo, slug e nomi dei segreti.",
        "moduleType": "Tipo di modulo",
        "moduleTypeHelp": "Scegli il ruolo dell'hardware. Relè, Controllo di stato, Pannello di allarme e Lettore di credenziali riutilizzano lo stesso flusso del generatore, ma mostrano solo i controlli corrispondenti.",
        "needsConfiguration": "Richiede configurazione",
        "noYamlUntilValid": "Non viene mostrato alcun YAML finché la convalida non è superata. La compilazione di ESPHome avviene comunque fuori da Home Assistant.",
        "notValidated": "Non convalidato",
        "save": "Salva",
        "saving": "Salvataggio…",
        "scaffold": "Scheletro",
        "scaffoldOnly": "Per questo tipo la generazione dello YAML nella v1 è solo uno scheletro.",
        "toolbarHint": "Questo generatore convalida la configurazione e la struttura generata, ma non compila ESPHome all'interno di Home Assistant.",
        "validate": "Convalida",
        "validationBlocked": "La convalida della definizione ha bloccato la generazione.",
        "validationPassed": "Convalida della definizione superata. La convalida con la CLI di ESPHome e la compilazione sono controlli separati.",
        "validationWarnings": "Convalida della definizione superata con avvisi. La convalida con la CLI di ESPHome e la compilazione sono controlli separati.",
        "wiringPreview": "Anteprima del cablaggio",
        "zoomTip": "Suggerimento: lo zoom del browser o il pizzico per ingrandire funzionano bene qui per ispezionare i dettagli dei percorsi più stretti.",
        "guidelineTitle": "Lo YAML generato è un punto di partenza",
        "guidelineNotice": "Funziona così com'è generato, ma consideralo una traccia e adattalo al tuo hardware e alle tue esigenze. Il vero valore sta nei protocolli di Gestione ESPHome: trova qualsiasi dispositivo ESPHome che mantenga il prefisso del nodo e i nomi dei servizi e dei campi del proprio ruolo, lo tiene sincronizzato con l'allarme, ne controlla la connessione e fa passare i suoi comandi attraverso i normali controlli di sicurezza di RUBISE. La Guida elenca ogni servizio."
      },
      "ui": {
        "actionButtons": "Pulsanti di azione",
        "activeBuzzer": "Buzzer attivo",
        "activeBuzzerSounder": "Buzzer attivo / avvisatore acustico",
        "advanced": "Avanzate",
        "advancedPathBoardsNotListed": "Percorso avanzato per le schede non elencate sopra. Inserisci l'id esatto della scheda ESPHome.",
        "alarmPanelWiringGuide": "Guida al cablaggio del pannello di allarme",
        "alarmPanelWiringPreview": "Anteprima del cablaggio del pannello di allarme",
        "allListedLevelsEmittedExactly": "Tutti i livelli elencati vengono emessi esattamente come selezionati. NONE disattiva i log del firmware; DEBUG, VERBOSE e VERY_VERBOSE attivano anche il log seriale UART a 115200 baud.",
        "allowedControlledBenchSetupBut": "Consentito per un'installazione di prova controllata, ma fortemente sconsigliato perché chiunque sia nelle vicinanze può collegarsi all'access point di riserva finché è attivo.",
        "allowedControlledBenchSetupBut2": "Consentito per un'installazione di prova controllata, ma fortemente sconsigliato.",
        "alwaysRequirePinLocally": "Richiedi sempre il PIN in locale",
        "anyInputCapableGpioChoose": "Qualsiasi GPIO con capacità di ingresso a tua scelta. Collega questo pin dell'ESP32 al contatto TX del modulo di impronte.",
        "anyOutputCapableGpioChoose": "Qualsiasi GPIO con capacità di uscita a tua scelta. Collega questo pin dell'ESP32 al contatto RX del modulo di impronte.",
        "apiEncryptionKeyCopied": "Chiave di crittografia dell'API copiata.",
        "apiEncryptionKeyGeneratedSave": "Chiave di crittografia dell'API generata. Salva il modulo per mantenerla in questo YAML.",
        "apiEncryptionKeyValue": "Valore della chiave di crittografia dell'API",
        "apiSecretName": "Nome del segreto dell'API",
        "arduinoDefaultAlarmPanelCredential": "Arduino è l'impostazione predefinita per le build di pannello di allarme, lettore di credenziali e controllo di stato, ma puoi cambiarla se devi provare un altro framework.",
        "armingRepeatInterval": "Intervallo di ripetizione durante l'inserimento",
        "assignManagedSensor": "assegna un sensore gestito",
        "backendStillValidatesEveryCommand": "Il backend convalida comunque ogni comando; questa opzione controlla solo quando il pannello fisico chiede conferma in locale.",
        "backlightGpio": "GPIO della retroilluminazione",
        "base64Hint": "ESPHome si aspetta un valore in base64 generato da 32 byte casuali.",
        "beepDuringArmingCountdown": "Segnale acustico durante il conto alla rovescia di inserimento",
        "beepDuringTrigger": "Segnale acustico durante l'attivazione",
        "beepSensorEvents": "Segnale acustico sugli eventi dei sensori",
        "beepStateChanges": "Segnale acustico sui cambi di stato",
        "bindEachLed": "Associa ogni uscita LED a un sensore gestito di RUBISE. Sostituisce la vecchia denominazione fissa {{first}}, {{second}} e simili.",
        "blueLed": "LED blu",
        "boardIdHint": "Scegli l'id della scheda ESPHome separatamente dal framework. Il relè usa ESP-IDF per impostazione predefinita; pannello di allarme, lettore di credenziali e controllo di stato usano Arduino.",
        "boardPreset": "Preimpostazione della scheda",
        "boardSpiDefaults": "Usa i valori SPI predefiniti della scheda",
        "builderGeneratesEsphomeMatrixKeypad": "Il generatore crea matrix_keypad di ESPHome più key_collector. Se premendo 2 si legge 4, o A si legge *, il cablaggio di righe e colonne è invertito.",
        "buzzerBeepDuration": "Durata del segnale acustico del buzzer",
        "buzzerSignalGpio": "GPIO del segnale del buzzer",
        "buzzerVoltage": "Tensione del buzzer",
        "chooseHomeAlarmManagedSensor": "Scegli il sensore gestito di RUBISE che deve accendere questo LED.",
        "clearGpios": "Cancella GPIO",
        "clockFormat": "Formato dell'orologio",
        "colorTag": "Etichetta colore",
        "columnsFirst": "prima le colonne",
        "columnsFirst2": "Prima le colonne",
        "commandFeedbackWakeDuration": "Durata di riattivazione dopo un comando",
        "commonAnodeShownFourthLed": "L'anodo comune è mostrato solo come quarto pin del LED. Il cablaggio di alimentazione e comune non viene instradato di proposito.",
        "commonCathodeShownFourthLed": "Il catodo comune è mostrato solo come quarto pin del LED. Il cablaggio di massa e comune non viene instradato di proposito.",
        "compactDashboardLayoutEnabledLarger": "Il layout compatto del pannello è attivo per gruppi di sensori più grandi.",
        "connectPn532Sck": "Collega a SCK del PN532.",
        "connectorOrder": "Ordine dei connettori",
        "connectorOrderCurrently": "L'ordine dei connettori attuale è {{order}}.",
        "connectorOrderPreviewNote": "Ordine dei connettori: {{order}} · L'anteprima usa le selezioni GPIO correnti del generatore.",
        "connectorShort": "Connettore: {{order}}",
        "controlsSmallClockShownGenerated": "Controlla il piccolo orologio mostrato sui display generati dei pannelli di allarme.",
        "copied": "Copiato!",
        "copy": "Copia",
        "copyFailedSelectTextCopy": "Copia non riuscita. Seleziona il testo e copialo manualmente.",
        "credentialOutput": "Uscita credenziali",
        "credentials": "Credenziali",
        "currentlyDisabled": "attualmente disabilitato",
        "customBoardHasNoKnown": "Questa scheda personalizzata non ha valori SPI predefiniti noti. Seleziona tutti e tre i pin del bus.",
        "customSpiStored": "I pin del bus SPI personalizzato sono memorizzati nella definizione di questo pannello.",
        "dedicatedPn532ChipSelectPin": "Pin di selezione chip dedicato del PN532.",
        "defaultBackendBehaviorRequiresPin": "Per impostazione predefinita il backend richiede un PIN per disinserire, salvo diversa configurazione di RUBISE.",
        "defaultOneBeepPerSecond": "Per impostazione predefinita c'è un segnale acustico al secondo mentre il pannello è in attesa o in fase di inserimento.",
        "defaultPathLowCurrentActive": "Percorso predefinito per i buzzer attivi a basso assorbimento, che si possono pilotare direttamente da un GPIO a 3,3 V.",
        "definitionValidationFoundIssues": "La convalida della definizione ha trovato dei problemi.",
        "definitionValidationPassed": "La convalida della definizione è riuscita.",
        "deviceSlug": "Slug del dispositivo",
        "disabled": "disabilitato",
        "disabledBecauseSetupApOpen": "Disabilitato perché l'access point di configurazione è aperto.",
        "discreteLedCount": "Numero di LED singoli",
        "display": "Display",
        "displayBacklight": "Retroilluminazione del display",
        "displayDisabled": "Display disabilitato",
        "displayI2cAddress": "Indirizzo I2C del display",
        "displayPreset": "Preimpostazione del display",
        "displayReset": "Reset del display",
        "displayUpdateInterval": "Intervallo di aggiornamento del display",
        "displayedHomeAssistantUsedFallback": "Mostrato in Home Assistant e usato per il nome dell'access point di riserva per la configurazione.",
        "displayedHomeAssistantUsedSetup": "Mostrato in Home Assistant e usato per l'etichetta dell'access point di configurazione.",
        "eachLedSlotBindsOne": "Ogni slot LED è associato a un sensore gestito. Più LED possono restare accesi contemporaneamente.",
        "editMs": "Modifica in ms",
        "editSeconds": "Modifica in secondi",
        "effectiveMatrixMapping": "Mappatura effettiva della matrice",
        "enableActiveBuzzerSounder": "Abilita buzzer attivo / avvisatore acustico",
        "enableAs608GrowFingerprintReader": "Abilita il lettore di impronte AS608 / Grow",
        "enableMatrixKeypad": "Abilita tastierino a matrice",
        "enablePhysicalActionButtons": "Abilita i pulsanti di azione fisici",
        "enablePn532NfcReaderSpi": "Abilita lettore NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Abilitato per impostazione predefinita, così il pannello si fa sentire durante un allarme scattato.",
        "enabledLedChannels": "Canali LED abilitati",
        "enablesDetailedFingerprintComponentMessages": "Abilita i messaggi dettagliati del componente impronte quando il livello del log è DEBUG o più dettagliato. Il livello di log selezionato resta quello che conta, e GPIO1/GPIO3 restano riservati quando li usa il lettore.",
        "encryptedApiKeyEsphome2026": "Crittografato con la chiave dell'API (ESPHome 2026.9 o successivo)",
        "esp32ControllerOutputPn532Mosi": "Uscita del controller ESP32 verso MOSI del PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF è l'impostazione predefinita per le build del relè.",
        "espIdfDefaultsCanVery": "I valori predefiniti di ESP-IDF possono essere troppo brevi per un cablaggio OLED al limite. Usa 10 ms o 13 ms quando il display risponde con NACK o dà errori intermittenti.",
        "esphomeApiEncryptionExpectsBase64": "La crittografia dell'API di ESPHome richiede base64 generato da esattamente 32 byte casuali.",
        "esphomeDefault50khz": "Predefinito di ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Usalo solo se il tuo ESPHome Device Builder è precedente alla 2026.9, che non riconosce la crittografia OTA. La password autentica gli aggiornamenti, ma il firmware viene inviato non crittografato, e ESPHome 2026.9+ avverte che spreca flash e RAM. Un dispositivo che esegue già firmware crittografato ha bisogno di un'installazione da un builder 2026.9+ in questa modalità (o di un flash via USB) prima che un builder più vecchio possa aggiornarlo.",
        "esphomeFrameworkDefault": "Predefinito di ESPHome / del framework",
        "esphomeManagerCompatibility": "Compatibilità con ESPHome Manager",
        "esphomeNodeNameHaService": "Nome del nodo ESPHome. Il prefisso del servizio HA userà i trattini bassi al posto dei trattini.",
        "esphomeNodeNameKeepLowercase": "Nome del nodo ESPHome. Mantienilo in minuscolo con i trattini.",
        "esphomeNodeNameLowercaseLetters": "Nome del nodo ESPHome. Usa lettere minuscole, numeri e trattini.",
        "esphomeReportsDisplayCommunicationFailed": "Se ESPHome segnala che la comunicazione con il display è fallita, parti dal valore predefinito o da 50 kHz, conferma l'indirizzo nel log della scansione I2C, poi controlla il cablaggio SDA/SCL e le resistenze di pull-up.",
        "esphomeSecretsYamlReferences": "Usa i riferimenti a secrets.yaml di ESPHome",
        "expandPreview": "Espandi anteprima",
        "expandTimingLedBehaviorControls": "Espandi per vedere i controlli di temporizzazione e comportamento dei LED. Restano nascosti per impostazione predefinita per mantenere pulito il cablaggio più comune.",
        "expandedViewDisplayBusPer": "Vista espansa per il bus del display e le uscite LED per sensore.",
        "expandedViewEsp32RelayBoard": "Vista espansa per la scheda relè ESP32 e il cablaggio del ricevitore RF.",
        "expandedViewKeypadDisplayLeds": "Vista espansa per tastierino, display, LED, buzzer e instradamento dei moduli opzionali.",
        "fingerprintReader": "Lettore di impronte",
        "fingerprintSensing": "Rilevamento impronte",
        "fingerprintStartupDiagnostics": "Diagnostica di avvio delle impronte",
        "fingerprintUartBaudRate": "Baud rate UART del lettore di impronte",
        "fingerprintWorkflow": "Flusso impronte «{{action}}» aperto. Controlla il firmware generato prima di installarlo.",
        "fingerprintWorkflowStage": "Flusso impronte «{{action}}» aperto per la fase {{stage}}. Controlla, scarica e installa la fase di firmware evidenziata.",
        "firmwareUpdatesApiEncryptionKey": "Gli aggiornamenti del firmware usano la chiave di crittografia dell'API, quindi l'invio è crittografato e non serve una password OTA separata. Richiede ESPHome Device Builder 2026.9 o successivo. Se il dispositivo esegue ancora firmware compilato con ESPHome precedente alla 2026.9, il builder non gli invierà un aggiornamento crittografato: installa una volta in modalità legacy da un builder 2026.9+, poi torna alla modalità normale.",
        "firstKeypadWiresInterpretedColumns": "I primi fili del tastierino sono interpretati come colonne, poi i restanti come righe.",
        "firstKeypadWiresInterpretedRows": "I primi fili del tastierino sono interpretati come righe, poi i restanti come colonne.",
        "followRubiseBackendPolicy": "Segui la policy del backend RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Nome descrittivo del dispositivo",
        "future": "futuro",
        "generatedPanelServicesMatchAlarm": "I servizi generati del pannello corrispondono al ruolo alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update e le chiamate in uscita arm/disarm/keypad_intent. I pannelli di allarme usano i servizi dell'API ESPHome di Home Assistant, non MQTT.",
        "generatedServicesMatchCredentialReader": "I servizi generati corrispondono al ruolo credential_reader: ingresso canonico credential_scan più i servizi correlati di risposta del lettore, registrazione, identificazione e stato. Questo dispositivo non espone mai comandi di inserimento o disinserimento e non autorizza mai le credenziali in locale.",
        "generationBlockedValidation": "Generazione bloccata dalla convalida.",
        "genericSensorType": "generico",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 è il valore predefinito consigliato per le build ESP32 di relè più comuni. I pin oltre GPIO39 sono mostrati per la pianificazione, ma la convalida li blocca per l'ESP32.",
        "gpioAssignments": "Assegnazioni GPIO",
        "gpioNumber": "Numero GPIO",
        "greenLed": "LED verde",
        "ground3v3OtherCommonReturn": "Massa, 3V3 e altri ritorni comuni sono omessi di proposito per mantenere leggibile l'instradamento.",
        "groundReturnShownPinoutRouted": "Massa/ritorno è mostrato solo nella piedinatura. L'anteprima instradata disegna solo il percorso del segnale.",
        "howLongDisplayStaysAwake": "Per quanto tempo il display resta attivo dopo un cambio di stato o una riconnessione.",
        "howLongEachSensorLed": "Per quanto tempo ogni LED di sensore resta acceso dopo un'attività.",
        "howLongPairingSuccessDuplicate": "Per quanto tempo restano visibili i messaggi di riuscita, duplicato o errore dell'associazione.",
        "howLongSensorActivityStays": "Per quanto tempo l'attività di un sensore resta visibile sul display.",
        "howLongStartupScreenStays": "Per quanto tempo la schermata di avvio resta visibile dopo l'accensione.",
        "howLongStartupStatusLed": "Per quanto tempo restano attivi lo stato di avvio e l'autotest dei LED dopo l'accensione.",
        "howManyPerSensorLeds": "Quanti LED per sensore deve pilotare questo pannello.",
        "i2cAddress": "Indirizzo I2C",
        "i2cBusSpeed": "Velocità del bus I2C",
        "i2cDisplayHeader": "Intestazione del display I2C",
        "i2cTimeout": "Timeout I2C",
        "inputFeedbackWakeDuration": "Durata di riattivazione dopo un input",
        "integratedHomeAlarmRfBridge": "RF Bridge RUBISE integrato",
        "keep0DoNotWant": "Lascia 0 se non vuoi che il traffico di heartbeat riattivi il display del pannello.",
        "keypad": "Tastierino",
        "keypadConnectorStatus": "Ordine dei connettori del tastierino impostato su {{order}}. Righe effettive: {{rows}}. Colonne effettive: {{columns}}.",
        "keypadDisabled": "Tastierino disabilitato",
        "keypadRecommendedDefaults": "Valori predefiniti consigliati: A = Inserisci casa, B = Inserisci fuori casa, C = Cancella input, D = Disinserisci. Il tasto # può confermare il disinserimento e il tasto * può cancellare il PIN digitato.",
        "keypadSize": "Dimensione del tastierino",
        "keypadTransposedHint": "Se i tasti sembrano trasposti, cambia l'interruttore dell'ordine dei connettori qui sopra invece di riscrivere ogni pin a mano.",
        "keypadWithSize": "Tastierino {{size}}",
        "label": "Etichetta",
        "ledCommandDuration": "Durata del comando LED",
        "ledCommandFeedback": "LED sul riscontro di un comando",
        "ledDuringPairing": "LED durante l'associazione",
        "ledHeartbeatDuration": "Durata dell'heartbeat del LED",
        "ledHoldDuration": "Durata di mantenimento del LED",
        "ledPairingResult": "LED sul risultato dell'associazione",
        "ledSelfTestDuration": "Durata dell'autotest dei LED",
        "ledSensorEventDuration": "Durata del LED su un evento del sensore",
        "ledSensorEvents": "LED sugli eventi dei sensori",
        "ledSlotCount": "Numero di slot LED",
        "ledStartupSelfTest": "Autotest dei LED all'avvio",
        "ledStateHeartbeat": "LED sull'heartbeat dello stato",
        "ledStateUpdates": "LED sugli aggiornamenti di stato",
        "ledTriggeredAlarm": "LED con allarme scattato",
        "ledType": "Tipo di LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Password OTA legacy (ESPHome Device Builder precedente alla 2026.9)",
        "lengthEachOffBeepPulse": "Durata di ogni impulso del segnale acustico.",
        "loggerLevel": "Livello del log",
        "lowCurrent33vActive": "I buzzer attivi a 3,3 V e basso assorbimento si possono spesso pilotare direttamente da un GPIO dell'ESP32, ma verifica prima l'assorbimento di corrente.",
        "lowerValuesMakeKeypadPresses": "Valori più bassi fanno comparire prima sullo schermo la pressione dei tasti, al costo di più ridisegni.",
        "lowerValuesRedrawOledMore": "Valori più bassi ridisegnano l'OLED più spesso e riflettono prima le modifiche.",
        "managedSensor": "Sensore gestito",
        "managedSensorLabelsComeHome": "Le etichette dei sensori gestiti arrivano da RUBISE. Alimentazione e massa sono omesse per mantenere leggibile l'instradamento del segnale.",
        "managedSensorLedMap": "Mappa LED dei sensori gestiti",
        "manualBoardId": "Id scheda manuale",
        "mapsOneGpioOutputOne": "Associa un'uscita GPIO a un indicatore di attività di un sensore gestito.",
        "matrixColumns": "Colonne: {{pins}}",
        "matrixRows": "Righe: {{pins}}",
        "milliseconds": "Millisecondi",
        "moduleDuplicated": "Modulo duplicato.",
        "moduleSaved": "Modulo salvato.",
        "mostGrowCompatibleReaders57600": "La maggior parte dei lettori compatibili Grow usa 57600. Cambialo solo se la documentazione del lettore indica un'altra velocità.",
        "mostSmallOleds0x3cTry": "La maggior parte dei piccoli OLED usa 0x3C; prova 0x3D se il pannello non risponde.",
        "mustLeast8CharactersUsed": "Deve avere almeno 8 caratteri, se usato.",
        "n100khzStandardMode": "100 kHz - modalità standard",
        "n10khzConservativeOledDefault": "10 kHz - valore prudente per OLED",
        "n10khzTroubleshootingLongWires": "10 kHz - risoluzione problemi / fili lunghi",
        "n10msRecommendedEspIdfOled": "10 ms - consigliato per risolvere problemi di OLED con ESP-IDF",
        "n13msEspIdfMaximum": "13 ms - massimo ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Buzzer attivo a 3,3 V",
        "n33vActiveBuzzerDirect": "Buzzer attivo a 3,3 V · GPIO diretto possibile se la corrente è bassa",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "I tastierini 3x3 possono raccogliere solo le cifre 1-9. Aggiungi pulsanti di azione per i comandi di inserimento e disinserimento.",
        "n433MhzRfReceiver": "Ricevitore RF a 433 MHz",
        "n50khzConservative": "50 kHz - prudente",
        "n50khzModerate": "50 kHz - moderato",
        "n50msArduinoStyleForgivingTimeout": "50 ms - timeout permissivo in stile Arduino",
        "n5vActiveBuzzer": "Buzzer attivo a 5 V",
        "n5vActiveBuzzerDriverTransistor": "Buzzer attivo a 5 V · serve driver o transistor",
        "n5vActiveBuzzersShouldDriven": "I buzzer attivi a 5 V vanno pilotati tramite un transistor o uno stadio driver, non direttamente dal pin dell'ESP32.",
        "noBoardSelected": "Nessuna scheda selezionata",
        "noManagedSensorsAvailableYet": "Non ci sono ancora sensori gestiti disponibili. Aggiungili prima nell'area Sensori/Dispositivi, poi torna qui per assegnarli agli slot LED.",
        "noOutgoingServices": "nessun servizio in uscita",
        "noTagGeneric": "Nessun tag / generico",
        "none": "nessuno",
        "normalizedEsphome": "normalizzato in ESPHome",
        "notUsed": "Non usato",
        "offDefaultBecauseStateChanges": "Disattivato per impostazione predefinita, perché i cambi di stato di solito sono già visibili sullo schermo.",
        "offDefaultKeepNormalActivity": "Disattivato per impostazione predefinita per mantenere silenziosa l'attività normale.",
        "oledDisplay": "Display OLED",
        "oneTwoThreeChannelsDepending": "Usa uno, due o tre canali in base a quanti colori di LED hai effettivamente cablato.",
        "openSectionTuneDisplayWording": "Apri questa sezione per regolare i testi del display all'avvio, sugli eventi dei sensori, nelle sovrapposizioni di allarme e durante l'associazione.",
        "openSectionTuneTextPrinted": "Apri questa sezione per regolare il testo stampato sullo schermo del pannello. Ogni gruppo qui sotto controlla un momento diverso dell'esperienza del pannello.",
        "openSetupApWithoutPassword": "Apri l'access point di configurazione senza password",
        "optionalBacklightControlTftPresets": "Controllo opzionale della retroilluminazione per le preimpostazioni TFT.",
        "optionalConnectReaderPinExplicitly": "Opzionale. Collega solo a un pin del lettore espressamente etichettato WAKEUP, TOUCH o rilevamento dito; altrimenti lascia vuoto.",
        "optionalModules": "Moduli opzionali",
        "optionalOledsRequiredSomeTft": "Opzionale per gli OLED; richiesto da alcune preimpostazioni TFT.",
        "optionalResetLineDisplaysExpose": "Linea di reset opzionale per i display che la espongono.",
        "optionalTftBacklightControl": "Controllo opzionale della retroilluminazione TFT.",
        "otaPasswordValue": "Valore della password OTA",
        "otaSecretName": "Nome del segreto OTA",
        "otaUpdateSecurity": "Sicurezza degli aggiornamenti OTA",
        "outputStaysConfiguredHoldTime": "Questa uscita resta attiva per il tempo di mantenimento configurato quando il sensore associato segnala attività.",
        "pairingResultWakeDuration": "Durata di riattivazione dopo il risultato dell'associazione",
        "pathDesignedActiveBuzzersBuilt": "Questo percorso è pensato per buzzer attivi con oscillatore integrato. L'ESP32 si limita ad accendere e spegnere il buzzer per generare i segnali acustici dell'allarme.",
        "pinMaxLength": "Lunghezza massima del PIN",
        "pinPolicyArming": "Policy PIN per l'inserimento",
        "pinPolicyDisarming": "Policy PIN per il disinserimento",
        "pinoutPreview13Discrete": "Anteprima della piedinatura per 1-3 LED singoli",
        "pinsColumnsThenRows": "I pin 1-{{count}} sono trattati come colonne, poi i pin {{start}}-{{end}} come righe.",
        "pinsColumnsThenRows_one": "I pin 1-{{count}} sono trattati come colonne, poi i pin {{start}}-{{end}} come righe.",
        "pinsRowsThenColumns": "I pin 1-{{count}} sono trattati come righe, poi i pin {{start}}-{{end}} come colonne.",
        "pinsRowsThenColumns_one": "I pin 1-{{count}} sono trattati come righe, poi i pin {{start}}-{{end}} come colonne.",
        "pn532Cs": "CS del PN532",
        "pn532GndGround": "GND del PN532 -> Massa",
        "pn532OutputEsp32ControllerInput": "Uscita del PN532 verso l'ingresso del controller ESP32.",
        "pn532SpiClock": "Clock SPI del PN532",
        "pn532SpiWiring": "Cablaggio SPI del PN532",
        "pn532Vcc3v3VerifyBoard": "VCC del PN532 -> 3V3 (verifica la tua scheda)",
        "presetsLimitedVerifiedEsphomeDriver": "Le preimpostazioni sono limitate a combinazioni driver/bus ESPHome verificate, non a generici nomi commerciali.",
        "previewShowsCurrentDisplayBus": "L'anteprima mostra il cablaggio attuale del bus del display e la mappa degli slot LED associati ai sensori gestiti di RUBISE.",
        "previewShowsPhysicalReceiverWiring": "L'anteprima mostra solo il cablaggio fisico del ricevitore.",
        "quickVisualCheckBeforeSaving": "Un rapido controllo visivo prima di salvare o installare. Mostra il piano attuale dei pin, l'ordine dei connettori e i moduli opzionali.",
        "rc522GndGround": "GND del RC522 -> Massa",
        "rc522ResetNotConnected": "RESET del RC522 -> Non collegato",
        "rc522Vcc3v3": "VCC del RC522 -> solo 3V3",
        "readsIso14443NfcTags": "Legge i tag NFC ISO 14443-A e invia ogni UID al gestore credenziali di RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternativa consigliata al RC522. RC522 e PN532 si escludono a vicenda in una stessa definizione di pannello.",
        "recommendedDefaultGpio4DataCommon": "Predefinito consigliato: usa GPIO4 per DATA sulle build ESP32 di relè più comuni. L'anteprima segue la selezione attuale del generatore.",
        "recommendedGpios": "Usa i GPIO consigliati",
        "recommendedGpiosMirrorKnownGood": "I GPIO consigliati ricalcano il layout collaudato del vecchio controller. Modificali se il tuo cablaggio è diverso.",
        "recommendedGpiosPreselectedWorkingBaseline": "I GPIO consigliati sono preselezionati per ottenere una base funzionante. Cambiane qualcuno per adattarli al tuo cablaggio.",
        "recommendedHomeAssistantAllowsAction": "Consigliato. Quando Home Assistant consente un'azione senza PIN, richiedi una pressione di # prima dell'invio per evitare attivazioni accidentali.",
        "redLed": "LED rosso",
        "relayConnectionCaption": "L'anteprima mostra solo il collegamento fisico del ricevitore: DATA -> {{pin}}, più 3V3 e GND.",
        "relayManagerCompat": "Le raffiche del relè generate vengono inviate tramite {{burst}}, il nodo si annuncia con {{ping}} e il relè espone {{outgoing}} per la sincronizzazione guidata dal gestore. Profilo di ruolo attuale del relè: in ingresso {{incoming}}.",
        "relayV3SendsRawRf": "Il relè v3 invia raffiche RF grezze attraverso il percorso gestito dell'RF Bridge integrato.",
        "relayV3WorkflowOpenedRegenerate": "Flusso del relè v3 aperto. Rigenera l'artefatto salvato, controllalo e installa il relè in modo esplicito.",
        "relayWiringGuide": "Guida al cablaggio del relè",
        "relayWiringPreview": "Anteprima del cablaggio del relè",
        "requireConfirmationPinFreeActions": "Richiedi conferma per le azioni senza PIN",
        "resolvedSpiBus": "Bus SPI risolto: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Raffica RF ricevuta",
        "rfBurstTarget": "Destinazione della raffica RF",
        "rfReceiverGpio": "GPIO del ricevitore RF",
        "routingLegend": "Legenda dell'instradamento",
        "rowsFirst": "prima le righe",
        "rowsFirst2": "Prima le righe",
        "rubisePanelSetting": "Usa l'impostazione del pannello RUBISE",
        "saveBeforeGenerating": "Salva il modulo prima di generare lo YAML, così viene esportata la mappatura invertita.",
        "savedModuleUsedOptionalSecrets": "Salvato con questo modulo e usato nell'anteprima opzionale di secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Salvato con questo modulo e scritto direttamente nello YAML principale.",
        "screenText": "Testo sullo schermo",
        "seconds": "Secondi",
        "secretsModeExplainer": "La modalità secrets.yaml mantiene pulito lo YAML principale del dispositivo e fa riferimento a nomi memorizzati nel secrets.yaml di ESPHome. La modalità in chiaro scrive i valori reali di chiavi e password direttamente nello YAML generato.",
        "secretsModeKeepsMainYaml": "La modalità segreti mantiene pulito lo YAML principale e può generare un'anteprima corrispondente di secrets.yaml. La modalità in chiaro scrive i valori sensibili direttamente nello YAML del dispositivo.",
        "secretsYamlKeyFallbackProvisioning": "La chiave di secrets.yaml per la password dell'access point di provisioning di riserva. Le password ESPHome/WPA devono avere almeno 8 caratteri.",
        "secretsYamlKeyUsedEsphome": "La chiave di secrets.yaml usata da ESPHome per la crittografia dell'API.",
        "secretsYamlKeyUsedLegacy": "La chiave di secrets.yaml usata per la vecchia password OTA di ESPHome.",
        "selectGpio": "Seleziona GPIO",
        "selectManagedSensor": "Seleziona sensore gestito",
        "sendWithoutPin": "Invia senza PIN",
        "sensorEventRepeatInterval": "Intervallo di ripetizione degli eventi dei sensori",
        "sensorEventWakeDuration": "Durata di riattivazione per evento del sensore",
        "sensorLeds": "LED dei sensori",
        "sensorOfType": "Sensore di tipo {{type}}",
        "sensorWakeDuration": "Durata di riattivazione per sensore",
        "sentUpstreamHomeAlarm": "inviato a RUBISE",
        "setHardwareSwitchesJumpersSpi": "Imposta interruttori/jumper hardware su modalità SPI prima di alimentare",
        "setPn532BoardSwitchesJumpers": "Imposta gli interruttori o i jumper della scheda PN532 su modalità SPI prima di alimentarla. Rispetta i requisiti di tensione stampati sul tuo modulo specifico.",
        "setupApPasswordValue": "Valore della password dell'access point di configurazione",
        "setupApSecretName": "Nome del segreto dell'access point di configurazione",
        "setupApSecurity": "Sicurezza dell'access point di configurazione",
        "shownHomeAssistantUsedSetup": "Mostrato in Home Assistant e usato per il nome dell'access point di configurazione.",
        "showsTimeAlarmStateMost": "Mostra ora, stato dell'allarme e attività più recente di un sensore gestito.",
        "signalFlow": "Flusso del segnale",
        "singleColumnLayoutShownSmaller": "Il layout a colonna singola è mostrato per gruppi di sensori più piccoli.",
        "singleLedsShownStandardTwo": "I LED singoli sono mostrati come componenti standard a due pin. I ritorni di alimentazione e comune sono mostrati solo nella piedinatura e non sono instradati.",
        "spiDisplayHeader": "Intestazione del display SPI",
        "startupMessageDuration": "Durata del messaggio di avvio",
        "startupScreenDuration": "Durata della schermata di avvio",
        "stateChangeRepeatInterval": "Intervallo di ripetizione dei cambi di stato",
        "stateCheckerCaption": "Il controllo di stato associa ogni slot LED a un sensore gestito di RUBISE, così il pannello sul dispositivo riflette gli id reali del gestore sensori invece di nomi fissi.",
        "stateCheckerReusesVerifiedDisplay": "Il controllo di stato riutilizza l'elenco di preimpostazioni display verificate del pannello di allarme, ma qui vengono generate solo le funzioni di display e uscita.",
        "stateCheckerUsesManagedSensor": "Il controllo di stato usa gli id dei sensori gestiti di RUBISE. Assegna i sensori in questo generatore invece di fissare sensor_1, sensor_2 e così via.",
        "stateCheckerWiringGuide": "Guida al cablaggio del controllo di stato",
        "stateCheckerWiringPreview": "Anteprima del cablaggio del controllo di stato",
        "stateHeartbeatWakeDuration": "Durata di riattivazione per heartbeat dello stato",
        "stateUpdateWakeDuration": "Durata di riattivazione per aggiornamento di stato",
        "stateWakeDuration": "Durata di riattivazione per stato",
        "switchBetweenSecondsMillisecondsEditing": "Passa tra secondi e millisecondi mentre modifichi i tempi di display e LED.",
        "taggedBlue": "Etichettato blu",
        "taggedGreen": "Etichettato verde",
        "taggedRed": "Etichettato rosso",
        "theseLabelsFeedStraightGenerated": "Queste etichette alimentano direttamente la lambda del display generata, così puoi cambiare i testi del pannello senza modificare lo YAML a mano dopo l'esportazione.",
        "theseLabelsFeedStraightGenerated2": "Queste etichette alimentano direttamente la lambda del display generata del controllo di stato, così puoi personalizzare i testi del pannello senza modificare lo YAML a mano dopo l'esportazione.",
        "timingEditorUnits": "Unità dell'editor dei tempi",
        "timingValuesStoredMillisecondsCan": "I tempi sono memorizzati in millisecondi. Qui puoi modificarli in secondi o in millisecondi grezzi.",
        "timingsOptionalDisplayWordingState": "Tempi e testi opzionali del display per il pannello del controllo di stato.",
        "transistorDriverStage5vActive": "Usa un transistor o uno stadio driver per i buzzer attivi a 5 V. Il generatore mantiene la stessa logica GPIO, ma il percorso hardware deve essere bufferizzato.",
        "triggerRepeatInterval": "Intervallo di ripetizione dell'attivazione",
        "triggeredWakeDuration": "Durata di accensione in caso di allarme",
        "uartLinesCrossEsp32Tx": "Le linee UART si incrociano: TX dell'ESP32 → RX del lettore, e TX del lettore → RX dell'ESP32. Usa una massa comune e la tensione richiesta dal modello esatto del lettore.",
        "unassigned": "Non assegnato",
        "upThreeSeparateSingleColor": "Usa fino a tre LED singoli di un solo colore. Etichettarli rosso, verde e blu permette di farli comportare come un indicatore RGB discreto.",
        "usedGenerateOptionalSecretsYaml": "Serve a generare l'anteprima opzionale di secrets.yaml. Deve avere almeno 8 caratteri, se inserito.",
        "usedGenerateOptionalSecretsYaml2": "Serve a generare l'anteprima opzionale di secrets.yaml.",
        "usedOledDisplayBus": "Usato per il bus del display OLED.",
        "useful3x3KeypadsPanelsDedicated": "Utile per tastierini 3x3 o pannelli con pulsanti dedicati Casa/Fuori casa/Disinserisci.",
        "usesEsphomeFingerprintGrowOver": "Usa fingerprint_grow di ESPHome via UART. La registrazione e l'autenticazione sono gestite in modo centralizzato dal gestore credenziali.",
        "vcc3v3GndGroundIrq": "VCC: solo 3V3 · GND: Massa · IRQ: Non collegato",
        "visualGuideDisplayBusSensor": "Guida visiva al bus del display e alle uscite LED dei sensori attualmente assegnate nel generatore.",
        "visualGuideEsp32RelayBoard": "Guida visiva alla scheda relè ESP32 e al cablaggio del ricevitore RF.",
        "wakeDisplayShowState": "Riattiva display / mostra stato",
        "wiringPreview": "Anteprima del cablaggio",
        "writePlainValuesYaml": "Scrivi i valori in chiaro nello YAML",
        "writtenDirectlyMainYaml": "Scritto direttamente nello YAML principale.",
        "writtenDirectlyMainYamlMust": "Scritto direttamente nello YAML principale. Deve avere almeno 8 caratteri.",
        "yamlCopied": "YAML copiato.",
        "yamlGenerated": "YAML generato.",
        "messages": {
          "state_checker_startup": {
            "title": "Avvio e riposo",
            "description": "Apre il testo mostrato mentre il display si avvia, attende l'ora o è scollegato da Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Titolo di avvio",
                "help": "Intestazione in alto mostrata durante l'avvio."
              },
              "startup_line1": {
                "label": "Riga di avvio 1",
                "help": "Riga principale di avvio mentre il controllo si porta online."
              },
              "startup_line2": {
                "label": "Riga di avvio 2",
                "help": "Riga secondaria di avvio sotto l'intestazione."
              },
              "no_time": {
                "label": "Etichetta senza ora",
                "help": "Mostrata quando il controllo non ha ancora un orologio valido."
              },
              "ha_off": {
                "label": "Etichetta HA offline",
                "help": "Mostrata quando il Wi-Fi funziona ma l'API di HA è offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sovrapposizioni di sensori e allarme",
            "description": "Apre le etichette dell'attività attuale dei sensori, del nome di sensore di riserva e dei messaggi di inserimento e conto alla rovescia.",
            "fields": {
              "sensor_title": {
                "label": "Titolo dell'evento del sensore",
                "help": "Mostrato mentre è attiva una sovrapposizione di LED o di evento del sensore."
              },
              "sensor_fallback": {
                "label": "Nome di sensore di riserva",
                "help": "Usato quando Home Assistant non fornisce un nome di sensore."
              },
              "alarm_fallback": {
                "label": "Etichetta di allarme di riserva",
                "help": "Testo di riserva se un allarme scattato non ha un'etichetta di sensore."
              },
              "pending_title": {
                "label": "Titolo di inserimento",
                "help": "Mostrato mentre il sistema fa il conto alla rovescia verso lo stato inserito."
              },
              "entry_title": {
                "label": "Titolo del ritardo di ingresso",
                "help": "Mostrato durante il conto alla rovescia del ritardo di ingresso, finché l'allarme può ancora essere disinserito."
              },
              "pending_default_mode": {
                "label": "Modalità di riserva durante l'inserimento",
                "help": "Usata quando manca il testo della modalità inserita."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Messaggi di associazione",
            "description": "Apre le etichette usate durante l'associazione e per i risultati di riuscita, duplicato o errore.",
            "fields": {
              "pairing_title": {
                "label": "Titolo di associazione",
                "help": "Intestazione mostrata mentre la modalità di associazione è attiva."
              },
              "pairing_result_title": {
                "label": "Titolo del risultato dell'associazione",
                "help": "Intestazione mostrata quando l'associazione termina."
              },
              "pairing_success": {
                "label": "Testo di associazione riuscita",
                "help": "Testo principale mostrato quando l'associazione riesce."
              },
              "pairing_duplicate": {
                "label": "Testo di associazione duplicata",
                "help": "Testo principale mostrato quando il sensore è già noto."
              },
              "pairing_fail": {
                "label": "Testo di errore di associazione",
                "help": "Testo principale mostrato quando l'associazione fallisce."
              }
            }
          },
          "startup_idle": {
            "title": "Avvio e riposo",
            "description": "Apre il testo mostrato mentre il pannello si avvia, attende l'ora o è inattivo ma non ancora del tutto connesso.",
            "fields": {
              "startup_title": {
                "label": "Titolo di avvio",
                "help": "Intestazione in alto mostrata durante la schermata di avvio."
              },
              "startup_line1": {
                "label": "Riga di avvio 1",
                "help": "Prima riga principale mostrata mentre il pannello si porta online."
              },
              "startup_line2": {
                "label": "Riga di avvio 2",
                "help": "Riga secondaria mostrata sotto il messaggio di avvio."
              },
              "no_time": {
                "label": "Etichetta senza ora",
                "help": "Mostrata quando il pannello non ha ancora un orologio valido."
              },
              "ha_off": {
                "label": "Etichetta HA offline",
                "help": "Mostrata quando il pannello è alimentato ma Home Assistant non è connesso."
              }
            }
          },
          "arming_pin": {
            "title": "Inserimento e richieste PIN",
            "description": "Apre il testo usato per il conto alla rovescia, la disponibilità all'inserimento del PIN e il flusso locale del tastierino.",
            "fields": {
              "pending_title": {
                "label": "Titolo di inserimento",
                "help": "Intestazione mostrata mentre il sistema fa il conto alla rovescia verso una modalità inserita."
              },
              "entry_title": {
                "label": "Titolo del ritardo di ingresso",
                "help": "Mostrato durante il conto alla rovescia del ritardo di ingresso, finché l'allarme può ancora essere disinserito."
              },
              "pending_default_mode": {
                "label": "Modalità di riserva durante l'inserimento",
                "help": "Testo della modalità di riserva mostrato quando la modalità inserita specifica non è disponibile."
              },
              "pin_ready_title": {
                "label": "Titolo PIN pronto",
                "help": "Intestazione mostrata dopo l'immissione delle cifre, quando il pannello attende un'azione."
              },
              "pin_ready_detail": {
                "label": "Dettaglio PIN pronto",
                "help": "Riga di aiuto più piccola mostrata sotto l'intestazione PIN pronto."
              },
              "action_selected_title": {
                "label": "Titolo azione selezionata",
                "help": "Piccola intestazione mostrata dopo la scelta di un'azione di inserimento o disinserimento, quando il pannello attende l'autenticazione."
              },
              "pin_confirm_detail": {
                "label": "Dettaglio di conferma",
                "help": "Riga di aiuto più piccola mostrata dopo la scelta di un'azione, che di solito chiede all'utente di digitare il PIN e confermare con #."
              },
              "pinless_confirm_detail": {
                "label": "Dettaglio di conferma senza PIN",
                "help": "Riga di aiuto mostrata quando un'azione senza PIN è in attesa di conferma."
              },
              "cmd_pin_entry": {
                "label": "Etichetta di immissione PIN",
                "help": "Testo di sovrapposizione del comando mostrato mentre si digitano le cifre."
              },
              "cmd_pin_ready": {
                "label": "Etichetta PIN pronto",
                "help": "Testo di sovrapposizione del comando usato quando il flusso del tastierino segnala che il PIN è pronto."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sovrapposizioni di sensori e allarme",
            "description": "Apre le etichette usate quando sullo schermo compaiono attività dei sensori, lo stato di allarme di riserva o sovrapposizioni generiche di comando.",
            "fields": {
              "sensor_title": {
                "label": "Titolo dell'evento del sensore",
                "help": "Intestazione mostrata sopra la sovrapposizione del sensore o dell'evento attuale."
              },
              "sensor_fallback": {
                "label": "Nome di sensore di riserva",
                "help": "Usato quando da Home Assistant non è disponibile alcun nome di sensore."
              },
              "alarm_fallback": {
                "label": "Etichetta di allarme di riserva",
                "help": "Etichetta di riserva usata quando il pannello ha bisogno di un nome di allarme generico."
              },
              "command_title": {
                "label": "Titolo del comando",
                "help": "Intestazione mostrata sopra i messaggi temporanei di comando o azione."
              }
            }
          },
          "pairing": {
            "title": "Messaggi di associazione",
            "description": "Apre il testo usato durante la modalità di associazione e per i risultati di riuscita, duplicato o errore.",
            "fields": {
              "pairing_title": {
                "label": "Titolo di associazione",
                "help": "Intestazione mostrata mentre la modalità di associazione è attiva."
              },
              "pairing_result_title": {
                "label": "Titolo del risultato dell'associazione",
                "help": "Intestazione mostrata quando viene visualizzato un risultato di associazione."
              },
              "pairing_success": {
                "label": "Testo di associazione riuscita",
                "help": "Testo del risultato principale mostrato per un'associazione riuscita."
              },
              "pairing_duplicate": {
                "label": "Testo di associazione duplicata",
                "help": "Testo del risultato principale mostrato quando il sensore è già noto."
              },
              "pairing_fail": {
                "label": "Testo di errore di associazione",
                "help": "Testo del risultato principale mostrato quando l'associazione fallisce."
              }
            }
          },
          "commands": {
            "title": "Etichette di comandi e azioni",
            "description": "Apre le etichette brevi del riscontro locale quando il pannello si riattiva, si connette, perde il Wi-Fi, esegue azioni o legge eventi RFID/impronte.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Pannello pronto",
                "help": "Mostrato quando il pannello si è avviato ed è pronto."
              },
              "cmd_waiting_for_ha": {
                "label": "In attesa di HA",
                "help": "Mostrato mentre un comando attende Home Assistant o quando la connessione all'API non è disponibile."
              },
              "cmd_ha_connected": {
                "label": "HA connesso",
                "help": "Mostrato quando la connessione all'API di HA viene ripristinata."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi perso",
                "help": "Mostrato quando il pannello perde la connettività Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Input cancellato",
                "help": "Mostrato dopo che l'azione di cancellazione dell'input ha eliminato il PIN digitato."
              },
              "cmd_disarm_first": {
                "label": "Avviso: disinserire prima",
                "help": "Mostrato quando si tenta un inserimento mentre l'allarme è in corso."
              },
              "cmd_arm_home": {
                "label": "Inserisci casa",
                "help": "Etichetta di azione mostrata quando il pannello richiede Inserisci casa."
              },
              "cmd_arm_away": {
                "label": "Inserisci fuori casa",
                "help": "Etichetta di azione mostrata quando il pannello richiede Inserisci fuori casa."
              },
              "cmd_arm_night": {
                "label": "Inserisci notte",
                "help": "Etichetta di azione mostrata quando il pannello richiede Inserisci notte."
              },
              "cmd_arm_vacation": {
                "label": "Inserisci vacanza",
                "help": "Etichetta di azione mostrata quando il pannello richiede Inserisci vacanza."
              },
              "cmd_arm_custom_bypass": {
                "label": "Bypass personalizzato",
                "help": "Etichetta di azione mostrata quando il pannello richiede il bypass personalizzato."
              },
              "cmd_disarm": {
                "label": "Disinserisci",
                "help": "Etichetta di azione mostrata quando il pannello richiede Disinserisci."
              },
              "cmd_pairing": {
                "label": "Azione di associazione",
                "help": "Etichetta di azione mostrata quando il pannello avvia l'associazione."
              },
              "cmd_no_action": {
                "label": "Nessuna azione",
                "help": "Mostrato quando un tasto o pulsante è volutamente mappato per non fare nulla."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Mostrato quando viene letto un tag RFID/NFC."
              },
              "cmd_finger": {
                "label": "Scansione del dito",
                "help": "Mostrato mentre il lettore di impronte attende un dito."
              },
              "cmd_finger_ok": {
                "label": "Dito riconosciuto",
                "help": "Mostrato quando il lettore di impronte segnala una corrispondenza riuscita."
              },
              "cmd_finger_fail": {
                "label": "Dito non riconosciuto",
                "help": "Mostrato quando il lettore di impronte segnala nessuna corrispondenza."
              }
            }
          }
        },
        "types": {
          "relay": "Ponte ricevitore RF ESP32 che invia a Home Assistant raffiche a 433 MHz bufferizzate.",
          "state_checker": "Pannello di attività dell'allarme ESP32 con un LED per sensore e un display di stato condiviso.",
          "alarm_panel": "Pannello di allarme ESP32 con tastierino e display, con pulsanti, RC522 e lettore di impronte opzionali.",
          "credential_reader": "Lettore NFC/impronte ESP32 dedicato con riscontro di stato locale opzionale."
        }
      }
    },
    "validation": {
      "required": "Obbligatorio",
      "invalid": "Non valido"
    },
    "dialogs": {
      "confirmDelete": "Conferma l'eliminazione",
      "confirm": "Conferma"
    },
    "notifications": {
      "title": "Notifiche",
      "general": {
        "label": "Generali",
        "shortcuts": {
          "title": "Scorciatoie",
          "devices": {
            "title": "Dispositivi",
            "description": "Controlla i dispositivi di notifica e il comportamento del volume forzato.",
            "action": "Apri i dispositivi"
          },
          "groups": {
            "title": "Gruppi",
            "description": "Crea e gestisci i gruppi di notifica.",
            "action": "Apri i gruppi"
          },
          "rules": {
            "title": "Regole",
            "description": "Scegli chi riceve ogni evento dell'allarme.",
            "action": "Apri le regole"
          },
          "escalation": {
            "title": "Escalation",
            "description": "Contatta destinazioni aggiuntive se un allarme o un incidente SOS resta irrisolto.",
            "action": "Apri l'escalation"
          },
          "reminder": {
            "title": "Promemoria",
            "description": "Configura le notifiche di promemoria per l'allarme ancora in corso.",
            "action": "Apri il promemoria"
          },
          "messageEditor": {
            "title": "Editor dei messaggi",
            "description": "Personalizza il testo delle notifiche per lingua ed evento.",
            "action": "Apri l'editor dei messaggi"
          },
          "actionable": {
            "title": "Notifiche interattive",
            "description": "Consenti alle notifiche mobili fidate di proporre azioni sicure per l'allarme e il SOS.",
            "action": "Apri le notifiche interattive"
          }
        }
      },
      "devices": {
        "label": "Dispositivi",
        "defaultMode": "Modalità di notifica predefinita",
        "defaultModeHelp": "Usata per ogni tipo di notifica senza una modalità propria su questo dispositivo, compresi Allarme scattato e Promemoria di allarme ancora in corso. Un comportamento di gravità che non hai mai modificato segue questa modalità e non è mai più rumoroso.",
        "severity": {
          "warning": "Avviso",
          "info": "Info",
          "critical": "Critico",
          "emergency": "Emergenza"
        },
        "severityBehavior": {
          "title": "Comportamento della gravità",
          "description": "Scegli se ogni gravità invia notifiche silenziose, con vibrazione o con suono.",
          "osWarning": "I sistemi operativi dei telefoni possono comunque applicare le proprie regole di suono e di concentrazione, a meno che il volume forzato non sia attivo.",
          "resetDefaults": "Ripristina i valori predefiniti"
        },
        "volumeOverride": {
          "title": "Volume forzato",
          "description": "Usa payload di notifica critica per le gravità selezionate quando la modalità effettiva è Suono.",
          "allow": "Consenti il volume/dispositivo forzato",
          "severities": "Gravità con volume forzato",
          "profile": "Profilo del volume forzato",
          "profileCritical": "Notifica critica",
          "profileAndroidAlarmStream": "Flusso allarme di Android",
          "profileIosCritical": "Avviso critico di iOS",
          "warning": "Attivalo solo per le gravità dell'allarme che devono superare il normale comportamento del volume del dispositivo.",
          "test": "Invia una notifica critica di prova",
          "testSent": "Notifica di prova inviata.",
          "testFailed": "Notifica di prova non riuscita.",
          "lastTest": "Dettagli dell'ultima prova",
          "effectiveMode": "Modalità effettiva",
          "overrideActive": "Volume forzato attivo",
          "service": "Servizio",
          "payloadPreview": "Anteprima del payload",
          "platformUnknownChooseProfile": "Piattaforma non rilevata. Scegli manualmente Flusso allarme di Android o Avviso critico di iOS per un comportamento affidabile del volume forzato."
        },
        "platform": {
          "title": "Piattaforma",
          "detected": "Piattaforma rilevata",
          "effective": "Piattaforma effettiva",
          "source": "Origine",
          "confidence": {
            "label": "Affidabilità",
            "high": "Alta",
            "medium": "Media",
            "low": "Bassa",
            "unknown": "Sconosciuta"
          },
          "override": "Piattaforma forzata",
          "auto": "Rilevamento automatico",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Sconosciuta / prudente",
          "help": "Il rilevamento automatico usa i metadati dell'app mobile di Home Assistant, quando disponibili. Se il rilevamento è sbagliato, scegli manualmente Android o iOS.",
          "detectedAndroidRecommendation": "Profilo di volume forzato consigliato: Flusso allarme di Android.",
          "detectedIosRecommendation": "Profilo di volume forzato consigliato: Avviso critico di iOS.",
          "unknownWarning": "Piattaforma non rilevata. Scegli manualmente Flusso allarme di Android o Avviso critico di iOS per un comportamento affidabile del volume forzato.",
          "profileMismatchWarning": "Il profilo selezionato non corrisponde alla piattaforma rilevata. RUBISE rispetterà comunque il profilo che hai scelto esplicitamente.",
          "sources": {
            "mobile_app_device_info": "Informazioni sul dispositivo dell'app mobile",
            "mobile_app_entities": "Entità dell'app mobile",
            "service_name": "Nome del servizio notify",
            "device_id": "ID dispositivo",
            "manual": "Impostata manualmente",
            "auto": "Rilevamento automatico",
            "unknown": "Sconosciuta"
          }
        },
        "defaultModeClarification": "Una modalità scelta per un tipo di notifica ha sempre la precedenza. Altrimenti le notifiche di allarme, ritardo di ingresso, inserimento e promemoria usano questa modalità predefinita, qualunque sia la gravità impostata dalla modalità di inserimento o dall'Editor dei messaggi. Le regole SOS e degli avvisi dei sensori usano il comportamento di gravità qui sotto.",
        "receipts": {
          "title": "Conferma di ricezione di Companion",
          "description": "Se supportato, chiede all'App Companion di Home Assistant di confermare che il telefono ha ricevuto questa notifica. Questo non dimostra che l'utente l'abbia letta.",
          "automatic": "Automatica",
          "request": "Richiedi sempre",
          "disabled": "Disattivata"
        },
        "setupMoved": {
          "open": "Apri i dispositivi di notifica",
          "enabled": "{{count}} attivi",
          "enabled_one": "{{count}} attivo",
          "removed": "{{count}} rimossi",
          "removed_one": "{{count}} rimosso",
          "total": "{{count}} destinazioni attive",
          "total_one": "{{count}} destinazione attiva",
          "title": "La configurazione dei dispositivi di notifica è stata spostata",
          "help": "Gruppi, regole degli eventi, criteri di escalation, modelli dell'Editor dei messaggi e cronologia delle notifiche restano in Notifiche.",
          "description": "Rilevamento dei dispositivi, preferenze di invio, prove, riparazione, sicurezza di Companion e rimozione ora si gestiscono insieme in Dispositivi."
        },
        "lockScreenPrivacy": {
          "full": "Mostra il contenuto completo",
          "title": "Privacy della schermata di blocco",
          "hide_sensitive": "Nascondi i dettagli sensibili",
          "generic": "Mostra un avviso di allarme generico",
          "hide_names": "Nascondi i nomi di utenti e sensori",
          "duress": "Le notifiche di coercizione usano sempre un avviso generico e discreto e non mostrano mai azioni né contenuti multimediali.",
          "companionNote": "Nell'app Companion questo testo sostituisce l'intero avviso, non solo la vista della schermata di blocco, e gli avvisi nascosti non hanno pulsanti né immagini. Anche una copia Companion di un telefono passato a RUBISE segue l'impostazione RUBISE più restrittiva.",
          "description": "Scegli cosa può mostrare l'app RUBISE prima che il telefono venga sbloccato. La casella di notifiche di riferimento non cambia."
        },
        "alarmPresentation": {
          "title": "Avviso di allarme scattato",
          "description": "Come questo dispositivo mostra un allarme scattato o un SOS. Gli avvisi di coercizione restano sempre discreti.",
          "defaultsPanel": "I pannelli di allarme partono con un avviso a schermo intero e la sirena dell'allarme.",
          "defaultsPersonal": "I telefoni personali partono con una normale notifica.",
          "style": "Stile dell'avviso",
          "styles": {
            "notification": "Notifica",
            "full_screen": "Schermo intero, sopra la schermata di blocco"
          },
          "sound": "Suono",
          "sounds": {
            "default": "Come nelle impostazioni delle notifiche",
            "alarm": "Sirena dell'allarme",
            "notification": "Suono di notifica",
            "vibrate": "Solo vibrazione",
            "silent": "Silenzioso"
          },
          "persistent": "Mantieni finché non viene gestito",
          "repeatSound": "Ripeti il suono finché non viene aperto",
          "reset": "Usa i valori predefiniti"
        },
        "actionInput": {
          "title": "Pulsanti dell'allarme",
          "description": "Come questo telefono conferma Disinserisci, Silenzia la sirena e Falso allarme da una notifica. Basta il PIN dell'allarme, anche dalla schermata di blocco.",
          "noScreenLock": "Questo telefono non ha un blocco schermo, quindi si usa il tastierino del PIN finché non ne imposti uno.",
          "methods": {
            "device_unlock": "Sblocca questo telefono (senza PIN)",
            "pin_keypad": "Finestra con tastierino del PIN",
            "pin_reply": "Digita il PIN nella notifica"
          }
        },
        "receives": {
          "title": "Cosa riceve questo dispositivo",
          "description": "Il proprietario di ogni telefono può cambiarlo nell'app RUBISE. Gli avvisi di sicurezza e quelli che segni come sempre attivi non si possono disattivare.",
          "loadFailed": "Non è stato possibile caricare questo elenco. Riprova.",
          "skipOwnActions": "Salta le mie azioni",
          "skipOwnActionsHelp": "Non avvisare questo dispositivo quando è stato lui a inserire o disinserire l'allarme. Allarmi, SOS ed errori arrivano sempre.",
          "reasons": {
            "groups": "Da {groups}",
            "direct": "Indicato nella regola",
            "sensorRules": "Dalle regole {rules}",
            "safety": "Sempre attivo per sicurezza",
            "admin": "Sempre attivo (impostato da te)",
            "opt_in": "Non inviato ai suoi gruppi; il proprietario può attivarlo",
            "rule_off": "Disattivato nelle regole",
            "admins_only": "Solo gli amministratori possono attivarlo",
            "not_offered": "Non offerto a questo dispositivo"
          },
          "viaPerson": "come {{name}}"
        },
        "phoneSettings": {
          "title": "Questo telefono applica le proprie impostazioni di notifica",
          "upToDate": "Aggiornato con Home Assistant",
          "waiting": "In attesa che il telefono sincronizzi le ultime modifiche"
        }
      },
      "groupTab": "Gruppi",
      "rules": "Regole",
      "reminder": "Promemoria",
      "enableNotifications": "Attiva le notifiche",
      "enableNotificationsHelp": "Consente a RUBISE Home Alarm di inviare notifiche alle destinazioni configurate.",
      "noTargets": "Nessuna destinazione di notifica configurata.",
      "silent": "Silenzioso",
      "vibrate": "Vibrazione",
      "sound": "Suono",
      "sameAsNotificationMode": "Come la modalità di notifica",
      "customEventMeta": "Evento personalizzato: {{event}}",
      "notificationLanguage": "Lingua della notifica",
      "delivery": "Invio",
      "deliveryHelp": "Questa destinazione invia eventi personalizzati invece di notifiche mobili.",
      "notificationMode": "Modalità di notifica",
      "notificationModeHelp": "Controlla come questo dispositivo riceve le notifiche.",
      "escalation": "Escalation",
      "escalationHelp": "Ripete le notifiche finché l'allarme resta attivo.",
      "repeatInterval": "Intervallo di ripetizione (secondi)",
      "maxRepeats": "Ripetizioni massime",
      "maxRepeatsHelp": "0 = ripeti finché l'allarme non è più attivo.",
      "escalationOverride": "Modalità di escalation",
      "virtualAllHelp": "Gruppo virtuale che contiene tutti i dispositivi di notifica abilitati.",
      "builtInGroupHelp": "Gruppo integrato, gestito da RUBISE Home Alarm.",
      "customGroupHelp": "Gruppo di destinazioni di notifica personalizzato.",
      "noDevices": "Nessun dispositivo.",
      "noEnabledDevices": "Nessun dispositivo abilitato.",
      "customGroups": "Gruppi personalizzati",
      "customGroupsHelp": "Crea gruppi di notifica riutilizzabili per le regole.",
      "addGroup": "Aggiungi gruppo",
      "editGroup": "Modifica gruppo",
      "addNotificationGroup": "Aggiungi gruppo di notifica",
      "groupName": "Nome del gruppo",
      "groupNameRequired": "Il nome del gruppo è obbligatorio.",
      "internalKey": "Chiave interna",
      "builtInFixedKey": "Questo gruppo integrato usa una chiave fissa.",
      "members": "Membri",
      "noTargetsConfigured": "Nessuna destinazione configurata.",
      "nobody": "Nessuno",
      "ruleHelp": "Scegli quali gruppi o dispositivi ricevono ogni tipo di evento.",
      "disabled": "disabilitato",
      "enabled": "abilitato",
      "notifyGroups": "Avvisa i gruppi",
      "stillTriggeredReminder": "Promemoria di attività con allarme ancora in corso",
      "stillTriggeredReminderHelp": "Dopo la pausa, invia un promemoria finché l'allarme resta in corso. Lascia attiva la richiesta di nuova attività dei sensori per i promemoria legati all'attività, oppure disattivala per i promemoria a tempo.",
      "requireNewSensorEvent": "Richiedi nuova attività dei sensori",
      "requireNewSensorEventHelp": "Se attiva, i promemoria vengono inviati solo quando, dopo la pausa, c'è nuova attività dei sensori. Disattivala per inviare promemoria a tempo finché l'allarme resta in corso.",
      "useWatchdogDelay": "Usa la durata dell'allarme come pausa",
      "useWatchdogDelayHelp": "Usa la durata dell'allarme della modalità inserita come pausa tra i promemoria di attività.",
      "customDelay": "Pausa tra i promemoria di attività (secondi)",
      "eventTypes": {
        "alarm_triggered": "Allarme scattato",
        "alarm_armed": "Allarme inserito",
        "alarm_disarmed": "Allarme disinserito",
        "failed_pin": "PIN errato",
        "locked_out": "Account bloccato",
        "sensor_anomaly": "Anomalia del sensore",
        "sos_triggered": "SOS / coercizione",
        "entry_delay_started": "Ritardo di ingresso avviato",
        "alarm_still_triggered_reminder": "Allarme ancora in corso (promemoria)",
        "sensor_offline": "Sensore offline",
        "sensor_battery_low": "Batteria del sensore scarica",
        "sensor_tamper": "Sensore manomesso",
        "sensor_alert": "Avvisi dei sensori",
        "armed_with_open_sensors": "Inserito con sensori aperti"
      },
      "groups": {
        "builtin": {
          "all": "Tutti i dispositivi",
          "securityAdmin": "Amministratori della sicurezza"
        }
      },
      "notifyGroupsLabel": "Avvisa i gruppi",
      "modes": {
        "silent": "Silenziosa",
        "vibrate": "Vibrazione",
        "sound": "Suono"
      },
      "messageEditor": {
        "title": "Editor dei messaggi",
        "description": "Personalizza titoli e messaggi delle notifiche. I modelli possono essere personalizzati globalmente per lingua o per uno specifico dispositivo di notifica. Se un modello personalizzato non è valido, RUBISE ripiega su valori predefiniti sicuri, così le notifiche non vengono mai bloccate.",
        "enableCustomTemplates": "Attiva i modelli di messaggio personalizzati",
        "enableCustomTemplatesHelp": "Se disattivato, RUBISE usa per ogni notifica i valori predefiniti integrati della lingua.",
        "language": {
          "label": "Lingua",
          "devicesUsing": "{count} dispositivi usano questa lingua di notifica.",
          "impact": "Le modifiche qui riguardano {count} dispositivi, a meno che non abbiano una personalizzazione propria."
        },
        "eventType": {
          "label": "Tipo di evento",
          "defaultDescription": "Modello per questo evento di notifica."
        },
        "editor": "Modello",
        "titleField": "Titolo",
        "messageField": "Messaggio",
        "subtitleField": "Sottotitolo",
        "imageField": "Immagine della notifica",
        "imageHelp": "Percorso facoltativo di Home Assistant che inizia con /api/ o /local/. RUBISE scarica una sola immagine direttamente con l'account connesso; reindirizzamenti, tipi non supportati e file di oltre 2 MB vengono rifiutati.",
        "imagePreview": "Immagine: {path}",
        "advancedActions": "Etichette facoltative delle azioni",
        "primaryAction": "Etichetta dell'azione principale",
        "secondaryAction": "Etichetta dell'azione secondaria",
        "actionLabelsHelp": "Le etichette delle azioni vengono salvate per le piattaforme di notifica supportate. Lascia vuoto per ereditare i valori predefiniti.",
        "placeholders": {
          "title": "Segnaposto disponibili",
          "description": "Fai clic su un segnaposto per copiarlo. Sono ammessi solo i segnaposto elencati; quelli sconosciuti o non sicuri vengono rifiutati durante la convalida. Usa i segnaposto di etichette tradotte come {mode_label}, {alarm_state_label} e {severity_label} per un testo comprensibile ai destinatari.",
          "translatedLabels": "Etichette tradotte",
          "translatedLabelsHelp": "Usali per stati dell'allarme, modalità, gravità, tipi di sensore, sorgenti, azioni, risultati e motivi nella lingua di notifica selezionata.",
          "namesAndIds": "Nomi e ID",
          "namesAndIdsHelp": "Nomi e identificatori dell'evento, come dettagli di sensore, zona, utente, incidente, regola o pianificazione.",
          "timing": "Tempi",
          "timingHelp": "I segnaposto leggibili dei tempi, come {duration_text} e {remaining_text}, sono localizzati nella lingua di notifica selezionata.",
          "rawAdvanced": "Valori grezzi avanzati",
          "rawAdvancedHelp": "I segnaposto grezzi possono essere utili per la diagnostica o per automazioni esterne, ma possono mostrare ID memorizzati come armed_home.",
          "other": "Altri segnaposto",
          "otherHelp": "Altri valori sicuri supportati da questo evento di notifica."
        },
        "preview": {
          "title": "Anteprima",
          "action": "Anteprima del messaggio",
          "ok": "Anteprima corretta",
          "invalid": "Modello non valido"
        },
        "defaultPreview": "Predefinito della lingua",
        "customPreview": "Anteprima personalizzata",
        "resetEvent": "Reimposta l'evento",
        "resetLanguage": "Reimposta la lingua",
        "resetAll": "Reimposta tutti i modelli",
        "sendTest": "Invia prova",
        "testTarget": "Destinazione della prova",
        "selectTarget": "Scegli un dispositivo o un gruppo",
        "testHelp": "Invia una notifica di prova con dati di esempio dell'evento. Instradamento e comportamento della gravità restano invariati.",
        "testSent": "Notifica di prova inviata.",
        "saved": "Modello di notifica salvato.",
        "futureReady": "Questo tipo di evento è disponibile per i modelli ma la pipeline attuale potrebbe non emetterlo ancora.",
        "emergencyWarning": "I messaggi di SOS, coercizione e allarme scattato sono messaggi di emergenza. Mantienili chiari e riconoscibili.",
        "fallback": {
          "custom": "Usa il modello personalizzato",
          "languageDefault": "Usa il predefinito della lingua",
          "englishDefault": "Usa il predefinito inglese",
          "hardcoded": "Usa il ripiego di emergenza"
        },
        "validation": {
          "empty_required": "Questo campo è obbligatorio per questo evento di emergenza",
          "unsupported_syntax": "Sono supportati solo semplici segnaposto {name}. Parentesi, parentesi quadre, | e ; non sono ammessi.",
          "invalid_media_path": "Usa un percorso immagine sicuro di Home Assistant /api/ o /local/",
          "media_placeholders_not_supported": "I percorsi delle immagini non possono contenere segnaposto",
          "unknown_placeholder": "Segnaposto sconosciuto",
          "sensitive_placeholder": "I segnaposto sensibili non sono ammessi",
          "too_long": "Il testo è troppo lungo",
          "missing_recommended_placeholder": "Segnaposto consigliato mancante",
          "critical_terms_missing": "I modelli di emergenza devono menzionare chiaramente il tipo di emergenza",
          "target_required": "Scegli una destinazione per la prova",
          "save_failed": "Salvataggio non riuscito",
          "preview_failed": "Anteprima non riuscita",
          "test_failed": "Prova non riuscita",
          "invalid": "Modello non valido",
          "errorTitle": "Errore nel modello",
          "raw_duration_seconds": "Usa secondi grezzi. Usa {duration_text} o {remaining_text} per una notifica più naturale.",
          "raw_enum_placeholder": "Questo segnaposto inserisce un valore interno. Usa il corrispondente segnaposto *_label per un testo di notifica tradotto."
        },
        "importExport": "Importa / Esporta",
        "importExportHelp": "Esporta solo le personalizzazioni. Le importazioni vengono convalidate prima di sostituire quelle attuali.",
        "exportTemplates": "Esporta i modelli",
        "importTemplates": "Importa i modelli",
        "importJson": "JSON dei modelli",
        "importInvalidJson": "L'importazione dei modelli deve essere un JSON valido.",
        "importFailed": "Importazione dei modelli non riuscita.",
        "importSucceeded": "Importazione dei modelli completata.",
        "loadFailed": "Impossibile caricare i modelli di notifica.",
        "updateFailed": "Impossibile aggiornare i modelli di notifica.",
        "resetFailed": "Impossibile reimpostare i modelli di notifica.",
        "exportFailed": "Esportazione dei modelli non riuscita.",
        "scope": {
          "label": "Ambito della modifica",
          "language": "Lingua",
          "device": "Dispositivo"
        },
        "device": {
          "label": "Dispositivo",
          "fallback": "Lingua del dispositivo: {language}. Ordine di ripiego: personalizzazione del dispositivo, poi della lingua, poi predefinito della lingua, poi predefinito inglese.",
          "inheritsLanguage": "Questo dispositivo attualmente eredita il modello personalizzato {language} finché non salvi una personalizzazione del dispositivo."
        },
        "titleTemplate": {
          "label": "Modello del titolo"
        },
        "bodyTemplate": {
          "label": "Modello del messaggio"
        },
        "resetDevice": "Reimposta il dispositivo",
        "fallbackChain": "Personalizzazione del dispositivo -> personalizzazione della lingua -> predefinito della lingua -> predefinito inglese -> ripiego di emergenza",
        "statusHelp": "Il modello selezionato segue automaticamente la catena di ripiego. Il testo personalizzato non valido viene ignorato al momento dell'invio.",
        "actions": {
          "save": "Salva la personalizzazione",
          "reset": "Ripristina il predefinito",
          "test": "Invia una notifica di prova",
          "import": "Importa i modelli",
          "export": "Esporta i modelli",
          "saveLanguageOverride": "Salva la personalizzazione della lingua",
          "saveDeviceOverride": "Salva la personalizzazione del dispositivo",
          "resetThisEvent": "Reimposta questo evento",
          "resetSelectedLanguage": "Reimposta la lingua selezionata",
          "resetSelectedDevice": "Reimposta il dispositivo selezionato",
          "resetAllCustomTemplates": "Reimposta tutti i modelli personalizzati"
        },
        "status": {
          "usingDefault": "Usa il predefinito",
          "languageOverride": "Personalizzazione della lingua attiva",
          "deviceOverride": "Personalizzazione del dispositivo attiva",
          "deviceAndLanguageOverride": "Personalizzazione del dispositivo attiva; esiste anche una personalizzazione della lingua",
          "inheritsLanguageOverride": "Eredita la personalizzazione della lingua",
          "invalidIgnored": "Personalizzazione non valida ignorata",
          "unsavedChanges": "Modifiche non salvate",
          "languageOverrideActive": "Personalizzazione della lingua attiva",
          "deviceOverrideActive": "Personalizzazione del dispositivo attiva",
          "languageOverrideAvailable": "Personalizzazione della lingua disponibile"
        },
        "errors": {
          "unknownPlaceholder": "Segnaposto sconosciuto",
          "noDevices": "Nessun dispositivo di notifica configurato. Aggiungi un dispositivo di notifica prima di creare personalizzazioni dei messaggi specifiche per dispositivo.",
          "saveFailed": "Salvataggio non riuscito",
          "previewFailed": "Anteprima non riuscita"
        },
        "confirmReset": {
          "title": "Reimpostare il modello di notifica?",
          "body": "Reimpostare questa personalizzazione sul predefinito ereditato? L'invio continuerà a usare la catena di ripiego.",
          "allBody": "Reimpostare tutti i modelli di notifica personalizzati? I predefiniti integrati della lingua vengono mantenuti."
        },
        "mode": {
          "languageTemplates": "Modelli per lingua",
          "deviceTemplates": "Modelli per dispositivo"
        },
        "languageList": {
          "title": "Modelli per lingua",
          "deviceCount": "{count} dispositivi",
          "customCount": "{count} modelli personalizzati",
          "usingDefaults": "Usa i valori predefiniti"
        },
        "deviceList": {
          "title": "Modelli per dispositivo",
          "customCount": "{count} personalizzazioni del dispositivo",
          "usingInherited": "Usa i modelli della lingua/predefiniti"
        },
        "inheritedPreview": "Ripiego ereditato",
        "devicePreview": "Anteprima personalizzata del dispositivo",
        "resetOptions": "Opzioni di reimpostazione",
        "resetOptionsHelp": "Le azioni di reimpostazione rimuovono solo le personalizzazioni. I valori predefiniti integrati e il comportamento di ripiego sicuro per il controllo restano disponibili.",
        "fallbackOrder": {
          "title": "Ordine di ripiego",
          "view": "Vedi l'ordine di ripiego",
          "deviceOverride": "Personalizzazione del dispositivo",
          "languageOverride": "Personalizzazione della lingua",
          "languageDefault": "Predefinito della lingua",
          "englishDefault": "Predefinito inglese",
          "emergencyFallback": "Ripiego di emergenza"
        },
        "warnings": {
          "title": "Avviso sul modello",
          "saveAnyway": "Salva comunque",
          "ignoreForTemplate": "Ignora per questo modello",
          "insertPlaceholder": "Inserisci {placeholder}",
          "missingPlaceholder": {
            "title": "Segnaposto consigliato mancante: {placeholder}",
            "description": "Questo segnaposto inserisce lo stato dell'allarme o il valore dell'evento tradotto da RUBISE, come In allarme, Inserito (casa) o Disinserito. Può aiutare i destinatari a capire cosa ha causato la notifica, ma puoi ometterlo se la tua formulazione personalizzata è più chiara."
          },
          "emergencyClarity": {
            "title": "Avviso sulla chiarezza dell'emergenza",
            "description": "Questa notifica viene usata per situazioni di SOS, coercizione, panico o emergenza. Rendi chiaro al destinatario il tipo di emergenza. Puoi usare {incident_type}, {source}, {time} o una tua formulazione chiara in questa lingua."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} mostra il valore memorizzato, non il testo tradotto",
            "description": "Inserisce il valore interno, come armed_home. Usa {replacement} quando i destinatari devono vedere un testo nella loro lingua di notifica."
          }
        },
        "stateLabels": {
          "title": "Etichette di stato",
          "description": "{alarm_state_label}, {mode_label} e {severity_label} usano le etichette tradotte di RUBISE per la lingua di notifica selezionata. I segnaposto grezzi come {mode} restano disponibili per modelli avanzati o diagnostici.",
          "triggered": "In allarme",
          "armedHome": "Inserito (casa)",
          "armedAway": "Inserito (fuori casa)",
          "disarmed": "Disinserito",
          "pending": "In attesa",
          "sosTriggered": "Allarme SOS / Coercizione",
          "sosCleared": "SOS / Coercizione chiusi"
        },
        "unsaved": {
          "title": "Modifiche ai modelli non salvate",
          "body": "Hai modifiche ai modelli non salvate. Salvale, scartale oppure annulla per continuare a modificare.",
          "save": "Salva",
          "discard": "Scarta",
          "cancel": "Annulla"
        },
        "actionLabels": {
          "acknowledge": "Prendi in carico",
          "arm": "Inserisci",
          "arm_now": "Inserisci ora",
          "clear": "Chiudi",
          "clear_with_pin": "Chiudi con PIN",
          "disarm": "Disinserisci",
          "disarm_with_pin": "Disinserisci con PIN",
          "false_alarm": "Falso allarme",
          "false_alarm_with_pin": "Falso allarme (PIN)",
          "open": "Azione Apri",
          "open_rubise": "Apri RUBISE",
          "silence": "Azione Silenzia",
          "silence_siren": "Silenzia la sirena",
          "silence_siren_with_pin": "Silenzia la sirena (PIN)"
        },
        "delivery": {
          "title": "Comportamento di invio",
          "description": "Scegli come viene inviato questo evento. Controlla il comportamento silenzioso, con vibrazione, con suono e di volume forzato, non il testo del messaggio.",
          "resolved": "Invio risolto: {behavior} da {source}.",
          "preview": "Invio: {behavior} da {source}.",
          "guideTitle": "Guida al comportamento di invio",
          "guide": "Predefinito dell'evento mantiene il comportamento consigliato da RUBISE per il tipo di notifica selezionato. Predefinito del dispositivo usa la modalità predefinita Silenzioso, Vibrazione o Suono di ogni dispositivo di destinazione. Le opzioni di gravità usano la tabella dei comportamenti di gravità di quel dispositivo e possono usare il volume forzato se il dispositivo lo consente.",
          "options": {
            "inherit": "Usa il predefinito dell'evento",
            "device_default": "Usa la modalità predefinita del dispositivo",
            "info": "Info",
            "warning": "Avviso",
            "critical": "Critico",
            "emergency": "Emergenza",
            "rule_severity": "Usa la gravità della regola"
          },
          "optionDescriptions": {
            "inherit": "Usa il comportamento di invio predefinito di RUBISE per questo tipo di evento.",
            "device_default": "Usa la modalità di notifica predefinita di ogni dispositivo di destinazione. È il normale percorso del ciclo di vita dell'allarme.",
            "info": "Invia come Info usando il comportamento della gravità Info di ogni dispositivo.",
            "warning": "Invia come Avviso usando il comportamento della gravità Avviso di ogni dispositivo.",
            "critical": "Invia come Critico usando il comportamento della gravità Critico di ogni dispositivo.",
            "emergency": "Invia come Emergenza usando il comportamento della gravità Emergenza di ogni dispositivo.",
            "rule_severity": "Usa la gravità portata dalla regola dell'avviso del sensore o dal contesto dell'evento."
          },
          "sources": {
            "runtime_override": "personalizzazione dell'anteprima",
            "device_override": "personalizzazione del dispositivo",
            "language_override": "personalizzazione della lingua",
            "event_default": "predefinito dell'evento",
            "safe_fallback": "ripiego sicuro"
          },
          "testResult": "L'ultima prova ha usato {behavior} da {source}. Modalità effettiva: {mode}. Volume forzato: {override}.",
          "ruleSeverityUnavailable": "La gravità della regola viene mostrata solo per i tipi di notifica che portano una gravità di regola o di evento, come gli avvisi dei sensori.",
          "recommendations": {
            "general": "Usa il predefinito dell'evento, a meno che questo evento non richieda una personalizzazione deliberata dell'invio.",
            "alarm": "Consigliato per gli eventi del ciclo di vita dell'allarme: Usa la modalità predefinita del dispositivo, così le notifiche legate all'allarme seguono la modalità di notifica predefinita di ciascun dispositivo.",
            "sos": "Consigliato per gli eventi SOS / Coercizione: gravità Emergenza, a meno che un criterio di coercizione silenziosa non mantenga volutamente l'invio silenzioso.",
            "sensorAlert": "Consigliato per gli avvisi dei sensori: Usa la gravità della regola, così ogni regola di avviso decide se la notifica è info, avviso, critica o di emergenza."
          },
          "selected": "Selezionato: {behavior}",
          "useEventDefaultWithValue": "Usa il predefinito dell'evento · {behavior}",
          "useInheritedWithValue": "Usa il comportamento ereditato · {behavior} da {source}",
          "fromSource": "{behavior} da {source}",
          "effective": "Effettivo: {behavior}",
          "sourceLabel": "Origine: {source}",
          "behavior": {
            "inherit": "Comportamento ereditato",
            "device_default": "Modalità predefinita del dispositivo",
            "info": "Info",
            "warning": "Avviso",
            "critical": "Critico",
            "emergency": "Emergenza",
            "rule_severity": "Gravità della regola"
          },
          "source": {
            "runtime_override": "Personalizzazione dell'anteprima",
            "device_override": "Personalizzazione del dispositivo",
            "language_override": "Personalizzazione della lingua",
            "event_default": "Predefinito dell'evento",
            "rule_severity": "Regola dell'avviso del sensore",
            "safe_fallback": "Ripiego sicuro",
            "invalid_fallback": "Ripiego non valido",
            "languageOverrideNamed": "Personalizzazione della lingua {language}",
            "deviceOverrideNamed": "Personalizzazione del dispositivo {device}"
          },
          "receipts": {
            "title": "Conferma di ricezione di Companion",
            "description": "Chiede all'App Companion di Home Assistant di confermare che questa notifica ha raggiunto il dispositivo mobile. Le destinazioni non supportate risultano comunque solo come accettate da Home Assistant.",
            "inherit": "Usa le impostazioni del dispositivo e della cronologia",
            "request": "Richiedi la conferma di ricezione",
            "disabled": "Non richiedere conferme di ricezione"
          },
          "modeSeverityInheritance": "Per Allarme scattato e Promemoria di allarme ancora in corso, Eredita usa la gravità della modalità di inserimento acquisita all'inizio dell'incidente. Una scelta esplicita nell'Editor dei messaggi ha la precedenza; scegliere esplicitamente Predefinito del dispositivo ignora la gravità della modalità."
        },
        "testFailed": "Non è stato possibile inviare la notifica di prova.",
        "rubise": {
          "deviceDeliveryNote": "Questo telefono usa l'app RUBISE. Titolo, testo ed etichette dei pulsanti vengono mostrati come li scrivi. La gravità sceglie solo tra critica ed emergenza; suono, vibrazione e sostituzione del volume valgono solo per i telefoni con l'app Companion.",
          "companionBehavior": "Segue il comportamento scelto: suono, vibrazione, canale di notifica e sostituzione del volume, dove il dispositivo lo consente.",
          "appBehavior": "Mostra titolo, testo e pulsanti. Gli avvisi di allarme, SOS e coercizione usano sempre il canale di allarme, la gravità sceglie tra critica ed emergenza, e la coercizione resta silenziosa. Le impostazioni di notifica del telefono possono rendere gli avvisi più discreti.",
          "lengthHint": "Con l'invio via cloud, i telefoni con l'app RUBISE mostrano fino a 128 byte di titolo e 512 byte di testo.",
          "actionLengthHint": "Con l'invio via cloud, i telefoni con l'app RUBISE mostrano fino a 40 caratteri per etichetta di pulsante.",
          "titleCut": "Questo titolo supera i 128 byte e verrà accorciato con l'invio via cloud.",
          "bodyCut": "Questo testo supera i 512 byte e verrà accorciato con l'invio via cloud.",
          "speechNote": "Gli avvisi vocali che non devono dire nomi usano il tuo testo solo se non contiene segnaposto di persona, sensore o zona. Altrimenti usano la formulazione standard.",
          "lockScreenNote": "Se un telefono nasconde i dettagli degli avvisi nella schermata di blocco, l'app RUBISE vi mostra il suo testo generico al posto di questo messaggio.",
          "previewTitle": "Anteprima dell'app RUBISE: {{device}}",
          "previewSeverity": "Mostrato come: {{severity}}",
          "severity": {
            "emergency": "Emergenza (canale di allarme)",
            "critical": "Critica (canale di allarme)",
            "high": "Priorità alta",
            "app_default": "Predefinito dell'app"
          }
        }
      },
      "messageEvents": {
        "alarmTriggered": "Allarme scattato",
        "alarmDisarmed": "Allarme disinserito",
        "alarmArmed": "Allarme inserito",
        "alarmArmedHome": "Inserimento in casa",
        "alarmArmedAway": "Inserimento fuori casa",
        "alarmArmedNight": "Inserimento notte",
        "alarmArmedVacation": "Inserimento vacanza",
        "alarmArmedCustomBypass": "Inserimento con bypass personalizzato",
        "alarmPending": "Allarme in attesa",
        "entryDelay": "Ritardo di ingresso",
        "exitDelay": "Ritardo di uscita",
        "invalidPin": "PIN non valido",
        "failedPin": "PIN errato",
        "pinLockout": "Blocco del PIN",
        "lockedOut": "Blocco del sistema",
        "sensorAlert": "Avviso del sensore",
        "zoneAlert": "Avviso di zona",
        "sosIncidentCreated": "Incidente SOS creato",
        "sosIncidentCleared": "Incidente SOS chiuso",
        "duressIncidentCreated": "Incidente di coercizione creato",
        "duressIncidentCleared": "Incidente di coercizione chiuso",
        "sosTriggered": "Allarme SOS / coercizione",
        "reminderAlarmActive": "Promemoria allarme ancora attivo",
        "alarmStillActive": "Allarme ancora attivo",
        "reminderSensorOpen": "Promemoria sensore ancora aperto",
        "sensorAnomaly": "Anomalia del sensore",
        "rfBridgeSensorEvent": "Evento sensore RF Bridge",
        "rfBridgeWarning": "Avviso RF Bridge",
        "esphomePanelCommandResult": "Risultato del comando del pannello ESPHome",
        "vacationScheduleRun": "Esecuzione della pianificazione vacanza",
        "alarmSchedulerRun": "Esecuzione del pianificatore dell'allarme",
        "actionScheduleRun": "Esecuzione della pianificazione delle azioni",
        "alarmEscalation": "Escalation dell'allarme",
        "sosEscalation": "Escalation SOS",
        "duressEscalation": "Escalation coercizione",
        "alarmTriggeredActionable": "Allarme scattato con azioni",
        "sosIncidentCreatedActionable": "Incidente SOS creato con azioni",
        "duressIncidentCreatedActionable": "Incidente di coercizione creato con azioni",
        "notificationActionResult": "Risultato dell'azione della notifica",
        "alarmActionDisarmAccepted": "Disinserimento accettato",
        "alarmActionDisarmRejected": "Disinserimento rifiutato",
        "sosActionClearAccepted": "Chiusura SOS accettata",
        "sosActionClearRejected": "Chiusura SOS rifiutata",
        "sosActionAcknowledgeAccepted": "Presa in carico SOS accettata",
        "sosActionAcknowledgeRejected": "Presa in carico SOS rifiutata",
        "notificationActionExpired": "Azione della notifica scaduta",
        "notificationActionNoLongerApplies": "Azione della notifica non più applicabile",
        "alarmStillTriggeredReminder": "Promemoria allarme ancora in corso",
        "alarmStillTriggeredReminderActionable": "Promemoria allarme ancora in corso con azioni",
        "sosStillActiveReminder": "Promemoria SOS ancora attivo",
        "sosStillActiveReminderActionable": "Promemoria SOS ancora attivo con azioni",
        "duressStillActiveReminder": "Promemoria coercizione ancora attiva",
        "duressStillActiveReminderActionable": "Promemoria coercizione ancora attiva con azioni",
        "entryDelayStarted": "Ritardo di ingresso avviato",
        "entryDelayStartedActionable": "Ritardo di ingresso avviato con azioni",
        "entryDelayActionDisarmAccepted": "Disinserimento accettato durante il ritardo di ingresso",
        "entryDelayActionDisarmRejected": "Disinserimento rifiutato durante il ritardo di ingresso",
        "phoneDepartureQuickArmPrompt": "Richiesta di inserimento rapido all'uscita del telefono",
        "smartArmConfirmation": "Conferma Smart Arm",
        "phoneDepartureArmSuccess": "Inserimento riuscito all'uscita del telefono",
        "phoneDepartureArmBlocked": "Inserimento bloccato all'uscita del telefono",
        "phoneDepartureArmFailed": "Inserimento non riuscito all'uscita del telefono",
        "phoneDepartureArmSkipped": "Inserimento saltato all'uscita del telefono",
        "armRequestAlreadyArmed": "Richiesta di inserimento con allarme già inserito",
        "sensorTamper": "Manomissione del sensore",
        "sensorOffline": "Sensore offline",
        "sensorBatteryLow": "Batteria del sensore scarica",
        "alarmActionSilenceAccepted": "Silenziamento della sirena accettato",
        "alarmActionSilenceRejected": "Silenziamento della sirena rifiutato",
        "armedWithOpenSensors": "Inserito con sensori aperti",
        "userAbsenceStarted": "Assenza iniziata",
        "userAbsenceEnded": "Assenza terminata"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Inviato quando l'allarme passa allo stato In allarme.",
        "alarm_disarmed": "Inviato quando l'allarme viene disinserito.",
        "alarm_armed": "Inviato quando l'allarme viene inserito.",
        "alarm_armed_home": "Inviato quando viene inserita la modalità Casa.",
        "alarm_armed_away": "Inviato quando viene inserita la modalità Fuori casa.",
        "alarm_armed_night": "Inviato quando viene inserita la modalità Notte.",
        "alarm_armed_vacation": "Inviato quando viene inserita la modalità Vacanza.",
        "alarm_armed_custom_bypass": "Inviato quando viene inserita la modalità Bypass personalizzato.",
        "alarm_pending": "Inviato durante il ritardo di ingresso o di uscita.",
        "entry_delay": "Inviato all'avvio del ritardo di ingresso.",
        "exit_delay": "Inviato all'avvio del ritardo di uscita.",
        "invalid_pin": "Inviato quando viene inserito un PIN non valido.",
        "failed_pin": "Inviato quando un tentativo di PIN non riesce.",
        "pin_lockout": "Inviato quando il blocco del PIN è attivo.",
        "locked_out": "Inviato quando il sistema è bloccato.",
        "sensor_alert": "Inviato quando scatta una regola Avvisi dei sensori.",
        "zone_alert": "Inviato quando scatta una regola di avviso di zona.",
        "sos_incident_created": "Inviato quando viene creato un incidente di emergenza SOS.",
        "sos_incident_cleared": "Inviato quando un incidente SOS viene chiuso.",
        "duress_incident_created": "Inviato quando viene usato un PIN di coercizione o una sorgente di coercizione.",
        "duress_incident_cleared": "Inviato quando un incidente di coercizione viene chiuso.",
        "sos_triggered": "Inviato quando viene lanciato un SOS o segnalata una coercizione.",
        "reminder_alarm_active": "Inviato quando l'allarme è ancora attivo e i promemoria sono abilitati.",
        "alarm_still_active": "Inviato finché l'allarme resta attivo.",
        "reminder_sensor_open": "Inviato quando un sensore controllato resta aperto.",
        "sensor_anomaly": "Inviato quando RUBISE segnala un'anomalia del sensore.",
        "rf_bridge_sensor_event": "Inviato per le notifiche sull'attività dei sensori RF Bridge.",
        "rf_bridge_warning": "Inviato per le notifiche di avviso di RF Bridge.",
        "esphome_panel_command_result": "Inviato quando un comando del pannello ESPHome segnala un risultato.",
        "vacation_schedule_run": "Inviato quando viene eseguita una pianificazione vacanza.",
        "alarm_scheduler_run": "Inviato quando viene eseguita una pianificazione dell'allarme.",
        "action_schedule_run": "Inviato quando viene eseguita una pianificazione delle azioni.",
        "alarm_escalation": "Inviato quando scatta l'escalation perché l'allarme resta in corso.",
        "sos_escalation": "Inviato quando scatta l'escalation SOS dopo che un incidente è rimasto attivo.",
        "duress_escalation": "Inviato quando scatta l'escalation della coercizione dopo che un incidente di coercizione è rimasto attivo.",
        "alarm_triggered_actionable": "Inviato quando l'allarme passa allo stato In allarme e i pulsanti di azione sono abilitati.",
        "sos_incident_created_actionable": "Inviato quando viene creato un incidente di emergenza SOS e i pulsanti di azione sono abilitati.",
        "duress_incident_created_actionable": "Inviato quando viene creato un incidente di coercizione e i pulsanti di azione sono abilitati.",
        "notification_action_result": "Inviato dopo che un'azione di notifica viene accettata o rifiutata.",
        "alarm_action_disarm_accepted": "Inviato al dispositivo che ha agito quando il disinserimento dalla notifica riesce.",
        "alarm_action_disarm_rejected": "Inviato al dispositivo che ha agito quando il disinserimento dalla notifica viene rifiutato.",
        "sos_action_clear_accepted": "Inviato al dispositivo che ha agito quando la chiusura SOS riesce.",
        "sos_action_clear_rejected": "Inviato al dispositivo che ha agito quando la chiusura SOS viene rifiutata.",
        "sos_action_acknowledge_accepted": "Inviato al dispositivo che ha agito quando la presa in carico SOS riesce.",
        "sos_action_acknowledge_rejected": "Inviato al dispositivo che ha agito quando la presa in carico SOS viene rifiutata.",
        "notification_action_expired": "Inviato quando un'azione di notifica senza PIN è scaduta.",
        "notification_action_no_longer_applies": "Inviato quando un'azione di notifica non corrisponde più allo stato attuale dell'allarme o dell'incidente.",
        "alarm_still_triggered_reminder": "Inviato quando l'allarme resta in corso e le notifiche di promemoria sono abilitate.",
        "alarm_still_triggered_reminder_actionable": "Inviato quando l'allarme resta in corso e le notifiche di promemoria includono i pulsanti di azione.",
        "sos_still_active_reminder": "Inviato quando un incidente SOS resta attivo e le notifiche di promemoria sono abilitate.",
        "sos_still_active_reminder_actionable": "Inviato quando un incidente SOS resta attivo e le notifiche di promemoria includono i pulsanti di azione.",
        "duress_still_active_reminder": "Inviato quando un incidente di coercizione resta attivo e le notifiche di promemoria sono abilitate.",
        "duress_still_active_reminder_actionable": "Inviato quando un incidente di coercizione resta attivo e le notifiche di promemoria includono i pulsanti di azione.",
        "entry_delay_started": "Inviato quando un sensore protetto avvia il ritardo di ingresso prima che l'allarme si attivi del tutto.",
        "entry_delay_started_actionable": "Inviato all'avvio del ritardo di ingresso, se i pulsanti di azione sono abilitati.",
        "entry_delay_action_disarm_accepted": "Inviato al dispositivo che ha agito quando il disinserimento durante il ritardo di ingresso riesce.",
        "entry_delay_action_disarm_rejected": "Inviato al dispositivo che ha agito quando il disinserimento durante il ritardo di ingresso viene rifiutato.",
        "phone_departure_quick_arm_prompt": "Inviato al dispositivo di uscita configurato quando un profilo chiede l'approvazione dell'inserimento rapido.",
        "smart_arm_confirmation": "Inviato ai telefoni che possono inserire l'allarme quando un trigger Smart Arm richiede conferma.",
        "phone_departure_arm_success": "Inviato quando una richiesta di inserimento all'uscita del telefono riesce.",
        "phone_departure_arm_blocked": "Inviato quando una richiesta di inserimento all'uscita del telefono viene bloccata, ad esempio perché l'allarme è già inserito.",
        "phone_departure_arm_failed": "Inviato quando una richiesta di inserimento all'uscita del telefono non supera la normale convalida.",
        "phone_departure_arm_skipped": "Inviato quando un profilo di uscita del telefono salta di proposito l'inserimento o la richiesta.",
        "arm_request_already_armed": "Inviato quando una richiesta di inserimento viene rifiutata perché l'allarme è già inserito.",
        "sensor_tamper": "Inviato quando un sensore MQTT segnala una manomissione.",
        "sensor_battery_low": "Inviato quando un sensore MQTT segnala la batteria scarica.",
        "sensor_offline": "Inviato quando un sensore MQTT risulta offline o smette di inviare messaggi per più del suo tempo di supervisione.",
        "alarm_action_silence_accepted": "Inviato al dispositivo che ha agito quando il silenziamento della sirena da una notifica riesce.",
        "alarm_action_silence_rejected": "Inviato al dispositivo che ha agito quando il silenziamento della sirena da una notifica non riesce.",
        "armed_with_open_sensors": "Inviato quando l'allarme viene inserito mentre una porta, una finestra o un contatto è ancora aperto.",
        "user_absence_started": "Inviato ai telefoni della persona assente quando la sua assenza inizia o cambia l'ora di fine. Il segnaposto del testo «fino a» contiene «fino a» più l'ora di fine, oppure «fino a quando qualcuno non termina la tua assenza».",
        "user_absence_ended": "Inviato ai telefoni della persona quando la sua assenza termina o scade."
      },
      "actionable": {
        "title": "Notifiche con azioni",
        "description": "Aggiunge pulsanti facoltativi alle notifiche mobili per gli eventi di allarme e SOS / coercizione. Finché è disabilitato, le notifiche esistenti restano invariate.",
        "defaultOff": "Disabilitato per impostazione predefinita. Abilitalo solo per dispositivi con app mobile attendibili. Le azioni protette da PIN restano valide e, quando le tocchi, vengono verificate rispetto allo stato attuale dell'allarme o dell'SOS.",
        "enable": "Abilita le notifiche con azioni",
        "enableHelp": "Consente a RUBISE di aggiungere pulsanti di azione sicuri a determinate notifiche mobili.",
        "openUri": "Apri URI RUBISE",
        "openUriHelp": "URI usato dall'azione Apri RUBISE, ad esempio /lovelace o il percorso di una dashboard.",
        "openRubise": "Mostra l'azione Apri RUBISE",
        "requireUnlock": "Richiedi lo sblocco del dispositivo, se supportato",
        "expiration": "Età massima dell'azione (secondi)",
        "expirationHelp": "Usa 0 per nessun limite di tempo, oppure da 60 a 604800 secondi. Il pulsante resta monouso e funziona solo finché valgono ancora lo stesso incidente, lo stesso stato dell'allarme, la stessa assegnazione del dispositivo e lo stesso permesso dell'utente.",
        "display": {
          "title": "Visualizzazione delle notifiche con azioni",
          "description": "Controlla come le notifiche di allarme e SOS con azioni compaiono sui dispositivi mobili. Le modalità di sostituzione influiscono solo sulla notifica visibile e non revocano le vecchie azioni protette da PIN.",
          "mode": "Modalità di visualizzazione delle notifiche con azioni",
          "compatibility": "Modalità di compatibilità",
          "compatibilityDescription": "Mantiene il comportamento attuale delle notifiche. Offre la migliore compatibilità ed è l'impostazione predefinita per i sistemi esistenti.",
          "replace_per_incident": "Sostituisci per incidente",
          "replace_per_incidentDescription": "Usa una sola notifica con azioni visibile per ogni incidente di allarme o SOS. Gli aggiornamenti di ritardo di ingresso, allarme scattato, promemoria ed escalation sostituiscono la notifica precedente dell'incidente nelle app mobili supportate.",
          "clear_then_replace": "Cancella e poi sostituisci",
          "clear_then_replaceDescription": "Cancella la notifica visibile precedente dell'incidente prima di inviare quella aggiornata. Usalo solo se «Sostituisci per incidente» non è affidabile sul tuo dispositivo Android.",
          "warning": "Questo cambia solo la presentazione delle notifiche. Le azioni protette da PIN delle notifiche più vecchie richiedono comunque un PIN valido e vengono valutate rispetto allo stato attuale dell'allarme o dell'SOS."
        },
        "alarm": {
          "title": "Azioni per allarme scattato",
          "description": "Aggiunge azioni sicure alle notifiche di allarme scattato. Il disinserimento chiede sempre un PIN e passa dalla normale procedura dell'allarme.",
          "enable": "Abilita le azioni sull'allarme",
          "enableHelp": "Aggiunge azioni alle notifiche di allarme scattato.",
          "disarmWithPin": "Mostra Disinserisci con PIN",
          "pinSafety": "Il disinserimento da una notifica non aggira mai la convalida del PIN né il blocco. Le azioni protette da PIN restano utilizzabili dalle notifiche più vecchie, ma vengono sempre eseguite rispetto allo stato attuale dell'allarme.",
          "reminderActions": "Mostra le azioni nei promemoria dell'allarme",
          "silenceSiren": "Silenzia la sirena (l'allarme resta in corso; tutti i pannelli RUBISE tacciono e le automazioni ricevono un evento)",
          "falseAlarm": "Segnala falso allarme (disinserisce e registra l'incidente come falso allarme)"
        },
        "sos": {
          "title": "Azioni SOS / coercizione",
          "description": "Aggiunge le azioni di presa in carico, chiusura e apertura alle notifiche SOS / coercizione. La chiusura resta protetta dal criterio configurato.",
          "enable": "Abilita le azioni SOS / coercizione",
          "enableHelp": "Aggiunge azioni alle notifiche degli incidenti SOS / coercizione.",
          "acknowledge": "Mostra l'azione Prendi in carico",
          "acknowledgePolicy": "Criterio di presa in carico",
          "acknowledgePolicyHelp": "Scegli se la presa in carico da una notifica richiede un PIN amministratore.",
          "clear": "Mostra l'azione Chiudi",
          "clearPolicy": "Criterio di chiusura",
          "clearPolicyHelp": "Scegli come una notifica può chiudere un incidente attivo.",
          "trustedDevices": "Dispositivi attendibili per la chiusura",
          "trustedDevicesHelp": "Solo i dispositivi mobili selezionati possono chiudere senza PIN amministratore. Usalo con parsimonia.",
          "noMobileDevices": "Nessun dispositivo di notifica con app mobile è configurato.",
          "safety": "La coercizione silenziosa resta discreta sulle superfici normali. Le azioni SOS con PIN amministratore restano durevoli e valgono per l'incidente in corso; le azioni attendibili senza PIN restano limitate all'incidente originale.",
          "reminderActions": "Mostra le azioni nei promemoria SOS / coercizione"
        },
        "policies": {
          "no_pin": "Senza PIN",
          "admin_pin": "PIN amministratore richiesto",
          "trusted_device_no_pin": "Dispositivo attendibile, senza PIN",
          "disabled": "Disabilitato"
        },
        "confirmations": {
          "title": "Conferme del risultato delle azioni",
          "description": "Dopo l'elaborazione di un'azione di notifica, RUBISE può inviare, al meglio delle possibilità, una conferma al dispositivo che l'ha toccata.",
          "enable": "Abilita le conferme del risultato delle azioni",
          "enableHelp": "Le conferme vengono inviate solo al dispositivo che ha agito e non includono mai il testo del PIN inviato.",
          "accepted": "Invia le conferme di azioni accettate",
          "rejected": "Invia le conferme di azioni rifiutate",
          "expired": "Invia le conferme di azioni scadute o non più applicabili",
          "silentDuressStyle": "Stile di conferma della coercizione silenziosa",
          "silentDuressStyleHelp": "Scegli quanti dettagli inviare quando un'azione di coercizione silenziosa riesce.",
          "bestEffort": "L'invio della conferma è al meglio delle possibilità. Se la notifica di conferma non arriva, un'azione già completata non viene mai annullata.",
          "styles": {
            "none": "Nessuna conferma",
            "generic": "Conferma generica",
            "full": "Dettagli completi dell'emergenza"
          }
        },
        "entryDelay": {
          "title": "Azioni per il ritardo di ingresso",
          "description": "Aggiunge azioni sicure agli avvisi di ritardo di ingresso che precedono l'allarme. Vengono inviati prima che l'allarme si attivi del tutto.",
          "enable": "Abilita le azioni per il ritardo di ingresso",
          "enableHelp": "Aggiunge azioni alle notifiche di avviso del ritardo di ingresso.",
          "disarmWithPin": "Mostra Disinserisci con PIN",
          "pinSafety": "Il disinserimento durante il ritardo di ingresso chiede sempre un PIN e usa la normale procedura dell'allarme. Le vecchie azioni con PIN vengono accettate solo se lo stato attuale e la convalida del PIN lo consentono."
        },
        "secureDevice": {
          "unassigned": "Non assegnato",
          "profiles": {
            "personal": "Personale",
            "notification_only": "Solo notifiche",
            "shared_alarm_interface": "Pannello di allarme"
          },
          "policies": {
            "secure_device": "Approvazione da dispositivo sicuro",
            "secure_device_with_pin_fallback": "Dispositivo sicuro, con PIN come alternativa",
            "rubise_pin": "PIN RUBISE"
          },
          "notConfigured": "Solo PIN o notifica",
          "openCredentialManager": "Gestisci le assegnazioni dei dispositivi",
          "configured": "Approvazione sicura configurata",
          "title": "Autorizzazione delle azioni protette",
          "globalPolicy": "Criterio globale per le azioni protette",
          "policyHelp": {
            "rubise_pin": "Mantiene il flusso esistente con il PIN RUBISE inserito direttamente.",
            "secure_device": "Offre solo un pulsante di approvazione sicura monouso ai dispositivi personali assegnati e pronti.",
            "secure_device_with_pin_fallback": "Preferisce l'approvazione da dispositivo sicuro; se la capacità o la disponibilità manca, genera il flusso esistente con il PIN."
          },
          "sosUnchanged": "La presa in carico e la chiusura SOS continuano a usare il loro criterio esistente, basato sul PIN o su dispositivi esplicitamente attendibili.",
          "description": "Scegli il criterio predefinito di sistema per le azioni sull'allarme. L'assegnazione dei dispositivi, il profilo d'uso, le capacità e le eccezioni per singola azione si gestiscono in Gestione credenziali."
        }
      },
      "rulesPanel": {
        "title": "Regole di notifica",
        "description": "Scegli chi riceve gli eventi di notifica di allarme, SOS, sensori e sistema. Configura i promemoria ripetuti per gli eventi irrisolti.",
        "eventRouting": "Instradamento degli eventi",
        "repeatPolicies": "Criteri di ripetizione / promemoria",
        "reminderPolicy": "Criterio del promemoria per allarme ancora in corso",
        "reminderPolicyDescription": "Invia notifiche di aggiornamento quando uno stato di allarme o SOS è ancora irrisolto.",
        "remindersAreFollowUps": "I promemoria non sono nuovi eventi dell'allarme. Sono notifiche di aggiornamento per stati di allarme o SOS irrisolti.",
        "diagnostics": "Diagnostica delle regole",
        "diagnosticsDescription": "Conteggi rapidi della configurazione di instradamento attuale.",
        "routingCount": "{count} percorsi di eventi",
        "enabledDevicesCount": "{count} dispositivi attivi",
        "followsRule": "Segue “{rule}” finché non lo cambi.",
        "phoneChoices": "Sui telefoni delle persone",
        "safetyLocked": "Avviso di sicurezza: sempre attivo. Un telefono può solo interrompere tutti gli avvisi.",
        "alwaysOn": "Sempre attivo (le persone non possono disattivarlo)",
        "whoCanTurnOn": "Chi altro può attivarlo",
        "optIn": {
          "anyone": "Chiunque",
          "admins": "Solo gli amministratori",
          "none": "Nessuno"
        },
        "ringThrough": "Avvisa anche con Silenzioso e Non disturbare",
        "ringThroughHelp": "Supera le modalità Silenzioso e Non disturbare del telefono. Ogni telefono RUBISE segue comunque la propria impostazione: la vibrazione resta vibrazione."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Promemoria di attività per allarme ancora in corso",
          "description": "Dopo la pausa, invia un promemoria finché l'allarme resta in corso."
        },
        "activityGateDescription": "La modalità basata sull'attività attende nuova attività dei sensori dopo la pausa. La modalità a timer invia quando la pausa scade mentre l'allarme resta in corso. Usa l'Escalation per avvisare destinazioni aggiuntive o far partire automazioni.",
        "requireNewSensorEvent": "Richiedi nuova attività dei sensori",
        "requireNewSensorEventDescription": "Se attivo, i promemoria vengono inviati solo dopo che si verifica nuova attività dei sensori dopo la pausa. Disattivalo per inviare promemoria a timer finché l'allarme resta in corso.",
        "useWatchdogDelay": "Usa la durata dell'allarme come pausa",
        "useWatchdogDelayDescription": "Usa la durata dell'allarme della modalità di inserimento come pausa del promemoria di attività.",
        "customDelay": "Pausa del promemoria di attività",
        "customDelayDescription": "La nuova attività dei sensori deve verificarsi dopo che è trascorso questo tempo da quando è scattato l'allarme o dal precedente promemoria di attività.",
        "actionableReminder": "Promemoria interattivi",
        "actionableReminderDescription": "Quando le notifiche interattive sono attive, i promemoria possono includere azioni supportate. Il promemoria in sé resta controllato da questa scheda.",
        "actionableReminderActive": "Le notifiche di promemoria includeranno pulsanti di azione aggiornati quando vengono inviate ai dispositivi mobili supportati."
      },
      "individualDevices": "Singoli dispositivi",
      "history": {
        "title": "Cronologia",
        "heading": "Cronologia delle notifiche",
        "description": "Tentativi recenti di invio delle notifiche da RUBISE Home Alarm. I record vengono conservati fino a 7 giorni e puliti automaticamente.",
        "retention": "Conservazione",
        "retentionDays": "{days} giorni",
        "retentionHelp": "La cronologia delle notifiche è una cronologia a breve termine per la risoluzione dei problemi di invio, non un archivio permanente degli incidenti.",
        "storeMessagePreview": "Conserva nella cronologia l'anteprima del messaggio di notifica",
        "storeMessagePreviewWarning": "Le anteprime dei messaggi possono contenere informazioni sull'allarme e sulla casa. Tienilo disattivato a meno che non ti serva per risolvere problemi di invio.",
        "retry": "Riprova",
        "clearHistory": "Svuota la cronologia delle notifiche",
        "clearHistoryConfirm": "Svuotare la cronologia delle notifiche? Cronologia dell'allarme, cronologia SOS, incidenti e impostazioni delle notifiche non vengono toccati.",
        "clearHistoryDone": "Cronologia delle notifiche svuotata.",
        "clearHistoryFailed": "Impossibile svuotare la cronologia delle notifiche.",
        "settingsSaved": "Impostazioni della cronologia delle notifiche salvate.",
        "settingsFailed": "Impossibile salvare le impostazioni della cronologia delle notifiche.",
        "last24Hours": "Ultime 24 ore",
        "last2Days": "Ultimi 2 giorni",
        "last3Days": "Ultimi 3 giorni",
        "last7Days": "Ultimi 7 giorni",
        "customRange": "Intervallo personalizzato",
        "timeRange": "Intervallo di tempo",
        "destinationDevice": "Dispositivo di destinazione",
        "destinationGroup": "Gruppo di destinazione",
        "result": "Esito",
        "categoryFilter": "Categoria",
        "allDevices": "Tutti i dispositivi",
        "allGroups": "Tutti i gruppi",
        "allResults": "Tutti gli esiti",
        "allCategories": "Tutte le categorie",
        "clearFilters": "Rimuovi i filtri",
        "loadMore": "Carica altro",
        "noRecords": "Nessun tentativo di notifica in questo intervallo di tempo. Invia una notifica di prova o attendi il prossimo evento di RUBISE.",
        "noMatches": "Nessuna notifica corrisponde a questi filtri.",
        "historyUnavailable": "La cronologia delle notifiche è temporaneamente non disponibile. RUBISE può comunque inviare le notifiche normalmente.",
        "unknownDestination": "Destinazione sconosciuta",
        "viaGroup": "tramite {group}",
        "viewDetails": "Vedi",
        "directDevice": "Dispositivo diretto",
        "defaultSeverity": "Predefinito del dispositivo",
        "detailTitle": "Notifica: {status}",
        "messagePreview": "Anteprima del messaggio",
        "column": {
          "time": "Ora",
          "result": "Esito",
          "destination": "Destinazione",
          "reason": "Motivo",
          "category": "Categoria",
          "delivery": "Invio",
          "details": "Dettagli"
        },
        "status": {
          "accepted": "Accettata",
          "failed": "Non riuscita",
          "skipped": "Saltata",
          "pending": "In attesa",
          "interrupted": "Interrotta"
        },
        "resultHelp": {
          "accepted": "Home Assistant ha accettato la richiesta al servizio di notifica.",
          "failed": "RUBISE non è riuscito a inviare correttamente la richiesta di notifica.",
          "skipped": "RUBISE non ha inviato volutamente questa notifica.",
          "pending": "La richiesta di notifica non ha ancora raggiunto un esito finale.",
          "interrupted": "RUBISE si è riavviato o ricaricato prima che l'esito finale fosse noto."
        },
        "category": {
          "alarm_lifecycle": "Ciclo di vita dell'allarme",
          "actionable_alarm": "Allarme interattivo",
          "sos_duress": "SOS / Coercizione",
          "sensor_alerts": "Avvisi dei sensori",
          "temporary_access": "Accesso temporaneo",
          "phone_departure": "Inserimento all'uscita del telefono",
          "system": "Sistema",
          "test": "Prova"
        },
        "detail": {
          "result": "Esito",
          "time": "Ora",
          "destination": "Destinazione",
          "originalRoute": "Percorso originale",
          "category": "Categoria",
          "reason": "Motivo",
          "severity": "Gravità",
          "deliveryBehavior": "Comportamento di invio",
          "language": "Lingua",
          "actionable": "Interattiva",
          "availableActions": "Azioni disponibili",
          "sourceEvent": "Evento di origine",
          "failureReason": "Motivo dell'errore",
          "messagePreview": "Anteprima del messaggio",
          "sendAttemptedAt": "Tentativo di invio",
          "haAcceptedAt": "Accettata da Home Assistant",
          "deviceDelivery": "Conferma di ricezione sul dispositivo",
          "receipt": "Conferma di ricezione di Companion",
          "interaction": "Interazione",
          "deliveryResolutionSource": "Risolto da",
          "messageEditorScope": "Ambito dell'Editor dei messaggi",
          "effectiveNotificationMode": "Modalità effettiva del dispositivo",
          "alarmMode": "Istantanea della modalità di inserimento",
          "modeNotificationSeverity": "Gravità di notifica della modalità",
          "requestedDeliveryBehavior": "Comportamento di invio richiesto",
          "effectiveDeliveryBehavior": "Comportamento di invio effettivo",
          "authorizationMethod": "Metodo di autorizzazione",
          "assignedUser": "Utente assegnato",
          "authorizationResult": "Esito dell'autorizzazione",
          "authorizationReason": "Motivo dell'autorizzazione"
        },
        "reason": {
          "alarmTriggered": "Allarme fatto scattare da {sensor_name}",
          "entryDelay": "Ritardo di ingresso avviato per {sensor_name}",
          "stillTriggeredActivity": "L'allarme è in corso da {minutes} minuti",
          "alarmEscalation": "Escalation dell'allarme per allarme scattato irrisolto",
          "sos": "Notifica di incidente SOS / Coercizione",
          "sensorAlert": "Regola dell'avviso del sensore {rule_name}",
          "temporaryAccess": "Notifica di accesso temporaneo per {user_name}",
          "locationAutoArm": "Notifica di inserimento all'uscita del telefono per {profile_name}",
          "test": "Notifica di prova",
          "system": "Notifica di sistema"
        },
        "sentAt": "Inviata a Home Assistant alle {time}",
        "acceptedAt": "Accettata da Home Assistant alle {time}",
        "notSent": "Non inviata",
        "notAccepted": "Non ancora accettata",
        "deviceDelivery": {
          "not_available": "Per questa destinazione non è disponibile alcuna conferma di ricezione sul dispositivo. Home Assistant ha accettato la richiesta, ma RUBISE non può dimostrare che il telefono l'abbia mostrata.",
          "not_confirmed": "Non confermata dal dispositivo.",
          "confirmed": "Confermata dal dispositivo.",
          "failed": "Invio al dispositivo non riuscito."
        },
        "receiptThreshold": "Timeout della conferma di ricezione (minuti)",
        "receiptThresholdHelp": "Trascorso questo tempo, una notifica mobile accettata senza conferma di ricezione di Companion viene mostrata come nessuna conferma osservata. Intervallo consentito: 5–60 minuti.",
        "receiptUntil": "in attesa fino alle {time}",
        "receiptState": {
          "not_requested": "Conferma di ricezione non richiesta.",
          "awaiting_receipt": "In attesa della conferma di ricezione di Companion.",
          "receipt_confirmed": "Conferma di ricezione di Companion ricevuta.",
          "receipt_confirmed_late": "Conferma di ricezione di Companion ricevuta dopo il timeout.",
          "receipt_event_unmatched": "Evento di conferma di ricezione di Companion visto ma non associato.",
          "no_receipt_observed": "Nessuna conferma di ricezione di Companion osservata.",
          "unsupported": "Il rilevamento della conferma di ricezione non è supportato per questa destinazione."
        },
        "receiptMatch": {
          "device_alias": "dispositivo associato",
          "no_device_id": "associata senza ID dispositivo",
          "token_only": "associata tramite token di conferma",
          "fallback_correlation": "associata tramite i metadati della notifica",
          "fallback_content": "associata tramite il contenuto della notifica",
          "fallback_message": "associata tramite il messaggio della notifica"
        },
        "receiptDiagnosticsTitle": "Non è stato possibile associare un evento recente di conferma di ricezione di Companion.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Il telefono ha emesso un evento di conferma di ricezione, ma RUBISE non è riuscito ad associarlo a un solo record di notifica.",
          "unmatched_cleared_event": "Il telefono ha emesso un evento di notifica rimossa, ma RUBISE non è riuscito ad associarlo a un solo record di notifica.",
          "ambiguous_tokenless_receipt": "L'evento di conferma di ricezione non includeva un token di invio e corrispondeva a più di una notifica in attesa.",
          "receipt_not_requested": "L'evento corrispondeva a una notifica che non richiedeva una conferma di ricezione di Companion."
        },
        "interactionState": {
          "none": "Nessuna azione della notifica usata.",
          "action_used": "Azione della notifica usata.",
          "notification_cleared": "Notifica rimossa."
        },
        "deliveryBehavior": {
          "device_default": "Predefinito del dispositivo",
          "info": "Info",
          "warning": "Avviso",
          "critical": "Critico",
          "emergency": "Emergenza",
          "rule_severity": "Gravità della regola"
        },
        "notificationMode": {
          "silent": "Silenzioso",
          "vibrate": "Vibrazione",
          "sound": "Suono"
        },
        "messageEditorScope": {
          "device": "Dispositivo",
          "language": "Lingua",
          "event": "Evento"
        },
        "resolutionSource": {
          "device_default": "Predefinito del dispositivo di notifica",
          "message_editor_rule_severity": "Gravità della regola dell'Editor dei messaggi",
          "fallback_device_default": "Ripiego sicuro sul predefinito del dispositivo",
          "message_editor_event": "Personalizzazione dell'evento dell'Editor dei messaggi",
          "message_editor_device": "Personalizzazione del dispositivo dell'Editor dei messaggi",
          "message_editor_language": "Personalizzazione della lingua dell'Editor dei messaggi",
          "arm_mode": "Istantanea dell'incidente della modalità di inserimento",
          "message_editor_device_default": "Predefinito del dispositivo esplicito dell'Editor dei messaggi",
          "arm_mode_device_default": "Criterio predefinito del dispositivo della modalità di inserimento"
        },
        "authorizationResults": {
          "accepted": "Accettata",
          "rejected": "Rifiutata"
        },
        "authorizationMethods": {
          "secure_device": "Approvazione sicura del dispositivo",
          "trusted_device": "Dispositivo esplicitamente fidato",
          "rubise_pin": "PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Tipo di destinazione",
        "targetTypes": {
          "generic": "Destinazione di notifica",
          "mobileApp": "App mobile",
          "eventOutput": "Uscita di eventi",
          "html5Push": "Push del browser (HTML5)",
          "notifyEntity": "Entità notify",
          "legacyNotifyService": "Servizio notify legacy"
        },
        "outputMode": "Modalità di uscita",
        "payloadPreset": "Preset del payload",
        "payloadProfile": "Profilo del payload",
        "capabilityCount": "{{count}} capacità",
        "capabilityCount_one": "{{count}} capacità",
        "capabilitiesTitle": "Capacità del trasporto",
        "addTarget": "Aggiungi una destinazione di notifica",
        "eventOutputSummary": "Genera un evento di Home Assistant privo di dati sensibili in modalità {{mode}}, con il preset di payload {{preset}}.",
        "capabilitiesHelp": "Le impostazioni sono limitate alle funzioni che questa destinazione può rappresentare. I controlli non supportati di suono mobile, volume critico e azioni non vengono applicati.",
        "eventOutputPrivacy": "Le uscite di eventi espongono un involucro limitato e privo di dati sensibili. Non includono mai PIN, token di azione, credenziali né la configurazione grezza del servizio di notifica.",
        "addEventOutput": "Aggiungi un'uscita di eventi"
      },
      "targets": {
        "status": {
          "ready": "Pronto",
          "disabled": "Disattivato",
          "needs_attention": "Richiede attenzione"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Assegnato a {{user}}",
        "companionApp": "App Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entità di Home Assistant",
          "manual": "Manuale",
          "keypad": "Tastierino",
          "card_gesture": "Gesto sulla scheda",
          "esphome_panel": "Pannello ESPHome",
          "pin": "PIN",
          "service": "Servizio",
          "test": "Prova",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart Alarm Card",
          "esphome": "ESPHome",
          "manual_test": "Prova dal pannello di configurazione"
        },
        "results": {
          "success": "Riuscito",
          "failure": "Errore",
          "failed": "Non riuscito",
          "error": "Errore",
          "accepted": "Accettata",
          "rejected": "Rifiutata",
          "expired": "Scaduta",
          "cancelled": "Annullata",
          "canceled": "Annullata",
          "no_longer_applies": "Non più applicabile",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "PIN non valido",
          "pin_required": "PIN richiesto",
          "code_required": "Codice richiesto",
          "locked_out": "Bloccato",
          "lockout": "Bloccato",
          "permission_denied": "Permesso negato",
          "not_allowed": "Non consentito",
          "already_disarmed": "Già disinserito",
          "already_armed": "Già inserito",
          "backend_error": "Errore del backend",
          "ha_unavailable": "Home Assistant non disponibile",
          "open_sensors": "Sensori aperti",
          "location_fix_unconfirmed": "Impossibile confermare la posizione"
        },
        "incident_types": {
          "duress": "Coercizione",
          "emergency": "Emergenza",
          "sos_incident": "Incidente SOS",
          "duress_incident": "Incidente di coercizione",
          "alarm_notification": "Notifica di allarme",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Bridge MQTT",
      "description": "Collega stato, eventi, comandi e, facoltativamente, eventi dei sensori di RUBISE Home Alarm tramite l'MQTT di Home Assistant.",
      "general": {
        "enable": "Abilita il bridge MQTT",
        "status": "Stato MQTT",
        "baseTopic": "Topic di base",
        "baseTopicHelp": "Usato come prefisso predefinito dei topic. I topic personalizzati esistenti non vengono sovrascritti.",
        "qos": "QoS",
        "qosHelp": "Qualità del servizio MQTT: 0, 1 o 2."
      },
      "publishing": {
        "title": "Pubblicazione",
        "availability": "Pubblica la disponibilità",
        "availabilityTopic": "Topic della disponibilità",
        "state": "Pubblica lo stato",
        "stateTopic": "Topic dello stato",
        "status": "Pubblica lo stato esteso",
        "statusTopic": "Topic dello stato esteso",
        "events": "Pubblica gli eventi",
        "eventTopic": "Topic degli eventi",
        "sensorActivity": "Pubblica l'attività dei sensori",
        "sensorActivityHelp": "Pubblica l'attività normalizzata dei sensori solo se abilitato.",
        "retainState": "Conserva lo stato",
        "retainStateHelp": "Conserva l'ultimo stato semplice dell'allarme per i nuovi sottoscrittori.",
        "retainStatus": "Conserva lo stato esteso",
        "retainStatusHelp": "Conserva l'ultimo JSON di stato esteso per i nuovi sottoscrittori.",
        "retainEvents": "Conserva gli eventi"
      },
      "commands": {
        "title": "Comandi",
        "enable": "Abilita il topic dei comandi",
        "enableHelp": "Consente ai payload MQTT di richiedere azioni di inserimento, disinserimento e stato, con la normale convalida del PIN.",
        "commandTopic": "Topic dei comandi",
        "requireCode": "Richiedi il PIN per i comandi",
        "requireCodeHelp": "Consigliato. I PIN non vengono mai registrati né pubblicati.",
        "allowArmWithoutCode": "Consenti l'inserimento senza PIN",
        "allowArmWithoutCodeHelp": "Vale solo quando l'obbligo del PIN è disabilitato.",
        "allowDisarmWithoutCode": "Consenti il disinserimento senza PIN",
        "allowDisarmWithoutCodeHelp": "Fortemente sconsigliato, a meno che il broker e la rete siano del tutto attendibili.",
        "publishResults": "Pubblica i risultati dei comandi",
        "publishResultsHelp": "Pubblica i risultati accettati o negati senza mostrare i valori dei PIN.",
        "commandResultTopic": "Topic dei risultati dei comandi",
        "allowedSources": "Sorgenti consentite",
        "allowedSourcesHelp": "Nomi delle sorgenti separati da virgole. Lascia vuoto per consentire qualsiasi sorgente."
      },
      "sensors": {
        "title": "Sensori MQTT",
        "enableGeneric": "Abilita il topic generico degli eventi dei sensori",
        "enableGenericHelp": "Accetta eventi JSON normalizzati dei sensori sul topic configurato.",
        "sensorEventTopic": "Topic degli eventi dei sensori",
        "allowUnknown": "Consenti sensori sconosciuti",
        "allowUnknownHelp": "I sensori MQTT sconosciuti possono registrare attività solo se questa opzione o la promozione automatica è abilitata.",
        "autoPromote": "Promuovi automaticamente i sensori sconosciuti",
        "autoPromoteHelp": "Crea record in Gestione sensori per i nuovi ID di sensori MQTT.",
        "ignoreRetained": "Ignora gli eventi dei sensori conservati",
        "ignoreRetainedHelp": "Consigliato. I messaggi conservati dei sensori MQTT di norma non dovrebbero far scattare allarmi.",
        "enableBindings": "Abilita i collegamenti dei sensori MQTT",
        "enableBindingsHelp": "Si sottoscrive ai collegamenti dei topic di stato MQTT di Gestione sensori per i sensori gestiti."
      },
      "discovery": {
        "title": "Rilevamento / Avanzate",
        "enable": "Abilita il rilevamento MQTT",
        "enableHelp": "Pubblica configurazioni di rilevamento MQTT facoltative per utilizzatori esterni o istanze secondarie di Home Assistant.",
        "prefix": "Prefisso di rilevamento",
        "publishAlarmPanel": "Pubblica il rilevamento del pannello di allarme",
        "publishBinarySensors": "Pubblica il rilevamento binario dei sensori noti",
        "managedSensorSources": "Sorgenti dei sensori gestiti",
        "managedSensorSourcesHelp": "Il rilevamento MQTT espone i sensori gestiti da RUBISE Home Alarm, compresi quelli RF Bridge, MQTT, ESPHome, collegati a entità HA e aggiunti manualmente.",
        "sourceMqtt": "Sensori MQTT",
        "sourceRfBridge": "Sensori RF Bridge",
        "sourceEsphome": "Sensori ESPHome",
        "sourceHaEntity": "Sensori collegati a entità HA",
        "sourceManual": "Sensori personalizzati / manuali",
        "warning": "Il rilevamento MQTT è pensato per utilizzatori MQTT esterni o istanze secondarie di Home Assistant. Se abilitato nella stessa istanza di Home Assistant, può creare entità duplicate.",
        "publishSensorActivity": "Pubblica i topic di stato per singolo sensore",
        "publishSensorActivityHelp": "Necessario perché i sensori binari del rilevamento MQTT ricevano gli aggiornamenti di stato ON/OFF.",
        "retainDiscovery": "Conserva le configurazioni di rilevamento",
        "retainDiscoveryHelp": "Consigliato, così gli utilizzatori esterni mantengono la configurazione di rilevamento dopo le riconnessioni.",
        "alarmPanelUnavailable": "Il rilevamento dell'allarme non è disponibile finché la gestione dei comandi richiede ancora un comportamento sicuro basato sul PIN. Diventa sicuro solo quando i comandi MQTT sono abilitati e sia l'inserimento sia il disinserimento sono consentiti esplicitamente senza PIN.",
        "statusWarning": "Avviso sul rilevamento: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Il rilevamento del pannello di allarme è stato saltato ({{value}}).",
          "binary_sensor_state_topics_disabled": "Il rilevamento dei sensori è attivo ma i topic di stato per singolo sensore sono disattivati, quindi i sensori rilevati non verranno aggiornati.",
          "skipped_rf_bridge_duplicates": "Sensori RF Bridge saltati per evitare entità duplicate: {{value}}.",
          "stale_discovery_clear_failed": "Impossibile cancellare le vecchie configurazioni di rilevamento.",
          "discovery_publish_failed": "Configurazioni di rilevamento la cui pubblicazione non è riuscita: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Pubblicazione di prova",
        "reload": "Ricarica il bridge MQTT",
        "publishDiscovery": "Pubblica subito il rilevamento",
        "clearDiscovery": "Cancella le configurazioni di rilevamento"
      },
      "warnings": {
        "security": "I comandi MQTT possono controllare l'allarme. Abilita i topic dei comandi solo su un broker e una rete attendibili.",
        "commands": "I comandi di disinserimento dovrebbero richiedere un PIN. Non pubblicare mai messaggi di comando conservati.",
        "retainedEvents": "Gli eventi conservati possono confondere i sottoscrittori. Lascia disattivato, a meno che tu non ne abbia davvero bisogno."
      },
      "status": {
        "available": "disponibile",
        "unavailable": "MQTT non disponibile",
        "disabled": "disabilitato",
        "subscriptions": "{{count}} sottoscrizioni attive",
        "subscriptions_one": "{{count}} sottoscrizione attiva",
        "lastError": "Ultimo errore: {{error}}"
      },
      "errors": {
        "reloadFailed": "Ricaricamento del bridge MQTT non riuscito.",
        "testPublishFailed": "Pubblicazione di prova MQTT non riuscita.",
        "discoveryPublishFailed": "Pubblicazione del rilevamento MQTT non riuscita.",
        "discoveryClearFailed": "Cancellazione del rilevamento MQTT non riuscita."
      },
      "tagReaders": {
        "help": "I lettori di tag MQTT accettano le scansioni dai topic MQTT configurati. Un lettore identifica prima un utente; qualsiasi azione sull'allarme passa comunque dalla normale procedura di RUBISE.",
        "safety": "I lettori sconosciuti e le credenziali sconosciute vengono ignorati. I messaggi di scansione MQTT conservati vengono rifiutati e non contano come tentativi di PIN falliti.",
        "saved": "Lettore di tag MQTT salvato.",
        "deleted": "Lettore di tag MQTT eliminato.",
        "saveFailed": "Impossibile salvare il lettore di tag MQTT.",
        "deleteFailed": "Impossibile eliminare il lettore di tag MQTT.",
        "noTopic": "Nessun topic configurato",
        "lastScan": "Ultima scansione: {{time}}",
        "name": "Nome del lettore",
        "topic": "Topic MQTT",
        "payloadFormat": "Formato del payload",
        "payloadFormats": {
          "plain": "Testo semplice",
          "json": "JSON"
        },
        "jsonPath": "Percorso JSON",
        "format": "Formato della credenziale",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "UID esterno"
        },
        "normalization": {
          "label": "Normalizzazione dell'UID",
          "raw": "Grezzo",
          "upperHex": "Esadecimale maiuscolo",
          "lower": "Testo minuscolo",
          "stripSeparators": "Rimuovi i separatori",
          "help": "Normalizza i valori delle credenziali scansionate prima di confrontarli con gli alias noti."
        },
        "operationMode": "Modalità del lettore",
        "modes": {
          "authenticatePending": "Autentica l'azione in sospeso",
          "identityOnly": "Solo identificazione",
          "directAction": "Azione diretta"
        },
        "authenticationPolicy": "Criterio di autenticazione",
        "authPolicies": {
          "tagOnly": "Solo tag",
          "tagThenPin": "Tag e poi PIN"
        },
        "directAction": "Azione diretta",
        "directActions": {
          "none": "Nessuna azione diretta",
          "armHome": "Inserisci (casa)",
          "armAway": "Inserisci (fuori casa)",
          "armNight": "Inserisci (notte)",
          "disarm": "Disinserisci"
        },
        "cooldown": "Pausa tra le scansioni (secondi)",
        "empty": "Nessun lettore di tag MQTT configurato.",
        "add": "Aggiungi lettore di tag MQTT",
        "subscriptionCount": "{{count}} sottoscrizioni di lettori di tag",
        "subscriptionCount_one": "{{count}} sottoscrizione di lettore di tag",
        "defaultName": "Lettore di tag MQTT",
        "readerIdentity": "Identità del lettore",
        "scanFormat": "Formato della scansione in ingresso",
        "authenticationBehavior": "Comportamento di autenticazione",
        "safetyTiming": "Sicurezza e tempi",
        "nameHelp": "Nome descrittivo mostrato in RUBISE Home Alarm.",
        "topicHelp": "Topic esatto su cui questo lettore pubblica le scansioni dei tag.",
        "payloadFormatHelp": "Scegli se il lettore invia la credenziale come testo semplice o dentro un payload JSON. Con il testo semplice l'intero payload è il valore della credenziale.",
        "jsonPathHelp": "Il campo JSON che contiene il tag o l'UID scansionato.",
        "formatHelp": "Come RUBISE deve interpretare il valore della credenziale proveniente da questo lettore.",
        "pendingActionHelp": "Una scansione riuscita autorizza per 30 secondi una sola azione consentita della Smart Alarm Card. I pannelli gestiti possono anche mostrare prima un'azione e poi richiedere la scansione.",
        "identityOnlyHelp": "Le scansioni identificano una credenziale nota ma non cambiano lo stato dell'allarme.",
        "directActionHelp": "Le scansioni possono richiedere l'azione selezionata tramite la normale procedura dell'allarme.",
        "authenticationPolicyHelp": "Scegli se il solo tag basta o se questo lettore richiede anche un PIN.",
        "modeReview": "In precedenza questo lettore era stato impostato qui su «{{chosen}}», ma funziona ancora come «{{current}}». Quale vuole usare?",
        "useMode": "Usa: {{mode}}",
        "trustLimit": "L'affidabilità del lettore è troppo bassa per questa modalità. Le scansioni vengono rifiutate o identificano solo la persona.",
        "directActionSelectHelp": "Azione da richiedere quando questo lettore è in modalità Azione diretta.",
        "cooldownHelp": "Ignora per questo tempo le scansioni ripetute della stessa credenziale da questo lettore.",
        "trust": {
          "trusted": "Attendibile",
          "untrusted": "Non attendibile",
          "enrollmentOnly": "Solo registrazione"
        },
        "deleteReader": "Elimina lettore"
      },
      "diagnostics": {
        "title": "Diagnostica MQTT",
        "description": "Controlla lo stato del bridge, le sottoscrizioni, i byte dei payload ricevuti, le decisioni sui collegamenti e la pipeline dei sensori senza cambiare lo stato dell'allarme.",
        "bridgeHealth": "Stato del bridge",
        "bridge": "Bridge MQTT",
        "bridgeEnabled": "Bridge abilitato",
        "haMqtt": "MQTT di Home Assistant",
        "subscriptions": "Tutte le sottoscrizioni",
        "bindingSubscriptions": "Topic dei collegamenti dei sensori",
        "tagSubscriptions": "Topic dei lettori di tag",
        "commandSubscription": "Sottoscrizione dei comandi",
        "lastMessage": "Ultimo messaggio MQTT",
        "activeBindings": "Collegamenti dei sensori MQTT",
        "topic": "Topic",
        "expectedActive": "Attivo/aperto atteso",
        "expectedInactive": "Inattivo/chiuso atteso",
        "lastResult": "Ultimo risultato",
        "inspect": "Ispeziona",
        "listenNext": "Ascolta nelle vicinanze",
        "testPayload": "Payload di prova",
        "openSensor": "Apri Sensori",
        "noBindings": "Nessun collegamento di stato MQTT configurato.",
        "liveInspector": "Ispettore dei messaggi in tempo reale",
        "listening": "In ascolto",
        "notListening": "Non in ascolto",
        "scope": "Ambito di ascolto",
        "scopeConfigured": "Traffico dei collegamenti configurati",
        "scopeBinding": "Collegamento selezionato e topic vicini",
        "scopeAllRubise": "Tutto il traffico del topic di base di RUBISE",
        "binding": "Collegamento del sensore",
        "duration": "Durata",
        "startListening": "Avvia l'ascolto",
        "stopListening": "Interrompi l'ascolto",
        "clear": "Cancella la diagnostica",
        "listeningUntil": "L'ascolto temporaneo termina alle {{time}}.",
        "noEvents": "In questo buffer di diagnostica non è stato osservato alcun messaggio MQTT.",
        "dryRun": "Prova a vuoto",
        "simulateRetained": "Valuta come messaggio conservato",
        "evaluate": "Valuta",
        "wouldAccept": "Questo payload verrebbe accettato.",
        "wouldReject": "Questo payload verrebbe rifiutato.",
        "noPublishNoAlarm": "Questa prova non pubblica su MQTT, non aggiorna il sensore e non influisce sull'allarme.",
        "rawPayload": "Payload grezzo",
        "escapedPayload": "Payload con escape",
        "hexPreview": "Byte esadecimali",
        "payloadLength": "Lunghezza del payload",
        "normalizedPayload": "Payload normalizzato",
        "expectedValues": "Valori attesi",
        "mappingResult": "Risultato della mappatura",
        "generatedCommands": "Comandi di prova pronti da copiare",
        "windowsCmd": "Prompt dei comandi di Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Il prompt dei comandi di Windows non rimuove gli apici singoli. Usa -m OPEN, non -m 'OPEN', altrimenti gli apostrofi diventano parte del payload MQTT.",
        "retained": "conservato",
        "notRetained": "non conservato",
        "bindingMatched": "Collegamento {{id}} corrispondente",
        "noBindingMatched": "Nessun collegamento corrisponde a questo topic",
        "closestTopic": "Topic configurato più vicino: {{topic}}",
        "sensitivePayloadHidden": "Payload sensibile nascosto",
        "loadFailed": "Impossibile caricare la diagnostica MQTT.",
        "listenFailed": "Impossibile avviare l'ascoltatore della diagnostica MQTT.",
        "stopFailed": "Impossibile interrompere l'ascoltatore della diagnostica MQTT.",
        "evaluateFailed": "Impossibile valutare questo payload MQTT.",
        "clearFailed": "Impossibile cancellare la diagnostica MQTT.",
        "health": {
          "healthy": "In buono stato",
          "never_received": "In attesa del primo messaggio",
          "repeated_unmapped_payloads": "Payload non mappati",
          "subscription_missing": "Non sottoscritto",
          "binding_conflict": "Conflitto di topic",
          "sensor_disabled": "Sensore disabilitato",
          "binding_disabled": "Collegamento disabilitato"
        },
        "results": {
          "observed": "Osservato",
          "accepted": "Accettato",
          "rejected": "Rifiutato",
          "passed": "Superato",
          "failed": "Non riuscito",
          "changed": "Cambiato",
          "unchanged": "Invariato",
          "submitted": "Inviato",
          "presentation_only": "Solo presentazione",
          "not_reached": "Non raggiunto",
          "not_run_dry_test": "Non eseguito nella prova a vuoto",
          "absent": "Assente",
          "ignored": "Ignorato"
        },
        "reasons": {
          "invalid_payload": "Impossibile decodificare o analizzare il payload.",
          "payload_not_mapped": "Il valore normalizzato non corrisponde a nessuno dei valori configurati per questo collegamento.",
          "sensor_id_mismatch": "L'ID del sensore sul topic condiviso appartiene a un altro collegamento.",
          "retained_message_ignored": "La politica di sicurezza sui messaggi conservati ha rifiutato questo messaggio.",
          "topic_not_matched": "Il topic non corrisponde esattamente a un collegamento configurato.",
          "internal_error": "La pipeline di elaborazione dei sensori ha fallito in modo sicuro.",
          "duplicate_state": "Il sensore ha ripetuto lo stato già segnalato.",
          "auto_clear": "Il sensore è tornato a riposo dopo il ritardo di ripristino.",
          "retrigger_suppressed": "Ripetizione dello stesso evento entro la finestra di ripetizione.",
          "retained_state_only": "Un messaggio conservato ha impostato lo stato attuale senza far scattare nulla.",
          "state_field_absent": "Il messaggio non ha un campo di stato (ad esempio un aggiornamento della sola batteria), quindi lo stato del sensore non cambia."
        },
        "stages": {
          "message_received": "Messaggio ricevuto",
          "binding_match": "Topic corrispondente al collegamento",
          "binding_enabled": "Collegamento abilitato",
          "payload_decode": "Decodifica UTF-8",
          "retained_policy": "Politica sui messaggi conservati",
          "payload_parse": "Analisi del payload",
          "sensor_id_match": "ID del sensore sul topic condiviso",
          "normalization": "Normalizzazione",
          "payload_mapping": "Mappatura del payload",
          "activity_coalescing": "Accorpamento della cronologia attività",
          "sensor_pipeline": "Pipeline canonica dei sensori",
          "state_field": "Campo di stato",
          "payload_size": "Dimensione del payload"
        },
        "pipelineResult": "Pipeline dei sensori",
        "submittedToPipeline": "Inviato alla normale pipeline dei sensori dell'allarme",
        "notSubmittedToPipeline": "Non inviato",
        "overviewHelp": "Controlla le sottoscrizioni dei collegamenti dei sensori, gli ultimi risultati di mappatura e la diagnostica sicura dei payload.",
        "openDiagnostics": "Apri la diagnostica",
        "identicalRepeated": "{{count}} messaggi rifiutati identici osservati; mostrati come un solo record di diagnostica limitato.",
        "identicalRepeated_one": "{{count}} messaggio rifiutato identico osservato; mostrato come un solo record di diagnostica limitato.",
        "qos": "QoS",
        "scopeTopic": "Un solo topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Gestione MQTT",
      "subtitle": "Configura il bridge MQTT facoltativo per la pubblicazione dello stato, i comandi sicuri, la ricezione degli eventi dei sensori, le associazioni per singolo sensore e il rilevamento.",
      "sections": {
        "overview": "Riepilogo",
        "publishing": "Pubblicazione",
        "commands": "Comandi",
        "sensors": "Sensori",
        "discovery": "Rilevamento",
        "advanced": "Avanzate",
        "tagReaders": "Lettori di tag",
        "help": "Guida",
        "diagnostics": "Diagnostica"
      },
      "fields": {
        "securityEvents": "Pubblica gli eventi di sicurezza",
        "integrationEvents": "Pubblica gli eventi dell'integrazione",
        "schema": "Schema MQTT",
        "topicSummary": "Riepilogo dei topic",
        "commandExample": "Esempio di comando",
        "sensorEventExample": "Esempio di evento di un sensore"
      },
      "warnings": {
        "mqttUnavailable": "Per rendere disponibile MQTT, configura l'integrazione MQTT di Home Assistant con un broker, poi usa qui Ricarica il bridge MQTT.",
        "commandTopicEnabled": "I comandi MQTT possono controllare l'allarme. Usali solo con un broker e una rete attendibili.",
        "commandsWithoutPin": "I comandi senza PIN sono meno sicuri. Richiedi il PIN a meno che l'origine sia del tutto attendibile.",
        "disarmWithoutPin": "Il disinserimento senza PIN non è sicuro, a meno che broker e rete siano strettamente attendibili.",
        "genericSensorEvents": "Gli eventi generici dei sensori MQTT entrano nella normale procedura dei sensori dell'allarme.",
        "unknownSensors": "I sensori MQTT sconosciuti sono ammessi. Controlla con attenzione i nomi e gli ID delle origini.",
        "autoPromoteSensors": "La promozione automatica può creare sensori gestiti da nuovi ID MQTT.",
        "retainEvents": "I messaggi di evento conservati possono confondere i sottoscrittori e di norma dovrebbero restare disattivati.",
        "discoveryEnabled": "Il rilevamento MQTT è una funzione avanzata e può creare entità duplicate in questa istanza di Home Assistant."
      },
      "actions": {
        "openMqttManager": "Apri Gestione MQTT",
        "openSensors": "Configura le associazioni dei sensori in Sensori"
      },
      "status": {
        "bridge": "Bridge MQTT",
        "baseTopic": "Topic base",
        "stateTopic": "Topic di stato",
        "commandTopic": "Topic dei comandi",
        "genericSensorTopic": "Topic generico dei sensori",
        "sensorBindings": "Associazioni dei sensori",
        "discovery": "Rilevamento",
        "reloaded": "Ricaricamento del bridge MQTT richiesto.",
        "testPublished": "Pubblicazione di prova MQTT richiesta.",
        "discoveryPublished": "Pubblicazione del rilevamento MQTT richiesta.",
        "discoveryCleared": "Cancellazione del rilevamento MQTT richiesta."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm non ripubblica mai i valori dei PIN. I payload dei comandi vengono convalidati dalla logica dell'allarme esistente.",
          "title": "Comandi e risultati dei comandi",
          "description": "Sottoscrivi prima il topic dei risultati, poi pubblica una richiesta. I comandi supportati sono PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS e DISARM.",
          "choose": "Esempio di comando",
          "code": "PIN utente RUBISE, mantenuto come stringa tra virgolette per conservare gli zeri iniziali. PING e STATUS non lo richiedono.",
          "requestId": "Valore di correlazione generato dal client e copiato nel risultato del comando.",
          "source": "Nome stabile del client usato nel contesto di controllo e nel filtro facoltativo Sorgenti consentite.",
          "resultsTitle": "Gestione dei risultati",
          "results": "accepted indica se RUBISE ha applicato la richiesta. Un risultato rifiutato include un motivo sicuro e lo stato attuale del blocco.",
          "enabled": "La sottoscrizione ai comandi è attualmente attiva.",
          "disabled": "La sottoscrizione ai comandi è attualmente disattivata. Attivala in Comandi prima di provare.",
          "denials": "Tra i motivi di rifiuto più comuni ci sono invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed e retained_message_ignored."
        },
        "sensors": "sensor_event generico accetta JSON normalizzato. Le associazioni MQTT per singolo sensore si configurano su ogni sensore gestito nella scheda Sensori.",
        "advanced": "Questi valori sono mostrati per i client MQTT e per la diagnostica. I valori dei dati, le chiavi delle modalità, i nomi degli eventi e i nomi dei topic restano tecnici.",
        "securityEvents": "Pubblica gli eventi del ciclo di vita di allarme e sicurezza, come blocco, SOS e rifiuto dei comandi, quando disponibili.",
        "integrationEvents": "Pubblica gli eventi selezionati del bridge o dell'integrazione, come l'attività di RF Bridge o ESPHome, se attivato.",
        "intro": "Scopri come collegare i client MQTT al broker usato da Home Assistant, capire i topic di RUBISE e creare comandi, eventi dei sensori, associazioni e scansioni di tag sicuri.",
        "platform": "Formato di esempio",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Payload o topic grezzo"
        },
        "bridgeAvailable": "MQTT disponibile · {{count}} sottoscrizioni attive",
        "bridgeAvailable_one": "MQTT disponibile · {{count}} sottoscrizione attiva",
        "bridgeUnavailable": "MQTT non è disponibile o è disconnesso",
        "copy": "Copia",
        "copied": "Copiato",
        "copyLabel": "Copia {{label}}",
        "copySuccess": "Esempio MQTT copiato.",
        "copyFailed": "Il browser non è riuscito a copiare questo esempio MQTT.",
        "broker": {
          "title": "Configurazione del broker e della connessione",
          "description": "Un broker MQTT è il server di messaggi condiviso da Home Assistant, RUBISE e dai client MQTT. RUBISE usa l'integrazione MQTT di Home Assistant: non si connette direttamente al broker e non memorizza le credenziali del broker.",
          "whereTitle": "Dove viene eseguito il broker",
          "whereBody": "Usa il componente aggiuntivo Mosquitto Broker su Home Assistant OS, un altro computer attendibile della rete locale oppure un altro broker già configurato per Home Assistant.",
          "addressTitle": "Quale indirizzo usare",
          "addressBody": "127.0.0.1 indica il computer su cui gira mosquitto_pub. Da un altro computer usa il nome host o l'indirizzo IP LAN del computer del broker.",
          "integrationTitle": "Connessione a Home Assistant",
          "integrationBody": "Configura Impostazioni → Dispositivi e servizi → MQTT con host, porta, autenticazione e impostazioni TLS del broker. Gestione MQTT diventa disponibile dopo che Home Assistant si è connesso.",
          "securityTitle": "Porte e sicurezza",
          "securityBody": "La porta 1883 di solito indica MQTT non cifrato e la 8883 MQTT su TLS, ma usa i valori configurati sul tuo broker. Tieni i topic dei comandi su una rete attendibile.",
          "stepInstall": "Installa o individua il broker MQTT e crea le credenziali seguendo la documentazione del broker.",
          "stepIntegration": "Collega l'integrazione MQTT di Home Assistant a quel broker e verifica che sia disponibile.",
          "stepEnable": "Attiva il bridge MQTT di RUBISE, poi attiva solo le funzioni in ingresso che intendi usare.",
          "stepSubscribe": "Sottoscrivi un topic di stato o di risultato prima di pubblicare una richiesta di prova.",
          "authNote": "I client autenticati potrebbero richiedere -u <USERNAME> e l'opzione del client per la password in modo sicuro. Aggiungi opzioni TLS come --cafile solo se il broker lo richiede. RUBISE non memorizza mai questi argomenti del client."
        },
        "topics": {
          "title": "Topic e direzione dei messaggi",
          "description": "Un topic è il canale con nome usato da chi pubblica e da chi sottoscrive. Questi valori seguono la configurazione RUBISE attuale.",
          "purpose": "Scopo",
          "topic": "Topic attuale",
          "direction": "Direzione",
          "behavior": "Comportamento",
          "availability": "Disponibilità",
          "availabilityDescription": "Stato online/offline del bridge, conservato.",
          "state": "Stato semplice",
          "stateDescription": "Stato dell'allarme leggibile dalle macchine, conservato.",
          "status": "Stato completo",
          "statusDescription": "Stato JSON conservato per dashboard e pannelli.",
          "events": "Flusso di eventi",
          "eventsDescription": "Eventi di allarme, sicurezza, integrazione e, facoltativamente, dei sensori, non conservati.",
          "commands": "Comandi",
          "commandsDescription": "Richieste non conservate ricevute e convalidate da RUBISE.",
          "commandResults": "Risultati dei comandi",
          "commandResultsDescription": "Risultato accettato o rifiutato, non conservato, correlato tramite request_id.",
          "sensorEvents": "Eventi generici dei sensori",
          "sensorEventsDescription": "JSON normalizzato dei sensori ricevuto da RUBISE, non conservato.",
          "retainWarning": "Conserva disponibilità, stato e stato completo quando serve un'istantanea aggiornata. Non conservare mai comandi, eventi generici dei sensori o scansioni di tag."
        },
        "direction": {
          "inbound": "Client → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Eventi generici dei sensori",
          "description": "Usa sensor_event quando chi pubblica può inviare un oggetto sensore normalizzato completo con ID, tipo, evento e stato.",
          "enabled": "La ricezione generica degli eventi dei sensori è attualmente attiva.",
          "disabled": "La ricezione generica degli eventi dei sensori è attualmente disattivata. Attivala in Sensori prima di provare.",
          "distinction": "Gli eventi generici dei sensori descrivono già un evento RUBISE normalizzato. Le associazioni per singolo sensore invece traducono il semplice payload di stato esistente di un dispositivo in quella forma normalizzata."
        },
        "bindings": {
          "title": "Associazioni MQTT per singolo sensore",
          "description": "Le associazioni di stato MQTT si configurano sui sensori gestiti nella scheda Sensori. Sottoscrivono il topic di un dispositivo esistente e traducono il suo stato in testo o JSON in un evento sensore RUBISE.",
          "openSensors": "Apri Sensori",
          "stepNew": "Per un nuovo sensore MQTT, apri Sensori → Sensori MQTT → Aggiungi sensore MQTT.",
          "stepExisting": "Per un sensore gestito esistente, modificalo e aggiungi un'associazione al topic di stato MQTT.",
          "stepConfigure": "Imposta il topic esatto, il formato del payload, la QoS, i valori accettati, i percorsi JSON e la politica sui messaggi conservati.",
          "stepReload": "Salva il sensore e ricarica il bridge MQTT quando una sottoscrizione modificata non è ancora attiva.",
          "choose": "Associazione configurata",
          "topic": "Topic esatto",
          "format": "Formato e QoS",
          "acceptedActive": "Valori di aperto / attivo",
          "acceptedInactive": "Valori di chiuso / inattivo",
          "paths": "Percorsi JSON: stato={{state}}, ID sensore={{id}}, ID richiesto={{match}}. Sono semplici percorsi con punti, non JSONPath completo.",
          "mapping": "Gli elenchi di payload di testo sono esatti e distinguono maiuscole e minuscole. I sensori di contatto associano i valori aperto/chiuso agli stati di contatto; i sensori di movimento e gli altri associano i valori attivo/inattivo configurati in base al tipo di sensore gestito.",
          "observability": "I payload delle associazioni rifiutati non attivano mai l'allarme. I motivi sicuri vengono registrati e MQTT_SENSOR_EVENT_REJECTED viene emesso nel flusso di eventi quando la pubblicazione degli eventi è disponibile; PIN e segreti delle credenziali non sono inclusi.",
          "noBindings": "Non è configurata nessuna associazione di stato MQTT. Usa Apri Sensori per crearne una, poi torna qui per esempi su misura.",
          "bridgeDisabled": "Il bridge MQTT è disattivato.",
          "globalDisabled": "Le associazioni globali dei sensori MQTT sono disattivate.",
          "sensorDisabled": "Il sensore gestito è disattivato.",
          "bindingDisabled": "Questa associazione è disattivata.",
          "topicMissing": "Questa associazione non ha un topic.",
          "wildcardTopic": "I topic con caratteri jolly non sono consentiti per le associazioni dei sensori.",
          "reservedTopic": "Questo topic è in conflitto con un topic riservato di RUBISE.",
          "ready": "Questa associazione è idonea alla sottoscrizione.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Lettori di tag MQTT",
          "description": "Un lettore di tag sottoscrive un unico topic esatto e presenta una credenziale al sistema di identità unificato. Non coincide con il topic dei comandi dell'allarme.",
          "choose": "Lettore configurato",
          "topic": "Topic di scansione esatto",
          "payload": "Formato del payload e percorso JSON",
          "mode": "Modalità del lettore",
          "policy": "Autenticazione e normalizzazione",
          "noReaders": "Non è configurato nessun lettore di tag MQTT. Aggiungine uno in Lettori di tag per generare un esempio su misura.",
          "safety": "Le credenziali sconosciute per impostazione predefinita non fanno nulla. Le scansioni conservate vengono rifiutate, gli ID evento ripetuti e le pause tra le esecuzioni evitano i duplicati, e qualsiasi azione sull'allarme passa comunque dalla normale procedura di autorizzazione."
        },
        "examples": {
          "subscribeStatus": "Sottoscrivi lo stato completo",
          "subscribeResults": "Sottoscrivi i risultati dei comandi",
          "publishCommand": "Pubblica il comando selezionato",
          "publishSensorEvent": "Pubblica un evento generico di un sensore",
          "publishBindingActive": "Pubblica lo stato di associazione aperto o attivo",
          "publishBindingInactive": "Pubblica lo stato di associazione chiuso o inattivo",
          "publishTagScan": "Pubblica una scansione del lettore di tag"
        },
        "rejections": {
          "reason": "Motivo",
          "meaning": "Significato",
          "action": "Cosa controllare",
          "effect": "Effetto sull'allarme",
          "invalidPayload": "Analisi del JSON o del payload non riuscita.",
          "notMapped": "Lo stato osservato non corrispondeva a nessuno degli elenchi di payload configurati.",
          "idMismatch": "Un messaggio JSON su topic condiviso appartiene a un ID sensore diverso.",
          "retained": "Il broker ha contrassegnato il messaggio come conservato e la politica di sicurezza lo ha rifiutato.",
          "internal": "La procedura dei sensori normalizzati non era disponibile oppure l'elaborazione non è riuscita.",
          "noSubscription": "Nessuna sottoscrizione",
          "noSubscriptionMeaning": "RUBISE non ha mai ricevuto il messaggio perché il bridge, l'associazione globale, il sensore, l'associazione o il topic non è attivo.",
          "checkJson": "Convalida il JSON e i percorsi con punti configurati.",
          "checkLists": "Controlla che ortografia e maiuscole/minuscole corrispondano esattamente ai valori accettati.",
          "checkId": "Controlla json_sensor_id_path e match_sensor_id.",
          "publishWithoutRetain": "Pubblica senza il flag retain.",
          "checkLogs": "Controlla i log sicuri di Home Assistant e la disponibilità del bridge.",
          "reload": "Attiva tutti i filtri, usa un topic esatto non riservato e ricarica il bridge.",
          "noTrigger": "Rifiutato; nessuna attivazione dell'allarme.",
          "intentionalIgnore": "Ignorato per questa associazione.",
          "notReceived": "Nessun evento raggiunge la procedura dei sensori."
        },
        "troubleshooting": {
          "title": "Risoluzione dei problemi e sicurezza",
          "unavailable": "MQTT non disponibile significa che Home Assistant non è connesso a un broker oppure che l'integrazione MQTT non è caricata.",
          "noResult": "Se i comandi non producono nessun risultato, sottoscrivi prima, verifica i topic attuali esatti, attiva i risultati dei comandi e controlla che la sorgente sia consentita.",
          "invalidPayload": "In produzione usa JSON reale. Chi usa PowerShell dovrebbe preferire ConvertTo-Json per evitare che le virgolette vengano rimosse.",
          "retained": "Rimuovi dal broker i messaggi conservati di comandi, sensori o scansioni prima di riconnettere i client.",
          "reload": "Ricarica il bridge MQTT dopo aver cambiato topic, associazioni, lettori o impostazioni di rilevamento se le sottoscrizioni non si aggiornano.",
          "privacy": "RUBISE non include valori dei PIN, credenziali grezze o password del broker nei risultati pubblicati né nella diagnostica normale."
        }
      },
      "errors": {
        "actionFailed": "Azione MQTT non riuscita."
      },
      "modern": {
        "editReader": "Modifica lettore",
        "attention": "Richiede attenzione",
        "bridgeHealth": "Stato del bridge",
        "section": "Sezione Gestione MQTT",
        "subscriptions": "Sottoscrizioni",
        "inbound": "Funzioni in ingresso",
        "security": "Livello di sicurezza",
        "outbound": "Pubblicazione in uscita",
        "summary": "Riepilogo operativo MQTT",
        "collapseReader": "Comprimi le impostazioni del lettore",
        "outboundHelp": "Canali di stato e di eventi pubblicati da RUBISE.",
        "noAttention": "Nessun avviso di configurazione MQTT richiede attenzione.",
        "attentionHelp": "Impostazioni o condizioni di esecuzione da controllare.",
        "securityHelp": "Protezioni ad alto impatto e comportamento facoltativo del rilevamento.",
        "schemaHelp": "Schema MQTT di RUBISE attuale e registro dei topic configurato.",
        "bridgeHealthHelp": "Disponibilità di MQTT in Home Assistant e riepilogo della connessione RUBISE attuale.",
        "advancedDescription": "Esamina lo schema attivo, il registro dei topic e esempi di payload sicuri.",
        "tagReadersDescription": "Gestisci i lettori di credenziali MQTT attendibili senza esporre i valori delle credenziali.",
        "sensorsDescription": "Ricevi eventi dei sensori normalizzati e gestisci le associazioni di stato MQTT per singolo sensore.",
        "inboundHelp": "Comandi, eventi dei sensori, associazioni e lettori di credenziali accettati da RUBISE.",
        "discoveryDescription": "Pubblica le entità facoltative del rilevamento MQTT di Home Assistant e scegli le origini dei sensori gestiti idonee.",
        "publishingDescription": "Scegli quali flussi di stato e di eventi di RUBISE vengono pubblicati e come gestire lo stato conservato.",
        "overviewDescription": "Controlla a colpo d'occhio lo stato del bridge, la pubblicazione in uscita, i controlli in ingresso e le impostazioni di sicurezza.",
        "commandsDescription": "Controlla l'allarme tramite un topic di comando MQTT attendibile, usando la procedura di autorizzazione esistente."
      },
      "sensorsTab": {
        "add": "Aggiungi sensore MQTT",
        "turnOn": "Attiva",
        "listTitle": "Sensori MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silenzioso",
        "tamper": "Manomissione",
        "healthSensors": "Sensori MQTT",
        "listen": "Ascolta",
        "lowBatteryCount": "Batteria scarica",
        "healthTitle": "Stato dei sensori",
        "state": "Stato: {{value}}",
        "edit": "Modifica in Sensori",
        "battery": "Batteria {{value}}%",
        "batteryLow": "Batteria scarica {{value}}%",
        "open": "Apri i sensori MQTT",
        "lastMessage": "Ultimo messaggio: {{value}}",
        "importZigbee2mqtt": "Importa da Zigbee2MQTT",
        "genericTitle": "Avanzate: topic condiviso degli eventi dei sensori",
        "empty": "Ancora nessun sensore MQTT. Usa Aggiungi sensore MQTT.",
        "healthHelp": "Stato online, batteria e silenzio dei sensori MQTT.",
        "inputOff": "L'ingresso dei sensori MQTT è disattivato, quindi i sensori MQTT vengono ignorati.",
        "summary": "Sensori: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Richiedono attenzione: {{attention}}",
        "description": "Sensori che riportano tramite MQTT, con il loro stato. Aggiungi i sensori qui o in Sensori."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Inserisci (fuori casa)",
          "arm_home": "Inserisci (casa)",
          "arm_night": "Inserisci (notte)",
          "arm_vacation": "Inserisci (vacanza)",
          "arm_custom_bypass": "Inserisci con bypass personalizzato",
          "disarm": "Disinserisci"
        },
        "compatible": "Compatibile",
        "title": "Formato dei comandi",
        "strict": "Rigoroso (RUBISE)",
        "shellExample": "Prova da riga di comando",
        "haExample": "Pannello allarme MQTT di Home Assistant",
        "stateNames": "Nomi degli stati nel topic di stato",
        "help": "Scegli cosa accetta il topic dei comandi.",
        "payloadNames": "Nomi dei comandi (lascia vuoto per i nomi standard)",
        "disarmNeedsCode": "In modalità compatibile il disinserimento richiede sempre un codice.",
        "stateNamesHelp": "Lascia vuoto per pubblicare i nomi di stato di Home Assistant (armed_away, disarmed…). Imposta un nome solo se il tuo tastierino ne aspetta un altro.",
        "strictHelp": "Ogni inserimento o disinserimento deve includere un ID richiesta e una scadenza. I messaggi ripetuti o in ritardo vengono rifiutati. Usalo per le tue automazioni e per i dispositivi RUBISE.",
        "compatibleHelp": "Accetta ciò che inviano i tastierini MQTT standard per allarmi: ARM_AWAY o DISARM semplici, oppure JSON con comando e codice. Usalo per il pannello allarme MQTT di Home Assistant, i tastierini in stile Alarmo e i tablet a parete.",
        "compatibleRisk": "Chiunque possa pubblicare su questo topic può provare a inviare comandi. In questa modalità il disinserimento richiede sempre un codice e i codici errati contano per il blocco del PIN. Proteggi il tuo broker con nome utente e password."
      },
      "getStarted": {
        "fix": {
          "zones": "Apri Zone",
          "haMqtt": "Configura MQTT",
          "broker": "Apri le impostazioni MQTT"
        },
        "status": {
          "broker": "Broker disconnesso",
          "haMqtt": "L'integrazione MQTT di Home Assistant non è configurata"
        },
        "steps": {
          "input": "Ingresso dei sensori MQTT attivo",
          "haMqtt": "Integrazione MQTT di Home Assistant",
          "sensors": "Sensori MQTT aggiunti: {{count}}",
          "sensors_one": "Sensori MQTT aggiunti: {{count}}",
          "broker": "Connesso al broker MQTT",
          "zones": "Sensori in una zona: {{count}} su {{total}}",
          "zones_one": "Sensori in una zona: {{count}} su {{total}}"
        },
        "title": "Inizia con i sensori MQTT",
        "help": {
          "input": "Attiva il bridge MQTT e le associazioni per singolo sensore.",
          "sensors": "La configurazione guidata resta in ascolto mentre attivi ogni sensore.",
          "haMqtt": "Aggiungi l'integrazione MQTT in Impostazioni → Dispositivi e servizi.",
          "broker": "Controlla che il broker sia in esecuzione e che l'integrazione MQTT possa accedere.",
          "zones": "Un sensore senza zona conta in ogni modalità di inserimento, senza tempo per disinserire."
        },
        "description": "Pochi passaggi per passare da nessun MQTT a sensori che proteggono la tua casa."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge interno",
      "externalRfBridge": "RF Bridge esterno",
      "mqtt": "MQTT",
      "haEntity": "Entità HA",
      "custom": "Personalizzato",
      "unknown": "Sconosciuta",
      "unmanaged": "Non gestita",
      "camera": "Telecamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Disinserito",
        "arming": "Inserimento",
        "arming_home": "Inserimento (casa)",
        "arming_away": "Inserimento (fuori casa)",
        "armed_home": "Inserito (casa)",
        "armed_away": "Inserito (fuori casa)",
        "armed_night": "Inserito (notte)",
        "armed_vacation": "Inserito (vacanza)",
        "armed_custom_bypass": "Inserito (bypass personalizzato)",
        "pending": "Ritardo di ingresso",
        "triggered": "In allarme",
        "unavailable": "Non disponibile",
        "unknown": "Sconosciuto",
        "lockedOut": "Bloccato"
      },
      "actions": {
        "armHome": "Inserisci (casa)",
        "armAway": "Inserisci (fuori casa)",
        "armNight": "Inserisci (notte)",
        "armVacation": "Inserisci (vacanza)",
        "armCustomBypass": "Inserisci (personalizzato)",
        "disarm": "Disinserisci",
        "clear": "Cancella",
        "enter": "Invio",
        "backspace": "Indietro",
        "history": "Cronologia",
        "guidedTest": "Esegui il test guidato dell'allarme"
      },
      "timers": {
        "exit_delay": "Ritardo di uscita",
        "entry_delay": "Ritardo di ingresso",
        "trigger_timeout": "Durata dell'allarme",
        "lockout": "Blocco del PIN"
      },
      "messages": {
        "ready": "Pronto",
        "readyToArm": "Pronto per l'inserimento",
        "sensorsActive": "{{count}} sensori attivi",
        "sensorsActive_one": "{{count}} sensore attivo",
        "noModesEnabled": "Nessuna modalità di inserimento attiva. Configura le modalità in RUBISE Home Alarm.",
        "enterPin": "Inserisci il PIN",
        "pinRequired": "PIN richiesto",
        "wrongPin": "PIN errato",
        "pinLocked": "PIN bloccato",
        "commandAccepted": "Comando accettato",
        "commandUnavailable": "Comando non disponibile",
        "commandNotAllowed": "Comando non consentito",
        "missingCode": "PIN richiesto",
        "invalidPayload": "Dati del comando non validi",
        "triggeredBy": "Fatto scattare da {{sensor}}",
        "recentActivity": "Attività recente",
        "activeSensors": "Sensori attivi",
        "lastAction": "Ultima azione",
        "sourceHealth": "Stato delle origini",
        "configError": "Configura un'entità alarm_control_panel per questa scheda.",
        "eventsUnavailable": "Aggiornamenti in tempo reale non disponibili; potrebbe servire il polling alternativo.",
        "safetyGestureEnabled": "Gesto di sicurezza attivo"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Profilo automatico",
        "updateMode": "Modalità di aggiornamento",
        "pinEntryMode": "Modalità di inserimento del PIN",
        "showRecentSensors": "Mostra i sensori recenti",
        "showActiveSensors": "Mostra i sensori attivi",
        "showZones": "Mostra le zone",
        "showSourceHealth": "Mostra lo stato delle origini",
        "sosEnabled": "Gesto di sicurezza",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Secondi di pressione",
        "activityTimeFormat": {
          "label": "Ora dell'attività",
          "elapsed": "Quanto tempo fa",
          "clock": "Ora esatta",
          "both": "Entrambi"
        },
        "moreViewMode": {
          "label": "Vista dei dettagli",
          "takeover": "Schermata della scheda",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "URL dell'icona personalizzata",
          "description": "URL dell'immagine facoltativo. Se non è disponibile, viene usato l'emblema RUBISE."
        },
        "hiddenAction": {
          "title": "Azione nascosta",
          "enabled": "Attiva l'azione nascosta",
          "description": "Gesto nascosto facoltativo per le azioni di emergenza/SOS senza mostrare un pulsante SOS visibile.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Disattivato",
            "cornerTopLeft": "Tieni premuto l'angolo in alto a sinistra",
            "cornerTopRight": "Tieni premuto l'angolo in alto a destra",
            "cornerBottomLeft": "Tieni premuto l'angolo in basso a sinistra",
            "cornerBottomRight": "Tieni premuto l'angolo in basso a destra",
            "holdDisarm": "Tieni premuto Disinserisci",
            "holdPinButton": "Tieni premuto un tasto del tastierino"
          },
          "holdSeconds": "Durata della pressione",
          "pinButton": "Tasto del tastierino",
          "confirm": "Richiedi conferma",
          "disarmWarning": "Se Disinserisci apre la conferma con PIN, configura come alternativa un gesto con un tasto del tastierino."
        },
        "language": {
          "label": "Lingua",
          "auto": "Auto",
          "description": "Auto segue la lingua del pannello RUBISE, se disponibile, poi la lingua di Home Assistant, con l'inglese come alternativa."
        }
      },
      "pin": {
        "code": "Codice",
        "enterCode": "Inserisci il codice",
        "enterCodeForAction": "Inserisci il codice per eseguire: {{action}}"
      },
      "status": {
        "ready": "Pronto",
        "readyToArm": "Pronto per l'inserimento",
        "protected": "Protetto",
        "stateUnavailable": "Stato non disponibile",
        "alarmTriggered": "Allarme scattato",
        "triggeredBy": "Fatto scattare da {{sensor}}",
        "entryDelay": "Ritardo di ingresso · {{time}}",
        "exitDelay": "Ritardo di uscita · {{time}}",
        "lockedOutRemaining": "Bloccato · {{time}}",
        "activeSensors": "{{count}} sensori attivi",
        "activeSensors_one": "{{count}} sensore attivo",
        "lastSensor": "Ultimo sensore: {{sensor}}",
        "lastActivity": "Ultima attività: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Sensori attivi",
        "recentActivity": "Attività recente"
      },
      "sensors": {
        "more": "+ altri {{count}}",
        "more_one": "+ altro {{count}}",
        "noneActive": "Nessun sensore attivo",
        "noRecentActivity": "Nessuna attività recente"
      },
      "more": {
        "showAll": "Mostra tutto",
        "back": "Indietro",
        "close": "Chiudi",
        "recentActivityTitle": "Attività recente",
        "activeSensorsTitle": "Sensori attivi",
        "count": "{{count}} elementi",
        "count_one": "{{count}} elemento"
      },
      "hiddenAction": {
        "ready": "Azione pronta",
        "confirm": "Conferma",
        "cancel": "Annulla",
        "sent": "Azione inviata",
        "failed": "Azione non riuscita",
        "prompt": "Conferma questa azione oppure annulla."
      },
      "sensorStates": {
        "open": "Aperto",
        "closed": "Chiuso",
        "detected": "Rilevato",
        "clear": "A riposo",
        "active": "Attivo",
        "inactive": "Inattivo",
        "wet": "Bagnato",
        "dry": "Asciutto",
        "on": "Acceso",
        "off": "Spento",
        "cleared": "Tornato a riposo",
        "alarm": "Allarme",
        "triggered": "In allarme",
        "motion": "Movimento",
        "no_motion": "Nessun movimento",
        "normal": "Normale",
        "idle": "Inattivo",
        "activity": "Attività"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Sensore personalizzato"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Accettato",
        "armingHome": "Inserimento (casa)",
        "armingAway": "Inserimento (fuori casa)",
        "armingNight": "Inserimento (notte)",
        "armingVacation": "Inserimento (vacanza)",
        "armingCustom": "Inserimento (personalizzato)",
        "disarmed": "Disinserito",
        "sending": "Invio in corso...",
        "confirming": "Conferma in corso...",
        "triggering": "Attivazione in corso...",
        "codeRequired": "Codice richiesto",
        "invalidCode": "Codice non valido",
        "lockedOut": "Bloccato - {{time}}",
        "commandNotAllowed": "Comando non consentito",
        "cannotArmOpenSensors": "Impossibile inserire - sensori aperti",
        "alarmUnavailable": "Allarme non disponibile",
        "commandRejected": "Comando rifiutato",
        "sosAcknowledged": "SOS preso in carico",
        "sosCleared": "SOS chiuso"
      },
      "settings": {
        "title": "Scheda del Riepilogo",
        "description": "Configura la scheda allarme compatta mostrata nella sezione Riepilogo.",
        "theme": {
          "label": "Tema della scheda",
          "description": "Scegli lo stile di colore usato dalla scheda allarme del Riepilogo.",
          "options": {
            "rubise": "RUBISE",
            "blue": "Blu",
            "noir": "Noir",
            "red": "Rosso",
            "gold": "Oro",
            "green": "Verde",
            "pink": "Rosa",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Adatta i controlli della scheda al tema",
          "description": "Applica il colore del tema selezionato ai pulsanti di azione, agli accenti del tastierino, ai pannelli di attività, ai bordi e all'alone. Gli stati critici dell'allarme usano comunque i colori di avvertimento."
        },
        "themeGlow": {
          "label": "Alone del tema",
          "description": "Aggiunge alla scheda un alone soffuso e una sfumatura del colore del tema. Disattiva per una scheda semplice.",
          "options": {
            "off": "No",
            "soft": "Leggero",
            "full": "Pieno"
          }
        },
        "showHeaderIcon": {
          "label": "Mostra l'icona nell'intestazione",
          "description": "Mostra l'emblema RUBISE, o una tua immagine, accanto al titolo della scheda."
        },
        "activeSensorLimit": {
          "label": "Sensori attivi mostrati",
          "description": "Imposta 0 per nascondere i sensori attivi. Usa valori più alti per i layout monitor o pannello a muro."
        },
        "recentActivityLimit": {
          "label": "Attività recente mostrata",
          "description": "Imposta 0 per nascondere l'attività recente."
        },
        "keypadMode": {
          "label": "Comportamento del tastierino",
          "description": "Mostra sempre è utile per i pannelli a muro.",
          "options": {
            "auto": "Mostra quando serve",
            "always": "Mostra sempre il tastierino",
            "hidden": "Nascondi il tastierino"
          }
        },
        "pinPromptArm": {
          "label": "Richiesta del PIN per l'inserimento",
          "description": "Controlla quando la scheda chiede un PIN prima dell'inserimento. I controlli del PIN lato backend restano comunque validi."
        },
        "pinPromptDisarm": {
          "label": "Richiesta del PIN per il disinserimento",
          "description": "Controlla quando la scheda chiede un PIN prima del disinserimento. I controlli del PIN lato backend restano comunque validi."
        },
        "pinPrompt": {
          "options": {
            "system": "Usa le impostazioni dell'allarme",
            "always": "Chiedi sempre prima",
            "onReject": "Chiedi solo se necessario"
          }
        },
        "fastFeedback": {
          "label": "Riscontro visivo rapido",
          "description": "Aggiorna subito la scheda mentre si attende che Home Assistant confermi lo stato dell'allarme."
        },
        "showSensorSource": {
          "label": "Mostra l'origine del sensore"
        },
        "showSensorDuration": {
          "label": "Mostra la durata del sensore"
        },
        "layout": {
          "label": "Layout della scheda",
          "description": "Scegli quante informazioni mostra la scheda allarme del Riepilogo.",
          "options": {
            "auto": "Auto",
            "compact": "Compatto",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Pannello a muro"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Schermata di conferma del PIN",
          "description": "Mostra una schermata dedicata alla conferma del PIN prima di inviare i comandi di allarme protetti."
        },
        "pinTakeoverTimeout": {
          "label": "Tempo massimo per la conferma del PIN",
          "description": "Per quanto tempo la schermata di conferma resta aperta prima di annullarsi automaticamente."
        },
        "keypadButtonSize": {
          "label": "Dimensione dei tasti del tastierino",
          "description": "Scegli la dimensione dei tasti del tastierino usata dalla scheda allarme del Riepilogo."
        },
        "keypadDensity": {
          "label": "Spaziatura del tastierino",
          "description": "Scegli quanto sono ravvicinati i tasti del tastierino."
        },
        "unavailableGrace": {
          "label": "Periodo di tolleranza per lo stato non disponibile",
          "description": "Mantiene visibile l'ultimo stato noto della scheda per questo numero di secondi mentre Home Assistant si riconnette. Imposta 0 per mostrare subito lo stato non disponibile."
        },
        "sos": {
          "title": "Visualizzazione SOS / Coercizione",
          "description": "Controlla come la Smart Alarm Card mostra gli incidenti di emergenza attivi. La coercizione silenziosa resta nascosta, a meno che non sia attivata esplicitamente.",
          "showSosIncidents": {
            "label": "Mostra gli incidenti SOS",
            "description": "Mostra sulla scheda gli incidenti SOS visibili o di panico sonoro."
          },
          "showDuressIncidents": {
            "label": "Mostra gli incidenti di coercizione",
            "description": "Mostra su questa scheda gli incidenti di coercizione silenziosa. Lascia disattivato per le dashboard condivise o pubbliche."
          },
          "showButton": {
            "label": "Mostra il pulsante SOS visibile",
            "description": "Aggiunge un pulsante SOS da tenere premuto per confermare. È disattivato per impostazione predefinita per evitare azioni di panico accidentali."
          },
          "holdSeconds": {
            "label": "Durata della pressione del pulsante SOS",
            "description": "Per quanto tempo va tenuto premuto il pulsante SOS visibile prima che compaia la conferma."
          },
          "showAcknowledge": {
            "label": "Mostra l'azione Prendi in carico",
            "description": "Consente alla scheda di prendere in carico gli incidenti attivi quando la politica del backend lo permette."
          },
          "showClear": {
            "label": "Mostra l'azione Chiudi",
            "description": "Consente alla scheda di chiudere gli incidenti attivi quando la politica del backend lo permette."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Schermata di conferma del PIN",
        "pinTakeoverTimeout": "Tempo massimo per la conferma del PIN",
        "keypadButtonSize": "Dimensione dei tasti del tastierino",
        "keypadDensity": "Spaziatura del tastierino",
        "advancedKeypad": "Opzioni del tastierino",
        "keypadMode": "Comportamento del tastierino",
        "activeSensorLimit": "Sensori attivi mostrati",
        "recentActivityLimit": "Attività recente mostrata"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Piccola",
          "medium": "Media",
          "large": "Grande",
          "xl": "Molto grande",
          "custom": "Personalizzata"
        },
        "density": {
          "compact": "Compatta",
          "balanced": "Equilibrata",
          "comfortable": "Ampia"
        }
      },
      "takeover": {
        "title": "Conferma il comando",
        "prompt": "Inserisci un PIN valido per confermare: {{action}}.",
        "cancel": "Annulla",
        "ok": "OK",
        "timeout": "Si annulla tra {{seconds}} s",
        "accepted": "Comando accettato",
        "cancelled": "Inserimento del PIN annullato",
        "expired": "Tempo scaduto per l'inserimento del PIN",
        "invalidPin": "PIN non valido",
        "lockedOut": "Bloccato",
        "commandRejected": "Comando rifiutato"
      },
      "layouts": {
        "monitorLabel": "Monitor dei sensori",
        "recentCount": "{{count}} recenti",
        "recentCount_one": "{{count}} recente"
      },
      "pin": {
        "sosControlGeneric": "Azione disponibile - inserisci il PIN di controllo",
        "sosControlAcknowledge": "SOS attivo - inserisci il PIN di controllo SOS per prenderlo in carico",
        "sosControlClear": "SOS attivo - inserisci il PIN di controllo SOS per chiuderlo",
        "sosControlAcknowledgeThenClear": "SOS attivo - inserisci il PIN di controllo SOS per prenderlo in carico. Inseriscilo di nuovo per chiuderlo."
      },
      "unavailable": {
        "stateUnavailable": "Stato non disponibile",
        "reconnecting": "Riconnessione in corso...",
        "lastKnown": "Ultimo stato noto",
        "reconnectingLastKnown": "Riconnessione in corso... viene mostrato l'ultimo stato noto.",
        "commandNotSent": "Impossibile inviare il comando. Home Assistant si sta riconnettendo."
      },
      "sos": {
        "title": "Incidente SOS attivo",
        "duressTitle": "Incidente di emergenza attivo",
        "active": "Attivo",
        "acknowledged": "Preso in carico",
        "activeFor": "attivo da {{time}}",
        "source": "Origine: {{source}}",
        "acknowledge": "Prendi in carico",
        "acknowledgeWithPin": "Prendi in carico con PIN",
        "clear": "Chiudi",
        "clearWithPin": "Chiudi con PIN",
        "acknowledgeCommand": "Prendi in carico l'incidente SOS",
        "clearCommand": "Chiudi l'incidente SOS",
        "noActiveIncident": "Nessun incidente SOS attivo",
        "button": "SOS",
        "buttonAria": "Tieni premuto per avviare l'emergenza SOS",
        "buttonHold": "Tieni premuto {{seconds}} s",
        "behaviors": {
          "silent_duress": "Coercizione silenziosa",
          "silent_disarm": "Coercizione silenziosa",
          "loud_panic": "Panico con allarme sonoro",
          "incident_only": "Solo incidente",
          "trigger_alarm": "Attiva l'allarme",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Ancora aperti",
        "consequenceBypass": "Se sono ancora aperti quando l'allarme si inserisce, vengono esclusi finché non si chiudono.",
        "consequenceViolation": "Se sono ancora aperti quando l'allarme si inserisce, faranno scattare l'allarme.",
        "armAnyway": "Inserisci comunque",
        "cancel": "Annulla",
        "cancelled": "Inserimento annullato.",
        "armingWithOpen": "Inserimento in corso. Ancora aperti: {{sensors}}",
        "bypassed": "Esclusi fino alla chiusura: {{sensors}}",
        "verificationFailed": "Impossibile verificare porte e finestre.",
        "unavailableSensor": "{{name}} (non disponibile)"
      }
    },
    "alarmCard": {
      "title": "Scheda allarme",
      "description": "Registra la risorsa della scheda RUBISE, copia i modelli per la dashboard e gestisci i valori predefiniti di riserva per le schede con configurazione minima.",
      "sections": {
        "appearance": {
          "title": "Aspetto di riserva della scheda",
          "description": "Controlla come appare nelle dashboard la scheda allarme personalizzata RUBISE."
        },
        "content": {
          "title": "Contenuto di riserva della dashboard",
          "description": "Scegli quante informazioni sui sensori compaiono nella scheda."
        },
        "keypad": {
          "title": "Tastierino e PIN di riserva",
          "description": "Configura come la scheda richiede e mostra l'inserimento del PIN."
        },
        "setup": {
          "title": "Configurazione della scheda intelligente",
          "description": "Registra la risorsa della scheda personalizzata e consulta le indicazioni per la configurazione manuale."
        },
        "manual": {
          "title": "Configurazione manuale",
          "description": "Copia l'URL della risorsa o lo YAML della scheda se preferisci configurare la scheda da solo."
        }
      },
      "setupGuidance": {
        "title": "Indicazioni per la configurazione",
        "description": "Registra la risorsa, riavvia o ricarica Home Assistant, poi aggiungi e configura ogni scheda RUBISE dall'editor delle schede della dashboard.",
        "perCard": "Ogni scheda della dashboard può avere il proprio layout, dimensione, tema, comportamento del tastierino e visualizzazione dei sensori.",
        "globalFallback": "Le impostazioni globali sono solo valori predefiniti di riserva. Le impostazioni della singola scheda hanno la priorità."
      },
      "templates": {
        "title": "Modelli di scheda",
        "description": "Copia una configurazione YAML di partenza per i diversi tipi di dashboard.",
        "standard": "Scheda standard per dashboard",
        "mobile": "Scheda compatta per smartphone",
        "wall": "Scheda per tablet / pannello a muro",
        "monitor": "Scheda monitor dei sensori",
        "compatibility": "Scheda di compatibilità",
        "copy": "Copia YAML",
        "copied": "Copiato"
      },
      "everyday": {
        "description": "Valori predefiniti per ogni scheda RUBISE. Una scheda può sostituirli nel proprio editor della dashboard."
      },
      "globalFallback": {
        "title": "Valori predefiniti globali di riserva",
        "description": "Usati solo quando una singola scheda RUBISE non definisce impostazioni proprie. Configura ogni scheda dall'editor della dashboard per avere layout diversi per ogni dispositivo.",
        "advanced": "Valori predefiniti di riserva avanzati"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Registra la risorsa della scheda personalizzata RUBISE, poi riavvia o ricarica Home Assistant prima di aggiungere la scheda alla dashboard.",
        "resource": {
          "title": "Risorsa della scheda",
          "register": "Registra la risorsa della Smart Card",
          "check": "Controlla la risorsa",
          "installed": "Installata",
          "missing": "Mancante",
          "reloadRequired": "Registrata",
          "manualRequired": "Configurazione manuale necessaria",
          "unknown": "Sconosciuto",
          "registered": "Registrata",
          "refreshNotice": "Risorsa registrata. Riavvia o ricarica Home Assistant prima di aggiungere la scheda RUBISE nell'editor della dashboard.",
          "reloadNotice": "Riavvia o ricarica Home Assistant prima di aggiungere la scheda RUBISE nell'editor della dashboard.",
          "refreshHelp": "Se la scheda non compare nel selettore delle schede, riavvia o ricarica Home Assistant e poi riapri l'editor della dashboard.",
          "refreshButton": "Ricarica Home Assistant",
          "refreshConfirm": "Ricaricare Home Assistant ora? Le modifiche non salvate alla dashboard potrebbero andare perse."
        },
        "suggestions": {
          "title": "Suggerimenti di configurazione",
          "expert": {
            "title": "Esperto",
            "description": "Registra la risorsa della scheda, poi aggiungi la scheda manualmente a qualsiasi dashboard."
          },
          "recommended": {
            "title": "Consigliato",
            "description": "Usa la scheda intelligente RUBISE come scheda principale dell'allarme. Aggiungila manualmente alla Panoramica dopo aver registrato la risorsa. Puoi rimuovere o nascondere tu stesso la scheda allarme predefinita di Home Assistant se vuoi una sola scheda visibile."
          },
          "compatibility": {
            "title": "Compatibilità",
            "description": "Usa entrambe le schede. Lascia visibile la scheda allarme predefinita di Home Assistant e aggiungi accanto la scheda intelligente RUBISE."
          }
        },
        "manual": {
          "title": "Configurazione manuale della scheda",
          "subtitle": "URL della risorsa e YAML di esempio per la configurazione avanzata/manuale.",
          "resourceUrl": "URL della risorsa",
          "resourceType": "Tipo di risorsa",
          "module": "Modulo JavaScript",
          "cardYaml": "YAML della scheda",
          "copyResource": "Copia l'URL della risorsa",
          "copyYaml": "Copia lo YAML della scheda",
          "copied": "Copiato"
        }
      },
      "header": {
        "title": "Scheda allarme",
        "description": "Registra la risorsa della scheda RUBISE, riavvia o ricarica Home Assistant, poi aggiungi e configura ogni scheda RUBISE dall'editor delle schede della dashboard.",
        "guidance": "Ogni scheda della dashboard può avere il proprio layout, dimensione, tema, comportamento del tastierino e visualizzazione dei sensori. Le impostazioni della singola scheda hanno la priorità."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Avviso",
      "critical": "Critico",
      "emergency": "Emergenza"
    },
    "sos": {
      "title": "SOS / Coercizione",
      "description": "Configura la coercizione silenziosa, le azioni di panico, le sorgenti solo di emergenza, le notifiche degli incidenti e gli eventi di automazione SOS esterni.",
      "status": {
        "disabled": "Disattivato",
        "ready": "Pronto",
        "active": "Incidente attivo",
        "acknowledged": "Preso in carico"
      },
      "profiles": {
        "duress": "Coercizione",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Coercizione silenziosa",
        "loudPanic": "Panico con allarme sonoro",
        "incidentOnly": "Solo incidente",
        "triggerAlarm": "Attiva l'allarme",
        "silentDuressDescription": "Mantiene calme le normali interfacce dell'allarme creando un incidente di emergenza nascosto e avvisando le destinazioni fidate.",
        "loudPanicDescription": "Crea un incidente di emergenza visibile e invia notifiche di emergenza. Può essere abbinato a sirene o azioni di emergenza.",
        "incidentOnlyDescription": "Crea e notifica un incidente SOS/Coercizione senza cambiare lo stato dell'allarme.",
        "triggerAlarmDescription": "Crea un incidente SOS/Coercizione e attiva l'allarme tramite il normale flusso dell'allarme.",
        "silent_duress": {
          "label": "Coercizione silenziosa",
          "description": "Mantiene calme le normali interfacce dell'allarme creando un incidente di emergenza nascosto e avvisando le destinazioni fidate."
        },
        "loud_panic": {
          "label": "Panico con allarme sonoro",
          "description": "Crea un incidente di emergenza visibile e invia notifiche di emergenza. Può essere abbinato a sirene o azioni di emergenza."
        },
        "incident_only": {
          "label": "Solo incidente",
          "description": "Crea e notifica un incidente SOS/Coercizione senza cambiare lo stato dell'allarme."
        },
        "trigger_alarm": {
          "label": "Attiva l'allarme",
          "description": "Crea un incidente SOS/Coercizione e attiva l'allarme tramite il normale flusso dell'allarme."
        }
      },
      "behavior": {
        "title": "Comportamento",
        "guideTitle": "Guida ai comportamenti"
      },
      "fields": {
        "clearAtPanelHelp": "Un PIN di coercizione o SOS avvia un incidente, e un PIN normale inserito su un pannello fisico lo termina, qualunque cosa dica questa impostazione.",
        "enabled": "Attiva SOS / Coercizione",
        "enabledHelp": "Consente a PIN di emergenza, sorgenti configurate, gesti sulla scheda e pannelli hardware di creare incidenti SOS / Coercizione.",
        "defaultDuressBehavior": "Comportamento predefinito della coercizione",
        "defaultDuressBehaviorHelp": "La coercizione silenziosa mantiene calme le normali interfacce dell'allarme mentre avvisa le destinazioni fidate.",
        "defaultSosBehavior": "Comportamento predefinito dell'SOS",
        "defaultSosBehaviorHelp": "Il panico con allarme sonoro è per i segnali di emergenza espliciti e può essere configurato per attivare l'allarme.",
        "blockAudibleDuringDuress": "Mantieni silenziose le automazioni durante la coercizione",
        "blockAudibleDuringDuressHelp": "Mentre un incidente di coercizione è attivo, le automazioni saltano i passaggi che producono suono, come sirene, altoparlanti e messaggi vocali. Luci, webhook e notifiche continuano a funzionare. Se lo disattivi, un'automazione potrebbe far suonare una sirena e rivelare che qualcuno ha chiesto aiuto.",
        "unknownSoundTitle": "RUBISE non può sapere se questi passaggi producono suono",
        "unknownSoundBody": "Questi passaggi di automazione continuano a funzionare durante la coercizione. Se uno comanda una sirena o un altoparlante, potrebbe rivelare che qualcuno ha chiesto aiuto. Controllali uno per uno e rimuovi ogni passaggio che produce suono.",
        "unknownSoundMore": "E altri {{count}}.",
        "unknownSoundMore_one": "E un altro ({{count}}).",
        "includeDuressDetailsInEvents": "Includi i dettagli della coercizione negli eventi",
        "includeDuressDetailsInEventsHelp": "Disattivato per impostazione predefinita, così gli eventi di Home Assistant, MQTT e i nodi ESPHome mostrano un incidente di coercizione come un normale SOS silenzioso. Attivalo solo per un monitoraggio privato: qualsiasi cosa sia iscritta agli eventi di Home Assistant o a MQTT potrebbe allora vedere che è stata usata la coercizione. Le reazioni “SOS chiuso” non vengono mai eseguite per un incidente di coercizione, nemmeno con questa opzione attiva."
      },
      "incident": {
        "title": "Stato dell'incidente attuale",
        "none": "Nessun incidente SOS attivo.",
        "activeTitle": "Incidente di emergenza attivo",
        "acknowledgedTitle": "Incidente di emergenza preso in carico",
        "started": "Iniziato {{time}}",
        "source": "Origine: {{source}}",
        "clearHelp": "La chiusura interrompe le notifiche ripetute e registra chi ha risolto l'emergenza.",
        "acknowledgedBy": "Preso in carico da {{actor}} alle {{time}}",
        "acknowledgeHelp": "La presa in carico registra che un amministratore ha visto l'incidente. L'incidente resta attivo finché non viene chiuso.",
        "acknowledgeDialogHelp": "Inserisci un PIN amministratore o un PIN di controllo degli incidenti SOS attivo per prendere in carico questo incidente.",
        "acknowledgeAdminPinHelp": "Inserisci un PIN amministratore o un PIN di controllo degli incidenti SOS valido autorizzato a prendere in carico gli incidenti.",
        "clearAdminPinHelp": "Inserisci un PIN amministratore o un PIN di controllo degli incidenti SOS valido autorizzato a chiudere gli incidenti."
      },
      "pins": {
        "title": "Impostazioni dei PIN",
        "duressTitle": "PIN di coercizione",
        "duressDescription": "Usalo quando qualcuno è costretto a disinserire l'allarme. Il sistema può sembrare disinserirsi normalmente mentre i contatti fidati vengono avvisati in silenzio e viene registrato un incidente di coercizione.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Usalo per un'attivazione esplicita di panico o emergenza. A seconda del comportamento selezionato, può creare un panico sonoro, attivare l'allarme o creare un'emergenza con solo incidente.",
        "defaultWarning": "I PIN di emergenza predefiniti sono facili da indovinare. Cambia il PIN di coercizione, il PIN SOS e il PIN di controllo degli incidenti SOS prima di fare affidamento sulla modalità SOS / Coercizione, oppure spunta “Ho capito e consento i PIN di emergenza predefiniti” per consentire i PIN predefiniti nei test.",
        "newDuressPin": "Nuovo PIN di coercizione",
        "newSosPin": "Nuovo PIN SOS",
        "duressDefaultPin": "PIN di coercizione predefinito: {{pin}}",
        "sosDefaultPin": "PIN SOS predefinito: {{pin}}",
        "defaultPinHelp": "Cambia questo PIN prima di fare affidamento sulla modalità di emergenza. I PIN di emergenza predefiniti vanno cambiati o confermati esplicitamente prima dell'attivazione.",
        "confirmDefaultPin": "Ho capito e consento i PIN di emergenza predefiniti",
        "incidentControlSection": "Controllo degli incidenti",
        "incidentControlTitle": "PIN di controllo degli incidenti SOS",
        "incidentControlDescription": "PIN facoltativo usato per prendere in carico o chiudere un incidente SOS/Coercizione attivo dal normale tastierino dell'allarme. Questo PIN non attiva l'SOS. Funziona solo mentre un incidente SOS/Coercizione è attivo.",
        "incidentControlDefaultPin": "PIN di controllo degli incidenti SOS predefinito: {{pin}}",
        "incidentControlMode": "Quando viene inserito questo PIN",
        "incidentControlModeHelp": "Scegli cosa fa questo PIN mentre un incidente SOS/Coercizione è attivo.",
        "incidentControlModeHelpAcknowledgeThenClear": "La prima immissione valida prende in carico l'incidente attivo e mette in pausa i promemoria. Una seconda immissione valida lo chiude.",
        "incidentControlModes": {
          "disabled": "Non fare nulla / Disattivato",
          "acknowledge": "Prendi in carico l'incidente",
          "clear": "Chiudi l'incidente",
          "acknowledgeThenClear": "Prendi in carico alla prima immissione, chiudi alla seconda"
        },
        "newIncidentControlPin": "Nuovo PIN di controllo degli incidenti SOS",
        "adminPinDialogHelp": "Inserisci un PIN amministratore esistente per autorizzare questa modifica del PIN di emergenza."
      },
      "notifications": {
        "title": "Notifiche ed escalation",
        "severity": "Gravità",
        "severityHelp": "Controlla come le notifiche SOS/Coercizione vengono inviate dal motore di notifica esistente, comprese le regole per dispositivo di suono, vibrazione e volume forzato.",
        "repeatUntil": "Ripeti le notifiche",
        "repeatUntilHelp": "Controlla quando si fermano i promemoria di emergenza.",
        "repeatInterval": "Intervallo di ripetizione (secondi)",
        "repeatIntervalHelp": "Minimo 30 secondi. Il valore predefinito è 300 secondi.",
        "groupsHelp": "Gruppi di notifica che ricevono gli incidenti SOS / Coercizione.",
        "devicesHelp": "Dispositivi di notifica diretti che ricevono gli incidenti SOS / Coercizione.",
        "volumeOverrideTitle": "Volume forzato",
        "volumeOverrideHint": "Il volume forzato si controlla per dispositivo in Notifiche > Dispositivi.",
        "openDevices": "Apri i dispositivi di notifica",
        "peopleLabel": "Persone da avvisare",
        "peopleHelp": "Ogni persona viene avvisata su tutti i telefoni a lei assegnati. Un telefono con entrambe le app viene avvisato una sola volta, tramite l'app RUBISE.",
        "personNoPhone": "Nessun telefono assegnato. Assegnane uno in Utenti.",
        "noPeople": "Non ci sono ancora utenti abilitati. Aggiungi persone in Utenti.",
        "moreTargets": "Altre destinazioni",
        "moreTargetsCount": "Altre destinazioni ({{count}} scelte)",
        "moreTargetsCount_one": "Altre destinazioni ({{count}} scelta)",
        "moreTargetsHelp": "Gruppi di notifica e singoli telefoni, per le installazioni che non si basano sulle persone.",
        "volumeOverrideCompanionHint": "Vale solo per i telefoni con l'app Companion, impostato per dispositivo in Notifiche > Dispositivi. I telefoni con l'app RUBISE usano il suono di allarme impostato nell'app."
      },
      "repeat": {
        "never": "Non ripetere",
        "acknowledged": "Finché non viene preso in carico",
        "cleared": "Finché non viene chiuso"
      },
      "sources": {
        "title": "Sorgenti di emergenza",
        "description": "Sensori dedicati e ingressi hardware possono creare incidenti SOS / Coercizione senza diventare normali comandi dell'allarme.",
        "addTitle": "Aggiungi una sorgente di emergenza",
        "editTitle": "Modifica la sorgente di emergenza",
        "profile": "Profilo",
        "behavior": "Comportamento",
        "participation": "Partecipazione all'allarme",
        "emergencyOnly": "Sorgente solo di emergenza",
        "alsoAlarmSensor": "Anche sensore di allarme",
        "emergencyOnlyHelp": "Le sorgenti solo di emergenza vengono spostate in una zona SOS nascosta che non attiva l'allarme. Usa “Anche sensore di allarme” solo se questo stesso ingresso deve partecipare alle normali modalità di allarme."
      },
      "actions": {
        "acknowledge": "Prendi in carico",
        "clearIncident": "Chiudi l'incidente",
        "setDuressPin": "Imposta il PIN di coercizione",
        "setSosPin": "Imposta il PIN SOS",
        "addSource": "Aggiungi sorgente",
        "testDuress": "Prova un incidente di coercizione",
        "testSos": "Prova un incidente SOS",
        "setIncidentControlPin": "Imposta il PIN di controllo SOS"
      },
      "recent": {
        "title": "Incidenti recenti",
        "empty": "Nessun incidente recente da mostrare.",
        "description": "Attività SOS/Coercizione recente mostrata per una rapida verifica. I registri di controllo vengono conservati anche quando questo elenco viene svuotato.",
        "displayWindow": "Periodo di visualizzazione degli incidenti recenti",
        "displayWindowHelp": "Controlla per quanto tempo gli incidenti chiusi restano visibili in questo elenco. Non elimina i registri di controllo.",
        "displayWindow7": "7 giorni",
        "displayWindow14": "14 giorni",
        "displayWindow30": "30 giorni",
        "displayWindowAll": "Tutti",
        "clear": "Svuota gli incidenti recenti",
        "clearConfirmTitle": "Svuotare gli incidenti recenti?",
        "clearConfirmBody": "Gli incidenti chiusi vengono solo nascosti dall'elenco recente SOS / Coercizione. I registri di controllo e la cronologia dell'allarme restano conservati.",
        "emptyAfterClear": "Gli incidenti chiusi restano comunque conservati nella cronologia di controllo."
      },
      "audit": {
        "sos_triggered": "Incidente creato",
        "sos_cleared": "Incidente chiuso",
        "sos_acknowledged": "Incidente preso in carico",
        "sos_pin_changed": "PIN SOS modificato",
        "duress_pin_changed": "PIN di coercizione modificato",
        "sos_clear_policy_changed": "Criterio di chiusura modificato",
        "ack_clear_pin_changed": "PIN di controllo degli incidenti SOS modificato",
        "sos_acknowledged_by_incident_control_pin": "Incidente preso in carico con il PIN di controllo degli incidenti SOS",
        "sos_cleared_by_incident_control_pin": "Incidente chiuso con il PIN di controllo degli incidenti SOS",
        "sos_incident_control_pin_rejected": "PIN di controllo degli incidenti SOS rifiutato",
        "sos_notification_action_rejected": "Azione della notifica SOS rifiutata",
        "sos_audible_action_blocked": "Passaggio di automazione tenuto in silenzio durante la coercizione"
      },
      "errors": {
        "pinMin6": "Il PIN di emergenza deve avere almeno 6 cifre",
        "pickSource": "Scegli prima un'origine di emergenza gestita",
        "confirmDefaultDuressPin": "Cambia il PIN di coercizione oppure seleziona “Ho capito” prima di attivare il PIN di coercizione.",
        "confirmDefaultSosPin": "Cambia il PIN SOS oppure seleziona “Ho capito” prima di attivare il PIN SOS.",
        "confirmDefaultIncidentControlPin": "Cambia il PIN di controllo degli incidenti SOS oppure seleziona “Ho capito” prima di attivarlo."
      },
      "haEvents": {
        "title": "Eventi di Home Assistant",
        "description": "Gli incidenti SOS/Coercizione emettono anche eventi di Home Assistant, così gli utenti avanzati possono creare automazioni al di fuori di RUBISE Home Alarm.",
        "expand": "Mostra i nomi degli eventi"
      },
      "incidents": {
        "duressCreated": "Incidente di coercizione creato",
        "sosCreated": "Incidente SOS creato",
        "cleared": "Incidente SOS chiuso",
        "acknowledged": "Incidente SOS preso in carico",
        "event": "Evento SOS / Coercizione",
        "testIncident": "Incidente di prova",
        "sourceLine": "Origine: {{source}}",
        "actorLine": "Origine: {{source}} · Da: {{actor}}",
        "statusCreated": "Attivo",
        "statusAcknowledged": "Preso in carico",
        "statusCleared": "Chiuso",
        "acknowledgeAdminPinHelp": "Inserisci un PIN amministratore o un PIN di controllo degli incidenti SOS valido e autorizzato a prendere in carico gli incidenti.",
        "clearAdminPinHelp": "Inserisci un PIN amministratore o un PIN di controllo degli incidenti SOS valido e autorizzato a chiudere gli incidenti.",
        "statusHeldBack": "Tenuto in silenzio"
      },
      "readiness": {
        "title": "Prontezza all'emergenza",
        "description": "Usa questa lista di controllo prima di fare affidamento su SOS / Coercizione in una vera emergenza. È solo una guida; il backend applica comunque tutte le regole di sicurezza.",
        "readyBadge": "Pronto",
        "summaryReady": "Le impostazioni di base di SOS / Coercizione sembrano pronte.",
        "summaryWarnings": "{{count}} voci potrebbero richiedere un controllo prima di farci affidamento.",
        "summaryWarnings_one": "{{count}} voce potrebbe richiedere un controllo prima di farci affidamento.",
        "privacyTitle": "Riservatezza della coercizione silenziosa",
        "privacyDesc": "La coercizione silenziosa mantiene calme le normali interfacce dell'allarme. L'interfaccia di amministrazione/configurazione può comunque mostrare gli incidenti per la sicurezza e il controllo.",
        "systemEnabledTitle": "SOS / Coercizione attivo",
        "systemEnabledDesc": "PIN di emergenza, sorgenti, gesti e comandi del pannello possono creare incidenti.",
        "systemDisabledTitle": "SOS / Coercizione disattivato",
        "systemDisabledDesc": "I segnali di emergenza non creeranno incidenti SOS / Coercizione finché la funzione non viene attivata.",
        "duressReadyTitle": "PIN di coercizione pronto",
        "duressReadyDesc": "Il PIN di coercizione è attivo e non usa il PIN di emergenza predefinito.",
        "duressDefaultTitle": "Il PIN di coercizione è ancora quello predefinito",
        "duressDefaultDesc": "Cambia il PIN di coercizione o conferma esplicitamente quello predefinito prima di attivarlo per un uso reale.",
        "duressDisabledTitle": "PIN di coercizione disattivato",
        "duressDisabledDesc": "La coercizione da disinserimento forzato tramite PIN è disattivata. Le altre sorgenti di emergenza possono comunque essere usate se attive.",
        "sosReadyTitle": "PIN SOS pronto",
        "sosReadyDesc": "Il PIN SOS è attivo e non usa il PIN di emergenza predefinito.",
        "sosDefaultTitle": "Il PIN SOS è ancora quello predefinito",
        "sosDefaultDesc": "Cambia il PIN SOS o conferma esplicitamente quello predefinito prima di attivarlo per un uso reale.",
        "sosDisabledTitle": "PIN SOS disattivato",
        "sosDisabledDesc": "L'attivazione esplicita di emergenza tramite PIN SOS è disattivata. Le altre sorgenti di emergenza possono comunque essere usate se attive.",
        "notificationsReadyTitle": "Notifiche disponibili",
        "notificationsReadyDesc": "SOS / Coercizione può usare il motore di notifica esistente e le regole di invio per dispositivo.",
        "notificationsDisabledTitle": "Notifiche disattivate",
        "notificationsDisabledDesc": "Gli incidenti di emergenza possono comunque essere registrati, ma le notifiche potrebbero non raggiungere nessuno.",
        "targetsReadyTitle": "Destinazioni di notifica selezionate",
        "targetsReadyDesc": "I gruppi o i dispositivi configurati riceveranno le notifiche SOS / Coercizione.",
        "targetsMissingTitle": "Nessuna destinazione SOS / Coercizione selezionata",
        "targetsMissingDesc": "Scegli almeno un gruppo o dispositivo di notifica, così i contatti fidati vengono avvisati.",
        "testReadyTitle": "Test inviato di recente",
        "testReadyDesc": "Nel registro di controllo esiste un test SOS / Coercizione dal pannello di configurazione.",
        "testMissingTitle": "Nessun test recente trovato",
        "testMissingDesc": "Invia un incidente di prova dopo aver configurato le destinazioni e il comportamento di invio dei dispositivi.",
        "repeatReadyTitle": "Promemoria ripetuti attivi",
        "repeatReadyDesc": "Gli incidenti attivi verranno ripetuti fino alla condizione di arresto configurata.",
        "repeatOffTitle": "Promemoria ripetuti disattivati",
        "repeatOffDesc": "Le notifiche di emergenza vengono inviate una sola volta, a meno che non avvenga un'altra azione sull'incidente.",
        "clearProtectedTitle": "La chiusura richiede il PIN amministratore",
        "clearProtectedDesc": "La chiusura di un incidente attivo richiede la conferma di un amministratore.",
        "clearUnprotectedTitle": "La chiusura non richiede il PIN amministratore",
        "clearUnprotectedDesc": "Gli incidenti possono essere chiusi da questo pannello senza inserire un PIN amministratore.",
        "sourcesReadyTitle": "Sorgenti di emergenza configurate",
        "sourcesReadyDesc": "Almeno un sensore dedicato o una sorgente hardware può creare incidenti.",
        "sourcesMissingTitle": "Nessuna sorgente di emergenza configurata",
        "sourcesMissingDesc": "Va bene se usi solo PIN di emergenza o gesti sulla scheda.",
        "warningBadgeOne": "1 voce",
        "warningBadgeMany": "{{count}} voci",
        "warningBadgeMany_one": "{{count}} voce",
        "summaryWarningOne": "1 voce potrebbe richiedere un controllo prima di farci affidamento."
      },
      "testing": {
        "title": "Test e anteprima dell'invio",
        "summary": "Vedi in anteprima chi verrà avvisato e invia incidenti di prova deliberati.",
        "description": "Usalo prima di fare affidamento su SOS / Coercizione. I test creano voci nel registro di controllo ma sono contrassegnati come test del pannello di configurazione.",
        "severity": "Gravità",
        "targets": "Avviserà",
        "repeat": "Regola di ripetizione",
        "lastTest": "Ultimo test",
        "noLastTest": "Nessun incidente di prova inviato finora",
        "lastTestBadge": "Provato",
        "noTestBadge": "Non provato",
        "noTargets": "Nessuna destinazione selezionata",
        "moreTargets": "+ altri {{count}}",
        "moreTargets_one": "+ altro {{count}}",
        "deliveryTitle": "Comportamento di invio dei dispositivi",
        "deliveryDesc": "SOS / Coercizione usa il motore di notifica esistente, comprese le impostazioni per dispositivo di suono, vibrazione, lingua e volume forzato.",
        "confirm": "Questo invia notifiche reali a tutti coloro che ricevono gli incidenti SOS / Coercizione e crea un incidente di prova. Chiudilo quando hai finito.",
        "send": "Invia il test"
      },
      "escalation": {
        "summary": "L'escalation di SOS / Coercizione si configura in Notifiche. Viene eseguita solo se un incidente resta attivo dopo il ritardo di escalation.",
        "openSettings": "Apri le impostazioni di escalation"
      },
      "acknowledgement": {
        "title": "Comportamento della presa in carico",
        "description": "La presa in carico conferma che l'incidente è stato visto. Da sola non chiude l'emergenza.",
        "stopReminders": "La presa in carico ferma i promemoria ripetuti",
        "stopRemindersHelp": "Attivo per impostazione predefinita. L'incidente resta attivo, ma i promemoria si fermano dopo la presa in carico.",
        "stopEscalation": "La presa in carico ferma l'escalation",
        "stopEscalationHelp": "Disattivato per impostazione predefinita. Lascia attiva l'escalation, a meno che il tuo flusso di lavoro consideri la presa in carico sufficiente per fermarla.",
        "sendConfirmation": "Invia la conferma della presa in carico",
        "sendConfirmationHelp": "Invia una conferma dell'esito al dispositivo che ha preso in carico l'incidente quando le conferme interattive sono attive.",
        "requirePin": "Richiedi il PIN per prendere in carico",
        "requirePinHelp": "Se attivo, la presa in carico da questo pannello richiede un PIN amministratore o un PIN di controllo degli incidenti SOS attivo."
      },
      "recipients": {
        "title": "Chi viene avvisato",
        "noOneElse": "Nessun altro verrebbe avvisato. Aggiungi un altro telefono o un'altra persona.",
        "noOneElseHelp": "Puoi salvare comunque. In una casa con una sola persona ci si può affidare a sirene o automazioni.",
        "affected": "Riguarda: {{ways}}",
        "checking": "Verifica di chi verrebbe avvisato in corso...",
        "unavailable": "Impossibile verificare chi verrebbe avvisato.",
        "unavailableHelp": "Questo non conferma che qualcuno verrebbe avvisato.",
        "nobodyElse": "Nessun altro",
        "viaEscalation": "{{name}} (in seguito, se non chiuso)",
        "noWays": "Non è ancora attivo nessun modo per avviare un SOS.",
        "phoneWay": "Pulsante SOS su {{name}}",
        "pill": "Verifica chi viene avvisato",
        "personNoPhone": "{{name}} non ha nessun telefono in grado di ricevere avvisi.",
        "personDisabled": "{{name}} è disabilitato o non esiste più."
      },
      "guide": {
        "howItEnds": "Per terminare un incidente, inserisci un PIN normale su un pannello a muro o su un tastierino, anche se l'allarme risulta già Disinserito.",
        "open": "Configurazione guidata",
        "stepOf": "Passo {{step}} di {{total}}: {{title}}",
        "stepStart": "Come si avvia",
        "stepAction": "Cosa fa",
        "stepWho": "Chi viene avvisato",
        "stepTest": "Prova sicura",
        "testHelp": "Invia un avviso di prova a questi telefoni. Nessuna sirena, nessun allarme e nessun incidente.",
        "testSend": "Invia prova",
        "checkReceipts": "Verifica ricezione",
        "sent": "Inviato",
        "received": "Ricevuto",
        "unknown": "Non confermato",
        "failed": "Non ricevuto",
        "cooldown": "Attendi qualche secondo, poi riprova.",
        "testFailed": "Non è stato possibile inviare la prova."
      }
    },
    "setupWizard": {
      "title": "Configurazione guidata dell'allarme",
      "description": "Configura utenti, zone, modalità, destinazioni di notifica, telefoni con l'app RUBISE, SOS, Dispositivi/telecamere e una mappa dei sensori, con le sezioni complete a un clic di distanza.",
      "loading": "Caricamento dello stato della configurazione...",
      "exit": "Chiudi",
      "back": "Indietro",
      "next": "Avanti",
      "skip": "Salta per ora",
      "finish": "Termina la verifica della configurazione",
      "notCompleted": "La procedura guidata di configurazione non è ancora stata completata.",
      "lastCompleted": "Ultimo completamento: {{time}}",
      "stepProgress": "Passo {{current}} di {{total}}",
      "testResult": "{{status}} alle {{time}}",
      "overviewPrompt": {
        "title": "Termina la configurazione guidata dell'allarme",
        "description": "Una breve procedura guidata controlla utenti, zone, modalità di inserimento, notifiche, telefoni con l'app RUBISE, SOS / Coercizione, cronologia, Dispositivi/telecamere e come si aggiungono i sensori.",
        "start": "Avvia la configurazione guidata",
        "dismiss": "Ignora"
      },
      "status": {
        "ready": "Pronto",
        "warning": "Da controllare",
        "missing": "Mancante",
        "optional": "Facoltativo",
        "skipped": "Saltato"
      },
      "overall": {
        "ready": {
          "title": "La configurazione sembra pronta",
          "description": "I controlli obbligatori della configurazione dell'allarme sono superati. Le voci facoltative si possono perfezionare in seguito."
        },
        "warning": {
          "title": "La configurazione è utilizzabile, con voci da controllare",
          "description": "Non manca nessuna voce obbligatoria, ma una o più aree andrebbero provate o controllate prima di fare affidamento sul sistema."
        },
        "missing": {
          "title": "La configurazione richiede ancora voci obbligatorie",
          "description": "Completa le voci mancanti prima di fare affidamento su RUBISE Home Alarm per la protezione."
        }
      },
      "steps": {
        "users": {
          "short": "Utenti",
          "title": "Utenti e PIN",
          "description": "Assicurati che almeno un amministratore attivo possa gestire e ripristinare l'allarme.",
          "helper": "Crea un utente amministratore con un PIN o una credenziale supportata. I valori dei PIN vengono scritti tramite le stesse API sicure degli utenti della sezione Utenti."
        },
        "zones": {
          "short": "Zone",
          "title": "Zone di allarme",
          "description": "Crea le normali aree di allarme a cui appartengono i sensori.",
          "helper": "Usa le zone per una reale copertura dell'allarme. Le aree solo avviso e solo SOS restano separate dalla normale attivazione dell'allarme."
        },
        "sensors": {
          "short": "Sensori",
          "title": "Sensori",
          "description": "Controlla i sensori gestiti e assegna i sensori attivi alle normali zone di allarme.",
          "helper": "I sensori si configurano nella sezione completa Sensori, così abbinamento, associazioni e code di verifica restano visibili."
        },
        "modes": {
          "short": "Modalità",
          "title": "Modalità di inserimento",
          "description": "Conferma che Inserisci (casa) o Inserisci (fuori casa) protegga almeno una zona normale.",
          "helper": "Controlla quali zone partecipano a ogni modalità di inserimento. La procedura guidata verifica solo la prontezza; non inserisce l'allarme."
        },
        "notifications": {
          "short": "Destinazioni",
          "title": "Destinazioni delle notifiche",
          "description": "Configura almeno un dispositivo o gruppo di notifica attivo (servizi notify di Home Assistant, HTML5 o altre destinazioni).",
          "helper": "Usa questo passo per i servizi notify generici e i gruppi. I telefoni con l'app RUBISE si configurano nel passo successivo, in Dispositivi."
        },
        "notification_test": {
          "short": "Prova notifica",
          "title": "Test di invio delle notifiche",
          "description": "Invia una notifica di prova sicura per confermare che l'invio funzioni.",
          "helper": "Questo invia solo un messaggio di prova. Non attiva l'allarme, SOS / Coercizione, gli Avvisi dei sensori né le ricette."
        },
        "history_card": {
          "short": "Cronologia/scheda",
          "title": "Cronologia e Smart Alarm Card",
          "description": "Conferma di avere una superficie di controllo chiara per l'uso quotidiano e un modo per rivedere la cronologia.",
          "helper": "Il Riepilogo è una dashboard di stato. La Smart Alarm Card è la superficie di controllo e la Cronologia è il registro dettagliato degli eventi."
        },
        "review": {
          "short": "Verifica",
          "title": "Verifica della prontezza",
          "description": "Controlla il riepilogo della configurazione e termina la procedura guidata.",
          "helper": "Completare la procedura guidata salva per l'interfaccia un'istantanea della prontezza. Non cambia lo stato né il comportamento dell'allarme."
        },
        "welcome": {
          "short": "Benvenuto",
          "title": "Benvenuto",
          "description": "Parti dall'essenziale e tieni la configurazione avanzata a un clic di distanza.",
          "helper": "Usa questa procedura guidata per la prima configurazione. Apri le sezioni complete ogni volta che ti serve una regolazione dettagliata."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Coercizione",
          "description": "Controlla PIN di emergenza, coercizione silenziosa, comportamento di panico e destinazioni di notifica.",
          "helper": "SOS / Coercizione è facoltativo, ma il comportamento di emergenza dovrebbe essere deliberato prima che qualcuno ci faccia affidamento."
        },
        "mobile": {
          "short": "Telefoni",
          "title": "App RUBISE / telefoni",
          "description": "Registra i telefoni Companion, così diventano destinazioni di notifica e in seguito possono sbloccare azioni sicure da telefono.",
          "helper": "I telefoni si registrano in Dispositivi → Dispositivi di notifica. Questo passo non configura App Check nel cloud."
        },
        "devices": {
          "short": "Dispositivi",
          "title": "Dispositivi e telecamere",
          "description": "Usa l'hub Dispositivi per telefoni, telecamere, azioni dell'allarme, sorgenti di eventi e strumenti del ciclo di vita.",
          "helper": "Le telecamere registrate qui creano Sensori delle telecamere gestiti che poi assegni in Sensori o Zone."
        },
        "sensors_guide": {
          "short": "Mappa sensori",
          "title": "Come entrano i sensori in RUBISE",
          "description": "I sensori si trovano nella sezione Sensori. RF Bridge, Gestione MQTT, Gestione ESPHome e Telecamere alimentano ciascuno quel registro in modo diverso.",
          "helper": "Questo passo spiega la mappa. Non abbina hardware e non modifica i registri dei sensori."
        }
      },
      "actions": {
        "openUsers": "Apri Utenti",
        "openZones": "Apri Zone",
        "openSensors": "Apri Sensori",
        "openRfBridge": "Apri RF Bridge",
        "openModes": "Apri Modalità",
        "openNotifications": "Apri Notifiche",
        "sendTestNotification": "Invia una notifica di prova",
        "openRecipes": "Apri Ricette",
        "openAlarmCard": "Apri Scheda allarme",
        "openHistory": "Apri Cronologia",
        "openOverview": "Apri Riepilogo",
        "openDevices": "Apri Dispositivi",
        "saveUser": "Salva utente",
        "updateUser": "Aggiorna utente",
        "saveZone": "Salva zona",
        "saveMode": "Salva modalità",
        "saveNotifyTarget": "Salva destinazione",
        "saveNotificationGroup": "Salva gruppo",
        "saveHistoryCard": "Salva le impostazioni di cronologia e scheda",
        "openSos": "Apri SOS / Coercizione",
        "saveSos": "Salva le impostazioni di base di SOS / Coercizione",
        "openTab": "Apri la sezione",
        "markReviewed": "Segna come controllato",
        "openMqttManager": "Apri Gestione MQTT",
        "openEsphomeManager": "Apri Gestione ESPHome",
        "openMobileDevices": "Apri Dispositivi (telefoni)",
        "openCameras": "Apri Telecamere",
        "openAlarmActions": "Apri Azioni dell'allarme"
      },
      "fields": {
        "testTarget": "Destinazione di prova",
        "severity": "Gravità della prova",
        "userToEdit": "Utente da modificare",
        "createNewUser": "Crea nuovo utente",
        "userName": "Nome utente",
        "role": "Ruolo",
        "userEnabled": "Utente attivo",
        "pin": "PIN",
        "confirmPin": "Conferma il PIN",
        "adminPin": "PIN amministratore",
        "zoneToEdit": "Zona da modificare",
        "createNewZone": "Crea nuova zona",
        "zoneName": "Nome della zona",
        "zoneSensors": "Sensori in questa zona",
        "sensorToEdit": "Sensore da modificare",
        "createNewSensor": "Crea nuovo sensore",
        "sensorSource": "Sorgente del sensore",
        "sensorId": "ID del sensore",
        "sensorIdHelper": "Usa un ID stabile in minuscolo, come entry_door.",
        "sensorName": "Nome del sensore",
        "sensorType": "Tipo di sensore",
        "zone": "Zona",
        "noZone": "Ancora nessuna zona",
        "recommendedHaSensor": "Sensore Home Assistant consigliato",
        "chooseHaSensor": "Scegli il sensore Home Assistant",
        "entityId": "ID entità",
        "mqttTopic": "Topic MQTT",
        "mqttTopicHelper": "Usa il topic per singolo sensore che pubblica lo stato di questo sensore.",
        "sensorEnabled": "Sensore attivo",
        "armMode": "Modalità di inserimento",
        "modeLabel": "Nome della modalità",
        "triggerType": "Tipo di attivazione",
        "exitDelay": "Ritardo di uscita",
        "entryDelay": "Ritardo di ingresso",
        "modeEnabled": "Modalità attiva",
        "activeZones": "Zone attive",
        "notificationsEnabled": "Notifiche attive",
        "notifyService": "Servizio notify",
        "notifyServiceHelper": "Esempio: notify.mobile_app_pixel_9",
        "notifyName": "Nome della destinazione",
        "notificationLanguage": "Lingua delle notifiche",
        "targetEnabled": "Destinazione attiva",
        "groupName": "Nome del gruppo",
        "actionType": "Tipo di azione",
        "actionName": "Nome della destinazione dell'azione",
        "actionEntityId": "ID entità dell'azione",
        "eventType": "Tipo di evento",
        "eventDataJson": "JSON dei dati dell'evento",
        "actionTarget": "Destinazione dell'azione",
        "testAction": "Prova l'azione",
        "historyPanel": "Attiva il pannello Cronologia",
        "cardResourceUrl": "URL della risorsa Smart Alarm Card",
        "sosEnabled": "Attiva SOS / Coercizione",
        "defaultDuressBehavior": "Comportamento predefinito della coercizione",
        "defaultSosBehavior": "Comportamento predefinito dell'SOS"
      },
      "empty": {
        "noNotificationTargets": "Nessuna destinazione di notifica attiva",
        "noneYet": "Ancora nessuno",
        "noSensors": "Ancora nessun sensore gestito",
        "noZones": "Ancora nessuna zona normale",
        "noActionTargets": "Ancora nessuna destinazione di azione"
      },
      "errors": {
        "loadFailed": "Impossibile caricare lo stato della configurazione guidata.",
        "saveFailed": "Impossibile salvare l'avanzamento della configurazione guidata.",
        "testFailed": "Impossibile inviare il test di configurazione.",
        "nameRequired": "Il nome è obbligatorio.",
        "pinRequired": "Il PIN è obbligatorio.",
        "pinMismatch": "I valori dei PIN non coincidono.",
        "adminPinRequired": "Il PIN amministratore è obbligatorio.",
        "userRequired": "Scegli prima un utente.",
        "zoneNameRequired": "Il nome della zona è obbligatorio.",
        "sensorIdRequired": "L'ID del sensore è obbligatorio.",
        "sensorIdFormat": "L'ID del sensore può contenere lettere, numeri, trattini bassi e trattini.",
        "sensorNameRequired": "Il nome del sensore è obbligatorio.",
        "entityRequired": "L'ID entità è obbligatorio.",
        "topicRequired": "Il topic MQTT è obbligatorio.",
        "notifyServiceRequired": "Il servizio notify è obbligatorio.",
        "groupNameRequired": "Il nome del gruppo è obbligatorio.",
        "eventTypeRequired": "Il tipo di evento è obbligatorio.",
        "jsonRequired": "I dati dell'evento devono essere JSON valido. Usa {} se non servono dati.",
        "actionTargetRequired": "Scegli prima una destinazione di azione."
      },
      "metrics": {
        "users": "Utenti",
        "admins": "Amministratori",
        "admin_credentials": "Credenziali degli amministratori",
        "normal_zones": "Zone normali",
        "managed": "Gestiti",
        "enabled": "Attivi",
        "assigned_enabled": "Attivi e assegnati",
        "unassigned_enabled": "Attivi e non assegnati",
        "rf_bridge_paired": "RF abbinati",
        "armed_home_sensors": "Sensori di Inserisci (casa)",
        "armed_away_sensors": "Sensori di Inserisci (fuori casa)",
        "notifications_enabled": "Notifiche attive",
        "enabled_devices": "Dispositivi attivi",
        "groups": "Gruppi",
        "unavailable": "Non disponibili",
        "ok": "Risultato",
        "target_type": "Tipo di destinazione",
        "target_id": "Destinazione",
        "sent_devices": "Dispositivi raggiunti",
        "tested_at": "Provato alle",
        "alarm_reactions": "Reazioni dell'allarme",
        "action_targets": "Destinazioni delle azioni",
        "last_test": "Ultimo test",
        "history_enabled": "Cronologia attiva",
        "smart_card_ready": "Smart Card pronta",
        "skipped": "Saltato",
        "execution": "Esecuzione",
        "message": "Messaggio",
        "enabled_modes": "Modalità attive",
        "armed_home_zones": "Zone di Inserisci (casa)",
        "armed_away_zones": "Zone di Inserisci (fuori casa)",
        "sos_enabled": "SOS attivo",
        "duress_pin_enabled": "PIN di coercizione",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Telefoni Companion",
        "pending_registrations": "Registrazioni in sospeso",
        "active_registrations": "Registrazioni attive",
        "managed_cameras": "Telecamere gestite",
        "cameras": "Telecamere",
        "devices_reviewed": "Dispositivi controllati",
        "enabled_managed": "Sensori attivi"
      },
      "readiness": {
        "ready": "La configurazione attuale supera questo controllo.",
        "warning": "Quest'area è utilizzabile, ma andrebbe controllata o provata.",
        "missing": "Quest'area obbligatoria richiede ancora la configurazione prima di poter fare affidamento sull'allarme.",
        "optional": "Questo passo è facoltativo per le configurazioni solo con notifiche o manuali.",
        "skipped": "Hai scelto di saltare questo passo per ora."
      },
      "saved": "Salvato. La configurazione guidata ha aggiornato i controlli di prontezza.",
      "welcome": {
        "title": "Configura RUBISE Home Alarm senza uscire dalla procedura guidata",
        "description": "Questo assistente crea gli utenti, le zone, le modalità e le destinazioni di notifica essenziali, il percorso dei telefoni con l'app RUBISE, la verifica di SOS / Coercizione, le impostazioni della cronologia, le indicazioni su Dispositivi/telecamere e un orientamento sui sensori usati dal resto del pannello.",
        "principle": "La procedura guidata scrive nella stessa configurazione delle normali sezioni. Salva a parte solo l'avanzamento della configurazione."
      },
      "lists": {
        "users": "Utenti",
        "zones": "Zone",
        "sensors": "Sensori",
        "notificationTargets": "Destinazioni delle notifiche",
        "actionTargets": "Destinazioni delle azioni",
        "credentials": "Metadati per ricollegare le credenziali",
        "companionTargets": "Destinazioni Companion dell'app RUBISE",
        "cameras": "Telecamere gestite"
      },
      "direct": {
        "users": {
          "title": "Crea o modifica un utente",
          "enabledHelp": "Gli utenti disattivati restano salvati ma non possono comandare l'allarme.",
          "adminPinHelp": "Necessario quando le impostazioni protette esistenti richiedono la conferma dell'amministratore.",
          "firstAdminHelp": "Non esiste ancora nessun amministratore RUBISE, quindi puoi creare il primo amministratore senza un PIN amministratore esistente. I profili amministratore possono modificare ogni impostazione e aprire la configurazione dall'app. Per l'uso quotidiano, assegna un profilo Utente."
        },
        "zones": {
          "title": "Crea o modifica una normale zona di allarme",
          "templates": {
            "entrance": "Ingresso",
            "garage": "Garage",
            "interior": "Interni",
            "outdoor": "Esterno",
            "perimeter": "Perimetro"
          }
        },
        "sensors": {
          "title": "Crea o modifica un sensore gestito",
          "enabledHelp": "I sensori disattivati restano salvati ma non partecipano alle modalità di inserimento.",
          "rfHelp": "L'abbinamento RF si gestisce nella sezione RF Bridge, così i dettagli dell'abbinamento non si perdono durante la verifica."
        },
        "modes": {
          "title": "Configura una normale modalità di inserimento",
          "enabledHelp": "Le modalità disattivate restano salvate ma non sono disponibili come normali azioni di inserimento.",
          "advancedTitle": "Copertura della modalità",
          "advancedHelp": "Seleziona quali zone protegge questa modalità. I ritardi di ingresso e di uscita sono in secondi."
        },
        "notifications": {
          "explanation": "Crea una destinazione o un gruppo di notifica attivo, così gli eventi dell'allarme possono raggiungere le persone.",
          "enabledHelp": "Disattivare le notifiche mantiene salvate le destinazioni ma interrompe il normale invio.",
          "targetTitle": "Aggiungi un servizio notify o una destinazione generica",
          "targetEnabledHelp": "Le destinazioni disattivate restano salvate ma non vengono usate per l'invio.",
          "groupTitle": "Aggiungi un gruppo di notifica",
          "groupsExisting": "I gruppi esistenti sono elencati in Notifiche > Gruppi.",
          "groupsEmpty": "Non è ancora configurato nessun gruppo di notifica."
        },
        "actions": {
          "title": "Aggiungi una destinazione di azione sicura",
          "entityHelp": "Usa un'entità controllabile di Home Assistant come light.hall, switch.siren, scene.night o script.alert."
        },
        "history": {
          "explanation": "Attiva la Cronologia e assicurati che la risorsa Smart Alarm Card sia disponibile per le dashboard.",
          "historyHelp": "La Cronologia conserva il registro dettagliato degli eventi usato per la verifica e la risoluzione dei problemi.",
          "cardHelp": "Usa l'URL della risorsa Smart Alarm Card installata, a meno che tu non ospiti la scheda altrove."
        },
        "mobile": {
          "explanation": "L'app RUBISE si registra in Dispositivi → Dispositivi di notifica. Una volta collegato, il telefono diventa una destinazione di notifica e in seguito può sbloccare azioni sicure da telefono dopo i controlli di prontezza della configurazione.",
          "statusTitle": "Stato della registrazione dei telefoni",
          "empty": "Nessuna destinazione di notifica Companion dell'app RUBISE è ancora collegata.",
          "pendingHelp": "{{count}} registrazioni in sospeso attendono la configurazione dell'amministratore in Dispositivi.",
          "pendingHelp_one": "{{count}} registrazione in sospeso attende la configurazione dell'amministratore in Dispositivi.",
          "helper": "Se necessario, consenti all'utente la registrazione del telefono personale, poi completa la registrazione in sospeso in Dispositivi → Dispositivi di notifica."
        },
        "devices": {
          "explanation": "Dispositivi è l'hub per telefoni, telecamere, azioni dell'allarme, sorgenti di eventi e strumenti del ciclo di vita. La registrazione impegnativa resta in quella sezione.",
          "hubTitle": "Hub Dispositivi",
          "hubBody": "Usa Dispositivi di notifica per i telefoni con l'app RUBISE, Telecamere per le sorgenti di rilevamento, Azioni dell'allarme per sirene/luci/script e Sorgenti di eventi per gli ingressi personalizzati.",
          "camerasTitle": "Telecamere",
          "camerasBody": "Registra telecamere Home Assistant o ONVIF, attiva i canali di rilevamento (per esempio Persona), poi assegna i Sensori delle telecamere risultanti in Sensori o Zone.",
          "camerasEmpty": "Ancora nessuna telecamera gestita."
        },
        "sensorsGuide": {
          "title": "I sensori sono il registro gestito",
          "description": "Ogni ingresso dell'allarme diventa alla fine un sensore gestito. Sezioni diverse creano questi sensori in modi diversi.",
          "pathsTitle": "Da dove arrivano i sensori",
          "assignReminder": "Dopo aver creato i sensori, assegnali alle zone e conferma che Inserisci (casa) / Inserisci (fuori casa) copra quelle zone.",
          "paths": {
            "sensors": {
              "title": "Sezione Sensori",
              "body": "Aggiungi sensori binari e altre entità di Home Assistant, controlla i candidati non gestiti e modifica i dettagli dei sensori gestiti."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Abbina qui i sensori RF. I dispositivi abbinati compaiono come sensori RF gestiti nella sezione Sensori."
            },
            "mqtt_manager": {
              "title": "Gestione MQTT",
              "body": "Attiva le associazioni MQTT e il rilevamento. I topic associati diventano sensori MQTT gestiti."
            },
            "esphome_manager": {
              "title": "Gestione ESPHome",
              "body": "Crea e gestisci tastierini, pannelli e lettori di credenziali. Questo percorso riguarda più hardware/controllo che sensori di porte e finestre."
            },
            "cameras": {
              "title": "Dispositivi → Telecamere",
              "body": "I canali di rilevamento delle telecamere creano Sensori delle telecamere gestiti che, una volta assegnati, possono attivare l'allarme o inviare avvisi."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Sensore manuale/personalizzato",
        "mqtt": "Topic di stato MQTT",
        "ha_entity": "Sensore binario di Home Assistant"
      },
      "actionTypes": {
        "light": "Luce",
        "switch": "Interruttore",
        "siren": "Sirena",
        "scene": "Scena",
        "script": "Script",
        "helper": "Aiutante",
        "custom_event": "Evento personalizzato"
      },
      "testActions": {
        "turnOn": "Accendi",
        "turnOff": "Spegni",
        "toggle": "Commuta"
      },
      "sos": {
        "explanation": "SOS / Coercizione gestisce i segnali solo di emergenza. La coercizione serve per le situazioni di disinserimento forzato sotto minaccia; l'SOS serve per i flussi espliciti di panico o richiesta di aiuto immediato.",
        "enabledHelp": "Consente a PIN di emergenza, sorgenti configurate, gesti sulla scheda e pannelli hardware di creare incidenti SOS / Coercizione.",
        "duressPinHelp": "PIN di coercizione predefinito: {{pin}}. Usalo quando qualcuno ti costringe a disinserire; i contatti fidati possono essere avvisati in modo silenzioso.",
        "sosPinHelp": "PIN SOS predefinito: {{pin}}. Usalo per un'attivazione esplicita di emergenza, panico sonoro, registrazione del solo incidente o attivazione dell'allarme, a seconda del comportamento.",
        "defaultPinWarning": "I PIN di emergenza predefiniti sono facili da indovinare. Cambia entrambi i PIN prima di fare affidamento sulla modalità SOS / Coercizione, oppure consenti esplicitamente quelli predefiniti per i test.",
        "adminPinHelp": "Necessario perché le impostazioni di SOS / Coercizione sono sensibili per la sicurezza.",
        "behaviorGuide": "Guida ai comportamenti",
        "targetsConfigured": "SOS / Coercizione ha selezionato {{groups}} gruppi di notifica e {{devices}} dispositivi diretti.",
        "inheritsNotificationTargets": "Non è ancora selezionata nessuna destinazione dedicata a SOS / Coercizione. Può comunque usare le impostazioni di invio delle notifiche esistenti; sono disponibili {{count}} destinazioni di notifica attive.",
        "inheritsNotificationTargets_one": "Non è ancora selezionata nessuna destinazione dedicata a SOS / Coercizione. Può comunque usare le impostazioni di invio delle notifiche esistenti; è disponibile {{count}} destinazione di notifica attiva.",
        "noNotificationTargets": "Non è ancora configurata nessuna destinazione di notifica attiva. Aggiungi una destinazione di notifica prima di fare affidamento sugli avvisi di SOS / Coercizione."
      },
      "review": {
        "coreTitle": "Riepilogo della configurazione di base",
        "optionalTitle": "Aree avanzate facoltative",
        "optionalDescription": "Queste sezioni sono utili, ma non sono necessarie per completare la prima configurazione. Aprile quando la tua configurazione richiede una regolazione più approfondita.",
        "tabGuideTitle": "A cosa serve ogni sezione",
        "tabGuideDescription": "Usa questa mappa rapida quando devi sapere a quale sezione appartiene un'impostazione.",
        "status": {
          "configured": "Configurato",
          "reviewed": "Controllato",
          "notReviewed": "Non controllato",
          "available": "Disponibile",
          "disabled": "Disattivato"
        },
        "optionalDetails": {
          "configured": "In quest'area esiste una configurazione.",
          "notConfigured": "Nessuna configurazione trovata finora; controlla solo se ti serve questa funzione.",
          "available": "Disponibile per una configurazione successiva.",
          "disabled": "La funzione è disattivata o non disponibile."
        },
        "tabs": {
          "overview": {
            "title": "Riepilogo",
            "description": "Dashboard di stato, riepilogo della prontezza, elementi che richiedono attenzione, attività recente e scorciatoie."
          },
          "users": {
            "title": "Utenti",
            "description": "Persone, PIN amministratore, credenziali, blocco del PIN e accesso agli account."
          },
          "modes": {
            "title": "Modalità",
            "description": "Inserisci (casa), Inserisci (fuori casa), Notte, Vacanza, ritardi e partecipazione delle zone."
          },
          "zones": {
            "title": "Zone",
            "description": "Aree di allarme con nome, come ingresso, perimetro, interni, garage o esterno."
          },
          "sensors": {
            "title": "Sensori",
            "description": "Registro dei sensori di allarme gestiti. Qui si possono aggiungere entità HA; RF, MQTT, ESPHome e Telecamere alimentano tutti questo elenco."
          },
          "sensor_alerts": {
            "title": "Avvisi dei sensori",
            "description": "Regole solo avviso che avvisano senza cambiare lo stato principale dell'allarme."
          },
          "sos": {
            "title": "SOS / Coercizione",
            "description": "Coercizione silenziosa, comportamento di panico, PIN di emergenza, sorgenti, incidenti e test."
          },
          "notifications": {
            "title": "Notifiche",
            "description": "Dispositivi di notifica, gruppi, regole, escalation, promemoria e modelli di messaggio."
          },
          "recipes": {
            "title": "Ricette",
            "description": "Reazioni dell'allarme, azioni pianificate, pianificazioni vacanza e scorciatoie dell'utilità di pianificazione dell'allarme."
          },
          "devices": {
            "title": "Dispositivi",
            "description": "Dispositivi di notifica (telefoni con l'app RUBISE), Telecamere, Sensori di allarme, Azioni dell'allarme, Sorgenti di eventi e strumenti del ciclo di vita."
          },
          "mqtt_manager": {
            "title": "Gestione MQTT",
            "description": "Pubblicazione MQTT facoltativa, comandi, rilevamento e sensori pilotati da MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Abbinamento RF integrato, riconoscimento dei sensori, code di verifica, diagnostica e importazione/esportazione."
          },
          "esphome_manager": {
            "title": "Gestione ESPHome",
            "description": "Pannelli di allarme ESPHome generati, comandi del tastierino, pannelli e stato dei dispositivi."
          },
          "alarm_card": {
            "title": "Scheda allarme",
            "description": "Configurazione della Smart Alarm Card, risorse, comportamento nella dashboard e opzioni visive della scheda."
          },
          "system": {
            "title": "Sistema",
            "description": "Configurazione globale, backup/ripristino, registro di controllo, configurazione guidata e strumenti di manutenzione."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Attivo",
        "disabled": "Disattivato",
        "passwordSet": "PIN amministratore o password di configurazione",
        "adminPinOnly": "Solo PIN amministratore"
      },
      "dialog": {
        "title": "Autorizza la modifica della configurazione",
        "description": "Il Blocco della configurazione è attivo. Inserisci un PIN amministratore o la password del Blocco della configurazione per applicare questa singola modifica.",
        "placeholder": "PIN amministratore o password del Blocco della configurazione",
        "authorize": "Autorizza la modifica",
        "invalidSecret": "Quel PIN amministratore o quella password del Blocco della configurazione non è stato accettato.",
        "lockedOut": "Le modifiche alla configurazione sono bloccate per {{seconds}} secondi dopo i tentativi falliti."
      },
      "system": {
        "title": "Blocco della configurazione",
        "heading": "Richiedi l'autorizzazione per ogni modifica alla configurazione",
        "description": "Se attivo, il pannello resta visibile, ma ogni salvataggio, eliminazione, approvazione di abbinamento, importazione, reimpostazione o modifica della configurazione richiede un PIN amministratore o la password del Blocco della configurazione. Questo non sblocca una sessione.",
        "passwordStatus": "Metodo di autorizzazione",
        "lastAuthorized": "Ultima modifica autorizzata",
        "lockoutUntil": "Le modifiche alla configurazione sono bloccate fino alle {{time}} dopo i tentativi di autorizzazione falliti.",
        "noAuthorizer": "Crea un PIN amministratore attivo o imposta una password del Blocco della configurazione prima di attivarlo.",
        "enable": "Attiva il Blocco della configurazione",
        "disable": "Disattiva il Blocco della configurazione",
        "setPassword": "Imposta la password di configurazione",
        "changePassword": "Cambia la password di configurazione",
        "adminPin": "PIN amministratore",
        "password": "Password di configurazione",
        "confirmPassword": "Conferma la password",
        "editor": {
          "enable": "Inserisci un PIN amministratore. Puoi anche impostare una password del Blocco della configurazione per le modifiche future.",
          "disable": "Inserisci un PIN amministratore per disattivare il Blocco della configurazione. La sola password di configurazione facoltativa non può disattivarlo.",
          "change_password": "Inserisci un PIN amministratore, poi imposta una nuova password del Blocco della configurazione. Lascia vuota la password per usare solo il PIN amministratore."
        },
        "errors": {
          "adminPinRequired": "Inserisci un PIN amministratore.",
          "passwordMismatch": "La conferma della password non coincide."
        }
      },
      "lockNow": "Blocca ora",
      "applyMine": "Applica la mia",
      "useCurrent": "Usa l'attuale",
      "editHistory": "Modifiche recenti",
      "editingUntil": "Modifica sbloccata fino alle {{time}}",
      "runtimeDegraded": "Salvato; l'applicazione in esecuzione non è riuscita.",
      "auditPending": "Modifica eseguita; la registrazione dell'attività è in attesa di recupero. Non ripetere l'operazione.",
      "setupCodeUnavailable": "Il ripristino è già stato eseguito. Il suo codice di configurazione non può essere mostrato di nuovo; se serve, avvia un nuovo ripristino.",
      "saving": "Salvataggio in corso..."
    },
    "backup": {
      "title": "Backup / Ripristino",
      "heading": "Assistente di backup / ripristino",
      "description": "Esporta un backup sicuro di RUBISE Home Alarm, convalida un backup importato, confrontalo con questo sistema e ripristina con attenzione le sezioni selezionate.",
      "safety": {
        "title": "Sicurezza",
        "summary": "I segreti sono esclusi per impostazione predefinita. Il ripristino richiede l'autorizzazione del Blocco della configurazione quando questo è attivo.",
        "blocked": "Bloccato: {{blockers}}.",
        "ready": "Pronto: i flussi di allarme e sicurezza sono inattivi."
      },
      "actions": {
        "createBackup": "Crea backup",
        "importBackup": "Importa / confronta backup",
        "download": "Scarica il backup",
        "validate": "Convalida il backup",
        "compare": "Confronta con la configurazione attuale",
        "previewRestore": "Anteprima del ripristino",
        "applyRestore": "Applica il ripristino"
      },
      "export": {
        "scope": "Ambito del backup",
        "customSectionsHelp": "Scegli esattamente quali sezioni della configurazione includere.",
        "name": "Nome del backup",
        "note": "Nota facoltativa",
        "namePlaceholder": "Prima di una modifica importante alla configurazione",
        "notePlaceholder": "Descrivi perché è stato creato questo backup"
      },
      "exportScope": {
        "full": "Backup completo",
        "core": "Configurazione principale dell'allarme",
        "rfBridge": "Solo RF Bridge",
        "notifications": "Notifiche",
        "recipes": "Ricette",
        "sosDuress": "SOS / Coercizione",
        "esphomeManager": "Gestione ESPHome",
        "mqtt": "MQTT",
        "ui": "Interfaccia del pannello e della scheda",
        "custom": "Sezioni personalizzate",
        "auditLog": "Registro di controllo della configurazione"
      },
      "exportScopeDescriptions": {
        "full": "Include tutte le sezioni di configurazione supportate, senza i segreti sensibili.",
        "core": "Utenti, metadati per ricollegare le credenziali, zone, modalità e sensori gestiti.",
        "rfBridge": "Sensori RF abbinati, metadati di abbinamento e impostazioni di RF Bridge.",
        "notifications": "Dispositivi di notifica, gruppi, regole, avvisi dei sensori e modelli di messaggio.",
        "recipes": "Reazioni dell'allarme, pianificazioni, destinazioni di azione e trigger Smart Arm.",
        "sosDuress": "Impostazioni e sorgenti di SOS / Coercizione.",
        "esphomeManager": "Configurazione di Gestione ESPHome e del generatore.",
        "mqtt": "Configurazione del bridge MQTT senza segreti.",
        "ui": "Impostazioni dell'interfaccia di Alarm Card, pannello cronologia, lingua, orologio e compatibilità.",
        "custom": "Solo le sezioni selezionate qui sotto.",
        "auditLog": "Voci archiviate del registro di controllo della configurazione. Non sono incluse nei backup normali se non vengono selezionate."
      },
      "sections": {
        "users": "Utenti",
        "zones": "Zone",
        "modes": "Modalità",
        "sensors": "Sensori",
        "sensorAlerts": "Avvisi dei sensori",
        "notifications": "Notifiche",
        "notificationTemplates": "Modelli di notifica",
        "recipes": "Ricette",
        "smartArmTriggers": "Trigger Smart Arm",
        "sosDuress": "SOS / Coercizione",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestione ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Card",
        "history": "Cronologia",
        "system": "Sistema",
        "auditLog": "Registro di controllo della configurazione",
        "deviceCapabilities": "Capacità dei dispositivi",
        "mobileApp": "Metadati dell'app mobile (richiede una nuova registrazione)",
        "credentials": "Metadati per ricollegare le credenziali",
        "guidedTest": "Esegui la prova guidata dell'allarme",
        "escalation": "Escalation",
        "resourceLifecycle": "Ciclo di vita delle risorse (elementi rimossi e ripristinati)"
      },
      "options": {
        "includeHistory": "Includi i record di attività/cronologia",
        "includeSosIncidents": "Includi i record dell'interfaccia degli incidenti SOS",
        "includeRfEvidence": "Includi le prove di RF Bridge e le verifiche di abbinamento",
        "includeHashedCredentials": "Includi le credenziali PIN degli utenti in formato hash sicuro",
        "hashedCredentialsWarning": "Includi i PIN degli utenti sotto forma di hash solo quando sposti i dati tra sistemi di cui ti fidi. I PIN in chiaro, le password del Blocco della configurazione, i token e le credenziali grezze non vengono mai esportati.",
        "secretSafety": "I backup portabili escludono hash dei PIN, segreti del Blocco della configurazione, hash delle credenziali, token, stato di esecuzione, incidenti e dati di posizione. I metadati delle credenziali vengono ripristinati disattivati e devono essere ricollegati.",
        "includeAuditLog": "Includi il registro di controllo della configurazione",
        "includeRfDetail": "Aggiunge le verifiche di abbinamento conservate e i burst RF.",
        "includeAuditDetail": "Aggiunge la sezione del registro di controllo della configurazione degli amministratori, con i dati oscurati.",
        "includeSosDetail": "Aggiunge i record degli incidenti conservati, dopo il filtraggio dei segreti per la portabilità.",
        "includeHistoryDetail": "Aggiunge le attività conservate, gli incidenti dell'allarme, gli invii delle notifiche e la cronologia delle uscite senza coordinate."
      },
      "import": {
        "file": "File di backup portabile",
        "fileHelp": "Scegli un archivio RUBISE .rubisebackup. Il suo manifesto, le sezioni, i checksum e i limiti di sicurezza vengono convalidati prima del confronto.",
        "pasteJson": "Incolla il JSON del backup",
        "placeholder": "Incolla qui il JSON del backup..."
      },
      "summary": {
        "valid": "L'archivio di backup è valido",
        "invalid": "L'archivio di backup richiede attenzione",
        "created": "Creato: {{time}}",
        "warnings": "Avvisi",
        "errors": "Errori",
        "counts": {
          "users": "Utenti",
          "zones": "Zone",
          "managedSensors": "Sensori gestiti",
          "rfBridgeSensors": "Sensori RF Bridge",
          "notificationDevices": "Dispositivi di notifica",
          "notificationRules": "Regole di notifica",
          "notificationTemplates": "Modelli di notifica",
          "recipes": "Ricette",
          "sosSources": "Sorgenti SOS",
          "esphomeDevices": "Dispositivi ESPHome",
          "auditEntries": "Voci di controllo",
          "registeredActionTargets": "Destinazioni di azione registrate"
        }
      },
      "compare": {
        "ready": "Anteprima del ripristino pronta",
        "blocked": "L'anteprima del ripristino ha trovato conflitti bloccanti",
        "description": "Controlla le sezioni modificate prima di applicare un ripristino.",
        "diff": "{{added}} aggiunti · {{changed}} modificati · {{removed}} rimossi",
        "status": {
          "missing": "Mancante",
          "unchanged": "Invariato",
          "changed": "Modificato",
          "added": "Aggiunto"
        },
        "revisionBound": "Questo piano di ripristino è legato alla configurazione attuale e scade dopo 15 minuti."
      },
      "restore": {
        "title": "Ripristina il backup",
        "description": "Scegli le sezioni, controlla l'anteprima delle modifiche e digita RESTORE prima di applicare. Il ripristino aggiorna la configurazione solo dopo questa conferma esplicita.",
        "sectionsHelp": "Seleziona le sezioni da ripristinare. Lascia deselezionate le sezioni rischiose se ti serve solo una parte del backup.",
        "confirmationRequired": "Digita RESTORE prima di applicare questo backup.",
        "mode": {
          "label": "Modalità di ripristino",
          "selective": "Sostituzione selettiva",
          "mergeSafe": "Unione sicura",
          "fullReplace": "Sostituzione completa"
        },
        "modeDescriptions": {
          "selective": "Sostituisce solo le sezioni selezionate del backup.",
          "mergeSafe": "Aggiunge gli elementi mancanti compatibili e blocca i conflitti noti.",
          "fullReplace": "Sostituisce le sezioni selezionate esattamente come sono memorizzate nel backup."
        },
        "confirm": {
          "label": "Conferma",
          "placeholder": "Digita RESTORE",
          "description": "Questo evita ripristini accidentali. Il comportamento attivo dell'allarme non viene cambiato direttamente dall'assistente di backup."
        }
      },
      "results": {
        "exportReady": "Il download del backup è pronto.",
        "fileLoaded": "Caricato {{name}}.",
        "restoreComplete": "Ripristino completato per {{count}} sezioni.",
        "restoreComplete_one": "Ripristino completato per {{count}} sezione.",
        "restoreCleanupWarning": "Ripristino completato. Alcune operazioni successive sull'archiviazione richiedono attenzione."
      },
      "errors": {
        "requestFailed": "Richiesta di backup non riuscita.",
        "exportMissingBackup": "La risposta dell'esportazione non conteneva un backup.",
        "fileReadFailed": "Non è stato possibile leggere il file di backup selezionato.",
        "backupJsonRequired": "Scegli o incolla un file JSON di backup.",
        "invalidJson": "Il JSON del backup non è valido.",
        "noRestoreSections": "Seleziona almeno una sezione da ripristinare.",
        "archiveRequired": "Scegli prima un file .rubisebackup.",
        "archiveTooLarge": "Il backup selezionato supera il limite di 10 MB.",
        "previewRequired": "Controlla di nuovo l'anteprima del ripristino prima di applicarlo."
      },
      "recovery": {
        "create": "Crea uno snapshot locale",
        "title": "Snapshot di ripristino locali",
        "restore": "Ripristina lo snapshot selezionato",
        "created": "Snapshot di ripristino locale creato.",
        "restored": "Snapshot di ripristino locale ripristinato.",
        "empty": "Nessuno snapshot di ripristino locale disponibile.",
        "createConfirmation": "Digita CREATE per creare uno snapshot di ripristino locale.",
        "restoreConfirmation": "Seleziona uno snapshot e digita RESTORE per ripristinarlo.",
        "confirmation": "Digita CREATE per un nuovo snapshot, oppure RESTORE per lo snapshot selezionato",
        "description": "Snapshot privati e identici, validi solo per la stessa installazione. Non lasciano mai Home Assistant e non si possono scaricare."
      }
    },
    "auditLog": {
      "title": "Registro di controllo della configurazione",
      "heading": "Tieni traccia delle modifiche alla configurazione",
      "description": "Controlla chi ha modificato le impostazioni di RUBISE Home Alarm, quando e quali campi sono cambiati. I segreti sono sempre oscurati.",
      "open": "Apri il registro di controllo",
      "close": "Chiudi il registro di controllo",
      "empty": "Nessuna voce del registro di controllo della configurazione corrisponde ai filtri attuali.",
      "loaded": "Caricate {{count}} voci del registro di controllo.",
      "loaded_one": "Caricata {{count}} voce del registro di controllo.",
      "exported": "L'esportazione del registro di controllo è pronta.",
      "confirmPurge": "Eliminare le voci di controllo più vecchie del periodo di conservazione selezionato? Questa azione crea una nuova voce di controllo.",
      "purged": "Eliminate {{count}} voci di controllo.",
      "purged_one": "Eliminata {{count}} voce di controllo.",
      "filters": {
        "category": "Categoria",
        "actor": "Autore",
        "dateRange": "Intervallo di date",
        "search": "Cerca"
      },
      "actions": {
        "refresh": "Aggiorna",
        "export": "Esporta",
        "exportJson": "Esporta in JSON",
        "exportCsv": "Esporta in CSV",
        "purge": "Elimina le voci vecchie",
        "viewDetails": "Mostra i dettagli",
        "hideDetails": "Nascondi i dettagli"
      },
      "settings": {
        "title": "Impostazioni del registro di controllo",
        "enabled": "Registro di controllo attivo",
        "retentionDays": "Periodo di conservazione",
        "maxEntries": "Numero massimo di voci",
        "saved": "Impostazioni del registro di controllo salvate."
      },
      "retention": {
        "days": "{{days}} giorni",
        "forever": "Per sempre"
      },
      "categories": {
        "users": "Utenti",
        "modes": "Modalità",
        "zones": "Zone",
        "sensors": "Sensori",
        "sensorAlerts": "Avvisi dei sensori",
        "notifications": "Notifiche",
        "notificationTemplates": "Modelli di notifica",
        "recipes": "Ricette",
        "smartArmTriggers": "Trigger Smart Arm",
        "sosDuress": "SOS / Coercizione",
        "rfBridge": "RF Bridge",
        "esphome": "Gestione ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Card",
        "system": "Sistema",
        "configLock": "Blocco della configurazione",
        "backupRestore": "Backup / Ripristino",
        "guidedSetup": "Configurazione guidata",
        "history": "Cronologia",
        "auditLog": "Registro di controllo della configurazione",
        "deviceCapabilityRegistry": "Registro delle capacità dei dispositivi",
        "guidedTest": "Esegui la prova guidata dell'allarme"
      },
      "actor": {
        "system": "Sistema"
      },
      "details": {
        "action": "Azione",
        "method": "Metodo",
        "noFieldChanges": "Per questa voce non è stata registrata alcuna modifica a livello di campo."
      },
      "sensitive": {
        "changed": "Modificato",
        "set": "Impostato",
        "notSet": "Non impostato"
      },
      "summary": {
        "updated": "Configurazione aggiornata",
        "created": "Configurazione creata",
        "deleted": "Configurazione eliminata",
        "enabled": "Configurazione attivata",
        "disabled": "Configurazione disattivata",
        "restored": "Configurazione ripristinata",
        "exported": "Configurazione esportata"
      },
      "errors": {
        "loadFailed": "Impossibile caricare il registro di controllo.",
        "exportFailed": "Impossibile esportare il registro di controllo.",
        "purgeFailed": "Impossibile eliminare le voci del registro di controllo.",
        "settingsFailed": "Impossibile salvare le impostazioni del registro di controllo."
      }
    },
    "deviceCapabilities": {
      "title": "Registro delle capacità dei dispositivi",
      "description": "Controlla le entità controllabili di Home Assistant, registra le destinazioni di azione fidate e prova le azioni usate dalle ricette dell'allarme.",
      "open": "Apri il registro",
      "refresh": "Aggiorna le capacità",
      "system": {
        "heading": "Controlla le destinazioni di azione",
        "summary": "{{registered}} registrate · {{available}} disponibili · {{untested}} non provate · {{unavailable}} non disponibili"
      },
      "summary": {
        "availableEntities": "Entità disponibili",
        "registeredTargets": "Destinazioni registrate",
        "untestedTargets": "Destinazioni non provate",
        "unavailableTargets": "Destinazioni non disponibili"
      },
      "sections": {
        "registered": "Destinazioni di azione registrate",
        "registeredDescription": "Destinazioni fidate che RUBISE può proporre nelle Ricette, nelle pianificazioni e negli editor delle reazioni dell'allarme.",
        "available": "Entità controllabili disponibili",
        "availableDescription": "Entità di Home Assistant con azioni sicure note. I domini sconosciuti si possono comunque usare con chiamate manuali ai servizi.",
        "manual": "Alternative manuali",
        "manualDescription": "Registra manualmente un'entità di Home Assistant oppure continua a usare eventi personalizzati e chiamate avanzate ai servizi."
      },
      "filters": {
        "search": "Cerca",
        "domain": "Dominio",
        "area": "Area",
        "availableOnly": "Solo disponibili",
        "registeredOnly": "Solo registrate"
      },
      "actions": {
        "registerTarget": "Registra destinazione",
        "editTarget": "Modifica destinazione",
        "deleteTarget": "Elimina destinazione",
        "test": "Prova",
        "refresh": "Aggiorna"
      },
      "fields": {
        "entity": "Entità",
        "friendlyName": "Nome descrittivo",
        "category": "Categoria",
        "preferredAction": "Azione preferita",
        "defaultParameters": "Parametri predefiniti",
        "notes": "Note",
        "lastTested": "Ultima prova"
      },
      "capabilities": {
        "turnOn": "Accendi",
        "turnOff": "Spegni",
        "toggle": "Commuta",
        "activate": "Attiva",
        "run": "Esegui",
        "lock": "Blocca",
        "unlock": "Sblocca",
        "openCover": "Apri",
        "closeCover": "Chiudi",
        "stopCover": "Ferma",
        "press": "Premi",
        "volumeSet": "Imposta il volume",
        "manualService": "Chiamata manuale al servizio"
      },
      "capabilityDescriptions": {
        "turn_on": "Accende l'entità.",
        "turn_off": "Spegne l'entità.",
        "toggle": "Commuta lo stato dell'entità.",
        "activate_scene": "Attiva una scena.",
        "run_script": "Esegue uno script.",
        "lock": "Blocca una serratura.",
        "unlock": "Sblocca una serratura.",
        "open_cover": "Apre una copertura.",
        "close_cover": "Chiude una copertura.",
        "stop_cover": "Ferma il movimento della copertura.",
        "press_button": "Preme un'entità pulsante.",
        "volume_set": "Imposta il volume del media player.",
        "manual_service": "Usa una chiamata avanzata a un servizio di Home Assistant."
      },
      "parameters": {
        "brightness": "Luminosità",
        "brightnessPct": "Luminosità",
        "transition": "Transizione",
        "duration": "Durata",
        "tone": "Tono",
        "volume": "Volume"
      },
      "status": {
        "available": "Disponibile",
        "unavailable": "Non disponibile",
        "unknown": "Sconosciuto"
      },
      "warnings": {
        "entityUnavailable": "Entità non disponibile",
        "entityMissing": "Entità mancante",
        "unsupportedAction": "Azione non supportata",
        "unknownCapability": "Capacità sconosciuta",
        "untestedTarget": "Destinazione non provata",
        "securitySensitiveAction": "Azione sensibile per la sicurezza",
        "loudActionRequiresConfirmation": "Azione rumorosa",
        "manualServiceUsed": "Servizio manuale"
      },
      "test": {
        "title": "Prova la destinazione di azione",
        "warningSiren": "Potrebbe attivare una sirena o un dispositivo rumoroso. Continuare?",
        "warningUnlock": "Lo sblocco è sensibile per la sicurezza e non è consigliato nelle automazioni dell'allarme.",
        "confirmRisky": "Questa azione potrebbe essere rumorosa o sensibile per la sicurezza. Continuare?",
        "testing": "Prova in corso...",
        "success": "Prova riuscita",
        "failed": "Prova non riuscita"
      }
    },
    "escalation": {
      "title": "Escalation",
      "description": "Configura notifiche aggiuntive se un allarme o un incidente SOS resta irrisolto. Le destinazioni predefinite vengono avvisate subito, come prima; le destinazioni di escalation vengono contattate solo dopo il ritardo.",
      "enabled": "Attiva l'escalation",
      "delayValue": "Ritardo di {{seconds}} s",
      "delay": {
        "label": "Escalation dopo",
        "default": "Il valore predefinito è 600 secondi (10 minuti). Il minimo è 60 secondi."
      },
      "targets": "Destinazioni di escalation",
      "targetsHelp": "Scegli gruppi di notifica o singoli dispositivi aggiuntivi da contattare solo durante l'escalation.",
      "targetCount": "{{count}} destinazioni",
      "targetCount_one": "{{count}} destinazione",
      "groups": "Gruppi di notifica",
      "devices": "Singoli dispositivi",
      "severity": "Gravità",
      "fireEvent": "Genera l'evento di Home Assistant",
      "eventName": "Nome dell'evento",
      "eventHelp": "Le automazioni avanzate possono restare in ascolto di questo evento di Home Assistant.",
      "stopWhenAcknowledged": "Interrompi quando è preso in carico",
      "alarm": {
        "title": "Escalation dell'allarme",
        "description": "Esegui l'escalation se l'allarme resta in corso dopo il ritardo.",
        "flowHelp": "Le destinazioni normali dell'allarme vengono avvisate subito. Le destinazioni di escalation vengono avvisate solo se l'allarme resta attivo dopo il ritardo."
      },
      "sos": {
        "title": "Escalation SOS / Coercizione",
        "description": "Esegui l'escalation se un incidente SOS o di coercizione resta attivo dopo il ritardo.",
        "flowHelp": "Le destinazioni SOS normali vengono avvisate subito. Le destinazioni di escalation vengono avvisate solo se l'incidente è ancora attivo dopo il ritardo."
      },
      "repeat": {
        "enabled": "Ripeti l'escalation",
        "interval": "Ripeti ogni",
        "maxRepeats": "Ripetizioni massime",
        "maxRepeatsHelp": "0 significa continuare a ripetere finché l'allarme o l'incidente non è risolto."
      },
      "warning": {
        "title": "Usa l'escalation con attenzione",
        "body": "L'escalation può avvisare altre persone o far partire automazioni esterne se un allarme o un incidente SOS resta irrisolto. Prova il flusso e assicurati che i destinatari capiscano cosa significa il messaggio.",
        "silentDuress": "Se si esegue l'escalation di una coercizione silenziosa, lo stato di emergenza può essere rivelato a più destinatari o automazioni. Esegui l'escalation solo verso destinazioni fidate.",
        "autoReset": "Queste modalità ripristinano l'allarme prima che il ritardo termini, quindi l'escalation non avviene mai: {modes}. Usa un ritardo più breve o disattiva «Ripristino automatico dopo la durata» per queste modalità."
      },
      "test": {
        "alarmNotification": "Prova la notifica di escalation dell'allarme",
        "sosNotification": "Prova la notifica di escalation SOS",
        "event": "Genera un evento di escalation di prova",
        "success": "Prova di escalation inviata.",
        "failed": "Prova di escalation non riuscita."
      },
      "history": {
        "alarmScheduled": "Escalation dell'allarme pianificata",
        "alarmCancelled": "Escalation dell'allarme annullata",
        "alarmSent": "Escalation dell'allarme inviata",
        "sosScheduled": "Escalation SOS pianificata",
        "sosCancelled": "Escalation SOS annullata",
        "sosSent": "Escalation SOS inviata"
      },
      "events": {
        "alarmEscalated": "Allarme: escalation",
        "sosEscalated": "Escalation SOS eseguita"
      },
      "errors": {
        "noTargets": "Scegli le destinazioni di escalation oppure attiva l'evento di Home Assistant.",
        "invalidDelay": "Il ritardo di escalation deve essere di almeno 60 secondi.",
        "targetMissing": "Una o più destinazioni di escalation non esistono più."
      },
      "people": "Persone"
    },
    "settingsSave": {
      "saved": "Salvato",
      "unsaved": "{{count}} modifiche non salvate",
      "unsaved_one": "{{count}} modifica non salvata",
      "saving": "Salvataggio...",
      "discard": "Annulla modifiche",
      "retry": "Riprova",
      "failed": "Salvataggio non riuscito",
      "failedWithReason": "Salvataggio non riuscito: {{reason}}",
      "configLockRequired": "Sblocco necessario",
      "conflict": "Le impostazioni sono state modificate altrove. Aggiorna e controlla prima di salvare.",
      "partialFailure": "Non è stato possibile salvare alcune impostazioni.",
      "reloaded": "Impostazioni salvate e aggiornate.",
      "noPendingChanges": "Nessuna modifica in sospeso",
      "discardConfirm": "Annullare {{count}} modifiche non salvate?",
      "discardConfirm_one": "Annullare {{count}} modifica non salvata?",
      "leaveConfirm": "Alcune modifiche non risultano ancora confermate come salvate. Uscire comunque?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Attività e cronologia",
        "description": "Comprime le raffiche ripetute di PIR o movimento in un'unica sessione di attività leggibile nel Riepilogo, nella Cronologia e nella Smart Alarm Card. La diagnostica RF Bridge grezza e la valutazione dell'attivazione dell'allarme non cambiano.",
        "enabled": {
          "label": "Comprimi l'attività di movimento ripetuta",
          "description": "Se attivo, gli eventi di movimento ripetuti dello stesso sensore vengono mostrati come una breve sessione invece che come molte righe duplicate."
        },
        "viewMode": {
          "label": "Vista predefinita dell'attività",
          "description": "La vista raggruppata mantiene leggibile la cronologia normale. La vista grezza resta disponibile tramite l'API delle attività con view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sessioni raggruppate",
        "raw": "Eventi grezzi"
      },
      "types": {
        "pir": "Movimento PIR",
        "motion": "Movimento",
        "door": "Porta",
        "contact": "Contatto",
        "window": "Finestra",
        "generic": "Attività generica"
      },
      "typeHelp": {
        "pir": "Attivato per impostazione predefinita per le comuni raffiche dei PIR.",
        "motion": "Attivato per impostazione predefinita per gli eventi di tipo movimento.",
        "door": "Disattivato per impostazione predefinita, così la cronologia di apertura/chiusura resta esatta.",
        "contact": "Disattivato per impostazione predefinita, così le transizioni dei contatti restano esatte.",
        "window": "Disattivato per impostazione predefinita, così la cronologia di apertura/chiusura delle finestre resta esatta.",
        "generic": "Disattivato per impostazione predefinita per attività sconosciute o miste."
      },
      "fields": {
        "gapSeconds": "Avvia una nuova sessione dopo",
        "gapSecondsHelp": "Se lo stesso sensore segnala di nuovo dopo questo numero di secondi, mostralo come una nuova riga di attività.",
        "maxSessionSeconds": "Sessione raggruppata massima",
        "maxSessionSecondsHelp": "Tempo massimo che una sessione compressa può coprire prima che gli eventi successivi avviino una nuova sessione."
      },
      "sensor": {
        "title": "Raggruppamento delle attività",
        "description": "Sostituisce il raggruppamento delle attività solo per questo sensore. L'attivazione dell'allarme usa comunque subito il primo evento.",
        "modes": {
          "default": "Usa l'impostazione predefinita del sistema",
          "enabled": "Raggruppa sempre questo sensore",
          "disabled": "Non raggruppare mai questo sensore"
        }
      },
      "card": {
        "repeatCount": "{{count}} eventi",
        "repeatCount_one": "{{count}} evento"
      },
      "history": {
        "session": "Sessione di attività",
        "sessionSummary": "{{count}} eventi grezzi in {{seconds}} s",
        "sessionSummary_one": "{{count}} evento grezzo in {{seconds}} s",
        "started": "Iniziata",
        "ended": "Terminata"
      },
      "defaults": {
        "title": "Regola di raggruppamento predefinita",
        "description": "Questi tempi sono usati da ogni tipo di attività impostato per usare la regola predefinita."
      },
      "overrides": {
        "title": "Regole per tipo di sensore",
        "description": "Scegli quali tipi di attività vengono raggruppati. Apri una riga solo quando quel tipo richiede tempi personalizzati.",
        "effectiveTiming": "intervallo {{gap}} s · massimo {{max}} s"
      },
      "status": {
        "enabled": "Attivato",
        "disabled": "Disattivato",
        "default": "Usa l'impostazione predefinita",
        "custom": "Tempi personalizzati"
      },
      "override": {
        "edit": "Modifica",
        "close": "Chiudi",
        "done": "Fatto",
        "reset": "Ripristina l'impostazione predefinita",
        "policy": "Regola",
        "defaultDescription": "Questo tipo usa l'impostazione predefinita globale: {{gap}} s prima di una nuova sessione e {{max}} s di durata massima della sessione.",
        "disabledDescription": "Questo tipo di attività resta esatto e non viene raggruppato.",
        "modes": {
          "default": "Usa l'impostazione predefinita",
          "custom": "Personalizzato",
          "disabled": "Disattivato"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Attivo",
        "off": "Disattivato",
        "action": "? Guida",
        "close": "Chiudi la guida",
        "open": {
          "zones": "Apri Zone",
          "system": "Apri Sistema",
          "devices": "Apri Dispositivi",
          "sensors": "Apri Sensori",
          "esphome_manager": "Apri Gestione ESPHome",
          "notifications": "Apri Notifiche",
          "sos": "Apri SOS / Coercizione",
          "mqtt_manager": "Apri Gestione MQTT",
          "alarm_card": "Apri Scheda allarme",
          "modes": "Apri Modalità"
        },
        "contents": "Contenuti della guida",
        "related": "Impostazioni correlate",
        "currentSnapshot": "Riepilogo della configurazione attuale",
        "readOnly": "Questa guida è di sola lettura. Aprirla non invia né ritarda le modifiche alla configurazione."
      },
      "users": {
        "snapshot": {
          "total": "Utenti",
          "lockout": "Blocco del PIN",
          "enabled": "Utenti abilitati",
          "temporary": "Pianificazioni di accesso temporaneo"
        },
        "title": "Guida agli utenti",
        "sections": {
          "troubleshooting": {
            "title": "Risoluzione dei problemi",
            "bullet1": "PIN rifiutato: conferma il PIN corretto dell'utente, la finestra temporanea e lo stato attuale del blocco.",
            "bullet3": "Impronta digitale o RFID mancante: conferma che il dispositivo ESPHome gestito e il servizio di registrazione siano disponibili.",
            "body": "Quando l'accesso è negato, controlla in quest'ordine account, pianificazione, ruolo, credenziale, lettore e stato del blocco.",
            "bullet5": "Accesso inatteso: disabilita prima l'utente, poi controlla ogni credenziale e l'attività recente prima di riabilitare qualsiasi cosa.",
            "bullet2": "Tag ignorato: conferma che la registrazione sia completata, che l'alias sia abilitato e che il lettore configurato abbia ricevuto una scansione non retained.",
            "bullet4": "Azione negata dopo l'identificazione: la credenziale ha funzionato, ma il ruolo dell'utente o la politica delle azioni consentite non ha permesso l'azione richiesta."
          },
          "testing": {
            "title": "Provare l'accesso in sicurezza",
            "bullet1": "Conferma che l'utente sia abilitato e che lo stato dell'accesso temporaneo sia Attivo o Illimitato.",
            "bullet4": "Revoca la credenziale di prova dopo la verifica, se non è destinata a un uso continuo.",
            "bullet2": "Inserisci una modalità di prova a basso rischio, poi verifica che l'utente previsto possa disinserire quando il suo ruolo lo consente.",
            "bullet3": "Prova una credenziale alla volta e controlla l'attività dell'utente o la diagnostica per l'identità risolta.",
            "warning": "Non provare il blocco, la coercizione o il comportamento SOS senza avvisare le altre persone che potrebbero ricevere notifiche di emergenza.",
            "body": "Prova nuovi utenti e credenziali con l'allarme disinserito e con un altro metodo di disinserimento controllato da un amministratore a disposizione."
          },
          "roles": {
            "title": "Ruoli e permessi",
            "bullet2": "Utente: inserire e disinserire tramite i percorsi di controllo RUBISE approvati.",
            "body": "I ruoli Amministratore, Utente e Ospite hanno volutamente poteri diversi. I profili amministratore possono cambiare ogni impostazione e aprire la configurazione dall'app. Per l'uso quotidiano, assegna un profilo Utente.",
            "warning": "Scegli il ruolo meno potente che supporti comunque la routine normale della persona.",
            "bullet1": "Amministratore: inserire, disinserire, cambiare i PIN e configurare le impostazioni protette dei tempi.",
            "bullet3": "Ospite: solo inserimento. Un Ospite non può disinserire, a meno che una futura politica esplicita non cambi il ruolo o l'implementazione.",
            "example": "Esempio: un membro del nucleo familiare che usa normalmente l'allarme ha il ruolo Utente. Un visitatore per un breve periodo, che deve solo mettere in sicurezza la proprietà, può avere il ruolo Ospite."
          },
          "examples": {
            "title": "Schemi di configurazione comuni",
            "bullet3": "Visita breve: ruolo Ospite con una finestra di accesso temporaneo limitata.",
            "body": "Costruisci l'accesso intorno a persone e responsabilità, non intorno ai dispositivi.",
            "bullet1": "Residente principale: ruolo Utente, PIN univoco e, se vuoi, tag personale o impronta digitale.",
            "bullet2": "Responsabile del sistema: ruolo Amministratore con un PIN robusto usato solo per la configurazione protetta.",
            "bullet4": "Tag smarrito: revoca o elimina quell'alias, poi registra un sostituto senza cambiare il PIN dell'utente.",
            "example": "Quando una credenziale viene smarrita, rimuovi solo quella credenziale, a meno che non debba cessare tutto l'accesso della persona."
          },
          "temporary": {
            "title": "Accesso temporaneo e con scadenza",
            "bullet2": "Quando l'accesso temporaneo è abilitato, l'ora di fine è obbligatoria.",
            "bullet3": "Le notifiche facoltative di inizio, preavviso di scadenza e scadenza usano il normale instradamento delle notifiche.",
            "bullet1": "Gli orari sono memorizzati in modo sicuro e mostrati con il fuso orario configurato di Home Assistant e il formato dell'ora di RUBISE.",
            "example": "Esempio: crea un Ospite il cui accesso inizia prima di una visita programmata e scade poco dopo. Prova la credenziale mentre la finestra è attiva.",
            "body": "L'accesso temporaneo aggiunge a un utente una finestra con inizio e fine, senza creare un motore di allarme separato. Prima della finestra l'accesso è pianificato; durante, le credenziali funzionano normalmente; dopo, l'autorizzazione è negata."
          },
          "overview": {
            "title": "Come funzionano utenti e autorizzazioni",
            "bullet1": "Usa un utente per persona, così attività e decisioni di accesso restano comprensibili.",
            "bullet3": "Le modifiche alle impostazioni protette degli utenti seguono la politica del Blocco della configurazione esistente.",
            "bullet2": "Usa nomi descrittivi, ma non inserire mai un PIN o un valore grezzo di credenziale in un nome o in un'etichetta.",
            "body2": "Disabilitare un utente nega tutte le credenziali associate a quell'utente. Una credenziale non concede mai più permessi del suo proprietario.",
            "body": "Un utente RUBISE rappresenta una persona o un'identità di accesso. Il ruolo definisce quali azioni sull'allarme sono consentite, mentre ogni PIN, tag, credenziale RFID o impronta digitale dimostra quale utente richiede l'azione."
          },
          "lockout": {
            "title": "Blocco del PIN e tentativi falliti",
            "bullet3": "Il rifiuto da parte del lettore di credenziali è tenuto separato dal conteggio degli errori di PIN.",
            "bullet1": "Un'autenticazione con PIN riuscita azzera lo stato accumulato di escalation del blocco.",
            "bullet2": "Le impostazioni numeriche vuote o non valide vengono rifiutate invece di sostituire in silenzio i valori salvati.",
            "warning": "Non disabilitare il blocco solo per rendere più facili le prove. Usa invece un utente di prova dedicato e conferma il PIN salvato.",
            "body": "Il blocco del PIN rallenta i ripetuti tentativi con PIN errato. Dopo la soglia di errori configurata, RUBISE blocca l'autenticazione con PIN per la durata iniziale; i blocchi successivi diventano più lunghi con il moltiplicatore di escalation."
          },
          "credentials": {
            "title": "PIN, tag, RFID e impronte digitali",
            "bullet2": "La registrazione di RFID e impronte digitali usa il pannello ESPHome gestito selezionato, quando è supportato.",
            "warning": "Prima di accettare una nuova credenziale, conferma il lettore e l'utente mostrati nel pannello di registrazione.",
            "bullet1": "La registrazione di un tag richiede il lettore previsto e scansioni di verifica corrispondenti prima della conferma.",
            "bullet3": "Disabilitare o revocare una credenziale non disabilita automaticamente l'utente né le sue altre credenziali.",
            "bullet4": "Lettori sconosciuti, credenziali sconosciute e scansioni MQTT retained rifiutate non contano come tentativi di PIN falliti.",
            "example": "Esempio: un utente può avere un PIN per il tastierino e un alias di tag per un lettore a parete. Entrambi corrispondono agli stessi permessi e alla stessa identità di attività dell'utente.",
            "body": "Un PIN viene verificato da RUBISE e non viene mai mostrato dopo il salvataggio. Tag e credenziali hardware sono conservati come identità protette o alias mascherati, non come valori grezzi esposti."
          }
        },
        "intro": "Comprendi ruoli, PIN, accesso temporaneo e credenziali che identificano le persone presso RUBISE Home Alarm.",
        "safetyNote": "Le credenziali autorizzano le azioni sull'allarme. Disabilita subito un account o una credenziale quando l'accesso deve cessare; non condividere i PIN degli amministratori."
      },
      "modes": {
        "title": "Guida alle modalità",
        "snapshot": {
          "zones": "Zone con nome",
          "enabled": "Modalità abilitate",
          "sensors": "Sensori noti",
          "total": "Modalità supportate"
        },
        "sections": {
          "troubleshooting": {
            "title": "Risoluzione dei problemi",
            "bullet3": "Ritardo sbagliato: controlla la personalizzazione per zona prima del ritardo di ingresso valido per tutta la modalità.",
            "bullet5": "Una nuova zona è attiva inaspettatamente: salva un'impostazione esplicita della zona in ogni modalità interessata.",
            "body": "Quando una modalità si comporta in modo inatteso, confronta i livelli di sensore, zona, esclusione e tempi.",
            "bullet4": "L'allarme si è ripristinato inaspettatamente: controlla se il ripristino automatico dell'attivazione è abilitato e qual è la sua durata.",
            "bullet1": "Modalità mancante: conferma che sia abilitata; le modalità disabilitate nascoste possono anche essere escluse dalle impostazioni dell'interfaccia.",
            "bullet2": "Il sensore non ha attivato l'allarme: conferma che il sensore sia abilitato, non solo avviso, non escluso e in una zona attiva."
          },
          "testing": {
            "title": "Provare una modalità in sicurezza",
            "bullet4": "Disinserisci durante un ritardo di ingresso e conferma che non segua alcun evento In allarme.",
            "bullet1": "Conferma che la modalità sia abilitata e annota i suoi ritardi di uscita, di ingresso e per zona.",
            "warning": "Avvisa i membri del nucleo familiare e disabilita le azioni delle sirene quando serve una prova silenziosa.",
            "body": "Usa una verifica guidata e controllata, con le notifiche e una credenziale di disinserimento nota a disposizione.",
            "bullet2": "Inserisci la modalità e verifica che il conto alla rovescia di Inserimento termini prima che compaia lo stato protetto.",
            "bullet3": "Attiva un sensore di ogni zona attiva e conferma il comportamento previsto, In attesa o In allarme.",
            "bullet5": "Controlla la Cronologia dell'allarme e la Cronologia delle notifiche per gli eventi distinti del ciclo di ritardo di ingresso e di attivazione."
          },
          "overview": {
            "title": "Cosa controlla una modalità di inserimento",
            "bullet1": "Le modalità disattivate restano configurate ma non possono avviare un nuovo passaggio di inserimento.",
            "bullet3": "Un allarme già inserito va disinserito prima di poter selezionare un'altra modalità.",
            "bullet2": "Un ritardo di uscita pari a zero inserisce subito; un ritardo positivo porta prima nello stato Inserimento.",
            "body2": "La chiave tecnica stabile della modalità non cambia quando personalizzi la sua etichetta visualizzata, perciò automazioni e riferimenti memorizzati restano compatibili.",
            "body": "Una modalità di inserimento è una politica di protezione salvata. Controlla se la modalità è disponibile, la sua etichetta visualizzata, quali zone partecipano, quali sensori sono esclusi e come si comportano i tempi di uscita, ingresso e attivazione."
          },
          "zones": {
            "title": "Zone ed esclusioni dei sensori",
            "bullet4": "Escludere un sensore prevale sulla sua zona attiva per quella modalità.",
            "bullet3": "Disabilitare una zona impedisce ai suoi sensori di attivare quella modalità.",
            "bullet2": "Non assegnati è un vero gruppo di politica per i sensori che non appartengono a una zona con nome.",
            "bullet1": "Una zona non ancora memorizzata nella configurazione di una vecchia modalità è considerata attiva per impostazione predefinita.",
            "warning": "Dopo aver aggiunto, spostato, rinominato o eliminato zone, apri ogni modalità abilitata e verifica l'appartenenza alle zone e i ritardi.",
            "body": "Le zone sono gruppi di protezione ampi. Le esclusioni dei sensori sono eccezioni mirate all'interno di una modalità. Usa le zone per la struttura normale e le esclusioni solo per differenze volute sul singolo sensore."
          },
          "examples": {
            "title": "Esempi di modalità e casi limite",
            "bullet3": "Notte: movimento selezionato al piano di sotto escluso, mentre le aperture esterne restano attive.",
            "bullet1": "Casa: ingresso e perimetro attivi, movimento interno inattivo, porta d'ingresso con ritardo.",
            "bullet2": "Fuori casa: ingresso, perimetro e interni attivi, con tempo di uscita sufficiente per uscire in sicurezza.",
            "body": "Tratta ogni modalità come un elenco di controllo indipendente, senza dare per scontato che una modalità erediti da un'altra.",
            "bullet4": "Sensore aperto all'inserimento: la normale convalida dell'inserimento può bloccare o segnalare la condizione secondo la politica attuale.",
            "example": "Un sensore spostato in una nuova zona può diventare attivo nelle modalità in cui quella zona non ha ancora un'impostazione salvata. Controlla la modalità invece di fidarti della vecchia assegnazione di zona."
          },
          "evaluation": {
            "title": "Come vengono valutati gli eventi dei sensori",
            "bullet2": "Un sensore elencato tra le esclusioni della modalità viene ignorato per quella modalità.",
            "bullet1": "Il sensore gestito deve essere abilitato e idoneo all'attivazione dell'allarme.",
            "bullet5": "Un evento duplicato o successivo non può aggirare le regole canoniche dello stato dell'allarme.",
            "bullet3": "La zona con nome del sensore, o Non assegnati se non ne ha, deve essere attiva nella modalità.",
            "bullet4": "Viene applicata la personalizzazione dei tempi della zona; altrimenti si usano il tipo di attivazione e il ritardo di ingresso della modalità.",
            "body": "RUBISE valuta un evento di un sensore gestito in un ordine fisso, prima di avviare un ritardo di ingresso o un'attivazione.",
            "example": "Esempio: un sensore di porta abilitato in una zona Ingresso attiva, con un ritardo personalizzato della zona di 30 secondi, passa a In attesa per 30 secondi, anche se il valore predefinito della modalità è immediato."
          },
          "settings": {
            "title": "Etichette, ritardi e comportamento di attivazione",
            "bullet1": "Il comportamento di attivazione immediata non usa alcun preavviso di ingresso per la zona interessata.",
            "bullet3": "Con il ripristino automatico disattivato, In allarme resta attivo fino a un disinserimento autorizzato.",
            "bullet4": "I tempi specifici della zona possono usare il valore predefinito della modalità, forzare il comportamento immediato o definire un ritardo personalizzato.",
            "bullet2": "Il comportamento con ritardo di ingresso passa prima a In attesa, poi attiva l'allarme solo se non viene disinserito in tempo.",
            "warning": "Un ritardo di ingresso breve riduce il tempo di risposta. Un ritardo lungo lascia più tempo prima che l'allarme si attivi completamente.",
            "body": "Il ritardo di uscita controlla per quanto l'inserimento resta in attesa. Il ritardo di ingresso controlla il periodo di preavviso prima che un evento protetto diventi un'attivazione. La durata dell'allarme si applica solo quando il ripristino automatico dell'attivazione è abilitato."
          },
          "types": {
            "title": "Casa, Fuori casa, Notte, Vacanza e Bypass personalizzato",
            "bullet3": "Inserisci (notte) si può adattare alle zone notte e al comportamento degli ingressi durante la notte.",
            "warning": "I nomi delle modalità sono solo indicativi. Controlla le zone attive mostrate in ogni scheda delle modalità.",
            "bullet4": "Inserisci (vacanza) può usare una protezione più rigorosa o di durata maggiore per una proprietà vuota.",
            "bullet1": "Inserisci (casa) di solito protegge ingressi e sensori perimetrali mentre le persone restano dentro.",
            "bullet5": "Inserisci (bypass personalizzato) è una politica esplicita aggiuntiva, non un'eccezione temporanea automatica.",
            "bullet2": "Inserisci (fuori casa) di solito comprende anche i sensori di movimento interni, oltre a ingressi e sensori perimetrali.",
            "body": "RUBISE supporta cinque modalità stabili: Inserisci (casa), Inserisci (fuori casa), Inserisci (notte), Inserisci (vacanza) e Inserisci (bypass personalizzato). I nomi descrivono l'uso previsto, ma la protezione effettiva deriva dalla configurazione salvata di zone e tempi."
          }
        },
        "intro": "Scopri come ogni modalità di inserimento sceglie zone, ritardi ed eccezioni dei sensori prima che l'allarme possa attivarsi.",
        "safetyNote": "Le modifiche alle modalità influiscono sui futuri inserimenti e sulle decisioni di attivazione. Prova le modifiche con il sistema disinserito e verifica ogni ingresso protetto prima di affidartici."
      },
      "zones": {
        "title": "Guida alle zone",
        "snapshot": {
          "named": "Zone con nome",
          "empty": "Zone vuote",
          "assigned": "Sensori assegnati",
          "unassigned": "Sensori non assegnati"
        },
        "sections": {
          "overview": {
            "title": "Cosa fanno le zone",
            "bullet2": "Una zona può essere vuota mentre i dispositivi vengono pianificati o sostituiti.",
            "bullet3": "Gli avvisi dei sensori e le sorgenti solo avviso sono separati dalla normale valutazione dell'attivazione per zona.",
            "body2": "I nomi delle zone sono per le persone; RUBISE mantiene una chiave interna stabile della zona quando rinomini una zona esistente.",
            "bullet1": "Usa zone che corrispondano al comportamento di protezione, come Ingresso, Perimetro, Interni, oppure un piano o un'area.",
            "body": "Una zona raggruppa sensori di allarme gestiti, così ogni modalità può abilitare il gruppo e applicare un'unica politica dei tempi. Un sensore può appartenere a una sola zona con nome alla volta."
          },
          "troubleshooting": {
            "title": "Risoluzione dei problemi",
            "bullet1": "Sensore mancante: conferma che esista e sia abilitato in Sensori prima di assegnarlo.",
            "bullet5": "Nomi che sembrano duplicati: confronta gli ID dei sensori gestiti in Sensori prima di cambiare l'appartenenza.",
            "bullet3": "Una zona eliminata influisce ancora sul riepilogo di una modalità: apri e salva la modalità per rimuovere o sostituire i riferimenti obsoleti ai tempi.",
            "bullet4": "Il sensore attiva l'allarme pur ritenendolo non protetto: controlla la politica della zona di destinazione o di Non assegnati e le esclusioni della modalità.",
            "bullet2": "Il sensore compare in più politiche: controlla tutte le sue appartenenze a zone normali e le zone attive nella modalità attuale.",
            "body": "Quando un sensore compare in una politica sbagliata, parti dal suo ID di sensore gestito, controlla ogni zona normale che lo contiene, poi verifica quali di quelle zone sono attive nella modalità."
          },
          "unassigned": {
            "title": "Sensori non assegnati",
            "bullet1": "Ogni modalità può proteggere o ignorare Non assegnati in modo indipendente.",
            "bullet2": "Eliminare una zona con nome sposta automaticamente i suoi sensori precedenti in Non assegnati.",
            "bullet3": "I nuovi sensori restano Non assegnati finché non li sposti tu in una zona con nome.",
            "warning": "Non presumere che un sensore non assegnato venga ignorato. La politica predefinita della modalità può proteggere Non assegnati.",
            "body": "Non assegnati è il gruppo calcolato dei sensori gestiti che non appartengono ad alcuna zona con nome. Non è una zona memorizzata che si possa rinominare o eliminare."
          },
          "testing": {
            "title": "Provare le modifiche alle zone in sicurezza",
            "bullet1": "Espandi ogni zona e conferma che ogni sensore compaia esattamente una volta.",
            "bullet3": "Apri ogni modalità abilitata e conferma le zone attive e i ritardi per zona.",
            "bullet2": "Controlla nell'elenco Non assegnati i sensori spostati da un'eliminazione o da una modifica incompleta.",
            "bullet4": "Inserisci una modalità di prova controllata e attiva un sensore rappresentativo per ogni zona modificata.",
            "bullet5": "Conferma il ritardo di ingresso o l'attivazione immediata prevista, poi disinserisci con una credenziale autorizzata.",
            "body": "Dopo aver modificato le zone, verifica la politica risultante dalle pagine Zone e Modalità prima di inserire normalmente."
          },
          "membership": {
            "title": "Aggiungere, rinominare, spostare ed eliminare",
            "bullet3": "Eliminare rimuove la zona con nome e lascia i suoi sensori in Non assegnati.",
            "bullet1": "Rinominare mantiene la chiave interna esistente della zona e l'appartenenza dei sensori.",
            "bullet4": "Eliminare una zona non elimina i suoi sensori né la loro cronologia delle attività.",
            "bullet2": "Spostare un sensore cambia la politica della zona e il ritardo per zona applicati agli eventi futuri.",
            "warning": "L'eliminazione attuale non riscrive automaticamente ogni riferimento ai ritardi salvato nelle modalità. Dopo l'eliminazione, controlla e salva le modalità interessate.",
            "body": "Aggiungere o modificare una zona rivendica i sensori selezionati. Se un sensore selezionato apparteneva a un'altra zona, RUBISE lo rimuove dalla vecchia zona, così viene mantenuta l'appartenenza di un sensore a una sola zona."
          },
          "modeImpact": {
            "title": "Come le modifiche alle zone influiscono sulle modalità",
            "bullet3": "Una zona rinominata mantiene la sua politica perché la chiave interna non cambia.",
            "bullet2": "Una zona appena creata, senza un'impostazione esplicita in una modalità più vecchia, viene trattata come attiva.",
            "bullet4": "Una zona eliminata scompare dall'interfaccia Zone; i suoi sensori seguono la politica di Non assegnati.",
            "bullet1": "Un sensore spostato in un'altra zona segue subito la politica di modalità della zona di destinazione.",
            "example": "Esempio: spostare un sensore di movimento interno in Ingresso può dargli un ritardo di ingresso in modalità Fuori casa, se Ingresso ha una personalizzazione con ritardo.",
            "body": "Le modalità memorizzano le zone attive scelte e i ritardi facoltativi in base alla chiave stabile della zona. Cambiare l'appartenenza può quindi cambiare la protezione senza modificare la scheda della modalità."
          },
          "behavior": {
            "title": "Sempre attiva e conferma con due sensori",
            "body": "Ogni zona ha due comportamenti facoltativi sotto Comportamento della zona nella finestra della zona.",
            "bullet1": "Sempre attiva (24 ore): i sensori della zona attivano subito l'allarme in ogni stato, compresi Disinserito e i ritardi di uscita o di ingresso. Nessuna modalità, eccezione o esclusione per sensore aperto può metterli a tacere.",
            "bullet2": "Usa Sempre attiva per i sensori di gas, acqua o manomissione che devono far suonare la sirena. Senza questa opzione, quei sensori inviano solo il loro avviso del sensore mentre l'allarme è disinserito.",
            "bullet3": "Richiede un secondo sensore: un singolo scatto non attiva l'allarme. Anche un sensore diverso della stessa zona deve scattare entro la finestra (da 10 a 600 secondi). Uno scatto non confermato viene solo registrato nella cronologia.",
            "bullet4": "La conferma richiede almeno due sensori e non può essere combinata con Sempre attiva. Un sensore che si trova anche in una zona senza conferma attiva comunque l'allarme da solo.",
            "warning": "Una zona Sempre attiva suona giorno e notte, anche quando sei in casa e l'allarme è disinserito. Un singolo contatto di porta in una zona con conferma non attiva mai l'allarme da solo."
          },
          "examples": {
            "title": "Disposizioni pratiche e casi limite",
            "bullet1": "Ingresso: porte usate per il normale arrivo, spesso con un ritardo di ingresso.",
            "bullet2": "Perimetro: finestre e aperture esterne che possono attivare subito l'allarme.",
            "bullet3": "Interni: sensori di movimento di solito attivi in Fuori casa e inattivi in Casa.",
            "bullet4": "Non assegnati: area di sosta temporanea che va comunque controllata in ogni modalità.",
            "body": "Preferisci poche zone orientate al comportamento a molte stanze con politiche identiche.",
            "example": "Se una finestra richiede un comportamento diverso dal resto del Perimetro, usa un'esclusione del sensore nella modalità oppure una zona distinta, ma solo quando la differenza è voluta e mantenuta."
          }
        },
        "intro": "Organizza i sensori gestiti in gruppi di protezione con nome e comprendi come le modifiche alle zone influiscono sulle modalità di inserimento.",
        "safetyNote": "Le zone organizzano le decisioni dell'allarme; non sostituiscono l'abilitazione dei sensori, le esclusioni delle modalità né i tempi specifici di ogni modalità.",
        "modeReviewWarning": "Importante: dopo qualsiasi modifica all'appartenenza, al nome o all'eliminazione di una zona, controlla ogni modalità abilitata. La politica di una zona nuova o non assegnata può essere attiva per impostazione predefinita, e i riferimenti ai tempi di una zona eliminata possono restare nei dati salvati della modalità finché la modalità non viene aggiornata."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Avviso",
          "critical": "Critico",
          "emergency": "Emergenza"
        },
        "snapshot": {
          "total": "Regole",
          "enabled": "Regole abilitate",
          "recent": "Avvisi recenti",
          "disabled": "Regole disabilitate",
          "scheduled": "Regole pianificate",
          "severity": "Gravità predefinita"
        },
        "related": {
          "rules": "Apri Regole",
          "zones": "Apri Zone",
          "sensors": "Apri Sensori",
          "recent": "Apri Avvisi recenti",
          "notifications": "Apri Notifiche",
          "settings": "Apri le impostazioni degli avvisi dei sensori",
          "messageEditor": "Apri Editor dei messaggi",
          "history": "Apri Cronologia delle notifiche"
        },
        "sections": {
          "tutorials": {
            "title": "12. Esercitazioni",
            "bullet1": "Conferma che Prova compaia nella Cronologia delle notifiche.",
            "bullet3": "Ripeti durante la pausa e verifica che non venga inviato un secondo avviso.",
            "bullet4": "Usa una breve finestra temporanea di pianificazione per verificare il comportamento dentro e fuori da essa.",
            "bullet2": "Conferma che l'attivazione reale compaia sia nella Cronologia delle notifiche sia in Avvisi recenti.",
            "example": "Per il contatto di una cassetta della posta, scegli la sorgente del contatto, la gravità Info, Sempre, un dispositivo personale e la notifica di chiusura disattivata.",
            "body": "Parti da una sorgente a basso rischio e da un dispositivo noto. Salva una regola Info sempre attiva con una pausa breve, usa Prova, poi esegui un'attivazione reale mentre l'allarme è disinserito."
          },
          "edgeCases": {
            "title": "14. Casi limite",
            "bullet1": "Le sorgenti disabilitate o non disponibili non producono un avviso né cambiano lo stato dell'allarme.",
            "bullet2": "Le modifiche all'appartenenza alle zone hanno effetto durante l'esecuzione; le zone vuote o eliminate non possono scattare.",
            "bullet3": "Una destinazione eliminata o un gruppo vuoto può non lasciare alcuna destinazione abilitata, quindi non si dichiara alcun invio.",
            "warning": "Un allarme inserito può elaborare in modo indipendente la stessa sorgente secondo la sua normale politica di modalità.",
            "bullet4": "Un errore di notifica non cambia mai lo stato dell'allarme e gli altri dispositivi risolti vengono comunque tentati in sequenza.",
            "bullet5": "Regole, impostazioni, Avvisi recenti e date e ore della pausa sono memorizzati nell'archivio degli avvisi dei sensori; la pulizia della conservazione continua ad applicarsi.",
            "body": "Gli eventi gestiti vengono valutati come attività; gli eventi inattivi espliciti e gli stati inattivi vengono ignorati. I sensori binari di Home Assistant scattano solo con una vera transizione da un valore inattivo al valore attivo configurato, non continuamente mentre sono attivi."
          },
          "events": {
            "title": "11. Eventi di Home Assistant",
            "warning": "Evita i cicli di automazione che cambiano ripetutamente la stessa sorgente. Aggiungi condizioni e una pausa adeguata.",
            "bullet2": "È pensato per le automazioni avanzate di Home Assistant. Per eseguire azioni da RUBISE stesso, collega la regola a una Reazione dell'allarme; gli avvisi dei sensori non eseguono altre azioni.",
            "bullet1": "L'evento contiene metadati ripuliti di regola, sorgente, sensore, zona, gravità, pianificazione e destinazioni, dove disponibili.",
            "body": "Quando la pubblicazione globale degli eventi e l'opzione evento della regola sono abilitate, RUBISE genera rubise_home_alarm_sensor_alert dopo aver registrato l'avviso idoneo."
          },
          "uses": {
            "title": "13. Usi comuni",
            "bullet4": "Cancello: contatto, Sempre, pausa di 30 secondi.",
            "bullet3": "Armadietto dei medicinali: contatto, Sempre, dispositivo di chi assiste, Avviso.",
            "bullet1": "Capanno sul retro: movimento, Sempre, dispositivo del proprietario, Avviso, pausa di 5 minuti.",
            "bullet2": "Garage separato: zona, 22:00-07:00, gruppo sicurezza, Avviso, pausa di 2 minuti.",
            "bullet5": "Porta del congelatore: sensore binario template che si attiva solo dopo la durata di apertura desiderata.",
            "body": "Scegli una gravità e una pausa in base al costo dell'attività ripetuta, non all'importanza del nome della stanza."
          },
          "recent": {
            "title": "9. Avvisi recenti",
            "bullet1": "Non è la Cronologia dell'allarme, né la Cronologia delle notifiche, né un archivio di controllo permanente.",
            "bullet2": "I giorni di conservazione e il numero massimo di voci si controllano in Impostazioni e vengono ripuliti automaticamente.",
            "bullet3": "Svuota Avvisi recenti rimuove solo questo feed, non le regole, i sensori, le date e ore della pausa, la Cronologia dell'allarme né la Cronologia delle notifiche.",
            "body": "Avvisi recenti è un breve feed di esecuzione degli avvisi dei sensori reali che hanno superato corrispondenza della sorgente, pianificazione, pausa e risoluzione delle destinazioni. Può mostrare regola, sorgente, zona, gravità, riepilogo delle destinazioni e ora."
          },
          "testing": {
            "title": "15. Prove sicure",
            "bullet1": "Usa un dispositivo di prova e la gravità Info o Avviso.",
            "bullet4": "Prova una pianificazione notturna vicino al suo inizio, a mezzanotte e alla fine.",
            "bullet3": "Ripeti dentro e oltre la pausa per verificare i limiti della soppressione.",
            "bullet2": "Con l'allarme disinserito, attiva la sorgente e conferma che l'allarme principale resti Disinserito.",
            "bullet5": "Prova un'interazione con l'allarme inserito solo dopo aver controllato sirene, escalation, reazioni e un metodo affidabile di disinserimento.",
            "warning": "Avvisa le persone che potrebbero ricevere notifiche di sicurezza prima di provare il comportamento Critico, Emergenza o con allarme inserito.",
            "body": "Prova prima l'instradamento, poi l'attivazione reale, la pausa, la pianificazione e infine l'interazione con l'allarme in un ambiente controllato."
          },
          "creating": {
            "title": "4. Creare una regola",
            "bullet2": "Scegli la gravità Info, Avviso, Critico o Emergenza.",
            "bullet1": "Seleziona uno o più dispositivi o gruppi di notifica abilitati.",
            "bullet3": "Scegli Sempre, Pianificato o Disattivato e configura una pausa tra gli avvisi.",
            "bullet4": "I controlli facoltativi comprendono un evento di Home Assistant e il posizionamento solo avviso, dove il tipo di sorgente lo supporta.",
            "bullet5": "Salva, poi usa Prova per verificare l'instradamento e la resa del messaggio senza simulare un cambio di stato del sensore.",
            "example": "Un nome chiaro come Capanno sul retro è più facile da diagnosticare del modello di un dispositivo o di un ID entità interno.",
            "body": "Apri Regole, scegli Aggiungi regola di avviso, dalle un nome basato sullo scopo, poi seleziona Sensore gestito, Sensore binario di Home Assistant o Zona e scegli le sorgenti esatte."
          },
          "troubleshooting": {
            "title": "16. Risoluzione dei problemi",
            "bullet4": "Ora sbagliata: verifica il fuso orario di Home Assistant, la sua preferenza 12/24 ore e il giorno di inizio notturno.",
            "bullet5": "Regola per zone interrotta: conferma che la zona esista ancora e contenga sensori abilitati.",
            "bullet2": "Nessuna voce recente: l'evento non ha superato corrispondenza, pianificazione, pausa o risoluzione delle destinazioni.",
            "bullet6": "Evento HA mancante: abilita sia gli eventi globali degli avvisi dei sensori sia l'opzione evento della regola.",
            "bullet1": "Voce recente ma nessuna notifica sul telefono: controlla la Cronologia delle notifiche e il comportamento di invio del dispositivo.",
            "bullet3": "Troppi avvisi: allunga la pausa, restringi la pianificazione o usa un sensore binario template che tenga conto della durata.",
            "body": "Se Prova funziona ma l'attività reale no, controlla in quest'ordine abilitazione globale, regola, transizione di stato della sorgente, pianificazione, pausa, abilitazione della sorgente, appartenenza attuale alla zona e disponibilità delle destinazioni."
          },
          "alertOnly": {
            "title": "8. Sensori solo avviso",
            "bullet3": "Spostare un sensore cambia il suo normale comportamento rispetto a modalità e zone.",
            "bullet1": "Solo avviso è una scelta di organizzazione dei sensori, non un interruttore delle notifiche.",
            "warning": "Controlla le Modalità e l'appartenenza alle zone prima di confermare lo spostamento in solo avviso.",
            "bullet2": "Non si applica alle regole per sensori binari di Home Assistant né direttamente alle regole per zone.",
            "body": "Le regole supportate per sensori gestiti possono spostare i sensori nell'area dedicata solo avviso. Il sensore resta abilitato per gli avvisi dei sensori ma, con questa assegnazione di zona, non attiva l'allarme principale."
          },
          "targets": {
            "title": "5. Destinazioni e gravità",
            "bullet1": "Info è adatta all'attività di routine.",
            "bullet2": "Avviso è per l'attività che richiede attenzione.",
            "bullet3": "Critico ed Emergenza possono selezionare un comportamento più forte del dispositivo e vanno usati con cura.",
            "bullet4": "La Cronologia delle notifiche registra i tentativi di invio effettivi per dispositivo; Avvisi recenti è solo il feed degli avvisi dei sensori generati.",
            "warning": "Un movimento di routine con gravità Critico o Emergenza può produrre il suono o il volume forzato configurato per quel dispositivo.",
            "body": "Una regola risolve i gruppi e i dispositivi selezionati nei dispositivi di notifica attualmente abilitati. I gruppi usano la loro appartenenza attuale. Se non si risolve alcuna destinazione abilitata, RUBISE non invia né crea una voce di avviso riuscita in Avvisi recenti."
          },
          "overview": {
            "title": "1. Cosa fanno gli avvisi dei sensori",
            "bullet1": "Non inseriscono né disinseriscono l'allarme.",
            "bullet2": "Non passano al ritardo di ingresso né allo stato In allarme.",
            "bullet3": "Non attivano sirene, reazioni dell'allarme o Ricette.",
            "bullet4": "Le impostazioni di invio dei dispositivi di notifica e il comportamento dell'Editor dei messaggi continuano a valere.",
            "body2": "Dopo un tentativo di invio reale, RUBISE memorizza una voce ripulita in Avvisi recenti e può generare un evento facoltativo di Home Assistant.",
            "example": "Usa gli avvisi dei sensori per un capanno, un cancello, una cassetta della posta, un armadietto, la porta di un congelatore, un laboratorio, un ripostiglio o altre attività che vale la pena conoscere senza trattarle come un'intrusione.",
            "body": "Gli avvisi dei sensori ti notificano quando le sorgenti di attività binaria selezionate diventano attive, anche con RUBISE Home Alarm disinserito. Una regola corrispondente controlla la pianificazione, la pausa per sorgente e le destinazioni di notifica abilitate prima di inviare."
          },
          "sources": {
            "title": "3. Sorgenti e tipi di regola",
            "bullet2": "Le regole per zone memorizzano gli ID delle zone e risolvono l'appartenenza attuale durante l'esecuzione.",
            "bullet3": "Spostare un sensore dentro o fuori da una zona selezionata cambia ciò che la regola della zona controlla.",
            "bullet4": "Una zona vuota, eliminata o non valida non può produrre un avviso e richiede un controllo della configurazione.",
            "bullet1": "Le entità numeriche non vengono controllate direttamente; crea prima un sensore binario a soglia o template di Home Assistant.",
            "example": "Temperatura del congelatore sopra un limite: sensore numerico -> sensore binario a soglia di Home Assistant -> regola di avviso del sensore.",
            "body": "Le regole per sensori gestiti controllano le sorgenti gestite da RUBISE, compresi i sensori supportati di RF Bridge, MQTT, ESPHome, Home Assistant e personalizzati. Le regole per sensori binari di Home Assistant controllano le entità binary_sensor selezionate. Le regole per zone controllano i membri attuali delle zone RUBISE selezionate."
          },
          "settings": {
            "title": "10. Impostazioni degli avvisi dei sensori",
            "bullet2": "I valori predefiniti completano i valori nuovi o incompleti delle regole; non alterano le modalità dell'allarme principale.",
            "bullet3": "Queste impostazioni non cambiano il ritardo di ingresso, i promemoria di attivazione, le sirene né le regole di notifica dell'allarme.",
            "bullet1": "Destinazioni, gravità, pausa, pianificazione e impostazioni degli eventi specifiche della regola prevalgono dove sono memorizzate.",
            "body": "Impostazioni contiene i valori predefiniti degli avvisi dei sensori e i limiti del feed di esecuzione: gruppo predefinito, gravità, pausa, ora automatica di Home Assistant, politica degli eventi di Home Assistant, conservazione e numero massimo di voci di Avvisi recenti."
          },
          "schedules": {
            "title": "6. Pianificazioni e finestre orarie",
            "example": "Garage separato: giorni feriali 22:00-06:00 e fine settimana 23:00-08:00.",
            "bullet1": "Più finestre possono coprire periodi diversi nei giorni feriali e nel fine settimana.",
            "bullet3": "I cambi dell'ora legale seguono i dati del fuso orario forniti da Home Assistant.",
            "bullet2": "Viene usato automaticamente il fuso orario attuale di Home Assistant; un fuso orario non valido della piattaforma ricade in sicurezza su UTC durante l'esecuzione.",
            "body2": "Una finestra notturna come lunedì dalle 22:00 alle 06:00 inizia lunedì sera e prosegue fino a martedì mattina. Il giorno selezionato è il giorno di inizio.",
            "body": "Sempre consente l'attività in qualsiasi momento. Pianificato la consente solo dentro una delle finestre salvate. Disattivato mantiene la regola ma non la lascia mai scattare."
          },
          "limits": {
            "title": "17. Limiti e automazioni di Home Assistant",
            "bullet2": "Usa le automazioni di Home Assistant per servizi arbitrari, script, nuovi tentativi, diramazioni o controllo di dispositivi.",
            "bullet3": "Usa l'allarme principale per stato di intrusione, ritardo di ingresso, sirene, reazioni, promemoria ed escalation.",
            "bullet1": "Usa un sensore binario a soglia o template di Home Assistant per valori numerici, durate o condizioni composte.",
            "bullet4": "Riserva gli avvisi dei sensori alla consapevolezza sintetica dell'attività, con pianificazioni, pause, destinazioni e gravità prevedibili.",
            "body": "Gli avvisi dei sensori controllano di proposito l'attività binaria e offrono un instradamento solo per notifiche. Non sono un motore di automazione generico."
          },
          "cooldown": {
            "title": "7. Pausa tra gli avvisi e attività ripetuta",
            "bullet4": "Svuotare Avvisi recenti non azzera le date e ore della pausa delle regole.",
            "bullet1": "L'attività durante la pausa viene scartata, non messa in coda per un invio successivo.",
            "bullet2": "Un'attivazione è idonea quando il tempo trascorso è uguale o superiore alla pausa.",
            "bullet3": "Le date e ore della pausa si aggiornano dopo che le destinazioni sono state risolte e i tentativi di notifica sono terminati.",
            "example": "Con una pausa di 60 secondi, l'attività alle 12:00:20 viene soppressa dopo un avviso delle 12:00:00; l'attività alle 12:01:00 può essere idonea.",
            "body": "La pausa tra gli avvisi viene controllata per regola e per sorgente che attiva. In una regola per zone, la pausa di un sensore non sopprime automaticamente un sensore diverso della stessa zona."
          },
          "comparison": {
            "title": "2. Avvisi dei sensori e allarme principale",
            "bullet1": "Lo stesso sensore fisico può partecipare a entrambi i sistemi.",
            "bullet2": "Un avviso del sensore non sopprime mai una normale attivazione dell'allarme quando quel sensore è idoneo nella modalità inserita.",
            "bullet3": "Aggiungere un sensore a ogni modalità lo trasforma in rilevamento di intrusione; aggiungere una regola di avviso segnala solo l'attività idonea.",
            "warning": "Quando provi un sensore che appartiene anche a una zona di allarme attiva, aspettati entrambi gli esiti e preparati a sirene, escalation e notifiche dell'allarme.",
            "body": "L'allarme principale protegge le zone attive secondo la modalità di inserimento corrente e può passare al ritardo di ingresso o allo stato In allarme. Gli avvisi dei sensori sono regole indipendenti, solo per notifiche, con sorgenti, pianificazione, destinazioni, gravità e pausa tra gli avvisi propri."
          }
        },
        "title": "Guida agli avvisi dei sensori",
        "openAria": "Apri la guida agli avvisi dei sensori",
        "intro": "Scopri come funziona il monitoraggio di sensori e zone solo con notifiche, senza cambiare lo stato principale dell'allarme.",
        "safetyNote": "Gli avvisi dei sensori possono notificare mentre l'allarme è disinserito, ma non inseriscono, non disinseriscono, non avviano il ritardo di ingresso, non attivano le sirene né eseguono reazioni dell'allarme."
      },
      "sosDuress": {
        "title": "Guida a SOS / Coercizione",
        "intro": "Comprendi profili di emergenza, PIN, incidenti, notifiche, controlli della Smart Alarm Card, sorgenti hardware e prove sicure.",
        "openAria": "Apri la guida a SOS e Coercizione",
        "safetyNote": "SOS e Coercizione possono contattare persone fidate, creare incidenti di emergenza persistenti o attivare il normale allarme. Controlla ogni comportamento e ogni destinazione di invio prima che qualcuno vi faccia affidamento.",
        "snapshot": {
          "enabled": "Flusso di emergenza",
          "incident": "Incidente attuale",
          "targets": "Percorsi diretti",
          "sources": "Sorgenti abilitate",
          "repeat": "Politica di ripetizione",
          "escalation": "Escalation"
        },
        "related": {
          "devices": "Apri Dispositivi di notifica",
          "messageEditor": "Apri Editor dei messaggi",
          "history": "Apri Cronologia delle notifiche",
          "alarmCard": "Apri le impostazioni della Scheda allarme",
          "esphome": "Apri Gestione ESPHome",
          "users": "Apri Utenti e credenziali",
          "system": "Apri le impostazioni di sistema",
          "alarmHistory": "Apri Cronologia dell'allarme"
        },
        "sections": {
          "overview": {
            "title": "1. Cos'è SOS / Coercizione",
            "body": "SOS / Coercizione è il flusso di lavoro solo di emergenza di RUBISE. Crea un incidente separato e persistente, con profilo di emergenza, comportamento, sorgente, percorso di notifica e ciclo di vita dell'incidente.",
            "body2": "Può restare indipendente dal normale allarme oppure entrare di proposito nel normale percorso di allarme. Il comportamento selezionato decide quale effetto si verifica.",
            "bullet1": "La coercizione è pensata per le situazioni di disinserimento forzato sotto minaccia.",
            "bullet2": "L'SOS è pensato per le situazioni di panico esplicito o di richiesta di aiuto immediata.",
            "bullet3": "Un incidente attivo resta consultabile separatamente anche quando il normale allarme sembra tranquillo o cambia stato in seguito.",
            "example": "Un pulsante di panico dedicato può creare un incidente SOS visibile, mentre un PIN di coercizione può creare un incidente nascosto durante un disinserimento all'apparenza normale."
          },
          "separation": {
            "title": "2. Perché è separato dall'allarme",
            "body": "Lo stato normale dell'allarme dice se la proprietà è Disinserita, in Inserimento, In attesa, Inserita o In allarme. Un incidente di emergenza dice se qualcuno ha segnalato SOS o coercizione e se chi interviene lo ha preso in carico o chiuso.",
            "bullet1": "Solo incidente può notificare e registrare senza cambiare lo stato dell'allarme.",
            "bullet2": "Coercizione silenziosa può applicare il suo effetto nascosto mentre l'incidente resta attivo.",
            "bullet3": "Attiva l'allarme crea di proposito sia un incidente di emergenza sia una normale attivazione dell'allarme.",
            "warning": "Non considerare una superficie dell'allarme tranquilla o Disinserita come prova che non esista un incidente di coercizione."
          },
          "comparison": {
            "title": "3. Coercizione e SOS",
            "body": "Il profilo esprime il significato dell'attivazione. La coercizione privilegia la discrezione; l'SOS privilegia una risposta di emergenza visibile. Ciascun profilo può essere abbinato a un comportamento compatibile, ma l'abbinamento deve corrispondere all'uso reale.",
            "bullet1": "Profilo di coercizione: interazione forzata, segnalazione nascosta, destinatari fidati, interfaccia discreta per impostazione predefinita.",
            "bullet2": "Profilo SOS: panico esplicito, incidente visibile, notifiche di emergenza, attivazione facoltativa dell'allarme.",
            "bullet3": "Usa PIN diversi e sorgenti hardware con etichette chiare per i due profili.",
            "warning": "Non configurare un flusso di coercizione nascosto in modo che trasmetta indicatori visibili, che potrebbero esporre qualcuno a un rischio maggiore."
          },
          "behaviors": {
            "title": "4. Modalità di comportamento",
            "body": "Ogni attivazione usa una di quattro modalità di comportamento gestite dal backend.",
            "bullet1": "Coercizione silenziosa: crea un incidente nascosto, invia notifiche fidate e applica l'effetto configurato dall'aspetto tranquillo.",
            "bullet2": "Panico con allarme sonoro: crea un incidente di emergenza visibile e può essere abbinato a sirene o azioni di emergenza.",
            "bullet3": "Solo incidente: crea un incidente e lo notifica senza cambiare il normale stato dell'allarme.",
            "bullet4": "Attiva l'allarme: crea un incidente ed entra nella normale procedura di attivazione dell'allarme, comprese le sue reazioni e notifiche.",
            "warning": "Attiva l'allarme può produrre sia notifiche SOS / Coercizione sia le normali notifiche Allarme scattato. Prova entrambi i percorsi."
          },
          "pins": {
            "title": "5. PIN, valori predefiniti e blocco",
            "body": "L'attivazione della coercizione, l'attivazione dell'SOS e il controllo degli incidenti usano impostazioni PIN separate. I valori grezzi dei PIN non vengono mai mostrati da questa guida, restituiti dalle API di configurazione né inclusi in notifiche ed eventi.",
            "bullet1": "Il PIN di coercizione fornito è 000000. Cambialo prima dell'uso reale; il supporto del PIN di coercizione è abilitato nella configurazione predefinita.",
            "bullet2": "Il PIN SOS fornito è 111111. Il supporto del PIN SOS è disabilitato all'inizio.",
            "bullet3": "Il PIN di controllo degli incidenti fornito è 222222. Il controllo degli incidenti è disabilitato all'inizio e non può attivare l'SOS.",
            "bullet4": "I PIN di emergenza predefiniti richiedono una conferma esplicita per le prove se vengono mantenuti.",
            "bullet5": "L'attivazione di emergenza può essere consentita durante il normale blocco del PIN, secondo la politica. L'accesso di controllo degli incidenti durante il blocco è un'impostazione separata ed è disattivato per impostazione predefinita.",
            "bullet6": "Le modifiche alla configurazione e la chiusura protetta dall'amministratore seguono comunque il Blocco della configurazione e l'autorizzazione del backend.",
            "warning": "Non riutilizzare mai un PIN utente normale, un PIN di coercizione, un PIN SOS o un PIN di controllo degli incidenti."
          },
          "lifecycle": {
            "title": "6. Ciclo di vita dell'incidente",
            "body": "Un incidente passa per gli stati Attivo, Preso in carico e Chiuso. Questi stati sono indipendenti dal normale stato dell'allarme.",
            "bullet1": "Attivo: l'emergenza resta irrisolta e le ripetizioni o l'escalation possono continuare.",
            "bullet2": "Preso in carico: una persona autorizzata registra che l'incidente è stato visto; l'incidente non è risolto.",
            "bullet3": "Chiuso: l'incidente è risolto, le notifiche ripetute si fermano e chi lo ha risolto viene registrato in modo sicuro.",
            "bullet4": "Una nuova attivazione mentre un incidente è attivo aggiorna l'incidente attivo, senza creare uno stato di allarme normale scollegato.",
            "bullet5": "L'elenco degli incidenti recenti è una superficie di consultazione; il registro di controllo e la cronologia dell'allarme restano le superfici durevoli delle prove.",
            "warning": "Preso in carico non significa al sicuro e non significa automaticamente Chiuso."
          },
          "notifications": {
            "title": "7. Notifiche, ripetizioni ed escalation",
            "body": "SOS / Coercizione usa il normale motore delle notifiche, compresi lingua per dispositivo, comportamento per gravità, modalità di invio, dispositivi diretti, gruppi, modelli dell'Editor dei messaggi e Cronologia delle notifiche.",
            "bullet1": "La ripetizione può essere disabilitata, continuare fino alla presa in carico o continuare fino alla chiusura.",
            "bullet2": "L'intervallo di ripetizione predefinito è di cinque minuti; la convalida in esecuzione impone un minimo di 30 secondi.",
            "bullet3": "La presa in carico ferma i promemoria quando quella politica è abilitata. La chiusura ferma sempre le ripetizioni dell'incidente attivo.",
            "bullet4": "L'escalation è facoltativa e disabilitata per impostazione predefinita. Viene eseguita solo finché l'incidente resta irrisolto dopo il ritardo configurato.",
            "bullet5": "La presa in carico ferma l'escalation solo quando la politica di escalation lo dice esplicitamente; la chiusura la ferma.",
            "bullet6": "La Cronologia delle notifiche registra i tentativi per dispositivo come Accettato, Non riuscito, Saltato, In attesa o Interrotto, senza dichiarare che una persona li abbia ricevuti.",
            "warning": "Scegli solo destinatari fidati. I messaggi di emergenza possono rivelare che si è verificato un incidente o un evento di coercizione nascosto."
          },
          "incidentControl": {
            "title": "8. Prendere in carico e chiudere",
            "body": "I controlli del pannello e della Smart Alarm Card usano flag di autorizzazione del backend. A seconda della politica, un'operazione può essere disponibile direttamente, richiedere un PIN di controllo degli incidenti o richiedere un PIN amministratore.",
            "bullet1": "Prendi in carico registra che qualcuno ha visto l'incidente e, se configurato, può fermare i promemoria.",
            "bullet2": "Chiudi risolve l'incidente, ferma le notifiche ripetute e registra chi lo ha risolto.",
            "bullet3": "Richiedi il PIN amministratore per chiudere è abilitato per impostazione predefinita.",
            "bullet4": "Il PIN di controllo degli incidenti facoltativo può essere configurato per prendere in carico, per chiudere o per prendere in carico e poi chiudere.",
            "bullet5": "L'inserimento del PIN di controllo degli incidenti funziona solo mentre un incidente SOS / Coercizione è attivo e non attiva di per sé l'SOS.",
            "warning": "Non chiudere un incidente solo per far tacere le notifiche. Conferma prima che l'emergenza sia risolta."
          },
          "sources": {
            "title": "9. Sorgenti di emergenza",
            "body": "I record di sorgente dedicati possono identificare un sensore gestito o un segnale hardware come coercizione o SOS e selezionarne il comportamento. Le sorgenti possono essere alimentate dai percorsi supportati di RF Bridge, MQTT, Home Assistant, ESPHome o dei sensori gestiti.",
            "bullet1": "Solo di emergenza esclude la sorgente dalla normale partecipazione all'allarme.",
            "bullet2": "Anche sensore di allarme lascia la sorgente idonea anche alla normale valutazione delle modalità, oltre all'attivazione di emergenza.",
            "bullet3": "Le sorgenti disabilitate, mancanti, sconosciute o non valide non ottengono autorità di emergenza.",
            "bullet4": "Una scansione MQTT retained o una credenziale sconosciuta viene rifiutata dal proprio percorso di sicurezza e non diventa un tentativo di PIN di emergenza.",
            "warning": "Usa Solo di emergenza per i pulsanti di panico dedicati o gli ingressi nascosti, a meno che non serva di proposito il normale comportamento di intrusione."
          },
          "smartCard": {
            "title": "10. Configurazione della Smart Alarm Card",
            "body": "Le impostazioni della Scheda allarme controllano la visibilità degli incidenti, le azioni facoltative, un pulsante SOS visibile a pressione prolungata e i gesti nascosti. Sono controlli di presentazione e di input; il backend convalida comunque ogni richiesta.",
            "bullet1": "Gli incidenti SOS visibili sono attivi per impostazione predefinita; gli incidenti di coercizione discreti sono nascosti per impostazione predefinita.",
            "bullet2": "I controlli Prendi in carico e Chiudi sono attivi per impostazione predefinita, ma compaiono solo quando l'incidente e la politica del backend li consentono.",
            "bullet3": "Il pulsante SOS visibile è disattivato per impostazione predefinita. Quando è abilitato, usa una pressione prolungata confermata, di tre secondi per impostazione predefinita.",
            "bullet4": "Le azioni di emergenza nascoste sono disattivate per impostazione predefinita e possono usare una pressione prolungata su un angolo (in alto a sinistra, in alto a destra, in basso a sinistra o in basso a destra), sul pulsante Disinserisci o su un pulsante PIN selezionato.",
            "bullet5": "Le pressioni prolungate nascoste sono di tre secondi per impostazione predefinita e possono richiedere un passaggio di conferma.",
            "bullet6": "I controlli interattivi protetti da PIN restano soggetti allo stato dell'incidente e all'autorizzazione correnti quando vengono usati più tardi.",
            "warning": "I gesti nascosti non sono sicurezza per oscurità. Prova il rischio di attivazione accidentale su ogni layout di telefono e tablet."
          },
          "hardware": {
            "title": "11. ESPHome e pannelli hardware",
            "body": "I pannelli ESPHome gestiti e altre integrazioni configurate possono inviare un'intenzione SOS / Coercizione attraverso la normale procedura di emergenza di RUBISE. Il pannello fornisce un'intenzione; RUBISE gestisce identità, autorizzazione, comportamento, creazione dell'incidente e instradamento delle notifiche.",
            "bullet1": "Non inserire PIN, tag o segreti di credenziali reali nel YAML generato, nei topic MQTT, nei registri o nelle etichette dei pulsanti.",
            "bullet2": "Usa controlli distinti e pressioni prolungate deliberate per le operazioni SOS, coercizione, presa in carico e chiusura.",
            "bullet3": "Conferma il comportamento in caso di disconnessione, riconnessione, doppia pressione e servizio non disponibile prima di affidarti all'hardware.",
            "bullet4": "Un indicatore di successo dell'hardware deve riflettere l'esito del backend, non solo la pressione locale di un pulsante.",
            "example": "Un pulsante di panico a parete invia un'intenzione SOS. RUBISE crea l'incidente e restituisce l'esito accettato o rifiutato attraverso il percorso del pannello gestito."
          },
          "events": {
            "title": "12. Eventi di Home Assistant",
            "body": "Le automazioni avanzate possono ascoltare eventi del ciclo di vita ripuliti senza ricevere PIN né segreti di credenziali.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Le automazioni non devono presumere che un evento sia stato esaminato da una persona. Aggiungi condizioni esplicite, evita i cicli e mantieni la distinzione tra Preso in carico e Chiuso."
          },
          "uses": {
            "title": "13. Usi consigliati",
            "body": "Usa i profili di emergenza solo per situazioni in cui sono utili un incidente persistente e un percorso di risposta deliberato.",
            "bullet1": "Segnalazione nascosta di un disinserimento forzato con un PIN di coercizione univoco e destinatari privati fidati.",
            "bullet2": "Un pulsante di panico deliberato che crea un incidente SOS visibile.",
            "bullet3": "Un pulsante medico o di assistenza che usa Solo incidente quando l'attivazione del normale allarme non è appropriata.",
            "bullet4": "Un ingresso di emergenza che attiva di proposito le sirene e il normale allarme tramite Attiva l'allarme.",
            "bullet5": "Un pannello a parete gestito con controlli espliciti di presa in carico e chiusura per i soccorritori autorizzati."
          },
          "unsafeUses": {
            "title": "14. Usi rischiosi da evitare",
            "body": "Il comportamento di emergenza non va collegato a controlli di routine, rumorosi o ambigui.",
            "bullet1": "Non usare un PIN predefinito facile da indovinare fuori da prove controllate.",
            "bullet2": "Non inviare notifiche di coercizione nascosta a dispositivi non fidati, condivisi o visibili a tutti.",
            "bullet3": "Non usare normali sensori di movimento come ingressi di panico senza un filtraggio rigoroso e un motivo chiaro.",
            "bullet4": "Non lasciare che un singolo tocco accidentale crei un'emergenza; usa pressioni prolungate deliberate o hardware protetto.",
            "bullet5": "Non presumere che la presa in carico risolva il pericolo né che l'accettazione di una notifica provi che una persona l'abbia vista.",
            "bullet6": "Non creare automazioni di Home Assistant che chiudano automaticamente gli incidenti senza una procedura di sicurezza verificata."
          },
          "setup": {
            "title": "15. Esercitazione di configurazione completa",
            "body": "Costruisci il flusso di emergenza partendo dall'invio delle notifiche verso l'interno, poi prova ogni livello mentre tutte le persone interessate sanno che è una prova.",
            "bullet1": "Aggiungi e prova Dispositivi di notifica fidati, gruppi, lingua e modalità di invio.",
            "bullet2": "Abilita SOS / Coercizione e scegli comportamenti predefiniti separati per coercizione e SOS.",
            "bullet3": "Cambia ogni PIN di emergenza che intendi usare; lascia disabilitati i tipi di PIN inutilizzati.",
            "bullet4": "Scegli le politiche di arresto di ripetizione ed escalation e verifica le loro destinazioni.",
            "bullet5": "Configura con attenzione la politica di controllo degli incidenti e di chiusura da parte dell'amministratore.",
            "bullet6": "Aggiungi sorgenti di emergenza dedicate e decidi tra Solo di emergenza e Anche sensore di allarme.",
            "bullet7": "Configura visibilità, controlli, pressioni prolungate e gesti nascosti della Smart Alarm Card, se necessario.",
            "bullet8": "Configura e convalida le intenzioni di ESPHome o dell'hardware senza incorporare segreti.",
            "bullet9": "Invia prove di invio, poi crea, prendi in carico e chiudi un incidente di prova contrassegnato.",
            "bullet10": "Controlla la Cronologia delle notifiche, la Cronologia dell'allarme e il Registro di controllo della configurazione prima di dichiarare pronto il flusso.",
            "warning": "Avvisa ogni destinatario prima delle prove. Panico con allarme sonoro e Attiva l'allarme possono attivare reazioni reali in casa."
          },
          "testing": {
            "title": "16. Esercitazione di prova sicura",
            "body": "Parti dalle notifiche e da Solo incidente prima di provare il panico visibile o un'attivazione normale dell'allarme.",
            "bullet1": "Conferma che l'allarme sia Disinserito e che sia disponibile una credenziale amministratore affidabile.",
            "bullet2": "Usa la prova di invio del pannello e verifica ogni dispositivo previsto nella Cronologia delle notifiche.",
            "bullet3": "Crea una prova Solo incidente, verifica Attivo, prendilo in carico, verifica Preso in carico, poi chiudilo.",
            "bullet4": "Prova la ripetizione fino alla presa in carico e fino alla chiusura con un intervallo breve e sicuro, poi ripristina l'intervallo previsto.",
            "bullet5": "Prova una sola sorgente hardware o della scheda alla volta e verifica profilo, comportamento, etichetta della sorgente e visibilità dell'incidente.",
            "bullet6": "Solo allora prova Coercizione silenziosa, Panico con allarme sonoro o Attiva l'allarme con sirene e reazioni sotto controllo.",
            "warning": "Non eseguire mai una prova di coercizione o di panico senza preavviso. I destinatari di emergenza possono reagire come se l'incidente fosse reale."
          },
          "edgeCases": {
            "title": "17. Casi limite",
            "body": "La gestione dell'emergenza resta prudente quando configurazione, identità, stato o invio sono incompleti.",
            "bullet1": "La presa in carico può fermare i promemoria ma lascia l'incidente irrisolto.",
            "bullet2": "L'escalation può continuare dopo la presa in carico, a meno che la sua opzione di arresto alla presa in carico non sia abilitata.",
            "bullet3": "Un errore del servizio di notifica non cancella né chiude l'incidente.",
            "bullet4": "Attiva l'allarme può generare sia i flussi di notifiche di emergenza sia quelli normali di Allarme scattato.",
            "bullet5": "Gli incidenti di coercizione discreti sono nascosti dalla scheda a meno che non vengano abilitati in modo esplicito, ma restano attivi nel backend.",
            "bullet6": "Un PIN di controllo degli incidenti disabilitato non può prendere in carico né chiudere dal normale tastierino.",
            "bullet7": "L'accesso di controllo degli incidenti durante il normale blocco è negato, a meno che non sia abilitato separatamente.",
            "bullet8": "Svuotare le voci recenti dell'interfaccia non elimina le prove del registro di controllo né della cronologia dell'allarme.",
            "bullet9": "Un'attivazione duplicata o ripetuta aggiorna il contesto di emergenza attivo, senza autorizzare azioni scollegate.",
            "bullet10": "Il Blocco della configurazione protegge le modifiche alle impostazioni ma non sostituisce l'autorizzazione di emergenza in esecuzione."
          },
          "troubleshooting": {
            "title": "18. Risoluzione dei problemi",
            "body": "Segui il flusso in ordine: abilitazione globale, sorgente o PIN, comportamento selezionato, incidente attivo, risoluzione delle destinazioni, invio per dispositivo e autorizzazione del controllo degli incidenti.",
            "bullet1": "Nessun incidente: conferma che SOS / Coercizione, il PIN o la sorgente e il suo profilo siano abilitati.",
            "bullet2": "Incidente ma nessun messaggio sul telefono: controlla le destinazioni configurate, i Dispositivi di notifica e la Cronologia delle notifiche.",
            "bullet3": "Coercizione non visibile sulla scheda: gli incidenti discreti sono nascosti per impostazione predefinita; controlla con prudenza l'impostazione di visualizzazione della scheda.",
            "bullet4": "Prendi in carico o Chiudi mancano: controlla la visibilità della scheda e la politica can_acknowledge e can_clear del backend.",
            "bullet5": "PIN amministratore richiesto: la chiusura è protetta dall'amministratore per impostazione predefinita.",
            "bullet6": "La ripetizione continua dopo la presa in carico: la ripetizione può essere configurata fino alla chiusura, oppure l'arresto alla presa in carico può essere disattivato.",
            "bullet7": "Evento di escalation mancante: verifica che l'escalation sia abilitata, che il ritardo sia trascorso, che l'incidente sia rimasto irrisolto e che l'emissione degli eventi sia abilitata.",
            "bullet8": "Pressione hardware rifiutata: controlla l'esito del pannello gestito e i registri del backend; non fidarti solo di un LED locale."
          },
          "security": {
            "title": "19. Confini di sicurezza e privacy",
            "body": "RUBISE mantiene nel backend l'autorizzazione di emergenza e lo stato degli incidenti. Questa guida e il suo riepilogo in tempo reale sono in sola lettura e non mostrano mai PIN configurati, tag grezzi, alias di credenziali, token di azione né credenziali di notifica.",
            "bullet1": "Il PIN viene verificato tramite percorsi protetti del backend e non viene restituito al pannello.",
            "bullet2": "Notifiche ed eventi contengono un contesto ripulito, non credenziali grezze.",
            "bullet3": "I record degli incidenti e di controllo identificano autori e sorgenti sicuri, dove disponibili, senza esporre segreti.",
            "bullet4": "Solo gli utenti di configurazione autorizzati dovrebbero accedere alle impostazioni di emergenza, ai dettagli in tempo reale degli incidenti e alle destinazioni di invio.",
            "bullet5": "Controlla backup, diagnostica, MQTT, ESPHome e output delle automazioni prima di condividerli fuori dal nucleo familiare.",
            "warning": "SOS / Coercizione è un ausilio di sicurezza locale, non un servizio di emergenza monitorato. Conferma come verranno contattati i soccorsi reali nella tua zona."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Apri Modalità",
          "notificationHistory": "Apri Cronologia delle notifiche",
          "alarmHistory": "Apri Cronologia dell'allarme",
          "sensors": "Apri Sensori",
          "alarmScheduler": "Apri Pianificatore dell'allarme",
          "alarmReactions": "Apri Reazioni dell'allarme",
          "actionSchedules": "Apri Pianificazioni delle azioni",
          "smartArm": "Apri Trigger Smart Arm",
          "phoneDeparture": "Apri la configurazione di Uscita del telefono",
          "vacationSchedules": "Apri Pianificazioni vacanza"
        },
        "title": "Guida alle ricette",
        "snapshot": {
          "current": "Vista attuale",
          "reactions": "Reazioni abilitate",
          "alarmSchedules": "Pianificazioni dell'allarme abilitate",
          "smartArm": "Regole Smart Arm abilitate",
          "actionSchedules": "Pianificazioni delle azioni abilitate",
          "vacationSchedules": "Pianificazioni vacanza abilitate"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Casi limite",
            "bullet3": "I riavvii non riproducono i callback orari mancati.",
            "bullet1": "Le entità eliminate o non disponibili bloccano o fanno fallire la loro azione, invece di essere indovinate.",
            "bullet2": "Le pianificazioni sovrapposte possono essere eseguite entrambe, a meno che i limiti di modalità o gli orari non lo impediscano.",
            "bullet5": "I callback duplicati sono protetti dove possibile, ma le ricette indipendenti restano indipendenti.",
            "body": "I controlli in esecuzione sono volutamente prudenti quando la configurazione o lo stato di Home Assistant cambiano in modo inatteso.",
            "bullet4": "La protezione globale dell'inserimento rifiuta ogni richiesta di inserimento a meno che lo stato attuale dell'allarme non sia Disinserito."
          },
          "overview": {
            "title": "1. Cosa fanno le Ricette",
            "bullet3": "Le Reazioni dell'allarme eseguono azioni quando si verificano determinati stati del ciclo di vita dell'allarme.",
            "bullet1": "Il Pianificatore dell'allarme richiede un'azione di inserimento o, a scelta, di disinserimento a un'ora configurata.",
            "bullet4": "Le Pianificazioni delle azioni e di vacanza eseguono azioni registrate di Home Assistant o eventi di compatibilità sicuri.",
            "bullet2": "I Trigger Smart Arm richiedono l'inserimento dopo che un sensore o una regola di presenza supera le sue salvaguardie.",
            "body": "Le Ricette offrono un'orchestrazione comune dedicata all'allarme, senza richiedere un'automazione separata di Home Assistant per ogni routine."
          },
          "alarmScheduler": {
            "title": "5. Pianificatore dell'allarme",
            "warning": "La prova di una voce del Pianificatore dell'allarme può inserire o disinserire l'allarme reale.",
            "bullet2": "Il disinserimento pianificato è volutamente da abilitare in modo esplicito, perché riduce la sicurezza.",
            "bullet3": "Si applicano comunque la normale disponibilità delle modalità, i controlli dei sensori, l'autorizzazione e le protezioni sullo stato attuale.",
            "bullet1": "Nome, stato di abilitazione, azione, ora, giorni della settimana, politica del PIN, pausa tra le esecuzioni e azioni facoltative in caso di successo definiscono ogni voce.",
            "body": "Il Pianificatore dell'allarme invia una richiesta di Inserisci (casa), (fuori casa), (notte), (vacanza), (bypass personalizzato) o di Disinserisci, se consentito esplicitamente, attraverso la normale procedura dell'allarme."
          },
          "alarmReactions": {
            "title": "8. Reazioni dell'allarme",
            "bullet2": "Le azioni vengono eseguite in ordine tramite l'esecutore di azioni condiviso.",
            "bullet1": "L'etichetta spiega la routine; i chip di stato selezionati definiscono quando viene eseguita.",
            "warning": "Evita i cicli quando l'azione di una reazione può produrre un altro evento del ciclo di vita selezionato.",
            "bullet3": "Una reazione non cambia direttamente lo stato dell'allarme, a meno che la sua azione configurata non chiami esplicitamente un servizio dell'allarme.",
            "body": "Le Reazioni dell'allarme eseguono il loro elenco di azioni quando l'allarme entra in uno degli stati del ciclo di vita selezionati, tra cui inserito, disinserito, in allarme, in attesa o gli stati SOS configurati."
          },
          "actionSchedules": {
            "title": "9. Pianificazioni delle azioni",
            "bullet2": "Le azioni di fine notturne vengono eseguite il giorno seguente.",
            "warning": "Prova esegue le azioni configurate su destinazioni reali di Home Assistant.",
            "bullet3": "Vengono eseguite solo le azioni di fine configurate; RUBISE non deduce come annullare ogni chiamata di servizio.",
            "bullet1": "Nome, stato di abilitazione, giorni della settimana, ora di inizio e di fine e limite facoltativo di modalità dell'allarme controllano l'idoneità.",
            "body": "Le Pianificazioni delle azioni eseguono un elenco di azioni di avvio a un'ora fissa e possono eseguire azioni di fine al termine di un intervallo di tempo."
          },
          "troubleshooting": {
            "title": "17. Risoluzione dei problemi",
            "bullet5": "Azione duplicata: cerca Ricette e automazioni di Home Assistant sovrapposte.",
            "bullet1": "Nessuna prossima esecuzione: controlla stato di abilitazione, giorni della settimana, ora e stato del pianificatore.",
            "bullet4": "Ora locale sbagliata: controlla il fuso orario di Home Assistant e l'impostazione di visualizzazione dell'orologio del pannello.",
            "bullet3": "Azione non riuscita: conferma che la destinazione esista ancora e che i dati del servizio o dell'evento siano validi.",
            "bullet2": "Inserimento bloccato: controlla stato attuale dell'allarme, disponibilità della modalità, politica del PIN, sensori e condizioni.",
            "body": "Quando una ricetta non viene eseguita, segui in quest'ordine abilitazione salvata, pianificazione o trigger, salvaguardie in esecuzione, risoluzione della destinazione e ultimo esito."
          },
          "scheduleConcepts": {
            "title": "4. Concetti di pianificazione",
            "bullet3": "I limiti di modalità vengono controllati al momento dell'esecuzione.",
            "bullet1": "Le impostazioni di abilitazione e dei giorni della settimana devono entrambe consentire un'esecuzione.",
            "warning": "Controlla il fuso orario di Home Assistant prima di affidarti a pianificazioni non presidiate.",
            "bullet4": "Le esecuzioni mancate durante un riavvio o un'interruzione non vengono riprodotte automaticamente.",
            "bullet2": "Un intervallo notturno inizia nel giorno selezionato e termina la mattina seguente.",
            "body": "Le pianificazioni usano l'ora locale di Home Assistant. Gli orari memorizzati restano nel formato a 24 ore anche quando il pannello mostra un orologio a 12 ore."
          },
          "vacationSchedules": {
            "title": "10. Pianificazioni vacanza",
            "bullet3": "Le azioni di avvio e di fine restano esplicite, anche nelle finestre notturne.",
            "warning": "Disattiva o azzera Attivazione manuale quando una forzatura temporanea non serve più.",
            "bullet2": "Si può richiedere la sola modalità Vacanza quando la routine non deve essere eseguita nelle altre modalità dell'allarme.",
            "bullet1": "Attivazione manuale è una forzatura deliberata ed è separata dalla finestra di pianificazione calcolata.",
            "body": "Le Pianificazioni vacanza offrono finestre ricorrenti simili a date per le routine che devono essere eseguite solo in giorni e orari selezionati."
          },
          "examples": {
            "title": "13. Esempi pratici",
            "bullet1": "Inserisci (fuori casa) ogni sera dei giorni feriali con una voce del Pianificatore dell'allarme.",
            "bullet2": "Richiedi Inserisci (fuori casa) dopo la chiusura di un sensore stabile dell'ultima uscita, usando Smart Arm.",
            "bullet4": "Esegui una scena di illuminazione a orari fissi simili al tramonto, usando una Pianificazione delle azioni.",
            "bullet3": "Accendi luci selezionate quando scatta l'allarme, usando una Reazione dell'allarme.",
            "bullet5": "Usa una Pianificazione vacanza per routine che simulino la presenza in casa mentre la modalità Vacanza è attiva.",
            "body": "Parti da una routine ristretta, verificala e solo poi aggiungi altre condizioni o destinatari."
          },
          "statusResults": {
            "title": "12. Stati ed esiti",
            "bullet1": "Disattivato significa che la regola salvata resta disponibile ma non può essere eseguita.",
            "bullet2": "Bloccato o saltato spiega perché nessuna azione richiesta è stata applicata.",
            "bullet4": "Usa la Cronologia dell'allarme e delle notifiche per le prove correlate del ciclo di vita e dell'invio.",
            "bullet3": "Un esito riuscito dell'azione significa che la procedura configurata ha accettato la richiesta; controlla lo stato di Home Assistant della destinazione per la sua condizione finale.",
            "body": "Le righe delle Ricette mostrano l'abilitazione salvata e dati di esecuzione come prossima esecuzione, ultima esecuzione, ultimo esito, ritardo in attesa, pronto, bloccato, saltato o disattivato."
          },
          "actions": {
            "title": "3. Tipi di azione e sicurezza",
            "bullet1": "Preferisci le destinazioni registrate, perché RUBISE può convalidarle e descriverle con chiarezza.",
            "bullet2": "Gli ID entità manuali servono per le destinazioni non elencate e devono corrispondere esattamente a Home Assistant.",
            "warning": "La prova di un'azione manuale può commutare un dispositivo reale, eseguire uno script o emettere un evento reale.",
            "bullet3": "I dati di un evento personalizzato devono essere JSON valido e non contenere PIN, token né credenziali.",
            "body": "Le azioni delle Ricette possono controllare una destinazione registrata di Home Assistant, chiamare un servizio supportato, attivare una scena o uno script, oppure emettere un evento personalizzato."
          },
          "phoneDeparture": {
            "title": "7. Inserimento all'uscita del telefono",
            "bullet3": "La mappa in tempo reale è solo diagnostica e non decide mai se l'allarme può inserirsi.",
            "bullet2": "Instradamento delle notifiche, aggiornamento dei dati, disponibilità della zona Casa e condizioni di non inserimento devono essere tutti superati.",
            "warning": "L'aggiornamento della posizione di Companion è un tentativo al meglio possibile. I dati di presenza obsoleti o non disponibili bloccano l'inserimento in sicurezza.",
            "body": "I profili di Uscita del telefono usano lo stato della persona o del tracker di dispositivo di Home Assistant come riferimento per le transizioni In casa e Fuori casa.",
            "bullet1": "I profili possono monitorare, inviare una richiesta di Inserimento rapido o richiedere l'inserimento automatico dopo un periodo di tolleranza.",
            "bullet4": "L'Uscita del telefono non disinserisce mai e non può cambiare un allarme già inserito, in attesa, in inserimento, in allarme, sconosciuto o non disponibile."
          },
          "haAutomations": {
            "title": "2. Ricette e automazioni di Home Assistant",
            "bullet1": "Usa le Ricette quando i campi visibili descrivono l'intera routine.",
            "warning": "Evita di eseguire la stessa routine in entrambi i sistemi, a meno che l'esecuzione duplicata non sia voluta.",
            "body": "Le Ricette sono scorciatoie mantenute per le routine comuni dell'allarme. Non sostituiscono le automazioni di Home Assistant.",
            "bullet2": "Usa le automazioni di Home Assistant per diramazioni complesse, template, soglie numeriche, nuovi tentativi, lunghe catene di azioni o integrazioni non rappresentate qui."
          },
          "tests": {
            "title": "11. Prove ed esecuzione manuale",
            "body": "Prova non significa la stessa cosa in ogni area delle Ricette.",
            "bullet2": "La prova del Pianificatore dell'allarme segue la normale procedura dell'allarme e può cambiare lo stato dell'allarme.",
            "bullet3": "Le prove di Reazioni dell'allarme, Pianificazioni delle azioni e Pianificazioni vacanza eseguono azioni reali configurate.",
            "bullet1": "La prova delle regole Smart Arm e la verifica di disponibilità o la simulazione di Uscita del telefono sono simulazioni e non inseriscono l'allarme.",
            "warning": "Prima di provare, individua ogni destinazione e assicurati che sirene, serrature, porte, illuminazione e membri del nucleo familiare siano pronti."
          },
          "limits": {
            "title": "18. Limiti e indicazioni avanzate",
            "bullet2": "Non riproducono le pianificazioni mancate dopo un periodo di inattività.",
            "bullet4": "Sposta la logica avanzata nelle automazioni di Home Assistant e mantieni un unico responsabile chiaro per ogni routine.",
            "body": "Le Ricette privilegiano routine visibili e prevedibili rispetto a un linguaggio di automazione generico.",
            "bullet1": "Non offrono template arbitrari, cicli, grafi di diramazione né nuovi tentativi garantiti.",
            "bullet3": "Non deducono la proprietà, non annullano le azioni né aggirano l'autorizzazione e i controlli di sicurezza dell'allarme."
          },
          "connections": {
            "title": "14. Collegamenti con il resto di RUBISE",
            "bullet1": "Etichette e disponibilità delle modalità provengono da Modalità.",
            "bullet2": "Le sorgenti di Smart Arm provengono dai Sensori gestiti e dal loro stato attuale.",
            "bullet3": "Esiti e richieste di Uscita del telefono usano i dispositivi e i gruppi di notifica configurati.",
            "bullet4": "La Cronologia dell'allarme spiega le transizioni di stato; la Cronologia delle notifiche spiega i tentativi di invio e le conferme di ricezione.",
            "body": "Le Ricette riutilizzano Modalità, Sensori, Utenti, Notifiche, destinazioni delle azioni, cronologia e la procedura canonica dell'allarme già esistenti."
          },
          "smartArm": {
            "bullet2": "Smart Arm serve solo per inserire e non disinserisce mai.",
            "bullet1": "I modelli sono punti di partenza; controlla ogni campo generato.",
            "bullet3": "Un ritardo in attesa viene annullato quando la regola non è più idonea.",
            "warning": "Usa sorgenti stabili e volute, non sensori che spesso oscillano o si attivano per errore.",
            "bullet4": "Il valutatore di prova è una simulazione e riporta se la regola richiederebbe l'inserimento.",
            "body": "Smart Arm osserva un sensore gestito configurato e può richiedere una modalità di inserimento dopo che trigger, ritardo, pianificazione, politica del PIN, condizioni e pausa tra le esecuzioni sono stati superati.",
            "title": "6. Trigger Smart Arm"
          },
          "safeTesting": {
            "bullet2": "Usa le prove con simulazione dove disponibili e leggi ogni blocco.",
            "bullet1": "Tieni la ricetta disattivata mentre controlli campi e destinazioni.",
            "bullet4": "Verifica i tempi notturni, il fuso orario, i limiti di modalità e il comportamento al riavvio.",
            "bullet5": "Abilita la ricetta finale solo quando il suo esito e la sua cronologia sono comprensibili.",
            "bullet3": "Per le prove con azioni reali, scegli una destinazione innocua e osserva stato e registri di Home Assistant.",
            "body": "Prova le nuove routine in una finestra controllata con una sola destinazione osservabile, prima di abilitare l'esecuzione non presidiata.",
            "title": "16. Procedura di prova sicura"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Pianificatore dell'allarme",
          "reactions": "Reazioni dell'allarme",
          "action_schedules": "Pianificazioni delle azioni",
          "vacation_schedules": "Pianificazioni vacanza",
          "smart_arm": "Trigger Smart Arm"
        },
        "intro": "Comprendi le pianificazioni e le azioni di RUBISE dedicate all'allarme, scegli lo strumento giusto e prova le modifiche senza sorprese.",
        "safetyNote": "Alcune prove delle Ricette eseguono azioni reali e le prove del Pianificatore dell'allarme possono cambiare lo stato dell'allarme. Leggi la sezione sulle prove prima di usare Prova.",
        "openAria": "Apri la guida alle ricette"
      },
      "devices": {
        "related": {
          "mqtt": "Apri Gestione MQTT",
          "sensors": "Apri Sensori",
          "recipes": "Apri Ricette",
          "esphome": "Apri Gestione ESPHome",
          "alarmSensors": "Apri Sensori di allarme",
          "alarmActions": "Apri Azioni di allarme",
          "sensorAlerts": "Apri Avvisi dei sensori",
          "notifications": "Apri Notifiche",
          "notificationDevices": "Apri Dispositivi di notifica",
          "rfBridge": "Apri RF Bridge",
          "eventSources": "Apri Sorgenti di eventi"
        },
        "title": "Guida ai dispositivi",
        "snapshotTabs": {
          "inputs": "Sensori di allarme",
          "outputs": "Azioni di allarme",
          "events": "Sorgenti di eventi",
          "mobile": "Dispositivi di notifica"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Casi limite",
            "bullet3": "Sorgente duplicata: due collegamenti per un solo sensore fisico possono generare attività ripetuta.",
            "bullet5": "Cambio dello schema di un evento personalizzato: aggiorna le mappature dei campi e prova di nuovo prima di abilitare le conseguenze sull'allarme.",
            "warning": "Eliminare un'entità di Home Assistant non rimuove automaticamente tutti i riferimenti di RUBISE al suo sensore gestito o alla sua destinazione di azione.",
            "bullet4": "Entità ripristinata: verifica la proprietà della sorgente prima di ricollegare, così un mirror interno non viene scambiato per una sorgente esterna.",
            "bullet2": "Dispositivo rimosso: disabilita o elimina il suo record gestito in RUBISE dopo aver confermato che nessuna ricetta, zona o regola vi faccia ancora riferimento.",
            "bullet1": "Entità rinominata: aggiorna o ricrea il collegamento; il vecchio ID entità non diventa automaticamente quello nuovo in ogni record salvato.",
            "body": "I registri delle entità e le integrazioni fisiche cambiano nel tempo. RUBISE conserva la configurazione salvata, quindi i riferimenti obsoleti vanno controllati di proposito."
          },
          "alarmSensors": {
            "title": "4. Sensori di allarme",
            "bullet1": "Crea nuovo sensore assegna all'entità un nuovo ID e un nuovo nome visualizzato del sensore gestito.",
            "bullet3": "Scegli il tipo di sensore in base al comportamento fisico, non solo al nome dell'entità.",
            "bullet5": "Dopo il collegamento, verifica in Sensori lo stato di abilitazione, i collegamenti e la proprietà della sorgente.",
            "bullet4": "Usa solo avviso quando l'attività deve alimentare gli Avvisi dei sensori senza attivare l'allarme inserito.",
            "example": "Per binary_sensor.front_door, crea un sensore Porta, assegnalo a Ingresso e prova le transizioni da chiuso ad aperto con l'allarme disinserito.",
            "bullet2": "Collega a un sensore esistente associa l'entità a un record gestito che rappresenta già la stessa sorgente fisica.",
            "warning": "Non collegare lo stesso contatto fisico tramite più sorgenti attive, a meno che gli eventi duplicati non siano gestiti di proposito.",
            "body": "Collegare un binary_sensor esterno crea o collega un sensore RUBISE gestito con un collegamento ha_entity_state. Il collegamento converte i cambi di stato di Home Assistant in attività normalizzata per zone, modalità, cronologia e Avvisi dei sensori."
          },
          "alarmActions": {
            "title": "5. Azioni di allarme",
            "bullet1": "Luci e interruttori di solito supportano accendi, spegni e commuta.",
            "bullet4": "Le azioni di sblocco e di sirena sono contrassegnate come rischiose e possono richiedere una conferma.",
            "bullet3": "Le sirene possono esporre tono, durata e volume; attivarne una è una prova reale con forte impatto.",
            "example": "Registra una luce del corridoio, poi usa una Reazione dell'allarme in Ricette per accenderla solo quando si verifica In allarme.",
            "warning": "L'azione Prova può chiamare il vero servizio di Home Assistant. Avvisa chi è presente e scegli uno stato innocuo prima di provare.",
            "bullet5": "Il ripiego con servizio manuale è avanzato, può non essere verificabile e richiede dominio, servizio e ID entità esatti.",
            "bullet2": "Gli script vengono eseguiti, le scene si attivano, i pulsanti si premono, le serrature si bloccano o sbloccano e le coperture si aprono, si chiudono o si fermano, quando supportato.",
            "body": "Azioni di allarme registra le destinazioni che le Ricette possono controllare dopo eventi o pianificazioni dell'allarme. Il rilevamento delle capacità limita ogni destinazione alle azioni supportate dal suo dominio di Home Assistant e dai suoi flag di funzionalità."
          },
          "eventSources": {
            "title": "6. Sorgenti di eventi",
            "example": "Mappa event.doorbell su un sensore gestito Campanello e accetta solo il tipo di evento di pressione.",
            "bullet1": "Collega ogni sorgente a un sensore gestito esistente oppure crea un sensore di destinazione con un nome chiaro.",
            "bullet4": "Le mappature inattive possono creare un evento inattivo normalizzato separato, quando la sorgente ne fornisce uno.",
            "bullet3": "Per gli eventi del bus, l'ID del sensore mappato è obbligatorio; le destinazioni mancanti o sconosciute vengono scartate in sicurezza.",
            "bullet2": "Per le entità evento, seleziona i tipi di evento accettati quando solo alcune pressioni o gesti devono contare.",
            "warning": "I formati del payload degli eventi appartengono all'integrazione di origine e possono cambiare. Prova di nuovo dopo aver aggiornato quell'integrazione.",
            "body2": "Una sorgente di eventi esterna manuale ascolta un solo nome esatto di evento del bus di Home Assistant e mappa campi scelti del payload su ID sensore, nome, tipo, stato e data e ora.",
            "body": "Un'entità evento di Home Assistant rappresenta un fatto singolo, come la pressione di un pulsante o un evento del campanello. RUBISE rileva il cambio della sua data e ora e può filtrare a scelta l'attributo event_type prima di creare attività normalizzata del sensore."
          },
          "troubleshooting": {
            "title": "15. Risoluzione dei problemi",
            "bullet7": "Vista non aggiornata: controlla lo stato di sincronizzazione e risolvi ogni modifica non salvata o conflitto visibile.",
            "bullet3": "Ingresso inattivo: conferma che l'entità cambi stato e che il sensore gestito e il collegamento siano abilitati.",
            "bullet2": "Gruppo di sorgente sbagliato: controlla l'origine e il collegamento del sensore gestito in Sensori o nella gestione della sua sorgente.",
            "bullet5": "Evento ignorato: conferma il nome esatto dell'evento, il filtro del tipo di evento, la mappatura dell'ID sensore e i campi del payload.",
            "bullet4": "Azione non disponibile: controlla il registro delle capacità, i flag di funzionalità, la disponibilità dell'entità e il servizio esatto.",
            "body": "Segui la catena dall'integrazione proprietaria allo stato di Home Assistant, al rilevamento di RUBISE, al collegamento salvato, alla politica e all'azione finale.",
            "bullet1": "Entità mancante: aggiorna, conferma che esista in Home Assistant e verifica che il suo dominio sia supportato dalla vista di rilevamento pertinente.",
            "bullet6": "Notifica mancante: prova il dispositivo finale in Notifiche e controlla nella Cronologia delle notifiche se è Accettato, Non riuscito o Saltato."
          },
          "overview": {
            "title": "1. Cosa fa Dispositivi",
            "bullet2": "Le Azioni di allarme registrano le entità controllabili di Home Assistant per le Ricette.",
            "bullet1": "I Sensori di allarme collegano gli ingressi di attività alla procedura dei sensori gestiti.",
            "bullet3": "Le Sorgenti di eventi traducono eventi singoli di Home Assistant in attività dei sensori gestiti.",
            "bullet4": "I Dispositivi di notifica registrano servizi notify per dispositivi mobili, servizi notify manuali o destinazioni di eventi personalizzati di Home Assistant.",
            "example": "Un contatto di porta può essere rilevato qui, collegato come Sensore di allarme, assegnato a una zona e poi valutato dalle modalità di inserimento abilitate.",
            "body": "Dispositivi rileva le entità compatibili già presenti in Home Assistant e aiuta a collegarle a RUBISE. Non sostituisce l'integrazione a cui appartiene il dispositivo fisico.",
            "body2": "Dopo la configurazione iniziale, gestisci i record dei sensori di allarme in Sensori, le azioni in Ricette, l'instradamento delle notifiche in Notifiche e l'hardware specifico di ogni sorgente in Gestione MQTT, RF Bridge o Gestione ESPHome."
          },
          "notificationDevices": {
            "title": "7. Dispositivi di notifica",
            "bullet3": "Le destinazioni con entità notify chiamano un'entità notify.* rilevata tramite il percorso di azione notify supportato. Sono utili per le integrazioni che espongono entità invece di singoli servizi.",
            "bullet5": "Le uscite di eventi generano un evento di Home Assistant configurato, con un involucro limitato e con versione, per automazioni e bridge esterni; non sono dispositivi push.",
            "warning": "Il fatto che Home Assistant accetti una chiamata a un servizio notify non prova che un telefono abbia mostrato il messaggio o che una persona lo abbia letto. Per gli altri tipi di destinazione, l'accettazione conferma ugualmente solo che Home Assistant ha accettato la richiesta di servizio, azione o evento.",
            "bullet1": "Le destinazioni dell'app per dispositivi mobili usano i servizi notify.mobile_app_* e possono supportare azioni, comportamenti di invio specifici della piattaforma ed eventi di conferma di ricezione di Companion.",
            "bullet4": "Le destinazioni con servizio notify legacy mantengono la compatibilità con i servizi notify installati che non si possono rappresentare come entità notify.",
            "bullet2": "Le destinazioni push HTML5 del browser usano il servizio notify HTML5 di Home Assistant. Lo stato del browser e dei permessi influisce sull'invio; le conferme di ricezione solo Companion e le azioni mobili non sono disponibili.",
            "example": "Rileva qui un telefono Companion, una destinazione browser HTML5 o un'entità notify; configura e prova la destinazione, poi apri Notifiche solo quando servono gruppi, percorsi degli eventi, modelli o Cronologia.",
            "body": "Dispositivi di notifica registra le destinazioni di invio con un unico modello RUBISE condiviso. Le destinazioni supportate comprendono i servizi dell'app Companion, le notifiche push HTML5 del browser, le entità notify, i servizi notify legacy e le uscite di eventi di Home Assistant. La registrazione non aggiunge automaticamente una destinazione a ogni regola di notifica.",
            "bullet8": "Usa la procedura Prova della destinazione e controlla trasporto, politica effettiva ed esito della conferma di ricezione prima di affidarti all'instradamento di allarme, SOS o Avvisi dei sensori.",
            "bullet7": "Configura qui ogni destinazione: abilitazione, lingua, comportamento predefinito e per gravità, volume forzato, conferme di ricezione, escalation e diagnostica della piattaforma usano tutti la configurazione canonica di Notifiche.",
            "bullet6": "Il rilevamento automatico registra i metadati di proprietà di Home Assistant ed evita di unire in silenzio destinazioni che hanno solo nomi simili.",
            "body2": "Ogni destinazione dichiara le proprie capacità. RUBISE mantiene coerenti instradamento, lingua, modelli, gruppi e cronologia, abilitando solo le funzioni che il trasporto scelto può supportare in sicurezza.",
            "bullet12": "Gruppi, instradamento degli eventi, modelli, gestione della politica di escalation e cronologia degli invii restano in Notifiche. Questa pagina modifica il record della destinazione senza duplicare quegli archivi.",
            "bullet10": "Le destinazioni browser HTML5 comprendono indicazioni per riparare, ricontrollare, ricaricare l'integrazione, provare e sostituire in modo esplicito. L'accettazione del servizio non prova che il browser abbia mostrato la notifica.",
            "bullet9": "Per un dispositivo Companion personale, assegna un utente RUBISE e controlla approvazione sicura, PIN di ripiego, politica predefinita delle azioni protette, impostazioni specifiche per azione e disponibilità. I dispositivi condivisi o solo per notifiche non possono impersonare un utente.",
            "bullet11": "Rimuovi da RUBISE è reversibile e impedisce un nuovo rilevamento. Ripristina riporta la destinazione disattivata; abilitala di proposito dopo aver controllato i percorsi recuperati. L'eliminazione definitiva mantiene le regole di soppressione del ciclo di vita documentate da RUBISE."
          },
          "examples": {
            "title": "12. Esempi di configurazione comuni",
            "bullet4": "Luce dell'allarme: registra una luce e aggiungi una reazione In allarme in Ricette.",
            "bullet1": "Contatto di porta: collega binary_sensor.entry_door, scegli Porta, assegna Ingresso e configura un ritardo di ingresso.",
            "bullet5": "Evento del campanello: mappa un'entità evento su una sorgente gestita e usa un flusso di lavoro solo per notifiche.",
            "body": "Parti da un ingresso e da un'uscita innocua, verifica l'intero percorso, poi aggiungi altri dispositivi.",
            "bullet2": "Movimento: collega un sensore binario di movimento, assegna Interni e abilita quella zona solo nelle modalità adatte.",
            "example": "Prova la sorgente in Home Assistant, collegala in Dispositivi, verificala in Sensori, assegna la sua politica e infine esegui una prova completa controllata.",
            "bullet3": "Avviso di perdita: collega un sensore binario di umidità e usa gli Avvisi dei sensori o il comportamento solo avviso quando non deve mai attivare l'allarme antifurto."
          },
          "discovery": {
            "title": "2. Rilevamento e proprietà",
            "bullet1": "I sensori MQTT si gestiscono in Gestione MQTT.",
            "bullet2": "I sensori RF Bridge integrati o esterni si gestiscono in RF Bridge.",
            "bullet3": "I collegamenti alle entità di Home Assistant e i record gestiti personalizzati si gestiscono in Sensori.",
            "bullet4": "I mirror creati da RUBISE sono raggruppati a parte, così non vengono collegati una seconda volta.",
            "bullet5": "Il rilevamento non toglie la proprietà all'integrazione di Home Assistant che ha creato un'entità.",
            "warning": "Non ricollegare a RUBISE un mirror di RUBISE. Usa l'azione di gestione della sorgente mostrata accanto alla riga.",
            "example": "Un sensore binario RF Bridge integrato è solo informativo in Dispositivi, perché il suo sensore gestito abbinato esiste già in RF Bridge e in Sensori.",
            "body": "Aggiorna legge gli stati in tempo reale e i metadati del registro di Home Assistant. RUBISE classifica le sorgenti gestite in base ai dati di origine e di collegamento salvati, prima di usare i metadati delle entità, meno affidabili."
          },
          "safeTesting": {
            "title": "14. Elenco di controllo per le prove sicure",
            "bullet1": "Verifica prima lo stato o l'evento dell'entità di origine in Home Assistant.",
            "bullet4": "Per le notifiche, invia a un dispositivo di prova prima di provare i gruppi.",
            "bullet2": "Collega un dispositivo e conferma il suo record gestito e la proprietà della sorgente.",
            "bullet6": "Controlla poi la Cronologia dell'allarme, la Cronologia delle notifiche e la diagnostica della sorgente.",
            "bullet3": "Per le azioni, scegli uno stato di destinazione innocuo ed evita sblocchi, sirene o script distruttivi.",
            "body": "Prova con l'allarme disinserito, le persone informate e un metodo di disinserimento noto a disposizione.",
            "warning": "La finestra della guida di Dispositivi è in sola lettura, ma i controlli Prova altrove possono eseguire chiamate reali ai servizi.",
            "bullet5": "Per gli ingressi di allarme, inserisci una modalità controllata, prova il ritardo previsto e disinserisci prima di proseguire."
          },
          "compatibility": {
            "title": "3. Entità di Home Assistant compatibili",
            "bullet2": "Le Sorgenti di eventi usano entità event.*; le sorgenti di eventi esterne possono anche ascoltare un evento del bus di Home Assistant con un nome specifico.",
            "bullet1": "La classe di dispositivo di Home Assistant cambia significato e visualizzazione, ma non dimostra che un sensore sia adatto all'uso con l'allarme.",
            "bullet3": "Le entità non disponibili e sconosciute restano visibili per la diagnosi, ma non vanno considerate affidabili finché l'integrazione a cui appartengono non funziona correttamente.",
            "example": "Un sensore numerico di temperatura non è direttamente un ingresso di allarme. Crea in Home Assistant un helper Soglia o un sensore binario template, poi collega quel sensore binario.",
            "body2": "Il rilevamento automatico delle azioni elenca le entità light, switch, button, select, number, script, scene e siren. Il registro delle capacità può inoltre modellare destinazioni lock, cover, fan, input_boolean e media_player, se registrate tramite procedure supportate o manuali.",
            "body": "Il rilevamento degli ingressi di allarme accetta entità binary_sensor. Riconosce le classi di dispositivo porta, apertura, movimento, finestra, porta del garage, presenza, fumo, umidità, vibrazione, gas, monossido di carbonio, manomissione, serratura, suono, problema, sicurezza e batteria, mentre gli altri sensori binari restano disponibili per una verifica manuale deliberata."
          },
          "manualFallbacks": {
            "title": "8. Aggiunte manuali e ripieghi",
            "bullet1": "Aggiungi sensore di allarme manuale accetta l'ID esatto di un'entità binary_sensor.",
            "bullet4": "Le sorgenti di eventi manuali richiedono un nome esatto dell'evento e mappature esplicite dei campi.",
            "bullet2": "Le destinazioni di azione manuali richiedono un percorso esatto di entità o servizio e vanno provate con prudenza.",
            "bullet3": "I servizi notify manuali omettono il prefisso notify. quando il modulo descrive così l'ID del servizio.",
            "warning": "Non incollare mai token di accesso, password, PIN, valori dei tag, segreti dei webhook o credenziali del broker nei nomi o nei dati degli eventi.",
            "bullet5": "Una voce manuale dipende comunque dall'integrazione di Home Assistant a cui appartiene e può diventare non disponibile se quell'entità o quel servizio viene rinominato.",
            "example": "Se un servizio notify supportato è installato ma non rilevato, aggiungi il suo servizio notify esatto e invia una prova a basso rischio in Notifiche.",
            "body": "Le aggiunte manuali servono per entità o servizi che il rilevamento sicuro non riesce a classificare. Richiedono identificatori esatti e non aggirano la normale convalida."
          },
          "statesTesting": {
            "title": "11. Stati, disponibilità e prove",
            "bullet2": "Conferma che le entità evento si aggiornino a ogni pressione o gesto previsto.",
            "bullet4": "Conferma che i servizi di notifica siano abilitati e prova ogni dispositivo finale risolto.",
            "bullet5": "Ripeti le prove dopo rinomine di entità, ricaricamenti di integrazioni, aggiornamenti del firmware o modifiche al registro.",
            "bullet1": "Prima di collegarli, conferma in Strumenti per sviluppatori di Home Assistant che i sensori binari passino tra spento e acceso.",
            "bullet3": "Conferma che le destinazioni delle azioni espongano l'azione supportata prevista e controlla gli avvisi prima di provare.",
            "example": "Una porta mostrata come non disponibile va riparata nella sua integrazione prima di provare le modalità dell'allarme.",
            "body": "Lo stato di un'entità di Home Assistant è un dato operativo in tempo reale. RUBISE non rende affidabile un'entità non disponibile solo perché la registra."
          },
          "limits": {
            "title": "16. Limiti e indicazioni avanzate su Home Assistant",
            "bullet1": "In questo flusso di Dispositivi solo le entità binary_sensor sono ingressi di allarme diretti.",
            "bullet3": "Gli eventi personalizzati e i ripieghi con servizi manuali richiedono una conoscenza avanzata di Home Assistant.",
            "bullet4": "Usa gli helper Soglia o Template di Home Assistant per normalizzare i dati non supportati prima di RUBISE.",
            "bullet5": "Usa Gestione MQTT, RF Bridge o Gestione ESPHome per la configurazione e la diagnostica specifiche di ogni sorgente.",
            "bullet2": "Il rilevamento si basa sul dominio e non garantisce che un dispositivo fisico sia adatto all'uso per la sicurezza.",
            "bullet6": "RUBISE non ripara la copertura radio, l'invio push mobile, il firmware dei dispositivi né le integrazioni di Home Assistant non disponibili.",
            "example": "Tieni le trasformazioni complesse negli helper o nelle automazioni di Home Assistant, poi esponi a RUBISE un piccolo contratto stabile di sensore binario, evento o servizio.",
            "body": "Dispositivi offre di proposito una configurazione iniziale sicura, non un editor universale di entità né un generatore di automazioni. Home Assistant resta responsabile di integrazioni, helper, template, modifiche al registro delle entità e disponibilità dei servizi."
          },
          "unsupportedData": {
            "title": "10. Rendere compatibili i dati non supportati",
            "bullet3": "Assegna una classe di dispositivo adatta al sensore binario, così Home Assistant presenta acceso e spento in modo significativo.",
            "bullet1": "Usa un helper Soglia quando un sensore numerico deve diventare attivo sopra o sotto un limite.",
            "bullet2": "Usa un sensore binario Template per condizioni che coinvolgono più entità o stati non standard.",
            "bullet4": "Usa delay_on o delay_off in un sensore binario template quando il rumore della sorgente richiede una stabilizzazione voluta.",
            "warning": "RUBISE usa lo stato del sensore binario che riceve. Una soglia o un template errati possono generare falsi allarmi o nascondere una condizione reale.",
            "body": "Gli ingressi di allarme di RUBISE sono sorgenti di attività binarie. Converti dati numerici, testuali o composti in un sensore binario significativo di Home Assistant prima di collegarli.",
            "example": "Schema YAML attuale di Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Preferisci l'helper Soglia quando basta un'unica soglia numerica."
          },
          "customEvents": {
            "title": "9. Uscite di eventi e automazioni di compatibilità",
            "bullet1": "Usa un nome di evento stabile in minuscolo, conforme alle regole di convalida del progetto, e documenta il listener che lo gestisce.",
            "bullet3": "L'uscita minima omette i dettagli facoltativi per le integrazioni che richiedono solo instradamento e contesto del risultato; l'uscita standard fornisce i normali campi sicuri per la risoluzione dei problemi.",
            "bullet4": "I consumatori degli eventi devono convalidare la versione dello schema e i campi prima di agire e ignorare i campi che non capiscono.",
            "example": "Crea una destinazione Uscita di eventi, ascolta il suo evento in un'automazione di Home Assistant, convalida la versione dell'involucro e inoltra solo i campi richiesti dalla destinazione.",
            "warning": "Non inoltrare l'involucro completo dell'evento a un sistema non affidabile. Anche il contesto di notifica oscurato può rivelare informazioni su nucleo familiare, allarme, incidente o destinatario.",
            "bullet2": "L'involucro canonico ha una versione ed è limitato. Identifica evento, categoria, istantanea della destinazione, contenuto elaborato, politica, contesto sicuro e data e ora, senza esporre segreti delle azioni eseguibili.",
            "body": "Le uscite di eventi permettono a RUBISE di emettere un evento sul bus di Home Assistant per un'automazione o un bridge di compatibilità. Usano lo stesso modello di instradamento delle notifiche, ma non chiamano un telefono, un browser o un servizio notify.",
            "bullet5": "Mantieni i consumatori idempotenti, perché riavvii, nuovi tentativi o eventi duplicati a monte possono influire sui flussi di lavoro esterni.",
            "body2": "Scegli la modalità diretta per il nome dell'evento configurato, oppure la modalità condivisa per un evento di uscita RUBISE comune. I profili standard e minimo controllano quanto contesto sicuro viene incluso."
          }
        },
        "openAria": "Apri la guida ai dispositivi",
        "snapshot": {
          "notifications": "Destinazioni di notifica",
          "current": "Vista attuale di Dispositivi",
          "inputs": "Sensori binari rilevati",
          "events": "Entità di evento rilevate",
          "outputs": "Entità di azione rilevate"
        },
        "intro": "Scopri come RUBISE rileva le entità di Home Assistant e collega sensori di allarme, destinazioni delle azioni, sorgenti di eventi e destinazioni delle notifiche.",
        "safetyNote": "Dispositivi è un punto di accesso per la configurazione iniziale. Collegare un'entità cambia la configurazione di RUBISE, ma questa guida in sola lettura non salva, non prova e non controlla mai un dispositivo."
      },
      "sensors": {
        "related": {
          "rfBridge": "Apri RF Bridge",
          "modes": "Apri Modalità",
          "sos": "Apri SOS / Coercizione",
          "history": "Apri Cronologia dell'allarme",
          "zones": "Apri Zone",
          "sensorAlerts": "Apri Avvisi dei sensori",
          "mqttDiagnostics": "Apri la diagnostica MQTT",
          "recipes": "Apri Trigger Smart Arm",
          "mqtt": "Apri le impostazioni dei sensori MQTT",
          "devices": "Apri i sensori di allarme in Dispositivi"
        },
        "title": "Guida ai sensori",
        "sections": {
          "bestPractices": {
            "title": "Buone pratiche",
            "body": "Preferisci identità esplicite, un'unica fonte di verità e impostazioni predefinite prudenti.",
            "bullet2": "Evita di rimandare i mirror di compatibilità nella procedura da cui provengono.",
            "bullet4": "Tieni le sorgenti sconosciute o non disponibili fuori dalle modalità protette finché non sono verificate.",
            "bullet5": "Documenta le dipendenze da zone, modalità, avvisi, SOS e ricette prima di eliminare un sensore.",
            "bullet1": "Usa ID stabili e nomi descrittivi che indichino la posizione fisica e lo scopo.",
            "bullet3": "Rifiuta gli ingressi di allarme retained e convalida le sorgenti MQTT o di eventi su una rete affidabile."
          },
          "troubleshooting": {
            "title": "Risoluzione dei problemi",
            "body": "Segui il guasto dal trasporto della sorgente fino a identità, mappatura, politica ed esito finale dell'allarme.",
            "bullet6": "Duplicati inattesi: controlla i collegamenti multipli, l'inoltro degli eventi di compatibilità e le entità mirror.",
            "bullet5": "Mancata corrispondenza RF: controlla il protocollo e il codice abbinati e ogni conflitto di compatibilità tra integrato ed esterno.",
            "bullet4": "Entità HA ignorata: verifica che l'entità esista ancora, sia disponibile e sia entrata in uno stato attivo configurato.",
            "bullet2": "La riga compare ma l'allarme no: controlla stato di abilitazione, posizione solo avviso, zona, modalità attuale, mappatura dell'evento e stato dell'allarme.",
            "bullet3": "MQTT ignorato: controlla la disponibilità della sottoscrizione, il flag retain, la mappatura esatta del testo, il percorso JSON, l'ID sensore condiviso e il motivo indicato dalla diagnostica.",
            "bullet1": "Nessuna riga compare: verifica che la gestione della sorgente sia abilitata, sottoscritta o in ascolto, e che usi il topic, l'entità, il codice o il tipo di evento previsti."
          },
          "sources": {
            "title": "Proprietà della sorgente",
            "bullet3": "Entità HA: Home Assistant gestisce l'entità di origine; RUBISE ne osserva lo stato tramite un'associazione.",
            "bullet4": "Personalizzata: RUBISE o un'integrazione esterna gestisce la consegna degli eventi per un'identità creata manualmente.",
            "bullet5": "Non gestita: esiste attività senza un record gestito canonico e non è considerata attendibile automaticamente.",
            "bullet1": "RF Bridge integrato: RF Bridge gestisce abbinamento e metadati radio; Gestione sensori rispecchia l'identità gestita.",
            "bullet6": "Normalizzazione di eventi esterni: un'associazione traduce un evento scelto di Home Assistant in un evento sensore gestito.",
            "bullet2": "MQTT: Gestione MQTT gestisce sottoscrizioni e trasporto dei payload; l'associazione in Sensori trasforma i payload in eventi normalizzati.",
            "body": "L'etichetta della sorgente indica quale sottosistema gestisce rilevamento e trasporto. Gestione sensori gestisce l'identità condivisa e la politica dell'allarme."
          },
          "ha": {
            "title": "Sensori basati su entità di Home Assistant",
            "bullet3": "Scegli stati attivi che corrispondano al dominio e alla classe di dispositivo reali dell'entità.",
            "bullet1": "Usa Dispositivi -> Sensori di allarme per rilevare e collegare le entità binary_sensor supportate.",
            "bullet4": "Non associare di nuovo allo stesso flusso dei sensori una copia di compatibilità creata da RUBISE.",
            "body": "Le associazioni alle entità di Home Assistant osservano un'entità esistente e traducono gli stati attivi configurati in eventi RUBISE.",
            "bullet2": "L'entità di origine resta di proprietà di Home Assistant; eliminandola lì, l'associazione RUBISE resta non disponibile finché non viene riparata o rimossa."
          },
          "zonesModes": {
            "title": "Zone e modalità di inserimento",
            "bullet2": "Spostare un sensore cambia le regole di modalità a livello di zona che gli si applicano.",
            "bullet3": "Le eccezioni dei sensori specifiche di una modalità possono prevalere sul comportamento più generale della zona.",
            "bullet1": "I nuovi sensori possono rimanere in Non assegnati finché non li sposti tu in una zona.",
            "body": "Le zone raggruppano i sensori per area o scopo. Le modalità di inserimento decidono quali zone ed eccezioni dei sensori sono protette.",
            "bullet4": "Dopo aver cambiato la zona di un sensore di porta, perimetro o interni, controlla la politica di ritardo di ingresso e di attivazione immediata."
          },
          "edgeCases": {
            "title": "Casi limite importanti",
            "bullet2": "Un'entità di Home Assistant non disponibile non può fornire una transizione aggiornata.",
            "bullet3": "Un messaggio MQTT retained può essere ricevuto e comunque rifiutato di proposito.",
            "bullet1": "Un sensore disabilitato può avere ancora una vecchia cronologia, ma non partecipa normalmente.",
            "bullet5": "Eliminare e ricreare un ID rappresenta una nuova istanza del sensore, anche se l'ID visibile viene riutilizzato.",
            "body": "Una sorgente può essere in buono stato mentre il suo collegamento o la sua politica impediscono un esito dell'allarme, e può succedere anche il contrario.",
            "bullet4": "Due collegamenti per una stessa identità possono produrre attività duplicata, a meno che la sorgente non fornisca ID evento stabili o una pausa tra gli eventi."
          },
          "security": {
            "title": "Sicurezza e privacy",
            "bullet1": "Usa MQTT autenticato, accesso di rete limitato, topic esatti e messaggi di sicurezza non retained.",
            "bullet4": "Applica il minimo privilegio alle integrazioni esterne e disabilita una sorgente compromessa prima di indagare.",
            "bullet2": "Proteggi modifiche dei sensori, eliminazioni, mappature degli eventi esterni e impostazioni delle sorgenti con la politica del Blocco della configurazione esistente.",
            "bullet3": "La diagnostica normale non dovrebbe esporre payload grezzi, credenziali, PIN, tag, segreti dei webhook o coordinate.",
            "body": "Gli ingressi dei sensori possono avviare azioni di sicurezza, perciò i trasporti e l'accesso alla configurazione vanno trattati come superfici di controllo affidabili.",
            "warning": "Un trasporto affidabile non rende affidabile ogni ID sensore in arrivo. Identità e politica vanno comunque configurate con attenzione."
          },
          "useCases": {
            "bullet2": "PIR interno: mappatura movimento attivo/inattivo con raggruppamento dell'attività per una cronologia leggibile.",
            "title": "Schemi di configurazione comuni",
            "body": "Scegli un solo percorso di proprietà chiaro per ogni sorgente fisica.",
            "bullet5": "Integrazione di eventi di terze parti: mappatura degli eventi esterni su un ID gestito stabile.",
            "bullet4": "Dispositivo MQTT esistente: collegamento al topic esatto per ogni sensore, con i messaggi retained disattivati.",
            "bullet1": "Contatto di porta: mappatura aperto/chiuso con stato, zona di ingresso o perimetro, ritardo di ingresso facoltativo.",
            "bullet3": "Sensore di fumo o acqua: mappatura esplicita rilevato/a riposo, avvisi orientati alla sicurezza e partecipazione all'allarme scelta con cura."
          },
          "custom": {
            "title": "Sensori gestiti personalizzati",
            "bullet3": "L'integrazione esterna resta responsabile della consegna affidabile e della deduplicazione.",
            "bullet1": "Un sensore personalizzato senza associazione è inerte finché un'iniezione o un'integrazione non invia attività.",
            "warning": "L'iniezione manuale è una prova operativa e può attivare l'allarme se la politica attuale lo consente.",
            "bullet2": "Mantieni lo stesso ID del sensore per tutta la vita di una sorgente fisica, così zone, cronologia e regole restano coerenti.",
            "body": "Un sensore personalizzato è un'identità gestita stabile per la prova manuale o per un'integrazione esterna che non usa un gestore di sorgente integrato."
          },
          "overview": {
            "title": "Cosa fa Gestione sensori",
            "bullet3": "La sola cronologia delle attività non rende automaticamente una sorgente sconosciuta attendibile o in grado di attivare l'allarme.",
            "bullet2": "RF Bridge, MQTT, entità di Home Assistant, integrazioni personalizzate ed eventi esterni entrano tutti in un'unica procedura normalizzata dei sensori.",
            "bullet1": "Un sensore gestito ha un ID stabile, un nome visualizzato, un tipo, uno stato di abilitazione, metadati della sorgente, associazioni e contesto della politica.",
            "body": "Gestione sensori è il registro canonico dell'identità dei sensori e della politica dell'allarme. Le sezioni per sorgente sono viste sugli stessi record gestiti, non database di sensori separati."
          },
          "controls": {
            "title": "Cosa cambiano i controlli",
            "warning": "Inietta attività usa la vera procedura dei sensori. Usala solo per una prova deliberata.",
            "bullet2": "Reimposta le statistiche azzera i contatori derivati, non il sensore gestito né la sua configurazione.",
            "bullet4": "Elimina tiene conto della sorgente e, dopo la conferma, rimuove il record gestito e i riferimenti posseduti.",
            "body": "Modifica cambia i campi di identità e politica. I controlli di associazione cambiano il modo in cui una sorgente raggiunge quell'identità.",
            "bullet3": "Cancella la cronologia rimuove l'attività registrata secondo le salvaguardie di manutenzione, non la definizione del sensore.",
            "bullet1": "Abilita o disabilita controlla se il sensore partecipa all'elaborazione normale; non elimina la cronologia."
          },
          "mqtt": {
            "title": "Sensori e associazioni MQTT",
            "bullet4": "I messaggi di sicurezza conservati vengono rifiutati per impostazione predefinita, per evitare la riproduzione dopo un riavvio.",
            "bullet3": "I topic condivisi possono richiedere un ID sensore corrispondente, così un messaggio raggiunge solo l'associazione prevista.",
            "warning": "Non pubblicare mai comandi, credenziali, scansioni di tag o eventi attivi dei sensori di allarme con il flag retain di MQTT.",
            "bullet1": "Un'associazione per singolo sensore si sottoscrive a un unico topic esatto e non riservato e associa valori di testo o JSON configurati.",
            "bullet2": "Le associazioni di testo sono esatte e per impostazione predefinita distinguono maiuscole e minuscole. I percorsi JSON sono semplici percorsi di proprietà separati da punti, non espressioni JSONPath complete.",
            "bullet5": "I payload malformati, non associati, non corrispondenti, conservati o senza sottoscrizione non attivano l'allarme; controlla la Diagnostica MQTT per il motivo sicuro.",
            "body": "MQTT può consegnare eventi generici normalizzati dei sensori o semplici payload di stato per singolo sensore. Entrambi i percorsi entrano nella normale procedura dei sensori gestiti."
          },
          "unmanaged": {
            "title": "Sorgenti di attività non gestite",
            "bullet2": "Promuovi una sorgente solo dopo averne identificato origine, tipo e zona prevista.",
            "bullet1": "Sono visibili per revisione e diagnostica, ma non sono considerate automaticamente attendibili come normali sensori di allarme.",
            "bullet3": "Le politiche di promozione automatica dovrebbero limitarsi a trasporti attendibili ed eventi normalizzati ben formati.",
            "body": "Le righe non gestite sono comparse nelle attività o nelle statistiche ma non hanno ancora un record di sensore gestito canonico.",
            "warning": "Un ID sconosciuto può essere rumore, un'integrazione obsoleta o una sorgente di eventi non attendibile. Indaga prima di promuoverlo."
          },
          "externalEvents": {
            "title": "Normalizzazione di eventi esterni",
            "bullet3": "L'anteprima convalida la mappatura senza inviare alcun evento di allarme.",
            "bullet4": "La gestione dei sensori sconosciuti stabilisce se una nuova identità viene ignorata, esaminata o promossa.",
            "warning": "Normalizza solo eventi provenienti da integrazioni affidabili. Altrimenti un evento di Home Assistant può diventare un ingresso dell'allarme.",
            "bullet2": "Usa un ID sensore statico per una singola sorgente dedicata, oppure un percorso dinamico per un flusso di eventi affidabile con più sensori.",
            "body": "Un'associazione di eventi esterni ascolta un tipo di evento di Home Assistant e ne converte i campi in un evento sensore RUBISE normalizzato.",
            "bullet1": "Configura il tipo di evento e i percorsi delle proprietà per l'ID del sensore e per l'evento; nome, tipo, stato e data e ora sono facoltativi."
          },
          "testing": {
            "title": "Aggiungere e provare un sensore in sicurezza",
            "bullet4": "Tieni a disposizione un metodo di disinserimento autorizzato durante ogni prova dell'allarme reale.",
            "warning": "Gli strumenti di anteprima non modificano nulla; Inietta attività e gli eventi reali delle sorgenti invece sì.",
            "bullet1": "Prova prima con l'abbinamento RF, la diagnostica MQTT, lo stato dell'entità di Home Assistant o il test dell'integrazione di origine.",
            "bullet2": "Conferma l'ID gestito, il tipo, lo stato di abilitazione, la zona, la partecipazione alle modalità e la mappatura attivo/a riposo prevista.",
            "bullet3": "Esegui la prima prova fisica con l'allarme disinserito e controlla la cronologia prima di provare una modalità di inserimento controllata.",
            "body": "Parti dal proprietario della sorgente, crea o rileva l'identità, verifica il collegamento, poi conferma la politica prima di una prova con l'allarme inserito."
          },
          "pipeline": {
            "title": "La procedura normalizzata degli eventi",
            "bullet4": "Un evento normalizzato può aggiornare stato e cronologia senza attivare l'allarme.",
            "bullet1": "Il trasporto della sorgente riceve un evento, poi lo associa all'identità di un sensore gestito.",
            "bullet2": "Il tipo del sensore e l'evento associato determinano il comportamento attivo, inattivo, aperto, chiuso, rilevato o a riposo.",
            "bullet3": "Lo stato di abilitazione, la collocazione solo avviso, l'appartenenza a una zona, la politica della modalità, il ritardo di ingresso e le altre salvaguardie decidono l'esito.",
            "body": "RUBISE traduce ogni sorgente supportata in un evento sensore normalizzato prima di applicare le regole di sensore, zona, modalità e allarme."
          },
          "identity": {
            "title": "Identità del sensore e ID stabili",
            "bullet1": "Cambiare il nome visualizzato non cambia l'ID del sensore.",
            "bullet3": "La vera eliminazione gestita rimuove i riferimenti posseduti e libera l'ID per un riuso deliberato.",
            "warning": "Non codificare PIN, tag, credenziali, coordinate o altri segreti negli ID o nei nomi dei sensori.",
            "bullet2": "Più associazioni possono alimentare la stessa identità gestita quando rappresentano lo stesso sensore fisico.",
            "body": "L'ID del sensore è il contratto interno di RUBISE tra associazioni, zone, modalità, cronologia, avvisi, ricette e integrazioni."
          },
          "states": {
            "title": "Tipi, stati ed eventi dei sensori",
            "bullet1": "Le sorgenti di porte, contatti e finestre di norma corrispondono a aperto e chiuso.",
            "bullet4": "I tipi sconosciuti vengono gestiti con cautela finché il loro significato non è configurato.",
            "bullet3": "Fumo, monossido di carbonio, acqua e vibrazione dovrebbero usare associazioni esplicite rilevato/a riposo o bagnato/asciutto.",
            "bullet5": "Gli eventi di telecomandi e pulsanti richiedono una politica esplicita prima di poter richiedere azioni di allarme, SOS o ricette.",
            "bullet2": "Le sorgenti di movimento e PIR di norma corrispondono ad attivo e inattivo; l'attività ripetuta può essere raggruppata per la visualizzazione senza ritardare il primo evento di allarme.",
            "body": "Il tipo di sensore dà significato agli eventi. Porte e contatti hanno uno stato; movimento, vibrazione, fumo, acqua e ingressi remoti possono usare semantiche diverse di attivo e a riposo."
          },
          "sosRecipes": {
            "title": "SOS, ricette e ingressi remoti",
            "bullet3": "A telecomandi e pulsanti conviene assegnare un solo scopo chiaro, per evitare azioni duplicate.",
            "body": "Le sorgenti di emergenza e i trigger di automazione usano politiche esplicite, sopra l'identità del sensore gestito.",
            "bullet1": "Le sorgenti SOS / Coercizione si configurano separatamente e possono essere solo di emergenza oppure partecipare anche all'allarme.",
            "warning": "Prova gli ingressi di emergenza e di automazione solo dopo aver avvisato tutte le persone che potrebbero ricevere notifiche o azioni sull'hardware.",
            "bullet2": "I trigger Smart Arm possono richiedere l'inserimento tramite la normale procedura dell'allarme; non ne aggirano mai le regole di stato e di autorizzazione."
          },
          "history": {
            "title": "Cronologia, statistiche e mappa di calore",
            "bullet4": "La cronologia dell'allarme registra gli esiti dell'allarme, non ogni messaggio a livello di trasporto.",
            "bullet3": "La diagnostica RF e i registri delle sorgenti possono conservare il contesto di trasporto separatamente dalla normale cronologia dei sensori.",
            "bullet2": "Reimpostare le statistiche, svuotare la cronologia dell'attività, ripulire la mappa di calore ed eliminare un sensore gestito sono operazioni distinte.",
            "bullet1": "Il raggruppamento dell'attività cambia solo la presentazione; il primo evento normalizzato raggiunge comunque subito la valutazione dell'allarme.",
            "body": "L'attività dei sensori offre attività recente, cronologia del sensore, statistiche, analisi con mappa di calore e contesto degli incidenti dell'allarme."
          },
          "rf": {
            "title": "Sensori RF integrati ed esterni",
            "warning": "Conferma protocollo, codice, tipo di sensore e zona prima di provare una sorgente RF con l'allarme inserito.",
            "bullet3": "Gli eventi di compatibilità esterni sono solo in uscita e non vengono mai riaccettati in RUBISE come osservazioni RF.",
            "bullet4": "Eliminare un sensore RF integrato rimuove il suo record abbinato in RF Bridge tramite il gestore proprietario.",
            "bullet1": "Modifica qui il nome o il tipo gestito; i metadati RF integrati vengono sincronizzati con il record abbinato.",
            "bullet2": "I sensori binari RF facoltativi di Home Assistant sono copie di compatibilità, non una seconda sorgente da reinserire in RUBISE.",
            "body": "Abbina e diagnostica i sensori integrati a 433 MHz in RF Bridge. Il record abbinato viene rispecchiato in Gestione sensori con lo stesso ID stabile del sensore."
          },
          "alerts": {
            "title": "Avvisi dei sensori e sensori solo avviso",
            "bullet2": "L'attività dei sensori solo avviso può comunque comparire nella cronologia del sensore e nella diagnostica.",
            "bullet3": "Pianificazioni, pause tra gli avvisi, destinazioni e modalità di invio appartengono alla regola dell'avviso del sensore.",
            "warning": "Spostare un sensore protetto in solo avviso lo esclude dall'attivazione dell'allarme in ogni modalità.",
            "body": "Gli avvisi dei sensori possono notificare l'attività di un sensore indipendentemente dal ciclo principale dell'allarme.",
            "bullet1": "La zona nascosta solo avviso mantiene un sensore disponibile per gli avvisi dei sensori ed evita che attivi il normale allarme."
          }
        },
        "snapshot": {
          "managed": "Sensori gestiti",
          "enabled": "Sensori abilitati",
          "alertOnly": "Sensori solo avviso",
          "unassigned": "Sensori non assegnati",
          "externalMappings": "Associazioni di eventi esterni",
          "unmanaged": "Sorgenti di attività non gestite"
        },
        "intro": "Comprendi identità del sensore, proprietà della sorgente, associazioni, partecipazione all'allarme, prove e rimozione sicura in RUBISE Home Alarm.",
        "safetyNote": "Le modifiche ai sensori possono cambiare ciò che attiva l'allarme. Controlla zona, stato di abilitazione, associazioni e partecipazione alle modalità del sensore prima di affidartici."
      },
      "cameras": {
        "snapshot": {
          "managed": "Telecamere gestite",
          "alerts": "Canali abilitati per gli avvisi",
          "alarm": "Canali abilitati per l'allarme"
        },
        "related": {
          "sensors": "Apri Sensori",
          "zones": "Apri Zone",
          "modes": "Apri Modalità",
          "alerts": "Apri Avvisi dei sensori",
          "cameras": "Apri Telecamere"
        },
        "sections": {
          "testing": {
            "title": "Prova",
            "bullet1": "Il test non sopprime l'elaborazione reale dell'allarme. Provalo con cautela quando l'allarme è inserito.",
            "bullet2": "Controlla l'ultimo rilevamento, la disponibilità della sorgente, la profondità della coda e lo stato di riconnessione ONVIF.",
            "body": "Esegui il test passivo di rilevamento della telecamera, attiva separatamente Persona e Movimento generico e verifica che solo il sensore Persona configurato entri nel percorso dell'allarme."
          },
          "privacy": {
            "title": "Privacy",
            "warning": "Non inserire URL di flussi con password nei nomi delle telecamere, nei topic o nelle etichette delle sorgenti manuali.",
            "body": "RUBISE memorizza identità della telecamera, tipo di rilevamento, data e ora e contesto dell'allarme. Non registra video, audio, volti né istantanee di configurazione."
          },
          "onvif": {
            "title": "ONVIF diretto",
            "bullet1": "Rileva un dispositivo locale oppure inserisci il suo indirizzo IP privato e la porta, prova le credenziali, poi controlla profili e topic.",
            "bullet3": "Le credenziali sono conservate dalla voce di configurazione di HA, non dal registro delle telecamere di RUBISE né dal backup portatile dei Sensori.",
            "bullet2": "I topic diretti partono solo come diagnostica. Osserva il topic reale e l'esatto elemento booleano prima di promuovere un canale Persona.",
            "warning": "Una connessione ONVIF non riuscita riguarda solo quella telecamera diretta; dopo un ripristino su un'altra installazione di HA, ricollega le credenziali.",
            "body": "Usa le entità ONVIF di HA quando la telecamera è già configurata in Home Assistant. ONVIF diretto serve per le telecamere locali che richiedono un percorso eventi separato."
          },
          "sources": {
            "title": "Sorgenti delle telecamere",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC e istantanee sono percorsi multimediali, non sorgenti di rilevamento.",
            "bullet1": "Usa l'associazione manuale per NVR, entità modello e analisi esterne al dispositivo telecamera. Separa un canale in Gestione sensori quando serve una zona diversa.",
            "body": "I dispositivi telecamera di Home Assistant espongono automaticamente i propri sensori binari e le entità evento dello stesso dispositivo, inclusi i dispositivi con più profili video ONVIF."
          },
          "overview": {
            "title": "Proprietà della telecamera",
            "body": "Una telecamera è un dispositivo con funzioni multimediali e di rilevamento indipendenti. RUBISE usa i metadati di rilevamento; Home Assistant e l'integrazione della telecamera gestiscono video, codec, flussi e controlli del produttore."
          },
          "alerts": {
            "title": "Avvisi e stato",
            "bullet1": "Lo Stato di salute del sistema avvisa quando una sorgente di rilevamento della telecamera abilitata e in uso attivo manca o non è disponibile.",
            "body": "Avviso e Attivazione dell'allarme sono controlli di canale indipendenti. Le regole degli Avvisi dei sensori possono riguardare canali precisi di un solo Sensore telecamera. Il solo contenuto multimediale offline non revoca un'entità di rilevamento integra."
          },
          "media": {
            "title": "Contenuti multimediali e controlli",
            "bullet2": "Usa l'integrazione HA proprietaria per i controlli del produttore e le impostazioni del flusso.",
            "bullet1": "Una sorgente solo video non può attivare un allarme senza un'entità di rilevamento.",
            "body": "Apri telecamera usa la vista telecamera di Home Assistant. Scatta istantanea richiede a HA un'immagine singola tramite proxy per la configurazione e non la salva in RUBISE."
          },
          "recovery": {
            "title": "Riparazione e ripristino",
            "bullet2": "I backup portatili dei Sensori contengono i metadati e i canali delle telecamere, ma non le password ONVIF dirette.",
            "bullet1": "Le telecamere disattivate conservano i loro record ma non elaborano eventi. Le telecamere escluse restano fuori dal rilevamento attivo.",
            "body": "Aggiorna le funzionalità per aggiungere nuove entità di rilevamento HA senza sostituire le associazioni esistenti. Riassocia un canale esistente per conservare il suo ID di Gestione sensori."
          },
          "personOnly": {
            "title": "Configurazione dell'allarme solo per Persona",
            "warning": "I nuovi canali vengono osservati passivamente; i percorsi di avviso e di allarme partono disattivati.",
            "bullet1": "Lascia il Movimento generico solo osservato, oppure attiva gli Avvisi dei sensori senza attivare l'attivazione dell'allarme.",
            "bullet2": "Il nome di un canale può far pensare al rilevamento di persone, ma non dimostra che gli eventi vengano consegnati. Verifica prima una transizione reale.",
            "body": "Registra la telecamera, attiva Attivazione dell'allarme sul canale Persona osservato, poi assegna il suo Sensore telecamera gestito a una zona di ingresso in Sensori o Zone. Lì scegli la partecipazione alle modalità di inserimento."
          }
        },
        "title": "Guida alle telecamere",
        "intro": "Collega i rilevamenti delle telecamere a RUBISE senza spostare nell'integrazione dell'allarme la trasmissione video né l'analisi.",
        "safetyNote": "Le modifiche al rilevamento delle telecamere possono influire sulla copertura dell'allarme. Verifica l'esatta sorgente Persona e la sua zona prima di affidartici."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} percorsi di notifica sono interessati da dispositivi rimossi. Controlla il ripristino oppure sostituisci i percorsi.",
      "notifications_one": "{{count}} percorso di notifica è interessato da dispositivi rimossi. Controlla il ripristino oppure sostituisci il percorso.",
      "recipes": "{{count}} dipendenze di notifiche Smart Arm o di Inserimento rapido sono interessate da dispositivi rimossi.",
      "recipes_one": "{{count}} dipendenza di notifiche Smart Arm o di Inserimento rapido è interessata da dispositivi rimossi.",
      "sos": "{{count}} dipendenze di invio SOS o di dispositivi attendibili sono interessate da dispositivi rimossi. L'autorità di sicurezza richiede una nuova approvazione manuale.",
      "sos_one": "{{count}} dipendenza di invio SOS o di dispositivo attendibile è interessata da dispositivi rimossi. L'autorità di sicurezza richiede una nuova approvazione manuale.",
      "action": "Controlla i dispositivi rimossi"
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Anteprima del recupero",
        "package": "Importa il pacchetto cifrato",
        "export": "Esporta il pacchetto cifrato",
        "apply": "Ripristina le voci corrispondenti",
        "raw": "Ripristina vault grezzo e chiave",
        "download": "Scarica il pacchetto cifrato"
      },
      "title": "Recupero del vault delle impronte digitali",
      "raw": {
        "vault": "File grezzo del vault delle impronte digitali",
        "key": "File grezzo della chiave del vault delle impronte digitali"
      },
      "package": {
        "file": "Pacchetto di recupero cifrato",
        "passphrase": "Passphrase del pacchetto di recupero",
        "newPassphrase": "Nuova passphrase del pacchetto di recupero"
      },
      "errors": {
        "fileRequired": "Scegli tutti i file di recupero richiesti.",
        "fileTooLarge": "I file di recupero delle impronte digitali devono essere di 4 MB o meno."
      },
      "preview": "Corrispondenti {{matched}}, conflitti {{conflicts}}, ignorati {{ignored}}.",
      "exported": "Pacchetto di recupero delle impronte digitali cifrato scaricato.",
      "acknowledgement": "Ho capito che questa operazione gestisce materiale di autorizzazione dei moduli riutilizzabile.",
      "description": "Recupera il materiale di autorizzazione riutilizzabile dei moduli Grow, separatamente dai normali backup portabili.",
      "restored": "Voci del vault corrispondenti mancanti ripristinate. Ogni lettore interessato richiede ora una nuova verifica in tempo reale.",
      "warning": "Questo materiale può autorizzare i moduli di impronte digitali protetti. Conserva i pacchetti esportati offline e non includerli mai nella diagnostica o nei backup normali."
    },
    "mqttWizard": {
      "title": "Aggiungi sensore MQTT",
      "steps": {
        "confirm": "Conferma",
        "details": "Nome",
        "done": "Fatto",
        "listen": "Ascolto",
        "ecosystem": "Tipo di dispositivo",
        "import": "Scegli i dispositivi",
        "test": "Prova",
        "protect": "Protezione"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensori ricevuti da un ricevitore radio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Sensori Shelly di porta, finestra e movimento e ingressi Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Interruttori e ingressi Tasmota collegati a un contatto di porta, finestra o movimento."
        },
        "generic": {
          "name": "Altro dispositivo",
          "description": "Qualsiasi altro dispositivo: inserisci il topic da ascoltare."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Sensori Zigbee tramite Zigbee2MQTT. Puoi anche importarli tutti in una volta."
        },
        "tasmota_rf": {
          "name": "Bridge RF Tasmota",
          "description": "Sensori a 433 MHz ricevuti da un Sonoff RF Bridge con Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Sensori binari ESPHome che pubblicano su MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Sensori a 433 MHz ricevuti da un OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Dispositivo",
        "topic": "Topic",
        "code": "Codice",
        "sensorType": "Tipo di sensore",
        "name": "Nome",
        "sensorId": "ID del sensore",
        "stateField": "Campo di stato",
        "health": "Segnalazione dello stato",
        "learnTopic": "Topic da ascoltare",
        "baseTopicHelp": "Di solito zigbee2mqtt.",
        "baseTopic": "Topic base di Zigbee2MQTT",
        "sensorIdHelp": "Lettere minuscole, numeri e trattini bassi.",
        "learnTopicHelp": "Ad esempio home/garage/#. Un carattere jolly sull'intero broker non è consentito.",
        "protection": "Protezione",
        "advanced": "Avanzate"
      },
      "actions": {
        "listen": "Avvia l'ascolto",
        "stop": "Interrompi",
        "back": "Indietro",
        "next": "Avanti",
        "add": "Aggiungi sensore",
        "refresh": "Aggiorna",
        "useSecondCode": "Usalo",
        "finish": "Fine",
        "saving": "Salvataggio…",
        "addAnother": "Aggiungine un altro",
        "listenAgain": "Ascolta di nuovo",
        "importDevices": "Importa dispositivi",
        "importSelected": "Importa {{count}}",
        "importSelected_one": "Importa {{count}}",
        "swap": "Scambia i due valori",
        "advanced": "Configura manualmente",
        "turnOnInput": "Attiva l'ingresso dei sensori MQTT",
        "walkTest": "Esegui un test di passaggio completo"
      },
      "values": {
        "open": "Aperto",
        "closed": "Chiuso",
        "detected": "Rilevato",
        "clear": "A riposo",
        "active": "Attivo",
        "inactive": "Inattivo",
        "wet": "Bagnato",
        "dry": "Asciutto"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "nessuno",
        "tamper": "manomissione",
        "signal": "segnale",
        "battery": "batteria"
      },
      "badges": {
        "likely": "Più probabile",
        "alreadyAdded": "Già aggiunto",
        "bothStates": "Entrambi gli stati rilevati",
        "messages": "{{count}} messaggi",
        "messages_one": "{{count}} messaggio"
      },
      "codeLabel": "Codice {{code}}",
      "errors": {
        "nameRequired": "Inserisci un nome.",
        "unknown_preset": "Tipo di dispositivo sconosciuto.",
        "invalid_topic": "Il topic non è valido.",
        "nothingSelected": "Scegli almeno un dispositivo.",
        "topic_required": "Inserisci un topic da ascoltare.",
        "invalid_base_topic": "Il topic base non è valido.",
        "sensor_id_exists": "Esiste già un sensore con questo ID.",
        "generic": "Non è stato possibile configurare il sensore MQTT.",
        "noActiveValue": "Non è stato acquisito nessun valore per lo stato In allarme.",
        "binding_overlap": "Un altro sensore usa già questo topic e questo valore.",
        "idFormat": "Per l'ID del sensore usa lettere minuscole, numeri e trattini bassi.",
        "topic_too_broad": "Quel topic ascolterebbe l'intero broker. Usa un topic più specifico.",
        "mqtt_unavailable": "Il bridge MQTT non è in esecuzione. Attiva prima il bridge MQTT in Gestione MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT non ha risposto. Controlla il topic base e che Zigbee2MQTT sia in esecuzione.",
        "mqtt_bridge_off": "L'ingresso dei sensori MQTT è disattivato. Attivalo prima.",
        "unknown_zone": "Quella zona non esiste più. Scegline un'altra.",
        "invalid_protection": "Scegli come il sensore deve proteggere la tua casa.",
        "ha_mqtt_not_set_up": "L'integrazione MQTT di Home Assistant non è configurata. Aggiungila prima in Impostazioni → Dispositivi e servizi.",
        "broker_disconnected": "Home Assistant non è connesso al broker MQTT. Controlla il broker e l'integrazione MQTT."
      },
      "listenEnded": "Ascolto interrotto",
      "confirmed": "Entrambi gli stati confermati.",
      "waiting": "In attesa del sensore…",
      "done": "{{count}} sensore/i aggiunto/i.",
      "done_one": "{{count}} sensore/i aggiunto/i.",
      "listening": "In ascolto… ancora {{seconds}} s",
      "autoClears": "Torna a riposo da solo dopo {{seconds}} s",
      "loadingDevices": "Lettura dell'elenco dei dispositivi Zigbee2MQTT…",
      "noDevices": "Non è stato trovato nessun sensore Zigbee2MQTT supportato.",
      "willTurnOnInput": "L'ingresso dei sensori MQTT verrà attivato quando salvi.",
      "nothingHeard": "Non è stato rilevato nulla. Controlla il tipo di dispositivo e ascolta di nuovo.",
      "triggerNow": {
        "openmqttgateway": "Ora attiva il sensore: apri la porta o premi il pulsante del telecomando.",
        "rtl_433": "Ora attiva il sensore: apri la porta o premi il pulsante del telecomando.",
        "generic": "Ora attiva il sensore. I dispositivi che inviano un messaggio compaiono qui sotto.",
        "tasmota": "Ora attiva il sensore: apri la porta o la finestra, oppure premi il pulsante.",
        "esphome": "Ora attiva il sensore: apri la porta o la finestra oppure passa davanti al sensore di movimento.",
        "shelly": "Ora attiva il sensore: apri la porta o la finestra oppure passa davanti al sensore di movimento.",
        "zigbee2mqtt": "Ora attiva il sensore: apri la porta o la finestra, passa davanti al sensore di movimento o premi il pulsante.",
        "tasmota_rf": "Ora attiva il sensore: apri la porta o premi il pulsante del telecomando. I sensori RF ripetono il codice più volte: è normale."
      },
      "unconfirmedNote": "È stato rilevato un solo stato. Puoi continuare, ma controlla prima i valori.",
      "inputOff": "L'ingresso dei sensori MQTT è disattivato, quindi i sensori MQTT non possono ancora raggiungere l'allarme.",
      "doOpposite": "Ora fai l'opposto (chiudi la porta o la finestra) così RUBISE può confermare entrambi gli stati.",
      "ecosystemIntro": "Da dove invia i messaggi MQTT il sensore? RUBISE compila per te il topic e i valori.",
      "importIntro": "Scegli i sensori da aggiungere. Per ciascuno vengono configurati per te il campo di stato, i valori di aperto/chiuso, la disponibilità e la batteria.",
      "secondCode": "Subito dopo questo è arrivato un altro codice ({{code}}). Se è un sensore di porta con codici separati per aperto e chiuso, usalo come codice di chiusura.",
      "readiness": {
        "blocked": {
          "input": "L'ingresso dei sensori MQTT è disattivato, quindi i sensori MQTT non possono ancora raggiungere l'allarme.",
          "broker": "Home Assistant al momento non riesce a raggiungere il tuo broker MQTT.",
          "haMqtt": "L'integrazione MQTT di Home Assistant non è ancora configurata, quindi RUBISE non può ascoltare nessun dispositivo MQTT."
        },
        "haMqtt": {
          "fix": "Configura MQTT",
          "label": "Integrazione MQTT di Home Assistant",
          "help": "Aggiungi l'integrazione MQTT (ad esempio con il componente aggiuntivo broker Mosquitto) in Impostazioni → Dispositivi e servizi."
        },
        "title": "Prima di iniziare",
        "broker": {
          "fix": "Apri le impostazioni MQTT",
          "label": "Connesso al broker MQTT",
          "help": "Controlla che il broker sia in esecuzione e che indirizzo, nome utente e password dell'integrazione MQTT siano corretti."
        },
        "input": {
          "label": "Ingresso dei sensori MQTT di RUBISE",
          "help": "Attiva il bridge MQTT e le associazioni per singolo sensore."
        },
        "allReady": "MQTT è connesso e l'ingresso dei sensori è attivo."
      },
      "test": {
        "waiting": "In attesa del sensore…",
        "message": "un messaggio",
        "received": "Ricevuto: {{state}}",
        "policyOff": "Ignorato con l'allarme inserito: {{modes}}.",
        "policyInstant": "{{mode}}: l'allarme suona subito.",
        "trigger": {
          "moment": "Ora attivalo una volta. RUBISE lo mostra qui quando lo riceve.",
          "stateful": "Ora aprilo e chiudilo una volta. RUBISE lo mostra qui quando lo riceve."
        },
        "policyNotify": "Avvisa {{group}} in qualsiasi momento e non fa mai suonare l'allarme.",
        "policyDelay": "{{mode}}: hai {{seconds}} s per disinserire prima che l'allarme suoni.",
        "triggerMany": "Attiva ogni sensore una volta. Ognuno riceve un segno di spunta quando RUBISE lo riceve.",
        "sensorAlertsOn": "Gli Avvisi dei sensori erano disattivati e ora sono attivi, così possono essere inviate le notifiche di pericolo."
      },
      "protect": {
        "none": "Nessuna zona",
        "suggested": "Consigliato",
        "notify": "Avvisami sempre",
        "noAlarmType": "Pulsanti e telecomandi non fanno mai suonare l'allarme: usali nelle Ricette.",
        "noneHelp": "Sconsigliato: il sensore conta in ogni modalità di inserimento, senza tempo per disinserire.",
        "noneWarning": "Senza una zona questo sensore è attivo in ogni modalità di inserimento, senza ritardo di ingresso: {{summary}}.",
        "noTargets": "Per ora non c'è nessuno in {{group}}, quindi le notifiche non andrebbero a nessuno. Aggiungi un telefono in Notifiche.",
        "notifyHelp": "Non fa mai suonare l'allarme. Invia una notifica a {{group}} ogni volta che si attiva, con l'allarme inserito o no.",
        "introHazard": "I sensori di fumo, perdite e CO di solito ti avvisano in qualsiasi momento invece di far suonare l'allarme antifurto.",
        "intro": "Come deve proteggere la casa questo sensore? La riga sotto ogni scelta mostra cosa fa in ciascuna modalità di inserimento."
      }
    },
    "zonePolicy": {
      "off": "Disattivato",
      "instant": "Immediato",
      "delay": "{{seconds}} s per disinserire",
      "unassignedWarning": "Nessuna zona: attivo in ogni modalità di inserimento, senza tempo per disinserire. Scegli una zona in Zone."
    }
  },
  "history": {
    "title": "Cronologia dell'allarme",
    "subtitle": "Registro eventi · attività dei sensori · riproduzione",
    "panelFailed": "Impossibile caricare il pannello Cronologia dell'allarme",
    "loading": "Caricamento...",
    "failedToLoad": "Caricamento non riuscito",
    "failedToLoadData": "Impossibile caricare i dati",
    "retry": "Riprova",
    "refresh": "Aggiorna",
    "csvLabel": "CSV",
    "exportCsv": "Esporta CSV",
    "print": "Stampa",
    "choosePrint": "Scegli cosa stampare",
    "theme": "Tema",
    "noDataTitle": "Ancora nessun dato",
    "noDataDetail": "Gli eventi compariranno qui man mano che usi il sistema di allarme.",
    "newActivity": "Rilevata nuova attività dell'allarme",
    "dismiss": "Chiudi",
    "tabs": {
      "timeline": "Sequenza temporale",
      "timelineShort": "Ora",
      "alarms": "Allarmi",
      "alarmsShort": "All.",
      "sensors": "Sensori",
      "sensorsShort": "Sens.",
      "users": "Utenti",
      "usersShort": "Ut.",
      "heatmap": "Mappa di calore",
      "heatmapShort": "Mappa",
      "maintenance": "Manutenzione",
      "maintenanceShort": "Manut."
    },
    "date": {
      "today": "Oggi"
    },
    "common": {
      "unknown": "Sconosciuto",
      "unknownMode": "Modalità sconosciuta",
      "unknownSensor": "Sensore sconosciuto",
      "unknownAction": "azione sconosciuta",
      "eventSingular": "{{count}} evento",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventi",
      "eventPlural_one": "{{count}} eventi",
      "triggerSingular": "{{count}} attivazione",
      "triggerSingular_one": "{{count}} attivazione",
      "triggerPlural": "{{count}} attivazioni",
      "triggerPlural_one": "{{count}} attivazioni",
      "itemSingular": "{{count}} elemento corrispondente",
      "itemSingular_one": "{{count}} elemento corrispondente",
      "itemPlural": "{{count}} elementi corrispondenti",
      "itemPlural_one": "{{count}} elementi corrispondenti",
      "itemForDaySingular": "{{count}} elemento corrispondente per questo giorno",
      "itemForDaySingular_one": "{{count}} elemento corrispondente per questo giorno",
      "itemForDayPlural": "{{count}} elementi corrispondenti per questo giorno",
      "itemForDayPlural_one": "{{count}} elementi corrispondenti per questo giorno",
      "noEvents": "Nessun evento"
    },
    "themes": {
      "light": "Chiaro",
      "dark": "Scuro",
      "system": "Sistema"
    },
    "themeFamilies": {
      "current": "Tema attuale",
      "blue": "Blu / Predefinito",
      "noir": "Noir",
      "red": "Rosso",
      "gold": "Oro",
      "green": "Verde",
      "pink": "Rosa",
      "barebones": "Essenziale"
    },
    "modes": {
      "disarmed": "Disinserito",
      "armed_home": "Casa",
      "armed_away": "Fuori casa",
      "armed_night": "Notte",
      "armed_vacation": "Vacanza",
      "armed_custom_bypass": "Bypass personalizzato",
      "triggered": "In allarme",
      "pending": "In attesa",
      "arming": "Inserimento"
    },
    "contexts": {
      "instant": "Immediato",
      "triggered": "In allarme"
    },
    "results": {
      "success": "riuscito",
      "failure": "non riuscito",
      "blocked": "bloccato",
      "warn": "avviso",
      "cancelled": "annullato"
    },
    "actions": {
      "arm_home": "Inserisci (casa)",
      "arm_away": "Inserisci (fuori casa)",
      "arm_night": "Inserisci (notte)",
      "arm_vacation": "Inserisci (vacanza)",
      "arm_custom_bypass": "Inserisci con bypass personalizzato",
      "disarm": "Disinserisci",
      "set_pin": "Imposta PIN",
      "set_delays": "Imposta ritardi",
      "failed_pin": "PIN errato",
      "locked_out": "Blocco del sistema",
      "locked": "Rifiutato (sistema bloccato)",
      "command_pin_cancelled": "Inserimento del PIN annullato",
      "history_purge_recoverable": "Cronologia eliminata",
      "history_cleanup": "Pulizia della cronologia",
      "history_restore": "Cronologia ripristinata",
      "history_recovery_deleted": "Snapshot di ripristino eliminato",
      "history_settings_update": "Impostazioni della cronologia aggiornate",
      "armed_with_open_sensors": "Inserito con sensori aperti",
      "entry_delay_started": "Ritardo di ingresso avviato",
      "configuration_updated": "Configurazione aggiornata",
      "configuration_auto_configured": "Sensore configurato automaticamente",
      "configuration_created": "Elemento di configurazione creato",
      "configuration_deleted": "Elemento di configurazione eliminato"
    },
    "timeline": {
      "filters": {
        "trigger": "Attivazione dell'allarme",
        "trigger_event": "Sensore scattato",
        "sensor": "Evento del sensore",
        "user": "Inser. / Disinser.",
        "system": "Sistema"
      },
      "types": {
        "trigger": "Attivazione dell'allarme",
        "trigger_event": "Sensore scattato",
        "sensor": "Evento del sensore",
        "user": "Azione dell'utente",
        "system": "Evento di sistema"
      },
      "openCalendar": "Apri il calendario",
      "calendar": "Calendario",
      "noMatchingEvents": "Nessun evento corrisponde ai filtri attuali.",
      "replay": "Riproduci",
      "session": "Sessione",
      "details": {
        "mode": "Modalità",
        "sensor": "Sensore",
        "events": "Eventi",
        "closed": "Chiusa",
        "zone": "Zona",
        "context": "Contesto",
        "id": "ID",
        "type": "Tipo",
        "event": "Evento",
        "state": "Stato",
        "time": "Ora",
        "user": "Utente",
        "action": "Azione",
        "result": "Risultato",
        "details": "Dettagli"
      }
    },
    "alarms": {
      "noTriggers": "Nessuna attivazione dell'allarme registrata finora.",
      "noSubEvents": "Nessun sottoevento registrato."
    },
    "sensors": {
      "noActivity": "Nessuna attività dei sensori registrata finora."
    },
    "users": {
      "noActivity": "Nessuna attività degli utenti registrata finora.",
      "correctPinLockout": "PIN corretto - blocco applicato",
      "failedAttemptBefore": "{{count}} tentativo non riuscito prima del codice corretto",
      "failedAttemptBefore_one": "{{count}} tentativo non riuscito prima del codice corretto",
      "failedAttemptsBefore": "{{count}} tentativi non riusciti prima del codice corretto",
      "failedAttemptsBefore_one": "{{count}} tentativi non riusciti prima del codice corretto",
      "timestamp": "Data e ora",
      "userId": "ID utente",
      "details": "Dettagli",
      "pinEntered": "PIN inserito",
      "digits": "{{count}} cifre",
      "digits_one": "{{count}} cifra",
      "note": "Nota",
      "validPinRejected": "PIN valido rifiutato - blocco del sistema attivo",
      "unknown": "Sconosciuto",
      "pinFailures": "PIN errati",
      "episode": "episodio {{number}}",
      "attemptSingular": "{{count}} tentativo",
      "attemptSingular_one": "{{count}} tentativo",
      "attemptPlural": "{{count}} tentativi",
      "attemptPlural_one": "{{count}} tentativi",
      "lockedDuration": "bloccato {{duration}}",
      "noLockout": "nessun blocco",
      "failedAttempts": "Tentativi non riusciti",
      "systemLocked": "Sistema bloccato",
      "duringLockout": "Durante il blocco",
      "correctPin": "PIN corretto",
      "accessRejected": "Accesso rifiutato",
      "correctPinBadge": "PIN CORRETTO"
    },
    "heatmap": {
      "noData": "Nessun dato dei sensori disponibile per la mappa di calore.",
      "activeSensors": "Sensori attivi",
      "events": "Eventi",
      "anomalies": "Anomalie",
      "days": "{{count}} giorni",
      "days_one": "{{count}} giorno",
      "sensor": "Sensore",
      "eventSingular": "{{count}} evento",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventi",
      "eventPlural_one": "{{count}} eventi",
      "noEvents": "nessun evento",
      "anomaly": "Anomalia",
      "lastSeen": "Visto l'ultima volta",
      "avgInterval": "Intervallo medio",
      "samples": "Campioni",
      "pattern": "Schema",
      "activeDays": "Giorni attivi",
      "totalEvents": "Eventi totali",
      "stateBreakdown": "Ripartizione degli stati",
      "lessThanOneDay": "< 1 giorno",
      "avgDays": "{{count}} giorni",
      "avgDays_one": "{{count}} giorno",
      "inRange": "{{count}} nel periodo",
      "inRange_one": "{{count}} nel periodo",
      "activeInRange": "Attivi nel periodo",
      "trackedAnalytics": "Analisi tracciate",
      "hiddenRows": "Righe nascoste",
      "showAllAnalytics": "Mostra tutte le righe di analisi",
      "showAllAnalyticsHelp": "Includi le righe di analisi tracciate anche quando il sensore non ha avuto attività nel periodo selezionato.",
      "hide": "Nascondi",
      "hideFromHeatmap": "Nascondi dalla mappa di calore",
      "noActivityInRange": "Nessun sensore ha avuto attività nel periodo selezionato di {{days}} giorni. Usa Mostra tutte le righe di analisi per esaminare i sensori tracciati meno recenti.",
      "status": {
        "current": "Attuale",
        "inactive": "Inattivo",
        "removed": "Rimosso",
        "history_only": "Solo cronologia",
        "analytics_only": "Solo analisi",
        "hidden": "Nascosta"
      }
    },
    "calendar": {
      "previousMonth": "Mese precedente",
      "nextMonth": "Mese successivo",
      "close": "Chiudi",
      "latest": "Più recente",
      "activeDaySingular": "{{count}} giorno attivo questo mese",
      "activeDaySingular_one": "{{count}} giorno attivo questo mese",
      "activeDayPlural": "{{count}} giorni attivi questo mese",
      "activeDayPlural_one": "{{count}} giorni attivi questo mese",
      "noActivityThisMonth": "Nessuna attività questo mese",
      "jumpHere": "{{date}} - vai qui",
      "weekdays": {
        "su": "Do",
        "mo": "Lu",
        "tu": "Ma",
        "we": "Me",
        "th": "Gi",
        "fr": "Ve",
        "sa": "Sa",
        "mon": "Lun",
        "tue": "Mar",
        "wed": "Mer",
        "thu": "Gio",
        "fri": "Ven",
        "sat": "Sab",
        "sun": "Dom"
      }
    },
    "replay": {
      "title": "Modalità riproduzione",
      "stop": "Interrompi",
      "noEvents": "Nessun evento da riprodurre."
    },
    "printDialog": {
      "title": "Stampa {{title}}",
      "description": "Scegli i giorni e i tipi di elemento da includere prima che venga generata l'anteprima di stampa.",
      "allDays": "Tutti i giorni",
      "latest7": "Ultimi 7 giorni",
      "latest30": "Ultimi 30 giorni",
      "clearDays": "Deseleziona i giorni",
      "allTypes": "Tutti: {{type}}",
      "clearTypes": "Deseleziona: {{type}}",
      "daysHelp": "Riduci l'archivio solo alle date che vuoi davvero su carta.",
      "typesHelp": "Mantieni solo le categorie di righe che contano per questo rapporto.",
      "noFilters": "Questa scheda al momento non offre filtri di stampa aggiuntivi, quindi verrà stampata l'intera vista.",
      "cancel": "Annulla",
      "print": "Stampa",
      "defaultRecentNote": "Per impostazione predefinita vengono usati gli ultimi 7 giorni, così l'anteprima di stampa resta leggera. Passa a tutti i giorni quando ti serve l'archivio completo.",
      "allRowsSummary": "Tutte le righe della scheda attuale",
      "allDaysSummary": "tutti i giorni",
      "allTypesSummary": "tutti i tipi di elemento",
      "unableToPrepare": "Impossibile preparare i filtri di stampa",
      "printFailed": "Stampa non riuscita",
      "noDataForView": "Nessun dato per questa vista.",
      "documentTitle": "Cronologia dell'allarme - {{title}}",
      "eventLog": "Registro eventi di RUBISE Home Alarm",
      "printed": "Stampato {{time}}",
      "rows": "Righe: {{count}}",
      "rows_one": "Righe: {{count}}",
      "footer": "Generato dal pannello Cronologia di RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Sequenza temporale",
      "alarms": "Allarmi",
      "sensors": "Sensori",
      "users": "Utenti",
      "heatmap": "Mappa di calore ({{days}} giorni)",
      "days": "Giorni",
      "itemTypes": "Tipi di elemento",
      "timelineItemTypes": "Tipi di voce della sequenza",
      "alarmItemTypes": "Tipi di elemento degli allarmi",
      "sensorEventTypes": "Tipi di evento dei sensori",
      "userActionTypes": "Tipi di azione degli utenti",
      "daysColumns": "Giorni / colonne",
      "sensorStatus": "Stato dei sensori",
      "triggerSummary": "Riepilogo delle attivazioni",
      "anomalySensors": "Sensori con anomalie",
      "activeSensors": "Sensori attivi",
      "idleSensors": "Sensori inattivi",
      "statusAnomaly": "Anomalia",
      "statusActive": "Attivo",
      "statusIdle": "Inattivo"
    },
    "csv": {
      "ts": "Data e ora",
      "type": "Tipo",
      "title": "Titolo",
      "start": "Inizio",
      "mode": "Modalità",
      "initialSensor": "Sensore iniziale",
      "eventTs": "Data e ora dell'evento",
      "eventSensor": "Sensore dell'evento",
      "zone": "Zona",
      "context": "Contesto",
      "day": "Giorno",
      "sensorId": "ID del sensore",
      "sensorName": "Nome del sensore",
      "sensorType": "Tipo di sensore",
      "event": "Evento",
      "state": "Stato",
      "userId": "ID utente",
      "userName": "Nome utente",
      "action": "Azione",
      "result": "Risultato",
      "details": "Dettagli",
      "time": "Ora",
      "sensor": "Sensore",
      "id": "ID",
      "total": "Totale",
      "lastSeen": "Visto l'ultima volta",
      "status": "Stato"
    },
    "maintenance": {
      "title": "Manutenzione della cronologia",
      "description": "Pulisci l'attività meno recente, gestisci la conservazione e recupera le modifiche di manutenzione recenti. La Sequenza temporale resta la vista principale della cronologia.",
      "adminPin": "PIN amministratore",
      "retention": {
        "title": "Politica di conservazione",
        "description": "Scegli per quanto tempo RUBISE conserva la cronologia visibile e gli snapshot di ripristino. La conservazione è bloccata a 30 giorni o più, tranne gli eventi di sicurezza, che si possono conservare per sempre con -1.",
        "security": "Giorni di conservazione degli eventi di sicurezza",
        "foreverHint": "Usa -1 per conservare gli eventi di sicurezza per sempre. Qualsiasi altro valore viene mantenuto a 30 giorni o più.",
        "sensorActivity": "Giorni di conservazione dell'attività dei sensori",
        "heatmap": "Giorni di conservazione delle analisi della mappa di calore",
        "recovery": "Giorni di eliminazione recuperabile",
        "minimumHelp": "Minimo 30 giorni.",
        "recoveryHelp": "Minimo 30 giorni. Gli snapshot di ripristino scadono secondo questa politica di conservazione e qui non si eliminano manualmente.",
        "flushInterval": "Salva la cronologia ogni (secondi)",
        "flushIntervalHelp": "2-60 secondi; predefinito 10. Un'interruzione di corrente può far perdere la cronologia informativa non salvata. I contatori di sicurezza e le conferme di ricezione vengono salvati subito.",
        "mergeInterval": "Unisci la cronologia ogni (minuti)",
        "mergeIntervalHelp": "1-1440 minuti; predefinito 15. I salvataggi del registro continuano durante le unioni.",
        "rfLearningHelp": "Questi intervalli valgono anche per l'apprendimento RF. La conservazione della cronologia non elimina i dati di addestramento RF."
      },
      "counts": {
        "visibleEvents": "Eventi visibili",
        "alarmTriggers": "Attivazioni dell'allarme",
        "sensorActivity": "Attività dei sensori",
        "sensorProfiles": "Profili dei sensori",
        "visible_events": "Eventi visibili",
        "activity_days": "Giorni di attività",
        "activity_events": "Eventi di attività",
        "user_activity_days": "Giorni di attività degli utenti",
        "user_events": "Eventi degli utenti",
        "alarm_triggers": "Attivazioni dell'allarme",
        "alarm_trigger_events": "Eventi di attivazione",
        "sensor_stats": "Profili dei sensori",
        "activity_sessions": "Sessioni di attività",
        "heatmap_analytics": "Analisi della mappa di calore",
        "security_events": "Eventi di sicurezza",
        "internalDiagnostics": "Diagnostica interna"
      },
      "scopes": {
        "sensorActivity": "Attività dei sensori",
        "sensorActivityHelp": "Rimuove le vecchie righe di attività dei sensori dalla Sequenza temporale e da Sensori.",
        "heatmapAnalytics": "Analisi della mappa di calore",
        "heatmapAnalyticsHelp": "Rimuove le vecchie analisi dei profili dei sensori dalla mappa di calore.",
        "securityEvents": "Eventi di sicurezza",
        "securityEventsHelp": "Include le attivazioni dell'allarme e le righe di controllo di utenti e amministratori. Usalo solo per una manutenzione deliberata."
      },
      "cleanup": {
        "title": "Assistente di pulizia",
        "description": "Visualizza in anteprima i vecchi record prima della pulizia. Prima di rimuovere qualsiasi cosa viene creato uno snapshot di ripristino.",
        "olderThan": "Rimuovi i record più vecchi di (giorni)",
        "securityWarning": "La cronologia di sicurezza è sensibile ai fini del controllo. Includila solo se vuoi davvero pulire i vecchi record di allarme e utenti.",
        "confirmSecurity": "Capisco che questa pulizia include gli eventi di sicurezza.",
        "olderThanHelp": "Minimo 14 giorni. Visualizza prima l'anteprima per confermare esattamente cosa verrà rimosso.",
        "fullWarning": "Questa pulizia rimuoverebbe tutta la Cronologia attualmente visibile. Usala solo se vuoi deliberatamente una pulizia simile a un'eliminazione.",
        "confirmFull": "Capisco che questa pulizia rimuoverà tutta la Cronologia attualmente visibile."
      },
      "purge": {
        "title": "Eliminazione recuperabile",
        "description": "Svuota subito la Cronologia visibile conservando uno snapshot di ripristino per il periodo di recupero configurato.",
        "warning": "Questo nasconde subito i dati correnti del pannello Cronologia. Uno snapshot di ripristino viene conservato temporaneamente, così puoi ripristinarlo da questa scheda.",
        "confirm": "Capisco che questo svuoterà subito la Cronologia visibile.",
        "confirmHelp": "Lo snapshot di ripristino resta disponibile finché la politica di conservazione non lo fa scadere.",
        "quotaTitle": "Limite mensile di eliminazioni",
        "quotaHelp": "Per {{month}} restano {{remaining}} eliminazioni recuperabili su {{limit}}.",
        "quotaBlocked": "Il limite mensile di eliminazioni recuperabili è stato raggiunto. I nuovi snapshot di eliminazione sono bloccati fino al mese prossimo."
      },
      "preview": {
        "title": "Anteprima",
        "cutoff": "{{total}} elemento/i sarebbero interessati per i record più vecchi di {{days}} giorni.",
        "total": "{{total}} elemento/i sarebbero interessati."
      },
      "recovery": {
        "title": "Snapshot di ripristino",
        "description": "Gli snapshot vengono creati prima di un'eliminazione recuperabile o di una pulizia e scadono automaticamente.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Creato {{time}}",
        "expires": "Scade {{time}}",
        "empty": "Nessuno snapshot di ripristino disponibile.",
        "additiveHelp": "Il ripristino è additivo: unisce le righe recuperate alla Cronologia attuale senza sostituire le voci più recenti.",
        "retentionManagedHelp": "Gli snapshot vengono rimossi solo dalla politica di conservazione, non da questa interfaccia di manutenzione."
      },
      "actions": {
        "saveSettings": "Salva le impostazioni di conservazione",
        "previewCleanup": "Anteprima della pulizia",
        "runCleanup": "Esegui la pulizia",
        "previewPurge": "Anteprima eliminazione",
        "purgeVisible": "Elimina la cronologia visibile",
        "restoreMerge": "Ripristina unendo",
        "restoreReplace": "Ripristina sostituendo",
        "deleteSnapshot": "Elimina snapshot",
        "restoreSnapshot": "Ripristina snapshot"
      },
      "messages": {
        "settingsSaved": "Impostazioni della cronologia salvate.",
        "purgeComplete": "La cronologia visibile è stata eliminata e il recupero è disponibile.",
        "cleanupComplete": "Pulizia della cronologia completata.",
        "restoreComplete": "Snapshot di ripristino ripristinato.",
        "snapshotDeleted": "Snapshot di ripristino eliminato.",
        "heatmapSensorUnhidden": "Riga della mappa di calore ripristinata."
      },
      "errors": {
        "noHass": "L'API di Home Assistant non è pronta.",
        "loadFailed": "Impossibile caricare i dati di manutenzione della cronologia.",
        "saveFailed": "Impossibile salvare le impostazioni della cronologia.",
        "previewFailed": "Impossibile visualizzare l'anteprima dell'azione di manutenzione.",
        "purgeFailed": "Impossibile eliminare la cronologia visibile.",
        "cleanupFailed": "Impossibile eseguire la pulizia.",
        "restoreFailed": "Impossibile ripristinare lo snapshot di ripristino.",
        "deleteFailed": "Impossibile eliminare lo snapshot di ripristino.",
        "heatmapDisplayFailed": "Impossibile aggiornare le impostazioni di visualizzazione della mappa di calore."
      },
      "adminPinAction": "PIN amministratore per le azioni protette",
      "adminPinActionHelp": "Necessario per salvare le impostazioni, eseguire la pulizia, eliminare la cronologia visibile o ripristinare gli snapshot. Le azioni di anteprima non richiedono il PIN.",
      "pinRequired": "Inserisci un PIN amministratore per eseguire questa azione protetta.",
      "heatmapDisplay": {
        "title": "Mappa di calore",
        "description": "Gestisci quali righe di analisi compaiono nella mappa di calore senza eliminare la cronologia né le analisi dei sensori.",
        "explanation": "Per impostazione predefinita la mappa di calore ora mostra i sensori con attività nel periodo selezionato. Le righe nascoste sono nascoste solo alla vista: la cronologia dell'allarme e le analisi della mappa di calore restano disponibili finché la pulizia della conservazione non le rimuove.",
        "analyticsRetentionHelp": "La conservazione delle analisi della mappa di calore è controllata dalla politica di conservazione qui sopra ed è indipendente dal periodo di visualizzazione di 7/14/30 giorni della mappa di calore.",
        "hiddenTitle": "Righe nascoste della mappa di calore",
        "hiddenEmpty": "Nessuna riga della mappa di calore è nascosta.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Mostra di nuovo"
      }
    },
    "appearancePreview": {
      "alarm": "Attivazione dell'allarme",
      "sensor": "Attività dei sensori",
      "user": "Azione dell'utente",
      "title": "Anteprima dell'aspetto"
    },
    "eventColorModes": {
      "themed": "Usa il tema selezionato",
      "semantic": "Mantieni i colori delle categorie"
    },
    "appearance": "Aspetto",
    "themeFamily": "Tema colori",
    "navigation": "Vista della cronologia",
    "eventColors": "Colori degli eventi",
    "search": "Cerca nella cronologia",
    "colorMode": "Modalità chiara e scura",
    "appearanceDescriptions": {
      "semantic": "Mantiene colori distinti per allarme, sensore e utente, così le categorie di eventi restano subito riconoscibili.",
      "themed": "Usa il tema colori selezionato per gli accenti degli eventi, mantenendo etichette, icone e testo accessibile.",
      "family": "Cambia superfici, bordi, accenti, grafici e controlli selezionati del pannello senza cambiare il significato degli eventi."
    },
    "searchPlaceholder": "Cerca nomi, azioni, sensori, modalità e risultati"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Allarme scattato",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Allarme inserito",
      "message": "Modalità: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Allarme inserito",
      "message": "{{user_name}} ha inserito l'allarme · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Allarme disinserito",
      "message": "Sistema disinserito"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Allarme disinserito",
      "message": "{{user_name}} ha disinserito l'allarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentativo di PIN errato",
      "message": "Possibile accesso non autorizzato"
    },
    "locked_out": {
      "title": "🔒 Sistema bloccato",
      "message": "Troppi tentativi. Bloccato per {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Avviso SOS / Coercizione",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensore silenzioso",
      "message": "{{sensor}} inattivo da {{days}} giorni"
    },
    "sensor_alert": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor}} ha rilevato attività"
    },
    "sensor_alert_open": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor_name}} è stato aperto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor_name}} ha rilevato movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor_name}} ha rilevato acqua"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor_name}} ha rilevato fumo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Avviso del sensore",
      "message": "{{sensor_name}} ha rilevato gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Avviso di prova",
      "message": "Prova di {{rule_name}}. L'allarme non è scattato."
    },
    "alarm_still_active": {
      "title": "🚨 Allarme ancora attivo",
      "message": "L'allarme è attivo da {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Escalation dell'allarme",
      "message": "L'allarme è ancora attivo dopo {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Escalation SOS",
      "message": "Un incidente SOS / Coercizione è ancora attivo dopo {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Escalation di coercizione",
      "message": "Un incidente di coercizione è ancora attivo dopo {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Allarme scattato",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergenza SOS in corso",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Incidente di coercizione in corso",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disinserimento accettato",
      "message": "L'allarme è stato disinserito dall'azione della notifica."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disinserimento rifiutato",
      "message": "Non è stato possibile disinserire l'allarme dall'azione della notifica."
    },
    "sos_action_clear_accepted": {
      "title": "SOS chiuso",
      "message": "L'incidente SOS è stato chiuso."
    },
    "sos_action_clear_rejected": {
      "title": "Chiusura SOS rifiutata",
      "message": "Non è stato possibile chiudere l'incidente SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS preso in carico",
      "message": "L'incidente SOS è stato preso in carico. Chiudilo quando l'emergenza è risolta."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Presa in carico dell'SOS rifiutata",
      "message": "Non è stato possibile prendere in carico l'incidente SOS."
    },
    "notification_action_expired": {
      "title": "Azione scaduta",
      "message": "Questa azione di notifica senza PIN è scaduta. Apri RUBISE Home Alarm per lo stato attuale."
    },
    "notification_action_no_longer_applies": {
      "title": "Azione non più valida",
      "message": "Questa azione di notifica non corrisponde più allo stato attuale dell'allarme o dell'incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Allarme ancora in corso",
      "message": "L'allarme è in corso da {{duration_text}}. Ultimo sensore: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Allarme ancora in corso",
      "message": "L'allarme è in corso da {{duration_text}}. Ultimo sensore: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {{incident_id}} è attivo da {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {{incident_id}} è attivo da {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente di coercizione ancora attivo",
      "message": "L'incidente {{incident_id}} è attivo da {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente di coercizione ancora attivo",
      "message": "L'incidente {{incident_id}} è attivo da {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Ritardo di ingresso avviato",
      "message": "{{sensor_name}} è stato aperto con l'allarme {{alarm_state_label}}. Disinserisci entro {{remaining_text}} per evitare l'allarme."
    },
    "entry_delay_started_actionable": {
      "title": "Ritardo di ingresso avviato",
      "message": "{{sensor_name}} è stato aperto con l'allarme {{alarm_state_label}}. Disinserisci entro {{remaining_text}} per evitare l'allarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ritardo di ingresso disinserito",
      "message": "L'avviso del ritardo di ingresso è stato disinserito."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Disinserimento del ritardo di ingresso rifiutato",
      "message": "Non è stato possibile disinserire l'avviso del ritardo di ingresso dall'azione della notifica."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Inserimento rapido disponibile",
      "message": "{{departure_entity_name}} ha lasciato casa. Tocca per inserire l'allarme in modalità {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Inserire l'allarme?",
      "message": "{{rule_name}} chiede di inserire l'allarme in modalità {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Allarme inserito {{mode_label}}",
      "message": "Allarme inserito dall'uscita del telefono alle {{time}}, dopo l'uscita di {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Richiesta di inserimento non applicata",
      "message": "L'allarme è già inserito in modalità {{current_mode}}. Disinserisci e inserisci di nuovo per cambiare modalità."
    },
    "phone_departure_arm_failed": {
      "title": "Inserimento all'uscita non riuscito",
      "message": "Non è stato possibile richiedere {{mode_label}} dopo l'uscita. Motivo: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Inserimento all'uscita saltato",
      "message": "{{profile_name}} non ha richiesto l'inserimento. Motivo: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Richiesta di inserimento non applicata",
      "message": "L'allarme è già inserito in modalità {{current_mode}}. Disinserisci e inserisci di nuovo per cambiare modalità."
    },
    "sensor_battery_low": {
      "title": "🪫 Batteria scarica",
      "message": "La batteria di {{sensor}} è scarica"
    },
    "sensor_offline": {
      "title": "📴 Sensore offline",
      "message": "{{sensor}} ha smesso di riportare"
    },
    "sensor_tamper": {
      "title": "⚠️ Manomissione del sensore",
      "message": "{{sensor}} segnala una manomissione"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena silenziata",
      "message": "La sirena è stata silenziata. L'allarme è ancora in corso."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena non silenziata",
      "message": "Non è stato possibile silenziare la sirena dall'azione della notifica."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Inserito con sensori aperti",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Dimensioni scheda",
        "description": "Ridimensiona la scheda allarme della Panoramica per dashboard, tablet o pannelli a muro.",
        "custom": "Dimensione libera",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Visualizzazione SOS / Coercizione",
        "description": "Controlla come la Smart Alarm Card mostra gli incidenti di emergenza attivi. La coercizione silenziosa resta nascosta, a meno che non sia attivata esplicitamente.",
        "showSosIncidents": {
          "label": "Mostra gli incidenti SOS",
          "description": "Mostra sulla scheda gli incidenti SOS visibili o di panico sonoro."
        },
        "showDuressIncidents": {
          "label": "Mostra gli incidenti di coercizione",
          "description": "Mostra su questa scheda gli incidenti di coercizione silenziosa. Lascia disattivato per le dashboard condivise o pubbliche."
        },
        "showButton": {
          "label": "Mostra il pulsante SOS visibile",
          "description": "Aggiunge un pulsante SOS da tenere premuto per confermare. È disattivato per impostazione predefinita per evitare azioni di panico accidentali."
        },
        "holdSeconds": {
          "label": "Durata della pressione del pulsante SOS",
          "description": "Per quanto tempo va tenuto premuto il pulsante SOS visibile prima che compaia la conferma."
        },
        "showAcknowledge": {
          "label": "Mostra l'azione Prendi in carico",
          "description": "Consente alla scheda di prendere in carico gli incidenti attivi quando la politica del backend lo permette."
        },
        "showClear": {
          "label": "Mostra l'azione Chiudi",
          "description": "Consente alla scheda di chiudere gli incidenti attivi quando la politica del backend lo permette."
        }
      }
    },
    "editor": {
      "size": "Dimensioni scheda",
      "custom": "Personalizzata",
      "customSize": "Dimensione libera",
      "theme": "Tema",
      "matchThemeElements": "Adatta i controlli al tema",
      "themeGlow": "Alone del tema",
      "everyday": "Uso quotidiano",
      "appearance": "Aspetto",
      "changed": "Modificato",
      "showHeaderIcon": "Mostra l'icona nell'intestazione",
      "pinTakeoverEnabled": "Schermata di conferma del PIN",
      "pinTakeoverTimeout": "Tempo massimo per la conferma del PIN",
      "keypadButtonSize": "Dimensione dei tasti del tastierino",
      "keypadDensity": "Spaziatura del tastierino",
      "advancedKeypad": "Opzioni del tastierino",
      "keypadMode": "Comportamento del tastierino",
      "activeSensorLimit": "Sensori attivi mostrati",
      "recentActivityLimit": "Attività recente mostrata",
      "general": "Generale",
      "entity": "Entità",
      "name": "Nome",
      "content": "Contenuto",
      "keypadPin": "Tastierino e PIN",
      "feedback": "Riscontro"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Piccola",
        "medium": "Media",
        "large": "Grande",
        "xl": "Molto grande",
        "custom": "Personalizzata"
      },
      "density": {
        "compact": "Compatta",
        "balanced": "Equilibrata",
        "comfortable": "Ampia"
      }
    },
    "takeover": {
      "title": "Conferma il comando",
      "prompt": "Inserisci un PIN valido per confermare: {{action}}.",
      "cancel": "Annulla",
      "ok": "OK",
      "timeout": "Si annulla tra {{seconds}} s",
      "accepted": "Comando accettato",
      "cancelled": "Inserimento del PIN annullato",
      "expired": "Tempo scaduto per l'inserimento del PIN",
      "invalidPin": "PIN non valido",
      "lockedOut": "Bloccato",
      "commandRejected": "Comando rifiutato"
    },
    "layouts": {
      "monitorLabel": "Monitor dei sensori",
      "recentCount": "{{count}} recenti",
      "recentCount_one": "{{count}} recente"
    },
    "sos": {
      "title": "Incidente SOS attivo",
      "duressTitle": "Incidente di emergenza attivo",
      "active": "Attivo",
      "acknowledged": "Preso in carico",
      "activeFor": "attivo da {{time}}",
      "source": "Origine: {{source}}",
      "acknowledge": "Prendi in carico",
      "acknowledgeWithPin": "Prendi in carico con PIN",
      "clear": "Chiudi",
      "clearWithPin": "Chiudi con PIN",
      "acknowledgeCommand": "Prendi in carico l'incidente SOS",
      "clearCommand": "Chiudi l'incidente SOS",
      "noActiveIncident": "Nessun incidente SOS attivo",
      "button": "SOS",
      "buttonAria": "Tieni premuto per avviare l'emergenza SOS",
      "buttonHold": "Tieni premuto {{seconds}} s",
      "behaviors": {
        "silent_duress": "Coercizione silenziosa",
        "silent_disarm": "Coercizione silenziosa",
        "loud_panic": "Panico con allarme sonoro",
        "incident_only": "Solo incidente",
        "trigger_alarm": "Attiva l'allarme",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Ultima attività:",
      "lastActivityShortLabel": "Ultima:"
    },
    "more": {
      "showAll": "Mostra tutto",
      "back": "Indietro",
      "close": "Chiudi",
      "recentActivityTitle": "Attività recente",
      "activeSensorsTitle": "Sensori attivi",
      "count": "{{count}} elementi",
      "count_one": "{{count}} elemento"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Ora dell'attività",
        "elapsed": "Quanto tempo fa",
        "clock": "Ora esatta",
        "both": "Entrambi"
      },
      "moreViewMode": {
        "label": "Vista dei dettagli",
        "takeover": "Schermata della scheda",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "URL dell'icona personalizzata",
        "description": "URL dell'immagine facoltativo. Se non è disponibile, viene usato l'emblema RUBISE."
      },
      "hiddenAction": {
        "title": "Azione nascosta",
        "enabled": "Attiva l'azione nascosta",
        "description": "Gesto nascosto facoltativo per le azioni di emergenza/SOS senza mostrare un pulsante SOS visibile.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Disattivato",
          "cornerTopLeft": "Tieni premuto l'angolo in alto a sinistra",
          "cornerTopRight": "Tieni premuto l'angolo in alto a destra",
          "cornerBottomLeft": "Tieni premuto l'angolo in basso a sinistra",
          "cornerBottomRight": "Tieni premuto l'angolo in basso a destra",
          "holdDisarm": "Tieni premuto Disinserisci",
          "holdPinButton": "Tieni premuto un tasto del tastierino"
        },
        "holdSeconds": "Durata della pressione",
        "pinButton": "Tasto del tastierino",
        "confirm": "Richiedi conferma",
        "disarmWarning": "Se Disinserisci apre la conferma con PIN, configura come alternativa un gesto con un tasto del tastierino."
      }
    },
    "hiddenAction": {
      "ready": "Azione pronta",
      "confirm": "Conferma",
      "cancel": "Annulla",
      "sent": "Azione inviata",
      "failed": "Azione non riuscita",
      "prompt": "Conferma questa azione oppure annulla."
    },
    "credentialAuth": {
      "ready": "{{user}} autenticato",
      "nextAction": "La prossima azione di inserimento o disinserimento consentita userà questa credenziale."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Registra la risorsa della scheda personalizzata RUBISE, poi riavvia o ricarica Home Assistant prima di aggiungere la scheda alla dashboard.",
      "resource": {
        "title": "Risorsa della scheda",
        "register": "Registra la risorsa della Smart Card",
        "check": "Controlla la risorsa",
        "installed": "Installata",
        "missing": "Mancante",
        "reloadRequired": "Registrata",
        "manualRequired": "Configurazione manuale necessaria",
        "unknown": "Sconosciuto",
        "registered": "Registrata",
        "refreshNotice": "Risorsa registrata. Riavvia o ricarica Home Assistant prima di aggiungere la scheda RUBISE nell'editor della dashboard.",
        "reloadNotice": "Riavvia o ricarica Home Assistant prima di aggiungere la scheda RUBISE nell'editor della dashboard.",
        "refreshHelp": "Se la scheda non compare nel selettore delle schede, riavvia o ricarica Home Assistant e poi riapri l'editor della dashboard.",
        "refreshButton": "Ricarica Home Assistant",
        "refreshConfirm": "Ricaricare Home Assistant ora? Le modifiche non salvate alla dashboard potrebbero andare perse."
      },
      "suggestions": {
        "title": "Suggerimenti di configurazione",
        "expert": {
          "title": "Esperto",
          "description": "Registra la risorsa della scheda, poi aggiungi la scheda manualmente a qualsiasi dashboard."
        },
        "recommended": {
          "title": "Consigliato",
          "description": "Usa la scheda intelligente RUBISE come scheda principale dell'allarme. Aggiungila manualmente alla Panoramica dopo aver registrato la risorsa. Puoi rimuovere o nascondere tu stesso la scheda allarme predefinita di Home Assistant se vuoi una sola scheda visibile."
        },
        "compatibility": {
          "title": "Compatibilità",
          "description": "Usa entrambe le schede. Lascia visibile la scheda allarme predefinita di Home Assistant e aggiungi accanto la scheda intelligente RUBISE."
        }
      },
      "manual": {
        "title": "Configurazione manuale della scheda",
        "subtitle": "URL della risorsa e YAML di esempio per la configurazione avanzata/manuale.",
        "resourceUrl": "URL della risorsa",
        "resourceType": "Tipo di risorsa",
        "module": "Modulo JavaScript",
        "cardYaml": "YAML della scheda",
        "copyResource": "Copia l'URL della risorsa",
        "copyYaml": "Copia lo YAML della scheda",
        "copied": "Copiato"
      }
    },
    "header": {
      "title": "Scheda allarme",
      "description": "Registra la risorsa della scheda RUBISE, riavvia o ricarica Home Assistant, poi aggiungi e configura ogni scheda RUBISE dall'editor delle schede della dashboard.",
      "guidance": "Ogni scheda della dashboard può avere il proprio layout, dimensione, tema, comportamento del tastierino e visualizzazione dei sensori. Le impostazioni della singola scheda hanno la priorità."
    }
  },
  "notificationsHelp": {
    "sections": {
      "escalation": "Escalation",
      "rules": "Regole",
      "groups": "Gruppi",
      "general": "Generali",
      "devices": "Dispositivi",
      "quickSetup": "Configurazione completa",
      "editor": "Editor dei messaggi",
      "testing": "Lista di prova",
      "troubleshooting": "Risoluzione dei problemi",
      "history": "Cronologia delle notifiche",
      "security": "Privacy e sicurezza",
      "overview": "Come funzionano le notifiche",
      "actionable": "Notifiche interattive",
      "reminders": "Promemoria di allarme ancora in corso",
      "transports": "Tipi di destinazione e compatibilità"
    },
    "tab": "Guida",
    "copy": "Copia",
    "copied": "Copiato",
    "historyResults": {
      "failed": {
        "title": "Non riuscito",
        "description": "RUBISE ha tentato la richiesta, ma non è riuscita o è scaduta. La spiegazione è ripulita dai dati sensibili."
      },
      "skipped": {
        "title": "Saltato",
        "description": "RUBISE non ha inviato intenzionalmente a questa destinazione perché era disattivata, vuota, filtrata, deduplicata o superata da un invio più recente."
      },
      "pending": {
        "title": "In attesa",
        "description": "La richiesta è partita, ma non ha ancora un esito finale del servizio."
      },
      "accepted": {
        "title": "Accettato",
        "description": "Home Assistant ha completato la chiamata al servizio notify. Questo non dimostra che il telefono l'abbia mostrata né che una persona l'abbia letta."
      },
      "interrupted": {
        "title": "Interrotto",
        "description": "RUBISE si è riavviato o ricaricato prima che l'esito fosse noto."
      }
    },
    "content": {
      "escalationEventTitle": "Evento di Home Assistant",
      "placeholderTitle": "Segnaposto",
      "groupsPurposeTitle": "Perché usare i gruppi",
      "ruleSeverityTitle": "Gravità dell'evento",
      "timerModeTitle": "Promemoria a tempo",
      "alarmEscalationTitle": "Escalation dell'allarme",
      "severityTitle": "Comportamento per gravità",
      "escalationTargetsTitle": "Destinazioni aggiuntive",
      "actionableOptionalTitle": "Facoltative per scelta",
      "compatibilityTitle": "Modalità di compatibilità",
      "languageTemplatesTitle": "Modelli per lingua",
      "rulesPurposeTitle": "Regole di instradamento degli eventi",
      "generalEnableTitle": "Attiva le notifiche",
      "groupResolutionTitle": "Suddivisione per dispositivo",
      "activityGatedTitle": "Richiedi nuova attività",
      "replaceIncidentTitle": "Sostituisci per incidente",
      "deviceLanguageTitle": "Lingua delle notifiche",
      "platformTitle": "Funzionalità della piattaforma",
      "sosActionsTitle": "Azioni sugli incidenti SOS",
      "currentRegistryTitle": "Registro attuale degli eventi",
      "noPinActionsTitle": "Azioni senza PIN",
      "validationTitle": "Anteprima e convalida",
      "historyRetentionTitle": "Conservazione e svuotamento",
      "generalShortcutsTitle": "Scorciatoie di configurazione",
      "writingTitle": "Scrivere messaggi utili",
      "emptyGroupTitle": "Gruppi vuoti o disattivati",
      "reminderRepeatTitle": "Ripetizione e numero massimo",
      "defaultModeTitle": "Modalità di notifica predefinita",
      "deliveryOrderTitle": "Ordine di risoluzione del comportamento",
      "deviceTemplatesTitle": "Modelli specifici del dispositivo",
      "sharedEngineTitle": "Un unico motore di invio condiviso",
      "volumeOverrideTitle": "Volume forzato e personalizzazione del dispositivo",
      "reminderEscalationTitle": "Promemoria o escalation",
      "sosEscalationTitle": "Escalation di SOS e coercizione",
      "editorDeliveryTitle": "Personalizzazione del comportamento di invio",
      "historyGroupsTitle": "Gruppi e dispositivi risolti",
      "historyDismissedTitle": "Eventi di ricezione e di chiusura",
      "historyPrivacyTitle": "Anteprima del messaggio e privacy",
      "earlyActivityTitle": "Attività prima dell'intervallo",
      "disarmActionTitle": "Disinserimento e verifica del PIN",
      "receiptTitle": "Politica di conferma di ricezione di Companion",
      "ruleTemplateDifferenceTitle": "Regole di instradamento e modelli",
      "durableActionsTitle": "Azioni durevoli protette da PIN",
      "deliveryKeysTitle": "Chiavi di comportamento di invio disponibili",
      "ruleTargetsTitle": "Destinazioni e protezione dai duplicati",
      "deviceIdentityTitle": "Identità e trasporto della destinazione",
      "editorReceiptTitle": "Personalizza conferma di ricezione",
      "groupHistoryTitle": "Cronologia dopo le modifiche alla configurazione",
      "receiptKeysTitle": "Chiavi disponibili della politica di conferma di ricezione",
      "historyReceiptsTitle": "Accettazione del servizio e conferma di ricezione",
      "deviceLanguageBody": "Ogni dispositivo può ricevere la propria lingua, indipendente da quella del pannello.",
      "compatibilityBody": "Invia separatamente i messaggi del ciclo di vita per i dispositivi con supporto limitato alla sostituzione.",
      "groupsPurposeBody": "I gruppi forniscono insiemi di destinatari riutilizzabili, come amministratori o contatti di emergenza.",
      "historyGroupsBody": "L'invio a un gruppo crea un record per ogni dispositivo risolto e conserva l'instradamento originale.",
      "escalationTargetsBody": "Le destinazioni dell'escalation vengono contattate dopo il ritardo e non sostituiscono quelle immediate dell'evento.",
      "openRubiseBody": "Apri RUBISE porta al pannello pertinente. Di per sé non modifica lo stato dell'allarme o dell'incidente.",
      "activityGatedBody": "Un promemoria viene inviato solo dopo una nuova attività dei sensori idonea mentre l'allarme resta in corso.",
      "ruleSeverityBody": "La gravità influisce sul comportamento del dispositivo, a meno che esista una personalizzazione più specifica dell'evento o dell'Editor dei messaggi.",
      "actionableOptionalBody": "Una notifica può restare solo informativa. Attiva le azioni solo dove il controllo remoto è appropriato.",
      "templateFallbackDiagram": "personalizzazione del dispositivo\n  -> personalizzazione dell'evento per lingua\n  -> modello base dell'evento\n  -> ripiego integrato sicuro",
      "escalationEventBody": "Un evento facoltativo permette alle automazioni avanzate di reagire. Usa un nome stabile ed evita segreti nei payload.",
      "sosActionsBody": "Le azioni di presa in carico o chiusura dell'SOS usano la politica di controllo degli incidenti e il percorso di autorizzazione configurato.",
      "clearReplaceBody": "Cancella la visualizzazione precedente prima di inviare la fase più recente, senza invalidare le azioni durevoli né la cronologia.",
      "deviceTemplatesBody": "Una personalizzazione del dispositivo può specializzare un singolo endpoint. Usale di rado, così il testo condiviso resta gestibile.",
      "ruleTemplateDifferenceBody": "Le regole stabiliscono chi riceve un evento. L'Editor dei messaggi stabilisce cosa vedono e può personalizzare il comportamento di invio.",
      "rulesPurposeBody": "Le regole decidono quali dispositivi o gruppi ricevono ogni evento strutturato. Non confrontano i titoli dei messaggi già elaborati.",
      "disarmActionBody": "Disinserisci protetto da PIN apre la procedura sicura di RUBISE. I PIN non vengono mai memorizzati nei modelli né nella Cronologia delle notifiche.",
      "validationBody": "Visualizza l'anteprima di ogni lingua e prova il dispositivo previsto, i nomi lunghi, le etichette delle azioni, la gravità, il comportamento e le conferme di ricezione.",
      "historyRetentionBody": "Lo svuotamento rimuove solo i record di invio delle notifiche, non la Cronologia dell'allarme, la cronologia SOS, la configurazione né gli incidenti.",
      "noPinActionsBody": "Le azioni senza PIN richiedono una configurazione esplicita e un ambito limitato; non devono diventare controlli permanenti riutilizzabili.",
      "replaceIncidentBody": "Una fase del ciclo di vita più avanzata può sostituire visivamente una fase precedente. Allarme scattato deve restare più recente di Ritardo di ingresso.",
      "escalationSafety": "L'escalation può avvisare altre persone o rivelare lo stato SOS. Prova ritardi, limiti di ripetizione, destinatari e listener.",
      "historyDismissedBody": "Gli orari supportati di ricezione e chiusura sono prove di interazione con il dispositivo. Chiuso può significare scartato o sostituito.",
      "groupHistoryBody": "La Cronologia conserva istantanee sicure dei nomi di destinazioni e gruppi per il suo periodo di conservazione, senza conservare le credenziali dei servizi.",
      "placeholderBody": "Usa solo i segnaposto elencati per l'evento. Prova il contesto facoltativo mancante invece di inserire in silenzio dati non correlati.",
      "quickSetupIntro": "Completa questi passaggi in ordine per una prima configurazione prevedibile. Prova ogni livello prima di aggiungere l'escalation o le personalizzazioni dei dispositivi.",
      "alarmEscalationBody": "Configura ritardo, gravità, destinazioni aggiuntive, evento facoltativo, intervallo di ripetizione e numero massimo di ripetizioni per gli allarmi irrisolti.",
      "sosEscalationBody": "L'escalation SOS è indipendente. La coercizione silenziosa può rivelare lo stato di emergenza, quindi scegli destinazioni attendibili e prova la procedura.",
      "editorDeliveryBody": "Eredita mantiene il comportamento normale. Silenzioso, Vibrazione o Suono espliciti sostituiscono quel modello di evento e vengono registrati nella cronologia.",
      "escalationIntro": "L'escalation scatta solo quando un allarme o un incidente SOS resta irrisolto dopo il suo ritardo. Le destinazioni immediate vengono avvisate per prime.",
      "testingIntro": "Prova dall'invio semplice fino al comportamento del ciclo di vita. Una prova di base non dimostra l'instradamento dell'allarme, le personalizzazioni, le azioni né le conferme di ricezione.",
      "emptyGroupBody": "Un gruppo senza destinazioni abilitate non può inviare nulla. RUBISE registra un risultato sicuro di invio saltato e non inventa un destinatario di riserva.",
      "historyIntro": "La Cronologia delle notifiche è un registro operativo a breve conservazione che spiega perché RUBISE ha scelto una destinazione e cosa ha potuto verificare.",
      "deviceIdentityBody": "Scegli la destinazione rilevata o l'identificatore esatto dell'endpoint. Il nome RUBISE descrittivo è solo un'etichetta: l'invio usa il tipo di destinazione e l'identificatore di trasporto salvati.",
      "severityBody": "Info, Avviso, Critico ed Emergenza possono corrispondere a silenzioso, vibrazione o suono. Le personalizzazioni esplicite dell'Editor dei messaggi hanno la precedenza.",
      "generalShortcutsBody": "Usa le scorciatoie di Generali per passare direttamente alle impostazioni correlate. Cambiare scheda mantiene i valori delle bozze già presenti in Notifiche.",
      "reminderRepeatBody": "I tempi di ripetizione regolano i promemoria successivi. Un massimo limita gli invii; zero può continuare fino alla risoluzione, dove l'interfaccia indica questo comportamento.",
      "actionableIntro": "Le notifiche interattive aggiungono comandi come Disinserisci o Apri RUBISE. Le richieste passano comunque dall'autorizzazione e dai controlli di stato di RUBISE.",
      "timerModeBody": "Se la nuova attività non è richiesta, il promemoria arriva all'intervallo configurato. Il messaggio continua a indicare da quanto tempo l'allarme è in corso.",
      "actionSecurityWarning": "Considera le notifiche interattive come telecomandi. Preferisci la protezione con PIN, i dispositivi attendibili e il minor numero di azioni necessarie.",
      "languageTemplatesBody": "Modifica un evento e una lingua alla volta. La lingua del dispositivo seleziona il catalogo usato e il testo personalizzato mancante segue la catena di ripiego.",
      "reminderEscalationBody": "I promemoria tengono informati i destinatari attuali. L'escalation può contattare altri destinatari o generare un evento di automazione dopo un ulteriore ritardo.",
      "writingBody": "Inizia con il fatto del ciclo di vita, poi origine e tempi. Nei promemoria la durata dell'allarme è l'informazione principale e l'attività dei sensori è un contesto di supporto.",
      "historyReceiptsBody": "Accettato significa che Home Assistant ha completato la chiamata al servizio. Confermato da Companion significa che è arrivato un evento correlato dell'app. Nessuno dei due prova che una persona abbia letto.",
      "platformBody": "Android e iOS differiscono per canali, sostituzione, conferme di ricezione e azioni. RUBISE applica i campi sicuri supportati mantenendo coerente l'instradamento.",
      "editorIntro": "L'Editor dei messaggi personalizza titoli, testi, comportamento, politica di conferma di ricezione e azioni degli eventi registrati, senza cambiare le regole di instradamento.",
      "earlyActivityBody": "L'attività può essere rilevata prima che un promemoria sia dovuto. Il motore attende il vincolo di tempo configurato invece di inviare duplicati incontrollati.",
      "editorReceiptBody": "Eredita usa la politica del dispositivo. Richiedi la conferma di ricezione chiede alle App Companion supportate eventi di correlazione. Non richiesta evita l'attesa.",
      "globalDisableWarning": "Disattivare le notifiche può eliminare i canali remoti di avviso e controllo. Verifica separatamente sirene e pannelli locali prima di affidarti a questa configurazione.",
      "overrideWarning": "Il suono o il volume forzato può ignorare le impostazioni abituali di volume o di concentrazione del telefono. Riservalo ai percorsi urgenti scelti deliberatamente e prova ogni dispositivo.",
      "durableActionsBody": "Una notifica più recente o una sostituzione visiva non invalida un'azione più vecchia protetta da PIN. Il risultato dipende da un PIN valido e dallo stato attuale.",
      "volumeOverrideBody": "I payload di personalizzazione della piattaforma possono ignorare il normale comportamento sonoro del telefono per alcune gravità. Il supporto varia in base al sistema operativo e alla versione dell'app.",
      "securityIntro": "Le notifiche possono esporre lo stato del nucleo familiare e offrire il controllo remoto. Applica il privilegio minimo a destinatari, azioni, anteprime e personalizzazioni urgenti.",
      "historyPrivacyBody": "La memorizzazione dell'anteprima è disattivata per impostazione predefinita. PIN, token di azione, credenziali, ID dei tag, coordinate, segreti dei servizi e payload grezzi non devono mai essere memorizzati.",
      "deliveryOrderBody": "RUBISE risolve prima una personalizzazione esplicita dell'Editor dei messaggi, poi la politica dell'evento e del flusso dell'allarme, poi il comportamento per gravità e infine il predefinito del dispositivo.",
      "remindersIntro": "I promemoria di allarme ancora in corso segnalano che un allarme resta nello stato In allarme. Sono separati dalla notifica iniziale Allarme scattato e dagli avvisi dei soli sensori.",
      "ruleTargetsBody": "Seleziona solo i destinatari che hanno bisogno dell'evento. Dispositivi diretti e gruppi possono risolversi nello stesso endpoint; l'instradamento applica la protezione dai duplicati per evento e destinazione.",
      "groupResolutionBody": "Al momento dell'invio, un gruppo si espande nei dispositivi abilitati. Ogni destinazione riceve la propria lingua, il proprio comportamento, la propria chiamata al servizio e il proprio record nella Cronologia, mantenendo l'instradamento del gruppo.",
      "defaultModeBody": "Gli eventi di attivazione dell'allarme e quelli senza un comportamento più specifico usano il predefinito del dispositivo. Le etichette di gravità classificano gli altri eventi e non sostituiscono il predefinito del flusso dell'allarme.",
      "currentRegistryBody": "Il sistema in esecuzione segnala {{count}} definizioni di eventi di notifica registrate. Gli ID tecnici sono mostrati per l'automazione e la risoluzione dei problemi; i messaggi normali usano etichette tradotte.",
      "currentRegistryBody_one": "Il sistema in esecuzione segnala {{count}} definizione di evento di notifica registrata. Gli ID tecnici sono mostrati per l'automazione e la risoluzione dei problemi; i messaggi normali usano etichette tradotte.",
      "receiptBody": "L'accettazione da parte di Home Assistant dimostra solo che la chiamata notify è stata completata. Le App Companion supportate possono emettere in seguito eventi di ricezione o di chiusura. Sono segnali dell'app, non la prova che una persona abbia letto il messaggio.",
      "devicesIntro": "Un dispositivo di notifica è una destinazione RUBISE basata su un trasporto Home Assistant tipizzato. Conserva lingua, comportamento predefinito, comportamento per gravità, politica di ricezione, metadati della piattaforma e funzionalità, indipendentemente dalla sua etichetta descrittiva.",
      "entryTriggeredBoundary": "Il ritardo di ingresso è solo un avviso prima che scatti l'allarme. Se l'allarme passa allo stato In allarme, RUBISE crea e instrada in modo indipendente Allarme scattato. Il ritardo di ingresso non deve mai sopprimerlo né sostituirlo.",
      "generalEnableBody": "L'interruttore globale controlla l'invio delle notifiche RUBISE. Disattivarlo sospende i normali invii, ma non cambia lo stato dell'allarme, gli incidenti, le regole, i dispositivi registrati né le notifiche di Home Assistant create altrove.",
      "overviewIntro": "RUBISE crea un evento strutturato, risolve regole e destinazioni, genera la lingua e il modello corretti, applica il comportamento di invio, chiede a Home Assistant di chiamare ogni servizio notify e registra un risultato di invio per ogni dispositivo risolto.",
      "pipelineDiagram": "Evento RUBISE\n  -> configurazione dell'evento e regole di instradamento\n  -> risoluzione di gruppi e dispositivi\n  -> lingua e modello del messaggio\n  -> gravità e comportamento di invio\n  -> servizio notify di Home Assistant\n  -> eventuale conferma di ricezione di Companion\n  -> Cronologia delle notifiche",
      "sharedEngineBody": "Ciclo di vita dell'allarme, SOS, Avvisi dei sensori, promemoria, escalation, accesso temporaneo, uscita del telefono, messaggi di sistema e invii di prova usano lo stesso modello di dispositivi, gruppi, comportamento, lingua e cronologia. Un errore di scrittura nella cronologia non deve mai bloccare una notifica di allarme o SOS.",
      "openRubiseTitle": "Apri RUBISE",
      "clearReplaceTitle": "Cancella e poi sostituisci",
      "mobileAppTransportTitle": "App mobile",
      "html5TransportTitle": "Push del browser (HTML5)",
      "notifyEntityTransportTitle": "Entità notify",
      "legacyTransportTitle": "Servizio notify legacy",
      "eventOutputTransportTitle": "Uscita di eventi",
      "transportDiscoveryTitle": "Rilevamento e proprietà",
      "capabilityNegotiationTitle": "Invio in base alle funzionalità",
      "transportReceiptTitle": "Limiti di accettazione e di conferma di ricezione",
      "legacyTransportBody": "Chiama un servizio notify configurato esplicitamente per le integrazioni che non espongono un'entità notify. Questo mantiene la compatibilità, ma le opzioni specifiche del servizio non sono considerate funzionalità portabili.",
      "transportsIntro": "RUBISE normalizza diversi trasporti di notifica di Home Assistant in un unico modello di instradamento. Il tipo di destinazione determina quali funzioni di invio sono disponibili; le funzioni non supportate vengono omesse invece di essere ipotizzate.",
      "mobileAppTransportBody": "Chiama un servizio notify.mobile_app_* appartenente alla registrazione di un'App Companion. È il tipo di destinazione più completo e può supportare pulsanti interattivi, opzioni di invio Android o iOS, comportamento di sostituzione ed eventi di conferma di ricezione di Companion.",
      "transportDiscoveryBody": "Il rilevamento usa il registro e i metadati dei servizi di Home Assistant, dove disponibili. Controlla manualmente i candidati ambigui; RUBISE non deve assegnare la proprietà confrontando nomi approssimativi né reindirizzare in silenzio una destinazione verso un altro dispositivo del nucleo familiare.",
      "notifyEntityTransportBody": "Chiama un'entità notify.* rilevata tramite l'azione notify supportata da Home Assistant. Le funzionalità dipendono dall'integrazione a cui appartiene l'entità, quindi RUBISE invia il titolo e il messaggio portabili, a meno che non sia dichiarato un supporto più ricco.",
      "html5TransportBody": "Usa il push HTML5 di Home Assistant per i browser registrati. Autorizzazioni del browser, restrizioni in background e stato della sottoscrizione influiscono sull'invio. Se una registrazione scade, registra di nuovo quel browser, ricarica HTML5 Push Notifications, ricontrolla e sostituisci l'endpoint salvato quando ne compare uno nuovo. RUBISE conserva la destinazione stabile e i suoi instradamenti. Le azioni solo mobili, i canali della piattaforma e la conferma di ricezione di Companion non vengono presupposti.",
      "capabilityNegotiationBody": "Azioni, richieste di conferma di ricezione, suoni forzati, payload della piattaforma e metadati di sostituzione vengono applicati solo quando la destinazione dichiara di supportarli. Lingua, modelli, gruppi, regole e Cronologia restano comuni a ogni tipo di destinazione.",
      "eventOutputTransportBody": "Genera un evento di Home Assistant con un involucro di notifica limitato e dotato di versione. È pensato per automazioni e bridge di compatibilità, non come prova di consegna al dispositivo. Le modalità di evento diretto e condiviso e i preset standard o minimo controllano instradamento e dettaglio.",
      "eventOutputPrivacyHelp": "Le uscite di eventi possono esporre alle automazioni il contesto di notifica e allarme già elaborato. Usa l'uscita minima ove possibile, convalida la versione dello schema e inoltra solo i campi necessari. RUBISE non include mai PIN, token di azione, segreti delle credenziali o coordinate di posizione grezze nell'involucro canonico.",
      "transportReceiptBody": "Accettato significa che Home Assistant ha completato la chiamata al servizio o all'azione. Le destinazioni Companion supportate possono confermare in seguito la ricezione dell'app e i browser HTML5 supportati possono emettere callback di ricezione, clic o chiusura. Altre entità notify, servizi legacy e uscite di eventi possono non avere una conferma equivalente sul dispositivo, quindi la Cronologia non deve indicarle come consegnate o lette."
    },
    "tests": {
      "group": {
        "title": "Suddivisione del gruppo",
        "description": "Verifica che ci sia un risultato nella cronologia per ogni dispositivo risolto."
      },
      "severity": {
        "title": "Comportamento per gravità",
        "description": "Prova le corrispondenze di Info, Avviso, Critico ed Emergenza."
      },
      "editor": {
        "title": "Ripiego dei modelli",
        "description": "Prova lingue, etichette lunghe, contesto mancante e personalizzazioni del comportamento."
      },
      "actionable": {
        "title": "Autorizzazione delle azioni",
        "description": "Prova PIN validi e non validi, rifiuto per stato, azioni durevoli più vecchie e controllo degli incidenti."
      },
      "reminder": {
        "title": "Promemoria di allarme ancora in corso",
        "description": "Verifica tempi, richiesta di attività, formulazione incentrata sull'allarme e comportamento di arresto."
      },
      "override": {
        "title": "Suono e volume forzati",
        "description": "Verifica gli eventi urgenti sul telefono reale con le sue impostazioni di concentrazione e volume."
      },
      "escalation": {
        "title": "Ritardo e ripetizioni dell'escalation",
        "description": "Verifica destinazioni aggiuntive, generazione dell'evento, intervallo e numero massimo."
      },
      "lifecycle": {
        "title": "Dal ritardo di ingresso ad Allarme scattato",
        "description": "Lascia scadere il ritardo di ingresso e verifica che arrivino una notifica Allarme scattato separata e un record nella cronologia."
      },
      "receipt": {
        "title": "Correlazione delle conferme",
        "description": "Verifica che gli eventi di ricezione o chiusura supportati corrispondano alla riga giusta; le conferme mancanti restano sconosciute."
      },
      "basic": {
        "description": "Invia una prova normale a ogni dispositivo configurato.",
        "title": "Invio di base al dispositivo"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Non è stato inviato nulla",
        "description": "Controlla l'interruttore globale, la regola dell'evento, il dispositivo, il servizio notify, l'appartenenza al gruppo e gli invii saltati nella cronologia."
      },
      "actionRejected": {
        "title": "Un'azione è stata rifiutata",
        "description": "Controlla autorizzazione del PIN, blocco, stato attuale, permessi e ambito senza PIN."
      },
      "noSound": {
        "title": "Il telefono è rimasto silenzioso",
        "description": "Controlla il comportamento risolto, la corrispondenza della gravità, il canale, la modalità di concentrazione, il volume e le restrizioni della piattaforma."
      },
      "olderAction": {
        "title": "Un'azione più vecchia funziona ancora",
        "description": "È previsto per le azioni durevoli protette da PIN; il risultato dipende da un PIN valido e dallo stato attuale."
      },
      "overrideMissing": {
        "title": "Il volume forzato non è stato applicato",
        "description": "Verifica la gravità selezionata, il comportamento Suono effettivo, il supporto della piattaforma e i dettagli nella cronologia."
      },
      "editorOverride": {
        "title": "Il comportamento dell'Editor dei messaggi è diverso",
        "description": "Una personalizzazione esplicita dell'evento precede i predefiniti del dispositivo. Scegli Eredita per ripristinare la risoluzione normale."
      },
      "partialGroup": {
        "title": "Solo una parte del gruppo l'ha ricevuta",
        "description": "Filtra per gruppo e confronta ogni dispositivo per risultati disattivati, saltati, non riusciti o non supportati."
      },
      "actionsMissing": {
        "title": "Mancano le azioni della notifica",
        "description": "Verifica che l'evento e il dispositivo supportino le azioni e che l'invio abbia usato un percorso interattivo."
      },
      "receiptMissing": {
        "title": "Nessuna conferma di ricezione di Companion",
        "description": "Il supporto varia. Verifica che la conferma di ricezione sia stata richiesta ed esamina la diagnostica non corrispondente. L'assenza significa sconosciuto, non prova di errore."
      },
      "triggerMissing": {
        "title": "È arrivato il ritardo di ingresso ma non Allarme scattato",
        "description": "Verifica che l'allarme sia passato allo stato In allarme e che Allarme scattato sia abilitato e instradato. Il ritardo di ingresso non è mai un sostituto."
      },
      "acceptedNotReceived": {
        "title": "La cronologia dice Accettato ma il telefono non l'ha mostrata",
        "description": "Accettato significa solo che Home Assistant ha accettato la chiamata. Controlla rete, registrazione dell'app, restrizioni del sistema operativo, canali e permessi."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Invia una prova di base",
        "description": "Verifica che Home Assistant accetti la chiamata al servizio e che l'endpoint previsto la riceva."
      },
      "rules": {
        "title": "Assegna le regole degli eventi",
        "description": "Scegli destinatari e gravità per gli eventi registrati."
      },
      "editor": {
        "title": "Personalizza i messaggi",
        "description": "Visualizza l'anteprima di traduzioni, segnaposto, comportamento, politica di conferma di ricezione e azioni."
      },
      "reminders": {
        "title": "Configura i promemoria",
        "description": "Scegli solo a tempo o con attività richiesta, tempi di ripetizione e limiti."
      },
      "configureDevice": {
        "title": "Configura ogni dispositivo",
        "description": "Imposta lingua, modalità predefinita, comportamento per gravità, politica di conferma di ricezione e le personalizzazioni di piattaforma necessarie."
      },
      "groups": {
        "title": "Crea i gruppi di destinatari",
        "description": "Crea gruppi riutilizzabili e verifica che ogni membro sia abilitato."
      },
      "discover": {
        "title": "Rileva o aggiungi dispositivi",
        "description": "Registra ogni servizio notify previsto e dagli un nome chiaro."
      },
      "actionable": {
        "title": "Attiva le azioni necessarie",
        "description": "Preferisci le azioni protette da PIN e prova sia il rifiuto sia il successo."
      },
      "escalation": {
        "title": "Aggiungi l'escalation con cautela",
        "description": "Seleziona destinazioni aggiuntive con ritardo, eventi facoltativi e ripetizioni limitate."
      },
      "history": {
        "title": "Verifica la Cronologia delle notifiche",
        "description": "Controlla tentativi per dispositivo, instradamenti, accettazione, conferme di ricezione, errori e invii saltati."
      },
      "enable": {
        "title": "Attiva l'invio delle notifiche",
        "description": "Attiva le Notifiche e verifica che i servizi notify di Home Assistant siano disponibili."
      }
    },
    "title": "Guida alle notifiche",
    "tableOfContents": "Argomenti della guida alle notifiche",
    "copyAria": "Copia l'esempio negli appunti",
    "unavailable": "La guida alle notifiche è temporaneamente non disponibile.",
    "deliveryUnaffected": "La configurazione e l'invio delle notifiche restano disponibili.",
    "security": {
      "coordinates": "Le notifiche e la loro cronologia non devono memorizzare coordinate GPS né payload dei tracker.",
      "receipts": "Le conferme di ricezione di Companion confermano un evento correlato dell'app, non che una persona abbia letto o capito un messaggio.",
      "tokens": "Firme delle azioni, URL dei webhook, credenziali dei servizi e payload grezzi sono esclusi dalla cronologia visibile all'utente e dai metadati della guida.",
      "sharedDevices": "Controlla tablet condivisi, gruppi, destinazioni di escalation e anteprime, perché i messaggi possono rivelare informazioni sul nucleo familiare e sulla sicurezza.",
      "pin": "I PIN vengono convalidati solo tramite le procedure sicure dell'allarme o degli incidenti e non devono mai comparire in modelli, anteprime, cronologia o diagnostica."
    },
    "context": {
      "description": "Serve aiuto per questa sezione? Apri l'argomento corrispondente senza uscire da Notifiche.",
      "open": "Apri la guida: {{section}}"
    },
    "readOnly": "Questa guida è di sola lettura. Aprirla non salva le impostazioni, non scarta le bozze e non invia notifiche.",
    "metadataUnavailable": "Non è stato possibile caricare il registro delle notifiche in tempo reale. La guida alla configurazione resta disponibile, ma gli elenchi tecnici potrebbero essere incompleti.",
    "introduction": "Configura, prova e risolvi i problemi delle notifiche RUBISE, dall'instradamento fino alla ricezione sul dispositivo. Questa guida segue il motore di notifica attuale."
  },
  "credentialManager": {
    "title": "Gestione credenziali",
    "tabs": {
      "credentials": "Credenziali",
      "help": "Guida",
      "readers": "Lettori"
    },
    "actions": {
      "activity": "Attività",
      "test": "Test",
      "add": "Aggiungi credenziale",
      "close": "Chiudi",
      "next": "Successivo",
      "previous": "Precedente",
      "removeSource": "Rimuovi la sorgente",
      "applyFilters": "Applica i filtri",
      "runSafeTest": "Esegui il test sicuro",
      "removeOverride": "Rimuovi personalizzazione",
      "enroll": "Registra una credenziale",
      "forgetReader": "Dimentica il lettore obsoleto",
      "configureBehavior": "Configura il comportamento del lettore",
      "configureSource": "Configura o rimuovi la sorgente",
      "addOverride": "Aggiungi personalizzazione",
      "cleanupNow": "Pulisci ora",
      "deleteFiltered": "Elimina i filtrati",
      "clearAll": "Cancella tutto",
      "enableReader": "Attiva il lettore",
      "disableReader": "Disattiva il lettore",
      "restoreReader": "Ripristina il lettore",
      "configureDefault": "Configura le impostazioni predefinite"
    },
    "labels": {
      "active": "Attiva",
      "signed_out": "Disconnessa",
      "disabled": "Disattivata",
      "removed": "Rimossa",
      "unavailable": "Non disponibile",
      "event": "Evento",
      "result": "Risultato",
      "allUsers": "Tutti gli utenti",
      "allCredentials": "Tutte le credenziali",
      "allReaders": "Tutti i lettori",
      "chooseCredential": "Scegli la credenziale",
      "chooseReader": "Scegli il lettore",
      "unknownReader": "Lettore sconosciuto",
      "reader": "Lettore",
      "orphaned": "Orfana",
      "replaced": "Sostituita",
      "credential": "Credenziale",
      "unknownUser": "Utente sconosciuto",
      "securityCapability": "Capacità di sicurezza",
      "additionalVerification": "Verifica aggiuntiva",
      "review": "Controlla",
      "user": "Utente",
      "label": "Etichetta"
    },
    "behavior": {
      "identifyOnly": "Solo identificazione",
      "directAction": "Azione diretta",
      "singleAction": "Azione singola",
      "credentialOnly": "Solo credenziale",
      "authorizeNextAction": "Autenticazione",
      "credentialThenPin": "Credenziale, poi PIN",
      "stateAware": "Inserimento / disinserimento in base allo stato",
      "inheritReader": "Eredita dal lettore"
    },
    "readers": {
      "overrides": "Personalizzazioni per credenziale e lettore",
      "sources": {
        "homeAssistant": "Tag di Home Assistant",
        "esphome": "Lettori ESPHome",
        "mqtt": "Lettori MQTT",
        "rfBridge": "Lettori RF Bridge",
        "external": "Lettori esterni",
        "companion": "Lettori Home Assistant / Companion"
      },
      "safeFallback": "Ripiego sicuro del sistema",
      "safeFallbackHelp": "Usato solo quando né una personalizzazione di credenziale e lettore né l'impostazione predefinita del lettore selezionano un comportamento.",
      "overridesHelp": "Usale solo quando una credenziale deve comportarsi in modo diverso su un lettore. Le personalizzazioni di coppia prevalgono sull'impostazione predefinita della credenziale; quelle orfane restano visibili ma non possono concedere autorità.",
      "retiredHelp": "Questo lettore viene conservato per il controllo e per la visibilità delle regole orfane. Non può identificare, autorizzare, registrare né eseguire azioni.",
      "inactiveGroup": "Non disponibili, rimossi e orfani",
      "pairHelp": "Questa eccezione vale solo per la credenziale e il lettore indicati sopra. Rimuovila per tornare all'impostazione predefinita della credenziale.",
      "openEsphomeManager": "Apri la gestione ESPHome",
      "labels": {
        "growStatus": "Modulo Grow",
        "desiredMethod": "Metodo desiderato",
        "expectedFirmware": "Firmware previsto",
        "observedFirmware": "Firmware osservato"
      },
      "readiness": {
        "ready": "Pronto per la registrazione",
        "notReady": "Non pronto per la registrazione"
      },
      "chooseExactBinding": "Scegli un'associazione esatta del lettore",
      "availableUnlinked": "Lettori ESPHome disponibili / non collegati",
      "physicalManagedByEsphome": "Lettore fisico gestito dalla gestione ESPHome",
      "exactBindingRequired": "Seleziona un'associazione attuale del lettore con un'identità del lettore verificata prima di avviare la registrazione dell'impronta digitale.",
      "availableUnlinkedHelp": "Controlla i lettori ESPHome gestiti che non sono collegati a un'associazione attuale del lettore, richiedono una riparazione del ciclo di vita o sono offline.",
      "physicalManagedByEsphomeHelp": "Firmware, sicurezza del modulo, ripristino, sostituzione e diagnostica hardware si controllano nella gestione ESPHome. La Gestione credenziali gestisce solo le associazioni logiche e la registrazione.",
      "templatePolicy": "Modelli esistenti",
      "chooseAdoptUser": "Scegli l'utente a cui appartiene questa impronta digitale",
      "templatePolicyAdoptConfirm": "Adotta il modello corrispondente",
      "templatePolicyFresh": "Registra nella prossima posizione libera",
      "templatePolicyErase": "Cancella i modelli e registra da zero",
      "templatePolicyAdopt": "Mantieni e adotta i modelli esistenti (corrispondenza dal vivo)",
      "templatePolicyAdoptMatched": "Posizione corrispondente {{slot}}. Scegli l'utente e l'etichetta. Il solo numero di posizione non assegna la proprietà.",
      "templatePolicyHelp": "Adotta una corrispondenza dal vivo solo dopo che è stata mostrata la posizione corrispondente; i numeri di posizione non assegnano mai la proprietà. La cancellazione elimina ogni modello sul modulo, comprese le impronte digitali già assegnate agli utenti.",
      "templateInventory": "Inventario del modulo fisico: {{occupied}} posizioni occupate su {{capacity}}.",
      "policySummary": "Comportamento: {{behavior}} · Verifica: {{verification}} · Autorità massima: {{capability}}"
    },
    "test": {
      "ready": "Pronta",
      "needsAttention": "Richiede attenzione",
      "testing": "Test in corso…",
      "title": "Prova tag e impronte",
      "help": "Questo test determina la prontezza del riconoscimento e la regola effettiva. Non registra mai una credenziale e non comanda l'allarme.",
      "scanHelp": "Avvicina un tag o un dito per vedere se viene riconosciuto. Durante la prova, le letture su questo lettore mostrano solo un risultato qui. Non comandano l'allarme. Gli altri lettori funzionano come sempre.",
      "start": "Avvia la prova",
      "stop": "Ferma la prova",
      "waiting": "In attesa di una lettura. Tempo rimasto: {{time}}",
      "ended": "La prova è terminata.",
      "endedArmed": "La prova è terminata perché l'allarme non è più disinserito. Le letture funzionano di nuovo normalmente.",
      "withoutScan": "Controlla senza lettura",
      "recognized": "Riconosciuto",
      "notRecognized": "Non riconosciuto",
      "refused": "Riconosciuto, ma rifiutato",
      "outcome": "Nell'uso normale: {{result}}",
      "failed": "Impossibile avviare o aggiornare la prova di lettura.",
      "reasons": {
        "credentialDisabled": "Questa credenziale è disattivata.",
        "userDisabled": "L'account di questa persona è disattivato.",
        "access": "L'accesso di questa persona non è valido in questo momento.",
        "credentialKind": "Questo lettore non accetta questo tipo di credenziale.",
        "role": "Il ruolo di questa persona non è consentito su questo lettore.",
        "credentialReader": "Questa credenziale non è consentita su questo lettore.",
        "reader": "Questo lettore è disattivato o non è abbastanza attendibile.",
        "action": "Questa azione non è consentita o non è configurata.",
        "tagContent": "Il contenuto del tag è cambiato o non può essere verificato.",
        "fingerprintModule": "Il modulo per impronte non ha potuto verificare questa lettura."
      }
    },
    "help": {
      "policy": "Regola",
      "troubleshooting": "Risoluzione dei problemi",
      "verify": "Verifica",
      "present": "Presentazione",
      "security": "Sicurezza",
      "ownership": "Proprietà",
      "flow": "Come funziona",
      "applyPolicy": "Applicazione della regola",
      "flowTitle": "Flusso della credenziale",
      "presentHelp": "Un lettore segnala l'alias di una credenziale.",
      "verifyHelp": "RUBISE individua il suo utente e controlla l'accesso.",
      "applyPolicyHelp": "Personalizzazione, impostazione predefinita del lettore, poi ripiego sicuro.",
      "troubleshootingHelp": "Usa Test per confermare il riconoscimento e la regola effettiva senza inserire né disinserire. Configura il trasporto ESPHome e MQTT dai rispettivi pannelli. I lettori rimossi restano visibili per il controllo finché non vengono dimenticati esplicitamente.",
      "topics": "Argomenti della guida della Gestione credenziali"
    },
    "activity": {
      "loading": "Caricamento…",
      "title": "Attività delle credenziali",
      "records": "{{count}} registrazioni · pagina {{page}} di {{pages}}",
      "records_one": "{{count}} registrazione · pagina {{page}} di {{pages}}",
      "cleanupHelp": "Le azioni di pulizia richiedono un PIN amministratore e l'autorizzazione del Blocco della configurazione. “Elimina i filtrati” richiede almeno un filtro attivo.",
      "entry": "Attività delle credenziali",
      "actions": {
        "credential_authenticated": "Credenziale accettata",
        "credential_denied": "Credenziale rifiutata",
        "credential_identity_denied": "Credenziale rifiutata",
        "credential_identity_seen": "Credenziale riconosciuta",
        "credential_identity_missing": "Credenziale sconosciuta",
        "credential_identity_unknown_reader": "Scansione da un lettore sconosciuto",
        "credential_identity_created": "Credenziale creata",
        "credential_identity_deleted": "Credenziale eliminata",
        "credential_alias_added": "Alias aggiunto",
        "credential_alias_deleted": "Alias eliminato",
        "credential_alias_revoked": "Alias revocato",
        "credential_removed": "Credenziale rimossa",
        "credential_authorization_defaults_changed": "Impostazioni predefinite di autorizzazione modificate",
        "credential_enrollment_started": "Registrazione avviata",
        "credential_enrollment_scan_captured": "Scansione di registrazione acquisita",
        "credential_enrollment_verified": "Registrazione verificata",
        "credential_enrollment_completed": "Registrazione completata",
        "credential_enrollment_cancelled": "Registrazione annullata",
        "credential_enrollment_failed": "Registrazione non riuscita",
        "credential_enrollment_confirmation_failed": "Conferma della registrazione non riuscita",
        "credential_enrollment_duplicate": "Credenziale già registrata",
        "credential_enrollment_mismatch": "Le scansioni di registrazione non corrispondevano",
        "credential_enrollment_wrong_device": "Scansione dal lettore sbagliato",
        "credential_enrollment_inventory_rejected": "Inventario del lettore rifiutato",
        "credential_enrollment_event_ignored": "Evento di registrazione ignorato",
        "credential_enrollment_changed": "Registrazione modificata",
        "credential_enrollment_update": "Registrazione aggiornata",
        "credential_session_started": "Autorizzazione avviata",
        "credential_session_consumed": "Autorizzazione usata",
        "credential_session_denied": "Autorizzazione rifiutata",
        "credential_session_expired": "Autorizzazione scaduta",
        "credential_session_invalidated": "Autorizzazione annullata",
        "credential_session_absent": "Nessuna autorizzazione attiva",
        "credential_issuance_prepared": "Emissione della credenziale preparata",
        "credential_issuance_cancelled": "Emissione della credenziale annullata",
        "credential_issued": "Credenziale emessa",
        "fingerprint_backend_mapping_removed": "Mappatura dell'impronta digitale rimossa",
        "fingerprint_delete_requested": "Eliminazione dell'impronta digitale richiesta",
        "credential_scan_test_started": "Prova di lettura avviata",
        "credential_scan_test_ended": "Prova di lettura terminata"
      },
      "results": {
        "success": "Riuscito",
        "failure": "Non riuscito",
        "denied": "Rifiutato",
        "accepted": "Accettato",
        "failed": "Non riuscito",
        "info": "Info",
        "pending": "In sospeso",
        "cancelled": "Annullato"
      }
    },
    "add": {
      "failed": "Impossibile creare la credenziale.",
      "help": "Crea prima la credenziale logica. Resta inattiva finché non registri o colleghi un alias del lettore."
    },
    "discovery": {
      "notAdded": "Non aggiunto",
      "added": "Aggiunto",
      "add": "Aggiungi disattivato",
      "deviceId": "ID dispositivo di Home Assistant",
      "title": "Trova lettori",
      "scanning": "Ricerca dei lettori…",
      "scan": "Trova i lettori probabili",
      "showAll": "Mostra tutti i dispositivi HA",
      "unknownIntegration": "Integrazione sconosciuta",
      "manual": "Avanzate: aggiungi tramite l'ID dispositivo di Home Assistant",
      "help": "Trova i dispositivi di Home Assistant che emettono eventi tag_scanned e i lettori ESPHome gestiti. I nuovi lettori partono disattivati e in Solo identificazione. Un lettore di Home Assistant può anche essere appreso in sicurezza quando arriva la sua prima scansione.",
      "working": "Operazione in corso…",
      "actions": {
        "enable": "Attiva il lettore",
        "restore": "Ripristina il lettore",
        "open": "Apri il lettore",
        "diagnose": "Diagnostica il lettore",
        "add_to_reader_bindings": "Aggiungi alle associazioni dei lettori",
        "forget_and_add": "Dimentica l'esclusione e aggiungi",
        "retire_and_add": "Ritira l'associazione obsoleta e aggiungi"
      },
      "states": {
        "not_registered": "Non registrato",
        "active_current": "Associazione attuale",
        "offline": "Il lettore è offline",
        "stale_incarnation": "Incarnazione del lettore obsoleta",
        "suppressed": "Il nuovo rilevamento è soppresso",
        "disabled_current": "L'associazione attuale è disattivata",
        "excluded_current": "L'associazione attuale è esclusa"
      },
      "actionFailed": "Impossibile completare l'azione sul ciclo di vita del lettore.",
      "noEsphomeReaders": "Non sono stati trovati lettori di credenziali ESPHome disponibili o non collegati."
    },
    "defaults": {
      "title": "Impostazioni predefinite delle credenziali",
      "help": "Scegli cosa fa normalmente ogni credenziale su ogni lettore compatibile. Una personalizzazione specifica di credenziale e lettore ha comunque la precedenza."
    },
    "scope": {
      "manualCompatibility": "Avanzate: ID di controlli legacy o esterni",
      "selectedHelp": "Solo i controlli RUBISE o di Home Assistant spuntati possono usare l'autorizzazione.",
      "anyHelp": "Qualsiasi comando di allarme interattivo supportato di RUBISE o di Home Assistant può usarla. Le automazioni in background e le operazioni amministrative restano escluse.",
      "linkedHelp": "Solo i controlli collegati fisicamente o logicamente a questo lettore possono usare l'autorizzazione. Un lettore gestito dedicato si collega ai comandi di allarme interattivi integrati di RUBISE; un pannello di allarme gestito si collega a se stesso. Per gli altri lettori non collegati, usa Controlli selezionati."
    },
    "policy": {
      "inheritHelp": "Usa la regola successiva configurata nella catena di precedenza.",
      "identifyHelp": "Registra chi ha presentato la credenziale, ma non autorizza né comanda l'allarme.",
      "authenticateHelp": "Crea un'autorizzazione breve e monouso per la prossima azione interattiva idonea dell'allarme.",
      "directHelp": "Richiede subito l'azione dell'allarme configurata dopo che tutti i controlli di accesso e del lettore sono superati."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Questo firmware usa un flusso protetto di riscrittura. Apri la definizione collegata del generatore ESPHome, completa la fase di scrittura indicata, poi torna qui dopo che il lettore si è riconnesso.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Azioni in attesa",
        "component_failed": "Componente guasto",
        "firmware_manifest_unavailable": "Manifesto mancante",
        "firmware_mismatch": "Firmware non corrispondente",
        "native_stage2_required": "Fase 2 necessaria",
        "native_stage2_ready": "Protezione nativa",
        "protected_verified": "Protetto",
        "unprotected": "Non protetto",
        "provisioning_required": "Configurazione necessaria",
        "recovery_required": "Ripristino necessario",
        "verification_unavailable": "Verifica non disponibile",
        "inventory_mismatch": "Inventario non corrispondente",
        "replacement_suspected": "Sospetta sostituzione",
        "provisioning": "Provisioning",
        "disabling": "Disattivazione",
        "revision_stale": "Riprova Recupera",
        "preview_required": "Riapri Recupera",
        "service_rejected": "Azione rifiutata"
      },
      "working": "Operazione in corso…",
      "actions": {
        "verify": "Verifica ora",
        "provision": "Configura il lettore",
        "replace": "Sostituisci il modulo",
        "disable": "Disattiva la protezione",
        "recover": "Recupera",
        "refreshStatus": "Aggiorna lo stato del firmware",
        "setup_new": "Configura questo modulo",
        "verifyCredentials": "Verifica le credenziali",
        "restore_credentials": "Ripristina le credenziali",
        "enterCredentials": "Inserisci le credenziali di autorizzazione del modulo",
        "useFactoryProfile": "Usa il profilo di fabbrica standard Grow",
        "recoverExisting": "Recupera il modulo esistente",
        "reconnectExisting": "Riconnetti il modulo esistente",
        "delete_slot": "Elimina la posizione",
        "manageSlots": "Gestisci le posizioni salvate",
        "reviewSlots": "Controlla le impronte digitali salvate",
        "setup_with_templates": "Configura e controlla i modelli",
        "reconnect_existing": "Riconnetti il modulo registrato"
      },
      "dialogTitles": {
        "provision": "Metti in sicurezza il modulo per impronte digitali",
        "verify": "Verifica il modulo per impronte digitali",
        "replace": "Sostituisci il modulo per impronte digitali",
        "recover": "Configura o ripara il lettore di impronte digitali",
        "disable": "Disattiva la protezione delle impronte digitali",
        "setup_new": "Proteggi e configura il modulo",
        "restore_credentials": "Ripristina le credenziali verificate del modulo",
        "restore_credentials_input": "Inserisci le credenziali di autorizzazione del modulo",
        "slots": "Posizioni delle impronte digitali salvate",
        "delete_slot": "Elimina la posizione dell'impronta digitale salvata",
        "setup_with_templates": "Configura e controlla le impronte digitali salvate",
        "reconnect_existing": "Riconnetti il modulo per impronte digitali registrato"
      },
      "title": "Protezione del modulo per impronte digitali",
      "failure": "Controllo della protezione non riuscito: {{reason}}",
      "states": {
        "offline": "Il lettore di impronte digitali è offline.",
        "action_registration_pending": "Il lettore è online ma le azioni di Home Assistant necessarie si stanno ancora registrando. Attendi un momento, poi aggiorna lo stato del firmware.",
        "component_failed": "Il modulo di impronte digitali non ha risposto tramite UART. Collega TX dell'ESP32 a RX del modulo e RX dell'ESP32 a TX del modulo, con una massa comune e 57.600 baud. I segnali UART usano una logica a 3,3 V, ma questa non è necessariamente la tensione di alimentazione del modulo: collega V+ del modulo alla tensione richiesta dalla sua scheda tecnica (di solito 5 V per i moduli Grow ottici da 300 posizioni). Non collegare TX a TX.",
        "firmware_manifest_unavailable": "Il lettore non ha pubblicato un manifesto del firmware compatibile.",
        "firmware_mismatch": "Il firmware attivo non corrisponde al metodo di sicurezza dell'impronta digitale configurato.",
        "native_stage2_required": "La fase 1 della protezione nativa è installata. Scrivi la fase 2 prima di registrare o autenticare.",
        "native_stage2_ready": "La fase 2 della protezione nativa a due scritture è attiva.",
        "protected_verified": "Questo lettore è associato al suo modulo fisico di impronte digitali verificato.",
        "provisioning": "La sicurezza del modulo è in corso di configurazione. L'autorizzazione con impronta digitale resta bloccata.",
        "unprotected": "L'associazione del modulo è disattivata. Potrebbe essere accettato un altro modulo con le stesse posizioni occupate.",
        "replacement_suspected": "Il modulo connesso non ha dimostrato l'identità prevista. L'autorizzazione con impronta digitale è in quarantena.",
        "recovery_required": "Il segreto di protezione locale non è disponibile oppure un'operazione interrotta richiede il ripristino da parte dell'amministratore. I moduli Grow non possono essere reimpostati via software senza una password attuale valida; usa il ripristino documentato del produttore oppure sostituisci il modulo se nessun candidato nel vault autentica.",
        "inventory_mismatch": "L'inventario delle posizioni del modulo è cambiato in modo imprevisto. Controlla il modulo prima di ripristinare l'accesso con le impronte digitali.",
        "provisioning_required": "La protezione è attiva ma il modulo fisico deve essere messo in sicurezza prima che le impronte digitali possano autorizzare azioni.",
        "verification_unavailable": "L'ultima verifica del modulo non è stata completata. Usa “Recupera” prima di usare le impronte digitali.",
        "disabling": "Il modulo viene riportato ai valori di sicurezza di fabbrica. L'autorizzazione con impronta digitale resta bloccata finché la modifica non è salvata in modo duraturo.",
        "esphome_entry_unavailable": "La voce di integrazione ESPHome del lettore non è caricata. Ricaricala e controlla che il nodo si riconnetta.",
        "firmware_update_required": "Il firmware installato non può rispondere a una richiesta di stato dell'impronta digitale su richiesta. Riscrivilo con una definizione RUBISE aggiornata.",
        "firmware_response_timeout": "RUBISE ha richiesto un nuovo manifesto del firmware, ma il lettore non ha risposto in tempo. Controlla il permesso per le azioni HA, la connettività e l'azione di stato generata.",
        "ha_actions_disabled": "Home Assistant sta bloccando le azioni inviate da questo dispositivo ESPHome. Apri Impostazioni > Dispositivi e servizi > ESPHome, apri la configurazione di questo dispositivo e attiva ‘Consenti al dispositivo di eseguire azioni di Home Assistant’.",
        "ha_actions_unknown": "RUBISE non ha potuto verificare il permesso per le azioni di Home Assistant di questo dispositivo ESPHome. Controlla che la sua voce di integrazione ESPHome possieda ancora il dispositivo gestito, sia caricata e consenta le azioni di Home Assistant.",
        "unknown": "La prontezza dell'impronta digitale non è stata confermata. Aggiorna o diagnostica il lettore nella gestione ESPHome.",
        "preview_required": "Questa conferma è scaduta o non corrisponde più al lettore. Avvia di nuovo l'azione dalla scheda attuale del lettore.",
        "service_rejected": "Home Assistant ha rifiutato il payload dell'azione sull'impronta digitale. Ricarica RUBISE e riprova “Recupera”. Se il problema persiste, riscrivi lo YAML del lettore.",
        "revision_stale": "La configurazione del lettore è cambiata dopo l'apertura di questa conferma. Controlla lo stato attuale e avvia di nuovo l'azione.",
        "verification_required": "Il firmware è connesso, ma la credenziale del modulo nel vault non è stata autenticata in questa sessione di avvio. Usa “Recupera”."
      },
      "freshEnrollmentRequired": "Ogni impronta digitale deve essere registrata di nuovo sul modulo sostitutivo. I numeri di posizione esistenti non sono considerati attendibili.",
      "previews": {
        "replace": "RUBISE creerà una nuova generazione di associazione del modulo. Tutte le credenziali di impronte digitali precedenti verranno sospese e richiederanno una nuova registrazione.",
        "verify": "RUBISE autenticherà il modulo attuale e ne confronterà capacità, livello di sicurezza e inventario completo delle posizioni con il registro protetto.",
        "recover": "RUBISE proverà prima il segreto attuale, le coppie parziali di fase salvate e le voci di ripristino locali non in quarantena lasciate da operazioni interrotte. Questi controlli sono in sola lettura; la NVM del modulo viene modificata solo dopo che uno di essi autentica. Le impronte digitali restano bloccate finché la verifica finale non riesce.",
        "provision": "RUBISE conserverà i modelli esistenti fisicamente presenti, imposterà una password e un indirizzo privati del modulo, verificherà l'inventario delle posizioni e assocerà le credenziali a questo modulo.",
        "disable": "RUBISE autenticherà il modulo attuale, riporterà password e indirizzo ai valori di fabbrica e poi consentirà la corrispondenza legacy basata solo sulla posizione. Questo riduce la protezione contro la sostituzione.",
        "restore_credentials_input": "Inserisci una password e un indirizzo attuali noti. RUBISE esegue l'autenticazione e la verifica dell'inventario in sola lettura prima di proporre di salvare qualcosa.",
        "setup_new": "Questo modulo vuoto si è autenticato con un profilo di fabbrica noto. Conferma prima che RUBISE crei una nuova generazione di associazione e installi credenziali di protezione casuali.",
        "restore_credentials": "La tupla di autorizzazione inviata si è autenticata nella sessione di avvio attuale. Conferma il risultato oscurato prima di ripristinare la voce del vault cifrato o di proteggere un modulo vuoto.",
        "delete_slot": "Controlla questo modello fisico non associato prima di eliminarlo. Le credenziali associate vanno rimosse nella Gestione credenziali.",
        "slots": "RUBISE autenticherà il modulo protetto e leggerà il suo inventario completo delle posizioni. Questo non modifica il modulo.",
        "setup_with_templates": "Questo modulo, visto per la prima volta, si è autenticato con un profilo di fabbrica noto e contiene impronte digitali salvate. RUBISE lo proteggerà senza cancellare i modelli, poi aprirà la verifica delle impronte salvate.",
        "reconnect_existing": "L'inventario del modulo autenticato con le credenziali di fabbrica corrisponde esattamente a questo lettore registrato. RUBISE ripristinerà la tupla protetta esistente e conserverà la sua associazione, generazione e assegnazioni delle credenziali."
      },
      "refreshingStatus": "Aggiornamento dello stato del firmware…",
      "statusReady": "Il firmware del lettore di impronte digitali e il modulo Grow sono pronti per la registrazione.",
      "credentials": {
        "address": "Indirizzo attuale del modulo",
        "password": "Password attuale del modulo",
        "addressHelp": "Esattamente otto cifre esadecimali. Indirizzo di fabbrica standard: FFFFFFFF.",
        "passwordHelp": "Esattamente otto cifre esadecimali. Viene verificata una sola volta e non viene mai restituita al browser."
      },
      "appearsFactoryDefault": "Sembra con impostazioni di fabbrica",
      "inventoryCount": "Numero di modelli verificati: {{count}}",
      "inventoryCount_one": "Numero di modelli verificati: {{count}}",
      "detection": {
        "unsupported": "Questo firmware non può eseguire la configurazione protetta del modulo.",
        "factory_empty": "Sembra con impostazioni di fabbrica e vuoto. Pronto per la configurazione protetta.",
        "unreachable": "Il modulo non ha risposto alle sonde di rilevamento in sola lettura a tempo limitato.",
        "known_protected": "La tupla di autorizzazione già presente nel vault autentica questo modulo.",
        "ambiguous": "Il modulo ha risposto in modo incoerente. Controlla la diagnostica prima di modificare la sicurezza.",
        "credentials_required": "Il modulo comunica, ma nessuna delle tuple di autorizzazione note a RUBISE lo autentica.",
        "factory_with_templates": "Le credenziali di fabbrica autenticano, ma esistono dei modelli. La configurazione è bloccata in attesa della sostituzione o della verifica di adozione.",
        "known_recoverable": "Una tupla di autorizzazione salvata per la stessa associazione di questo modulo lo autentica. Il ripristino conserva i suoi modelli, posizioni, generazione e associazioni delle credenziali."
      },
      "credentialResults": {
        "restore_known_binding": "Le credenziali corrispondono all'associazione attendibile del modulo di questo lettore.",
        "setup_empty": "Le credenziali autenticano un modulo vuoto. RUBISE le sostituirà con nuove credenziali protette.",
        "inventory_review_required": "Le credenziali autenticano, ma l'inventario non può ereditare questa associazione. Usa la sostituzione o la verifica di adozione."
      },
      "credentialsAcknowledgement": "Salva queste credenziali solo dopo che l'autenticazione dal vivo e la verifica dell'inventario sono riuscite.",
      "credentialsRestored": "Le credenziali di autorizzazione del modulo sono state verificate e ripristinate. Aggiorna la prontezza prima della registrazione.",
      "setupAcknowledgement": "Capisco che il modulo sarà bloccato su questa installazione di RUBISE finché la protezione non viene disattivata online.",
      "freshEnrollmentAcknowledgement": "Capisco che le precedenti associazioni delle impronte digitali verranno sospese e che ogni impronta digitale deve essere registrata di nuovo.",
      "setupWarnings": "L'hardware Grow non può dimostrare di essere davvero nuovo. RUBISE cambierà in modo permanente la password e l'indirizzo di questo modulo e le nuove credenziali esisteranno solo nel vault locale cifrato. Le configurazioni di serie o con impostazioni di fabbrica non potranno usarlo finché la protezione è attiva. Disattiva la protezione mentre il modulo è online prima di spostarlo su un altro controller. La perdita sia del vault sia delle credenziali del modulo potrebbe richiedere il ripristino da parte del produttore o la sostituzione del modulo. La configurazione non registra né cancella i modelli di impronte digitali.",
      "slots": {
        "delete": "Elimina",
        "slot": "Posizione {{slot}}",
        "empty": "{{count}} posizioni vuote",
        "empty_one": "{{count}} posizione vuota",
        "identifyAssign": "Identifica e assegna",
        "bindingSummary": "{{bound}} associate · {{unbound}} non associate",
        "unbound": "Modello fisico non associato",
        "summary": "{{occupied}} posizioni occupate su {{capacity}}",
        "none": "Il modulo non ha modelli di impronte digitali salvati.",
        "bound": "Associata a {{name}}. Rimuovila nella Gestione credenziali.",
        "deleted": "La posizione dell'impronta digitale salvata è stata eliminata e l'inventario verificato è stato aggiornato.",
        "deleteWarning": "Eliminare il modello di impronta digitale salvato nella posizione fisica {{slot}}? L'operazione non può essere annullata."
      },
      "uiStates": {
        "ready": "Pronto",
        "checking": "Controllo del modulo",
        "reviewTemplates": "Controlla le impronte digitali salvate",
        "reconnecting": "Riconnessione automatica",
        "replacementRequired": "Verifica della sostituzione necessaria",
        "reconnectRequired": "Conferma della riconnessione necessaria"
      },
      "reconciliation": {
        "ready": "Modulo verificato automaticamente.",
        "recovered": "La protezione del modulo interrotta è stata ripristinata automaticamente.",
        "factory_empty": "Questo modulo sembra con impostazioni di fabbrica ed è pronto per la configurazione.",
        "unreachable": "Il modulo non ha risposto ai controlli di autorizzazione a tempo limitato.",
        "ambiguous": "Il modulo ha risposto, ma il suo stato non ha potuto essere classificato in sicurezza.",
        "disable_completed": "L'operazione interrotta di disattivazione della protezione è stata completata automaticamente.",
        "inventory_mismatch": "L'inventario delle impronte digitali salvate non corrisponde a questo modulo registrato.",
        "credentials_required": "Il modulo comunica, ma nessuna tupla di autorizzazione nota autentica.",
        "factory_with_templates": "Questo modulo sembra con impostazioni di fabbrica e contiene impronte digitali salvate che richiedono un controllo.",
        "factory_reconnect_required": "Il modulo registrato usa l'autorizzazione di fabbrica e richiede la conferma della riconnessione.",
        "known_protected": "La tupla di autorizzazione RUBISE registrata si è autenticata.",
        "unsupported": "Il firmware installato non supporta questo flusso di riconciliazione.",
        "known_recoverable": "Una credenziale di ripristino salvata si è autenticata. Conferma il ripristino prima di usare questo lettore."
      }
    },
    "companion": {
      "unassigned": "Non assegnato",
      "assignedUser": "Utente RUBISE assegnato",
      "chooseUser": "Scegli un utente",
      "status": {
        "ready": "Pronto",
        "notReady": "Non pronto"
      },
      "actions": {
        "disarm": "Disinserisci",
        "arm_home": "Inserisci (casa)",
        "arm_away": "Inserisci (fuori casa)",
        "arm_night": "Inserisci (notte)",
        "arm_vacation": "Inserisci (vacanza)",
        "arm_custom_bypass": "Inserisci (bypass personalizzato)"
      },
      "profiles": {
        "personal": "Personale",
        "notification_only": "Solo notifiche",
        "shared_alarm_interface": "Pannello di allarme"
      },
      "capabilities": {
        "supported": "Supportata",
        "unsupported": "Non supportata",
        "unknown": "Capacità sconosciuta"
      },
      "check": "Verifica la prontezza",
      "reason": "Prontezza: {{reason}}",
      "unassign": "Annulla l'assegnazione del dispositivo",
      "configure": "Configura la sicurezza",
      "usageProfile": "Profilo d'uso del dispositivo",
      "actionOverrides": "Impostazioni specifiche per azione",
      "dialogTitle": "Azioni sicure — {{name}}",
      "policies": {
        "inherit": "Eredita la regola globale",
        "secure_device": "Approvazione sicura del dispositivo",
        "secure_device_with_pin_fallback": "Dispositivo sicuro, con ripiego sul PIN",
        "rubise_pin": "PIN RUBISE"
      },
      "secureApproval": "Approvazione sicura del dispositivo",
      "title": "Dispositivi Companion personali",
      "pinFallback": "Consenti il ripiego sul PIN RUBISE",
      "defaultPolicy": "Regola predefinita per le azioni protette",
      "ready": "L'approvazione sicura del dispositivo è pronta.",
      "userSummary": "{{count}} dispositivi Companion assegnati",
      "userSummary_one": "{{count}} dispositivo Companion assegnato",
      "saved": "La sicurezza del dispositivo Companion è stata salvata.",
      "notReady": "L'approvazione sicura del dispositivo non è pronta: {{reason}}.",
      "profileHelp": {
        "notification_only": "Riceve solo notifiche e non può approvare azioni protette.",
        "personal": "Un dispositivo controllato da un solo utente assegnato. Idoneo all'approvazione sicura del dispositivo.",
        "shared_alarm_interface": "Un comando di allarme condiviso. Può ricevere notifiche ma non può impersonare un singolo utente per l'approvazione sicura."
      },
      "empty": "Non è registrata nessuna destinazione di notifica dell'app Companion. Rilevane prima una da Dispositivi.",
      "sosUnchanged": "La presa in carico e la chiusura dell'SOS mantengono le loro regole esistenti di PIN RUBISE e di dispositivo attendibile; questa impostazione non amplia l'autorità sull'SOS.",
      "securityWarning": "Assegna solo un dispositivo personale controllato da questo utente. I tablet di allarme condivisi e i dispositivi solo per notifiche non possono approvare azioni protette.",
      "pinFallbackHelp": "Genera l'azione con PIN esistente quando non è possibile offrire in sicurezza l'approvazione sicura. Dopo il tocco sul pulsante, una discordanza di sicurezza o un replay non ricorrono mai al ripiego.",
      "secureApprovalHelp": "Consente a questo dispositivo personale di approvare un'azione di notifica idonea dopo l'autenticazione del dispositivo. L'autorizzazione è monouso, di breve durata e legata a questo dispositivo, utente, azione e incidente.",
      "description": "Assegna agli utenti RUBISE le destinazioni di notifica attendibili dell'app Companion e scegli come vengono approvate le azioni protette dell'allarme. La Gestione credenziali è la fonte di verità per questa relazione di sicurezza."
    },
    "errors": {
      "haReaderAddFailed": "Impossibile aggiungere il lettore di Home Assistant.",
      "defaultsSaveFailed": "Impossibile salvare le impostazioni predefinite delle credenziali.",
      "activityLoadFailed": "Impossibile caricare l'attività delle credenziali.",
      "readerPolicySaveFailed": "Impossibile salvare la regola del lettore di credenziali.",
      "readerRestoreFailed": "Impossibile ripristinare il lettore di credenziali.",
      "enrollmentFailed": "Impossibile completare la registrazione della credenziale.",
      "bindingSaveFailed": "Impossibile salvare l'associazione al lettore di credenziali.",
      "haDiscoveryFailed": "Impossibile completare il rilevamento dei lettori di Home Assistant.",
      "esphomeDiscoveryFailed": "Impossibile completare il rilevamento dei lettori ESPHome.",
      "policyTestFailed": "Impossibile completare il test della regola delle credenziali.",
      "bindingRemoveFailed": "Impossibile rimuovere l'associazione al lettore di credenziali.",
      "activityCleanupFailed": "Impossibile completare la pulizia dell'attività delle credenziali.",
      "fingerprintPreviewFailed": "Impossibile caricare l'anteprima della protezione delle impronte digitali.",
      "enrollmentStatusFailed": "Impossibile aggiornare lo stato della registrazione della credenziale.",
      "fingerprintOperationFailed": "Impossibile completare l'operazione di protezione delle impronte digitali.",
      "readerLifecycleFailed": "Impossibile completare la modifica del ciclo di vita del lettore di credenziali.",
      "alarm_not_disarmed": "Disinserisci l'allarme prima di avviare una prova.",
      "test_busy": "È in corso un'altra prova o una registrazione. Riprova quando sarà terminata."
    },
    "capability": {
      "untrusted": "Non attendibile",
      "identity_only": "Solo identificazione",
      "authentication": "Autenticazione",
      "direct_action": "Azione diretta"
    }
  },
  "mqttReliability": {
    "queueDepth": "Messaggi in coda",
    "overflow": "Messaggi scartati",
    "expired": "Comandi scaduti",
    "duplicates": "Comandi duplicati",
    "retainedState": "Stato salvato dal broker",
    "retainedPolicy": "Letture salvate dal broker",
    "ignore": "Ignora le letture salvate",
    "cleanup": "Pulizia dei topic in sospeso",
    "state_only": "Mostra solo lo stato salvato",
    "trigger": "Consenti alle letture salvate di attivare azioni"
  },
  "cameras": {
    "previewOff": "Anteprima automatica disattivata",
    "genericMediaOnly": "La telecamera generica pubblica video, non eventi di rilevamento. Lo stato 'idle' della telecamera non indica movimento né una persona. Aggiungi una sorgente di rilevamento del produttore o ONVIF, oppure scegli qui sotto un'entità HA esistente.",
    "availableDetectionSources": "Sorgenti di rilevamento di Home Assistant",
    "chooseDetectionSource": "Scegli una sorgente di rilevamento",
    "sameDevice": "Stesso dispositivo",
    "sameDeviceSources": "sorgenti non mappate su questo dispositivo HA",
    "noPublishedSources": "Home Assistant non ha pubblicato nessuna entità di rilevamento. Il solo flusso di una telecamera non può fornire il rilevamento di persone.",
    "catalogSafety": "Le nuove sorgenti partono solo come diagnostica. Scegli una sorgente precisa per le persone e una zona di allarme prima di usarle per l'allarme.",
    "refreshPartial": "La modifica potrebbe essere stata salvata, ma non è stato possibile aggiornare lo stato della telecamera. Aggiorna la pagina prima di riprovare.",
    "snapshotSourceFailed": "Home Assistant non è riuscito a ottenere un fermo immagine. Controlla in Home Assistant l'URL dell'immagine fissa o la sorgente dello stream della telecamera.",
    "snapshotNotSupported": "Questa telecamera non ha una sorgente di istantanee funzionante. Configura in Home Assistant un fornitore di immagini fisse oppure usa le istantanee ONVIF.",
    "attention": "Richiedono attenzione",
    "available": "Disponibile",
    "unavailable": "Non disponibile",
    "configure": "Configura",
    "save": "Salva",
    "close": "Chiudi",
    "onvif": {
      "password": "Password",
      "up": "Inclina verso l'alto",
      "zoom_in": "Ingrandisci",
      "username": "Nome utente",
      "left": "Brandeggio a sinistra",
      "zoom_out": "Riduci",
      "right": "Brandeggio a destra",
      "down": "Inclina verso il basso",
      "port": "Porta ONVIF",
      "add": "Aggiungi telecamera",
      "topics": "topic di eventi",
      "ptzAvailable": "PTZ disponibile",
      "profiles": "profili multimediali",
      "test": "Prova la connessione",
      "select": "Usa questa telecamera",
      "ptzUnavailable": "Nessuna funzione PTZ",
      "probeReady": "Connessione verificata",
      "relink": "Ricollega la telecamera ONVIF",
      "discover": "Rileva le telecamere locali",
      "title": "Aggiungi una telecamera ONVIF diretta",
      "host": "Indirizzo IP locale della telecamera",
      "name": "Nome visualizzato (facoltativo)",
      "ptzControls": "Brandeggio, inclinazione e zoom della telecamera",
      "safeDefaults": "I topic degli eventi partono solo come diagnostica. Scegli esplicitamente un ingresso dell'allarme dopo la registrazione.",
      "clockProblem": "L'orologio della telecamera è sbagliato o non è leggibile, quindi RUBISE ignora i suoi rilevamenti. Imposta data e ora della telecamera, poi verifica un rilevamento dal vivo.",
      "haTransportGuidance": "In Home Assistant, apri Impostazioni > Dispositivi e servizi > ONVIF > Configura. Per Tapo C200, prova prima il trasporto RTSP UDP; in un test anche l'UDP multicast ha consegnato gli eventi Persona, mentre TCP/HTTP no. Il trasporto RTSP controlla il video, quindi verifica un evento Persona reale per ogni telecamera prima di usarla per l'allarme."
    },
    "enable": "Attiva",
    "disable": "Disattiva",
    "exclude": "Escludi",
    "restore": "Ripristina",
    "forget": "Dimentica",
    "reconcile": "Aggiorna le funzionalità",
    "lifecycle": {
      "managed": "Gestita",
      "disabled": "Disattivata",
      "excluded": "Esclusa"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Solo diagnostica",
      "ignore": "Ignora",
      "alert_only": "Solo avviso",
      "alarm_sensor": "Sensore di allarme"
    },
    "type": {
      "motion": "Movimento",
      "occupancy": "Presenza",
      "sound": "Suono",
      "tamper": "Manomissione",
      "custom": "Personalizzato",
      "pet": "Animale domestico",
      "person": "Persona",
      "vehicle": "Veicolo",
      "package": "Pacco",
      "doorbell": "Campanello",
      "intrusion": "Intrusione",
      "crying": "Pianto di un bambino",
      "glass_break": "Rottura di vetri",
      "scene_change": "Cambio di scena",
      "line_crossing": "Attraversamento di linea",
      "health_problem": "Problema della telecamera"
    },
    "title": "Telecamere",
    "stopTest": "Interrompi il test",
    "alertOnly": "Solo avviso",
    "working": "Operazione in corso...",
    "openCamera": "Apri la telecamera",
    "name": "Nome della telecamera",
    "destinationLabel": "Uso in RUBISE",
    "add": "Gestisci la telecamera",
    "takeSnapshot": "Scatta un'istantanea",
    "alarmSensors": "Sensori delle telecamere",
    "lastDetection": "Ultimo rilevamento",
    "detectionType": "Tipo di rilevamento",
    "managed": "Telecamere gestite",
    "candidates": "Telecamere di Home Assistant",
    "test": "Prova i rilevamenti",
    "group": {
      "home_assistant": "Telecamere di Home Assistant",
      "onvif": "Telecamere ONVIF dirette",
      "manual": "Telecamere generiche / manuali",
      "unavailable": "Non disponibili / da riparare"
    },
    "discover": "Rileva telecamere",
    "noMedia": "Nessuna entità telecamera",
    "detectionSource": "Entità di rilevamento",
    "snapshotLoading": "Caricamento dell'istantanea",
    "addManual": "Aggiungi sorgente telecamera",
    "sourceEventType": "Tipo di evento della sorgente",
    "onvifTopic": "Topic degli eventi ONVIF",
    "keepZone": "Mantieni la zona attuale",
    "detections": "Canali di rilevamento",
    "mapTopic": "Aggiungi come diagnostica",
    "testObserved": "Rilevamenti osservati",
    "addDetection": "Aggiungi sorgente di rilevamento",
    "unknownTopics": "Topic ONVIF non mappati",
    "snapshotAlt": "Istantanea per la configurazione della telecamera",
    "saved": "Impostazioni della telecamera salvate.",
    "identity": "Identità stabile della sorgente",
    "empty": "Nessuna telecamera gestita per ora.",
    "cameraEntity": "Entità telecamera di Home Assistant (facoltativa)",
    "errors": {
      "onvif_ptz_busy": "Un altro movimento PTZ è in corso.",
      "onvif_credentials_invalid": "Inserisci il nome utente e la password della telecamera.",
      "onvif_endpoint_invalid": "Inserisci un host e una porta ONVIF locali validi.",
      "onvif_connect_timeout": "La telecamera ONVIF non ha risposto in tempo.",
      "onvif_ptz_failed": "Il comando PTZ non è riuscito. Il rilevamento non è interessato.",
      "onvif_endpoint_already_managed": "Questo endpoint ONVIF è già gestito da RUBISE.",
      "sensor_binding_conflict": "Questa entità è già associata a un altro sensore gestito.",
      "camera_zone_required": "Scegli una zona prima di usare questo rilevamento per l'allarme.",
      "camera_test_already_active": "È già in corso un test di rilevamento della telecamera. Interrompilo prima.",
      "onvif_discovery_failed": "Il rilevamento ONVIF non è riuscito; inserisci manualmente l'indirizzo della telecamera.",
      "camera_detection_entity_missing": "L'entità di rilevamento al momento non è disponibile in Home Assistant.",
      "onvif_probe_busy": "Sono in corso troppi test di connessione delle telecamere. Riprova tra poco.",
      "onvif_ptz_unsupported": "Questo profilo della telecamera non supporta un movimento PTZ continuo sicuro.",
      "camera_detection_source_conflict": "Questa sorgente di rilevamento è già assegnata a un altro canale di telecamera.",
      "camera_save_failed": "Impossibile salvare la configurazione della telecamera. Non è stata applicata nessuna modifica.",
      "onvif_discovery_unavailable": "Il rilevamento ONVIF locale non è disponibile; inserisci manualmente l'indirizzo della telecamera.",
      "onvif_connect_failed": "Impossibile connettersi alla telecamera ONVIF. Controlla il suo indirizzo e le credenziali.",
      "camera_event_type_required": "Inserisci il tipo di evento esatto della sorgente prima di usare questo evento per avvisi o allarmi.",
      "onvif_already_in_home_assistant": "Questa telecamera ONVIF è già configurata in Home Assistant. Usa invece le sue entità HA.",
      "onvif_dependency_unavailable": "Non è stato possibile installare la libreria ONVIF facoltativa. I rilevamenti delle telecamere di Home Assistant non sono interessati.",
      "onvif_ptz_stop_failed": "Il comando di arresto PTZ non è riuscito. Controlla la posizione della telecamera; il timeout lato dispositivo dovrebbe fermare il movimento."
    },
    "onvifItem": "Elemento dell'evento ONVIF (valore esatto, es. ishuman)",
    "snapshotPrivacy": "Questa anteprima di configurazione non viene salvata da RUBISE.",
    "error": "Impossibile completare l'operazione sulla telecamera.",
    "snapshotUnavailable": "Home Assistant non fornisce un proxy per le istantanee di questa telecamera.",
    "forgetConfirm": "Dimenticare questa telecamera e le eventuali credenziali ONVIF dirette salvate?",
    "snapshotFailed": "La richiesta dell'istantanea non è riuscita; il rilevamento della telecamera non è interessato.",
    "noDetections": "Nessuna sorgente di rilevamento configurata. Aggiungi un'entità di Home Assistant supportata.",
    "discoveryUnavailable": "Il rilevamento delle telecamere non è disponibile. I rilevamenti delle telecamere gestite restano attivi.",
    "intro": "Usa i rilevamenti delle telecamere come sensori e avvisi dell'allarme. Il video in tempo reale è gestito da Home Assistant.",
    "manualMediaNote": "Le sorgenti solo video non forniscono rilevamenti. Associa un sensore binario o un'entità evento per usarla per l'allarme.",
    "monitor": "Monitor",
    "manage": "Gestisci",
    "previous": "Precedente",
    "next": "Successivo",
    "seconds": "secondi",
    "off": "Disattivato",
    "detectedAt": "Rilevato",
    "capturedAt": "Acquisito",
    "refreshPreview": "Aggiorna il fermo immagine",
    "noPreview": "Nessuna anteprima per ora",
    "captureFailed": "Acquisizione non riuscita",
    "eventStills": "Fermi immagine dei rilevamenti",
    "captureInterval": "Anteprima automatica",
    "noEventStills": "Nessun fermo immagine dei rilevamenti",
    "captureQueued": "Acquisizione del fermo immagine in coda.",
    "eventStillAlt": "Fermo immagine del rilevamento della telecamera",
    "captureOnDetection": "Acquisisci un fermo immagine a questo rilevamento",
    "actionsMore": "Altre azioni",
    "overview": "Riepilogo",
    "diagnostics": "Diagnostica",
    "useForAlerts": "Avvisi dei sensori",
    "useForAlarm": "Attivazione dell'allarme",
    "observedLive": "Attività in tempo reale osservata",
    "inferredType": "Tipo dedotto dal nome",
    "advertisedOnly": "Disponibile, non ancora osservato",
    "addOrRepairSource": "Aggiungi o ripara una sorgente di rilevamento",
    "advancedSource": "Dettagli della sorgente e mappatura manuale",
    "neverObserved": "Nessuna attività di rilevamento registrata finora",
    "motionWarning": "Il movimento generico può essere provocato da insetti, animali domestici o dalla sensibilità della telecamera. Verifica gli eventi reali prima di usarlo per l'allarme.",
    "access": "Accesso da mobile",
    "mobileControls": "Controlli della telecamera da mobile",
    "mobileAccess": "Chi può vedere questa telecamera",
    "mobileAccessModes": {
      "admin_only": "Solo amministratori",
      "all": "Tutti i profili mobili",
      "restricted": "Solo utenti selezionati"
    },
    "mobileAccessAllow": "Utenti consentiti",
    "mobileAccessMode": "Regola di visualizzazione",
    "mobileAccessDeny": "Utenti esclusi",
    "addCatalogDetection": "Aggiungi dal catalogo",
    "addManualDetection": "Aggiungi manualmente"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Archiviazione {used}; ripristino {recovery}; libero {free}",
      "capacityForecast": "Crescita del registro {daily}/giorno; riserva sufficiente per {days} giorni (senza recupero di spazio)",
      "capacityWarning": "L'archiviazione potrebbe raggiungere la riserva del registro entro 7 giorni.",
      "pendingMutations": "In sospeso {count}; dimensione stimata {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "L'esportazione rientra nei limiti dell'importatore.",
      "importWarning": "L'esportazione è vicina o oltre i limiti dell'importatore, oppure la compatibilità è sconosciuta.",
      "importNearLimit": "L'esportazione rientra nei limiti, ma è vicina al limite di dimensione dell'importatore.",
      "importIncompatible": "L'esportazione non rispetta gli attuali limiti o lo schema dell'importatore.",
      "importUnknown": "La compatibilità dell'esportazione è sconosciuta perché il limite HTTP non è disponibile."
    }
  }
};
