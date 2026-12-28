export default {
  "meta": {
    "id": "es",
    "label": "Spanish",
    "nativeLabel": "Español",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "No se pudo cargar el panel de RUBISE Home Alarm."
    },
    "tabs": {
      "overview": "Resumen",
      "users": "Usuarios",
      "modes": "Modos",
      "zones": "Zonas",
      "sensors": "Sensores",
      "rfBridge": "RF Bridge",
      "devices": "Dispositivos",
      "recipes": "Recetas",
      "esphomeManager": "Gestor de ESPHome",
      "notifications": "Notificaciones",
      "sensorAlerts": "Alertas de sensores",
      "system": "Sistema",
      "mqttManager": "Gestor MQTT",
      "help": {
        "overview": "Estado actual de la alarma y resumen de la configuración.",
        "users": "PIN, roles y credenciales.",
        "modes": "Comportamiento de los modos de armado.",
        "zones": "Grupos y áreas de sensores.",
        "sensors": "Sensores de alarma gestionados.",
        "sensorAlerts": "Reglas de alerta por sensor.",
        "notifications": "Dispositivos, grupos y reglas de notificación.",
        "recipes": "Acciones y programaciones activadas por la alarma.",
        "devices": "Descubre entidades de Home Assistant.",
        "mqttManager": "Puente MQTT y descubrimiento.",
        "rfBridge": "Emparejamiento y diagnóstico de sensores RF integrados.",
        "esphomeManager": "Dispositivos ESPHome y generador de YAML.",
        "system": "Ajustes globales.",
        "alarmCard": "Personaliza la tarjeta de alarma del panel de control y el asistente de configuración.",
        "sos": "Coacción silenciosa, orígenes de pánico e incidentes de emergencia."
      },
      "alarmCard": "Tarjeta de alarma",
      "sos": "SOS / Coacción"
    },
    "common": {
      "actions": "Acciones",
      "add": "Añadir",
      "adding": "Añadiendo...",
      "advancedMode": "Modo avanzado",
      "alarm": "Alarma",
      "all": "Todo",
      "apply": "Aplicar",
      "available": "disponible",
      "bindings": "vinculación(es)",
      "cancel": "Cancelar",
      "close": "Cerrar",
      "change": "Cambiar",
      "clear": "Borrar",
      "confirm": "Confirmar",
      "conflict": "Los ajustes se han cambiado en otro lugar. Actualiza y revísalos antes de guardar.",
      "continue": "Continuar",
      "copy": "Copiar",
      "copied": "copiado",
      "delete": "Eliminar",
      "disable": "Desactivar",
      "diagnostics": "Diagnóstico",
      "disabled": "desactivado",
      "duplicate": "Duplicar",
      "edit": "Editar",
      "enable": "Activar",
      "enabled": "activado",
      "error": "Error",
      "export": "Exportar",
      "import": "Importar",
      "inactive": "Inactivo",
      "active": "Activo",
      "id": "ID",
      "language": "Idioma",
      "loading": "Cargando",
      "managed": "Gestionado",
      "no": "No",
      "never": "nunca",
      "none": "Ninguno",
      "refresh": "Actualizar",
      "reload": "Recargar",
      "remove": "Quitar",
      "replace": "Sustituir",
      "retry": "Reintentar",
      "reset": "Restablecer",
      "resetStats": "Restablecer estadísticas",
      "save": "Guardar",
      "saved": "Guardado",
      "saving": "Guardando...",
      "search": "Buscar",
      "settings": "Ajustes",
      "showAll": "Mostrar todo ({{count}})",
      "showAll_one": "Mostrar todo ({{count}})",
      "showLess": "Mostrar menos",
      "unavailable": "no disponible",
      "unknown": "Desconocido",
      "unsaved": "Sin guardar",
      "validate": "Validar",
      "yes": "Sí",
      "states": {
        "disarmed": "Desarmada",
        "armed_home": "Armada (en casa)",
        "armed_away": "Armada (ausente)",
        "armed_night": "Armada (noche)",
        "armed_vacation": "Armada (vacaciones)",
        "armed_custom_bypass": "Armada (anulación personalizada)",
        "arming_home": "Armando (en casa)",
        "arming_away": "Armando (ausente)",
        "arming": "Armando",
        "pending": "Pendiente",
        "triggered": "Disparada",
        "sos_triggered": "SOS / Coacción activado",
        "sos_cleared": "SOS / Coacción cerrado"
      },
      "print": "Imprimir",
      "deleteConfirm": "¿Eliminar {{name}}?",
      "help": "Ayuda",
      "enabledLabel": "Activado",
      "disabledLabel": "Desactivado",
      "typeToConfirm": "Escribe la frase para confirmar",
      "ok": "OK",
      "hide": "Ocultar"
    },
    "errors": {
      "unexpected": "Se ha producido un error inesperado",
      "loadConfig": "No se pudo cargar la configuración",
      "panelSectionFailed": "No se pudo cargar la sección del panel",
      "saveFailed": "Error al guardar",
      "adminPinRequired": "Se necesita el PIN de administrador para este cambio",
      "reloadFailed": "Falló la recarga",
      "actionFailed": "Falló la acción",
      "sectionFailedToLoad": "No se pudo cargar la sección del panel",
      "sectionFailedToRender": "No se pudo mostrar la sección del panel",
      "configReloadFailed": "Falló la recarga de la configuración",
      "retry": "Reintentar",
      "reloadPanel": "Recargar el panel",
      "resumeRecovered": "El panel se recuperó tras reanudar el navegador",
      "activeTabUnavailable": "La sección activa ya no está disponible",
      "adminPinTitle": "Confirma con el PIN de administrador",
      "admin_pin_required": "Se necesita el PIN de administrador para este cambio",
      "transitionRecovered": {
        "title": "Transición de la alarma recuperada",
        "message": "La operación de armado anterior no se completó y la alarma volvió a Desarmada."
      },
      "adminPinNotEntered": "No se ha guardado. Este cambio necesita un PIN de administrador.",
      "adminPinWrong": "No se ha guardado. Ese PIN de administrador es incorrecto.",
      "door_side_unknown": "RUBISE no oyó la puerta con claridad. Ábrela o ciérrala una vez y responde de nuevo.",
      "integrated_rf_bridge_disabled": "RF Bridge está desactivado. Actívalo en los ajustes de RF Bridge.",
      "notifications_disabled": "Las notificaciones están desactivadas. Actívalas en Notificaciones.",
      "notification_device_disabled": "Este dispositivo aún no recibe avisos de RUBISE. Actívalo primero.",
      "no_enabled_notification_targets": "Aún no hay ningún dispositivo activado para recibir notificaciones.",
      "pin_already_in_use": "Este PIN ya está en uso. Elige otro.",
      "invalid_pin_format": "Un PIN tiene de 4 a 10 dígitos."
    },
    "overview": {
      "currentState": "Estado actual",
      "armDisarm": "Armar / Desarmar",
      "dashboards": "Panel de control",
      "enterPin": "Introduce el PIN",
      "pinRequired": "PIN necesario",
      "submit": "Enviar",
      "cancelAction": "Cancelar",
      "noActiveZones": "Sin zonas activas",
      "sensorsOnline": "Sensores en línea",
      "zonesCovered": "Zonas cubiertas",
      "recentActivity": "Actividad reciente",
      "cards": {
        "notificationTargets": "Destinos de notificación",
        "sensorSummary": "Resumen de sensores",
        "systemSetup": "Configuración del sistema",
        "automationSummary": "Resumen de automatizaciones",
        "companionTargets": "Destinos de notificación de la app Companion",
        "cameras": "Cámaras gestionadas"
      },
      "metrics": {
        "enabled": "Activados",
        "available": "Disponibles",
        "unavailable": "No disponibles",
        "total": "Total",
        "managed": "Gestionados",
        "known": "Conocidos",
        "alerts": "Alertas",
        "armModes": "Modos de armado",
        "visibleZones": "Zonas visibles",
        "admins": "Administradores",
        "otherUsers": "Otros usuarios",
        "alarmActions": "Acciones de alarma",
        "inputAdapters": "Adaptadores de entrada",
        "schedules": "Programaciones",
        "targets": "Destinos",
        "alertRules": "Reglas de alerta",
        "users": "Usuarios",
        "reactions": "Reacciones",
        "actionSchedules": "Programaciones de acciones",
        "vacationSchedules": "Programaciones de vacaciones",
        "alarmSchedules": "Programaciones de alarma",
        "paired": "Emparejados",
        "warnings": "Avisos",
        "bursts": "Ráfagas",
        "runtime": "Ejecución",
        "devices": "Dispositivos",
        "panels": "Paneles"
      },
      "status": {
        "allTargetsReachable": "Todos los destinos activados están disponibles",
        "noEnabledTargets": "No hay destinos de notificación activados",
        "noActiveSensorAlerts": "No hay alertas de sensores activas",
        "historyPanelEnabled": "Panel del historial activado",
        "historyPanelDisabled": "Panel del historial desactivado",
        "noAutomationRecipes": "No hay recetas de automatización configuradas",
        "moreUnavailable": "{{count}} más no disponibles",
        "moreUnavailable_one": "{{count}} más no disponible",
        "armModesEnabled": "{{count}} modos de armado activados",
        "armModesEnabled_one": "{{count}} modo de armado activado",
        "usersGuests": "{{users}} usuarios, {{guests}} invitados",
        "reactionsSchedules": "{{reactions}} reacciones, {{schedules}} programaciones",
        "targetsCount": "{{count}} destinos",
        "targetsCount_one": "{{count}} destino",
        "knownSensorsCount": "{{count}} sensores conocidos",
        "knownSensorsCount_one": "{{count}} sensor conocido",
        "sensorAlertsCount": "{{count}} alertas de sensores",
        "sensorAlertsCount_one": "{{count}} alerta de sensores",
        "actionTargetsCount": "{{count}} destinos de acción",
        "actionTargetsCount_one": "{{count}} destino de acción"
      },
      "hero": {
        "title": "Estado actual de la alarma",
        "description": "El Resumen es un panel de estado y navegación. Usa la Tarjeta de alarma inteligente para armar y desarmar.",
        "ready": "Lista",
        "protected": "Protegida",
        "pending": "Armando o en espera",
        "triggered": "Alarma disparada",
        "triggeredBy": "Disparada por {{sensor}}",
        "exitDelay": "Retardo de salida: {{seconds}} s",
        "entryDelay": "Retardo de entrada: {{seconds}} s",
        "waiting": "Esperando actualización",
        "lastActivity": "Última actividad: {{sensor}} · {{time}}",
        "noActivity": "Sin actividad reciente de sensores"
      },
      "actions": {
        "openAlarmCard": "Abrir la tarjeta de alarma",
        "openHistory": "Abrir el historial",
        "enableHistory": "Activar el historial",
        "openNotifications": "Abrir las notificaciones",
        "openSensors": "Abrir los sensores",
        "openSensorAlerts": "Abrir las alertas de sensores",
        "openSystem": "Abrir el sistema",
        "openUsers": "Abrir los usuarios",
        "openRecipes": "Abrir las recetas",
        "openRfBridge": "Abrir RF Bridge",
        "openEspHome": "Abrir el gestor de ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Requiere atención",
        "critical": "Crítico",
        "neutral": "Estado"
      },
      "health": {
        "title": "Estado del sistema",
        "description": "Tarjetas de estado resumidas de los principales subsistemas de RUBISE Home Alarm.",
        "notifications": {
          "title": "Destinos de notificación",
          "ok": "Todos los destinos activados están disponibles",
          "unavailable": "{{count}} destinos no disponibles",
          "unavailable_one": "{{count}} destino no disponible",
          "disabled": "Notificaciones desactivadas"
        },
        "sensors": {
          "title": "Resumen de sensores",
          "ok": "No se ha informado de sensores activos",
          "active": "{{count}} sensores activos",
          "active_one": "{{count}} sensor activo"
        },
        "system": {
          "title": "Configuración del sistema",
          "ok": "La configuración básica parece lista",
          "historyOff": "Panel del historial desactivado"
        },
        "automation": {
          "title": "Resumen de automatizaciones",
          "summary": "{{reactions}} reacciones · {{schedules}} programaciones",
          "invalid": "{{count}} programaciones no válidas",
          "invalid_one": "{{count}} programación no válida"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "En ejecución",
          "enabled": "Activado, a la espera de actividad",
          "disabled": "RF Bridge integrado desactivado"
        },
        "esphome": {
          "title": "Gestor de ESPHome",
          "summary": "{{count}} dispositivos gestionados",
          "summary_one": "{{count}} dispositivo gestionado",
          "empty": "Sin dispositivos gestionados"
        }
      },
      "attention": {
        "title": "Requiere atención",
        "description": "Elementos accionables con el motivo y el efecto indicados.",
        "notificationsDisabled": {
          "title": "Las notificaciones están desactivadas",
          "description": "RUBISE está configurado para no enviar notificaciones.",
          "reason": "El interruptor general de notificaciones está desactivado.",
          "impact": "Los eventos de alarma, SOS y alertas de sensores se pueden seguir registrando, pero nadie recibirá notificaciones por los destinos configurados."
        },
        "noNotificationTargets": {
          "title": "No hay destinos de notificación configurados",
          "description": "No hay ningún destino al que enviar las alertas.",
          "reason": "No hay configurada ninguna app móvil, servicio notify ni destino de evento personalizado.",
          "impact": "Aunque las notificaciones estén activadas, RUBISE no tiene adónde enviar los mensajes de alarma ni de alertas de sensores."
        },
        "notificationUnavailable": {
          "title": "{{count}} destinos de notificación no disponibles",
          "title_one": "{{count}} destino de notificación no disponible",
          "description": "Uno o más destinos de notificación activados no se pueden alcanzar en este momento.",
          "reason": "{{count}} destinos activados indican que no están disponibles o no informan de su disponibilidad.",
          "reason_one": "{{count}} destino activado indica que no está disponible o no informa de su disponibilidad.",
          "impact": "Es posible que las notificaciones importantes de alarma o de alertas de sensores no lleguen a todos los dispositivos o servicios previstos."
        },
        "noManagedSensors": {
          "title": "No hay sensores de alarma gestionados",
          "description": "La alarma no tiene ningún inventario de sensores gestionados que evaluar.",
          "reason": "No hay configurado ningún sensor gestionado por RUBISE.",
          "impact": "Las zonas y los modos de alarma no pueden proteger la casa hasta que se añadan y asignen sensores."
        },
        "activeSensors": {
          "title": "{{count}} sensores activos",
          "title_one": "{{count}} sensor activo",
          "description": "Los sensores están activos mientras el estado de la alarma los hace relevantes.",
          "reason": "La alarma está armada, armándose, pendiente o disparada y hay {{count}} sensores activos.",
          "reason_one": "La alarma está armada, armándose, pendiente o disparada y hay {{count}} sensor activo.",
          "impact": "Los sensores abiertos o activos pueden afectar a la disponibilidad para armar, al retardo de entrada y salida o al contexto del disparo actual."
        },
        "sensorAlertsDisabled": {
          "title": "Alertas de sensores configuradas pero desactivadas",
          "description": "Hay alertas silenciosas de presencia configuradas, pero no se activarán.",
          "reason": "Existen {{count}} reglas de alertas de sensores mientras la función de alertas de sensores está desactivada.",
          "reason_one": "Existe {{count}} regla de alertas de sensores mientras la función de alertas de sensores está desactivada.",
          "impact": "La alarma principal no cambia, pero esas reglas, que solo notifican, no avisarán cuando se activen los sensores o zonas correspondientes."
        },
        "historyDisabled": {
          "title": "Panel del historial desactivado",
          "description": "El panel nativo con el historial detallado no está registrado.",
          "reason": "El ajuste del panel del historial de la alarma está desactivado.",
          "impact": "El Resumen puede seguir mostrando un breve resumen de la actividad reciente, pero las cronologías detalladas, la reproducción, los mapas de calor y las exportaciones no están disponibles desde la barra lateral."
        },
        "noAdmins": {
          "title": "No hay usuarios administradores configurados",
          "description": "Ningún usuario de RUBISE tiene ahora mismo el rol de administrador.",
          "reason": "La lista de usuarios no contiene ningún usuario con el rol de administrador.",
          "impact": "Los flujos de gestión y recuperación pueden volverse confusos, porque las acciones reservadas a administradores necesitan una cuenta de administrador."
        },
        "invalidSchedules": {
          "title": "{{count}} programaciones no válidas",
          "title_one": "{{count}} programación no válida",
          "description": "El planificador no ha podido registrar algunas programaciones de las recetas.",
          "reason": "{{count}} programaciones tienen una hora, un día, una acción o una configuración de seguridad no válidos.",
          "reason_one": "{{count}} programación tiene una hora, un día, una acción o una configuración de seguridad no válidos.",
          "impact": "Esas programaciones no se ejecutarán hasta que se corrija su configuración."
        },
        "noNextRun": {
          "title": "{{count}} programaciones sin próxima ejecución",
          "title_one": "{{count}} programación sin próxima ejecución",
          "description": "Algunas programaciones activadas no tienen prevista ninguna ejecución más.",
          "reason": "{{count}} programaciones están activadas pero no tienen ninguna ejecución futura.",
          "reason_one": "{{count}} programación está activada pero no tiene ninguna ejecución futura.",
          "impact": "Puede que la programación esté fuera de alcance a propósito, o que haya que ajustar sus días, su hora, sus acciones o los límites de modo."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge desactivado con sensores emparejados",
          "description": "Hay sensores RF emparejados, pero la ejecución del RF Bridge integrado está desactivada.",
          "reason": "El RF Bridge tiene sensores emparejados guardados mientras la recepción RF integrada está desactivada.",
          "impact": "Las definiciones de los sensores RF guardadas se conservan, pero la actividad RF en directo no se procesará a través del puente integrado."
        },
        "rfWarnings": {
          "title": "{{count}} avisos del RF Bridge",
          "title_one": "{{count}} aviso del RF Bridge",
          "description": "El diagnóstico del RF Bridge ha encontrado grupos de avisos que quizá convenga revisar.",
          "reason": "Actualmente se notifican {{count}} grupos de avisos del RF Bridge.",
          "reason_one": "Actualmente se notifica {{count}} grupo de avisos del RF Bridge.",
          "impact": "Algunos sensores RF pueden tener problemas de asignación, reconocimiento, supresión o capacidad de disparo."
        },
        "esphomeWarnings": {
          "title": "{{count}} avisos de ESPHome",
          "title_one": "{{count}} aviso de ESPHome",
          "description": "El gestor de ESPHome tiene avisos generados o de dispositivo.",
          "reason": "Actualmente se notifican {{count}} avisos de ESPHome.",
          "reason_one": "Actualmente se notifica {{count}} aviso de ESPHome.",
          "impact": "Puede que los paneles generados o los módulos gestionados sigan funcionando, pero conviene revisar su configuración antes de confiar en ellos."
        },
        "labels": {
          "reason": "Motivo:",
          "impact": "Por qué importa:"
        },
        "dismiss": "Descartar",
        "dismissAria": "Descartar {{title}}",
        "dismissedDescription": "Los avisos actuales están descartados. Volverán a aparecer si cambia el estado del sistema al que se refieren.",
        "showDismissed": "Mostrar los descartados ({{count}})",
        "showDismissed_one": "Mostrar los descartados ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" no notifica a nadie",
          "description": "Esta notificación está activada, pero ninguno de sus grupos tiene un teléfono o destino activado.",
          "reason": "Todos los grupos de esta regla están vacíos, o sus dispositivos están desactivados o no asignados a un administrador.",
          "impact": "Cuando esto ocurre, RUBISE lo registra, pero nadie recibe una notificación. Añade un dispositivo al grupo o elige otro grupo."
        }
      },
      "registry": {
        "description": "Estado operativo actual según las comprobaciones compartidas del backend. Los sistemas opcionales que funcionan bien se muestran resumidos.",
        "openConfiguration": "Revisar la configuración",
        "healthySystems": "Sistemas correctos ({{count}})",
        "healthySystems_one": "Sistemas correctos ({{count}})",
        "loading": "Cargando el estado del sistema.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Requiere atención",
          "critical": "Crítico",
          "unknown": "Desconocido",
          "disabled": "Desactivado",
          "not_configured": "Sin configurar"
        },
        "categories": {
          "core_protection": "Protección básica",
          "communications": "Comunicaciones",
          "automation": "Automatización",
          "integrity": "Integridad y mantenimiento"
        },
        "providers": {
          "alarm_runtime": "Ejecución de la alarma",
          "protection_coverage": "Cobertura de protección",
          "sensors": "Sensores",
          "credentials_access": "Credenciales y acceso",
          "notifications": "Envío de notificaciones",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recetas y programaciones",
          "sensor_alerts": "Alertas de sensores",
          "storage": "Estado del almacenamiento",
          "backup_recovery": "Copia de seguridad y recuperación",
          "sos_duress": "SOS / Coacción",
          "capability_registry": "Acciones de alarma",
          "guided_test": "Prueba guiada de la alarma",
          "phone_departure": "Salida del teléfono",
          "history_retention": "Conservación del historial",
          "configuration_sync": "Sincronización de la configuración",
          "cameras": "Cámaras"
        },
        "summary": {
          "sos": "Incidente SOS activo: {{active}}",
          "phoneDeparture": "{{rules}} reglas de armado inteligente; {{profiles}} perfiles de ubicación",
          "capabilities": "{{targets}} destinos registrados; {{unavailable}} no disponibles",
          "sync": "La revisión {{revision}} de la configuración está sincronizada",
          "history": "Conservación del historial: {{days}} días",
          "guidedTest": "Estado de la prueba guiada: {{status}}",
          "alarmRuntime": "Estado actual: {{state}}",
          "protection": "{{modes}} modos activados protegen {{sensors}} sensores",
          "sensors": "{{enabled}} activados; {{unavailable}} no disponibles",
          "notifications": "{{available}} de {{eligible}} destinos activados están disponibles",
          "mqtt": "{{subscriptions}} suscripciones activas",
          "rfBridge": "{{paired}} sensores emparejados; ejecución activa: {{runtime}}",
          "esphome": "{{enabled}} dispositivos activados; {{unavailable}} no disponibles; {{unknown}} pendientes de estado en directo",
          "recipes": "{{active}} automatizaciones activas; {{invalid}} no válidas",
          "sensorAlerts": "{{rules}} reglas; {{suspended}} suspendidas",
          "storage": "Se supervisan las escrituras del almacenamiento canónico",
          "backup": "{{snapshots}} instantáneas de recuperación disponibles",
          "checkFailed": "Esta comprobación de estado no se ha podido completar",
          "unknown": "El estado es desconocido por ahora",
          "access": "{{users}} usuarios; {{admins}} administradores",
          "cameras": "{{enabled}} detecciones de cámara en uso; {{unavailable}} no disponibles",
          "sosClear": "Sin incidente SOS activo · destinos de envío: {{targets}}",
          "sosActive": "Incidente SOS activo · destinos de envío: {{targets}}",
          "rfBridgeRunning": "Receptor en marcha · sensores emparejados: {{paired}}",
          "rfBridgeStopped": "Receptor detenido · sensores emparejados: {{paired}}"
        },
        "metrics": {
          "needs_review": "Requiere revisión",
          "active_incident": "Incidente activo",
          "delivery_targets": "Destinos de envío",
          "profiles": "Perfiles",
          "targets": "Destinos",
          "revision": "Revisión",
          "retention_days": "Días de conservación",
          "active_session": "Sesión activa",
          "state": "Estado",
          "transition": "Transición",
          "enabled_modes": "Modos activados",
          "protected_sensors": "Sensores protegidos",
          "zones": "Zonas",
          "enabled": "Activados",
          "unavailable": "No disponibles",
          "active": "Activos",
          "users": "Usuarios",
          "admins": "Admins",
          "reachable": "Accesibles",
          "needs_attention": "Requieren atención",
          "unknown": "Desconocidos",
          "subscriptions": "Suscripciones",
          "available": "Disponibles",
          "paired": "Emparejados",
          "runtime": "Ejecución",
          "warnings": "Avisos",
          "invalid": "No válidos",
          "rules": "Reglas",
          "suspended": "Suspendidas",
          "write_failures": "Fallos de escritura",
          "blocked": "Escrituras bloqueadas",
          "recovery_snapshots": "Instantáneas de recuperación",
          "history_pending": "Historial pendiente de guardar",
          "oldest_unsaved_seconds": "Cambio sin guardar más antiguo",
          "unmerged_bytes": "Historial sin fusionar",
          "merge_failures": "Fallos de fusión",
          "cleanup_backlog": "Limpieza pendiente",
          "rf_pending": "Aprendizaje RF pendiente de guardar",
          "rf_unmerged_bytes": "Aprendizaje RF sin fusionar",
          "rf_commit_ms": "Duración del último guardado RF",
          "rf_cleanup_backlog": "Limpieza RF pendiente",
          "pending_mutation_estimated_bytes": "Tamaño de los cambios sin guardar",
          "pending_mutation_count": "Cambios sin guardar",
          "capacity_warning": "Poco espacio en disco",
          "capacity_available": "Comprobación del disco activa",
          "recovery_archive_bytes": "Tamaño del archivo de recuperación"
        },
        "issues": {
          "guidedTest": {
            "title": "La última prueba guiada requiere revisión",
            "description": "{{count}} elementos de la prueba han fallado o requieren la revisión de un administrador.",
            "description_one": "{{count}} elemento de la prueba ha fallado o requiere la revisión de un administrador.",
            "impact": "No se debe considerar la protección totalmente verificada hasta que se resuelvan esos elementos de la prueba."
          },
          "alarmUnavailable": {
            "title": "La ejecución de la alarma no está disponible",
            "description": "La entidad principal de la alarma no está cargada en este momento.",
            "impact": "No se puede confiar en el estado de la alarma ni en las acciones de seguridad hasta que se recupere la ejecución."
          },
          "transition": {
            "title": "La transición de la alarma requiere revisión",
            "description": "El diagnóstico de transición indica un estado del vigilante incoherente o fallido.",
            "impact": "Es posible que un retardo de entrada o de salida no se complete como se espera."
          },
          "noModes": {
            "title": "No hay ningún modo de alarma activado",
            "description": "No se puede armar la protección porque todos los modos de alarma están desactivados.",
            "impact": "La casa no tiene ningún modo de protección armada utilizable."
          },
          "sensorsUnavailable": {
            "title": "{{count}} sensores activados no están disponibles",
            "title_one": "{{count}} sensor activado no está disponible",
            "description": "Los sensores de protección configurados faltan o no están disponibles en Home Assistant.",
            "impact": "Es posible que las zonas afectadas no informen de actividad de intrusión."
          },
          "notificationTarget": {
            "title": "Un destino de notificación requiere atención",
            "description": "El destino activado no está disponible en este momento ({{reason}}).",
            "impact": "Es posible que los mensajes de alarma o SOS dirigidos a este destino no lleguen."
          },
          "mqtt": {
            "title": "MQTT está activado pero no disponible",
            "description": "El puente MQTT no puede usar ahora mismo la integración MQTT de Home Assistant.",
            "impact": "Es posible que las entradas y salidas MQTT configuradas dejen de actualizarse."
          },
          "rfRuntime": {
            "title": "La ejecución del RF Bridge está inactiva",
            "description": "El RF Bridge integrado está activado, pero no hay ninguna ejecución activa.",
            "impact": "Es posible que la actividad de los sensores RF emparejados no llegue a la alarma."
          },
          "esphome": {
            "title": "{{name}} no está disponible",
            "description": "RUBISE no puede confirmar ahora mismo el transporte ESPHome de este dispositivo. El firmware actual usa su sonda periódica de estado; el estado de la entidad es solo una alternativa de compatibilidad para firmware antiguo.",
            "impact": "Es posible que este panel o módulo no reciba ni envíe actualizaciones de la alarma."
          },
          "sensorAlerts": {
            "title": "Las reglas de alertas de sensores requieren reparación manual",
            "description": "{{count}} reglas han perdido dependencias de notificación que no se pueden restaurar automáticamente.",
            "description_one": "{{count}} regla ha perdido dependencias de notificación que no se pueden restaurar automáticamente.",
            "impact": "Esas reglas no enviarán alertas hasta que se revisen sus destinos."
          },
          "sensorAlertsSuspended": {
            "title": "Las reglas de alertas de sensores están suspendidas temporalmente",
            "description": "{{count}} reglas están esperando dispositivos de notificación eliminados.",
            "description_one": "{{count}} regla está esperando dispositivos de notificación eliminados.",
            "impact": "Esas reglas se conservan sin riesgo, pero no pueden enviar alertas hasta que vuelva a haber una vía válida."
          },
          "storage": {
            "title": "Fallan las escrituras del almacenamiento canónico",
            "description": "RUBISE ha detectado {{count}} fallos de escritura seguidos en el almacenamiento.",
            "description_one": "RUBISE ha detectado {{count}} fallo de escritura seguido en el almacenamiento.",
            "impact": "Es posible que los cambios de configuración no sobrevivan a un reinicio; revisa de inmediato el estado del almacenamiento."
          },
          "backup": {
            "title": "Ha fallado la recuperación de la copia de seguridad",
            "description": "El último registro de restauración indica una recuperación o una reversión fallidas.",
            "impact": "Hay que revisar la integridad de la configuración antes de hacer otra restauración."
          },
          "checkFailed": {
            "title": "Ha fallado una comprobación del estado del sistema",
            "description": "Un subsistema no ha podido calcular su estado actual.",
            "impact": "Los demás resultados de estado siguen siendo válidos, pero se desconoce el estado de este subsistema."
          },
          "history": {
            "title": "La conservación del historial no es válida",
            "description": "El historial de la alarma está activado, pero su periodo de conservación no es válido.",
            "impact": "La limpieza o la conservación del historial no pueden funcionar de forma predecible hasta que se corrija el ajuste."
          },
          "sos": {
            "title": "SOS no tiene vía de notificación",
            "impact": "Los mensajes de emergencia no se pueden enviar hasta que se restablezca una vía de notificación.",
            "description": "Hay un incidente SOS o de coacción activo, pero ningún destino de notificación activado es apto."
          },
          "capabilities": {
            "title": "Los destinos de las acciones de alarma requieren revisión",
            "description": "{{count}} destinos de acción activados no están disponibles de forma explícita.",
            "description_one": "{{count}} destino de acción activado no está disponible de forma explícita.",
            "impact": "Es posible que las recetas o controles que usan esos destinos no se completen."
          },
          "phoneDeparture": {
            "title": "Los perfiles de salida del teléfono requieren revisión",
            "description": "{{count}} perfiles de armado inteligente o de ubicación tienen dependencias no válidas.",
            "description_one": "{{count}} perfil de armado inteligente o de ubicación tiene dependencias no válidas.",
            "impact": "Es posible que el armado basado en la salida no se ejecute hasta que se reparen esos perfiles."
          },
          "cameraDetection": {
            "title": "{{count}} entradas de detección de cámara no están disponibles",
            "title_one": "{{count}} entrada de detección de cámara no está disponible",
            "impact": "Los canales de alarma o alerta de cámara afectados no pueden informar de nuevas detecciones.",
            "description": "Una entidad de detección de cámara configurada falta o no está disponible en Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Ningún sensor protege tu casa",
            "description": "Tienes sensores, pero ningún modo de armado activado los usa.",
            "impact": "Armar no detectará nada hasta que un modo vigile una zona con sensores."
          },
          "sensorAlertsNoPhone": {
            "description": "Reglas de alerta sin nadie a quien avisar: {{count}}."
          }
        },
        "details": "Detalles ({{count}})",
        "details_one": "Detalles ({{count}})",
        "noConfigured": "No hay sistemas configurados"
      },
      "activity": {
        "title": "Actividad reciente",
        "description": "Vista ligera de la actividad reciente de los sensores. Abre el historial para ver el registro completo de eventos.",
        "empty": "Todavía no hay actividad reciente.",
        "unknownTime": "Hora desconocida",
        "justNow": "ahora mismo",
        "minutesAgo": "hace {{count}} min",
        "minutesAgo_one": "hace {{count}} min",
        "hoursAgo": "hace {{count}} h",
        "hoursAgo_one": "hace {{count}} h"
      },
      "quickActions": {
        "title": "Acciones rápidas",
        "description": "Ve directamente a la zona de configuración o gestión adecuada.",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificaciones",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestor de ESPHome",
        "recipes": "Recetas",
        "alarmCard": "Tarjeta de alarma",
        "history": "Historial",
        "guidedTest": "Ejecutar la prueba guiada de la alarma"
      }
    },
    "users": {
      "title": "Usuarios",
      "addUser": "Añadir usuario",
      "editUser": "Editar usuario",
      "name": "Nombre",
      "role": "Rol",
      "pin": "PIN",
      "adminPin": "PIN de administrador",
      "adminPinAddHelp": "Necesario para autorizar que se añada un usuario",
      "accountEnabled": "Cuenta activada",
      "noUsers": "No hay usuarios configurados",
      "credentials": "Credenciales",
      "credentialEnrollment": "Registro de credenciales",
      "pinLockout": "Bloqueo por PIN",
      "sosDuressMode": "Modo SOS / Coacción",
      "sosSources": "Orígenes SOS",
      "rfidTags": "Etiquetas RFID",
      "fingerprints": "Huellas dactilares",
      "roles": {
        "admin": "Administrador",
        "user": "Usuario",
        "guest": "Invitado"
      },
      "errors": {
        "adminPinRequiredAdd": "Se necesita el PIN de administrador para añadir usuarios",
        "nameRequired": "El nombre es obligatorio",
        "pinRequired": "El PIN es obligatorio",
        "pinMin4": "El PIN debe tener al menos 4 dígitos",
        "addFailed": "No se pudo añadir el usuario",
        "saveFailed": "No se pudo guardar el usuario",
        "currentAdminPinRequired": "Se necesita el PIN de administrador actual",
        "newPinRequired": "El PIN nuevo es obligatorio",
        "pinsDoNotMatch": "Los PIN no coinciden",
        "changePinFailed": "No se pudo cambiar el PIN",
        "adminPinRequiredRemove": "Se necesita el PIN de administrador para quitar usuarios",
        "removeFailed": "No se pudo quitar el usuario",
        "lockoutMaxFailures": "El máximo de fallos debe estar entre 1 y 50",
        "lockoutInitial": "La duración inicial del bloqueo debe estar entre 1 y 86400 segundos",
        "lockoutMultiplier": "El multiplicador debe estar entre 1 y 100",
        "confirmDefaultSosPin": "Confirma el PIN SOS por defecto antes de activar SOS",
        "adminPinRequired": "Se necesita el PIN de administrador",
        "sosPinMin6": "El PIN SOS debe tener al menos 6 dígitos",
        "pickManagedSensor": "Elige primero un sensor gestionado",
        "managedSensorNotFound": "No se encontró el sensor gestionado",
        "selectManagedPanel": "Selecciona un panel de alarma gestionado",
        "credentialStartFailed": "No se pudo iniciar el registro",
        "credentialUpdateFailed": "No se pudo actualizar la credencial",
        "credentialRemoveFailed": "No se pudo quitar la credencial",
        "credentialCancelFailed": "No se pudo cancelar el registro",
        "fingerprint_slot_in_use": "Otra huella dactilar usa ahora esta posición. Elimina esta y registra el dedo de nuevo.",
        "enrollment_active": "Todavía hay otro registro en curso. Cancélalo primero o espera a que termine."
      },
      "lockout": {
        "enable": "Activar el bloqueo",
        "enableHelp": "Bloquea el acceso tras varios fallos de PIN seguidos",
        "logFailedAttempts": "Registrar los intentos fallidos",
        "logFailedAttemptsHelp": "Guarda cada PIN fallido en el historial de actividad",
        "maxFailures": "Máximo de fallos antes del bloqueo",
        "maxFailuresHelp": "Cantidad de PIN incorrectos seguidos que provocan el primer bloqueo",
        "initialDuration": "Duración inicial del bloqueo",
        "initialDurationHelp": "Cuánto dura el primer bloqueo",
        "escalationMultiplier": "Multiplicador de escalado",
        "escalationMultiplierHelp": "Cada bloqueo posterior dura este número de veces más que el anterior",
        "units": {
          "failures": "fallos",
          "seconds": "segundos",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Los orígenes SOS deberían ser entradas dedicadas solo a emergencias. Si aquí se usa un sensor gestionado, se mueve a una zona SOS oculta y se excluye de todos los modos de alarma normales.",
        "activeIncident": "Incidente activo: {{type}} a las {{time}}",
        "noActiveIncident": "Ningún incidente SOS activo",
        "enable": "Activar el modo SOS / Coacción",
        "enableHelp": "Permite que el PIN de coacción y los orígenes configurados creen incidentes SOS",
        "confirmDefaultPin": "Confirmar el PIN SOS por defecto",
        "confirmDefaultPinHelp": "Necesario antes de activarlo mientras algún PIN de emergencia siga con su valor por defecto.",
        "enablePin": "Activar el PIN SOS",
        "enablePinHelp": "Reconocer el PIN SOS dedicado en las acciones de armar y desarmar",
        "allowDuringLockout": "Permitir durante el bloqueo",
        "allowDuringLockoutHelp": "Permite usar el PIN SOS y el PIN de coacción durante el bloqueo por PIN. Tras 3 PIN incorrectos, se bloquean todos los PIN hasta que termine el bloqueo.",
        "pinBehavior": "Comportamiento del PIN",
        "pinBehaviorHelp": "El desarme silencioso está pensado para situaciones de desarme forzado",
        "sourceBehavior": "Comportamiento del origen",
        "sourceBehaviorHelp": "Un SOS independiente deja sin cambios el estado de la alarma",
        "silentDisarm": "Desarme silencioso",
        "standaloneSos": "SOS independiente",
        "logIncidents": "Registrar los incidentes SOS",
        "logIncidentsHelp": "Guarda las entradas en el registro de auditoría SOS, solo para administradores",
        "requireAdminClear": "Exigir el PIN de administrador para cerrar",
        "requireAdminClearHelp": "Si está activado, cerrar un incidente requiere un PIN de administrador",
        "notifyGroupsHelp": "Destinos de la regla de notificación sos_triggered",
        "notifyDevices": "Notificar a dispositivos",
        "notifyDevicesHelp": "Destinos directos de dispositivos para la regla de notificación sos_triggered",
        "noEnabledDevices": "No hay dispositivos activados",
        "noSources": "No hay orígenes SOS configurados",
        "sourceMetaManaged": "Sensor gestionado {{id}} - {{summary}}",
        "sourceMetaLegacy": "origen heredado",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Cambiar el PIN SOS",
        "addSource": "Añadir origen",
        "changePinTitle": "Cambiar el PIN SOS",
        "newPin": "PIN SOS nuevo",
        "confirmPin": "Confirmar el PIN SOS",
        "pinMinHelp": "Mínimo 6 dígitos",
        "clearIncidentTitle": "Cerrar el incidente SOS",
        "clearWarning": "Cerrar el SOS reconoce el incidente activo.",
        "clearAdminDisabled": "El requisito del PIN de administrador está desactivado para cerrar incidentes.",
        "clearPolicyTitle": "Política de cierre",
        "clearPolicyWarning": "Cambiar este ajuste requiere un PIN de administrador.",
        "addSourceTitle": "Añadir origen SOS",
        "editSourceTitle": "Editar origen SOS",
        "sourceDialogWarning": "Los orígenes SOS deben añadirse antes como sensores gestionados en las pestañas Sensores o Dispositivos. Elige aquí un sensor dedicado solo a emergencias; se quitará de las zonas normales y se colocará en la zona SOS oculta.",
        "sourceDialogHelp": "El sensor seleccionado puede disparar un SOS a partir de eventos del RF Bridge, vinculaciones de entidades HA, orígenes de eventos externos o inyecciones de sensores manuales o personalizados, siempre que esas entradas se resuelvan en este sensor gestionado.",
        "pickManagedSensor": "Elige el sensor gestionado de origen...",
        "noManagedSensors": "No hay sensores gestionados disponibles. Añade antes la entrada de emergencia en Sensores o Dispositivos y vuelve aquí.",
        "supportedThrough": "Compatible mediante: {{summary}}",
        "movedToTab": "El comportamiento de SOS y coacción ahora se configura en la pestaña SOS / Coacción. Aquí siguen las credenciales de los usuarios; el comportamiento de emergencia, los orígenes y las herramientas de incidentes están en su propio flujo.",
        "openSosTab": "Abrir SOS / Coacción"
      },
      "dialogs": {
        "changePinTitle": "Cambiar el PIN - {{name}}",
        "currentAdminPin": "PIN de administrador actual",
        "newPin": "PIN nuevo",
        "confirmNewPin": "Confirmar el PIN nuevo",
        "removeUserTitle": "Quitar usuario - {{name}}",
        "removeUserWarning": "Esto quita de forma permanente a {{name}} del sistema. Su nombre ya no aparecerá en las futuras entradas del registro de actividad. Para conservar el historial e impedir el acceso, usa Editar -> desactivar la cuenta.",
        "removalAuthHelp": "Necesario para autorizar la eliminación",
        "removeUser": "Quitar usuario"
      },
      "credentialsPanel": {
        "help": "Las credenciales de hardware siguen los permisos del rol que ya tiene este usuario.",
        "addTag": "Añadir etiqueta",
        "addRfid": "Añadir RFID",
        "addFingerprint": "Añadir huella dactilar",
        "rfidTags": "Etiquetas RFID",
        "fingerprints": "Huellas dactilares",
        "tagIdentities": "Identidades de etiquetas",
        "noRfid": "No hay credenciales RFID asignadas.",
        "noFingerprints": "No hay credenciales de huella dactilar asignadas.",
        "noTagIdentities": "No hay identidades de etiquetas unificadas asignadas.",
        "rfidTag": "Etiqueta RFID",
        "fingerprint": "Huella dactilar",
        "tagIdentity": "Identidad de etiqueta",
        "noTagAliases": "Sin alias",
        "linkAlias": "Vincular alias",
        "revokeAlias": "Revocar alias",
        "deleteAlias": "Eliminar alias",
        "revoked": "Revocada",
        "unverified": "Sin verificar",
        "finger": "Dedo {{id}}",
        "maskedUidUnavailable": "UID enmascarado no disponible",
        "panel": "Panel {{id}}",
        "confidence": "Confianza {{value}}",
        "created": "Creada {{value}}",
        "lastUsed": "Último uso {{value}}",
        "noActiveEnrollment": "No hay ningún registro de credenciales activo.",
        "fingerprintEnrollmentActive": "Registro de huella dactilar activo",
        "rfidEnrollmentActive": "Registro RFID activo",
        "tagEnrollmentActive": "Registro de etiqueta activo",
        "enrollmentUser": "Usuario: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Lector: {{reader}}",
        "enrollmentStarted": "Inicio: {{time}}",
        "enrollmentExpires": "Caduca: {{time}}",
        "fingerSlot": "Posición del dedo: {{id}}",
        "tagScanProgress": "Lecturas de la etiqueta capturadas: {{count}} de 2. Lee la misma etiqueta una segunda vez para verificarla.",
        "tagScanProgress_one": "Lecturas de la etiqueta capturadas: {{count}} de 2. Lee la misma etiqueta una segunda vez para verificarla.",
        "capturedAlias": "Alias capturado: {{value}}",
        "cancelEnrollment": "Cancelar el registro",
        "addCredentialTitle": "Añadir {{type}} - {{user}}",
        "addTagTitle": "Añadir etiqueta - {{user}}",
        "linkAliasTitle": "Vincular alias - {{name}}",
        "enrollHelp": "Inicia un periodo de registro de 3 minutos en el panel de alarma gestionado seleccionado. El siguiente {{event}} se vincula a este usuario.",
        "tagEnrollHelp": "Inicia un periodo guiado de registro de etiqueta. Las lecturas durante el registro se capturan solo para la configuración y no armarán ni desarmarán la alarma. Lee la misma etiqueta dos veces y confirma.",
        "linkAliasHelp": "Esto vincula un alias nuevo, propio de un lector, a la identidad de etiqueta seleccionada. La identidad existente y sus permisos no cambian.",
        "fingerprintCompletion": "finalización del registro de huella dactilar",
        "rfidScan": "lectura de etiqueta RFID",
        "selectPanel": "Selecciona el panel de alarma gestionado...",
        "defaultHaTagReader": "Lector de etiquetas predeterminado de Home Assistant",
        "labelOptional": "Etiqueta (opcional)",
        "fingerprintLabelHelp": "Nombre descriptivo de esta huella dactilar guardada",
        "rfidLabelHelp": "Nombre descriptivo de esta etiqueta guardada",
        "tagIdentityLabelHelp": "Nombre descriptivo de esta identidad de etiqueta unificada",
        "startEnrollment": "Iniciar el registro",
        "startTagEnrollment": "Iniciar el registro de la etiqueta",
        "starting": "Iniciando...",
        "confirmTagTitle": "Confirmar el registro de la etiqueta",
        "confirmTagHelp": "Confirma el alias de etiqueta verificado {{value}}. Los ID de etiqueta sin procesar nunca se muestran ni se guardan en este panel.",
        "confirmTag": "Confirmar la etiqueta",
        "confirming": "Confirmando...",
        "confirmTagFailed": "No se pudo confirmar el registro de la etiqueta.",
        "tagProtection": "Protección de la etiqueta",
        "compositeProtected": "Protegida con UID + NDEF",
        "compositeProtectedHelp": "La verificación compuesta estricta exige el mismo UID de hardware y el contenido NDEF completo y ordenado en un lector PN532.",
        "uidOnlyLegacy": "Solo UID · más débil",
        "uidOnlyLegacyHelp": "Esta credencial heredada solo verifica el UID de hardware y puede clonarse. Vuelve a leerla dos veces con un lector PN532 para actualizarla.",
        "compositeEnrollmentHelp": "Este lector PN532 guardará una huella estricta de UID + NDEF completo tras dos lecturas coincidentes.",
        "uidOnlyEnrollmentWarning": "Este lector no puede verificar NDEF. El registro será solo por UID y ofrece menos protección contra la clonación.",
        "tagDetails": "Detalles seguros de la etiqueta",
        "haUuidPresent": "UUID de etiqueta de Home Assistant presente",
        "haUuidAbsent": "Sin UUID de etiqueta de Home Assistant",
        "uidStage": "UID de hardware",
        "ndefStage": "Contenido NDEF",
        "haUuidStage": "UUID de Home Assistant",
        "notRequired": "No necesario",
        "revokeAliasTitle": "Revocar el alias de la etiqueta",
        "revokeAliasHelp": "Al revocar {{value}} se desactiva este alias, pero se conservan el registro de auditoría y el registro de identidad de la etiqueta.",
        "deleteAliasTitle": "Eliminar el alias de la etiqueta",
        "deleteAliasHelp": "Al eliminar {{value}} se quita este alias de la identidad. Usa revocar si quieres conservar un registro desactivado visible.",
        "removeRfidTitle": "Quitar la etiqueta RFID",
        "removeFingerprintTitle": "Quitar la huella dactilar",
        "removeHelp": "Esto quita {{name}}. Al quitar una huella dactilar también se elimina la posición del lector físico antes de quitar la asignación del backend.",
        "removing": "Quitando...",
        "cancelTitle": "Cancelar el registro de la credencial",
        "cancelHelp": "Cancelar desde la misma sesión normalmente no requiere un PIN de administrador. Si el backend lo solicita, introdúcelo aquí y vuelve a intentarlo.",
        "adminPinOptional": "PIN de administrador (opcional)",
        "cancelling": "Cancelando...",
        "enrollmentErrors": {
          "wrong_reader": "Lee desde el lector seleccionado.",
          "wrong_source": "Lee desde el tipo de origen seleccionado.",
          "reader_enrollment_disabled": "El registro está desactivado para este lector.",
          "credential_value_missing": "La lectura no incluía un valor de etiqueta utilizable.",
          "enrollment_mismatch": "La segunda lectura no coincidió con la primera. Lee de nuevo la misma etiqueta.",
          "ndef_unavailable": "El lector no pudo leer el mensaje NDEF que exige esta credencial.",
          "ndef_malformed": "La etiqueta devolvió contenido NDEF mal formado.",
          "ndef_too_large": "El mensaje NDEF supera el límite de seguridad de 2 KiB.",
          "reader_cannot_verify_composite": "El lector seleccionado no puede verificar una credencial de etiqueta compuesta. Usa un lector PN532 con el firmware actual de RUBISE.",
          "ha_tag_uuid_invalid": "El mensaje NDEF contiene un UUID de etiqueta de Home Assistant no válido.",
          "device_failed": "El módulo de huella dactilar no pudo completar el registro.",
          "fingerprint_slot_owned": "Esta huella dactilar ya está registrada para un usuario de RUBISE. No se ha cambiado nada.",
          "storage_write_failed": "El módulo no pudo guardar la plantilla de la huella dactilar. Revisa el módulo y vuelve a intentarlo.",
          "features_not_found": "El sensor no pudo extraer suficiente detalle de la huella dactilar. Recoloca el dedo e inténtalo de nuevo.",
          "sensor_error": "El sensor de huella dactilar rechazó la operación de registro. Revisa su conexión e inténtalo de nuevo.",
          "image_too_messy": "La imagen de la huella dactilar era demasiado borrosa. Limpia el sensor, recoloca el dedo e inténtalo de nuevo.",
          "invalid_slot": "El módulo rechazó la posición de huella dactilar seleccionada. Actualiza el inventario de posiciones guardadas e inténtalo de nuevo.",
          "scans_do_not_match": "Los dos escaneos de la huella dactilar no coincidieron. No se registró nada; inténtalo de nuevo con el mismo dedo y recolócalo entre escaneos.",
          "wrong_reader_named": "Esa lectura llegó de {{reader}}. Lee la etiqueta en el lector seleccionado, o cancela y elige {{reader}}.",
          "wrong_reader_disabled": "Esa lectura llegó de {{reader}}, que está desactivado. Cancela, activa {{reader}} en «Vinculaciones con lectores» y elígelo al volver a iniciar el registro."
        },
        "tagVerified": "Etiqueta verificada: 2 de 2 lecturas coincidentes capturadas.",
        "waitingForConfirmation": "Esperando la confirmación del administrador.",
        "confirmationExpiresIn": "La confirmación caduca en: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "No se aceptó el PIN de administrador. La etiqueta verificada sigue esperando confirmación.",
          "config_lock_required": "Se necesita la autorización del Bloqueo de configuración.",
          "enrollment_not_found": "Esta sesión de registro ya no existe. Inicia el registro de nuevo.",
          "enrollment_not_verified": "Lee la misma etiqueta dos veces antes de confirmar.",
          "enrollment_expired": "Ha caducado el plazo de lectura de la etiqueta. Inicia el registro de nuevo.",
          "confirmation_expired": "Ha caducado el plazo de confirmación. Inicia el registro de nuevo.",
          "credential_missing": "La credencial verificada ya no está disponible. Inicia el registro de nuevo.",
          "credential_already_assigned_same_user": "Esta etiqueta ya está asignada a este usuario.",
          "credential_already_assigned_other_user": "Esta etiqueta ya está asignada a otro usuario de RUBISE. Quítala o transfiérela antes de registrarla de nuevo.",
          "user_not_found": "El usuario seleccionado ya no existe.",
          "reader_not_found": "El lector de etiquetas seleccionado ya no existe.",
          "reader_disabled": "El lector de etiquetas seleccionado está desactivado.",
          "storage_failed": "No se pudo guardar la credencial. La etiqueta verificada sigue disponible; inténtalo de nuevo.",
          "instance_reloaded": "El registro se canceló porque RUBISE Home Alarm se recargó. Inicia el registro de nuevo."
        },
        "fingerprintSavedAs": "Guardada como {{label}}.",
        "enrollmentExpiresIn": "El registro caduca en: {{time}}",
        "fingerprintSuccess": "Huella dactilar registrada correctamente.",
        "fingerprintFailed": "El registro de la huella dactilar ha terminado: {{reason}}",
        "fingerprintProgress": "Captura de huella dactilar {{current}} de {{total}} aceptada.",
        "fingerprintReposition": "Retira el dedo, colócalo de nuevo y vuelve a escanear.",
        "fingerprintReady": "Coloca el mismo dedo en el sensor {{total}} veces. Retíralo y vuelve a colocarlo tras cada captura aceptada.",
        "fingerprintFinalizing": "Se aceptaron los dos escaneos. Verificando la plantilla guardada y confirmando su vinculación protegida...",
        "tagReaderChoiceHelp": "Elige el lector en el que leerás la etiqueta. Después de iniciar el registro, lee la etiqueta dos veces.",
        "tagScanFirst": "Lee la etiqueta en el lector seleccionado.",
        "tagReviewHelp": "Revisa los detalles, inicia el registro y lee la etiqueta dos veces en este lector.",
        "tagEnrolled": "Etiqueta registrada",
        "rfidEnrolled": "Credencial RFID registrada",
        "fingerprintEnrolled": "Huella dactilar registrada",
        "enrollmentFailed": "El registro no se completó",
        "enrollmentEnded": "El registro ha terminado: {{reason}}",
        "panelScannerGroup": "Escáner del panel de alarma",
        "panelScannerBusy": "{{panel}} (ocupado)",
        "panelScannerHelp": "El panel muestra el nombre de la persona y registra el siguiente código QR, código de barras o etiqueta NFC que lea. Basta una lectura.",
        "copyNote": "Los códigos QR y de barras impresos se pueden copiar. Úsalos donde copiarlos sea un riesgo aceptable.",
        "panelScanTitle": "Leer en un panel de alarma",
        "panelScanWaiting": "Esperando una lectura en {{panel}}.",
        "panelScanRegistered": "Registrado: {{value}}",
        "panelScanSameUser": "Esta persona ya tiene este código o etiqueta.",
        "panelScanOtherUser": "Este código o etiqueta ya pertenece a otra persona. No se ha cambiado nada.",
        "panelScanExpired": "No se leyó nada a tiempo.",
        "panelScanCancelled": "Se canceló la solicitud de lectura.",
        "panelScanAction": "Leer en el panel de alarma",
        "panelScannerChoose": "O lee con una tablet de panel de alarma:",
        "panelScanHold": "{{panel}} pide ahora una lectura para {{user}}. Acerca el código QR, el código de barras o la etiqueta NFC a su cámara o lector NFC.",
        "panelScanHelp": "Registra un código QR, un código de barras o una etiqueta NFC con la cámara o el lector NFC de una tablet que ejecute la app RUBISE como panel de alarma. Basta una lectura. Los administradores también pueden hacerlo en la propia app RUBISE: \"Registrar códigos y etiquetas\", en el panel, en \"Lectores de credenciales\", o en su teléfono, en \"Herramientas\".",
        "panelScanNoPanels": "Todavía no hay ningún panel de alarma conectado. Asigna a una tablet el rol de panel de alarma en la app RUBISE para leer con ella desde aquí."
      },
      "temporaryAccess": {
        "title": "Acceso temporal",
        "addGuest": "Añadir invitado temporal",
        "enable": "Activar el acceso temporal",
        "help": "Limita a este usuario y a todas sus credenciales a un periodo de tiempo. Al caducar se rechaza el acceso, pero el usuario no se desactiva ni se elimina.",
        "starts": "Inicio",
        "ends": "Fin",
        "timezone": "Zona horaria",
        "quickDuration": "Duración rápida",
        "sharedGuestWarning": "Las cuentas de invitado compartidas reducen la precisión de la auditoría, porque varias personas pueden usar el mismo PIN o etiqueta.",
        "quick2h": "2 horas",
        "quick4h": "4 horas",
        "quick1d": "1 día",
        "quickWeekend": "Fin de semana",
        "quick1w": "1 semana",
        "credentialsFollow": "Las credenciales de este usuario siguen el mismo periodo de acceso temporal.",
        "unlimited": "Acceso ilimitado",
        "activeUntil": "Activo hasta {{time}}",
        "startsAt": "Empieza {{time}}",
        "expiredAt": "Caducó {{time}}",
        "status": {
          "unlimited": "Ilimitado",
          "active": "Temporal activo",
          "scheduled": "Programado",
          "expired": "Caducado",
          "disabled": "Desactivado"
        },
        "errors": {
          "endRequired": "Elige una hora de fin para el acceso temporal",
          "invalidRange": "La hora de fin del acceso temporal debe ser posterior a la de inicio"
        },
        "filters": {
          "all": "Todos",
          "active": "Activos",
          "scheduled": "Programados",
          "expired": "Caducados",
          "disabled": "Desactivados",
          "temporary": "Solo temporales"
        },
        "noFilterMatches": "Ningún usuario coincide con este filtro"
      },
      "modern": {
        "summary": {
          "total": "Usuarios",
          "active": "Activos",
          "expired": "Caducados",
          "disabled": "Desactivados",
          "scheduled": "Programados",
          "temporary": "Temporales"
        },
        "status": {
          "active": "Activo",
          "expired": "Caducado",
          "disabled": "Desactivado",
          "scheduled": "Programado"
        },
        "setPin": "Establecer el PIN",
        "temporary": "Temporal",
        "editUser": "Editar usuario",
        "configured": "Configurado",
        "managePin": "Gestionar el PIN",
        "changePin": "Cambiar el PIN",
        "filterLabel": "Filtrar usuarios",
        "search": "Buscar usuarios",
        "userEnabled": "Usuario activado",
        "collapseUser": "Contraer {{name}}",
        "accessWindow": "Periodo de acceso",
        "userId": "ID de usuario: {{id}}",
        "currentAccess": "Acceso actual",
        "authentication": "Autenticación",
        "notConfigured": "Sin configurar",
        "lockoutPolicy": "Política de bloqueo",
        "pinConfigured": "PIN configurado",
        "securityStatus": "Estado de seguridad",
        "credentialSummary": "{{count}} credenciales",
        "credentialSummary_one": "{{count}} credencial",
        "credentialAccess": "Acceso con credenciales",
        "summaryLabel": "Resumen del acceso de usuarios",
        "accessPermissions": "Acceso y permisos",
        "noCredentials": "No hay credenciales asignadas",
        "sharedLockoutPolicy": "Usa la política de bloqueo por PIN del sistema",
        "removalImpact": "Credenciales afectadas por la eliminación del usuario",
        "noMatches": "Ningún usuario coincide con estos filtros o con la búsqueda.",
        "roleDescriptions": {
          "guest": "Acceso limitado a la alarma según el rol configurado y el periodo de acceso.",
          "user": "Acceso estándar al control de la alarma según los permisos del rol configurado.",
          "admin": "Acceso completo a la configuración y al control de la alarma, sujeto a los requisitos de PIN y del Bloqueo de configuración. Los perfiles de administrador pueden cambiar todos los ajustes y abrir la configuración desde la app. Para el uso diario, asigna un perfil de usuario."
        },
        "roleChangeWarning": "Cambiar el rol de {{from}} a {{to}} modifica lo que este usuario puede autorizar.",
        "pinInactiveHelp": "Este PIN sigue guardado, pero no puede autorizar acciones mientras el usuario esté inactivo.",
        "securitySummary": "El acceso actual es: {{status}}. {{count}} credenciales físicas heredan el rol y el periodo de acceso de este usuario.",
        "securitySummary_one": "El acceso actual es: {{status}}. {{count}} credencial física hereda el rol y el periodo de acceso de este usuario.",
        "noCredentialsHelp": "Añade una etiqueta, una credencial RFID o una huella dactilar para que los lectores de confianza compatibles identifiquen a este usuario.",
        "disableWarning": "Al desactivar este usuario, su PIN y sus credenciales dejan de poder autorizar acciones de alarma de inmediato.",
        "subtitle": "Gestiona los permisos de los usuarios, los PIN, el acceso temporal y las credenciales como etiquetas, RFID y huellas dactilares.",
        "pinSecurityHelp": "Los PIN autorizan las acciones de alarma admitidas y siguen sujetos al bloqueo por PIN y al estado de acceso de este usuario.",
        "noPin": "Sin PIN",
        "expandUser": "Expandir {{name}}",
        "adminManagementNote": "Los perfiles de administrador pueden cambiar todos los ajustes y abrir la configuración desde la app. Para el uso diario, asigna un perfil de usuario."
      },
      "credentialsManager": {
        "usersTab": "Usuarios",
        "credentialsTab": "Credenciales",
        "summary": {
          "total": "Total",
          "enabled": "Activas",
          "disabled": "Desactivadas",
          "fingerprint": "Huellas dactilares",
          "tag": "Etiquetas",
          "rfid": "RFID"
        },
        "filterBySource": "Filtrar por origen",
        "filters": {
          "fingerprint": "Huellas dactilares",
          "active": "Activas",
          "signed_out": "Sesión cerrada",
          "disabled": "Desactivadas",
          "expired": "Caducadas",
          "needs_attention": "Requieren atención",
          "all": "Todas las credenciales",
          "tag": "Etiquetas",
          "rfid": "RFID"
        },
        "types": {
          "fingerprint": "Huella dactilar",
          "tag": "Etiqueta",
          "rfid": "RFID"
        },
        "status": {
          "active": "Activa",
          "signed_out": "Sesión cerrada",
          "disabled": "Desactivada",
          "revoked": "Revocada",
          "expired": "Caducada",
          "scheduled": "Programada",
          "needs_attention": "Requiere atención",
          "confirmed": "Confirmada",
          "offline": "Lector sin conexión",
          "pending_cleanup": "Limpieza pendiente"
        },
        "continue": "Continuar",
        "created": "Creada",
        "confirmAction": "Confirmar",
        "owner": "Propietario",
        "aliases": "Alias",
        "allUsers": "Todos los usuarios",
        "lastUsed": "Último uso",
        "allReaders": "Todos los lectores",
        "allSources": "Todos los orígenes",
        "lastReader": "Último lector",
        "neverUsed": "Aún sin usar",
        "chooseUser": "Elige un usuario",
        "addCredential": "Añadir credencial",
        "filterByUser": "Filtrar por usuario",
        "readerBinding": "Vinculación con lector",
        "testCredential": "Probar disponibilidad",
        "credentialType": "Tipo de credencial",
        "allowedActions": "Acciones permitidas",
        "readerBindings": "Vinculaciones con lectores",
        "filterByReader": "Filtrar por lector",
        "effectiveStatus": "Estado efectivo",
        "actionTitles": {
          "enable": "Activar la credencial",
          "delete": "Eliminar la credencial",
          "disable": "Desactivar la credencial",
          "binding_enable": "Activar la vinculación con el lector",
          "binding_disable": "Desactivar la vinculación con el lector",
          "policy": "Editar la política de autorización"
        },
        "title": "Gestor de credenciales",
        "manageUser": "Gestionar credenciales",
        "summaryLabel": "Resumen de credenciales",
        "search": "Buscar credenciales",
        "userAccess": "Periodo de acceso del usuario",
        "hardwareAuthority": "Propiedad del hardware",
        "identityDetails": "Identidad y acceso",
        "attentionOnly": "Solo las que requieren atención",
        "fingerprintBinding": "{{reader}} · plantilla {{slot}}",
        "navigationLabel": "Usuarios y credenciales",
        "anyReader": "Cualquier lector compatible",
        "filterByTypeStatus": "Filtrar por tipo o estado",
        "activity": "Actividad reciente y prueba",
        "expandCredential": "Mostrar los detalles de la credencial",
        "collapseCredential": "Ocultar los detalles de la credencial",
        "inheritRole": "Hereda los permisos del rol del usuario",
        "noActivity": "No hay actividad reciente de credenciales.",
        "security": "Seguridad y autoridad del hardware",
        "testing": "Comprobando que la credencial está lista...",
        "testFailed": "Ha fallado la prueba de disponibilidad de la credencial.",
        "aliasBindingSummary": "Alias: {{aliases}} · Vinculaciones con lectores: {{bindings}}",
        "empty": "Ninguna credencial coincide con estos filtros.",
        "actionHelp": {
          "binding_enable": "Activa esta vinculación de hardware para {{name}}.",
          "disable": "Desactiva {{name}} sin eliminar sus alias ni sus vinculaciones de hardware.",
          "delete": "Elimina {{name}} de forma permanente. Antes hay que quitar las vinculaciones de hardware.",
          "binding_disable": "Desactiva esta vinculación de hardware sin eliminar la plantilla del dispositivo.",
          "enable": "Activa {{name}} y permite que siga la política de acceso actual de su propietario.",
          "policy": "Elige cómo se comporta {{name}} tras una lectura correcta. Esta sustitución prevalece sobre el valor por defecto del sistema, salvo que la sustituya una vinculación específica de un lector."
        },
        "noAliases": "No hay alias vinculados a esta identidad.",
        "noBindings": "No hay vinculaciones con lectores físicos.",
        "chooseUserError": "Elige el usuario al que pertenece esta credencial.",
        "emptyHelp": "Borra los filtros o añade una credencial distinta del PIN.",
        "testNeedsAttention": "No está lista: {{status}}. No se realizó ninguna acción de alarma.",
        "userSummary": "{{total}} en total · {{tag}} etiquetas · {{rfid}} RFID · {{fingerprint}} huellas dactilares",
        "testReady": "Lista. Esta prueba no armó ni desarmó la alarma ni autenticó ninguna acción.",
        "userSummaryHelp": "Los PIN se gestionan aparte. Las etiquetas, las credenciales RFID y las huellas dactilares se gestionan de forma centralizada.",
        "subtitle": "Gestiona en un solo lugar las identidades distintas del PIN, los alias, las vinculaciones con lectores, el acceso, el registro y la actividad reciente de las credenciales.",
        "hardwareAuthorityHelp": "RUBISE gestiona la credencial lógica y la política de acceso. El lector o el dispositivo ESPHome sigue siendo el propietario de su plantilla física de huella dactilar o RFID.",
        "authorization": {
          "behavior": "Comportamiento",
          "authenticationPolicy": "Política de autenticación",
          "addBinding": "Añadir vinculación",
          "scope": "Alcance de la autorización",
          "readerTrust": "Confianza en el lector",
          "chooseReader": "Elegir lector",
          "chooseCredential": "Elegir credencial",
          "directActionType": "Tipo de acción directa",
          "systemDefaults": "Valores seguros del sistema",
          "editPolicy": "Política de autorización",
          "disarmedAction": "Acción con la alarma desarmada",
          "controlSurfaces": "Superficies de control permitidas",
          "window": "Plazo de autorización (segundos)",
          "readerOverrides": "Sustituciones por credencial y lector",
          "noOverrides": "No hay sustituciones de lector específicas de credencial.",
          "systemDefaultsHelp": "Solo se usan cuando ni una credencial ni una vinculación con un lector eligen un comportamiento.",
          "directAction": "Acción directa"
        },
        "enrollmentHelp": "Inicia un registro guiado, presenta la credencial al lector seleccionado y sigue la cuenta atrás y los pasos de confirmación en directo.",
        "help": {
          "precedenceTitle": "Prioridad de las políticas",
          "privacyTitle": "Privacidad y seguridad",
          "trustTitle": "La confianza en el lector es un tope",
          "title": "Guía de autorización de credenciales",
          "directActionTitle": "Acciones directas y según el estado",
          "ownershipTitle": "Identidad y propiedad del hardware",
          "nextActionTitle": "Autorización de la siguiente acción de un solo uso",
          "intro": "El Gestor de credenciales es el único lugar donde RUBISE asigna credenciales distintas del PIN y decide qué puede hacer una presentación correcta.",
          "trustBody": "La confianza limita la autoridad máxima que puede ejercer un lector. Nunca elige por sí sola Solo identificar, Autorizar la siguiente acción ni Acción directa.",
          "precedenceBody": "Prevalece primero una sustitución activada de credencial y lector, después el valor por defecto de la credencial y por último el del sistema. Los campos heredados pasan al nivel siguiente.",
          "ownershipBody": "RUBISE gestiona la identidad lógica, los alias, el acceso y la autorización. Las páginas de MQTT, ESPHome y Home Assistant solo gestionan el transporte del lector o la configuración del hardware físico.",
          "directActionBody": "La acción directa usa de inmediato el flujo normal de la alarma. El modo según el estado arma solo con la alarma desarmada y solicita desarmar cuando está pendiente, disparada o armada. Si el estado de la alarma es desconocido, no hace nada.",
          "nextActionBody": "Autorizar la siguiente acción crea una aprobación en memoria, de un solo uso, para las superficies de control y el plazo configurados. La consume el primer intento permitido que coincida. Se borra al recargar y nunca se guarda en las copias de seguridad.",
          "privacyBody": "Los datos públicos solo contienen alias enmascarados y actividad segura. Aquí nunca se muestran los PIN, los UID sin procesar, las plantillas de huellas dactilares, los secretos ni las aprobaciones en ejecución. Todas las acciones siguen aplicando el acceso del usuario, los permisos, el estado de la alarma y las comprobaciones de sensores."
        },
        "userGroupSummary": "{{count}} credenciales · {{active}} activas",
        "userGroupSummary_one": "{{count}} credencial · {{active}} activa",
        "userGroupAttention": "{{count}} requieren atención",
        "userGroupAttention_one": "{{count}} requiere atención"
      },
      "profileAuth": {
        "setupRequired": "Configuración necesaria",
        "configured": "Configurado",
        "allowed": "Permitida",
        "unlink": "Desvincular",
        "password": "Contraseña",
        "haUser": "Usuario de Home Assistant",
        "linkHaUser": "Vincular usuario de HA",
        "pinLogin": "Acceso con PIN",
        "resetPassword": "Restablecer contraseña",
        "heading": "Acceso del perfil - {{name}}",
        "personalActivation": "Activación del teléfono personal",
        "setupCodeTitle": "Código de configuración de contraseña de un solo uso",
        "noLinks": "No hay usuarios de Home Assistant vinculados.",
        "adminApprovalRequired": "Requiere aprobación de un administrador",
        "personalRegistration": "Permitir el registro de teléfonos personales",
        "setupCodeHelp": "Este código se muestra una sola vez y caduca en 15 minutos.",
        "personalRegistrationHelp": "El usuario puede activar teléfonos personales nuevos. Los teléfonos existentes no se revocan al desactivar esta opción.",
        "haLinkWarning": "Cualquiera que pueda iniciar sesión en una cuenta compartida de Home Assistant puede acceder automáticamente a este perfil de RUBISE desde un dispositivo personal aprobado.",
        "passwordRequired": "Necesita una contraseña de la app. Los administradores no pueden iniciar sesión en la app con su PIN de alarma; restablece la contraseña para darles un código de configuración de un solo uso.",
        "open": "Acceso del perfil"
      },
      "absence": {
        "open": "Ausente…",
        "manage": "Ausencia…",
        "badge": "Ausente",
        "badgeUntil": "Ausente hasta {until}",
        "dialogTitle": "{name} está fuera",
        "explain": "Marca a alguien como Ausente mientras está fuera, por ejemplo de viaje. Todo vuelve a la normalidad por sí solo cuando termina la ausencia.",
        "effectAlerts": "Sus teléfonos no reciben notificaciones de la alarma.",
        "effectDeparture": "La salida del teléfono lo ignora: sus propias reglas de salida se pausan y nunca bloquean ni retrasan el armado de los demás.",
        "effectSos": "Las alertas de SOS y coacción le siguen llegando si es destinatario de SOS.",
        "effectApp": "Puede seguir abriendo la app, viendo la alarma y usando su PIN.",
        "untilDate": "Hasta una fecha y hora",
        "until": "Ausente hasta",
        "untilTurnedOff": "Hasta que alguien lo termine",
        "pinHelp": "Hace falta un PIN de administrador para iniciar, cambiar o terminar una ausencia.",
        "pinRequired": "Introduce un PIN de administrador.",
        "untilInvalid": "Elige una fecha y hora válidas.",
        "untilPast": "El fin debe estar en el futuro.",
        "noAdminWarning": "Todos los administradores estarían ausentes, así que nadie recibiría alertas de seguridad como los intentos fallidos de PIN.",
        "start": "Marcar como ausente",
        "update": "Guardar los cambios",
        "end": "Terminar la ausencia",
        "saveFailed": "No se pudo guardar la ausencia.",
        "badgeOnHold": "Ausente · en espera",
        "householdOnHold": "Todos los miembros del hogar quedarían marcados como Ausentes, así que la ausencia queda en espera: las alertas de la alarma siguen llegando a todos, también a ellos, hasta que termine la ausencia de una persona. Para un viaje en el que se va todo el mundo, arma el modo Ausente o Vacaciones.",
        "householdUncovered": "Todos los miembros del hogar quedarían marcados como Ausentes y la protección del hogar está desactivada, así que nadie sabría si salta la alarma. Para un viaje en el que se va todo el mundo, arma el modo Ausente o Vacaciones.",
        "onHoldNow": "Todos los miembros del hogar están marcados como Ausentes, así que la ausencia está en espera: las alertas de la alarma llegan a todos hasta que termine la ausencia de una persona.",
        "householdUncoveredNow": "Todos los miembros del hogar están marcados como Ausentes y la protección del hogar está desactivada: nadie sabrá si salta la alarma.",
        "safeguardTitle": "Miembros del hogar ausentes",
        "safeguardExplain": "La ausencia solo se establece a mano. Protección del hogar: si todas las personas con un teléfono o destino de notificación en RUBISE están marcadas como Ausentes, la ausencia queda en espera y las alertas de la alarma siguen llegando a todos. Cambiarlo requiere un PIN de administrador.",
        "safeguardOn": "Protección del hogar activada",
        "safeguardOff": "Protección del hogar desactivada",
        "safeguardTurnOn": "Activar la protección del hogar",
        "safeguardTurnOff": "Desactivar la protección del hogar",
        "safeguardOffWarning": "Con la protección desactivada, si todos se marcan como Ausentes nadie sabrá si salta la alarma."
      },
      "pinRule": "Un PIN tiene de 4 a 10 dígitos.",
      "guestCannotDisarm": "Un invitado puede armar, pero no desarmar. Elige Usuario si necesita entrar con la alarma puesta."
    },
    "modes": {
      "title": "Modos",
      "labels": {
        "disarmed": "Desarmada",
        "armed_home": "Armada (en casa)",
        "armed_away": "Armada (ausente)",
        "armed_night": "Armada (noche)",
        "armed_vacation": "Armada (vacaciones)",
        "armed_custom_bypass": "Anulación personalizada",
        "triggered": "Disparada",
        "pending": "Pendiente",
        "arming": "Armando",
        "arming_home": "Armando (en casa)",
        "arming_away": "Armando (ausente)",
        "sos_triggered": "SOS / Coacción activado",
        "sos_cleared": "SOS / Coacción cerrado"
      },
      "exitDelay": "Retardo de salida",
      "entryDelay": "Retardo de entrada",
      "triggerDelay": "Retardo de disparo",
      "enabled": "Modo activado",
      "fields": {
        "modeLabel": "Nombre del modo",
        "modeLabelDescription": "Nombre personalizado opcional que se muestra en el panel y en la Tarjeta de alarma inteligente. Déjalo vacío para usar el nombre traducido del idioma elegido.",
        "triggerType": "Tipo de disparo",
        "triggerTypeDescription": "Inmediato dispara la alarma al momento. Retardo de entrada te da tiempo para desarmar antes de que suene la alarma.",
        "exitDelaySeconds": "Retardo de salida (segundos)",
        "exitDelayDescription": "Tiempo para salir antes de que este modo quede armado.",
        "entryDelaySeconds": "Tiempo para desarmar después de que se active una zona con retardo de entrada.",
        "triggerTimeoutSeconds": "Duración del disparo (segundos)",
        "triggerTimeoutDescription": "Cuánto tiempo puede seguir disparada la alarma antes de restablecerse sola.",
        "autoResetAfterTimeout": "Restablecer al terminar la duración",
        "autoResetDescription": "Si está desactivado, la alarma sigue disparada hasta que se desarme.",
        "activeZonesAndDelays": "Zonas activas",
        "excludedSensors": "Excepciones de sensores",
        "excludedSensorsDescription": "Excluye sensores concretos solo de este modo cuando no basta con elegir zonas.",
        "delay": "Retardo",
        "delayMinusOne": "Usar el retardo del modo",
        "zoneDelayDescription": "Elige qué zonas quedan protegidas en este modo.",
        "useTranslatedDefault": "Usar el nombre traducido"
      },
      "triggerTypes": {
        "instant": "Inmediato",
        "entry": "Retardo de entrada"
      },
      "delays": {
        "title": "Tiempos",
        "edit": "Define el tiempo de salida, el tiempo de entrada y la duración de la alarma.",
        "exitDelay": "Retardo de salida",
        "entryDelay": "Retardo de entrada",
        "triggerTimeout": "Duración del disparo",
        "autoReset": "Restablecer al terminar la duración",
        "summary": "Salida: {exit} s · Entrada: {entry} s · Duración del disparo: {timeout}",
        "stayTriggeredUntilDisarmed": "La alarma sigue disparada hasta que se desarme.",
        "untilDisarmed": "Hasta desarmar"
      },
      "zoneDelays": {
        "title": "Retardos por zona",
        "description": "Define retardos de entrada distintos para zonas concretas.",
        "edit": "Editar retardos por zona",
        "useModeDefault": "Usar el retardo del modo",
        "instant": "Inmediato",
        "custom": "Retardo personalizado",
        "customSeconds": "Segundos del retardo personalizado",
        "inactive": "Inactiva",
        "summary": {
          "default": "Usa el retardo del modo",
          "instant": "Inmediato",
          "custom": "Retardo personalizado: {seconds} s"
        },
        "validation": {
          "invalid": "Introduce un retardo personalizado en segundos."
        },
        "sharedSensorHelp": "Si un sensor pertenece a varias zonas activas, todas ellas deben darle el mismo retardo efectivo. Iguala los retardos de esas zonas antes de guardar el modo."
      },
      "sections": {
        "timing": "Tiempos",
        "protection": "Protección",
        "zoneDelays": "Retardos por zona",
        "identity": "Identidad del modo",
        "exceptions": "Excepciones de sensores",
        "impact": "Efecto de la configuración",
        "identityHelp": "Define el nombre que se muestra y elige si la actividad de un sensor protegido dispara la alarma de inmediato o inicia un retardo de entrada.",
        "impactHelp": "Estas cifras describen los sensores que podrían quedar protegidos según la configuración actual. La disponibilidad real y el estado de la alarma se evalúan cuando se usa el modo.",
        "notifications": "Notificaciones de alarma",
        "notificationsHelp": "Elige la gravedad que se usa cuando este modo se dispara y para los recordatorios posteriores de alarma aún disparada. El retardo de entrada y las notificaciones no relacionadas conservan su propia política."
      },
      "summary": {
        "modes": "Modos",
        "zonesUsed": "Zonas utilizadas",
        "enabled": "Modos activados",
        "customDelays": "Retardos personalizados",
        "exceptions": "Excepciones de sensores",
        "label": "Resumen de la configuración de los modos"
      },
      "card": {
        "emptyZone": "Zona vacía",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} excepciones",
        "exceptionCount_one": "{{count}} excepción",
        "zoneCount": "{{count}} zonas activas",
        "zoneCount_one": "{{count}} zona activa",
        "customDelayCount": "{{count}} retardos personalizados",
        "customDelayCount_one": "{{count}} retardo personalizado",
        "noProtectedZones": "Ninguna zona protegida",
        "activeExceptions": "Excepciones en zonas activas",
        "includesUnassigned": "Incluye sensores sin asignar",
        "potentiallyProtected": "Sensores que podrían quedar protegidos",
        "noSensorsConfigured": "No hay sensores disponibles para excepciones propias del modo.",
        "redundantException": "Ahora no está en ninguna zona activa; se conserva para una configuración futura",
        "alwaysOnSensor": "En una zona Siempre activa; siempre vigilado",
        "activateZoneForDelay": "Activa una zona en Protección antes de definir un retardo propio de esa zona.",
        "noZonesConfigured": "Aún no hay zonas de protección configuradas. Crea zonas antes de confiar en este modo.",
        "noProtectedZonesHelp": "Este modo no tiene ahora ninguna zona de protección activa. Se puede armar, pero los sensores de las zonas normales no lo dispararán.",
        "unassignedWarning": "Se incluyen los sensores sin asignar. Los sensores nuevos o sin organizar pueden afectar a este modo hasta que se asignen a una zona normal."
      },
      "expand": "Mostrar los detalles del modo",
      "collapse": "Ocultar los detalles del modo",
      "subtitle": "Compara y configura cómo protege las zonas cada modo armado, cómo gestiona los tiempos y qué sensores concretos excluye.",
      "notificationSeverity": {
        "options": {
          "info": "Información",
          "warning": "Advertencia",
          "critical": "Crítica",
          "emergency": "Emergencia",
          "device_default": "Usar el valor predeterminado del dispositivo de notificación"
        },
        "cardSummary": "Notificaciones: {{severity}}",
        "label": "Gravedad de las notificaciones de alarma",
        "help": {
          "info": "Usa el comportamiento Información configurado en cada destino.",
          "warning": "Usa el comportamiento Advertencia configurado en cada destino.",
          "device_default": "Cada destino usa su propio modo de notificación predeterminado, salvo que el Editor de mensajes lo sustituya de forma expresa.",
          "emergency": "Usa el comportamiento Emergencia configurado en cada destino. Puede aplicar el tratamiento de envío más fuerte que hayas configurado.",
          "critical": "Usa el comportamiento Crítica configurado en cada destino. Revisa los ajustes de sonido y de forzado del volumen antes de confiar en él."
        },
        "description": "Se aplica a las notificaciones de alarma disparada y de recordatorio de alarma aún disparada de los incidentes iniciados en este modo. El comportamiento de envío definido expresamente en el Editor de mensajes tiene prioridad."
      },
      "sharedZones": "Compartido entre zonas",
      "openSensors": {
        "title": "Puertas y ventanas abiertas",
        "description": "Qué hace RUBISE cuando una puerta, una ventana u otro contacto está abierto al armar. Los sensores de movimiento no se comprueban.",
        "promptLabel": "Cuando armas desde la Tarjeta de alarma inteligente",
        "prompt": {
          "confirm": "Pedir confirmación",
          "confirmHelp": "Mostrar los sensores abiertos y armar solo después de que elijas \"Armar de todos modos\".",
          "warn": "Armar y avisar",
          "warnHelp": "Armar al momento e indicar qué sensores están abiertos."
        },
        "armedLabel": "Si un sensor sigue abierto cuando se arma la alarma",
        "armed": {
          "bypass": "Anularlo hasta que se cierre",
          "bypassHelp": "La alarma se arma, envía una notificación de armado con sensores abiertos e ignora ese sensor hasta que se cierre. Después lo protege con normalidad.",
          "violation": "Tratarlo como una apertura",
          "violationHelp": "Un sensor de entrada abierto inicia el retardo de entrada y un sensor inmediato abierto dispara la alarma, como si se acabara de abrir."
        },
        "unattendedNote": "Las programaciones, la salida del teléfono, MQTT, las etiquetas NFC y HomeKit o Google no pueden preguntar, así que arman y avisan. Los widgets de la app y los botones de las notificaciones también arman y avisan.",
        "allowedTitle": "Pueden quedar abiertos",
        "allowedDescription": "Contactos que pueden quedarse abiertos en este modo, como la puerta de un dormitorio por la noche. Nunca se notifican y, mientras estén abiertos, quedan anulados hasta que se cierren.",
        "notProtectedInMode": "no protegido en este modo",
        "noContacts": "No hay sensores de puerta, ventana ni contacto configurados."
      }
    },
    "zones": {
      "title": "Zonas",
      "addZone": "Añadir zona",
      "editZone": "Editar zona",
      "noZones": "No hay zonas configuradas",
      "zoneName": "Nombre de la zona",
      "zoneNameRequired": "El nombre de la zona es obligatorio",
      "options": {
        "title": "Comportamiento de la zona"
      },
      "alwaysOn": {
        "label": "Siempre activa (24 horas)",
        "help": "Los sensores de esta zona disparan la alarma al instante en cualquier estado, incluidos Desarmada y durante los retardos de salida o de entrada. Ningún modo puede desactivarlos. Úsala para sensores de gas, agua o sabotaje que deban hacer sonar la sirena.",
        "warning": "La alarma, las sirenas y las reacciones de la alarma se activarán de día y de noche, también cuando estés en casa y la alarma esté desarmada. Añade solo sensores que deban hacer saltar siempre la alarma.",
        "badge": "Siempre activa",
        "impact": "Inmediata en cualquier estado, incluido Desarmada"
      },
      "confirmation": {
        "label": "Requiere un segundo sensor",
        "help": "Un solo sensor no dispara la alarma. Otro sensor distinto de esta zona también debe activarse dentro del plazo. Reduce las falsas alarmas causadas por un sensor defectuoso o demasiado sensible.",
        "notWithAlwaysOn": "No disponible en una zona Siempre activa, que dispara al instante.",
        "window": "Plazo de confirmación",
        "note": "Una activación aislada solo se registra en el historial. Un único sensor de apertura de esta zona no disparará la alarma por sí solo.",
        "needsTwo": "La confirmación con dos sensores necesita al menos dos sensores en la zona.",
        "windowRange": "El plazo de confirmación debe estar entre 10 y 600 segundos.",
        "badge": "Segundo sensor en {seconds} s"
      },
      "deleteZone": "Eliminar zona",
      "sensorsInZone": "Sensores de esta zona",
      "noSensorsDiscovered": "Aún no se ha descubierto ningún sensor",
      "assignedSensors": "Sensores asignados",
      "sensorCount": "{{count}} sensores",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensores sin zona",
      "unassignedDescription_one": "{{count}} sensor sin zona",
      "builtin": {
        "entrance": "Entrada",
        "perimeter": "Perímetro",
        "interior": "Interior",
        "unassigned": "Sin asignar"
      },
      "noSensors": "Sin sensores asignados",
      "summary": {
        "zones": "Zonas",
        "empty": "Zonas vacías",
        "assigned": "Sensores asignados",
        "unassigned": "Sensores sin asignar",
        "label": "Resumen de la configuración de zonas"
      },
      "instant": "Inmediato",
      "modeImpact": "Efecto en los modos",
      "entryDelay": "Retardo de entrada",
      "deleteDialog": {
        "title": "Eliminar zona",
        "confirm": "Eliminar zona",
        "delays": "Referencias a retardos personalizados",
        "sensors": "Los sensores sin otra zona quedan sin asignar",
        "modes": "Hay modos activados que usan esta zona",
        "question": "¿Eliminar {{zone}}? Revisa el efecto antes de continuar.",
        "result": "Los sensores se conservan. Un sensor solo queda sin asignar cuando no pertenece a ninguna otra zona normal. Los modos de alarma y los ajustes de tiempos no cambian por lo demás."
      },
      "reviewModes": "Revisar los modos",
      "customDelay": "{{seconds}} s personalizados",
      "zoneIdentity": "Identidad de la zona",
      "manageSensors": "Gestionar sensores",
      "assignSensors": "Asignar sensores",
      "modeCount": "{{count}} modos activos",
      "modeCount_one": "{{count}} modo activo",
      "notUsedByModesShort": "Sin uso en los modos",
      "expand": "Mostrar los detalles de la zona",
      "entryDelayCount": "{{count}} con retardo de entrada",
      "entryDelayCount_one": "{{count}} con retardo de entrada",
      "collapse": "Ocultar los detalles de la zona",
      "emptyState": {
        "title": "Crea tu primera zona de protección",
        "body": "Las zonas agrupan sensores en áreas que los modos armados pueden proteger. Añade una zona y luego asigna los sensores descubiertos."
      },
      "unassignedEmpty": "Todos los sensores descubiertos están asignados",
      "notUsedByModes": "Ningún modo de armado activado usa esta zona.",
      "unassignedHelp": "Aquí aparecerán los sensores nuevos que aún no estén asignados.",
      "emptyZoneHelp": "Asigna sensores ahora o deja esta zona preparada para dispositivos futuros.",
      "modeImpactHelp": "Un cambio en la pertenencia a la zona afecta a todos los modos activados que protegen esta zona.",
      "sensorPickerHelp": "Elige los sensores que protege esta zona. Un sensor puede pertenecer a más de una zona normal.",
      "subtitle": "Organiza los sensores de alarma en áreas de protección claras y revisa cómo participa cada zona en los modos armados.",
      "membershipWarning": "Cambiar la pertenencia afecta a {{count}} modos activados que usan esta zona. Revisa su protección después de guardar.",
      "membershipWarning_one": "Cambiar la pertenencia afecta a {{count}} modo activado que usa esta zona. Revisa su protección después de guardar.",
      "unassignedWarning": "Estos sensores no tienen zona, así que cuentan en todos los modos de armado. Elige una zona para cada uno.",
      "overlapReview": {
        "back": "Atrás",
        "memberships": "Zonas: {{zones}}",
        "confirm": "Confirmar la pertenencia compartida",
        "delayConflictTitle": "Alinea los retardos de las zonas antes de guardar",
        "title": "Confirmar la pertenencia compartida de sensores",
        "modes": "Modos que pueden verse afectados: {{modes}}",
        "delayConflict": "{{sensor}} tiene retardos efectivos contradictorios en {{mode}}: {{zones}}.",
        "body": "Estos sensores ya pertenecen a otra zona normal. Revisa la protección compartida antes de guardar.",
        "warning": "Al activar cualquier zona que contenga un sensor compartido se protege ese sensor físico. Cada evento se evalúa una sola vez."
      },
      "alsoBelongsTo": "También pertenece a {{zones}}",
      "chooseZone": "Elige una zona",
      "elsewhere": {
        "updated": "Esta zona se acaba de cambiar en otro lugar. Esos cambios ya se muestran también aquí.",
        "conflict": "Esto también se cambió en otro lugar: {{changes}}. Al guardar se conserva tu versión.",
        "deleted": "Esta zona se eliminó en otro lugar. Cierra esta ventana para continuar."
      },
      "alertOnlyMember": "Ahora es solo alerta: avisa, pero no hace sonar la alarma. Márcalo para moverlo a esta zona.",
      "zoneNameTaken": "Ya existe una zona llamada «{{name}}». Elige otro nombre."
    },
    "sensorTypes": {
      "door": "Puerta",
      "contact": "Contacto",
      "window": "Ventana",
      "pir": "Movimiento (PIR)",
      "motion": "Movimiento",
      "rf": "Señal RF",
      "remote": "Mando / Botón",
      "vibration": "Vibración",
      "smoke": "Humo",
      "co": "Monóxido de carbono",
      "water": "Agua",
      "unknown": "Desconocido",
      "camera": "Cámara",
      "garage_door": "Puerta de garaje",
      "garage": "Puerta de garaje",
      "opening": "Abertura",
      "laser": "Haz láser",
      "glass_break": "Rotura de cristal",
      "tamper": "Sabotaje",
      "gas": "Gas",
      "moisture": "Fuga de agua",
      "leak": "Fuga de agua",
      "occupancy": "Ocupación",
      "presence": "Presencia",
      "heat": "Calor",
      "sound": "Sonido",
      "safety": "Seguridad"
    },
    "sensors": {
      "title": "Sensores",
      "managed": "Sensores gestionados",
      "unmanaged": "Sensores no gestionados",
      "integratedRfBridge": "Sensores del RF Bridge integrado",
      "externalRfBridge": "Sensores de compatibilidad del RF Bridge externo",
      "external": "Sensores externos",
      "custom": "Sensores personalizados",
      "externalEventNormalization": "Normalización de eventos externos",
      "addSensor": "Añadir sensor",
      "promoteToManaged": "Pasar a gestionado",
      "resetStats": "Restablecer estadísticas",
      "clearHistory": "Borrar el historial",
      "inject": "Inyectar",
      "reportStatistics": "Informar de las estadísticas",
      "noCustomSensors": "Aún no hay sensores personalizados: añade uno más abajo o aparecerán aquí cuando se pasen a gestionados.",
      "unmanagedDescription": "{{count}} tienen historial de actividad pero ningún registro gestionado",
      "unmanagedDescription_one": "{{count}} tiene historial de actividad pero ningún registro gestionado",
      "unmanagedHelp": "tienen historial de actividad pero ningún registro gestionado",
      "unmanagedBadge": "No gestionado",
      "lastSeen": "Visto por última vez",
      "origins": {
        "integratedRfBridge": "RF Bridge interno",
        "externalRfBridge": "RF Bridge externo (compatibilidad)",
        "external": "Externo"
      },
      "fields": {
        "sensorId": "ID del sensor",
        "sensorIdHelp": "Solo letras minúsculas, dígitos y guiones bajos",
        "sensorName": "Nombre del sensor",
        "displayName": "Nombre para mostrar",
        "stateOverride": "Sustitución del estado (opcional)",
        "stateOverrideHelp": "p. ej. \"open\"; déjalo vacío para detectarlo automáticamente",
        "alarmStateOverride": "Sustitución del estado de la alarma (opcional)",
        "alarmStateOverrideHelp": "Déjalo vacío para usar el estado actual de la alarma",
        "removeFromZones": "Quitar de las zonas",
        "removeFromZonesHelp": "Quita este sensor de todas las zonas de alarma configuradas.",
        "removeFromHeatmap": "Quitar del mapa de calor",
        "removeFromHeatmapHelp": "Oculta este sensor del mapa de calor y conserva el historial de actividad normal.",
        "clearHistoryHelp": "Elimina de forma permanente el historial de actividad de este sensor y sus datos de mapa de calor y estadísticas.",
        "eventType": "Tipo de evento",
        "maps": "Se asigna a",
        "label": "Etiqueta",
        "haEventType": "Tipo de evento HA",
        "mqttPerSensorTopic": "Topic de estado de cada sensor",
        "mqttGenericSensorEvent": "Topic genérico sensor_event de MQTT",
        "mqttGenericSensorEventHelp": "Este sensor escucha a través del topic compartido sensor_event de MQTT. El payload debe incluir el ID de este sensor.",
        "activeOpenPayloads": "Payloads activo/abierto",
        "inactiveClosedPayloads": "Payloads inactivo/cerrado",
        "binarySensorEntityHelp": "En esta versión solo se admiten entidades binary_sensor como entradas de alarma.",
        "sensorType": "Tipo de sensor"
      },
      "bindings": {
        "entityBindings": "Vinculaciones de entidad",
        "noBindings": "Sin vinculaciones: el sensor solo recibe eventos RF",
        "addBinding": "Añadir vinculación",
        "addEntityBinding": "Añadir vinculación de entidad",
        "entityBinding": "Vinculación de entidad",
        "rfBridgeEvent": "Evento del RF Bridge",
        "manualOnly": "Solo manual",
        "entityId": "ID de la entidad",
        "activeStates": "Estados activos (separados por comas)",
        "activeStatesHelp": "Por defecto: \"on\"",
        "kinds": {
          "ha_entity_state": "Vinculación de entidad",
          "rf_bridge_event": "Evento del RF Bridge",
          "manual": "Solo manual",
          "mqtt_state": "Topic de estado MQTT",
          "mqtt_event": "sensor_event de MQTT",
          "mqtt_sensor_event": "sensor_event de MQTT"
        },
        "mqttStateTopic": "Topic de estado MQTT",
        "enableBinding": "Activar la vinculación",
        "mqttHelp": "Las vinculaciones MQTT convierten los mensajes MQTT de dispositivos existentes en eventos de sensor de Home Alarm.",
        "topic": "Topic",
        "topicHelp": "En la v1.1 no se admiten comodines.",
        "payloadFormatText": "Payload de texto",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignorar los mensajes retenidos",
        "ignoreRetainedHelp": "Recomendado. Los mensajes MQTT retenidos normalmente no deberían disparar alarmas.",
        "retainedCanTriggerAlarm": "Los mensajes retenidos pueden disparar la alarma",
        "retainedCanTriggerAlarmHelp": "Actívalo solo si entiendes el riesgo de que se repitan estados retenidos.",
        "openPayloads": "Payloads de abierto",
        "closedPayloads": "Payloads de cerrado",
        "activePayloads": "Payloads de activo",
        "inactivePayloads": "Payloads de inactivo",
        "wetPayloads": "Payloads de mojado",
        "dryPayloads": "Payloads de seco",
        "detectedPayloads": "Payloads de detectado",
        "clearPayloads": "Payloads de reposo",
        "jsonSensorIdPath": "Ruta JSON del ID del sensor",
        "jsonSensorIdPathHelp": "Ruta con puntos para los topics compartidos, por ejemplo payload.id",
        "jsonStatePath": "Ruta JSON del estado",
        "jsonStatePathHelp": "Obligatoria en modo JSON, por ejemplo state o payload.state",
        "jsonEventPath": "Ruta JSON del evento",
        "jsonEventPathHelp": "Opcional. Sustituye al evento derivado cuando existe.",
        "jsonNamePath": "Ruta JSON del nombre",
        "jsonNamePathHelp": "Opcional. Sustituye el nombre mostrado, solo para el historial y los registros.",
        "matchSensorId": "Coincidir con el ID del sensor",
        "matchSensorIdHelp": "Recomendado para topics JSON compartidos, de modo que un mismo topic pueda alimentar varios sensores gestionados.",
        "retainedWarning": "No permitas que los mensajes retenidos disparen alarmas a menos que quieras expresamente que un estado retenido repetido entre en el flujo de la alarma.",
        "validation": {
          "entityIdRequired": "El ID de la entidad es obligatorio",
          "topicRequired": "El topic es obligatorio",
          "wildcardsNotSupported": "Aquí todavía no se admiten comodines MQTT",
          "invalidQos": "QoS debe ser 0, 1 o 2",
          "payloadMappingRequired": "Añade al menos una asignación de payload para el modo de texto",
          "jsonStatePathRequired": "La ruta JSON del estado es obligatoria",
          "payloadMappingOverlap": "El mismo valor normalizado no puede significar activo e inactivo a la vez: {{values}}",
          "invalidNumber": "Introduce un número entero entre 0 y {{max}}."
        },
        "editBinding": "Editar vinculación",
        "normalization": "Normalización del payload",
        "trimWhitespace": "Recortar los espacios de alrededor",
        "trimWhitespaceHelp": "Elimina espacios, tabuladores y saltos de línea antes de comparar.",
        "normalizeLineEndings": "Normalizar los saltos de línea",
        "normalizeLineEndingsHelp": "Trata de forma uniforme los saltos de línea de Windows y de Unix.",
        "caseSensitive": "Distinguir mayúsculas y minúsculas",
        "caseSensitiveHelp": "Si está activado, ON y on son payloads distintos.",
        "stripSurroundingQuotes": "Quitar las comillas que rodean el valor",
        "stripSurroundingQuotesHelp": "Opción avanzada de compatibilidad para dispositivos que incluyen comillas literales.",
        "unknownPayloadPolicy": "Comportamiento ante un payload desconocido",
        "rejectKeepState": "Rechazar y mantener el estado actual del sensor",
        "removeKeepsSensor": "Quitar una vinculación conserva el sensor gestionado y reserva su ID. Usa Eliminar sensor para quitar el sensor y liberar su ID.",
        "autoClearSeconds": "Volver al reposo tras (segundos)",
        "burstAndHealth": "Repeticiones y supervisión",
        "retriggerSeconds": "Plazo de repetición (segundos)",
        "supervisionHours": "Dar por desaparecido tras (horas)",
        "presetHealth": "También lo configura el asistente guiado: {{fields}}.",
        "supervisionHoursHelp": "Marca el sensor como silencioso y notifica cuando no llega nada durante este tiempo. 0 o vacío lo desactiva.",
        "autoClearSecondsHelp": "Para sensores que solo informan al activarse: vuelven al reposo pasado este tiempo. Se ignora si el sensor informa de su propio valor de reposo.",
        "retriggerSecondsHelp": "Las repeticiones del mismo mensaje activo dentro de este plazo cuentan como un solo evento. Útil para sensores RF que envían su código varias veces.",
        "entityMissing": "Home Assistant no tiene ninguna entidad llamada {{entity}}. Comprueba que esté bien escrita. Mientras no exista, este sensor no protege nada."
      },
      "dialogs": {
        "injectEvent": "Inyectar evento",
        "injectHelp": "Lanza manualmente un evento de sensor al flujo de la alarma como si el sensor se hubiera activado.",
        "resetStatsHelp": "Esto pone a cero los datos de análisis de {{name}}. El historial de actividad se conserva y sigue siendo consultable.",
        "clearHistoryWarning": "Esto elimina de forma permanente todas las entradas del registro de actividad de este sensor, de todas las fechas. No se puede deshacer. Las estadísticas también se pondrán a cero.",
        "clearHistoryCannotUndo": "Esto elimina de forma permanente todas las entradas del registro de actividad de este sensor, de todas las fechas. No se puede deshacer.",
        "typeSensorNameToConfirm": "Escribe el nombre del sensor para confirmar",
        "deleteSensor": "Eliminar sensor",
        "deleteWarning": "Elimina el registro gestionado de {{name}}. El historial de actividad se conserva salvo que lo borres expresamente más abajo."
      },
      "actions": {
        "injecting": "Inyectando...",
        "clearAllHistory": "Borrar todo el historial",
        "addMqttSensor": "Añadir sensor MQTT",
        "addCustomSensor": "Añadir sensor personalizado",
        "addHaEntitySensor": "Añadir sensor de entidad HA",
        "addFromDevices": "Añadir desde Dispositivos",
        "openRfBridge": "Abrir RF Bridge",
        "promoteToMqtt": "Pasar a MQTT",
        "promoteToCustom": "Pasar a personalizado",
        "promoteToHaEntity": "Pasar a entidad HA",
        "configureMqttBinding": "Configurar la vinculación MQTT",
        "configureEntityBinding": "Configurar la vinculación de entidad",
        "injectAccepted": "Evento de sensor aceptado para su procesamiento."
      },
      "validation": {
        "sensorIdRequired": "El ID del sensor es obligatorio",
        "sensorIdFormat": "El ID debe contener solo letras minúsculas, dígitos o guiones bajos",
        "sensorNameRequired": "El nombre del sensor es obligatorio",
        "sensorIdExists": "Ya existe un sensor con este ID",
        "injectFailed": "Error al inyectar",
        "nameDoesNotMatch": "El nombre no coincide: escribe el nombre exacto del sensor para confirmar",
        "nameDoesNotMatchClearHistory": "El nombre no coincide: escribe el nombre exacto del sensor para borrar el historial",
        "labelRequired": "La etiqueta es obligatoria",
        "eventTypeRequired": "El tipo de evento es obligatorio",
        "sensorIdMappingRequired": "La asignación del campo sensor_id es obligatoria: el sistema necesita identificar el sensor",
        "binarySensorRequired": "Usa una entidad binary_sensor para las entradas de alarma"
      },
      "externalEventHelp": "Asigna tipos de evento HA personalizados al flujo de la alarma definiendo qué campos del evento entrante corresponden a sensor_id, name, type y state. Los campos sin asignar usan valores alternativos seguros.",
      "noExternalEventSources": "No hay orígenes de eventos externos configurados.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifica el sensor",
          "sensorName": "En blanco usa el ID del sensor",
          "state": "Por ejemplo, motion u open; puede quedar en blanco",
          "time": "En blanco usa la hora actual",
          "unused": "Se guarda con el evento, pero la alarma no lo usa"
        },
        "add": "Añadir origen de eventos externos",
        "edit": "Editar origen de eventos externos"
      },
      "sections": {
        "integratedRfBridge": "Sensores del RF Bridge integrado",
        "integratedRfBridgeDesc": "Sensores que pertenecen al flujo de emparejamiento e importación del RF Bridge integrado.",
        "mqtt": "Sensores MQTT",
        "mqttDesc": "Sensores controlados por payloads genéricos sensor_event de MQTT o por vinculaciones de topic de estado MQTT de cada sensor.",
        "haEntity": "Sensores de entidades HA",
        "haEntityDesc": "Entidades binary_sensor de Home Assistant vinculadas como entradas de alarma.",
        "custom": "Sensores personalizados",
        "customDesc": "Sensores manuales, de relleno, de prueba o de integraciones externas que no pertenecen a un gestor de origen específico.",
        "unmanaged": "Sensores no gestionados",
        "unmanagedDesc": "Sensores con historial de actividad pero sin registro gestionado.",
        "externalNormalization": "Normalización de eventos externos",
        "externalNormalizationDesc": "Asigna tipos de evento personalizados de Home Assistant al flujo de la alarma definiendo qué campos del evento entrante corresponden al ID, el nombre, el tipo, el estado y el evento del sensor."
      },
      "empty": {
        "noRfBridgeSensors": "No hay sensores del RF Bridge integrado. Empareja o importa sensores desde la pestaña RF Bridge.",
        "noMqttSensors": "Aún no hay sensores MQTT.",
        "noHaEntitySensors": "No hay sensores de entidades HA. Añade uno desde Dispositivos -> Entradas de alarma.",
        "noCustomSensors": "Aún no hay sensores personalizados."
      },
      "warnings": {
        "rfBridgeDisabled": "El RF Bridge integrado está desactivado. Los sensores RF existentes siguen disponibles para el historial, las zonas y los ajustes, pero la recepción RF en directo está desactivada.",
        "mqttDisabled": "El puente MQTT está desactivado. Los sensores MQTT existentes se conservan, pero no recibirán actualizaciones MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Origen genérico sensor_event de MQTT",
        "entity": "Entidad",
        "rfBridgeBinding": "Vinculación del RF Bridge",
        "sourceHint": "Origen",
        "format": "Formato"
      },
      "badges": {
        "haEntityExposed": "Entidad HA expuesta",
        "internalOnly": "Solo interno"
      },
      "delete": {
        "title": "Eliminar sensor",
        "description": "Eliminar de forma permanente {{name}} ({{id}}) y todas sus vinculaciones activas.",
        "dependencies": "Configuración activa afectada",
        "bindingsRemoved": "Se quitarán {{count}} vinculaciones.",
        "bindingsRemoved_one": "Se quitará {{count}} vinculación.",
        "membershipsRemoved": "Se quitarán {{count}} pertenencias a zonas o modos.",
        "membershipsRemoved_one": "Se quitará {{count}} pertenencia a una zona o modo.",
        "rulesDisabled": "Se desactivarán {{count}} reglas de alertas de sensores o de recetas.",
        "rulesDisabled_one": "Se desactivará {{count}} regla de alertas de sensores o de recetas.",
        "historyPreserved": "La actividad histórica y los análisis siguen siendo legibles.",
        "releaseId": "El ID de sensor {{id}} quedará disponible para volver a usarse de inmediato.",
        "confirm": "Eliminar sensor",
        "success": "{{name}} eliminado. El ID {{id}} ya está disponible.",
        "failed": "No se pudo eliminar el sensor.",
        "instanceMismatch": "Este sensor ha cambiado después de abrir el cuadro de diálogo. Actualiza antes de eliminarlo.",
        "idNowAvailable": "El ID {{id}} ya está disponible."
      },
      "help": {
        "openAria": "Abrir la ayuda de Sensores",
        "links": {
          "custom": "Cómo funcionan los sensores personalizados",
          "ha": "Cómo funcionan los sensores de entidades de Home Assistant",
          "rf": "Cómo funciona la propiedad de los sensores RF",
          "mqtt": "Cómo funcionan las vinculaciones de sensores MQTT",
          "unmanaged": "Revisar los orígenes de actividad no gestionados",
          "externalEvents": "Cómo funciona la normalización de eventos externos"
        },
        "panelDescription": "Gestiona la identidad de los sensores, sus vinculaciones de origen, su participación en la alarma y el diagnóstico en RF, MQTT, Home Assistant e integraciones personalizadas."
      },
      "modern": {
        "actions": {
          "openModes": "Abrir Modos",
          "openRf": "Abrir RF Bridge",
          "openMqtt": "Abrir el gestor MQTT",
          "openZones": "Abrir Zonas",
          "addMapping": "Añadir asignación",
          "openAlerts": "Abrir las alertas de sensores",
          "more": "Más acciones del sensor",
          "expand": "Mostrar los detalles del sensor",
          "collapse": "Ocultar los detalles del sensor",
          "configure": "Configurar",
          "splitCameraChannel": "Separar sensor",
          "channelSplit": "La detección se ha movido a su propio sensor. Asigna su zona en Zonas."
        },
        "filters": {
          "all": "Todos",
          "custom": "Personalizado",
          "unmanaged": "No gestionados",
          "event_mappings": "Asignaciones de eventos",
          "source": "Filtrar por origen",
          "status": "Filtrar por estado",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Cámara"
        },
        "details": {
          "zone": "Zona",
          "origin": "Origen",
          "policy": "Política",
          "bindings": "Vinculaciones",
          "currentState": "Estado actual",
          "bindingHealth": "Estado de la vinculación",
          "activeModes": "Activo en los modos",
          "sourceBinding": "Origen y vinculación",
          "participation": "Participación en la alarma",
          "zoneModes": "Efecto en zonas y modos",
          "identity": "Identidad y participación",
          "normalPolicy": "Participación normal en la alarma"
        },
        "title": "Sensores",
        "summary": {
          "enabled": "Activados",
          "disabled": "Desactivados",
          "unassigned": "Sin asignar",
          "alertOnly": "Solo alerta",
          "label": "Resumen de sensores",
          "attention": "Requieren atención",
          "total": "Sensores gestionados"
        },
        "status": {
          "enabled": "Activado",
          "disabled": "Desactivado",
          "alert_only": "Solo alerta",
          "unassigned": "Sin asignar",
          "all": "Todos los estados",
          "needs_attention": "Requiere atención"
        },
        "addSensor": "Añadir sensor",
        "badges": {
          "alertOnly": "Solo alerta",
          "unassigned": "Sin asignar"
        },
        "groups": {
          "count": "{{count}} elementos",
          "count_one": "{{count}} elemento",
          "mqtt": {
            "title": "Sensores MQTT",
            "description": "Sensores controlados por eventos MQTT genéricos o por vinculaciones a topics de estado."
          },
          "custom": {
            "title": "Sensores personalizados",
            "description": "Sensores manuales y de integraciones externas gestionados directamente por RUBISE."
          },
          "unmanaged": {
            "title": "Sensores no gestionados",
            "description": "Registros de actividad que aún no tienen una identidad de sensor gestionado."
          },
          "attention": "{{count}} requieren atención",
          "attention_one": "{{count}} requiere atención",
          "ha_entity": {
            "title": "Sensores de entidades de Home Assistant",
            "description": "Entidades de Home Assistant vinculadas como entradas de alarma."
          },
          "integrated_rf_bridge": {
            "title": "Sensores del RF Bridge integrado",
            "description": "Sensores emparejados que pertenecen al RF Bridge integrado."
          },
          "event_mappings": {
            "title": "Normalización de eventos externos",
            "description": "Asignaciones que convierten eventos personalizados de Home Assistant en actividad normalizada de sensores."
          },
          "camera": {
            "title": "Sensores de cámara",
            "description": "Detecciones de cámara gestionadas mediante el flujo central de sensores."
          }
        },
        "addFromHa": "Añadir desde Home Assistant",
        "pairRf": "Emparejar sensor RF",
        "search": "Buscar sensores",
        "addMqtt": "Añadir sensor MQTT",
        "health": {
          "healthy": "Vinculación correcta",
          "available": "Entidad disponible",
          "sourceUnavailable": "Origen no disponible",
          "manual": "Sin vinculación automática",
          "missingBinding": "Falta la vinculación necesaria",
          "deviceIssue": "El dispositivo requiere atención"
        },
        "addCustom": "Añadir sensor personalizado",
        "lastActivity": "Última actividad: {{value}}",
        "empty": {
          "noMatchesTitle": "No hay sensores coincidentes",
          "noMappings": "Ninguna asignación de eventos externos coincide con los filtros actuales.",
          "noUnmanaged": "Ningún registro de actividad no gestionado coincide con los filtros actuales.",
          "noMatches": "Cambia la búsqueda o los filtros, o añade un sensor para este origen."
        },
        "subtitle": "Gestiona la identidad de los sensores, sus vinculaciones de origen, su participación en la alarma, las zonas, la actividad y el diagnóstico."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zonas",
          "sensors": "Sensores",
          "phases": "Fases de la prueba",
          "name": "Nombre de la sesión",
          "duration": "Duración de la sesión",
          "namePlaceholder": "Prueba de instalación",
          "noMode": "Sin modo de referencia",
          "session": "Configuración de la sesión de prueba",
          "mode": "Modo de armado de referencia",
          "acknowledge": "Entiendo que esto es una prueba en sombra y que la alarma real permanece desarmada.",
          "readers": "Lectores de credenciales",
          "notificationTarget": "Destino de notificación",
          "credentials": "Credenciales y lectores",
          "actionTargets": "Destinos de acción y sirena",
          "outputs": "Notificaciones y salidas",
          "credentialsHelp": "Elige las credenciales y los lectores reales que se podrán presentar durante la sesión en sombra.",
          "outputsHelp": "Elige destinos opcionales de notificación y de salida. Las notificaciones usan el flujo de envío normal. Una salida seleccionada solo se ejecuta tras una confirmación explícita y la autorización con el PIN de administrador.",
          "sessionType": "Tipo de sesión",
          "presets": "Preajustes de prueba rápida"
        },
        "metrics": {
          "passed": "Superados",
          "attention": "Requieren atención",
          "total": "Seleccionados",
          "progress": "Progreso",
          "credentials": "Credenciales observadas"
        },
        "actions": {
          "pause": "Pausar",
          "resume": "Reanudar",
          "start": "Iniciar la prueba",
          "finish": "Finalizar la prueba",
          "sessions": "Sesiones de prueba",
          "run": "Ejecutar la prueba guiada",
          "inaccessible": "Marcar como inaccesible",
          "needsReview": "Requiere revisión",
          "retest": "Repetir la prueba",
          "skip": "Omitir",
          "sendNotification": "Enviar una notificación de prueba",
          "testOutput": "Ejecutar la prueba específica",
          "adminPin": "PIN de administrador",
          "liveTitle": "Prueba real específica de una salida",
          "rehearseDelays": "Ejecutar el ensayo de retardos en sombra",
          "none": "No se ha seleccionado ningún destino de acción ni de sirena para esta sesión.",
          "confirmOutput": "¿Ejecutar una prueba real específica de {target}? El dispositivo seleccionado puede encenderse, sonar o moverse. El estado de la alarma no cambiará.",
          "liveWarning": "Esta prueba opcional puede activar el dispositivo seleccionado. Requiere confirmación explícita y un PIN de administrador. Nunca arma ni desarma RUBISE."
        },
        "tabs": {
          "reports": "Informes",
          "session": "Sesión de prueba"
        },
        "phases": {
          "delays": "Revisión de retardos",
          "review": "Revisión final",
          "credentials": "Prueba de credenciales",
          "walk_test": "Prueba de paso por los sensores",
          "notifications": "Revisión de notificaciones",
          "actions": "Revisión de acciones y salidas"
        },
        "events": "Eventos observados",
        "title": "Prueba guiada de la alarma",
        "session": {
          "expires": "La sesión caduca {{value}}"
        },
        "phaseResult": {
          "inaccessible": "No se pudo acceder a él con seguridad durante esta sesión.",
          "reviewed": "Revisado en modo sombra; aún puede hacer falta una confirmación real controlada."
        },
        "waiting": "Esperando actividad de un sensor físico...",
        "reports": {
          "empty": "Aún no hay informes de pruebas guiadas.",
          "json": "Descargar JSON",
          "csv": "Descargar CSV"
        },
        "shadow": {
          "title": "Prueba en sombra: la alarma real permanece desarmada",
          "body": "Se observan los eventos de los sensores físicos y credenciales seleccionados sin iniciar el retardo de entrada, disparar la alarma, ejecutar recetas ni controlar el hardware."
        },
        "notReady": "La prueba no puede empezar hasta que se superen las comprobaciones previas.",
        "errors": {
          "acknowledge": "Confirma la limitación de seguridad de la prueba en sombra antes de empezar.",
          "popupBlocked": "El navegador ha bloqueado la ventana de impresión. Permite las ventanas emergentes para Home Assistant e inténtalo de nuevo."
        },
        "phaseHelp": {
          "review": "Confirma los resultados, las limitaciones y el trabajo pendiente antes de completar el informe.",
          "delays": "Revisa los tiempos de entrada y salida del modo seleccionado sin iniciar una cuenta atrás real.",
          "actions": "Revisa las salidas de sirenas, relés, MQTT, ESPHome y recetas. Esta sesión en sombra no las activa.",
          "notifications": "Revisa el encaminamiento y usa la prueba de notificación controlada existente cuando haga falta verificar el envío.",
          "credentials": "Presenta las credenciales aprobadas en sus lectores habituales. Se observa la lectura, pero no se ejecuta ninguna acción de alarma.",
          "walk_test": "Activa cada sensor físico seleccionado. Los sensores de apertura deben abrirse y cerrarse; los de movimiento necesitan una activación."
        },
        "subtitle": "Verifica sensores, credenciales, retardos, notificaciones y salidas en una sesión en sombra controlada.",
        "status": {
          "passed": "Superado",
          "needs_review": "Requiere revisión",
          "skipped": "Omitido",
          "active": "Activa",
          "paused": "En pausa",
          "cancelled": "Cancelada",
          "expired": "Caducada",
          "failed": "Fallida",
          "unavailable": "No disponible",
          "denied": "Denegada",
          "waiting": "En espera",
          "starting": "Iniciando",
          "completed": "Completada",
          "recognized": "Reconocida",
          "in_progress": "En curso",
          "inaccessible": "Inaccesible",
          "idle": "Sin ejecutar"
        },
        "event": {
          "pause": "Prueba en pausa",
          "start": "Prueba iniciada",
          "resume": "Prueba reanudada",
          "finish": "Prueba finalizada",
          "cancel": "Prueba cancelada",
          "skip": "Sensor omitido",
          "credential_observed": "Credencial observada",
          "phase_result": "Resultado de fase registrado",
          "retest_sensor": "Repetición de la prueba del sensor iniciada",
          "sensor_observed": "Sensor físico observado",
          "needs_review": "Sensor marcado para revisión",
          "observation_ignored": "Observación no segura ignorada",
          "inaccessible": "Sensor marcado como inaccesible",
          "out_of_scope_sensor_observed": "Sensor fuera del alcance observado de forma segura"
        },
        "unknownReader": "Lector desconocido",
        "confirm": {
          "finish": "¿Finalizar esta prueba guiada y crear su informe?",
          "cancel": "¿Cancelar esta prueba guiada? Las observaciones ya recogidas se conservarán en su informe.",
          "finishIncomplete": "Todavía hay {{count}} sensores seleccionados sin completar. ¿Finalizar la prueba y registrarlos como que requieren atención?",
          "finishIncomplete_one": "Todavía hay {{count}} sensor seleccionado sin completar. ¿Finalizar la prueba y registrarlo como que requiere atención?"
        },
        "credentials": {
          "waiting": "Presenta una credencial real en un lector configurado. Se registra el reconocimiento, pero no se ejecutará ninguna acción de alarma."
        },
        "presets": {
          "credentials": "Credenciales y lectores",
          "full_installation": "Instalación completa",
          "sensors": "Todos los sensores de alarma",
          "notifications": "Solo notificaciones",
          "actions": "Solo sirenas y acciones"
        },
        "sessionTypes": {
          "selected_sensors": "Sensores seleccionados",
          "selected_zones": "Zonas seleccionadas",
          "full_installation": "Instalación completa",
          "failed_items_retest": "Repetir los elementos fallidos",
          "post_maintenance": "Comprobación tras mantenimiento"
        },
        "delays": {
          "exit": "Retardo de salida",
          "entry": "Retardo de entrada",
          "trigger": "Retardo del disparo",
          "mode": "Modo de referencia",
          "noMode": "Selecciona un modo de referencia al crear la sesión para ensayar su configuración de tiempos."
        },
        "readiness": {
          "warningTitle": "Aviso de preparación",
          "session_already_active": "Ya hay una sesión de prueba guiada activa.",
          "alarm_not_disarmed": "Desarma la alarma antes de iniciar una prueba guiada.",
          "system_restore_active": "Espera a que termine la restauración del sistema.",
          "rf_pairing_active": "El emparejamiento RF está activo y puede afectar a las observaciones de sensores.",
          "sos_incident_active": "Resuelve el incidente SOS o de coacción activo antes de probar.",
          "alarm_transition_or_incident_active": "Espera a que termine la transición o el incidente de alarma en curso.",
          "credential_enrollment_active": "El registro de credenciales está activo y puede afectar a las observaciones de credenciales."
        },
        "notifications": {
          "none": "No se ha seleccionado ningún destino de notificación para esta sesión."
        }
      },
      "mqttHealth": {
        "turnOn": "Activar",
        "online": "En línea",
        "offline": "Sin conexión",
        "silent": "Silencioso",
        "tamper": "Sabotaje",
        "connection": "Conexión",
        "unknown": "Desconocido",
        "batteryLabel": "Batería",
        "refresh": "Actualizar",
        "signal": "Señal",
        "lastMessage": "Último mensaje",
        "state": "Estado: {{value}}",
        "title": "Dispositivo MQTT",
        "recent": "Mensajes recientes",
        "battery": "Batería {{value}} %",
        "subscribed": "Escuchando el topic",
        "batteryLow": "Batería baja {{value}} %",
        "importZigbee2mqtt": "Importar desde Zigbee2MQTT",
        "notReported": "El dispositivo no lo informa",
        "listenFailed": "No se pudo empezar a escuchar.",
        "listen": "Escuchar el próximo mensaje",
        "listening": "Escuchando durante 2 minutos. Activa el sensor ahora.",
        "noRecent": "No hay mensajes recientes. Usa Escuchar y luego activa el sensor.",
        "inputOff": "La entrada de sensores MQTT está desactivada. Los sensores MQTT se ignoran hasta que se active."
      }
    },
    "sensorAlerts": {
      "title": "Alertas de sensores",
      "rules": "Reglas",
      "addRule": "Añadir regla",
      "enable": "Activar las alertas de sensores",
      "enableDescription": "Envía notificaciones cuando se activan sensores individuales fuera de una alarma",
      "noRules": "No hay reglas configuradas. Añade una regla para recibir alertas de sensores individuales.",
      "addRuleDialog": "Añadir regla de alerta de sensor",
      "editRuleDialog": "Editar regla de alerta de sensor",
      "deleteRule": "Eliminar regla",
      "monitoring": {
        "title": "Alertas de sensores binarios de Home Assistant",
        "description": "Las alertas de sensores binarios de Home Assistant te avisan cuando los sensores seleccionados detectan actividad, incluso con la alarma desarmada. No disparan la alarma ni cambian su estado.",
        "notAlarm": "Las alertas de sensores binarios de Home Assistant son independientes del armado de la alarma. Envían notificaciones y eventos, pero no disparan la alarma."
      },
      "tabs": {
        "rules": "Reglas",
        "active": "Alertas recientes",
        "settings": "Ajustes"
      },
      "actions": {
        "addRule": "Añadir regla de alerta",
        "addMonitoringAlert": "Añadir alerta de sensor binario de Home Assistant",
        "addRuleShort": "Añadir regla",
        "test": "Probar",
        "edit": "Editar",
        "delete": "Eliminar",
        "acknowledge": "Reconocer",
        "mute": "Silenciar 1 hora",
        "muteUntilCleared": "Silenciar hasta la vuelta a la normalidad",
        "save": "Guardar",
        "cancel": "Cancelar",
        "createAlert": "Crear alerta",
        "selectSensors": "Seleccionar sensores",
        "selectZones": "Seleccionar zonas",
        "selectTargets": "Seleccionar destinos",
        "advancedSettings": "Ajustes avanzados",
        "saveSelection": "Guardar la selección",
        "saveTargets": "Guardar los destinos",
        "saveAdvanced": "Guardar los ajustes avanzados",
        "addSensorAlert": "Añadir regla de alerta",
        "refreshHelp": "Recarga las reglas de alertas de sensores y el estado de las alertas recientes"
      },
      "dialog": {
        "addTitle": "Añadir alerta de sensor",
        "editTitle": "Editar alerta de sensor",
        "subtitle": "Envía una notificación cuando los sensores o zonas seleccionados se activan. No disparará la alarma.",
        "selectSensorsTitle": "Seleccionar sensores",
        "selectTargetsTitle": "Seleccionar destinos de notificación",
        "advancedTitle": "Ajustes avanzados",
        "selectMonitoringSensorsTitle": "Seleccionar sensores de supervisión"
      },
      "alertTypes": {
        "default": {
          "title": "Por defecto: cualquier actividad del sensor",
          "description": "Avisa cuando los sensores seleccionados cambian o se activan."
        },
        "activity": {
          "title": "Actividad detectada",
          "description": "Para sensores de movimiento, ocupación, vibración, presencia y sonido."
        },
        "opened": {
          "title": "Puerta o ventana abierta",
          "description": "Para sensores de puertas, ventanas, cancelas, puertas de garaje y buzones."
        },
        "leftOpen": {
          "title": "Se ha dejado abierta",
          "description": "Avisa si una puerta, ventana, cancela o puerta de garaje permanece abierta demasiado tiempo."
        },
        "safety": {
          "title": "Seguridad detectada",
          "description": "Para sensores de fugas de agua, humo, CO, gas, calor y seguridad."
        },
        "deviceHealth": {
          "title": "El dispositivo requiere atención",
          "description": "Para sensores con batería baja, sabotaje, problema, no disponibles o sin actualizar."
        },
        "unavailable": {
          "title": "Sensor no disponible",
          "description": "Avisa si los sensores seleccionados siguen no disponibles."
        },
        "silent": {
          "title": "Sensor en silencio demasiado tiempo",
          "description": "Avisa si los sensores seleccionados llevan demasiado tiempo sin informar."
        },
        "custom": {
          "title": "Alerta binaria personalizada",
          "description": "Elige manualmente el comportamiento del disparo."
        }
      },
      "steps": {
        "template": "Elegir plantilla"
      },
      "fields": {
        "ruleName": "Nombre de la regla",
        "sensors": "Sensores",
        "targets": "Destinos",
        "zones": "Zonas",
        "eventTypes": "Tipos de evento",
        "onlySpecificModes": "Solo en modos concretos",
        "notifyGroups": "Avisar a los grupos",
        "notifySpecificDevices": "Avisar a dispositivos concretos",
        "cooldown": "Pausa entre alertas",
        "cooldownSeconds": "Pausa entre alertas (segundos)",
        "ruleEnabled": "Regla activada",
        "sensor": "Sensor",
        "trigger": "Disparador",
        "duration": "Duración (segundos)",
        "noActivityDuration": "Duración sin actividad (segundos)",
        "notificationGroups": "Grupos de notificación",
        "repeat": "Repetir las notificaciones",
        "repeatInterval": "Intervalo de repetición",
        "notifyOnClear": "Avisar al volver a la normalidad",
        "title": "Nombre de la alerta",
        "message": "Mensaje personalizado",
        "messagePreview": "Vista previa del mensaje",
        "fireEvents": "Lanzar eventos de Home Assistant",
        "defaultGroup": "Grupo de notificación por defecto",
        "showAcknowledged": "Mostrar las alertas reconocidas",
        "severity": "Gravedad",
        "category": "Categoría",
        "alertType": "Tipo de alerta",
        "searchSensors": "Buscar sensores...",
        "notify": "Avisar",
        "summary": "Resumen",
        "advancedOptions": "Opciones avanzadas",
        "notifyWhen": "Avisar cuando",
        "waitBeforeNotifying": "Esperar antes de avisar",
        "activeStates": "Estados activos",
        "clearStates": "Estados de normalidad",
        "alarmStateCondition": "Solo cuando la alarma esté",
        "groups": "Grupos",
        "mobileDevices": "Dispositivos móviles",
        "customEventTargets": "Destinos de eventos personalizados",
        "sendTo": "Enviar a",
        "off": "Desactivado",
        "source": "Origen",
        "schedule": "Programación",
        "searchZones": "Buscar zonas",
        "devices": "Dispositivos",
        "modeFilter": "Filtro de modos",
        "searchMonitoringSensors": "Buscar sensores de supervisión",
        "unknownBinaryClass": "Clase binaria desconocida"
      },
      "types": {
        "specificSensors": "Sensores concretos",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Cualquier evento",
        "motion": "Movimiento",
        "contact": "Contacto (apertura/cierre)",
        "signal": "Señal perdida",
        "vibration": "Vibración",
        "smoke": "Humo",
        "co": "CO",
        "water": "Agua",
        "activity": "Actividad"
      },
      "categories": {
        "activity": "Actividad",
        "safety": "Seguridad",
        "maintenance": "Mantenimiento",
        "perimeter": "Perímetro",
        "deviceHealth": "Estado del dispositivo",
        "custom": "Personalizada"
      },
      "severity": {
        "info": "Info",
        "warning": "Advertencia",
        "critical": "Crítica",
        "emergency": "Emergencia"
      },
      "templates": {
        "activityDetected": {
          "title": "Actividad detectada",
          "description": "Úsalo para actividad de movimiento, ocupación, vibración, sonido o presencia."
        },
        "opened": {
          "title": "Puerta o ventana abierta",
          "description": "Úsalo para puertas, ventanas, aberturas y puertas de garaje."
        },
        "leftOpen": {
          "title": "Se ha dejado abierta",
          "description": "Avisa si una puerta, ventana o abertura permanece activa durante un rato."
        },
        "waterLeak": {
          "title": "Fuga de agua",
          "description": "Alerta crítica para sensores de fugas o de humedad."
        },
        "smokeFire": {
          "title": "Humo / incendio",
          "description": "Alerta de emergencia para sensores de humo o de calor."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Alerta de emergencia para sensores de monóxido de carbono o de gas."
        },
        "tamperDetected": {
          "title": "Sabotaje detectado",
          "description": "Alerta crítica para sensores de sabotaje o de problema."
        },
        "batteryLow": {
          "title": "Batería baja",
          "description": "Alerta de mantenimiento para sensores de batería o de problema."
        },
        "sensorUnavailable": {
          "title": "Sensor no disponible",
          "description": "Avisa si un sensor binario de Home Assistant sigue no disponible."
        },
        "sensorSilent": {
          "title": "Sensor en silencio demasiado tiempo",
          "description": "Avisa si un sensor gestionado o binario lleva demasiado tiempo sin informar."
        },
        "customBinary": {
          "title": "Alerta personalizada de sensor binario de Home Assistant",
          "description": "Crea una alerta personalizada para sensores gestionados o entidades binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "El sensor se activa",
        "staysActive": "El sensor permanece activo un rato",
        "becomesInactive": "El sensor se desactiva",
        "anyChange": "El sensor cambia de estado",
        "unavailableFor": "El sensor no está disponible",
        "noActivityFor": "El sensor lleva un rato sin informar"
      },
      "durations": {
        "immediately": "Inmediatamente",
        "seconds30": "30 segundos",
        "minute1": "1 minuto",
        "minutes5": "5 minutos",
        "minutes10": "10 minutos",
        "minutes30": "30 minutos",
        "hour1": "1 hora",
        "hours24": "24 horas",
        "custom": "Personalizada"
      },
      "summary": {
        "selectedSensor": "Sensor seleccionado",
        "selectedSensors": "Sensores seleccionados",
        "noSensorsSelected": "0 seleccionados",
        "noTargetsSelected": "No hay destinos seleccionados",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "targetCount": "{{count}} destinos",
        "targetCount_one": "{{count}} destino",
        "zoneCount": "{{count}} zonas",
        "zoneCount_one": "{{count}} zona",
        "default": "{{sensor}} avisará a {{targets}} cuando detecte actividad.",
        "activity": "{{sensor}} avisará a {{targets}} cuando detecte actividad.",
        "opened": "{{sensor}} avisará a {{targets}} cuando se abra.",
        "leftOpen": "{{sensor}} avisará a {{targets}} si permanece abierto durante {{duration}}.",
        "safety": "{{sensor}} avisará a {{targets}} cuando detecte una situación de seguridad.",
        "deviceHealth": "{{sensor}} avisará a {{targets}} cuando el dispositivo requiera atención.",
        "unavailable": "{{sensor}} avisará a {{targets}} si sigue no disponible.",
        "silent": "{{sensor}} avisará a {{targets}} si no ha informado durante {{duration}}.",
        "custom": "{{sensor}} avisará a {{targets}} con el disparador seleccionado.",
        "binarySensorWithSeverity": "{{sensors}} sensores binarios -> {{targets}} destinos · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} sensores gestionados -> {{targets}} destinos · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zonas -> {{targets}} destinos · {{severity}}"
      },
      "conditions": {
        "always": "Siempre",
        "disarmedOnly": "Solo con la alarma desarmada",
        "armedOnly": "Solo con la alarma armada",
        "selectedStates": "Estados de alarma seleccionados"
      },
      "discovery": {
        "recommended": "Sensores de Home Assistant recomendados",
        "rubiseManaged": "Sensores gestionados por RUBISE",
        "sourceManaged": "Sensores de RF Bridge / MQTT",
        "otherBinary": "Otros sensores binarios de Home Assistant",
        "usesDevicesDiscovery": "El descubrimiento de candidatos reutiliza el modelo de datos de la vista Dispositivos.",
        "custom": "Personalizado",
        "recommendedManaged": "Sensores gestionados recomendados",
        "recommendedBinary": "Sensores binarios recomendados",
        "securityBinary": "Sensores binarios de seguridad",
        "deviceHealthBinary": "Sensores binarios de estado del dispositivo",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entidad HA"
      },
      "help": {
        "numericThresholds": "Para umbrales de temperatura, humedad, CO2 u otros valores numéricos, crea primero un binary_sensor de umbral o de plantilla en Home Assistant y luego añádelo aquí.",
        "binaryOnly": "En esta versión, los destinos de entidades de Home Assistant se limitan a binary_sensor, pero las alertas de sensores binarios de Home Assistant también pueden vigilar directamente los sensores gestionados de RUBISE.",
        "canAlsoTriggerAlarm": "Esto solo añade notificaciones. Si un sensor gestionado también se usa en Zonas, puede seguir disparando la alarma cuando está armada.",
        "numericSensorsUnsupported": "Los sensores numéricos aún no se admiten en las alertas de sensores binarios de Home Assistant.",
        "safetyBinarySensor": "Los sensores de seguridad suelen usar la gravedad crítica o de emergencia.",
        "severityBehavior": "La gravedad controla el comportamiento de la notificación que usan los destinos seleccionados.",
        "notificationOnly": "Las alertas de sensores solo envían notificaciones y eventos. No disparan la alarma.",
        "rulesIntro": "Las alertas de sensores avisan a los destinos seleccionados cuando se activan sensores o zonas. Funcionan incluso con la alarma desarmada y nunca disparan la alarma.",
        "recentAlerts": "Aquí aparecen los últimos disparos de las alertas de sensores. En esta pestaña no se añaden alertas manualmente."
      },
      "sourceTypes": {
        "sensorRule": "Regla de sensor",
        "zoneRule": "Regla de zona",
        "binaryRule": "Regla de sensor binario",
        "managedSensors": "Sensores gestionados",
        "zones": "Zonas",
        "homeAssistantBinarySensors": "Sensores binarios de Home Assistant"
      },
      "schedule": {
        "always": "Siempre activa",
        "scheduled": "Programada",
        "disabled": "Desactivada",
        "from": "Activa desde",
        "to": "Activa hasta",
        "timezone": "Hora de la programación",
        "scheduledRange": "Programada {{start}}-{{end}}",
        "overnightHelp": "Se admiten rangos nocturnos. Por ejemplo, de 22:00 a 06:00 empieza el día seleccionado y continúa hasta la mañana siguiente."
      },
      "zonePicker": {
        "title": "Seleccionar zonas",
        "subtitle": "Las reglas de zona cubren automáticamente los sensores asignados en ese momento a cada zona seleccionada.",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Esta zona no tiene sensores asignados.",
        "emptyBadge": "Zona vacía"
      },
      "preview": {
        "willNotify": "Avisará a:"
      },
      "empty": {
        "noSensors": "No se ha descubierto ningún sensor",
        "noRulesTitle": "Aún no hay reglas de alertas de sensores",
        "noRulesBody": "Crea alertas para sensores de movimiento, puertas, fugas, humo, batería, sabotaje o no disponibles. Las alertas de sensores envían notificaciones incluso con la alarma desarmada.",
        "noRules": "No hay reglas de alertas de sensores binarios de Home Assistant configuradas. Añade una regla para recibir notificaciones de los sensores seleccionados incluso con la alarma desarmada.",
        "noActiveAlerts": "No hay alertas de sensores recientes.",
        "noRecentAlertsTitle": "No hay alertas de sensores recientes.",
        "noRecentAlertsBody": "Cuando se dispare una regla de alertas de sensores, aparecerá aquí con la regla, el sensor, la gravedad, el destino y la hora."
      },
      "status": {
        "active": "activa",
        "critical": "crítica",
        "acknowledged": "reconocida"
      },
      "validation": {
        "ruleNameRequired": "El nombre de la regla es obligatorio",
        "selectSensor": "Selecciona al menos un sensor",
        "selectZone": "Selecciona al menos una zona",
        "selectEventType": "Selecciona al menos un tipo de evento",
        "selectTarget": "Selecciona al menos un destino de notificación",
        "invalidSchedule": "Corrige el rango horario de la programación.",
        "invalidCooldown": "Introduce una pausa de 0 a 86400 segundos."
      },
      "description": "Envía notificaciones de los sensores seleccionados incluso con la alarma desarmada.",
      "saved": "Alerta de sensor guardada.",
      "alertSent": "Alerta de prueba enviada.",
      "confirmDelete": "¿Eliminar esta regla de alertas de sensores?",
      "sections": {
        "managed": "Sensores gestionados",
        "binary": "Sensores binarios de Home Assistant"
      },
      "sources": {
        "managed": "Sensores gestionados",
        "managedShort": "Gestionados",
        "binary": "Sensores binarios de Home Assistant",
        "binaryShort": "Binarios HA",
        "zone": "Zonas",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Sin pausa"
      },
      "alertOnly": {
        "label": "Modo solo alerta",
        "badge": "Solo alerta",
        "help": "Mueve los sensores gestionados seleccionados a una zona solo de alerta que no dispara. Pueden enviar notificaciones de alertas de sensores, pero no dispararán la alarma principal desde esa zona.",
        "zoneName": "Sensores solo de alerta",
        "unassignWhenUnchecked": "Si lo desmarcas, RUBISE puede quitar los sensores gestionados seleccionados de la zona solo de alerta y dejarlos sin asignar.",
        "confirmTitle": "¿Mover los sensores a solo alerta?",
        "confirmMessage": "Algunos de los sensores seleccionados están asignados a zonas de alarma. Al pasarlos a solo alerta se quitan de esas zonas.",
        "confirmMove": "Pasar a solo alerta",
        "secondaryHelp": "Úsalo para sensores que quieras vigilar sin que sean disparadores de la alarma."
      },
      "settings": {
        "description": "Estos valores por defecto se usan cuando las reglas nuevas de alertas de sensores no indican sus propios destinos, gravedad o pausa. Las programaciones usan automáticamente la hora de Home Assistant. No afectan a la alarma principal.",
        "defaultGroupHelp": "Se usa cuando una regla nueva de alertas de sensores no elige su propio destino de notificación.",
        "defaultSeverity": "Gravedad por defecto",
        "defaultSeverityHelp": "Lo usan las reglas de alertas de sensores nuevas o sin especificar. La gravedad controla cómo envía la alerta el motor de notificaciones existente.",
        "defaultCooldown": "Pausa por defecto entre alertas",
        "defaultCooldownHelp": "Cuánto debe esperar la misma regla y el mismo sensor antes de poder volver a avisar.",
        "scheduleTimezoneHelp": "Se usa para las ventanas programadas de las alertas de sensores, incluidos los rangos nocturnos como de 22:00 a 06:00.",
        "fireEventsHelp": "Emite también el evento rubise_home_alarm_sensor_alert cuando se dispara una alerta de sensor. Es solo para automatizaciones y registros de Home Assistant; no dispara la alarma. Las reacciones de la alarma vinculadas a una regla se ejecutan tanto si esto está activado como si no."
      },
      "sourceDescriptions": {
        "managed": "Sensores de RUBISE gestionados por el sistema de alarma. Lo mejor para puertas, sensores de movimiento, sensores del RF Bridge y otros sensores de alarma configurados.",
        "zone": "Vigila todos los sensores gestionados asignados a las zonas seleccionadas. Los sensores que se añadan después a la zona se incluyen automáticamente.",
        "binary": "Sensores de seguridad o de presencia de Home Assistant, como los de humo, gas, fugas, puertas, movimiento, vibración u ocupación."
      },
      "selection": {
        "managedHelp": "Elige uno o más sensores gestionados por RUBISE que vigilar.",
        "zoneHelp": "Elige una o más zonas. La regla vigila los sensores asignados en ese momento a esas zonas.",
        "zonesHelp": "Elige una o más zonas. La regla vigila los sensores asignados en ese momento a esas zonas.",
        "binaryHelp": "Elige uno o más sensores binarios de Home Assistant que vigilar.",
        "missingSaved": "Sensores guardados que requieren atención",
        "missingSavedHelp": "Este sensor guardado ya no está en el catálogo de candidatos actual. Desmárcalo para quitar la referencia."
      },
      "scheduleDescriptions": {
        "always": "Esta regla puede notificar en cualquier momento.",
        "scheduled": "Esta regla solo notifica durante las franjas horarias seleccionadas.",
        "disabled": "La regla está guardada, pero no notificará hasta que se vuelva a activar."
      },
      "errors": {
        "invalid_source": "Elige qué debe vigilar esta regla.",
        "notification_target_required": "Elige un destino de notificación.",
        "unknown_notification_groups": "Uno de los grupos de notificación seleccionados ya no existe.",
        "unknown_notification_devices": "Uno de los dispositivos de notificación seleccionados ya no existe.",
        "invalid_severity": "Elige una gravedad válida.",
        "invalid_sensor_alert_severity": "Elige una gravedad por defecto válida.",
        "invalid_schedule_mode": "Elige un modo de programación válido.",
        "invalid_schedule_window": "Corrige el rango horario de la programación.",
        "scheduled_windows_required": "Añade una franja de programación o elige Siempre activa.",
        "invalid_schedule_time": "Usa horas de programación válidas en formato HH:MM.",
        "invalid_schedule_day": "Elige días de programación válidos.",
        "invalid_cooldown": "Introduce una pausa de 0 a 86400 segundos.",
        "zones_required": "Selecciona al menos una zona.",
        "sensors_required": "Selecciona al menos un sensor.",
        "entities_required": "Selecciona al menos un sensor binario de Home Assistant.",
        "only_binary_sensor_supported": "Aquí solo se pueden usar entidades binary_sensor de Home Assistant.",
        "unknown_managed_sensors": "Uno de los sensores gestionados seleccionados ya no existe.",
        "rule_not_found": "No se encontró esta regla de alertas de sensores.",
        "duplicate_rule_id": "Ya existe una regla de alertas de sensores con este ID.",
        "no_enabled_notification_targets": "Ningún destino de notificación seleccionado está activado y listo en este momento.",
        "notification_delivery_failed": "No se pudo entregar la prueba a ningún destino de notificación seleccionado.",
        "unknown_notification_users": "Una de las personas seleccionadas ya no existe."
      },
      "badges": {
        "info": "Info",
        "warning": "Advertencia",
        "critical": "Crítica",
        "emergency": "Emergencia"
      },
      "recent": {
        "clear": "Vaciar las alertas recientes",
        "clearConfirmTitle": "¿Vaciar las alertas recientes?",
        "clearConfirmBody": "¿Vaciar la lista de alertas recientes? Esto solo vacía la lista de alertas de sensores. No elimina el historial de la alarma ni las reglas de alerta.",
        "clearSuccess": "Alertas recientes vaciadas.",
        "retentionTitle": "Lista de alertas recientes",
        "retentionDescription": "Las alertas recientes son una lista ligera de los disparos de las alertas de sensores. Ayuda a comprobar qué regla se disparó hace poco.",
        "retentionDays": "Conservar las alertas recientes durante",
        "retentionDaysHelp": "Días que se conservan las entradas de la lista de alertas de sensores. Rango permitido: de 1 a 365.",
        "maxEntries": "Máximo de alertas recientes",
        "maxEntriesHelp": "Máximo de entradas de la lista de alertas de sensores que se conservan. Rango permitido: de 10 a 1000.",
        "notAlarmHistory": "Esta lista no es el historial de la alarma ni el registro de auditoría.",
        "invalidSettings": "Introduce valores de conservación de alertas recientes dentro del rango permitido.",
        "timeToday": "Hoy, {{time}}",
        "timeYesterday": "Ayer, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Reglas activadas",
          "user_disabled": "Desactivadas por el usuario",
          "needs_attention": "Requieren atención / reparación manual",
          "temporarily_suspended": "Suspendidas temporalmente"
        },
        "badges": {
          "needsAttention": "Requiere atención",
          "suspended": "Suspendida"
        },
        "openDevices": "Abrir Dispositivos",
        "unknownDevice": "destino quitado o desactivado",
        "blockedBy": "Bloqueada por la dependencia de un dispositivo de notificación: {{devices}}",
        "descriptions": {
          "enabled": "Estas reglas están pensadas para ejecutarse y no tienen ninguna dependencia de dispositivos quitados que las bloquee.",
          "user_disabled": "Estas reglas las desactivó un administrador y nunca se activan automáticamente.",
          "needs_attention": "La recuperación ya no es segura o posible. Revisa y guarda un destino de sustitución válido antes de activar la regla.",
          "temporarily_suspended": "Estas reglas están activadas, pero ahora no pueden enviar nada. Cada una indica qué está esperando."
        },
        "noPhone": "No se avisaría a nadie. Activa un teléfono en Dispositivos, o edita la regla y elige a quién avisar."
      },
      "alertSentCount": "Alerta de prueba aceptada por {{count}} destinos.",
      "alertSentCount_one": "Alerta de prueba aceptada por {{count}} destino.",
      "testPartial": "Alerta de prueba aceptada por {{accepted}} destinos; {{failed}} destinos fallaron.",
      "testOutcomeUnknown": "La solicitud de notificación agotó el tiempo de espera tras el envío y puede que aun así se haya entregado.",
      "testNotSent": "Prueba no enviada. Esta regla no puede enviar alertas ahora mismo. Comprueba que la regla y las alertas de sensores estén activadas.",
      "testWouldNotFireNow": "Prueba enviada. Una alerta real no saltaría ahora mismo por la programación o el filtro de modos de esta regla.",
      "cameraChannels": "Canales de detección de esta alerta",
      "deviceRules": {
        "help": "Reglas creadas por dispositivos gestionados, como un panel de alarma ESPHome. Edítalas aquí o en el dispositivo.",
        "status": "Estado",
        "empty": "Aún no hay reglas de dispositivos. Aquí aparecen las reglas de alerta que crean por sí mismos los dispositivos gestionados."
      },
      "reactions": {
        "runs": "Ejecuta: {{reactions}}"
      }
    },
    "devices": {
      "title": "Dispositivos",
      "mobileDevices": "Dispositivos móviles",
      "manualAddedDevices": "Dispositivos añadidos manualmente",
      "customEventTargets": "Destinos de eventos personalizados",
      "alarmInputs": "Entradas de alarma - Sensores binarios",
      "alarmInputsTab": "Entradas de alarma",
      "actionTargets": {
        "title": "Acciones de alarma",
        "description": "Conecta luces, interruptores, botones, scripts, escenas, sirenas y otras entidades controlables para que las recetas puedan reaccionar cuando cambie el estado de la alarma.",
        "sections": {
          "connected": "Dispositivos de acción conectados",
          "available": "Dispositivos de acción disponibles",
          "manual": "Dispositivo de acción manual"
        },
        "actions": {
          "addAsActionDevice": "Añadir como dispositivo de acción",
          "useInRecipes": "Usar en Recetas",
          "addManualActionDevice": "Añadir dispositivo de acción manual"
        }
      },
      "rfBridgeBinarySensors": "Sensores binarios del RF Bridge",
      "manualInput": "Entrada manual",
      "registeredTargets": "Destinos registrados",
      "discoveredOutputEntities": "Entidades de salida descubiertas",
      "eventEntities": "Entidades de eventos",
      "managedDevices": "Dispositivos gestionados",
      "notes": {
        "mobileDevices": "Los destinos de Android y iPhone se descubren a partir de los servicios notify de mobile_app de Home Assistant. Al abrir Dispositivos o Notificaciones se actualiza esta lista. La disponibilidad es solo informativa.",
        "manualNotify": "Añade servicios notify que no se descubran automáticamente. Usa el nombre del servicio como aparece en HA, por ejemplo notify.mobile_app_phone o mobile_app_phone.",
        "customEventTargets": "Los destinos de eventos personalizados se pueden seleccionar en cualquier lugar donde se pueda seleccionar un teléfono, pero el envío lanza un evento de Home Assistant en lugar de una notificación push.",
        "rfBridgeBinarySensors": "Estos sensores los gestiona el RF Bridge y se siguen automáticamente. Usa Vincular como entrada para añadir una vinculación de entidad con cambios de estado en tiempo real.",
        "manualInput": "Añade cualquier entidad de HA como entrada de alarma: útil para entidades no descubiertas automáticamente, sensores virtuales o integraciones personalizadas.",
        "registeredTargets": "Estos destinos están disponibles en Acciones de alarma y Programaciones. Añade destinos personalizados para entidades que no se descubran automáticamente.",
        "discoveredOutputs": "Luces, interruptores y otras entidades controlables descubiertos automáticamente.",
        "eventEntities": "Las entidades de eventos se disparan con acciones físicas, como pulsar un botón o tocar un timbre. Su estado es siempre una marca de tiempo; cualquier cambio de estado significa que ha ocurrido un evento. Añádelas como Origen de sensor más abajo para encauzar los eventos al flujo de la alarma."
      },
      "empty": {
        "noMobileDevices": "Aún no se ha descubierto ningún dispositivo de notificación de la app móvil.",
        "noManualDevices": "No se ha añadido ningún dispositivo de notificación manual.",
        "noCustomEventTargets": "No se ha añadido ningún destino de notificación de eventos personalizados.",
        "noBinarySensors": "No se han encontrado sensores binarios compatibles.",
        "noRegisteredTargets": "Aún no hay destinos registrados. Registra entidades más abajo o añade las tuyas.",
        "noOutputEntities": "No se han encontrado entidades de salida.",
        "noEventEntities": "No se han encontrado entidades de eventos mediante el descubrimiento.",
        "noConnectedEventSources": "Aún no hay orígenes de eventos conectados. Añade uno de la lista de abajo."
      },
      "actions": {
        "bindAsInput": "Vincular como entrada",
        "scanning": "Buscando...",
        "refreshMobileDevices": "Descubrir destinos de notificación",
        "manualNotifyDevice": "Dispositivo notify manual",
        "customEventTarget": "Destino de evento personalizado",
        "addAlarmInput": "Añadir entrada de alarma",
        "customTarget": "Destino personalizado",
        "customEvent": "Evento personalizado",
        "registerAsTarget": "Registrar como destino",
        "addAsSensorSource": "Añadir como origen de sensor",
        "addCustomEventEntity": "Añadir entidad de evento personalizado"
      },
      "labels": {
        "customEvent": "Evento personalizado",
        "registered": "Registrado",
        "sensorSourceActive": "Origen de sensor activo"
      },
      "tabs": {
        "alarmSensors": "Sensores de alarma",
        "alarmActions": "Acciones de alarma",
        "eventSources": "Orígenes de eventos",
        "notificationDevices": "Dispositivos de notificación",
        "lifecycle": "Ciclo de vida"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Sensores binarios del RF Bridge"
      },
      "intro": {
        "title": "Conectar dispositivos",
        "body": "Conecta entidades de Home Assistant a RUBISE Home Alarm. Dispositivos te ayuda a descubrir y añadir entidades; la gestión a largo plazo se hace en Sensores, Recetas y Notificaciones."
      },
      "alarmSensors": {
        "title": "Sensores de alarma",
        "description": "Conecta sensores binarios de Home Assistant, como los de puertas, ventanas, movimiento, humo y fugas, para que puedan disparar la alarma.",
        "recommendedDescription": "Los sensores binarios externos de Home Assistant recomendados suelen ser los mejores candidatos para añadir como sensores de alarma.",
        "rubiseEntitiesDescription": "Estos sensores binarios los crea RUBISE Home Alarm para tener visibilidad en Home Assistant. Normalmente ya están conectados a través de su sistema de origen y no hace falta volver a añadirlos como sensores de alarma.",
        "sourceManagedDescription": "Estas entidades proceden de orígenes MQTT o del RF Bridge que RUBISE Home Alarm ya puede gestionar desde las pestañas Sensores, Gestor MQTT o RF Bridge. Aquí se ocultan por defecto para evitar vinculaciones duplicadas.",
        "otherDescription": "Es posible que otros sensores binarios sigan siendo utilizables, pero su clase de dispositivo no es de los tipos habituales de sensores de alarma. Comprueba el estado de la entidad antes de añadirla.",
        "manualDescription": "Añade cualquier binary_sensor de Home Assistant como entrada de alarma si no se descubrió automáticamente. Usa el ID de la entidad exactamente como aparece en Home Assistant.",
        "sections": {
          "connected": "Sensores de alarma conectados",
          "recommended": "Sensores de Home Assistant recomendados",
          "rubiseEntities": "Entidades de RUBISE Home Alarm",
          "sourceManaged": "Sensores binarios gestionados por su origen",
          "mqttBinary": "Sensores binarios MQTT",
          "rfBridgeBinary": "Sensores binarios del RF Bridge",
          "other": "Otros sensores binarios",
          "manual": "Sensor de alarma manual"
        },
        "empty": {
          "noConnected": "Aún no hay sensores de alarma de Home Assistant conectados.",
          "noRecommended": "No se han encontrado sensores binarios externos recomendados.",
          "noOther": "No se han encontrado otros sensores binarios."
        },
        "actions": {
          "addAsAlarmSensor": "Añadir como sensor de alarma",
          "manageInSensors": "Gestionar en Sensores",
          "viewInSensors": "Ver en Sensores",
          "alreadyRepresented": "Ya representado",
          "addManualAlarmSensor": "Añadir sensor de alarma manual",
          "manageInMqttManager": "Gestionar en el gestor MQTT",
          "manageInRfBridge": "Gestionar en RF Bridge"
        },
        "typesHelp": "¿Qué significan estos tipos?"
      },
      "eventSources": {
        "title": "Orígenes de eventos",
        "description": "Conecta entidades de eventos de Home Assistant, como botones, timbres, mandos o acciones puntuales, para que sus eventos se conviertan en actividad de sensores de alarma.",
        "help": "Los orígenes de eventos no se comportan como los sensores normales de abierto/cerrado. Se disparan cuando ocurre un evento y luego vuelven a esperar al siguiente.",
        "sections": {
          "connected": "Orígenes de eventos conectados",
          "available": "Orígenes de eventos disponibles",
          "manual": "Origen de eventos manual"
        },
        "actions": {
          "addEventSource": "Añadir origen de eventos",
          "manageNormalization": "Gestionar la normalización",
          "addManualEventSource": "Añadir origen de eventos manual"
        },
        "lastLabel": "último",
        "typesLabel": "tipos"
      },
      "notificationDevices": {
        "title": "Dispositivos de notificación",
        "description": "Gestiona los destinos de app Companion, push del navegador HTML5, entidades notify, servicios heredados y salidas de eventos.",
        "help": "Descubre los destinos de notificación desde Home Assistant y luego revísalos y actívalos en RUBISE. Los servicios manuales y las salidas de eventos siguen disponibles para las integraciones que no se pueden descubrir.",
        "sections": {
          "mobile": "Destinos de notificación descubiertos",
          "manual": "Servicios de notificación manuales",
          "customEvents": "Destinos de notificación de eventos personalizados"
        },
        "actions": {
          "configureInNotifications": "Configurar en Notificaciones",
          "addManualNotifyService": "Añadir servicio notify manual",
          "addCustomEventTarget": "Añadir destino de evento personalizado",
          "removeFromRubise": "Quitar de RUBISE",
          "restore": "Restaurar",
          "deletePermanently": "Eliminar definitivamente",
          "completeSetup": "Completar la configuración",
          "manage": "Gestionar",
          "editEventTarget": "Editar el evento"
        },
        "lifecycle": {
          "removedTitle": "Dispositivos quitados",
          "removedDescription": "Los destinos excluidos se conservan para que el descubrimiento no pueda volver a añadirlos. Están desactivados y separados de todas las rutas de RUBISE.",
          "empty": "No hay dispositivos de notificación quitados.",
          "removedAt": "Quitado: {{time}}",
          "stableId": "ID estable: {{id}}",
          "notAvailable": "No disponible",
          "feedback": {
            "removed": "El dispositivo se quitó de RUBISE y se separaron {{count}} referencias activas. Las rutas seguras se guardaron para la recuperación.",
            "removed_one": "El dispositivo se quitó de RUBISE y se separó {{count}} referencia activa. Las rutas seguras se guardaron para la recuperación.",
            "restored": "Dispositivo restaurado y desactivado. Se recuperaron {{restored}} rutas seguras; {{conflicts}} conflictos y {{manual}} dependencias manuales aún requieren revisión.",
            "purged": "La configuración del dispositivo se eliminó de forma permanente. El historial de envíos sigue disponible. Las reglas suspendidas que dependían de él ahora requieren reparación manual.",
            "restoredStillOff": "El dispositivo está restaurado pero sigue apagado, así que todavía no recibe nada. Actívalo cuando estés listo.",
            "turnOn": "Activar"
          },
          "dialog": {
            "title": "¿Quitar el dispositivo de notificación de RUBISE?",
            "detach": "El destino se desactivará y se separará de todas las rutas de notificación de RUBISE.",
            "discovery": "El descubrimiento recordará la exclusión y no volverá a añadir ni activar este destino.",
            "homeAssistant": "La entidad, el dispositivo, el servicio o el registro de navegador HTML5 de Home Assistant en que se basa no se eliminarán.",
            "restore": "Podrás restaurarlo más adelante, pero volverá desactivado y sin rutas."
          },
          "purgeDialog": {
            "title": "¿Eliminar definitivamente este dispositivo quitado?",
            "warning": "Esto elimina de forma permanente la configuración del dispositivo en RUBISE, las preferencias guardadas y las sustituciones de plantillas de mensaje propias del dispositivo. No se puede restaurar.",
            "history": "Se conserva el historial de envíos de notificaciones existente.",
            "homeAssistant": "No se elimina la entidad, el dispositivo, el servicio ni el registro de navegador HTML5 de Home Assistant en que se basa.",
            "suppression": "Para los destinos descubiertos por Home Assistant, RUBISE conserva solo una marca de supresión oculta para que el descubrimiento no pueda recrear el dispositivo."
          },
          "preview": {
            "automatic": "Cambios de ruta seguros para las dependencias",
            "manual": "Reaprobación manual o estado revocado de forma permanente",
            "routeCount": "Se pueden separar o restaurar automáticamente {{count}} vinculaciones de ruta seguras.",
            "routeCount_one": "Se puede separar o restaurar automáticamente {{count}} vinculación de ruta segura.",
            "sensorAlerts": "{{count}} reglas de alertas de sensores pueden suspenderse o reanudarse según los destinos activados utilizables.",
            "sensorAlerts_one": "{{count}} regla de alertas de sensores puede suspenderse o reanudarse según los destinos activados utilizables.",
            "conflicts": "{{count}} rutas no se pueden restaurar automáticamente porque su propietario se editó o se eliminó.",
            "conflicts_one": "{{count}} ruta no se puede restaurar automáticamente porque su propietario se editó o se eliminó."
          },
          "restoreDialog": {
            "title": "¿Restaurar este dispositivo de notificación en RUBISE?",
            "manual": "La autoridad de confianza sin PIN, la autoridad de armado rápido y las acciones en ejecución revocadas nunca se restauran automáticamente.",
            "disabled": "El dispositivo vuelve desactivado. Se pueden recuperar las rutas, pero el envío no se reanudará hasta que un administrador active el dispositivo."
          }
        },
        "html5": {
          "status": {
            "available": "Disponible",
            "entityMissing": "Falta la entidad",
            "disabled": "Desactivado",
            "unknown": "Estado desconocido",
            "subscriptionExpired": "Suscripción caducada",
            "registrationRemoved": "Registro quitado",
            "replacementAvailable": "Sustitución disponible",
            "temporarilyUnavailable": "Temporalmente no disponible",
            "pendingReload": "Recarga en curso"
          },
          "actions": {
            "sendTest": "Enviar la prueba",
            "repair": "Reparar",
            "recheck": "Comprobar de nuevo",
            "addTarget": "Añadir destino",
            "reload": "Recargar la integración",
            "registrationReady": "He registrado este navegador",
            "useReplacement": "Usar la sustitución"
          },
          "repair": {
            "stepsTitle": "Pasos de recuperación",
            "manualPath": "Ruta manual: {{path}}.",
            "chooseReplacement": "Elige una sustitución",
            "title": "Reparar el destino de push del navegador",
            "endpoint": "Endpoint HTML5 recién descubierto",
            "stepRegister": "Permite las notificaciones y vuelve a registrar el push HTML5 del navegador.",
            "stepOpen": "Abre Home Assistant en el navegador que debe recibir las notificaciones.",
            "stepRecheck": "Vuelve aquí y selecciona Comprobar de nuevo. Si aparece un endpoint nuevo, sustituye abajo el endpoint guardado.",
            "preserveReferences": "La sustitución cambia solo el endpoint de Home Assistant. Se conservan el ID estable del destino de RUBISE y todas las referencias existentes."
          },
          "candidates": {
            "available": "Disponible para añadir",
            "title": "Registros de navegador nuevos",
            "description": "Estos endpoints HTML5 son visibles en Home Assistant pero no están configurados en RUBISE. Revisa el nombre del navegador antes de añadir uno; RUBISE nunca adivina la propiedad por el nombre."
          },
          "lastFailure": "Último fallo de envío: {{time}}",
          "feedback": {
            "rechecked": "Estado de ejecución comprobado de nuevo.",
            "reloaded": "Se recargaron las notificaciones push HTML5 y se volvió a comprobar el estado de ejecución.",
            "reloadUnavailable": "La recarga automática no estaba disponible. Abre {{path}}, recárgalo y vuelve a comprobar.",
            "testAccepted": "Home Assistant aceptó la solicitud de prueba. Esto no demuestra que el navegador la haya mostrado.",
            "testConfirmed": "El navegador confirmó la recepción de la notificación de prueba.",
            "testUnconfirmed": "El proveedor de push de Home Assistant aceptó la prueba, pero RUBISE no recibió la confirmación del navegador en 3 segundos. Revisa los permisos de notificaciones del navegador y del sistema operativo, los datos del sitio y el service worker, y el manejo de HTTPS y WebSocket del proxy inverso.",
            "registrationReady": "Registro del navegador anotado. Recarga las notificaciones push HTML5 y vuelve a comprobar si aparece el endpoint nuevo.",
            "replaced": "Sustitución guardada. Los grupos, reglas y plantillas existentes siguen haciendo referencia al mismo destino de RUBISE."
          },
          "reason": {
            "available": "Home Assistant expone ahora mismo este destino de push del navegador.",
            "entityMissing": "La entidad de notificación de Home Assistant guardada no está cargada ahora mismo.",
            "registrationRemoved": "El registro anterior del navegador ya no está presente en Home Assistant.",
            "disabled": "Esta entidad de notificación está desactivada en el registro de entidades de Home Assistant.",
            "unknown": "RUBISE no pudo determinar el estado de ejecución actual de este destino.",
            "pendingReload": "RUBISE pidió a Home Assistant que recargue las notificaciones push HTML5 y está esperando la reconciliación.",
            "temporarilyUnavailable": "El destino guardado no está disponible temporalmente. Su configuración y sus referencias se conservan.",
            "replacementAvailable": "Hay un registro de navegador nuevo sin configurar. Revísalo antes de sustituir el endpoint guardado.",
            "subscriptionExpired": "La suscripción del navegador rechazó un envío por caducada. Vuelve a registrar el push del navegador y sustituye este destino por el nuevo endpoint."
          },
          "manualPath": "Configuración > Dispositivos y servicios > Notificaciones push HTML5"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personal",
            "notification_only": "Solo notificaciones",
            "shared_alarm_interface": "Panel de alarma"
          },
          "configured": "configuradas",
          "notConfigured": "sin configurar",
          "summary": "{{profile}} · acciones seguras: {{status}}",
          "configure": "Configurar en el Gestor de credenciales"
        },
        "setup": {
          "assignedUser": "Usuario de RUBISE asignado",
          "usageProfile": "Perfil de uso del dispositivo",
          "pinFallback": "Permitir el PIN de RUBISE como alternativa",
          "testSeverity": "Gravedad de la prueba",
          "sendTest": "Enviar la prueba",
          "browserPush": "Push del navegador",
          "unassigned": "Sin asignar",
          "total": "Destinos en total",
          "delivery": "Recibir alertas de RUBISE en este dispositivo",
          "companionDevices": "Dispositivos de la app Companion",
          "testTitle": "Probar el destino de notificación",
          "otherServices": "Otros servicios de notificación",
          "companionSecurity": "Seguridad del dispositivo Companion personal",
          "secureApproval": "Permitir la aprobación segura del dispositivo",
          "title": "Configurar el destino de notificación",
          "noBrowserPush": "No hay destinos de push del navegador configurados.",
          "deliveryHelp": "Si está activado, RUBISE envía mensajes de la alarma y del sistema a este dispositivo. Al desactivarlo se pausan las alertas sin borrar su configuración.",
          "securityHelp": "La aprobación de acciones protegidas es sensible para la seguridad y se guarda de inmediato mediante el Gestor de credenciales, con comprobaciones de administrador y del Bloqueo de configuración.",
          "effectiveMode": "Modo efectivo",
          "addTarget": "Añadir destino",
          "transport": "Transporte",
          "useDeviceDefault": "Usar el valor por defecto del dispositivo",
          "readiness": "Preparación de la configuración",
          "overrideApplied": "Forzado del volumen aplicado",
          "receipt": "Estado del acuse de recibo",
          "testConfirmed": "El destino confirmó la recepción de la notificación de prueba.",
          "testAccepted": "Home Assistant aceptó la prueba. Comprueba el destino para confirmar que se mostró.",
          "testKind": "Tipo de prueba",
          "testActionable": "Botones de acción",
          "testPlain": "Notificación simple",
          "testPlainHelp": "Prueba el envío básico sin botones de acción.",
          "testActionableHelp": "Envía un botón inofensivo Abrir RUBISE. No arma, desarma, reconoce ni cierra nada.",
          "testUnconfirmed": "Home Assistant completó la solicitud de envío, pero RUBISE no recibió la confirmación del dispositivo. Revisa el registro de notificaciones de la app Companion, los permisos y el diagnóstico de push.",
          "essentials": "Lo esencial",
          "appRegistration": "Registro de la app",
          "appRegistrationHelp": "Elige el registro pendiente de RUBISE App que se muestra en el teléfono que estás configurando.",
          "selectAppRegistration": "Elige un registro de la app",
          "appRegistrationRequired": "Elige el registro pendiente de RUBISE App para este destino de notificación.",
          "saveAndVerify": "Guardar y verificar",
          "appTitle": "Configurar RUBISE App",
          "savingAndVerifying": "Guardando y verificando…",
          "advancedSecurity": "Política de acciones protegidas",
          "readinessNotChecked": "Guarda y verifica para comprobar este dispositivo.",
          "saveFailed": "No se pudo guardar la configuración de la app Companion.",
          "verifiedReady": "Se guardó la configuración y este dispositivo está listo.",
          "advanced": "Ajustes avanzados de notificaciones y seguridad",
          "verifiedAttention": "Se guardó la configuración, pero una o más comprobaciones de preparación requieren atención.",
          "userRequired": "Elige un usuario de RUBISE asignado para los perfiles Personal o Interfaz de alarma compartida.",
          "deliveryReadinessHelp": "La verificación comprueba el envío y los requisitos del perfil de uso seleccionado.",
          "readinessHelp": "Todas las comprobaciones deben superarse antes de que este dispositivo personal pueda aprobar con seguridad acciones protegidas de la alarma.",
          "savedVerificationFailed": "Se guardó la configuración, pero no se pudo comprobar la preparación. Revisa la conexión y vuelve a intentar la verificación.",
          "partialSave": "Se guardó la seguridad Companion, pero no los ajustes de notificación. Se actualizó el estado de seguridad guardado; revisa el error y vuelve a guardar.",
          "reviewStep": "Revisión",
          "previous": "Atrás",
          "next": "Siguiente",
          "identityStep": "Identidad",
          "alertsStep": "Alertas y seguridad",
          "progressLabel": "Progreso de la configuración del dispositivo",
          "staleConflict": "Esta configuración cambió en otro lugar mientras la editabas. Tu borrador se conserva. Revisa estos campos antes de volver a guardar: {{fields}}"
        },
        "status": {
          "ready": "Listo",
          "setupRequired": "Configuración necesaria",
          "needsAttention": "Requiere atención"
        },
        "summary": {
          "user": "Usuario: {{user}}",
          "profile": "Perfil: {{profile}}",
          "delivery": "Envío: {{status}}",
          "secureActions": "Acciones seguras: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registros de la app",
          "description": "Gestiona las instalaciones de RUBISE App que se han conectado a esta instancia de Home Assistant. La autoridad del registro es independiente del envío al destino de notificación.",
          "status": {
            "pending": "En espera de configuración",
            "active": "Activo",
            "signed_out": "Sesión cerrada",
            "disabled": "Desactivado",
            "revoked": "Revocado"
          },
          "select": "Seleccionar {{name}}",
          "reportedName": "Nombre del dispositivo informado: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Visto por última vez: {{time}}",
          "stableId": "ID de registro: {{id}}",
          "assignedUser": "Usuario asignado: {{user}}",
          "linkedTarget": "Destino de notificación: {{target}}",
          "notLinked": "Sin vincular",
          "revokedAt": "Revocado: {{time}}",
          "manageTarget": "Gestionar el destino",
          "rename": "Renombrar",
          "enable": "Reactivar",
          "disable": "Desactivar",
          "revoke": "Revocar",
          "selected": "{{count}} registros pendientes seleccionados",
          "selected_one": "{{count}} registro pendiente seleccionado",
          "revokeSelected": "Revocar los seleccionados",
          "empty": "Todavía no se ha conectado ningún registro de RUBISE App.",
          "revokedTitle": "Avanzado · Historial de registros",
          "revokedDescription": "Los registros revocados se ocultan de la lista principal de dispositivos y se purgan automáticamente tras el periodo de conservación configurado.",
          "noRevoked": "No se ha revocado ningún registro.",
          "feedback": {
            "set_alias": "Nombre del registro guardado.",
            "disable": "{{count}} registros desactivados.",
            "disable_one": "{{count}} registro desactivado.",
            "enable": "{{count}} registros reactivados.",
            "enable_one": "{{count}} registro reactivado.",
            "revoke": "{{count}} registros revocados y desvinculados de RUBISE.",
            "revoke_one": "{{count}} registro revocado y desvinculado de RUBISE.",
            "reject_takeover": "Solicitud de cambio de cuenta rechazada.",
            "approve_takeover": "Cambio de cuenta aprobado. El dispositivo debe completar la configuración de nuevo.",
            "deny_role_request": "Solicitud de rol denegada. El rol aprobado existente no cambia.",
            "approve_targetless_panel": "Panel de alarma aprobado. El envío de notificaciones sigue sin vincular.",
            "sos_button_on": "Botón SOS activado para este teléfono.",
            "sos_button_off": "Botón SOS desactivado para este teléfono."
          },
          "manageFailed": "No se pudo guardar el cambio del registro de la app.",
          "noTarget": "RUBISE aún no pudo crear un destino de configuración para este registro de la app. Mantén la app conectada y vuelve a probar Completar la configuración.",
          "renameTitle": "Renombrar el registro de la app",
          "selectTargetTitle": "Elegir el destino de notificación",
          "revokeTitle": "¿Revocar {{count}} registros de la app?",
          "revokeTitle_one": "¿Revocar {{count}} registro de la app?",
          "alias": "Alias del administrador",
          "aliasHelp": "Este nombre solo se guarda en RUBISE y no se sobrescribe cuando la app se vuelve a conectar. Déjalo vacío para usar el nombre del dispositivo informado.",
          "selectTargetHelp": "Elige el destino de notificación de Home Assistant para {{name}}.",
          "notificationTarget": "Destino de notificación",
          "revokeWarning": "La revocación es definitiva. Se quitarán el acceso a RUBISE, las claves registradas, las asignaciones y las aprobaciones seguras pendientes de los registros seleccionados.",
          "haRegistrationRemains": "RUBISE también quita de Home Assistant el dispositivo de este teléfono y sus sensores. Los dispositivos Companion de Home Assistant no se ven afectados.",
          "confirmRevoke": "Revocar el registro",
          "ready": "Listo",
          "setupRequired": "Configuración necesaria",
          "offline": "Sin conexión",
          "needsAttention": "Requiere atención",
          "advancedDiagnostics": "Diagnóstico avanzado",
          "saveRetention": "Guardar los ajustes de conservación",
          "haCleanup": "Limpiar los dispositivos de la app en Home Assistant",
          "haCleanupHelp": "Quita los dispositivos y sensores que dejaron en Home Assistant los inicios de sesión antiguos o sustituidos de la app RUBISE. Los dispositivos Companion de Home Assistant nunca se tocan.",
          "haCleanupConfirm": "¿Quitar de Home Assistant {count} dispositivos obsoletos de la app RUBISE? {names}",
          "haCleanupNone": "No hay dispositivos obsoletos de la app RUBISE en Home Assistant.",
          "haCleanupDone": "Se quitaron de Home Assistant {count} dispositivos obsoletos de la app RUBISE.",
          "signedOut": "Sesión cerrada",
          "revocationReason": "Motivo: {{reason}}",
          "rejectTakeover": "Rechazar la solicitud",
          "historyPage": "Página {{page}} de {{pages}}",
          "notificationReady": "Alertas de RUBISE listas",
          "registrationHistory": "Historial de registros",
          "notificationPaused": "Alertas de RUBISE en pausa",
          "approveTakeover": "Aprobar el cambio de cuenta",
          "rejectTakeoverTitle": "¿Rechazar este cambio de cuenta?",
          "lastTrustedActivity": "Última actividad de confianza: {{time}}",
          "approveTakeoverTitle": "¿Aprobar este cambio de cuenta?",
          "revokedRetention": "Conservación de registros revocados (días)",
          "inactiveExpiry": "Caducidad de registros inactivos (días)",
          "rejectTakeoverWarning": "La cuenta solicitante no recibirá ninguna autoridad. El registro y la asignación actuales no cambian.",
          "retentionConfirm": "{{count}} registros ya han superado los {{days}} días de inactividad y se revocarán de inmediato. ¿Aplicar esta caducidad más corta?",
          "retentionConfirm_one": "{{count}} registro ya ha superado los {{days}} días de inactividad y se revocará de inmediato. ¿Aplicar esta caducidad más corta?",
          "retentionHelp": "Los dispositivos pendientes, activos y con la sesión cerrada se revocan tras 1–365 días de inactividad. Los dispositivos desactivados quedan exentos. Los detalles de los revocados se conservan de 7 a 365 días.",
          "approveTakeoverWarning": "Se quitarán la asignación anterior y todas las claves operativas del dispositivo. La nueva cuenta de Home Assistant debe completar la configuración antes de recibir cualquier autoridad en RUBISE.",
          "orphanedTransport": "No se pudo eliminar automáticamente el transporte de mobile-app de Home Assistant sustituido. No tiene autoridad en RUBISE; quita la entrada antigua del dispositivo de Home Assistant durante el mantenimiento.",
          "takeoverPending": "Este dispositivo verificó el {{time}} una reconexión desde otro usuario de Home Assistant. No se ha transferido ninguna autoridad. Revisa la cuenta y revoca este registro si el cambio es esperado.",
          "denyRoleRequest": "Denegar la solicitud de rol",
          "effectiveRole": "Rol aprobado: {{role}}",
          "approveWithoutNotifications": "Aprobar sin notificaciones",
          "roleRequestPending": "Rol solicitado: {{role}}. Los controles de la alarma están en pausa hasta que se resuelva esta solicitud en la configuración del dispositivo.",
          "denyRoleConfirm": "¿Denegar la solicitud de {{role}}? Se conservarán el rol aprobado actual y el registro del dispositivo.",
          "disabled": "Desactivado",
          "manageRegistration": "Gestionar el registro",
          "sosButton": {
            "title": "Botón SOS",
            "confirm": "Este teléfono mostrará un botón SOS. Si se mantiene pulsado, se genera una emergencia. No hace falta PIN.",
            "limit": "Solo teléfonos personales en esta versión.",
            "hiddenUntilOn": "Hasta que SOS esté activado, el botón permanece oculto."
          },
          "notifyNameConflict": "Este registro de RUBISE y otra app del mismo teléfono, normalmente la app Companion de Home Assistant, comparten el nombre notify de Home Assistant {{service}}. Las automatizaciones que lo usen podrían llegar a la app equivocada. Revoca este registro si la app RUBISE ya no está instalada, o abre la app RUBISE para que se registre con su propio nombre.",
          "replacedTargetOff": "Este teléfono había asumido las notificaciones de {{name}}, que sigue sin recibir ninguna alerta.",
          "bringBackReplaced": "Recuperar {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "El dispositivo está activo",
            "help": "Restaura este dispositivo si se quitó de RUBISE."
          },
          "target_available": {
            "label": "Home Assistant puede llegar a la app",
            "help": "Abre la app y comprueba su registro de notificaciones de Home Assistant y sus permisos."
          },
          "user_assigned": {
            "label": "Hay un usuario de RUBISE asignado",
            "help": "Elige la persona propietaria o usuaria de este dispositivo."
          },
          "personal_profile": {
            "label": "El perfil Personal está seleccionado",
            "help": "La aprobación segura del dispositivo requiere el perfil Personal."
          },
          "target_enabled": {
            "label": "Las alertas de RUBISE están activadas",
            "help": "Activa Recibir alertas de RUBISE en este dispositivo y vuelve a guardar."
          },
          "secure_action_enabled": {
            "label": "La aprobación segura del dispositivo está activada",
            "help": "Activa la aprobación segura del dispositivo para las acciones protegidas de la alarma."
          },
          "capability_supported": {
            "label": "Las acciones autenticadas son compatibles",
            "help": "Actualiza o vuelve a registrar la app RUBISE para que Home Assistant informe de la compatibilidad con acciones autenticadas."
          },
          "restore_reconciled": {
            "label": "El estado de seguridad restaurado está reconciliado",
            "help": "Revisa y guarda la asignación del dispositivo tras restaurar una copia de seguridad."
          },
          "user_access": {
            "label": "El usuario asignado tiene acceso ahora mismo",
            "help": "Revisa la programación de acceso y los permisos del usuario."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Puerta / cancela",
          "description": "Informa de si una puerta, una cancela o un sensor de contacto similar está abierto o cerrado. Normalmente dispara la alarma cuando se abre."
        },
        "window": {
          "label": "Ventana",
          "description": "Informa de si un sensor de contacto de ventana está abierto o cerrado. Normalmente dispara la alarma cuando se abre."
        },
        "opening": {
          "label": "Abertura",
          "description": "Informa de si una puerta, ventana, trampilla u otra abertura similar está abierta o cerrada."
        },
        "motion": {
          "label": "Movimiento",
          "description": "Informa de movimiento. Normalmente dispara la alarma cuando el movimiento se activa."
        },
        "occupancy": {
          "label": "Ocupación",
          "description": "Informa de presencia u ocupación. Normalmente dispara la alarma cuando la presencia se activa."
        },
        "vibration": {
          "label": "Vibración",
          "description": "Informa de sacudidas, manipulación, impactos o movimiento en un objeto protegido."
        },
        "smoke": {
          "label": "Humo",
          "description": "Informa de la detección de humo. Se usa normalmente para alertas de seguridad y notificaciones urgentes."
        },
        "moisture": {
          "label": "Humedad / fuga de agua",
          "description": "Informa de la detección de agua o humedad. Se usa normalmente para alertas de seguridad o reacciones de automatización."
        },
        "gas": {
          "label": "Gas",
          "description": "Informa de la detección de gas peligroso. Se usa normalmente para alertas de seguridad y notificaciones urgentes."
        },
        "carbonMonoxide": {
          "label": "Monóxido de carbono",
          "description": "Informa de la detección de monóxido de carbono. Se usa normalmente para alertas de seguridad y notificaciones urgentes."
        },
        "tamper": {
          "label": "Sabotaje",
          "description": "Informa de que un sensor o dispositivo puede haberse abierto, movido o manipulado."
        },
        "battery": {
          "label": "Batería",
          "description": "Informa de batería baja. Suele ser útil para notificaciones de mantenimiento, no como disparador de alarma por intrusión."
        },
        "unknown": {
          "label": "Desconocido",
          "description": "La entidad no expone una clase de dispositivo reconocida. Aun así puedes añadirla manualmente, pero verifica qué estado debe contar como activo."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Luz",
          "description": "Se puede encender y apagar, y puede admitir brillo, color o efectos."
        },
        "switch": {
          "label": "Interruptor",
          "description": "Dispositivo sencillo de encendido y apagado, como el relé de una sirena, un enchufe o un interruptor de corriente."
        },
        "button": {
          "label": "Botón",
          "description": "Acción momentánea, como reiniciar, pulsar, probar o disparar. Los botones no se quedan encendidos ni apagados."
        },
        "script": {
          "label": "Script",
          "description": "Ejecuta un script de Home Assistant. Útil para reacciones de alarma complejas."
        },
        "scene": {
          "label": "Escena",
          "description": "Activa una escena guardada de Home Assistant."
        },
        "siren": {
          "label": "Sirena",
          "description": "Controla una entidad de sirena si está disponible. Útil para reacciones que dispara la alarma."
        },
        "select": {
          "label": "Selector",
          "description": "Entidad controlable avanzada con opciones seleccionables. Úsala solo si entiendes el comportamiento del dispositivo."
        },
        "number": {
          "label": "Número",
          "description": "Entidad controlable avanzada con valores numéricos. Úsala solo si entiendes el comportamiento del dispositivo."
        }
      },
      "badges": {
        "connected": "Conectado",
        "available": "Disponible",
        "unavailable": "No disponible",
        "unknown": "Desconocido",
        "rubiseEntity": "Entidad de RUBISE",
        "sourceManaged": "Gestionado por su origen",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge integrado",
        "externalRfBridge": "RF Bridge externo",
        "autoDiscovered": "Auto"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Sensores binarios que expone el RF Bridge integrado. Solo se muestran cuando está activada la exposición de sensores binarios del RF Bridge."
      },
      "sourceManaged": {
        "title": "Sensores binarios gestionados por su origen",
        "description": "Estas entidades las generan o gestionan orígenes de RUBISE Home Alarm como MQTT o el RF Bridge. Aquí se ocultan por defecto para evitar vinculaciones duplicadas.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge externo",
          "haEntity": "Entidad HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Desconocido"
        },
        "actions": {
          "manageMqtt": "Gestionar en el gestor MQTT",
          "manageRfBridge": "Gestionar en RF Bridge",
          "manageSensors": "Gestionar en Sensores",
          "internalSource": "Origen interno",
          "unknownSource": "Origen desconocido"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "¿Eliminar definitivamente esta entidad quitada de RUBISE?",
        "homeAssistantUnchanged": "No se elimina la entidad ni el dispositivo de Home Assistant en que se basa.",
        "purgedFeedback": "La entidad quitada se eliminó definitivamente del almacenamiento de RUBISE. Puede descubrirse de nuevo si sigue existiendo en Home Assistant.",
        "excludeWarning": "¿Quitar esta entidad de RUBISE? Se separarán sus vínculos activos con RUBISE y seguirá disponible en Dispositivos quitados para poder restaurarla.",
        "purgeWarning": "Esto elimina la exclusión guardada y no se puede deshacer. Si la entidad sigue existiendo en Home Assistant, el descubrimiento puede volver a ofrecerla como candidata nueva.",
        "excludedFeedback": "La entidad se quitó de RUBISE. Se separaron {{count}} vínculos activos.",
        "excludedFeedback_one": "La entidad se quitó de RUBISE. Se separó {{count}} vínculo activo.",
        "restoredFeedback": "La entidad se devolvió al descubrimiento. Revísala y vuelve a activarla antes de que pueda disparar rutas de alarma."
      },
      "lifecycle": {
        "sosUse": "Fuentes de activación de SOS que usan este sensor: {{count}}. No pueden iniciar un SOS mientras esté eliminado, y purgarlo las borra.",
        "recoveryUnavailable": "Faltan los ajustes guardados de este elemento, por lo que no se puede restaurar. Elige «{{purge}}», después «{{forget}}» en «{{suppressed}}» y añádelo de nuevo.",
        "views": {
          "active": "Activos",
          "suppressed": "Suprimidos",
          "needs_attention": "Requieren atención",
          "excluded": "Excluidos"
        },
        "types": {
          "action_target": "Acción de alarma",
          "notification_target": "Destino de notificación",
          "alarm_sensor": "Sensor de alarma",
          "event_source": "Origen de eventos",
          "credential_reader": "Lector de credenciales"
        },
        "actions": {
          "enable": "Activar",
          "disable": "Desactivar",
          "restore": "Restaurar",
          "forget": "Olvidar",
          "exclude": "Excluir",
          "purge": "Purgar"
        },
        "selectResource": "Seleccionar {{name}}",
        "selected": "{{count}} seleccionados",
        "selected_one": "{{count}} seleccionado",
        "viewsLabel": "Vistas del ciclo de vida",
        "title": "Centro de ciclo de vida",
        "previewTitle": "Revisar los cambios del ciclo de vida",
        "empty": "Ningún recurso coincide con esta vista del ciclo de vida.",
        "confirm": {
          "enable": "Se reanuda el uso en ejecución. Las dependencias sin cambios solo se reanudan cuando todos los recursos necesarios están activos y activados.",
          "disable": "Se pausa el uso en ejecución, pero las dependencias guardadas siguen asociadas.",
          "forget": "El registro de supresión se elimina de forma permanente. El descubrimiento puede volver a ofrecer este recurso.",
          "restore": "El recurso se restaura desactivado. Las reglas que dependen de él siguen suspendidas hasta que pulses Activar. Las relaciones seguras sin cambios se restauran ahora; la autoridad de seguridad sigue requiriendo aprobación manual.",
          "purge": "La configuración y los datos de recuperación se eliminan de forma permanente. Queda un registro mínimo para que el descubrimiento no pueda volver a crear el recurso.",
          "exclude": "El recurso se desactivará, se separará del uso en vivo y se suprimirá del descubrimiento. Las relaciones seguras se conservan para una restauración con comprobación de conflictos."
        },
        "previewDescription": "Revisa la acción {{action}} para {{count}} recursos. Todo el lote se aplica o no se guarda ningún cambio.",
        "previewDescription_one": "Revisa la acción {{action}} para {{count}} recurso. Todo el lote se aplica o no se guarda ningún cambio.",
        "description": "Gestiona en un solo lugar los recursos generales de RUBISE. Los recursos del gestor de ESPHome y del RF Bridge permanecen en sus propios paneles.",
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "App Companion",
          "mobile_app": "App móvil",
          "ha_entity": "Entidad de Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Etiqueta de Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Cámara"
        },
        "availability": {
          "unknown": "Estado desconocido",
          "runtime": "En ejecución",
          "available": "Disponible",
          "unavailable": "No disponible"
        }
      },
      "dialogs": {
        "activeStates": "Estados activos (separados por comas)",
        "activeStatesHelp": "Por defecto: on",
        "addAlarmInput": "Añadir entrada de alarma",
        "addCustomEvent": "Añadir evento personalizado",
        "addCustomTarget": "Añadir destino personalizado",
        "addEvent": "Añadir evento",
        "addSensorSource": "Añadir como origen de sensor",
        "addTarget": "Añadir destino",
        "bind": "Vincular",
        "bindHeading": "Vincular — {{name}}",
        "createNewSensor": "Crear sensor nuevo",
        "customEventIntro": "Los eventos personalizados aparecen en el constructor de acciones de Recetas y se lanzan por el bus de eventos de Home Assistant. Úsalos cuando quieras activar tus propias automatizaciones en lugar de controlar los dispositivos directamente.",
        "customEventNameHelp": "Etiqueta legible que se muestra en el selector de acciones de Recetas",
        "customEventTypeHelp": "La cadena del tipo de evento de Home Assistant que se lanzará",
        "customEventTypes": "Tipos personalizados (separados por comas, opcional)",
        "customTargetEntityHelp": "El ID completo de la entidad de Home Assistant del dispositivo",
        "customTargetNameHelp": "Por defecto, el nombre descriptivo de la entidad o su ID",
        "displayNameHelp": "Por defecto, una versión legible del nombre del servicio",
        "displayNameOptional": "Nombre para mostrar (opcional)",
        "displayNamePickerHelp": "Se muestra en los selectores de destinos de notificación",
        "enableTargetNow": "Activar ahora como destino de notificación",
        "entityFound": "Encontrada: {{name}} — estado: {{state}}",
        "entityFoundName": "Encontrada: {{name}}",
        "entityId": "ID de la entidad",
        "entityIdHelp": "ID completo de la entidad de Home Assistant que se usará como disparador de entrada de alarma",
        "entityLabel": "Entidad",
        "entityNotFound": "No se encontró en Home Assistant; se guardará igualmente.",
        "eventType": "Tipo de evento",
        "eventTypeHelp": "El tipo de evento de Home Assistant que se lanza cuando este destino recibe una notificación",
        "eventTypesFilter": "Filtro de tipos de evento (opcional: si no seleccionas ninguno, todos los eventos disparan)",
        "label": "Etiqueta",
        "linkExistingSensor": "Vincular a un sensor existente",
        "missingEventType": "falta el tipo de evento",
        "notifyEntityHelp": "Selecciona o introduce una entidad notify de Home Assistant. Los destinos de Push del navegador usan callbacks HTML5 cuando están disponibles.",
        "notifyService": "Servicio notify",
        "notifyServiceHelp": "Usa el nombre del servicio notify de Home Assistant. El prefijo notify. es opcional.",
        "outputModes": {
          "notificationMirror": "Reflejar todas las notificaciones coincidentes",
          "routedTarget": "Destino con encaminamiento"
        },
        "payloadPresets": {
          "compact": "Compacto",
          "custom_fields": "Campos personalizados",
          "custom_payload": "Payload personalizado",
          "full_safe": "Completo y seguro",
          "standard": "Estándar"
        },
        "payloadProfiles": {
          "basicMessage": "Mensaje básico",
          "customData": "Datos personalizados",
          "mobileApp": "Compatibilidad con la app móvil",
          "titleMessage": "Título + mensaje"
        },
        "selectSensor": "Seleccionar sensor",
        "sensorIdExtHelp": "Debe terminar en _ext para los sensores vinculados a entidades",
        "sensorIdPatternHelp": "Debe cumplir [a-z0-9_]+; se recomienda terminar en _ext",
        "staticEventData": "JSON de datos estáticos del evento",
        "staticEventDataHelp": "Objeto opcional que se fusiona en el evento de Home Assistant lanzado. Ejemplo: {\"route\":\"security\"}",
        "targetExists": "Este destino ya existe. Al guardar se actualizarán su nombre y su estado de activación.",
        "targetSensor": "Sensor de destino"
      },
      "errors": {
        "eventTypeFormat": "El tipo de evento solo puede contener letras, números y guiones bajos",
        "alreadyRegistered": "Este destino ya está registrado",
        "bindingFailed": "Falló la vinculación del sensor",
        "entityIdRequired": "El ID de la entidad es obligatorio",
        "eventTypeRequired": "El tipo de evento es obligatorio",
        "lifecycleFailed": "Falló el cambio de ciclo de vida del dispositivo de notificación",
        "notifyEntityRequired": "La entidad notify es obligatoria",
        "notifyServiceRequired": "El servicio notify es obligatorio",
        "selectExistingSensor": "Selecciona un sensor existente",
        "sensorIdExists": "El ID del sensor ya existe",
        "sensorIdFormat": "El ID del sensor debe cumplir [a-z0-9_]+",
        "sensorIdRequired": "El ID del sensor es obligatorio",
        "sensorNameRequired": "El nombre del sensor es obligatorio",
        "sensorNotFound": "No se encontró el sensor"
      }
    },
    "recipes": {
      "title": "Recetas",
      "alarmReactions": "Reacciones de la alarma",
      "inputAdapters": "Adaptadores de entrada",
      "vacationSchedules": "Programaciones de vacaciones",
      "addAlarmAction": "Añadir acción de alarma",
      "editAlarmAction": "Editar acción de alarma",
      "addSchedule": "Añadir programación",
      "editSchedule": "Editar programación",
      "noAlarmActions": "No hay acciones de alarma configuradas.",
      "noSchedules": "No hay programaciones configuradas.",
      "noActions": "Sin acciones",
      "test": "Probar",
      "testing": "Probando...",
      "fired": "¡Ejecutada!",
      "vacation": {
        "title": "Programaciones de vacaciones",
        "haTime": "Hora de HA",
        "schedulerStatus": "Programador",
        "schedulerActive": "activo",
        "schedulerDisabled": "desactivado",
        "registeredSchedules": "programaciones registradas",
        "invalidSchedulesWarning": "{{count}} programaciones no válidas no están registradas.",
        "invalidSchedulesWarning_one": "{{count}} programación no válida no está registrada.",
        "addSchedule": "Añadir programación de vacaciones",
        "editSchedule": "Editar programación",
        "empty": {
          "title": "Todavía no hay programaciones de vacaciones.",
          "description": "Crea una programación sencilla para encender luces o interruptores mientras estás fuera."
        },
        "name": "Nombre de la programación",
        "enabled": "Activada",
        "manualOn": "Encendido manual",
        "manualOnHelp": "Modo vacaciones manual para esta programación. No desactiva la ejecución programada.",
        "days": "Días",
        "everyDay": "Todos los días",
        "startTime": "Hora de inicio",
        "endTime": "Hora de fin",
        "startAction": "Acción de inicio",
        "endActionHelp": "Las acciones de fin solo se ejecutan cuando la programación tiene una acción de fin explícita.",
        "test": "Probar",
        "nextRun": "Próxima",
        "nextRunNone": "Sin próxima ejecución",
        "lastRun": "Última",
        "neverRun": "Nunca ejecutada",
        "lastResult": "Último resultado",
        "errors": {
          "scheduleFailed": "La programación falló."
        },
        "validation": {
          "nameRequired": "El nombre de la programación es obligatorio",
          "daysRequired": "Selecciona al menos un día",
          "invalidTime": "Introduce una hora válida",
          "actionRequired": "Elige un destino y un servicio para la acción"
        },
        "requireVacationMode": "Exigir el modo Vacaciones",
        "requireVacationModeHelp": "Si está activado, esta programación solo se ejecuta mientras la alarma está armada en vacaciones.",
        "status": {
          "disabled": "Desactivada",
          "invalid": "No válida",
          "no_action": "Sin acción",
          "scheduled": "Programada",
          "completed": "Completada"
        },
        "scope": "Alcance",
        "manualSimulation": {
          "label": "Simulación manual de vacaciones",
          "description": "Enciende esta programación de inmediato para simular presencia a mano o para hacer pruebas. Las horas programadas de inicio y fin siguen funcionando con normalidad.",
          "badge": "Simulación manual",
          "help": "Ejecuta esta programación de vacaciones como si estuviera activa ahora mismo. Es útil para simular presencia o para hacer pruebas. Las horas programadas de inicio y fin siguen funcionando con normalidad.",
          "on": "Simulación manual activada",
          "off": "Simulación manual desactivada"
        },
        "onlyVacationMode": {
          "label": "Ejecutar solo en modo Vacaciones",
          "description": "Si está activado, esta programación se ejecuta solo mientras la alarma está armada en vacaciones. Desactívalo si quieres que la misma rutina de presencia se ejecute aunque el modo Vacaciones no esté activo.",
          "badge": "Solo en modo Vacaciones"
        },
        "startActions": "Acciones de inicio",
        "endActions": "Acciones de fin",
        "actionsHelp": "Las acciones de inicio se ejecutan a la hora de inicio. Las acciones de fin solo se ejecutan cuando se ha configurado una hora de fin.",
        "endActionsHelp": "Las acciones de fin se ejecutan a la hora de fin. Déjalas vacías para que RUBISE deduzca acciones inversas seguras cuando sea posible.",
        "enabledHelp": "Permite que esta programación de vacaciones se ejecute a la hora programada.",
        "enabledBadge": "Activada",
        "disabledBadge": "Desactivada",
        "controls": "Controles",
        "scheduleControls": "Controles de la programación",
        "scopeAndControl": "Alcance y control",
        "browserTime": "Hora del navegador",
        "timezoneMismatch": "Las zonas horarias son distintas: las horas de las programaciones se interpretan en la hora de Home Assistant."
      },
      "manualOn": "Encendido manual",
      "fields": {
        "label": "Etiqueta",
        "triggerWhenAlarmStateIs": "Disparar cuando el estado de la alarma sea:",
        "offTime": "Hora de apagado",
        "activeDays": "Días activos",
        "onlyVacationMode": "Activa solo en modo Vacaciones",
        "manualOverrideActive": "Forzado manual activo",
        "manualOverrideHelp": "Fuerza que las acciones de encendido se ejecuten de inmediato, sea cual sea el estado de la alarma. Útil para hacer pruebas.",
        "onTimeActions": "Acciones a la hora de encendido (la hora de apagado invierte turn_on -> turn_off automáticamente):",
        "triggerWhenSensorAlertFires": "Cuando se active una alerta de sensor:"
      },
      "tabs": {
        "alarmReactions": "Reacciones de la alarma",
        "vacationSchedules": "Programaciones de vacaciones",
        "actionSchedules": "Programaciones de acciones",
        "alarmScheduler": "Programador de alarma",
        "smartArmTriggers": "Disparadores de armado inteligente"
      },
      "actions": {
        "title": "Acciones",
        "add": "Añadir acción",
        "addReaction": "Añadir reacción",
        "deviceAction": "Acción de dispositivo",
        "deviceActionHelp": "Controla una entidad conocida de Home Assistant que RUBISE puede manejar directamente, como una luz, un interruptor, una escena, un script o un ayudante.",
        "customEvent": "Evento personalizado",
        "customEventHelp": "El evento personalizado lanza un evento de Home Assistant para compatibilidad con automatizaciones o integraciones que RUBISE no controla directamente.",
        "editorHelp": "Elige un destino registrado cuando esté disponible. Usa el ID de entidad manual solo cuando el destino no aparezca en la lista.",
        "eventType": "Tipo de evento",
        "eventData": "JSON de los datos del evento",
        "eventDataHelp": "Usa un JSON válido. Usa {} si no hacen falta datos.",
        "customEvents": "Eventos personalizados",
        "noTargets": "Todavía no hay destinos registrados. Abre Dispositivos y registra un destino, o introduce un ID de entidad a mano.",
        "entityId": "ID de entidad",
        "state": "Estado",
        "entityNotFound": "Entidad no encontrada en Home Assistant",
        "selectAction": "Selecciona una acción...",
        "service": "Servicio, por ejemplo turn_on",
        "types": {
          "device": "Acción de dispositivo",
          "homeAssistantService": "Servicio de Home Assistant",
          "sceneScript": "Escena o script",
          "customEvent": "Evento personalizado"
        },
        "helpers": {
          "device": "Controla una entidad conocida de Home Assistant que RUBISE puede manejar directamente, como una luz, un interruptor, una escena, un script o un ayudante.",
          "homeAssistantService": "Llama a un servicio de Home Assistant, como light.turn_on, switch.turn_off o script.turn_on.",
          "sceneScript": "Activa una escena o ejecuta un script.",
          "customEvent": "Lanza un evento de Home Assistant para mantener la compatibilidad con otras automatizaciones o integraciones.",
          "eventData": "Los datos del evento deben ser un JSON válido. Usa {} si no hacen falta datos.",
          "serviceData": "Datos opcionales del servicio de Home Assistant en JSON. Usa {} si no hacen falta datos."
        },
        "editor": {
          "type": "Tipo de acción",
          "chooseRegisteredTarget": "Elige un destino registrado",
          "manualEntityHelp": "Usa esto solo cuando el destino no aparezca en la lista.",
          "noTargets": "No se encontraron destinos registrados. Introduce un ID de entidad de Home Assistant a mano.",
          "serviceName": "Nombre del servicio",
          "serviceData": "JSON de los datos del servicio",
          "addSuccessAction": "Añadir acción de éxito",
          "addReactionAction": "Añadir acción de reacción",
          "addScheduledAction": "Añadir acción programada",
          "addStartAction": "Añadir acción de inicio",
          "addEndAction": "Añadir acción de fin",
          "target": "Destino",
          "manualEntityId": "ID de entidad manual",
          "remove": "Quitar acción"
        },
        "validation": {
          "invalidJson": "Los datos del evento deben ser un JSON válido. Usa {} si no hacen falta datos."
        },
        "compatibilityAcknowledge": "Entiendo que esta acción de compatibilidad puede manejar la entidad de Home Assistant seleccionada.",
        "compatibilityWarning": "Las llamadas manuales avanzadas a servicios se saltan el editor de acciones registradas. RUBISE sigue validando su dominio, servicio, entidad y datos en el momento de la ejecución.",
        "devicesGroup": "Dispositivos",
        "eventOptionPrefix": "[Evento] {{name}}"
      },
      "description": "Las recetas ejecutan acciones sencillas cuando la alarma cambia de estado o se llega a una programación. Pueden controlar luces, interruptores, escenas, scripts o emitir eventos de compatibilidad. Las recetas no sustituyen a las automatizaciones de Home Assistant; ofrecen atajos habituales centrados en la alarma.",
      "help": {
        "alarmReactions": "Ejecuta acciones cuando la alarma entra en un estado seleccionado, como disparada, armada ausente o desarmada, o cuando se dispara una regla de alertas de sensores vinculada.",
        "actionSchedules": "Ejecuta acciones a una hora fija. Opcionalmente puedes limitar la programación a un modo de alarma.",
        "vacationSchedules": "Ejecuta acciones que simulan presencia mientras estás fuera o mientras el modo Vacaciones está activo.",
        "alarmScheduler": "Arma la alarma automáticamente a horas fijas. El desarme programado es opcional y debe usarse con cuidado.",
        "smartArmTriggers": "Deja que los sensores seleccionados soliciten el armado por el flujo normal de la alarma. El armado inteligente solo puede armar; nunca desarma la alarma."
      },
      "dialogs": {
        "addReaction": "Añadir reacción de alarma",
        "editReaction": "Editar reacción de alarma",
        "reactionSubtitle": "Envía una acción de Home Assistant cuando se producen los estados de alarma elegidos o se activa una alerta de sensor vinculada.",
        "triggerHelp": "Elige qué estados de alarma ejecutarán esta reacción. Ejemplo: Disparada enciende las luces cuando salta la alarma.",
        "actionScheduleSubtitle": "Ejecuta acciones a una hora fija. Si quieres, puedes limitar la programación a un solo modo de alarma.",
        "vacationSubtitle": "Ejecuta acciones que simulan presencia mientras estás fuera o mientras el modo Vacaciones está activo.",
        "alarmScheduleSubtitle": "Solicita armar la alarma, o desarmarla si se permite, a través del flujo de alarma existente.",
        "overnightHelp": "Se admiten rangos nocturnos. Por ejemplo, de 22:00 a 06:00 empieza el día seleccionado y continúa hasta la mañana siguiente.",
        "sensorAlertTriggerHelp": "Elige las reglas de alertas de sensores que ejecutan esta reacción cuando se activan, aunque ningún teléfono reciba la alerta. Usa estados de alarma, reglas de alertas de sensores o ambos.",
        "noSensorAlertRules": "Todavía no hay reglas de alertas de sensores. Añade una en la pestaña Alertas de sensores."
      },
      "validation": {
        "nameRequired": "El nombre es obligatorio",
        "daysRequired": "Selecciona al menos un día",
        "invalidTime": "Introduce una hora válida",
        "invalidJson": "Los datos del evento deben ser un JSON válido. Usa {} si no hacen falta datos.",
        "triggerRequired": "Selecciona al menos un estado de alarma o una regla de alertas de sensores"
      },
      "modeFilters": {
        "always": "Siempre",
        "disarmed": "Solo con la alarma desarmada",
        "armedHome": "Solo con la alarma armada en casa",
        "armedAway": "Solo con la alarma armada ausente",
        "armedNight": "Solo con la alarma armada de noche",
        "armedVacation": "Solo con la alarma armada en vacaciones",
        "armedCustomBypass": "Solo con la alarma armada con anulación personalizada"
      },
      "actionSchedules": {
        "add": "Añadir programación de acciones",
        "edit": "Editar programación de acciones",
        "modeFilter": "Límite por modo de alarma",
        "empty": {
          "title": "Todavía no hay programaciones de acciones.",
          "description": "Añade una programación para ejecutar acciones sencillas de Home Assistant a una hora fija."
        },
        "startActions": "Acciones de inicio",
        "endActions": "Acciones de fin",
        "regenerateEndActions": "Regenerar acciones de fin",
        "regenerateConfirm": "¿Sustituir las acciones de fin actuales por inversas seguras derivadas de las acciones de inicio?",
        "endActionsHelp": "Las acciones de fin se ejecutan a la hora de fin, en el orden mostrado. Se guardan por separado de la fase de inicio."
      },
      "scheduler": {
        "add": "Añadir programación de alarma",
        "edit": "Editar programación de alarma",
        "alarmAction": "Acción de alarma",
        "time": "Hora",
        "timezone": "Zona horaria",
        "allowDisarm": "Permitir que esta programación desarme la alarma",
        "allowDisarmHelp": "El desarmado programado puede reducir la seguridad. Actívalo solo para rutinas de confianza.",
        "disarmWarning": "El desarmado programado puede reducir la seguridad. Úsalo solo para rutinas de confianza.",
        "disarmBadge": "Desarmado programado",
        "successActions": "Acciones tras el éxito",
        "successActionsHelp": "Acciones opcionales que se ejecutan solo cuando la acción de alarma programada se completa con éxito.",
        "empty": {
          "title": "Todavía no hay programaciones de alarma.",
          "description": "Añade una programación para armar la alarma automáticamente."
        },
        "actions": {
          "armHome": "Armar en casa",
          "armAway": "Armar ausente",
          "armNight": "Armar de noche",
          "armVacation": "Armar en vacaciones",
          "armCustomBypass": "Armar con anulación personalizada",
          "disarm": "Desarmar"
        },
        "pinPolicies": {
          "backend": "Usar los ajustes de la alarma",
          "always": "Pedir siempre el PIN",
          "never": "Sin PIN, solo si el backend lo permite"
        },
        "validation": {
          "disarmRequiresConfirmation": "Activa la confirmación de desarmado programado antes de guardar una programación de desarmado."
        },
        "approved": "Aprobada",
        "approvalRequired": "Requiere aprobación",
        "reviewApprove": "Revisar y aprobar",
        "approvalConfirm": "¿Aprobar esta programación exacta? Cualquier cambio posterior en su acción, horario, repetición o acciones de éxito revocará la aprobación. La hora sigue automáticamente a Home Assistant.",
        "scopedApprovalHelp": "Guardar los cambios revoca cualquier aprobación anterior. Un administrador debe revisar y aprobar esta definición exacta de acción, horario, repetición y acciones de éxito antes de que se pueda activar. La hora de la programación sigue automáticamente a Home Assistant."
      },
      "reactions": {
        "add": "Añadir reacción",
        "edit": "Editar reacción",
        "sensorAlertBadge": "Alerta de sensor: {{name}}",
        "ruleRemoved": "Regla eliminada"
      },
      "schedules": {
        "addActionSchedule": "Añadir programación de acciones",
        "addVacationSchedule": "Añadir programación de vacaciones"
      },
      "smartArm": {
        "add": "Añadir disparador de armado inteligente",
        "enableFeature": "Activar los disparadores de armado inteligente",
        "globalStatus": "Armado inteligente",
        "enabled": "Activado",
        "disabled": "Desactivado",
        "invalid": "No válido",
        "rulesConfigured": "reglas configuradas",
        "conditions": "Condiciones",
        "cooldown": "Pausa de {{seconds}} s",
        "oncePerWindow": "Una vez por ventana de programación",
        "delay": "retardo pendiente",
        "lastResult": "Último resultado",
        "lastOk": "Listo para armar",
        "test": "Probar",
        "testWouldRun": "La prueba solicitaría armar",
        "testWouldNotRun": "La prueba no se ejecutaría",
        "sourceUnknown": "Origen desconocido",
        "safetyNote": "Los disparadores de armado inteligente solo solicitan armar a través del flujo de alarma existente. No pueden desarmar, saltarse las reglas de PIN ni cambiar directamente el estado de la alarma.",
        "armOnlyWarning": "El armado inteligente solo arma. Usa el Programador de alarma para desarmar a una hora fija, y mantén allí el desarmado como opción voluntaria.",
        "empty": {
          "title": "Todavía no hay disparadores de armado inteligente.",
          "description": "Añade un disparador para que un sensor de confianza solicite armar cuando se cumplan las condiciones adecuadas."
        },
        "pending": {
          "title": "Armado inteligente pendiente",
          "runsAt": "se ejecuta a las",
          "cancel": "Cancelar armado pendiente"
        },
        "dialog": {
          "add": "Añadir disparador de armado inteligente",
          "edit": "Editar disparador de armado inteligente",
          "subtitle": "Elige un sensor, un disparador, una acción de armado, un horario y las salvaguardas. Esta función solo solicita armar."
        },
        "templates": {
          "title": "Plantillas de inicio",
          "leave_house": {
            "title": "Salir de casa",
            "description": "Usa una salida final, una verja o una puerta exterior para solicitar Armar ausente."
          },
          "bedtime": {
            "title": "A dormir",
            "description": "Usa un sensor del pasillo o del dormitorio para solicitar Armar de noche durante la tarde-noche."
          },
          "manual_sensor": {
            "title": "Sensor personalizado",
            "description": "Empieza con una solicitud de armado sencilla basada en un sensor."
          },
          "area_protection": {
            "title": "Protección de un área",
            "description": "Usa un sensor de un área para solicitar armar en el modo elegido tras un retardo pendiente."
          }
        },
        "sections": {
          "source": "Origen",
          "trigger": "Disparador",
          "action": "Solicitud de armado",
          "schedule": "Horario",
          "conditions": "Salvaguardas"
        },
        "fields": {
          "name": "Nombre del disparador",
          "enabledHelp": "Los disparadores de armado inteligente desactivados se conservan, pero no solicitan armar.",
          "manualEntity": "ID de entidad de Home Assistant manual",
          "durationSeconds": "Segundos de duración",
          "windowSeconds": "Segundos de ventana de cierre",
          "delaySeconds": "Segundos de retardo pendiente",
          "pinPolicy": "Política de PIN",
          "allowCancel": "Permitir la cancelación durante el retardo pendiente",
          "allowCancelHelp": "Si el sensor vuelve a su estado anterior durante el retardo, se cancela el armado pendiente. Esto no se aplica a «Se activa» ni «Se abre», porque los botones y los sensores de movimiento vuelven solos al reposo.",
          "from": "Desde",
          "to": "Hasta",
          "timezone": "Zona horaria",
          "blockTriggered": "Bloquear mientras la alarma esté disparada",
          "blockTriggeredHelp": "Evita iniciar una nueva solicitud de armado durante una alarma activa.",
          "blockPending": "Bloquear mientras la alarma esté pendiente",
          "blockPendingHelp": "Evita acumular solicitudes de armado inteligente sobre el retardo de entrada o de salida.",
          "blockSos": "Bloquear durante SOS / Coacción",
          "blockSosHelp": "Los incidentes de emergencia impiden las solicitudes de armado automático.",
          "cooldownSeconds": "Segundos de pausa",
          "disarmBlockSeconds": "Espera tras un desarmado (segundos)",
          "disarmBlockHelp": "El sensor no puede armar tan pronto después de un desarmado, para que al llegar a casa no se vuelva a armar la alarma. 0 lo desactiva.",
          "oncePerWindow": "Una vez por ventana de programación",
          "oncePerWindowHelp": "Evita que el mismo disparador arme varias veces durante una misma ventana programada."
        },
        "sources": {
          "choose": "Elige el origen del sensor",
          "managed": "Sensores gestionados",
          "rfBridge": "Sensores de RF Bridge",
          "binarySensors": "Sensores binarios de Home Assistant",
          "sensor": "Sensor gestionado",
          "rf_bridge_sensor": "Sensor de RF Bridge",
          "ha_binary_sensor": "Sensor binario de Home Assistant",
          "service": "Origen de servicio"
        },
        "sourceHelp": "Usa sensores de confianza que representen una presencia o una salida intencionada. Los orígenes del armado inteligente no deberían ser sensores que suelan oscilar o dispararse por accidente.",
        "triggers": {
          "becomesActive": "Se activa",
          "becomesInactive": "Se desactiva",
          "opens": "Se abre",
          "closes": "Se cierra",
          "activeFor": "Activo durante",
          "inactiveFor": "Inactivo durante",
          "opensThenCloses": "Se abre y luego se cierra"
        },
        "triggerHelp": "Elige la transición del sensor que debe solicitar armar. Los disparadores por duración esperan antes de evaluar las condiciones.",
        "pinPolicies": {
          "useAlarmSettings": "Usar los ajustes de la alarma",
          "neverRequirePin": "Sin PIN, solo si el backend lo permite",
          "requireConfirmation": "Pedir confirmación"
        },
        "schedule": {
          "always": "Siempre activo",
          "scheduled": "Programado",
          "disabled": "Desactivado"
        },
        "scheduleHelp": {
          "always": "Este disparador puede solicitar armar en cualquier momento.",
          "scheduled": "Este disparador solo solicita armar durante la franja horaria elegida. Se admiten rangos nocturnos.",
          "disabled": "El disparador se guarda, pero no solicitará armar hasta que se vuelva a activar."
        },
        "validation": {
          "sourceRequired": "Selecciona un sensor de origen o introduce una entidad de sensor binario de Home Assistant."
        },
        "blockReasons": {
          "none": "Sin motivo de bloqueo",
          "disabled": "Desactivado",
          "global_disabled": "Armado inteligente desactivado",
          "validation_failed": "Validación fallida",
          "schedule_disabled": "Programación desactivada",
          "outside_schedule": "Fuera del horario",
          "alarm_state_not_allowed": "Estado de alarma no permitido",
          "alarm_triggered": "La alarma está disparada",
          "alarm_pending": "La alarma está pendiente",
          "sos_active": "SOS / Coacción activo",
          "pending_exists": "Hay otra solicitud de armado inteligente pendiente",
          "cooldown_active": "Pausa activa",
          "already_ran_this_window": "Ya se ejecutó durante esta ventana de programación",
          "clear_zone_active": "Una zona que debe estar en reposo está activa",
          "clear_sensor_active": "Un sensor que debe estar en reposo está activo",
          "required_entity_inactive": "Una entidad necesaria está inactiva",
          "required_entity_active": "Una entidad que debe estar inactiva está activa",
          "no_motion_window": "No se cumple la condición de ausencia de movimiento",
          "presence_home": "La condición de presencia indica que hay alguien en casa",
          "presence_away": "La condición de presencia indica que todos están fuera",
          "requires_confirmation": "Se requiere confirmación",
          "pending_expired": "El retardo terminó mientras Home Assistant estaba apagado",
          "confirmation_not_sent": "No se pudo pedir confirmación a ningún teléfono",
          "dependency_suspended": "En pausa: se desactivó o se quitó un sensor que utiliza",
          "no_matching_rule": "Ninguna regla coincide",
          "source_inactive": "El origen está inactivo",
          "rule_not_found": "Regla no encontrada",
          "disarm_not_supported": "El armado inteligente no puede desarmar",
          "invalid_alarm_action": "Acción de armado no válida",
          "source_required": "Origen obligatorio",
          "invalid_schedule": "Programación no válida",
          "days_required": "Selecciona al menos un día",
          "allowed": "Permitido",
          "feature_disabled": "Armado inteligente desactivado",
          "rule_disabled": "Regla desactivada",
          "schedule_inactive": "Fuera del horario",
          "pending_rule_exists": "Hay otra solicitud de armado inteligente pendiente",
          "already_fired_this_window": "Ya se ejecutó durante esta ventana de programación",
          "zone_not_clear": "Una zona que debe estar en reposo está activa",
          "sensor_not_clear": "Un sensor que debe estar en reposo está activo",
          "entity_condition_failed": "No se cumple la condición de la entidad",
          "motion_recently_detected": "No se cumple la condición de movimiento reciente",
          "manual_disarm_block": "Bloqueado tras un desarmado manual",
          "unknown_source": "Origen desconocido",
          "trigger_not_matched": "No coincide la condición del disparador",
          "waiting_for_close": "Esperando el evento de cierre",
          "location_profile_disabled": "Perfil de salida del teléfono desactivado",
          "location_safety_ack_required": "Se requiere el reconocimiento de seguridad",
          "location_entity_required": "Se requiere una entidad de presencia",
          "location_invalid_entity": "Entidad de presencia no válida",
          "location_state_unsafe": "El estado de presencia es desconocido o no está disponible",
          "location_not_home_before_departure": "La entidad no estaba en casa antes de la salida",
          "location_not_away": "La entidad no está fuera de casa",
          "location_not_everyone_away": "No todos los seleccionados están fuera",
          "location_stale": "La actualización de presencia es demasiado antigua",
          "location_condition_failed": "Hay una condición de no armar activa",
          "location_episode_active": "Ya hay un episodio de salida pendiente",
          "location_episode_completed": "Este episodio de salida ya se ejecutó",
          "location_alarm_not_disarmed": "La alarma no está desarmada",
          "household_home": "Hay alguien en casa",
          "household_unavailable": "La presencia del hogar no está disponible",
          "household_unknown": "Se desconoce la ubicación de un miembro del hogar",
          "user_absent": "La persona está marcada como Ausente"
        }
      },
      "locationAware": {
        "title": "Armado por salida del teléfono",
        "description": "Arma la alarma opcionalmente cuando las entidades de presencia de Home Assistant elegidas salen de casa. Solo se usa la zona Casa de Home Assistant.",
        "globalEnabled": "Activar el armado por salida del teléfono",
        "add": "Añadir perfil de armado por teléfono",
        "minutes": "min de gracia",
        "episode": "Episodio",
        "resetEpisode": "Reiniciar episodio",
        "testWouldArm": "La prueba solicitaría armar",
        "testWouldNotArm": "La prueba no armaría",
        "testArmAccepted": "Armado de prueba aceptado",
        "testArmFailed": "Armado de prueba fallido",
        "safetyNote": "El armado por salida del teléfono es opcional y prudente. Nunca desarma, solo guarda ubicaciones GPS si se activa esa opción y comprueba que la alarma siga desarmada antes de solicitar armar.",
        "armOnlyWarning": "Esta función solo puede armar. Nunca desarma la alarma ni se salta el flujo normal de la alarma.",
        "policyHelp": "Persona concreta vigila a una persona elegida. Cualquiera de las elegidas vigila la primera entidad elegida que sale de casa. Todas las elegidas espera a que todas las entidades elegidas estén fuera.",
        "noPresenceEntities": "No se encontraron entidades person ni device_tracker. Crea primero una persona o un rastreador de dispositivo de Home Assistant.",
        "safetyAckText": "Revisa esto con atención antes de activarlo. Los estados de ubicación desconocidos o no disponibles se resuelven por el lado seguro, y los teléfonos que ya estaban fuera tras un reinicio no arman hasta que vuelvan a casa y se vayan de nuevo.",
        "empty": {
          "title": "Todavía no hay perfiles de salida del teléfono.",
          "description": "Añade un perfil para solicitar el armado cuando un teléfono o una persona seleccionados salgan de casa."
        },
        "dialog": {
          "add": "Añadir armado por salida del teléfono",
          "edit": "Editar armado por salida del teléfono",
          "subtitle": "Usa entidades person o device_tracker de Home Assistant para solicitar el armado tras una salida. RUBISE no guarda los valores de ubicación."
        },
        "sections": {
          "departure": "Disparador de salida",
          "armRequest": "Solicitud de armado",
          "conditions": "No armar cuando",
          "notificationRouting": "Enrutado de notificaciones"
        },
        "fields": {
          "name": "Nombre del perfil",
          "enabledHelp": "Los perfiles desactivados se conservan, pero no solicitan armar.",
          "triggerPolicy": "Política del disparador",
          "entities": "Entidades de presencia",
          "primaryEntity": "Persona concreta",
          "graceMinutes": "Minutos del periodo de gracia",
          "recentUpdateHours": "Horas de la ventana de actualización reciente",
          "requireRecentUpdate": "Exigir una actualización de presencia reciente",
          "requireRecentUpdateHelp": "Bloquea el armado si las entidades de presencia seleccionadas no se han actualizado recientemente.",
          "requireConfirmedLocation": "Esperar una ubicación confirmada antes de armar",
          "requireConfirmedLocationHelp": "Si está desactivado, RUBISE arma cuando termina la cuenta atrás, aunque este teléfono no pueda enviar una ubicación reciente. Un aviso de que está en casa sigue cancelándolo.",
          "manualDisarmSuppression": "Suprimir tras un desarmado manual",
          "manualDisarmSuppressionHelp": "Después de que este perfil arme, no volverá a armar hasta que la entidad de salida vuelva a casa y se vaya de nuevo.",
          "safetyAcknowledged": "Entiendo que esto puede armar la alarma cuando los teléfonos seleccionados salgan de casa.",
          "graceRadiusEnabled": "Mostrar el margen de diagnóstico del mapa",
          "graceRadiusDistance": "Margen mostrado en el mapa",
          "graceRadiusUnit": "Unidad",
          "graceRadiusHelp": "Solo ayuda visual. El estado de Home Assistant sigue decidiendo En casa o Fuera; este margen nunca autoriza el armado.",
          "behavior": "Tras el periodo de gracia de la salida",
          "targetArmMode": "Modo de armado de destino",
          "quickArmDevice": "Dispositivo de notificación de armado rápido",
          "chooseNotificationDevice": "Elige un dispositivo de notificación",
          "quickArmDeviceHelp": "El aviso de salida se envía solo a este dispositivo de notificación configurado.",
          "quickArmAuthentication": "Autenticación del armado rápido",
          "assignedUser": "Usuario de RUBISE asignado",
          "chooseUser": "Elige un usuario",
          "assignedUserHelp": "Necesario para el armado rápido sin PIN, de modo que los permisos se puedan comprobar sin suposiciones.",
          "blockedResultRoute": "Notificar cuando se bloquee la solicitud de armado",
          "primaryNotificationTarget": "Destino de notificación principal",
          "notificationGroups": "Grupos de notificación"
        },
        "policies": {
          "specificPerson": "Sale una persona concreta",
          "anySelected": "Sale cualquiera de las personas elegidas",
          "everyoneSelected": "Todas las personas elegidas están fuera"
        },
        "conditions": {
          "help": "Estas salvaguardas opcionales son independientes del disparador de salida. Si no se puede evaluar una condición, el perfil no arma.",
          "add": "Añadir condición",
          "entity": "ID de entidad",
          "operator": "Operador",
          "value": "Valor",
          "operators": {
            "stateEquals": "El estado es igual a",
            "stateNotEquals": "El estado es distinto de",
            "stateIn": "El estado es uno de",
            "numericAbove": "Estado numérico superior a",
            "numericBelow": "Estado numérico inferior a",
            "isUnknown": "Es desconocido",
            "isUnavailable": "No está disponible"
          }
        },
        "validation": {
          "entityRequired": "Selecciona al menos una persona o un rastreador de dispositivo.",
          "primaryRequired": "Elige la persona concreta que vigilar.",
          "safetyAckRequired": "Reconoce la nota de seguridad antes de activar este perfil.",
          "quickArmDeviceRequired": "Elige el dispositivo de notificación que debe recibir el aviso de armado rápido.",
          "quickArmUserRequired": "Elige el usuario de RUBISE para el armado rápido sin PIN.",
          "quickArmNoPinAckRequired": "Reconoce la advertencia del armado rápido sin PIN antes de guardar.",
          "notificationTargetRequired": "Elige al menos un dispositivo o grupo de notificación para este perfil de salida."
        },
        "setupAndTest": "Configurar y probar",
        "setupPrimary": "Configurar el armado por salida del teléfono",
        "onboardingAction": "Añadir perfil",
        "viewSetupSteps": "Ver los pasos de configuración",
        "status": {
          "noProfiles": "Desactivado: sin perfiles",
          "paused": "En pausa",
          "monitoring": "Vigilando {count} perfiles"
        },
        "master": {
          "title": "Automatización de salida del teléfono",
          "description": "Si está desactivada, todos los perfiles de salida del teléfono quedan en pausa. Los controles manuales de la alarma y los ajustes guardados de los perfiles no cambian."
        },
        "readiness": {
          "ready": "Listo",
          "paused": "En pausa",
          "needs_home_zone": "Requiere atención",
          "needs_presence_entity": "Requiere atención",
          "entity_unavailable": "Requiere atención",
          "presence_stale": "Requiere atención",
          "coordinates_unavailable": "Marcador de mapa no disponible",
          "invalid_profile": "Requiere atención",
          "condition_error": "Bloqueado",
          "blocked": "Bloqueado",
          "waiting_for_departure": "Esperando la salida",
          "grace_active": "Periodo de gracia",
          "already_armed": "Omitido",
          "suppressed": "Filtrado",
          "needs_notification_target": "Falta un destino de notificación"
        },
        "readinessDescriptions": {
          "ready": "El perfil tiene la información necesaria para un episodio de salida seguro.",
          "feature_disabled": "La automatización de salida del teléfono o el armado inteligente están en pausa.",
          "location_profile_disabled": "Este perfil está guardado, pero desactivado.",
          "needs_home_zone": "No está disponible la ubicación o el radio de la zona Casa de Home Assistant.",
          "needs_presence_entity": "Elige una entidad person o device_tracker válida.",
          "entity_unavailable": "La entidad de presencia seleccionada es desconocida o no está disponible.",
          "presence_stale": "El teléfono o la persona seleccionados no han enviado una actualización reciente.",
          "coordinates_unavailable": "Este rastreador solo comparte el estado de zona. El armado por salida puede funcionar igualmente, pero no se puede mostrar el marcador.",
          "invalid_profile": "El perfil tiene ajustes que faltan o no son válidos.",
          "condition_error": "No se pudo evaluar una condición de no armar.",
          "location_condition_failed": "Hay una condición de no armar activa.",
          "already_armed": "La alarma no está desarmada, así que no se hará ninguna solicitud de armado automático.",
          "waiting_for_departure": "El perfil espera una transición real de En casa a Fuera.",
          "already_away_no_episode": "La entidad seleccionada ya está fuera. Vuelve a casa y sal de nuevo para iniciar un nuevo episodio de salida.",
          "grace_active": "Se detectó una salida y el periodo de gracia está en marcha.",
          "suppressed": "La protección contra el desarmado manual está suprimiendo otra solicitud de armado automático para esta salida.",
          "allowed": "Las comprobaciones actuales se superaron.",
          "location_not_away": "La entidad seleccionada no está fuera de casa.",
          "location_not_everyone_away": "Todavía no están fuera todos los seleccionados.",
          "location_stale": "Los datos de presencia son demasiado antiguos.",
          "location_alarm_not_disarmed": "La alarma no está desarmada.",
          "paused_alarm_not_disarmed": "La actualización de ubicación está en pausa porque la alarma no está desarmada. Las comprobaciones se reanudan cuando se desarme la alarma.",
          "location_grace_radius_unavailable": "La vista previa del margen del mapa necesita coordenadas en vivo del rastreador seleccionado.",
          "location_within_grace_radius": "El rastreador seleccionado está visualmente dentro de la zona Casa más el margen de diagnóstico del mapa.",
          "quick_arm_device_required": "Elige el dispositivo de notificación que debe recibir el aviso de armado rápido.",
          "quick_arm_user_required": "Elige el usuario de RUBISE autorizado por este perfil de armado rápido sin PIN.",
          "quick_arm_no_pin_ack_required": "Reconoce la advertencia del armado rápido sin PIN antes de activar este perfil.",
          "quick_arm_prompt_failed": "RUBISE no pudo enviar el aviso de armado rápido.",
          "monitor_only": "Este perfil registra el resultado de la salida, pero no arma ni envía ningún aviso de acción.",
          "stale_departure_episode": "Esta acción de armado rápido ya no corresponde al episodio de salida actual.",
          "notification_target_required": "Elige al menos un dispositivo o grupo de notificación antes de activar este perfil.",
          "notification_target_unavailable": "El destino de notificación de salida configurado no tiene dispositivos activados.",
          "diagnostic_map_margin_only": "El margen mostrado es solo visual. El estado En casa/Fuera de Home Assistant sigue siendo el que manda.",
          "stale_home_verification_disabled": "La verificación de En casa desactualizado está desactivada para este perfil.",
          "fresh_home": "El teléfono o la persona seleccionados están en casa y su actualización sigue siendo reciente.",
          "stale_home": "El teléfono o la persona seleccionados siguen en casa, pero no se han actualizado recientemente.",
          "no_companion_refresh_target": "No hay ningún dispositivo de notificación compatible con la Companion App configurado para este perfil.",
          "multiple_companion_refresh_targets": "Se encontró más de un destino compatible con la Companion App. Elige un destino de notificación.",
          "stale_home_no_refresh_target": "La actualización de En casa está desactualizada, pero RUBISE no tiene ningún dispositivo compatible con la Companion App al que pedir una actualización reciente.",
          "location_refresh_pending": "Ya hay una solicitud de actualización de ubicación esperando respuesta.",
          "location_refresh_cooldown": "Hace poco ya se solicitó una actualización de ubicación. RUBISE espera antes de volver a pedirla.",
          "location_refresh_no_timely_response": "Home Assistant aceptó el comando de actualización, pero no se observó ninguna actualización del rastreador dentro del plazo de respuesta a tiempo.",
          "location_refresh_command_received_no_tracker_yet": "Parece que el teléfono recibió el comando de actualización, pero Home Assistant aún no ha recibido una actualización reciente del rastreador.",
          "location_refresh_phone_ack_no_tracker_update": "Parece que el teléfono recibió el comando de actualización, pero Home Assistant no recibió una actualización reciente del rastreador antes de que venciera el plazo de respuesta tardía.",
          "location_refresh_no_phone_ack": "RUBISE no pudo confirmar que el teléfono recibiera el comando de actualización de ubicación, y no se observó ninguna actualización reciente del rastreador.",
          "location_refresh_no_response": "No se observó ninguna actualización de ubicación reciente de Home Assistant antes de que venciera el plazo de respuesta tardía.",
          "location_refresh_no_response_final": "No se observó ninguna actualización del rastreador antes de que venciera el plazo de respuesta tardía.",
          "location_refresh_request_failed": "Home Assistant rechazó la solicitud de actualización de ubicación de la Companion App.",
          "tracker_updated_after_refresh": "Home Assistant actualizó este rastreador tras la solicitud de actualización.",
          "tracker_updated_still_home": "El rastreador se actualizó tras la solicitud de actualización y sigue en casa.",
          "tracker_updated_away": "El rastreador se actualizó tras la solicitud de actualización y está fuera. Para armar sigue haciendo falta un cambio normal de En casa a Fuera.",
          "tracker_updated_unavailable": "El rastreador se actualizó tras la solicitud de actualización, pero es desconocido o no está disponible.",
          "home_update_not_stale": "La actualización de En casa seleccionada no es lo bastante antigua para pedir la verificación de En casa desactualizado.",
          "not_home": "El teléfono o la persona seleccionados no están en casa en este momento.",
          "companion_location_refresh_unavailable": "El adaptador de actualización de ubicación de la Companion App no está disponible.",
          "last_update_trigger_push_notification": "La Companion App informó de un disparador de actualización de ubicación por notificación push.",
          "last_update_trigger_observed": "El sensor del último disparador de actualización de la Companion App cambió tras la solicitud de actualización.",
          "user_absent": "En pausa mientras esta persona esté marcada como Ausente. Se reanuda por sí sola cuando termine la ausencia."
        },
        "map": {
          "title": "Vista previa de la zona Casa",
          "currentHomeZone": "Zona Casa actual",
          "radius": "Radio: {radius} m",
          "homeZoneNeedsAttention": "La zona Casa requiere atención. RUBISE no puede usar con seguridad el armado por salida del teléfono hasta que Home Assistant tenga una ubicación y un radio de Casa válidos.",
          "liveLocationNote": "Las ubicaciones en vivo solo se muestran en esta vista previa de configuración y RUBISE no las guarda.",
          "coordinatesUnavailable": "Coordenadas no disponibles. Este rastreador solo proporciona el estado de zona por ahora.",
          "coordinatesUnavailableShort": "Marcador de mapa no disponible: este rastreador solo proporciona el estado de zona.",
          "lastUpdated": "Última actualización",
          "updatedSeconds": "Actualizado hace {seconds} s",
          "accuracy": "Precisión +/- {meters} m",
          "diagnosticOnly": "El mapa es solo de diagnóstico; el estado de la entidad en Home Assistant sigue siendo el que manda para la automatización.",
          "markerAvailable": "Vista previa del mapa disponible",
          "noSelectedTrackers": "Todavía no hay rastreadores seleccionados."
        },
        "test": {
          "safeReadiness": "Ejecutar prueba de preparación segura",
          "simulateDeparture": "Simular salida",
          "noAlarmActionPerformed": "No se realizó ninguna acción sobre la alarma.",
          "wouldRequest": "La prueba solicitaría armar",
          "wouldNotRequest": "La prueba no armaría",
          "simulationComplete": "Simulación completada",
          "simulationWouldArm": "RUBISE solicitaría {action}"
        },
        "setup": {
          "title": "Configurar el armado por salida del teléfono",
          "subtitle": "RUBISE usa la zona Casa y las entidades de presencia de Home Assistant. No usa ningún proveedor de mapas externo y nunca desarma automáticamente.",
          "homeBoundary": "1. El límite de tu casa",
          "homeBoundaryIntro": "RUBISE no crea su propio límite en el mapa. Usa el centro y el radio de la zona Casa de Home Assistant y vigila a la persona o el teléfono configurados para detectar un cambio de En casa a Fuera.",
          "openZoneSettings": "Abrir los ajustes de zonas de Home Assistant",
          "zoneSteps": {
            "openSettings": "Abre la Configuración de Home Assistant.",
            "openZones": "Abre Áreas, etiquetas y zonas.",
            "selectHome": "Selecciona la zona Casa.",
            "adjust": "Si hace falta, edita la posición en el mapa, las coordenadas GPS o el radio.",
            "save": "Guarda, vuelve a RUBISE y actualiza esta lista de comprobación."
          },
          "phoneTracking": "2. Configura el rastreo de ubicación del teléfono",
          "phoneTrackingIntro": "Para detectar bien la salida, Home Assistant debe recibir del teléfono actualizaciones de ubicación en segundo plano.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Instala la Companion App de Home Assistant e inicia sesión.",
          "iphoneAlways": "En los Ajustes de iOS, permite el acceso a la ubicación: Siempre.",
          "iphonePrecise": "Mantén activada la ubicación precisa.",
          "androidTitle": "Android",
          "androidInstall": "Instala la Companion App de Home Assistant e inicia sesión.",
          "androidAlways": "Permite la ubicación todo el tiempo y mantén activados los servicios de ubicación.",
          "androidBackground": "Activa la ubicación en segundo plano y el rastreo basado en zonas en la Companion App.",
          "confirmTracker": "Confirma que el teléfono aparece en Home Assistant.",
          "mapPrivacy": "El armado por salida puede usar el estado de zona En casa/Fuera. Las coordenadas exactas solo hacen falta para el marcador del mapa de configuración en vivo.",
          "personSetup": "3. Crea o revisa una persona de Home Assistant",
          "personIntro": "Se recomienda una persona de Home Assistant cuando un miembro del hogar tiene más de un rastreador. Para un comportamiento de salida directo del teléfono, también puedes seleccionar un device_tracker concreto.",
          "openPeopleSettings": "Abrir los ajustes de Personas de Home Assistant",
          "personCaution": "Ojo: si una persona incluye un rastreador estacionario, como la wifi o la presencia por router, Home Assistant puede mantener a esa persona en casa más tiempo que el rastreador GPS del teléfono.",
          "createProfile": "4. Elige cuándo debe solicitar RUBISE el armado",
          "createProfileIntro": "Elige el tipo de disparador que encaje con la rutina de tu hogar.",
          "specificExample": "La persona seleccionada sale de casa, termina el periodo de gracia y RUBISE solicita Armar ausente. Los demás miembros del hogar no lo bloquean, salvo que los añadas como condiciones de no armar.",
          "anyExample": "La primera persona o teléfono seleccionados que salga de casa puede iniciar el perfil.",
          "everyoneExample": "RUBISE espera a que todos los seleccionados estén fuera antes de iniciar el periodo de gracia.",
          "anyWarning": "Cualquiera de los seleccionados puede armar mientras otra persona sigue en casa. Úsalo con cuidado.",
          "safetyBehavior": "5. Qué ocurre cuando un teléfono se va",
          "lifecycle": "El teléfono está en casa -> el teléfono sale de la zona Casa de Home Assistant -> empieza el periodo de gracia -> RUBISE comprueba las condiciones de seguridad -> RUBISE solicita el armado normal una sola vez.",
          "graceExplanation": "Periodo de gracia: espera antes de armar para que una salida breve de la zona o una vuelta rápida a casa no arme la alarma. La verificación opcional de En casa desactualizado puede pedir una actualización reciente a un teléfono compatible con la Companion App, pero solo un cambio real de En casa a Fuera puede iniciar el armado.",
          "alreadyArmedProtection": "Protección de ya armada: RUBISE solicita el armado automático solo mientras la alarma está Desarmada.",
          "manualDisarmProtection": "Protección de desarmado manual: tras un armado automático por salida, un desarmado manual impide otro intento hasta que la persona vuelva a casa y se vaya de nuevo.",
          "safeTest": "6. Prueba antes de activar el armado real",
          "realWorldTest": "Prueba real controlada",
          "realSteps": {
            "enableAfterSafe": "Activa la función solo después de superar las pruebas seguras.",
            "shortGrace": "Configura un periodo de gracia corto y temporal, por ejemplo de 1 minuto.",
            "disarmed": "Asegúrate de que la alarma está desarmada y de que puedes desarmarla con normalidad.",
            "leave": "Sal de la zona Casa con el teléfono seleccionado.",
            "confirm": "Espera fuera de la zona Casa hasta que termine el periodo de gracia y confirma que RUBISE solicita el modo de armado seleccionado.",
            "disarm": "Vuelve o usa una credencial manual autorizada para desarmar.",
            "noSecondArm": "Confirma que no se produce una segunda solicitud de armado automático mientras el teléfono sigue fuera."
          },
          "realCaution": "No hagas una prueba real de salida si alguien puede sorprenderse porque la alarma se arme.",
          "troubleshooting": "7. Problemas habituales",
          "reliabilityRefresh": "La verificación opcional de En casa desactualizado puede pedir una actualización reciente a un teléfono compatible con la Companion App cuando parece quedarse atascado en casa. Una respuesta de actualización nunca arma la alarma por sí sola.",
          "androidPrecise": "Mantén activada la ubicación precisa.",
          "androidSingleAccurate": "Activa el sensor de ubicación precisa única y evita un requisito de precisión demasiado estricto.",
          "androidNotifications": "Permite las notificaciones para que el comando silencioso de actualización de ubicación pueda llegar a la aplicación.",
          "androidBattery": "Desactiva la optimización de batería para la aplicación de Home Assistant o ponla en sin restricciones.",
          "androidBackgroundData": "Permite los datos móviles en segundo plano para la aplicación de Home Assistant.",
          "androidChecklist": "Lista de comprobación de Android",
          "iosChecklist": "Lista de comprobación de iPhone / iPad",
          "iosBackgroundRefresh": "Mantén activada la actualización en segundo plano de la app donde esté disponible.",
          "iosNotifications": "Permite las notificaciones de la aplicación de Home Assistant.",
          "remoteAccess": "Confirma que el acceso remoto a Home Assistant funciona fuera de la wifi.",
          "remoteAccessWarning": "Si las actualizaciones funcionan con la wifi pero no fuera de ella, revisa la URL externa de la Companion App, Home Assistant Cloud o el acceso remoto, el permiso de datos móviles y la conectividad TLS/SSL.",
          "refreshTroubleshooting": "Por qué puede no funcionar la actualización",
          "refreshTroubleshootingIntro": "RUBISE puede pedir a la Companion App que solicite una actualización de ubicación. El teléfono, el sistema operativo, la red y los permisos de la aplicación aún pueden rechazar, retrasar u omitir la actualización. RUBISE solo actúa cuando Home Assistant recibe un estado reciente del rastreador.",
          "refreshTarget": "Destino del comando de actualización",
          "refreshTargetUnavailable": "Ahora mismo no se resuelve ningún destino notify compatible con la Companion App para este perfil.",
          "refreshWatchedEntities": "Respuesta del rastreador vigilada",
          "refreshWatchedUnavailable": "Todavía no se ha resuelto ningún rastreador capaz de actualizarse.",
          "directServiceIntro": "Para comprobar si la Companion App de Home Assistant responde por sí sola, ejecuta esto desde Herramientas para desarrolladores de Home Assistant -> Servicios:",
          "directServiceAfter": "Tras ejecutarlo, comprueba si el rastreador de dispositivo se actualiza, si el último disparador de actualización de la Companion App cambia a Notificación push y si el teléfono puede conectarse a Home Assistant fuera de la wifi.",
          "directServiceNeedsProfile": "Crea o selecciona un perfil para generar la llamada exacta al servicio de Home Assistant de su destino móvil."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "El teléfono nunca sale de casa",
            "body": "Revisa el permiso de ubicación en segundo plano, el rastreo de ubicación de la Companion App, el rastreo basado en zonas de Android, la opción Siempre y la ubicación precisa del iPhone, la entidad seleccionada y si Home Assistant recibe actualizaciones mientras el teléfono está fuera."
          },
          "markerMissing": {
            "title": "El marcador del teléfono no aparece en el mapa",
            "body": "Puede que el rastreador envíe solo nombres de zona en lugar de coordenadas exactas. El armado por salida aún puede usar el estado En casa/Fuera."
          },
          "personStaysHome": {
            "title": "La persona sigue en casa después de que el teléfono se vaya",
            "body": "Puede que la persona use un rastreador estacionario, como la wifi, el Bluetooth o la presencia por router. Selecciona directamente el device_tracker del teléfono para un comportamiento de salida propio del teléfono."
          },
          "needsAttention": {
            "title": "El perfil muestra Requiere atención",
            "body": "Abre los detalles de estado del perfil. RUBISE debería mostrar el problema exacto, como entidad ausente, entidad no disponible, actualización desactualizada, zona Casa ausente, condición no válida o estado de alarma no apto."
          },
          "didNotArm": {
            "title": "No se armó",
            "body": "Comprueba que se produjo un cambio real de En casa a Fuera después de que RUBISE arrancara, que terminó el periodo de gracia, que la alarma estaba Desarmada, que no coincidió ninguna condición de no armar, que los datos de ubicación eran recientes y que el modo seleccionado superó las comprobaciones normales de armado."
          }
        },
        "liveMap": {
          "action": "Prueba de ubicación en vivo",
          "actionShort": "Prueba en vivo",
          "openForProfile": "Abrir la prueba de ubicación en vivo de este perfil",
          "title": "Prueba en vivo de la zona Casa",
          "description": "Comprueba la zona Casa de Home Assistant y las ubicaciones en vivo de los dispositivos que usa el armado por salida del teléfono.",
          "safetyNote": "Esto es solo una vista de diagnóstico en vivo. Nunca cambia el estado de la alarma y RUBISE no guarda el historial de ubicaciones.",
          "trackedOnly": "Solo dispositivos rastreados",
          "allLocationDevices": "Todos los dispositivos de HA con ubicación",
          "deviceScope": "Alcance de los dispositivos de ubicación",
          "homeZone": "Zona Casa",
          "devices": "Dispositivos y estado del rastreo",
          "available": "Disponible",
          "unavailable": "No disponible",
          "needsAttention": "Requiere atención",
          "radius": "Radio",
          "sourceHomeAssistant": "Origen: Home Assistant",
          "centerConfigured": "Centro configurado",
          "coordinatesHidden": "Las coordenadas están ocultas en los diagnósticos de RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant no ha proporcionado una ubicación y un radio utilizables para la zona Casa.",
          "liveDiagnosticOnly": "Solo diagnóstico en vivo",
          "diagnosticOnly": "Solo diagnóstico visual. El estado de la entidad en Home Assistant sigue siendo el que manda para el armado por salida.",
          "coordinatesAvailable": "Coordenadas disponibles",
          "coordinatesUnavailable": "Coordenadas no disponibles",
          "mapPreviewLimited": "Vista previa del mapa limitada",
          "nativeRendererUnavailable": "Renderizador de mapa nativo no disponible",
          "fallbackDiagram": "Diagrama de ubicación de la zona Casa",
          "retryRenderer": "Reintentar el renderizador de mapa",
          "copySafeDiagnostics": "Copiar diagnósticos seguros",
          "copied": "Copiado",
          "refreshState": "Actualizar el estado en vivo",
          "profileSelector": "Perfil de prueba",
          "allProfiles": "Todos los perfiles",
          "trackedByRubise": "Rastreado por RUBISE",
          "trackedByProfile": "Rastreado por {profile}",
          "diagnosticsOnly": "Solo diagnóstico",
          "lastUpdated": "Última actualización",
          "updatedSeconds": "Actualizado hace {seconds} s",
          "updatedMinutes": "Actualizado hace {minutes} min",
          "updatedHours": "Actualizado hace {hours} h",
          "updatedDays": "Actualizado hace {days} días",
          "unknownAge": "Última actualización desconocida",
          "accuracy": "Precisión +/- {meters} m",
          "notStored": "Las ubicaciones en vivo solo se muestran en esta vista previa de configuración y RUBISE no las guarda.",
          "noProfiles": "Todavía no hay perfiles de salida del teléfono activados.",
          "noEntities": "No hay entidades con ubicación visibles para esta selección.",
          "noMarkerExplanation": "El armado por salida aún puede usar el estado En casa/Fuera, pero no hay ningún marcador en vivo disponible.",
          "visualOnly": "Diagrama de diagnóstico",
          "insideVisual": "Visualmente dentro de la zona Casa",
          "outsideVisual": "Visualmente fuera de la zona Casa",
          "mapUnavailable": "Vista previa del mapa no disponible. El armado por salida del teléfono no se ve afectado.",
          "diagnosticListAvailable": "La lista de diagnóstico en vivo sigue disponible y no se realizará ninguna acción sobre la alarma.",
          "readinessResult": "Resultado de preparación",
          "simulationResult": "Simulación de salida",
          "unnamedProfile": "Perfil sin nombre",
          "stale": "Desactualizado",
          "states": {
            "home": "En casa",
            "not_home": "Fuera",
            "away": "Fuera",
            "unknown": "Desconocido",
            "unavailable": "No disponible",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Instantánea histórica",
          "historicalDiagnosticSnapshot": "Instantánea histórica de diagnóstico. El estado en vivo de Home Assistant sigue siendo el que manda.",
          "takeoverPending": "Este dispositivo verificó el {{time}} una reconexión desde un usuario de Home Assistant distinto. No se transfirió ninguna autoridad. Revisa la cuenta y revoca este registro si el cambio es inesperado.",
          "orphanedTransport": "No se pudo eliminar automáticamente el transporte sustituido de la aplicación móvil de Home Assistant. No tiene autoridad en RUBISE; quita la entrada del dispositivo antiguo en Home Assistant durante el mantenimiento.",
          "denyRoleRequest": "Denegar solicitud de rol",
          "roleRequestPending": "Rol solicitado: {{role}}. Los controles de la alarma están en pausa hasta que se resuelva esta solicitud en la configuración del dispositivo.",
          "denyRoleConfirm": "¿Denegar la solicitud de {{role}}? Se conservarán el rol aprobado actual y el registro del dispositivo."
        },
        "graceRadiusSummary": "+ {distance} {unit} de margen en el mapa",
        "units": {
          "meters": "Metros",
          "feet": "Pies",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Armar automáticamente",
          "quickArmPrompt": "Enviar notificación de armado rápido",
          "monitorOnly": "Solo supervisar",
          "help": "Elige qué ocurre cuando termina el periodo de gracia de la salida y se superan todas las comprobaciones de seguridad."
        },
        "noNotificationDestination": "Todavía no hay dispositivos de notificación configurados.",
        "quickArm": {
          "title": "Notificación de armado rápido",
          "description": "Envía a la persona que sale un botón en una notificación en lugar de armar automáticamente.",
          "requirePin": "Pedir PIN",
          "noPin": "No pedir PIN",
          "noPinWarning": "El armado rápido sin PIN permite que este dispositivo solicite el modo de armado seleccionado sin introducir un PIN. Úsalo solo en un dispositivo personal de confianza.",
          "noPinAck": "Entiendo que este dispositivo de confianza puede solicitar este modo de armado sin PIN durante el episodio de salida actual."
        },
        "confirmation": {
          "title": "Confirmación de armado",
          "description": "Elige quién recibe el resultado cuando una solicitud de armado por salida se completa con éxito o se bloquea.",
          "phoneArmingDevices": "Todos los teléfonos con armado por teléfono",
          "initiatorOnly": "Solo el dispositivo de salida o de inicio",
          "initiatorPlusSelected": "El dispositivo de salida o de inicio más los destinatarios elegidos",
          "selectedRecipients": "Solo los destinatarios elegidos",
          "allEnabledDevices": "Todos los dispositivos de notificación activados"
        },
        "blockedRoute": {
          "off": "No",
          "initiatorOnly": "Solo el dispositivo de salida o de inicio",
          "fallback": "Destinatarios alternativos elegidos"
        },
        "notificationRouting": {
          "title": "Enrutado de notificaciones",
          "description": "Elige adónde envía RUBISE los avisos de armado rápido y los resultados del armado por salida de este perfil.",
          "required": "Este perfil necesita un destino de notificación antes de poder activarse.",
          "help": "Los perfiles de armado automático y de armado rápido siempre notifican al dispositivo de salida afectado o a la ruta seleccionada. Los perfiles de solo supervisión pueden quedarse en silencio.",
          "enabledDevices": "dispositivos activados"
        },
        "reliability": {
          "title": "Fiabilidad de la ubicación",
          "description": "Comprobaciones opcionales para teléfonos que parecen atascados en casa porque Home Assistant no ha recibido una actualización reciente. Estas comprobaciones nunca arman por sí solas.",
          "summary": "comprobación de desactualización {minutes} min",
          "staleHomeVerification": "Verificar En casa desactualizado",
          "staleHomeHelp": "Cuando el teléfono seleccionado sigue en casa pero no se ha actualizado recientemente, RUBISE puede pedir una actualización de ubicación reciente a un dispositivo compatible con la Companion App.",
          "maxHomeAgeMinutes": "Antigüedad máxima de la actualización de En casa (minutos)",
          "minRefreshIntervalMinutes": "Intervalo mínimo entre actualizaciones (minutos)",
          "responseWindowSeconds": "Ventana de respuesta (segundos)",
          "lateWindowMinutes": "Ventana de respuesta tardía (minutos)",
          "wifiHint": "Usar la desconexión de la wifi como indicio para actualizar",
          "wifiHintHelp": "Solo un indicio opcional. Un cambio en el estado de la wifi puede solicitar una actualización reciente del teléfono, pero nunca cuenta como salida.",
          "wifiStatusEntity": "Entidad de estado de la wifi",
          "wifiHintNotice": "Usa un sensor binario o un ayudante que represente el estado de la conexión wifi. Nunca es un disparador de armado.",
          "notifyOnStale": "Notificar cuando la actualización de En casa se desactualice",
          "notifyOnRefreshFailure": "Notificar cuando falle una solicitud de actualización",
          "notifyOnRecovery": "Notificar cuando se recupere un rastreador desactualizado",
          "requestLocationUpdate": "Solicitar actualización de ubicación del teléfono",
          "testAction": "Probar la fiabilidad",
          "testResult": "Prueba de fiabilidad",
          "refreshResult": "Solicitud de actualización de ubicación",
          "refreshRequested": "Se solicitó una actualización de ubicación a la Companion App. Se esperan hasta {seconds} s una actualización puntual del rastreador; las respuestas tardías se siguen correlacionando después.",
          "diagnosticOnly": "El resultado de una actualización es solo de diagnóstico. Para armar sigue haciendo falta un cambio normal de En casa a Fuera.",
          "fullTestAction": "Ejecutar la prueba completa de actualización de ubicación de la Companion App",
          "fullTestRunning": "Ejecutando la prueba completa de actualización. Puede esperar hasta {seconds} s a una respuesta puntual del rastreador.",
          "target": "Destino: {target}",
          "commandLabel": "Comando: {command}",
          "stagePreflight": "Comprobación previa",
          "stageNotify": "Llamada al servicio notify",
          "stageReceipt": "Recibo de la Companion App",
          "stageUpdateTrigger": "Último disparador de actualización",
          "stageTracker": "Actualización del rastreador",
          "stageResult": "Resultado",
          "stagePassed": "Superada",
          "notifyAccepted": "Aceptada por Home Assistant mediante {service}.",
          "receiptRequested": "Acuse de recibo solicitado. El historial de notificaciones mostrará si algún evento de recibo de la Companion App coincidió con este comando.",
          "receiptNotRequested": "No se solicitó acuse de recibo para este destino.",
          "triggerEntitiesWatched": "{count} posible(s) sensor(es) del último disparador de actualización vigilado(s).",
          "triggerUnavailable": "Ningún sensor del último disparador de actualización de la Companion App está asociado de forma segura a este perfil.",
          "trackerTimely": "El rastreador se actualizó dentro de la ventana puntual, a los {seconds} s.",
          "trackerLate": "El rastreador se actualizó tarde, a los {seconds} s.",
          "noTimelyResponse": "No se observó ninguna actualización del rastreador en {seconds} s. Las respuestas tardías se siguen vigilando.",
          "noResponse": "No se observó ninguna actualización del rastreador antes de que venciera la ventana de respuesta tardía de {minutes} minutos.",
          "waitingForTracker": "Esperando hasta {seconds} s una actualización puntual del rastreador.",
          "watchedTrackers": "Entidades de respuesta del rastreador vigiladas: {entities}"
        },
        "history": {
          "title": "Historial de actividad de salida del teléfono",
          "description": "Decisiones recientes del armado por salida del teléfono, actualizaciones de rastreadores, solicitudes de actualización, periodos de gracia y resultados de armado. Este registro es solo de diagnóstico y nunca controla el armado.",
          "unavailable": "El historial de actividad de salida del teléfono no está disponible temporalmente.",
          "capacityWarning": "Se limpiaron los registros más antiguos de actividad de salida del teléfono porque se alcanzó el límite de seguridad.",
          "retention": "Conservación",
          "retentionHelp": "Los registros se limpian automáticamente pasado el periodo de conservación seleccionado.",
          "days": "{count} día(s)",
          "coordinatePolicy": "Instantáneas de coordenadas",
          "coordinatePolicyHelp": "Por defecto no se guarda ninguna. Las instantáneas aproximadas y exactas son datos opcionales para resolver problemas y nunca se muestran en el historial general, las notificaciones ni los registros.",
          "detailedUpdates": "Registrar actualizaciones detalladas del rastreador",
          "detailedUpdatesHelp": "Si está activado, además de la actividad resumida se conservan las observaciones relevantes de actualización del rastreador.",
          "coordinateScope": "Ámbito de captura de coordenadas",
          "profileSection": "Historial de actividad",
          "profileSectionHelp": "Elige si este perfil registra actualizaciones adicionales del rastreador o sustituye la política global de instantáneas de coordenadas.",
          "profileDetailedUpdates": "Registrar actualizaciones detalladas de este perfil",
          "profileDetailedUpdatesHelp": "Úsalo para diagnosticar un solo teléfono o persona sin activar la captura detallada para todos los perfiles.",
          "profileCoordinatePolicy": "Política de instantáneas de coordenadas del perfil",
          "profileCoordinatePolicyHelp": "Global usa el ajuste del sistema para el historial de actividad de salida del teléfono.",
          "clearConfirm": "¿Vaciar el historial de actividad de salida del teléfono? El historial de la alarma, el historial de notificaciones y los ajustes de los perfiles no se ven afectados.",
          "retry": "Reintentar",
          "downloadSnapshot": "Descargar instantánea del historial",
          "downloadSnapshotFailed": "No se pudo descargar la instantánea del historial de actividad de salida del teléfono.",
          "downloadSnapshotPrivacy": "Esta instantánea de diagnóstico contiene solo la vista general segura del historial. No incluye coordenadas exactas, PIN, llaveros, credenciales, tokens de notificación ni datos brutos de los rastreadores.",
          "clear": "Vaciar el historial de actividad",
          "loadMore": "Cargar más",
          "noRecords": "Ningún registro de actividad de salida del teléfono coincide con esta vista.",
          "unknownProfile": "Perfil desconocido",
          "noReason": "No se registró ningún motivo adicional.",
          "coordinatesStored": "Instantánea de coordenadas guardada",
          "coordinatesHidden": "Sin instantánea de coordenadas",
          "coordinatesHiddenHelp": "Las coordenadas están desactivadas para este registro, no las proporciona Home Assistant o están ocultas por la política.",
          "coordinateSnapshotVisible": "La instantánea de coordenadas solo es visible en esta vista de detalle porque se activó de forma explícita.",
          "ranges": {
            "1": "Últimas 24 horas",
            "7": "Últimos 7 días",
            "30": "Últimos 30 días",
            "90": "Últimos 90 días"
          },
          "filters": {
            "timeRange": "Intervalo de tiempo",
            "profile": "Perfil",
            "entity": "Persona o rastreador",
            "category": "Categoría",
            "outcome": "Resultado",
            "detailLevel": "Detalle",
            "coordinates": "Coordenadas",
            "allProfiles": "Todos los perfiles",
            "allEntities": "Todas las personas y rastreadores",
            "allCategories": "Todas las categorías",
            "allOutcomes": "Todos los resultados",
            "allDetails": "Resumen y detalle",
            "allCoordinates": "Todos los estados de coordenadas",
            "withCoordinates": "Con instantánea de coordenadas",
            "withoutCoordinates": "Sin instantánea de coordenadas",
            "clear": "Borrar filtros"
          },
          "summary": {
            "total": "{count} en total",
            "success": "{count} con éxito",
            "failure": "{count} fallidos",
            "blocked": "{count} bloqueados",
            "cancelled": "{count} cancelados",
            "with_coordinates": "{count} con coordenadas"
          },
          "categories": {
            "tracker": "Rastreador",
            "refresh": "Actualización de ubicación",
            "episode": "Episodio de salida",
            "grace": "Periodo de gracia",
            "arm": "Solicitud de armado",
            "quick_arm": "Armado rápido",
            "profile": "Perfil",
            "system": "Sistema"
          },
          "outcomes": {
            "success": "Éxito",
            "failure": "Fallido",
            "blocked": "Bloqueado",
            "skipped": "Omitido",
            "cancelled": "Cancelado",
            "info": "Info",
            "pending": "Pendiente",
            "no_timely_response": "Sin respuesta a tiempo",
            "no_response": "Sin respuesta"
          },
          "detailLevels": {
            "summary": "Resumen",
            "detailed": "Detallado"
          },
          "coordinatePolicies": {
            "global": "Usar el ajuste global",
            "none": "No guardar coordenadas",
            "approximate": "Guardar instantáneas aproximadas",
            "exact": "Guardar instantáneas exactas"
          },
          "coordinateScopes": {
            "significant": "Solo eventos significativos",
            "detailed": "Actualizaciones resumidas y detalladas"
          },
          "events": {
            "tracker_state_changed": "Cambió el estado del rastreador",
            "tracker_update_observed": "Se observó una actualización del rastreador",
            "tracker_stale_detected": "El rastreador quedó desactualizado",
            "tracker_recovered": "El rastreador se recuperó",
            "wifi_hint_detected": "Se detectó un indicio de salida por wifi",
            "wifi_hint_ignored": "Se ignoró un indicio de salida por wifi",
            "location_refresh_planned": "Actualización de ubicación planificada",
            "location_refresh_preflight_blocked": "Comprobación previa de la actualización de ubicación bloqueada",
            "location_refresh_requested": "Actualización de ubicación solicitada",
            "location_refresh_accepted": "Actualización de ubicación aceptada",
            "location_refresh_failed": "Falló la actualización de ubicación",
            "location_refresh_receipt_confirmed": "Acuse de recibo de la actualización de ubicación confirmado",
            "location_refresh_command_accepted": "Comando de actualización de ubicación aceptado",
            "location_refresh_command_failed": "Falló el comando de actualización de ubicación",
            "location_refresh_update_trigger_observed": "Se observó el disparador de actualización de ubicación",
            "location_refresh_tracker_response_timely": "Se observó una respuesta puntual del rastreador",
            "location_refresh_tracker_response_late": "Se observó una respuesta tardía del rastreador",
            "location_refresh_no_timely_response": "Sin respuesta a tiempo",
            "location_refresh_command_received_no_tracker_yet": "Comando recibido, esperando al rastreador",
            "location_refresh_phone_ack_no_tracker_update": "El teléfono lo confirmó, pero el rastreador no se actualizó",
            "location_refresh_no_phone_ack": "Sin confirmación del teléfono",
            "location_refresh_no_response_final": "Sin respuesta antes de que venciera el plazo tardío",
            "location_refresh_paused_alarm_not_disarmed": "Actualización de ubicación en pausa porque la alarma no está desarmada",
            "location_refresh_response_fresh": "Se observó una actualización de ubicación reciente",
            "location_refresh_response_late": "Se observó una actualización de ubicación tardía",
            "location_refresh_no_response": "Sin respuesta a la actualización de ubicación",
            "departure_episode_started": "Episodio de salida iniciado",
            "departure_grace_started": "Periodo de gracia de salida iniciado",
            "departure_grace_cancelled": "Periodo de gracia de salida cancelado",
            "departure_grace_completed": "Periodo de gracia de salida completado",
            "quick_arm_prompt_sent": "Aviso de armado rápido enviado",
            "quick_arm_action_used": "Acción de armado rápido utilizada",
            "auto_arm_requested": "Armado automático solicitado",
            "arm_request_accepted": "Solicitud de armado aceptada",
            "arm_request_blocked": "Solicitud de armado bloqueada",
            "arm_request_failed": "Falló la solicitud de armado",
            "arm_request_skipped_already_armed": "Solicitud de armado omitida porque la alarma ya estaba armada",
            "profile_paused": "Perfil en pausa",
            "profile_resumed": "Perfil reanudado",
            "profile_needs_attention": "El perfil requiere atención",
            "history_capacity_cleanup": "Limpieza por capacidad del historial"
          },
          "detailTitle": "Detalles de la actividad de salida del teléfono",
          "detail": {
            "event": "Evento",
            "time": "Hora",
            "outcome": "Resultado",
            "profile": "Perfil",
            "entity": "Persona o rastreador",
            "state": "Cambio de estado",
            "category": "Categoría",
            "detailLevel": "Nivel de detalle",
            "reason": "Motivo",
            "coordinates": "Instantánea de coordenadas",
            "safeSummaryParams": "Datos del resumen seguro",
            "safeDiagnostics": "Diagnóstico seguro",
            "privacyNote": "Esta vista de detalle nunca guarda PIN, llaveros, credenciales, tokens de notificación ni datos brutos de los rastreadores. Las instantáneas de coordenadas solo aparecen si se activan de forma explícita."
          },
          "disabledNotice": "El historial de actividad de salida del teléfono está en pausa. El armado por salida del teléfono sigue funcionando con normalidad, pero no se registra la nueva actividad de diagnóstico.",
          "enabled": "Registrar el historial de actividad de salida del teléfono",
          "enabledHelp": "Conserva un historial de diagnóstico breve de los cambios de presencia, las solicitudes de actualización, los periodos de gracia y los resultados del armado por salida.",
          "longRetentionConfirm": "Una conservación larga puede revelar las rutinas del hogar y hacer crecer rápidamente el almacenamiento. ¿Continuar con este periodo de conservación?",
          "exactCoordinatesConfirm": "Las instantáneas de ubicación exacta pueden revelar los patrones de desplazamiento del hogar y se guardan en local hasta la limpieza. ¿Activar el guardado de coordenadas exactas?",
          "viewOnMap": "Ver en el mapa de prueba de la zona Casa",
          "open": "Abrir el historial de actividad",
          "modalTitle": "Historial de actividad de salida del teléfono",
          "modalDescription": "Revisa las actualizaciones recientes de rastreadores, las solicitudes de actualización, los periodos de gracia y los resultados del armado por salida sin cargar el registro completo en la página principal.",
          "settings": "Ajustes del historial",
          "advancedFilters": "Filtros",
          "calendarView": "Vista de calendario",
          "monthPrevious": "Mes anterior",
          "monthNext": "Mes siguiente",
          "calendarUnavailable": "La vista de calendario no está disponible temporalmente.",
          "coordinateMarker": "{count} ubicación",
          "selectedDay": "Día seleccionado: {day}",
          "noActivityForDay": "No se registró actividad de salida del teléfono este día.",
          "lastActivity": "Última actividad",
          "noRecentActivity": "Sin actividad reciente",
          "viewActivity": "Ver actividad",
          "closeDetail": "Cerrar detalle",
          "weekdays": {
            "sun": "Dom",
            "mon": "Lun",
            "tue": "Mar",
            "wed": "Mié",
            "thu": "Jue",
            "fri": "Vie",
            "sat": "Sáb"
          }
        },
        "warning": {
          "title": "La ubicación del teléfono puede retrasarse",
          "body": "El armado por salida del teléfono depende de las actualizaciones de presencia de Home Assistant. Los teléfonos pueden retrasar las actualizaciones de GPS en segundo plano por la batería, los datos móviles, el sistema operativo o los límites de la Companion App. Prueba esta función con tu propio teléfono antes de fiarte de ella.",
          "learnMore": "Abrir la guía de configuración y pruebas",
          "dismissForever": "Descartar para siempre",
          "dismissConfirmBody": "¿Ocultar esta advertencia de fiabilidad del armado por salida del teléfono? Puedes volver a mostrarla desde Sistema > Ajustes de la interfaz."
        },
        "departureSystem": {
          "peerRefresh": "Pedir a los demás teléfonos una ubicación reciente cuando alguien se va",
          "peerRefreshHelp": "El armado espera hasta 60 segundos tras el periodo de gracia a recibir sus respuestas. Nunca se consulta a los teléfonos con las actualizaciones de ubicación desactivadas.",
          "state": {
            "home": "En casa",
            "away": "Fuera",
            "unknown": "Desconocido",
            "absent": "Ausente"
          },
          "unknownPhone": "un teléfono",
          "wifiModes": {
            "wifi_only": "Solo wifi",
            "wifi_or_location": "Wifi o ubicación",
            "wifi_and_location": "Wifi y ubicación (lo más seguro)"
          },
          "householdTitle": "Comprobación del hogar",
          "reportingZones": "Solo actualizaciones de zona",
          "createdOn": "Creado en {name}",
          "reportingOff": "Ubicación desactivada",
          "exempt": "Ignora la comprobación del hogar",
          "extraPeople": "Contar también a estas personas:",
          "reportingInterval": "Actualizaciones cada {minutes} min",
          "homeNetworks": "{count} redes wifi de casa",
          "departureGrace": "Radio de salida: {meters} m",
          "wifiArming": "Armado por wifi de casa",
          "exemptLabel": "Armar aunque haya otras personas en casa",
          "wifiGrace": "Minutos fuera de la wifi de casa",
          "unknownAsHome": "Contar como en casa a los miembros con ubicación desconocida",
          "wifiOnlyAckRequired": "Confirma la advertencia de solo wifi antes de guardar.",
          "exemptAckRequired": "Confirma la advertencia de la comprobación del hogar antes de guardar.",
          "wifiOnlyAck": "Entiendo el riesgo de armar solo por la wifi",
          "exemptAck": "Entiendo que esta regla puede armar la alarma con personas dentro",
          "unknownAsHomeWarning": "Si está activado, un teléfono apagado o sin conexión bloquea todas las reglas de salida.",
          "exemptHelp": "Omite la comprobación del hogar para esta regla. Úsalo solo con los modos En casa o Noche.",
          "householdOffWarning": "La comprobación del hogar está desactivada: cada regla arma por su cuenta, aunque todavía haya alguien más en casa.",
          "wifiArmingHelp": "{name} avisa cuando sale de tu wifi de casa. RUBISE sigue decidiendo y aplicando todas las comprobaciones del hogar.",
          "wifiOnlyWarning": "La wifi puede caerse por muchos motivos, como el reinicio del router o una señal débil. Con solo wifi, el periodo de gracia es la única protección.",
          "householdHelp": "Las reglas de salida no arman mientras haya en casa otra persona rastreada por RUBISE. Cuentan todas las personas vigiladas por alguna regla, más las que marques aquí."
        },
        "pausedAbsent": "En pausa: ausente"
      },
      "operationalStates": {
        "active": "Lista",
        "suspended": "Suspendida",
        "needs_attention": "Requiere atención",
        "invalid": "No válida"
      },
      "issues": {
        "invalid_name": "El nombre no es válido",
        "invalid_alarm_action": "La acción de alarma no es válida",
        "days_required": "Selecciona al menos un día de la semana",
        "action_target_removed": "Se quitó un destino de acción",
        "invalid_time": "La hora programada no es válida",
        "approval_schedule_changed": "Los cambios en la programación revocaron la aprobación",
        "recipe_changed_while_suspended": "La receta cambió mientras estaba suspendida",
        "approval_required": "Hace falta la aprobación de un administrador",
        "approval_revoked": "Se revocó la aprobación del administrador",
        "action_target_purged": "Se eliminó definitivamente un destino de acción",
        "invalid_timezone": "La zona horaria no es una zona horaria IANA válida",
        "scheduled_disarm_not_allowed": "El desarme programado no se ha permitido expresamente",
        "legacy_pin_migration_review_required": "Hay que revisar la receta tras quitar la autoridad del PIN heredado guardado",
        "action_required": "Añade al menos una acción",
        "invalid_start_time": "La hora de inicio no es válida",
        "action_target_disabled": "Un destino de acción está desactivado",
        "invalid_mode_filter": "El límite de modo de alarma no es válido",
        "id_required": "Falta el identificador de la receta",
        "invalid_trigger_state": "Un estado de disparo no es admitido",
        "invalid_action": "La definición de la acción no es válida",
        "trigger_states_required": "Selecciona al menos un estado de alarma o una regla de alertas de sensores",
        "invalid_json_payload": "Los datos de la acción no son JSON válido",
        "json_payload_must_be_object": "Los datos de la acción deben ser un objeto JSON",
        "invalid_event_action": "La acción de evento personalizado no es válida",
        "invalid_service_action": "La acción de servicio de Home Assistant no es válida",
        "too_many_actions": "La receta contiene demasiadas acciones",
        "action_payload_too_large": "Los datos de la acción superan el límite de tamaño",
        "no_end_action": "Una hora de fin requiere una acción de fin explícita",
        "missing_event_type": "Falta el nombre del evento personalizado o no es válido",
        "manual_action_acknowledgement_required": "Una acción de compatibilidad requiere el reconocimiento de un administrador",
        "invalid_days": "Días no válidos",
        "invalid_delay_seconds": "Retardo no válido",
        "invalid_cooldown_seconds": "Pausa no válida",
        "invalid_date_range": "Rango de fechas no válido",
        "invalid_time_window": "Franja horaria no válida",
        "invalid_random_offset": "Desfase aleatorio no válido",
        "invalid_recurrence": "Ajuste de repetición no válido",
        "nobody_home_requires_arm": "La comprobación de que no hay nadie en casa es solo para armar",
        "invalid_sensor_alert_rule_ids": "Una regla de alertas de sensores vinculada no es válida",
        "too_many_sensor_alert_rules": "Vincula hasta 16 reglas de alertas de sensores"
      },
      "confirmDelete": "¿Eliminar {{name}}? También se quitará su estado de ejecución.",
      "testUnnamedRecipe": "esta receta",
      "testLiveConfirm": "Esta es una prueba real de {{name}} y ejecutará {{count}} acciones reales. Puede accionar equipos conectados o cambiar el estado de la alarma. ¿Continuar?",
      "testLiveConfirm_one": "Esta es una prueba real de {{name}} y ejecutará {{count}} acción real. Puede accionar equipos conectados o cambiar el estado de la alarma. ¿Continuar?",
      "time": {
        "automaticTimezone": "Usa automáticamente la hora de Home Assistant ({{timezone}}). Los cambios de zona horaria y de formato de 12/24 horas se aplican sin editar esta programación."
      },
      "dateRange": {
        "from": "Desde",
        "to": "Hasta",
        "label": "Limitar a unas fechas",
        "badge": "{{start}} – {{end}}",
        "help": "Se ejecuta solo entre estas fechas y luego se desactiva sola."
      },
      "results": {
        "skipped_by_user": "Omitida",
        "cooldown_active": "Pausa entre ejecuciones",
        "household_home": "Había alguien en casa",
        "householdHomeNamed": "{{name}} estaba en casa",
        "outside_schedule": "Fuera de sus días u horas",
        "mode_filter_inactive": "El modo de la alarma no coincidía",
        "missed_while_offline": "Perdida mientras Home Assistant estaba sin conexión",
        "household_unavailable": "La presencia del hogar no estaba disponible",
        "state_changed_during_delay": "El estado de la alarma cambió durante el retardo",
        "household_unknown": "Se desconocía la ubicación de un miembro del hogar",
        "action_target_not_registered": "El dispositivo no está añadido en Dispositivos → Acciones de alarma",
        "action_target_unavailable": "El dispositivo no está disponible",
        "action_capability_changed": "El dispositivo ya no admite esta acción",
        "action_confirmation_required": "La acción debe confirmarse en la receta",
        "action_target_excluded": "El dispositivo se quitó de Acciones de alarma",
        "action_validation_failed": "Los ajustes de la acción no son adecuados para el dispositivo",
        "incomplete_action": "Una acción está incompleta",
        "service_call_timeout": "Home Assistant no confirmó la acción a tiempo"
      },
      "repeat": {
        "once": "Una vez",
        "date": "Fecha",
        "label": "Repetir",
        "weekly": "Cada semana",
        "onceOn": "Una vez el {{date}}",
        "dateRequired": "Elige la fecha de ejecución.",
        "onceHelp": "Se ejecuta una vez en esta fecha y luego se desactiva sola. Después puedes volver a armarla."
      },
      "runOnce": {
        "rearm": "Volver a activar",
        "badge": "Se ejecuta una vez",
        "label": "Ejecutar una vez y luego desactivar",
        "help": "Se desactiva sola tras su próxima ejecución correcta. Vuelve a activarla para usarla de nuevo."
      },
      "skip": {
        "undo": "Deshacer la omisión",
        "skipNext": "Omitir la próxima ejecución",
        "skipping": "Omitiendo {{date}}"
      },
      "nobodyHome": {
        "badge": "Nadie en casa",
        "label": "Solo cuando no haya nadie en casa",
        "help": "Usa el hogar de la salida del teléfono, o todas las personas de Home Assistant si no hay ninguno. Si hay alguien en casa, o no se puede comprobar la presencia, no se arma nada."
      },
      "randomOffset": {
        "badge": "Aleatorio ±{{minutes}} min",
        "label": "Desfase aleatorio (minutos)",
        "help": "Desplaza cada inicio y fin hasta este número de minutos, de forma distinta cada día, para que la casa no parezca automatizada. 0 lo desactiva."
      },
      "reactionLimits": {
        "title": "Cuándo reaccionar",
        "delay": "Retardo (segundos)",
        "delayBadge": "Tras {{seconds}} s",
        "cooldown": "Pausa entre ejecuciones (minutos)",
        "mode": "Solo cuando esté armada como",
        "cooldownBadge": "Pausa de {{minutes}} min",
        "window": "Solo entre estas horas",
        "windowHelp": "El rango puede cruzar la medianoche.",
        "modeHelp": "Comprueba el modo en que se armó la alarma.",
        "delayHelp": "Con retardo, las acciones solo se ejecutan si la alarma sigue en el mismo estado cuando termina el retardo.",
        "sensorAlertNote": "En una alerta de sensor, el modo es el modo actual de la alarma, y «Solo con la alarma desarmada» coincide mientras la alarma está desarmada. Tras un retardo, las acciones se ejecutan si la reacción sigue activada y vinculada a la regla."
      },
      "errors": {
        "invalid_recurrence": "Elige un ajuste de repetición válido.",
        "no_next_run": "No hay ninguna próxima ejecución que omitir.",
        "date_range_in_past": "Ese rango de fechas ya ha terminado.",
        "invalid_delay_seconds": "El retardo debe estar entre 0 y 3600 segundos.",
        "invalid_time_window": "Elige horas de inicio y de fin distintas.",
        "once_date_in_past": "Esa fecha y hora ya han pasado.",
        "invalid_cooldown_seconds": "La pausa debe estar entre 0 y 1440 minutos.",
        "invalid_random_offset": "El desfase aleatorio debe estar entre 0 y 60 minutos.",
        "invalid_date_range": "Elige una fecha de inicio igual o anterior a la de fin.",
        "scheduler_unavailable": "El planificador aún no está en marcha. Inténtalo de nuevo en un momento.",
        "nobody_home_requires_arm": "«Solo cuando no haya nadie en casa» es solo para armar.",
        "smart_arm_rule_revision_conflict": "Esta regla se cambió en otro lugar, por ejemplo en la app de RUBISE. Recarga y vuelve a intentarlo."
      }
    },
    "system": {
      "statistics": "Estadísticas",
      "sensors": "Sensores",
      "zones": "Zonas",
      "alertRules": "Reglas de alerta",
      "users": "Usuarios",
      "uiSettings": "Ajustes de la interfaz",
      "panelLanguage": "Idioma del panel",
      "panelLanguageHelp": "Se aplica a los paneles RUBISE Home Alarm e Historial de la alarma. Los dispositivos de notificación conservan su propio idioma.",
      "ui": {
        "clockFormat": {
          "label": "Formato del reloj",
          "description": "Controla cómo se muestran las horas en los paneles de RUBISE Home Alarm. La ejecución de las programaciones sigue usando la hora local de Home Assistant.",
          "options": {
            "auto": "Automático",
            "24h": "24 horas",
            "12h": "12 horas"
          }
        }
      },
      "historyAppearance": {
        "title": "Aspecto del Historial de la alarma",
        "description": "Elige el tema de color que usa el panel nativo Historial de la alarma. Los modos claro y oscuro siguen cambiando dinámicamente dentro del Historial de la alarma.",
        "theme": {
          "label": "Tema del Historial de la alarma",
          "description": "Controla solo los colores y los efectos visuales del panel nativo Historial de la alarma.",
          "options": {
            "blue": "Azul / Predeterminado",
            "noir": "Noir",
            "red": "Rojo",
            "gold": "Dorado",
            "green": "Verde",
            "pink": "Rosa",
            "barebones": "Mínimo"
          },
          "optionDescriptions": {
            "blue": "Tema azul predeterminado de RUBISE, con una paleta oscura azul/índigo y una paleta clara cian.",
            "noir": "Paletas en negro y escala de grises con un tinte de color mínimo.",
            "red": "Paleta oscura rojo vino y paleta clara rojo escarlata.",
            "gold": "Paleta oscura dorado miel y paleta clara amarillo dorado.",
            "green": "Paleta oscura verde bosque esmeralda y paleta clara verde lima.",
            "pink": "Paleta oscura rosa frambuesa y paleta clara rosa fresa.",
            "barebones": "Modo rápido con paletas claras y oscuras completas, y con menos sombras, resplandor, desenfoque, degradados y animaciones, pensado para navegadores lentos o paneles de pared."
          }
        },
        "themeUiElements": {
          "label": "Colores de eventos del tema",
          "description": "Elige si los controles de las categorías de eventos mantienen sus colores habituales o siguen el tema del Historial seleccionado.",
          "options": {
            "semantic": "Mantener colores",
            "themed": "Seguir el tema seleccionado"
          },
          "optionDescriptions": {
            "semantic": "Los controles de disparo de alarma, sensor disparado, evento de sensor y armado/desarmado mantienen sus colores de categoría habituales.",
            "themed": "Los controles de eventos se adaptan al tema seleccionado para lograr un aspecto más uniforme."
          }
        },
        "note": "Esto cambia solo el panel Historial de la alarma. No cambia el panel principal de configuración ni el tema de Home Assistant."
      },
      "hideDisabledArmModes": "Ocultar los modos de armado desactivados",
      "hideDisabledArmModesHelp": "Mostrar solo los modos activados en el panel de resumen",
      "sidebarPanels": "Paneles de la barra lateral",
      "configurationPanel": "Panel de configuración de RUBISE Home Alarm",
      "configurationPanelHelp": "Actívalo o desactívalo en Configuración > Dispositivos y servicios > RUBISE Home Alarm > Configurar",
      "alarmHistoryPanel": "Panel Historial de la alarma",
      "reloadIntegrationHelp": "Recarga la integración para aplicar los cambios",
      "reloadIntegration": "Recargar integración",
      "reloadPanelVisibility": "Aplicar los cambios de visibilidad de los paneles (actualiza la página)",
      "integratedRfBridge": "RF Bridge integrado",
      "integratedRfBridgeEnabled": "RF Bridge integrado activado",
      "integratedRfBridgeEnabledHelp": "Activa el emparejamiento interno, la ingesta y el entorno de ejecución del registro RF.",
      "consumeExternalRfBridgeEvents": "Entrada de eventos RF externos retirada",
      "consumeExternalRfBridgeEventsHelp": "RUBISE ya no consume eventos rf_bridge_* lanzados externamente.",
      "emitCompatRfBridgeEvents": "Emitir eventos de compatibilidad externos",
      "emitCompatRfBridgeEventsHelp": "Publica la actividad RF integrada validada como eventos rf_bridge_* documentados para automatizaciones y otras integraciones.",
      "createRfBinarySensors": "Crear entidades de sensor binario RF",
      "createRfBinarySensorsHelp": "Expone los sensores RF integrados como entidades binary_sensor de Home Assistant.",
      "pairingWindowSeconds": "Segundos de la ventana de emparejamiento",
      "pairingWindowSecondsHelp": "Cuánto tiempo permanece abierta la ventana de aprendizaje antes del periodo de gracia.",
      "pairingSafetyEnabled": "Ventana de seguridad del emparejamiento activada",
      "pairingSafetyEnabledHelp": "Acepta un breve periodo de gracia para ráfagas tardías cuando se cierra la ventana principal de emparejamiento.",
      "pairingSafetySeconds": "Segundos de la ventana de seguridad del emparejamiento",
      "pairingSafetySecondsHelp": "Duración del periodo de gracia para ráfagas tardías tras la ventana principal de aprendizaje.",
      "maxStoredBursts": "Máximo de ráfagas guardadas",
      "maxStoredBurstsHelp": "Limita el búfer de ráfagas conservadas que se usa para diagnósticos y contexto de importación.",
      "integratedRuntime": "Entorno de ejecución integrado",
      "standaloneCompatRuntime": "Entorno de ejecución de entrada externa retirado",
      "pairedRfSensors": "Sensores RF emparejados",
      "storedBursts": "Ráfagas guardadas",
      "externalPlatforms": {
        "title": "Plataformas externas",
        "alarmEntity": "Entidad de alarma",
        "pinPolicy": "Política de PIN de plataformas externas",
        "pinPolicyHelp": "Controla cómo se comportan las llamadas a servicios alarm_control_panel de Home Assistant para HomeKit, Google Home y otras plataformas externas.",
        "codeRequiredForArming": "Código necesario para armar",
        "enabledModes": "Modos activados",
        "configureInHomeAssistant": "Configura HomeKit y Google Home en Home Assistant, no aquí.",
        "noPinWarning": "El desarmado sin PIN está activado para las plataformas externas. Úsalo solo si tu instancia de Home Assistant, tus asistentes de voz y tu red son totalmente de confianza.",
        "policies": {
          "armWithoutPin": "Armar sin PIN, desarmar con PIN",
          "alwaysRequirePin": "Pedir siempre el PIN",
          "noPinRequired": "Permitir armar y desarmar sin PIN"
        }
      },
      "systemInfo": "Información del sistema",
      "haVersion": "Versión de Home Assistant",
      "alarmState": "Estado de la alarma",
      "integration": "Integración",
      "alwaysOn": "SÍ",
      "officialLanguages": "Idiomas oficiales",
      "funStyles": "Estilos divertidos",
      "selectedLanguage": "Idioma seleccionado: {{language}}",
      "description": "Descripción: {{description}}",
      "panelTabs": {
        "title": "Pestañas del panel",
        "description": "Elige qué pestañas de configuración aparecen en la navegación superior. Ocultar una pestaña no desactiva esa función ni elimina sus ajustes.",
        "alwaysVisible": "Siempre visible",
        "showAll": "Mostrar todas",
        "hideIntegrationManagers": "Ocultar los gestores de integraciones",
        "errorCannotHideAll": "Debe quedar visible al menos una pestaña configurable.",
        "errorInvalidTabs": "Uno o más ID de pestaña no son válidos."
      },
      "smartCardSetup": {
        "title": "Tarjeta inteligente RUBISE Home Alarm",
        "description": "Configura la tarjeta de alarma moderna de RUBISE en tu panel de control de Home Assistant. La entidad de alarma predeterminada de Home Assistant sigue funcionando en segundo plano.",
        "profile": {
          "expert": {
            "title": "Experto",
            "description": "Registra solo la tarjeta. Lo mejor si prefieres editar los paneles de control tú mismo.",
            "action": "Aplicar configuración de experto"
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Añade la tarjeta de RUBISE a la Vista general y oculta la tarjeta de alarma predeterminada de Home Assistant donde sea posible.",
            "action": "Aplicar configuración recomendada"
          },
          "compatibility": {
            "title": "Compatibilidad",
            "description": "Añade la tarjeta de RUBISE, pero mantiene visible también la tarjeta de alarma predeterminada de Home Assistant.",
            "action": "Aplicar configuración de compatibilidad"
          }
        },
        "resource": {
          "title": "Recurso de la tarjeta",
          "register": "Registrar el recurso de la tarjeta inteligente",
          "installed": "Instalado",
          "missing": "Ausente",
          "needsReload": "Requiere recarga",
          "manualRequired": "Requiere configuración manual",
          "unknown": "Desconocido"
        },
        "dashboard": {
          "title": "Tarjeta del panel de control",
          "add": "Añadir la tarjeta inteligente de RUBISE a la Vista general",
          "remove": "Quitar la tarjeta creada por RUBISE",
          "added": "Añadida",
          "notAdded": "No añadida",
          "alreadyExists": "Ya existe",
          "manualRequired": "Requiere configuración manual",
          "target": "Panel de control de destino",
          "unknown": "Desconocido"
        },
        "defaultCard": {
          "title": "Tarjeta de alarma predeterminada de Home Assistant",
          "hide": "Ocultar la tarjeta de alarma predeterminada de Home Assistant",
          "show": "Mostrar la tarjeta de alarma predeterminada de Home Assistant",
          "visible": "Visible",
          "hidden": "Oculta",
          "notSupported": "No admitida",
          "manualRequired": "Requiere configuración manual",
          "unknown": "Desconocido",
          "description": "Mantiene en funcionamiento la entidad de alarma, las automatizaciones, los servicios y el historial, pero oculta la tarjeta predeterminada de los paneles de Vista general automáticos donde sea posible."
        },
        "actions": {
          "check": "Comprobar",
          "copyYaml": "Copiar el YAML manual de la tarjeta",
          "copyResource": "Copiar la URL del recurso",
          "copied": "Copiado",
          "openHelp": "Abrir ayuda"
        },
        "manual": {
          "title": "Configuración manual",
          "description": "Usa estos datos si Home Assistant no puede actualizar el panel de control de forma segura y automática."
        },
        "result": {
          "applied": "Configuración de la tarjeta inteligente aplicada.",
          "expertApplied": "Configuración de experto de la tarjeta inteligente aplicada.",
          "recommendedApplied": "Configuración recomendada de la tarjeta inteligente aplicada.",
          "compatibilityApplied": "Configuración de compatibilidad de la tarjeta inteligente aplicada.",
          "resourceRegistered": "Recurso de la tarjeta inteligente registrado.",
          "cardAdded": "Tarjeta de RUBISE añadida a la Vista general.",
          "cardRemoved": "Tarjeta creada por RUBISE eliminada.",
          "defaultHidden": "Tarjeta de alarma predeterminada de Home Assistant oculta.",
          "defaultShown": "Tarjeta de alarma predeterminada de Home Assistant visible.",
          "noDuplicate": "Ya existe una tarjeta de RUBISE Home Alarm en este panel de control.",
          "notManaged": "Esta tarjeta no la creó RUBISE y no se eliminará automáticamente.",
          "manualFallback": "No fue posible la configuración automática. Aun así puedes añadir la tarjeta a mano.",
          "notSafe": "No se pudo cambiar este panel de control de forma segura, así que no se hizo ningún cambio automático.",
          "reloadRequired": "Registrado",
          "copied": "Copiado",
          "copyFailed": "Falló la copia.",
          "statusFailed": "No se pudo comprobar el estado de la configuración.",
          "actionFailed": "Falló la acción de configuración de la tarjeta inteligente.",
          "ok": "Hecho.",
          "registered": "Recurso de la tarjeta inteligente registrado.",
          "updated": "Recurso de la tarjeta inteligente actualizado.",
          "removed": "Tarjeta creada por RUBISE eliminada.",
          "hidden": "Tarjeta de alarma predeterminada de Home Assistant oculta.",
          "visible": "Tarjeta de alarma predeterminada de Home Assistant visible.",
          "notFound": "No se encontró ninguna tarjeta creada por RUBISE.",
          "addFailed": "No se pudo añadir la tarjeta de RUBISE automáticamente.",
          "manualRequired": "Requiere configuración manual.",
          "targetViewMissing": "No se encontró la vista del panel de control de destino.",
          "entityNotFound": "No se encontró la entidad de alarma en el registro de entidades.",
          "notManagedOrEdited": "La tarjeta creada por RUBISE se editó o no se pudo verificar, así que no se eliminó automáticamente.",
          "defaultNotHiddenCardMissing": "No se ocultó la tarjeta predeterminada porque antes no se pudo verificar la tarjeta de RUBISE.",
          "invalidProfile": "Perfil de configuración de la tarjeta inteligente desconocido."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Tarjeta de alarma",
          "description": "Personaliza la tarjeta de alarma de RUBISE y la configuración del panel de control desde la pestaña dedicada Tarjeta de alarma.",
          "open": "Abrir la Tarjeta de alarma"
        }
      },
      "guidedSetup": {
        "title": "Configuración guiada",
        "heading": "Ejecutar configuración guiada",
        "description": "Revisa la lista de comprobación de la configuración básica de la alarma cuando quieras: usuarios, zonas, sensores, modos de armado, notificaciones, destinos de acciones, historial y la Tarjeta de alarma inteligente.",
        "run": "Ejecutar la configuración guiada",
        "lastCompleted": "Última vez completada: {{time}}",
        "never": "nunca"
      },
      "warnings": {
        "title": "Advertencias",
        "phoneDepartureReliability": "Advertencia de fiabilidad del armado por salida del teléfono",
        "phoneDepartureReliabilityHelp": "Vuelve a mostrar la advertencia amarilla de configuración si se descartó desde la página de armado por salida del teléfono.",
        "showPhoneDepartureReliabilityAgain": "Mostrar la advertencia de nuevo"
      },
      "storageHealth": {
        "status": "Estado",
        "needsAttention": "Requiere atención",
        "schema": "Esquema",
        "issues": "Problemas",
        "validate": "Validar ahora",
        "notCommitted": "Sin confirmar",
        "title": "Estado del almacenamiento",
        "classification": "Clasificación",
        "lastMigration": "Último puente heredado",
        "committed": "Confirmado y verificado",
        "openRecovery": "Abrir copia de seguridad y recuperación",
        "downloadDiagnostics": "Descargar diagnósticos seguros",
        "loadFailed": "El estado del almacenamiento no está disponible temporalmente.",
        "description": "Validación de solo lectura del almacenamiento en vivo de RUBISE. La validación nunca reescribe, restablece ni migra datos.",
        "valid": "Válido",
        "recommended": "Recomendado",
        "categories": {
          "access": "Acceso al almacenamiento",
          "integrity": "Integridad del almacenamiento",
          "general": "Validación del almacenamiento",
          "schema": "Esquema o migración",
          "orphaned": "Datos huérfanos o heredados"
        },
        "unknownIssue": "RUBISE encontró una condición del almacenamiento que requiere revisión.",
        "guidance": {
          "access": "Comprueba los permisos de almacenamiento de Home Assistant y el espacio libre en disco, y vuelve a validar.",
          "orphaned": "Revisa el elemento antes de retirarlo. No elimines almacenamiento en vivo basándote solo en su nombre.",
          "schema": "Crea una copia de seguridad y luego revisa los diagnósticos de la migración antes de cambiar o retirar el almacenamiento.",
          "integrity": "Descarga los diagnósticos seguros y restaura una copia de seguridad correcta conocida si la validación sigue fallando.",
          "general": "Descarga los diagnósticos seguros y revisa los detalles de la validación antes de hacer cambios en el almacenamiento."
        },
        "retained": "Conservada",
        "notPresent": "No presente",
        "layout": "Estructura",
        "migrationRecovery": "Recuperación previa a la migración",
        "removeMigrationRecovery": "Eliminar la recuperación de la migración",
        "removeRecoveryFailed": "No se pudo eliminar la copia de recuperación de la migración.",
        "removeRecoveryPrompt": "Escribe REMOVE MIGRATION RECOVERY para eliminar de forma permanente la copia de recuperación previa a la migración que se conserva.",
        "recoverAlarmState": "Recuperar el estado de la alarma",
        "recoverAlarmStateHelp": "La alarma está en una transición de armado. Esto reanuda su temporizador o completa una transición caducada; nunca arma antes del plazo.",
        "transitionRecoveryFailed": "No se pudo recuperar el estado de la alarma."
      },
      "navigation": {
        "interface": "Interfaz",
        "label": "Secciones del sistema",
        "activitySaving": "Actividad y guardado",
        "securityRecovery": "Seguridad y recuperación",
        "systemDiagnostics": "Sistema y diagnóstico"
      },
      "help": {
        "title": "Guía de los ajustes del sistema",
        "description": "Los controles de interfaz solo cambian la presentación. Los controles de guardado y de plataforma afectan al comportamiento en segundo plano. Seguridad y recuperación contiene la administración protegida, las copias de seguridad, la validación del almacenamiento y los registros de auditoría. Diagnóstico contiene la información de configuración y de ejecución. Los ajustes de RF Bridge ahora están en la pestaña RF Bridge."
      },
      "subtitle": "Organiza las preferencias de la interfaz, la actividad y el guardado, la seguridad y la recuperación, y las herramientas de diagnóstico.",
      "sync": {
        "status": "Estado",
        "copyDiagnostics": "Copiar diagnósticos seguros",
        "copied": "Copiado",
        "online": "En línea",
        "offline": "Sin conexión",
        "states": {
          "offline": "Sin conexión",
          "synchronized": "Sincronizado",
          "reconciling": "Sincronizando",
          "conflict": "Requiere revisión",
          "stale": "Hay que comprobar la revisión",
          "error": "Error de sincronización"
        },
        "connection": "Conexión",
        "notAvailable": "No disponible",
        "reconcileNow": "Sincronizar ahora",
        "keepLocal": "Conservar las ediciones locales",
        "lastChecked": "Última comprobación de revisión",
        "lastReconciled": "Última reconciliación",
        "title": "Sincronización del panel",
        "revision": "Revisión de la configuración",
        "conflictTitle": "Se detectaron cambios externos",
        "discardLocal": "Descartar las ediciones locales y sincronizar",
        "copyFailed": "No se pudieron copiar los diagnósticos de sincronización.",
        "conflictDescription": "Este panel tiene ediciones sin guardar. Conservar las ediciones locales las reaplica sobre la configuración más reciente del servidor; descartarlas las elimina.",
        "description": "Mantiene al día la configuración y el estado de la alarma en vivo sin recargar el panel ni descartar las ediciones locales."
      },
      "appAccess": {
        "label": "Acceso desde la aplicación RUBISE",
        "help": "Solo los perfiles de administrador de RUBISE en teléfonos personales activos pueden abrir Configuración e Historial de la alarma.",
        "allowUsers": "Permitir que los perfiles de usuario abran Configuración",
        "usersHelp": "Los administradores pueden abrir ambos paneles. Los usuarios en teléfonos personales activos pueden abrir Configuración. Los invitados nunca tienen acceso.",
        "configLockRecommendation": "Esto concede acceso completo a la configuración. Se recomienda el bloqueo de configuración para proteger los cambios. Los invitados nunca tienen acceso.",
        "allowUsersHistory": "Permitir que los perfiles de usuario abran el Historial de la alarma",
        "historyUsersHelp": "Requiere que el Historial de la alarma esté activado. El acceso a Configuración es independiente. Los invitados no pueden acceder.",
        "options": {
          "all": "Acceso directo",
          "elevation": "Requiere confirmación",
          "disabled": "No permitido"
        },
        "optionDescriptions": {
          "all": "Los perfiles permitidos pueden abrirlo directamente.",
          "elevation": "Confirma con el desbloqueo del teléfono o con el PIN de administrador.",
          "disabled": "No permitido"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Antes de restaurar",
          "manual": "Instantánea manual",
          "recovery": "Instantánea de recuperación",
          "pre_import": "Antes de importar",
          "scheduled": "Instantánea programada"
        }
      },
      "pushServices": {
        "title": "Servicios push",
        "description": "Cómo llegan las alertas en la nube a los teléfonos cuando RUBISE no está conectado a Home Assistant. Cada teléfono elige en Ajustes > Avanzado > Preparación del envío > Servicio push. Las alertas van cifradas de extremo a extremo, sea cual sea el servicio que las transporte.",
        "saved": "Guardado. Los teléfonos ya pueden elegir el proyecto de Firebase de esta casa.",
        "removed": "Quitado. Los teléfonos que lo usaban pasan a Solo local hasta que elijan otro servicio.",
        "updated": "Actualizado.",
        "service": {
          "rubiseCloud": "Nube de RUBISE",
          "homeFirebase": "Proyecto de Firebase de esta casa",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Solo local"
        },
        "homeFirebase": {
          "title": "Proyecto de Firebase de esta casa",
          "description": "Home Assistant envía las alertas a través de tu propio proyecto de Firebase, sin ninguna pasarela de RUBISE de por medio. Google sigue transportándolas.",
          "project": "Proyecto",
          "sender": "Envía como",
          "remove": "Quitar",
          "keyWarning": "La clave de la cuenta de servicio puede enviar notificaciones en nombre de tu proyecto. Home Assistant la mantiene privada y no vuelve a mostrarla nunca ni la incluye en las copias de seguridad.",
          "keyFile": "Clave de la cuenta de servicio (JSON)",
          "clientFile": "google-services.json",
          "save": "Usar este proyecto"
        },
        "unifiedpush": {
          "title": "Permitir UnifiedPush",
          "description": "Los teléfonos pueden usar un distribuidor de UnifiedPush, como ntfy, de modo que ningún servicio de Google transporte las alertas. Su dirección debe usar https."
        },
        "phones": {
          "title": "Teléfonos",
          "unavailable": "no disponible en esta casa"
        },
        "errors": {
          "projectMismatch": "Los dos archivos pertenecen a proyectos de Firebase distintos.",
          "keyInvalid": "Ese no es un archivo de clave de cuenta de servicio de Firebase.",
          "clientInvalid": "Ese google-services.json no tiene ninguna aplicación de Android para eu.rubise.homealarm.",
          "keyRefused": "Google rechazó esta clave. Comprueba que siga activa y que pueda enviar con Firebase Cloud Messaging.",
          "googleUnreachable": "Google no pudo comprobar esta clave, así que no se cambió nada. Comprueba la conexión a internet de Home Assistant e inténtalo de nuevo.",
          "failed": "No se pudieron cambiar los servicios push. Inténtalo de nuevo.",
          "filesRequired": "Elige los dos archivos.",
          "fileTooLarge": "Estos archivos nunca superan los 64 KB.",
          "notJson": "Uno de los archivos no es un JSON válido."
        }
      },
      "safetyDisclaimer": "Aviso de seguridad",
      "disclaimerAccepted": "Aceptado el {{date}} (versión {{version}})",
      "disclaimerNotAccepted": "Aún no aceptado: revísalo en Ajustes › Reparaciones"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Sensores RF integrados, emparejamiento y diagnóstico",
      "disabledNotice": "El RF Bridge integrado está desactivado. Aquí aún puedes revisar los datos del registro y el diagnóstico, pero el emparejamiento y las acciones de ingesta en vivo siguen bloqueados hasta que lo actives en los ajustes de RF Bridge.",
      "refreshed": "Datos de RF Bridge actualizados.",
      "views": {
        "overview": "Resumen",
        "pairing": "Emparejamiento",
        "sensors": "Sensores",
        "importExport": "Importar / Exportar",
        "diagnostics": "Diagnóstico",
        "help": "Ayuda",
        "settings": "Ajustes"
      },
      "navSections": "Secciones de RF Bridge",
      "startPairing": "Iniciar emparejamiento",
      "refreshSensors": "Actualizar sensores",
      "exportSensors": "Exportar sensores",
      "downloadDiagnostics": "Descargar diagnóstico",
      "openLiveView": "Abrir vista en vivo",
      "notices": {
        "liveOpened": "Actividad de sensores en vivo abierta.",
        "liveEnabled": "Actividad de sensores en vivo activada.",
        "livePaused": "Actividad de sensores en vivo en pausa.",
        "liveClosed": "Actividad de sensores en vivo cerrada.",
        "liveRefreshed": "Actividad de sensores en vivo actualizada.",
        "pairingStarted": "Ventana de emparejamiento iniciada{{suffix}}.",
        "manualCreated": "Sensor manual creado como {{sensorId}}.",
        "metadataUpdated": "Metadatos del sensor actualizados.",
        "resetDone": "{{name}} se restableció en el modo {{mode}}.",
        "codesUpdated": "Códigos actualizados.",
        "codesUpdatedResetRecommended": "Códigos actualizados. Se recomienda restablecer el aprendizaje si la firma cambia de forma significativa.",
        "importFileLoaded": "Se cargó el archivo de importación {{name}}. Valídalo antes de aplicarlo.",
        "invalidJson": "El archivo seleccionado no es un JSON válido.",
        "chooseImportFile": "Elige primero un archivo de importación.",
        "importPreviewUpdated": "Vista previa de la importación actualizada.",
        "importComplete": "Importación completada. Añadidos: {{added}}, sustituidos: {{replaced}}, omitidos: {{skipped}}.",
        "noExistingSignatureMatch": "Ninguna firma existente coincide",
        "exactSignatureMatch": "Ya existe una firma idéntica{{suffix}}",
        "overlappingSignatureMatch": "Existe una firma que se solapa{{suffix}}",
        "onSensor": " en {{name}}",
        "anomalyUpdated": "Anomalía actualizada.",
        "anomaliesDismissed": "Anomalías descartadas.",
        "guidedPairingSaved": "El emparejamiento guiado guardó {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} se eliminó de RF Bridge. Puedes restaurarlo más tarde.",
        "resetLearningTitle": "Restablecer aprendizaje",
        "resetLearningAndOverrideTitle": "Restablecer aprendizaje y quitar la sustitución",
        "resetLearningMessage": "Esto conserva la propiedad y el tipo de usuario, pero borra el estado aprendido en tiempo de ejecución.",
        "resetLearningAndOverrideMessage": "Esto conserva la propiedad, pero borra el estado aprendido en tiempo de ejecución y la sustitución del tipo de usuario.",
        "deleteSensorTitle": "Eliminar sensor",
        "deleteSensorMessage": "¿Eliminar {{name}}? Esto quita el sensor emparejado y su modelo aprendido.",
        "editCodesTitle": "Editar códigos emparejados",
        "editCodesMessage": "Cambiar los códigos emparejados puede romper el reconocimiento, invalidar el comportamiento aprendido y requerir un restablecimiento del aprendizaje.",
        "editCodesAcknowledge": "Entiendo que esto puede romper el reconocimiento",
        "fullReplaceTitle": "Importación con sustitución completa",
        "fullReplaceMessage": "Esto sustituirá el conjunto actual de sensores por los sensores importados.",
        "replaceAll": "Sustituir todo",
        "replaceAllTyped": "SUSTITUIR TODO",
        "currentSensors": "Sensores actuales: {{count}}",
        "currentSensors_one": "Sensores actuales: {{count}}",
        "incomingSensors": "Sensores entrantes: {{count}}",
        "incomingSensors_one": "Sensores entrantes: {{count}}",
        "replaceConflictsTitle": "Sustituir los sensores en conflicto",
        "replaceConflictsMessage": "Esto puede sobrescribir sensores existentes cuyas firmas se solapan con las de la importación.",
        "applyImport": "Aplicar importación",
        "sensorId": "ID del sensor: {{id}}",
        "type": "Tipo: {{type}}",
        "signature": "Firma: {{signature}}",
        "currentSignature": "Firma actual: {{signature}}",
        "typeToContinue": "Escribe {{value}} para continuar",
        "lifecycleDone": "Acción de ciclo de vida del sensor RF completada: {{action}}.",
        "lifecycleForget": "Olvidar el filtrado",
        "lifecycleIrreversibleMessage": "Esta acción no puede restaurar automáticamente la configuración RF anterior.",
        "lifecyclePreviewFailed": "Falló la vista previa del ciclo de vida de RF Bridge",
        "lifecyclePurge": "Eliminar la configuración definitivamente",
        "lifecycleRestore": "Restaurar desactivado",
        "lifecycleRestoreMessage": "Los registros derivados de RUBISE se volverán a crear sin autoridad de disparo.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Resumen del sistema",
        "systemSummaryDescription": "Inventario actual de RF Bridge y cobertura de reconocimiento.",
        "pairedSensors": "Sensores emparejados",
        "manualOverrides": "Sustituciones manuales",
        "sensorsWithWarnings": "Sensores con advertencias",
        "pairingStatus": "Estado del emparejamiento",
        "pairingStatusDescription": "Estado actual del emparejamiento y su resultado más reciente.",
        "pairingIdle": "Emparejamiento inactivo",
        "recentActivitySnapshot": "Instantánea de la actividad reciente",
        "recentActivityDescription": "Sensores vistos más recientemente en la última actualización.",
        "noRecentActivity": "Sin instantánea de actividad reciente",
        "liveViewHint": "Usa Sensores > Vista en vivo para supervisar la actividad de los sensores en tiempo real.",
        "sensorHealth": "Estado de los sensores / advertencias",
        "sensorHealthDescription": "Grupos de advertencias abiertos y sensores que requieren revisión.",
        "diagnosticsHint": "Los detalles avanzados de anomalías y aprendizaje están disponibles en Diagnóstico.",
        "quickActions": {
          "title": "Acciones rápidas",
          "description": "Acciones habituales de mantenimiento de RF Bridge.",
          "pair": {
            "title": "Emparejar un sensor",
            "description": "Abre la ventana de emparejamiento y aprende un nuevo sensor RF."
          },
          "sensors": {
            "title": "Revisar sensores",
            "description": "Busca, inspecciona y gestiona los sensores RF emparejados."
          },
          "importExport": {
            "title": "Copia de seguridad o restauración",
            "description": "Exporta los sensores RF emparejados o valida un archivo de importación."
          },
          "diagnostics": {
            "title": "Diagnóstico",
            "description": "Revisa las advertencias y descarga el diagnóstico de RF Bridge."
          }
        },
        "quickActionsDescription": "Acciones habituales de mantenimiento de RF Bridge.",
        "remaining": "Faltan {{seconds}} s",
        "status": {
          "title": "Estado de RF Bridge",
          "description": "Inventario actual de RF Bridge y cobertura de reconocimiento."
        },
        "runtime": "Ejecución",
        "recentActivityCount": "Actividad reciente",
        "warnings": {
          "title": "Advertencias"
        },
        "recentActivity": {
          "title": "Instantánea de la actividad reciente",
          "description": "Sensores vistos más recientemente en la última actualización.",
          "emptyTitle": "Sin instantánea de actividad reciente",
          "emptyDescription": "Usa Sensores > Vista en vivo para supervisar la actividad de los sensores en tiempo real."
        },
        "noWarnings": "No hay advertencias de sensores de RF Bridge.",
        "warningGroups": {
          "mappingPending": "Abierto/cerrado aún sin saber",
          "modeBlocked": "Bloqueado por el modo",
          "suppressed": "Filtrado",
          "needsReview": "Requiere revisión",
          "noTriggerAnchor": "Sin ancla de disparo",
          "anomaly": "Anomalía",
          "override": "Sustitución",
          "sliceEmpty": "Segmento vacío",
          "codeEvidence": "Evidencia de códigos"
        }
      },
      "live": {
        "title": "Actividad de sensores en vivo",
        "description": "Detecciones de sensores en tiempo real mientras este panel está abierto.",
        "emptyTitle": "Todavía no hay actividad de sensores en vivo",
        "emptyDescription": "Activa un sensor mientras este panel está abierto para ver aparecer aquí la actividad."
      },
      "importExport": {
        "exportTitle": "Exportar",
        "exportDescription": "Descarga los sensores emparejados actuales o una instantánea de diagnóstico.",
        "exportSensors": "Exportar sensores",
        "downloadDiagnostics": "Descargar diagnóstico",
        "importTitle": "Importar",
        "importDescription": "Selecciona un archivo JSON de sensores y valídalo antes de aplicarlo.",
        "chooseJson": "Elegir el JSON de sensores",
        "validateImport": "Validar importación",
        "previewTitle": "Vista previa / aplicar",
        "previewDescription": "Revisa los cambios entrantes y elige cómo aplicarlos.",
        "safe": "Seguros",
        "duplicates": "Duplicados",
        "conflicts": "Conflictos",
        "addSafe": "Añadir seguros",
        "replaceConflicts": "Sustituir conflictos",
        "fullReplace": "Sustitución completa",
        "fullReplaceWarning": "La sustitución completa elimina y reemplaza los sensores existentes.",
        "applyImport": "Aplicar importación",
        "noPreviewTitle": "Todavía no hay vista previa de importación",
        "noPreviewDescription": "Elige un archivo y valídalo para previsualizar los cambios.",
        "table": {
          "nameId": "Nombre / ID",
          "type": "Tipo",
          "action": "Acción",
          "reason": "Motivo"
        },
        "backup": {
          "title": "Copia de seguridad",
          "description": "Exporta los sensores RF emparejados o descarga una instantánea de diagnóstico."
        },
        "restore": {
          "title": "Restauración",
          "description": "Elige un archivo JSON de sensores y valídalo antes de aplicar los cambios."
        },
        "noPreview": "Todavía no hay vista previa de importación."
      },
      "diagnostics": {
        "emptyTitle": "No hay diagnóstico cargado",
        "emptyDescription": "Usa actualizar o descargar para cargar la última instantánea de diagnóstico.",
        "snapshotSummary": "Resumen de la instantánea",
        "snapshotDescription": "Entorno de Home Assistant y totales de la instantánea de RF Bridge.",
        "generated": "Generada",
        "haVersion": "Versión de HA",
        "python": "Python",
        "timeZone": "Zona horaria",
        "totalSensors": "Total de sensores",
        "uniqueCodes": "Códigos RF únicos",
        "dominantCodes": {
          "title": "Códigos RF dominantes"
        },
        "sensorSummary": "Resumen del diagnóstico de sensores",
        "sensorSummaryDescription": "Sensores emparejados con sus grupos de advertencias actuales.",
        "anomalies": "Anomalías",
        "codeEvidence": "Evidencia de códigos",
        "sliceEmpty": "Segmento vacío",
        "downloadTitle": "Descargar / diagnóstico sin procesar",
        "downloadDescription": "Descarga la instantánea o inspecciona los datos de diagnóstico sin procesar.",
        "downloadJson": "Descargar el JSON del diagnóstico",
        "rawJson": "JSON del diagnóstico sin procesar",
        "snapshot": {
          "title": "Resumen de la instantánea"
        },
        "warnings": {
          "title": "Advertencias de sensores"
        },
        "dominantCodesDescription": "Los códigos RF observados con más frecuencia en la instantánea de diagnóstico actual.",
        "noDominantCodes": "No hay códigos RF dominantes en esta instantánea.",
        "showingTopCodes": "Mostrando los códigos RF principales.",
        "anomalyReview": {
          "title": "Revisión de anomalías",
          "description": "Revisa los códigos RF que parecen relacionados con sensores emparejados pero que no son códigos de disparo de confianza.",
          "empty": "No hay anomalías RF sin resolver.",
          "unresolved": "Sin resolver",
          "associated": "Asociado",
          "dismissed": "Descartado",
          "doesNotTrigger": "No dispara la alarma",
          "associateNonTriggering": "Asociar como código que no dispara",
          "dismiss": "Descartar",
          "restore": "Restaurar",
          "unassociate": "Desasociar",
          "markAsBattery": "Marcar como batería",
          "markAsTamper": "Marcar como sabotaje",
          "autoEvidenceNote": "La evidencia automática solo marca posibles códigos acompañantes o de estado. Un tipo de sabotaje o de estado debe confirmarse a mano o con evidencia explícita del dispositivo. RF Bridge no puede detectar la batería baja.",
          "seenInLastActivations": "Visto en {{count}} de las últimas {{total}} activaciones aceptadas",
          "seenInLastActivations_one": "Visto en {{count}} de las últimas {{total}} activaciones aceptadas"
        }
      },
      "detail": {
        "selectTitle": "Selecciona un sensor",
        "selectDescription": "Elige un sensor de la lista para inspeccionarlo aquí.",
        "summary": "Resumen",
        "summaryDescription": "Gestiona la identidad del sensor y los metadatos de sustitución.",
        "name": "Nombre",
        "nameHelp": "Nombre que se muestra en el panel",
        "userTypeOverride": "Sustitución del tipo de usuario",
        "userTypeOverrideHelp": "Sustitución manual opcional. Déjala sin definir para mantener el comportamiento inferido.",
        "useInferredType": "Usar el tipo inferido",
        "sensorId": "ID del sensor",
        "effectiveType": "Tipo efectivo",
        "userType": "Tipo de usuario",
        "inherited": "Heredado",
        "inferredType": "Tipo inferido",
        "managedZone": "Zona gestionada",
        "managedOrigin": "Origen gestionado",
        "confidence": "Confianza",
        "created": "Creado",
        "saveChanges": "Guardar cambios",
        "resetChanges": "Descartar cambios",
        "alarmRouting": "Enrutado de la alarma",
        "alarmRoutingDescription": "Cómo evalúa actualmente el flujo de alarma este sensor.",
        "alarmState": "Estado de la alarma",
        "currentArmMode": "Modo de armado actual",
        "triggerPathNow": "Ruta de disparo ahora",
        "blockReason": "Motivo del bloqueo",
        "noTriggerContext": "Sin contexto de disparo activo",
        "blocked": "Bloqueado",
        "notBlocked": "No bloqueado",
        "recognition": "Reconocimiento",
        "recognitionDescription": "Autoridad de disparo actual y estado del reconocimiento.",
        "recognitionMode": "Modo de reconocimiento",
        "triggerGate": "Puerta de disparo",
        "totalAttempts": "Intentos totales",
        "recognizedBursts": "Ráfagas reconocidas",
        "suppressionRatio": "Proporción de supresión",
        "lastSuppressedReason": "Último motivo de supresión",
        "triggerCapableCodes": "Códigos capaces de disparar",
        "triggerCapableHelp": "Códigos que pueden disparar este sensor",
        "associatedOnlyCodes": "Códigos solo asociados",
        "associatedOnlyHelp": "Códigos propios que no son anclas de disparo iniciales",
        "stateLearning": "Aprendizaje del estado",
        "stateLearningDescription": "Grupos de estado de la puerta, semántica y evidencias de transición.",
        "stateKind": "Tipo de estado",
        "learningStatus": "Estado del aprendizaje",
        "semanticMapping": "Asignación semántica",
        "mappingReady": "Asignación lista",
        "mappingSource": "Origen de la asignación",
        "transitions": "Transiciones",
        "longIdleResolutions": "Resoluciones de inactividad prolongada",
        "bucketA": "Señal A",
        "bucketAHelp": "Grupo A de estado actual",
        "bucketB": "Señal B",
        "bucketBHelp": "Grupo B de estado actual",
        "seedBucketA": "Semillas del grupo A",
        "seedBucketAHelp": "Semillas iniciales de emparejamiento del lado A",
        "seedBucketB": "Semillas del grupo B",
        "seedBucketBHelp": "Semillas iniciales de emparejamiento del lado B",
        "noStateTitle": "Sin modelo de estado persistente",
        "noStateDescription": "Este sensor no expone actualmente un modelo de estado persistente.",
        "diagnosticsSummary": "Resumen del diagnóstico",
        "diagnosticsSummaryDescription": "Un resumen sencillo de señales de ejecución más profundas. Los desgloses completos están en Diagnóstico.",
        "anomaliesDetected": "Anomalías detectadas",
        "recognitionSuppressions": "Supresiones del reconocimiento",
        "sliceEmptyCount": "Recuento de segmentos vacíos",
        "advancedDiagnostics": "Diagnóstico avanzado",
        "availableInDiagnostics": "Disponible en Diagnóstico",
        "viewDiagnostics": "Ver diagnóstico",
        "codes": "Códigos",
        "codesDescription": "Grupos de códigos de propiedad y de disparo, de solo lectura.",
        "primarySignatureCodes": "Códigos principales / de firma",
        "primarySignatureHelp": "Anclas principales de propiedad",
        "baseline": "Línea base",
        "baselineHelp": "Códigos de línea base propios",
        "triggerCapable": "Capaz de disparar",
        "triggerCapableInitialHelp": "Anclas de disparo iniciales",
        "secondaryAssociated": "Secundarios / asociados",
        "secondaryAssociatedHelp": "Códigos propios que no disparan",
        "editPairedCodes": "Editar códigos emparejados",
        "actionsDescription": "Operaciones de mantenimiento seguras, sensibles y peligrosas.",
        "safe": "Seguro",
        "sensitive": "Sensible",
        "dangerous": "Peligroso",
        "saveNameType": "Guardar nombre/tipo",
        "resetLearning": "Restablecer aprendizaje",
        "resetLearningAndOverride": "Restablecer aprendizaje y quitar la sustitución",
        "deleteSensor": "Eliminar sensor",
        "openClosedOverride": "Sustitución de abierto / cerrado",
        "needsBothSides": "Primero hacen falta los dos lados A y B de la puerta",
        "mappingConfidence": "Confianza {{confidence}} - {{reason}}",
        "unmapped": "sin asignar",
        "swap": "Intercambiar",
        "automatic": "Automático",
        "lastSeen": "Visto por última vez",
        "primaryCodes": "Códigos principales",
        "secondaryCodes": "Códigos secundarios",
        "acceptedValues": "Valores aceptados"
      },
      "codeList": {
        "none": "Ninguno",
        "codes": "Códigos",
        "copied": "{{title}} copiado"
      },
      "signature": {
        "title": "Editar códigos emparejados",
        "warning": "Los cambios en la firma pueden romper el reconocimiento, invalidar el comportamiento aprendido y requerir después un restablecimiento del aprendizaje.",
        "currentSignature": "Firma actual",
        "currentBaseline": "Línea base actual",
        "currentTriggerCodes": "Códigos actuales capaces de disparar",
        "proposedSignature": "Firma propuesta",
        "added": "Añadidos",
        "removed": "Quitados",
        "validation": "Validación",
        "valid": "La firma parece válida",
        "invalid": "La firma no puede estar vacía",
        "likelyConflicts": "Posibles conflictos",
        "exact": "idéntica",
        "overlap": "solapada",
        "acknowledge": "Entiendo que esto puede romper el reconocimiento",
        "typeUpdate": "Escribe UPDATE para continuar",
        "saveCodes": "Guardar códigos",
        "discardConfirm": "¿Descartar los cambios de firma sin guardar?"
      },
      "time": {
        "never": "Nunca",
        "none": "Ninguno",
        "noRecentActivity": "Sin actividad reciente",
        "justNow": "Ahora mismo",
        "secondsAgo": "Hace {{count}} s",
        "secondsAgo_one": "Hace {{count}} s",
        "minutesAgo": "Hace {{count}} min",
        "minutesAgo_one": "Hace {{count}} min",
        "hoursAgo": "Hace {{count}} h",
        "hoursAgo_one": "Hace {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Abierto/cerrado aún sin saber",
          "description": "Este sensor aún requiere revisión antes de que RUBISE pueda clasificar por completo su actividad RF.",
          "effect": "Puede que el sensor se reconozca, pero es posible que parte de su comportamiento aún no sea de fiar.",
          "recommendedAction": "Abre Sensores y revisa la asignación del sensor."
        },
        "modeBlocked": {
          "label": "Bloqueado por el modo",
          "description": "Este sensor tiene actividad que está bloqueada en uno o más modos de alarma.",
          "effect": "Puede que se ignore la actividad en los modos en los que el sensor no tiene permiso para disparar.",
          "recommendedAction": "Revisa los ajustes de modo del sensor y las asignaciones de zona."
        },
        "suppressed": {
          "label": "Filtrado",
          "description": "Este sensor tiene actividad que las reglas de seguridad de RF Bridge están filtrando actualmente.",
          "effect": "La actividad filtrada no se promoverá a disparador de confianza.",
          "recommendedAction": "Abre Diagnóstico y revisa la actividad RF reciente antes de cambiar el comportamiento."
        },
        "needsReview": {
          "label": "Requiere revisión",
          "description": "Este sensor tiene un comportamiento aprendido o unos metadatos que conviene comprobar.",
          "effect": "RUBISE puede seguir funcionando, pero puede que el sensor no esté clasificado de forma óptima.",
          "recommendedAction": "Abre Sensores y confirma el tipo de sensor, la habitación y el comportamiento de disparo."
        },
        "noTriggerAnchor": {
          "label": "Sin ancla de disparo",
          "description": "RUBISE no ha identificado ningún código RF de confianza capaz de disparar para este sensor.",
          "effect": "Puede que el sensor no pueda disparar la alarma hasta que se aprenda un código fiable.",
          "recommendedAction": "Activa el sensor con normalidad o vuelve a emparejarlo para que RUBISE pueda aprender el código correcto."
        },
        "common": {
          "whatItMeans": "Qué significa:",
          "effect": "Efecto:",
          "recommendedAction": "Qué hacer:"
        },
        "anomaly": {
          "label": "Anomalía",
          "description": "Este sensor emite códigos RF que no coinciden con su comportamiento aprendido normal.",
          "effect": "Algunos códigos pueden representar sabotaje, restauración, estado o señales propias del dispositivo.",
          "recommendedAction": "Revisa Diagnóstico y decide si los códigos adicionales deben quedarse como solo asociados o promoverse tras repetirse las evidencias."
        },
        "override": {
          "label": "Sustitución",
          "description": "Este sensor tiene ajustes manuales que sustituyen el comportamiento aprendido de RF Bridge.",
          "effect": "Las elecciones manuales tienen prioridad sobre el aprendizaje automático.",
          "recommendedAction": "Revisa el sensor si la sustitución ya no es necesaria."
        },
        "sliceEmpty": {
          "label": "Segmento vacío",
          "description": "RUBISE no pudo obtener un segmento de activación útil a partir de la actividad RF reciente.",
          "effect": "Puede que el aprendizaje y el diagnóstico tengan menos evidencias de este sensor.",
          "recommendedAction": "Activa el sensor otra vez y revisa Diagnóstico si la advertencia continúa."
        },
        "codeEvidence": {
          "label": "Evidencia de códigos",
          "description": "Este sensor tiene evidencias de códigos RF que aún no son lo bastante sólidas para una promoción automática.",
          "effect": "RUBISE mantendrá el código bajo cautela hasta que la actividad repetida confirme su función.",
          "recommendedAction": "Usa el sensor con normalidad y revisa si el código debe seguir como solo asociado."
        }
      },
      "status": {
        "idle": "Inactivo",
        "success": "Éxito",
        "failed": "Fallido",
        "duplicate": "Duplicado",
        "latestOutcome": "Último resultado del emparejamiento",
        "warning": "Advertencia",
        "review": "Requiere revisión",
        "confirm": "Confirmar"
      },
      "warningFilters": {
        "override": "Sustitución",
        "mapping_pending": "Abierto/cerrado aún sin saber",
        "suppressed": "Filtrado",
        "mode_blocked": "Bloqueado por el modo",
        "unresolved": "Sin resolver",
        "no_trigger_anchor": "Sin ancla de disparo",
        "anomaly": "Anomalía",
        "needs_review": "Requiere revisión",
        "slice_empty": "Segmento vacío",
        "code_evidence": "Evidencia de códigos"
      },
      "sort": {
        "name": "Nombre",
        "activity": "Actividad",
        "type": "Tipo",
        "created": "Creado"
      },
      "sensors": {
        "description": "Busca, filtra e inspecciona los sensores emparejados.",
        "searchPlaceholder": "Buscar nombre, ID o códigos",
        "type": "Tipo",
        "warning": "Advertencia",
        "sort": "Ordenar",
        "liveViewOpen": "Vista en vivo abierta",
        "resetFilters": "Restablecer filtros",
        "filtersActive": "Filtros activos",
        "clearFilters": "Borrar filtros",
        "activeSearch": "Búsqueda: {{value}}",
        "activeType": "Tipo: {{value}}",
        "activeWarning": "Advertencia: {{value}}",
        "noMatch": "Ningún sensor coincide con los filtros actuales",
        "noMatchDescription": "Prueba a borrar la búsqueda o los filtros de advertencia.",
        "backToSensors": "Volver a los sensores",
        "empty": {
          "title": "Todavía no hay sensores RF emparejados",
          "description": "Inicia el emparejamiento para aprender un nuevo sensor RF de puerta, PIR, mando o desconocido."
        },
        "details": {
          "triggerCapableCodes": "Códigos capaces de disparar",
          "triggerCapableDescription": "Códigos de confianza para activar este sensor RF.",
          "associatedCodes": "Códigos asociados que no disparan",
          "associatedDescription": "Códigos relacionados con este sensor, como señales de sabotaje, supervisión, estado o secundarias desconocidas. Estos no disparan la alarma.",
          "unresolvedAnomalies": "Anomalías sin resolver",
          "noAssociatedCodes": "No hay códigos asociados que no disparen.",
          "noUnresolvedAnomalies": "No hay anomalías sin resolver."
        },
        "lifecycleRemovedTitle": "Sensores RF eliminados",
        "lifecycleRemovedBody": "RF Bridge conserva estos registros para poder restaurarlos con seguridad. Los sensores restaurados siguen desactivados.",
        "lifecycleSuppressedTitle": "Firmas RF suprimidas",
        "lifecycleSuppressedBody": "Olvida una firma suprimida para permitir que el mismo dispositivo RF se vuelva a emparejar."
      },
      "pairing": {
        "control": "Control del emparejamiento",
        "controlDescription": "Inicia una ventana de emparejamiento y vigila su estado actual.",
        "window": "Ventana de emparejamiento",
        "windowHelp": "Por defecto son {{defaultSeconds}} s. Puedes elegir una ventana por sesión de entre {{minSeconds}} s y {{maxSeconds}} s.",
        "finalizing": "Finalizando: se aceptan ráfagas tardías durante {{seconds}} s",
        "active": "Emparejamiento activo: quedan {{remaining}} s de una ventana de {{window}} s",
        "notRunYet": "Todavía no se ha hecho ningún emparejamiento.",
        "manualAdd": "Añadir sensor manualmente",
        "manualAddDescription": "Alternativa solo avanzada para añadir un sensor directamente a partir de códigos conocidos.",
        "optionalDisplayName": "Nombre para mostrar opcional",
        "typeOverride": "Sustitución del tipo",
        "unknownUnset": "Desconocido / sin definir",
        "signatureCodes": "Códigos de firma",
        "signaturePlaceholder": "Un código por línea, o separados por comas",
        "signatureHelp": "Añade solo los códigos de firma propios. El ID del sensor se genera automáticamente.",
        "result": "Resultado del emparejamiento",
        "resultDescription": "Último resultado del emparejamiento y grupos de códigos propios.",
        "diagnostics": "Diagnóstico del emparejamiento",
        "diagnosticsDescription": "Selección del ganador y resumen del perfil de emparejamiento.",
        "summaryMode": "Modo",
        "summaryWinnerReject": "Ganador / rechazo",
        "summaryCoverage": "Cobertura",
        "summaryMargin": "Margen",
        "stateAnchorPrimaryCodes": "Códigos principales del ancla de estado",
        "familyAuxiliaryCodes": "Códigos auxiliares de la familia",
        "companionOnlyCodes": "Códigos solo acompañantes",
        "rawPairingProfile": "Perfil de emparejamiento sin procesar",
        "lastCreated": "El último emparejamiento creó {{sensor}}",
        "lastDuplicate": "El último emparejamiento coincidió con un sensor existente.",
        "lastFailed": "El último emparejamiento falló: {{reason}}",
        "pairedWithAuxiliary": "Emparejado con códigos auxiliares",
        "pairedAsDoorFamilySensor": "Emparejado como sensor de la familia de puertas",
        "pairedAsSimpleSensor": "Emparejado como sensor sencillo",
        "matchedExistingSensor": "Coincide con el sensor existente {{sensor}}",
        "failedGeneric": "Falló el emparejamiento.",
        "openSensor": "Abrir sensor",
        "openExistingSensor": "Abrir sensor existente",
        "pairAnother": "Emparejar otro",
        "openDiagnostics": "Abrir diagnóstico",
        "title": "Emparejar sensor RF",
        "description": "Abre una ventana de aprendizaje temporal y activa un sensor RF.",
        "disabled": "El emparejamiento no está disponible mientras RF Bridge esté desactivado.",
        "status": {
          "idle": "Inactivo",
          "listening": "Escuchando",
          "success": "Éxito",
          "failed": "Fallido",
          "duplicate": "Duplicado"
        },
        "profile": {
          "title": "¿Qué vas a emparejar?",
          "auto": {
            "label": "Automático / detección inteligente",
            "description": "RUBISE analiza la actividad RF y decide automáticamente el mejor modelo de sensor. Es la opción por defecto y funciona bien con la mayoría de los sensores."
          },
          "doorContact": {
            "label": "Sensor de puerta / contacto",
            "description": "Úsalo con sensores de abierto/cerrado, como puertas, ventanas, verjas, cajones o sensores de contacto. RUBISE exigirá evidencias de ambos estados antes de guardarlo como sensor de puerta de confianza."
          },
          "pirMotion": {
            "label": "Sensor PIR / de movimiento",
            "description": "Úsalo con sensores de movimiento. RUBISE espera activaciones repetidas de tipo movimiento, sin estados persistentes de abierto/cerrado."
          },
          "remoteOther": {
            "label": "Mando / botón / otro",
            "description": "Úsalo con mandos, botones de pánico, timbres, sensores de un solo disparo o dispositivos RF desconocidos. RUBISE evitará tratarlo como un sensor de puerta/contacto salvo que lo revises más adelante."
          }
        },
        "instructions": {
          "auto": "Usa la lógica de emparejamiento automático existente. Lo mejor cuando no estás seguro o cuando el sensor tiene un comportamiento RF poco habitual.",
          "doorContact": "En los sensores de puerta/contacto, completa 3 ciclos completos de apertura y cierre durante el emparejamiento. Espera de 2 a 3 segundos entre cada movimiento para que RUBISE pueda separar con claridad los estados.\n\nEjemplo:\nAbrir -> esperar 2-3 s -> Cerrar -> esperar 2-3 s -> Abrir -> esperar 2-3 s -> Cerrar -> esperar 2-3 s -> Abrir -> esperar 2-3 s -> Cerrar\n\nNo emparejes un sensor de puerta con un solo movimiento. RUBISE necesita ambos estados para usarlo con seguridad como sensor de puerta/contacto.",
          "pirMotion": "Activa el sensor de movimiento varias veces durante el emparejamiento. Espera unos segundos entre activaciones si el sensor tiene una pausa de reactivación.",
          "remoteOther": "Úsalo con mandos, botones, timbres, botones de pánico o dispositivos RF que no representan un estado persistente de abierto/cerrado."
        },
        "lastNeedsReview": "El último emparejamiento requiere revisión: {{reason}}",
        "confirm": {
          "title": "Nuevo sensor RF encontrado",
          "detectedType": "Tipo detectado",
          "expectedProfile": "Perfil esperado",
          "triggerCapableCodes": "Códigos capaces de disparar",
          "nonTriggeringCodes": "Códigos solo asociados / que no disparan",
          "stateMapping": "Asignación del estado abierto/cerrado",
          "warnings": "Advertencias"
        },
        "review": {
          "title": "El emparejamiento requiere revisión"
        },
        "validation": {
          "autoMode": "El modo automático mantuvo el comportamiento de emparejamiento existente.",
          "guidedConfirmRequired": "Revisa el sensor RF detectado antes de guardarlo.",
          "doorTwoStateConfirmed": "El emparejamiento de puerta/contacto encontró evidencias fiables de ambos estados.",
          "pirStatelessTriggerConfirmed": "El emparejamiento de tipo movimiento encontró evidencias fiables de disparo.",
          "remoteStatelessTriggerConfirmed": "El emparejamiento de mando/botón encontró evidencias fiables de disparo.",
          "doorMissingSecondState": "Emparejamiento de puerta incompleto. RUBISE solo detectó un estado fiable de la puerta, así que no se guardó como sensor de puerta/contacto de confianza.",
          "doorSemanticMappingAmbiguous": "La asignación del estado de la puerta es ambigua. Confirma los lados de abierto/cerrado antes de fiarte de él como sensor de puerta/contacto.",
          "doorSecondSideOnlyAnomaly": "El segundo lado de la puerta solo apareció como anomalía o evidencia que no dispara.",
          "doorNoTriggerAnchor": "El emparejamiento de puerta no encontró ningún código ancla capaz de disparar.",
          "pirLooksTwoState": "Esto se parece más a un sensor de puerta/contacto que a un sensor de movimiento PIR.",
          "pirNoReliableTrigger": "El emparejamiento PIR no encontró ningún código de disparo fiable.",
          "remoteLooksTwoState": "Esto se parece más a un sensor de puerta/contacto que a un mando/botón.",
          "ownerConflict": "El emparejamiento encontró códigos que parecen pertenecer a otro sensor.",
          "duplicateSensor": "El emparejamiento coincidió con un sensor existente.",
          "notEnoughEvidence": "El emparejamiento no reunió suficientes evidencias RF fiables."
        },
        "actions": {
          "tryAgain": "Reintentar emparejar",
          "saveAsUnknown": "Guardar como sensor desconocido / sin estado",
          "saveForReview": "Guardar solo para revisión",
          "confirmSave": "Confirmar y guardar",
          "saveAsPirAnyway": "Guardar como PIR de todos modos",
          "saveAsRemoteAnyway": "Guardar como mando/botón de todos modos"
        },
        "lastPendingConfirmation": "El último emparejamiento está listo para confirmar: {{reason}}",
        "sharedCodesWarning": "También lo usa otro sensor: {{codes}}. Estos códigos nunca disparan este sensor.",
        "openSettings": "Abrir ajustes de RF",
        "signalsHeard": "Señales oídas: {{count}}",
        "failure": {
          "noSignal": "RUBISE no oyó ninguna señal. Comprueba que el módulo RF está en línea, acerca el sensor y vuelve a intentarlo.",
          "tooFew": "RUBISE no oyó suficientes señales claras. Activa el sensor 3 o 4 veces, con unos segundos de separación, y vuelve a intentarlo."
        },
        "doorNow": {
          "question": "¿La puerta está abierta o cerrada ahora mismo?",
          "help": "Así RUBISE sabe qué señal significa abierto y cerrar la puerta nunca parecerá una apertura.",
          "notSure": "No estoy seguro",
          "savedOpen": "Guardado: la puerta está abierta.",
          "savedClosed": "Guardado: la puerta está cerrada."
        }
      },
      "actions": {
        "startPairing": "Iniciar emparejamiento",
        "openSensors": "Abrir sensores",
        "openImportExport": "Abrir importar / exportar",
        "openDiagnostics": "Abrir diagnóstico",
        "openLiveView": "Abrir vista en vivo",
        "openSystemSettings": "Abrir los ajustes de RF Bridge",
        "openDiagnosticsFiltered": "Abrir Diagnóstico",
        "openSensorsFiltered": "Abrir Sensores",
        "openSensor": "Abrir sensor",
        "dismissAllAnomalies": "Descartar todas las anomalías",
        "openSettings": "Abrir ajustes"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Exponer los sensores binarios de RF Bridge",
          "description": "Crea entidades binary_sensor de Home Assistant para los sensores integrados de RF Bridge. Desactívalo si solo quieres que RUBISE gestione internamente los sensores RF.",
          "warningDuplicateAvoidance": "Los sensores de RF Bridge se siguen gestionando en la pestaña RF Bridge en cualquier caso. Desactiva la exposición para evitar filas duplicadas de binary_sensor en Home Assistant."
        },
        "title": "Ajustes de RF Bridge",
        "status": {
          "title": "Estado de ejecución",
          "description": "Estado de solo lectura del entorno de ejecución integrado, la emisión de eventos de compatibilidad externos, los sensores emparejados y las ráfagas conservadas."
        },
        "pairing": {
          "title": "Emparejamiento y conservación",
          "description": "Ajusta la ventana de aprendizaje, el periodo de seguridad para ráfagas tardías y la capacidad de ráfagas de diagnóstico."
        },
        "runtime": {
          "title": "Entorno de ejecución e integraciones externas",
          "description": "Controla la entrada integrada, la emisión de eventos de compatibilidad externos y las entidades opcionales de Home Assistant."
        },
        "description": "Configura la entrada RF integrada, la emisión de eventos de compatibilidad externos, las ventanas de emparejamiento y la capacidad de diagnóstico conservada."
      },
      "disabled": {
        "title": "RF Bridge está desactivado",
        "description": "Los sensores RF y el diagnóstico guardados siguen disponibles. Para emparejar y para la ingesta en vivo hay que activar el entorno de ejecución integrado de RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Batería baja",
        "tamper": "Sabotaje",
        "supervision": "Supervisión",
        "status": "Código de estado",
        "unknownSecondary": "Código secundario desconocido",
        "other": "Otro código",
        "associated": "Código asociado",
        "trigger": "Código de disparo",
        "unknownCompanion": "Código acompañante desconocido",
        "possibleCompanion": "Posible código acompañante",
        "possibleStatusCompanion": "Posible código de estado / acompañante",
        "possibleBatteryStatusCompanion": "Posible acompañante de batería/estado",
        "possibleTamperStatusCompanion": "Posible acompañante de sabotaje/estado"
      },
      "help": {
        "actions": {
          "openPairing": "Abrir Emparejamiento",
          "openSensors": "Abrir Sensores",
          "openDiagnostics": "Abrir Diagnóstico",
          "openSystem": "Abrir los ajustes del sistema",
          "openImportExport": "Abrir Importar / Exportar"
        },
        "registry": {
          "services": "Servicios de RF Bridge",
          "sensorTypes": "Tipos de sensores RF gestionados",
          "warningCategories": "Categorías de advertencias de diagnóstico",
          "compatibilityEvents": "Eventos de compatibilidad opcionales",
          "anomalyActions": "Acciones de revisión de anomalías disponibles",
          "pairingProfiles": "Perfiles de emparejamiento admitidos por esta versión"
        },
        "sections": {
          "setup": {
            "title": "Configuración inicial",
            "points": {
              "1": "Conecta y valida en Home Assistant el receptor o el puente de ESPHome.",
              "2": "Activa RF Bridge integrado en los ajustes del sistema.",
              "3": "Elige si los eventos de compatibilidad independientes deben consumirse durante la migración.",
              "4": "Evita ejecutar flujos autoritativos duplicados que ingieran dos veces la misma trama.",
              "5": "Abre Diagnóstico y confirma que llegan observaciones antes de empezar a emparejar."
            },
            "summary": "Activa un único entorno de ejecución autoritativo y comprueba que la recepción RF sea limpia.",
            "intro": "Empieza por la recepción del hardware, luego activa el gestor integrado y solo después empareja los sensores de alarma."
          },
          "pairing": {
            "title": "Guía de emparejamiento",
            "points": {
              "1": "Contacto de puerta: empieza con la puerta cerrada, inicia el emparejamiento de Contacto de puerta y luego ábrela y ciérrala varias veces.",
              "2": "PIR: deja que se estabilice, inicia el emparejamiento de Movimiento PIR y luego genera varias activaciones de movimiento separadas.",
              "3": "Mando: inicia el emparejamiento de Mando / Otro y pulsa repetidamente solo el botón deseado.",
              "4": "Revisa los códigos de disparo principales y las evidencias secundarias o de estado antes de confirmar.",
              "5": "Se rechaza una firma duplicada porque una misma identidad RF no puede pertenecer con seguridad a dos registros.",
              "6": "Si la captura tiene ruido o es ambigua, cancela y repite en lugar de forzar una asignación."
            },
            "summary": "Captura acciones físicas deliberadas y repetidas dentro de una ventana de emparejamiento acotada.",
            "intro": "Empareja un dispositivo cada vez en un entorno RF tranquilo y usa el perfil correspondiente."
          },
          "anomalies": {
            "title": "Revisión de anomalías",
            "points": {
              "1": "Asocia solo evidencias de sabotaje, supervisión o estado que se entiendan bien.",
              "2": "Descartar oculta una anomalía revisada; no hace que el código pueda disparar.",
              "3": "Desasocia un código cuando evidencias posteriores muestren que no pertenece al sensor.",
              "4": "Repite las pruebas controladas tras cualquier cambio del modelo."
            },
            "intro": "Las anomalías son observaciones que todavía no encajan con seguridad en el modelo aprendido.",
            "summary": "Clasifica o descarta evidencias sin ascenderlas por accidente a disparador de alarma."
          },
          "troubleshooting": {
            "title": "Solución de problemas",
            "summary": "Localiza los fallos revisando en orden el transporte, la propiedad, el aprendizaje y la política.",
            "points": {
              "1": "Sin actividad: verifica la alimentación del receptor, los registros, la frecuencia, la compatibilidad del protocolo, la antena y la configuración de ingesta.",
              "2": "El emparejamiento no encuentra nada: acércate, aumenta las repeticiones deliberadas y reduce el tráfico RF cercano.",
              "3": "Duplicado rechazado: localiza al propietario existente en lugar de crear un segundo registro.",
              "4": "Reconocido pero sin alarma: revisa la autoridad de disparo, el estado activado del sensor, la zona, el modo y el estado actual de la alarma.",
              "5": "Estado de abierto/cerrado equivocado: repite pruebas direccionales limpias y revisa las evidencias de asignación.",
              "6": "Demasiadas anomalías: comprueba el ruido del receptor y la colocación del hardware antes de clasificar códigos a mano."
            },
            "intro": "Empieza por el receptor y avanza a lo largo del flujo en lugar de cambiar varios ajustes a la vez."
          },
          "esphome": {
            "title": "Relación con ESPHome",
            "points": {
              "1": "Usa el servicio de ingesta RF documentado de RUBISE o el puente de eventos admitido.",
              "2": "Guarda los secretos en la configuración de ESPHome/Home Assistant, nunca en el diagnóstico ni en las exportaciones de RF.",
              "3": "Valida el YAML de ESPHome generado antes de flashear y prueba la recepción antes de activar zonas de alarma."
            },
            "summary": "ESPHome puede transportar observaciones RF; RUBISE sigue siendo la autoridad de reconocimiento.",
            "intro": "Un receptor ESPHome puede exponer los datos capturados a Home Assistant y a RUBISE sin tomar decisiones sobre la alarma."
          },
          "what": {
            "title": "Qué hace RF Bridge",
            "summary": "Conecta sensores comunes de 433 MHz con el flujo de alarma gestionado de RUBISE.",
            "points": {
              "1": "Úsalo con contactos de puerta compatibles, sensores de movimiento PIR, mandos y dispositivos RF unidireccionales similares.",
              "2": "La RF suele carecer de autenticación y ser unidireccional. Trátala como una entrada de alarma, no como prueba de identidad.",
              "3": "RF Bridge no sustituye a los usuarios, las zonas, los modos, el gestor de sensores ni la máquina de estados de la alarma."
            },
            "intro": "El RF Bridge integrado recibe observaciones de radio, agrupa ráfagas, reconoce los dispositivos emparejados y emite actividad de sensores normalizada."
          },
          "sensorManagement": {
            "title": "Gestión de los sensores RF",
            "points": {
              "1": "Un registro de sensor RF emparejado guarda los metadatos de reconocimiento y aprendizaje.",
              "2": "Un registro del gestor de sensores controla el nombre, el tipo, el estado activado, la zona y el comportamiento de la alarma.",
              "3": "Un binary_sensor opcional de Home Assistant es una proyección de comodidad, no la fuente de verdad de la RF.",
              "4": "Eliminar o desactivar una capa no implica que se haya quitado todas las demás."
            },
            "summary": "Conoce la diferencia entre los registros RF emparejados, los sensores gestionados y las entidades de HA.",
            "intro": "El registro de RF Bridge es el dueño de la identidad de radio; el gestor de sensores es el dueño de la configuración orientada a la alarma."
          },
          "edgeCases": {
            "title": "Casos límite importantes",
            "points": {
              "1": "Una sola acción física suele crear muchas tramas duplicadas; es normal que se suprima la ráfaga.",
              "2": "Las tramas de batería o de supervisión pueden llegar sin que nadie haga nada.",
              "3": "Una trama de cierre perdida puede dejar desactualizado el estado proyectado del contacto hasta la siguiente observación.",
              "4": "Dos dispositivos con identificadores que se solapan no deben tener asignada una propiedad en conflicto.",
              "5": "Las interferencias deliberadas, la repetición de señales, las interferencias o una batería agotada pueden impedir una recepción fiable."
            },
            "intro": "Los dispositivos RF sencillos tienen limitaciones reales que la configuración no puede eliminar del todo.",
            "summary": "Prevé tramas duplicadas, mensajes de batería, interferencias e incertidumbre del estado en enlaces unidireccionales."
          },
          "security": {
            "title": "Seguridad y privacidad",
            "points": {
              "1": "No uses un mando o un sensor RF como único factor de identidad para autorizar un desarmado sensible.",
              "2": "Usa el PIN, el llavero u otras credenciales gestionadas a través del flujo normal de autorización de RUBISE.",
              "3": "Nunca publiques códigos RF sin procesar, credenciales, PIN ni firmas del hogar en capturas de pantalla o registros públicos.",
              "4": "Limita la exposición de los eventos de compatibilidad y protege Home Assistant, MQTT, ESPHome y el acceso a la red.",
              "5": "Conserva una copia de seguridad probada y revisa la actividad RF inusual antes de confiar en asignaciones nuevas."
            },
            "intro": "La mayoría de los sensores de 433 MHz de bajo coste no ofrecen una autenticación ni una confidencialidad sólidas.",
            "summary": "Trata la RF como una entrada observable y repetible, y mantén las evidencias sensibles fuera de la interfaz habitual."
          },
          "frequency": {
            "title": "Compatibilidad con 433 MHz",
            "summary": "La frecuencia por sí sola no garantiza la compatibilidad del protocolo.",
            "points": {
              "1": "Confirma la frecuencia del dispositivo y la normativa local de radio antes de comprar el hardware.",
              "2": "Puede que los productos cifrados, de código variable, bidireccionales o propietarios no se puedan aprender.",
              "3": "El alcance depende de las antenas, las paredes, las interferencias, las baterías y la colocación del receptor."
            },
            "intro": "Un receptor debe admitir la modulación y el protocolo que produce el sensor físico."
          },
          "zonesModes": {
            "title": "Zonas y modos armados",
            "points": {
              "1": "Asigna el sensor gestionado a la zona prevista tras el emparejamiento.",
              "2": "Incluye o excluye esa zona en cada modo armado de forma deliberada.",
              "3": "Usa la actividad en vivo y una prueba de armado controlada para verificar el recorrido completo."
            },
            "summary": "Primero se reconoce; la política actual de la alarma decide la consecuencia.",
            "intro": "Una activación RF válida puede bloquearse a propósito por la configuración de zonas y modos."
          },
          "architecture": {
            "title": "Cómo llegan los datos a RUBISE",
            "intro": "RUBISE separa el transporte de radio del reconocimiento y de la autorización de la alarma.",
            "points": {
              "1": "Un receptor captura una trama y una integración de confianza reenvía una observación normalizada.",
              "2": "RF Bridge agrupa las tramas repetidas en ráfagas y las asocia con un sensor emparejado que les pertenece.",
              "3": "Un evento reconocido entra en el gestor de sensores, donde se aplica la política de zonas y modos.",
              "4": "Las tramas RF sin procesar no deben llamar directamente a transiciones de la alarma ni saltarse el flujo de sensores gestionados."
            },
            "summary": "Del receptor a ESPHome o a la integración, y después al reconocimiento, al gestor de sensores y a la lógica de la alarma."
          },
          "testing": {
            "title": "Lista de comprobación de pruebas seguras",
            "points": {
              "1": "Mantén la alarma desarmada y confirma que el receptor ve el dispositivo físico.",
              "2": "Empareja un dispositivo y verifica su nombre, su tipo y la propiedad de su firma.",
              "3": "Usa la actividad en vivo para probar cada estado o activación de movimiento previstos.",
              "4": "Confirma que el tráfico acompañante o de estado no está marcado como capaz de disparar.",
              "5": "Asigna la zona correcta y verifica que está incluida en el modo armado previsto.",
              "6": "Haz una prueba de armado controlada con un método autorizado de desarmado a mano."
            },
            "intro": "Una captura de radio correcta por sí sola no es una prueba de alarma completa.",
            "summary": "Verifica la recepción, el reconocimiento, la política y el comportamiento de la alarma capa por capa."
          },
          "diagnostics": {
            "title": "Diagnóstico y advertencias",
            "points": {
              "1": "«Abierto/cerrado aún sin saber» y sin ancla de disparo indican un aprendizaje incompleto.",
              "2": "Bloqueado por modo significa que el reconocimiento tuvo éxito, pero la política de la alarma impidió un disparo.",
              "3": "Filtrado suele indicar una ráfaga duplicada o tráfico acompañante que no dispara.",
              "4": "Requiere revisión, anomalía y evidencia de códigos exigen una interpretación humana deliberada.",
              "5": "Descarga el diagnóstico para el soporte, pero trata el archivo como metadatos sensibles del hogar."
            },
            "summary": "Lee las evidencias, las supresiones y los bloqueos de política sin exponer las señales sin procesar del hogar.",
            "intro": "El diagnóstico explica la calidad del reconocimiento y por qué una observación llegó o no a convertirse en una activación."
          },
          "sensorBehavior": {
            "title": "Comportamiento de los sensores y aprendizaje",
            "points": {
              "1": "Los códigos principales identifican la evidencia de activación aprendida durante un emparejamiento deliberado.",
              "2": "Los códigos secundarios pueden representar batería, sabotaje, supervisión, estado o tráfico acompañante desconocido.",
              "3": "El aprendizaje mejora con observaciones reales, limpias y repetidas.",
              "4": "Restablece el aprendizaje solo cuando la evidencia esté obsoleta o un cambio deliberado de hardware lo exija."
            },
            "summary": "Las observaciones repetidas separan la evidencia de disparo del tráfico de batería, sabotaje y supervisión.",
            "intro": "Muchos sensores RF transmiten varios códigos relacionados; no todos los códigos propios deben activar la alarma."
          },
          "doorMapping": {
            "title": "Asignación de puerta abierta y cerrada",
            "summary": "El estado de la puerta necesita evidencia direccional fiable.",
            "points": {
              "1": "Haz ciclos deliberados de apertura y cierre durante el emparejamiento y evita mover otros dispositivos RF.",
              "2": "«Abierto/cerrado aún sin saber» significa que RUBISE reconoce el sensor, pero no qué señal significa abierto.",
              "3": "No fuerces manualmente una asignación de estado a partir de una sola observación.",
              "4": "Prueba ambas transiciones en la actividad en vivo antes de fiarte del historial de abierto/cerrado."
            },
            "intro": "Un contacto emparejado puede reconocerse antes de que RUBISE sepa con certeza qué observación significa abierto o cerrado."
          },
          "importExport": {
            "title": "Importación, exportación y recuperación",
            "summary": "Valida los cambios del registro antes de aplicarlos.",
            "points": {
              "1": "Exporta antes de un mantenimiento importante del registro RF.",
              "2": "Valida una importación y revisa las firmas seguras, duplicadas y en conflicto.",
              "3": "Añadir seguros es la opción prudente por defecto; Sustituir conflictos y Sustitución completa requieren una revisión deliberada.",
              "4": "Las importaciones no sustituyen una prueba física controlada tras la restauración."
            },
            "intro": "Las exportaciones conservan la configuración de los sensores emparejados para migrar y recuperar; las importaciones pueden entrar en conflicto con la propiedad actual."
          },
          "binarySensors": {
            "title": "Sensores binarios opcionales de Home Assistant",
            "points": {
              "1": "Estas entidades reflejan el estado de RF gestionado y son opcionales.",
              "2": "Desactivarlas no desactiva el reconocimiento RF interno de RUBISE.",
              "3": "No devuelvas la entidad proyectada a RUBISE como un origen de alarma duplicado."
            },
            "intro": "RUBISE puede crear entidades binary_sensor de HA para los sensores RF integrados.",
            "summary": "Expón los estados reconocidos para paneles de control y automatizaciones sin crear una segunda vía de alarma."
          },
          "triggerAuthority": {
            "title": "Propiedad frente a autoridad de disparo",
            "points": {
              "1": "El emparejamiento demuestra que los códigos pertenecen a un registro de sensor RF.",
              "2": "Los códigos capaces de disparar son un subconjunto más reducido, respaldado por evidencia de activación.",
              "3": "Los códigos acompañantes que no disparan pueden actualizar el diagnóstico sin emitir una activación.",
              "4": "Siguen aplicándose el estado activado del sensor, la inclusión en la zona, el modo de armado, las anulaciones y el estado de la alarma."
            },
            "summary": "Un código reconocido no tiene permiso automático para disparar.",
            "intro": "La asociación no concede autoridad de disparo. RUBISE exige una evidencia de disparo aprendida de forma explícita y la política normal de la alarma."
          },
          "compatibility": {
            "title": "Eventos de compatibilidad externos",
            "summary": "Publica la actividad RF integrada validada para automatizaciones y otras integraciones.",
            "points": {
              "1": "Activa la emisión solo cuando una automatización o integración de confianza necesite el contrato público de eventos.",
              "2": "Los nombres de los eventos se mantienen estables: rf_bridge_burst, rf_bridge_frame, sensor, battery y los resultados de emparejamiento.",
              "3": "Cada evento emitido lleva marcas de origen integrado y campos normalizados.",
              "4": "Trata los valores RF y los identificadores de sensor como telemetría privada del hogar."
            },
            "intro": "Los eventos de compatibilidad externos son eventos opcionales de solo salida. RUBISE nunca trata como entrada RF los eventos rf_bridge_* lanzados externamente."
          },
          "advanced": {
            "title": "Modo avanzado y referencia de servicios",
            "points": {
              "1": "Usa los servicios para la ingesta controlada, el emparejamiento, la exportación/importación, el anuncio de arranque y el restablecimiento del aprendizaje.",
              "2": "Las llamadas a servicios siguen validando los datos y pasan por el gestor de RF Bridge.",
              "3": "Evita editar firmas a mano salvo que hayas capturado y verificado el comportamiento físico."
            },
            "summary": "Usa las herramientas de bajo nivel solo cuando el flujo guiado normal no sea suficiente.",
            "intro": "El modo avanzado muestra controles de evidencias y de mantenimiento; no relaja las reglas de seguridad de la alarma."
          }
        },
        "backToOverview": "Volver al resumen",
        "context": {
          "what": {
            "title": "¿Nuevo en RF Bridge?",
            "description": "Revisa la arquitectura, la configuración inicial y los límites de seguridad antes de emparejar."
          },
          "diagnostics": {
            "title": "Convierte las advertencias en acciones seguras",
            "description": "Usa las evidencias y la revisión de anomalías sin ascender códigos RF dudosos."
          },
          "pairing": {
            "title": "Empareja con una secuencia de prueba deliberada",
            "description": "Consulta los pasos de emparejamiento de cada sensor, las capturas esperadas y el tratamiento de duplicados."
          },
          "sensorManagement": {
            "title": "Entiende la propiedad y la autoridad de disparo",
            "description": "Descubre en qué se diferencian los registros emparejados, los sensores gestionados, las zonas, los modos y las entidades de HA opcionales."
          },
          "importExport": {
            "title": "Haz copias de seguridad sin importar conflictos peligrosos",
            "description": "Revisa la validación, las estrategias de fusión y lo que contiene una exportación de RF."
          },
          "openGuide": "Abrir la guía relacionada",
          "settings": {
            "title": "Configura el entorno de ejecución integrado",
            "description": "Activa desde esta vista de ajustes dedicada el procesamiento RF, los eventos de compatibilidad, las entidades de Home Assistant y la conservación del emparejamiento."
          }
        },
        "safetyTitle": "Límite de seguridad",
        "snapshot": {
          "paired": "Sensores RF emparejados",
          "binarySensors": "Sensores binarios de HA",
          "runtime": "Entorno de ejecución integrado",
          "compatEvents": "Emisión de eventos heredados",
          "bursts": "Ráfagas de diagnóstico guardadas",
          "externalEvents": "Compatibilidad con eventos independientes"
        },
        "loading": "Cargando la guía de RF Bridge...",
        "jumpLabel": "Ir a la sección de ayuda de RF Bridge",
        "title": "Guía de configuración y seguridad de RF Bridge",
        "snapshotTitle": "Instantánea de la instalación actual",
        "snapshotUnavailable": "Instantánea en vivo de RF Bridge no disponible",
        "loadFailed": "No se pudo cargar la vista de Ayuda.",
        "snapshotUnavailableHelp": "La guía sigue disponible. No se pudieron cargar los metadatos de ejecución y no se cambió ningún comportamiento de RF.",
        "snapshotDescription": "Recuentos e interruptores del registro actual de RF Bridge, sin datos privados. Aquí nunca se muestran los códigos RF sin procesar.",
        "failureIsolation": "El emparejamiento, el reconocimiento y el funcionamiento de la alarma de RF Bridge no se ven afectados. Reintenta cargar la guía o sigue usando las demás pestañas.",
        "description": "Descubre cómo llegan a RUBISE los dispositivos de 433 MHz, cómo emparejar sensores de forma segura, cómo interpretar el diagnóstico y cómo probar sin debilitar las protecciones de la alarma.",
        "safetySummary": "Las tramas RF sin procesar no deben saltarse el gestor de emparejamiento y reconocimiento de RF Bridge. El emparejamiento identifica la propiedad; las comprobaciones normales del gestor de sensores, de la zona, del modo y de la alarma siguen decidiendo si un evento puede disparar la alarma.",
        "eventsOutputOnly": "Estos eventos son solo de salida. RUBISE no actúa sobre los eventos rf_bridge_* que lanzan otros sistemas.",
        "eventField": "Campo",
        "eventFieldType": "Tipo",
        "eventFieldRequired": "Obligatorio"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Uno de estos códigos RF ya pertenece a otro sensor, así que no se guardó. Abre ese sensor o vuelve a emparejar."
      }
    },
    "esphome": {
      "title": "Gestor de ESPHome",
      "yamlBuilder": "Generador de YAML",
      "devices": "Dispositivos gestionados",
      "managedDevices": "Dispositivos ESPHome gestionados",
      "discoveryResults": "Resultados del descubrimiento",
      "relay": "Relé",
      "stateChecker": "Comprobador de estado",
      "alarmPanel": "Panel de alarma",
      "manager": {
        "intro": "Añade dispositivos ESPHome que ya estén conectados a Home Assistant, asígnales su función en RUBISE Home Alarm e inspecciona los servicios específicos de cada función que se generan para ellos.",
        "discoveryHint": "El descubrimiento es voluntario. Los dispositivos detectados nunca se gestionan hasta que los añadas.",
        "discovering": "Descubriendo...",
        "discover": "Descubrir ESPHome",
        "reloadBridge": "Recargar el puente",
        "addManually": "Añadir manualmente",
        "noManagedDevices": "Todavía no hay dispositivos ESPHome gestionados. Usa el descubrimiento o añade un dispositivo manualmente.",
        "discoveryIntro": "Los dispositivos ESPHome se detectan a partir de los registros de dispositivos y entidades de Home Assistant. La deducción de la función es prudente; revisa o sustituye la función antes de guardar.",
        "noDiscoveryResults": "No se encontró ningún dispositivo ESPHome. Aun así puedes añadir un dispositivo manualmente con el prefijo de nodo/servicio de ESPHome.",
        "availableEntities": "Entidades disponibles",
        "alreadyManaged": "Ya gestionado",
        "addDevice": "Añadir dispositivo ESPHome gestionado",
        "editDevice": "Editar dispositivo ESPHome gestionado",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnóstico",
            "refresh": "Actualizar estado",
            "openBuilder": "Abrir el generador de firmware",
            "openStage2": "Abrir el firmware de la fase 2",
            "reviewUnprotected": "Revisar el modo sin protección"
          },
          "permission": {
            "enabled": "Activado",
            "disabled": "Desactivado",
            "unknown": "Sin verificar"
          },
          "registration": {
            "ready": "Registradas",
            "unknown": "Sin verificar",
            "pending": "Registro pendiente"
          },
          "labels": {
            "readinessReason": "Preparación",
            "actionRegistration": "Acciones necesarias",
            "haPermission": "Permiso de acciones de HA",
            "lastManifest": "Último manifiesto de firmware"
          },
          "stage": "fase {{stage}}",
          "grow": {
            "ready": "Inicializado",
            "unknown": "Sin verificar",
            "failed": "Falló la inicialización"
          },
          "methods": {
            "unknown": "Sin informar",
            "enhanced_github": "Mejorado desde GitHub",
            "native_two_flash": "Nativo con dos flasheos",
            "unprotected_native": "Nativo sin protección",
            "enhanced_local_copy": "Mejorado desde copia local"
          },
          "notObserved": "No observado",
          "readiness": {
            "unknown": "Preparación desconocida"
          },
          "refreshing": "Actualizando el estado de la huella dactilar…",
          "statusRefreshed": "Preparación de la huella dactilar actualizada.",
          "title": "Seguridad y preparación de la huella dactilar",
          "openingBuilder": "Abriendo la definición de firmware vinculada…",
          "statusRefreshFailed": "No se pudo actualizar la preparación de la huella dactilar.",
          "builderUnavailable": "No hay ninguna definición exacta del generador de YAML vinculada a este lector.",
          "help": "El gestor de ESPHome es responsable del firmware y de la seguridad física del módulo. El gestor de credenciales es responsable de las vinculaciones de usuarios y del registro."
        },
        "modern": {
          "notLinked": "Sin vincular",
          "relayTransport": {
            "healthy": "En buen estado",
            "disconnected": "Desconectado",
            "unknown": "Sin sondeo observado",
            "transport_unconfirmed": "Transporte sin confirmar",
            "application_error": "Ruta de Home Alarm no disponible"
          },
          "groups": {
            "credential_reader": "Lectores de credenciales",
            "relay": "Relés",
            "alarm_panel": "Paneles de alarma",
            "other": "Otros dispositivos",
            "state_checker": "Comprobadores de estado"
          },
          "availability": {
            "online": "En línea",
            "unavailable": "No disponible",
            "waiting": "En espera"
          },
          "actions": {
            "details": "Detalles",
            "copy": "Copiar",
            "testReader": "Probar el lector",
            "more": "Más acciones",
            "toggle": "Activar o desactivar {{name}}"
          },
          "sections": {
            "removed": "Dispositivos quitados",
            "suppressed": "Descubrimientos suprimidos"
          },
          "discovery": {
            "reachable": "Accesible",
            "unknownRole": "Función desconocida",
            "prefixConflict": "Conflicto de prefijo",
            "noLiveEntities": "Sin entidades en vivo",
            "addressConflict": "Conflicto de dirección de HA",
            "resolveFirst": "Resuélvelo antes en HA",
            "cleanupCandidate": "Candidato a limpieza en HA",
            "identityChanged": "La identidad del nodo cambió",
            "conflictHelp": "RUBISE no lo volverá a vincular automáticamente. Resuelve primero en Home Assistant la entrada de ESPHome en conflicto."
          },
          "drawer": {
            "overview": "Resumen",
            "diagnostics": "Diagnóstico",
            "entities": "Entidades",
            "services": "Servicios",
            "navigation": "Detalles del dispositivo"
          },
          "labels": {
            "role": "Función",
            "state": "Estado",
            "origin": "Origen",
            "availability": "Disponibilidad",
            "entities": "Entidades",
            "services": "Servicios",
            "node": "Nodo de ESPHome",
            "lastEvent": "Último evento",
            "lastProbe": "Último sondeo",
            "haDevice": "Dispositivo de Home Assistant",
            "capabilities": "Capacidades",
            "profile": "Perfil de la función",
            "probeResult": "Resultado del sondeo",
            "readerChannel": "Canal del lector",
            "relayTransport": "Transporte del relé",
            "credentialClass": "Clase de credencial",
            "inputs": "Entradas de credenciales",
            "lastActivity": "Última actividad segura",
            "lastProbeSuccess": "Último sondeo correcto",
            "bootAnnouncement": "Anuncio de arranque",
            "transport": "Transporte de la API nativa",
            "synchronization": "Sincronización del estado",
            "pendingReboot": "Motivo del reinicio pendiente",
            "recoveryLevel": "Nivel de espera de recuperación"
          },
          "manual": "Manual",
          "deviceCountOne": "1 dispositivo",
          "deviceCount": "{{count}} dispositivos",
          "deviceCount_one": "{{count}} dispositivo",
          "unknownNode": "Nodo desconocido",
          "outgoingServices": "De Home Assistant a ESPHome",
          "navigation": "Vistas del gestor de ESPHome",
          "incomingServices": "De ESPHome a Home Alarm",
          "health": {
            "online": "Conectado a Home Assistant.",
            "fingerprintReady": "El lector de huellas dactilares está listo.",
            "disabled": "El dispositivo está desactivado en RUBISE.",
            "waiting": "Esperando el estado de una entidad vinculada.",
            "fingerprintAction": "La seguridad de la huella dactilar requiere atención.",
            "firmwareAction": "El firmware de la huella dactilar requiere atención.",
            "unavailable": "Ahora mismo no hay ninguna entidad vinculada disponible."
          },
          "subtitle": "{{count}} dispositivos gestionados",
          "subtitle_one": "{{count}} dispositivo gestionado",
          "copied": "Copiado al portapapeles.",
          "sectionHelp": {
            "removed": "Excluidos del descubrimiento.",
            "discovered": "Candidatos encontrados en Home Assistant.",
            "suppressed": "El redescubrimiento automático está bloqueado."
          },
          "entitySummary": "{{count}} entidades de Home Assistant vinculadas",
          "entitySummary_one": "{{count}} entidad de Home Assistant vinculada",
          "notObserved": "No observado desde el reinicio",
          "noEntities": "No hay entidades de Home Assistant vinculadas.",
          "serviceCount": "{{incoming}} entrantes · {{outgoing}} salientes",
          "copyFailed": "No se pudo copiar al portapapeles.",
          "noOutgoingServices": "No hay servicios salientes para esta función.",
          "noIncomingServices": "No hay servicios entrantes para esta función.",
          "noFingerprint": "Este lector no anuncia la capacidad de huella dactilar.",
          "noReaderDiagnostics": "No hay diagnóstico específico de lector para la función de este dispositivo.",
          "bootAnnouncement": {
            "pending": "Pendiente",
            "received": "Recibido"
          },
          "synchronization": {
            "pending": "Pendiente",
            "ready": "Listo",
            "unavailable": "No disponible",
            "unknown": "No observado"
          },
          "transportHealthySyncUnavailable": "Transporte en buen estado, sincronización de estado no disponible.",
          "form": {
            "role": "Función",
            "chooseRole": "Elegir función",
            "deviceLabel": "Etiqueta del dispositivo",
            "haDeviceId": "ID de dispositivo de HA",
            "noBuilderLink": "Sin vínculo con el generador",
            "bridgeBehavior": "Comportamiento del puente",
            "credentialReader": "Lector de credenciales",
            "entityIds": "IDs de entidades vinculadas",
            "suggestedRole": "Función sugerida: {{role}}.",
            "node": "Nodo / prefijo de servicio de ESPHome",
            "builderModule": "Módulo del generador de YAML vinculado",
            "deviceLabelHelp": "Nombre descriptivo que solo se muestra en Home Alarm.",
            "roleRequired": "Elige una función de dispositivo gestionado antes de guardar.",
            "nodeHelp": "Se usa para construir nombres de servicio como node_alarm_state_update.",
            "roleHelp": "Controla el perfil de servicios entrantes y salientes que se genera.",
            "haDeviceIdHelp": "ID opcional del dispositivo en el registro. El descubrimiento lo rellena automáticamente cuando está disponible.",
            "entityIdsHelp": "Entidades opcionales separadas por comas que se usan como contexto y para futuras deducciones de capacidades.",
            "builderModuleHelp": "Solo una relación opcional. El YAML del generador y la gestión del dispositivo en vivo siguen siendo independientes.",
            "bridgeBehaviorHelp": "Los servicios entrantes de armado y desarmado de ESPHome usan la vía normal de alarma de Home Assistant con el código o PIN indicado. Nunca se saltan las comprobaciones de PIN ni de bloqueo."
          },
          "purge": {
            "title": "Purgar {{name}}",
            "resetSecurity": "Restablecer la seguridad del módulo",
            "keepSecurityHelp": "Sin este restablecimiento, el módulo sigue bloqueado. RUBISE conserva su contraseña para que se pueda volver a añadir el módulo.",
            "deleteSlot": "Eliminar una ranura de plantilla",
            "deleteAll": "Eliminar todas las plantillas de huellas dactilares",
            "warning": "Elimina de forma permanente esta configuración de ESPHome. Las credenciales de huellas dactilares de esta instancia del dispositivo se revocan de inmediato. La limpieza del hardware se ejecuta ahora cuando es posible y queda pendiente para el dispositivo retirado exacto cuando está sin conexión."
          },
          "confirm": {
            "restore": "¿Restaurar {{name}}?",
            "rediscovery": "¿Permitir el redescubrimiento de {{name}}?",
            "remove": "¿Quitar {{name}} del gestor de ESPHome? Se revocarán sus servicios de RUBISE y la autoridad de credenciales derivada, pero se conserva el historial y el dispositivo se puede restaurar desactivado."
          },
          "feedback": {
            "reloaded": "Puente ESPHome recargado.",
            "purged": "Dispositivo ESPHome gestionado purgado.",
            "enabled": "Dispositivo activado y puente recargado.",
            "disabled": "Dispositivo desactivado y puente recargado.",
            "rediscoveryAllowed": "Se vuelve a permitir el redescubrimiento automático.",
            "saved": "Dispositivo ESPHome gestionado guardado y puente recargado.",
            "discoveryFound": "El descubrimiento encontró {{count}} dispositivos ESPHome candidatos.",
            "discoveryFound_one": "El descubrimiento encontró {{count}} dispositivo ESPHome candidato.",
            "excluded": "Dispositivo ESPHome gestionado excluido y puente recargado.",
            "restored": "Dispositivo ESPHome gestionado restaurado en estado desactivado.",
            "operationFailed": "La operación del gestor de ESPHome no se completó. Actualiza el estado del dispositivo antes de reintentar.",
            "partialFailure": "La configuración se guardó, pero una operación posterior sigue pendiente o falló. Revisa el estado del dispositivo y vuelve a intentarlo."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Permiso de acciones de HA",
            "expectedFirmware": "Firmware esperado",
            "observedFirmware": "Firmware observado",
            "connection": "Conexión resuelta",
            "connectionEvidence": "Evidencia de la conexión",
            "lastIngressResult": "Resultado de la última entrada",
            "actionRegistered": "Acción RF registrada",
            "lastIngress": "Última entrada RF aceptada",
            "ingressCounts": "Entradas recibidas / aceptadas / rechazadas"
          },
          "actions": {
            "regenerateV3": "Regenerar y flashear la v3",
            "openBuilder": "Abrir el generador de firmware del relé"
          },
          "health": {
            "applicationError": "El viaje de ida y vuelta de la API nativa funciona, pero la ruta RF integrada no está disponible.",
            "firmwareUpdateRequired": "El firmware del relé es incompatible o su artefacto guardado está desactualizado. Regenera y flashea la v3."
          }
        }
      },
      "help": {
        "title": "Ayuda",
        "required": "Obligatorio",
        "optional": "Opcional",
        "sensitive": "Sensible",
        "roles": {
          "alarm_panel": {
            "title": "Panel de alarma",
            "description": "Un dispositivo con teclado/pantalla que recibe actualizaciones en vivo del estado y de la política y solicita intenciones de armado, desarmado, credenciales, emparejamiento y emergencia a través del flujo normal de seguridad de RUBISE."
          },
          "title": "Funciones gestionadas",
          "state_checker": {
            "title": "Comprobador de estado",
            "description": "Un dispositivo de pantalla o de LED de estado que recibe actualizaciones del estado de la alarma, del disparo, de los sensores, del emparejamiento y de SOS. Home Assistant sigue siendo la autoridad."
          },
          "relay": {
            "title": "Puente receptor RF",
            "description": "Recibe actividad de sensores RF sin procesar o normalizada y la reenvía a RUBISE. Esta función no es un controlador genérico de sirena física, estroboscópica o de relé de salida."
          }
        },
        "copyExample": "Copiar ejemplo",
        "builder": {
          "title": "Generador de YAML",
          "description": "El generador de YAML crea una configuración inicial compatible y un contrato de servicios para una placa, una pantalla y una función de RUBISE elegidas.",
          "limit": "No es el panel de ESPHome, ni su compilador, ni su flasheador. Valida el YAML generado en tu instalación de ESPHome, guarda los secretos en los secretos de ESPHome, compílalo y prueba el hardware real antes de fiarte de él.",
          "supportedRoles": "Funciones compatibles",
          "supportedBoards": "Plantillas de placa compatibles",
          "generatorVersion": "Versión del contrato del generador",
          "guideline": "Trata el YAML generado como un ejemplo que funciona, no como el único diseño admitido. El valor del gestor de ESPHome son sus protocolos: servicios por función a través de la API nativa, descubrimiento por firma de servicio, sincronización del estado y de la política, comprobaciones de conexión y la seguridad de comandos de RUBISE. El YAML adaptado o escrito a mano que implemente los mismos servicios se admite de la misma manera."
        },
        "copySuccess": "Ejemplo copiado.",
        "direction": {
          "deviceToRubise": "Del dispositivo a RUBISE",
          "rubiseToDevice": "De RUBISE al dispositivo"
        },
        "manager": {
          "title": "Dispositivos gestionados",
          "description": "Dispositivos gestionados conecta un nodo ESPHome ya registrado en Home Assistant con una función de RUBISE. La función controla qué servicios del nodo registra y llama RUBISE.",
          "discovery": "El descubrimiento solo propone candidatos. Revisa el prefijo del nodo y la función antes de añadir un dispositivo; la deducción de la función es prudente a propósito. Recarga el puente tras cambiar servicios de YAML personalizados."
        },
        "troubleshooting": {
          "title": "Solución de problemas",
          "item2": "Sin actualizaciones de estado: envía status_ping, confirma que el dispositivo está activado y en línea, y revisa los registros de ESPHome y de Home Assistant.",
          "item3": "Comando rechazado: lee command_result; comprueba el estado de la alarma, la disponibilidad del modo, la política de PIN, los permisos y el bloqueo.",
          "item1": "Servicios ausentes: verifica el prefijo del nodo, la función, los servicios de API generados, la recarga del puente y el permiso de acciones de Home Assistant.",
          "item4": "Actividad RF ignorada: confirma la función de receptor RF y envía tramas sin procesar válidas o un evento de sensor normalizado completo.",
          "item7": "Un ejemplo de la Ayuda está desactualizado: usa la lista exacta de servicios en ejecución que se muestra aquí e informa de la versión del esquema con el diagnóstico seguro.",
          "item6": "El YAML generado ya no valida: compara los cambios de la versión de ESPHome y regenera; después vuelve a validar y compilar con ESPHome.",
          "item5": "La pantalla o el teclado se comportan mal: compara con el hardware real la placa, la pantalla, la rotación, las dimensiones, los pines y los ajustes de matriz táctil/de teclas generados."
        },
        "openBuilder": "Abrir el generador de YAML",
        "availableRoles": "Disponible para las funciones",
        "limitations": {
          "title": "Limitaciones actuales",
          "item1": "El gestor de ESPHome no compila, flashea, actualiza ni recupera el firmware de ESPHome.",
          "item3": "La función de receptor RF no ofrece un contrato genérico de relé de salida de alarma física.",
          "item2": "El descubrimiento de funciones y la deducción del hardware son sugerencias, no una prueba del cableado ni de las capacidades.",
          "item4": "El YAML personalizado y los componentes de terceros siguen siendo responsabilidad del administrador y pueden cambiar entre versiones de ESPHome.",
          "item5": "Que se acepte un servicio confirma que RUBISE procesó una solicitud; no demuestra que una pantalla, un zumbador, un lector o un relé físicos hayan actuado correctamente.",
          "item6": "fingerprint_delete_all puede declararse en el YAML generado del panel de alarma como un enlace local de compatibilidad, pero RUBISE no lo llama actualmente a través del contrato de ejecución gestionado."
        },
        "testing": {
          "title": "Flujo de pruebas seguras",
          "step1": "Mantén una vía de recuperación que funcione y haz una copia del YAML desplegado.",
          "step4": "Usa status_ping e inspecciona el estado devuelto antes de probar los controles.",
          "step2": "Valida y compila antes de flashear; las advertencias no son una prueba del hardware.",
          "step3": "Confirma la wifi, la API nativa, el cifrado, la OTA y la sincronización horaria.",
          "step5": "Prueba una sola acción autorizada cada vez, con la alarma desarmada y sin ningún incidente activo.",
          "step6": "Verifica command_result, el Historial, el comportamiento del bloqueo de PIN, el comportamiento de la reconexión y las entradas físicas en el dispositivo real."
        },
        "filterRole": "Filtrar servicios por función",
        "setup": {
          "title": "Tutorial de configuración completa",
          "step1": "Instala ESPHome y añade la integración ESPHome a Home Assistant.",
          "step4": "Valida y compila el YAML en tu instalación de ESPHome antes de flashear el dispositivo.",
          "step2": "Crea un módulo del generador de YAML, elige la función y el hardware compatible y genera el YAML.",
          "step3": "Revisa las sustituciones, los pines, el cableado de la pantalla, el cifrado de la API, la autenticación OTA y los secretos de la wifi.",
          "step7": "Recarga el puente de ESPHome y confirma que los servicios previstos del nodo existen en las Herramientas para desarrolladores de Home Assistant.",
          "step5": "Añade el dispositivo a Home Assistant y activa Permitir que el dispositivo realice acciones de Home Assistant cuando llame a los servicios de RUBISE.",
          "step6": "Abre Dispositivos gestionados, descubre o añade el nodo, verifica su prefijo de servicio y asigna la función correspondiente.",
          "step8": "Prueba primero la sincronización del estado y luego los comandos, con la alarma desarmada y una credencial normal autorizada."
        },
        "serviceReference": {
          "title": "Referencia completa de servicios",
          "description": "Los servicios están acotados al nodo ESPHome. Sustituye <NODE> por el prefijo de servicio configurado. Los servicios del dispositivo a RUBISE los registra RUBISE; los servicios de RUBISE al dispositivo debe declararlos el YAML del dispositivo."
        },
        "filterDirection": "Filtrar servicios por dirección",
        "pinPolicies": "Políticas de PIN de plataformas externas",
        "copyError": "No se pudo copiar el ejemplo.",
        "custom": {
          "title": "Cambiar el YAML generado o personalizado",
          "warning": "Regenera en un archivo aparte y compara los cambios antes de sustituir el YAML desplegado. Vuelve a validar y compilar después de cada cambio de versión de ESPHome, de placa, de framework, de pin, de componente o de esquema de servicios.",
          "description": "Te animamos a adaptar el YAML generado, o a escribir el tuyo, para otras placas, pantallas, teclados, disposiciones o sensores adicionales. Mantén el prefijo del nodo, las claves de servicio, los nombres de campo y los tipos de campo alineados con esta referencia de ejecución: es en lo que se apoya RUBISE. Conserva o vuelve a implementar la lógica generada de recuperación y de protección de huellas dactilares cuando lo reescribas."
        },
        "noFields": "Este servicio no tiene campos de carga.",
        "sync": {
          "title": "Sincronización del estado, la política y los resultados",
          "authority": "Las solicitudes de armado y desarmado entran por la vía normal de comandos de RUBISE. Los permisos de PIN, el bloqueo, la disponibilidad de modos, las reglas del estado disparado y la protección global del estado de armado se aplican antes de que el dispositivo reciba un resultado del comando.",
          "description": "Un ping de estado del dispositivo pide a RUBISE que devuelva el estado actual de la alarma y, en los paneles de alarma, la política actual de comandos/PIN. Las actualizaciones del comprobador de estado y del panel de alarma llevan instantáneas del backend en lugar de crear una segunda máquina de estados de la alarma."
        },
        "contract": {
          "device_policy_sync": "Envía a un panel de alarma los requisitos actuales de PIN y la política de las plataformas externas.",
          "state_sync": "Solicita una instantánea del estado del backend en vivo; los paneles de alarma también reciben la sincronización de la política de comandos.",
          "intent_pipeline": "Dirige la intención de teclado, credencial, emparejamiento, SOS o coacción al flujo de RUBISE correspondiente.",
          "sensor_pipeline": "Dirige las tramas RF sin procesar válidas o la actividad de sensores normalizada al flujo de sensores de RUBISE adecuado.",
          "device_feedback": "Devuelve el resultado del comando del backend para que el dispositivo pueda mostrar si se aceptó, se rechazó, está bloqueado o hubo un error.",
          "event_or_state_update": "Envía al dispositivo un evento o una instantánea del estado con la autoridad del backend. Un fallo en el envío no altera el estado de la alarma.",
          "pairing_event": "Publica una señal de emparejamiento para el flujo de emparejamiento configurado de RUBISE; no crea directamente un sensor de alarma.",
          "command_result": "Ejecuta el flujo normal de comandos de alarma de RUBISE y devuelve un resultado de comando estructurado al dispositivo gestionado de origen cuando es compatible."
        },
        "unavailable": "La Ayuda de ESPHome no está disponible temporalmente. Los dispositivos gestionados y el generador de YAML siguen disponibles.",
        "nativeApiNotice": "Los módulos ESPHome de RUBISE usan la API nativa de ESPHome de Home Assistant. MQTT no es necesario para estos contratos de servicios gestionados.",
        "description": "Configura dispositivos ESPHome para RUBISE, entiende cada función gestionada y usa la referencia completa de servicios de la API nativa.",
        "acceptedValues": "Valores aceptados"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Reloj / SCK",
          "reset": "Reinicio / RST",
          "cs": "Selección de chip / SDA",
          "clockHelp": "Reloj SPI necesario para el RC522.",
          "mosiHelp": "Salida del controlador hacia el lector.",
          "misoHelp": "Salida del lector hacia el controlador.",
          "resetHelp": "Opcional. Normalmente IRQ se deja sin conectar.",
          "csHelp": "El pin del RC522 marcado como SDA es la selección de chip SPI, no el SDA de I²C."
        },
        "spi": {
          "title": "Bus SPI del RC522",
          "useBoardDefaults": "Usar los pines SPI recomendados para esta placa",
          "custom": "Modo SPI personalizado: hay que seleccionar el reloj, MOSI y MISO.",
          "resolved": "Resuelto a partir de la placa seleccionada: reloj {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Esta placa personalizada no tiene valores SPI conocidos por defecto. Desactiva los valores por defecto de la placa y elige los tres pines SPI."
        },
        "enable": "Activar el lector RFID/NFC RC522",
        "powerWarning": "Alimenta el RC522 solo a 3,3 V. Conectarlo a 5 V puede dañar el lector.",
        "description": "El RC522 necesita un bus SPI completo. El reloj, MOSI y MISO provienen por defecto del perfil de placa seleccionado."
      },
      "gpioPlanner": {
        "planning": "Planificando…",
        "auto": "Automático",
        "removeButton": "Quitar botón",
        "displayEnable": "Activar la pantalla",
        "moveUp": "Subir botón",
        "hold3": "Mantener 3–5 segundos",
        "moveDown": "Bajar botón",
        "risky": "Pines de riesgo: {details}.",
        "custom": "Asignación personalizada",
        "hold5": "Mantener 5–10 segundos",
        "ledEnable": "Activar los LED de estado",
        "addButton": "Añadir botón físico",
        "press": "Pulsar (menos de 3 segundos)",
        "hold10": "Mantener 10 segundos o más",
        "shared": "{source}; línea del bus {bus} compartida.",
        "unverified": "Pines de placa sin verificar: {details}.",
        "applied": "Se aplicó un plan de GPIO sin conflictos.",
        "extendedTitle": "Uso una placa con GPIO adicionales",
        "resolve": "Resolver conflictos / Reaplicar recomendaciones",
        "displayHelp": "Desactívalo en paneles con solo botones, solo credenciales o sin pantalla.",
        "ledHelp": "Desactívalo cuando el panel no tenga ningún indicador de estado discreto ni RGB.",
        "insufficient": "Los módulos seleccionados necesitan más GPIO; revisa las asignaciones indicadas.",
        "buttonLimit": "Hasta ocho botones. Cada pulsación prolongada completada ejecuta exactamente una acción por duración al soltar.",
        "capacity": "No queda ningún GPIO seguro para {roles}. Desactiva un módulo, reduce el tamaño del teclado o configura abajo una placa más grande.",
        "extendedHelp": "Permite introducir a mano GPIO0–GPIO99 fuera del perfil de ESP32 clásico seleccionado. No permite cableado duplicado fuera de un bus ni asignaciones conocidas como eléctricamente no válidas."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Copiado",
          "copyYaml": "Copiar YAML",
          "copyKey": "Copiar clave",
          "download": "Descargar",
          "title": "YAML generado",
          "downloadStageOne": "Descargar fase 1",
          "downloadStageTwo": "Descargar fase 2",
          "copyStageOne": "Copiar el YAML de la fase 1",
          "copyStageTwo": "Copiar el YAML de la fase 2",
          "stageOneTitle": "Fase 1: cambiar la contraseña del módulo",
          "savedApiKey": "Clave de cifrado de la API guardada para este YAML",
          "stageTwoTitle": "Fase 2: reconectar con la nueva contraseña",
          "stageTwoLocked": "Confirma que has completado la fase 1 para mostrar y activar la fase 2.",
          "stageOneAck": "Flasheé correctamente la fase 1 y conservo a mano la contraseña generada.",
          "savedApiKeyHelp": "Esta clave se guarda con este módulo del generador y se reutiliza cuando se regenera este YAML.",
          "stageTwoHelp": "Flashea este archivo en segundo lugar. Usa la misma contraseña generada y no intenta otro cambio.",
          "stageOneHelp": "Flashea primero este archivo. Se conecta con la contraseña actual o de fábrica y escribe la nueva contraseña generada."
        },
        "localTo": "a",
        "consider": "Ten en cuenta:",
        "meta": {
          "noManualFiles": "Sin archivos manuales",
          "oneFlash": "1 flasheo de firmware",
          "passwordBinding": "Vinculación de contraseña",
          "twoFlashes": "2 flasheos de firmware",
          "stockEsphome": "Componente estándar de ESPHome",
          "manualCopy": "Copia manual del componente",
          "offlineCompile": "Sin conexión tras la copia local",
          "noModuleIdentity": "Sin comprobación de identidad del módulo",
          "firstCompileInternet": "Internet para la primera compilación",
          "enhanced": "Vinculación de contraseña y dirección"
        },
        "default": "Opción recomendada por defecto",
        "title": "Seguridad del módulo de huellas dactilares",
        "methods": {
          "native": {
            "title": "Protección nativa de ESPHome con dos flasheos",
            "risk": "Hacen falta los dos flasheos. Perder la contraseña generada u omitir la fase 2 puede dejar el módulo inaccesible.",
            "body": "Usa ESPHome estándar. La fase 1 cambia la contraseña del módulo; la fase 2 se reconecta con esa misma contraseña y quita la instrucción de cambio de contraseña."
          },
          "unprotected": {
            "title": "Modo de compatibilidad nativo sin protección",
            "body": "Usa el funcionamiento estándar de huellas dactilares por ranuras con un solo flasheo y sin componente externo.",
            "risk": "Que la comunicación funcione no identifica el módulo físico original. Puede aceptarse un sustituto compatible con las mismas ranuras registradas."
          },
          "github": {
            "title": "Protección mejorada desde una versión fijada de GitHub",
            "risk": "La primera compilación necesita acceso a GitHub. La versión está fijada y solo cambia cuando eliges deliberadamente una versión más reciente.",
            "body": "Pega un YAML y flashea una vez. ESPHome descarga el componente independiente de huellas dactilares de RUBISE desde una versión inmutable. Tras la conexión, RUBISE aprovisiona y verifica una contraseña y una dirección aleatorias del módulo."
          },
          "local": {
            "title": "Protección mejorada desde una copia local del componente",
            "risk": "Debes mantener completa la copia local y actualizarla a mano al elegir un protocolo de componente más reciente.",
            "body": "Usa el mismo componente mejorado sin depender de una compilación en línea una vez que copies a mano los cinco archivos del componente en la carpeta components de ESPHome."
          }
        },
        "localFiles": "El destino debe contener exactamente:",
        "localIntro": "Copia la versión solo del componente, o copia",
        "nativeWarning": "Completa la fase 1 antes que la fase 2. Los dos archivos generados comparten una misma contraseña. Guárdala en un lugar seguro; RUBISE nunca la imprime en el diagnóstico."
      },
      "builder": {
        "addModule": "Añadir módulo/dispositivo",
        "addModuleHeading": "Añadir módulo de ESPHome",
        "cancel": "Cancelar",
        "close": "Cerrar",
        "configureRc522": "Configurar RC522",
        "copied": "¡Copiado!",
        "copySecrets": "Copiar secrets.yaml",
        "currentGenerator": "Generador actual",
        "definitionValid": "Definición válida",
        "definitionValidWarnings": "Definición válida con advertencias",
        "delete": "Eliminar",
        "deleteConfirm": "¿Eliminar {{name}}?",
        "downloadSecrets": "Descargar secrets.yaml",
        "duplicate": "Duplicar",
        "edit": "Editar",
        "editModule": "Editar módulo de ESPHome",
        "empty": "Todavía no hay módulos de hardware. Añade un módulo de Relé, Comprobador de estado, Panel de alarma o Lector de credenciales para generar el primer YAML de ESPHome.",
        "expandedHint": "Vista ampliada de la vista previa actual del cableado.",
        "generate": "Generar",
        "generatedSecrets": "secrets.yaml generado",
        "generatedSecretsHelp": "Este archivo contiene los valores en claro de los nombres de secretos a los que hace referencia el YAML principal. Pon estas entradas en el secrets.yaml de ESPHome o combínalas con un archivo existente.",
        "intro": "Genera el YAML del hardware de Home Alarm a partir de definiciones de módulos guardadas. La generación de Relé, Comprobador de estado, Panel de alarma y Lector de credenciales comparte este flujo del generador.",
        "moduleDeleted": "Módulo eliminado.",
        "moduleLabel": "Etiqueta del módulo",
        "moduleLabelHelp": "Nombre guardado en el generador y mostrado en este panel; también sirve de base para el nombre descriptivo, el slug y los nombres de secretos por defecto.",
        "moduleType": "Tipo de módulo",
        "moduleTypeHelp": "Elige la función del hardware. Relé, Comprobador de estado, Panel de alarma y Lector de credenciales reutilizan el mismo flujo del generador, pero solo muestran los controles que corresponden.",
        "needsConfiguration": "Requiere configuración",
        "noYamlUntilValid": "No se muestra ningún YAML hasta que se supere la validación. La compilación de ESPHome sigue haciéndose fuera de Home Assistant.",
        "notValidated": "Sin validar",
        "save": "Guardar",
        "saving": "Guardando…",
        "scaffold": "Esqueleto",
        "scaffoldOnly": "La generación de YAML solo es un esqueleto para este tipo en la v1.",
        "toolbarHint": "Este generador valida la configuración y la estructura generada, pero no compila ESPHome dentro de Home Assistant.",
        "validate": "Validar",
        "validationBlocked": "La validación de la definición bloqueó la generación.",
        "validationPassed": "La validación de la definición se superó. La validación con la CLI de ESPHome y la compilación son comprobaciones aparte.",
        "validationWarnings": "La validación de la definición se superó con advertencias. La validación con la CLI de ESPHome y la compilación son comprobaciones aparte.",
        "wiringPreview": "Vista previa del cableado",
        "zoomTip": "Consejo: el zoom del navegador o el gesto de pellizco funcionan bien aquí para inspeccionar los detalles de rutas muy ajustadas.",
        "guidelineTitle": "El YAML generado es un punto de partida",
        "guidelineNotice": "Funciona tal como se genera, pero trátalo como una orientación y adáptalo a tu propio hardware y a tus necesidades. El verdadero valor está en los protocolos del gestor de ESPHome: encuentra cualquier dispositivo ESPHome que conserve el prefijo del nodo y los nombres de servicio y los campos de su función, lo mantiene sincronizado con la alarma, comprueba su conexión y hace pasar sus comandos por las comprobaciones de seguridad normales de RUBISE. La Ayuda enumera todos los servicios."
      },
      "ui": {
        "actionButtons": "Botones de acción",
        "activeBuzzer": "Zumbador activo",
        "activeBuzzerSounder": "Zumbador activo / avisador acústico",
        "advanced": "Avanzado",
        "advancedPathBoardsNotListed": "Ruta avanzada para placas que no aparecen arriba. Introduce el id exacto de la placa de ESPHome.",
        "alarmPanelWiringGuide": "Guía de cableado del panel de alarma",
        "alarmPanelWiringPreview": "Vista previa del cableado del panel de alarma",
        "allListedLevelsEmittedExactly": "Todos los niveles de la lista se emiten exactamente como se seleccionan. NONE desactiva los registros del firmware; DEBUG, VERBOSE y VERY_VERBOSE activan además el registro serie por UART a 115200 baudios.",
        "allowedControlledBenchSetupBut": "Permitido para una instalación de pruebas controlada, pero muy desaconsejado porque cualquiera cercano puede unirse al punto de acceso de respaldo mientras esté activo.",
        "allowedControlledBenchSetupBut2": "Permitido para una instalación de pruebas controlada, pero muy desaconsejado.",
        "alwaysRequirePinLocally": "Exigir siempre el PIN en local",
        "anyInputCapableGpioChoose": "Cualquier GPIO con capacidad de entrada que elijas. Conecta este pin del ESP32 a la patilla TX del módulo de huellas.",
        "anyOutputCapableGpioChoose": "Cualquier GPIO con capacidad de salida que elijas. Conecta este pin del ESP32 a la patilla RX del módulo de huellas.",
        "apiEncryptionKeyCopied": "Clave de cifrado de la API copiada.",
        "apiEncryptionKeyGeneratedSave": "Clave de cifrado de la API generada. Guarda el módulo para conservarla en este YAML.",
        "apiEncryptionKeyValue": "Valor de la clave de cifrado de la API",
        "apiSecretName": "Nombre del secreto de la API",
        "arduinoDefaultAlarmPanelCredential": "Arduino es la opción por defecto para las compilaciones de panel de alarma, lector de credenciales y comprobador de estado, pero puedes cambiarla si necesitas probar otro framework.",
        "armingRepeatInterval": "Intervalo de repetición durante el armado",
        "assignManagedSensor": "asignar un sensor gestionado",
        "backendStillValidatesEveryCommand": "El backend sigue validando cada comando; esto solo controla cuándo pregunta el panel físico en local.",
        "backlightGpio": "GPIO de la retroiluminación",
        "base64Hint": "ESPHome espera un valor en base64 generado a partir de 32 bytes aleatorios.",
        "beepDuringArmingCountdown": "Pitido durante la cuenta atrás de armado",
        "beepDuringTrigger": "Pitido durante el disparo",
        "beepSensorEvents": "Pitido en eventos de sensores",
        "beepStateChanges": "Pitido en cambios de estado",
        "bindEachLed": "Asocia cada salida LED a un sensor gestionado de RUBISE. Esto sustituye la antigua nomenclatura fija {{first}}, {{second}} y similares.",
        "blueLed": "LED azul",
        "boardIdHint": "Elige el id de la placa de ESPHome por separado del framework. El relé usa ESP-IDF por defecto; el panel de alarma, el lector de credenciales y el comprobador de estado usan Arduino por defecto.",
        "boardPreset": "Preajuste de placa",
        "boardSpiDefaults": "Usar los valores SPI por defecto de la placa",
        "builderGeneratesEsphomeMatrixKeypad": "El generador crea matrix_keypad de ESPHome más key_collector. Si al pulsar 2 se lee 4, o A se lee *, el cableado de filas y columnas está intercambiado.",
        "buzzerBeepDuration": "Duración del pitido del zumbador",
        "buzzerSignalGpio": "GPIO de la señal del zumbador",
        "buzzerVoltage": "Tensión del zumbador",
        "chooseHomeAlarmManagedSensor": "Elige el sensor gestionado de RUBISE que debe encender este LED.",
        "clearGpios": "Borrar GPIO",
        "clockFormat": "Formato del reloj",
        "colorTag": "Etiqueta de color",
        "columnsFirst": "columnas primero",
        "columnsFirst2": "Columnas primero",
        "commandFeedbackWakeDuration": "Duración de activación tras un comando",
        "commonAnodeShownFourthLed": "El ánodo común se muestra solo como el cuarto pin del LED. El cableado de alimentación y común no se enruta a propósito.",
        "commonCathodeShownFourthLed": "El cátodo común se muestra solo como el cuarto pin del LED. El cableado de masa y común no se enruta a propósito.",
        "compactDashboardLayoutEnabledLarger": "La disposición compacta del panel de control está activada para conjuntos de sensores más grandes.",
        "connectPn532Sck": "Conéctalo a SCK del PN532.",
        "connectorOrder": "Orden del conector",
        "connectorOrderCurrently": "El orden del conector es ahora {{order}}.",
        "connectorOrderPreviewNote": "Orden del conector: {{order}} · La vista previa usa las selecciones de GPIO actuales del generador.",
        "connectorShort": "Conector: {{order}}",
        "controlsSmallClockShownGenerated": "Controla el pequeño reloj que se muestra en las pantallas generadas de los paneles de alarma.",
        "copied": "¡Copiado!",
        "copy": "Copiar",
        "copyFailedSelectTextCopy": "No se pudo copiar. Selecciona el texto y cópialo manualmente.",
        "credentialOutput": "Salida de credenciales",
        "credentials": "Credenciales",
        "currentlyDisabled": "actualmente desactivado",
        "customBoardHasNoKnown": "Esta placa personalizada no tiene valores SPI por defecto conocidos. Selecciona los tres pines del bus.",
        "customSpiStored": "Los pines del bus SPI personalizado se guardan en la definición de este panel.",
        "dedicatedPn532ChipSelectPin": "Pin de selección de chip dedicado del PN532.",
        "defaultBackendBehaviorRequiresPin": "Por defecto, el backend exige un PIN para desarmar, salvo que RUBISE se configure de otro modo.",
        "defaultOneBeepPerSecond": "Por defecto es un pitido por segundo mientras el panel está en estado pendiente o armando.",
        "defaultPathLowCurrentActive": "Ruta por defecto para zumbadores activos de baja corriente que pueden conmutarse directamente desde un GPIO de 3,3 V.",
        "definitionValidationFoundIssues": "La validación de la definición ha encontrado problemas.",
        "definitionValidationPassed": "La validación de la definición se ha superado.",
        "deviceSlug": "Slug del dispositivo",
        "disabled": "desactivado",
        "disabledBecauseSetupApOpen": "Desactivado porque el punto de acceso de configuración está abierto.",
        "discreteLedCount": "Número de LED discretos",
        "display": "Pantalla",
        "displayBacklight": "Retroiluminación de la pantalla",
        "displayDisabled": "Pantalla desactivada",
        "displayI2cAddress": "Dirección I2C de la pantalla",
        "displayPreset": "Preajuste de pantalla",
        "displayReset": "Reinicio de la pantalla",
        "displayUpdateInterval": "Intervalo de actualización de la pantalla",
        "displayedHomeAssistantUsedFallback": "Se muestra en Home Assistant y se usa para el nombre del punto de acceso de respaldo de configuración.",
        "displayedHomeAssistantUsedSetup": "Se muestra en Home Assistant y se usa para la etiqueta del punto de acceso de configuración.",
        "eachLedSlotBindsOne": "Cada ranura de LED se asocia a un sensor gestionado. Varios LED pueden permanecer encendidos a la vez.",
        "editMs": "Editar en ms",
        "editSeconds": "Editar en segundos",
        "effectiveMatrixMapping": "Mapeo efectivo de la matriz",
        "enableActiveBuzzerSounder": "Activar zumbador activo / avisador acústico",
        "enableAs608GrowFingerprintReader": "Activar el lector de huellas AS608 / Grow",
        "enableMatrixKeypad": "Activar teclado de matriz",
        "enablePhysicalActionButtons": "Activar botones de acción físicos",
        "enablePn532NfcReaderSpi": "Activar lector NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Activado por defecto para que el panel suene vivo durante una alarma disparada.",
        "enabledLedChannels": "Canales LED activados",
        "enablesDetailedFingerprintComponentMessages": "Activa mensajes detallados del componente de huellas cuando el nivel del registro es DEBUG o más detallado. El nivel de registro seleccionado sigue siendo el que manda, y GPIO1/GPIO3 siguen reservados cuando los usa el lector.",
        "encryptedApiKeyEsphome2026": "Cifrado con la clave de la API (ESPHome 2026.9 o posterior)",
        "esp32ControllerOutputPn532Mosi": "Salida del controlador ESP32 hacia MOSI del PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF es la opción por defecto para las compilaciones de relé.",
        "espIdfDefaultsCanVery": "Los valores por defecto de ESP-IDF pueden ser muy cortos para un cableado OLED justo. Usa 10 ms o 13 ms cuando la pantalla responda con NACK o falle de forma intermitente.",
        "esphomeApiEncryptionExpectsBase64": "El cifrado de la API de ESPHome espera base64 generado a partir de exactamente 32 bytes aleatorios.",
        "esphomeDefault50khz": "Valor por defecto de ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Úsalo solo si tu ESPHome Device Builder es anterior a 2026.9, que no reconoce el cifrado OTA. La contraseña autentica las actualizaciones, pero el firmware se envía sin cifrar, y ESPHome 2026.9+ avisa de que esto desperdicia flash y RAM. Un dispositivo que ya ejecuta firmware cifrado necesita una instalación desde un builder 2026.9+ en este modo (o un flasheo por USB) antes de que un builder anterior pueda actualizarlo.",
        "esphomeFrameworkDefault": "Valor por defecto de ESPHome / del framework",
        "esphomeManagerCompatibility": "Compatibilidad con ESPHome Manager",
        "esphomeNodeNameHaService": "Nombre del nodo de ESPHome. El prefijo del servicio de HA usará guiones bajos en lugar de guiones.",
        "esphomeNodeNameKeepLowercase": "Nombre del nodo de ESPHome. Mantenlo en minúsculas con guiones.",
        "esphomeNodeNameLowercaseLetters": "Nombre del nodo de ESPHome. Usa letras minúsculas, números y guiones.",
        "esphomeReportsDisplayCommunicationFailed": "Si ESPHome informa de que falló la comunicación con la pantalla, empieza con el valor por defecto o 50 kHz, confirma la dirección en el registro del escaneo I2C y después revisa el cableado SDA/SCL y las resistencias pull-up.",
        "esphomeSecretsYamlReferences": "Usar referencias a secrets.yaml de ESPHome",
        "expandPreview": "Expandir vista previa",
        "expandTimingLedBehaviorControls": "Expande para ver los controles de temporización y comportamiento de los LED. Están ocultos por defecto para que el cableado habitual quede limpio.",
        "expandedViewDisplayBusPer": "Vista ampliada del bus de la pantalla y de las salidas LED por sensor.",
        "expandedViewEsp32RelayBoard": "Vista ampliada de la placa de relé ESP32 y del cableado del receptor RF.",
        "expandedViewKeypadDisplayLeds": "Vista ampliada del teclado, la pantalla, los LED, el zumbador y el enrutado de los módulos opcionales.",
        "fingerprintReader": "Lector de huellas",
        "fingerprintSensing": "Detección de huellas",
        "fingerprintStartupDiagnostics": "Diagnóstico de arranque de huellas",
        "fingerprintUartBaudRate": "Velocidad UART del lector de huellas",
        "fingerprintWorkflow": "Flujo de huellas «{{action}}» abierto. Revisa el firmware generado antes de flashear.",
        "fingerprintWorkflowStage": "Flujo de huellas «{{action}}» abierto para la etapa {{stage}}. Revisa, descarga y flashea la etapa de firmware resaltada.",
        "firmwareUpdatesApiEncryptionKey": "Las actualizaciones de firmware usan la clave de cifrado de la API, así que la subida va cifrada y no hace falta una contraseña OTA aparte. Requiere ESPHome Device Builder 2026.9 o posterior. Si el dispositivo aún ejecuta firmware compilado con una versión de ESPHome anterior a 2026.9, el builder no le enviará una actualización cifrada: instala una vez en modo heredado desde un builder 2026.9+ y luego vuelve al modo normal.",
        "firstKeypadWiresInterpretedColumns": "Los primeros cables del teclado se interpretan como columnas y el resto como filas.",
        "firstKeypadWiresInterpretedRows": "Los primeros cables del teclado se interpretan como filas y el resto como columnas.",
        "followRubiseBackendPolicy": "Seguir la política del backend de RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Nombre descriptivo del dispositivo",
        "future": "futuro",
        "generatedPanelServicesMatchAlarm": "Los servicios generados del panel coinciden con el rol alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update y las llamadas salientes arm/disarm/keypad_intent. Los paneles de alarma usan los servicios de la API de ESPHome de Home Assistant, no MQTT.",
        "generatedServicesMatchCredentialReader": "Los servicios generados coinciden con el rol credential_reader: entrada canónica credential_scan más los servicios correlacionados de respuesta del lector, registro, identificación y estado. Este dispositivo nunca expone controles de armado o desarmado y nunca autoriza credenciales en local.",
        "generationBlockedValidation": "Generación bloqueada por la validación.",
        "genericSensorType": "genérico",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 es el valor por defecto recomendado para las compilaciones ESP32 de relé habituales. Los pines por encima de GPIO39 se muestran para planificar, pero la validación los bloquea en el ESP32.",
        "gpioAssignments": "Asignaciones de GPIO",
        "gpioNumber": "Número de GPIO",
        "greenLed": "LED verde",
        "ground3v3OtherCommonReturn": "La masa, el 3V3 y otros retornos comunes se omiten a propósito para que el enrutado sea legible.",
        "groundReturnShownPinoutRouted": "La masa/retorno se muestra solo como patillaje. La vista enrutada solo dibuja la ruta de la señal.",
        "howLongDisplayStaysAwake": "Cuánto tiempo permanece activa la pantalla tras un cambio de estado o una reconexión.",
        "howLongEachSensorLed": "Cuánto tiempo permanece encendido cada LED de sensor tras una actividad.",
        "howLongPairingSuccessDuplicate": "Cuánto tiempo permanecen visibles los mensajes de éxito, duplicado o fallo del emparejamiento.",
        "howLongSensorActivityStays": "Cuánto tiempo permanece visible en la pantalla la actividad de un sensor.",
        "howLongStartupScreenStays": "Cuánto tiempo permanece visible la pantalla de arranque tras iniciar.",
        "howLongStartupStatusLed": "Cuánto tiempo permanecen activos el estado de arranque y la autocomprobación de los LED tras iniciar.",
        "howManyPerSensorLeds": "Cuántos LED por sensor debe controlar este panel de control.",
        "i2cAddress": "Dirección I2C",
        "i2cBusSpeed": "Velocidad del bus I2C",
        "i2cDisplayHeader": "Cabecera de la pantalla I2C",
        "i2cTimeout": "Tiempo de espera I2C",
        "inputFeedbackWakeDuration": "Duración de activación tras una entrada",
        "integratedHomeAlarmRfBridge": "RF Bridge integrado de RUBISE",
        "keep0DoNotWant": "Déjalo en 0 si no quieres que el tráfico de latido active la pantalla del panel.",
        "keypad": "Teclado",
        "keypadConnectorStatus": "Orden del conector del teclado establecido en {{order}}. Filas efectivas: {{rows}}. Columnas efectivas: {{columns}}.",
        "keypadDisabled": "Teclado desactivado",
        "keypadRecommendedDefaults": "Valores por defecto recomendados: A = Armar en casa, B = Armar ausente, C = Borrar entrada, D = Desarmar. La tecla # puede confirmar el desarmado y la tecla * puede borrar el PIN introducido.",
        "keypadSize": "Tamaño del teclado",
        "keypadTransposedHint": "Si las pulsaciones del teclado parecen traspuestas, cambia el interruptor del orden del conector de arriba en lugar de reescribir cada pin a mano.",
        "keypadWithSize": "Teclado {{size}}",
        "label": "Etiqueta",
        "ledCommandDuration": "Duración del comando LED",
        "ledCommandFeedback": "LED al responder a un comando",
        "ledDuringPairing": "LED durante el emparejamiento",
        "ledHeartbeatDuration": "Duración del latido del LED",
        "ledHoldDuration": "Duración de retención del LED",
        "ledPairingResult": "LED con el resultado del emparejamiento",
        "ledSelfTestDuration": "Duración de la autocomprobación de los LED",
        "ledSensorEventDuration": "Duración del LED en un evento de sensor",
        "ledSensorEvents": "LED en eventos de sensores",
        "ledSlotCount": "Número de ranuras de LED",
        "ledStartupSelfTest": "Autocomprobación de los LED al arrancar",
        "ledStateHeartbeat": "LED con el latido de estado",
        "ledStateUpdates": "LED en actualizaciones de estado",
        "ledTriggeredAlarm": "LED con la alarma disparada",
        "ledType": "Tipo de LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Contraseña OTA heredada (ESPHome Device Builder anterior a 2026.9)",
        "lengthEachOffBeepPulse": "Duración de cada pulso de pitido.",
        "loggerLevel": "Nivel del registro",
        "lowCurrent33vActive": "Los zumbadores activos de 3,3 V y baja corriente suelen poder accionarse directamente desde un GPIO del ESP32, pero comprueba antes el consumo de corriente.",
        "lowerValuesMakeKeypadPresses": "Los valores más bajos hacen que las pulsaciones del teclado aparezcan más rápido en pantalla, a costa de más redibujados.",
        "lowerValuesRedrawOledMore": "Los valores más bajos redibujan el OLED con más frecuencia y reflejan los cambios más rápido.",
        "managedSensor": "Sensor gestionado",
        "managedSensorLabelsComeHome": "Las etiquetas de los sensores gestionados provienen de RUBISE. La alimentación y la masa se omiten para que el enrutado de la señal sea legible.",
        "managedSensorLedMap": "Mapa de LED de sensores gestionados",
        "manualBoardId": "Id de placa manual",
        "mapsOneGpioOutputOne": "Asigna una salida GPIO a un indicador de actividad de un sensor gestionado.",
        "matrixColumns": "Columnas: {{pins}}",
        "matrixRows": "Filas: {{pins}}",
        "milliseconds": "Milisegundos",
        "moduleDuplicated": "Módulo duplicado.",
        "moduleSaved": "Módulo guardado.",
        "mostGrowCompatibleReaders57600": "La mayoría de los lectores compatibles con Grow usan 57600. Cámbialo solo si la documentación del lector indica otra velocidad.",
        "mostSmallOleds0x3cTry": "La mayoría de los OLED pequeños usan 0x3C; prueba 0x3D si el panel no responde.",
        "mustLeast8CharactersUsed": "Debe tener al menos 8 caracteres si se usa.",
        "n100khzStandardMode": "100 kHz - modo estándar",
        "n10khzConservativeOledDefault": "10 kHz - valor conservador para OLED",
        "n10khzTroubleshootingLongWires": "10 kHz - diagnóstico / cables largos",
        "n10msRecommendedEspIdfOled": "10 ms - recomendado para diagnosticar OLED con ESP-IDF",
        "n13msEspIdfMaximum": "13 ms - máximo de ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Zumbador activo de 3,3 V",
        "n33vActiveBuzzerDirect": "Zumbador activo de 3,3 V · GPIO directo posible si la corriente es baja",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Los teclados 3x3 solo pueden recoger los dígitos 1-9. Añade botones de acción para los comandos de armado y desarmado.",
        "n433MhzRfReceiver": "Receptor RF de 433 MHz",
        "n50khzConservative": "50 kHz - conservador",
        "n50khzModerate": "50 kHz - moderado",
        "n50msArduinoStyleForgivingTimeout": "50 ms - tiempo de espera tolerante al estilo Arduino",
        "n5vActiveBuzzer": "Zumbador activo de 5 V",
        "n5vActiveBuzzerDriverTransistor": "Zumbador activo de 5 V · requiere driver o transistor",
        "n5vActiveBuzzersShouldDriven": "Los zumbadores activos de 5 V deben accionarse mediante un transistor o una etapa driver, no directamente desde el pin del ESP32.",
        "noBoardSelected": "Ninguna placa seleccionada",
        "noManagedSensorsAvailableYet": "Aún no hay sensores gestionados disponibles. Añádelos primero en el área de Sensores/Dispositivos y vuelve aquí para asignarlos a las ranuras de LED.",
        "noOutgoingServices": "sin servicios salientes",
        "noTagGeneric": "Sin tag / genérico",
        "none": "ninguno",
        "normalizedEsphome": "normalizado en ESPHome",
        "notUsed": "Sin usar",
        "offDefaultBecauseStateChanges": "Desactivado por defecto porque los cambios de estado suelen verse ya en la pantalla.",
        "offDefaultKeepNormalActivity": "Desactivado por defecto para mantener en silencio la actividad normal.",
        "oledDisplay": "Pantalla OLED",
        "oneTwoThreeChannelsDepending": "Usa uno, dos o tres canales según cuántos colores de LED hayas cableado realmente.",
        "openSectionTuneDisplayWording": "Abre esta sección para ajustar los textos de la pantalla en el arranque, los eventos de sensores, las superposiciones de alarma y el emparejamiento.",
        "openSectionTuneTextPrinted": "Abre esta sección para ajustar el texto que se muestra en la pantalla del panel. Cada grupo de abajo controla un momento distinto de la experiencia del panel.",
        "openSetupApWithoutPassword": "Abrir el punto de acceso de configuración sin contraseña",
        "optionalBacklightControlTftPresets": "Control opcional de la retroiluminación para los preajustes TFT.",
        "optionalConnectReaderPinExplicitly": "Opcional. Conéctalo solo a un pin del lector etiquetado expresamente como WAKEUP, TOUCH o detección de dedo; si no, déjalo vacío.",
        "optionalModules": "Módulos opcionales",
        "optionalOledsRequiredSomeTft": "Opcional para OLED; obligatorio en algunos preajustes TFT.",
        "optionalResetLineDisplaysExpose": "Línea de reinicio opcional para pantallas que la incluyen.",
        "optionalTftBacklightControl": "Control opcional de la retroiluminación TFT.",
        "otaPasswordValue": "Valor de la contraseña OTA",
        "otaSecretName": "Nombre del secreto OTA",
        "otaUpdateSecurity": "Seguridad de las actualizaciones OTA",
        "outputStaysConfiguredHoldTime": "Esta salida permanece activa durante el tiempo de retención configurado cuando el sensor asociado informa de actividad.",
        "pairingResultWakeDuration": "Duración de activación tras el resultado del emparejamiento",
        "pathDesignedActiveBuzzersBuilt": "Esta ruta está pensada para zumbadores activos con oscilador integrado. El ESP32 solo enciende y apaga el zumbador para generar los pitidos de la alarma.",
        "pinMaxLength": "Longitud máxima del PIN",
        "pinPolicyArming": "Política de PIN para armar",
        "pinPolicyDisarming": "Política de PIN para desarmar",
        "pinoutPreview13Discrete": "Vista previa del patillaje para 1-3 LED discretos",
        "pinsColumnsThenRows": "Los pines 1-{{count}} se tratan como columnas y después los pines {{start}}-{{end}} como filas.",
        "pinsColumnsThenRows_one": "Los pines 1-{{count}} se tratan como columnas y después los pines {{start}}-{{end}} como filas.",
        "pinsRowsThenColumns": "Los pines 1-{{count}} se tratan como filas y después los pines {{start}}-{{end}} como columnas.",
        "pinsRowsThenColumns_one": "Los pines 1-{{count}} se tratan como filas y después los pines {{start}}-{{end}} como columnas.",
        "pn532Cs": "CS del PN532",
        "pn532GndGround": "GND del PN532 -> Masa",
        "pn532OutputEsp32ControllerInput": "Salida del PN532 hacia la entrada del controlador ESP32.",
        "pn532SpiClock": "Reloj SPI del PN532",
        "pn532SpiWiring": "Cableado SPI del PN532",
        "pn532Vcc3v3VerifyBoard": "VCC del PN532 -> 3V3 (verifica tu placa)",
        "presetsLimitedVerifiedEsphomeDriver": "Los preajustes se limitan a combinaciones de controlador/bus de ESPHome verificadas, no a nombres comerciales genéricos.",
        "previewShowsCurrentDisplayBus": "La vista previa muestra el cableado actual del bus de la pantalla y el mapa de ranuras de LED asociadas a sensores gestionados de RUBISE.",
        "previewShowsPhysicalReceiverWiring": "La vista previa solo muestra el cableado físico del receptor.",
        "quickVisualCheckBeforeSaving": "Una comprobación visual rápida antes de guardar o flashear. Muestra el plan actual de pines, el orden del conector y los módulos opcionales.",
        "rc522GndGround": "GND del RC522 -> Masa",
        "rc522ResetNotConnected": "RESET del RC522 -> No conectado",
        "rc522Vcc3v3": "VCC del RC522 -> solo 3V3",
        "readsIso14443NfcTags": "Lee tags NFC ISO 14443-A y envía cada UID al gestor de credenciales de RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternativa recomendada al RC522. El RC522 y el PN532 son mutuamente excluyentes en una misma definición de panel.",
        "recommendedDefaultGpio4DataCommon": "Valor por defecto recomendado: usa GPIO4 para DATA en las compilaciones ESP32 de relé habituales. La vista previa sigue la selección actual del generador.",
        "recommendedGpios": "Usar los GPIO recomendados",
        "recommendedGpiosMirrorKnownGood": "Los GPIO recomendados reproducen la disposición probada del controlador anterior. Ajústalos si tu cableado es distinto.",
        "recommendedGpiosPreselectedWorkingBaseline": "Los GPIO recomendados vienen preseleccionados para tener una base que funcione. Cambia cualquiera para que coincida con tu cableado.",
        "recommendedHomeAssistantAllowsAction": "Recomendado. Cuando Home Assistant permite una acción sin PIN, exige una pulsación de # antes de enviarla para evitar activaciones accidentales.",
        "redLed": "LED rojo",
        "relayConnectionCaption": "La vista previa muestra solo la conexión física del receptor: DATA -> {{pin}}, más 3V3 y GND.",
        "relayManagerCompat": "Las ráfagas de relé generadas se envían mediante {{burst}}, el nodo se anuncia con {{ping}} y el relé expone {{outgoing}} para la sincronización dirigida por el gestor. Perfil de rol del relé actual: entrante {{incoming}}.",
        "relayV3SendsRawRf": "El relé v3 envía ráfagas RF sin procesar por la ruta gestionada del RF Bridge integrado.",
        "relayV3WorkflowOpenedRegenerate": "Flujo del relé v3 abierto. Regenera el artefacto guardado, revísalo y flashea el relé de forma explícita.",
        "relayWiringGuide": "Guía de cableado del relé",
        "relayWiringPreview": "Vista previa del cableado del relé",
        "requireConfirmationPinFreeActions": "Exigir confirmación para acciones sin PIN",
        "resolvedSpiBus": "Bus SPI resuelto: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Ráfaga RF recibida",
        "rfBurstTarget": "Destino de la ráfaga RF",
        "rfReceiverGpio": "GPIO del receptor RF",
        "routingLegend": "Leyenda del enrutado",
        "rowsFirst": "filas primero",
        "rowsFirst2": "Filas primero",
        "rubisePanelSetting": "Usar el ajuste del panel RUBISE",
        "saveBeforeGenerating": "Guarda el módulo antes de generar el YAML para que se exporte el mapeo intercambiado.",
        "savedModuleUsedOptionalSecrets": "Se guarda con este módulo y se usa en la vista previa opcional de secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Se guarda con este módulo y se escribe directamente en el YAML principal.",
        "screenText": "Texto en pantalla",
        "seconds": "Segundos",
        "secretsModeExplainer": "El modo secrets.yaml mantiene limpio el YAML principal del dispositivo y hace referencia a nombres guardados en el secrets.yaml de ESPHome. El modo en claro escribe los valores reales de claves y contraseñas directamente en el YAML generado.",
        "secretsModeKeepsMainYaml": "El modo secretos mantiene limpio el YAML principal y puede generar una vista previa de secrets.yaml equivalente. El modo en claro escribe los valores sensibles directamente en el YAML del dispositivo.",
        "secretsYamlKeyFallbackProvisioning": "La clave de secrets.yaml de la contraseña del punto de acceso de aprovisionamiento de respaldo. Las contraseñas de ESPHome/WPA deben tener al menos 8 caracteres.",
        "secretsYamlKeyUsedEsphome": "La clave de secrets.yaml que usa ESPHome para el cifrado de la API.",
        "secretsYamlKeyUsedLegacy": "La clave de secrets.yaml que se usa para la contraseña OTA heredada de ESPHome.",
        "selectGpio": "Seleccionar GPIO",
        "selectManagedSensor": "Seleccionar sensor gestionado",
        "sendWithoutPin": "Enviar sin PIN",
        "sensorEventRepeatInterval": "Intervalo de repetición de eventos de sensores",
        "sensorEventWakeDuration": "Duración de activación por evento de sensor",
        "sensorLeds": "LED de sensores",
        "sensorOfType": "Sensor de tipo {{type}}",
        "sensorWakeDuration": "Duración de activación por sensor",
        "sentUpstreamHomeAlarm": "enviado a RUBISE",
        "setHardwareSwitchesJumpersSpi": "Pon los interruptores o puentes de hardware en modo SPI antes de dar corriente",
        "setPn532BoardSwitchesJumpers": "Pon los interruptores o puentes de la placa PN532 en modo SPI antes de alimentarla. Sigue los requisitos de tensión impresos en tu módulo concreto.",
        "setupApPasswordValue": "Valor de la contraseña del punto de acceso de configuración",
        "setupApSecretName": "Nombre del secreto del punto de acceso de configuración",
        "setupApSecurity": "Seguridad del punto de acceso de configuración",
        "shownHomeAssistantUsedSetup": "Se muestra en Home Assistant y se usa para el nombre del punto de acceso de configuración.",
        "showsTimeAlarmStateMost": "Muestra la hora, el estado de la alarma y la actividad más reciente de un sensor gestionado.",
        "signalFlow": "Flujo de la señal",
        "singleColumnLayoutShownSmaller": "Se muestra la disposición en una sola columna para conjuntos pequeños de sensores.",
        "singleLedsShownStandardTwo": "Los LED sueltos se muestran como encapsulados estándar de dos pines. Los retornos de alimentación y común se muestran solo como patillaje y no se enrutan.",
        "spiDisplayHeader": "Cabecera de la pantalla SPI",
        "startupMessageDuration": "Duración del mensaje de arranque",
        "startupScreenDuration": "Duración de la pantalla de arranque",
        "stateChangeRepeatInterval": "Intervalo de repetición de cambios de estado",
        "stateCheckerCaption": "El comprobador de estado asigna cada ranura de LED a un sensor gestionado de RUBISE, así que el panel de control del dispositivo refleja los id reales del gestor de sensores en lugar de nombres fijos.",
        "stateCheckerReusesVerifiedDisplay": "El comprobador de estado reutiliza la lista de preajustes de pantalla verificados del panel de alarma, pero aquí solo se generan las funciones de pantalla y salida.",
        "stateCheckerUsesManagedSensor": "El comprobador de estado usa los id de sensores gestionados de RUBISE. Asigna los sensores en este generador en lugar de fijar sensor_1, sensor_2, etc.",
        "stateCheckerWiringGuide": "Guía de cableado del comprobador de estado",
        "stateCheckerWiringPreview": "Vista previa del cableado del comprobador de estado",
        "stateHeartbeatWakeDuration": "Duración de activación por latido de estado",
        "stateUpdateWakeDuration": "Duración de activación por actualización de estado",
        "stateWakeDuration": "Duración de activación por estado",
        "switchBetweenSecondsMillisecondsEditing": "Alterna entre segundos y milisegundos al editar los tiempos de la pantalla y los LED.",
        "taggedBlue": "Etiquetado azul",
        "taggedGreen": "Etiquetado verde",
        "taggedRed": "Etiquetado rojo",
        "theseLabelsFeedStraightGenerated": "Estas etiquetas alimentan directamente la lambda de pantalla generada, así que puedes cambiar los textos del panel sin editar el YAML a mano tras exportarlo.",
        "theseLabelsFeedStraightGenerated2": "Estas etiquetas alimentan directamente la lambda de pantalla generada del comprobador de estado, así que puedes personalizar los textos del panel de control sin editar el YAML a mano tras exportarlo.",
        "timingEditorUnits": "Unidades del editor de tiempos",
        "timingValuesStoredMillisecondsCan": "Los tiempos se guardan en milisegundos. Aquí puedes editarlos en segundos o en milisegundos sin procesar.",
        "timingsOptionalDisplayWordingState": "Tiempos y textos de pantalla opcionales del panel de control del comprobador de estado.",
        "transistorDriverStage5vActive": "Usa un transistor o una etapa driver para los zumbadores activos de 5 V. El generador mantiene la misma lógica de GPIO, pero la ruta de hardware debe estar con búfer.",
        "triggerRepeatInterval": "Intervalo de repetición del disparo",
        "triggeredWakeDuration": "Duración de activación por disparo",
        "uartLinesCrossEsp32Tx": "Las líneas UART se cruzan: TX del ESP32 → RX del lector, y TX del lector → RX del ESP32. Usa una masa común y la tensión que exija el modelo exacto de lector.",
        "unassigned": "Sin asignar",
        "upThreeSeparateSingleColor": "Usa hasta tres LED independientes de un solo color. Etiquetarlos como rojo, verde y azul permite que se comporten como un indicador RGB discreto.",
        "usedGenerateOptionalSecretsYaml": "Se usa para generar la vista previa opcional de secrets.yaml. Debe tener al menos 8 caracteres si se introduce.",
        "usedGenerateOptionalSecretsYaml2": "Se usa para generar la vista previa opcional de secrets.yaml.",
        "usedOledDisplayBus": "Se usa para el bus de la pantalla OLED.",
        "useful3x3KeypadsPanelsDedicated": "Útil para teclados 3x3 o paneles con botones dedicados de En casa/Ausente/Desarmar.",
        "usesEsphomeFingerprintGrowOver": "Usa fingerprint_grow de ESPHome por UART. El registro y la autenticación los gestiona de forma centralizada el gestor de credenciales.",
        "vcc3v3GndGroundIrq": "VCC: solo 3V3 · GND: Masa · IRQ: No conectado",
        "visualGuideDisplayBusSensor": "Guía visual del bus de la pantalla y de las salidas LED de sensores asignadas actualmente en el generador.",
        "visualGuideEsp32RelayBoard": "Guía visual de la placa de relé ESP32 y del cableado del receptor RF.",
        "wakeDisplayShowState": "Activar pantalla / mostrar estado",
        "wiringBoardPins": "Pines de tu placa",
        "wiringBoardPinsHelp": "Cuenta los pines de los dos bordes de tu placa y elige aquí el mismo número.",
        "wiringBuiltInScreen": "Integrado en la placa, no hay nada que conectar.",
        "wiringChoiceCaution": "{{net}}, también lo usa el propio ESP32",
        "wiringChoiceSwap": "{{net}}, intercambiar con {{pin}}",
        "wiringChoosePin": "Elige un pin",
        "wiringClear": "Borrar marcas",
        "wiringFit": "Ajustar a la ventana",
        "wiringFixAll": "Corregir todo",
        "wiringFixMove": "Mover a {{pins}}",
        "wiringFixScreen": "Usar estos pines",
        "wiringFixUse": "Usar {{pins}}",
        "wiringGenericBoard": "RUBISE no sabe dónde están los pines de esta placa, así que solo muestra los que se usan. Guíate por los nombres impresos en la placa.",
        "wiringIntro": "Señala un cable, un pin o un componente para seguir la conexión. Marca cada conexión cuando la hayas hecho.",
        "wiringIssueBoot": "El ESP32 también comprueba estos pines al arrancar: {{pins}}. Si la placa no arranca con todo conectado, mueve uno de ellos a otro pin.",
        "wiringIssueBuiltIn": "La pantalla de esta placa está conectada a pines fijos, así que los ajustes deben coincidir: {{pins}}.",
        "wiringIssueConflict": "{{pin}} se usa más de una vez: {{parts}}.",
        "wiringIssueConsole": "La conexión USB también usa estos pines: {{pins}}. La carga por USB puede fallar mientras haya algo conectado a ellos.",
        "wiringIssueFlash": "{{pin}} pertenece a la memoria del propio ESP32 y no se puede usar.",
        "wiringIssueInputOnly": "{{pin}} solo puede leer señales, así que no puede controlar {{parts}}.",
        "wiringIssueMissing": "{{pin}} aún no tiene pin.",
        "wiringIssueNoPull": "{{pin}} no tiene resistencia pull dentro del ESP32, así que habría que añadir una a mano para {{parts}}.",
        "wiringIssueNotOnBoard": "{{pin}} no está entre los pines de esta placa.",
        "wiringIssueOctal": "Las placas con memoria adicional (el nombre del módulo termina en R8 o R16) usan estos pines para ella: {{pins}}. Comprueba la tuya antes de conectar algo ahí.",
        "wiringMove": "{{pin}} está en {{net}}. Elige un pin iluminado para moverlo. Los pines verdes están libres. Los naranjas los ocupa otro cable, que entonces cambia de sitio, o tienen una segunda función en el ESP32.",
        "wiringMoveMissing": "{{pin}} aún no tiene pin. Elige uno de los pines iluminados.",
        "wiringMoveNone": "Ningún otro pin de esta placa sirve para {{pin}}.",
        "wiringMoveTo": "Mover a",
        "wiringNeedBaseResistor": "Resistencia de 1 kΩ, para el transistor",
        "wiringNeedBreadboard": "Protoboard o una placa para soldar",
        "wiringNeedButton": "Pulsador",
        "wiringNeedBuzzer3": "Zumbador activo, 3,3 V",
        "wiringNeedBuzzer5": "Zumbador activo, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Resistencia de 220–330 Ω, para los LED",
        "wiringNeedPullResistor": "Resistencia de 10 kΩ, para los pines que no tienen una interna",
        "wiringNeedRgbAnode": "LED RGB, ánodo común",
        "wiringNeedRgbCathode": "LED RGB, cátodo común",
        "wiringNeedTransistor": "Transistor NPN, como un BC547 o un 2N2222",
        "wiringNeedUsb": "Cable USB que también transmita datos, no solo alimentación",
        "wiringNeedWires": "Cables puente, mejor alguno de más",
        "wiringNeeds": "Qué necesitas",
        "wiringNoFreePin": "No queda ningún pin libre para esto. Desactiva un componente o usa una placa con más pines.",
        "wiringNotConnected": "No conectado",
        "wiringPinCount": "{{count}} pines",
        "wiringPlaceLeft": "Borde izquierdo de la placa, pin {{hole}} contando desde la antena",
        "wiringPlaceLeftInner": "Lado izquierdo, fila interior, pin {{hole}} contando desde la antena",
        "wiringPlaceRight": "Borde derecho de la placa, pin {{hole}} contando desde la antena",
        "wiringPlaceRightInner": "Lado derecho, fila interior, pin {{hole}} contando desde la antena",
        "wiringPreview": "Vista previa del cableado",
        "wiringPrint": "Imprimir",
        "wiringPrintCheck": "Comprueba esto antes de conectar nada",
        "wiringPrintPart": "Componente",
        "wiringPrintPin": "Pin del componente",
        "wiringPrintPlace": "Dónde está",
        "wiringPrintProblems": "Resuelve estos problemas antes de conectar nada",
        "wiringPrintTarget": "Se conecta a",
        "wiringPrintWires": "Conexiones",
        "wiringProgress": "{{done}} de {{total}} conectados",
        "wiringRail": "Línea de {{net}}",
        "wiringRailHint": "Una línea de alimentación es una fila larga de una protoboard o una pequeña regleta. Un solo cable de la placa la alimenta, y todos los componentes que necesitan {{net}} se conectan a ella.",
        "wiringRails": "Líneas de alimentación",
        "wiringResistor": "Una resistencia de 220–330 Ω en serie por color",
        "wiringSave": "Guardar imagen",
        "wiringStepBack": "Atrás",
        "wiringStepCount": "Cable {{step}} de {{total}}",
        "wiringStepDone": "Hecho, siguiente",
        "wiringStepPower": "Mantén la placa desenchufada mientras conectas los cables.",
        "wiringStepSkip": "Omitir",
        "wiringSteps": "Conectar paso a paso",
        "wiringStepsFinished": "Todo está conectado",
        "wiringStepsFinishedHelp": "Antes de enchufar la placa, comprueba una vez más que ningún cable de 3V3 o 5V toque GND.",
        "wiringStepsLeave": "Mostrar todo",
        "wiringTick": "{{part}}: {{pin}} a {{target}}",
        "wiringTransistor": "Usa un transistor NPN como un BC547 o un 2N2222. El orden de sus patillas (C, B, E) cambia según el modelo, así que comprueba el tuyo.",
        "wiringUartCross": "TX y RX se cruzan entre el módulo y la placa",
        "wiringVoltageChoice": "Comprueba tu módulo: algunos necesitan 3,3 V y otros 5 V.",
        "wiringWhichBoard": "Tu placa",
        "wiringWhichBoardHelp": "Las placas con este identificador existen en más de una forma. Elige la que se parezca a la tuya.",
        "wiringZoomIn": "Acercar",
        "wiringZoomOut": "Alejar",
        "writePlainValuesYaml": "Escribir los valores en claro en el YAML",
        "writtenDirectlyMainYaml": "Se escribe directamente en el YAML principal.",
        "writtenDirectlyMainYamlMust": "Se escribe directamente en el YAML principal. Debe tener al menos 8 caracteres.",
        "yamlCopied": "YAML copiado.",
        "yamlGenerated": "YAML generado.",
        "messages": {
          "state_checker_startup": {
            "title": "Arranque y reposo",
            "description": "Abre el texto que se muestra mientras la pantalla arranca, espera la hora o está desconectada de Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Título de arranque",
                "help": "Encabezado superior que se muestra durante el arranque."
              },
              "startup_line1": {
                "label": "Línea de arranque 1",
                "help": "Línea principal de arranque mientras el comprobador se conecta."
              },
              "startup_line2": {
                "label": "Línea de arranque 2",
                "help": "Línea secundaria de arranque bajo el encabezado."
              },
              "no_time": {
                "label": "Etiqueta sin hora",
                "help": "Se muestra cuando el comprobador aún no tiene un reloj válido."
              },
              "ha_off": {
                "label": "Etiqueta de HA sin conexión",
                "help": "Se muestra cuando el Wi-Fi funciona pero la API de HA no está conectada."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Superposiciones de sensores y alarma",
            "description": "Abre las etiquetas de la actividad actual de sensores, el nombre de sensor de respaldo y los mensajes de armado y cuenta atrás.",
            "fields": {
              "sensor_title": {
                "label": "Título del evento de sensor",
                "help": "Se muestra mientras hay activa una superposición de LED o de evento de sensor."
              },
              "sensor_fallback": {
                "label": "Nombre de sensor de respaldo",
                "help": "Se usa cuando Home Assistant no proporciona un nombre de sensor."
              },
              "alarm_fallback": {
                "label": "Etiqueta de alarma de respaldo",
                "help": "Texto de respaldo si una alarma disparada no tiene etiqueta de sensor."
              },
              "pending_title": {
                "label": "Título de armado",
                "help": "Se muestra mientras el sistema cuenta atrás hacia el estado armado."
              },
              "entry_title": {
                "label": "Título de retardo de entrada",
                "help": "Se muestra mientras corre el retardo de entrada y la alarma aún se puede desarmar."
              },
              "pending_default_mode": {
                "label": "Modo de respaldo al armar",
                "help": "Se usa cuando falta el texto del modo armado."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Mensajes de emparejamiento",
            "description": "Abre las etiquetas que se usan durante el emparejamiento y para los resultados de éxito, duplicado o fallo.",
            "fields": {
              "pairing_title": {
                "label": "Título de emparejamiento",
                "help": "Encabezado que se muestra mientras el modo de emparejamiento está activo."
              },
              "pairing_result_title": {
                "label": "Título del resultado del emparejamiento",
                "help": "Encabezado que se muestra cuando termina el emparejamiento."
              },
              "pairing_success": {
                "label": "Texto de emparejamiento correcto",
                "help": "Texto principal que se muestra cuando el emparejamiento tiene éxito."
              },
              "pairing_duplicate": {
                "label": "Texto de emparejamiento duplicado",
                "help": "Texto principal que se muestra cuando el sensor ya es conocido."
              },
              "pairing_fail": {
                "label": "Texto de fallo de emparejamiento",
                "help": "Texto principal que se muestra cuando falla el emparejamiento."
              }
            }
          },
          "startup_idle": {
            "title": "Arranque y reposo",
            "description": "Abre el texto que se muestra mientras el panel arranca, espera la hora o está inactivo sin estar aún del todo conectado.",
            "fields": {
              "startup_title": {
                "label": "Título de arranque",
                "help": "Encabezado superior que se muestra durante la pantalla de arranque."
              },
              "startup_line1": {
                "label": "Línea de arranque 1",
                "help": "Primera línea principal que se muestra mientras el panel se conecta."
              },
              "startup_line2": {
                "label": "Línea de arranque 2",
                "help": "Línea secundaria que se muestra bajo el mensaje de arranque."
              },
              "no_time": {
                "label": "Etiqueta sin hora",
                "help": "Se muestra cuando el panel aún no tiene un reloj válido."
              },
              "ha_off": {
                "label": "Etiqueta de HA sin conexión",
                "help": "Se muestra cuando el panel tiene alimentación pero Home Assistant no está conectado."
              }
            }
          },
          "arming_pin": {
            "title": "Armado y solicitudes de PIN",
            "description": "Abre el texto que se usa para la cuenta atrás, la disponibilidad de la entrada de PIN y el flujo local del teclado.",
            "fields": {
              "pending_title": {
                "label": "Título de armado",
                "help": "Encabezado que se muestra mientras el sistema cuenta atrás hacia un modo armado."
              },
              "entry_title": {
                "label": "Título de retardo de entrada",
                "help": "Se muestra mientras corre el retardo de entrada y la alarma aún se puede desarmar."
              },
              "pending_default_mode": {
                "label": "Modo de respaldo al armar",
                "help": "Texto del modo de respaldo que se muestra cuando no está disponible el modo armado concreto."
              },
              "pin_ready_title": {
                "label": "Título de PIN listo",
                "help": "Encabezado que se muestra tras introducir los dígitos, cuando el panel espera una acción."
              },
              "pin_ready_detail": {
                "label": "Detalle de PIN listo",
                "help": "Línea de ayuda más pequeña que se muestra bajo el encabezado de PIN listo."
              },
              "action_selected_title": {
                "label": "Título de acción seleccionada",
                "help": "Encabezado pequeño que se muestra tras elegir una acción de armar o desarmar, cuando el panel espera la autenticación."
              },
              "pin_confirm_detail": {
                "label": "Detalle de confirmación",
                "help": "Línea de ayuda más pequeña que se muestra tras elegir una acción, normalmente para pedir al usuario que introduzca el PIN y confirme con #."
              },
              "pinless_confirm_detail": {
                "label": "Detalle de confirmación sin PIN",
                "help": "Línea de ayuda que se muestra cuando una acción sin PIN está pendiente de confirmación."
              },
              "cmd_pin_entry": {
                "label": "Etiqueta de entrada de PIN",
                "help": "Texto de superposición de comando que se muestra mientras se escriben los dígitos."
              },
              "cmd_pin_ready": {
                "label": "Etiqueta de PIN listo",
                "help": "Texto de superposición de comando que se usa cuando el flujo del teclado indica que el PIN está listo."
              }
            }
          },
          "sensor_alarm": {
            "title": "Superposiciones de sensores y alarma",
            "description": "Abre las etiquetas que se usan cuando aparecen en pantalla actividad de sensores, el estado de alarma de respaldo o superposiciones genéricas de comandos.",
            "fields": {
              "sensor_title": {
                "label": "Título del evento de sensor",
                "help": "Encabezado que se muestra sobre la superposición del sensor o evento actual."
              },
              "sensor_fallback": {
                "label": "Nombre de sensor de respaldo",
                "help": "Se usa cuando no hay un nombre de sensor disponible en Home Assistant."
              },
              "alarm_fallback": {
                "label": "Etiqueta de alarma de respaldo",
                "help": "Etiqueta de respaldo que se usa cuando el panel necesita un nombre de alarma genérico."
              },
              "command_title": {
                "label": "Título del comando",
                "help": "Encabezado que se muestra sobre los mensajes temporales de comando o acción."
              }
            }
          },
          "pairing": {
            "title": "Mensajes de emparejamiento",
            "description": "Abre el texto que se usa durante el modo de emparejamiento y para los resultados de éxito, duplicado o fallo.",
            "fields": {
              "pairing_title": {
                "label": "Título de emparejamiento",
                "help": "Encabezado que se muestra mientras el modo de emparejamiento está activo."
              },
              "pairing_result_title": {
                "label": "Título del resultado del emparejamiento",
                "help": "Encabezado que se muestra cuando se presenta un resultado de emparejamiento."
              },
              "pairing_success": {
                "label": "Texto de emparejamiento correcto",
                "help": "Texto de resultado principal que se muestra cuando el emparejamiento tiene éxito."
              },
              "pairing_duplicate": {
                "label": "Texto de emparejamiento duplicado",
                "help": "Texto de resultado principal que se muestra cuando el sensor ya es conocido."
              },
              "pairing_fail": {
                "label": "Texto de fallo de emparejamiento",
                "help": "Texto de resultado principal que se muestra cuando falla el emparejamiento."
              }
            }
          },
          "commands": {
            "title": "Etiquetas de comandos y acciones",
            "description": "Abre las etiquetas cortas de la respuesta local cuando el panel se activa, se conecta, pierde el Wi-Fi, ejecuta acciones o lee eventos de RFID/huellas.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel listo",
                "help": "Se muestra cuando el panel ha arrancado y está listo."
              },
              "cmd_waiting_for_ha": {
                "label": "Esperando a HA",
                "help": "Se muestra mientras un comando espera a Home Assistant o cuando la conexión con la API no está disponible."
              },
              "cmd_ha_connected": {
                "label": "HA conectado",
                "help": "Se muestra cuando se recupera la conexión con la API de HA."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi perdido",
                "help": "Se muestra cuando el panel pierde la conectividad Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Entrada borrada",
                "help": "Se muestra cuando la acción de borrar entrada elimina el PIN introducido."
              },
              "cmd_disarm_first": {
                "label": "Aviso: desarmar primero",
                "help": "Se muestra cuando se intenta armar mientras la alarma está disparada."
              },
              "cmd_arm_home": {
                "label": "Armar en casa",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita Armar en casa."
              },
              "cmd_arm_away": {
                "label": "Armar ausente",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita Armar ausente."
              },
              "cmd_arm_night": {
                "label": "Armar noche",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita Armar noche."
              },
              "cmd_arm_vacation": {
                "label": "Armar vacaciones",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita Armar vacaciones."
              },
              "cmd_arm_custom_bypass": {
                "label": "Bypass personalizado",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita el bypass personalizado."
              },
              "cmd_disarm": {
                "label": "Desarmar",
                "help": "Etiqueta de acción que se muestra cuando el panel solicita Desarmar."
              },
              "cmd_pairing": {
                "label": "Acción de emparejamiento",
                "help": "Etiqueta de acción que se muestra cuando el panel inicia el emparejamiento."
              },
              "cmd_no_action": {
                "label": "Sin acción",
                "help": "Se muestra cuando una tecla o un botón está asignado a propósito para no hacer nada."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Se muestra cuando se escanea un tag RFID/NFC."
              },
              "cmd_finger": {
                "label": "Escaneo de dedo",
                "help": "Se muestra mientras el lector de huellas espera un dedo."
              },
              "cmd_finger_ok": {
                "label": "Dedo reconocido",
                "help": "Se muestra cuando el lector de huellas informa de una coincidencia correcta."
              },
              "cmd_finger_fail": {
                "label": "Dedo no reconocido",
                "help": "Se muestra cuando el lector de huellas informa de que no hay coincidencia."
              }
            }
          }
        },
        "types": {
          "relay": "Puente receptor RF ESP32 que envía a Home Assistant ráfagas de 433 MHz almacenadas en búfer.",
          "state_checker": "Panel de actividad de alarma ESP32 con un LED por sensor y una pantalla de estado compartida.",
          "alarm_panel": "Panel de alarma ESP32 con teclado y pantalla, con botones, RC522 y lector de huellas opcionales.",
          "credential_reader": "Lector NFC/huellas ESP32 dedicado con respuesta de estado local opcional."
        }
      }
    },
    "validation": {
      "required": "Obligatorio",
      "invalid": "No válido"
    },
    "dialogs": {
      "confirmDelete": "Confirmar eliminación",
      "confirm": "Confirmar"
    },
    "notifications": {
      "title": "Notificaciones",
      "devices": {
        "label": "Dispositivos",
        "defaultMode": "Modo de notificación por defecto",
        "defaultModeHelp": "Se usa para todos los tipos de notificación que no tengan modo propio en este dispositivo, incluidos Alarma disparada y Recordatorio de alarma que sigue disparada. Un comportamiento por gravedad que nunca hayas cambiado sigue este modo y nunca suena más fuerte.",
        "severity": {
          "warning": "Advertencia",
          "info": "Información",
          "critical": "Crítica",
          "emergency": "Emergencia"
        },
        "severityBehavior": {
          "title": "Comportamiento por gravedad",
          "description": "Elige si cada gravedad envía notificaciones silenciosas, con vibración o con sonido.",
          "osWarning": "Los sistemas operativos de los teléfonos pueden seguir aplicando sus propias reglas de sonido y de concentración a menos que el forzado del volumen esté activado.",
          "resetDefaults": "Restablecer valores"
        },
        "volumeOverride": {
          "title": "Forzado del volumen",
          "description": "Usa cargas de notificación crítica para las gravedades seleccionadas cuando el modo efectivo es Sonido.",
          "allow": "Permitir el forzado del volumen/dispositivo",
          "severities": "Gravedades con forzado",
          "profile": "Perfil de forzado",
          "profileCritical": "Notificación crítica",
          "profileAndroidAlarmStream": "Flujo de alarma de Android",
          "profileIosCritical": "Alerta crítica de iOS",
          "warning": "Activa esto solo para las gravedades de alarma que deban saltarse el comportamiento normal del volumen del dispositivo.",
          "test": "Enviar una notificación crítica de prueba",
          "testSent": "Notificación de prueba enviada.",
          "testFailed": "Falló la notificación de prueba.",
          "lastTest": "Detalles de la última prueba",
          "effectiveMode": "Modo efectivo",
          "overrideActive": "Forzado activo",
          "service": "Servicio",
          "payloadPreview": "Vista previa de la carga",
          "platformUnknownChooseProfile": "No se detectó la plataforma. Elige a mano el flujo de alarma de Android o la alerta crítica de iOS para que el forzado funcione de forma fiable."
        },
        "platform": {
          "title": "Plataforma",
          "detected": "Plataforma detectada",
          "effective": "Plataforma efectiva",
          "source": "Origen",
          "confidence": {
            "label": "Confianza",
            "high": "Alta",
            "medium": "Media",
            "low": "Baja",
            "unknown": "Desconocida"
          },
          "override": "Sustitución de plataforma",
          "auto": "Detección automática",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Desconocida / prudente",
          "help": "La detección automática usa los metadatos de la aplicación móvil de Home Assistant cuando están disponibles. Si la detección es incorrecta, elige Android o iOS a mano.",
          "detectedAndroidRecommendation": "Perfil de forzado recomendado: flujo de alarma de Android.",
          "detectedIosRecommendation": "Perfil de forzado recomendado: alerta crítica de iOS.",
          "unknownWarning": "No se detectó la plataforma. Elige a mano el flujo de alarma de Android o la alerta crítica de iOS para que el forzado funcione de forma fiable.",
          "profileMismatchWarning": "El perfil seleccionado no coincide con la plataforma detectada. RUBISE respetará igualmente tu perfil explícito.",
          "sources": {
            "mobile_app_device_info": "Info del dispositivo móvil",
            "mobile_app_entities": "Entidades de la aplicación móvil",
            "service_name": "Nombre del servicio notify",
            "device_id": "ID del dispositivo",
            "manual": "Sustitución manual",
            "auto": "Detección automática",
            "unknown": "Desconocido"
          }
        },
        "defaultModeClarification": "Un modo elegido para un tipo de notificación siempre prevalece. Si no, las notificaciones de alarma, retardo de entrada, armado y recordatorio usan este modo por defecto, sea cual sea la gravedad que establezca el modo armado o el Editor de mensajes. Las reglas de SOS y de alertas de sensores usan el comportamiento por gravedad de abajo.",
        "receipts": {
          "title": "Seguimiento del recibo de la Companion App",
          "description": "Cuando es compatible, pide a la Companion App de Home Assistant que confirme que el teléfono recibió esta notificación. Esto no demuestra que el usuario la haya leído.",
          "automatic": "Automático",
          "request": "Pedir siempre",
          "disabled": "Desactivado"
        },
        "setupMoved": {
          "open": "Abrir los dispositivos de notificación",
          "enabled": "{{count}} activados",
          "enabled_one": "{{count}} activado",
          "removed": "{{count}} eliminados",
          "removed_one": "{{count}} eliminado",
          "total": "{{count}} destinos activos",
          "total_one": "{{count}} destino activo",
          "title": "La configuración de los dispositivos de notificación se ha movido",
          "help": "Los grupos, las reglas de eventos, las políticas de escalado, las plantillas del Editor de mensajes y el historial de notificaciones siguen en Notificaciones.",
          "description": "El descubrimiento de dispositivos, las preferencias de envío, las pruebas, la reparación, la seguridad de la Companion App y la eliminación ahora se gestionan juntos en Dispositivos."
        },
        "lockScreenPrivacy": {
          "full": "Mostrar todo el contenido",
          "title": "Privacidad de la pantalla de bloqueo",
          "hide_sensitive": "Ocultar los detalles sensibles",
          "generic": "Mostrar una alerta de alarma genérica",
          "hide_names": "Ocultar los nombres de usuarios y sensores",
          "duress": "Las notificaciones de coacción siempre usan una alerta genérica y discreta, y nunca muestran acciones ni contenido multimedia.",
          "companionNote": "En la Companion App este texto sustituye toda la alerta, no solo la vista de la pantalla de bloqueo, y las alertas ocultas no tienen botones ni imágenes. Una copia de la Companion App de un teléfono que pasó a RUBISE también sigue el ajuste más estricto de RUBISE.",
          "description": "Elige qué puede mostrar la aplicación RUBISE antes de desbloquear el teléfono. La bandeja de notificaciones autoritativa no cambia."
        },
        "alarmPresentation": {
          "title": "Alerta de alarma disparada",
          "description": "Cómo muestra este dispositivo una alarma disparada o un SOS. Las alertas de coacción siempre son discretas.",
          "defaultsPanel": "Los paneles de alarma empiezan con una alerta a pantalla completa y la sirena de la alarma.",
          "defaultsPersonal": "Los teléfonos personales empiezan con una notificación normal.",
          "style": "Estilo de alerta",
          "styles": {
            "notification": "Notificación",
            "full_screen": "Pantalla completa, sobre la pantalla de bloqueo"
          },
          "sound": "Sonido",
          "sounds": {
            "default": "Igual que los ajustes de notificación",
            "alarm": "Sirena de alarma",
            "notification": "Sonido de notificación",
            "vibrate": "Solo vibración",
            "silent": "Silencio"
          },
          "persistent": "Mantener hasta que se atienda",
          "repeatSound": "Repetir el sonido hasta que se abra",
          "reset": "Valores por defecto"
        },
        "actionInput": {
          "title": "Botones de alarma",
          "description": "Cómo confirma este teléfono Desarmar, Silenciar sirena y Falsa alarma desde una notificación. El PIN de la alarma basta, incluso desde la pantalla de bloqueo.",
          "noScreenLock": "Este teléfono no tiene bloqueo de pantalla, así que se usa el teclado de PIN hasta que configures uno.",
          "methods": {
            "device_unlock": "Desbloquear este teléfono (sin PIN)",
            "pin_keypad": "Teclado de PIN emergente",
            "pin_reply": "Escribir el PIN en la notificación"
          }
        },
        "receives": {
          "title": "Qué recibe este dispositivo",
          "description": "El propietario de cada teléfono puede cambiar esto en la aplicación RUBISE. Las alertas de seguridad y las que marques como siempre activas no se pueden desactivar.",
          "loadFailed": "No se pudo cargar esta lista. Inténtalo de nuevo.",
          "skipOwnActions": "Omitir mis propias acciones",
          "skipOwnActionsHelp": "No notificar a este dispositivo cuando él mismo armó o desarmó la alarma. Las alarmas, el SOS y los fallos siempre llegan.",
          "reasons": {
            "groups": "De {groups}",
            "direct": "Nombrado en la regla",
            "sensorRules": "De las reglas {rules}",
            "safety": "Siempre activa por seguridad",
            "admin": "Siempre activa (por ti)",
            "opt_in": "No se envía a sus grupos; el propietario puede activarla",
            "rule_off": "Desactivada en las reglas",
            "admins_only": "Solo los administradores pueden activar esto",
            "not_offered": "No se ofrece a este dispositivo"
          },
          "viaPerson": "como {{name}}"
        },
        "phoneSettings": {
          "title": "Este teléfono aplica sus propios ajustes de notificación",
          "upToDate": "Al día con Home Assistant",
          "waiting": "Esperando a que el teléfono sincronice los últimos cambios"
        }
      },
      "groups": {
        "builtin": {
          "all": "Todos los dispositivos",
          "securityAdmin": "Administrador de seguridad"
        }
      },
      "rules": "Reglas",
      "general": {
        "label": "General",
        "shortcuts": {
          "title": "Accesos directos",
          "devices": {
            "title": "Dispositivos",
            "description": "Revisa los dispositivos de notificación y el comportamiento del forzado del volumen.",
            "action": "Abrir dispositivos"
          },
          "groups": {
            "title": "Grupos",
            "description": "Crea y mantén los grupos de notificación.",
            "action": "Abrir grupos"
          },
          "rules": {
            "title": "Reglas",
            "description": "Elige quién recibe cada evento de la alarma.",
            "action": "Abrir reglas"
          },
          "escalation": {
            "title": "Escalado",
            "description": "Contacta con destinos adicionales si un incidente de alarma o de SOS sigue sin resolverse.",
            "action": "Abrir escalado"
          },
          "reminder": {
            "title": "Recordatorio",
            "description": "Configura las notificaciones de recordatorio de alarma que sigue disparada.",
            "action": "Abrir recordatorio"
          },
          "messageEditor": {
            "title": "Editor de mensajes",
            "description": "Personaliza el texto de las notificaciones por idioma y por evento.",
            "action": "Abrir el editor de mensajes"
          },
          "actionable": {
            "title": "Notificaciones interactivas",
            "description": "Permite que las notificaciones móviles de confianza ofrezcan acciones seguras de alarma y de SOS.",
            "action": "Abrir notificaciones interactivas"
          }
        }
      },
      "notificationMode": "Modo de notificación",
      "escalation": "Escalado",
      "reminder": "Recordatorio",
      "enabled": "activado",
      "groupTab": "Grupos",
      "enableNotifications": "Activar notificaciones",
      "enableNotificationsHelp": "Permite que RUBISE Home Alarm envíe notificaciones a los destinos configurados.",
      "noTargets": "No hay destinos de notificación configurados.",
      "silent": "Silencio",
      "vibrate": "Vibración",
      "sound": "Sonido",
      "sameAsNotificationMode": "Igual que el modo de notificación",
      "customEventMeta": "Evento personalizado: {{event}}",
      "notificationLanguage": "Idioma de las notificaciones",
      "delivery": "Envío",
      "deliveryHelp": "Este destino envía eventos personalizados en lugar de notificaciones móviles.",
      "notificationModeHelp": "Controla cómo recibe notificaciones este dispositivo.",
      "escalationHelp": "Repite las notificaciones mientras la alarma siga activa.",
      "repeatInterval": "Intervalo de repetición (segundos)",
      "maxRepeats": "Máximo de repeticiones",
      "maxRepeatsHelp": "0 = repetir hasta que la alarma deje de estar activa.",
      "escalationOverride": "Modo de escalado",
      "virtualAllHelp": "Grupo virtual que contiene todos los dispositivos de notificación activados.",
      "builtInGroupHelp": "Grupo integrado gestionado por RUBISE Home Alarm.",
      "customGroupHelp": "Grupo de destinos de notificación personalizado.",
      "noDevices": "Sin dispositivos.",
      "noEnabledDevices": "Sin dispositivos activados.",
      "customGroups": "Grupos personalizados",
      "customGroupsHelp": "Crea grupos de notificación reutilizables para las reglas.",
      "addGroup": "Añadir grupo",
      "editGroup": "Editar grupo",
      "addNotificationGroup": "Añadir grupo de notificación",
      "groupName": "Nombre del grupo",
      "groupNameRequired": "El nombre del grupo es obligatorio.",
      "internalKey": "Clave interna",
      "builtInFixedKey": "Este grupo integrado usa una clave fija.",
      "members": "Miembros",
      "noTargetsConfigured": "No hay destinos configurados.",
      "nobody": "Nadie",
      "ruleHelp": "Elige qué grupos o dispositivos reciben cada tipo de evento.",
      "disabled": "desactivado",
      "notifyGroups": "Notificar a los grupos",
      "stillTriggeredReminder": "Recordatorio de actividad con la alarma aún disparada",
      "stillTriggeredReminderHelp": "Pasada la pausa, envía un recordatorio mientras la alarma sigue disparada. Mantén exigida la nueva actividad de sensores para los recordatorios con control de actividad, o desactívala para los recordatorios por temporizador.",
      "requireNewSensorEvent": "Exigir nueva actividad de sensores",
      "requireNewSensorEventHelp": "Si está activado, los recordatorios solo se envían cuando hay nueva actividad de sensores después de la pausa. Desactívalo para enviar recordatorios por temporizador mientras la alarma sigue disparada.",
      "useWatchdogDelay": "Usar la duración del disparo como pausa",
      "useWatchdogDelayHelp": "Usa la duración del disparo del modo armado como pausa del recordatorio de actividad.",
      "customDelay": "Pausa del recordatorio de actividad (segundos)",
      "eventTypes": {
        "alarm_triggered": "Alarma disparada",
        "alarm_armed": "Alarma armada",
        "alarm_disarmed": "Alarma desarmada",
        "failed_pin": "PIN incorrecto",
        "locked_out": "Cuenta bloqueada",
        "sensor_anomaly": "Anomalía de sensor",
        "sos_triggered": "SOS / coacción",
        "entry_delay_started": "Retardo de entrada iniciado",
        "alarm_still_triggered_reminder": "Alarma aún disparada (recordatorio)",
        "sensor_offline": "Sensor sin conexión",
        "sensor_battery_low": "Batería del sensor baja",
        "sensor_tamper": "Sabotaje del sensor",
        "sensor_alert": "Alertas de sensores",
        "armed_with_open_sensors": "Armada con sensores abiertos"
      },
      "notifyGroupsLabel": "Notificar a los grupos",
      "modes": {
        "silent": "Silencio",
        "vibrate": "Vibración",
        "sound": "Sonido"
      },
      "messageEditor": {
        "title": "Editor de mensajes",
        "description": "Personaliza los títulos y los mensajes de las notificaciones. Las plantillas se pueden sustituir de forma global por idioma o para un dispositivo de notificación concreto. Si una plantilla personalizada no es válida, RUBISE recurre a valores seguros por defecto para que las notificaciones nunca se bloqueen.",
        "enableCustomTemplates": "Activar las plantillas de mensajes personalizadas",
        "enableCustomTemplatesHelp": "Si está desactivado, RUBISE usa los valores por defecto integrados del idioma para todas las notificaciones.",
        "language": {
          "label": "Idioma",
          "devicesUsing": "{count} dispositivo(s) usan este idioma de notificación.",
          "impact": "Los cambios aquí afectan a {count} dispositivo(s), salvo que tengan su propia sustitución de dispositivo."
        },
        "eventType": {
          "label": "Tipo de evento",
          "defaultDescription": "Plantilla para este evento de notificación."
        },
        "editor": "Plantilla",
        "titleField": "Título",
        "messageField": "Mensaje",
        "subtitleField": "Subtítulo",
        "imageField": "Imagen de la notificación",
        "imageHelp": "Ruta opcional de Home Assistant que empiece por /api/ o /local/. RUBISE descarga una sola imagen directamente con la cuenta con la que has iniciado sesión; se rechazan las redirecciones, los tipos no admitidos y los archivos de más de 2 MB.",
        "imagePreview": "Imagen: {path}",
        "advancedActions": "Etiquetas de acción opcionales",
        "primaryAction": "Etiqueta de la acción principal",
        "secondaryAction": "Etiqueta de la acción secundaria",
        "actionLabelsHelp": "Las etiquetas de acción se guardan para las plataformas de notificación compatibles. Déjalas en blanco para heredar los valores por defecto.",
        "placeholders": {
          "title": "Variables disponibles",
          "description": "Haz clic en una variable para copiarla. Solo se permiten las variables de la lista; las variables desconocidas o no seguras se rechazan durante la validación. Usa variables de etiqueta traducida, como {mode_label}, {alarm_state_label} y {severity_label}, para que el texto sea fácil de entender para quien lo recibe.",
          "translatedLabels": "Etiquetas traducidas",
          "translatedLabelsHelp": "Úsalas para los estados de alarma, los modos, la gravedad, los tipos de sensor, los orígenes, las acciones, los resultados y los motivos en el idioma de notificación seleccionado.",
          "namesAndIds": "Nombres e ID",
          "namesAndIdsHelp": "Nombres e identificadores del evento, como los datos del sensor, la zona, el usuario, el incidente, la regla o la programación.",
          "timing": "Tiempos",
          "timingHelp": "Las variables de hora legibles, como {duration_text} y {remaining_text}, se localizan en el idioma de notificación seleccionado.",
          "rawAdvanced": "Valores avanzados sin procesar",
          "rawAdvancedHelp": "Las variables sin procesar pueden ser útiles para el diagnóstico o para automatizaciones externas, pero pueden mostrar ID guardados, como armed_home.",
          "other": "Otras variables",
          "otherHelp": "Valores seguros adicionales admitidos por este evento de notificación."
        },
        "preview": {
          "title": "Vista previa",
          "action": "Previsualizar mensaje",
          "ok": "Vista previa correcta",
          "invalid": "Plantilla no válida"
        },
        "defaultPreview": "Valor por defecto del idioma",
        "customPreview": "Vista previa personalizada",
        "resetEvent": "Restablecer evento",
        "resetLanguage": "Restablecer idioma",
        "resetAll": "Restablecer todas las plantillas",
        "sendTest": "Enviar prueba",
        "testTarget": "Destino de la prueba",
        "selectTarget": "Elige un dispositivo o un grupo",
        "testHelp": "Envía una notificación de prueba con datos de evento de ejemplo. El enrutado y el comportamiento por gravedad no cambian.",
        "testSent": "Notificación de prueba enviada.",
        "saved": "Plantilla de notificación guardada.",
        "futureReady": "Este tipo de evento está disponible para plantillas, pero puede que el flujo actual aún no lo emita.",
        "emergencyWarning": "Los mensajes de SOS, coacción y alarma disparada son mensajes de emergencia. Mantenlos claros y reconocibles.",
        "fallback": {
          "custom": "Usando una plantilla personalizada",
          "languageDefault": "Usando el valor por defecto del idioma",
          "englishDefault": "Usando el valor por defecto en inglés",
          "hardcoded": "Usando la alternativa de emergencia"
        },
        "validation": {
          "empty_required": "Este campo es obligatorio para este evento de emergencia",
          "unsupported_syntax": "Solo se admiten variables sencillas del tipo {name}. No se permiten paréntesis, corchetes, | ni ;.",
          "invalid_media_path": "Usa una ruta de imagen segura de Home Assistant /api/ o /local/",
          "media_placeholders_not_supported": "Las rutas de imagen no pueden contener variables",
          "unknown_placeholder": "Variable desconocida",
          "sensitive_placeholder": "No se permiten variables sensibles",
          "too_long": "El texto es demasiado largo",
          "missing_recommended_placeholder": "Falta una variable recomendada",
          "critical_terms_missing": "Las plantillas de emergencia deben mencionar claramente el tipo de emergencia",
          "target_required": "Elige un destino de prueba",
          "save_failed": "Falló el guardado",
          "preview_failed": "Falló la vista previa",
          "test_failed": "Falló la prueba",
          "invalid": "Plantilla no válida",
          "errorTitle": "Error de plantilla",
          "raw_duration_seconds": "Esto usa segundos sin procesar. Usa {duration_text} o {remaining_text} para una notificación más natural.",
          "raw_enum_placeholder": "Esta variable inserta un valor interno. Usa la variable *_label correspondiente para obtener un texto de notificación traducido."
        },
        "importExport": "Importar / Exportar",
        "importExportHelp": "Exporta solo las sustituciones personalizadas. Las importaciones se validan antes de sustituir las sustituciones actuales.",
        "exportTemplates": "Exportar plantillas",
        "importTemplates": "Importar plantillas",
        "importJson": "JSON de las plantillas",
        "importInvalidJson": "La importación de plantillas debe ser un JSON válido.",
        "importFailed": "Falló la importación de las plantillas.",
        "importSucceeded": "Importación de plantillas completada.",
        "loadFailed": "No se pudieron cargar las plantillas de notificación.",
        "updateFailed": "No se pudieron actualizar las plantillas de notificación.",
        "resetFailed": "No se pudieron restablecer las plantillas de notificación.",
        "exportFailed": "Falló la exportación de las plantillas.",
        "scope": {
          "label": "Ámbito de edición",
          "language": "Idioma",
          "device": "Dispositivo"
        },
        "device": {
          "label": "Dispositivo",
          "fallback": "Idioma del dispositivo: {language}. Orden de recurso: sustitución del dispositivo, luego sustitución del idioma, luego valor por defecto del idioma y por último el valor por defecto en inglés.",
          "inheritsLanguage": "Este dispositivo hereda actualmente la plantilla personalizada de {language} hasta que guardes una sustitución de dispositivo."
        },
        "titleTemplate": {
          "label": "Plantilla del título"
        },
        "bodyTemplate": {
          "label": "Plantilla del mensaje"
        },
        "resetDevice": "Restablecer dispositivo",
        "fallbackChain": "Sustitución del dispositivo -> sustitución del idioma -> valor por defecto del idioma -> valor por defecto en inglés -> alternativa de emergencia",
        "statusHelp": "La plantilla seleccionada sigue automáticamente la cadena de alternativas. El texto personalizado no válido se ignora en el momento del envío.",
        "actions": {
          "save": "Guardar sustitución",
          "reset": "Restablecer el valor por defecto",
          "test": "Enviar notificación de prueba",
          "import": "Importar plantillas",
          "export": "Exportar plantillas",
          "saveLanguageOverride": "Guardar sustitución de idioma",
          "saveDeviceOverride": "Guardar sustitución de dispositivo",
          "resetThisEvent": "Restablecer este evento",
          "resetSelectedLanguage": "Restablecer el idioma seleccionado",
          "resetSelectedDevice": "Restablecer el dispositivo seleccionado",
          "resetAllCustomTemplates": "Restablecer todas las plantillas personalizadas"
        },
        "status": {
          "usingDefault": "Usando el valor por defecto",
          "languageOverride": "Sustitución de idioma personalizada activa",
          "deviceOverride": "Sustitución de dispositivo personalizada activa",
          "deviceAndLanguageOverride": "Sustitución de dispositivo activa; también existe una sustitución de idioma",
          "inheritsLanguageOverride": "Heredando la sustitución de idioma",
          "invalidIgnored": "Sustitución no válida ignorada",
          "unsavedChanges": "Cambios sin guardar",
          "languageOverrideActive": "Sustitución de idioma personalizada activa",
          "deviceOverrideActive": "Sustitución de dispositivo personalizada activa",
          "languageOverrideAvailable": "Sustitución de idioma disponible"
        },
        "errors": {
          "unknownPlaceholder": "Variable desconocida",
          "noDevices": "Todavía no hay dispositivos de notificación configurados. Añade un dispositivo de notificación antes de crear sustituciones de mensajes específicas de un dispositivo.",
          "saveFailed": "Falló el guardado",
          "previewFailed": "Falló la vista previa"
        },
        "confirmReset": {
          "title": "¿Restablecer la plantilla de notificación?",
          "body": "¿Restablecer esta sustitución al valor heredado por defecto? El envío seguirá usando la cadena de alternativas.",
          "allBody": "¿Restablecer todas las plantillas de notificación personalizadas? Se conservan los valores por defecto integrados del idioma."
        },
        "mode": {
          "languageTemplates": "Plantillas de idioma",
          "deviceTemplates": "Plantillas de dispositivo"
        },
        "languageList": {
          "title": "Plantillas de idioma",
          "deviceCount": "{count} dispositivo(s)",
          "customCount": "{count} plantilla(s) personalizada(s)",
          "usingDefaults": "Valores por defecto"
        },
        "deviceList": {
          "title": "Plantillas de dispositivo",
          "customCount": "{count} sustitución(es) de dispositivo",
          "usingInherited": "Usando plantillas del idioma o por defecto"
        },
        "inheritedPreview": "Alternativa heredada",
        "devicePreview": "Vista previa personalizada del dispositivo",
        "resetOptions": "Opciones de restablecimiento",
        "resetOptionsHelp": "Las acciones de restablecimiento solo quitan las sustituciones personalizadas. Los valores por defecto integrados y el comportamiento de alternativa seguro para auditoría siguen disponibles.",
        "fallbackOrder": {
          "title": "Orden de alternativas",
          "view": "Ver el orden de alternativas",
          "deviceOverride": "Sustitución del dispositivo",
          "languageOverride": "Sustitución del idioma",
          "languageDefault": "Valor por defecto del idioma",
          "englishDefault": "Valor por defecto en inglés",
          "emergencyFallback": "Alternativa de emergencia"
        },
        "warnings": {
          "title": "Advertencia de la plantilla",
          "saveAnyway": "Guardar de todos modos",
          "ignoreForTemplate": "Ignorar en esta plantilla",
          "insertPlaceholder": "Insertar {placeholder}",
          "missingPlaceholder": {
            "title": "Falta una variable recomendada: {placeholder}",
            "description": "Esta variable inserta el estado de alarma o el valor del evento traducido por RUBISE, como Disparada, Armada (en casa) o Desarmada. Puede ayudar a quien lo recibe a entender qué causó la notificación, pero puedes omitirla si tu redacción personalizada es más clara."
          },
          "emergencyClarity": {
            "title": "Advertencia de claridad en una emergencia",
            "description": "Esta notificación se usa en situaciones de SOS, coacción, pánico o emergencia. Deja claro al destinatario el tipo de emergencia. Puedes usar {incident_type}, {source}, {time} o tu propia redacción clara en este idioma."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} muestra el valor guardado, no el texto traducido",
            "description": "Esto inserta el valor interno, como armed_home. Usa {replacement} cuando quienes lo reciben deban ver el texto en su idioma de notificación."
          }
        },
        "stateLabels": {
          "title": "Etiquetas de estado",
          "description": "{alarm_state_label}, {mode_label} y {severity_label} usan las etiquetas traducidas de RUBISE para el idioma de notificación seleccionado. Las variables sin procesar, como {mode}, siguen disponibles para plantillas avanzadas o de diagnóstico.",
          "triggered": "Disparada",
          "armedHome": "Armada (en casa)",
          "armedAway": "Armada (ausente)",
          "disarmed": "Desarmada",
          "pending": "Pendiente",
          "sosTriggered": "SOS / Coacción activado",
          "sosCleared": "SOS / Coacción cerrado"
        },
        "unsaved": {
          "title": "Cambios de plantilla sin guardar",
          "body": "Tienes cambios de plantilla sin guardar. Guárdalos, descártalos o cancela para seguir editando.",
          "save": "Guardar",
          "discard": "Descartar",
          "cancel": "Cancelar"
        },
        "actionLabels": {
          "acknowledge": "Reconocer",
          "arm": "Armar",
          "arm_now": "Armar ahora",
          "clear": "Cerrar",
          "clear_with_pin": "Cerrar con PIN",
          "disarm": "Desarmar",
          "disarm_with_pin": "Desarmar con PIN",
          "false_alarm": "Falsa alarma",
          "false_alarm_with_pin": "Falsa alarma (PIN)",
          "open": "Acción de abrir",
          "open_rubise": "Abrir RUBISE",
          "silence": "Acción de silenciar",
          "silence_siren": "Silenciar sirena",
          "silence_siren_with_pin": "Silenciar sirena (PIN)"
        },
        "delivery": {
          "title": "Comportamiento de envío",
          "description": "Elige cómo se envía este evento. Esto controla el comportamiento silencioso, con vibración, con sonido y de forzado del volumen, no el texto del mensaje.",
          "resolved": "Envío resuelto: {behavior} de {source}.",
          "preview": "Envío: {behavior} de {source}.",
          "guideTitle": "Guía del comportamiento de envío",
          "guide": "El valor por defecto del evento mantiene el comportamiento recomendado por RUBISE para el tipo de notificación seleccionado. El valor por defecto del dispositivo usa el modo Silencio, Vibración o Sonido por defecto de cada dispositivo de destino. Las opciones de gravedad usan la tabla de comportamiento por gravedad de ese dispositivo y pueden usar el forzado del volumen si el dispositivo lo permite.",
          "options": {
            "inherit": "Usar el valor por defecto del evento",
            "device_default": "Usar el modo por defecto del dispositivo",
            "info": "Información",
            "warning": "Advertencia",
            "critical": "Crítica",
            "emergency": "Emergencia",
            "rule_severity": "Usar la gravedad de la regla"
          },
          "optionDescriptions": {
            "inherit": "Usa el comportamiento de envío por defecto de RUBISE para este tipo de evento.",
            "device_default": "Usa el modo de notificación por defecto de cada dispositivo de destino. Es la vía normal del ciclo de la alarma.",
            "info": "Envía como Información usando el comportamiento de gravedad Información de cada dispositivo.",
            "warning": "Envía como Advertencia usando el comportamiento de gravedad Advertencia de cada dispositivo.",
            "critical": "Envía como Crítica usando el comportamiento de gravedad Crítica de cada dispositivo.",
            "emergency": "Envía como Emergencia usando el comportamiento de gravedad Emergencia de cada dispositivo.",
            "rule_severity": "Usa la gravedad que lleva la regla de alerta de sensor o el contexto del evento."
          },
          "sources": {
            "runtime_override": "sustitución de vista previa",
            "device_override": "sustitución de dispositivo",
            "language_override": "sustitución de idioma",
            "event_default": "valor por defecto del evento",
            "safe_fallback": "alternativa segura"
          },
          "testResult": "La última prueba usó {behavior} de {source}. Modo efectivo: {mode}. Forzado del volumen: {override}.",
          "ruleSeverityUnavailable": "La gravedad de la regla solo se muestra para los tipos de notificación que llevan una gravedad de regla o de evento, como las alertas de sensores.",
          "recommendations": {
            "general": "Usa el valor por defecto del evento salvo que este evento necesite una sustitución de envío deliberada.",
            "alarm": "Recomendado para los eventos del ciclo de la alarma: Usar el modo por defecto del dispositivo, para que las notificaciones relacionadas con la alarma sigan el modo de notificación por defecto de cada dispositivo.",
            "sos": "Recomendado para los eventos de SOS / Coacción: gravedad Emergencia, salvo que una política de coacción silenciosa mantenga el envío en silencio a propósito.",
            "sensorAlert": "Recomendado para las alertas de sensores: Usar la gravedad de la regla, para que cada regla de alerta decida si la notificación es de información, advertencia, crítica o emergencia."
          },
          "selected": "Seleccionado: {behavior}",
          "useEventDefaultWithValue": "Usar el valor por defecto del evento · {behavior}",
          "useInheritedWithValue": "Usar el comportamiento heredado · {behavior} de {source}",
          "fromSource": "{behavior} de {source}",
          "effective": "Efectivo: {behavior}",
          "sourceLabel": "Origen: {source}",
          "behavior": {
            "inherit": "Comportamiento heredado",
            "device_default": "Modo por defecto del dispositivo",
            "info": "Información",
            "warning": "Advertencia",
            "critical": "Crítica",
            "emergency": "Emergencia",
            "rule_severity": "Gravedad de la regla"
          },
          "source": {
            "runtime_override": "Sustitución de vista previa",
            "device_override": "Sustitución de dispositivo",
            "language_override": "Sustitución de idioma",
            "event_default": "Valor por defecto del evento",
            "rule_severity": "Regla de alerta de sensor",
            "safe_fallback": "Alternativa segura",
            "invalid_fallback": "Alternativa no válida",
            "languageOverrideNamed": "Sustitución del idioma {language}",
            "deviceOverrideNamed": "Sustitución del dispositivo {device}"
          },
          "receipts": {
            "title": "Confirmación de recibo de la Companion App",
            "description": "Pide a la Companion App de Home Assistant que confirme que esta notificación llegó al dispositivo móvil. Los destinos no compatibles siguen mostrándose solo como aceptados por Home Assistant.",
            "inherit": "Usar los ajustes del dispositivo y del historial",
            "request": "Pedir confirmación de recibo",
            "disabled": "No pedir recibos"
          },
          "modeSeverityInheritance": "Para Alarma disparada y Recordatorio de alarma que sigue disparada, Heredar usa la gravedad del modo armado registrada cuando empieza el incidente. Una elección explícita en el Editor de mensajes tiene prioridad; elegir explícitamente el valor por defecto del dispositivo ignora la gravedad del modo."
        },
        "testFailed": "No se pudo enviar la notificación de prueba.",
        "rubise": {
          "deviceDeliveryNote": "Este teléfono usa la aplicación RUBISE. Tu título, tu texto y las etiquetas de los botones se muestran tal como los escribes. La gravedad solo elige entre crítica y emergencia; el sonido, la vibración y el volumen forzado se aplican solo a los teléfonos con la aplicación Companion.",
          "companionBehavior": "Sigue el comportamiento elegido: sonido, vibración, canal de notificación y volumen forzado cuando el dispositivo lo permite.",
          "appBehavior": "Muestra tu título, tu texto y tus botones. Las alertas de alarma, SOS y coacción siempre usan el canal de alarma, la gravedad elige entre crítica y emergencia, y la coacción permanece en silencio. Los ajustes de notificaciones del propio teléfono pueden hacer las alertas más discretas.",
          "lengthHint": "Con el envío por la nube, los teléfonos con la aplicación RUBISE muestran hasta 128 bytes de título y 512 bytes de texto.",
          "actionLengthHint": "Con el envío por la nube, los teléfonos con la aplicación RUBISE muestran hasta 40 caracteres por etiqueta de botón.",
          "titleCut": "Este título supera los 128 bytes y se acortará con el envío por la nube.",
          "bodyCut": "Este texto supera los 512 bytes y se acortará con el envío por la nube.",
          "speechNote": "Las alertas habladas que no deben decir nombres usan tu texto solo si no tiene marcadores de persona, sensor o zona. Si no, usan la redacción estándar.",
          "lockScreenNote": "Si un teléfono oculta los detalles de las alertas en la pantalla de bloqueo, la aplicación RUBISE muestra allí su texto genérico en lugar de este mensaje.",
          "previewTitle": "Vista previa de la aplicación RUBISE: {{device}}",
          "previewSeverity": "Se muestra como: {{severity}}",
          "severity": {
            "emergency": "Emergencia (canal de alarma)",
            "critical": "Crítica (canal de alarma)",
            "high": "Prioridad alta",
            "app_default": "Predeterminado de la aplicación"
          }
        },
        "textFallback": "Sin un texto propio, este evento usa tu texto para «{{event}}»."
      },
      "messageEvents": {
        "alarmTriggered": "Alarma disparada",
        "alarmDisarmed": "Alarma desarmada",
        "alarmArmed": "Alarma armada",
        "alarmArmedHome": "Armar en casa",
        "alarmArmedAway": "Armar ausente",
        "alarmArmedNight": "Armar de noche",
        "alarmArmedVacation": "Armar en vacaciones",
        "alarmArmedCustomBypass": "Armar con anulación personalizada",
        "alarmPending": "Alarma pendiente",
        "entryDelay": "Retardo de entrada",
        "exitDelay": "Retardo de salida",
        "invalidPin": "PIN no válido",
        "failedPin": "PIN incorrecto",
        "pinLockout": "Bloqueo por PIN",
        "lockedOut": "Bloqueo del sistema",
        "sensorAlert": "Alerta de sensor",
        "zoneAlert": "Alerta de zona",
        "sosIncidentCreated": "Incidente de SOS creado",
        "sosIncidentCleared": "Incidente de SOS cerrado",
        "duressIncidentCreated": "Incidente de coacción creado",
        "duressIncidentCleared": "Incidente de coacción cerrado",
        "sosTriggered": "SOS / Coacción activado",
        "reminderAlarmActive": "Recordatorio de alarma aún activa",
        "alarmStillActive": "Alarma aún activa",
        "reminderSensorOpen": "Recordatorio de sensor aún abierto",
        "sensorAnomaly": "Anomalía de sensor",
        "rfBridgeSensorEvent": "Evento de sensor de RF Bridge",
        "rfBridgeWarning": "Advertencia de RF Bridge",
        "esphomePanelCommandResult": "Resultado de un comando del panel ESPHome",
        "vacationScheduleRun": "Ejecución de una programación de vacaciones",
        "alarmSchedulerRun": "Ejecución del programador de alarma",
        "actionScheduleRun": "Ejecución de una programación de acciones",
        "alarmEscalation": "Escalado de alarma",
        "sosEscalation": "Escalado de SOS",
        "duressEscalation": "Escalado de coacción",
        "alarmTriggeredActionable": "Alarma disparada con acciones",
        "sosIncidentCreatedActionable": "Incidente de SOS creado con acciones",
        "duressIncidentCreatedActionable": "Incidente de coacción creado con acciones",
        "notificationActionResult": "Resultado de una acción de notificación",
        "alarmActionDisarmAccepted": "Desarmado de la alarma aceptado",
        "alarmActionDisarmRejected": "Desarmado de la alarma rechazado",
        "sosActionClearAccepted": "Cierre de SOS aceptado",
        "sosActionClearRejected": "Cierre de SOS rechazado",
        "sosActionAcknowledgeAccepted": "Reconocimiento de SOS aceptado",
        "sosActionAcknowledgeRejected": "Reconocimiento de SOS rechazado",
        "notificationActionExpired": "Acción de notificación caducada",
        "notificationActionNoLongerApplies": "La acción de notificación ya no se aplica",
        "alarmStillTriggeredReminder": "Recordatorio de alarma aún disparada",
        "alarmStillTriggeredReminderActionable": "Recordatorio de alarma aún disparada con acciones",
        "sosStillActiveReminder": "Recordatorio de SOS aún activo",
        "sosStillActiveReminderActionable": "Recordatorio de SOS aún activo con acciones",
        "duressStillActiveReminder": "Recordatorio de coacción aún activa",
        "duressStillActiveReminderActionable": "Recordatorio de coacción aún activa con acciones",
        "entryDelayStarted": "Retardo de entrada iniciado",
        "entryDelayStartedActionable": "Retardo de entrada iniciado con acciones",
        "entryDelayActionDisarmAccepted": "Desarmado en el retardo de entrada aceptado",
        "entryDelayActionDisarmRejected": "Desarmado en el retardo de entrada rechazado",
        "phoneDepartureQuickArmPrompt": "Aviso de armado rápido por salida del teléfono",
        "smartArmConfirmation": "Confirmación de armado inteligente",
        "phoneDepartureArmSuccess": "Armado por salida del teléfono correcto",
        "phoneDepartureArmBlocked": "Armado por salida del teléfono bloqueado",
        "phoneDepartureArmFailed": "Armado por salida del teléfono fallido",
        "phoneDepartureArmSkipped": "Armado por salida del teléfono omitido",
        "armRequestAlreadyArmed": "Solicitud de armado con la alarma ya armada",
        "sensorTamper": "Sabotaje del sensor",
        "sensorOffline": "Sensor sin conexión",
        "sensorBatteryLow": "Batería del sensor baja",
        "alarmActionSilenceAccepted": "Silenciado de sirena aceptado",
        "alarmActionSilenceRejected": "Silenciado de sirena rechazado",
        "armedWithOpenSensors": "Armada con sensores abiertos",
        "userAbsenceStarted": "Ausencia iniciada",
        "userAbsenceEnded": "Ausencia terminada"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Se envía cuando la alarma pasa al estado disparada.",
        "alarm_disarmed": "Se envía cuando se desarma la alarma.",
        "alarm_armed": "Se envía cuando se arma la alarma.",
        "alarm_armed_home": "Se envía cuando se arma el modo En casa.",
        "alarm_armed_away": "Se envía cuando se arma el modo Ausente.",
        "alarm_armed_night": "Se envía cuando se arma el modo Noche.",
        "alarm_armed_vacation": "Se envía cuando se arma el modo Vacaciones.",
        "alarm_armed_custom_bypass": "Se envía cuando se arma el modo Anulación personalizada.",
        "alarm_pending": "Se envía durante el retardo de entrada o de salida.",
        "entry_delay": "Se envía cuando empieza el retardo de entrada.",
        "exit_delay": "Se envía cuando empieza el retardo de salida.",
        "invalid_pin": "Se envía cuando se introduce un PIN no válido.",
        "failed_pin": "Se envía cuando falla un intento de PIN.",
        "pin_lockout": "Se envía cuando el bloqueo por PIN está activo.",
        "locked_out": "Se envía cuando el sistema está bloqueado.",
        "sensor_alert": "Se envía cuando se activa una regla de alerta de sensor.",
        "zone_alert": "Se envía cuando se activa una regla de alerta de zona.",
        "sos_incident_created": "Se envía cuando se crea un incidente de emergencia de SOS.",
        "sos_incident_cleared": "Se envía cuando se cierra un incidente de SOS.",
        "duress_incident_created": "Se envía cuando se usa un PIN de coacción o un origen de coacción.",
        "duress_incident_cleared": "Se envía cuando se cierra un incidente de coacción.",
        "sos_triggered": "Se envía cuando se activa un SOS o una coacción.",
        "reminder_alarm_active": "Se envía cuando la alarma sigue activa y los recordatorios están activados.",
        "alarm_still_active": "Se envía mientras la alarma sigue activa.",
        "reminder_sensor_open": "Se envía cuando un sensor vigilado sigue abierto.",
        "sensor_anomaly": "Se envía cuando RUBISE informa de una anomalía de sensor.",
        "rf_bridge_sensor_event": "Se envía para las notificaciones de actividad de sensores de RF Bridge.",
        "rf_bridge_warning": "Se envía para las notificaciones de advertencia de RF Bridge.",
        "esphome_panel_command_result": "Se envía cuando un comando del panel ESPHome informa de un resultado.",
        "vacation_schedule_run": "Se envía cuando se ejecuta una programación de vacaciones.",
        "alarm_scheduler_run": "Se envía cuando se ejecuta una programación de alarma.",
        "action_schedule_run": "Se envía cuando se ejecuta una programación de acciones.",
        "alarm_escalation": "Se envía cuando se activa el escalado de la alarma después de que esta siga disparada.",
        "sos_escalation": "Se envía cuando se activa el escalado de SOS después de que un incidente siga activo.",
        "duress_escalation": "Se envía cuando se activa el escalado de coacción después de que un incidente de coacción siga activo.",
        "alarm_triggered_actionable": "Se envía cuando la alarma pasa al estado disparada y los botones interactivos están activados.",
        "sos_incident_created_actionable": "Se envía cuando se crea un incidente de emergencia de SOS y los botones interactivos están activados.",
        "duress_incident_created_actionable": "Se envía cuando se crea un incidente de coacción y los botones interactivos están activados.",
        "notification_action_result": "Se envía después de que se acepte o se rechace una acción de notificación.",
        "alarm_action_disarm_accepted": "Se envía al dispositivo que actúa cuando el desarmado desde la notificación se completa con éxito.",
        "alarm_action_disarm_rejected": "Se envía al dispositivo que actúa cuando se rechaza el desarmado desde la notificación.",
        "sos_action_clear_accepted": "Se envía al dispositivo que actúa cuando el cierre de SOS se completa con éxito.",
        "sos_action_clear_rejected": "Se envía al dispositivo que actúa cuando se rechaza el cierre de SOS.",
        "sos_action_acknowledge_accepted": "Se envía al dispositivo que actúa cuando el reconocimiento de SOS se completa con éxito.",
        "sos_action_acknowledge_rejected": "Se envía al dispositivo que actúa cuando se rechaza el reconocimiento de SOS.",
        "notification_action_expired": "Se envía cuando ha caducado una acción de notificación sin PIN.",
        "notification_action_no_longer_applies": "Se envía cuando una acción de notificación ya no coincide con el estado actual de la alarma o del incidente.",
        "alarm_still_triggered_reminder": "Se envía cuando la alarma sigue disparada y las notificaciones de recordatorio están activadas.",
        "alarm_still_triggered_reminder_actionable": "Se envía cuando la alarma sigue disparada y las notificaciones de recordatorio incluyen botones de acción.",
        "sos_still_active_reminder": "Se envía cuando un incidente de SOS sigue activo y las notificaciones de recordatorio están activadas.",
        "sos_still_active_reminder_actionable": "Se envía cuando un incidente de SOS sigue activo y las notificaciones de recordatorio incluyen botones de acción.",
        "duress_still_active_reminder": "Se envía cuando un incidente de coacción sigue activo y las notificaciones de recordatorio están activadas.",
        "duress_still_active_reminder_actionable": "Se envía cuando un incidente de coacción sigue activo y las notificaciones de recordatorio incluyen botones de acción.",
        "entry_delay_started": "Se envía cuando un sensor protegido inicia el retardo de entrada antes de que la alarma se dispare del todo.",
        "entry_delay_started_actionable": "Se envía cuando empieza el retardo de entrada y los botones interactivos están activados.",
        "entry_delay_action_disarm_accepted": "Se envía al dispositivo que actúa cuando el desarmado en el retardo de entrada se completa con éxito.",
        "entry_delay_action_disarm_rejected": "Se envía al dispositivo que actúa cuando se rechaza el desarmado en el retardo de entrada.",
        "phone_departure_quick_arm_prompt": "Se envía al dispositivo de salida configurado cuando un perfil pide la aprobación del armado rápido.",
        "smart_arm_confirmation": "Se envía a los teléfonos que pueden armar cuando un disparador de armado inteligente pide confirmación.",
        "phone_departure_arm_success": "Se envía cuando una solicitud de armado por salida del teléfono se completa con éxito.",
        "phone_departure_arm_blocked": "Se envía cuando se bloquea una solicitud de armado por salida del teléfono, por ejemplo si la alarma ya está armada.",
        "phone_departure_arm_failed": "Se envía cuando una solicitud de armado por salida del teléfono no supera la validación normal.",
        "phone_departure_arm_skipped": "Se envía cuando un perfil de salida del teléfono omite a propósito el armado o el aviso.",
        "arm_request_already_armed": "Se envía cuando se rechaza una solicitud de armado porque la alarma ya está armada.",
        "sensor_tamper": "Se envía cuando un sensor MQTT informa de un sabotaje.",
        "sensor_battery_low": "Se envía cuando un sensor MQTT informa de batería baja.",
        "sensor_offline": "Se envía cuando un sensor MQTT informa de que está sin conexión o deja de enviar mensajes durante más de su tiempo de supervisión.",
        "alarm_action_silence_accepted": "Se envía al dispositivo que actúa cuando silenciar la sirena desde una notificación se completa con éxito.",
        "alarm_action_silence_rejected": "Se envía al dispositivo que actúa cuando falla silenciar la sirena desde una notificación.",
        "armed_with_open_sensors": "Se envía cuando la alarma se arma mientras una puerta, una ventana o un contacto sigue abierto.",
        "user_absence_started": "Se envía a los teléfonos propios de la persona ausente cuando empieza su ausencia o cambia su hora de fin. La variable de texto «hasta» se lee «hasta» más la hora de fin, o «hasta que alguien termine tu ausencia».",
        "user_absence_ended": "Se envía a los teléfonos propios de la persona cuando su ausencia termina o caduca."
      },
      "actionable": {
        "title": "Interactivas",
        "description": "Añade botones opcionales en las notificaciones móviles para los eventos de alarma y de SOS/Coacción. Las notificaciones existentes no cambian mientras esto esté desactivado.",
        "defaultOff": "Desactivado por defecto. Actívalo solo para dispositivos con la aplicación móvil de confianza. Las acciones protegidas con PIN siguen siendo válidas y se comprueban con el estado actual de la alarma o del SOS cuando se pulsan.",
        "enable": "Activar las notificaciones interactivas",
        "enableHelp": "Permite que RUBISE adjunte botones de acción seguros a las notificaciones móviles seleccionadas.",
        "openUri": "Abrir el URI de RUBISE",
        "openUriHelp": "URI que usa la acción Abrir RUBISE, por ejemplo /lovelace o la ruta de un panel de control.",
        "openRubise": "Mostrar la acción Abrir RUBISE",
        "requireUnlock": "Exigir el desbloqueo del dispositivo cuando sea compatible",
        "expiration": "Antigüedad máxima de la acción (segundos)",
        "expirationHelp": "Usa 0 para no tener límite de tiempo, o de 60 a 604800 segundos. El botón sigue siendo de un solo uso y solo funciona mientras sigan vigentes el mismo incidente, el mismo estado de la alarma, la misma asignación del dispositivo y el mismo permiso del usuario.",
        "display": {
          "title": "Visualización de las notificaciones interactivas",
          "description": "Controla cómo aparecen en los dispositivos móviles las notificaciones interactivas de alarma y de SOS. Los modos de sustitución solo afectan a la notificación visible; no revocan las acciones antiguas protegidas con PIN.",
          "mode": "Modo de visualización de las notificaciones interactivas",
          "compatibility": "Modo de compatibilidad",
          "compatibilityDescription": "Mantiene el comportamiento actual de las notificaciones. La mejor compatibilidad y el valor por defecto de los sistemas existentes.",
          "replace_per_incident": "Sustituir por incidente",
          "replace_per_incidentDescription": "Usa una sola notificación interactiva visible por incidente de alarma o de SOS. Las actualizaciones de retardo de entrada, disparo, recordatorio y escalado sustituyen la notificación anterior del incidente en las aplicaciones móviles compatibles.",
          "clear_then_replace": "Borrar y luego sustituir",
          "clear_then_replaceDescription": "Borra la notificación visible anterior del incidente antes de enviar la actualizada. Úsalo solo si Sustituir por incidente no es fiable en tu dispositivo Android.",
          "warning": "Esto solo afecta a la presentación de las notificaciones. Las acciones protegidas con PIN de notificaciones antiguas siguen requiriendo un PIN válido y se evalúan con el estado actual de la alarma o del SOS."
        },
        "alarm": {
          "title": "Acciones de alarma disparada",
          "description": "Añade acciones seguras a las notificaciones de alarma disparada. Desarmar siempre pide un PIN y pasa por el flujo normal de la alarma.",
          "enable": "Activar las acciones de alarma",
          "enableHelp": "Adjunta acciones a las notificaciones de alarma disparada.",
          "disarmWithPin": "Mostrar Desarmar con PIN",
          "pinSafety": "Desarmar desde una notificación nunca se salta la validación del PIN ni el bloqueo. Las acciones protegidas con PIN se pueden seguir usando desde notificaciones antiguas, pero siempre se ejecutan con el estado actual de la alarma.",
          "reminderActions": "Mostrar acciones en los recordatorios de alarma",
          "silenceSiren": "Silenciar la sirena (la alarma sigue disparada; todos los paneles de RUBISE se silencian y las automatizaciones reciben un evento)",
          "falseAlarm": "Marcar como falsa alarma (desarma y registra el incidente como falsa alarma)"
        },
        "sos": {
          "title": "Acciones de SOS / Coacción",
          "description": "Añade acciones de reconocer, cerrar y abrir a las notificaciones de SOS/Coacción. Cerrar sigue protegido por la política configurada.",
          "enable": "Activar las acciones de SOS / Coacción",
          "enableHelp": "Adjunta acciones a las notificaciones de incidentes de SOS/Coacción.",
          "acknowledge": "Mostrar la acción Reconocer",
          "acknowledgePolicy": "Política de reconocimiento",
          "acknowledgePolicyHelp": "Elige si reconocer desde una notificación requiere un PIN de administrador.",
          "clear": "Mostrar la acción Cerrar",
          "clearPolicy": "Política de cierre",
          "clearPolicyHelp": "Elige cómo puede una notificación cerrar un incidente activo.",
          "trustedDevices": "Dispositivos de confianza para cerrar",
          "trustedDevicesHelp": "Solo los dispositivos móviles seleccionados pueden cerrar sin un PIN de administrador. Úsalo con moderación.",
          "noMobileDevices": "No hay dispositivos de notificación con aplicación móvil configurados.",
          "safety": "La coacción silenciosa se mantiene discreta en las superficies normales. Las acciones de SOS con PIN de administrador siguen vigentes y se aplican al incidente actual; las acciones de confianza sin PIN quedan limitadas a su incidente original.",
          "reminderActions": "Mostrar acciones en los recordatorios de SOS / Coacción"
        },
        "policies": {
          "no_pin": "Sin PIN",
          "admin_pin": "Se requiere PIN de administrador",
          "trusted_device_no_pin": "Dispositivo de confianza, sin PIN",
          "disabled": "Desactivada"
        },
        "confirmations": {
          "title": "Confirmaciones del resultado de las acciones",
          "description": "Después de procesar una acción de una notificación, RUBISE puede enviar una confirmación, sin garantía, al dispositivo que la pulsó.",
          "enable": "Activar las confirmaciones del resultado de las acciones",
          "enableHelp": "Las confirmaciones se envían solo al dispositivo que actúa y nunca incluyen el texto del PIN enviado.",
          "accepted": "Enviar las confirmaciones de aceptación",
          "rejected": "Enviar las confirmaciones de rechazo",
          "expired": "Enviar las confirmaciones de caducidad o de que ya no se aplica",
          "silentDuressStyle": "Estilo de la confirmación de coacción silenciosa",
          "silentDuressStyleHelp": "Elige cuánto detalle enviar cuando una acción de coacción silenciosa se completa con éxito.",
          "bestEffort": "El envío de la confirmación se hace sin garantía. Nunca deshace una acción ya completada si la notificación de confirmación falla.",
          "styles": {
            "none": "Sin confirmación",
            "generic": "Confirmación genérica",
            "full": "Detalle completo de la emergencia"
          }
        },
        "entryDelay": {
          "title": "Acciones del retardo de entrada",
          "description": "Añade acciones seguras a los avisos del retardo de entrada previos a la alarma. Se envían antes de que la alarma se dispare del todo.",
          "enable": "Activar las acciones del retardo de entrada",
          "enableHelp": "Adjunta acciones a las notificaciones de aviso del retardo de entrada.",
          "disarmWithPin": "Mostrar Desarmar con PIN",
          "pinSafety": "Desarmar durante el retardo de entrada siempre pide un PIN y usa el flujo normal de la alarma. Las acciones antiguas con PIN solo se aceptan cuando el estado actual y la validación del PIN lo permiten."
        },
        "secureDevice": {
          "unassigned": "Sin asignar",
          "profiles": {
            "personal": "Personal",
            "notification_only": "Solo notificaciones",
            "shared_alarm_interface": "Panel de alarma"
          },
          "policies": {
            "secure_device": "Aprobación del dispositivo seguro",
            "secure_device_with_pin_fallback": "Dispositivo seguro, con PIN como alternativa",
            "rubise_pin": "PIN de RUBISE"
          },
          "notConfigured": "PIN o solo notificación",
          "openCredentialManager": "Gestionar las asignaciones de dispositivos",
          "configured": "Aprobación segura configurada",
          "title": "Autorización de acciones protegidas",
          "globalPolicy": "Política global de acciones protegidas",
          "policyHelp": {
            "rubise_pin": "Mantiene el flujo existente de PIN de RUBISE en línea.",
            "secure_device": "Ofrece solo un botón de aprobación segura de un solo uso a los dispositivos personales asignados que estén listos.",
            "secure_device_with_pin_fallback": "Prefiere la aprobación del dispositivo seguro; genera el flujo de PIN existente cuando no hay capacidad o preparación."
          },
          "sosUnchanged": "El reconocimiento y el cierre de SOS siguen usando su política existente de PIN o de dispositivo de confianza explícita.",
          "description": "Elige el valor por defecto de todo el sistema para las acciones de alarma. La asignación de dispositivos, el perfil de uso, la capacidad y las sustituciones por acción se gestionan en el gestor de credenciales."
        }
      },
      "rulesPanel": {
        "title": "Reglas de notificación",
        "description": "Elige quién recibe los eventos de notificación de alarma, SOS, sensores y sistema. Configura recordatorios repetidos para los eventos sin resolver.",
        "eventRouting": "Enrutado de eventos",
        "repeatPolicies": "Políticas de repetición / recordatorio",
        "reminderPolicy": "Política de recordatorio de alarma que sigue disparada",
        "reminderPolicyDescription": "Envía notificaciones de seguimiento cuando un estado de alarma o de SOS sigue sin resolverse.",
        "remindersAreFollowUps": "Los recordatorios no son eventos nuevos de alarma. Son notificaciones de seguimiento de estados de alarma o de SOS sin resolver.",
        "diagnostics": "Diagnóstico de reglas",
        "diagnosticsDescription": "Recuentos rápidos de la configuración de enrutado actual.",
        "routingCount": "{count} rutas de eventos",
        "enabledDevicesCount": "{count} dispositivos activados",
        "followsRule": "Sigue “{rule}” hasta que lo cambies.",
        "phoneChoices": "En los teléfonos de las personas",
        "safetyLocked": "Alerta de seguridad: siempre activada. Un teléfono solo puede detener todas las alertas.",
        "alwaysOn": "Siempre activada (las personas no pueden desactivarla)",
        "whoCanTurnOn": "Quién más puede activarla",
        "optIn": {
          "anyone": "Cualquiera",
          "admins": "Solo administradores",
          "none": "Nadie"
        },
        "ringThrough": "Avisar aunque esté en Silencio o No molestar",
        "ringThroughHelp": "Atraviesa el Silencio y el No molestar del teléfono. Cada teléfono RUBISE sigue aplicando su propio ajuste: la vibración se queda en vibración."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Recordatorio de actividad con la alarma aún disparada",
          "description": "Pasada la pausa, envía un recordatorio mientras la alarma sigue disparada."
        },
        "activityGateDescription": "El modo con control de actividad espera nueva actividad de sensores tras la pausa. El modo por temporizador envía cuando termina la pausa mientras la alarma sigue disparada. Usa Escalado para notificar a destinos adicionales o lanzar automatizaciones.",
        "requireNewSensorEvent": "Exigir nueva actividad de sensores",
        "requireNewSensorEventDescription": "Si está activado, los recordatorios solo se envían cuando hay nueva actividad de sensores después de la pausa. Desactívalo para enviar recordatorios por temporizador mientras la alarma sigue disparada.",
        "useWatchdogDelay": "Usar la duración del disparo como pausa",
        "useWatchdogDelayDescription": "Usa la duración del disparo del modo armado como pausa del recordatorio de actividad.",
        "customDelay": "Pausa del recordatorio de actividad",
        "customDelayDescription": "Debe haber nueva actividad de sensores después de que haya pasado este tiempo desde que se disparó la alarma o desde el recordatorio de actividad anterior.",
        "actionableReminder": "Recordatorios interactivos",
        "actionableReminderDescription": "Cuando las notificaciones interactivas están activadas, los recordatorios pueden incluir acciones compatibles. El recordatorio en sí sigue controlado desde esta pestaña.",
        "actionableReminderActive": "Los recordatorios incluirán botones de acción nuevos al enviarse a dispositivos móviles compatibles."
      },
      "individualDevices": "Dispositivos individuales",
      "history": {
        "title": "Historial",
        "heading": "Historial de notificaciones",
        "description": "Intentos recientes de envío de notificaciones de RUBISE Home Alarm. Los registros se conservan hasta 7 días y se limpian automáticamente.",
        "retention": "Conservación",
        "retentionDays": "{days} día(s)",
        "retentionHelp": "El historial de notificaciones es un historial a corto plazo para resolver problemas de envío, no un almacenamiento permanente de incidentes.",
        "storeMessagePreview": "Guardar en el historial una vista previa del mensaje de la notificación",
        "storeMessagePreviewWarning": "Las vistas previas de los mensajes pueden contener información de la alarma y del hogar. Mantén esto desactivado salvo que necesites resolver problemas de envío.",
        "retry": "Reintentar",
        "clearHistory": "Borrar el historial de notificaciones",
        "clearHistoryConfirm": "¿Borrar el historial de notificaciones? El Historial de la alarma, el historial de SOS, los incidentes y los ajustes de notificación no se ven afectados.",
        "clearHistoryDone": "Historial de notificaciones borrado.",
        "clearHistoryFailed": "No se pudo borrar el historial de notificaciones.",
        "settingsSaved": "Ajustes del historial de notificaciones guardados.",
        "settingsFailed": "No se pudieron guardar los ajustes del historial de notificaciones.",
        "last24Hours": "Últimas 24 horas",
        "last2Days": "Últimos 2 días",
        "last3Days": "Últimos 3 días",
        "last7Days": "Últimos 7 días",
        "customRange": "Intervalo personalizado",
        "timeRange": "Intervalo de tiempo",
        "destinationDevice": "Dispositivo de destino",
        "destinationGroup": "Grupo de destino",
        "result": "Resultado",
        "categoryFilter": "Categoría",
        "allDevices": "Todos los dispositivos",
        "allGroups": "Todos los grupos",
        "allResults": "Todos los resultados",
        "allCategories": "Todas las categorías",
        "clearFilters": "Borrar filtros",
        "loadMore": "Cargar más",
        "noRecords": "No hay intentos de notificación en este intervalo de tiempo. Envía una notificación de prueba o espera al próximo evento de RUBISE.",
        "noMatches": "Ninguna notificación coincide con estos filtros.",
        "historyUnavailable": "El historial de notificaciones no está disponible temporalmente. RUBISE puede seguir enviando notificaciones con normalidad.",
        "unknownDestination": "Destino desconocido",
        "viaGroup": "mediante {group}",
        "viewDetails": "Ver",
        "directDevice": "Dispositivo directo",
        "defaultSeverity": "Valor por defecto del dispositivo",
        "detailTitle": "Notificación {status}",
        "messagePreview": "Vista previa del mensaje",
        "column": {
          "time": "Hora",
          "result": "Resultado",
          "destination": "Destino",
          "reason": "Motivo",
          "category": "Categoría",
          "delivery": "Envío",
          "details": "Detalles"
        },
        "status": {
          "accepted": "Aceptada",
          "failed": "Fallida",
          "skipped": "Omitida",
          "pending": "Pendiente",
          "interrupted": "Interrumpida"
        },
        "resultHelp": {
          "accepted": "Home Assistant aceptó la solicitud del servicio de notificación.",
          "failed": "RUBISE no pudo enviar correctamente la solicitud de notificación.",
          "skipped": "RUBISE decidió no enviar esta notificación.",
          "pending": "La solicitud de notificación aún no ha llegado a un resultado final.",
          "interrupted": "RUBISE se reinició o se recargó antes de conocer el resultado final."
        },
        "category": {
          "alarm_lifecycle": "Ciclo de la alarma",
          "actionable_alarm": "Alarma interactiva",
          "sos_duress": "SOS / Coacción",
          "sensor_alerts": "Alertas de sensores",
          "temporary_access": "Acceso temporal",
          "phone_departure": "Armado por salida del teléfono",
          "system": "Sistema",
          "test": "Prueba"
        },
        "detail": {
          "result": "Resultado",
          "time": "Hora",
          "destination": "Destino",
          "originalRoute": "Ruta original",
          "category": "Categoría",
          "reason": "Motivo",
          "severity": "Gravedad",
          "deliveryBehavior": "Comportamiento de envío",
          "language": "Idioma",
          "actionable": "Interactiva",
          "availableActions": "Acciones disponibles",
          "sourceEvent": "Evento de origen",
          "failureReason": "Motivo del fallo",
          "messagePreview": "Vista previa del mensaje",
          "sendAttemptedAt": "Intento de envío",
          "haAcceptedAt": "Aceptada por Home Assistant",
          "deviceDelivery": "Confirmación de entrega al dispositivo",
          "receipt": "Recibo de la Companion App",
          "interaction": "Interacción",
          "deliveryResolutionSource": "Resuelto desde",
          "messageEditorScope": "Ámbito del Editor de mensajes",
          "effectiveNotificationMode": "Modo efectivo del dispositivo",
          "alarmMode": "Instantánea del modo armado",
          "modeNotificationSeverity": "Gravedad de notificación del modo",
          "requestedDeliveryBehavior": "Comportamiento de envío solicitado",
          "effectiveDeliveryBehavior": "Comportamiento de envío efectivo",
          "authorizationMethod": "Método de autorización",
          "assignedUser": "Usuario asignado",
          "authorizationResult": "Resultado de la autorización",
          "authorizationReason": "Motivo de la autorización"
        },
        "reason": {
          "alarmTriggered": "Alarma disparada por {sensor_name}",
          "entryDelay": "Retardo de entrada iniciado para {sensor_name}",
          "stillTriggeredActivity": "La alarma lleva {minutes} minuto(s) disparada",
          "alarmEscalation": "Escalado de alarma por una alarma disparada sin resolver",
          "sos": "Notificación de incidente de SOS / Coacción",
          "sensorAlert": "Regla de alerta de sensor {rule_name}",
          "temporaryAccess": "Notificación de acceso temporal para {user_name}",
          "locationAutoArm": "Notificación de armado por salida del teléfono para {profile_name}",
          "test": "Notificación de prueba",
          "system": "Notificación del sistema"
        },
        "sentAt": "Enviada a Home Assistant a las {time}",
        "acceptedAt": "Home Assistant la aceptó a las {time}",
        "notSent": "No enviada",
        "notAccepted": "Todavía no aceptada",
        "deviceDelivery": {
          "not_available": "No hay ningún recibo de entrega del dispositivo para este destino. Home Assistant aceptó la solicitud, pero RUBISE no puede demostrar que el teléfono la mostrara.",
          "not_confirmed": "No confirmada por el dispositivo.",
          "confirmed": "Confirmada por el dispositivo.",
          "failed": "Falló la entrega al dispositivo."
        },
        "receiptThreshold": "Plazo del recibo (minutos)",
        "receiptThresholdHelp": "Pasado este tiempo, una notificación móvil aceptada sin recibo de la Companion App se muestra como sin recibo observado. Intervalo permitido: 5–60 minutos.",
        "receiptUntil": "esperando hasta las {time}",
        "receiptState": {
          "not_requested": "Recibo no solicitado.",
          "awaiting_receipt": "Esperando el recibo de la Companion App.",
          "receipt_confirmed": "Recibo de la Companion App confirmado.",
          "receipt_confirmed_late": "Recibo de la Companion App confirmado tras el plazo.",
          "receipt_event_unmatched": "Evento de recibo de la Companion App visto pero sin coincidencia.",
          "no_receipt_observed": "No se observó ningún recibo de la Companion App.",
          "unsupported": "Este destino no admite el seguimiento de recibos."
        },
        "receiptMatch": {
          "device_alias": "dispositivo coincidente",
          "no_device_id": "coincide sin ID de dispositivo",
          "token_only": "coincide por el token de recibo",
          "fallback_correlation": "coincide por los metadatos de la notificación",
          "fallback_content": "coincide por el contenido de la notificación",
          "fallback_message": "coincide por el mensaje de la notificación"
        },
        "receiptDiagnosticsTitle": "No se pudo asociar un evento reciente de recibo de la Companion App.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "El teléfono emitió un evento de recibo, pero RUBISE no pudo asociarlo a un único registro de notificación.",
          "unmatched_cleared_event": "El teléfono emitió un evento de cierre, pero RUBISE no pudo asociarlo a un único registro de notificación.",
          "ambiguous_tokenless_receipt": "El evento de recibo no incluía un token de entrega y coincidió con más de una notificación pendiente.",
          "receipt_not_requested": "El evento coincidió con una notificación que no pedía recibo de la Companion App."
        },
        "interactionState": {
          "none": "No se ha solicitado ninguna acción de la notificación.",
          "action_used": "Se usó una acción de la notificación.",
          "notification_cleared": "Notificación cerrada."
        },
        "deliveryBehavior": {
          "device_default": "Valor por defecto del dispositivo",
          "info": "Información",
          "warning": "Advertencia",
          "critical": "Crítica",
          "emergency": "Emergencia",
          "rule_severity": "Gravedad de la regla"
        },
        "notificationMode": {
          "silent": "Silencio",
          "vibrate": "Vibración",
          "sound": "Sonido"
        },
        "messageEditorScope": {
          "device": "Dispositivo",
          "language": "Idioma",
          "event": "Evento"
        },
        "resolutionSource": {
          "device_default": "Valor por defecto del dispositivo de notificación",
          "message_editor_rule_severity": "Gravedad de la regla en el Editor de mensajes",
          "fallback_device_default": "Alternativa segura al valor por defecto del dispositivo",
          "message_editor_event": "Sustitución del evento en el Editor de mensajes",
          "message_editor_device": "Sustitución del dispositivo en el Editor de mensajes",
          "message_editor_language": "Sustitución del idioma en el Editor de mensajes",
          "arm_mode": "Instantánea del incidente del modo armado",
          "message_editor_device_default": "Valor por defecto explícito del dispositivo en el Editor de mensajes",
          "arm_mode_device_default": "Política de valor por defecto del dispositivo del modo armado"
        },
        "authorizationMethods": {
          "secure_device": "Aprobación del dispositivo seguro",
          "trusted_device": "Dispositivo de confianza explícita",
          "rubise_pin": "PIN de RUBISE"
        },
        "authorizationResults": {
          "accepted": "Aceptada",
          "rejected": "Rechazada"
        }
      },
      "compatibility": {
        "targetType": "Tipo de destino",
        "targetTypes": {
          "generic": "Destino de notificación",
          "mobileApp": "App móvil",
          "eventOutput": "Salida de evento",
          "html5Push": "Notificación push del navegador (HTML5)",
          "legacyNotifyService": "Servicio notify heredado",
          "notifyEntity": "Entidad notify"
        },
        "outputMode": "Modo de salida",
        "payloadPreset": "Plantilla de carga",
        "payloadProfile": "Perfil de carga",
        "addEventOutput": "Añadir salida de evento",
        "capabilityCount": "{{count}} capacidades",
        "capabilityCount_one": "{{count}} capacidad",
        "capabilitiesTitle": "Capacidades de transporte",
        "addTarget": "Añadir destino de notificación",
        "eventOutputSummary": "Lanza un evento de Home Assistant que protege la privacidad, en modo {{mode}}, con la plantilla de carga {{preset}}.",
        "capabilitiesHelp": "Los ajustes se limitan a las funciones que este destino puede representar. No se aplican los controles de sonido móvil, volumen crítico y acciones que no sean compatibles.",
        "eventOutputPrivacy": "Las salidas de evento exponen un envoltorio acotado y que protege la privacidad. Nunca incluyen PIN, tokens de acción, credenciales ni la configuración sin procesar del servicio de notificación."
      },
      "targets": {
        "status": {
          "ready": "Listo",
          "disabled": "Desactivado",
          "needs_attention": "Requiere atención"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Asignado a {{user}}",
        "companionApp": "Aplicación Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entidad de Home Assistant",
          "manual": "Manual",
          "keypad": "Teclado",
          "card_gesture": "Gesto de la tarjeta",
          "esphome_panel": "Panel ESPHome",
          "pin": "PIN",
          "service": "Servicio",
          "test": "Prueba",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Tarjeta de alarma inteligente",
          "esphome": "ESPHome",
          "manual_test": "Prueba del panel de configuración"
        },
        "results": {
          "success": "Éxito",
          "failure": "Fallo",
          "failed": "Fallido",
          "error": "Error",
          "accepted": "Aceptado",
          "rejected": "Rechazado",
          "expired": "Caducado",
          "cancelled": "Cancelado",
          "canceled": "Cancelado",
          "no_longer_applies": "Ya no se aplica",
          "ok": "Correcto"
        },
        "reasons": {
          "invalid_pin": "PIN no válido",
          "pin_required": "PIN necesario",
          "code_required": "Código necesario",
          "locked_out": "Bloqueado",
          "lockout": "Bloqueado",
          "permission_denied": "Permiso denegado",
          "not_allowed": "No permitido",
          "already_disarmed": "Ya está desarmada",
          "already_armed": "Ya está armada",
          "backend_error": "Error del backend",
          "ha_unavailable": "Home Assistant no disponible",
          "open_sensors": "Sensores abiertos",
          "location_fix_unconfirmed": "No se pudo confirmar la ubicación"
        },
        "incident_types": {
          "duress": "Coacción",
          "emergency": "Emergencia",
          "sos_incident": "Incidente de SOS",
          "duress_incident": "Incidente de coacción",
          "alarm_notification": "Notificación de alarma",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Puente MQTT",
      "description": "Conecta el estado, los eventos, los comandos y, opcionalmente, los eventos de sensores de RUBISE Home Alarm a través del MQTT de Home Assistant.",
      "general": {
        "enable": "Activar el puente MQTT",
        "status": "Estado de MQTT",
        "baseTopic": "Topic base",
        "baseTopicHelp": "Se usa como prefijo de topic por defecto. Los topics personalizados existentes no se sobrescriben.",
        "qos": "QoS",
        "qosHelp": "Calidad de servicio de MQTT: 0, 1 o 2."
      },
      "publishing": {
        "title": "Publicación",
        "availability": "Publicar disponibilidad",
        "availabilityTopic": "Topic de disponibilidad",
        "state": "Publicar estado",
        "stateTopic": "Topic de estado",
        "status": "Publicar estado detallado",
        "statusTopic": "Topic de estado detallado",
        "events": "Publicar eventos",
        "eventTopic": "Topic de eventos",
        "sensorActivity": "Publicar actividad de sensores",
        "sensorActivityHelp": "Publica la actividad normalizada de los sensores solo cuando está activado.",
        "retainState": "Retener estado",
        "retainStateHelp": "Conserva el último estado simple de la alarma para los nuevos suscriptores.",
        "retainStatus": "Retener estado detallado",
        "retainStatusHelp": "Conserva el último JSON de estado detallado para los nuevos suscriptores.",
        "retainEvents": "Retener eventos"
      },
      "commands": {
        "title": "Comandos",
        "enable": "Activar el topic de comandos",
        "enableHelp": "Permite que las cargas MQTT soliciten acciones de armar/desarmar/estado a través de la validación de PIN existente.",
        "commandTopic": "Topic de comandos",
        "requireCode": "Exigir PIN en los comandos",
        "requireCodeHelp": "Recomendado. Los PIN nunca se registran ni se publican.",
        "allowArmWithoutCode": "Permitir armar sin PIN",
        "allowArmWithoutCodeHelp": "Solo se aplica cuando el requisito de PIN está desactivado.",
        "allowDisarmWithoutCode": "Permitir desarmar sin PIN",
        "allowDisarmWithoutCodeHelp": "Muy desaconsejado salvo que tu broker y tu red sean totalmente de confianza.",
        "publishResults": "Publicar los resultados de los comandos",
        "publishResultsHelp": "Publica los resultados aceptado/denegado sin exponer los valores de los PIN.",
        "commandResultTopic": "Topic de resultados de comandos",
        "allowedSources": "Orígenes permitidos",
        "allowedSourcesHelp": "Nombres de origen separados por comas. Déjalo vacío para permitir cualquier origen."
      },
      "sensors": {
        "title": "Sensores MQTT",
        "enableGeneric": "Activar el topic genérico de eventos de sensores",
        "enableGenericHelp": "Acepta eventos de sensor normalizados en JSON en el topic configurado.",
        "sensorEventTopic": "Topic de eventos de sensores",
        "allowUnknown": "Permitir sensores desconocidos",
        "allowUnknownHelp": "Los sensores MQTT desconocidos solo pueden registrar actividad cuando esto está activado o cuando está activada la promoción automática.",
        "autoPromote": "Promover automáticamente los sensores desconocidos",
        "autoPromoteHelp": "Crea registros del gestor de sensores para los ID de sensores MQTT nuevos.",
        "ignoreRetained": "Ignorar los eventos de sensores retenidos",
        "ignoreRetainedHelp": "Recomendado. Los mensajes de sensores MQTT retenidos normalmente no deberían disparar alarmas.",
        "enableBindings": "Activar los enlaces de sensores MQTT",
        "enableBindingsHelp": "Se suscribe a los enlaces de topic de estado MQTT del gestor de sensores para los sensores gestionados."
      },
      "discovery": {
        "title": "Descubrimiento / Avanzado",
        "enable": "Activar el descubrimiento MQTT",
        "enableHelp": "Publica configuraciones opcionales de descubrimiento MQTT para consumidores externos o instancias secundarias de Home Assistant.",
        "prefix": "Prefijo de descubrimiento",
        "publishAlarmPanel": "Publicar el descubrimiento del panel de control de alarma",
        "publishBinarySensors": "Publicar el descubrimiento binario de sensores conocidos",
        "managedSensorSources": "Orígenes de sensores gestionados",
        "managedSensorSourcesHelp": "El descubrimiento MQTT expone los sensores gestionados de RUBISE Home Alarm, incluidos los de RF Bridge, MQTT, ESPHome, los vinculados a entidades de HA y los añadidos a mano.",
        "sourceMqtt": "Sensores MQTT",
        "sourceRfBridge": "Sensores de RF Bridge",
        "sourceEsphome": "Sensores ESPHome",
        "sourceHaEntity": "Sensores vinculados a entidades de HA",
        "sourceManual": "Sensores personalizados / manuales",
        "warning": "El descubrimiento MQTT está pensado para consumidores MQTT externos o instancias secundarias de Home Assistant. Si se activa en la misma instancia de Home Assistant, puede crear entidades duplicadas.",
        "publishSensorActivity": "Publicar topics de estado por sensor",
        "publishSensorActivityHelp": "Necesario para que los sensores binarios del descubrimiento MQTT reciban actualizaciones de estado ON/OFF.",
        "retainDiscovery": "Retener las configuraciones de descubrimiento",
        "retainDiscoveryHelp": "Recomendado para que los consumidores externos conserven su configuración de descubrimiento tras las reconexiones.",
        "alarmPanelUnavailable": "El descubrimiento de la alarma no está disponible mientras el manejo de comandos siga exigiendo un comportamiento seguro con PIN. Solo es seguro cuando los comandos MQTT están activados y tanto armar como desarmar se permiten explícitamente sin PIN.",
        "statusWarning": "Advertencia del descubrimiento: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Se omitió el descubrimiento del panel de alarma ({{value}}).",
          "binary_sensor_state_topics_disabled": "El descubrimiento de sensores está activado, pero los topics de estado por sensor están desactivados, así que los sensores descubiertos no se actualizarán.",
          "skipped_rf_bridge_duplicates": "Sensores de RF Bridge omitidos para evitar entidades duplicadas: {{value}}.",
          "stale_discovery_clear_failed": "No se pudieron borrar las configuraciones de descubrimiento antiguas.",
          "discovery_publish_failed": "Configuraciones de descubrimiento cuya publicación falló: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Publicación de prueba",
        "reload": "Recargar el puente MQTT",
        "publishDiscovery": "Publicar el descubrimiento ahora",
        "clearDiscovery": "Borrar las configuraciones de descubrimiento"
      },
      "warnings": {
        "security": "Los comandos MQTT pueden controlar la alarma. Activa los topics de comandos solo en un broker y una red de confianza.",
        "commands": "Los comandos de desarmado deberían exigir un PIN. No publiques nunca mensajes de comandos retenidos.",
        "retainedEvents": "Los eventos retenidos pueden confundir a los suscriptores. Déjalo desactivado salvo que sepas que lo necesitas."
      },
      "status": {
        "available": "disponible",
        "unavailable": "MQTT no disponible",
        "disabled": "desactivado",
        "subscriptions": "{{count}} suscripciones activas",
        "subscriptions_one": "{{count}} suscripción activa",
        "lastError": "Último error: {{error}}"
      },
      "errors": {
        "reloadFailed": "Falló la recarga del puente MQTT.",
        "testPublishFailed": "Falló la publicación de prueba de MQTT.",
        "discoveryPublishFailed": "Falló la publicación del descubrimiento MQTT.",
        "discoveryClearFailed": "Falló el borrado del descubrimiento MQTT."
      },
      "tagReaders": {
        "help": "Los lectores de llaveros MQTT aceptan lecturas de los topics MQTT configurados. Un lector identifica primero a un usuario; cualquier acción de alarma sigue usando el flujo normal de alarma de RUBISE.",
        "safety": "Los lectores desconocidos y las credenciales desconocidas se ignoran. Los mensajes de lectura MQTT retenidos se rechazan y no cuentan como intentos de PIN fallidos.",
        "saved": "Lector de llaveros MQTT guardado.",
        "deleted": "Lector de llaveros MQTT eliminado.",
        "saveFailed": "No se pudo guardar el lector de llaveros MQTT.",
        "deleteFailed": "No se pudo eliminar el lector de llaveros MQTT.",
        "noTopic": "Sin topic configurado",
        "lastScan": "Última lectura: {{time}}",
        "name": "Nombre del lector",
        "topic": "Topic MQTT",
        "payloadFormat": "Formato de la carga",
        "payloadFormats": {
          "plain": "Texto sin formato",
          "json": "JSON"
        },
        "jsonPath": "Ruta JSON",
        "format": "Formato de la credencial",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "UID externo"
        },
        "normalization": {
          "label": "Normalización del UID",
          "raw": "Sin procesar",
          "upperHex": "Hexadecimal en mayúsculas",
          "lower": "Texto en minúsculas",
          "stripSeparators": "Quitar separadores",
          "help": "Normaliza los valores de credencial leídos antes de compararlos con los alias conocidos."
        },
        "operationMode": "Modo del lector",
        "modes": {
          "authenticatePending": "Autenticar la acción pendiente",
          "identityOnly": "Solo identificar",
          "directAction": "Acción directa"
        },
        "authenticationPolicy": "Política de autenticación",
        "authPolicies": {
          "tagOnly": "Solo llavero",
          "tagThenPin": "Llavero y luego PIN"
        },
        "directAction": "Acción directa",
        "directActions": {
          "none": "Sin acción directa",
          "armHome": "Armar en casa",
          "armAway": "Armar ausente",
          "armNight": "Armar de noche",
          "disarm": "Desarmar"
        },
        "cooldown": "Segundos de pausa entre lecturas",
        "empty": "Todavía no hay lectores de llaveros MQTT configurados.",
        "add": "Añadir lector de llaveros MQTT",
        "subscriptionCount": "{{count}} suscripciones de lector de llaveros",
        "subscriptionCount_one": "{{count}} suscripción de lector de llaveros",
        "defaultName": "Lector de llaveros MQTT",
        "readerIdentity": "Identidad del lector",
        "scanFormat": "Formato de la lectura entrante",
        "authenticationBehavior": "Comportamiento de autenticación",
        "safetyTiming": "Seguridad y tiempos",
        "nameHelp": "Nombre descriptivo que se muestra en RUBISE Home Alarm.",
        "topicHelp": "Topic exacto en el que este lector publica las lecturas de llaveros.",
        "payloadFormatHelp": "Elige si el lector envía la credencial como texto sin formato o dentro de una carga JSON. El texto sin formato usa toda la carga como valor de la credencial.",
        "jsonPathHelp": "El campo JSON que contiene el llavero o el UID leído.",
        "formatHelp": "Cómo debe interpretar RUBISE el valor de la credencial de este lector.",
        "pendingActionHelp": "Una lectura correcta autoriza durante 30 segundos una acción permitida de la Tarjeta de alarma inteligente. Los paneles gestionados también pueden presentar primero una acción y pedir después la lectura.",
        "identityOnlyHelp": "Las lecturas identifican una credencial conocida, pero no cambian el estado de la alarma.",
        "directActionHelp": "Las lecturas pueden solicitar la acción seleccionada a través del flujo normal de la alarma.",
        "authenticationPolicyHelp": "Elige si basta con un llavero o si este lector exige además un PIN.",
        "modeReview": "Este lector se configuró aquí antes como «{{chosen}}», pero sigue funcionando como «{{current}}». ¿Cuál quiere usar?",
        "useMode": "Usar: {{mode}}",
        "trustLimit": "La confianza en el lector es demasiado baja para este modo. Las lecturas se rechazan o solo identifican a la persona.",
        "directActionSelectHelp": "Acción que se solicita cuando este lector está en modo Acción directa.",
        "cooldownHelp": "Ignora las lecturas repetidas de la misma credencial en este lector durante este tiempo.",
        "trust": {
          "trusted": "De confianza",
          "untrusted": "Sin confianza",
          "enrollmentOnly": "Solo registro"
        },
        "deleteReader": "Eliminar lector"
      },
      "diagnostics": {
        "title": "Diagnóstico de MQTT",
        "description": "Inspecciona el estado del puente, las suscripciones, los bytes de carga recibidos, las decisiones de los enlaces y el flujo de sensores sin cambiar el estado de la alarma.",
        "bridgeHealth": "Estado del puente",
        "bridge": "Puente MQTT",
        "bridgeEnabled": "Puente activado",
        "haMqtt": "MQTT de Home Assistant",
        "subscriptions": "Todas las suscripciones",
        "bindingSubscriptions": "Topics de enlaces de sensores",
        "tagSubscriptions": "Topics de lectores de llaveros",
        "commandSubscription": "Suscripción de comandos",
        "lastMessage": "Último mensaje MQTT",
        "activeBindings": "Enlaces de sensores MQTT",
        "topic": "Topic",
        "expectedActive": "Se espera activo/abierto",
        "expectedInactive": "Se espera inactivo/cerrado",
        "lastResult": "Último resultado",
        "inspect": "Inspeccionar",
        "listenNext": "Escuchar cerca",
        "testPayload": "Probar carga",
        "openSensor": "Abrir Sensores",
        "noBindings": "No hay enlaces de estado MQTT configurados.",
        "liveInspector": "Inspector de mensajes en vivo",
        "listening": "Escuchando",
        "notListening": "Sin escuchar",
        "scope": "Ámbito de escucha",
        "scopeConfigured": "Tráfico de los enlaces configurados",
        "scopeBinding": "Enlace seleccionado y topics cercanos",
        "scopeAllRubise": "Todo el tráfico del topic base de RUBISE",
        "binding": "Enlace de sensor",
        "duration": "Duración",
        "startListening": "Empezar a escuchar",
        "stopListening": "Dejar de escuchar",
        "clear": "Borrar el diagnóstico",
        "listeningUntil": "El oyente temporal se detiene a las {{time}}.",
        "noEvents": "No se ha observado ningún mensaje MQTT en este búfer de diagnóstico.",
        "dryRun": "Prueba en seco",
        "simulateRetained": "Evaluar como un mensaje retenido",
        "evaluate": "Evaluar",
        "wouldAccept": "Esta carga se aceptaría.",
        "wouldReject": "Esta carga se rechazaría.",
        "noPublishNoAlarm": "Esta prueba no publica en MQTT, no actualiza el sensor ni afecta a la alarma.",
        "rawPayload": "Carga sin procesar",
        "escapedPayload": "Carga con escapes",
        "hexPreview": "Bytes en hexadecimal",
        "payloadLength": "Longitud de la carga",
        "normalizedPayload": "Carga normalizada",
        "expectedValues": "Valores esperados",
        "mappingResult": "Resultado de la asignación",
        "generatedCommands": "Comandos de prueba listos para copiar",
        "windowsCmd": "Símbolo del sistema de Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "El símbolo del sistema de Windows no quita las comillas simples. Usa -m OPEN, no -m 'OPEN', o los apóstrofos pasarán a formar parte de la carga MQTT.",
        "retained": "retenido",
        "notRetained": "no retenido",
        "bindingMatched": "Enlace {{id}} coincidente",
        "noBindingMatched": "Ningún enlace coincide con este topic",
        "closestTopic": "Topic configurado más parecido: {{topic}}",
        "sensitivePayloadHidden": "Carga sensible oculta",
        "loadFailed": "No se pudo cargar el diagnóstico de MQTT.",
        "listenFailed": "No se pudo iniciar el oyente de diagnóstico de MQTT.",
        "stopFailed": "No se pudo detener el oyente de diagnóstico de MQTT.",
        "evaluateFailed": "No se pudo evaluar esta carga MQTT.",
        "clearFailed": "No se pudo borrar el diagnóstico de MQTT.",
        "health": {
          "healthy": "En buen estado",
          "never_received": "Esperando el primer mensaje",
          "repeated_unmapped_payloads": "Cargas sin asignar",
          "subscription_missing": "Sin suscripción",
          "binding_conflict": "Conflicto de topic",
          "sensor_disabled": "Sensor desactivado",
          "binding_disabled": "Enlace desactivado"
        },
        "results": {
          "observed": "Observado",
          "accepted": "Aceptado",
          "rejected": "Rechazado",
          "passed": "Superado",
          "failed": "Fallido",
          "changed": "Modificado",
          "unchanged": "Sin cambios",
          "submitted": "Enviado",
          "presentation_only": "Solo presentación",
          "not_reached": "No alcanzado",
          "not_run_dry_test": "No se ejecuta en la prueba en seco",
          "absent": "Ausente",
          "ignored": "Ignorado"
        },
        "reasons": {
          "invalid_payload": "No se pudo decodificar ni analizar la carga.",
          "payload_not_mapped": "El valor normalizado no coincide con ninguno de los valores configurados de este enlace.",
          "sensor_id_mismatch": "El ID de sensor del topic compartido pertenece a otro enlace.",
          "retained_message_ignored": "La política de seguridad de mensajes retenidos rechazó este mensaje.",
          "topic_not_matched": "El topic no coincide exactamente con ningún enlace configurado.",
          "internal_error": "El flujo de procesamiento del sensor falló de forma segura.",
          "duplicate_state": "El sensor repitió el estado que ya había informado.",
          "auto_clear": "El sensor volvió al reposo tras su retardo de reposo.",
          "retrigger_suppressed": "Repetición del mismo evento dentro de la ventana de repetición.",
          "retained_state_only": "Un mensaje retenido fijó el estado actual sin disparar.",
          "state_field_absent": "El mensaje no tiene campo de estado (por ejemplo, una actualización solo de batería), así que el estado del sensor no cambia."
        },
        "stages": {
          "message_received": "Mensaje recibido",
          "binding_match": "El topic coincidió con un enlace",
          "binding_enabled": "Enlace activado",
          "payload_decode": "Decodificación UTF-8",
          "retained_policy": "Política de mensajes retenidos",
          "payload_parse": "Análisis de la carga",
          "sensor_id_match": "ID de sensor del topic compartido",
          "normalization": "Normalización",
          "payload_mapping": "Asignación de la carga",
          "activity_coalescing": "Agrupación del historial de actividad",
          "sensor_pipeline": "Flujo canónico de sensores",
          "state_field": "Campo de estado",
          "payload_size": "Tamaño de la carga"
        },
        "pipelineResult": "Flujo de sensores",
        "submittedToPipeline": "Enviado al flujo normal de sensores de la alarma",
        "notSubmittedToPipeline": "No enviado",
        "overviewHelp": "Inspecciona las suscripciones de enlaces de sensores, los resultados recientes de asignación y el diagnóstico seguro de las cargas.",
        "openDiagnostics": "Abrir Diagnóstico",
        "identicalRepeated": "Se observaron {{count}} mensajes rechazados idénticos; se muestran como un único registro de diagnóstico acotado.",
        "identicalRepeated_one": "Se observó {{count}} mensaje rechazado idéntico; se muestra como un único registro de diagnóstico acotado.",
        "qos": "QoS",
        "scopeTopic": "Un solo topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Gestor de MQTT",
      "subtitle": "Configura el puente MQTT opcional para la publicación de estado, los comandos seguros, la recepción de eventos de sensores, los enlaces por sensor y el descubrimiento.",
      "sections": {
        "overview": "Resumen",
        "publishing": "Publicación",
        "commands": "Comandos",
        "sensors": "Sensores",
        "discovery": "Descubrimiento",
        "advanced": "Avanzado",
        "tagReaders": "Lectores de llaveros",
        "help": "Ayuda",
        "diagnostics": "Diagnóstico"
      },
      "fields": {
        "securityEvents": "Publicar eventos de seguridad",
        "integrationEvents": "Publicar eventos de integración",
        "schema": "Esquema MQTT",
        "topicSummary": "Resumen de topics",
        "commandExample": "Ejemplo de comando",
        "sensorEventExample": "Ejemplo de evento de sensor"
      },
      "warnings": {
        "mqttUnavailable": "Para que MQTT esté disponible, configura la integración MQTT de Home Assistant con un broker y luego usa aquí Recargar el puente MQTT.",
        "commandTopicEnabled": "Los comandos MQTT pueden controlar la alarma. Úsalo solo con un broker y una red de confianza.",
        "commandsWithoutPin": "Los comandos sin PIN son menos seguros. Exige PIN salvo que el origen sea totalmente de confianza.",
        "disarmWithoutPin": "Desarmar sin PIN no es seguro salvo que tu broker y tu red sean estrictamente de confianza.",
        "genericSensorEvents": "Los eventos de sensores MQTT genéricos entran en el flujo normal de sensores de la alarma.",
        "unknownSensors": "Se permiten los sensores MQTT desconocidos. Revisa con cuidado los nombres de origen y los ID.",
        "autoPromoteSensors": "La promoción automática puede crear sensores gestionados a partir de ID MQTT nuevos.",
        "retainEvents": "Los mensajes de eventos retenidos pueden confundir a los suscriptores y normalmente deberían seguir desactivados.",
        "discoveryEnabled": "El descubrimiento MQTT es avanzado y puede crear entidades duplicadas en esta instancia de Home Assistant."
      },
      "actions": {
        "openMqttManager": "Abrir el gestor de MQTT",
        "openSensors": "Configurar los enlaces de sensores en Sensores"
      },
      "status": {
        "bridge": "Puente MQTT",
        "baseTopic": "Topic base",
        "stateTopic": "Topic de estado",
        "commandTopic": "Topic de comandos",
        "genericSensorTopic": "Topic genérico de sensores",
        "sensorBindings": "Enlaces de sensores",
        "discovery": "Descubrimiento",
        "reloaded": "Se ha solicitado la recarga del puente MQTT.",
        "testPublished": "Se ha solicitado la publicación de prueba de MQTT.",
        "discoveryPublished": "Se ha solicitado la publicación del descubrimiento MQTT.",
        "discoveryCleared": "Se ha solicitado el borrado del descubrimiento MQTT."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm nunca vuelve a publicar los valores de los PIN. Las cargas de los comandos las valida la lógica de alarma existente.",
          "title": "Comandos y resultados de comandos",
          "description": "Suscríbete primero al topic de resultados y luego publica una solicitud. Los comandos admitidos son PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS y DISARM.",
          "choose": "Ejemplo de comando",
          "code": "PIN de un usuario de RUBISE, entre comillas como cadena para que se conserven los ceros iniciales. PING y STATUS no lo necesitan.",
          "requestId": "Valor de correlación generado por el cliente y copiado en el resultado del comando.",
          "source": "Nombre estable del cliente que se usa en el contexto de auditoría y en el filtro opcional de orígenes permitidos.",
          "resultsTitle": "Tratamiento de los resultados",
          "results": "accepted indica si RUBISE aplicó la solicitud. Un resultado rejected incluye un motivo seguro y el estado actual del bloqueo.",
          "enabled": "La suscripción de comandos está activada actualmente.",
          "disabled": "La suscripción de comandos está desactivada actualmente. Actívala en Comandos antes de probar.",
          "denials": "Entre los motivos habituales de denegación están invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed y retained_message_ignored."
        },
        "sensors": "sensor_event genérico acepta JSON normalizado. Los enlaces MQTT por sensor se configuran en cada sensor gestionado, en la pestaña Sensores.",
        "advanced": "Estos valores se muestran para los clientes MQTT y el diagnóstico. Los valores de datos, las claves de modo, los nombres de eventos y los nombres de topics siguen siendo técnicos.",
        "securityEvents": "Publica los eventos del ciclo de alarma y de seguridad, como el bloqueo, el SOS y la denegación de comandos, cuando estén disponibles.",
        "integrationEvents": "Publica los eventos seleccionados del puente o de integraciones, como la actividad de RF Bridge o de ESPHome, cuando está activado.",
        "intro": "Aprende a conectar clientes MQTT al broker que usa Home Assistant, a entender los topics de RUBISE y a crear comandos seguros, eventos de sensores, enlaces y lecturas de llaveros.",
        "platform": "Formato de ejemplo",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell de Linux / macOS",
          "raw": "Carga o topic sin procesar"
        },
        "bridgeAvailable": "MQTT disponible · {{count}} suscripciones activas",
        "bridgeAvailable_one": "MQTT disponible · {{count}} suscripción activa",
        "bridgeUnavailable": "MQTT no está disponible o está desconectado",
        "copy": "Copiar",
        "copied": "Copiado",
        "copyLabel": "Copiar {{label}}",
        "copySuccess": "Ejemplo de MQTT copiado.",
        "copyFailed": "El navegador no pudo copiar este ejemplo de MQTT.",
        "broker": {
          "title": "Configuración del broker y de la conexión",
          "description": "Un broker MQTT es el servidor de mensajes que comparten Home Assistant, RUBISE y los clientes MQTT. RUBISE usa la integración MQTT de Home Assistant; no se conecta directamente al broker ni guarda credenciales del broker.",
          "whereTitle": "Dónde se ejecuta el broker",
          "whereBody": "Usa el complemento Mosquitto Broker en Home Assistant OS, otra máquina de confianza de la red local u otro broker que ya esté configurado para Home Assistant.",
          "addressTitle": "Qué dirección usar",
          "addressBody": "127.0.0.1 significa la máquina que ejecuta mosquitto_pub. Desde otro ordenador, usa el nombre de host de la LAN o la dirección IP de la máquina del broker.",
          "integrationTitle": "Conexión de Home Assistant",
          "integrationBody": "Configura Configuración → Dispositivos y servicios → MQTT con el host del broker, el puerto, la autenticación y los ajustes de TLS. El gestor de MQTT queda disponible cuando Home Assistant se conecta.",
          "securityTitle": "Puertos y seguridad",
          "securityBody": "El puerto 1883 suele significar MQTT sin cifrar y el 8883 suele significar MQTT sobre TLS, pero usa los valores configurados en tu broker. Mantén los topics de comandos en una red de confianza.",
          "stepInstall": "Instala o identifica el broker MQTT y crea las credenciales según la documentación del broker.",
          "stepIntegration": "Conecta la integración MQTT de Home Assistant a ese broker y confirma que está disponible.",
          "stepEnable": "Activa el puente MQTT de RUBISE y luego activa solo las funciones entrantes que vayas a usar.",
          "stepSubscribe": "Suscríbete a un topic de estado o de resultados antes de publicar una solicitud de prueba.",
          "authNote": "Los clientes autenticados pueden necesitar -u <USERNAME> y la opción de contraseña segura de su cliente. Añade opciones de TLS, como --cafile, solo cuando el broker lo exija. RUBISE nunca guarda estos argumentos del cliente."
        },
        "topics": {
          "title": "Topics y dirección de los mensajes",
          "description": "Un topic es el canal con nombre que usan los publicadores y los suscriptores. Estos valores siguen la configuración actual de RUBISE.",
          "purpose": "Finalidad",
          "topic": "Topic actual",
          "direction": "Dirección",
          "behavior": "Comportamiento",
          "availability": "Disponibilidad",
          "availabilityDescription": "Estado en línea/sin conexión del puente, retenido.",
          "state": "Estado simple",
          "stateDescription": "Estado de la alarma legible por máquinas, retenido.",
          "status": "Estado detallado",
          "statusDescription": "Estado en JSON retenido para paneles de control y paneles.",
          "events": "Flujo de eventos",
          "eventsDescription": "Eventos de alarma, seguridad, integración y, opcionalmente, de sensores, no retenidos.",
          "commands": "Comandos",
          "commandsDescription": "Solicitudes no retenidas que RUBISE recibe y valida.",
          "commandResults": "Resultados de comandos",
          "commandResultsDescription": "Resultado de aceptado o denegado, no retenido, correlacionado por request_id.",
          "sensorEvents": "Eventos genéricos de sensores",
          "sensorEventsDescription": "JSON normalizado de sensor, no retenido, que recibe RUBISE.",
          "retainWarning": "Retén la disponibilidad, el estado y el estado detallado cuando sea útil tener una instantánea actual. No retengas nunca comandos, eventos genéricos de sensores ni lecturas de llaveros."
        },
        "direction": {
          "inbound": "Cliente → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Eventos genéricos de sensores",
          "description": "Usa sensor_event cuando el publicador pueda enviar un objeto de sensor normalizado completo con un ID, un tipo, un evento y un estado.",
          "enabled": "La recepción genérica de eventos de sensores está activada actualmente.",
          "disabled": "La recepción genérica de eventos de sensores está desactivada actualmente. Actívala en Sensores antes de probar.",
          "distinction": "Los eventos genéricos de sensores ya describen un evento normalizado de RUBISE. En cambio, los enlaces por sensor traducen a esa forma normalizada la carga de estado simple que ya envía un dispositivo."
        },
        "bindings": {
          "title": "Enlaces MQTT por sensor",
          "description": "Los enlaces de estado MQTT se configuran en los sensores gestionados, en la pestaña Sensores. Se suscriben a un topic de dispositivo existente y traducen su estado en texto o JSON a un evento de sensor de RUBISE.",
          "openSensors": "Abrir Sensores",
          "stepNew": "Para un sensor MQTT nuevo, abre Sensores → Sensores MQTT → Añadir sensor MQTT.",
          "stepExisting": "Para un sensor gestionado existente, edítalo y añade un enlace de topic de estado MQTT.",
          "stepConfigure": "Define el topic exacto, el formato de la carga, la QoS, los valores aceptados, las rutas JSON y la política de mensajes retenidos.",
          "stepReload": "Guarda el sensor y recarga el puente MQTT cuando una suscripción modificada todavía no esté activa.",
          "choose": "Enlace configurado",
          "topic": "Topic exacto",
          "format": "Formato y QoS",
          "acceptedActive": "Valores de abierto / activo",
          "acceptedInactive": "Valores de cerrado / inactivo",
          "paths": "Rutas JSON: estado={{state}}, ID del sensor={{id}}, ID obligatorio={{match}}. Son rutas sencillas con puntos, no JSONPath completo.",
          "mapping": "Las listas de cargas de texto son exactas y distinguen mayúsculas de minúsculas. Los sensores de contacto asignan los valores de abierto/cerrado a estados de contacto; los sensores de movimiento y otros asignan los valores activo/inactivo configurados según el tipo de sensor gestionado.",
          "observability": "Las cargas de enlace rechazadas nunca disparan la alarma. Los motivos seguros se registran y MQTT_SENSOR_EVENT_REJECTED se emite en el flujo de eventos cuando la publicación de eventos está disponible; no se incluyen PIN ni secretos de credenciales.",
          "noBindings": "No hay enlaces de estado MQTT configurados. Usa Abrir Sensores para crear uno y vuelve aquí para ver ejemplos adaptados.",
          "bridgeDisabled": "El puente MQTT está desactivado.",
          "globalDisabled": "Los enlaces globales de sensores MQTT están desactivados.",
          "sensorDisabled": "El sensor gestionado está desactivado.",
          "bindingDisabled": "Este enlace está desactivado.",
          "topicMissing": "Este enlace no tiene topic.",
          "wildcardTopic": "No se permiten topics con comodines en los enlaces de sensores.",
          "reservedTopic": "Este topic entra en conflicto con un topic reservado de RUBISE.",
          "ready": "Este enlace cumple los requisitos para la suscripción.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Lectores de llaveros MQTT",
          "description": "Un lector de llaveros se suscribe a un topic exacto y presenta una credencial al sistema de identidad unificado. No es lo mismo que el topic de comandos de la alarma.",
          "choose": "Lector configurado",
          "topic": "Topic exacto de lectura",
          "payload": "Formato de la carga y ruta JSON",
          "mode": "Modo del lector",
          "policy": "Autenticación y normalización",
          "noReaders": "No hay lectores de llaveros MQTT configurados. Añade uno en Lectores de llaveros para generar un ejemplo adaptado.",
          "safety": "Las credenciales desconocidas no hacen nada por defecto. Las lecturas retenidas se rechazan, los ID de evento repetidos y las pausas evitan duplicados, y cualquier acción de alarma sigue usando el flujo normal de autorización."
        },
        "examples": {
          "subscribeStatus": "Suscribirse al estado detallado",
          "subscribeResults": "Suscribirse a los resultados de comandos",
          "publishCommand": "Publicar el comando seleccionado",
          "publishSensorEvent": "Publicar un evento genérico de sensor",
          "publishBindingActive": "Publicar el estado de enlace abierto o activo",
          "publishBindingInactive": "Publicar el estado de enlace cerrado o inactivo",
          "publishTagScan": "Publicar una lectura del lector de llaveros"
        },
        "rejections": {
          "reason": "Motivo",
          "meaning": "Significado",
          "action": "Qué comprobar",
          "effect": "Efecto en la alarma",
          "invalidPayload": "Falló el análisis del JSON o de la carga.",
          "notMapped": "El estado observado no coincide con ninguna de las listas de cargas configuradas.",
          "idMismatch": "Un mensaje JSON de un topic compartido pertenece a un ID de sensor distinto.",
          "retained": "El broker marcó el mensaje como retenido y la política de seguridad lo rechazó.",
          "internal": "El flujo de sensores normalizado no estaba disponible o falló el procesamiento.",
          "noSubscription": "Sin suscripción",
          "noSubscriptionMeaning": "RUBISE nunca recibió el mensaje porque el puente, el enlace global, el sensor, el enlace o el topic están inactivos.",
          "checkJson": "Valida el JSON y las rutas con puntos configuradas.",
          "checkLists": "Haz coincidir exactamente la ortografía y las mayúsculas con los valores aceptados.",
          "checkId": "Comprueba json_sensor_id_path y match_sensor_id.",
          "publishWithoutRetain": "Publica sin la marca de retención.",
          "checkLogs": "Revisa los registros seguros de Home Assistant y la disponibilidad del puente.",
          "reload": "Activa todas las puertas, usa un topic exacto y no reservado, y recarga el puente.",
          "noTrigger": "Rechazado; no dispara la alarma.",
          "intentionalIgnore": "Ignorado para este enlace.",
          "notReceived": "Ningún evento llega al flujo de sensores."
        },
        "troubleshooting": {
          "title": "Solución de problemas y seguridad",
          "unavailable": "MQTT no disponible significa que Home Assistant no está conectado a un broker o que la integración MQTT no está cargada.",
          "noResult": "Si los comandos no producen resultado, suscríbete primero, verifica los topics actuales exactos, activa los resultados de comandos y confirma que el origen está permitido.",
          "invalidPayload": "Usa JSON real en producción. Los usuarios de PowerShell deberían preferir ConvertTo-Json para evitar que se quiten las comillas.",
          "retained": "Quita del broker los mensajes retenidos de comandos, sensores o lecturas antes de volver a conectar los clientes.",
          "reload": "Recarga el puente MQTT tras cambiar topics, enlaces, lectores o ajustes del descubrimiento cuando las suscripciones no se actualicen.",
          "privacy": "RUBISE no incluye valores de PIN, credenciales sin procesar ni contraseñas del broker en los resultados publicados ni en el diagnóstico normal."
        }
      },
      "errors": {
        "actionFailed": "Falló la acción de MQTT."
      },
      "modern": {
        "attention": "Requiere atención",
        "bridgeHealth": "Estado del puente",
        "editReader": "Editar lector",
        "section": "Sección del gestor de MQTT",
        "subscriptions": "Suscripciones",
        "inbound": "Funciones entrantes",
        "security": "Postura de seguridad",
        "outbound": "Publicación saliente",
        "summary": "Resumen operativo de MQTT",
        "collapseReader": "Contraer los ajustes del lector",
        "outboundHelp": "Canales de estado y de eventos que publica RUBISE.",
        "noAttention": "No hay advertencias de configuración de MQTT que requieran atención.",
        "attentionHelp": "Ajustes o condiciones de ejecución que conviene revisar.",
        "securityHelp": "Protecciones de alto impacto y comportamiento opcional del descubrimiento.",
        "schemaHelp": "Esquema MQTT actual de RUBISE y registro de topics configurados.",
        "bridgeHealthHelp": "Disponibilidad de MQTT en Home Assistant y resumen de la conexión actual de RUBISE.",
        "advancedDescription": "Inspecciona el esquema activo, el registro de topics y ejemplos seguros de cargas.",
        "tagReadersDescription": "Gestiona lectores de credenciales MQTT de confianza sin exponer los valores de las credenciales.",
        "sensorsDescription": "Recibe eventos de sensores normalizados y gestiona los enlaces de estado MQTT por sensor.",
        "inboundHelp": "Comandos, eventos de sensores, enlaces y lectores de credenciales que acepta RUBISE.",
        "discoveryDescription": "Publica entidades opcionales del descubrimiento MQTT de Home Assistant y elige los orígenes de sensores gestionados que cumplen los requisitos.",
        "publishingDescription": "Elige qué flujos de estado y de eventos de RUBISE se publican y cómo se trata el estado retenido.",
        "overviewDescription": "Revisa de un vistazo el estado del puente, la publicación saliente, los controles entrantes y los ajustes de seguridad.",
        "commandsDescription": "Controla la alarma a través de un topic de comandos MQTT de confianza usando el flujo de autorización existente."
      },
      "sensorsTab": {
        "add": "Añadir sensor MQTT",
        "turnOn": "Activar",
        "listTitle": "Sensores MQTT",
        "online": "En línea",
        "offline": "Sin conexión",
        "silent": "Silencioso",
        "tamper": "Sabotaje",
        "healthSensors": "Sensores MQTT",
        "listen": "Escuchar",
        "lowBatteryCount": "Batería baja",
        "healthTitle": "Estado de los sensores",
        "state": "Estado: {{value}}",
        "edit": "Editar en Sensores",
        "battery": "Batería {{value}} %",
        "batteryLow": "Batería baja {{value}} %",
        "open": "Abrir sensores MQTT",
        "lastMessage": "Último mensaje: {{value}}",
        "importZigbee2mqtt": "Importar desde Zigbee2MQTT",
        "genericTitle": "Avanzado: topic compartido de eventos de sensores",
        "empty": "Todavía no hay sensores MQTT. Usa Añadir sensor MQTT.",
        "healthHelp": "Estado de conexión, batería y silencio de los sensores MQTT.",
        "inputOff": "La entrada de sensores MQTT está desactivada, así que los sensores MQTT se ignoran.",
        "summary": "Sensores: {{sensors}} · En línea: {{online}} · Sin conexión: {{offline}} · Requieren atención: {{attention}}",
        "description": "Sensores que informan por MQTT, con su estado. Añade sensores aquí o en Sensores."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Armar ausente",
          "arm_home": "Armar en casa",
          "arm_night": "Armar de noche",
          "arm_vacation": "Armar en vacaciones",
          "arm_custom_bypass": "Armar con anulación personalizada",
          "disarm": "Desarmar"
        },
        "compatible": "Compatible",
        "title": "Formato de los comandos",
        "strict": "Estricto (RUBISE)",
        "shellExample": "Prueba desde la línea de comandos",
        "haExample": "Panel de alarma MQTT de Home Assistant",
        "stateNames": "Nombres de estado en el topic de estado",
        "help": "Elige qué acepta el topic de comandos.",
        "payloadNames": "Nombres de comandos (déjalo vacío para usar los nombres estándar)",
        "disarmNeedsCode": "En modo compatible, desarmar siempre necesita un código.",
        "stateNamesHelp": "Déjalo vacío para publicar los nombres de estado de Home Assistant (armed_away, disarmed…). Define un nombre solo si tu teclado espera otro.",
        "strictHelp": "Cada armado o desarmado debe incluir un ID de solicitud y una hora de caducidad. Los mensajes repetidos o tardíos se rechazan. Úsalo para tus propias automatizaciones y para los dispositivos RUBISE.",
        "compatibleHelp": "Acepta lo que envían los teclados de alarma MQTT estándar: ARM_AWAY o DISARM en texto sin formato, o JSON con command y code. Úsalo para el panel de alarma MQTT de Home Assistant, los teclados tipo Alarmo y las tabletas de pared.",
        "compatibleRisk": "Cualquiera que pueda publicar en este topic puede probar comandos. En este modo, desarmar siempre necesita un código y los códigos incorrectos cuentan para el bloqueo por PIN. Protege tu broker con un usuario y una contraseña."
      },
      "getStarted": {
        "fix": {
          "zones": "Abrir Zonas",
          "haMqtt": "Configurar MQTT",
          "broker": "Abrir los ajustes de MQTT"
        },
        "status": {
          "broker": "Broker desconectado",
          "haMqtt": "La integración MQTT de Home Assistant no está configurada"
        },
        "steps": {
          "input": "Entrada de sensores MQTT activada",
          "haMqtt": "Integración MQTT de Home Assistant",
          "sensors": "Sensores MQTT añadidos: {{count}}",
          "sensors_one": "Sensores MQTT añadidos: {{count}}",
          "broker": "Conectado al broker MQTT",
          "zones": "Sensores en una zona: {{count}} de {{total}}",
          "zones_one": "Sensores en una zona: {{count}} de {{total}}"
        },
        "title": "Primeros pasos con los sensores MQTT",
        "help": {
          "input": "Activa el puente MQTT y los enlaces por sensor.",
          "sensors": "La configuración guiada escucha mientras activas cada sensor.",
          "haMqtt": "Añade la integración MQTT en Configuración → Dispositivos y servicios.",
          "broker": "Comprueba que el broker está en marcha y que la integración MQTT puede iniciar sesión.",
          "zones": "Un sensor sin zona cuenta en todos los modos de armado."
        },
        "description": "Unos pocos pasos para pasar de no tener MQTT a tener sensores que protegen tu casa."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge interno",
      "externalRfBridge": "RF Bridge externo",
      "mqtt": "MQTT",
      "haEntity": "Entidad HA",
      "custom": "Personalizado",
      "unknown": "Desconocido",
      "unmanaged": "No gestionado",
      "camera": "Cámara"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Desarmada",
        "arming": "Armando",
        "arming_home": "Armando (en casa)",
        "arming_away": "Armando (ausente)",
        "armed_home": "Armada (en casa)",
        "armed_away": "Armada (ausente)",
        "armed_night": "Armada (noche)",
        "armed_vacation": "Armada (vacaciones)",
        "armed_custom_bypass": "Armada (anulación personalizada)",
        "pending": "Retardo de entrada",
        "triggered": "Disparada",
        "unavailable": "No disponible",
        "unknown": "Desconocido",
        "lockedOut": "Bloqueado"
      },
      "actions": {
        "armHome": "Armar en casa",
        "armAway": "Armar ausente",
        "armNight": "Armar noche",
        "armVacation": "Armar vacaciones",
        "armCustomBypass": "Armar personalizado",
        "disarm": "Desarmar",
        "clear": "Borrar",
        "enter": "Intro",
        "backspace": "Retroceso",
        "history": "Historial",
        "guidedTest": "Ejecutar la prueba guiada de la alarma"
      },
      "timers": {
        "exit_delay": "Retardo de salida",
        "entry_delay": "Retardo de entrada",
        "trigger_timeout": "Duración del disparo",
        "lockout": "Bloqueo por PIN"
      },
      "messages": {
        "ready": "Lista",
        "readyToArm": "Lista para armar",
        "sensorsActive": "{{count}} sensores activos",
        "sensorsActive_one": "{{count}} sensor activo",
        "noModesEnabled": "No hay modos de armado activados. Configura los modos en RUBISE Home Alarm.",
        "enterPin": "Introduce el PIN",
        "pinRequired": "PIN obligatorio",
        "wrongPin": "PIN incorrecto",
        "pinLocked": "PIN bloqueado",
        "commandAccepted": "Orden aceptada",
        "commandUnavailable": "Orden no disponible",
        "commandNotAllowed": "Orden no permitida",
        "missingCode": "PIN obligatorio",
        "invalidPayload": "Datos de la orden no válidos",
        "triggeredBy": "Disparada por {{sensor}}",
        "recentActivity": "Actividad reciente",
        "activeSensors": "Sensores activos",
        "lastAction": "Última acción",
        "sourceHealth": "Estado de los orígenes",
        "configError": "Configura una entidad alarm_control_panel para esta tarjeta.",
        "eventsUnavailable": "Las actualizaciones en directo no están disponibles; puede hacer falta la consulta periódica como alternativa.",
        "safetyGestureEnabled": "Gesto de seguridad activado"
      },
      "editor": {
        "layout": "Diseño",
        "autoProfile": "Perfil automático",
        "updateMode": "Modo de actualización",
        "pinEntryMode": "Modo de introducción del PIN",
        "showRecentSensors": "Mostrar los sensores recientes",
        "showActiveSensors": "Mostrar los sensores activos",
        "showZones": "Mostrar las zonas",
        "showSourceHealth": "Mostrar el estado de los orígenes",
        "sosEnabled": "Gesto de seguridad",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Segundos de pulsación",
        "activityTimeFormat": {
          "label": "Hora de la actividad",
          "elapsed": "Tiempo transcurrido",
          "clock": "Hora del reloj",
          "both": "Ambos"
        },
        "moreViewMode": {
          "label": "Vista de más detalles",
          "takeover": "Pantalla de la tarjeta",
          "dialog": "Ventana emergente"
        },
        "iconUrl": {
          "label": "URL del icono personalizado",
          "description": "URL de imagen opcional. Si no está disponible, se usa el emblema de RUBISE."
        },
        "hiddenAction": {
          "title": "Acción oculta",
          "enabled": "Activar la acción oculta",
          "description": "Gesto oculto opcional para acciones de emergencia o SOS sin mostrar un botón SOS visible.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Desactivado",
            "cornerTopLeft": "Mantener la esquina superior izquierda",
            "cornerTopRight": "Mantener la esquina superior derecha",
            "cornerBottomLeft": "Mantener la esquina inferior izquierda",
            "cornerBottomRight": "Mantener la esquina inferior derecha",
            "holdDisarm": "Mantener Desarmar",
            "holdPinButton": "Mantener un botón del teclado"
          },
          "holdSeconds": "Duración de la pulsación",
          "pinButton": "Botón del teclado",
          "confirm": "Pedir confirmación",
          "disarmWarning": "Si Desarmar abre la confirmación con PIN, configura un gesto con un botón del teclado como alternativa."
        },
        "language": {
          "label": "Idioma",
          "auto": "Automático",
          "description": "Automático sigue el idioma del panel de RUBISE si está disponible; si no, el idioma de Home Assistant, y como último recurso el inglés."
        }
      },
      "pin": {
        "code": "Código",
        "enterCode": "Introduce el código",
        "enterCodeForAction": "Introduce el código para: {{action}}"
      },
      "status": {
        "ready": "Lista",
        "readyToArm": "Lista para armar",
        "protected": "Protegida",
        "stateUnavailable": "Estado no disponible",
        "alarmTriggered": "Alarma disparada",
        "triggeredBy": "Disparada por {{sensor}}",
        "entryDelay": "Retardo de entrada · {{time}}",
        "exitDelay": "Retardo de salida · {{time}}",
        "lockedOutRemaining": "Bloqueado · {{time}}",
        "activeSensors": "{{count}} sensores activos",
        "activeSensors_one": "{{count}} sensor activo",
        "lastSensor": "Último sensor: {{sensor}}",
        "lastActivity": "Última actividad: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Sensores activos",
        "recentActivity": "Actividad reciente"
      },
      "sensors": {
        "more": "+ {{count}} más",
        "more_one": "+ {{count}} más",
        "noneActive": "Ningún sensor activo",
        "noRecentActivity": "Sin actividad reciente"
      },
      "more": {
        "showAll": "Mostrar todo",
        "back": "Atrás",
        "close": "Cerrar",
        "recentActivityTitle": "Actividad reciente",
        "activeSensorsTitle": "Sensores activos",
        "count": "{{count}} elementos",
        "count_one": "{{count}} elemento"
      },
      "hiddenAction": {
        "ready": "Acción lista",
        "confirm": "Confirmar",
        "cancel": "Cancelar",
        "sent": "Acción enviada",
        "failed": "La acción ha fallado",
        "prompt": "Confirma esta acción o cancélala."
      },
      "sensorStates": {
        "open": "Abierto",
        "closed": "Cerrado",
        "detected": "Detectado",
        "clear": "En reposo",
        "active": "Activo",
        "inactive": "Inactivo",
        "wet": "Mojado",
        "dry": "Seco",
        "on": "Encendido",
        "off": "Apagado",
        "cleared": "Vuelto al reposo",
        "alarm": "Alarma",
        "triggered": "Disparado",
        "motion": "Movimiento",
        "no_motion": "Sin movimiento",
        "normal": "Normal",
        "idle": "Inactivo",
        "activity": "Actividad"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Sensor personalizado"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Aceptada",
        "armingHome": "Armando (en casa)",
        "armingAway": "Armando (ausente)",
        "armingNight": "Armando (noche)",
        "armingVacation": "Armando (vacaciones)",
        "armingCustom": "Armando (personalizado)",
        "disarmed": "Desarmada",
        "sending": "Enviando...",
        "confirming": "Confirmando...",
        "triggering": "Disparando...",
        "codeRequired": "Código obligatorio",
        "invalidCode": "Código no válido",
        "lockedOut": "Bloqueado: {{time}}",
        "commandNotAllowed": "Orden no permitida",
        "cannotArmOpenSensors": "No se puede armar: hay sensores abiertos",
        "alarmUnavailable": "Alarma no disponible",
        "commandRejected": "Orden rechazada",
        "sosAcknowledged": "SOS reconocido",
        "sosCleared": "SOS cerrado"
      },
      "settings": {
        "title": "Tarjeta de Resumen",
        "description": "Configura la tarjeta de alarma compacta que se muestra en la pestaña Resumen.",
        "theme": {
          "label": "Tema de la tarjeta",
          "description": "Elige el estilo de color de la tarjeta de alarma de Resumen.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Azul",
            "noir": "Negro",
            "red": "Rojo",
            "gold": "Dorado",
            "green": "Verde",
            "pink": "Rosa",
            "auto": "Automático"
          }
        },
        "matchThemeElements": {
          "label": "Adaptar los controles de la tarjeta al tema",
          "description": "Aplica el color del tema elegido a los botones de acción, los detalles del teclado, los paneles de actividad, los bordes y el brillo. Los estados críticos de la alarma siguen usando los colores de advertencia."
        },
        "themeGlow": {
          "label": "Brillo del tema",
          "description": "Añade a la tarjeta un brillo suave y un tinte del color del tema. Desactívalo para una tarjeta lisa.",
          "options": {
            "off": "Desactivado",
            "soft": "Suave",
            "full": "Completo"
          }
        },
        "showHeaderIcon": {
          "label": "Mostrar el icono del encabezado",
          "description": "Muestra el emblema de RUBISE, o una imagen tuya, junto al título de la tarjeta."
        },
        "activeSensorLimit": {
          "label": "Sensores activos mostrados",
          "description": "Pon 0 para ocultar Sensores activos. Usa valores más altos para los diseños de monitor o de panel de pared."
        },
        "recentActivityLimit": {
          "label": "Actividad reciente mostrada",
          "description": "Pon 0 para ocultar Actividad reciente."
        },
        "keypadMode": {
          "label": "Comportamiento del teclado",
          "description": "Mostrar siempre es útil en los paneles de pared.",
          "options": {
            "auto": "Mostrar cuando haga falta",
            "always": "Mostrar siempre el teclado",
            "hidden": "Ocultar el teclado"
          }
        },
        "pinPromptArm": {
          "label": "Petición de PIN al armar",
          "description": "Controla cuándo pide la tarjeta un PIN antes de armar. Las comprobaciones de PIN del servidor se siguen aplicando."
        },
        "pinPromptDisarm": {
          "label": "Petición de PIN al desarmar",
          "description": "Controla cuándo pide la tarjeta un PIN antes de desarmar. Las comprobaciones de PIN del servidor se siguen aplicando."
        },
        "pinPrompt": {
          "options": {
            "system": "Usar los ajustes de la alarma",
            "always": "Preguntar siempre antes",
            "onReject": "Preguntar solo si hace falta"
          }
        },
        "fastFeedback": {
          "label": "Respuesta visual rápida",
          "description": "Actualiza la tarjeta al momento mientras espera a que Home Assistant confirme el estado de la alarma."
        },
        "showSensorSource": {
          "label": "Mostrar el origen del sensor"
        },
        "showSensorDuration": {
          "label": "Mostrar la duración del sensor"
        },
        "layout": {
          "label": "Diseño de la tarjeta",
          "description": "Elige cuánta información muestra la tarjeta de alarma de Resumen.",
          "options": {
            "auto": "Automático",
            "compact": "Compacto",
            "standard": "Estándar",
            "monitor": "Monitor",
            "wallPanel": "Panel de pared"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Pantalla de confirmación con PIN",
          "description": "Muestra una pantalla dedicada de confirmación con PIN antes de enviar órdenes protegidas a la alarma."
        },
        "pinTakeoverTimeout": {
          "label": "Tiempo límite de la confirmación con PIN",
          "description": "Cuánto tiempo permanece abierta la pantalla de confirmación antes de cancelarse sola."
        },
        "keypadButtonSize": {
          "label": "Tamaño de los botones del teclado",
          "description": "Elige el tamaño de los botones del teclado de la tarjeta de alarma de Resumen."
        },
        "keypadDensity": {
          "label": "Espaciado del teclado",
          "description": "Elige lo juntos que están los botones del teclado."
        },
        "unavailableGrace": {
          "label": "Margen de no disponibilidad",
          "description": "Mantiene visible el último estado conocido de la tarjeta durante estos segundos mientras Home Assistant se reconecta. Pon 0 para mostrar No disponible de inmediato."
        },
        "sos": {
          "title": "Presentación de SOS / Coacción",
          "description": "Controla cómo muestra la Tarjeta de alarma inteligente los incidentes de emergencia activos. La coacción silenciosa sigue oculta salvo que se active de forma expresa.",
          "showSosIncidents": {
            "label": "Mostrar los incidentes SOS",
            "description": "Mostrar en la tarjeta los incidentes SOS visibles o de pánico sonoro."
          },
          "showDuressIncidents": {
            "label": "Mostrar los incidentes de coacción",
            "description": "Mostrar en esta tarjeta los incidentes de coacción silenciosa. Déjalo desactivado en paneles de control compartidos o públicos."
          },
          "showButton": {
            "label": "Mostrar un botón SOS visible",
            "description": "Añade un botón SOS que se mantiene pulsado para confirmar. Está desactivado de forma predeterminada para evitar acciones de pánico accidentales."
          },
          "holdSeconds": {
            "label": "Tiempo de pulsación del botón SOS",
            "description": "Cuánto tiempo hay que mantener pulsado el botón SOS visible antes de que aparezca la confirmación."
          },
          "showAcknowledge": {
            "label": "Mostrar la acción de reconocer",
            "description": "Permitir que la tarjeta reconozca incidentes activos cuando la política del servidor lo permita."
          },
          "showClear": {
            "label": "Mostrar la acción de cerrar",
            "description": "Permitir que la tarjeta cierre incidentes activos cuando la política del servidor lo permita."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Pantalla de confirmación con PIN",
        "pinTakeoverTimeout": "Tiempo límite de la confirmación con PIN",
        "keypadButtonSize": "Tamaño de los botones del teclado",
        "keypadDensity": "Espaciado del teclado",
        "advancedKeypad": "Opciones del teclado",
        "keypadMode": "Comportamiento del teclado",
        "activeSensorLimit": "Sensores activos mostrados",
        "recentActivityLimit": "Actividad reciente mostrada"
      },
      "keypad": {
        "size": {
          "auto": "Automático",
          "small": "Pequeño",
          "medium": "Mediano",
          "large": "Grande",
          "xl": "Muy grande",
          "custom": "Personalizado"
        },
        "density": {
          "compact": "Compacto",
          "balanced": "Equilibrado",
          "comfortable": "Holgado"
        }
      },
      "takeover": {
        "title": "Confirmar la orden",
        "prompt": "Introduce un PIN válido para confirmar: {{action}}.",
        "cancel": "Cancelar",
        "ok": "Aceptar",
        "timeout": "Se cancela en {{seconds}} s",
        "accepted": "Orden aceptada",
        "cancelled": "Introducción del PIN cancelada",
        "expired": "Se agotó el tiempo para introducir el PIN",
        "invalidPin": "PIN no válido",
        "lockedOut": "Bloqueado",
        "commandRejected": "Orden rechazada"
      },
      "layouts": {
        "monitorLabel": "Monitor de sensores",
        "recentCount": "{{count}} recientes",
        "recentCount_one": "{{count}} reciente"
      },
      "pin": {
        "sosControlGeneric": "Acción disponible: introduce el PIN de control",
        "sosControlAcknowledge": "SOS activo: introduce el PIN de control SOS para reconocerlo",
        "sosControlClear": "SOS activo: introduce el PIN de control SOS para cerrarlo",
        "sosControlAcknowledgeThenClear": "SOS activo: introduce el PIN de control SOS para reconocerlo. Vuelve a introducirlo para cerrarlo."
      },
      "unavailable": {
        "stateUnavailable": "Estado no disponible",
        "reconnecting": "Reconectando...",
        "lastKnown": "Último estado conocido",
        "reconnectingLastKnown": "Reconectando... se muestra el último estado conocido.",
        "commandNotSent": "No se pudo enviar la orden. Home Assistant se está reconectando."
      },
      "sos": {
        "title": "Incidente SOS activo",
        "duressTitle": "Incidente de emergencia activo",
        "active": "Activo",
        "acknowledged": "Reconocido",
        "activeFor": "activo desde hace {{time}}",
        "source": "Origen: {{source}}",
        "acknowledge": "Reconocer",
        "acknowledgeWithPin": "Reconocer con PIN",
        "clear": "Cerrar",
        "clearWithPin": "Cerrar con PIN",
        "acknowledgeCommand": "Reconocer el incidente SOS",
        "clearCommand": "Cerrar el incidente SOS",
        "noActiveIncident": "No hay ningún incidente SOS activo",
        "button": "SOS",
        "buttonAria": "Mantén pulsado para iniciar una emergencia SOS",
        "buttonHold": "Mantén {{seconds}} s",
        "behaviors": {
          "silent_duress": "Coacción silenciosa",
          "silent_disarm": "Coacción silenciosa",
          "loud_panic": "Pánico sonoro",
          "incident_only": "Solo incidente",
          "trigger_alarm": "Disparar la alarma",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Siguen abiertos",
        "consequenceBypass": "Si siguen abiertos cuando se arme la alarma, quedarán anulados hasta que se cierren.",
        "consequenceViolation": "Si siguen abiertos cuando se arme la alarma, la dispararán.",
        "armAnyway": "Armar de todos modos",
        "cancel": "Cancelar",
        "cancelled": "Armado cancelado.",
        "armingWithOpen": "Armando. Siguen abiertos: {{sensors}}",
        "bypassed": "Anulados hasta que se cierren: {{sensors}}",
        "verificationFailed": "No se han podido comprobar las puertas y ventanas.",
        "unavailableSensor": "{{name}} (no disponible)"
      }
    },
    "alarmCard": {
      "title": "Tarjeta de alarma",
      "description": "Registra el recurso de la tarjeta de RUBISE, copia plantillas para paneles de control y gestiona los valores predeterminados de reserva para las tarjetas con poca configuración.",
      "sections": {
        "appearance": {
          "title": "Apariencia de reserva de la tarjeta",
          "description": "Controla cómo se ve la tarjeta de alarma personalizada de RUBISE en los paneles de control."
        },
        "content": {
          "title": "Contenido de reserva del panel de control",
          "description": "Elige cuánta información de los sensores aparece en la tarjeta."
        },
        "keypad": {
          "title": "Teclado y PIN de reserva",
          "description": "Configura cómo pide la tarjeta el PIN y cómo muestra su introducción."
        },
        "setup": {
          "title": "Configuración de la tarjeta inteligente",
          "description": "Registra el recurso de la tarjeta personalizada y revisa las indicaciones para configurarla a mano."
        },
        "manual": {
          "title": "Configuración manual",
          "description": "Copia la URL del recurso o el YAML de la tarjeta si prefieres configurarla tú mismo."
        }
      },
      "setupGuidance": {
        "title": "Indicaciones de configuración",
        "description": "Registra el recurso, reinicia o recarga Home Assistant y después añade y configura cada tarjeta de RUBISE desde el editor de tarjetas del panel de control.",
        "perCard": "Cada tarjeta del panel de control puede tener su propio diseño, tamaño, tema, comportamiento del teclado y presentación de sensores.",
        "globalFallback": "Los ajustes globales solo son valores predeterminados de reserva. Los ajustes de cada tarjeta tienen prioridad."
      },
      "templates": {
        "title": "Plantillas de tarjeta",
        "description": "Copia una configuración YAML de partida para distintos tipos de panel de control.",
        "standard": "Tarjeta para panel de control estándar",
        "mobile": "Tarjeta compacta para móvil",
        "wall": "Tarjeta para tableta o panel de pared",
        "monitor": "Tarjeta de monitor de sensores",
        "compatibility": "Tarjeta de compatibilidad",
        "copy": "Copiar el YAML",
        "copied": "Copiado"
      },
      "everyday": {
        "description": "Valores predeterminados para todas las tarjetas de RUBISE. Cada tarjeta puede cambiarlos en su editor del panel de control."
      },
      "globalFallback": {
        "title": "Valores globales de reserva",
        "description": "Solo se usan cuando una tarjeta de RUBISE no define sus propios ajustes. Configura cada tarjeta desde el editor del panel de control para tener diseños propios en cada dispositivo.",
        "advanced": "Valores avanzados de reserva"
      },
      "smartSetup": {
        "title": "Tarjeta inteligente de RUBISE Home Alarm",
        "description": "Registra el recurso de la tarjeta personalizada de RUBISE y después reinicia o recarga Home Assistant antes de añadir la tarjeta a tu panel de control.",
        "resource": {
          "title": "Recurso de la tarjeta",
          "register": "Registrar el recurso de la tarjeta inteligente",
          "check": "Comprobar el recurso",
          "installed": "Instalado",
          "missing": "No encontrado",
          "reloadRequired": "Registrado",
          "manualRequired": "Hace falta configurarlo a mano",
          "unknown": "Desconocido",
          "registered": "Registrado",
          "refreshNotice": "Recurso registrado. Reinicia o recarga Home Assistant antes de añadir la tarjeta de RUBISE en el editor del panel de control.",
          "reloadNotice": "Reinicia o recarga Home Assistant antes de añadir la tarjeta de RUBISE en el editor del panel de control.",
          "refreshHelp": "Si la tarjeta no aparece en el selector de tarjetas, reinicia o recarga Home Assistant y vuelve a abrir el editor del panel de control.",
          "refreshButton": "Recargar Home Assistant",
          "refreshConfirm": "¿Recargar Home Assistant ahora? Puedes perder los cambios sin guardar del panel de control."
        },
        "suggestions": {
          "title": "Sugerencias de configuración",
          "expert": {
            "title": "Experto",
            "description": "Registra el recurso de la tarjeta y después añade la tarjeta a mano a cualquier panel de control."
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Usa la tarjeta inteligente de RUBISE como tarjeta de alarma principal. Añádela a mano a Vista general después de registrar el recurso. Si solo quieres una tarjeta visible, puedes quitar u ocultar tú mismo la tarjeta de alarma predeterminada de Home Assistant."
          },
          "compatibility": {
            "title": "Compatibilidad",
            "description": "Usa las dos tarjetas. Deja visible la tarjeta de alarma predeterminada de Home Assistant y añade al lado la tarjeta inteligente de RUBISE."
          }
        },
        "manual": {
          "title": "Configuración manual de la tarjeta",
          "subtitle": "URL del recurso y YAML de ejemplo para la configuración avanzada o manual.",
          "resourceUrl": "URL del recurso",
          "resourceType": "Tipo de recurso",
          "module": "Módulo JavaScript",
          "cardYaml": "YAML de la tarjeta",
          "copyResource": "Copiar la URL del recurso",
          "copyYaml": "Copiar el YAML de la tarjeta",
          "copied": "Copiado"
        }
      },
      "header": {
        "title": "Tarjeta de alarma",
        "description": "Registra el recurso de la tarjeta de RUBISE, reinicia o recarga Home Assistant y después añade y configura cada tarjeta de RUBISE desde el editor de tarjetas del panel de control.",
        "guidance": "Cada tarjeta del panel de control puede tener su propio diseño, tamaño, tema, comportamiento del teclado y presentación de sensores. Los ajustes de cada tarjeta tienen prioridad."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Advertencia",
      "critical": "Crítica",
      "emergency": "Emergencia"
    },
    "sos": {
      "title": "SOS / Coacción",
      "description": "Configura la coacción silenciosa, las acciones de pánico, los orígenes solo de emergencia, las notificaciones de incidentes y los eventos externos de automatización de SOS.",
      "status": {
        "disabled": "Desactivado",
        "ready": "Listo",
        "active": "Incidente activo",
        "acknowledged": "Reconocido"
      },
      "profiles": {
        "duress": "Coacción",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Coacción silenciosa",
        "loudPanic": "Pánico sonoro",
        "incidentOnly": "Solo incidente",
        "triggerAlarm": "Disparar la alarma",
        "silentDuressDescription": "Mantiene tranquilas las superficies normales de la alarma mientras crea un incidente de emergencia oculto y avisa a los destinos de confianza.",
        "loudPanicDescription": "Crea un incidente de emergencia visible y envía notificaciones de emergencia. Se puede combinar con sirenas o acciones de emergencia.",
        "incidentOnlyDescription": "Crea un incidente de SOS / Coacción y lo notifica, sin cambiar el estado de la alarma.",
        "triggerAlarmDescription": "Crea un incidente de SOS / Coacción y dispara la alarma por el flujo normal de la alarma.",
        "silent_duress": {
          "label": "Coacción silenciosa",
          "description": "Mantiene tranquilas las superficies normales de la alarma mientras crea un incidente de emergencia oculto y avisa a los destinos de confianza."
        },
        "loud_panic": {
          "label": "Pánico sonoro",
          "description": "Crea un incidente de emergencia visible y envía notificaciones de emergencia. Se puede combinar con sirenas o acciones de emergencia."
        },
        "incident_only": {
          "label": "Solo incidente",
          "description": "Crea un incidente de SOS / Coacción y lo notifica, sin cambiar el estado de la alarma."
        },
        "trigger_alarm": {
          "label": "Disparar la alarma",
          "description": "Crea un incidente de SOS / Coacción y dispara la alarma por el flujo normal de la alarma."
        }
      },
      "behavior": {
        "title": "Comportamiento",
        "guideTitle": "Guía de comportamientos"
      },
      "fields": {
        "clearAtPanelHelp": "Un PIN de coacción o de SOS inicia un incidente, y un PIN normal introducido en un panel físico lo termina, sea cual sea este ajuste.",
        "enabled": "Activar SOS / Coacción",
        "enabledHelp": "Permite que los PIN de emergencia, los orígenes configurados, los gestos de la tarjeta y los paneles de hardware creen incidentes de SOS / Coacción.",
        "defaultDuressBehavior": "Comportamiento de coacción por defecto",
        "defaultDuressBehaviorHelp": "La coacción silenciosa mantiene tranquilas las superficies normales de la alarma mientras avisa a los destinos de confianza.",
        "defaultSosBehavior": "Comportamiento de SOS por defecto",
        "defaultSosBehaviorHelp": "El pánico sonoro es para señales de emergencia explícitas y se puede configurar para que dispare la alarma.",
        "blockAudibleDuringDuress": "Mantener en silencio las automatizaciones durante la coacción",
        "blockAudibleDuringDuressHelp": "Mientras hay un incidente de coacción activo, las automatizaciones omiten los pasos que hacen ruido, como sirenas, altavoces y mensajes hablados. Las luces, los webhooks y las notificaciones se siguen ejecutando. Si lo desactivas, una automatización podría hacer sonar una sirena y delatar que alguien ha pedido ayuda.",
        "unknownSoundTitle": "RUBISE no puede saber si estos pasos hacen ruido",
        "unknownSoundBody": "Estos pasos de automatización se siguen ejecutando durante la coacción. Si alguno maneja una sirena o un altavoz, podría delatar que alguien ha pedido ayuda. Revisa cada uno y quita los que hagan ruido.",
        "unknownSoundMore": "Y {{count}} más.",
        "unknownSoundMore_one": "Y {{count}} más.",
        "includeDuressDetailsInEvents": "Incluir los detalles de la coacción en los eventos",
        "includeDuressDetailsInEventsHelp": "Desactivado por defecto, de modo que los eventos de Home Assistant, MQTT y los nodos ESPHome muestren un incidente de coacción como un SOS silencioso normal. Actívalo solo para una supervisión privada: cualquier cosa suscrita a los eventos de Home Assistant o a MQTT podría ver entonces que se usó la coacción. Las reacciones «SOS cerrado» nunca se ejecutan en un incidente de coacción, aunque esto esté activado."
      },
      "incident": {
        "title": "Estado del incidente actual",
        "none": "No hay ningún incidente SOS activo.",
        "activeTitle": "Incidente de emergencia activo",
        "acknowledgedTitle": "Incidente de emergencia reconocido",
        "started": "Iniciado {{time}}",
        "source": "Origen: {{source}}",
        "clearHelp": "Cerrar el incidente detiene las notificaciones repetidas y registra quién resolvió la emergencia.",
        "acknowledgedBy": "Reconocido por {{actor}} a las {{time}}",
        "acknowledgeHelp": "El reconocimiento registra que un administrador ha visto el incidente. El incidente sigue activo hasta que se cierre.",
        "acknowledgeDialogHelp": "Introduce un PIN de administrador o el PIN de control de incidentes SOS activado para reconocer este incidente.",
        "acknowledgeAdminPinHelp": "Introduce un PIN de administrador o un PIN de control de incidentes SOS válido que pueda reconocer incidentes.",
        "clearAdminPinHelp": "Introduce un PIN de administrador o un PIN de control de incidentes SOS válido que pueda cerrar incidentes."
      },
      "pins": {
        "title": "Ajustes de PIN",
        "duressTitle": "PIN de coacción",
        "duressDescription": "Úsalo cuando alguien sea obligado a desarmar la alarma. El sistema puede parecer que se desarma con normalidad mientras se avisa en silencio a los contactos de confianza y se registra un incidente de coacción.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Úsalo para una activación explícita de pánico o emergencia. Según el comportamiento elegido, puede crear un pánico sonoro, disparar la alarma o crear una emergencia solo de incidente.",
        "defaultWarning": "Los PIN de emergencia por defecto son fáciles de adivinar. Cambia el PIN de coacción, el PIN SOS y el PIN de control de incidentes SOS antes de confiar en el modo SOS / Coacción, o marca «Lo entiendo» para permitir los PIN por defecto en las pruebas.",
        "newDuressPin": "PIN de coacción nuevo",
        "newSosPin": "PIN SOS nuevo",
        "duressDefaultPin": "PIN de coacción por defecto: {{pin}}",
        "sosDefaultPin": "PIN SOS por defecto: {{pin}}",
        "defaultPinHelp": "Cambia este PIN antes de confiar en el modo de emergencia. Los PIN de emergencia por defecto deben cambiarse o confirmarse expresamente antes de activarlos.",
        "confirmDefaultPin": "Lo entiendo y permito los PIN de emergencia por defecto",
        "incidentControlSection": "Control de incidentes",
        "incidentControlTitle": "PIN de control de incidentes SOS",
        "incidentControlDescription": "PIN opcional para reconocer o cerrar un incidente de SOS / Coacción activo desde el teclado normal de la alarma. Este PIN no dispara SOS. Solo funciona mientras hay un incidente de SOS / Coacción activo.",
        "incidentControlDefaultPin": "PIN de control de incidentes SOS por defecto: {{pin}}",
        "incidentControlMode": "Cuando se introduce este PIN",
        "incidentControlModeHelp": "Elige qué hace este PIN mientras hay un incidente de SOS / Coacción activo.",
        "incidentControlModeHelpAcknowledgeThenClear": "La primera introducción válida reconoce el incidente activo y pausa los recordatorios. Una segunda introducción válida lo cierra.",
        "incidentControlModes": {
          "disabled": "No hacer nada / Desactivado",
          "acknowledge": "Reconocer el incidente",
          "clear": "Cerrar el incidente",
          "acknowledgeThenClear": "Reconocer primero y cerrar en la segunda introducción"
        },
        "newIncidentControlPin": "PIN de control de incidentes SOS nuevo",
        "adminPinDialogHelp": "Introduce un PIN de administrador existente para autorizar este cambio de PIN de emergencia.",
        "defaultPinChanged": "El PIN por defecto ya se ha cambiado.",
        "offWarning": "SOS / Coacción está desactivado, así que estos PIN todavía no hacen nada."
      },
      "notifications": {
        "title": "Notificaciones y escalado",
        "severity": "Gravedad",
        "severityHelp": "Controla cómo envía las notificaciones de SOS / Coacción el motor de notificaciones existente, incluidas las reglas de sonido, vibración y forzado del volumen de cada dispositivo.",
        "repeatUntil": "Repetir las notificaciones",
        "repeatUntilHelp": "Controla cuándo dejan de enviarse los recordatorios de emergencia.",
        "repeatInterval": "Intervalo de repetición (segundos)",
        "repeatIntervalHelp": "Mínimo 30 segundos. Por defecto, 300 segundos.",
        "groupsHelp": "Grupos de notificación que reciben los incidentes de SOS / Coacción.",
        "devicesHelp": "Dispositivos de notificación directos que reciben los incidentes de SOS / Coacción.",
        "volumeOverrideTitle": "Forzado del volumen",
        "volumeOverrideHint": "El forzado del volumen se controla por dispositivo en Notificaciones > Dispositivos.",
        "openDevices": "Abrir los dispositivos de notificación",
        "peopleLabel": "Personas a avisar",
        "peopleHelp": "Cada persona recibe el aviso en todos los teléfonos que tiene asignados. Un teléfono con las dos aplicaciones recibe el aviso una sola vez, a través de la aplicación RUBISE.",
        "personNoPhone": "Sin teléfono asignado. Asigna uno en Usuarios.",
        "noPeople": "Aún no hay usuarios activados. Añade personas en Usuarios.",
        "moreTargets": "Más destinos",
        "moreTargetsCount": "Más destinos ({{count}} elegidos)",
        "moreTargetsCount_one": "Más destinos ({{count}} elegido)",
        "moreTargetsHelp": "Grupos de notificación y teléfonos individuales, para instalaciones que no funcionan por persona.",
        "volumeOverrideCompanionHint": "Solo se aplica a los teléfonos con la aplicación Companion, y se ajusta por dispositivo en Notificaciones > Dispositivos. Los teléfonos con la aplicación RUBISE usan el sonido de alarma configurado en la aplicación."
      },
      "repeat": {
        "never": "No repetir",
        "acknowledged": "Hasta el reconocimiento",
        "cleared": "Hasta el cierre"
      },
      "sources": {
        "title": "Orígenes de emergencia",
        "description": "Los sensores y las entradas de hardware dedicados pueden crear incidentes de SOS / Coacción sin convertirse en controles normales de la alarma.",
        "addTitle": "Añadir origen de emergencia",
        "editTitle": "Editar origen de emergencia",
        "profile": "Perfil",
        "behavior": "Comportamiento",
        "participation": "Participación en la alarma",
        "emergencyOnly": "Origen solo de emergencia",
        "alsoAlarmSensor": "También sensor de alarma",
        "emergencyOnlyHelp": "Los orígenes solo de emergencia se mueven a una zona SOS oculta que no dispara. Usa «También sensor de alarma» solo si esta misma entrada debe participar en los modos de alarma normales."
      },
      "actions": {
        "acknowledge": "Reconocer",
        "clearIncident": "Cerrar el incidente",
        "setDuressPin": "Establecer el PIN de coacción",
        "setSosPin": "Establecer el PIN SOS",
        "addSource": "Añadir origen",
        "testDuress": "Probar un incidente de coacción",
        "testSos": "Probar un incidente SOS",
        "setIncidentControlPin": "Establecer el PIN de control SOS"
      },
      "recent": {
        "title": "Incidentes recientes",
        "empty": "No hay incidentes recientes que mostrar.",
        "description": "Actividad reciente de SOS / Coacción para una revisión rápida. Los registros de auditoría se conservan aunque se vacíe esta lista.",
        "displayWindow": "Periodo de visualización de incidentes recientes",
        "displayWindowHelp": "Controla cuánto tiempo siguen visibles en esta lista los incidentes cerrados. No elimina los registros de auditoría.",
        "displayWindow7": "7 días",
        "displayWindow14": "14 días",
        "displayWindow30": "30 días",
        "displayWindowAll": "Todos",
        "clear": "Vaciar los incidentes recientes",
        "clearConfirmTitle": "¿Vaciar los incidentes recientes?",
        "clearConfirmBody": "Esto solo oculta los incidentes cerrados de la lista de recientes de SOS / Coacción. Los registros de auditoría y el historial de la alarma se conservan.",
        "emptyAfterClear": "Los incidentes cerrados se siguen conservando en el historial de auditoría."
      },
      "audit": {
        "sos_triggered": "Incidente creado",
        "sos_cleared": "Incidente cerrado",
        "sos_acknowledged": "Incidente reconocido",
        "sos_pin_changed": "PIN SOS cambiado",
        "duress_pin_changed": "PIN de coacción cambiado",
        "sos_clear_policy_changed": "Política de cierre modificada",
        "ack_clear_pin_changed": "PIN de control de incidentes SOS cambiado",
        "sos_acknowledged_by_incident_control_pin": "Incidente reconocido con el PIN de control de incidentes SOS",
        "sos_cleared_by_incident_control_pin": "Incidente cerrado con el PIN de control de incidentes SOS",
        "sos_incident_control_pin_rejected": "PIN de control de incidentes SOS rechazado",
        "sos_notification_action_rejected": "Acción de notificación de SOS rechazada",
        "sos_audible_action_blocked": "Paso de automatización mantenido en silencio durante la coacción"
      },
      "errors": {
        "pinMin6": "El PIN de emergencia debe tener al menos 6 dígitos",
        "pickSource": "Elige primero un origen de emergencia gestionado",
        "confirmDefaultDuressPin": "Cambia el PIN de coacción o marca «Lo entiendo» antes de activar el PIN de coacción.",
        "confirmDefaultSosPin": "Cambia el PIN SOS o marca «Lo entiendo» antes de activar el PIN SOS.",
        "confirmDefaultIncidentControlPin": "Cambia el PIN de control de incidentes SOS o marca «Lo entiendo» antes de activarlo."
      },
      "haEvents": {
        "title": "Eventos de Home Assistant",
        "description": "Los incidentes de SOS / Coacción también emiten eventos de Home Assistant para que los usuarios avanzados creen automatizaciones fuera de RUBISE Home Alarm.",
        "expand": "Mostrar los nombres de los eventos"
      },
      "incidents": {
        "duressCreated": "Incidente de coacción creado",
        "sosCreated": "Incidente SOS creado",
        "cleared": "Incidente SOS cerrado",
        "acknowledged": "Incidente SOS reconocido",
        "event": "Evento de SOS / Coacción",
        "testIncident": "Incidente de prueba",
        "sourceLine": "Origen: {{source}}",
        "actorLine": "Origen: {{source}} · Por: {{actor}}",
        "statusCreated": "Activo",
        "statusAcknowledged": "Reconocido",
        "statusCleared": "Cerrado",
        "acknowledgeAdminPinHelp": "Introduce un PIN de administrador o un PIN de control de incidentes SOS válido que pueda reconocer incidentes.",
        "clearAdminPinHelp": "Introduce un PIN de administrador o un PIN de control de incidentes SOS válido que pueda cerrar incidentes.",
        "statusHeldBack": "Mantenido en silencio"
      },
      "readiness": {
        "title": "Preparación para emergencias",
        "description": "Usa esta lista antes de confiar en SOS / Coacción en una emergencia real. Es solo una guía; el backend sigue aplicando todas las reglas de seguridad.",
        "readyBadge": "Lista",
        "summaryReady": "Los ajustes básicos de SOS / Coacción parecen listos.",
        "summaryWarnings": "{{count}} elementos pueden requerir revisión antes de confiar en esto.",
        "summaryWarnings_one": "{{count}} elemento puede requerir revisión antes de confiar en esto.",
        "privacyTitle": "Privacidad de la coacción silenciosa",
        "privacyDesc": "La coacción silenciosa mantiene tranquilas las superficies normales de la alarma. La interfaz de administración y configuración aún puede mostrar incidentes para la seguridad y la revisión de auditoría.",
        "systemEnabledTitle": "SOS / Coacción activado",
        "systemEnabledDesc": "Los PIN de emergencia, los orígenes, los gestos y las intenciones de los paneles pueden crear incidentes.",
        "systemDisabledTitle": "SOS / Coacción desactivado",
        "systemDisabledDesc": "Las señales de emergencia no crearán incidentes de SOS / Coacción hasta que se active la función.",
        "duressReadyTitle": "PIN de coacción listo",
        "duressReadyDesc": "El PIN de coacción está activado y no usa el PIN de emergencia por defecto.",
        "duressDefaultTitle": "El PIN de coacción sigue siendo el de por defecto",
        "duressDefaultDesc": "Cambia el PIN de coacción o confirma expresamente el valor por defecto antes de activarlo para un uso real.",
        "duressDisabledTitle": "PIN de coacción desactivado",
        "duressDisabledDesc": "La coacción por PIN en un desarme forzado está desactivada. Se pueden seguir usando otros orígenes de emergencia si están activados.",
        "sosReadyTitle": "PIN SOS listo",
        "sosReadyDesc": "El PIN SOS está activado y no usa el PIN de emergencia por defecto.",
        "sosDefaultTitle": "El PIN SOS sigue siendo el de por defecto",
        "sosDefaultDesc": "Cambia el PIN SOS o confirma expresamente el valor por defecto antes de activarlo para un uso real.",
        "sosDisabledTitle": "PIN SOS desactivado",
        "sosDisabledDesc": "La activación explícita de emergencia con el PIN SOS está desactivada. Se pueden seguir usando otros orígenes de emergencia si están activados.",
        "notificationsReadyTitle": "Notificaciones disponibles",
        "notificationsReadyDesc": "SOS / Coacción puede usar el motor de notificaciones existente y las reglas de envío de los dispositivos.",
        "notificationsDisabledTitle": "Notificaciones desactivadas",
        "notificationsDisabledDesc": "Los incidentes de emergencia se pueden seguir registrando, pero puede que las notificaciones no lleguen a nadie.",
        "targetsReadyTitle": "Destinos de notificación seleccionados",
        "targetsReadyDesc": "Los grupos o dispositivos configurados recibirán las notificaciones de SOS / Coacción.",
        "targetsMissingTitle": "No hay destinos de SOS / Coacción seleccionados",
        "targetsMissingDesc": "Elige al menos un grupo o dispositivo de notificación para avisar a los contactos de confianza.",
        "testReadyTitle": "Prueba enviada recientemente",
        "testReadyDesc": "Hay una prueba de SOS / Coacción hecha desde el panel de configuración en el registro de auditoría.",
        "testMissingTitle": "No se ha encontrado ninguna prueba reciente",
        "testMissingDesc": "Envía un incidente de prueba después de configurar los destinos y el comportamiento de envío de los dispositivos.",
        "repeatReadyTitle": "Recordatorios repetidos activados",
        "repeatReadyDesc": "Los incidentes activos se repetirán hasta la condición de parada configurada.",
        "repeatOffTitle": "Recordatorios repetidos desactivados",
        "repeatOffDesc": "Las notificaciones de emergencia se envían una sola vez salvo que ocurra otra acción del incidente.",
        "clearProtectedTitle": "Cerrar requiere el PIN de administrador",
        "clearProtectedDesc": "Cerrar un incidente activo requiere la confirmación de un administrador.",
        "clearUnprotectedTitle": "Cerrar no requiere el PIN de administrador",
        "clearUnprotectedDesc": "Los incidentes se pueden cerrar desde este panel sin introducir un PIN de administrador.",
        "sourcesReadyTitle": "Orígenes de emergencia configurados",
        "sourcesReadyDesc": "Al menos un sensor o un origen de hardware dedicado puede crear incidentes.",
        "sourcesMissingTitle": "No hay orígenes de emergencia configurados",
        "sourcesMissingDesc": "No pasa nada si solo usas PIN de emergencia o gestos de la tarjeta.",
        "warningBadgeOne": "1 elemento",
        "warningBadgeMany": "{{count}} elementos",
        "warningBadgeMany_one": "{{count}} elemento",
        "summaryWarningOne": "1 elemento puede requerir revisión antes de confiar en esto."
      },
      "testing": {
        "title": "Pruebas y vista previa del envío",
        "summary": "Previsualiza a quién se avisará y envía incidentes de prueba deliberados.",
        "description": "Úsalo antes de confiar en SOS / Coacción. Las pruebas crean entradas de auditoría, pero se marcan como pruebas del panel de configuración.",
        "severity": "Gravedad",
        "targets": "Se avisará a",
        "repeat": "Política de repetición",
        "lastTest": "Última prueba",
        "noLastTest": "Aún no se ha enviado ningún incidente de prueba",
        "lastTestBadge": "Probado",
        "noTestBadge": "Sin probar",
        "noTargets": "No hay destinos seleccionados",
        "moreTargets": "+ {{count}} más",
        "moreTargets_one": "+ {{count}} más",
        "deliveryTitle": "Comportamiento de envío por dispositivo",
        "deliveryDesc": "SOS / Coacción usa el motor de notificaciones existente, incluidos los ajustes de sonido, vibración, idioma y forzado del volumen de cada dispositivo.",
        "confirm": "Esto envía notificaciones reales a todos los que reciben incidentes de SOS / Coacción y crea un incidente de prueba. Ciérralo cuando termines.",
        "send": "Enviar la prueba"
      },
      "escalation": {
        "summary": "El escalado de SOS / Coacción se configura en Notificaciones. Solo se ejecuta si un incidente sigue activo después del retardo de escalado.",
        "openSettings": "Abrir los ajustes de escalado"
      },
      "acknowledgement": {
        "title": "Comportamiento del reconocimiento",
        "description": "El reconocimiento confirma que se ha visto el incidente. Por sí solo no cierra la emergencia.",
        "stopReminders": "El reconocimiento detiene los recordatorios repetidos",
        "stopRemindersHelp": "Activado por defecto. El incidente sigue activo, pero los recordatorios dejan de enviarse tras el reconocimiento.",
        "stopEscalation": "El reconocimiento detiene el escalado",
        "stopEscalationHelp": "Desactivado por defecto. Deja el escalado activo salvo que en tu flujo el reconocimiento baste para detenerlo.",
        "sendConfirmation": "Enviar la confirmación del reconocimiento",
        "sendConfirmationHelp": "Envía una confirmación del resultado al dispositivo que reconoció el incidente cuando las confirmaciones interactivas están activadas.",
        "requirePin": "Exigir el PIN para reconocer",
        "requirePinHelp": "Si está activado, reconocer desde este panel requiere un PIN de administrador o el PIN de control de incidentes SOS activado."
      },
      "recipients": {
        "title": "A quién se avisa",
        "noOneElse": "No se avisaría a nadie más. Añade otro teléfono u otra persona.",
        "noOneElseHelp": "Aun así puedes guardar. Una casa con una sola persona puede confiar en las sirenas o en las automatizaciones.",
        "affected": "Afecta a: {{ways}}",
        "checking": "Comprobando a quién se avisaría...",
        "unavailable": "No se pudo comprobar a quién se avisaría.",
        "unavailableHelp": "Esto no confirma que se vaya a avisar a alguien.",
        "nobodyElse": "Nadie más",
        "viaEscalation": "{{name}} (más tarde, si no se cierra)",
        "noWays": "Todavía no hay ninguna forma de iniciar un SOS activada.",
        "phoneWay": "Botón SOS en {{name}}",
        "pill": "Comprobar a quién se avisa",
        "personNoPhone": "{{name}} no tiene ningún teléfono que pueda recibir alertas.",
        "personDisabled": "{{name}} está desactivado o ya no existe."
      },
      "guide": {
        "howItEnds": "Para terminar un incidente, introduce un PIN normal en un panel de pared o teclado, aunque la alarma ya indique Desarmada.",
        "open": "Configuración guiada",
        "stepOf": "Paso {{step}} de {{total}}: {{title}}",
        "stepStart": "Cómo empieza",
        "stepAction": "Qué hace",
        "stepWho": "A quién se avisa",
        "stepTest": "Prueba segura",
        "testHelp": "Esto envía un aviso de prueba a estos teléfonos. Sin sirena, sin alarma y sin incidente.",
        "testSend": "Enviar la prueba",
        "checkReceipts": "Comprobar los acuses de recibo",
        "sent": "Enviado",
        "received": "Recibido",
        "unknown": "Sin confirmar",
        "failed": "No recibido",
        "cooldown": "Espera unos segundos y vuelve a intentarlo.",
        "testFailed": "No se pudo enviar la prueba."
      }
    },
    "setupWizard": {
      "title": "Configuración guiada de la alarma",
      "description": "Configura usuarios, zonas, modos, destinos de notificación, teléfonos de RUBISE App, SOS, Dispositivos y cámaras, y un mapa de sensores, con las pestañas completas a un clic.",
      "loading": "Cargando el estado de la configuración...",
      "exit": "Cerrar",
      "back": "Atrás",
      "next": "Siguiente",
      "skip": "Omitir por ahora",
      "finish": "Terminar la revisión de la configuración",
      "notCompleted": "El asistente de configuración aún no se ha completado.",
      "lastCompleted": "Última vez completado: {{time}}",
      "stepProgress": "Paso {{current}} de {{total}}",
      "testResult": "{{status}} a las {{time}}",
      "overviewPrompt": {
        "title": "Termina la configuración guiada de la alarma",
        "description": "Un asistente breve revisa los usuarios, zonas, modos de armado, notificaciones, teléfonos de RUBISE App, SOS / Coacción, historial, Dispositivos y cámaras, y cómo se añaden los sensores.",
        "start": "Iniciar la configuración guiada",
        "dismiss": "Descartar"
      },
      "status": {
        "ready": "Lista",
        "warning": "Requiere revisión",
        "missing": "Falta",
        "optional": "Opcional",
        "skipped": "Omitida"
      },
      "overall": {
        "ready": {
          "title": "La configuración parece lista",
          "description": "Se han superado las comprobaciones obligatorias de la configuración de la alarma. Los elementos opcionales se pueden afinar más adelante."
        },
        "warning": {
          "title": "La configuración es utilizable, con elementos por revisar",
          "description": "No falta ningún elemento obligatorio, pero conviene probar o revisar una o más áreas antes de confiar en el sistema."
        },
        "missing": {
          "title": "La configuración aún necesita elementos obligatorios",
          "description": "Completa los elementos que faltan antes de confiar en RUBISE Home Alarm para tu protección."
        }
      },
      "steps": {
        "users": {
          "short": "Usuarios",
          "title": "Usuarios y PIN",
          "description": "Asegúrate de que al menos un administrador activado pueda gestionar y recuperar la alarma.",
          "helper": "Crea un usuario administrador con un PIN o una credencial admitida. Los PIN se escriben mediante las mismas API seguras de usuarios que usa la pestaña Usuarios."
        },
        "zones": {
          "short": "Zonas",
          "title": "Zonas de alarma",
          "description": "Crea las áreas normales de alarma a las que pertenecen los sensores.",
          "helper": "Usa las zonas para la cobertura real de la alarma. Las áreas solo de alerta y solo de SOS quedan separadas del disparo normal de la alarma."
        },
        "sensors": {
          "short": "Sensores",
          "title": "Sensores",
          "description": "Revisa los sensores gestionados y asigna los sensores activados a zonas de alarma normales.",
          "helper": "Los sensores se configuran en la pestaña completa Sensores para que el emparejamiento, las vinculaciones y las colas de revisión sigan visibles."
        },
        "modes": {
          "short": "Modos",
          "title": "Modos de armado",
          "description": "Confirma que Armar (en casa) o Armar (ausente) protege al menos una zona normal.",
          "helper": "Revisa qué zonas participan en cada modo de armado. El asistente solo comprueba la disponibilidad; no arma la alarma."
        },
        "notifications": {
          "short": "Destinos",
          "title": "Destinos de notificación",
          "description": "Configura al menos un dispositivo o grupo de notificación activado (servicios notify de Home Assistant, HTML5 u otros destinos).",
          "helper": "Usa este paso para servicios notify genéricos y grupos. Los teléfonos de RUBISE App se configuran en el paso siguiente, en Dispositivos."
        },
        "notification_test": {
          "short": "Probar aviso",
          "title": "Prueba de envío de notificaciones",
          "description": "Envía una notificación de prueba segura para confirmar que el envío funciona.",
          "helper": "Esto solo envía un mensaje de prueba. No dispara la alarma, SOS / Coacción, las alertas de sensores ni las recetas."
        },
        "history_card": {
          "short": "Historial/tarjeta",
          "title": "Historial y Tarjeta de alarma inteligente",
          "description": "Confirma que tienes una superficie de control clara para el día a día y una forma de revisar el historial.",
          "helper": "El Resumen es un panel de estado. La Tarjeta de alarma inteligente es la superficie de control y el Historial es el registro detallado de eventos."
        },
        "review": {
          "short": "Revisión",
          "title": "Revisión de disponibilidad",
          "description": "Revisa el resumen de la configuración y termina el asistente.",
          "helper": "Al completar el asistente se guarda una instantánea de disponibilidad para la interfaz. No cambia el estado ni el comportamiento de la alarma."
        },
        "welcome": {
          "short": "Inicio",
          "title": "Bienvenida",
          "description": "Empieza por lo esencial y deja la configuración avanzada a un clic.",
          "helper": "Usa este asistente para la primera configuración. Abre las pestañas completas siempre que necesites un ajuste detallado."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Coacción",
          "description": "Revisa los PIN de emergencia, la coacción silenciosa, el comportamiento de pánico y los destinos de notificación.",
          "helper": "SOS / Coacción es opcional, pero conviene decidir con cuidado el comportamiento de emergencia antes de que alguien dependa de él."
        },
        "mobile": {
          "short": "Teléfonos",
          "title": "RUBISE App / teléfonos móviles",
          "description": "Registra los teléfonos Companion para que sean destinos de notificación y más adelante puedan desbloquear acciones seguras del teléfono.",
          "helper": "Los teléfonos se registran en Dispositivos → Dispositivos de notificación. Este paso no configura App Check en la nube."
        },
        "devices": {
          "short": "Dispositivos",
          "title": "Dispositivos y cámaras",
          "description": "Usa el centro Dispositivos para teléfonos, cámaras, acciones de alarma, orígenes de eventos y herramientas de ciclo de vida.",
          "helper": "Las cámaras registradas aquí crean sensores de cámara gestionados que luego asignas en Sensores o Zonas."
        },
        "sensors_guide": {
          "short": "Mapa de sensores",
          "title": "Cómo entran los sensores en RUBISE",
          "description": "Los sensores viven en la pestaña Sensores. RF Bridge, el gestor MQTT, el gestor de ESPHome y Cámaras alimentan ese registro de formas distintas.",
          "helper": "Este paso explica el mapa. No empareja hardware ni edita registros de sensores."
        }
      },
      "actions": {
        "openUsers": "Abrir Usuarios",
        "openZones": "Abrir Zonas",
        "openSensors": "Abrir Sensores",
        "openRfBridge": "Abrir RF Bridge",
        "openModes": "Abrir Modos",
        "openNotifications": "Abrir Notificaciones",
        "sendTestNotification": "Enviar una notificación de prueba",
        "openRecipes": "Abrir Recetas",
        "openAlarmCard": "Abrir la tarjeta de alarma",
        "openHistory": "Abrir el historial",
        "openOverview": "Abrir el Resumen",
        "openDevices": "Abrir Dispositivos",
        "saveUser": "Guardar usuario",
        "updateUser": "Actualizar usuario",
        "saveZone": "Guardar zona",
        "saveMode": "Guardar modo",
        "saveNotifyTarget": "Guardar destino",
        "saveNotificationGroup": "Guardar grupo",
        "saveHistoryCard": "Guardar los ajustes de historial y tarjeta",
        "openSos": "Abrir SOS / Coacción",
        "saveSos": "Guardar lo básico de SOS / Coacción",
        "openTab": "Abrir la pestaña",
        "markReviewed": "Marcar como revisado",
        "openMqttManager": "Abrir el gestor MQTT",
        "openEsphomeManager": "Abrir el gestor de ESPHome",
        "openMobileDevices": "Abrir Dispositivos (teléfonos)",
        "openCameras": "Abrir Cámaras",
        "openAlarmActions": "Abrir Acciones de alarma"
      },
      "fields": {
        "testTarget": "Destino de la prueba",
        "severity": "Gravedad de la prueba",
        "userToEdit": "Usuario que editar",
        "createNewUser": "Crear usuario nuevo",
        "userName": "Nombre del usuario",
        "role": "Rol",
        "userEnabled": "Usuario activado",
        "pin": "PIN",
        "confirmPin": "Confirmar el PIN",
        "adminPin": "PIN de administrador",
        "zoneToEdit": "Zona que editar",
        "createNewZone": "Crear zona nueva",
        "zoneName": "Nombre de la zona",
        "zoneSensors": "Sensores de esta zona",
        "sensorToEdit": "Sensor que editar",
        "createNewSensor": "Crear sensor nuevo",
        "sensorSource": "Origen del sensor",
        "sensorId": "ID del sensor",
        "sensorIdHelper": "Usa un ID estable en minúsculas, como entry_door.",
        "sensorName": "Nombre del sensor",
        "sensorType": "Tipo de sensor",
        "zone": "Zona",
        "noZone": "Aún sin zona",
        "recommendedHaSensor": "Sensor de Home Assistant recomendado",
        "chooseHaSensor": "Elige un sensor de Home Assistant",
        "entityId": "ID de la entidad",
        "mqttTopic": "Topic MQTT",
        "mqttTopicHelper": "Usa el topic propio de cada sensor que publica su estado.",
        "sensorEnabled": "Sensor activado",
        "armMode": "Modo de armado",
        "modeLabel": "Nombre del modo",
        "triggerType": "Tipo de disparo",
        "exitDelay": "Retardo de salida",
        "entryDelay": "Retardo de entrada",
        "modeEnabled": "Modo activado",
        "activeZones": "Zonas activas",
        "notificationsEnabled": "Notificaciones activadas",
        "notifyService": "Servicio notify",
        "notifyServiceHelper": "Ejemplo: notify.mobile_app_pixel_9",
        "notifyName": "Nombre del destino",
        "notificationLanguage": "Idioma de las notificaciones",
        "targetEnabled": "Destino activado",
        "groupName": "Nombre del grupo",
        "actionType": "Tipo de acción",
        "actionName": "Nombre del destino de la acción",
        "actionEntityId": "ID de la entidad de la acción",
        "eventType": "Tipo de evento",
        "eventDataJson": "JSON de los datos del evento",
        "actionTarget": "Destino de la acción",
        "testAction": "Probar la acción",
        "historyPanel": "Activar el panel del historial",
        "cardResourceUrl": "URL del recurso de la Tarjeta de alarma inteligente",
        "sosEnabled": "Activar SOS / Coacción",
        "defaultDuressBehavior": "Comportamiento de coacción por defecto",
        "defaultSosBehavior": "Comportamiento de SOS por defecto"
      },
      "empty": {
        "noNotificationTargets": "No hay destinos de notificación activados",
        "noneYet": "Ninguno todavía",
        "noSensors": "Aún no hay sensores gestionados",
        "noZones": "Aún no hay zonas normales",
        "noActionTargets": "Aún no hay destinos de acción"
      },
      "errors": {
        "loadFailed": "No se pudo cargar el estado de la configuración guiada.",
        "saveFailed": "No se pudo guardar el progreso de la configuración guiada.",
        "testFailed": "No se pudo enviar la prueba de configuración.",
        "nameRequired": "El nombre es obligatorio.",
        "pinRequired": "El PIN es obligatorio.",
        "pinMismatch": "Los PIN no coinciden.",
        "adminPinRequired": "El PIN de administrador es obligatorio.",
        "userRequired": "Elige primero un usuario.",
        "zoneNameRequired": "El nombre de la zona es obligatorio.",
        "sensorIdRequired": "El ID del sensor es obligatorio.",
        "sensorIdFormat": "El ID del sensor puede usar letras, números, guiones bajos y guiones.",
        "sensorNameRequired": "El nombre del sensor es obligatorio.",
        "entityRequired": "El ID de la entidad es obligatorio.",
        "topicRequired": "El topic MQTT es obligatorio.",
        "notifyServiceRequired": "El servicio notify es obligatorio.",
        "groupNameRequired": "El nombre del grupo es obligatorio.",
        "eventTypeRequired": "El tipo de evento es obligatorio.",
        "jsonRequired": "Los datos del evento deben ser JSON válido. Usa {} si no hacen falta datos.",
        "actionTargetRequired": "Elige primero un destino de acción."
      },
      "metrics": {
        "users": "Usuarios",
        "admins": "Administradores",
        "admin_credentials": "Credenciales de administrador",
        "normal_zones": "Zonas normales",
        "managed": "Gestionados",
        "enabled": "Activados",
        "assigned_enabled": "Asignados activados",
        "unassigned_enabled": "Sin asignar activados",
        "rf_bridge_paired": "RF emparejados",
        "armed_home_sensors": "Sensores de Armar (en casa)",
        "armed_away_sensors": "Sensores de Armar (ausente)",
        "notifications_enabled": "Notificaciones activadas",
        "enabled_devices": "Dispositivos activados",
        "groups": "Grupos",
        "unavailable": "No disponibles",
        "ok": "Resultado",
        "target_type": "Tipo de destino",
        "target_id": "Destino",
        "sent_devices": "Dispositivos enviados",
        "tested_at": "Probado el",
        "alarm_reactions": "Reacciones de la alarma",
        "action_targets": "Destinos de acción",
        "last_test": "Última prueba",
        "history_enabled": "Historial activado",
        "smart_card_ready": "Tarjeta inteligente lista",
        "skipped": "Omitido",
        "execution": "Ejecución",
        "message": "Mensaje",
        "enabled_modes": "Modos activados",
        "armed_home_zones": "Zonas de Armar (en casa)",
        "armed_away_zones": "Zonas de Armar (ausente)",
        "sos_enabled": "SOS activado",
        "duress_pin_enabled": "PIN de coacción",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Teléfonos Companion",
        "pending_registrations": "Registros pendientes",
        "active_registrations": "Registros activos",
        "managed_cameras": "Cámaras gestionadas",
        "cameras": "Cámaras",
        "devices_reviewed": "Dispositivos revisados",
        "enabled_managed": "Sensores activados"
      },
      "readiness": {
        "ready": "La configuración actual supera esta comprobación.",
        "warning": "Esta área es utilizable, pero conviene revisarla o probarla.",
        "missing": "Esta área obligatoria aún necesita configuración antes de que confíes en la alarma.",
        "optional": "Este paso es opcional para configuraciones que solo notifican o que son manuales.",
        "skipped": "Has decidido omitir este paso por ahora."
      },
      "saved": "Guardado. La configuración guiada ha actualizado las comprobaciones de disponibilidad.",
      "welcome": {
        "title": "Configura RUBISE Home Alarm sin salir del asistente",
        "description": "Este asistente crea los usuarios, zonas, modos y destinos de notificación esenciales, el camino de los teléfonos de RUBISE App, la revisión de SOS / Coacción, los ajustes del historial, la orientación sobre Dispositivos y cámaras, y una guía de sensores que usa el resto del panel.",
        "principle": "El asistente escribe en la misma configuración que las pestañas normales. Solo guarda aparte el progreso de la configuración."
      },
      "lists": {
        "users": "Usuarios",
        "zones": "Zonas",
        "sensors": "Sensores",
        "notificationTargets": "Destinos de notificación",
        "actionTargets": "Destinos de acción",
        "credentials": "Metadatos para volver a vincular credenciales",
        "companionTargets": "Destinos Companion de RUBISE App",
        "cameras": "Cámaras gestionadas"
      },
      "direct": {
        "users": {
          "title": "Crear o editar un usuario",
          "enabledHelp": "Los usuarios desactivados se conservan, pero no pueden manejar la alarma.",
          "adminPinHelp": "Necesario cuando los ajustes protegidos existentes exigen la confirmación de un administrador.",
          "firstAdminHelp": "Todavía no existe ningún administrador de RUBISE, así que puedes crear el primero sin un PIN de administrador previo. Los perfiles de administrador pueden cambiar todos los ajustes y abrir la configuración desde la app. Para el uso diario, asigna un perfil de usuario."
        },
        "zones": {
          "title": "Crear o editar una zona de alarma normal",
          "templates": {
            "entrance": "Entrada",
            "garage": "Garaje",
            "interior": "Interior",
            "outdoor": "Exterior",
            "perimeter": "Perímetro"
          }
        },
        "sensors": {
          "title": "Crear o editar un sensor gestionado",
          "enabledHelp": "Los sensores desactivados se conservan, pero no participan en los modos de armado.",
          "rfHelp": "El emparejamiento RF se hace en la pestaña RF Bridge para no perder los detalles del emparejamiento durante la revisión."
        },
        "modes": {
          "title": "Configurar un modo de armado normal",
          "enabledHelp": "Los modos desactivados se conservan, pero no están disponibles como acciones de armado normales.",
          "advancedTitle": "Cobertura del modo",
          "advancedHelp": "Selecciona qué zonas protege este modo. Los retardos de entrada y de salida se indican en segundos."
        },
        "notifications": {
          "explanation": "Crea un destino o grupo de notificación activado para que los eventos de la alarma lleguen a las personas.",
          "enabledHelp": "Si desactivas las notificaciones, los destinos se conservan pero se detiene el envío normal.",
          "targetTitle": "Añadir un servicio notify o un destino genérico",
          "targetEnabledHelp": "Los destinos desactivados se conservan, pero no se usan para el envío.",
          "groupTitle": "Añadir un grupo de notificación",
          "groupsExisting": "Los grupos existentes aparecen en Notificaciones > Grupos.",
          "groupsEmpty": "Aún no hay grupos de notificación configurados."
        },
        "actions": {
          "title": "Añadir un destino de acción seguro",
          "entityHelp": "Usa una entidad controlable de Home Assistant, como light.hall, switch.siren, scene.night o script.alert."
        },
        "history": {
          "explanation": "Activa el historial y asegúrate de que el recurso de la Tarjeta de alarma inteligente esté disponible para los paneles de control.",
          "historyHelp": "El historial guarda el registro detallado de eventos que se usa para revisar y resolver problemas.",
          "cardHelp": "Usa la URL del recurso de la Tarjeta de alarma inteligente instalada, salvo que alojes la tarjeta en otro sitio."
        },
        "mobile": {
          "explanation": "RUBISE App se registra en Dispositivos → Dispositivos de notificación. Una vez vinculado, el teléfono pasa a ser un destino de notificación y más adelante puede desbloquear acciones seguras del teléfono tras las comprobaciones de disponibilidad de la configuración.",
          "statusTitle": "Estado del registro de teléfonos",
          "empty": "Aún no hay destinos de notificación Companion de RUBISE App vinculados.",
          "pendingHelp": "{{count}} registros pendientes esperan la configuración de un administrador en Dispositivos.",
          "pendingHelp_one": "{{count}} registro pendiente espera la configuración de un administrador en Dispositivos.",
          "helper": "Si hace falta, permite el registro de teléfonos personales en el usuario y completa el registro pendiente en Dispositivos → Dispositivos de notificación."
        },
        "devices": {
          "explanation": "Dispositivos es el centro de teléfonos, cámaras, acciones de alarma, orígenes de eventos y herramientas de ciclo de vida. El registro más pesado se hace en esa pestaña.",
          "hubTitle": "Centro de dispositivos",
          "hubBody": "Usa Dispositivos de notificación para los teléfonos de RUBISE App, Cámaras para los orígenes de detección, Acciones de alarma para sirenas, luces y scripts, y Orígenes de eventos para entradas personalizadas.",
          "camerasTitle": "Cámaras",
          "camerasBody": "Registra cámaras de Home Assistant u ONVIF, activa los canales de detección (por ejemplo, Persona) y luego asigna los sensores de cámara resultantes en Sensores o Zonas.",
          "camerasEmpty": "Aún no hay cámaras gestionadas."
        },
        "sensorsGuide": {
          "title": "Añade tus sensores",
          "description": "La alarma solo reacciona a los sensores que añades. Elige de dónde vienen los tuyos.",
          "pathsTitle": "De dónde vienen los sensores",
          "assignReminder": "Cuando existan los sensores, asígnalos a zonas y confirma que Armar (en casa) / Armar (ausente) cubre esas zonas.",
          "paths": {
            "sensors": {
              "title": "Pestaña Sensores",
              "body": "Añade sensores binarios de Home Assistant y otras entidades, revisa los candidatos no gestionados y edita los detalles de los sensores gestionados."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Empareja aquí los sensores RF. Los dispositivos emparejados aparecen como sensores RF gestionados en la pestaña Sensores."
            },
            "mqtt_manager": {
              "title": "Gestor MQTT",
              "body": "Activa las vinculaciones y el descubrimiento de MQTT. Los topics vinculados pasan a ser sensores MQTT gestionados."
            },
            "esphome_manager": {
              "title": "Gestor de ESPHome",
              "body": "Crea y gestiona teclados, paneles y lectores de credenciales. Esta vía es más de hardware y control que de sensores de puertas y ventanas."
            },
            "cameras": {
              "title": "Dispositivos → Cámaras",
              "body": "Los canales de detección de las cámaras crean sensores de cámara gestionados que pueden disparar la alarma o avisar cuando se asignan."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Sensor manual o personalizado",
        "mqtt": "Topic de estado MQTT",
        "ha_entity": "Sensor binario de Home Assistant"
      },
      "actionTypes": {
        "light": "Luz",
        "switch": "Interruptor",
        "siren": "Sirena",
        "scene": "Escena",
        "script": "Script",
        "helper": "Ayudante",
        "custom_event": "Evento personalizado"
      },
      "testActions": {
        "turnOn": "Encender",
        "turnOff": "Apagar",
        "toggle": "Alternar"
      },
      "sos": {
        "explanation": "SOS / Coacción gestiona señales solo de emergencia. La coacción es para situaciones encubiertas de desarme forzado; SOS es para pánico explícito o flujos de petición inmediata de ayuda.",
        "enabledHelp": "Permite que los PIN de emergencia, los orígenes configurados, los gestos de la tarjeta y los paneles de hardware creen incidentes de SOS / Coacción.",
        "duressPinHelp": "PIN de coacción por defecto: {{pin}}. Úsalo cuando alguien te obligue a desarmar; se puede avisar en silencio a los contactos de confianza.",
        "sosPinHelp": "PIN SOS por defecto: {{pin}}. Úsalo para una activación de emergencia explícita, pánico sonoro, registro solo de incidente o disparo de la alarma, según el comportamiento.",
        "defaultPinWarning": "Los PIN de emergencia por defecto son fáciles de adivinar. Cambia los dos PIN antes de confiar en el modo SOS / Coacción, o permite expresamente los valores por defecto para hacer pruebas.",
        "adminPinHelp": "Necesario porque los ajustes de SOS / Coacción son sensibles para la seguridad.",
        "behaviorGuide": "Guía de comportamientos",
        "targetsConfigured": "SOS / Coacción tiene seleccionados {{groups}} grupos de notificación y {{devices}} dispositivos directos.",
        "inheritsNotificationTargets": "Aún no hay destinos propios de SOS / Coacción seleccionados. Puede seguir usando los ajustes de envío de notificaciones existentes; hay {{count}} destinos de notificación activados disponibles.",
        "inheritsNotificationTargets_one": "Aún no hay destinos propios de SOS / Coacción seleccionados. Puede seguir usando los ajustes de envío de notificaciones existentes; hay {{count}} destino de notificación activado disponible.",
        "noNotificationTargets": "Todavía no hay destinos de notificación activados. Añade un destino de notificación antes de confiar en las alertas de SOS / Coacción."
      },
      "review": {
        "coreTitle": "Resumen de la configuración básica",
        "optionalTitle": "Áreas avanzadas opcionales",
        "optionalDescription": "Estas pestañas son útiles, pero no hacen falta para terminar la primera configuración. Ábrelas cuando tu instalación necesite un ajuste más fino.",
        "tabGuideTitle": "Qué hace cada pestaña",
        "tabGuideDescription": "Usa este mapa rápido cuando necesites saber dónde va un ajuste.",
        "status": {
          "configured": "Configurado",
          "reviewed": "Revisado",
          "notReviewed": "Sin revisar",
          "available": "Disponible",
          "disabled": "Desactivado"
        },
        "optionalDetails": {
          "configured": "Hay configuración en esta área.",
          "notConfigured": "Aún no se ha encontrado configuración; revísala solo si necesitas esta función.",
          "available": "Disponible para configurar más adelante.",
          "disabled": "La función está desactivada o no disponible."
        },
        "tabs": {
          "overview": {
            "title": "Resumen",
            "description": "Panel de estado, resumen de disponibilidad, elementos que requieren atención, actividad reciente y accesos directos."
          },
          "users": {
            "title": "Usuarios",
            "description": "Personas, PIN de administrador, credenciales, bloqueo por PIN y acceso de las cuentas."
          },
          "modes": {
            "title": "Modos",
            "description": "Armar (en casa), Armar (ausente), Noche, Vacaciones, retardos y participación de las zonas."
          },
          "zones": {
            "title": "Zonas",
            "description": "Áreas de alarma con nombre, como entrada, perímetro, interior, garaje o exterior."
          },
          "sensors": {
            "title": "Sensores",
            "description": "Registro de sensores de alarma gestionados. Aquí se pueden añadir entidades de HA; RF, MQTT, ESPHome y Cámaras alimentan esta lista."
          },
          "sensor_alerts": {
            "title": "Alertas de sensores",
            "description": "Reglas solo de alerta que notifican sin cambiar el estado principal de la alarma."
          },
          "sos": {
            "title": "SOS / Coacción",
            "description": "Coacción silenciosa, comportamiento de pánico, PIN de emergencia, orígenes, incidentes y pruebas."
          },
          "notifications": {
            "title": "Notificaciones",
            "description": "Dispositivos de notificación, grupos, reglas, escalado, recordatorios y plantillas de mensajes."
          },
          "recipes": {
            "title": "Recetas",
            "description": "Reacciones de la alarma, acciones programadas, programaciones de vacaciones y accesos directos al planificador de la alarma."
          },
          "devices": {
            "title": "Dispositivos",
            "description": "Dispositivos de notificación (teléfonos de RUBISE App), Cámaras, Sensores de alarma, Acciones de alarma, Orígenes de eventos y herramientas de ciclo de vida."
          },
          "mqtt_manager": {
            "title": "Gestor MQTT",
            "description": "Publicación MQTT opcional, comandos, descubrimiento y sensores controlados por MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Emparejamiento RF integrado, reconocimiento de sensores, colas de revisión, diagnóstico e importación/exportación."
          },
          "esphome_manager": {
            "title": "Gestor de ESPHome",
            "description": "Paneles de alarma ESPHome generados, intenciones del teclado, paneles y estado de los dispositivos."
          },
          "alarm_card": {
            "title": "Tarjeta de alarma",
            "description": "Configuración de la Tarjeta de alarma inteligente, recursos, comportamiento en el panel de control y opciones visuales de la tarjeta."
          },
          "system": {
            "title": "Sistema",
            "description": "Configuración global, copia de seguridad y restauración, registro de auditoría, configuración guiada y herramientas de mantenimiento."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Activado",
        "disabled": "Desactivado",
        "passwordSet": "PIN de administrador o contraseña de configuración",
        "adminPinOnly": "Solo PIN de administrador"
      },
      "dialog": {
        "title": "Autorizar el cambio de configuración",
        "description": "El bloqueo de configuración está activado. Introduce un PIN de administrador o la contraseña del bloqueo de configuración para aplicar este único cambio.",
        "placeholder": "PIN de administrador o contraseña del bloqueo de configuración",
        "authorize": "Autorizar cambio",
        "invalidSecret": "No se aceptó ese PIN de administrador o contraseña del bloqueo de configuración.",
        "lockedOut": "Los cambios de configuración están bloqueados durante {{seconds}} segundos tras los intentos fallidos."
      },
      "system": {
        "title": "Bloqueo de configuración",
        "heading": "Exigir autorización para cada cambio de configuración",
        "description": "Si está activado, el panel sigue visible, pero cada guardado, eliminación, aprobación de emparejamiento, importación, restablecimiento o cambio de configuración inicial requiere un PIN de administrador o la contraseña del bloqueo de configuración. Esto no desbloquea una sesión.",
        "passwordStatus": "Método de autorización",
        "lastAuthorized": "Último cambio autorizado",
        "lockoutUntil": "Los cambios de configuración están bloqueados hasta las {{time}} tras intentos de autorización fallidos.",
        "noAuthorizer": "Crea un PIN de administrador activado o define una contraseña del bloqueo de configuración antes de activarlo.",
        "enable": "Activar el bloqueo de configuración",
        "disable": "Desactivar el bloqueo de configuración",
        "setPassword": "Definir contraseña de configuración",
        "changePassword": "Cambiar contraseña de configuración",
        "adminPin": "PIN de administrador",
        "password": "Contraseña de configuración",
        "confirmPassword": "Confirmar contraseña",
        "editor": {
          "enable": "Introduce un PIN de administrador. También puedes definir una contraseña del bloqueo de configuración para futuros cambios.",
          "disable": "Introduce un PIN de administrador para desactivar el bloqueo de configuración. La contraseña de configuración opcional por sí sola no puede desactivarlo.",
          "change_password": "Introduce un PIN de administrador y luego define una nueva contraseña del bloqueo de configuración. Deja la contraseña en blanco para usar solo el PIN de administrador."
        },
        "errors": {
          "adminPinRequired": "Introduce un PIN de administrador.",
          "passwordMismatch": "La confirmación de la contraseña no coincide."
        }
      },
      "lockNow": "Bloquear ahora",
      "applyMine": "Aplicar el mío",
      "useCurrent": "Usar el actual",
      "editHistory": "Cambios recientes",
      "editingUntil": "Edición desbloqueada hasta las {{time}}",
      "runtimeDegraded": "Guardado; falló la aplicación en tiempo de ejecución.",
      "auditPending": "Cambio confirmado; el registro de la actividad está pendiente de recuperación. No repitas la operación.",
      "setupCodeUnavailable": "El restablecimiento ya está confirmado. Su código de configuración no se puede volver a mostrar; inicia un nuevo restablecimiento si hace falta.",
      "saving": "Guardando..."
    },
    "backup": {
      "title": "Copia de seguridad",
      "heading": "Asistente de copia de seguridad y restauración",
      "description": "Exporta una copia de seguridad segura de RUBISE Home Alarm, valida una copia importada, compárala con este sistema y restaura secciones elegidas de forma deliberada.",
      "safety": {
        "title": "Seguridad",
        "summary": "Los secretos se excluyen por defecto. La restauración requiere la autorización del bloqueo de configuración cuando este está activado.",
        "blocked": "Bloqueado: {{blockers}}.",
        "ready": "Listo: los flujos de alarma y de seguridad están en reposo."
      },
      "actions": {
        "createBackup": "Crear copia de seguridad",
        "importBackup": "Importar / comparar copia de seguridad",
        "download": "Descargar copia de seguridad",
        "validate": "Validar copia de seguridad",
        "compare": "Comparar con la configuración actual",
        "previewRestore": "Previsualizar restauración",
        "applyRestore": "Aplicar restauración"
      },
      "export": {
        "scope": "Alcance",
        "customSectionsHelp": "Elige exactamente qué secciones de la configuración incluir.",
        "name": "Nombre",
        "note": "Nota opcional",
        "namePlaceholder": "Antes de un cambio importante de configuración",
        "notePlaceholder": "Describe por qué se creó esta copia de seguridad"
      },
      "exportScope": {
        "full": "Copia completa",
        "core": "Alarma básica",
        "rfBridge": "Solo RF Bridge",
        "notifications": "Notificaciones",
        "recipes": "Recetas",
        "sosDuress": "SOS / Coacción",
        "esphomeManager": "Gestor de ESPHome",
        "mqtt": "MQTT",
        "ui": "Interfaz del panel y de la tarjeta",
        "custom": "Secciones personalizadas",
        "auditLog": "Registro de auditoría de la configuración"
      },
      "exportScopeDescriptions": {
        "full": "Incluye todas las secciones de configuración admitidas, sin los secretos sensibles.",
        "core": "Usuarios, metadatos para volver a vincular credenciales, zonas, modos y sensores gestionados.",
        "rfBridge": "Sensores RF emparejados, metadatos de emparejamiento y ajustes de RF Bridge.",
        "notifications": "Dispositivos de notificación, grupos, reglas, alertas de sensores y plantillas de mensajes.",
        "recipes": "Reacciones de alarma, programaciones, destinos de acciones y disparadores de armado inteligente.",
        "sosDuress": "Ajustes y orígenes de SOS / Coacción.",
        "esphomeManager": "Configuración del gestor de ESPHome y del generador.",
        "mqtt": "Configuración del puente MQTT sin secretos.",
        "ui": "Ajustes de la Tarjeta de alarma, del panel de historial, del idioma, del reloj y de la interfaz de compatibilidad.",
        "custom": "Solo las secciones seleccionadas abajo.",
        "auditLog": "Entradas archivadas de la auditoría de configuración. No se incluye en las copias normales salvo que se seleccione."
      },
      "sections": {
        "users": "Usuarios",
        "zones": "Zonas",
        "modes": "Modos",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificaciones",
        "notificationTemplates": "Plantillas de notificación",
        "recipes": "Recetas",
        "smartArmTriggers": "Disparadores de armado inteligente",
        "sosDuress": "SOS / Coacción",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestor de ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Tarjeta de alarma",
        "history": "Historial",
        "system": "Sistema",
        "auditLog": "Registro de auditoría de la configuración",
        "deviceCapabilities": "Capacidades de los dispositivos",
        "mobileApp": "Metadatos de la aplicación móvil (hay que volver a inscribirla)",
        "credentials": "Metadatos para volver a vincular credenciales",
        "guidedTest": "Ejecutar prueba guiada de la alarma",
        "escalation": "Escalado",
        "resourceLifecycle": "Ciclo de vida de los recursos (elementos eliminados y restaurados)"
      },
      "options": {
        "includeHistory": "Incluir registros de actividad e historial",
        "includeSosIncidents": "Incluir los registros de incidentes de SOS de la interfaz",
        "includeRfEvidence": "Incluir las evidencias de RF Bridge y las revisiones de emparejamiento",
        "includeHashedCredentials": "Incluir credenciales de PIN de usuario con hash seguro",
        "hashedCredentialsWarning": "Incluye los PIN de usuario con hash solo cuando te muevas entre sistemas de confianza. Los PIN en claro, las contraseñas del bloqueo de configuración, los tokens y las credenciales sin procesar nunca se exportan.",
        "secretSafety": "Las copias de seguridad portátiles excluyen los hashes de PIN, los secretos del bloqueo de configuración, los hashes de credenciales, los tokens, el estado en ejecución, los incidentes y los datos de ubicación. Los metadatos de credenciales se restauran desactivados y hay que volver a vincularlos.",
        "includeAuditLog": "Incluir el registro de auditoría de la configuración",
        "includeRfDetail": "Añade las revisiones de emparejamiento y las ráfagas de RF conservadas.",
        "includeAuditDetail": "Añade la sección censurada de auditoría de la configuración de administrador.",
        "includeSosDetail": "Añade los registros de incidentes conservados tras el filtrado de secretos portátiles.",
        "includeHistoryDetail": "Añade la actividad conservada, los incidentes de alarma, el envío de notificaciones y el historial de salidas sin coordenadas."
      },
      "import": {
        "file": "Archivo de copia de seguridad portátil",
        "fileHelp": "Elige un archivo .rubisebackup de RUBISE. Su manifiesto, sus secciones, sus sumas de comprobación y sus límites de seguridad se validan antes de la comparación.",
        "pasteJson": "Pegar JSON",
        "placeholder": "Pega aquí el JSON de la copia de seguridad..."
      },
      "summary": {
        "valid": "El archivo de copia de seguridad es válido",
        "invalid": "El archivo de copia de seguridad requiere atención",
        "created": "Creada: {{time}}",
        "warnings": "Advertencias",
        "errors": "Errores",
        "counts": {
          "users": "Usuarios",
          "zones": "Zonas",
          "managedSensors": "Sensores gestionados",
          "rfBridgeSensors": "Sensores de RF Bridge",
          "notificationDevices": "Dispositivos de notificación",
          "notificationRules": "Reglas de notificación",
          "notificationTemplates": "Plantillas de notificación",
          "recipes": "Recetas",
          "sosSources": "Orígenes de SOS",
          "esphomeDevices": "Dispositivos ESPHome",
          "auditEntries": "Entradas de auditoría",
          "registeredActionTargets": "Destinos de acciones registrados"
        }
      },
      "compare": {
        "ready": "Vista previa de la restauración lista",
        "blocked": "La vista previa de la restauración encontró conflictos bloqueantes",
        "description": "Revisa las secciones modificadas antes de aplicar una restauración.",
        "diff": "{{added}} añadidos · {{changed}} modificados · {{removed}} eliminados",
        "status": {
          "missing": "Ausente",
          "unchanged": "Sin cambios",
          "changed": "Modificada",
          "added": "Añadida"
        },
        "revisionBound": "Este plan de restauración está vinculado a la configuración actual y caduca a los 15 minutos."
      },
      "restore": {
        "title": "Restaurar copia de seguridad",
        "description": "Elige las secciones, previsualiza los cambios y escribe RESTORE antes de aplicar. La restauración solo actualiza la configuración tras esta confirmación explícita.",
        "sectionsHelp": "Selecciona las secciones que restaurar. Deja sin marcar las secciones de riesgo si solo necesitas una parte de la copia de seguridad.",
        "confirmationRequired": "Escribe RESTORE antes de aplicar esta copia de seguridad.",
        "mode": {
          "label": "Modo de restauración",
          "selective": "Sustitución selectiva",
          "mergeSafe": "Fusión segura",
          "fullReplace": "Sustitución completa"
        },
        "modeDescriptions": {
          "selective": "Sustituye solo las secciones seleccionadas de la copia de seguridad.",
          "mergeSafe": "Añade los elementos compatibles que faltan y bloquea los conflictos conocidos.",
          "fullReplace": "Sustituye las secciones seleccionadas exactamente como están guardadas en la copia de seguridad."
        },
        "confirm": {
          "label": "Confirmación",
          "placeholder": "Escribe RESTORE",
          "description": "Esto evita restauraciones accidentales. El asistente de copias de seguridad no cambia directamente el comportamiento de la alarma activa."
        }
      },
      "results": {
        "exportReady": "La descarga de la copia de seguridad está lista.",
        "fileLoaded": "Se cargó {{name}}.",
        "restoreComplete": "Restauración completada para {{count}} secciones.",
        "restoreComplete_one": "Restauración completada para {{count}} sección.",
        "restoreCleanupWarning": "Restauración completada. Algunas tareas posteriores de almacenamiento requieren atención."
      },
      "errors": {
        "requestFailed": "Falló la solicitud de copia de seguridad.",
        "exportMissingBackup": "La respuesta de exportación no incluía ninguna copia de seguridad.",
        "fileReadFailed": "No se pudo leer el archivo de copia de seguridad seleccionado.",
        "backupJsonRequired": "Elige o pega un archivo JSON de copia de seguridad.",
        "invalidJson": "El JSON de la copia de seguridad no es válido.",
        "noRestoreSections": "Selecciona al menos una sección que restaurar.",
        "archiveRequired": "Elige primero un archivo .rubisebackup.",
        "archiveTooLarge": "La copia de seguridad seleccionada supera el límite de 10 MB.",
        "previewRequired": "Vuelve a previsualizar la restauración antes de aplicarla."
      },
      "recovery": {
        "create": "Crear instantánea local",
        "title": "Instantáneas de recuperación locales",
        "restore": "Restaurar la instantánea seleccionada",
        "created": "Instantánea de recuperación local creada.",
        "restored": "Instantánea de recuperación local restaurada.",
        "empty": "No hay instantáneas de recuperación locales disponibles.",
        "createConfirmation": "Escribe CREATE para crear una instantánea de recuperación local.",
        "restoreConfirmation": "Selecciona una instantánea y escribe RESTORE para recuperarla.",
        "confirmation": "Escribe CREATE para una instantánea nueva, o RESTORE para la instantánea seleccionada",
        "description": "Instantáneas privadas y exactas de esta misma instalación. Nunca salen de Home Assistant y no se pueden descargar."
      }
    },
    "auditLog": {
      "title": "Registro de auditoría de la configuración",
      "heading": "Seguimiento de los cambios de configuración",
      "description": "Revisa quién cambió los ajustes de RUBISE Home Alarm, cuándo ocurrió y qué campos cambiaron. Los secretos siempre se censuran.",
      "open": "Abrir registro",
      "close": "Cerrar registro",
      "empty": "Ninguna entrada de auditoría de la configuración coincide con los filtros actuales.",
      "loaded": "Se cargaron {{count}} entradas de auditoría.",
      "loaded_one": "Se cargó {{count}} entrada de auditoría.",
      "exported": "La exportación del registro de auditoría está lista.",
      "confirmPurge": "¿Purgar las entradas de auditoría anteriores al periodo de conservación seleccionado? Esta acción crea una nueva entrada de auditoría.",
      "purged": "Se purgaron {{count}} entradas de auditoría.",
      "purged_one": "Se purgó {{count}} entrada de auditoría.",
      "filters": {
        "category": "Categoría",
        "actor": "Autor",
        "dateRange": "Intervalo de fechas",
        "search": "Buscar"
      },
      "actions": {
        "refresh": "Actualizar",
        "export": "Exportar",
        "exportJson": "Exportar JSON",
        "exportCsv": "Exportar CSV",
        "purge": "Purgar entradas antiguas",
        "viewDetails": "Ver detalles",
        "hideDetails": "Ocultar detalles"
      },
      "settings": {
        "title": "Ajustes de auditoría",
        "enabled": "Registro de auditoría activado",
        "retentionDays": "Periodo de conservación",
        "maxEntries": "Máximo de entradas",
        "saved": "Ajustes de auditoría guardados."
      },
      "retention": {
        "days": "{{days}} días",
        "forever": "Para siempre"
      },
      "categories": {
        "users": "Usuarios",
        "modes": "Modos",
        "zones": "Zonas",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificaciones",
        "notificationTemplates": "Plantillas de notificación",
        "recipes": "Recetas",
        "smartArmTriggers": "Disparadores de armado inteligente",
        "sosDuress": "SOS / Coacción",
        "rfBridge": "RF Bridge",
        "esphome": "Gestor de ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Tarjeta de alarma",
        "system": "Sistema",
        "configLock": "Bloqueo de config.",
        "backupRestore": "Copias de seguridad",
        "guidedSetup": "Configuración guiada",
        "history": "Historial",
        "auditLog": "Registro de auditoría de la configuración",
        "deviceCapabilityRegistry": "Registro de capacidades de dispositivos",
        "guidedTest": "Ejecutar prueba guiada de la alarma"
      },
      "actor": {
        "system": "Sistema"
      },
      "details": {
        "action": "Acción",
        "method": "Método",
        "noFieldChanges": "No se registraron cambios a nivel de campo en esta entrada."
      },
      "sensitive": {
        "changed": "Modificado",
        "set": "Definido",
        "notSet": "Sin definir"
      },
      "summary": {
        "updated": "Configuración actualizada",
        "created": "Configuración creada",
        "deleted": "Configuración eliminada",
        "enabled": "Configuración activada",
        "disabled": "Configuración desactivada",
        "restored": "Configuración restaurada",
        "exported": "Configuración exportada"
      },
      "errors": {
        "loadFailed": "No se pudo cargar el registro de auditoría.",
        "exportFailed": "No se pudo exportar el registro de auditoría.",
        "purgeFailed": "No se pudo purgar el registro de auditoría.",
        "settingsFailed": "No se pudieron guardar los ajustes de auditoría."
      }
    },
    "deviceCapabilities": {
      "title": "Registro de capacidades de dispositivos",
      "description": "Revisa las entidades controlables de Home Assistant, registra destinos de acciones de confianza y prueba las acciones que usan las recetas de alarma.",
      "open": "Abrir el registro",
      "refresh": "Actualizar capacidades",
      "system": {
        "heading": "Revisar destinos de acciones",
        "summary": "{{registered}} registrados · {{available}} disponibles · {{untested}} sin probar · {{unavailable}} no disponibles"
      },
      "summary": {
        "availableEntities": "Entidades disponibles",
        "registeredTargets": "Destinos registrados",
        "untestedTargets": "Destinos sin probar",
        "unavailableTargets": "Destinos no disponibles"
      },
      "sections": {
        "registered": "Destinos de acciones registrados",
        "registeredDescription": "Destinos de confianza que RUBISE puede ofrecer en las Recetas, las programaciones y los editores de reacciones de alarma.",
        "available": "Entidades controlables disponibles",
        "availableDescription": "Entidades de Home Assistant con acciones seguras conocidas. Los dominios desconocidos se pueden usar igualmente mediante llamadas manuales a servicios.",
        "manual": "Alternativas manuales",
        "manualDescription": "Registra una entidad de Home Assistant a mano o sigue usando eventos personalizados y llamadas avanzadas a servicios."
      },
      "filters": {
        "search": "Buscar",
        "domain": "Dominio",
        "area": "Área",
        "availableOnly": "Solo disponibles",
        "registeredOnly": "Solo registrados"
      },
      "actions": {
        "registerTarget": "Registrar destino",
        "editTarget": "Editar destino",
        "deleteTarget": "Eliminar destino",
        "test": "Probar",
        "refresh": "Actualizar"
      },
      "fields": {
        "entity": "Entidad",
        "friendlyName": "Nombre descriptivo",
        "category": "Categoría",
        "preferredAction": "Acción preferida",
        "defaultParameters": "Parámetros por defecto",
        "notes": "Notas",
        "lastTested": "Última prueba"
      },
      "capabilities": {
        "turnOn": "Encender",
        "turnOff": "Apagar",
        "toggle": "Alternar",
        "activate": "Activar",
        "run": "Ejecutar",
        "lock": "Bloquear",
        "unlock": "Desbloquear",
        "openCover": "Abrir",
        "closeCover": "Cerrar",
        "stopCover": "Detener",
        "press": "Pulsar",
        "volumeSet": "Ajustar volumen",
        "manualService": "Llamada manual a un servicio"
      },
      "capabilityDescriptions": {
        "turn_on": "Enciende la entidad.",
        "turn_off": "Apaga la entidad.",
        "toggle": "Alterna el estado de la entidad.",
        "activate_scene": "Activa una escena.",
        "run_script": "Ejecuta un script.",
        "lock": "Bloquea una entidad de cerradura.",
        "unlock": "Desbloquea una entidad de cerradura.",
        "open_cover": "Abre una cobertura.",
        "close_cover": "Cierra una cobertura.",
        "stop_cover": "Detiene el movimiento de la cobertura.",
        "press_button": "Pulsa una entidad de botón.",
        "volume_set": "Ajusta el volumen del reproductor multimedia.",
        "manual_service": "Usa una llamada avanzada a un servicio de Home Assistant."
      },
      "parameters": {
        "brightness": "Brillo",
        "brightnessPct": "Brillo",
        "transition": "Transición",
        "duration": "Duración",
        "tone": "Tono",
        "volume": "Volumen"
      },
      "status": {
        "available": "Disponible",
        "unavailable": "No disponible",
        "unknown": "Desconocido"
      },
      "warnings": {
        "entityUnavailable": "Entidad no disponible",
        "entityMissing": "Entidad ausente",
        "unsupportedAction": "Acción no admitida",
        "unknownCapability": "Capacidad desconocida",
        "untestedTarget": "Destino sin probar",
        "securitySensitiveAction": "Acción sensible para la seguridad",
        "loudActionRequiresConfirmation": "Acción ruidosa",
        "manualServiceUsed": "Servicio manual"
      },
      "test": {
        "title": "Probar el destino de la acción",
        "warningSiren": "Esto puede activar una sirena o un dispositivo ruidoso. ¿Continuar?",
        "warningUnlock": "Desbloquear es sensible para la seguridad y no se recomienda en las automatizaciones de alarma.",
        "confirmRisky": "Esta acción puede ser ruidosa o sensible para la seguridad. ¿Continuar?",
        "testing": "Probando...",
        "success": "Prueba superada",
        "failed": "Prueba fallida"
      }
    },
    "escalation": {
      "title": "Escalado",
      "description": "Configura notificaciones adicionales por si una alarma o un incidente SOS sigue sin resolverse. Los destinos por defecto reciben el aviso de inmediato, como antes; los destinos de escalado solo se contactan pasado el retardo.",
      "enabled": "Activar el escalado",
      "delayValue": "Retardo de {{seconds}} s",
      "delay": {
        "label": "Escalar tras",
        "default": "Por defecto son 600 segundos (10 minutos). El mínimo es de 60 segundos."
      },
      "targets": "Destinos de escalado",
      "targetsHelp": "Elige grupos de notificación adicionales o dispositivos individuales a los que avisar solo durante el escalado.",
      "targetCount": "{{count}} destinos",
      "targetCount_one": "{{count}} destino",
      "groups": "Grupos de notificación",
      "devices": "Dispositivos individuales",
      "severity": "Gravedad",
      "fireEvent": "Lanzar un evento de Home Assistant",
      "eventName": "Nombre del evento",
      "eventHelp": "Las automatizaciones avanzadas pueden escuchar este evento de Home Assistant.",
      "stopWhenAcknowledged": "Parar al reconocer",
      "alarm": {
        "title": "Escalado de la alarma",
        "description": "Escala cuando la alarma sigue disparada pasado el retardo.",
        "flowHelp": "Los destinos normales de la alarma reciben el aviso de inmediato. Los destinos de escalado solo reciben el aviso si la alarma sigue activa pasado el retardo."
      },
      "sos": {
        "title": "Escalado de SOS / Coacción",
        "description": "Escala cuando un incidente SOS o de coacción sigue activo pasado el retardo.",
        "flowHelp": "Los destinos normales de SOS reciben el aviso de inmediato. Los destinos de escalado solo reciben el aviso si el incidente sigue activo pasado el retardo."
      },
      "repeat": {
        "enabled": "Repetir el escalado",
        "interval": "Repetir cada",
        "maxRepeats": "Máximo de repeticiones",
        "maxRepeatsHelp": "0 significa seguir repitiendo hasta que se resuelva la alarma o el incidente."
      },
      "warning": {
        "title": "Usa el escalado con cuidado",
        "body": "El escalado puede avisar a más personas o activar automatizaciones externas si una alarma o un incidente SOS sigue sin resolverse. Prueba el flujo y asegúrate de que los destinatarios entienden qué significa el mensaje.",
        "silentDuress": "Escalar una coacción silenciosa puede revelar el estado de emergencia a más destinatarios o automatizaciones. Escala solo a destinos de confianza.",
        "autoReset": "Estos modos restablecen la alarma antes de que termine el retraso, así que nunca se escala: {modes}. Usa un retraso más corto o desactiva «Restablecer al terminar la duración» en estos modos."
      },
      "test": {
        "alarmNotification": "Probar la notificación de escalado de la alarma",
        "sosNotification": "Probar la notificación de escalado de SOS",
        "event": "Lanzar un evento de escalado de prueba",
        "success": "Prueba de escalado enviada.",
        "failed": "Falló la prueba de escalado."
      },
      "history": {
        "alarmScheduled": "Escalado de la alarma programado",
        "alarmCancelled": "Escalado de la alarma cancelado",
        "alarmSent": "Escalado de la alarma enviado",
        "sosScheduled": "Escalado de SOS programado",
        "sosCancelled": "Escalado de SOS cancelado",
        "sosSent": "Escalado de SOS enviado"
      },
      "events": {
        "alarmEscalated": "Alarma escalada",
        "sosEscalated": "SOS escalado"
      },
      "errors": {
        "noTargets": "Elige destinos de escalado o activa el evento de Home Assistant.",
        "invalidDelay": "El retardo de escalado debe ser de al menos 60 segundos.",
        "targetMissing": "Uno o más destinos de escalado ya no existen."
      },
      "people": "Personas"
    },
    "settingsSave": {
      "saved": "Guardado",
      "unsaved": "{{count}} cambios sin guardar",
      "unsaved_one": "{{count}} cambio sin guardar",
      "saving": "Guardando...",
      "discard": "Descartar",
      "retry": "Reintentar",
      "failed": "Error al guardar",
      "failedWithReason": "Error al guardar: {{reason}}",
      "configLockRequired": "Hace falta desbloquear",
      "conflict": "Los ajustes se han cambiado en otro lugar. Actualiza y revísalos antes de guardar.",
      "partialFailure": "No se pudieron guardar algunos ajustes.",
      "reloaded": "Ajustes guardados y actualizados.",
      "noPendingChanges": "No hay cambios pendientes",
      "discardConfirm": "¿Descartar {{count}} cambios sin guardar?",
      "discardConfirm_one": "¿Descartar {{count}} cambio sin guardar?",
      "leaveConfirm": "Algunos cambios aún no están confirmados como guardados. ¿Salir de todos modos?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Actividad e historial",
        "description": "Comprime las ráfagas repetidas de PIR o de movimiento en una sola sesión de actividad legible en el Resumen, el Historial y la Tarjeta de alarma inteligente. El diagnóstico sin procesar del RF Bridge y la evaluación del disparo de la alarma no cambian.",
        "enabled": {
          "label": "Comprimir la actividad de movimiento repetida",
          "description": "Si está activado, los eventos de movimiento repetidos del mismo sensor se muestran como una sola sesión breve en lugar de muchas filas duplicadas."
        },
        "viewMode": {
          "label": "Vista de actividad por defecto",
          "description": "La vista agrupada mantiene legible el historial normal. La vista sin procesar sigue disponible mediante la API de actividad con view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sesiones agrupadas",
        "raw": "Eventos sin procesar"
      },
      "types": {
        "pir": "Movimiento PIR",
        "motion": "Movimiento",
        "door": "Puerta",
        "contact": "Contacto",
        "window": "Ventana",
        "generic": "Actividad genérica"
      },
      "typeHelp": {
        "pir": "Activado por defecto para las ráfagas habituales de PIR.",
        "motion": "Activado por defecto para eventos de tipo movimiento.",
        "door": "Desactivado por defecto para que el historial de apertura y cierre sea exacto.",
        "contact": "Desactivado por defecto para que las transiciones de contacto sean exactas.",
        "window": "Desactivado por defecto para que el historial de apertura y cierre de ventanas sea exacto.",
        "generic": "Desactivado por defecto para actividad desconocida o mixta."
      },
      "fields": {
        "gapSeconds": "Iniciar una sesión nueva tras",
        "gapSecondsHelp": "Si el mismo sensor vuelve a informar pasados estos segundos, se muestra como una fila de actividad nueva.",
        "maxSessionSeconds": "Sesión agrupada máxima",
        "maxSessionSecondsHelp": "El tiempo máximo que puede cubrir una sesión comprimida antes de que los eventos posteriores inicien una sesión nueva."
      },
      "sensor": {
        "title": "Agrupación de actividad",
        "description": "Sustituye la agrupación de actividad solo para este sensor. El disparo de la alarma sigue usando el primer evento de inmediato.",
        "modes": {
          "default": "Usar el valor del sistema",
          "enabled": "Agrupar siempre este sensor",
          "disabled": "No agrupar nunca este sensor"
        }
      },
      "card": {
        "repeatCount": "{{count}} eventos",
        "repeatCount_one": "{{count}} evento"
      },
      "history": {
        "session": "Sesión de actividad",
        "sessionSummary": "{{count}} eventos sin procesar en {{seconds}} s",
        "sessionSummary_one": "{{count}} evento sin procesar en {{seconds}} s",
        "started": "Inicio",
        "ended": "Fin"
      },
      "defaults": {
        "title": "Política de agrupación por defecto",
        "description": "Estos tiempos los usan todos los tipos de actividad configurados para usar la política por defecto."
      },
      "overrides": {
        "title": "Políticas por tipo de sensor",
        "description": "Elige qué tipos de actividad se agrupan. Abre una fila solo cuando ese tipo necesite tiempos personalizados.",
        "effectiveTiming": "{{gap}} s de intervalo · {{max}} s como máximo"
      },
      "status": {
        "enabled": "Activado",
        "disabled": "Desactivado",
        "default": "Usa el valor por defecto",
        "custom": "Tiempos personalizados"
      },
      "override": {
        "edit": "Editar",
        "close": "Cerrar",
        "done": "Hecho",
        "reset": "Restablecer el valor por defecto",
        "policy": "Política",
        "defaultDescription": "Este tipo usa el valor global por defecto: {{gap}} s antes de una sesión nueva y {{max}} s de duración máxima de la sesión.",
        "disabledDescription": "Este tipo de actividad se mantiene exacto y no se agrupa.",
        "modes": {
          "default": "Usar el valor por defecto",
          "custom": "Personalizado",
          "disabled": "Desactivado"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Activado",
        "off": "Desactivado",
        "action": "? Ayuda",
        "open": {
          "sos": "Abrir SOS / Coacción",
          "mqtt_manager": "Abrir el gestor MQTT",
          "zones": "Abrir Zonas",
          "system": "Abrir Sistema",
          "devices": "Abrir Dispositivos",
          "sensors": "Abrir Sensores",
          "alarm_card": "Abrir la tarjeta de alarma",
          "esphome_manager": "Abrir el gestor de ESPHome",
          "notifications": "Abrir Notificaciones",
          "modes": "Abrir Modos"
        },
        "close": "Cerrar la ayuda",
        "contents": "Contenido de la ayuda",
        "related": "Ajustes relacionados",
        "currentSnapshot": "Resumen de la configuración actual",
        "readOnly": "Esta guía es de solo lectura. Abrirla no envía ni retrasa ninguna edición de la configuración."
      },
      "users": {
        "snapshot": {
          "total": "Usuarios",
          "lockout": "Bloqueo de PIN",
          "enabled": "Usuarios activados",
          "temporary": "Programaciones de acceso temporal"
        },
        "title": "Ayuda de Usuarios",
        "sections": {
          "troubleshooting": {
            "title": "Solución de problemas",
            "bullet1": "PIN rechazado: confirma el PIN correcto del usuario, la ventana temporal y el estado actual del bloqueo.",
            "bullet3": "Falta la huella dactilar o la RFID: confirma que el dispositivo ESPHome gestionado y el servicio de registro están disponibles.",
            "body": "Cuando se deniega el acceso, comprueba por este orden la cuenta, la programación, el rol, la credencial, el lector y el estado del bloqueo.",
            "bullet5": "Acceso inesperado: desactiva primero al usuario y revisa después cada credencial y la actividad reciente antes de volver a activar nada.",
            "bullet2": "Llavero ignorado: confirma que el registro terminó, que el alias está activado y que el lector configurado recibió una lectura no retenida.",
            "bullet4": "Acción denegada tras la identificación: la credencial funcionó, pero el rol del usuario o la política de acciones permitidas no autorizó la acción solicitada."
          },
          "testing": {
            "title": "Prueba el acceso con seguridad",
            "bullet1": "Confirma que el usuario está activado y que el estado del acceso temporal es Activo o Ilimitado.",
            "bullet4": "Revoca la credencial de prueba tras validarla si no está destinada a un uso continuado.",
            "bullet2": "Arma un modo de prueba de bajo riesgo y comprueba que el usuario esperado puede desarmar cuando su rol lo permite.",
            "bullet3": "Prueba una credencial cada vez y revisa la actividad del usuario o los diagnósticos para ver la identidad resuelta.",
            "warning": "No pruebes el bloqueo, la coacción ni el comportamiento de SOS sin avisar a las demás personas que puedan recibir notificaciones de emergencia.",
            "body": "Prueba los usuarios y las credenciales nuevos con la alarma desarmada y con otro método de desarmado controlado por un administrador disponible."
          },
          "roles": {
            "title": "Roles y permisos",
            "bullet2": "Usuario: armar y desarmar mediante las vías de control de RUBISE aprobadas.",
            "body": "Los roles Administrador, Usuario e Invitado tienen a propósito distinta autoridad. Los perfiles de administrador pueden cambiar cualquier ajuste y abrir la configuración desde la app. Para el uso diario, asigna un perfil de Usuario.",
            "warning": "Elige el rol menos potente que siga permitiendo la rutina normal de la persona.",
            "bullet1": "Administrador: armar, desarmar, cambiar PIN y configurar los ajustes de tiempo protegidos.",
            "bullet3": "Invitado: solo armar. Un invitado no puede desarmar a menos que una futura política explícita cambie el rol o la implementación.",
            "example": "Ejemplo: un miembro del hogar que maneja la alarma con normalidad usa Usuario. Una visita de corta duración que solo debe asegurar la propiedad puede usar Invitado."
          },
          "examples": {
            "title": "Patrones de configuración habituales",
            "bullet3": "Visita corta: rol Invitado con una ventana de acceso temporal acotada.",
            "body": "Organiza el acceso en torno a las personas y las responsabilidades, no a los dispositivos.",
            "bullet1": "Residente principal: rol Usuario, PIN único y llavero personal o huella dactilar opcionales.",
            "bullet2": "Responsable del sistema: rol Administrador con un PIN robusto que se use solo para la configuración protegida.",
            "bullet4": "Llavero perdido: revoca o elimina ese alias y registra uno nuevo sin cambiar el PIN del usuario.",
            "example": "Cuando se pierde una credencial, quita solo esa credencial, salvo que deba terminar todo el acceso de la persona."
          },
          "temporary": {
            "title": "Acceso temporal y con caducidad",
            "bullet2": "Es obligatoria una hora de fin cuando el acceso temporal está activado.",
            "bullet3": "Las notificaciones opcionales de inicio, de aviso previo a la caducidad y de caducidad usan el enrutado normal de notificaciones.",
            "bullet1": "Las horas se guardan de forma segura y se muestran según la zona horaria de Home Assistant configurada y el formato de reloj de RUBISE.",
            "example": "Ejemplo: crea un Invitado cuyo acceso empiece antes de una visita prevista y caduque poco después. Prueba la credencial mientras la ventana esté activa.",
            "body": "El acceso temporal añade a un usuario una ventana con inicio y fin sin crear un motor de alarma aparte. Antes de la ventana, el acceso está programado; durante ella, las credenciales funcionan con normalidad; después, se deniega la autorización."
          },
          "overview": {
            "title": "Cómo funcionan los usuarios y la autorización",
            "bullet1": "Usa un usuario por persona para que la actividad y las decisiones de acceso sigan siendo comprensibles.",
            "bullet3": "Los cambios en los ajustes protegidos de los usuarios siguen la política actual del bloqueo de configuración.",
            "bullet2": "Usa nombres descriptivos, pero nunca pongas un PIN ni un valor de credencial sin procesar en un nombre o una etiqueta.",
            "body2": "Desactivar un usuario deniega todas las credenciales asociadas a él. Una credencial nunca concede más permisos que su propietario.",
            "body": "Un usuario de RUBISE representa a una persona o una identidad de acceso. El rol define qué acciones de alarma se permiten, mientras que cada PIN, llavero, credencial RFID o huella dactilar demuestra qué usuario solicita la acción."
          },
          "lockout": {
            "title": "Bloqueo de PIN e intentos fallidos",
            "bullet3": "El rechazo del lector de credenciales se mantiene separado del recuento de fallos de PIN.",
            "bullet1": "Una autenticación correcta por PIN restablece el estado acumulado de escalado del bloqueo.",
            "bullet2": "Los ajustes numéricos vacíos o no válidos se rechazan en lugar de sustituir en silencio los valores guardados.",
            "warning": "No desactives el bloqueo solo para facilitar las pruebas. Usa un usuario de prueba dedicado y confirma el PIN guardado.",
            "body": "El bloqueo de PIN frena los intentos repetidos con un PIN incorrecto. Al alcanzarse el umbral de fallos configurado, RUBISE bloquea la autenticación por PIN durante la duración inicial; los bloqueos posteriores se alargan según el multiplicador de escalado."
          },
          "credentials": {
            "title": "PIN, llaveros, RFID y huellas dactilares",
            "bullet2": "El registro de RFID y de huellas dactilares usa el panel de ESPHome gestionado seleccionado, cuando es compatible.",
            "warning": "Confirma el lector y el usuario que aparecen en el panel de registro antes de aceptar una credencial nueva.",
            "bullet1": "El registro de un llavero requiere el lector previsto y lecturas de verificación coincidentes antes de confirmar.",
            "bullet3": "Desactivar o revocar una credencial no desactiva automáticamente al usuario ni sus otras credenciales.",
            "bullet4": "Los lectores desconocidos, las credenciales desconocidas y las lecturas MQTT retenidas rechazadas no cuentan como intentos fallidos de PIN.",
            "example": "Ejemplo: un usuario puede tener un PIN para el teclado y un alias de llavero para un lector de pared. Ambos se resuelven con los mismos permisos y la misma identidad de actividad del usuario.",
            "body": "RUBISE verifica el PIN y nunca lo muestra después de guardarlo. Los llaveros y las credenciales de hardware se guardan como identidades protegidas o alias enmascarados, no como valores sin procesar."
          }
        },
        "intro": "Comprende los roles, los PIN, el acceso temporal y las credenciales que identifican a las personas ante RUBISE Home Alarm.",
        "safetyNote": "Las credenciales autorizan acciones de la alarma. Desactiva de inmediato una cuenta o credencial cuando el acceso deba terminar; no compartas los PIN de administrador."
      },
      "modes": {
        "title": "Ayuda de modos",
        "snapshot": {
          "zones": "Zonas con nombre",
          "enabled": "Modos habilitados",
          "sensors": "Sensores conocidos",
          "total": "Modos compatibles"
        },
        "sections": {
          "troubleshooting": {
            "title": "Solución de problemas",
            "bullet3": "Retardo incorrecto: revisa la sustitución de cada zona antes que el retardo de entrada general del modo.",
            "bullet5": "Zona nueva activa sin esperarlo: guarda un ajuste de zona explícito en cada modo afectado.",
            "body": "Cuando un modo se comporte de forma inesperada, compara las capas de sensor, zona, exclusión y tiempos.",
            "bullet4": "La alarma se restableció inesperadamente: comprueba si el restablecimiento automático del disparo está habilitado y su duración.",
            "bullet1": "Modo ausente: confirma que está habilitado; los modos desactivados ocultos también pueden quedar excluidos por los ajustes de la interfaz.",
            "bullet2": "El sensor no disparó: confirma que el sensor está habilitado, no es de solo alerta, no está excluido y está en una zona activa."
          },
          "testing": {
            "title": "Prueba un modo de forma segura",
            "bullet4": "Desarma durante un retardo de entrada y confirma que no sigue ningún evento Disparada.",
            "bullet1": "Confirma que el modo está habilitado y anota sus retardos de salida, de entrada y de cada zona.",
            "warning": "Avisa a los miembros del hogar y desactiva las acciones de sirena cuando necesites una prueba silenciosa.",
            "body": "Haz un recorrido controlado con las notificaciones y una credencial de desarme conocida a mano.",
            "bullet2": "Arma el modo y verifica que la cuenta atrás de Armando termina antes de que aparezca el estado protegido.",
            "bullet3": "Activa un sensor de cada zona activa y confirma el comportamiento esperado de Pendiente o Disparada.",
            "bullet5": "Revisa el Historial de alarma y el Historial de notificaciones para ver los eventos separados del ciclo de retardo de entrada y de disparo."
          },
          "overview": {
            "title": "Qué controla un modo de armado",
            "bullet1": "Los modos desactivados siguen configurados, pero no pueden iniciar una nueva transición de armado.",
            "bullet3": "Una alarma que ya está armada debe desarmarse antes de poder seleccionar otro modo.",
            "bullet2": "Un retardo de salida de cero arma de inmediato; un retardo positivo pasa primero al estado Armando.",
            "body2": "La clave técnica estable del modo no cambia al personalizar su etiqueta visible, de modo que las automatizaciones y las referencias guardadas siguen siendo compatibles.",
            "body": "Un modo de armado es una política de protección guardada. Controla si el modo está disponible, su etiqueta visible, qué zonas participan, qué sensores se excluyen y cómo se comportan los tiempos de salida, entrada y disparo."
          },
          "zones": {
            "title": "Zonas y exclusiones de sensores",
            "bullet4": "Excluir un sensor prevalece sobre su zona activa en ese modo.",
            "bullet3": "Desactivar una zona impide que sus sensores miembros disparen ese modo.",
            "bullet2": "Sin asignar es un grupo de política real para los sensores que no están en una zona con nombre.",
            "bullet1": "Una zona que todavía no está guardada en una configuración de modo antigua se trata como activa por defecto.",
            "warning": "Tras añadir, mover, renombrar o borrar zonas, abre todos los modos habilitados y verifica la pertenencia a zonas y los retardos.",
            "body": "Las zonas son grupos amplios de protección. Las exclusiones de sensores son excepciones concretas dentro de un modo. Usa las zonas para la estructura normal y las exclusiones solo para diferencias deliberadas entre sensores."
          },
          "examples": {
            "title": "Ejemplos de modos y casos límite",
            "bullet3": "Noche: movimiento seleccionado de la planta baja excluido, mientras los accesos exteriores siguen activos.",
            "bullet1": "En casa: entradas y perímetro activos, movimiento interior inactivo, puerta de entrada con retardo.",
            "bullet2": "Ausente: entradas, perímetro e interior activos, con tiempo de salida suficiente para marcharse con seguridad.",
            "body": "Trata cada modo como una lista de comprobación independiente, sin suponer que uno hereda de otro.",
            "bullet4": "Sensor abierto al armar: la validación normal del armado puede bloquearlo o notificar la situación según la política actual.",
            "example": "Un sensor movido a una zona nueva puede quedar activo en los modos donde esa zona aún no tiene ningún ajuste guardado. Revisa el modo en lugar de fiarte de la asignación de zona anterior."
          },
          "evaluation": {
            "title": "Cómo se evalúan los eventos de sensores",
            "bullet2": "Un sensor incluido en las exclusiones del modo se ignora en ese modo.",
            "bullet1": "El sensor gestionado debe estar habilitado y ser apto para disparar la alarma.",
            "bullet5": "Un evento duplicado o posterior no puede saltarse las reglas canónicas del estado de la alarma.",
            "bullet3": "La zona con nombre del sensor, o Sin asignar si no tiene ninguna, debe estar activa en el modo.",
            "bullet4": "Se aplica la sustitución de tiempo de la zona; si no, se usan el tipo de disparo del modo y su retardo de entrada.",
            "body": "RUBISE evalúa un evento de sensor gestionado en un orden fijo antes de iniciar un retardo de entrada o un disparo.",
            "example": "Ejemplo: un sensor de puerta habilitado en una zona Entrada activa, con un retardo personalizado de zona de 30 segundos, pasa a Pendiente durante 30 segundos, aunque el valor predeterminado del modo sea inmediato."
          },
          "settings": {
            "title": "Etiquetas, retardos y comportamiento del disparo",
            "bullet1": "El comportamiento de disparo inmediato no usa aviso de entrada para la zona afectada.",
            "bullet3": "Con el restablecimiento automático desactivado, Disparada permanece activa hasta que una persona autorizada desarme.",
            "bullet4": "El tiempo de cada zona puede usar el valor predeterminado del modo, forzar el comportamiento inmediato o definir un retardo personalizado.",
            "bullet2": "El comportamiento con retardo de entrada empieza en Pendiente y solo dispara si la alarma no se desarma a tiempo.",
            "warning": "Un retardo de entrada corto reduce el tiempo de respuesta. Un retardo largo deja más tiempo antes de que la alarma se dispare por completo.",
            "body": "El retardo de salida controla cuánto espera el armado. El retardo de entrada controla el periodo de aviso antes de que un evento protegido se convierta en disparo. La duración del disparo solo se aplica cuando el restablecimiento automático del disparo está habilitado."
          },
          "types": {
            "title": "En casa, Ausente, Noche, Vacaciones y Anulación personalizada",
            "bullet3": "Armar noche puede adaptarse a las zonas de dormitorios y al comportamiento de entrada durante la noche.",
            "warning": "Los nombres de los modos son solo orientativos. Revisa las zonas activas que se muestran en cada tarjeta de modo.",
            "bullet4": "Armar vacaciones puede usar una protección más estricta o de mayor duración para una propiedad vacía.",
            "bullet1": "Armar en casa suele proteger las entradas y los sensores perimetrales mientras las personas permanecen dentro.",
            "bullet5": "Armar con anulación personalizada es una política explícita adicional, no una excepción temporal automática.",
            "bullet2": "Armar ausente suele incluir los sensores de movimiento interiores además de las entradas y los sensores perimetrales.",
            "body": "RUBISE admite cinco modos estables: Armar en casa, Armar ausente, Armar noche, Armar vacaciones y Armar con anulación personalizada. Sus nombres describen el uso previsto, pero la protección real depende de la configuración de zonas y tiempos que hayas guardado."
          }
        },
        "intro": "Descubre cómo cada modo armado selecciona zonas, retardos y excepciones de sensores antes de que la alarma pueda dispararse.",
        "safetyNote": "Los cambios de modo afectan a los futuros armados y decisiones de disparo. Prueba los cambios con el sistema desarmado y verifica todas las entradas protegidas antes de fiarte de ellos."
      },
      "zones": {
        "title": "Ayuda de Zonas",
        "snapshot": {
          "named": "Zonas con nombre",
          "empty": "Zonas vacías",
          "assigned": "Sensores asignados",
          "unassigned": "Sensores sin asignar"
        },
        "sections": {
          "overview": {
            "title": "Qué hacen las zonas",
            "bullet2": "Una zona puede estar vacía mientras se planifican o sustituyen dispositivos.",
            "bullet3": "Las Alertas de sensores y las fuentes de solo alerta son independientes de la evaluación normal de disparo por zonas.",
            "body2": "Los nombres de zona son para las personas; RUBISE mantiene una clave interna estable de la zona cuando renombras una zona existente.",
            "bullet1": "Usa zonas que reflejen el comportamiento de protección, como Entrada, Perímetro, Interior, o una planta o un área.",
            "body": "Una zona agrupa sensores de alarma gestionados para que cada modo pueda habilitar el grupo y aplicar una única política de tiempos. Un sensor puede pertenecer a más de una zona con nombre."
          },
          "troubleshooting": {
            "title": "Solución de problemas",
            "bullet1": "Falta el sensor: confirma que existe y está habilitado en Sensores antes de asignarlo.",
            "bullet5": "Nombres que parecen duplicados: compara los ID de sensor gestionado en Sensores antes de cambiar la pertenencia.",
            "bullet3": "Una zona borrada sigue afectando al resumen de un modo: abre y guarda el modo para eliminar o sustituir las referencias de tiempo obsoletas.",
            "bullet4": "El sensor dispara cuando se creía sin protección: revisa la política de la zona de destino o de Sin asignar y las exclusiones del modo.",
            "bullet2": "El sensor aparece en varias políticas: revisa todas sus pertenencias a zonas normales y las zonas activas del modo actual.",
            "body": "Cuando un sensor aparezca con una política equivocada, empieza por su ID de sensor gestionado, revisa todas las zonas normales que lo contienen y comprueba después cuáles de esas zonas están activas en el modo."
          },
          "unassigned": {
            "title": "Sensores sin asignar",
            "bullet1": "Cada modo puede proteger o ignorar Sin asignar de forma independiente.",
            "bullet2": "Al borrar una zona con nombre, sus sensores sin otra zona pasan automáticamente a Sin asignar.",
            "bullet3": "Los sensores nuevos permanecen Sin asignar hasta que los colocas deliberadamente en una zona con nombre.",
            "warning": "No des por hecho que un sensor sin asignar se ignora. La política predeterminada del modo puede proteger Sin asignar.",
            "body": "Sin asignar es el grupo calculado de sensores gestionados que no pertenecen a ninguna zona con nombre. No es una zona guardada que se pueda renombrar o borrar."
          },
          "testing": {
            "title": "Prueba los cambios de zona de forma segura",
            "bullet1": "Despliega cada zona y confirma que contiene los sensores que esperas.",
            "bullet3": "Abre todos los modos habilitados y confirma las zonas activas y los retardos de cada zona.",
            "bullet2": "Revisa la lista Sin asignar por si hay sensores movidos por un borrado o una edición incompleta.",
            "bullet4": "Arma un modo de prueba controlado y activa un sensor representativo de cada zona modificada.",
            "bullet5": "Confirma el retardo de entrada o el disparo inmediato esperado y después desarma con una credencial autorizada.",
            "body": "Tras editar zonas, verifica la política resultante en las páginas de Zonas y de Modos antes de armar con normalidad."
          },
          "membership": {
            "title": "Añadir, renombrar, mover y borrar",
            "bullet3": "Borrar elimina la zona con nombre. Los sensores sin otra zona quedan Sin asignar.",
            "bullet1": "Renombrar conserva la clave interna de la zona y la pertenencia de los sensores.",
            "bullet4": "Borrar una zona no borra sus sensores ni su historial de actividad.",
            "bullet2": "Mover un sensor cambia qué política de zona y qué retardo de zona se aplican a los eventos futuros.",
            "warning": "El borrado actual no reescribe automáticamente todas las referencias guardadas de retardo de los modos. Revisa y guarda los modos afectados después de borrar.",
            "body": "Al añadir o editar una zona decides qué sensores contiene. Los sensores seleccionados siguen también en las demás zonas con nombre a las que pertenecen."
          },
          "modeImpact": {
            "title": "Cómo afectan los cambios de zona a los modos",
            "bullet3": "Una zona renombrada conserva su política porque la clave interna no cambia.",
            "bullet2": "Una zona recién creada sin un ajuste explícito en un modo antiguo se trata como activa.",
            "bullet4": "Una zona borrada desaparece de la interfaz de Zonas; sus sensores sin otra zona siguen la política de Sin asignar.",
            "bullet1": "Un sensor movido a otra zona sigue de inmediato la política de modo de la zona de destino.",
            "example": "Ejemplo: mover un sensor de movimiento interior a Entrada puede darle un retardo de entrada en el modo Ausente si Entrada tiene una sustitución con retardo.",
            "body": "Los modos guardan las zonas activas y los retardos opcionales según la clave estable de la zona. Por eso, cambiar la pertenencia puede cambiar la protección sin que cambie la tarjeta del modo."
          },
          "behavior": {
            "title": "Siempre activa y confirmación con dos sensores",
            "body": "Cada zona tiene dos comportamientos opcionales en Comportamiento de zona, dentro del diálogo de la zona.",
            "bullet1": "Siempre activa (24 horas): los sensores de la zona disparan la alarma al instante en cualquier estado, incluso Desarmada y durante los retardos de salida o de entrada. Ningún modo, excepción ni anulación de sensor abierto puede silenciarlos.",
            "bullet2": "Usa Siempre activa para sensores de gas, agua o sabotaje que deban hacer sonar la sirena. Sin ella, estos sensores solo envían su Alerta de sensor mientras la alarma está desarmada.",
            "bullet3": "Requiere un segundo sensor: una sola activación no dispara. Otro sensor distinto de la misma zona también debe activarse dentro de la ventana (de 10 a 600 segundos). Una activación sin confirmar solo se registra en el historial.",
            "bullet4": "La confirmación necesita al menos dos sensores y no puede combinarse con Siempre activa. Un sensor que también esté en una zona sin confirmación sigue disparando por sí solo.",
            "warning": "Una zona Siempre activa suena de día y de noche, también cuando estás en casa y la alarma está desarmada. Un único contacto de puerta en una zona de confirmación nunca dispara la alarma por sí solo."
          },
          "examples": {
            "title": "Distribuciones prácticas y casos límite",
            "bullet1": "Entrada: puertas usadas para la llegada normal, a menudo con un retardo de entrada.",
            "bullet2": "Perímetro: ventanas y accesos exteriores que pueden disparar al instante.",
            "bullet3": "Interior: sensores de movimiento normalmente activos en Ausente e inactivos en En casa.",
            "bullet4": "Sin asignar: área de espera temporal que aun así debe revisarse en cada modo.",
            "body": "Prefiere pocas zonas basadas en el comportamiento antes que muchas estancias con políticas idénticas.",
            "example": "Si una ventana necesita un comportamiento distinto al del resto de Perímetro, usa una exclusión de sensor del modo o una zona distinta, solo cuando la diferencia sea intencionada y se mantenga."
          }
        },
        "intro": "Organiza los sensores gestionados en grupos de protección con nombre y comprende cómo afectan los cambios de zonas a los modos armados.",
        "safetyNote": "Las zonas organizan las decisiones de la alarma; no sustituyen la habilitación de sensores, las exclusiones de modo ni los tiempos de cada modo.",
        "modeReviewWarning": "Importante: tras cualquier cambio de pertenencia, nombre o borrado de zonas, revisa todos los modos habilitados. La política de zonas nuevas o sin asignar puede estar activa por defecto, y las referencias de tiempo de zonas borradas pueden permanecer en los datos guardados del modo hasta que se actualice."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Información",
          "warning": "Advertencia",
          "emergency": "Emergencia",
          "critical": "Crítica"
        },
        "snapshot": {
          "total": "Reglas",
          "enabled": "Reglas habilitadas",
          "recent": "Alertas recientes",
          "disabled": "Reglas desactivadas",
          "scheduled": "Reglas programadas",
          "severity": "Gravedad predeterminada"
        },
        "related": {
          "rules": "Abrir Reglas",
          "zones": "Abrir Zonas",
          "sensors": "Abrir Sensores",
          "recent": "Abrir Alertas recientes",
          "notifications": "Abrir Notificaciones",
          "messageEditor": "Abrir Editor de mensajes",
          "history": "Abrir Historial de notificaciones",
          "settings": "Abrir los ajustes de Alertas de sensores"
        },
        "sections": {
          "tutorials": {
            "title": "12. Tutoriales",
            "bullet1": "Confirma que la prueba aparece en el Historial de notificaciones.",
            "bullet3": "Repite dentro de la pausa y verifica que no se envía una segunda alerta.",
            "bullet4": "Usa una franja de programación temporal corta para verificar el comportamiento dentro y fuera de ella.",
            "bullet2": "Confirma que la activación real aparece tanto en el Historial de notificaciones como en Alertas recientes.",
            "example": "Para el contacto de un buzón, elige la fuente del contacto, gravedad Información, Siempre, un dispositivo personal y la notificación de vuelta al reposo desactivada.",
            "body": "Empieza con una fuente de bajo riesgo y un dispositivo conocido. Guarda una regla de Información siempre activa con una pausa corta, usa Probar y realiza después una activación real con la alarma desarmada."
          },
          "edgeCases": {
            "title": "14. Casos límite",
            "bullet1": "Las fuentes desactivadas o no disponibles no producen alertas ni cambian el estado de la alarma.",
            "bullet2": "Los cambios de pertenencia a zonas surten efecto en tiempo de ejecución; las zonas vacías o borradas no pueden saltar.",
            "bullet3": "Un destino borrado o un grupo vacío puede dejar sin destino habilitado, por lo que no se da ningún envío por realizado.",
            "warning": "Una alarma armada puede procesar de forma independiente la misma fuente según su política normal de modo.",
            "bullet4": "Un fallo de notificación nunca cambia el estado de la alarma y los demás dispositivos resueltos se siguen intentando en secuencia.",
            "bullet5": "Las reglas, los ajustes, Alertas recientes y las marcas de tiempo de pausa se guardan en el almacén de Alertas de sensores; la limpieza por conservación sigue aplicándose.",
            "body": "Los eventos gestionados se evalúan como actividad; los eventos inactivos explícitos y los estados inactivos se ignoran. Los sensores binarios de Home Assistant solo saltan en una transición real de un valor inactivo al valor activo configurado, no de forma continua mientras están activos."
          },
          "events": {
            "title": "11. Eventos de Home Assistant",
            "warning": "Evita los bucles de automatización que cambian repetidamente la misma fuente. Añade condiciones y una pausa adecuada.",
            "bullet2": "Está pensado para automatizaciones avanzadas de Home Assistant. Para ejecutar acciones desde la propia RUBISE, vincula la regla a una reacción de la alarma; las Alertas de sensores no ejecutan ninguna otra acción.",
            "bullet1": "El evento contiene metadatos saneados de regla, fuente, sensor, zona, gravedad, programación y destinos cuando están disponibles.",
            "body": "Cuando están habilitadas la publicación global de eventos y la opción de evento de la regla, RUBISE lanza rubise_home_alarm_sensor_alert tras registrar la alerta apta."
          },
          "uses": {
            "title": "13. Usos habituales",
            "bullet4": "Verja: contacto, Siempre, pausa de 30 segundos.",
            "bullet3": "Botiquín: contacto, Siempre, dispositivo del cuidador, Advertencia.",
            "bullet1": "Cobertizo trasero: movimiento, Siempre, dispositivo del propietario, Advertencia, pausa de 5 minutos.",
            "bullet2": "Garaje independiente: zona, 22:00-07:00, grupo de seguridad, Advertencia, pausa de 2 minutos.",
            "bullet5": "Puerta del congelador: sensor binario de plantilla que se activa solo tras la duración de apertura deseada.",
            "body": "Elige una gravedad y una pausa acordes con el coste de la actividad repetida, no con la importancia del nombre de la estancia."
          },
          "recent": {
            "title": "9. Alertas recientes",
            "bullet1": "No es el Historial de alarma, ni el Historial de notificaciones, ni un almacén de auditoría permanente.",
            "bullet2": "Los días de conservación y el máximo de entradas se controlan en Ajustes y se limpian automáticamente.",
            "bullet3": "Borrar Alertas recientes elimina solo este registro, no las reglas, los sensores, las marcas de tiempo de pausa, el Historial de alarma ni el Historial de notificaciones.",
            "body": "Alertas recientes es un breve registro en tiempo de ejecución de los disparos reales de Alertas de sensores que superaron la coincidencia de fuente, la programación, la pausa y la resolución de destinos. Puede mostrar la regla, la fuente, la zona, la gravedad, el resumen de destinos y la hora."
          },
          "testing": {
            "title": "15. Pruebas seguras",
            "bullet1": "Usa un dispositivo de prueba y gravedad Información o Advertencia.",
            "bullet4": "Prueba una programación nocturna cerca de su inicio, de la medianoche y de su final.",
            "bullet3": "Repite dentro y fuera de la pausa para verificar los límites de supresión.",
            "bullet2": "Con la alarma desarmada, activa la fuente y confirma que la alarma principal sigue Desarmada.",
            "bullet5": "Prueba una interacción con la alarma armada solo tras revisar las sirenas, los escalados, las reacciones y un método de desarme fiable.",
            "warning": "Avisa a las personas que puedan recibir notificaciones de seguridad antes de probar el comportamiento Crítico, de Emergencia o con la alarma armada.",
            "body": "Prueba primero el enrutado, después la activación real, la pausa, la programación y, por último, la interacción con la alarma en un entorno controlado."
          },
          "creating": {
            "title": "4. Crear una regla",
            "bullet2": "Elige la gravedad Información, Advertencia, Crítica o Emergencia.",
            "bullet1": "Selecciona uno o más dispositivos o grupos de notificación habilitados.",
            "bullet3": "Elige Siempre, Programada o Desactivada y configura una pausa entre alertas.",
            "bullet4": "Los controles opcionales incluyen un evento de Home Assistant y la ubicación de solo alerta cuando el tipo de fuente lo admite.",
            "bullet5": "Guarda y usa después Probar para verificar el enrutado y la composición del mensaje sin simular un cambio de estado del sensor.",
            "example": "Un nombre claro como Actividad del cobertizo trasero es más fácil de diagnosticar que el modelo de un dispositivo o un ID de entidad interno.",
            "body": "Abre Reglas, elige Añadir regla de alerta, ponle un nombre según su finalidad, selecciona Sensor gestionado, Sensor binario de Home Assistant o Zona y elige las fuentes exactas."
          },
          "troubleshooting": {
            "title": "16. Solución de problemas",
            "bullet4": "Hora incorrecta: verifica la zona horaria de Home Assistant, su preferencia de 12/24 horas y el día de inicio de la franja nocturna.",
            "bullet5": "La regla de zona se detuvo: confirma que la zona sigue existiendo y contiene sensores habilitados.",
            "bullet2": "Sin entrada en Recientes: el evento no superó la coincidencia, la programación, la pausa o la resolución de destinos.",
            "bullet6": "Falta el evento de HA: habilita tanto los eventos globales de Alertas de sensores como la opción de evento de la regla.",
            "bullet1": "Entrada en Recientes pero sin notificación en el teléfono: revisa el Historial de notificaciones y el comportamiento de envío del dispositivo.",
            "bullet3": "Demasiadas alertas: alarga la pausa, estrecha la programación o usa un sensor binario de plantilla que tenga en cuenta la duración.",
            "body": "Si Probar funciona pero la actividad real no, comprueba por este orden la habilitación global, la regla, la transición de estado de la fuente, la programación, la pausa, la habilitación de la fuente, la pertenencia actual a zonas y la disponibilidad de los destinos."
          },
          "alertOnly": {
            "title": "8. Sensores de solo alerta",
            "bullet3": "Mover un sensor cambia su comportamiento normal en los modos y las zonas.",
            "bullet1": "Solo alerta es una forma de organizar los sensores, no un interruptor de notificaciones.",
            "warning": "Revisa los Modos y la pertenencia a zonas antes de confirmar un cambio a solo alerta.",
            "bullet2": "No se aplica a las reglas de sensor binario de Home Assistant ni directamente a las reglas de zona.",
            "body": "Las reglas de sensor gestionado compatibles pueden mover sensores al área específica de solo alerta. El sensor sigue habilitado para las Alertas de sensores, pero no dispara la alarma principal mediante esa asignación de zona."
          },
          "targets": {
            "title": "5. Destinos y gravedad",
            "bullet1": "Información es adecuada para la actividad rutinaria.",
            "bullet2": "Advertencia es para actividad que requiere atención.",
            "bullet3": "Crítica y Emergencia pueden seleccionar un comportamiento más intenso del dispositivo y deben usarse con criterio.",
            "bullet4": "El Historial de notificaciones registra los intentos reales de envío por dispositivo; Alertas recientes es solo el registro de disparos de las Alertas de sensores.",
            "warning": "El movimiento rutinario con gravedad Crítica o Emergencia puede producir el sonido o el forzado del volumen configurado para ese dispositivo.",
            "body": "Una regla resuelve los grupos y dispositivos seleccionados en los dispositivos de notificación habilitados en ese momento. Los grupos usan su pertenencia actual. Si no se resuelve ningún destino habilitado, RUBISE no envía nada ni crea un disparo correcto en Alertas recientes."
          },
          "overview": {
            "title": "1. Qué hacen las Alertas de sensores",
            "bullet1": "No arman ni desarman la alarma.",
            "bullet2": "No pasan al retardo de entrada ni a Disparada.",
            "bullet3": "No activan sirenas, reacciones de la alarma ni recetas.",
            "bullet4": "Siguen aplicándose los ajustes de envío del dispositivo de notificación y el comportamiento del Editor de mensajes.",
            "body2": "Después de intentar un envío real, RUBISE guarda una entrada saneada en Alertas recientes y puede lanzar un evento opcional de Home Assistant.",
            "example": "Usa las Alertas de sensores para un cobertizo, una verja, un buzón, un armario, la puerta de un congelador, un taller, un trastero u otra actividad que convenga conocer sin tratarla como una intrusión.",
            "body": "Las Alertas de sensores te avisan cuando las fuentes de actividad binaria seleccionadas se activan, incluso con RUBISE Home Alarm desarmada. Una regla coincidente comprueba su programación, la pausa entre alertas de cada fuente y los destinos de notificación habilitados antes de enviar."
          },
          "sources": {
            "title": "3. Fuentes y tipos de regla",
            "bullet2": "Las reglas de zona guardan los ID de zona y resuelven la pertenencia actual en tiempo de ejecución.",
            "bullet3": "Mover un sensor a una zona seleccionada o sacarlo de ella cambia lo que vigila su regla de zona.",
            "bullet4": "Una zona vacía, borrada o no válida no puede producir una alerta y requiere revisar la configuración.",
            "bullet1": "Las entidades numéricas no se vigilan directamente; crea antes un sensor binario de umbral o de plantilla en Home Assistant.",
            "example": "Temperatura del congelador por encima de un límite: sensor numérico -> sensor binario de umbral de Home Assistant -> regla de Alerta de sensor.",
            "body": "Las reglas de sensor gestionado vigilan las fuentes gestionadas por RUBISE, incluidos los sensores compatibles de RF Bridge, MQTT, ESPHome, Home Assistant y los personalizados. Las reglas de sensor binario de Home Assistant vigilan las entidades binary_sensor seleccionadas. Las reglas de zona vigilan los miembros actuales de las zonas de RUBISE seleccionadas."
          },
          "settings": {
            "title": "10. Ajustes de Alertas de sensores",
            "bullet2": "Los valores predeterminados rellenan los valores de reglas nuevas o incompletas; no alteran los modos de la alarma principal.",
            "bullet3": "Estos ajustes no cambian el retardo de entrada, los recordatorios de disparo, las sirenas ni las reglas de notificación de la alarma.",
            "bullet1": "Los destinos, la gravedad, la pausa, la programación y los ajustes de evento propios de cada regla prevalecen cuando están guardados.",
            "body": "Ajustes contiene los valores predeterminados de las Alertas de sensores y los límites del registro en tiempo de ejecución: grupo, gravedad y pausa predeterminados, hora automática de Home Assistant, política de eventos de Home Assistant, y conservación y máximo de entradas de Alertas recientes."
          },
          "schedules": {
            "title": "6. Programaciones y franjas horarias",
            "example": "Garaje independiente: de lunes a viernes de 22:00 a 06:00 y fines de semana de 23:00 a 08:00.",
            "bullet1": "Varias franjas pueden cubrir distintos periodos entre semana y en fin de semana.",
            "bullet3": "Los cambios de horario de verano siguen los datos de zona horaria que proporciona Home Assistant.",
            "bullet2": "Se usa automáticamente la zona horaria actual de Home Assistant; una zona horaria no válida de la plataforma pasa de forma segura a UTC en tiempo de ejecución.",
            "body2": "Una franja nocturna como de lunes 22:00 a 06:00 empieza el lunes por la noche y continúa hasta la mañana del martes. El día seleccionado es el día de inicio.",
            "body": "Siempre permite la actividad en cualquier momento. Programada la permite solo dentro de una de las franjas guardadas. Desactivada conserva la regla, pero nunca la deja saltar."
          },
          "limits": {
            "title": "17. Límites y automatizaciones de Home Assistant",
            "bullet2": "Usa automatizaciones de Home Assistant para servicios arbitrarios, scripts, reintentos, ramificaciones o control de dispositivos.",
            "bullet3": "Usa la alarma principal para el estado de intrusión, el retardo de entrada, las sirenas, las reacciones, los recordatorios y el escalado.",
            "bullet1": "Usa un sensor binario de umbral o de plantilla de Home Assistant para valores numéricos, duraciones o condiciones compuestas.",
            "bullet4": "Reserva las Alertas de sensores para avisos concisos de actividad con programaciones, pausas, destinos y gravedad previsibles.",
            "body": "Las Alertas de sensores vigilan intencionadamente la actividad binaria y ofrecen un enrutado solo de notificaciones. No son un motor de automatización general."
          },
          "cooldown": {
            "title": "7. Pausa entre alertas y actividad repetida",
            "bullet4": "Borrar Alertas recientes no restablece las marcas de tiempo de pausa de las reglas.",
            "bullet1": "La actividad dentro de la pausa se descarta, no se pone en cola para enviarla más tarde.",
            "bullet2": "Una activación es apta cuando el tiempo transcurrido es igual o superior a la pausa.",
            "bullet3": "Las marcas de tiempo de la pausa se actualizan después de resolver los destinos y de completar los intentos de notificación.",
            "example": "Con una pausa de 60 segundos, la actividad a las 12:00:20 se suprime tras una alerta de las 12:00:00; la actividad a las 12:01:00 puede ser apta.",
            "body": "La pausa se comprueba por regla y por fuente que la activa. En una regla de zona, la pausa de un sensor no suprime automáticamente a otro sensor distinto de la misma zona."
          },
          "comparison": {
            "title": "2. Alertas de sensores frente a la alarma principal",
            "bullet1": "El mismo sensor físico puede participar en ambos sistemas.",
            "bullet2": "Una Alerta de sensor nunca suprime un disparo normal de la alarma cuando ese sensor es apto en el modo armado.",
            "bullet3": "Añadir un sensor a todos los modos lo convierte en detección de intrusión; añadir una regla de alerta solo informa de la actividad apta.",
            "warning": "Al probar un sensor que también pertenece a una zona de alarma activa, espera ambos resultados y prevé sirenas, escalados y notificaciones de alarma.",
            "body": "La alarma principal protege las zonas activas según el modo armado actual y puede pasar al retardo de entrada o a Disparada. Las Alertas de sensores son reglas independientes, solo de notificación, con sus propias fuentes, programación, destinos, gravedad y pausa entre alertas."
          }
        },
        "title": "Ayuda de Alertas de sensores",
        "openAria": "Abrir la ayuda de Alertas de sensores",
        "intro": "Descubre cómo funciona la supervisión de sensores y zonas solo con notificaciones, sin cambiar el estado principal de la alarma.",
        "safetyNote": "Las Alertas de sensores pueden notificar con la alarma desarmada, pero nunca arman, desarman, inician el retardo de entrada, hacen sonar sirenas ni ejecutan reacciones de la alarma."
      },
      "sosDuress": {
        "title": "Ayuda de SOS / Coacción",
        "intro": "Comprende los perfiles de emergencia, los PIN, los incidentes, las notificaciones, los controles de la Tarjeta de alarma inteligente, las fuentes de hardware y las pruebas seguras.",
        "openAria": "Abrir la ayuda de SOS y Coacción",
        "safetyNote": "SOS y Coacción pueden avisar a personas de confianza, crear incidentes de emergencia persistentes o disparar la alarma normal. Revisa todos los comportamientos y destinos de envío antes de que alguien dependa de ellos.",
        "snapshot": {
          "enabled": "Flujo de emergencia",
          "incident": "Incidente actual",
          "targets": "Rutas directas",
          "sources": "Fuentes habilitadas",
          "repeat": "Política de repetición",
          "escalation": "Escalado"
        },
        "related": {
          "devices": "Abrir Dispositivos de notificación",
          "messageEditor": "Abrir Editor de mensajes",
          "history": "Abrir Historial de notificaciones",
          "alarmCard": "Abrir los ajustes de la Tarjeta de alarma",
          "esphome": "Abrir ESPHome Manager",
          "users": "Abrir Usuarios y credenciales",
          "system": "Abrir los ajustes del Sistema",
          "alarmHistory": "Abrir Historial de alarma"
        },
        "sections": {
          "overview": {
            "title": "1. Qué es SOS / Coacción",
            "body": "SOS / Coacción es el flujo de trabajo exclusivo de emergencias de RUBISE. Crea un incidente persistente y separado, con un perfil de emergencia, un comportamiento, una fuente, una ruta de notificación y un ciclo de vida del incidente.",
            "body2": "Puede permanecer independiente de la alarma normal o entrar deliberadamente en el camino normal de Disparada. El comportamiento seleccionado decide qué efecto se produce.",
            "bullet1": "Coacción está pensada para situaciones de desarme forzado y encubierto.",
            "bullet2": "SOS está pensado para situaciones de pánico explícito o de necesidad inmediata de ayuda.",
            "bullet3": "Un incidente activo sigue siendo revisable por separado aunque la alarma normal parezca tranquila o cambie de estado más tarde.",
            "example": "Un botón de pánico dedicado puede crear un incidente SOS visible, mientras que un PIN de coacción puede crear un incidente encubierto durante un desarme aparentemente normal."
          },
          "separation": {
            "title": "2. Por qué es independiente de la alarma",
            "body": "El estado normal de la alarma responde si la propiedad está Desarmada, Armando, Pendiente, Armada o Disparada. Un incidente de emergencia responde si alguien comunicó SOS o Coacción y si los servicios de respuesta lo reconocieron o lo cerraron.",
            "bullet1": "Solo incidente puede notificar y auditar sin cambiar el estado de la alarma.",
            "bullet2": "Coacción silenciosa puede aplicar su efecto encubierto mientras el incidente sigue activo.",
            "bullet3": "Disparar alarma crea deliberadamente tanto un incidente de emergencia como un disparo normal de la alarma.",
            "warning": "No tomes una superficie de alarma tranquila o Desarmada como prueba de que no existe un incidente de Coacción."
          },
          "comparison": {
            "title": "3. Coacción frente a SOS",
            "body": "El perfil expresa el significado de la activación. Coacción prioriza la discreción; SOS prioriza una respuesta de emergencia visible. Cualquiera de los perfiles puede combinarse con un comportamiento compatible, pero la combinación debe corresponder al caso de uso real.",
            "bullet1": "Perfil Coacción: interacción forzada, aviso encubierto, destinatarios de confianza, interfaz discreta por defecto.",
            "bullet2": "Perfil SOS: pánico explícito, incidente visible, notificaciones de emergencia, disparo opcional de la alarma.",
            "bullet3": "Usa PIN distintos y fuentes de hardware claramente etiquetadas para los dos perfiles.",
            "warning": "No configures un flujo de Coacción encubierta para que emita indicadores visibles que puedan poner a alguien en mayor peligro."
          },
          "behaviors": {
            "title": "4. Modos de comportamiento",
            "body": "Cada activación usa uno de los cuatro modos de comportamiento gestionados por el backend.",
            "bullet1": "Coacción silenciosa: crea un incidente encubierto, envía notificaciones de confianza y aplica el efecto configurado de apariencia tranquila.",
            "bullet2": "Pánico sonoro: crea un incidente de emergencia visible y puede combinarse con sirenas o acciones de emergencia.",
            "bullet3": "Solo incidente: crea y notifica un incidente sin cambiar el estado normal de la alarma.",
            "bullet4": "Disparar alarma: crea un incidente y entra en el flujo normal de disparo de la alarma, con sus reacciones y notificaciones de alarma.",
            "warning": "Disparar alarma puede producir tanto notificaciones de SOS / Coacción como las notificaciones normales de alarma Disparada. Prueba ambas rutas."
          },
          "pins": {
            "title": "5. PIN, valores predeterminados y bloqueo",
            "body": "La activación de Coacción, la activación de SOS y el control de incidentes usan ajustes de PIN independientes. Esta guía nunca muestra los valores reales de los PIN, las API de configuración no los devuelven y no se incluyen en notificaciones ni eventos.",
            "bullet1": "El PIN de Coacción de fábrica es 000000. Cámbialo antes del uso real; la compatibilidad con el PIN de Coacción viene habilitada en la configuración predeterminada.",
            "bullet2": "El PIN de SOS de fábrica es 111111. La compatibilidad con el PIN de SOS viene desactivada.",
            "bullet3": "El PIN de control de incidentes de fábrica es 222222. El control de incidentes viene desactivado y no puede activar SOS.",
            "bullet4": "Si se conservan los PIN de emergencia predeterminados, se requiere un reconocimiento explícito de que son para pruebas.",
            "bullet5": "Según la política, la activación de emergencia puede permitirse durante el bloqueo normal de PIN. El acceso al control de incidentes durante el bloqueo es un ajuste independiente y viene desactivado.",
            "bullet6": "Los cambios de configuración y el cierre protegido por administrador siguen sujetos al Bloqueo de configuración y a la autorización del backend.",
            "warning": "Nunca reutilices un PIN de usuario normal, un PIN de Coacción, un PIN de SOS ni un PIN de control de incidentes."
          },
          "lifecycle": {
            "title": "6. Ciclo de vida del incidente",
            "body": "Un incidente pasa por los estados Activo, Reconocido y Cerrado. Estos estados son independientes del estado normal de la alarma.",
            "bullet1": "Activo: la emergencia sigue sin resolverse y las repeticiones o el escalado pueden continuar.",
            "bullet2": "Reconocido: una persona autorizada registra que vio el incidente; el incidente no está resuelto.",
            "bullet3": "Cerrado: el incidente está resuelto, las notificaciones de repetición se detienen y se registra de forma segura quién lo resolvió.",
            "bullet4": "Una activación repetida mientras hay un incidente activo actualiza el incidente activo en lugar de crear un estado normal de alarma no relacionado.",
            "bullet5": "La lista de incidentes recientes es una vista de revisión; la auditoría y el historial de alarma siguen siendo las fuentes duraderas de evidencia.",
            "warning": "Reconocido no significa a salvo ni significa automáticamente Cerrado."
          },
          "notifications": {
            "title": "7. Notificaciones, repeticiones y escalado",
            "body": "SOS / Coacción usa el motor de notificaciones normal, con el idioma de cada dispositivo, el comportamiento según gravedad y de envío, los dispositivos directos, los grupos, las plantillas del Editor de mensajes y el Historial de notificaciones.",
            "bullet1": "La repetición puede desactivarse, continuar hasta el reconocimiento o continuar hasta el cierre.",
            "bullet2": "El intervalo de repetición predeterminado es de cinco minutos; la validación en tiempo de ejecución exige un mínimo de 30 segundos.",
            "bullet3": "El reconocimiento detiene los recordatorios cuando esa política está habilitada. El cierre siempre detiene las repeticiones del incidente activo.",
            "bullet4": "El escalado es opcional y viene desactivado. Solo se ejecuta mientras el incidente sigue sin resolverse tras el retardo configurado.",
            "bullet5": "El reconocimiento detiene el escalado solo cuando la política de escalado lo indica expresamente; el cierre lo detiene.",
            "bullet6": "El Historial de notificaciones registra los intentos por dispositivo como Aceptada, Fallida, Omitida, Pendiente o Interrumpida, sin afirmar que una persona la recibiera.",
            "warning": "Elige solo destinatarios de confianza. Los mensajes de emergencia pueden revelar que se produjo un incidente o un evento de Coacción encubierta."
          },
          "incidentControl": {
            "title": "8. Reconocer y cerrar",
            "body": "Los controles del panel y de la Tarjeta de alarma inteligente usan indicadores de autorización del backend. Según la política, una operación puede estar disponible directamente, requerir un PIN de control de incidentes o requerir un PIN de administrador.",
            "bullet1": "Reconocer registra que alguien vio el incidente y puede detener los recordatorios si está configurado.",
            "bullet2": "Cerrar resuelve el incidente, detiene las notificaciones de repetición y registra quién lo resolvió.",
            "bullet3": "Exigir el PIN de administrador para cerrar está activado por defecto.",
            "bullet4": "El PIN de control de incidentes opcional puede configurarse para reconocer, cerrar o reconocer y después cerrar.",
            "bullet5": "Introducir el PIN de control de incidentes solo funciona mientras hay un incidente de SOS / Coacción activo y no dispara SOS por sí mismo.",
            "warning": "No cierres un incidente solo para silenciar las notificaciones. Confirma primero que la emergencia está resuelta."
          },
          "sources": {
            "title": "9. Fuentes de emergencia",
            "body": "Los registros de fuente dedicados pueden identificar un sensor gestionado o una señal de hardware como Coacción o SOS y seleccionar su comportamiento. Las fuentes pueden alimentarse desde rutas compatibles de RF Bridge, MQTT, Home Assistant, ESPHome o sensores gestionados.",
            "bullet1": "Solo emergencia excluye la fuente de la participación en la alarma normal.",
            "bullet2": "Sensor también de alarma permite que la fuente siga siendo apta para la evaluación normal de modos además de la activación de emergencia.",
            "bullet3": "Las fuentes desactivadas, ausentes, desconocidas o no válidas no obtienen autoridad de emergencia.",
            "bullet4": "Un escaneo MQTT retenido o una credencial desconocida se rechaza por su propia vía de seguridad y no se convierte en un intento de PIN de emergencia.",
            "warning": "Usa Solo emergencia para entradas de pánico o encubiertas dedicadas, salvo que se requiera intencionadamente el comportamiento normal de intrusión."
          },
          "smartCard": {
            "title": "10. Tarjeta de alarma inteligente",
            "body": "Los ajustes de la Tarjeta de alarma controlan la visibilidad de los incidentes, las acciones opcionales, un botón SOS visible de mantener pulsado y los gestos ocultos. Son controles de presentación y entrada; el backend sigue validando cada petición.",
            "bullet1": "Los incidentes SOS visibles vienen activados por defecto; los incidentes de Coacción discretos vienen ocultos por defecto.",
            "bullet2": "Los controles Reconocer y Cerrar vienen activados por defecto, pero solo aparecen cuando el incidente y la política del backend lo permiten.",
            "bullet3": "El botón SOS visible viene desactivado. Cuando se habilita, usa una pulsación mantenida confirmada de tres segundos por defecto.",
            "bullet4": "Las acciones de emergencia ocultas vienen desactivadas y pueden usar una pulsación mantenida en la esquina superior izquierda, superior derecha, inferior izquierda o inferior derecha, mantener Desarmar o mantener un botón de PIN seleccionado.",
            "bullet5": "Las pulsaciones mantenidas ocultas son de tres segundos por defecto y pueden exigir un paso de confirmación.",
            "bullet6": "Los controles interactivos protegidos por PIN siguen sujetos al estado del incidente y a la autorización vigentes cuando se usen más tarde.",
            "warning": "Los gestos ocultos no son seguridad por ocultación. Prueba el riesgo de activación accidental en cada diseño de teléfono y de tableta."
          },
          "hardware": {
            "title": "11. ESPHome y paneles de hardware",
            "body": "Los paneles de ESPHome gestionados y otras integraciones configuradas pueden enviar una intención de SOS / Coacción a través del flujo de emergencia normal de RUBISE. El panel aporta una intención; RUBISE se encarga de la identidad, la autorización, el comportamiento, la creación del incidente y el enrutado de notificaciones.",
            "bullet1": "No pongas PIN, llaveros ni secretos de credenciales reales en el YAML generado, los temas MQTT, los registros ni las etiquetas de los botones.",
            "bullet2": "Usa controles distintos y una pulsación mantenida deliberada para las operaciones de SOS, Coacción, reconocer y cerrar.",
            "bullet3": "Confirma el comportamiento sin conexión, la reconexión, la pulsación duplicada y la falta de servicio antes de fiarte del hardware.",
            "bullet4": "Un indicador de éxito del hardware debe reflejar el resultado del backend, no solo una pulsación local del botón.",
            "example": "Un botón de pánico de pared envía una intención de SOS. RUBISE crea el incidente y devuelve el resultado, aceptado o rechazado, por la vía del panel gestionado."
          },
          "events": {
            "title": "12. Eventos de Home Assistant",
            "body": "Las automatizaciones avanzadas pueden escuchar eventos de ciclo de vida saneados sin recibir PIN ni secretos de credenciales.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Las automatizaciones no deben suponer que una persona revisó un evento. Añade condiciones explícitas, evita los bucles y mantén la distinción entre Reconocido y Cerrado."
          },
          "uses": {
            "title": "13. Usos recomendados",
            "body": "Usa los perfiles de emergencia solo en situaciones donde un incidente persistente y una vía de respuesta deliberada aporten valor.",
            "bullet1": "Aviso encubierto de desarme forzado con un PIN de Coacción único y destinatarios privados de confianza.",
            "bullet2": "Un botón de pánico deliberado que crea un incidente SOS visible.",
            "bullet3": "Un botón médico o de asistencia que use Solo incidente cuando el disparo normal de la alarma no sea apropiado.",
            "bullet4": "Una entrada de emergencia que dispara intencionadamente las sirenas y la alarma normal mediante Disparar alarma.",
            "bullet5": "Un panel de pared gestionado con controles explícitos de reconocer y cerrar para los servicios de respuesta autorizados."
          },
          "unsafeUses": {
            "title": "14. Usos inseguros que debes evitar",
            "body": "El comportamiento de emergencia no debe asociarse a controles rutinarios, ruidosos o ambiguos.",
            "bullet1": "No uses un PIN predeterminado fácil de adivinar fuera de pruebas controladas.",
            "bullet2": "No envíes notificaciones de Coacción encubierta a dispositivos no fiables, compartidos o muy visibles.",
            "bullet3": "No uses sensores de movimiento ordinarios como entradas de pánico sin un filtrado sólido y un motivo claro.",
            "bullet4": "No dejes que una sola pulsación accidental cree una emergencia; usa pulsaciones mantenidas deliberadas o hardware protegido.",
            "bullet5": "No des por hecho que el reconocimiento resuelve el peligro ni que la aceptación de una notificación demuestra que alguien la vio.",
            "bullet6": "No crees automatizaciones de Home Assistant que cierren incidentes automáticamente sin un proceso de seguridad verificado."
          },
          "setup": {
            "title": "15. Tutorial de configuración completa",
            "body": "Construye el flujo de emergencia desde el envío de notificaciones hacia dentro y prueba cada capa mientras todas las personas afectadas saben que es una prueba.",
            "bullet1": "Añade y prueba Dispositivos de notificación de confianza, grupos, idioma y comportamiento de envío.",
            "bullet2": "Habilita SOS / Coacción y elige comportamientos predeterminados independientes para Coacción y SOS.",
            "bullet3": "Cambia todos los PIN de emergencia que vayas a usar; deja desactivados los tipos de PIN que no uses.",
            "bullet4": "Elige las políticas de parada de la repetición y del escalado y verifica sus destinos.",
            "bullet5": "Configura con criterio el control de incidentes y la política de cierre por administrador.",
            "bullet6": "Añade fuentes de emergencia dedicadas y decide entre Solo emergencia y Sensor también de alarma.",
            "bullet7": "Configura, si hace falta, la visibilidad, los controles, las pulsaciones mantenidas y los gestos ocultos de la Tarjeta de alarma inteligente.",
            "bullet8": "Configura y valida las intenciones de ESPHome o del hardware sin incrustar secretos.",
            "bullet9": "Envía pruebas de envío y después crea, reconoce y cierra un incidente de prueba marcado.",
            "bullet10": "Revisa el Historial de notificaciones, el Historial de alarma y el Registro de auditoría de configuración antes de dar el flujo por listo.",
            "warning": "Avisa a todos los destinatarios antes de las pruebas. Pánico sonoro y Disparar alarma pueden activar reacciones reales en el hogar."
          },
          "testing": {
            "title": "16. Tutorial de pruebas seguras",
            "body": "Empieza con las notificaciones y Solo incidente antes de probar un pánico visible o un disparo normal de la alarma.",
            "bullet1": "Confirma que la alarma está Desarmada y que dispones de una credencial de administrador fiable.",
            "bullet2": "Usa la prueba de envío del panel y verifica cada dispositivo previsto en el Historial de notificaciones.",
            "bullet3": "Crea una prueba de Solo incidente, verifica Activo, reconócelo, verifica Reconocido y después ciérralo.",
            "bullet4": "Prueba repetir hasta el reconocimiento y repetir hasta el cierre con un intervalo corto y seguro, y después restablece el intervalo previsto.",
            "bullet5": "Prueba una fuente de hardware o de tarjeta cada vez y verifica su perfil, su comportamiento, su etiqueta de fuente y la visibilidad del incidente.",
            "bullet6": "Solo entonces prueba Coacción silenciosa, Pánico sonoro o Disparar alarma con las sirenas y las reacciones controladas.",
            "warning": "No hagas nunca una prueba de Coacción o de pánico sin avisar. Los destinatarios de emergencia pueden responder como si el incidente fuera real."
          },
          "edgeCases": {
            "title": "17. Casos límite",
            "body": "La gestión de emergencias sigue siendo conservadora cuando la configuración, la identidad, el estado o el envío están incompletos.",
            "bullet1": "Reconocer puede detener los recordatorios, pero deja el incidente sin resolver.",
            "bullet2": "El escalado puede continuar tras el reconocimiento salvo que su opción de detenerse al reconocer esté habilitada.",
            "bullet3": "El fallo de un servicio de notificación no borra ni cierra el incidente.",
            "bullet4": "Disparar alarma puede generar tanto flujos de notificación de emergencia como los normales de alarma Disparada.",
            "bullet5": "Los incidentes de Coacción discretos quedan ocultos en la tarjeta salvo que se habilite expresamente, pero siguen activos en el backend.",
            "bullet6": "Un PIN de control de incidentes desactivado no puede reconocer ni cerrar desde el teclado normal.",
            "bullet7": "El acceso al control de incidentes durante el bloqueo normal se deniega salvo que se habilite por separado.",
            "bullet8": "Borrar las entradas recientes de la interfaz no elimina la evidencia de auditoría ni del historial de alarma.",
            "bullet9": "Una activación duplicada o repetida actualiza el contexto de emergencia activo en lugar de autorizar acciones no relacionadas.",
            "bullet10": "El Bloqueo de configuración protege los cambios de ajustes, pero no sustituye la autorización de emergencia en tiempo de ejecución."
          },
          "troubleshooting": {
            "title": "18. Solución de problemas",
            "body": "Sigue el flujo en orden: habilitación global, fuente o PIN, comportamiento seleccionado, incidente activo, resolución de destinos, envío por dispositivo y autorización del control de incidentes.",
            "bullet1": "Sin incidente: confirma que SOS / Coacción, el PIN o la fuente y su perfil están habilitados.",
            "bullet2": "Incidente pero sin mensaje en el teléfono: revisa los destinos configurados, los Dispositivos de notificación y el Historial de notificaciones.",
            "bullet3": "Coacción no visible en la tarjeta: los incidentes discretos vienen ocultos por defecto; revisa con cuidado el ajuste de visualización de la tarjeta.",
            "bullet4": "Faltan Reconocer o Cerrar: revisa la visibilidad de la tarjeta y la política can_acknowledge y can_clear del backend.",
            "bullet5": "Se pide el PIN de administrador: el cierre está protegido por administrador por defecto.",
            "bullet6": "La repetición continúa tras el reconocimiento: la repetición puede estar configurada hasta el cierre, o la parada al reconocer puede estar desactivada.",
            "bullet7": "Falta el evento de escalado: verifica que el escalado está habilitado, que pasó el retardo, que el incidente seguía sin resolverse y que la emisión de eventos está habilitada.",
            "bullet8": "Pulsación de hardware rechazada: revisa el resultado del panel gestionado y los registros del backend; no te fíes solo de un LED local."
          },
          "security": {
            "title": "19. Límites de seguridad y privacidad",
            "body": "RUBISE mantiene en el backend la autorización de emergencia y el estado de los incidentes. Esta guía y su resumen en vivo son de solo lectura y nunca muestran los PIN configurados, los llaveros en bruto, los alias de credenciales, los tokens de acción ni las credenciales de notificación.",
            "bullet1": "Los PIN se verifican mediante vías protegidas del backend y no se devuelven al panel.",
            "bullet2": "Las notificaciones y los eventos contienen contexto saneado, no credenciales en bruto.",
            "bullet3": "Los registros de incidentes y de auditoría identifican a los actores y las fuentes de forma segura, cuando están disponibles, sin exponer secretos.",
            "bullet4": "Solo los usuarios de configuración autorizados deberían acceder a los ajustes de emergencia, a los detalles de incidentes en vivo y a los destinos de envío.",
            "bullet5": "Revisa las copias de seguridad, los diagnósticos y las salidas de MQTT, ESPHome y automatizaciones antes de compartirlos fuera del hogar.",
            "warning": "SOS / Coacción es una ayuda de seguridad local, no un servicio de emergencias monitorizado. Confirma cómo se contactará con ayuda real en tu zona."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Abrir Modos",
          "sensors": "Abrir Sensores",
          "alarmHistory": "Abrir Historial de alarma",
          "alarmScheduler": "Abrir Programador de alarma",
          "alarmReactions": "Abrir Reacciones de la alarma",
          "actionSchedules": "Abrir Programaciones de acciones",
          "smartArm": "Abrir Disparadores de armado inteligente",
          "vacationSchedules": "Abrir Programaciones de vacaciones",
          "notificationHistory": "Abrir Historial de notificaciones",
          "phoneDeparture": "Abrir configuración de Salida del teléfono"
        },
        "title": "Ayuda de Recetas",
        "snapshot": {
          "current": "Vista actual",
          "reactions": "Reacciones habilitadas",
          "alarmSchedules": "Programaciones de alarma habilitadas",
          "smartArm": "Reglas de Armado inteligente habilitadas",
          "actionSchedules": "Programaciones de acciones habilitadas",
          "vacationSchedules": "Programaciones de vacaciones habilitadas"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Casos límite",
            "bullet3": "Los reinicios no repiten las llamadas de hora perdidas.",
            "bullet1": "Las entidades borradas o no disponibles bloquean su acción o la hacen fallar, en lugar de adivinarse.",
            "bullet2": "Las programaciones solapadas pueden ejecutarse ambas salvo que sus límites de modo o sus horas lo impidan.",
            "bullet5": "Las llamadas duplicadas están protegidas cuando es posible, pero las recetas independientes siguen siendo independientes.",
            "body": "Las comprobaciones en tiempo de ejecución son conservadoras a propósito cuando la configuración o el estado de Home Assistant cambian de forma inesperada.",
            "bullet4": "La protección global de armado rechaza toda solicitud de armado salvo que el estado actual de la alarma sea Desarmada."
          },
          "overview": {
            "title": "1. Qué hacen las Recetas",
            "bullet3": "Las Reacciones de la alarma ejecutan acciones cuando se producen los estados del ciclo de vida de la alarma seleccionados.",
            "bullet1": "El Programador de alarma solicita una acción de armado o, opcionalmente, de desarmado a una hora configurada.",
            "bullet4": "Las Programaciones de acciones y de vacaciones ejecutan acciones registradas de Home Assistant o eventos de compatibilidad seguros.",
            "bullet2": "Los Disparadores de armado inteligente solicitan el armado después de que una regla de sensor o de presencia supere sus salvaguardas.",
            "body": "Las Recetas ofrecen una orquestación habitual centrada en la alarma sin necesidad de una automatización de Home Assistant independiente para cada rutina."
          },
          "alarmScheduler": {
            "title": "5. Programador de alarma",
            "warning": "Probar una entrada del Programador de alarma puede armar o desarmar la alarma real.",
            "bullet2": "El desarmado programado es voluntario a propósito, porque reduce la seguridad.",
            "bullet3": "Siguen aplicándose la disponibilidad normal de los modos, las comprobaciones de sensores, la autorización y las protecciones del estado actual.",
            "bullet1": "El nombre, el estado habilitado, la acción, la hora, los días de la semana, la política de PIN, la pausa entre ejecuciones y las acciones opcionales de éxito definen cada entrada.",
            "body": "El Programador de alarma envía una solicitud de Armar en casa, ausente, noche, vacaciones, con anulación personalizada o un Desarmar permitido expresamente, a través del flujo normal de la alarma."
          },
          "alarmReactions": {
            "title": "8. Reacciones de la alarma",
            "bullet2": "Las acciones se ejecutan en orden mediante el ejecutor de acciones compartido.",
            "bullet1": "La etiqueta explica la rutina; los chips de estado seleccionados definen cuándo se ejecuta.",
            "warning": "Evita los bucles cuando la acción de una reacción pueda producir otro evento del ciclo de vida seleccionado.",
            "bullet3": "Una reacción no modifica directamente el estado de la alarma salvo que su acción configurada llame expresamente a un servicio de alarma.",
            "body": "Las Reacciones de la alarma ejecutan su lista de acciones cuando la alarma entra en uno de los estados del ciclo de vida seleccionados, como armada, desarmada, disparada, pendiente o los estados de SOS configurados."
          },
          "actionSchedules": {
            "title": "9. Programaciones de acciones",
            "bullet2": "Las acciones de fin nocturnas se ejecutan al día siguiente.",
            "warning": "Probar ejecuta las acciones configuradas sobre destinos reales de Home Assistant.",
            "bullet3": "Solo se ejecutan las acciones de fin configuradas; RUBISE no deduce cómo revertir cada llamada a un servicio.",
            "bullet1": "El nombre, el estado habilitado, los días de la semana, la hora de inicio y de fin, y el límite opcional de modo de alarma controlan la elegibilidad.",
            "body": "Las Programaciones de acciones ejecutan una lista de acciones de inicio a una hora fija y pueden ejecutar acciones de fin al terminar un intervalo de tiempo."
          },
          "troubleshooting": {
            "title": "17. Solución de problemas",
            "bullet5": "Acción duplicada: busca Recetas y automatizaciones de Home Assistant que se solapen.",
            "bullet1": "Sin próxima ejecución: comprueba el estado habilitado, los días de la semana, la hora y el estado del programador.",
            "bullet4": "Hora local incorrecta: comprueba la zona horaria de Home Assistant y el ajuste de visualización del reloj del panel.",
            "bullet3": "La acción falló: confirma que el destino sigue existiendo y que los datos del servicio o del evento son válidos.",
            "bullet2": "Armado bloqueado: comprueba el estado actual de la alarma, la disponibilidad de los modos, la política de PIN, los sensores y las condiciones.",
            "body": "Cuando una receta no se ejecute, revisa por este orden su habilitación guardada, la programación o el disparador, las salvaguardas en tiempo de ejecución, la resolución del destino y el último resultado."
          },
          "scheduleConcepts": {
            "title": "4. Conceptos de programación",
            "bullet3": "Los límites de modo se comprueban en el momento de la ejecución.",
            "bullet1": "El estado habilitado y los ajustes de días de la semana deben permitir ambos una ejecución.",
            "warning": "Comprueba la zona horaria de Home Assistant antes de fiarte de programaciones desatendidas.",
            "bullet4": "Las ejecuciones perdidas durante un reinicio o una interrupción no se repiten automáticamente.",
            "bullet2": "Un intervalo nocturno empieza el día seleccionado y termina a la mañana siguiente.",
            "body": "Las programaciones usan la hora local de Home Assistant. Las horas guardadas permanecen en formato de 24 horas aunque el panel muestre un reloj de 12 horas."
          },
          "vacationSchedules": {
            "title": "10. Programaciones de vacaciones",
            "bullet3": "Las acciones de inicio y de fin siguen siendo explícitas, también en franjas nocturnas.",
            "warning": "Desactiva o borra Activación manual cuando ya no se necesite una sustitución temporal.",
            "bullet2": "Se puede exigir el modo Vacaciones únicamente cuando la rutina no deba ejecutarse en otros modos de alarma.",
            "bullet1": "Activación manual es una sustitución deliberada y es independiente de la franja de programación calculada.",
            "body": "Las Programaciones de vacaciones ofrecen franjas recurrentes parecidas a fechas para rutinas que deben ejecutarse solo en los días y horas seleccionados."
          },
          "examples": {
            "title": "13. Ejemplos prácticos",
            "bullet1": "Armar ausente cada tarde entre semana con una entrada del Programador de alarma.",
            "bullet2": "Solicitar Armar ausente cuando se cierre un sensor estable de última salida mediante Armado inteligente.",
            "bullet4": "Ejecutar una escena de iluminación a horas fijas parecidas al atardecer mediante una Programación de acciones.",
            "bullet3": "Encender luces seleccionadas cuando la alarma pase a Disparada mediante una Reacción de la alarma.",
            "bullet5": "Usar una Programación de vacaciones para rutinas de aspecto habitado mientras el modo Vacaciones esté activo.",
            "body": "Empieza con una rutina concreta, verifícala y solo entonces añade más condiciones o destinatarios."
          },
          "statusResults": {
            "title": "12. Estados y resultados",
            "bullet1": "Desactivada significa que la regla guardada sigue disponible pero no puede ejecutarse.",
            "bullet2": "Bloqueada u omitida explica por qué no se aplicó ninguna acción solicitada.",
            "bullet4": "Usa el Historial de alarma y el de notificaciones para ver la evidencia relacionada del ciclo de vida y de los envíos.",
            "bullet3": "Un resultado de acción correcto significa que el flujo configurado aceptó la solicitud; revisa el estado del destino en Home Assistant para ver su condición final.",
            "body": "Las filas de las Recetas muestran la habilitación guardada y datos de ejecución como próxima ejecución, última ejecución, último resultado, retardo pendiente, listo, bloqueado, omitido o desactivado."
          },
          "safeTesting": {
            "title": "16. Flujo de pruebas seguras",
            "bullet2": "Usa pruebas de simulación cuando existan y lee cada bloqueo.",
            "bullet1": "Mantén la receta desactivada mientras compruebas los campos y los destinos.",
            "bullet4": "Verifica la hora nocturna, la zona horaria, los límites de modo y el comportamiento tras reinicios.",
            "bullet5": "Habilita la receta final solo cuando su resultado y su historial se entiendan.",
            "bullet3": "En las pruebas con acciones reales, elige un destino inofensivo y vigila el estado y los registros de Home Assistant.",
            "body": "Prueba las rutinas nuevas en una ventana controlada con un destino observable antes de habilitar la ejecución desatendida."
          },
          "actions": {
            "title": "3. Tipos de acción y seguridad",
            "bullet1": "Prefiere los destinos registrados, porque RUBISE puede validarlos y describirlos con claridad.",
            "bullet2": "Los ID de entidad manuales son para destinos que no aparecen en la lista y deben coincidir exactamente con Home Assistant.",
            "warning": "La prueba de una acción manual puede activar un dispositivo real, ejecutar un script o emitir un evento real.",
            "bullet3": "Los datos del evento personalizado deben ser JSON válido y no deben contener PIN, tokens ni credenciales.",
            "body": "Las acciones de las Recetas pueden controlar un destino registrado de Home Assistant, llamar a un servicio compatible, activar una escena o un script, o emitir un evento personalizado."
          },
          "phoneDeparture": {
            "title": "7. Armado por salida del teléfono",
            "bullet3": "El mapa en vivo es solo de diagnóstico y nunca decide si la alarma puede armarse.",
            "bullet2": "Deben cumplirse el enrutado de notificaciones, la actualidad de los datos, la disponibilidad de la zona Casa y las condiciones de No armar.",
            "warning": "La actualización de la ubicación de la app complementaria se hace en la medida de lo posible. Los datos de presencia obsoletos o no disponibles bloquean el armado de forma segura.",
            "body": "Los perfiles de Salida del teléfono usan el estado de persona o de rastreador de dispositivo de Home Assistant como autoridad para las transiciones En casa y Ausente.",
            "bullet1": "Los perfiles pueden supervisar, enviar un aviso de Armado rápido o solicitar el armado automático tras un periodo de gracia.",
            "bullet4": "La Salida del teléfono nunca desarma y no puede cambiar una alarma que ya está armada, pendiente, armándose, disparada, desconocida o no disponible."
          },
          "haAutomations": {
            "title": "2. Recetas y automatizaciones de Home Assistant",
            "bullet1": "Usa Recetas cuando los campos visibles describan toda la rutina.",
            "warning": "Evita ejecutar la misma rutina en ambos sistemas salvo que la ejecución duplicada sea intencionada.",
            "body": "Las Recetas son atajos mantenidos para rutinas habituales de la alarma. No sustituyen a las automatizaciones de Home Assistant.",
            "bullet2": "Usa automatizaciones de Home Assistant para ramificaciones complejas, plantillas, umbrales numéricos, reintentos, cadenas largas de acciones o integraciones que no estén representadas aquí."
          },
          "tests": {
            "title": "11. Comportamiento de pruebas y ejecuciones manuales",
            "body": "Probar no significa lo mismo en todas las áreas de Recetas.",
            "bullet2": "Las pruebas del Programador de alarma siguen el flujo normal de la alarma y pueden cambiar su estado.",
            "bullet3": "Las pruebas de Reacciones de la alarma, Programaciones de acciones y Programaciones de vacaciones ejecutan acciones reales configuradas.",
            "bullet1": "Las pruebas de reglas de Armado inteligente y la comprobación o simulación de Salida del teléfono son simulaciones y no arman.",
            "warning": "Antes de probar, identifica todos los destinos y asegúrate de que las sirenas, las cerraduras, las puertas, la iluminación y los miembros del hogar están preparados."
          },
          "limits": {
            "title": "18. Límites y orientación avanzada",
            "bullet2": "No repiten las programaciones perdidas tras un periodo de inactividad.",
            "bullet4": "Traslada la lógica avanzada a automatizaciones de Home Assistant y mantén un único responsable claro para cada rutina.",
            "body": "Las Recetas priorizan rutinas visibles y predecibles frente a un lenguaje de automatización de propósito general.",
            "bullet1": "No ofrecen plantillas arbitrarias, bucles, grafos de ramificación ni reintentos garantizados.",
            "bullet3": "No deducen la propiedad, no revierten acciones ni se saltan la autorización y las comprobaciones de seguridad de la alarma."
          },
          "connections": {
            "title": "14. Conexiones con el resto de RUBISE",
            "bullet1": "Las etiquetas y la disponibilidad de los modos proceden de Modos.",
            "bullet2": "Las fuentes del Armado inteligente proceden de los Sensores gestionados y su estado actual.",
            "bullet3": "Los resultados y avisos de Salida del teléfono usan los dispositivos y grupos de notificación configurados.",
            "bullet4": "El Historial de alarma explica las transiciones de estado; el Historial de notificaciones explica los intentos de envío y los acuses de recibo.",
            "body": "Las Recetas reutilizan los Modos, Sensores, Usuarios, Notificaciones, destinos de acción, historial y el flujo canónico de la alarma que ya existen."
          },
          "smartArm": {
            "bullet2": "El Armado inteligente es solo de armado y nunca desarma.",
            "bullet1": "Las plantillas son puntos de partida; revisa cada campo generado.",
            "bullet3": "Un retardo pendiente se cancela cuando la regla deja de cumplirse.",
            "warning": "Usa fuentes estables e intencionadas, no sensores que suelen fluctuar o activarse por accidente.",
            "bullet4": "El evaluador de pruebas es una simulación e indica si la regla solicitaría el armado.",
            "body": "El Armado inteligente observa un sensor gestionado configurado y puede solicitar un modo de armado cuando su disparador, retardo, programación, política de PIN, condiciones y pausa entre ejecuciones se cumplen.",
            "title": "6. Disparadores de armado inteligente"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Programador de alarma",
          "reactions": "Reacciones de la alarma",
          "action_schedules": "Programaciones de acciones",
          "vacation_schedules": "Programaciones de vacaciones",
          "smart_arm": "Disparadores de armado inteligente"
        },
        "openAria": "Abrir la ayuda de Recetas",
        "intro": "Descubre las programaciones y acciones de RUBISE centradas en la alarma, elige la herramienta adecuada y prueba los cambios sin sorpresas.",
        "safetyNote": "Algunas pruebas de recetas ejecutan acciones reales y las pruebas del Programador de alarma pueden cambiar el estado de la alarma. Lee la sección de pruebas antes de usar Probar."
      },
      "devices": {
        "related": {
          "mqtt": "Abrir el gestor MQTT",
          "rfBridge": "Abrir RF Bridge",
          "sensors": "Abrir Sensores",
          "recipes": "Abrir Recetas",
          "esphome": "Abrir el gestor de ESPHome",
          "alarmSensors": "Abrir Sensores de alarma",
          "alarmActions": "Abrir Acciones de alarma",
          "eventSources": "Abrir Orígenes de eventos",
          "sensorAlerts": "Abrir las alertas de sensores",
          "notifications": "Abrir Notificaciones",
          "notificationDevices": "Abrir Dispositivos de notificación"
        },
        "title": "Ayuda de Dispositivos",
        "snapshotTabs": {
          "inputs": "Sensores de alarma",
          "outputs": "Acciones de alarma",
          "events": "Orígenes de eventos",
          "mobile": "Dispositivos de notificación"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Casos límite",
            "bullet3": "Fuente duplicada: dos vinculaciones para un mismo sensor físico pueden generar actividad repetida.",
            "bullet5": "Cambio en el esquema de un evento personalizado: actualiza la asignación de campos y vuelve a probar antes de habilitar consecuencias en la alarma.",
            "warning": "Borrar una entidad de Home Assistant no elimina automáticamente todas las referencias de RUBISE a su sensor gestionado o destino de acción.",
            "bullet4": "Entidad restaurada: verifica a quién pertenece la fuente antes de volver a conectarla, para no confundir un espejo interno con una fuente externa.",
            "bullet2": "Dispositivo eliminado: desactiva o borra su registro gestionado de RUBISE tras confirmar que ninguna receta, zona o regla sigue haciendo referencia a él.",
            "bullet1": "Entidad renombrada: actualiza o vuelve a crear la vinculación; el ID de entidad antiguo no pasa automáticamente a ser el nuevo en todos los registros guardados.",
            "body": "Los registros de entidades y las integraciones físicas cambian con el tiempo. RUBISE conserva la configuración guardada, así que las referencias obsoletas requieren una revisión deliberada."
          },
          "alarmSensors": {
            "title": "4. Sensores de alarma",
            "bullet1": "Crear sensor nuevo da a la entidad un nuevo ID de sensor gestionado y un nombre visible.",
            "bullet3": "Elige el tipo de sensor según el comportamiento físico, no solo según el nombre de la entidad.",
            "bullet5": "Tras conectar, verifica en Sensores el estado de activación, los enlaces y la propiedad de la fuente.",
            "bullet4": "Usa solo alerta cuando la actividad deba alimentar las alertas de sensores sin disparar la alarma armada.",
            "example": "Para binary_sensor.front_door, crea un sensor de Puerta, asígnalo a Entrada y prueba las transiciones de cerrado a abierto con la alarma desarmada.",
            "bullet2": "Enlazar con sensor existente asocia la entidad a un registro gestionado que ya representa la misma fuente física.",
            "warning": "No conectes el mismo contacto físico a través de varias fuentes activas, salvo que gestiones deliberadamente los eventos duplicados.",
            "body": "Al conectar un binary_sensor externo se crea o se enlaza un sensor gestionado de RUBISE con un enlace ha_entity_state. El enlace convierte los cambios de estado de Home Assistant en actividad normalizada para las zonas, los modos, el historial y las alertas de sensores."
          },
          "alarmActions": {
            "title": "5. Acciones de alarma",
            "bullet1": "Las luces y los interruptores suelen admitir encender, apagar y alternar.",
            "bullet4": "Las acciones de abrir cerraduras y de sirena se marcan como arriesgadas y pueden requerir confirmación.",
            "bullet3": "Las sirenas pueden exponer tono, duración y volumen; activar una es una prueba real de gran impacto.",
            "example": "Registra una luz del pasillo y usa después una reacción de alarma en Recetas para encenderla solo cuando se produzca Disparada.",
            "warning": "La acción Probar puede llamar al servicio real de Home Assistant. Avisa a los ocupantes y elige un estado inofensivo antes de probar.",
            "bullet5": "Un servicio manual de reserva es avanzado, puede no ser comprobable y debe usar un dominio, un servicio y un ID de entidad exactos.",
            "bullet2": "Los scripts se ejecutan, las escenas se activan, los botones se pulsan, las cerraduras se cierran o abren, y las persianas y cortinas se abren, se cierran o se detienen cuando es compatible.",
            "body": "Acciones de alarma registra los destinos que las Recetas pueden controlar tras eventos o programaciones de la alarma. La detección de capacidades limita cada destino a las acciones que admiten su dominio de Home Assistant y sus indicadores de funciones."
          },
          "eventSources": {
            "title": "6. Orígenes de eventos",
            "example": "Asigna event.doorbell a un sensor gestionado Timbre y acepta solo el tipo de evento de pulsación.",
            "bullet1": "Enlaza cada origen a un sensor gestionado existente o crea un sensor de destino con un nombre claro.",
            "bullet4": "Las asignaciones de inactividad pueden crear un evento de inactividad normalizado aparte cuando el origen lo proporciona.",
            "bullet3": "En los eventos del bus, el ID de sensor asignado es obligatorio; los destinos ausentes o desconocidos se descartan de forma segura.",
            "bullet2": "En las entidades de evento, selecciona los tipos de evento aceptados cuando solo deban contar algunas pulsaciones o gestos.",
            "warning": "Los formatos de datos de los eventos dependen de la integración de origen y pueden cambiar. Haz pruebas tras actualizar esa integración.",
            "body2": "Un origen de eventos externo manual escucha un nombre exacto de evento del bus de Home Assistant y asigna campos seleccionados de los datos al ID de sensor, el nombre, el tipo, el estado y la marca de tiempo.",
            "body": "Una entidad de evento de Home Assistant representa un suceso puntual, como una pulsación de botón o el timbre. RUBISE detecta el cambio de su marca de tiempo y puede filtrar opcionalmente el atributo event_type antes de crear actividad de sensor normalizada."
          },
          "troubleshooting": {
            "title": "15. Solución de problemas",
            "bullet7": "Vista obsoleta: revisa el estado de sincronización y resuelve cualquier cambio sin guardar o conflicto visible.",
            "bullet3": "Entrada inactiva: confirma que la entidad cambia de estado y que el sensor gestionado y la vinculación están habilitados.",
            "bullet2": "Grupo de fuente equivocado: revisa el origen y la vinculación del sensor gestionado en Sensores o en su gestor de fuentes.",
            "bullet5": "Evento ignorado: confirma el nombre exacto del evento, el filtro de tipo de evento, la asignación del ID de sensor y los campos de la carga.",
            "bullet4": "Acción no disponible: revisa el registro de capacidades, los indicadores de funciones, la disponibilidad de la entidad y el servicio exacto.",
            "body": "Sigue la cadena desde la integración de origen hasta el estado en Home Assistant, el descubrimiento de RUBISE, la vinculación guardada, la política y la acción final.",
            "bullet1": "Entidad ausente: actualiza, confirma que existe en Home Assistant y comprueba que su dominio es compatible con la vista de descubrimiento correspondiente.",
            "bullet6": "Notificación ausente: prueba el dispositivo final en Notificaciones y revisa en el Historial de notificaciones si figura como Aceptada, Fallida u Omitida."
          },
          "overview": {
            "title": "1. Qué hace Dispositivos",
            "bullet2": "Acciones de alarma registra las entidades controlables de Home Assistant para las Recetas.",
            "bullet1": "Sensores de alarma conecta las entradas de actividad a la cadena de sensores gestionados.",
            "bullet3": "Orígenes de eventos traduce los eventos puntuales de Home Assistant en actividad de sensores gestionados.",
            "bullet4": "Dispositivos de notificación registra servicios notify móviles, servicios notify manuales o destinos de eventos personalizados de Home Assistant.",
            "example": "Un contacto de puerta puede descubrirse aquí, conectarse como sensor de alarma, asignarse a una zona y evaluarse después según los modos de armado activados.",
            "body": "Dispositivos descubre las entidades compatibles que ya existen en Home Assistant y ayuda a conectarlas a RUBISE. No sustituye a la integración propietaria del dispositivo físico.",
            "body2": "Tras la incorporación, gestiona los registros de sensores de alarma en Sensores, las acciones en Recetas, el enrutado de notificaciones en Notificaciones y el hardware propio de cada fuente en el gestor MQTT, RF Bridge o el gestor de ESPHome."
          },
          "notificationDevices": {
            "title": "7. Dispositivos de notificación",
            "bullet3": "Los destinos de entidades notify llaman a una entidad notify.* descubierta mediante la vía de acción notify compatible. Son útiles para integraciones que exponen entidades en lugar de servicios individuales.",
            "bullet5": "Las salidas de eventos lanzan un evento de Home Assistant configurado, con un sobre acotado y versionado, para automatizaciones y puentes externos; no son dispositivos push.",
            "warning": "Que Home Assistant acepte una llamada a un servicio notify no demuestra que un teléfono mostrara el mensaje ni que una persona lo leyera. En los demás tipos de destino, la aceptación solo confirma igualmente que Home Assistant aceptó la solicitud del servicio, de la acción o del evento.",
            "bullet1": "Los destinos de la app móvil usan los servicios notify.mobile_app_* y pueden admitir acciones, comportamiento de envío propio de la plataforma y eventos de acuse de Companion.",
            "bullet4": "Los destinos de servicios notify heredados conservan la compatibilidad con servicios notify instalados que no se pueden representar como entidad notify.",
            "bullet2": "Los destinos de push del navegador HTML5 usan el servicio notify HTML5 de Home Assistant. El estado del navegador y de los permisos afecta al envío; los acuses exclusivos de Companion y las acciones móviles no están disponibles.",
            "example": "Descubre aquí un teléfono Companion, un destino de navegador HTML5 o una entidad notify; configura y prueba el destino y abre Notificaciones solo cuando necesites grupos, rutas de eventos, plantillas o el historial.",
            "body": "Dispositivos de notificación registra destinos de envío con un único modelo compartido de RUBISE. Los destinos compatibles incluyen los servicios de la RUBISE App y de la app Companion, el push del navegador HTML5, las entidades notify, los servicios notify heredados y las salidas de eventos de Home Assistant. El registro no añade automáticamente un destino a todas las reglas de notificación.",
            "bullet8": "Usa el flujo de prueba del destino e inspecciona su transporte, la política efectiva y el resultado del acuse antes de confiar en el enrutado de alarma, de SOS o de alertas de sensores.",
            "bullet7": "Configura aquí cada destino: la activación, el idioma, el comportamiento predeterminado y por gravedad, la sustitución del volumen, los acuses, el escalado y los diagnósticos de plataforma usan la configuración canónica de Notificaciones.",
            "bullet6": "El descubrimiento automático registra los metadatos de propiedad de Home Assistant y evita fusionar en silencio destinos que solo tienen nombres parecidos.",
            "body2": "Cada destino declara sus capacidades. RUBISE mantiene coherentes el enrutado, el idioma, las plantillas, los grupos y el historial, y solo activa las funciones que el transporte seleccionado puede admitir con seguridad.",
            "bullet12": "Los grupos, el enrutado de eventos, las plantillas, la propiedad de la política de escalado y el historial de envíos permanecen en Notificaciones. Esta página edita el registro del destino sin duplicar esos almacenes.",
            "bullet10": "Los destinos de navegador HTML5 incluyen guía de reparación, nueva comprobación, recarga de la integración, prueba y sustitución explícita. Que el servicio acepte la llamada no demuestra que el navegador mostrara la notificación.",
            "bullet9": "Para un dispositivo Companion personal, asigna un único usuario de RUBISE y revisa la aprobación segura, la alternativa por PIN, la política predeterminada de acciones protegidas, las sustituciones por acción y la disponibilidad. Los dispositivos compartidos o solo de notificación no pueden suplantar a un usuario.",
            "bullet11": "Quitar de RUBISE es reversible y evita que se vuelva a descubrir. Restaurar devuelve el destino desactivado; actívalo de forma deliberada tras revisar las rutas recuperadas. La eliminación permanente conserva las reglas de supresión del ciclo de vida que documenta RUBISE."
          },
          "examples": {
            "title": "12. Ejemplos habituales de configuración",
            "bullet4": "Luz de alarma: registra una luz y añade una reacción Disparada en Recetas.",
            "bullet1": "Contacto de puerta: conecta binary_sensor.entry_door, elige Puerta, asígnalo a Entrada y configura un retardo de entrada.",
            "bullet5": "Evento de timbre: asigna una entidad de evento a una fuente gestionada y usa un flujo de solo notificación.",
            "body": "Empieza con una entrada y una salida inofensiva, verifica todo el recorrido y después añade más dispositivos.",
            "bullet2": "Movimiento: conecta un sensor binario de movimiento, asígnalo a Interior y activa esa zona solo en los modos adecuados.",
            "example": "Prueba la fuente en Home Assistant, conéctala en Dispositivos, verifícala en Sensores, asígnale su política y, por último, haz una prueba controlada de extremo a extremo.",
            "bullet3": "Aviso de fuga: conecta un sensor binario de humedad y usa Alertas de sensores o el comportamiento de solo alerta cuando nunca deba disparar la alarma antirrobo."
          },
          "discovery": {
            "title": "2. Descubrimiento y propiedad",
            "bullet1": "Los sensores propiedad de MQTT se gestionan en el gestor MQTT.",
            "bullet2": "Los sensores de RF Bridge, integrados o externos, se gestionan en RF Bridge.",
            "bullet3": "Los enlaces de entidades de Home Assistant y los registros gestionados personalizados se gestionan en Sensores.",
            "bullet4": "Los espejos creados por RUBISE se agrupan aparte para no conectarlos una segunda vez.",
            "bullet5": "El descubrimiento no quita la propiedad a la integración de Home Assistant que creó una entidad.",
            "warning": "No enlaces un espejo de RUBISE de vuelta a RUBISE. Usa la acción de gestión de la fuente que aparece junto a la fila.",
            "example": "Un sensor binario de RF Bridge integrado es solo informativo en Dispositivos, porque su sensor gestionado emparejado ya existe en RF Bridge y en Sensores.",
            "body": "Actualizar lee los estados en vivo de Home Assistant y los metadatos del registro. RUBISE clasifica las fuentes gestionadas a partir del origen y de los datos de enlace guardados antes de recurrir a metadatos de entidad de menor confianza."
          },
          "safeTesting": {
            "title": "14. Lista de comprobación para pruebas seguras",
            "bullet1": "Verifica primero el estado o evento de la entidad de origen en Home Assistant.",
            "bullet4": "En las notificaciones, envía a un dispositivo de prueba antes de probar grupos.",
            "bullet2": "Conecta un dispositivo y confirma su registro gestionado y a quién pertenece la fuente.",
            "bullet6": "Revisa después el Historial de alarma, el Historial de notificaciones y los diagnósticos de la fuente.",
            "bullet3": "En las acciones, elige un estado de destino inofensivo y evita desbloquear, hacer sonar la sirena o ejecutar scripts destructivos.",
            "body": "Prueba con la alarma desarmada, con las personas avisadas y con un método de desarme conocido a mano.",
            "warning": "El diálogo de Ayuda de Dispositivos es de solo lectura, pero los controles de prueba de otras secciones pueden ejecutar llamadas reales a servicios.",
            "bullet5": "En las entradas de alarma, arma un modo controlado, deja correr el retardo previsto y desarma antes de que escale."
          },
          "compatibility": {
            "title": "3. Entidades de Home Assistant compatibles",
            "bullet2": "Los orígenes de eventos usan entidades event.*; los orígenes de eventos externos también pueden escuchar un evento con nombre del bus de Home Assistant.",
            "bullet1": "La clase de dispositivo de Home Assistant cambia el significado y la presentación, pero no demuestra que un sensor sea seguro para usarlo en la alarma.",
            "bullet3": "Las entidades no disponibles y desconocidas siguen visibles para diagnosticarlas, pero no debe confiarse en ellas hasta que su integración propietaria funcione bien.",
            "example": "Un sensor de temperatura numérico no es una entrada de alarma por sí mismo. Crea en Home Assistant un ayudante Umbral o un sensor binario de plantilla y conecta después ese sensor binario.",
            "body2": "El descubrimiento automático de acciones lista entidades light, switch, button, select, number, script, scene y siren. El registro de capacidades también puede modelar destinos lock, cover, fan, input_boolean y media_player cuando se registran mediante flujos compatibles o manuales.",
            "body": "El descubrimiento de entradas de alarma acepta entidades binary_sensor. Reconoce las clases de dispositivo de puerta, apertura, movimiento, ventana, puerta de garaje, presencia, humo, humedad, vibración, gas, monóxido de carbono, manipulación, cerradura, sonido, problema, seguridad y batería, mientras que los demás sensores binarios quedan disponibles para una revisión manual deliberada."
          },
          "manualFallbacks": {
            "title": "8. Altas manuales y alternativas",
            "bullet1": "Añadir sensor de alarma manual acepta el ID exacto de una entidad binary_sensor.",
            "bullet4": "Los orígenes de eventos manuales exigen un nombre de evento exacto y asignaciones de campos explícitas.",
            "bullet2": "Los destinos de acción manuales exigen una vía exacta de entidad o de servicio y deben probarse con prudencia.",
            "bullet3": "Los servicios notify manuales omiten el prefijo notify. cuando así es como el formulario describe el ID del servicio.",
            "warning": "No pegues nunca tokens de acceso, contraseñas, PIN, valores de llaveros, secretos de webhooks ni credenciales del broker en nombres o datos de eventos.",
            "bullet5": "Una entrada manual sigue dependiendo de la integración de Home Assistant propietaria y puede quedar no disponible si esa entidad o ese servicio cambia de nombre.",
            "example": "Si hay instalado un servicio notify compatible pero no se descubre, añade su servicio notify exacto y envía una prueba de bajo riesgo en Notificaciones.",
            "body": "Las altas manuales existen para entidades o servicios que el descubrimiento seguro no puede clasificar. Exigen identificadores exactos y no se saltan la validación normal."
          },
          "statesTesting": {
            "title": "11. Estados, disponibilidad y pruebas",
            "bullet2": "Comprueba que las entidades de evento se actualizan con cada pulsación o gesto previsto.",
            "bullet4": "Comprueba que los servicios de notificación están habilitados y prueba cada dispositivo final resuelto.",
            "bullet5": "Repite las pruebas tras renombrar entidades, recargar integraciones, actualizar el firmware o cambiar el registro.",
            "bullet1": "Antes de conectar los sensores binarios, comprueba en las Herramientas para desarrolladores de Home Assistant que cambian entre apagado y encendido.",
            "bullet3": "Comprueba que los destinos de acción exponen la acción compatible esperada y revisa las advertencias antes de probar.",
            "example": "Una puerta que aparece como no disponible debe repararse en su integración de origen antes de probar los modos de la alarma.",
            "body": "El estado de las entidades de Home Assistant son datos operativos en tiempo real. RUBISE no hace fiable una entidad no disponible solo por registrarla."
          },
          "limits": {
            "title": "16. Límites y orientación avanzada de Home Assistant",
            "bullet1": "En este flujo de Dispositivos, solo las entidades binary_sensor son entradas directas de la alarma.",
            "bullet3": "Los recursos de eventos personalizados y de servicios manuales exigen conocimientos avanzados de Home Assistant.",
            "bullet4": "Usa los ayudantes Umbral o Plantilla de Home Assistant para normalizar los datos no compatibles antes de que lleguen a RUBISE.",
            "bullet5": "Usa MQTT Manager, RF Bridge o ESPHome Manager para la configuración y los diagnósticos específicos de cada fuente.",
            "bullet2": "El descubrimiento se basa en dominios y no garantiza que un dispositivo físico sea adecuado para seguridad.",
            "bullet6": "RUBISE no repara la cobertura de radio, el envío de notificaciones push al móvil, el firmware de los dispositivos ni las integraciones de Home Assistant no disponibles.",
            "example": "Deja las transformaciones complejas en ayudantes o automatizaciones de Home Assistant y expón a RUBISE un sensor binario, un evento o un contrato de servicio pequeño y estable.",
            "body": "Dispositivos ofrece intencionadamente una incorporación segura, no un editor universal de entidades ni un creador de automatizaciones. Home Assistant sigue siendo responsable de las integraciones, los ayudantes, las plantillas, los cambios en el registro de entidades y la disponibilidad de los servicios."
          },
          "unsupportedData": {
            "title": "10. Hacer compatibles los datos no admitidos",
            "bullet3": "Asigna una clase de dispositivo de sensor binario adecuada para que Home Assistant presente el encendido y el apagado de forma significativa.",
            "bullet1": "Usa un ayudante Umbral cuando un sensor numérico deba activarse por encima o por debajo de un límite.",
            "bullet2": "Usa un sensor binario de plantilla para condiciones que impliquen varias entidades o estados no estándar.",
            "bullet4": "Usa delay_on o delay_off en un sensor binario de plantilla cuando el ruido de la fuente requiera una estabilización intencionada.",
            "warning": "RUBISE usa el estado del sensor binario que recibe. Un umbral o una plantilla incorrectos pueden causar falsas alarmas u ocultar una condición real.",
            "body": "Las entradas de alarma de RUBISE son fuentes de actividad binarias. Convierte los datos numéricos, de texto o compuestos en un sensor binario de Home Assistant con significado antes de conectarlos.",
            "example": "Patrón actual de YAML de Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\\\"sensor.freezer_temperature\\\") | float(0) > -10 }}'; device_class: problem. Prefiere el ayudante Umbral cuando basta con un único umbral numérico."
          },
          "customEvents": {
            "title": "9. Salidas de eventos y automatizaciones de compatibilidad",
            "bullet1": "Usa un nombre de evento estable en minúsculas que cumpla las reglas de validación del proyecto y documenta el oyente que lo gestiona.",
            "bullet3": "La salida mínima omite el detalle opcional para integraciones que solo necesitan el contexto de enrutado y de resultado; la salida estándar aporta los campos normales de resolución segura de problemas.",
            "bullet4": "Los consumidores de eventos deben validar la versión del esquema y los campos antes de actuar, e ignorar los campos que no entiendan.",
            "example": "Crea un destino de salida de eventos, escucha su evento en una automatización de Home Assistant, valida la versión del sobre y reenvía solo los campos que necesite el destino.",
            "warning": "No reenvíes el sobre completo del evento a un sistema no fiable. Incluso el contexto de notificación redactado puede revelar información del hogar, de la alarma, de incidentes o de destinatarios.",
            "bullet2": "El sobre canónico está versionado y acotado. Identifica el evento, la categoría, la instantánea del destino, el contenido generado, la política, el contexto seguro y la marca de tiempo, sin exponer secretos de acciones ejecutables.",
            "body": "Las salidas de eventos permiten que RUBISE emita un evento del bus de Home Assistant para una automatización o un puente de compatibilidad. Usan el mismo modelo de enrutado de notificaciones, pero no llaman a un teléfono, a un navegador ni a un servicio notify.",
            "bullet5": "Mantén los consumidores idempotentes, porque los reinicios, los reintentos o los eventos duplicados de origen pueden afectar a los flujos externos.",
            "body2": "Elige el modo directo para el nombre de evento configurado o el modo compartido para un evento de salida común de RUBISE. Los ajustes estándar y mínimo controlan cuánto contexto seguro se incluye."
          }
        },
        "openAria": "Abrir la ayuda de Dispositivos",
        "snapshot": {
          "notifications": "Destinos de notificaciones",
          "current": "Vista actual de Dispositivos",
          "inputs": "Sensores binarios descubiertos",
          "events": "Entidades de evento descubiertas",
          "outputs": "Entidades de acción descubiertas"
        },
        "intro": "Aprende cómo RUBISE descubre las entidades de Home Assistant y conecta sensores de alarma, destinos de acciones, fuentes de eventos y destinos de notificaciones.",
        "safetyNote": "Dispositivos es un centro de incorporación. Conectar una entidad cambia la configuración de RUBISE, pero esta guía de solo lectura nunca guarda, prueba ni controla un dispositivo."
      },
      "sensors": {
        "related": {
          "modes": "Abrir Modos",
          "rfBridge": "Abrir RF Bridge",
          "sos": "Abrir SOS / Coacción",
          "zones": "Abrir Zonas",
          "sensorAlerts": "Abrir las alertas de sensores",
          "history": "Abrir el historial de alarmas",
          "mqttDiagnostics": "Abrir el diagnóstico de MQTT",
          "recipes": "Abrir los disparadores de armado inteligente",
          "mqtt": "Abrir los ajustes de sensores MQTT",
          "devices": "Abrir los sensores de alarma de Dispositivos"
        },
        "title": "Ayuda de Sensores",
        "sections": {
          "bestPractices": {
            "title": "Buenas prácticas",
            "body": "Prefiere una identidad explícita, una única fuente de verdad y valores predeterminados prudentes.",
            "bullet2": "Evita reenviar los espejos de compatibilidad a la cadena de la que proceden.",
            "bullet4": "Mantén las fuentes desconocidas o no disponibles fuera de los modos protegidos hasta verificarlas.",
            "bullet5": "Documenta las dependencias de zonas, modos, alertas, SOS y recetas antes de eliminar un sensor.",
            "bullet1": "Usa ID estables y nombres descriptivos que identifiquen la ubicación física y la finalidad.",
            "bullet3": "Rechaza las entradas de alarma retenidas y valida las fuentes MQTT o de eventos en una red de confianza."
          },
          "troubleshooting": {
            "title": "Solución de problemas",
            "body": "Sigue los fallos desde el transporte de la fuente hasta la identidad, la asignación, la política y el resultado final de la alarma.",
            "bullet6": "Duplicados inesperados: revisa si hay varios enlaces, reenvío de eventos de compatibilidad y entidades espejo.",
            "bullet5": "Discrepancia de RF: revisa el protocolo y el código emparejados y cualquier colisión entre compatibilidad integrada y externa.",
            "bullet4": "Entidad de HA ignorada: confirma que la entidad sigue existiendo, está disponible y entró en un estado activo configurado.",
            "bullet2": "Aparece la fila pero no suena la alarma: comprueba el estado de activación, la colocación solo de alerta, la zona, el modo actual, la asignación del evento y el estado de la alarma.",
            "bullet3": "MQTT ignorado: revisa que la suscripción esté lista, el indicador retain, la asignación exacta de texto, la ruta JSON, el ID de sensor compartido y el motivo del diagnóstico.",
            "bullet1": "No aparece ninguna fila: confirma que el gestor de la fuente está activado, suscrito o a la escucha, y que usa el topic, la entidad, el código o el tipo de evento esperados."
          },
          "sources": {
            "title": "Propiedad de la fuente",
            "bullet3": "Entidad de HA: Home Assistant es el propietario de la entidad de origen; RUBISE observa su estado mediante un enlace.",
            "bullet4": "Personalizado: RUBISE o una integración externa se encarga de la entrega de eventos de una identidad creada manualmente.",
            "bullet5": "No gestionado: hay actividad sin un registro gestionado canónico y no se considera de confianza automáticamente.",
            "bullet1": "RF Bridge integrado: RF Bridge se encarga del emparejamiento y de los metadatos de radio; el gestor de sensores refleja la identidad gestionada.",
            "bullet6": "Normalización de eventos externos: una asignación traduce un evento elegido de Home Assistant a un evento de sensor gestionado.",
            "bullet2": "MQTT: el gestor MQTT se encarga de las suscripciones y del transporte de los datos; el enlace de Sensores asigna esos datos a eventos normalizados.",
            "body": "La etiqueta de la fuente indica qué subsistema se encarga del descubrimiento y del transporte. El gestor de sensores se encarga de la identidad compartida y de la política de alarma."
          },
          "ha": {
            "title": "Sensores de entidades de Home Assistant",
            "bullet3": "Elige estados activos que coincidan con el dominio y la clase de dispositivo reales de la entidad.",
            "bullet1": "Usa Dispositivos -> Sensores de alarma para descubrir y conectar las entidades binary_sensor compatibles.",
            "bullet4": "No enlaces un espejo de compatibilidad creado por RUBISE de vuelta a la misma cadena de sensores.",
            "body": "Los enlaces de entidades de Home Assistant observan una entidad existente y traducen los estados activos configurados a eventos de RUBISE.",
            "bullet2": "La entidad de origen sigue siendo propiedad de Home Assistant; si se elimina allí, el enlace de RUBISE queda no disponible hasta que se repare o se quite."
          },
          "zonesModes": {
            "title": "Zonas y modos de armado",
            "bullet2": "Mover un sensor cambia las reglas de modo a nivel de zona que se le aplican.",
            "bullet3": "Las excepciones de sensores específicas de un modo pueden prevalecer sobre el comportamiento general de la zona.",
            "bullet1": "Los sensores nuevos pueden empezar en Sin asignar hasta que los coloques de forma deliberada.",
            "body": "Las zonas agrupan los sensores por área o finalidad. Los modos de armado deciden qué zonas y qué excepciones de sensores quedan protegidas.",
            "bullet4": "Revisa la política de retardo de entrada y de disparo instantáneo tras cambiar la zona de un sensor de puerta, de perímetro o de interior."
          },
          "edgeCases": {
            "title": "Casos límite importantes",
            "bullet2": "Una entidad de Home Assistant no disponible no puede aportar una transición reciente.",
            "bullet3": "Un mensaje MQTT retenido puede recibirse y rechazarse de forma intencionada.",
            "bullet1": "Un sensor desactivado puede conservar historial antiguo, pero no participa con normalidad.",
            "bullet5": "Eliminar y volver a crear un ID representa una instancia de sensor nueva aunque se reutilice el ID visible.",
            "body": "Una fuente puede estar en buen estado mientras su enlace o su política impiden un resultado de alarma, y también puede ocurrir lo contrario.",
            "bullet4": "Dos enlaces para una misma identidad pueden generar actividad duplicada, salvo que la fuente aporte ID de evento estables o un comportamiento de pausa."
          },
          "security": {
            "title": "Seguridad y privacidad",
            "bullet1": "Usa MQTT autenticado, acceso de red acotado, topics exactos y mensajes de seguridad no retenidos.",
            "bullet4": "Aplica el mínimo privilegio a las integraciones externas y desactiva una fuente comprometida antes de investigarla.",
            "bullet2": "Protege las ediciones de sensores, la eliminación, las asignaciones de eventos externos y los ajustes de fuentes con la política actual del bloqueo de configuración.",
            "bullet3": "Los diagnósticos normales no deben exponer datos sin procesar, credenciales, PIN, llaveros, secretos de webhooks ni coordenadas.",
            "body": "Las entradas de los sensores pueden iniciar acciones de seguridad, así que los transportes y el acceso a la configuración deben tratarse como superficies de control de confianza.",
            "warning": "Un transporte de confianza no hace fiable cada ID de sensor entrante. La identidad y la política deben seguir configurándose de forma deliberada."
          },
          "useCases": {
            "title": "Patrones de configuración habituales",
            "body": "Elige una vía clara de propiedad para cada fuente física.",
            "bullet5": "Integración de eventos de terceros: asignación de eventos externos a un ID gestionado estable.",
            "bullet2": "PIR de interior: asignación de movimiento activo/inactivo con agrupación de actividad para un historial legible.",
            "bullet4": "Dispositivo MQTT existente: enlace a un topic exacto por sensor con los mensajes retenidos desactivados.",
            "bullet1": "Contacto de puerta: asignación con estado abierto/cerrado, zona de entrada o de perímetro y retardo de entrada opcional.",
            "bullet3": "Sensor de humo o de agua: asignación explícita de detectado/reposo, alertas centradas en la seguridad y participación en la alarma elegida con cuidado."
          },
          "custom": {
            "title": "Sensores gestionados personalizados",
            "bullet3": "La integración externa sigue siendo responsable de una entrega fiable y de la deduplicación.",
            "bullet1": "Un sensor personalizado sin enlace permanece inerte hasta que una inyección o una integración envía actividad.",
            "warning": "La inyección manual es una prueba operativa y puede disparar la alarma cuando la política vigente lo permita.",
            "bullet2": "Mantén el mismo ID de sensor durante toda la vida de una fuente física para que las zonas, el historial y las reglas sigan siendo coherentes.",
            "body": "Un sensor personalizado es una identidad gestionada estable para pruebas manuales o para una integración externa que no usa un gestor de fuentes integrado."
          },
          "overview": {
            "title": "Qué hace el gestor de sensores",
            "bullet3": "El historial de actividad por sí solo no hace que una fuente desconocida sea de confianza ni pueda activar la alarma.",
            "bullet2": "RF Bridge, MQTT, las entidades de Home Assistant, las integraciones personalizadas y los eventos externos entran todos en una misma cadena normalizada de sensores.",
            "bullet1": "Un sensor gestionado tiene un ID de sensor estable, un nombre visible, un tipo, un estado de activación, metadatos de la fuente, enlaces y contexto de política.",
            "body": "El gestor de sensores es el registro canónico de la identidad de los sensores y de la política de alarma. Las secciones de fuentes son vistas de los mismos registros gestionados, no bases de datos de sensores independientes."
          },
          "controls": {
            "title": "Qué cambian los controles",
            "warning": "Inyectar actividad usa la cadena real de sensores. Úsalo solo para una prueba deliberada.",
            "bullet2": "Restablecer estadísticas borra los contadores derivados, no el sensor gestionado ni su configuración.",
            "bullet4": "Eliminar tiene en cuenta la fuente y, tras la confirmación, quita el registro gestionado y las referencias propias.",
            "body": "Editar cambia los campos de identidad y de política. Los controles de enlace cambian la forma en que una fuente llega a esa identidad.",
            "bullet3": "Borrar el historial elimina la actividad registrada según las salvaguardas de mantenimiento, no la definición del sensor.",
            "bullet1": "Activar o desactivar controla si el sensor participa en el procesamiento normal; no borra el historial."
          },
          "mqtt": {
            "title": "Sensores y enlaces MQTT",
            "bullet4": "Los mensajes de seguridad retenidos se rechazan de forma predeterminada para evitar su repetición tras un reinicio.",
            "bullet3": "Los topics compartidos pueden exigir un ID de sensor coincidente para que cada mensaje llegue solo a su enlace previsto.",
            "warning": "No publiques nunca comandos, credenciales, lecturas de llaveros ni eventos de sensores de alarma activos con el indicador retain de MQTT.",
            "bullet1": "Un enlace por sensor se suscribe a un único topic exacto no reservado y asigna los valores de texto o JSON configurados.",
            "bullet2": "Las asignaciones de texto son exactas y distinguen mayúsculas de minúsculas de forma predeterminada. Las rutas JSON son rutas de propiedades sencillas separadas por puntos, no expresiones JSONPath completas.",
            "bullet5": "Los datos mal formados, sin asignar, incoherentes, retenidos o de topics sin suscripción no disparan la alarma; consulta el diagnóstico de MQTT para ver el motivo seguro.",
            "body": "MQTT puede entregar eventos de sensor genéricos normalizados o datos de estado sencillos por sensor. Ambas vías entran en la cadena normal de sensores gestionados."
          },
          "unmanaged": {
            "title": "Fuentes de actividad no gestionadas",
            "bullet2": "Promueve una fuente solo después de identificar su origen, su tipo y la zona prevista.",
            "bullet1": "Se pueden ver para revisarlas y diagnosticarlas, pero no se consideran de confianza como sensores de alarma normales.",
            "bullet3": "Las políticas de promoción automática deberían limitarse a transportes de confianza y a eventos normalizados bien formados.",
            "body": "Las filas no gestionadas han aparecido en la actividad o en las estadísticas, pero aún no tienen un registro de sensor gestionado canónico.",
            "warning": "Un ID desconocido puede ser ruido, una integración desactualizada o una fuente de eventos no fiable. Investígalo antes de promoverlo."
          },
          "externalEvents": {
            "title": "Normalización de eventos externos",
            "bullet3": "La vista previa valida la asignación sin enviar un evento de alarma.",
            "bullet4": "El tratamiento de sensores desconocidos determina si una identidad nueva se ignora, se revisa o se promueve.",
            "warning": "Normaliza solo eventos de integraciones de confianza. De lo contrario, un evento de Home Assistant podría convertirse en una entrada de alarma.",
            "bullet2": "Usa un ID de sensor estático para una fuente dedicada, o una ruta dinámica para un flujo de eventos de confianza con varios sensores.",
            "body": "Una asignación de eventos externos escucha un tipo de evento de Home Assistant y convierte sus campos en un evento de sensor de RUBISE normalizado.",
            "bullet1": "Configura el tipo de evento y las rutas de propiedad del ID de sensor y del evento; el nombre, el tipo, el estado y la marca de tiempo son opcionales."
          },
          "testing": {
            "title": "Añadir y probar un sensor con seguridad",
            "bullet4": "Mantén disponible un método de desarmado autorizado durante cada prueba real de la alarma.",
            "warning": "Las herramientas de vista previa no modifican nada; Inyectar actividad y los eventos reales de la fuente sí.",
            "bullet1": "Usa primero el emparejamiento RF, el diagnóstico de MQTT, el estado de la entidad de Home Assistant o la propia prueba de la integración de origen.",
            "bullet2": "Confirma el ID gestionado, el tipo, el estado de activación, la zona, la participación en los modos y la asignación esperada de activo/reposo.",
            "bullet3": "Haz la primera prueba de actividad física con la alarma desarmada y verifica el historial antes de probar un modo armado controlado.",
            "body": "Empieza por quien gestiona la fuente, crea o descubre la identidad, verifica su enlace y confirma la política antes de una prueba con la alarma armada."
          },
          "pipeline": {
            "title": "La cadena normalizada de eventos",
            "bullet4": "Un evento normalizado puede actualizar el estado y el historial sin disparar la alarma.",
            "bullet1": "El transporte de la fuente recibe un evento y lo resuelve a la identidad de un sensor gestionado.",
            "bullet2": "El tipo del sensor y el evento asignado determinan el comportamiento de activo, inactivo, abierto, cerrado, detectado o en reposo.",
            "bullet3": "El estado de activación, la colocación solo de alerta, la pertenencia a una zona, la política del modo, el retardo de entrada y otras salvaguardas deciden el resultado.",
            "body": "RUBISE traduce cada fuente compatible a un evento de sensor normalizado antes de aplicar las reglas de sensor, zona, modo y alarma."
          },
          "identity": {
            "title": "Identidad del sensor e ID estables",
            "bullet1": "Cambiar un nombre visible no cambia el ID del sensor.",
            "bullet3": "La eliminación gestionada real quita las referencias propias y libera el ID para reutilizarlo de forma deliberada.",
            "warning": "No codifiques PIN, llaveros, credenciales, coordenadas ni otros secretos en los ID o nombres de los sensores.",
            "bullet2": "Varios enlaces pueden alimentar la misma identidad gestionada cuando representan el mismo sensor físico.",
            "body": "El ID del sensor es el contrato interno de RUBISE entre enlaces, zonas, modos, historial, alertas, recetas e integraciones."
          },
          "states": {
            "title": "Tipos, estados y eventos de los sensores",
            "bullet1": "Las fuentes de puerta, contacto y ventana normalmente se asignan a abierto y cerrado.",
            "bullet4": "Los tipos desconocidos se tratan con cautela hasta que se configure su significado.",
            "bullet3": "El humo, el monóxido de carbono, el agua y la vibración deben usar asignaciones explícitas de detectado/reposo o de mojado/seco.",
            "bullet5": "Los eventos de mandos y de botones requieren una política explícita antes de poder solicitar acciones de alarma, de SOS o de recetas.",
            "bullet2": "Las fuentes de movimiento y PIR normalmente se asignan a activo e inactivo; la actividad repetida puede agruparse en pantalla sin retrasar el primer evento de alarma.",
            "body": "El tipo de sensor da significado a los eventos. Las puertas y los contactos tienen estado; el movimiento, la vibración, el humo, el agua y los mandos pueden usar semánticas distintas de activo y reposo."
          },
          "sosRecipes": {
            "title": "SOS, recetas y mandos",
            "bullet3": "A los sensores de mando y de botón conviene asignarles una única finalidad clara para evitar acciones duplicadas.",
            "body": "Las fuentes de emergencia y los disparadores de automatización usan políticas explícitas sobre la identidad del sensor gestionado.",
            "bullet1": "Las fuentes de SOS / Coacción se configuran por separado y pueden ser solo de emergencia o participar también en la alarma.",
            "warning": "Prueba las entradas de emergencia y de automatización solo después de avisar a todas las personas que puedan recibir notificaciones o acciones de hardware.",
            "bullet2": "Los disparadores de armado inteligente pueden solicitar el armado por la cadena normal de la alarma; nunca se saltan sus reglas de estado ni de autorización."
          },
          "history": {
            "title": "Historial, estadísticas y mapa de calor",
            "bullet4": "El historial de alarmas registra los resultados de la alarma, no todos los mensajes a nivel de transporte.",
            "bullet3": "Los diagnósticos de RF y los registros de fuentes pueden conservar el contexto de transporte por separado del historial normal de sensores.",
            "bullet2": "Restablecer estadísticas, borrar el historial de actividad, limpiar el mapa de calor y la eliminación gestionada son operaciones distintas.",
            "bullet1": "La agrupación de actividad solo cambia la presentación; el primer evento normalizado sigue llegando de inmediato a la evaluación de la alarma.",
            "body": "La actividad de los sensores alimenta la actividad reciente, el historial de sensores, las estadísticas, el análisis del mapa de calor y el contexto de los incidentes de alarma."
          },
          "rf": {
            "title": "Sensores RF integrados y externos",
            "warning": "Confirma el protocolo, el código, el tipo de sensor y la zona antes de probar una fuente RF con la alarma armada.",
            "bullet3": "Los eventos de compatibilidad externos son solo de salida y nunca se aceptan de vuelta en RUBISE como observaciones RF.",
            "bullet4": "Eliminar un sensor RF integrado quita su registro emparejado de RF Bridge a través del gestor propietario.",
            "bullet1": "Edita aquí el nombre o el tipo gestionado; los metadatos RF integrados se sincronizan de vuelta con el registro emparejado.",
            "bullet2": "Los sensores binarios RF opcionales de Home Assistant son espejos de compatibilidad, no una segunda fuente que deba reenviarse a RUBISE.",
            "body": "Empareja y diagnostica los sensores integrados de 433 MHz en RF Bridge. El registro emparejado se refleja en el gestor de sensores con el mismo ID de sensor estable."
          },
          "alerts": {
            "title": "Alertas de sensores y sensores solo de alerta",
            "bullet2": "La actividad solo de alerta puede aparecer igualmente en el historial y en los diagnósticos del sensor.",
            "bullet3": "Los horarios, las pausas entre alertas, los destinos y el comportamiento de envío pertenecen a la regla de alertas de sensores.",
            "warning": "Mover un sensor protegido a solo de alerta lo quita del disparo de la alarma en todos los modos.",
            "body": "Las alertas de sensores pueden avisar de la actividad de un sensor con independencia del ciclo de vida principal de la alarma.",
            "bullet1": "La zona oculta solo de alerta mantiene un sensor disponible para las alertas de sensores y lo excluye del disparo normal de la alarma."
          }
        },
        "snapshot": {
          "managed": "Sensores gestionados",
          "enabled": "Sensores activados",
          "alertOnly": "Sensores solo de alerta",
          "unassigned": "Sensores sin asignar",
          "externalMappings": "Asignaciones de eventos externos",
          "unmanaged": "Fuentes de actividad no gestionadas"
        },
        "intro": "Comprende la identidad de los sensores, la propiedad de las fuentes, los enlaces, la participación en la alarma, las pruebas y la eliminación segura en RUBISE Home Alarm.",
        "safetyNote": "Los cambios en los sensores pueden alterar qué dispara la alarma. Revisa la zona, el estado de activación, los enlaces y la participación en los modos del sensor antes de confiar en él."
      },
      "cameras": {
        "snapshot": {
          "managed": "Cámaras gestionadas",
          "alerts": "Canales con alertas activadas",
          "alarm": "Canales con alarma activada"
        },
        "related": {
          "sensors": "Abrir Sensores",
          "zones": "Abrir Zonas",
          "modes": "Abrir Modos",
          "alerts": "Abrir las alertas de sensores",
          "cameras": "Abrir Cámaras"
        },
        "sections": {
          "testing": {
            "title": "Pruebas",
            "bullet1": "La prueba no suprime el procesamiento de alarmas en producción. Haz las pruebas con cuidado mientras la alarma está armada.",
            "bullet2": "Revisa la última detección, la disponibilidad de la fuente, la profundidad de la cola y el estado de reconexión ONVIF.",
            "body": "Ejecuta la prueba pasiva de detección de la cámara, activa por separado Persona y el movimiento genérico, y confirma que solo el sensor Persona configurado entra en la vía de la alarma."
          },
          "privacy": {
            "title": "Privacidad",
            "warning": "No incluyas URL de transmisión con contraseñas en los nombres de cámara, los topics ni las etiquetas de fuentes manuales.",
            "body": "RUBISE guarda la identidad de la cámara, el tipo de detección, la marca de tiempo y el contexto de la alarma. No graba vídeo, audio, rostros ni instantáneas de configuración."
          },
          "onvif": {
            "title": "ONVIF directo",
            "bullet1": "Descubre un dispositivo local o introduce su dirección IP privada y su puerto, prueba las credenciales y revisa los perfiles y los topics.",
            "bullet3": "Las credenciales las guarda la entrada de configuración de HA, no el registro de cámaras de RUBISE ni la copia de seguridad portátil de Sensores.",
            "bullet2": "Los topics directos empiezan solo como diagnóstico. Observa el topic real y el elemento booleano exacto antes de promover un canal Persona.",
            "warning": "Un fallo de la conexión ONVIF afecta solo a esa cámara directa; vuelve a vincular las credenciales tras restaurar en otra instalación de HA.",
            "body": "Usa las entidades ONVIF de HA cuando la cámara ya esté configurada en Home Assistant. ONVIF directo es para cámaras locales que necesitan una vía de eventos independiente."
          },
          "sources": {
            "title": "Fuentes de la cámara",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC y las instantáneas son vías de vídeo, no fuentes de detección.",
            "bullet1": "Usa el enlace manual para NVR, entidades de plantilla y analítica fuera del dispositivo de la cámara. Separa un canal en el gestor de sensores cuando necesite otra zona.",
            "body": "Los dispositivos de cámara de Home Assistant exponen automáticamente los sensores binarios y las entidades de evento del mismo dispositivo, incluidos los que tienen varios perfiles de vídeo ONVIF."
          },
          "overview": {
            "title": "Propiedad de la cámara",
            "body": "Una cámara es un dispositivo con funciones de vídeo y de detección independientes. RUBISE consume los metadatos de detección; Home Assistant y la integración de la cámara se encargan del vídeo, los códecs, las transmisiones y los controles del fabricante."
          },
          "alerts": {
            "title": "Alertas y estado",
            "bullet1": "El estado del sistema avisa cuando falta o no está disponible una fuente de detección de cámara activada y en uso.",
            "body": "Alerta y Disparo de alarma son controles de canal independientes. Las reglas de alertas de sensores pueden apuntar a canales exactos de un sensor de cámara. Que el vídeo esté sin conexión no revoca por sí solo una entidad de detección en buen estado."
          },
          "media": {
            "title": "Vídeo y controles",
            "bullet2": "Usa la integración de HA propietaria para los controles del fabricante y los ajustes de transmisión.",
            "bullet1": "Una fuente solo de vídeo no puede disparar una alarma sin una entidad de detección.",
            "body": "Abrir cámara usa la vista de cámara de Home Assistant. Tomar instantánea solicita una imagen puntual a través del proxy de HA para la configuración y no la guarda en RUBISE."
          },
          "recovery": {
            "title": "Reparación y recuperación",
            "bullet2": "Las copias de seguridad portátiles de Sensores contienen los metadatos y los canales de las cámaras, pero no las contraseñas de ONVIF directo.",
            "bullet1": "Las cámaras desactivadas conservan sus registros pero no procesan eventos. Las cámaras excluidas quedan fuera del descubrimiento activo.",
            "body": "Actualiza las capacidades para añadir nuevas entidades de detección de HA sin sustituir las asignaciones existentes. Vuelve a enlazar un canal existente para conservar su ID del gestor de sensores."
          },
          "personOnly": {
            "title": "Alarma solo por detección de personas",
            "warning": "Los canales nuevos se observan de forma pasiva; las rutas de alertas y de alarma empiezan desactivadas.",
            "bullet1": "Deja el movimiento genérico solo como observado, o activa las alertas de sensores sin activar el disparo de la alarma.",
            "bullet2": "El nombre de un canal puede sugerir detección de personas, pero no demuestra que se entreguen eventos. Verifica antes una transición en vivo.",
            "body": "Registra la cámara, activa Disparo de alarma en su canal Persona observado y asigna su sensor de cámara gestionado a una zona de entrada en Sensores o en Zonas. Allí eliges en qué modos armados participa."
          }
        },
        "title": "Ayuda de Cámaras",
        "intro": "Conecta las detecciones de las cámaras a RUBISE sin trasladar a la integración de alarma el transporte ni el análisis de vídeo.",
        "safetyNote": "Los cambios en la detección de las cámaras pueden afectar a la cobertura de la alarma. Verifica la fuente exacta de Persona y su zona antes de confiar en ella."
      }
    },
    "notificationDependencyHealth": {
      "action": "Revisar los dispositivos eliminados",
      "notifications": "{{count}} rutas de notificación están afectadas por dispositivos eliminados. Revisa la restauración o sustituye las rutas.",
      "notifications_one": "{{count}} ruta de notificación está afectada por dispositivos eliminados. Revisa la restauración o sustituye la ruta.",
      "recipes": "{{count}} dependencias de notificación de armado inteligente o de armado rápido están afectadas por dispositivos eliminados.",
      "recipes_one": "{{count}} dependencia de notificación de armado inteligente o de armado rápido está afectada por dispositivos eliminados.",
      "sos": "{{count}} dependencias de envío de SOS o de dispositivos de confianza están afectadas por dispositivos eliminados. La autoridad de seguridad requiere una nueva aprobación manual.",
      "sos_one": "{{count}} dependencia de envío de SOS o de dispositivo de confianza está afectada por dispositivos eliminados. La autoridad de seguridad requiere una nueva aprobación manual."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Previsualizar recuperación",
        "package": "Importar paquete cifrado",
        "export": "Exportar paquete cifrado",
        "apply": "Restaurar entradas coincidentes",
        "raw": "Restaurar la bóveda y la clave sin procesar",
        "download": "Descargar paquete cifrado"
      },
      "title": "Recuperación de la bóveda de huellas dactilares",
      "raw": {
        "vault": "Bóveda sin procesar",
        "key": "Clave sin procesar de la bóveda"
      },
      "package": {
        "file": "Paquete cifrado de recuperación",
        "passphrase": "Frase de contraseña del paquete de recuperación",
        "newPassphrase": "Nueva frase de contraseña del paquete de recuperación"
      },
      "errors": {
        "fileRequired": "Elige todos los archivos de recuperación necesarios.",
        "fileTooLarge": "Los archivos de recuperación de huellas dactilares deben pesar 4 MB o menos."
      },
      "preview": "Coinciden {{matched}}, conflictos {{conflicts}}, ignorados {{ignored}}.",
      "exported": "Paquete cifrado de recuperación de huellas dactilares descargado.",
      "acknowledgement": "Entiendo que esta operación maneja material de autorización de módulos que se puede reutilizar.",
      "description": "Recupera por separado el material de autorización reutilizable de los módulos Grow, aparte de las copias de seguridad portátiles normales.",
      "restored": "Se restauraron las entradas coincidentes de la bóveda que faltaban. Ahora todos los lectores afectados requieren una nueva verificación en vivo.",
      "warning": "Este material puede autorizar módulos de huellas dactilares protegidos. Guarda los paquetes exportados sin conexión y no los incluyas nunca en diagnósticos ni en copias de seguridad normales."
    },
    "mqttWizard": {
      "title": "Añadir sensor MQTT",
      "steps": {
        "confirm": "Confirmar",
        "details": "Nombre",
        "done": "Hecho",
        "listen": "Escuchar",
        "ecosystem": "Tipo de dispositivo",
        "import": "Elegir dispositivos",
        "test": "Probar",
        "protect": "Proteger"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensores recibidos por un receptor de radio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Sensores de puerta, ventana y movimiento de Shelly y entradas de Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Interruptores y entradas de Tasmota conectados a un contacto de puerta, ventana o movimiento."
        },
        "generic": {
          "name": "Otro dispositivo",
          "description": "Cualquier otro dispositivo: introduce el topic que escuchar."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Sensores Zigbee a través de Zigbee2MQTT. También puedes importarlos todos a la vez."
        },
        "tasmota_rf": {
          "name": "Puente RF de Tasmota",
          "description": "Sensores de 433 MHz recibidos por un Sonoff RF Bridge con Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Sensores binarios de ESPHome que publican en MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Sensores de 433 MHz recibidos por un OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Dispositivo",
        "topic": "Topic",
        "code": "Código",
        "sensorType": "Tipo de sensor",
        "name": "Nombre",
        "sensorId": "ID del sensor",
        "stateField": "Campo de estado",
        "health": "Informe de estado",
        "learnTopic": "Topic que escuchar",
        "baseTopicHelp": "Normalmente zigbee2mqtt.",
        "baseTopic": "Topic base de Zigbee2MQTT",
        "sensorIdHelp": "Letras minúsculas, números y guiones bajos.",
        "learnTopicHelp": "Por ejemplo home/garage/#. No se permite un comodín que abarque todo el broker.",
        "protection": "Protección",
        "advanced": "Avanzado"
      },
      "actions": {
        "listen": "Empezar a escuchar",
        "stop": "Detener",
        "back": "Atrás",
        "next": "Siguiente",
        "add": "Añadir sensor",
        "refresh": "Actualizar",
        "useSecondCode": "Usarlo",
        "finish": "Terminar",
        "saving": "Guardando…",
        "addAnother": "Añadir otro",
        "listenAgain": "Escuchar de nuevo",
        "importDevices": "Importar dispositivos",
        "importSelected": "Importar {{count}}",
        "importSelected_one": "Importar {{count}}",
        "swap": "Intercambiar los dos valores",
        "advanced": "Configurarlo manualmente",
        "turnOnInput": "Activar la entrada de sensores MQTT",
        "walkTest": "Hacer una prueba de recorrido completa"
      },
      "values": {
        "open": "Abierto",
        "closed": "Cerrado",
        "detected": "Detectado",
        "clear": "Reposo",
        "active": "Activo",
        "inactive": "Inactivo",
        "wet": "Mojado",
        "dry": "Seco"
      },
      "healthParts": {
        "availability": "conexión",
        "none": "ninguno",
        "tamper": "sabotaje",
        "signal": "señal",
        "battery": "batería"
      },
      "badges": {
        "likely": "Lo más probable",
        "alreadyAdded": "Ya añadido",
        "bothStates": "Se vieron ambos estados",
        "messages": "{{count}} mensajes",
        "messages_one": "{{count}} mensaje"
      },
      "codeLabel": "Código {{code}}",
      "errors": {
        "nameRequired": "Introduce un nombre.",
        "unknown_preset": "Tipo de dispositivo desconocido.",
        "invalid_topic": "El topic no es válido.",
        "nothingSelected": "Elige al menos un dispositivo.",
        "topic_required": "Introduce un topic que escuchar.",
        "invalid_base_topic": "El topic base no es válido.",
        "sensor_id_exists": "Ya existe un sensor con este ID.",
        "generic": "No se pudo configurar el sensor MQTT.",
        "noActiveValue": "No se capturó ningún valor para el estado activado.",
        "binding_overlap": "Otro sensor ya usa este topic y este valor.",
        "idFormat": "Usa letras minúsculas, números y guiones bajos para el ID del sensor.",
        "topic_too_broad": "Ese topic escucharía todo el broker. Usa un topic más específico.",
        "mqtt_unavailable": "El puente MQTT no está en marcha. Activa primero el puente MQTT en el gestor de MQTT.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT no respondió. Comprueba el topic base y que Zigbee2MQTT esté en marcha.",
        "mqtt_bridge_off": "La entrada de sensores MQTT está desactivada. Actívala primero.",
        "unknown_zone": "Esa zona ya no existe. Elige otra.",
        "invalid_protection": "Elige cómo debe proteger tu casa el sensor.",
        "ha_mqtt_not_set_up": "La integración MQTT de Home Assistant no está configurada. Añádela primero en Configuración → Dispositivos y servicios.",
        "broker_disconnected": "Home Assistant no está conectado al broker MQTT. Comprueba el broker y la integración MQTT."
      },
      "listenEnded": "Escucha detenida",
      "confirmed": "Ambos estados confirmados.",
      "waiting": "Esperando al sensor…",
      "done": "{{count}} sensores añadidos.",
      "done_one": "{{count}} sensor añadido.",
      "listening": "Escuchando… quedan {{seconds}} s",
      "autoClears": "Vuelve al reposo solo tras {{seconds}} s",
      "loadingDevices": "Leyendo la lista de dispositivos de Zigbee2MQTT…",
      "noDevices": "No se encontró ningún sensor compatible de Zigbee2MQTT.",
      "willTurnOnInput": "La entrada de sensores MQTT se activará al guardar.",
      "nothingHeard": "No se oyó nada. Comprueba el tipo de dispositivo y vuelve a escuchar.",
      "triggerNow": {
        "openmqttgateway": "Ahora activa el sensor: abre la puerta o pulsa el botón del mando.",
        "rtl_433": "Ahora activa el sensor: abre la puerta o pulsa el botón del mando.",
        "generic": "Ahora activa el sensor. Los dispositivos que envíen un mensaje aparecen abajo.",
        "tasmota": "Ahora activa el sensor: abre la puerta o la ventana, o pulsa el botón.",
        "esphome": "Ahora activa el sensor: abre la puerta o la ventana, o pasa por delante del sensor de movimiento.",
        "shelly": "Ahora activa el sensor: abre la puerta o la ventana, o pasa por delante del sensor de movimiento.",
        "zigbee2mqtt": "Ahora activa el sensor: abre la puerta o la ventana, pasa delante del sensor de movimiento o pulsa el botón.",
        "tasmota_rf": "Ahora activa el sensor: abre la puerta o pulsa el botón del mando. Los sensores RF repiten su código varias veces; es normal."
      },
      "unconfirmedNote": "Solo se vio un estado. Puedes continuar, pero comprueba antes los valores.",
      "inputOff": "La entrada de sensores MQTT está desactivada, así que los sensores MQTT todavía no pueden llegar a la alarma.",
      "doOpposite": "Ahora haz lo contrario (cierra la puerta o la ventana) para que RUBISE pueda confirmar ambos estados.",
      "ecosystemIntro": "¿Desde dónde envía el sensor sus mensajes MQTT? RUBISE rellena por ti el topic y los valores.",
      "importIntro": "Elige los sensores que añadir. A cada uno se le configuran automáticamente su campo de estado, sus valores de abierto/cerrado, su disponibilidad y su batería.",
      "secondCode": "Justo después de este llegó otro código ({{code}}). Si es un sensor de puerta con códigos distintos para abierto y cerrado, úsalo como código de cerrado.",
      "readiness": {
        "blocked": {
          "input": "La entrada de sensores MQTT está desactivada, así que los sensores MQTT todavía no pueden llegar a la alarma.",
          "broker": "Home Assistant no puede conectar ahora con tu broker MQTT.",
          "haMqtt": "La integración MQTT de Home Assistant todavía no está configurada, así que RUBISE no puede oír ningún dispositivo MQTT."
        },
        "haMqtt": {
          "fix": "Configurar MQTT",
          "label": "Integración MQTT de Home Assistant",
          "help": "Añade la integración MQTT (por ejemplo con el complemento del broker Mosquitto) en Configuración → Dispositivos y servicios."
        },
        "title": "Antes de empezar",
        "broker": {
          "fix": "Abrir los ajustes de MQTT",
          "label": "Conectado al broker MQTT",
          "help": "Comprueba que el broker está en marcha y que la dirección, el usuario y la contraseña de la integración MQTT son correctos."
        },
        "input": {
          "label": "Entrada de sensores MQTT de RUBISE",
          "help": "Activa el puente MQTT y los enlaces por sensor."
        },
        "allReady": "MQTT está conectado y la entrada de sensores está activada."
      },
      "test": {
        "waiting": "Esperando al sensor…",
        "message": "un mensaje",
        "received": "Recibido: {{state}}",
        "policyOff": "Se ignora con la alarma armada en: {{modes}}.",
        "policyInstant": "{{mode}}: la alarma suena de inmediato.",
        "trigger": {
          "moment": "Ahora actívalo una vez. RUBISE lo muestra aquí cuando lo oiga.",
          "stateful": "Ahora ábrelo y ciérralo una vez. RUBISE lo muestra aquí cuando lo oiga."
        },
        "policyNotify": "Avisa a {{group}} en cualquier momento y nunca hace sonar la alarma.",
        "policyDelay": "{{mode}}: tienes {{seconds}} s para desarmar antes de que suene la alarma.",
        "triggerMany": "Activa cada sensor una vez. Cada uno recibe una marca cuando RUBISE lo oye.",
        "sensorAlertsOn": "Las alertas de sensores estaban desactivadas y ahora están activadas, así que se pueden enviar notificaciones de riesgos."
      },
      "protect": {
        "none": "Sin zona",
        "suggested": "Sugerido",
        "notify": "Avisarme en cualquier momento",
        "noAlarmType": "Los botones y los mandos nunca hacen sonar la alarma; úsalos en Recetas.",
        "noneHelp": "No recomendado: el sensor cuenta en todos los modos de armado, con el retardo de entrada propio de cada modo.",
        "noneWarning": "Sin zona, este sensor está activo en todos los modos de armado: {{summary}}.",
        "noTargets": "Todavía no hay nadie en {{group}}, así que las notificaciones no irían a ninguna parte. Añade un teléfono en Notificaciones.",
        "notifyHelp": "Nunca hace sonar la alarma. Envía una notificación a {{group}} cada vez que se activa, esté la alarma armada o no.",
        "introHazard": "Los sensores de humo, fugas de agua y CO suelen avisarte en cualquier momento en lugar de hacer sonar la alarma antirrobo.",
        "intro": "¿Cómo debe proteger tu casa este sensor? La línea bajo cada opción muestra lo que hace en cada modo de armado."
      }
    },
    "zonePolicy": {
      "off": "Desactivada",
      "instant": "Inmediata",
      "delay": "{{seconds}} s para desarmar",
      "unassignedWarning": "Sin zona: activo en todos los modos de armado, con el retardo propio de cada modo. Elige una zona en Zonas.",
      "autoZone": "RUBISE puso {{sensor}} en la zona {{zone}} cuando dio señal por primera vez.",
      "changeZone": "Cambiar zona"
    }
  },
  "history": {
    "title": "Historial de la alarma",
    "subtitle": "Registro de eventos · actividad de sensores · reproducción",
    "panelFailed": "No se pudo cargar el panel Historial de la alarma",
    "loading": "Cargando...",
    "failedToLoad": "No se pudo cargar",
    "failedToLoadData": "No se pudieron cargar los datos",
    "retry": "Reintentar",
    "refresh": "Actualizar",
    "csvLabel": "CSV",
    "exportCsv": "Exportar CSV",
    "print": "Imprimir",
    "choosePrint": "Elige qué imprimir",
    "theme": "Tema",
    "noDataTitle": "Todavía no hay datos",
    "noDataDetail": "Los eventos aparecerán aquí a medida que se use el sistema de alarma.",
    "newActivity": "Nueva actividad de la alarma detectada",
    "dismiss": "Descartar",
    "tabs": {
      "timeline": "Cronología",
      "timelineShort": "Hora",
      "alarms": "Alarmas",
      "alarmsShort": "Alarm.",
      "sensors": "Sensores",
      "sensorsShort": "Sens.",
      "users": "Usuarios",
      "usersShort": "Usu.",
      "heatmap": "Mapa de calor",
      "heatmapShort": "Calor",
      "maintenance": "Mantenimiento",
      "maintenanceShort": "Mant."
    },
    "date": {
      "today": "Hoy"
    },
    "common": {
      "unknown": "Desconocido",
      "unknownMode": "Modo desconocido",
      "unknownSensor": "Sensor desconocido",
      "unknownAction": "acción desconocida",
      "eventSingular": "{{count}} evento",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventos",
      "eventPlural_one": "{{count}} evento",
      "triggerSingular": "{{count}} disparo",
      "triggerSingular_one": "{{count}} disparo",
      "triggerPlural": "{{count}} disparos",
      "triggerPlural_one": "{{count}} disparo",
      "itemSingular": "{{count}} elemento coincidente",
      "itemSingular_one": "{{count}} elemento coincidente",
      "itemPlural": "{{count}} elementos coincidentes",
      "itemPlural_one": "{{count}} elemento coincidente",
      "itemForDaySingular": "{{count}} elemento coincidente de este día",
      "itemForDaySingular_one": "{{count}} elemento coincidente de este día",
      "itemForDayPlural": "{{count}} elementos coincidentes de este día",
      "itemForDayPlural_one": "{{count}} elemento coincidente de este día",
      "noEvents": "Sin eventos"
    },
    "themes": {
      "light": "Claro",
      "dark": "Oscuro",
      "system": "Sistema"
    },
    "themeFamilies": {
      "current": "Tema actual",
      "blue": "Azul / Predeterminado",
      "noir": "Noir",
      "red": "Rojo",
      "gold": "Dorado",
      "green": "Verde",
      "pink": "Rosa",
      "barebones": "Mínimo"
    },
    "modes": {
      "disarmed": "Desarmada",
      "armed_home": "En casa",
      "armed_away": "Ausente",
      "armed_night": "Noche",
      "armed_vacation": "Vacaciones",
      "armed_custom_bypass": "Anulación personalizada",
      "triggered": "Disparada",
      "pending": "Pendiente",
      "arming": "Armando"
    },
    "contexts": {
      "instant": "Inmediata",
      "triggered": "Disparada"
    },
    "results": {
      "success": "correcto",
      "failure": "fallo",
      "blocked": "bloqueado",
      "warn": "advertencia",
      "cancelled": "cancelado"
    },
    "actions": {
      "arm_home": "Armar en casa",
      "arm_away": "Armar ausente",
      "arm_night": "Armar de noche",
      "arm_vacation": "Armar en vacaciones",
      "arm_custom_bypass": "Armar con anulación personalizada",
      "disarm": "Desarmar",
      "set_pin": "Definir PIN",
      "set_delays": "Definir retardos",
      "failed_pin": "PIN incorrecto",
      "locked_out": "Bloqueo del sistema",
      "locked": "Rechazado (sistema bloqueado)",
      "command_pin_cancelled": "Introducción del PIN cancelada",
      "history_purge_recoverable": "Historial purgado",
      "history_cleanup": "Limpieza del historial",
      "history_restore": "Historial restaurado",
      "history_recovery_deleted": "Instantánea de recuperación eliminada",
      "history_settings_update": "Ajustes del historial actualizados",
      "armed_with_open_sensors": "Armada con sensores abiertos",
      "entry_delay_started": "Retardo de entrada iniciado",
      "configuration_updated": "Configuración actualizada",
      "configuration_auto_configured": "Sensor configurado automáticamente",
      "configuration_created": "Elemento de configuración creado",
      "configuration_deleted": "Elemento de configuración eliminado"
    },
    "timeline": {
      "filters": {
        "trigger": "Disparo de alarma",
        "trigger_event": "Sensor disparado",
        "sensor": "Evento de sensor",
        "user": "Armar / Desarmar",
        "system": "Sistema"
      },
      "types": {
        "trigger": "Disparo de alarma",
        "trigger_event": "Sensor disparado",
        "sensor": "Evento de sensor",
        "user": "Acción de usuario",
        "system": "Evento del sistema"
      },
      "openCalendar": "Abrir calendario",
      "calendar": "Calendario",
      "noMatchingEvents": "Ningún evento coincide con los filtros actuales.",
      "replay": "Reproducir",
      "session": "Sesión",
      "details": {
        "mode": "Modo",
        "sensor": "Sensor",
        "events": "Eventos",
        "closed": "Cerrada",
        "zone": "Zona",
        "context": "Contexto",
        "id": "ID",
        "type": "Tipo",
        "event": "Evento",
        "state": "Estado",
        "time": "Hora",
        "user": "Usuario",
        "action": "Acción",
        "result": "Resultado",
        "details": "Detalles"
      }
    },
    "alarms": {
      "noTriggers": "Todavía no se ha registrado ningún disparo de alarma.",
      "noSubEvents": "No se han registrado subeventos."
    },
    "sensors": {
      "noActivity": "Todavía no se ha registrado actividad de sensores."
    },
    "users": {
      "noActivity": "Todavía no se ha registrado actividad de usuarios.",
      "correctPinLockout": "PIN correcto - bloqueo aplicado",
      "failedAttemptBefore": "{{count}} intento fallido antes del código correcto",
      "failedAttemptBefore_one": "{{count}} intento fallido antes del código correcto",
      "failedAttemptsBefore": "{{count}} intentos fallidos antes del código correcto",
      "failedAttemptsBefore_one": "{{count}} intento fallido antes del código correcto",
      "timestamp": "Fecha y hora",
      "userId": "ID de usuario",
      "details": "Detalles",
      "pinEntered": "PIN introducido",
      "digits": "{{count}} dígitos",
      "digits_one": "{{count}} dígito",
      "note": "Nota",
      "validPinRejected": "PIN válido rechazado - bloqueo del sistema activo",
      "unknown": "Desconocido",
      "pinFailures": "Fallos de PIN",
      "episode": "episodio {{number}}",
      "attemptSingular": "{{count}} intento",
      "attemptSingular_one": "{{count}} intento",
      "attemptPlural": "{{count}} intentos",
      "attemptPlural_one": "{{count}} intento",
      "lockedDuration": "bloqueado {{duration}}",
      "noLockout": "sin bloqueo",
      "failedAttempts": "Intentos fallidos",
      "systemLocked": "Sistema bloqueado",
      "duringLockout": "Durante el bloqueo",
      "correctPin": "PIN correcto",
      "accessRejected": "Acceso rechazado",
      "correctPinBadge": "PIN CORRECTO"
    },
    "heatmap": {
      "noData": "No hay datos de sensores disponibles para el mapa de calor.",
      "activeSensors": "Sensores activos",
      "events": "Eventos",
      "anomalies": "Anomalías",
      "days": "{{count}} días",
      "days_one": "{{count}} día",
      "sensor": "Sensor",
      "eventSingular": "{{count}} evento",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventos",
      "eventPlural_one": "{{count}} evento",
      "noEvents": "sin eventos",
      "anomaly": "Anomalía",
      "lastSeen": "Visto por última vez",
      "avgInterval": "Intervalo medio",
      "samples": "Muestras",
      "pattern": "Patrón",
      "activeDays": "Días activos",
      "totalEvents": "Eventos totales",
      "stateBreakdown": "Desglose por estado",
      "lessThanOneDay": "< 1 día",
      "avgDays": "{{count}} días",
      "avgDays_one": "{{count}} día",
      "inRange": "{{count}} en el intervalo",
      "inRange_one": "{{count}} en el intervalo",
      "activeInRange": "Activos en el intervalo",
      "trackedAnalytics": "Analíticas rastreadas",
      "hiddenRows": "Filas ocultas",
      "showAllAnalytics": "Mostrar todas las filas de analíticas",
      "showAllAnalyticsHelp": "Incluye las filas de analíticas rastreadas aunque el sensor no tuviera actividad en el intervalo seleccionado.",
      "hide": "Ocultar",
      "hideFromHeatmap": "Ocultar del mapa de calor",
      "noActivityInRange": "Ningún sensor tuvo actividad en el intervalo seleccionado de {{days}} días. Usa Mostrar todas las filas de analíticas para revisar sensores rastreados más antiguos.",
      "status": {
        "current": "Actual",
        "inactive": "Inactivo",
        "removed": "Eliminado",
        "history_only": "Solo historial",
        "analytics_only": "Solo analíticas",
        "hidden": "Oculto"
      }
    },
    "calendar": {
      "previousMonth": "Mes anterior",
      "nextMonth": "Mes siguiente",
      "close": "Cerrar",
      "latest": "Último",
      "activeDaySingular": "{{count}} día activo este mes",
      "activeDaySingular_one": "{{count}} día activo este mes",
      "activeDayPlural": "{{count}} días activos este mes",
      "activeDayPlural_one": "{{count}} día activo este mes",
      "noActivityThisMonth": "Sin actividad este mes",
      "jumpHere": "{{date}} - ir aquí",
      "weekdays": {
        "su": "Do",
        "mo": "Lu",
        "tu": "Ma",
        "we": "Mi",
        "th": "Ju",
        "fr": "Vi",
        "sa": "Sá",
        "mon": "Lun",
        "tue": "Mar",
        "wed": "Mié",
        "thu": "Jue",
        "fri": "Vie",
        "sat": "Sáb",
        "sun": "Dom"
      }
    },
    "replay": {
      "title": "Modo de reproducción",
      "stop": "Detener",
      "noEvents": "No hay eventos que reproducir."
    },
    "printDialog": {
      "title": "Imprimir {{title}}",
      "description": "Elige los días y los tipos de elemento que incluir antes de generar la vista previa de impresión.",
      "allDays": "Todos los días",
      "latest7": "Últimos 7 días",
      "latest30": "Últimos 30 días",
      "clearDays": "Borrar días",
      "allTypes": "Todos: {{type}}",
      "clearTypes": "Borrar: {{type}}",
      "daysHelp": "Recorta el archivo solo a las fechas que realmente quieras en papel.",
      "typesHelp": "Conserva solo las categorías de filas que importan para este informe.",
      "noFilters": "Esta pestaña no ofrece ahora filtros de impresión adicionales, así que se imprimirá toda la vista.",
      "cancel": "Cancelar",
      "print": "Imprimir",
      "defaultRecentNote": "Se usan por defecto los últimos 7 días para que la vista previa de impresión sea ligera. Cambia a todos los días cuando necesites el archivo completo.",
      "allRowsSummary": "Todas las filas de la pestaña actual",
      "allDaysSummary": "todos los días",
      "allTypesSummary": "todos los tipos de elemento",
      "unableToPrepare": "No se pudieron preparar los filtros de impresión",
      "printFailed": "Falló la impresión",
      "noDataForView": "No hay datos para esta vista.",
      "documentTitle": "Historial de la alarma - {{title}}",
      "eventLog": "Registro de eventos de RUBISE Home Alarm",
      "printed": "Impreso {{time}}",
      "rows": "Filas: {{count}}",
      "rows_one": "Filas: {{count}}",
      "footer": "Generado por el panel Historial de RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Cronología",
      "alarms": "Alarmas",
      "sensors": "Sensores",
      "users": "Usuarios",
      "heatmap": "Mapa de calor ({{days}} días)",
      "days": "Días",
      "itemTypes": "Tipos de elemento",
      "timelineItemTypes": "Tipos de elemento de la cronología",
      "alarmItemTypes": "Tipos de elemento de las alarmas",
      "sensorEventTypes": "Tipos de evento de sensor",
      "userActionTypes": "Tipos de acción de usuario",
      "daysColumns": "Días / columnas",
      "sensorStatus": "Estado de los sensores",
      "triggerSummary": "Resumen de disparos",
      "anomalySensors": "Sensores con anomalía",
      "activeSensors": "Sensores activos",
      "idleSensors": "Sensores inactivos",
      "statusAnomaly": "Anomalía",
      "statusActive": "Activo",
      "statusIdle": "Inactivo"
    },
    "csv": {
      "ts": "Fecha y hora",
      "type": "Tipo",
      "title": "Título",
      "start": "Inicio",
      "mode": "Modo",
      "initialSensor": "Sensor inicial",
      "eventTs": "Fecha y hora del evento",
      "eventSensor": "Sensor del evento",
      "zone": "Zona",
      "context": "Contexto",
      "day": "Día",
      "sensorId": "ID del sensor",
      "sensorName": "Nombre del sensor",
      "sensorType": "Tipo de sensor",
      "event": "Evento",
      "state": "Estado",
      "userId": "ID de usuario",
      "userName": "Nombre de usuario",
      "action": "Acción",
      "result": "Resultado",
      "details": "Detalles",
      "time": "Hora",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Visto por última vez",
      "status": "Estado"
    },
    "maintenance": {
      "title": "Mantenimiento del historial",
      "description": "Limpia la actividad antigua, gestiona la conservación y recupera los cambios de mantenimiento recientes. La Cronología sigue siendo la vista principal del historial.",
      "adminPin": "PIN de administrador",
      "retention": {
        "title": "Política de conservación",
        "description": "Elige cuánto tiempo conserva RUBISE el historial visible y las instantáneas de recuperación. La conservación está bloqueada en 30 días o más, salvo que los eventos de seguridad se pueden conservar para siempre con -1.",
        "security": "Días de conservación de eventos de seguridad",
        "foreverHint": "Usa -1 para conservar los eventos de seguridad para siempre. Cualquier otro valor se mantiene en 30 días o más.",
        "sensorActivity": "Días de conservación de la actividad de sensores",
        "heatmap": "Días de conservación de las analíticas del mapa de calor",
        "recovery": "Días de la purga recuperable",
        "minimumHelp": "Mínimo 30 días.",
        "recoveryHelp": "Mínimo 30 días. Las instantáneas de recuperación caducan según esta política de conservación y aquí no se eliminan a mano.",
        "flushInterval": "Guardar el historial cada (segundos)",
        "flushIntervalHelp": "De 2 a 60 segundos; por defecto 10. Un corte de corriente puede hacer perder el historial informativo sin guardar. Los contadores de seguridad y los recibos se guardan al instante.",
        "mergeInterval": "Fusionar el historial cada (minutos)",
        "mergeIntervalHelp": "De 1 a 1440 minutos; por defecto 15. El guardado del diario continúa durante las fusiones.",
        "rfLearningHelp": "Estos intervalos también se aplican al aprendizaje de RF. La conservación del historial no elimina los datos de entrenamiento de RF."
      },
      "counts": {
        "visibleEvents": "Eventos visibles",
        "alarmTriggers": "Disparos de alarma",
        "sensorActivity": "Actividad de sensores",
        "sensorProfiles": "Perfiles de sensores",
        "visible_events": "Eventos visibles",
        "activity_days": "Días de actividad",
        "activity_events": "Eventos de actividad",
        "user_activity_days": "Días de actividad de usuarios",
        "user_events": "Eventos de usuarios",
        "alarm_triggers": "Disparos de alarma",
        "alarm_trigger_events": "Eventos de disparo",
        "sensor_stats": "Perfiles de sensores",
        "activity_sessions": "Sesiones de actividad",
        "heatmap_analytics": "Analíticas del mapa de calor",
        "security_events": "Eventos de seguridad",
        "internalDiagnostics": "Diagnóstico interno"
      },
      "scopes": {
        "sensorActivity": "Actividad de sensores",
        "sensorActivityHelp": "Elimina las filas antiguas de actividad de sensores de la Cronología y de Sensores.",
        "heatmapAnalytics": "Analíticas del mapa de calor",
        "heatmapAnalyticsHelp": "Elimina del mapa de calor las analíticas antiguas de perfiles de sensores.",
        "securityEvents": "Eventos de seguridad",
        "securityEventsHelp": "Incluye los disparos de alarma y las filas de auditoría de usuarios/administradores. Úsalo solo para un mantenimiento deliberado."
      },
      "cleanup": {
        "title": "Asistente de limpieza",
        "description": "Previsualiza los registros antiguos antes de limpiar. Se crea una instantánea de recuperación antes de eliminar nada.",
        "olderThan": "Eliminar registros con más de este número de días",
        "securityWarning": "El historial de seguridad es sensible para la auditoría. Inclúyelo solo cuando quieras limpiar a propósito los registros antiguos de alarma y de usuarios.",
        "confirmSecurity": "Entiendo que esta limpieza incluye eventos de seguridad.",
        "olderThanHelp": "Mínimo 14 días. Previsualiza primero para confirmar exactamente qué se eliminará.",
        "fullWarning": "Esta limpieza eliminaría todo el Historial visible actualmente. Úsala solo cuando quieras deliberadamente una limpieza equivalente a una purga.",
        "confirmFull": "Entiendo que esta limpieza eliminará todo el Historial visible actualmente."
      },
      "purge": {
        "title": "Purga recuperable",
        "description": "Vacía de inmediato el Historial visible conservando una instantánea de recuperación durante el plazo de recuperación configurado.",
        "warning": "Esto oculta de inmediato los datos actuales del panel Historial. Se conserva temporalmente una instantánea de recuperación para que puedas restaurarla desde esta pestaña.",
        "confirm": "Entiendo que esto vaciará ahora el Historial visible.",
        "confirmHelp": "La instantánea de recuperación sigue disponible hasta que la política de conservación la haga caducar.",
        "quotaTitle": "Límite mensual de purgas",
        "quotaHelp": "Quedan {{remaining}} de {{limit}} purgas recuperables para {{month}}.",
        "quotaBlocked": "Se ha alcanzado el límite mensual de purgas recuperables. Las nuevas instantáneas de purga quedan bloqueadas hasta el mes que viene."
      },
      "preview": {
        "title": "Vista previa",
        "cutoff": "Se verían afectados {{total}} elemento(s) de los registros con más de {{days}} días.",
        "total": "Se verían afectados {{total}} elemento(s)."
      },
      "recovery": {
        "title": "Instantáneas de recuperación",
        "description": "Las instantáneas se crean antes de una purga recuperable o de una limpieza y caducan automáticamente.",
        "snapshotTitle": "Instantánea {{id}}",
        "created": "Creada {{time}}",
        "expires": "Caduca {{time}}",
        "empty": "No hay instantáneas de recuperación disponibles.",
        "additiveHelp": "La restauración es aditiva: fusiona las filas recuperadas con el Historial actual sin sustituir las entradas más recientes.",
        "retentionManagedHelp": "Las instantáneas solo se eliminan por la política de conservación, no desde esta interfaz de mantenimiento."
      },
      "actions": {
        "saveSettings": "Guardar los ajustes de conservación",
        "previewCleanup": "Previsualizar la limpieza",
        "runCleanup": "Ejecutar la limpieza",
        "previewPurge": "Previsualizar la purga",
        "purgeVisible": "Purgar el historial visible",
        "restoreMerge": "Restaurar fusionando",
        "restoreReplace": "Restaurar sustituyendo",
        "deleteSnapshot": "Eliminar instantánea",
        "restoreSnapshot": "Restaurar instantánea"
      },
      "messages": {
        "settingsSaved": "Ajustes del historial guardados.",
        "purgeComplete": "El historial visible se purgó y la recuperación está disponible.",
        "cleanupComplete": "Limpieza del historial completada.",
        "restoreComplete": "Instantánea de recuperación restaurada.",
        "snapshotDeleted": "Instantánea de recuperación eliminada.",
        "heatmapSensorUnhidden": "Fila del mapa de calor restaurada."
      },
      "errors": {
        "noHass": "La API de Home Assistant no está lista.",
        "loadFailed": "No se pudieron cargar los datos de mantenimiento del historial.",
        "saveFailed": "No se pudieron guardar los ajustes del historial.",
        "previewFailed": "No se pudo previsualizar la acción de mantenimiento.",
        "purgeFailed": "No se pudo purgar el historial visible.",
        "cleanupFailed": "No se pudo ejecutar la limpieza.",
        "restoreFailed": "No se pudo restaurar la instantánea de recuperación.",
        "deleteFailed": "No se pudo eliminar la instantánea de recuperación.",
        "heatmapDisplayFailed": "No se pudieron actualizar los ajustes de visualización del mapa de calor."
      },
      "adminPinAction": "PIN de administrador para las acciones protegidas",
      "adminPinActionHelp": "Necesario para guardar ajustes, ejecutar la limpieza, purgar el historial visible o restaurar instantáneas. Las acciones de vista previa no necesitan PIN.",
      "pinRequired": "Introduce un PIN de administrador para ejecutar esta acción protegida.",
      "heatmapDisplay": {
        "title": "Visualización del mapa de calor",
        "description": "Gestiona qué filas de analíticas aparecen en el mapa de calor sin eliminar el historial ni las analíticas de sensores.",
        "explanation": "Ahora el mapa de calor muestra por defecto los sensores con actividad en el intervalo seleccionado. Las filas ocultas solo se ocultan de la vista; el historial de la alarma y las analíticas del mapa de calor siguen disponibles hasta que la limpieza por conservación las elimine.",
        "analyticsRetentionHelp": "La conservación de las analíticas del mapa de calor se controla con la política de conservación de arriba y es independiente del intervalo de vista de 7/14/30 días del mapa de calor.",
        "hiddenTitle": "Filas ocultas del mapa de calor",
        "hiddenEmpty": "No hay filas del mapa de calor ocultas.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Mostrar de nuevo"
      }
    },
    "appearancePreview": {
      "alarm": "Disparo de alarma",
      "sensor": "Actividad de sensores",
      "user": "Acción de usuario",
      "title": "Vista previa del aspecto"
    },
    "eventColorModes": {
      "themed": "Seguir el tema seleccionado",
      "semantic": "Mantener colores de categoría"
    },
    "appearance": "Aspecto",
    "themeFamily": "Tema de color",
    "navigation": "Vista del historial",
    "eventColors": "Colores de los eventos",
    "search": "Buscar en el historial",
    "colorMode": "Modo claro y oscuro",
    "appearanceDescriptions": {
      "semantic": "Mantiene colores distintos para la alarma, los sensores y los usuarios, para que las categorías de eventos se reconozcan al instante.",
      "themed": "Usa el tema de color seleccionado para los acentos de los eventos y conserva las etiquetas, los iconos y el texto accesible.",
      "family": "Cambia las superficies, los bordes, los acentos, los gráficos y los controles seleccionados del panel sin cambiar el significado de los eventos."
    },
    "searchPlaceholder": "Busca nombres, acciones, sensores, modos y resultados"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarma disparada",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarma armada",
      "message": "Modo: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarma armada",
      "message": "{{user_name}} armó la alarma · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarma desarmada",
      "message": "Sistema desarmado"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarma desarmada",
      "message": "{{user_name}} desarmó la alarma"
    },
    "failed_pin": {
      "title": "⚠️ Intento de PIN fallido",
      "message": "Posible acceso no autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Demasiados intentos. Bloqueado durante {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Alerta de SOS / Coacción",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor silencioso",
      "message": "{{sensor}} inactivo desde hace {{days}} días"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor}} detectó actividad"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} se abrió"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectó movimiento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectó agua"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectó humo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectó gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerta de prueba",
      "message": "Prueba de {{rule_name}}. La alarma no se disparó."
    },
    "alarm_still_active": {
      "title": "🚨 La alarma sigue activa",
      "message": "La alarma lleva activa {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Escalado de alarma",
      "message": "La alarma sigue activa tras {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Escalado de SOS",
      "message": "Un incidente de SOS / Coacción sigue activo tras {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Escalado de SOS",
      "message": "Un incidente de SOS / Coacción sigue activo tras {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarma disparada",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergencia SOS activa",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergencia SOS activa",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Desarmado aceptado",
      "message": "La alarma se desarmó desde la acción de la notificación."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarmado rechazado",
      "message": "No se pudo desarmar la alarma desde la acción de la notificación."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cerrado",
      "message": "Se cerró el incidente de SOS."
    },
    "sos_action_clear_rejected": {
      "title": "Cierre de SOS rechazado",
      "message": "No se pudo cerrar el incidente de SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS reconocido",
      "message": "Se reconoció el incidente de SOS. Ciérralo cuando se resuelva la emergencia."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Reconocimiento de SOS rechazado",
      "message": "No se pudo reconocer el incidente de SOS."
    },
    "notification_action_expired": {
      "title": "Acción caducada",
      "message": "Esta acción de notificación sin PIN ha caducado. Abre RUBISE Home Alarm para ver el estado actual."
    },
    "notification_action_no_longer_applies": {
      "title": "La acción ya no se aplica",
      "message": "Esta acción de notificación ya no coincide con el estado actual de la alarma o del incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarma aún disparada",
      "message": "La alarma lleva disparada {{duration_text}}. Último sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarma aún disparada",
      "message": "La alarma lleva disparada {{duration_text}}. Último sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {{incident_id}} lleva activo {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {{incident_id}} lleva activo {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {{incident_id}} lleva activo {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {{incident_id}} lleva activo {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Retardo de entrada iniciado",
      "message": "{{sensor_name}} se abrió con la alarma {{alarm_state_label}}. Desarma en {{remaining_text}} para evitar que suene la alarma."
    },
    "entry_delay_started_actionable": {
      "title": "Retardo de entrada iniciado",
      "message": "{{sensor_name}} se abrió con la alarma {{alarm_state_label}}. Desarma en {{remaining_text}} para evitar que suene la alarma."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Retardo de entrada desarmado",
      "message": "Se desarmó el aviso del retardo de entrada."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarmado del retardo de entrada rechazado",
      "message": "No se pudo desarmar el aviso del retardo de entrada desde la acción de la notificación."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armado rápido disponible",
      "message": "{{departure_entity_name}} ha salido de casa. Toca para armar la alarma en modo {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "¿Armar la alarma?",
      "message": "{{rule_name}} pide armar la alarma en modo {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarma armada: {{mode_label}}",
      "message": "Alarma armada por la salida del teléfono a las {{time}}, tras la salida de {{departure_subjects}}."
    },
    "phone_departure_arm_blocked": {
      "title": "Solicitud de armado no aplicada",
      "message": "La alarma ya está armada en modo {{current_mode}}. Desarma y vuelve a armar para cambiar de modo."
    },
    "phone_departure_arm_failed": {
      "title": "Falló el armado por salida",
      "message": "No se pudo solicitar {{mode_label}} tras la salida. Motivo: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armado por salida omitido",
      "message": "{{profile_name}} no solicitó el armado. Motivo: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Solicitud de armado no aplicada",
      "message": "La alarma ya está armada en modo {{current_mode}}. Desarma y vuelve a armar para cambiar de modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Batería baja",
      "message": "La batería de {{sensor}} está baja"
    },
    "sensor_offline": {
      "title": "📴 Sensor sin conexión",
      "message": "{{sensor}} dejó de informar"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaje de sensor",
      "message": "{{sensor}} informa de un sabotaje"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena silenciada",
      "message": "Se silenció la sirena. La alarma sigue disparada."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena sin silenciar",
      "message": "No se pudo silenciar la sirena desde la acción de la notificación."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armada con sensores abiertos",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Tamaño de la tarjeta",
        "description": "Ajusta la escala de la tarjeta de alarma de Resumen para paneles de control, tabletas o paneles de pared.",
        "custom": "Tamaño personalizado",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Presentación de SOS / Coacción",
        "description": "Controla cómo muestra la Tarjeta de alarma inteligente los incidentes de emergencia activos. La coacción silenciosa sigue oculta salvo que se active de forma expresa.",
        "showSosIncidents": {
          "label": "Mostrar los incidentes SOS",
          "description": "Mostrar en la tarjeta los incidentes SOS visibles o de pánico sonoro."
        },
        "showDuressIncidents": {
          "label": "Mostrar los incidentes de coacción",
          "description": "Mostrar en esta tarjeta los incidentes de coacción silenciosa. Déjalo desactivado en paneles de control compartidos o públicos."
        },
        "showButton": {
          "label": "Mostrar un botón SOS visible",
          "description": "Añade un botón SOS que se mantiene pulsado para confirmar. Está desactivado de forma predeterminada para evitar acciones de pánico accidentales."
        },
        "holdSeconds": {
          "label": "Tiempo de pulsación del botón SOS",
          "description": "Cuánto tiempo hay que mantener pulsado el botón SOS visible antes de que aparezca la confirmación."
        },
        "showAcknowledge": {
          "label": "Mostrar la acción de reconocer",
          "description": "Permitir que la tarjeta reconozca incidentes activos cuando la política del servidor lo permita."
        },
        "showClear": {
          "label": "Mostrar la acción de cerrar",
          "description": "Permitir que la tarjeta cierre incidentes activos cuando la política del servidor lo permita."
        }
      }
    },
    "editor": {
      "size": "Tamaño de la tarjeta",
      "custom": "Personalizado",
      "customSize": "Tamaño personalizado",
      "theme": "Tema",
      "matchThemeElements": "Adaptar los controles al tema",
      "themeGlow": "Brillo del tema",
      "everyday": "Uso diario",
      "appearance": "Apariencia",
      "changed": "Modificado",
      "showHeaderIcon": "Mostrar el icono del encabezado",
      "pinTakeoverEnabled": "Pantalla de confirmación con PIN",
      "pinTakeoverTimeout": "Tiempo límite de la confirmación con PIN",
      "keypadButtonSize": "Tamaño de los botones del teclado",
      "keypadDensity": "Espaciado del teclado",
      "advancedKeypad": "Opciones del teclado",
      "keypadMode": "Comportamiento del teclado",
      "activeSensorLimit": "Sensores activos mostrados",
      "recentActivityLimit": "Actividad reciente mostrada",
      "general": "General",
      "entity": "Entidad",
      "name": "Nombre",
      "content": "Contenido",
      "keypadPin": "Teclado y PIN",
      "feedback": "Respuesta visual"
    },
    "keypad": {
      "size": {
        "auto": "Automático",
        "small": "Pequeño",
        "medium": "Mediano",
        "large": "Grande",
        "xl": "Muy grande",
        "custom": "Personalizado"
      },
      "density": {
        "compact": "Compacto",
        "balanced": "Equilibrado",
        "comfortable": "Holgado"
      }
    },
    "takeover": {
      "title": "Confirmar la orden",
      "prompt": "Introduce un PIN válido para confirmar: {{action}}.",
      "cancel": "Cancelar",
      "ok": "Aceptar",
      "timeout": "Se cancela en {{seconds}} s",
      "accepted": "Orden aceptada",
      "cancelled": "Introducción del PIN cancelada",
      "expired": "Se agotó el tiempo para introducir el PIN",
      "invalidPin": "PIN no válido",
      "lockedOut": "Bloqueado",
      "commandRejected": "Orden rechazada"
    },
    "layouts": {
      "monitorLabel": "Monitor de sensores",
      "recentCount": "{{count}} recientes",
      "recentCount_one": "{{count}} reciente"
    },
    "sos": {
      "title": "Incidente SOS activo",
      "duressTitle": "Incidente de emergencia activo",
      "active": "Activo",
      "acknowledged": "Reconocido",
      "activeFor": "activo desde hace {{time}}",
      "source": "Origen: {{source}}",
      "acknowledge": "Reconocer",
      "acknowledgeWithPin": "Reconocer con PIN",
      "clear": "Cerrar",
      "clearWithPin": "Cerrar con PIN",
      "acknowledgeCommand": "Reconocer el incidente SOS",
      "clearCommand": "Cerrar el incidente SOS",
      "noActiveIncident": "No hay ningún incidente SOS activo",
      "button": "SOS",
      "buttonAria": "Mantén pulsado para iniciar una emergencia SOS",
      "buttonHold": "Mantén {{seconds}} s",
      "behaviors": {
        "silent_duress": "Coacción silenciosa",
        "silent_disarm": "Coacción silenciosa",
        "loud_panic": "Pánico sonoro",
        "incident_only": "Solo incidente",
        "trigger_alarm": "Disparar la alarma",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Última actividad:",
      "lastActivityShortLabel": "Última:"
    },
    "more": {
      "showAll": "Mostrar todo",
      "back": "Atrás",
      "close": "Cerrar",
      "recentActivityTitle": "Actividad reciente",
      "activeSensorsTitle": "Sensores activos",
      "count": "{{count}} elementos",
      "count_one": "{{count}} elemento"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Hora de la actividad",
        "elapsed": "Tiempo transcurrido",
        "clock": "Hora del reloj",
        "both": "Ambos"
      },
      "moreViewMode": {
        "label": "Vista de más detalles",
        "takeover": "Pantalla de la tarjeta",
        "dialog": "Ventana emergente"
      },
      "iconUrl": {
        "label": "URL del icono personalizado",
        "description": "URL de imagen opcional. Si no está disponible, se usa el emblema de RUBISE."
      },
      "hiddenAction": {
        "title": "Acción oculta",
        "enabled": "Activar la acción oculta",
        "description": "Gesto oculto opcional para acciones de emergencia o SOS sin mostrar un botón SOS visible.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Desactivado",
          "cornerTopLeft": "Mantener la esquina superior izquierda",
          "cornerTopRight": "Mantener la esquina superior derecha",
          "cornerBottomLeft": "Mantener la esquina inferior izquierda",
          "cornerBottomRight": "Mantener la esquina inferior derecha",
          "holdDisarm": "Mantener Desarmar",
          "holdPinButton": "Mantener un botón del teclado"
        },
        "holdSeconds": "Duración de la pulsación",
        "pinButton": "Botón del teclado",
        "confirm": "Pedir confirmación",
        "disarmWarning": "Si Desarmar abre la confirmación con PIN, configura un gesto con un botón del teclado como alternativa."
      }
    },
    "hiddenAction": {
      "ready": "Acción lista",
      "confirm": "Confirmar",
      "cancel": "Cancelar",
      "sent": "Acción enviada",
      "failed": "La acción ha fallado",
      "prompt": "Confirma esta acción o cancélala."
    },
    "credentialAuth": {
      "ready": "{{user}} autenticado",
      "nextAction": "La próxima acción permitida de armado o desarmado usará esta credencial."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Tarjeta inteligente de RUBISE Home Alarm",
      "description": "Registra el recurso de la tarjeta personalizada de RUBISE y después reinicia o recarga Home Assistant antes de añadir la tarjeta a tu panel de control.",
      "resource": {
        "title": "Recurso de la tarjeta",
        "register": "Registrar el recurso de la tarjeta inteligente",
        "check": "Comprobar el recurso",
        "installed": "Instalado",
        "missing": "No encontrado",
        "reloadRequired": "Registrado",
        "manualRequired": "Hace falta configurarlo a mano",
        "unknown": "Desconocido",
        "registered": "Registrado",
        "refreshNotice": "Recurso registrado. Reinicia o recarga Home Assistant antes de añadir la tarjeta de RUBISE en el editor del panel de control.",
        "reloadNotice": "Reinicia o recarga Home Assistant antes de añadir la tarjeta de RUBISE en el editor del panel de control.",
        "refreshHelp": "Si la tarjeta no aparece en el selector de tarjetas, reinicia o recarga Home Assistant y vuelve a abrir el editor del panel de control.",
        "refreshButton": "Recargar Home Assistant",
        "refreshConfirm": "¿Recargar Home Assistant ahora? Puedes perder los cambios sin guardar del panel de control."
      },
      "suggestions": {
        "title": "Sugerencias de configuración",
        "expert": {
          "title": "Experto",
          "description": "Registra el recurso de la tarjeta y después añade la tarjeta a mano a cualquier panel de control."
        },
        "recommended": {
          "title": "Recomendado",
          "description": "Usa la tarjeta inteligente de RUBISE como tarjeta de alarma principal. Añádela a mano a Vista general después de registrar el recurso. Si solo quieres una tarjeta visible, puedes quitar u ocultar tú mismo la tarjeta de alarma predeterminada de Home Assistant."
        },
        "compatibility": {
          "title": "Compatibilidad",
          "description": "Usa las dos tarjetas. Deja visible la tarjeta de alarma predeterminada de Home Assistant y añade al lado la tarjeta inteligente de RUBISE."
        }
      },
      "manual": {
        "title": "Configuración manual de la tarjeta",
        "subtitle": "URL del recurso y YAML de ejemplo para la configuración avanzada o manual.",
        "resourceUrl": "URL del recurso",
        "resourceType": "Tipo de recurso",
        "module": "Módulo JavaScript",
        "cardYaml": "YAML de la tarjeta",
        "copyResource": "Copiar la URL del recurso",
        "copyYaml": "Copiar el YAML de la tarjeta",
        "copied": "Copiado"
      }
    },
    "header": {
      "title": "Tarjeta de alarma",
      "description": "Registra el recurso de la tarjeta de RUBISE, reinicia o recarga Home Assistant y después añade y configura cada tarjeta de RUBISE desde el editor de tarjetas del panel de control.",
      "guidance": "Cada tarjeta del panel de control puede tener su propio diseño, tamaño, tema, comportamiento del teclado y presentación de sensores. Los ajustes de cada tarjeta tienen prioridad."
    }
  },
  "notificationsHelp": {
    "tab": "Ayuda",
    "copy": "Copiar",
    "sections": {
      "rules": "Reglas",
      "groups": "Grupos",
      "general": "General",
      "devices": "Dispositivos",
      "escalation": "Escalado",
      "quickSetup": "Configuración completa",
      "editor": "Editor de mensajes",
      "testing": "Lista de pruebas",
      "troubleshooting": "Solución de problemas",
      "history": "Historial de notificaciones",
      "security": "Privacidad y seguridad",
      "overview": "Cómo funcionan las notificaciones",
      "actionable": "Notificaciones interactivas",
      "reminders": "Recordatorios de alarma aún disparada",
      "transports": "Tipos de destino y compatibilidad"
    },
    "copied": "Copiado",
    "historyResults": {
      "failed": {
        "title": "Fallida",
        "description": "RUBISE intentó la solicitud, pero falló o agotó el tiempo de espera. La explicación está depurada."
      },
      "skipped": {
        "title": "Omitida",
        "description": "RUBISE decidió no enviar a este destino porque estaba desactivado, vacío, filtrado, deduplicado o sustituido por otro envío."
      },
      "pending": {
        "title": "Pendiente",
        "description": "La solicitud se inició, pero aún no tiene un resultado final del servicio."
      },
      "accepted": {
        "title": "Aceptada",
        "description": "Home Assistant completó la llamada al servicio notify. Esto no demuestra que el teléfono la mostrara ni que alguien la leyera."
      },
      "interrupted": {
        "title": "Interrumpida",
        "description": "RUBISE se reinició o se recargó antes de conocerse el resultado."
      }
    },
    "content": {
      "escalationEventTitle": "Evento de Home Assistant",
      "placeholderTitle": "Variables",
      "groupsPurposeTitle": "Para qué sirven los grupos",
      "ruleSeverityTitle": "Gravedad del evento",
      "timerModeTitle": "Recordatorio por temporizador",
      "alarmEscalationTitle": "Escalado de alarma",
      "severityTitle": "Comportamiento por gravedad",
      "escalationTargetsTitle": "Destinos adicionales",
      "actionableOptionalTitle": "Opcionales por diseño",
      "compatibilityTitle": "Modo de compatibilidad",
      "clearReplaceTitle": "Borrar y luego sustituir",
      "languageTemplatesTitle": "Plantillas por idioma",
      "rulesPurposeTitle": "Reglas de enrutado de eventos",
      "generalEnableTitle": "Activar las notificaciones",
      "groupResolutionTitle": "Expansión por dispositivo",
      "activityGatedTitle": "Exigir actividad nueva",
      "replaceIncidentTitle": "Sustituir por incidente",
      "deviceLanguageTitle": "Idioma de las notificaciones",
      "platformTitle": "Capacidades de la plataforma",
      "sosActionsTitle": "Acciones sobre incidentes SOS",
      "currentRegistryTitle": "Registro de eventos actual",
      "noPinActionsTitle": "Acciones sin PIN",
      "validationTitle": "Vista previa y validación",
      "historyRetentionTitle": "Retención y borrado",
      "generalShortcutsTitle": "Accesos directos de configuración",
      "writingTitle": "Cómo escribir mensajes útiles",
      "emptyGroupTitle": "Grupos vacíos o desactivados",
      "reminderRepeatTitle": "Repetición y número máximo",
      "defaultModeTitle": "Modo de notificación por defecto",
      "deliveryOrderTitle": "Orden de resolución del comportamiento",
      "deviceTemplatesTitle": "Plantillas por dispositivo",
      "sharedEngineTitle": "Un único motor de envío compartido",
      "volumeOverrideTitle": "Forzado del volumen y del dispositivo",
      "reminderEscalationTitle": "Recordatorio frente a escalado",
      "sosEscalationTitle": "Escalado de SOS y coacción",
      "editorDeliveryTitle": "Sustitución del comportamiento de envío",
      "historyGroupsTitle": "Grupos y dispositivos resueltos",
      "historyDismissedTitle": "Eventos recibidos y descartados",
      "historyPrivacyTitle": "Vista previa de mensajes y privacidad",
      "earlyActivityTitle": "Actividad antes del intervalo",
      "disarmActionTitle": "Desarmar y verificación del PIN",
      "receiptTitle": "Política de recibos de la Companion App",
      "ruleTemplateDifferenceTitle": "Reglas de envío frente a plantillas",
      "durableActionsTitle": "Acciones duraderas con protección por PIN",
      "deliveryKeysTitle": "Claves de comportamiento de envío disponibles",
      "ruleTargetsTitle": "Destinos y protección contra duplicados",
      "deviceIdentityTitle": "Identidad y transporte del destino",
      "editorReceiptTitle": "Sustitución de la política de acuse de recibo",
      "groupHistoryTitle": "Historial tras cambios de configuración",
      "receiptKeysTitle": "Claves de política de recibo disponibles",
      "historyReceiptsTitle": "Aceptación del servicio frente a acuse de recibo",
      "deviceLanguageBody": "Cada dispositivo puede recibir su propio idioma, independiente del idioma del panel.",
      "compatibilityBody": "Envía por separado los mensajes del ciclo de vida a los dispositivos con soporte limitado de sustitución.",
      "groupsPurposeBody": "Los grupos ofrecen conjuntos reutilizables de destinatarios, como administradores o contactos de emergencia.",
      "historyGroupsBody": "Un envío a un grupo crea un registro por cada dispositivo resuelto y conserva la ruta original.",
      "escalationTargetsBody": "Los destinos de escalado reciben el aviso tras el retardo y no sustituyen a los destinos inmediatos del evento.",
      "openRubiseBody": "Abrir RUBISE lleva al panel correspondiente. Por sí mismo no cambia el estado de la alarma ni del incidente.",
      "activityGatedBody": "Solo se envía un recordatorio tras una nueva actividad de sensores que cumpla las condiciones mientras la alarma sigue disparada.",
      "ruleSeverityBody": "La gravedad afecta al comportamiento del dispositivo, salvo que exista una sustitución más específica por evento o en el Editor de mensajes.",
      "actionableOptionalBody": "Una notificación puede ser solo informativa. Activa las acciones únicamente donde el control remoto sea adecuado.",
      "templateFallbackDiagram": "sustitución del dispositivo\n  -> sustitución del evento por idioma\n  -> plantilla base del evento\n  -> reserva segura integrada",
      "escalationEventBody": "Un evento opcional permite que las automatizaciones avanzadas reaccionen. Usa un nombre estable y evita incluir secretos en los datos.",
      "sosActionsBody": "Las acciones de SOS para reconocer o cerrar usan la política de control de incidentes y la vía de autorización configurada.",
      "clearReplaceBody": "Borra lo que se mostraba antes de enviar la fase más reciente, sin invalidar las acciones duraderas ni el historial.",
      "deviceTemplatesBody": "Una sustitución por dispositivo puede especializar un único destino. Usa pocas sustituciones para que el texto compartido siga siendo fácil de mantener.",
      "ruleTemplateDifferenceBody": "Las reglas deciden quién recibe un evento. El Editor de mensajes decide qué ven y puede sustituir el comportamiento de envío.",
      "rulesPurposeBody": "Las reglas deciden qué dispositivos o grupos reciben cada evento estructurado. No se comparan con los títulos de los mensajes ya generados.",
      "disarmActionBody": "Desarmar con protección por PIN abre el flujo seguro de RUBISE. Los PIN nunca se guardan en las plantillas ni en el historial de notificaciones.",
      "validationBody": "Previsualiza cada idioma y prueba el dispositivo previsto, los nombres largos, las etiquetas de las acciones, la gravedad, el comportamiento y los acuses de recibo.",
      "historyRetentionBody": "Borrar elimina solo los registros de envío de notificaciones, no el historial de alarmas, el historial de SOS, la configuración ni los incidentes.",
      "noPinActionsBody": "Las acciones sin PIN exigen una configuración explícita y un alcance limitado; no deben convertirse en controles permanentes reutilizables.",
      "replaceIncidentBody": "Una fase superior del ciclo de vida puede sustituir visualmente a una fase anterior. Alarma disparada debe seguir siendo más reciente que Retardo de entrada.",
      "escalationSafety": "El escalado puede avisar a más personas o revelar el estado de SOS. Prueba los retardos, los límites de repetición, los destinatarios y los oyentes.",
      "historyDismissedBody": "Las marcas de tiempo de recibido y descartado, cuando hay soporte, son indicios de interacción con el dispositivo. Descartado puede significar que se cerró o que se sustituyó.",
      "groupHistoryBody": "El Historial conserva instantáneas seguras de los nombres de destinos y de grupos durante su periodo de conservación, sin conservar credenciales de servicios.",
      "placeholderBody": "Usa solo las variables indicadas para el evento. Prueba el contexto opcional ausente en lugar de insertar en silencio datos que no vienen al caso.",
      "quickSetupIntro": "Completa estos pasos en orden para una primera configuración predecible. Prueba cada capa antes de añadir escalado o sustituciones de dispositivo.",
      "alarmEscalationBody": "Configura el retardo, la gravedad, los destinos adicionales, el evento opcional, el intervalo de repetición y el máximo de repeticiones para las alarmas sin resolver.",
      "sosEscalationBody": "El escalado de SOS es independiente. La coacción silenciosa puede revelar un estado de emergencia, así que elige destinos de confianza y prueba el flujo.",
      "editorDeliveryBody": "Heredar mantiene el comportamiento normal. Silencio, Vibración o Sonido explícitos sustituyen esa plantilla de evento y se registran en el historial.",
      "escalationIntro": "El escalado solo se ejecuta cuando una alarma o un incidente SOS sigue sin resolverse tras su retardo. Primero se avisa a los destinos inmediatos.",
      "testingIntro": "Prueba desde el envío sencillo hasta el comportamiento del ciclo de vida. Una prueba básica no demuestra el enrutado de alarmas, la sustitución, las acciones ni los acuses de recibo.",
      "emptyGroupBody": "Un grupo sin destinos activados no puede enviar nada. RUBISE registra un resultado de omitido seguro y no inventa un destinatario alternativo.",
      "historyIntro": "El historial de notificaciones es un registro operativo de corta retención que explica por qué RUBISE eligió un destino y qué pudo verificar.",
      "deviceIdentityBody": "Elige el destino o el identificador exactos descubiertos para el punto final. El nombre descriptivo de RUBISE es solo una etiqueta; el envío usa el tipo de destino y el identificador de transporte guardados.",
      "severityBody": "Información, Advertencia, Crítica y Emergencia pueden resolverse como silencio, vibración o sonido. Las sustituciones explícitas del Editor de mensajes tienen prioridad.",
      "generalShortcutsBody": "Usa los accesos directos de General para ir directamente a los ajustes relacionados. Cambiar de pestaña conserva los valores de los borradores que ya tiene Notificaciones.",
      "reminderRepeatBody": "La repetición controla los recordatorios posteriores. Un máximo limita los envíos; cero puede continuar hasta que se resuelva, donde la interfaz lo indique.",
      "actionableIntro": "Las notificaciones con acciones añaden comandos como Desarmar o Abrir RUBISE. Las solicitudes siguen pasando por la autorización y las comprobaciones de estado de RUBISE.",
      "timerModeBody": "Cuando no se exige actividad nueva, el recordatorio se envía según el intervalo configurado. El mensaje se centra en cuánto tiempo lleva disparada la alarma.",
      "actionSecurityWarning": "Trata las notificaciones con acciones como mandos a distancia. Da prioridad a la protección por PIN, los dispositivos de confianza y el conjunto de acciones menos potente que necesites.",
      "languageTemplatesBody": "Edita un evento y un idioma cada vez. El idioma del dispositivo selecciona el catálogo que se muestra, y el texto personalizado que falte sigue la cadena de reserva.",
      "reminderEscalationBody": "Los recordatorios mantienen informados a los destinatarios actuales. El escalado puede avisar a más destinatarios o lanzar un evento de automatización pasado otro retardo.",
      "writingBody": "Empieza por el hecho del ciclo de vida y sigue con el origen y el momento. En los recordatorios, lo principal es la duración de la alarma y la actividad de los sensores es contexto de apoyo.",
      "historyReceiptsBody": "Aceptada significa que Home Assistant completó la llamada al servicio. Confirmada por Companion significa que llegó un evento correlacionado de la app. Ninguna de las dos demuestra que alguien lo leyera.",
      "platformBody": "Android e iOS se diferencian en canales, sustitución, recibos y acciones. RUBISE aplica los campos seguros compatibles manteniendo coherente el enrutado.",
      "editorIntro": "El Editor de mensajes personaliza los títulos, los textos, el comportamiento, la política de acuse de recibo y las acciones de los eventos registrados, sin cambiar las reglas de envío.",
      "earlyActivityBody": "La actividad puede detectarse antes de que toque un recordatorio. El motor espera a la condición de tiempo configurada en lugar de enviar duplicados sin control.",
      "editorReceiptBody": "Heredar usa la política del dispositivo. Solicitar acuse pide a las apps Companion compatibles eventos de correlación. No solicitado evita esperar.",
      "globalDisableWarning": "Desactivar las notificaciones puede eliminar las vías de aviso y de control remoto. Verifica de forma independiente las sirenas y los paneles locales antes de fiarte de esta configuración.",
      "overrideWarning": "El forzado del sonido o del volumen puede saltarse lo que se espera habitualmente del volumen o del modo de concentración de un teléfono. Resérvalo para vías urgentes deliberadas y prueba todos los dispositivos.",
      "durableActionsBody": "Una notificación más reciente o una sustitución visual no invalida una acción antigua protegida por PIN. El resultado lo deciden un PIN válido y el estado actual.",
      "volumeOverrideBody": "Las cargas de forzado de la plataforma pueden saltarse el comportamiento de sonido habitual del teléfono para las gravedades seleccionadas. La compatibilidad varía según el sistema operativo y la versión de la aplicación.",
      "securityIntro": "Las notificaciones pueden exponer el estado del hogar y ofrecer control remoto. Aplica el mínimo privilegio a los destinatarios, las acciones, las vistas previas y las sustituciones urgentes.",
      "historyPrivacyBody": "El almacenamiento de vistas previas está desactivado de forma predeterminada. Nunca se deben guardar los PIN, los tokens de acción, las credenciales, los ID de llavero, las coordenadas, los secretos de servicios ni los datos sin procesar.",
      "deliveryOrderBody": "RUBISE resuelve primero una sustitución explícita del Editor de mensajes, después la política del evento y del flujo de alarma, luego el comportamiento por gravedad y, por último, el valor por defecto del dispositivo.",
      "remindersIntro": "Los recordatorios de alarma aún disparada indican que la alarma sigue Disparada. Son independientes de la notificación inicial Alarma disparada y de las alertas solo de sensores.",
      "ruleTargetsBody": "Selecciona solo los destinatarios que necesiten el evento. Los dispositivos directos y los grupos pueden resolverse en el mismo punto final; el enrutado aplica protección contra duplicados por evento y destino.",
      "groupResolutionBody": "En el momento del envío, un grupo se expande a los dispositivos activados. Cada destino recibe su propio idioma, comportamiento, llamada al servicio y registro del Historial, conservando la ruta del grupo.",
      "defaultModeBody": "Los eventos de disparo de la alarma y los eventos sin un comportamiento más específico usan el valor por defecto del dispositivo. Las etiquetas de gravedad clasifican otros eventos y no sustituyen el valor por defecto del flujo de alarma.",
      "currentRegistryBody": "El sistema en ejecución informa de {{count}} definiciones de eventos de notificación registradas. Los ID técnicos se muestran para la automatización y la resolución de problemas; los mensajes normales usan etiquetas traducidas.",
      "currentRegistryBody_one": "El sistema en ejecución informa de {{count}} definición de evento de notificación registrada. Los ID técnicos se muestran para la automatización y la resolución de problemas; los mensajes normales usan etiquetas traducidas.",
      "receiptBody": "Que Home Assistant acepte solo demuestra que la llamada notify se completó. Las Companion Apps compatibles pueden emitir después eventos de recibido o de cerrado. Son señales de la aplicación, no una prueba de que una persona leyera el mensaje.",
      "devicesIntro": "Un dispositivo de notificación es un destino de RUBISE respaldado por un transporte de Home Assistant con tipo. Guarda el idioma, el comportamiento por defecto, el comportamiento por gravedad, la política de recibos, los metadatos de la plataforma y las capacidades, con independencia de su etiqueta descriptiva.",
      "entryTriggeredBoundary": "El retardo de entrada es solo un aviso previo al disparo. Si la alarma pasa a Disparada, RUBISE crea y envía por separado la notificación Alarma disparada. El retardo de entrada nunca debe suprimirla ni sustituirla.",
      "generalEnableBody": "El interruptor global controla el envío de notificaciones de RUBISE. Desactivarlo pausa los envíos normales, pero no cambia el estado de la alarma, los incidentes, las reglas, los registros de dispositivos ni las notificaciones de Home Assistant creadas en otro lugar.",
      "overviewIntro": "RUBISE crea un evento estructurado, resuelve las reglas y los destinos, genera el idioma y la plantilla correctos, aplica el comportamiento de envío, pide a Home Assistant que llame a cada servicio notify y registra un resultado de envío por cada dispositivo resuelto.",
      "pipelineDiagram": "Evento de RUBISE\n  -> configuración del evento y reglas de enrutado\n  -> resolución de grupos y dispositivos\n  -> idioma y plantilla del mensaje\n  -> gravedad y comportamiento de envío\n  -> servicio notify de Home Assistant\n  -> recibo opcional de la Companion App\n  -> Historial de notificaciones",
      "sharedEngineBody": "El ciclo de la alarma, el SOS, las alertas de sensores, los recordatorios, el escalado, el acceso temporal, la salida del teléfono, los mensajes del sistema y los envíos de prueba usan el mismo modelo de dispositivos, grupos, comportamiento, idioma e historial. Un fallo al escribir el historial nunca debe bloquear una notificación de alarma o de SOS.",
      "openRubiseTitle": "Abrir RUBISE",
      "mobileAppTransportTitle": "App móvil",
      "html5TransportTitle": "Notificación push del navegador (HTML5)",
      "notifyEntityTransportTitle": "Entidad notify",
      "legacyTransportTitle": "Servicio notify heredado",
      "eventOutputTransportTitle": "Salida de evento",
      "transportDiscoveryTitle": "Descubrimiento y propiedad",
      "capabilityNegotiationTitle": "Envío según las capacidades",
      "transportReceiptTitle": "Límites de la aceptación y del recibo",
      "legacyTransportBody": "Llama a un servicio notify configurado explícitamente para las integraciones que no exponen una entidad notify. Esto conserva la compatibilidad, pero las opciones específicas del servicio no se tratan como capacidades portátiles.",
      "transportsIntro": "RUBISE normaliza varios transportes de notificación de Home Assistant en un único modelo de enrutado. El tipo de destino determina qué funciones de envío están disponibles; las funciones no compatibles se omiten en lugar de suponerse.",
      "mobileAppTransportBody": "Llama a un servicio notify.mobile_app_* que pertenece al registro de una Companion App. Es el tipo de destino más completo y puede admitir botones interactivos, opciones de envío de Android o iOS, comportamiento de sustitución y eventos de recibo de la Companion App.",
      "transportDiscoveryBody": "El descubrimiento usa el registro de Home Assistant y los metadatos de servicios cuando están disponibles. Revisa a mano los candidatos ambiguos; RUBISE no debe asignar la propiedad por coincidencia aproximada de nombres ni redirigir en silencio un destino a otro dispositivo del hogar.",
      "notifyEntityTransportBody": "Llama a una entidad notify.* descubierta mediante la acción notify admitida de Home Assistant. Las capacidades dependen de la integración propietaria de la entidad, así que RUBISE envía el sobre portátil de título y mensaje salvo que se declare una compatibilidad más rica.",
      "html5TransportBody": "Usa las notificaciones push HTML5 de Home Assistant para los navegadores registrados. Los permisos del navegador, las restricciones en segundo plano y el estado de la suscripción afectan al envío. Si un registro caduca, registra de nuevo ese navegador, recarga las notificaciones push HTML5, vuelve a comprobar y sustituye el endpoint guardado cuando aparezca uno nuevo. RUBISE conserva el destino estable y sus rutas. No se dan por supuestas las acciones solo móviles, los canales de plataforma ni la confirmación de recibo de la Companion App.",
      "capabilityNegotiationBody": "Las acciones, las solicitudes de recibo, los forzados de sonido, las cargas de plataforma y los metadatos de sustitución solo se aplican cuando el destino declara que los admite. El idioma, las plantillas, los grupos, las reglas y el Historial son comunes a todos los tipos de destino.",
      "eventOutputTransportBody": "Lanza un evento de Home Assistant con un sobre de notificación acotado y versionado. Está pensado para automatizaciones y puentes de compatibilidad, no como prueba de que se entregó al dispositivo. Los modos de evento directo y compartido, y las plantillas estándar o mínimas, controlan el enrutado y el detalle.",
      "eventOutputPrivacyHelp": "Las salidas de evento pueden exponer a las automatizaciones el contexto de notificación y de alarma ya generado. Usa la salida mínima siempre que puedas, valida la versión del esquema y reenvía solo los campos necesarios. RUBISE nunca incluye PIN, tokens de acción, secretos de credenciales ni coordenadas de ubicación sin procesar en el sobre canónico.",
      "transportReceiptBody": "Aceptado significa que Home Assistant completó la llamada al servicio o a la acción. Los destinos de la Companion App compatibles pueden confirmar más tarde un recibo de la aplicación, y los navegadores HTML5 compatibles pueden emitir llamadas de recibido, pulsado o cerrado. Otras entidades notify, servicios heredados y salidas de evento pueden no tener un recibo comparable en el dispositivo, así que el Historial no debe llamarlos entregados ni leídos."
    },
    "context": {
      "open": "Abrir la ayuda de {{section}}",
      "description": "¿Necesitas orientación sobre esta sección? Abre el tema correspondiente sin salir de Notificaciones."
    },
    "tests": {
      "group": {
        "title": "Expansión de grupos",
        "description": "Confirma que hay un resultado en el historial por cada dispositivo resuelto."
      },
      "severity": {
        "title": "Comportamiento por gravedad",
        "description": "Prueba las asignaciones de Información, Advertencia, Crítica y Emergencia."
      },
      "editor": {
        "title": "Reserva de plantillas",
        "description": "Prueba los idiomas, las etiquetas largas, el contexto ausente y las sustituciones de comportamiento."
      },
      "actionable": {
        "title": "Autorización de acciones",
        "description": "Prueba PIN válidos y no válidos, el rechazo por estado, las acciones antiguas duraderas y el control de incidentes."
      },
      "basic": {
        "title": "Envío básico a dispositivos",
        "description": "Envía una prueba normal a cada dispositivo configurado."
      },
      "reminder": {
        "title": "Recordatorio de alarma aún disparada",
        "description": "Verifica el momento, el filtrado por actividad, el texto centrado en la alarma y la parada."
      },
      "override": {
        "title": "Sustitución de sonido y volumen",
        "description": "Verifica los eventos urgentes en el teléfono real, con sus ajustes de concentración y volumen."
      },
      "escalation": {
        "title": "Retardo y repeticiones del escalado",
        "description": "Verifica los destinos adicionales, el lanzamiento del evento, el intervalo y el número máximo."
      },
      "lifecycle": {
        "title": "Del retardo de entrada a Alarma disparada",
        "description": "Deja que expire el retardo de entrada y verifica que haya una notificación Alarma disparada independiente y su registro en el historial."
      },
      "receipt": {
        "title": "Correlación de acuses de recibo",
        "description": "Verifica que los eventos de recibido o descartado, cuando hay soporte, coinciden con la fila correcta; los acuses ausentes siguen siendo desconocidos."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "No se envió nada",
        "description": "Comprueba el interruptor global, la regla del evento, el dispositivo, el servicio notify, la pertenencia al grupo y el historial de omitidas."
      },
      "actionRejected": {
        "title": "Se rechazó una acción",
        "description": "Comprueba la autorización por PIN, el bloqueo, el estado actual, los permisos y el alcance sin PIN."
      },
      "noSound": {
        "title": "El teléfono no sonó",
        "description": "Comprueba el comportamiento resuelto, la asignación de gravedad, el canal, el modo de concentración, el volumen y las restricciones de la plataforma."
      },
      "olderAction": {
        "title": "Una acción antigua sigue funcionando",
        "description": "Es lo esperado en las acciones duraderas protegidas por PIN; el resultado lo deciden un PIN válido y el estado actual."
      },
      "overrideMissing": {
        "title": "La sustitución del volumen no se aplicó",
        "description": "Verifica la gravedad seleccionada, el comportamiento Sonido efectivo, el soporte de la plataforma y los detalles del historial."
      },
      "editorOverride": {
        "title": "El comportamiento del Editor de mensajes es distinto",
        "description": "Una sustitución explícita del evento tiene prioridad sobre los valores predeterminados del dispositivo. Elige Heredar para restablecer la resolución normal."
      },
      "partialGroup": {
        "title": "Solo una parte del grupo la recibió",
        "description": "Filtra por grupo y compara cada dispositivo para ver resultados desactivados, omitidos, fallidos o no compatibles."
      },
      "actionsMissing": {
        "title": "Faltan las acciones de la notificación",
        "description": "Confirma que el evento y el dispositivo admiten acciones y que el envío usó una vía con acciones."
      },
      "receiptMissing": {
        "title": "No apareció ningún acuse de Companion",
        "description": "El soporte varía. Confirma que se solicitó el acuse y revisa los diagnósticos sin correlacionar. La ausencia es desconocida, no prueba de fallo."
      },
      "triggerMissing": {
        "title": "Llegó Retardo de entrada pero no Alarma disparada",
        "description": "Confirma que la alarma llegó a Disparada y que Alarma disparada está activada y enrutada. El retardo de entrada nunca la sustituye."
      },
      "acceptedNotReceived": {
        "title": "El historial dice Aceptada pero el teléfono no la mostró",
        "description": "Aceptada solo significa que Home Assistant aceptó la llamada. Comprueba la red, el registro de la app, las restricciones del sistema operativo, los canales y los permisos."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Envía una prueba básica",
        "description": "Confirma que Home Assistant acepta la llamada al servicio y que el destino previsto la recibe."
      },
      "rules": {
        "title": "Asigna reglas a los eventos",
        "description": "Elige destinatarios y gravedad para los eventos registrados."
      },
      "editor": {
        "title": "Personaliza los mensajes",
        "description": "Previsualiza las traducciones, las variables, el comportamiento, la política de acuse de recibo y las acciones."
      },
      "reminders": {
        "title": "Configura los recordatorios",
        "description": "Elige solo temporizador o filtrado por actividad, la repetición y los límites."
      },
      "configureDevice": {
        "title": "Configura cada dispositivo",
        "description": "Define el idioma, el modo predeterminado, el comportamiento por gravedad, la política de acuse de recibo y las sustituciones de plataforma necesarias."
      },
      "groups": {
        "title": "Crea grupos de destinatarios",
        "description": "Crea grupos reutilizables y comprueba que todos los miembros estén activados."
      },
      "discover": {
        "title": "Descubre o añade dispositivos",
        "description": "Registra cada servicio notify previsto y ponle un nombre claro."
      },
      "actionable": {
        "title": "Activa las acciones necesarias",
        "description": "Da prioridad a las acciones protegidas por PIN y prueba tanto el rechazo como el éxito."
      },
      "escalation": {
        "title": "Añade el escalado con cuidado",
        "description": "Selecciona destinos adicionales con retardo, eventos opcionales y repeticiones limitadas."
      },
      "history": {
        "title": "Verifica el historial de notificaciones",
        "description": "Revisa por dispositivo los intentos, las rutas, la aceptación, los acuses de recibo, los fallos y las omisiones."
      },
      "enable": {
        "title": "Activa el envío de notificaciones",
        "description": "Activa Notificaciones y confirma que los servicios notify de Home Assistant están disponibles."
      }
    },
    "title": "Ayuda de notificaciones",
    "tableOfContents": "Temas de ayuda de notificaciones",
    "copyAria": "Copiar el ejemplo al portapapeles",
    "unavailable": "La ayuda de notificaciones no está disponible temporalmente.",
    "deliveryUnaffected": "La configuración y el envío de las notificaciones siguen disponibles.",
    "security": {
      "coordinates": "Las notificaciones y su historial no deben guardar coordenadas GPS ni datos de rastreadores.",
      "receipts": "Los acuses de Companion confirman un evento correlacionado de la app, no que una persona leyera o entendiera un mensaje.",
      "tokens": "Las firmas de acciones, las URL de webhooks, las credenciales de servicios y los datos sin procesar se excluyen del historial y de los metadatos de la ayuda que ve el usuario.",
      "sharedDevices": "Revisa las tabletas compartidas, los grupos, los destinos de escalado y las vistas previas, porque los mensajes pueden revelar información del hogar y de seguridad.",
      "pin": "Los PIN solo se validan mediante flujos seguros de alarma o de incidentes, y nunca deben aparecer en plantillas, vistas previas, historial ni diagnósticos."
    },
    "readOnly": "Esta guía es de solo lectura. Abrirla no guarda ajustes, no descarta borradores ni envía notificaciones.",
    "metadataUnavailable": "No se pudo cargar el registro de notificaciones en vivo. La guía de configuración sigue disponible, pero las listas técnicas pueden estar incompletas.",
    "introduction": "Configura, prueba y resuelve problemas de las notificaciones de RUBISE, desde el enrutado hasta la recepción en el dispositivo. Esta guía sigue el motor de notificaciones actual."
  },
  "credentialManager": {
    "title": "Gestor de credenciales",
    "tabs": {
      "credentials": "Credenciales",
      "help": "Ayuda",
      "readers": "Lectores"
    },
    "actions": {
      "activity": "Actividad",
      "test": "Probar",
      "add": "Añadir credencial",
      "close": "Cerrar",
      "next": "Siguiente",
      "previous": "Anterior",
      "addOverride": "Añadir sustitución",
      "removeSource": "Quitar el origen",
      "applyFilters": "Aplicar filtros",
      "runSafeTest": "Ejecutar la prueba segura",
      "removeOverride": "Quitar sustitución",
      "enroll": "Registrar credencial",
      "forgetReader": "Olvidar el lector obsoleto",
      "configureBehavior": "Configurar el comportamiento del lector",
      "configureSource": "Configurar o quitar el origen",
      "clearAll": "Borrar todo",
      "cleanupNow": "Limpiar ahora",
      "deleteFiltered": "Eliminar lo filtrado",
      "enableReader": "Activar el lector",
      "disableReader": "Desactivar el lector",
      "restoreReader": "Restaurar el lector",
      "configureDefault": "Configurar el valor por defecto"
    },
    "labels": {
      "active": "Activa",
      "signed_out": "Sesión cerrada",
      "disabled": "Desactivada",
      "removed": "Quitada",
      "unavailable": "No disponible",
      "event": "Evento",
      "result": "Resultado",
      "allUsers": "Todos los usuarios",
      "allCredentials": "Todas las credenciales",
      "allReaders": "Todos los lectores",
      "chooseCredential": "Elegir credencial",
      "chooseReader": "Elegir lector",
      "unknownReader": "Lector desconocido",
      "reader": "Lector",
      "orphaned": "Huérfana",
      "replaced": "Sustituida",
      "credential": "Credencial",
      "unknownUser": "Usuario desconocido",
      "securityCapability": "Capacidad de seguridad",
      "additionalVerification": "Verificación adicional",
      "review": "Revisar",
      "user": "Usuario",
      "label": "Etiqueta"
    },
    "behavior": {
      "identifyOnly": "Solo identificar",
      "directAction": "Acción directa",
      "singleAction": "Acción única",
      "credentialOnly": "Solo credencial",
      "authorizeNextAction": "Autenticación",
      "credentialThenPin": "Credencial y luego PIN",
      "stateAware": "Armar / Desarmar según el estado",
      "inheritReader": "Heredar del lector"
    },
    "readers": {
      "overrides": "Sustituciones por credencial y lector",
      "sources": {
        "homeAssistant": "Etiquetas de Home Assistant",
        "esphome": "Lectores ESPHome",
        "mqtt": "Lectores MQTT",
        "rfBridge": "Lectores del RF Bridge",
        "external": "Lectores externos",
        "companion": "Lectores de Home Assistant / Companion"
      },
      "safeFallback": "Alternativa segura del sistema",
      "inactiveGroup": "No disponibles, quitados y huérfanos",
      "safeFallbackHelp": "Solo se usa cuando ni una sustitución de credencial y lector ni el valor por defecto del lector eligen un comportamiento.",
      "overridesHelp": "Úsalas solo cuando una credencial deba comportarse de forma distinta en un lector concreto. Las sustituciones por pareja prevalecen sobre el valor por defecto de la credencial; las sustituciones huérfanas siguen visibles, pero no pueden conceder autoridad.",
      "retiredHelp": "Este lector se conserva para la auditoría y para ver las políticas huérfanas. No puede identificar, autorizar, registrar ni ejecutar acciones.",
      "pairHelp": "Esta excepción se aplica solo a la credencial y al lector indicados arriba. Quítala para volver al valor por defecto de la credencial.",
      "openEsphomeManager": "Abrir el gestor de ESPHome",
      "labels": {
        "growStatus": "Módulo Grow",
        "desiredMethod": "Método deseado",
        "expectedFirmware": "Firmware esperado",
        "observedFirmware": "Firmware observado"
      },
      "readiness": {
        "ready": "Listo para el registro",
        "notReady": "No está listo para el registro"
      },
      "chooseExactBinding": "Elige una vinculación de lector exacta",
      "availableUnlinked": "Lectores ESPHome disponibles / sin vincular",
      "physicalManagedByEsphome": "Lector físico gestionado por el gestor de ESPHome",
      "exactBindingRequired": "Selecciona una vinculación de lector actual con una identidad de lector verificada antes de iniciar el registro de huellas dactilares.",
      "availableUnlinkedHelp": "Revisa los lectores ESPHome gestionados que no están vinculados a una vinculación de lector actual, necesitan reparar su ciclo de vida o están sin conexión.",
      "physicalManagedByEsphomeHelp": "El firmware, la seguridad del módulo, la recuperación, la sustitución y el diagnóstico del hardware se controlan en el gestor de ESPHome. El Gestor de credenciales solo gestiona las vinculaciones lógicas y el registro.",
      "templatePolicy": "Plantillas existentes",
      "chooseAdoptUser": "Elige el usuario al que pertenece esta huella dactilar",
      "templatePolicyAdoptConfirm": "Adoptar la plantilla coincidente",
      "templatePolicyFresh": "Registrar en la siguiente posición vacía",
      "templatePolicyErase": "Borrar las plantillas y registrar de nuevo",
      "templatePolicyAdopt": "Conservar y adoptar las plantillas existentes (coincidencia en vivo)",
      "templatePolicyAdoptMatched": "Posición coincidente {{slot}}. Elige el usuario y la etiqueta. El número de posición por sí solo no asigna la propiedad.",
      "templatePolicyHelp": "Adopta una coincidencia en vivo solo después de que se muestre la posición coincidente; el número de posición nunca asigna la propiedad. Borrar elimina todas las plantillas del módulo, incluidas las huellas dactilares ya asignadas a usuarios.",
      "templateInventory": "Inventario del módulo físico: {{occupied}} posiciones ocupadas de {{capacity}}.",
      "policySummary": "Comportamiento: {{behavior}} · Verificación: {{verification}} · Autoridad máxima: {{capability}}"
    },
    "test": {
      "ready": "Lista",
      "needsAttention": "Requiere atención",
      "testing": "Probando…",
      "title": "Probar llaveros y huellas",
      "help": "Esta prueba resuelve la disponibilidad de reconocimiento y la política efectiva. Nunca registra una credencial ni maneja la alarma.",
      "scanHelp": "Acerca un llavero o un dedo para ver si se reconoce. Durante la prueba, las lecturas en este lector solo muestran un resultado aquí. No controlan la alarma. Los demás lectores funcionan como siempre.",
      "start": "Iniciar prueba",
      "stop": "Detener prueba",
      "waiting": "Esperando una lectura. Tiempo restante: {{time}}",
      "ended": "La prueba ha terminado.",
      "endedArmed": "La prueba ha terminado porque la alarma ya no está desarmada. Las lecturas vuelven a funcionar con normalidad.",
      "withoutScan": "Comprobar sin leer",
      "recognized": "Reconocido",
      "notRecognized": "No reconocido",
      "refused": "Reconocido, pero rechazado",
      "outcome": "En uso normal: {{result}}",
      "failed": "No se pudo iniciar o actualizar la prueba de lectura.",
      "reasons": {
        "credentialDisabled": "Esta credencial está desactivada.",
        "userDisabled": "La cuenta de esta persona está desactivada.",
        "access": "El acceso de esta persona no es válido en este momento.",
        "credentialKind": "Este lector no acepta este tipo de credencial.",
        "role": "El rol de esta persona no está permitido en este lector.",
        "credentialReader": "Esta credencial no está permitida en este lector.",
        "reader": "Este lector está desactivado o no es lo bastante fiable.",
        "action": "Esta acción no está permitida o no está configurada.",
        "tagContent": "El contenido del llavero ha cambiado o no se puede comprobar.",
        "fingerprintModule": "El módulo de huellas no pudo verificar esta lectura."
      }
    },
    "help": {
      "policy": "Política",
      "troubleshooting": "Resolución de problemas",
      "verify": "Verificar",
      "present": "Presentar",
      "security": "Seguridad",
      "ownership": "Propiedad",
      "flow": "Cómo funciona",
      "applyPolicy": "Aplicar la política",
      "flowTitle": "Flujo de credenciales",
      "topics": "Temas de ayuda del Gestor de credenciales",
      "presentHelp": "Un lector informa de un alias de credencial.",
      "verifyHelp": "RUBISE identifica a su usuario y comprueba el acceso.",
      "applyPolicyHelp": "Sustitución, valor por defecto del lector y después alternativa segura.",
      "troubleshootingHelp": "Usa Probar para confirmar el reconocimiento y la política efectiva sin armar ni desarmar. Configura el transporte de ESPHome y MQTT desde sus propios paneles. Los lectores quitados siguen visibles para la auditoría hasta que se olviden expresamente."
    },
    "activity": {
      "loading": "Cargando…",
      "title": "Actividad de credenciales",
      "records": "{{count}} registros · página {{page}} de {{pages}}",
      "records_one": "{{count}} registro · página {{page}} de {{pages}}",
      "cleanupHelp": "Las acciones de limpieza requieren un PIN de administrador y la autorización del Bloqueo de configuración. Eliminar lo filtrado exige al menos un filtro activo.",
      "entry": "Actividad de credenciales",
      "actions": {
        "credential_authenticated": "Credencial aceptada",
        "credential_denied": "Credencial denegada",
        "credential_identity_denied": "Credencial denegada",
        "credential_identity_seen": "Credencial reconocida",
        "credential_identity_missing": "Credencial desconocida",
        "credential_identity_unknown_reader": "Lectura desde un lector desconocido",
        "credential_identity_created": "Credencial creada",
        "credential_identity_deleted": "Credencial eliminada",
        "credential_alias_added": "Alias añadido",
        "credential_alias_deleted": "Alias eliminado",
        "credential_alias_revoked": "Alias revocado",
        "credential_removed": "Credencial quitada",
        "credential_authorization_defaults_changed": "Valores de autorización por defecto modificados",
        "credential_enrollment_started": "Registro iniciado",
        "credential_enrollment_scan_captured": "Lectura de registro capturada",
        "credential_enrollment_verified": "Registro verificado",
        "credential_enrollment_completed": "Registro completado",
        "credential_enrollment_cancelled": "Registro cancelado",
        "credential_enrollment_failed": "Registro fallido",
        "credential_enrollment_confirmation_failed": "Falló la confirmación del registro",
        "credential_enrollment_duplicate": "Credencial ya registrada",
        "credential_enrollment_mismatch": "Las lecturas del registro no coincidieron",
        "credential_enrollment_wrong_device": "Lectura desde un lector equivocado",
        "credential_enrollment_inventory_rejected": "Inventario del lector rechazado",
        "credential_enrollment_event_ignored": "Evento de registro ignorado",
        "credential_enrollment_changed": "Registro modificado",
        "credential_enrollment_update": "Registro actualizado",
        "credential_session_started": "Autorización iniciada",
        "credential_session_consumed": "Autorización utilizada",
        "credential_session_denied": "Autorización denegada",
        "credential_session_expired": "Autorización caducada",
        "credential_session_invalidated": "Autorización cancelada",
        "credential_session_absent": "Sin autorización activa",
        "credential_issuance_prepared": "Emisión de credencial preparada",
        "credential_issuance_cancelled": "Emisión de credencial cancelada",
        "credential_issued": "Credencial emitida",
        "fingerprint_backend_mapping_removed": "Asignación de huella dactilar quitada",
        "fingerprint_delete_requested": "Eliminación de huella dactilar solicitada",
        "credential_scan_test_started": "Prueba de lectura iniciada",
        "credential_scan_test_ended": "Prueba de lectura terminada"
      },
      "results": {
        "success": "Correcto",
        "failure": "Fallido",
        "denied": "Denegado",
        "accepted": "Aceptado",
        "failed": "Fallido",
        "info": "Info",
        "pending": "Pendiente",
        "cancelled": "Cancelado"
      }
    },
    "add": {
      "failed": "No se pudo crear la credencial.",
      "help": "Crea primero la credencial lógica. Permanece inactiva hasta que registres o vincules un alias de lector."
    },
    "discovery": {
      "notAdded": "No añadido",
      "added": "Añadido",
      "add": "Añadir desactivado",
      "deviceId": "ID de dispositivo de Home Assistant",
      "title": "Buscar lectores",
      "scanning": "Buscando lectores…",
      "scan": "Buscar posibles lectores",
      "showAll": "Mostrar todos los dispositivos de HA",
      "unknownIntegration": "Integración desconocida",
      "manual": "Avanzado: añadir por ID de dispositivo de Home Assistant",
      "help": "Busca dispositivos de Home Assistant que emitan eventos tag_scanned y lectores ESPHome gestionados. Los lectores nuevos empiezan desactivados y en Solo identificar. Un lector de Home Assistant también se puede aprender de forma segura cuando llega su primera lectura.",
      "working": "Trabajando…",
      "actions": {
        "enable": "Activar el lector",
        "restore": "Restaurar el lector",
        "open": "Abrir el lector",
        "diagnose": "Diagnosticar el lector",
        "add_to_reader_bindings": "Añadir a las vinculaciones de lectores",
        "forget_and_add": "Olvidar la supresión y añadir",
        "retire_and_add": "Retirar la vinculación obsoleta y añadir"
      },
      "states": {
        "not_registered": "Sin registrar",
        "active_current": "Vinculación actual",
        "offline": "El lector está sin conexión",
        "stale_incarnation": "Encarnación obsoleta del lector",
        "suppressed": "El redescubrimiento está suprimido",
        "disabled_current": "La vinculación actual está desactivada",
        "excluded_current": "La vinculación actual está excluida"
      },
      "actionFailed": "No se pudo completar la acción del ciclo de vida del lector.",
      "noEsphomeReaders": "No se encontraron lectores de credenciales ESPHome disponibles o sin vincular."
    },
    "defaults": {
      "title": "Valores por defecto de las credenciales",
      "help": "Elige qué hace normalmente cada credencial en cualquier lector compatible. Una sustitución específica de credencial y lector sigue prevaleciendo."
    },
    "scope": {
      "manualCompatibility": "Avanzado: ID de controles heredados o externos",
      "selectedHelp": "Solo pueden consumir la autorización los controles de RUBISE o de Home Assistant marcados.",
      "anyHelp": "Puede consumirla cualquier control interactivo de alarma admitido de RUBISE o de Home Assistant. Las automatizaciones en segundo plano y las operaciones administrativas siguen excluidas.",
      "linkedHelp": "Solo pueden consumir la autorización los controles vinculados física o lógicamente a este lector. Un lector gestionado dedicado se vincula a los controles interactivos de alarma integrados de RUBISE; un panel de alarma gestionado se vincula a sí mismo. Para otros lectores sin vincular, usa Controles seleccionados."
    },
    "policy": {
      "inheritHelp": "Usa la siguiente política configurada en la cadena de prioridad.",
      "identifyHelp": "Registra quién presentó la credencial, pero no autoriza ni maneja la alarma.",
      "authenticateHelp": "Crea una autorización breve, de un solo uso, para la siguiente acción interactiva admisible de la alarma.",
      "directHelp": "Solicita de inmediato la acción de alarma configurada una vez superadas todas las comprobaciones de acceso y del lector."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Este firmware usa un flujo de reflasheo protegido. Abre la definición enlazada del Generador de ESPHome, completa la fase de flasheo indicada y vuelve aquí cuando el lector se reconecte.",
      "shortStates": {
        "offline": "Sin conexión",
        "action_registration_pending": "Acciones pendientes",
        "component_failed": "Componente fallido",
        "firmware_manifest_unavailable": "Falta el manifiesto",
        "firmware_mismatch": "Firmware distinto",
        "native_stage2_required": "Falta la fase 2",
        "native_stage2_ready": "Protegido nativo",
        "protected_verified": "Protegido",
        "unprotected": "Sin protección",
        "provisioning": "Aprovisionando",
        "provisioning_required": "Configuración necesaria",
        "recovery_required": "Recuperación necesaria",
        "verification_unavailable": "Verificación no disponible",
        "inventory_mismatch": "Inventario distinto",
        "replacement_suspected": "Posible sustitución",
        "disabling": "Desactivando",
        "revision_stale": "Reintenta Recuperar",
        "preview_required": "Reabre Recuperar",
        "service_rejected": "Acción rechazada"
      },
      "actions": {
        "recover": "Recuperar",
        "verify": "Verificar ahora",
        "provision": "Configurar el lector",
        "replace": "Sustituir el módulo",
        "disable": "Desactivar la protección",
        "refreshStatus": "Actualizar el estado del firmware",
        "setup_new": "Configurar este módulo",
        "verifyCredentials": "Verificar las credenciales",
        "restore_credentials": "Restaurar las credenciales",
        "enterCredentials": "Introducir las credenciales de autorización del módulo",
        "useFactoryProfile": "Usar el perfil de fábrica estándar de Grow",
        "recoverExisting": "Recuperar el módulo existente",
        "reconnectExisting": "Reconectar el módulo existente",
        "delete_slot": "Eliminar la posición",
        "manageSlots": "Gestionar las posiciones guardadas",
        "reviewSlots": "Revisar las huellas dactilares guardadas",
        "setup_with_templates": "Configurar y revisar las plantillas",
        "reconnect_existing": "Reconectar el módulo registrado"
      },
      "working": "Trabajando…",
      "dialogTitles": {
        "provision": "Proteger el módulo de huellas dactilares",
        "verify": "Verificar el módulo de huellas dactilares",
        "replace": "Sustituir el módulo de huellas dactilares",
        "recover": "Configurar o reparar el lector de huellas dactilares",
        "disable": "Desactivar la protección de huellas dactilares",
        "setup_new": "Proteger y configurar el módulo",
        "restore_credentials": "Restaurar las credenciales verificadas del módulo",
        "restore_credentials_input": "Introducir las credenciales de autorización del módulo",
        "slots": "Posiciones de huellas dactilares guardadas",
        "delete_slot": "Eliminar la posición de huella dactilar guardada",
        "setup_with_templates": "Configurar y revisar las huellas dactilares guardadas",
        "reconnect_existing": "Reconectar el módulo de huellas dactilares registrado"
      },
      "title": "Protección del módulo de huellas dactilares",
      "failure": "Falló la comprobación de protección: {{reason}}",
      "states": {
        "offline": "El lector de huellas dactilares está sin conexión.",
        "action_registration_pending": "El lector está en línea, pero las acciones de Home Assistant necesarias aún se están registrando. Espera un momento y actualiza el estado del firmware.",
        "component_failed": "El módulo de huellas dactilares no respondió por UART. Conecta TX del ESP32 a RX del módulo y RX del ESP32 a TX del módulo, con masa común y 57.600 baudios. Las señales UART usan lógica de 3,3 V, pero no necesariamente es la tensión de alimentación del módulo: conecta V+ del módulo a la tensión que exija su hoja de características (normalmente 5 V en los módulos Grow ópticos de 300 posiciones). No conectes TX con TX.",
        "firmware_manifest_unavailable": "El lector no ha publicado un manifiesto de firmware compatible.",
        "firmware_mismatch": "El firmware en vivo no coincide con el método de seguridad de huellas dactilares configurado.",
        "native_stage2_required": "Está instalada la fase 1 de la protección nativa. Flashea la fase 2 antes del registro o la autenticación.",
        "native_stage2_ready": "La fase 2 de la protección nativa de doble flasheo está activa.",
        "protected_verified": "Este lector está vinculado a su módulo físico de huellas dactilares verificado.",
        "provisioning": "Se está aprovisionando la seguridad del módulo. La autorización por huella dactilar sigue bloqueada.",
        "unprotected": "La vinculación del módulo está desactivada. Podría aceptarse otro módulo con posiciones ocupadas coincidentes.",
        "replacement_suspected": "El módulo conectado no demostró la identidad esperada. La autorización por huella dactilar está en cuarentena.",
        "recovery_required": "El secreto de protección local no está disponible o una operación interrumpida necesita la recuperación de un administrador. Los módulos Grow no se pueden restablecer por software sin una contraseña actual válida; usa la recuperación documentada del fabricante o sustituye el módulo si ningún candidato de la caja fuerte se autentica.",
        "inventory_mismatch": "El inventario de posiciones del módulo cambió de forma inesperada. Revisa el módulo antes de restaurar el acceso con huella dactilar.",
        "provisioning_required": "La protección está activada, pero hay que proteger el módulo físico antes de que las huellas dactilares puedan autorizar acciones.",
        "verification_unavailable": "No se pudo completar la última verificación del módulo. Usa Recuperar antes de usar las huellas dactilares.",
        "disabling": "Se está restableciendo el módulo a los valores de seguridad de fábrica. La autorización por huella dactilar sigue bloqueada hasta que el cambio se guarde de forma duradera.",
        "esphome_entry_unavailable": "La entrada de integración ESPHome del lector no está cargada. Recárgala y confirma que el nodo se vuelve a conectar.",
        "firmware_update_required": "El firmware instalado no puede responder a una solicitud de estado de huella dactilar a demanda. Vuelve a flashearlo con una definición actual de RUBISE.",
        "firmware_response_timeout": "RUBISE solicitó un manifiesto de firmware nuevo, pero el lector no respondió a tiempo. Revisa el permiso de acciones de HA, la conectividad y la acción de estado generada.",
        "ha_actions_disabled": "Home Assistant está bloqueando las acciones enviadas por este dispositivo ESPHome. Abre Configuración > Dispositivos y servicios > ESPHome, abre la configuración de este dispositivo y activa «Permitir que el dispositivo realice acciones de Home Assistant».",
        "ha_actions_unknown": "RUBISE no pudo verificar el permiso de acciones de Home Assistant de este dispositivo ESPHome. Confirma que su entrada de integración de ESPHome sigue siendo propietaria del dispositivo gestionado, está cargada y permite acciones de Home Assistant.",
        "unknown": "No se ha confirmado la disponibilidad de las huellas dactilares. Actualiza o diagnostica el lector en el gestor de ESPHome.",
        "preview_required": "Esta confirmación ha caducado o ya no corresponde al lector. Vuelve a iniciar la acción desde la tarjeta actual del lector.",
        "service_rejected": "Home Assistant rechazó la carga de la acción de huella dactilar. Recarga RUBISE y vuelve a intentar Recuperar. Si persiste, vuelve a flashear el YAML del lector.",
        "revision_stale": "La configuración del lector cambió después de abrirse esta confirmación. Revisa el estado actual y vuelve a iniciar la acción.",
        "verification_required": "El firmware está conectado, pero la credencial del módulo guardada en la caja fuerte no se ha autenticado en esta sesión de arranque. Usa Recuperar."
      },
      "freshEnrollmentRequired": "Hay que volver a registrar todas las huellas dactilares en el módulo de sustitución. No se fía de los números de posición existentes.",
      "previews": {
        "replace": "RUBISE creará una nueva generación de vinculación del módulo. Todas las credenciales de huellas dactilares anteriores se suspenderán y exigirán un registro nuevo.",
        "verify": "RUBISE autenticará el módulo actual y comparará su capacidad, su nivel de seguridad y su inventario completo de posiciones con el registro protegido.",
        "recover": "RUBISE probará primero el secreto actual, los pares de fases parciales guardados y las entradas de recuperación locales no puestas en cuarentena que hayan dejado operaciones interrumpidas. Estas comprobaciones son de solo lectura; la NVM del módulo solo se modifica cuando una de ellas se autentica. Las huellas dactilares siguen bloqueadas hasta que la verificación final tenga éxito.",
        "provision": "RUBISE conservará las plantillas existentes que estén físicamente presentes, establecerá una contraseña y una dirección privadas para el módulo, verificará el inventario de posiciones y vinculará las credenciales a este módulo.",
        "disable": "RUBISE autenticará el módulo actual, restablecerá su contraseña y dirección a los valores de fábrica y luego permitirá la coincidencia heredada solo por posición. Esto reduce la protección frente a sustituciones.",
        "restore_credentials_input": "Introduce una contraseña y una dirección actuales conocidas. RUBISE hace una autenticación y una verificación del inventario de solo lectura antes de ofrecer guardar nada.",
        "setup_new": "Este módulo vacío se autenticó con un perfil de fábrica conocido. Confirma antes de que RUBISE cree una nueva generación de vinculación e instale credenciales de protección aleatorias.",
        "restore_credentials": "La tupla de autorización enviada se autenticó en la sesión de arranque actual. Confirma el resultado censurado antes de restaurar la entrada cifrada de la caja fuerte o de proteger un módulo vacío.",
        "delete_slot": "Revisa esta plantilla física sin vincular antes de eliminarla. Las credenciales vinculadas deben quitarse en el Gestor de credenciales.",
        "slots": "RUBISE autenticará el módulo protegido y leerá su inventario completo de posiciones. Esto no modifica el módulo.",
        "setup_with_templates": "Este módulo, visto por primera vez, se autenticó con un perfil de fábrica conocido y contiene huellas dactilares guardadas. RUBISE lo protegerá sin borrar las plantillas y luego abrirá la revisión de las huellas guardadas.",
        "reconnect_existing": "El inventario del módulo autenticado con los valores de fábrica coincide exactamente con este lector registrado. RUBISE restaurará la tupla protegida existente y conservará su vinculación, generación y asignaciones de credenciales."
      },
      "refreshingStatus": "Actualizando el estado del firmware…",
      "statusReady": "El firmware del lector de huellas dactilares y el módulo Grow están listos para el registro.",
      "credentials": {
        "address": "Dirección actual del módulo",
        "password": "Contraseña actual del módulo",
        "addressHelp": "Exactamente ocho dígitos hexadecimales. Dirección de fábrica estándar: FFFFFFFF.",
        "passwordHelp": "Exactamente ocho dígitos hexadecimales. Se verifica una vez y nunca se devuelve al navegador."
      },
      "appearsFactoryDefault": "Parece de fábrica",
      "inventoryCount": "Número de plantillas verificadas: {{count}}",
      "inventoryCount_one": "Número de plantillas verificadas: {{count}}",
      "detection": {
        "unsupported": "Este firmware no puede realizar la configuración protegida del módulo.",
        "factory_empty": "Parece de fábrica y vacío. Listo para la configuración protegida.",
        "unreachable": "El módulo no respondió a las sondas de detección acotadas, de solo lectura.",
        "known_protected": "La tupla de autorización existente en la caja fuerte autentica este módulo.",
        "ambiguous": "El módulo respondió de forma incoherente. Revisa el diagnóstico antes de cambiar la seguridad.",
        "credentials_required": "El módulo se comunica, pero ninguna de las tuplas de autorización conocidas por RUBISE lo autentica.",
        "factory_with_templates": "Las credenciales de fábrica se autentican, pero existen plantillas. La configuración está bloqueada a la espera de revisar la sustitución o la adopción.",
        "known_recoverable": "Una tupla de autorización guardada para esta misma vinculación de módulo lo autentica. La recuperación conserva sus plantillas, posiciones, generación y vinculaciones de credenciales."
      },
      "credentialResults": {
        "restore_known_binding": "Las credenciales coinciden con la vinculación de módulo de confianza de este lector.",
        "setup_empty": "Las credenciales autentican un módulo vacío. RUBISE las sustituirá por credenciales protegidas nuevas.",
        "inventory_review_required": "Las credenciales se autentican, pero el inventario no puede heredar esta vinculación. Usa la revisión de sustitución o de adopción."
      },
      "credentialsAcknowledgement": "Guarda estas credenciales solo después de que la autenticación en vivo y la verificación del inventario tengan éxito.",
      "credentialsRestored": "Las credenciales de autorización del módulo se verificaron y restauraron. Actualiza la disponibilidad antes del registro.",
      "setupAcknowledgement": "Entiendo que el módulo quedará bloqueado a esta instalación de RUBISE hasta que se desactive la protección en línea.",
      "freshEnrollmentAcknowledgement": "Entiendo que las vinculaciones de huellas dactilares anteriores se suspenderán y que habrá que volver a registrar todas las huellas dactilares.",
      "setupWarnings": "El hardware Grow no puede demostrar que sea realmente nuevo. RUBISE cambiará de forma permanente la contraseña y la dirección de este módulo, y las nuevas credenciales solo existirán en la caja fuerte local cifrada. Las configuraciones de serie o de fábrica no podrán usarlo mientras la protección esté activada. Desactiva la protección con el módulo en línea antes de pasarlo a otro controlador. Perder a la vez la caja fuerte y las credenciales del módulo puede exigir la recuperación del fabricante o sustituir el módulo. La configuración no registra ni borra plantillas de huellas dactilares.",
      "slots": {
        "delete": "Eliminar",
        "slot": "Posición {{slot}}",
        "empty": "{{count}} posiciones vacías",
        "empty_one": "{{count}} posición vacía",
        "identifyAssign": "Identificar y asignar",
        "bindingSummary": "{{bound}} vinculadas · {{unbound}} sin vincular",
        "unbound": "Plantilla física sin vincular",
        "summary": "{{occupied}} de {{capacity}} posiciones ocupadas",
        "none": "El módulo no tiene plantillas de huellas dactilares guardadas.",
        "bound": "Vinculada a {{name}}. Quítala en el Gestor de credenciales.",
        "deleted": "Se eliminó la posición de huella dactilar guardada y se actualizó el inventario verificado.",
        "deleteWarning": "¿Eliminar la plantilla de huella dactilar guardada en la posición física {{slot}}? No se puede deshacer."
      },
      "uiStates": {
        "ready": "Listo",
        "checking": "Comprobando el módulo",
        "reviewTemplates": "Revisar las huellas dactilares guardadas",
        "reconnecting": "Reconectando automáticamente",
        "replacementRequired": "Hace falta revisar la sustitución",
        "reconnectRequired": "Hace falta confirmar la reconexión"
      },
      "reconciliation": {
        "ready": "Módulo verificado automáticamente.",
        "recovered": "La protección interrumpida del módulo se recuperó automáticamente.",
        "factory_empty": "Este módulo parece de fábrica y está listo para configurarse.",
        "unreachable": "El módulo no respondió a las comprobaciones de autorización acotadas.",
        "ambiguous": "El módulo respondió, pero no se pudo clasificar su estado con seguridad.",
        "disable_completed": "La operación interrumpida de desactivación de la protección se completó automáticamente.",
        "inventory_mismatch": "El inventario de huellas dactilares guardado no coincide con este módulo registrado.",
        "credentials_required": "El módulo se comunica, pero ninguna tupla de autorización conocida lo autentica.",
        "factory_with_templates": "Este módulo parece de fábrica y contiene huellas dactilares guardadas que requieren revisión.",
        "factory_reconnect_required": "El módulo registrado usa la autorización de fábrica y requiere confirmar la reconexión.",
        "known_protected": "Se autenticó la tupla de autorización de RUBISE registrada.",
        "unsupported": "El firmware instalado no admite este flujo de reconciliación.",
        "known_recoverable": "Se autenticó una credencial de recuperación guardada. Confirma la recuperación antes de usar este lector."
      }
    },
    "companion": {
      "unassigned": "Sin asignar",
      "assignedUser": "Usuario de RUBISE asignado",
      "chooseUser": "Elige un usuario",
      "status": {
        "ready": "Listo",
        "notReady": "No está listo"
      },
      "actions": {
        "disarm": "Desarmar",
        "arm_home": "Armar (en casa)",
        "arm_away": "Armar (ausente)",
        "arm_night": "Armar (noche)",
        "arm_vacation": "Armar (vacaciones)",
        "arm_custom_bypass": "Armar (anulación personalizada)"
      },
      "profiles": {
        "personal": "Personal",
        "notification_only": "Solo notificaciones",
        "shared_alarm_interface": "Panel de alarma"
      },
      "capabilities": {
        "supported": "Admitida",
        "unsupported": "No admitida",
        "unknown": "Capacidad desconocida"
      },
      "check": "Comprobar la disponibilidad",
      "reason": "Disponibilidad: {{reason}}",
      "unassign": "Desasignar el dispositivo",
      "usageProfile": "Perfil de uso del dispositivo",
      "actionOverrides": "Sustituciones por acción",
      "dialogTitle": "Acciones seguras — {{name}}",
      "secureApproval": "Aprobación segura del dispositivo",
      "policies": {
        "secure_device": "Aprobación segura del dispositivo",
        "secure_device_with_pin_fallback": "Dispositivo seguro, con el PIN como alternativa",
        "rubise_pin": "PIN de RUBISE",
        "inherit": "Heredar la política global"
      },
      "title": "Dispositivos Companion personales",
      "pinFallback": "Permitir el PIN de RUBISE como alternativa",
      "defaultPolicy": "Política predeterminada de acciones protegidas",
      "ready": "La aprobación segura del dispositivo está lista.",
      "userSummary": "{{count}} dispositivos Companion asignados",
      "userSummary_one": "{{count}} dispositivo Companion asignado",
      "saved": "Se ha guardado la seguridad del dispositivo Companion.",
      "notReady": "La aprobación segura del dispositivo no está lista: {{reason}}.",
      "profileHelp": {
        "notification_only": "Solo recibe notificaciones y no puede aprobar acciones protegidas.",
        "personal": "Un dispositivo controlado por un único usuario asignado. Admisible para la aprobación segura del dispositivo.",
        "shared_alarm_interface": "Un control de alarma compartido. Puede recibir notificaciones, pero no puede suplantar a un usuario para la aprobación segura."
      },
      "empty": "No hay destinos de notificación de la app Companion registrados. Descubre uno antes desde Dispositivos.",
      "sosUnchanged": "El reconocimiento y el cierre de SOS conservan sus políticas existentes de PIN de RUBISE y de dispositivos de confianza; este ajuste no amplía la autoridad sobre SOS.",
      "securityWarning": "Asigna solo un dispositivo personal controlado por este usuario. Las tablets de alarma compartidas y los dispositivos que solo reciben notificaciones no pueden aprobar acciones protegidas.",
      "pinFallbackHelp": "Genera la acción de PIN existente cuando no se puede ofrecer con seguridad la aprobación segura. Una discrepancia de seguridad o una repetición nunca recurre al PIN después de pulsar el botón.",
      "secureApprovalHelp": "Permite que este dispositivo personal apruebe una acción de notificación admisible tras autenticarse en el dispositivo. La concesión es de un solo uso, de corta duración y está ligada a este dispositivo, usuario, acción e incidente.",
      "description": "Asigna destinos de notificación de confianza de la app Companion a los usuarios de RUBISE y elige cómo se aprueban las acciones protegidas de la alarma. El Gestor de credenciales es la fuente de verdad de esta relación de seguridad.",
      "configure": "Configurar la seguridad"
    },
    "errors": {
      "haReaderAddFailed": "No se pudo añadir el lector de Home Assistant.",
      "defaultsSaveFailed": "No se pudieron guardar los valores por defecto de las credenciales.",
      "activityLoadFailed": "No se pudo cargar la actividad de las credenciales.",
      "readerPolicySaveFailed": "No se pudo guardar la política del lector de credenciales.",
      "readerRestoreFailed": "No se pudo restaurar el lector de credenciales.",
      "enrollmentFailed": "No se pudo completar el registro de la credencial.",
      "bindingSaveFailed": "No se pudo guardar la vinculación del lector de credenciales.",
      "haDiscoveryFailed": "No se pudo completar el descubrimiento de lectores de Home Assistant.",
      "esphomeDiscoveryFailed": "No se pudo completar el descubrimiento de lectores de ESPHome.",
      "policyTestFailed": "No se pudo completar la prueba de la política de credenciales.",
      "bindingRemoveFailed": "No se pudo quitar la vinculación del lector de credenciales.",
      "activityCleanupFailed": "No se pudo completar la limpieza de la actividad de las credenciales.",
      "fingerprintPreviewFailed": "No se pudo cargar la vista previa de la protección de huellas dactilares.",
      "enrollmentStatusFailed": "No se pudo actualizar el estado del registro de la credencial.",
      "fingerprintOperationFailed": "No se pudo completar la operación de protección de huellas dactilares.",
      "readerLifecycleFailed": "No se pudo completar el cambio de ciclo de vida del lector de credenciales.",
      "alarm_not_disarmed": "Desarma la alarma antes de iniciar una prueba.",
      "test_busy": "Hay otra prueba o un registro en curso. Inténtalo de nuevo cuando termine."
    },
    "capability": {
      "untrusted": "No fiable",
      "identity_only": "Solo identificar",
      "authentication": "Autenticación",
      "direct_action": "Acción directa"
    }
  },
  "mqttReliability": {
    "queueDepth": "Mensajes en cola",
    "overflow": "Mensajes descartados",
    "expired": "Comandos caducados",
    "duplicates": "Comandos duplicados",
    "retainedState": "Estado guardado en el broker",
    "retainedPolicy": "Lecturas guardadas en el broker",
    "ignore": "Ignorar las lecturas guardadas",
    "cleanup": "Limpieza de topics pendiente",
    "state_only": "Mostrar solo el estado guardado",
    "trigger": "Permitir que las lecturas guardadas disparen acciones"
  },
  "cameras": {
    "previewOff": "Vista previa automática desactivada",
    "genericMediaOnly": "Una cámara genérica publica vídeo, no eventos de detección. El estado «idle» de la cámara no indica movimiento ni una persona. Añade un origen de detección de fabricante u ONVIF, o elige abajo una entidad de HA existente.",
    "availableDetectionSources": "Orígenes de detección de Home Assistant",
    "chooseDetectionSource": "Elige un origen de detección",
    "sameDevice": "Mismo dispositivo",
    "sameDeviceSources": "orígenes sin asignar en este dispositivo de HA",
    "noPublishedSources": "Home Assistant no ha publicado ninguna entidad de detección. Solo con la imagen de una cámara no se puede detectar a una persona.",
    "catalogSafety": "Los orígenes nuevos empiezan solo como diagnóstico. Elige un origen exacto de persona y una zona de alarma antes de usarlos en la alarma.",
    "refreshPartial": "Puede que el cambio se haya guardado, pero no se pudo actualizar el estado de la cámara. Actualiza la página antes de volver a intentarlo.",
    "snapshotSourceFailed": "Home Assistant no pudo obtener una imagen fija. Revisa la URL de imagen fija o el origen del stream de la cámara en Home Assistant.",
    "snapshotNotSupported": "Esta cámara no tiene un origen de instantáneas que funcione. Configura un proveedor de imágenes fijas en Home Assistant o usa las instantáneas ONVIF.",
    "attention": "Requieren atención",
    "available": "Disponible",
    "unavailable": "No disponible",
    "configure": "Configurar",
    "save": "Guardar",
    "close": "Cerrar",
    "onvif": {
      "password": "Contraseña",
      "up": "Inclinar hacia arriba",
      "zoom_in": "Acercar",
      "username": "Nombre de usuario",
      "left": "Girar a la izquierda",
      "zoom_out": "Alejar",
      "right": "Girar a la derecha",
      "down": "Inclinar hacia abajo",
      "port": "Puerto ONVIF",
      "add": "Añadir cámara",
      "topics": "topics de eventos",
      "ptzAvailable": "PTZ disponible",
      "profiles": "perfiles de medios",
      "test": "Probar la conexión",
      "select": "Usar esta cámara",
      "ptzUnavailable": "Sin función PTZ",
      "probeReady": "Conexión verificada",
      "relink": "Volver a vincular la cámara ONVIF",
      "discover": "Descubrir cámaras locales",
      "title": "Añadir cámara ONVIF directa",
      "host": "Dirección IP local de la cámara",
      "name": "Nombre para mostrar (opcional)",
      "ptzControls": "Giro, inclinación y zoom de la cámara",
      "safeDefaults": "Los topics de eventos empiezan solo como diagnóstico. Elige una entrada de alarma de forma explícita tras el registro.",
      "clockProblem": "El reloj de la cámara está mal o no se puede leer, por lo que RUBISE ignora sus detecciones. Ajusta la fecha y la hora de la cámara y comprueba después una detección en vivo.",
      "haTransportGuidance": "En Home Assistant, abre Configuración > Dispositivos y servicios > ONVIF > Configurar. Para una Tapo C200, prueba primero el transporte RTSP UDP; el multicast UDP también entregó eventos de persona en una prueba, mientras que TCP/HTTP no. El transporte RTSP controla el vídeo, así que verifica un evento real de persona en cada cámara antes de usarla en la alarma."
    },
    "enable": "Activar",
    "disable": "Desactivar",
    "exclude": "Excluir",
    "restore": "Restaurar",
    "forget": "Olvidar",
    "reconcile": "Actualizar las capacidades",
    "lifecycle": {
      "managed": "Gestionada",
      "disabled": "Desactivada",
      "excluded": "Excluida"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Solo diagnóstico",
      "ignore": "Ignorar",
      "alert_only": "Solo alerta",
      "alarm_sensor": "Sensor de alarma"
    },
    "type": {
      "motion": "Movimiento",
      "occupancy": "Presencia",
      "sound": "Sonido",
      "tamper": "Sabotaje",
      "custom": "Personalizado",
      "pet": "Mascota",
      "person": "Persona",
      "vehicle": "Vehículo",
      "package": "Paquete",
      "doorbell": "Timbre",
      "intrusion": "Intrusión",
      "crying": "Llanto de bebé",
      "glass_break": "Rotura de cristal",
      "scene_change": "Cambio de escena",
      "line_crossing": "Cruce de línea",
      "health_problem": "Problema de la cámara"
    },
    "title": "Cámaras",
    "stopTest": "Detener la prueba",
    "alertOnly": "Solo alerta",
    "working": "Trabajando...",
    "openCamera": "Abrir la cámara",
    "name": "Nombre de la cámara",
    "destinationLabel": "Uso en RUBISE",
    "add": "Gestionar cámara",
    "takeSnapshot": "Hacer una instantánea",
    "alarmSensors": "Sensores de cámara",
    "lastDetection": "Última detección",
    "detectionType": "Tipo de detección",
    "managed": "Cámaras gestionadas",
    "candidates": "Cámaras de Home Assistant",
    "test": "Probar las detecciones",
    "group": {
      "home_assistant": "Cámaras de Home Assistant",
      "onvif": "Cámaras ONVIF directas",
      "manual": "Cámaras genéricas / manuales",
      "unavailable": "No disponibles / Requieren reparación"
    },
    "discover": "Descubrir cámaras",
    "noMedia": "Sin entidad de cámara",
    "detectionSource": "Entidad de detección",
    "snapshotLoading": "Cargando la instantánea",
    "addManual": "Añadir origen de cámara",
    "sourceEventType": "Tipo de evento de origen",
    "onvifTopic": "Topic de eventos ONVIF",
    "keepZone": "Mantener la zona actual",
    "detections": "Canales de detección",
    "mapTopic": "Añadir como diagnóstico",
    "testObserved": "Detecciones observadas",
    "addDetection": "Añadir origen de detección",
    "unknownTopics": "Topics ONVIF sin asignar",
    "snapshotAlt": "Instantánea de configuración de la cámara",
    "saved": "Se han guardado los ajustes de la cámara.",
    "identity": "Identidad estable del origen",
    "empty": "Todavía no hay cámaras gestionadas.",
    "cameraEntity": "Entidad de cámara de Home Assistant (opcional)",
    "errors": {
      "onvif_ptz_busy": "Hay otro movimiento PTZ en curso.",
      "onvif_credentials_invalid": "Introduce el nombre de usuario y la contraseña de la cámara.",
      "onvif_endpoint_invalid": "Introduce un host y un puerto ONVIF locales válidos.",
      "onvif_connect_timeout": "La cámara ONVIF no respondió a tiempo.",
      "onvif_ptz_failed": "Falló el comando PTZ. La detección no se ve afectada.",
      "onvif_endpoint_already_managed": "RUBISE ya gestiona este endpoint ONVIF.",
      "sensor_binding_conflict": "Esta entidad ya está vinculada a otro sensor gestionado.",
      "camera_zone_required": "Elige una zona antes de usar esta detección en la alarma.",
      "camera_test_already_active": "Ya hay una prueba de detección de cámara en marcha. Detén primero la actual.",
      "onvif_discovery_failed": "Falló el descubrimiento ONVIF; introduce la dirección de la cámara manualmente.",
      "camera_detection_entity_missing": "La entidad de detección no está disponible ahora mismo en Home Assistant.",
      "onvif_probe_busy": "Hay demasiadas pruebas de conexión de cámaras en marcha. Inténtalo de nuevo en unos instantes.",
      "onvif_ptz_unsupported": "Este perfil de cámara no admite un movimiento PTZ continuo seguro.",
      "camera_detection_source_conflict": "Este origen de detección ya está asignado a otro canal de cámara.",
      "camera_save_failed": "No se pudo guardar la configuración de la cámara. No se aplicó ningún cambio.",
      "onvif_discovery_unavailable": "El descubrimiento ONVIF local no está disponible; introduce la dirección de la cámara manualmente.",
      "onvif_connect_failed": "No se pudo conectar con la cámara ONVIF. Revisa su dirección y sus credenciales.",
      "camera_event_type_required": "Introduce el tipo de evento exacto del origen antes de usar este evento para alertas o alarmas.",
      "onvif_already_in_home_assistant": "Esta cámara ONVIF ya está configurada en Home Assistant. Usa en su lugar sus entidades de HA.",
      "onvif_dependency_unavailable": "No se pudo instalar la biblioteca ONVIF opcional. Las detecciones de cámaras de Home Assistant no se ven afectadas.",
      "onvif_ptz_stop_failed": "Falló el comando de detención PTZ. Revisa la posición de la cámara; el tiempo límite del propio dispositivo debería detener el movimiento."
    },
    "onvifItem": "Elemento de evento ONVIF (entrada exacta, p. ej. ishuman)",
    "snapshotPrivacy": "RUBISE no guarda esta vista previa de configuración.",
    "error": "No se pudo completar la operación de la cámara.",
    "snapshotUnavailable": "Home Assistant no ofrece un proxy de instantáneas para esta cámara.",
    "forgetConfirm": "¿Olvidar esta cámara y las credenciales ONVIF directas guardadas?",
    "snapshotFailed": "Falló la solicitud de la instantánea; la detección de la cámara no se ve afectada.",
    "noDetections": "No hay orígenes de detección configurados. Añade una entidad de Home Assistant compatible.",
    "discoveryUnavailable": "El descubrimiento de cámaras no está disponible. Las detecciones de las cámaras gestionadas siguen activas.",
    "intro": "Usa las detecciones de las cámaras como sensores y alertas de la alarma. Home Assistant se encarga del vídeo en directo.",
    "manualMediaNote": "Los orígenes solo de vídeo no ofrecen detecciones. Vincula un sensor binario o una entidad de evento para usarlos en la alarma.",
    "monitor": "Supervisar",
    "manage": "Gestionar",
    "previous": "Anterior",
    "next": "Siguiente",
    "seconds": "segundos",
    "off": "Desactivado",
    "detectedAt": "Detectado",
    "capturedAt": "Capturado",
    "refreshPreview": "Actualizar la imagen fija",
    "noPreview": "Aún no hay vista previa",
    "captureFailed": "Error en la captura",
    "eventStills": "Imágenes fijas de detecciones",
    "captureInterval": "Vista previa automática",
    "noEventStills": "Sin imágenes fijas de detecciones",
    "captureQueued": "Captura de imagen fija en cola.",
    "eventStillAlt": "Imagen fija de una detección de cámara",
    "captureOnDetection": "Capturar una imagen fija en esta detección",
    "actionsMore": "Más acciones",
    "overview": "Resumen",
    "diagnostics": "Diagnóstico",
    "useForAlerts": "Alertas de sensores",
    "useForAlarm": "Disparo de la alarma",
    "observedLive": "Actividad en directo observada",
    "inferredType": "Tipo deducido del nombre",
    "advertisedOnly": "Disponible, aún no observada",
    "addOrRepairSource": "Añadir o reparar un origen de detección",
    "advancedSource": "Detalles del origen y asignación manual",
    "neverObserved": "Aún no se ha registrado actividad de detección",
    "motionWarning": "El movimiento genérico puede dispararse por insectos, mascotas o por la sensibilidad de la cámara. Verifica eventos reales antes de usarlo en la alarma.",
    "access": "Acceso móvil",
    "mobileControls": "Controles de la cámara en el móvil",
    "mobileAccess": "Quién puede ver esta cámara",
    "mobileAccessModes": {
      "admin_only": "Solo administradores",
      "all": "Todos los perfiles móviles",
      "restricted": "Solo los usuarios seleccionados"
    },
    "mobileAccessAllow": "Usuarios permitidos",
    "mobileAccessMode": "Política de visualización",
    "mobileAccessDeny": "Usuarios excluidos",
    "addCatalogDetection": "Añadir desde el catálogo",
    "addManualDetection": "Añadir manualmente"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Almacenamiento {used}; recuperación {recovery}; libre {free}",
      "capacityForecast": "Crecimiento del diario {daily}/día; reserva para {days} días (sin reclamar espacio)",
      "capacityWarning": "Es posible que el almacenamiento alcance su reserva de diario en 7 días.",
      "pendingMutations": "Pendientes {count}; tamaño estimado {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "La exportación cabe dentro de los límites del importador.",
      "importWarning": "La exportación está cerca de los límites del importador o fuera de ellos, o no se conoce la compatibilidad.",
      "importNearLimit": "La exportación cabe, pero está cerca de un límite de tamaño del importador.",
      "importIncompatible": "La exportación no cumple los límites ni el esquema actuales del importador.",
      "importUnknown": "Se desconoce la compatibilidad de la exportación porque el límite HTTP no está disponible."
    }
  }
};
